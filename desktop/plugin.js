/**
 * hermretro — Hermes Desktop half. GENERATED FILE, do not edit.
 * Source: page/ (one folder per page). Rebuild: node tools/bundle/bundle.mjs
 * Minified ESM (functions and classes keep their names); imports only @hermes/plugin-sdk, react and react/jsx-runtime.
 * Shows provider logos from art/providers/, asked of the backend and not embedded: each belongs to its company, is
 * used only to name its provider and is not covered by the MIT licence; its source is in page/shared/art/providers/index.js.
 * build: esbuild 0.28.2
 * sources: sha256 6a51e9fd023db75d0eac7961962458635b8bcaba8a10f5ac4b8259601d6b3c70
 * body: sha256 b69b9a78ce6acd4d94df06f9e9ec3925a14080b9fd239c8dae39a44a197f5b6b
 */
var n1=Object.defineProperty;var o=(e,t)=>n1(e,"name",{value:t,configurable:!0});import{atom as xe,Button as F,Codicon as z,CopyButton as So,Dialog as xt,DialogContent as yt,DialogFooter as Mt,DialogHeader as ct,DialogTitle as dt,host as I,Input as Wi,ListRow as Ku,MessageTextContent as Ns,
PALETTE_AREA as Cu,randomUuid as jr,ROUTES_AREA as Nu,SandboxedFrame as Bu,ScrollArea as Ru,SegmentedControl as Mu,SIDEBAR_NAV_AREA as Tu,Tip as wt,useQuery as ve,useQueryClient as Te,useTheme as Pu,useValue as te}from"@hermes/plugin-sdk";
import{createContext as Ut,createElement as ON,memo as or,useCallback as ye,useContext as Le,useEffect as D,useId as Eo,useLayoutEffect as me,useMemo as ce,useRef as L,useState as B,useSyncExternalStore as _u}from"react";
import{Fragment as pn,jsx as a,jsxs as f}from"react/jsx-runtime";function r1(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown page event "${r}": declare it in the owning page's index.js (events: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`page event "${r}" is declared by both ${e.get(r).owner} and ${s}: one page owns each event`);e.set(r,{owner:s,doc:i})},declared:o(()=>new Map(e),"declared"),on(r,s){n(r);let i=t.
get(r)??new Set;return t.set(r,i),i.add(s),()=>i.delete(s)},emit(r,s){n(r);for(let i of[...t.get(r)??[]])try{i(s)}catch(l){console.error(`[hermretro] a listener of "${r}" failed:`,l)}}}}o(r1,"createEv\
ents");var Bs=r1(),Ko=o((e,t)=>Bs.on(e,t),"on"),Pn=o((e,t)=>Bs.emit(e,t),"emit");function un(){let e;function t(n){for(let r of n.splice(0))try{r()}catch{}}return o(t,"stopAll"),(n,r)=>{let s=e,i=[];e=
i,s&&t(s);let l=o(()=>e===i,"active");return n.onDispose?.(()=>{l()&&(e=null,t(i),r?.())}),{active:l,add(c){typeof c=="function"&&i.push(c)}}}}o(un,"createRegistration");var W="hermretro",Co="/hermretro",kt="demo",qi={id:kt,title:"Hello Color",kind:"gbdk",note:"ModRetro example"},Ee="hermretro",Iu=`hermes plugins enable ${W}`,No=`/settings?tab=plugins&agent=${W}&profi\
le=${Ee}`,Hi="/settings?tab=providers",Bo=`/capabilities?tab=plugins&plugin=${W}`,ae="HermRetro";var fe=Object.freeze({asset:`plugin.${W}.asset`,asset_info:`plugin.${W}.asset_info`,asset_restore:`plugin.${W}.asset_restore`,assets:`plugin.${W}.assets`,benchmark:`plugin.${W}.benchmark`,benchmark_batch_delete:`\
plugin.${W}.benchmark_batch_delete`,benchmark_compare:`plugin.${W}.benchmark_compare`,benchmark_cover:`plugin.${W}.benchmark_cover`,benchmark_export:`plugin.${W}.benchmark_export`,benchmark_keep:`plug\
in.${W}.benchmark_keep`,benchmark_lineup_delete:`plugin.${W}.benchmark_lineup_delete`,benchmark_lineup_save:`plugin.${W}.benchmark_lineup_save`,benchmark_play:`plugin.${W}.benchmark_play`,benchmark_prompt_delete:`\
plugin.${W}.benchmark_prompt_delete`,benchmark_prompt_save:`plugin.${W}.benchmark_prompt_save`,benchmark_rate:`plugin.${W}.benchmark_rate`,benchmark_run:`plugin.${W}.benchmark_run`,benchmark_run_start:`\
plugin.${W}.benchmark_run_start`,benchmark_run_stop:`plugin.${W}.benchmark_run_stop`,benchmark_runs:`plugin.${W}.benchmark_runs`,benchmark_setup_save:`plugin.${W}.benchmark_setup_save`,benchmark_timeline:`\
plugin.${W}.benchmark_timeline`,benchmark_transcript:`plugin.${W}.benchmark_transcript`,build:`plugin.${W}.build`,build_restore:`plugin.${W}.build_restore`,builds:`plugin.${W}.builds`,capture_image:`p\
lugin.${W}.capture_image`,captures:`plugin.${W}.captures`,device_install:`plugin.${W}.device_install`,doctor:`plugin.${W}.doctor`,first_run:`plugin.${W}.first_run`,game_build_status:`plugin.${W}.game_\
build_status`,game_delete:`plugin.${W}.game_delete`,game_go_back:`plugin.${W}.game_go_back`,game_image:`plugin.${W}.game_image`,game_inspect:`plugin.${W}.game_inspect`,game_install:`plugin.${W}.game_i\
nstall`,game_jobs:`plugin.${W}.game_jobs`,game_share:`plugin.${W}.game_share`,game_share_setup:`plugin.${W}.game_share_setup`,game_thumb:`plugin.${W}.game_thumb`,game_update:`plugin.${W}.game_update`,
game_updates:`plugin.${W}.game_updates`,games:`plugin.${W}.games`,install:`plugin.${W}.install`,page_art:`plugin.${W}.page_art`,player:`plugin.${W}.player`,plugin_setting:`plugin.${W}.plugin_setting`,
presentations:`plugin.${W}.presentations`,releases:`plugin.${W}.releases`,remove_tools:`plugin.${W}.remove_tools`,reset:`plugin.${W}.reset`,reset_plan:`plugin.${W}.reset_plan`,skins_folder:`plugin.${W}\
.skins_folder`,status:`plugin.${W}.status`,studio_claude_sign_in:`plugin.${W}.studio_claude_sign_in`,studio_profile:`plugin.${W}.studio_profile`}),Du=fe.asset,Ou=fe.asset_info,Yi=fe.asset_restore,Gu=fe.
assets,Fu=fe.benchmark,Lu=fe.benchmark_batch_delete,zu=fe.benchmark_compare,ju=fe.benchmark_cover,Uu=fe.benchmark_export,$u=fe.benchmark_keep,Wu=fe.benchmark_lineup_delete,qu=fe.benchmark_lineup_save,
Hu=fe.benchmark_play,Yu=fe.benchmark_prompt_delete,Qu=fe.benchmark_prompt_save,Vu=fe.benchmark_rate,Ju=fe.benchmark_run,Qi=fe.benchmark_run_start,Xu=fe.benchmark_run_stop,Zu=fe.benchmark_runs,em=fe.benchmark_setup_save,
tm=fe.benchmark_timeline,Gc=fe.benchmark_transcript,nm=fe.build,rm=fe.build_restore,om=fe.builds,sm=fe.capture_image,im=fe.captures,am=fe.device_install,Rs=fe.doctor,_n=fe.first_run,lm=fe.game_build_status,
Ms=fe.game_delete,cm=fe.game_go_back,dm=fe.game_image,pm=fe.game_inspect,um=fe.game_install,mm=fe.game_jobs,Ts=fe.game_share,Ur=fe.game_share_setup,fm=fe.game_thumb,Fc=fe.game_update,hm=fe.game_updates,
gm=fe.games,In=fe.install,bm=fe.page_art,Dn=fe.player,xm=fe.plugin_setting,Vi=fe.presentations,ym=fe.releases,Ps=fe.remove_tools,wm=fe.reset,Lc=fe.reset_plan,vm=fe.skins_folder,St=fe.status,Am=fe.studio_claude_sign_in,
Ji=fe.studio_profile;var o1=un(),$r,s1=0,Xi,Tt=xe(0),Zi=xe(0),Ro=new Map,On=new Map;function km(e=null,t=0,n=!1){return{selection:e,scannedAt:t,ambientStudio:n,scan:null,adoption:null}}o(km,"newDiscovery");function Mo(){try{
return I.state.profile?.get?.()??null}catch{return null}}o(Mo,"activeProfile");var sr=o(()=>I.activeConnectionId?.()??I.state.connectionId?.get()??null,"ambientConnection");function Pe(){let e=sr(),t=Mo();
if($r?.connectionId!==e||$r?.profile!==t){let n=$r,r=JSON.stringify([e,t]);if(n){let s=n.discovery.selection;n.connectionId&&s?.route?.connectionId===n.connectionId?Ro.set(n.key,s):Ro.delete(n.key)}$r=
{connectionId:e,profile:t,key:r,id:++s1,stamp:Symbol(),discovery:km(Ro.get(r))},n&&Xi?.(n)}return $r}o(Pe,"routingVisit");var na={get:Pe,listen(e){let t=I.state.connectionId?.listen?.(e),n=I.state.profile?.
listen?.(e);return()=>{t?.(),n?.()}}};function Sm(e,t){Xi=t;let n=o1(e,()=>{let r=$r;$r=void 0,Xi=void 0,Ro.clear();for(let{pending:s}of On.values())for(let i of s)i();On.clear(),r&&t(r)});n.add(I.state.
connectionId?.listen?.(Pe)),n.add(I.state.profile?.listen?.(Pe))}o(Sm,"watchRouting");var pt=o(()=>Pe().discovery,"currentRouting");function Em({owner:e=Pe(),rescan:t=!1}={}){if(e!==Pe())return null;let{
ambientStudio:n,scannedAt:r}=e.discovery;return e.discovery=km(null,t?0:r,n),Xi?.(e),e.discovery}o(Em,"forgetRoute");var zc=o((e,t)=>JSON.stringify([e??"local",t]),"routeKey"),ea=o((e,t)=>zc(t?.connectionId??
e.connectionId,$e(t)??e.profile),"targetRouteKey"),ta=o((e,t)=>(On.get(e)?.deletedAt??0)>t,"deletedAfter"),fn=o((e,t,n=0)=>!ta(ea(e,t),n),"routeStillPresent");async function jc(e,t,n={},r,s=Tt.get()){
let i=ea(e,t),l=o(()=>!ta(i,s),"stillPresent");if(!l())return{stillPresent:l,revision:s};let c=On.get(i)??{deletedAt:0,pending:new Set};On.set(i,c);let{promise:d,resolve:p}=Promise.withResolvers();c.pending.
add(p);let u;try{let h=t?I.requestProfile(t,St,n,r):I.request(St,n,r);u=await Promise.race([h,d])}catch(h){if(l())throw h}finally{c.pending.delete(p),!c.deletedAt&&!c.pending.size&&On.get(i)===c&&On.delete(
i)}return{data:u,stillPresent:l,revision:s}}o(jc,"readRouteStatus");function Km(e,t){let n=Pe(),r=zc(t?.connectionId??e.connectionId,$e(t)??Ee),s=On.get(r)??{deletedAt:0,pending:new Set};s.deletedAt=Tt.
get()+1,On.set(r,s);let i=o((c,d)=>c?.route&&zc(c.route.connectionId??d,c.profile)===r,"matches");for(let[c,d]of Ro)i(d)&&Ro.delete(c);let l=n.discovery;i(l.selection,n.connectionId)&&(l.selection=null),
l.scannedAt=0;for(let c of s.pending)c();Tt.set(s.deletedAt)}o(Km,"forgetDeletedStudio");var mn=class extends Error{static{o(this,"StudioProfileMissing")}constructor(){super("The hermretro profile is \
not set up. Open HermRetro to repair it."),this.code="STUDIO_PROFILE_MISSING"}};function Cm(e,t){let n=!!t;e.ambientStudio!==n&&(e.ambientStudio=n,Zi.set(Zi.get()+1))}o(Cm,"setAmbientStudio");function ut(){
let{selection:e,ambientStudio:t}=pt();return e?.profile===Ee?e:t||Mo()===Ee?{route:null,profile:null}:null}o(ut,"studioTarget");var Nm=3e4;function $e(e){return typeof e=="string"?e:e?.targetProfile??
e?.profile??null}o($e,"routeProfile");async function i1(e,t){if(typeof I.profileRoutes!="function"||typeof I.requestProfile!="function")return[];let n=await I.profileRoutes().catch(()=>[])??[];if(!t())
return[];let r=o(s=>+($e(s)===Ee)*2+ +(!!e.connectionId&&s?.connectionId===e.connectionId),"rank");return[...n].sort((s,i)=>r(i)-r(s))}o(i1,"profileRoutes");async function*Bm(e,t,n){let r=Tt.get(),s=new Set;
for(;t();){let i=Tt.get(),l=await i1(e,t),c=n?l.filter(d=>$e(d)===Ee):l.filter(d=>(d?.profile??$e(d))!==e.profile||e.connectionId&&d?.connectionId&&d.connectionId!==e.connectionId);for(let d of c){if(!t())
return;let p=ea(e,d);if(!s.has(p)){s.add(p);try{let{data:u,stillPresent:h}=await jc(e,d,{},void 0,r),m=n?u?.ok&&u.profile?.is_studio:u&&typeof u=="object"&&"ok"in u;h()&&m&&(yield{data:u,route:d,profile:$e(
d),stillPresent:h,revision:r})}catch{}if(n&&!ta(p,r))return}}if(!c.some(d=>ta(ea(e,d),i)))return}}o(Bm,"probeRoutes");async function Uc(e){let{value:t}=await e.next();if(!t)return null;let n;return{...t,
resume:o(()=>n??=Uc(e),"resume")}}o(Uc,"nextCandidate");function Rm(e,t){return Uc(Bm(e,t,!1))}o(Rm,"findRoute");function Mm(e,t){return Uc(Bm(e,t,!0))}o(Mm,"readStudioRoute");var sa=Ut(()=>!0);function he(e){let t=String(e?.message??e??""),n=e?.code===-32601||/-32601|unknown method|method not found/i.test(t);return{message:t,notLoaded:n}}o(he,"describeRequestError");var Tm=xe(
null);function _m(e,t){return e?{route:e,profile:t,connectionId:e.connectionId??null}:{route:null,profile:Mo(),connectionId:sr()}}o(_m,"backendTarget");async function $c(e,t,n,r,s=null,i=null){let l=_m(
s,i);return t===St?{...await jc(e,s,n,r),profile:i,target:l}:{data:s?await I.requestProfile(s,t,n,r):await I.request(t,n,r),profile:i,target:l}}o($c,"requestBackend");function Pt(e,t={},n){let r=Pe(),
s=r.discovery;return Im(r,s,()=>pt()===s,e,t,n)}o(Pt,"callBackend");function Pm(e,t){let n=t.then(r=>(!r&&e.scan===n&&(e.scan=null),r));e.scan=n}o(Pm,"keepFallbackProbe");async function a1(e,t,n,r){for(;!t.
selection?.route&&n();){if(!t.scan){if(Date.now()-t.scannedAt<Nm)return;t.scannedAt=Date.now(),Pm(t,Rm(e,()=>pt()===t))}let s=t.scan,i=await s;if(!n()||!i||!t.scan)return;if(t.scan===s){if(!i.stillPresent()){
Pm(t,i.resume());continue}t.selection===r&&(t.scan=null,t.selection={route:i.route,profile:i.profile});return}}}o(a1,"discoverFallback");async function Im(e,t,n,r,s,i){let l=t.selection;if(l?.profile===
Ee)try{return await $c(e,r,s,i,l.route,l.profile)}catch(d){if(!he(d).notLoaded||!n()||t.selection!==l)throw d;t.selection=null}let c=t.selection;try{let d=await $c(e,r,s,i);return n()&&d.stillPresent?.()!==
!1&&(t.selection===c&&(t.selection=null),r===St&&d.data?.ok&&!t.selection?.route&&(t.scan=null)),d}catch(d){if(!he(d).notLoaded||!n()||!t.selection?.route&&(await a1(e,t,n,c),!n()))throw d;let p=t.selection;
if(!p?.route)throw d;try{return await $c(e,r,s,i,p.route,p.profile)}catch(u){throw he(u).notLoaded&&n()&&t.selection===p&&(t.selection=null),u}}}o(Im,"callDiscoveredBackend");async function l1(e,t,n){
let{data:r,profile:s,target:i,stillPresent:l,revision:c}=await Im(e,t,n,St,{});if(!n())return null;if(l()&&r?.ok&&r.profile&&!r.profile.is_studio&&r.profile.studio?.installed&&t.selection?.profile!==Ee){
let p=t.adoption??={first:Mm(e,()=>pt()===t),waiters:0};p.waiters++;let u;try{for(u=await p.first;n()&&u&&!u.stillPresent();)u=await u.resume()}finally{p.waiters--,p.waiters===0&&(t.adoption=null)}if(!n())
return null;if(u?.stillPresent()&&(t.selection?.profile!==Ee&&(t.scan=null,t.selection={route:u.route,profile:Ee}),t.selection.route===u.route))return{data:{...u.data,via_profile:Ee,doctorTarget:_m(u.
route,Ee)},stillPresent:u.stillPresent,revision:u.revision}}let d=s?{...r,via_profile:s}:r;return{data:d?.ok?{...d,doctorTarget:i}:d,stillPresent:l,revision:c}}o(l1,"fetchStatus");var hn=[W,"status"],
Wr=[W,"doctor"],c1=un(),ra;function Wc(e,t){return!t?.doctorTarget||fn(e,t.doctorTarget.route,t.routeRevision)}o(Wc,"statusTargetPresent");function qc(e,t){let n=e.discovery.selection;return n?.route?
!!t.route&&t.profile===n.profile&&(t.connectionId??e.connectionId)===(n.route.connectionId??e.connectionId):!t.route&&t.profile===e.profile&&t.connectionId===e.connectionId}o(qc,"statusMatchesSelectio\
n");function Dm(e){Sm(e,n=>{ra?.cancelQueries({queryKey:hn,predicate:o(({queryKey:r})=>r[3]===n.profile&&r[4]===n.connectionId,"predicate")})}),c1(e,()=>{ra=void 0}).add(Tt.listen(()=>{ra?.invalidateQueries(
{queryKey:hn,predicate:o(({queryKey:n,state:r})=>!Wc({profile:n[3],connectionId:n[4]},r?.data),"predicate")},{cancelRefetch:!1})}))}o(Dm,"startBackend");function oa({client:e,queryKey:t,signal:n}){n.aborted||
e.cancelQueries({queryKey:t,exact:!0})}o(oa,"cancelQuery");async function d1(e,t,n){let r=Pe();if(r.profile!==t||r.connectionId!==n)return oa(e),null;let s=r.discovery,i=e.client.getQueryCache?.().find?.(
{queryKey:e.queryKey,exact:!0}),l=i?.promise,c=o(()=>pt()===s&&(!l||i.promise===l&&i.state.fetchStatus==="fetching"),"current");for(;c();){let d=await l1(r,s,c);if(!c()||!d)return null;if(d.stillPresent())
return d.data?.ok?(s.ambientStudio=!(d.data.via_profile??null)&&!!d.data.profile?.is_studio,{...d.data,routeVisit:r.stamp,routeRevision:d.revision}):d.data}return null}o(d1,"fetchStatusForQuery");async function _s(e,t,n){
if(!t())return oa(e),null;try{let r=await n();return t()?r:null}finally{t()||oa(e)}}o(_s,"fetchWhileCurrent");async function p1(e,t){if(e?.route)return I.requestProfile(e.route,Rs,{},6e4);if(!e)throw new Error(
"The toolchain profile is unavailable.");return _s(t,()=>e.profile===Mo()&&e.connectionId===sr(),()=>I.request(Rs,{},6e4))}o(p1,"fetchDoctor");function Hc(e,t=Mo()){let n=e?.doctorTarget;return{queryKey:[
...Wr,n?.profile??e?.via_profile??e?.profile?.name??t,n?.connectionId??null,e?.deps?.toolchain_root,e?.deps?.engine_root,e?.engine?.identity],queryFn:o(r=>p1(n,r),"queryFn"),staleTime:o(r=>r.state.status===
"success"&&r.state.data?.ok&&r.state.data.missing_required?.length===0?6e4:0,"staleTime"),retry:!1}}o(Hc,"doctorQueryOptions");function u1(e,t,n){let r=o(({state:i})=>Math.max(i.dataUpdatedAt,i.errorUpdatedAt),
"settled"),s=e.getQueryCache().findAll({queryKey:hn}).filter(({queryKey:i})=>i[3]===t&&i[4]===n).sort((i,l)=>r(l)-r(i))[0]?.state;return s?.status==="success"&&s.data?.ok?s.data:void 0}o(u1,"lastStatu\
s");function Om({fast:e,pollDoctor:t,enabled:n=!0}){let r=Te();D(()=>{ra=r},[r]);let s=te(I.state.gateway);te(I.state.connectionId??Tm),te(I.state.profile??Tm),te(Tt);let i=Pe(),{connectionId:l,profile:c}=i,
d=te(I.state.focusedSessionId),p=s==="open",u=o(()=>i===Pe(),"isCurrentGateway"),h=[...hn,d??null,c,l],m=ve({queryKey:h,queryFn:o(E=>d1(E,c,l),"queryFn"),enabled:n&&p,refetchInterval:e?4e3:3e4,staleTime:2e3,
placeholderData:o(()=>u1(r,c,l),"placeholderData"),retry:!1}),g=m.data,b=!!g?.ok,y=g?.doctorTarget,x=o(()=>u()&&n&&p&&b&&!m.isError&&Wc(i,g)&&(!y||qc(i,y)&&(g.routeVisit===i.stamp||!!y.route)),"canOpe\
nPlayer"),k=!!(y&&Wc(i,g)&&(y.route||y.connectionId===l&&y.profile===c)),w=ve({...Hc(m.data,c),enabled:n&&p&&b&&!m.isError&&k,refetchInterval:t?8e3:!1,refetchOnReconnect:!1,refetchOnWindowFocus:!1}),v="\
checking";return p?m.isError?v=he(m.error).notLoaded?"unavailable":"failed":m.data&&!m.data.ok?v="error":b&&(v="ok"):v="offline",{backend:v,canOpenPlayer:x,connected:p,doctor:w,gateway:s,isCurrentGateway:u,
status:m,statusKey:h}}o(Om,"useBackend");async function mt(e,t={},n){let r=pt().selection?.route;return r?I.requestProfile(r,e,t,n):I.request(e,t,n)}o(mt,"callStudio");function ia(e,t){let n=Pe();return r=>n!==
Pe()||!t()?(oa(r),null):mt(Dn,{id:e},3e4)}o(ia,"studioPlayerRequest");async function Yc(e=mt,{catalog:t=!1}={}){let n=await e(gm,t?{summary:!0,catalog:!0}:{summary:!0});if(n?.ok!==!0||!Array.isArray(n.
games))throw new Error(n?.error||"The games list could not be read.");return n}o(Yc,"readGamesShelf");async function Be(e,t={},n,r){let s=ut();if(!s)throw new mn;return s.route?r?I.requestProfile(s.route,
e,t,n,r):I.requestProfile(s.route,e,t,n):I.request(e,t,n)}o(Be,"callStudioOnly");function Fe(e,t){let{message:n,notLoaded:r}=he(e);return r?`This hermretro backend cannot ${t} yet. Update the plugin i\
n the profile it runs in.`:n||"Unknown error"}o(Fe,"studioError");function ze(e,t,n=null){try{return e.storage.get(t,n)}catch{return n}}o(ze,"stored");function Ke(e,t,n){try{return e.storage.set(t,n),!0}catch{return!1}}o(Ke,"remember");var Is=null;function Gm(e){return Is=e,()=>{Is===e&&(Is=null)}}o(Gm,"lendGo");async function Vc(e,t){try{return await I.composer.insertText(e,t,{mode:"block"})===!0}catch{return!1}}o(Vc,"insertText");
async function m1(e,t,n,r){let s=o(i=>new Promise(l=>e.setTimeout(l,i)),"sleep");for(let i of[150,250,400,600,900]){if(await s(i),!r())return!1;if(await Vc(t,n))return!0}return!1}o(m1,"insertWhenMount\
ed");function aa(e,t){return{target:{profile:e?Ee:null,chatRoute:e},canUseBackend:t}}o(aa,"studioChat");var Qc=o(()=>I.notify({kind:"success",message:"Prompt added to the composer"}),"promptAdded");async function Jc(e,t,{
fresh:n=!1,target:r=ut(),canUseBackend:s=o(()=>!0,"canUseBackend")}={}){if(!s())return;if(!r){let c=await e.os.writeClipboard(t).catch(()=>!1);I.notify({kind:"warning",message:`The hermretro profile i\
s not set up yet, so no chat can use this prompt. Open HermRetro to set up the studio${c?"; the prompt is copied":""}.`});return}let i=r.profile;if(!i&&!n){if(await Vc(null,t)){Qc();return}if(!s())return;
let c=I.state.focusedSessionId.get();if(c&&await Vc(c,t)){Qc();return}}if(!s())return;if(typeof I.newChat=="function")try{if(await(i?I.newChat(r.chatRoute??i):I.newChat()),await m1(e,"new",t,s)){Qc();
return}}catch{}if(!s())return;let l=await e.os.writeClipboard(t).catch(()=>!1);I.notify(l?{kind:"info",message:"Prompt copied — paste it into a chat to use it."}:{kind:"warning",message:"Could not r\
each a chat composer or the clipboard. Copy the prompt from the page."})}o(Jc,"sendPromptToChat");var Et=o(e=>!!e&&e.id!==kt&&e.source!==!0,"chatless");function gn(e,t,n=null,r=()=>!0){if(r()){if(t.id===
kt)return n?Jc(e,n,{fresh:!0,canUseBackend:r}):void 0;if(!Et(t)){if(n&&Pn("games.chatPromptRequested",{game:t,prompt:n}),Is){Is("build",t.id);return}Ke(e,"page","build")&&Ke(e,"buildSelected",t.id),I.
navigate(Co)}}}o(gn,"openGameChat");var Fm=5e3,Lm="modelCatalogs",f1=4,Xc=new Map,Zc=null,Ds=o(e=>Array.isArray(e?.models)?e.models:[],"listed"),la=o(e=>Array.isArray(e?.providers)?e.providers:[],"rows"),ed=o((e,t)=>la(e).find(n=>n?.slug===
t.slug),"rowOf");function zm(e){Zc=e??null,Xc.clear()}o(zm,"keepCatalogs");function jm(){let e=ze(Zc,Lm);return Array.isArray(e)?e.filter(Array.isArray):[]}o(jm,"saved");var Um=o(e=>Xc.get(e)??{providers:jm().
find(([t])=>t===e)?.[1]},"settledOn");function $m(e,t){let n=Ds(e),r=Ds(t);if(n.every(i=>r.includes(i)))return t;let s=[...n,...r.filter(i=>!n.includes(i))];return{...t,models:s,capabilities:{...e.capabilities,
...t.capabilities},total_models:Math.max(t.total_models??0,s.length),partial:t.total_models>r.length}}o($m,"keepListed");function h1(e,t){let n=Um(e),r=la(t).map(s=>s.total_models>Ds(s).length?$m(ed(n,
s),s):s).map(({slug:s,models:i,capabilities:l})=>({slug:s,models:i,capabilities:l}));Xc.set(e,{providers:r}),Ke(Zc,Lm,[...jm().filter(([s])=>s!==e).slice(1-f1),[e,r]])}o(h1,"settle");var g1=o((e,t)=>la(
t).length?{...t,providers:t.providers.map(n=>$m(ed(e,n),n))}:t,"keepModels"),b1=o((e,t)=>la(t).some(n=>Ds(ed(e,n)).some(r=>!Ds(n).includes(r))),"leavesOut");function ca(e,t,n,r){return{queryKey:t,queryFn:o(
async()=>{let s=e.getQueryCache().find?.({queryKey:t,exact:!0}),i=s?.promise,l=n(),c=Date.now(),d=e.getQueryData(t),p=d&&d.source===l?d:{answer:Um(l),since:null},u=await r(),h=p.since!==null,m=h&&c-p.
since<Fm;return h&&!m&&!b1(p.first,u)?(s?.promise===i&&h1(l,u),{answer:u,source:l,since:null}):{answer:g1(p.answer,u),source:l,since:m?p.since:Date.now(),first:m?p.first:h?null:u}},"queryFn"),refetchInterval:o(
s=>s.state.status==="success"&&s.state.data.since!==null?Fm:!1,"refetchInterval"),select:o(s=>s.answer,"select")}}o(ca,"catalogRead");var Ot=xe(null),da=new Set,Os=new Map;function pa(e,t=()=>{}){let n=[...da].map(i=>i()).filter(Boolean),r=o(()=>n.forEach(i=>i.resume()),"resume");if(!n.length){e();return}let s=!0;return Promise.all(
n.map(({kept:i})=>i)).then(i=>{s&&(s=!1,i.every(Boolean)?e():(r(),t()))}),()=>{s&&(s=!1,r())}}o(pa,"afterSaves");var Gt=o((e,t=()=>{})=>{if(Ot.get()!==e&&!Os.has(e)){let n=o(s=>()=>{Os.delete(e),s()},
"settled"),r=pa(n(()=>Ot.set(e)),n(t));r&&Os.set(e,r)}},"claimLive"),bn=o(e=>{Os.get(e)?.(),Os.delete(e),Ot.get()===e&&Ot.set(null)},"releaseLive"),To=o((e,t)=>Ot.get()===e?pa(t):t(),"leaveLive");var Po=xe({});function Wm({gameId:e,...t}){Po.set({...Po.get(),[e]:t})}o(Wm,"notePresented");function qm(e=null,t=void 0){let n=xe(Number.isFinite(t)?t:void 0),r=null,s=o(()=>(n.get()==null&&!r&&(r=Be(
Vi,{cursorOnly:!0},3e3).then(i=>{n.set(i?.ok&&Number.isFinite(i.now)?i.now:null)}).catch(i=>n.set(he(i).notLoaded?-1/0:null)).finally(()=>{r=null})),r),"capture");return{openFor:null,seen:Po.get(),since:n,
capture:s,startedChat:e}}o(qm,"selectionState");async function td(e,t){let n=qm(e,t);return await n.capture(),n}o(td,"playerSelection");function Hm(){let e=xe(qm()),t=xe(null),n=null,r=o(i=>To(`build:${t.
get()}`,i),"leave"),s=o((i,l=()=>{})=>{n=null,r(()=>{e.set(i),l()})},"accept");return{state:e,mountedGame:t,accept:s,leave:r,async choose(i){let l=i?td():null;if(n=l,l){let c=await l;n===l&&s(c,i)}}}}
o(Hm,"createBuildPlayerVisit");var Ym=`.cs-b-strip{align-items:center;display:inline-flex;flex-wrap:wrap;gap:6px}.cs-b-more{color:var(--ui-text-quaternary);font-size:11px}.cs-b-th{align-items:center;appearance:none;background:repea\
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
cursor:default}@keyframes cs-b-pop{from{opacity:0;transform:scale(.85)}}@keyframes cs-b-skel{50%{opacity:.45}}`;var Qm=`.cs-b-attract{--cs-at-glass: color-mix(in srgb, var(--cs-at-bg, var(--ui-bg-editor)) 60%, transparent)}.cs-b-attract>*{position:relative;z-index:1}.cs-b-attract>.cs-b-head{z-index:2}.cs-b-attr\
act .cs-b-new
.cs-title{align-self:center;text-shadow:0 2px 0 color-mix(in srgb,var(--cs-at-bg, var(--ui-bg-editor)) 70%,black),0 0 18px var(--cs-at-bg, var(--ui-bg-editor)),0 0 6px var(--cs-at-bg, var(--ui-bg-edit\
or))}
.cs-b-attract .cs-b-new .cs-b-comp{position:relative;z-index:2;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass);box-shadow:inset 0 \
0
0 1px var(--ui-stroke-secondary),0 0 0 1px color-mix(in srgb,var(--ui-accent) 45%,transparent)}.cs-b-attract .cs-b-opt{-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) satura\
te(.8);
background:var(--cs-at-glass)}.cs-b-attract .cs-b-opt.on{background:color-mix(in srgb,var(--ui-accent) 10%,var(--cs-at-glass))}`;var Vm=`@container (max-width: 640px){.cs-b-sw-pop.cs-b-builds{width:min(420px,calc(100cqi - 24px))}.cs-b-ba-pair{gap:8px}}@media(prefers-reduced-motion:reduce){.cs-b-spin,.cs-b-shimmer,.cs-b-pulse,.c\
s-b-live.on,
.cs-b-game .dot.wait,.cs-b-th.loading,.cs-b-skel i{animation:none}.cs-b-shimmer{color:var(--ui-text-primary)}.cs-b-user,.cs-b-her,.cs-b-tool,.cs-b-card,.cs-b-pc,.cs-b-dim,.cs-b-status,.cs-b-th.fresh{a\
nimation:none}
.cs-b-mp-pop,.cs-b-sw-pop,.cs-b-ctx,.cs-b-bc,.cs-b-mention,.cs-b-rchip.loading{animation:none}.cs-b-wk-fold{transition:none}}`;var Jm=`.cs-pad.build{flex:none;gap:0;padding:0}.cs-studio-needed{align-self:center;display:flex;flex-direction:column;gap:12px;margin:48px auto;max-width:60ch}.cs-studio-needed>h2{font-size:1.15rem;m\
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
transform:rotate(360deg)}}`;var nd={row:{alignItems:"center",display:"flex",flexWrap:"wrap",gap:8},code:{background:"var(--ui-bg-quaternary)",borderRadius:4,color:"var(--ui-text-primary)",fontSize:12,overflowWrap:"anywhere",padding:"\
4px 8px",userSelect:"text"}},Z="var(--dt-font-mono, 'JetBrains Mono', ui-monospace, monospace)",He="'Hermretro Pixel', var(--dt-font-sans, system-ui), sans-serif";var Xm="96px",Zm=`.cs-b-attract>.cs-b-shelf,.cs-b-attract>.cs-b-shelf-probe{position:absolute}.cs-b-shelf-probe{height:0;width:0}.cs-b-attract{--cs-b-cap: 38px}.cs-b-shelf{align-items:flex-end;bottom:\
calc(var(--cs-at-ground,
${Xm}) - var(--cs-b-cap));display:flex;gap:26px;left:50%;pointer-events:none;transform:translateX(-50%)}.cs-b-attract:has(>.cs-b-shelf) .cs-b-new{padding-bottom:calc(var(--cs-at-ground, ${Xm}) +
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
var(--ui-text-quaternary, var(--ui-text-tertiary));border-radius:6px;color:var(--ui-text-secondary);cursor:pointer;display:grid;font:700 18px ${Z};justify-content:center;width:100px}.cs-b-shelf-more:h\
over,
.cs-b-shelf-more:focus-visible{border-color:var(--ui-accent);color:var(--ui-accent)}.cs-b-shelf-more:focus-visible{outline:2px solid var(--ui-accent);outline-offset:4px}`;function ua(e,t){for(let n=e;n&&n.nodeType===1;n=n.parentElement){let r=t(n).backgroundColor,s=(r.match(/[\d.]+/g)||[]).map(Number),i=r.startsWith("color(")?255:1;if(s.length>=3&&(s.length<4||s[3]>.5))
return{css:r,rgb:s.slice(0,3).map(l=>l*i)}}return{css:"rgb(16 18 24)",rgb:[16,18,24]}}o(ua,"backgroundOf");var x1=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,y1=/^#[0-9a-f]{6}$/i;var ir=o((e,t=300)=>typeof e=="string"?e.slice(0,t):"","text"),Gs=o(e=>typeof e=="string"&&e.length<=4e6&&x1.test(e)?e:"","cleanImage"),ef=o(e=>Array.isArray(e)?e.slice(0,4).filter(t=>typeof t=="strin\
g"&&y1.test(t)):null,"cleanColors");function tf(e){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).slice(0,12).map(([t,n])=>[ir(t,40),Number.isFinite(n)||typeof n=="boolean"?n:ir(
n,600)]))}o(tf,"cleanMetadata");function w1(e,t){let n=ef(e?.colors),r=ef(e?.original);return{n:Number.isInteger(e?.n)&&e.n>0&&e.n<=20?e.n:t+1,id:ir(e?.id,200),name:ir(e?.name,120),role:ir(e?.role,40),
metadata:tf(e?.metadata),colors:n,original:n&&r?.length===n.length?r:n,image:Gs(e?.image)}}o(w1,"cleanMark");var rd=o(e=>Array.isArray(e)?e.slice(0,20).map(w1).filter(t=>t.id):[],"cleanMarks");function nf(e){
return{target:{name:ir(e?.target?.name,120),role:ir(e?.target?.role,40),metadata:tf(e?.target?.metadata)},note:ir(e?.note,2e3),image:Gs(e?.image)}}o(nf,"cleanNote");var tt=Object.freeze({KEY:"key",SNAP:"snap",HOLD:"hold",RELEASE:"release",THEME:"theme",VIEW:"view",PRESS:"press",FINISH:"finish",ANNOTATE:"annotate",MARK_COLOR:"mark-color",MARK_REMOVE:"mark-remove",
MARKS_TAKE:"marks-take",FLUSH:"flush",RESUME:"resume"}),$t=Object.freeze({LISTENING:"listening",LOG:"log",FOCUS:"focus",SNAP:"snap",NOTE:"annotate",STATE:"state",MARKS:"marks",TAKEN:"marks-taken",FLUSHED:"\
flushed"}),O2=Object.freeze(["full","screen","device"]),G2=Object.freeze(["play","sound","restart","history","screenshot","record-video","annotate"]),od=160,rf=144,of=850/1440,sf=.621177;var A1=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","w","W","a","A","s","S","d","D","z","Z","x","X","Enter","p","P"]),k1="input, textarea, select, [contenteditable]",S1="button, a[href], [r\
ole=button], [role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",E1="[role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",af=Object.freeze({ready:!1,paused:!1,muted:!1,annotating:!1,
recording:!1}),K1=2500;function C1(e){let t=getComputedStyle(e);return{accent:t.getPropertyValue("--ui-accent").trim()||"#3d7bff",background:ua(e.parentElement,getComputedStyle).css,ink:t.color}}o(C1,
"appColours");function N1({accent:e,background:t,ink:n}){return`:root{--hr-accent:${e}}body.codex-game-view-mounted{--cgv-background:${t}!important;--cgv-ink:${n}!important}`}o(N1,"themeCss");function sd(e){
let t=e.target;return!A1.has(e.key)||e.metaKey||e.ctrlKey||e.altKey||t?.closest?.(k1)?!1:e.key==="Enter"?!t?.closest?.(S1):!e.key.startsWith("Arrow")||!t?.closest?.(E1)}o(sd,"forwardsGameKey");function ar({
ctx:e,frameRef:t,visible:n,onAnnotate:r=null,scopeRef:s=null,frameKey:i=null}){let[l,c]=B(!1),[d,p]=B(af),[u,h]=B([]),m=L(new Map),g=L(0),b=L({}),y=L(!s),x=L(!1),k=L(new Map);b.current={frameKey:i,onAnnotate:r,
visible:n};let w=ye(N=>{try{t.current?.contentWindow?.postMessage(N,"*")}catch{}},[]),v=ye((N,P={})=>w({cs:"cmd",...P,type:N}),[]),E=ye(()=>v(b.current.visible?tt.RELEASE:tt.HOLD),[]),A=L(""),C=ye(N=>{
let P=t.current?N1(C1(t.current)):"";P&&!(N&&P===A.current)&&(A.current=P,v(tt.THEME,{css:P}))},[]),M=ye(()=>{for(let{key:N,code:P}of k.current.values())v(tt.KEY,{key:N,code:P,down:!1});k.current.clear()},
[]),R=ye(()=>{p(af),h([]),k.current.clear(),x.current=!1;for(let N of m.current.values())N();m.current.clear()},[]);D(R,[i,R]),D(()=>{if(!s)return;let N=o(P=>{y.current=!!(s.current&&P.target&&s.current.
contains(P.target)),y.current||M()},"arm");return window.addEventListener("pointerdown",N,!0),window.addEventListener("focusin",N,!0),()=>{window.removeEventListener("pointerdown",N,!0),window.removeEventListener(
"focusin",N,!0)}},[]);let K=ye((N,P,G=K1)=>new Promise(O=>{let q=++g.current;m.current.set(q,($=P)=>O($)),v(N,{id:q}),e.setTimeout(()=>{m.current.has(q)&&(m.current.delete(q),O(P))},G)}),[]);D(()=>{let N=o(
(O,q)=>{let $=m.current.get(O);$&&(m.current.delete(O),$(q))},"answer"),P={[$t.LISTENING]:O=>{R(),x.current=O.saves===!0,E(),C(!1)},[$t.FOCUS]:O=>c(!!O.value),[$t.SNAP]:O=>N(O.id,Gs(O.url)),[$t.STATE]:O=>{
C(!1),p({key:b.current.frameKey,ready:!0,paused:!!O.paused,muted:!!O.muted,annotating:!!O.annotating,recording:!!O.recording})},[$t.MARKS]:O=>h(rd(O.marks)),[$t.TAKEN]:O=>N(O.id,{image:Gs(O.image),marks:rd(
O.marks)}),[$t.FLUSHED]:O=>N(O.id,O.kept===!0),[$t.NOTE]:O=>{b.current.onAnnotate?.(nf(O))},[$t.LOG]:O=>O.level==="error"&&console.warn("[Chromatic player]",String(O.text??"").slice(0,500))},G=o(O=>{let q=t.
current,$=O.data;q&&O.source===q.contentWindow&&$&&typeof $=="object"&&P[$.cs]?.($)},"onMessage");return window.addEventListener("message",G),()=>window.removeEventListener("message",G)},[]),D(()=>{if(!n)
return;let N=o(P=>{let G=P.type==="keydown",O=P.code||P.key,q=k.current.get(O);if(!G&&q){k.current.delete(O),v(tt.KEY,{...q,down:!1});return}!t.current||!y.current||!sd(P)||(P.preventDefault(),P.repeat||
(G&&k.current.set(O,{key:P.key,code:P.code}),v(tt.KEY,{key:P.key,code:P.code,down:G})))},"forward");return window.addEventListener("keydown",N),window.addEventListener("keyup",N),window.addEventListener(
"blur",M),()=>{window.removeEventListener("keydown",N),window.removeEventListener("keyup",N),window.removeEventListener("blur",M),M()}},[n]),D(()=>{if(typeof MutationObserver!="function")return;let N=new MutationObserver(
()=>C(!0));return N.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-hermes-mode","data-hermes-theme"]}),()=>N.disconnect()},[]),D(E,[n,i]),D(()=>{let N=o(()=>x.current?
{kept:K(tt.FLUSH,!1),resume:o(()=>v(tt.RESUME),"resume")}:null,"save");return da.add(N),()=>da.delete(N)},[]);let S=ye(N=>v(tt.PRESS,{action:N}),[]),_=ye(()=>K(tt.SNAP,""),[]),T=ye(()=>K(tt.MARKS_TAKE,
null,1e4),[]);return{focused:l,frame:{...d,ready:d.ready&&d.key===i,press:S},marks:u,snap:_,send:v,press:S,takeMarks:T}}o(ar,"usePlayerBridge");function B1(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown UI slot "${r}": declare it in the host page's index.js (slots: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`UI slot "${r}" is declared by both ${e.get(r).owner} and ${s}: one page hosts each slot`);e.set(r,{owner:s,doc:i}),t.set(r,[])},declared:o(()=>new Map(e),"declared"),fill(r,s,i){
if(n(r),typeof s!="function")throw new Error(`${i} contributes something that is not a component to the UI slot "${r}"`);t.get(r).push(s)},contributions(r){return n(r),t.get(r)}}}o(B1,"createSlots");var id=B1();
function lr({name:e,props:t={},slots:n=id}){let r=n.contributions(e);return r.length?r.map((s,i)=>a(s,{...t},`${e}:${i}`)):null}o(lr,"Slot");var _o=[],ad=new Set,lf=o(()=>{for(let e of ad)e()},"changed");function ld(){return _o.length?_o[_o.length-1].id:null}o(ld,"wantedBackground");function cf(e){return ad.add(e),()=>ad.delete(e)}o(cf,"on\
BackgroundChange");function Io({id:e}){return me(()=>{let t={id:e};return _o.push(t),lf(),()=>{_o.splice(_o.indexOf(t),1),lf()}},[e]),null}o(Io,"Background");var df="M0 0C.35-.6 1.15-.6 1.15 0S.35.6 0 0-1.15-.6-1.15 0-.35.6 0 0Z";function De({children:e,quiet:t=!1}){return f("div",{className:t?"cs-watch quiet":"cs-watch",role:"status",children:[f("svg",{"a\
ria-hidden":!0,className:"cs-lem",viewBox:"-1.25 -0.62 2.5 1.24",children:[a("path",{className:"track",d:df,pathLength:100}),a("path",{className:"run",d:df,pathLength:100})]}),a("span",{children:e})]})}
o(De,"Working");var Ft=Ut(null),fd=Ut(!1),Gn=new Map,xn=new Map,fa=new Set,cr=new Set,pd=xe(0),pf=200,cd=32*1024*1024,R1=15e3,Fs={state:"loading"},uf={state:"none"},ma=0,dd=0,ud=!1,mf=o((e,t,n)=>JSON.stringify([n,e,t]),
"assetKey"),md=o(e=>Gn.get(e)??xn.get(e),"findAsset"),ff=o(e=>!!e?.failedAt&&Date.now()-e.failedAt>R1,"expired");function hd(e){let t=xn.get(e);t&&(ma-=t.bytes,xn.delete(e),fa.delete(e))}o(hd,"dropCac\
hedAsset");function M1(e){let{dataUrl:t="",...n}=e.result.asset??{},r=2*(e.key.length+t.length+JSON.stringify(n).length),s=xn.size<pf&&ma+r<=cd;if(!(r>cd||!e.listeners.size&&!s))for(e.bytes=r,xn.set(e.
key,e),e.listeners.size||fa.add(e.key),ma+=r;xn.size>pf||ma>cd;)hd(fa.values().next().value??xn.keys().next().value)}o(M1,"keepCachedAsset");async function T1(e){let{path:t,version:n,root:r}=e,s=uf;try{
let i=typeof n=="string"&&n.startsWith("reply:")&&Number(n.slice(6))||null,l=typeof n=="string"&&n.startsWith("kept:")?n.slice(5):null,c=await Be(Du,{path:t,root:r,...l?{version:l}:i?{at:i}:{}},2e4);s=
c?.ok&&typeof c.dataUrl=="string"?{state:"ok",asset:c}:{state:"none",code:c?.code??null}}catch{}if(Gn.get(e.key)===e&&!(!e.listeners.size&&(Gn.delete(e.key),s.state!=="ok"))){e.result=s,e.failedAt=s.state===
"ok"?0:Date.now(),M1(e);for(let i of e.listeners)i(s)}}o(T1,"loadAsset");function P1(){for(ud=!1;dd<4&&cr.size;){let e=cr.values().next().value;if(cr.delete(e),!e.listeners.size){Gn.delete(e.key);continue}
dd+=1,T1(e).finally(()=>{dd-=1,hf()})}}o(P1,"pumpAssets");function hf(){!ud&&cr.size&&(ud=!0,queueMicrotask(P1))}o(hf,"scheduleAssetPump");function gd(e,t,n,r){let s=mf(e,t,n),i=md(s),l=ff(i);if(i?l?(hd(
s),i.result=Fs,i.failedAt=0,cr.add(i)):xn.delete(s)&&(xn.set(s,i),fa.delete(s)):(i={key:s,path:e,version:t,root:n,listeners:new Set,result:Fs,failedAt:0},cr.add(i)),Gn.set(s,i),i.listeners.add(r),hf(),
l)for(let c of i.listeners)c(i.result);else i.result!==Fs&&r(i.result);return()=>{i.listeners.delete(r),i.listeners.size||queueMicrotask(()=>{i.listeners.size||Gn.get(s)!==i||(cr.delete(i)||i.result!==
Fs)&&Gn.delete(s)})}}o(gd,"subscribeAsset");function Do(...e){let t=new Set(e.filter(Boolean)),n=o(r=>t.has(r.path)||t.has(r.result.asset?.path),"matches");for(let[r,s]of xn)n(s)&&hd(r);for(let[r,s]of Gn)
n(s)&&(Gn.delete(r),cr.delete(s));pd.set(pd.get()+1)}o(Do,"forgetAsset");function bd(){return te(pd)}o(bd,"usePutBack");function Wt(e,t){let n=bd(),r=Le(Ft),s=Le(fd),i=e?mf(e,t,r):null,l=i&&!s?ff(md(i)):
!1,c=ye(d=>e&&!s?gd(e,t,r,d):()=>{},[e,t,r,n,l,s]);return _u(c,()=>i?md(i)?.result??Fs:uf)}o(Wt,"useAsset");function dr(e,t){let n=Le(Ft),r=Wt(e,t),{state:s,asset:i}=r,l=L(null);me(()=>{s!=="loading"&&
(l.current=s==="ok"?{path:e,version:t,root:n,asset:i}:null)},[e,t,n,s,i]);let c=l.current;return s==="loading"&&c?.path===e&&c.version===t&&c.root===n?{state:"ok",asset:c.asset}:r}o(dr,"useAssetPrevie\
w");async function gf(e,t,n,r,s,i){let l=n[0].toUpperCase()+n.slice(1),c;try{c=await Be(rm,{game:e,...t},6e4)}catch(d){return i(),I.notify({kind:"error",message:`Could not confirm restore of ${n}: ${he(d).
message}`}),!0}if(c?.code==="PARTIAL"||c?.problems?.length){i();let d=c.problems?.[0],p=c.backup?` (snapshot ${c.backup})`:"";return I.notify({kind:"error",message:`Restore of ${n} was incomplete. The\
 previous files were saved${p}.${d?` ${d}`:""}`}),!0}if(!c||c.code==="ERROR")return i(),I.notify({kind:"error",message:`Could not confirm restore of ${n}: ${c?.error??"No restore result was returned."}`}),
!0;if(!c.ok)return I.notify({kind:"error",message:`Could not restore ${n}: ${c.error??"Restore failed."}`}),!1;i();try{let d=r?`${n} ("${r}")`:`${n} (snapshot ${t.id})`;if(await s(`I restored the game\
 to ${d} from the hermretro Builds menu. The previous files are saved. Please build it again and check that it still works.`,r?`Restore ${n} · ${r}`:`Restore ${n}`))return!0}catch(d){return I.notify(
{kind:"error",message:`${l} was restored, but the rebuild request failed: ${he(d).message}`}),!0}return I.notify({kind:"error",message:`${l} was restored. The rebuild request could not be confirmed.`}),
!0}o(gf,"restoreProjectBuild");function bf(e,t){let n=Math.max(0,Math.round(t/1e3-e));return n<5?"just now":n<60?`${n}s ago`:n<3600?`${Math.round(n/60)} min ago`:`${Math.round(n/3600)} h ago`}o(bf,"ago");function Jt(e,t=1e3){let[n,
r]=B(()=>Date.now());return D(()=>{if(!e)return;r(Date.now());let s=setInterval(()=>r(Date.now()),t);return()=>clearInterval(s)},[e,t]),n}o(Jt,"useNow");function Oo(e){let t=Math.max(0,Math.round(e/1e3));
if(t<60)return`${t}s`;let n=Math.floor(t/60);return n<60?`${n}m ${String(t%60).padStart(2,"0")}s`:`${Math.floor(n/60)}h ${n%60}m`}o(Oo,"spanWords");function Ls(e){let t=Math.max(0,Math.floor(e/1e3));return`${Math.
floor(t/60)}:${String(t%60).padStart(2,"0")}`}o(Ls,"clock");function yn(e){if(!e)return"";try{return new Date(e).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}catch{return""}}o(yn,"timeOfDa\
y");function Go({since:e}){let t=Jt(!!e);return e?Ls(t-e):""}o(Go,"Elapsed");async function ha(e,t){let n=await Be(om,{game:e,stored:t},2e4);return n?.ok&&Array.isArray(n.builds)?n.builds:!1}o(ha,"requestBuildSnapshots");function ga(e,t){if(!Array.isArray(t))return null;let n=t.
flatMap(r=>{let s=Array.isArray(r.buildRefs)?r.buildRefs:[],i=Array.isArray(r.buildCalls)?r.buildCalls:[];return(e.buildRef?[e.buildRef]:i.filter(c=>e.resultCall&&e.resultCall.id===c.id&&e.resultCall.
timestamp===c.timestamp).map(c=>c.ref)).filter(c=>s.includes(c)).map(c=>({id:String(r.id),buildRef:c}))});return n.length===1?n[0]:null}o(ga,"snapshotFor");function xf({builds:e,chat:t,game:n}){let r=e[e.length-1]??null,s=[...e].reverse().find(c=>c.state==="built")??null,i="quiet",l;return t?.busy?f("span",{className:"cs-b-pill busy",children:[a("i",{className:"\
cs-b-spin"}),"Working · ",a(Go,{since:t.turnStartedAt??Date.now()})]}):(n?r?.state==="failed"?(i="bad",l=`Build #${r.n} didn’t finish`):r?.state==="unknown"?l=`Build #${r.n} · outcome unknown`:n.state===
"changed"?(i="warn",l=s?`Edited since build #${s.n}`:"Edited since the last build"):s?(i="good",l=`Build #${s.n} · up to date`):n.state==="ready"?(i="good",l="Built · up to date"):n.state==="failed"?
(i="bad",l="The last build failed"):l="No builds yet":l="Setting up",f("span",{className:`cs-b-pill ${i}`,children:[i==="quiet"?null:a("i",{className:"cs-b-pill-dot"}),l]}))}o(xf,"BuildPill");var _1=new Intl.
DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"medium"});function yf({builds:e,busy:t,game:n,stored:r,onShow:s,onRestore:i}){let[l,c]=B(!1),[d,p]=B(null),[u,h]=B(null),[m,g]=B(!1),b=L(null);D(()=>{
if(!l){h(null);return}let E=!0;p(null),ha(n.id,r).then(M=>E&&p(M)).catch(()=>E&&p(!1));let A=o(M=>{b.current&&!b.current.contains(M.target)&&c(!1)},"onDown"),C=o(M=>{M.key==="Escape"&&c(!1)},"onKey");
return window.addEventListener("mousedown",A),window.addEventListener("keydown",C),()=>{E=!1,window.removeEventListener("mousedown",A),window.removeEventListener("keydown",C)}},[l,n.id,r,e]);let y=e[e.
length-1]??null,x=[...e].reverse().map(E=>({build:E,snapshot:ga(E,d),key:E.key})),k=x.find(({build:E,snapshot:A})=>E.state==="built"||E.state==="unknown"&&A)?.build??null,w=new Set(x.map(E=>E.snapshot?.
id)),v=[];for(let E of Array.isArray(d)?d:[]){let A=String(E.id),C=E.builds?.length||E.reason==="build"&&!E.buildRefs?.length,M=E.reason==="before-restore"||Number.isFinite(E.backup?.at),R=Number.isFinite(
E.backup?.at)?E.backup.at:E.at,K=new Date(R);(M||C&&!w.has(A))&&Number.isFinite(R)&&Number.isFinite(K.getTime())&&v.push({key:`snapshot:${A}`,snapshot:{id:A},at:R,savedAt:_1.format(K),backup:M})}return x.
push(...v.sort((E,A)=>A.at-E.at)),f("div",{className:"cs-b-swwrap",ref:b,children:[f(F,{"aria-expanded":l,"aria-haspopup":"menu",onClick:o(()=>c(!l),"onClick"),size:"sm",variant:l?"secondary":"ghost",
children:[a(z,{name:"history",size:13}),a("span",{className:"cs-lbl",children:"Builds"}),e.length?a("span",{className:"cs-faint",children:e.length}):null,a(z,{name:"chevron-down",size:11})]}),l?f("div",
{className:"cs-b-sw-pop cs-b-builds",role:"menu",children:[a("span",{className:"cs-eyebrow",children:"Builds"}),x.length?a("div",{className:"cs-b-sw-list",children:x.map(({build:E,snapshot:A,key:C,savedAt:M,
backup:R})=>{let K=E===y,S=E===k,_=!E||E.state!=="failed"&&!(S&&K&&n.state!=="changed"),T=A?.id===u?.snapshot.id&&A?.buildRef===u?.snapshot.buildRef,N=E?.title??(R?"Before-restore backup":"Saved snaps\
hot"),P=E?`build #${E.n}`:`${N.toLowerCase()} from ${M}`,G=E?[E.endAt?yn(E.endAt):null,E.unfinished?"unfinished":null,E.state==="failed"?"didn’t finish":E.state==="unknown"&&!A?"outcome unknown":S?n.
state==="changed"?"playing now · edited since":"playing now":null].filter(Boolean).join(" · "):R?`${M} · ${A.id}`:M;return f("div",{className:K?"cs-b-brow on":"cs-b-brow",children:[E?a("span",{className:`\
cs-b-bn${E.state==="failed"?" bad":K?"":" old"}`,children:`#${E.n}`}):a(z,{name:"history",size:16}),f("span",{className:"cs-col cs-grow",children:[a("b",{children:N}),a("small",{children:G})]}),u?.key===
C?f("span",{className:"cs-b-brow-acts",children:[a(F,{"aria-label":m?"Restoring…":`Restore ${P}`,disabled:m||t||!T||!_,onClick:o(async()=>{g(!0);try{await i(A,P,E?.title)&&c(!1)}finally{g(!1)}},"onC\
lick"),size:"sm",children:m?"Restoring…":E?`Restore #${E.n}`:"Restore snapshot"}),a(F,{disabled:m,onClick:o(()=>h(null),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):f("span",{className:"\
cs-b-brow-acts",children:[E?a(F,{onClick:o(()=>{c(!1),s(C)},"onClick"),size:"sm",variant:"ghost",children:"Show"}):null,_?a(wt,{label:t?`Wait until ${ae} finishes`:A?`Put the game back to ${P}`:d===null?
"Looking for this build’s files…":d===!1?"Could not load saved builds":"No saved files match this build",children:a("span",{style:{display:"inline-flex"},children:a(F,{disabled:t||m||!A,onClick:o(
()=>h({key:C,snapshot:A}),"onClick"),size:"sm",variant:"outline",children:"Restore"})})}):null]})]},C)})}):d===null?null:a("p",{className:"cs-b-sw-empty cs-small cs-faint",children:d===!1?"Could not l\
oad saved builds":"No builds yet."}),a("p",{className:"cs-b-sw-foot",children:u?"The game as it is now is saved first, then HermRetro builds the restored files as a new build.":"Restore puts back the \
files from an earlier build."})]}):null]})}o(yf,"BuildsMenu");var ba=new Map,zs;function I1(e,t){if(typeof IntersectionObserver!="function"){t(!0);return}return zs??=new IntersectionObserver(n=>{for(let r of n)ba.get(r.target)?.(r.isIntersecting)}),ba.set(e,t),zs.
observe(e),()=>{ba.delete(e),zs.unobserve(e),ba.size||(zs.disconnect(),zs=null)}}o(I1,"observe");function Fo(e=!0){let t=L(null),[n,r]=B(!1);return D(()=>e&&t.current?I1(t.current,r):void 0,[e]),[t,n]}
o(Fo,"useOnScreen");var D1={get:o(()=>null,"get")};function wf(e,t){let n=te(I.state.profile??D1),r=pt().selection?.profile??n,s=e?.imageVersion,i=e?.id,l=ve({queryKey:[W,"gameImage",r,i,s],queryFn:o(async()=>{let c=await mt(
dm,{id:i,version:s});if(c?.ok!==!0)throw Object.assign(new Error(c?.error||"Could not read the game image."),{code:c?.code});return c},"queryFn"),enabled:!!(t&&i&&s),staleTime:1/0,gcTime:30*6e4,refetchInterval:o(
c=>t&&c.state.error?.code==="UNAVAILABLE"?3e4:!1,"refetchInterval"),retry:o((c,d)=>c<1&&!["CHANGED","NO_GAME","INVALID"].includes(d?.code),"retry")});return s?{image:l.data??null,pending:!l.data&&!l.isError}:
{image:e?{thumb:null,cover:!1}:null,pending:!1}}o(wf,"useGameImageQuery");function Lo(e,t){return wf(e,t).image}o(Lo,"useGameImage");function pr(e){let[t,n]=Fo(!!e?.imageVersion),{image:r,pending:s}=wf(
e,n);return[t,r,s]}o(pr,"useVisibleGameImage");function zo({game:e,...t}){let[n,r,s]=pr(e);return a(Fn,{...t,image:r,imageRef:n,pending:s})}o(zo,"Cartridge");function Fn({image:e,imageRef:t,pending:n=!1,title:r,note:s=null,label:i,disabled:l=!1,play:c=!1,
onClick:d,className:p=""}){let u=e?.thumb,h=e?.cover,m=L(!1);return m.current||=n,f("button",{"aria-label":i??r,className:p?`cs-cart ${p}`:"cs-cart",disabled:l,onClick:d,ref:t,type:"button",children:[
a("span",{className:"slot",children:u?a("img",{alt:h?`${r} cover art`:`${r} title screen`,className:m.current?"late":void 0,draggable:!1,src:u}):f("span",{className:"ph",children:[r,s&&!n?a("small",{children:s},
"note"):null]})},"slot"),u&&!h?f("span",{className:"nocover",children:[a(z,{name:"sparkle",size:9}),"No cover"]},"nocover"):null,c?a("span",{className:"hov",children:a("span",{children:a(z,{name:"play",
size:22})})},"hov"):null]})}o(Fn,"CartridgeButton");function _t(e,...t){if(typeof ResizeObserver!="function")return;let n=new ResizeObserver(e);for(let r of t)n.observe(r);return()=>n.disconnect()}o(_t,"watchSize");function Kt(e,{approx:t=!1,unit:n=null}={}){if(n==="MB"&&(e=e||0),!Number.isFinite(e)||e<0)return"";let r=e/1e6,s=n==="MB"?`${Math.round(r).toLocaleString()} MB`:n==="KB"?`${Math.max(1,Math.round(e/1024))}\
 KB`:r>=1e3?`${(r/1e3).toFixed(1)} GB`:r>=100?`${Math.round(r)} MB`:`${r.toFixed(1)} MB`;return t?`≈ ${s}`:s}o(Kt,"formatBytes");var xd=o(e=>`"${e.title}"${e.projectRoot?` (${e.projectRoot})`:""}`,"gameLabel");function js(e){return`Build ${xd(e)} and its playable web player, so I can play it on the Emulator page of hermretro.`}
o(js,"buildPrompt");var yd={gbstudio:"GB Studio",gbdk:"GBDK"},Us={ready:["good","Ready"],changed:["warn","Changed since last build"],failed:["bad","Build failed"],unbuilt:["quiet","Not built yet"],romChanged:["bad","ROM \
changed"]};function vf(e,{kind:t=!0,now:n=Date.now()}={}){return[t?yd[e.kind]??e.kind??null:null,e.rom?.size?Kt(e.rom.size,{unit:"KB"}):null,e.rom?.builtAt?`built ${bf(e.rom.builtAt,n)}`:"never built"].
filter(Boolean)}o(vf,"gameMeta");function Af(e){return`The last build of ${xd(e)} failed${e.error?`:
${e.error}
`:". "}Find the cause, fix it, rebuild, and show me the result.`}o(Af,"fixPrompt");function kf({game:e}){let[t,n]=pr(e);return a("span",{"aria-hidden":!0,className:n?.thumb?"cs-b-sw-thumb":"cs-b-sw-thumb ph",ref:t,children:n?.thumb?a("img",{alt:"",className:"cs-b-sw-thumb",draggable:!1,
src:n.thumb}):a(z,{name:e?"game":"sparkle",size:12})})}o(kf,"SwitcherThumb");function Sf(e,t,n,r){let s=o((i,l)=>i?.waiting?"Needs your answer":i?.busy?`${ae} is working…`:i?.unread?"New reply":l,"s\
ub");return[...t.map(i=>{let l=n[i.storedId]??null;return{key:`pending:${i.storedId}`,title:i.name||"New game",sub:s(l,"Setting up…"),state:l,game:null,pending:i,stored:i.storedId}}),...e.filter(i=>i.
buildSession||i.id===r).map(i=>{let l=i.buildSession?n[i.buildSession]??null:null,c=!!i.buildSession&&i.session?.thisProfile!==!1;return{key:i.id,title:i.title,sub:i.buildSession?s(l,(Us[i.state]??Us.
unbuilt)[1]):"New editing chat",state:l,game:i,stored:c?i.buildSession:null}})]}o(Sf,"switcherEntries");var wd=o(e=>e?.waiting?a("i",{"aria-label":"Needs your answer",className:"dot wait"}):e?.busy?a(
"i",{"aria-label":`${ae} is working`,className:"cs-b-spin"}):e?.unread?a("i",{"aria-label":"New reply",className:"dot new"}):null,"statusMark"),O1=o(e=>(Us[e.state]??Us.unbuilt)[1],"libraryWhen");function Ef({
entries:e,library:t,selected:n,title:r,onSelect:s,onOpenChat:i,onStop:l,onDiscard:c,request:d=null,onRequestSeen:p=o(()=>{},"onRequestSeen")}){let[u,h]=B(!1),[m,g]=B("menu");D(()=>{d&&(g(d.view==="lib\
rary"&&t.length?"library":"menu"),h(!0),p())},[d?.seq]);let[b,y]=B(""),[x,k]=B(null),w=L(null),v=L(null),E=e.filter(H=>H.key!==n),A=E.filter(H=>H.state?.waiting).length,C=E.filter(H=>H.state?.busy&&!H.
state?.waiting).length,M=E.some(H=>H.state?.unread),R=b.trim().toLowerCase(),K=R?t.filter(H=>H.title.toLowerCase().includes(R)):t,S=o(()=>{h(!1),g("menu"),y(""),k(null)},"close");D(()=>{if(!u)return;let H=o(
()=>[...w.current?.querySelectorAll?.(x?".cs-b-ctx button:not(:disabled)":".cs-b-sw-pop button")??[]],"items"),ee=o(Q=>{w.current&&!w.current.contains(Q.target)?S():x&&!Q.target.closest?.(".cs-b-ctx")&&
k(null)},"away"),V=o(Q=>{if(Q.key==="Escape")Q.preventDefault(),x?k(null):m==="library"?(g("menu"),y("")):(S(),w.current?.querySelector?.(".cs-b-sw")?.focus?.());else if(Q.key==="ArrowDown"||Q.key==="\
ArrowUp"){let oe=H(),le=oe.indexOf(document.activeElement);Q.preventDefault(),oe[(le+(Q.key==="ArrowDown"?1:-1)+oe.length)%oe.length]?.focus?.()}},"key");return document.addEventListener("mousedown",ee),
window.addEventListener("keydown",V),()=>{document.removeEventListener("mousedown",ee),window.removeEventListener("keydown",V)}},[u,m,!!x]),D(()=>{if(u)if(x)w.current?.querySelector?.(".cs-b-ctx butto\
n:not(:disabled)")?.focus?.();else if(m==="library")w.current?.querySelector?.(".cs-b-sw-search input")?.focus?.();else{let H=[...w.current?.querySelectorAll?.(".cs-b-sw-pop button")??[]];(H.find(ee=>ee.
getAttribute("aria-current")==="true")??H[0])?.focus?.()}},[u,m,x?.key]);let _=o(H=>{S(),s(H)},"pick"),T=o((H,ee,V)=>{if(!H.stored)return;let Q=v.current?.getBoundingClientRect?.();k({key:H.key,x:Q?ee-
Q.left:16,y:Q?V-Q.top:16})},"openMenuAt"),N=x?e.find(H=>H.key===x.key):null,P=N?f("div",{"aria-label":`${N.title} options`,className:"cs-b-ctx",role:"menu",style:{left:Math.min(x.x,200),top:x.y},children:[
f("button",{onClick:o(()=>{S(),i(N.stored)},"onClick"),role:"menuitem",type:"button",children:[a(z,{name:"link-external",size:12}),"Open in full chat"]}),a("hr",{}),f("button",{className:"danger",disabled:!!N.
state?.busy,onClick:o(()=>{S(),N.pending?c(N.pending):l(N.game)},"onClick"),role:"menuitem",title:N.state?.busy?`Wait for ${ae} to finish first`:void 0,type:"button",children:[a(z,{name:"close",size:12}),
N.pending?"Discard":"Stop editing"]})]}):null,O=e.filter(H=>H.game).map(H=>H.title),q=O.length?O.length===1?`${O[0]} is already open above.`:O.length===2?`${O[0]} and ${O[1]} are already open above.`:
`${O.length} games you’re editing are already open above.`:null,$=[f("button",{"aria-current":n==="new"?"true":void 0,className:"cs-b-game cs-b-sw-new",onClick:o(()=>_("new"),"onClick"),role:"menuit\
em",type:"button",children:[a("span",{className:"cs-b-sw-thumb add",children:a(z,{name:"add",size:14})}),a("b",{children:"New game"})]},"new"),t.length?f("button",{"aria-haspopup":"menu",className:"cs\
-b-game cs-b-sw-new",onClick:o(()=>g("library"),"onClick"),role:"menuitem",type:"button",children:[a("span",{className:"cs-b-sw-thumb edit",children:a(z,{name:"edit",size:12})}),f("span",{className:"n\
m",children:[a("b",{children:"Edit a game"}),a("small",{children:"Open one from your library"})]}),a("span",{className:"cs-b-sw-go",children:a(z,{name:"chevron-right",size:13})})]},"edit"):null,e.length?
a("p",{className:"cs-eyebrow",children:"Editing now"},"eyebrow"):null,a("div",{className:"cs-b-sw-list",children:e.map((H,ee)=>f("button",{"aria-current":n===H.key?"true":void 0,className:`cs-b-game${H.
state?.waiting?" wait":""}`,onClick:o(()=>_(H.key),"onClick"),onContextMenu:o(V=>{H.stored&&(V.preventDefault(),T(H,V.clientX,V.clientY))},"onContextMenu"),onKeyDown:o(V=>{if(H.stored&&(V.key==="Conte\
xtMenu"||V.shiftKey&&V.key==="F10")){V.preventDefault();let Q=V.currentTarget.getBoundingClientRect();T(H,Q.left+40,Q.bottom-4)}},"onKeyDown"),role:"menuitem",type:"button",children:[a(kf,{game:H.game}),
f("span",{className:"nm",children:[a("b",{children:H.title}),a("small",{children:H.sub})]}),wd(H.state),ee<9?f("span",{className:"cs-b-sw-key",children:["Ctrl ",ee+1]}):null]},H.key))},"list"),e.length||
t.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:"Games you make here show up in this list."},"empty")],J=[f("button",{className:"cs-b-sw-back",onClick:o(()=>{g("menu"),y("")},"onClick"),
type:"button",children:[a(z,{name:"chevron-left",size:13}),"Edit a game"]},"back"),f("label",{className:"cs-b-sw-search",children:[a(z,{name:"search",size:12}),a("input",{"aria-label":"Search your gam\
es",onChange:o(H=>y(H.target.value),"onChange"),onKeyDown:o(H=>{H.key==="Enter"&&K[0]&&(H.preventDefault(),_(K[0].id))},"onKeyDown"),placeholder:"Search your games",value:b})]},"search"),a("div",{className:"\
cs-b-sw-list",children:K.map(H=>f("button",{className:"cs-b-game",onClick:o(()=>_(H.id),"onClick"),role:"menuitem",type:"button",children:[a(kf,{game:H}),f("span",{className:"nm",children:[a("b",{children:H.
title}),a("small",{children:O1(H)})]}),a("span",{className:"go",children:"Start editing"})]},H.id))},"shelf"),K.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:R?"No game by that name.":
"Every game is already open above."},"none"),q?a("p",{className:"cs-b-sw-foot",children:q},"foot"):null];return f("div",{className:"cs-b-swwrap",ref:w,children:[f("button",{"aria-expanded":u,"aria-has\
popup":"menu","aria-label":`${r}: switch game`,className:`cs-b-sw${u?" open":""}`,onClick:o(()=>u?S():h(!0),"onClick"),type:"button",children:[a("h2",{className:"cs-word",children:r}),a(z,{name:"chevr\
on-down",size:14})]}),A?a("button",{className:"cs-b-needs",onClick:o(()=>h(!0),"onClick"),title:E.filter(H=>H.state?.waiting).map(H=>H.title).join(", "),type:"button",children:`${A} needs you`}):C?f("\
span",{className:"cs-b-others",children:[a("i",{className:"cs-b-spin"}),`${C} working`]}):M?a("i",{"aria-label":"Another game has a new reply",className:"cs-b-otherdot"}):null,u?f("div",{"aria-label":m===
"library"?"Edit a game":"Your games",className:`cs-b-sw-pop${m==="library"?" lib":""}`,ref:v,role:"menu",children:[...m==="library"?J:$,P]}):null]})}o(Ef,"BuildSwitcher");var vd=126,Kf=560;function G1(e){let t=o(r=>r.state?.waiting?0:r.pending?1:2,"rank"),n=o(r=>r.pending?r.pending.createdAt??1/0:0,"started");return e.map((r,s)=>({entry:r,index:s})).sort((r,s)=>t(r.entry)-
t(s.entry)||n(s.entry)-n(r.entry)||r.index-s.index).map(r=>r.entry)}o(G1,"shelfOrder");function F1(e){return e?e.state==="unbuilt"||e.state==="failed"?"No build yet":"Title screen after first play":"B\
eing set up"}o(F1,"labelNote");function L1(e,t,n){let r=Math.max(1,Math.floor((e+26)/vd));return t+(n?1:0)<=r?t:Math.max(0,r-1)}o(L1,"shelfFit");function Cf({entries:e,others:t,onSelect:n,onAll:r}){let s=L(
null),[i,l]=B({width:5*vd,height:Kf});D(()=>{let u=s.current?.parentElement;if(!u||typeof ResizeObserver!="function")return;let h=o(()=>l({width:Math.min(u.clientWidth-48,8*vd),height:u.clientHeight}),
"measure");return h(),_t(h,u)},[]);let c=G1(e);if(!c.length||i.height<Kf)return a("div",{"aria-hidden":!0,className:"cs-b-shelf-probe",ref:s});let d=c.slice(0,L1(i.width,c.length,t.length>0)),p=c.length-
d.length+t.length;return f("nav",{"aria-label":"Your games",className:"cs-b-shelf","data-at-flat":"",ref:s,children:[...d.map(u=>f("div",{className:`cs-b-shelf-cart${u.state?.waiting?" wait":""}`,children:[
a(zo,{game:u.game,label:`${u.title}, ${u.sub}`,note:F1(u.game),onClick:o(()=>n(u.key),"onClick"),title:u.title}),f("span",{className:"cap",children:[a("b",{title:u.title,children:u.title}),f("small",{
children:[wd(u.state),u.sub]})]})]},u.key)),p?f("div",{className:"cs-b-shelf-cart all",children:[a("button",{"aria-label":`All games: ${p} more`,className:"cs-b-shelf-more",onClick:o(()=>r(c.length>d.
length?"menu":"library"),"onClick"),type:"button",children:`+${p}`}),f("span",{className:"cap",children:[a("b",{children:"All games"}),a("small",{children:t.length?"With your library":"Being worked on"})]})]},
"all"):null]})}o(Cf,"CartShelf");var Ad=xe(!1);function Ct(){return!!Ad.get()}o(Ct,"isUpdating");function xa(){return!!te(Ad)}o(xa,"useUpdating");function Xt(e){Ad.set(!!e)}o(Xt,"setUpdating");var Zt="hermretro is updating. You can s\
tart again in a moment.";var ur=o(e=>e.key??e.path,"attachmentKey");function kd(e,t){let n=new Set(e.map(ur));return[...e,...t.filter(r=>!n.has(ur(r)))]}o(kd,"mergeAttachments");var Nf=o(e=>e.detail??`About ${e.path}:`,"attac\
hmentLine");var ya=new Set(["openai-codex","openai-api"]),qr=o((e,t)=>ya.has(e)&&t?.fast===!0,"hasFastMode"),$s=o((e,t)=>({model:t.model,provider:t.provider,...e&&!qr(t.provider,t.caps)?{fast:!1}:{}}),"modelChoic\
e");var Ws="chromatic_present_game",Hr="chromatic_rom_build",Bf=new Set([Hr,"chromatic_web_preview"]),wa="chromatic_build_report",mr="delegate_task";var va=["subagent.spawn_requested","subagent.start","subagent.tool","subagent.thinking","subagent.progress","subagent.complete"],Ed="async_delegation_complete",z1=/^\[ASYNC DELEGATION (?:BATCH COMPLETE|COMPLETE|TASK FAILED) — [^\]\n]+\]\r?\n(?:A background (?:fan-out unit|subagent) you dispatched earlier|One subagent in a background fan-out you dispatched)/;var Oe=o(e=>typeof e=="string"?e:"","text"),en=o(e=>typeof e=="number"&&Number.isFinite(e)?e:null,"number"),Ln=o((e,t=220)=>{let n=Oe(e).replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-1)}\
…`:n},"oneLine");function qs(e,t=!1){return e==="completed"||e==="success"?"done":["interrupted","cancelled","canceled"].includes(e)?"stopped":t||["failed","error","timeout","rejected","stalled"].includes(
e)?"failed":"working"}o(qs,"helperStatus");var Mf=o(e=>e.status!=="working","settled");function j1(e,t){let n=e.at(-1);return n&&n.name===t.name&&n.text===t.text?e:[...e,t].slice(-4)}o(j1,"withTail");
function U1(e,t,n,r){return n||(t==="subagent.thinking"?r??(e?.name?{...e,done:!0}:e):r&&!e?.name?r:e)}o(U1,"activityOf");function Tf(e={},t,n=Date.now()){let r=t.payload??{},s=Oe(r.subagent_id);if(!s)
return e;let i=e[s],l=t.type==="subagent.spawn_requested"||t.type==="subagent.start";if(!i&&!l&&t.type!=="subagent.complete"||i&&Mf(i))return e;let c=t.type==="subagent.complete",d=c?qs(Oe(r.status),!0):
"working",p=t.type==="subagent.tool"&&Oe(r.tool_name)?{name:r.tool_name,text:Ln(r.tool_preview??r.text,160)}:null,u=(t.type==="subagent.thinking"||t.type==="subagent.progress")&&Ln(r.text)?{text:Ln(r.
text)}:null,h=en(r.duration_seconds),m={id:s,parentId:Oe(r.parent_id)||i?.parentId||null,depth:en(r.depth)??i?.depth??1,goal:Oe(r.goal)||i?.goal||"",model:Oe(r.model)||i?.model||null,delegationId:Oe(r.
delegation_id)||i?.delegationId||null,childSession:Oe(r.child_session_id)||i?.childSession||null,taskIndex:en(r.task_index)??i?.taskIndex??0,taskCount:en(r.task_count)??i?.taskCount??1,status:d,activity:U1(
i?.activity??null,t.type,p,u),tail:p?j1(i?.tail??[],p):i?.tail??[],summary:c&&Ln(r.summary||r.text,400)||null,startedAt:i?.startedAt??n,endedAt:c?n:null,duration:c?h:null},g={...e,[s]:m},b=Object.keys(
g);for(let y of b.slice(0,Math.max(0,b.length-60)))delete g[y];return g}o(Tf,"reduceHelpers");function Pf(e={},t=[],n=Date.now()){let r=e;for(let s of Array.isArray(t)?t:[]){let i=Oe(s?.subagent_id),l=r[i];
if(!i||l&&Mf(l))continue;let c=qs(Oe(s.status)),d=en(s.started_at),p=Oe(s.last_tool);r={...r,[i]:{tail:[],activity:p?{name:p,text:""}:null,summary:null,endedAt:c==="working"?null:n,duration:null,...l,
id:i,parentId:Oe(s.parent_id)||l?.parentId||null,depth:en(s.depth)??l?.depth??1,goal:Oe(s.goal)||l?.goal||"",model:Oe(s.model)||l?.model||null,delegationId:Oe(s.delegation_id)||l?.delegationId||null,childSession:Oe(
s.child_session_id)||l?.childSession||null,taskIndex:l?.taskIndex??null,taskCount:l?.taskCount??null,status:c,startedAt:d?d*1e3:l?.startedAt??n}}}return r}o(Pf,"rosterHelpers");function Rf(e,t){return{
index:en(e.task_index)??t,status:qs(Oe(e.status)||(e.error?"failed":"completed"),!0),summary:Ln(e.summary||e.error,400)||null,duration:en(e.duration_seconds),subagentId:Oe(e.subagent_id)||null,model:Oe(
e.model)||null}}o(Rf,"outcomeOf");var Sd=o(e=>Array.isArray(e)?e.filter(t=>t&&typeof t=="object"):[],"entries");function _f(e){if(!e||typeof e!="object")return null;let t=Sd(e.results),n=Oe(e.delegation_id)||
null;if(!n&&!t.length)return null;let r=Array.isArray(e.goals)?e.goals.map(d=>Ln(d,400)):[],s=Sd(e.refused).map(Rf),i=Array.isArray(e.subagent_ids)?e.subagent_ids.map(d=>Oe(d)||null):[],l=r.length?r.map(
(d,p)=>p).filter(d=>!s.some(p=>p.index===d)):i.map((d,p)=>p),c=[];return i.forEach((d,p)=>{c[l[p]??p]=d}),{delegationId:n,goals:r,started:l,subagentIds:Array.from(c,d=>d??null),refused:s,units:Sd(e.units).
map(d=>({delegationId:Oe(d.delegation_id)||null,indexes:Array.isArray(d.task_indexes)?d.task_indexes.filter(p=>en(p)!=null):[]})),results:t.map(Rf)}}o(_f,"delegationOf");var $1={Completed:"done",Incomplete:"\
done",Cancelled:"stopped",Interrupted:"stopped"},W1=/^Subagent Tasks? ([A-Za-z ]+?): ([\s\S]*?)(?: \(\d+ tasks\))?$/,q1=/^--- [✓✗⚠] TASK (\d+)\/\d+(?:: [\s\S]*?)? {2}\(status=([a-z_]+)[^\n]*\) ---\r?\n/gm;
function H1(e){let t=e?.display_metadata;if(typeof t=="string")try{return JSON.parse(t)??{}}catch{return{}}return t&&typeof t=="object"?t:{}}o(H1,"metadataOf");function Y1(e){if(e.startsWith("[ASYNC D\
ELEGATION BATCH COMPLETE")){let i=[...e.matchAll(q1)];return i.map((l,c)=>{let d=i[c+1]?.index??e.length,p=e.slice(l.index+l[0].length,d).replace(/\nFull live transcript[^\n]*/g,""),u=/, ([\d.]+)s(?:,|\) ---)/.
exec(l[0])?.[1];return{index:Number(l[1])-1,status:qs(l[2],!0),summary:Ln(p,400)||null,duration:u?Number(u):null}})}let t=/^Status: ([a-z_]+)/m.exec(e)?.[1],n=/^\[ASYNC DELEGATION TASK FAILED[^\]]*, task (\d+)\/\d+\]/.
exec(e)?.[1],r=n?/^Error: (.*)$/m.exec(e)?.[1]??"":/^--- (?:RESULT|ERROR) ---\r?\n([\s\S]*)$/m.exec(e)?.[1]??"",s=/Duration: ([\d.]+)s/.exec(e)?.[1];return t?[{index:n?Number(n)-1:0,status:qs(t,!0),summary:Ln(
r,400)||null,duration:s?Number(s):null}]:[]}o(Y1,"noticeTasks");function Aa(e){return e?.display_kind?e.display_kind===Ed:z1.test(Oe(e?.text??e?.content))}o(Aa,"isHelperNotice");function ka(e,t=Oe(e?.
text)||Oe(e?.content)){let n=H1(e),r=Oe(e?.display_text)||Oe(n.display_text),s=W1.exec(r.trim()),i=Y1(t),l=en(n.task_count)??(i.length||1),d=(en(n.failed_count)??i.filter(u=>u.status==="failed").length)<
l?"done":"failed",p=s?$1[s[1]]??(/Issues/.test(s[1])?d:"failed"):i.length?d:"done";return{delegationId:Oe(n.delegation_id)||/^\[ASYNC DELEGATION[^\]—]*— ([^\],]+)/.exec(t)?.[1]?.trim()||null,title:Ln(
s?.[2]??/^Original goal: (.*)$/m.exec(t)?.[1]??"",200),outcome:p,line:l===1?i[0]?.summary??null:null,count:l,tasks:i,early:t.startsWith("[ASYNC DELEGATION TASK FAILED")}}o(ka,"helperNotice");function Sa(e){
let t=new Map;for(let n of e.map(r=>r.notice).filter(r=>r?.delegationId))t.set(n.delegationId,[...t.get(n.delegationId)??[],n]);return t}o(Sa,"noticesOf");function Ea(e,t,n){let r=[t.delegationId,...t.
units.filter(i=>i.indexes.includes(n)).map(i=>i.delegationId)],s=null;for(let i of r.flatMap(l=>l?e.get(l)??[]:[]))s=i.tasks.find(l=>l.index===n)??(i.tasks.length||i.early?null:{index:n,status:i.outcome,
summary:null,duration:null})??s;return s}o(Ea,"noticedTask");var Q1=new Set(["added","changed","removed"]),V1=new Set(["passed","failed","not run","blocked","needs review"]),J1=100,X1=9,Z1=160,wn=o((e,t)=>typeof e=="string"&&e.trim()?e.trim().slice(0,t):null,"l\
ine"),Hs=o((e,t,n)=>Array.isArray(e)?e.map(r=>wn(r,n)).filter(Boolean).slice(0,t):[],"lines");function Kd(e,t,n=null){let r=wn(e,Z1);return r?{reason:r,notVerified:Hs(t,8,300),notCurrent:wn(n,300)}:null}
o(Kd,"normalizeUnfinished");function Cd(...e){let t=e.filter(Boolean);return t.length?{reason:t[0].reason,notVerified:[...new Set(t.flatMap(n=>n.notVerified))],notCurrent:t.find(n=>n.notCurrent)?.notCurrent??
null}:null}o(Cd,"mergeUnfinished");function Nd(e){if(!e||typeof e!="object")return null;let t=wn(e.title,60),n=wn(e.summary,400);if(!t&&!n)return null;let r=(Array.isArray(e.checks)?e.checks:[]).map(s=>({
id:wn(s?.id,X1),text:wn(s?.text,100),result:V1.has(s?.result)?s.result:"not run"})).filter(s=>s.id&&s.text).slice(0,J1);return{title:t,summary:n,changes:(Array.isArray(e.changes)?e.changes:[]).map(s=>({
kind:Q1.has(s?.kind)?s.kind:"changed",text:wn(s?.text,140),asset:wn(s?.asset,4096)})).filter(s=>s.text).slice(0,8),tested:Hs(e.tested,6,100),untested:Hs(e.untested,6,100),checks:r,difficulty:wn(e.difficulty,
240),notes:Hs(e.notes,3,200),suggestions:Hs(e.suggestions,4,60),unfinished:Kd(e.unfinished,e.notVerified)}}o(Nd,"normalizeReport");var Ys=o(e=>`${e.id} · ${e.text}`,"checkLine");function If(e){let t=e?.
checks??[],n=new Set(["passed","failed"]);return{tested:[...e?.tested??[],...t.filter(r=>r.result==="passed").map(Ys)],failed:t.filter(r=>r.result==="failed").map(Ys),untested:[...e?.untested??[],...t.
filter(r=>!n.has(r.result)).map(r=>`${Ys(r)}${r.result==="not run"?"":` (${r.result})`}`)]}}o(If,"reportLines");var jo=o((e,t)=>String(e??"")===wa?Nd(t):null,"reportOf");function vn(e){if(e&&typeof e=="object")return e._multimodal?vn(e.text_summary??e.content?.[0]?.text):e;if(typeof e=="string")try{let t=JSON.parse(e);return t&&typeof t=="object"?t:null}catch{return null}
return null}o(vn,"toolResultObject");function Of(e,t){if(typeof t?.buildRef=="string"&&t.buildRef)return t.buildRef;let n=t?.truncated===!0?t.output:e,r=typeof n=="string"&&n.startsWith(`<persisted-ou\
tput>
`)?n.split(/^Preview \(first [0-9]+ chars\):\n/m,2)[1]:t?.truncated===!0?n:null;return/^\{\s*"buildRef"\s*:\s*"([0-9a-f]{32})"\s*[,}]/.exec(r??"")?.[1]??null}o(Of,"toolBuildRef");function Gf(e){if(typeof e==
"string")try{return JSON.parse(e)}catch{return null}return e}o(Gf,"jsonValue");function Df(e){let t=Gf(e);return t&&typeof t=="object"?t:null}o(Df,"callArgs");function tn(e,t,n){let r=Df(n);if(t==="to\
ol_call"){let s=Gf(r?.calls??(r?.name?[r]:null)),i=Array.isArray(s)?s:s&&typeof s=="object"?[s]:[];if(i.length)return i.map((l,c)=>({id:e==null||i.length===1?e:`${e}:${c}`,name:String(l?.name??"tool").
trim(),args:Df(l?.arguments)}))}return[{id:e,name:String(t??"tool"),args:r}]}o(tn,"unwrapCalls");function Ka(e){let t=vn(e?.result);return!!(e?.error||e?.is_error===!0||t?.ok===!1||t?.isError===!0||t?.structuredContent?.success===!1||t&&typeof t.error=="string"&&t.error)}o(Ka,"toolFailed");function eA(e,t){
return t.success!==!1?null:(Array.isArray(t.diagnostics)?t.diagnostics:[]).find(s=>s?.severity==="error"&&typeof s.message=="string")?.message??(typeof e.result=="string"&&e.result?e.result:null)}o(eA,
"engineError");var tA=["name","file_path","path","command","image_url","assetPath","outputPath","sourcePath","kind","query","url","question","questions","goal","sceneId","note","action"],nA=16;function Yr(e){
if(!e||typeof e!="object")return null;let t={};for(let n of tA){let r=e[n];typeof r=="string"?t[n]=r.length>400?`${r.slice(0,400)}…`:r:n==="questions"&&Array.isArray(r)&&(t.questions=r.slice(0,8).map(
s=>typeof s=="string"?s:String(s?.question??"")).filter(Boolean))}return Array.isArray(e.tasks)&&(t.goals=e.tasks.slice(0,nA).map(n=>String(n?.goal??"").trim().slice(0,400))),Object.keys(t).length?t:null}
o(Yr,"stepArgs");function Ca(e,t,n=!0){let r=vn(t),s=n&&e===Hr?Of(t,r):null;if(!r&&!s)return null;let i=r??{},l=i.structuredContent&&typeof i.structuredContent=="object"?i.structuredContent:{},c=o(g=>typeof g==
"string"&&g?g:null,"text"),d=(Array.isArray(i.images)?i.images:[]).map(g=>typeof g?.file=="string"?g.file.replace(/^MEDIA:/,""):null).filter(Boolean),p=String(e??"")===wa&&i.ok===!0?Nd(i.report):null,
u=String(e??"")===Ws&&i.ok===!0,h=(Array.isArray(l.imported)?l.imported:[]).map(g=>c(g?.assetPath)).filter(Boolean),m=String(e??"")===mr?_f(i):null;return{error:(c(i.error)??eA(i,l))?.slice(0,400)??null,
projectRoot:c(l.projectRoot),assetPath:c(l.assetPath),...h.length?{assetPaths:h}:{},outputPath:c(l.outputPath)??(c(l.path)&&/\.(png|gif)$/i.test(l.path)?l.path:null),buildRef:s,images:/(?:^|_)emulator_/.
test(String(e))?d:d.slice(0,8),note:u?c(i.studio?.note):null,unfinished:u?Kd(i.unfinished?.request,i.unfinished?.notVerified,i.unfinished?.notCurrent):null,report:p,reportedAt:p&&Number.isFinite(i.reportedAt)&&
i.reportedAt>0?i.reportedAt:null,...m?{helpers:m}:{}}}o(Ca,"stepInfo");function zn(e,t){if(!t||typeof t!="object")return e;let n=e.info??{},r={model:typeof t.model=="string"&&t.model?t.model:n.model??
null,provider:typeof t.provider=="string"&&t.provider?t.provider:n.provider??null,effort:typeof t.reasoning_effort=="string"?t.reasoning_effort:n.effort??"",fast:typeof t.fast=="boolean"?t.fast:n.fast??
!1};return r.model===n.model&&r.provider===n.provider&&r.effort===n.effort&&r.fast===n.fast?e:{...e,info:r}}o(zn,"withInfo");var Na=xe(null),Bd=o(()=>Na.get(),"buildShowing"),fr=xe({});function $o(e,t){let n=fr.get();fr.set({...n,[e]:{seq:(n[e]?.seq??0)+1,text:t}})}o($o,"injectBuildDraft");var Ce=xe({}),Ba=o(e=>!!(e?.runtime&&
!e.busy&&!e.opening&&!e.queued?.length&&!e.lost?.length),"buildChatIdle"),hr=xe(new Set),Lt=new Map,Qs=o(e=>Lt.has(e),"isBuildSession"),Uo=new Map,Ff=["message.start","message.delta","message.interim",
"message.complete","reasoning.delta","reasoning.available","thinking.delta","status.update","tool.generating","tool.start","tool.progress","tool.complete","approval.request","clarify.request","approva\
l.settled","clarify.settled","error","session.replay_gap","session.info",...va],Wo=xe(null),Ra=o((e,{key:t,id:n,origin:r})=>Wo.set({stored:e,key:t,id:n,origin:r}),"openHelperPanel"),Ma=o(()=>Wo.set(null),
"closeHelperPanel"),Lf=o(()=>typeof jr=="function"?jr():globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.random().toString(16).slice(2)}`,"newId");async function Rd(){let e=ut()?.route;if(!e||
typeof I.retainProfile!="function")return;let t=JSON.stringify([e.connectionId??sr(),$e(e)??"default"]),n=Uo.get(t);if(n){await n;return}let r=Promise.resolve().then(()=>I.retainProfile(e,{spawnPriority:"\
foreground"})).catch(s=>{Uo.get(t)===r&&Uo.delete(t),console.warn("[hermretro] could not keep the studio profile connection open:",he(s).message)});Uo.set(t,r),await r}o(Rd,"retainChatRoute");function Ta(e){
return{...e,openId:null,runtime:null,seq:null,epoch:null,segments:{},opening:!1,unsettled:!1,waiting:!1,failure:null}}o(Ta,"detachedChat");function zf(){for(let n of Uo.values())n.then(r=>r?.()).catch(
()=>{});Uo.clear(),Lt.clear();let e=Ce.get(),t=Object.entries(e).filter(([,n])=>n.runtime||n.opening);if(t.length){let n={...e};for(let[r,s]of t)n[r]=Ta(s);Ce.set(n)}}o(zf,"releaseBuildChats");async function Ye(e,t={},n){
let r=ut();if(!r)throw new mn;let{route:s}=r;return s?I.requestProfile(s,e,t,n,{spawnPriority:"foreground"}):I.request(e,t,n)}o(Ye,"chatRequest");function jf(e=[]){let t=new Set(e);for(let[n,r]of Lt)t.
has(r)&&Lt.delete(n);for(let n of t)Ce.get()[n]&&Ne(n,r=>({...Ta(r),busy:!1,missing:!0,deleted:!0}))}o(jf,"forgetDeletedChats");function Ne(e,t){let n=Ce.get(),r=n[e]??{stored:e,items:[],busy:!1,segments:{}},
s=t(r);s!==r&&Ce.set({...n,[e]:s})}o(Ne,"patchChat");var Uf=new Map;async function Pa(e,t){let n=Ce.get()[e];return n?.runtime?(Ne(e,r=>({...r,heldPick:{...r.heldPick??{},...t}})),n.busy?{ok:!0,held:!0}:jn(e)):{ok:!1}}o(Pa,"pickBuildModel");async function jn(e,{
confirmed:t=!1}={}){let n=Ce.get()[e],r=n?.heldPick;if(!n?.runtime||!r||n.applyingPick)return{ok:!1};Ne(e,s=>({...s,applyingPick:!0}));try{if(r.model&&r.provider){let l=await Ye("config.set",{session_id:n.
runtime,key:"model",value:`${r.model} --provider ${r.provider} --session`,...t?{confirm_expensive_model:!0}:{}});if(l?.confirm_required)return Ne(e,c=>({...c,applyingPick:!1,pickConfirm:{message:String(
l.confirm_message||"This model costs more to run.")}})),{ok:!1,confirm:!0};Ne(e,c=>zn(c,{model:r.model,provider:r.provider}))}r.effort&&(await Ye("config.set",{session_id:n.runtime,key:"reasoning",value:r.
effort}),Ne(e,l=>zn(l,{reasoning_effort:r.effort})));let s=r.fast===!0&&r.model&&r.fastOk===!1?!1:r.fast;typeof s=="boolean"&&(await Ye("config.set",{session_id:n.runtime,key:"fast",value:s?"fast":"no\
rmal"}),Ne(e,l=>zn(l,{fast:s}))),Ne(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l,h=c&&c!==r?c:null;return h?{...u,heldPick:h}:u});let i=Ce.get()[e];return i?.heldPick&&!i.busy&&jn(e),{ok:!0}}catch(s){
let{message:i}=he(s);return Uf.set(e,Date.now()),Ne(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l;return u}),I.notify({kind:"error",message:`Could not switch: ${i}`}),{ok:!1}}}o(jn,"applyB\
uildPick");async function $f(e,t=3e4){let n=Date.now();for(;Date.now()-n<t;){let r=Ce.get()[e];if((Uf.get(e)??0)>=n)return{ok:!1};if(!r?.heldPick||r.pickConfirm)return{ok:!0};r.applyingPick?await new Promise(
s=>setTimeout(s,25)):await jn(e)}return{ok:!0}}o($f,"settleBuildPick");function Wf(e){Ne(e,t=>{let{heldPick:n,pickConfirm:r,applyingPick:s,...i}=t;return i})}o(Wf,"cancelBuildPick");var rA=200;function oA(e){let t=Sa(e);return e.some(n=>n.kind==="tools"&&n.tools.some(r=>{let s=r.info?.helpers;return r.name===mr&&(r.state==="running"||s&&!s.results.length&&s.started.some(i=>!Ea(t,
s,i)))}))}o(oA,"helpersMayRun");async function qf(e){let t=Ce.get()[e];if(!(!t?.runtime||!oA(t.items??[])))try{let n=await Ye("subagent.list",{session_id:t.runtime});Array.isArray(n?.subagents)&&Ne(e,
r=>({...r,helpers:Pf(r.helpers,n.subagents)}))}catch{}}o(qf,"refreshHelpers");async function _a(e,t){let n=Ce.get()[e]?.runtime;if(!n||!t.length)return;let r=await Promise.all(t.map(i=>Ye("subagent.in\
terrupt",{session_id:n,subagent_id:i}).then(l=>l?.found===!1?"It had already finished.":null,l=>he(l).message))),s=r.find(Boolean);s&&r.every(Boolean)&&I.notify({kind:"error",message:`Could not stop t\
he helper: ${s}`})}o(_a,"stopHelpers");async function Hf(e,t,n=null){let r=Ce.get()[e]?.runtime;return r?Ye("session.transcript",{session_id:r,subagent_id:t,order:"oldest",limit:rA,...n?{cursor:n}:{}}):
null}o(Hf,"readHelperTranscript");var sA=new Set(["signature","projection","data","type"]);function Md(e,t){if(Array.isArray(e))e.forEach(n=>Md(n,t));else if(e&&typeof e=="object"){t(e.type==="reasoning.summary"?e.summary:e.type==="re\
asoning.text"?e.text:e.thinking);for(let[n,r]of Object.entries(e))sA.has(n)||Md(r,t)}}o(Md,"nestedReasoning");function iA(e){let t=e;if(typeof t=="string"){if(!/^\s*[[{]/.test(t))return t.trim();try{t=
JSON.parse(t)}catch{return""}}let n=[],r=o(s=>{let i=typeof s=="string"?s.trim():"";i&&!n.includes(i)&&n.push(i)},"keep");for(let s of Array.isArray(t)?t:[t])r(typeof s=="string"?s:[s?.summary,s?.thinking,
s?.content,s?.text].find(i=>typeof i=="string"&&i.trim())),Md(s,r);return n.join(`

`)}o(iA,"detailsText");function Yf(e){return Array.isArray(e)?new Map(e.filter(t=>t?.row_id!=null).map(t=>[t.row_id,t])):null}o(Yf,"displayRows");function Qf(e,t){let n=t&&e.row_id!=null?t.get(e.row_id):
e;return typeof n?.display_reasoning=="string"?n.display_reasoning.trim():[n?.reasoning,n?.reasoning_content].find(s=>typeof s=="string"&&s.trim())?.trim()??iA(n?.reasoning_details)}o(Qf,"storedThough\
t");function Td(e,t){return t?e.map(n=>n.held?{...n,held:!1}:n):e.filter(n=>!n.held)}o(Td,"settledThoughts");function Vf(e,t,n){let r=e.at(-1)?.kind==="assistant"?e.length-1:e.length;return[...e.slice(
0,r),{kind:"thought",open:!1,text:t,at:e[r]?.at??n},...e.slice(r)]}o(Vf,"thoughtBeforeWords");function aA(e){return typeof e.text=="string"&&e.text?e.text:typeof e.content=="string"?e.content:Array.isArray(e.content)?e.content.map(t=>t?.type==="text"&&typeof t.text=="string"?t.text:"").join(""):
""}o(aA,"messageText");function lA(e,t,n,r){if(!e)return null;let{steps:s,finished:i}=e;if(r===s.length){let c=s[n];return!i.has(c)&&(c.name===t.name||t.name==="tool")?c:null}let l=s.filter(c=>c.name===
t.name&&!i.has(c));return l.length===1?l[0]:null}o(lA,"matchingStep");function Un(e,t=!1,n=null,r=!1,s=!1){let i=[],l=Yf(n),c=new Map,d=!1,p=null,u=0,h=0,m=null,g=r?new Map:null,b=o(()=>{if(d){let x=i.
findLast(k=>k.kind==="user"&&!k.followup)?.at??null;i.push({kind:"end",status:"complete",at:p,startedAt:x,history:!0})}d=!1,c.clear()},"closeTurn"),y=o((x,k,w,v,E)=>{let A={id:`history-${u++}`,gatewayId:x.
id,name:x.name,args:Yr(x.args),report:jo(x.name,x.args),state:x.name===Hr?"unknown":"done",startedAt:k},C=i[i.length-1];return r&&Object.assign(A,{sent:x.args,call:`${v}:${w}`,member:E}),C?.kind==="to\
ols"?C.tools.push(A):i.push({kind:"tools",tools:[A]}),A},"addTool");for(let x of Array.isArray(e)?e:[]){if(!x||x.display_kind==="hidden")continue;let k=aA(x),w=Number.isFinite(x.timestamp)&&x.timestamp>
0?x.timestamp:null,v=w===null?null:w*1e3;if(x.role==="user"){if(!k.trim())continue;if(Aa({...x,text:k})){let A=ka(x,k);b(),i.push({kind:"user",text:A.title,at:v,notice:A});continue}let E=x.display_kind===
"steer";E||b(),i.push({kind:"user",text:k,at:v,followup:E})}else if(x.role==="assistant"){d=!0,s&&i.push({kind:"call",number:++h,at:v,took:v&&m?(v-m)/1e3:null});let E=Qf(x,l);E&&i.push({kind:"thought",
open:!1,held:!0,text:E,at:v}),k.trim()&&i.push({kind:"assistant",open:!1,text:k,at:v});for(let A of Array.isArray(x.tool_calls)?x.tool_calls:[]){let C=A?.id??null,M=A?.function?.name??A?.name,R=g?.get(
C)??0,K=tn(C,M,A?.function?.arguments??A?.args).map((S,_)=>y(S,v,C,R,_));g?.set(C,R+1),C&&c.set(C,{name:M,steps:K,finished:new Set})}}else if(x.role==="tool"){d=!0;let E=x.tool_call_id??null,A=x.name??
x.tool_name,C=c.get(E),M=tn(E,A,x.args),R=k||x.content,K=vn(R),S=Ka({result:K}),_=M.length===1&&(!C||C.steps.length===1),T=C?.name==="tool_call"&&M.length===1&&["tool_call","tool"].includes(M[0].name),
N;T&&(_||S)?N=C.steps.filter(P=>!C.finished.has(P)):N=M.map((P,G)=>{let O=lA(C,P,G,M.length)??y(P,v,E,(g?.get(E)??0)-1);return O.args=O.args??Yr(P.args),r&&(O.sent=O.sent??P.args),O});for(let P of N)P.
finishedAt=v,v&&P.startedAt&&(P.duration=Math.max(0,(v-P.startedAt)/1e3)),_&&typeof E=="string"&&w!==null&&(P.resultCall={id:E,timestamp:w}),R&&(r&&(P.returned=R),P.info=Ca(P.name,R,_)??P.info,S?P.state=
"failed":P.state==="unknown"&&(P.info?.buildRef||K?.ok===!0||K?.structuredContent?.success===!0)&&(P.state="done")),C?.steps.includes(P)&&C.finished.add(P);C&&(T||C.finished.size===C.steps.length)&&c.
delete(E)}v&&(p=v),s&&(m=v)}if(t)for(let[x,{steps:k,finished:w}]of c)for(let v of k.filter(E=>!w.has(E)))Object.assign(v,{state:"running",callId:x,turn:null});else b();return i}o(Un,"historyItems");var cA=400;async function Jf(e){let t=(await Ye("config.get",{key:"show_reasoning",session_id:e},1e4).catch(()=>null))?.value;return t==="1"?!0:t==="0"?!1:null}o(Jf,"thoughtsShown");async function dA(e,t,n){
let r=n.flatMap(i=>i.kind==="tools"?i.tools:[]).filter(i=>i.name===Hr&&i.state==="unknown"&&i.resultCall&&!i.args?.sourcePath);if(!t||!r.length)return new Set;let s=await ha(t,e).catch(()=>!1);return new Set(
r.filter(i=>ga(i,s)))}o(dA,"confirmedBuilds");function Xf(e,t,n,r){return[r.some(s=>s.held)?Jf(n).then(s=>({shown:s,confirmed:new Set})):null,dA(e,t,r).then(s=>({shown:null,confirmed:s}))].filter(Boolean)}
o(Xf,"historyAnswers");function Zf(e,t){return new Promise(n=>{let r=o(()=>{s(),clearTimeout(i),n()},"done"),s=Ce.listen(l=>l[e]?.busy&&r()),i=setTimeout(r,cA);Promise.all(t).then(r)})}o(Zf,"answersSo\
on");function eh(e,{shown:t,confirmed:n}){let r=n.size?e.map(s=>s.kind==="tools"&&s.tools.some(i=>n.has(i))?{...s,tools:s.tools.map(i=>n.has(i)?{...i,state:"done"}:i)}:s):e;return t===null?r:Td(r,t)}o(
eh,"answered");async function th(e,t){if(!Ce.get()[e]?.items.some(r=>r.held))return;let n=await Jf(t);n!==null&&Ne(e,r=>({...r,items:Td(r.items,n)}))}o(th,"settleThoughts");var qo=o(e=>e.items[e.items.length-1],"lastItem");function Ze(e){let t=qo(e);return(t?.kind==="assistant"||t?.kind==="thought")&&t.open?{...e,items:[...e.items.slice(0,-1),{...t,open:!1}]}:e}o(Ze,"sea\
lText");function nh(e,t,n,r){let s=qo(e);return s?.kind===t&&s.open?{...e,items:[...e.items.slice(0,-1),{...s,text:s.text+n}]}:{...e,items:[...Ze(e).items,{kind:t,open:!0,text:n,at:r}]}}o(nh,"appendTe\
xt");function Pd(e,t,n){if(!t)return e;let r=o(s=>s.callId===t&&s.state==="running"&&s.turn===(e.turn??null),"matches");for(let s=e.items.length-1;s>=0;s--){let i=e.items[s];if(i.kind==="user"&&!i.followup||
i.kind==="end")break;if(i.kind==="tools"&&i.tools.some(r)){let l=[...e.items];return l[s]={...i,tools:i.tools.map(c=>r(c)?n(c):c)},{...e,items:l}}}return e}o(Pd,"updateTool");function Qr(e,t=Date.now()){
return t-(e.lastEventAt??0)>500?{...e,lastEventAt:t}:e}o(Qr,"touched");function pA(e){if(!e.busy)return!1;for(let t=e.items.length-1;t>=0;t--){let n=e.items[t];if(n.kind==="user"&&!n.followup||n.kind===
"end")return!1;if(n.kind==="tools"&&n.tools.some(r=>r.name===mr&&r.state==="running"))return!0}return!1}o(pA,"waitsOnHelpers");function Vs(e,t){return e.activity===t?e:{...e,activity:t}}o(Vs,"withActi\
vity");function Ho(e,t,n=Date.now()){let r=Ze(e).items.map(s=>s.kind==="tools"&&s.tools.some(i=>i.state==="running")?{...s,tools:s.tools.map(i=>i.state==="running"?{...i,state:t==="interrupted"?"stopp\
ed":"done"}:i)}:s);return{...e,items:[...r,{kind:"end",status:t,at:n,startedAt:e.turnStartedAt??null}],busy:!1,waiting:!1,turnText:0,activity:null,turnStartedAt:null,lastCompleteAt:n,lastEventAt:n}}o(
Ho,"endTurn");function Ia(e){return Array.isArray(e)?e.filter(t=>t?.status==="unknown"&&typeof t.admission_id=="string").map(t=>({id:t.admission_id})):[]}o(Ia,"lostTurns");function rh(e,t){return(Array.
isArray(e)?e:[]).filter(n=>n?.status==="queued"&&typeof n.text=="string"&&n.text).map(n=>Aa(n)?{kind:"user",text:n.text,at:t,helperNotice:!0}:{kind:"user",text:n.text,at:t})}o(rh,"queuedTurns");var _d=o(
e=>(e?.queued??[]).filter(t=>!t.helperNotice),"waitingMessages");function oh(e,t){let n=t.payload??{},r=t.replay_epoch??n.replay_epoch;if(typeof r=="string"&&r!==e.epoch&&(e={...e,epoch:r,seq:null,segments:{}}),
typeof t.seq=="number"){if(typeof e.seq=="number"&&t.seq<=e.seq)return e;e={...e,seq:t.seq}}let s=Date.now();if(t.type?.startsWith("tool.")&&n.turn_id&&e.turn&&(n.turn_id!==e.turn||!e.busy&&qo(e)?.kind===
"end"))return e;if(va.includes(t.type)){let i=Tf(e.helpers,t,s);return i===e.helpers?e:pA(e)?Qr({...e,helpers:i},s):{...e,helpers:i}}switch(t.type){case"message.start":{let i=!e.busy||qo(e)?.kind==="e\
nd",[l,...c]=i?e.queued??[]:[];if(n.display_kind===Ed){let d=ka(n);e={...Ze(e),items:[...Ze(e).items,{kind:"user",text:d.title,at:s,notice:d}],queued:l?.helperNotice?c:e.queued}}else if(l){let d=l.helperNotice?
{kind:"user",text:l.text,at:s}:{...l,at:s};e={...Ze(e),items:[...Ze(e).items,d],queued:c}}return{...Ze(e),busy:!0,turn:n.turn_id??null,turnText:0,segments:{},activity:"thinking",turnStartedAt:e.busy&&
e.turnStartedAt?e.turnStartedAt:s,lastEventAt:s}}case"message.delta":{if(n.text==null)return Ze(e);let i=String(n.text);if(typeof n.offset=="number"){let l=`${n.turn_id??""}:${n.segment??0}`,c=e.segments?.[l]??
0;if(n.offset+i.length<=c)return e;i=n.offset<c?i.slice(c-n.offset):i,e={...e,segments:{...e.segments,[l]:n.offset+n.text.length}}}return i?Qr(Vs({...nh(e,"assistant",i,s),turnText:(e.turnText??0)+i.length},
"writing"),s):e}case"reasoning.delta":case"thinking.delta":{let i=t.type==="reasoning.delta"&&typeof n.text=="string"?n.text:"";return e.busy?Qr(Vs(i?nh(e,"thought",i,s):e,"thinking"),s):e}case"reason\
ing.available":return e.busy&&n.text?Qr({...e,items:Vf(e.items,String(n.text),s)},s):e;case"status.update":{let i=String(n.kind??"");return/compress|compact/.test(i)&&e.busy?Qr(Vs(e,"compacting"),s):e.
activity==="compacting"&&i==="ready"?Vs(e,"thinking"):e}case"message.interim":return n.already_streamed||!n.text?Ze(e):{...Ze(e),items:[...Ze(e).items,{kind:"assistant",open:!1,text:String(n.text),at:s}],
turnText:(e.turnText??0)+1};case"tool.generating":return e.busy?Qr(Vs(e,"preparing"),s):e;case"tool.start":{if(n.tool_id!=null&&Pd(e,n.tool_id,p=>p)!==e)return e;let i=Ze(e),l=tn(n.tool_id??`t${s}`,String(
n.name??""),n.args).map(p=>({id:p.id,callId:n.tool_id,turn:e.turn??null,name:p.name,args:Yr(p.args),report:jo(p.name,p.args),preview:n.preview??n.context??null,state:"running",startedAt:s})),c=qo(i),d=c?.
kind==="tools"?[...i.items.slice(0,-1),{...c,tools:[...c.tools,...l]}]:[...i.items,{kind:"tools",tools:l}];return{...i,items:d,activity:"tool",lastEventAt:s}}case"tool.progress":{let i={percent:typeof n.
percent=="number"?n.percent:null,message:n.message??null};return Qr(Pd(e,n.tool_id,l=>({...l,progress:i})),s)}case"tool.complete":{let i=tn(n.tool_id||`t${s}`,String(n.name??""),n.args),l=o(p=>({...p,
args:p.args??Yr(n.args),report:p.report??jo(p.name,i[0]?.args),state:Ka(n)?"failed":"done",summary:n.summary??null,finishedAt:s,duration:typeof n.duration_s=="number"?n.duration_s:p.startedAt?(s-p.startedAt)/
1e3:null,image:typeof n.image_path=="string"?n.image_path:null,info:Ca(p.name,n.result,(p.gatewayId??p.id)===n.tool_id||!n.tool_id&&i.length===1),progress:null}),"done"),c=Pd(e,n.tool_id,l);return{...c!==
e?c:{...Ze(e),items:[...Ze(e).items,{kind:"tools",tools:i.map(p=>l({id:p.id,name:p.name,args:Yr(p.args),report:jo(p.name,p.args)}))}]},activity:e.busy?"thinking":e.activity,lastEventAt:s}}case"message\
.complete":{if(!e.busy&&qo(e)?.kind==="end")return e;let i=Ze(e),l=typeof n.text=="string"?n.text:"";l&&!n.response_reused&&!(e.turnText>0)&&(i={...i,items:[...i.items,{kind:"assistant",open:!1,text:l,
at:s}]});let c=n.error??n.failure_reason??(n.status==="error"?"The turn failed.":null);return c&&(i={...i,items:[...i.items,{kind:"error",text:String(c)}]}),Ho(i,n.status==="interrupted"?"interrupted":
c?"error":"complete",s)}case"approval.request":case"clarify.request":{let i=n.request_id??n.prompt_id??null;return i&&e.items.some(l=>l.requestId===i)?e:{...Ze(e),waiting:!0,lastEventAt:s,items:[...Ze(
e).items,{kind:t.type==="approval.request"?"approval":"clarify",payload:n,requestId:i}]}}case"approval.settled":case"clarify.settled":{let i=n.request_id??n.prompt_id??null,l=e.items.map(c=>i&&c.requestId===
i&&!c.answered?{...c,answered:"answered"}:c);return{...e,items:l,waiting:l.some(c=>c.requestId&&!c.answered)}}case"session.info":{let i=zn(e,n);if(!Array.isArray(n.pending))return i;let l=Ia(n.pending),
c=i.lost??[],p=l.length!==c.length||l.some((u,h)=>u.id!==c[h].id)?{...i,lost:l}:i;return l.length&&p.busy&&n.running===!1?{...p,busy:!1,waiting:!1,activity:null,turnStartedAt:null}:p}case"error":{let i={
...Ze(e),items:[...Ze(e).items,{kind:"error",text:String(n.message??"Something went wrong.")}]};return e.busy?Ho(i,"error",s):{...i,busy:!1,waiting:!1}}default:return e}}o(oh,"reduceChat");var $n=null;function sh(){$n??=new Map}o(sh,"startPromptChecks");function ih(){for(let e of $n.values())clearTimeout(e);$n=null}o(ih,"stopPromptChecks");function uA(e){return!!(e?.busy&&e.items.some(t=>t.
kind==="tools"&&t.tools.some(n=>n.state==="running")))}o(uA,"toolRunning");function mA(e,t){let n=new Set(t.map(l=>l.id)),r=new Set(e.items.filter(l=>l.requestId).map(l=>l.requestId)),s=e.items.map(l=>l.
requestId&&!l.answered&&!n.has(l.requestId)?{...l,answered:"answered elsewhere"}:l),i=t.filter(l=>!r.has(l.id)).map(l=>({kind:l.method==="approval"?"approval":"clarify",requestId:l.id,payload:l.params??
{}}));return i.length||s.some((l,c)=>l!==e.items[c])?{...e,items:[...s,...i],waiting:i.length>0||s.some(l=>l.requestId&&!l.answered)}:e}o(mA,"mergeOpenRequests");async function fA(e,t){if($n!==t)return;
t.delete(e);let n=Ce.get()[e];if(!(!n?.runtime||!n.busy)){try{let r=await Ye("session.resume",{session_id:e,omit_messages:!0});if($n!==t)return;let s=(Array.isArray(r?.open_requests)?r.open_requests:[]).
filter(i=>i&&typeof i.id=="string"&&(i.method==="clarify"||i.method==="approval"));Ne(e,i=>{let l=mA(i.unreachable?{...i,unreachable:0}:i,s);return r?.running===!1&&!s.length&&l.busy?Ho(l,"complete"):
l}),$n===t&&!Ce.get()[e]?.busy&&Ce.get()[e]?.heldPick&&jn(e)}catch{if($n!==t)return;Ne(e,r=>({...r,unreachable:(r.unreachable??0)+1}))}$n===t&&Ce.get()[e]?.busy&&Yo(e,uA(Ce.get()[e])?2500:4e3)}}o(fA,"\
checkOpenRequests");function Yo(e,t=1200){let n=$n;n&&!n.has(e)&&n.set(e,setTimeout(()=>{fA(e,n)},t))}o(Yo,"schedulePromptCheck");var Js={once:"Allow once",session:"Allow for this chat",always:"Always\
 allow",deny:"Deny"};async function Da(e,t){let n=Ce.get()[e];if(n?.runtime||n?.opening)return;t??=n?.game;let r=Symbol(),s=o(()=>Ce.get()[e]?.openId===r,"active");Ne(e,i=>({...i,game:t,openId:r,opening:!0,failure:null}));
try{if(await Rd(),!s())return;let i=await Ye("session.resume",{session_id:e,display_projection:!0},6e4);if(!s())return;let l=i?.session_id;l&&Lt.set(l,e);let c=typeof i?.running=="boolean"?i.running:!!Ce.
get()[e]?.busy,d=i?.pending??i?.info?.pending_submissions,p=Date.now(),u=Un(i?.messages,c,i?.display_messages),h=!c&&!n?.items?.length;if(Ne(e,g=>({...zn(g,i?.info),runtime:l,opening:h,unsettled:h,items:g.
failedTurn?[...u,...g.failedTurn]:u,queued:rh(d,p),lost:Ia(d),lostFailure:null,missing:!1,busy:c,turn:null,activity:c?g.activity??"thinking":null,turnStartedAt:c?g.turnStartedAt??Date.now():null,lastEventAt:Date.
now(),unreachable:0})),!s())return;l&&c&&Yo(e),qf(e);let m=Xf(e,t,l,u);for(let g of m)g.then(b=>{s()&&Ne(e,y=>({...y,items:eh(y.items,b)}))});if(h){if(await Zf(e,m),!s())return;Ne(e,g=>({...g,opening:!1,
unsettled:!1}))}}catch(i){if(!s())return;let{message:l}=he(i),c=i?.code===4007||/^session not found$/i.test(l.trim());Ne(e,d=>({...d,opening:!1,unsettled:!1,failure:l,missing:c}))}}o(Da,"openBuildChat");
async function Xs(e){if(!Ce.get()[e]?.opening){for(let[n,r]of Lt)r===e&&Lt.delete(n);Ne(e,Ta),await Da(e)}}o(Xs,"reopenBuildChat");async function Id(e,t=null){await Rd();let n={...t?.model&&t?.provider?
{model:t.model,provider:t.provider}:{},...t?.effort?{reasoning_effort:t.effort}:{},...typeof t?.fast=="boolean"&&ya.has(t?.provider)?{fast:t.fast}:{}},r=await Ye("session.create",{hidden:!0,source:"gu\
i",...n},6e4),s=r?.stored_session_id??r?.session_id,i=r?.session_id,l=r?.info;if(!s||!i)throw new Error("Hermes did not return a session.");if(r.message_count>0||r.messages?.length)throw new Error("He\
rmes returned an existing conversation. Your message was not sent.");if(n.model&&(l?.model!==n.model||l?.provider!==n.provider))throw new Error(`Hermes did not confirm ${n.model} (${n.provider}) for t\
he new conversation. Your message was not sent.`);return Lt.set(i,s),Ne(s,c=>({...zn(c,l),runtime:i,title:e,items:[]})),s}o(Id,"createBuildChat");async function Vr(e,t,n=t,r=[],{mustLand:s=!1,assetChange:i=null}={}){
if(Ct())return I.notify({kind:"warning",message:Zt}),!1;if(!Ce.get()[e]?.runtime&&(await Da(e),Ct()))return I.notify({kind:"warning",message:Zt}),!1;let l=Ce.get()[e],c=l?.runtime&&!l.busy&&l.heldPick?
await $f(e):{ok:!0},d=Ce.get()[e];if(i&&(d?.assetChange!==i||!Ba(d)))return!1;let p=Date.now(),u=!!d?.runtime,h=!!d?.lost?.length,m=!!d?.busy||h,g=Lf(),b={kind:"user",text:n,at:p,submission:g,followup:!!d?.
busy,...i?{assetChange:i}:{},...d?.info?.model?{model:d.info.model,effort:d.info.effort??""}:{},...r.length?{attachments:r}:{}};Ne(e,x=>({...x,busy:u&&!h,activity:u&&!h?"thinking":x.activity,turnStartedAt:u&&
!h?x.busy&&x.turnStartedAt?x.turnStartedAt:p:x.turnStartedAt,lastEventAt:p,failedTurn:null,items:[...Ze(x).items,b]}));function y(x){let k={kind:"error",text:x,resend:{text:t,shown:n,attachments:r}};Ne(
e,w=>{let v=Ho({...w,items:[...w.items,k]},"error");return{...v,failedTurn:[{...b,followup:!1},k,v.items.at(-1)]}})}if(o(y,"failed"),!d?.runtime)return y("This conversation could not be opened, so the\
 message was not sent."),!s;if(!c.ok)return y("The model change did not go through, so the message was not sent."),!s;Yo(e);try{let x=r.length?`${r.map(Nf).join(`
`)}
${t}`:t,k=await Ye("prompt.submit",{session_id:d.runtime,submission_id:g,text:x});m&&(k?.status==="queued"||k?.status==="streaming")&&Ne(e,w=>{let v=w.items.findIndex(R=>R.submission===g);if(v===-1)return w;
let E={...w.items[v],followup:!1},A=w.items.filter(R=>R.submission!==g);if(k.status==="queued")return{...w,items:A,queued:[...w.queued??[],E]};let C=A.findIndex((R,K)=>K>=v&&R.kind==="end"),M=C===-1?v:
C+1;return{...w,items:[...A.slice(0,M),E,...A.slice(M)]}})}catch(x){let{message:k}=he(x);return y(k),/not.?found|4007|unknown session/i.test(k)&&Xs(e),!s}return!0}o(Vr,"sendBuildChat");async function Dd(e){
let t=Ce.get()[e];t?.runtime&&await Ye("session.interrupt",{session_id:t.runtime}).catch(()=>{})}o(Dd,"stopBuildChat");async function ah(e){let t=Ce.get()[e];if(!(!t?.runtime||t.resuming)){if(Ct()){I.
notify({kind:"warning",message:Zt});return}Ne(e,n=>({...n,resuming:!0,lostFailure:null}));try{let n=await Ye("session.resume",{session_id:e,omit_messages:!0},6e4),r=n?.session_id??t.runtime,s=n?.pending??
n?.info?.pending_submissions??[];for(let l of Ia(s)){if(Ct()){Ne(e,c=>({...c,resuming:!1})),I.notify({kind:"warning",message:Zt});return}await Ye("prompt.resolve_unknown",{session_id:r,admission_id:l.
id})}let i=Array.isArray(s)&&s.some(l=>l?.status==="queued");Ne(e,l=>({...l,lost:[],resuming:!1})),i||await Vr(e,"Your last turn was cut off when Hermes restarted. Continue where you left off.","Conti\
nue")}catch(n){Ne(e,r=>({...r,resuming:!1,lostFailure:he(n).message}))}}}o(ah,"resumeBuildChat");async function Od(e,t,n){let r=Ce.get()[e];if(!r?.runtime)return;let s=t.payload??{},i;if(t.requestId&&
t.kind==="clarify")i=(async()=>{try{for(let[l,c]of Object.entries(n??{}))await Ye("clarify.lock",{request_id:t.requestId,question_id:l,answer:c??""})}catch(l){if(!he(l).notLoaded)throw l;if((await Ye(
"request.answer",{id:t.requestId,result:{answers:n,outcome:"submitted"}}))?.status==="expired")throw new Error("That question has already closed.")}})();else if(t.kind==="approval")i=Ye("approval.resp\
ond",{session_id:r.runtime,choice:n,...s.request_id?{request_id:s.request_id}:{}});else{let l=s.prompt_id??s.request_id,c=typeof n=="string"?n:Object.values(n??{}).filter(Boolean).join("; ");i=Ye("cla\
rify.respond",{session_id:r.runtime,answer:c,...l?{request_id:l}:{}})}try{await i;let l=typeof n=="string"?n:Object.values(n??{}).map(d=>d??"skipped").join("; "),c=typeof n=="string"?[Js[n]??n]:Object.
values(n??{}).map(d=>String(d??"skipped"));Ne(e,d=>({...d,waiting:!1,items:d.items.map(p=>p===t||t.requestId&&p.requestId===t.requestId?{...p,answered:l,answers:c}:p)}))}catch(l){I.notify({kind:"error",
message:`Could not answer Hermes: ${he(l).message}`})}}o(Od,"answerBuildPrompt");function An(e){let t=ut();t&&typeof I.openSession=="function"&&I.openSession(e,t.profile?{profile:t.profile}:{}).catch(
n=>I.notify({kind:"error",message:`Could not open the chat: ${he(n).message}`}))}o(An,"openInFullChat");var Gd=new Map;function Zs(e,t){let[n,r]=B(()=>e!=null&&Gd.has(e)?Gd.get(e):t);return[n,o(i=>r(l=>{let c=typeof i=="function"?i(l):i;return e!=null&&Gd.set(e,c),c}),"set")]}o(Zs,"useKeptState");var vt=o(e=>String(e??"").split(/[\\/]/).filter(Boolean).pop()??"","baseName"),Qo=o(e=>typeof e=="string"&&(e.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith("file://")),"isAbsolute"),Vo=o((e,t)=>e?
`${e.replace(/[\\/]+$/,"")}/${t.replace(/^\.?[\\/]+/,"")}`:null,"joinPath");function Oa({item:e,onRemove:t=null,disabled:n=!1}){let r=e.name||vt(e.path);return f("span",{className:e.image?"cs-b-chip mention pic":"cs-b-chip mention",title:e.path,children:[e.image?a("img",{alt:"",
src:e.image}):"@",r,t?a("button",{"aria-label":`Remove ${r}`,className:"cs-b-x",disabled:n,onClick:o(()=>t(e),"onClick"),type:"button",children:a(z,{name:"close",size:10})}):null]})}o(Oa,"AttachmentCh\
ip");var Jo=o(e=>typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e(),"later");var lh=new Map([[14743759,0],[8831084,1],[3172432,2],[464929,3]]),ch=new WeakMap;function gr(e,t){let n=t?t.join(","):"plain",r=ch.get(e);if(r||(r=new Map,ch.set(e,r)),r.has(n))return r.get(n);let s=document.
createElement("canvas");s.width=e.naturalWidth,s.height=e.naturalHeight;let i=s.getContext("2d");if(!i)return e;i.drawImage(e,0,0);try{let l=i.getImageData(0,0,s.width,s.height),c=l.data,d=t?.map(p=>parseInt(
String(p).replace("#",""),16));for(let p=0;p<c.length;p+=4){let u=c[p]<<16|c[p+1]<<8|c[p+2];if(u===6684416||c[p]<130&&c[p+1]>215&&c[p+2]<80)c[p+3]=0;else if(d&&lh.has(u)){let h=d[lh.get(u)];c[p]=h>>16&
255,c[p+1]=h>>8&255,c[p+2]=h&255}}i.putImageData(l,0,0)}catch{}return r.set(n,s),s}o(gr,"paintSheet");function Fd(e){return e<16?0:e/2-8}o(Fd,"spriteOriginX");function Jr(e,t,n,{width:r,height:s,left:i,
top:l,scale:c,flip:d=!1}){let p=Fd(r);for(let u of n??[]){let h=p+(Number(u.x)||0),m=Number(u.y)||0,g=!!u.flipX!==d,b=d?r-h-8:h,y=s-16-m;e.save(),e.translate(i+(b+(g?8:0))*c,l+(y+(u.flipY?16:0))*c),e.
scale(g?-1:1,u.flipY?-1:1),e.drawImage(t,Number(u.sliceX)||0,Number(u.sliceY)||0,8,16,0,0,8*c,16*c),e.restore()}}o(Jr,"drawSpriteFrame");function dh(e){let t=e?.animations??[],n=o(r=>r.some(s=>s.length),
"filled");return t.map(r=>{if(n(r.frames))return{...r,flip:!1};if(e.flipLeft&&/left/i.test(r.name)){let s=t.find(i=>i.name===r.name.replace(/left/i,l=>l==="Left"?"Right":"right"));if(s&&n(s.frames))return{
...r,frames:s.frames,flip:!0}}return null}).filter(Boolean)}o(dh,"spriteAnimations");function Ga(e){let t=Number(e);return Number.isFinite(t)&&t>=0&&t<255?(t+1)*1e3/60:250}o(Ga,"spriteFrameMs");function ph(e,t){
return Object.assign(e,{naturalHeight:t.naturalHeight,naturalWidth:t.naturalWidth})}o(ph,"canvasImage");function Xr({asset:e,onOpen:t,size:n="sm",fresh:r=!1}){let{state:s,asset:i}=dr(e.path,e.version);return s==="none"?null:s==="loading"?a("span",{"aria-hidden":!0,className:`cs-b-th ${n} loading`}):a("b\
utton",{"aria-label":`Look closer at ${i.name}`,className:`cs-b-th ${n}${r?" fresh":""}`,onClick:o(l=>{l.stopPropagation(),t?.(e,l.currentTarget)},"onClick"),title:`${i.name} · ${i.width}×${i.height}`,
type:"button",children:a(kn,{animate:n==="lg",loaded:i})})}o(Xr,"AssetThumb");function hA({loaded:e,animate:t=!1}){let n=L(null),r=zd(e.dataUrl,e),s=e.sprite,i=s.moving?.frames?.length>1?s.moving:null,
l=t&&i?i.frames:null,[c,d]=B(0),p=Ga(s.animSpeed);D(()=>{if(!l)return;let b=setInterval(()=>d(y=>(y+1)%l.length),p);return()=>clearInterval(b)},[l?.length,p]);let u=l?l[c%l.length]:s.standing?.tiles,h=l?
!!i.flip:!!s.standing?.flip,m=s.canvasWidth??s.frameWidth??16,g=s.canvasHeight??s.frameHeight??16;return me(()=>{let b=n.current,y=b?.getContext?.("2d");if(!y||!r)return;let x=4;b.width=m*x,b.height=g*
x,y.imageSmoothingEnabled=!1,y.clearRect(0,0,b.width,b.height);let k=gr(r,s.palette??null);u?.length?Jr(y,k,u,{flip:h,height:g,left:0,scale:x,top:0,width:m}):y.drawImage(k,0,0,s.frameWidth??m,s.frameHeight??
g,0,0,m*x,g*x)},[r,u,h,m,g,s.palette?.join(",")]),a("canvas",{"aria-hidden":!0,className:"cs-b-spr",ref:n,style:{aspectRatio:`${m} / ${g}`}})}o(hA,"SpriteImage");function kn({loaded:e,animate:t=!1}){return e.
sprite?a(hA,{animate:t,loaded:e}):a("img",{alt:"",draggable:!1,src:e.dataUrl})}o(kn,"SheetFrame");function uh({asset:e}){let{state:t,asset:n}=Wt(e.path,e.version);return t==="ok"?a(kn,{loaded:n}):null}
o(uh,"AssetImage");function mh({assets:e,onOpen:t,size:n="sm",freshFrom:r=null}){if(!e.length)return null;let s=e.slice(-6);return f("span",{className:"cs-b-strip",children:[...s.map(i=>a(Xr,{asset:i,
fresh:r!=null&&i.at!=null&&i.at>=r,onOpen:t,size:n},`${i.path}#${i.version}`)),e.length>s.length?a("span",{className:"cs-b-more",children:`+${e.length-s.length}`}):null]})}o(mh,"AssetStrip");var Ld=new WeakMap;
function zd(e,t=null){let[n,r]=B(()=>(t&&Ld.get(t))??null);return D(()=>{let s=(t&&Ld.get(t))??null;if(r(s),!e||s)return;let i=!0,l=document.createElement("img");return l.onload=()=>{i&&(t&&Ld.set(t,l),
r(l))},l.src=e,()=>{i=!1}},[e]),n}o(zd,"useImage");function fh({image:e,frame:t,scale:n}){let r=L(null);return me(()=>{let s=r.current;if(!s||!e||!t?.w||!t?.h)return;let i=s.getContext?.("2d");i&&(s.width=
t.w*n,s.height=t.h*n,i.imageSmoothingEnabled=!1,i.clearRect(0,0,s.width,s.height),i.drawImage(e,t.x,t.y,t.w,t.h,0,0,t.w*n,t.h*n))},[e,t?.x,t?.y,t?.w,t?.h,n]),a("canvas",{ref:r})}o(fh,"FrameCanvas");function hh(e,t=16){
try{let n=document.createElement("canvas");n.width=Math.min(e.naturalWidth,512),n.height=Math.min(e.naturalHeight,512);let r=n.getContext("2d");if(!r)return[];r.drawImage(e,0,0);let{data:s}=r.getImageData(
0,0,n.width,n.height),i=new Map;for(let l=0;l<s.length;l+=4){if(s[l+3]<128)continue;let c=`#${[s[l],s[l+1],s[l+2]].map(d=>d.toString(16).padStart(2,"0")).join("")}`;if(i.set(c,(i.get(c)??0)+1),i.size>
Math.max(64,t))break}return[...i].sort((l,c)=>c[1]-l[1]).slice(0,t).map(([l])=>l)}catch{return[]}}o(hh,"imagePalette");var ei={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",frame:"Playtest frame",capture:"Capture",image:"Image"};var gh=/(^|\s)@([^\s@]{0,40})$/;function bh({items:e,query:t,index:n,onPick:r,onHover:s}){return f("div",{className:"cs-b-mention",role:"listbox",children:[f("div",{className:"cs-b-mention-head",children:[
a("span",{className:"cs-eyebrow",children:"Assets"}),a("span",{className:"cs-faint",children:e===null?"Loading…":t?`matching “${t}”`:`${e.length} in this game`})]}),e&&e.length?e.map((i,l)=>f("b\
utton",{"aria-selected":l===n,className:"cs-b-mention-row",onClick:o(()=>r(i),"onClick"),onMouseDown:o(c=>c.preventDefault(),"onMouseDown"),onMouseEnter:o(()=>s(l),"onMouseEnter"),role:"option",type:"\
button",children:[a(gA,{asset:{path:i.path,version:`list:${i.modifiedAt}`}}),a("b",{children:i.name}),a("span",{className:"cs-faint",children:ei[i.kind]??"Image"})]},i.path)):e?a("p",{className:"cs-sm\
all cs-faint",children:t?"No asset matches that.":`No pictures yet. They show up here as ${ae} draws them.`}):null]})}o(bh,"MentionPicker");function Fa(e,t){let[n,r]=B(null);return D(()=>{if(!e){r(!1);
return}let s=!0;return Be(Gu,{game:e},2e4).then(i=>s&&r(i?.ok&&Array.isArray(i.assets)?i.assets:!1)).catch(()=>s&&r(!1)),()=>{s=!1}},[e,t]),n}o(Fa,"useProjectAssets");function gA({asset:e}){let{state:t,
asset:n}=Wt(e.path,e.version);return a("span",{"aria-hidden":!0,className:`cs-b-th sm${t==="loading"?" loading":""}`,children:t==="ok"?a(kn,{loaded:n}):null})}o(gA,"AssetTile");function La(e,t,n=""){let r=fr.get(),s=r[e];fr.set({...r,[e]:{seq:(s?.seq??0)+1,text:n,attach:t}})}o(La,"attachToBuild");function xh({busy:e,disabled:t,placeholder:n,onSend:r,onStop:s,stored:i=null,status:l=null,
picker:c=null,game:d=null,fresh:p=!1,ask:u=null,review:h=null,draftKey:m=null}){let[g,b]=Zs(m&&`draft:${m}`,""),[y,x]=Zs(m&&`attached:${m}`,[]),[k,w]=B(null),[v,E]=B(0),A=te(fr)[i??""]??null,C=L(null),
M=Fa(k&&d?d.id:null,k?"open":"closed"),R=(k?.query??"").toLowerCase(),K=Array.isArray(M)?M.filter(P=>!R||String(P.name).toLowerCase().includes(R)||String(P.file??"").toLowerCase().includes(R)).slice(0,
8):M===!1?[]:null;D(()=>{A&&!A.used&&(fr.set({...fr.get(),[i??""]:{...A,used:!0}}),A.attach?.length&&x(P=>kd(P,A.attach)),A.text&&b(P=>P.trim()?`${P.trimEnd()}
${A.text}`:A.text),Jo(()=>C.current?.focus?.()))},[A?.seq,i]),me(()=>{let P=C.current;P&&(P.style.height="auto",P.style.height=`${Math.min(P.scrollHeight,200)}px`)},[g]);let S=o((P,G)=>{let O=d?gh.exec(
P.slice(0,G??P.length)):null;O?(w({start:(G??P.length)-O[2].length-1,query:O[2]}),E(0)):w(null)},"track"),_=o(P=>{if(!P||!k||t)return;let G=C.current,O=G?.selectionStart??g.length,q=`${g.slice(0,k.start)}${g.
slice(O)}`.replace(/^\s+$/,"");b(q),x($=>kd($,[{path:P.path,name:P.name}])),w(null),Jo(()=>{G?.focus?.(),G?.setSelectionRange?.(k.start,k.start)})},"choose"),T=o(()=>{let P=C.current,G=P?.selectionStart??
g.length,O=g.slice(0,G),q=O&&!/\s$/.test(O)?" @":"@",$=`${O}${q}${g.slice(G)}`;b($),w({start:G+q.length-1,query:""}),E(0),Jo(()=>{P?.focus?.(),P?.setSelectionRange?.(G+q.length,G+q.length)})},"openPic\
ker"),N=o(async()=>{let P=g.trim();!P&&!y.length||t||p&&!await r(P,y)||(b(""),x([]),w(null),p||r(P,y))},"send");return u?f("div",{className:"cs-b-comp asking",children:[l,u,e?a("div",{className:"cs-b-\
comp-row",children:[a("span",{className:"cs-grow"},"grow"),a(wt,{label:`Stop ${ae}`,children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:s,type:"button",children:[a("i",{}),a("span",
{className:"cs-sr",children:"Stop"})]})},"stop")]}):null]}):f("div",{className:"cs-b-comp",children:[l,h,k&&d&&!t?a(bh,{index:v,items:K,onHover:E,onPick:_,query:k.query}):null,y.length?a("div",{className:"\
cs-b-chips",children:y.map(P=>a(Oa,{item:P,disabled:t,onRemove:o(G=>x(O=>O.filter(q=>ur(q)!==ur(G))),"onRemove")},ur(P)))}):null,a("textarea",{"aria-label":"Message Hermes",disabled:t,onBlur:o(()=>w(null),
"onBlur"),onChange:o(P=>{b(P.target.value),S(P.target.value,P.target.selectionStart)},"onChange"),onKeyDown:o(P=>{if(k&&d){let G=K?.length??0;if(P.key==="Escape"){P.preventDefault(),w(null);return}if(G&&
(P.key==="ArrowDown"||P.key==="ArrowUp")){P.preventDefault(),E(O=>(O+(P.key==="ArrowDown"?1:G-1))%G);return}if(G&&(P.key==="Enter"||P.key==="Tab")&&!P.shiftKey){P.preventDefault(),_(K[Math.min(v,G-1)]);
return}}P.key==="Enter"&&!P.shiftKey&&!P.nativeEvent?.isComposing&&(P.preventDefault(),N())},"onKeyDown"),placeholder:n,ref:C,rows:1,value:g}),f("div",{className:"cs-b-comp-row",children:[d?a(wt,{label:"\
Point at a sprite, background or cover",children:a("span",{style:{display:"inline-flex"},children:f(F,{"aria-label":"Mention an asset",disabled:t,onClick:T,size:"sm",variant:"ghost",children:["@",a("s\
pan",{className:"cs-lbl",children:"Asset"})]})})}):null,c,a("span",{className:"cs-grow"}),e?a(wt,{label:`Stop ${ae}`,children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:s,type:"butt\
on",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})}):null,a("button",{"aria-label":"Send",className:"cs-b-send",disabled:t||!g.trim()&&!y.length,onClick:N,type:"button",children:[
a(z,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:"Send"},"label")]})]})]})}o(xh,"BuildComposer");var Wn=[["none","Off","No extra thinking"],["minimal","Minimal","Fastest. Fine for small tweaks"],["low","Low","Quick edits: text, colours, timing"],["medium","Medium","Most changes"],["high","High","\
New mechanics, tricky bugs"],["xhigh","X-high","Big features, whole levels"],["max","Max","Slowest, uses the most of your plan"]],Xo=o(e=>e?e.reasoning===!1:!1,"fixedEffort"),Zo=o(e=>Wn.filter(([t])=>t!==
"none"||e?.can_disable_reasoning!==!1),"effortLevels"),es=o(e=>Wn.find(([t])=>t===e)?.[1]??(e==="ultra"?"Ultra":e||"Default"),"effortLabel");function nt(e){let t=String(e??"").split("/").pop(),n=[];t=
t.replace(/\[(\d+)m\]$/i,(i,l)=>(n.push(`${l}M`),"")),t=t.replace(/-(\d+)k$/i,(i,l)=>(n.push(`${l}K`),"")),t=t.replace(/-\d{8}$/,"");let r=[];for(let i of t.split("-").filter(Boolean)){let l=r[r.length-
1];/^\d+$/.test(i)&&l&&/\d$/.test(l)?r[r.length-1]=`${l}.${i}`:r.push(i)}return{name:r.map(i=>/^gpt$/i.test(i)?"GPT":/^[a-z]/.test(i)?i[0].toUpperCase()+i.slice(1):i).join(" ").replace(/^GPT (\d)/,"GP\
T-$1")||String(e??""),tags:n}}o(nt,"modelName");var za=o(e=>{let{name:t,tags:n}=nt(e);return[t,...n].join(" ")},"modelTitle"),yh=o(e=>(String(e??"?").replace(/[^A-Za-z0-9]/g,"")[0]??"?").toUpperCase(),
"providerMark");function br(e){let t=e.map(r=>String(r.name??r.slug??"?").replace(/[^A-Za-z0-9]/g,"")),n=t.map(r=>(r[0]??"?").toUpperCase());return new Map(e.map((r,s)=>[r.slug,n.filter(i=>i===n[s]).length>
1?n[s]+(t[s][1]??"").toLowerCase():n[s]]))}o(br,"providerMarks");var bA={nous:{name:"Nous Research",light:"nous.png",dark:"nous-dark.png",source:"https://nousresearch.com/ (its header badge, the girl’s head only, as the owner asked: black, white on dark)"},fireworks:{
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
tps://router.com/"},upstage:{name:"Upstage",light:"upstage.png",dark:"upstage.png",source:"https://www.upstage.ai/resources/brand-resource-center"}},xA={nous:["nous"],fireworks:["fireworks","fireworks\
-ai","fw"],openrouter:["openrouter"],novita:["novita","novita-ai","novitaai"],lmstudio:["lmstudio"],anthropic:["anthropic"],claude:["claude-subscription-directsdk-experimental"],openai:["openai","open\
ai-api","openai-codex"],qwen:["alibaba","qwen-oauth"],xai:["xai","xai-oauth"],xiaomimimo:["xiaomi"],tencentcloud:["tencent-tokenhub","tencent-tokenplan"],nvidia:["nvidia"],huggingface:["huggingface"],
gemini:["gemini"],vertexai:["vertex"],deepseek:["deepseek"],zai:["zai"],kimi:["kimi-coding","kimi-coding-cn"],stepfun:["stepfun"],minimax:["minimax","minimax-cn","minimax-oauth"],ollama:["ollama-cloud"],
arcee:["arcee"],gmi:["gmi"],kilocode:["kilocode"],opencode:["opencode-go","opencode-zen"],bedrock:["bedrock"],azurefoundry:["azure-foundry"],vercel:["ai-gateway"],actual:["actual"],alibabacloud:["alib\
aba-cloud-cn","alibaba-cn","alibaba-coding-cn","alibaba-coding-plan","alibaba-coding-plan-cn","alibaba-token-plan","alibaba-token-plan-cn","dashscope-cn","dashscope-coding-cn","dashscope-token-plan","\
dashscope-token-plan-cn"],commandcode:["commandcode","commandcode-anthropic","commandcode-chat","commandcode-claude"],deepinfra:["deep-infra","deepinfra","deepinfra-ai"],meta:["meta","meta-ai","model-\
api","msl","muse","muse-spark"],nebius:["nebius","nebius-tf","nebius-token-factory","nebius-tokenfactory","token-factory","tokenfactory"],ramp:["ramp","ramp-router","router","router.com"],upstage:["so\
lar","upstage"]},yA=new Map(Object.entries(xA).flatMap(([e,t])=>t.map(n=>[n,e]))),wh=o(e=>bA[yA.get(String(e??"").toLowerCase())]??null,"providerBrand");var wA=[`${W}-session`,"page-art"];function Zr(e=null){let{data:t}=ve({queryKey:wA,queryFn:o(()=>e(bm,{},3e4).catch(()=>null),"queryFn"),enabled:!!e,staleTime:1/0,gcTime:1/0,refetchOnMount:!1,refetchOnWindowFocus:!1,
refetchOnReconnect:!1,retry:!1});return t?.ok?t:null}o(Zr,"usePageArt");function ja(e){let t=Zr()?.logos,n=wh(e),r=t?.[n?.light],s=t?.[n?.dark];return r&&s?{...n,light:r,dark:s}:null}o(ja,"useProvider\
Logo");function qt({slug:e,letters:t,className:n,fallback:r}){let s=ja(e),i=Pu().renderedMode==="dark";return s?a("span",{"aria-hidden":!0,className:`${n} cs-b-logo${s.plate===(i?"dark":"light")?" plate":""}`,
"data-brand":s.name,children:a("img",{alt:"",draggable:!1,src:i?s.dark:s.light})}):r??a("span",{"aria-hidden":!0,className:n,children:t})}o(qt,"ProviderMark");var vh=o(()=>ut()?.route?.connectionId??sr(),"answering");function xr(e,t=!0,n={}){let r=te(I.state.gateway);te(Tt),te(Zi);let s=ut(),i=vh(),l=ca(Te(),[W,"models",i,e??"profile"],()=>i,()=>Be("model.o\
ptions",e?{session_id:e}:{},3e4,{spawnPriority:"foreground"}));return ve({...l,queryFn:o(c=>_s(c,()=>vh()===i,l.queryFn),"queryFn"),enabled:t&&r==="open"&&!!s,staleTime:5*6e4,refetchOnWindowFocus:!1,retry:1,
...n})}o(xr,"useModelOptions");var kh="buildModel",jd=xe({saves:0,unsaved:null});function vA(e){let t=ze(e,kh);return t&&typeof t=="object"?t:{}}o(vA,"saved");function AA(e,t){jd.set({saves:jd.get().saves+1,unsaved:Ke(e,kh,t)?null:
t})}o(AA,"save");var kA=o((e,t)=>!e||!Xo(e)&&Zo(e).some(([n])=>n===t),"effortAllowed");function Ah({effort:e,...t},n){return e&&kA(n,e)?{...t,effort:e}:t}o(Ah,"withEffort");var Ua=o(e=>Array.isArray(e?.
providers)?e.providers.filter(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length):[],"signedInProviders"),$a=o((e,t)=>e.find(n=>n.slug===t)??(t?.startsWith("custom:")?e.find(n=>n.is_user_defined&&
`custom:${n.slug}`===t)??e.find(n=>n.aliases?.includes(t)):null)??null,"sessionProvider"),Ud=o((e,t,n)=>$a(e,t)?.capabilities?.[n]??null,"modelCaps"),Wa=o((e,t)=>!!(e.model&&e.provider)&&!t.isPending,
"effortReady");function $d(e,t){let{unsaved:n}=te(jd),r=xr(null,t),s=n??vA(e),i=[s,r.data].find(u=>u?.model&&u?.provider&&u.provider!=="auto"),l=Ua(r.data),c=Ud(l,i?.provider,i?.model),d=Ah({...s,model:i?.
model,provider:i?.provider},c);return[d,o(u=>{(u.effort??"")!==(d.effort??"")&&!Wa(u,r)||AA(e,Ah(u,Ud(l,u.provider,u.model)))},"update"),r]}o($d,"useDraftPick");function qa(e){let[t,n,r]=$d(e,!0),s=ce(
()=>Ua(r.data),[r.data]),i=$a(s,t.provider)?.slug??t.provider,l=Ud(s,t.provider,t.model);return{pick:t,providers:s,slug:i,caps:l,fastOffered:qr(i,l),effortOpen:Wa(t,r),change:o(c=>n({...t,...c}),"chan\
ge"),chooseModel:o((c,d)=>n({...t,...$s(t.fast,{model:d,provider:c.slug,caps:c.capabilities?.[d]??null})}),"chooseModel")}}o(qa,"useNewChatModel");var eo="*starred",yr=o((e,t)=>`${e}:${t}`,"starKey");function Sh(e,t,n,r){return ce(()=>{let s=o((l,c)=>({model:c,provider:l.slug,providerName:l.name,caps:l.capabilities?.[c]??null}),"row");if(n)return e.
map(l=>({name:l.name,rows:l.models.filter(c=>c.toLowerCase().includes(n)||nt(c).name.toLowerCase().includes(n)).map(c=>s(l,c))})).filter(l=>l.rows.length);if(t===eo)return[{name:null,rows:e.flatMap(l=>l.
models.filter(c=>r.has(yr(l.slug,c))).map(c=>s(l,c)))}];let i=e.find(l=>l.slug===t);return i?[{name:null,rows:i.models.map(l=>s(i,l))}]:[]},[e,t,n,r])}o(Sh,"useModelRows");function Eh({providers:e,marks:t,
tab:n,onTab:r,onConnect:s}){let i=o((l,c,d,p={})=>f("button",{"aria-label":c,"aria-pressed":n===l,className:`cs-b-mp-tile${p.className?` ${p.className}`:""}`,onClick:o(()=>r(l),"onClick"),title:c,type:"\
button",children:[d,a("span",{className:"cs-sr cs-b-mp-pname",children:c})]},l),"tile");return f("div",{"aria-label":"Providers",className:"cs-b-mp-rail",role:"group",children:[i(eo,"Starred",a(z,{name:"\
star-full",size:14}),{className:"cs-b-mp-starred"}),a("span",{"aria-hidden":!0,className:"cs-b-mp-sep"}),...e.map(l=>i(l.slug,l.name,a(qt,{className:"cs-b-mp-pmark",letters:t.get(l.slug),slug:l.slug}),
{className:"cs-b-mp-prov"})),a("span",{className:"cs-grow"}),s?a("button",{"aria-label":"Connect another provider",className:"cs-b-mp-tile",onClick:s,title:"Connect another provider",type:"button",children:a(
z,{name:"add",size:14})}):null]})}o(Eh,"ProviderRail");function SA({row:e,mark:t,on:n,many:r,closed:s,starred:i,withProvider:l,onChoose:c,onStar:d}){let p=nt(e.model);return f("div",{className:`cs-b-m\
p-item${n?" on":""}${i?" starred":""}`,children:[f("button",{"aria-selected":n,className:"cs-b-mp-row",disabled:s,onClick:o(()=>c(e),"onClick"),role:"option",title:`${e.model} · ${e.providerName}`,type:"\
button",children:[r?a("span",{"aria-hidden":!0,className:"cs-b-mp-tick",children:n?a(z,{name:"check",size:11}):null}):null,a(qt,{className:"cs-b-mp-glyph",letters:t,slug:e.provider}),l?f("span",{className:"\
cs-b-mp-label two",children:[a("span",{children:p.name}),a("small",{className:"cs-b-mp-from",children:e.providerName})]}):a("span",{className:"cs-b-mp-label",children:p.name}),...p.tags.map(u=>a("span",
{className:"cs-b-mp-tag",children:u},u)),n&&!r?a("span",{className:"cs-b-mp-check",children:a(z,{name:"check",size:12})}):null]}),a("button",{"aria-label":i?`Unstar ${p.name}`:`Star ${p.name}`,"aria-p\
ressed":i,className:"cs-b-mp-star",onClick:o(()=>d(e),"onClick"),title:i?"Unstar":"Star",type:"button",children:a(z,{name:i?"star-full":"star-empty",size:12})})]})}o(SA,"ModelRow");function Kh({groups:e,
marks:t,head:n,search:r,query:s,setQuery:i,placeholder:l,picked:c,many:d=!1,full:p=!1,stars:u,onChoose:h,onStar:m,empty:g,withProvider:b}){let y=e[0]?.rows[0];return f("div",{className:"cs-b-mp-models",
children:[f("label",{className:"cs-b-mp-search",children:[a(z,{name:"search",size:12}),a("input",{"aria-label":"Search models",onChange:o(x=>i(x.target.value),"onChange"),onKeyDown:o(x=>{x.key==="Ente\
r"&&y&&!(p&&!c(y))&&(x.preventDefault(),h(y))},"onKeyDown"),placeholder:l,ref:r,value:s})]}),n?a("div",{className:"cs-b-mp-head",children:n}):null,a("div",{"aria-multiselectable":d||void 0,className:"\
cs-b-mp-list",role:"listbox",children:e.some(x=>x.rows.length)?e.flatMap(x=>[x.name?a("div",{className:"cs-b-mp-group",children:x.name},`g:${x.name}`):null,...x.rows.map(k=>a(SA,{closed:p&&!c(k),many:d,
mark:t.get(k.provider),on:c(k),onChoose:h,onStar:m,row:k,starred:u.has(yr(k.provider,k.model)),withProvider:b},yr(k.provider,k.model)))]):a("p",{className:"cs-faint",children:g})})]})}o(Kh,"ModelList");
var ti=o(e=>()=>{e(),I.navigate?.("/settings?tab=providers")},"connectProvider");function Ha(e){let[t,n]=B(()=>{let s=ze(e,"buildModelStars",[]);return new Set(Array.isArray(s)?s:[])});return[t,o(s=>{let i=new Set(t);i.has(s)?i.delete(s):i.add(s),n(i),Ke(e,"buildModelStars",[...i])},
"toggle")]}o(Ha,"useModelStars");function Ya(e,t,n=null){let[r,s]=B(null),[i,l]=B(""),c=r===eo||e.find(h=>h.slug===r)?r:n??e[0]?.slug??null,d=i.trim().toLowerCase(),p=Sh(e,c,d,t);return{activeTab:c,groups:p,
needle:d,openTab:o(h=>{s(h),l("")},"openTab"),query:i,setQuery:l}}o(Ya,"useModelBrowse");function EA({activeTab:e,needle:t},n,r,s){if(t)return null;if(e===eo)return[a("b",{children:"Starred"},"b"),r||
!s?null:a("span",{children:`· ${s}`},"n")];if(!n)return null;let i=n.total_models??n.models.length;return[a("b",{title:n.name,children:n.name},"b"),a("span",{children:r?`· ${i}`:`· ${i} ${i===1?"mo\
del":"models"}`},"n")]}o(EA,"listHead");function KA({activeTab:e,needle:t},n,r,s){return t?"No model matches.":e===eo?n:r?"Could not list the models.":s?"No provider is connected.":"Loading…"}o(KA,"\
listEmpty");function Qa({browse:e,providers:t,marks:n,stars:r,onStar:s,search:i,picked:l,onChoose:c,onConnect:d,starredNote:p=null,starredEmpty:u,failed:h,known:m,narrow:g=!1,many:b=!1,full:y=!1}){let{
activeTab:x,groups:k,needle:w,openTab:v,query:E,setQuery:A}=e,C=t.find(M=>M.slug===x)??null;return[a(Eh,{marks:n,onConnect:d,onTab:v,providers:t,tab:w?null:x},"rail"),a(Kh,{empty:KA(e,u,h,m),full:y,groups:k,
head:EA(e,C,g,p),many:b,marks:n,onChoose:c,onStar:o(M=>s(yr(M.provider,M.model)),"onStar"),picked:l,placeholder:"Search models",query:E,search:i,setQuery:A,stars:r,withProvider:!w&&x===eo},"list")]}o(
Qa,"ModelBrowser");var Wd={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};function wr(e,t,n){let r=[...t?.querySelectorAll(n)??[]].filter(l=>!l.disabled),s=r.indexOf(e.target),i=e.key==="Home"?r[0]:e.key==="End"?r.at(
-1):Wd[e.key]&&r.length?r[(s+Wd[e.key]+r.length)%r.length]:null;return i?(e.preventDefault(),i.focus(),i):null}o(wr,"moveFocus");function ni(e,t,n,r,s){return{"data-key":e[n],tabIndex:(e.includes(t)?e[n]===
t:n===0)?0:-1,onKeyDown:o(i=>{let l=Wd[i.key];if(!l||s)return;i.preventDefault();let c=e[(n+l+e.length)%e.length];r(c),i.currentTarget.parentElement?.querySelector(`[data-key="${c}"]`)?.focus?.()},"on\
KeyDown")}}o(ni,"radioProps");var CA="Quicker replies. Uses more of your plan";function Ch({caps:e,shown:t,disabled:n,narrow:r,onEffort:s}){let i=Xo(e),l=Zo(e),c=Wn.find(([d])=>d===t.effort);return f("div",{className:"cs-b-mp-effo\
rt",children:[f("div",{className:"cs-b-mp-ehead",children:[a("span",{children:"Effort"}),t.model?a("span",{className:"cs-b-mp-emodel",title:t.model,children:nt(t.model).name}):null]}),a("div",{"aria-l\
abel":"Effort",className:"cs-b-mp-levels",role:"radiogroup",children:l.map(([d,p,u],h)=>f("button",{...ni(l.map(([m])=>m),t.effort,h,m=>m!==t.effort&&s(m),n||i),"aria-checked":t.effort===d,disabled:n||
i,onClick:o(()=>d!==t.effort&&s(d),"onClick"),role:"radio",title:u,type:"button",children:[p,t.effort===d?a(z,{name:"check",size:12},"check"):null]},d))}),r?null:f("div",{className:"cs-b-mp-enote",children:i?
[a("b",{children:"Fixed"},"b"),"This model has a fixed effort"]:c?[a("b",{children:c[1]},"b"),c[2]]:[a("b",{children:"Default"},"b"),"The model’s own effort"]})]})}o(Ch,"EffortColumn");function Nh({
speed:e,fast:t,held:n,narrow:r,disabled:s,onFast:i,onManage:l}){return f("div",{className:"cs-b-mp-bar",children:[e?a("div",{"aria-label":"Speed",className:"cs-b-seg cs-b-mp-speed",role:"radiogroup",children:[
["normal",!1,"Standard","Standard speed"],["fast",!0,[a(z,{name:"zap",size:11},"zap"),"Fast"],CA]].map(([c,d,p,u],h)=>a("button",{...ni(["normal","fast"],t?"fast":"normal",h,m=>m==="fast"!==t&&i(m==="\
fast"),s),"aria-checked":t===d,className:d?"cs-b-mp-fast":void 0,disabled:s,onClick:o(()=>d!==t&&i(d),"onClick"),role:"radio",title:u,type:"button",children:p},c))}):null,a("span",{className:"cs-grow"}),
n?a("span",{className:"cs-b-mp-held",children:r?"Switches after this turn":`Switches when ${ae} finishes this turn`}):f("button",{className:"cs-b-mp-manage",onClick:l,type:"button",children:[r?"Provid\
ers":"Manage providers",a(z,{name:"chevron-right",size:11},"go")]})]})}o(Nh,"SpeedBar");var NA=560,BA=500,RA=440;function MA(e){let t=0,n=window.innerWidth||1200,r=null;for(let s=e.parentElement;s&&s!==document.body;s=s.parentElement){let i=s.getBoundingClientRect();if(i.width>0&&getComputedStyle(
s).overflowX!=="visible"){t=Math.max(t,i.left),n=Math.min(n,i.right),r=s;break}}return{start:t,end:n,clip:r}}o(MA,"panelArea");function Bh({ctx:e,value:t,pending:n=null,waiting:r=!1,confirm:s=null,options:i,
onPick:l,onEffort:c,onFast:d,onConfirm:p,onCancelConfirm:u,disabled:h=!1,effortLocked:m=!1,up:g=!0,draft:b=!1}){let[y,x]=B(!1),[k,w]=Ha(e),v=L(null),E=L(null),A=i?.data,C=ce(()=>Ua(A),[A]),M=b?null:A,
R={model:n?.model??t?.model??M?.model??null,provider:n?.provider??t?.provider??M?.provider??null,effort:n?.effort??t?.effort??"",fast:n?.fast??t?.fast??!1},K=ce(()=>br(C),[C]),S=$a(C,R.provider),_=S?.
slug??R.provider,T=!!(A&&R.provider&&!S&&Array.isArray(A.providers)),N=S?.capabilities?.[R.model]??null,P=Ya(C,k,S?.slug),G=!P.needle&&P.activeTab===_&&qr(_,N),O=R.model?nt(R.model).name:"Default mode\
l",[q,$]=B(null),J=!!(q&&q.width<BA),H=!!(q&&q.width<RA);me(()=>{if(!y||!v.current?.getBoundingClientRect){$(null);return}let Q=o(()=>{if(!v.current)return null;let re=v.current.getBoundingClientRect().
left,{start:Re,end:j,clip:U}=MA(v.current),X=Math.min(NA,j-Re-24),se=Math.max(Re+12-re,Math.min(0,j-12-re-X));return $(ge=>ge&&ge.left===se&&ge.width===X?ge:{left:se,width:X}),U},"measure"),oe=Q(),le=typeof ResizeObserver==
"function"&&oe?new ResizeObserver(()=>Q()):null;return le?.observe(oe),window.addEventListener("resize",Q),()=>{le?.disconnect(),window.removeEventListener("resize",Q)}},[y]),D(()=>{if(!y)return;P.openTab(
null),Jo(()=>E.current?.focus?.());let Q=o(le=>{v.current&&!v.current.contains(le.target)&&x(!1)},"away"),oe=o(le=>{le.key==="Escape"&&(le.preventDefault(),x(!1))},"key");return document.addEventListener(
"mousedown",Q),window.addEventListener("keydown",oe),()=>{document.removeEventListener("mousedown",Q),window.removeEventListener("keydown",oe)}},[y]),D(()=>{s&&x(!0)},[s?.message]);let ee=o(Q=>{x(!1),
!h&&(b||Q.model!==R.model||Q.provider!==_)&&l($s(R.fast,Q),Q)},"choose"),V=o(()=>x(!1),"close");return f("div",{className:"cs-b-mp",ref:v,children:[f("button",{"aria-expanded":y,"aria-haspopup":"dialo\
g",className:`cs-b-mp-chip${y?" open":""}${T?" warn":""}`,disabled:h,onClick:o(()=>x(!y),"onClick"),title:R.model?`${R.model} · ${S?.name??R.provider??""}`:"Model and effort",type:"button",children:[
T?a(z,{name:"warning",size:12}):a(qt,{className:"cs-b-mp-mark",letters:K.get(S?.slug)??yh(_),slug:_}),a("span",{className:"cs-b-mp-name",children:T?`${R.provider} is signed out`:O}),T?null:a("span",{className:"\
cs-b-mp-dot",children:"·"}),T?null:a("span",{className:"cs-b-mp-effortname",children:es(R.effort)}),!T&&R.fast?a("span",{"aria-label":"Fast mode",className:"cs-b-mp-bolt",role:"img",title:"Fast mode",
children:a(z,{name:"zap",size:11})}):null,r?a("span",{className:"cs-b-mp-next",title:`Switches when ${ae} finishes this turn`,children:"next message"}):null,a(z,{name:"chevron-down",size:11})]}),y?f("\
div",{"aria-label":"Model and effort",className:`cs-b-mp-pop${g?" up":""}${J?" narrow":""}${H?" tiny":""}`,role:"dialog",style:q?{left:q.left,width:q.width}:void 0,children:[s?f("div",{className:"cs-b\
-mp-confirm",children:[a("span",{className:"cs-grow",children:s.message}),a(F,{onClick:p,size:"sm",children:"Use it"}),a(F,{onClick:u,size:"sm",variant:"ghost",children:"Cancel"})]}):null,f("div",{className:"\
cs-b-mp-body",children:[a(Qa,{browse:P,failed:i?.isError,known:!!A,marks:K,narrow:J,onChoose:ee,onConnect:ti(V),onStar:w,picked:o(Q=>Q.model===R.model&&Q.provider===_,"picked"),providers:C,search:E,stars:k,
starredEmpty:"Star a model with its ☆ to keep it here.",starredNote:"from every provider"}),a(Ch,{caps:N,disabled:h||m,narrow:J,onEffort:c,shown:R})]}),a(Nh,{disabled:h||!!s,fast:R.fast,held:r,narrow:J,
onFast:o(Q=>d(Q,{model:R.model,provider:R.provider}),"onFast"),onManage:ti(V),speed:G})]}):null]})}o(Bh,"ModelPicker");function Rh({ctx:e,stored:t,chat:n,disabled:r}){let s=xr(n?.runtime??null);return a(
Bh,{ctx:e,confirm:n?.pickConfirm??null,disabled:r,pending:n?.pickConfirm?null:n?.heldPick??null,waiting:!!(n?.busy&&n?.heldPick),onCancelConfirm:o(()=>Wf(t),"onCancelConfirm"),onConfirm:o(()=>{jn(t,{confirmed:!0})},
"onConfirm"),onEffort:o(i=>{Pa(t,{effort:i})},"onEffort"),onFast:o(i=>{Pa(t,{fast:i})},"onFast"),onPick:o((i,l)=>{Pa(t,{...i,fastOk:qr(l.provider,l.caps)})},"onPick"),options:s,value:n?.info??null})}o(
Rh,"ChatModelPicker");function qd({ctx:e,pick:t,onPick:n,options:r,up:s=!0,disabled:i=!1}){return a(Bh,{ctx:e,draft:!0,disabled:i,effortLocked:!Wa(t,r),up:s,onEffort:o(l=>n({...t,effort:l}),"onEffort"),
onFast:o(l=>n({...t,fast:l}),"onFast"),onPick:o(l=>n({...t,...l}),"onPick"),options:r,value:t})}o(qd,"DraftModelPicker");var Hd={build_report:null,game_info:["Writing the game card","Wrote the game card"],game_publish:["Working with GitHub","Worked with GitHub"],plan_ask:null,plan_progress:null,plan_review:null,playtest:[
"Running the test plan","Ran the test plan"],present_game:["Handing you the game","Handed you the game"],studio_device_cli:["Setting up the Chromatic tools","Set up the Chromatic tools"]};var Mh=o(e=>String(e?.name??"a").replace(/^hermretro:/,"").replace(/[-_]/g," "),"guideName"),Yd=o((e,t,n="a file")=>r=>{let s=vt(r?.path??r?.file_path)||n;return[`${e} ${s}`,`${t} ${s}`]},"fileWords"),
TA={music:"music",sound:"sound","music sound":"music and sound"},PA=o(e=>{let t=[...new Set((Array.isArray(e?.assets)?e.assets:[e]).map(s=>s?.kind))].sort(),n=t.filter(s=>s==="music"||s==="sound"),r=n.
length===0?"art":n.length===t.length?TA[n.join(" ")]:"assets";return[`Adding ${r} to the game`,`Added ${r} to the game`]},"importWords"),_A={...Hd,project_create:["Creating the project","Created the p\
roject"],project_create_blank:["Creating the project","Created the project"],project_select:["Opening the project","Opened the project"],project_inspect:["Reading the project","Read the project"],project_inventory:[
"Listing what’s in the game","Listed what’s in the game"],project_discover:["Looking for the project","Found the project"],project_refresh:["Checking the project","Checked the project"],scene_create:[
"Adding a scene","Added a scene"],scene_update:["Editing a scene","Edited a scene"],scene_apply:["Editing the scene","Edited the scene"],scene_inspect:["Looking at a scene","Looked at a scene"],scene_delete:[
"Removing a scene","Removed a scene"],actor_create:["Adding a character","Added a character"],actor_update:["Editing a character","Edited a character"],actor_inspect:["Looking at a character","Looked \
at a character"],actor_delete:["Removing a character","Removed a character"],trigger_create:["Adding a trigger","Added a trigger"],trigger_update:["Editing a trigger","Edited a trigger"],trigger_inspect:[
"Looking at a trigger","Looked at a trigger"],trigger_delete:["Removing a trigger","Removed a trigger"],script_edit:["Writing a script","Wrote a script"],script_inspect:["Reading a script","Read a scr\
ipt"],script_transition:["Linking two scenes","Linked two scenes"],event_describe:["Looking up script events","Looked up script events"],dialogue_update:["Writing dialogue","Wrote dialogue"],dialogue_analyze:[
"Checking the dialogue fits","Checked the dialogue fits"],dialogue_preview:["Previewing dialogue","Previewed dialogue"],asset_import:PA,asset_inspect:["Inspecting the asset","Inspected the asset"],music_compose:[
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
e=>[`Reading the ${Mh(e)} guide`,`Read the ${Mh(e)} guide`],"skill_view"),terminal:["Running a command","Ran a command"],execute_code:["Running some code","Ran some code"],write_file:Yd("Writing","Wro\
te"),patch:Yd("Editing","Edited"),read_file:Yd("Reading","Read"),search_files:["Searching the files","Searched the files"],vision_analyze:o(e=>{let t=vt(e?.image_url)||"an image";return[`Looking at ${t}`,
`Looked at ${t}`]},"vision_analyze"),web_search:["Searching the web","Searched the web"],web_extract:["Reading a web page","Read a web page"],browser_exec:["Using the browser","Used the browser"],delegate_task:[
"Handing a task to a helper","A helper finished a task"],image_generate:["Generating an image","Generated an image"],desktop_preview:["Opening a preview","Opened a preview"],clarify:o(e=>{let t=Array.
isArray(e?.questions)?e.questions.length:1;return["Asking you",`Asked you ${t===1?"a question":`${t} questions`}`]},"clarify")},ri=new Set(["tool_describe","tool_search","todo","memory","skill_manage",
"skills_list","session_search","tool_call","session_status"]);for(let[e,t]of Object.entries(Hd))t===null&&ri.add(e);var Qd=new Set(["rom_build","web_build","web_preview","present_game"]),Vd=/\.(png|gif|jpe?g|webp)$/i,
it=o(e=>String(e??"").replace(/^chromatic_/,""),"shortTool");function at(e){let t=it(e.name),n=_A[t],r=typeof n=="function"?n(e.args??{}):n;if(e.state==="unknown")return[r?.[0]??"Building","Build outc\
ome unknown"];if(r)return r;let s=t.replace(/[_.]/g," ");return[`Using ${s}`,`Used ${s}`]}o(at,"stepWords");function Th(e){if(e.state==="failed"&&e.info?.error)return e.info.error;if(e.progress?.message)
return e.progress.message;if(it(e.name)==="terminal"&&e.args?.command)return e.args.command.split(`
`)[0];let t=e.summary??e.preview??"";return typeof t=="string"?t:""}o(Th,"stepDetail");function Ph(e,t){return typeof e!="string"||!Vd.test(e)?null:Qo(e)?e.replace(/^file:\/\//,""):Vo(t,e)}o(Ph,"image\
Path");function _h(e,t){return e.state!=="done"||!it(e.name).startsWith("emulator_")?[]:(e.info?.images??[]).map(n=>Ph(n,t)).filter(n=>n&&qn(n)==="Playtest frame")}o(_h,"capturedFrames");function Ih(e,t){
let n=[],r=o(s=>{let i=Ph(s,t);i&&!n.includes(i)&&n.push(i)},"add");r(e.image);for(let s of e.info?.images??[])r(s);r(e.args?.image_url),r(e.info?.assetPath??e.args?.assetPath);for(let s of e.info?.assetPaths??
[])r(s);return r(e.info?.outputPath??e.args?.outputPath),e.state==="failed"?[]:n}o(Ih,"stepImages");function qn(e){let t=String(e??"");return/[\\/]assets[\\/]sprites[\\/]/.test(t)?"Sprite":/[\\/]assets[\\/]backgrounds[\\/]/.
test(t)?"Background":/[\\/]assets[\\/](ui|fonts)[\\/]/.test(t)?"Interface":/[\\/](playtests|frames)[\\/]/.test(t)?"Playtest frame":"Image"}o(qn,"assetKind");var IA=/^[ \t]*MEDIA:[ \t]*([`"']?)(.+?\.(?:png|gif|jpe?g|webp))\1[ \t]*$/gim;function Dh(e,t){let n=[],r=0;for(let s of String(e??"").matchAll(IA)){let i=s[2].trim().replace(/^file:\/\//,""),l=Qo(i)?
i:Vo(t,i);l&&(n.push({type:"text",text:e.slice(r,s.index)}),n.push({type:"image",path:l,line:s[0]}),r=s.index+s[0].length)}return n.push({type:"text",text:String(e??"").slice(r)}),n.filter(s=>s.type===
"image"||s.text.trim())}o(Dh,"replySegments");function oi(e,t){return e.flatMap(n=>Dh(n.text,t).filter(r=>r.type==="image").map(r=>({path:r.path,version:`reply:${n.at??""}`,kind:qn(r.path),step:"In th\
e reply",at:n.at??null})))}o(oi,"replyAssets");function DA({asset:e,line:t,onOpen:n,featured:r}){let s=Eo(),{state:i,code:l,asset:c}=dr(e.path,e.version);if(i==="none")return Ns?a(Ns,l==="OTHER_GAME"?
{media:!1,previewOnly:!0,text:t}:{text:t}):null;if(r)return null;if(i==="loading")return a("span",{"aria-hidden":!0,className:"cs-b-rchip loading"});let d=c.kind==="sprite"?"Sprite":c.kind==="backgrou\
nd"?"Background":/(^|[\\/])cover\.png$/i.test(e.path)?"Game cover":e.kind;return f("button",{"aria-label":`Look closer at ${c.name}`,className:"cs-b-rchip",id:s,onClick:o(p=>{p.stopPropagation(),n?.(e,
p.currentTarget)},"onClick"),title:`${c.name} · ${c.width}×${c.height}`,type:"button",children:[a("span",{className:"cs-b-th sm",children:a(kn,{loaded:c})}),f("span",{className:"cs-col",children:[a(
"b",{children:c.sprite?.name||c.name}),a("span",{children:`${d} · ${c.width}×${c.height}`})]})]})}o(DA,"ReplyImage");var Ht=or(({item:e,root:t,onOpenAsset:n,featuredPaths:r})=>{let s=Dh(e.text,t),i=oi(
[e],t),l=[];return s.forEach((c,d)=>{if(c.type==="image"){let p=i.find(m=>m.path===c.path),u=a(DA,{asset:p,featured:r.includes(p.path),line:c.line,onOpen:n},`m${d}`),h=l[l.length-1];h?.images?h.images.
push(u):l.push({images:[u],key:`r${d}`})}else l.push(Ns?a(Ns,{text:c.text},`t${d}`):a("span",{children:c.text},`t${d}`))}),a("div",{className:"cs-b-agent",children:l.map(c=>c?.images?a("div",{className:"\
cs-b-rimgs",children:c.images},c.key):c)})},(e,t)=>e.item.text===t.item.text&&e.root===t.root&&e.onOpenAsset===t.onOpenAsset&&e.featuredPaths.length===t.featuredPaths.length&&e.featuredPaths.every((n,r)=>n===
t.featuredPaths[r]));var vr=Ut({aside:null,quiet:!1,tail:null}),si=[["questions","Questions"],["brief","Brief"],["style","Style"],["art","Art"],["title","Title"],["cover","Cover"],["level","First level"],["levels","Levels"],
["build","Build"]],Sn=Object.fromEntries(si),to=["style","title","cover"],Va="Approved: ",OA=new RegExp(`^${Va}(${si.slice(1,-1).map(([,e])=>e.toLowerCase()).join("|")})( \\(.*\\))?\\.( Skip the rest of \
the reviews and build the game\\.)?$`),Oh=o(e=>OA.test(e),"isApproval");function Gh(e){if(e.building)return"build";let t=e.all.find(n=>!e.approved.includes(n));return t==="brief"&&e.shown!=="brief"?"q\
uestions":t}o(Gh,"planStep");var Fh=o((e,t)=>e.cards[t]?.options?.[e.picked[t]]??null,"pickedOption");function Hn(e){let t=[],n=null;for(let r of e)r.kind==="user"&&!r.followup||!n||n.ended&&r.kind!=="end"?(n={key:`t${t.length}`,user:r.kind==="user"?r:null,items:r.kind==="user"?[]:[r],ended:!1},t.push(
n)):n.items.push(r),r.kind==="end"&&(n.ended=!0);return t}o(Hn,"deriveTurns");function no(e,t){let n=[],r=[],s=[],i=null,l=null,c=null,d=e.items.some(C=>C.kind==="clarify");for(let C of e.items)if((C.
kind==="assistant"||C.kind==="thought")&&!C.held&&C.text.trim())n.push({type:C.kind==="thought"?"thought":"text",item:C});else if(C.kind==="tools")for(let M of C.tools){let R=it(M.name),K=R==="build_r\
eport"&&M.state!=="failed"?M.info?.report??M.report:null;K&&(l=K,c=M.info?.reportedAt??M.finishedAt??M.startedAt??null),!ri.has(R)&&!(R==="clarify"&&d)&&n.push({type:"step",tool:M})}else C.kind==="cla\
rify"||C.kind==="approval"?C.answered?n.push({type:"asked",item:C}):r.push(C):C.kind==="error"?s.push(C):C.kind==="end"&&(i=C);let p=n.length;for(;i&&p>0&&n[p-1].type==="thought";)p--;let u=n.findIndex(
C=>C.type!=="text"),h=u===-1||u>=p?p:u,m=Math.max(h,n.slice(0,p).findLastIndex(C=>C.type!=="text")+1),g=n.slice(0,h),b=n.slice(m,p),y=[...n.slice(h,m),...n.slice(p)].map(C=>C.type==="text"?{type:"note",
item:C.item}:C),x=y.filter(C=>C.type==="step").map(C=>C.tool),k=[],w=[];for(let C of x){let M=_h(C,t),R=new Map;for(let K of Ih(C,t)){let S=k.findIndex(N=>N.path===K),_=FA.test(it(C.name))&&(S===-1||k[S].
looked);S!==-1&&k.splice(S,1);let T={path:K,version:C.id,kind:qn(K),step:at(C)[1],at:C.startedAt??null,looked:_};k.push(T),R.set(K,T),!M.length&&!_&&T.kind==="Playtest frame"&&w.push(T)}for(let K of M)
w.push(R.get(K))}let v=x.filter(C=>Qd.has(it(C.name))),E=v[v.length-1]??null,A=[...x].reverse().find(C=>it(C.name)==="present_game"&&C.state==="done")??null;return{intro:g.map(C=>C.item),outro:b.map(C=>C.
item),replies:n.filter(C=>C.type==="text").map(C=>C.item),entries:y,steps:x,prompts:r,errors:s,end:i,assets:k,frames:w,built:v.some(C=>C.state==="done"),buildFailed:E?.state==="failed"?E.info?.error??
"The build failed.":null,buildState:Xd(Jd(e)),report:l,reportAt:c,note:A?.info?.note??null,unfinished:Cd(l?.unfinished,A?.info?.unfinished),running:x.find(C=>C.state==="running")??null}}o(no,"turnPart\
s");var GA=new Set(["rom_build","web_build"]);function Jd(e){let t=null;for(let n of e.items)if(n.kind==="tools")for(let r of n.tools)GA.has(it(r.name))&&["done","failed","unknown"].includes(r.state)&&
(t=r);return t}o(Jd,"lastCompile");function Xd(e){return e?e.state==="done"?"built":e.state:null}o(Xd,"compileState");function Lh(e){return it(e.name)==="rom_build"&&e.state!=="failed"&&!e.args?.sourcePath}
o(Lh,"isGameBuild");function Ja(e){let t=[];return e.forEach((n,r)=>{let s=Jd(n),i=Xd(s);if(!i)return;let l=null,c=null,d=null,p=null;for(let m of n.items)if(m.kind==="end")d=m.at??d;else if(m.kind===
"tools")for(let g of m.tools){it(g.name)==="build_report"&&g.state!=="failed"?l=g.info?.report??g.report??l:it(g.name)==="present_game"&&g.state==="done"&&(c=g.info?.unfinished??null);for(let b of g.state===
"failed"?[]:g.info?.images??[])qn(b)==="Playtest frame"&&(p={path:b,version:g.id,kind:"Playtest frame"})}let u=String(n.user?.text??"").trim(),h=Oh(u)?"":u.split(`
`)[0];t.push({n:t.length+1,key:n.key,index:r,state:i,title:l?.title??(h?h.length>48?`${h.slice(0,47)}…`:h:`Build ${t.length+1}`),endAt:d,unfinished:!!Cd(l?.unfinished,c),buildRef:Lh(s)?s.info?.buildRef??
null:null,resultCall:Lh(s)?s.resultCall??null:null,thumb:p})}),t}o(Ja,"buildHistory");function zh(e){let t=Xd(Jd(e));return(t===null||t==="built")&&e.items.some(n=>n.kind==="tools"&&n.tools.some(r=>r.
state==="done"&&Qd.has(it(r.name))))}o(zh,"turnBuilt");var FA=/^(vision_analyze|read_file|search_files|browser_exec|.+_inspect|.+_analyze|graphics_analyze_scene)$/;function Xa(e,t){let n=e.assets.filter(
r=>!r.looked&&r.kind!=="Playtest frame");for(let r of oi(e.replies,t))r.kind!=="Playtest frame"&&!n.some(s=>s.path===r.path)&&n.push(r);return n}o(Xa,"madeAssets");var LA={failed:"error",stopped:"debug-stop",unknown:"question"},zA=o((e,t)=>e.tool===t.tool&&e.named===t.named&&!e.assets.length&&!t.assets.length,"sameStep"),ro=or(o(function({tool:t,assets:n,onOpenAsset:r,
freshFrom:s,named:i=!1}){let[l,c]=at(t),d=t.state==="running",p=Th(t),u=typeof t.progress?.percent=="number"?Math.max(0,Math.min(100,t.progress.percent)):null;return f("div",{className:"cs-b-tool","da\
ta-state":t.state,children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:d?a("i",{className:"cs-b-spin"}):a(z,{name:LA[t.state]??"check",size:12})}),a("span",{
className:d?"cs-b-tool-name cs-b-shimmer":"cs-b-tool-name",children:d?l:t.state==="failed"?`${l} failed`:c}),i?a("code",{className:"cs-b-tool-id",children:it(t.name)}):null,p?a("span",{className:"cs-b\
-tool-detail",title:p,children:p}):null,n.length?a(mh,{assets:n,freshFrom:s,onOpen:r,size:"xs"}):null,a("span",{className:"cs-grow"}),d?null:typeof t.duration=="number"&&t.duration>=1?a("span",{className:"\
cs-b-dur",children:Oo(t.duration*1e3)}):null]}),u!=null&&d?a("div",{className:"cs-b-bar",children:a("i",{style:{width:`${u}%`}})}):null]})},"StepRow"),zA);var jA=[];function jh(e,t){let n=[],r=[],s=o(()=>{r.length&&(n.push(a("div",{className:"cs-b-hp-steps",children:r.map(i=>a(ro,{assets:jA,tool:i},i.id))},`s${n.length}`)),r=[])},"endRun");for(let i of e)
i.kind==="assistant"?(s(),n.push(a(Ht,{featuredPaths:[],item:i,onOpenAsset:null,root:t},`a${n.length}`))):i.kind==="tools"&&r.push(...i.tools.filter(l=>!ri.has(it(l.name))));return s(),n}o(jh,"workBlo\
cks");var UA=o(e=>e.name===mr&&(!e.args?.action||e.args.action==="spawn"),"spawns"),$h=o(e=>e.items.flatMap(t=>t.kind==="tools"?t.tools.filter(UA):[]),"spawnSteps"),Za=o(e=>String(e??"").replace(/\s+/g," ").
trim(),"plain"),Uh=o((e,t)=>!!Za(e)&&Za(e).slice(0,400)===Za(t).slice(0,400),"sameGoal");function Wh(e,t,n,{found:r=null,task:s=null,result:i=null,id:l=null,origin:c=null,tool:d={}}){let p=r&&r.status!==
"working"?r.status:s?.status??i?.status??(r||d.state==="running"?"working":"unknown");return{key:e,index:t,origin:c,id:r?.id??l,title:Za(n||r?.goal).split(/(?<=[.!?])\s/)[0]||`Helper ${t+1}`,goal:r?.goal||
n,model:r?.model??i?.model??null,status:p,activity:p==="working"?r?.activity??null:null,summary:r?.summary??s?.summary??i?.summary??null,tail:r?.tail??[],startedAt:r?.startedAt??d.startedAt??null,endedAt:r?.
endedAt??null,duration:r?.duration??s?.duration??i?.duration??null,waited:d.state==="running",live:!!r,noticed:!!s}}o(Wh,"helperOf");function $A(e,{live:t,claimed:n,named:r,notices:s}){let i=e.info?.helpers??
null,l=new Set([i?.delegationId,...i?.units.map(g=>g.delegationId)??[]].filter(Boolean)),c=e.args?.goals?.length?e.args.goals:e.args?.goal?[e.args.goal]:i?.goals??[],d=Math.max(c.length,i?.results.length??
0,i?.subagentIds.length??0),p=i?.delegationId??null,u=e.gatewayId??e.id,h=[];for(let g=0;g<d;g++){let b=i?.refused.find(C=>C.index===g)??null,y=i?.results.find(C=>C.index===g)??b,x=i?.subagentIds[g]??
y?.subagentId??null,k=c[g]??"",w=o(C=>x?C.id===x:!r.has(C.id)&&(l.size?l.has(C.delegationId)&&(C.taskIndex==null?Uh(C.goal,k):C.taskIndex===g):(C.taskIndex==null||C.taskIndex===g)&&Uh(C.goal,k)),"matc\
hes"),v=b?null:t.find(C=>!n.has(C.id)&&w(C))??null;v&&n.add(v.id);let E=i?Ea(s,i,g):null,A={delegationId:p,callId:u,index:g,goal:k};h.push(Wh(`${e.id}:${g}`,g,k,{found:v,task:E,result:y,id:x,origin:A,
tool:e}))}return(!!i||h.some(g=>g.live||g.noticed))&&h.length?{stepId:e.id,ids:l,delegation:i,helpers:h}:null}o($A,"spawnHelpers");function WA(e,t){let n=e.find(s=>s.ids.has(t.delegationId)),r=t.tasks[0]?.
index??n?.delegation?.units.find(s=>s.delegationId===t.delegationId)?.indexes[0]??0;return n?.helpers.find(s=>s.index===r)??null}o(WA,"noticedHelper");function qA(e){let t=e.flatMap($h).flatMap(n=>{let r=n.
info?.helpers;return r?[...r.subagentIds,...r.results.map(s=>s.subagentId)]:[]});return new Set(t.filter(Boolean))}o(qA,"namedIds");function el(e,t={}){let n=Object.values(t??{}).filter(d=>!d.parentId||
!t[d.parentId]),r={live:n,claimed:new Set,named:qA(e),notices:Sa(e.map(d=>d.user).filter(Boolean))},s=new Map;for(let d of[...e].reverse()){let p=$h(d).reverse().map(u=>$A(u,r)).filter(Boolean).reverse();
p.length&&s.set(d.key,p)}let i=[...s.values()].flat(),l=n.filter(d=>!r.claimed.has(d.id)).map((d,p)=>Wh(`stray:${d.id}`,p,d.goal,{found:d})),c=new Map;for(let d of e){let p=s.get(d.key)??[],u=[...p.flatMap(
m=>m.helpers),...d===e.at(-1)?l:[]],h=d.user?.notice?{...d.user.notice,helper:WA(i,d.user.notice)}:null;(u.length||h)&&c.set(d.key,{key:d.key,helpers:u,stepIds:p.map(m=>m.stepId),notice:h})}return c}o(
el,"helperGroups");var HA=o((e,t)=>e.index===t.index&&e.goal===t.goal&&(e.delegationId&&t.delegationId?e.delegationId===t.delegationId:e.callId===t.callId),"sameOrigin");function tl(e,t){let n=[...e.values()].
flatMap(s=>s.helpers);if(t?.id)return n.find(s=>s.id===t.id)??null;let r=t?.origin?n.filter(s=>s.origin&&HA(s.origin,t.origin)):[];return r.length===1?r[0]:null}o(tl,"findHelper");function qh(e,t){let n=new Set(
t);if(!n.size)return e;let r=e.entries.filter(i=>i.type!=="step"||!n.has(i.tool.id)),s=e.steps.filter(i=>!n.has(i.id));return{...e,entries:r,steps:s,running:s.find(i=>i.state==="running")??null}}o(qh,
"withoutHelperSteps");var YA=[[/^(gpt|o\d|codex|chatgpt)/,"openai-api"],[/^claude/,"anthropic"],[/^gemini/,"gemini"],[/^grok/,"xai"],[/^qwen/,"qwen-oauth"],[/^deepseek/,"deepseek"],[/^kimi/,"kimi-coding"],[/^glm/,"zai"],[/^minimax/,
"minimax"],[/^llama/,"meta"]];function QA(e,t,n){let r=String(e??"").trim();if(!r)return null;if(t?.provider&&r===t.model)return t.provider;let s=(n??[]).filter(l=>l?.authenticated!==!1&&Array.isArray(
l?.models)&&l.models.includes(r));if(s.length===1)return s[0].slug??null;let i=r.split("/").pop().toLowerCase();return YA.find(([l])=>l.test(i))?.[1]??null}o(QA,"helperProvider");var VA=o(()=>null,"NO\
NE"),ii=Ut(VA);function nl(e){let n=xr(e?.runtime??null)?.data?.providers,r=e?.info?.model??null,s=e?.info?.provider??null;return ce(()=>{let i={model:r,provider:s};return l=>QA(l,i,Array.isArray(n)?n:
[])},[r,s,n])}o(nl,"useHelperProviders");var Hh=o(e=>Le(ii)(e),"useHelperProvider");function oo({status:e,model:t=null}){let n=Hh(t);return f("span",{"aria-hidden":!0,className:"cs-b-hp-av",children:[a(qt,{className:"cs-b-hp-logo",slug:n,fallback:a(z,{name:"hubot",size:13})}),a("i",{
className:"cs-b-hp-dot","data-status":e})]})}o(oo,"HelperAvatar");var Yh="buildHelperWidth",rl=320,Xh=420,Qh=16,Vh=o(e=>Number.isInteger(e)&&e>=rl?e:null,"saved"),Jh=o((e,t)=>Math.round(Math.max(rl,Math.min(e,t-Xh))),"fitWidth");function Zh(e){let[t,n]=B(()=>Vh(ze(e,
Yh))),r=ye((s,i=!0)=>{let l=Vh(s);n(l),i&&Ke(e,Yh,l)},[]);return[t,r]}o(Zh,"useHelperWidth");var eg=o(e=>e?{"--cs-hp-w":`${e}px`}:void 0,"widthStyle");function JA(e){let[t,n]=B({now:null,max:null});return me(
()=>{let r=e.current,s=r?.parentElement,i=r?.closest(".cs-b");if(!s||!i)return;let l=o(()=>{let c=Math.round(s.getBoundingClientRect().width),d=Math.max(rl,i.clientWidth-Xh);n(p=>p.now===c&&p.max===d?
p:{now:c,max:d})},"read");return l(),_t(l,s,i)},[]),t}o(JA,"useBounds");function tg({width:e,onWidth:t}){let n=L(null),r=L(null),[s,i]=B(!1),l=JA(n),c=o(()=>{let p=r.current;p?.last&&p.last!==p.width?
t(p.last,!0):p?.last&&t(p.saved,!1),r.current=null,i(!1)},"end"),d=o(p=>({room:p.closest(".cs-b")?.clientWidth??window.innerWidth,width:Math.round(p.parentElement.getBoundingClientRect().width)}),"mea\
sure");return a("div",{"aria-label":"Resize","aria-orientation":"vertical","aria-valuemax":l.max??void 0,"aria-valuemin":rl,"aria-valuenow":l.now??void 0,className:"cs-b-hp-edge","data-dragging":s?"tr\
ue":void 0,ref:n,role:"separator",tabIndex:0,onDoubleClick:o(()=>t(null),"onDoubleClick"),onKeyDown:o(p=>{let u=p.key==="ArrowLeft"?Qh:p.key==="ArrowRight"?-Qh:0;if(u&&!r.current){p.preventDefault();let{
room:h,width:m}=d(p.currentTarget),g=Jh(m+u,h);g!==m&&t(g)}},"onKeyDown"),onPointerDown:o(p=>{p.button===0&&(p.preventDefault(),p.currentTarget.setPointerCapture?.(p.pointerId),r.current={x:p.clientX,
...d(p.currentTarget),saved:e,last:null},i(!0))},"onPointerDown"),onPointerMove:o(p=>{let u=r.current;u&&(u.last=Jh(u.width+u.x-p.clientX,u.room),t(u.last===u.width?u.saved:u.last,!1))},"onPointerMove"),
onPointerUp:c,onPointerCancel:c})}o(tg,"PanelEdge");var ol={working:"Working",done:"Finished",failed:"Failed",stopped:"Stopped"};function ng({name:e,text:t},n){let r=at({name:e,args:{path:t,image_url:t,name:t},state:n?"running":"done"})[n?0:1];return t&&
!r.includes(vt(t))?`${r} · ${t}`:r}o(ng,"toolLine");function rg(e){if(e.status!=="working")return e.summary??"";let t=e.activity;return t?.name?ng(t,!t.done):t?.text??""}o(rg,"helperLine");function og(e){
let t=e.status==="working"&&!!e.activity?.name&&!e.activity.done;return e.tail.map((n,r)=>ng(n,t&&r===e.tail.length-1))}o(og,"helperTail");function Yn(e,t){return typeof e.duration=="number"?e.duration*
1e3:e.startedAt?e.endedAt?e.endedAt-e.startedAt:e.status==="working"?t-e.startedAt:null:null}o(Yn,"helperElapsed");function sg(e,t){let n=e.map(l=>l.startedAt).filter(Boolean),r=e.map(l=>Yn(l,t)).filter(
l=>l!=null);if(!n.length)return r.length?Math.max(...r):null;let s=Math.min(...n),i=e.map(l=>l.startedAt&&Yn(l,t)!=null?l.startedAt+Yn(l,t):null).filter(Boolean);return i.length?Math.max(...i)-s:null}
o(sg,"groupElapsed");var Ar=o(e=>e==null?"":Oo(e),"elapsedWords");var XA=2500,ZA=10;function ek(e,t,n,r){let[s,i]=B([]);return D(()=>{if(!n)return;let l=!1,c=null,d=null,p=[],u=o(async()=>{let h=!0;try{for(let m=0;m<ZA;m++){let g=await Hf(e,n,d);if(l)return;if(g&&typeof g.
available!="boolean"){h=!1;break}if(!g?.available||(p=g.reset?[...g.rows??[]]:[...p,...g.rows??[]],d=g.next_cursor??d,i(p),!g.rows?.length))break}}catch(m){h=!he(m).notLoaded}!l&&r&&h&&(c=setTimeout(u,
XA))},"pull");return u(),()=>{l=!0,clearTimeout(c)}},[e,t,n,r]),s}o(ek,"useHelperTranscript");function ig({chat:e,stored:t,picked:n,width:r,onWidth:s}){let i=Le(Ft),l=e?.items,c=e?.helpers,d=ce(()=>Hn(
l??[]),[l]),p=ce(()=>tl(el(d,c),n),[d,c,n]),u=p?.status==="working",h=Jt(u),m=nl(e),g=ek(t,e?.runtime??null,p?.id??null,u),b=ce(()=>Un(g,u).filter(v=>v.kind!=="user"),[g,u]),y=L(null),x=L(!0);if(me(()=>{
x.current&&y.current&&(y.current.scrollTop=y.current.scrollHeight)},[b]),D(()=>{p||Ma()},[p]),!p)return null;let k=ol[p.status],w=Ar(Yn(p,h));return a(ii.Provider,{value:m,children:f("aside",{"aria-la\
bel":p.title,className:"cs-b-hp-panel",children:[a(tg,{onWidth:s,width:r}),f("div",{className:"cs-b-hp-panel-head",children:[a(oo,{model:p.model,status:p.status}),f("span",{className:"cs-b-hp-main",children:[
a("span",{className:"cs-b-hp-title",children:p.title}),a("span",{className:"cs-b-hp-line",children:p.model?`Helper · ${nt(p.model).name}`:"Helper"})]}),k?a("span",{className:"cs-b-hp-word","data-stat\
us":p.status,children:k}):null,a("button",{"aria-label":"Close",className:"cs-b-hp-x",onClick:Ma,type:"button",children:a(z,{name:"close",size:14})})]}),f("div",{className:"cs-b-hp-panel-body",onScroll:o(
v=>{let E=v.currentTarget;x.current=E.scrollHeight-E.scrollTop-E.clientHeight<48},"onScroll"),ref:y,children:[p.goal?f("div",{className:"cs-b-hp-task",children:[a("b",{children:"Task"}),p.goal]}):null,
...jh(b,i),!u&&p.summary&&!b.some(v=>v.kind==="assistant")?a(Ht,{featuredPaths:[],item:{text:p.summary},onOpenAsset:null,root:i},"summary"):null]}),f("div",{className:"cs-b-hp-panel-foot",children:[u?
a("i",{className:"cs-b-spin"}):a(oo,{model:p.model,status:p.status}),a("span",{children:[k,w].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),u&&p.id?a(F,{onClick:o(()=>{_a(t,[p.id])},"\
onClick"),size:"sm",variant:"outline",children:"Stop"}):null,a(F,{onClick:Ma,size:"sm",variant:"outline",children:"Back to chat"})]})]})})}o(ig,"HelperPanel");var tk="/settings?tab=providers";function nk(e){return!!(e&&Array.isArray(e.providers)&&!e.providers.some(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length))}o(nk,"noProviderReady");function ag(){
let e=xr(null,!0,{refetchOnMount:"always"});return e.isFetching&&!e.isFetchedAfterMount||!nk(e.data)?null:f("div",{className:"cs-b-provider",role:"status",children:[a(z,{name:"warning",size:14}),f("sp\
an",{className:"cs-grow",children:[a("b",{children:`No model provider is signed in for the ${Ee} profile yet.`}),` ${ae} needs one to answer. Your idea stays here until you send it.`,` In Settings › P\
roviders, check that “Applies to” is ${Ee}.`]}),f(F,{onClick:o(()=>I.navigate?.(tk),"onClick"),size:"sm",variant:"outline",children:[a(z,{name:"settings-gear",size:14}),"Open provider settings"]})]})}
o(ag,"ProviderNotice");var lg="buildStartWith",so=xe(!1),Zd=null,cg=null;function dg(e){cg=e}o(dg,"setStartPlanListener");function pg(e){Zd=e??null;try{so.set(Zd?.storage?.get(lg,null)==="plan")}catch{}}o(pg,"restoreStartPl\
an");function ug(){let e=o(t=>{so.set(t),Ke(Zd,lg,t?"plan":"build"),cg?.(t)},"choose");return[te(so),e]}o(ug,"useStartPlan");var Qn=xe({idea:"",plan:!1,rev:0}),ai=xe(!1),mg="buildNewGame",ep=null,rk=o(e=>({idea:typeof e?.idea=="string"?e.idea:"",plan:e?.plan===!0,rev:Number.isFinite(e?.rev)?e.rev:0}),"clean");function ok(e){
Ke(ep,mg,e.idea||e.plan!==so.get()?{idea:e.idea,plan:e.plan}:null)}o(ok,"save");function fg(e){ep=e??null,pg(e),dg(t=>{Qn.get().idea||li({plan:t})});try{let t=ep?.storage?.get(mg,null);Qn.set({...rk(t&&
typeof t=="object"?t:{plan:so.get()}),rev:Qn.get().rev})}catch{}}o(fg,"restoreNewGameDraft");function li(e){let t=Qn.get(),n={...t,...e,rev:t.rev+1};Qn.set(n),ok(n)}o(li,"editNewGameDraft");function hg(e){
Qn.get().rev===e&&li({idea:"",plan:so.get()})}o(hg,"clearNewGameDraft");var sk=[{id:"build",title:"Build it",text:"Approve a short list before the project is created.",ends:"Ends with a game you can play"},{id:"plan",title:"Plan first",text:"Answer a few questions, then a\
pprove each part as it is made.",ends:"Ends with a game you can play"}];function gg({onStart:e,picker:t=null,updating:n=!1}){let r=te(Qn),s=r.idea,i=r.plan?"plan":"build",l=o(m=>li({idea:m}),"setIdea"),
c=o(m=>li({plan:m==="plan"}),"setMode"),d=te(ai),p=L(null);me(()=>{let m=p.current;m&&(m.style.height="auto",m.style.height=`${Math.min(Math.max(m.scrollHeight,66),220)}px`)},[s]);let u=o(async()=>{if(ai.
get()||!s.trim()||n)return;let{rev:m}=Qn.get();ai.set(!0);try{await e({idea:s,name:"",plan:i==="plan"})===!0&&hg(m)}finally{ai.set(!1)}},"start"),h=o(m=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowD\
own"].includes(m.key)){m.preventDefault();let g=i==="build"?"plan":"build";c(g),m.currentTarget.parentElement?.querySelector(`[data-mode="${g}"]`)?.focus?.()}},"onModeKey");return f("section",{className:"\
cs-b-new",children:[f("h1",{className:"cs-word cs-title",children:["What are we ",a("span",{className:"cs-accent",children:"making?"})]}),f("div",{className:"cs-b-comp",children:[a("textarea",{"aria-l\
abel":"Your game idea",disabled:d,onChange:o(m=>l(m.target.value),"onChange"),onKeyDown:o(m=>{m.key==="Enter"&&!m.shiftKey&&!m.nativeEvent?.isComposing&&(m.preventDefault(),u())},"onKeyDown"),placeholder:"\
A lighthouse keeper who has to keep the lamp lit through one stormy night…",ref:p,rows:3,value:s}),f("div",{className:"cs-b-comp-row",children:[t,a("span",{className:"cs-grow"}),a("button",{"aria-la\
bel":i==="plan"?"Start planning":"Start building",className:"cs-b-send",disabled:d||n||!s.trim(),onClick:o(()=>{u()},"onClick"),title:n?"hermretro is updating. You can start in a moment.":i==="plan"?"\
Start planning":"Start building",type:"button",children:[a(z,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:d?"Starting…":"Start"},"label")]})]})]}),a(ag,{},"providers"),a("d\
iv",{"aria-label":"How to start",className:"cs-b-opts",role:"radiogroup",children:sk.map(m=>f("button",{"aria-checked":i===m.id,className:i===m.id?"cs-b-opt on":"cs-b-opt","data-mode":m.id,onClick:o(()=>c(
m.id),"onClick"),onKeyDown:h,role:"radio",tabIndex:i===m.id?0:-1,type:"button",children:[a("i",{"aria-hidden":!0,className:"cs-b-opt-dot"}),f("span",{children:[a("b",{children:m.title}),a("span",{children:m.
text}),a("em",{children:m.ends})]})]},m.id))})]})}o(gg,"BuildNewGame");async function En(e){let t=await Be(nm,e);if(t&&t.ok===!1)throw Object.assign(new Error(t.error||"The backend refused."),{code:t.code});return t}o(En,"buildRpc");var ik=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],sl={height:176,width:264},bg=o(e=>["Notes on the art:",...Object.entries(e).map(([t,n])=>`- ${n.name} (${t}): ${n.text}`)].
join(`
`),"notesMessage");function ak({at:e,asset:t,text:n,onSave:r,onCancel:s}){let[i,l]=B(n);return f("form",{className:`cs-b-pm-note${e.up?" up":""}`,onSubmit:o(c=>{c.preventDefault(),r(i.trim())},"onSubm\
it"),style:{height:sl.height,left:e.x,top:e.y},children:[a("span",{className:"cs-b-pm-eyebrow",children:`Note on ${t.name}`}),a("textarea",{"aria-label":`Note on ${t.name}`,autoFocus:!0,onChange:o(c=>l(
c.target.value),"onChange"),onKeyDown:o(c=>{c.key==="Escape"&&s()},"onKeyDown"),rows:3,value:i}),f("div",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-\
pm-btn quiet",onClick:s,type:"button",children:"Cancel"}),a("button",{className:"cs-b-pm-btn go",type:"submit",children:n?"Save note":"Add note"})]})]})}o(ak,"NotePopover");function xg({game:e,notes:t,
onNotes:n}){let r=Fa(e?.id,e?.sourceDigest),[s,i]=B(null),[l,c]=B(null),d=ik.map(([g,b])=>[g,b,(r||[]).filter(y=>y.kind===g)]).filter(([,,g])=>g.length),p=d.find(([g])=>g===s)??d[0],u=o(g=>g.filter(b=>t[b.
path]).length,"noted"),h=o((g,b)=>{let y=g.currentTarget.closest(".cs-b-tx")?.getBoundingClientRect()??{bottom:window.innerHeight,right:window.innerWidth},x=g.clientY+sl.height>y.bottom;c({asset:b,at:{
up:x,x:Math.max(8,Math.min(g.clientX,y.right-sl.width-8)),y:x?g.clientY-sl.height:g.clientY}})},"openNote"),m=o(g=>{let{[l.asset.path]:b,...y}=t;n(g?{...y,[l.asset.path]:{name:l.asset.name,text:g}}:y),
c(null)},"save");return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:r?`Art · ${d.reduce((g,[,,b])=>g+b.length,0)} pieces`:"Art"}),d.length>1?a("div",{className:"\
cs-b-pm-tabs",role:"tablist",children:d.map(([g,b,y])=>f("button",{"aria-selected":g===p[0],className:g===p[0]?"on":"",onClick:o(()=>i(g),"onClick"),role:"tab",type:"button",children:[b,a("b",{className:u(
y)?"note":"",children:u(y)?`${y.length} · ${u(y)} noted`:y.length})]},g))}):null,p?a("div",{className:"cs-b-pm-assets",children:p[2].map(g=>f("div",{className:`cs-b-pm-asset${t[g.path]?" noted":""}${l?.
asset.path===g.path?" open":""}`,onClickCapture:o(b=>{b.stopPropagation(),h(b,g)},"onClickCapture"),children:[a(Xr,{asset:{path:g.path,version:`list:${g.modifiedAt}`},size:"lg"}),a("span",{children:g.
name})]},g.path))}):null,l?a(ak,{asset:l.asset,at:l.at,onCancel:o(()=>c(null),"onCancel"),onSave:m,text:t[l.asset.path]?.text??""},l.asset.path):null]})}o(xg,"ArtCard");var ts={firmware:"https://support.modretro.com/en_us/articles/chromatic-firmware-updater-ryhoYnzCx",quickstart:"https://support.modretro.com/en_us/chromatic-codex-edition-quickstart-guide-By1iOlcMg",releases:"\
https://github.com/ThePickle31/hermretro/releases"};function nn({ctx:e,href:t,children:n,variant:r="link"}){return f(F,{onClick:o(()=>{e.os.openExternal(t)},"onClick"),size:r==="link"?"inline":"sm",variant:r,
children:[n,a(z,{name:"link-external",size:12})]})}o(nn,"ExternalLink");function yg({command:e}){return f("div",{style:{...nd.row,gap:4},children:[a("code",{className:"font-mono",style:nd.code,children:e}),
a(So,{appearance:"icon",label:"Copy command",text:e})]})}o(yg,"CommandLine");async function Yt(e,t,n){if(!await e.os?.revealPath?.(t).catch(()=>!1)){let s=await e.os?.writeClipboard?.(t).catch(()=>!1);
I.notify({kind:"info",message:s?n:t})}}o(Yt,"revealOrCopy");function wg({ctx:e}){return f("footer",{className:"cs-foot",children:[f("div",{className:"cs-row",style:{gap:16},children:[a(nn,{ctx:e,href:ts.quickstart,children:"ModRetro Chromatic quickstart"})]}),
a("p",{className:"cs-faint",children:"For original, user-created ROMs only. Do not use it for piracy or commercial games. Developer Mode is at your own risk. hermretro is an independent plugin and is \
not made or endorsed by ModRetro."})]})}o(wg,"Footer");function il({title:e,children:t}){return f("div",{className:"cs-page-head",children:[a("div",{className:"cs-col",children:a("h2",{className:"cs-w\
ord cs-title",children:e})}),t?a("div",{className:"cs-row",children:t}):null]})}o(il,"PageHead");function ns({run:e,disabled:t,icon:n,title:r,variant:s="outline",children:i}){let[l,c]=B(!1);return a(wt,
{label:r??i,children:a("span",{style:{display:"inline-flex"},children:f(F,{disabled:t||l,onClick:o(async()=>{c(!0);try{await e()}finally{c(!1)}},"onClick"),size:"sm",variant:s,"aria-label":n&&typeof i==
"string"?i:void 0,children:[n?a(z,{name:l?"loading":n,size:14,spinning:l}):null,n?a("span",{className:"cs-lbl",children:i}):i]})})})}o(ns,"AsyncButton");function gt({children:e}){return a("p",{className:"cs-lede",children:e})}o(gt,"Lede");function vg({tone:e="",children:t}){return f("span",{className:`cs-chip ${e}`,children:[a("i",{}),t]})}o(vg,"Chip");
function kr({children:e,tone:t}){return a("p",{className:t==="warn"?"cs-small cs-warn":"cs-small",children:e})}o(kr,"Small");function Ag({rows:e}){return a("dl",{className:"cs-facts",children:e.flatMap(
([t,n])=>[a("dt",{children:t},`t-${t}`),a("dd",{children:n},`d-${t}`)])})}o(Ag,"Facts");function tp(e){return e?.web===void 0?e?.rom?.sha256??null:e.web?.sha256??null}o(tp,"playableSha");function lk(e){return e?.web?.buildId??tp(e)}o(lk,"playableIdentity");function rs(e,t){let n=t?.url&&
(t.buildId??t.romSha256),r=lk(e),s=t?.buildId&&!e?.web?.buildId&&(r===t.romSha256||e?.web?.builtAt<t.builtAt);return n&&r!==n&&!s?r:null}o(rs,"playableUpdate");function Sg(e,t){return t?.isError?he(t.
error).notLoaded?"This profile is running an older copy of the hermretro backend. Reload the plugin (Hermes Market › Plugins, switch it off and on) and press Refresh.":Fe(t.error,"run the player"):e?.
id===kt&&t?.data?.error?String(t.data.error):null}o(Sg,"playerFailure");function Sr({game:e,gameError:t,player:n,onRefresh:r,refreshing:s}){let i=t||Sg(e,n);return i?f("div",{className:"cs-rp-note",role:"\
alert",children:[f("div",{children:[a("b",{children:"The player could not start"}),a("span",{children:i})]}),f(F,{disabled:s,onClick:r,size:"sm",variant:"outline",children:[a(z,{name:"refresh",size:14}),
"Refresh"]})]}):null}o(Sr,"PlayerNotice");function kg({game:e}){return a("div",{className:"cs-rp-msg cs-rp-starting",children:a(De,{children:`Starting the player for ${e.title}…`})})}o(kg,"Starting");
var ck=8e3;function dk(e,t){let[n,r]=B(null);return D(()=>{if(r(null),!e||t)return;let s=setTimeout(()=>r(e),ck);return()=>clearTimeout(s)},[e,t]),t||e!==null&&n===e}o(dk,"useFrameShown");function Er({
game:e,gameError:t,player:n,visible:r,ready:s=!1,frameRef:i,stageRef:l,frameKey:c,onLoad:d,ctx:p,query:u="",over:h=null}){let m=dk(c??null,s),g=null;if(e){let b=n?.data;Sg(e,n)?g=a("div",{"aria-hidden":!0,
className:"cs-rp-void"}):b?.error?g=f("div",{className:"cs-rp-msg",children:[a("p",{className:"cs-eyebrow",children:"The player could not start"}),a(gt,{children:b.error}),Et(e)?null:a(ns,{icon:"comme\
nt-discussion",run:o(()=>gn(p,e,js(e)),"run"),variant:"default",children:"Build it in chat"})]}):b?.url?g=[m?null:a(kg,{game:e},"starting"),a(Bu,{onLoad:d,ref:i,sandbox:"allow-scripts allow-downloads",
src:u?`${b.url}?${u}`:b.url,title:`${e.title} in ModRetro's Chromatic player`},c)]:g=a(kg,{game:e})}else t||(g=a("div",{className:"cs-rp-msg",children:a(De,{quiet:!0,children:"Reading your games…"})}));
return f("div",{"aria-hidden":r?void 0:!0,className:r?"cs-rp-stage":"cs-rp-stage off","data-shown":m||void 0,ref:l,children:[g,h]})}o(Er,"PlayerStage");function os({where:e,onBring:t}){return a("div",
{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg cs-rp-away",children:[a("p",{className:"cs-eyebrow",children:e}),a(gt,{children:"The game runs in one place at a time. Bringing it here \
starts it again from the title screen."}),f(F,{onClick:t,size:"sm",variant:"default",children:[a(z,{name:"arrow-swap",size:14}),"Bring it here"]})]})})}o(os,"PlayerAway");function Eg({game:e,image:t,className:n="cs-screen"}){return t?.thumb?a("img",{alt:`${e.title} ${t.cover?"cover art":"title screen"}`,className:n,src:t.thumb}):a("span",{"aria-hidden":!0,className:`${n}\
 ph`,children:e?.title??""})}o(Eg,"Screen");function Kn(e,t=!1){return!!(e?.webExport&&tp(e)||t&&e?.rom)}o(Kn,"canPlayInBuild");function pk({game:e}){let[t,n]=pr(e);return a("span",{className:"cs-b-pc-img",ref:t,children:a(Eg,{className:"cs-b-p\
c-img",game:e,image:n})})}o(pk,"PlayScreen");function io({game:e,state:t,onPlay:n}){let r=t==="ready";return f("div",{className:`cs-b-pc ${t}`,children:[a("button",{"aria-label":r?`Play ${e?.title??"t\
he game"}`:void 0,className:"cs-b-pc-screen",disabled:!r,onClick:n,tabIndex:-1,type:"button",children:a(pk,{game:e})}),r?f("button",{className:"cs-b-pc-go",onClick:n,type:"button",children:[a(z,{name:"\
play",size:13}),"Play"]}):a("span",{className:"cs-b-pc-wait",children:"The playable copy is not ready yet"})]})}o(io,"PlayCard");var uk={done:"Done",now:"Building",next:"Next"};function mk(e){let n=(e?.items??[]).flatMap(r=>r.kind==="tools"?r.tools:[]).findLast(r=>r.state==="running");return n?at(n)[0]:e?.activity==="writing"?"\
Writing":"Thinking"}o(mk,"doing");function fk({ctx:e,game:t,hardwareOn:n,onPlay:r}){return f("div",{className:"cs-b-pm-card cs-b-pm-ready",children:[a(zo,{disabled:!0,game:t,label:t.title,title:t.title}),
f("div",{children:[a("h3",{children:`${t.title} is ready`}),a("span",{className:"cs-grow"}),f("div",{className:"cs-b-pm-row",children:[Kn(t)?a("button",{className:"cs-b-pm-btn go",onClick:r,type:"butt\
on",children:"Play"}):null,a(lr,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:n}})]})]})]})}o(fk,"Ready");function Kg({plan:e,chat:t,busy:n,ctx:r,game:s,hardwareOn:i,onPlay:l}){let c=e.tasks,
d=c.filter(p=>p.state==="done").length;return!n&&s&&c.length&&d===c.length?a(fk,{ctx:r,game:s,hardwareOn:i,onPlay:l}):f("div",{className:"cs-b-pm-card",children:[f("div",{className:"cs-b-pm-row",children:[
a("h3",{children:`Building ${s?.title??"the game"}`}),a("span",{className:"cs-grow"}),c.length?a("span",{className:"cs-b-pm-eyebrow",children:`${d} of ${c.length}`}):null]}),a("div",{className:"cs-b-p\
m-bar",children:a("i",{className:n?"on":"",style:{width:`${c.length?Math.max(6,Math.round(100*(d+.5)/c.length)):6}%`}})}),a("ul",{className:"cs-b-pm-jobs",children:c.map((p,u)=>f("li",{className:p.state,
children:[f("div",{children:[a("span",{children:p.name}),p.state==="now"&&n?a("small",{children:mk(t)}):null]}),p.state==="now"&&n?a("i",{className:"cs-b-pm-spin"}):p.state==="done"?a(z,{name:"check",
size:12}):null,a("em",{children:uk[p.state]})]},u))})]})}o(Kg,"BuildProgress");function hk(e){let t=new Map;for(let n of e)t.set(n.section,[...t.get(n.section)??[],n]);return[...t]}o(hk,"sections");function Cg({plan:e}){let t=to.map(n=>[n,e.approved.includes(n)?Fh(e,n):null]).filter(
([,n])=>n?.image);return f("aside",{"aria-label":"The plan",className:"cs-b-pm-sheet",children:[a("h3",{children:"The plan"}),...hk(e.sheet).map(([n,r])=>f("div",{className:"cs-b-pm-sec",children:[a("\
span",{className:"cs-b-pm-eyebrow",children:n}),...r.map((s,i)=>a("p",{className:s.by,children:s.text},i))]},n)),...t.map(([n,r])=>f("div",{className:"cs-b-pm-sec",children:[a("span",{className:"cs-b-\
pm-eyebrow",children:Sn[n]}),a("img",{alt:r.name,src:r.image}),a("p",{className:"user",children:r.name})]},n)),f("div",{className:"cs-b-pm-key",children:[a("span",{children:"From you"}),a("span",{children:`\
Decided by ${ae}`})]})]})}o(Cg,"PlanSheet");function Ng({plan:e,work:t,onWork:n}){let r=si.findIndex(([s])=>s===Gh(e));return f("div",{className:"cs-b-pm-head",children:[a("span",{className:"cs-b-pm-tag",children:"Planning"}),a("ol",{"aria-labe\
l":"Planning steps",className:"cs-b-pm-track",children:si.map(([s,i],l)=>f("li",{"aria-current":l===r?"step":void 0,className:l<r?"done":l===r?"now":"",children:[l<r?a(z,{name:"check",size:10}):a("i",
{}),i]},s))}),a("button",{"aria-pressed":t,className:"cs-b-pm-quiet",onClick:n,type:"button",children:t?"Hide work":"Show work"})]})}o(Ng,"PlanTrack");var gk=o((e,t)=>e.map((n,r)=>`${n}
${t[r]?.trim()||"You decide."}`).join(`

`),"answersMessage");function Bg({questions:e,onSend:t}){let[n,r]=B(0),[s,i]=B(()=>e.map(()=>"")),l=L(null),c=n===e.length-1;D(()=>{l.current?.focus()},[n]);let d=o(p=>{let u=s.map((h,m)=>m===n?p:h);i(
u),c?t(gk(e,u)):r(n+1)},"next");return f("form",{className:"cs-b-pm-form",onSubmit:o(p=>{p.preventDefault(),d(s[n])},"onSubmit"),children:[f("div",{className:"cs-b-pm-one",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:`Question ${n+1} of ${e.length}`}),a("label",{htmlFor:"cs-b-pm-answer",children:e[n]}),a("textarea",{id:"cs-b-pm-answer",onChange:o(p=>i(s.map((u,h)=>h===n?p.target.value:u)),
"onChange"),onKeyDown:o(p=>{p.key==="Enter"&&!p.shiftKey&&(p.preventDefault(),d(s[n]))},"onKeyDown"),placeholder:"Your answer…",ref:l,rows:3,value:s[n]})]}),f("div",{className:"cs-b-pm-foot",children:[
a("div",{"aria-hidden":!0,className:"cs-b-pm-dots",children:e.map((p,u)=>a("i",{className:u<n?"done":u===n?"now":""},u))}),a("span",{className:"cs-grow"}),n?a("button",{className:"cs-b-pm-btn quiet",onClick:o(
()=>r(n-1),"onClick"),type:"button",children:"Back"}):null,a("button",{className:"cs-b-pm-btn quiet",onClick:o(()=>d(""),"onClick"),type:"button",children:"Decide for me"}),a("button",{className:"cs-b\
-pm-btn go",type:"submit",children:c?"Send":"Next"})]})]})}o(Bg,"QuestionForm");function bk({stage:e,rest:t,onCancel:n,onSkip:r}){return a("div",{className:"cs-b-pm-veil",onClick:n,children:f("div",{"aria-label":"Skip the rest","aria-modal":!0,className:"cs-b-pm-pop",onClick:o(s=>s.
stopPropagation(),"onClick"),role:"dialog",children:[a("h3",{children:`Approve the ${Sn[e].toLowerCase()} and skip the rest?`}),a("ul",{children:t.map(s=>f("li",{children:[a("i",{}),Sn[s]]},s))}),f("d\
iv",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-pm-btn quiet",onClick:n,type:"button",children:"Cancel"}),a("button",{autoFocus:!0,className:"cs-b-pm\
-btn go",onClick:r,type:"button",children:"Skip the rest"})]})]})})}o(bk,"SkipDialog");function Rg({plan:e,ready:t,notes:n,onApprove:r,onNotes:s}){let[i,l]=B(!1),c=e.shown,d=e.all.slice(e.all.indexOf(
c)+1);return f("div",{className:"cs-b-pm-review",children:[a("b",{children:Sn[c]}),a("span",{className:"cs-grow"}),d.length?a("button",{className:"cs-b-pm-btn quiet",disabled:!t,onClick:o(()=>l(!0),"o\
nClick"),type:"button",children:"Skip the rest"}):null,n?a("button",{className:"cs-b-pm-btn go",onClick:s,type:"button",children:n===1?"Send 1 note":`Send ${n} notes`}):a("button",{className:"cs-b-pm-\
btn go",disabled:!t,onClick:o(()=>r(!1),"onClick"),type:"button",children:"Approve"}),i?a(bk,{onCancel:o(()=>l(!1),"onCancel"),onSkip:o(()=>{l(!1),r(!0)},"onSkip"),rest:d,stage:c}):null]})}o(Rg,"Revie\
wBar");var xk={"D-pad":["←","↑","↓","→"],Up:["↑","W"],Down:["↓","S"],Left:["←","A"],Right:["→","D"],A:["Z"],B:["X"],Start:["Enter"],Select:["P"]},Mg=o(e=>e.map(t=>a("kbd",{children:t},t)),"ke\
ys");function yk({controls:e}){return f("table",{className:"cs-b-pm-ctl",children:[a("thead",{children:f("tr",{children:[a("th",{}),a("th",{children:"Keyboard"}),a("th",{children:"Chromatic"})]})}),f(
"tbody",{children:[...e.map((t,n)=>f("tr",{children:[a("td",{children:t.action}),a("td",{children:Mg(xk[t.button]??[])}),a("td",{children:Mg([t.button])})]},n)),f("tr",{children:[a("td",{children:"Mou\
se"}),a("td",{className:"wide",colSpan:2,children:"Click the buttons on the emulator’s Chromatic"})]},"mouse")]})]})}o(yk,"Controls");var Tg=o((e,t)=>f("div",{className:"cs-b-pm-part",children:[a("s\
pan",{className:"cs-b-pm-eyebrow",children:e}),t]},e),"part");function Pg({brief:e}){return f("div",{className:"cs-b-pm-card cs-b-pm-brief",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Br\
ief"}),a("h3",{children:e.title}),a("p",{children:e.summary}),Tg("How it plays",a("ul",{children:e.plays.map((t,n)=>a("li",{children:t},n))})),e.controls.length?Tg("Controls",a(yk,{controls:e.controls})):
null,e.details.length?a("dl",{className:"cs-b-pm-rows",children:e.details.flatMap((t,n)=>[a("dt",{children:t.name},`n${n}`),a("dd",{children:t.text},`t${n}`)])}):null]})}o(Pg,"BriefCard");var wk="ABCDEFGHIJKL";function vk({stage:e,option:t}){return e==="cover"?a(Fn,{disabled:!0,image:{cover:t.image,thumb:t.image},label:t.name,title:t.name}):a("img",{alt:t.name,src:t.image})}o(vk,"Pictu\
re");function _g({stage:e,options:t,pick:n,onPick:r}){let s=!!r;return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:Sn[e]}),a("div",{className:`cs-b-pm-sh\
ots n${Math.min(t.length,3)}`,children:t.map((i,l)=>f(s?"button":"div",{"aria-pressed":s?n===l:void 0,className:`cs-b-pm-shot${s&&n===l?" pick":""}`,onClick:s?()=>r(l):void 0,type:s?"button":void 0,children:[
a(vk,{option:i,stage:e}),f("b",{children:[s?a("span",{className:"cs-b-pm-letter",children:wk[l]}):null,i.name]}),i.note?a("span",{children:i.note}):null]},l))})]})}o(_g,"OptionsCard");function np({tuning:e}){return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Tuning"}),a("dl",{className:"cs-b-pm-rows",children:e.flatMap((t,n)=>[a("dt",
{children:t.name},`n${n}`),a("dd",{children:t.value},`v${n}`)])})]})}o(np,"LevelCard");function Ig({plan:e,game:t,pick:n,onPick:r,notes:s,onNotes:i}){let l=e.shown,c=e.cards[l]??{};return l==="brief"?
c.title?a(Pg,{brief:c}):null:l==="art"?a(xg,{game:t,notes:s,onNotes:i}):l==="level"?c.tuning?.length?a(np,{tuning:c.tuning}):null:c.options?.length?a(_g,{onPick:to.includes(l)?r:null,options:c.options,
pick:n,stage:l}):null}o(Ig,"StageCard");function Dg({children:e}){let t=L(null);return D(()=>{t.current?.scrollIntoView?.({block:"end"})},[]),a("div",{className:"cs-b-pm-tail",ref:t,children:e})}o(Dg,
"PlanTail");function Ak(e,t,n){let r=to.includes(e.shown)?e.cards[e.shown]?.options?.[t]:null,s=`${Sn[e.shown].toLowerCase()}${r?` (${r.name})`:""}`;return n?`${Va}${s}. Skip the rest of the reviews and build the\
 game.`:`${Va}${s}.`}o(Ak,"approvalMessage");function kk(e,t,n){let[r,s]=B(null),i=e?JSON.stringify(e):null,l=o(()=>i?En({action:"plan",...JSON.parse(i)}).then(c=>s(c?.ok?{key:i,...c.plan}:null)).catch(
()=>{}):s(null),"load");return D(()=>{l()},[i,t,n]),[r?.key===i&&r.all?r:null,l]}o(kk,"usePlan");function Og({ctx:e,game:t,pending:n,chat:r,send:s,onPlay:i,playing:l,onLibraryChanged:c,hardwareOn:d}){
let p=t?t.stages?{game:t.id}:null:n?.stages?{stored:n.storedId}:null,u=!!r?.busy,[h,m]=kk(p,u,p&&u?r?.items?.length??0:0),[g,b]=B(!1),[y,x]=B(null),[k,w]=B({}),v=h?.shown??null;if(D(()=>{x(null),w({})},
[v]),D(()=>{p&&!u&&c()},[u]),!h)return null;let E=h,A=to.includes(v)?E.cards[v]?.options??[]:[],C=!!v&&!u,M=Object.keys(k).length,R=C&&v==="level"?E.cards.level?.tuning??[]:[],K=o(async _=>{let T=await En(
{action:"approve",...p,pick:y,rest:_,review:E.review,stage:v}).catch(()=>null);T?.ok?s(Ak(E,y,_)):I.notify({kind:"error",message:T?.error??"Could not approve it."}),m()},"approve"),S=null;return E.building?
S=a(Kg,{busy:u,chat:r,ctx:e,game:t,hardwareOn:d,onPlay:i,plan:E}):C&&!(l&&R.length)&&(S=a(Ig,{game:t,notes:k,onNotes:w,onPick:x,pick:y,plan:E})),{ask:E.questions.length&&!u?a(Bg,{onSend:o(_=>{s(_)},"o\
nSend"),questions:E.questions},E.questions.join(`
`)):null,placeholder:C?"Or say what to change…":null,review:C?a(Rg,{notes:M,onApprove:o(_=>{K(_)},"onApprove"),onNotes:o(()=>{s(bg(k)),w({})},"onNotes"),plan:E,ready:!A.length||y!=null}):null,sheet:a(
Cg,{plan:E}),track:a(Ng,{onWork:o(()=>b(!g),"onWork"),plan:E,work:g}),view:{aside:R.length?a(np,{tuning:R}):null,quiet:!g,tail:S?a(Dg,{children:S},E.building?"build":v):null}}}o(Og,"usePlanSession");var Gg=0,ci=Ut(!0),ss=Ut({key:null,actionsReady:!0,canUseBackend:o(()=>!0,"canUseBackend")}),Fg=xe(null),zg=xe(null),jg=o(e=>e.state.dataUpdateCount+e.state.errorUpdateCount,"settledCount");async function Sk(e,t,n,{
promise:r,expectedCount:s},{target:i,isCurrent:l}){if(r&&await r.catch(()=>{}),!l()||I.state.gateway.get()!=="open"||!t.isActive()||jg(t)!==s||t.state.fetchStatus!=="idle"||t.state.status==="pending"||
t.state.data?.url)return;let c={id:n},d=3e4;await e.fetchQuery({...t.options,staleTime:0,networkMode:"always",queryFn:o(()=>i.route?I.requestProfile(i.route,Dn,c,d):I.request(Dn,c,d),"queryFn")}).catch(
()=>{})}o(Sk,"recoverOpen");function Ug(e,t,n){let r=o(l=>l.getObserversCount()>0&&!l.state.data?.url&&(l.state.fetchStatus!=="idle"||l.state.status!=="pending"),"predicate"),s=e.getQueryCache().findAll(
{queryKey:[W,"player"],predicate:r});if(!s.length)return;let i=new WeakMap(s.map(l=>[l,{promise:l.promise,expectedCount:jg(l)+ +(l.state.fetchStatus!=="idle")}]));zg.set({target:t,isCurrent:n,attempts:i})}
o(Ug,"recoverPlayerOpens");function Lg(e,t){let n=t?.buildId&&e?.rom;return!!e&&!e.webExport&&!n}o(Lg,"unavailable");function is({scope:e,id:t,reload:n,enabled:r,game:s,queryFn:i,followBuild:l=!1,target:c=null,
canRequest:d=!0}){let u=Le(ci)&&d,h=Te(),m=te(zg);te(I.state.connectionId??Fg),te(I.state.profile??Fg);let g=Pe(),[b,y]=B(null),[x,k]=B(()=>({target:c,visit:g,id:t,reload:n,enabled:r,empty:Lg(s,null),
key:++Gg})),[w,v]=B(null),E=b?.key===x.key?b:null,A=Lg(s,E),C=l&&u?rs(s,E):null,R=x.visit!==g&&(!E||c===null&&x.visit.connectionId!==g.connectionId)||x.target!==c||x.id!==t||x.reload!==n||x.enabled!==
r||x.empty!==A||C&&C!==x.build,K=R&&r&&!!E&&w!==x.key,S=R&&!K?{target:c,visit:g,id:t,reload:n,enabled:r,empty:A,build:C,key:++Gg}:x;S!==x&&k(S),D(()=>{K&&pa(()=>v(x.key))},[K,x.key,c,t,n,C]);let _=ce(
()=>[W,"player",...e?[e]:[],S.id,S.reload,S.key],[e,S]),T=ve({queryKey:_,queryFn:i,enabled:r&&u,staleTime:1/0,refetchOnWindowFocus:!1,refetchOnReconnect:!1,retry:!1}),{url:N,buildId:P,romSha256:G,builtAt:O}=T.
data??{};return D(()=>{if(!r||!u||!m)return;let q=h.getQueryCache().find({queryKey:_,exact:!0}),$=m.attempts.get(q);$&&(m.attempts.delete(q),Sk(h,q,S.id,$,m))},[r,u,m,h,_,S.id]),D(()=>{r&&N&&y({key:S.
key,url:N,buildId:P,romSha256:G,builtAt:O})},[S.key,r,N,P,G,O]),{player:T,opened:`${S.target}:${S.id}:${S.reload}`}}o(is,"usePlayerQuery");var Ek={sprite:"Sprite",background:"Background tile",window:"Window tile",frame:"Whole screen"};function rp(e){return String(e??"").replace(/^game-/,"")||"frame"}o(rp,"targetKind");function al(e,t){let n=rp(
t),r=/group;\s*(\d+)\s*parts/i.exec(String(e??""));return n==="sprite"?r?`Sprite · ${r[1]} parts`:"Sprite part":Ek[n]??"Part of the screen"}o(al,"targetLabel");function $g(e){let t=/^(-?\d+),(-?\d+)\s+(\d+)x(\d+)px/.
exec(String(e?.Hardware??""));return t?{x:Number(t[1]),y:Number(t[2]),w:Number(t[3]),h:Number(t[4])}:null}o($g,"targetRect");async function as(e,t){if(!t)return{path:null,failure:"the frame could not be captured"};try{let n=await mt(sm,{id:e.id,png:t});return n?.path?{path:n.path,failure:null}:{path:null,failure:n?.error||"\
no path returned"}}catch(n){return{path:null,failure:Fe(n,"save screenshots")}}}o(as,"saveCapture");function Kk(e,t,n){let r=t.target??{},s=String(r.role??"").replace(/^game-/,""),i=[`In ${e.title}, I\
 marked ${r.name||"part of the screen"}${s?` (${s})`:""}.`];return t.note&&i.push(String(t.note)),r.metadata&&typeof r.metadata=="object"&&Object.keys(r.metadata).length&&i.push(`Details: ${JSON.stringify(
r.metadata).slice(0,800)}`),n&&i.push(`Screenshot: ${n}`),i.join(`
`)}o(Kk,"annotationText");async function ll(e,t,n,r=()=>!0){if(!t||Et(t)||!r())return;let{path:s,failure:i}=await as(t,typeof n.image=="string"?n.image:"");r()&&(await gn(e,t,Kk(t,n,s),r),i&&I.notify(
{kind:"warning",message:`The screenshot was not saved: ${i}`}))}o(ll,"annotateGame");async function cl(e,t,n,r=()=>!0){if(!t||Et(t)||!r())return;let s=await n();if(!r())return;let{path:i,failure:l}=await as(
t,s);if(!r())return;let c=[`Here is what ${t.title} shows right now.`,i?`Screenshot: ${i}`:null].filter(Boolean).join(`
`)+`
`;await gn(e,t,c,r),l&&I.notify({kind:"warning",message:`The screenshot was not saved: ${l}`})}o(cl,"askAboutGame");function Wg(e){let[t,n]=B({}),r=e.frame.annotating;return D(()=>{r||n({})},[r]),{active:r,marks:r?e.marks:[],notes:t,setNote:ye((s,i)=>n(l=>({...l,[s]:i})),[]),start:o(()=>e.send(tt.ANNOTATE,{on:!0}),
"start"),cancel:o(()=>e.send(tt.ANNOTATE,{on:!1}),"cancel"),setColor:o((s,i,l)=>e.send(tt.MARK_COLOR,{id:s,index:i,value:l}),"setColor"),remove:o(s=>e.send(tt.MARK_REMOVE,{id:s}),"remove")}}o(Wg,"useA\
nnotate");function qg(e){let t=$g(e);return t?`at ${t.x}, ${t.y} · ${t.w} × ${t.h}`:""}o(qg,"markPosition");function Ck(e,t,n){let r=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return[`Marked ${e.
n}: ${e.name} (${rp(e.role)})${t?` on the frame ${t}`:""}${n?`, build #${n}`:""}.`,e.metadata?.Hardware?`Hardware: ${e.metadata.Hardware}.`:null,e.metadata?.Build?`${e.metadata.Build}.`:null,r?`The us\
er previewed new colours for it: ${e.original.join(" ")} → ${e.colors.join(" ")}.`:null].filter(Boolean).join(" ")}o(Ck,"markDetail");async function Hg({bridge:e,game:t,stored:n,build:r,notes:s,canUseBackend:i,
sameFrame:l,defer:c}){if(!i())return;let d=await e.takeMarks();if(!l())return;if(!d){I.notify({kind:"warning",message:"The game did not hand over the marks in time. Mark them again, then Add to messag\
e."});return}if(!d.marks.length)return;let p=null,u=o(async()=>{if(l()&&(i()&&(p??=await as(t,d.image)),!!l())){if(!i()){c(u);return}Nk({stored:n,build:r,notes:s,taken:d,capture:p})}},"submit");await u()}
o(Hg,"sendMarks");function Nk({stored:e,build:t,notes:n,taken:r,capture:s}){let{path:i,failure:l}=s,c=i||String(Date.now()),d=r.marks.map(u=>({key:`mark:${c}:${u.n}`,path:i??"",name:`${u.n} · ${al(u.
name,u.role)}`,image:u.image,detail:Ck(u,i,t)})),p=r.marks.map(u=>`${u.n}. ${(n[u.id]??"").trim()}`).join(`
`);La(e,d,p),l&&I.notify({kind:"warning",message:`The frame was not saved: ${l}`})}o(Nk,"attachMarks");var Yg="[role^=menuitem]";function op({label:e,icon:t,text:n=null,items:r,onPick:s,disabled:i=!1}){let[l,c]=B(!1),d=L(null),p=L(null),u=o((h=!0)=>{c(!1),h&&p.current?.focus()},"close");return D(()=>{if(!l)
return;let h=o(g=>{d.current?.contains(g.target)||c(!1)},"away"),m=o(g=>{g.key==="Escape"&&(g.stopPropagation(),u())},"escape");return d.current?.querySelector(Yg)?.focus(),window.addEventListener("po\
interdown",h,!0),window.addEventListener("keydown",m,!0),()=>{window.removeEventListener("pointerdown",h,!0),window.removeEventListener("keydown",m,!0)}},[l]),f("span",{className:"cs-ip-menu",ref:d,children:[
f("button",{"aria-expanded":l,"aria-haspopup":"menu","aria-label":e,className:"cs-ip-btn",disabled:i,onClick:o(()=>c(!l),"onClick"),ref:p,title:e,type:"button",children:[a(z,{name:t,size:14}),n?a("spa\
n",{className:"cs-ip-lbl",children:n}):null]}),l?a("div",{className:"cs-ip-pop",onKeyDown:o(h=>h.key==="Tab"?u(!1):wr(h,h.currentTarget,Yg),"onKeyDown"),role:"menu",children:r.map(h=>f("button",{"aria\
-checked":h.checked??void 0,className:"cs-ip-pop-row",disabled:h.disabled,onClick:o(()=>{u(),s(h.id)},"onClick"),role:h.checked===void 0?"menuitem":"menuitemradio",type:"button",children:[h.swatch?a("\
i",{className:"cs-ip-swatch",style:{background:h.swatch}}):h.icon?a(z,{name:h.icon,size:13}):null,a("span",{children:h.label}),h.checked?a(z,{name:"check",size:12}):null]},h.id))}):null]})}o(op,"BarMe\
nu");var Kr=Object.freeze(["fit",2,3,4]),dl=o(e=>e==="fit"?"Fit":`${e}×`,"scaleLabel"),Bk=o(e=>({width:od*e,height:rf*e}),"screenAt"),Rk=o(e=>{let t=od*e/sf;return{width:t,height:t/of}},"deviceAt");function Mk(e,t){
let n=1;for(;n<12;){let r=e(n+1);if(r.width>t.width||r.height>t.height)break;n+=1}return n}o(Mk,"largestStep");function Qg(e,t,n){let r=e==="device"?Rk:Bk,s=Mk(r,n),i=t==="fit"||e==="device"?s:Math.min(
Number(t)||s,s);return{...r(i),step:i,fits:Kr.filter(l=>l==="fit"||l<=s)}}o(Qg,"playerSize");function ft({icon:e,label:t,text:n=null,onClick:r,pressed:s,disabled:i=!1,primary:l=!1,local:c=!1}){return f("button",{"aria-label":t,"aria-pressed":s,"data-player-local":c||void 0,className:`cs-ip-bt\
n${l?" primary":""}`,disabled:i,onClick:r,title:t,type:"button",children:[a(z,{name:e,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]})}o(ft,"BarButton");function Tk({scale:e,fits:t,onScale:n}){
return a("span",{"aria-label":"Size",className:"cs-ip-seg",onKeyDown:o(s=>{let i=wr(s,s.currentTarget,"[role=radio]");i&&n(Kr[Number(i.dataset.index)])},"pick"),role:"radiogroup",children:Kr.map((s,i)=>a(
"button",{"aria-checked":s===e,"data-index":i,disabled:!t.includes(s),onClick:o(()=>n(s),"onClick"),role:"radio",tabIndex:s===e?0:-1,title:s==="fit"?"As big as fits, in whole steps":`${s} times the Ga\
me Boy screen`,type:"button",children:dl(s)},String(s)))})}o(Tk,"ScalePicker");function Vg({title:e,hint:t,prefs:n,setPrefs:r,skins:s,finish:i,fits:l,frame:c,ready:d,panelToggle:p,onAnnotate:u,onShot:h,
onMore:m,onFull:g,onClose:b}){let y=s.find(x=>x.id===i);return f("div",{className:"cs-ip-bar",children:[a("span",{className:d&&!c.paused?"cs-b-live on":"cs-b-live"}),a("b",{className:"cs-ip-title",children:`\
Playing ${e}`}),a("span",{className:"cs-faint cs-ip-hint",children:t}),a("span",{className:"cs-grow"}),n.view==="device"?y?a(op,{icon:"symbol-color",items:s.map(x=>({id:x.id,label:x.name,swatch:x.swatch,
checked:x.id===y.id})),label:"Chromatic finish",onPick:o(x=>r({finish:x}),"onPick"),text:y.name}):null:a(Tk,{fits:l,onScale:o(x=>r({scale:x}),"onScale"),scale:n.scale}),a(ft,{icon:"device-mobile",label:"\
Show the Chromatic around the game",onClick:o(()=>r({view:n.view==="device"?"screen":"device"}),"onClick"),pressed:n.view==="device",text:"Chromatic"}),p,a("span",{className:"cs-ip-sep"}),a(ft,{disabled:!d,
icon:"inspect",label:`Annotate: point at things in the game for ${ae}`,onClick:u,text:"Annotate"}),a(ft,{disabled:!d,icon:c.muted?"mute":"unmute",label:c.muted?"Turn the sound on":"Mute",local:!0,onClick:o(
()=>c.press("sound"),"onClick")}),a(ft,{disabled:!d,icon:c.paused?"play":"debug-pause",label:c.paused?"Resume":"Pause",local:!0,onClick:o(()=>c.press("play"),"onClick")}),a(ft,{disabled:!d,icon:"devic\
e-camera",label:"Screenshot into the game's captures",onClick:h}),a(op,{disabled:!d,icon:"ellipsis",items:[{id:"restart",icon:"debug-restart",label:"Restart the game"},{id:"record",icon:c.recording?"d\
ebug-stop":"record",label:c.recording?"Stop recording":"Record a video"}],label:"More",onPick:m}),a(ft,{disabled:!d,icon:"screen-full",label:"Full screen",local:!0,onClick:g}),a(ft,{icon:"close",label:"\
Close the game",local:!0,onClick:b})]})}o(Vg,"ControlBar");function Jg({title:e,count:t,busy:n,onCancel:r,onDone:s}){return f("div",{className:"cs-ip-bar annotating",children:[a("span",{className:"cs-ip-ann-ic",children:a(z,{name:"inspect",size:14})}),a("b",{
className:"cs-ip-title",children:`Annotating ${e}`}),a("span",{className:t?"cs-ip-hint marked":"cs-faint cs-ip-hint",children:t?`${t} marked`:"click a sprite or tile · Esc to finish"}),a("span",{className:"\
cs-grow"}),a(ft,{icon:"close",label:"Cancel and let the game run",local:!0,onClick:r,text:"Cancel"}),a(ft,{disabled:!t||n,icon:"arrow-right",label:"Add the marks to your message",onClick:s,primary:!0,
text:"Add to message"})]})}o(Jg,"AnnotateBar");function Pk({mark:e,onColor:t}){let n=L(null),r=o((i,l)=>{let c=n.current===null;n.current={index:i,value:l},c&&requestAnimationFrame(()=>{let{index:d,value:p}=n.
current;n.current=null,t(e.id,d,p)})},"preview"),s=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return f("div",{className:"cs-ip-colors",children:[...(e.colors??[]).map((i,l)=>f("label",{className:i!==
e.original?.[l]?"cs-ip-swatch-in changed":"cs-ip-swatch-in",title:`Colour ${l+1}: ${i}`,children:[a("i",{style:{background:i}}),a("input",{"aria-label":`Colour ${l+1}`,onChange:o(c=>r(l,c.target.value),
"onChange"),type:"color",value:i})]},l)),s?a("button",{className:"cs-b-link",onClick:o(()=>e.colors.forEach((i,l)=>i!==e.original[l]&&t(e.id,l,null)),"onClick"),type:"button",children:"Reset"}):null]})}
o(Pk,"Colors");function _k({mark:e,note:t,onNote:n,onColor:r,onRemove:s,onCancel:i}){return f("li",{className:"cs-ip-mark",children:[f("div",{className:"cs-ip-mark-head",children:[a("span",{className:"\
cs-ip-n",children:e.n}),e.image?a("img",{alt:"",className:"cs-ip-crop",src:e.image}):null,f("div",{className:"cs-ip-mark-name",children:[a("b",{children:al(e.name,e.role)}),a("span",{className:"cs-fai\
nt",children:qg(e.metadata)})]}),a("button",{"aria-label":`Remove mark ${e.n}`,className:"cs-b-x",onClick:o(()=>s(e.id),"onClick"),type:"button",children:a(z,{name:"close",size:12})})]}),e.colors?.length?
a(Pk,{mark:e,onColor:r}):null,a("textarea",{"aria-label":`What should change about mark ${e.n}`,className:"cs-ip-mark-note",onChange:o(l=>n(e.id,l.target.value),"onChange"),onKeyDown:o(l=>{l.stopPropagation(),
l.key==="Escape"&&!l.nativeEvent.isComposing&&i()},"onKeyDown"),placeholder:"What should change here?",rows:2,value:t??""})]})}o(_k,"MarkCard");function Xg({layout:e,annotate:t}){return f("aside",{"ar\
ia-label":"Marked in the game",className:e==="side"?"cs-ip-panel":"cs-ip-panel tabs",children:[a("div",{className:"cs-ip-sh",children:a("span",{children:t.marks.length?`Marked ${t.marks.length}`:"Anno\
tate"})}),t.marks.length?a("ol",{className:"cs-ip-marks",children:t.marks.map(n=>a(_k,{mark:n,note:t.notes[n.id],onColor:t.setColor,onNote:t.setNote,onRemove:t.remove,onCancel:t.cancel},n.id))}):a("p",
{className:"cs-ip-note",children:`The game is frozen. Click a sprite or a tile to mark it; each one gets a number and a note for ${ae}. Change its colours here to try them on the frozen frame.`})]})}o(
Xg,"AnnotatePanel");var Ik=[["← ↑ ↓ →","move"],["Z","A"],["X","B"],["Enter","Start"],["P","Select"]];function ul({className:e="cs-ip-keys"}){return a("div",{className:e,children:Ik.map(([t,n])=>f("span",{children:[
a("kbd",{children:t}),` ${n}`]},n))})}o(ul,"KeyHints");var Dk={untested:`${ae} didn’t test this`,review:"Needs your review",failed:`Failed in ${ae}’s test`,reported:`Reported · ${ae} is on it`};function Ok({
item:e,build:t,asking:n,onToggle:r,onWorked:s,onWrong:i}){let l=e.state==="fixed"?`Fixed in #${t} · check it again`:Dk[e.state];return f("li",{className:"cs-ip-check","data-state":e.state,children:[f(
"label",{children:[a("input",{checked:e.state==="done",disabled:e.state==="reported",onChange:o(c=>r(e,c.target.checked),"onChange"),type:"checkbox"}),f("span",{children:[a("span",{className:"cs-ip-ch\
eck-text",children:e.text}),l?a("em",{children:l}):null]})]}),n?f("div",{className:"cs-ip-ask",role:"group","aria-label":`What happened with ${e.text}`,children:[a("span",{children:"What happened?"}),
f("div",{className:"cs-row",children:[a(ft,{icon:"check",label:"It worked",onClick:o(()=>s(e),"onClick"),text:"It worked"}),a(ft,{icon:"comment-discussion",label:`Something's wrong: tell ${ae}`,onClick:o(
()=>i(e),"onClick"),primary:!0,text:"Something’s wrong"})]})]}):null]})}o(Ok,"CheckItem");var Gk=new Set(["untested","review","failed","fixed"]);function Fk({playtest:e,build:t,onWrong:n}){let[r,s]=B(
null),i=o((l,c)=>{c&&Gk.has(l.state)?s(r===l.key?null:l.key):e.tick(l.key,c)},"toggle");return a("ul",{className:"cs-ip-checks",children:e.items.map(l=>a(Ok,{asking:r===l.key,build:t,item:l,onToggle:i,
onWorked:o(c=>{s(null),e.tick(c.key,!0)},"onWorked"),onWrong:o(c=>{s(null),n(c)},"onWrong")},l.key))})}o(Fk,"Checklist");function Lk({ready:e,onAsk:t,onAnnotate:n,onShot:r}){return f("div",{className:"\
cs-row cs-ip-moment",children:[a(ft,{disabled:!e,icon:"comment-discussion",label:`Ask ${ae} about what the game shows now`,onClick:t,primary:!0,text:`Ask ${ae}`}),a(ft,{disabled:!e,icon:"inspect",label:"\
Annotate",onClick:n,text:"Annotate"}),a(ft,{disabled:!e,icon:"device-camera",label:"Screenshot",onClick:r})]})}o(Lk,"Moment");var pl=o(({children:e,extra:t=null})=>f("div",{className:"cs-ip-sh",children:[
a("span",{children:e}),t]}),"Heading");function Zg({layout:e,note:t,playtest:n,build:r,ready:s,onWrong:i,onAsk:l,onAnnotate:c,onShot:d}){let[p,u]=B(n.items.length?"try":t?"note":"controls"),h=Eo(),{done:m,
total:g}=n.counts,b={note:t?f("div",{className:"cs-ip-sec",children:[e==="side"?a(pl,{children:`${ae}’s note`}):null,a("p",{className:"cs-ip-note",children:t})]}):null,try:g?f("div",{className:"cs-i\
p-sec",children:[e==="side"?a(pl,{extra:a("b",{className:"cs-ip-count",children:`${m}/${g}`}),children:"Try this"}):null,a(Fk,{build:r,onWrong:i,playtest:n})]}):null,controls:f("div",{className:"cs-ip\
-sec",children:[e==="side"?a(pl,{children:"Controls"}):null,a(ul,{className:"cs-ip-keys stacked"})]})},y=f("div",{className:"cs-ip-sec",children:[e==="side"?a(pl,{children:"This moment"}):null,a(Lk,{onAnnotate:c,
onAsk:l,onShot:d,ready:s})]});if(e==="side")return f("aside",{"aria-label":"Play-test",className:"cs-ip-panel",children:[b.note,b.try,b.controls,y]});let x=[["try",g?`Try this · ${m}/${g}`:null],["no\
te",t?"Note":null],["controls","Controls"]].filter(([,w])=>w),k=b[p]?p:x[0][0];return f("div",{"aria-label":"Play-test",className:"cs-ip-panel tabs",children:[a("div",{"aria-label":"Play-test",className:"\
cs-ip-tabs",onKeyDown:o(w=>{let v=wr(w,w.currentTarget,"[role=tab]");v&&u(v.dataset.tab)},"onKeyDown"),role:"tablist",children:x.map(([w,v])=>a("button",{"aria-controls":`${h}-panel`,"aria-selected":w===
k,"data-tab":w,id:`${h}-${w}`,onClick:o(()=>u(w),"onClick"),role:"tab",tabIndex:w===k?0:-1,type:"button",children:v},w))}),a("div",{"aria-labelledby":`${h}-${k}`,id:`${h}-panel`,role:"tabpanel",children:b[k]}),
y]})}o(Zg,"PlaytestPanel");function eb({counts:e,onOpen:t}){let n=e.complete;return f("button",{"aria-label":"Open the play-test panel",className:"cs-ip-fold",onClick:t,type:"button",children:[a(z,{name:"\
checklist",size:14}),e.total?a("span",{className:n?"cs-ip-pill ok":"cs-ip-pill",children:n?"✓":String(e.left)}):null,a("span",{className:"cs-ip-vt",children:n?"All checked":e.total?`Play-test · ${e.
left} left`:"Play-test"})]})}o(eb,"FoldedPanel");var rb="inlinePlayer",tb={view:"screen",scale:"fit",finish:"",panel:!0},sp=xe(null);function ob(e){let t={...tb,...e&&typeof e=="object"?e:{}};return{view:t.view==="device"?"device":"screen",scale:Kr.
includes(t.scale)?t.scale:"fit",finish:/^[a-z0-9-]{1,40}$/.test(String(t.finish))?t.finish:tb.finish,panel:t.panel!==!1}}o(ob,"clean");var nb=o(e=>sp.get()??ob(e.storage.get(rb,null)),"current");function ml(e){
let t=te(sp)??nb(e),n=ye(r=>{let s=ob({...nb(e),...r});e.storage.set(rb,s),sp.set(s)},[]);return[t,n]}o(ml,"usePlayerPrefs");async function sb({game:e,stored:t,image:n,text:r,canUseBackend:s}){if(!t||!s())return;let{path:i,failure:l}=await as(e,n);s()&&(i?La(t,[{key:i,path:i,name:"this frame"}],r):($o(t,r),I.notify({kind:"w\
arning",message:`The screenshot was not saved: ${l}`})))}o(sb,"attachFrame");async function ib({bridge:e,game:t,stored:n,playtest:r,item:s,canUseBackend:i}){i()&&(r.report(s.key,s.text),await sb({game:t,
stored:n,canUseBackend:i,image:await e.snap(),text:`When I tried “${s.text}”, `}))}o(ib,"reportCheck");async function ab({bridge:e,game:t,stored:n,canUseBackend:r}){r()&&await sb({game:t,stored:n,
canUseBackend:r,image:await e.snap(),text:`About what ${t.title} shows here: `})}o(ab,"askAboutMoment");var zk=12,lb=o(e=>String(e).trim().toLowerCase(),"keyOf"),jk={passed:"todo",failed:"failed","not run":"untested",blocked:"untested","needs review":"review"},cb={failed:0,untested:1,review:1,todo:2};function Uk(e){
let t=o((s,i)=>(s??[]).map(l=>({key:lb(l),text:l,state:i})),"lines"),n=(e?.checks??[]).map(s=>({key:`#${lb(s.id)}`,text:Ys(s),state:jk[s.result]??"untested"})),r=new Set;return[...t(e?.untested,"untes\
ted"),...t(e?.tested,"todo"),...n].filter(s=>s.key&&!r.has(s.key)&&r.add(s.key)).sort((s,i)=>cb[s.state]-cb[i.state])}o(Uk,"reportChecks");var ip=o(()=>({ticks:{},reported:{}}),"emptyBuild");function db(e,t,n={}){
let r=n[t]??ip(),s=[],i=new Set;for(let[l,c]of Object.entries(n))if(!(Number(l)>=t))for(let[d,p]of Object.entries(c.reported??{}))!Object.entries(n).some(([h,m])=>Number(h)>=Number(l)&&Number(h)<t&&m.
ticks?.[d])&&!i.has(d)&&(i.add(d),s.push({key:d,text:p,state:r.ticks[d]?"done":"fixed",from:Number(l)}));for(let l of Uk(e)){if(i.has(l.key))continue;i.add(l.key);let c=r.ticks[l.key]?"done":r.reported[l.
key]?"reported":l.state;s.push({key:l.key,text:l.text,state:c})}return s}o(db,"checklist");function pb(e,t,n,r){let s=e[t]??ip(),i={...s.ticks};return r?i[n]=!0:delete i[n],mb({...e,[t]:{...s,ticks:i}})}
o(pb,"withTick");function ub(e,t,n,r){let s=e[t]??ip(),i={...s.ticks};return delete i[n],mb({...e,[t]:{ticks:i,reported:{...s.reported,[n]:r}}})}o(ub,"withReport");function mb(e){let t=Object.keys(e).
map(Number).sort((n,r)=>r-n);return Object.fromEntries(t.slice(0,zk).map(n=>[n,e[n]]))}o(mb,"trim");function fb(e){let t=e.filter(r=>r.state==="done").length,n=e.filter(r=>r.state!=="done"&&r.state!==
"reported").length;return{done:t,total:e.length,left:n,complete:e.length>0&&t===e.length}}o(fb,"progress");var gb="playtest",$k=40,hb=o(e=>{let t=e.storage.get(gb,null);return t&&typeof t=="object"?t:{}},"readAll");function bb(e,t,n,r){let[s,i]=B(()=>hb(e)[t]??{}),l=ye(d=>{let p=hb(e),u=d(p[t]??{}),h=Object.
entries(p).filter(([m])=>m!==t);e.storage.set(gb,Object.fromEntries([...h.slice(-($k-1)),[t,u]])),i(u)},[t]),c=ce(()=>n?db(r,n,s):[],[r,n,s]);return{items:c,counts:fb(c),tick:ye((d,p)=>l(u=>pb(u,n,d,p)),
[l,n]),report:ye((d,p)=>l(u=>ub(u,n,d,p)),[l,n])}}o(bb,"usePlaytest");var Wk=300,qk=220,Hk=34,Yk=16,Qk=760,Vk=.74;function Jk(e){let[t,n]=B({width:0,height:typeof window>"u"?800:window.innerHeight});return me(()=>{let r=e.current;if(!r)return;let s=o(()=>n({width:r.clientWidth,
height:window.innerHeight}),"measure"),i=_t(s,r);return window.addEventListener("resize",s),s(),()=>{i?.(),window.removeEventListener("resize",s)}},[]),t}o(Jk,"useRoom");function Xk(e){let[t,n]=B(!1);
return D(()=>{let r=o(()=>n(!!e.current&&document.fullscreenElement===e.current),"change");return document.addEventListener("fullscreenchange",r),()=>document.removeEventListener("fullscreenchange",r)},
[]),t}o(Xk,"useFullScreen");function ls({ctx:e,game:t,stored:n,note:r,report:s,build:i,onClose:l,onFrame:c}){let d=`build:${t.id}`,p=te(Ot),u=p===d,h=Le(sa);D(()=>{(p===null||p==="page")&&Gt(d)},[p,d]),
D(()=>()=>bn(d),[d]);let[m,g]=B(0),[b,y]=ml(e),x=h(),k=Le(ci)&&x,{key:w,canUseBackend:v}=Le(ss),{player:E,opened:A}=is({scope:"build",id:t.id,reload:m,game:t,queryFn:ia(t.id,h),enabled:u,canRequest:x,
followBuild:!0,target:w}),C=L(null),M=L(null),R=ye(de=>{M.current=de,c(de)},[c]),K=L(null),S=`${A}:${E.data?.buildId??E.data?.romSha256}`,_=u&&E.data?.url?`${S}:${E.data.url}`:null,T=L([]);D(()=>{let de=T.
current.filter(ie=>ie.frame===M.current);if(T.current=k?[]:de,k)for(let ie of de)ie.submit()},[_,k]);let N=ar({ctx:e,frameKey:_,frameRef:M,scopeRef:C,visible:u}),P=Wg(N),G=bb(e,t.id,i?.n??null,s),{aside:O}=Le(
vr),[q,$]=B(()=>!O&&(G.counts.left>0||b.panel&&!G.counts.complete)),[J,H]=B(!1),ee=Jk(C),V=Xk(K),Q=P.active||q,oe=!!O&&!Q,le=!oe&&ee.width>0&&ee.width<Qk,re=G.counts.complete,Re=L(b.panel);D(()=>{Re.current!==
b.panel&&(Re.current=b.panel,$(b.panel))},[b.panel]),D(()=>{re&&$(!1)},[re]),D(()=>{if(!P.active)return;let de=o(ie=>{ie.key==="Escape"&&!ie.target?.closest?.("textarea, input")&&P.cancel()},"escape");
return window.addEventListener("keydown",de),()=>window.removeEventListener("keydown",de)},[P.active]);let j=E.data?.skins??[],U=L(null),X=o(de=>j.some(ie=>ie.id===de),"has"),se=U.current?.frame===_?U.
current.id:null,ge=X(b.finish)?b.finish:se??E.data?.skin??"";X(ge)&&(U.current={frame:_,id:ge});let be=ce(()=>`view=${b.view}&color=${ge}`,[_]),We=!!E.data?.url&&N.frame.ready,Ae=o(()=>{N.send(tt.VIEW,
{view:b.view}),N.send(tt.FINISH,{id:ge})},"sync");D(()=>{We&&Ae()},[We,b.view,ge]);let Ie=oe?qk:le?0:Q?Wk:Hk,Je=V?{width:screen.width,height:screen.height}:{width:Math.max(160,ee.width-Ie-2*Yk),height:Math.
max(144,Math.round(ee.height*Vk))},qe=Qg(b.view,b.scale,Je);D(()=>{oe&&C.current?.scrollIntoView?.({block:"end"})},[oe,qe.height]);let je=o(()=>{$(!q),y({panel:!q})},"togglePanel"),lt={onAsk:o(()=>{ab(
{bridge:N,game:t,stored:n,canUseBackend:v})},"onAsk"),onAnnotate:P.start,onShot:o(()=>N.press("screenshot"),"onShot")},et=o(async()=>{let de=M.current;if(de){H(!0);try{await Hg({bridge:N,build:i?.n??null,
game:t,notes:P.notes,stored:n,canUseBackend:v,sameFrame:o(()=>M.current===de,"sameFrame"),defer:o(ie=>T.current.push({frame:de,submit:ie}),"defer")})}finally{H(!1)}}},"done"),At=P.active?a(Xg,{annotate:P,
layout:le?"tabs":"side"}):q?a(Zg,{...lt,build:i?.n??null,layout:le?"tabs":"side",note:r,onWrong:o(de=>{ib({bridge:N,game:t,item:de,playtest:G,stored:n,canUseBackend:v})},"onWrong"),playtest:G,ready:We}):
oe?f("div",{className:"cs-ip-aside",children:[a(ul,{}),O]}):le?null:a(eb,{counts:G.counts,onOpen:je}),ne=P.active?a(Jg,{busy:J,count:P.marks.length,onCancel:P.cancel,onDone:o(()=>{et()},"onDone"),title:t.
title}):a(Vg,{...lt,fits:qe.fits,finish:ge,frame:N.frame,hint:N.focused?"keys go to the game":"click the game to play",onClose:l,onFull:o(()=>{K.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFul\
l"),onMore:o(de=>de==="restart"?N.press("restart"):N.press("record-video"),"onMore"),panelToggle:a(ft,{icon:"checklist",label:"Play-test panel",onClick:je,pressed:q,text:"Play-test"}),prefs:b,ready:We,
setPrefs:y,skins:j,title:t.title}),we=u?f("div",{className:"cs-ip-stage",children:[a(Sr,{game:t,onRefresh:o(()=>g(de=>de+1),"onRefresh"),player:E,refreshing:E.isFetching}),a("div",{className:"cs-ip-sc\
reen","data-view":b.view,ref:K,children:a("div",{className:"cs-ip-fit",style:{width:`${qe.width}px`,height:`${qe.height}px`},children:a(Er,{ctx:e,frameKey:S,frameRef:R,game:t,player:E,query:be,ready:We,
visible:!0})})})]}):a(os,{onBring:o(()=>Gt(d),"onBring"),where:"Playing beside the chat"});return f("div",{"aria-label":`Play ${t.title}`,className:le?"cs-ip narrow":"cs-ip",ref:C,children:[ne,f("div",
{className:"cs-ip-body",children:[we,le?null:At]}),le?At:null,Q||oe?null:a(ul,{})]})}o(ls,"InlinePlayer");var Zk=new Set(["project_create","project_create_blank","project_select"]);function xb(e,t){if(e?.projectRoot)return e.projectRoot;for(let n of t)for(let r of n.kind==="tools"?n.tools:[])if(Zk.has(it(
r.name))&&r.info?.projectRoot)return r.info.projectRoot;return null}o(xb,"rootOf");var fl=/\s*\((recommended|suggested)\)\s*$/i;function eS({stored:e,item:t}){let n=t.payload??{},r=Array.isArray(n.questions)&&n.questions.length?n.questions:[{qid:"q0",question:n.question??"",choices:n.
choices??[]}],[s,i]=B({}),[l,c]=B({}),[d,p]=B(!1),u=r.every(b=>s[b.qid]),h=o((b,y)=>i(x=>({...x,[b]:y})),"pick"),m=L(null);D(()=>{let b=o(y=>{let x=y.target;if(y.metaKey||y.ctrlKey||y.altKey||x&&/^(INPUT|TEXTAREA|SELECT)$/.
test(x.tagName??"")||x?.isContentEditable)return;let k=Number(y.key),w=r.find(E=>!s[E.qid])??r[r.length-1],v=Array.isArray(w?.choices)?w.choices:[];k>=1&&k<=v.length&&(y.preventDefault(),h(w.qid,v[k-1]))},
"onKey");return window.addEventListener("keydown",b),()=>window.removeEventListener("keydown",b)},[s]);let g=o(async()=>{p(!0);try{await Od(e,t,s)}finally{p(!1)}},"send");return f("div",{className:"cs\
-b-qs",ref:m,children:[...r.map((b,y)=>f("div",{className:"cs-b-q",children:[f("p",{className:"cs-b-qt",children:[r.length>1?a("span",{className:"cs-faint",children:`${y+1} of ${r.length} · `}):null,
b.question]}),a("div",{className:"cs-b-choices",children:(Array.isArray(b.choices)?b.choices:[]).map((x,k)=>{let w=fl.test(x),v=x.replace(fl,"");return f("button",{"aria-pressed":s[b.qid]===x,className:"\
cs-b-choice",onClick:o(()=>h(b.qid,x),"onClick"),type:"button",children:[a("kbd",{children:k+1}),a("span",{className:"cs-grow",children:v}),w?a("span",{className:"cs-b-sugg",children:"Suggested"}):null]},
x)})}),a("input",{"aria-label":"Your own answer",className:"cs-b-own",onChange:o(x=>{let k=x.target.value;c(w=>({...w,[b.qid]:k})),h(b.qid,k.trim()?k:void 0)},"onChange"),placeholder:"Or type your own\
 answer",value:l[b.qid]??""})]},b.qid)),f("div",{className:"cs-row",children:[a(F,{disabled:!u||d,onClick:o(()=>{g()},"onClick"),size:"sm",variant:"outline",children:d?"Sending…":"Send answer"}),a("\
span",{className:"cs-faint cs-grow",children:`${ae} is waiting for you`}),a(F,{onClick:o(()=>An(e),"onClick"),size:"sm",variant:"ghost",children:"Answer in full chat"})]})]})}o(eS,"BuildQuestions");function yb({
stored:e,item:t}){let n=t.payload??{},r=t.kind==="approval",s=(Array.isArray(n.choices)&&n.choices.length?n.choices:["once","deny"]).filter(i=>Js[i]);return f("div",{className:`cs-b-card ${r?"warn":"a\
sk"}`,"data-prompt":"open",children:[f("div",{className:"cs-row",children:[a(z,{name:r?"shield":"comment-discussion",size:14}),a("b",{children:r?`${ae} needs your OK`:`${ae} is asking`})]}),r?a("p",{className:"\
cs-small",children:n.description||n.tool_name||"A protected action"}):null,r&&n.command?a("pre",{className:"cs-b-cmd",children:n.command}):null,r?f("div",{className:"cs-row",children:[...s.map(i=>a(F,
{onClick:o(()=>{Od(e,t,i)},"onClick"),size:"sm",variant:i==="deny"?"ghost":"outline",children:Js[i]},i)),a("span",{className:"cs-grow"}),a(F,{onClick:o(()=>An(e),"onClick"),size:"sm",variant:"ghost",children:"\
Answer in full chat"})]}):a(eS,{item:t,stored:e})]})}o(yb,"BuildPromptCard");function wb({chat:e,onStop:t}){let n=Jt(!!e?.busy);if(!e?.busy)return null;let r=n-(e.lastEventAt??n),s=[...e.items].reverse().find(h=>h.kind==="tools"&&h.tools.some(m=>m.state==="running")),i=s?[...s.
tools].reverse().find(h=>h.state==="running"):null,l=e.waiting||e.items.some(h=>(h.kind==="clarify"||h.kind==="approval")&&!h.answered),c=i&&/rom_build|web_build|toolchain_prepare|emulator_step|emulator_replay|flash/.
test(i.name),d="",p,u=null;return l?(d="wait",p=`${ae} is waiting for your answer`):(e.unreachable??0)>=3?(d="warn",p="Reconnecting to Hermes…",u="The work carries on; this page catches up when it r\
econnects."):(p=i?`${ae} is ${at(i)[0].replace(/^./,h=>h.toLowerCase())}`:e.activity==="writing"?`${ae} is writing`:e.activity==="compacting"?`${ae} is tidying up the conversation`:e.activity==="prepa\
ring"?`${ae} is getting the next step ready`:`${ae} is thinking`,r>=(c?6e5:18e4)?(d="stuck",p=`${ae} has been quiet for ${Math.floor(r/6e4)} minutes`,u="It may be stuck. Look in the full chat, or stop\
 it."):r>=45e3?u=c?`Nothing new for ${Math.round(r/1e3)}s. That is normal for this step.`:`Nothing new for ${Math.round(r/1e3)}s. Still working.`:u=r<3e3?"just now":`last update ${Math.round(r/1e3)}s \
ago`),!d&&r<45e3&&e.items.length?null:f("div",{"aria-live":"polite",className:`cs-b-status ${d}`,role:"status",children:[a("span",{className:d==="wait"?"cs-b-pulse wait":d==="stuck"||d==="warn"?"cs-b-\
pulse off":"cs-b-pulse"}),a("b",{children:p}),u?a("span",{className:"cs-faint",children:u}):null,a("span",{className:"cs-grow"}),e.turnStartedAt?a("span",{className:"cs-b-dur",children:Ls(n-e.turnStartedAt)}):
null,d==="stuck"&&e.stored?a(F,{onClick:o(()=>An(e.stored),"onClick"),size:"sm",variant:"ghost",children:"Open full chat"}):null,d==="stuck"?a(F,{onClick:t,size:"sm",variant:"outline",children:"Stop"}):
null]})}o(wb,"BuildStatus");var ap=o(e=>Ba(e)&&!e.assetChange,"canSendAssetChange"),lp=o(e=>!!(e?.busy||e?.assetChange),"assetRestoreBlocked");async function vb(e,t,n,r){if(!ap(Ce.get()[e]))return!1;let s={path:r[0].path,text:n};
Ne(e,u=>({...u,assetChange:s}));let i=!1,l=!1,c=null,d=o(()=>{let u=Ce.get()[e];i||=u.items.at(-1)?.assetChange===s,l||=i&&!u.busy&&!u.opening,!(c===null||c&&!l)&&(p(),c&&Do(s.path),Ne(e,h=>({...h,assetChange:null,
...c?{lastAssetChange:s}:{}})))},"finish"),p=Ce.listen(d);try{return c=await Vr(e,t,n,r,{assetChange:s,mustLand:!0}),c}finally{c??=!1,d()}}o(vb,"sendAssetChange");var di=Symbol("live image");function Ab({path:e,original:t,edit:n,info:r,onRefresh:s,root:i,canRestore:l}){let c=ce(()=>({}),[i,e,t,n]),[d,p]=B({scope:c,picked:null}),[u,h]=B(!1);d.scope!==c&&p({scope:c,
picked:null});let m=ye(R=>{p(K=>K.scope===c?{scope:c,picked:R}:K)},[c]),g=ye(()=>m(di),[m]),b=(d.scope===c?d.picked:null)??(n?di:null),{state:y,asset:x}=Wt(e,b===di?null:b?`kept:${b}`:t),k=r?.versions??
[],w=k.find(R=>R.current)?.id??null,v=(b===di?null:b)??x?.versionId??null,E=k.find(R=>R.id===v)??null,A=E?k.indexOf(E)+1:null,C=b!==di&&!!(E&&w&&E.id!==w);return{currentId:w,loaded:x,older:C,restore:o(
async()=>{if(!(!E||u||!l())){h(!0);try{let R=await Be(Yi,{path:e,root:i,version:E.id},2e4);if(!R?.ok)throw new Error(R?.error??"It could not be restored.");Do(e,R.path),g(),I.notify({kind:"success",message:`\
v${A} is back in the game. Build again to play it.`}),s()}catch(R){I.notify({kind:"error",message:R instanceof Error?R.message:String(R)})}finally{h(!1)}}},"restore"),restoring:u,setPicked:m,showLive:g,
shownEntry:E,shownId:v,shownNumber:A,state:y,versions:k}}o(Ab,"useVersionHistory");function pi(e){return e?.at?yn(e.at):""}o(pi,"versionTime");function tS({path:e,entry:t,number:n,selected:r,onPick:s}){
let{state:i,asset:l}=Wt(e,`kept:${t.id}`);return f("button",{"aria-label":`Version ${n}${t.current?", in the game now":""}`,"aria-pressed":r,className:`cs-v-ver${r?" on":""}`,onClick:o(()=>s(t.id),"on\
Click"),title:`v${n} · ${pi(t)}${t.current?" · in the game now":""}`,type:"button",children:[i==="ok"?a(kn,{loaded:l}):a("span",{className:"cs-v-ver-ph"}),a("b",{children:`v${n}`}),t.current?a("i",{
"aria-hidden":!0,className:"cs-v-now"}):null]})}o(tS,"VersionThumb");function kb({path:e,version:t,working:n}){let{versions:r,shownId:s,setPicked:i}=t;return r.length?f("div",{className:"cs-v-vers",children:[
a("span",{className:"cs-eyebrow",children:"Versions"}),...r.map((l,c)=>a(tS,{entry:l,number:c+1,onPick:i,path:e,selected:l.id===s},l.id)),n?f("span",{className:"cs-v-ver pending",title:"Being made now",
children:[a("span",{className:"cs-b-spin"}),a("b",{children:`v${r.length+1}`})]}):null]}):null}o(kb,"VersionHistory");function Sb({asset:e,checks:t,copyColour:n,gameColours:r,info:s,kind:i,palette:l,setGameColours:c,version:d,restoreBlocked:p}){let{currentId:u,older:h,restore:m,restoring:g,setPicked:b,shownEntry:y,shownNumber:x,
versions:k}=d,w=e.step||e.at?f("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:e.step==="In the reply"?`Shown by ${ae}`:`Made by ${ae}`}),e.ask?a("span",{className:"\
cs-v-quote",children:`“${e.ask.length>140?`${e.ask.slice(0,140)}…`:e.ask}”`}):null,a("span",{className:"cs-faint",children:[e.at?yn(e.at):"",e.step&&e.step!=="In the reply"?e.step:""].filter(Boolean).
join(" · ")})]}):null;return[h?f("div",{className:"cs-v-note",children:[a("span",{children:`This is v${x} from ${pi(y)}. The game uses v${k.findIndex(v=>v.current)+1}.`}),f("div",{className:"cs-row",
style:{gap:6},children:[a(F,{disabled:g||p,onClick:o(()=>{m()},"onClick"),size:"sm",children:g?"Restoring…":`Restore v${x}`}),a(F,{onClick:o(()=>b(u),"onClick"),size:"sm",variant:"ghost",children:"S\
how the current one"})]})]},"older"):null,w?a("div",{children:w},"made"):null,i==="sprite"&&s?.palette?f("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"In-game\
 palette"}),f("div",{className:"cs-row",style:{gap:8},children:[a("div",{className:"cs-v-pal",children:s.palette.colors.map((v,E)=>a("button",{onClick:o(()=>{n(v)},"onClick"),style:{background:v},title:`${v}${E===
2?" (not used by sprites)":""}`,type:"button"},E))}),s.palette.name?a("span",{className:"cs-tag",children:s.palette.name}):null]}),f("label",{className:"cs-v-toggle",children:[a("input",{checked:r,onChange:o(
v=>c(v.target.checked),"onChange"),type:"checkbox"}),"Show it in these colours"]})]},"palette"):null,l.length?f("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:`\
Colours in the file · ${l.length}${l.length>=32?"+":""}`}),a("div",{className:"cs-v-sw",children:l.map(v=>a("button",{onClick:o(()=>{n(v)},"onClick"),style:{background:v},title:`${v} · click to copy`,
type:"button"},v))})]},"colours"):null,t.length?f("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"Checks"}),...t.map((v,E)=>f("span",{className:`cs-v-check${v.ok?
"":" bad"}`,children:[a(z,{name:v.ok?"check":"warning",size:12}),v.text]},E))]},"checks"):null,i==="cover"?f("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"Sho\
wn on"}),a("span",{className:"cs-v-text",children:"Its Games page card and the Build page"})]},"shown"):s?.usedIn?f("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"\
Used in"}),...s.usedIn.length?s.usedIn.map(v=>f("span",{className:"cs-v-text",children:[a("b",{children:v.scene}),` · ${v.count>1?`${v.count}: `:""}${v.as.join(", ")}`]},v.sceneId)):[a("span",{className:"\
cs-faint",children:"Not placed in any scene yet"},"none")]]},"used"):null]}o(Sb,"AssetDetails");function Eb({active:e,area:t,asks:n,change:r,disabled:s,image:i,kind:l,loaded:c,name:d,onArea:p,onSend:u,path:h,progress:m,shownView:g,version:b}){let[y,x]=B(""),[k,w]=B(!0),v=L(null),{older:E,shownEntry:A,
shownNumber:C}=b,M=e&&!r;if(D(()=>{M&&v.current?.focus()},[M]),!e)return null;let R=o(async()=>{let K=y.trim();if(!K||!u||s)return;let S=[];t&&i&&S.push(`Only change the area from (${t.x}, ${t.y}) to \
(${t.x+t.w-1}, ${t.y+t.h-1}), in pixels of the ${i.naturalWidth}×${i.naturalHeight} image. Keep everything outside it exactly as it is.`),E&&A&&S.push(`Start from version ${C} (from ${pi(A)}), kept a\
t ${A.file}. The file in the game is a newer version.`),k&&(l==="sprite"||l==="background")&&S.push("When it is done, build the game and show it to me with chromatic_present_game.");let _=S.length?`${K}\


${S.map(T=>`- ${T}`).join(`
`)}`:K;await u(_,t?`${K} (the marked area)`:K,[{path:h,name:c?.name??vt(h)}])&&x("")},"send");return r?[f("div",{className:"cs-v-card",children:[a("span",{className:"cs-faint",children:"You asked"}),a(
"span",{className:"cs-v-text",children:r.text})]},"asked"),f("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"Progress"}),...(m.length?m:[]).map(K=>f("span",{className:`\
cs-v-step ${K.state}`,children:[K.state==="running"?a("span",{className:"cs-b-spin"}):a(z,{name:K.state==="failed"?"error":"check",size:12}),at(K)[K.state==="running"?0:1]]},K.id)),m.length?null:a("sp\
an",{className:"cs-faint",children:"Starting…"})]},"progress"),a("span",{className:"cs-grow"},"grow"),a("span",{className:"cs-faint",children:"You can close this. The new version shows up here and i\
n the chat."},"close")]:[a("textarea",{className:"cs-v-input",disabled:!u,onChange:o(K=>x(K.target.value),"onChange"),onKeyDown:o(K=>{K.key==="Enter"&&!K.shiftKey&&!K.nativeEvent?.isComposing&&(K.preventDefault(),
R())},"onKeyDown"),placeholder:u?`What should ${ae} change in ${d}?`:"Open this game’s conversation to ask for changes.",ref:v,rows:4,value:y},"input"),t?f("div",{className:"cs-row cs-v-sec",style:{
gap:6},children:[a("span",{className:"cs-v-text",children:`Only the marked area · ${t.w}×${t.h}`}),a("span",{className:"cs-grow"}),a(F,{onClick:o(()=>p(null),"onClick"),size:"sm",variant:"ghost",children:"\
Clear"})]},"area"):g==="Image"||g==="Sheet"?a("span",{className:"cs-faint",children:"Drag on the picture to change just one area."},"area"):null,E?a("span",{className:"cs-faint",children:`It starts fr\
om v${C}, the version shown.`},"from"):null,l==="sprite"||l==="background"?f("label",{className:"cs-v-toggle",children:[a("input",{checked:k,onChange:o(K=>w(K.target.checked),"onChange"),type:"checkbo\
x"}),"Build and show the game after"]},"rebuild"):null,f(F,{disabled:!u||s||!y.trim(),onClick:o(()=>{R()},"onClick"),size:"sm",children:[`Send to ${ae}`,a("span",{className:"cs-v-kbd",children:"↵"})]},
"send"),a("span",{className:"cs-grow"},"grow"),n.length?f("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"Asked before"}),...n.slice(-4).map((K,S)=>a("span",{className:"\
cs-faint",title:K,children:`“${K.length>80?`${K.slice(0,80)}…`:K}”`},S))]},"asks"):null]}o(Eb,"ChangeForm");function Kb(e,t,n){if(!e)return[];let r=e.naturalWidth,s=e.naturalHeight,i=[];try{let l=document.createElement("canvas");l.width=r,l.height=s;let c=l.getContext("2d");c.drawImage(e,0,0);let{data:d}=c.
getImageData(0,0,r,s),p=o((m,g)=>{let b=(g*r+m)*4;return d[b+3]<128?-1:d[b]<<16|d[b+1]<<8|d[b+2]},"colour"),u=o((m,g,b)=>{let y=0,x=0,k=new Set;for(let w=0;w+g<=s;w+=g)for(let v=0;v+m<=r;v+=m){let E=new Set,
A="";for(let C=w;C<w+g;C+=1)for(let M=v;M<v+m;M+=1){let R=p(M,C);A+=`${R},`,b(R)||E.add(R)}k.add(A),y=Math.max(y,E.size),x+=E.size>(b===h?4:3)?1:0}return{worst:y,over:x,unique:k.size}},"tileColours"),
h=o(()=>!1,"noSkip");if(t==="sprite"){let m=u(8,16,b=>b===-1||b===6684416||b>>16<130&&(b>>8&255)>215&&(b&255)<80);i.push(m.over?{ok:!1,text:`${m.over} ${m.over===1?"tile uses":"tiles use"} more than 3\
 colours (the hardware shows 3 + transparent)`}:{ok:!0,text:`At most ${m.worst} colours per 8×16 tile`});let g=n?.sprite;if(g){let b=g.canvasWidth%8===0&&g.canvasHeight%16===0,y=g.canvasWidth/8*Math.
max(1,g.canvasHeight/16);i.push(b?{ok:!0,text:`${y} hardware ${y===1?"object":"objects"} per frame (8×16 mode)`}:{ok:!1,text:`Frame is ${g.canvasWidth}×${g.canvasHeight}: not a multiple of 8×16`}),
g.numTiles!=null&&i.push({ok:!0,text:`${g.numTiles} tiles in video memory`})}}else if(t==="background"){let m=u(8,8,h);i.push(m.over?{ok:!1,text:`${m.over} ${m.over===1?"tile uses":"tiles use"} more t\
han 4 colours`}:{ok:!0,text:`At most ${m.worst} colours per 8×8 tile`}),i.push(m.unique>192?{ok:!1,text:`${m.unique} unique tiles (keep it at 192 or fewer)`}:{ok:!0,text:`${m.unique} unique tiles of \
192`})}else if(t==="cover"){let m=new Set,g=!1;for(let b=0;b<s;b+=1)for(let y=0;y<r;y+=1){let x=p(y,b);x===-1?g=!0:m.add(x)}i.push(r===160&&s===144?{ok:!0,text:"160×144, the Chromatic screen size"}:{
ok:!1,text:`${r}×${s}: covers are 160×144`}),i.push(m.size<=32?{ok:!0,text:`${m.size} colours (32 at most)`}:{ok:!1,text:`${m.size} colours: covers use 32 at most`}),i.push(g?{ok:!1,text:"Has transp\
arent pixels: covers are opaque"}:{ok:!0,text:"Opaque"})}}catch{return[]}return i}o(Kb,"artChecks");function Cb(e,t,n){let r=Le(Ft),[s,i]=B(null);return D(()=>{if(!e){i(null);return}let l=!0;return Be(Ou,{path:e,root:r},2e4).then(c=>l&&i(c?.ok?{path:e,root:r,answer:c}:null)).catch(()=>l&&i(null)),()=>{
l=!1}},[e,r,t,n]),s&&s.path===e&&s.root===r?s.answer:null}o(Cb,"useAssetInfo");function Nb(e,t){let n=Le(Ft),r=bd(),[s,i]=B({}),l=e.join(`
`);return D(()=>{let c=!0;i({});let d=e.map(p=>gd(p,t,n,({asset:u})=>{if(!u)return;let h=document.createElement("img");h.onload=()=>c&&i(m=>({...m,[p]:h})),h.src=u.dataUrl}));return()=>{c=!1;for(let p of d)
p()}},[l,t,n,r]),s}o(Nb,"useImages");function Bb({scene:e,scale:t,highlight:n,refresh:r}){let s=[...new Set([e.background,...(e.actors??[]).map(p=>p.sprite)].filter(Boolean))],i=Nb(s,`scene:${r}`),l=L(null),c=(Number(e.width)||20)*8,d=(Number(
e.height)||18)*8;return me(()=>{let p=l.current,u=p?.getContext?.("2d");if(!u)return;p.width=c*t,p.height=d*t,u.imageSmoothingEnabled=!1,u.fillStyle="#111",u.fillRect(0,0,p.width,p.height);let h=e.background?
i[e.background]:null;h&&u.drawImage(h,0,0,h.naturalWidth*t,h.naturalHeight*t);for(let m of e.actors??[]){let g=i[m.sprite];if(!g)continue;let b=(Number(m.x)||0)*8-Fd(m.canvasWidth),y=((Number(m.y)||0)+
1)*8-m.canvasHeight;Jr(u,gr(g,m.palette?.colors),m.tiles,{flip:m.flip,height:m.canvasHeight,left:b*t,scale:t,top:y*t,width:m.canvasWidth}),n&&m.spriteId===n&&(u.save(),u.strokeStyle="#fbbf24",u.lineWidth=
2,u.setLineDash([5,4]),u.strokeRect(b*t-3,y*t-3,m.canvasWidth*t+6,m.canvasHeight*t+6),u.restore())}},[e,i,t,n,r,c,d]),a("canvas",{className:"cs-v-px",ref:l})}o(Bb,"SceneCanvas");function Rb({image:e,game:t}){
let n=t?.card??null,r=n?.title||t?.title||"Your game",s=e?.src??null;return f("div",{className:"cs-v-ingame",children:[f("figure",{children:[f("div",{className:"cs-v-gcard",children:[s?a("img",{alt:"",
src:s}):a("span",{className:"cs-v-ver-ph"}),f("div",{className:"cs-col",style:{gap:3,padding:"9px 11px"},children:[a("b",{children:r}),n?.tagline?a("span",{className:"cs-faint",children:n.tagline}):null,
n?.genres?.length?a("span",{className:"cs-row",style:{gap:5},children:n.genres.map(i=>a("span",{className:"cs-tag",children:i},i))}):null]})]}),a("figcaption",{children:"Games page"})]}),f("figure",{children:[
f("div",{className:"cs-v-device",children:[a("div",{className:"cs-v-device-screen",children:s?a("img",{alt:"",src:s}):null}),a("span",{className:"cs-v-device-name",children:"CHROMATIC"}),f("div",{"ari\
a-hidden":!0,className:"cs-v-device-pad",children:[a("i",{className:"dpad"}),f("span",{children:[a("i",{}),a("i",{})]})]})]}),a("figcaption",{children:"On a Chromatic"})]})]})}o(Rb,"CoverInGame");function hl({image:e,sprite:t,tiles:n,flip:r,scale:s,colors:i,under:l=null}){let c=L(null),d=t?.canvasWidth??16,p=t?.canvasHeight??16;return me(()=>{let u=c.current,h=u?.getContext?.("2d");if(!h||!e)return;
u.width=d*s,u.height=p*s,h.imageSmoothingEnabled=!1,h.clearRect(0,0,u.width,u.height);let m=gr(e,i);l&&(h.globalAlpha=.28,Jr(h,m,l,{flip:r,height:p,left:0,scale:s,top:0,width:d}),h.globalAlpha=1),Jr(h,
m,n,{flip:r,height:p,left:0,scale:s,top:0,width:d})},[e,n,l,r,s,i?.join(","),d,p]),a("canvas",{className:"cs-v-px",ref:c})}o(hl,"SpriteFrameCanvas");var ui=[1,2,3,4,6,8,12,16];function Mb(e){let[t,n]=B({width:0,height:0});return me(()=>{let r=e.current;if(!r)return;let s=o(()=>n({width:r.clientWidth,height:r.clientHeight}),"measure");return s(),_t(
s,r)},[]),t}o(Mb,"useBoxSize");function Tb(e,t,n,r=48){if(!e.width||!e.height||!t||!n)return 1;let s=Math.min((e.width-r)/t,(e.height-r)/n);return s>=1?Math.min(16,Math.floor(s)):Math.max(.1,s)}o(Tb,"\
fitScale");function Pb({image:e,scale:t,grid:n,gridSize:r=[8,8],area:s,onArea:i,picking:l}){let c=L(null),d=e?e.naturalWidth:0,p=e?e.naturalHeight:0,u=o(h=>{let m=h.currentTarget.getBoundingClientRect();
return{x:Math.max(0,Math.min(d,Math.round((h.clientX-m.left)/t))),y:Math.max(0,Math.min(p,Math.round((h.clientY-m.top)/t)))}},"point");return f("div",{className:`cs-v-canvas${l?" picking":""}`,onPointerDown:l?
h=>{h.currentTarget.setPointerCapture?.(h.pointerId),c.current=u(h),i({x:c.current.x,y:c.current.y,w:0,h:0})}:void 0,onPointerMove:l?h=>{if(!c.current)return;let m=u(h);i({x:Math.min(m.x,c.current.x),
y:Math.min(m.y,c.current.y),w:Math.abs(m.x-c.current.x),h:Math.abs(m.y-c.current.y)})}:void 0,onPointerUp:l?()=>{c.current=null,i(h=>h&&h.w>=2&&h.h>=2?h:null)}:void 0,style:{height:`${p*t}px`,width:`${d*
t}px`},children:[e?a(fh,{frame:{x:0,y:0,w:d,h:p},image:e,scale:t}):null,n&&t>=2?a("span",{"aria-hidden":!0,className:"cs-v-grid",style:{backgroundSize:`${r[0]*t}px ${r[1]*t}px`}}):null,s?a("span",{"ar\
ia-hidden":!0,className:"cs-v-area",style:{height:`${s.h*t}px`,left:`${s.x*t}px`,top:`${s.y*t}px`,width:`${s.w*t}px`},children:a("em",{children:`${s.w}×${s.h} at ${s.x}, ${s.y}`})}):null]})}o(Pb,"Ima\
geStage");function _b({area:e,children:t,kind:n,picking:r,running:s,shownView:i,stageRef:l,working:c,playback:d,scenePicker:p}){let u=L(null),{animation:h,animations:m,colors:g,frame:b,frames:y,image:x,onion:k,
playing:w,setAnimationIndex:v,setFrame:E,setOnion:A,setPlaying:C,sprite:M}=d,{scene:R,scenes:K,setSceneIndex:S}=p,_=[];return i==="Animation"&&m.length&&_.push(a("div",{className:"cs-v-float tl",children:m.
map((T,N)=>a("button",{"aria-pressed":T===h,className:`cs-v-chip${T===h?" on":""}`,onClick:o(()=>v(N),"onClick"),type:"button",children:T.name},T.slot))},"anims"),f("div",{className:"cs-v-float tr",children:[
a("button",{"aria-label":w?"Pause":"Play",className:"cs-v-chip",onClick:o(()=>C(T=>!T),"onClick"),type:"button",children:a(z,{name:w?"debug-pause":"play",size:12})}),a("span",{className:"cs-v-chip qui\
et",title:"The speed the game plays it at",children:M?.animSpeed!=null&&Number(M.animSpeed)<255?`${Math.round(60/(Number(M.animSpeed)+1)*10)/10} fps`:"Not animated in game"}),a("button",{"aria-pressed":k,
className:`cs-v-chip${k?" on":""}`,onClick:o(()=>A(T=>!T),"onClick"),type:"button",children:"Onion skin"})]},"play"),y.length>1?a("div",{className:"cs-v-float bottom",children:y.map((T,N)=>a("button",
{"aria-label":`Frame ${N+1}`,"aria-pressed":N===b,className:`cs-v-frame${N===b?" on":""}`,onClick:o(()=>{C(!1),E(N)},"onClick"),type:"button",children:a(hl,{colors:g,flip:h.flip,image:x,scale:Math.max(
1,Math.floor(36/Math.max(M.canvasWidth,M.canvasHeight))),sprite:M,tiles:T})},N))},"frames"):null),i==="In game"&&n!=="cover"&&K.length&&_.push(f("div",{className:"cs-v-float tl",children:[...K.map((T,N)=>a(
"button",{"aria-pressed":T===R,className:`cs-v-chip${T===R?" on":""}`,onClick:o(()=>S(N),"onClick"),type:"button",children:T.name},T.id??N))]},"scenes"),a("span",{className:"cs-v-float br cs-v-chip qu\
iet",children:"As the scene starts, from the project files"},"note")),r&&!e&&_.push(a("span",{className:"cs-v-float bottom cs-v-chip quiet",children:"Drag on the picture to mark the area to change"},"\
hint")),c&&_.push(f("div",{className:"cs-v-working",children:[a("span",{className:"cs-b-spin"}),a("span",{children:s?`${ae}: ${at(s)[0]}`:`${ae} is working on it`})]},"working")),f("div",{className:`c\
s-v-stage${n==="sprite"&&i!=="In game"?" checker":""}`,children:[a("div",{className:`cs-v-scroll${r?"":" pannable"}`,onPointerDown:o(T=>{let N=l.current;r||T.button!==0||!N||N.scrollWidth<=N.clientWidth&&
N.scrollHeight<=N.clientHeight||(u.current={x:T.clientX,y:T.clientY,left:N.scrollLeft,top:N.scrollTop},N.setPointerCapture?.(T.pointerId))},"onPointerDown"),onPointerMove:o(T=>{let N=l.current;u.current&&
N&&(N.scrollLeft=u.current.left-(T.clientX-u.current.x),N.scrollTop=u.current.top-(T.clientY-u.current.y))},"onPointerMove"),onPointerUp:o(()=>{u.current=null},"onPointerUp"),ref:l,children:a("div",{className:"\
cs-v-stage-in",children:t})}),..._]})}o(_b,"StageViewport");function Ib({ctx:e,assets:t,index:n,onIndex:r,onClose:s,onSend:i,opener:l,chat:c,root:d,game:p,stored:u,turns:h}){let m=t[n],g=m?.path??null,[b,y]=B(0),x=c?.lastAssetChange,[k,w]=B(()=>({last:x,byPath:new Map}));
x&&k.last!==x&&w({last:x,byPath:new Map(k.byPath).set(x.path,x)});let v=k.byPath.get(g),E=Cb(g,b,v),A=Wt(g,m?.version),C=Ab({path:g,original:m?.version,edit:v,info:E,root:d,canRestore:o(()=>!lp(Ce.get()[u]),
"canRestore"),onRefresh:o(()=>y(pe=>pe+1),"onRefresh")}),{state:M,loaded:R,shownNumber:K}=C,S=zd(R?.dataUrl),_=E?.kind??(R?.sprite?"sprite":A.asset?.kind)??"image",T=E?.sprite??null,N=ce(()=>dh(T),[T]),
P=E?.scenes??[],G=_==="cover"?["Image","In game"]:_==="sprite"?[...N.length?["Animation"]:[],"Sheet",...P.length?["In game"]:[]]:_==="background"&&P.length?["Image","In game"]:["Image"],[O,q]=B(null),
$=G.includes(O)?O:G[0],[J,H]=B("Details"),[ee,V]=B("fit"),[Q,oe]=B(!1),[le,re]=B(null),[Re,j]=B(!0),[U,X]=B(0),[se,ge]=B(0),[be,We]=B(!0),[Ae,Ie]=B(!1),[Je,qe]=B(0),je=L(null),lt=Mb(je),et=L(null),At=ce(
()=>S?hh(S,32):[],[S]),ne=ce(()=>Kb(S,_,E),[S,_,E]),we=T?.name||R?.sprite?.name||R?.name||vt(g??""),de=N[Math.min(U,Math.max(0,N.length-1))]??null,ie=de?.frames??[],ue=Ga(T?.animSpeed),st=Re?E?.palette?.
colors:null,Ge=c?.assetChange,Ue=Ge?.path===g,Vt=C.restoring||!ap(c),Ks=[...new Set(t.filter(pe=>pe.path===g&&pe.ask).map(pe=>pe.ask))];D(()=>{q(null),re(null),ge(0),X(0),qe(0),V("fit")},[g,m?.version]),
D(()=>ge(0),[U]),D(()=>{if(!N.length)return;let pe=N.findIndex(_e=>/walk|run|moving/i.test(_e.name)&&_e.frames.length>1);X(pe===-1?Math.max(0,N.findIndex(_e=>_e.frames.length>1)):pe)},[N]),D(()=>{if($!==
"Animation"||!be||ie.length<2)return;let pe=setInterval(()=>ge(_e=>(_e+1)%ie.length),ue);return()=>clearInterval(pe)},[$,be,ie.length,ue]),D(()=>{J!=="Change"&&re(null)},[J]),me(()=>{let pe=l??document.
activeElement,_e=et.current;return _e?.focus({preventScroll:!0}),()=>{let zr=document.activeElement;pe?.isConnected&&(_e?.contains(zr)||zr===document.body)&&pe.focus({preventScroll:!0})}},[l]);let zt=P[Math.
min(Je,Math.max(0,P.length-1))]??null,Ao=S?.naturalWidth??0,Cs=S?.naturalHeight??0;$==="Animation"&&T?(Ao=T.canvasWidth,Cs=T.canvasHeight):$==="In game"&&zt&&(Ao=(Number(zt.width)||20)*8,Cs=(Number(zt.
height)||18)*8);let Ui=Tb(lt,Ao,Cs,$==="Animation"?140:48),ke=ee==="fit"?Ui:ee,Xe=$!=="In game"||_!=="cover";if(D(()=>{let pe=o(_e=>{let zr=/^(TEXTAREA|INPUT|SELECT)$/.test(_e.target?.tagName??"");if(_e.
key==="Escape")_e.preventDefault(),le?re(null):s();else{if(zr)return;_e.key==="ArrowRight"&&t.length>1?(_e.preventDefault(),r((n+1)%t.length)):_e.key==="ArrowLeft"&&t.length>1?(_e.preventDefault(),r((n-
1+t.length)%t.length)):(_e.key===","||_e.key===".")&&$==="Animation"&&ie.length>1?(_e.preventDefault(),We(!1),ge(jt=>(jt+(_e.key==="."?1:ie.length-1))%ie.length)):_e.key===" "&&$==="Animation"&&!_e.target?.
closest?.("button")?(_e.preventDefault(),We(jt=>!jt)):_e.key==="+"||_e.key==="="?V(jt=>ui.find(ko=>ko>(jt==="fit"?ke:jt))??16):_e.key==="-"&&V(jt=>[...ui].reverse().find(ko=>ko<(jt==="fit"?ke:jt))??1)}},
"onKey");return window.addEventListener("keydown",pe),()=>window.removeEventListener("keydown",pe)},[le,t.length,ke,ie.length,n,s,r,$]),D(()=>{let pe=je.current;if(!pe||!Xe)return;let _e=o(zr=>{zr.preventDefault(),
V(jt=>{let ko=jt==="fit"?ke:jt;return zr.deltaY<0?ui.find(Oc=>Oc>ko)??16:[...ui].reverse().find(Oc=>Oc<ko)??1})},"onWheel");return pe.addEventListener("wheel",_e,{passive:!1}),()=>pe.removeEventListener(
"wheel",_e)},[Xe,ke]),!m)return null;let $i=o(async()=>{try{let pe=await(await fetch(R.dataUrl)).blob();await navigator.clipboard.write([new ClipboardItem({[pe.type]:pe})]),I.notify({kind:"success",message:"\
Image copied"})}catch{let pe=await e.os?.writeClipboard?.(g).catch(()=>!1);I.notify({kind:"info",message:pe?"The image could not be copied, so its path was.":"The image could not be copied."})}},"copy\
Image"),Fr=o(async pe=>{let _e=await e.os?.writeClipboard?.(pe).catch(()=>!1);I.notify({kind:_e?"success":"info",message:_e?`${pe} copied`:pe})},"copyColour"),ku=Ue?h.findLast(pe=>pe.user?.assetChange===
Ge):null,Su=ku?no(ku,d).steps.slice(-6):[],t1=Su.find(pe=>pe.state==="running")??null,Eu=J==="Change"&&($==="Image"||$==="Sheet")&&!Ue,Lr;if(M==="loading"||!S&&M!=="none")Lr=a("span",{className:"cs-b-\
th lg loading"});else if(!S)Lr=a("p",{className:"cs-small",children:"This picture could not be loaded."});else if($==="Animation"&&de){let pe=ie[Math.min(se,ie.length-1)]??[],_e=Ae&&ie.length>1?ie[(se+
ie.length-1)%ie.length]:null;Lr=a(hl,{colors:st,flip:de.flip,image:S,scale:ke,sprite:T,tiles:pe,under:_e})}else if($==="In game"&&_==="cover")Lr=a(Rb,{game:p,image:S});else if($==="In game"&&zt)Lr=a(Bb,
{highlight:_==="sprite"?T?.id:null,refresh:b,scale:ke,scene:zt});else{let pe=_==="sprite"&&st?gr(S,st):null;Lr=a(Pb,{area:le,grid:Q,gridSize:_==="sprite"?[8,16]:[8,8],image:pe&&pe!==S?ph(pe,S):S,onArea:re,
picking:Eu,scale:ke})}return a("div",{className:"cs-b-dim",onClick:s,children:f("div",{"aria-label":`${we}, ${ei[_]??"Image"}`,"aria-modal":"true",className:"cs-v",onClick:o(pe=>pe.stopPropagation(),"\
onClick"),ref:et,role:"dialog",tabIndex:-1,children:[f("div",{className:"cs-v-top",children:[a("span",{className:"cs-eyebrow",children:ei[_]??"Image"}),a("b",{className:"cs-v-name",title:g,children:we}),
a("span",{className:"cs-faint cs-b-ell",title:g,children:[E?.relative??R?.relative??R?.name??"",R?`${R.width}×${R.height}`:"",_==="sprite"&&T?`${N.length} ${N.length===1?"animation":"animations"} of ${T.
canvasWidth}×${T.canvasHeight}`:"",K?`v${K}`:""].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),G.length>1?a("div",{className:"cs-v-seg",role:"tablist",children:G.map(pe=>a("button",{
"aria-selected":pe===$,className:pe===$?"on":"",onClick:o(()=>q(pe),"onClick"),role:"tab",type:"button",children:pe},pe))}):null,Xe?f("div",{className:"cs-v-zoom",children:[a("button",{className:`cs-v\
-chip${ee==="fit"?" on":""}`,onClick:o(()=>V("fit"),"onClick"),title:"Fit (the biggest whole zoom that fits)",type:"button",children:"Fit"}),...[1,2,3,4,8].map(pe=>a("button",{className:`cs-v-chip${ee===
pe?" on":""}`,onClick:o(()=>V(pe),"onClick"),type:"button",children:`${pe}×`},pe)),$==="Image"||$==="Sheet"?a("button",{"aria-pressed":Q,className:`cs-v-chip${Q?" on":""}`,onClick:o(()=>oe(pe=>!pe),"\
onClick"),title:_==="sprite"?"8×16 tile grid":"8×8 tile grid",type:"button",children:a(z,{name:"symbol-numeric",size:12})}):null]}):null,a("button",{"aria-label":"Close",className:"cs-b-x",onClick:s,
type:"button",children:a(z,{name:"close",size:14})})]}),f("div",{className:"cs-v-body",children:[a(_b,{area:le,kind:_,picking:Eu,running:t1,shownView:$,stageRef:je,working:Ue,playback:{animation:de,animations:N,
colors:st,frame:se,frames:ie,image:S,onion:Ae,playing:be,setAnimationIndex:X,setFrame:ge,setOnion:Ie,setPlaying:We,sprite:T},scenePicker:{scene:zt,scenes:P,setSceneIndex:qe},children:Lr}),f("div",{className:"\
cs-v-side",children:[a("div",{className:"cs-v-tabs",role:"tablist",children:["Details","Change"].map(pe=>f("button",{"aria-selected":J===pe,className:J===pe?"on":"",onClick:o(()=>H(pe),"onClick"),role:"\
tab",type:"button",children:[pe,pe==="Change"&&Ue?a("span",{className:"cs-b-spin"}):null]},pe))}),f("div",{className:"cs-v-pane",children:[J==="Details"?a(Sb,{asset:m,checks:ne,copyColour:Fr,gameColours:Re,
info:E,kind:_,palette:At,setGameColours:j,version:C,restoreBlocked:lp(c)}):null,a(Eb,{active:J==="Change",area:le,asks:Ks,change:Ue?Ge:null,disabled:Vt,image:S,kind:_,loaded:R,name:we,onArea:re,onSend:i,
path:g,progress:Su,shownView:$,version:C},g)]})]})]}),f("div",{className:"cs-v-foot",children:[a(kb,{path:g,version:C,working:Ue}),a("span",{className:"cs-grow"}),t.length>1?a("span",{className:"cs-fa\
int cs-v-nav",children:`← → other pictures · ${n+1} of ${t.length}`}):null,f(F,{onClick:o(()=>{Yt(e,g,"The file is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"\
ghost",children:[a(z,{name:"folder-opened",size:13}),"Show in folder"]}),R?f(F,{onClick:o(()=>{$i()},"onClick"),size:"sm",variant:"ghost",children:[a(z,{name:"copy",size:13}),"Copy image"]}):null]})]})})}
o(Ib,"AssetViewer");var nS=".cs-b-user, .cs-b-her > *, .cs-b-bc > *";function Db(e){let{top:t,bottom:n}=e.getBoundingClientRect(),r=[...e.querySelectorAll("[data-turn]")],s=r.findIndex(u=>u.getBoundingClientRect().bottom>t),i=r.slice(Math.max(s,0),s+2).flatMap(u=>[...u.
querySelectorAll(nS)]),l=i.map(u=>u.getBoundingClientRect()),c=l.findIndex(u=>u.top>=t&&u.top<n),d=l.findLastIndex(u=>u.top<t&&u.bottom>t),p=s===-1?null:i[c]??i[d]??r[s];return p?{node:p,offset:p.getBoundingClientRect().
top-t}:null}o(Db,"readingPlace");var gl=new Map;function Ob(e,t,n){let{top:r}=t.getBoundingClientRect(),s=n?null:[...t.querySelectorAll("[data-turn]")].find(i=>i.getBoundingClientRect().bottom>r);e&&s?
gl.set(e,{turn:s.dataset.turn,into:r-s.getBoundingClientRect().top}):gl.delete(e)}o(Ob,"keepPlace");function cp(e,t,n){let r=t.findIndex(s=>s.key===gl.get(e)?.turn);return r===-1?null:Math.max(n,t.length-
r)}o(cp,"placeLimit");function Gb(e,t){let n=gl.get(e),r=n&&[...t.querySelectorAll("[data-turn]")].find(s=>s.dataset.turn===n.turn);if(r){let s=r.getBoundingClientRect();t.scrollTop+=s.top-t.getBoundingClientRect().
top+Math.min(n.into,Math.max(0,s.bottom-s.top-64))}}o(Gb,"returnToPlace");function Fb(e,t=Date.now()){return e?.length===1&&!!e[0].submission&&t-e[0].at<1e3}o(Fb,"firstSend");function Lb(e){for(let t of e?.
getAnimations?.({subtree:!0})??[])t.animationName==="cs-b-in"&&t.finish()}o(Lb,"settleEntries");var rS={added:"+",changed:"~",removed:"−"};function zb(e,t,n){let r=e.asset?.replace(/^file:\/\//,""),s=r&&(Qo(r)?r:Vo(t,r));return s?{path:s,version:n,kind:qn(s),step:e.text}:null}o(zb,"changeImage");
function jb(e,t){let n=Xa(e,t).filter(u=>u.kind!=="Image"||/cover\.png$/i.test(u.path)),s=(e.report?.changes??[]).map(u=>({...u,image:zb(u,t,e.reportAt?`reply:${e.reportAt}`:"card")})),i=s.find(u=>u.kind!==
"removed"&&Vd.test(u.image?.path??""))?.image.path??e.assets.find(u=>!u.looked&&u.kind!=="Playtest frame")?.path??null,l=[...new Set([...s.filter(u=>u.kind==="changed"&&u.image).map(u=>u.image.path),...n.
map(u=>u.path)])].slice(0,2),c=e.report&&e.end?.at?`reply:${e.end.at}`:"card",d=[...new Set([i,...n.map(u=>u.path)])].filter(u=>u&&!s.some(h=>h.image?.path===u)).slice(0,6);return{changes:[...s,...d.map(
u=>({kind:"changed",text:vt(u),unlisted:!0,image:zb({asset:u,text:vt(u)},t,c)}))],edited:l,primary:i}}o(jb,"buildCardArt");function oS({path:e,from:t,to:n,actions:r,alone:s=!1,onOpen:i,onSend:l}){let c=t?
`reply:${t}`:null,d=n?`reply:${n}`:null,p=dr(t?e:null,c),u=dr(e,d),h=Le(Ft),[m,g]=B(null),b=p.state==="ok"&&p.asset.earlier;if(u.state!=="ok"||!b&&!s)return null;let y=u.asset.sprite?.name||u.asset.name,
x=o(async()=>{g("busy");try{let v=await Be(Yi,{path:e,root:h,version:p.asset.versionId},2e4);if(!v?.ok)throw new Error(v?.error??"It could not be put back.");Do(e,v.path),g("undone")}catch(v){g(null),
I.notify({kind:"error",message:`Could not undo ${y}: ${he(v).message}`})}},"undo"),k=o((v,E,A)=>a("button",{"aria-label":b?`Look closer at ${E.toLowerCase()} version of ${y}`:`Look closer at ${y}`,className:A?
"cs-b-ba-side now":"cs-b-ba-side",onClick:o(C=>i?.({path:e,version:A?d:c,kind:qn(e),step:E},C.currentTarget),"onClick"),type:"button",children:a(kn,{loaded:v})}),"side"),w=b&&r&&m!=="kept";return f("d\
iv",{className:"cs-b-ba",children:[f("div",{className:"cs-b-ba-pair",children:[b?k(p.asset,"Before",!1):null,b?a("span",{"aria-hidden":!0,className:"cs-b-ba-arrow",children:"→"}):null,k(u.asset,b?"A\
fter":y,!0),b?null:a("span",{className:"cs-b-ba-cap",children:y}),w&&m!=="undone"?a(F,{disabled:m==="busy",onClick:o(()=>g("kept"),"onClick"),size:"sm",variant:"outline",children:"Keep"}):null,w&&m!==
"undone"?a(F,{disabled:m==="busy",onClick:o(()=>{x()},"onClick"),size:"sm",variant:"outline",children:m==="busy"?"Undoing…":"Undo"}):null]}),w&&m==="undone"?f("div",{className:"cs-row",children:[a("\
span",{className:"cs-small cs-grow",children:`Put back the earlier ${y}. Rebuild to see it in the game.`}),a(F,{onClick:o(()=>l?.(`I put back the earlier version of ${vt(e)}. Please build the game aga\
in.`),"onClick"),size:"sm",children:"Rebuild"})]}):null]})}o(oS,"BeforeAfter");function Ub({change:e,onOpen:t}){return f("li",{"data-kind":e.kind,children:[a("span",{"aria-hidden":!0,className:"cs-b-b\
c-mark",children:rS[e.kind]??"~"}),e.image?a(Xr,{asset:e.image,onOpen:t,size:"xs"}):null,a("span",{children:e.text})]})}o(Ub,"ChangeRow");function sS({change:e,onOpen:t}){let{state:n}=dr(e.image.path,
e.image.version);return n==="none"?null:a(Ub,{change:e,onOpen:t})}o(sS,"UnlistedRow");function iS({changes:e,onOpen:t}){return a("ul",{className:"cs-b-bc-changes",children:e.map((n,r)=>a(n.unlisted?sS:
Ub,{change:n,onOpen:t},r))})}o(iS,"ChangeList");function $b({icon:e,tone:t}){return a("span",{className:t?`cs-b-bc-ico ${t}`:"cs-b-bc-ico",children:a(z,{name:e,size:13})})}o($b,"Mark");function dp({icon:e,
tone:t,lines:n,one:r=!1}){return a("ul",{className:r?"cs-b-bc-lines one":"cs-b-bc-lines",children:n.map((s,i)=>f("li",{children:[a($b,{icon:e,tone:t}),a("span",{children:s})]},i))})}o(dp,"Lines");function cs({
heading:e,wide:t=!1,children:n}){return f("div",{className:t?"cs-b-bc-wide":void 0,children:[a("span",{className:"cs-eyebrow",children:e}),n]})}o(cs,"Section");function Wb({art:e,primary:t,replay:n,play:r,
build:s,parts:i,report:l,at:c,isLast:d,line:p=!1,chatBusy:u,onOpenAsset:h,onSend:m,playLabel:g}){let[b,y]=B(!1),x=s?.state==="failed",{changes:k,edited:w}=e,{tested:v,failed:E,untested:A}=If(l),C=l?.notes??
[],M=l?.difficulty,R=i.unfinished,K=x?`Build #${s.n} didn’t finish`:l?.title??s?.title??(t?vt(t):"Done"),S=l?.summary,_=[...new Set([t,...w])].filter(Boolean),T=[[v.length,"check","ok","play-tested"],
[E.length,"close","bad","failed"],[A.length,"circle-large",null,"not tested"],[C.length,"warning","warn",C.length===1?"note":"notes"]].filter(([O])=>O),N=S||k.length||T.length||M||R||n,P=_.map(O=>a(oS,
{actions:d&&!u,alone:!s&&O===t,from:i.startedAt,onOpen:h,onSend:m,path:O,to:i.endedAt},O)),G=p&&!x;return f("div",{className:x?"cs-b-bc bad":G?"cs-b-bc line":"cs-b-bc","data-build":s?.n??void 0,children:[
x?null:r,...G?P:[],f("div",{className:"cs-b-bc-info",children:[a("b",{className:"cs-b-bc-title",title:G?K:void 0,children:K}),x?null:f("div",{className:"cs-b-bc-meta",children:[a("span",{children:[s?`\
Build #${s.n}`:null,c?yn(c):null].filter(Boolean).join(" · ")}),s?.state==="unknown"?a("span",{children:"Outcome unknown"}):null,R?a("span",{className:"cs-b-bc-unfinished",children:"Unfinished"}):null,
g]}),x&&i.buildFailed?a("pre",{className:"cs-b-cmd",children:i.buildFailed}):null,r&&i.note?a("p",{className:"cs-b-bc-note",children:i.note}):null,...G?[]:P,T.length?a("ul",{className:"cs-b-bc-counts",
children:T.map(([O,q,$,J])=>f("li",{children:[a($b,{icon:q,tone:$}),a("b",{children:O}),a("span",{children:J})]},J))}):null,x&&d&&!u?a("div",{className:"cs-row",children:a(F,{onClick:o(()=>m?.("The bu\
ild failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${ae} to fix it`})}):null,N?f("button",{"aria-expanded":b,className:"cs-b-link cs-b-bc-more",onClick:o(
()=>y(!b),"onClick"),type:"button",children:["Details",a(z,{name:b?"chevron-down":"chevron-right",size:11})]}):null]}),b?f("div",{className:"cs-b-bc-details",children:[S?a("p",{className:"cs-b-bc-sum \
cs-b-bc-wide",children:S}):null,R?f("div",{className:"cs-b-bc-unfinished-why cs-b-bc-wide",children:[a("span",{className:"cs-eyebrow",children:"Unfinished"}),...[R.reason,R.notCurrent,...R.notVerified].
filter(Boolean).map((O,q)=>a("p",{children:O},q))]}):null,k.length?a(cs,{heading:k.every(O=>O.kind==="added")?"Made":"Changed",wide:!0,children:a(iS,{changes:k,onOpen:h})}):null,n?a("div",{className:"\
cs-b-bc-wide",children:n}):null,v.length?a(cs,{heading:"Play-tested",wide:!0,children:a(dp,{icon:"check",lines:v,tone:"ok"})}):null,E.length?a(cs,{heading:"Failed",wide:!0,children:a(dp,{icon:"close",
lines:E,tone:"bad"})}):null,A.length?a(cs,{heading:"Not tested",children:a(dp,{icon:"circle-large",lines:A,one:!0})}):null,C.length?a(cs,{heading:"You might notice",children:C.map((O,q)=>a("p",{children:O},
q))}):null,M?a(cs,{heading:"Difficulty",children:a("p",{children:M})}):null]}):null]})}o(Wb,"BuildCard");function qb({stored:e,suggestions:t}){return!e||!t?.length?null:a("div",{className:"cs-b-next-s\
teps",children:t.map(n=>a("button",{className:"cs-b-sugg-chip",onClick:o(()=>$o(e,n),"onClick"),type:"button",children:n},n))})}o(qb,"NextSteps");function Hb({frames:e,onOpen:t}){let[n,r]=B(0),[s,i]=B(!1),l=Math.min(n,e.length-1),c=e[l],{state:d}=Wt(c.path,c.version),p=l===e.length-1;return D(()=>{if(!s||d==="loading")return;if(d==="none"){i(!1);
return}let u=setTimeout(()=>{l+1<e.length?r(l+1):i(!1)},350);return()=>clearTimeout(u)},[s,l,e.length,d]),f("div",{className:"cs-b-replay",children:[a(Xr,{asset:c,onOpen:t,size:"lg"}),f("div",{className:"\
cs-col",children:[a("b",{children:"Playtest"}),d==="none"?a("span",{className:"cs-faint cs-small",children:"Frame unavailable"}):null,e.length>1?f("div",{className:"cs-col",children:[a("span",{className:"\
cs-faint cs-small",children:`Frame ${l+1} of ${e.length}`}),a("input",{"aria-label":"Playtest frame",max:e.length,min:1,onChange:o(u=>{i(!1),r(Number(u.target.value)-1)},"onChange"),type:"range",value:l+
1}),f("button",{className:"cs-b-link",onClick:o(()=>{!s&&p&&r(0),i(!s)},"onClick"),type:"button",children:[a(z,{name:s?"debug-pause":"play",size:12}),s?"Pause":l>0&&!p?"Resume":"Replay frames"]})]}):null]})]})}
o(Hb,"FrameReplay");function Yb({helper:e,now:t}){let n=Yn(e,t),r=og(e),s=[e.model?["Model",nt(e.model).name]:null,n!=null?[e.status==="working"?"Running":"Took",Ar(n)]:null].filter(Boolean);return f("div",{className:"cs\
-b-hp-card",role:"tooltip",children:[a("span",{className:"cs-b-hp-title",children:e.title}),s.length?a("dl",{children:s.flatMap(([i,l])=>[a("dt",{children:i},`t${i}`),a("dd",{children:l},`d${i}`)])}):
null,r.length?a("pre",{children:r.join(`
`)}):null]})}o(Yb,"HelperCard");function bl({helper:e,now:t,selected:n=!1,onOpen:r=null,card:s=!0,title:i=e.title,line:l=rg(e),time:c=null}){let[d,p]=B(!1),u=ol[e.status];return f("div",{className:"cs-b-hp-item",onMouseEnter:o(()=>p(
!0),"onMouseEnter"),onMouseLeave:o(()=>p(!1),"onMouseLeave"),children:[f("button",{"aria-pressed":n,className:"cs-b-hp-row",onBlur:o(()=>p(!1),"onBlur"),disabled:!r,onClick:r??void 0,onFocus:o(()=>p(!0),
"onFocus"),type:"button",children:[a(oo,{model:e.model,status:e.status}),f("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:i}),l?a("span",{className:"cs-b-hp-li\
ne",children:l}):null]}),u?a("span",{className:"cs-b-hp-word","data-status":e.status,children:u}):null,a("span",{className:"cs-b-hp-time",children:c??Ar(Yn(e,t))}),a("span",{className:"cs-b-hp-chev",children:a(
z,{name:"chevron-right",size:12})})]}),d&&s?a(Yb,{helper:e,now:t}):null]})}o(bl,"HelperRow");function aS({helpers:e}){let t=o(s=>e.filter(i=>i.status===s).length,"count"),n=t("working"),r=[[t("done"),"finished"],[t("failed"),"failed"],[t("stopped"),"stopped"]].filter(([s])=>s).map(([s,i])=>`${s}\
 ${i}`).join(" · ");return a("span",{className:"cs-b-hp-sum",children:n?f("span",{children:[a("b",{children:`${n} working`}),r?` · ${r}`:""]}):r})}o(aS,"Summary");function Qb({helpers:e,stored:t,picked:n=null}){
let[r,s]=B(!1),i=e.some(d=>d.status==="working"),l=Jt(i),c=e.map(d=>a(bl,{helper:d,now:l,onOpen:o(()=>Ra(t,d),"onOpen"),selected:d===n},d.key));return f("div",{className:"cs-b-hp-group","data-settled":i?
void 0:"true",children:e.length===1?c:[f("button",{"aria-expanded":r,className:"cs-b-hp-head",onClick:o(()=>s(!r),"onClick"),type:"button",children:[a("span",{className:"cs-b-hp-stack",children:e.map(
d=>a(oo,{model:d.model,status:d.status},d.key))}),f("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:`${e.length} helpers`}),a(aS,{helpers:e})]}),a("span",{className:"\
cs-b-hp-time",children:Ar(sg(e,l))}),a("span",{className:"cs-b-hp-chev",children:a(z,{name:r?"chevron-up":"chevron-down",size:12})})]},"head"),...r?c:[]]})}o(Qb,"HelperGroup");function Vb({notice:e,at:t,stored:n}){let s=`${e.count>1?"Helpers finished":"Helper finished"}${e.title?`: ${e.title}`:""}`;return a("div",{className:"cs-b-hp-group cs-b-hp-notice",children:a(bl,{card:!1,
helper:{model:e.helper?.model??null,status:e.outcome,title:s,tail:[]},line:e.line??"",now:0,onOpen:e.helper&&n?()=>Ra(n,e.helper):null,time:yn(t),title:s})})}o(Vb,"HelperNotice");function Jb({helpers:e,stored:t}){let[n,r]=B(!1),s=e.map(l=>l.id).filter(Boolean),i=o(async()=>{r(!0);try{await _a(t,s)}finally{r(!1)}},"stop");return f("div",{className:"cs-b-hp-wait",children:[a("i",
{className:"cs-b-spin"}),a("span",{children:`Waiting on ${e.length} ${e.length===1?"helper":"helpers"}`}),s.length?a(F,{disabled:n,onClick:o(()=>{i()},"onClick"),size:"sm",variant:"outline",children:"\
Stop"}):null]})}o(Jb,"HelperWaiting");var lS="800px 0px",Xb=new WeakMap;function cS(e,t){let n=e.closest(".cs-b-tx"),r=Xb.get(n);if(!r){let s=new Map;r={targets:s,observer:new IntersectionObserver(i=>{for(let l of i)l.isIntersecting&&s.get(
l.target)?.()},{root:n,rootMargin:lS})},Xb.set(n,r)}return r.targets.set(e,t),r.observer.observe(e),()=>{r.targets.delete(e),r.observer.unobserve(e)}}o(cS,"whenNear");function Zb(){let e=L(null),[t,n]=B(
typeof IntersectionObserver!="function");return D(()=>t||!e.current?void 0:cS(e.current,()=>n(!0)),[t]),[e,t]}o(Zb,"useNearView");var dS=o(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===!1,"moves");function ex(e){let[t,n]=B({shown:e,moved:!1,closing:!1});return t.shown!==e&&n({shown:e,moved:!0,closing:!e&&
dS()}),{drawn:e||t.closing,moved:t.moved,onTransitionEnd:o(r=>{r.target===r.currentTarget&&n(s=>({...s,closing:!1}))},"onTransitionEnd")}}o(ex,"useFoldBody");var xl="cs-b-fold";function pS({text:e}){let t=L(null),[n,r]=B(!1),[s,i]=B(!1),l=L(""),c=o(()=>i(t.current.scrollHeight>2*parseFloat(window.getComputedStyle(t.current).lineHeight)),"measure");me(()=>{
(!s||!e.startsWith(l.current))&&c(),l.current=e},[e]),me(()=>_t(c,t.current),[]);let d=o(()=>{t.current.dispatchEvent(new window.CustomEvent(xl,{bubbles:!0,detail:{closing:n}})),r(!n)},"flip");return a(
"span",{...s?{"aria-expanded":n,onClick:o(()=>{window.getSelection().isCollapsed&&d()},"onClick"),onKeyDown:o(h=>{(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),d())},"onKeyDown"),role:"button",tabIndex:0}:
{},className:"cs-b-said-text","data-open":n?"true":"false",ref:t,children:e})}o(pS,"Thought");function yl({item:e,thought:t,root:n,onOpenAsset:r}){return a("div",{className:t?"cs-b-tool cs-b-thought":
"cs-b-tool cs-b-note",children:f("div",{className:"cs-b-tool-line cs-b-said",children:[a("span",{className:"cs-b-ico",children:a(z,{name:t?"thinking":"comment",size:12})}),t?a(pS,{text:e.text.trim()}):
a(Ht,{featuredPaths:[],item:e,onOpenAsset:r,root:n})]})})}o(yl,"Said");function uS({item:e}){let t=e.answers??(e.answered&&e.answered!=="answered"&&e.answered!=="answered elsewhere"?[e.answered]:[]);return f(
"div",{className:"cs-b-tool","data-state":"done",children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:a(z,{name:"check",size:12})}),a("span",{className:"cs-b\
-tool-name",children:e.kind==="approval"?"You answered an approval":"You answered"})]}),t.length?a("div",{className:"cs-b-chips",children:t.map((n,r)=>a("span",{className:"cs-b-chip",children:String(n).
replace(fl,"")},r))}):null]})}o(uS,"Answered");function ao({at:e,since:t,children:n}){return f("div",{className:"cs-b-tr",children:[a("span",{className:"cs-b-tr-at",children:e&&t?Ls(e-t):""}),n]})}o(ao,
"TraceRow");function mS({assets:e}){let t=e.slice(-4);return a("span",{"aria-hidden":!0,className:"cs-b-stack",children:t.map(n=>a("span",{className:"cs-b-stack-i",children:a(uh,{asset:n})},`${n.path}\
#${n.version}`))})}o(mS,"AssetStack");function mi({parts:e,live:t,startedAt:n,endedAt:r,status:s,root:i,onOpenAsset:l,foldKey:c=null,folded:d=!1}){let p=Eo(),[u,h]=Zs(c&&`fold:${c}`,null),m=u?.live===
t?u.shown:t&&!d,g=ex(m&&e.entries.length>0),b=L(null),y=L(!1);me(()=>{let K=b.current?.parentElement.nextElementSibling;!m&&y.current&&(y.current=!1,b.current.focus()),K&&(K.inert=!m)},[m]);let x=e.steps.
length,k=t?Date.now()-4e3:null,w=t?a("i",{className:"cs-b-spin"}):a(z,{name:s==="interrupted"?"debug-stop":s==="error"?"error":"check",size:12}),v=n&&r?Oo(r-n):null,E=t?e.running?at(e.running)[0]:"Wor\
king…":s==="interrupted"?"Stopped":null,A=x?`${x} ${x===1?"step":"steps"}`:t?null:e.entries.every(K=>K.type==="thought")?"Thought":"Activity",C=new Map;for(let K of e.assets){let S=C.get(K.version)??
[];S.push(K),C.set(K.version,S)}let M=Xa(e,i),R=g.drawn?e.entries.map((K,S)=>K.type==="step"?a(ao,{at:K.tool.startedAt,since:n,children:a(ro,{assets:C.get(K.tool.id)??[],freshFrom:k,named:!0,onOpenAsset:l,
tool:K.tool})},K.tool.id??`step${S}`):a(ao,{at:K.item.at,since:n,children:K.type==="asked"?a(uS,{item:K.item}):a(yl,{item:K.item,onOpenAsset:l,root:i,thought:K.type==="thought"})},`${K.type}${S}`)):null;
return f("div",{className:`cs-b-wk${t?" live":""}`,"data-open":m?"true":"false",children:[f("div",{className:"cs-b-wk-row",children:[f("button",{"aria-expanded":m,title:m?"Hide steps":"Show steps",className:"\
cs-b-wk-head",ref:b,onClick:o(()=>h({live:t,shown:!m}),"onClick"),type:"button",children:[a("span",{className:`cs-b-ico ${s??""}`,children:w}),E?a("b",{children:E}):null,A?a("span",{children:A}):null,
t?a("span",{className:"cs-b-dur",children:a(Go,{since:n})}):v?a("span",{className:"cs-b-dur",children:v}):null,a(z,{name:m?"chevron-down":"chevron-right",size:12})]}),M.length&&!m?f("button",{"aria-la\
bel":`See the ${M.length===1?"picture":`${M.length} pictures`} this made`,className:"cs-b-wk-assets",id:p,onClick:o(K=>l?.(M[0],K.currentTarget),"onClick"),type:"button",children:[a(mS,{assets:M}),a("\
span",{children:`${M.length} ${M.length===1?"asset":"assets"}`})]}):null]}),g.drawn?a("div",{className:g.moved?"cs-b-wk-fold moved":"cs-b-wk-fold","data-open":m?"true":"false",onBlur:o(()=>y.current=!1,
"onBlur"),onFocus:o(()=>y.current=!0,"onFocus"),onTransitionEnd:g.onTransitionEnd,children:a("div",{children:a("div",{className:"cs-b-wk-body",children:R})})}):null]})}o(mi,"Worked");function tx({user:e,notice:t=null,stored:n}){return e.notice?a(Vb,{at:e.at,notice:t??e.notice,stored:n}):f("div",{className:"cs-b-user",children:[e.attachments?.length?a("div",{className:"cs-b-chips",
children:e.attachments.map(r=>a(Oa,{item:r},ur(r)))}):null,a("span",{children:e.text})]})}o(tx,"UserMessage");function fS({turn:e,live:t,turnStartedAt:n=null,previousModel:r=null,chatBusy:s,latestBuild:i,
build:l=null,game:c,root:d,ctx:p,stored:u,playerOpen:h,onPlay:m,onClosePlayer:g,onFrame:b,onOpenAsset:y,onSend:x,isLast:k,helpers:w=null,pickedHelper:v=null}){let E=w?.helpers??[],A=qh(no(e,d),w?.stepIds??
[]),C=E.filter(Ae=>Ae.status==="working"&&(Ae.waited||!t)),M=e.user,R=A.end,K=R?.at??null,S=t||e.items.length>0,_=M?.at??R?.startedAt??null,T=Le(vr).quiet,N=t||!T&&A.entries.length>0,P=R?.status==="co\
mplete"&&l?.state==="failed"?"error":R?.status??null,G=A.report,O=!t&&(l||G),q=t?null:jb(A,d),$=l?.state==="failed"?null:q?.primary,J=A.frames,H=J.at(-1)??null,ee=[...A.assets];for(let Ae of[...J,...oi(
A.replies,d),...q?.changes.map(Ie=>Ie.image)??[]])Ae&&!ee.some(Ie=>Ie.path===Ae.path&&Ie.version===Ae.version)&&ee.push(Ae);M?.text&&ee.forEach((Ae,Ie)=>{ee[Ie]={...Ae,ask:M.text}});let V=L(null);V.current=
{assets:ee,ask:M?.text};let Q=ye((Ae,Ie)=>{let{assets:Je,ask:qe}=V.current,je=Je.findIndex(lt=>lt.path===Ae.path&&lt.version===Ae.version);je===-1?y([...Je,{...Ae,ask:qe}],Je.length,Ie):y(Je,je,Ie)},[
y]),oe=h&&!s,[le,re]=Zb(),Re=!t&&l?.state!=="failed"&&!$&&H?a(Hb,{frames:J,onOpen:Q}):null,j=$?l?[]:[$]:Re?J.map(Ae=>Ae.path):[],U=null,X=null;i&&c&&(s?X=O?a("span",{children:`Playable again when ${ae}\
 finishes`}):null:oe?U=a(ls,{build:l,ctx:p,game:c,note:A.note,onClose:g,onFrame:b,report:G,stored:u},`player:${c.id}`):Kn(c)?U=a(io,{game:c,onPlay:m,state:"ready"}):U=a(io,{game:c,state:"unplayable"}));
let se=oe||O||$?null:U,ge=O||$?a(Wb,{art:q,primary:$,replay:Re,play:oe?null:U,at:K,build:l,chatBusy:s,isLast:k,line:!!l&&!i,onOpenAsset:Q,onSend:x,parts:{...A,startedAt:_??null,endedAt:R?.at??null},playLabel:X,
report:G}):Re,be=A.outro.map((Ae,Ie)=>a(Ht,{item:Ae,featuredPaths:j,onOpenAsset:Q,root:d},`o${Ie}`)),We=f("section",{className:"cs-b-turn","data-live":t||void 0,"data-turn":e.key,ref:le,children:[M?a(
tx,{notice:w?.notice,stored:u,user:M}):null,...e.items.filter(Ae=>Ae.kind==="user"&&Ae.followup).map((Ae,Ie)=>a(tx,{user:Ae},Ae.submission??`followup${Ie}`)),S?f("div",{className:"cs-b-her",children:[
M?.model&&r&&(M.model!==r.model||(M.effort??"")!==(r.effort??""))?a("div",{className:"cs-b-who",children:`${nt(M.model).name}${M.effort?` · ${es(M.effort)}`:""}`}):null,...A.intro.map((Ae,Ie)=>a(Ht,{
item:Ae,featuredPaths:j,onOpenAsset:Q,root:d},`i${Ie}`)),N?a(mi,{endedAt:R?.at??null,folded:T,foldKey:u&&`${u}:${e.key}`,live:t,onOpenAsset:Q,parts:A,root:d,startedAt:_??n??(t?Date.now():null),status:P},
"worked"):null,E.length?a(Qb,{helpers:E,picked:v,stored:u},"helpers"):null,C.length?a(Jb,{helpers:C,stored:u},"waiting"):null,...be,ge,oe?U:null,se&&A.note?f("div",{className:"cs-b-bc",children:[se,a(
"div",{className:"cs-b-bc-info",children:a("p",{className:"cs-b-bc-note",children:A.note})})]}):se,...A.errors.map((Ae,Ie)=>f("div",{className:"cs-b-card bad",children:[f("div",{className:"cs-row",children:[
a(z,{name:"error",size:14}),a("b",{children:"Something went wrong"})]}),a("p",{className:"cs-small",children:Ae.text}),k&&!s&&Ae.resend?a("div",{className:"cs-row",children:a(F,{onClick:o(()=>x(Ae.resend.
text,Ae.resend.shown,Ae.resend.attachments??[]),"onClick"),size:"sm",variant:"outline",children:"Try again"})}):null]},`e${Ie}`)),A.buildFailed&&!t&&!O?f("div",{className:"cs-b-card bad",children:[f("\
div",{className:"cs-row",children:[a(z,{name:"error",size:14}),a("b",{children:"The build failed"})]}),a("p",{className:"cs-small",children:A.buildFailed}),k&&!s?a("div",{className:"cs-row",children:a(
F,{onClick:o(()=>x("The build failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${ae} to fix it`})}):null]}):null,R?.status==="interrupted"&&k&&!s?f("div",{
className:"cs-b-stopped",children:[a("span",{children:"You stopped it here. Nothing is lost, and the last build still plays."}),a(F,{onClick:o(()=>x("Please carry on where you left off."),"onClick"),size:"\
sm",variant:"outline",children:"Carry on"})]}):null,k&&!s&&!t?a(qb,{stored:u,suggestions:G?.suggestions}):null]}):null]});return a(fd.Provider,{value:!re,children:We})}o(fS,"TurnView");var hS=o((e,t)=>e.
length===t.length&&e.every((n,r)=>n===t[r]),"sameItems"),nx=or(fS,(e,t)=>hS(e.turn.items,t.turn.items)&&e.turn.user===t.turn.user&&e.live===t.live&&e.turnStartedAt===t.turnStartedAt&&e.previousModel?.
model===t.previousModel?.model&&e.previousModel?.effort===t.previousModel?.effort&&e.chatBusy===t.chatBusy&&e.latestBuild===t.latestBuild&&e.build===t.build&&e.isLast===t.isLast&&e.playerOpen===t.playerOpen&&
e.root===t.root&&e.stored===t.stored&&e.helpers===t.helpers&&e.pickedHelper===t.pickedHelper&&(!t.latestBuild||e.game===t.game)&&e.onFrame===t.onFrame&&e.onOpenAsset===t.onOpenAsset);var ds=40,rx=o(e=>e.scrollHeight-e.scrollTop-e.clientHeight<64,"atEnd");function ox({ctx:e,chat:t,stored:n,game:r,playerOpen:s,onPlay:i,onClosePlayer:l,onFrame:c,onSend:d,empty:p,focusTurn:u=null,onFocusHandled:h}){
let m=Le(vr),g=t?.items??[],b=ce(()=>Hn(g),[g]),y=L(new Map),x=ce(()=>{let U=new Map;for(let X of Ja(b)){let se=JSON.stringify(X),ge=y.current.get(X.key),be=ge&&ge.sig===se?ge.build:X;y.current.set(X.
key,{sig:se,build:be}),U.set(X.index,be)}return U},[b]),k=L(new Map),w=ce(()=>{let U=new Map;for(let[X,se]of el(b,t?.helpers)){let ge=JSON.stringify(se),be=k.current.get(X);k.current.set(X,be&&be.sig===
ge?be:{sig:ge,bundle:se}),U.set(X,k.current.get(X).bundle)}return U},[b,t?.helpers]),v=te(Wo),E=ce(()=>v?.stored===n?tl(w,v):null,[w,v,n]),A=Le(Ft),C=L(null),M=L(!0),[R,K]=B(!1),[S,_]=B(()=>cp(n,b,ds)??
ds),T=L(!1),[N,P]=B(null),G=!!t?.busy;me(()=>{let U=cp(n,b,ds);T.current=U!==null,M.current=U===null,_(U??ds),K(U!==null),P(null)},[n]),me(()=>{Fb(g)||Lb(C.current)},[n,S]);let O=L(null);me(()=>{let U=C.
current;U&&(T.current?(T.current=!1,Gb(n,U),$()):O.current!=null?(U.scrollTop=U.scrollHeight-O.current,O.current=null):M.current?U.scrollTop=U.scrollHeight:K(!0))},[g,t?.queued,S]);let q=L(null),$=o(()=>{
q.current=Db(C.current)},"noteReading");D(()=>{let U=C.current,X=U?.firstElementChild;if(!X||typeof ResizeObserver!="function")return;let se=new ResizeObserver(()=>{let be=q.current;O.current==null&&(M.
current?U.scrollTop=U.scrollHeight:be?.node.isConnected&&(U.scrollTop+=be.node.getBoundingClientRect().top-U.getBoundingClientRect().top-be.offset,M.current=!!be.closing&&rx(U),K(We=>We&&!M.current)))}),
ge=o(be=>{M.current=!1,q.current={...be.detail,node:be.target,offset:be.target.getBoundingClientRect().top-U.getBoundingClientRect().top}},"hold");return se.observe(X),U.addEventListener(xl,ge),()=>{se.
disconnect(),U.removeEventListener(xl,ge)}},[n]);let J=o(()=>{let U=C.current;U&&(M.current=rx(U),$(),Ob(n,U,M.current),M.current&&R&&K(!1))},"onScroll"),H=o(()=>{let U=C.current;M.current=!0,K(!1),U?.
scrollTo?.({behavior:"smooth",top:U.scrollHeight})},"jump"),[ee,V]=B(null);D(()=>{if(!u)return;let U=b.findIndex(se=>se.key===u.key);if(U===-1)return;if(U<b.length-S){_(b.length-U);return}let X=C.current?.
querySelector?.(`[data-turn="${u.key}"]`);X&&(h(null),M.current=!1,X.scrollIntoView?.({block:"start"}),$(),V({node:X}))},[u,S,b,h]),D(()=>{if(!ee)return;let{node:U}=ee;U.setAttribute("data-flash","tru\
e");let X=setTimeout(()=>U.removeAttribute("data-flash"),1600);return()=>{clearTimeout(X),U.removeAttribute("data-flash")}},[ee]);let Q=ye((U,X,se)=>P({assets:U,index:X,opener:se}),[]),oe=ce(()=>{for(let U=b.
length-1;U>=0;U-=1)if(zh(b[U]))return U;return-1},[b]),le=Math.max(0,b.length-S),re=b.length-1,Re=ce(()=>{let U=[],X=null;return b.forEach((se,ge)=>{U[ge]=X,se.user?.model&&(X={model:se.user.model,effort:se.
user.effort??""})}),U},[b]),j=nl(t);return a(ii.Provider,{value:j,children:f("div",{className:"cs-b-txwrap",children:[a("div",{className:"cs-b-tx",onScroll:J,ref:C,children:f("div",{className:"cs-b-co\
l",children:[le>0?a("div",{className:"cs-b-earlier",children:a(F,{onClick:o(()=>{let U=C.current;O.current=U?U.scrollHeight-U.scrollTop:null,_(X=>X+ds)},"onClick"),size:"sm",variant:"ghost",children:`\
Show ${Math.min(le,ds)} earlier messages`})},"earlier"):null,b.length?null:p,...b.slice(le).map((U,X)=>{let se=le+X;return a(nx,{build:x.get(se)??null,chatBusy:G,ctx:e,game:se===oe?r:null,isLast:se===
re,helpers:w.get(U.key)??null,pickedHelper:w.get(U.key)?.helpers.includes(E)?E:null,latestBuild:se===oe,live:G&&se===re,turnStartedAt:G&&se===re?t?.turnStartedAt??null:null,previousModel:Re[se]??null,
onClosePlayer:l,onFrame:c,onOpenAsset:Q,onPlay:i,onSend:d,playerOpen:se===oe&&s,root:A,stored:n,turn:U},U.key)}),..._d(t).map((U,X)=>f("div",{className:"cs-b-user queued",children:[a("span",{className:"\
cs-b-qlabel",children:t.lost?.length?"Waiting · sent when you continue":`Queued · ${ae} reads this when it finishes`}),a("span",{children:U.text})]},`q${X}`)),t?.lost?.length&&!G?a(gS,{chat:t,stored:n},
"lost"):null,oe===-1&&(s||Kn(r))&&b.length&&!G?a("div",{className:"cs-b-her",children:s?a(ls,{ctx:e,game:r,note:null,onClose:l,onFrame:c,stored:n},`player:${r.id}`):a(io,{game:r,onPlay:i,state:"ready"})}):
null,m.tail]})}),R?f("button",{className:"cs-b-jump",onClick:H,type:"button",children:[a(z,{name:"arrow-down",size:12}),"Latest"]}):null,N?a(Ib,{assets:N.assets,chat:t,ctx:e,game:r,index:N.index,onClose:o(
()=>P(null),"onClose"),onIndex:o(U=>P(X=>({...X,index:U})),"onIndex"),onSend:n?(...U)=>vb(n,...U):null,opener:N.opener,root:A,stored:n,turns:b}):null]})})}o(ox,"Transcript");function gS({chat:e,stored:t}){
let n=_d(e).length,r=xa();return f("div",{className:"cs-b-card warn",children:[f("div",{className:"cs-row",children:[a(z,{name:"debug-pause",size:14}),a("b",{children:`${ae} stopped partway through`})]}),
a("p",{className:"cs-small",children:`Hermes restarted while ${ae} was working, so its last turn did not finish. What it already made is kept. ${n?`Continue to send your ${n===1?"waiting message":`${n}\
 waiting messages`}.`:`Continue to have ${ae} pick up where it stopped.`}`}),e.lostFailure?a("p",{className:"cs-small",children:e.lostFailure}):null,a("div",{className:"cs-row",children:a(F,{disabled:!!(e.
resuming||r),onClick:o(()=>{ah(t)},"onClick"),size:"sm",children:e.resuming?"Continuing…":"Continue"})})]})}o(gS,"LostTurnCard");function sx({state:e,mountedGame:t,leave:n},r,s,i){let l=r?.id,c=te(t),d=ye(v=>t.set(v?l:null),[t,l]),{openFor:p,since:u,capture:h}=te(e),m=te(u),g=te(Po),b=g[l],y=b?.fromHistory?b:null;D(()=>{h()},[h,
y]),D(()=>{if(!l||s?.busy||s?.opening)return;let v=e.get(),E=b&&b.seq>(v.seen[l]?.seq??0),A=v.startedChat&&[b?.sessionId,b?.conversationId].some(M=>M===v.startedChat||Lt.get(M)===v.startedChat),C=Number.
isFinite(b?.t)?typeof m=="number"&&b.t>m:!y&&m!==void 0;v.since===u&&E&&(A||C)&&e.set({...v,openFor:l,seen:g})},[e,l,g,b,y,u,m,s?.busy,s?.opening]);let x=m!==void 0,k=i&&!s?.busy&&!s?.opening&&!s?.missing&&
!s?.failure;return{playerOpen:!!(x&&k&&l&&p===l&&Kn(r,c===l)),onFrame:d,onPlay:o(()=>l&&e.set({...e.get(),openFor:l}),"onPlay"),onClosePlayer:o(()=>n(()=>e.set({...e.get(),openFor:null,seen:Po.get()})),
"onClosePlayer")}}o(sx,"useInlinePlayer");function ix(e,t,n){let[r]=B(()=>t!==null?t:ze(e,"buildSelected","new")||"new"),s=t??r;return D(()=>{if(t===null){n(s);return}Ke(e,"buildSelected",t)},[e,n,s,t]),s}o(ix,"useBuildSelection");function ax({backendReady:e,changePending:t,ctx:n,games:r,loaded:s,localPending:i,onLibraryChanged:l,onSelect:c,pendingGames:d,playerVisit:p,selection:u,unavailable:h}){let m=te(Ce),g=te(hr),[b,y]=B({
bound:{},released:{}}),x=ix(n,u,c),k=ce(()=>r.map(ne=>{let we=ne.session&&b.released[ne.id]!==ne.session.storedId?ne.session:null,de=b.bound[ne.id],ie=we?.storedId,ue=(!ie||ie===de?.replaces?de?.stored:
null)??ie??null;return{...ne,session:we,title:ne.displayTitle||ne.title,buildSession:ue}}),[r,b.bound,b.released]),w=ce(()=>[...Array.isArray(d)?d:[],...i.filter(ne=>!(d??[]).some(we=>we.storedId===ne.
storedId))].filter(ne=>!k.some(we=>we.buildSession===ne.storedId)),[d,i,k]),v=x.startsWith("pending:")?x.slice(8):null,E=v?k.find(ne=>ne.buildSession===v):null;D(()=>{E&&c(E.id)},[E?.id]),D(()=>{w.some(
ne=>m[ne.storedId]?.busy===!1)&&l()},[w.map(ne=>m[ne.storedId]?.busy).join(",")]);let A=E??k.find(ne=>ne.id===x)??null,C=w.find(ne=>ne.storedId===v)??null,M=x!=="new"&&!A&&!C,R=s&&M&&!v&&h.includes(x),
K=s&&M&&(v?!m[v]?.busy:!R),S=M&&(!s||!v),_=o(ne=>{e&&p.choose(ne===x?null:()=>c(ne))},"select");D(()=>{K&&_("new")},[K,x]),D(()=>(Na.set(A?.id??null),()=>Na.set(null)),[A?.id]);let T=!!(A?.session&&A.
session.thisProfile===!1),N=T?null:A?.buildSession??C?.storedId??null,P=N?m[N]:null,[G,O]=B({}),q=A&&N&&G[A.id]===N?N:null,$=!!(A&&!T&&(!N||q));D(()=>{O(ne=>{let we=Object.entries(ne).filter(([de,ie])=>k.
some(ue=>ue.id===de&&ue.buildSession===ie));return we.length===Object.keys(ne).length?ne:Object.fromEntries(we)})},[k]);let[J,H,ee]=$d(n,x==="new"||$),V=g.has(A?.id),Q=!!(P?.opening||N&&!$&&!P?.runtime&&
!P?.failure&&!P?.missing&&!P?.deleted);D(()=>{N&&P?.runtime&&th(N,P.runtime)},[N]),D(()=>{!N||P?.runtime||P?.opening||P?.failure||P?.deleted||(A?.session?.storedId===N&&A.session.exists===!1?Ne(N,ne=>ne.
missing?ne:{...ne,missing:!0}):Da(N,A?.id))},[N,P?.runtime]),D(()=>{N&&P&&!P.busy&&(P.lastCompleteAt??0)>(P.seenAt??0)&&Ne(N,ne=>({...ne,seenAt:Date.now()}))},[N,P?.lastCompleteAt,P?.busy]);let oe=sx(
p,A,P,!S&&!T),le=o(()=>Ct()?(I.notify({kind:"warning",message:Zt}),!0):!1,"refuseWhileUpdating"),re=o(async({idea:ne,name:we,plan:de})=>{if(le())return!1;let ie=null;try{ie=await Id(we.trim()||"New ga\
me",J);let ue=await En({action:"start",stored:ie,name:we.trim()||null,plan:de}),st=await td(ie,ue?.pending?.createdAt);if(!await Vr(ie,ne.trim(),ne.trim(),[],{mustLand:!0}))return En({action:"cancel",
stored:ie}).catch(()=>{}),Ct()||I.notify({kind:"error",message:"Could not start the conversation: Hermes did not take the first message."}),!1;let Ge={storedId:ie,name:we.trim()||null,createdAt:Date.now()/
1e3};return t(Ue=>[...Ue,Ge]),p.accept(st,()=>c(`pending:${ie}`)),l(),!0}catch(ue){return I.notify({kind:"error",message:`Could not start the conversation: ${he(ue).message}`}),ie&&En({action:"cancel",
stored:ie}).catch(()=>{}),!1}},"startGame"),Re=o(async ne=>{try{await En({action:"cancel",stored:ne.storedId})}catch(we){I.notify({kind:"error",message:`Could not discard it: ${he(we).message}`});return}
t(we=>we.filter(de=>de.storedId!==ne.storedId)),_("new"),l()},"discard"),j=$?null:N,U=j?P:null,X=U?.unsettled?null:U?.items??null,se=b.bound[A?.id],ge=se&&se.stored===N?se.replaces??A.id:N??A?.id??"",
be=L(null);(!U?.busy||be.current===null)&&(be.current=X);let We=ce(()=>Ja(Hn(be.current??[])),[be.current]),Ae=o(async(ne,we=[],de=ne,ie)=>{if(le())return!1;let ue=p.state.get().capture();if(!$)return ue&&
await ue,N?Vr(N,ne,de,we,ie):!1;let{id:st,title:Ge}=A;if(hr.get().has(st))return!1;hr.set(new Set([...hr.get(),st]));try{let Ue=await Id(Ge,J);return le()?!1:(await Promise.all([En({action:"bind",game:st,
stored:Ue,...q?{replace:q}:{}}),ue]),y(Vt=>({...Vt,bound:{...Vt.bound,[st]:{stored:Ue,replaces:N}}})),l(),await Vr(Ue,ne,de,we,ie))}catch(Ue){return I.notify({kind:"error",message:`Could not start the\
 conversation: ${he(Ue).message}`}),!1}finally{hr.set(new Set([...hr.get()].filter(Ue=>Ue!==st)))}},"send"),Ie=o(()=>{A&&N&&P?.missing&&!hr.get().has(A.id)&&O(ne=>({...ne,[A.id]:N}))},"startOver"),Je=o(
async ne=>{let we=ne?.buildSession;if(we){try{await En({action:"unbind",game:ne.id,stored:we})}catch(de){I.notify({kind:"error",message:`Could not stop editing ${ne.title}: ${he(de).message}`});return}
Ye("session.set_hidden",{session_id:we,hidden:!1}).catch(de=>console.warn("[hermretro] could not show the old conversation in the sidebar:",he(de).message)),y(de=>{let ie={...de.bound};return delete ie[ne.
id],{...de,bound:ie,released:{...de.released,[ne.id]:we}}}),x===ne.id&&_("new"),l()}},"stopEditing"),qe=L({key:"",value:{}}),je=ce(()=>{let ne={};for(let[de,ie]of Object.entries(m))ne[de]={busy:!!ie?.
busy,waiting:!!ie?.items?.some(ue=>(ue.kind==="clarify"||ue.kind==="approval")&&!ue.answered),unread:de!==N&&(ie?.lastCompleteAt??0)>(ie?.seenAt??0)};let we=JSON.stringify(ne);return we!==qe.current.key&&
(qe.current={key:we,value:ne}),qe.current.value},[m,N]),lt=A?.title??C?.name??(S?"Build":"New game"),et=ce(()=>Sf(k,w,je,x),[k,w,je,x]),At=ce(()=>k.filter(ne=>!ne.buildSession&&ne.id!==x),[k,x]);return D(
()=>{if(!e)return;let ne=o(we=>{if(!(we.ctrlKey||we.metaKey)||we.altKey||we.shiftKey||!/^[1-9]$/.test(we.key))return;let de=et[Number(we.key)-1];de&&(we.preventDefault(),_(de.key))},"onKey");return window.
addEventListener("keydown",ne),()=>window.removeEventListener("keydown",ne)},[et,e]),{builds:We,composerKey:ge,discard:Re,draftOptions:ee,draftPick:J,elsewhere:T,entries:et,fresh:$,game:A,inlinePlayer:oe,
library:At,opening:Q,pendingItem:C,refuseWhileUpdating:le,select:_,selected:x,send:Ae,setDraftPick:H,shownChat:U,shownStored:j,startGame:re,startingGame:V,startOver:Ie,stopEditing:Je,stored:N,title:lt,
unreadable:R,waitingForSelection:S}}o(ax,"useBuildConversation");function lx({ctx:e,games:t,selection:n,onSelect:r,pendingGames:s,localPending:i,changePending:l,loaded:c,libraryError:d,unavailable:p=[],onLibraryChanged:u,playerVisit:h,hardwareOn:m=!1,backendReady:g=!0,
updating:b=!1}){let y=te(Wo),[x,k]=Zh(e),[w,v]=B(null),[E,A]=B(null),C=ax({backendReady:g,changePending:l,ctx:e,games:t,loaded:c,localPending:i,onLibraryChanged:u,onSelect:r,pendingGames:s,playerVisit:h,
selection:n,unavailable:p}),{builds:M,composerKey:R,discard:K,draftOptions:S,draftPick:_,elsewhere:T,entries:N,fresh:P,game:G,inlinePlayer:{onClosePlayer:O,onFrame:q,onPlay:$,playerOpen:J},library:H,opening:ee,
pendingItem:V,refuseWhileUpdating:Q,select:oe,selected:le,send:re,setDraftPick:Re,shownChat:j,shownStored:U,startGame:X,startingGame:se,startOver:ge,stopEditing:be,stored:We,title:Ae,unreadable:Ie,waitingForSelection:Je}=C,
qe=a(Ef,{entries:N,library:H,onRequestSeen:o(()=>A(null),"onRequestSeen"),request:E,onDiscard:o(Ge=>K(Ge),"onDiscard"),onOpenChat:An,onSelect:oe,onStop:be,selected:le,title:Ae}),je=Og({chat:j,ctx:e,game:G,
hardwareOn:m,onLibraryChanged:u,onPlay:$,pending:V,playing:J,send:o(Ge=>re(Ge),"send")}),lt=le==="new"?a("header",{className:"cs-b-head",children:qe}):f("header",{className:"cs-b-head",children:[qe,je?
je.track:a(xf,{builds:M,chat:j,game:G}),je?null:a("span",{className:"cs-grow"}),G&&!T?a(lr,{name:"build.gameActions",props:{ctx:e,game:G,busy:!!(b||j?.busy)}}):null,G&&!T?a(yf,{builds:M,busy:!!(j?.busy||
j?.opening||j?.missing||j?.failure||se||b),game:G,stored:U,onRestore:o((Ge,Ue,Vt)=>!Q()&&gf(G.id,Ge,Ue,Vt,(Ks,zt)=>re(Ks,[],zt,{mustLand:!0}),u),"onRestore"),onShow:o(Ge=>v({key:Ge,stored:U}),"onShow")},
G.id):null,V&&!j?.busy?a(F,{onClick:o(()=>{K(V)},"onClick"),size:"sm",variant:"ghost",children:"Discard"}):null]}),et=j?.runtime&&j.busy?j.items?.find(Ge=>(Ge.kind==="clarify"||Ge.kind==="approval")&&
!Ge.answered):null,At=a("div",{className:"cs-b-hello",children:f("div",{className:"cs-col",children:[a("p",{className:"cs-small",children:ee?"Opening the conversation…":`Tell ${ae} what to make or c\
hange in ${Ae}.`}),ee?a("div",{className:"cs-b-skel",children:[a("i",{},"a"),a("i",{},"b"),a("i",{},"c")]}):null]})}),ne=d||(Ie?"Could not read the selected game.":null),we=ne?a("p",{className:"cs-err\
or cs-b-library-error",role:"alert",children:ne},"library-error"):null,de;Je?de=ne?null:a("div",{className:"cs-b-empty",children:a(De,{quiet:!0,children:"Reading your games…"})}):T?de=a("div",{className:"\
cs-b-empty",children:a("p",{className:"cs-small",children:`This game’s conversation is in the ${G.session.profileName?`“${G.session.profileName}”`:"other"} Hermes profile. Switch to that profile\
 to keep working on it here.`})}):j?.missing?de=f("div",{className:"cs-b-empty",children:[a("p",{className:"cs-small",children:"This game’s conversation was removed from Hermes. The game itself is fin\
e."}),G?a(F,{disabled:se,onClick:ge,size:"sm",children:"Start a new conversation"}):null]}):j?.failure?de=f("div",{className:"cs-b-empty",children:[a("p",{className:"cs-error",children:`Could not open\
 this conversation: ${j.failure}`}),a(F,{onClick:o(()=>{Xs(U)},"onClick"),size:"sm",variant:"outline",children:"Try again"})]}):(!j?.items?.length||j.unsettled)&&!j?.busy?de=a("div",{className:"cs-b-t\
x",children:f("div",{className:"cs-b-col",children:[At,(J||Kn(G))&&!ee?a("div",{className:"cs-b-her",children:J?a(ls,{ctx:e,game:G,note:null,onClose:O,onFrame:q,stored:U},`player:${G.id}`):a(io,{game:G,
onPlay:$,state:"ready"})}):null]})}):de=a(ox,{chat:j,ctx:e,empty:At,game:G,onClosePlayer:O,onFrame:q,onPlay:$,onSend:o((Ge,Ue,Vt)=>{re(Ge,Vt??[],Ue??Ge)},"onSend"),focusTurn:w?.stored===U?w:null,onFocusHandled:v,
playerOpen:J,stored:U},U??"none");let ie=!Je&&a(xh,{busy:!!j?.busy,game:G,fresh:P,disabled:!!(!g||b||se||T||j?.opening||j?.missing||j?.failure||!P&&!j?.runtime),onSend:re,onStop:o(()=>{Dd(U)},"onStop"),
picker:T||j?.missing?null:P?a(qd,{ctx:e,disabled:se||b,onPick:Re,options:S,pick:_}):U?a(Rh,{chat:j,ctx:e,disabled:!j?.runtime,stored:U}):null,placeholder:b?"hermretro is updating. You can send again i\
n a moment.":se?"Starting the conversation…":j?.busy?`Reply to ${ae}…`:je?.placeholder??`Tell ${ae} what to change in ${Ae}…`,status:j?a(wb,{chat:{...j,stored:U},onStop:o(()=>{Dd(U)},"onStop")}):
null,ask:et&&U?a(yb,{item:et,stored:U},et.requestId??"prompt"):je?.ask??null,review:je?.review??null,stored:U,draftKey:We??G?.id??null},`composer:${R}`),ue=le==="new"?f("div",{className:"cs-b-chat cs-\
b-attract",children:[a(Io,{id:"platformer"},"level"),lt,we,a(gg,{onStart:X,updating:b,picker:a(qd,{ctx:e,onPick:Re,options:S,pick:_,up:!1})},"new"),a(Cf,{entries:N,onAll:o(Ge=>A(Ue=>({view:Ge,seq:(Ue?.
seq??0)+1})),"onAll"),onSelect:oe,others:H},"shelf")]}):f("div",{className:"cs-b-chat",children:[lt,we,...je?[f("div",{className:"cs-b-plan",children:[f("div",{className:"cs-b-plan-main",children:[a(vr.
Provider,{value:je.view,children:de},"body"),ie]},"main"),je.sheet]},"plan")]:[de,ie]]}),st=le!=="new"&&j&&y?.stored===U?a(ig,{chat:j,onWidth:k,picked:y,stored:U,width:x},`helper:${U}:${y.key}`):null;
return a(Ft.Provider,{value:xb(G,j?.items??[]),children:f("div",{className:"cs-b","data-helper":st?"true":void 0,style:st?eg(x):void 0,children:[ue,st]})})}o(lx,"BuildPage");async function bS(e){if(Ct())throw new Error(Zt);let{data:t}=await Pt(Ji,{create:!e.studio?.exists},24e4);if(!t?.ok)throw new Error(t?.error||"The profile could not be set up.")}o(bS,"createStudioProf\
ile");var pp=null;function up(e){return pp??=bS(e).finally(()=>{pp=null}),pp}o(up,"createStudioProfileOnce");var vl=[W,"install"],fi="installStartPending",cx="start_admitted",xS=6e4,yS=new Set(["idle","running","done","failed","cancelled","interrupted"]),on="The install status could not be confirmed.",wS="Th\
e game tools are being installed.";function ps(e,t=!1){let n=e?.install,r=typeof n?.run_id=="string"&&!!n.run_id.trim();return e?.ok===!0&&yS.has(n?.state)&&(!t||n.state!=="idle")&&(n.worker_left===void 0||
typeof n.worker_left=="boolean")&&(t?r:n.state!=="running"||r)}o(ps,"confirmedInstall");function rn(e){return e.storage.get(fi,null)}o(rn,"pendingStart");function px(e){return typeof e?.boot_id=="stri\
ng"&&!!e.boot_id&&Number.isFinite(e.deadline)&&e.deadline>0}o(px,"validAdmission");function Cr(e,t){return px(e)&&e.boot_id===t?.boot_id&&e.deadline===t?.deadline}o(Cr,"sameAdmission");function mp(e){
return e?.install?.state==="running"||e?.install?.elsewhere===!0||e?.install?.worker_left===!0}o(mp,"installBusy");async function dx(e,t){let n;try{let s={action:"status"};t&&(s.admission=t.admission);
let{data:i}=await Pt(In,s,3e4);if(ps(i))return i;n=i}catch(s){let{message:i,notLoaded:l}=he(s);n={error:i,unsupported:l}}let r=e.getQueryData(vl);return{...r,...n,ok:!1,install:r?.install,code:n?.code,
expired_admission:void 0,unsupported:!!n?.unsupported,error:n?.error||on}}o(dx,"fetchInstall");function wl(e,t){return e&&t?.ok===!0&&Cr(e.admission,t.expired_admission)}o(wl,"expired");function fp({ctx:e,
enabled:t,polling:n}){let r=Te(),s=L(!1),[i,l]=B(null),c=rn(e),d=ve({queryKey:vl,queryFn:o(()=>dx(r,rn(e)),"queryFn"),enabled:t,refetchInterval:t?w=>{let v=w?.state?w.state.data:w;return rn(e)||v?.ok===
!1||mp(v)?1500:n?5e3:!1}:!1,staleTime:1e3,retry:!1}),p=!d.isError&&ps(d.data),u=mp(d.data),h=c&&!wl(c,d.data),m=i===!0||!!h&&Cr(i,c.admission),g=d.isError?he(d.error).message:d.data?.error,b=h&&(c.error||
on)||!p&&(g||d.data&&on)||null,y=!h&&!u&&p;return D(()=>{wl(c,d.data)&&Cr(c.admission,rn(e)?.admission)&&e.storage.set(fi,null)},[e,c,d.data]),{...d,busy:u,canStart:y,start:o(async()=>{if(!t||!y||s.current||
rn(e)||Ct())return null;s.current=!0,l(!0);let w=null;try{let{data:v}=await Pt(In,{action:"prepare_start"},3e4);if(v?.ok!==!0||!px(v.admission))return{ok:!1,error:v?.error||on};if(rn(e)||Ct())return null;
if(e.storage.set(fi,{admission:v.admission}),!Cr(v.admission,rn(e)?.admission))return{ok:!1,error:on};w=v.admission}catch(v){return{ok:!1,error:he(v).message||on}}finally{s.current=!1,l(w)}try{let v;try{
v=(await Pt(In,{action:cx,admission:w},xS)).data}catch(C){v={error:he(C).message}}let E=Cr(w,v?.admission)&&ps(v,!0),A=v?.ok===!1&&(Cr(w,v.admission)&&typeof v.code=="string"&&!!v.code&&v.code!=="UNAV\
AILABLE"||v.error===`Unknown action '${cx}'.`);if(!Cr(w,rn(e)?.admission))return null;if(E){if(await r.cancelQueries({queryKey:vl}),!Cr(w,rn(e)?.admission))return null;r.setQueryData(vl,v)}if(E||A)e.storage.
set(fi,null);else{let C=v?.error||on;e.storage.set(fi,{admission:w,error:C}),v={...v,ok:!1,code:"UNAVAILABLE",error:C}}return d.refetch?.(),v}finally{l(v=>v===w?null:v)}},"start"),starting:m,unavailable:b,
confirmIdle:o(async()=>{let w=rn(e),v=await dx(r,w),E=rn(e);return s.current||mp(v)?wS:w&&!wl(w,v)||E&&!wl(E,v)?E?.error||w?.error||on:ps(v)?null:v.error},"confirmIdle"),updateBlock:b||(p?null:on)}}o(
fp,"useInstall");function vS(e){if(!e)return{ok:!1,label:"Unknown"};let t=parseInt(String(e.required??"22"),10)||22,n=parseInt(String(e.version??"").replace(/^v/i,""),10);return{ok:!!e.found&&Number.isFinite(n)&&n>=t,
required:t,version:e.found?e.version:null}}o(vS,"nodeState");var ux=["firmware","devmode","devicecli","hardware"],AS=["profile","toolchain",...ux],kS={profile:"Create the hermretro profile",toolchain:"\
Install the game toolchain",firmware:"Update your Chromatic",devmode:"Activate Developer Mode",devicecli:"Install ModRetro's device software",hardware:"Turn on hardware tools"},us={firmware:"firmwareD\
one",devmode:"devmodeDone"};function hi(e){let[t,n]=B(()=>({...ze(e,"setup",{})??{}}));return[t,o(s=>n(i=>{let l={...i,...s};return Ke(e,"setup",l),l}),"update")]}o(hi,"useSetupMemory");function SS(e,t){
let n=t.data,r=e.engine??{};if(t.isError||n&&!n.ok)return"error";if(!n)return"checking";let s=r.verified===!1&&!e.restart_needed;return(n.missing_required??[]).length||!r.present||s?"todo":"done"}o(SS,
"toolchainState");function gi({backend:e,status:t,doctor:n,memory:r}){let s=e==="ok"?t.data:null,i=s?.deps?.device_cli,l={profile:s?!s.profile||s.profile.is_studio&&s.profile.studio?.claude_login?.signed_in!==
!1?"done":"todo":"waiting",toolchain:s?vS(s.node).ok?SS(s,n):"blocked":"waiting",firmware:r.firmwareDone?"done":"todo",devmode:r.devmodeDone?"done":"todo",devicecli:i?i.state==="installed"||i.state===
"bundled"?"done":i.state==="unsupported"?"blocked":"todo":"waiting",hardware:s?s.hardware_enabled?"done":"todo":"waiting"};return AS.map(c=>({id:c,title:kS[c],hardware:ux.includes(c),manual:c in us,state:l[c],
complete:l[c]==="done"}))}o(gi,"computeSteps");var ms={profile:"Studio profile",toolchain:"Game toolchain",firmware:"Firmware",devmode:"Developer Mode",devicecli:"Device software",hardware:"Hardware t\
ools"};var ES=66e4;function KS(e,t){return e.id==="profile"&&!!t?.is_studio&&t.studio?.claude_login?.signed_in===!1}o(KS,"needsClaude");function CS(e){return e?.ok?e.claude_login?.via==="token"?"Claude is st\
ill not signed in: the studio's CLAUDE_CODE_OAUTH_TOKEN is used first, and it does not work.":"Claude is still not signed in.":e?.error||"The Claude sign-in did not finish."}o(CS,"signInError");function hp({
canUseBackend:e,ready:t,scope:n,onSignedIn:r}){let[s,i]=B([]),l=L(null);me(()=>(l.current={scope:n,onSignedIn:r},()=>{l.current=null}));let c=s.includes(n);return{working:c,disabled:c||!t,signIn:o(async()=>{
if(!e())return;let p=n;i(u=>[...u,p]);try{let u=await mt(Am,{},ES);if(u?.claude_login?.signed_in!==!0)throw new Error(CS(u));let h=l.current;if(h?.scope!==p)return;I.notify({kind:"success",message:"Si\
gned in to Claude"}),await h.onSignedIn()}catch(u){l.current?.scope===p&&I.notify({kind:"error",message:Fe(u,"sign in to Claude")})}finally{i(u=>u.filter(h=>h!==p))}},"signIn")}}o(hp,"useClaudeSignIn");
function NS(e,t,n){return t?{text:n.working?"Waiting for the Claude sign-in…":`${ms[e.id]} needs attention: Claude is not signed in.`,button:{disabled:n.disabled,onClick:o(()=>{n.signIn()},"onClick"),
children:"Sign in to Claude"}}:{text:`${ms[e.id]} needs attention: ${e.title.toLowerCase()} again to keep building games.`,button:{onClick:o(()=>I.navigate(No),"onClick"),children:"Repair"}}}o(NS,"ban\
nerParts");function gp({step:e,profile:t,signIn:n}){let{text:r,button:s}=NS(e,KS(e,t),n);return f("div",{className:"cs-repair",role:"status",children:[a(z,{name:"warning",size:14}),a("span",{children:r}),
a(F,{...s,size:"sm",variant:"outline"})]})}o(gp,"RepairBanner");var mx=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAAPAAAAEGCAMAAABsN+gQAAABIFBMVEUJFSuaoJ8NFjA1WJyk2LY2WJvRoY1qlJU1VphobXOX","bG/y7NFTbZHko2bazqc3Wpj+xnE0TF5KZa4fLFVCZrNDZ7iJbYUjL2hOcc2WhXgVVmy\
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
A81WkD8APwA/AD8APwA/AD8APwF+n/X+apc0WXu32awAAAABJRU5ErkJggg=="].join("");var fx=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAADkAAAAHCAYAAACyaOVYAAAAnUlEQVR42sVUwRGAIAxLOaZgATZxaDZhAdbAF3e9XilU8ewH","FUlKEqCUrw4ArRYCAPl+ugY+rx2uN30F/FStFpLCflXRo7zmdspXHyP/pj17ndZEsHi\
0/1stFPhiqegsylb0tIZma1dHRROI","J8Di4RjRUs3azMwdzT0rjhqGN76rlMQTIE/P5HBT4p/mCzubG82cviCsmEo+OefBvAFV963KDkTfqQAAAABJRU5ErkJggg=="].join("");var Al=["Downloading and checking the new version","Loading it into the hermretro profile","Refreshing this page"],Nr="update",sn="updatePending",BS=3e5;function Qt(e,t,n,r){return e.route?I.requestProfile(
e.route,t,n,r):I.request(t,n,r)}o(Qt,"requestOn");async function bp(e){let t=e?.linked?null:e?.profile??null;if(!t)return null;let n=null;try{n=I.state.profile?.get?.()??null}catch{n=null}if(t===n)return{
route:null,profile:t};if(typeof I.profileRoutes!="function"||typeof I.requestProfile!="function")return null;let s=(await I.profileRoutes().catch(()=>[])??[]).find(i=>$e(i)===t);return s?{route:s,profile:t}:
null}o(bp,"installTarget");async function kl(e=!1){let t=Pe(),n=ut();if(n)return{route:n.route,profile:Ee,owner:t};if(typeof I.profileRoutes!="function"||typeof I.requestProfile!="function"){if(e)throw new Error(
"this Hermes cannot reach the hermretro profile from here");return null}let s=(await I.profileRoutes()??[]).find(i=>$e(i)===Ee&&(i.connectionId??"local")===(t.connectionId??"local"));if(s)return{route:s,
profile:Ee,owner:t};if(e)throw new Error("the hermretro profile is not reachable right now");return null}o(kl,"studioReloadTarget");var RS=new Set(["starting","working","waiting","streaming"]);async function an(e){
if(!e)return[];let t=await Qt(e,"session.active_list",{},15e3);if(!Array.isArray(t?.sessions))throw new Error("The studio could not confirm active chats.");return t.sessions.filter(n=>RS.has(n?.status)).
map(n=>String(n.title||n.preview||"a chat").trim())}o(an,"busyChats");function fs(e,t="update"){let n=e.slice(0,2).map(r=>`"${r}"`).join(" and ");return e.length===1?`A game is being built in ${n}. Yo\
u can ${t} when it finishes.`:`Games are being built in ${e.length} chats (${n}${e.length>2?"…":""}). You can ${t} when they finish.`}o(fs,"busySentence");function hx(e){return(Array.isArray(e?.plugins)?
e.plugins:[]).find(n=>n?.name===W||n?.key===W)??null}o(hx,"pluginRow");async function Sl(){let e=globalThis.window?.hermesDesktop?.reconcileDesktopPlugins;if(typeof e!="function")return!1;try{return await e(),
!0}catch{return!1}}o(Sl,"refreshDesktopHalf");async function MS(e){if(e.owner&&e.owner!==Pe())return!1;let t=e.route;if(!t?.connectionId){let s=e.owner;if(!s||typeof I.profileRoutes!="function")return!1;
let i=$e(t)??e.profile??s.profile;if(t=(await I.profileRoutes())?.find(c=>c.connectionId===(s.connectionId??"local")&&$e(c)===i),!t||s!==Pe())return!1}let n=o(s=>I.requestProfile(t,"plugins.manage",{action:"\
toggle",name:W,enable:s},6e4),"toggle");await n(!1).catch(()=>null);let r=null;for(let s=0;s<2&&!r?.ok;s+=1)r=await n(!0).catch(()=>null);if(!r?.ok)throw new Error("hermretro could not be switched bac\
k on in the hermretro profile.");return!!r.gateway_reloaded&&!r.restart_required}o(MS,"reloadStudio");async function gx({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:s=o(()=>{},"onWaiting"),
waitMs:i=2e3,checkTries:l=5}){if(e&&t.profile===Ee&&e.profile!==Ee){let d=await r();if(d)return{ok:!1,error:d};let p;try{p=await Qt(e,Ji,{},24e4)}catch(u){p={ok:!1,error:String(u?.message??u)}}if(!p?.
ok)return{ok:!1,error:`the hermretro profile's settings were not updated (${p?.error??"no answer"})`}}for(let d=0;;){let p;try{p=await n(),d=0}catch(u){if(d+=1,d>=l)return{ok:!1,error:`Could not check\
 whether a game is being built (${String(u?.message??u)})`};p=null}if(p&&!p.length)break;p&&s(p),await new Promise(u=>globalThis.setTimeout(u,i))}s(null);let c=await r();if(c)return{ok:!1,error:c};try{
return{ok:!0,reloaded:await MS(t)}}catch(d){return{ok:!1,error:String(d?.message??d)}}}o(gx,"loadIntoStudio");async function El({install:e,studio:t,options:n={},resume:r=!1,busy:s=o(async()=>[],"busy"),
confirmInstallIdle:i,onStep:l=o(()=>{},"onStep"),onWaiting:c=o(()=>{},"onWaiting"),installed:d=o(()=>{},"installed"),refused:p=o(()=>{},"refused"),remember:u=o(()=>{},"remember"),waitMs:h=2e3,checkTries:m=5}){
let g;try{g=await s()}catch(w){return{kind:"failed",error:`Could not check whether a game is being built (${String(w?.message??w)})`}}if(g.length)return{kind:"busy",chats:g};let b=await i();if(b)return{
kind:"failed",error:b};l(0),d();let y=o(w=>(r||p(),w),"refuse"),x;try{x=await Qt(e,"plugins.manage",{action:"update",name:W,...n},BS)}catch(w){let v=String(w?.message??w??"The update did not finish.");
return typeof w?.code=="number"?y({kind:"failed",error:v}):{kind:"partial",error:`Hermes's answer was lost (${v}), so the update may not have finished`}}if(x?.scan_blocked){let w=Array.isArray(x.scan_findings)?
x.scan_findings:[];return y(x.scan_verdict==="caution"&&!n.force?{kind:"review",findings:w,lines:[],retry:{...n,force:!0}}:{kind:"blocked",error:`Hermes's security check stopped this version (${x.scan_verdict??
"blocked"}).`})}if(x?.consent_required)return y(n.accept_capabilities?{kind:"failed",error:x.error??"Hermes did not apply the update."}:{kind:"review",findings:[],lines:Array.isArray(x.delta_lines)?x.
delta_lines:[],retry:{...n,accept_capabilities:!0}});if(!x?.ok)return y({kind:"failed",error:x?.error??"The update did not finish."});if(x.unchanged&&!r)return y({kind:"current"});let k=!!x.restart_required;
if(l(1),t&&t.profile!==e.profile){let w=await gx({install:e,studio:t,busy:s,confirmInstallIdle:i,onWaiting:c,waitMs:h,checkTries:m});if(!w.ok)return{kind:"partial",error:w.error};k=!w.reloaded||k}return l(
2),u({result:"updated",restart:k,at:Date.now()}),{kind:"updated",restart:k,pageRefreshed:await Sl()}}o(El,"runUpdate");async function Kl({install:e,studio:t,busy:n=o(async()=>[],"busy"),confirmInstallIdle:r,
loadedNow:s=o(()=>{},"loadedNow"),onWaiting:i,waitMs:l,checkTries:c}){let d;try{d=await n()}catch(u){return{kind:"failed",error:`Could not check whether a game is being built (${String(u?.message??u)}\
)`}}if(d.length)return{kind:"busy",chats:d};let p=await gx({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:i,waitMs:l,checkTries:c});return p.ok?p.reloaded?(s(),{kind:"reloaded",pageRefreshed:await Sl()}):
{kind:"restart"}:{kind:"failed",error:p.error}}o(Kl,"runReload");var hs="Restart Hermes to load the updated plugin.";function TS(e){if(e?.ok===!0)return e;throw Object.assign(new Error(e?.error||"HermRetro could not confirm setup."),{answered:e?.ok===!1,code:e?.code,
browser:e?.browser,source:e?.source})}o(TS,"requireAnswer");function lo({owner:e,route:t,revision:n}){return e===Pe()&&fn(e,t,n)}o(lo,"bindingCurrent");function gs(e){return e?.state==="repair_profile"||
e?.profile_state==="owned"&&!e.studio_route&&["installing","verify","connect","repair"].includes(e.state)}o(gs,"repairable");async function PS(e,t,n={},r=6e4){let{route:s}=e,i=o(()=>lo(e),"current");if(!i())
throw new Error("The studio connection changed.");let l=s?await I.requestProfile(s,t,n,r):await I.request(t,n,r);if(!i())throw new Error("The studio connection changed.");return l}o(PS,"readAt");async function rt(e,t,n,r){
return TS(await PS(e,t,n,r))}o(rt,"requestAt");async function Cl(e){return!!(await rt(e,St,{sync:!1})).restart_needed}o(Cl,"restartNeeded");async function Nl(e){let t=Tt.get(),n={owner:e,revision:t,route:null},
r;try{if(r=await rt(n,_n),r.studio_route||["welcome","conflict"].includes(r.state))return{...n,data:r}}catch(c){if(!he(c).notLoaded)throw c}let i=((typeof I.profileRoutes=="function"?await I.profileRoutes():
[])??[]).filter(c=>!c?.connectionId||c.connectionId===(e.connectionId??"local")).sort((c,d)=>+($e(d)===Ee)-+($e(c)===Ee)),l=!1;for(let c of i){if(r&&$e(c)!==Ee)continue;let d={owner:e,revision:t,route:c},
p;try{p=await rt(d,_n)}catch(u){if(he(u).notLoaded)continue;throw u}if(!(r&&p.installation!==r.installation)){if(p.studio_route||!r)return{...d,data:p,stale:!p.studio_route&&$e(c)===Ee};l||=p.session===
r.session}}if(r)return{...n,data:r,stale:l};for(let c of[...i.filter(d=>$e(d)===Ee),null,...i.filter(d=>$e(d)!==Ee)]){let d={owner:e,revision:t,route:c};try{let p=await rt(d,St,{sync:!1});if(p.plugin?.
id==="hermretro"){let u=$e(c)??p.profile?.name??e.profile,h=i.find(m=>m.connectionId===(e.connectionId??"local")&&m.targetProfile===u&&m.profile===(c?.profile??e.profile));return{...d,activationRoute:h,
data:{state:"legacy",status:p}}}}catch(p){if(!he(p).notLoaded)throw p}}throw new Error("Reconnect to a gateway with the current HermRetro plugin.")}o(Nl,"readFirstRun");async function _S(e){let{status:t}=e.data,n=$e(e.route)??e.owner.profile;if(t.profile?.studio?.exists&&!t.profile?.is_studio&&n!==Ee)throw new Error("Reconnect the hermretro profile before loading the\
 update.");let r=e.activationRoute;if(!r)throw new Error(hs);let s={profile:n,route:r},i=await Kl({install:null,studio:s,busy:o(()=>an(s),"busy"),loadedNow:o(()=>{if(!lo(e))throw new Error("The studio\
 connection changed.")},"loadedNow"),confirmInstallIdle:o(async()=>{let l=await rt({...e,route:r},In,{action:"status"});return ps(l)?l.install.state==="running"||l.install.elsewhere||l.install.worker_left?
"The game tools are being installed.":null:on},"confirmInstallIdle")});if(i.kind==="busy")throw new Error(fs(i.chats,"reload"));if(i.kind==="failed")throw new Error(i.error);if(i.kind==="restart")throw new Error(
hs)}o(_S,"activate");function bx({binding:e,reload:t}){let[n,r]=B(!1),[s,i]=B(""),l=o(async()=>{r(!0);try{await _S(e),lo(e)&&t()}catch(c){lo(e)&&i(c.message)}finally{r(!1)}},"load");return f("section",
{className:"cs-fr-state",children:[a("h2",{children:"Load the current HermRetro plugin"}),s&&a("p",{role:"alert",children:s}),e?.data.status.restart_needed&&a("button",{disabled:n,onClick:l,children:"\
Load updated plugin"}),a("button",{disabled:n,onClick:o(()=>I.navigate(Bo),"onClick"),children:"Open plugin settings"}),a("button",{disabled:n,onClick:t,children:"Check again"})]})}o(bx,"LegacyGateway");function Bl({row:e,keys:t,setKeys:n,busy:r,onSave:s}){return f("form",{className:"cs-fr-key",onSubmit:o(i=>{i.preventDefault(),s()},"onSubmit"),children:[...e.keys.map(i=>a("input",{type:"password",autoComplete:"\
off",placeholder:i,"aria-label":i,disabled:r,value:t[i]??"",onChange:o(l=>n({...t,[i]:l.target.value}),"onChange")},i)),a("button",{type:"submit",disabled:r||!e.keys.some(i=>t[i]?.trim()),children:"Sa\
ve"})]})}o(Bl,"ImageKeyForm");function bi({id:e,label:t}){let n=ja(e);return n?f("span",{className:"cs-fr-logo","aria-hidden":!0,children:[a("img",{alt:"",src:n.light}),a("img",{alt:"",src:n.dark})]}):a("b",{"aria-hidden":!0,children:t.
slice(0,1)})}o(bi,"ProviderLogo");var Cn=o(e=>e.status==="ready","readyImage"),Rl=o(e=>e.price?`${e.label} · ${e.price}`:e.label,"pricedModel"),xx=o(e=>e.default??e.models[0]?.id??"","defaultModel");function Ml({request:e,ready:t=!0,
fallback:n=!0}){let[r,s]=B(null),[i,l]=B(null),[c,d]=B(null),[p,u]=B(""),[h,m]=B(null),[g,b]=B({}),[y,x]=B(""),[k,w]=B(!1),[v,E]=B(0),A=L(null);D(()=>{if(!t)return;let S=!0;return s(null),l(null),m(null),
b({}),x(""),e("image_options").then(_=>{S&&(A.current=_.selected,s(_.providers),l((_.providers.find(T=>T.id===_.selected.provider&&Cn(T))??(n?_.providers.find(Cn):null))?.id??null))},_=>{S&&x(_.message)}),
()=>{S=!1}},[e,v,t]),D(()=>{if(!i)return;let S=!0;return d(null),u(""),e("image_models",{provider:i}).then(_=>{if(!S)return;let T=A.current.provider===i&&_.models.some(N=>N.id===A.current.model);d(_.models),
u(T?A.current.model:xx(_))},_=>{S&&x(_.message)}),()=>{S=!1}},[e,i]);let C=o(async S=>{w(!0),x("");try{return await S()}catch(_){x(_.message)}finally{w(!1)}},"run"),M=o(async(S,_,T=e)=>{await T("image\
_select",{provider:S,model:_}),A.current={provider:S,model:_}},"select"),R=o((S,_=e)=>C(async()=>{let T;for(let P of S.keys)g[P]?.trim()&&(T=await _("image_key",{provider:S.id,name:P,value:g[P]}));if(!T)
return!1;s(T.providers),b({});let N=T.providers.some(P=>P.id===S.id&&Cn(P));return N&&m(null),N}),"saveKeys"),K=r?.find(S=>S.id===i);return{rows:r,picked:i,setPicked:l,models:c,model:p,setModel:u,adding:h,
setAdding:m,keys:g,setKeys:b,error:y,busy:k,run:C,saveKeys:R,chosen:K,others:(r??[]).filter(S=>S!==K),reload:o(()=>E(S=>S+1),"reload"),choose:o(S=>C(async()=>{await M(i,S),u(S)}),"choose"),use:o((S,_=e)=>C(
async()=>(await M(S,xx(await _("image_models",{provider:S})),_),l(S),!0)),"use")}}o(Ml,"useImagePicker");function Tl({request:e,read:t,onDone:n,onCancel:r}){Zr(t);let[s,i]=B(!1),{rows:l,picked:c,setPicked:d,models:p,model:u,setModel:h,adding:m,setAdding:g,keys:b,setKeys:y,error:x,busy:k,run:w,saveKeys:v,
chosen:E,others:A,reload:C}=Ml({request:e}),M=o(S=>Cn(S)?a("button",{type:"button",disabled:k,onClick:o(()=>d(S.id),"onClick"),children:"Use"}):f("span",{children:[!!S.keys.length&&m!==S.id&&a("button",
{type:"button",disabled:k,onClick:o(()=>{y({}),g(S.id)},"onClick"),children:"Add key"}),S.status==="needs_sign_in"&&a("button",{type:"button",onClick:o(()=>I.navigate(Hi),"onClick"),children:"Sign in"})]}),
"actions"),R=o(S=>[f("div",{className:"cs-fr-row cs-fr-act",children:[a(bi,{id:S.id,label:S.label}),a("strong",{children:S.label}),M(S)]},S.id),m===S.id&&a(Bl,{row:S,keys:b,setKeys:y,busy:k,onSave:o(async()=>{
await v(S)&&d(S.id)},"onSave")},`${S.id}-key`)],"line"),K=o((S,_)=>_.length?[a("div",{className:"cs-fr-group",children:S},S),..._.flatMap(R)]:[],"group");return f("section",{className:"cs-fr-providers",
"aria-label":"Image generation",children:[f("div",{className:"cs-fr-list-head",children:[a("h2",{children:"Image generation"}),l&&a("span",{children:`${l.filter(Cn).length} ready`})]}),!l&&!x&&a(De,{quiet:!0,
children:"Finding image providers…"}),E&&f("div",{className:"cs-fr-one",children:[a(bi,{id:E.id,label:E.label}),f("div",{children:[a("strong",{children:E.label}),a("small",{children:"Ready"})]}),a("\
select",{"aria-label":"Model",disabled:k||!p,value:u,onChange:o(S=>h(S.target.value),"onChange"),children:(p??[]).map(S=>a("option",{value:S.id,children:Rl(S)},S.id))})]}),E&&!!A.length&&f("button",{type:"\
button",className:"cs-fr-toggle","aria-expanded":s,onClick:o(()=>i(!s),"onClick"),children:[a("span",{children:"Other providers"}),a("span",{children:`${A.length} ${s?"⌄":"›"}`})]}),l&&(s||!E)&&a(
"div",{children:[...K("Ready",A.filter(Cn)),...K("Needs setup",A.filter(S=>!Cn(S)))]}),x&&a("p",{role:"alert",children:x}),f("div",{className:"cs-fr-actions",children:[a("button",{type:"button",className:"\
cs-fr-primary",disabled:k||!E||!u,onClick:o(()=>{w(async()=>{await e("image_select",{provider:c,model:u}),n()})},"onClick"),children:r?"Save":"Continue"}),x&&a("button",{type:"button",disabled:k,onClick:C,
children:"Refresh"}),r?a("button",{type:"button",disabled:k,onClick:r,children:"Cancel"}):a("button",{type:"button",disabled:k,onClick:o(()=>{w(async()=>{await e("skip_image"),n()})},"onClick"),children:"\
Skip for now"})]})]})}o(Tl,"ImagePicker");var xp={api_key:"API key",token:"API token",shared_oauth:"Shared sign-in",sign_in:"Browser sign-in",unavailable:"Unavailable"},yp=o(e=>`${xp[e.kind]} · ${e.profile}`,"sourceLabel"),Pl=o((e,t)=>e.length?
["Import",t.length||null,t.length===1?"provider":"providers"].filter(Boolean).join(" "):"Continue","importLabel"),yx=o((e,t)=>{Promise.resolve().then(()=>e("skip_providers",{visit:t})).catch(()=>{})},
"leave");function _l({request:e,restartNeeded:t,onDone:n,ready:r=!0,skipOnLeave:s=!1}){let[i,l]=B(null),[c,d]=B({}),[p,u]=B({}),[h,m]=B(null),[g,b]=B(""),[y,x]=B(""),[k,w]=B(!1),[v,E]=B(0),[A,C]=B(null),
[M,R]=B(!1),[K,S]=B(!1),_=L(null);D(()=>{if(!r)return;let $=!0;return l(null),d({}),u({}),b(""),C(null),x(""),R(!1),S(!1),t().then(J=>{if(J)throw new Error(hs);return $&&e("manage_providers")}).then(J=>{
if(J){if(!J.visit)throw new Error(hs);if(!$){s&&yx(e,J.visit);return}return _.current=J.visit,R(!0),e("discover_providers",{visit:J.visit}).then(H=>{$&&(m(H.model_revision),l(H.providers))})}}).catch(
J=>{$&&x(J.message)}),()=>{$=!1,s&&_.current&&yx(e,_.current),_.current=null}},[e,v,r]);let T=o($=>$.sources.find(J=>J.id===p[$.provider])??$.sources.find(J=>J.kind!=="unavailable")??$.sources[0],"sou\
rceFor"),N=(i??[]).filter($=>c[$.provider]).map(T).filter($=>$.kind!=="unavailable"),P=N.flatMap($=>$.models.map(J=>({source:$.id,model:J}))),G=P.find($=>JSON.stringify($)===g),O=o(async $=>{let J=_.current;
if(J){w(!0),x("");try{$==="skip_providers"?await e($,{visit:J}):await e($,{visit:J,source:A?.source,sources:N.map(H=>H.id),default_model:G?{...G,revision:h}:null},$==="provider_sign_in"?315e3:void 0),
_.current===J&&(_.current=null,R(!1)),n()}catch(H){x(H.message),C(H.code==="SIGN_IN_REQUIRED"?H:null),H.code==="PROVIDERS_REOPENED"&&S(!0)}finally{w(!1)}}},"perform"),q=o(()=>{C(null),K||x("")},"revis\
e");return{rows:i,picked:c,model:g,setModel:b,error:y,busy:k,login:A,opened:M,sourceFor:T,selected:N,opts:P,choice:G,perform:O,toggle:o($=>{q(),d({...c,[$]:!c[$]})},"toggle"),pickSource:o(($,J)=>{q(),
u({...p,[$]:J})},"pickSource"),reload:o(()=>{q(),E($=>$+1)},"reload")}}o(_l,"useProviderPicker");function Il({request:e,read:t,restartNeeded:n,onDone:r,skipOnLeave:s}){Zr(t);let[i,l]=B(""),{rows:c,picked:d,model:p,setModel:u,error:h,busy:m,login:g,sourceFor:b,selected:y,opts:x,choice:k,perform:w,
toggle:v,pickSource:E,reload:A,opened:C}=_l({request:e,restartNeeded:n,onDone:r,skipOnLeave:s}),M=(c??[]).filter(R=>R.label.toLowerCase().includes(i.trim().toLowerCase()));return f("section",{className:"\
cs-fr-providers","aria-label":"Model providers",children:[f("div",{className:"cs-fr-list-head",children:[a("h2",{children:"Model providers"}),c&&a("span",{children:`${c.length} found`})]}),c?.length>6&&
a("input",{type:"search",placeholder:"Find a provider…","aria-label":"Find a provider",value:i,onChange:o(R=>l(R.target.value),"onChange")}),a("div",{className:"cs-fr-list",children:M.map(R=>{let K=b(
R),S=!!d[R.provider];return f("div",{className:"cs-fr-row","data-picked":S||void 0,children:[a(bi,{id:R.provider,label:R.label}),f("div",{children:[a("strong",{children:R.label}),R.sources.length>1?a(
"select",{"aria-label":`Source for ${R.label}`,disabled:m,value:K.id,onChange:o(_=>E(R.provider,_.target.value),"onChange"),children:R.sources.map(_=>a("option",{value:_.id,children:_.profile},_.id))}):
a("small",{children:K.profile})]}),a("small",{title:K.reason||void 0,children:xp[K.kind]}),a("button",{type:"button",disabled:m||K.kind==="unavailable","aria-label":`${S?"Remove":"Add"} ${R.label}`,"a\
ria-pressed":S,onClick:o(()=>v(R.provider),"onClick"),children:K.kind==="unavailable"?"–":S?"✓":"+"})]},R.provider)})}),c&&!M.length&&a("p",{children:c.length?"No matching providers":"No provider \
connections found"}),!c&&!h&&a("p",{role:"status",children:"Finding providers…"}),!!x.length&&f("label",{className:"cs-fr-model",children:["Default model",f("select",{value:k?p:"",disabled:m,onChange:o(
R=>u(R.target.value),"onChange"),children:[a("option",{value:"",children:"Choose a model"}),...x.map(R=>a("option",{value:JSON.stringify(R),children:R.model},JSON.stringify(R)))]})]}),h&&a("p",{role:"\
alert",children:h}),f("div",{className:"cs-fr-actions",children:[g?.browser&&a("button",{type:"button",disabled:m||!C,onClick:o(()=>{w("provider_sign_in")},"onClick"),children:"Sign in"}),c&&a("button",
{type:"button",className:"cs-fr-primary",disabled:m||!C||c.length>0&&!y.length,onClick:o(()=>{w("import_providers")},"onClick"),children:Pl(c,y)}),h&&a("button",{type:"button",disabled:m,onClick:A,children:"\
Refresh"}),a("button",{type:"button",disabled:m||!C,onClick:o(()=>{w("skip_providers")},"onClick"),children:"Skip for now"})]})]})}o(Il,"ProviderPicker");var xi=`.cs-pad.cs-fr-pad{padding:0;gap:0;min-height:100%}.cs-fr{color:var(--ui-text-primary);container-type:inline-size;display:flex;flex:1;min-height:min(530px,100dvh);isolation:isolate}.cs-fr-manua\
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
@media(prefers-reduced-motion:reduce){.cs-fr-ready{animation:none}}`;var IS=[["Studio profile","Create the hermretro profile in Hermes with its game-making skills. New Game opens after setup."],["Game tools","GB Studio, GBVM and GBDK build your games. uv installs Pytho\
n, PyBoy and Pillow for playtesting."],["Model providers","Choose connections from your other Hermes profiles, or skip this step."],["Image generation","Choose an image provider for painted art, or sk\
ip this step."]],DS={cli:"GB Studio",gbdk:"GBDK",uv:"uv",emulator:"Python and the emulator"},wx={profile:"Preparing the studio profile…",checking:"Checking HermRetro…",connect:"Connecting to the s\
tudio…",offline:"Reconnect to Hermes to continue.",conflict:"A different profile already uses the name hermretro.",repair_profile:"The HermRetro studio profile needs repair."};function OS({manifest:e,
begin:t,busy:n}){return f("div",{className:"cs-fr-intro",children:[...IS.map(([r,s])=>f("section",{children:[a("h2",{children:r}),a("p",{children:s})]},r)),f("div",{className:"cs-fr-spec",children:[e&&
a("span",{children:`${Kt(e.bytes,{approx:!0})} download · ${Kt(e.disk_bytes,{approx:!0})} on disk`}),a("button",{className:"cs-fr-primary",disabled:n,onClick:t,children:"Setup HermRetro"})]})]})}o(OS,
"Welcome");function wp({flow:e}){let[t,n]=B(!1),[r,s]=B(""),i=o(async m=>{if(!t){n(!0),s("");try{await m(),e.reload()}catch(g){s(g.message)}finally{n(!1)}}},"act"),{state:l,data:c,progress:d}=e,p=Number.
isFinite(d?.fraction)?Math.round(d.fraction*100):null,u=l==="installing",h=l==="arrival";return l==="checking"?f("main",{className:"cs-fr","data-scene":l,children:[a("style",{children:xi}),a(De,{quiet:!0,
children:wx.checking})]}):f("main",{className:"cs-fr","data-scene":l,style:u&&p!==null?{"--cs-fr-veil":String(1-.28*Math.min(100,Math.max(0,p))/100)}:void 0,children:[a("style",{children:xi}),a(Io,{id:"\
platformer"}),h?a("h1",{className:"cs-fr-ready","data-at-flat":"arrival",children:"HermRetro is ready"}):f("div",{className:"cs-fr-manual",children:[f("h1",{className:"cs-fr-title",children:["Setup ",
a("span",{role:"img","aria-label":"HermRetro",style:{maskImage:`url("${fx}")`}})]}),f("div",{className:"cs-fr-columns",children:[a("img",{src:mx,alt:"",className:"cs-fr-cart"}),l==="welcome"?a(OS,{manifest:c.
manifest,busy:t,begin:o(()=>i(()=>e.request("begin")),"begin")}):l==="legacy"?a(bx,{binding:e.binding,reload:e.reload}):u&&c.provider_decision==="pending"?a(Il,{request:e.request,read:e.read,restartNeeded:e.
restartNeeded,onDone:e.reload},c.session):u&&c.image_decision==="pending"?a(Tl,{request:e.request,read:e.read,onDone:e.reload},c.session):f("section",{className:"cs-fr-state",children:[a("h2",{role:"s\
tatus",children:wx[l]??(u?"Game tools":"Setup unavailable")}),(l==="error"||r)&&a("p",{role:"alert",children:r||e.error}),u&&!e.retry&&a("p",{children:d?.state==="done"?"Verifying your studio…":"Pre\
paring your game tools…"}),gs(c)&&a("button",{disabled:t,onClick:o(()=>i(()=>e.request("repair_profile",{},24e4)),"onClick"),children:"Repair studio profile"}),l==="conflict"&&c.adoptable&&a("button",
{disabled:t,onClick:o(()=>i(e.adopt),"onClick"),children:"Use this profile"}),["error","offline","conflict"].includes(l)&&a("button",{onClick:e.reload,children:"Check again"})]})]}),r&&l!=="error"&&a(
"p",{role:"alert",children:r}),u&&f("footer",{className:"cs-fr-progress",children:[f("div",{children:[a("span",{role:"status",children:e.retry?d.error||"Installation paused":d.current?`Installing ${DS[d.
current]??d.current}`:d.state==="done"?"Game tools installed":"Installing game tools"}),a("b",{children:p===null?"":`${p}%`}),a("progress",{max:100,value:p??void 0,"aria-label":"Game tools installed"})]}),
e.retry?a("button",{disabled:t,onClick:o(()=>i(()=>e.request("retry_install")),"onClick"),children:"Resume install"}):d.state==="running"&&d.run_id===c.operation&&a("button",{disabled:t||!!d.cancel_requested_at,
onClick:o(()=>i(e.cancel),"onClick"),children:"Pause"})]})]})]})}o(wp,"FirstRunScreen");var GS=new Set(["failed","cancelled","interrupted"]),vx="Restart Hermes to finish.",Ax=o(e=>e.provider_decision==="pending"||e.image_decision==="pending","stepPending"),FS={state:"checking"},bs=null;function vp(){
let e=te(I.state.gateway),t=te(Tt),n=te(na),r=L(null),[s,i]=B(null),[l,c]=B(0),d=ye(()=>c(v=>v+1),[]),p=ye(async(v,E={},A)=>{let C=r.current;if(!C||C.owner!==n)throw new Error("Reconnect to the curren\
t studio.");let{session:M,operation:R,snapshot:K}=C.data;if(v==="maintain"&&(!C.data.studio_route||!C.data.completed||(await an(C)).length))throw Object.assign(new Error("The studio is in use."),{code:"\
STUDIO_BUSY"});return rt(C,_n,{session:M,operation:R,snapshot:K,...E,action:v},A)},[n]),u=ye(async()=>{if(r.current?.owner!==n)throw new Error("Reconnect to the current studio.");return Cl(r.current)},
[n]),h=L(null),m=L(null),g=L(null);D(()=>{let v=!0,E,A,C=o(K=>{v&&i({owner:n,revision:t,...K})},"publish"),M=o(K=>{v&&(E=setTimeout(R,K))},"later");async function R(){let K=!1;try{let S=A?{...A,data:await rt(
A,_n)}:await Nl(n);if(!v)return;if(A){let O=A.data;if(S.data.state===O.state&&S.data.snapshot===O.snapshot&&S.data.session===O.session&&S.data.operation===O.operation){C({state:"error",data:S.data,error:"\
Studio verification could not be confirmed."}),M(4e3);return}A=null}r.current=S;let _=S.data,T=_.state;if((T!=="ready"||!_.studio_route)&&(bs=null),T==="ready"&&_.studio_route){h.current===_.session&&
g.current!==_.session?(C({data:_,state:"arrival"}),E=setTimeout(()=>{g.current=_.session,M(0)},7500)):(bs={owner:n,revision:t,data:_},C({data:_,state:T,arrived:g.current===_.session}),M(3e4));return}if([
"welcome","conflict","legacy","repair_profile"].includes(T)){C({data:_,state:T,shown:S}),M(4e3);return}if(!_.completed&&_.session&&_.provider_decision!=="legacy"&&(h.current=_.session),T==="recover"||
T==="installing"&&_.profile_state==="missing"){C({data:_,state:"profile"}),await p("profile"),M(0);return}if(T==="verify"||T==="connect"){if(S.stale){C({data:_,state:"error",error:vx}),M(1800);return}
C({data:_,state:"connect"}),_.studio_route&&(K=!0,await p("verify")),M(_.studio_route?0:1800);return}if(!["installing","repair"].includes(T))throw new Error("Reconnect to the updated HermRetro plugin.");
let N=(await rt(S,In,{action:"status"})).install;if(!v)return;if(!N||typeof N.state!="string")throw new Error("The installer could not be reached.");let P=N.state==="running"||N.elsewhere||N.worker_left;
if(!P&&T==="repair"&&!_.repair_paused&&m.current!==_.operation){m.current=_.operation;let O=await p("retry_install",{automatic:!0});m.current=O.operation??_.operation,M(0);return}!P&&T==="installing"&&
(!_.admitted||N.run_id!==_.operation)&&(N=(await p("install")).install);let G=!P&&(GS.has(N.state)||T==="repair");if(S.stale&&N.state==="done"&&!P&&!G&&!Ax(_)){C({data:_,state:"error",error:vx}),M(1500);
return}if(C({data:_,state:"installing",progress:N,retry:G}),G){M(4e3);return}N.state==="done"&&_.studio_route&&!Ax(_)&&!P?(K=!0,await p("verify"),M(0)):M(1500)}catch(S){if(S.code==="SETUP_CHANGED"||S.
code==="INSTALL_IN_PROGRESS")M(1500);else if(v){bs=null;let _=r.current,T=_?.owner===n&&_.revision===t?_.data:null;i(N=>N?.owner===n&&N.revision===t&&!K&&N.state==="installing"&&N.data.session===T?.session&&
N.data.operation===T?.operation?N:{owner:n,revision:t,state:"error",error:S.message,data:T}),K&&!S.answered&&(A=_),(!K||A)&&M(4e3)}}}return o(R,"tick"),e==="open"&&R(),()=>{v=!1,clearTimeout(E)}},[e,n,
t,l,p]);let b=s?.owner===n&&s.revision===t,y=!s&&bs?.owner===n&&bs.revision===t,x=b?s:y?{data:bs.data,state:"ready"}:FS,k=!b&&s?.state==="ready",w=b?r.current:null;return{...x,reconciling:k,state:e===
"open"||x.state==="ready"?x.state:"offline",request:p,reload:d,restartNeeded:u,binding:w,read:w?(v,E,A)=>rt(w,v,E,A):null,adopt:o(()=>rt(x.shown,_n,{action:"adopt",session:x.data.session,snapshot:x.data.
snapshot,adoptable:x.data.adoptable}),"adopt"),cancel:o(async()=>{let v=r.current;if(!v||x.progress?.run_id!==v.data.operation)throw new Error("This install changed.");await rt(v,In,{action:"cancel",run_id:v.
data.operation}),d()},"cancel")}}o(vp,"useFirstRun");function Ap(e,t,n){let[r,s]=B(!1);return{pending:r,send:o(async()=>{if(!r){s(!0);try{await Jc(e,t,n)}finally{s(!1)}}},"send")}}o(Ap,"useSendPrompt");function LS({ctx:e,prompt:t,chat:n,primaryLabel:r="\
Use in chat",primaryVariant:s="secondary"}){let{pending:i,send:l}=Ap(e,t,n);return f("div",{className:"cs-actions",children:[f(F,{disabled:i,onClick:o(()=>{l()},"onClick"),size:"sm",variant:s,children:[
a(z,{name:i?"loading":"comment-discussion",size:14,spinning:i}),r]}),a(So,{buttonSize:"sm",buttonVariant:"outline",label:"Copy",text:t})]})}o(LS,"PromptActions");function kx({ctx:e,prompt:t,chat:n,label:r}){
return f("div",{className:"cs-col",style:{gap:10},children:[a("p",{className:"cs-prompt",children:t}),a(LS,{ctx:e,chat:n,primaryLabel:r,primaryVariant:"default",prompt:t})]})}o(kx,"PromptBlock");var kp="Install ModRetro's Chromatic device software for hermretro so I can use my physical Chromatic.";function Ex({step:e,update:t}){return e.state==="done"?a(F,{onClick:o(()=>t({[us[e.id]]:!1}),"on\
Click"),size:"sm",variant:"ghost",children:"Mark as not done"}):f(F,{onClick:o(()=>t({[us[e.id]]:!0}),"onClick"),size:"sm",variant:"default",children:[a(z,{name:"check",size:14}),"I've done this"]})}o(
Ex,"Confirm");function Kx({ctx:e,step:t,update:n}){return f("div",{className:"cs-content",children:[a(gt,{children:"Install the latest firmware with ModRetro's Chromatic Firmware Updater. This happens\
 in ModRetro's app, not in Hermes, so confirm here when it is done."}),f("div",{className:"cs-actions",children:[a(nn,{ctx:e,href:ts.firmware,variant:"outline",children:"Open the Firmware Updater guid\
e"}),a(Ex,{step:t,update:n})]})]})}o(Kx,"FirmwareBody");function Sx({keys:e}){return f("span",{className:"cs-row",style:{gap:6},children:e.flatMap((t,n)=>[n?a("span",{className:"cs-faint",children:"+"},
`p${n}`):null,a("kbd",{className:"cs-kbd",children:t},t)])})}o(Sx,"Keys");function Cx({step:e,update:t}){return f("div",{className:"cs-content",children:[a(gt,{children:"Developer Mode lets this compu\
ter write your games to the cartridge. In ModRetro's Chromatic Firmware Updater press"}),f("div",{className:"cs-row",style:{gap:10},children:[a(Sx,{keys:["Ctrl","I"]}),a("span",{className:"cs-faint",children:"\
or, on macOS,"}),a(Sx,{keys:["⌘","I"]})]}),a(kr,{children:"then enter the activation code included with the Chromatic: Codex Edition."}),f("div",{className:"cs-warnline",children:[a("span",{children:a(
z,{name:"warning",size:14})}),a("span",{children:"Activation happens only in ModRetro's Updater. Never type the code into a chat."})]}),a("div",{className:"cs-actions",children:a(Ex,{step:e,update:t})})]})}
o(Cx,"DevModeBody");function Nx({ctx:e,step:t,status:n,chat:r}){let s=n.data?.deps?.device_cli;return s?t.state==="done"?a(gt,{children:`ModRetro Chromatic CLI${s.version?` ${s.version}`:""} is instal\
led in hermretro's folder.`}):s.state==="unsupported"?a(kr,{tone:"warn",children:s.detail||"ModRetro does not publish its device software for this computer."}):f("div",{className:"cs-content",children:[
a(gt,{children:"hermretro talks to the device through ModRetro's own Chromatic CLI. It is ModRetro's software, so it is not included: Hermes downloads it from ModRetro, checks it, and keeps it in herm\
retro's folder."}),a(Ag,{rows:[["Source",f("span",{children:["ModRetro's npm package, checked against pinned hashes. ",s.terms?a(nn,{ctx:e,href:s.terms,children:"ModRetro's terms"}):null]})],["Approva\
l","Hermes asks for your approval before downloading, unless Approvals are turned off."]]}),a(kx,{ctx:e,chat:r,label:"Install in chat",prompt:kp})]}):a(kr,{children:n.data?.ok?"Not reported yet. Start\
 a new chat to finish loading the plugin.":"Checked once the plugin is on."})}o(Nx,"DeviceSoftwareBody");var zS=["Detect the device","Stream","Flash a cartridge","Capture"];function Bx({step:e}){let t=e.
state==="done";return f("div",{className:"cs-content",children:[a(gt,{children:t?"Hardware tools are on for this profile: device detection, streaming, flashing and capture are available.":'Device dete\
ction, streaming, flashing and capture are off until you allow them. Turn on "Chromatic hardware tools" in the plugin settings; this page continues once it is on.'}),a("div",{className:"cs-row",style:{
gap:6},children:zS.map(n=>a(vg,{tone:t?"good":"",children:n},n))}),a(kr,{children:"Writing a cartridge, streaming and driver setup ask for your approval first, unless Approvals are turned off in Herme\
s."}),a("div",{className:"cs-actions",children:f(F,{onClick:o(()=>I.navigate(No),"onClick"),size:"sm",variant:t?"outline":"default",children:[a(z,{name:"settings-gear",size:14}),"Open plugin settings"]})})]})}
o(Bx,"HardwareBody");var Sp="Delete the downloaded tools? Your games stay. Building again needs a new install (about a minute).";function Ep({status:e,removeTools:t}){let n=Te(),[r,s]=B("idle"),i=xa(),l=o(async()=>{if(Ct()){
I.notify({kind:"error",message:Zt}),s("idle");return}s("working");try{let c=t?await t():(await Pt(Ps,{},12e4)).data;if(!c?.ok)throw new Error(c?.error||"The tools could not be removed.");I.notify({kind:"\
success",message:`Downloaded tools removed (${Kt(c.removed_bytes,{unit:"MB"})}). Your games are untouched.`}),s("idle")}catch(c){let{message:d,notLoaded:p}=he(c);I.notify({kind:"error",message:p?"This\
 hermretro backend cannot remove the tools yet. Restart Hermes, then try again.":d||String(c)}),s("idle")}finally{e.refetch?.(),n.resetQueries({queryKey:Wr})}},"remove");return{state:r,updating:i,ask:o(
()=>s("confirm"),"ask"),cancel:o(()=>s("idle"),"cancel"),remove:o(()=>{l()},"remove")}}o(Ep,"useRemoveTools");function Rx({status:e,removeTools:t}){let{state:n,updating:r,ask:s,cancel:i,remove:l}=Ep({
status:e,removeTools:t});return f("div",{className:"cs-col",style:{gap:8},children:[n==="confirm"?f("div",{className:"cs-actions",children:[a("span",{children:Sp}),a(F,{disabled:r,onClick:l,size:"sm",
variant:"destructive",children:"Remove"}),a(F,{onClick:i,size:"sm",variant:"ghost",children:"Cancel"})]}):a("div",{children:a(F,{disabled:n==="working"||r,onClick:s,size:"sm",variant:"ghost",children:n===
"working"?"Removing…":"Remove downloaded tools"})})]})}o(Rx,"RemoveTools");function Mx(e){return(t,n={},r)=>{let{session:s,snapshot:i,operation:l}=e.data;return rt(e,_n,{session:s,snapshot:i,operation:l,...n,action:t},r)}}o(Mx,"sender");function Br({checks:e=!0}={}){let[t,n]=B(
null),[r,s]=B(""),[i,l]=B(!1),c=te(I.state.connectionId),d=te(I.state.profile),p=L(null),u=L(0),h=ye(async()=>{let w=++u.current;try{let v=await Nl(Pe()),E,A;e&&v.data.completed&&v.data.studio_route&&
(E=await rt(v,St,{sync:!1}),A=await rt(v,Rs)),w===u.current&&(p.current=v,n({first:v.data,data:E,report:A}),s(""))}catch(v){w===u.current&&s(v.message)}},[e]);D(()=>(p.current=null,n(null),h(),()=>{u.
current++}),[h,c,d]);let m=ye((...w)=>Mx(p.current)(...w),[]),g=o(async w=>{l(!0);try{await w(),await h()}catch(v){s(v.message)}finally{l(!1)}},"act"),b=ye(()=>Cl(p.current),[]),y=ye(()=>rt(p.current,
Ps,{},12e4),[]),x=ye((w,v,E)=>rt(p.current,w,v,E),[]);return{state:t,error:r,busy:i,binding:p,connection:c,profile:d,refresh:h,request:m,read:x,act:g,removeTools:y,hold:o(()=>{let w=p.current;return{request:Mx(
w),removeTools:o(()=>rt(w,Ps,{},12e4),"removeTools")}},"hold"),restartNeeded:b}}o(Br,"useStudioSetup");var Tx=["data:font/ttf;base64,","AAEAAAAKAIAAAwAgT1MvMl75WkAAAACsAAAAYGNtYXADywVpAAABDAAAAMxnbHlmYPJkWAAAAdgAAArSaGVhZGFPQ7YAAAys","AAAANmhoZWEFUgJCAAAM5AAAACRobXR4bqAAAAAADQgAAADkbG9jYQABOQ4AAA3sAAAA\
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
AAAAAAAAAAAAA=="].join("");var Dl=`@font-face{font-display:block;font-family:"Hermretro Pixel";font-weight:100 900;src:url(${Tx}) format("truetype")}.cs-page{container-type:inline-size;box-sizing:border-box;color:var(--ui-text-\
primary);
display:flex;flex-direction:column;font-size:13px;line-height:1.55;min-height:100%;overflow-x:clip;position:relative;width:100%}.cs-page *,.cs-page *::before,.cs-page *::after{box-sizing:border-box}.c\
s-eyebrow{
align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:700 10.5px/1.3 ${Z};gap:4px 10px;letter-spacing:.14em;margin:0;text-transform:uppercase}.cs-accent{color:var(--ui-acce\
nt)}
.cs-word{color:var(--ui-text-primary);font-family:${He};font-weight:700;line-height:.92;margin:0;text-transform:uppercase;text-wrap:balance}.cs-title{font-size:clamp(28px,3.4cqi,60px)}.cs-lede{color:v\
ar(--ui-text-secondary);
font-size:14px;line-height:1.6;margin:0;max-width:62ch;text-wrap:pretty}.cs-small{color:var(--ui-text-tertiary);font-size:12px;line-height:1.55;margin:0}.cs-faint{color:var(--ui-text-quaternary);font-\
size:11.5px;
line-height:1.5;margin:0;overflow-wrap:anywhere}.cs-mono{font-family:${Z}}.cs-row{align-items:center;display:flex;flex-wrap:wrap;gap:8px}.cs-col{display:flex;flex-direction:column;gap:8px;min-width:0}\

.cs-grow{flex:1}.cs-error{color:var(--ui-red);font:12px/1.5 ${Z};margin:0;overflow-wrap:anywhere;white-space:pre-wrap}.cs-warn{color:var(--ui-yellow)}.cs-bad{color:var(--ui-red)}.cs-good{color:var(--u\
i-green)}
.cs-facts{display:grid;gap:9px 22px;grid-template-columns:max-content 1fr;margin:0}.cs-facts dt{color:var(--ui-text-tertiary);font:700 10px/2 ${Z};letter-spacing:.12em;text-transform:uppercase}.cs-fac\
ts
dd{color:var(--ui-text-secondary);margin:0}.cs-foot{border-top:1px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:10px;padding-top:16px}.cs-screen{aspect-ratio:10 / 9;backgroun\
d:var(--ui-bg-tertiary);
display:block;image-rendering:pixelated;object-fit:cover;width:100%}.cs-screen.ph{align-content:center;color:var(--ui-text-quaternary);display:grid;font:700 10px/1.4 ${Z};letter-spacing:.1em;padding:1\
0px;
text-align:center;text-transform:uppercase}`;var Px=`.cs-stage{display:flex;flex-direction:column;gap:22px;min-width:0}.cs-stage-head{display:flex;flex-direction:column;gap:14px}.cs-content{display:flex;flex-direction:column;gap:18px}.cs-actions\
{align-items:center;
display:flex;flex-wrap:wrap;gap:8px}.cs-kbd{background:transparent;border:1px solid var(--ui-stroke-tertiary);border-bottom-width:3px;color:var(--ui-text-primary);display:inline-grid;font:700 12px ${Z}\
;
height:30px;min-width:30px;padding:0 8px;place-items:center}.cs-warnline{align-items:flex-start;color:var(--ui-text-primary);display:flex;font-weight:500;gap:10px}.cs-warnline>span:first-child{color:v\
ar(--ui-yellow);
display:inline-flex;padding-top:2px}`;var jS={firmware:Kx,devmode:Cx,devicecli:Nx,hardware:Bx};function Kp({ctx:e}){let[t,n]=B(!1),[r,s]=B(!1),[i,l]=hi(e),{state:c,error:d,busy:p,binding:u,connection:h,profile:m,refresh:g,request:b,read:y,
act:x,removeTools:k,restartNeeded:w}=Br();D(()=>{n(!1),s(!1)},[h,m]);let v=u.current,E=v?.data.studio_route?aa(v.route,()=>u.current===v&&lo(v)):void 0,A={data:c?.data,refetch:g},C={data:c?.report},M=(c?.
report?.components??[]).filter(K=>K.detected),R=gi({backend:c?.data?"ok":"checking",status:A,doctor:C,memory:i});return f("section",{className:"cs-maintenance",children:[a("style",{children:Dl+Px+xi}),
a("h3",{className:"cs-rst-head",children:"Studio maintenance"}),d&&a("p",{role:"alert",children:d}),c?.data&&a("p",{children:[c.data.plugin?.version&&`HermRetro ${c.data.plugin.version}`,...M.map(K=>`${K.
label??K.id} ${K.detected}`)].filter(Boolean).join(" · ")}),a(F,{disabled:p,onClick:o(()=>{x(async()=>{c?.first.studio_route&&c.first.completed&&await b("verify")})},"onClick"),children:"Check again"}),
c?.first.state==="repair"&&a(F,{disabled:p,onClick:o(()=>{x(()=>b("retry_install"))},"onClick"),children:"Repair game tools"}),gs(c?.first)&&a(F,{disabled:p,onClick:o(()=>{x(()=>b("repair_profile",{},
24e4))},"onClick"),children:"Repair studio profile"}),c?.first.completed&&c.first.studio_route&&f("div",{children:[t?a(Il,{request:b,read:y,restartNeeded:w,skipOnLeave:!0,onDone:o(()=>{n(!1),g()},"onD\
one")}):a(F,{disabled:p,onClick:o(()=>n(!0),"onClick"),children:"Manage model providers"}),c.first.image_decision!==void 0&&a("div",{children:r?a(Tl,{request:b,read:y,onDone:o(()=>{s(!1),g()},"onDone"),
onCancel:o(()=>s(!1),"onCancel")}):a(F,{disabled:p,onClick:o(()=>s(!0),"onClick"),children:"Manage image generation"})}),a(Rx,{status:A,removeTools:k}),f("details",{open:i.hardwareWanted||void 0,children:[
a("summary",{children:"Set up my Chromatic"}),...R.filter(K=>K.hardware).map(K=>f("section",{children:[a("h4",{children:K.title}),a(jS[K.id],{ctx:e,step:K,status:A,update:l,chat:E})]},K.id))]})]})]})}
o(Kp,"SetupSettings");function _x({status:e}){let t=e.data?.profile,[n,r]=B(!1),[s,i]=B(null),l=!!t?.studio?.exists,c=!!t?.studio?.installed&&!n,d=o(async()=>{if(!(n||!t)){r(!0),i(null);try{await up(t),I.notify({kind:"succ\
ess",message:"hermretro profile ready"}),e.refetch?.()}catch(p){i(String(p?.message??p))}finally{r(!1)}}},"repair");return f("section",{className:"cs-studio-needed cs-content",role:"status",children:[
a("h2",{children:l?"The hermretro profile needs repair":"The hermretro profile is not set up"}),a(gt,{children:"Build chats run only in the hermretro profile, where the game-making tools and skills li\
ve. "+(l?"It exists but is not answering as it should.":"It has not been created yet.")}),n?a(De,{children:l?"Repairing the profile…":"Creating the profile…"}):f("div",{className:"cs-col",children:[
c?a(De,{children:"The profile is set up. Waiting for Hermes to start it…"}):null,a("div",{className:"cs-actions",children:a(F,{disabled:!t,onClick:d,size:"sm",variant:c?"ghost":"default",children:l?
"Repair":"Set up the profile"})})]}),s?a("p",{className:"cs-error",children:s}):null]})}o(_x,"StudioNeeded");function Ix(e){e.target.closest?.(".cs-ip [data-player-local]")||(e.preventDefault(),e.stopPropagation())}o(Ix,"blockRetainedControls");function US(e){e.key==="Tab"||e.key==="Escape"||e.target.closest?.(
".cs-ip-stage")||e.target.closest?.(".cs-ip")&&sd(e)||Ix(e)}o(US,"blockRetainedKeys");function Dx({shell:e}){let t=ce(()=>e.gameList.filter(s=>!Et(s)),[e.gameList]);if(!e.retainingBuild&&!ut()&&!e.ambientStudio)
return a(_x,{status:e.status},"studio-needed");let n=a(lx,{ctx:e.ctx,hardwareOn:e.hardwareOn,games:t,loaded:!!e.games.data&&!e.games.isPlaceholderData&&!e.games.isError&&!e.retainingBuild,libraryError:e.
libraryError,localPending:e.buildPending,changePending:e.changeBuildPending,onLibraryChanged:e.gamesChanged,onSelect:e.selectBuild,pendingGames:e.games.data?.pending??[],playerVisit:e.buildPlayer,backendReady:!e.
retainingBuild,selection:e.buildSelection,unavailable:e.games.data?.unavailable,updating:e.pluginUpdate?.phase==="updating"},"build"),r=e.retainingBuild?Ix:void 0;return a("div",{onClickCapture:r,onKeyDownCapture:e.
retainingBuild?US:void 0,onSubmitCapture:r,style:{display:"contents"},children:n})}o(Dx,"Build");var yi=new Map,Rr=null,$S=new Set(["message.delta","reasoning.delta","thinking.delta","tool.progress","subagent.tool","subagent.thinking","subagent.progress"]);function Cp(){Rr=null;let e=[...yi];yi.clear();
for(let[t,n]of e){Ne(t,s=>n.reduce(oh,s));let r=Ce.get()[t];r&&!r.busy&&r.heldPick&&jn(t),n.some(s=>s.type==="message.start"||s.type==="tool.start"||s.type==="tool.generating")&&Yo(t)}}o(Cp,"flushChat\
Events");function WS(e,t){let n=yi.get(e);if(n?n.push(t):yi.set(e,[t]),!$S.has(t.type)){Rr&&Rr.cancel(),Cp();return}if(!Rr)if((typeof document>"u"||document.visibilityState!=="hidden")&&typeof requestAnimationFrame==
"function"){let s=requestAnimationFrame(Cp);Rr={cancel:o(()=>cancelAnimationFrame(s),"cancel")}}else{let s=setTimeout(Cp,50);Rr={cancel:o(()=>clearTimeout(s),"cancel")}}}o(WS,"queueChatEvent");var qS=un();
function Ox(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof I.onEvent=="function"?I.onEvent:null;sh();let n=qS(e,()=>{ih(),Rr?.cancel(),Rr=null,yi.clear(),zf()});if(t)for(let r of Ff)n.add(t(r,
s=>{if(!n.active())return;let i=Lt.get(s?.session_id);if(i){if(s.type==="session.replay_gap"){Xs(i);return}WS(i,s)}}))}o(Ox,"watchBuildChats");var Gx=`.cs-b-comp{align-self:center;background:var(--ui-bg-secondary);border-radius:16px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);box-sizing:border-box;display:flex;flex-direction:column\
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
55%,transparent)}70%,100%{box-shadow:0 0 0 7px transparent}}`;var Fx=`.cs-b-comp{position:relative}.cs-b-chip.mention{background:color-mix(in srgb,var(--ui-accent) 15%,transparent);box-shadow:none;color:var(--ui-accent)}.cs-b-mention{animation:cs-b-in .12s ease-\
out;background:linear-gradient(var(--ui-bg-secondary),var(--ui-bg-secondary)),var(--ui-bg-editor);
border-radius:12px;bottom:calc(100% + 6px);box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 18px 48px color-mix(in srgb,black 45%,transparent);display:flex;flex-direction:column;gap:1px;left:0;max-he\
ight:min(50svh,380px);
overflow-y:auto;padding:6px;position:absolute;width:min(340px,100%);z-index:30}.cs-b-mention-head{align-items:center;display:flex;font-size:11px;justify-content:space-between;padding:4px 6px 6px}.cs-b\
-mention-row{
align-items:center;appearance:none;background:transparent;border:0;border-radius:7px;color:inherit;cursor:pointer;display:flex;font:inherit;font-size:12.5px;gap:9px;padding:5px 6px;text-align:left}.cs\
-b-mention-row
b{flex:1;font-weight:600;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-mention-row span.cs-faint{font-size:11px}.cs-b-mention-row[aria-selected=true]{background:color-mix\
(in
srgb,var(--ui-accent) 14%,transparent)}.cs-b-mention-row .cs-b-th{cursor:inherit;height:28px;width:28px}.cs-b-mention p{margin:6px}`;var Lx=`.cs-b-mp{position:relative;min-width:0}.cs-b-mp-chip{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;color:var(--ui-text-secondary);cursor:pointer;display:\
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
font-size:12px;padding:0}`;var zx=`.cs-b-swwrap{align-items:center;display:flex;gap:10px;min-width:0;position:relative}.cs-b-sw{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;color:var(--ui\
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
gap:4px}`;var jx=`.cs-b-chat{display:flex;flex-direction:column;min-height:0;min-width:0;position:relative}.cs-b-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);box-sizing:border-box;d\
isplay:flex;
flex:none;gap:10px;height:50px;padding:8px clamp(14px,3cqi,28px);width:100%}.cs-b-head .cs-word{font-size:22px}.cs-top-profile{align-items:center;border-radius:999px;box-shadow:inset 0 0 0 1px var(--u\
i-stroke-secondary);
color:var(--ui-text-tertiary);cursor:default;display:inline-flex;font-size:11px;gap:5px;margin-left:10px;min-width:0;overflow:hidden;padding:1px 9px 1px 7px;white-space:nowrap}.cs-top-profile>.codicon\
{
flex:none}.cs-b-txwrap{display:flex;flex:1;flex-direction:column;min-height:0;position:relative}.cs-b-tx{flex:1;-webkit-mask-image:linear-gradient(transparent,black 18px);mask-image:linear-gradient(tr\
ansparent,black
18px);min-height:0;overflow-anchor:none;overflow-y:auto;overscroll-behavior:contain;scrollbar-gutter:stable}.cs-b-chat{--cs-b-width: 46rem}.cs-b-col{box-sizing:border-box;display:flex;flex-direction:c\
olumn;
margin:0 auto;max-width:calc(var(--cs-b-width) + 2 * clamp(14px,3cqi,28px));padding:22px clamp(14px,3cqi,28px) 18px;width:100%}.cs-b-earlier{display:flex;justify-content:center}.cs-b-turn{display:flex\
;
flex-direction:column;gap:14px;min-width:0}.cs-b-turn+.cs-b-turn,.cs-b-turn+.cs-b-user,.cs-b-earlier{margin-block-start:18px}.cs-b-turn:not([data-live]){contain:layout style}.cs-b-user{align-self:flex\
-end;
animation:cs-b-in .18s ease-out;background:var(--ui-bg-quaternary);border-radius:16px 16px 4px 16px;display:flex;flex-direction:column;gap:6px;line-height:1.55;max-width:min(78%,640px);overflow-wrap:a\
nywhere;
padding:9px 14px;white-space:pre-wrap}.cs-b-user.queued{background:transparent;border:1px dashed var(--ui-stroke-secondary);color:var(--ui-text-secondary)}.cs-b-qlabel{color:var(--ui-text-quaternary);\

font-size:11px}.cs-b-her{animation:cs-b-in .2s ease-out;display:flex;flex-direction:column;gap:10px;min-width:0}.cs-b-who{color:var(--ui-text-quaternary);font-size:11.5px}.cs-b-agent{color:var(--ui-te\
xt-primary);
line-height:1.65;min-width:0;overflow-wrap:anywhere}.cs-b-user,.cs-b-agent,.cs-b-card p,.cs-b-qt{-webkit-user-select:text;user-select:text}.cs-b-agent .aui-md :where(p,[data-tool-media-paragraph]){mar\
gin-block:var(--paragraph-gap,
0.7rem) 0}.cs-b-agent .aui-md>:first-child{margin-top:0}.cs-b-agent .aui-md [data-slot=aui_markdown-image] img{margin:0}@keyframes cs-b-in{from{opacity:0;transform:translateY(4px)}}`;var Ux=`.cs-b[data-helper]{grid-template-columns:minmax(0,1fr) clamp(320px,var(--cs-hp-w, min(420px, 45%)),max(320px,calc(100% - 420px)))}.cs-b-hp-panel{border-left:1px solid var(--ui-stroke-tertiary)\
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
display:none}.cs-b-hp-panel{border-left:0}.cs-b-hp-edge{display:none}}`;var $x=`.cs-b-new{box-sizing:border-box;display:flex;flex:1;flex-direction:column;gap:18px;justify-content:safe center;margin:0 auto;max-width:680px;min-height:0;overflow:auto;padding:24px clamp(14px,\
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
margin-top:2px}.cs-b-opt em{color:var(--ui-text-quaternary, var(--ui-text-tertiary));display:block;font:700 10px/1.3 ${Z};font-style:normal;letter-spacing:.1em;margin-top:7px;text-transform:uppercase}\

.cs-b-provider{align-items:center;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass, var(--ui-bg-tertiary));box-shadow:inset 0 0 0 1p\
x
color-mix(in srgb,var(--ui-yellow) 55%,transparent);color:var(--ui-text-secondary);display:flex;flex-wrap:wrap;font-size:12.5px;gap:10px;line-height:1.45;padding:10px 12px;position:relative;z-index:1}\

.cs-b-provider>span{flex:1 1 260px;min-width:0}.cs-b-provider>.codicon{flex:none}.cs-b-provider b{color:var(--ui-text-primary);font-weight:600}.cs-b-provider>.codicon:first-child{color:var(--ui-yellow\
)}`;var Wx=`.cs-b-pc{animation:cs-b-in .2s ease-out;display:flex;flex:none;flex-direction:column;gap:6px;max-width:100%;position:relative;width:208px}.cs-b-pc-screen{appearance:none;background:none;border\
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
flex:none;overflow:hidden}.cs-ip-seg button{background:none;border:0;color:var(--ui-text-secondary);cursor:pointer;font:600 11px ${Z};height:24px;padding:0 7px}.cs-ip-seg button[aria-checked=true]{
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
color:var(--ui-text-quaternary);display:flex;font:700 10px ${Z};justify-content:space-between;letter-spacing:.08em;margin-top:10px;text-transform:uppercase}.cs-ip-sec:first-child .cs-ip-sh,.cs-ip-pane\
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

gap:5px;padding:0}.cs-ip-keys kbd{border:1px solid var(--ui-stroke-secondary);border-bottom-width:2px;border-radius:3px;color:var(--ui-text-tertiary);font:600 10px ${Z};padding:0 4px}.cs-ip-moment{
flex-wrap:wrap;gap:4px}.cs-ip-tabs{border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;margin:0 -14px 8px;padding:0 6px}.cs-ip-tabs button{background:none;border:0;color:var(--ui-text-secon\
dary);
cursor:pointer;font:inherit;font-size:12px;padding:8px 10px}.cs-ip-tabs button[aria-selected=true]{box-shadow:inset 0 -2px var(--ui-accent);color:var(--ui-text-primary)}.cs-ip-fold{align-items:center;\

background:var(--ui-bg-secondary);border:0;border-left:1px solid var(--ui-stroke-tertiary);color:var(--ui-text-secondary);cursor:pointer;display:flex;flex:none;flex-direction:column;gap:10px;padding:1\
2px
0;width:34px}.cs-ip-fold:hover{color:var(--ui-text-primary)}.cs-ip-pill{background:var(--ui-yellow);border-radius:999px;color:black;font:700 10px ${Z};padding:2px 5px}.cs-ip-pill.ok{background:var(--u\
i-green)}
.cs-ip-vt{font-size:12px;writing-mode:vertical-rl}.cs-ip-mark{border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direction:column;gap:8px;padding:8px}.cs-ip-mark\
-head{
align-items:center;display:flex;gap:8px}.cs-ip-n{background:var(--ui-accent);border-radius:50%;color:white;display:grid;flex:none;font:700 10.5px ${Z};height:18px;place-items:center;width:18px}.cs-ip-\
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
.cs-ip-lbl,.cs-ip-hint{display:none}}@media(prefers-reduced-motion:reduce){.cs-ip,.cs-b-pc,.cs-b-live.on{animation:none}}`;var qx=`.cs-b-bc{align-items:flex-start;animation:cs-b-in .2s ease-out;display:flex;flex-wrap:wrap;gap:14px 18px;min-width:0}.cs-b-bc.bad{border-left:2px solid color-mix(in srgb,var(--ui-red) 70%,tran\
sparent);
padding-left:12px}.cs-b-bc-info{align-items:flex-start;display:flex;flex:1 1 220px;flex-direction:column;gap:8px;min-width:0}.cs-b-bc-title{color:var(--ui-text-primary);font-size:14.5px;font-weight:60\
0;
line-height:1.35;min-width:0;overflow-wrap:anywhere}.cs-b-bc.bad .cs-b-bc-title{color:var(--ui-red)}.cs-b-bc-meta{align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font-size\
:12px;
gap:4px 10px;margin-top:-5px}.cs-b-bn{border-radius:5px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);flex:none;font:700 10.5px/1 ${Z};padding:4px 6px}.cs-b-bn.o\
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
0 0;padding:0}.cs-b-bc-changes li{align-items:center;color:var(--ui-text-secondary);display:flex;gap:8px;min-width:0}.cs-b-bc-mark{color:var(--ui-yellow);flex:none;font:700 12px ${Z};text-align:center\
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
.12s ease,color .12s ease}.cs-b-sugg-chip:hover:not(:disabled){border-color:var(--ui-accent);color:var(--ui-text-primary)}.cs-b-sugg-chip:disabled{cursor:default;opacity:.5}`;var Hx=`.cs-b-card{animation:cs-b-in .2s ease-out;border-radius:12px;display:flex;flex-direction:column;gap:10px;padding:12px 14px}.cs-b-comp .cs-b-card.ask,.cs-b-comp .cs-b-card.warn{animation:none;g\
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
.cs-b-choice kbd{border:1px solid var(--ui-stroke-secondary);border-bottom-width:2px;border-radius:3px;color:var(--ui-text-tertiary);font:600 10px ${Z};padding:0 4px}.cs-b-choice[aria-pressed=true]{
background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-b-choice[aria-pressed=true] kbd{border-color:var(--ui-text-secondary);color:var(--ui-text-primary)}.cs-b-sugg{color:var(--ui-text-qu\
aternary);
flex:none;font-size:11.5px}.cs-b-own{background:transparent;border:0;color:var(--ui-text-primary);font:inherit;outline:none;padding:6px 8px 2px 36px}.cs-b-own::placeholder{color:var(--ui-text-quaterna\
ry)}
.cs-b-own:focus-visible{border-radius:6px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary)}.cs-b-cmd{background:var(--ui-bg-quaternary);border-radius:6px;font:11px/1.5 ${Z};margin:0;overflow:auto\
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
font:inherit;font-size:12px;gap:6px;left:50%;padding:5px 12px;position:absolute;transform:translateX(-50%)}`;var Yx=`.cs-b-hp-group{border:1px solid var(--ui-stroke-tertiary);border-radius:10px;display:flex;flex-direction:column;transition:opacity .2s}.cs-b-hp-group[data-settled]{opacity:.6}.cs-b-hp-group[da\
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
.cs-b-hp-group{transition:none}}`;var Qx=`.cs-b-wk{container-type:inline-size;display:flex;flex-direction:column}.cs-b-wk-row{align-items:center;display:flex;flex-wrap:wrap;gap:4px 8px}.cs-b-wk-head{align-items:center;align-self:flex-\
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
flex-wrap:wrap;row-gap:0}.cs-b-tr .cs-b-tool-detail{flex-basis:100%;order:1;padding-left:22px}}.cs-b-tr-at{color:var(--ui-text-quaternary);font:10.5px/20px ${Z};font-variant-numeric:tabular-nums;paddi\
ng-top:3px;
text-align:right;white-space:nowrap}.cs-b-tool{animation:cs-b-in .16s ease-out;color:var(--ui-text-tertiary);display:flex;flex-direction:column;font-size:12.5px;gap:5px;padding:3px 0}.cs-b-note{animat\
ion:none}
.cs-b-tool-line{align-items:center;display:flex;gap:8px;min-height:20px;min-width:0}.cs-b-tool[data-state=running]{color:var(--ui-text-primary)}.cs-b-tool[data-state=running] .cs-b-ico{color:var(--ui-\
accent)}
.cs-b-tool[data-state=failed] .cs-b-ico{color:var(--ui-red)}.cs-b-tool[data-state=stopped] .cs-b-ico{color:var(--ui-text-quaternary)}.cs-b-tool-name{flex:none}.cs-b-tr .cs-b-tool-name{flex:0 1 auto;mi\
n-width:0;
overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-tool-id{color:var(--ui-text-quaternary);flex:none;font:11px ${Z}}.cs-b-said{align-items:flex-start}.cs-b-said .cs-b-ico{color:var(--ui-t\
ext-quaternary);
height:20px}.cs-b-said-text{line-height:20px;min-width:0;overflow-wrap:anywhere;-webkit-user-select:text;user-select:text;white-space:pre-wrap}.cs-b-said-text[data-open=false]{-webkit-box-orient:verti\
cal;
display:-webkit-box;-webkit-line-clamp:2;overflow:hidden}.cs-b-said-text[role=button]{border-radius:4px;cursor:pointer}.cs-b-said-text[role=button]:hover{color:var(--ui-text-secondary)}.cs-b-said-text\
[role=button]:focus-visible{
outline:1px solid var(--ui-accent);outline-offset:2px}.cs-b-note .cs-b-agent{--conversation-text-font-size: 12.5px;--dt-line-height: 20px;flex:1}.cs-b-note .aui-md{color:var(--ui-text-secondary)}.cs-b\
-note
.aui-md>*>:first-child{margin-top:0}.cs-b-tool-detail{color:var(--ui-text-quaternary);flex:0 1 auto;font-size:11.5px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-tr .cs-\
b-tool-detail{
font:11px ${Z}}.cs-b-tool[data-state=failed] .cs-b-tool-detail{color:var(--ui-red);font-family:inherit;white-space:normal}.cs-b-dur{color:var(--ui-text-quaternary);flex:none;font:600 10.5px ${Z};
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
srgb,var(--ui-accent) 16%,transparent);background:color-mix(in srgb,var(--ui-accent) 6%,transparent)}}`;var Vx=`.cs-b-dim{align-items:center;animation:cs-b-fade .15s ease-out;background:color-mix(in srgb,var(--ui-bg-editor) 78%,transparent);backdrop-filter:blur(3px);display:flex;inset:0;justify-content:\
center;padding:20px;
position:absolute;z-index:20}@keyframes cs-b-fade{from{opacity:0}}.cs-b-ell{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-x{align-items:center;appearance:none;background:\
none;
border:0;border-radius:4px;color:var(--ui-text-tertiary);cursor:pointer;display:inline-flex;padding:3px}.cs-b-x:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-v{animation:cs\
-b-in
.18s ease-out;background:linear-gradient(var(--ui-bg-secondary),var(--ui-bg-secondary)),var(--ui-bg-editor);border-radius:14px;box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 24px 60px color-mix(in \
srgb,black
45%,transparent);display:flex;flex-direction:column;height:min(760px,100%);max-width:1180px;outline:none;overflow:hidden;width:100%}.cs-v-top{align-items:center;border-bottom:1px solid var(--ui-stroke\
-tertiary);
display:flex;flex-wrap:wrap;gap:8px 10px;min-width:0;padding:9px 12px 9px 14px}.cs-v-name{flex:none;max-width:28ch;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-v-top .cs-b-ell{flex:1 \
1
120px;min-width:0}.cs-v-seg{background:var(--ui-bg-editor);border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-tertiary);display:inline-flex;gap:2px;padding:2px}.cs-v-seg button{appearance:no\
ne;
background:none;border:0;border-radius:6px;color:var(--ui-text-secondary);cursor:pointer;font:inherit;font-size:12px;padding:3px 11px;white-space:nowrap}.cs-v-seg button:hover{color:var(--ui-text-prim\
ary)}
.cs-v-seg button.on{background:var(--ui-bg-quaternary);color:var(--ui-text-primary);font-weight:600}.cs-v-zoom{align-items:center;display:inline-flex;gap:4px}.cs-v-chip{align-items:center;appearance:n\
one;
background:var(--ui-bg-secondary);border:0;border-radius:99px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);cursor:pointer;display:inline-flex;font:inherit;font-\
size:11.5px;
gap:4px;line-height:1.5;padding:1px 9px;white-space:nowrap}.cs-v-chip:hover{color:var(--ui-text-primary)}.cs-v-chip.on{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor)}.cs-v-chip.\
quiet{
cursor:default}.cs-v-body{display:grid;flex:1;grid-template-columns:minmax(0,1fr) 300px;min-height:0}.cs-v-stage{background:var(--ui-bg-editor);min-height:0;min-width:0;overflow:hidden;position:relati\
ve}
.cs-v-stage.checker{background:repeating-conic-gradient(var(--ui-bg-quaternary) 0 25%,var(--ui-bg-editor) 0 50%) 0 0 / 16px 16px}.cs-v-scroll{inset:0;overflow:auto;position:absolute}.cs-v-scroll.panna\
ble{
cursor:grab}.cs-v-scroll.pannable:active{cursor:grabbing}.cs-v-stage-in{align-items:center;box-sizing:border-box;display:flex;justify-content:center;min-height:100%;min-width:100%;padding:44px 24px 64\
px;
width:max-content}.cs-v-canvas{flex:none;position:relative}.cs-v-canvas canvas,.cs-v-px{display:block;image-rendering:pixelated}.cs-v-canvas.picking{cursor:crosshair;touch-action:none}.cs-v-grid{backg\
round-image:linear-gradient(color-mix(in
srgb,white 22%,transparent) 1px,transparent 1px),linear-gradient(90deg,color-mix(in srgb,white 22%,transparent) 1px,transparent 1px);inset:0;mix-blend-mode:difference;pointer-events:none;position:abso\
lute}
.cs-v-area{background:color-mix(in srgb,var(--ui-yellow) 10%,transparent);border:2px dashed var(--ui-yellow);border-radius:3px;box-sizing:border-box;pointer-events:none;position:absolute}.cs-v-area em\
{
background:var(--ui-yellow);border-radius:99px;color:black;font-size:11px;font-style:normal;left:-2px;padding:1px 8px;position:absolute;top:-24px;white-space:nowrap}.cs-v-float{align-items:center;disp\
lay:flex;
flex-wrap:wrap;gap:5px;max-width:calc(100% - 24px);position:absolute;z-index:1}.cs-v-float.tl{left:12px;top:10px}.cs-v-float.tr{right:12px;top:10px}.cs-v-float.br{bottom:10px;right:12px}.cs-v-float.bo\
ttom{
bottom:12px;justify-content:center;left:50%;transform:translateX(-50%)}.cs-v-frame{align-items:center;appearance:none;background:var(--ui-bg-secondary);border:0;border-radius:6px;box-shadow:inset 0 0 \
0
1px var(--ui-stroke-secondary);cursor:pointer;display:inline-flex;justify-content:center;min-height:40px;min-width:40px;padding:2px}.cs-v-frame.on{box-shadow:inset 0 0 0 2px var(--ui-accent)}.cs-v-wor\
king{
align-items:center;background:var(--ui-bg-secondary);border-radius:10px;bottom:16px;box-shadow:0 0 0 1px var(--ui-accent),0 8px 24px color-mix(in srgb,black 35%,transparent);display:flex;gap:10px;left\
:50%;
padding:8px 14px;position:absolute;transform:translateX(-50%);white-space:nowrap;z-index:2}.cs-v-side{border-left:1px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;min-height:0}.c\
s-v-tabs{
border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;flex:none}.cs-v-tabs button{align-items:center;appearance:none;background:none;border:0;color:var(--ui-text-tertiary);cursor:pointer;disp\
lay:inline-flex;
flex:1;font:inherit;font-size:12.5px;gap:6px;justify-content:center;padding:9px 0}.cs-v-tabs button:hover{color:var(--ui-text-primary)}.cs-v-tabs button.on{box-shadow:inset 0 -2px 0 var(--ui-accent);c\
olor:var(--ui-text-primary);
font-weight:600}.cs-v-pane{display:flex;flex:1;flex-direction:column;gap:14px;min-height:0;overflow:auto;padding:14px}.cs-v-sec{gap:6px}.cs-v-text{color:var(--ui-text-primary);font-size:12.5px;line-he\
ight:1.5;
overflow-wrap:anywhere}.cs-v-quote{color:var(--ui-text-primary);font-size:12.5px;line-height:1.5}.cs-v-note{background:color-mix(in srgb,var(--ui-yellow) 12%,transparent);border-radius:8px;box-shadow:\
inset
0 0 0 1px color-mix(in srgb,var(--ui-yellow) 35%,transparent);color:var(--ui-text-primary);display:flex;flex-direction:column;font-size:12px;gap:8px;padding:9px 10px}.cs-v-card{background:var(--ui-bg-\
quaternary);
border-radius:8px;display:flex;flex-direction:column;gap:3px;padding:9px 10px}.cs-v-pal{display:inline-flex}.cs-v-pal button,.cs-v-sw button{appearance:none;border:0;box-shadow:inset 0 0 0 1px color-m\
ix(in
srgb,black 25%,transparent);cursor:copy;height:22px;padding:0;width:22px}.cs-v-pal button:first-child{border-radius:5px 0 0 5px}.cs-v-pal button:last-child{border-radius:0 5px 5px 0}.cs-v-sw{display:f\
lex;
flex-wrap:wrap;gap:4px}.cs-v-sw button{border-radius:4px;height:19px;width:19px}.cs-v-sw button:hover,.cs-v-pal button:hover{outline:2px solid var(--ui-accent);outline-offset:1px;position:relative}.cs\
-v-check{
align-items:flex-start;color:var(--ui-text-primary);display:flex;font-size:12px;gap:6px;line-height:1.45}.cs-v-check>:first-child{color:var(--ui-green);flex:none;margin-top:2px}.cs-v-check.bad>:first-\
child{
color:var(--ui-yellow)}.cs-v-step{align-items:center;color:var(--ui-text-primary);display:flex;font-size:12px;gap:7px}.cs-v-step>:first-child{color:var(--ui-green);flex:none}.cs-v-step.failed>:first-c\
hild{
color:var(--ui-red)}.cs-v-toggle{align-items:center;color:var(--ui-text-secondary);cursor:pointer;display:flex;font-size:12px;gap:7px}.cs-v-toggle input{accent-color:var(--ui-accent);margin:0}.cs-v-in\
put{
background:var(--ui-bg-editor);border:0;border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-primary);font:inherit;font-size:13px;line-height:1.5;min-height:96px\
;
outline:none;padding:9px 10px;resize:vertical}.cs-v-input:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-v-kbd{margin-left:6px;opacity:.7}.cs-v-foot{align-items:center;border-top:1px solid var(\
--ui-stroke-tertiary);
display:flex;gap:10px;min-height:62px;padding:7px 14px}.cs-v-vers{align-items:center;display:flex;gap:8px;min-width:0;overflow-x:auto;padding:3px}.cs-v-ver{align-items:center;appearance:none;backgroun\
d:repeating-conic-gradient(var(--ui-bg-quaternary)
0 25%,var(--ui-bg-editor) 0 50%) 0 0 / 8px 8px;border:0;border-radius:5px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);cursor:pointer;display:inline-flex;flex:none;height:44px;justify-content\
:center;
opacity:.6;overflow:hidden;padding:0;position:relative;transition:opacity .15s ease;width:50px}.cs-v-ver:hover{opacity:.9}.cs-v-ver.on{box-shadow:0 0 0 2px var(--ui-accent);opacity:1}.cs-v-ver img{hei\
ght:100%;
image-rendering:pixelated;object-fit:contain;width:100%}.cs-v-ver b{background:color-mix(in srgb,black 70%,transparent);border-radius:3px;bottom:2px;color:white;font-size:9.5px;left:2px;line-height:1.\
3;
padding:0 4px;position:absolute}.cs-v-ver .cs-v-now{background:var(--ui-green);border-radius:50%;box-shadow:0 0 0 2px var(--ui-bg-secondary);height:7px;position:absolute;right:3px;top:3px;width:7px}.c\
s-v-ver.pending{
background:none;box-shadow:inset 0 0 0 1px var(--ui-accent);cursor:default;opacity:1}.cs-v-ver-ph{background:var(--ui-bg-quaternary);display:block;height:100%;width:100%}.cs-v-ingame{align-items:cente\
r;
display:flex;flex-wrap:wrap;gap:36px;justify-content:center}.cs-v-ingame figure{align-items:center;display:flex;flex-direction:column;gap:8px;margin:0}.cs-v-ingame figcaption{color:var(--ui-text-terti\
ary);
font-size:12px}.cs-v-gcard{background:var(--ui-bg-secondary);border-radius:12px;box-shadow:0 0 0 1px var(--ui-stroke-secondary);overflow:hidden;width:230px}.cs-v-gcard img,.cs-v-gcard .cs-v-ver-ph{asp\
ect-ratio:160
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
border-radius:50%;display:block;height:27px;width:27px}.cs-v-device-pad span i:last-child{margin-top:-24px}@container (max-width: 820px){.cs-v-body{grid-template-columns:minmax(0,1fr);grid-template-ro\
ws:minmax(260px,1fr)
minmax(0,auto)}.cs-v-side{border-left:0;border-top:1px solid var(--ui-stroke-tertiary);max-height:46%}.cs-v-zoom,.cs-v-nav{display:none}}@media(prefers-reduced-motion:reduce){.cs-v{animation:none}}`;var Jx=`.cs-b-plan{display:flex;flex:1;min-height:0}.cs-b-plan-main{display:flex;flex:1;flex-direction:column;margin:0 auto;max-width:calc(var(--cs-b-width) + 120px);min-height:0;min-width:0}.cs-b-pm-\
head{align-items:center;
container-type:inline-size;display:flex;flex:1;gap:12px;min-width:0}.cs-b-pm-tag{color:var(--ui-accent);font:700 10px/1 ${Z};letter-spacing:.14em;text-transform:uppercase}.cs-b-pm-track{display:flex;
flex:1;gap:2px;list-style:none;margin:0;min-width:0;overflow:hidden;padding:0}.cs-b-pm-track li{align-items:center;color:var(--ui-text-quaternary, var(--ui-text-tertiary));display:flex;flex:none;font:\
600
10px/1 ${Z};gap:6px;letter-spacing:.08em;padding:6px 8px;text-transform:uppercase}.cs-b-pm-track li i{background:currentColor;display:block;height:6px;opacity:.5;width:6px}.cs-b-pm-track li.done{color\
:var(--ui-green)}
.cs-b-pm-track li.now{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:inset 0 0 0 1px var(--ui-accent);color:var(--ui-text-primary)}.cs-b-pm-track li.now i{background:var(--u\
i-accent);
opacity:1}.cs-b-pm-quiet{appearance:none;background:transparent;border:0;color:var(--ui-text-tertiary);cursor:pointer;flex:none;font:inherit;font-size:12.5px;padding:6px 4px}.cs-b-pm-quiet:hover{color\
:var(--ui-text-primary)}
.cs-b-pm-eyebrow{color:var(--ui-text-tertiary);font:700 10px/1 ${Z};letter-spacing:.14em;text-transform:uppercase}.cs-b-pm-tail{display:flex;flex-direction:column;gap:12px;margin-top:16px;position:rel\
ative}
.cs-b-pm-card{background:var(--ui-bg-secondary);box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direction:column;font-size:13.5px;gap:12px;padding:14px 16px;position:relative}.\
cs-b-pm-card
h3{font:400 20px/1.1 ${He};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-card kbd{background:var(--ui-bg-editor);border-radius:4px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondar\
y);
font:600 11px/1 ${Z};margin-right:4px;padding:4px 6px}.cs-b-pm-brief>p{color:var(--ui-text-secondary);line-height:1.55;margin:0}.cs-b-pm-part{display:flex;flex-direction:column;gap:8px}.cs-b-pm-part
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
${He};margin-right:8px}.cs-b-pm-tabs{display:flex;flex-wrap:wrap;gap:6px}.cs-b-pm-tabs button{appearance:none;background:transparent;border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);colo\
r:var(--ui-text-secondary);
cursor:pointer;font:600 11px/1 ${Z};padding:7px 9px}.cs-b-pm-tabs button b{color:var(--ui-text-tertiary);font-weight:400;margin-left:6px}.cs-b-pm-tabs button b.note{color:var(--ui-yellow)}.cs-b-pm-tab\
s
button.on{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:inset 0 0 0 1px var(--ui-accent);color:var(--ui-text-primary)}.cs-b-pm-assets{display:grid;gap:10px;grid-template-co\
lumns:repeat(4,1fr);
max-height:330px;overflow-y:auto}.cs-b-pm-asset{align-items:center;background:var(--ui-bg-editor);box-shadow:inset 0 0 0 1px var(--ui-stroke-tertiary);cursor:pointer;display:flex;flex-direction:column\
;
gap:8px;min-width:0;padding:10px 8px 9px}.cs-b-pm-asset .cs-b-th{height:64px;pointer-events:none;width:100%}.cs-b-pm-asset>span{color:var(--ui-text-secondary);font-size:12px;max-width:100%;overflow:hi\
dden;
text-overflow:ellipsis;white-space:nowrap}.cs-b-pm-asset:hover,.cs-b-pm-asset.open{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-b-pm-asset.noted{box-shadow:inset 0 0 0 1px var(--ui-yellow)}.cs-b-pm\
-note{
animation:cs-b-pm-in .12s ease-out;background:linear-gradient(var(--ui-bg-secondary),var(--ui-bg-secondary)),var(--ui-bg-editor);border-radius:10px;box-shadow:0 0 0 1px var(--ui-accent),0 16px 40px co\
lor-mix(in
srgb,var(--ui-bg-editor) 80%,transparent);box-sizing:border-box;display:flex;flex-direction:column;gap:9px;padding:11px 12px;position:fixed;transform-origin:top left;width:264px;z-index:40}.cs-b-pm-no\
te.up{
transform-origin:bottom left}.cs-b-pm-note.up::before{bottom:-5px;top:auto}.cs-b-pm-note textarea{flex:1;min-height:0}.cs-b-pm-note::before{background:var(--ui-accent);border-radius:50%;content:"";hei\
ght:9px;
left:-5px;position:absolute;top:-5px;width:9px}.cs-b-pm-note textarea,.cs-b-pm-one textarea{background:var(--ui-bg-editor);border:0;border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-seconda\
ry);
color:var(--ui-text-primary);font:inherit;font-size:13.5px;line-height:1.45;outline:none;padding:9px 11px;resize:none}.cs-b-pm-note textarea:focus,.cs-b-pm-one textarea:focus{box-shadow:inset 0 0 0 1p\
x
var(--ui-accent)}@keyframes cs-b-pm-in{from{opacity:0;transform:scale(.94)}}.cs-b-pm-row{align-items:center;display:flex;gap:8px}.cs-b-pm-btn{appearance:none;background:transparent;border:0;border-rad\
ius:8px;
box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-primary);cursor:pointer;font:inherit;font-size:12.5px;font-weight:600;line-height:1;padding:8px 13px}.cs-b-pm-btn.go{backgroun\
d:var(--ui-accent);
box-shadow:none;color:var(--ui-bg-editor)}.cs-b-pm-btn.quiet{box-shadow:none;color:var(--ui-text-tertiary)}.cs-b-pm-btn.quiet:hover{color:var(--ui-text-primary)}.cs-b-pm-btn:disabled{cursor:default;op\
acity:.45}
.cs-b-pm-review{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;gap:10px;margin:-2px -4px 0;padding:0 0 9px 4px}.cs-b-pm-review>b{font:400 15px/1 ${He};letter-spacing\
:.03em;
text-transform:uppercase}.cs-b-pm-veil{align-items:center;background:color-mix(in srgb,var(--ui-bg-editor) 84%,transparent);display:flex;inset:0;justify-content:center;position:fixed;z-index:40}.cs-b-\
pm-pop{
animation:cs-b-pm-in .12s ease-out;background:linear-gradient(var(--ui-bg-secondary),var(--ui-bg-secondary)),var(--ui-bg-editor);border-radius:14px;box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 30\
px
80px color-mix(in srgb,var(--ui-bg-editor) 80%,transparent);display:flex;flex-direction:column;gap:16px;padding:22px 24px;width:380px}.cs-b-pm-pop h3{font:400 20px/1.15 ${He};letter-spacing:.02em;marg\
in:0;
text-transform:uppercase}.cs-b-pm-pop ul{color:var(--ui-text-secondary);display:flex;flex-direction:column;gap:7px;list-style:none;margin:0;padding:0}.cs-b-pm-pop li{align-items:center;display:flex;ga\
p:9px}
.cs-b-pm-pop li i{box-shadow:inset 0 0 0 1px var(--ui-text-tertiary);display:block;height:6px;width:6px}.cs-b-pm-form{display:flex;flex-direction:column;margin:-10px -10px -8px -12px}.cs-b-pm-one{bord\
er-bottom:1px
solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:14px;padding:20px 20px 16px}.cs-b-pm-one label{font-size:17px;line-height:1.4}.cs-b-pm-one textarea{min-height:84px}.cs-b-pm-foot\
{
align-items:center;display:flex;gap:8px;padding:10px 12px 10px 16px}.cs-b-pm-dots{display:flex;gap:5px}.cs-b-pm-dots i{background:var(--ui-stroke-secondary);display:block;height:6px;width:18px}.cs-b-p\
m-dots
i.done{background:var(--ui-green)}.cs-b-pm-dots i.now{background:var(--ui-accent)}.cs-b-pm-sheet{border-left:1px solid var(--ui-stroke-tertiary);box-sizing:border-box;display:flex;flex:none;flex-direc\
tion:column;
font-size:13.5px;gap:16px;overflow-y:auto;padding:0 20px 16px;width:340px}.cs-b-pm-sheet h3{border-bottom:1px solid var(--ui-stroke-tertiary);font:400 17px/1 ${He};letter-spacing:.03em;margin:0 -20px;\

padding:16px 20px 14px;text-transform:uppercase}.cs-b-pm-sec{display:flex;flex-direction:column;gap:6px}.cs-b-pm-sec p{align-items:baseline;display:flex;gap:8px;line-height:1.45;margin:0}.cs-b-pm-sec \
p::before{
background:var(--ui-accent);content:"";flex:none;height:5px;transform:translateY(-2px);width:5px}.cs-b-pm-sec p.agent::before{background:var(--ui-text-quaternary, var(--ui-text-tertiary))}.cs-b-pm-sec\

p.open{color:var(--ui-text-quaternary, var(--ui-text-tertiary))}.cs-b-pm-sec p.open::before{background:transparent;box-shadow:inset 0 0 0 1px var(--ui-text-quaternary, var(--ui-text-tertiary))}.cs-b-p\
m-sec
img{align-self:flex-start;height:72px;image-rendering:pixelated}.cs-b-pm-key{border-top:1px solid var(--ui-stroke-tertiary);color:var(--ui-text-tertiary);display:flex;font-size:11.5px;gap:14px;padding\
-top:12px}
.cs-b-pm-key span::before{background:var(--ui-accent);content:"";display:inline-block;height:5px;margin-right:6px;transform:translateY(-1px);width:5px}.cs-b-pm-key span+span::before{background:var(--u\
i-text-quaternary,
var(--ui-text-tertiary))}.cs-b-pm-spin{animation:cs-b-pm-spin .9s linear infinite;border:2px solid color-mix(in srgb,var(--ui-accent) 30%,transparent);border-radius:50%;border-top-color:var(--ui-accen\
t);
display:block;flex:none;height:9px;width:9px}@keyframes cs-b-pm-spin{to{transform:rotate(360deg)}}.cs-b-pm-bar{background:var(--ui-stroke-tertiary);height:6px}.cs-b-pm-bar i{background:var(--ui-accent\
);
display:block;height:100%;transition:width .3s ease}.cs-b-pm-bar i.on{animation:cs-b-pm-slide .8s linear infinite;background:repeating-linear-gradient(115deg,var(--ui-accent) 0 8px,color-mix(in srgb,v\
ar(--ui-accent)
62%,transparent) 8px 14px);background-size:28px 100%}@keyframes cs-b-pm-slide{to{background-position:28px 0}}.cs-b-pm-jobs{display:flex;flex-direction:column;list-style:none;margin:0;padding:0}.cs-b-p\
m-jobs
li{align-items:center;border-top:1px solid var(--ui-stroke-tertiary);color:var(--ui-text-tertiary);display:flex;gap:12px;padding:9px 0}.cs-b-pm-jobs li>div{display:flex;flex:1;flex-direction:column;ga\
p:3px;
min-width:0}.cs-b-pm-jobs li small{color:var(--ui-text-tertiary);font-size:12px}.cs-b-pm-jobs li.done,.cs-b-pm-jobs li.now{color:var(--ui-text-primary)}.cs-b-pm-jobs li em{font:600 10px/1 ${Z};font-st\
yle:normal;
letter-spacing:.1em;text-transform:uppercase}.cs-b-pm-jobs li.done em,.cs-b-pm-jobs li.done .codicon{color:var(--ui-green)}.cs-b-pm-jobs li.now em{color:var(--ui-accent)}.cs-b-pm-ready{display:grid;ga\
p:18px;
grid-template-columns:170px 1fr}.cs-b-pm-ready>div{display:flex;flex-direction:column;gap:14px}.cs-b-pm-ready .cs-cart{pointer-events:none}@media(max-width:1100px){.cs-b-pm-sheet{display:none}}@contai\
ner (max-width:
900px){.cs-b-pm-track li:not(.now){display:none}}@media(prefers-reduced-motion:reduce){.cs-b-pm-spin,.cs-b-pm-bar i.on,.cs-b-pm-note,.cs-b-pm-pop{animation:none}}`;function Xx({game:e,prompt:t}){if(Et(e))return;let n=e.session&&e.session.thisProfile!==!1&&e.session.exists!==!1;$o(n?e.session.storedId:"",t)}o(Xx,"coverRequested");var Zx={id:"build",label:"Build",
Page:Dx,pad:"build",css:[Jm,$x,jx,Qx,Ym,Vx,Wx,Hx,Gx,Lx,qx,zx,Fx,Qm,Zm,Yx,Ux,Jx,Vm],register:o(e=>{Ox(e),fg(e),zm(e)},"register"),slots:{"build.gameActions":"Actions beside Builds for the active local \
game. Props: { ctx, game, busy }."},listens:{"games.coverRequested":Xx,"games.chatPromptRequested":Xx,"emulator.presented":o(e=>Wm(e),"emulator.presented"),"games.removed":o(e=>jf(e?.deleted),"games.r\
emoved")}};var ey="gameJobs",wi=xe(null),Np=new Set,co=xe({}),po=xe(0),YS={install:"Installing…",update:"Updating…",go_back:"Going back…",delete:"Deleting…"},Pr=o(e=>YS[e?.kind]??"Working…","jobLabel"),
Qe=o(e=>e?.state==="running","running");function ty(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof I.onEvent=="function"?I.onEvent:null;t&&(t("plugin.hermretro.job",n=>{n?.payload?.id&&Bp(e,n.
payload)}),t("plugin.hermretro.updates",()=>po.set(po.get()+1)))}o(ty,"watchJobs");function Bp(e,t){let n=co.get()[t.id];co.set({...co.get(),[t.id]:t}),!Qe(t)&&n?.state!==t.state&&(po.set(po.get()+1),
QS(t),VS(e,t))}o(Bp,"record");function QS(e){let t=e.kind==="delete"?e.result??e.error:null,n=e.kind==="install"&&e.state==="succeeded"?e.result?.replaced:null;if(t?.part&&(e.state==="succeeded"||t.trashed?.
length)){let r=t.part==="everything"&&e.state==="succeeded";Pn("games.removed",{id:e.game,part:t.part,deleted:t.deleted??[],left:r})}n&&Pn("games.removed",{id:n.id,part:"everything",deleted:n.deleted??
[],left:!1})}o(QS,"removed");function VS(e,t){Mr(e)[t.id]&&(t.state==="failed"&&I.notify({kind:"error",message:t.error?.error||"The change did not finish."}),t.state==="succeeded"&&t.result?.warning&&
I.notify({kind:"warning",message:t.result.warning}),t.state!=="needsChoice"&&Tr(e,t.id))}o(VS,"settle");function Mr(e){return wi.get()===null&&wi.set(e.storage.get(ey,{})??{}),wi.get()}o(Mr,"started");
function Rp(e,t){e.storage.set(ey,t),wi.set(t)}o(Rp,"keep");function Tr(e,t){let{[t]:n,...r}=Mr(e);Rp(e,r)}o(Tr,"forget");function vi(e){return Mr(e),te(wi)}o(vi,"useStarted");async function Nn(e,t,n){
let r=jr();Rp(e,{...Mr(e),[r]:{method:t,params:n}}),Np.add(r);let s;try{s=await Be(t,{...n,requestId:r})}catch(i){return i instanceof mn||he(i).notLoaded?(Tr(e,r),{error:Fe(i,"install games")}):{requestId:r}}finally{
JS(e,r)}return s?.ok===!0&&s.job?(Bp(e,s.job),{job:s.job}):(Tr(e,r),{error:s?.error||"The change could not start."})}o(Nn,"startJob");function JS(e,t){Np.delete(t);let n=Mr(e)[t];n&&Rp(e,{...Mr(e),[t]:{
...n,sentAt:Date.now()}})}o(JS,"sent");function XS(e,t,n){return!Np.has(t)&&(Mr(e)[t]?.sentAt??0)<n}o(XS,"couldSee");function Ol(e,t,n){let r=Te(),s=te(co),i=te(po),l=vi(e),d=Object.keys(l??{}).some(u=>!s[u])||
Object.values(s).some(Qe)||(n??[]).some(u=>Qe(u.job)),p=ve({queryKey:[W,"gameJobs",t],queryFn:o(async()=>{let u=Date.now();return{...await Be(mm,{}),askedAt:u}},"queryFn"),refetchOnMount:"always",refetchInterval:d?
2e3:!1,refetchOnWindowFocus:!1,retry:!1});return D(()=>{if(p.data?.ok!==!0||!Array.isArray(p.data.jobs))return;let u=new Set(p.data.jobs.map(b=>b.id)),h=p.data.askedAt??0,m=o(b=>!u.has(b)&&XS(e,b,h),"\
gone");for(let b of p.data.jobs)Bp(e,b);for(let b of Object.keys(Mr(e)))m(b)&&Tr(e,b);let g=Object.values(co.get()).filter(b=>Qe(b)&&m(b.id));g.length&&(co.set(Object.fromEntries(Object.entries(co.get()).
filter(([b])=>!g.some(y=>y.id===b)))),po.set(po.get()+1))},[p.data]),D(()=>{i&&(r.invalidateQueries({queryKey:[W,"games"]}),r.invalidateQueries({queryKey:[W,"gameBuildStatus"]}))},[i]),s}o(Ol,"useJobs");
function _r(e,t){let n=t.job?e[t.job.id]??t.job:null;return Object.values(e).find(r=>r.game===t.id&&Qe(r))??n}o(_r,"jobFor");function ny({ctx:e,setup:t,install:n,refresh:r}){let[s,i]=B(null),[l,c]=B("");async function d(p){c("");try{let u=await Be(Ur,{action:p});p==="cancelLogin"?i(null):u?.waiting?i(u):(i(null),u?.error?c(
u.error):r())}catch(u){i(null),c(Fe(u,"sign in"))}}return o(d,"signIn"),D(()=>{if(!s?.waiting)return;let p=setTimeout(()=>{d("loginStatus")},1500);return()=>clearTimeout(p)},[s]),f("div",{className:"c\
s-share-setup",children:[t.git?t.gh?s?.waiting?f(pn,{children:[s.userCode?f(pn,{children:[a("code",{children:s.userCode}),a(So,{label:"Copy code",text:s.userCode}),a(nn,{ctx:e,href:"https://github.com\
/login/device",children:"Continue on GitHub"})]}):"Waiting for GitHub…",a(F,{variant:"ghost",onClick:()=>{d("cancelLogin")},children:"Cancel sign-in"})]}):a(F,{onClick:()=>{d("login")},children:"Sig\
n in with GitHub CLI"}):f(pn,{children:[a(F,{onClick:()=>{n("installCli")},children:"Install GitHub CLI for HermRetro"}),f(nn,{ctx:e,href:"https://github.com/cli/cli/releases/tag/v"+t.version,children:[
"GitHub CLI v",t.version]})]}):f(pn,{children:[t.installer?a(F,{onClick:()=>{n("installGit")},children:"Install Git with system tools"}):null,a(nn,{ctx:e,href:"https://git-scm.com/downloads",children:"\
Git installation guide"})]}),l?a("div",{role:"alert",children:l}):null]})}o(ny,"GithubSetup");function Gl({ctx:e,game:t,busy:n}){let[r,s]=B(!1);return!t||t.install||t.imported?null:f(pn,{children:[f(F,{variant:"outline",size:"sm",disabled:n,onClick:()=>s(!0),children:[a(z,{name:"link-external",
size:13}),"Share"]}),a(xt,{open:r,onOpenChange:s,children:r?a(nE,{ctx:e,game:t,close:()=>s(!1)},t.id):null})]})}o(Gl,"ShareButton");function ry(e){return e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":
(e/1048576).toFixed(1)+" MB"}o(ry,"size");function Mp({label:e,choices:t,value:n,change:r}){return a("div",{className:"cs-share-options",role:"group","aria-label":e,children:t.map(([s,i,l])=>f("button",
{type:"button","aria-pressed":s===n,onClick:()=>r(s),children:[l?a(z,{name:l,size:14}):null,i]},s))})}o(Mp,"Choices");function Bn({name:e,children:t}){return f("div",{className:"cs-share-row",children:[
a("span",{children:e}),t]})}o(Bn,"Row");function ZS({report:e,github:t}){let n=new Set(e.changed);return f("details",{className:"cs-share-files",children:[f("summary",{children:["Review files (",e.manifest.
length,")"]}),e.manifest.map(r=>a(Bn,{name:r.path,children:f("code",{children:[t&&n.has(r.path)?"Changed · ":"",ry(r.size)]})},r.path))]})}o(ZS,"Files");function eE({ctx:e,result:t,close:n}){let r=t.
settled||t;return f("div",{className:"cs-share-result",children:[a("h3",{children:r.result==="dropped"?"Upload interrupted":r.url?"Published":"Exported"}),f("code",{children:[r.path||r.repo," · v",r.
version]}),f("div",{className:"cs-share-actions",children:[r.url?a(nn,{ctx:e,href:r.url,children:"Open on GitHub"}):a(F,{variant:"outline",onClick:()=>{Yt(e,r.path,"Export path copied.")},children:"Sh\
ow in folder"}),r.url?a(F,{variant:"outline",onClick:()=>{e.os.writeClipboard(r.url)},children:"Copy link"}):null,a(F,{onClick:n,children:"Done"})]})]})}o(eE,"Result");var tE={starting:"Starting…",checking:"\
Checking files…",saving:"Saving…",creating:"Creating repository…",publishing:"Publishing…",installing:"Installing…"};function nE({ctx:e,game:t,close:n}){let r=Lo(t,!0),s=Ol(e,"share",[t]),i=vi(
e),[l,c]=B(()=>Object.keys(i||{}).find(j=>i[j].params.id===t.id&&[Ts,Ur].includes(i[j].method))),d=s[l],[p,u]=B(()=>i?.[l]?.params.kind||(i?.[l]?.method===Ur?"publish":"export")),h=p==="publish",[m,g]=B(
{mode:"source",format:"folder"}),[b,y]=B(null),[x,k]=B(!1),[w,v]=B(null),[E,A]=B(""),[C,M]=B(!1),[R,K]=B(0),S=L(0),_=o(()=>K(j=>j+1),"refresh"),T=!!(l&&(!d||Qe(d))),N=["installCli","installGit"].includes(
d?.kind),P=d?.result&&!N?d.result:b?.settled?b:null;D(()=>{d?.state==="failed"?(A(d.error?.error||"Try again."),c(null),k(!1),y(null)):N&&d?.state==="succeeded"?(c(null),_()):l&&!d&&!i?.[l]&&(c(null),
A("Connection lost. Check the destination before retrying."))},[l,d,i,N]);async function G(j){let U=++S.current;M(!0),A("");try{if(h&&!j){let se=await Be(Ur,{action:"status"});if(U!==S.current)return;
if(!se?.ok)throw new Error(se?.error||"Could not check GitHub setup.");if(v(se),!se.git||!se.gh)return}let X=await Be(Ts,{...m,id:t.id,kind:p,action:"review"});if(U!==S.current)return;if(!X||X.error){
A(X?.error||"Could not review the game."),y(se=>se&&{...se,review:null});return}y(X),k(!!(j&&X.review))}catch(X){U===S.current&&A(Fe(X,"review the game"))}finally{U===S.current&&M(!1)}}o(G,"review"),D(
()=>(l||G(!1),()=>{S.current+=1}),[p,R]);function O(j,U){S.current+=1,M(!1),A(""),k(!1),y(X=>X&&{...X,review:null,blocking:[],warnings:[],manifest:null,removed:[]}),g(X=>({...X,[j]:U,...j==="account"?
{repo:void 0,copyright:void 0}:{}})),["mode","format","account","bump"].includes(j)&&_()}o(O,"change");function q(j){j!==p&&(y(null),v(null),k(!1),u(j))}o(q,"tab");async function $(j){M(!0),A("");let U=j!==
"confirm",X=await Nn(e,U?Ur:Ts,U?{action:j,id:t.id}:{action:j,id:t.id,kind:p,review:b.review});M(!1),X.error?(A(X.error),k(!1),y(null)):c(X.job?.id||X.requestId)}o($,"begin");async function J(){try{let j=await Be(
Ts,{action:"cancel",id:t.id,requestId:l});j?.ok||A(j?.error)}catch(j){A(Fe(j,"cancel sharing"))}}o(J,"cancel");async function H(){let j=await e.os.pickOpenPath({directories:!0,title:"Export destinatio\
n"});j&&O("destination",j)}o(H,"browse");function ee(j,U,X,se){let ge=(x&&U!=="bump"?X:m[U])??X??"";return a(Bn,{name:j,children:U==="destination"&&e.os?.pickOpenPath?f("div",{className:"cs-share-path",
children:[a("input",{"aria-label":j,value:ge,onChange:be=>O(U,be.target.value)}),a(F,{variant:"outline",size:"sm",onClick:()=>{H()},children:"Browse"})]}):x?a("strong",{children:ge}):se?a("select",{"a\
ria-label":j,value:ge,onChange:be=>O(U,be.target.value),children:se.map(be=>a("option",{value:be,children:be},be))}):a("input",{"aria-label":j,value:ge,maxLength:U==="changes"?300:void 0,onChange:be=>O(
U,be.target.value)})})}o(ee,"field");let V=b?.manifest,Q=[...new Set([b?.github?.login,...w?.accounts||[]].filter(Boolean))],oe=h&&w&&(!w.gh||!w.git||b?.blocking?.some(j=>["GH_MISSING","GH_SIGNED_OUT"].
includes(j.code))),le=b?.repo?.state==="missing"?"Create & publish":b?.published?"Publish update":"Publish",re=m.format==="zip"?"Export ZIP":"Export folder",Re=b?.review&&(!h||x);return f(yt,{className:"\
cs-share",bodyClassName:"cs-share-inner",children:[f(ct,{children:[a(dt,{children:h?"Publish to GitHub":"Export game"}),a("span",{children:h?"Publish your files to a public repository using GitHub CLI\
.":"Save your game as a folder or ZIP file without uploading it."})]}),P?a(eE,{ctx:e,result:P,close:n}):T?f("div",{className:"cs-share-result",role:"status",children:[tE[d?.step]||"Connecting…",d&&!N&&
["starting","checking"].includes(d.step)?a(F,{variant:"outline",onClick:()=>{J()},children:"Cancel"}):null,E]}):f(pn,{children:[a(Mp,{label:"Destination",value:p,change:q,choices:[["export","Export","\
desktop-download"],["publish","GitHub","github"]]}),f("div",{className:"cs-share-body",children:[f("div",{className:"cs-share-game",children:[r?.thumb?a("img",{src:r.thumb,alt:""}):a(z,{name:"game",size:36}),
f("div",{children:[a("h3",{children:t.displayTitle||t.title}),f("code",{children:[b?.version?"v"+b.version:"",V?" · "+V.length+" files · "+ry(V.reduce((j,U)=>j+U.size,0)):""]})]})]}),a(Bn,{name:"Con\
tents",children:x?a("strong",{children:m.mode==="source"?"Source":"Game only"}):a(Mp,{label:"Contents",value:m.mode,change:j=>O("mode",j),choices:[["source","Source"],["game","Game only"]]})}),V?a(Bn,
{name:"ROM",children:a("code",{children:b.rom||"Not included"})}):null,h?oe?a(ny,{ctx:e,setup:w,install:$,refresh:_}):b?.github?.signedIn?f(pn,{children:[Q.length>1&&!x?ee("Account","account",b.github.
login,Q):f(Bn,{name:"Account",children:["@",b.github.login]}),a(Bn,{name:"Visibility",children:a("strong",{children:"Public"})}),b.published||x?a(Bn,{name:"Repository",children:a("code",{children:b.repo.
name})}):ee("Repository","repo",b.repo.name),ee("License","license",b.licence,b.licenses),ee("Copyright","copyright",b.copyright),b.published?ee("Version bump","bump","patch",["patch","minor","major"]):
null,ee("Changelog","changes",b.changes||m.changes),b.published?f("details",{children:[a("summary",{children:"Publish history"}),[b.published,...b.published.history||[]].map(j=>a(Bn,{name:"v"+j.version,
children:f("code",{children:[j.commit.slice(0,8)," · ",j.source?"Source":"Game only"]})},j.commit))]}):null]}):null:f(pn,{children:[a(Bn,{name:"GitHub account access",children:f("strong",{className:"\
cs-share-ok",children:[a(z,{name:"shield",size:14})," None"]})}),a(Bn,{name:"Format",children:a(Mp,{label:"Format",value:m.format,change:j=>O("format",j),choices:[["folder","Folder"],["zip","ZIP"]]})}),
ee("Destination","destination",b?.destination),ee("Name","name",b?.name)]}),b?.removed?.length?f("details",{open:!0,children:[f("summary",{children:["Removed from this version (",b.removed.length,")"]}),
b.removed.map(j=>a("div",{children:j},j))]}):null,V?a(ZS,{report:b,github:h}):null,oe?null:b?.warnings?.map((j,U)=>a("div",{className:"cs-share-warn",children:j.message},U)),oe?null:b?.blocking?.map((j,U)=>a(
"div",{role:"alert",children:j.message},U)),E?a("div",{role:"alert",children:E}):null]}),f("div",{className:"cs-share-actions",children:[a(F,{variant:"ghost",onClick:x?()=>k(!1):n,children:x?"Back":"C\
ancel"}),oe?a(F,{variant:"outline",disabled:C,onClick:_,children:"Check again"}):a(F,{disabled:C||h&&b?.github?.signedIn&&!m.changes?.trim()&&!E,onClick:()=>Re?void $("confirm"):void G(!0),children:C?
"Checking…":Re?h?le:re:h?"Review upload":"Review export"})]})]})]})}o(nE,"SharePanel");var oy=`.cs-game-actions,.cs-share-actions,.cs-share-game,.cs-share-setup{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.cs-game-actions{align-self:end}.cs-share[role=dialog]{position:fixed;i\
nset:0 0
0 auto;width:min(76vw,920px);max-width:100vw;height:100%;max-height:100%;display:flex;flex-direction:column;gap:15px;transform:none;translate:none;border-radius:0;background:var(--ui-bg-editor);color:\
var(--ui-text-primary);
padding:20px 22px 0;font-size:13px;overflow:hidden}.cs-share .cs-share-inner{display:flex;flex:1;flex-direction:column;gap:14px;min-height:0;overflow:hidden;padding:0}.cs-share [data-slot=dialog-heade\
r]{
display:flex;flex-flow:row wrap;align-items:center;gap:12px;padding-right:28px;color:var(--ui-text-secondary)}.cs-share h2,.cs-share h3{font:700 22px/1.25 ${He};margin:0;text-transform:uppercase;color\
:var(--ui-text-primary)}
.cs-share-body{flex:1;min-height:0;overflow:auto;overflow-wrap:anywhere}.cs-share-options{display:flex;gap:3px;padding:3px;border:1px solid var(--ui-stroke-secondary);background:var(--ui-bg-secondary)\
;
border-radius:7px}.cs-share-options button{color:var(--ui-text-secondary);display:flex;justify-content:center;align-items:center;gap:8px;border:1px solid transparent;padding:6px 10px;cursor:pointer;ba\
ckground:transparent;
border-radius:5px;flex:1;white-space:nowrap}.cs-share-options button:hover{color:var(--ui-text-primary);background:var(--ui-bg-quaternary)}.cs-share-options [aria-pressed=true]{background:color-mix(in\

srgb,var(--ui-accent) 21%,transparent);color:var(--ui-text-primary);border-color:color-mix(in srgb,var(--ui-accent) 40%,transparent)}.cs-share-game{gap:14px;margin:4px 0 16px}.cs-share-game img{width:\
76px;
height:68px;border-radius:6px;image-rendering:pixelated}.cs-share code{font:12px/1.6 ${Z};color:var(--ui-text-secondary);overflow-wrap:anywhere}.cs-share-row{display:flex;flex-wrap:wrap;align-items:ce\
nter;
gap:6px 12px;justify-content:space-between;border-top:1px solid var(--ui-stroke-secondary);padding:7px 0;min-height:46px}.cs-share-row>span{color:var(--ui-text-secondary)}.cs-share-path{display:flex;j\
ustify-content:flex-end;
gap:6px;width:min(62%,480px)}.cs-share-row .cs-share-path input{flex:1;min-width:0}.cs-share-row input,.cs-share-row select{width:min(62%,480px);padding:6px 9px;background:var(--ui-bg-secondary);borde\
r:1px
solid var(--ui-stroke-secondary);border-radius:5px;font-size:13px;color:var(--ui-text-primary)}.cs-share-row select{width:auto;max-width:100%}.cs-share summary{cursor:pointer;color:var(--ui-accent);pa\
dding:12px
0}.cs-share details .cs-share-row{min-height:32px;font:12px/1.4 ${Z}}.cs-share-actions{justify-content:space-between;padding:12px 0;border-top:1px solid var(--ui-stroke-secondary)}.cs-share-ok{color:v\
ar(--ui-green);
display:flex;align-items:center;gap:6px}.cs-share-setup,.cs-share-warn,.cs-share [role=alert]{padding:7px 0}.cs-share-warn{color:var(--ui-yellow, var(--ui-text-secondary))}.cs-share [role=alert]{color\
:var(--ui-red)}
.cs-share-result{display:grid;gap:16px;margin:auto 0;overflow:auto}@media(max-width:760px){.cs-share[role=dialog]{width:100vw;padding:14px 14px 0}.cs-share-row input,.cs-share-path{width:100%}}`;var sy=`.cs-dev{align-items:center;background:var(--ui-bg-quaternary);display:flex;flex-wrap:wrap;gap:8px 14px;padding:11px 14px}.cs-dev .dot{background:var(--ui-text-quaternary);flex:none;height:8px;\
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
5cqw/1.3 ${Z};gap:3cqw;height:100%;letter-spacing:.06em;padding:6cqw;text-align:center;text-transform:uppercase;width:100%}.cs-cart .ph small{color:var(--ui-text-quaternary);font-size:3.6cqw}.cs-cart
.hov{display:grid;inset:0;opacity:0;place-items:center;position:absolute;transition:opacity .15s}.cs-gcard:hover .cs-cart .hov,.cs-cart:focus-visible .hov{opacity:1}.cs-cart .hov span{background:var(-\
-ui-accent);
border-radius:50%;color:var(--ui-bg-editor);display:grid;height:18cqw;place-items:center;width:18cqw}.cs-cart.ghost::before{filter:grayscale(1);opacity:.28}.cs-cart.ghost .slot{color:var(--ui-text-sec\
ondary)}
.cs-gcard .info{display:flex;flex-direction:column;gap:4px;min-width:0}.cs-gcard h3{font:700 20px/1 ${He};letter-spacing:.03em;margin:0;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase;\

white-space:nowrap}.cs-gtag{color:var(--ui-text-secondary);font-size:12px;line-height:1.4;margin:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-gtag.none{color:var(--ui-text-quaternar\
y);
font-style:italic}.cs-gtag.bad{color:var(--ui-red)}.cs-gline{align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:11px ${Z};gap:4px 12px;min-height:18px}.cs-gst{align-item\
s:center;
display:inline-flex;font:700 10px/1 ${Z};gap:6px;letter-spacing:.08em;text-transform:uppercase;white-space:nowrap}.cs-gst i{background:currentColor;border-radius:50%;height:7px;width:7px}.cs-gst.good{\

color:var(--ui-green)}.cs-gst.warn{color:var(--ui-yellow)}.cs-gst.bad{color:var(--ui-red)}.cs-gst.quiet{color:var(--ui-text-tertiary)}.cs-cart .nocover{align-items:center;background:color-mix(in srgb,\
black
72%,transparent);border-radius:1cqw;bottom:17.5%;color:white;display:inline-flex;font:700 3.4cqw/1 ${Z};gap:1.4cqw;letter-spacing:.08em;padding:1.4cqw 2.2cqw;position:absolute;right:16%;text-transform\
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

color:var(--ui-text-secondary);display:inline-flex;font:700 10.5px/1 ${Z};gap:8px;letter-spacing:.08em;padding:7px 11px;text-transform:uppercase;white-space:nowrap}button.cs-hwchip{cursor:pointer}
button.cs-hwchip:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-hwchip i{background:var(--ui-text-quaternary);border-radius:50%;height:7px;width:7px}.cs-hwchip.on i{backgrou\
nd:var(--ui-green);
box-shadow:0 0 0 3px color-mix(in srgb,var(--ui-green) 22%,transparent)}.cs-empty{align-items:start;display:grid;gap:48px;grid-template-columns:minmax(0,560px) minmax(0,1fr)}.cs-empty>.cs-col{gap:16px\
}
.cs-empty>.cs-art{max-width:340px}.cs-gfolder{align-items:center;display:flex;flex-wrap:wrap;gap:4px 10px;margin-top:8px;min-width:0}.cs-gfolder>.cs-mono{min-width:0;overflow:hidden;text-overflow:elli\
psis;
white-space:nowrap}`;var iy=`.cs-mine{display:flex;flex-direction:column;gap:14px}.cs-sr{clip:rect(0 0 0 0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}.cs-flash .cs-col{gap:10px}.cs-flash-fa\
cts{display:grid;
gap:6px 14px;grid-template-columns:max-content minmax(0,1fr);margin:0}.cs-flash-fact{display:contents}.cs-flash-fact dt{color:var(--ui-text-tertiary);font-size:12px}.cs-flash-fact dd{color:var(--ui-te\
xt-primary);
font-size:12.5px;margin:0;min-width:0}.cs-flash-fact dd.mono{font:11.5px ${Z};overflow-wrap:anywhere}.cs-flash-warn{color:var(--ui-yellow);font-size:12.5px;margin:0}.cs-flash-notes{color:var(--ui-text\
-secondary);
display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-flash-devices{display:flex;flex-direction:column;gap:6px}.cs-delete .cs-why{font-size:11px;font-style:normal;ma\
rgin-left:8px;
opacity:.8}`;async function Vn(e,t={},n){try{return await Be(am,{action:e,...t},n)}catch(r){return{ok:!1,error:Fe(r,"install on your Chromatic")}}}o(Vn,"askDevice");var Tp=xe(0),Pp=xe(0),Ai=new Map,rE=["scanning","dispatching","flashing"],oE={succeeded:"Installed on Chromatic",failed:"Install failed",refused:"Install failed",unknown:"Install outcome unknown"},sE=o(
()=>Tp.set(Tp.get()+1),"followFlashes"),ay=o(()=>Pp.set(Pp.get()+1),"forgetDeviceStatus");function ly(e){e?.requestId&&Ai.set(e.requestId,ln(e)?"following":"told"),sE()}o(ly,"followFlash");var ln=o(e=>!!e&&
e.phase!=="settled","writing");function Fl(e){return ln(e)?e.stage?`Installing on Chromatic… (${e.stage})`:"Installing on Chromatic…":oE[e?.outcome]??null}o(Fl,"flashLabel");function cy(e){e.outcome===
"succeeded"?I.notify({kind:"success",message:`Installed on Chromatic: ${e.title??"the game"}`}):(e.outcome==="failed"||e.outcome==="refused")&&I.notify({kind:"error",message:`Install failed${e.error?`\
: ${e.error}`:"."}`})}o(cy,"tell");function iE(e){for(let t of e){let n=Ai.get(t.requestId);ln(t)?n!=="told"&&Ai.set(t.requestId,"following"):n==="following"&&(Ai.set(t.requestId,"told"),cy(t))}}o(iE,
"observe");function _p(e){let t=Te(),n=te(Tp),r=te(Pp),s=(e??[]).filter(p=>p.deviceOp).map(p=>({...p.deviceOp,game:p.id})),i=ve({queryKey:[W,"deviceInstall",r],queryFn:o(()=>Vn("status"),"queryFn"),enabled:n>
0||s.some(ln),refetchInterval:o(p=>{let u=p.state.data;return Object.values(u?.records??{}).some(ln)||rE.includes(u?.session?.state)||s.some(ln)?1e3:!1},"refetchInterval"),refetchOnWindowFocus:!1,retry:!1}),
l=i.data?.ok===!0?Object.values(i.data.records??{}).filter(p=>p?.game):[],c=Object.fromEntries([...s,...l].map(p=>[p.game,p]));return D(()=>{n>0&&i.refetch?.()},[n]),D(()=>{iE(l),l.some(p=>p.phase==="\
settled"&&Ai.get(p.requestId)==="told")&&t.invalidateQueries({queryKey:[W,"games"]})},[i.data]),{ops:c,check:o(async p=>{let u=await Vn("check",{game:p.id});u.ok!==!0?I.notify({kind:"error",message:u.
error||"The install could not be checked."}):u.record?.outcome==="unknown"?I.notify({kind:"info",message:"The install outcome is still unknown."}):u.record&&cy(u.record),t.invalidateQueries({queryKey:[
W,"games"]}),i.refetch?.()},"check")}}o(_p,"useDeviceOps");function dy(){return a("div",{"aria-hidden":!0,className:"cs-art"})}o(dy,"Art");function py({ctx:e,path:t}){return typeof t!="string"||!t?null:f("div",{className:"cs-gfolder",children:[a("span",{className:"cs-faint",children:"Games folder"}),a("span",{className:"cs-mono",title:t,
children:t}),f(F,{onClick:o(()=>{Yt(e,t,"The games folder is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"ghost",children:[a(z,{name:"folder-opened",size:14}),"\
Open games folder"]})]})}o(py,"GamesFolder");var uo=xe(null),uy=o(()=>te(uo),"useFlash"),aE={NOT_BUILT:"Build it first",CHANGED:"Changed since its build",ROM_CHANGED:"ROM changed",NO_PROVENANCE:"No checksum from its author",NOT_A_ROM:"Not a cart\
ridge ROM"};function Ll(e,{hardwareOn:t,busy:n}){return t?n?"Busy":e.state==="unchecked"?null:e.flash?.ok===!1?aE[e.flash.code]??"Not ready":e.flash||e.rom?null:"Build it first":"Needs your Chromatic"}
o(Ll,"installBlocked");var Ip=o(e=>uo.get()===e,"current");function xs(e,t){let n={...e,...t};return uo.set(n),n}o(xs,"show");async function ki(e,t){let n=xs({surface:t,game:e},{step:"finding"}),r=await Vn(
"devices",{game:e.id},12e4);if(!Ip(n)){r.session&&Vn("cancel",{session:r.session});return}let s=Array.isArray(r.devices)?r.devices:[];if(r.ok!==!0||!s.length){r.ok===!0||r.code==="NO_DEVICE"?xs(n,{step:"\
none",diagnostics:r.diagnostics??[]}):(uo.set(null),I.notify({kind:"error",message:r.error||"Install on Chromatic could not start."}));return}let i=xs(n,{step:"choose",session:r.session,devices:s,diagnostics:r.
diagnostics??[]});s.length===1&&await Dp(i,s[0].choice)}o(ki,"startFlash");async function Dp(e,t){let n=xs(e,{step:"reading"}),r=await Vn("confirm",{session:e.session,choice:t});if(Ip(n)){if(r.ok!==!0){
zl(),I.notify({kind:"error",message:r.error||"The game could not be read."});return}xs(n,{step:"confirm",facts:r})}}o(Dp,"chooseDevice");async function my(e){let t=xs(e,{step:"sending"}),n=await Vn("f\
lash",{session:e.session,confirm:e.facts.confirm});Ip(t)&&uo.set(null),ly(n.record),n.ok!==!0&&I.notify({kind:"error",message:n.error||"Install failed."})}o(my,"confirmFlash");function zl(){let e=uo.get();
!e||e.step==="sending"||(uo.set(null),e.session&&Vn("cancel",{session:e.session}))}o(zl,"closeFlash");var lE=36e5;function fy(e){let t=Te(),n=ve({queryKey:[W,"gameUpdates",e],queryFn:o(()=>Be(hm,{}),"queryFn"),refetchOnMount:"always",refetchInterval:lE,refetchOnWindowFocus:!1,retry:!1});D(()=>{n.data&&
t.invalidateQueries({queryKey:[W,"games"]})},[n.data])}o(fy,"useUpdateCheck");function hy(e){let{version:t,remoteVersion:n}=e??{};return t&&n&&t!==n?`Update available: ${t} → ${n}`:"Update available"}
o(hy,"updateLabel");var by="Make this game’s card: draw a 160x144 pixel-art cover in the game’s own palette and write its tagline, description and genres, with chromatic_game_info.",gy={ready:["good","Ready"],changed:[
"warn","Changed"],failed:["bad","Build failed"],unbuilt:["quiet","Not built"],romChanged:["bad","ROM changed"]};function cE(e,t,n){return t.state==="romChanged"?{icon:"play",label:"Play",tone:"outline",
disabled:!0,title:"ROM changed since it was installed",run:o(()=>null,"run")}:Et(t)&&!["ready","unchecked"].includes(t.state)?{icon:"play",label:"Play",tone:"outline",disabled:!0,title:"No ROM to play",
run:o(()=>null,"run")}:t.state==="failed"?{icon:"tools",label:"Fix in chat",tone:"outline",title:"Puts the build error in its chat, not sent",run:o(()=>gn(e,t,Af(t)),"run")}:t.state==="unbuilt"?{icon:"\
play",label:"Build in chat",title:"Puts a build prompt in its chat, not sent",run:o(()=>gn(e,t,js(t)),"run")}:t.state==="changed"?{icon:"play",label:"Build & play",title:`Edited since its last build: \
puts a build prompt in its chat, not sent. ${ae} shows it beside the chat when it is built.`,run:o(()=>gn(e,t,js(t)),"run")}:{icon:"play",label:"Play",title:`Play ${t.displayTitle||t.title} on the Emu\
lator page`,run:o(()=>n(t.id),"run")}}o(cE,"primaryAction");function dE(e,t,n){let r=e.install;if(!r||!t)return[];let s=r.previous;return[r.update?.available?n("cloud-download","Update",()=>t.update(e)):
null,s?n("history",s.version?`Go back to ${s.version}`:"Go back",()=>t.goBack(e)):null,r.repair?n("refresh","Reinstall",()=>t.reinstall(e)):null]}o(dE,"changeRows");function pE({ctx:e,game:t,image:n,busy:r,
changes:s,deviceOp:i,hardwareOn:l,onInstall:c,onCheck:d,onDelete:p,onPlay:u,onMakeCover:h}){let[m,g]=B(!1),[b,y]=B(!1),x=L(null),k=t.displayTitle||t.title,w=cE(e,t,u),v=!["failed","unbuilt","romChange\
d"].includes(t.state),E=t.card??null,A=n?.cover??t.cover,C=E?.complete&&(t.imageVersion?A:!0),M=!Et(t),R=Ll(t,{hardwareOn:l,busy:r});D(()=>{if(!m)return;let T=o(()=>[...x.current?.querySelectorAll?.("\
.cs-gmenu button:not(:disabled)")??[]],"items"),N=o(G=>{x.current&&!x.current.contains(G.target)&&g(!1)},"onDown"),P=o(G=>{if(G.key==="Escape")g(!1),x.current?.querySelector(".cs-split .caret")?.focus?.();else if(G.
key==="ArrowDown"||G.key==="ArrowUp"){let O=T(),q=O.indexOf(document.activeElement);G.preventDefault(),O[(q+(G.key==="ArrowDown"?1:O.length-1))%O.length]?.focus?.()}},"onKey");return T()[0]?.focus?.(),
window.addEventListener("mousedown",N),window.addEventListener("keydown",P),()=>{window.removeEventListener("mousedown",N),window.removeEventListener("keydown",P)}},[m]);let K=o(async T=>{g(!1),y(!0);
try{await T()}finally{y(!1)}},"run"),S=o((T,N,P,{disabled:G=!1,why:O}={})=>f("button",{disabled:G,onClick:o(()=>{K(P)},"onClick"),role:"menuitem",title:O,type:"button",children:[a(z,{name:T,size:13}),
a("span",{children:N}),O&&G?a("em",{children:O}):null]},N),"item"),_=[...dE(t,s,S),t.state==="changed"&&t.webExport?S("play","Play last build",()=>u(t.id)):null,v?S("desktop-download","Install on Chro\
matic",()=>c(t),{disabled:!!R,why:R??void 0}):null,i?.outcome==="unknown"&&d?S("question","Check",()=>d(t)):null,M?S("comment-discussion","Open its chat",()=>gn(e,t)):null,M&&!C&&h?S("sparkle",A?"Fini\
sh card":"Make cover art",()=>h(t)):null,t.projectRoot?S("folder-opened","Show in folder",()=>Yt(e,t.projectRoot,"The game is on the computer running Hermes. Its folder path is copied.")):null,p?S("tr\
ash","Delete",()=>p(t),{disabled:r,why:r?"Busy":void 0}):null,a(lr,{name:"games.cardMenu",props:{ctx:e,game:t,hardwareOn:l,item:S}},"more")].filter(Boolean);return f("div",{className:"cs-split",ref:x,
children:[a(wt,{label:w.title,children:f("button",{className:`main ${w.tone??"solid"}`,disabled:r||b||w.disabled===!0,onClick:o(()=>{K(w.run)},"onClick"),type:"button",children:[a(z,{name:w.icon,size:13}),
w.label]})}),a("button",{"aria-expanded":m,"aria-haspopup":"menu","aria-label":`More for ${k}`,className:`caret ${w.tone??"solid"}`,disabled:r,onClick:o(()=>g(!m),"onClick"),type:"button",children:a(z,
{name:"chevron-down",size:12})}),m&&!r?a("div",{"aria-label":`${k} actions`,className:"cs-gmenu",role:"menu",children:_}):null]})}o(pE,"GameActions");function uE({layout:e}){let t=[...e?.problems??[],
...e?.warnings??[]];return t.length?f("span",{className:`cs-gst ${e.problems?.length?"bad":"warn"}`,title:t.map(n=>n.message||n.path||n.code).join(`
`),children:[a("i",{}),"Layout"]}):null}o(uE,"LayoutTag");function mE({folders:e}){return e?.length?f("span",{className:"cs-gst warn",title:e.join(`
`),children:[a("i",{}),"Same id"]}):null}o(mE,"DuplicateTag");var fE={succeeded:"good",failed:"bad",refused:"bad",unknown:"bad"};function hE({game:e,job:t,deviceOp:n}){if(Qe(t))return f("span",{className:"\
cs-gst change warn",children:[a("i",{}),Pr(t)]});let r=Fl(n),s=o((i,l)=>f("span",{className:`cs-gst change ${i}`,children:[a("i",{}),l]}),"tag");return ln(n)?s("warn",r):n?.outcome==="unknown"?s("bad",
r):e.install?.update?.available?s("good",hy(e.install.update)):r?s(fE[n.outcome]??"bad",r):null}o(hE,"ChangeTag");function xy({ctx:e,game:t,job:n=null,changes:r=null,deviceOp:s=null,hardwareOn:i,onInstall:l,
onCheck:c,onDelete:d,onPlay:p,onMakeCover:u}){let[h,m,g]=pr(t),b=t.displayTitle||t.title,y=t.card??null,x=Qe(n)||ln(s),k=!["unbuilt","failed","romChanged"].includes(t.state),w=k&&!x,[v,E]=gy[t.state]??
(t.state==="unchecked"?[]:gy.unbuilt),A=E?vf(t,{kind:!1}):[],C=A[A.length-1];return f("article",{className:"cs-gcard",children:[a(Fn,{disabled:!w,image:m,imageRef:h,pending:g,label:w?`Play ${b}`:b,note:k?
"Title screen after first play":"No build yet",onClick:o(()=>p(t.id),"onClick"),play:w,title:b}),f("div",{className:"info",children:[a("h3",{title:b,children:b}),t.state==="failed"&&t.error?a("p",{className:"\
cs-gtag bad",title:t.error,children:t.error}):y?.tagline?a("p",{className:"cs-gtag",title:[y.description||y.tagline,y.genres?.length?y.genres.join(" · "):null].filter(Boolean).join(`
`),children:y.tagline}):a("p",{className:"cs-gtag none",children:"No description yet"}),f("div",{className:"cs-gline",title:A.join(" · "),children:[E?f("span",{className:`cs-gst ${v}`,children:[a("i",
{}),E]}):null,a("span",{children:C}),a(hE,{deviceOp:s,game:t,job:n}),a(uE,{layout:t.layout}),a(mE,{folders:t.duplicateId})]})]}),f("div",{className:"cs-game-actions",children:[a(pE,{ctx:e,game:t,image:m,
busy:x,changes:r,deviceOp:s,hardwareOn:i,onCheck:c,onDelete:d,onInstall:l,onMakeCover:u,onPlay:p}),a(Gl,{ctx:e,game:t,busy:x})]})]})}o(xy,"GameCard");var Ir=xe(null),gE={OUTSIDE_GAMES:"Not in the games folder",NESTED_GAME:"Holds another game",NO_ROM_SHA:"No checksum from its author",NO_CHECKED_ROM:"Its checked ROM is gone"};async function wy(e){let t={
game:e,plan:null};Ir.set(t);let n;try{n=await Be(Ms,{action:"plan",id:e.id})}catch(r){n={ok:!1,error:Fe(r,"delete games")}}if(Ir.get()===t){if(n?.ok!==!0){Ir.set(null),I.notify({kind:"error",message:n?.
error||"The game could not be read."});return}Ir.set({game:e,plan:n})}}o(wy,"askDelete");var yy=o((e,t)=>t?"Delete":{game:"Game",source:"Source",everything:"Both"}[e],"label");function bE(e,t){return t.
trash?.ok===!1?"No trash for this folder":t.busy?"Busy":e.ok?null:gE[e.code]??"Not now"}o(bE,"why");function vy({ctx:e}){let t=te(Ir),n=t?.plan,r=t?t.game.displayTitle||t.game.title:"",s=o(async l=>{Ir.
set(null);let c=await Nn(e,Ms,{action:"delete",id:t.game.id,part:l,revision:n.revision});c.error&&I.notify({kind:"error",message:c.error})},"choose"),i=n?n.choices.map(l=>{let c=bE(l,n);return a(F,{disabled:!!c,
onClick:o(()=>{s(l.part)},"onClick"),size:"sm",title:c??void 0,variant:"destructive",children:c?f("span",{children:[yy(l.part,n.choices.length===1),a("em",{className:"cs-why",children:c})]}):yy(l.part,
n.choices.length===1)},l.part)}):[];return a(xt,{open:!!t,onOpenChange:o(l=>{l||Ir.set(null)},"onOpenChange"),children:t?f(yt,{className:"cs-delete",children:[a(ct,{children:a(dt,{children:`Delete ${r}\
?`})}),n?null:a(De,{quiet:!0,children:"Reading the game…"}),a(Mt,{children:[...i,a(F,{onClick:o(()=>Ir.set(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null})}o(vy,
"DeleteDialog");var Ay=o(e=>[`Player ${e?.player??"?"}`,e?.location].filter(Boolean).join(" · "),"deviceName");function xE(e){if(!e)return null;let t=e.gameVersion??String(e.romSha256??"").slice(0,12),n=e.device?.player?
` (Player ${e.device.player})`:"";return`Last flashed from this computer: ${t}${n}`}o(xE,"lastFlashedLine");function jl({label:e,value:t,mono:n=!1}){return f("div",{className:"cs-flash-fact",children:[
a("dt",{children:e}),a("dd",{className:n?"mono":void 0,children:t})]})}o(jl,"Fact");function Ul({diagnostics:e}){return e?.length?a("ul",{className:"cs-flash-notes",children:e.map((t,n)=>a("li",{children:t?.
message??String(t)},n))}):null}o(Ul,"Notes");function yE(e){if(e.step==="finding")return a(De,{children:"Looking for your Chromatic…"});if(e.step==="none")return f("div",{className:"cs-col",children:[
a("p",{children:"No Chromatic found"}),a(Ul,{diagnostics:e.diagnostics})]});if(e.step==="choose")return f("div",{className:"cs-col",children:[a("div",{className:"cs-flash-devices",role:"list",children:e.
devices.map(t=>a(F,{onClick:o(()=>{Dp(e,t.choice)},"onClick"),role:"listitem",size:"sm",variant:"outline",children:Ay(t)},t.choice))}),a(Ul,{diagnostics:e.diagnostics})]});if(e.step==="confirm"||e.step===
"sending"){let t=e.facts;return f("div",{className:"cs-col",children:[f("dl",{className:"cs-flash-facts",children:[a(jl,{label:"Version",value:t.version??"—"}),a(jl,{label:"Device",value:Ay(t.device)}),
a(jl,{label:"ROM size",value:Kt(t.sizeBytes,{unit:"KB"})}),a(jl,{label:"SHA-256",mono:!0,value:t.sha256})]}),t.lastFlashed?a("p",{className:"cs-faint",children:xE(t.lastFlashed)}):null,a("p",{className:"\
cs-flash-warn",role:"note",children:"This erases the game data on the cartridge, saves included."}),a(Ul,{diagnostics:e.diagnostics})]})}return f("div",{className:"cs-col",children:[a(De,{children:"Re\
ading the game…"}),a(Ul,{diagnostics:e.diagnostics})]})}o(yE,"body");function wE(e){let t=a(F,{disabled:e.step==="sending",onClick:zl,size:"sm",variant:"outline",children:"Cancel"},"cancel");return e.
step==="none"?[a(F,{onClick:o(()=>{ki(e.game,e.surface)},"onClick"),size:"sm",variant:"default",children:"Try again"},"again"),t]:e.step==="confirm"||e.step==="sending"?[a(F,{disabled:e.step==="sendin\
g",onClick:o(()=>{my(e)},"onClick"),size:"sm",variant:"default",children:"Install"},"install"),t]:[t]}o(wE,"actions");function Op({surface:e}){let t=uy(),n=!!(t&&t.surface===e);return a(xt,{open:n,onOpenChange:o(
r=>{r||zl()},"onOpenChange"),children:n?f(yt,{className:"cs-flash",children:[a(ct,{children:a(dt,{children:t.facts?.title||t.game.displayTitle||t.game.title})}),yE(t),a(Mt,{children:wE(t)})]}):null})}
o(Op,"FlashDialog");var vE=[["keep_mine","Keep mine"],["take_theirs","Take theirs"],["keep_both","Keep both"]];function AE(e,t,n){let r=t.expect?.baseline??{},s=e?_r(n,e):null;return!e||Qe(s)&&s.id!==t.id||e.install?.commit!==
r.commit||e.install?.mode!==r.mode}o(AE,"changedSince");function ky({ctx:e,jobs:t,games:n}){let r=vi(e),s=Object.values(t).find(d=>d.state==="needsChoice"&&r[d.id])??null,i=s?n.find(d=>d.id===s.game)??
null:null,l=s?AE(i,s,t):!1;D(()=>{s&&l&&Tr(e,s.id)},[s?.id,l]);let c=o(async d=>{let p=r[s.id];if(Tr(e,s.id),d==="keep_mine"||!p)return;let u=await Nn(e,p.method,{...p.params,choice:d,expect:s.expect});
u.error&&I.notify({kind:"error",message:u.error})},"choose");return a(xt,{open:!!(s&&!l),onOpenChange:o(d=>{!d&&s&&Tr(e,s.id)},"onOpenChange"),children:f(yt,{className:"cs-dl-choice",children:[a(ct,{children:a(
dt,{children:"You edited this game"})}),a(Mt,{children:vE.map(([d,p])=>a(F,{onClick:o(()=>{c(d)},"onClick"),size:"sm",variant:d==="keep_mine"?"outline":"default",children:p},d))})]})})}o(ky,"ChoiceDia\
log");var kE=66e4;function Sy(){let[e,t]=B(""),[n,r]=B(null),[s,i]=B(null),l=L(""),c=L(0);return{link:e,change:o(u=>{l.current=u,t(u),i(h=>h&&h.link!==u.trim()?null:h)},"change"),reading:n,read:o(async()=>{
let u=l.current.trim();if(!u)return;let h=++c.current,m;r(u);try{m={link:u,answer:await Be(pm,{link:u},kE)}}catch(g){m={link:u,error:Fe(g,"read game links")}}h===c.current&&(r(null),l.current.trim()===
u&&i(m))},"read"),review:s,close:o(()=>i(null),"close")}}o(Sy,"useLinkReview");function Ey({review:e}){let t=e.reading!==null&&e.reading===e.link.trim();return f("div",{className:"cs-dl-link",children:[
a("input",{"aria-label":"Game link",onChange:o(n=>e.change(n.target.value),"onChange"),onKeyDown:o(n=>{n.key==="Enter"&&(n.preventDefault(),t||e.read())},"onKeyDown"),placeholder:"Game link",spellCheck:!1,
value:e.link}),a(F,{disabled:t||!e.link.trim(),onClick:o(()=>{e.read()},"onClick"),size:"sm",variant:"outline",children:t?"Reading…":"Read"})]})}o(Ey,"LinkBox");function SE(e){return e.trash?.ok===!1?"No trash for this folder":e.busy?"Busy":e.choices?.find(t=>t.part==="everything")?.ok===!1?"Not now":null}o(SE,"blocker");var EE=60,Ky=o(e=>e.toLowerCase().toUpperCase().
toLowerCase(),"fold");function KE(e,t){return[...e].length>EE?"Too long":t.some(n=>Ky(n)===Ky(e))?"Taken":null}o(KE,"titleBlocker");var CE=o((e,t)=>`${e} ${t}${e===1?"":"s"}`,"plural");function Gp({title:e,
items:t}){return t.length?f("section",{children:[a("h4",{children:e}),a("ul",{children:t.map(n=>a("li",{children:n},n))})]}):null}o(Gp,"List");function NE({changes:e,plan:t}){let n=t.chats?.length??0;
return f("div",{className:"cs-dl-changes",children:[a(Gp,{items:[...e.deleted,...n?[CE(n,"chat")]:[]],title:"Deleted"}),a(Gp,{items:e.replaced,title:"Replaced"}),a(Gp,{items:e.added,title:"Added"})]})}
o(NE,"Changes");function Cy({conflict:e,mode:t,onChoose:n,onClose:r}){let[s,i]=B(null),{holder:l,rename:c}=e,d=t?e.changes?.[t]:null,p=s?.plan,[u,h]=B(()=>new Set);D(()=>h(new Set),[e]),D(()=>Ko("game\
s.removed",v=>{v?.left&&h(E=>new Set(E).add(v.id))}),[]);let m=o(()=>{i(null),r()},"close"),g=o(v=>{i(null),n(v)},"choose"),b=o(async()=>{let v={plan:null};i(v);let E;try{E=await Be(Ms,{action:"plan",
id:l.id})}catch(A){E={ok:!1,error:Fe(A,"overwrite games")}}if(E?.ok!==!0){m(),I.notify({kind:"error",message:E?.error||"The game could not be read."});return}i(A=>A===v?{plan:E}:A)},"overwrite"),y=o(()=>[
a(ct,{children:a(dt,{children:`You already have ${l.title}`})},"head"),a(Mt,{children:[a(F,{onClick:o(()=>{b()},"onClick"),size:"sm",variant:"destructive",children:"Overwrite"},"overwrite"),a(F,{onClick:o(
()=>i({title:c.title}),"onClick"),size:"sm",variant:"default",children:"Rename"},"rename"),a(F,{onClick:m,size:"sm",variant:"outline",children:"Skip"},"skip")]},"foot")],"asking"),x=o(()=>{let v=p?SE(
p):null;return[a(ct,{children:a(dt,{children:`Overwrite ${l.title}?`})},"head"),p?a(NE,{changes:d,plan:p},"changes"):a(De,{quiet:!0,children:"Reading the game…"},"reading"),a(Mt,{children:[a(F,{disabled:!p||
!!v,onClick:o(()=>g({choice:"overwrite",holder:l.id,revision:p.revision}),"onClick"),size:"sm",title:v??void 0,variant:"destructive",children:v?f("span",{children:["Overwrite",a("em",{className:"cs-wh\
y",children:v})]}):"Overwrite"},"overwrite"),a(F,{onClick:m,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"confirmation"),k=o(()=>{let v=s.title.trim(),E=KE(v,c.taken.filter(M=>!u.
has(M.id)).map(M=>M.title)),A=!!v&&!E,C=o(()=>{A&&g({choice:"rename",holder:l.id,title:v})},"submit");return[a(ct,{children:a(dt,{children:"Rename"})},"head"),a(Wi,{"aria-label":"Title",autoFocus:!0,onChange:o(
M=>i({title:M.target.value}),"onChange"),onFocus:o(M=>M.target.select(),"onFocus"),onKeyDown:o(M=>{M.key==="Enter"&&!M.nativeEvent?.isComposing&&(M.preventDefault(),C())},"onKeyDown"),value:s.title},"\
title"),a(Mt,{children:[a(F,{disabled:!A,onClick:C,size:"sm",title:E??void 0,variant:"default",children:E?f("span",{children:["Rename",a("em",{className:"cs-why",children:E})]}):"Rename"},"rename"),a(
F,{onClick:m,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"renaming");return a(xt,{open:!!(t&&d),onOpenChange:o(v=>{v||m()},"onOpenChange"),children:t&&d?a(yt,{className:"cs-dl\
-conflict",children:o(()=>s===null?y():"title"in s?k():x(),"shown")()}):null})}o(Cy,"ConflictDialog");var Ny=[["game","Install game"],["game+source","Install game + source"]];function By(e){return e?e.ok?null:e.problems?.[0]?.message??"This game cannot be installed this way.":"This game has no source \
to install."}o(By,"blocker");var Fp=o(e=>Kt(e,e<1e6?{unit:"KB"}:{}),"bytes");function BE(e,t){let n=o(s=>e.modes?.[s]?.size,"size"),r=e.modes?.["game+source"]?.ok?n("game+source"):null;return t?n(t.mode)?
Fp(n(t.mode)):null:[n("game")?Fp(n("game")):null,r?`${Fp(r)} with source`:null].filter(Boolean).join(", ")||null}o(BE,"sizes");function RE(e){let t=new Set;return[...e.problems??[],...Object.values(e.
modes??{}).flatMap(r=>r?.problems??[]),...e.warnings??[]].filter(r=>{let s=r.message??r.code;return t.has(s)?!1:t.add(s)})}o(RE,"findings");function Ry({ctx:e,answer:t,jobs:n,games:r,onClose:s}){let[i,
l]=B(null),[c,d]=B(null),p=i?n[i.requestId]:null,u=Object.values(n).find(K=>K.kind==="install"&&K.game===t.id&&Qe(K))??null,m=(t.alreadyInstalled??[]).find(K=>K.sameSource)??null,g=m?null:t.conflict??
null,b=m?.id??g?.holder.id,y=b?r.find(K=>K.id===b):null,x=y?_r(n,y):null,k=p?.state==="failed"&&p.error?.code==="SOURCE_MOVED",w=Qe(p)||Qe(x)||!!u;D(()=>{(p?.state==="succeeded"||p?.state==="needsChoi\
ce")&&s()},[p?.state]);let v=o(async(K,S={})=>{let _={source:t.source,commit:t.commit,mode:K,title:t.title,identity:t.id,...S},T=await Nn(e,um,_);T.error?I.notify({kind:"error",message:T.error}):l({requestId:T.
job?.id??T.requestId,mode:K})},"install"),E=o((K,S,_,T)=>a("span",{title:_??void 0,children:a(F,{disabled:!!_||w||k,onClick:T,size:"sm",variant:K==="game"?"default":"outline",children:Qe(p)&&i?.mode===
K?Pr(p):S})},K),"button"),A=!!m&&m.ref===t.source?.ref&&m.commit===t.commit,C=m?[A?E("installed","Installed","This version is installed.",null):E(m.mode,"Update",By(t.modes?.[m.mode]),()=>v(m.mode,{holder:m.
id}))]:Ny.map(([K,S])=>E(K,S,By(t.modes?.[K]),()=>g?d(K):v(K))),M=A?[]:m?[m.mode]:Ny.map(([K])=>K),R=t.containsCode&&M.includes("game+source")?f("span",{className:"cs-gst warn",title:(t.plugins??[]).join(
`
`)||void 0,children:[a("i",{}),"Contains code"]},"code"):null;return f("article",{"aria-label":t.title,className:"cs-dl-review",children:[t.cover?a("img",{alt:`${t.title} cover art`,className:"cover",
src:t.cover}):null,f("div",{className:"cs-col",children:[a("h3",{children:t.title}),a("p",{className:"cs-dl-meta",children:[t.author,t.version,BE(t,m),t.licence].filter(Boolean).join(" · ")}),a("ul",
{className:"cs-dl-findings",children:RE(t).map(K=>a("li",{children:K.message},K.message??K.code))}),f("div",{className:"cs-dl-actions",children:[...C,u&&!(Qe(p)&&u.id===p.id)?f("span",{className:"cs-g\
st",children:[a("i",{}),Pr(u)]},"job"):null,R,a(F,{disabled:w,onClick:s,size:"sm",variant:"ghost",children:"Cancel"},"cancel")]})]}),g?a(Cy,{conflict:g,mode:c,onChoose:o(K=>{let S=c;d(null),v(S,{conflict:K})},
"onChoose"),onClose:o(()=>d(null),"onClose")}):null]})}o(Ry,"ReviewCard");async function Lp(e,t,n){let r=await Nn(e,t,n);r.error&&I.notify({kind:"error",message:r.error})}o(Lp,"changeGame");var My=o(e=>({update:o(t=>Lp(e,Fc,{id:t.id}),"update"),goBack:o(t=>Lp(e,cm,{id:t.id}),
"goBack"),reinstall:o(t=>Lp(e,Fc,{id:t.id,repair:!0}),"reinstall")}),"gameChanges");function ME({review:e}){let t=e.review;if(!t)return null;let n=t.error??(t.answer?.ok===!1&&!t.answer.problems?t.answer.
error:null);return n?a("p",{className:"cs-gtag bad",role:"alert",children:n}):t.answer?.ok===!1?a("ul",{className:"cs-dl-findings",role:"alert",children:t.answer.problems.map(r=>a("li",{children:r.message},
r.message))}):null}o(ME,"Read");function TE({job:e}){return f("article",{className:"cs-gcard",children:[a(zo,{disabled:!0,game:null,label:e.title,title:e.title}),f("div",{className:"info",children:[a(
"h3",{title:e.title,children:e.title}),a("div",{className:"cs-gline",children:f("span",{className:"cs-gst warn",children:[a("i",{}),Pr(e)]})})]})]})}o(TE,"Installing");function PE({jobs:e,games:t}){let n=Object.
fromEntries(t.map(s=>[s.id,s.displayTitle||s.title])),r=[...t.map(s=>_r(e,s)),...Object.values(e).filter(s=>s.kind==="install")].filter(Qe).map(s=>`${n[s.game]??s.title}: ${Pr(s)}`);return a("div",{"a\
ria-live":"polite",className:"cs-sr",children:[...new Set(r)].join(". ")})}o(PE,"Announcer");function Ty({ctx:e,cards:t=[],games:n,jobs:r}){let s=Sy(),i=s.review?.answer?.ok?s.review.answer:null,l=Object.
values(r).filter(c=>c.kind==="install"&&Qe(c)&&c.game!==i?.id);return f("section",{"aria-label":"Downloaded",className:"cs-dl",children:[f("div",{className:"cs-dl-head",children:[a("h3",{className:"cs\
-dl-title",children:"Downloaded"}),a(Ey,{review:s})]}),a(ME,{review:s}),i?a(Ry,{ctx:e,answer:i,games:n,jobs:r,onClose:s.close},`${s.review.link}:${i.commit}`):null,t.length||l.length?a("div",{className:"\
cs-shelf",children:[...t,...l.map(c=>a(TE,{job:c},c.id))]}):null,a(ky,{ctx:e,games:n,jobs:r}),a(PE,{games:n,jobs:r})]})}o(Ty,"Downloaded");function _E({hardwareOn:e,onSetUpDevice:t}){return e?f("div",{className:"cs-dev on",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Chromatic hardware tools are on"})]}):f("di\
v",{className:"cs-dev",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Playing in the emulator."}),a("span",{className:"cs-grow"}),a(F,{onClick:t,size:"sm",variant:"outline",children:"\
Set up my Chromatic"})]})}o(_E,"DeviceStrip");function Py({game:e,hardwareOn:t,label:n="Install"}){let{ops:r}=_p([e]),s=Ll(e,{hardwareOn:t,busy:Qe(e.job)||ln(r[e.id]??e.deviceOp)});return[a(ns,{disabled:!!s,
icon:"desktop-download",run:o(()=>ki(e,"bar"),"run"),title:s??void 0,variant:"outline",children:n},"install"),a(Op,{surface:"bar"},"dialog")]}o(Py,"InstallButton");function IE({hardwareOn:e,onSetUpDevice:t}){
return e?f("span",{className:"cs-hwchip on",children:[a("i",{}),"Chromatic tools on"]}):f("button",{className:"cs-hwchip",onClick:t,type:"button",children:[a("i",{}),"Emulator only · Set up my Chromat\
ic"]})}o(IE,"DeviceChip");function DE({games:e,ops:t}){let n=e.map(r=>[r,Fl(t[r.id]??r.deviceOp)]).filter(([,r])=>r);return a("div",{"aria-live":"polite",className:"cs-sr",children:n.map(([r,s])=>`${r.
displayTitle||r.title}: ${s}`).join(". ")})}o(DE,"FlashAnnouncer");function OE({onNewGame:e}){return f("article",{className:"cs-gcard",children:[a("button",{"aria-label":"New game",className:"cs-cart \
ghost",onClick:e,type:"button",children:a("span",{className:"slot",children:f("span",{className:"cs-col",style:{alignItems:"center",gap:8},children:[a(z,{name:"add",size:26}),a("span",{className:"cs-e\
yebrow",children:"New game"})]})})}),f("div",{className:"info",children:[a("h3",{style:{color:"var(--ui-text-tertiary)"},children:"Blank cartridge"}),a("p",{className:"cs-gtag none",children:"Make a n\
ew game with Hermes"})]})]})}o(OE,"NewGameCard");function GE({ctx:e,games:t,jobs:n={},device:r={ops:{},check:null},libraryError:s,hardwareOn:i,onPlay:l,onNewGame:c,onSetUpDevice:d,onMakeCover:p}){let u=t.
data?.games,h=a(py,{ctx:e,path:t.data?.gamesDir},"folder"),m=My(e),g=f(F,{onClick:c,size:"sm",variant:"default",children:[a(z,{name:"add",size:14}),"New game"]}),b=[a(Op,{surface:"shelf"},"flash"),a(vy,
{ctx:e},"delete"),a(DE,{games:u??[],ops:r.ops},"announce")],y=o(w=>a(xy,{ctx:e,game:w,job:_r(n,w),changes:m,deviceOp:r.ops[w.id]??w.deviceOp??null,hardwareOn:i,onCheck:r.check,onDelete:wy,onInstall:o(
v=>ki(v,"shelf"),"onInstall"),onMakeCover:p,onPlay:l},w.id),"card"),x=a(Ty,{ctx:e,cards:(u??[]).filter(w=>w.section==="downloaded").map(y),games:u??[],jobs:n},"downloaded"),k=s?a(gt,{children:s}):null;
return s&&!u?.length?[a(il,{title:"Your games"},"head"),f("div",{className:"cs-col",style:{gap:12,maxWidth:"72ch"},children:[a("div",{role:"alert",children:k}),a("div",{children:g})]},"err")]:u?u.length?
[a(il,{title:"Your games",children:[a(IE,{hardwareOn:i,onSetUpDevice:d},"hw"),a("span",{style:{display:"contents"},children:g},"new")]},"head"),k?a("div",{role:"alert",children:k},"err"):null,f("secti\
on",{"aria-label":"My games",className:"cs-mine",children:[a("h3",{className:"cs-dl-title",children:"My games"}),f("div",{className:"cs-shelf",children:[...u.filter(w=>w.section!=="downloaded").map(y),
a(OE,{onNewGame:c},"new")]})]},"mine"),x,h,...b]:[a(_E,{hardwareOn:i,onSetUpDevice:d},"dev"),f("div",{className:"cs-empty",children:[f("div",{className:"cs-col",children:[a("h2",{className:"cs-word cs\
-title",children:"No games yet"}),a(gt,{children:"Games you make with Hermes land here, ready to play in the emulator or install on your Chromatic."}),a("div",{className:"cs-actions",children:a(F,{onClick:c,
size:"sm",variant:"default",children:"Create a new game"})}),a("p",{className:"cs-faint",children:"Already have a GB Studio project? Ask Hermes to select it and it shows up here."}),h]}),a(dy,{})]},"e\
mpty"),x,...b]:[a(il,{title:"Your games"},"head"),a(De,{quiet:!0,children:"Reading your games…"},"wait")]}o(GE,"GamesPage");function _y({shell:e}){let t=e.games.data?.unavailable,n=Array.isArray(t)&&
t.length?"Some games could not be read.":null,r=Ol(e.ctx,e.viaProfile,e.games.data?.games),s=_p(e.games.data?.games);return fy(e.viaProfile),a(GE,{ctx:e.ctx,games:e.games,jobs:r,device:s,libraryError:e.
libraryError||n,hardwareOn:e.hardwareOn,onMakeCover:o(i=>{Pn("games.coverRequested",{game:i,prompt:by}),e.go("build",i.id)},"onMakeCover"),onNewGame:o(()=>e.go("build","new"),"onNewGame"),onPlay:e.play,
onSetUpDevice:e.setUpDevice})}o(_y,"Games");var Iy=`.cs-dl{display:flex;flex-direction:column;gap:14px;margin-top:8px}.cs-dl-head{align-items:center;display:flex;flex-wrap:wrap;gap:10px 18px}.cs-dl-title{font:700 13px/1 ${Z};letter-spacing:.1em\
;margin:0;
text-transform:uppercase}.cs-dl-link{align-items:center;display:flex;flex:1 1 320px;gap:8px;max-width:560px;min-width:0}.cs-dl-link input{background:var(--ui-bg-secondary);border:1px solid var(--ui-st\
roke-secondary);
border-radius:6px;color:var(--ui-text-primary);flex:1;font:12.5px ${Z};height:30px;min-width:0;padding:0 10px}.cs-dl-link input:focus-visible{outline:2px solid var(--ui-accent);outline-offset:1px}
.cs-dl-review{align-items:start;background:var(--ui-bg-quaternary);border-radius:8px;display:grid;gap:16px;grid-template-columns:auto minmax(0,1fr);max-width:720px;padding:14px}.cs-dl-review .cover{he\
ight:144px;
image-rendering:pixelated;width:160px}.cs-dl-review h3{font:700 20px/1 ${He};letter-spacing:.03em;margin:0;text-transform:uppercase}.cs-dl-meta{color:var(--ui-text-tertiary);font:11.5px ${Z};margin:0}\

.cs-dl-findings{color:var(--ui-text-secondary);display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-dl-findings:empty{display:none}.cs-dl-actions{align-items:center\
;
display:flex;flex-wrap:wrap;gap:8px 10px;margin-top:4px}.cs-gline .cs-gst.change{line-height:1.3;white-space:normal}.cs-gline .cs-gst.change i{flex:none}.cs-dl .cs-sr{clip:rect(0 0 0 0);height:1px;ove\
rflow:hidden;
position:absolute;white-space:nowrap;width:1px}.cs-dl-conflict .cs-why{font-size:11px;font-style:normal;margin-left:8px;opacity:.8}.cs-dl-changes{display:flex;flex-direction:column;gap:12px;max-height\
:50vh;
overflow-y:auto}.cs-dl-changes h4{font:700 11px/1 ${Z};letter-spacing:.08em;margin:0 0 6px;text-transform:uppercase}.cs-dl-changes ul{color:var(--ui-text-secondary);display:flex;flex-direction:column;\

font:12px ${Z};gap:2px;margin:0;overflow-wrap:anywhere;padding-left:16px}@container (max-width: 520px){.cs-dl-review{grid-template-columns:1fr}}`;var Dy={id:"games",label:"Games",Page:_y,css:[sy,Iy,iy,oy],register:ty,listens:{"games.removed":ay},events:{"games.coverRequested":"Make cover art (or Finish card) was picked for a game: { game, promp\
t }. The game opens on Build with the prompt in its message box, not sent.","games.chatPromptRequested":"A prompt for a game's own Build conversation (Fix or Build in chat, the player's Ask Hermes and\
 notes): { game, prompt }. Emitted by openGameChat (app/chat-insert.js), which opens the game on Build; the prompt waits in its message box, not sent, and sending it makes and binds the conversation w\
hen it has none. Never for a game without its source, which has no chat.","games.removed":"A delete removed a game, its ROM or its source, or an install overwrote a game: { id, part ('everything', 'ga\
me' or 'source'), deleted (the chat ids it deleted), left (the game left the library: a whole delete that finished) }. The Studio reads the library again whichever page is shown, Build lets go of the \
deleted chats, and the emulator tab beside the chat reads the game again (gone: it closes; no ROM: its player unloads). A delete that failed part way tells what it moved too."},slots:{"games.cardMenu":"\
Extra items at the end of a game's arrow menu on the shelf. Props: { ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }; return item(...) for a menu button. icon is a Codicon name, e.g\
. 'folder-opened', 'copy'."},contributes:{"build.gameActions":[Gl],"emulator.barActions":[Py]}};async function $l(e,t){let n=await e(lm,{id:t,summary:!0});if(n?.ok===!0||n?.code==="NO_GAME")return n;throw new Error(n?.error||"Could not read the game build.")}o($l,"readGameBuildStatus");function FE({game:e,open:t}){let n=ve({queryKey:[W,"captures",e?.id??null],queryFn:o(()=>mt(im,{id:e.id}),"queryFn"),enabled:!!(t&&e),refetchInterval:t?5e3:!1,retry:!1});if(!t)return null;let r=n.data?.
captures??[];return a("div",{className:"cs-rp-caps",children:n.isError?a(kr,{children:Fe(n.error,"list captures")}):r.length?r.map(s=>f("figure",{children:[s.kind==="screenshot"||/\.png$/i.test(s.path??
"")?a("img",{alt:"",src:s.url}):a("video",{controls:!0,src:s.url}),a("figcaption",{title:s.path,children:String(s.path??"").split("/").pop()})]},s.path??s.url)):a(kr,{children:"Screenshots and videos \
you take with the camera and video buttons beside the device land here and in the game's captures folder."})})}o(FE,"Captures");function Wl({ctx:e,game:t,player:n,focused:r,hardwareOn:s,capturesOpen:i,
onAsk:l,onToggleCaptures:c,onFull:d,backendReady:p=!0}){let u=t?.id===kt;return[f("div",{className:"cs-rp-bar",children:[a("span",{className:"cs-grow"}),a(wt,{label:"Lit while the player has keyboard \
focus. Keys typed on this page also reach the game.",children:f("span",{className:r?"cs-rp-focus on":"cs-rp-focus",children:[a("i",{}),a("span",{className:"cs-lbl",children:"Keyboard"})]})}),p&&t&&!u?
a(lr,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:s}}):null,Et(t)?null:a(ns,{disabled:!p||!n?.data?.url,icon:"comment-discussion",run:l,title:"Puts this frame and a note into the game's \
chat, not sent",variant:"ghost",children:"Ask Hermes"}),a(wt,{label:"Screenshots and videos of this game",children:a("span",{style:{display:"inline-flex"},children:f(F,{"aria-label":"Captures",disabled:!p||
!t,onClick:c,size:"sm",variant:i?"secondary":"ghost",children:[a(z,{name:"device-camera",size:14}),a("span",{className:"cs-lbl",children:"Captures"})]})})}),a(wt,{label:"Full screen",children:a("span",
{style:{display:"inline-flex"},children:a(F,{"aria-label":"Full screen",disabled:!n?.data?.url,onClick:d,size:"sm",variant:"ghost",children:a(z,{name:"screen-full",size:14})})})})]},"bar"),a(FE,{game:t,
open:p&&i},"caps")]}o(Wl,"EmulatorBar");function ql({game:e,rebuilt:t,onReload:n,onLater:r}){return a("div",{className:"cs-rp-over",children:t?f("div",{className:"cs-reload",role:"status",children:[a("span",{className:"dot"}),f("span",{children:[
a("b",{children:`Hermes rebuilt ${e.title}`}),a("span",{className:"cs-small",children:" · the player is still running the earlier build"})]}),a("span",{className:"cs-grow"}),f(F,{onClick:n,size:"sm",
variant:"default",children:[a(z,{name:"refresh",size:14}),"Load the new build"]}),a(F,{onClick:r,size:"sm",variant:"ghost",children:"Later"})]},"reload"):null})}o(ql,"OverPlayer");var Oy=".cs-bg[data-bg=platformer] canvas{bottom:0;filter:saturate(.78);image-rendering:pixelated;image-rendering:crisp-edges;left:0;opacity:.4;position:absolute}";function Hl(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}o(Hl,"rngOf");var ot=o((e,t)=>e.x<t.x+t.w&&e.
x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,"overlap"),Nt=32;function Gy(e){let t=Math.ceil(e.W/Nt)+1,n=Math.ceil((e.H+64)/Nt)+2,r=o(()=>Array.from({length:t*n},()=>[]),"mk"),s=o((i,l)=>{let c=Math.max(0,Math.
floor(l.x/Nt)),d=Math.min(t-1,Math.floor((l.x+l.w)/Nt)),p=Math.max(0,Math.floor((l.y+64)/Nt)),u=Math.min(n-1,Math.floor((l.y+l.h+64)/Nt));for(let h=p;h<=u;h++)for(let m=c;m<=d;m++)i[h*t+m].push(l)},"p\
ut");e.gw=t,e.gh=n,e.sGrid=r(),e.oGrid=r();for(let i of e.solids)s(e.sGrid,i);for(let i of e.oneways)i.mover||s(e.oGrid,i);e.stamp=0}o(Gy,"indexColliders");function mo(e,t,n,r){let s=[],i=++e.stamp,l=Math.
max(0,Math.floor((n.x-8)/Nt)),c=Math.min(e.gw-1,Math.floor((n.x+n.w+8)/Nt)),d=Math.max(0,Math.floor((n.y-8+64)/Nt)),p=Math.min(e.gh-1,Math.floor((n.y+n.h+8+64)/Nt));for(let u=d;u<=p;u++)for(let h=l;h<=
c;h++)for(let m of t[u*e.gw+h])m._st!==i&&(m._st=i,s.push(m));if(r)for(let u of r)s.push(u);return s}o(mo,"near");function Bt(e,t,n,r=.25){let s=null,i=null,l=!1;t.vy=Math.min(t.vy+r,5);let c=e.sGrid?
mo(e,e.sGrid,{x:t.x+Math.min(0,t.vx),y:t.y+Math.min(0,t.vy),w:t.w+Math.abs(t.vx),h:t.h+Math.abs(t.vy)}):e.solids,d=e.oGrid?mo(e,e.oGrid,{x:t.x+Math.min(0,t.vx),y:t.y,w:t.w+Math.abs(t.vx),h:t.h+Math.abs(
t.vy)+2},e.movers):e.oneways,p=t.x;if(t.x+=t.vx,t.vx!==0){for(let m of c)ot(t,m)&&(t.vx>0&&p+t.w<=m.x+.01?(t.x=m.x-t.w,l=!0):t.vx<0&&p>=m.x+m.w-.01&&(t.x=m.x+m.w,l=!0));t.x<0&&(t.x=0,l=!0),t.x+t.w>e.W&&
(t.x=e.W-t.w,l=!0)}let u=t.y+t.h,h=t.y;t.y+=t.vy;for(let m of c)ot(t,m)&&(t.vy>0&&u<=m.y+.01?(t.y=m.y-t.h,t.vy=0,s=m):t.vy<0&&h>=m.y+m.h-.01&&(t.y=m.y+m.h,t.vy=0,i=m));if(!n&&t.vy>=0)for(let m of d){let g=m.
y;t.x+t.w>m.x&&t.x<m.x+m.w&&u<=g+.01+Math.max(0,m.dy||0)+(m.dy<0?-m.dy:0)&&t.y+t.h>=g&&(t.y=g-t.h,t.vy=0,s=m)}return{ground:s,bumped:i,wall:l}}o(Bt,"physStep");function Fy(e,t,n){let r={x:t,y:n,w:1,h:1};
for(let s of mo(e,e.sGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+s.h)return!0;for(let s of mo(e,e.oGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+4)return!0;return!1}o(Fy,"solidAt");var fo=2,Ly=1e3/60,LE=150,zE=o(([e,t,n])=>.2126*e+.7152*t+.0722*n>140?"day":"night","skyFor");function jE(e,t){let n=t.getBoundingClientRect(),r=[];for(let s of e.querySelectorAll("[data-at-flat]")){if(s.
getAttribute?.("data-at-flat")==="arrival")continue;let i=s.getBoundingClientRect();i.width>=4&&r.push([Math.floor((i.left-n.left)/fo),Math.ceil((i.right-n.left)/fo)])}return r}o(jE,"flatSpans");function zy({
host:e,canvasEl:t,makeWorld:n,env:r,seed:s}){let{raf:i,caf:l,setTimer:c,clearTimer:d,afterPaint:p,getStyle:u,observeLayout:h,motion:m,isHidden:g,onVisibilityChange:b,onThemeChange:y}=r,x=null,k="",w="",
v="",E=null,A=null,C=null,M=0,R=null,K=null,S=o(()=>!!m?.matches,"still");e.style.setProperty("--cs-at-ground",`${48*fo}px`);let _=o(()=>{E!==null&&l(E),E=null,C=null},"pause"),T=o(J=>{if(E=null,g()||
S()){_();return}M+=Math.min(100,J-(C??J)),C=J;let H=0;for(;M>=Ly&&H<4;)x.step(),M-=Ly,H++;H&&x.render(),E=i(T)},"frame"),N=o(()=>{if(A=null,g())return;let J={width:e.offsetWidth,height:e.offsetHeight};
if(J.width<40||J.height<40){_();return}let H=Math.ceil(J.width/fo),ee=Math.ceil(J.height/fo),V=!!e.querySelector?.('[data-at-flat="arrival"]'),Q=jE(e,t),oe=JSON.stringify(Q),le=ua(e,u),re=zE(le.rgb);if(le.
css!==v&&e.style.setProperty("--cs-at-bg",le.css),v=le.css,!x||x.W!==H||x.H!==ee||k!==oe){let Re=x;if(x=n(s),x.build(H,ee,{flat:Q}),k=oe,t.style.width=`${H*fo}px`,t.style.height=`${ee*fo}px`,x.attach(
t,re),S())for(let j=0;j<90;j++)x.step();Re&&Object.assign(x,{score:Re.score,coinsGot:Re.coinsGot}),(V||Re?.arriving)&&(x.arrive(),x.arriving=V),x.render()}else w!==re&&(x.setPalette(re),x.render());!!x.
arriving!==V&&(V&&x.arrive(),x.arriving=V,x.render()),w=re,!S()&&E===null&&(E=i(T))},"sync"),P=o((J,H=!x)=>{g()||A!==null||R||(H?R=p(()=>{R=null,N()}):A=c(N,J))},"schedule"),G=o(()=>{R?.(),R=null,A!==
null&&d(A),A=null},"cancelSync"),O=o(()=>{(g()||S())&&_(),!R&&(G(),P(0))},"motionChanged"),q=o(()=>{if(g())_(),e.style.removeProperty("--cs-at-bg"),v="",K?.(),K=null;else if(!K){let J=h("data-at-flat",
()=>P(LE)),H=y(()=>P(0));K=o(()=>{J(),H()},"unwatchPage")}G(),P(0,!0)},"visibilityChanged"),$=b(q);return m?.addEventListener("change",O),q(),()=>{_(),G(),K?.(),$(),e.style.removeProperty("--cs-at-bg"),
e.style.removeProperty("--cs-at-ground"),m?.removeEventListener("change",O)}}o(zy,"runAttract");function Uy(e){let t=[],n=o(i=>i>=1&&i<=8,"isTop");for(let i=0;i<e.rows;i++){let l=0;for(;l<e.cols;){let c=e.at(l,i);if(n(c)&&!n(e.at(l,i-1))){let d=l;for(;d+1<e.cols&&n(e.at(d+1,i))&&!n(e.at(d+1,i-1));)
d++;t.push({x0:l*24,x1:(d+1)*24,y:e.oy+i*24}),l=d+1}else l++}}let r=[];for(let i of t){let l=Math.max(0,i.x0),c=Math.min(e.W,i.x1);c-l>=12&&r.push({...i,x0:l,x1:c})}let s=[];for(let i of r)for(let l of UE(
e,i))l.id=s.length,s.push(l);e.surfaces=s}o(Uy,"buildSurfaces");function UE(e,t){let n=o(c=>{let d={x:c-10/2,y:t.y-28,w:10,h:28-.5};for(let p of mo(e,e.sGrid,d))if(ot(d,p))return!1;return!0},"standFre\
e"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1),i=[],l=null;for(let c=Math.ceil(r);c<=s+1;c++){let d=c<=s&&n(c);d&&l===null&&(l=c),!d&&l!==null&&(c-1-l>=2&&i.push({...t,x0:Math.max(t.x0,l-
4),x1:Math.min(t.x1,c-1+4),l,r:c-1}),l=null)}return!i.length&&s<r&&n((t.x0+t.x1)/2)&&i.push({...t,l:(t.x0+t.x1)/2,r:(t.x0+t.x1)/2}),i}o(UE,"standRuns");function $E(e,t){let n=o((i,l)=>{let c={x:i-10/2,
y:l-28,w:10,h:28-.5};for(let d of mo(e,e.sGrid,c))if(ot(c,d))return!1;return!0},"standFree"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1);for(s<r&&(r=s=(t.x0+t.x1)/2);r<=s&&!n(r,t.y);)r++;for(;s>=
r&&!n(s,t.y);)s--;return t.l=r,t.r=s,s>=r}o($E,"trimSpan");function go(e,t,n){let r=null;for(let s of e.surfaces)Math.abs(s.y-n)<.6&&t>=s.x0-10/2&&t<=s.x1+10/2&&(!r||t>=s.x0&&t<=s.x1)&&(r=s);return r}
o(go,"surfaceAt");function Jn(e,t,n,r,s){let i={x:t-10/2,y:n-28,w:10,h:28,vx:0,vy:r==="jump"||r==="djump"?-6.6:0},l=r!=="walk",c=r==="through"?14:0,d=n,p=r!=="djump";for(let u=0;u<200;u++){d=Math.min(
d,i.y+28),!p&&u>0&&i.vy>=-.5&&(i.vy=-5.2,p=!0);let h=i.x+10/2,m=Math.abs(s-h)>1.2?Math.sign(s-h):0;i.vx=m*1.4;let g=Bt(e,i,c>0||!1,.25);if(c>0&&c--,i.y>e.H+10)return null;if(g.ground){if(g.ground.mover)
return null;if(!l){if(m===0)return null;continue}if(u===0)continue;return{s:go(e,i.x+10/2,i.y+28),frames:u,rise:n-d}}l=!0}return null}o(Jn,"simulate");function $y(e,t,n,r){let s={x:t-10/2,y:n-28,w:10,
h:28,vx:0,vy:-6.6},i=[];for(let l=0;l<200;l++){let c=s.x+10/2;s.vx=Math.abs(r-c)>1.2?Math.sign(r-c)*1.4:0;let d=Bt(e,s,!1,.25);if(s.y>e.groundY+10)return null;if(i.push({x:s.x+10/2,y:s.y+28*.45}),d.ground&&
l>0)return d.ground.mover?null:i}return null}o($y,"trail");function jp(e,t,n){let r={x:t.x,y:t.y,w:10,h:28,vx:0,vy:t.vy};for(let s=0;s<200;s++){let i=r.x+10/2;r.vx=Math.abs(n-i)>1.2?Math.sign(n-i)*1.4:
0;let l=Bt(e,r,!1,.25);if(r.y>e.groundY+10)return null;if(l.ground)return l.ground.mover?null:go(e,r.x+10/2,r.y+28)}return null}o(jp,"landsFrom");var jy=[-120,-84,-60,-42,-27,-14,0,14,27,42,60,84,120];
function Wy(e,t){let n=new Map,r=o((c,d,p,u)=>{if(!c||!c.s||c.s===t)return;let h=c.frames+24+(u==="walk"?0:u==="djump"?16:6),m=n.get(c.s.id);(!m||h<m.cost)&&n.set(c.s.id,{to:c.s.id,tx:d,lx:p,mode:u,cost:h})},
"keep"),s=new Set([Math.round(t.l),Math.round(t.r)]),i=Math.max(16,(t.r-t.l)/9);for(let c=t.l+i;c<t.r-6;c+=i)s.add(Math.round(c));let l=e.oneways.some(c=>!c.mover&&Math.abs(c.y-t.y)<.5&&c.x<=t.x0+1&&c.
x+c.w>=t.x1-1);for(let c of s){for(let d of jy)r(Jn(e,c,t.y,"jump",c+d),c,c+d,"jump");for(let d of jy)r(Jn(e,c,t.y,"djump",c+d),c,c+d,"djump");if(l)for(let d of[-21,0,21])r(Jn(e,c,t.y,"through",c+d),c,
c+d,"through")}for(let[c,d]of[[Math.round(t.l),-1],[Math.round(t.r),1]])for(let p of[18,36,60,90])r(Jn(e,c,t.y,"walk",c+d*p),c,c+d*p,"walk");return[...n.values()]}o(Wy,"edgesFor");function Ql(e,t){let n=e.
oneways,r=e.movers;e.oneways=e.oneways.filter(s=>!s.mover),e.movers=[];try{return t()}finally{e.oneways=n,e.movers=r}}o(Ql,"withoutMovers");function qy(e){Ql(e,()=>{for(let t of e.surfaces)e.edges.set(
t.id,Wy(e,t))})}o(qy,"buildEdges");function Hy(e,t){let n=e.surfaces.filter(c=>Math.abs(c.y-e.groundY)<1),r=o(()=>{let c=new Set;for(let d of n)if(!c.has(d.id))for(let p of bo(e,d.id).dist.keys())c.add(
p);return c},"reach"),s=o(c=>Math.round((c-e.oy)/24),"rowOf"),i=new Set,l=0;for(let c=0;c<90;c++){let d=r(),p=e.surfaces.filter(A=>!d.has(A.id)&&!i.has(A.id)).sort((A,C)=>C.y-A.y);if(!p.length)break;let u=p[0],
h=s(u.y),m=Math.floor(u.x0/24),g=Math.ceil(u.x1/24)-1,b=null,y=o((A,C)=>{if(A>=e.gTop-1||C<0||C+2>=e.cols)return!1;for(let M=C;M<C+3;M++)if(!t(M,A)||e.at(M,A)!==0||e.at(M,A-1)!==0||e.at(M,A-2)!==0||e.
at(M,A+1)!==0||M>0&&e.at(M-1,A)!==0&&M===C||e.at(M+1,A)!==0&&M===C+2)return!1;return!0},"tryAt");for(let A of[3,2]){for(let C of[m-1,g-1,m-3,g+1,Math.floor((m+g)/2)-1,m-4,g+2])if(y(h+A,C)){b={r:h+A,c:C};
break}if(b)break}if(!b){i.add(u.id);continue}let{r:x,c:k}=b;for(let A=k;A<k+3;A++)e.grid[x*e.cols+A]=5;let w={x:k*24,y:e.oy+x*24,w:72,h:8,kind:"ledge",step:!0};e.oneways.push(w);let v=e.gw;for(let A=Math.
max(0,Math.floor((w.y+64)/Nt));A<=Math.min(e.gh-1,Math.floor((w.y+w.h+64)/Nt));A++)for(let C=Math.max(0,Math.floor(w.x/Nt));C<=Math.min(v-1,Math.floor((w.x+w.w)/Nt));C++)e.oGrid[A*v+C].push(w);let E={
x0:w.x,x1:w.x+w.w,y:w.y,id:e.surfaces.length};if(!$E(e,E)){i.add(u.id);continue}e.surfaces.push(E),Ql(e,()=>{for(let A of e.surfaces)(A===E||Math.abs(A.y-E.y)<160&&A.x1>E.x0-160&&A.x0<E.x1+160)&&e.edges.
set(A.id,Wy(e,A))}),l++}return l}o(Hy,"connect");function bo(e,t){let n=new Map([[t,0]]),r=new Map,s=new Set;for(;;){let i=null,l=1/0;for(let[c,d]of n)!s.has(c)&&d<l&&(l=d,i=c);if(i===null)break;s.add(
i);for(let c of e.edges.get(i)||[]){let d=l+c.cost;d<(n.get(c.to)??1/0)&&(n.set(c.to,d),r.set(c.to,{from:i,e:c}))}}return{dist:n,prev:r}}o(bo,"shortest");function Yy(e,t,n){let r=n,s=null,i=0;for(;r!==
t&&i++<200;){let l=e.prev.get(r);if(!l)return null;s=l.e,r=l.from}return s}o(Yy,"firstEdge");function Qy(e,t){let n=e.W,r=e.H,s=e.cols;e.coinSpots=[],e.arcs=[];let i=o(b=>{for(let y of e.solids)if(ot({x:b.x-2,y:b.y-2,w:b.w+4,h:b.h+4},y))return!0;for(let y of e.oneways)if(!y.mover&&ot({x:b.x-1,
y:b.y,w:b.w+2,h:b.h+3},y))return!0;return b.x<2||b.x+b.w>n-2||b.y<14},"blocked"),l=n*r>38e4?56:42,c=o(b=>e.coinSpots.some(y=>Math.hypot(y.x-b.x,y.y-b.y)<l),"crowded"),d=o((b,y)=>{let x=[];for(let k of b){
let w={x:k.x,y:k.y,w:12,h:16};if(i(w)||c(w))return null;x.push(k)}for(let k of x)y&&(k.arc=y),e.coinSpots.push(k);return x},"add"),p=e.surfaces.map(b=>b.id).sort(()=>t()-.5),u=Math.max(3,Math.round(s/
5));Ql(e,()=>{for(let b of p){if(e.arcs.length>=u)break;let y=e.surfaces[b],x=(e.edges.get(b)||[]).filter(k=>k.mode==="jump"&&Math.abs(k.lx-k.tx)>=40&&e.surfaces[k.to].y<=y.y+4).sort(()=>t()-.5);for(let k of x){
let w=$y(e,k.tx,y.y,k.lx);if(!w)continue;let v=[],E=null;for(let K of w)(!E||Math.hypot(K.x-E.x,K.y-E.y)>=30)&&(v.push({x:Math.round(K.x)-6,y:Math.round(K.y)-8}),E=K);let A=v.slice(1,-1).filter(K=>!i(
{x:K.x,y:K.y,w:12,h:16}));if(A.length<3)continue;let C=Math.floor((A.length-Math.min(4,A.length))/2),M={from:b,to:k.to,tx:k.tx,lx:k.lx,coins:[]},R=d(A.slice(C,C+Math.min(4,A.length)),M);if(R){M.coins=
R,e.arcs.push(M);break}}}});let h=Math.max(30,Math.round(n*r/9e3)),m=[[],[],[],[]];for(let b of e.surfaces)b.r-b.l>=34&&m[Math.min(3,Math.floor(b.y/(e.groundY/4+.01)))].push(b);for(let b of m)b.sort(()=>t()-
.5);let g=[];for(let b=0;m.some(y=>y.length);b++){let y=m[b%4];y.length&&g.push(y.shift())}for(let b of g){if(e.coinSpots.length>=h)break;if(e.arcs.some(k=>k.from===b.id||k.to===b.id)&&t()<(l<50?.2:.6))
continue;let y=Math.max(1,Math.floor((b.r-b.l)/200)),x=(b.r-b.l)/y;for(let k=0;k<y&&e.coinSpots.length<h;k++){let w=b.l+k*x,v=w+x,E=v-w>=90&&t()<.6?3:2,A=30,C=t()<.25?52:0,M=(E-1)*A,R=w+M/2+t()*Math.max(
0,v-w-M);d(Array.from({length:E},(K,S)=>({x:Math.round(R+(S-(E-1)/2)*A)-6,y:b.y-22-C})))}}e.coinSpots=e.coinSpots.filter(b=>{if(b.arc)return!0;let y={x:b.x,y:b.y,w:12,h:16},x=null;for(let v of e.surfaces)
b.x+6>=v.l-1&&b.x+6<=v.r+1&&v.y>=b.y+16&&(!x||v.y<x.y)&&(x=v);if(!x)return!1;let k={x:b.x+6-10/2,y:x.y-28,w:10,h:28,vx:0,vy:0};if(ot(k,y))return!0;let w={...k,vy:-6.6};for(let v=0;v<90;v++){if(Bt(e,w,
!1),ot(w,y))return!0;if(w.vy===0&&v>2)break}return!1})}o(Qy,"placeCoins");function Vy(e,t,n,{flat:r=[]}={}){let s=Hl(n),i=Math.ceil(e/24),l=Math.max(4,Math.floor(t/24)),c=t-l*24,d=new Uint8Array(i*l),p=o((T,N)=>T<0||T>=i||N<0||N>=l?0:d[N*i+T],"at"),u=o((T,N,P)=>{T>=0&&T<i&&
N>=0&&N<l&&(d[N*i+T]=P)},"set"),h=o(T=>c+T*24,"cellY"),m=o((T,N)=>N>=1,"free"),g=l-2;for(let T=0;T<i;T++)u(T,g,1),u(T,g+1,2);let b=new Uint8Array(i),y=o((T,N)=>{for(let P=Math.max(0,T);P<=Math.min(i-1,
N);P++)b[P]=1},"claim"),x=o((T,N)=>{for(let P=T;P<=N;P++)if(P<2||P>i-3||b[P])return!1;return!0},"open"),k=[],w=o((T,N,P)=>{for(let G=1;G<=P;G++)u(T,g-G,6),u(T+1,g-G,6);k.push({c:T,dir:N,h:P,x:T*24,y:h(
g-P),timer:60+Math.floor(s()*300)}),y(T-1,T+2)},"pipe");for(let[T,N]of r)y(Math.floor(T/24)-1,Math.ceil(N/24));if(i>=10&&l>=6){!b[1]&&!b[2]&&(w(1,1,2),y(0,4)),!b[i-3]&&!b[i-2]&&(w(i-3,-1,2),y(i-5,i-1));
let T=Math.floor(i/26);for(let N=0;N<T*3&&k.length<2+T;N++){let P=4+Math.floor(s()*(i-8));x(P-1,P+2)&&w(P,s()<.5?-1:1,2)}}let v=[];if(i>=14){let T=Math.max(1,Math.round(i/18));for(let N=0;N<T*6&&v.length<
T;N++){let G=3+Math.floor(s()*(i-6-2));if(x(G-2,G+2+1)){for(let O=G;O<G+2;O++)u(O,g,0),u(O,g+1,0);v.push({c0:G,c1:G+2-1}),y(G-2,G+2+1)}}}if(l>=9){let T=Math.floor(i/22);for(let N=0,P=0;N<T*6&&P<T;N++){
let G=2+Math.floor(s()*2),O=3+Math.floor(s()*(i-6-2*G));if(x(O-1,O+2*G)){for(let q=0;q<G;q++)for(let $=0;$<=q;$++)u(O+q,g-1-$,8),u(O+2*G-1-q,g-1-$,8);y(O-1,O+2*G),P++}}}if(l>=18){let T=Math.floor(i/30);
for(let N=0,P=0;N<T*8&&P<T;N++){let G=4+Math.floor(s()*Math.min(6,l/4)),O=4+Math.floor(s()*(i-9)),q=x(O-1,O+2);for(let $=1;$<=G+2&&q;$++)for(let J=O-1;J<=O+2;J++)(!m(J,g-$)||p(J,g-$)!==0)&&(q=!1);if(q){
for(let $=1;$<=G;$++)u(O,g-$,8),u(O+1,g-$,8);u(O-1,g-G,5),u(O+2,g-G,5),y(O-1,O+2),P++}}}let E=[],A=o((T,N,P=3)=>{for(let G=0;G<=P;G++)if(p(T,N+G)!==0&&G>0)return!1;return p(T,N)===0},"clear");{let T=[];
for(let N=g-3;N>=1;N-=3)T.push(N);T[T.length-1]>1&&T.push(1),T.forEach((N,P)=>{let G=P===T.length-1,O=(P%2?0:3)+Math.floor(s()*2),q="";for(;O<i;){let $=G?3+Math.floor(s()*3):3+Math.floor(s()*2),J=[];for(let re=O;re<
Math.min(i,O+$);re++)J.push(re);let H=o(re=>p(re,N-1)===0&&(N<2||p(re,N-2)===0),"head"),ee=J.filter(re=>m(re,N)&&p(re,N)===0&&H(re)&&A(re,N,2)),V=J.filter(re=>m(re,N)&&p(re,N)===0&&H(re)&&A(re,N,2)),Q=s();
(G||P===0)&&(Q=0);let oe=Q<.52?"ledge":Q<.84?"brick":"qline";oe===q&&oe!=="ledge"&&(oe="ledge"),oe==="island"&&(N>g-4||V.length<3||V.some(re=>!m(re,N+1)||p(re,N+1)!==0))&&(oe="ledge"),(oe==="brick"||oe===
"qline")&&V.length<3&&(oe="ledge");let le=!1;if(oe==="ledge")for(let re of ee)u(re,N,5),le=!0;else if(oe==="brick"){for(let Re of V)u(Re,N,3);let re=V[1+Math.floor(s()*(V.length-2))];u(re,N,4),le=!0}else if(oe===
"island"){for(let re of V)u(re,N,1),u(re,N+1,2);le=!0}else{for(let re=0;re<V.length;re+=2)u(V[re],N,4);le=!0}le&&(q=oe),O+=$+(le?2+Math.floor(s()*2):1)}})}let C=[];if(e>=300&&l>=8)for(let T of[1,-1]){
let N=Math.max(4,Math.floor(i/4)),P=[];for(let q=3;q<g-3;q++)for(let $=0;$<N;$++){let J=T>0?i-1-$:$;(p(J,q)===5||p(J,q)===3)&&p(J,q-1)===0&&p(J-T,q-1)===0&&m(J,q-1)&&P.push([J,q])}if(!P.length)continue;
let[G,O]=P[Math.floor(s()*P.length)];u(G,O-1,7),C.push({c:G,r:O-1,x:G*24,y:h(O-1),timer:100+Math.floor(s()*200),dir:-T})}let M=null;if(i>=18){for(let T=i-5;T>i-11;T--)if(p(T,g)===1&&p(T,g-1)===0&&p(T+
1,g-1)===0){M={x:T*24+11,y:h(g),h:Math.min(5,g-2)*24};break}}for(let T of v){let N=g-3,P=T.c0*24-40,G=(T.c1+1)*24-8+48;for(let O=Math.floor(P/24)-1;O<=Math.ceil(G/24);O++)for(let q of[N,N-1])p(O,q)===
5&&u(O,q,0);for(let O=Math.floor(P/24)-2;O<=Math.ceil(G/24)+1;O++)for(let q of[N-2,N-3])(p(O,q)===3||p(O,q)===4)&&u(O,q,5)}let R=[],K=[];for(let T=0;T<l;T++){let N=0;for(;N<i;){let P=p(N,T);if(P===1||
P===2||P===3||P===6||P===7||P===8){let G=N;for(;G+1<i&&[1,2,3,6,7,8].includes(p(G+1,T));)G++;R.push({x:N*24,y:h(T),w:(G-N+1)*24,h:24,kind:"tile"}),N=G+1}else if(P===4){let G={c:N,r:T,x:N*24,y:h(T),active:!0,
bump:0,reset:0};E.push(G),R.push({x:G.x,y:G.y,w:24,h:24,kind:"block",ref:G}),N++}else if(P===5){let G=N;for(;G+1<i&&p(G+1,T)===5;)G++;K.push({x:N*24,y:h(T),w:(G-N+1)*24,h:8,kind:"ledge"}),N=G+1}else N++}}
let S=[];for(let T of v){let N=h(g-3);if(N<48)continue;let P=T.c0*24-40,G=(T.c1+1)*24-8,O={x:P,y:N,w:48,h:8,x0:P,x1:G,vx:.5,dx:0,dy:0,mover:!0,kind:"mover"};S.push(O),K.push(O)}let _={W:e,H:t,cols:i,rows:l,
oy:c,gTop:g,grid:d,at:p,solids:R,oneways:K,surfaces:[],edges:new Map,blocks:E,pipes:k,pits:v,movers:S,cannons:C,flag:M,rng:s,groundY:h(g)};Gy(_),Uy(_),qy(_),_.steps=Hy(_,m),Qy(_,s),_.decos=[];for(let T=0;T<
i;T++){if(p(T,g)!==1||p(T,g-1)!==0)continue;let N=s();N<.22?_.decos.push({type:"bush",x:T*24,y:_.groundY}):N<.36?_.decos.push({type:"flower",x:T*24+4,y:_.groundY,ph:Math.floor(s()*60)}):N<.42&&_.decos.
push({type:"tree",x:T*24,y:_.groundY})}return _}o(Vy,"buildLevel");var Jy={pickGoal(e){let t=this.L,n=this.girl,r=bo(t,e.id),s=[],i=o((h,m,g)=>{let b=null;for(let y of t.surfaces)h>=y.x0-2&&h<=y.x1+2&&y.y>=m&&y.y-m<=g&&(!b||y.y<b.y)&&(b=y);return b},"below"),l=this.coinsLeft(),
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
path(u+1);p.x=b.x-2,p.y=b.y}else p.x+=r.vx;if(!d&&ot(l,p)){if(!(r.stompable&&l.vy>0&&m<=p.y+3))return!1;d=!0}if(g.ground&&u>0){let b=r.path?r.path(u+10):null,y=b?{x:b.x-2,y:b.y,w:p.w,h:p.h}:{x:p.x+r.vx*
10,y:p.y,w:p.w,h:p.h};return(d||!ot(l,y))&&!!go(i,l.x+10/2,l.y+28)}if(l.y>i.H)return!1}return!1},jumpSafe(e,t="jump"){let n=this.girl,r=n.x+10/2,s=n.y+28;for(let i of this.enemies)if(i.state==="walk"&&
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
sign(t-s)===Math.sign(r.vx))return{x:t-Math.sign(r.vx)*6,stomp:!1,from:s,need:1/0}}return null},watchdog(){let e=this.girl,t=e.x+10/2,n=e.y+28;if(e.ground){let c=e.ground.mover?null:go(this.L,t,n),d=e.
ground.mover?"mover":c?c.id:null;d!==null&&d!==e.pace?.key&&(e.pace={key:d,t:this.frame})}let r=e.pace&&this.frame-e.pace.t>1200;if(!r&&(!e.wd||Math.abs(t-e.wd.x)>40||Math.abs(n-e.wd.y)>40||e.stun>0)){
e.wd={x:t,y:n,t:this.frame};return}if(!r&&this.frame-e.wd.t<360||!e.ground)return;e.wd={x:t,y:n,t:this.frame},e.pace&&(e.pace.t=this.frame),this.stats.unsticks++,e.goal&&(e.goal.ref&&(e.goal.ref.skipUntil=
this.frame+2400),e.seen.set(e.goal.s.id,this.frame)),e.goal=null,e.exec=null,e.retreat=0,e.wait=0;let s=e.ground&&!e.ground.mover?go(this.L,t,n):null;if(!s){for(let c of["jump","djump","walk"])for(let d of[
56,-56,84,-84,28,-28,40,-40]){let p=Jn(this.L,t,n,c,t+d);if(p&&p.s){this.startExec(c,t+d);return}}return}let i=bo(this.L,s.id),l=this.L.surfaces.filter(c=>i.dist.has(c.id)&&Math.hypot((c.l+c.r)/2-t,c.
y-n)>160);if(l.length){let c=l[Math.floor(this.rng()*l.length)];e.goal={kind:"wander",s:c,x:(c.l+c.r)/2,jump:!1,w:1,cost:i.dist.get(c.id)},e.goalT=900,e.paths=i,e.pathsFrom=s.id}},updateGirl(){let e=this.
girl,t=this.L;this.watchdog(),e.inv>0&&e.inv--,e.power>0&&(e.power--,this.frame%3===0&&this.parts.push({type:"spark",x:e.x+10/2-3+(this.rng()-.5)*8,y:e.y+6+this.rng()*14,t:0,life:14})),e.ground&&e.ground.
mover&&(e.x+=e.ground.dx);let n=0,r=e.x+10/2,s=e.y+28;if(e.stun>0)e.stun--,n=0,e.vx*=.92,e.stun===0&&!e.ground&&this.replanAir();else if(e.exec){let c=e.exec;c.t++,!c.dj&&!e.ground&&e.vy>=-.5&&(c.dj=!0,
e.vy=-5.2,e.spin=16,this.puff(r,s)),n=Math.abs(c.target-r)>1.2?Math.sign(c.target-r):0,e.ground||(c.left=!0),(e.ground&&c.left&&c.t>1||c.t>200)&&(e.exec=null,e.ground&&this.dust(r,s))}else if(e.ground){
let c=e.ground.mover?null:go(t,r,s),d=this.threat(),p=null;if(d&&e.inv===0){let u=d.box?[d.x,...d.alt||[]]:[d.x,r,r-Math.sign(d.x-r)*42];for(let h of u)if(d.box?this.safeJump(r,s,h,d.box):(()=>{let m=Jn(
t,r,s,"jump",h);return m&&m.s&&m.rise>=d.need})()){p=h;break}if(p===null&&!e.retreat){let h=Math.max(c?c.l:r,Math.min(c?c.r:r,r+Math.sign(r-d.from||1)*60));Math.abs(h-r)>8&&(e.retreat=50,e.retreatTo=h)}}
if(e.retreat>0)e.retreat--,n=Math.abs(e.retreatTo-r)>1.2?Math.sign(e.retreatTo-r):0,(n===0||e.retreat===0)&&(e.retreat=0);else if(p!==null)this.startExec("jump",p),n=Math.abs(p-r)>1.2?Math.sign(p-r):0;else if(c){
e.seen.set(c.id,this.frame),e.goal&&e.goalT<=1&&e.goal.ref&&(e.goal.ref.skipUntil=this.frame+2400),(!this.goalValid(e.goal)||--e.goalT<=0)&&this.pickGoal(c);let u=e.goal;if(u)if(u.s.id===c.id){let h=u.
x-r;Math.abs(h)<=1.4?(e.x=u.x-10/2,u.jump?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.x)?e.wait=6:++e.goalTries>3?(u.ref&&(u.ref.skipUntil=this.frame+2400),e.goal=null):(this.startExec("jump",u.
x),e.wait=4+Math.floor(this.rng()*10)):u.kind==="arc"?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.ref.lx)?e.wait=6:++e.goalTries>3?(u.ref.skipUntil=this.frame+2400,e.goal=null):(this.startExec(
"jump",u.ref.lx),e.goal=null):u.kind==="wander"?(e.idle++,e.idle>40+this.rng()*60&&(e.goal=null,e.idle=0)):e.goal=null):n=Math.sign(h)}else{e.pathsFrom!==c.id&&(e.paths=bo(t,c.id),e.pathsFrom=c.id);let h=Yy(
e.paths,c.id,u.s.id);h?Math.abs(h.tx-r)<=1.4?(e.x=h.tx-10/2,e.wait>0?e.wait--:h.mode!=="walk"&&(this.airBusy()||!this.jumpSafe(h.lx,h.mode))?e.wait=6:(this.startExec(h.mode,h.lx),n=Math.abs(h.lx-r)>1.2?
Math.sign(h.lx-r):0,e.wait=this.rng()<.3?4+Math.floor(this.rng()*14):0)):n=Math.sign(h.tx-r):e.goal=null}}else{let u=e.goal?e.goal.x:this.W/2,h=Math.sign(u-r)||1;if(e.ride=(e.ride||0)+1,this.frame%6===
0){let m=e.ride>240?[h*56,h*28,0,-h*28,-h*56,h*84,-h*84]:[h*56,h*34],g=!1;for(let b of m){let y=Jn(t,r,s,"jump",r+b);if(y&&y.s){this.startExec("jump",r+b),e.ride=0,g=!0;break}}if(!g&&e.ride>120)for(let b of[
h*40,-h*40,h*70,-h*70]){let y=Jn(t,r,s,"walk",r+b);if(y&&y.s){this.startExec("walk",r+b),e.ride=0;break}}}}}e.stun<=0&&(e.vx=n*1.4*(e.power>0,1)),n&&(e.face=n);let i=Bt(t,e,e.through>0);e.through>0&&e.
through--;let l=!e.ground;e.ground=i.ground,e.dist=(e.dist||0)+Math.abs(e.vx),i.ground&&l&&(e.landT=e.vy===0&&e.fallFrom&&e.y-e.fallFrom>36?8:4),i.ground?e.fallFrom=null:(l||(e.fallFrom=e.y),e.fallFrom=
Math.min(e.fallFrom??e.y,e.y)),e.landT>0&&e.landT--,e.skidT>0&&e.skidT--,e.cheerT>0&&e.cheerT--,e.spin>0&&e.spin--,i.ground&&n&&e.lastInput&&n!==e.lastInput&&(e.skidT=7),n&&(e.lastInput=n),(--e.blinkT<=
0||e.blinkT===void 0||isNaN(e.blinkT))&&(e.blinkT=150+Math.floor(this.rng()*200)),i.ground&&l&&!e.exec&&this.dust(e.x+10/2,e.y+28),i.bumped&&i.bumped.kind==="block"&&this.bumpBlock(i.bumped.ref),e.anim=
e.ground?n?e.anim+1:0:e.anim;for(let c of this.coins)c.on&&ot(e,c)&&(c.on=!1,this.coinsGot++,this.score+=100,this.sparkle(c.x,c.y),this.lastCoin=this.frame);if(!this.coins.some(c=>c.pending)){let{n:c,
all:d}=this.coinsLeft();d&&c<=d*.1?(this.stats.waves90++,this.coinWave()):this.frame-this.lastCoin>4500&&this.coinWave()}for(let c of this.items)ot(e,c)&&(c.got=!0,e.power=480,e.cheerT=32,this.addScore(
1e3,c.x,c.y-6),this.sparkle(c.x+4,c.y,5));e.y>t.groundY+20&&(this.parts.push({type:"splash",x:e.x+5,y:t.groundY+14,t:0,life:22}),this.hit(!0))}};var Xy={hit(e,t){let n=this.girl;if(e?this.stats.falls++:this.stats.hits[t]=(this.stats.hits[t]||0)+1,this.hearts--,this.hearts<=0&&(this.hearts=3,this.sparkle(n.x,n.y,6)),e){this.respawn();return}n.inv=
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
x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1}if(l.ground&&i.edgeTurn&&!(i.noTurn>0)&&i.kind!=="blob"){let c=i.vx>0?i.x+i.w+1:i.x-1;Fy(e,c,i.y+i.h+1)||(i.vx=-i.vx)}i.y>e.groundY+16&&(i.dead=!0,this.parts.push({type:"\
splash",x:i.x+10,y:e.groundY+14,t:0,life:22})),ot(t,i)&&(i.kind!=="spiny"&&t.vy>0&&t.y+28-i.y<11?(this.kill(i,!1),t.vy=-4.2,this.sparkle(i.x+7,i.y),this.replanAir()):t.power>0?this.kill(i,!0):t.inv===
0&&this.hit(!1,i.kind))}for(let i=0;i<this.enemies.length;i++)for(let l=i+1;l<this.enemies.length;l++){let c=this.enemies[i],d=this.enemies[l];if(c.state!=="walk"||d.state!=="walk"||!ot(c,d)||Math.abs(
c.y-d.y)>3)continue;let p=Math.sign(c.x-d.x)||1;c.vx=Math.abs(c.vx)*p,d.vx=-Math.abs(d.vx)*p}this.enemies=this.enemies.filter(i=>!i.dead);for(let i of this.bats){if(i.dead){--i.dead===0&&(i.x=i.vx>0?-16:
this.W+2,i.t=0);continue}i.t++,i.x+=i.vx,i.x>this.W+20&&(i.x=-20),i.x<-20&&(i.x=this.W+20);let l={x:i.x+1,y:i.baseY+Math.sin(i.t*.045)*20,w:20,h:12};ot(t,l)&&(t.vy>0&&t.y+28-l.y<10?(i.dead=240,t.vy=-4.2,
this.addScore(200,l.x,l.y),this.sparkle(l.x+4,l.y,3),this.replanAir()):t.power>0?(i.dead=240,this.addScore(200,l.x,l.y)):t.inv===0&&this.hit(!1,"bat"))}for(let i of e.cannons)--i.timer>0||(i.timer=200+
Math.floor(n()*220),this.bullets.push({x:i.dir<0?i.x-17:i.x+27,y:i.y+5,vx:1*i.dir,w:16,h:11}),this.parts.push({type:"dust",x:i.dir<0?i.x-4:i.x+28,y:i.y+10,vx:.3*i.dir,vy:-.2,t:0,life:14}));for(let i of this.
bullets)i.x+=i.vx,ot(t,i)&&(t.vy>0&&t.y+28-i.y<9?(i.dead=!0,t.vy=-4.2,this.addScore(200,i.x,i.y),this.replanAir()):t.power>0?i.dead=!0:t.inv===0&&this.hit(!1,"bullet")),(i.x<-20||i.x>this.W+20)&&(i.dead=
!0);this.bullets=this.bullets.filter(i=>!i.dead)},addScore(e,t,n){this.score+=e,this.parts.push({type:"text",s:String(e),x:t,y:n,vy:-.5,t:0,life:45})},sparkle(e,t,n=1){for(let r=0;r<n;r++)this.parts.push(
{type:"spark",x:e+(this.rng()-.5)*10*(n>1),y:t+(this.rng()-.5)*10*(n>1),t:-r*4,life:18})},dust(e,t){for(let n of[-1,1])this.parts.push({type:"dust",x:e,y:t,vx:n*.4,vy:-.15,t:0,life:14})},puff(e,t){for(let[
n,r]of[[-1,.2],[1,.2],[-.5,.6],[.5,.6],[0,.8]])this.parts.push({type:"dust",x:e,y:t,vx:n,vy:r,t:0,life:16})}};var Zy={K:"#5a3214",Y:"#f7c548",W:"#fff6c0",y:"#c08a1e"},Vl={day:{sky:["#7cc8ff","#a6dbff","#d2efff"],stars:!1,cloud:["#ffffff","#cbe6f7"],hill:["#a8dcc4","#7cc79a"],grass:["#a6ec6e","#5cb24a","#2f7a3\
a"],dirt:["#c98a4b","#9a5f2e","#6b3d1d"],brick:["#d0703c","#7a3318","#f2a272"],block:["#f7c548","#c08a1e","#fff2a8","#5a3214"],used:["#a0693a","#5a3214"],ledge:["#f0e0b8","#c09a62","#6b4f2a"],pipe:["#\
5ec46a","#2f7f3c","#bdf2a4","#123a1a"],water:["#3a8fd8","#8fd0f8"],deco:["#3c9a4e","#1f6b33","#ff8fb0","#fff36a"],hud:["#10131c","#f4f4f0","#ff5a6e","#f7c548","#3a3f4e"],girl:{K:"#000000",W:"#ffffff"},
girlLine:null,bug:{K:"#16131f",E:"#d84a4a",e:"#ff9a8a",d:"#7a2430",W:"#ffffff"},spiny:{K:"#1a1a24",S:"#6a4fb5",s:"#a890e8",P:"#ffffff",F:"#ffd8a8"},blob:{K:"#1a1a24",G:"#5ccf7a",g:"#2f8a4e",W:"#ffffff"},
bat:{K:"#16131f",B:"#7a4fb5",W:"#ffe27a"},cannon:{K:"#1a1a24",B:"#3a3f4e",b:"#9aa2b4",R:"#626a7e",W:"#c98a4b",w:"#6b3d1d"},coin:Zy,bullet:{K:"#1a1a24",W:"#ffffff"},wing:{W:"#ffffff",K:"#16131f",Y:"#f7\
c548",y:"#c08a1e"},spark:"#ffffff",moon:null},night:{sky:["#070b22","#0e1640","#18245c","#243474"],stars:!0,cloud:["#2c3c7a","#1f2c62"],hill:["#18244e","#121c40"],grass:["#4ad0a0","#23907a","#124a46"],
dirt:["#34305e","#252248","#17142e"],brick:["#5a4a92","#221c44","#8e7ec8"],block:["#4a84fe","#2448b0","#b0ccff","#070b22"],used:["#34305e","#17142e"],ledge:["#a8b8f0","#5a6aa8","#202a5a"],pipe:["#3fb0\
c4","#1f6a82","#a6f0fa","#08283a"],water:["#1c3ea8","#4a84fe"],deco:["#23907a","#124a46","#ff6ad5","#fff36a"],hud:["#04060e","#e6edf3","#ff5a6e","#f7c548","#283050"],girl:{K:"#000000",W:"#ffffff"},girlLine:"\
#ffffff",bug:{K:"#05060c",E:"#e05a7a",e:"#ffa0b8",d:"#702040",W:"#ffffff"},spiny:{K:"#05060c",S:"#e08a3a",s:"#ffc070",P:"#f4f1ea",F:"#ffe0b8"},blob:{K:"#05060c",G:"#5ad8e0",g:"#2a8aa0",W:"#ffffff"},bat:{
K:"#05060c",B:"#8a6ad8",W:"#ffe27a"},cannon:{K:"#05060c",B:"#3a4262",b:"#9aa6cc",R:"#66729a",W:"#8a5a34",w:"#4a2c18"},coin:Zy,bullet:{K:"#05060c",W:"#e6edf3"},wing:{W:"#ffffff",K:"#05060c",Y:"#f7c548",
y:"#c08a1e"},spark:"#ffffff",moon:"#f4f0d8"}};var WE=["........KWWWKKK.......","......KKKKKWWWKKK.....","....KKKKKKKKKWWKKKK...","...KKKKKKKKKKKWWKKKK..","..KKWWKKKWWWKKWWKKWKK.","..KWWKKKWWKWKKKWWKKKK.",".KKKKKKKKKKKKKKKWWKKK.",".KKKKKKWKKKKKKKW\
KKWKK.",".KKKKKKKKKKKKKWKWWKWK.",".KKKWWWWWWWWWKWKKKKWK.","..KKWKKWWKKKWKKWKKWKK.","...KWKKWWKKWWKKKWWKKK.","...KWKKWWKKWWKKKKKKKK.","...KWWWWWWWWWKKKKKKKK.","....KWWKWWWWKKKKKKKKKK","....KKWWWWWKKKKK\
KKKKKK","K....KKWWWKKKKKKKKKWKK","KWKKKKKWWKKKKKKKKKKKWK",".KWWKKKKKKKKKKKKKKKKKK","...KKK..KKKKK.....KKK."],Up=WE.map(e=>[...e].reverse().join("")),qE=22,Jl=12,Xl=15,$p=o(([e,t])=>[qE-1-e,t],"ngM"),Wp={
open:[[5,10],[6,10],[9,10],[10,10],[11,10],[5,12],[6,12],[9,12],[10,12]].map($p),hurtK:[[9,10],[11,10],[10,11],[9,12],[11,12]].map($p),hurtW:[[10,10],[9,11],[11,11],[10,12]].map($p)},e0=["...KKWKK...",
".KKWWWWWKK.",".KKKKKKKKK.",".KWWWWWWWK.","..KKKKKKK.."],HE={still:["..KKKKKKKKK..",".KKKKKKKKKKK.",".KKKKKKKKKKK."],sway:[".KKKKKKKKKK..","KKKKKKKKKKK..","KKKKKKKKKKK.."],lift:["..KKKKKKKKK..",".KKKK\
KKKKKKK.","K.KKKKKKKK.K."]};function r0(){return Array.from({length:40},()=>Array(30).fill("."))}o(r0,"ngGrid");function Xn(e,t,n,r){t=Math.round(t),n=Math.round(n),t>=0&&n>=0&&t<30&&n<40&&(e[n][t]=r)}
o(Xn,"ngPut");function Ei(e,t,n,r){t.forEach((s,i)=>{for(let l=0;l<s.length;l++)s[l]!=="."&&Xn(e,n+l,r+i,s[l])})}o(Ei,"ngStamp");function qp(e,t,n,r,s,i){t=Math.round(t),n=Math.round(n),r=Math.round(r),
s=Math.round(s);let l=Math.abs(r-t),c=-Math.abs(s-n),d=t<r?1:-1,p=n<s?1:-1,u=l+c;for(;Xn(e,t,n,i),!(t===r&&n===s);){let h=2*u;h>=c&&(u+=c,t+=d),h<=l&&(u+=l,n+=p)}}o(qp,"ngLine");function Ki(e,t,n,r,s,i){
qp(e,t,n,r,s,i),qp(e,t+1,n,r+1,s,i)}o(Ki,"ngThick");var Zl=o(e=>e*Math.PI/180,"ngRad");function t0(e,t,n,r,s,i){let l=e+Math.sin(Zl(n))*s,c=t+Math.cos(Zl(n))*s,d=n+r;return{kx:l,ky:c,ex:l+Math.sin(Zl(
d))*i,ey:c+Math.cos(Zl(d))*i}}o(t0,"ngLimb");function o0(e){let t=[];for(let n=0;n<40;n++)for(let r=0;r<30;r++)e[n][r]==="."&&[[1,0],[-1,0],[0,1],[0,-1]].some(([s,i])=>e[n+i]&&e[n+i][r+s]==="W")&&t.push(
[r,n]);for(let[n,r]of t)e[r][n]="K"}o(o0,"ngOutline");function ec(e,t,n=()=>!0){let r=r0();t(r),o0(r);for(let s=0;s<40;s++)for(let i=0;i<30;i++)r[s][i]!=="."&&n(i,s,r[s][i])&&(e[s][i]=r[s][i])}o(ec,"n\
gLayer");var xo={thick:!1,upper:2,fore:2,dx:3,ink:"K",hand:!0};function n0(e){let t=r0(),n=14,r=3,s=4,i=38-r-s+(e.bob||0),l=["b","f"].map(R=>{let[K,S]=e.legs[R];return{k:R,...t0(n+(R==="f"?1:-2),i,K,-S,
r,s)}}),c=e.lift==null?38-Math.max(...l.map(R=>R.ey)):-e.lift;i+=c;for(let R of l)R.ky+=c,R.ey+=c;let d=e.lean||0,p=i-2,u=p-e0.length,h=u+1,m=n-Jl+d,g=u-Up.length+1+(e.lag||0),b=o(R=>{let K=n+d+(R==="\
f"?xo.dx:-xo.dx),[S,_]=e.arms[R];return{sx:K,...t0(K,h+1,S,_,xo.upper,xo.fore)}},"arm"),y=o((R,K)=>{let S=xo.thick?Ki:qp,_=xo.ink||"W";S(R,K.sx,h+1,K.kx,K.ky,_),S(R,K.kx,K.ky,K.ex,K.ey,_),xo.hand&&Xn(
R,K.ex,K.ey+1,"W")},"drawArm"),x=o((R,K,S)=>{let _=Math.round(K.ex),T=Math.round(K.ey)+1;for(let N=-1;N<=(S?2:1);N++)Xn(R,_+N,T,"K");Xn(R,_,T-1,"K"),Xn(R,_+1,T-1,"K")},"shoe"),k=Up.slice(Xl),w=k.map(R=>R.
slice(0,Jl-1)),v=k.map(R=>".".repeat(Jl-1)+R.slice(Jl-1));Ei(t,w,m,g+Xl);let E=b("b");ec(t,R=>y(R,E));let A=l[0];ec(t,R=>{Ki(R,n-2,i,A.kx,A.ky,"W"),Ki(R,A.kx,A.ky,A.ex,A.ey,"W")}),x(t,A,!1),Ei(t,HE[e.
skirt||"still"],n-6,p),Ei(t,e0,n-5+d,u);let C=l[1];if(ec(t,R=>{Ki(R,n+1,i+1,C.kx,C.ky,"W"),Ki(R,C.kx,C.ky,C.ex,C.ey,"W")},(R,K,S)=>!(S==="K"&&K<i+1)),x(t,C,!0),Ei(t,Up.slice(0,Xl),m,g),Ei(t,v,m,g+Xl),
e.blink)for(let[R,K]of Wp.open)Xn(t,m+R,g+K,"W");if(e.eyes==="x"){for(let[R,K]of Wp.hurtW)Xn(t,m+R,g+K,"W");for(let[R,K]of Wp.hurtK)Xn(t,m+R,g+K,"K")}let M=b("f");return ec(t,R=>y(R,M)),o0(t),t.map(R=>R.
join(""))}o(n0,"ngDraw");var YE=(()=>{let e={},t={f:[4,2],b:[-4,2]};e.idle=[0,0,1,1].map(n=>({legs:t,arms:{f:[8,6],b:[-8,6]},bob:n,lag:n,hair:"still"})),e.blink={...e.idle[0],blink:!0},e.run=[];for(let n=0;n<
8;n++){let r=n/8*Math.PI*2,s=o(i=>[38*Math.sin(i),12+62*Math.max(0,Math.cos(i))*(.6+.4*Math.max(0,Math.sin(i)+.4))],"leg");e.run.push({legs:{f:s(r),b:s(r+Math.PI)},arms:{f:[-18*Math.sin(r),12],b:[10*Math.
sin(r),8]},lean:1,skirt:n%4<2?"sway":"still"})}return e.jumpUp={legs:{f:[62,95],b:[-10,35]},arms:{f:[160,10],b:[-50,30]},lift:3,hair:"still",skirt:"still"},e.jumpTop={legs:{f:[35,60],b:[5,45]},arms:{f:[
115,20],b:[-95,20]},lift:3,hair:"lift",skirt:"lift"},e.fall=[{legs:{f:[18,22],b:[-12,40]},arms:{f:[125,10],b:[-120,10]},lift:2,hair:"lift",skirt:"lift",lag:-1},{legs:{f:[8,34],b:[-4,24]},arms:{f:[135,
10],b:[-130,10]},lift:2,hair:"lift",skirt:"lift",lag:-1}],e.land={legs:{f:[38,78],b:[-34,70]},arms:{f:[40,30],b:[-40,30]},bob:2,lag:3,hair:"still",lean:1},e.skid={legs:{f:[42,4],b:[-8,45]},arms:{f:[70,
30],b:[-30,60]},lean:-1,hair:"lift",skirt:"sway"},e.hurt={legs:{f:[25,30],b:[-25,30]},arms:{f:[150,20],b:[-150,20]},lift:1,lean:-1,eyes:"x",hair:"lift",skirt:"lift"},e.cheer=[{legs:t,arms:{f:[170,0],b:[
-170,0]},hair:"still"},{legs:{f:[10,30],b:[-10,30]},arms:{f:[165,0],b:[-165,0]},lift:2,hair:"lift",skirt:"lift"}],e})();function s0(){let e={};for(let[t,n]of Object.entries(YE))e[t]=Array.isArray(n)?n.
map(n0):n0(n);return e}o(s0,"ngFrames");var i0=[["....KKKK....","...KYYYYK...","..KYYYYyyK..",".KYYYYYYyyK.","KYYWYYYYYyyK","KYYWYYyYYyyK","KYYWYYyYYyyK","YYYWYYyYYyyy","YYYWYYyYYyyy","KYYWYYyYYyyK","KYYWYYyYYyyK","KYYWYYYYyyyK",".KYYYYYyyy\
K.","..KYYyyyyK..","...KYYyyK...","....KKKK...."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYWYYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",
"..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."],[".....KK.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....","..\
...Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....KK....."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYW\
YYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.","..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."]],a0=[".....KK...........",
"..KKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKWWKKKKKKKKKWK.","KKKKWKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.","..KKKKKKKK\
KKKKKWK.",".....KK..........."],l0=["........KKK...........","......KKWWWK..........","....KKWWWWWK..........","..KKWWWWWWWK..........",".KWWWWWWWWWKKKK.......","KWWWWWWWWWKYYYYKKK....",".KKWWWWWWYYYY\
YYYYYK...","...KKWWWYYYYYYYYYYYK..",".....KYYYYYYYYYYYYyYK.",".....KYYYYYYYYYYYYYyK.",".....KYYYYYYYYYYYYyyK.",".....KYYYYYYYYYYYyyyK.","......KYyyYYYYYyyyyK..",".......KYyyyyyyyyyK...","........KKKYy\
yyKKK...."],Hp=["..KKKKKK..",".KKKKKKKK.","KKK....KKK","KKK....KKK",".......KKK","......KKK.","....KKKK..","...KKK....","...KKK....","..........","..........","...KKK....","...KKK....","...KKK...."],c0=[
"..........................","..........................","..........................",".KKK......................","KRRRK..........KKKKKKKK...","KRRRKKKKKKKKKKKBBBBBBBBK..","KRRRBBBBBBBBBBBBRRBBBBBBK\
.",".KRRBbbbbbbbbbbBRRBbbBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBBB",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBB\
BBK.","KRRRBBBBBBBBBBwwRRBBBBBBK.","KRRRKKKKKKKKwwwwwwWWWWWK..","KRRRK.....KwwWWwWwwWWWWK..",".KKK......KwWWWwWWwWWWWK..",".........KwwWWWwWWwwWWWK..",".........KwwwwwbwwwwWWWK..","........KWwwWWWwWWw\
wwwwK..",".........KKwwWWwWwwKKKK...","...........KwwwwwwK.......","............KKwwKK........"],d0=["..KKKK..",".KYYYYK.","KYWYYYyK","KYWYYYyK","KYWYYYyK","KYWYYYyK",".KyyyyK.","..KKKK.."],Yp=[".KK.K\
K.","KRRKRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."],p0=[[".......",".......","...W...","..WWW..","...W...",".......","......."],["...W...","...W...",".......","WW.W.WW",".......","...W...","...W..."],
["W.....W",".......","..W.W..",".......","..W.W..",".......","W.....W"]];var u0=[["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEEEd\
EEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......","....K.....K...K.......","....KK.....KK.KK......","...............\
......."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEE\
EdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".............\
........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEK\
EEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K...K.....K......","......KK.KK.....KK....","...........\
..........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEd\
EKEEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".........\
............."]],m0=[".......................",".........KKKK..........","...KKKKKKEEEEKKKKKK....",".KKEEEEEEEEEEEEEEEEKK..","KEEEEEeeeEEEEEEEEEEEEK.","KEdddddddddddddddddddK.","KEEEEEEEEEEEEEEEEEEEEK\
.","KEEEEEEEEEEEEEEEEEEEEK."],f0=[["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSSSS\
SSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...",".....KFK......KFK.....",".....KKK......\
KKK.....","......................"],["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSS\
SSSSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...","......KFK....KFK......","......KKK...\
.KKK......","......................"]],h0=[["....................","....................",".......KKKKKK.......",".....KKGGGGGGKK.....","...KKGGGGGGGGGGKK...","..KGGGWWGGGGGGGGGK..",".KGGGGWGGGGGGGGGG\
GK.",".KGGGGGGGGGGGGGGGGK.","KGGGGGGGGGWGGGWGgGGK","KGGGGGGGGGKGGGKGggGK",".KGGGGGGGGGGKGGgggK.",".KGGgGGGGGGGGGgggGK.","..KGGgggGGGggggggK..","...KKGgggggggggKK...",".....KKGGgggGKK.....",".......KKK\
KKK......."],["....................","....................","....................","....................","....................",".......KKKKKK.......","...KKKKGGGGGGKKKK...","..KGGGGGGGGGGGGGGK..",".\
KGGGGWWGGGGGGGGGGK.","KGGGGGWGGGGGGGGGGGGK","GGGGGGGGGGWGGGWGGgGG","KGGGGGGGGGKGGGKGgggK","KGGggggGGGGGKgggggGK",".KKGgggggggggggggKK.","...KKKGGggggggKKK...","......KKKKKKKK......"],[".......KKKKKK..\
.....",".....KKGGGGGGKK.....","....KGWWGGGGGGGK....","...KGGWGGGGGGGGGK...","...KGGGGGGGGGGGGK...","...KGGGGGGGGGGgGK...","..KGGGGGGGWGGGWGGK..","..KGGGGGGGKGGGKgGK..","..KGGGGGGGGGGGggGK..","..KGGGGG\
GGGGGGggGK..","...KGGGGGGGGGgggK...","...KGGgGGGGGgggGK...","....KGGggggggggK....",".....KGGgggggGK.....","......KKKGGKKK......",".........KK........."]],g0=["....................","..................\
..","....KKKKKKKKKKKK....",".KKKGGGGGGGGGGGGKKK.","KGGGGGGGGGGGGGGGGGGK","GGGGGGGGGGGGGGGGGGGG","KGGGGGGGGGGGGGGGGGGK",".KKKGGGGGGGGGGGGKKK."],b0=[["..KK.....K...K....KK..",".KBBKKK.KBK.KBKKKKBBK.","K\
BKBBBBKKBK.KBKBBBBKBK",".KBBBBBBKBKKKBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKBBBWBWBBKK.....","......KBBBBBBBBK......",".......KBBBBBBK.......",".......KBBWBWBK.......",".\
.......KBBBBK........",".........KKKK.........","......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.",
"KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........",
"......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......","........KBKKKBK.......","........KBBBBK........",".......KBBBBBBK.......",
".....KKKBBWBWBKKK.....","...KKBBBBBBBBBBBBKK...","..KBKBBBBBBBBBBBBKBK..",".KBBBBBBBBWBWBBBBBBBK.","KBKBBBKKKBBBBKKKBBBKBK","KBBBKK...KKKK...KKBBBK","KBKK..............KKBK",".K..................K."],
[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.","KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..",
"...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........","......................","......................"]];function tr(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n}o(tr,"canvas");function er(e,t){let n=tr(e[0].length,e.length),r=n.getContext("2d");return e.forEach((s,i)=>{for(let l=0;l<
s.length;l++){let c=s[l];c!=="."&&t[c]&&(r.fillStyle=t[c],r.fillRect(l,i,1,1))}}),n}o(er,"sprite");function QE(e,t){let n=e.getContext("2d"),r=n.getImageData(0,0,e.width,e.height),s=e.width,i=e.height,
l=o((d,p)=>d>=0&&p>=0&&d<s&&p<i&&r.data[(p*s+d)*4+3]>0,"on"),c=[];for(let d=0;d<i;d++)for(let p=0;p<s;p++)!l(p,d)&&(l(p-1,d)||l(p+1,d)||l(p,d-1)||l(p,d+1))&&c.push([p,d]);n.fillStyle=t;for(let[d,p]of c)
n.fillRect(d,p,1,1);return e}o(QE,"outlined");function Zn(e,t){let n=er(e,t);return[n,x0(n)]}o(Zn,"pair");function x0(e){let t=tr(e.width,e.height),n=t.getContext("2d");return n.translate(e.width,0),n.
scale(-1,1),n.drawImage(e,0,0),t}o(x0,"flipped");var VE=s0();function y0(e){let t=Vl[e],n=o((i,l)=>{let c=i[0].length+2,d=er([".".repeat(c),...i.map(p=>"."+p+"."),".".repeat(c)],l);return t.girlLine&&
QE(d,t.girlLine),[d,x0(d)]},"pairO"),r=o(i=>Object.fromEntries(Object.entries(VE).map(([l,c])=>[l,Array.isArray(c[0])?c.map(d=>n(d,i)):n(c,i)])),"set"),s=r(t.girl);return s.inv=r({K:"#ffffff",W:"#0000\
00"}),{girl:s,bug:u0.map(i=>Zn(i,t.bug)),bugFlat:Zn(m0,t.bug),spiny:f0.map(i=>Zn(i,t.spiny)),blob:h0.map(i=>Zn(i,t.blob)),blobFlat:Zn(g0,t.blob),bat:b0.map(i=>Zn(i,t.bat)),bullet:Zn(a0,t.bullet),cannon:Zn(
c0,t.cannon),coin:i0.map(i=>er(i,t.coin)),coinHud:er(d0,t.coin),wing:Zn(l0,t.wing),heart:er(Yp,{K:t.hud[0],R:t.hud[2]}),heartOff:er(Yp,{K:t.hud[0],R:t.hud[4]}),spark:p0.map(i=>er(i,{W:t.spark})),q:er(
Hp,{K:t.block[3]}),qHi:er(Hp,{K:t.block[2]})}}o(y0,"makeSprites");var JE={0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010\
 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 011\
10 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100",A:"01110 10001 10001 11111 10001 10001 10001",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 1\
1110",E:"11111 10000 10000 11110 10000 10000 11111",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 1\
0001 10001 11110 10000 10000 10000",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",W:"10001 10001 10001 10101 10101 10101 01010",Y:"10001 10001 01010 00100\
 00100 00100 00100",x:"00000 00000 10001 01010 00100 01010 10001","-":"00000 00000 00000 11111 00000 00000 00000"},XE={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"\
101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111"},Ci=new Map;function w0(e,t){return Ci.has(e)||(Ci.size>300&&Ci.clear(),Ci.set(e,t())),
Ci.get(e)}o(w0,"remember");function tc(e,t){return w0(`t|${e}|${t}`,()=>{let n=tr(e.length*6,7),r=n.getContext("2d");return r.fillStyle=t,[...e].forEach((s,i)=>{(JE[s]?.split(" ")||[]).forEach((c,d)=>{
for(let p=0;p<5;p++)c[p]==="1"&&r.fillRect(i*6+p,d,1,1)})}),n})}o(tc,"pixelText");function v0(e,t){return w0(`s|${e}|${t}`,()=>{let n=tr(e.length*4+2,7),r=n.getContext("2d");for(let s=0;s<e.length;s++){
let i=XE[e[s]];if(i)for(let l=0;l<15;l++){if(i[l]!=="1")continue;let c=s*4+l%3+1,d=Math.floor(l/3)+1;r.fillStyle="#000",r.fillRect(c+1,d+1,1,1),r.fillStyle=t,r.fillRect(c,d,1,1)}}return n})}o(v0,"smal\
lText");function A0(e,t){let n=e.p,r=e.W,s=e.H-10,i=e.spr;t.fillStyle=n.hud[0],t.fillRect(0,s,r,10),t.fillStyle=n.hud[4],t.fillRect(0,s,r,1);let l=6;for(let g=0;g<3;g++)t.drawImage(g<e.hearts?i.heart:
i.heartOff,l,s+2),l+=9;l+=6,t.drawImage(i.coinHud,l,s+1),l+=10;let c=tc("x"+String(e.coinsGot%100).padStart(2,"0"),n.hud[3]);t.drawImage(c,l,s+2),l+=c.width+6;let d=tc("SCORE "+String(e.score%1e6).padStart(
6,"0"),n.hud[1]),p=tc("DEMO PLAY",n.hud[3]),u=tc("WORLD 1-1",n.hud[1]),h=r-6-p.width;e.frame%70<48&&t.drawImage(p,h,s+2);let m=Math.round(r/2-d.width/2);m>l+8&&m+d.width<h-8&&t.drawImage(d,m,s+2),r>420&&
l+14+u.width<m-12&&t.drawImage(u,l+14,s+2)}o(A0,"drawHud");var ZE=o(e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],"hexRgb"),k0={attach(e,t){this.cv=e,this.ctx=e.getContext("2d"),this.setPalette(t)},setPalette(e){this.palName=
e,this.p=Vl[e],this.spr=y0(e);for(let t of this.clouds||[])t.c=null;this.L&&this.cv&&this.prerender()},cloudCanvas(e){let{w:t,h:n,circles:r}=e,s=tr(t,n+2),i=s.getContext("2d");for(let l=0;l<n+2;l++)for(let c=0;c<
t;c++){if(!(r.some(u=>(c-u.cx)**2+(l-u.cy)**2<=u.r*u.r)&&l<=n))continue;let p=!r.some(u=>(c-u.cx)**2+(l-2-u.cy)**2<=u.r*u.r);i.fillStyle=p||l>n-3?this.p.cloud[1]:this.p.cloud[0],i.fillRect(c,l,1,1)}return s},
prerender(){let e=this.L,t=this.p,n=this.W,r=this.H;this.cv.width=n,this.cv.height=r;let s=this.bg=tr(n,r),i=s.getContext("2d");{let h=t.sky.length,m=i.createImageData(n,r),g=t.sky.map(ZE);for(let b=0;b<
r;b++){let y=b/r*h,x=Math.min(h-1,Math.floor(y)),k=y-x;for(let w=0;w<n;w++){let v=x;x<h-1&&k>.78&&(v=(w+b)%2===0?x+1:x),x<h-1&&k>.9&&(v=x+1-((w+b*3)%4===0?1:0));let E=(b*n+w)*4,A=g[v];m.data[E]=A[0],m.
data[E+1]=A[1],m.data[E+2]=A[2],m.data[E+3]=255}}if(i.putImageData(m,0,0),t.dither)for(let b=0;b<r*.6;b+=4)for(let y=b/4%2*2;y<n;y+=4)i.fillStyle=t.dither,i.fillRect(y,b,1,1);if(t.moon){let b=Math.round(
n*.84),y=Math.round(Math.min(40,r*.14));i.fillStyle=t.moon;for(let x=-9;x<=9;x++)for(let k=-9;k<=9;k++)k*k+x*x<=81&&(k+4)**2+(x-2)**2>40&&i.fillRect(b+k,y+x,1,1)}}if(this.stars=[],t.stars){let h=Math.
round(n*r/1500);for(let m=0;m<h;m++){let g=this.rng();this.stars.push({x:Math.floor(this.rng()*n),y:Math.floor(this.rng()*r*.6),lvl:g<.7?0:1,tw:this.rng()<.12,per:420+Math.floor(this.rng()*480),ph:Math.
floor(this.rng()*900),glint:g>.96})}}let l=e.groundY,c=o((h,m,g,b,y,x)=>{i.fillStyle=x;for(let k=0;k<n;k++){let w=Math.round(m+h*(.5+.5*Math.sin(k*g+y))+h*.35*Math.sin(k*b+y*2));i.fillRect(k,l-w,1,w)}},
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
floor(l.t/6))],Math.round(l.x),Math.round(l.y));else if(l.type==="text")e.drawImage(v0(l.s,n.hud[1]),Math.round(l.x),Math.round(l.y));else if(l.type==="dust"){e.fillStyle=n.cloud[0];let c=l.t<7?2:1;e.
fillRect(Math.round(l.x),Math.round(l.y)-c,c,c)}else if(l.type==="coinpop")e.drawImage(r.coin[(l.t>>2)%4],Math.round(l.x),Math.round(l.y));else if(l.type==="splash"){e.fillStyle=n.water[1];for(let c of[
-6,-2,2,6])e.fillRect(Math.round(l.x+c*l.t*.15),Math.round(l.y-10*Math.sin(l.t/l.life*Math.PI)*(1-Math.abs(c)/10)),1,2)}}this.arriving||A0(this,e)},px(e,t,n,r,s=1,i=1){e.fillStyle=t,e.fillRect(n,r,s,i)},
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
e,s.ledge[2],t+i,n+4,2,2)}};var Ni=class{static{o(this,"World")}constructor(t=1){this.seed=t,this.frame=0,this.score=0,this.coinsGot=0,this.hearts=3,this.rng=Hl(t*7+1),this.stats={hits:{},falls:0,unsticks:0,waves:0,waves90:0}}build(t,n,r={}){
this.W=t,this.H=n,this.L=Vy(t,n,this.seed,r);let s=this.L;this.coins=s.coinSpots.map(p=>({x:p.x,y:p.y,w:12,h:16,on:!0,t:0,loose:!1,arc:p.arc||null}));for(let p of s.arcs)p.live=this.coins.filter(u=>u.
arc===p);this.lastCoin=this.frame,this.enemies=[],this.bats=[],this.bullets=[],this.items=[],this.parts=[];let i=Math.max(1,Math.min(3,Math.round(t/320)));for(let p=0;p<i;p++)this.bats.push({x:this.rng()*
t,baseY:30+this.rng()*Math.max(20,n*.5),vx:(this.rng()<.5?-1:1)*(.5+this.rng()*.3),t:this.rng()*400,w:20,h:12,dead:0,out:0});this.clouds=[];let l=Math.max(3,Math.round(t/90));for(let p=0;p<l;p++)this.
clouds.push(this.makeCloud(this.rng()*t,12+this.rng()*n*.45,.04+this.rng()*.08));let c=s.surfaces.filter(p=>Math.abs(p.y-s.groundY)<1).sort((p,u)=>u.x1-u.x0-(p.x1-p.x0))[0]||s.surfaces[0];this.spawnSurface=
c;let d=bo(s,c.id).dist;for(let p of this.coins){if(p.arc){p.counts=d.has(p.arc.from);continue}let u=this.surfaceUnder(p);p.counts=!!u&&d.has(u.id)}this.girl=null,this.respawn()}makeCloud(t,n,r){let s=this.
rng,i=26+Math.floor(s()*26),l=10+Math.floor(s()*6),c=[];for(let d=0;d<4;d++)c.push({cx:6+s()*(i-12),cy:l-4-s()*(l-8),r:4+s()*(l*.55)});return c.push({cx:i/2,cy:l-5,r:l*.5}),{x:t,y:n,vx:r,circles:c,w:i,
h:l,c:null}}surfaceUnder(t){let n=null;for(let r of this.L.surfaces)t.x+6>=r.x0-2&&t.x+6<=r.x1+2&&r.y>=t.y+16&&r.y-t.y-16<=70&&(!n||r.y<n.y)&&(n=r);return n}coinsLeft(){let t=0,n=0;for(let r of this.coins)
!r.loose&&r.counts&&(n++,r.on&&t++);return{n:t,all:n}}coinWave(){let t=0;for(let n of this.coins)!n.loose&&!n.on&&(n.on=!1,n.t=8+t++%40*3,n.pending=!0,n.skipUntil=0);for(let n of this.L.blocks)n.active=
!0,n.skipUntil=0;this.stats.waves++,this.lastCoin=this.frame}respawn(){let t=this.spawnSurface;this.girl={seen:this.girl&&this.girl.seen||new Map,x:(t.l+t.r)/2-10/2,y:t.y-28,w:10,h:28,vx:0,vy:0,face:1,
ground:null,inv:90,stun:0,power:0,exec:null,goal:null,goalT:0,wait:0,anim:0,alive:!0,through:0,idle:0}}arrive(){Object.assign(this.girl,{x:(this.W-10)/2,y:this.H*.48-28,vx:0,vy:0,ground:null,inv:0,stun:0,
spin:0,exec:null,goal:null,face:1})}step(){if(this.frame++,this.arriving)return;let t=this.L;for(let n of t.movers){let r=n.x+n.vx;(r<n.x0||r>n.x1)&&(n.vx=-n.vx),n.dx=n.vx,n.x+=n.vx}for(let n of this.
clouds)n.x+=n.vx,n.x>this.W+4&&(n.x=-n.w-4);this.updateGirl(),this.updateEnemies(),this.updateItems();for(let n of t.blocks)n.bump>0&&n.bump--;for(let n of this.coins){if(!n.on){n.pending&&--n.t<=0&&(n.
on=!0,n.pending=!1,this.sparkle(n.x+2,n.y+4));continue}n.loose&&(n.rest||(Bt(t,n,!1).ground&&(n.rest=!0,n.vx=0),n.vx*=.96),(--n.life<=0||n.y>this.H)&&(n.on=!1))}this.coins=this.coins.filter(n=>n.on||!n.
loose),this.parts=this.parts.filter(n=>(n.t++,n.x+=n.vx||0,n.y+=n.vy||0,n.g&&(n.vy+=n.g),n.t<n.life))}};Object.assign(Ni.prototype,Jy,Xy,k0);var S0={id:"platformer",css:[Oy],start({host:e,layer:t,env:n}){if(typeof CanvasRenderingContext2D!="function")return()=>{};let r=t.ownerDocument.createElement("canvas");t.append(r);let s=zy({host:e,canvasEl:r,
makeWorld:o(i=>new Ni(i),"makeWorld"),env:n,seed:1+Math.floor(Math.random()*1e6)});return()=>{s(),r.remove()}}};var nc=[S0];var E0=`@container (max-width: 1000px){.cs-empty{grid-template-columns:1fr}.cs-empty>.cs-art{display:none}}@container (max-width: 900px){.cs-top{gap:16px}.cs-seg button{padding:7px 11px}.cs-top-end{wi\
dth:auto}
.cs-top-end .cs-lbl{display:none}}@container (max-width: 700px){.cs-rp-bar{flex-wrap:nowrap;gap:2px;overflow-x:auto;scrollbar-width:none}}@container (max-width: 600px){.cs-brand{display:none}.cs-top{g\
ap:8px;
grid-template-columns:auto minmax(0,1fr) auto;padding-left:12px;padding-right:8px}.cs-seg button{flex:1 0 auto;gap:5px;justify-content:center;letter-spacing:.06em;padding:7px 8px}}@container (max-widt\
h:
560px){.cs-rp-bar .cs-lbl{display:none}.cs-rp-focus{padding:0 6px}}@container (max-width: 760px){.cs-page-head{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.cs-lem .run,.cs-reload \
.dot{
animation:none!important}.cs-cart{transition:none}}`;var K0=`.cs-watch{align-items:center;animation:cs-watch-in .2s ease-out .3s backwards;background:var(--ui-bg-quaternary);color:var(--ui-text-secondary);display:flex;gap:12px;padding:11px 14px}.cs-watc\
h.quiet{
background:transparent;color:var(--ui-text-tertiary);font-size:12px;gap:8px;padding:0}.cs-lem{flex:none;height:18px;width:34px}.cs-watch.quiet .cs-lem{height:12px;width:24px}.cs-lem path{fill:none}.cs\
-lem
.track{stroke:var(--ui-stroke-tertiary);stroke-width:.07}.cs-lem .run{animation:cs-lem 1.4s linear infinite;stroke:var(--ui-accent);stroke-dasharray:18 82;stroke-linecap:round;stroke-width:.11}@keyfra\
mes cs-watch-in{from{
opacity:0}}@keyframes cs-lem{to{stroke-dashoffset:-100}}`;var C0=`.cs-opt-gear{align-items:center;appearance:none;background:transparent;border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-tertiary);cursor:pointer;display:inlin\
e-flex;font:700
10.5px/1 ${Z};gap:8px;height:28px;letter-spacing:.12em;padding:0 12px;text-transform:uppercase}.cs-opt-gear:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-opt-gear:focus-vis\
ible{
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-opt-gear[aria-pressed=true]{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor)}.cs-pad.cs-opt-open>:not(.cs-bg):not(.cs-opt\
){
visibility:hidden}.cs-opt{inset:0;pointer-events:none;position:absolute}.cs-opt-box{-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:color-mix(in srgb\
,var(--ui-bg-editor)
72%,transparent);box-shadow:inset 0 0 0 3px var(--ui-accent),0 0 0 4px color-mix(in srgb,var(--ui-bg-editor) 70%,transparent);margin:34px auto 0;max-width:820px;outline:none;padding:30px 40px;pointer-\
events:auto;
position:sticky;top:92px;width:calc(100% - 48px)}.cs-opt-box h2{color:var(--ui-text-primary);font:700 40px/1 ${He};margin:0 0 6px;text-align:center;text-transform:uppercase}.cs-opt-box h2 em{color:var\
(--ui-text-tertiary);
font-style:normal}.cs-opt-tabs{display:flex;flex-wrap:wrap;gap:18px;justify-content:center;margin:18px 0 24px}.cs-opt-tabs button{appearance:none;background:none;border:0;color:var(--ui-text-tertiary)\
;
cursor:pointer;font:700 15px/1 ${He};padding:0;text-transform:uppercase}.cs-opt-tabs button:hover{color:var(--ui-text-primary)}.cs-opt-tabs button[aria-selected=true]{color:var(--ui-accent);text-decor\
ation:underline;
text-underline-offset:6px}.cs-opt-tabs.at button[aria-selected=true]{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:0 0 0 4px color-mix(in srgb,var(--ui-accent) 14%,transpar\
ent)}
.cs-opt-body{display:grid;gap:28px;grid-template-columns:minmax(0,1fr)}.cs-opt-body.aside{grid-template-columns:minmax(0,1fr) 190px}.cs-opt-gap{height:14px}.cs-opt-list{max-height:calc(41px * 12);min-\
height:41px;
overflow-y:auto;overscroll-behavior:contain;position:relative;scroll-snap-type:y mandatory}.cs-opt-list>.cs-opt-row{scroll-snap-align:start}.cs-opt-row{--cs-opt-mark: 26px;align-items:center;cursor:po\
inter;
display:grid;font:700 19px/1 ${He};grid-template-columns:var(--cs-opt-mark) minmax(0,1fr) minmax(0,max-content);height:41px;padding:0 6px;text-transform:uppercase;white-space:nowrap}.cs-opt-row.pick{
grid-template-columns:var(--cs-opt-mark) minmax(50%,1fr) minmax(0,max-content)}.cs-opt-row>i{color:transparent;font-style:normal}.cs-opt-row>b{color:var(--ui-text-secondary);font-weight:700;overflow:h\
idden;
text-overflow:ellipsis}.cs-opt-row:has(>b>small){height:auto;min-height:41px;padding-block:6px}.cs-opt-row>b>small{color:var(--ui-text-tertiary);display:block;font:700 10.5px/1.3 ${Z};letter-spacing:.\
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
padding:32px 40px;text-align:center;width:min(440px,calc(100% - 32px))}.cs-opt-dlg h3{color:var(--ui-text-primary);font:700 26px/1 ${He};margin:0;text-transform:uppercase}.cs-opt-dlg p{color:var(--ui-\
text-secondary);
font:13px/1.5 ${Z};margin:0}.cs-opt-dlg form{display:grid;gap:14px}.cs-opt-dlg input{background:var(--ui-bg-tertiary);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text\
-primary);
font:700 22px/1 ${He};letter-spacing:.12em;outline:none;padding:12px;text-align:center;text-transform:uppercase;width:100%}.cs-opt-dlg input:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-opt-d\
lg
input[type=password]{font:15px/1 ${Z};letter-spacing:normal;text-transform:none}.cs-opt-dlg-acts{display:flex;gap:12px;justify-content:center}.cs-opt-dlg button{appearance:none;background:none;border:\
0;
color:var(--ui-text-primary);cursor:pointer;font:700 19px/1 ${He};padding:10px 18px;text-transform:uppercase}.cs-opt-dlg button:hover,.cs-opt-dlg button:focus-visible{background:color-mix(in srgb,var(\
--ui-accent)
20%,transparent);outline:none}.cs-opt-dlg button.danger{color:var(--ui-red)}.cs-opt-dlg button:disabled{cursor:default;opacity:.45}.cs-opt-foot{color:var(--ui-text-tertiary);display:flex;flex-wrap:wra\
p;
font:700 10.5px/1 ${Z};gap:20px;justify-content:center;letter-spacing:.12em;margin-top:24px;text-transform:uppercase}.cs-opt-foot kbd{background:var(--ui-bg-tertiary);box-shadow:inset 0 0 0 1px var(--\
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
font-size:15px}.cs-opt-row>span{gap:8px}}`;var N0=`@media(prefers-reduced-motion:no-preference){.cs-page[data-first-run-handoff] .cs-b-new{animation:cs-first-game-enter .65s ease-out both}@keyframes cs-first-game-enter{from{opacity:0}to{opacit\
y:1}}}.cs-refresh{
border:0;background:transparent;color:var(--ui-text-secondary);cursor:pointer;padding:4px}.cs-top{align-items:center;background:var(--ui-bg-editor);border-bottom:1px solid var(--ui-stroke-tertiary);di\
splay:grid;
gap:24px;grid-template-columns:minmax(max-content,1fr) auto minmax(max-content,1fr);padding:14px clamp(16px,3.5cqi,64px);position:sticky;top:0;z-index:10}.cs-brand{all:unset;color:var(--ui-text-primar\
y);
cursor:pointer;font:700 18px/.9 ${He};letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}.cs-brand span{color:var(--ui-accent)}.cs-brand:hover span{text-decoration:underline;text-underli\
ne-offset:4px}
.cs-brand:focus-visible{outline:2px solid var(--ui-accent);outline-offset:4px}.cs-seg{box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:inline-flex;min-width:0;overflow-x:auto;scrollbar-wi\
dth:none}
.cs-seg button{align-items:center;appearance:none;background:transparent;border:0;color:var(--ui-text-tertiary);cursor:pointer;display:inline-flex;font:700 10.5px/1 ${Z};gap:7px;letter-spacing:.12em;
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
display:inline-flex;font:400 11px/1 ${Z};gap:6px;padding:5px 8px;white-space:nowrap}.cs-chip>i{background:var(--ui-text-quaternary);display:block;flex:none;height:6px;width:6px}.cs-chip.good>i{backgro\
und:var(--ui-green)}
.cs-chip.warn>i{background:var(--ui-yellow)}.cs-chip.bad>i{background:var(--ui-red)}.cs-chip.accent>i{background:var(--ui-accent)}.cs-tag{font:700 9.5px/1 ${Z};letter-spacing:.1em;padding:4px 6px;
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
font:700 10.5px/1 ${Z};letter-spacing:.12em;padding:8px 12px;text-transform:uppercase}.cs-tabs button:hover{color:var(--ui-text-primary)}.cs-tabs button.on{border-bottom-color:var(--ui-accent);color:v\
ar(--ui-text-primary)}
.cs-tabs button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-tab-body{display:contents}`;var B0=`.cs-top-end{align-items:center;gap:10px}.cs-upd{position:relative}.cs-upd-chip{appearance:none;border:0;color:var(--ui-text-primary);cursor:pointer;font-weight:700;letter-spacing:.08em;text-tr\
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
color:var(--ui-text-secondary);display:flex;font:700 11px ${Z};gap:8px;letter-spacing:.1em}.cs-upd-ver b{background:color-mix(in srgb,var(--ui-accent) 16%,transparent);border-radius:4px;color:var(--ui\
-text-primary);
padding:3px 7px}.cs-upd-x{appearance:none;background:none;border:0;color:var(--ui-text-tertiary);cursor:pointer;position:absolute;right:14px;top:14px}.cs-upd-x:hover{color:var(--ui-text-primary)}.cs-u\
pd-notes,
.cs-upd-body{border-top:1px solid var(--ui-stroke-secondary);display:flex;flex-direction:column;gap:18px;min-height:0;overflow:auto;padding:16px 24px 18px}.cs-upd-body{gap:10px}.cs-upd-card .cs-upd-no\
tes{
padding:12px 18px 14px}.cs-upd-text{color:var(--ui-text-secondary);font-size:13.5px;line-height:1.45;margin:0}.cs-upd-rel{display:flex;flex-direction:column;gap:10px}.cs-upd-rel+.cs-upd-rel{border-top\
:1px
dashed var(--ui-stroke-secondary);padding-top:16px}.cs-upd-relh{align-items:baseline;display:flex;gap:10px}.cs-upd-relh b{color:var(--ui-text-primary);font:700 12px ${Z};letter-spacing:.08em}.cs-upd-r\
elh
span{color:var(--ui-text-tertiary);font:11px ${Z}}.cs-upd-grp{display:flex;flex-direction:column;gap:6px}.cs-upd-tag{align-self:flex-start;border-radius:3px;font:700 9.5px ${Z};letter-spacing:.14em;
padding:2px 6px;text-transform:uppercase}.cs-upd-tag[data-kind=new]{background:color-mix(in srgb,var(--ui-accent) 16%,transparent);color:var(--ui-accent)}.cs-upd-tag[data-kind=fixed]{background:color-\
mix(in
srgb,var(--ui-green) 14%,transparent);color:var(--ui-green)}.cs-upd-grp ul{display:flex;flex-direction:column;gap:5px;margin:0;padding-left:18px}.cs-upd-grp li{color:var(--ui-text-secondary);font-size\
:13.5px;
line-height:1.45}.cs-upd-link{align-self:flex-start;margin:0 24px 12px}.cs-upd-foot{align-items:center;border-top:1px solid var(--ui-stroke-secondary);display:flex;flex-wrap:wrap;gap:10px;padding:14px\

24px}.cs-upd-card .cs-upd-foot{padding:12px 18px}.cs-upd-fill{flex:1}.cs-upd-note{color:var(--ui-text-tertiary);font-size:12px}.cs-upd-ok{align-items:center;color:var(--ui-green);display:flex;font:700\

11px ${Z};gap:8px;letter-spacing:.12em;text-transform:uppercase}.cs-upd-bar{background:var(--ui-bg-quaternary);height:3px;overflow:hidden}.cs-upd-bar i{background:var(--ui-accent);display:block;height\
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
${Z};margin:0;max-height:160px;overflow:auto;padding:8px 10px;white-space:pre-wrap}`;var rc="",Qp=new WeakMap,R0="hermretro-page-style";function eK(e){let t=o(n=>[...n.css??[],...(n.tabs??[]).flatMap(r=>r.css??[])],"chunks");return[Dl,N0,B0,C0,K0,...nc.flatMap(n=>n.css??[]),...e.flatMap(
t),E0].join("")}o(eK,"composeStyles");function M0(e){rc=eK(e)}o(M0,"installPageStyles");function oc(){return me(()=>{let e=typeof document<"u"?document:null;if(!e?.head)return;let t=Qp.get(e);if(!t){let n=e.
getElementById(R0);n||(n=e.createElement("style"),n.id=R0,e.head.appendChild(n)),t={count:0,node:n},Qp.set(e,t)}return t.node.textContent!==rc&&(t.node.textContent=rc),t.count+=1,()=>{t.count-=1,t.count<=
0&&(t.node.remove(),Qp.delete(e))}},[]),typeof document>"u"||!document.head?a("style",{children:rc}):null}o(oc,"PageStyle");var T0=xe(!0),nr=xe(0),Bi=xe({}),sc=xe({}),ys=new Map,ic=new Set,Vp=o(e=>`side:${e}`,"sideSurface"),P0=o(e=>`${W}.emulator.${e}`,"sideKey");var ac=o((e,t)=>sc.set({...sc.get(),[e]:t}),"wait");function lc(e,t){if(!t||typeof I.openWorkspace!="function")return!1;let n=P0(t.id),r=Vp(t.id),s=document.documentElement.dataset.shell==="portal";s?
ac(t.id,!0):Gt(r);try{let i=I.openWorkspace(n,{...s?{surface:"tool-panel",tabLead:o(()=>a(z,{name:"play",size:13}),"tabLead")}:{dock:{pane:"workspace",pos:"right"}},minWidth:"22rem",title:`Emulator · ${t.
title}`,render:o(()=>a(nK,{ctx:e,initialGame:t,paneId:`plugin-workspace:${n}`}),"render"),onClose:o(()=>{ys.delete(t.id),ac(t.id,!1),bn(r)},"onClose")});return ys.set(t.id,typeof i=="function"?i:()=>{}),
!0}catch(i){return ac(t.id,!1),bn(r),console.warn("[hermretro] the emulator could not open beside the chat:",String(i?.message??i)),!1}}o(lc,"openSideEmulator");function tK(e){let[t,n]=B(typeof ResizeObserver!=
"function");return D(()=>_t(([r])=>n(r.contentRect.width>0),e.current),[]),t}o(tK,"useOnScreen");function nK({ctx:e,initialGame:t,paneId:n}){let r=t.id,s=r===kt,i=Vp(r),l=te(Ot),c=te(nr),[d]=B(()=>typeof I.
paneVisibility=="function"?I.paneVisibility(n):T0),p=L(null),u=tK(p),h=te(d)!==!1&&u,m=!!te(sc)[r],g=l===i,b=g&&h&&!s;D(()=>{h&&(m||l===null)&&(ac(r,!1),Gt(i))},[l,h,m]),D(()=>()=>bn(i),[]);let y=ve({
queryKey:[W,"gameBuildStatus","side",r],queryFn:o(()=>$l(mt,r),"queryFn"),enabled:b,refetchInterval:b?5e3:!1,staleTime:2e3,retry:!1}),x=L({checking:b,tick:c}),k=y.data?.code==="NO_GAME";D(()=>Ko("game\
s.removed",Q=>Q?.id===r&&void y.refetch?.()),[r]),D(()=>{k&&!y.isError&&!y.isFetching&&ys.get(r)?.()},[k,y.isError,y.isFetching]),D(()=>{let Q=x.current;x.current={checking:b,tick:c},b&&(!Q.checking||
c!==Q.tick)&&y.refetch?.({cancelRefetch:Q.checking})},[b,c]);let w=s?qi:y.data?.game??(y.data?.code==="NO_GAME"?{id:r,title:t.title}:t),[v,E]=B(0),[A,C]=B(null),[M,R]=B(!1),K=te(Bi)[r]??null,S=L(K?.seq??
0),[_,T]=B(null);D(()=>{let Q=K?.seq??0;Q!==S.current&&(S.current=Q,C(null),E(oe=>oe+1))},[K?.seq]);let N=K?.note&&_!==K.seq?K.note:null,{player:P,opened:G}=is({scope:"side",id:r,reload:v,game:y.data?.
game,queryFn:o(async()=>(await Pt(Dn,{id:r},3e4)).data,"queryFn"),enabled:g}),O=L(null),q=L(null),$=y.isError?null:rs(y.data?.game,P.data),J=!!(g&&$&&A!==$),H=g&&P.data?.url?`${G}:${P.data.url}`:null,
ee=ar({ctx:e,frameKey:H,frameRef:O,onAnnotate:o(Q=>ll(e,w,Q),"onAnnotate"),scopeRef:p,visible:g&&h}),V=!!y.data?.device?.hardwareEnabled;return f("div",{className:"cs-page cs-side","data-page":"emulat\
or",ref:p,children:[a(oc,{},"style"),...g?[a(Wl,{capturesOpen:M,ctx:e,focused:ee.focused,game:w,hardwareOn:V,onAsk:o(()=>cl(e,w,ee.snap),"onAsk"),onFull:o(()=>{q.current?.requestFullscreen?.()?.catch?.(
()=>{})},"onFull"),onToggleCaptures:o(()=>R(Q=>!Q),"onToggleCaptures"),player:P},"bar"),N?f("div",{className:"cs-side-note",role:"note",children:[a(z,{name:"comment",size:14}),a("span",{className:"cs-\
side-note-text",children:N}),a("button",{"aria-label":"Dismiss note",className:"cs-side-note-x",onClick:o(()=>T(K.seq),"onClick"),title:"Dismiss",type:"button",children:a(z,{name:"close",size:12})})]},
"note"):null,a(Sr,{game:w,onRefresh:o(()=>E(Q=>Q+1),"onRefresh"),player:P,refreshing:P.isFetching},"notice"),a(Er,{ctx:e,frameKey:H,frameRef:O,game:w,player:P,ready:ee.frame.ready,stageRef:q,visible:!0,
over:a(ql,{game:w,onLater:o(()=>C($),"onLater"),onReload:o(()=>E(Q=>Q+1),"onReload"),rebuilt:J},"over")},"player")]:[a(os,{onBring:o(()=>Gt(i),"onBring"),where:"Playing in hermretro"},"away")]]})}o(nK,
"SideEmulator");function _0({ctx:e,game:t,canMovePlayer:n}){let r=typeof I.openWorkspace=="function";return f("div",{className:"cs-rp-foot",children:[a("span",{className:"cs-rp-hint",children:"Hermes shows your game \
beside the chat when it is ready for you to try."}),a("span",{className:"cs-grow"}),r&&t?f(F,{onClick:o(()=>{n()&&lc(e,t)&&document.documentElement.dataset.shell==="portal"&&To("page",()=>I.navigate("\
/"))},"onClick"),size:"sm",variant:"ghost",children:[a(z,{name:"split-horizontal",size:14}),"Open beside the chat"]}):null]})}o(_0,"SideEmulatorRow");function rK(e){let t=e?.name==="tool_call"?tn(null,"tool_call",e.args)[0]?.name:e?.name;if(!e||t!==Ws||e.error)return null;let n=vn(e.result),r=n?.studio;return!n||n.ok!==!0||n.error||!r||typeof r.gameId!=
"string"||!r.gameId?null:r}o(rK,"presentedGame");function I0(e,{gameId:t,title:n,note:r,presentedAt:s},{fromBuild:i=!1,fromHistory:l=!1,sessionId:c,conversationId:d}={}){let p=`${t}:${s??""}`;if(s!=null&&
ic.has(p))return!1;ic.add(p);let u=Bi.get();if(Number.isFinite(s)&&u[t]?.t!=null&&s<u[t].t)return!1;let m={seq:(u[t]?.seq??0)+1,note:typeof r=="string"&&r.trim()?r.trim():null,t:s??null};return Bi.set(
{...u,[t]:m}),Pn("emulator.presented",{gameId:t,...m,fromHistory:l,sessionId:c,conversationId:d}),nr.set(nr.get()+1),i||Bd()===t?!1:lc(e,{id:t,title:typeof n=="string"&&n?n:"Game"})}o(I0,"presentGame");
var oK=un();function D0(e){let t=oK(e,()=>{ic.clear();for(let l of[...ys.values()])try{l()}catch{}}),n=typeof e.onEvent=="function"?e.onEvent:typeof I.onEvent=="function"?I.onEvent:null;if(!n)return;let r=performance.
now(),s=null,i=null;t.add(()=>i?.()),t.add(n("tool.complete",l=>{let c=l?.payload;if(!t.active()||!c||l.replayed)return;let p=(c.name==="tool_call"?tn(c.tool_id??null,"tool_call",c.args)[0]:null)?.name??
c.name;if(Bf.has(p))nr.set(nr.get()+1);else if(p===Ws){let u=rK(c);u&&I0(e,u,{fromBuild:u.buildConversation===!0||Qs(l.session_id),sessionId:l.session_id})}})),t.add(n("message.complete",l=>{if(!t.active()||
l?.replayed)return;i?.();let c=o(async()=>{if(!t.active())return;nr.set(nr.get()+1);let p,u=s;try{p=(await Pt(Vi,{since:u??0})).data}catch{return}if(!t.active()||!p?.ok)return;Number.isFinite(p.now)&&
(s=Math.max(s??0,p.now-1));let h=u??(Number.isFinite(p.now)?p.now-(performance.now()-r)/1e3-5:0),m=Array.isArray(p.presentations)?p.presentations:[],g=new Map;for(let b of m)b&&typeof b.gameId=="strin\
g"&&b.thisProfile!==!1&&b.t>h&&g.set(b.gameId,b);for(let b of g.values()){let y=b.buildConversation===!0||Qs(b.sessionId)||Qs(b.conversationId);I0(e,{gameId:b.gameId,title:b.title,note:b.note,presentedAt:b.
t},{fromBuild:y,fromHistory:!0,sessionId:b.sessionId,conversationId:b.conversationId})}},"run"),d=e.setTimeout?.(()=>{c()},600);i=typeof d=="function"?d:null}))}o(D0,"watchBuilds");function O0({shell:e}){let{ctx:t,hardwareOn:n,player:r}=e,{actionsReady:s}=Le(ss);return[a(Wl,{capturesOpen:r.capturesOpen,backendReady:e.backend==="ok"&&s,ctx:t,focused:r.focused,game:r.game,hardwareOn:n,
onAsk:r.ask,onFull:r.fullScreen,onToggleCaptures:r.toggleCaptures,player:r.query},"bar"),a(Sr,{game:r.game,gameError:r.gameError,onRefresh:r.refresh,player:r.query,refreshing:r.query.isFetching},"noti\
ce")]}o(O0,"Emulator");function G0({shell:e}){let{player:t}=e;return a(ql,{game:t.game,onLater:t.later,onReload:t.reload,rebuilt:t.rebuilt})}o(G0,"EmulatorOverPlayer");var F0=`.cs-rp-over{bottom:0;display:flex;flex-direction:column;left:0;position:absolute;right:0;z-index:2}.cs-reload{align-items:center;animation:cs-watch-in .2s ease-out;background:var(--ui-bg-secon\
dary);box-shadow:0
-1px 0 var(--ui-stroke-tertiary);color:var(--ui-text-primary);display:flex;flex-wrap:wrap;gap:12px;padding:10px clamp(12px,2cqi,32px)}.cs-reload .dot{animation:cs-pulse 1.2s ease-in-out infinite;backg\
round:var(--ui-accent);
flex:none;height:8px;width:8px}@keyframes cs-pulse{50%{opacity:.3}}.cs-rp-bar{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;flex-wrap:wrap;gap:6px;padding:8px clamp\
(12px,2cqi,32px)}
.cs-rp-focus{align-items:center;color:var(--ui-text-quaternary);display:inline-flex;font:700 9.5px ${Z};gap:6px;letter-spacing:.1em;padding:0 8px;text-transform:uppercase}.cs-rp-focus i{background:var\
(--ui-text-quaternary);
border-radius:50%;height:7px;width:7px}.cs-rp-focus.on{color:var(--ui-green)}.cs-rp-focus.on i{background:var(--ui-green);box-shadow:0 0 0 3px color-mix(in srgb,var(--ui-green) 25%,transparent)}.cs-rp\
-caps{
animation:cs-watch-in .2s ease-out;background:var(--ui-bg-quaternary);border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;gap:12px;overflow-x:auto;padding:12px clamp(12px,2cqi,32px)}.cs-rp-\
caps
figure{display:flex;flex:none;flex-direction:column;gap:4px;margin:0}.cs-rp-caps img,.cs-rp-caps video{aspect-ratio:auto 10 / 9;background:var(--ui-bg-tertiary);height:120px;image-rendering:pixelated}\

.cs-rp-caps figcaption{color:var(--ui-text-tertiary);font:10px ${Z};max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-rp-stage{height:max(560px,calc(100svh - 150px));positi\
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
margin:0 auto;max-width:560px;padding:24px}`;function sK({shell:e,canMovePlayer:t}){return a(_0,{ctx:e.ctx,game:e.player.game,canMovePlayer:t})}o(sK,"BelowPlayer");function iK({nav:e}){return e.playing&&e.page!=="emulator"?a("i",{"aria-label":"a\
 game is loaded",className:"live",role:"img"}):null}o(iK,"EmulatorBadge");var L0={id:"emulator",label:"Emulator",Page:O0,Badge:iK,pad:"flush",BelowPlayer:sK,OverPlayer:G0,css:[F0],register:D0,events:{
"emulator.presented":"The agent presented a game (chromatic_present_game): { gameId, seq, note, t, fromHistory, sessionId?, conversationId? }. Build uses the recorded time and the presenting conversat\
ion to decide when to play."},slots:{"emulator.barActions":"Buttons in the bar above the player, after the keyboard light, for the user's own game (not the demo). Rendered on the Emulator page and in \
the emulator tab beside the chat. Props: { ctx, game, hardwareOn }."}};var Mi={waiting:"Waiting",running:"Working",finished:"Finished",incomplete:"Incomplete",failed:"Failed",stopped:"Stopped",not_run:"Not run",interrupted:"Interrupted"},Or=o(e=>typeof e=="number"&&Number.
isFinite(e),"isNumber");function yo(e){if(!Or(e))return"—";let t=Math.round(e/60);return e<60?`${Math.round(e)} s`:t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}o(yo,"d\
uration");var Ti=o(e=>Or(e)?`$${e.toFixed(2)}`:"—","usd"),bt=o(e=>Or(e)?e.toLocaleString("en-US"):"—","count");function cc(e){return Or(e)?e<1e4?bt(e):e<1e6?`${Math.round(e/1e3)}k`:`${(e/1e6).toFixed(
1)}M`:"—"}o(cc,"compact");function Rt(e){let t=String(e.prompt?.text??"").trim().split(`
`)[0];return e.prompt?.name||(t.length>48?`${t.slice(0,47).trimEnd()}…`:t)||e.id}o(Rt,"batchTitle");var Xp={gbdk:"GBDK",gbstudio:"GB Studio"},Rn=o(e=>Or(e.started)?new Date(e.started*1e3).toLocaleString(
"en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):e.id,"batchDate"),It=[{key:"time",label:"Time",of:o(e=>e.result?.seconds,"of"),show:yo},{key:"cost",label:"Cost",of:o(e=>e.result?.
cost?.usd,"of"),show:Ti},{key:"tools",label:"Tool calls",of:o(e=>e.result?.tool_calls,"of"),show:bt},{key:"mistakes",label:"Mistakes",of:o(e=>e.result?.tool_errors,"of"),show:bt},{key:"builds",label:"\
Builds",of:o(e=>e.result?.builds,"of"),show:bt}],Ri=o((e,t)=>Or(e.of(t))?e.of(t):null,"reported"),Jp=o(e=>e.state==="finished"&&e.game?.made?0:e.game?.made?1:2,"standing"),dc=o(e=>Jp(e)===0,"isRanked");
function Zp(e,t){let n=t.filter(r=>dc(r)&&Ri(e,r)!==null);return n.length?n.reduce((r,s)=>e.of(s)<e.of(r)?s:r):null}o(Zp,"best");function z0(e,t,n){let r=Math.max(0,...n.map(i=>Ri(e,i)??0)),s=Ri(e,t);
return s===null||r===0?0:s/r}o(z0,"share");function j0(e,t,n){let r=o(s=>Ri(t,s),"value");return[...e].sort((s,i)=>Jp(s)-Jp(i)||(r(s)===null)-(r(i)===null)||(n?r(i)-r(s):r(s)-r(i)))}o(j0,"boardOrder");
var U0=o((e,t)=>e.state==="running"?{...e,result:{...e.live,seconds:Or(e.started)?Math.max(0,t/1e3-e.started):null}}:e,"soFar");function $0(e){let t=e.filter(r=>!["waiting","not_run"].includes(r.state)),
n=o(r=>t.length&&t.every(s=>Ri(r,s)!==null)?t.reduce((s,i)=>s+r.of(i),0):null,"sum");return{finished:e.filter(r=>r.state==="finished").length,seconds:n(It[0]),usd:n(It[1])}}o($0,"totals");var aK=[{label:"\
Fastest",metric:It[0]},{label:"Cheapest to finish",metric:It[1]},{label:"Fewest mistakes",metric:It[3]}],W0=o(e=>aK.map(({label:t,metric:n})=>({label:t,run:Zp(n,e),metric:n})).filter(t=>t.run).map(({label:t,
run:n,metric:r})=>({label:t,run:n,value:r.show(r.of(n))})),"verdicts");function q0(e){let t=new Map;for(let n of e)for(let[r,s]of Object.entries(n.result?.tools??{}))t.set(r,(t.get(r)??0)+(Or(s)?s:0));
return[...t.entries()].sort((n,r)=>r[1]-n[1]||n[0].localeCompare(r[0])).map(([n])=>({name:n,counts:e.map(r=>r.result?.tools?.[n]??0)}))}o(q0,"toolRows");function eu(e){let t=e.runs.filter(n=>n.state==="finished").length;return{state:e.state==="finished"&&t<e.runs.length?"incomplete":e.state,told:e.state==="running"?"Running":e.state==="stopped"?Mi.stopped:
`${t} of ${e.runs.length} finished`}}o(eu,"batchState");function pc({batch:e}){let{state:t,told:n}=eu(e);return a("span",{className:"cs-bm-state","data-state":t,children:n})}o(pc,"BatchState");function tu({target:e,store:t,batch:n,folder:r,enabled:s}){let i=ve({enabled:s,queryKey:[W,"benchmarkCover",e.key,t,n,r],queryFn:o(()=>e.call(ju,{store:t,batch:n,run:r}),"queryFn"),refetchOnWindowFocus:!1,
staleTime:1/0,retry:1});return i.data?.ok?i.data.cover:null}o(tu,"useCover");function uc(e,t){let n=o(c=>t.providers.find(d=>d.slug===c.provider)?.name??c.provider,"provider"),r=[c=>nt(c.model).name,c=>c.
model,c=>`${c.model} · ${n(c)}`,c=>`${c.model} · ${c.provider}`,c=>`${c.model} · ${c.provider} · ${c.place}`],s=new Map(e.map(c=>[c.folder,0])),i=o(c=>r[s.get(c.folder)](c),"label"),l=o(()=>e.filter(
c=>s.get(c.folder)<r.length-1&&e.some(d=>d!==c&&i(d)===i(c))),"shared");for(let c=l();c.length;c=l())c.forEach(d=>s.set(d.folder,s.get(d.folder)+1));return new Map(e.map(c=>[c.folder,i(c)]))}o(uc,"run\
Labels");function ws({target:e,store:t,batch:n,run:r,label:s,onClick:i}){let l=!!r.game?.made,c=tu({target:e,store:t,batch:n,folder:r.folder,enabled:!!(r.result&&l)}),d=r.state==="running"||r.state===
"waiting";return a(Fn,{className:l||r.state==="running"?"":"ghost",image:l&&c?{thumb:c,cover:!0}:null,label:s,onClick:i,title:l?r.game.title??s:d?Mi[r.state]:"No game"})}o(ws,"RunCart");function vs({run:e,
label:t,catalog:n,marks:r}){let s=n.providers.find(i=>i.slug===e.provider);return[a("b",{className:"cs-bm-model",title:e.model,children:t},"name"),f("span",{className:"cs-bm-by",children:[a(qt,{className:"\
cs-bm-chip-mark",letters:r.get(e.provider)??e.provider.slice(0,1).toUpperCase(),slug:e.provider}),s?.name??e.provider]},"by")]}o(vs,"RunName");var mc=o(({run:e})=>a("span",{className:"cs-bm-state","da\
ta-state":e.state,children:Mi[e.state]??e.state}),"RunState");function fc({target:e,store:t,batch:n,run:r,onScreen:s}){let i=!["waiting","running","not_run"].includes(r.state),l=tu({target:e,store:t,batch:n,folder:r.folder,enabled:s&&i}),{name:c}=nt(r.model);return a(
Fn,{className:l?"":"ghost",disabled:!0,image:l?{thumb:l,cover:!0}:null,label:c,title:c})}o(fc,"StripCart");function H0({target:e,store:t,batch:n,ticked:r,onTick:s,onOpen:i}){let[l,c]=Fo(),d=Rt(n),p=Rn(n);return f("li",{className:s?"cs-bm-listed picking":"cs-bm-listed",ref:l,children:[s?a("input",{"aria-lab\
el":`Choose ${d}, ${p}`,checked:r,disabled:n.state==="running",onChange:s,type:"checkbox"}):null,f("button",{className:"cs-bm-open",onClick:i,type:"button",children:[a("b",{children:d}),a("span",{children:p})]}),
a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.map(u=>a(fc,{batch:n.id,onScreen:c,run:u,store:t,target:e},u.folder))}),a(pc,{batch:n})]})}o(H0,"BatchRow");function Dt({call:e,store:t,reread:n}){let[r,s]=B(!1),[i,l]=B(null);return{busy:r,problem:i,forget:o(()=>l(null),"forget"),ask:o(async(d,p)=>{s(!0),l(null);try{let u=await e(d,{store:t,...p});if(u?.ok)
return u;l(u?.error||"That did not work."),(u?.code==="STORE_CHANGED"||u?.code==="FLAG_OFF")&&n()}catch(u){l(String(u?.message??u))}finally{s(!1)}return null},"ask")}}o(Dt,"useStoreChange");function hc({target:e,store:t,reread:n,onDeleted:r}){let s=Dt({call:e.call,store:t,reread:n}),[i,l]=B(null),c=o(async()=>{let{ids:p}=i;l(null);let u=await s.ask(Lu,{batches:p});u&&r(u.deleted)},"remov\
e"),d=a(xt,{open:!!i,onOpenChange:o(p=>{p||l(null)},"onOpenChange"),children:i?f(yt,{children:[a(ct,{children:a(dt,{children:`Delete ${i.title}?`})}),a(Mt,{children:[a(F,{onClick:o(()=>{c()},"onClick"),
size:"sm",variant:"destructive",children:"Delete"},"delete"),a(F,{onClick:o(()=>l(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null});return{ask:o((p,u)=>l({ids:p,title:u}),
"ask"),dialog:d,busy:s.busy,problem:s.problem}}o(hc,"useDeleteBatches");var lK=8;function Y0({target:e,store:t,reread:n,batches:r,onBack:s,onOpen:i,onCompare:l,onDeleted:c}){let[d,p]=B(null),u=(d??[]).filter(y=>r.some(x=>x.id===y&&x.state!=="running")),h=o(y=>p(u.includes(
y)?u.filter(x=>x!==y):[...u,y]),"tick"),m=hc({target:e,store:t,reread:n,onDeleted:o(y=>{p(x=>x?.filter(k=>!y.includes(k))??null),c(y)},"onDeleted")}),g=o(()=>{let y=u.length===1?r.find(x=>x.id===u[0]):
null;m.ask(u,y?Rt(y):`${u.length} batches`)},"askDelete"),b=d?[a(F,{disabled:m.busy||!u.length,onClick:g,size:"sm",variant:"outline",children:u.length?`Delete ${u.length}`:"Delete"},"delete"),a(F,{disabled:u.
length<2||u.length>lK,onClick:o(()=>l(u),"onClick"),size:"sm",variant:"outline",children:u.length>1?`Compare ${u.length}`:"Compare"},"compare"),a(F,{onClick:o(()=>p(null),"onClick"),size:"sm",variant:"\
ghost",children:"Done"},"done")]:[a(F,{onClick:o(()=>p([]),"onClick"),size:"sm",variant:"ghost",children:"Select"},"select")];return f("div",{className:"cs-bm-all-batches",children:[f("div",{className:"\
cs-bm-top",children:[a(F,{onClick:s,size:"sm",variant:"ghost",children:"‹ Benchmark"},"back"),a("span",{className:"cs-bm-grow"},"grow"),...b]}),m.problem?a("p",{className:"cs-bm-note",role:"alert",children:m.
problem}):null,a("ol",{className:"cs-bm-rows",children:r.map(y=>a(H0,{batch:y,onOpen:o(()=>i(y.id),"onOpen"),onTick:d?()=>h(y.id):null,store:t,target:e,ticked:u.includes(y.id)},y.id))}),m.dialog]})}o(
Y0,"AllBatches");var cK=5,Q0=212,dK=40,pK=6,uK=o(e=>Math.max(0,Math.min(pK,Math.floor((e+dK)/Q0)-1)),"stacksThatFit");function mK({target:e,store:t,batch:n,onOpen:r}){let[s,i]=Fo(),l=Rt(n);return f("div",{className:"c\
s-bm-stack",ref:s,children:[a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.slice(0,cK).map(c=>a(fc,{batch:n.id,onScreen:i,run:c,store:t,target:e},c.folder))}),f("button",{"aria-lab\
el":`${l}, ${Rn(n)}, ${eu(n).told}`,className:"cs-bm-open",onClick:r,title:l,type:"button",children:[a("b",{children:l}),a(pc,{batch:n})]})]})}o(mK,"BatchStack");function V0({target:e,store:t,batches:n,
onOpen:r,onAll:s}){let i=L(null),[l,c]=B(5*Q0);return D(()=>{let d=i.current?.parentElement;if(!d||typeof ResizeObserver!="function")return;let p=o(()=>c(d.clientWidth),"measure");return p(),_t(p,d)},
[]),f("nav",{"aria-label":"Earlier",className:"cs-bm-shelf","data-at-flat":"",ref:i,children:[...n.slice(0,uK(l)).map(d=>a(mK,{batch:d,onOpen:o(()=>r(d.id),"onOpen"),store:t,target:e},d.id)),f("button",
{"aria-label":`All batches (${n.length})`,className:"cs-bm-all-open",onClick:s,type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-bm-all-tile",children:n.length}),a("b",{children:"All ba\
tches"})]},"all")]})}o(V0,"BatchShelf");var nu="benchmark",fK=2e4,hK=3e3,J0=o(e=>Gt(nu,e),"takePlayer"),Pi=o(({onClick:e})=>f(F,{onClick:e,size:"sm",variant:"default",children:[a(z,{name:"play",size:14}),"Play"]}),"PlayButton");function X0({
ctx:e,target:t,store:n,batch:r,run:s,back:i,onBack:l}){let c=te(Ot)===nu,[d,p]=B(0),[u,h]=B(null),m=L(null),g={id:`benchmark:${r.id}/${s.folder}`,title:s.game?.title??i,source:!1};D(()=>()=>bn(nu),[]);
let b=L(c);D(()=>{c?b.current=!0:b.current&&l()},[c]);let[y,x]=B({attempt:-1}),k=y.attempt===d?y:{isFetching:!0};D(()=>{let R=c;return R&&t.call(Hu,{store:n,batch:r.id,run:s.folder}).then(K=>({data:K?.
ok?K:{error:K?.error||"This game could not be played."}}),K=>({isError:!0,error:K})).then(K=>R&&x({attempt:d,...K})),()=>{R=!1}},[d,c]);let w=c&&k.data?.url?`${d}:${k.data.url}`:null,E=ar({ctx:e,frameKey:w,
frameRef:m,visible:c}).frame.ready,A=o(()=>p(R=>R+1),"again"),C=L({heard:!1,wait:null});D(()=>{let R=C.current={heard:!1,wait:null},K=o(S=>{m.current&&S.source===m.current.contentWindow&&S.data?.cs===
$t.LISTENING&&(R.heard=!0)},"listen");return window.addEventListener("message",K),()=>{window.removeEventListener("message",K),clearTimeout(R.wait)}},[w]);let M=o(()=>{let R=C.current,K=o(()=>{R.heard||
h(w),R.heard=!1},"judge");clearTimeout(R.wait),R.heard?K():R.wait=setTimeout(K,hK)},"onLoad");return D(()=>{if(!w||E)return;let R=setTimeout(()=>h(w),fK);return()=>clearTimeout(R)},[w,E]),f("div",{className:"\
cs-bm-play",children:[f("div",{className:"cs-bm-top",children:[a(F,{onClick:l,size:"sm",variant:"ghost",children:`‹ ${i}`}),a("h2",{className:"cs-word cs-title",children:g.title})]}),a(Sr,{game:g,onRefresh:A,
player:k,refreshing:k.isFetching}),w&&u===w?a("div",{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg",role:"alert",children:[a("p",{className:"cs-eyebrow",children:"The game did not sta\
rt"}),a(Pi,{onClick:A})]})}):a(Er,{ctx:e,frameKey:w,frameRef:m,game:g,onLoad:M,player:k,ready:E,visible:!0})]})}o(X0,"PlayView");var gK=[1,2,3,4,5];function gc({target:e,store:t,batch:n,run:r,label:s,refresh:i,reread:l}){let c=Dt({call:e.call,store:t,reread:l}),d=o(async p=>{await c.ask(Vu,{batch:n,run:r.folder,stars:p===r.rating?
null:p}),i()},"rate");return f("div",{className:"cs-bm-stars",children:[a("div",{"aria-label":`Your rating of ${s}`,role:"radiogroup",children:gK.map(p=>a("button",{"aria-checked":r.rating===p,"aria-l\
abel":p===1?"1 star":`${p} stars`,className:p<=(r.rating??0)?"on":"",disabled:c.busy,onClick:o(()=>{d(p)},"onClick"),role:"radio",type:"button",children:"★"},p))}),c.problem?a("p",{className:"cs-bm-\
note",role:"alert",children:c.problem}):null]})}o(gc,"Stars");var Z0=o(e=>e.stopPropagation(),"keep"),bK={key:"time",down:!1};function xK({metric:e,run:t,runs:n,top:r,off:s}){let i=["cs-bm-measure",r?"best":"",s?"off":""].filter(Boolean).join(" ");return f("span",
{className:i,role:"cell",children:[a("b",{children:e.show(e.of(t))}),a("i",{children:a("u",{style:{width:`${Math.round(z0(e,t,n)*100)}%`}})})]})}o(xK,"Measure");function yK({sort:e,running:t,onSort:n}){
let r=o((s,i)=>a("span",{role:"columnheader",...i,children:s}),"header");return f("div",{className:"cs-bm-row head",role:"row",children:[r(null,{"aria-label":"Rank"}),r(null,{"aria-label":"Game"}),r("\
Model"),...It.map(s=>t?r(s.label):r(f("button",{className:s.key===e.key?"on":"",onClick:o(()=>n(s.key),"onClick"),type:"button",children:[s.label,s.key===e.key?a(z,{name:e.down?"arrow-down":"arrow-up",
size:11}):null]}),{"aria-sort":s.key===e.key?e.down?"descending":"ascending":"none"})),r(t?null:"Your rating",{"aria-label":"Your rating"}),r(null,{"aria-label":"Play"})]})}o(yK,"Head");function wK({target:e,
store:t,batch:n,run:r,label:s,running:i,refresh:l,reread:c,onPlay:d}){let p=r.result?.error;return p&&!r.game?.made?a("span",{"aria-colspan":2,className:"cs-bm-error",role:"cell",children:p}):[a("span",
{onClick:Z0,role:"cell",children:!i&&r.result?a(gc,{batch:n.id,label:s,refresh:l,reread:c,run:r,store:t,target:e}):null},"stars"),a("span",{onClick:Z0,role:"cell",children:r.game?.playable?a(Pi,{onClick:o(
()=>d(r.folder),"onClick")}):null},"play")]}o(wK,"After");function ew({target:e,store:t,batch:n,runs:r,labels:s,catalog:i,marks:l,running:c,sort:d=bK,onSort:p,onRun:u,onPlay:h,refresh:m,reread:g}){let b=It.
find(w=>w.key===d.key),y=c?r:j0(r,b,d.down),x=new Map(It.map(w=>[w.key,c?null:Zp(w,r)]));return f("div",{className:"cs-bm-board",role:"table",children:[a(yK,{onSort:o(w=>p({key:w,down:d.key===w&&!d.down}),
"sortBy"),running:c,sort:d}),...y.map((w,v)=>f("div",{className:"cs-bm-row","data-state":w.state,onClick:o(()=>u(w.folder),"onClick"),role:"row",children:[a("span",{className:"cs-bm-rank",role:"cell",
children:!c&&dc(w)?v+1:""}),a("span",{role:"cell",children:a(ws,{batch:n.id,label:s.get(w.folder),run:w,store:t,target:e})}),f("div",{className:"cs-bm-who",role:"rowheader",children:[a(vs,{catalog:i,label:s.
get(w.folder),marks:l,run:w}),a(mc,{run:w})]}),...It.map(E=>a(xK,{metric:E,off:!c&&!dc(w),run:w,runs:r,top:x.get(E.key)===w},E.key)),a(wK,{batch:n,label:s.get(w.folder),onPlay:h,refresh:m,reread:g,run:w,
running:c,store:t,target:e})]},w.folder))]})}o(ew,"Board");var tw="Other",nw=[["Guides",/^(skill_view|skills_list|tool_describe|tool_search)$/],["Project",/^chromatic_(project_\w+|session_status|game_info|plan_\w+|settings_update|engine_field_\w+|world_dependencies)$/],
["Scenes and scripts",/^chromatic_(scene|actor|trigger|script|event|dialogue|variable|collision|tilemap)_\w+$/],["Art and sound",/^(chromatic_(asset|sprite|palette|graphics|music)_\w+|vision_analyze|image_generate)$/],
["Files and terminal",/^(terminal|execute_code|write_file|patch|read_file|search_files)$/],["Builds and playtests",/^chromatic_(rom_\w+|web_\w+|emulator_\w+|toolchain_\w+|playtest|build_report|present_game)$/],
["Helpers",/^delegate_task$/]],vK=o(e=>nw.find(([,t])=>t.test(e))?.[0]??tw,"kindOf"),AK=o(e=>e.reduce((t,n)=>t+n,0),"total");function rw(e){let t=q0(e);return[...nw.map(([n])=>n),tw].map(n=>({name:n,tools:t.
filter(r=>vK(r.name)===n)})).filter(n=>n.tools.length).map(n=>({...n,counts:e.map((r,s)=>AK(n.tools.map(i=>i.counts[s])))}))}o(rw,"toolKinds");var kK=o((e,t)=>e?{background:`color-mix(in srgb, var(--ui-accent) ${Math.round(8+e/t*46)}%, transparent)`}:void 0,"heat");function SK({kind:e,runs:t,most:n,open:r,onToggle:s}){return[f("tr",{className:"\
cs-bm-kind",children:[a("th",{scope:"row",children:f("button",{"aria-expanded":r,onClick:s,type:"button",children:[a(z,{name:r?"chevron-down":"chevron-right",size:12}),e.name]})}),...e.counts.map((i,l)=>a(
"td",{children:a("span",{style:kK(i,n),children:i||""})},t[l].folder))]},e.name),...r?e.tools.map(i=>f("tr",{className:"cs-bm-kind-tool",children:[a("th",{scope:"row",children:a("code",{children:i.name.
replace(/^chromatic_/,"")})}),...i.counts.map((l,c)=>a("td",{children:a("span",{children:l||""})},t[c].folder))]},i.name)):[]]}o(SK,"kindRows");function ow({runs:e,labels:t,open:n=[],onOpen:r}){let s=rw(
e),i=Math.max(...s.flatMap(c=>c.counts)),l=o(c=>r(n.includes(c)?n.filter(d=>d!==c):[...n,c]),"toggle");return s.length?a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-kinds",style:{
"--cs-bm-runs":e.length},children:[a("thead",{children:f("tr",{children:[a("th",{scope:"col",children:"Tool calls"}),...e.map(c=>a("th",{scope:"col",title:t.get(c.folder),children:t.get(c.folder)},c.folder))]})}),
a("tbody",{children:s.flatMap(c=>SK({kind:c,runs:e,most:i,open:n.includes(c.name),onToggle:o(()=>l(c.name),"onToggle")}))})]})}):null}o(ow,"ToolTable");function EK({target:e,store:t,batch:n,labels:r,onRun:s}){let i=W0(n.runs);return i.length?a("div",{className:"cs-bm-wins",children:i.map(l=>f("div",{children:[a(ws,{batch:n.id,label:r.get(l.run.folder),
onClick:o(()=>s(l.run.folder),"onClick"),run:l.run,store:t,target:e}),a("small",{children:l.label}),a("b",{children:r.get(l.run.folder)}),a("span",{children:l.value})]},l.label))}):null}o(EK,"Verdicts");
function KK({batch:e,runs:t}){let n=$0(t),r=e.effort?Wn.find(([i])=>i===e.effort)?.[1]??e.effort:null,s=[["Finished",`${n.finished} of ${t.length}`],r?["Effort",r]:null,["Time",yo(n.seconds)],["Cost",
Ti(n.usd)]].filter(Boolean);return f("div",{className:"cs-bm-asked",children:[a("p",{children:e.prompt?.text??""}),a("dl",{children:s.map(([i,l])=>f("div",{children:[a("dt",{children:i}),a("dd",{children:l})]},
i))})]})}o(KK,"Asked");function sw({ctx:e,target:t,store:n,batch:r,labels:s,catalog:i,marks:l,arranged:c,back:d,onArrange:p,onBack:u,onDeleted:h,onPlay:m,onRun:g,refresh:b,reread:y,again:x}){let k=Dt(
{call:t.call,store:n,reread:y}),w=hc({target:t,store:n,reread:y,onDeleted:h}),v=k.busy||w.busy,E=k.problem||w.problem,A=r.state==="running",C=Jt(A),{runs:M}=r,R=M.filter(N=>!["waiting","running"].includes(
N.state)).length,K=A?M.map(N=>U0(N,C)):M,S=o(async()=>{await k.ask(Xu,{batch:r.id}),b()},"stop"),_=o(async()=>{let N=await k.ask(Uu,{batch:r.id});N&&await Yt(e,N.path,"The export is on the computer ru\
nning Hermes. Its path is copied.")},"exportBatch"),T=o(async()=>{let N=await k.ask(Qi,{request:x.requestFor(JSON.stringify({again:r.id})),prompt:{name:r.prompt?.name??null,text:r.prompt?.text??""},models:M.
map(({provider:P,model:G})=>({provider:P,model:G})),effort:r.effort,turns:r.turns});N?x.started(N.batch):b()},"runAgain");return f("div",{className:"cs-bm-batch",children:[f("div",{className:"cs-bm-le\
ad",children:[f("div",{className:"cs-bm-top",children:[f("div",{className:"cs-bm-named",children:[a(F,{onClick:u,size:"sm",variant:"ghost",children:`‹ ${d}`}),a("h2",{className:"cs-word cs-title",children:Rt(
r)}),a("span",{className:"cs-bm-note",children:Rn(r)})]}),f("div",{className:"cs-bm-actions",children:[a("span",{className:"cs-bm-state","data-state":r.state,children:A?`Running · ${Math.min(R+1,M.length)}\
 of ${M.length}`:r.state}),A?a(F,{disabled:v,onClick:S,size:"sm",variant:"outline",children:"Stop"}):null,A?null:a(F,{disabled:v,onClick:_,size:"sm",variant:"outline",children:"Export"}),A?null:a(F,{disabled:v,
onClick:o(()=>w.ask([r.id],Rt(r)),"onClick"),size:"sm",variant:"outline",children:"Delete"}),A?null:a(F,{disabled:v||x.off,onClick:T,size:"sm",variant:"default",children:"Run again"})]})]}),a(KK,{batch:r,
runs:K})]}),E?a("p",{className:"cs-bm-note",role:"alert",children:E}):null,A?null:a(EK,{batch:r,labels:s,onRun:g,store:n,target:t}),a(ew,{batch:r,catalog:i,labels:s,marks:l,onPlay:m,onRun:g,onSort:o(N=>p(
{sort:N}),"onSort"),refresh:b,reread:y,running:A,runs:K,sort:c.sort,store:n,target:t}),A?null:a(ow,{labels:s,onOpen:o(N=>p({open:N}),"onOpen"),open:c.open,runs:M}),w.dialog]})}o(sw,"BatchView");var CK="custom";function bc(e){let t=ve({...ca(Te(),[W,"benchmarkModels",e.key],()=>e.connection,()=>e.call("model.options",{})),staleTime:6e4,refetchOnWindowFocus:!1,retry:1}),n=t.data?.providers;return ce(
()=>{let r=Array.isArray(n),s=r?n.filter(i=>i?.authenticated&&i.slug!==CK&&Array.isArray(i.models)):[];return{providers:s.filter(i=>i.models.length),known:r,failed:t.isError,available:o(i=>{let l=s.find(
c=>c.slug===i.provider);return!r||!!(l&&(l.models.includes(i.model)||l.partial||(l.total_models??0)>l.models.length))},"available")}},[n,t.isError])}o(bc,"useCatalog");var aw=o(e=>e.length?e.reduce((t,n)=>t+n,0)/e.length:null,"mean"),lw=o(e=>typeof e=="number"&&Number.isFinite(e),"isNumber");function NK(e){let t=new Map;for(let n of e)for(let r of n.runs){let s=JSON.
stringify([r.provider,r.model]),i=JSON.stringify([r.provider,r.model,n.kind]),l=t.get(i)??{key:i,kind:n.kind,run:{...r,folder:s},all:[]};l.all.push(r),t.set(i,l)}return[...t.values()].map(({key:n,kind:r,
run:s,all:i})=>{let l=i.filter(c=>c.state==="finished"&&c.game?.made);return{key:n,kind:r,run:s,runs:i.length,finished:i.filter(c=>c.state==="finished").length,values:Object.fromEntries(It.map(c=>[c.key,
aw(l.map(c.of).filter(lw))])),rating:aw(i.map(c=>c.rating).filter(lw))}})}o(NK,"modelRows");var BK=o((e,t)=>e.filter(n=>n.values[t]!==null).reduce((n,r)=>n&&n.values[t]<=r.values[t]?n:r,null),"lowest");
function cw({target:e,store:t,ids:n,catalog:r,marks:s,onBack:i}){let l=ve({queryKey:[W,"benchmarkCompare",e.key,t,...n],queryFn:o(()=>e.call(zu,{store:t,batches:n}),"queryFn"),refetchOnWindowFocus:!1,
retry:1}),c=ce(()=>l.data?.ok?l.data.batches.map(m=>({...m,kind:m.kind??"gbstudio"})):null,[l.data]),d=ce(()=>NK(c??[]),[c]),p=ce(()=>uc([...new Map(d.map(m=>[m.run.folder,m.run])).values()],r),[d,r]),
u=l.data?.error||l.error?.message,h=a("div",{className:"cs-bm-top",children:a(F,{onClick:i,size:"sm",variant:"ghost",children:"‹ All batches"})},"top");return c?f("div",{className:"cs-bm-batch",children:[
h,a("ul",{className:"cs-bm-compared",children:c.map(m=>f("li",{children:[a("b",{children:Rt(m)}),a("span",{className:"cs-bm-note",children:Rn(m)}),a("span",{className:"cs-bm-note",children:Xp[m.kind]})]},
m.id))}),a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-tools cs-bm-models",children:[a("thead",{children:f("tr",{children:[a("td",{}),a("th",{scope:"col",children:"Finished"}),
...It.map(m=>a("th",{scope:"col",children:m.label},m.key)),a("th",{scope:"col",children:"Your rating"})]})}),a("tbody",{children:d.map(m=>f("tr",{children:[a("th",{scope:"row",children:a("div",{className:"\
cs-bm-run-col",children:[a(vs,{catalog:r,label:p.get(m.run.folder),marks:s,run:m.run},"name"),a("span",{className:"cs-bm-note",children:Xp[m.kind]},"kind")]})}),a("td",{children:`${bt(m.finished)} of ${bt(
m.runs)}`}),...It.map(g=>a("td",{className:BK(d.filter(b=>b.kind===m.kind),g.key)===m?"best":"",children:m.values[g.key]===null?"—":g.show(m.values[g.key])},g.key)),a("td",{children:m.rating===null?
"—":`${m.rating.toFixed(1)} ★`})]},m.key))})]})})]}):[h,u?a("p",{className:"cs-bm-note",role:"alert",children:u},"note"):a(De,{quiet:!0,children:"Reading the batches…"},"wait")]}o(cw,"CompareVie\
w");var dw=o((e,t)=>e.map((n,r)=>a(Ht,{featuredPaths:[],item:n,onOpenAsset:null,root:null},`${t}${r}`)),"said");function pw({items:e,running:t}){let n=Hn(e);return n.flatMap((r,s)=>{let i=no(r,null),l=t&&
s===n.length-1;return[...dw(i.intro,`i${r.key}`),i.entries.length||l?a(mi,{endedAt:i.end?.at??null,live:l,onOpenAsset:null,parts:i,root:null,startedAt:r.user?.at??i.end?.startedAt??null,status:i.end?.
status??null},`w${r.key}`):null,...dw(i.outro,`o${r.key}`)]})}o(pw,"SimpleChat");var RK=6,MK=600,TK=/("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/,ru=o(e=>e<10?`${e.toFixed(1)} s`:yo(e),"stepSeconds");function PK(e,t){return!t||!Object.keys(t).length?
null:e==="terminal"&&typeof t.command=="string"&&Object.keys(t).length===1?{text:`$ ${t.command}`,json:!1}:{text:JSON.stringify(t,null,2),json:!0}}o(PK,"sentCode");function _K(e){let t=vn(e);return t?
{text:JSON.stringify(t,null,2),json:!0}:{text:e,json:!1}}o(_K,"returnedCode");function IK(e){let t=e.split(TK);return t.map((n,r)=>{if(r%2===0)return n;let s=n.startsWith('"')?t[r+1]?.startsWith(":")?
"k":"s":"n";return a("span",{className:s,children:n},r)})}o(IK,"colored");function uw({code:{text:e,json:t},bad:n,more:r,held:s}){let[i,l]=B(!1),c=e.split(`
`,RK).join(`
`).slice(0,MK),d=!i&&c.length<e.length,p=d?`${c}…`:e,u=o(async()=>l(!r||await r()),"showAll");return[a("pre",{className:n?"cs-bm-code bad":"cs-bm-code",children:t?IK(p):p},"code"),d||s?a("button",{className:"\
cs-bm-all",onClick:u,type:"button",children:"Show all"},"all"):null]}o(uw,"Clamped");var mw=o(({label:e,children:t})=>f("div",{className:"cs-bm-io-pair",children:[a("span",{children:e}),t]}),"Pair"),fw=or(
({name:e,args:t,result:n,size:r,load:s,held:i,state:l,startedAt:c,took:d})=>{let[p,u]=B(null),h=p??{args:t,returned:n},m=PK(e,h.args),g=ce(()=>typeof h.returned=="string"&&h.returned?_K(h.returned):null,
[h.returned]),b=s&&!p?async()=>{let y=await s();return u(y),!!y}:null;return f("div",{className:"cs-bm-io","data-state":l,children:[f("div",{className:"cs-bm-io-meta",children:[a("code",{children:e}),
l==="running"?f("span",{children:["running ",a(Go,{since:c})]}):typeof d=="number"?a("span",{children:`took ${ru(d)}`}):null,g?a("span",{children:`returned ${cc(r??n.length)} characters`}):null]}),a(mw,
{label:"Sent",children:m?a(uw,{code:m,held:i&&!p,more:b}):a("pre",{className:"cs-bm-code none",children:"no arguments"})}),g?a(mw,{label:"Returned",children:a(uw,{bad:l==="failed",code:g,more:b})}):null]})});var DK=[];function OK(e,t,n){let r=n?.cut[e.call],s=n?.seconds[e.call]??(e.startedAt<e.finishedAt?e.duration:null);return a(ao,{at:e.startedAt,since:t,children:f("div",{className:"cs-bm-step",children:[
a(ro,{assets:DK,named:!0,tool:e}),a(fw,{args:e.sent,held:!!r?.sent&&(r.members?.includes(e.member)??!0),load:r?()=>n.whole(e):null,name:e.name,result:e.returned,size:r?.returned,startedAt:e.startedAt,
state:e.state,took:s})]})},e.id)}o(OK,"stepView");function GK(e){return a(ao,{children:f("div",{className:"cs-bm-call",children:[a("b",{children:`Model call ${e.number}`}),typeof e.took=="number"?a("s\
pan",{children:`thought ${ru(e.took)}`}):null]})},`call${e.number}`)}o(GK,"callView");function FK(e,t,n,r){return e.kind==="tools"?e.tools.map(s=>OK(s,n,r)):e.kind==="call"?GK(e):e.kind==="thought"||e.
kind==="assistant"?a(ao,{at:e.at,since:n,children:a(yl,{item:e,onOpenAsset:null,root:null,thought:e.kind==="thought"})},`${e.kind}${t}`):[]}o(FK,"itemView");function hw({items:e,running:t,since:n,stored:r}){
return a("div",{className:`cs-b-wk${t?" live":""}`,"data-open":"true",children:a("div",{className:"cs-b-wk-body",children:e.flatMap((s,i)=>FK(s,i,n,r))})})}o(hw,"TechnicalChat");var LK=2e3,zK=200,jK=32e3,UK=/^(not_found|permission_denied|profile_mismatch|session not found)$/i;function $K(e){let{message:t,notLoaded:n}=he(e);return n||e?.code===4007||UK.test(t.trim())}o($K,"ref\
used");function WK(e,t,n){let[r,s]=B([]),[i,l]=B(!1),c=L(e.call),d=L({key:null,session:null,cursor:null,rows:[]});return c.current=e.call,D(()=>{if(!t)return;(d.current.key!==e.key||d.current.session!==
t)&&(d.current={key:e.key,session:t,cursor:null,rows:[]},s([]),l(!1));let p=d.current,u=!1,h=null,m=0,g=o(async()=>{let b=!1;try{for(;!b;){let y=await c.current("session.transcript",{session_id:t,order:"\
oldest",limit:zK,...p.cursor?{cursor:p.cursor}:{}});if(u)return;let x=y?.rows??[];p.rows=y?.reset?[...x]:[...p.rows,...x],p.cursor=y?.next_cursor??p.cursor,s(p.rows),m=0,b=!x.length||!y?.next_cursor}}catch(y){
if(u)return;if($K(y)){l(!0);return}m+=1}!u&&(n||!b)&&(h=setTimeout(g,Math.min(LK*2**m,jK)))},"pull");return g(),()=>{u=!0,clearTimeout(h)}},[e.key,t,n]),{rows:r,gone:i}}o(WK,"useChatRows");var gw=[["s\
imple","Simple"],["technical","Technical"]],qK=gw.map(([e])=>e);function bw({target:e,session:t,running:n,prompt:r,fallback:s,stored:i}){let{rows:l,gone:c}=WK(e,t,n),d=ce(()=>Un(l,n,null,!0),[l,n]),p=d.
find(b=>b.kind==="user")?.at,[u,h]=B("simple"),m=L(null),g=L(!0);return me(()=>{g.current&&m.current&&(m.current.scrollTop=m.current.scrollHeight)},[d,u]),c&&!l.length&&!i?s:f("section",{"aria-label":"\
Chat",className:"cs-bm-chat",children:[f("div",{className:"cs-bm-chat-head",children:[a("b",{children:"Chat"}),n?a("i",{className:"cs-b-spin"}):null,i?.partial&&u==="technical"?a("small",{className:"c\
s-bm-partial",children:"Partial"}):null,a("div",{"aria-label":"Detail",className:"cs-bm-effort",role:"radiogroup",children:gw.map(([b,y],x)=>a("button",{...ni(qK,u,x,h,!1),"aria-checked":b===u,onClick:o(
()=>h(b),"onClick"),role:"radio",type:"button",children:y},b))})]}),a("div",{className:"cs-bm-chat-body",onScroll:o(b=>{let y=b.currentTarget;g.current=y.scrollHeight-y.scrollTop-y.clientHeight<48},"o\
nScroll"),ref:m,children:f("section",{className:"cs-b-turn","data-live":n||void 0,children:[r?a("div",{className:"cs-b-user",children:a("span",{children:r})}):null,a("div",{className:"cs-b-her",children:u===
"simple"?a(pw,{items:d,running:n}):a(hw,{items:i?.items??d,running:n,since:p,stored:i},i?"stored":"rows")})]})})]})}o(bw,"LiveChat");async function HK(e,t){let n={messages:[],cut:{},seconds:{}};for(let r=0;Number.isInteger(r);){let s=await e(Gc,{...t,from:r}),i=s?.ok?s.transcript:null;if(!i)return null;n.partial=i.partial,n.messages.
push(...i.messages),Object.assign(n.seconds,i.seconds);for(let[l,c]of Object.entries(i.cut))n.cut[l]={...n.cut[l],...c};r=i.next}return n}o(HK,"readStored");function xw({target:e,store:t,batch:n,run:r}){
let s=L(e.call);s.current=e.call;let i=ce(()=>({store:t,batch:n,run:r.folder}),[t,n,r.folder]),c=ve({enabled:!!(r.result&&r.watch),queryKey:[W,"benchmarkTranscript",e.key,t,n,r.folder],queryFn:o(()=>HK(
s.current,i),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1}).data??null,d=ce(()=>c?Un(c.messages,!1,null,!0,!0):null,[c]),p=ye(async u=>{let h=await s.current(Gc,{...i,call:u.call}).catch(()=>null),
m=h?.ok?h.call:null;return m&&{args:tn(u.call.replace(/^-?\d+:/,""),m.name,m.sent).find(g=>g.id===u.gatewayId)?.args??u.sent,returned:m.returned??u.returned}},[i]);return c&&{items:d,partial:c.partial,
cut:c.cut,seconds:c.seconds,whole:p}}o(xw,"useStoredChat");function YK(e){if(typeof e!="number"||!Number.isFinite(e))return"";let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=`${String(Math.floor(t%3600/60)).padStart(n?2:1,"0")}:${String(t%60).padStart(
2,"0")}`;return n?`${n}:${r}`:r}o(YK,"clockAt");var QK=o(e=>at({name:e})[1],"words");function yw({target:e,store:t,batch:n,run:r}){let s=ve({enabled:!!r.result,queryKey:[W,"benchmarkTimeline",e.key,t,
n,r.folder],queryFn:o(()=>e.call(tm,{store:t,batch:n,run:r.folder}),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1});return s.data?.ok?s.data:null}o(yw,"useTimeline");function ww({data:e}){return e?.
steps.length?f("section",{className:"cs-bm-steps",children:[a("h3",{className:"cs-bm-label",children:"What happened"}),a("ol",{children:e.steps.map((t,n)=>f("li",{className:t.errors?"bad":"",children:[
a("time",{children:YK(t.at)}),a("span",{children:QK(t.tool)}),t.calls>1?a("small",{children:`×${bt(t.calls)}`}):null,t.errors?a("small",{className:"bad",children:t.errors===1?"1 mistake":`${bt(t.errors)}\
 mistakes`}):null]},n))}),e.more?a("p",{className:"cs-bm-note",children:`${bt(e.more)} more`}):null]}):null}o(ww,"Timeline");var VK=[["Input","input"],["Output","output"],["Reasoning","reasoning"],["Cache read","cache_read"],["Cache write","cache_write"]],vw=o(e=>Object.entries(e??{}).sort((t,n)=>n[1]-t[1]||t[0].localeCompare(
n[0])).map(([t,n])=>[t.replace(/^chromatic_/,""),bt(n)]),"byUse"),wo=o(({label:e,value:t,bad:n=!1})=>f("div",{className:n?"bad":"",children:[a("b",{children:t}),a("small",{children:e})]}),"Fact");function ou({
label:e,rows:t}){return f("table",{className:"cs-bm-list",children:[a("caption",{children:e}),a("tbody",{children:t.map(([n,r])=>f("tr",{children:[a("th",{scope:"row",title:n,children:n}),a("td",{children:r})]},
n))})]})}o(ou,"List");function JK({numbers:e,seconds:t}){return f("div",{className:"cs-bm-stats",children:[a(wo,{label:"Time",value:yo(t)}),a(wo,{label:e.cost?.status==="estimated"?"Cost, estimated":"\
Cost",value:Ti(e.cost?.usd)}),a(wo,{label:"Model calls",value:bt(e.calls)}),a(wo,{label:"Tool calls",value:bt(e.tool_calls)}),a(wo,{bad:e.tool_errors>0,label:"Mistakes",value:bt(e.tool_errors)}),a(wo,
{label:"Builds",value:bt(e.builds)}),e.kind?a(wo,{label:"Made with",value:yd[e.kind]}):null]})}o(JK,"Facts");function Aw({target:e,store:t,batch:n,run:r,label:s,catalog:i,marks:l,onBack:c,onPlay:d,refresh:p,
reread:u}){let h=Te(),m=Dt({call:e.call,store:t,reread:u}),g=yw({target:e,store:t,batch:n.id,run:r}),b=xw({target:e,store:t,batch:n.id,run:r}),y=r.result,x=r.state==="running",k=y??r.live,w=Jt(x),v=o(
async()=>{await m.ask($u,{batch:n.id,run:r.folder})&&(h.invalidateQueries({queryKey:[W,"games"]}),p())},"keep"),E=y?y.seconds:typeof r.started=="number"?Math.max(0,w/1e3-r.started):null,A=vw(k?.tools),
C=vw(g?.errors),M=a(ww,{data:g}),R=[r.game?.playable?a(Pi,{onClick:o(()=>d(r.folder),"onClick")},"play"):null,r.game?.playable?a(F,{disabled:m.busy||r.kept,onClick:v,size:"sm",variant:"outline",children:r.
kept?"In your games":"Keep"},"keep"):null,r.chat?a(F,{onClick:o(()=>An(r.chat),"onClick"),size:"sm",variant:"ghost",children:"Open the chat"},"chat"):null].filter(Boolean);return f("div",{className:"c\
s-bm-one",children:[a("div",{className:"cs-bm-top",children:a(F,{onClick:c,size:"sm",variant:"ghost",children:`‹ ${Rt(n)} · ${Rn(n)}`})}),f("div",{className:"cs-bm-hero",children:[a(ws,{batch:n.id,
label:s,run:r,store:t,target:e}),f("div",{className:"cs-bm-who",children:[a(vs,{catalog:i,label:s,marks:l,run:r}),f("div",{className:"cs-bm-standing",children:[x?a("i",{className:"cs-b-spin"}):null,a(
mc,{run:r}),y?a(gc,{batch:n.id,label:s,refresh:p,reread:u,run:r,store:t,target:e}):null]}),R.length?a("div",{className:"cs-bm-bar",children:R}):null,m.problem?a("p",{className:"cs-bm-note",role:"alert",
children:m.problem}):null]}),k?a(JK,{numbers:k,seconds:E}):null]}),y?.error?a("p",{className:"cs-bm-note",role:"alert",children:y.error}):null,f("div",{className:"cs-bm-under",children:[r.watch?a(bw,{
fallback:M,prompt:n.prompt?.text??null,running:x,session:r.watch,stored:b,target:e}):M,f("aside",{className:"cs-bm-side",children:[k?a(ou,{label:"Tokens",rows:VK.map(([K,S])=>[K,cc(k.tokens?.[S])])}):
null,A.length?a(ou,{label:"Tools",rows:A}):null,C.length?a(ou,{label:"Mistakes",rows:C}):null]})]})]})}o(Aw,"RunView");var XK=600,ZK=new Set(["STORE_CHANGED","FLAG_OFF"]),_i={prompt:{fields:["prompt","text"],kept:o((e,t)=>e.text===t.text,"kept")},models:{fields:["models"],kept:o((e,t)=>JSON.stringify(e.models)===JSON.
stringify(t.models),"kept")},effort:{fields:["effort"],kept:o((e,t)=>e.effort===t.effort,"kept")}},kw=o(e=>Object.keys(_i).find(t=>_i[t].fields.includes(e)),"groupOf"),eC={prompt:null,text:"",models:[],
effort:"high"},su=new Map;function tC(e,t){let n=new Set,r=new Set,s={...eC,...t},i=null,l={...s,problem:i,taken:0,alone:0},c=null,d=o(()=>{},"reread"),p=!1,u=!1,h=!1,m=0,g=0,b=0,y=0,x=null,k=o(()=>{l=
{...s,problem:i,taken:g,alone:b},n.forEach(A=>A())},"show"),w=o(A=>{let C=JSON.stringify(s.models);for(let[M,{fields:R}]of Object.entries(_i))r.has(M)||(s={...s,...Object.fromEntries(R.filter(K=>K in A).
map(K=>[K,A[K]]))});g+=JSON.stringify(s.models)===C?0:1},"refresh");async function v(){if(u){h=!0;return}if(p||!c||!r.size)return;let A=[...r],C=Object.fromEntries(A.flatMap(K=>_i[K].fields.map(S=>[S,
s[S]]))),M=[];r.clear(),u=!0,h=!1;try{let K=await c(em,{store:e,...C});if(K?.ok){i=null,M=A.filter(_=>!_i[_].kept(K.setup,C));let S=g;w(Object.fromEntries(Object.entries(K.setup).filter(([_])=>!A.includes(
kw(_))))),b=g===S?b:Date.now()}else M=A,ZK.has(K?.code)?(p=!0,d()):i=K?.error||"The benchmark could not be saved.";k()}catch{M=A}finally{u=!1,y=Date.now()}let R=r.size>0||h;M.forEach(K=>r.add(K)),R&&v()}
o(v,"send");let E=o(()=>{clearTimeout(x),x=setTimeout(()=>{v()},XK)},"later");return{get:o(()=>l,"get"),listen:o(A=>(n.add(A),()=>n.delete(A)),"listen"),change:o(A=>{m+="prompt"in A?1:0,Object.keys(A).
forEach(C=>r.add(kw(C))),s={...s,...A},k(),E()},"change"),choices:o(()=>m,"choices"),flush:o(()=>{clearTimeout(x),v()},"flush"),reach:o((A,C)=>{c=A,d=C},"reach"),answered:o((A,C)=>{p=!1,!u&&C>y&&(w(A),
k()),r.size&&E()},"answered")}}o(tC,"makeDraft");function Sw(e,t){let n=JSON.stringify([e,t.store]);return su.has(n)||su.set(n,tC(t.store,t.setup)),su.get(n)}o(Sw,"draftFor");function Ii({on:e,disabled:t,onClick:n,children:r}){return f("button",{"aria-checked":e,disabled:t,onClick:n,role:"menuitemradio",type:"button",children:[a("span",{className:"cs-bm-tick",children:e?a(
z,{name:"check",size:13}):null},"tick"),r]})}o(Ii,"MenuChoice");var iu="[role^=menuitem]";function xc(){let[e,t]=B(!1),n=L(null),r=L(0),s=o(()=>{t(!1),n.current?.querySelector("button")?.focus()},"close");return D(()=>{if(!e)return;let l=n.current,c=o(u=>{l.contains(
u.target)||t(!1)},"away"),d=o(u=>{u.relatedTarget&&!l.contains(u.relatedTarget)&&t(!1)},"left"),p=o(u=>{u.key==="Escape"&&(u.stopPropagation(),s())},"escape");return(l.querySelector("[aria-checked=tru\
e]")??l.querySelector(iu))?.focus(),window.addEventListener("pointerdown",c,!0),window.addEventListener("keydown",p,!0),l.addEventListener("focusout",d),()=>{r.current+=1,window.removeEventListener("p\
ointerdown",c,!0),window.removeEventListener("keydown",p,!0),l.removeEventListener("focusout",d)}},[e]),{open:e,root:n,toggle:o(()=>t(!e),"toggle"),close:s,opening:o(()=>{let l=r.current;return()=>r.current===
l},"opening")}}o(xc,"usePop");var yc=o(e=>e.target.matches(iu)?wr(e,e.currentTarget,iu):null,"menuKeys");function Ew({effort:e,onChange:t}){let n=xc(),r=Wn.find(([i])=>i===e)?.[1]??e,s=o(i=>{n.close(),t(i)},"choose");return f("span",{className:"cs-bm-pop",ref:n.root,children:[f("button",{"aria-expanded":n.
open,"aria-haspopup":"menu","aria-label":`Effort: ${r}`,className:"cs-bm-pill",onClick:n.toggle,type:"button",children:[a("span",{children:e==="none"?"Effort off":`${r} effort`}),a(z,{name:"chevron-do\
wn",size:12})]}),n.open?a("div",{className:"cs-bm-menu up",onKeyDown:yc,role:"menu",children:Wn.map(([i,l])=>a(Ii,{on:i===e,onClick:o(()=>s(i),"onClick"),children:l},i))}):null]})}o(Ew,"EffortMenu");function Kw({ctx:e,catalog:t,models:n,full:r,settingsHere:s,onToggle:i}){let[l,c]=Ha(e),d=L(null),{providers:p}=t,u=ce(()=>br(p),[p]),h=ce(()=>new Set(n.map(g=>yr(g.provider,g.model))),[n]),m=Ya(p,l);
return a("div",{"aria-label":"Add models",className:"cs-bm-panel",role:"group",children:a(Qa,{browse:m,failed:t.failed,full:r,known:t.known,many:!0,marks:u,onChoose:o(g=>i({provider:g.provider,model:g.
model}),"onChoose"),onConnect:s?ti(()=>{}):null,onStar:c,picked:o(g=>h.has(yr(g.provider,g.model)),"picked"),providers:p,search:d,stars:l,starredEmpty:"No starred models."})})}o(Kw,"ModelPanel");var nC=80;function wc({what:e,items:t,chosen:n,savable:r,changed:s,busy:i,problem:l,off:c=!1,onChoose:d,onSave:p,onDelete:u,onClosed:h}){let m=xc(),[g,b]=B(null),y=`${e[0].toUpperCase()}${e.slice(1)}`,
x=`Unsaved ${e}`,k=i||c;D(()=>{m.open||(b(null),h())},[m.open]);let w=o(async M=>{let R=m.opening(),K=await M;R()?K&&m.close():h()},"answered"),v=o((M,R)=>{w(p(M,R))},"save"),E=o(M=>{m.close(),d(M)},"\
choose"),A=o((M,R,K)=>f("button",{disabled:R,onClick:K,role:"menuitem",type:"button",children:[a("span",{className:"cs-bm-tick"},"tick"),M]},M),"action"),C=g===null?[n?A("Save changes",k||!r||!s,()=>v(
n.name,n.id)):null,A("Save as new",k||!r,()=>b("")),n?A("Delete",k,()=>{w(u())}):null]:f("div",{className:"cs-bm-naming",children:[a("input",{"aria-label":`${y} name`,autoFocus:!0,maxLength:nC,onChange:o(
M=>b(M.target.value),"onChange"),onKeyDown:o(M=>{M.key==="Enter"&&g.trim()&&!k&&v(g,null)},"onKeyDown"),placeholder:`${y} name`,value:g}),a(F,{disabled:k||!g.trim(),onClick:o(()=>v(g,null),"onClick"),
size:"sm",children:"Save"})]},"naming");return f("span",{className:"cs-bm-pop",ref:m.root,children:[f("button",{"aria-expanded":m.open,"aria-haspopup":"menu","aria-label":`Saved ${e}: ${n?.name??x}`,className:"\
cs-bm-name",disabled:c,onClick:m.toggle,type:"button",children:[a("span",{children:n?.name??x}),a(z,{name:"chevron-down",size:12})]}),m.open?f("div",{className:"cs-bm-menu",onKeyDown:yc,role:"menu",children:[
f("div",{className:"cs-bm-choices",children:[...t.map(M=>a(Ii,{disabled:k,on:M.id===n?.id,onClick:o(()=>E(M.id),"onClick"),children:M.name},M.id)),a(Ii,{disabled:k,on:!n,onClick:o(()=>E(null),"onClick"),
children:x},"none")]},"choices"),a("hr",{},"rule"),C,l?a("p",{className:"cs-bm-note",role:"alert",children:l},"problem"):null]}):null]})}o(wc,"SavedMenu");var Cw=24,rC=6,Bw=o(()=>a("span",{"aria-label":"Not available",className:"cs-bm-chip-mark",role:"img",title:"Not available",children:a(z,{name:"warning",size:12})}),"NotAvailable"),Nw=o((e,t)=>e.length===
t.length&&e.every((n,r)=>n.provider===t[r].provider&&n.model===t[r].model),"sameModels");function oC({pair:e,mark:t,provider:n,missing:r,onRemove:s}){let{name:i}=nt(e.model);return f("span",{className:`\
cs-bm-chip${r?" missing":""}`,title:`${e.model} · ${n?.name??e.provider}`,children:[r?a(Bw,{}):a(qt,{className:"cs-bm-chip-mark",letters:t,slug:e.provider}),a("span",{className:"cs-bm-chip-name",children:i}),
a("button",{"aria-label":`Remove ${i}`,onClick:s,title:"Remove",type:"button",children:a(z,{name:"close",size:11})})]})}o(oC,"ModelChip");function Rw({ctx:e,target:t,state:n,kept:r,draft:s,catalog:i,call:l,
reread:c,show:d}){let p=n.lineups??[],{models:u}=s,h=Dt({call:l,store:n.store,reread:c}),[m,g]=B(!1),b=L(null),[y,x]=B(null),k=n.lineups!==null&&n.asked>=s.alone,w=k?p.find(S=>y?S.id===y.id:Nw(S.models,
u))??null:null;D(()=>{x(null),n.asked<s.alone&&c()},[s.taken]);let v=ce(()=>br(i.providers),[i.providers]),E=o(S=>{let _=u.filter(T=>T.provider!==S.provider||T.model!==S.model);(_.length<u.length||u.length<
Cw)&&(x({id:w?.id??null}),r.change({models:_.length<u.length?_:[...u,S]}))},"toggle"),A=o(async(S,_)=>{let T=await h.ask(qu,{id:_,name:S,models:u});return T&&(d({lineups:T.lineups}),x({id:T.lineup})),
!!T},"save"),C=o(async()=>{let S=await h.ask(Wu,{id:w.id});return S&&(d({lineups:S.lineups}),x({id:null})),!!S},"remove"),M=o(S=>{let _=p.find(T=>T.id===S);x({id:_?.id??null}),_&&r.change({models:_.models})},
"choose"),R=o(S=>v.get(S.provider)??S.provider.slice(0,1).toUpperCase(),"mark"),K=o(S=>`${S.provider}:${S.model}`,"id");return[f("button",{"aria-haspopup":"dialog",className:"cs-bm-pill",onClick:o(()=>g(
!0),"onClick"),ref:b,type:"button",children:[u.length?a("span",{"aria-hidden":!0,className:"cs-bm-marks",children:u.slice(0,rC).map(S=>a("i",{children:a(qt,{className:"cs-bm-chip-mark",letters:R(S),slug:S.
provider})},K(S)))},"marks"):null,u.every(i.available)?null:a(Bw,{},"missing"),a("span",{children:u.length?`${u.length} ${u.length===1?"model":"models"}`:"Add models"},"count"),a(z,{name:"chevron-down",
size:12},"more")]},"pill"),a(xt,{open:m,onOpenChange:g,children:m?f(yt,{className:"cs-bm-sheet",onCloseAutoFocus:o(S=>{S.preventDefault(),b.current?.focus()},"onCloseAutoFocus"),showCloseButton:!1,children:[
a(ct,{children:a(dt,{children:"Models"})}),f("div",{className:"cs-bm-foot",children:[a(wc,{busy:h.busy,changed:w?!Nw(w.models,u):!0,chosen:w,items:p,off:!k,onChoose:M,onClosed:h.forget,onDelete:C,onSave:A,
problem:h.problem,savable:u.length>0,what:"lineup"}),a("span",{className:"cs-bm-grow"}),a(F,{onClick:o(()=>g(!1),"onClick"),size:"sm",variant:"outline",children:"Done"})]}),a("div",{"aria-label":"Line\
up",className:"cs-bm-chips",role:"group",children:u.map(S=>a(oC,{mark:R(S),missing:!i.available(S),onRemove:o(()=>E(S),"onRemove"),pair:S,provider:i.providers.find(_=>_.slug===S.provider)},K(S)))}),a(
Kw,{catalog:i,ctx:e,full:u.length>=Cw,models:u,onToggle:E,settingsHere:t.here})]}):null},"sheet")]}o(Rw,"ModelsBox");var sC=8e3;function Mw({state:e,kept:t,draft:n,call:r,reread:s,show:i}){let{prompts:l}=e,c=Dt({call:r,store:e.store,reread:s}),d=l.find(m=>m.id===n.prompt)??null,p=o(async(m,g)=>{let b=t.choices(),y=await c.
ask(Qu,{id:g,name:m,text:n.text});return y&&(i({prompts:y.prompts}),t.choices()===b&&t.change({prompt:y.prompt})),!!y},"save"),u=o(async()=>{let{id:m}=d,g=await c.ask(Yu,{id:m});return g&&(i({prompts:g.
prompts}),t.get().prompt===m&&t.change({prompt:null})),!!g},"remove"),h=o(m=>{let g=l.find(b=>b.id===m);t.change(g?{prompt:g.id,text:g.text}:{prompt:null})},"choose");return f("div",{className:"cs-bm-\
prompt",children:[a(wc,{busy:c.busy,changed:d?.text!==n.text,chosen:d,items:l,onChoose:h,onClosed:c.forget,onDelete:u,onSave:p,problem:c.problem,savable:!!n.text.trim(),what:"prompt"}),a("textarea",{"\
aria-label":"Prompt",maxLength:sC,onChange:o(m=>t.change({text:m.target.value}),"onChange"),placeholder:"Describe the game to make",value:n.text})]})}o(Mw,"PromptBox");function Tw({state:e,draft:t,change:n,runs:r}){let s=e.prompts.find(l=>l.id===t.prompt&&l.text===t.text),i=o(async()=>{let l={text:t.text,models:t.models,effort:t.effort},c=await n.ask(Qi,{request:r.requestFor(
JSON.stringify(l)),prompt:{name:s?.name??null,text:t.text},models:t.models,effort:t.effort});c?r.started(c.batch):r.refresh()},"run");return f(F,{disabled:n.busy||r.running||!r.ready||!t.text.trim()||
!t.models.length,onClick:i,children:[a(z,{name:"play",size:13}),"Run"]})}o(Tw,"RunBox");function Pw({ctx:e,target:t,state:n,reread:r,show:s,runs:i}){let l=Sw(t.key,n),c=te(l),d=bc(t),p=Dt({call:t.call,reread:r,store:n.store});return D(()=>l.reach(t.call,r)),D(()=>l.answered(n.setup,n.asked),
[l,n.setup,n.asked]),D(()=>()=>l.flush(),[l]),[f("div",{className:"cs-bm-box",children:[a(Mw,{call:t.call,draft:c,kept:l,reread:r,show:s,state:n},"prompt"),f("div",{className:"cs-bm-foot",children:[a(
Rw,{call:t.call,catalog:d,ctx:e,draft:c,kept:l,reread:r,show:s,state:n,target:t},"models"),a(Ew,{effort:c.effort,onChange:o(u=>l.change({effort:u}),"onChange")},"effort"),a("span",{className:"cs-bm-gr\
ow"},"grow"),a(Tw,{change:p,draft:c,runs:i,state:n},"run")]},"foot")]},"box"),c.problem?a("p",{className:"cs-bm-note",role:"alert",children:c.problem},"unsaved"):null,p.problem?a("p",{className:"cs-bm\
-note",role:"alert",children:p.problem},"refused"):null]}o(Pw,"Setup");function _w(){let e=Pe(),t=ut(),n=t?.route??null,r=n?.connectionId??e.connectionId;return{here:!!t&&!n,connection:r,key:JSON.stringify([r,!!t]),call:o(async(s,i={})=>{if(!t)throw new mn;if(Pe()!==e)throw new Error(
"The connection changed.");return n?I.requestProfile(n,s,i):I.request(s,i)},"call")}}o(_w,"benchmarkTarget");var Iw=2e3,vc="plugin.hermretro.benchmark";function Dw({target:e,store:t,open:n}){let r=ve({queryKey:[W,"benchmarkRuns",e.key,t],queryFn:o(()=>e.call(Zu,{store:t}),"queryFn"),refetchInterval:o(p=>p.state.
data?.batches?.some(u=>u.state==="running")?Iw:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),s=ve({enabled:!!n,queryKey:[W,"benchmarkRun",e.key,t,n],queryFn:o(()=>e.call(Ju,{store:t,batch:n}),
"queryFn"),refetchInterval:o(p=>p.state.data?.batch?.state==="running"?Iw:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),i=r.refetch,l=s.refetch,c=o(()=>{i(),n&&l()},"refresh");D(()=>typeof I.
onEvent=="function"?I.onEvent(vc,c):void 0,[i,l,n]);let d=s.data?.batch?.state;return D(()=>{d&&d!=="running"&&i()},[d,i]),{history:r,batch:s,refresh:c}}o(Dw,"useWatch");var iC=o(()=>jr().replaceAll("-","").slice(0,16),"requestId");function aC({shell:e,target:t,state:n,reread:r,show:s,head:i}){let[l,c]=B(void 0),[d,p]=B(null),[u,h]=B(null),[m,g]=B(!1),[b,y]=B({}),x=L(
null),[k]=B(()=>Date.now()),w=bc(t),v=ce(()=>br(w.providers),[w.providers]),{history:E,batch:A,refresh:C}=Dw({target:t,store:n.store,open:l?.batch??null}),M=E.data?.ok?E.data.batches:null,R=M?.find(V=>V.
state==="running")??null,K=!!M&&E.dataUpdatedAt>=k;D(()=>{l===void 0&&K&&c(R?{batch:R.id}:null)},[l,K,R]);let S=l&&A.data?.ok&&A.data.batch.id===l.batch?A.data.batch:null,_=S&&l.run?S.runs.find(V=>V.folder===
l.run):null,T={catalog:w,marks:v,store:n.store,target:t},N=o(V=>(x.current?.asked!==V&&(x.current={asked:V,request:iC()}),x.current.request),"requestFor"),P=o(V=>{x.current=null,C(),c({batch:V.id})},"\
started"),G=o(V=>{c(null),h(V)},"compare"),O=o(V=>{c(Q=>Q&&V.includes(Q.batch)?null:Q),p(Q=>Q&&V.includes(Q.batch)?null:Q),h(Q=>Q?.some(oe=>V.includes(oe))?null:Q)},"close"),q=o(V=>{C(),O(V)},"left");
D(()=>typeof I.onEvent=="function"?I.onEvent(vc,V=>V?.payload?.deleted&&O(V.payload.batches??[V.payload.batch])):void 0,[]),D(()=>{M&&!M.length&&g(!1)},[M]);let $=ce(()=>uc(S?.runs??[],w),[S,w]),J=m?"\
All batches":"Benchmark",H=d&&S?.id===d.batch?S.runs.find(V=>V.folder===d.run):null,ee=o(V=>{J0(()=>p(null)),p({batch:S.id,run:V})},"onPlay");if(H)return a(X0,{...T,back:_?$.get(_.folder):Rt(S),batch:S,
ctx:e.ctx,onBack:o(()=>p(null),"onBack"),run:H},`play ${H.folder}`);if(_)return a(Aw,{...T,batch:S,label:$.get(_.folder),onBack:o(()=>c({batch:S.id}),"onBack"),onPlay:ee,refresh:C,reread:r,run:_},"run");
if(S)return a(sw,{...T,again:{off:!!R,requestFor:N,started:P},arranged:b.batch===S.id?b:{},back:J,batch:S,ctx:e.ctx,labels:$,onArrange:o(V=>y(Q=>({...Q.batch===S.id?Q:{},...V,batch:S.id})),"onArrange"),
onBack:o(()=>c(null),"onBack"),onDeleted:q,onPlay:ee,onRun:o(V=>c({batch:S.id,run:V}),"onRun"),refresh:C,reread:r},"batch");if(u&&!l)return a(cw,{...T,ids:u,onBack:o(()=>h(null),"onBack")},"compare");
if(l){let V=A.data?.error||A.error?.message;return V?[a("div",{className:"cs-bm-top",children:a(F,{onClick:o(()=>c(null),"onClick"),size:"sm",variant:"ghost",children:`‹ ${J}`})},"top"),a("p",{className:"\
cs-bm-note",role:"alert",children:V},"note")]:[i,a(De,{quiet:!0,children:"Reading the batch…"},"wait")]}return m&&M?.length?a(Y0,{batches:M,onBack:o(()=>g(!1),"onBack"),onCompare:G,onDeleted:q,onOpen:o(
V=>c({batch:V}),"onOpen"),reread:r,store:n.store,target:t},"all"):f("div",{className:"cs-bm-setup",children:[a(Io,{id:"platformer"},"level"),i,a(Pw,{ctx:e.ctx,target:t,state:n,reread:r,show:s,runs:{ready:K,
running:!!R,requestFor:N,started:P,refresh:C}},"setup"),M?.length?a(V0,{batches:M,onAll:o(()=>g(!0),"onAll"),onOpen:o(V=>c({batch:V}),"onOpen"),store:n.store,target:t},"shelf"):null]})}o(aC,"Views");var au=o(
e=>a("div",{className:"cs-bm",children:e}),"page");function Ow({shell:e}){let t=Te(),n=_w(),r=[W,"benchmark",n.key],s=ve({queryKey:r,queryFn:o(async()=>{let c=Date.now();return{...await n.call(Fu),asked:c}},
"queryFn"),refetchOnWindowFocus:!1,retry:1}),i=a("h2",{className:"cs-word cs-title cs-bm-title",children:"Benchmark"},"head"),l=s.refetch;if(D(()=>typeof I.onEvent=="function"?I.onEvent(vc,c=>c?.payload?.
reset&&void l()):void 0,[l]),s.data?.ok){let c=s.data.store;return au(a(aC,{head:i,shell:e,target:n,state:s.data,reread:o(()=>{s.refetch()},"reread"),show:o(d=>t.setQueryData(r,p=>p?.ok&&p.store===c?{
...p,...d}:p),"show")},`${n.key} ${s.data.store}`))}return s.data||s.isError?au([i,a("p",{className:"cs-bm-note",role:"alert",children:s.data?.error||s.error?.message||"The benchmark could not be read\
."},"note")]):au([i,a(De,{quiet:!0,children:"Reading your prompts…"},"wait")])}o(Ow,"Benchmark");var Gw=`.cs-bm{--cs-bm-foot: 36px;--cs-bm-page: var(--cs-at-bg, var(--ui-bg-editor));--cs-bm-soft: color-mix(in srgb, var(--ui-text-primary) 6%, transparent);display:flex;flex:1;flex-direction:column;\
gap:28px;
min-height:calc(100svh - 130px);padding:26px clamp(16px,3.5cqi,64px) var(--cs-bm-foot)}.cs-bm-bar{align-items:center;display:flex;flex-wrap:wrap;gap:8px}.cs-bm-grow{flex:1}.cs-bm-note{color:var(--ui-t\
ext-secondary);
font-size:13px;margin:0}.cs-bm-label{color:var(--ui-text-tertiary);font:700 11px/1 ${Z};letter-spacing:.1em;margin:0;text-transform:uppercase}.cs-bm-effort{background:var(--ui-bg-quaternary);border-ra\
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
.cs-bm-panel{border:1px solid var(--ui-stroke-tertiary);border-radius:10px;display:flex;height:320px;min-height:0;overflow:hidden}.cs-bm-state{color:var(--ui-text-tertiary);font:700 11px/1 ${Z};letter\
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
font-weight:600}.cs-bm-tools thead td{border-top:0}.cs-bm-tools tbody th{font:12px ${Z}}.cs-bm-tools td{color:var(--ui-text-primary);font:12px ${Z};text-align:right}.cs-bm-play{display:flex;flex-direc\
tion:column;
gap:14px}.cs-bm-bar{align-items:center;display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}.cs-bm-stars{display:flex;flex-direction:column;gap:6px}.cs-bm-stars [role=radiogroup]{display:inline-flex;gap\
:1px}
.cs-bm-stars button{appearance:none;background:transparent;border:0;border-radius:4px;color:var(--ui-stroke-secondary);cursor:pointer;font-size:17px;line-height:1;padding:2px}.cs-bm-stars button.on{co\
lor:var(--ui-accent)}
.cs-bm-stars button:hover:not(:disabled){color:var(--ui-text-primary)}.cs-bm-stars button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:1px}.cs-bm-steps{display:flex;flex-direction:c\
olumn;
gap:10px;min-width:0}.cs-bm-steps ol{display:flex;flex-direction:column;list-style:none;margin:0;padding:0}.cs-bm-steps li{align-items:baseline;border-top:1px solid var(--ui-stroke-tertiary);color:var\
(--ui-text-primary);
display:flex;font-size:12.5px;gap:12px;padding:5px 0}.cs-bm-steps time{color:var(--ui-text-tertiary);flex:none;font:12px ${Z};min-width:52px;text-align:right}.cs-bm-steps small{color:var(--ui-text-ter\
tiary);
font:12px ${Z}}.cs-bm-steps small.bad{color:var(--ui-red)}`;var Fw=`.cs-bm-lead{display:flex;flex-direction:column;gap:12px}.cs-bm-lead .cs-bm-top{gap:10px}.cs-bm-named{align-items:center;display:flex;flex:1 1 0;gap:10px;min-width:min(100%,320px)}.cs-bm-named>\
*{flex:none}
.cs-bm-named .cs-title{flex:0 1 auto;margin:0 4px 0 2px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-actions{align-items:center;display:flex;flex-wrap:wrap;gap:10px;mar\
gin-left:auto}
.cs-bm-asked{align-items:center;border-block:1px solid var(--ui-stroke-tertiary);display:flex;gap:28px;justify-content:space-between;padding:12px 2px}.cs-bm-asked p{-webkit-box-orient:vertical;-webkit\
-line-clamp:3;
color:var(--ui-text-secondary);display:-webkit-box;font-size:13.5px;line-height:1.5;margin:0;max-width:68ch;overflow:hidden;white-space:pre-line}.cs-bm-asked dl{display:flex;flex:none;gap:28px;margin:\
0}
.cs-bm-asked dt{color:var(--ui-text-tertiary);font-size:11px}.cs-bm-asked dd{color:var(--ui-text-primary);font:600 14px/1.3 ${Z};margin:3px 0 0;white-space:nowrap}.cs-bm-wins{display:grid;gap:12px;
grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}.cs-bm-wins>div{align-content:center;background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;column-ga\
p:14px;
display:grid;grid-template-columns:44px minmax(0,1fr) auto;padding:12px 16px 12px 12px}.cs-bm-wins .cs-cart{grid-row:span 2}.cs-bm-wins small{color:var(--ui-text-tertiary);font-size:11.5px;grid-column\
:2}
.cs-bm-wins b{color:var(--ui-text-primary);font-size:14.5px;font-weight:700;grid-column:2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-wins span{align-self:center;color:var(--ui-te\
xt-primary);
font:600 20px/1 ${Z};grid-column:3;grid-row:1 / span 2;letter-spacing:-.02em}.cs-bm-board{background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;overflow-x:au\
to}
.cs-bm-row{align-items:center;border-top:1px solid var(--ui-stroke-tertiary);cursor:pointer;display:grid;gap:0 18px;grid-template-columns:18px 46px minmax(190px,1.7fr) repeat(5,minmax(70px,1fr)) 96px \
70px;
min-width:980px;padding:9px 16px}.cs-bm-row:hover{background:color-mix(in srgb,var(--ui-text-primary) 4%,transparent)}.cs-bm-row[data-state=not_run]{opacity:.45}.cs-bm-row.head{border-top:0;color:var(\
--ui-text-tertiary);
cursor:default;font-size:11.5px}.cs-bm-row.head:hover{background:none}.cs-bm-row.head button{align-items:center;appearance:none;background:none;border:0;color:inherit;cursor:pointer;display:inline-fle\
x;
font:inherit;gap:4px;justify-self:start;padding:0}.cs-bm-row.head button:hover,.cs-bm-row.head button.on{color:var(--ui-text-primary)}.cs-bm-row.head button.on{font-weight:600}.cs-bm-row.head button:f\
ocus-visible{
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-bm-rank{color:var(--ui-text-quaternary);font:700 18px/1 ${He};text-align:center}.cs-bm-who{align-items:center;column-gap:12px;display:grid;
grid-template-columns:auto minmax(0,1fr);min-width:0;row-gap:3px}.cs-bm-who .cs-bm-model{grid-column:1 / -1;margin:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-who .cs-bm-state{a\
lign-items:center;
display:inline-flex;font:600 11.5px/1.2 var(--dt-font-sans, inherit);gap:6px;grid-column:1;grid-row:2;letter-spacing:0;text-transform:none}.cs-bm-who .cs-bm-state::before{background:currentColor;borde\
r-radius:50%;
content:"";height:6px;width:6px}.cs-bm-who .cs-bm-by{display:block;grid-column:2;grid-row:2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-who .cs-bm-chip-mark{margin-right:6px;verti\
cal-align:-2px}
.cs-bm-measure{display:flex;flex-direction:column;gap:5px;min-width:0}.cs-bm-measure b{color:var(--ui-text-primary);font:600 13px/1 ${Z}}.cs-bm-measure i{background:color-mix(in srgb,var(--ui-text-pri\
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
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-bm-kinds td span{border-radius:5px;color:var(--ui-text-primary);display:block;font:12px ${Z};min-height:24px;padding:5px 9px}.cs-bm-kind-tool
code{color:var(--ui-text-tertiary);font:11.5px ${Z};padding-left:18px}.cs-bm-kind-tool td span{color:var(--ui-text-secondary);min-height:0;padding-block:2px}@container (max-width: 760px){.cs-bm-asked{\

align-items:stretch;flex-direction:column;gap:12px}.cs-bm-asked dl{flex-wrap:wrap;gap:12px 28px}}`;var Lw=`.cs-bm-one{display:flex;flex-direction:column;gap:16px;height:max(360px,calc(100svh - 152px))}.cs-bm-hero{align-items:center;display:grid;flex:none;gap:22px;grid-template-columns:78px minmax(1\
80px,1fr)
auto}.cs-bm-who{align-items:flex-start;display:flex;flex-direction:column;gap:5px;min-width:0}.cs-bm-who .cs-bm-model{font-size:19px;margin:0}.cs-bm-who .cs-bm-bar{margin-top:4px}.cs-bm-standing{align\
-items:center;
display:flex;flex-wrap:wrap;gap:4px 8px}.cs-bm-standing .cs-bm-state{font-family:inherit;font-size:12px;font-weight:600;letter-spacing:0;line-height:1.4;text-transform:none}.cs-bm-stats{display:flex;f\
lex-wrap:wrap;
row-gap:12px}.cs-bm-stats>div{border-left:1px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:5px;min-width:104px;padding:2px 20px}.cs-bm-stats b{color:var(--ui-text-primary);fo\
nt:600
24px/1 ${Z};letter-spacing:-.02em}.cs-bm-stats small{color:var(--ui-text-tertiary);font-size:11.5px}.cs-bm-stats .bad b{color:var(--ui-red)}.cs-bm-under{display:grid;flex:1 0 160px;gap:26px;grid-templ\
ate-columns:minmax(0,1fr)
216px;min-height:0}.cs-bm-under>.cs-bm-steps{min-height:0;overflow-y:auto}.cs-bm-side{display:flex;flex-direction:column;gap:22px;grid-column:2;min-height:0;overflow-y:auto}.cs-bm-list{border-collapse\
:collapse;
font-size:12px;width:100%}.cs-bm-list caption{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;padding-bottom:6px;text-align:left}.cs-bm-list th{color:var(--ui-text-secondary);font-weigh\
t:400;
max-width:0;overflow:hidden;padding:3px 12px 3px 0;text-align:left;text-overflow:ellipsis;white-space:nowrap;width:100%}.cs-bm-list td{color:var(--ui-text-primary);font:12px ${Z};padding:3px 0;text-al\
ign:right;
white-space:nowrap}.cs-bm-chat{background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;display:flex;flex-direction:column;min-height:0;min-width:0;overflow:hid\
den}
.cs-bm-chat-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;flex:none;gap:10px;padding:8px 10px 8px 16px}.cs-bm-chat-head b{font-size:12.5px;font-weight:600}.cs-\
bm-chat-head
.cs-bm-effort{margin-left:auto}.cs-bm-partial{color:var(--ui-text-tertiary);font-size:11.5px}.cs-bm-chat-body{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:18px 20px 20px}.cs\
-bm-chat-body>
.cs-b-turn{margin:0 auto;max-width:54rem}.cs-bm-step{display:flex;flex-direction:column;min-width:0}.cs-bm-call{align-items:baseline;color:var(--ui-text-quaternary);display:flex;font:10.5px ${Z};gap:1\
4px;
padding:10px 0 3px}.cs-bm-call b{color:var(--ui-text-secondary);font-weight:600}.cs-bm-io{background:color-mix(in srgb,var(--ui-text-primary) 4%,transparent);border-radius:6px;display:flex;flex-direct\
ion:column;
gap:6px;margin:1px 0 6px 22px;padding:8px 12px 9px}.cs-bm-io[data-state=failed]{background:color-mix(in srgb,var(--ui-red) 8%,transparent)}.cs-bm-io[data-state=running]{background:color-mix(in srgb,va\
r(--ui-accent)
9%,transparent)}.cs-bm-io-meta{align-items:baseline;color:var(--ui-text-quaternary);display:flex;flex-wrap:wrap;font:10.5px ${Z};gap:2px 14px}.cs-bm-io-meta code{color:var(--ui-text-secondary);font:in\
herit}
.cs-bm-io-pair{display:grid;gap:0 12px;grid-template-columns:58px minmax(0,1fr)}.cs-bm-io-pair>span{color:var(--ui-text-quaternary);font-size:11px;line-height:18.4px}.cs-bm-code{color:var(--ui-text-se\
condary);
font:11.5px/1.6 ${Z};margin:0;overflow-wrap:anywhere;white-space:pre-wrap;-webkit-user-select:text;user-select:text}.cs-bm-code .k{color:var(--ui-text-primary)}.cs-bm-code .s{color:color-mix(in srgb,v\
ar(--ui-green)
72%,var(--ui-text-primary))}.cs-bm-code .n{color:var(--ui-accent)}.cs-bm-code.bad,.cs-bm-code.bad .s{color:color-mix(in srgb,var(--ui-red) 80%,var(--ui-text-primary))}.cs-bm-code.none{color:var(--ui-t\
ext-quaternary)}
.cs-bm-all{appearance:none;background:none;border:0;color:var(--ui-accent);cursor:pointer;font:inherit;font-size:11px;grid-column:2;justify-self:start;padding:2px 0 0}@container (max-width: 1000px){.c\
s-bm-hero{
grid-template-columns:78px minmax(0,1fr)}.cs-bm-stats{grid-column:1 / -1}.cs-bm-stats>div:first-child{border-left:0;padding-left:0}.cs-bm-under{gap:18px;grid-template-columns:minmax(0,1fr) 168px}}@con\
tainer (max-width:
640px){.cs-bm-under{flex-basis:288px;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(160px,1fr) auto}.cs-bm-side{flex-direction:row;flex-wrap:wrap;gap:16px 40px;grid-column:1;max-height:\
112px}
.cs-bm-side>*{flex:1 1 200px;width:auto}}`;var lC="96px",cC="-webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: color-mix(in srgb, var(--cs-bm-page) 62%, transparent);",dC="background: linea\
r-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-elevated);",zw=`.cs-bm-setup{align-items:center;display:flex;flex:1;flex-direction:column;gap:28px}.cs-bm-setup>*{max-width:780p\
x;width:100%}.cs-bm-title{margin-top:18px;text-align:center;text-shadow:0 2px 0 color-mix(in
srgb,var(--cs-bm-page) 70%,black),0 0 18px var(--cs-bm-page),0 0 6px var(--cs-bm-page)}.cs-bm-box{${cC}border-radius:20px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direct\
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
height:26px;justify-content:center;width:26px}.cs-bm-marks i+i{margin-left:-7px}.cs-bm-marks .cs-bm-chip-mark{height:15px;min-width:15px}.cs-bm-menu{${dC}border:1px solid var(--ui-stroke-secondary);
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
.cs-bm-shelf{--cs-bm-cap: 40px;align-items:flex-end;display:flex;gap:40px;margin-bottom:calc(var(--cs-at-ground, ${lC}) - var(--cs-bm-cap) - var(--cs-bm-foot));margin-top:auto;max-width:100%;padding-t\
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
55%,transparent);border:2px dashed var(--ui-text-quaternary, var(--ui-text-tertiary));border-radius:6px;box-sizing:border-box;color:var(--ui-text-secondary);display:grid;font:700 18px ${Z};justify-con\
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
.cs-bm-listed .cs-bm-strip{display:flex;flex-wrap:wrap;gap:5px;justify-content:flex-end}.cs-bm-listed .cs-cart{width:30px}.cs-bm-listed .cs-bm-state{font-weight:600;text-align:right}`;var jw={id:"benchmark",label:"Benchmark",Page:Ow,pad:"flush",css:[Gw,zw,Fw,Lw],flag:"benchmark"};var lu=[Zx,Dy,L0,jw];var Uw=Object.freeze({benchmark:{hides:"the Benchmark page",setting:!0},custom_games:{hides:"nothing: when on, a new game is written in C",setting:!0}}),$w=o(e=>new Set(Array.isArray(e?.flags)?e.flags:
[]),"flagsOn");var pC=new Set(["id","label","Page","tabs","Badge","pad","BelowPlayer","OverPlayer","css","events","listens","slots","contributes","register","flag"]),uC=new Set(["id","label","Page","css","events","l\
istens","slots","contributes","flag"]),Ww=/^[a-z][a-z0-9-]*$/,mC=/^[a-z][a-z0-9-]*\.[a-zA-Z][a-zA-Z0-9]*$/,As=o(e=>typeof e=="function","isFunction");function fC(e,t=Uw){let n=[],r=new Set,s={events:new Set,
slots:new Set},i=[];e.forEach((l,c)=>{let d=`page/pages/${l?.id??`<#${c}>`}/index.js`;if(!l||typeof l!="object"){n.push(`page/pages/index.js lists something that is not a page descriptor at position ${c+
1}`);return}(!Ww.test(l.id??"")||r.has(l.id))&&n.push(`${d}: id must be a unique lowercase name, got ${JSON.stringify(l.id)}`);let p=Array.isArray(l.tabs)?l.tabs:[],u=l.flag!=null||!As(l.Page)&&p.length>
0&&p.every(m=>m?.flag!=null);c===0&&u&&n.push(`${d}: the first page cannot be hidden (no flag, and its own Page or a tab without a flag): a hidden page falls back to it`),r.add(l.id),i.push(...qw(l,d,
pC,n,t,u).map(m=>({...m,owner:l.id}))),!As(l.Page)&&!p.length&&n.push(`${d}: give the page a Page component, or tabs`);let h=new Set;for(let m of p){let g=`${d} (tab ${m?.id})`;(!Ww.test(m?.id??"")||h.
has(m.id))&&n.push(`${g}: tab id must be a unique lowercase name within the page`),As(m?.Page)||n.push(`${g}: a tab needs a Page component`),h.add(m?.id),i.push(...qw(m??{},g,uC,n,t,u||m?.flag!=null).
map(b=>({...b,owner:l.id})))}});for(let{kind:l,name:c,where:d,owner:p}of i.filter(u=>u.kind==="events"||u.kind==="slots"))!mC.test(c)||!c.startsWith(`${p}.`)?n.push(`${d}: ${l} "${c}" must be named "${p}\
.<name>" (the owning page's id, a dot, a camelCase name)`):s[l].has(c)&&n.push(`${d}: ${l} "${c}" is declared twice; one page owns each name`),s[l].add(c);for(let{kind:l,name:c,where:d,value:p}of i)l===
"listens"&&!s.events.has(c)?n.push(`${d}: listens to "${c}", which no page declares in events`):l==="listens"&&!As(p)?n.push(`${d}: listens["${c}"] must be a function (payload, ctx) => ...`):l==="cont\
ributes"&&!s.slots.has(c)?n.push(`${d}: contributes to "${c}", which no page declares in slots`):l==="contributes"&&!(Array.isArray(p)&&p.length&&p.every(As))&&n.push(`${d}: contributes["${c}"] must b\
e a list of components`);return n}o(fC,"pageProblems");function qw(e,t,n,r,s,i){for(let c of Object.keys(e))n.has(c)||r.push(`${t}: unknown field "${c}" (known: ${[...n].join(", ")})`);(typeof e.label!=
"string"||!e.label)&&r.push(`${t}: label must be the text its nav segment or tab shows`);for(let c of["Badge","BelowPlayer","OverPlayer","register"])e[c]!=null&&!As(e[c])&&r.push(`${t}: ${c} must be a\
 function`);if(e.flag!=null&&(typeof e.flag!="string"||!Object.hasOwn(s,e.flag))&&r.push(`${t}: flag ${JSON.stringify(e.flag)} is not in app/flags.js (known: ${Object.keys(s).join(", ")||"none"})`),i)
for(let c of["listens","contributes","register"].filter(d=>e[d]!=null))r.push(`${t}: a page or tab flags can hide cannot have ${c}: it would run for users who cannot see it. FIX: add it when the flag \
ships`);e.css!=null&&!(Array.isArray(e.css)&&e.css.every(c=>typeof c=="string"))&&r.push(`${t}: css must be a list of stylesheet strings`);let l=[];for(let c of["events","slots","listens","contributes"])
for(let[d,p]of Object.entries(e[c]??{}))(c==="events"||c==="slots")&&(typeof p!="string"||!p)&&r.push(`${t}: ${c}["${d}"] needs a one-line description (what it is, the payload or props)`),l.push({kind:c,
name:d,value:p,where:t});return l}o(qw,"describe");function hC(e,{events:t,slots:n}){let r=fC(e);if(r.length)throw new Error(`the page registry has problems:
  ${r.join(`
  `)}
FIX: see .agents/skills/hermretro-dev-page/references/adding.md#adding-to-the-page`);let s=e.flatMap(i=>[{owner:i.id,item:i},...(i.tabs??[]).map(l=>({owner:i.id,item:l}))]);for(let{owner:i,item:l}of s)
Object.entries(l.events??{}).forEach(([c,d])=>t.declare(c,i,d)),Object.entries(l.slots??{}).forEach(([c,d])=>n.declare(c,i,d));for(let{owner:i,item:l}of s)Object.entries(l.contributes??{}).forEach(([c,
d])=>d.forEach(p=>n.fill(c,p,i)));return{pages:e,listeners:s.flatMap(({owner:i,item:l})=>Object.entries(l.listens??{}).map(([c,d])=>({name:c,fn:d,owner:i}))),registers:e.filter(i=>i.register).map(i=>i.
register)}}o(hC,"wirePages");var cu=hC(lu,{events:Bs,slots:id});M0(lu);var Hw=cu.pages,Yw=o(e=>Hw.find(t=>t.id===e)??null,"pageById");function Qw(e,t=Hw){let n=o(r=>r.flag==null||e.has(r.flag),"shown");
return t.filter(n).flatMap(r=>{let s=r.tabs?.filter(n);return!s||s.length===r.tabs.length?[r]:s.length||r.Page?[{...r,tabs:s}]:[]})}o(Qw,"visiblePages");var gC=un();function Vw(e){let t=gC(e);for(let n of cu.
registers)n(e);for(let{name:n,fn:r}of cu.listeners)t.add(Bs.on(n,s=>{t.active()&&r(s,e)}))}o(Vw,"startPages");var Ac=`.cs-rst-page{display:flex;flex-direction:column;gap:8px}.cs-rst-head{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;letter-spacing:.06em;margin:8px 0 0;text-transform:uppercase\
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
.cs-rst-cols{grid-template-columns:1fr}.cs-rst-part>:last-child{width:120px}}`;var vo=[{id:"games",label:"Games"},{id:"benchmark",label:"Benchmark"},{id:"history",label:"Build history"},{id:"chats",label:"Studio chats"},{id:"profile",label:"Studio profile"},{id:"settings",label:"\
Plugin settings"},{id:"toolchain",label:"Toolchain & engine"},{id:"logs",label:"Logs & captures"}],bC=["games","benchmark"],kc=Object.fromEntries(vo.map(e=>[e.id,bC.includes(e.id)?"keep":"delete"])),mu=o(
e=>vo.filter(t=>t.id!=="benchmark"||e?.benchmark?.bytes>0),"offeredParts");function Oi(e){return e?.route?.connectionId||I.activeConnectionId?.()||"local"}o(Oi,"connectionOf");function fu(){try{return I.
state.profile?.get?.()??null}catch{return null}}o(fu,"appProfile");var Di="resetDone",pu=["history","logs","games","benchmark","chats","settings","toolchain"],xC=6e5,uu=o(e=>vo.find(t=>t.id===e)?.label??
e,"label");function Jw(e,t={},n=vo){let r={...e},s={};for(let{id:c}of vo)n.some(d=>d.id===c)||(r[c]="keep");for(let[c,d]of Object.entries(t))d&&(r[c]="keep",s[c]=d);let i=o((c,d,p)=>{r[c]==="delete"&&
!s[d]&&(r[d]="delete",s[d]=p)},"takes");i("profile","chats","Deleted with the studio profile"),i("profile","settings","Deleted with the studio profile"),i("profile","history","Deleted with the studio \
profile"),i("games","history","Deleted with Games");let l={};return r.games==="delete"&&r.logs!=="delete"&&!s.logs&&(l.logs="Game captures go with Games"),r.chats==="delete"&&r.history!=="delete"&&!s.
history&&(l.history="Numbered builds go with the chats"),{choices:r,forced:s,notes:l}}o(Jw,"settleChoices");function hu(e){let t=o(n=>e[n]==="delete"&&!(n==="chats"&&e.profile==="delete"),"deleted");return[
{id:"stop",label:"Stopping the studio"},...pu.filter(t).map(n=>({id:n,label:uu(n)})),...t("profile")?[{id:"profile",label:uu("profile")}]:[],{id:"update",label:"Updating hermretro"}]}o(hu,"resetSteps");
async function yC(e,t){if(typeof I.deleteProfile!="function")throw new Error("This Hermes cannot delete a profile from a plugin. Update Hermes, then try again.");await I.deleteProfile(e.route??Ee),Km(
t,e.route)}o(yC,"deleteStudioProfile");async function du(e,t,n={}){let r=await Qt(e,wm,{part:t,...n},xC);if(!r?.ok)throw Object.assign(new Error(r?.error||`${uu(t)} could not be deleted.`),{removed:Number(
r?.removed_bytes)||0,partly:!!r?.partly});return Number(r.removed_bytes)||0}o(du,"backendPart");function Xw(e){let t=ze(e,Di);return t&&typeof t=="object"?t:null}o(Xw,"pendingReset");function gu(e){Ke(
e,Di,null)}o(gu,"forgetReset");function wC(e,t){return!e.profile||e.profile===t.profile&&e.connectionId===Oi(t)}o(wC,"sameInstall");async function Zw({ctx:e,choices:t,here:n,ambient:r,target:s,studio:i,
install:l,version:c,parts:d,onStep:p=o(()=>{},"onStep")}){let u=Pe(),h=hu(t),m=new Set,g=o(()=>mu(d).filter(x=>!m.has(x.id)).map(x=>x.label),"kept"),b={deleted:0,kept:g(),failed:null,update:null,from:c,
here:n,ambient:r,install:l},y=t.profile==="delete";for(let[x,k]of h.entries()){p(x);try{if(k.id!=="update"&&!m.has("profile")){let w=await an(i);if(w.length)throw new Error(fs(w,"reset hermretro"))}if(k.
id==="stop")await du(s,"stop",{parts:h.map(w=>w.id).filter(w=>pu.includes(w))});else if(pu.includes(k.id))b.deleted+=await du(s,k.id);else if(k.id==="profile")await yC(i,u),m.add("profile").add("chats").
add("history").add("settings"),b.kept=g(),b.ambient===Ee&&(b.ambient="default"),l&&await du(l,"links");else if(l){let w=ze(e,sn);if(w&&!wC(w,l))throw new Error("Another hermretro update is unfinished.\
 Finish it on the hermretro page first.");let v=o(E=>Ke(e,sn,{at:Date.now(),error:E,connectionId:Oi(l),profile:l.profile}),"mark");Ke(e,Di,b),b.update=await El({install:l,resume:!!w,studio:y?null:i,busy:o(
()=>an(y?null:i),"busy"),confirmInstallIdle:o(async()=>null,"confirmInstallIdle"),installed:o(()=>v(null),"installed"),refused:o(()=>Ke(e,sn,null),"refused"),remember:o(E=>{Ke(e,sn,null),Ke(e,Nr,{...E,
from:c}),Ke(e,Di,{...b,update:{kind:"updated",restart:E.restart}})},"remember")}),b.update.kind==="partial"&&v(b.update.error??null)}}catch(w){b.failed={step:k.label,error:String(w?.message??w)},b.deleted+=
w?.removed??0,w?.partly&&(m.add(k.id),b.kept=g());break}k.id!=="stop"&&k.id!=="update"&&(m.add(k.id),b.kept=g())}return b.update&&Ke(e,Di,b),b}o(Zw,"runReset");var bu=[{id:"keep",label:"Keep"},{id:"delete",label:"Delete"}],tv="reset",Sc=o(e=>e.typed.trim().toLowerCase()===tv,"typedReset");function vC(e,t){let n=t[e]??{},r=n.bytes>0?Kt(n.bytes):null;return e===
"games"?[`${n.count??0} ${n.count===1?"game":"games"}`,r].filter(Boolean).join(" · "):e==="chats"?n.count==null?null:`${n.count} ${n.count===1?"chat":"chats"}`:e==="profile"?"Model, sign-in, SOUL":r}
o(vC,"detail");function AC({reset:e}){let{parts:t}=e.context;return a("ul",{className:"cs-rst-parts",children:e.offered.map(({id:n,label:r})=>f("li",{className:"cs-rst-part",children:[f("div",{className:"\
cs-rst-name",children:[a("b",{children:r}),a("span",{children:[vC(n,t),e.forced[n]??e.notes[n]].filter(Boolean).join(" · ")})]}),a("div",{"aria-label":r,role:"group",children:a(Mu,{"aria-label":r,disabled:!!e.
forced[n],onChange:o(s=>e.choose(n,s),"onChange"),options:bu,sizing:"equal",value:e.choices[n]})})]},n))})}o(AC,"Choose");function ev({title:e,kind:t,ids:n,parts:r,notes:s={}}){return f("div",{className:"\
cs-rst-col","data-kind":t,children:[a("h4",{children:e}),a("ul",{children:n.map(i=>f("li",{children:[a("span",{children:vo.find(l=>l.id===i).label}),a("span",{children:s[i]??(r[i]?.bytes>0?Kt(r[i].bytes):
"")})]},i))})]})}o(ev,"Column");function kC({reset:e}){let t=e.offered.map(r=>r.id),{parts:n}=e.context;return f("div",{className:"cs-rst-confirm",children:[f("div",{className:"cs-rst-cols",children:[
a(ev,{title:"Delete",kind:"delete",ids:t.filter(r=>e.choices[r]==="delete"),parts:n}),a(ev,{title:"Keep",kind:"keep",ids:t.filter(r=>e.choices[r]!=="delete"),parts:n,notes:e.notes})]}),f("label",{className:"\
cs-rst-type",children:[f("span",{children:["Type ",a("b",{children:tv})]}),a(Wi,{autoFocus:!0,onChange:o(r=>e.type(r.target.value),"onChange"),value:e.typed})]})]})}o(kC,"Confirm");function SC({reset:e}){
return f("div",{children:[a("div",{className:"cs-rst-bar",children:a("i",{style:{width:`${(e.step+1)/e.steps.length*100}%`}})}),a("ol",{className:"cs-rst-steps",children:e.steps.map((t,n)=>f("li",{"da\
ta-state":n<e.step?"done":n===e.step?"now":"todo",children:[n<e.step?a(z,{name:"check",size:13}):n===e.step?a(z,{name:"loading",size:13,spinning:!0}):a("i",{}),t.label]},t.id))})]})}o(SC,"Steps");function EC(e,t,n){
switch(e?.kind){case"updated":return e.restart?"Updated. Restart Hermes to finish.":n&&t&&n!==t?`${t} → ${n}`:"Updated";case"current":return t?`${t}, up to date`:"Up to date";case"review":return"The\
 update needs your review on the hermretro page";case"busy":return"Not updated: a game is being built";case void 0:case null:return t;default:return`Not updated: ${e.error??"the update did not finish"}`}}
o(EC,"versionLine");function KC({reset:e}){let{summary:t}=e,n=[...t.failed?[["Stopped at",`${t.failed.step}: ${t.failed.error}`]]:[],["Deleted",Kt(t.deleted)],["Kept",t.kept.join(", ")||"Nothing"],["V\
ersion",EC(t.update,t.from,e.version)]].filter(([,r])=>r);return a("dl",{className:"cs-rst-done",children:n.map(([r,s])=>f("div",{"data-error":r==="Stopped at"?"":void 0,children:[a("dt",{children:r}),
a("dd",{children:s})]},r))})}o(KC,"Done");function CC(e){switch(e.phase){case"loading":return f("p",{className:"cs-rst-note",children:[a(z,{name:"loading",size:13,spinning:!0}),"Reading what hermretro\
 keeps…"]});case"failed":return a("p",{className:"cs-rst-note","data-error":"",children:e.error});case"choose":return a(AC,{reset:e});case"confirm":return a(kC,{reset:e});case"running":return a(SC,{
reset:e});default:return a(KC,{reset:e})}}o(CC,"body");function NC(e){let t=a(F,{onClick:e.close,size:"sm",variant:"ghost",children:e.phase==="done"||e.phase==="failed"?"Close":"Cancel"},"cancel");switch(e.
phase){case"choose":return[a(F,{className:"cs-rst-left",onClick:e.deleteAll,size:"sm",variant:"outline",children:"Delete everything"},"all"),t,a(F,{onClick:e.confirm,size:"sm",variant:"destructive",children:"\
Continue"},"go")];case"confirm":return[a(F,{className:"cs-rst-left",onClick:e.back,size:"sm",variant:"outline",children:"Back"},"back"),t,a(F,{disabled:!Sc(e),onClick:e.run,size:"sm",variant:"destruct\
ive",children:"Reset"},"go")];case"running":return[];case"done":return[t,a(F,{disabled:!e.canRestart||e.restarting,onClick:e.restart,size:"sm",variant:"default",children:e.restarting?"Restarting…":"\
Reload & restart gateway"},"restart")];default:return[t]}}o(NC,"footer");var BC={running:"Resetting hermretro",done:"hermretro is reset"};function Ec({reset:e}){let t=e.phase==="running",n=e.phase==="\
done"&&e.summary?.failed;return a(xt,{open:e.phase!=="closed",onOpenChange:o(r=>{!r&&!t&&e.close()},"onOpenChange"),children:f(yt,{className:"cs-rst-dlg",showCloseButton:!t,children:[a(ct,{children:a(
dt,{children:n?"The reset stopped":BC[e.phase]??"Factory reset hermretro"})}),CC(e),a(Mt,{className:"cs-rst-foot",children:NC(e)})]})})}o(Ec,"ResetDialog");var RC="No studio profile",MC="Not made by hermretro";async function xu(e,t){let r=(typeof I.profileRoutes=="function"?await I.profileRoutes()??[]:[]).find(s=>$e(s)===e&&(s.connectionId||"local")===t);
return r?{route:r,profile:e}:null}o(xu,"profileOn");async function nv(e,t,n=[]){let s=(typeof I.profileRoutes=="function"?await I.profileRoutes()??[]:[]).filter(l=>(l.connectionId||"local")===e).map($e),
i=[...new Set([Ee,t,...s].filter(l=>l&&!n.includes(l)))];for(let l of i){let c=await xu(l,e);if(c)try{let d=await Qt(c,St,{sync:!1},6e4);if(d?.ok)return{status:d,answered:c}}catch{}}return null}o(nv,"\
statusOn");async function rv(e){let t;try{t=await Qt(e,Lc,{},12e4)}catch(n){throw he(n).notLoaded?new Error(`Turn hermretro on in the ${e.profile} profile (or update it there), then try again.`):n}if(!t?.
ok)throw new Error(t?.error||"What hermretro keeps could not be read.");return t}o(rv,"readPlan");async function TC(){let e=Oi({route:null}),t=fu(),n=await nv(e,t);if(!n)throw new Error("hermretro did\
 not answer on this Hermes.");let{status:r,answered:s}=n,i=r.profile?.studio??{},l=!!(r.profile?.is_studio||i.exists&&i.ours&&i.installed),c=l?s.profile===Ee?s:await xu(Ee,e):null;if(l&&!c)throw new Error(
"The hermretro profile cannot be reached right now.");let d=c??s,p=await rv(d),u=!l&&!!i.exists;if(c&&!p.parts.profile?.ours){let k=await nv(e,t,[Ee]);if(!k)throw new Error("hermretro answers only in \
a profile named hermretro that it did not make.");c=null,u=!0,{status:r,answered:s}=k,d=s,p=await rv(d)}let h=r.plugin?.installed_in??null,m=h?.linked?null:h?.profile??null,g=m?await xu(m,e):null;if(m&&
!g)throw new Error(`The ${m} profile, where hermretro is installed, cannot be reached right now.`);let b=g?await Qt(g,Lc,{},12e4).then(k=>!!k?.ok,()=>!1):!1,y=c?null:u?MC:RC,x=!!h?.linked||h?.profile===
Ee;return{here:e,ambient:t,target:d,studio:c,install:g,version:r.plugin?.version??null,parts:p.parts,locked:{chats:y,profile:y??(x?"hermretro is installed here":p.parts.profile?.holds?"Holds your game\
s":typeof I.deleteProfile!="function"?"Update Hermes to delete it":b?null:`Turn hermretro on in ${m??"its profile"}`),toolchain:p.parts.toolchain?.custom?"A folder you chose":null}}}o(TC,"readContext");
function Kc(e){let t=Te(),[n,r]=B(()=>{let k=Xw(e);return k?{phase:"done",summary:k}:{phase:"closed"}}),[s,i]=B(kc),[l,c]=B(!1),[d,p]=B(""),u=n.context??null,h=mu(u?.parts),m=Jw(s,u?.locked,h);D(()=>{
if(n.phase!=="loading")return;let k=!0;return TC().then(w=>k&&r({phase:"choose",context:w}),w=>k&&r({phase:"failed",error:String(w?.message??w)})),()=>{k=!1}},[n.phase]);let g=n.phase==="done"&&n.summary?.
update?.kind==="updated";D(()=>{if(!g||n.version)return;let k=n.summary?.install;k&&Qt(k,St,{sync:!1},6e4).then(w=>w?.plugin?.version&&r(v=>({...v,version:w.plugin.version})),()=>{})},[g]);let b=o(async()=>{
let k=hu(m.choices);r(v=>({...v,phase:"running",steps:k,step:0})),Xt(!0);let w;try{w=await Zw({ctx:e,choices:m.choices,...u,onStep:o(v=>r(E=>({...E,step:v})),"onStep")})}finally{Xt(!1),m.choices.toolchain===
"delete"&&t.resetQueries({queryKey:Wr})}r(v=>({...v,phase:"done",summary:w}))},"run"),y=o(()=>{n.phase!=="running"&&(gu(e),i(kc),p(""),r({phase:"closed"}))},"close"),x=o(async()=>{c(!0);try{let k=n.summary?.
here??n.context?.here,w=n.summary?.ambient??n.context?.ambient;if(k&&Oi({route:null})!==k||w&&fu()!==w)throw new Error("Hermes is on another connection now.");await I.restartGateway()!==!1&&(gu(e),await Sl())}catch(k){
I.notify({kind:"error",message:`The gateway did not restart: ${String(k?.message??k)}`})}finally{c(!1)}},"restart");return{...n,offered:h,choices:m.choices,forced:m.forced,notes:m.notes,typed:d,type:p,
choose:o((k,w)=>{p(""),i(v=>({...v,[k]:w}))},"choose"),deleteAll:o(()=>{p(""),i(Object.fromEntries(Object.keys(kc).map(k=>[k,"delete"])))},"deleteAll"),open:o(()=>r({phase:"loading"}),"open"),confirm:o(
()=>r(k=>({...k,phase:"confirm"})),"confirm"),back:o(()=>{p(""),r(k=>({...k,phase:"choose"}))},"back"),close:y,run:o(()=>{b()},"run"),canRestart:typeof I.restartGateway=="function",restarting:l,restart:o(
()=>{x()},"restart")}}o(Kc,"useReset");function ov({ctx:e}){let t=Kc(e);return f("div",{className:"cs-rst-page",children:[a("style",{children:Ac}),a(Kp,{ctx:e}),a("h3",{className:"cs-rst-head",children:"Reset"}),a("div",{className:"cs-rst-\
card",children:a(Ku,{title:"Factory reset",action:a(F,{onClick:t.open,size:"sm",variant:"destructive",children:"Factory reset…"})})}),a(Ec,{reset:t})]})}o(ov,"SettingsPage");var sv=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASwAAAGQAQMAAAAuu884AAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAI4hJREFU","eNrNe2lcVHXb//ecOcMc9gFBcQkOiIqQQWZlmxwIC7USlXE36H7uzCSX+mR6mzJHU8N\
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
pn5","YWxWgn3QiDWZgeRirclEZJOA/wdlkpII1K/nGAAAAABJRU5ErkJggg=="].join("");var iv={hermes:sv};var lv="background",Cc=[{id:"platformer",label:"Nous Platformer"},{id:"blank",label:"Blank"}],av=xe(null);function PC(e){let t=ze(e,lv);return Cc.some(n=>n.id===t)?t:Cc[0].id}o(PC,"storedLook");function Nc(e){
let t=te(av)??PC(e),n=ye(r=>{e.storage.set(lv,r),av.set(r)},[]);return[t,n]}o(Nc,"useLook");var Bc=new Map(nc.map(e=>[e.id,e]));function _C(e){let t=e.ownerDocument,n=t.defaultView,r=e.parentElement;return{raf:o(s=>n.requestAnimationFrame(s),"raf"),caf:o(s=>n.cancelAnimationFrame(s),"caf"),setTimer:o(
(s,i)=>n.setTimeout(s,i),"setTimer"),clearTimer:o(s=>n.clearTimeout(s),"clearTimer"),afterPaint:o(s=>{let i=null,l=new n.ResizeObserver(()=>{l.disconnect(),i=n.setTimeout(s,0)});return l.observe(r),()=>{
l.disconnect(),i!==null&&n.clearTimeout(i)}},"afterPaint"),getStyle:o(s=>n.getComputedStyle(s),"getStyle"),isHidden:o(()=>t.hidden||e.hidden,"isHidden"),motion:n.matchMedia?.("(prefers-reduced-motion:\
 reduce)"),onVisibilityChange:o(s=>{let i=new n.MutationObserver(s);return i.observe(e,{attributes:!0,attributeFilter:["hidden"]}),t.addEventListener("visibilitychange",s),()=>{i.disconnect(),t.removeEventListener(
"visibilitychange",s)}},"onVisibilityChange"),onThemeChange:o(s=>{let i=new n.MutationObserver(s),l=n.matchMedia?.("(prefers-color-scheme: dark)"),c=o(p=>{p.propertyName==="background-color"&&p.target.
contains(r)&&s()},"settled"),d=["class","data-hermes-theme","data-hermes-mode"];i.observe(r,{attributes:!0,attributeFilter:d});for(let p=r.parentElement;p;p=p.parentElement)i.observe(p,{attributes:!0,
attributeFilter:[...d,"style"]});return t.addEventListener("transitionend",c),l?.addEventListener("change",s),()=>{i.disconnect(),t.removeEventListener("transitionend",c),l?.removeEventListener("chang\
e",s)}},"onThemeChange"),observeLayout:o((s,i)=>{let l=`[${s}]`,c=n.ResizeObserver&&new n.ResizeObserver(i),d=new Set,p=o(()=>{let m=new Set(r.querySelectorAll(l));for(let g of d)m.has(g)||(c?.unobserve(
g),d.delete(g));for(let g of m)d.has(g)||(c?.observe(g),d.add(g))},"collect"),u=o(m=>m.matches?.(l)||m.querySelector?.(l),"hasMarker"),h=new n.MutationObserver(m=>{m.some(g=>g.type==="attributes"||[...g.
addedNodes,...g.removedNodes].some(u))&&(p(),i())});return c?.observe(r),p(),h.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[s]}),()=>{h.disconnect(),c?.disconnect()}},"observeLayo\
ut")}}o(_C,"browserEnv");function cv({background:e,shown:t}){let n=L(null);return me(()=>{let r=n.current;return e.start({host:r.parentElement,layer:r,env:_C(r)})},[]),a("div",{"aria-hidden":!0,className:"\
cs-bg","data-bg":e.id,hidden:!t,ref:n})}o(cv,"BackgroundSlot");var IC=1230;function dv({id:e}){let t=L(null),[n,r]=B(0);return me(()=>{let s=t.current,i=s.ownerDocument.defaultView.ResizeObserver,l=o(
()=>r(s.clientWidth/IC),"measure"),c=typeof i=="function"?new i(l):null;return l(),c?.observe(s),()=>c?.disconnect()},[]),a("div",{className:"cs-bg-frame",ref:t,children:a("div",{className:"cs-bg-prev\
iew",style:{transform:`scale(${n})`},children:a(cv,{background:Bc.get(e),shown:!0})})})}o(dv,"BackgroundPreview");function pv({ctx:e}){let[t]=Nc(e),[n,r]=B(ld),s=t==="blank"?null:n,[i,l]=B([]);me(()=>{
let d=o(()=>r(ld()),"update");return d(),cf(d)},[]),s&&!Bc.has(s)&&console.warn(`[hermretro] no background "${s}" (page/backgrounds/index.js lists them)`);let c=s&&Bc.has(s)&&!i.includes(s)?[...i,s]:i;
return me(()=>{c!==i&&l(c)}),c.map(d=>a(cv,{background:Bc.get(d),shown:d===s},d))}o(pv,"BackgroundLayer");function uv({open:e,onToggle:t}){return f("button",{"aria-label":"Settings","aria-pressed":e,className:"cs-opt-gear",onClick:t,type:"button",children:[a(z,{name:"settings-gear",size:14}),a("span",{className:"\
cs-opt-gear-label",children:"Settings"})]})}o(uv,"SettingsButton");var mv={idle:["accent","Update ready"],updating:["accent","Updating"],review:["warn","Needs a look"],failed:["bad","Update failed"],restart:["warn","Restart to finish"],partial:["bad","Finish update"],
done:["good","Updated"]};function fv({update:e}){if(!e.visible)return null;let{open:t,phase:n,setOpen:r}=e,[s,i]=mv[n]??mv.idle;return a("span",{className:"cs-upd",children:f("button",{"aria-expanded":t,
"aria-haspopup":"dialog","aria-label":`hermretro: ${i}`,className:`cs-chip cs-upd-chip ${s}`,"data-phase":n,onClick:o(()=>r(!0),"onClick"),title:i,type:"button",children:[n==="updating"?a(z,{name:"loa\
ding",size:11,spinning:!0}):a("i",{}),a("span",{className:"cs-lbl",children:i})]})})}o(fv,"UpdateChip");function hv({pages:e,nav:t,onGo:n,onRefresh:r,options:s,viaProfile:i=null,update:l=null}){let c=s.open?null:t.page,d=L(null);return D(()=>{let p=d.current?.querySelector("[aria-current]")?.getBoundingClientRect(),
u=d.current?.getBoundingClientRect();p&&p.left<u.left?d.current.scrollLeft-=u.left-p.left:p&&p.right>u.right&&(d.current.scrollLeft+=p.right-u.right)},[c]),f("header",{className:"cs-top",children:[f("\
div",{className:"cs-top-start",children:[f("button",{"aria-label":"hermretro: Build",className:"cs-brand",onClick:o(()=>n("build"),"onClick"),type:"button",children:["herm",a("span",{children:"retro"})]}),
i?a(wt,{label:`Showing the "${i}" profile, where hermretro is switched on.`,children:f("span",{"aria-label":`Showing the "${i}" profile, where hermretro is switched on.`,className:"cs-top-profile",children:[
a(z,{name:"account",size:12}),i]})}):null]}),a("nav",{"aria-label":"Studio pages",className:"cs-seg",ref:d,children:e.map(({id:p,label:u,Badge:h})=>f("button",{"aria-current":c===p?"page":void 0,onClick:o(
()=>n(p),"onClick"),type:"button",children:[u,h?a(h,{nav:t}):null]},p))}),f("div",{className:"cs-top-end",children:[a("button",{type:"button",className:"cs-refresh",title:"Check studio connection",onClick:r,
children:f("span",{children:[a(z,{name:"refresh",size:14}),a("span",{className:"cs-sr",children:"Check studio connection"})]})}),l?a(fv,{update:l}):null,a(uv,{onToggle:s.toggle,open:s.open})]})]})}o(hv,
"StudioNav");function gv({backend:e,status:t,gateway:n,onRefresh:r,refreshing:s}){let i=a("div",{className:"cs-actions",children:f(F,{disabled:s,onClick:r,size:"sm",variant:"default",children:[a(z,{name:"refresh",
size:14,spinning:s}),"Refresh"]})}),l="Checking hermretro…",c=a(De,{children:"Asking the plugin for its status."});if(e==="offline")l="Waiting for Hermes",c=a(De,{children:`The connection to Hermes \
is ${n||"idle"}. This page continues by itself.`});else if(e==="error")l="hermretro reported a problem",c=f("div",{className:"cs-content",children:[a("pre",{className:"cs-error",children:t.data?.error||
"Unknown error"}),i]});else if(e==="failed")l="Could not read hermretro's status",c=f("div",{className:"cs-content",children:[a(gt,{children:"The plugin is on, but its status request failed. Press Ref\
resh; if this stays, report the message below."}),a("pre",{className:"cs-error",children:he(t.error).message||"Unknown error"}),i]});else if(e==="unavailable"){let{message:d,notLoaded:p}=he(t.error);l=
"hermretro is not switched on in any profile",c=f("div",{className:"cs-content",children:[a(gt,{children:"This page is visible, but the part of the plugin that does the work is off. Switch hermretro o\
n in Hermes Market → Plugins for the profile you want to use it in. This page continues by itself once it is on."}),a("div",{className:"cs-actions",children:f(F,{onClick:o(()=>I.navigate(Bo),"onClic\
k"),size:"sm",variant:"default",children:[a(z,{name:"extensions",size:14}),"Open Hermes Market → Plugins"]})}),f("div",{className:"cs-col",style:{gap:6},children:[a("span",{className:"cs-faint",children:"\
Or, from a terminal:"}),a(yg,{command:Iu})]}),!p&&d?a("span",{className:"cs-faint",children:`Details: ${d}`}):null]})}return a("section",{"aria-live":"polite",className:"cs-stage",style:{maxWidth:860},
children:f("div",{className:"cs-stage",style:{display:"contents"},children:[f("div",{className:"cs-stage-head",children:[a("p",{className:"cs-eyebrow",children:"Status"}),a("h2",{className:"cs-word cs\
-title",children:l})]}),c]})})}o(gv,"NotRunning");var DC=[{id:!0,label:"On"},{id:!1,label:"Off"}];function Gi({id:e,label:t,value:n="",gap:r=!1,tone:s,note:i}){return{id:e,label:t,value:n,gap:r,tone:s,note:i}}o(Gi,"row");function ht({choices:e,current:t,
choose:n,locked:r=!1,...s}){let i=Math.max(0,e.findIndex(c=>c.id===t)),l=o(c=>n(e[(i+c+e.length)%e.length].id),"step");return{...Gi({...s,value:e[i]?.label}),change:r||e.length<2?null:l}}o(ht,"choiceR\
ow");function Fi({on:e,set:t,...n}){return ht({...n,choices:DC,current:e,choose:t})}o(Fi,"toggleRow");function Ve({run:e,...t}){return{...Gi(t),open:e??null}}o(Ve,"actionRow");function Gr({screen:e,...t}){
return{...Gi(t),screen:e}}o(Gr,"screenRow");function cn(e){return Gi(e)}o(cn,"infoRow");function ks({picked:e,choose:t,title:n,verb:r="Choose",choices:s,current:i,switchTo:l,...c}){let{change:d}=s?ht(
{...c,choices:s,current:i,choose:l}):{};return{...Gi(c),title:n,picked:e,pick:t,verb:r,change:d}}o(ks,"itemRow");function dn({studio:e,setting:t,label:n,forcedOn:r=!1,gap:s}){let{status:i,statusKey:l}=e,c=Te(),d=i?.[t],p=o(async u=>{let h=await Be(xm,{key:t,value:u}).catch(m=>({ok:!1,error:Fe(m,"change this sett\
ing")}));if(!h?.ok){I.notify({kind:"error",message:h?.error||"The setting could not be changed."});return}c.setQueryData(l,m=>m&&{...m,...h.settings}),c.invalidateQueries({queryKey:hn})},"set");return r?
Fi({id:t,label:n,gap:s,on:!0,locked:!0}):typeof d!="boolean"?cn({id:t,label:n,gap:s}):Fi({id:t,label:n,gap:s,on:d,set:o(u=>{p(u)},"set")})}o(dn,"useHermesSetting");function OC(e){return e.state==="done"?{value:e.id==="hardware"?"On":"Done",tone:"good"}:e.state==="blocked"?{value:"Unsupported"}:e.state==="waiting"?{value:"…"}:e.id==="hardware"?{value:"Off"}:{value:e.
id==="devicecli"?"Install":"To do",tone:"warn"}}o(OC,"shown");function GC({step:e,update:t,hardware:n,prompt:r}){return e.manual?()=>t({[us[e.id]]:!e.complete}):e.id==="devicecli"?e.state==="todo"&&!r.
pending?()=>{r.send()}:null:n.change?()=>n.change(1):null}o(GC,"action");function FC({studio:e}){let t=dn({studio:e,setting:"hardware_enabled",label:ms.hardware}),n=e.steps.filter(s=>s.hardware);return{
rows:n.map(s=>Ve({id:s.id,label:ms[s.id],...OC(s),run:GC({step:s,update:e.updateSetup,hardware:t,prompt:e.deviceSoftware})})),start:Math.max(0,n.findIndex(s=>!s.complete))}}o(FC,"useSetupRows");var bv={
title:"Set up",useRows:FC};function LC({studio:e}){let t=e.steps.filter(r=>r.hardware),n=t.filter(r=>r.complete).length;return{rows:[dn({studio:e,setting:"hardware_enabled",label:"Hardware tools"}),Gr({id:"setup",label:"Set up \
my Chromatic",value:`${n} of ${t.length}`,tone:n===t.length?"good":"warn",screen:bv})]}}o(LC,"useChromaticRows");var xv={id:"chromatic",label:"Chromatic",useRows:LC};function zC({ctx:e,back:t}){let{pick:n,providers:r,slug:s,chooseModel:i}=qa(e),l=r.flatMap(c=>c.models.map(d=>ks({id:`${c.slug}:${d}`,label:za(d),title:d,value:c.name,picked:c.slug===s&&d===n.model,choose:o(
()=>{i(c,d),t()},"choose")})));return{rows:l,start:Math.max(0,l.findIndex(c=>c.picked))}}o(zC,"useModelRows");var yv={title:"Model",useRows:zC};var jC=[{id:!1,label:"Build it"},{id:!0,label:"Plan first"}];function UC(e){let t=Xo(e)?[]:Zo(e).map(([n,r])=>({id:n,label:r}));return[{id:"",label:es("")},...t]}o(UC,"efforts");function $C({ctx:e,studio:t}){
let[n,r]=ug(),s=qa(e),i=dn({studio:t,setting:"live_player",label:"Playable copy",gap:!0}),l=s.pick.effort??"";return{rows:[ht({id:"start",label:"Start with",choices:jC,current:n,choose:r}),Gr({id:"mod\
el",label:"Model",value:s.pick.model?za(s.pick.model):"",screen:yv}),s.effortOpen?ht({id:"effort",label:"Effort",choices:UC(s.caps),current:l,choose:o(c=>s.change({effort:c}),"choose")}):cn({id:"effor\
t",label:"Effort"}),s.fastOffered&&Fi({id:"fast",label:"Fast",on:s.pick.fast===!0,set:o(c=>s.change({fast:c}),"set")}),i]}}o($C,"useGameRows");var wv={id:"game",label:"Game",useRows:$C};function WC({studio:e}){let t=o(n=>!!e.status?.env_flags?.includes(n),"forced");return{rows:[dn({studio:e,setting:"flag_benchmark",label:"Benchmark page",forcedOn:t("benchmark")}),dn({studio:e,setting:"\
flag_custom_games",label:"Custom games",forcedOn:t("custom_games")})]}}o(WC,"useLabsRows");var vv={id:"labs",label:"Labs",useRows:WC};function qC({ctx:e}){let[t,n]=Nc(e);return{rows:[ht({id:"background",label:"Background",choices:Cc,current:t,choose:n})],below:t==="blank"?a("div",{className:"cs-opt-preview blank"}):a("div",{className:"\
cs-opt-preview",children:a(dv,{id:t},t)})}}o(qC,"useLookRows");var Av={id:"look",label:"Look",useRows:qC};var HC=[{id:"screen",label:"Screen"},{id:"device",label:"Chromatic"}],YC=[{id:!0,label:"Open"},{id:!1,label:"Closed"}],QC=Kr.map(e=>({id:e,label:dl(e)}));async function VC(e){let t=await mt(vm).catch(
n=>({ok:!1,error:n?.message}));if(!t?.ok){I.notify({kind:"error",message:t?.error||"The skins folder could not be made."});return}await Yt(e,t.path,"The skins folder is on the computer running Hermes.\
 Its path is copied.")}o(VC,"openSkinsFolder");function JC({url:e,skin:t,screen:n}){return!e||!t?null:f("div",{className:"cs-opt-device","data-skin":t,children:[a("img",{alt:"",className:"cs-opt-shell",
src:new URL(`codex-annotations/chromatic-${t}.webp`,e).href}),n?a("img",{alt:"",className:"cs-opt-screen",src:n}):null]})}o(JC,"SkinArt");function XC({ctx:e,studio:t}){let[n,r]=ml(e),s=ve({queryKey:[W,
"optionSkins",t.scope],queryFn:o(d=>t.read(d,p=>p(Dn,{})),"queryFn"),enabled:t.ready,staleTime:0,retry:!1}),i=Lo(t.games.find(d=>d.imageVersion)??null,t.ready),l=(s.data?.skins??[]).map(d=>({id:d.id,label:d.
name})),c=l.some(d=>d.id===n.finish)?n.finish:s.data?.skin??"";return{rows:[ht({id:"view",label:"View",choices:HC,current:n.view,choose:o(d=>r({view:d}),"choose")}),ht({id:"skin",label:"Skin",choices:l,
current:c,choose:o(d=>r({finish:d}),"choose")}),ht({id:"scale",label:"Scale",choices:QC,current:n.scale,choose:o(d=>r({scale:d}),"choose")}),ht({id:"panel",label:"Playtest panel",choices:YC,current:n.
panel,choose:o(d=>r({panel:d}),"choose")}),Ve({id:"skins",label:"Your skins",value:"Open folder",gap:!0,run:o(()=>{VC(e)},"run")})],beside:a(JC,{screen:i?.thumb??null,skin:c,url:s.data?.ok?s.data.url:
null})}}o(XC,"usePlayerRows");var kv={id:"player",label:"Player",useRows:XC};function Ss({title:e,onCancel:t,onSubmit:n,actions:r,children:s}){let i=L(null);D(()=>{let d=i.current?.ownerDocument.activeElement;return i.current?.querySelector("input, button")?.focus(),()=>d?.focus?.(
{preventScroll:!0})},[]);let l=o(d=>{if(d.key==="Escape"&&t(),d.key!=="Tab")return;let p=[...i.current.querySelectorAll("input:not(:disabled), button:not(:disabled)")],u=d.shiftKey?p[0]:p.at(-1);(d.target===
u||!p.includes(d.target))&&(d.preventDefault(),(d.shiftKey?p.at(-1):p[0])?.focus())},"keys"),c=a("div",{className:"cs-opt-dlg-acts",children:r.map(d=>a("button",{className:d.danger?"danger":void 0,disabled:d.
disabled,onClick:d.run,type:"button",children:d.label},d.label))});return a("div",{className:"cs-opt-dlg",onKeyDown:l,children:f("div",{"aria-label":e,className:"cs-opt-dlg-box",ref:i,role:"dialog",children:[
a("h3",{children:e}),n?f("form",{onSubmit:o(d=>{d.preventDefault(),n()},"onSubmit"),children:[s,c]}):s,n?null:c]})})}o(Ss,"OptionsDialog");function Sv({request:e,ready:t}){let[n,r]=B("");return D(()=>{if(!t)return;let s=!0;return e("image_options").then(i=>s&&r(i.providers.find(l=>l.id===i.selected.provider)?.label??""),()=>{}),()=>{s=!1}},
[e,t]),n}o(Sv,"useImageProvider");function Es(e){D(()=>{e&&I.notify({kind:"error",message:e})},[e])}o(Es,"useNotifyError");var Rc=[{id:"key",label:"Add key"},{id:"sign-in",label:"Sign in"}];function ZC(e,t,n){let r=o(c=>e.busy?null:c,"idle"),s=r(()=>{n.hold(),e.setKeys({}),e.setAdding(t.id)}),i=o(()=>I.navigate(Hi),"signI\
n"),l={id:t.id,label:t.label,gap:n.gap};if(Cn(t))return Ve({...l,value:"Use",run:r(()=>{e.use(t.id)})});if(t.keys.length&&t.status==="needs_sign_in"){let c=Rc.find(d=>d.id===n.routes[t.id])??Rc[0];return ks(
{...l,value:c.label,verb:c.label,choose:c===Rc[0]?s:i,choices:Rc,current:c.id,switchTo:o(d=>n.route(t.id,d),"switchTo")})}return t.keys.length?Ve({...l,value:"Add key",run:s}):t.status==="needs_sign_i\
n"?Ve({...l,value:"Sign in",run:i}):Ve(l)}o(ZC,"otherRow");function eN({chosen:e,models:t,model:n,busy:r,choose:s}){if(!e)return[];let i=(t??[]).map(l=>({id:l.id,label:Rl(l)}));return[cn({id:e.id,label:e.
label,value:"✓ Ready",tone:"good"}),ht({id:"model",label:"Model",choices:i,current:n,choose:o(l=>{s(l)},"choose"),locked:r})]}o(eN,"chosenRows");function tN({image:e,row:t,held:n}){let r=o(()=>e.setAdding(
null),"close"),s=o(async()=>{await e.saveKeys(t,n.request)&&await e.use(t.id,n.request)},"save");return a(Ss,{title:t.label,onCancel:r,actions:[{label:"Cancel",run:r}],children:a(Bl,{row:t,keys:e.keys,
setKeys:e.setKeys,busy:e.busy,onSave:s})})}o(tN,"KeyDialog");function nN(){let e=Br({checks:!1}),[t,n]=B({}),r=L(null),s=e.state?.first,i=!!(s?.completed&&s.studio_route&&s.image_decision!==void 0),l=Ml(
{request:e.request,ready:i,fallback:!1}),c=l.rows?.find(p=>p.id===l.adding),d={routes:t,route:o((p,u)=>n(h=>({...h,[p]:u})),"route"),hold:o(()=>r.current=e.hold(),"hold")};return Es(e.error||l.error),
l.rows?{rows:[...eN(l),...l.others.map((p,u)=>ZC(l,p,{...d,gap:u===0&&!!l.chosen}))],dialog:c&&r.current&&a(tN,{image:l,held:r.current,row:c})}:{rows:[e.error||l.error?Ve({id:"refresh",label:"Refresh",
run:l.busy?null:i?l.reload:e.refresh}):cn({id:"finding",label:"Finding image providers…"})]}}o(nN,"useImagesRows");var Ev={title:"Images",useRows:nN};function rN(e,t){let n=e.sourceFor(t),r=e.selected.includes(n);return ks({id:t.provider,label:t.label,value:r?`Added · ${yp(n)}`:yp(n),tone:r?"good":void 0,verb:"Add or remove",choose:e.busy||n.kind===
"unavailable"?null:()=>e.toggle(t.provider),choices:e.busy?[]:t.sources,current:n.id,switchTo:o(s=>e.pickSource(t.provider,s),"switchTo")})}o(rN,"providerRow");function oN(e){let t=[{id:"",label:"Choo\
se a model"},...e.opts.map(n=>({id:JSON.stringify(n),label:n.model}))];return ht({id:"model",label:"Default model",gap:!0,choices:t,current:e.choice?e.model:"",choose:e.setModel,locked:e.busy})}o(oN,"\
modelRow");function sN(e){let{rows:t,selected:n,busy:r,login:s,error:i}=e,l=o(d=>r||!e.opened?null:()=>{e.perform(d)},"run"),c=!e.opts.length;return[s?.browser&&Ve({id:"sign-in",label:"Sign in",gap:c,
run:l("provider_sign_in")}),Ve({id:"import",label:Pl(t,n),gap:c&&!s?.browser,run:t.length>0&&!n.length?null:l("import_providers")}),i&&Ve({id:"refresh",label:"Refresh",run:r?null:e.reload})]}o(sN,"act\
ionRows");function iN({back:e}){let t=Br({checks:!1}),n=t.state?.first,r=!!(n?.completed&&n.studio_route),s=_l({request:t.request,restartNeeded:t.restartNeeded,ready:r,skipOnLeave:!0,onDone:e});return Es(
t.error||s.error),s.rows?{rows:[...s.rows.map(i=>rN(s,i)),s.opts.length>0&&oN(s),...sN(s)]}:{rows:[t.error||s.error?Ve({id:"refresh",label:"Refresh",run:t.busy?null:r?s.reload:t.refresh}):cn({id:"find\
ing",label:"Finding providers…"})]}}o(iN,"useProvidersRows");var Kv={title:"Providers",useRows:iN};var aN=["loading","choose","confirm"];function lN({reset:e}){let t=o(()=>Sc(e)&&e.run(),"go");return a(Ss,{title:"Type reset",onCancel:e.back,onSubmit:t,actions:[{label:"Cancel",run:e.back},{label:"Re\
set",danger:!0,disabled:!Sc(e),run:t}],children:a("input",{"aria-label":"Type reset",autoComplete:"off",onChange:o(n=>e.type(n.target.value),"onChange"),spellCheck:!1,value:e.typed})})}o(lN,"TypeReset");
function cN({studio:e,back:t}){let{reset:n}=e,r=L(n),s=L(!1);return r.current=n,D(()=>(n.phase==="closed"&&n.open(),()=>aN.includes(r.current.phase)&&r.current.close()),[]),D(()=>{n.phase!=="closed"?s.
current=!0:s.current&&t()},[n.phase]),{rows:[...n.offered.map(({id:i,label:l})=>ht({id:i,label:l,note:n.forced[i]??n.notes[i],choices:bu,current:n.choices[i],choose:o(c=>n.choose(i,c),"choose"),locked:!!n.
forced[i]})),Ve({id:"all",label:"Delete everything",tone:"danger",gap:!0,run:n.deleteAll}),Ve({id:"reset",label:"Reset",tone:"danger",run:n.phase==="choose"?n.confirm:null})],dialog:n.phase==="confirm"&&
a(lN,{reset:n})}}o(cN,"useResetRows");var Cv={title:"Reset",useRows:cN};function dN({removal:e}){return a(Ss,{title:"Remove downloaded tools",onCancel:e.cancel,actions:[{label:"Cancel",run:e.cancel},{label:"Remove",danger:!0,disabled:e.updating,run:e.remove}],children:a("\
p",{children:Sp})})}o(dN,"RemoveDialog");function pN({studio:e}){let t=Br({checks:!1}),n=L(null),r=Ep({status:{refetch:t.refresh},removeTools:o(()=>n.current.removeTools(),"removeTools")}),s=t.state?.
first,i=!!(s?.completed&&s.studio_route),l=i&&s.image_decision!==void 0,c=Sv({request:t.request,ready:l}),d=s?.state==="repair",p=o((u,h)=>()=>!t.busy&&void t.act(()=>t.request(u,{},h)),"run");return Es(
t.error),{rows:[dn({studio:e,setting:"auto_update",label:"Auto update"}),cn({id:"version",label:"Version",value:e.status?.plugin?.version??""}),i&&Gr({id:"providers",label:"Model providers",gap:!0,screen:Kv}),
l&&Gr({id:"images",label:"Image generation",value:c,screen:Ev}),Ve({id:"tools",label:"Game tools",value:d?"Repair":s?.completed?"Ready":"",tone:d?"warn":"good",gap:!0,run:d?p("retry_install"):i?p("ver\
ify"):null}),gs(s)&&Ve({id:"profile",label:"Studio profile",value:"Repair",tone:"warn",run:p("repair_profile",24e4)}),i&&Ve({id:"remove",label:"Remove downloaded tools",run:r.state==="idle"?()=>{n.current=
t.hold(),r.ask()}:null}),Gr({id:"reset",label:"Factory reset",tone:"danger",gap:!0,screen:Cv})],dialog:r.state==="confirm"&&a(dN,{removal:r})}}o(pN,"useStudioRows");var Nv={id:"studio",label:"Studio",
useRows:pN};var Bv=[wv,kv,Av,xv,Nv,vv];var uN=[["↑↓","Move",(e,t,n)=>e.length+(t?1:0)>(n?0:1)],["←→","Change",e=>e.some(t=>t.change)],["↵","Open",e=>e.some(t=>t.open??t.screen)],["↵",e=>e.find(t=>t.pick).verb,e=>e.some(t=>t.pick)],
["Esc","Back",()=>!0]];function Mv(e,t=!1,n=!1){return uN.filter(([,,r])=>r(e,t,n)).map(([r,s])=>[r,typeof s=="function"?s(e):s])}o(Mv,"footHints");function mN({row:e}){let t=e.tone?`cs-opt-${e.tone}`:
void 0;if(e.pick&&typeof e.picked=="boolean")return a("span",{className:e.picked?"cs-opt-picked":"cs-opt-dim",children:e.picked?`✓ ${e.value}`:e.value});if(e.open){let r=o(s=>{s.stopPropagation(),e.
open()},"open");return f("span",{className:t,children:[e.value,a("button",{"aria-label":e.value||e.label,onClick:r,type:"button",children:"▶︎"})]})}if(!e.change)return a("span",{className:t,children:e.
value});let n=o((r,s,i)=>a("button",{"aria-label":`${i} ${e.label}`,onClick:o(l=>{l.stopPropagation(),e.change(r)},"onClick"),type:"button",children:s}),"step");return f("span",{className:t,children:[
n(-1,"◀︎","Previous"),e.value,n(1,"▶︎","Next")]})}o(mN,"Value");var Rv=o(e=>t=>e.includes(t.key)&&t.preventDefault(),"cancel");function Tv({rows:e,at:t,onPoint:n,onHover:r,onLeave:s}){let i=L(
null);return me(()=>{let l=i.current,c=l?.querySelector(".on");c&&c.offsetTop<l.scrollTop?l.scrollTop=c.offsetTop:c&&c.offsetTop+c.offsetHeight>l.scrollTop+l.clientHeight&&(l.scrollTop=c.offsetTop+c.offsetHeight-
l.clientHeight)},[t,e[t]?.note]),a("div",{className:"cs-opt-list",ref:i,role:"list",children:e.flatMap((l,c)=>[l.gap?a("div",{className:"cs-opt-gap"},`${l.id}-gap`):null,f("div",{"aria-current":c===t||
void 0,className:["cs-opt-row",l.pick?"pick":"",c===t?"on":""].filter(Boolean).join(" "),onClick:o(()=>{n(c),l.pick?l.pick():l.screen&&l.open()},"onClick"),onKeyDown:c===t?void 0:Rv(["Enter"," "]),onKeyUp:c===
t?void 0:Rv([" "]),onPointerMove:o(d=>d.pointerType==="mouse"&&c!==t&&r(c,d.currentTarget),"onPointerMove"),onPointerLeave:o(d=>d.pointerType==="mouse"&&c===t&&s(d.currentTarget),"onPointerLeave"),role:"\
listitem",title:l.title,children:[a("i",{children:"▶︎"}),f("b",{children:[l.label,l.note&&a("small",{children:l.note})]}),a(mN,{row:l})]},l.id)])})}o(Tv,"OptionRows");var Mc=-1;function fN(e,t,n){let r=e.findIndex(s=>s.id===t);return e[(r+n+e.length)%e.length].id}o(fN,"nextTab");function hN({view:e,ctx:t,studio:n,bar:r,at:s,setAt:i,lit:l,setLit:c,keys:d,onTab:p,onBack:u,
onOpen:h,onRun:m,onHover:g,onLeave:b}){let{rows:y,beside:x,below:k,dialog:w,start:v=0}=e.useRows({ctx:t,studio:n,back:u}),E=y.filter(Boolean).map((S,_)=>{let T=S.screen?()=>h(S.screen):S.open,N=S.change&&
(P=>{M(_),S.change(P)});return{...S,change:N,open:T&&(()=>{M(_),T(),m()})}}),A=p?s:s==null?v:Math.max(0,E.findIndex(S=>S.id===s)),C=E[A],M=o(S=>{i(p?S:E[S]?.id),c(!0)},"point"),R=o(S=>Math.max(p?Mc:0,
Math.min(E.length-1,A+S)),"next"),K=o(S=>R(S)!==A&&M(R(S)),"move");return d.current=(S,_)=>{if(S==="Escape")u();else if(l)if(S==="ArrowUp")K(-1);else if(S==="ArrowDown")K(1);else if(S==="ArrowLeft"||S===
"ArrowRight"){let T=S==="ArrowLeft"?-1:1;A===Mc?p(T):C?.change?.(T)}else if(S==="Enter"&&_)(C?.pick??C?.open)?.();else return!1;else return S==="ArrowUp"||S==="ArrowDown";return!0},[f("div",{className:"\
cs-opt-main",inert:!!w||void 0,children:[r,f("div",{className:x?"cs-opt-body aside":"cs-opt-body",role:p?"tabpanel":void 0,children:[a(Tv,{at:l?A:null,onHover:o((S,_)=>{M(S),g(_)},"onHover"),onLeave:o(
S=>{c(!1),b(S)},"onLeave"),onPoint:M,rows:E}),x&&a("div",{className:"cs-opt-aside",children:x}),k]}),a("div",{className:"cs-opt-foot",children:Mv(E,!!p,!l).map(([S,_])=>f("span",{children:[a("kbd",{children:S}),
_]},_))})]},"main"),w&&a("div",{className:"cs-opt-dlg-slot",onKeyDown:o(S=>S.stopPropagation(),"onKeyDown"),children:w},"dialog")]}o(hN,"OptionsBody");function gN({screens:e}){if(!e.length)return a("h\
2",{children:"Options"});let t=["Options",...e.map(n=>n.title)];return f("h2",{children:[a("em",{children:`${t.slice(0,-1).join(" › ")} › `}),t.at(-1)]})}o(gN,"Title");function Pv({ctx:e,studio:t,
onClose:n,tabs:r=Bv}){let[s,i]=B(r[0].id),[l,c]=B(0),[{screens:d,lit:p},u]=B({screens:[],lit:!1}),h=L(null),m=L(null),g=L(!1),b=L(!1),y=L(null),x=r.find(K=>K.id===s),k=d.at(-1);D(()=>h.current?.focus?.(
{preventScroll:!0}),[d.length]);let w=o((K,S)=>{i(K),c(S),v(!1)},"pick"),v=o(K=>u(S=>({...S,lit:K})),"setLit"),E=o(K=>u(S=>({...S,screens:K(S.screens)})),"setScreens"),A=o(K=>{let S=!g.current;u(_=>{let T=K(
_.screens);return T===_.screens?_:{screens:T,lit:S}})},"turn"),C=o(K=>{w(K,Mc),h.current?.focus?.({preventScroll:!0})},"switchTab"),M=k?{at:k.at,onBack:o(()=>A(K=>K.at(-1)?.key===k.key?K.slice(0,-1):K),
"onBack"),setAt:o(K=>E(S=>[...S.slice(0,-1),{...S.at(-1),at:K}]),"setAt"),view:k}:{at:l,onBack:n,onTab:o(K=>C(fN(r,s,K)),"onTab"),setAt:c,view:x};return a("div",{className:"cs-opt",children:f("section",
{"aria-label":"Options",className:"cs-opt-box",onClickCapture:o(K=>{g.current=K.detail>0},"onClickCapture"),onFocus:o(K=>{y.current=b.current?K.target:null},"onFocus"),onKeyDown:o(K=>{g.current=!1,b.current=
!1,!(K.metaKey||K.ctrlKey||K.altKey||K.shiftKey)&&m.current?.(K.key,K.target===K.currentTarget)&&(v(!0),K.preventDefault(),K.stopPropagation(),K.key.startsWith("Arrow")&&h.current?.focus?.({preventScroll:!0}))},
"press"),onPointerDown:o(()=>{b.current=!0},"onPointerDown"),ref:h,tabIndex:-1,children:[a(gN,{screens:d}),a(hN,{...M,bar:k?a("div",{className:"cs-opt-gap"}):a("div",{"aria-label":"Options tabs",className:p&&
l===Mc?"cs-opt-tabs at":"cs-opt-tabs",role:"tablist",children:r.map(K=>a("button",{"aria-selected":K.id===s,onClick:o(()=>w(K.id,0),"onClick"),role:"tab",type:"button",children:K.label},K.id))}),ctx:e,
keys:m,lit:p,onHover:o(K=>{let S=h.current?.querySelector("button:focus");S&&!K.contains(S)&&h.current.focus({preventScroll:!0})},"onHover"),onLeave:o(K=>{let S=K.ownerDocument.activeElement;S===y.current&&
K.contains(S)&&h.current.focus({preventScroll:!0})},"onLeave"),onRun:o(()=>h.current?.focus?.({preventScroll:!0}),"onRun"),onOpen:o(K=>A(S=>[...S,{...K,at:null,key:Symbol(K.title)}]),"onOpen"),setLit:v,
studio:t},k?d.map(K=>K.title).join("/"):s)]})})}o(Pv,"OptionsMenu");function bN(e,t){let n=ze(e,`tab:${t.id}`);return typeof n=="string"&&n?n:t.tabs[0]?.id??null}o(bN,"storedTab");function xN({page:e,shell:t}){let[n,r]=B(()=>bN(t.ctx,e)),s=e.tabs.find(l=>l.id===n)??e.
tabs[0],i=o(l=>{r(l),Ke(t.ctx,`tab:${e.id}`,l)},"pick");return[s?a("div",{"aria-label":`${e.label} tabs`,className:"cs-tabs",role:"tablist",children:e.tabs.map(l=>a("button",{"aria-selected":l.id===s.
id,className:l.id===s.id?"on":"",onClick:o(()=>i(l.id),"onClick"),role:"tab",type:"button",children:l.label},l.id))},"tabs"):null,e.Page?a(e.Page,{shell:t,tab:s?.id??null},"page"):null,s?f("div",{className:"\
cs-tab-body",role:"tabpanel",children:[a(s.Page,{shell:t},s.id)]},"tab"):null]}o(xN,"TabbedPage");function _v({page:e,shell:t}){return Array.isArray(e.tabs)?a(xN,{page:e,shell:t}):a(e.Page,{shell:t})}
o(_v,"PageView");var yN=xe(null),Pc="emulatorGame";function Iv(e){let t=ze(e,Pc);return typeof t=="string"&&t?t:null}o(Iv,"pickedGame");function Dv({frameRef:e,target:t,profile:n,selection:r,game:s}){let i=L(null),l=i.
current,c=l&&l.frame===e?.current&&l.target===t&&l.selection===r;return me(()=>{let d=e?.current;d&&s&&s.id===r.id?i.current={frame:d,target:t,profile:n,selection:r,game:s}:(!d||!c)&&(i.current=null)}),
s??(c&&l.profile!==n?l.game:null)}o(Dv,"useMountedGame");function Li(e,t){let n=t?.route??null,r=n?.connectionId??e.connectionId,s=n?t.profile:e.profile;return{route:n,connection:r,key:JSON.stringify(
[r,s]),viaProfile:n?s:null}}o(Li,"playerBackend");var Tc=o((e,t)=>e.key===t.key&&e.viaProfile===t.viaProfile,"sameMetadataBackend");function Ov({backend:e,canOpenPlayer:t,status:n,page:r,buildPlayer:s}){
let i=Te(),l=L(null),c=L(!1),d=L(null),p=Pe(),u=pt().selection,h=Li(p,u),m=n.data?.routeRevision??0,g=e==="ok",b=g&&t()&&fn(p,h.route,m),y=g||e==="checking",x=l.current,k=x&&fn(x.owner,x.route,x.revision),
w=k&&x.key===h.key,v=w||k&&x.owner===p&&x.connection===h.connection&&!!x.route!=!!h.route,E=k&&(y&&x.owner===p||(u?.route?w:p.connectionId===x.owner.connectionId&&(x.route||p.profile===x.owner.profile))),
A=b?{...h,owner:p,revision:m,frameKey:v?x.frameKey:JSON.stringify([h.key,m]),token:w?x.token:{}}:(y||e==="failed")&&E?x:null,C=b;me(()=>(l.current=A,c.current=C,()=>{c.current=!1}),[A,C]);let M=te(Ot),
R=M==="page",K=L(null),S=te(s?.mountedGame??yN),_=!C&&!!(A&&R&&K.current),T=!C&&!!(A&&r==="build"&&s&&(S||d.current===s));me(()=>{d.current=T?s:null},[T,s]);let N=o(()=>!!(A&&p===Pe()&&l.current?.token===
A.token&&fn(A.owner,A.route,A.revision)),"stillCurrent"),P=o(()=>Li(p,pt().selection).key===A.key,"onServingBackend"),G=o(()=>c.current&&N()&&t()&&P(),"canUseBackend"),O=o(()=>{if(!N()||!Tc(A,l.current))
return!1;let J=I.state.focusedSessionId.get()??null,H=i.getQueryData([...hn,J,p.profile,p.connectionId]);return H?.routeVisit!==p.stamp||Tc(A,Li(p,H.doctorTarget))},"metadataCurrent");return{liveOwner:M,
pageLive:R,frameRef:K,buildFrame:S,retainingEmulator:_,retainingBuild:T,canUseBackend:G,actionsReady:C,canMovePlayer:o(()=>O()&&Tc(A,Li(p,pt().selection)),"canMovePlayer"),readMetadata:o((J,H)=>_s(J,O,
()=>H((ee,V)=>{let Q=Li(p,pt().selection),oe=Tc(A,Q)?Q.route:A.route;return oe?I.requestProfile(oe,ee,V):I.request(ee,V)})),"readMetadata"),canHandoff:!!(A&&h.key===A.key),playerTarget:A?.frameKey??"n\
ull",gamesProfile:A?.viaProfile??null,metadataScope:A?.key??null}}o(Ov,"usePlayerContinuity");function Gv({enabled:e,showingGames:t,usingShelf:n,gamesProfile:r,metadataScope:s,readMetadata:i,selectedId:l}){let c=[W,"games",r,s],d=JSON.stringify(c),[p,u]=B(null);p&&e&&(p.scope!==d||p.id!==l)&&u(
null);let h=o(E=>({enabled:e&&E,refetchInterval:E?3e4:!1,refetchOnWindowFocus:E,staleTime:2e3,retry:!1}),"rules"),m=ve({...h(t),queryKey:[...c,"catalog"],queryFn:o(E=>i(E,A=>Yc(A,{catalog:!0})),"query\
Fn")}),g=ve({...h(n&&!t),queryKey:c,queryFn:o(E=>i(E,Yc),"queryFn"),placeholderData:o(()=>m.data,"placeholderData")}),b=!m.data&&g.data?{...m,data:g.data}:m,y=Array.isArray(g.data?.games)?g.data.games:
[],x=(g.data??m.data)?.demo,k={...qi,...x&&typeof x=="object"?x:{},id:kt},w=p?.scope===d&&p.id===l?m.data?.games.find(E=>E.id===l):null;return{games:g,demo:k,gameList:y,shelf:t?b:g,catalogPick:w,seedPlay:o(
E=>u({id:E,scope:d}),"seedPlay")}}o(Gv,"useGamesShelf");function Fv({emulator:e,inline:t,refetchBuild:n,refetchShelf:r,isCurrentGateway:s}){let i=Te();D(()=>Ko("games.removed",l=>{let c={queryKey:[W,"games"]},d=o(p=>p.queryKey.at(-1)==="catalog"&&p.state.data===
void 0,"firstCatalog");i.cancelQueries({...c,predicate:d}),i.invalidateQueries(c),i.invalidateQueries({queryKey:[W,"gameBuildStatus"]}),!(!l?.id||!s())&&(l.id===t?r?.():l.id===e&&n?.())}),[i,e,t,n,r,s])}
o(Fv,"useRemovedGames");function Lv(e){return new Promise(t=>{try{let n=new Image;n.onload=()=>{try{let r=document.createElement("canvas");r.width=160,r.height=144;let s=r.getContext("2d");s.imageSmoothingEnabled=!1,s.drawImage(
n,0,0,160,144);let i=s.getImageData(0,0,160,144).data,l=!1;for(let c=4;c<i.length&&!l;c+=4)l=i[c]!==i[0]||i[c+1]!==i[1]||i[c+2]!==i[2];t(l?r.toDataURL("image/png"):"")}catch{t("")}},n.onerror=()=>t(""),
n.src=e}catch{t("")}})}o(Lv,"shrinkFrame");function zv({ctx:e,frameRef:t,frameKey:n,gameId:r,playing:s,snap:i,canUseBackend:l}){let[c,d]=B(null),p=L(null),u=L(new Set),h=Te();return me(()=>{if(!r||!s||!c||c.frame!==t.current||c.key!==n||u.current.
has(r))return;(p.current?.loaded!==c||p.current.gameId!==r)&&(p.current={gameId:r,loaded:c,attempts:0});let m=p.current,g=0,b,y=o(w=>w===g&&!document.hidden&&c.frame===t.current&&l(),"current"),x=o(async w=>{
if(!y(w))return;let v=await i(),E=y(w)?await Lv(v):"";if(y(w)){if(!E){m.attempts+=1,k();return}u.current.add(r);try{await mt(fm,{id:r,png:E}),h.invalidateQueries({queryKey:[W,"games"]})}catch(A){console.
warn("[hermretro] title screen not saved:",he(A).message)}}},"capture"),k=o(()=>{let w=++g;b?.(),y(w)&&m.attempts<4&&!u.current.has(r)&&(b=e.setTimeout(()=>{x(w)},m.attempts?5e3:3e3))},"schedule");return document.
addEventListener("visibilitychange",k),k(),()=>{g+=1,b?.(),document.removeEventListener("visibilitychange",k)}},[e,t,n,r,c,s,h,i]),m=>{m.currentTarget===t.current&&d({frame:m.currentTarget,key:n})}}o(
zv,"useTitleScreen");function jv({actionsReady:e,buildFrame:t,canOpenPlayer:n,canUseBackend:r,ctx:s,frameRef:i,gated:l,gamesProfile:c,go:d,isCurrentGateway:p,liveOwner:u,metadataScope:h,optionsOpen:m,page:g,pageLive:b,playerTarget:y,
readMetadata:x,retainingBuild:k,retainingEmulator:w,running:v}){let E=g==="emulator",[A,C]=B(()=>({id:Iv(s),reload:0})),[M,R]=B(!1),[K,S]=B(null),[_,T]=B(!1),N=!!(A.id&&A.id!==kt),P=e&&N,G=ve({queryKey:[
W,"gameBuildStatus",c,A.id,h],queryFn:o(ie=>x(ie,ue=>$l(ue,A.id)),"queryFn"),enabled:P,refetchInterval:P&&E&&b?5e3:!1,refetchOnWindowFocus:E&&b,retry:!1}),O=G.data?.game,{games:q,shelf:$,demo:J,gameList:H,
catalogPick:ee,seedPlay:V}=Gv({enabled:e,showingGames:g==="games",usingShelf:g==="games"||g==="build"||m,gamesProfile:c,metadataScope:h,readMetadata:x,selectedId:A.id});Fv({emulator:w?A.id:null,inline:k?
t:null,refetchBuild:G.refetch,refetchShelf:q.refetch,isCurrentGateway:p});let Q=$.isError?Fe($.error,"list your games"):null,oe=H.find(ie=>ie.id===A.id),le=G.data?.code==="NO_GAME"&&!G.isFetching&&!G.
isError,re=N&&(v||w)&&le,Re=re||A.id===kt||!A.id?J:O?{...ee??oe,...O}:ee??oe??null,j=Dv({frameRef:b?i:null,target:y,profile:c,selection:A,game:Re}),U=j?null:G.isError?Fe(G.error,"read the game build"):
Q;D(()=>{re&&(C(ie=>({id:null,reload:ie.reload})),Ke(s,Pc,null))},[re,A.id]),D(()=>{E&&j&&R(!0)},[E,j?.id]),D(()=>{E&&v&&u===null&&Gt("page")},[E,v,u]),D(()=>()=>bn("page"),[]);let{player:X,opened:se}=is(
{id:j?.id??null,reload:A.reload,game:O,queryFn:ia(j?.id,()=>!!Re&&n()),enabled:(v||w)&&M&&!!j&&b,canRequest:e&&!!Re,target:y}),ge=L(null),be=rs(G.isError?null:O,X.data),We=!!(b&&be&&K!==be),Ae=v&&!l&&
(M||E),Ie=(Ae||w)&&b&&j&&X.data?.url&&!X.isError&&!X.data.error?`${se}:${X.data.url}`:null,Je=!!(Ae||Ie)&&b&&E,qe=ar({ctx:s,frameKey:Ie,frameRef:i,onAnnotate:o(ie=>ll(s,j,ie,r),"onAnnotate"),visible:Je&&
!m}),je=o(()=>cl(s,j,qe.snap,r),"ask"),lt=G.isError?null:O,et=Lo(lt,e&&E&&b),At=e&&E&&b&&lt?.id===j?.id&&et&&!et.thumb?lt?.id:null,ne=Je&&qe.frame.ready&&!qe.frame.paused,we=zv({ctx:s,frameKey:Ie,frameRef:i,
gameId:At,playing:ne,snap:qe.snap,canUseBackend:r});return{ask:je,bridge:qe,capturesOpen:_,currentBuild:be,frameKey:Ie,game:j,gameError:U,gameList:H,games:q,libraryError:Q,onEmulator:E,onFrameLoad:we,
play:o(ie=>{To("page",()=>{V(ie),C(ue=>({id:ie,reload:ue.reload+1})),Ke(s,Pc,ie)}),d("emulator")},"play"),player:X,playerVisible:Je,rebuilt:We,selected:Re,setCapturesOpen:T,setDismissed:S,setEmu:C,shelf:$,
showPlayerStage:Ae,stageRef:ge}}o(jv,"useStudioEmulator");var wN=["failed","running","done"];function Uv({reset:e}){return wN.includes(e.phase)&&[a("style",{children:Ac},"style"),a(Ec,{reset:e},"dialog")]}o(Uv,"ResetRun");function $v({doctor:e,install:t,setPolling:n,studioActive:r,toolchainStep:s}){let i=t.data?.install?.state??null,l=!!t.data?.install?.elsewhere,c=L(l),d=t.data?.install?.finished_at??null,p=r&&i==="do\
ne"?`${t.data?.install?.run_id??""}@${d??""}`:null,u=L(null),h=L({fetching:!1,at:0,answerAt:0});D(()=>{let m=h.current;e.isFetching&&!m.fetching?m.at=Date.now():!e.isFetching&&m.fetching&&(m.answerAt=
m.at),m.fetching=!!e.isFetching},[e.isFetching]),D(()=>{let m=c.current;c.current=l,r&&m&&!l&&e.refetch?.()},[l,r]),D(()=>{if(!p||u.current===p)return;let m=Number(d)*1e3||0,g=h.current,b=g.answerAt||
Math.max(e.dataUpdatedAt??0,e.errorUpdatedAt??0),y=e.isFetching?g.at>=m:!!(e.data||e.isError)&&b>=m;u.current=p,(!m||!y)&&e.refetch?.()},[p,e.isFetching]),D(()=>{let m=s&&s.state!=="done"&&s.state!=="\
checking",g={fast:!!m,pollDoctor:!!m&&l};n(b=>b.fast===g.fast&&b.pollDoctor===g.pollDoctor?b:g)},[s?.state,l])}o($v,"useInstallVerification");var Wv=o(e=>[hn[1],Wr[1]].includes(e.queryKey[1]),"backendQuery");async function qv(e,t,n){if(!n())return;let r=Pe(),s=Em({rescan:!0}),i=o(()=>pt()===s,"current");if(await e.invalidateQueries({queryKey:[
W],predicate:Wv,refetchType:"none"}),!i())return;let l=await t.refetch?.();if(i()){if(l?.isSuccess&&l.data?.ok&&l.data.doctorTarget){let{doctorTarget:c,routeRevision:d}=l.data,p=o(()=>i()&&fn(r,c.route,
d)&&qc(r,c),"routeCurrent");e.prefetchQuery(Hc(l.data)),Ug(e,c,p)}e.invalidateQueries({queryKey:[W],predicate:o(c=>!Wv(c)&&c.queryKey[1]!=="player","predicate")})}}o(qv,"refreshStudio");var vN=[["new","New"],["fixed","Fixed"]];function AN({release:e,dated:t}){let n=vN.map(([s,i])=>[s,i,e.notes.filter(l=>l.kind===s)]).filter(([,,s])=>s.length),r=e.date?new Date(e.date).toLocaleDateString(
void 0,{day:"numeric",month:"short"}):"";return f("section",{className:"cs-upd-rel",children:[t?f("div",{className:"cs-upd-relh",children:[a("b",{children:`v${e.version}`}),r?a("span",{children:r}):null]}):
null,...n.map(([s,i,l])=>f("div",{className:"cs-upd-grp",children:[a("span",{className:"cs-upd-tag","data-kind":s,children:i}),a("ul",{children:l.map((c,d)=>a("li",{children:c.text},d))})]},s))]})}o(AN,
"Release");function zi({releases:e}){let t=(e??[]).filter(n=>n.notes?.length);return t.length?a("div",{className:"cs-upd-notes",children:t.map(n=>a(AN,{dated:t.length>1,release:n},n.version))}):null}o(
zi,"ReleaseNotes");function Mn({title:e,accent:t=null,from:n=null,to:r=null,onClose:s=null}){return f("div",{className:"cs-upd-head",children:[a("p",{className:"cs-eyebrow",children:"hermretro"}),f("h2",{className:"cs-w\
ord",children:[e,t?a("span",{children:` ${t}`}):null]}),n&&r?f("div",{className:"cs-upd-ver",children:[n,a(z,{name:"arrow-right",size:12}),a("b",{children:r})]}):null,s?a("button",{"aria-label":"Close",
className:"cs-upd-x",onClick:s,type:"button",children:a(z,{name:"close",size:16})}):null]})}o(Mn,"UpdateHead");var Tn=o(({children:e})=>a("div",{className:"cs-upd-foot",children:e}),"UpdateFoot"),rr=o(
()=>a("span",{className:"cs-upd-fill"}),"Fill");function ji({text:e}){return e?f("p",{className:"cs-upd-wait",role:"status",children:[a(z,{name:"clock",size:13}),e]}):null}o(ji,"WaitLine");function _c({
update:e}){return e.queued?a(F,{disabled:!0,size:"sm",variant:"default",children:"Waiting…"}):a(F,{disabled:!!e.blocked&&!e.queueable,onClick:e.start,size:"sm",variant:"default",children:"Update"})}
o(_c,"UpdateButton");function Hv({update:e}){let t=L(null),{card:n,later:r}=e,s=L(r);return s.current=r,D(()=>{if(!n)return;let i=o(c=>{t.current?.contains(c.target)||s.current()},"away"),l=o(c=>{c.key==="Escape"&&s.current()},
"escape");return window.addEventListener("pointerdown",i,!0),window.addEventListener("keydown",l,!0),()=>{window.removeEventListener("pointerdown",i,!0),window.removeEventListener("keydown",l,!0)}},[n]),
n?a("div",{className:"cs-upd-card",ref:t,children:a("div",{"aria-label":"hermretro update",className:"cs-upd-dlg",role:"dialog",children:[a(Mn,{accent:"ready",from:e.version,onClose:r,title:"Update",to:e.
latest},"h"),a(zi,{releases:e.notes},"n"),a(ji,{text:e.blocked},"w"),a(Tn,{children:[a(F,{onClick:r,size:"sm",variant:"ghost",children:"Later"},"later"),a(rr,{},"fill"),a(_c,{update:e},"go")]},"f")]})}):
null}o(Hv,"UpdateCard");function kN({step:e,waiting:t}){let n=t?.length?Al.map((r,s)=>s===1?`Waiting for "${t[0]}" to finish building`:r):Al;return a("ol",{className:"cs-upd-steps",children:n.map((r,s)=>f("li",{"data-state":s<
e?"done":s===e?"now":"todo",children:[s<e?a(z,{name:"check",size:13}):s===e?a(z,{name:"loading",size:13,spinning:!0}):a("i",{}),r]},r))})}o(kN,"Steps");function SN({review:e}){let t=e.findings.length?
e.findings.slice(0,6).map(n=>`${String(n.severity??"").toUpperCase()}  ${n.file??""}:${n.line??""}  ${n.description||n.category||""}`):e.lines.slice(0,8);return t.length?a("pre",{className:"cs-upd-pre",
children:t.join(`
`)}):null}o(SN,"Findings");var Ic=o((e,t="p")=>a("p",{className:"cs-upd-text",children:e},t),"p");function EN(e,t){let n={from:e.version,to:e.latest},r=a(F,{onClick:e.openPlugins,size:"sm",variant:"li\
nk",children:"Open Hermes Market → Plugins"},"plugins");switch(e.phase){case"updating":return[a(Mn,{title:"Updating",...n},"h"),a("div",{className:"cs-upd-bar",children:a("i",{style:{width:`${(e.step+
1)/Al.length*100}%`}})},"bar"),a(kN,{step:e.step,waiting:e.waiting},"s"),a(Tn,{children:a("span",{className:"cs-upd-note",children:"You can keep using Hermes."})},"f")];case"review":return[a(Mn,{title:"\
Review the new version",onClose:t,...n},"h"),f("div",{className:"cs-upd-body",children:[Ic(e.review?.findings?.length?"Hermes's security check found something to look at before installing it. Nothing \
has changed yet.":"The new version adds to what hermretro can do in Hermes. Nothing has changed yet."),e.review?a(SN,{review:e.review},"f"):null]},"b"),a(Tn,{children:[a(F,{onClick:e.cancel,size:"sm",
variant:"ghost",children:"Cancel"},"no"),a(rr,{},"fill"),a(F,{disabled:!!e.blocked,onClick:e.agree,size:"sm",variant:"default",children:"Install anyway"},"yes")]},"f")];case"failed":return[a(Mn,{title:"\
Couldn't update",onClose:t},"h"),a("div",{className:"cs-upd-body",children:Ic(`${e.error??"The update did not finish."} Nothing was changed${e.version?`; you are still on ${e.version}`:""}.`)},"b"),a(
Tn,{children:[r,a(rr,{},"fill"),a(F,{disabled:!!e.blocked,onClick:e.start,size:"sm",variant:"default",children:"Try again"},"again")]},"f")];case"partial":return[a(Mn,{title:"Almost there",onClose:t},
"h"),a("div",{className:"cs-upd-body",children:Ic(`The new version is installed, but ${String(e.error??"its last steps did not finish").replace(/\.$/,"")}. Finish the update to load it everywhere.`)},
"b"),a(ji,{text:e.blocked},"w"),a(Tn,{children:[r,a(rr,{},"fill"),a(F,{disabled:!!e.blocked,onClick:e.finish,size:"sm",variant:"default",children:"Finish update"},"finish")]},"f")];case"restart":return[
a(Mn,{title:"Almost done",onClose:t},"h"),a("div",{className:"cs-upd-body",children:Ic(`The new version is installed. ${e.restartAdvice} to finish loading it; until then hermretro keeps working.`)},"b"),
a(Tn,{children:[a(rr,{},"fill"),a(F,{onClick:t,size:"sm",variant:"default",children:"Got it"},"ok")]},"f")];case"done":return[a(Mn,{title:"You’re on",accent:e.version,onClose:t},"h"),a(zi,{releases:e.
installedNotes},"n"),a(Tn,{children:[f("span",{className:"cs-upd-ok",children:[a(z,{name:"check",size:13}),"Ready to use"]},"ok"),a(rr,{},"fill"),a(F,{onClick:t,size:"sm",variant:"default",children:"D\
one"},"done")]},"f")];default:return[a(Mn,{title:"A new version",accent:"is ready",onClose:t,...n},"h"),a(zi,{releases:e.notes},"n"),e.notes.length?null:f(F,{className:"cs-upd-link",onClick:e.whatsNew,
size:"sm",variant:"link",children:["What's new",a(z,{name:"link-external",size:12})]},"new"),a(ji,{text:e.blocked},"w"),a(Tn,{children:[a(F,{onClick:e.queued?e.cancel:t,size:"sm",variant:"ghost",children:e.
queued?"Cancel":"Later"},"later"),a(rr,{},"fill"),a(_c,{update:e},"go")]},"f")]}}o(EN,"content");var KN='button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';function Yv({
update:e}){let{open:t,phase:n,setOpen:r}=e,s=n!=="updating",i=o(()=>r(!1),"close"),l=L(null),c=t&&!(n==="idle"&&!e.ready);return D(()=>{if(!c)return;let d=document.activeElement,p=o(()=>[...l.current?.
querySelectorAll(KN)??[]],"inside");(p()[0]??l.current)?.focus();let u=o(h=>{if(h.key!=="Tab")return;let m=p();if(!m.length){h.preventDefault();return}let g=m.indexOf(document.activeElement),b=h.shiftKey?
g<=0?m.length-1:g-1:g===-1||g===m.length-1?0:g+1;h.preventDefault(),m[b].focus()},"tab");return window.addEventListener("keydown",u,!0),()=>{window.removeEventListener("keydown",u,!0),d?.focus?.()}},[
c]),D(()=>{if(!c||!s)return;let d=o(p=>{p.key==="Escape"&&r(!1)},"escape");return window.addEventListener("keydown",d,!0),()=>window.removeEventListener("keydown",d,!0)},[c,s]),c?a("div",{className:"c\
s-upd-scrim",onPointerDown:o(d=>{s&&d.target===d.currentTarget&&i()},"onPointerDown"),children:a("div",{"aria-label":"hermretro update","aria-modal":"true",className:"cs-upd-dlg",ref:l,role:"dialog",tabIndex:-1,
children:EN(e,s?i:null)})}):null}o(Yv,"UpdateDialog");function Qv({maintain:e,running:t,ready:n,revision:r,enabled:s,blocked:i,busy:l,phase:c,sampledAt:d,confirmInstallIdle:p,queryClient:u}){let h=L(null),[m,g]=B(0);return D(()=>{!e||!t||!n||!r||!s||i||l.
current||c!=="idle"||h.current===r||(h.current=r,l.current=!0,Xt(!0),(async()=>{let b=null;try{if(await p()){h.current=null;return}b=[W,"status"];let y=await e("maintain",{revision:r},315e3);b=["updat\
ed","current"].includes(y.result)?[W]:null}catch{h.current=null}finally{l.current=!1,Xt(!1),g(y=>y+1),b&&u.invalidateQueries({queryKey:b})}})())},[t,n,r,d,i,c,e,s]),m}o(Qv,"useMaintenance");function Vv(e){let t=/^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(e??"").trim());return t?t.slice(1).map(Number):null}o(Vv,"parts");function Jv(e,t){let[n,r]=[Vv(e),Vv(t)];if(!n||!r)return!1;let s=n.findIndex(
(i,l)=>i!==r[l]);return s!==-1&&n[s]>r[s]}o(Jv,"isNewer");function yu(e,t,n=null){return(Array.isArray(e)?e:[]).filter(r=>Jv(r.version,t)&&(!n||!Jv(r.version,n)))}o(yu,"releasesBetween");var Dc=30*6e4,CN=15*6e4,NN=5e3,BN=o(e=>`The game tools are being installed. You can ${e} when that finishes.`,"installingSentence"),Xv="updateLater";function wu(e){let t=ze(e,sn);return t&&typeof t=="\
object"?t:null}o(wu,"pendingUpdate");function RN(e){let t=ze(e,Nr);return t&&Ke(e,Nr,null),t&&Date.now()-Number(t.at??0)<CN?t:null}o(RN,"takeMarker");function MN(e,t){return t?"The game tools are bein\
g installed. The update starts as soon as that finishes.":e.length===1?`"${e[0]}" is building. The update starts as soon as it finishes.`:`Games are being built in ${e.length} chats. The update starts\
 as soon as they finish.`}o(MN,"queuedSentence");var vu={hermes:"Restart Hermes",app:"Quit and reopen Hermes"};function Zv({ctx:e,status:t,running:n,installing:r=!1,installError:s=null,confirmInstallIdle:i,
maintain:l}){let c=Te(),d=t.data?.plugin?.installed_in??null,p=d&&!d.linked?d.profile??null:null,u=t.data?.plugin?.version??null,h=ve({queryKey:[W,"plugin-update",p],queryFn:o(async()=>{let j=await bp(
d);return j?{target:j,row:hx(await Qt(j,"plugins.manage",{action:"list"},6e4))}:{target:null,row:null}},"queryFn"),enabled:n&&!!p,refetchInterval:Dc,staleTime:Dc/2,refetchOnWindowFocus:!1,retry:!1}),m=ve(
{queryKey:[W,"releases"],queryFn:o(async()=>(await Pt(ym,{},3e4)).data,"queryFn"),enabled:n&&!!p,refetchInterval:Dc,staleTime:Dc/2,refetchOnWindowFocus:!1,retry:!1}),[g,b]=B(()=>{let j=RN(e);if(j)return{
phase:j.restart?"restart":"done",step:0,announce:!!j.restart,restartFor:"hermes",from:j.from??null};let U=wu(e);return U?{phase:"partial",step:0,error:U.error??null}:{phase:"idle",step:0}}),[y,x]=B(()=>g.
phase==="done"),[k,w]=B(()=>ze(e,Xv)),v=!!t.data?.restart_needed,E=L(!1),A=L({tried:!1,after:-1}),C=!!(t.data?.profile?.is_studio||t.data?.profile?.studio?.exists);D(()=>{g.announce&&I.notify({kind:"w\
arning",message:`hermretro was updated. ${vu.hermes} to finish loading it.`})},[]);let M=h.data?.row??null,R=h.data?.target??null,K=m.data?.ok?m.data.releases:[],S=yu(K,u),_=S[0]?.version??null,T=!!R&&
(M?.update_available===!0||S.length>0&&!!M&&!M.pinned_sha),N=M?.update_target??null,P=!!(k&&(_&&k.version===_||N&&k.target===N||!_&&!N&&k.version===null)),G=n&&v&&!!d&&!d.linked,O=ve({queryKey:[W,"upd\
ate-busy"],queryFn:o(async()=>an(await kl(C)),"queryFn"),enabled:n&&(T&&g.phase==="idle"||g.phase==="partial"||G),refetchInterval:NN,retry:!1}),q=g.raced&&(O.dataUpdatedAt??0)>g.racedAt,$=!q&&g.raced||
(Array.isArray(O.data)?O.data:[]);D(()=>{q&&b(j=>({...j,raced:void 0,racedAt:void 0}))},[q]);let J=o(j=>r?BN(j):s||($.length?fs($,j):null),"blockedFor"),H=J("update"),ee=Qv({maintain:l,running:n,ready:T,
revision:N??_,blocked:H,busy:E,phase:g.phase,enabled:!v&&t.data?.auto_update&&!d?.linked&&!M?.pinned_sha&&Array.isArray(O.data),sampledAt:O.dataUpdatedAt,confirmInstallIdle:i,queryClient:c}),V=o(()=>{
let j={version:_,target:N};w(j),Ke(e,Xv,j)},"later"),Q=o(async(j={})=>{if(E.current||!R)return;if(x(!0),H){s||b(ge=>({...ge,queued:j}));return}E.current=!0,Xt(!0),b({phase:"updating",step:0});let U=!!wu(
e),X;try{let ge=null;try{ge=await kl(C)}catch(be){X={kind:"failed",error:`Could not reach the hermretro profile (${String(be?.message??be)})`}}X??=await El({install:R,studio:ge,options:j,resume:U,busy:o(
()=>an(ge),"busy"),confirmInstallIdle:i,onStep:o(be=>b(We=>({...We,step:be})),"onStep"),onWaiting:o(be=>b(We=>({...We,waiting:be})),"onWaiting"),installed:o(()=>Ke(e,sn,{at:Date.now(),error:null}),"in\
stalled"),refused:o(()=>Ke(e,sn,null),"refused"),remember:o(be=>{Ke(e,sn,null),Ke(e,Nr,{...be,from:u})},"remember")})}finally{E.current=!1,Xt(!1)}c.invalidateQueries({queryKey:[W]}),X.kind==="partial"||
wu(e)&&["failed","blocked"].includes(X.kind)?(Ke(e,sn,{at:Date.now(),error:X.error??null}),b({phase:"partial",step:0,error:X.error??null})):X.kind==="updated"?b({phase:X.restart||!X.pageRefreshed?"res\
tart":"done",step:2,restartFor:X.restart?"hermes":"app",from:u}):X.kind==="current"?(b({phase:"idle",step:0}),x(!1),V(),I.notify({kind:"success",message:"hermretro is already up to date."})):X.kind===
"busy"?b(ge=>({phase:U?"partial":"idle",step:0,error:U?ge.error??null:null,queued:U?!1:j,raced:X.chats,racedAt:O.dataUpdatedAt??0})):X.kind==="review"?b({phase:"review",step:0,review:X}):b({phase:"fai\
led",step:0,error:X.error})},"start"),oe=o(async()=>{if(E.current)return;E.current=!0,Xt(!0),b({phase:"updating",step:1});let j;try{let U=null;try{let se=Pe();U=await kl(C)??{...se.discovery.selection,
owner:se}}catch(se){j={kind:"failed",error:`Could not reach the hermretro profile (${String(se?.message??se)})`}}let X=await bp(d);!j&&!X&&p&&p!==Ee&&(j={kind:"failed",error:`Could not reach the ${p} \
profile, where hermretro is installed`}),j??=await Kl({install:X,studio:U,busy:o(()=>an(U),"busy"),confirmInstallIdle:i,loadedNow:o(()=>Ke(e,Nr,{result:"updated",restart:!1,at:Date.now(),from:u}),"loa\
dedNow")})}finally{E.current=!1,Xt(!1)}(j.kind!=="reloaded"||!j.pageRefreshed)&&Ke(e,Nr,null),j.kind==="busy"?(A.current={tried:!1,after:Date.now()},b({phase:"idle",step:0})):j.kind==="failed"?b({phase:"\
partial",step:0,error:j.error,reloadOnly:!0}):b({phase:j.kind==="reloaded"&&j.pageRefreshed?"done":"restart",step:2,restartFor:j.kind==="restart"?"hermes":"app",from:u}),c.invalidateQueries({queryKey:[
W]})},"reload"),le=G&&["idle","failed"].includes(g.phase)&&Array.isArray(O.data)&&(O.dataUpdatedAt??0)>A.current.after&&!J("reload");D(()=>{v||(A.current={tried:!1,after:-1})},[v]),D(()=>{le&&!A.current.
tried&&!E.current&&(A.current={...A.current,tried:!0},oe())},[le,ee]),D(()=>{g.queued&&g.phase==="idle"&&!H&&!E.current&&Q(g.queued)},[g.queued,g.phase,H]);let re=g.phase,Re=o(()=>b(j=>j.phase==="done"?
{phase:"idle",step:0}:j),"finished");return{visible:re!=="idle"||T,ready:T,card:T&&re==="idle"&&!g.queued&&!y&&!P,checked:!!M,linked:!!d?.linked,phase:re,step:g.step,blocked:g.queued&&H&&!s?MN($,r):H,
queued:!!g.queued,queueable:!s,waiting:g.waiting??null,error:g.error??null,review:g.review??null,version:u,latest:_,notes:S,installedNotes:g.from?yu(K,g.from,u):K.filter(j=>j.version===u),restartAdvice:vu[g.
restartFor]??vu.hermes,open:y,setOpen:o(j=>{x(j),j||Re()},"setOpen"),start:o(()=>{Q()},"start"),finish:o(()=>{g.reloadOnly?oe():Q()},"finish"),agree:o(()=>{Q(g.review?.retry??{})},"agree"),cancel:o(()=>{
b({phase:"idle",step:0}),x(!1)},"cancel"),later:V,whatsNew:o(()=>{e.os?.openExternal?.(ts.releases)},"whatsNew"),openPlugins:o(()=>I.navigate(Bo),"openPlugins")}}o(Zv,"usePluginUpdate");function Au(e,t,n=null){let r=e==="build";return{page:e,visit:t,buildSelection:r?n:null,buildPending:[],buildPlayer:r?Hm():null}}o(Au,"pageVisit");function e1({ctx:e}){let[t,n]=B({fast:!0,pollDoctor:!1}),
r=vp(),s=Om({...t,enabled:r.state==="ready"||r.state==="arrival"});return a(ci.Provider,{value:s.backend==="ok",children:a(sa.Provider,{value:s.canOpenPlayer,children:a(TN,{ctx:e,backendState:s,setPolling:n,
flow:r})})})}o(e1,"StudioPage");function TN({ctx:e,backendState:t,setPolling:n,flow:r}){let s=Te(),[i,l]=hi(e),[c,d]=B(()=>{let ke=ze(e,"page","build");return Au(Yw(ke)?ke:"build",0)}),p=c.page,{backend:u,
canOpenPlayer:h,doctor:m,gateway:g,isCurrentGateway:b,status:y,statusKey:x}=t,k=y.isFetching||m.isFetching,w=u==="ok",v=gi({backend:u,doctor:m,memory:i,status:y}),E=pt(),A=w?y.data.via_profile??null:null,
C=w?!A&&!!y.data.profile?.is_studio:null;me(()=>{C!==null&&Cm(E,C)},[E,C]);let M=L(null);(M.current===null||y.data&&!y.isFetching)&&(M.current=$w(y.data));let R=Qw(M.current),K=R.find(ke=>ke.id===p)??
R[0],S=K.id,_=ce(()=>S===p?c:Au(S,c.visit+1),[S,p,c]);me(()=>{w&&_!==c&&d(ke=>ke===c?_:ke)},[w,_,c]);let{buildSelection:T,buildPending:N,buildPlayer:P,visit:G}=_,O=ye(ke=>{d(Xe=>Xe.page==="build"&&Xe.
visit===G?ke(Xe):Xe)},[G]),q=ye(ke=>{O(Xe=>Xe.buildSelection===ke?Xe:{...Xe,buildSelection:ke})},[O]),$=o(ke=>{O(Xe=>({...Xe,buildPending:ke(Xe.buildPending)}))},"changeBuildPending"),J=!!y.data?.hardware_enabled,
H=w&&(!!m.data||m.isError),ee=r.state!=="ready"&&!r.reconciling,V=v.find(ke=>ke.id==="toolchain"),Q=w&&V?.state==="todo",oe=r.state==="ready"&&w,le=fp({ctx:e,enabled:oe,polling:oe&&Q}),re=Zv({ctx:e,installing:le.
starting||le.busy,installError:le.updateBlock,confirmInstallIdle:le.confirmIdle,maintain:r.request,running:oe,status:y}),Re=Zr(w?mt:null);$v({doctor:m,install:le,setPolling:n,studioActive:oe,toolchainStep:V});
let j=o((ke,Xe=null)=>{if(!R.some(Fr=>Fr.id===ke))return;let $i=o(()=>{d(Fr=>ke===Fr.page&&Xe===null?Fr:Au(ke,Fr.visit+1,Xe)),Ke(e,"page",ke)},"visitPage");P&&(ke!==p||Xe!==null)?P.leave($i):$i()},"go"),
U=L(j);U.current=j,D(()=>Gm((ke,Xe)=>U.current(ke,Xe)),[]),D(()=>{r.state==="arrival"&&U.current("build","new")},[r.state]);let X=o(()=>qv(s,y,b),"refresh"),se=o(()=>{l({hardwareWanted:!0}),I.navigate(
No)},"setUpDevice"),ge=Ov({backend:u,canOpenPlayer:h,status:y,page:S,buildPlayer:P}),{pageLive:be,frameRef:We,readMetadata:Ae,retainingBuild:Ie,actionsReady:Je,canUseBackend:qe,canHandoff:je,canMovePlayer:lt}=ge,
[et,At]=B(!1),ne=String(te(na).id),we=Kc(e),de=hp({canUseBackend:qe,ready:Je,scope:ge.metadataScope,onSignedIn:X}),ie=Ap(e,kp,aa(y.data?.doctorTarget?.route??null,h)),ue=jv({...ge,canOpenPlayer:h,ctx:e,
gated:ee,go:j,isCurrentGateway:b,optionsOpen:et,page:S,running:w}),st=Ie||!w&&ue.playerVisible,Ge={ambientStudio:!!C,ctx:e,page:S,go:j,refresh:X,refreshing:k,backend:u,doctor:m,gateway:g,status:y,viaProfile:A,
install:le,pluginUpdate:re,hardwareOn:J,setUpDevice:se,buildSelection:T,buildPending:N,buildPlayer:P,retainingBuild:Ie,changeBuildPending:$,selectBuild:q,games:ue.shelf,gameList:ue.gameList,libraryError:ue.
libraryError,gamesChanged:o(()=>{s.invalidateQueries({queryKey:[W,"games"]})},"gamesChanged"),play:ue.play,player:{game:ue.game,gameError:ue.gameError,query:ue.player,focused:ue.bridge.focused,rebuilt:ue.
rebuilt,capturesOpen:ue.capturesOpen,ask:ue.ask,fullScreen:o(()=>{ue.stageRef.current?.requestFullscreen?.()?.catch?.(()=>{})},"fullScreen"),later:o(()=>ue.setDismissed(ue.currentBuild),"later"),reload:o(
()=>ue.setEmu(ke=>({id:ue.game.id,reload:ke.reload+1})),"reload"),refresh:o(()=>{X(),ue.setEmu(ke=>({id:ke.id,reload:ke.reload+1}))},"refresh"),toggleCaptures:o(()=>ue.setCapturesOpen(ke=>!ke),"toggle\
Captures")}},Ue=!ee&&(w||st),Vt=w?null:a(gv,{backend:u,gateway:g,onRefresh:X,refreshing:k,status:y},"off"),Ks=Ue?a(ss.Provider,{value:{key:ge.playerTarget,actionsReady:Je,canUseBackend:qe},children:a(
_v,{page:K,shell:Ge},S)},"page"):ee?a(wp,{flow:r},"first-run"):Vt,zt=ee?"cs-fr-pad":Ue?K.pad??null:null,Ao=w&&H&&!ee?v.find(ke=>!ke.hardware&&!ke.complete):null,Cs=Ue&&K.OverPlayer?a(K.OverPlayer,{shell:Ge},
"over"):null,Ui=ue.showPlayerStage||ue.frameKey?be?a(Er,{ctx:e,frameKey:ue.frameKey,frameRef:We,game:ue.game,gameError:ue.gameError,onLoad:ue.onFrameLoad,player:ue.player,ready:ue.bridge.frame.ready,stageRef:ue.
stageRef,visible:ue.playerVisible,over:Cs},"player"):ue.onEmulator?a(os,{onBring:o(()=>Gt("page"),"onBring"),where:"Playing beside the chat"},"player"):null:null;return a(Ru,{className:"h-full",style:{
height:"100%"},children:f("div",{className:"cs-page","data-page":S,"data-first-run-handoff":r.arrived||void 0,inert:r.reconciling||void 0,style:{visibility:r.reconciling?"hidden":void 0,"--cs-hermes":`\
url("${iv.hermes}")`,"--cs-cart":Re?`url("${Re.cart}")`:void 0},children:[a(oc,{},"style"),!ee&&a(Hv,{update:re},"update-card"),!ee&&a(Yv,{update:re},"update-dialog"),a(Uv,{reset:we},"reset-run"),ee?null:
a(hv,{nav:{page:S,playing:!!(Ui&&ue.game&&ue.player.data?.url)},onGo:o(ke=>{At(!1),j(ke)},"onGo"),onRefresh:X,options:{open:et,toggle:o(()=>At(ke=>!ke),"toggle")},pages:R,update:re,viaProfile:A},"nav"),
f("div",{className:["cs-pad",zt,!ee&&et?"cs-opt-open":null].filter(Boolean).join(" "),children:[a(pv,{ctx:e},"background"),!ee&&et?a(Pv,{ctx:e,onClose:o(()=>At(!1),"onClose"),studio:{games:ue.gameList,
read:Ae,ready:Je,scope:ge.metadataScope,status:y.data,statusKey:x,steps:v,updateSetup:l,deviceSoftware:ie,reset:we}},ne):null,Ao?a(gp,{step:Ao,profile:y.data?.profile,signIn:de},"repair"):null,Ks,ee?null:
Ui,!ee&&zt&&je&&ue.selected&&K.BelowPlayer?a(K.BelowPlayer,{shell:Ge,canMovePlayer:lt},"side"):null,!ee&&st?Vt:null,zt?null:a(wg,{ctx:e},"foot")]},"pad")]})})}o(TN,"StudioContents");var zne={id:W,name:"hermretro",register(e){Dm(e),Vw(e),e.registerSettingsPage?.({id:"settings",title:"hermretro",icon:"game",render:o(()=>a(ov,{ctx:e}),"render")}),e.registerMany([{id:"page",area:Nu,data:{
path:Co},render:o(()=>a(e1,{ctx:e}),"render")},{id:"nav",area:Tu,order:60,data:{codicon:"game",label:"HermRetro",path:Co}},{id:"open",area:Cu,data:{id:`${W}.open`,label:"hermretro: Open",keywords:["ch\
romatic","modretro","game boy","gbc","gb studio","rom","cartridge"],run:o(()=>I.navigate(Co),"run")}}])}};export{zne as default};
