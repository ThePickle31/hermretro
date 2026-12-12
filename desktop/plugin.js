/**
 * hermretro — Hermes Desktop half. GENERATED FILE, do not edit.
 * Source: page/ (one folder per page). Rebuild: node tools/bundle/bundle.mjs
 * Minified ESM (functions and classes keep their names); imports only @hermes/plugin-sdk, react and react/jsx-runtime.
 * Shows provider logos from art/providers/, asked of the backend and not embedded: each belongs to its company, is
 * used only to name its provider and is not covered by the MIT licence; its source is in page/shared/art/providers/index.js.
 * build: esbuild 0.28.2
 * sources: sha256 8c31f320906f7c45da986f094973be008698e441802c0cbc1b6231db00afbf8a
 * body: sha256 dd29ac4a51c032572da854dde096114b11ee1df35ad2693eb26474ed8a95ca79
 */
var u1=Object.defineProperty;var o=(e,t)=>u1(e,"name",{value:t,configurable:!0});import{atom as fe,Button as z,Codicon as L,CopyButton as Ui,Dialog as Mt,DialogContent as Tt,DialogFooter as Pt,DialogHeader as gt,DialogTitle as bt,host as I,Input as Wi,ListRow as Nu,MessageTextContent as Ks,
PALETTE_AREA as Cu,randomUuid as Ur,ROUTES_AREA as Bu,SandboxedFrame as Ru,ScrollArea as Mu,SegmentedControl as Tu,SIDEBAR_NAV_AREA as Pu,Tip as xt,useQuery as Ae,useQueryClient as De,useTheme as _u,useValue as ee}from"@hermes/plugin-sdk";
import{createContext as $t,createElement as UC,memo as rr,useCallback as Se,useContext as ze,useEffect as D,useId as $i,useLayoutEffect as ue,useMemo as ae,useRef as G,useState as B,useSyncExternalStore as Iu}from"react";
import{Fragment as qi,jsx as a,jsxs as f}from"react/jsx-runtime";function m1(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown page event "${r}": declare it in the owning page's index.js (events: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`page event "${r}" is declared by both ${e.get(r).owner} and ${s}: one page owns each event`);e.set(r,{owner:s,doc:i})},declared:o(()=>new Map(e),"declared"),on(r,s){n(r);let i=t.
get(r)??new Set;return t.set(r,i),i.add(s),()=>i.delete(s)},emit(r,s){n(r);for(let i of[...t.get(r)??[]])try{i(s)}catch(l){console.error(`[hermretro] a listener of "${r}" failed:`,l)}}}}o(m1,"createEv\
ents");var Ns=m1(),Eo=o((e,t)=>Ns.on(e,t),"on"),Rn=o((e,t)=>Ns.emit(e,t),"emit");function cn(){let e;function t(n){for(let r of n.splice(0))try{r()}catch{}}return o(t,"stopAll"),(n,r)=>{let s=e,i=[];e=
i,s&&t(s);let l=o(()=>e===i,"active");return n.onDispose?.(()=>{l()&&(e=null,t(i),r?.())}),{active:l,add(c){typeof c=="function"&&i.push(c)}}}}o(cn,"createRegistration");var W="hermretro",Ko="/hermretro",vt="demo",Hi={id:vt,title:"Hello Color",kind:"gbdk",note:"ModRetro example"},Ke="hermretro",Du=`hermes plugins enable ${W}`,No=`/settings?tab=plugins&agent=${W}&profi\
le=${Ke}`,Yi="/settings?tab=providers",Co=`/capabilities?tab=plugins&plugin=${W}`,pe="HermRetro";var he=Object.freeze({asset:`plugin.${W}.asset`,asset_info:`plugin.${W}.asset_info`,asset_restore:`plugin.${W}.asset_restore`,assets:`plugin.${W}.assets`,benchmark:`plugin.${W}.benchmark`,benchmark_batch_delete:`\
plugin.${W}.benchmark_batch_delete`,benchmark_compare:`plugin.${W}.benchmark_compare`,benchmark_cover:`plugin.${W}.benchmark_cover`,benchmark_export:`plugin.${W}.benchmark_export`,benchmark_keep:`plug\
in.${W}.benchmark_keep`,benchmark_lineup_delete:`plugin.${W}.benchmark_lineup_delete`,benchmark_lineup_save:`plugin.${W}.benchmark_lineup_save`,benchmark_play:`plugin.${W}.benchmark_play`,benchmark_prompt_delete:`\
plugin.${W}.benchmark_prompt_delete`,benchmark_prompt_save:`plugin.${W}.benchmark_prompt_save`,benchmark_rate:`plugin.${W}.benchmark_rate`,benchmark_run:`plugin.${W}.benchmark_run`,benchmark_run_start:`\
plugin.${W}.benchmark_run_start`,benchmark_run_stop:`plugin.${W}.benchmark_run_stop`,benchmark_runs:`plugin.${W}.benchmark_runs`,benchmark_setup_save:`plugin.${W}.benchmark_setup_save`,benchmark_timeline:`\
plugin.${W}.benchmark_timeline`,benchmark_transcript:`plugin.${W}.benchmark_transcript`,build:`plugin.${W}.build`,build_restore:`plugin.${W}.build_restore`,builds:`plugin.${W}.builds`,capture_image:`p\
lugin.${W}.capture_image`,captures:`plugin.${W}.captures`,device_install:`plugin.${W}.device_install`,doctor:`plugin.${W}.doctor`,first_run:`plugin.${W}.first_run`,game_build_status:`plugin.${W}.game_\
build_status`,game_delete:`plugin.${W}.game_delete`,game_go_back:`plugin.${W}.game_go_back`,game_image:`plugin.${W}.game_image`,game_inspect:`plugin.${W}.game_inspect`,game_install:`plugin.${W}.game_i\
nstall`,game_jobs:`plugin.${W}.game_jobs`,game_thumb:`plugin.${W}.game_thumb`,game_update:`plugin.${W}.game_update`,game_updates:`plugin.${W}.game_updates`,games:`plugin.${W}.games`,install:`plugin.${W}\
.install`,page_art:`plugin.${W}.page_art`,player:`plugin.${W}.player`,plugin_setting:`plugin.${W}.plugin_setting`,presentations:`plugin.${W}.presentations`,releases:`plugin.${W}.releases`,remove_tools:`\
plugin.${W}.remove_tools`,reset:`plugin.${W}.reset`,reset_plan:`plugin.${W}.reset_plan`,skins_folder:`plugin.${W}.skins_folder`,status:`plugin.${W}.status`,studio_claude_sign_in:`plugin.${W}.studio_cl\
aude_sign_in`,studio_profile:`plugin.${W}.studio_profile`}),Ou=he.asset,Gu=he.asset_info,Qi=he.asset_restore,Fu=he.assets,Lu=he.benchmark,zu=he.benchmark_batch_delete,ju=he.benchmark_compare,Uu=he.benchmark_cover,
Wu=he.benchmark_export,$u=he.benchmark_keep,qu=he.benchmark_lineup_delete,Hu=he.benchmark_lineup_save,Yu=he.benchmark_play,Qu=he.benchmark_prompt_delete,Vu=he.benchmark_prompt_save,Ju=he.benchmark_rate,
Xu=he.benchmark_run,Vi=he.benchmark_run_start,Zu=he.benchmark_run_stop,em=he.benchmark_runs,tm=he.benchmark_setup_save,nm=he.benchmark_timeline,Oc=he.benchmark_transcript,rm=he.build,om=he.build_restore,
sm=he.builds,im=he.capture_image,am=he.captures,lm=he.device_install,Cs=he.doctor,Mn=he.first_run,cm=he.game_build_status,Bs=he.game_delete,dm=he.game_go_back,pm=he.game_image,um=he.game_inspect,mm=he.
game_install,fm=he.game_jobs,hm=he.game_thumb,Gc=he.game_update,gm=he.game_updates,bm=he.games,Tn=he.install,xm=he.page_art,Pn=he.player,ym=he.plugin_setting,Ji=he.presentations,wm=he.releases,Rs=he.remove_tools,
vm=he.reset,Fc=he.reset_plan,Am=he.skins_folder,At=he.status,km=he.studio_claude_sign_in,Xi=he.studio_profile;var f1=cn(),Wr,h1=0,Zi,_t=fe(0),ea=fe(0),Bo=new Map,_n=new Map;function Sm(e=null,t=0,n=!1){return{selection:e,scannedAt:t,ambientStudio:n,scan:null,adoption:null}}o(Sm,"newDiscovery");function Ro(){try{
return I.state.profile?.get?.()??null}catch{return null}}o(Ro,"activeProfile");var or=o(()=>I.activeConnectionId?.()??I.state.connectionId?.get()??null,"ambientConnection");function Oe(){let e=or(),t=Ro();
if(Wr?.connectionId!==e||Wr?.profile!==t){let n=Wr,r=JSON.stringify([e,t]);if(n){let s=n.discovery.selection;n.connectionId&&s?.route?.connectionId===n.connectionId?Bo.set(n.key,s):Bo.delete(n.key)}Wr=
{connectionId:e,profile:t,key:r,id:++h1,stamp:Symbol(),discovery:Sm(Bo.get(r))},n&&Zi?.(n)}return Wr}o(Oe,"routingVisit");var ra={get:Oe,listen(e){let t=I.state.connectionId?.listen?.(e),n=I.state.profile?.
listen?.(e);return()=>{t?.(),n?.()}}};function Em(e,t){Zi=t;let n=f1(e,()=>{let r=Wr;Wr=void 0,Zi=void 0,Bo.clear();for(let{pending:s}of _n.values())for(let i of s)i();_n.clear(),r&&t(r)});n.add(I.state.
connectionId?.listen?.(Oe)),n.add(I.state.profile?.listen?.(Oe))}o(Em,"watchRouting");var dt=o(()=>Oe().discovery,"currentRouting");function Km({owner:e=Oe(),rescan:t=!1}={}){if(e!==Oe())return null;let{
ambientStudio:n,scannedAt:r}=e.discovery;return e.discovery=Sm(null,t?0:r,n),Zi?.(e),e.discovery}o(Km,"forgetRoute");var Lc=o((e,t)=>JSON.stringify([e??"local",t]),"routeKey"),ta=o((e,t)=>Lc(t?.connectionId??
e.connectionId,He(t)??e.profile),"targetRouteKey"),na=o((e,t)=>(_n.get(e)?.deletedAt??0)>t,"deletedAfter"),pn=o((e,t,n=0)=>!na(ta(e,t),n),"routeStillPresent");async function zc(e,t,n={},r,s=_t.get()){
let i=ta(e,t),l=o(()=>!na(i,s),"stillPresent");if(!l())return{stillPresent:l,revision:s};let c=_n.get(i)??{deletedAt:0,pending:new Set};_n.set(i,c);let{promise:d,resolve:p}=Promise.withResolvers();c.pending.
add(p);let u;try{let h=t?I.requestProfile(t,At,n,r):I.request(At,n,r);u=await Promise.race([h,d])}catch(h){if(l())throw h}finally{c.pending.delete(p),!c.deletedAt&&!c.pending.size&&_n.get(i)===c&&_n.delete(
i)}return{data:u,stillPresent:l,revision:s}}o(zc,"readRouteStatus");function Nm(e,t){let n=Oe(),r=Lc(t?.connectionId??e.connectionId,He(t)??Ke),s=_n.get(r)??{deletedAt:0,pending:new Set};s.deletedAt=_t.
get()+1,_n.set(r,s);let i=o((c,d)=>c?.route&&Lc(c.route.connectionId??d,c.profile)===r,"matches");for(let[c,d]of Bo)i(d)&&Bo.delete(c);let l=n.discovery;i(l.selection,n.connectionId)&&(l.selection=null),
l.scannedAt=0;for(let c of s.pending)c();_t.set(s.deletedAt)}o(Nm,"forgetDeletedStudio");var dn=class extends Error{static{o(this,"StudioProfileMissing")}constructor(){super("The hermretro profile is \
not set up. Open HermRetro to repair it."),this.code="STUDIO_PROFILE_MISSING"}};function Cm(e,t){let n=!!t;e.ambientStudio!==n&&(e.ambientStudio=n,ea.set(ea.get()+1))}o(Cm,"setAmbientStudio");function pt(){
let{selection:e,ambientStudio:t}=dt();return e?.profile===Ke?e:t||Ro()===Ke?{route:null,profile:null}:null}o(pt,"studioTarget");var Bm=3e4;function He(e){return typeof e=="string"?e:e?.targetProfile??
e?.profile??null}o(He,"routeProfile");async function g1(e,t){if(typeof I.profileRoutes!="function"||typeof I.requestProfile!="function")return[];let n=await I.profileRoutes().catch(()=>[])??[];if(!t())
return[];let r=o(s=>+(He(s)===Ke)*2+ +(!!e.connectionId&&s?.connectionId===e.connectionId),"rank");return[...n].sort((s,i)=>r(i)-r(s))}o(g1,"profileRoutes");async function*Rm(e,t,n){let r=_t.get(),s=new Set;
for(;t();){let i=_t.get(),l=await g1(e,t),c=n?l.filter(d=>He(d)===Ke):l.filter(d=>(d?.profile??He(d))!==e.profile||e.connectionId&&d?.connectionId&&d.connectionId!==e.connectionId);for(let d of c){if(!t())
return;let p=ta(e,d);if(!s.has(p)){s.add(p);try{let{data:u,stillPresent:h}=await zc(e,d,{},void 0,r),m=n?u?.ok&&u.profile?.is_studio:u&&typeof u=="object"&&"ok"in u;h()&&m&&(yield{data:u,route:d,profile:He(
d),stillPresent:h,revision:r})}catch{}if(n&&!na(p,r))return}}if(!c.some(d=>na(ta(e,d),i)))return}}o(Rm,"probeRoutes");async function jc(e){let{value:t}=await e.next();if(!t)return null;let n;return{...t,
resume:o(()=>n??=jc(e),"resume")}}o(jc,"nextCandidate");function Mm(e,t){return jc(Rm(e,t,!1))}o(Mm,"findRoute");function Tm(e,t){return jc(Rm(e,t,!0))}o(Tm,"readStudioRoute");var ia=$t(()=>!0);function me(e){let t=String(e?.message??e??""),n=e?.code===-32601||/-32601|unknown method|method not found/i.test(t);return{message:t,notLoaded:n}}o(me,"describeRequestError");var Pm=fe(
null);function Im(e,t){return e?{route:e,profile:t,connectionId:e.connectionId??null}:{route:null,profile:Ro(),connectionId:or()}}o(Im,"backendTarget");async function Uc(e,t,n,r,s=null,i=null){let l=Im(
s,i);return t===At?{...await zc(e,s,n,r),profile:i,target:l}:{data:s?await I.requestProfile(s,t,n,r):await I.request(t,n,r),profile:i,target:l}}o(Uc,"requestBackend");function It(e,t={},n){let r=Oe(),
s=r.discovery;return Dm(r,s,()=>dt()===s,e,t,n)}o(It,"callBackend");function _m(e,t){let n=t.then(r=>(!r&&e.scan===n&&(e.scan=null),r));e.scan=n}o(_m,"keepFallbackProbe");async function b1(e,t,n,r){for(;!t.
selection?.route&&n();){if(!t.scan){if(Date.now()-t.scannedAt<Bm)return;t.scannedAt=Date.now(),_m(t,Mm(e,()=>dt()===t))}let s=t.scan,i=await s;if(!n()||!i||!t.scan)return;if(t.scan===s){if(!i.stillPresent()){
_m(t,i.resume());continue}t.selection===r&&(t.scan=null,t.selection={route:i.route,profile:i.profile});return}}}o(b1,"discoverFallback");async function Dm(e,t,n,r,s,i){let l=t.selection;if(l?.profile===
Ke)try{return await Uc(e,r,s,i,l.route,l.profile)}catch(d){if(!me(d).notLoaded||!n()||t.selection!==l)throw d;t.selection=null}let c=t.selection;try{let d=await Uc(e,r,s,i);return n()&&d.stillPresent?.()!==
!1&&(t.selection===c&&(t.selection=null),r===At&&d.data?.ok&&!t.selection?.route&&(t.scan=null)),d}catch(d){if(!me(d).notLoaded||!n()||!t.selection?.route&&(await b1(e,t,n,c),!n()))throw d;let p=t.selection;
if(!p?.route)throw d;try{return await Uc(e,r,s,i,p.route,p.profile)}catch(u){throw me(u).notLoaded&&n()&&t.selection===p&&(t.selection=null),u}}}o(Dm,"callDiscoveredBackend");async function x1(e,t,n){
let{data:r,profile:s,target:i,stillPresent:l,revision:c}=await Dm(e,t,n,At,{});if(!n())return null;if(l()&&r?.ok&&r.profile&&!r.profile.is_studio&&r.profile.studio?.installed&&t.selection?.profile!==Ke){
let p=t.adoption??={first:Tm(e,()=>dt()===t),waiters:0};p.waiters++;let u;try{for(u=await p.first;n()&&u&&!u.stillPresent();)u=await u.resume()}finally{p.waiters--,p.waiters===0&&(t.adoption=null)}if(!n())
return null;if(u?.stillPresent()&&(t.selection?.profile!==Ke&&(t.scan=null,t.selection={route:u.route,profile:Ke}),t.selection.route===u.route))return{data:{...u.data,via_profile:Ke,doctorTarget:Im(u.
route,Ke)},stillPresent:u.stillPresent,revision:u.revision}}let d=s?{...r,via_profile:s}:r;return{data:d?.ok?{...d,doctorTarget:i}:d,stillPresent:l,revision:c}}o(x1,"fetchStatus");var un=[W,"status"],
$r=[W,"doctor"],y1=cn(),oa;function Wc(e,t){return!t?.doctorTarget||pn(e,t.doctorTarget.route,t.routeRevision)}o(Wc,"statusTargetPresent");function $c(e,t){let n=e.discovery.selection;return n?.route?
!!t.route&&t.profile===n.profile&&(t.connectionId??e.connectionId)===(n.route.connectionId??e.connectionId):!t.route&&t.profile===e.profile&&t.connectionId===e.connectionId}o($c,"statusMatchesSelectio\
n");function Om(e){Em(e,n=>{oa?.cancelQueries({queryKey:un,predicate:o(({queryKey:r})=>r[3]===n.profile&&r[4]===n.connectionId,"predicate")})}),y1(e,()=>{oa=void 0}).add(_t.listen(()=>{oa?.invalidateQueries(
{queryKey:un,predicate:o(({queryKey:n,state:r})=>!Wc({profile:n[3],connectionId:n[4]},r?.data),"predicate")},{cancelRefetch:!1})}))}o(Om,"startBackend");function sa({client:e,queryKey:t,signal:n}){n.aborted||
e.cancelQueries({queryKey:t,exact:!0})}o(sa,"cancelQuery");async function w1(e,t,n){let r=Oe();if(r.profile!==t||r.connectionId!==n)return sa(e),null;let s=r.discovery,i=e.client.getQueryCache?.().find?.(
{queryKey:e.queryKey,exact:!0}),l=i?.promise,c=o(()=>dt()===s&&(!l||i.promise===l&&i.state.fetchStatus==="fetching"),"current");for(;c();){let d=await x1(r,s,c);if(!c()||!d)return null;if(d.stillPresent())
return d.data?.ok?(s.ambientStudio=!(d.data.via_profile??null)&&!!d.data.profile?.is_studio,{...d.data,routeVisit:r.stamp,routeRevision:d.revision}):d.data}return null}o(w1,"fetchStatusForQuery");async function Ms(e,t,n){
if(!t())return sa(e),null;try{let r=await n();return t()?r:null}finally{t()||sa(e)}}o(Ms,"fetchWhileCurrent");async function v1(e,t){if(e?.route)return I.requestProfile(e.route,Cs,{},6e4);if(!e)throw new Error(
"The toolchain profile is unavailable.");return Ms(t,()=>e.profile===Ro()&&e.connectionId===or(),()=>I.request(Cs,{},6e4))}o(v1,"fetchDoctor");function qc(e,t=Ro()){let n=e?.doctorTarget;return{queryKey:[
...$r,n?.profile??e?.via_profile??e?.profile?.name??t,n?.connectionId??null,e?.deps?.toolchain_root,e?.deps?.engine_root,e?.engine?.identity],queryFn:o(r=>v1(n,r),"queryFn"),staleTime:o(r=>r.state.status===
"success"&&r.state.data?.ok&&r.state.data.missing_required?.length===0?6e4:0,"staleTime"),retry:!1}}o(qc,"doctorQueryOptions");function A1(e,t,n){let r=o(({state:i})=>Math.max(i.dataUpdatedAt,i.errorUpdatedAt),
"settled"),s=e.getQueryCache().findAll({queryKey:un}).filter(({queryKey:i})=>i[3]===t&&i[4]===n).sort((i,l)=>r(l)-r(i))[0]?.state;return s?.status==="success"&&s.data?.ok?s.data:void 0}o(A1,"lastStatu\
s");function Gm({fast:e,pollDoctor:t,enabled:n=!0}){let r=De();D(()=>{oa=r},[r]);let s=ee(I.state.gateway);ee(I.state.connectionId??Pm),ee(I.state.profile??Pm),ee(_t);let i=Oe(),{connectionId:l,profile:c}=i,
d=ee(I.state.focusedSessionId),p=s==="open",u=o(()=>i===Oe(),"isCurrentGateway"),h=[...un,d??null,c,l],m=Ae({queryKey:h,queryFn:o(A=>w1(A,c,l),"queryFn"),enabled:n&&p,refetchInterval:e?4e3:3e4,staleTime:2e3,
placeholderData:o(()=>A1(r,c,l),"placeholderData"),retry:!1}),g=m.data,b=!!g?.ok,y=g?.doctorTarget,x=o(()=>u()&&n&&p&&b&&!m.isError&&Wc(i,g)&&(!y||$c(i,y)&&(g.routeVisit===i.stamp||!!y.route)),"canOpe\
nPlayer"),K=!!(y&&Wc(i,g)&&(y.route||y.connectionId===l&&y.profile===c)),w=Ae({...qc(m.data,c),enabled:n&&p&&b&&!m.isError&&K,refetchInterval:t?8e3:!1,refetchOnReconnect:!1,refetchOnWindowFocus:!1}),k="\
checking";return p?m.isError?k=me(m.error).notLoaded?"unavailable":"failed":m.data&&!m.data.ok?k="error":b&&(k="ok"):k="offline",{backend:k,canOpenPlayer:x,connected:p,doctor:w,gateway:s,isCurrentGateway:u,
status:m,statusKey:h}}o(Gm,"useBackend");async function ut(e,t={},n){let r=dt().selection?.route;return r?I.requestProfile(r,e,t,n):I.request(e,t,n)}o(ut,"callStudio");function aa(e,t){let n=Oe();return r=>n!==
Oe()||!t()?(sa(r),null):ut(Pn,{id:e},3e4)}o(aa,"studioPlayerRequest");async function Hc(e=ut,{catalog:t=!1}={}){let n=await e(bm,t?{summary:!0,catalog:!0}:{summary:!0});if(n?.ok!==!0||!Array.isArray(n.
games))throw new Error(n?.error||"The games list could not be read.");return n}o(Hc,"readGamesShelf");async function Fe(e,t={},n,r){let s=pt();if(!s)throw new dn;return s.route?r?I.requestProfile(s.route,
e,t,n,r):I.requestProfile(s.route,e,t,n):I.request(e,t,n)}o(Fe,"callStudioOnly");function Je(e,t){let{message:n,notLoaded:r}=me(e);return r?`This hermretro backend cannot ${t} yet. Update the plugin i\
n the profile it runs in.`:n||"Unknown error"}o(Je,"studioError");function $e(e,t,n=null){try{return e.storage.get(t,n)}catch{return n}}o($e,"stored");function Ne(e,t,n){try{return e.storage.set(t,n),!0}catch{return!1}}o(Ne,"remember");var Ts=null;function Fm(e){return Ts=e,()=>{Ts===e&&(Ts=null)}}o(Fm,"lendGo");async function Qc(e,t){try{return await I.composer.insertText(e,t,{mode:"block"})===!0}catch{return!1}}o(Qc,"insertText");
async function k1(e,t,n,r){let s=o(i=>new Promise(l=>e.setTimeout(l,i)),"sleep");for(let i of[150,250,400,600,900]){if(await s(i),!r())return!1;if(await Qc(t,n))return!0}return!1}o(k1,"insertWhenMount\
ed");function la(e,t){return{target:{profile:e?Ke:null,chatRoute:e},canUseBackend:t}}o(la,"studioChat");var Yc=o(()=>I.notify({kind:"success",message:"Prompt added to the composer"}),"promptAdded");async function Vc(e,t,{
fresh:n=!1,target:r=pt(),canUseBackend:s=o(()=>!0,"canUseBackend")}={}){if(!s())return;if(!r){let c=await e.os.writeClipboard(t).catch(()=>!1);I.notify({kind:"warning",message:`The hermretro profile i\
s not set up yet, so no chat can use this prompt. Open HermRetro to set up the studio${c?"; the prompt is copied":""}.`});return}let i=r.profile;if(!i&&!n){if(await Qc(null,t)){Yc();return}if(!s())return;
let c=I.state.focusedSessionId.get();if(c&&await Qc(c,t)){Yc();return}}if(!s())return;if(typeof I.newChat=="function")try{if(await(i?I.newChat(r.chatRoute??i):I.newChat()),await k1(e,"new",t,s)){Yc();
return}}catch{}if(!s())return;let l=await e.os.writeClipboard(t).catch(()=>!1);I.notify(l?{kind:"info",message:"Prompt copied — paste it into a chat to use it."}:{kind:"warning",message:"Could not r\
each a chat composer or the clipboard. Copy the prompt from the page."})}o(Vc,"sendPromptToChat");var kt=o(e=>!!e&&e.id!==vt&&e.source!==!0,"chatless");function mn(e,t,n=null,r=()=>!0){if(r()){if(t.id===
vt)return n?Vc(e,n,{fresh:!0,canUseBackend:r}):void 0;if(!kt(t)){if(n&&Rn("games.chatPromptRequested",{game:t,prompt:n}),Ts){Ts("build",t.id);return}Ne(e,"page","build")&&Ne(e,"buildSelected",t.id),I.
navigate(Ko)}}}o(mn,"openGameChat");var Lm=5e3,zm="modelCatalogs",S1=4,Jc=new Map,Xc=null,Ps=o(e=>Array.isArray(e?.models)?e.models:[],"listed"),ca=o(e=>Array.isArray(e?.providers)?e.providers:[],"rows"),Zc=o((e,t)=>ca(e).find(n=>n?.slug===
t.slug),"rowOf");function jm(e){Xc=e??null,Jc.clear()}o(jm,"keepCatalogs");function Um(){let e=$e(Xc,zm);return Array.isArray(e)?e.filter(Array.isArray):[]}o(Um,"saved");var Wm=o(e=>Jc.get(e)??{providers:Um().
find(([t])=>t===e)?.[1]},"settledOn");function $m(e,t){let n=Ps(e),r=Ps(t);if(n.every(i=>r.includes(i)))return t;let s=[...n,...r.filter(i=>!n.includes(i))];return{...t,models:s,capabilities:{...e.capabilities,
...t.capabilities},total_models:Math.max(t.total_models??0,s.length),partial:t.total_models>r.length}}o($m,"keepListed");function E1(e,t){let n=Wm(e),r=ca(t).map(s=>s.total_models>Ps(s).length?$m(Zc(n,
s),s):s).map(({slug:s,models:i,capabilities:l})=>({slug:s,models:i,capabilities:l}));Jc.set(e,{providers:r}),Ne(Xc,zm,[...Um().filter(([s])=>s!==e).slice(1-S1),[e,r]])}o(E1,"settle");var K1=o((e,t)=>ca(
t).length?{...t,providers:t.providers.map(n=>$m(Zc(e,n),n))}:t,"keepModels"),N1=o((e,t)=>ca(t).some(n=>Ps(Zc(e,n)).some(r=>!Ps(n).includes(r))),"leavesOut");function da(e,t,n,r){return{queryKey:t,queryFn:o(
async()=>{let s=e.getQueryCache().find?.({queryKey:t,exact:!0}),i=s?.promise,l=n(),c=Date.now(),d=e.getQueryData(t),p=d&&d.source===l?d:{answer:Wm(l),since:null},u=await r(),h=p.since!==null,m=h&&c-p.
since<Lm;return h&&!m&&!N1(p.first,u)?(s?.promise===i&&E1(l,u),{answer:u,source:l,since:null}):{answer:K1(p.answer,u),source:l,since:m?p.since:Date.now(),first:m?p.first:h?null:u}},"queryFn"),refetchInterval:o(
s=>s.state.status==="success"&&s.state.data.since!==null?Lm:!1,"refetchInterval"),select:o(s=>s.answer,"select")}}o(da,"catalogRead");var Ft=fe(null),pa=new Set,_s=new Map;function ua(e,t=()=>{}){let n=[...pa].map(i=>i()).filter(Boolean),r=o(()=>n.forEach(i=>i.resume()),"resume");if(!n.length){e();return}let s=!0;return Promise.all(
n.map(({kept:i})=>i)).then(i=>{s&&(s=!1,i.every(Boolean)?e():(r(),t()))}),()=>{s&&(s=!1,r())}}o(ua,"afterSaves");var Lt=o((e,t=()=>{})=>{if(Ft.get()!==e&&!_s.has(e)){let n=o(s=>()=>{_s.delete(e),s()},
"settled"),r=ua(n(()=>Ft.set(e)),n(t));r&&_s.set(e,r)}},"claimLive"),fn=o(e=>{_s.get(e)?.(),_s.delete(e),Ft.get()===e&&Ft.set(null)},"releaseLive"),Mo=o((e,t)=>Ft.get()===e?ua(t):t(),"leaveLive");var To=fe({});function qm({gameId:e,...t}){To.set({...To.get(),[e]:t})}o(qm,"notePresented");function Hm(e=null,t=void 0){let n=fe(Number.isFinite(t)?t:void 0),r=null,s=o(()=>(n.get()==null&&!r&&(r=Fe(
Ji,{cursorOnly:!0},3e3).then(i=>{n.set(i?.ok&&Number.isFinite(i.now)?i.now:null)}).catch(i=>n.set(me(i).notLoaded?-1/0:null)).finally(()=>{r=null})),r),"capture");return{openFor:null,seen:To.get(),since:n,
capture:s,startedChat:e}}o(Hm,"selectionState");async function ed(e,t){let n=Hm(e,t);return await n.capture(),n}o(ed,"playerSelection");function Ym(){let e=fe(Hm()),t=fe(null),n=null,r=o(i=>Mo(`build:${t.
get()}`,i),"leave"),s=o((i,l=()=>{})=>{n=null,r(()=>{e.set(i),l()})},"accept");return{state:e,mountedGame:t,accept:s,leave:r,async choose(i){let l=i?ed():null;if(n=l,l){let c=await l;n===l&&s(c,i)}}}}
o(Ym,"createBuildPlayerVisit");var Qm=`.cs-b-strip{align-items:center;display:inline-flex;flex-wrap:wrap;gap:6px}.cs-b-more{color:var(--ui-text-quaternary);font-size:11px}.cs-b-th{align-items:center;appearance:none;background:repea\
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
cursor:default}@keyframes cs-b-pop{from{opacity:0;transform:scale(.85)}}@keyframes cs-b-skel{50%{opacity:.45}}`;var Vm=`.cs-b-attract{--cs-at-glass: color-mix(in srgb, var(--cs-at-bg, var(--ui-bg-editor)) 60%, transparent)}.cs-b-attract>*{position:relative;z-index:1}.cs-b-attract>.cs-b-head{z-index:2}.cs-b-attr\
act .cs-b-new
.cs-title{align-self:center;text-shadow:0 2px 0 color-mix(in srgb,var(--cs-at-bg, var(--ui-bg-editor)) 70%,black),0 0 18px var(--cs-at-bg, var(--ui-bg-editor)),0 0 6px var(--cs-at-bg, var(--ui-bg-edit\
or))}
.cs-b-attract .cs-b-new .cs-b-comp{position:relative;z-index:2;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass);box-shadow:inset 0 \
0
0 1px var(--ui-stroke-secondary),0 0 0 1px color-mix(in srgb,var(--ui-accent) 45%,transparent)}.cs-b-attract .cs-b-opt{-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) satura\
te(.8);
background:var(--cs-at-glass)}.cs-b-attract .cs-b-opt.on{background:color-mix(in srgb,var(--ui-accent) 10%,var(--cs-at-glass))}`;var Jm=`@container (max-width: 640px){.cs-b-sw-pop.cs-b-builds{width:min(420px,calc(100cqi - 24px))}.cs-b-ba-pair{gap:8px}}@media(prefers-reduced-motion:reduce){.cs-b-spin,.cs-b-shimmer,.cs-b-pulse,.c\
s-b-live.on,
.cs-b-game .dot.wait,.cs-b-th.loading,.cs-b-skel i{animation:none}.cs-b-shimmer{color:var(--ui-text-primary)}.cs-b-user,.cs-b-her,.cs-b-tool,.cs-b-card,.cs-b-pc,.cs-b-dim,.cs-b-status,.cs-b-th.fresh{a\
nimation:none}
.cs-b-mp-pop,.cs-b-sw-pop,.cs-b-ctx,.cs-b-bc,.cs-b-mention,.cs-b-rchip.loading{animation:none}.cs-b-wk-fold{transition:none}}`;var Xm=`.cs-pad.build{flex:none;gap:0;padding:0}.cs-studio-needed{align-self:center;display:flex;flex-direction:column;gap:12px;margin:48px auto;max-width:60ch}.cs-studio-needed>h2{font-size:1.15rem;m\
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
transform:rotate(360deg)}}`;var td={row:{alignItems:"center",display:"flex",flexWrap:"wrap",gap:8},code:{background:"var(--ui-bg-quaternary)",borderRadius:4,color:"var(--ui-text-primary)",fontSize:12,overflowWrap:"anywhere",padding:"\
4px 8px",userSelect:"text"}},X="var(--dt-font-mono, 'JetBrains Mono', ui-monospace, monospace)",Ye="'Hermretro Pixel', var(--dt-font-sans, system-ui), sans-serif";var Zm="96px",ef=`.cs-b-attract>.cs-b-shelf,.cs-b-attract>.cs-b-shelf-probe{position:absolute}.cs-b-shelf-probe{height:0;width:0}.cs-b-attract{--cs-b-cap: 38px}.cs-b-shelf{align-items:flex-end;bottom:\
calc(var(--cs-at-ground,
${Zm}) - var(--cs-b-cap));display:flex;gap:26px;left:50%;pointer-events:none;transform:translateX(-50%)}.cs-b-attract:has(>.cs-b-shelf) .cs-b-new{padding-bottom:calc(var(--cs-at-ground, ${Zm}) +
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
.cs-b-shelf-more:focus-visible{border-color:var(--ui-accent);color:var(--ui-accent)}.cs-b-shelf-more:focus-visible{outline:2px solid var(--ui-accent);outline-offset:4px}`;function ma(e,t){for(let n=e;n&&n.nodeType===1;n=n.parentElement){let r=t(n).backgroundColor,s=(r.match(/[\d.]+/g)||[]).map(Number),i=r.startsWith("color(")?255:1;if(s.length>=3&&(s.length<4||s[3]>.5))
return{css:r,rgb:s.slice(0,3).map(l=>l*i)}}return{css:"rgb(16 18 24)",rgb:[16,18,24]}}o(ma,"backgroundOf");var C1=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,B1=/^#[0-9a-f]{6}$/i;var sr=o((e,t=300)=>typeof e=="string"?e.slice(0,t):"","text"),Is=o(e=>typeof e=="string"&&e.length<=4e6&&C1.test(e)?e:"","cleanImage"),tf=o(e=>Array.isArray(e)?e.slice(0,4).filter(t=>typeof t=="strin\
g"&&B1.test(t)):null,"cleanColors");function nf(e){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).slice(0,12).map(([t,n])=>[sr(t,40),Number.isFinite(n)||typeof n=="boolean"?n:sr(
n,600)]))}o(nf,"cleanMetadata");function R1(e,t){let n=tf(e?.colors),r=tf(e?.original);return{n:Number.isInteger(e?.n)&&e.n>0&&e.n<=20?e.n:t+1,id:sr(e?.id,200),name:sr(e?.name,120),role:sr(e?.role,40),
metadata:nf(e?.metadata),colors:n,original:n&&r?.length===n.length?r:n,image:Is(e?.image)}}o(R1,"cleanMark");var nd=o(e=>Array.isArray(e)?e.slice(0,20).map(R1).filter(t=>t.id):[],"cleanMarks");function rf(e){
return{target:{name:sr(e?.target?.name,120),role:sr(e?.target?.role,40),metadata:nf(e?.target?.metadata)},note:sr(e?.note,2e3),image:Is(e?.image)}}o(rf,"cleanNote");var of={Down:["ArrowDown","s"],Left:["ArrowLeft","a"],Right:["ArrowRight","d"],Up:["ArrowUp","w"],A:["z","j","Alt"],B:["x","k","Control"],Start:["Enter"],Select:["Shift"]},sf={arrowup:"↑",arrowdown:"\
↓",arrowleft:"←",arrowright:"→",enter:"Enter"," ":"Space"},af=o(e=>Object.hasOwn(sf,e)?sf[e]:e.length===1?e.toUpperCase():e,"cap"),M1=new Set(["shift","control","alt","meta","tab","escape"]);function rd(e){
let t=new Map;for(let[r,s]of Object.entries(of)){let i=e?.[r.toLowerCase()],l=Array.isArray(i)&&i.length?i:s;for(let c of l)typeof c=="string"&&c&&c.length<=24&&!M1.has(c.toLowerCase())&&t.set(c.toLowerCase(),
r)}t.set("p","Select");let n=Object.fromEntries(Object.keys(of).map(r=>[r,[]]));for(let[r,s]of t)n[s].push(af(r));for(let[r,s,i]of[["A","Z","J"],["B","X","K"]])n[r].includes(s)&&n[r].includes(i)&&(n[r]=
n[r].filter(l=>l!==i));return{buttons:n,owner:t}}o(rd,"bindingsFor");var lf=rd(),Ds=lf.buttons;function cf(e,t=lf){if(typeof e!="string")return null;let n=e.toLowerCase();return t.owner.get(n)?af(n):null}
o(cf,"gameKey");var rt=Object.freeze({KEY:"key",SNAP:"snap",HOLD:"hold",RELEASE:"release",THEME:"theme",VIEW:"view",PRESS:"press",FINISH:"finish",ANNOTATE:"annotate",MARK_COLOR:"mark-color",MARK_REMOVE:"mark-remove",
MARKS_TAKE:"marks-take",FLUSH:"flush",RESUME:"resume"}),St=Object.freeze({LISTENING:"listening",LOG:"log",FOCUS:"focus",KEYS:"keys",SNAP:"snap",NOTE:"annotate",STATE:"state",MARKS:"marks",TAKEN:"marks\
-taken",FLUSHED:"flushed"}),$2=Object.freeze(["full","screen","device"]),q2=Object.freeze(["play","sound","restart","history","screenshot","record-video","annotate"]),qr=160,Po=144,df=850/1440,pf=.621177;var P1="input, textarea, select, [contenteditable]",_1="button, a[href], [role=button], [role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",I1="[role=tab], [role=radio], [role=menuitem], \
[role=menuitemradio]",uf=Object.freeze({ready:!1,paused:!1,muted:!1,annotating:!1,recording:!1}),D1=2500;function O1(e){let t=getComputedStyle(e);return{accent:t.getPropertyValue("--ui-accent").trim()||
"#3d7bff",background:ma(e.parentElement,getComputedStyle).css,ink:t.color}}o(O1,"appColours");function G1({accent:e,background:t,ink:n}){return`:root{--hr-accent:${e}}body.codex-game-view-mounted{--cg\
v-background:${t}!important;--cgv-ink:${n}!important}`}o(G1,"themeCss");function od(e,t){let n=e.target;return!cf(e.key,t)||e.metaKey||e.ctrlKey||e.altKey||n?.closest?.(P1)?!1:e.key==="Enter"||e.key===
" "?!n?.closest?.(_1):!e.key.startsWith("Arrow")||!n?.closest?.(I1)}o(od,"forwardsGameKey");function ir({ctx:e,frameRef:t,visible:n,onAnnotate:r=null,scopeRef:s=null,frameKey:i=null}){let[l,c]=B(!1),[
d,p]=B(uf),[u,h]=B([]),m=G(new Map),g=G(0),b=G({}),y=G(),x=G(!s),K=G(!1),w=G(new Map);b.current={frameKey:i,onAnnotate:r,visible:n};let k=Se(M=>{try{t.current?.contentWindow?.postMessage(M,"*")}catch{}},
[]),A=Se((M,O={})=>k({cs:"cmd",...O,type:M}),[]),v=Se(()=>A(b.current.visible?rt.RELEASE:rt.HOLD),[]),N=G(""),T=Se(M=>{let O=t.current?G1(O1(t.current)):"";O&&!(M&&O===N.current)&&(N.current=O,A(rt.THEME,
{css:O}))},[]),C=Se(()=>{for(let{key:M,code:O}of w.current.values())A(rt.KEY,{key:M,code:O,down:!1});w.current.clear()},[]),E=Se(()=>{y.current=void 0,p(uf),h([]),w.current.clear(),K.current=!1;for(let M of m.
current.values())M();m.current.clear()},[]);D(E,[i,E]),D(()=>{if(!s)return;let M=o(O=>{x.current=!!(s.current&&O.target&&s.current.contains(O.target)),x.current||C()},"arm");return window.addEventListener(
"pointerdown",M,!0),window.addEventListener("focusin",M,!0),()=>{window.removeEventListener("pointerdown",M,!0),window.removeEventListener("focusin",M,!0)}},[]);let S=Se((M,O,F=D1)=>new Promise(U=>{let j=++g.
current;m.current.set(j,(H=O)=>U(H)),A(M,{id:j}),e.setTimeout(()=>{m.current.has(j)&&(m.current.delete(j),U(O))},F)}),[]);D(()=>{let M=o((U,j)=>{let H=m.current.get(U);H&&(m.current.delete(U),H(j))},"\
answer"),O={[St.LISTENING]:U=>{E(),K.current=U.saves===!0,v(),T(!1)},[St.FOCUS]:U=>c(!!U.value),[St.SNAP]:U=>M(U.id,Is(U.url)),[St.STATE]:U=>{T(!1),y.current=rd(U.controls),p({key:b.current.frameKey,buttons:y.
current.buttons,ready:!0,paused:!!U.paused,muted:!!U.muted,annotating:!!U.annotating,recording:!!U.recording})},[St.MARKS]:U=>h(nd(U.marks)),[St.TAKEN]:U=>M(U.id,{image:Is(U.image),marks:nd(U.marks)}),
[St.FLUSHED]:U=>M(U.id,U.kept===!0),[St.NOTE]:U=>{b.current.onAnnotate?.(rf(U))},[St.LOG]:U=>U.level==="error"&&console.warn("[Chromatic player]",String(U.text??"").slice(0,500))},F=o(U=>{let j=t.current,
H=U.data;j&&U.source===j.contentWindow&&H&&typeof H=="object"&&O[H.cs]?.(H)},"onMessage");return window.addEventListener("message",F),()=>window.removeEventListener("message",F)},[]),D(()=>{if(!n)return;
let M=o(O=>{let F=O.type==="keydown",U=O.code||O.key,j=w.current.get(U);if(!F&&j){w.current.delete(U),A(rt.KEY,{...j,down:!1});return}!t.current||!x.current||!od(O,y.current)||(O.preventDefault(),O.repeat||
(F&&w.current.set(U,{key:O.key,code:O.code}),A(rt.KEY,{key:O.key,code:O.code,down:F})))},"forward");return window.addEventListener("keydown",M),window.addEventListener("keyup",M),window.addEventListener(
"blur",C),()=>{window.removeEventListener("keydown",M),window.removeEventListener("keyup",M),window.removeEventListener("blur",C),C()}},[n]),D(()=>{if(typeof MutationObserver!="function")return;let M=new MutationObserver(
()=>T(!0));return M.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-hermes-mode","data-hermes-theme"]}),()=>M.disconnect()},[]),D(v,[n,i]),D(()=>{let M=o(()=>K.current?
{kept:S(rt.FLUSH,!1),resume:o(()=>A(rt.RESUME),"resume")}:null,"save");return pa.add(M),()=>pa.delete(M)},[]);let _=Se(M=>A(rt.PRESS,{action:M}),[]),R=Se(()=>S(rt.SNAP,""),[]),P=Se(()=>S(rt.MARKS_TAKE,
null,1e4),[]);return{focused:l,frame:{...d,ready:d.ready&&d.key===i,press:_},marks:u,snap:R,send:A,press:_,takeMarks:P}}o(ir,"usePlayerBridge");var _o=[],sd=new Set,mf=o(()=>{for(let e of sd)e()},"changed");function id(){return _o.length?_o[_o.length-1].id:null}o(id,"wantedBackground");function ff(e){return sd.add(e),()=>sd.delete(e)}o(ff,"on\
BackgroundChange");function Io({id:e}){return ue(()=>{let t={id:e};return _o.push(t),mf(),()=>{_o.splice(_o.indexOf(t),1),mf()}},[e]),null}o(Io,"Background");var hf="M0 0C.35-.6 1.15-.6 1.15 0S.35.6 0 0-1.15-.6-1.15 0-.35.6 0 0Z";function je({children:e,quiet:t=!1}){return f("div",{className:t?"cs-watch quiet":"cs-watch",role:"status",children:[f("svg",{"a\
ria-hidden":!0,className:"cs-lem",viewBox:"-1.25 -0.62 2.5 1.24",children:[a("path",{className:"track",d:hf,pathLength:100}),a("path",{className:"run",d:hf,pathLength:100})]}),a("span",{children:e})]})}
o(je,"Working");var zt=$t(null),ud=$t(!1),In=new Map,hn=new Map,ha=new Set,ar=new Set,cd=fe(0),gf=200,ad=32*1024*1024,F1=15e3,Os={state:"loading"},bf={state:"none"},fa=0,ld=0,dd=!1,xf=o((e,t,n)=>JSON.stringify([n,e,t]),
"assetKey"),pd=o(e=>In.get(e)??hn.get(e),"findAsset"),yf=o(e=>!!e?.failedAt&&Date.now()-e.failedAt>F1,"expired");function md(e){let t=hn.get(e);t&&(fa-=t.bytes,hn.delete(e),ha.delete(e))}o(md,"dropCac\
hedAsset");function L1(e){let{dataUrl:t="",...n}=e.result.asset??{},r=2*(e.key.length+t.length+JSON.stringify(n).length),s=hn.size<gf&&fa+r<=ad;if(!(r>ad||!e.listeners.size&&!s))for(e.bytes=r,hn.set(e.
key,e),e.listeners.size||ha.add(e.key),fa+=r;hn.size>gf||fa>ad;)md(ha.values().next().value??hn.keys().next().value)}o(L1,"keepCachedAsset");async function z1(e){let{path:t,version:n,root:r}=e,s=bf;try{
let i=typeof n=="string"&&n.startsWith("reply:")&&Number(n.slice(6))||null,l=typeof n=="string"&&n.startsWith("kept:")?n.slice(5):null,c=await Fe(Ou,{path:t,root:r,...l?{version:l}:i?{at:i}:{}},2e4);s=
c?.ok&&typeof c.dataUrl=="string"?{state:"ok",asset:c}:{state:"none",code:c?.code??null}}catch{}if(In.get(e.key)===e&&!(!e.listeners.size&&(In.delete(e.key),s.state!=="ok"))){e.result=s,e.failedAt=s.state===
"ok"?0:Date.now(),L1(e);for(let i of e.listeners)i(s)}}o(z1,"loadAsset");function j1(){for(dd=!1;ld<4&&ar.size;){let e=ar.values().next().value;if(ar.delete(e),!e.listeners.size){In.delete(e.key);continue}
ld+=1,z1(e).finally(()=>{ld-=1,wf()})}}o(j1,"pumpAssets");function wf(){!dd&&ar.size&&(dd=!0,queueMicrotask(j1))}o(wf,"scheduleAssetPump");function fd(e,t,n,r){let s=xf(e,t,n),i=pd(s),l=yf(i);if(i?l?(md(
s),i.result=Os,i.failedAt=0,ar.add(i)):hn.delete(s)&&(hn.set(s,i),ha.delete(s)):(i={key:s,path:e,version:t,root:n,listeners:new Set,result:Os,failedAt:0},ar.add(i)),In.set(s,i),i.listeners.add(r),wf(),
l)for(let c of i.listeners)c(i.result);else i.result!==Os&&r(i.result);return()=>{i.listeners.delete(r),i.listeners.size||queueMicrotask(()=>{i.listeners.size||In.get(s)!==i||(ar.delete(i)||i.result!==
Os)&&In.delete(s)})}}o(fd,"subscribeAsset");function Do(...e){let t=new Set(e.filter(Boolean)),n=o(r=>t.has(r.path)||t.has(r.result.asset?.path),"matches");for(let[r,s]of hn)n(s)&&md(r);for(let[r,s]of In)
n(s)&&(In.delete(r),ar.delete(s));cd.set(cd.get()+1)}o(Do,"forgetAsset");function hd(){return ee(cd)}o(hd,"usePutBack");function qt(e,t){let n=hd(),r=ze(zt),s=ze(ud),i=e?xf(e,t,r):null,l=i&&!s?yf(pd(i)):
!1,c=Se(d=>e&&!s?fd(e,t,r,d):()=>{},[e,t,r,n,l,s]);return Iu(c,()=>i?pd(i)?.result??Os:bf)}o(qt,"useAsset");function lr(e,t){let n=ze(zt),r=qt(e,t),{state:s,asset:i}=r,l=G(null);ue(()=>{s!=="loading"&&
(l.current=s==="ok"?{path:e,version:t,root:n,asset:i}:null)},[e,t,n,s,i]);let c=l.current;return s==="loading"&&c?.path===e&&c.version===t&&c.root===n?{state:"ok",asset:c.asset}:r}o(lr,"useAssetPrevie\
w");async function vf(e,t,n,r,s,i){let l=n[0].toUpperCase()+n.slice(1),c;try{c=await Fe(om,{game:e,...t},6e4)}catch(d){return i(),I.notify({kind:"error",message:`Could not confirm restore of ${n}: ${me(d).
message}`}),!0}if(c?.code==="PARTIAL"||c?.problems?.length){i();let d=c.problems?.[0],p=c.backup?` (snapshot ${c.backup})`:"";return I.notify({kind:"error",message:`Restore of ${n} was incomplete. The\
 previous files were saved${p}.${d?` ${d}`:""}`}),!0}if(!c||c.code==="ERROR")return i(),I.notify({kind:"error",message:`Could not confirm restore of ${n}: ${c?.error??"No restore result was returned."}`}),
!0;if(!c.ok)return I.notify({kind:"error",message:`Could not restore ${n}: ${c.error??"Restore failed."}`}),!1;i();try{let d=r?`${n} ("${r}")`:`${n} (snapshot ${t.id})`;if(await s(`I restored the game\
 to ${d} from the hermretro Builds menu. The previous files are saved. Please build it again and check that it still works.`,r?`Restore ${n} · ${r}`:`Restore ${n}`))return!0}catch(d){return I.notify(
{kind:"error",message:`${l} was restored, but the rebuild request failed: ${me(d).message}`}),!0}return I.notify({kind:"error",message:`${l} was restored. The rebuild request could not be confirmed.`}),
!0}o(vf,"restoreProjectBuild");function Af(e,t){let n=Math.max(0,Math.round(t/1e3-e));return n<5?"just now":n<60?`${n}s ago`:n<3600?`${Math.round(n/60)} min ago`:`${Math.round(n/3600)} h ago`}o(Af,"ago");function Vt(e,t=1e3){let[n,
r]=B(()=>Date.now());return D(()=>{if(!e)return;r(Date.now());let s=setInterval(()=>r(Date.now()),t);return()=>clearInterval(s)},[e,t]),n}o(Vt,"useNow");function Oo(e){let t=Math.max(0,Math.round(e/1e3));
if(t<60)return`${t}s`;let n=Math.floor(t/60);return n<60?`${n}m ${String(t%60).padStart(2,"0")}s`:`${Math.floor(n/60)}h ${n%60}m`}o(Oo,"spanWords");function Gs(e){let t=Math.max(0,Math.floor(e/1e3));return`${Math.
floor(t/60)}:${String(t%60).padStart(2,"0")}`}o(Gs,"clock");function gn(e){if(!e)return"";try{return new Date(e).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}catch{return""}}o(gn,"timeOfDa\
y");function Go({since:e}){let t=Vt(!!e);return e?Gs(t-e):""}o(Go,"Elapsed");async function ga(e,t){let n=await Fe(sm,{game:e,stored:t},2e4);return n?.ok&&Array.isArray(n.builds)?n.builds:!1}o(ga,"requestBuildSnapshots");function ba(e,t){if(!Array.isArray(t))return null;let n=t.
flatMap(r=>{let s=Array.isArray(r.buildRefs)?r.buildRefs:[],i=Array.isArray(r.buildCalls)?r.buildCalls:[];return(e.buildRef?[e.buildRef]:i.filter(c=>e.resultCall&&e.resultCall.id===c.id&&e.resultCall.
timestamp===c.timestamp).map(c=>c.ref)).filter(c=>s.includes(c)).map(c=>({id:String(r.id),buildRef:c}))});return n.length===1?n[0]:null}o(ba,"snapshotFor");function kf({builds:e,chat:t,game:n}){let r=e[e.length-1]??null,s=[...e].reverse().find(c=>c.state==="built")??null,i="quiet",l;return t?.busy?f("span",{className:"cs-b-pill busy",children:[a("i",{className:"\
cs-b-spin"}),"Working · ",a(Go,{since:t.turnStartedAt??Date.now()})]}):(n?r?.state==="failed"?(i="bad",l=`Build #${r.n} didn’t finish`):r?.state==="unknown"?l=`Build #${r.n} · outcome unknown`:n.state===
"changed"?(i="warn",l=s?`Edited since build #${s.n}`:"Edited since the last build"):s?(i="good",l=`Build #${s.n} · up to date`):n.state==="ready"?(i="good",l="Built · up to date"):n.state==="failed"?
(i="bad",l="The last build failed"):l="No builds yet":l="Setting up",f("span",{className:`cs-b-pill ${i}`,children:[i==="quiet"?null:a("i",{className:"cs-b-pill-dot"}),l]}))}o(kf,"BuildPill");var U1=new Intl.
DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"medium"});function Sf({builds:e,busy:t,game:n,stored:r,onShow:s,onRestore:i}){let[l,c]=B(!1),[d,p]=B(null),[u,h]=B(null),[m,g]=B(!1),b=G(null);D(()=>{
if(!l){h(null);return}let A=!0;p(null),ga(n.id,r).then(T=>A&&p(T)).catch(()=>A&&p(!1));let v=o(T=>{b.current&&!b.current.contains(T.target)&&c(!1)},"onDown"),N=o(T=>{T.key==="Escape"&&c(!1)},"onKey");
return window.addEventListener("mousedown",v),window.addEventListener("keydown",N),()=>{A=!1,window.removeEventListener("mousedown",v),window.removeEventListener("keydown",N)}},[l,n.id,r,e]);let y=e[e.
length-1]??null,x=[...e].reverse().map(A=>({build:A,snapshot:ba(A,d),key:A.key})),K=x.find(({build:A,snapshot:v})=>A.state==="built"||A.state==="unknown"&&v)?.build??null,w=new Set(x.map(A=>A.snapshot?.
id)),k=[];for(let A of Array.isArray(d)?d:[]){let v=String(A.id),N=A.builds?.length||A.reason==="build"&&!A.buildRefs?.length,T=A.reason==="before-restore"||Number.isFinite(A.backup?.at),C=Number.isFinite(
A.backup?.at)?A.backup.at:A.at,E=new Date(C);(T||N&&!w.has(v))&&Number.isFinite(C)&&Number.isFinite(E.getTime())&&k.push({key:`snapshot:${v}`,snapshot:{id:v},at:C,savedAt:U1.format(E),backup:T})}return x.
push(...k.sort((A,v)=>v.at-A.at)),f("div",{className:"cs-b-swwrap",ref:b,children:[f(z,{"aria-expanded":l,"aria-haspopup":"menu",onClick:o(()=>c(!l),"onClick"),size:"sm",variant:l?"secondary":"ghost",
children:[a(L,{name:"history",size:13}),a("span",{className:"cs-lbl",children:"Builds"}),e.length?a("span",{className:"cs-faint",children:e.length}):null,a(L,{name:"chevron-down",size:11})]}),l?f("div",
{className:"cs-b-sw-pop cs-b-builds",role:"menu",children:[a("span",{className:"cs-eyebrow",children:"Builds"}),x.length?a("div",{className:"cs-b-sw-list",children:x.map(({build:A,snapshot:v,key:N,savedAt:T,
backup:C})=>{let E=A===y,S=A===K,_=!A||A.state!=="failed"&&!(S&&E&&n.state!=="changed"),R=v?.id===u?.snapshot.id&&v?.buildRef===u?.snapshot.buildRef,P=A?.title??(C?"Before-restore backup":"Saved snaps\
hot"),M=A?`build #${A.n}`:`${P.toLowerCase()} from ${T}`,O=A?[A.endAt?gn(A.endAt):null,A.unfinished?"unfinished":null,A.state==="failed"?"didn’t finish":A.state==="unknown"&&!v?"outcome unknown":S?n.
state==="changed"?"playing now · edited since":"playing now":null].filter(Boolean).join(" · "):C?`${T} · ${v.id}`:T;return f("div",{className:E?"cs-b-brow on":"cs-b-brow",children:[A?a("span",{className:`\
cs-b-bn${A.state==="failed"?" bad":E?"":" old"}`,children:`#${A.n}`}):a(L,{name:"history",size:16}),f("span",{className:"cs-col cs-grow",children:[a("b",{children:P}),a("small",{children:O})]}),u?.key===
N?f("span",{className:"cs-b-brow-acts",children:[a(z,{"aria-label":m?"Restoring…":`Restore ${M}`,disabled:m||t||!R||!_,onClick:o(async()=>{g(!0);try{await i(v,M,A?.title)&&c(!1)}finally{g(!1)}},"onC\
lick"),size:"sm",children:m?"Restoring…":A?`Restore #${A.n}`:"Restore snapshot"}),a(z,{disabled:m,onClick:o(()=>h(null),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):f("span",{className:"\
cs-b-brow-acts",children:[A?a(z,{onClick:o(()=>{c(!1),s(N)},"onClick"),size:"sm",variant:"ghost",children:"Show"}):null,_?a(xt,{label:t?`Wait until ${pe} finishes`:v?`Put the game back to ${M}`:d===null?
"Looking for this build’s files…":d===!1?"Could not load saved builds":"No saved files match this build",children:a("span",{style:{display:"inline-flex"},children:a(z,{disabled:t||m||!v,onClick:o(
()=>h({key:N,snapshot:v}),"onClick"),size:"sm",variant:"outline",children:"Restore"})})}):null]})]},N)})}):d===null?null:a("p",{className:"cs-b-sw-empty cs-small cs-faint",children:d===!1?"Could not l\
oad saved builds":"No builds yet."}),a("p",{className:"cs-b-sw-foot",children:u?"The game as it is now is saved first, then HermRetro builds the restored files as a new build.":"Restore puts back the \
files from an earlier build."})]}):null]})}o(Sf,"BuildsMenu");var xa=new Map,Fs;function W1(e,t){if(typeof IntersectionObserver!="function"){t(!0);return}return Fs??=new IntersectionObserver(n=>{for(let r of n)xa.get(r.target)?.(r.isIntersecting)}),xa.set(e,t),Fs.
observe(e),()=>{xa.delete(e),Fs.unobserve(e),xa.size||(Fs.disconnect(),Fs=null)}}o(W1,"observe");function Fo(e=!0){let t=G(null),[n,r]=B(!1);return D(()=>e&&t.current?W1(t.current,r):void 0,[e]),[t,n]}
o(Fo,"useOnScreen");var $1={get:o(()=>null,"get")};function Ef(e,t){let n=ee(I.state.profile??$1),r=dt().selection?.profile??n,s=e?.imageVersion,i=e?.id,l=Ae({queryKey:[W,"gameImage",r,i,s],queryFn:o(async()=>{let c=await ut(
pm,{id:i,version:s});if(c?.ok!==!0)throw Object.assign(new Error(c?.error||"Could not read the game image."),{code:c?.code});return c},"queryFn"),enabled:!!(t&&i&&s),staleTime:1/0,gcTime:30*6e4,refetchInterval:o(
c=>t&&c.state.error?.code==="UNAVAILABLE"?3e4:!1,"refetchInterval"),retry:o((c,d)=>c<1&&!["CHANGED","NO_GAME","INVALID"].includes(d?.code),"retry")});return s?{image:l.data??null,pending:!l.data&&!l.isError}:
{image:e?{thumb:null,cover:!1}:null,pending:!1}}o(Ef,"useGameImageQuery");function ya(e,t){return Ef(e,t).image}o(ya,"useGameImage");function cr(e){let[t,n]=Fo(!!e?.imageVersion),{image:r,pending:s}=Ef(
e,n);return[t,r,s]}o(cr,"useVisibleGameImage");function Lo({game:e,...t}){let[n,r,s]=cr(e);return a(Dn,{...t,image:r,imageRef:n,pending:s})}o(Lo,"Cartridge");function Dn({image:e,imageRef:t,pending:n=!1,title:r,note:s=null,label:i,disabled:l=!1,play:c=!1,
onClick:d,className:p=""}){let u=e?.thumb,h=e?.cover,m=G(!1);return m.current||=n,f("button",{"aria-label":i??r,className:p?`cs-cart ${p}`:"cs-cart",disabled:l,onClick:d,ref:t,type:"button",children:[
a("span",{className:"slot",children:u?a("img",{alt:h?`${r} cover art`:`${r} title screen`,className:m.current?"late":void 0,draggable:!1,src:u}):f("span",{className:"ph",children:[r,s&&!n?a("small",{children:s},
"note"):null]})},"slot"),u&&!h?f("span",{className:"nocover",children:[a(L,{name:"sparkle",size:9}),"No cover"]},"nocover"):null,c?a("span",{className:"hov",children:a("span",{children:a(L,{name:"play",
size:22})})},"hov"):null]})}o(Dn,"CartridgeButton");function yt(e,...t){if(typeof ResizeObserver!="function")return;let n=new ResizeObserver(e);for(let r of t)n.observe(r);return()=>n.disconnect()}o(yt,"watchSize");function Et(e,{approx:t=!1,unit:n=null}={}){if(n==="MB"&&(e=e||0),!Number.isFinite(e)||e<0)return"";let r=e/1e6,s=n==="MB"?`${Math.round(r).toLocaleString()} MB`:n==="KB"?`${Math.max(1,Math.round(e/1024))}\
 KB`:r>=1e3?`${(r/1e3).toFixed(1)} GB`:r>=100?`${Math.round(r)} MB`:`${r.toFixed(1)} MB`;return t?`≈ ${s}`:s}o(Et,"formatBytes");var gd=o(e=>`"${e.title}"${e.projectRoot?` (${e.projectRoot})`:""}`,"gameLabel");function Ls(e){return`Build ${gd(e)} and its playable web player, so I can play it on the Emulator page of hermretro.`}
o(Ls,"buildPrompt");var bd={gbstudio:"GB Studio",gbdk:"GBDK"},zs={ready:["good","Ready"],changed:["warn","Changed since last build"],failed:["bad","Build failed"],unbuilt:["quiet","Not built yet"],romChanged:["bad","ROM \
changed"]};function Kf(e,{kind:t=!0,now:n=Date.now()}={}){return[t?bd[e.kind]??e.kind??null:null,e.rom?.size?Et(e.rom.size,{unit:"KB"}):null,e.rom?.builtAt?`built ${Af(e.rom.builtAt,n)}`:"never built"].
filter(Boolean)}o(Kf,"gameMeta");function Nf(e){return`The last build of ${gd(e)} failed${e.error?`:
${e.error}
`:". "}Find the cause, fix it, rebuild, and show me the result.`}o(Nf,"fixPrompt");function Cf({game:e}){let[t,n]=cr(e);return a("span",{"aria-hidden":!0,className:n?.thumb?"cs-b-sw-thumb":"cs-b-sw-thumb ph",ref:t,children:n?.thumb?a("img",{alt:"",className:"cs-b-sw-thumb",draggable:!1,
src:n.thumb}):a(L,{name:e?"game":"sparkle",size:12})})}o(Cf,"SwitcherThumb");function Bf(e,t,n,r){let s=o((i,l)=>i?.waiting?"Needs your answer":i?.busy?`${pe} is working…`:i?.unread?"New reply":l,"s\
ub");return[...t.map(i=>{let l=n[i.storedId]??null;return{key:`pending:${i.storedId}`,title:i.name||"New game",sub:s(l,"Setting up…"),state:l,game:null,pending:i,stored:i.storedId}}),...e.filter(i=>i.
buildSession||i.id===r).map(i=>{let l=i.buildSession?n[i.buildSession]??null:null,c=!!i.buildSession&&i.session?.thisProfile!==!1;return{key:i.id,title:i.title,sub:i.buildSession?s(l,(zs[i.state]??zs.
unbuilt)[1]):"New editing chat",state:l,game:i,stored:c?i.buildSession:null}})]}o(Bf,"switcherEntries");var xd=o(e=>e?.waiting?a("i",{"aria-label":"Needs your answer",className:"dot wait"}):e?.busy?a(
"i",{"aria-label":`${pe} is working`,className:"cs-b-spin"}):e?.unread?a("i",{"aria-label":"New reply",className:"dot new"}):null,"statusMark"),q1=o(e=>(zs[e.state]??zs.unbuilt)[1],"libraryWhen");function Rf({
entries:e,library:t,selected:n,title:r,onSelect:s,onOpenChat:i,onStop:l,onDiscard:c,request:d=null,onRequestSeen:p=o(()=>{},"onRequestSeen")}){let[u,h]=B(!1),[m,g]=B("menu");D(()=>{d&&(g(d.view==="lib\
rary"&&t.length?"library":"menu"),h(!0),p())},[d?.seq]);let[b,y]=B(""),[x,K]=B(null),w=G(null),k=G(null),A=e.filter(q=>q.key!==n),v=A.filter(q=>q.state?.waiting).length,N=A.filter(q=>q.state?.busy&&!q.
state?.waiting).length,T=A.some(q=>q.state?.unread),C=b.trim().toLowerCase(),E=C?t.filter(q=>q.title.toLowerCase().includes(C)):t,S=o(()=>{h(!1),g("menu"),y(""),K(null)},"close");D(()=>{if(!u)return;let q=o(
()=>[...w.current?.querySelectorAll?.(x?".cs-b-ctx button:not(:disabled)":".cs-b-sw-pop button")??[]],"items"),re=o(V=>{w.current&&!w.current.contains(V.target)?S():x&&!V.target.closest?.(".cs-b-ctx")&&
K(null)},"away"),J=o(V=>{if(V.key==="Escape")V.preventDefault(),x?K(null):m==="library"?(g("menu"),y("")):(S(),w.current?.querySelector?.(".cs-b-sw")?.focus?.());else if(V.key==="ArrowDown"||V.key==="\
ArrowUp"){let oe=q(),ie=oe.indexOf(document.activeElement);V.preventDefault(),oe[(ie+(V.key==="ArrowDown"?1:-1)+oe.length)%oe.length]?.focus?.()}},"key");return document.addEventListener("mousedown",re),
window.addEventListener("keydown",J),()=>{document.removeEventListener("mousedown",re),window.removeEventListener("keydown",J)}},[u,m,!!x]),D(()=>{if(u)if(x)w.current?.querySelector?.(".cs-b-ctx butto\
n:not(:disabled)")?.focus?.();else if(m==="library")w.current?.querySelector?.(".cs-b-sw-search input")?.focus?.();else{let q=[...w.current?.querySelectorAll?.(".cs-b-sw-pop button")??[]];(q.find(re=>re.
getAttribute("aria-current")==="true")??q[0])?.focus?.()}},[u,m,x?.key]);let _=o(q=>{S(),s(q)},"pick"),R=o((q,re,J)=>{if(!q.stored)return;let V=k.current?.getBoundingClientRect?.();K({key:q.key,x:V?re-
V.left:16,y:V?J-V.top:16})},"openMenuAt"),P=x?e.find(q=>q.key===x.key):null,M=P?f("div",{"aria-label":`${P.title} options`,className:"cs-b-ctx",role:"menu",style:{left:Math.min(x.x,200),top:x.y},children:[
f("button",{onClick:o(()=>{S(),i(P.stored)},"onClick"),role:"menuitem",type:"button",children:[a(L,{name:"link-external",size:12}),"Open in full chat"]}),a("hr",{}),f("button",{className:"danger",disabled:!!P.
state?.busy,onClick:o(()=>{S(),P.pending?c(P.pending):l(P.game)},"onClick"),role:"menuitem",title:P.state?.busy?`Wait for ${pe} to finish first`:void 0,type:"button",children:[a(L,{name:"close",size:12}),
P.pending?"Discard":"Stop editing"]})]}):null,F=e.filter(q=>q.game).map(q=>q.title),U=F.length?F.length===1?`${F[0]} is already open above.`:F.length===2?`${F[0]} and ${F[1]} are already open above.`:
`${F.length} games you’re editing are already open above.`:null,j=[f("button",{"aria-current":n==="new"?"true":void 0,className:"cs-b-game cs-b-sw-new",onClick:o(()=>_("new"),"onClick"),role:"menuit\
em",type:"button",children:[a("span",{className:"cs-b-sw-thumb add",children:a(L,{name:"add",size:14})}),a("b",{children:"New game"})]},"new"),t.length?f("button",{"aria-haspopup":"menu",className:"cs\
-b-game cs-b-sw-new",onClick:o(()=>g("library"),"onClick"),role:"menuitem",type:"button",children:[a("span",{className:"cs-b-sw-thumb edit",children:a(L,{name:"edit",size:12})}),f("span",{className:"n\
m",children:[a("b",{children:"Edit a game"}),a("small",{children:"Open one from your library"})]}),a("span",{className:"cs-b-sw-go",children:a(L,{name:"chevron-right",size:13})})]},"edit"):null,e.length?
a("p",{className:"cs-eyebrow",children:"Editing now"},"eyebrow"):null,a("div",{className:"cs-b-sw-list",children:e.map((q,re)=>f("button",{"aria-current":n===q.key?"true":void 0,className:`cs-b-game${q.
state?.waiting?" wait":""}`,onClick:o(()=>_(q.key),"onClick"),onContextMenu:o(J=>{q.stored&&(J.preventDefault(),R(q,J.clientX,J.clientY))},"onContextMenu"),onKeyDown:o(J=>{if(q.stored&&(J.key==="Conte\
xtMenu"||J.shiftKey&&J.key==="F10")){J.preventDefault();let V=J.currentTarget.getBoundingClientRect();R(q,V.left+40,V.bottom-4)}},"onKeyDown"),role:"menuitem",type:"button",children:[a(Cf,{game:q.game}),
f("span",{className:"nm",children:[a("b",{children:q.title}),a("small",{children:q.sub})]}),xd(q.state),re<9?f("span",{className:"cs-b-sw-key",children:["Ctrl ",re+1]}):null]},q.key))},"list"),e.length||
t.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:"Games you make here show up in this list."},"empty")],H=[f("button",{className:"cs-b-sw-back",onClick:o(()=>{g("menu"),y("")},"onClick"),
type:"button",children:[a(L,{name:"chevron-left",size:13}),"Edit a game"]},"back"),f("label",{className:"cs-b-sw-search",children:[a(L,{name:"search",size:12}),a("input",{"aria-label":"Search your gam\
es",onChange:o(q=>y(q.target.value),"onChange"),onKeyDown:o(q=>{q.key==="Enter"&&E[0]&&(q.preventDefault(),_(E[0].id))},"onKeyDown"),placeholder:"Search your games",value:b})]},"search"),a("div",{className:"\
cs-b-sw-list",children:E.map(q=>f("button",{className:"cs-b-game",onClick:o(()=>_(q.id),"onClick"),role:"menuitem",type:"button",children:[a(Cf,{game:q}),f("span",{className:"nm",children:[a("b",{children:q.
title}),a("small",{children:q1(q)})]}),a("span",{className:"go",children:"Start editing"})]},q.id))},"shelf"),E.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:C?"No game by that name.":
"Every game is already open above."},"none"),U?a("p",{className:"cs-b-sw-foot",children:U},"foot"):null];return f("div",{className:"cs-b-swwrap",ref:w,children:[f("button",{"aria-expanded":u,"aria-has\
popup":"menu","aria-label":`${r}: switch game`,className:`cs-b-sw${u?" open":""}`,onClick:o(()=>u?S():h(!0),"onClick"),type:"button",children:[a("h2",{className:"cs-word",children:r}),a(L,{name:"chevr\
on-down",size:14})]}),v?a("button",{className:"cs-b-needs",onClick:o(()=>h(!0),"onClick"),title:A.filter(q=>q.state?.waiting).map(q=>q.title).join(", "),type:"button",children:`${v} needs you`}):N?f("\
span",{className:"cs-b-others",children:[a("i",{className:"cs-b-spin"}),`${N} working`]}):T?a("i",{"aria-label":"Another game has a new reply",className:"cs-b-otherdot"}):null,u?f("div",{"aria-label":m===
"library"?"Edit a game":"Your games",className:`cs-b-sw-pop${m==="library"?" lib":""}`,ref:k,role:"menu",children:[...m==="library"?H:j,M]}):null]})}o(Rf,"BuildSwitcher");var yd=126,Mf=560;function H1(e){let t=o(r=>r.state?.waiting?0:r.pending?1:2,"rank"),n=o(r=>r.pending?r.pending.createdAt??1/0:0,"started");return e.map((r,s)=>({entry:r,index:s})).sort((r,s)=>t(r.entry)-
t(s.entry)||n(s.entry)-n(r.entry)||r.index-s.index).map(r=>r.entry)}o(H1,"shelfOrder");function Y1(e){return e?e.state==="unbuilt"||e.state==="failed"?"No build yet":"Title screen after first play":"B\
eing set up"}o(Y1,"labelNote");function Q1(e,t,n){let r=Math.max(1,Math.floor((e+26)/yd));return t+(n?1:0)<=r?t:Math.max(0,r-1)}o(Q1,"shelfFit");function Tf({entries:e,others:t,onSelect:n,onAll:r}){let s=G(
null),[i,l]=B({width:5*yd,height:Mf});D(()=>{let u=s.current?.parentElement;if(!u||typeof ResizeObserver!="function")return;let h=o(()=>l({width:Math.min(u.clientWidth-48,8*yd),height:u.clientHeight}),
"measure");return h(),yt(h,u)},[]);let c=H1(e);if(!c.length||i.height<Mf)return a("div",{"aria-hidden":!0,className:"cs-b-shelf-probe",ref:s});let d=c.slice(0,Q1(i.width,c.length,t.length>0)),p=c.length-
d.length+t.length;return f("nav",{"aria-label":"Your games",className:"cs-b-shelf","data-at-flat":"",ref:s,children:[...d.map(u=>f("div",{className:`cs-b-shelf-cart${u.state?.waiting?" wait":""}`,children:[
a(Lo,{game:u.game,label:`${u.title}, ${u.sub}`,note:Y1(u.game),onClick:o(()=>n(u.key),"onClick"),title:u.title}),f("span",{className:"cap",children:[a("b",{title:u.title,children:u.title}),f("small",{
children:[xd(u.state),u.sub]})]})]},u.key)),p?f("div",{className:"cs-b-shelf-cart all",children:[a("button",{"aria-label":`All games: ${p} more`,className:"cs-b-shelf-more",onClick:o(()=>r(c.length>d.
length?"menu":"library"),"onClick"),type:"button",children:`+${p}`}),f("span",{className:"cap",children:[a("b",{children:"All games"}),a("small",{children:t.length?"With your library":"Being worked on"})]})]},
"all"):null]})}o(Tf,"CartShelf");var wd=fe(!1);function Kt(){return!!wd.get()}o(Kt,"isUpdating");function wa(){return!!ee(wd)}o(wa,"useUpdating");function Jt(e){wd.set(!!e)}o(Jt,"setUpdating");var Xt="hermretro is updating. You can s\
tart again in a moment.";var dr=o(e=>e.key??e.path,"attachmentKey");function vd(e,t){let n=new Set(e.map(dr));return[...e,...t.filter(r=>!n.has(dr(r)))]}o(vd,"mergeAttachments");var Pf=o(e=>e.detail??`About ${e.path}:`,"attac\
hmentLine");var va=new Set(["openai-codex","openai-api"]),Hr=o((e,t)=>va.has(e)&&t?.fast===!0,"hasFastMode"),js=o((e,t)=>({model:t.model,provider:t.provider,...e&&!Hr(t.provider,t.caps)?{fast:!1}:{}}),"modelChoic\
e");var Us="chromatic_present_game",Yr="chromatic_rom_build",_f=new Set([Yr,"chromatic_web_preview"]),Aa="chromatic_build_report",pr="delegate_task";var ka=["subagent.spawn_requested","subagent.start","subagent.tool","subagent.thinking","subagent.progress","subagent.complete"],kd="async_delegation_complete",V1=/^\[ASYNC DELEGATION (?:BATCH COMPLETE|COMPLETE|TASK FAILED) — [^\]\n]+\]\r?\n(?:A background (?:fan-out unit|subagent) you dispatched earlier|One subagent in a background fan-out you dispatched)/;var Ue=o(e=>typeof e=="string"?e:"","text"),Zt=o(e=>typeof e=="number"&&Number.isFinite(e)?e:null,"number"),On=o((e,t=220)=>{let n=Ue(e).replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-1)}\
…`:n},"oneLine");function Ws(e,t=!1){return e==="completed"||e==="success"?"done":["interrupted","cancelled","canceled"].includes(e)?"stopped":t||["failed","error","timeout","rejected","stalled"].includes(
e)?"failed":"working"}o(Ws,"helperStatus");var Df=o(e=>e.status!=="working","settled");function J1(e,t){let n=e.at(-1);return n&&n.name===t.name&&n.text===t.text?e:[...e,t].slice(-4)}o(J1,"withTail");
function X1(e,t,n,r){return n||(t==="subagent.thinking"?r??(e?.name?{...e,done:!0}:e):r&&!e?.name?r:e)}o(X1,"activityOf");function Of(e={},t,n=Date.now()){let r=t.payload??{},s=Ue(r.subagent_id);if(!s)
return e;let i=e[s],l=t.type==="subagent.spawn_requested"||t.type==="subagent.start";if(!i&&!l&&t.type!=="subagent.complete"||i&&Df(i))return e;let c=t.type==="subagent.complete",d=c?Ws(Ue(r.status),!0):
"working",p=t.type==="subagent.tool"&&Ue(r.tool_name)?{name:r.tool_name,text:On(r.tool_preview??r.text,160)}:null,u=(t.type==="subagent.thinking"||t.type==="subagent.progress")&&On(r.text)?{text:On(r.
text)}:null,h=Zt(r.duration_seconds),m={id:s,parentId:Ue(r.parent_id)||i?.parentId||null,depth:Zt(r.depth)??i?.depth??1,goal:Ue(r.goal)||i?.goal||"",model:Ue(r.model)||i?.model||null,delegationId:Ue(r.
delegation_id)||i?.delegationId||null,childSession:Ue(r.child_session_id)||i?.childSession||null,taskIndex:Zt(r.task_index)??i?.taskIndex??0,taskCount:Zt(r.task_count)??i?.taskCount??1,status:d,activity:X1(
i?.activity??null,t.type,p,u),tail:p?J1(i?.tail??[],p):i?.tail??[],summary:c&&On(r.summary||r.text,400)||null,startedAt:i?.startedAt??n,endedAt:c?n:null,duration:c?h:null},g={...e,[s]:m},b=Object.keys(
g);for(let y of b.slice(0,Math.max(0,b.length-60)))delete g[y];return g}o(Of,"reduceHelpers");function Gf(e={},t=[],n=Date.now()){let r=e;for(let s of Array.isArray(t)?t:[]){let i=Ue(s?.subagent_id),l=r[i];
if(!i||l&&Df(l))continue;let c=Ws(Ue(s.status)),d=Zt(s.started_at),p=Ue(s.last_tool);r={...r,[i]:{tail:[],activity:p?{name:p,text:""}:null,summary:null,endedAt:c==="working"?null:n,duration:null,...l,
id:i,parentId:Ue(s.parent_id)||l?.parentId||null,depth:Zt(s.depth)??l?.depth??1,goal:Ue(s.goal)||l?.goal||"",model:Ue(s.model)||l?.model||null,delegationId:Ue(s.delegation_id)||l?.delegationId||null,childSession:Ue(
s.child_session_id)||l?.childSession||null,taskIndex:l?.taskIndex??null,taskCount:l?.taskCount??null,status:c,startedAt:d?d*1e3:l?.startedAt??n}}}return r}o(Gf,"rosterHelpers");function If(e,t){return{
index:Zt(e.task_index)??t,status:Ws(Ue(e.status)||(e.error?"failed":"completed"),!0),summary:On(e.summary||e.error,400)||null,duration:Zt(e.duration_seconds),subagentId:Ue(e.subagent_id)||null,model:Ue(
e.model)||null}}o(If,"outcomeOf");var Ad=o(e=>Array.isArray(e)?e.filter(t=>t&&typeof t=="object"):[],"entries");function Ff(e){if(!e||typeof e!="object")return null;let t=Ad(e.results),n=Ue(e.delegation_id)||
null;if(!n&&!t.length)return null;let r=Array.isArray(e.goals)?e.goals.map(d=>On(d,400)):[],s=Ad(e.refused).map(If),i=Array.isArray(e.subagent_ids)?e.subagent_ids.map(d=>Ue(d)||null):[],l=r.length?r.map(
(d,p)=>p).filter(d=>!s.some(p=>p.index===d)):i.map((d,p)=>p),c=[];return i.forEach((d,p)=>{c[l[p]??p]=d}),{delegationId:n,goals:r,started:l,subagentIds:Array.from(c,d=>d??null),refused:s,units:Ad(e.units).
map(d=>({delegationId:Ue(d.delegation_id)||null,indexes:Array.isArray(d.task_indexes)?d.task_indexes.filter(p=>Zt(p)!=null):[]})),results:t.map(If)}}o(Ff,"delegationOf");var Z1={Completed:"done",Incomplete:"\
done",Cancelled:"stopped",Interrupted:"stopped"},eA=/^Subagent Tasks? ([A-Za-z ]+?): ([\s\S]*?)(?: \(\d+ tasks\))?$/,tA=/^--- [✓✗⚠] TASK (\d+)\/\d+(?:: [\s\S]*?)? {2}\(status=([a-z_]+)[^\n]*\) ---\r?\n/gm;
function nA(e){let t=e?.display_metadata;if(typeof t=="string")try{return JSON.parse(t)??{}}catch{return{}}return t&&typeof t=="object"?t:{}}o(nA,"metadataOf");function rA(e){if(e.startsWith("[ASYNC D\
ELEGATION BATCH COMPLETE")){let i=[...e.matchAll(tA)];return i.map((l,c)=>{let d=i[c+1]?.index??e.length,p=e.slice(l.index+l[0].length,d).replace(/\nFull live transcript[^\n]*/g,""),u=/, ([\d.]+)s(?:,|\) ---)/.
exec(l[0])?.[1];return{index:Number(l[1])-1,status:Ws(l[2],!0),summary:On(p,400)||null,duration:u?Number(u):null}})}let t=/^Status: ([a-z_]+)/m.exec(e)?.[1],n=/^\[ASYNC DELEGATION TASK FAILED[^\]]*, task (\d+)\/\d+\]/.
exec(e)?.[1],r=n?/^Error: (.*)$/m.exec(e)?.[1]??"":/^--- (?:RESULT|ERROR) ---\r?\n([\s\S]*)$/m.exec(e)?.[1]??"",s=/Duration: ([\d.]+)s/.exec(e)?.[1];return t?[{index:n?Number(n)-1:0,status:Ws(t,!0),summary:On(
r,400)||null,duration:s?Number(s):null}]:[]}o(rA,"noticeTasks");function Sa(e){return e?.display_kind?e.display_kind===kd:V1.test(Ue(e?.text??e?.content))}o(Sa,"isHelperNotice");function Ea(e,t=Ue(e?.
text)||Ue(e?.content)){let n=nA(e),r=Ue(e?.display_text)||Ue(n.display_text),s=eA.exec(r.trim()),i=rA(t),l=Zt(n.task_count)??(i.length||1),d=(Zt(n.failed_count)??i.filter(u=>u.status==="failed").length)<
l?"done":"failed",p=s?Z1[s[1]]??(/Issues/.test(s[1])?d:"failed"):i.length?d:"done";return{delegationId:Ue(n.delegation_id)||/^\[ASYNC DELEGATION[^\]—]*— ([^\],]+)/.exec(t)?.[1]?.trim()||null,title:On(
s?.[2]??/^Original goal: (.*)$/m.exec(t)?.[1]??"",200),outcome:p,line:l===1?i[0]?.summary??null:null,count:l,tasks:i,early:t.startsWith("[ASYNC DELEGATION TASK FAILED")}}o(Ea,"helperNotice");function Ka(e){
let t=new Map;for(let n of e.map(r=>r.notice).filter(r=>r?.delegationId))t.set(n.delegationId,[...t.get(n.delegationId)??[],n]);return t}o(Ka,"noticesOf");function Na(e,t,n){let r=[t.delegationId,...t.
units.filter(i=>i.indexes.includes(n)).map(i=>i.delegationId)],s=null;for(let i of r.flatMap(l=>l?e.get(l)??[]:[]))s=i.tasks.find(l=>l.index===n)??(i.tasks.length||i.early?null:{index:n,status:i.outcome,
summary:null,duration:null})??s;return s}o(Na,"noticedTask");var oA=new Set(["added","changed","removed"]),sA=new Set(["passed","failed","not run","blocked","needs review"]),iA=100,aA=9,lA=160,jt=o((e,t)=>typeof e=="string"&&e.trim()?e.trim().slice(0,t):null,"l\
ine"),zo=o((e,t,n)=>Array.isArray(e)?e.map(r=>jt(r,n)).filter(Boolean).slice(0,t):[],"lines");function Sd(e,t,n=null){let r=jt(e,lA);return r?{reason:r,notVerified:zo(t,8,300),notCurrent:jt(n,300)}:null}
o(Sd,"normalizeUnfinished");function Ed(...e){let t=e.filter(Boolean);return t.length?{reason:t[0].reason,notVerified:[...new Set(t.flatMap(n=>n.notVerified))],notCurrent:t.find(n=>n.notCurrent)?.notCurrent??
null}:null}o(Ed,"mergeUnfinished");function Kd(e){if(!e||typeof e!="object")return null;let t=jt(e.title,60),n=jt(e.summary,400);if(!t&&!n)return null;let r=(Array.isArray(e.checks)?e.checks:[]).map(s=>({
id:jt(s?.id,aA),text:jt(s?.text,100),result:sA.has(s?.result)?s.result:"not run"})).filter(s=>s.id&&s.text).slice(0,iA);return{title:t,summary:n,changes:(Array.isArray(e.changes)?e.changes:[]).map(s=>({
kind:oA.has(s?.kind)?s.kind:"changed",text:jt(s?.text,140),asset:jt(s?.asset,4096)})).filter(s=>s.text).slice(0,8),questions:(Array.isArray(e.questions)?e.questions:[]).slice(0,6).map(s=>({check:jt(s?.
check,80),question:jt(s?.question,140),works:jt(s?.works,32),issues:zo(s?.issues,2,32)})).filter(s=>s.check&&s.question&&s.works&&s.issues.length),tested:zo(e.tested,6,100),untested:zo(e.untested,6,100),
checks:r,difficulty:jt(e.difficulty,240),notes:zo(e.notes,3,200),suggestions:zo(e.suggestions,4,60),unfinished:Sd(e.unfinished,e.notVerified)}}o(Kd,"normalizeReport");var $s=o(e=>`${e.id} · ${e.text}`,
"checkLine");function Lf(e){let t=e?.checks??[],n=new Set(["passed","failed"]);return{tested:[...e?.tested??[],...t.filter(r=>r.result==="passed").map($s)],failed:t.filter(r=>r.result==="failed").map(
$s),untested:[...e?.untested??[],...t.filter(r=>!n.has(r.result)).map(r=>`${$s(r)}${r.result==="not run"?"":` (${r.result})`}`)]}}o(Lf,"reportLines");var jo=o((e,t)=>String(e??"")===Aa?Kd(t):null,"rep\
ortOf");function bn(e){if(e&&typeof e=="object")return e._multimodal?bn(e.text_summary??e.content?.[0]?.text):e;if(typeof e=="string")try{let t=JSON.parse(e);return t&&typeof t=="object"?t:null}catch{return null}
return null}o(bn,"toolResultObject");function jf(e,t){if(typeof t?.buildRef=="string"&&t.buildRef)return t.buildRef;let n=t?.truncated===!0?t.output:e,r=typeof n=="string"&&n.startsWith(`<persisted-ou\
tput>
`)?n.split(/^Preview \(first [0-9]+ chars\):\n/m,2)[1]:t?.truncated===!0?n:null;return/^\{\s*"buildRef"\s*:\s*"([0-9a-f]{32})"\s*[,}]/.exec(r??"")?.[1]??null}o(jf,"toolBuildRef");function Uf(e){if(typeof e==
"string")try{return JSON.parse(e)}catch{return null}return e}o(Uf,"jsonValue");function zf(e){let t=Uf(e);return t&&typeof t=="object"?t:null}o(zf,"callArgs");function en(e,t,n){let r=zf(n);if(t==="to\
ol_call"){let s=Uf(r?.calls??(r?.name?[r]:null)),i=Array.isArray(s)?s:s&&typeof s=="object"?[s]:[];if(i.length)return i.map((l,c)=>({id:e==null||i.length===1?e:`${e}:${c}`,name:String(l?.name??"tool").
trim(),args:zf(l?.arguments)}))}return[{id:e,name:String(t??"tool"),args:r}]}o(en,"unwrapCalls");function Ca(e){let t=bn(e?.result);return!!(e?.error||e?.is_error===!0||t?.ok===!1||t?.isError===!0||t?.structuredContent?.success===!1||t&&typeof t.error=="string"&&t.error)}o(Ca,"toolFailed");function cA(e,t){
return t.success!==!1?null:(Array.isArray(t.diagnostics)?t.diagnostics:[]).find(s=>s?.severity==="error"&&typeof s.message=="string")?.message??(typeof e.result=="string"&&e.result?e.result:null)}o(cA,
"engineError");var dA=["name","file_path","path","command","image_url","assetPath","outputPath","sourcePath","kind","query","url","question","questions","goal","sceneId","note","action"],pA=16;function Qr(e){
if(!e||typeof e!="object")return null;let t={};for(let n of dA){let r=e[n];typeof r=="string"?t[n]=r.length>400?`${r.slice(0,400)}…`:r:n==="questions"&&Array.isArray(r)&&(t.questions=r.slice(0,8).map(
s=>typeof s=="string"?s:String(s?.question??"")).filter(Boolean))}return Array.isArray(e.tasks)&&(t.goals=e.tasks.slice(0,pA).map(n=>String(n?.goal??"").trim().slice(0,400))),Object.keys(t).length?t:null}
o(Qr,"stepArgs");function Ba(e,t,n=!0){let r=bn(t),s=n&&e===Yr?jf(t,r):null;if(!r&&!s)return null;let i=r??{},l=i.structuredContent&&typeof i.structuredContent=="object"?i.structuredContent:{},c=o(g=>typeof g==
"string"&&g?g:null,"text"),d=(Array.isArray(i.images)?i.images:[]).map(g=>typeof g?.file=="string"?g.file.replace(/^MEDIA:/,""):null).filter(Boolean),p=String(e??"")===Aa&&i.ok===!0?Kd(i.report):null,
u=String(e??"")===Us&&i.ok===!0,h=(Array.isArray(l.imported)?l.imported:[]).map(g=>c(g?.assetPath)).filter(Boolean),m=String(e??"")===pr?Ff(i):null;return{error:(c(i.error)??cA(i,l))?.slice(0,400)??null,
projectRoot:c(l.projectRoot),assetPath:c(l.assetPath),...h.length?{assetPaths:h}:{},outputPath:c(l.outputPath)??(c(l.path)&&/\.(png|gif)$/i.test(l.path)?l.path:null),buildRef:s,images:/(?:^|_)emulator_/.
test(String(e))?d:d.slice(0,8),note:u?c(i.studio?.note):null,unfinished:u?Sd(i.unfinished?.request,i.unfinished?.notVerified,i.unfinished?.notCurrent):null,report:p,reportedAt:p&&Number.isFinite(i.reportedAt)&&
i.reportedAt>0?i.reportedAt:null,...m?{helpers:m}:{}}}o(Ba,"stepInfo");function Gn(e,t){if(!t||typeof t!="object")return e;let n=e.info??{},r={model:typeof t.model=="string"&&t.model?t.model:n.model??
null,provider:typeof t.provider=="string"&&t.provider?t.provider:n.provider??null,effort:typeof t.reasoning_effort=="string"?t.reasoning_effort:n.effort??"",fast:typeof t.fast=="boolean"?t.fast:n.fast??
!1};return r.model===n.model&&r.provider===n.provider&&r.effort===n.effort&&r.fast===n.fast?e:{...e,info:r}}o(Gn,"withInfo");var Ra=fe(null),Nd=o(()=>Ra.get(),"buildShowing"),ur=fe({});function Wo(e,t){let n=ur.get();ur.set({...n,[e]:{seq:(n[e]?.seq??0)+1,text:t}})}o(Wo,"injectBuildDraft");var Be=fe({}),Ma=o(e=>!!(e?.runtime&&
!e.busy&&!e.opening&&!e.queued?.length&&!e.lost?.length),"buildChatIdle"),mr=fe(new Set),Ut=new Map,qs=o(e=>Ut.has(e),"isBuildSession"),Uo=new Map,Wf=["message.start","message.delta","message.interim",
"message.complete","reasoning.delta","reasoning.available","thinking.delta","status.update","tool.generating","tool.start","tool.progress","tool.complete","approval.request","clarify.request","approva\
l.settled","clarify.settled","error","session.replay_gap","session.info",...ka],$o=fe(null),Ta=o((e,{key:t,id:n,origin:r})=>$o.set({stored:e,key:t,id:n,origin:r}),"openHelperPanel"),Pa=o(()=>$o.set(null),
"closeHelperPanel"),$f=o(()=>typeof Ur=="function"?Ur():globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.random().toString(16).slice(2)}`,"newId");async function Cd(){let e=pt()?.route;if(!e||
typeof I.retainProfile!="function")return;let t=JSON.stringify([e.connectionId??or(),He(e)??"default"]),n=Uo.get(t);if(n){await n;return}let r=Promise.resolve().then(()=>I.retainProfile(e,{spawnPriority:"\
foreground"})).catch(s=>{Uo.get(t)===r&&Uo.delete(t),console.warn("[hermretro] could not keep the studio profile connection open:",me(s).message)});Uo.set(t,r),await r}o(Cd,"retainChatRoute");function _a(e){
return{...e,openId:null,runtime:null,seq:null,epoch:null,segments:{},opening:!1,unsettled:!1,waiting:!1,failure:null}}o(_a,"detachedChat");function qf(){for(let n of Uo.values())n.then(r=>r?.()).catch(
()=>{});Uo.clear(),Ut.clear();let e=Be.get(),t=Object.entries(e).filter(([,n])=>n.runtime||n.opening);if(t.length){let n={...e};for(let[r,s]of t)n[r]=_a(s);Be.set(n)}}o(qf,"releaseBuildChats");async function Qe(e,t={},n){
let r=pt();if(!r)throw new dn;let{route:s}=r;return s?I.requestProfile(s,e,t,n,{spawnPriority:"foreground"}):I.request(e,t,n)}o(Qe,"chatRequest");function Hf(e=[]){let t=new Set(e);for(let[n,r]of Ut)t.
has(r)&&Ut.delete(n);for(let n of t)Be.get()[n]&&Re(n,r=>({..._a(r),busy:!1,missing:!0,deleted:!0}))}o(Hf,"forgetDeletedChats");function Re(e,t){let n=Be.get(),r=n[e]??{stored:e,items:[],busy:!1,segments:{}},
s=t(r);s!==r&&Be.set({...n,[e]:s})}o(Re,"patchChat");var Yf=new Map;async function Ia(e,t){let n=Be.get()[e];return n?.runtime?(Re(e,r=>({...r,heldPick:{...r.heldPick??{},...t}})),n.busy?{ok:!0,held:!0}:Fn(e)):{ok:!1}}o(Ia,"pickBuildModel");async function Fn(e,{
confirmed:t=!1}={}){let n=Be.get()[e],r=n?.heldPick;if(!n?.runtime||!r||n.applyingPick)return{ok:!1};Re(e,s=>({...s,applyingPick:!0}));try{if(r.model&&r.provider){let l=await Qe("config.set",{session_id:n.
runtime,key:"model",value:`${r.model} --provider ${r.provider} --session`,...t?{confirm_expensive_model:!0}:{}});if(l?.confirm_required)return Re(e,c=>({...c,applyingPick:!1,pickConfirm:{message:String(
l.confirm_message||"This model costs more to run.")}})),{ok:!1,confirm:!0};Re(e,c=>Gn(c,{model:r.model,provider:r.provider}))}r.effort&&(await Qe("config.set",{session_id:n.runtime,key:"reasoning",value:r.
effort}),Re(e,l=>Gn(l,{reasoning_effort:r.effort})));let s=r.fast===!0&&r.model&&r.fastOk===!1?!1:r.fast;typeof s=="boolean"&&(await Qe("config.set",{session_id:n.runtime,key:"fast",value:s?"fast":"no\
rmal"}),Re(e,l=>Gn(l,{fast:s}))),Re(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l,h=c&&c!==r?c:null;return h?{...u,heldPick:h}:u});let i=Be.get()[e];return i?.heldPick&&!i.busy&&Fn(e),{ok:!0}}catch(s){
let{message:i}=me(s);return Yf.set(e,Date.now()),Re(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l;return u}),I.notify({kind:"error",message:`Could not switch: ${i}`}),{ok:!1}}}o(Fn,"applyB\
uildPick");async function Qf(e,t=3e4){let n=Date.now();for(;Date.now()-n<t;){let r=Be.get()[e];if((Yf.get(e)??0)>=n)return{ok:!1};if(!r?.heldPick||r.pickConfirm)return{ok:!0};r.applyingPick?await new Promise(
s=>setTimeout(s,25)):await Fn(e)}return{ok:!0}}o(Qf,"settleBuildPick");function Vf(e){Re(e,t=>{let{heldPick:n,pickConfirm:r,applyingPick:s,...i}=t;return i})}o(Vf,"cancelBuildPick");var uA=200;function mA(e){let t=Ka(e);return e.some(n=>n.kind==="tools"&&n.tools.some(r=>{let s=r.info?.helpers;return r.name===pr&&(r.state==="running"||s&&!s.results.length&&s.started.some(i=>!Na(t,
s,i)))}))}o(mA,"helpersMayRun");async function Jf(e){let t=Be.get()[e];if(!(!t?.runtime||!mA(t.items??[])))try{let n=await Qe("subagent.list",{session_id:t.runtime});Array.isArray(n?.subagents)&&Re(e,
r=>({...r,helpers:Gf(r.helpers,n.subagents)}))}catch{}}o(Jf,"refreshHelpers");async function Da(e,t){let n=Be.get()[e]?.runtime;if(!n||!t.length)return;let r=await Promise.all(t.map(i=>Qe("subagent.in\
terrupt",{session_id:n,subagent_id:i}).then(l=>l?.found===!1?"It had already finished.":null,l=>me(l).message))),s=r.find(Boolean);s&&r.every(Boolean)&&I.notify({kind:"error",message:`Could not stop t\
he helper: ${s}`})}o(Da,"stopHelpers");async function Xf(e,t,n=null){let r=Be.get()[e]?.runtime;return r?Qe("session.transcript",{session_id:r,subagent_id:t,order:"oldest",limit:uA,...n?{cursor:n}:{}}):
null}o(Xf,"readHelperTranscript");var fA=new Set(["signature","projection","data","type"]);function Bd(e,t){if(Array.isArray(e))e.forEach(n=>Bd(n,t));else if(e&&typeof e=="object"){t(e.type==="reasoning.summary"?e.summary:e.type==="re\
asoning.text"?e.text:e.thinking);for(let[n,r]of Object.entries(e))fA.has(n)||Bd(r,t)}}o(Bd,"nestedReasoning");function hA(e){let t=e;if(typeof t=="string"){if(!/^\s*[[{]/.test(t))return t.trim();try{t=
JSON.parse(t)}catch{return""}}let n=[],r=o(s=>{let i=typeof s=="string"?s.trim():"";i&&!n.includes(i)&&n.push(i)},"keep");for(let s of Array.isArray(t)?t:[t])r(typeof s=="string"?s:[s?.summary,s?.thinking,
s?.content,s?.text].find(i=>typeof i=="string"&&i.trim())),Bd(s,r);return n.join(`

`)}o(hA,"detailsText");function Zf(e){return Array.isArray(e)?new Map(e.filter(t=>t?.row_id!=null).map(t=>[t.row_id,t])):null}o(Zf,"displayRows");function eh(e,t){let n=t&&e.row_id!=null?t.get(e.row_id):
e;return typeof n?.display_reasoning=="string"?n.display_reasoning.trim():[n?.reasoning,n?.reasoning_content].find(s=>typeof s=="string"&&s.trim())?.trim()??hA(n?.reasoning_details)}o(eh,"storedThough\
t");function Rd(e,t){return t?e.map(n=>n.held?{...n,held:!1}:n):e.filter(n=>!n.held)}o(Rd,"settledThoughts");function th(e,t,n){let r=e.at(-1)?.kind==="assistant"?e.length-1:e.length;return[...e.slice(
0,r),{kind:"thought",open:!1,text:t,at:e[r]?.at??n},...e.slice(r)]}o(th,"thoughtBeforeWords");function gA(e){return typeof e.text=="string"&&e.text?e.text:typeof e.content=="string"?e.content:Array.isArray(e.content)?e.content.map(t=>t?.type==="text"&&typeof t.text=="string"?t.text:"").join(""):
""}o(gA,"messageText");function bA(e,t,n,r){if(!e)return null;let{steps:s,finished:i}=e;if(r===s.length){let c=s[n];return!i.has(c)&&(c.name===t.name||t.name==="tool")?c:null}let l=s.filter(c=>c.name===
t.name&&!i.has(c));return l.length===1?l[0]:null}o(bA,"matchingStep");function Ln(e,t=!1,n=null,r=!1,s=!1){let i=[],l=Zf(n),c=new Map,d=!1,p=null,u=0,h=0,m=null,g=r?new Map:null,b=o(()=>{if(d){let x=i.
findLast(K=>K.kind==="user"&&!K.followup)?.at??null;i.push({kind:"end",status:"complete",at:p,startedAt:x,history:!0})}d=!1,c.clear()},"closeTurn"),y=o((x,K,w,k,A)=>{let v={id:`history-${u++}`,gatewayId:x.
id,name:x.name,args:Qr(x.args),report:jo(x.name,x.args),state:x.name===Yr?"unknown":"done",startedAt:K},N=i[i.length-1];return r&&Object.assign(v,{sent:x.args,call:`${k}:${w}`,member:A}),N?.kind==="to\
ols"?N.tools.push(v):i.push({kind:"tools",tools:[v]}),v},"addTool");for(let x of Array.isArray(e)?e:[]){if(!x||x.display_kind==="hidden")continue;let K=gA(x),w=Number.isFinite(x.timestamp)&&x.timestamp>
0?x.timestamp:null,k=w===null?null:w*1e3;if(x.role==="user"){if(!K.trim())continue;if(Sa({...x,text:K})){let v=Ea(x,K);b(),i.push({kind:"user",text:v.title,at:k,notice:v});continue}let A=x.display_kind===
"steer";A||b(),i.push({kind:"user",text:K,at:k,followup:A})}else if(x.role==="assistant"){d=!0,s&&i.push({kind:"call",number:++h,at:k,took:k&&m?(k-m)/1e3:null});let A=eh(x,l);A&&i.push({kind:"thought",
open:!1,held:!0,text:A,at:k}),K.trim()&&i.push({kind:"assistant",open:!1,text:K,at:k});for(let v of Array.isArray(x.tool_calls)?x.tool_calls:[]){let N=v?.id??null,T=v?.function?.name??v?.name,C=g?.get(
N)??0,E=en(N,T,v?.function?.arguments??v?.args).map((S,_)=>y(S,k,N,C,_));g?.set(N,C+1),N&&c.set(N,{name:T,steps:E,finished:new Set})}}else if(x.role==="tool"){d=!0;let A=x.tool_call_id??null,v=x.name??
x.tool_name,N=c.get(A),T=en(A,v,x.args),C=K||x.content,E=bn(C),S=Ca({result:E}),_=T.length===1&&(!N||N.steps.length===1),R=N?.name==="tool_call"&&T.length===1&&["tool_call","tool"].includes(T[0].name),
P;R&&(_||S)?P=N.steps.filter(M=>!N.finished.has(M)):P=T.map((M,O)=>{let F=bA(N,M,O,T.length)??y(M,k,A,(g?.get(A)??0)-1);return F.args=F.args??Qr(M.args),r&&(F.sent=F.sent??M.args),F});for(let M of P)M.
finishedAt=k,k&&M.startedAt&&(M.duration=Math.max(0,(k-M.startedAt)/1e3)),_&&typeof A=="string"&&w!==null&&(M.resultCall={id:A,timestamp:w}),C&&(r&&(M.returned=C),M.info=Ba(M.name,C,_)??M.info,S?M.state=
"failed":M.state==="unknown"&&(M.info?.buildRef||E?.ok===!0||E?.structuredContent?.success===!0)&&(M.state="done")),N?.steps.includes(M)&&N.finished.add(M);N&&(R||N.finished.size===N.steps.length)&&c.
delete(A)}k&&(p=k),s&&(m=k)}if(t)for(let[x,{steps:K,finished:w}]of c)for(let k of K.filter(A=>!w.has(A)))Object.assign(k,{state:"running",callId:x,turn:null});else b();return i}o(Ln,"historyItems");var xA=400;async function nh(e){let t=(await Qe("config.get",{key:"show_reasoning",session_id:e},1e4).catch(()=>null))?.value;return t==="1"?!0:t==="0"?!1:null}o(nh,"thoughtsShown");async function yA(e,t,n){
let r=n.flatMap(i=>i.kind==="tools"?i.tools:[]).filter(i=>i.name===Yr&&i.state==="unknown"&&i.resultCall&&!i.args?.sourcePath);if(!t||!r.length)return new Set;let s=await ga(t,e).catch(()=>!1);return new Set(
r.filter(i=>ba(i,s)))}o(yA,"confirmedBuilds");function rh(e,t,n,r){return[r.some(s=>s.held)?nh(n).then(s=>({shown:s,confirmed:new Set})):null,yA(e,t,r).then(s=>({shown:null,confirmed:s}))].filter(Boolean)}
o(rh,"historyAnswers");function oh(e,t){return new Promise(n=>{let r=o(()=>{s(),clearTimeout(i),n()},"done"),s=Be.listen(l=>l[e]?.busy&&r()),i=setTimeout(r,xA);Promise.all(t).then(r)})}o(oh,"answersSo\
on");function sh(e,{shown:t,confirmed:n}){let r=n.size?e.map(s=>s.kind==="tools"&&s.tools.some(i=>n.has(i))?{...s,tools:s.tools.map(i=>n.has(i)?{...i,state:"done"}:i)}:s):e;return t===null?r:Rd(r,t)}o(
sh,"answered");async function ih(e,t){if(!Be.get()[e]?.items.some(r=>r.held))return;let n=await nh(t);n!==null&&Re(e,r=>({...r,items:Rd(r.items,n)}))}o(ih,"settleThoughts");var qo=o(e=>e.items[e.items.length-1],"lastItem");function et(e){let t=qo(e);return(t?.kind==="assistant"||t?.kind==="thought")&&t.open?{...e,items:[...e.items.slice(0,-1),{...t,open:!1}]}:e}o(et,"sea\
lText");function ah(e,t,n,r){let s=qo(e);return s?.kind===t&&s.open?{...e,items:[...e.items.slice(0,-1),{...s,text:s.text+n}]}:{...e,items:[...et(e).items,{kind:t,open:!0,text:n,at:r}]}}o(ah,"appendTe\
xt");function Md(e,t,n){if(!t)return e;let r=o(s=>s.callId===t&&s.state==="running"&&s.turn===(e.turn??null),"matches");for(let s=e.items.length-1;s>=0;s--){let i=e.items[s];if(i.kind==="user"&&!i.followup||
i.kind==="end")break;if(i.kind==="tools"&&i.tools.some(r)){let l=[...e.items];return l[s]={...i,tools:i.tools.map(c=>r(c)?n(c):c)},{...e,items:l}}}return e}o(Md,"updateTool");function Vr(e,t=Date.now()){
return t-(e.lastEventAt??0)>500?{...e,lastEventAt:t}:e}o(Vr,"touched");function wA(e){if(!e.busy)return!1;for(let t=e.items.length-1;t>=0;t--){let n=e.items[t];if(n.kind==="user"&&!n.followup||n.kind===
"end")return!1;if(n.kind==="tools"&&n.tools.some(r=>r.name===pr&&r.state==="running"))return!0}return!1}o(wA,"waitsOnHelpers");function Hs(e,t){return e.activity===t?e:{...e,activity:t}}o(Hs,"withActi\
vity");function Ho(e,t,n=Date.now()){let r=et(e).items.map(s=>s.kind==="tools"&&s.tools.some(i=>i.state==="running")?{...s,tools:s.tools.map(i=>i.state==="running"?{...i,state:t==="interrupted"?"stopp\
ed":"done"}:i)}:s);return{...e,items:[...r,{kind:"end",status:t,at:n,startedAt:e.turnStartedAt??null}],busy:!1,waiting:!1,turnText:0,activity:null,turnStartedAt:null,lastCompleteAt:n,lastEventAt:n}}o(
Ho,"endTurn");function Oa(e){return Array.isArray(e)?e.filter(t=>t?.status==="unknown"&&typeof t.admission_id=="string").map(t=>({id:t.admission_id})):[]}o(Oa,"lostTurns");function lh(e,t){return(Array.
isArray(e)?e:[]).filter(n=>n?.status==="queued"&&typeof n.text=="string"&&n.text).map(n=>Sa(n)?{kind:"user",text:n.text,at:t,helperNotice:!0}:{kind:"user",text:n.text,at:t})}o(lh,"queuedTurns");var Td=o(
e=>(e?.queued??[]).filter(t=>!t.helperNotice),"waitingMessages");function ch(e,t){let n=t.payload??{},r=t.replay_epoch??n.replay_epoch;if(typeof r=="string"&&r!==e.epoch&&(e={...e,epoch:r,seq:null,segments:{}}),
typeof t.seq=="number"){if(typeof e.seq=="number"&&t.seq<=e.seq)return e;e={...e,seq:t.seq}}let s=Date.now();if(t.type?.startsWith("tool.")&&n.turn_id&&e.turn&&(n.turn_id!==e.turn||!e.busy&&qo(e)?.kind===
"end"))return e;if(ka.includes(t.type)){let i=Of(e.helpers,t,s);return i===e.helpers?e:wA(e)?Vr({...e,helpers:i},s):{...e,helpers:i}}switch(t.type){case"message.start":{let i=!e.busy||qo(e)?.kind==="e\
nd",[l,...c]=i?e.queued??[]:[];if(n.display_kind===kd){let d=Ea(n);e={...et(e),items:[...et(e).items,{kind:"user",text:d.title,at:s,notice:d}],queued:l?.helperNotice?c:e.queued}}else if(l){let d=l.helperNotice?
{kind:"user",text:l.text,at:s}:{...l,at:s};e={...et(e),items:[...et(e).items,d],queued:c}}return{...et(e),busy:!0,turn:n.turn_id??null,turnText:0,segments:{},activity:"thinking",turnStartedAt:e.busy&&
e.turnStartedAt?e.turnStartedAt:s,lastEventAt:s}}case"message.delta":{if(n.text==null)return et(e);let i=String(n.text);if(typeof n.offset=="number"){let l=`${n.turn_id??""}:${n.segment??0}`,c=e.segments?.[l]??
0;if(n.offset+i.length<=c)return e;i=n.offset<c?i.slice(c-n.offset):i,e={...e,segments:{...e.segments,[l]:n.offset+n.text.length}}}return i?Vr(Hs({...ah(e,"assistant",i,s),turnText:(e.turnText??0)+i.length},
"writing"),s):e}case"reasoning.delta":case"thinking.delta":{let i=t.type==="reasoning.delta"&&typeof n.text=="string"?n.text:"";return e.busy?Vr(Hs(i?ah(e,"thought",i,s):e,"thinking"),s):e}case"reason\
ing.available":return e.busy&&n.text?Vr({...e,items:th(e.items,String(n.text),s)},s):e;case"status.update":{let i=String(n.kind??"");return/compress|compact/.test(i)&&e.busy?Vr(Hs(e,"compacting"),s):e.
activity==="compacting"&&i==="ready"?Hs(e,"thinking"):e}case"message.interim":return n.already_streamed||!n.text?et(e):{...et(e),items:[...et(e).items,{kind:"assistant",open:!1,text:String(n.text),at:s}],
turnText:(e.turnText??0)+1};case"tool.generating":return e.busy?Vr(Hs(e,"preparing"),s):e;case"tool.start":{if(n.tool_id!=null&&Md(e,n.tool_id,p=>p)!==e)return e;let i=et(e),l=en(n.tool_id??`t${s}`,String(
n.name??""),n.args).map(p=>({id:p.id,callId:n.tool_id,turn:e.turn??null,name:p.name,args:Qr(p.args),report:jo(p.name,p.args),preview:n.preview??n.context??null,state:"running",startedAt:s})),c=qo(i),d=c?.
kind==="tools"?[...i.items.slice(0,-1),{...c,tools:[...c.tools,...l]}]:[...i.items,{kind:"tools",tools:l}];return{...i,items:d,activity:"tool",lastEventAt:s}}case"tool.progress":{let i={percent:typeof n.
percent=="number"?n.percent:null,message:n.message??null};return Vr(Md(e,n.tool_id,l=>({...l,progress:i})),s)}case"tool.complete":{let i=en(n.tool_id||`t${s}`,String(n.name??""),n.args),l=o(p=>({...p,
args:p.args??Qr(n.args),report:p.report??jo(p.name,i[0]?.args),state:Ca(n)?"failed":"done",summary:n.summary??null,finishedAt:s,duration:typeof n.duration_s=="number"?n.duration_s:p.startedAt?(s-p.startedAt)/
1e3:null,image:typeof n.image_path=="string"?n.image_path:null,info:Ba(p.name,n.result,(p.gatewayId??p.id)===n.tool_id||!n.tool_id&&i.length===1),progress:null}),"done"),c=Md(e,n.tool_id,l);return{...c!==
e?c:{...et(e),items:[...et(e).items,{kind:"tools",tools:i.map(p=>l({id:p.id,name:p.name,args:Qr(p.args),report:jo(p.name,p.args)}))}]},activity:e.busy?"thinking":e.activity,lastEventAt:s}}case"message\
.complete":{if(!e.busy&&qo(e)?.kind==="end")return e;let i=et(e),l=typeof n.text=="string"?n.text:"";l&&!n.response_reused&&!(e.turnText>0)&&(i={...i,items:[...i.items,{kind:"assistant",open:!1,text:l,
at:s}]});let c=n.error??n.failure_reason??(n.status==="error"?"The turn failed.":null);return c&&(i={...i,items:[...i.items,{kind:"error",text:String(c)}]}),Ho(i,n.status==="interrupted"?"interrupted":
c?"error":"complete",s)}case"approval.request":case"clarify.request":{let i=n.request_id??n.prompt_id??null;return i&&e.items.some(l=>l.requestId===i)?e:{...et(e),waiting:!0,lastEventAt:s,items:[...et(
e).items,{kind:t.type==="approval.request"?"approval":"clarify",payload:n,requestId:i}]}}case"approval.settled":case"clarify.settled":{let i=n.request_id??n.prompt_id??null,l=e.items.map(c=>i&&c.requestId===
i&&!c.answered?{...c,answered:"answered"}:c);return{...e,items:l,waiting:l.some(c=>c.requestId&&!c.answered)}}case"session.info":{let i=Gn(e,n);if(!Array.isArray(n.pending))return i;let l=Oa(n.pending),
c=i.lost??[],p=l.length!==c.length||l.some((u,h)=>u.id!==c[h].id)?{...i,lost:l}:i;return l.length&&p.busy&&n.running===!1?{...p,busy:!1,waiting:!1,activity:null,turnStartedAt:null}:p}case"error":{let i={
...et(e),items:[...et(e).items,{kind:"error",text:String(n.message??"Something went wrong.")}]};return e.busy?Ho(i,"error",s):{...i,busy:!1,waiting:!1}}default:return e}}o(ch,"reduceChat");var zn=null;function dh(){zn??=new Map}o(dh,"startPromptChecks");function ph(){for(let e of zn.values())clearTimeout(e);zn=null}o(ph,"stopPromptChecks");function vA(e){return!!(e?.busy&&e.items.some(t=>t.
kind==="tools"&&t.tools.some(n=>n.state==="running")))}o(vA,"toolRunning");function AA(e,t){let n=new Set(t.map(l=>l.id)),r=new Set(e.items.filter(l=>l.requestId).map(l=>l.requestId)),s=e.items.map(l=>l.
requestId&&!l.answered&&!n.has(l.requestId)?{...l,answered:"answered elsewhere"}:l),i=t.filter(l=>!r.has(l.id)).map(l=>({kind:l.method==="approval"?"approval":"clarify",requestId:l.id,payload:l.params??
{}}));return i.length||s.some((l,c)=>l!==e.items[c])?{...e,items:[...s,...i],waiting:i.length>0||s.some(l=>l.requestId&&!l.answered)}:e}o(AA,"mergeOpenRequests");async function kA(e,t){if(zn!==t)return;
t.delete(e);let n=Be.get()[e];if(!(!n?.runtime||!n.busy)){try{let r=await Qe("session.resume",{session_id:e,omit_messages:!0});if(zn!==t)return;let s=(Array.isArray(r?.open_requests)?r.open_requests:[]).
filter(i=>i&&typeof i.id=="string"&&(i.method==="clarify"||i.method==="approval"));Re(e,i=>{let l=AA(i.unreachable?{...i,unreachable:0}:i,s);return r?.running===!1&&!s.length&&l.busy?Ho(l,"complete"):
l}),zn===t&&!Be.get()[e]?.busy&&Be.get()[e]?.heldPick&&Fn(e)}catch{if(zn!==t)return;Re(e,r=>({...r,unreachable:(r.unreachable??0)+1}))}zn===t&&Be.get()[e]?.busy&&Yo(e,vA(Be.get()[e])?2500:4e3)}}o(kA,"\
checkOpenRequests");function Yo(e,t=1200){let n=zn;n&&!n.has(e)&&n.set(e,setTimeout(()=>{kA(e,n)},t))}o(Yo,"schedulePromptCheck");var Ys={once:"Allow once",session:"Allow for this chat",always:"Always\
 allow",deny:"Deny"};async function Ga(e,t){let n=Be.get()[e];if(n?.runtime||n?.opening)return;t??=n?.game;let r=Symbol(),s=o(()=>Be.get()[e]?.openId===r,"active");Re(e,i=>({...i,game:t,openId:r,opening:!0,failure:null}));
try{if(await Cd(),!s())return;let i=await Qe("session.resume",{session_id:e,display_projection:!0},6e4);if(!s())return;let l=i?.session_id;l&&Ut.set(l,e);let c=typeof i?.running=="boolean"?i.running:!!Be.
get()[e]?.busy,d=i?.pending??i?.info?.pending_submissions,p=Date.now(),u=Ln(i?.messages,c,i?.display_messages),h=!c&&!n?.items?.length;if(Re(e,g=>({...Gn(g,i?.info),runtime:l,opening:h,unsettled:h,items:g.
failedTurn?[...u,...g.failedTurn]:u,queued:lh(d,p),lost:Oa(d),lostFailure:null,missing:!1,busy:c,turn:null,activity:c?g.activity??"thinking":null,turnStartedAt:c?g.turnStartedAt??Date.now():null,lastEventAt:Date.
now(),unreachable:0})),!s())return;l&&c&&Yo(e),Jf(e);let m=rh(e,t,l,u);for(let g of m)g.then(b=>{s()&&Re(e,y=>({...y,items:sh(y.items,b)}))});if(h){if(await oh(e,m),!s())return;Re(e,g=>({...g,opening:!1,
unsettled:!1}))}}catch(i){if(!s())return;let{message:l}=me(i),c=i?.code===4007||/^session not found$/i.test(l.trim());Re(e,d=>({...d,opening:!1,unsettled:!1,failure:l,missing:c}))}}o(Ga,"openBuildChat");
async function Qs(e){if(!Be.get()[e]?.opening){for(let[n,r]of Ut)r===e&&Ut.delete(n);Re(e,_a),await Ga(e)}}o(Qs,"reopenBuildChat");async function Pd(e,t=null){await Cd();let n={...t?.model&&t?.provider?
{model:t.model,provider:t.provider}:{},...t?.effort?{reasoning_effort:t.effort}:{},...typeof t?.fast=="boolean"&&va.has(t?.provider)?{fast:t.fast}:{}},r=await Qe("session.create",{hidden:!0,source:"gu\
i",...n},6e4),s=r?.stored_session_id??r?.session_id,i=r?.session_id,l=r?.info;if(!s||!i)throw new Error("Hermes did not return a session.");if(r.message_count>0||r.messages?.length)throw new Error("He\
rmes returned an existing conversation. Your message was not sent.");if(n.model&&(l?.model!==n.model||l?.provider!==n.provider))throw new Error(`Hermes did not confirm ${n.model} (${n.provider}) for t\
he new conversation. Your message was not sent.`);return Ut.set(i,s),Re(s,c=>({...Gn(c,l),runtime:i,title:e,items:[]})),s}o(Pd,"createBuildChat");async function Jr(e,t,n=t,r=[],{mustLand:s=!1,assetChange:i=null,
retryInPlayer:l=!1}={}){if(Kt())return I.notify({kind:"warning",message:Xt}),!1;if(!Be.get()[e]?.runtime&&(await Ga(e),Kt()))return I.notify({kind:"warning",message:Xt}),!1;let c=Be.get()[e],d=c?.runtime&&
!c.busy&&c.heldPick?await Qf(e):{ok:!0},p=Be.get()[e];if(i&&(p?.assetChange!==i||!Ma(p)))return!1;let u=Date.now(),h=!!p?.runtime,m=!!p?.lost?.length,g=!!p?.busy||m,b=$f(),y={kind:"user",text:n,at:u,submission:b,
followup:!!p?.busy,...i?{assetChange:i}:{},...p?.info?.model?{model:p.info.model,effort:p.info.effort??""}:{},...r.length?{attachments:r}:{}};Re(e,K=>({...K,busy:h&&!m,activity:h&&!m?"thinking":K.activity,
turnStartedAt:h&&!m?K.busy&&K.turnStartedAt?K.turnStartedAt:u:K.turnStartedAt,lastEventAt:u,failedTurn:null,items:[...et(K).items,y]}));function x(K){let w={kind:"error",text:K};l||(w.resend={text:t,shown:n,
attachments:r}),Re(e,k=>{let A=Ho({...k,items:[...k.items,w]},"error");return{...A,failedTurn:[{...y,followup:!1},w,A.items.at(-1)]}})}if(o(x,"failed"),!p?.runtime)return x("This conversation could no\
t be opened, so the message was not sent."),!s;if(!d.ok)return x("The model change did not go through, so the message was not sent."),!s;Yo(e);try{let K=r.length?`${r.map(Pf).join(`
`)}
${t}`:t,w=await Qe("prompt.submit",{session_id:p.runtime,submission_id:b,text:K});g&&(w?.status==="queued"||w?.status==="streaming")&&Re(e,k=>{let A=k.items.findIndex(E=>E.submission===b);if(A===-1)return k;
let v={...k.items[A],followup:!1},N=k.items.filter(E=>E.submission!==b);if(w.status==="queued")return{...k,items:N,queued:[...k.queued??[],v]};let T=N.findIndex((E,S)=>S>=A&&E.kind==="end"),C=T===-1?A:
T+1;return{...k,items:[...N.slice(0,C),v,...N.slice(C)]}})}catch(K){let{message:w}=me(K);return x(w),/not.?found|4007|unknown session/i.test(w)&&Qs(e),!s}return!0}o(Jr,"sendBuildChat");async function _d(e){
let t=Be.get()[e];t?.runtime&&await Qe("session.interrupt",{session_id:t.runtime}).catch(()=>{})}o(_d,"stopBuildChat");async function uh(e){let t=Be.get()[e];if(!(!t?.runtime||t.resuming)){if(Kt()){I.
notify({kind:"warning",message:Xt});return}Re(e,n=>({...n,resuming:!0,lostFailure:null}));try{let n=await Qe("session.resume",{session_id:e,omit_messages:!0},6e4),r=n?.session_id??t.runtime,s=n?.pending??
n?.info?.pending_submissions??[];for(let l of Oa(s)){if(Kt()){Re(e,c=>({...c,resuming:!1})),I.notify({kind:"warning",message:Xt});return}await Qe("prompt.resolve_unknown",{session_id:r,admission_id:l.
id})}let i=Array.isArray(s)&&s.some(l=>l?.status==="queued");Re(e,l=>({...l,lost:[],resuming:!1})),i||await Jr(e,"Your last turn was cut off when Hermes restarted. Continue where you left off.","Conti\
nue")}catch(n){Re(e,r=>({...r,resuming:!1,lostFailure:me(n).message}))}}}o(uh,"resumeBuildChat");async function Id(e,t,n){let r=Be.get()[e];if(!r?.runtime)return;let s=t.payload??{},i;if(t.requestId&&
t.kind==="clarify")i=(async()=>{try{for(let[l,c]of Object.entries(n??{}))await Qe("clarify.lock",{request_id:t.requestId,question_id:l,answer:c??""})}catch(l){if(!me(l).notLoaded)throw l;if((await Qe(
"request.answer",{id:t.requestId,result:{answers:n,outcome:"submitted"}}))?.status==="expired")throw new Error("That question has already closed.")}})();else if(t.kind==="approval")i=Qe("approval.resp\
ond",{session_id:r.runtime,choice:n,...s.request_id?{request_id:s.request_id}:{}});else{let l=s.prompt_id??s.request_id,c=typeof n=="string"?n:Object.values(n??{}).filter(Boolean).join("; ");i=Qe("cla\
rify.respond",{session_id:r.runtime,answer:c,...l?{request_id:l}:{}})}try{await i;let l=typeof n=="string"?n:Object.values(n??{}).map(d=>d??"skipped").join("; "),c=typeof n=="string"?[Ys[n]??n]:Object.
values(n??{}).map(d=>String(d??"skipped"));Re(e,d=>({...d,waiting:!1,items:d.items.map(p=>p===t||t.requestId&&p.requestId===t.requestId?{...p,answered:l,answers:c}:p)}))}catch(l){I.notify({kind:"error",
message:`Could not answer Hermes: ${me(l).message}`})}}o(Id,"answerBuildPrompt");function xn(e){let t=pt();t&&typeof I.openSession=="function"&&I.openSession(e,t.profile?{profile:t.profile}:{}).catch(
n=>I.notify({kind:"error",message:`Could not open the chat: ${me(n).message}`}))}o(xn,"openInFullChat");var Xr=new Map;function Dd(e,t){e===t||!Xr.has(e)||(Xr.set(t,Xr.get(e)),Xr.delete(e))}o(Dd,"moveKeptState");function Vs(e,t){let[n,r]=B(()=>e!=null&&Xr.has(e)?Xr.get(e):t);return[n,o(i=>r(l=>{let c=typeof i==
"function"?i(l):i;return e!=null&&Xr.set(e,c),c}),"set")]}o(Vs,"useKeptState");var wt=o(e=>String(e??"").split(/[\\/]/).filter(Boolean).pop()??"","baseName"),Qo=o(e=>typeof e=="string"&&(e.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith("file://")),"isAbsolute"),Vo=o((e,t)=>e?
`${e.replace(/[\\/]+$/,"")}/${t.replace(/^\.?[\\/]+/,"")}`:null,"joinPath");function Fa({item:e,onRemove:t=null,disabled:n=!1}){let r=e.name||wt(e.path);return f("span",{className:e.image?"cs-b-chip mention pic":"cs-b-chip mention",title:e.path,children:[e.image?a("img",{alt:"",
src:e.image}):"@",r,t?a("button",{"aria-label":`Remove ${r}`,className:"cs-b-x",disabled:n,onClick:o(()=>t(e),"onClick"),type:"button",children:a(L,{name:"close",size:10})}):null]})}o(Fa,"AttachmentCh\
ip");var Jo=o(e=>typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e(),"later");var mh=new Map([[14743759,0],[8831084,1],[3172432,2],[464929,3]]),fh=new WeakMap;function fr(e,t){let n=t?t.join(","):"plain",r=fh.get(e);if(r||(r=new Map,fh.set(e,r)),r.has(n))return r.get(n);let s=document.
createElement("canvas");s.width=e.naturalWidth,s.height=e.naturalHeight;let i=s.getContext("2d");if(!i)return e;i.drawImage(e,0,0);try{let l=i.getImageData(0,0,s.width,s.height),c=l.data,d=t?.map(p=>parseInt(
String(p).replace("#",""),16));for(let p=0;p<c.length;p+=4){let u=c[p]<<16|c[p+1]<<8|c[p+2];if(u===6684416||c[p]<130&&c[p+1]>215&&c[p+2]<80)c[p+3]=0;else if(d&&mh.has(u)){let h=d[mh.get(u)];c[p]=h>>16&
255,c[p+1]=h>>8&255,c[p+2]=h&255}}i.putImageData(l,0,0)}catch{}return r.set(n,s),s}o(fr,"paintSheet");function Od(e){return e<16?0:e/2-8}o(Od,"spriteOriginX");function Zr(e,t,n,{width:r,height:s,left:i,
top:l,scale:c,flip:d=!1}){let p=Od(r);for(let u of n??[]){let h=p+(Number(u.x)||0),m=Number(u.y)||0,g=!!u.flipX!==d,b=d?r-h-8:h,y=s-16-m;e.save(),e.translate(i+(b+(g?8:0))*c,l+(y+(u.flipY?16:0))*c),e.
scale(g?-1:1,u.flipY?-1:1),e.drawImage(t,Number(u.sliceX)||0,Number(u.sliceY)||0,8,16,0,0,8*c,16*c),e.restore()}}o(Zr,"drawSpriteFrame");function hh(e){let t=e?.animations??[],n=o(r=>r.some(s=>s.length),
"filled");return t.map(r=>{if(n(r.frames))return{...r,flip:!1};if(e.flipLeft&&/left/i.test(r.name)){let s=t.find(i=>i.name===r.name.replace(/left/i,l=>l==="Left"?"Right":"right"));if(s&&n(s.frames))return{
...r,frames:s.frames,flip:!0}}return null}).filter(Boolean)}o(hh,"spriteAnimations");function La(e){let t=Number(e);return Number.isFinite(t)&&t>=0&&t<255?(t+1)*1e3/60:250}o(La,"spriteFrameMs");function gh(e,t){
return Object.assign(e,{naturalHeight:t.naturalHeight,naturalWidth:t.naturalWidth})}o(gh,"canvasImage");function eo({asset:e,onOpen:t,size:n="sm",fresh:r=!1}){let{state:s,asset:i}=lr(e.path,e.version);return s==="none"?null:s==="loading"?a("span",{"aria-hidden":!0,className:`cs-b-th ${n} loading`}):a("b\
utton",{"aria-label":`Look closer at ${i.name}`,className:`cs-b-th ${n}${r?" fresh":""}`,onClick:o(l=>{l.stopPropagation(),t?.(e,l.currentTarget)},"onClick"),title:`${i.name} · ${i.width}×${i.height}`,
type:"button",children:a(yn,{animate:n==="lg",loaded:i})})}o(eo,"AssetThumb");function SA({loaded:e,animate:t=!1}){let n=G(null),r=Fd(e.dataUrl,e),s=e.sprite,i=s.moving?.frames?.length>1?s.moving:null,
l=t&&i?i.frames:null,[c,d]=B(0),p=La(s.animSpeed);D(()=>{if(!l)return;let b=setInterval(()=>d(y=>(y+1)%l.length),p);return()=>clearInterval(b)},[l?.length,p]);let u=l?l[c%l.length]:s.standing?.tiles,h=l?
!!i.flip:!!s.standing?.flip,m=s.canvasWidth??s.frameWidth??16,g=s.canvasHeight??s.frameHeight??16;return ue(()=>{let b=n.current,y=b?.getContext?.("2d");if(!y||!r)return;let x=4;b.width=m*x,b.height=g*
x,y.imageSmoothingEnabled=!1,y.clearRect(0,0,b.width,b.height);let K=fr(r,s.palette??null);u?.length?Zr(y,K,u,{flip:h,height:g,left:0,scale:x,top:0,width:m}):y.drawImage(K,0,0,s.frameWidth??m,s.frameHeight??
g,0,0,m*x,g*x)},[r,u,h,m,g,s.palette?.join(",")]),a("canvas",{"aria-hidden":!0,className:"cs-b-spr",ref:n,style:{aspectRatio:`${m} / ${g}`}})}o(SA,"SpriteImage");function yn({loaded:e,animate:t=!1}){return e.
sprite?a(SA,{animate:t,loaded:e}):a("img",{alt:"",draggable:!1,src:e.dataUrl})}o(yn,"SheetFrame");function bh({asset:e}){let{state:t,asset:n}=qt(e.path,e.version);return t==="ok"?a(yn,{loaded:n}):null}
o(bh,"AssetImage");function xh({assets:e,onOpen:t,size:n="sm",freshFrom:r=null}){if(!e.length)return null;let s=e.slice(-6);return f("span",{className:"cs-b-strip",children:[...s.map(i=>a(eo,{asset:i,
fresh:r!=null&&i.at!=null&&i.at>=r,onOpen:t,size:n},`${i.path}#${i.version}`)),e.length>s.length?a("span",{className:"cs-b-more",children:`+${e.length-s.length}`}):null]})}o(xh,"AssetStrip");var Gd=new WeakMap;
function Fd(e,t=null){let[n,r]=B(()=>(t&&Gd.get(t))??null);return D(()=>{let s=(t&&Gd.get(t))??null;if(r(s),!e||s)return;let i=!0,l=document.createElement("img");return l.onload=()=>{i&&(t&&Gd.set(t,l),
r(l))},l.src=e,()=>{i=!1}},[e]),n}o(Fd,"useImage");function yh({image:e,frame:t,scale:n}){let r=G(null);return ue(()=>{let s=r.current;if(!s||!e||!t?.w||!t?.h)return;let i=s.getContext?.("2d");i&&(s.width=
t.w*n,s.height=t.h*n,i.imageSmoothingEnabled=!1,i.clearRect(0,0,s.width,s.height),i.drawImage(e,t.x,t.y,t.w,t.h,0,0,t.w*n,t.h*n))},[e,t?.x,t?.y,t?.w,t?.h,n]),a("canvas",{ref:r})}o(yh,"FrameCanvas");function wh(e,t=16){
try{let n=document.createElement("canvas");n.width=Math.min(e.naturalWidth,512),n.height=Math.min(e.naturalHeight,512);let r=n.getContext("2d");if(!r)return[];r.drawImage(e,0,0);let{data:s}=r.getImageData(
0,0,n.width,n.height),i=new Map;for(let l=0;l<s.length;l+=4){if(s[l+3]<128)continue;let c=`#${[s[l],s[l+1],s[l+2]].map(d=>d.toString(16).padStart(2,"0")).join("")}`;if(i.set(c,(i.get(c)??0)+1),i.size>
Math.max(64,t))break}return[...i].sort((l,c)=>c[1]-l[1]).slice(0,t).map(([l])=>l)}catch{return[]}}o(wh,"imagePalette");var Js={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",frame:"Playtest frame",capture:"Capture",image:"Image"};var vh=/(^|\s)@([^\s@]{0,40})$/;function Ah({items:e,query:t,index:n,onPick:r,onHover:s}){return f("div",{className:"cs-b-mention",role:"listbox",children:[f("div",{className:"cs-b-mention-head",children:[
a("span",{className:"cs-eyebrow",children:"Assets"}),a("span",{className:"cs-faint",children:e===null?"Loading…":t?`matching “${t}”`:`${e.length} in this game`})]}),e&&e.length?e.map((i,l)=>f("b\
utton",{"aria-selected":l===n,className:"cs-b-mention-row",onClick:o(()=>r(i),"onClick"),onMouseDown:o(c=>c.preventDefault(),"onMouseDown"),onMouseEnter:o(()=>s(l),"onMouseEnter"),role:"option",type:"\
button",children:[a(EA,{asset:{path:i.path,version:`list:${i.modifiedAt}`}}),a("b",{children:i.name}),a("span",{className:"cs-faint",children:Js[i.kind]??"Image"})]},i.path)):e?a("p",{className:"cs-sm\
all cs-faint",children:t?"No asset matches that.":`No pictures yet. They show up here as ${pe} draws them.`}):null]})}o(Ah,"MentionPicker");function za(e,t){let[n,r]=B(null);return D(()=>{if(!e){r(!1);
return}let s=!0;return Fe(Fu,{game:e},2e4).then(i=>s&&r(i?.ok&&Array.isArray(i.assets)?i.assets:!1)).catch(()=>s&&r(!1)),()=>{s=!1}},[e,t]),n}o(za,"useProjectAssets");function EA({asset:e}){let{state:t,
asset:n}=qt(e.path,e.version);return a("span",{"aria-hidden":!0,className:`cs-b-th sm${t==="loading"?" loading":""}`,children:t==="ok"?a(yn,{loaded:n}):null})}o(EA,"AssetTile");function kh(e,t){Dd(`draft:${e}`,`draft:${t}`),Dd(`attached:${e}`,`attached:${t}`)}o(kh,"moveBuildDraft");function ja(e,t,n=""){let r=ur.get(),s=r[e];ur.set({...r,[e]:{seq:(s?.seq??0)+1,text:n,attach:t}})}
o(ja,"attachToBuild");function Sh({busy:e,disabled:t,placeholder:n,onSend:r,onStop:s,stored:i=null,status:l=null,picker:c=null,game:d=null,fresh:p=!1,ask:u=null,review:h=null,draftKey:m=null}){let[g,b]=Vs(
m&&`draft:${m}`,""),[y,x]=Vs(m&&`attached:${m}`,[]),[K,w]=B(null),[k,A]=B(0),v=ee(ur)[i??""]??null,N=G(null),T=za(K&&d?d.id:null,K?"open":"closed"),C=(K?.query??"").toLowerCase(),E=Array.isArray(T)?T.
filter(M=>!C||String(M.name).toLowerCase().includes(C)||String(M.file??"").toLowerCase().includes(C)).slice(0,8):T===!1?[]:null;D(()=>{v&&!v.used&&(ur.set({...ur.get(),[i??""]:{...v,used:!0}}),v.attach?.
length&&x(M=>vd(M,v.attach)),v.text&&b(M=>M.trim()?`${M.trimEnd()}
${v.text}`:v.text),Jo(()=>N.current?.focus?.()))},[v?.seq,i]),ue(()=>{let M=N.current;M&&(M.style.height="auto",M.style.height=`${Math.min(M.scrollHeight,200)}px`)},[g]);let S=o((M,O)=>{let F=d?vh.exec(
M.slice(0,O??M.length)):null;F?(w({start:(O??M.length)-F[2].length-1,query:F[2]}),A(0)):w(null)},"track"),_=o(M=>{if(!M||!K||t)return;let O=N.current,F=O?.selectionStart??g.length,U=`${g.slice(0,K.start)}${g.
slice(F)}`.replace(/^\s+$/,"");b(U),x(j=>vd(j,[{path:M.path,name:M.name}])),w(null),Jo(()=>{O?.focus?.(),O?.setSelectionRange?.(K.start,K.start)})},"choose"),R=o(()=>{let M=N.current,O=M?.selectionStart??
g.length,F=g.slice(0,O),U=F&&!/\s$/.test(F)?" @":"@",j=`${F}${U}${g.slice(O)}`;b(j),w({start:O+U.length-1,query:""}),A(0),Jo(()=>{M?.focus?.(),M?.setSelectionRange?.(O+U.length,O+U.length)})},"openPic\
ker"),P=o(async()=>{let M=g.trim();!M&&!y.length||t||p&&!await r(M,y)||(b(""),x([]),w(null),p||r(M,y))},"send");return u?f("div",{className:"cs-b-comp asking",children:[l,u,e?a("div",{className:"cs-b-\
comp-row",children:[a("span",{className:"cs-grow"},"grow"),a(xt,{label:`Stop ${pe}`,children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:s,type:"button",children:[a("i",{}),a("span",
{className:"cs-sr",children:"Stop"})]})},"stop")]}):null]}):f("div",{className:"cs-b-comp",children:[l,h,K&&d&&!t?a(Ah,{index:k,items:E,onHover:A,onPick:_,query:K.query}):null,y.length?a("div",{className:"\
cs-b-chips",children:y.map(M=>a(Fa,{item:M,disabled:t,onRemove:o(O=>x(F=>F.filter(U=>dr(U)!==dr(O))),"onRemove")},dr(M)))}):null,a("textarea",{"aria-label":"Message Hermes",disabled:t,onBlur:o(()=>w(null),
"onBlur"),onChange:o(M=>{b(M.target.value),S(M.target.value,M.target.selectionStart)},"onChange"),onKeyDown:o(M=>{if(K&&d){let O=E?.length??0;if(M.key==="Escape"){M.preventDefault(),w(null);return}if(O&&
(M.key==="ArrowDown"||M.key==="ArrowUp")){M.preventDefault(),A(F=>(F+(M.key==="ArrowDown"?1:O-1))%O);return}if(O&&(M.key==="Enter"||M.key==="Tab")&&!M.shiftKey){M.preventDefault(),_(E[Math.min(k,O-1)]);
return}}M.key==="Enter"&&!M.shiftKey&&!M.nativeEvent?.isComposing&&(M.preventDefault(),P())},"onKeyDown"),placeholder:n,ref:N,rows:1,value:g}),f("div",{className:"cs-b-comp-row",children:[d?a(xt,{label:"\
Point at a sprite, background or cover",children:a("span",{style:{display:"inline-flex"},children:f(z,{"aria-label":"Mention an asset",disabled:t,onClick:R,size:"sm",variant:"ghost",children:["@",a("s\
pan",{className:"cs-lbl",children:"Asset"})]})})}):null,c,a("span",{className:"cs-grow"}),e?a(xt,{label:`Stop ${pe}`,children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:s,type:"butt\
on",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})}):null,a("button",{"aria-label":"Send",className:"cs-b-send",disabled:t||!g.trim()&&!y.length,onClick:P,type:"button",children:[
a(L,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:"Send"},"label")]})]})]})}o(Sh,"BuildComposer");var jn=[["none","Off","No extra thinking"],["minimal","Minimal","Fastest. Fine for small tweaks"],["low","Low","Quick edits: text, colours, timing"],["medium","Medium","Most changes"],["high","High","\
New mechanics, tricky bugs"],["xhigh","X-high","Big features, whole levels"],["max","Max","Slowest, uses the most of your plan"]],Xo=o(e=>e?e.reasoning===!1:!1,"fixedEffort"),Zo=o(e=>jn.filter(([t])=>t!==
"none"||e?.can_disable_reasoning!==!1),"effortLevels"),es=o(e=>jn.find(([t])=>t===e)?.[1]??(e==="ultra"?"Ultra":e||"Default"),"effortLabel");function ot(e){let t=String(e??"").split("/").pop(),n=[];t=
t.replace(/\[(\d+)m\]$/i,(i,l)=>(n.push(`${l}M`),"")),t=t.replace(/-(\d+)k$/i,(i,l)=>(n.push(`${l}K`),"")),t=t.replace(/-\d{8}$/,"");let r=[];for(let i of t.split("-").filter(Boolean)){let l=r[r.length-
1];/^\d+$/.test(i)&&l&&/\d$/.test(l)?r[r.length-1]=`${l}.${i}`:r.push(i)}return{name:r.map(i=>/^gpt$/i.test(i)?"GPT":/^[a-z]/.test(i)?i[0].toUpperCase()+i.slice(1):i).join(" ").replace(/^GPT (\d)/,"GP\
T-$1")||String(e??""),tags:n}}o(ot,"modelName");var Ua=o(e=>{let{name:t,tags:n}=ot(e);return[t,...n].join(" ")},"modelTitle"),Eh=o(e=>(String(e??"?").replace(/[^A-Za-z0-9]/g,"")[0]??"?").toUpperCase(),
"providerMark");function hr(e){let t=e.map(r=>String(r.name??r.slug??"?").replace(/[^A-Za-z0-9]/g,"")),n=t.map(r=>(r[0]??"?").toUpperCase());return new Map(e.map((r,s)=>[r.slug,n.filter(i=>i===n[s]).length>
1?n[s]+(t[s][1]??"").toLowerCase():n[s]]))}o(hr,"providerMarks");var KA={nous:{name:"Nous Research",light:"nous.png",dark:"nous-dark.png",source:"https://nousresearch.com/ (its header badge, the girl’s head only, as the owner asked: black, white on dark)"},fireworks:{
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
tps://router.com/"},upstage:{name:"Upstage",light:"upstage.png",dark:"upstage.png",source:"https://www.upstage.ai/resources/brand-resource-center"}},NA={nous:["nous"],fireworks:["fireworks","fireworks\
-ai","fw"],openrouter:["openrouter"],novita:["novita","novita-ai","novitaai"],lmstudio:["lmstudio"],anthropic:["anthropic"],claude:["claude-subscription-directsdk-experimental"],openai:["openai","open\
ai-api","openai-codex"],qwen:["alibaba","qwen-oauth"],xai:["xai","xai-oauth"],xiaomimimo:["xiaomi"],tencentcloud:["tencent-tokenhub","tencent-tokenplan"],nvidia:["nvidia"],huggingface:["huggingface"],
gemini:["gemini"],vertexai:["vertex"],deepseek:["deepseek"],zai:["zai"],kimi:["kimi-coding","kimi-coding-cn"],stepfun:["stepfun"],minimax:["minimax","minimax-cn","minimax-oauth"],ollama:["ollama-cloud"],
arcee:["arcee"],gmi:["gmi"],kilocode:["kilocode"],opencode:["opencode-go","opencode-zen"],bedrock:["bedrock"],azurefoundry:["azure-foundry"],vercel:["ai-gateway"],actual:["actual"],alibabacloud:["alib\
aba-cloud-cn","alibaba-cn","alibaba-coding-cn","alibaba-coding-plan","alibaba-coding-plan-cn","alibaba-token-plan","alibaba-token-plan-cn","dashscope-cn","dashscope-coding-cn","dashscope-token-plan","\
dashscope-token-plan-cn"],commandcode:["commandcode","commandcode-anthropic","commandcode-chat","commandcode-claude"],deepinfra:["deep-infra","deepinfra","deepinfra-ai"],meta:["meta","meta-ai","model-\
api","msl","muse","muse-spark"],nebius:["nebius","nebius-tf","nebius-token-factory","nebius-tokenfactory","token-factory","tokenfactory"],ramp:["ramp","ramp-router","router","router.com"],upstage:["so\
lar","upstage"]},CA=new Map(Object.entries(NA).flatMap(([e,t])=>t.map(n=>[n,e]))),Kh=o(e=>KA[CA.get(String(e??"").toLowerCase())]??null,"providerBrand");var BA=[`${W}-session`,"page-art"];function to(e=null){let{data:t}=Ae({queryKey:BA,queryFn:o(()=>e(xm,{},3e4).catch(()=>null),"queryFn"),enabled:!!e,staleTime:1/0,gcTime:1/0,refetchOnMount:!1,refetchOnWindowFocus:!1,
refetchOnReconnect:!1,retry:!1});return t?.ok?t:null}o(to,"usePageArt");function Wa(e){let t=to()?.logos,n=Kh(e),r=t?.[n?.light],s=t?.[n?.dark];return r&&s?{...n,light:r,dark:s}:null}o(Wa,"useProvider\
Logo");function Ht({slug:e,letters:t,className:n,fallback:r}){let s=Wa(e),i=_u().renderedMode==="dark";return s?a("span",{"aria-hidden":!0,className:`${n} cs-b-logo${s.plate===(i?"dark":"light")?" plate":""}`,
"data-brand":s.name,children:a("img",{alt:"",draggable:!1,src:i?s.dark:s.light})}):r??a("span",{"aria-hidden":!0,className:n,children:t})}o(Ht,"ProviderMark");var Nh=o(()=>pt()?.route?.connectionId??or(),"answering");function gr(e,t=!0,n={}){let r=ee(I.state.gateway);ee(_t),ee(ea);let s=pt(),i=Nh(),l=da(De(),[W,"models",i,e??"profile"],()=>i,()=>Fe("model.o\
ptions",e?{session_id:e}:{},3e4,{spawnPriority:"foreground"}));return Ae({...l,queryFn:o(c=>Ms(c,()=>Nh()===i,l.queryFn),"queryFn"),enabled:t&&r==="open"&&!!s,staleTime:5*6e4,refetchOnWindowFocus:!1,retry:1,
...n})}o(gr,"useModelOptions");var Bh="buildModel",Ld=fe({saves:0,unsaved:null});function RA(e){let t=$e(e,Bh);return t&&typeof t=="object"?t:{}}o(RA,"saved");function MA(e,t){Ld.set({saves:Ld.get().saves+1,unsaved:Ne(e,Bh,t)?null:
t})}o(MA,"save");var TA=o((e,t)=>!e||!Xo(e)&&Zo(e).some(([n])=>n===t),"effortAllowed");function Ch({effort:e,...t},n){return e&&TA(n,e)?{...t,effort:e}:t}o(Ch,"withEffort");var $a=o(e=>Array.isArray(e?.
providers)?e.providers.filter(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length):[],"signedInProviders"),qa=o((e,t)=>e.find(n=>n.slug===t)??(t?.startsWith("custom:")?e.find(n=>n.is_user_defined&&
`custom:${n.slug}`===t)??e.find(n=>n.aliases?.includes(t)):null)??null,"sessionProvider"),zd=o((e,t,n)=>qa(e,t)?.capabilities?.[n]??null,"modelCaps"),Ha=o((e,t)=>!!(e.model&&e.provider)&&!t.isPending,
"effortReady");function jd(e,t){let{unsaved:n}=ee(Ld),r=gr(null,t),s=n??RA(e),i=[s,r.data].find(u=>u?.model&&u?.provider&&u.provider!=="auto"),l=$a(r.data),c=zd(l,i?.provider,i?.model),d=Ch({...s,model:i?.
model,provider:i?.provider},c);return[d,o(u=>{(u.effort??"")!==(d.effort??"")&&!Ha(u,r)||MA(e,Ch(u,zd(l,u.provider,u.model)))},"update"),r]}o(jd,"useDraftPick");function Ya(e){let[t,n,r]=jd(e,!0),s=ae(
()=>$a(r.data),[r.data]),i=qa(s,t.provider)?.slug??t.provider,l=zd(s,t.provider,t.model);return{pick:t,providers:s,slug:i,caps:l,fastOffered:Hr(i,l),effortOpen:Ha(t,r),change:o(c=>n({...t,...c}),"chan\
ge"),chooseModel:o((c,d)=>n({...t,...js(t.fast,{model:d,provider:c.slug,caps:c.capabilities?.[d]??null})}),"chooseModel")}}o(Ya,"useNewChatModel");var no="*starred",br=o((e,t)=>`${e}:${t}`,"starKey");function Rh(e,t,n,r){return ae(()=>{let s=o((l,c)=>({model:c,provider:l.slug,providerName:l.name,caps:l.capabilities?.[c]??null}),"row");if(n)return e.
map(l=>({name:l.name,rows:l.models.filter(c=>c.toLowerCase().includes(n)||ot(c).name.toLowerCase().includes(n)).map(c=>s(l,c))})).filter(l=>l.rows.length);if(t===no)return[{name:null,rows:e.flatMap(l=>l.
models.filter(c=>r.has(br(l.slug,c))).map(c=>s(l,c)))}];let i=e.find(l=>l.slug===t);return i?[{name:null,rows:i.models.map(l=>s(i,l))}]:[]},[e,t,n,r])}o(Rh,"useModelRows");function Mh({providers:e,marks:t,
tab:n,onTab:r,onConnect:s}){let i=o((l,c,d,p={})=>f("button",{"aria-label":c,"aria-pressed":n===l,className:`cs-b-mp-tile${p.className?` ${p.className}`:""}`,onClick:o(()=>r(l),"onClick"),title:c,type:"\
button",children:[d,a("span",{className:"cs-sr cs-b-mp-pname",children:c})]},l),"tile");return f("div",{"aria-label":"Providers",className:"cs-b-mp-rail",role:"group",children:[i(no,"Starred",a(L,{name:"\
star-full",size:14}),{className:"cs-b-mp-starred"}),a("span",{"aria-hidden":!0,className:"cs-b-mp-sep"}),...e.map(l=>i(l.slug,l.name,a(Ht,{className:"cs-b-mp-pmark",letters:t.get(l.slug),slug:l.slug}),
{className:"cs-b-mp-prov"})),a("span",{className:"cs-grow"}),s?a("button",{"aria-label":"Connect another provider",className:"cs-b-mp-tile",onClick:s,title:"Connect another provider",type:"button",children:a(
L,{name:"add",size:14})}):null]})}o(Mh,"ProviderRail");function PA({row:e,mark:t,on:n,many:r,closed:s,starred:i,withProvider:l,onChoose:c,onStar:d}){let p=ot(e.model);return f("div",{className:`cs-b-m\
p-item${n?" on":""}${i?" starred":""}`,children:[f("button",{"aria-selected":n,className:"cs-b-mp-row",disabled:s,onClick:o(()=>c(e),"onClick"),role:"option",title:`${e.model} · ${e.providerName}`,type:"\
button",children:[r?a("span",{"aria-hidden":!0,className:"cs-b-mp-tick",children:n?a(L,{name:"check",size:11}):null}):null,a(Ht,{className:"cs-b-mp-glyph",letters:t,slug:e.provider}),l?f("span",{className:"\
cs-b-mp-label two",children:[a("span",{children:p.name}),a("small",{className:"cs-b-mp-from",children:e.providerName})]}):a("span",{className:"cs-b-mp-label",children:p.name}),...p.tags.map(u=>a("span",
{className:"cs-b-mp-tag",children:u},u)),n&&!r?a("span",{className:"cs-b-mp-check",children:a(L,{name:"check",size:12})}):null]}),a("button",{"aria-label":i?`Unstar ${p.name}`:`Star ${p.name}`,"aria-p\
ressed":i,className:"cs-b-mp-star",onClick:o(()=>d(e),"onClick"),title:i?"Unstar":"Star",type:"button",children:a(L,{name:i?"star-full":"star-empty",size:12})})]})}o(PA,"ModelRow");function Th({groups:e,
marks:t,head:n,search:r,query:s,setQuery:i,placeholder:l,picked:c,many:d=!1,full:p=!1,stars:u,onChoose:h,onStar:m,empty:g,withProvider:b}){let y=e[0]?.rows[0];return f("div",{className:"cs-b-mp-models",
children:[f("label",{className:"cs-b-mp-search",children:[a(L,{name:"search",size:12}),a("input",{"aria-label":"Search models",onChange:o(x=>i(x.target.value),"onChange"),onKeyDown:o(x=>{x.key==="Ente\
r"&&y&&!(p&&!c(y))&&(x.preventDefault(),h(y))},"onKeyDown"),placeholder:l,ref:r,value:s})]}),n?a("div",{className:"cs-b-mp-head",children:n}):null,a("div",{"aria-multiselectable":d||void 0,className:"\
cs-b-mp-list",role:"listbox",children:e.some(x=>x.rows.length)?e.flatMap(x=>[x.name?a("div",{className:"cs-b-mp-group",children:x.name},`g:${x.name}`):null,...x.rows.map(K=>a(PA,{closed:p&&!c(K),many:d,
mark:t.get(K.provider),on:c(K),onChoose:h,onStar:m,row:K,starred:u.has(br(K.provider,K.model)),withProvider:b},br(K.provider,K.model)))]):a("p",{className:"cs-faint",children:g})})]})}o(Th,"ModelList");
var Xs=o(e=>()=>{e(),I.navigate?.("/settings?tab=providers")},"connectProvider");function Qa(e){let[t,n]=B(()=>{let s=$e(e,"buildModelStars",[]);return new Set(Array.isArray(s)?s:[])});return[t,o(s=>{let i=new Set(t);i.has(s)?i.delete(s):i.add(s),n(i),Ne(e,"buildModelStars",[...i])},
"toggle")]}o(Qa,"useModelStars");function Va(e,t,n=null){let[r,s]=B(null),[i,l]=B(""),c=r===no||e.find(h=>h.slug===r)?r:n??e[0]?.slug??null,d=i.trim().toLowerCase(),p=Rh(e,c,d,t);return{activeTab:c,groups:p,
needle:d,openTab:o(h=>{s(h),l("")},"openTab"),query:i,setQuery:l}}o(Va,"useModelBrowse");function _A({activeTab:e,needle:t},n,r,s){if(t)return null;if(e===no)return[a("b",{children:"Starred"},"b"),r||
!s?null:a("span",{children:`· ${s}`},"n")];if(!n)return null;let i=n.total_models??n.models.length;return[a("b",{title:n.name,children:n.name},"b"),a("span",{children:r?`· ${i}`:`· ${i} ${i===1?"mo\
del":"models"}`},"n")]}o(_A,"listHead");function IA({activeTab:e,needle:t},n,r,s){return t?"No model matches.":e===no?n:r?"Could not list the models.":s?"No provider is connected.":"Loading…"}o(IA,"\
listEmpty");function Ja({browse:e,providers:t,marks:n,stars:r,onStar:s,search:i,picked:l,onChoose:c,onConnect:d,starredNote:p=null,starredEmpty:u,failed:h,known:m,narrow:g=!1,many:b=!1,full:y=!1}){let{
activeTab:x,groups:K,needle:w,openTab:k,query:A,setQuery:v}=e,N=t.find(T=>T.slug===x)??null;return[a(Mh,{marks:n,onConnect:d,onTab:k,providers:t,tab:w?null:x},"rail"),a(Th,{empty:IA(e,u,h,m),full:y,groups:K,
head:_A(e,N,g,p),many:b,marks:n,onChoose:c,onStar:o(T=>s(br(T.provider,T.model)),"onStar"),picked:l,placeholder:"Search models",query:A,search:i,setQuery:v,stars:r,withProvider:!w&&x===no},"list")]}o(
Ja,"ModelBrowser");var Ud={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};function Xa(e,t,n){let r=[...t?.querySelectorAll(n)??[]].filter(l=>!l.disabled),s=r.indexOf(e.target),i=e.key==="Home"?r[0]:e.key==="End"?r.at(
-1):Ud[e.key]&&r.length?r[(s+Ud[e.key]+r.length)%r.length]:null;return i?(e.preventDefault(),i.focus(),i):null}o(Xa,"moveFocus");function Zs(e,t,n,r,s){return{"data-key":e[n],tabIndex:(e.includes(t)?e[n]===
t:n===0)?0:-1,onKeyDown:o(i=>{let l=Ud[i.key];if(!l||s)return;i.preventDefault();let c=e[(n+l+e.length)%e.length];r(c),i.currentTarget.parentElement?.querySelector(`[data-key="${c}"]`)?.focus?.()},"on\
KeyDown")}}o(Zs,"radioProps");var DA="Quicker replies. Uses more of your plan";function Ph({caps:e,shown:t,disabled:n,narrow:r,onEffort:s}){let i=Xo(e),l=Zo(e),c=jn.find(([d])=>d===t.effort);return f("div",{className:"cs-b-mp-effo\
rt",children:[f("div",{className:"cs-b-mp-ehead",children:[a("span",{children:"Effort"}),t.model?a("span",{className:"cs-b-mp-emodel",title:t.model,children:ot(t.model).name}):null]}),a("div",{"aria-l\
abel":"Effort",className:"cs-b-mp-levels",role:"radiogroup",children:l.map(([d,p,u],h)=>f("button",{...Zs(l.map(([m])=>m),t.effort,h,m=>m!==t.effort&&s(m),n||i),"aria-checked":t.effort===d,disabled:n||
i,onClick:o(()=>d!==t.effort&&s(d),"onClick"),role:"radio",title:u,type:"button",children:[p,t.effort===d?a(L,{name:"check",size:12},"check"):null]},d))}),r?null:f("div",{className:"cs-b-mp-enote",children:i?
[a("b",{children:"Fixed"},"b"),"This model has a fixed effort"]:c?[a("b",{children:c[1]},"b"),c[2]]:[a("b",{children:"Default"},"b"),"The model’s own effort"]})]})}o(Ph,"EffortColumn");function _h({
speed:e,fast:t,held:n,narrow:r,disabled:s,onFast:i,onManage:l}){return f("div",{className:"cs-b-mp-bar",children:[e?a("div",{"aria-label":"Speed",className:"cs-b-seg cs-b-mp-speed",role:"radiogroup",children:[
["normal",!1,"Standard","Standard speed"],["fast",!0,[a(L,{name:"zap",size:11},"zap"),"Fast"],DA]].map(([c,d,p,u],h)=>a("button",{...Zs(["normal","fast"],t?"fast":"normal",h,m=>m==="fast"!==t&&i(m==="\
fast"),s),"aria-checked":t===d,className:d?"cs-b-mp-fast":void 0,disabled:s,onClick:o(()=>d!==t&&i(d),"onClick"),role:"radio",title:u,type:"button",children:p},c))}):null,a("span",{className:"cs-grow"}),
n?a("span",{className:"cs-b-mp-held",children:r?"Switches after this turn":`Switches when ${pe} finishes this turn`}):f("button",{className:"cs-b-mp-manage",onClick:l,type:"button",children:[r?"Provid\
ers":"Manage providers",a(L,{name:"chevron-right",size:11},"go")]})]})}o(_h,"SpeedBar");var OA=560,GA=500,FA=440;function LA(e){let t=0,n=window.innerWidth||1200,r=null;for(let s=e.parentElement;s&&s!==document.body;s=s.parentElement){let i=s.getBoundingClientRect();if(i.width>0&&getComputedStyle(
s).overflowX!=="visible"){t=Math.max(t,i.left),n=Math.min(n,i.right),r=s;break}}return{start:t,end:n,clip:r}}o(LA,"panelArea");function Ih({ctx:e,value:t,pending:n=null,waiting:r=!1,confirm:s=null,options:i,
onPick:l,onEffort:c,onFast:d,onConfirm:p,onCancelConfirm:u,disabled:h=!1,effortLocked:m=!1,up:g=!0,draft:b=!1}){let[y,x]=B(!1),[K,w]=Qa(e),k=G(null),A=G(null),v=i?.data,N=ae(()=>$a(v),[v]),T=b?null:v,
C={model:n?.model??t?.model??T?.model??null,provider:n?.provider??t?.provider??T?.provider??null,effort:n?.effort??t?.effort??"",fast:n?.fast??t?.fast??!1},E=ae(()=>hr(N),[N]),S=qa(N,C.provider),_=S?.
slug??C.provider,R=!!(v&&C.provider&&!S&&Array.isArray(v.providers)),P=S?.capabilities?.[C.model]??null,M=Va(N,K,S?.slug),O=!M.needle&&M.activeTab===_&&Hr(_,P),F=C.model?ot(C.model).name:"Default mode\
l",[U,j]=B(null),H=!!(U&&U.width<GA),q=!!(U&&U.width<FA);ue(()=>{if(!y||!k.current?.getBoundingClientRect){j(null);return}let V=o(()=>{if(!k.current)return null;let te=k.current.getBoundingClientRect().
left,{start:Ce,end:Q,clip:$}=LA(k.current),Z=Math.min(OA,Q-Ce-24),le=Math.max(Ce+12-te,Math.min(0,Q-12-te-Z));return j(ve=>ve&&ve.left===le&&ve.width===Z?ve:{left:le,width:Z}),$},"measure"),oe=V(),ie=typeof ResizeObserver==
"function"&&oe?new ResizeObserver(()=>V()):null;return ie?.observe(oe),window.addEventListener("resize",V),()=>{ie?.disconnect(),window.removeEventListener("resize",V)}},[y]),D(()=>{if(!y)return;M.openTab(
null),Jo(()=>A.current?.focus?.());let V=o(ie=>{k.current&&!k.current.contains(ie.target)&&x(!1)},"away"),oe=o(ie=>{ie.key==="Escape"&&(ie.preventDefault(),x(!1))},"key");return document.addEventListener(
"mousedown",V),window.addEventListener("keydown",oe),()=>{document.removeEventListener("mousedown",V),window.removeEventListener("keydown",oe)}},[y]),D(()=>{s&&x(!0)},[s?.message]);let re=o(V=>{x(!1),
!h&&(b||V.model!==C.model||V.provider!==_)&&l(js(C.fast,V),V)},"choose"),J=o(()=>x(!1),"close");return f("div",{className:"cs-b-mp",ref:k,children:[f("button",{"aria-expanded":y,"aria-haspopup":"dialo\
g",className:`cs-b-mp-chip${y?" open":""}${R?" warn":""}`,disabled:h,onClick:o(()=>x(!y),"onClick"),title:C.model?`${C.model} · ${S?.name??C.provider??""}`:"Model and effort",type:"button",children:[
R?a(L,{name:"warning",size:12}):a(Ht,{className:"cs-b-mp-mark",letters:E.get(S?.slug)??Eh(_),slug:_}),a("span",{className:"cs-b-mp-name",children:R?`${C.provider} is signed out`:F}),R?null:a("span",{className:"\
cs-b-mp-dot",children:"·"}),R?null:a("span",{className:"cs-b-mp-effortname",children:es(C.effort)}),!R&&C.fast?a("span",{"aria-label":"Fast mode",className:"cs-b-mp-bolt",role:"img",title:"Fast mode",
children:a(L,{name:"zap",size:11})}):null,r?a("span",{className:"cs-b-mp-next",title:`Switches when ${pe} finishes this turn`,children:"next message"}):null,a(L,{name:"chevron-down",size:11})]}),y?f("\
div",{"aria-label":"Model and effort",className:`cs-b-mp-pop${g?" up":""}${H?" narrow":""}${q?" tiny":""}`,role:"dialog",style:U?{left:U.left,width:U.width}:void 0,children:[s?f("div",{className:"cs-b\
-mp-confirm",children:[a("span",{className:"cs-grow",children:s.message}),a(z,{onClick:p,size:"sm",children:"Use it"}),a(z,{onClick:u,size:"sm",variant:"ghost",children:"Cancel"})]}):null,f("div",{className:"\
cs-b-mp-body",children:[a(Ja,{browse:M,failed:i?.isError,known:!!v,marks:E,narrow:H,onChoose:re,onConnect:Xs(J),onStar:w,picked:o(V=>V.model===C.model&&V.provider===_,"picked"),providers:N,search:A,stars:K,
starredEmpty:"Star a model with its ☆ to keep it here.",starredNote:"from every provider"}),a(Ph,{caps:P,disabled:h||m,narrow:H,onEffort:c,shown:C})]}),a(_h,{disabled:h||!!s,fast:C.fast,held:r,narrow:H,
onFast:o(V=>d(V,{model:C.model,provider:C.provider}),"onFast"),onManage:Xs(J),speed:O})]}):null]})}o(Ih,"ModelPicker");function Dh({ctx:e,stored:t,chat:n,disabled:r}){let s=gr(n?.runtime??null);return a(
Ih,{ctx:e,confirm:n?.pickConfirm??null,disabled:r,pending:n?.pickConfirm?null:n?.heldPick??null,waiting:!!(n?.busy&&n?.heldPick),onCancelConfirm:o(()=>Vf(t),"onCancelConfirm"),onConfirm:o(()=>{Fn(t,{confirmed:!0})},
"onConfirm"),onEffort:o(i=>{Ia(t,{effort:i})},"onEffort"),onFast:o(i=>{Ia(t,{fast:i})},"onFast"),onPick:o((i,l)=>{Ia(t,{...i,fastOk:Hr(l.provider,l.caps)})},"onPick"),options:s,value:n?.info??null})}o(
Dh,"ChatModelPicker");function Wd({ctx:e,pick:t,onPick:n,options:r,up:s=!0,disabled:i=!1}){return a(Ih,{ctx:e,draft:!0,disabled:i,effortLocked:!Ha(t,r),up:s,onEffort:o(l=>n({...t,effort:l}),"onEffort"),
onFast:o(l=>n({...t,fast:l}),"onFast"),onPick:o(l=>n({...t,...l}),"onPick"),options:r,value:t})}o(Wd,"DraftModelPicker");var $d={build_report:null,game_info:["Writing the game card","Wrote the game card"],game_publish:["Working with GitHub","Worked with GitHub"],plan_ask:null,plan_progress:null,plan_review:null,playtest:[
"Running the test plan","Ran the test plan"],present_game:["Handing you the game","Handed you the game"],studio_device_cli:["Setting up the Chromatic tools","Set up the Chromatic tools"]};var Oh=o(e=>String(e?.name??"a").replace(/^hermretro:/,"").replace(/[-_]/g," "),"guideName"),qd=o((e,t,n="a file")=>r=>{let s=wt(r?.path??r?.file_path)||n;return[`${e} ${s}`,`${t} ${s}`]},"fileWords"),
zA={music:"music",sound:"sound","music sound":"music and sound"},jA=o(e=>{let t=[...new Set((Array.isArray(e?.assets)?e.assets:[e]).map(s=>s?.kind))].sort(),n=t.filter(s=>s==="music"||s==="sound"),r=n.
length===0?"art":n.length===t.length?zA[n.join(" ")]:"assets";return[`Adding ${r} to the game`,`Added ${r} to the game`]},"importWords"),UA={...$d,project_create:["Creating the project","Created the p\
roject"],project_create_blank:["Creating the project","Created the project"],project_select:["Opening the project","Opened the project"],project_inspect:["Reading the project","Read the project"],project_inventory:[
"Listing what’s in the game","Listed what’s in the game"],project_discover:["Looking for the project","Found the project"],project_refresh:["Checking the project","Checked the project"],scene_create:[
"Adding a scene","Added a scene"],scene_update:["Editing a scene","Edited a scene"],scene_apply:["Editing the scene","Edited the scene"],scene_inspect:["Looking at a scene","Looked at a scene"],scene_delete:[
"Removing a scene","Removed a scene"],actor_create:["Adding a character","Added a character"],actor_update:["Editing a character","Edited a character"],actor_inspect:["Looking at a character","Looked \
at a character"],actor_delete:["Removing a character","Removed a character"],trigger_create:["Adding a trigger","Added a trigger"],trigger_update:["Editing a trigger","Edited a trigger"],trigger_inspect:[
"Looking at a trigger","Looked at a trigger"],trigger_delete:["Removing a trigger","Removed a trigger"],script_edit:["Writing a script","Wrote a script"],script_inspect:["Reading a script","Read a scr\
ipt"],script_transition:["Linking two scenes","Linked two scenes"],event_describe:["Looking up script events","Looked up script events"],dialogue_update:["Writing dialogue","Wrote dialogue"],dialogue_analyze:[
"Checking the dialogue fits","Checked the dialogue fits"],dialogue_preview:["Previewing dialogue","Previewed dialogue"],asset_import:jA,asset_inspect:["Inspecting the asset","Inspected the asset"],music_compose:[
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
e=>[`Reading the ${Oh(e)} guide`,`Read the ${Oh(e)} guide`],"skill_view"),terminal:["Running a command","Ran a command"],execute_code:["Running some code","Ran some code"],write_file:qd("Writing","Wro\
te"),patch:qd("Editing","Edited"),read_file:qd("Reading","Read"),search_files:["Searching the files","Searched the files"],vision_analyze:o(e=>{let t=wt(e?.image_url)||"an image";return[`Looking at ${t}`,
`Looked at ${t}`]},"vision_analyze"),web_search:["Searching the web","Searched the web"],web_extract:["Reading a web page","Read a web page"],browser_exec:["Using the browser","Used the browser"],delegate_task:[
"Handing a task to a helper","A helper finished a task"],image_generate:["Generating an image","Generated an image"],desktop_preview:["Opening a preview","Opened a preview"],clarify:o(e=>{let t=Array.
isArray(e?.questions)?e.questions.length:1;return["Asking you",`Asked you ${t===1?"a question":`${t} questions`}`]},"clarify")},ei=new Set(["tool_describe","tool_search","todo","memory","skill_manage",
"skills_list","session_search","tool_call","session_status"]);for(let[e,t]of Object.entries($d))t===null&&ei.add(e);var Hd=new Set(["rom_build","web_build","web_preview","present_game"]),Yd=/\.(png|gif|jpe?g|webp)$/i,
at=o(e=>String(e??"").replace(/^chromatic_/,""),"shortTool");function lt(e){let t=at(e.name),n=UA[t],r=typeof n=="function"?n(e.args??{}):n;if(e.state==="unknown")return[r?.[0]??"Building","Build outc\
ome unknown"];if(r)return r;let s=t.replace(/[_.]/g," ");return[`Using ${s}`,`Used ${s}`]}o(lt,"stepWords");function Gh(e){if(e.state==="failed"&&e.info?.error)return e.info.error;if(e.progress?.message)
return e.progress.message;if(at(e.name)==="terminal"&&e.args?.command)return e.args.command.split(`
`)[0];let t=e.summary??e.preview??"";return typeof t=="string"?t:""}o(Gh,"stepDetail");function Fh(e,t){return typeof e!="string"||!Yd.test(e)?null:Qo(e)?e.replace(/^file:\/\//,""):Vo(t,e)}o(Fh,"image\
Path");function Lh(e,t){return e.state!=="done"||!at(e.name).startsWith("emulator_")?[]:(e.info?.images??[]).map(n=>Fh(n,t)).filter(n=>n&&Un(n)==="Playtest frame")}o(Lh,"capturedFrames");function zh(e,t){
let n=[],r=o(s=>{let i=Fh(s,t);i&&!n.includes(i)&&n.push(i)},"add");r(e.image);for(let s of e.info?.images??[])r(s);r(e.args?.image_url),r(e.info?.assetPath??e.args?.assetPath);for(let s of e.info?.assetPaths??
[])r(s);return r(e.info?.outputPath??e.args?.outputPath),e.state==="failed"?[]:n}o(zh,"stepImages");function Un(e){let t=String(e??"");return/[\\/]assets[\\/]sprites[\\/]/.test(t)?"Sprite":/[\\/]assets[\\/]backgrounds[\\/]/.
test(t)?"Background":/[\\/]assets[\\/](ui|fonts)[\\/]/.test(t)?"Interface":/[\\/](playtests|frames)[\\/]/.test(t)?"Playtest frame":"Image"}o(Un,"assetKind");var WA=/^[ \t]*MEDIA:[ \t]*([`"']?)(.+?\.(?:png|gif|jpe?g|webp))\1[ \t]*$/gim;function jh(e,t){let n=[],r=0;for(let s of String(e??"").matchAll(WA)){let i=s[2].trim().replace(/^file:\/\//,""),l=Qo(i)?
i:Vo(t,i);l&&(n.push({type:"text",text:e.slice(r,s.index)}),n.push({type:"image",path:l,line:s[0]}),r=s.index+s[0].length)}return n.push({type:"text",text:String(e??"").slice(r)}),n.filter(s=>s.type===
"image"||s.text.trim())}o(jh,"replySegments");function ti(e,t){return e.flatMap(n=>jh(n.text,t).filter(r=>r.type==="image").map(r=>({path:r.path,version:`reply:${n.at??""}`,kind:Un(r.path),step:"In th\
e reply",at:n.at??null})))}o(ti,"replyAssets");function $A({asset:e,line:t,onOpen:n,featured:r}){let s=$i(),{state:i,code:l,asset:c}=lr(e.path,e.version);if(i==="none")return Ks?a(Ks,l==="OTHER_GAME"?
{media:!1,previewOnly:!0,text:t}:{text:t}):null;if(r)return null;if(i==="loading")return a("span",{"aria-hidden":!0,className:"cs-b-rchip loading"});let d=c.kind==="sprite"?"Sprite":c.kind==="backgrou\
nd"?"Background":/(^|[\\/])cover\.png$/i.test(e.path)?"Game cover":e.kind;return f("button",{"aria-label":`Look closer at ${c.name}`,className:"cs-b-rchip",id:s,onClick:o(p=>{p.stopPropagation(),n?.(e,
p.currentTarget)},"onClick"),title:`${c.name} · ${c.width}×${c.height}`,type:"button",children:[a("span",{className:"cs-b-th sm",children:a(yn,{loaded:c})}),f("span",{className:"cs-col",children:[a(
"b",{children:c.sprite?.name||c.name}),a("span",{children:`${d} · ${c.width}×${c.height}`})]})]})}o($A,"ReplyImage");var Yt=rr(({item:e,root:t,onOpenAsset:n,featuredPaths:r})=>{let s=jh(e.text,t),i=ti(
[e],t),l=[];return s.forEach((c,d)=>{if(c.type==="image"){let p=i.find(m=>m.path===c.path),u=a($A,{asset:p,featured:r.includes(p.path),line:c.line,onOpen:n},`m${d}`),h=l[l.length-1];h?.images?h.images.
push(u):l.push({images:[u],key:`r${d}`})}else l.push(Ks?a(Ks,{text:c.text},`t${d}`):a("span",{children:c.text},`t${d}`))}),a("div",{className:"cs-b-agent",children:l.map(c=>c?.images?a("div",{className:"\
cs-b-rimgs",children:c.images},c.key):c)})},(e,t)=>e.item.text===t.item.text&&e.root===t.root&&e.onOpenAsset===t.onOpenAsset&&e.featuredPaths.length===t.featuredPaths.length&&e.featuredPaths.every((n,r)=>n===
t.featuredPaths[r]));var xr=$t({aside:null,quiet:!1,tail:null}),ni=[["questions","Questions"],["brief","Brief"],["style","Style"],["art","Art"],["title","Title"],["cover","Cover"],["level","First level"],["levels","Levels"],
["build","Build"]],wn=Object.fromEntries(ni),ro=["style","title","cover"],Za="Approved: ",qA=new RegExp(`^${Za}(${ni.slice(1,-1).map(([,e])=>e.toLowerCase()).join("|")})( \\(.*\\))?\\.( Skip the rest of \
the reviews and build the game\\.)?$`),Uh=o(e=>qA.test(e),"isApproval");function Wh(e){if(e.building)return"build";let t=e.all.find(n=>!e.approved.includes(n));return t==="brief"&&e.shown!=="brief"?"q\
uestions":t}o(Wh,"planStep");var $h=o((e,t)=>e.cards[t]?.options?.[e.picked[t]]??null,"pickedOption");function Wn(e){let t=[],n=null;for(let r of e)r.kind==="user"&&!r.followup||!n||n.ended&&r.kind!=="end"?(n={key:`t${t.length}`,user:r.kind==="user"?r:null,items:r.kind==="user"?[]:[r],ended:!1},t.push(
n)):n.items.push(r),r.kind==="end"&&(n.ended=!0);return t}o(Wn,"deriveTurns");function oo(e,t){let n=[],r=[],s=[],i=null,l=null,c=null,d=e.items.some(N=>N.kind==="clarify");for(let N of e.items)if((N.
kind==="assistant"||N.kind==="thought")&&!N.held&&N.text.trim())n.push({type:N.kind==="thought"?"thought":"text",item:N});else if(N.kind==="tools")for(let T of N.tools){let C=at(T.name),E=C==="build_r\
eport"&&T.state!=="failed"?T.info?.report??T.report:null;E&&(l=E,c=T.info?.reportedAt??T.finishedAt??T.startedAt??null),!ei.has(C)&&!(C==="clarify"&&d)&&n.push({type:"step",tool:T})}else N.kind==="cla\
rify"||N.kind==="approval"?N.answered?n.push({type:"asked",item:N}):r.push(N):N.kind==="error"?s.push(N):N.kind==="end"&&(i=N);let p=n.length;for(;i&&p>0&&n[p-1].type==="thought";)p--;let u=n.findIndex(
N=>N.type!=="text"),h=u===-1||u>=p?p:u,m=Math.max(h,n.slice(0,p).findLastIndex(N=>N.type!=="text")+1),g=n.slice(0,h),b=n.slice(m,p),y=[...n.slice(h,m),...n.slice(p)].map(N=>N.type==="text"?{type:"note",
item:N.item}:N),x=y.filter(N=>N.type==="step").map(N=>N.tool),K=[],w=[];for(let N of x){let T=Lh(N,t),C=new Map;for(let E of zh(N,t)){let S=K.findIndex(P=>P.path===E),_=YA.test(at(N.name))&&(S===-1||K[S].
looked);S!==-1&&K.splice(S,1);let R={path:E,version:N.id,kind:Un(E),step:lt(N)[1],at:N.startedAt??null,looked:_};K.push(R),C.set(E,R),!T.length&&!_&&R.kind==="Playtest frame"&&w.push(R)}for(let E of T)
w.push(C.get(E))}let k=x.filter(N=>Hd.has(at(N.name))),A=k[k.length-1]??null,v=[...x].reverse().find(N=>at(N.name)==="present_game"&&N.state==="done")??null;return{intro:g.map(N=>N.item),outro:b.map(N=>N.
item),replies:n.filter(N=>N.type==="text").map(N=>N.item),entries:y,steps:x,prompts:r,errors:s,end:i,assets:K,frames:w,built:k.some(N=>N.state==="done"),buildFailed:A?.state==="failed"?A.info?.error??
"The build failed.":null,buildState:Vd(Qd(e)),report:l,reportAt:c,note:v?.info?.note??null,unfinished:Ed(l?.unfinished,v?.info?.unfinished),running:x.find(N=>N.state==="running")??null}}o(oo,"turnPart\
s");var HA=new Set(["rom_build","web_build"]);function Qd(e){let t=null;for(let n of e.items)if(n.kind==="tools")for(let r of n.tools)HA.has(at(r.name))&&["done","failed","unknown"].includes(r.state)&&
(t=r);return t}o(Qd,"lastCompile");function Vd(e){return e?e.state==="done"?"built":e.state:null}o(Vd,"compileState");function qh(e){return at(e.name)==="rom_build"&&e.state!=="failed"&&!e.args?.sourcePath}
o(qh,"isGameBuild");function el(e){let t=[];return e.forEach((n,r)=>{let s=Qd(n),i=Vd(s);if(!i)return;let l=null,c=null,d=null,p=null;for(let m of n.items)if(m.kind==="end")d=m.at??d;else if(m.kind===
"tools")for(let g of m.tools){at(g.name)==="build_report"&&g.state!=="failed"?l=g.info?.report??g.report??l:at(g.name)==="present_game"&&g.state==="done"&&(c=g.info?.unfinished??null);for(let b of g.state===
"failed"?[]:g.info?.images??[])Un(b)==="Playtest frame"&&(p={path:b,version:g.id,kind:"Playtest frame"})}let u=String(n.user?.text??"").trim(),h=Uh(u)?"":u.split(`
`)[0];t.push({n:t.length+1,key:n.key,index:r,state:i,title:l?.title??(h?h.length>48?`${h.slice(0,47)}…`:h:`Build ${t.length+1}`),endAt:d,unfinished:!!Ed(l?.unfinished,c),buildRef:qh(s)?s.info?.buildRef??
null:null,resultCall:qh(s)?s.resultCall??null:null,thumb:p})}),t}o(el,"buildHistory");function Hh(e){let t=Vd(Qd(e));return(t===null||t==="built")&&e.items.some(n=>n.kind==="tools"&&n.tools.some(r=>r.
state==="done"&&Hd.has(at(r.name))))}o(Hh,"turnBuilt");var YA=/^(vision_analyze|read_file|search_files|browser_exec|.+_inspect|.+_analyze|graphics_analyze_scene)$/;function tl(e,t){let n=e.assets.filter(
r=>!r.looked&&r.kind!=="Playtest frame");for(let r of ti(e.replies,t))r.kind!=="Playtest frame"&&!n.some(s=>s.path===r.path)&&n.push(r);return n}o(tl,"madeAssets");var QA={failed:"error",stopped:"debug-stop",unknown:"question"},VA=o((e,t)=>e.tool===t.tool&&e.named===t.named&&!e.assets.length&&!t.assets.length,"sameStep"),so=rr(o(function({tool:t,assets:n,onOpenAsset:r,
freshFrom:s,named:i=!1}){let[l,c]=lt(t),d=t.state==="running",p=Gh(t),u=typeof t.progress?.percent=="number"?Math.max(0,Math.min(100,t.progress.percent)):null;return f("div",{className:"cs-b-tool","da\
ta-state":t.state,children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:d?a("i",{className:"cs-b-spin"}):a(L,{name:QA[t.state]??"check",size:12})}),a("span",{
className:d?"cs-b-tool-name cs-b-shimmer":"cs-b-tool-name",children:d?l:t.state==="failed"?`${l} failed`:c}),i?a("code",{className:"cs-b-tool-id",children:at(t.name)}):null,p?a("span",{className:"cs-b\
-tool-detail",title:p,children:p}):null,n.length?a(xh,{assets:n,freshFrom:s,onOpen:r,size:"xs"}):null,a("span",{className:"cs-grow"}),d?null:typeof t.duration=="number"&&t.duration>=1?a("span",{className:"\
cs-b-dur",children:Oo(t.duration*1e3)}):null]}),u!=null&&d?a("div",{className:"cs-b-bar",children:a("i",{style:{width:`${u}%`}})}):null]})},"StepRow"),VA);var JA=[];function Yh(e,t){let n=[],r=[],s=o(()=>{r.length&&(n.push(a("div",{className:"cs-b-hp-steps",children:r.map(i=>a(so,{assets:JA,tool:i},i.id))},`s${n.length}`)),r=[])},"endRun");for(let i of e)
i.kind==="assistant"?(s(),n.push(a(Yt,{featuredPaths:[],item:i,onOpenAsset:null,root:t},`a${n.length}`))):i.kind==="tools"&&r.push(...i.tools.filter(l=>!ei.has(at(l.name))));return s(),n}o(Yh,"workBlo\
cks");var XA=o(e=>e.name===pr&&(!e.args?.action||e.args.action==="spawn"),"spawns"),Vh=o(e=>e.items.flatMap(t=>t.kind==="tools"?t.tools.filter(XA):[]),"spawnSteps"),nl=o(e=>String(e??"").replace(/\s+/g," ").
trim(),"plain"),Qh=o((e,t)=>!!nl(e)&&nl(e).slice(0,400)===nl(t).slice(0,400),"sameGoal");function Jh(e,t,n,{found:r=null,task:s=null,result:i=null,id:l=null,origin:c=null,tool:d={}}){let p=r&&r.status!==
"working"?r.status:s?.status??i?.status??(r||d.state==="running"?"working":"unknown");return{key:e,index:t,origin:c,id:r?.id??l,title:nl(n||r?.goal).split(/(?<=[.!?])\s/)[0]||`Helper ${t+1}`,goal:r?.goal||
n,model:r?.model??i?.model??null,status:p,activity:p==="working"?r?.activity??null:null,summary:r?.summary??s?.summary??i?.summary??null,tail:r?.tail??[],startedAt:r?.startedAt??d.startedAt??null,endedAt:r?.
endedAt??null,duration:r?.duration??s?.duration??i?.duration??null,waited:d.state==="running",live:!!r,noticed:!!s}}o(Jh,"helperOf");function ZA(e,{live:t,claimed:n,named:r,notices:s}){let i=e.info?.helpers??
null,l=new Set([i?.delegationId,...i?.units.map(g=>g.delegationId)??[]].filter(Boolean)),c=e.args?.goals?.length?e.args.goals:e.args?.goal?[e.args.goal]:i?.goals??[],d=Math.max(c.length,i?.results.length??
0,i?.subagentIds.length??0),p=i?.delegationId??null,u=e.gatewayId??e.id,h=[];for(let g=0;g<d;g++){let b=i?.refused.find(N=>N.index===g)??null,y=i?.results.find(N=>N.index===g)??b,x=i?.subagentIds[g]??
y?.subagentId??null,K=c[g]??"",w=o(N=>x?N.id===x:!r.has(N.id)&&(l.size?l.has(N.delegationId)&&(N.taskIndex==null?Qh(N.goal,K):N.taskIndex===g):(N.taskIndex==null||N.taskIndex===g)&&Qh(N.goal,K)),"matc\
hes"),k=b?null:t.find(N=>!n.has(N.id)&&w(N))??null;k&&n.add(k.id);let A=i?Na(s,i,g):null,v={delegationId:p,callId:u,index:g,goal:K};h.push(Jh(`${e.id}:${g}`,g,K,{found:k,task:A,result:y,id:x,origin:v,
tool:e}))}return(!!i||h.some(g=>g.live||g.noticed))&&h.length?{stepId:e.id,ids:l,delegation:i,helpers:h}:null}o(ZA,"spawnHelpers");function ek(e,t){let n=e.find(s=>s.ids.has(t.delegationId)),r=t.tasks[0]?.
index??n?.delegation?.units.find(s=>s.delegationId===t.delegationId)?.indexes[0]??0;return n?.helpers.find(s=>s.index===r)??null}o(ek,"noticedHelper");function tk(e){let t=e.flatMap(Vh).flatMap(n=>{let r=n.
info?.helpers;return r?[...r.subagentIds,...r.results.map(s=>s.subagentId)]:[]});return new Set(t.filter(Boolean))}o(tk,"namedIds");function rl(e,t={}){let n=Object.values(t??{}).filter(d=>!d.parentId||
!t[d.parentId]),r={live:n,claimed:new Set,named:tk(e),notices:Ka(e.map(d=>d.user).filter(Boolean))},s=new Map;for(let d of[...e].reverse()){let p=Vh(d).reverse().map(u=>ZA(u,r)).filter(Boolean).reverse();
p.length&&s.set(d.key,p)}let i=[...s.values()].flat(),l=n.filter(d=>!r.claimed.has(d.id)).map((d,p)=>Jh(`stray:${d.id}`,p,d.goal,{found:d})),c=new Map;for(let d of e){let p=s.get(d.key)??[],u=[...p.flatMap(
m=>m.helpers),...d===e.at(-1)?l:[]],h=d.user?.notice?{...d.user.notice,helper:ek(i,d.user.notice)}:null;(u.length||h)&&c.set(d.key,{key:d.key,helpers:u,stepIds:p.map(m=>m.stepId),notice:h})}return c}o(
rl,"helperGroups");var nk=o((e,t)=>e.index===t.index&&e.goal===t.goal&&(e.delegationId&&t.delegationId?e.delegationId===t.delegationId:e.callId===t.callId),"sameOrigin");function ol(e,t){let n=[...e.values()].
flatMap(s=>s.helpers);if(t?.id)return n.find(s=>s.id===t.id)??null;let r=t?.origin?n.filter(s=>s.origin&&nk(s.origin,t.origin)):[];return r.length===1?r[0]:null}o(ol,"findHelper");function Xh(e,t){let n=new Set(
t);if(!n.size)return e;let r=e.entries.filter(i=>i.type!=="step"||!n.has(i.tool.id)),s=e.steps.filter(i=>!n.has(i.id));return{...e,entries:r,steps:s,running:s.find(i=>i.state==="running")??null}}o(Xh,
"withoutHelperSteps");var rk=[[/^(gpt|o\d|codex|chatgpt)/,"openai-api"],[/^claude/,"anthropic"],[/^gemini/,"gemini"],[/^grok/,"xai"],[/^qwen/,"qwen-oauth"],[/^deepseek/,"deepseek"],[/^kimi/,"kimi-coding"],[/^glm/,"zai"],[/^minimax/,
"minimax"],[/^llama/,"meta"]];function ok(e,t,n){let r=String(e??"").trim();if(!r)return null;if(t?.provider&&r===t.model)return t.provider;let s=(n??[]).filter(l=>l?.authenticated!==!1&&Array.isArray(
l?.models)&&l.models.includes(r));if(s.length===1)return s[0].slug??null;let i=r.split("/").pop().toLowerCase();return rk.find(([l])=>l.test(i))?.[1]??null}o(ok,"helperProvider");var sk=o(()=>null,"NO\
NE"),ri=$t(sk);function sl(e){let n=gr(e?.runtime??null)?.data?.providers,r=e?.info?.model??null,s=e?.info?.provider??null;return ae(()=>{let i={model:r,provider:s};return l=>ok(l,i,Array.isArray(n)?n:
[])},[r,s,n])}o(sl,"useHelperProviders");var Zh=o(e=>ze(ri)(e),"useHelperProvider");function io({status:e,model:t=null}){let n=Zh(t);return f("span",{"aria-hidden":!0,className:"cs-b-hp-av",children:[a(Ht,{className:"cs-b-hp-logo",slug:n,fallback:a(L,{name:"hubot",size:13})}),a("i",{
className:"cs-b-hp-dot","data-status":e})]})}o(io,"HelperAvatar");var eg="buildHelperWidth",il=320,og=420,tg=16,ng=o(e=>Number.isInteger(e)&&e>=il?e:null,"saved"),rg=o((e,t)=>Math.round(Math.max(il,Math.min(e,t-og))),"fitWidth");function sg(e){let[t,n]=B(()=>ng($e(e,
eg))),r=Se((s,i=!0)=>{let l=ng(s);n(l),i&&Ne(e,eg,l)},[]);return[t,r]}o(sg,"useHelperWidth");var ig=o(e=>e?{"--cs-hp-w":`${e}px`}:void 0,"widthStyle");function ik(e){let[t,n]=B({now:null,max:null});return ue(
()=>{let r=e.current,s=r?.parentElement,i=r?.closest(".cs-b");if(!s||!i)return;let l=o(()=>{let c=Math.round(s.getBoundingClientRect().width),d=Math.max(il,i.clientWidth-og);n(p=>p.now===c&&p.max===d?
p:{now:c,max:d})},"read");return l(),yt(l,s,i)},[]),t}o(ik,"useBounds");function ag({width:e,onWidth:t}){let n=G(null),r=G(null),[s,i]=B(!1),l=ik(n),c=o(()=>{let p=r.current;p?.last&&p.last!==p.width?
t(p.last,!0):p?.last&&t(p.saved,!1),r.current=null,i(!1)},"end"),d=o(p=>({room:p.closest(".cs-b")?.clientWidth??window.innerWidth,width:Math.round(p.parentElement.getBoundingClientRect().width)}),"mea\
sure");return a("div",{"aria-label":"Resize","aria-orientation":"vertical","aria-valuemax":l.max??void 0,"aria-valuemin":il,"aria-valuenow":l.now??void 0,className:"cs-b-hp-edge","data-dragging":s?"tr\
ue":void 0,ref:n,role:"separator",tabIndex:0,onDoubleClick:o(()=>t(null),"onDoubleClick"),onKeyDown:o(p=>{let u=p.key==="ArrowLeft"?tg:p.key==="ArrowRight"?-tg:0;if(u&&!r.current){p.preventDefault();let{
room:h,width:m}=d(p.currentTarget),g=rg(m+u,h);g!==m&&t(g)}},"onKeyDown"),onPointerDown:o(p=>{p.button===0&&(p.preventDefault(),p.currentTarget.setPointerCapture?.(p.pointerId),r.current={x:p.clientX,
...d(p.currentTarget),saved:e,last:null},i(!0))},"onPointerDown"),onPointerMove:o(p=>{let u=r.current;u&&(u.last=rg(u.width+u.x-p.clientX,u.room),t(u.last===u.width?u.saved:u.last,!1))},"onPointerMove"),
onPointerUp:c,onPointerCancel:c})}o(ag,"PanelEdge");var al={working:"Working",done:"Finished",failed:"Failed",stopped:"Stopped"};function lg({name:e,text:t},n){let r=lt({name:e,args:{path:t,image_url:t,name:t},state:n?"running":"done"})[n?0:1];return t&&
!r.includes(wt(t))?`${r} · ${t}`:r}o(lg,"toolLine");function cg(e){if(e.status!=="working")return e.summary??"";let t=e.activity;return t?.name?lg(t,!t.done):t?.text??""}o(cg,"helperLine");function dg(e){
let t=e.status==="working"&&!!e.activity?.name&&!e.activity.done;return e.tail.map((n,r)=>lg(n,t&&r===e.tail.length-1))}o(dg,"helperTail");function $n(e,t){return typeof e.duration=="number"?e.duration*
1e3:e.startedAt?e.endedAt?e.endedAt-e.startedAt:e.status==="working"?t-e.startedAt:null:null}o($n,"helperElapsed");function pg(e,t){let n=e.map(l=>l.startedAt).filter(Boolean),r=e.map(l=>$n(l,t)).filter(
l=>l!=null);if(!n.length)return r.length?Math.max(...r):null;let s=Math.min(...n),i=e.map(l=>l.startedAt&&$n(l,t)!=null?l.startedAt+$n(l,t):null).filter(Boolean);return i.length?Math.max(...i)-s:null}
o(pg,"groupElapsed");var yr=o(e=>e==null?"":Oo(e),"elapsedWords");var ak=2500,lk=10;function ck(e,t,n,r){let[s,i]=B([]);return D(()=>{if(!n)return;let l=!1,c=null,d=null,p=[],u=o(async()=>{let h=!0;try{for(let m=0;m<lk;m++){let g=await Xf(e,n,d);if(l)return;if(g&&typeof g.
available!="boolean"){h=!1;break}if(!g?.available||(p=g.reset?[...g.rows??[]]:[...p,...g.rows??[]],d=g.next_cursor??d,i(p),!g.rows?.length))break}}catch(m){h=!me(m).notLoaded}!l&&r&&h&&(c=setTimeout(u,
ak))},"pull");return u(),()=>{l=!0,clearTimeout(c)}},[e,t,n,r]),s}o(ck,"useHelperTranscript");function ug({chat:e,stored:t,picked:n,width:r,onWidth:s}){let i=ze(zt),l=e?.items,c=e?.helpers,d=ae(()=>Wn(
l??[]),[l]),p=ae(()=>ol(rl(d,c),n),[d,c,n]),u=p?.status==="working",h=Vt(u),m=sl(e),g=ck(t,e?.runtime??null,p?.id??null,u),b=ae(()=>Ln(g,u).filter(k=>k.kind!=="user"),[g,u]),y=G(null),x=G(!0);if(ue(()=>{
x.current&&y.current&&(y.current.scrollTop=y.current.scrollHeight)},[b]),D(()=>{p||Pa()},[p]),!p)return null;let K=al[p.status],w=yr($n(p,h));return a(ri.Provider,{value:m,children:f("aside",{"aria-la\
bel":p.title,className:"cs-b-hp-panel",children:[a(ag,{onWidth:s,width:r}),f("div",{className:"cs-b-hp-panel-head",children:[a(io,{model:p.model,status:p.status}),f("span",{className:"cs-b-hp-main",children:[
a("span",{className:"cs-b-hp-title",children:p.title}),a("span",{className:"cs-b-hp-line",children:p.model?`Helper · ${ot(p.model).name}`:"Helper"})]}),K?a("span",{className:"cs-b-hp-word","data-stat\
us":p.status,children:K}):null,a("button",{"aria-label":"Close",className:"cs-b-hp-x",onClick:Pa,type:"button",children:a(L,{name:"close",size:14})})]}),f("div",{className:"cs-b-hp-panel-body",onScroll:o(
k=>{let A=k.currentTarget;x.current=A.scrollHeight-A.scrollTop-A.clientHeight<48},"onScroll"),ref:y,children:[p.goal?f("div",{className:"cs-b-hp-task",children:[a("b",{children:"Task"}),p.goal]}):null,
...Yh(b,i),!u&&p.summary&&!b.some(k=>k.kind==="assistant")?a(Yt,{featuredPaths:[],item:{text:p.summary},onOpenAsset:null,root:i},"summary"):null]}),f("div",{className:"cs-b-hp-panel-foot",children:[u?
a("i",{className:"cs-b-spin"}):a(io,{model:p.model,status:p.status}),a("span",{children:[K,w].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),u&&p.id?a(z,{onClick:o(()=>{Da(t,[p.id])},"\
onClick"),size:"sm",variant:"outline",children:"Stop"}):null,a(z,{onClick:Pa,size:"sm",variant:"outline",children:"Back to chat"})]})]})})}o(ug,"HelperPanel");var dk="/settings?tab=providers";function pk(e){return!!(e&&Array.isArray(e.providers)&&!e.providers.some(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length))}o(pk,"noProviderReady");function mg(){
let e=gr(null,!0,{refetchOnMount:"always"});return e.isFetching&&!e.isFetchedAfterMount||!pk(e.data)?null:f("div",{className:"cs-b-provider",role:"status",children:[a(L,{name:"warning",size:14}),f("sp\
an",{className:"cs-grow",children:[a("b",{children:`No model provider is signed in for the ${Ke} profile yet.`}),` ${pe} needs one to answer. Your idea stays here until you send it.`,` In Settings › P\
roviders, check that “Applies to” is ${Ke}.`]}),f(z,{onClick:o(()=>I.navigate?.(dk),"onClick"),size:"sm",variant:"outline",children:[a(L,{name:"settings-gear",size:14}),"Open provider settings"]})]})}
o(mg,"ProviderNotice");var fg="buildStartWith",ao=fe(!1),Jd=null,hg=null;function gg(e){hg=e}o(gg,"setStartPlanListener");function bg(e){Jd=e??null;try{ao.set(Jd?.storage?.get(fg,null)==="plan")}catch{}}o(bg,"restoreStartPl\
an");function xg(){let e=o(t=>{ao.set(t),Ne(Jd,fg,t?"plan":"build"),hg?.(t)},"choose");return[ee(ao),e]}o(xg,"useStartPlan");var qn=fe({idea:"",plan:!1,rev:0}),oi=fe(!1),yg="buildNewGame",Xd=null,uk=o(e=>({idea:typeof e?.idea=="string"?e.idea:"",plan:e?.plan===!0,rev:Number.isFinite(e?.rev)?e.rev:0}),"clean");function mk(e){
Ne(Xd,yg,e.idea||e.plan!==ao.get()?{idea:e.idea,plan:e.plan}:null)}o(mk,"save");function wg(e){Xd=e??null,bg(e),gg(t=>{qn.get().idea||si({plan:t})});try{let t=Xd?.storage?.get(yg,null);qn.set({...uk(t&&
typeof t=="object"?t:{plan:ao.get()}),rev:qn.get().rev})}catch{}}o(wg,"restoreNewGameDraft");function si(e){let t=qn.get(),n={...t,...e,rev:t.rev+1};qn.set(n),mk(n)}o(si,"editNewGameDraft");function vg(e){
qn.get().rev===e&&si({idea:"",plan:ao.get()})}o(vg,"clearNewGameDraft");var fk=[{id:"build",title:"Build it",text:"Approve a short list before the project is created.",ends:"Ends with a game you can play"},{id:"plan",title:"Plan first",text:"Answer a few questions, then a\
pprove each part as it is made.",ends:"Ends with a game you can play"}];function Ag({onStart:e,picker:t=null,updating:n=!1}){let r=ee(qn),s=r.idea,i=r.plan?"plan":"build",l=o(m=>si({idea:m}),"setIdea"),
c=o(m=>si({plan:m==="plan"}),"setMode"),d=ee(oi),p=G(null);ue(()=>{let m=p.current;m&&(m.style.height="auto",m.style.height=`${Math.min(Math.max(m.scrollHeight,66),220)}px`)},[s]);let u=o(async()=>{if(oi.
get()||!s.trim()||n)return;let{rev:m}=qn.get();oi.set(!0);try{await e({idea:s,name:"",plan:i==="plan"})===!0&&vg(m)}finally{oi.set(!1)}},"start"),h=o(m=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowD\
own"].includes(m.key)){m.preventDefault();let g=i==="build"?"plan":"build";c(g),m.currentTarget.parentElement?.querySelector(`[data-mode="${g}"]`)?.focus?.()}},"onModeKey");return f("section",{className:"\
cs-b-new",children:[f("h1",{className:"cs-word cs-title",children:["What are we ",a("span",{className:"cs-accent",children:"making?"})]}),f("div",{className:"cs-b-comp",children:[a("textarea",{"aria-l\
abel":"Your game idea",disabled:d,onChange:o(m=>l(m.target.value),"onChange"),onKeyDown:o(m=>{m.key==="Enter"&&!m.shiftKey&&!m.nativeEvent?.isComposing&&(m.preventDefault(),u())},"onKeyDown"),placeholder:"\
A lighthouse keeper who has to keep the lamp lit through one stormy night…",ref:p,rows:3,value:s}),f("div",{className:"cs-b-comp-row",children:[t,a("span",{className:"cs-grow"}),a("button",{"aria-la\
bel":i==="plan"?"Start planning":"Start building",className:"cs-b-send",disabled:d||n||!s.trim(),onClick:o(()=>{u()},"onClick"),title:n?"hermretro is updating. You can start in a moment.":i==="plan"?"\
Start planning":"Start building",type:"button",children:[a(L,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:d?"Starting…":"Start"},"label")]})]})]}),a(mg,{},"providers"),a("d\
iv",{"aria-label":"How to start",className:"cs-b-opts",role:"radiogroup",children:fk.map(m=>f("button",{"aria-checked":i===m.id,className:i===m.id?"cs-b-opt on":"cs-b-opt","data-mode":m.id,onClick:o(()=>c(
m.id),"onClick"),onKeyDown:h,role:"radio",tabIndex:i===m.id?0:-1,type:"button",children:[a("i",{"aria-hidden":!0,className:"cs-b-opt-dot"}),f("span",{children:[a("b",{children:m.title}),a("span",{children:m.
text}),a("em",{children:m.ends})]})]},m.id))})]})}o(Ag,"BuildNewGame");async function vn(e){let t=await Fe(rm,e);if(t&&t.ok===!1)throw Object.assign(new Error(t.error||"The backend refused."),{code:t.code});return t}o(vn,"buildRpc");var hk=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],ll={height:176,width:264},kg=o(e=>["Notes on the art:",...Object.entries(e).map(([t,n])=>`- ${n.name} (${t}): ${n.text}`)].
join(`
`),"notesMessage");function gk({at:e,asset:t,text:n,onSave:r,onCancel:s}){let[i,l]=B(n);return f("form",{className:`cs-b-pm-note${e.up?" up":""}`,onSubmit:o(c=>{c.preventDefault(),r(i.trim())},"onSubm\
it"),style:{height:ll.height,left:e.x,top:e.y},children:[a("span",{className:"cs-b-pm-eyebrow",children:`Note on ${t.name}`}),a("textarea",{"aria-label":`Note on ${t.name}`,autoFocus:!0,onChange:o(c=>l(
c.target.value),"onChange"),onKeyDown:o(c=>{c.key==="Escape"&&s()},"onKeyDown"),rows:3,value:i}),f("div",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-\
pm-btn quiet",onClick:s,type:"button",children:"Cancel"}),a("button",{className:"cs-b-pm-btn go",type:"submit",children:n?"Save note":"Add note"})]})]})}o(gk,"NotePopover");function Sg({game:e,notes:t,
onNotes:n}){let r=za(e?.id,e?.sourceDigest),[s,i]=B(null),[l,c]=B(null),d=hk.map(([g,b])=>[g,b,(r||[]).filter(y=>y.kind===g)]).filter(([,,g])=>g.length),p=d.find(([g])=>g===s)??d[0],u=o(g=>g.filter(b=>t[b.
path]).length,"noted"),h=o((g,b)=>{let y=g.currentTarget.closest(".cs-b-tx")?.getBoundingClientRect()??{bottom:window.innerHeight,right:window.innerWidth},x=g.clientY+ll.height>y.bottom;c({asset:b,at:{
up:x,x:Math.max(8,Math.min(g.clientX,y.right-ll.width-8)),y:x?g.clientY-ll.height:g.clientY}})},"openNote"),m=o(g=>{let{[l.asset.path]:b,...y}=t;n(g?{...y,[l.asset.path]:{name:l.asset.name,text:g}}:y),
c(null)},"save");return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:r?`Art · ${d.reduce((g,[,,b])=>g+b.length,0)} pieces`:"Art"}),d.length>1?a("div",{className:"\
cs-b-pm-tabs",role:"tablist",children:d.map(([g,b,y])=>f("button",{"aria-selected":g===p[0],className:g===p[0]?"on":"",onClick:o(()=>i(g),"onClick"),role:"tab",type:"button",children:[b,a("b",{className:u(
y)?"note":"",children:u(y)?`${y.length} · ${u(y)} noted`:y.length})]},g))}):null,p?a("div",{className:"cs-b-pm-assets",children:p[2].map(g=>f("div",{className:`cs-b-pm-asset${t[g.path]?" noted":""}${l?.
asset.path===g.path?" open":""}`,onClickCapture:o(b=>{b.stopPropagation(),h(b,g)},"onClickCapture"),children:[a(eo,{asset:{path:g.path,version:`list:${g.modifiedAt}`},size:"lg"}),a("span",{children:g.
name})]},g.path))}):null,l?a(gk,{asset:l.asset,at:l.at,onCancel:o(()=>c(null),"onCancel"),onSave:m,text:t[l.asset.path]?.text??""},l.asset.path):null]})}o(Sg,"ArtCard");function bk(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown UI slot "${r}": declare it in the host page's index.js (slots: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`UI slot "${r}" is declared by both ${e.get(r).owner} and ${s}: one page hosts each slot`);e.set(r,{owner:s,doc:i}),t.set(r,[])},declared:o(()=>new Map(e),"declared"),fill(r,s,i){
if(n(r),typeof s!="function")throw new Error(`${i} contributes something that is not a component to the UI slot "${r}"`);t.get(r).push(s)},contributions(r){return n(r),t.get(r)}}}o(bk,"createSlots");var Zd=bk();
function ts({name:e,props:t={},slots:n=Zd}){let r=n.contributions(e);return r.length?r.map((s,i)=>a(s,{...t},`${e}:${i}`)):null}o(ts,"Slot");var ns={firmware:"https://support.modretro.com/en_us/articles/chromatic-firmware-updater-ryhoYnzCx",quickstart:"https://support.modretro.com/en_us/chromatic-codex-edition-quickstart-guide-By1iOlcMg",releases:"\
https://github.com/ThePickle31/hermretro/releases"};function ii({ctx:e,href:t,children:n,variant:r="link"}){return f(z,{onClick:o(()=>{e.os.openExternal(t)},"onClick"),size:r==="link"?"inline":"sm",variant:r,
children:[n,a(L,{name:"link-external",size:12})]})}o(ii,"ExternalLink");function Eg({command:e}){return f("div",{style:{...td.row,gap:4},children:[a("code",{className:"font-mono",style:td.code,children:e}),
a(Ui,{appearance:"icon",label:"Copy command",text:e})]})}o(Eg,"CommandLine");async function An(e,t,n){if(!await e.os?.revealPath?.(t).catch(()=>!1)){let s=await e.os?.writeClipboard?.(t).catch(()=>!1);
I.notify({kind:"info",message:s?n:t})}}o(An,"revealOrCopy");function Kg({ctx:e}){return f("footer",{className:"cs-foot",children:[f("div",{className:"cs-row",style:{gap:16},children:[a(ii,{ctx:e,href:ns.quickstart,children:"ModRetro Chromatic quickstart"})]}),
a("p",{className:"cs-faint",children:"For original, user-created ROMs only. Do not use it for piracy or commercial games. Developer Mode is at your own risk. hermretro is an independent plugin and is \
not made or endorsed by ModRetro."})]})}o(Kg,"Footer");function cl({title:e,children:t}){return f("div",{className:"cs-page-head",children:[a("div",{className:"cs-col",children:a("h2",{className:"cs-w\
ord cs-title",children:e})}),t?a("div",{className:"cs-row",children:t}):null]})}o(cl,"PageHead");function rs({run:e,disabled:t,icon:n,title:r,variant:s="outline",children:i}){let[l,c]=B(!1);return a(xt,
{label:r??i,children:a("span",{style:{display:"inline-flex"},children:f(z,{disabled:t||l,onClick:o(async()=>{c(!0);try{await e()}finally{c(!1)}},"onClick"),size:"sm",variant:s,"aria-label":n&&typeof i==
"string"?i:void 0,children:[n?a(L,{name:l?"loading":n,size:14,spinning:l}):null,n?a("span",{className:"cs-lbl",children:i}):i]})})})}o(rs,"AsyncButton");function ft({children:e}){return a("p",{className:"cs-lede",children:e})}o(ft,"Lede");function Ng({tone:e="",children:t}){return f("span",{className:`cs-chip ${e}`,children:[a("i",{}),t]})}o(Ng,"Chip");
function wr({children:e,tone:t}){return a("p",{className:t==="warn"?"cs-small cs-warn":"cs-small",children:e})}o(wr,"Small");function Cg({rows:e}){return a("dl",{className:"cs-facts",children:e.flatMap(
([t,n])=>[a("dt",{children:t},`t-${t}`),a("dd",{children:n},`d-${t}`)])})}o(Cg,"Facts");function ep(e){return e?.web===void 0?e?.rom?.sha256??null:e.web?.sha256??null}o(ep,"playableSha");function xk(e){return e?.web?.buildId??ep(e)}o(xk,"playableIdentity");function os(e,t){let n=t?.url&&
(t.buildId??t.romSha256),r=xk(e),s=t?.buildId&&!e?.web?.buildId&&(r===t.romSha256||e?.web?.builtAt<t.builtAt);return n&&r!==n&&!s?r:null}o(os,"playableUpdate");function Rg(e,t){return t?.isError?me(t.
error).notLoaded?"This profile is running an older copy of the hermretro backend. Reload the plugin (Hermes Market › Plugins, switch it off and on) and press Refresh.":Je(t.error,"run the player"):e?.
id===vt&&t?.data?.error?String(t.data.error):null}o(Rg,"playerFailure");function vr({game:e,gameError:t,player:n,onRefresh:r,refreshing:s}){let i=t||Rg(e,n);return i?f("div",{className:"cs-rp-note",role:"\
alert",children:[f("div",{children:[a("b",{children:"The player could not start"}),a("span",{children:i})]}),f(z,{disabled:s,onClick:r,size:"sm",variant:"outline",children:[a(L,{name:"refresh",size:14}),
"Refresh"]})]}):null}o(vr,"PlayerNotice");function Bg({game:e}){return a("div",{className:"cs-rp-msg cs-rp-starting",children:a(je,{children:`Starting the player for ${e.title}…`})})}o(Bg,"Starting");
var yk=8e3;function wk(e,t){let[n,r]=B(null);return D(()=>{if(r(null),!e||t)return;let s=setTimeout(()=>r(e),yk);return()=>clearTimeout(s)},[e,t]),t||e!==null&&n===e}o(wk,"useFrameShown");function Ar({
game:e,gameError:t,player:n,visible:r,ready:s=!1,frameRef:i,stageRef:l,frameKey:c,onLoad:d,ctx:p,query:u="",over:h=null}){let m=wk(c??null,s),g=null;if(e){let b=n?.data;Rg(e,n)?g=a("div",{"aria-hidden":!0,
className:"cs-rp-void"}):b?.error?g=f("div",{className:"cs-rp-msg",children:[a("p",{className:"cs-eyebrow",children:"The player could not start"}),a(ft,{children:b.error}),kt(e)?null:a(rs,{icon:"comme\
nt-discussion",run:o(()=>mn(p,e,Ls(e)),"run"),variant:"default",children:"Build it in chat"})]}):b?.url?g=[m?null:a(Bg,{game:e},"starting"),a(Ru,{onLoad:d,ref:i,sandbox:"allow-scripts allow-downloads",
src:u?`${b.url}?${u}`:b.url,title:`${e.title} in ModRetro's Chromatic player`},c)]:g=a(Bg,{game:e})}else t||(g=a("div",{className:"cs-rp-msg",children:a(je,{quiet:!0,children:"Reading your games…"})}));
return f("div",{"aria-hidden":r?void 0:!0,className:r?"cs-rp-stage":"cs-rp-stage off","data-shown":m||void 0,ref:l,children:[g,h]})}o(Ar,"PlayerStage");function ss({where:e,onBring:t}){return a("div",
{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg cs-rp-away",children:[a("p",{className:"cs-eyebrow",children:e}),a(ft,{children:"The game runs in one place at a time. Bringing it here \
starts it again from the title screen."}),f(z,{onClick:t,size:"sm",variant:"default",children:[a(L,{name:"arrow-swap",size:14}),"Bring it here"]})]})})}o(ss,"PlayerAway");function Mg({game:e,image:t,className:n="cs-screen"}){return t?.thumb?a("img",{alt:`${e.title} ${t.cover?"cover art":"title screen"}`,className:n,src:t.thumb}):a("span",{"aria-hidden":!0,className:`${n}\
 ph`,children:e?.title??""})}o(Mg,"Screen");function kn(e,t=!1){return!!(e?.webExport&&ep(e)||t&&e?.rom)}o(kn,"canPlayInBuild");function vk({game:e}){let[t,n]=cr(e);return a("span",{className:"cs-b-pc-img",ref:t,children:a(Mg,{className:"cs-b-p\
c-img",game:e,image:n})})}o(vk,"PlayScreen");function lo({game:e,state:t,onPlay:n}){let r=t==="ready";return f("div",{className:`cs-b-pc ${t}`,children:[a("button",{"aria-label":r?`Play ${e?.title??"t\
he game"}`:void 0,className:"cs-b-pc-screen",disabled:!r,onClick:n,tabIndex:-1,type:"button",children:a(vk,{game:e})}),r?f("button",{className:"cs-b-pc-go",onClick:n,type:"button",children:[a(L,{name:"\
play",size:13}),"Play"]}):a("span",{className:"cs-b-pc-wait",children:"The playable copy is not ready yet"})]})}o(lo,"PlayCard");var Ak={done:"Done",now:"Building",next:"Next"};function kk(e){let n=(e?.items??[]).flatMap(r=>r.kind==="tools"?r.tools:[]).findLast(r=>r.state==="running");return n?lt(n)[0]:e?.activity==="writing"?"\
Writing":"Thinking"}o(kk,"doing");function Sk({ctx:e,game:t,hardwareOn:n,onPlay:r}){return f("div",{className:"cs-b-pm-card cs-b-pm-ready",children:[a(Lo,{disabled:!0,game:t,label:t.title,title:t.title}),
f("div",{children:[a("h3",{children:`${t.title} is ready`}),a("span",{className:"cs-grow"}),f("div",{className:"cs-b-pm-row",children:[kn(t)?a("button",{className:"cs-b-pm-btn go",onClick:r,type:"butt\
on",children:"Play"}):null,a(ts,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:n}})]})]})]})}o(Sk,"Ready");function Tg({plan:e,chat:t,busy:n,ctx:r,game:s,hardwareOn:i,onPlay:l}){let c=e.tasks,
d=c.filter(p=>p.state==="done").length;return!n&&s&&c.length&&d===c.length?a(Sk,{ctx:r,game:s,hardwareOn:i,onPlay:l}):f("div",{className:"cs-b-pm-card",children:[f("div",{className:"cs-b-pm-row",children:[
a("h3",{children:`Building ${s?.title??"the game"}`}),a("span",{className:"cs-grow"}),c.length?a("span",{className:"cs-b-pm-eyebrow",children:`${d} of ${c.length}`}):null]}),a("div",{className:"cs-b-p\
m-bar",children:a("i",{className:n?"on":"",style:{width:`${c.length?Math.max(6,Math.round(100*(d+.5)/c.length)):6}%`}})}),a("ul",{className:"cs-b-pm-jobs",children:c.map((p,u)=>f("li",{className:p.state,
children:[f("div",{children:[a("span",{children:p.name}),p.state==="now"&&n?a("small",{children:kk(t)}):null]}),p.state==="now"&&n?a("i",{className:"cs-b-pm-spin"}):p.state==="done"?a(L,{name:"check",
size:12}):null,a("em",{children:Ak[p.state]})]},u))})]})}o(Tg,"BuildProgress");function Ek(e){let t=new Map;for(let n of e)t.set(n.section,[...t.get(n.section)??[],n]);return[...t]}o(Ek,"sections");function Pg({plan:e}){let t=ro.map(n=>[n,e.approved.includes(n)?$h(e,n):null]).filter(
([,n])=>n?.image);return f("aside",{"aria-label":"The plan",className:"cs-b-pm-sheet",children:[a("h3",{children:"The plan"}),...Ek(e.sheet).map(([n,r])=>f("div",{className:"cs-b-pm-sec",children:[a("\
span",{className:"cs-b-pm-eyebrow",children:n}),...r.map((s,i)=>a("p",{className:s.by,children:s.text},i))]},n)),...t.map(([n,r])=>f("div",{className:"cs-b-pm-sec",children:[a("span",{className:"cs-b-\
pm-eyebrow",children:wn[n]}),a("img",{alt:r.name,src:r.image}),a("p",{className:"user",children:r.name})]},n)),f("div",{className:"cs-b-pm-key",children:[a("span",{children:"From you"}),a("span",{children:`\
Decided by ${pe}`})]})]})}o(Pg,"PlanSheet");function _g({plan:e,work:t,onWork:n}){let r=ni.findIndex(([s])=>s===Wh(e));return f("div",{className:"cs-b-pm-head",children:[a("span",{className:"cs-b-pm-tag",children:"Planning"}),a("ol",{"aria-labe\
l":"Planning steps",className:"cs-b-pm-track",children:ni.map(([s,i],l)=>f("li",{"aria-current":l===r?"step":void 0,className:l<r?"done":l===r?"now":"",children:[l<r?a(L,{name:"check",size:10}):a("i",
{}),i]},s))}),a("button",{"aria-pressed":t,className:"cs-b-pm-quiet",onClick:n,type:"button",children:t?"Hide work":"Show work"})]})}o(_g,"PlanTrack");var Kk=o((e,t)=>e.map((n,r)=>`${n}
${t[r]?.trim()||"You decide."}`).join(`

`),"answersMessage");function Ig({questions:e,onSend:t}){let[n,r]=B(0),[s,i]=B(()=>e.map(()=>"")),l=G(null),c=n===e.length-1;D(()=>{l.current?.focus()},[n]);let d=o(p=>{let u=s.map((h,m)=>m===n?p:h);i(
u),c?t(Kk(e,u)):r(n+1)},"next");return f("form",{className:"cs-b-pm-form",onSubmit:o(p=>{p.preventDefault(),d(s[n])},"onSubmit"),children:[f("div",{className:"cs-b-pm-one",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:`Question ${n+1} of ${e.length}`}),a("label",{htmlFor:"cs-b-pm-answer",children:e[n]}),a("textarea",{id:"cs-b-pm-answer",onChange:o(p=>i(s.map((u,h)=>h===n?p.target.value:u)),
"onChange"),onKeyDown:o(p=>{p.key==="Enter"&&!p.shiftKey&&(p.preventDefault(),d(s[n]))},"onKeyDown"),placeholder:"Your answer…",ref:l,rows:3,value:s[n]})]}),f("div",{className:"cs-b-pm-foot",children:[
a("div",{"aria-hidden":!0,className:"cs-b-pm-dots",children:e.map((p,u)=>a("i",{className:u<n?"done":u===n?"now":""},u))}),a("span",{className:"cs-grow"}),n?a("button",{className:"cs-b-pm-btn quiet",onClick:o(
()=>r(n-1),"onClick"),type:"button",children:"Back"}):null,a("button",{className:"cs-b-pm-btn quiet",onClick:o(()=>d(""),"onClick"),type:"button",children:"Decide for me"}),a("button",{className:"cs-b\
-pm-btn go",type:"submit",children:c?"Send":"Next"})]})]})}o(Ig,"QuestionForm");function Nk({stage:e,rest:t,onCancel:n,onSkip:r}){return a("div",{className:"cs-b-pm-veil",onClick:n,children:f("div",{"aria-label":"Skip the rest","aria-modal":!0,className:"cs-b-pm-pop",onClick:o(s=>s.
stopPropagation(),"onClick"),role:"dialog",children:[a("h3",{children:`Approve the ${wn[e].toLowerCase()} and skip the rest?`}),a("ul",{children:t.map(s=>f("li",{children:[a("i",{}),wn[s]]},s))}),f("d\
iv",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-pm-btn quiet",onClick:n,type:"button",children:"Cancel"}),a("button",{autoFocus:!0,className:"cs-b-pm\
-btn go",onClick:r,type:"button",children:"Skip the rest"})]})]})})}o(Nk,"SkipDialog");function Dg({plan:e,ready:t,notes:n,onApprove:r,onNotes:s}){let[i,l]=B(!1),c=e.shown,d=e.all.slice(e.all.indexOf(
c)+1);return f("div",{className:"cs-b-pm-review",children:[a("b",{children:wn[c]}),a("span",{className:"cs-grow"}),d.length?a("button",{className:"cs-b-pm-btn quiet",disabled:!t,onClick:o(()=>l(!0),"o\
nClick"),type:"button",children:"Skip the rest"}):null,n?a("button",{className:"cs-b-pm-btn go",onClick:s,type:"button",children:n===1?"Send 1 note":`Send ${n} notes`}):a("button",{className:"cs-b-pm-\
btn go",disabled:!t,onClick:o(()=>r(!1),"onClick"),type:"button",children:"Approve"}),i?a(Nk,{onCancel:o(()=>l(!1),"onCancel"),onSkip:o(()=>{l(!1),r(!0)},"onSkip"),rest:d,stage:c}):null]})}o(Dg,"Revie\
wBar");var Ck={...Ds,"D-pad":["←","↑","↓","→"]},Og=o(e=>e.map(t=>a("kbd",{children:t},t)),"keys");function Bk({controls:e}){return f("table",{className:"cs-b-pm-ctl",children:[a("thead",{children:f("\
tr",{children:[a("th",{}),a("th",{children:"Keyboard"}),a("th",{children:"Chromatic"})]})}),f("tbody",{children:[...e.map((t,n)=>f("tr",{children:[a("td",{children:t.action}),a("td",{children:Og(Ck[t.
button]??[])}),a("td",{children:Og([t.button])})]},n)),f("tr",{children:[a("td",{children:"Mouse"}),a("td",{className:"wide",colSpan:2,children:"Click the buttons on the emulator’s Chromatic"})]},"m\
ouse")]})]})}o(Bk,"Controls");var Gg=o((e,t)=>f("div",{className:"cs-b-pm-part",children:[a("span",{className:"cs-b-pm-eyebrow",children:e}),t]},e),"part");function Fg({brief:e}){return f("div",{className:"\
cs-b-pm-card cs-b-pm-brief",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Brief"}),a("h3",{children:e.title}),a("p",{children:e.summary}),Gg("How it plays",a("ul",{children:e.plays.map((t,n)=>a(
"li",{children:t},n))})),e.controls.length?Gg("Controls",a(Bk,{controls:e.controls})):null,e.details.length?a("dl",{className:"cs-b-pm-rows",children:e.details.flatMap((t,n)=>[a("dt",{children:t.name},
`n${n}`),a("dd",{children:t.text},`t${n}`)])}):null]})}o(Fg,"BriefCard");var Rk="ABCDEFGHIJKL";function Mk({stage:e,option:t}){return e==="cover"?a(Dn,{disabled:!0,image:{cover:t.image,thumb:t.image},label:t.name,title:t.name}):a("img",{alt:t.name,src:t.image})}o(Mk,"Pictu\
re");function Lg({stage:e,options:t,pick:n,onPick:r}){let s=!!r;return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:wn[e]}),a("div",{className:`cs-b-pm-sh\
ots n${Math.min(t.length,3)}`,children:t.map((i,l)=>f(s?"button":"div",{"aria-pressed":s?n===l:void 0,className:`cs-b-pm-shot${s&&n===l?" pick":""}`,onClick:s?()=>r(l):void 0,type:s?"button":void 0,children:[
a(Mk,{option:i,stage:e}),f("b",{children:[s?a("span",{className:"cs-b-pm-letter",children:Rk[l]}):null,i.name]}),i.note?a("span",{children:i.note}):null]},l))})]})}o(Lg,"OptionsCard");function tp({tuning:e}){return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Tuning"}),a("dl",{className:"cs-b-pm-rows",children:e.flatMap((t,n)=>[a("dt",
{children:t.name},`n${n}`),a("dd",{children:t.value},`v${n}`)])})]})}o(tp,"LevelCard");function zg({plan:e,game:t,pick:n,onPick:r,notes:s,onNotes:i}){let l=e.shown,c=e.cards[l]??{};return l==="brief"?
c.title?a(Fg,{brief:c}):null:l==="art"?a(Sg,{game:t,notes:s,onNotes:i}):l==="level"?c.tuning?.length?a(tp,{tuning:c.tuning}):null:c.options?.length?a(Lg,{onPick:ro.includes(l)?r:null,options:c.options,
pick:n,stage:l}):null}o(zg,"StageCard");function jg({children:e}){let t=G(null);return D(()=>{t.current?.scrollIntoView?.({block:"end"})},[]),a("div",{className:"cs-b-pm-tail",ref:t,children:e})}o(jg,
"PlanTail");function Tk(e,t,n){let r=ro.includes(e.shown)?e.cards[e.shown]?.options?.[t]:null,s=`${wn[e.shown].toLowerCase()}${r?` (${r.name})`:""}`;return n?`${Za}${s}. Skip the rest of the reviews and build the\
 game.`:`${Za}${s}.`}o(Tk,"approvalMessage");function Pk(e,t,n){let[r,s]=B(null),i=e?JSON.stringify(e):null,l=o(()=>i?vn({action:"plan",...JSON.parse(i)}).then(c=>s(c?.ok?{key:i,...c.plan}:null)).catch(
()=>{}):s(null),"load");return D(()=>{l()},[i,t,n]),[r?.key===i&&r.all?r:null,l]}o(Pk,"usePlan");function Ug({ctx:e,game:t,pending:n,chat:r,send:s,onPlay:i,playing:l,onLibraryChanged:c,hardwareOn:d}){
let p=t?t.stages?{game:t.id}:null:n?.stages?{stored:n.storedId}:null,u=!!r?.busy,[h,m]=Pk(p,u,p&&u?r?.items?.length??0:0),[g,b]=B(!1),[y,x]=B(null),[K,w]=B({}),k=h?.shown??null;if(D(()=>{x(null),w({})},
[k]),D(()=>{p&&!u&&c()},[u]),!h)return null;let A=h,v=ro.includes(k)?A.cards[k]?.options??[]:[],N=!!k&&!u,T=Object.keys(K).length,C=N&&k==="level"?A.cards.level?.tuning??[]:[],E=o(async _=>{let R=await vn(
{action:"approve",...p,pick:y,rest:_,review:A.review,stage:k}).catch(()=>null);R?.ok?s(Tk(A,y,_)):I.notify({kind:"error",message:R?.error??"Could not approve it."}),m()},"approve"),S=null;return A.building?
S=a(Tg,{busy:u,chat:r,ctx:e,game:t,hardwareOn:d,onPlay:i,plan:A}):N&&!(l&&C.length)&&(S=a(zg,{game:t,notes:K,onNotes:w,onPick:x,pick:y,plan:A})),{ask:A.questions.length&&!u?a(Ig,{onSend:o(_=>{s(_)},"o\
nSend"),questions:A.questions},A.questions.join(`
`)):null,placeholder:N?"Or say what to change…":null,review:N?a(Dg,{notes:T,onApprove:o(_=>{E(_)},"onApprove"),onNotes:o(()=>{s(kg(K)),w({})},"onNotes"),plan:A,ready:!v.length||y!=null}):null,sheet:a(
Pg,{plan:A}),track:a(_g,{onWork:o(()=>b(!g),"onWork"),plan:A,work:g}),view:{aside:C.length?a(tp,{tuning:C}):null,quiet:!g,tail:S?a(jg,{children:S},A.building?"build":k):null}}}o(Ug,"usePlanSession");var Wg=0,ai=$t(!0),kr=$t({key:null,actionsReady:!0,canUseBackend:o(()=>!0,"canUseBackend")}),$g=fe(null),Hg=fe(null),Yg=o(e=>e.state.dataUpdateCount+e.state.errorUpdateCount,"settledCount");async function _k(e,t,n,{
promise:r,expectedCount:s},{target:i,isCurrent:l}){if(r&&await r.catch(()=>{}),!l()||I.state.gateway.get()!=="open"||!t.isActive()||Yg(t)!==s||t.state.fetchStatus!=="idle"||t.state.status==="pending"||
t.state.data?.url)return;let c={id:n},d=3e4;await e.fetchQuery({...t.options,staleTime:0,networkMode:"always",queryFn:o(()=>i.route?I.requestProfile(i.route,Pn,c,d):I.request(Pn,c,d),"queryFn")}).catch(
()=>{})}o(_k,"recoverOpen");function Qg(e,t,n){let r=o(l=>l.getObserversCount()>0&&!l.state.data?.url&&(l.state.fetchStatus!=="idle"||l.state.status!=="pending"),"predicate"),s=e.getQueryCache().findAll(
{queryKey:[W,"player"],predicate:r});if(!s.length)return;let i=new WeakMap(s.map(l=>[l,{promise:l.promise,expectedCount:Yg(l)+ +(l.state.fetchStatus!=="idle")}]));Hg.set({target:t,isCurrent:n,attempts:i})}
o(Qg,"recoverPlayerOpens");function qg(e,t){let n=t?.buildId&&e?.rom;return!!e&&!e.webExport&&!n}o(qg,"unavailable");function is({scope:e,id:t,reload:n,enabled:r,game:s,queryFn:i,followBuild:l=!1,target:c=null,
canRequest:d=!0}){let u=ze(ai)&&d,h=De(),m=ee(Hg);ee(I.state.connectionId??$g),ee(I.state.profile??$g);let g=Oe(),[b,y]=B(null),[x,K]=B(()=>({target:c,visit:g,id:t,reload:n,enabled:r,empty:qg(s,null),
key:++Wg})),[w,k]=B(null),A=b?.key===x.key?b:null,v=qg(s,A),N=l&&u?os(s,A):null,C=x.visit!==g&&(!A||c===null&&x.visit.connectionId!==g.connectionId)||x.target!==c||x.id!==t||x.reload!==n||x.enabled!==
r||x.empty!==v||N&&N!==x.build,E=C&&r&&!!A&&w!==x.key,S=C&&!E?{target:c,visit:g,id:t,reload:n,enabled:r,empty:v,build:N,key:++Wg}:x;S!==x&&K(S),D(()=>{E&&ua(()=>k(x.key))},[E,x.key,c,t,n,N]);let _=ae(
()=>[W,"player",...e?[e]:[],S.id,S.reload,S.key],[e,S]),R=Ae({queryKey:_,queryFn:i,enabled:r&&u,staleTime:1/0,refetchOnWindowFocus:!1,refetchOnReconnect:!1,retry:!1}),{url:P,buildId:M,romSha256:O,builtAt:F}=R.
data??{};return D(()=>{if(!r||!u||!m)return;let U=h.getQueryCache().find({queryKey:_,exact:!0}),j=m.attempts.get(U);j&&(m.attempts.delete(U),_k(h,U,S.id,j,m))},[r,u,m,h,_,S.id]),D(()=>{r&&P&&y({key:S.
key,url:P,buildId:M,romSha256:O,builtAt:F})},[S.key,r,P,M,O,F]),{player:R,opened:`${S.target}:${S.id}:${S.reload}`}}o(is,"usePlayerQuery");var Ik={sprite:"Sprite",background:"Background tile",window:"Window tile",frame:"Whole screen"};function np(e){return String(e??"").replace(/^game-/,"")||"frame"}o(np,"targetKind");function dl(e,t){let n=np(
t),r=/group;\s*(\d+)\s*parts/i.exec(String(e??""));return n==="sprite"?r?`Sprite · ${r[1]} parts`:"Sprite part":Ik[n]??"Part of the screen"}o(dl,"targetLabel");function Vg(e){let t=/^(-?\d+),(-?\d+)\s+(\d+)x(\d+)px/.
exec(String(e?.Hardware??""));return t?{x:Number(t[1]),y:Number(t[2]),w:Number(t[3]),h:Number(t[4])}:null}o(Vg,"targetRect");async function Sr(e,t){if(!t)return{path:null,failure:"the frame could not be captured"};try{let n=await ut(im,{id:e.id,png:t});return n?.path?{path:n.path,failure:null}:{path:null,failure:n?.error||"\
no path returned"}}catch(n){return{path:null,failure:Je(n,"save screenshots")}}}o(Sr,"saveCapture");function Dk(e,t,n){let r=t.target??{},s=String(r.role??"").replace(/^game-/,""),i=[`In ${e.title}, I\
 marked ${r.name||"part of the screen"}${s?` (${s})`:""}.`];return t.note&&i.push(String(t.note)),r.metadata&&typeof r.metadata=="object"&&Object.keys(r.metadata).length&&i.push(`Details: ${JSON.stringify(
r.metadata).slice(0,800)}`),n&&i.push(`Screenshot: ${n}`),i.join(`
`)}o(Dk,"annotationText");async function pl(e,t,n,r=()=>!0){if(!t||kt(t)||!r())return;let{path:s,failure:i}=await Sr(t,typeof n.image=="string"?n.image:"");r()&&(await mn(e,t,Dk(t,n,s),r),i&&I.notify(
{kind:"warning",message:`The screenshot was not saved: ${i}`}))}o(pl,"annotateGame");async function ul(e,t,n,r=()=>!0){if(!t||kt(t)||!r())return;let s=await n();if(!r())return;let{path:i,failure:l}=await Sr(
t,s);if(!r())return;let c=[`Here is what ${t.title} shows right now.`,i?`Screenshot: ${i}`:null].filter(Boolean).join(`
`)+`
`;await mn(e,t,c,r),l&&I.notify({kind:"warning",message:`The screenshot was not saved: ${l}`})}o(ul,"askAboutGame");function Jg(e){let[t,n]=B({}),r=e.frame.annotating;return D(()=>{r||n({})},[r]),{active:r,marks:r?e.marks:[],notes:t,setNote:Se((s,i)=>n(l=>({...l,[s]:i})),[]),start:o(()=>e.send(rt.ANNOTATE,{on:!0}),
"start"),cancel:o(()=>e.send(rt.ANNOTATE,{on:!1}),"cancel"),setColor:o((s,i,l)=>e.send(rt.MARK_COLOR,{id:s,index:i,value:l}),"setColor"),remove:o(s=>e.send(rt.MARK_REMOVE,{id:s}),"remove")}}o(Jg,"useA\
nnotate");function Xg(e){let t=Vg(e);return t?`at ${t.x}, ${t.y} · ${t.w} × ${t.h}`:""}o(Xg,"markPosition");function Ok(e,t,n){let r=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return[`Marked ${e.
n}: ${e.name} (${np(e.role)})${t?` on the frame ${t}`:""}${n?`, build #${n}`:""}.`,e.metadata?.Hardware?`Hardware: ${e.metadata.Hardware}.`:null,e.metadata?.Build?`${e.metadata.Build}.`:null,r?`The us\
er previewed new colours for it: ${e.original.join(" ")} → ${e.colors.join(" ")}.`:null].filter(Boolean).join(" ")}o(Ok,"markDetail");async function Zg({bridge:e,game:t,stored:n,build:r,notes:s,canUseBackend:i,
sameFrame:l,defer:c}){if(!i())return;let d=await e.takeMarks();if(!l())return;if(!d){I.notify({kind:"warning",message:"The game did not hand over the marks in time. Mark them again, then Add to messag\
e."});return}if(!d.marks.length)return;let p=null,u=o(async()=>{if(l()&&(i()&&(p??=await Sr(t,d.image)),!!l())){if(!i()){c(u);return}Gk({stored:n,build:r,notes:s,taken:d,capture:p})}},"submit");await u()}
o(Zg,"sendMarks");function Gk({stored:e,build:t,notes:n,taken:r,capture:s}){let{path:i,failure:l}=s,c=i||String(Date.now()),d=r.marks.map(u=>({key:`mark:${c}:${u.n}`,path:i??"",name:`${u.n} · ${dl(u.
name,u.role)}`,image:u.image,detail:Ok(u,i,t)})),p=r.marks.map(u=>`${u.n}. ${(n[u.id]??"").trim()}`).join(`
`);ja(e,d,p),l&&I.notify({kind:"warning",message:`The frame was not saved: ${l}`})}o(Gk,"attachMarks");var eb="[role^=menuitem]";function rp({label:e,icon:t,text:n=null,items:r,onPick:s,disabled:i=!1}){let[l,c]=B(!1),d=G(null),p=G(null),u=o((h=!0)=>{c(!1),h&&p.current?.focus()},"close");return D(()=>{if(!l)
return;let h=o(g=>{d.current?.contains(g.target)||c(!1)},"away"),m=o(g=>{g.key==="Escape"&&(g.stopPropagation(),u())},"escape");return d.current?.querySelector(eb)?.focus(),window.addEventListener("po\
interdown",h,!0),window.addEventListener("keydown",m,!0),()=>{window.removeEventListener("pointerdown",h,!0),window.removeEventListener("keydown",m,!0)}},[l]),f("span",{className:"cs-ip-menu",ref:d,children:[
f("button",{"aria-expanded":l,"aria-haspopup":"menu","aria-label":e,className:"cs-ip-btn",disabled:i,onClick:o(()=>c(!l),"onClick"),ref:p,title:e,type:"button",children:[a(L,{name:t,size:14}),n?a("spa\
n",{className:"cs-ip-lbl",children:n}):null]}),l?a("div",{className:"cs-ip-pop",onKeyDown:o(h=>h.key==="Tab"?u(!1):Xa(h,h.currentTarget,eb),"onKeyDown"),role:"menu",children:r.map(h=>f("button",{"aria\
-checked":h.checked??void 0,className:"cs-ip-pop-row",disabled:h.disabled,onClick:o(()=>{u(),s(h.id)},"onClick"),role:h.checked===void 0?"menuitem":"menuitemradio",type:"button",children:[h.swatch?a("\
i",{className:"cs-ip-swatch",style:{background:h.swatch}}):h.icon?a(L,{name:h.icon,size:13}):null,a("span",{children:h.label}),h.checked?a(L,{name:"check",size:12}):null]},h.id))}):null]})}o(rp,"BarMe\
nu");var Er=Object.freeze(["fit",2,3,4]),ml=o(e=>e==="fit"?"Fit":`${e}×`,"scaleLabel"),Fk=o(e=>({width:qr*e,height:Po*e}),"screenAt"),Lk=o(e=>{let t=qr*e/pf;return{width:t,height:t/df}},"deviceAt");function zk(e,t){
let n=1;for(;n<12;){let r=e(n+1);if(r.width>t.width||r.height>t.height)break;n+=1}return n}o(zk,"largestStep");function tb(e,t,n){let r=e==="device"?Lk:Fk,s=zk(r,n),i=t==="fit"||e==="device"?s:Math.min(
Number(t)||s,s);return{...r(i),step:i,fits:Er.filter(l=>l==="fit"||l<=s)}}o(tb,"playerSize");function Sn({icon:e,label:t,text:n=null,onClick:r,pressed:s,disabled:i=!1,primary:l=!1,local:c=!1}){return f("button",{"aria-label":t,"aria-pressed":s,"data-player-local":c||void 0,className:`cs-ip-bt\
n${l?" primary":""}`,disabled:i,onClick:r,title:t,type:"button",children:[a(L,{name:e,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]})}o(Sn,"BarButton");function nb({title:e,build:t,prefs:n,
setPrefs:r,skins:s,finish:i,fits:l,frame:c,ready:d,onAsk:p,onAnnotate:u,onShot:h,onMore:m,onFull:g,onClose:b}){let y=s.find(x=>x.id===i);return f("div",{className:"cs-ip-bar",children:[a("span",{className:d&&
!c.paused?"cs-b-live on":"cs-b-live"}),a("b",{className:"cs-ip-title",children:e}),t?a("span",{className:"cs-b-bn",children:`Build #${t}`}):null,a("span",{className:"cs-grow"}),n.view==="device"&&y?a(
rp,{icon:"symbol-color",items:s.map(x=>({id:x.id,label:x.name,swatch:x.swatch,checked:x.id===y.id})),label:"Chromatic finish",onPick:o(x=>r({finish:x}),"onPick"),text:y.name}):null,a(Sn,{icon:"device-\
mobile",label:"Show the Chromatic around the game",onClick:o(()=>r({view:n.view==="device"?"screen":"device"}),"onClick"),pressed:n.view==="device"}),a("span",{className:"cs-ip-sep"}),a(Sn,{disabled:!d,
icon:"inspect",label:`Annotate: point at things in the game for ${pe}`,onClick:u}),a(Sn,{disabled:!d,icon:c.muted?"mute":"unmute",label:c.muted?"Turn the sound on":"Mute",local:!0,onClick:o(()=>c.press(
"sound"),"onClick")}),a(Sn,{disabled:!d,icon:c.paused?"play":"debug-pause",label:c.paused?"Resume":"Pause",local:!0,onClick:o(()=>c.press("play"),"onClick")}),a(Sn,{disabled:!d,icon:"device-camera",label:"\
Screenshot into the game's captures",onClick:h}),a(rp,{disabled:!d,icon:"ellipsis",items:[...n.view==="device"?[]:Er.map(x=>({id:x,checked:n.scale===x,disabled:!l.includes(x),label:ml(x)})),{id:"ask",
icon:"comment-discussion",label:`Ask ${pe}`},{id:"restart",icon:"debug-restart",label:"Restart the game"},{id:"record",icon:c.recording?"debug-stop":"record",label:c.recording?"Stop recording":"Record\
 a video"}],label:"More",onPick:o(x=>{Er.includes(x)?r({scale:x}):x==="ask"?p():m(x)},"onPick")}),a(Sn,{disabled:!d,icon:"screen-full",label:"Full screen",local:!0,onClick:g}),a(Sn,{icon:"close",label:"\
Close the game",local:!0,onClick:b})]})}o(nb,"ControlBar");function rb({title:e,count:t,busy:n,onCancel:r,onDone:s}){return f("div",{className:"cs-ip-bar annotating",children:[a("span",{className:"cs-ip-ann-ic",children:a(L,{name:"inspect",size:14})}),a("b",{
className:"cs-ip-title",children:`Annotating ${e}`}),a("span",{className:t?"cs-ip-hint marked":"cs-faint cs-ip-hint",children:t?`${t} marked`:"click a sprite or tile · Esc to finish"}),a("span",{className:"\
cs-grow"}),a(Sn,{icon:"close",label:"Cancel and let the game run",local:!0,onClick:r,text:"Cancel"}),a(Sn,{disabled:!t||n,icon:"arrow-right",label:"Add the marks to your message",onClick:s,primary:!0,
text:"Add to message"})]})}o(rb,"AnnotateBar");function jk({mark:e,onColor:t}){let n=G(null),r=o((i,l)=>{let c=n.current===null;n.current={index:i,value:l},c&&requestAnimationFrame(()=>{let{index:d,value:p}=n.
current;n.current=null,t(e.id,d,p)})},"preview"),s=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return f("div",{className:"cs-ip-colors",children:[...(e.colors??[]).map((i,l)=>f("label",{className:i!==
e.original?.[l]?"cs-ip-swatch-in changed":"cs-ip-swatch-in",title:`Colour ${l+1}: ${i}`,children:[a("i",{style:{background:i}}),a("input",{"aria-label":`Colour ${l+1}`,onChange:o(c=>r(l,c.target.value),
"onChange"),type:"color",value:i})]},l)),s?a("button",{className:"cs-b-link",onClick:o(()=>e.colors.forEach((i,l)=>i!==e.original[l]&&t(e.id,l,null)),"onClick"),type:"button",children:"Reset"}):null]})}
o(jk,"Colors");function Uk({mark:e,note:t,onNote:n,onColor:r,onRemove:s,onCancel:i}){return f("li",{className:"cs-ip-mark",children:[f("div",{className:"cs-ip-mark-head",children:[a("span",{className:"\
cs-ip-n",children:e.n}),e.image?a("img",{alt:"",className:"cs-ip-crop",src:e.image}):null,f("div",{className:"cs-ip-mark-name",children:[a("b",{children:dl(e.name,e.role)}),a("span",{className:"cs-fai\
nt",children:Xg(e.metadata)})]}),a("button",{"aria-label":`Remove mark ${e.n}`,className:"cs-b-x",onClick:o(()=>s(e.id),"onClick"),type:"button",children:a(L,{name:"close",size:12})})]}),e.colors?.length?
a(jk,{mark:e,onColor:r}):null,a("textarea",{"aria-label":`What should change about mark ${e.n}`,className:"cs-ip-mark-note",onChange:o(l=>n(e.id,l.target.value),"onChange"),onKeyDown:o(l=>{l.stopPropagation(),
l.key==="Escape"&&!l.nativeEvent.isComposing&&i()},"onKeyDown"),placeholder:"What should change here?",rows:2,value:t??""})]})}o(Uk,"MarkCard");function ob({layout:e,annotate:t}){return f("aside",{"ar\
ia-label":"Marked in the game",className:e==="side"?"cs-ip-panel":"cs-ip-panel tabs",children:[a("div",{className:"cs-ip-sh",children:a("span",{children:t.marks.length?`Marked ${t.marks.length}`:"Anno\
tate"})}),t.marks.length?a("ol",{className:"cs-ip-marks",children:t.marks.map(n=>a(Uk,{mark:n,note:t.notes[n.id],onColor:t.setColor,onNote:t.setNote,onRemove:t.remove,onCancel:t.cancel},n.id))}):a("p",
{className:"cs-ip-note",children:`The game is frozen. Click a sprite or a tile to mark it; each one gets a number and a note for ${pe}. Change its colours here to try them on the frozen frame.`})]})}o(
ob,"AnnotatePanel");var Wk=12,sb=o(e=>String(e).trim().toLowerCase(),"keyOf"),$k={passed:"todo",failed:"failed","not run":"untested",blocked:"untested","needs review":"review"},ib={failed:0,untested:1,review:1,todo:2};function qk(e){
let t=o((s,i)=>(s??[]).map(l=>({key:sb(l),text:l,state:i})),"lines"),n=(e?.checks??[]).map(s=>({key:`#${sb(s.id)}`,text:$s(s),state:$k[s.result]??"untested"})),r=new Set;return[...t(e?.untested,"untes\
ted"),...t(e?.tested,"todo"),...n].filter(s=>s.key&&!r.has(s.key)&&r.add(s.key)).sort((s,i)=>ib[s.state]-ib[i.state])}o(qk,"reportChecks");var op=o(()=>({ticks:{},reported:{}}),"emptyBuild");function ab(e,t,n={}){
let r=n[t]??op(),s=[],i=new Set;for(let[l,c]of Object.entries(n))if(!(Number(l)>=t))for(let[d,p]of Object.entries(c.reported??{}))!Object.entries(n).some(([h,m])=>Number(h)>=Number(l)&&Number(h)<t&&m.
ticks?.[d])&&!i.has(d)&&(i.add(d),s.push({key:d,text:p,state:r.ticks[d]?"done":r.reported[d]?"reported":"fixed",from:Number(l)}));for(let l of qk(e)){if(i.has(l.key))continue;i.add(l.key);let c=r.ticks[l.
key]?"done":r.reported[l.key]?"reported":l.state;s.push({key:l.key,text:l.text,state:c})}return s}o(ab,"checklist");function lb(e,t,n,r){let s=e[t]??op(),i={...s.ticks};return r?i[n]=!0:delete i[n],db(
{...e,[t]:{...s,ticks:i}})}o(lb,"withTick");function cb(e,t,n,r){let s=e[t]??op(),i={...s.ticks};return delete i[n],db({...e,[t]:{ticks:i,reported:{...s.reported,[n]:r}}})}o(cb,"withReport");function db(e){
let t=Object.keys(e).map(Number).sort((n,r)=>r-n);return Object.fromEntries(t.slice(0,Wk).map(n=>[n,e[n]]))}o(db,"trim");function pb(e,t){let n=t?.questions?.find(r=>{let s=r.check.toLowerCase();return e.key===s||e.key==="#"+s});return{text:n?.question??e.text,replies:n?[n.works,...n.issues]:["Works","Something’s wrong"]}}
o(pb,"promptFor");function ub(e,t,n){let r=[e.displayTitle||e.title,t&&"Build #"+t].filter(Boolean).join(" · "),s=n.map(({question:i,text:l,pin:c},d)=>{let p=c?" (pin at x="+c.x+", y="+c.y+" on the 1\
60×144 screen)":"";return d+1+". "+i+p+`
`+l.trim()});return["Playtest feedback · "+r,...s].join(`

`)}o(ub,"messageFor");var mb="playtest",Hk=40,fb=o(e=>{let t=e.storage.get(mb,null);return t&&typeof t=="object"?t:{}},"readAll"),Hn=new Map,sp=o((e,t,n,r,s)=>JSON.stringify([e,t,n,r,s]),"playtestKey");function hb(e,t,n){for(let[
r,s]of[...Hn]){let[i,l,c,d,p]=JSON.parse(r);i!==e||l!==t||c!==null||(Hn.delete(r),Hn.set(sp(e,t,n,d,p),s))}}o(hb,"bindPlaytest");function Yk(e){let t=Hn.get(e)??fe({entries:[],sending:!1});return Hn.delete(
e),Hn.set(e,t),Hn.size>6&&Hn.delete(Hn.keys().next().value),t}o(Yk,"sessionFor");function Qk(e,t,n,r){let s=fb(e),i=s[t]??{};for(let{item:c,outcome:d}of r)!c||!d||(i=d==="works"?lb(i,n,c.key,!0):cb(i,
n,c.key,c.text));let l=Object.entries(s).filter(([c])=>c!==t);e.storage.set(mb,Object.fromEntries([...l.slice(-(Hk-1)),[t,i]]))}o(Qk,"remember");function gb({ctx:e,game:t,build:n,report:r,sessionKey:s,
onSend:i,canUseBackend:l,frameRef:c}){let[d]=B(()=>Yk(s)),{entries:p,sending:u}=ee(d),h=G(!1);D(()=>(h.current=!0,()=>{h.current=!1}),[]);let m=p.map(([,w])=>w).filter(w=>w.text.trim()),g=fb(e)[t.id],
b=ae(()=>ab(r,n,n?g:{}),[r,n,g]),y=b.filter(w=>["fixed","failed","untested","review"].includes(w.state)),x=o((w,k)=>{let A=d.get();if(A.sending)return;let v=new Map(A.entries);k?v.set(w,k):v.delete(w),
d.set({entries:[...v],sending:!1})},"update"),K=o(async()=>{if(!l()||d.get().sending||!m.length)return!1;let w=c.current,k=o(()=>h.current&&w&&c.current===w&&l(),"current"),A=[];d.set({entries:p,sending:!0});
try{for(let[T,C]of m.entries()){if(!C.image)continue;if(!k())return!1;let{path:E,failure:S}=await Sr(t,C.image);if(!E)return I.notify({kind:"warning",message:"Could not attach frame: "+S}),!1;let _="F\
rame "+(T+1);A.push({path:E,name:_,image:C.image,detail:_+" for item "+(T+1)+": "+E})}if(!k())return!1;let v=ub(t,n,m);return await i(v,v,A,{mustLand:!0,retryInPlayer:!0,onBound:kh})?(d.set({entries:[],
sending:!1}),n&&Qk(e,t.id,n,m),!0):!1}finally{d.get().sending&&d.set({entries:p,sending:!1})}},"send");return{answers:m,items:b,pending:y,update:x,drafts:new Map(p),sending:u,send:K}}o(gb,"usePlaytest");var li=o((e,t)=>({x:Math.max(0,Math.min(qr-1,Math.floor(e))),y:Math.max(0,Math.min(Po-1,Math.floor(t)))}),"position");function ip({point:e}){return e?a("span",{className:"cs-pt-pin",style:{left:(e.x+.5)/
qr*100+"%",top:(e.y+.5)/Po*100+"%"},children:a("span",{className:"cs-ip-n",children:"1"})}):null}o(ip,"Pin");function bb({capture:e,cancel:t}){let[n,r]=B(e.pin),s=G(null);return D(()=>{s.current?.focus()},
[]),f("div",{className:"cs-pt-editor",onKeyDown:o(c=>{if(c.key==="Escape"&&t(),!c.key.startsWith("Arrow"))return;c.preventDefault();let{x:d,y:p}=n??li(80,72);r(li(d+(c.key==="ArrowRight")-(c.key==="Ar\
rowLeft"),p+(c.key==="ArrowDown")-(c.key==="ArrowUp")))},"move"),children:[f("button",{ref:s,type:"button","aria-label":"Place pin",className:"cs-pt-image",onClick:o(c=>{let d=c.currentTarget.getBoundingClientRect();
r(c.detail===0?n??li(80,72):li(qr*(c.clientX-d.left)/d.width,Po*(c.clientY-d.top)/d.height))},"place"),children:[a("img",{alt:"",src:e.image}),a(ip,{point:n})]}),f("div",{className:"cs-pt-row",children:[
f("button",{type:"button",className:"cs-ip-btn",onClick:()=>r(n?null:li(80,72)),children:[a(L,{name:"location",size:14}),n?"Remove pin":"Pinpoint"]}),a("span",{className:"cs-grow"}),a("button",{type:"\
button",className:"cs-ip-btn",onClick:t,children:"Cancel"}),a("button",{type:"button",className:"cs-b-pm-btn go",onClick:()=>{e.apply(n),t()},children:"Use frame"})]})]})}o(bb,"PinEditor");var En={key:null,text:"Report issue"},xb={text:"",image:"",pin:null},Vk=o(e=>e.state!=="done"&&e.state!=="reported","available");function yb({answer:e}){return e.image?f("span",{className:"cs-pt-thumb",
children:[a("img",{alt:"Game frame",src:e.image}),a(ip,{point:e.pin})]}):null}o(yb,"Thumbnail");function Jk({answers:e,edit:t,remove:n,send:r,back:s,enabled:i}){return f(qi,{children:[a("div",{className:"\
cs-pt-list",children:e.map(l=>f("div",{className:"cs-pt-row cs-pt-answer",children:[a(yb,{answer:l}),f("div",{className:"cs-grow",children:[a("b",{children:l.question}),a("div",{children:l.text})]}),a(
"button",{type:"button",className:"cs-ip-btn","aria-label":"Edit "+l.question,onClick:()=>t(l.item??En),children:a(L,{name:"edit",size:14})}),a("button",{type:"button",className:"cs-ip-btn","aria-labe\
l":"Remove "+l.question,onClick:()=>n(l),children:a(L,{name:"trash",size:14})})]},l.item?.key??""))}),f("div",{className:"cs-pt-row",children:[f("button",{type:"button",className:"cs-ip-btn",onClick:s,
children:[a(L,{name:"arrow-left",size:14}),"Keep testing"]}),a("span",{className:"cs-grow"}),f("button",{type:"button",className:"cs-b-pm-btn go",disabled:!i,onClick:r,children:[a(L,{name:"send",size:14}),
"Send feedback"]})]})]})}o(Jk,"Review");function Xk({items:e,choose:t}){return a("div",{className:"cs-pt-list",children:["Try next","Tested by HermRetro","Sent"].map((n,r)=>{let s=e.filter(i=>(Vk(i)?i.
state==="todo"?1:0:2)===r);return s.length?f("div",{children:[a("span",{className:"cs-b-pm-eyebrow",children:n}),s.map(i=>f("button",{type:"button",className:"cs-pt-check",onClick:()=>t(i),children:[i.
text,a(L,{name:"chevron-right",size:14})]},i.key))]},n):null})})}o(Xk,"CheckList");function wb(e){let{bridge:t,ready:n,build:r,report:s,note:i,onPin:l,open:c,setOpen:d,frameRef:p,enabled:u}=e,{answers:h,
drafts:m,items:g,pending:b,update:y,send:x,sending:K}=gb(e),[w,k]=B("question"),[A,v]=B(null),[N,T]=B(!1),C=G(null),[E,S]=B(!1),_=G(null),R=G(null),P=b.filter(ge=>!m.get(ge.key)?.text.trim()),M=A??P[0]??
b[0]??En,O=M===En,F=m.get(M.key)??xb,U=O?{text:En.text,replies:[]}:pb(M,s),j=w==="review"&&h.length>0,H=w==="list"||!j&&!A&&!b.length&&g.length>0,q=b.findIndex(ge=>ge.key===M.key),re=!N&&!O&&b.slice(q+
1).find(ge=>!m.get(ge.key)?.text.trim()),J=h.length,V=K||E,oe=c&&O&&!H&&!j;ue(()=>{oe&&(C.current=m.get(null))},[oe]);let ie=o((ge,Te=!1)=>{v(ge),T(Te),k("question"),d(!0)},"select"),te=o(()=>{k("revi\
ew"),d(!0)},"showReview"),Ce=o(ge=>{v(M);let Te={item:O?null:M,question:U.text,...F,...ge},Ve=Te.choice==="Other"?"":Te.choice;Te.text=[Ve,Te.note?.trim()].filter(Boolean).join(" · "),y(M.key,Te)},"c\
hange"),Q=o(()=>{re?ie(re):J?te():(v(null),d(!1))},"next"),$=o(async(ge,Te=M)=>{let Ve=p.current,We=m.get(Te.key);S(!0);try{let qe=ge&&We?.image||await t.snap();if(!Ve||p.current!==Ve)return;if(!qe){I.
notify({kind:"warning",message:"The game frame could not be captured."});return}let ct=o(ne=>y(Te.key,{...xb,item:Te===En?null:Te,question:Te===En?En.text:U.text,...We,image:qe,pin:ne}),"apply");v(Te),
ge?l({image:qe,pin:We?.pin,apply:ct}):ct(null)}finally{S(!1)}},"capture"),Z=o(()=>{ie(En),n&&!m.get(null)?.image&&$(!1,En)},"reportIssue"),le=o(()=>{y(null,C.current),v(null),N?te():d(!1)},"cancelIssu\
e"),ve=o(async()=>{await x()&&(v(null),k("question"),d(!1))},"submit");D(()=>{if(!c||!R.current)return;let ge=R.current;return yt(()=>ge.scrollIntoView?.({block:"nearest"}),ge)},[c]);let xe=O||F.choice===
"Other"||F.addNote||F.image||N;D(()=>{c&&xe&&!V&&!j&&!H&&_.current?.focus()},[c,xe,V,j,H,M.key]);let Le=J?f("button",{type:"button",className:"cs-b-link",onClick:te,children:[a(L,{name:"note",size:14}),
" Review (",J,")"]}):null;if(!c)return f("div",{className:"cs-pt-footer",children:[f("button",{type:"button",className:"cs-b-pm-btn","aria-label":"Playtest",onClick:()=>ie(null),children:[a(L,{name:"c\
hecklist",size:14}),"Playtest",P.length?a("span",{className:"cs-pt-badge",children:P.length}):null]}),i?a("span",{className:"cs-pt-note",title:i,children:i}):null,a("span",{className:"cs-grow"}),Le,f(
"button",{type:"button",className:"cs-ip-btn",disabled:V,onClick:Z,children:[a(L,{name:"flag",size:14}),"Report issue"]})]});let ye=o(()=>{P.length?ie(P[0]):g.length?k("list"):d(!1)},"back"),Me=o(ge=>{
y(ge.item?.key??null,null),J===1&&ie(ge.item??En)},"remove");return f("fieldset",{ref:R,className:"cs-pt-panel",disabled:V,"aria-label":"Playtest",children:[f("div",{className:"cs-b-pm-review",children:[
a("b",{children:j?"Review feedback":H?"All checks":O?"Report issue":"Playtest"}),j&&r?f("span",{className:"cs-b-bn",children:["Build #",r]}):null,!H&&!j&&q>=0?f("span",{className:"cs-pt-progress",children:[
q+1," of ",b.length]}):null,a("span",{className:"cs-grow"}),!j&&!H&&g.length?f("button",{type:"button",className:"cs-b-link",onClick:()=>k("list"),children:["All checks (",g.length,")"]}):null,j?null:
Le,a("button",{type:"button",className:"cs-ip-btn","aria-label":"Back to free play",onClick:()=>d(!1),children:a(L,{name:"chevron-down",size:14})})]}),j?a(Jk,{answers:h,edit:ge=>ie(ge,!0),remove:Me,send:ve,
enabled:u,back:ye}):H?a(Xk,{items:g,choose:ge=>ie(ge)}):f(qi,{children:[O?null:f(qi,{children:[a("div",{className:"cs-pt-question",children:U.text}),a("div",{className:"cs-pt-row",children:[...U.replies,
"Other"].map((ge,Te)=>a("button",{type:"button",className:"cs-b-sugg-chip","aria-pressed":F.choice===ge,onClick:()=>Ce({choice:ge,outcome:ge==="Other"?null:Te===0?"works":"issue"}),children:ge},ge))})]}),
xe?f("div",{className:"cs-pt-entry",children:[a(yb,{answer:F}),a("textarea",{ref:_,"aria-label":"Playtest feedback",maxLength:1e3,placeholder:"What happened?",rows:2,value:F.note??"",onChange:ge=>Ce({
note:ge.target.value,addNote:!0})}),F.image?a("button",{type:"button",className:"cs-ip-btn","aria-label":"Remove frame",onClick:()=>Ce({image:"",pin:null}),children:a(L,{name:"close",size:14})}):null]}):
null,f("div",{className:"cs-pt-row",children:[f("button",{type:"button",className:"cs-ip-btn",disabled:!n,onClick:()=>{$(!0)},children:[a(L,{name:"location",size:14}),F.pin?"Edit pin":"Pinpoint"]}),F.
image?null:a("button",{type:"button",className:"cs-ip-btn",disabled:!n,"aria-label":"Attach frame",onClick:()=>{$(!1)},children:a(L,{name:"device-camera",size:14})}),!xe&&F.choice?f("button",{type:"bu\
tton",className:"cs-ip-btn",onClick:()=>Ce({addNote:!0}),children:[a(L,{name:"note",size:14}),"Add note"]}):null,a("span",{className:"cs-grow"}),O?a("button",{type:"button",className:"cs-ip-btn",onClick:le,
children:"Cancel"}):F.text?a("button",{type:"button",className:"cs-ip-btn",onClick:()=>y(M.key,null),children:"Clear"}):a("button",{type:"button",className:"cs-ip-btn",onClick:Q,children:"Skip"}),F.text.
trim()?f("button",{type:"button",className:"cs-b-pm-btn go",onClick:Q,children:[re?"Save & next":"Review",a(L,{name:"arrow-right",size:14})]}):null]})]})]})}o(wb,"PlaytestPanel");var Zk=["Left","Up","Down","Right"],eS=["A","B","Start","Select"];function tS(e,t){let n=new Map(Object.entries(e??{}).filter(([,l])=>typeof l=="string"&&l.trim()).map(([l,c])=>[l.toLowerCase().trim(),
c.trim().charAt(0).toUpperCase()+c.trim().slice(1)])),r=o(l=>n.get(l.toLowerCase()),"action"),s=new Map;for(let l of Zk){if(!t[l].length)continue;let c=r(l)||r("D-pad");s.has(c)||s.set(c,[]),s.get(c).
push(l)}return[...[...s].flatMap(([l,c])=>c.every(p=>t[p].join()===Ds[p].join())?{label:l,button:c.length===4?"D-pad":c.join(" / "),keys:[0,1].map(p=>c.map(u=>t[u][p])),pad:c.length===4}:c.map(p=>({label:l,
button:p,keys:[t[p]]}))),...eS.filter(l=>t[l].length).map(l=>({button:l.length===1?l+" button":l,label:r(l),keys:[t[l]]}))]}o(tS,"rows");function vb({controls:e,bindings:t=Ds,frameRef:n,active:r}){let[
s,i]=B([]);return D(()=>{if(!r){i([]);return}let l=o(c=>{if(!n.current||c.source!==n.current.contentWindow)return;let d=c.data;d?.cs===St.KEYS&&Array.isArray(d.keys)&&i(d.keys.slice(0,12)),d?.cs===St.
LISTENING&&i([])},"listen");return window.addEventListener("message",l),()=>window.removeEventListener("message",l)},[r,n]),a("aside",{className:"cs-pc","aria-label":"PC controls",children:f("div",{className:"\
cs-pc-inner",children:[f("div",{className:"cs-pc-heading",children:[a(L,{name:"record-keys",size:16}),"PC controls"]}),tS(e,t).map(({label:l,button:c,keys:d,pad:p})=>f("div",{className:"cs-pc-row",children:[
f("div",{className:"cs-pc-name",children:[l||c,l&&l!==c?a("span",{children:c}):null]}),a("div",{className:"cs-pc-caps",children:d.map(u=>a("div",{className:p?"cs-pc-pad":"",children:u.map(h=>a("kbd",{
className:r&&s.includes(h)?"held":"",children:h},h))},u[0]))})]},c))]})})}o(vb,"PcControls");var Sb="inlinePlayer",Ab={view:"screen",scale:"fit",finish:"",panel:!1},ap=fe(null);function Eb(e){let t={...Ab,...e&&typeof e=="object"?e:{}};return{view:t.view==="device"?"device":"screen",scale:Er.
includes(t.scale)?t.scale:"fit",finish:/^[a-z0-9-]{1,40}$/.test(String(t.finish))?t.finish:Ab.finish,panel:t.panel===!0}}o(Eb,"clean");var kb=o(e=>ap.get()??Eb(e.storage.get(Sb,null)),"current");function fl(e){
let t=ee(ap)??kb(e),n=Se(r=>{let s=Eb({...kb(e),...r});e.storage.set(Sb,s),ap.set(s)},[]);return[t,n]}o(fl,"usePlayerPrefs");async function nS({game:e,stored:t,image:n,text:r,canUseBackend:s}){if(!t||!s())return;let{path:i,failure:l}=await Sr(e,n);s()&&(i?ja(t,[{key:i,path:i,name:"this frame"}],r):(Wo(t,r),I.notify({kind:"w\
arning",message:`The screenshot was not saved: ${l}`})))}o(nS,"attachFrame");async function Kb({bridge:e,game:t,stored:n,canUseBackend:r}){r()&&await nS({game:t,stored:n,canUseBackend:r,image:await e.
snap(),text:`About what ${t.title} shows here: `})}o(Kb,"askAboutMoment");var rS=300,oS=220,Nb=176,Cb=16,sS=760,iS=.74;function aS(e){let[t,n]=B({width:0,height:typeof window>"u"?800:window.innerHeight});return ue(()=>{let r=e.current;if(!r)return;let s=o(()=>n({width:r.clientWidth,
height:window.innerHeight}),"measure"),i=yt(s,r);return window.addEventListener("resize",s),s(),()=>{i?.(),window.removeEventListener("resize",s)}},[]),t}o(aS,"useRoom");function lS(e){let[t,n]=B(!1);
return D(()=>{let r=o(()=>n(!!e.current&&document.fullscreenElement===e.current),"change");return document.addEventListener("fullscreenchange",r),()=>document.removeEventListener("fullscreenchange",r)},
[]),t}o(lS,"useFullScreen");function as({ctx:e,game:t,stored:n,note:r,report:s,build:i,onSend:l,onClose:c,onFrame:d}){let p=`build:${t.id}`,u=ee(Ft),h=u===p,m=ze(ia);D(()=>{(u===null||u==="page")&&Lt(
p)},[u,p]),D(()=>()=>fn(p),[p]);let[g,b]=B(0),[y,x]=fl(e),K=m(),w=ze(ai)&&K,{key:k,canUseBackend:A}=ze(kr),{player:v,opened:N}=is({scope:"build",id:t.id,reload:g,game:t,queryFn:aa(t.id,m),enabled:h,canRequest:K,
followBuild:!0,target:k}),T=G(null),C=G(null),E=Se(Ie=>{C.current=Ie,d(Ie)},[d]),S=G(null),_=`${N}:${v.data?.buildId??v.data?.romSha256}`,R=h&&v.data?.url?`${_}:${v.data.url}`:null,P=G([]);D(()=>{let Ie=P.
current.filter(we=>we.frame===C.current);if(P.current=w?[]:Ie,w)for(let we of Ie)we.submit()},[R,w]);let[M,O]=B(null),F=M&&M.frame===R&&h?M:null,U=ir({ctx:e,frameKey:R,frameRef:C,scopeRef:T,visible:h&&
!F}),j=Jg(U),{aside:H}=ze(xr),[q,re]=B(()=>!H&&y.panel),[J,V]=B(!1),oe=aS(T),ie=lS(S),te=!!H&&!j.active&&!q,Ce=oe.width<(j.active?sS:Nb+320+2*Cb),Q=sp(k,t.id,n,i?.n,v.data?.buildId??v.data?.romSha256),
$=G(y.panel);D(()=>{$.current!==y.panel&&($.current=y.panel,re(y.panel))},[y.panel]),D(()=>O(null),[R,Q]),D(()=>{if(!j.active)return;let Ie=o(we=>{we.key==="Escape"&&!we.target?.closest?.("textarea, i\
nput")&&j.cancel()},"escape");return window.addEventListener("keydown",Ie),()=>window.removeEventListener("keydown",Ie)},[j.active]);let Z=v.data?.skins??[],le=G(null),ve=o(Ie=>Z.some(we=>we.id===Ie),
"has"),xe=le.current?.frame===R?le.current.id:null,Le=ve(y.finish)?y.finish:xe??v.data?.skin??"";ve(Le)&&(le.current={frame:R,id:Le});let ye=ae(()=>`view=${y.view}&color=${Le}`,[R]),Me=!!v.data?.url&&
U.frame.ready,ge=o(()=>{U.send(rt.VIEW,{view:y.view}),U.send(rt.FINISH,{id:Le})},"sync");D(()=>{Me&&ge()},[Me,y.view,Le]);let Te=q&&!F&&!j.active,Ve=Ce?0:te?oS:j.active?rS:Nb,We=ie?{width:screen.width,
height:screen.height}:{width:Math.max(160,oe.width-Ve-2*Cb),height:Math.max(144,Math.round(oe.height*(Te?.38:iS)))},qe=tb(y.view,y.scale,We);D(()=>{te&&T.current?.scrollIntoView?.({block:"end"})},[te,
qe.height]);let ct={onAsk:o(()=>{Kb({bridge:U,game:t,stored:n,canUseBackend:A})},"onAsk"),onAnnotate:j.start,onShot:o(()=>U.press("screenshot"),"onShot")},ne=o(async()=>{let Ie=C.current;if(Ie){V(!0);
try{await Zg({bridge:U,build:i?.n??null,game:t,notes:j.notes,stored:n,canUseBackend:A,sameFrame:o(()=>C.current===Ie,"sameFrame"),defer:o(we=>P.current.push({frame:Ie,submit:we}),"defer")})}finally{V(
!1)}}},"done"),be=a(vb,{controls:t.card?.controls,bindings:U.frame.buttons,frameRef:C,active:Me&&!F&&!U.frame.paused},_),Pe=j.active?a(ob,{annotate:j,layout:Ce?"tabs":"side"}):te?f("div",{className:"c\
s-ip-aside",children:[be,H]}):be,se=v.data?.url&&a(wb,{bridge:U,build:i?.n,canUseBackend:A,ctx:e,enabled:w&&Me,frameRef:C,game:t,note:r,onSend:l,open:q,ready:Me,report:s,sessionKey:Q,setOpen:re,onPin:o(
Ie=>O({...Ie,frame:R}),"onPin")},Q),ce=j.active?a(rb,{busy:J,count:j.marks.length,onCancel:j.cancel,onDone:o(()=>{ne()},"onDone"),title:t.title}):a(nb,{...ct,fits:qe.fits,finish:Le,frame:U.frame,build:i?.
n,onClose:c,onFull:o(()=>{S.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onMore:o(Ie=>Ie==="restart"?U.press("restart"):U.press("record-video"),"onMore"),prefs:y,ready:Me,setPrefs:x,skins:Z,
title:t.title}),nt=h?f("div",{className:F?"cs-ip-stage marking":"cs-ip-stage",children:[a(vr,{game:t,onRefresh:o(()=>b(Ie=>Ie+1),"onRefresh"),player:v,refreshing:v.isFetching}),a("div",{className:"cs-\
ip-screen","data-view":y.view,inert:F?!0:void 0,ref:S,children:a("div",{className:"cs-ip-fit",style:{width:`${qe.width}px`,height:`${qe.height}px`},children:a(Ar,{ctx:e,frameKey:_,frameRef:E,game:t,player:v,
query:ye,ready:Me,visible:!0})})}),F?a(bb,{capture:F,cancel:o(()=>O(null),"cancel")}):null]}):a(ss,{onBring:o(()=>Lt(p),"onBring"),where:"Playing beside the chat"});return f("div",{"aria-label":`Play ${t.
title}`,className:`cs-ip${Ce?" narrow":""}${Te?" testing":""}`,ref:T,children:[F?null:ce,f("div",{className:"cs-ip-body",children:[nt,Ce?null:Pe]}),Ce?Pe:null,a("div",{hidden:!!(F||j.active||!h),children:se})]})}
o(as,"InlinePlayer");var cS=new Set(["project_create","project_create_blank","project_select"]);function Bb(e,t){if(e?.projectRoot)return e.projectRoot;for(let n of t)for(let r of n.kind==="tools"?n.tools:[])if(cS.has(at(
r.name))&&r.info?.projectRoot)return r.info.projectRoot;return null}o(Bb,"rootOf");var hl=/\s*\((recommended|suggested)\)\s*$/i;function dS({stored:e,item:t}){let n=t.payload??{},r=Array.isArray(n.questions)&&n.questions.length?n.questions:[{qid:"q0",question:n.question??"",choices:n.
choices??[]}],[s,i]=B({}),[l,c]=B({}),[d,p]=B(!1),u=r.every(b=>s[b.qid]),h=o((b,y)=>i(x=>({...x,[b]:y})),"pick"),m=G(null);D(()=>{let b=o(y=>{let x=y.target;if(y.metaKey||y.ctrlKey||y.altKey||x&&/^(INPUT|TEXTAREA|SELECT)$/.
test(x.tagName??"")||x?.isContentEditable)return;let K=Number(y.key),w=r.find(A=>!s[A.qid])??r[r.length-1],k=Array.isArray(w?.choices)?w.choices:[];K>=1&&K<=k.length&&(y.preventDefault(),h(w.qid,k[K-1]))},
"onKey");return window.addEventListener("keydown",b),()=>window.removeEventListener("keydown",b)},[s]);let g=o(async()=>{p(!0);try{await Id(e,t,s)}finally{p(!1)}},"send");return f("div",{className:"cs\
-b-qs",ref:m,children:[...r.map((b,y)=>f("div",{className:"cs-b-q",children:[f("p",{className:"cs-b-qt",children:[r.length>1?a("span",{className:"cs-faint",children:`${y+1} of ${r.length} · `}):null,
b.question]}),a("div",{className:"cs-b-choices",children:(Array.isArray(b.choices)?b.choices:[]).map((x,K)=>{let w=hl.test(x),k=x.replace(hl,"");return f("button",{"aria-pressed":s[b.qid]===x,className:"\
cs-b-choice",onClick:o(()=>h(b.qid,x),"onClick"),type:"button",children:[a("kbd",{children:K+1}),a("span",{className:"cs-grow",children:k}),w?a("span",{className:"cs-b-sugg",children:"Suggested"}):null]},
x)})}),a("input",{"aria-label":"Your own answer",className:"cs-b-own",onChange:o(x=>{let K=x.target.value;c(w=>({...w,[b.qid]:K})),h(b.qid,K.trim()?K:void 0)},"onChange"),placeholder:"Or type your own\
 answer",value:l[b.qid]??""})]},b.qid)),f("div",{className:"cs-row",children:[a(z,{disabled:!u||d,onClick:o(()=>{g()},"onClick"),size:"sm",variant:"outline",children:d?"Sending…":"Send answer"}),a("\
span",{className:"cs-faint cs-grow",children:`${pe} is waiting for you`}),a(z,{onClick:o(()=>xn(e),"onClick"),size:"sm",variant:"ghost",children:"Answer in full chat"})]})]})}o(dS,"BuildQuestions");function Rb({
stored:e,item:t}){let n=t.payload??{},r=t.kind==="approval",s=(Array.isArray(n.choices)&&n.choices.length?n.choices:["once","deny"]).filter(i=>Ys[i]);return f("div",{className:`cs-b-card ${r?"warn":"a\
sk"}`,"data-prompt":"open",children:[f("div",{className:"cs-row",children:[a(L,{name:r?"shield":"comment-discussion",size:14}),a("b",{children:r?`${pe} needs your OK`:`${pe} is asking`})]}),r?a("p",{className:"\
cs-small",children:n.description||n.tool_name||"A protected action"}):null,r&&n.command?a("pre",{className:"cs-b-cmd",children:n.command}):null,r?f("div",{className:"cs-row",children:[...s.map(i=>a(z,
{onClick:o(()=>{Id(e,t,i)},"onClick"),size:"sm",variant:i==="deny"?"ghost":"outline",children:Ys[i]},i)),a("span",{className:"cs-grow"}),a(z,{onClick:o(()=>xn(e),"onClick"),size:"sm",variant:"ghost",children:"\
Answer in full chat"})]}):a(dS,{item:t,stored:e})]})}o(Rb,"BuildPromptCard");function Mb({chat:e,onStop:t}){let n=Vt(!!e?.busy);if(!e?.busy)return null;let r=n-(e.lastEventAt??n),s=[...e.items].reverse().find(h=>h.kind==="tools"&&h.tools.some(m=>m.state==="running")),i=s?[...s.
tools].reverse().find(h=>h.state==="running"):null,l=e.waiting||e.items.some(h=>(h.kind==="clarify"||h.kind==="approval")&&!h.answered),c=i&&/rom_build|web_build|toolchain_prepare|emulator_step|emulator_replay|flash/.
test(i.name),d="",p,u=null;return l?(d="wait",p=`${pe} is waiting for your answer`):(e.unreachable??0)>=3?(d="warn",p="Reconnecting to Hermes…",u="The work carries on; this page catches up when it r\
econnects."):(p=i?`${pe} is ${lt(i)[0].replace(/^./,h=>h.toLowerCase())}`:e.activity==="writing"?`${pe} is writing`:e.activity==="compacting"?`${pe} is tidying up the conversation`:e.activity==="prepa\
ring"?`${pe} is getting the next step ready`:`${pe} is thinking`,r>=(c?6e5:18e4)?(d="stuck",p=`${pe} has been quiet for ${Math.floor(r/6e4)} minutes`,u="It may be stuck. Look in the full chat, or stop\
 it."):r>=45e3?u=c?`Nothing new for ${Math.round(r/1e3)}s. That is normal for this step.`:`Nothing new for ${Math.round(r/1e3)}s. Still working.`:u=r<3e3?"just now":`last update ${Math.round(r/1e3)}s \
ago`),!d&&r<45e3&&e.items.length?null:f("div",{"aria-live":"polite",className:`cs-b-status ${d}`,role:"status",children:[a("span",{className:d==="wait"?"cs-b-pulse wait":d==="stuck"||d==="warn"?"cs-b-\
pulse off":"cs-b-pulse"}),a("b",{children:p}),u?a("span",{className:"cs-faint",children:u}):null,a("span",{className:"cs-grow"}),e.turnStartedAt?a("span",{className:"cs-b-dur",children:Gs(n-e.turnStartedAt)}):
null,d==="stuck"&&e.stored?a(z,{onClick:o(()=>xn(e.stored),"onClick"),size:"sm",variant:"ghost",children:"Open full chat"}):null,d==="stuck"?a(z,{onClick:t,size:"sm",variant:"outline",children:"Stop"}):
null]})}o(Mb,"BuildStatus");var lp=o(e=>Ma(e)&&!e.assetChange,"canSendAssetChange"),cp=o(e=>!!(e?.busy||e?.assetChange),"assetRestoreBlocked");async function Tb(e,t,n,r){if(!lp(Be.get()[e]))return!1;let s={path:r[0].path,text:n};
Re(e,u=>({...u,assetChange:s}));let i=!1,l=!1,c=null,d=o(()=>{let u=Be.get()[e];i||=u.items.at(-1)?.assetChange===s,l||=i&&!u.busy&&!u.opening,!(c===null||c&&!l)&&(p(),c&&Do(s.path),Re(e,h=>({...h,assetChange:null,
...c?{lastAssetChange:s}:{}})))},"finish"),p=Be.listen(d);try{return c=await Jr(e,t,n,r,{assetChange:s,mustLand:!0}),c}finally{c??=!1,d()}}o(Tb,"sendAssetChange");var ci=Symbol("live image");function Pb({path:e,original:t,edit:n,info:r,onRefresh:s,root:i,canRestore:l}){let c=ae(()=>({}),[i,e,t,n]),[d,p]=B({scope:c,picked:null}),[u,h]=B(!1);d.scope!==c&&p({scope:c,
picked:null});let m=Se(C=>{p(E=>E.scope===c?{scope:c,picked:C}:E)},[c]),g=Se(()=>m(ci),[m]),b=(d.scope===c?d.picked:null)??(n?ci:null),{state:y,asset:x}=qt(e,b===ci?null:b?`kept:${b}`:t),K=r?.versions??
[],w=K.find(C=>C.current)?.id??null,k=(b===ci?null:b)??x?.versionId??null,A=K.find(C=>C.id===k)??null,v=A?K.indexOf(A)+1:null,N=b!==ci&&!!(A&&w&&A.id!==w);return{currentId:w,loaded:x,older:N,restore:o(
async()=>{if(!(!A||u||!l())){h(!0);try{let C=await Fe(Qi,{path:e,root:i,version:A.id},2e4);if(!C?.ok)throw new Error(C?.error??"It could not be restored.");Do(e,C.path),g(),I.notify({kind:"success",message:`\
v${v} is back in the game. Build again to play it.`}),s()}catch(C){I.notify({kind:"error",message:C instanceof Error?C.message:String(C)})}finally{h(!1)}}},"restore"),restoring:u,setPicked:m,showLive:g,
shownEntry:A,shownId:k,shownNumber:v,state:y,versions:K}}o(Pb,"useVersionHistory");function di(e){return e?.at?gn(e.at):""}o(di,"versionTime");function pS({path:e,entry:t,number:n,selected:r,onPick:s}){
let{state:i,asset:l}=qt(e,`kept:${t.id}`);return f("button",{"aria-label":`Version ${n}${t.current?", in the game now":""}`,"aria-pressed":r,className:`cs-v-ver${r?" on":""}`,onClick:o(()=>s(t.id),"on\
Click"),title:`v${n} · ${di(t)}${t.current?" · in the game now":""}`,type:"button",children:[i==="ok"?a(yn,{loaded:l}):a("span",{className:"cs-v-ver-ph"}),a("b",{children:`v${n}`}),t.current?a("i",{
"aria-hidden":!0,className:"cs-v-now"}):null]})}o(pS,"VersionThumb");function _b({path:e,version:t,working:n}){let{versions:r,shownId:s,setPicked:i}=t;return r.length?f("div",{className:"cs-v-vers",children:[
a("span",{className:"cs-eyebrow",children:"Versions"}),...r.map((l,c)=>a(pS,{entry:l,number:c+1,onPick:i,path:e,selected:l.id===s},l.id)),n?f("span",{className:"cs-v-ver pending",title:"Being made now",
children:[a("span",{className:"cs-b-spin"}),a("b",{children:`v${r.length+1}`})]}):null]}):null}o(_b,"VersionHistory");function Ib({asset:e,checks:t,copyColour:n,gameColours:r,info:s,kind:i,palette:l,setGameColours:c,version:d,restoreBlocked:p}){let{currentId:u,older:h,restore:m,restoring:g,setPicked:b,shownEntry:y,shownNumber:x,
versions:K}=d,w=e.step||e.at?f("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:e.step==="In the reply"?`Shown by ${pe}`:`Made by ${pe}`}),e.ask?a("span",{className:"\
cs-v-quote",children:`“${e.ask.length>140?`${e.ask.slice(0,140)}…`:e.ask}”`}):null,a("span",{className:"cs-faint",children:[e.at?gn(e.at):"",e.step&&e.step!=="In the reply"?e.step:""].filter(Boolean).
join(" · ")})]}):null;return[h?f("div",{className:"cs-v-note",children:[a("span",{children:`This is v${x} from ${di(y)}. The game uses v${K.findIndex(k=>k.current)+1}.`}),f("div",{className:"cs-row",
style:{gap:6},children:[a(z,{disabled:g||p,onClick:o(()=>{m()},"onClick"),size:"sm",children:g?"Restoring…":`Restore v${x}`}),a(z,{onClick:o(()=>b(u),"onClick"),size:"sm",variant:"ghost",children:"S\
how the current one"})]})]},"older"):null,w?a("div",{children:w},"made"):null,i==="sprite"&&s?.palette?f("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"In-game\
 palette"}),f("div",{className:"cs-row",style:{gap:8},children:[a("div",{className:"cs-v-pal",children:s.palette.colors.map((k,A)=>a("button",{onClick:o(()=>{n(k)},"onClick"),style:{background:k},title:`${k}${A===
2?" (not used by sprites)":""}`,type:"button"},A))}),s.palette.name?a("span",{className:"cs-tag",children:s.palette.name}):null]}),f("label",{className:"cs-v-toggle",children:[a("input",{checked:r,onChange:o(
k=>c(k.target.checked),"onChange"),type:"checkbox"}),"Show it in these colours"]})]},"palette"):null,l.length?f("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:`\
Colours in the file · ${l.length}${l.length>=32?"+":""}`}),a("div",{className:"cs-v-sw",children:l.map(k=>a("button",{onClick:o(()=>{n(k)},"onClick"),style:{background:k},title:`${k} · click to copy`,
type:"button"},k))})]},"colours"):null,t.length?f("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"Checks"}),...t.map((k,A)=>f("span",{className:`cs-v-check${k.ok?
"":" bad"}`,children:[a(L,{name:k.ok?"check":"warning",size:12}),k.text]},A))]},"checks"):null,i==="cover"?f("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"Sho\
wn on"}),a("span",{className:"cs-v-text",children:"Its Games page card and the Build page"})]},"shown"):s?.usedIn?f("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"\
Used in"}),...s.usedIn.length?s.usedIn.map(k=>f("span",{className:"cs-v-text",children:[a("b",{children:k.scene}),` · ${k.count>1?`${k.count}: `:""}${k.as.join(", ")}`]},k.sceneId)):[a("span",{className:"\
cs-faint",children:"Not placed in any scene yet"},"none")]]},"used"):null]}o(Ib,"AssetDetails");function Db({active:e,area:t,asks:n,change:r,disabled:s,image:i,kind:l,loaded:c,name:d,onArea:p,onSend:u,path:h,progress:m,shownView:g,version:b}){let[y,x]=B(""),[K,w]=B(!0),k=G(null),{older:A,shownEntry:v,
shownNumber:N}=b,T=e&&!r;if(D(()=>{T&&k.current?.focus()},[T]),!e)return null;let C=o(async()=>{let E=y.trim();if(!E||!u||s)return;let S=[];t&&i&&S.push(`Only change the area from (${t.x}, ${t.y}) to \
(${t.x+t.w-1}, ${t.y+t.h-1}), in pixels of the ${i.naturalWidth}×${i.naturalHeight} image. Keep everything outside it exactly as it is.`),A&&v&&S.push(`Start from version ${N} (from ${di(v)}), kept a\
t ${v.file}. The file in the game is a newer version.`),K&&(l==="sprite"||l==="background")&&S.push("When it is done, build the game and show it to me with chromatic_present_game.");let _=S.length?`${E}\


${S.map(R=>`- ${R}`).join(`
`)}`:E;await u(_,t?`${E} (the marked area)`:E,[{path:h,name:c?.name??wt(h)}])&&x("")},"send");return r?[f("div",{className:"cs-v-card",children:[a("span",{className:"cs-faint",children:"You asked"}),a(
"span",{className:"cs-v-text",children:r.text})]},"asked"),f("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"Progress"}),...(m.length?m:[]).map(E=>f("span",{className:`\
cs-v-step ${E.state}`,children:[E.state==="running"?a("span",{className:"cs-b-spin"}):a(L,{name:E.state==="failed"?"error":"check",size:12}),lt(E)[E.state==="running"?0:1]]},E.id)),m.length?null:a("sp\
an",{className:"cs-faint",children:"Starting…"})]},"progress"),a("span",{className:"cs-grow"},"grow"),a("span",{className:"cs-faint",children:"You can close this. The new version shows up here and i\
n the chat."},"close")]:[a("textarea",{className:"cs-v-input",disabled:!u,onChange:o(E=>x(E.target.value),"onChange"),onKeyDown:o(E=>{E.key==="Enter"&&!E.shiftKey&&!E.nativeEvent?.isComposing&&(E.preventDefault(),
C())},"onKeyDown"),placeholder:u?`What should ${pe} change in ${d}?`:"Open this game’s conversation to ask for changes.",ref:k,rows:4,value:y},"input"),t?f("div",{className:"cs-row cs-v-sec",style:{
gap:6},children:[a("span",{className:"cs-v-text",children:`Only the marked area · ${t.w}×${t.h}`}),a("span",{className:"cs-grow"}),a(z,{onClick:o(()=>p(null),"onClick"),size:"sm",variant:"ghost",children:"\
Clear"})]},"area"):g==="Image"||g==="Sheet"?a("span",{className:"cs-faint",children:"Drag on the picture to change just one area."},"area"):null,A?a("span",{className:"cs-faint",children:`It starts fr\
om v${N}, the version shown.`},"from"):null,l==="sprite"||l==="background"?f("label",{className:"cs-v-toggle",children:[a("input",{checked:K,onChange:o(E=>w(E.target.checked),"onChange"),type:"checkbo\
x"}),"Build and show the game after"]},"rebuild"):null,f(z,{disabled:!u||s||!y.trim(),onClick:o(()=>{C()},"onClick"),size:"sm",children:[`Send to ${pe}`,a("span",{className:"cs-v-kbd",children:"↵"})]},
"send"),a("span",{className:"cs-grow"},"grow"),n.length?f("div",{className:"cs-col cs-v-sec",children:[a("span",{className:"cs-eyebrow",children:"Asked before"}),...n.slice(-4).map((E,S)=>a("span",{className:"\
cs-faint",title:E,children:`“${E.length>80?`${E.slice(0,80)}…`:E}”`},S))]},"asks"):null]}o(Db,"ChangeForm");function Ob(e,t,n){if(!e)return[];let r=e.naturalWidth,s=e.naturalHeight,i=[];try{let l=document.createElement("canvas");l.width=r,l.height=s;let c=l.getContext("2d");c.drawImage(e,0,0);let{data:d}=c.
getImageData(0,0,r,s),p=o((m,g)=>{let b=(g*r+m)*4;return d[b+3]<128?-1:d[b]<<16|d[b+1]<<8|d[b+2]},"colour"),u=o((m,g,b)=>{let y=0,x=0,K=new Set;for(let w=0;w+g<=s;w+=g)for(let k=0;k+m<=r;k+=m){let A=new Set,
v="";for(let N=w;N<w+g;N+=1)for(let T=k;T<k+m;T+=1){let C=p(T,N);v+=`${C},`,b(C)||A.add(C)}K.add(v),y=Math.max(y,A.size),x+=A.size>(b===h?4:3)?1:0}return{worst:y,over:x,unique:K.size}},"tileColours"),
h=o(()=>!1,"noSkip");if(t==="sprite"){let m=u(8,16,b=>b===-1||b===6684416||b>>16<130&&(b>>8&255)>215&&(b&255)<80);i.push(m.over?{ok:!1,text:`${m.over} ${m.over===1?"tile uses":"tiles use"} more than 3\
 colours (the hardware shows 3 + transparent)`}:{ok:!0,text:`At most ${m.worst} colours per 8×16 tile`});let g=n?.sprite;if(g){let b=g.canvasWidth%8===0&&g.canvasHeight%16===0,y=g.canvasWidth/8*Math.
max(1,g.canvasHeight/16);i.push(b?{ok:!0,text:`${y} hardware ${y===1?"object":"objects"} per frame (8×16 mode)`}:{ok:!1,text:`Frame is ${g.canvasWidth}×${g.canvasHeight}: not a multiple of 8×16`}),
g.numTiles!=null&&i.push({ok:!0,text:`${g.numTiles} tiles in video memory`})}}else if(t==="background"){let m=u(8,8,h);i.push(m.over?{ok:!1,text:`${m.over} ${m.over===1?"tile uses":"tiles use"} more t\
han 4 colours`}:{ok:!0,text:`At most ${m.worst} colours per 8×8 tile`}),i.push(m.unique>192?{ok:!1,text:`${m.unique} unique tiles (keep it at 192 or fewer)`}:{ok:!0,text:`${m.unique} unique tiles of \
192`})}else if(t==="cover"){let m=new Set,g=!1;for(let b=0;b<s;b+=1)for(let y=0;y<r;y+=1){let x=p(y,b);x===-1?g=!0:m.add(x)}i.push(r===160&&s===144?{ok:!0,text:"160×144, the Chromatic screen size"}:{
ok:!1,text:`${r}×${s}: covers are 160×144`}),i.push(m.size<=32?{ok:!0,text:`${m.size} colours (32 at most)`}:{ok:!1,text:`${m.size} colours: covers use 32 at most`}),i.push(g?{ok:!1,text:"Has transp\
arent pixels: covers are opaque"}:{ok:!0,text:"Opaque"})}}catch{return[]}return i}o(Ob,"artChecks");function Gb(e,t,n){let r=ze(zt),[s,i]=B(null);return D(()=>{if(!e){i(null);return}let l=!0;return Fe(Gu,{path:e,root:r},2e4).then(c=>l&&i(c?.ok?{path:e,root:r,answer:c}:null)).catch(()=>l&&i(null)),()=>{
l=!1}},[e,r,t,n]),s&&s.path===e&&s.root===r?s.answer:null}o(Gb,"useAssetInfo");function Fb(e,t){let n=ze(zt),r=hd(),[s,i]=B({}),l=e.join(`
`);return D(()=>{let c=!0;i({});let d=e.map(p=>fd(p,t,n,({asset:u})=>{if(!u)return;let h=document.createElement("img");h.onload=()=>c&&i(m=>({...m,[p]:h})),h.src=u.dataUrl}));return()=>{c=!1;for(let p of d)
p()}},[l,t,n,r]),s}o(Fb,"useImages");function Lb({scene:e,scale:t,highlight:n,refresh:r}){let s=[...new Set([e.background,...(e.actors??[]).map(p=>p.sprite)].filter(Boolean))],i=Fb(s,`scene:${r}`),l=G(null),c=(Number(e.width)||20)*8,d=(Number(
e.height)||18)*8;return ue(()=>{let p=l.current,u=p?.getContext?.("2d");if(!u)return;p.width=c*t,p.height=d*t,u.imageSmoothingEnabled=!1,u.fillStyle="#111",u.fillRect(0,0,p.width,p.height);let h=e.background?
i[e.background]:null;h&&u.drawImage(h,0,0,h.naturalWidth*t,h.naturalHeight*t);for(let m of e.actors??[]){let g=i[m.sprite];if(!g)continue;let b=(Number(m.x)||0)*8-Od(m.canvasWidth),y=((Number(m.y)||0)+
1)*8-m.canvasHeight;Zr(u,fr(g,m.palette?.colors),m.tiles,{flip:m.flip,height:m.canvasHeight,left:b*t,scale:t,top:y*t,width:m.canvasWidth}),n&&m.spriteId===n&&(u.save(),u.strokeStyle="#fbbf24",u.lineWidth=
2,u.setLineDash([5,4]),u.strokeRect(b*t-3,y*t-3,m.canvasWidth*t+6,m.canvasHeight*t+6),u.restore())}},[e,i,t,n,r,c,d]),a("canvas",{className:"cs-v-px",ref:l})}o(Lb,"SceneCanvas");function zb({image:e,game:t}){
let n=t?.card??null,r=n?.title||t?.title||"Your game",s=e?.src??null;return f("div",{className:"cs-v-ingame",children:[f("figure",{children:[f("div",{className:"cs-v-gcard",children:[s?a("img",{alt:"",
src:s}):a("span",{className:"cs-v-ver-ph"}),f("div",{className:"cs-col",style:{gap:3,padding:"9px 11px"},children:[a("b",{children:r}),n?.tagline?a("span",{className:"cs-faint",children:n.tagline}):null,
n?.genres?.length?a("span",{className:"cs-row",style:{gap:5},children:n.genres.map(i=>a("span",{className:"cs-tag",children:i},i))}):null]})]}),a("figcaption",{children:"Games page"})]}),f("figure",{children:[
f("div",{className:"cs-v-device",children:[a("div",{className:"cs-v-device-screen",children:s?a("img",{alt:"",src:s}):null}),a("span",{className:"cs-v-device-name",children:"CHROMATIC"}),f("div",{"ari\
a-hidden":!0,className:"cs-v-device-pad",children:[a("i",{className:"dpad"}),f("span",{children:[a("i",{}),a("i",{})]})]})]}),a("figcaption",{children:"On a Chromatic"})]})]})}o(zb,"CoverInGame");function gl({image:e,sprite:t,tiles:n,flip:r,scale:s,colors:i,under:l=null}){let c=G(null),d=t?.canvasWidth??16,p=t?.canvasHeight??16;return ue(()=>{let u=c.current,h=u?.getContext?.("2d");if(!h||!e)return;
u.width=d*s,u.height=p*s,h.imageSmoothingEnabled=!1,h.clearRect(0,0,u.width,u.height);let m=fr(e,i);l&&(h.globalAlpha=.28,Zr(h,m,l,{flip:r,height:p,left:0,scale:s,top:0,width:d}),h.globalAlpha=1),Zr(h,
m,n,{flip:r,height:p,left:0,scale:s,top:0,width:d})},[e,n,l,r,s,i?.join(","),d,p]),a("canvas",{className:"cs-v-px",ref:c})}o(gl,"SpriteFrameCanvas");var pi=[1,2,3,4,6,8,12,16];function jb(e){let[t,n]=B({width:0,height:0});return ue(()=>{let r=e.current;if(!r)return;let s=o(()=>n({width:r.clientWidth,height:r.clientHeight}),"measure");return s(),yt(
s,r)},[]),t}o(jb,"useBoxSize");function Ub(e,t,n,r=48){if(!e.width||!e.height||!t||!n)return 1;let s=Math.min((e.width-r)/t,(e.height-r)/n);return s>=1?Math.min(16,Math.floor(s)):Math.max(.1,s)}o(Ub,"\
fitScale");function Wb({image:e,scale:t,grid:n,gridSize:r=[8,8],area:s,onArea:i,picking:l}){let c=G(null),d=e?e.naturalWidth:0,p=e?e.naturalHeight:0,u=o(h=>{let m=h.currentTarget.getBoundingClientRect();
return{x:Math.max(0,Math.min(d,Math.round((h.clientX-m.left)/t))),y:Math.max(0,Math.min(p,Math.round((h.clientY-m.top)/t)))}},"point");return f("div",{className:`cs-v-canvas${l?" picking":""}`,onPointerDown:l?
h=>{h.currentTarget.setPointerCapture?.(h.pointerId),c.current=u(h),i({x:c.current.x,y:c.current.y,w:0,h:0})}:void 0,onPointerMove:l?h=>{if(!c.current)return;let m=u(h);i({x:Math.min(m.x,c.current.x),
y:Math.min(m.y,c.current.y),w:Math.abs(m.x-c.current.x),h:Math.abs(m.y-c.current.y)})}:void 0,onPointerUp:l?()=>{c.current=null,i(h=>h&&h.w>=2&&h.h>=2?h:null)}:void 0,style:{height:`${p*t}px`,width:`${d*
t}px`},children:[e?a(yh,{frame:{x:0,y:0,w:d,h:p},image:e,scale:t}):null,n&&t>=2?a("span",{"aria-hidden":!0,className:"cs-v-grid",style:{backgroundSize:`${r[0]*t}px ${r[1]*t}px`}}):null,s?a("span",{"ar\
ia-hidden":!0,className:"cs-v-area",style:{height:`${s.h*t}px`,left:`${s.x*t}px`,top:`${s.y*t}px`,width:`${s.w*t}px`},children:a("em",{children:`${s.w}×${s.h} at ${s.x}, ${s.y}`})}):null]})}o(Wb,"Ima\
geStage");function $b({area:e,children:t,kind:n,picking:r,running:s,shownView:i,stageRef:l,working:c,playback:d,scenePicker:p}){let u=G(null),{animation:h,animations:m,colors:g,frame:b,frames:y,image:x,onion:K,
playing:w,setAnimationIndex:k,setFrame:A,setOnion:v,setPlaying:N,sprite:T}=d,{scene:C,scenes:E,setSceneIndex:S}=p,_=[];return i==="Animation"&&m.length&&_.push(a("div",{className:"cs-v-float tl",children:m.
map((R,P)=>a("button",{"aria-pressed":R===h,className:`cs-v-chip${R===h?" on":""}`,onClick:o(()=>k(P),"onClick"),type:"button",children:R.name},R.slot))},"anims"),f("div",{className:"cs-v-float tr",children:[
a("button",{"aria-label":w?"Pause":"Play",className:"cs-v-chip",onClick:o(()=>N(R=>!R),"onClick"),type:"button",children:a(L,{name:w?"debug-pause":"play",size:12})}),a("span",{className:"cs-v-chip qui\
et",title:"The speed the game plays it at",children:T?.animSpeed!=null&&Number(T.animSpeed)<255?`${Math.round(60/(Number(T.animSpeed)+1)*10)/10} fps`:"Not animated in game"}),a("button",{"aria-pressed":K,
className:`cs-v-chip${K?" on":""}`,onClick:o(()=>v(R=>!R),"onClick"),type:"button",children:"Onion skin"})]},"play"),y.length>1?a("div",{className:"cs-v-float bottom",children:y.map((R,P)=>a("button",
{"aria-label":`Frame ${P+1}`,"aria-pressed":P===b,className:`cs-v-frame${P===b?" on":""}`,onClick:o(()=>{N(!1),A(P)},"onClick"),type:"button",children:a(gl,{colors:g,flip:h.flip,image:x,scale:Math.max(
1,Math.floor(36/Math.max(T.canvasWidth,T.canvasHeight))),sprite:T,tiles:R})},P))},"frames"):null),i==="In game"&&n!=="cover"&&E.length&&_.push(f("div",{className:"cs-v-float tl",children:[...E.map((R,P)=>a(
"button",{"aria-pressed":R===C,className:`cs-v-chip${R===C?" on":""}`,onClick:o(()=>S(P),"onClick"),type:"button",children:R.name},R.id??P))]},"scenes"),a("span",{className:"cs-v-float br cs-v-chip qu\
iet",children:"As the scene starts, from the project files"},"note")),r&&!e&&_.push(a("span",{className:"cs-v-float bottom cs-v-chip quiet",children:"Drag on the picture to mark the area to change"},"\
hint")),c&&_.push(f("div",{className:"cs-v-working",children:[a("span",{className:"cs-b-spin"}),a("span",{children:s?`${pe}: ${lt(s)[0]}`:`${pe} is working on it`})]},"working")),f("div",{className:`c\
s-v-stage${n==="sprite"&&i!=="In game"?" checker":""}`,children:[a("div",{className:`cs-v-scroll${r?"":" pannable"}`,onPointerDown:o(R=>{let P=l.current;r||R.button!==0||!P||P.scrollWidth<=P.clientWidth&&
P.scrollHeight<=P.clientHeight||(u.current={x:R.clientX,y:R.clientY,left:P.scrollLeft,top:P.scrollTop},P.setPointerCapture?.(R.pointerId))},"onPointerDown"),onPointerMove:o(R=>{let P=l.current;u.current&&
P&&(P.scrollLeft=u.current.left-(R.clientX-u.current.x),P.scrollTop=u.current.top-(R.clientY-u.current.y))},"onPointerMove"),onPointerUp:o(()=>{u.current=null},"onPointerUp"),ref:l,children:a("div",{className:"\
cs-v-stage-in",children:t})}),..._]})}o($b,"StageViewport");function qb({ctx:e,assets:t,index:n,onIndex:r,onClose:s,onSend:i,opener:l,chat:c,root:d,game:p,stored:u,turns:h}){let m=t[n],g=m?.path??null,[b,y]=B(0),x=c?.lastAssetChange,[K,w]=B(()=>({last:x,byPath:new Map}));
x&&K.last!==x&&w({last:x,byPath:new Map(K.byPath).set(x.path,x)});let k=K.byPath.get(g),A=Gb(g,b,k),v=qt(g,m?.version),N=Pb({path:g,original:m?.version,edit:k,info:A,root:d,canRestore:o(()=>!cp(Be.get()[u]),
"canRestore"),onRefresh:o(()=>y(de=>de+1),"onRefresh")}),{state:T,loaded:C,shownNumber:E}=N,S=Fd(C?.dataUrl),_=A?.kind??(C?.sprite?"sprite":v.asset?.kind)??"image",R=A?.sprite??null,P=ae(()=>hh(R),[R]),
M=A?.scenes??[],O=_==="cover"?["Image","In game"]:_==="sprite"?[...P.length?["Animation"]:[],"Sheet",...M.length?["In game"]:[]]:_==="background"&&M.length?["Image","In game"]:["Image"],[F,U]=B(null),
j=O.includes(F)?F:O[0],[H,q]=B("Details"),[re,J]=B("fit"),[V,oe]=B(!1),[ie,te]=B(null),[Ce,Q]=B(!0),[$,Z]=B(0),[le,ve]=B(0),[xe,Le]=B(!0),[ye,Me]=B(!1),[ge,Te]=B(0),Ve=G(null),We=jb(Ve),qe=G(null),ct=ae(
()=>S?wh(S,32):[],[S]),ne=ae(()=>Ob(S,_,A),[S,_,A]),be=R?.name||C?.sprite?.name||C?.name||wt(g??""),Pe=P[Math.min($,Math.max(0,P.length-1))]??null,se=Pe?.frames??[],ce=La(R?.animSpeed),nt=Ce?A?.palette?.
colors:null,Ie=c?.assetChange,we=Ie?.path===g,Gt=N.restoring||!lp(c),Fr=[...new Set(t.filter(de=>de.path===g&&de.ask).map(de=>de.ask))];D(()=>{U(null),te(null),ve(0),Z(0),Te(0),J("fit")},[g,m?.version]),
D(()=>ve(0),[$]),D(()=>{if(!P.length)return;let de=P.findIndex(Ge=>/walk|run|moving/i.test(Ge.name)&&Ge.frames.length>1);Z(de===-1?Math.max(0,P.findIndex(Ge=>Ge.frames.length>1)):de)},[P]),D(()=>{if(j!==
"Animation"||!xe||se.length<2)return;let de=setInterval(()=>ve(Ge=>(Ge+1)%se.length),ce);return()=>clearInterval(de)},[j,xe,se.length,ce]),D(()=>{H!=="Change"&&te(null)},[H]),ue(()=>{let de=l??document.
activeElement,Ge=qe.current;return Ge?.focus({preventScroll:!0}),()=>{let jr=document.activeElement;de?.isConnected&&(Ge?.contains(jr)||jr===document.body)&&de.focus({preventScroll:!0})}},[l]);let Rt=M[Math.
min(ge,Math.max(0,M.length-1))]??null,nr=S?.naturalWidth??0,Es=S?.naturalHeight??0;j==="Animation"&&R?(nr=R.canvasWidth,Es=R.canvasHeight):j==="In game"&&Rt&&(nr=(Number(Rt.width)||20)*8,Es=(Number(Rt.
height)||18)*8);let zi=Ub(We,nr,Es,j==="Animation"?140:48),ke=re==="fit"?zi:re,Ze=j!=="In game"||_!=="cover";if(D(()=>{let de=o(Ge=>{let jr=/^(TEXTAREA|INPUT|SELECT)$/.test(Ge.target?.tagName??"");if(Ge.
key==="Escape")Ge.preventDefault(),ie?te(null):s();else{if(jr)return;Ge.key==="ArrowRight"&&t.length>1?(Ge.preventDefault(),r((n+1)%t.length)):Ge.key==="ArrowLeft"&&t.length>1?(Ge.preventDefault(),r((n-
1+t.length)%t.length)):(Ge.key===","||Ge.key===".")&&j==="Animation"&&se.length>1?(Ge.preventDefault(),Le(!1),ve(Wt=>(Wt+(Ge.key==="."?1:se.length-1))%se.length)):Ge.key===" "&&j==="Animation"&&!Ge.target?.
closest?.("button")?(Ge.preventDefault(),Le(Wt=>!Wt)):Ge.key==="+"||Ge.key==="="?J(Wt=>pi.find(So=>So>(Wt==="fit"?ke:Wt))??16):Ge.key==="-"&&J(Wt=>[...pi].reverse().find(So=>So<(Wt==="fit"?ke:Wt))??1)}},
"onKey");return window.addEventListener("keydown",de),()=>window.removeEventListener("keydown",de)},[ie,t.length,ke,se.length,n,s,r,j]),D(()=>{let de=Ve.current;if(!de||!Ze)return;let Ge=o(jr=>{jr.preventDefault(),
J(Wt=>{let So=Wt==="fit"?ke:Wt;return jr.deltaY<0?pi.find(Dc=>Dc>So)??16:[...pi].reverse().find(Dc=>Dc<So)??1})},"onWheel");return de.addEventListener("wheel",Ge,{passive:!1}),()=>de.removeEventListener(
"wheel",Ge)},[Ze,ke]),!m)return null;let ji=o(async()=>{try{let de=await(await fetch(C.dataUrl)).blob();await navigator.clipboard.write([new ClipboardItem({[de.type]:de})]),I.notify({kind:"success",message:"\
Image copied"})}catch{let de=await e.os?.writeClipboard?.(g).catch(()=>!1);I.notify({kind:"info",message:de?"The image could not be copied, so its path was.":"The image could not be copied."})}},"copy\
Image"),Lr=o(async de=>{let Ge=await e.os?.writeClipboard?.(de).catch(()=>!1);I.notify({kind:Ge?"success":"info",message:Ge?`${de} copied`:de})},"copyColour"),Su=we?h.findLast(de=>de.user?.assetChange===
Ie):null,Eu=Su?oo(Su,d).steps.slice(-6):[],p1=Eu.find(de=>de.state==="running")??null,Ku=H==="Change"&&(j==="Image"||j==="Sheet")&&!we,zr;if(T==="loading"||!S&&T!=="none")zr=a("span",{className:"cs-b-\
th lg loading"});else if(!S)zr=a("p",{className:"cs-small",children:"This picture could not be loaded."});else if(j==="Animation"&&Pe){let de=se[Math.min(le,se.length-1)]??[],Ge=ye&&se.length>1?se[(le+
se.length-1)%se.length]:null;zr=a(gl,{colors:nt,flip:Pe.flip,image:S,scale:ke,sprite:R,tiles:de,under:Ge})}else if(j==="In game"&&_==="cover")zr=a(zb,{game:p,image:S});else if(j==="In game"&&Rt)zr=a(Lb,
{highlight:_==="sprite"?R?.id:null,refresh:b,scale:ke,scene:Rt});else{let de=_==="sprite"&&nt?fr(S,nt):null;zr=a(Wb,{area:ie,grid:V,gridSize:_==="sprite"?[8,16]:[8,8],image:de&&de!==S?gh(de,S):S,onArea:te,
picking:Ku,scale:ke})}return a("div",{className:"cs-b-dim",onClick:s,children:f("div",{"aria-label":`${be}, ${Js[_]??"Image"}`,"aria-modal":"true",className:"cs-v",onClick:o(de=>de.stopPropagation(),"\
onClick"),ref:qe,role:"dialog",tabIndex:-1,children:[f("div",{className:"cs-v-top",children:[a("span",{className:"cs-eyebrow",children:Js[_]??"Image"}),a("b",{className:"cs-v-name",title:g,children:be}),
a("span",{className:"cs-faint cs-b-ell",title:g,children:[A?.relative??C?.relative??C?.name??"",C?`${C.width}×${C.height}`:"",_==="sprite"&&R?`${P.length} ${P.length===1?"animation":"animations"} of ${R.
canvasWidth}×${R.canvasHeight}`:"",E?`v${E}`:""].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),O.length>1?a("div",{className:"cs-v-seg",role:"tablist",children:O.map(de=>a("button",{
"aria-selected":de===j,className:de===j?"on":"",onClick:o(()=>U(de),"onClick"),role:"tab",type:"button",children:de},de))}):null,Ze?f("div",{className:"cs-v-zoom",children:[a("button",{className:`cs-v\
-chip${re==="fit"?" on":""}`,onClick:o(()=>J("fit"),"onClick"),title:"Fit (the biggest whole zoom that fits)",type:"button",children:"Fit"}),...[1,2,3,4,8].map(de=>a("button",{className:`cs-v-chip${re===
de?" on":""}`,onClick:o(()=>J(de),"onClick"),type:"button",children:`${de}×`},de)),j==="Image"||j==="Sheet"?a("button",{"aria-pressed":V,className:`cs-v-chip${V?" on":""}`,onClick:o(()=>oe(de=>!de),"\
onClick"),title:_==="sprite"?"8×16 tile grid":"8×8 tile grid",type:"button",children:a(L,{name:"symbol-numeric",size:12})}):null]}):null,a("button",{"aria-label":"Close",className:"cs-b-x",onClick:s,
type:"button",children:a(L,{name:"close",size:14})})]}),f("div",{className:"cs-v-body",children:[a($b,{area:ie,kind:_,picking:Ku,running:p1,shownView:j,stageRef:Ve,working:we,playback:{animation:Pe,animations:P,
colors:nt,frame:le,frames:se,image:S,onion:ye,playing:xe,setAnimationIndex:Z,setFrame:ve,setOnion:Me,setPlaying:Le,sprite:R},scenePicker:{scene:Rt,scenes:M,setSceneIndex:Te},children:zr}),f("div",{className:"\
cs-v-side",children:[a("div",{className:"cs-v-tabs",role:"tablist",children:["Details","Change"].map(de=>f("button",{"aria-selected":H===de,className:H===de?"on":"",onClick:o(()=>q(de),"onClick"),role:"\
tab",type:"button",children:[de,de==="Change"&&we?a("span",{className:"cs-b-spin"}):null]},de))}),f("div",{className:"cs-v-pane",children:[H==="Details"?a(Ib,{asset:m,checks:ne,copyColour:Lr,gameColours:Ce,
info:A,kind:_,palette:ct,setGameColours:Q,version:N,restoreBlocked:cp(c)}):null,a(Db,{active:H==="Change",area:ie,asks:Fr,change:we?Ie:null,disabled:Gt,image:S,kind:_,loaded:C,name:be,onArea:te,onSend:i,
path:g,progress:Eu,shownView:j,version:N},g)]})]})]}),f("div",{className:"cs-v-foot",children:[a(_b,{path:g,version:N,working:we}),a("span",{className:"cs-grow"}),t.length>1?a("span",{className:"cs-fa\
int cs-v-nav",children:`← → other pictures · ${n+1} of ${t.length}`}):null,f(z,{onClick:o(()=>{An(e,g,"The file is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"\
ghost",children:[a(L,{name:"folder-opened",size:13}),"Show in folder"]}),C?f(z,{onClick:o(()=>{ji()},"onClick"),size:"sm",variant:"ghost",children:[a(L,{name:"copy",size:13}),"Copy image"]}):null]})]})})}
o(qb,"AssetViewer");var uS=".cs-b-user, .cs-b-her > *, .cs-b-bc > *";function Hb(e){let{top:t,bottom:n}=e.getBoundingClientRect(),r=[...e.querySelectorAll("[data-turn]")],s=r.findIndex(u=>u.getBoundingClientRect().bottom>t),i=r.slice(Math.max(s,0),s+2).flatMap(u=>[...u.
querySelectorAll(uS)]),l=i.map(u=>u.getBoundingClientRect()),c=l.findIndex(u=>u.top>=t&&u.top<n),d=l.findLastIndex(u=>u.top<t&&u.bottom>t),p=s===-1?null:i[c]??i[d]??r[s];return p?{node:p,offset:p.getBoundingClientRect().
top-t}:null}o(Hb,"readingPlace");var bl=new Map;function Yb(e,t,n){let{top:r}=t.getBoundingClientRect(),s=n?null:[...t.querySelectorAll("[data-turn]")].find(i=>i.getBoundingClientRect().bottom>r);e&&s?
bl.set(e,{turn:s.dataset.turn,into:r-s.getBoundingClientRect().top}):bl.delete(e)}o(Yb,"keepPlace");function dp(e,t,n){let r=t.findIndex(s=>s.key===bl.get(e)?.turn);return r===-1?null:Math.max(n,t.length-
r)}o(dp,"placeLimit");function Qb(e,t){let n=bl.get(e),r=n&&[...t.querySelectorAll("[data-turn]")].find(s=>s.dataset.turn===n.turn);if(r){let s=r.getBoundingClientRect();t.scrollTop+=s.top-t.getBoundingClientRect().
top+Math.min(n.into,Math.max(0,s.bottom-s.top-64))}}o(Qb,"returnToPlace");function Vb(e,t=Date.now()){return e?.length===1&&!!e[0].submission&&t-e[0].at<1e3}o(Vb,"firstSend");function Jb(e){for(let t of e?.
getAnimations?.({subtree:!0})??[])t.animationName==="cs-b-in"&&t.finish()}o(Jb,"settleEntries");var mS={added:"+",changed:"~",removed:"−"};function Xb(e,t,n){let r=e.asset?.replace(/^file:\/\//,""),s=r&&(Qo(r)?r:Vo(t,r));return s?{path:s,version:n,kind:Un(s),step:e.text}:null}o(Xb,"changeImage");
function Zb(e,t){let n=tl(e,t).filter(u=>u.kind!=="Image"||/cover\.png$/i.test(u.path)),s=(e.report?.changes??[]).map(u=>({...u,image:Xb(u,t,e.reportAt?`reply:${e.reportAt}`:"card")})),i=s.find(u=>u.kind!==
"removed"&&Yd.test(u.image?.path??""))?.image.path??e.assets.find(u=>!u.looked&&u.kind!=="Playtest frame")?.path??null,l=[...new Set([...s.filter(u=>u.kind==="changed"&&u.image).map(u=>u.image.path),...n.
map(u=>u.path)])].slice(0,2),c=e.report&&e.end?.at?`reply:${e.end.at}`:"card",d=[...new Set([i,...n.map(u=>u.path)])].filter(u=>u&&!s.some(h=>h.image?.path===u)).slice(0,6);return{changes:[...s,...d.map(
u=>({kind:"changed",text:wt(u),unlisted:!0,image:Xb({asset:u,text:wt(u)},t,c)}))],edited:l,primary:i}}o(Zb,"buildCardArt");function fS({path:e,from:t,to:n,actions:r,alone:s=!1,onOpen:i,onSend:l}){let c=t?
`reply:${t}`:null,d=n?`reply:${n}`:null,p=lr(t?e:null,c),u=lr(e,d),h=ze(zt),[m,g]=B(null),b=p.state==="ok"&&p.asset.earlier;if(u.state!=="ok"||!b&&!s)return null;let y=u.asset.sprite?.name||u.asset.name,
x=o(async()=>{g("busy");try{let k=await Fe(Qi,{path:e,root:h,version:p.asset.versionId},2e4);if(!k?.ok)throw new Error(k?.error??"It could not be put back.");Do(e,k.path),g("undone")}catch(k){g(null),
I.notify({kind:"error",message:`Could not undo ${y}: ${me(k).message}`})}},"undo"),K=o((k,A,v)=>a("button",{"aria-label":b?`Look closer at ${A.toLowerCase()} version of ${y}`:`Look closer at ${y}`,className:v?
"cs-b-ba-side now":"cs-b-ba-side",onClick:o(N=>i?.({path:e,version:v?d:c,kind:Un(e),step:A},N.currentTarget),"onClick"),type:"button",children:a(yn,{loaded:k})}),"side"),w=b&&r&&m!=="kept";return f("d\
iv",{className:"cs-b-ba",children:[f("div",{className:"cs-b-ba-pair",children:[b?K(p.asset,"Before",!1):null,b?a("span",{"aria-hidden":!0,className:"cs-b-ba-arrow",children:"→"}):null,K(u.asset,b?"A\
fter":y,!0),b?null:a("span",{className:"cs-b-ba-cap",children:y}),w&&m!=="undone"?a(z,{disabled:m==="busy",onClick:o(()=>g("kept"),"onClick"),size:"sm",variant:"outline",children:"Keep"}):null,w&&m!==
"undone"?a(z,{disabled:m==="busy",onClick:o(()=>{x()},"onClick"),size:"sm",variant:"outline",children:m==="busy"?"Undoing…":"Undo"}):null]}),w&&m==="undone"?f("div",{className:"cs-row",children:[a("\
span",{className:"cs-small cs-grow",children:`Put back the earlier ${y}. Rebuild to see it in the game.`}),a(z,{onClick:o(()=>l?.(`I put back the earlier version of ${wt(e)}. Please build the game aga\
in.`),"onClick"),size:"sm",children:"Rebuild"})]}):null]})}o(fS,"BeforeAfter");function ex({change:e,onOpen:t}){return f("li",{"data-kind":e.kind,children:[a("span",{"aria-hidden":!0,className:"cs-b-b\
c-mark",children:mS[e.kind]??"~"}),e.image?a(eo,{asset:e.image,onOpen:t,size:"xs"}):null,a("span",{children:e.text})]})}o(ex,"ChangeRow");function hS({change:e,onOpen:t}){let{state:n}=lr(e.image.path,
e.image.version);return n==="none"?null:a(ex,{change:e,onOpen:t})}o(hS,"UnlistedRow");function gS({changes:e,onOpen:t}){return a("ul",{className:"cs-b-bc-changes",children:e.map((n,r)=>a(n.unlisted?hS:
ex,{change:n,onOpen:t},r))})}o(gS,"ChangeList");function tx({icon:e,tone:t}){return a("span",{className:t?`cs-b-bc-ico ${t}`:"cs-b-bc-ico",children:a(L,{name:e,size:13})})}o(tx,"Mark");function pp({icon:e,
tone:t,lines:n,one:r=!1}){return a("ul",{className:r?"cs-b-bc-lines one":"cs-b-bc-lines",children:n.map((s,i)=>f("li",{children:[a(tx,{icon:e,tone:t}),a("span",{children:s})]},i))})}o(pp,"Lines");function ls({
heading:e,wide:t=!1,children:n}){return f("div",{className:t?"cs-b-bc-wide":void 0,children:[a("span",{className:"cs-eyebrow",children:e}),n]})}o(ls,"Section");function nx({art:e,primary:t,replay:n,play:r,
build:s,parts:i,report:l,at:c,isLast:d,line:p=!1,chatBusy:u,onOpenAsset:h,onSend:m,playLabel:g}){let[b,y]=B(!1),x=s?.state==="failed",{changes:K,edited:w}=e,{tested:k,failed:A,untested:v}=Lf(l),N=l?.notes??
[],T=l?.difficulty,C=i.unfinished,E=x?`Build #${s.n} didn’t finish`:l?.title??s?.title??(t?wt(t):"Done"),S=l?.summary,_=[...new Set([t,...w])].filter(Boolean),R=[[k.length,"check","ok","play-tested"],
[A.length,"close","bad","failed"],[v.length,"circle-large",null,"not tested"],[N.length,"warning","warn",N.length===1?"note":"notes"]].filter(([F])=>F),P=S||K.length||R.length||T||C||n,M=_.map(F=>a(fS,
{actions:d&&!u,alone:!s&&F===t,from:i.startedAt,onOpen:h,onSend:m,path:F,to:i.endedAt},F)),O=p&&!x;return f("div",{className:x?"cs-b-bc bad":O?"cs-b-bc line":"cs-b-bc","data-build":s?.n??void 0,children:[
x?null:r,...O?M:[],f("div",{className:"cs-b-bc-info",children:[a("b",{className:"cs-b-bc-title",title:O?E:void 0,children:E}),x?null:f("div",{className:"cs-b-bc-meta",children:[a("span",{children:[s?`\
Build #${s.n}`:null,c?gn(c):null].filter(Boolean).join(" · ")}),s?.state==="unknown"?a("span",{children:"Outcome unknown"}):null,C?a("span",{className:"cs-b-bc-unfinished",children:"Unfinished"}):null,
g]}),x&&i.buildFailed?a("pre",{className:"cs-b-cmd",children:i.buildFailed}):null,r&&i.note?a("p",{className:"cs-b-bc-note",children:i.note}):null,...O?[]:M,R.length?a("ul",{className:"cs-b-bc-counts",
children:R.map(([F,U,j,H])=>f("li",{children:[a(tx,{icon:U,tone:j}),a("b",{children:F}),a("span",{children:H})]},H))}):null,x&&d&&!u?a("div",{className:"cs-row",children:a(z,{onClick:o(()=>m?.("The bu\
ild failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${pe} to fix it`})}):null,P?f("button",{"aria-expanded":b,className:"cs-b-link cs-b-bc-more",onClick:o(
()=>y(!b),"onClick"),type:"button",children:["Details",a(L,{name:b?"chevron-down":"chevron-right",size:11})]}):null]}),b?f("div",{className:"cs-b-bc-details",children:[S?a("p",{className:"cs-b-bc-sum \
cs-b-bc-wide",children:S}):null,C?f("div",{className:"cs-b-bc-unfinished-why cs-b-bc-wide",children:[a("span",{className:"cs-eyebrow",children:"Unfinished"}),...[C.reason,C.notCurrent,...C.notVerified].
filter(Boolean).map((F,U)=>a("p",{children:F},U))]}):null,K.length?a(ls,{heading:K.every(F=>F.kind==="added")?"Made":"Changed",wide:!0,children:a(gS,{changes:K,onOpen:h})}):null,n?a("div",{className:"\
cs-b-bc-wide",children:n}):null,k.length?a(ls,{heading:"Play-tested",wide:!0,children:a(pp,{icon:"check",lines:k,tone:"ok"})}):null,A.length?a(ls,{heading:"Failed",wide:!0,children:a(pp,{icon:"close",
lines:A,tone:"bad"})}):null,v.length?a(ls,{heading:"Not tested",children:a(pp,{icon:"circle-large",lines:v,one:!0})}):null,N.length?a(ls,{heading:"You might notice",children:N.map((F,U)=>a("p",{children:F},
U))}):null,T?a(ls,{heading:"Difficulty",children:a("p",{children:T})}):null]}):null]})}o(nx,"BuildCard");function rx({stored:e,suggestions:t}){return!e||!t?.length?null:a("div",{className:"cs-b-next-s\
teps",children:t.map(n=>a("button",{className:"cs-b-sugg-chip",onClick:o(()=>Wo(e,n),"onClick"),type:"button",children:n},n))})}o(rx,"NextSteps");function ox({frames:e,onOpen:t}){let[n,r]=B(0),[s,i]=B(!1),l=Math.min(n,e.length-1),c=e[l],{state:d}=qt(c.path,c.version),p=l===e.length-1;return D(()=>{if(!s||d==="loading")return;if(d==="none"){i(!1);
return}let u=setTimeout(()=>{l+1<e.length?r(l+1):i(!1)},350);return()=>clearTimeout(u)},[s,l,e.length,d]),f("div",{className:"cs-b-replay",children:[a(eo,{asset:c,onOpen:t,size:"lg"}),f("div",{className:"\
cs-col",children:[a("b",{children:"Playtest"}),d==="none"?a("span",{className:"cs-faint cs-small",children:"Frame unavailable"}):null,e.length>1?f("div",{className:"cs-col",children:[a("span",{className:"\
cs-faint cs-small",children:`Frame ${l+1} of ${e.length}`}),a("input",{"aria-label":"Playtest frame",max:e.length,min:1,onChange:o(u=>{i(!1),r(Number(u.target.value)-1)},"onChange"),type:"range",value:l+
1}),f("button",{className:"cs-b-link",onClick:o(()=>{!s&&p&&r(0),i(!s)},"onClick"),type:"button",children:[a(L,{name:s?"debug-pause":"play",size:12}),s?"Pause":l>0&&!p?"Resume":"Replay frames"]})]}):null]})]})}
o(ox,"FrameReplay");function sx({helper:e,now:t}){let n=$n(e,t),r=dg(e),s=[e.model?["Model",ot(e.model).name]:null,n!=null?[e.status==="working"?"Running":"Took",yr(n)]:null].filter(Boolean);return f("div",{className:"cs\
-b-hp-card",role:"tooltip",children:[a("span",{className:"cs-b-hp-title",children:e.title}),s.length?a("dl",{children:s.flatMap(([i,l])=>[a("dt",{children:i},`t${i}`),a("dd",{children:l},`d${i}`)])}):
null,r.length?a("pre",{children:r.join(`
`)}):null]})}o(sx,"HelperCard");function xl({helper:e,now:t,selected:n=!1,onOpen:r=null,card:s=!0,title:i=e.title,line:l=cg(e),time:c=null}){let[d,p]=B(!1),u=al[e.status];return f("div",{className:"cs-b-hp-item",onMouseEnter:o(()=>p(
!0),"onMouseEnter"),onMouseLeave:o(()=>p(!1),"onMouseLeave"),children:[f("button",{"aria-pressed":n,className:"cs-b-hp-row",onBlur:o(()=>p(!1),"onBlur"),disabled:!r,onClick:r??void 0,onFocus:o(()=>p(!0),
"onFocus"),type:"button",children:[a(io,{model:e.model,status:e.status}),f("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:i}),l?a("span",{className:"cs-b-hp-li\
ne",children:l}):null]}),u?a("span",{className:"cs-b-hp-word","data-status":e.status,children:u}):null,a("span",{className:"cs-b-hp-time",children:c??yr($n(e,t))}),a("span",{className:"cs-b-hp-chev",children:a(
L,{name:"chevron-right",size:12})})]}),d&&s?a(sx,{helper:e,now:t}):null]})}o(xl,"HelperRow");function bS({helpers:e}){let t=o(s=>e.filter(i=>i.status===s).length,"count"),n=t("working"),r=[[t("done"),"finished"],[t("failed"),"failed"],[t("stopped"),"stopped"]].filter(([s])=>s).map(([s,i])=>`${s}\
 ${i}`).join(" · ");return a("span",{className:"cs-b-hp-sum",children:n?f("span",{children:[a("b",{children:`${n} working`}),r?` · ${r}`:""]}):r})}o(bS,"Summary");function ix({helpers:e,stored:t,picked:n=null}){
let[r,s]=B(!1),i=e.some(d=>d.status==="working"),l=Vt(i),c=e.map(d=>a(xl,{helper:d,now:l,onOpen:o(()=>Ta(t,d),"onOpen"),selected:d===n},d.key));return f("div",{className:"cs-b-hp-group","data-settled":i?
void 0:"true",children:e.length===1?c:[f("button",{"aria-expanded":r,className:"cs-b-hp-head",onClick:o(()=>s(!r),"onClick"),type:"button",children:[a("span",{className:"cs-b-hp-stack",children:e.map(
d=>a(io,{model:d.model,status:d.status},d.key))}),f("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:`${e.length} helpers`}),a(bS,{helpers:e})]}),a("span",{className:"\
cs-b-hp-time",children:yr(pg(e,l))}),a("span",{className:"cs-b-hp-chev",children:a(L,{name:r?"chevron-up":"chevron-down",size:12})})]},"head"),...r?c:[]]})}o(ix,"HelperGroup");function ax({notice:e,at:t,stored:n}){let s=`${e.count>1?"Helpers finished":"Helper finished"}${e.title?`: ${e.title}`:""}`;return a("div",{className:"cs-b-hp-group cs-b-hp-notice",children:a(xl,{card:!1,
helper:{model:e.helper?.model??null,status:e.outcome,title:s,tail:[]},line:e.line??"",now:0,onOpen:e.helper&&n?()=>Ta(n,e.helper):null,time:gn(t),title:s})})}o(ax,"HelperNotice");function lx({helpers:e,stored:t}){let[n,r]=B(!1),s=e.map(l=>l.id).filter(Boolean),i=o(async()=>{r(!0);try{await Da(t,s)}finally{r(!1)}},"stop");return f("div",{className:"cs-b-hp-wait",children:[a("i",
{className:"cs-b-spin"}),a("span",{children:`Waiting on ${e.length} ${e.length===1?"helper":"helpers"}`}),s.length?a(z,{disabled:n,onClick:o(()=>{i()},"onClick"),size:"sm",variant:"outline",children:"\
Stop"}):null]})}o(lx,"HelperWaiting");var xS="800px 0px",cx=new WeakMap;function yS(e,t){let n=e.closest(".cs-b-tx"),r=cx.get(n);if(!r){let s=new Map;r={targets:s,observer:new IntersectionObserver(i=>{for(let l of i)l.isIntersecting&&s.get(
l.target)?.()},{root:n,rootMargin:xS})},cx.set(n,r)}return r.targets.set(e,t),r.observer.observe(e),()=>{r.targets.delete(e),r.observer.unobserve(e)}}o(yS,"whenNear");function dx(){let e=G(null),[t,n]=B(
typeof IntersectionObserver!="function");return D(()=>t||!e.current?void 0:yS(e.current,()=>n(!0)),[t]),[e,t]}o(dx,"useNearView");var wS=o(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===!1,"moves");function px(e){let[t,n]=B({shown:e,moved:!1,closing:!1});return t.shown!==e&&n({shown:e,moved:!0,closing:!e&&
wS()}),{drawn:e||t.closing,moved:t.moved,onTransitionEnd:o(r=>{r.target===r.currentTarget&&n(s=>({...s,closing:!1}))},"onTransitionEnd")}}o(px,"useFoldBody");var yl="cs-b-fold";function vS({text:e}){let t=G(null),[n,r]=B(!1),[s,i]=B(!1),l=G(""),c=o(()=>i(t.current.scrollHeight>2*parseFloat(window.getComputedStyle(t.current).lineHeight)),"measure");ue(()=>{
(!s||!e.startsWith(l.current))&&c(),l.current=e},[e]),ue(()=>yt(c,t.current),[]);let d=o(()=>{t.current.dispatchEvent(new window.CustomEvent(yl,{bubbles:!0,detail:{closing:n}})),r(!n)},"flip");return a(
"span",{...s?{"aria-expanded":n,onClick:o(()=>{window.getSelection().isCollapsed&&d()},"onClick"),onKeyDown:o(h=>{(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),d())},"onKeyDown"),role:"button",tabIndex:0}:
{},className:"cs-b-said-text","data-open":n?"true":"false",ref:t,children:e})}o(vS,"Thought");function wl({item:e,thought:t,root:n,onOpenAsset:r}){return a("div",{className:t?"cs-b-tool cs-b-thought":
"cs-b-tool cs-b-note",children:f("div",{className:"cs-b-tool-line cs-b-said",children:[a("span",{className:"cs-b-ico",children:a(L,{name:t?"thinking":"comment",size:12})}),t?a(vS,{text:e.text.trim()}):
a(Yt,{featuredPaths:[],item:e,onOpenAsset:r,root:n})]})})}o(wl,"Said");function AS({item:e}){let t=e.answers??(e.answered&&e.answered!=="answered"&&e.answered!=="answered elsewhere"?[e.answered]:[]);return f(
"div",{className:"cs-b-tool","data-state":"done",children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:a(L,{name:"check",size:12})}),a("span",{className:"cs-b\
-tool-name",children:e.kind==="approval"?"You answered an approval":"You answered"})]}),t.length?a("div",{className:"cs-b-chips",children:t.map((n,r)=>a("span",{className:"cs-b-chip",children:String(n).
replace(hl,"")},r))}):null]})}o(AS,"Answered");function co({at:e,since:t,children:n}){return f("div",{className:"cs-b-tr",children:[a("span",{className:"cs-b-tr-at",children:e&&t?Gs(e-t):""}),n]})}o(co,
"TraceRow");function kS({assets:e}){let t=e.slice(-4);return a("span",{"aria-hidden":!0,className:"cs-b-stack",children:t.map(n=>a("span",{className:"cs-b-stack-i",children:a(bh,{asset:n})},`${n.path}\
#${n.version}`))})}o(kS,"AssetStack");function ui({parts:e,live:t,startedAt:n,endedAt:r,status:s,root:i,onOpenAsset:l,foldKey:c=null,folded:d=!1}){let p=$i(),[u,h]=Vs(c&&`fold:${c}`,null),m=u?.live===
t?u.shown:t&&!d,g=px(m&&e.entries.length>0),b=G(null),y=G(!1);ue(()=>{let E=b.current?.parentElement.nextElementSibling;!m&&y.current&&(y.current=!1,b.current.focus()),E&&(E.inert=!m)},[m]);let x=e.steps.
length,K=t?Date.now()-4e3:null,w=t?a("i",{className:"cs-b-spin"}):a(L,{name:s==="interrupted"?"debug-stop":s==="error"?"error":"check",size:12}),k=n&&r?Oo(r-n):null,A=t?e.running?lt(e.running)[0]:"Wor\
king…":s==="interrupted"?"Stopped":null,v=x?`${x} ${x===1?"step":"steps"}`:t?null:e.entries.every(E=>E.type==="thought")?"Thought":"Activity",N=new Map;for(let E of e.assets){let S=N.get(E.version)??
[];S.push(E),N.set(E.version,S)}let T=tl(e,i),C=g.drawn?e.entries.map((E,S)=>E.type==="step"?a(co,{at:E.tool.startedAt,since:n,children:a(so,{assets:N.get(E.tool.id)??[],freshFrom:K,named:!0,onOpenAsset:l,
tool:E.tool})},E.tool.id??`step${S}`):a(co,{at:E.item.at,since:n,children:E.type==="asked"?a(AS,{item:E.item}):a(wl,{item:E.item,onOpenAsset:l,root:i,thought:E.type==="thought"})},`${E.type}${S}`)):null;
return f("div",{className:`cs-b-wk${t?" live":""}`,"data-open":m?"true":"false",children:[f("div",{className:"cs-b-wk-row",children:[f("button",{"aria-expanded":m,title:m?"Hide steps":"Show steps",className:"\
cs-b-wk-head",ref:b,onClick:o(()=>h({live:t,shown:!m}),"onClick"),type:"button",children:[a("span",{className:`cs-b-ico ${s??""}`,children:w}),A?a("b",{children:A}):null,v?a("span",{children:v}):null,
t?a("span",{className:"cs-b-dur",children:a(Go,{since:n})}):k?a("span",{className:"cs-b-dur",children:k}):null,a(L,{name:m?"chevron-down":"chevron-right",size:12})]}),T.length&&!m?f("button",{"aria-la\
bel":`See the ${T.length===1?"picture":`${T.length} pictures`} this made`,className:"cs-b-wk-assets",id:p,onClick:o(E=>l?.(T[0],E.currentTarget),"onClick"),type:"button",children:[a(kS,{assets:T}),a("\
span",{children:`${T.length} ${T.length===1?"asset":"assets"}`})]}):null]}),g.drawn?a("div",{className:g.moved?"cs-b-wk-fold moved":"cs-b-wk-fold","data-open":m?"true":"false",onBlur:o(()=>y.current=!1,
"onBlur"),onFocus:o(()=>y.current=!0,"onFocus"),onTransitionEnd:g.onTransitionEnd,children:a("div",{children:a("div",{className:"cs-b-wk-body",children:C})})}):null]})}o(ui,"Worked");function ux({user:e,notice:t=null,stored:n}){return e.notice?a(ax,{at:e.at,notice:t??e.notice,stored:n}):f("div",{className:"cs-b-user",children:[e.attachments?.length?a("div",{className:"cs-b-chips",
children:e.attachments.map(r=>a(Fa,{item:r},dr(r)))}):null,a("span",{children:e.text})]})}o(ux,"UserMessage");function SS({turn:e,live:t,turnStartedAt:n=null,previousModel:r=null,chatBusy:s,latestBuild:i,
build:l=null,game:c,root:d,ctx:p,stored:u,playerOpen:h,onPlay:m,onClosePlayer:g,onFrame:b,onOpenAsset:y,onSend:x,isLast:K,helpers:w=null,pickedHelper:k=null}){let A=w?.helpers??[],v=Xh(oo(e,d),w?.stepIds??
[]),N=A.filter(ye=>ye.status==="working"&&(ye.waited||!t)),T=e.user,C=v.end,E=C?.at??null,S=t||e.items.length>0,_=T?.at??C?.startedAt??null,R=ze(xr).quiet,P=t||!R&&v.entries.length>0,M=C?.status==="co\
mplete"&&l?.state==="failed"?"error":C?.status??null,O=v.report,F=!t&&(l||O),U=t?null:Zb(v,d),j=l?.state==="failed"?null:U?.primary,H=v.frames,q=H.at(-1)??null,re=[...v.assets];for(let ye of[...H,...ti(
v.replies,d),...U?.changes.map(Me=>Me.image)??[]])ye&&!re.some(Me=>Me.path===ye.path&&Me.version===ye.version)&&re.push(ye);T?.text&&re.forEach((ye,Me)=>{re[Me]={...ye,ask:T.text}});let J=G(null);J.current=
{assets:re,ask:T?.text};let V=Se((ye,Me)=>{let{assets:ge,ask:Te}=J.current,Ve=ge.findIndex(We=>We.path===ye.path&&We.version===ye.version);Ve===-1?y([...ge,{...ye,ask:Te}],ge.length,Me):y(ge,Ve,Me)},[
y]),oe=h&&!s,[ie,te]=dx(),Ce=!t&&l?.state!=="failed"&&!j&&q?a(ox,{frames:H,onOpen:V}):null,Q=j?l?[]:[j]:Ce?H.map(ye=>ye.path):[],$=null,Z=null;i&&c&&(s?Z=F?a("span",{children:`Playable again when ${pe}\
 finishes`}):null:oe?$=a(as,{onSend:x,build:l,ctx:p,game:c,note:v.note,onClose:g,onFrame:b,report:O,stored:u},`player:${c.id}`):kn(c)?$=a(lo,{game:c,onPlay:m,state:"ready"}):$=a(lo,{game:c,state:"unpl\
ayable"}));let le=oe||F||j?null:$,ve=F||j?a(nx,{art:U,primary:j,replay:Ce,play:oe?null:$,at:E,build:l,chatBusy:s,isLast:K,line:!!l&&!i,onOpenAsset:V,onSend:x,parts:{...v,startedAt:_??null,endedAt:C?.at??
null},playLabel:Z,report:O}):Ce,xe=v.outro.map((ye,Me)=>a(Yt,{item:ye,featuredPaths:Q,onOpenAsset:V,root:d},`o${Me}`)),Le=f("section",{className:"cs-b-turn","data-live":t||void 0,"data-turn":e.key,ref:ie,
children:[T?a(ux,{notice:w?.notice,stored:u,user:T}):null,...e.items.filter(ye=>ye.kind==="user"&&ye.followup).map((ye,Me)=>a(ux,{user:ye},ye.submission??`followup${Me}`)),S?f("div",{className:"cs-b-h\
er",children:[T?.model&&r&&(T.model!==r.model||(T.effort??"")!==(r.effort??""))?a("div",{className:"cs-b-who",children:`${ot(T.model).name}${T.effort?` · ${es(T.effort)}`:""}`}):null,...v.intro.map((ye,Me)=>a(
Yt,{item:ye,featuredPaths:Q,onOpenAsset:V,root:d},`i${Me}`)),P?a(ui,{endedAt:C?.at??null,folded:R,foldKey:u&&`${u}:${e.key}`,live:t,onOpenAsset:V,parts:v,root:d,startedAt:_??n??(t?Date.now():null),status:M},
"worked"):null,A.length?a(ix,{helpers:A,picked:k,stored:u},"helpers"):null,N.length?a(lx,{helpers:N,stored:u},"waiting"):null,...xe,ve,oe?$:null,le&&v.note?f("div",{className:"cs-b-bc",children:[le,a(
"div",{className:"cs-b-bc-info",children:a("p",{className:"cs-b-bc-note",children:v.note})})]}):le,...v.errors.map((ye,Me)=>f("div",{className:"cs-b-card bad",children:[f("div",{className:"cs-row",children:[
a(L,{name:"error",size:14}),a("b",{children:"Something went wrong"})]}),a("p",{className:"cs-small",children:ye.text}),K&&!s&&ye.resend?a("div",{className:"cs-row",children:a(z,{onClick:o(()=>x(ye.resend.
text,ye.resend.shown,ye.resend.attachments??[]),"onClick"),size:"sm",variant:"outline",children:"Try again"})}):null]},`e${Me}`)),v.buildFailed&&!t&&!F?f("div",{className:"cs-b-card bad",children:[f("\
div",{className:"cs-row",children:[a(L,{name:"error",size:14}),a("b",{children:"The build failed"})]}),a("p",{className:"cs-small",children:v.buildFailed}),K&&!s?a("div",{className:"cs-row",children:a(
z,{onClick:o(()=>x("The build failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${pe} to fix it`})}):null]}):null,C?.status==="interrupted"&&K&&!s?f("div",{
className:"cs-b-stopped",children:[a("span",{children:"You stopped it here. Nothing is lost, and the last build still plays."}),a(z,{onClick:o(()=>x("Please carry on where you left off."),"onClick"),size:"\
sm",variant:"outline",children:"Carry on"})]}):null,K&&!s&&!t?a(rx,{stored:u,suggestions:O?.suggestions}):null]}):null]});return a(ud.Provider,{value:!te,children:Le})}o(SS,"TurnView");var ES=o((e,t)=>e.
length===t.length&&e.every((n,r)=>n===t[r]),"sameItems"),mx=rr(SS,(e,t)=>ES(e.turn.items,t.turn.items)&&e.turn.user===t.turn.user&&e.live===t.live&&e.turnStartedAt===t.turnStartedAt&&e.previousModel?.
model===t.previousModel?.model&&e.previousModel?.effort===t.previousModel?.effort&&e.chatBusy===t.chatBusy&&e.latestBuild===t.latestBuild&&e.build===t.build&&e.isLast===t.isLast&&e.playerOpen===t.playerOpen&&
e.root===t.root&&e.stored===t.stored&&e.helpers===t.helpers&&e.pickedHelper===t.pickedHelper&&(!t.latestBuild||e.game===t.game)&&e.onFrame===t.onFrame&&e.onOpenAsset===t.onOpenAsset);var cs=40,fx=o(e=>e.scrollHeight-e.scrollTop-e.clientHeight<64,"atEnd");function hx({ctx:e,chat:t,stored:n,game:r,playerOpen:s,onPlay:i,onClosePlayer:l,onFrame:c,onSend:d,empty:p,focusTurn:u=null,onFocusHandled:h}){
let m=ze(xr),g=t?.items??[],b=ae(()=>Wn(g),[g]),y=G(new Map),x=ae(()=>{let $=new Map;for(let Z of el(b)){let le=JSON.stringify(Z),ve=y.current.get(Z.key),xe=ve&&ve.sig===le?ve.build:Z;y.current.set(Z.
key,{sig:le,build:xe}),$.set(Z.index,xe)}return $},[b]),K=G(new Map),w=ae(()=>{let $=new Map;for(let[Z,le]of rl(b,t?.helpers)){let ve=JSON.stringify(le),xe=K.current.get(Z);K.current.set(Z,xe&&xe.sig===
ve?xe:{sig:ve,bundle:le}),$.set(Z,K.current.get(Z).bundle)}return $},[b,t?.helpers]),k=ee($o),A=ae(()=>k?.stored===n?ol(w,k):null,[w,k,n]),v=ze(zt),N=G(null),T=G(!0),[C,E]=B(!1),[S,_]=B(()=>dp(n,b,cs)??
cs),R=G(!1),[P,M]=B(null),O=!!t?.busy;ue(()=>{let $=dp(n,b,cs);R.current=$!==null,T.current=$===null,_($??cs),E($!==null),M(null)},[n]),ue(()=>{Vb(g)||Jb(N.current)},[n,S]);let F=G(null);ue(()=>{let $=N.
current;$&&(R.current?(R.current=!1,Qb(n,$),j()):F.current!=null?($.scrollTop=$.scrollHeight-F.current,F.current=null):T.current?$.scrollTop=$.scrollHeight:E(!0))},[g,t?.queued,S]);let U=G(null),j=o(()=>{
U.current=Hb(N.current)},"noteReading");D(()=>{let $=N.current,Z=$?.firstElementChild;if(!Z||typeof ResizeObserver!="function")return;let le=new ResizeObserver(()=>{let xe=U.current;F.current==null&&(T.
current?$.scrollTop=$.scrollHeight:xe?.node.isConnected&&($.scrollTop+=xe.node.getBoundingClientRect().top-$.getBoundingClientRect().top-xe.offset,T.current=!!xe.closing&&fx($),E(Le=>Le&&!T.current)))}),
ve=o(xe=>{T.current=!1,U.current={...xe.detail,node:xe.target,offset:xe.target.getBoundingClientRect().top-$.getBoundingClientRect().top}},"hold");return le.observe(Z),$.addEventListener(yl,ve),()=>{le.
disconnect(),$.removeEventListener(yl,ve)}},[n]);let H=o(()=>{let $=N.current;$&&(T.current=fx($),j(),Yb(n,$,T.current),T.current&&C&&E(!1))},"onScroll"),q=o(()=>{let $=N.current;T.current=!0,E(!1),$?.
scrollTo?.({behavior:"smooth",top:$.scrollHeight})},"jump"),[re,J]=B(null);D(()=>{if(!u)return;let $=b.findIndex(le=>le.key===u.key);if($===-1)return;if($<b.length-S){_(b.length-$);return}let Z=N.current?.
querySelector?.(`[data-turn="${u.key}"]`);Z&&(h(null),T.current=!1,Z.scrollIntoView?.({block:"start"}),j(),J({node:Z}))},[u,S,b,h]),D(()=>{if(!re)return;let{node:$}=re;$.setAttribute("data-flash","tru\
e");let Z=setTimeout(()=>$.removeAttribute("data-flash"),1600);return()=>{clearTimeout(Z),$.removeAttribute("data-flash")}},[re]);let V=Se(($,Z,le)=>M({assets:$,index:Z,opener:le}),[]),oe=ae(()=>{for(let $=b.
length-1;$>=0;$-=1)if(Hh(b[$]))return $;return-1},[b]),ie=Math.max(0,b.length-S),te=b.length-1,Ce=ae(()=>{let $=[],Z=null;return b.forEach((le,ve)=>{$[ve]=Z,le.user?.model&&(Z={model:le.user.model,effort:le.
user.effort??""})}),$},[b]),Q=sl(t);return a(ri.Provider,{value:Q,children:f("div",{className:"cs-b-txwrap",children:[a("div",{className:"cs-b-tx",onScroll:H,ref:N,children:f("div",{className:"cs-b-co\
l",children:[ie>0?a("div",{className:"cs-b-earlier",children:a(z,{onClick:o(()=>{let $=N.current;F.current=$?$.scrollHeight-$.scrollTop:null,_(Z=>Z+cs)},"onClick"),size:"sm",variant:"ghost",children:`\
Show ${Math.min(ie,cs)} earlier messages`})},"earlier"):null,b.length?null:p,...b.slice(ie).map(($,Z)=>{let le=ie+Z;return a(mx,{build:x.get(le)??null,chatBusy:O,ctx:e,game:le===oe?r:null,isLast:le===
te,helpers:w.get($.key)??null,pickedHelper:w.get($.key)?.helpers.includes(A)?A:null,latestBuild:le===oe,live:O&&le===te,turnStartedAt:O&&le===te?t?.turnStartedAt??null:null,previousModel:Ce[le]??null,
onClosePlayer:l,onFrame:c,onOpenAsset:V,onPlay:i,onSend:d,playerOpen:le===oe&&s,root:v,stored:n,turn:$},$.key)}),...Td(t).map(($,Z)=>f("div",{className:"cs-b-user queued",children:[a("span",{className:"\
cs-b-qlabel",children:t.lost?.length?"Waiting · sent when you continue":`Queued · ${pe} reads this when it finishes`}),a("span",{children:$.text})]},`q${Z}`)),t?.lost?.length&&!O?a(KS,{chat:t,stored:n},
"lost"):null,oe===-1&&(s||kn(r))&&b.length&&!O?a("div",{className:"cs-b-her",children:s?a(as,{onSend:d,ctx:e,game:r,note:null,onClose:l,onFrame:c,stored:n},`player:${r.id}`):a(lo,{game:r,onPlay:i,state:"\
ready"})}):null,m.tail]})}),C?f("button",{className:"cs-b-jump",onClick:q,type:"button",children:[a(L,{name:"arrow-down",size:12}),"Latest"]}):null,P?a(qb,{assets:P.assets,chat:t,ctx:e,game:r,index:P.
index,onClose:o(()=>M(null),"onClose"),onIndex:o($=>M(Z=>({...Z,index:$})),"onIndex"),onSend:n?(...$)=>Tb(n,...$):null,opener:P.opener,root:v,stored:n,turns:b}):null]})})}o(hx,"Transcript");function KS({
chat:e,stored:t}){let n=Td(e).length,r=wa();return f("div",{className:"cs-b-card warn",children:[f("div",{className:"cs-row",children:[a(L,{name:"debug-pause",size:14}),a("b",{children:`${pe} stopped \
partway through`})]}),a("p",{className:"cs-small",children:`Hermes restarted while ${pe} was working, so its last turn did not finish. What it already made is kept. ${n?`Continue to send your ${n===1?
"waiting message":`${n} waiting messages`}.`:`Continue to have ${pe} pick up where it stopped.`}`}),e.lostFailure?a("p",{className:"cs-small",children:e.lostFailure}):null,a("div",{className:"cs-row",
children:a(z,{disabled:!!(e.resuming||r),onClick:o(()=>{uh(t)},"onClick"),size:"sm",children:e.resuming?"Continuing…":"Continue"})})]})}o(KS,"LostTurnCard");function gx({state:e,mountedGame:t,leave:n},r,s,i){let l=r?.id,{key:c}=ze(kr),d=ee(t),p=Se(A=>t.set(A?l:null),[t,l]),{openFor:u,since:h,capture:m}=ee(e),g=ee(h),b=ee(To),y=b[l],x=y?.fromHistory?y:null;
D(()=>{m()},[m,x]),D(()=>{if(!l||s?.busy||s?.opening)return;let A=e.get(),v=y&&y.seq>(A.seen[l]?.seq??0),N=A.startedChat&&[y?.sessionId,y?.conversationId].some(C=>C===A.startedChat||Ut.get(C)===A.startedChat),
T=Number.isFinite(y?.t)?typeof g=="number"&&y.t>g:!x&&g!==void 0;A.since===h&&v&&(N||T)&&e.set({...A,openFor:l,seen:b})},[e,l,b,y,x,h,g,s?.busy,s?.opening]);let K=g!==void 0,w=i&&!s?.busy&&!s?.opening&&
!s?.missing&&!s?.failure;return{playerOpen:!!(K&&w&&l&&u===l&&kn(r,d===l)),onBound:o(A=>hb(c,l,A),"onBound"),onFrame:p,onPlay:o(()=>l&&e.set({...e.get(),openFor:l}),"onPlay"),onClosePlayer:o(()=>n(()=>e.
set({...e.get(),openFor:null,seen:To.get()})),"onClosePlayer")}}o(gx,"useInlinePlayer");function bx(e,t,n){let[r]=B(()=>t!==null?t:$e(e,"buildSelected","new")||"new"),s=t??r;return D(()=>{if(t===null){n(s);return}Ne(e,"buildSelected",t)},[e,n,s,t]),s}o(bx,"useBuildSelection");function xx({backendReady:e,changePending:t,ctx:n,games:r,loaded:s,localPending:i,onLibraryChanged:l,onSelect:c,pendingGames:d,playerVisit:p,selection:u,unavailable:h}){let m=ee(Be),g=ee(mr),[b,y]=B({
bound:{},released:{}}),x=bx(n,u,c),K=ae(()=>r.map(ne=>{let be=ne.session&&b.released[ne.id]!==ne.session.storedId?ne.session:null,Pe=b.bound[ne.id],se=be?.storedId,ce=(!se||se===Pe?.replaces?Pe?.stored:
null)??se??null;return{...ne,session:be,title:ne.displayTitle||ne.title,buildSession:ce}}),[r,b.bound,b.released]),w=ae(()=>[...Array.isArray(d)?d:[],...i.filter(ne=>!(d??[]).some(be=>be.storedId===ne.
storedId))].filter(ne=>!K.some(be=>be.buildSession===ne.storedId)),[d,i,K]),k=x.startsWith("pending:")?x.slice(8):null,A=k?K.find(ne=>ne.buildSession===k):null;D(()=>{A&&c(A.id)},[A?.id]),D(()=>{w.some(
ne=>m[ne.storedId]?.busy===!1)&&l()},[w.map(ne=>m[ne.storedId]?.busy).join(",")]);let v=A??K.find(ne=>ne.id===x)??null,N=w.find(ne=>ne.storedId===k)??null,T=x!=="new"&&!v&&!N,C=s&&T&&!k&&h.includes(x),
E=s&&T&&(k?!m[k]?.busy:!C),S=T&&(!s||!k),_=o(ne=>{e&&p.choose(ne===x?null:()=>c(ne))},"select");D(()=>{E&&_("new")},[E,x]),D(()=>(Ra.set(v?.id??null),()=>Ra.set(null)),[v?.id]);let R=!!(v?.session&&v.
session.thisProfile===!1),P=R?null:v?.buildSession??N?.storedId??null,M=P?m[P]:null,[O,F]=B({}),U=v&&P&&O[v.id]===P?P:null,j=!!(v&&!R&&(!P||U));D(()=>{F(ne=>{let be=Object.entries(ne).filter(([Pe,se])=>K.
some(ce=>ce.id===Pe&&ce.buildSession===se));return be.length===Object.keys(ne).length?ne:Object.fromEntries(be)})},[K]);let[H,q,re]=jd(n,x==="new"||j),J=g.has(v?.id),V=!!(M?.opening||P&&!j&&!M?.runtime&&
!M?.failure&&!M?.missing&&!M?.deleted);D(()=>{P&&M?.runtime&&ih(P,M.runtime)},[P]),D(()=>{!P||M?.runtime||M?.opening||M?.failure||M?.deleted||(v?.session?.storedId===P&&v.session.exists===!1?Re(P,ne=>ne.
missing?ne:{...ne,missing:!0}):Ga(P,v?.id))},[P,M?.runtime]),D(()=>{P&&M&&!M.busy&&(M.lastCompleteAt??0)>(M.seenAt??0)&&Re(P,ne=>({...ne,seenAt:Date.now()}))},[P,M?.lastCompleteAt,M?.busy]);let oe=gx(
p,v,M,!S&&!R),ie=o(()=>Kt()?(I.notify({kind:"warning",message:Xt}),!0):!1,"refuseWhileUpdating"),te=o(async({idea:ne,name:be,plan:Pe})=>{if(ie())return!1;let se=null;try{se=await Pd(be.trim()||"New ga\
me",H);let ce=await vn({action:"start",stored:se,name:be.trim()||null,plan:Pe}),nt=await ed(se,ce?.pending?.createdAt);if(!await Jr(se,ne.trim(),ne.trim(),[],{mustLand:!0}))return vn({action:"cancel",
stored:se}).catch(()=>{}),Kt()||I.notify({kind:"error",message:"Could not start the conversation: Hermes did not take the first message."}),!1;let Ie={storedId:se,name:be.trim()||null,createdAt:Date.now()/
1e3};return t(we=>[...we,Ie]),p.accept(nt,()=>c(`pending:${se}`)),l(),!0}catch(ce){return I.notify({kind:"error",message:`Could not start the conversation: ${me(ce).message}`}),se&&vn({action:"cancel",
stored:se}).catch(()=>{}),!1}},"startGame"),Ce=o(async ne=>{try{await vn({action:"cancel",stored:ne.storedId})}catch(be){I.notify({kind:"error",message:`Could not discard it: ${me(be).message}`});return}
t(be=>be.filter(Pe=>Pe.storedId!==ne.storedId)),_("new"),l()},"discard"),Q=j?null:P,$=Q?M:null,Z=$?.unsettled?null:$?.items??null,le=b.bound[v?.id],ve=le&&le.stored===P?le.replaces??v.id:P??v?.id??"",
xe=G(null);(!$?.busy||xe.current===null)&&(xe.current=Z);let Le=ae(()=>el(Wn(xe.current??[])),[xe.current]),ye=o(async(ne,be=[],Pe=ne,se)=>{if(ie())return!1;let ce=p.state.get().capture();if(!j)return ce&&
await ce,P?Jr(P,ne,Pe,be,se):!1;let{id:nt,title:Ie}=v;if(mr.get().has(nt))return!1;mr.set(new Set([...mr.get(),nt]));try{let we=await Pd(Ie,H);return ie()?!1:(await Promise.all([vn({action:"bind",game:nt,
stored:we,...U?{replace:U}:{}}),ce]),oe.onBound(we),se?.onBound?.(P??nt,we),y(Gt=>({...Gt,bound:{...Gt.bound,[nt]:{stored:we,replaces:P}}})),l(),await Jr(we,ne,Pe,be,se))}catch(we){return I.notify({kind:"\
error",message:`Could not start the conversation: ${me(we).message}`}),!1}finally{mr.set(new Set([...mr.get()].filter(we=>we!==nt)))}},"send"),Me=o(()=>{v&&P&&M?.missing&&!mr.get().has(v.id)&&F(ne=>({
...ne,[v.id]:P}))},"startOver"),ge=o(async ne=>{let be=ne?.buildSession;if(be){try{await vn({action:"unbind",game:ne.id,stored:be})}catch(Pe){I.notify({kind:"error",message:`Could not stop editing ${ne.
title}: ${me(Pe).message}`});return}Qe("session.set_hidden",{session_id:be,hidden:!1}).catch(Pe=>console.warn("[hermretro] could not show the old conversation in the sidebar:",me(Pe).message)),y(Pe=>{
let se={...Pe.bound};return delete se[ne.id],{...Pe,bound:se,released:{...Pe.released,[ne.id]:be}}}),x===ne.id&&_("new"),l()}},"stopEditing"),Te=G({key:"",value:{}}),Ve=ae(()=>{let ne={};for(let[Pe,se]of Object.
entries(m))ne[Pe]={busy:!!se?.busy,waiting:!!se?.items?.some(ce=>(ce.kind==="clarify"||ce.kind==="approval")&&!ce.answered),unread:Pe!==P&&(se?.lastCompleteAt??0)>(se?.seenAt??0)};let be=JSON.stringify(
ne);return be!==Te.current.key&&(Te.current={key:be,value:ne}),Te.current.value},[m,P]),We=v?.title??N?.name??(S?"Build":"New game"),qe=ae(()=>Bf(K,w,Ve,x),[K,w,Ve,x]),ct=ae(()=>K.filter(ne=>!ne.buildSession&&
ne.id!==x),[K,x]);return D(()=>{if(!e)return;let ne=o(be=>{if(!(be.ctrlKey||be.metaKey)||be.altKey||be.shiftKey||!/^[1-9]$/.test(be.key))return;let Pe=qe[Number(be.key)-1];Pe&&(be.preventDefault(),_(Pe.
key))},"onKey");return window.addEventListener("keydown",ne),()=>window.removeEventListener("keydown",ne)},[qe,e]),{builds:Le,composerKey:ve,discard:Ce,draftOptions:re,draftPick:H,elsewhere:R,entries:qe,
fresh:j,game:v,inlinePlayer:oe,library:ct,opening:V,pendingItem:N,refuseWhileUpdating:ie,select:_,selected:x,send:ye,setDraftPick:q,shownChat:$,shownStored:Q,startGame:te,startingGame:J,startOver:Me,stopEditing:ge,
stored:P,title:We,unreadable:C,waitingForSelection:S}}o(xx,"useBuildConversation");function yx({ctx:e,games:t,selection:n,onSelect:r,pendingGames:s,localPending:i,changePending:l,loaded:c,libraryError:d,unavailable:p=[],onLibraryChanged:u,playerVisit:h,hardwareOn:m=!1,backendReady:g=!0,
updating:b=!1}){let y=ee($o),[x,K]=sg(e),[w,k]=B(null),[A,v]=B(null),N=xx({backendReady:g,changePending:l,ctx:e,games:t,loaded:c,localPending:i,onLibraryChanged:u,onSelect:r,pendingGames:s,playerVisit:h,
selection:n,unavailable:p}),{builds:T,composerKey:C,discard:E,draftOptions:S,draftPick:_,elsewhere:R,entries:P,fresh:M,game:O,inlinePlayer:{onClosePlayer:F,onFrame:U,onPlay:j,playerOpen:H},library:q,opening:re,
pendingItem:J,refuseWhileUpdating:V,select:oe,selected:ie,send:te,setDraftPick:Ce,shownChat:Q,shownStored:$,startGame:Z,startingGame:le,startOver:ve,stopEditing:xe,stored:Le,title:ye,unreadable:Me,waitingForSelection:ge}=N,
Te=o((we,Gt,Fr,Rt)=>te(we,Fr??[],Gt??we,Rt),"sendFromTurn"),Ve=a(Rf,{entries:P,library:q,onRequestSeen:o(()=>v(null),"onRequestSeen"),request:A,onDiscard:o(we=>E(we),"onDiscard"),onOpenChat:xn,onSelect:oe,
onStop:xe,selected:ie,title:ye}),We=Ug({chat:Q,ctx:e,game:O,hardwareOn:m,onLibraryChanged:u,onPlay:j,pending:J,playing:H,send:o(we=>te(we),"send")}),qe=ie==="new"?a("header",{className:"cs-b-head",children:Ve}):
f("header",{className:"cs-b-head",children:[Ve,We?We.track:a(kf,{builds:T,chat:Q,game:O}),We?null:a("span",{className:"cs-grow"}),O&&!R?a(Sf,{builds:T,busy:!!(Q?.busy||Q?.opening||Q?.missing||Q?.failure||
le||b),game:O,stored:$,onRestore:o((we,Gt,Fr)=>!V()&&vf(O.id,we,Gt,Fr,(Rt,nr)=>te(Rt,[],nr,{mustLand:!0}),u),"onRestore"),onShow:o(we=>k({key:we,stored:$}),"onShow")},O.id):null,J&&!Q?.busy?a(z,{onClick:o(
()=>{E(J)},"onClick"),size:"sm",variant:"ghost",children:"Discard"}):null]}),ct=Q?.runtime&&Q.busy?Q.items?.find(we=>(we.kind==="clarify"||we.kind==="approval")&&!we.answered):null,ne=a("div",{className:"\
cs-b-hello",children:f("div",{className:"cs-col",children:[a("p",{className:"cs-small",children:re?"Opening the conversation…":`Tell ${pe} what to make or change in ${ye}.`}),re?a("div",{className:"\
cs-b-skel",children:[a("i",{},"a"),a("i",{},"b"),a("i",{},"c")]}):null]})}),be=d||(Me?"Could not read the selected game.":null),Pe=be?a("p",{className:"cs-error cs-b-library-error",role:"alert",children:be},
"library-error"):null,se;ge?se=be?null:a("div",{className:"cs-b-empty",children:a(je,{quiet:!0,children:"Reading your games…"})}):R?se=a("div",{className:"cs-b-empty",children:a("p",{className:"cs-s\
mall",children:`This game’s conversation is in the ${O.session.profileName?`“${O.session.profileName}”`:"other"} Hermes profile. Switch to that profile to keep working on it here.`})}):Q?.missing?
se=f("div",{className:"cs-b-empty",children:[a("p",{className:"cs-small",children:"This game’s conversation was removed from Hermes. The game itself is fine."}),O?a(z,{disabled:le,onClick:ve,size:"s\
m",children:"Start a new conversation"}):null]}):Q?.failure?se=f("div",{className:"cs-b-empty",children:[a("p",{className:"cs-error",children:`Could not open this conversation: ${Q.failure}`}),a(z,{onClick:o(
()=>{Qs($)},"onClick"),size:"sm",variant:"outline",children:"Try again"})]}):(!Q?.items?.length||Q.unsettled)&&!Q?.busy?se=a("div",{className:"cs-b-tx",children:f("div",{className:"cs-b-col",children:[
ne,(H||kn(O))&&!re?a("div",{className:"cs-b-her",children:H?a(as,{ctx:e,game:O,onSend:Te,note:null,onClose:F,onFrame:U,stored:$},`player:${O.id}`):a(lo,{game:O,onPlay:j,state:"ready"})}):null]})}):se=
a(hx,{chat:Q,ctx:e,empty:ne,game:O,onClosePlayer:F,onFrame:U,onPlay:j,onSend:Te,focusTurn:w?.stored===$?w:null,onFocusHandled:k,playerOpen:H,stored:$},$??"none");let ce=!ge&&a(Sh,{busy:!!Q?.busy,game:O,
fresh:M,disabled:!!(!g||b||le||R||Q?.opening||Q?.missing||Q?.failure||!M&&!Q?.runtime),onSend:te,onStop:o(()=>{_d($)},"onStop"),picker:R||Q?.missing?null:M?a(Wd,{ctx:e,disabled:le||b,onPick:Ce,options:S,
pick:_}):$?a(Dh,{chat:Q,ctx:e,disabled:!Q?.runtime,stored:$}):null,placeholder:b?"hermretro is updating. You can send again in a moment.":le?"Starting the conversation…":Q?.busy?`Reply to ${pe}…`:
We?.placeholder??`Tell ${pe} what to change in ${ye}…`,status:Q?a(Mb,{chat:{...Q,stored:$},onStop:o(()=>{_d($)},"onStop")}):null,ask:ct&&$?a(Rb,{item:ct,stored:$},ct.requestId??"prompt"):We?.ask??null,
review:We?.review??null,stored:$,draftKey:Le??O?.id??null},`composer:${C}`),nt=ie==="new"?f("div",{className:"cs-b-chat cs-b-attract",children:[a(Io,{id:"platformer"},"level"),qe,Pe,a(Ag,{onStart:Z,updating:b,
picker:a(Wd,{ctx:e,onPick:Ce,options:S,pick:_,up:!1})},"new"),a(Tf,{entries:P,onAll:o(we=>v(Gt=>({view:we,seq:(Gt?.seq??0)+1})),"onAll"),onSelect:oe,others:q},"shelf")]}):f("div",{className:"cs-b-chat",
children:[qe,Pe,...We?[f("div",{className:"cs-b-plan",children:[f("div",{className:"cs-b-plan-main",children:[a(xr.Provider,{value:We.view,children:se},"body"),ce]},"main"),We.sheet]},"plan")]:[se,ce]]}),
Ie=ie!=="new"&&Q&&y?.stored===$?a(ug,{chat:Q,onWidth:K,picked:y,stored:$,width:x},`helper:${$}:${y.key}`):null;return a(zt.Provider,{value:Bb(O,Q?.items??[]),children:f("div",{className:"cs-b","data-h\
elper":Ie?"true":void 0,style:Ie?ig(x):void 0,children:[nt,Ie]})})}o(yx,"BuildPage");async function NS(e){if(Kt())throw new Error(Xt);let{data:t}=await It(Xi,{create:!e.studio?.exists},24e4);if(!t?.ok)throw new Error(t?.error||"The profile could not be set up.")}o(NS,"createStudioProf\
ile");var up=null;function mp(e){return up??=NS(e).finally(()=>{up=null}),up}o(mp,"createStudioProfileOnce");var Al=[W,"install"],mi="installStartPending",wx="start_admitted",CS=6e4,BS=new Set(["idle","running","done","failed","cancelled","interrupted"]),nn="The install status could not be confirmed.",RS="Th\
e game tools are being installed.";function ds(e,t=!1){let n=e?.install,r=typeof n?.run_id=="string"&&!!n.run_id.trim();return e?.ok===!0&&BS.has(n?.state)&&(!t||n.state!=="idle")&&(n.worker_left===void 0||
typeof n.worker_left=="boolean")&&(t?r:n.state!=="running"||r)}o(ds,"confirmedInstall");function tn(e){return e.storage.get(mi,null)}o(tn,"pendingStart");function Ax(e){return typeof e?.boot_id=="stri\
ng"&&!!e.boot_id&&Number.isFinite(e.deadline)&&e.deadline>0}o(Ax,"validAdmission");function Kr(e,t){return Ax(e)&&e.boot_id===t?.boot_id&&e.deadline===t?.deadline}o(Kr,"sameAdmission");function fp(e){
return e?.install?.state==="running"||e?.install?.elsewhere===!0||e?.install?.worker_left===!0}o(fp,"installBusy");async function vx(e,t){let n;try{let s={action:"status"};t&&(s.admission=t.admission);
let{data:i}=await It(Tn,s,3e4);if(ds(i))return i;n=i}catch(s){let{message:i,notLoaded:l}=me(s);n={error:i,unsupported:l}}let r=e.getQueryData(Al);return{...r,...n,ok:!1,install:r?.install,code:n?.code,
expired_admission:void 0,unsupported:!!n?.unsupported,error:n?.error||nn}}o(vx,"fetchInstall");function vl(e,t){return e&&t?.ok===!0&&Kr(e.admission,t.expired_admission)}o(vl,"expired");function hp({ctx:e,
enabled:t,polling:n}){let r=De(),s=G(!1),[i,l]=B(null),c=tn(e),d=Ae({queryKey:Al,queryFn:o(()=>vx(r,tn(e)),"queryFn"),enabled:t,refetchInterval:t?w=>{let k=w?.state?w.state.data:w;return tn(e)||k?.ok===
!1||fp(k)?1500:n?5e3:!1}:!1,staleTime:1e3,retry:!1}),p=!d.isError&&ds(d.data),u=fp(d.data),h=c&&!vl(c,d.data),m=i===!0||!!h&&Kr(i,c.admission),g=d.isError?me(d.error).message:d.data?.error,b=h&&(c.error||
nn)||!p&&(g||d.data&&nn)||null,y=!h&&!u&&p;return D(()=>{vl(c,d.data)&&Kr(c.admission,tn(e)?.admission)&&e.storage.set(mi,null)},[e,c,d.data]),{...d,busy:u,canStart:y,start:o(async()=>{if(!t||!y||s.current||
tn(e)||Kt())return null;s.current=!0,l(!0);let w=null;try{let{data:k}=await It(Tn,{action:"prepare_start"},3e4);if(k?.ok!==!0||!Ax(k.admission))return{ok:!1,error:k?.error||nn};if(tn(e)||Kt())return null;
if(e.storage.set(mi,{admission:k.admission}),!Kr(k.admission,tn(e)?.admission))return{ok:!1,error:nn};w=k.admission}catch(k){return{ok:!1,error:me(k).message||nn}}finally{s.current=!1,l(w)}try{let k;try{
k=(await It(Tn,{action:wx,admission:w},CS)).data}catch(N){k={error:me(N).message}}let A=Kr(w,k?.admission)&&ds(k,!0),v=k?.ok===!1&&(Kr(w,k.admission)&&typeof k.code=="string"&&!!k.code&&k.code!=="UNAV\
AILABLE"||k.error===`Unknown action '${wx}'.`);if(!Kr(w,tn(e)?.admission))return null;if(A){if(await r.cancelQueries({queryKey:Al}),!Kr(w,tn(e)?.admission))return null;r.setQueryData(Al,k)}if(A||v)e.storage.
set(mi,null);else{let N=k?.error||nn;e.storage.set(mi,{admission:w,error:N}),k={...k,ok:!1,code:"UNAVAILABLE",error:N}}return d.refetch?.(),k}finally{l(k=>k===w?null:k)}},"start"),starting:m,unavailable:b,
confirmIdle:o(async()=>{let w=tn(e),k=await vx(r,w),A=tn(e);return s.current||fp(k)?RS:w&&!vl(w,k)||A&&!vl(A,k)?A?.error||w?.error||nn:ds(k)?null:k.error},"confirmIdle"),updateBlock:b||(p?null:nn)}}o(
hp,"useInstall");function MS(e){if(!e)return{ok:!1,label:"Unknown"};let t=parseInt(String(e.required??"22"),10)||22,n=parseInt(String(e.version??"").replace(/^v/i,""),10);return{ok:!!e.found&&Number.isFinite(n)&&n>=t,
required:t,version:e.found?e.version:null}}o(MS,"nodeState");var kx=["firmware","devmode","devicecli","hardware"],TS=["profile","toolchain",...kx],PS={profile:"Create the hermretro profile",toolchain:"\
Install the game toolchain",firmware:"Update your Chromatic",devmode:"Activate Developer Mode",devicecli:"Install ModRetro's device software",hardware:"Turn on hardware tools"},ps={firmware:"firmwareD\
one",devmode:"devmodeDone"};function fi(e){let[t,n]=B(()=>({...$e(e,"setup",{})??{}}));return[t,o(s=>n(i=>{let l={...i,...s};return Ne(e,"setup",l),l}),"update")]}o(fi,"useSetupMemory");function _S(e,t){
let n=t.data,r=e.engine??{};if(t.isError||n&&!n.ok)return"error";if(!n)return"checking";let s=r.verified===!1&&!e.restart_needed;return(n.missing_required??[]).length||!r.present||s?"todo":"done"}o(_S,
"toolchainState");function hi({backend:e,status:t,doctor:n,memory:r}){let s=e==="ok"?t.data:null,i=s?.deps?.device_cli,l={profile:s?!s.profile||s.profile.is_studio&&s.profile.studio?.claude_login?.signed_in!==
!1?"done":"todo":"waiting",toolchain:s?MS(s.node).ok?_S(s,n):"blocked":"waiting",firmware:r.firmwareDone?"done":"todo",devmode:r.devmodeDone?"done":"todo",devicecli:i?i.state==="installed"||i.state===
"bundled"?"done":i.state==="unsupported"?"blocked":"todo":"waiting",hardware:s?s.hardware_enabled?"done":"todo":"waiting"};return TS.map(c=>({id:c,title:PS[c],hardware:kx.includes(c),manual:c in ps,state:l[c],
complete:l[c]==="done"}))}o(hi,"computeSteps");var us={profile:"Studio profile",toolchain:"Game toolchain",firmware:"Firmware",devmode:"Developer Mode",devicecli:"Device software",hardware:"Hardware t\
ools"};var IS=66e4;function DS(e,t){return e.id==="profile"&&!!t?.is_studio&&t.studio?.claude_login?.signed_in===!1}o(DS,"needsClaude");function OS(e){return e?.ok?e.claude_login?.via==="token"?"Claude is st\
ill not signed in: the studio's CLAUDE_CODE_OAUTH_TOKEN is used first, and it does not work.":"Claude is still not signed in.":e?.error||"The Claude sign-in did not finish."}o(OS,"signInError");function gp({
canUseBackend:e,ready:t,scope:n,onSignedIn:r}){let[s,i]=B([]),l=G(null);ue(()=>(l.current={scope:n,onSignedIn:r},()=>{l.current=null}));let c=s.includes(n);return{working:c,disabled:c||!t,signIn:o(async()=>{
if(!e())return;let p=n;i(u=>[...u,p]);try{let u=await ut(km,{},IS);if(u?.claude_login?.signed_in!==!0)throw new Error(OS(u));let h=l.current;if(h?.scope!==p)return;I.notify({kind:"success",message:"Si\
gned in to Claude"}),await h.onSignedIn()}catch(u){l.current?.scope===p&&I.notify({kind:"error",message:Je(u,"sign in to Claude")})}finally{i(u=>u.filter(h=>h!==p))}},"signIn")}}o(gp,"useClaudeSignIn");
function GS(e,t,n){return t?{text:n.working?"Waiting for the Claude sign-in…":`${us[e.id]} needs attention: Claude is not signed in.`,button:{disabled:n.disabled,onClick:o(()=>{n.signIn()},"onClick"),
children:"Sign in to Claude"}}:{text:`${us[e.id]} needs attention: ${e.title.toLowerCase()} again to keep building games.`,button:{onClick:o(()=>I.navigate(No),"onClick"),children:"Repair"}}}o(GS,"ban\
nerParts");function bp({step:e,profile:t,signIn:n}){let{text:r,button:s}=GS(e,DS(e,t),n);return f("div",{className:"cs-repair",role:"status",children:[a(L,{name:"warning",size:14}),a("span",{children:r}),
a(z,{...s,size:"sm",variant:"outline"})]})}o(bp,"RepairBanner");var Sx=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAAPAAAAEGCAMAAABsN+gQAAABIFBMVEUJFSuaoJ8NFjA1WJyk2LY2WJvRoY1qlJU1VphobXOX","bG/y7NFTbZHko2bazqc3Wpj+xnE0TF5KZa4fLFVCZrNDZ7iJbYUjL2hOcc2WhXgVVmy\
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
0/1stFPhiqegsylb0tIZma1dHRROI","J8Di4RjRUs3azMwdzT0rjhqGN76rlMQTIE/P5HBT4p/mCzubG82cviCsmEo+OefBvAFV963KDkTfqQAAAABJRU5ErkJggg=="].join("");var kl=["Downloading and checking the new version","Loading it into the hermretro profile","Refreshing this page"],Nr="update",rn="updatePending",FS=3e5;function Qt(e,t,n,r){return e.route?I.requestProfile(
e.route,t,n,r):I.request(t,n,r)}o(Qt,"requestOn");async function xp(e){let t=e?.linked?null:e?.profile??null;if(!t)return null;let n=null;try{n=I.state.profile?.get?.()??null}catch{n=null}if(t===n)return{
route:null,profile:t};if(typeof I.profileRoutes!="function"||typeof I.requestProfile!="function")return null;let s=(await I.profileRoutes().catch(()=>[])??[]).find(i=>He(i)===t);return s?{route:s,profile:t}:
null}o(xp,"installTarget");async function Sl(e=!1){let t=Oe(),n=pt();if(n)return{route:n.route,profile:Ke,owner:t};if(typeof I.profileRoutes!="function"||typeof I.requestProfile!="function"){if(e)throw new Error(
"this Hermes cannot reach the hermretro profile from here");return null}let s=(await I.profileRoutes()??[]).find(i=>He(i)===Ke&&(i.connectionId??"local")===(t.connectionId??"local"));if(s)return{route:s,
profile:Ke,owner:t};if(e)throw new Error("the hermretro profile is not reachable right now");return null}o(Sl,"studioReloadTarget");var LS=new Set(["starting","working","waiting","streaming"]);async function on(e){
if(!e)return[];let t=await Qt(e,"session.active_list",{},15e3);if(!Array.isArray(t?.sessions))throw new Error("The studio could not confirm active chats.");return t.sessions.filter(n=>LS.has(n?.status)).
map(n=>String(n.title||n.preview||"a chat").trim())}o(on,"busyChats");function ms(e,t="update"){let n=e.slice(0,2).map(r=>`"${r}"`).join(" and ");return e.length===1?`A game is being built in ${n}. Yo\
u can ${t} when it finishes.`:`Games are being built in ${e.length} chats (${n}${e.length>2?"…":""}). You can ${t} when they finish.`}o(ms,"busySentence");function Kx(e){return(Array.isArray(e?.plugins)?
e.plugins:[]).find(n=>n?.name===W||n?.key===W)??null}o(Kx,"pluginRow");async function El(){let e=globalThis.window?.hermesDesktop?.reconcileDesktopPlugins;if(typeof e!="function")return!1;try{return await e(),
!0}catch{return!1}}o(El,"refreshDesktopHalf");async function zS(e){if(e.owner&&e.owner!==Oe())return!1;let t=e.route;if(!t?.connectionId){let s=e.owner;if(!s||typeof I.profileRoutes!="function")return!1;
let i=He(t)??e.profile??s.profile;if(t=(await I.profileRoutes())?.find(c=>c.connectionId===(s.connectionId??"local")&&He(c)===i),!t||s!==Oe())return!1}let n=o(s=>I.requestProfile(t,"plugins.manage",{action:"\
toggle",name:W,enable:s},6e4),"toggle");await n(!1).catch(()=>null);let r=null;for(let s=0;s<2&&!r?.ok;s+=1)r=await n(!0).catch(()=>null);if(!r?.ok)throw new Error("hermretro could not be switched bac\
k on in the hermretro profile.");return!!r.gateway_reloaded&&!r.restart_required}o(zS,"reloadStudio");async function Nx({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:s=o(()=>{},"onWaiting"),
waitMs:i=2e3,checkTries:l=5}){if(e&&t.profile===Ke&&e.profile!==Ke){let d=await r();if(d)return{ok:!1,error:d};let p;try{p=await Qt(e,Xi,{},24e4)}catch(u){p={ok:!1,error:String(u?.message??u)}}if(!p?.
ok)return{ok:!1,error:`the hermretro profile's settings were not updated (${p?.error??"no answer"})`}}for(let d=0;;){let p;try{p=await n(),d=0}catch(u){if(d+=1,d>=l)return{ok:!1,error:`Could not check\
 whether a game is being built (${String(u?.message??u)})`};p=null}if(p&&!p.length)break;p&&s(p),await new Promise(u=>globalThis.setTimeout(u,i))}s(null);let c=await r();if(c)return{ok:!1,error:c};try{
return{ok:!0,reloaded:await zS(t)}}catch(d){return{ok:!1,error:String(d?.message??d)}}}o(Nx,"loadIntoStudio");async function Kl({install:e,studio:t,options:n={},resume:r=!1,busy:s=o(async()=>[],"busy"),
confirmInstallIdle:i,onStep:l=o(()=>{},"onStep"),onWaiting:c=o(()=>{},"onWaiting"),installed:d=o(()=>{},"installed"),refused:p=o(()=>{},"refused"),remember:u=o(()=>{},"remember"),waitMs:h=2e3,checkTries:m=5}){
let g;try{g=await s()}catch(w){return{kind:"failed",error:`Could not check whether a game is being built (${String(w?.message??w)})`}}if(g.length)return{kind:"busy",chats:g};let b=await i();if(b)return{
kind:"failed",error:b};l(0),d();let y=o(w=>(r||p(),w),"refuse"),x;try{x=await Qt(e,"plugins.manage",{action:"update",name:W,...n},FS)}catch(w){let k=String(w?.message??w??"The update did not finish.");
return typeof w?.code=="number"?y({kind:"failed",error:k}):{kind:"partial",error:`Hermes's answer was lost (${k}), so the update may not have finished`}}if(x?.scan_blocked){let w=Array.isArray(x.scan_findings)?
x.scan_findings:[];return y(x.scan_verdict==="caution"&&!n.force?{kind:"review",findings:w,lines:[],retry:{...n,force:!0}}:{kind:"blocked",error:`Hermes's security check stopped this version (${x.scan_verdict??
"blocked"}).`})}if(x?.consent_required)return y(n.accept_capabilities?{kind:"failed",error:x.error??"Hermes did not apply the update."}:{kind:"review",findings:[],lines:Array.isArray(x.delta_lines)?x.
delta_lines:[],retry:{...n,accept_capabilities:!0}});if(!x?.ok)return y({kind:"failed",error:x?.error??"The update did not finish."});if(x.unchanged&&!r)return y({kind:"current"});let K=!!x.restart_required;
if(l(1),t&&t.profile!==e.profile){let w=await Nx({install:e,studio:t,busy:s,confirmInstallIdle:i,onWaiting:c,waitMs:h,checkTries:m});if(!w.ok)return{kind:"partial",error:w.error};K=!w.reloaded||K}return l(
2),u({result:"updated",restart:K,at:Date.now()}),{kind:"updated",restart:K,pageRefreshed:await El()}}o(Kl,"runUpdate");async function Nl({install:e,studio:t,busy:n=o(async()=>[],"busy"),confirmInstallIdle:r,
loadedNow:s=o(()=>{},"loadedNow"),onWaiting:i,waitMs:l,checkTries:c}){let d;try{d=await n()}catch(u){return{kind:"failed",error:`Could not check whether a game is being built (${String(u?.message??u)}\
)`}}if(d.length)return{kind:"busy",chats:d};let p=await Nx({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:i,waitMs:l,checkTries:c});return p.ok?p.reloaded?(s(),{kind:"reloaded",pageRefreshed:await El()}):
{kind:"restart"}:{kind:"failed",error:p.error}}o(Nl,"runReload");var fs="Restart Hermes to load the updated plugin.";function jS(e){if(e?.ok===!0)return e;throw Object.assign(new Error(e?.error||"HermRetro could not confirm setup."),{answered:e?.ok===!1,code:e?.code,
browser:e?.browser,source:e?.source})}o(jS,"requireAnswer");function po({owner:e,route:t,revision:n}){return e===Oe()&&pn(e,t,n)}o(po,"bindingCurrent");function hs(e){return e?.state==="repair_profile"||
e?.profile_state==="owned"&&!e.studio_route&&["installing","verify","connect","repair"].includes(e.state)}o(hs,"repairable");async function US(e,t,n={},r=6e4){let{route:s}=e,i=o(()=>po(e),"current");if(!i())
throw new Error("The studio connection changed.");let l=s?await I.requestProfile(s,t,n,r):await I.request(t,n,r);if(!i())throw new Error("The studio connection changed.");return l}o(US,"readAt");async function st(e,t,n,r){
return jS(await US(e,t,n,r))}o(st,"requestAt");async function Cl(e){return!!(await st(e,At,{sync:!1})).restart_needed}o(Cl,"restartNeeded");async function Bl(e){let t=_t.get(),n={owner:e,revision:t,route:null},
r;try{if(r=await st(n,Mn),r.studio_route||["welcome","conflict"].includes(r.state))return{...n,data:r}}catch(c){if(!me(c).notLoaded)throw c}let i=((typeof I.profileRoutes=="function"?await I.profileRoutes():
[])??[]).filter(c=>!c?.connectionId||c.connectionId===(e.connectionId??"local")).sort((c,d)=>+(He(d)===Ke)-+(He(c)===Ke)),l=!1;for(let c of i){if(r&&He(c)!==Ke)continue;let d={owner:e,revision:t,route:c},
p;try{p=await st(d,Mn)}catch(u){if(me(u).notLoaded)continue;throw u}if(!(r&&p.installation!==r.installation)){if(p.studio_route||!r)return{...d,data:p,stale:!p.studio_route&&He(c)===Ke};l||=p.session===
r.session}}if(r)return{...n,data:r,stale:l};for(let c of[...i.filter(d=>He(d)===Ke),null,...i.filter(d=>He(d)!==Ke)]){let d={owner:e,revision:t,route:c};try{let p=await st(d,At,{sync:!1});if(p.plugin?.
id==="hermretro"){let u=He(c)??p.profile?.name??e.profile,h=i.find(m=>m.connectionId===(e.connectionId??"local")&&m.targetProfile===u&&m.profile===(c?.profile??e.profile));return{...d,activationRoute:h,
data:{state:"legacy",status:p}}}}catch(p){if(!me(p).notLoaded)throw p}}throw new Error("Reconnect to a gateway with the current HermRetro plugin.")}o(Bl,"readFirstRun");async function WS(e){let{status:t}=e.data,n=He(e.route)??e.owner.profile;if(t.profile?.studio?.exists&&!t.profile?.is_studio&&n!==Ke)throw new Error("Reconnect the hermretro profile before loading the\
 update.");let r=e.activationRoute;if(!r)throw new Error(fs);let s={profile:n,route:r},i=await Nl({install:null,studio:s,busy:o(()=>on(s),"busy"),loadedNow:o(()=>{if(!po(e))throw new Error("The studio\
 connection changed.")},"loadedNow"),confirmInstallIdle:o(async()=>{let l=await st({...e,route:r},Tn,{action:"status"});return ds(l)?l.install.state==="running"||l.install.elsewhere||l.install.worker_left?
"The game tools are being installed.":null:nn},"confirmInstallIdle")});if(i.kind==="busy")throw new Error(ms(i.chats,"reload"));if(i.kind==="failed")throw new Error(i.error);if(i.kind==="restart")throw new Error(
fs)}o(WS,"activate");function Cx({binding:e,reload:t}){let[n,r]=B(!1),[s,i]=B(""),l=o(async()=>{r(!0);try{await WS(e),po(e)&&t()}catch(c){po(e)&&i(c.message)}finally{r(!1)}},"load");return f("section",
{className:"cs-fr-state",children:[a("h2",{children:"Load the current HermRetro plugin"}),s&&a("p",{role:"alert",children:s}),e?.data.status.restart_needed&&a("button",{disabled:n,onClick:l,children:"\
Load updated plugin"}),a("button",{disabled:n,onClick:o(()=>I.navigate(Co),"onClick"),children:"Open plugin settings"}),a("button",{disabled:n,onClick:t,children:"Check again"})]})}o(Cx,"LegacyGateway");function Rl({row:e,keys:t,setKeys:n,busy:r,onSave:s}){return f("form",{className:"cs-fr-key",onSubmit:o(i=>{i.preventDefault(),s()},"onSubmit"),children:[...e.keys.map(i=>a("input",{type:"password",autoComplete:"\
off",placeholder:i,"aria-label":i,disabled:r,value:t[i]??"",onChange:o(l=>n({...t,[i]:l.target.value}),"onChange")},i)),a("button",{type:"submit",disabled:r||!e.keys.some(i=>t[i]?.trim()),children:"Sa\
ve"})]})}o(Rl,"ImageKeyForm");function gi({id:e,label:t}){let n=Wa(e);return n?f("span",{className:"cs-fr-logo","aria-hidden":!0,children:[a("img",{alt:"",src:n.light}),a("img",{alt:"",src:n.dark})]}):a("b",{"aria-hidden":!0,children:t.
slice(0,1)})}o(gi,"ProviderLogo");var Kn=o(e=>e.status==="ready","readyImage"),Ml=o(e=>e.price?`${e.label} · ${e.price}`:e.label,"pricedModel"),Bx=o(e=>e.default??e.models[0]?.id??"","defaultModel");function Tl({request:e,ready:t=!0,
fallback:n=!0}){let[r,s]=B(null),[i,l]=B(null),[c,d]=B(null),[p,u]=B(""),[h,m]=B(null),[g,b]=B({}),[y,x]=B(""),[K,w]=B(!1),[k,A]=B(0),v=G(null);D(()=>{if(!t)return;let S=!0;return s(null),l(null),m(null),
b({}),x(""),e("image_options").then(_=>{S&&(v.current=_.selected,s(_.providers),l((_.providers.find(R=>R.id===_.selected.provider&&Kn(R))??(n?_.providers.find(Kn):null))?.id??null))},_=>{S&&x(_.message)}),
()=>{S=!1}},[e,k,t]),D(()=>{if(!i)return;let S=!0;return d(null),u(""),e("image_models",{provider:i}).then(_=>{if(!S)return;let R=v.current.provider===i&&_.models.some(P=>P.id===v.current.model);d(_.models),
u(R?v.current.model:Bx(_))},_=>{S&&x(_.message)}),()=>{S=!1}},[e,i]);let N=o(async S=>{w(!0),x("");try{return await S()}catch(_){x(_.message)}finally{w(!1)}},"run"),T=o(async(S,_,R=e)=>{await R("image\
_select",{provider:S,model:_}),v.current={provider:S,model:_}},"select"),C=o((S,_=e)=>N(async()=>{let R;for(let M of S.keys)g[M]?.trim()&&(R=await _("image_key",{provider:S.id,name:M,value:g[M]}));if(!R)
return!1;s(R.providers),b({});let P=R.providers.some(M=>M.id===S.id&&Kn(M));return P&&m(null),P}),"saveKeys"),E=r?.find(S=>S.id===i);return{rows:r,picked:i,setPicked:l,models:c,model:p,setModel:u,adding:h,
setAdding:m,keys:g,setKeys:b,error:y,busy:K,run:N,saveKeys:C,chosen:E,others:(r??[]).filter(S=>S!==E),reload:o(()=>A(S=>S+1),"reload"),choose:o(S=>N(async()=>{await T(i,S),u(S)}),"choose"),use:o((S,_=e)=>N(
async()=>(await T(S,Bx(await _("image_models",{provider:S})),_),l(S),!0)),"use")}}o(Tl,"useImagePicker");function Pl({request:e,read:t,onDone:n,onCancel:r}){to(t);let[s,i]=B(!1),{rows:l,picked:c,setPicked:d,models:p,model:u,setModel:h,adding:m,setAdding:g,keys:b,setKeys:y,error:x,busy:K,run:w,saveKeys:k,
chosen:A,others:v,reload:N}=Tl({request:e}),T=o(S=>Kn(S)?a("button",{type:"button",disabled:K,onClick:o(()=>d(S.id),"onClick"),children:"Use"}):f("span",{children:[!!S.keys.length&&m!==S.id&&a("button",
{type:"button",disabled:K,onClick:o(()=>{y({}),g(S.id)},"onClick"),children:"Add key"}),S.status==="needs_sign_in"&&a("button",{type:"button",onClick:o(()=>I.navigate(Yi),"onClick"),children:"Sign in"})]}),
"actions"),C=o(S=>[f("div",{className:"cs-fr-row cs-fr-act",children:[a(gi,{id:S.id,label:S.label}),a("strong",{children:S.label}),T(S)]},S.id),m===S.id&&a(Rl,{row:S,keys:b,setKeys:y,busy:K,onSave:o(async()=>{
await k(S)&&d(S.id)},"onSave")},`${S.id}-key`)],"line"),E=o((S,_)=>_.length?[a("div",{className:"cs-fr-group",children:S},S),..._.flatMap(C)]:[],"group");return f("section",{className:"cs-fr-providers",
"aria-label":"Image generation",children:[f("div",{className:"cs-fr-list-head",children:[a("h2",{children:"Image generation"}),l&&a("span",{children:`${l.filter(Kn).length} ready`})]}),!l&&!x&&a(je,{quiet:!0,
children:"Finding image providers…"}),A&&f("div",{className:"cs-fr-one",children:[a(gi,{id:A.id,label:A.label}),f("div",{children:[a("strong",{children:A.label}),a("small",{children:"Ready"})]}),a("\
select",{"aria-label":"Model",disabled:K||!p,value:u,onChange:o(S=>h(S.target.value),"onChange"),children:(p??[]).map(S=>a("option",{value:S.id,children:Ml(S)},S.id))})]}),A&&!!v.length&&f("button",{type:"\
button",className:"cs-fr-toggle","aria-expanded":s,onClick:o(()=>i(!s),"onClick"),children:[a("span",{children:"Other providers"}),a("span",{children:`${v.length} ${s?"⌄":"›"}`})]}),l&&(s||!A)&&a(
"div",{children:[...E("Ready",v.filter(Kn)),...E("Needs setup",v.filter(S=>!Kn(S)))]}),x&&a("p",{role:"alert",children:x}),f("div",{className:"cs-fr-actions",children:[a("button",{type:"button",className:"\
cs-fr-primary",disabled:K||!A||!u,onClick:o(()=>{w(async()=>{await e("image_select",{provider:c,model:u}),n()})},"onClick"),children:r?"Save":"Continue"}),x&&a("button",{type:"button",disabled:K,onClick:N,
children:"Refresh"}),r?a("button",{type:"button",disabled:K,onClick:r,children:"Cancel"}):a("button",{type:"button",disabled:K,onClick:o(()=>{w(async()=>{await e("skip_image"),n()})},"onClick"),children:"\
Skip for now"})]})]})}o(Pl,"ImagePicker");var yp={api_key:"API key",token:"API token",shared_oauth:"Shared sign-in",sign_in:"Browser sign-in",unavailable:"Unavailable"},wp=o(e=>`${yp[e.kind]} · ${e.profile}`,"sourceLabel"),_l=o((e,t)=>e.length?
["Import",t.length||null,t.length===1?"provider":"providers"].filter(Boolean).join(" "):"Continue","importLabel"),Rx=o((e,t)=>{Promise.resolve().then(()=>e("skip_providers",{visit:t})).catch(()=>{})},
"leave");function Il({request:e,restartNeeded:t,onDone:n,ready:r=!0,skipOnLeave:s=!1}){let[i,l]=B(null),[c,d]=B({}),[p,u]=B({}),[h,m]=B(null),[g,b]=B(""),[y,x]=B(""),[K,w]=B(!1),[k,A]=B(0),[v,N]=B(null),
[T,C]=B(!1),[E,S]=B(!1),_=G(null);D(()=>{if(!r)return;let j=!0;return l(null),d({}),u({}),b(""),N(null),x(""),C(!1),S(!1),t().then(H=>{if(H)throw new Error(fs);return j&&e("manage_providers")}).then(H=>{
if(H){if(!H.visit)throw new Error(fs);if(!j){s&&Rx(e,H.visit);return}return _.current=H.visit,C(!0),e("discover_providers",{visit:H.visit}).then(q=>{j&&(m(q.model_revision),l(q.providers))})}}).catch(
H=>{j&&x(H.message)}),()=>{j=!1,s&&_.current&&Rx(e,_.current),_.current=null}},[e,k,r]);let R=o(j=>j.sources.find(H=>H.id===p[j.provider])??j.sources.find(H=>H.kind!=="unavailable")??j.sources[0],"sou\
rceFor"),P=(i??[]).filter(j=>c[j.provider]).map(R).filter(j=>j.kind!=="unavailable"),M=P.flatMap(j=>j.models.map(H=>({source:j.id,model:H}))),O=M.find(j=>JSON.stringify(j)===g),F=o(async j=>{let H=_.current;
if(H){w(!0),x("");try{j==="skip_providers"?await e(j,{visit:H}):await e(j,{visit:H,source:v?.source,sources:P.map(q=>q.id),default_model:O?{...O,revision:h}:null},j==="provider_sign_in"?315e3:void 0),
_.current===H&&(_.current=null,C(!1)),n()}catch(q){x(q.message),N(q.code==="SIGN_IN_REQUIRED"?q:null),q.code==="PROVIDERS_REOPENED"&&S(!0)}finally{w(!1)}}},"perform"),U=o(()=>{N(null),E||x("")},"revis\
e");return{rows:i,picked:c,model:g,setModel:b,error:y,busy:K,login:v,opened:T,sourceFor:R,selected:P,opts:M,choice:O,perform:F,toggle:o(j=>{U(),d({...c,[j]:!c[j]})},"toggle"),pickSource:o((j,H)=>{U(),
u({...p,[j]:H})},"pickSource"),reload:o(()=>{U(),A(j=>j+1)},"reload")}}o(Il,"useProviderPicker");function Dl({request:e,read:t,restartNeeded:n,onDone:r,skipOnLeave:s}){to(t);let[i,l]=B(""),{rows:c,picked:d,model:p,setModel:u,error:h,busy:m,login:g,sourceFor:b,selected:y,opts:x,choice:K,perform:w,
toggle:k,pickSource:A,reload:v,opened:N}=Il({request:e,restartNeeded:n,onDone:r,skipOnLeave:s}),T=(c??[]).filter(C=>C.label.toLowerCase().includes(i.trim().toLowerCase()));return f("section",{className:"\
cs-fr-providers","aria-label":"Model providers",children:[f("div",{className:"cs-fr-list-head",children:[a("h2",{children:"Model providers"}),c&&a("span",{children:`${c.length} found`})]}),c?.length>6&&
a("input",{type:"search",placeholder:"Find a provider…","aria-label":"Find a provider",value:i,onChange:o(C=>l(C.target.value),"onChange")}),a("div",{className:"cs-fr-list",children:T.map(C=>{let E=b(
C),S=!!d[C.provider];return f("div",{className:"cs-fr-row","data-picked":S||void 0,children:[a(gi,{id:C.provider,label:C.label}),f("div",{children:[a("strong",{children:C.label}),C.sources.length>1?a(
"select",{"aria-label":`Source for ${C.label}`,disabled:m,value:E.id,onChange:o(_=>A(C.provider,_.target.value),"onChange"),children:C.sources.map(_=>a("option",{value:_.id,children:_.profile},_.id))}):
a("small",{children:E.profile})]}),a("small",{title:E.reason||void 0,children:yp[E.kind]}),a("button",{type:"button",disabled:m||E.kind==="unavailable","aria-label":`${S?"Remove":"Add"} ${C.label}`,"a\
ria-pressed":S,onClick:o(()=>k(C.provider),"onClick"),children:E.kind==="unavailable"?"–":S?"✓":"+"})]},C.provider)})}),c&&!T.length&&a("p",{children:c.length?"No matching providers":"No provider \
connections found"}),!c&&!h&&a("p",{role:"status",children:"Finding providers…"}),!!x.length&&f("label",{className:"cs-fr-model",children:["Default model",f("select",{value:K?p:"",disabled:m,onChange:o(
C=>u(C.target.value),"onChange"),children:[a("option",{value:"",children:"Choose a model"}),...x.map(C=>a("option",{value:JSON.stringify(C),children:C.model},JSON.stringify(C)))]})]}),h&&a("p",{role:"\
alert",children:h}),f("div",{className:"cs-fr-actions",children:[g?.browser&&a("button",{type:"button",disabled:m||!N,onClick:o(()=>{w("provider_sign_in")},"onClick"),children:"Sign in"}),c&&a("button",
{type:"button",className:"cs-fr-primary",disabled:m||!N||c.length>0&&!y.length,onClick:o(()=>{w("import_providers")},"onClick"),children:_l(c,y)}),h&&a("button",{type:"button",disabled:m,onClick:v,children:"\
Refresh"}),a("button",{type:"button",disabled:m||!N,onClick:o(()=>{w("skip_providers")},"onClick"),children:"Skip for now"})]})]})}o(Dl,"ProviderPicker");var bi=`.cs-pad.cs-fr-pad{padding:0;gap:0;min-height:100%}.cs-fr{color:var(--ui-text-primary);container-type:inline-size;display:flex;flex:1;min-height:min(530px,100dvh);isolation:isolate}.cs-fr-manua\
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
@media(prefers-reduced-motion:reduce){.cs-fr-ready{animation:none}}`;var $S=[["Studio profile","Create the hermretro profile in Hermes with its game-making skills. New Game opens after setup."],["Game tools","GB Studio, GBVM and GBDK build your games. uv installs Pytho\
n, PyBoy and Pillow for playtesting."],["Model providers","Choose connections from your other Hermes profiles, or skip this step."],["Image generation","Choose an image provider for painted art, or sk\
ip this step."]],qS={cli:"GB Studio",gbdk:"GBDK",uv:"uv",emulator:"Python and the emulator"},Mx={profile:"Preparing the studio profile…",checking:"Checking HermRetro…",connect:"Connecting to the s\
tudio…",offline:"Reconnect to Hermes to continue.",conflict:"A different profile already uses the name hermretro.",repair_profile:"The HermRetro studio profile needs repair."};function HS({manifest:e,
begin:t,busy:n}){return f("div",{className:"cs-fr-intro",children:[...$S.map(([r,s])=>f("section",{children:[a("h2",{children:r}),a("p",{children:s})]},r)),f("div",{className:"cs-fr-spec",children:[e&&
a("span",{children:`${Et(e.bytes,{approx:!0})} download · ${Et(e.disk_bytes,{approx:!0})} on disk`}),a("button",{className:"cs-fr-primary",disabled:n,onClick:t,children:"Setup HermRetro"})]})]})}o(HS,
"Welcome");function vp({flow:e}){let[t,n]=B(!1),[r,s]=B(""),i=o(async m=>{if(!t){n(!0),s("");try{await m(),e.reload()}catch(g){s(g.message)}finally{n(!1)}}},"act"),{state:l,data:c,progress:d}=e,p=Number.
isFinite(d?.fraction)?Math.round(d.fraction*100):null,u=l==="installing",h=l==="arrival";return l==="checking"?f("main",{className:"cs-fr","data-scene":l,children:[a("style",{children:bi}),a(je,{quiet:!0,
children:Mx.checking})]}):f("main",{className:"cs-fr","data-scene":l,style:u&&p!==null?{"--cs-fr-veil":String(1-.28*Math.min(100,Math.max(0,p))/100)}:void 0,children:[a("style",{children:bi}),a(Io,{id:"\
platformer"}),h?a("h1",{className:"cs-fr-ready","data-at-flat":"arrival",children:"HermRetro is ready"}):f("div",{className:"cs-fr-manual",children:[f("h1",{className:"cs-fr-title",children:["Setup ",
a("span",{role:"img","aria-label":"HermRetro",style:{maskImage:`url("${Ex}")`}})]}),f("div",{className:"cs-fr-columns",children:[a("img",{src:Sx,alt:"",className:"cs-fr-cart"}),l==="welcome"?a(HS,{manifest:c.
manifest,busy:t,begin:o(()=>i(()=>e.request("begin")),"begin")}):l==="legacy"?a(Cx,{binding:e.binding,reload:e.reload}):u&&c.provider_decision==="pending"?a(Dl,{request:e.request,read:e.read,restartNeeded:e.
restartNeeded,onDone:e.reload},c.session):u&&c.image_decision==="pending"?a(Pl,{request:e.request,read:e.read,onDone:e.reload},c.session):f("section",{className:"cs-fr-state",children:[a("h2",{role:"s\
tatus",children:Mx[l]??(u?"Game tools":"Setup unavailable")}),(l==="error"||r)&&a("p",{role:"alert",children:r||e.error}),u&&!e.retry&&a("p",{children:d?.state==="done"?"Verifying your studio…":"Pre\
paring your game tools…"}),hs(c)&&a("button",{disabled:t,onClick:o(()=>i(()=>e.request("repair_profile",{},24e4)),"onClick"),children:"Repair studio profile"}),l==="conflict"&&c.adoptable&&a("button",
{disabled:t,onClick:o(()=>i(e.adopt),"onClick"),children:"Use this profile"}),["error","offline","conflict"].includes(l)&&a("button",{onClick:e.reload,children:"Check again"})]})]}),r&&l!=="error"&&a(
"p",{role:"alert",children:r}),u&&f("footer",{className:"cs-fr-progress",children:[f("div",{children:[a("span",{role:"status",children:e.retry?d.error||"Installation paused":d.current?`Installing ${qS[d.
current]??d.current}`:d.state==="done"?"Game tools installed":"Installing game tools"}),a("b",{children:p===null?"":`${p}%`}),a("progress",{max:100,value:p??void 0,"aria-label":"Game tools installed"})]}),
e.retry?a("button",{disabled:t,onClick:o(()=>i(()=>e.request("retry_install")),"onClick"),children:"Resume install"}):d.state==="running"&&d.run_id===c.operation&&a("button",{disabled:t||!!d.cancel_requested_at,
onClick:o(()=>i(e.cancel),"onClick"),children:"Pause"})]})]})]})}o(vp,"FirstRunScreen");var YS=new Set(["failed","cancelled","interrupted"]),Tx="Restart Hermes to finish.",Px=o(e=>e.provider_decision==="pending"||e.image_decision==="pending","stepPending"),QS={state:"checking"},gs=null;function Ap(){
let e=ee(I.state.gateway),t=ee(_t),n=ee(ra),r=G(null),[s,i]=B(null),[l,c]=B(0),d=Se(()=>c(k=>k+1),[]),p=Se(async(k,A={},v)=>{let N=r.current;if(!N||N.owner!==n)throw new Error("Reconnect to the curren\
t studio.");let{session:T,operation:C,snapshot:E}=N.data;if(k==="maintain"&&(!N.data.studio_route||!N.data.completed||(await on(N)).length))throw Object.assign(new Error("The studio is in use."),{code:"\
STUDIO_BUSY"});return st(N,Mn,{session:T,operation:C,snapshot:E,...A,action:k},v)},[n]),u=Se(async()=>{if(r.current?.owner!==n)throw new Error("Reconnect to the current studio.");return Cl(r.current)},
[n]),h=G(null),m=G(null),g=G(null);D(()=>{let k=!0,A,v,N=o(E=>{k&&i({owner:n,revision:t,...E})},"publish"),T=o(E=>{k&&(A=setTimeout(C,E))},"later");async function C(){let E=!1;try{let S=v?{...v,data:await st(
v,Mn)}:await Bl(n);if(!k)return;if(v){let F=v.data;if(S.data.state===F.state&&S.data.snapshot===F.snapshot&&S.data.session===F.session&&S.data.operation===F.operation){N({state:"error",data:S.data,error:"\
Studio verification could not be confirmed."}),T(4e3);return}v=null}r.current=S;let _=S.data,R=_.state;if((R!=="ready"||!_.studio_route)&&(gs=null),R==="ready"&&_.studio_route){h.current===_.session&&
g.current!==_.session?(N({data:_,state:"arrival"}),A=setTimeout(()=>{g.current=_.session,T(0)},7500)):(gs={owner:n,revision:t,data:_},N({data:_,state:R,arrived:g.current===_.session}),T(3e4));return}if([
"welcome","conflict","legacy","repair_profile"].includes(R)){N({data:_,state:R,shown:S}),T(4e3);return}if(!_.completed&&_.session&&_.provider_decision!=="legacy"&&(h.current=_.session),R==="recover"||
R==="installing"&&_.profile_state==="missing"){N({data:_,state:"profile"}),await p("profile"),T(0);return}if(R==="verify"||R==="connect"){if(S.stale){N({data:_,state:"error",error:Tx}),T(1800);return}
N({data:_,state:"connect"}),_.studio_route&&(E=!0,await p("verify")),T(_.studio_route?0:1800);return}if(!["installing","repair"].includes(R))throw new Error("Reconnect to the updated HermRetro plugin.");
let P=(await st(S,Tn,{action:"status"})).install;if(!k)return;if(!P||typeof P.state!="string")throw new Error("The installer could not be reached.");let M=P.state==="running"||P.elsewhere||P.worker_left;
if(!M&&R==="repair"&&!_.repair_paused&&m.current!==_.operation){m.current=_.operation;let F=await p("retry_install",{automatic:!0});m.current=F.operation??_.operation,T(0);return}!M&&R==="installing"&&
(!_.admitted||P.run_id!==_.operation)&&(P=(await p("install")).install);let O=!M&&(YS.has(P.state)||R==="repair");if(S.stale&&P.state==="done"&&!M&&!O&&!Px(_)){N({data:_,state:"error",error:Tx}),T(1500);
return}if(N({data:_,state:"installing",progress:P,retry:O}),O){T(4e3);return}P.state==="done"&&_.studio_route&&!Px(_)&&!M?(E=!0,await p("verify"),T(0)):T(1500)}catch(S){if(S.code==="SETUP_CHANGED"||S.
code==="INSTALL_IN_PROGRESS")T(1500);else if(k){gs=null;let _=r.current,R=_?.owner===n&&_.revision===t?_.data:null;i(P=>P?.owner===n&&P.revision===t&&!E&&P.state==="installing"&&P.data.session===R?.session&&
P.data.operation===R?.operation?P:{owner:n,revision:t,state:"error",error:S.message,data:R}),E&&!S.answered&&(v=_),(!E||v)&&T(4e3)}}}return o(C,"tick"),e==="open"&&C(),()=>{k=!1,clearTimeout(A)}},[e,n,
t,l,p]);let b=s?.owner===n&&s.revision===t,y=!s&&gs?.owner===n&&gs.revision===t,x=b?s:y?{data:gs.data,state:"ready"}:QS,K=!b&&s?.state==="ready",w=b?r.current:null;return{...x,reconciling:K,state:e===
"open"||x.state==="ready"?x.state:"offline",request:p,reload:d,restartNeeded:u,binding:w,read:w?(k,A,v)=>st(w,k,A,v):null,adopt:o(()=>st(x.shown,Mn,{action:"adopt",session:x.data.session,snapshot:x.data.
snapshot,adoptable:x.data.adoptable}),"adopt"),cancel:o(async()=>{let k=r.current;if(!k||x.progress?.run_id!==k.data.operation)throw new Error("This install changed.");await st(k,Tn,{action:"cancel",run_id:k.
data.operation}),d()},"cancel")}}o(Ap,"useFirstRun");function kp(e,t,n){let[r,s]=B(!1);return{pending:r,send:o(async()=>{if(!r){s(!0);try{await Vc(e,t,n)}finally{s(!1)}}},"send")}}o(kp,"useSendPrompt");function VS({ctx:e,prompt:t,chat:n,primaryLabel:r="\
Use in chat",primaryVariant:s="secondary"}){let{pending:i,send:l}=kp(e,t,n);return f("div",{className:"cs-actions",children:[f(z,{disabled:i,onClick:o(()=>{l()},"onClick"),size:"sm",variant:s,children:[
a(L,{name:i?"loading":"comment-discussion",size:14,spinning:i}),r]}),a(Ui,{buttonSize:"sm",buttonVariant:"outline",label:"Copy",text:t})]})}o(VS,"PromptActions");function _x({ctx:e,prompt:t,chat:n,label:r}){
return f("div",{className:"cs-col",style:{gap:10},children:[a("p",{className:"cs-prompt",children:t}),a(VS,{ctx:e,chat:n,primaryLabel:r,primaryVariant:"default",prompt:t})]})}o(_x,"PromptBlock");var Sp="Install ModRetro's Chromatic device software for hermretro so I can use my physical Chromatic.";function Dx({step:e,update:t}){return e.state==="done"?a(z,{onClick:o(()=>t({[ps[e.id]]:!1}),"on\
Click"),size:"sm",variant:"ghost",children:"Mark as not done"}):f(z,{onClick:o(()=>t({[ps[e.id]]:!0}),"onClick"),size:"sm",variant:"default",children:[a(L,{name:"check",size:14}),"I've done this"]})}o(
Dx,"Confirm");function Ox({ctx:e,step:t,update:n}){return f("div",{className:"cs-content",children:[a(ft,{children:"Install the latest firmware with ModRetro's Chromatic Firmware Updater. This happens\
 in ModRetro's app, not in Hermes, so confirm here when it is done."}),f("div",{className:"cs-actions",children:[a(ii,{ctx:e,href:ns.firmware,variant:"outline",children:"Open the Firmware Updater guid\
e"}),a(Dx,{step:t,update:n})]})]})}o(Ox,"FirmwareBody");function Ix({keys:e}){return f("span",{className:"cs-row",style:{gap:6},children:e.flatMap((t,n)=>[n?a("span",{className:"cs-faint",children:"+"},
`p${n}`):null,a("kbd",{className:"cs-kbd",children:t},t)])})}o(Ix,"Keys");function Gx({step:e,update:t}){return f("div",{className:"cs-content",children:[a(ft,{children:"Developer Mode lets this compu\
ter write your games to the cartridge. In ModRetro's Chromatic Firmware Updater press"}),f("div",{className:"cs-row",style:{gap:10},children:[a(Ix,{keys:["Ctrl","I"]}),a("span",{className:"cs-faint",children:"\
or, on macOS,"}),a(Ix,{keys:["⌘","I"]})]}),a(wr,{children:"then enter the activation code included with the Chromatic: Codex Edition."}),f("div",{className:"cs-warnline",children:[a("span",{children:a(
L,{name:"warning",size:14})}),a("span",{children:"Activation happens only in ModRetro's Updater. Never type the code into a chat."})]}),a("div",{className:"cs-actions",children:a(Dx,{step:e,update:t})})]})}
o(Gx,"DevModeBody");function Fx({ctx:e,step:t,status:n,chat:r}){let s=n.data?.deps?.device_cli;return s?t.state==="done"?a(ft,{children:`ModRetro Chromatic CLI${s.version?` ${s.version}`:""} is instal\
led in hermretro's folder.`}):s.state==="unsupported"?a(wr,{tone:"warn",children:s.detail||"ModRetro does not publish its device software for this computer."}):f("div",{className:"cs-content",children:[
a(ft,{children:"hermretro talks to the device through ModRetro's own Chromatic CLI. It is ModRetro's software, so it is not included: Hermes downloads it from ModRetro, checks it, and keeps it in herm\
retro's folder."}),a(Cg,{rows:[["Source",f("span",{children:["ModRetro's npm package, checked against pinned hashes. ",s.terms?a(ii,{ctx:e,href:s.terms,children:"ModRetro's terms"}):null]})],["Approva\
l","Hermes asks for your approval before downloading, unless Approvals are turned off."]]}),a(_x,{ctx:e,chat:r,label:"Install in chat",prompt:Sp})]}):a(wr,{children:n.data?.ok?"Not reported yet. Start\
 a new chat to finish loading the plugin.":"Checked once the plugin is on."})}o(Fx,"DeviceSoftwareBody");var JS=["Detect the device","Stream","Flash a cartridge","Capture"];function Lx({step:e}){let t=e.
state==="done";return f("div",{className:"cs-content",children:[a(ft,{children:t?"Hardware tools are on for this profile: device detection, streaming, flashing and capture are available.":'Device dete\
ction, streaming, flashing and capture are off until you allow them. Turn on "Chromatic hardware tools" in the plugin settings; this page continues once it is on.'}),a("div",{className:"cs-row",style:{
gap:6},children:JS.map(n=>a(Ng,{tone:t?"good":"",children:n},n))}),a(wr,{children:"Writing a cartridge, streaming and driver setup ask for your approval first, unless Approvals are turned off in Herme\
s."}),a("div",{className:"cs-actions",children:f(z,{onClick:o(()=>I.navigate(No),"onClick"),size:"sm",variant:t?"outline":"default",children:[a(L,{name:"settings-gear",size:14}),"Open plugin settings"]})})]})}
o(Lx,"HardwareBody");var Ep="Delete the downloaded tools? Your games stay. Building again needs a new install (about a minute).";function Kp({status:e,removeTools:t}){let n=De(),[r,s]=B("idle"),i=wa(),l=o(async()=>{if(Kt()){
I.notify({kind:"error",message:Xt}),s("idle");return}s("working");try{let c=t?await t():(await It(Rs,{},12e4)).data;if(!c?.ok)throw new Error(c?.error||"The tools could not be removed.");I.notify({kind:"\
success",message:`Downloaded tools removed (${Et(c.removed_bytes,{unit:"MB"})}). Your games are untouched.`}),s("idle")}catch(c){let{message:d,notLoaded:p}=me(c);I.notify({kind:"error",message:p?"This\
 hermretro backend cannot remove the tools yet. Restart Hermes, then try again.":d||String(c)}),s("idle")}finally{e.refetch?.(),n.resetQueries({queryKey:$r})}},"remove");return{state:r,updating:i,ask:o(
()=>s("confirm"),"ask"),cancel:o(()=>s("idle"),"cancel"),remove:o(()=>{l()},"remove")}}o(Kp,"useRemoveTools");function zx({status:e,removeTools:t}){let{state:n,updating:r,ask:s,cancel:i,remove:l}=Kp({
status:e,removeTools:t});return f("div",{className:"cs-col",style:{gap:8},children:[n==="confirm"?f("div",{className:"cs-actions",children:[a("span",{children:Ep}),a(z,{disabled:r,onClick:l,size:"sm",
variant:"destructive",children:"Remove"}),a(z,{onClick:i,size:"sm",variant:"ghost",children:"Cancel"})]}):a("div",{children:a(z,{disabled:n==="working"||r,onClick:s,size:"sm",variant:"ghost",children:n===
"working"?"Removing…":"Remove downloaded tools"})})]})}o(zx,"RemoveTools");function jx(e){return(t,n={},r)=>{let{session:s,snapshot:i,operation:l}=e.data;return st(e,Mn,{session:s,snapshot:i,operation:l,...n,action:t},r)}}o(jx,"sender");function Cr({checks:e=!0}={}){let[t,n]=B(
null),[r,s]=B(""),[i,l]=B(!1),c=ee(I.state.connectionId),d=ee(I.state.profile),p=G(null),u=G(0),h=Se(async()=>{let w=++u.current;try{let k=await Bl(Oe()),A,v;e&&k.data.completed&&k.data.studio_route&&
(A=await st(k,At,{sync:!1}),v=await st(k,Cs)),w===u.current&&(p.current=k,n({first:k.data,data:A,report:v}),s(""))}catch(k){w===u.current&&s(k.message)}},[e]);D(()=>(p.current=null,n(null),h(),()=>{u.
current++}),[h,c,d]);let m=Se((...w)=>jx(p.current)(...w),[]),g=o(async w=>{l(!0);try{await w(),await h()}catch(k){s(k.message)}finally{l(!1)}},"act"),b=Se(()=>Cl(p.current),[]),y=Se(()=>st(p.current,
Rs,{},12e4),[]),x=Se((w,k,A)=>st(p.current,w,k,A),[]);return{state:t,error:r,busy:i,binding:p,connection:c,profile:d,refresh:h,request:m,read:x,act:g,removeTools:y,hold:o(()=>{let w=p.current;return{request:jx(
w),removeTools:o(()=>st(w,Rs,{},12e4),"removeTools")}},"hold"),restartNeeded:b}}o(Cr,"useStudioSetup");var Ux=["data:font/ttf;base64,","AAEAAAAKAIAAAwAgT1MvMl75WkAAAACsAAAAYGNtYXADywVpAAABDAAAAMxnbHlmYPJkWAAAAdgAAArSaGVhZGFPQ7YAAAys","AAAANmhoZWEFUgJCAAAM5AAAACRobXR4bqAAAAAADQgAAADkbG9jYQABOQ4AAA3sAAAA\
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
AAAAAAAAAAAAA=="].join("");var Ol=`@font-face{font-display:block;font-family:"Hermretro Pixel";font-weight:100 900;src:url(${Ux}) format("truetype")}.cs-page{container-type:inline-size;box-sizing:border-box;color:var(--ui-text-\
primary);
display:flex;flex-direction:column;font-size:13px;line-height:1.55;min-height:100%;overflow-x:clip;position:relative;width:100%}.cs-page *,.cs-page *::before,.cs-page *::after{box-sizing:border-box}.c\
s-eyebrow{
align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:700 10.5px/1.3 ${X};gap:4px 10px;letter-spacing:.14em;margin:0;text-transform:uppercase}.cs-accent{color:var(--ui-acce\
nt)}
.cs-word{color:var(--ui-text-primary);font-family:${Ye};font-weight:700;line-height:.92;margin:0;text-transform:uppercase;text-wrap:balance}.cs-title{font-size:clamp(28px,3.4cqi,60px)}.cs-lede{color:v\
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
text-align:center;text-transform:uppercase}`;var Wx=`.cs-stage{display:flex;flex-direction:column;gap:22px;min-width:0}.cs-stage-head{display:flex;flex-direction:column;gap:14px}.cs-content{display:flex;flex-direction:column;gap:18px}.cs-actions\
{align-items:center;
display:flex;flex-wrap:wrap;gap:8px}.cs-kbd{background:transparent;border:1px solid var(--ui-stroke-tertiary);border-bottom-width:3px;color:var(--ui-text-primary);display:inline-grid;font:700 12px ${X}\
;
height:30px;min-width:30px;padding:0 8px;place-items:center}.cs-warnline{align-items:flex-start;color:var(--ui-text-primary);display:flex;font-weight:500;gap:10px}.cs-warnline>span:first-child{color:v\
ar(--ui-yellow);
display:inline-flex;padding-top:2px}`;var XS={firmware:Ox,devmode:Gx,devicecli:Fx,hardware:Lx};function Np({ctx:e}){let[t,n]=B(!1),[r,s]=B(!1),[i,l]=fi(e),{state:c,error:d,busy:p,binding:u,connection:h,profile:m,refresh:g,request:b,read:y,
act:x,removeTools:K,restartNeeded:w}=Cr();D(()=>{n(!1),s(!1)},[h,m]);let k=u.current,A=k?.data.studio_route?la(k.route,()=>u.current===k&&po(k)):void 0,v={data:c?.data,refetch:g},N={data:c?.report},T=(c?.
report?.components??[]).filter(E=>E.detected),C=hi({backend:c?.data?"ok":"checking",status:v,doctor:N,memory:i});return f("section",{className:"cs-maintenance",children:[a("style",{children:Ol+Wx+bi}),
a("h3",{className:"cs-rst-head",children:"Studio maintenance"}),d&&a("p",{role:"alert",children:d}),c?.data&&a("p",{children:[c.data.plugin?.version&&`HermRetro ${c.data.plugin.version}`,...T.map(E=>`${E.
label??E.id} ${E.detected}`)].filter(Boolean).join(" · ")}),a(z,{disabled:p,onClick:o(()=>{x(async()=>{c?.first.studio_route&&c.first.completed&&await b("verify")})},"onClick"),children:"Check again"}),
c?.first.state==="repair"&&a(z,{disabled:p,onClick:o(()=>{x(()=>b("retry_install"))},"onClick"),children:"Repair game tools"}),hs(c?.first)&&a(z,{disabled:p,onClick:o(()=>{x(()=>b("repair_profile",{},
24e4))},"onClick"),children:"Repair studio profile"}),c?.first.completed&&c.first.studio_route&&f("div",{children:[t?a(Dl,{request:b,read:y,restartNeeded:w,skipOnLeave:!0,onDone:o(()=>{n(!1),g()},"onD\
one")}):a(z,{disabled:p,onClick:o(()=>n(!0),"onClick"),children:"Manage model providers"}),c.first.image_decision!==void 0&&a("div",{children:r?a(Pl,{request:b,read:y,onDone:o(()=>{s(!1),g()},"onDone"),
onCancel:o(()=>s(!1),"onCancel")}):a(z,{disabled:p,onClick:o(()=>s(!0),"onClick"),children:"Manage image generation"})}),a(zx,{status:v,removeTools:K}),f("details",{open:i.hardwareWanted||void 0,children:[
a("summary",{children:"Set up my Chromatic"}),...C.filter(E=>E.hardware).map(E=>f("section",{children:[a("h4",{children:E.title}),a(XS[E.id],{ctx:e,step:E,status:v,update:l,chat:A})]},E.id))]})]})]})}
o(Np,"SetupSettings");function $x({status:e}){let t=e.data?.profile,[n,r]=B(!1),[s,i]=B(null),l=!!t?.studio?.exists,c=!!t?.studio?.installed&&!n,d=o(async()=>{if(!(n||!t)){r(!0),i(null);try{await mp(t),I.notify({kind:"succ\
ess",message:"hermretro profile ready"}),e.refetch?.()}catch(p){i(String(p?.message??p))}finally{r(!1)}}},"repair");return f("section",{className:"cs-studio-needed cs-content",role:"status",children:[
a("h2",{children:l?"The hermretro profile needs repair":"The hermretro profile is not set up"}),a(ft,{children:"Build chats run only in the hermretro profile, where the game-making tools and skills li\
ve. "+(l?"It exists but is not answering as it should.":"It has not been created yet.")}),n?a(je,{children:l?"Repairing the profile…":"Creating the profile…"}):f("div",{className:"cs-col",children:[
c?a(je,{children:"The profile is set up. Waiting for Hermes to start it…"}):null,a("div",{className:"cs-actions",children:a(z,{disabled:!t,onClick:d,size:"sm",variant:c?"ghost":"default",children:l?
"Repair":"Set up the profile"})})]}),s?a("p",{className:"cs-error",children:s}):null]})}o($x,"StudioNeeded");function qx(e){e.target.closest?.(".cs-ip [data-player-local]")||(e.preventDefault(),e.stopPropagation())}o(qx,"blockRetainedControls");function ZS(e){e.key==="Tab"||e.key==="Escape"||e.target.closest?.(
".cs-ip-stage")||e.target.closest?.(".cs-ip")&&od(e)||qx(e)}o(ZS,"blockRetainedKeys");function Hx({shell:e}){let t=ae(()=>e.gameList.filter(s=>!kt(s)),[e.gameList]);if(!e.retainingBuild&&!pt()&&!e.ambientStudio)
return a($x,{status:e.status},"studio-needed");let n=a(yx,{ctx:e.ctx,hardwareOn:e.hardwareOn,games:t,loaded:!!e.games.data&&!e.games.isPlaceholderData&&!e.games.isError&&!e.retainingBuild,libraryError:e.
libraryError,localPending:e.buildPending,changePending:e.changeBuildPending,onLibraryChanged:e.gamesChanged,onSelect:e.selectBuild,pendingGames:e.games.data?.pending??[],playerVisit:e.buildPlayer,backendReady:!e.
retainingBuild,selection:e.buildSelection,unavailable:e.games.data?.unavailable,updating:e.pluginUpdate?.phase==="updating"},"build"),r=e.retainingBuild?qx:void 0;return a("div",{onClickCapture:r,onKeyDownCapture:e.
retainingBuild?ZS:void 0,onSubmitCapture:r,style:{display:"contents"},children:n})}o(Hx,"Build");var xi=new Map,Br=null,eE=new Set(["message.delta","reasoning.delta","thinking.delta","tool.progress","subagent.tool","subagent.thinking","subagent.progress"]);function Cp(){Br=null;let e=[...xi];xi.clear();
for(let[t,n]of e){Re(t,s=>n.reduce(ch,s));let r=Be.get()[t];r&&!r.busy&&r.heldPick&&Fn(t),n.some(s=>s.type==="message.start"||s.type==="tool.start"||s.type==="tool.generating")&&Yo(t)}}o(Cp,"flushChat\
Events");function tE(e,t){let n=xi.get(e);if(n?n.push(t):xi.set(e,[t]),!eE.has(t.type)){Br&&Br.cancel(),Cp();return}if(!Br)if((typeof document>"u"||document.visibilityState!=="hidden")&&typeof requestAnimationFrame==
"function"){let s=requestAnimationFrame(Cp);Br={cancel:o(()=>cancelAnimationFrame(s),"cancel")}}else{let s=setTimeout(Cp,50);Br={cancel:o(()=>clearTimeout(s),"cancel")}}}o(tE,"queueChatEvent");var nE=cn();
function Yx(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof I.onEvent=="function"?I.onEvent:null;dh();let n=nE(e,()=>{ph(),Br?.cancel(),Br=null,xi.clear(),qf()});if(t)for(let r of Wf)n.add(t(r,
s=>{if(!n.active())return;let i=Ut.get(s?.session_id);if(i){if(s.type==="session.replay_gap"){Qs(i);return}tE(i,s)}}))}o(Yx,"watchBuildChats");var Qx=`.cs-b-comp{align-self:center;background:var(--ui-bg-secondary);border-radius:16px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);box-sizing:border-box;display:flex;flex-direction:column\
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
55%,transparent)}70%,100%{box-shadow:0 0 0 7px transparent}}`;var Vx=`.cs-b-comp{position:relative}.cs-b-chip.mention{background:color-mix(in srgb,var(--ui-accent) 15%,transparent);box-shadow:none;color:var(--ui-accent)}.cs-b-mention{animation:cs-b-in .12s ease-\
out;background:linear-gradient(var(--ui-bg-secondary),var(--ui-bg-secondary)),var(--ui-bg-editor);
border-radius:12px;bottom:calc(100% + 6px);box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 18px 48px color-mix(in srgb,black 45%,transparent);display:flex;flex-direction:column;gap:1px;left:0;max-he\
ight:min(50svh,380px);
overflow-y:auto;padding:6px;position:absolute;width:min(340px,100%);z-index:30}.cs-b-mention-head{align-items:center;display:flex;font-size:11px;justify-content:space-between;padding:4px 6px 6px}.cs-b\
-mention-row{
align-items:center;appearance:none;background:transparent;border:0;border-radius:7px;color:inherit;cursor:pointer;display:flex;font:inherit;font-size:12.5px;gap:9px;padding:5px 6px;text-align:left}.cs\
-b-mention-row
b{flex:1;font-weight:600;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-mention-row span.cs-faint{font-size:11px}.cs-b-mention-row[aria-selected=true]{background:color-mix\
(in
srgb,var(--ui-accent) 14%,transparent)}.cs-b-mention-row .cs-b-th{cursor:inherit;height:28px;width:28px}.cs-b-mention p{margin:6px}`;var Jx=`.cs-b-mp{position:relative;min-width:0}.cs-b-mp-chip{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;color:var(--ui-text-secondary);cursor:pointer;display:\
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
font-size:12px;padding:0}`;var Xx=`.cs-b-swwrap{align-items:center;display:flex;gap:10px;min-width:0;position:relative}.cs-b-sw{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;color:var(--ui\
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
gap:4px}`;var Zx=`.cs-b-chat{display:flex;flex-direction:column;min-height:0;min-width:0;position:relative}.cs-b-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);box-sizing:border-box;d\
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
0.7rem) 0}.cs-b-agent .aui-md>:first-child{margin-top:0}.cs-b-agent .aui-md [data-slot=aui_markdown-image] img{margin:0}@keyframes cs-b-in{from{opacity:0;transform:translateY(4px)}}`;var ey=`.cs-b[data-helper]{grid-template-columns:minmax(0,1fr) clamp(320px,var(--cs-hp-w, min(420px, 45%)),max(320px,calc(100% - 420px)))}.cs-b-hp-panel{border-left:1px solid var(--ui-stroke-tertiary)\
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
display:none}.cs-b-hp-panel{border-left:0}.cs-b-hp-edge{display:none}}`;var ty=`.cs-b-new{box-sizing:border-box;display:flex;flex:1;flex-direction:column;gap:18px;justify-content:safe center;margin:0 auto;max-width:680px;min-height:0;overflow:auto;padding:24px clamp(14px,\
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
)}`;var ny=`.cs-ip-bar .cs-b-bn{color:var(--ui-text-tertiary);margin-left:5px}.cs-ip-aside{width:220px}.cs-ip.narrow .cs-ip-aside{border:0;width:100%}.cs-pc{align-items:center;background:var(--ui-bg-secon\
dary);border-left:1px
solid var(--ui-stroke-tertiary);display:flex;flex:none;justify-content:center;padding:14px;width:176px}.cs-pc-inner{width:100%}.cs-ip-aside .cs-pc{border:0;padding:0;width:100%}.cs-pc-heading{align-it\
ems:center;
border-bottom:1px solid var(--ui-stroke-secondary);display:flex;font:400 16px/1 ${Ye};gap:8px;letter-spacing:.025em;padding-bottom:14px;text-transform:uppercase}.cs-pc-heading .codicon{color:var(--ui-\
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
.cs-b-pm-review{gap:5px}.cs-pt-panel .cs-b-sugg-chip{font-size:11.5px;padding:5px 8px}.cs-pt-panel .cs-b-pm-btn{padding:8px}}`;var ry=`.cs-b-pc{animation:cs-b-in .2s ease-out;display:flex;flex:none;flex-direction:column;gap:6px;max-width:100%;position:relative;width:208px}.cs-b-pc-screen{appearance:none;background:none;border\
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
.cs-ip,.cs-b-pc,.cs-b-live.on{animation:none}}`;var oy=`.cs-b-bc{align-items:flex-start;animation:cs-b-in .2s ease-out;display:flex;flex-wrap:wrap;gap:14px 18px;min-width:0}.cs-b-bc.bad{border-left:2px solid color-mix(in srgb,var(--ui-red) 70%,tran\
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
.12s ease,color .12s ease}.cs-b-sugg-chip:hover:not(:disabled){border-color:var(--ui-accent);color:var(--ui-text-primary)}.cs-b-sugg-chip:disabled{cursor:default;opacity:.5}`;var sy=`.cs-b-card{animation:cs-b-in .2s ease-out;border-radius:12px;display:flex;flex-direction:column;gap:10px;padding:12px 14px}.cs-b-comp .cs-b-card.ask,.cs-b-comp .cs-b-card.warn{animation:none;g\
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
font:inherit;font-size:12px;gap:6px;left:50%;padding:5px 12px;position:absolute;transform:translateX(-50%)}`;var iy=`.cs-b-hp-group{border:1px solid var(--ui-stroke-tertiary);border-radius:10px;display:flex;flex-direction:column;transition:opacity .2s}.cs-b-hp-group[data-settled]{opacity:.6}.cs-b-hp-group[da\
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
.cs-b-hp-group{transition:none}}`;var ay=`.cs-b-wk{container-type:inline-size;display:flex;flex-direction:column}.cs-b-wk-row{align-items:center;display:flex;flex-wrap:wrap;gap:4px 8px}.cs-b-wk-head{align-items:center;align-self:flex-\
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
srgb,var(--ui-accent) 16%,transparent);background:color-mix(in srgb,var(--ui-accent) 6%,transparent)}}`;var ly=`.cs-b-dim{align-items:center;animation:cs-b-fade .15s ease-out;background:color-mix(in srgb,var(--ui-bg-editor) 78%,transparent);backdrop-filter:blur(3px);display:flex;inset:0;justify-content:\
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
minmax(0,auto)}.cs-v-side{border-left:0;border-top:1px solid var(--ui-stroke-tertiary);max-height:46%}.cs-v-zoom,.cs-v-nav{display:none}}@media(prefers-reduced-motion:reduce){.cs-v{animation:none}}`;var cy=`.cs-b-plan{display:flex;flex:1;min-height:0}.cs-b-plan-main{display:flex;flex:1;flex-direction:column;margin:0 auto;max-width:calc(var(--cs-b-width) + 120px);min-height:0;min-width:0}.cs-b-pm-\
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
h3{font:400 20px/1.1 ${Ye};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-card kbd{background:var(--ui-bg-editor);border-radius:4px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondar\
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
${Ye};margin-right:8px}.cs-b-pm-tabs{display:flex;flex-wrap:wrap;gap:6px}.cs-b-pm-tabs button{appearance:none;background:transparent;border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);colo\
r:var(--ui-text-secondary);
cursor:pointer;font:600 11px/1 ${X};padding:7px 9px}.cs-b-pm-tabs button b{color:var(--ui-text-tertiary);font-weight:400;margin-left:6px}.cs-b-pm-tabs button b.note{color:var(--ui-yellow)}.cs-b-pm-tab\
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
.cs-b-pm-review{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;gap:10px;margin:-2px -4px 0;padding:0 0 9px 4px}.cs-b-pm-review>b{font:400 15px/1 ${Ye};letter-spacing\
:.03em;
text-transform:uppercase}.cs-b-pm-veil{align-items:center;background:color-mix(in srgb,var(--ui-bg-editor) 84%,transparent);display:flex;inset:0;justify-content:center;position:fixed;z-index:40}.cs-b-\
pm-pop{
animation:cs-b-pm-in .12s ease-out;background:linear-gradient(var(--ui-bg-secondary),var(--ui-bg-secondary)),var(--ui-bg-editor);border-radius:14px;box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 30\
px
80px color-mix(in srgb,var(--ui-bg-editor) 80%,transparent);display:flex;flex-direction:column;gap:16px;padding:22px 24px;width:380px}.cs-b-pm-pop h3{font:400 20px/1.15 ${Ye};letter-spacing:.02em;marg\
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
font-size:13.5px;gap:16px;overflow-y:auto;padding:0 20px 16px;width:340px}.cs-b-pm-sheet h3{border-bottom:1px solid var(--ui-stroke-tertiary);font:400 17px/1 ${Ye};letter-spacing:.03em;margin:0 -20px;\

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
min-width:0}.cs-b-pm-jobs li small{color:var(--ui-text-tertiary);font-size:12px}.cs-b-pm-jobs li.done,.cs-b-pm-jobs li.now{color:var(--ui-text-primary)}.cs-b-pm-jobs li em{font:600 10px/1 ${X};font-st\
yle:normal;
letter-spacing:.1em;text-transform:uppercase}.cs-b-pm-jobs li.done em,.cs-b-pm-jobs li.done .codicon{color:var(--ui-green)}.cs-b-pm-jobs li.now em{color:var(--ui-accent)}.cs-b-pm-ready{display:grid;ga\
p:18px;
grid-template-columns:170px 1fr}.cs-b-pm-ready>div{display:flex;flex-direction:column;gap:14px}.cs-b-pm-ready .cs-cart{pointer-events:none}@media(max-width:1100px){.cs-b-pm-sheet{display:none}}@contai\
ner (max-width:
900px){.cs-b-pm-track li:not(.now){display:none}}@media(prefers-reduced-motion:reduce){.cs-b-pm-spin,.cs-b-pm-bar i.on,.cs-b-pm-note,.cs-b-pm-pop{animation:none}}`;function dy({game:e,prompt:t}){if(kt(e))return;let n=e.session&&e.session.thisProfile!==!1&&e.session.exists!==!1;Wo(n?e.session.storedId:"",t)}o(dy,"coverRequested");var py={id:"build",label:"Build",
Page:Hx,pad:"build",css:[Xm,ty,Zx,ay,Qm,ly,ry,sy,Qx,Jx,oy,Xx,Vx,Vm,ef,iy,ey,cy,ny,Jm],register:o(e=>{Yx(e),wg(e),jm(e)},"register"),listens:{"games.coverRequested":dy,"games.chatPromptRequested":dy,"e\
mulator.presented":o(e=>qm(e),"emulator.presented"),"games.removed":o(e=>Hf(e?.deleted),"games.removed")}};var uy=`.cs-dev{align-items:center;background:var(--ui-bg-quaternary);display:flex;flex-wrap:wrap;gap:8px 14px;padding:11px 14px}.cs-dev .dot{background:var(--ui-text-quaternary);flex:none;height:8px;\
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
.cs-gcard .info{display:flex;flex-direction:column;gap:4px;min-width:0}.cs-gcard h3{font:700 20px/1 ${Ye};letter-spacing:.03em;margin:0;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase;\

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
white-space:nowrap}`;var my=`.cs-mine{display:flex;flex-direction:column;gap:14px}.cs-sr{clip:rect(0 0 0 0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}.cs-flash .cs-col{gap:10px}.cs-flash-fa\
cts{display:grid;
gap:6px 14px;grid-template-columns:max-content minmax(0,1fr);margin:0}.cs-flash-fact{display:contents}.cs-flash-fact dt{color:var(--ui-text-tertiary);font-size:12px}.cs-flash-fact dd{color:var(--ui-te\
xt-primary);
font-size:12.5px;margin:0;min-width:0}.cs-flash-fact dd.mono{font:11.5px ${X};overflow-wrap:anywhere}.cs-flash-warn{color:var(--ui-yellow);font-size:12.5px;margin:0}.cs-flash-notes{color:var(--ui-text\
-secondary);
display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-flash-devices{display:flex;flex-direction:column;gap:6px}.cs-delete .cs-why{font-size:11px;font-style:normal;ma\
rgin-left:8px;
opacity:.8}`;async function Yn(e,t={},n){try{return await Fe(lm,{action:e,...t},n)}catch(r){return{ok:!1,error:Je(r,"install on your Chromatic")}}}o(Yn,"askDevice");var Bp=fe(0),Rp=fe(0),yi=new Map,oE=["scanning","dispatching","flashing"],sE={succeeded:"Installed on Chromatic",failed:"Install failed",refused:"Install failed",unknown:"Install outcome unknown"},iE=o(
()=>Bp.set(Bp.get()+1),"followFlashes"),fy=o(()=>Rp.set(Rp.get()+1),"forgetDeviceStatus");function hy(e){e?.requestId&&yi.set(e.requestId,sn(e)?"following":"told"),iE()}o(hy,"followFlash");var sn=o(e=>!!e&&
e.phase!=="settled","writing");function Gl(e){return sn(e)?e.stage?`Installing on Chromatic… (${e.stage})`:"Installing on Chromatic…":sE[e?.outcome]??null}o(Gl,"flashLabel");function gy(e){e.outcome===
"succeeded"?I.notify({kind:"success",message:`Installed on Chromatic: ${e.title??"the game"}`}):(e.outcome==="failed"||e.outcome==="refused")&&I.notify({kind:"error",message:`Install failed${e.error?`\
: ${e.error}`:"."}`})}o(gy,"tell");function aE(e){for(let t of e){let n=yi.get(t.requestId);sn(t)?n!=="told"&&yi.set(t.requestId,"following"):n==="following"&&(yi.set(t.requestId,"told"),gy(t))}}o(aE,
"observe");function Mp(e){let t=De(),n=ee(Bp),r=ee(Rp),s=(e??[]).filter(p=>p.deviceOp).map(p=>({...p.deviceOp,game:p.id})),i=Ae({queryKey:[W,"deviceInstall",r],queryFn:o(()=>Yn("status"),"queryFn"),enabled:n>
0||s.some(sn),refetchInterval:o(p=>{let u=p.state.data;return Object.values(u?.records??{}).some(sn)||oE.includes(u?.session?.state)||s.some(sn)?1e3:!1},"refetchInterval"),refetchOnWindowFocus:!1,retry:!1}),
l=i.data?.ok===!0?Object.values(i.data.records??{}).filter(p=>p?.game):[],c=Object.fromEntries([...s,...l].map(p=>[p.game,p]));return D(()=>{n>0&&i.refetch?.()},[n]),D(()=>{aE(l),l.some(p=>p.phase==="\
settled"&&yi.get(p.requestId)==="told")&&t.invalidateQueries({queryKey:[W,"games"]})},[i.data]),{ops:c,check:o(async p=>{let u=await Yn("check",{game:p.id});u.ok!==!0?I.notify({kind:"error",message:u.
error||"The install could not be checked."}):u.record?.outcome==="unknown"?I.notify({kind:"info",message:"The install outcome is still unknown."}):u.record&&gy(u.record),t.invalidateQueries({queryKey:[
W,"games"]}),i.refetch?.()},"check")}}o(Mp,"useDeviceOps");function by(){return a("div",{"aria-hidden":!0,className:"cs-art"})}o(by,"Art");function xy({ctx:e,path:t}){return typeof t!="string"||!t?null:f("div",{className:"cs-gfolder",children:[a("span",{className:"cs-faint",children:"Games folder"}),a("span",{className:"cs-mono",title:t,
children:t}),f(z,{onClick:o(()=>{An(e,t,"The games folder is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"ghost",children:[a(L,{name:"folder-opened",size:14}),"\
Open games folder"]})]})}o(xy,"GamesFolder");var uo=fe(null),yy=o(()=>ee(uo),"useFlash"),lE={NOT_BUILT:"Build it first",CHANGED:"Changed since its build",ROM_CHANGED:"ROM changed",NO_PROVENANCE:"No checksum from its author",NOT_A_ROM:"Not a cart\
ridge ROM"};function Fl(e,{hardwareOn:t,busy:n}){return t?n?"Busy":e.state==="unchecked"?null:e.flash?.ok===!1?lE[e.flash.code]??"Not ready":e.flash||e.rom?null:"Build it first":"Needs your Chromatic"}
o(Fl,"installBlocked");var Tp=o(e=>uo.get()===e,"current");function bs(e,t){let n={...e,...t};return uo.set(n),n}o(bs,"show");async function wi(e,t){let n=bs({surface:t,game:e},{step:"finding"}),r=await Yn(
"devices",{game:e.id},12e4);if(!Tp(n)){r.session&&Yn("cancel",{session:r.session});return}let s=Array.isArray(r.devices)?r.devices:[];if(r.ok!==!0||!s.length){r.ok===!0||r.code==="NO_DEVICE"?bs(n,{step:"\
none",diagnostics:r.diagnostics??[]}):(uo.set(null),I.notify({kind:"error",message:r.error||"Install on Chromatic could not start."}));return}let i=bs(n,{step:"choose",session:r.session,devices:s,diagnostics:r.
diagnostics??[]});s.length===1&&await Pp(i,s[0].choice)}o(wi,"startFlash");async function Pp(e,t){let n=bs(e,{step:"reading"}),r=await Yn("confirm",{session:e.session,choice:t});if(Tp(n)){if(r.ok!==!0){
Ll(),I.notify({kind:"error",message:r.error||"The game could not be read."});return}bs(n,{step:"confirm",facts:r})}}o(Pp,"chooseDevice");async function wy(e){let t=bs(e,{step:"sending"}),n=await Yn("f\
lash",{session:e.session,confirm:e.facts.confirm});Tp(t)&&uo.set(null),hy(n.record),n.ok!==!0&&I.notify({kind:"error",message:n.error||"Install failed."})}o(wy,"confirmFlash");function Ll(){let e=uo.get();
!e||e.step==="sending"||(uo.set(null),e.session&&Yn("cancel",{session:e.session}))}o(Ll,"closeFlash");var vy="gameJobs",vi=fe(null),_p=new Set,mo=fe({}),fo=fe(0),cE={install:"Installing…",update:"Updating…",go_back:"Going back…",delete:"Deleting…"},Tr=o(e=>cE[e?.kind]??"Working…","jobLabel"),
tt=o(e=>e?.state==="running","running");function Ay(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof I.onEvent=="function"?I.onEvent:null;t&&(t("plugin.hermretro.job",n=>{n?.payload?.id&&Ip(e,n.
payload)}),t("plugin.hermretro.updates",()=>fo.set(fo.get()+1)))}o(Ay,"watchJobs");function Ip(e,t){let n=mo.get()[t.id];mo.set({...mo.get(),[t.id]:t}),!tt(t)&&n?.state!==t.state&&(fo.set(fo.get()+1),
dE(t),pE(e,t))}o(Ip,"record");function dE(e){let t=e.kind==="delete"?e.result??e.error:null,n=e.kind==="install"&&e.state==="succeeded"?e.result?.replaced:null;if(t?.part&&(e.state==="succeeded"||t.trashed?.
length)){let r=t.part==="everything"&&e.state==="succeeded";Rn("games.removed",{id:e.game,part:t.part,deleted:t.deleted??[],left:r})}n&&Rn("games.removed",{id:n.id,part:"everything",deleted:n.deleted??
[],left:!1})}o(dE,"removed");function pE(e,t){Rr(e)[t.id]&&(t.state==="failed"&&I.notify({kind:"error",message:t.error?.error||"The change did not finish."}),t.state==="succeeded"&&t.result?.warning&&
I.notify({kind:"warning",message:t.result.warning}),t.state!=="needsChoice"&&Mr(e,t.id))}o(pE,"settle");function Rr(e){return vi.get()===null&&vi.set(e.storage.get(vy,{})??{}),vi.get()}o(Rr,"started");
function Dp(e,t){e.storage.set(vy,t),vi.set(t)}o(Dp,"keep");function Mr(e,t){let{[t]:n,...r}=Rr(e);Dp(e,r)}o(Mr,"forget");function Op(e){return Rr(e),ee(vi)}o(Op,"useStarted");async function Pr(e,t,n){
let r=Ur();Dp(e,{...Rr(e),[r]:{method:t,params:n}}),_p.add(r);let s;try{s=await Fe(t,{...n,requestId:r})}catch(i){return i instanceof dn||me(i).notLoaded?(Mr(e,r),{error:Je(i,"install games")}):{requestId:r}}finally{
uE(e,r)}return s?.ok===!0&&s.job?(Ip(e,s.job),{job:s.job}):(Mr(e,r),{error:s?.error||"The change could not start."})}o(Pr,"startJob");function uE(e,t){_p.delete(t);let n=Rr(e)[t];n&&Dp(e,{...Rr(e),[t]:{
...n,sentAt:Date.now()}})}o(uE,"sent");function mE(e,t,n){return!_p.has(t)&&(Rr(e)[t]?.sentAt??0)<n}o(mE,"couldSee");function ky(e,t,n){let r=De(),s=ee(mo),i=ee(fo),l=Op(e),d=Object.keys(l??{}).some(u=>!s[u])||
Object.values(s).some(tt)||(n??[]).some(u=>tt(u.job)),p=Ae({queryKey:[W,"gameJobs",t],queryFn:o(async()=>{let u=Date.now();return{...await Fe(fm,{}),askedAt:u}},"queryFn"),refetchOnMount:"always",refetchInterval:d?
2e3:!1,refetchOnWindowFocus:!1,retry:!1});return D(()=>{if(p.data?.ok!==!0||!Array.isArray(p.data.jobs))return;let u=new Set(p.data.jobs.map(b=>b.id)),h=p.data.askedAt??0,m=o(b=>!u.has(b)&&mE(e,b,h),"\
gone");for(let b of p.data.jobs)Ip(e,b);for(let b of Object.keys(Rr(e)))m(b)&&Mr(e,b);let g=Object.values(mo.get()).filter(b=>tt(b)&&m(b.id));g.length&&(mo.set(Object.fromEntries(Object.entries(mo.get()).
filter(([b])=>!g.some(y=>y.id===b)))),fo.set(fo.get()+1))},[p.data]),D(()=>{i&&(r.invalidateQueries({queryKey:[W,"games"]}),r.invalidateQueries({queryKey:[W,"gameBuildStatus"]}))},[i]),s}o(ky,"useJobs");
function _r(e,t){let n=t.job?e[t.job.id]??t.job:null;return Object.values(e).find(r=>r.game===t.id&&tt(r))??n}o(_r,"jobFor");var fE=36e5;function Sy(e){let t=De(),n=Ae({queryKey:[W,"gameUpdates",e],queryFn:o(()=>Fe(gm,{}),"queryFn"),refetchOnMount:"always",refetchInterval:fE,refetchOnWindowFocus:!1,retry:!1});D(()=>{n.data&&
t.invalidateQueries({queryKey:[W,"games"]})},[n.data])}o(Sy,"useUpdateCheck");function Ey(e){let{version:t,remoteVersion:n}=e??{};return t&&n&&t!==n?`Update available: ${t} → ${n}`:"Update available"}
o(Ey,"updateLabel");var Ny="Make this game’s card: draw a 160x144 pixel-art cover in the game’s own palette and write its tagline, description and genres, with chromatic_game_info.",Ky={ready:["good","Ready"],changed:[
"warn","Changed"],failed:["bad","Build failed"],unbuilt:["quiet","Not built"],romChanged:["bad","ROM changed"]};function hE(e,t,n){return t.state==="romChanged"?{icon:"play",label:"Play",tone:"outline",
disabled:!0,title:"ROM changed since it was installed",run:o(()=>null,"run")}:kt(t)&&!["ready","unchecked"].includes(t.state)?{icon:"play",label:"Play",tone:"outline",disabled:!0,title:"No ROM to play",
run:o(()=>null,"run")}:t.state==="failed"?{icon:"tools",label:"Fix in chat",tone:"outline",title:"Puts the build error in its chat, not sent",run:o(()=>mn(e,t,Nf(t)),"run")}:t.state==="unbuilt"?{icon:"\
play",label:"Build in chat",title:"Puts a build prompt in its chat, not sent",run:o(()=>mn(e,t,Ls(t)),"run")}:t.state==="changed"?{icon:"play",label:"Build & play",title:`Edited since its last build: \
puts a build prompt in its chat, not sent. ${pe} shows it beside the chat when it is built.`,run:o(()=>mn(e,t,Ls(t)),"run")}:{icon:"play",label:"Play",title:`Play ${t.displayTitle||t.title} on the Emu\
lator page`,run:o(()=>n(t.id),"run")}}o(hE,"primaryAction");function gE(e,t,n){let r=e.install;if(!r||!t)return[];let s=r.previous;return[r.update?.available?n("cloud-download","Update",()=>t.update(e)):
null,s?n("history",s.version?`Go back to ${s.version}`:"Go back",()=>t.goBack(e)):null,r.repair?n("refresh","Reinstall",()=>t.reinstall(e)):null]}o(gE,"changeRows");function bE({ctx:e,game:t,image:n,busy:r,
changes:s,deviceOp:i,hardwareOn:l,onInstall:c,onCheck:d,onDelete:p,onPlay:u,onMakeCover:h}){let[m,g]=B(!1),[b,y]=B(!1),x=G(null),K=t.displayTitle||t.title,w=hE(e,t,u),k=!["failed","unbuilt","romChange\
d"].includes(t.state),A=t.card??null,v=n?.cover??t.cover,N=A?.complete&&(t.imageVersion?v:!0),T=!kt(t),C=Fl(t,{hardwareOn:l,busy:r});D(()=>{if(!m)return;let R=o(()=>[...x.current?.querySelectorAll?.("\
.cs-gmenu button:not(:disabled)")??[]],"items"),P=o(O=>{x.current&&!x.current.contains(O.target)&&g(!1)},"onDown"),M=o(O=>{if(O.key==="Escape")g(!1),x.current?.querySelector(".cs-split .caret")?.focus?.();else if(O.
key==="ArrowDown"||O.key==="ArrowUp"){let F=R(),U=F.indexOf(document.activeElement);O.preventDefault(),F[(U+(O.key==="ArrowDown"?1:F.length-1))%F.length]?.focus?.()}},"onKey");return R()[0]?.focus?.(),
window.addEventListener("mousedown",P),window.addEventListener("keydown",M),()=>{window.removeEventListener("mousedown",P),window.removeEventListener("keydown",M)}},[m]);let E=o(async R=>{g(!1),y(!0);
try{await R()}finally{y(!1)}},"run"),S=o((R,P,M,{disabled:O=!1,why:F}={})=>f("button",{disabled:O,onClick:o(()=>{E(M)},"onClick"),role:"menuitem",title:F,type:"button",children:[a(L,{name:R,size:13}),
a("span",{children:P}),F&&O?a("em",{children:F}):null]},P),"item"),_=[...gE(t,s,S),t.state==="changed"&&t.webExport?S("play","Play last build",()=>u(t.id)):null,k?S("desktop-download","Install on Chro\
matic",()=>c(t),{disabled:!!C,why:C??void 0}):null,i?.outcome==="unknown"&&d?S("question","Check",()=>d(t)):null,T?S("comment-discussion","Open its chat",()=>mn(e,t)):null,T&&!N&&h?S("sparkle",v?"Fini\
sh card":"Make cover art",()=>h(t)):null,t.projectRoot?S("folder-opened","Show in folder",()=>An(e,t.projectRoot,"The game is on the computer running Hermes. Its folder path is copied.")):null,p?S("tr\
ash","Delete",()=>p(t),{disabled:r,why:r?"Busy":void 0}):null,a(ts,{name:"games.cardMenu",props:{ctx:e,game:t,hardwareOn:l,item:S}},"more")].filter(Boolean);return f("div",{className:"cs-split",ref:x,
children:[a(xt,{label:w.title,children:f("button",{className:`main ${w.tone??"solid"}`,disabled:r||b||w.disabled===!0,onClick:o(()=>{E(w.run)},"onClick"),type:"button",children:[a(L,{name:w.icon,size:13}),
w.label]})}),a("button",{"aria-expanded":m,"aria-haspopup":"menu","aria-label":`More for ${K}`,className:`caret ${w.tone??"solid"}`,disabled:r,onClick:o(()=>g(!m),"onClick"),type:"button",children:a(L,
{name:"chevron-down",size:12})}),m&&!r?a("div",{"aria-label":`${K} actions`,className:"cs-gmenu",role:"menu",children:_}):null]})}o(bE,"GameActions");function xE({layout:e}){let t=[...e?.problems??[],
...e?.warnings??[]];return t.length?f("span",{className:`cs-gst ${e.problems?.length?"bad":"warn"}`,title:t.map(n=>n.message||n.path||n.code).join(`
`),children:[a("i",{}),"Layout"]}):null}o(xE,"LayoutTag");function yE({folders:e}){return e?.length?f("span",{className:"cs-gst warn",title:e.join(`
`),children:[a("i",{}),"Same id"]}):null}o(yE,"DuplicateTag");var wE={succeeded:"good",failed:"bad",refused:"bad",unknown:"bad"};function vE({game:e,job:t,deviceOp:n}){if(tt(t))return f("span",{className:"\
cs-gst change warn",children:[a("i",{}),Tr(t)]});let r=Gl(n),s=o((i,l)=>f("span",{className:`cs-gst change ${i}`,children:[a("i",{}),l]}),"tag");return sn(n)?s("warn",r):n?.outcome==="unknown"?s("bad",
r):e.install?.update?.available?s("good",Ey(e.install.update)):r?s(wE[n.outcome]??"bad",r):null}o(vE,"ChangeTag");function Cy({ctx:e,game:t,job:n=null,changes:r=null,deviceOp:s=null,hardwareOn:i,onInstall:l,
onCheck:c,onDelete:d,onPlay:p,onMakeCover:u}){let[h,m,g]=cr(t),b=t.displayTitle||t.title,y=t.card??null,x=tt(n)||sn(s),K=!["unbuilt","failed","romChanged"].includes(t.state),w=K&&!x,[k,A]=Ky[t.state]??
(t.state==="unchecked"?[]:Ky.unbuilt),v=A?Kf(t,{kind:!1}):[],N=v[v.length-1];return f("article",{className:"cs-gcard",children:[a(Dn,{disabled:!w,image:m,imageRef:h,pending:g,label:w?`Play ${b}`:b,note:K?
"Title screen after first play":"No build yet",onClick:o(()=>p(t.id),"onClick"),play:w,title:b}),f("div",{className:"info",children:[a("h3",{title:b,children:b}),t.state==="failed"&&t.error?a("p",{className:"\
cs-gtag bad",title:t.error,children:t.error}):y?.tagline?a("p",{className:"cs-gtag",title:[y.description||y.tagline,y.genres?.length?y.genres.join(" · "):null].filter(Boolean).join(`
`),children:y.tagline}):a("p",{className:"cs-gtag none",children:"No description yet"}),f("div",{className:"cs-gline",title:v.join(" · "),children:[A?f("span",{className:`cs-gst ${k}`,children:[a("i",
{}),A]}):null,a("span",{children:N}),a(vE,{deviceOp:s,game:t,job:n}),a(xE,{layout:t.layout}),a(yE,{folders:t.duplicateId})]})]}),a(bE,{ctx:e,game:t,image:m,busy:x,changes:r,deviceOp:s,hardwareOn:i,onCheck:c,
onDelete:d,onInstall:l,onMakeCover:u,onPlay:p})]})}o(Cy,"GameCard");var Ir=fe(null),AE={OUTSIDE_GAMES:"Not in the games folder",NESTED_GAME:"Holds another game",NO_ROM_SHA:"No checksum from its author",NO_CHECKED_ROM:"Its checked ROM is gone"};async function Ry(e){let t={
game:e,plan:null};Ir.set(t);let n;try{n=await Fe(Bs,{action:"plan",id:e.id})}catch(r){n={ok:!1,error:Je(r,"delete games")}}if(Ir.get()===t){if(n?.ok!==!0){Ir.set(null),I.notify({kind:"error",message:n?.
error||"The game could not be read."});return}Ir.set({game:e,plan:n})}}o(Ry,"askDelete");var By=o((e,t)=>t?"Delete":{game:"Game",source:"Source",everything:"Both"}[e],"label");function kE(e,t){return t.
trash?.ok===!1?"No trash for this folder":t.busy?"Busy":e.ok?null:AE[e.code]??"Not now"}o(kE,"why");function My({ctx:e}){let t=ee(Ir),n=t?.plan,r=t?t.game.displayTitle||t.game.title:"",s=o(async l=>{Ir.
set(null);let c=await Pr(e,Bs,{action:"delete",id:t.game.id,part:l,revision:n.revision});c.error&&I.notify({kind:"error",message:c.error})},"choose"),i=n?n.choices.map(l=>{let c=kE(l,n);return a(z,{disabled:!!c,
onClick:o(()=>{s(l.part)},"onClick"),size:"sm",title:c??void 0,variant:"destructive",children:c?f("span",{children:[By(l.part,n.choices.length===1),a("em",{className:"cs-why",children:c})]}):By(l.part,
n.choices.length===1)},l.part)}):[];return a(Mt,{open:!!t,onOpenChange:o(l=>{l||Ir.set(null)},"onOpenChange"),children:t?f(Tt,{className:"cs-delete",children:[a(gt,{children:a(bt,{children:`Delete ${r}\
?`})}),n?null:a(je,{quiet:!0,children:"Reading the game…"}),a(Pt,{children:[...i,a(z,{onClick:o(()=>Ir.set(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null})}o(My,
"DeleteDialog");var Ty=o(e=>[`Player ${e?.player??"?"}`,e?.location].filter(Boolean).join(" · "),"deviceName");function SE(e){if(!e)return null;let t=e.gameVersion??String(e.romSha256??"").slice(0,12),n=e.device?.player?
` (Player ${e.device.player})`:"";return`Last flashed from this computer: ${t}${n}`}o(SE,"lastFlashedLine");function zl({label:e,value:t,mono:n=!1}){return f("div",{className:"cs-flash-fact",children:[
a("dt",{children:e}),a("dd",{className:n?"mono":void 0,children:t})]})}o(zl,"Fact");function jl({diagnostics:e}){return e?.length?a("ul",{className:"cs-flash-notes",children:e.map((t,n)=>a("li",{children:t?.
message??String(t)},n))}):null}o(jl,"Notes");function EE(e){if(e.step==="finding")return a(je,{children:"Looking for your Chromatic…"});if(e.step==="none")return f("div",{className:"cs-col",children:[
a("p",{children:"No Chromatic found"}),a(jl,{diagnostics:e.diagnostics})]});if(e.step==="choose")return f("div",{className:"cs-col",children:[a("div",{className:"cs-flash-devices",role:"list",children:e.
devices.map(t=>a(z,{onClick:o(()=>{Pp(e,t.choice)},"onClick"),role:"listitem",size:"sm",variant:"outline",children:Ty(t)},t.choice))}),a(jl,{diagnostics:e.diagnostics})]});if(e.step==="confirm"||e.step===
"sending"){let t=e.facts;return f("div",{className:"cs-col",children:[f("dl",{className:"cs-flash-facts",children:[a(zl,{label:"Version",value:t.version??"—"}),a(zl,{label:"Device",value:Ty(t.device)}),
a(zl,{label:"ROM size",value:Et(t.sizeBytes,{unit:"KB"})}),a(zl,{label:"SHA-256",mono:!0,value:t.sha256})]}),t.lastFlashed?a("p",{className:"cs-faint",children:SE(t.lastFlashed)}):null,a("p",{className:"\
cs-flash-warn",role:"note",children:"This erases the game data on the cartridge, saves included."}),a(jl,{diagnostics:e.diagnostics})]})}return f("div",{className:"cs-col",children:[a(je,{children:"Re\
ading the game…"}),a(jl,{diagnostics:e.diagnostics})]})}o(EE,"body");function KE(e){let t=a(z,{disabled:e.step==="sending",onClick:Ll,size:"sm",variant:"outline",children:"Cancel"},"cancel");return e.
step==="none"?[a(z,{onClick:o(()=>{wi(e.game,e.surface)},"onClick"),size:"sm",variant:"default",children:"Try again"},"again"),t]:e.step==="confirm"||e.step==="sending"?[a(z,{disabled:e.step==="sendin\
g",onClick:o(()=>{wy(e)},"onClick"),size:"sm",variant:"default",children:"Install"},"install"),t]:[t]}o(KE,"actions");function Gp({surface:e}){let t=yy(),n=!!(t&&t.surface===e);return a(Mt,{open:n,onOpenChange:o(
r=>{r||Ll()},"onOpenChange"),children:n?f(Tt,{className:"cs-flash",children:[a(gt,{children:a(bt,{children:t.facts?.title||t.game.displayTitle||t.game.title})}),EE(t),a(Pt,{children:KE(t)})]}):null})}
o(Gp,"FlashDialog");var NE=[["keep_mine","Keep mine"],["take_theirs","Take theirs"],["keep_both","Keep both"]];function CE(e,t,n){let r=t.expect?.baseline??{},s=e?_r(n,e):null;return!e||tt(s)&&s.id!==t.id||e.install?.commit!==
r.commit||e.install?.mode!==r.mode}o(CE,"changedSince");function Py({ctx:e,jobs:t,games:n}){let r=Op(e),s=Object.values(t).find(d=>d.state==="needsChoice"&&r[d.id])??null,i=s?n.find(d=>d.id===s.game)??
null:null,l=s?CE(i,s,t):!1;D(()=>{s&&l&&Mr(e,s.id)},[s?.id,l]);let c=o(async d=>{let p=r[s.id];if(Mr(e,s.id),d==="keep_mine"||!p)return;let u=await Pr(e,p.method,{...p.params,choice:d,expect:s.expect});
u.error&&I.notify({kind:"error",message:u.error})},"choose");return a(Mt,{open:!!(s&&!l),onOpenChange:o(d=>{!d&&s&&Mr(e,s.id)},"onOpenChange"),children:f(Tt,{className:"cs-dl-choice",children:[a(gt,{children:a(
bt,{children:"You edited this game"})}),a(Pt,{children:NE.map(([d,p])=>a(z,{onClick:o(()=>{c(d)},"onClick"),size:"sm",variant:d==="keep_mine"?"outline":"default",children:p},d))})]})})}o(Py,"ChoiceDia\
log");var BE=66e4;function _y(){let[e,t]=B(""),[n,r]=B(null),[s,i]=B(null),l=G(""),c=G(0);return{link:e,change:o(u=>{l.current=u,t(u),i(h=>h&&h.link!==u.trim()?null:h)},"change"),reading:n,read:o(async()=>{
let u=l.current.trim();if(!u)return;let h=++c.current,m;r(u);try{m={link:u,answer:await Fe(um,{link:u},BE)}}catch(g){m={link:u,error:Je(g,"read game links")}}h===c.current&&(r(null),l.current.trim()===
u&&i(m))},"read"),review:s,close:o(()=>i(null),"close")}}o(_y,"useLinkReview");function Iy({review:e}){let t=e.reading!==null&&e.reading===e.link.trim();return f("div",{className:"cs-dl-link",children:[
a("input",{"aria-label":"Game link",onChange:o(n=>e.change(n.target.value),"onChange"),onKeyDown:o(n=>{n.key==="Enter"&&(n.preventDefault(),t||e.read())},"onKeyDown"),placeholder:"Game link",spellCheck:!1,
value:e.link}),a(z,{disabled:t||!e.link.trim(),onClick:o(()=>{e.read()},"onClick"),size:"sm",variant:"outline",children:t?"Reading…":"Read"})]})}o(Iy,"LinkBox");function RE(e){return e.trash?.ok===!1?"No trash for this folder":e.busy?"Busy":e.choices?.find(t=>t.part==="everything")?.ok===!1?"Not now":null}o(RE,"blocker");var ME=60,Dy=o(e=>e.toLowerCase().toUpperCase().
toLowerCase(),"fold");function TE(e,t){return[...e].length>ME?"Too long":t.some(n=>Dy(n)===Dy(e))?"Taken":null}o(TE,"titleBlocker");var PE=o((e,t)=>`${e} ${t}${e===1?"":"s"}`,"plural");function Fp({title:e,
items:t}){return t.length?f("section",{children:[a("h4",{children:e}),a("ul",{children:t.map(n=>a("li",{children:n},n))})]}):null}o(Fp,"List");function _E({changes:e,plan:t}){let n=t.chats?.length??0;
return f("div",{className:"cs-dl-changes",children:[a(Fp,{items:[...e.deleted,...n?[PE(n,"chat")]:[]],title:"Deleted"}),a(Fp,{items:e.replaced,title:"Replaced"}),a(Fp,{items:e.added,title:"Added"})]})}
o(_E,"Changes");function Oy({conflict:e,mode:t,onChoose:n,onClose:r}){let[s,i]=B(null),{holder:l,rename:c}=e,d=t?e.changes?.[t]:null,p=s?.plan,[u,h]=B(()=>new Set);D(()=>h(new Set),[e]),D(()=>Eo("game\
s.removed",k=>{k?.left&&h(A=>new Set(A).add(k.id))}),[]);let m=o(()=>{i(null),r()},"close"),g=o(k=>{i(null),n(k)},"choose"),b=o(async()=>{let k={plan:null};i(k);let A;try{A=await Fe(Bs,{action:"plan",
id:l.id})}catch(v){A={ok:!1,error:Je(v,"overwrite games")}}if(A?.ok!==!0){m(),I.notify({kind:"error",message:A?.error||"The game could not be read."});return}i(v=>v===k?{plan:A}:v)},"overwrite"),y=o(()=>[
a(gt,{children:a(bt,{children:`You already have ${l.title}`})},"head"),a(Pt,{children:[a(z,{onClick:o(()=>{b()},"onClick"),size:"sm",variant:"destructive",children:"Overwrite"},"overwrite"),a(z,{onClick:o(
()=>i({title:c.title}),"onClick"),size:"sm",variant:"default",children:"Rename"},"rename"),a(z,{onClick:m,size:"sm",variant:"outline",children:"Skip"},"skip")]},"foot")],"asking"),x=o(()=>{let k=p?RE(
p):null;return[a(gt,{children:a(bt,{children:`Overwrite ${l.title}?`})},"head"),p?a(_E,{changes:d,plan:p},"changes"):a(je,{quiet:!0,children:"Reading the game…"},"reading"),a(Pt,{children:[a(z,{disabled:!p||
!!k,onClick:o(()=>g({choice:"overwrite",holder:l.id,revision:p.revision}),"onClick"),size:"sm",title:k??void 0,variant:"destructive",children:k?f("span",{children:["Overwrite",a("em",{className:"cs-wh\
y",children:k})]}):"Overwrite"},"overwrite"),a(z,{onClick:m,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"confirmation"),K=o(()=>{let k=s.title.trim(),A=TE(k,c.taken.filter(T=>!u.
has(T.id)).map(T=>T.title)),v=!!k&&!A,N=o(()=>{v&&g({choice:"rename",holder:l.id,title:k})},"submit");return[a(gt,{children:a(bt,{children:"Rename"})},"head"),a(Wi,{"aria-label":"Title",autoFocus:!0,onChange:o(
T=>i({title:T.target.value}),"onChange"),onFocus:o(T=>T.target.select(),"onFocus"),onKeyDown:o(T=>{T.key==="Enter"&&!T.nativeEvent?.isComposing&&(T.preventDefault(),N())},"onKeyDown"),value:s.title},"\
title"),a(Pt,{children:[a(z,{disabled:!v,onClick:N,size:"sm",title:A??void 0,variant:"default",children:A?f("span",{children:["Rename",a("em",{className:"cs-why",children:A})]}):"Rename"},"rename"),a(
z,{onClick:m,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"renaming");return a(Mt,{open:!!(t&&d),onOpenChange:o(k=>{k||m()},"onOpenChange"),children:t&&d?a(Tt,{className:"cs-dl\
-conflict",children:o(()=>s===null?y():"title"in s?K():x(),"shown")()}):null})}o(Oy,"ConflictDialog");var Gy=[["game","Install game"],["game+source","Install game + source"]];function Fy(e){return e?e.ok?null:e.problems?.[0]?.message??"This game cannot be installed this way.":"This game has no source \
to install."}o(Fy,"blocker");var Lp=o(e=>Et(e,e<1e6?{unit:"KB"}:{}),"bytes");function IE(e,t){let n=o(s=>e.modes?.[s]?.size,"size"),r=e.modes?.["game+source"]?.ok?n("game+source"):null;return t?n(t.mode)?
Lp(n(t.mode)):null:[n("game")?Lp(n("game")):null,r?`${Lp(r)} with source`:null].filter(Boolean).join(", ")||null}o(IE,"sizes");function DE(e){let t=new Set;return[...e.problems??[],...Object.values(e.
modes??{}).flatMap(r=>r?.problems??[]),...e.warnings??[]].filter(r=>{let s=r.message??r.code;return t.has(s)?!1:t.add(s)})}o(DE,"findings");function Ly({ctx:e,answer:t,jobs:n,games:r,onClose:s}){let[i,
l]=B(null),[c,d]=B(null),p=i?n[i.requestId]:null,u=Object.values(n).find(E=>E.kind==="install"&&E.game===t.id&&tt(E))??null,m=(t.alreadyInstalled??[]).find(E=>E.sameSource)??null,g=m?null:t.conflict??
null,b=m?.id??g?.holder.id,y=b?r.find(E=>E.id===b):null,x=y?_r(n,y):null,K=p?.state==="failed"&&p.error?.code==="SOURCE_MOVED",w=tt(p)||tt(x)||!!u;D(()=>{(p?.state==="succeeded"||p?.state==="needsChoi\
ce")&&s()},[p?.state]);let k=o(async(E,S={})=>{let _={source:t.source,commit:t.commit,mode:E,title:t.title,identity:t.id,...S},R=await Pr(e,mm,_);R.error?I.notify({kind:"error",message:R.error}):l({requestId:R.
job?.id??R.requestId,mode:E})},"install"),A=o((E,S,_,R)=>a("span",{title:_??void 0,children:a(z,{disabled:!!_||w||K,onClick:R,size:"sm",variant:E==="game"?"default":"outline",children:tt(p)&&i?.mode===
E?Tr(p):S})},E),"button"),v=!!m&&m.ref===t.source?.ref&&m.commit===t.commit,N=m?[v?A("installed","Installed","This version is installed.",null):A(m.mode,"Update",Fy(t.modes?.[m.mode]),()=>k(m.mode,{holder:m.
id}))]:Gy.map(([E,S])=>A(E,S,Fy(t.modes?.[E]),()=>g?d(E):k(E))),T=v?[]:m?[m.mode]:Gy.map(([E])=>E),C=t.containsCode&&T.includes("game+source")?f("span",{className:"cs-gst warn",title:(t.plugins??[]).join(
`
`)||void 0,children:[a("i",{}),"Contains code"]},"code"):null;return f("article",{"aria-label":t.title,className:"cs-dl-review",children:[t.cover?a("img",{alt:`${t.title} cover art`,className:"cover",
src:t.cover}):null,f("div",{className:"cs-col",children:[a("h3",{children:t.title}),a("p",{className:"cs-dl-meta",children:[t.author,t.version,IE(t,m),t.licence].filter(Boolean).join(" · ")}),a("ul",
{className:"cs-dl-findings",children:DE(t).map(E=>a("li",{children:E.message},E.message??E.code))}),f("div",{className:"cs-dl-actions",children:[...N,u&&!(tt(p)&&u.id===p.id)?f("span",{className:"cs-g\
st",children:[a("i",{}),Tr(u)]},"job"):null,C,a(z,{disabled:w,onClick:s,size:"sm",variant:"ghost",children:"Cancel"},"cancel")]})]}),g?a(Oy,{conflict:g,mode:c,onChoose:o(E=>{let S=c;d(null),k(S,{conflict:E})},
"onChoose"),onClose:o(()=>d(null),"onClose")}):null]})}o(Ly,"ReviewCard");async function zp(e,t,n){let r=await Pr(e,t,n);r.error&&I.notify({kind:"error",message:r.error})}o(zp,"changeGame");var zy=o(e=>({update:o(t=>zp(e,Gc,{id:t.id}),"update"),goBack:o(t=>zp(e,dm,{id:t.id}),
"goBack"),reinstall:o(t=>zp(e,Gc,{id:t.id,repair:!0}),"reinstall")}),"gameChanges");function OE({review:e}){let t=e.review;if(!t)return null;let n=t.error??(t.answer?.ok===!1&&!t.answer.problems?t.answer.
error:null);return n?a("p",{className:"cs-gtag bad",role:"alert",children:n}):t.answer?.ok===!1?a("ul",{className:"cs-dl-findings",role:"alert",children:t.answer.problems.map(r=>a("li",{children:r.message},
r.message))}):null}o(OE,"Read");function GE({job:e}){return f("article",{className:"cs-gcard",children:[a(Lo,{disabled:!0,game:null,label:e.title,title:e.title}),f("div",{className:"info",children:[a(
"h3",{title:e.title,children:e.title}),a("div",{className:"cs-gline",children:f("span",{className:"cs-gst warn",children:[a("i",{}),Tr(e)]})})]})]})}o(GE,"Installing");function FE({jobs:e,games:t}){let n=Object.
fromEntries(t.map(s=>[s.id,s.displayTitle||s.title])),r=[...t.map(s=>_r(e,s)),...Object.values(e).filter(s=>s.kind==="install")].filter(tt).map(s=>`${n[s.game]??s.title}: ${Tr(s)}`);return a("div",{"a\
ria-live":"polite",className:"cs-sr",children:[...new Set(r)].join(". ")})}o(FE,"Announcer");function jy({ctx:e,cards:t=[],games:n,jobs:r}){let s=_y(),i=s.review?.answer?.ok?s.review.answer:null,l=Object.
values(r).filter(c=>c.kind==="install"&&tt(c)&&c.game!==i?.id);return f("section",{"aria-label":"Downloaded",className:"cs-dl",children:[f("div",{className:"cs-dl-head",children:[a("h3",{className:"cs\
-dl-title",children:"Downloaded"}),a(Iy,{review:s})]}),a(OE,{review:s}),i?a(Ly,{ctx:e,answer:i,games:n,jobs:r,onClose:s.close},`${s.review.link}:${i.commit}`):null,t.length||l.length?a("div",{className:"\
cs-shelf",children:[...t,...l.map(c=>a(GE,{job:c},c.id))]}):null,a(Py,{ctx:e,games:n,jobs:r}),a(FE,{games:n,jobs:r})]})}o(jy,"Downloaded");function LE({hardwareOn:e,onSetUpDevice:t}){return e?f("div",{className:"cs-dev on",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Chromatic hardware tools are on"})]}):f("di\
v",{className:"cs-dev",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Playing in the emulator."}),a("span",{className:"cs-grow"}),a(z,{onClick:t,size:"sm",variant:"outline",children:"\
Set up my Chromatic"})]})}o(LE,"DeviceStrip");function Uy({game:e,hardwareOn:t,label:n="Install"}){let{ops:r}=Mp([e]),s=Fl(e,{hardwareOn:t,busy:tt(e.job)||sn(r[e.id]??e.deviceOp)});return[a(rs,{disabled:!!s,
icon:"desktop-download",run:o(()=>wi(e,"bar"),"run"),title:s??void 0,variant:"outline",children:n},"install"),a(Gp,{surface:"bar"},"dialog")]}o(Uy,"InstallButton");function zE({hardwareOn:e,onSetUpDevice:t}){
return e?f("span",{className:"cs-hwchip on",children:[a("i",{}),"Chromatic tools on"]}):f("button",{className:"cs-hwchip",onClick:t,type:"button",children:[a("i",{}),"Emulator only · Set up my Chromat\
ic"]})}o(zE,"DeviceChip");function jE({games:e,ops:t}){let n=e.map(r=>[r,Gl(t[r.id]??r.deviceOp)]).filter(([,r])=>r);return a("div",{"aria-live":"polite",className:"cs-sr",children:n.map(([r,s])=>`${r.
displayTitle||r.title}: ${s}`).join(". ")})}o(jE,"FlashAnnouncer");function UE({onNewGame:e}){return f("article",{className:"cs-gcard",children:[a("button",{"aria-label":"New game",className:"cs-cart \
ghost",onClick:e,type:"button",children:a("span",{className:"slot",children:f("span",{className:"cs-col",style:{alignItems:"center",gap:8},children:[a(L,{name:"add",size:26}),a("span",{className:"cs-e\
yebrow",children:"New game"})]})})}),f("div",{className:"info",children:[a("h3",{style:{color:"var(--ui-text-tertiary)"},children:"Blank cartridge"}),a("p",{className:"cs-gtag none",children:"Make a n\
ew game with Hermes"})]})]})}o(UE,"NewGameCard");function WE({ctx:e,games:t,jobs:n={},device:r={ops:{},check:null},libraryError:s,hardwareOn:i,onPlay:l,onNewGame:c,onSetUpDevice:d,onMakeCover:p}){let u=t.
data?.games,h=a(xy,{ctx:e,path:t.data?.gamesDir},"folder"),m=zy(e),g=f(z,{onClick:c,size:"sm",variant:"default",children:[a(L,{name:"add",size:14}),"New game"]}),b=[a(Gp,{surface:"shelf"},"flash"),a(My,
{ctx:e},"delete"),a(jE,{games:u??[],ops:r.ops},"announce")],y=o(w=>a(Cy,{ctx:e,game:w,job:_r(n,w),changes:m,deviceOp:r.ops[w.id]??w.deviceOp??null,hardwareOn:i,onCheck:r.check,onDelete:Ry,onInstall:o(
k=>wi(k,"shelf"),"onInstall"),onMakeCover:p,onPlay:l},w.id),"card"),x=a(jy,{ctx:e,cards:(u??[]).filter(w=>w.section==="downloaded").map(y),games:u??[],jobs:n},"downloaded"),K=s?a(ft,{children:s}):null;
return s&&!u?.length?[a(cl,{title:"Your games"},"head"),f("div",{className:"cs-col",style:{gap:12,maxWidth:"72ch"},children:[a("div",{role:"alert",children:K}),a("div",{children:g})]},"err")]:u?u.length?
[a(cl,{title:"Your games",children:[a(zE,{hardwareOn:i,onSetUpDevice:d},"hw"),a("span",{style:{display:"contents"},children:g},"new")]},"head"),K?a("div",{role:"alert",children:K},"err"):null,f("secti\
on",{"aria-label":"My games",className:"cs-mine",children:[a("h3",{className:"cs-dl-title",children:"My games"}),f("div",{className:"cs-shelf",children:[...u.filter(w=>w.section!=="downloaded").map(y),
a(UE,{onNewGame:c},"new")]})]},"mine"),x,h,...b]:[a(LE,{hardwareOn:i,onSetUpDevice:d},"dev"),f("div",{className:"cs-empty",children:[f("div",{className:"cs-col",children:[a("h2",{className:"cs-word cs\
-title",children:"No games yet"}),a(ft,{children:"Games you make with Hermes land here, ready to play in the emulator or install on your Chromatic."}),a("div",{className:"cs-actions",children:a(z,{onClick:c,
size:"sm",variant:"default",children:"Create a new game"})}),a("p",{className:"cs-faint",children:"Already have a GB Studio project? Ask Hermes to select it and it shows up here."}),h]}),a(by,{})]},"e\
mpty"),x,...b]:[a(cl,{title:"Your games"},"head"),a(je,{quiet:!0,children:"Reading your games…"},"wait")]}o(WE,"GamesPage");function Wy({shell:e}){let t=e.games.data?.unavailable,n=Array.isArray(t)&&
t.length?"Some games could not be read.":null,r=ky(e.ctx,e.viaProfile,e.games.data?.games),s=Mp(e.games.data?.games);return Sy(e.viaProfile),a(WE,{ctx:e.ctx,games:e.games,jobs:r,device:s,libraryError:e.
libraryError||n,hardwareOn:e.hardwareOn,onMakeCover:o(i=>{Rn("games.coverRequested",{game:i,prompt:Ny}),e.go("build",i.id)},"onMakeCover"),onNewGame:o(()=>e.go("build","new"),"onNewGame"),onPlay:e.play,
onSetUpDevice:e.setUpDevice})}o(Wy,"Games");var $y=`.cs-dl{display:flex;flex-direction:column;gap:14px;margin-top:8px}.cs-dl-head{align-items:center;display:flex;flex-wrap:wrap;gap:10px 18px}.cs-dl-title{font:700 13px/1 ${X};letter-spacing:.1em\
;margin:0;
text-transform:uppercase}.cs-dl-link{align-items:center;display:flex;flex:1 1 320px;gap:8px;max-width:560px;min-width:0}.cs-dl-link input{background:var(--ui-bg-secondary);border:1px solid var(--ui-st\
roke-secondary);
border-radius:6px;color:var(--ui-text-primary);flex:1;font:12.5px ${X};height:30px;min-width:0;padding:0 10px}.cs-dl-link input:focus-visible{outline:2px solid var(--ui-accent);outline-offset:1px}
.cs-dl-review{align-items:start;background:var(--ui-bg-quaternary);border-radius:8px;display:grid;gap:16px;grid-template-columns:auto minmax(0,1fr);max-width:720px;padding:14px}.cs-dl-review .cover{he\
ight:144px;
image-rendering:pixelated;width:160px}.cs-dl-review h3{font:700 20px/1 ${Ye};letter-spacing:.03em;margin:0;text-transform:uppercase}.cs-dl-meta{color:var(--ui-text-tertiary);font:11.5px ${X};margin:0}\

.cs-dl-findings{color:var(--ui-text-secondary);display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-dl-findings:empty{display:none}.cs-dl-actions{align-items:center\
;
display:flex;flex-wrap:wrap;gap:8px 10px;margin-top:4px}.cs-gline .cs-gst.change{line-height:1.3;white-space:normal}.cs-gline .cs-gst.change i{flex:none}.cs-dl .cs-sr{clip:rect(0 0 0 0);height:1px;ove\
rflow:hidden;
position:absolute;white-space:nowrap;width:1px}.cs-dl-conflict .cs-why{font-size:11px;font-style:normal;margin-left:8px;opacity:.8}.cs-dl-changes{display:flex;flex-direction:column;gap:12px;max-height\
:50vh;
overflow-y:auto}.cs-dl-changes h4{font:700 11px/1 ${X};letter-spacing:.08em;margin:0 0 6px;text-transform:uppercase}.cs-dl-changes ul{color:var(--ui-text-secondary);display:flex;flex-direction:column;\

font:12px ${X};gap:2px;margin:0;overflow-wrap:anywhere;padding-left:16px}@container (max-width: 520px){.cs-dl-review{grid-template-columns:1fr}}`;var qy={id:"games",label:"Games",Page:Wy,css:[uy,$y,my],register:Ay,listens:{"games.removed":fy},events:{"games.coverRequested":"Make cover art (or Finish card) was picked for a game: { game, prompt }\
. The game opens on Build with the prompt in its message box, not sent.","games.chatPromptRequested":"A prompt for a game's own Build conversation (Fix or Build in chat, the player's Ask Hermes and no\
tes): { game, prompt }. Emitted by openGameChat (app/chat-insert.js), which opens the game on Build; the prompt waits in its message box, not sent, and sending it makes and binds the conversation when\
 it has none. Never for a game without its source, which has no chat.","games.removed":"A delete removed a game, its ROM or its source, or an install overwrote a game: { id, part ('everything', 'game'\
 or 'source'), deleted (the chat ids it deleted), left (the game left the library: a whole delete that finished) }. The Studio reads the library again whichever page is shown, Build lets go of the del\
eted chats, and the emulator tab beside the chat reads the game again (gone: it closes; no ROM: its player unloads). A delete that failed part way tells what it moved too."},slots:{"games.cardMenu":"E\
xtra items at the end of a game's arrow menu on the shelf. Props: { ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }; return item(...) for a menu button. icon is a Codicon name, e.g.\
 'folder-opened', 'copy'."},contributes:{"emulator.barActions":[Uy]}};async function Ul(e,t){let n=await e(cm,{id:t,summary:!0});if(n?.ok===!0||n?.code==="NO_GAME")return n;throw new Error(n?.error||"Could not read the game build.")}o(Ul,"readGameBuildStatus");function $E({game:e,open:t}){let n=Ae({queryKey:[W,"captures",e?.id??null],queryFn:o(()=>ut(am,{id:e.id}),"queryFn"),enabled:!!(t&&e),refetchInterval:t?5e3:!1,retry:!1});if(!t)return null;let r=n.data?.
captures??[];return a("div",{className:"cs-rp-caps",children:n.isError?a(wr,{children:Je(n.error,"list captures")}):r.length?r.map(s=>f("figure",{children:[s.kind==="screenshot"||/\.png$/i.test(s.path??
"")?a("img",{alt:"",src:s.url}):a("video",{controls:!0,src:s.url}),a("figcaption",{title:s.path,children:String(s.path??"").split("/").pop()})]},s.path??s.url)):a(wr,{children:"Screenshots and videos \
you take with the camera and video buttons beside the device land here and in the game's captures folder."})})}o($E,"Captures");function Wl({ctx:e,game:t,player:n,focused:r,hardwareOn:s,capturesOpen:i,
onAsk:l,onToggleCaptures:c,onFull:d,backendReady:p=!0}){let u=t?.id===vt;return[f("div",{className:"cs-rp-bar",children:[a("span",{className:"cs-grow"}),a(xt,{label:"Lit while the player has keyboard \
focus. Keys typed on this page also reach the game.",children:f("span",{className:r?"cs-rp-focus on":"cs-rp-focus",children:[a("i",{}),a("span",{className:"cs-lbl",children:"Keyboard"})]})}),p&&t&&!u?
a(ts,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:s}}):null,kt(t)?null:a(rs,{disabled:!p||!n?.data?.url,icon:"comment-discussion",run:l,title:"Puts this frame and a note into the game's \
chat, not sent",variant:"ghost",children:"Ask Hermes"}),a(xt,{label:"Screenshots and videos of this game",children:a("span",{style:{display:"inline-flex"},children:f(z,{"aria-label":"Captures",disabled:!p||
!t,onClick:c,size:"sm",variant:i?"secondary":"ghost",children:[a(L,{name:"device-camera",size:14}),a("span",{className:"cs-lbl",children:"Captures"})]})})}),a(xt,{label:"Full screen",children:a("span",
{style:{display:"inline-flex"},children:a(z,{"aria-label":"Full screen",disabled:!n?.data?.url,onClick:d,size:"sm",variant:"ghost",children:a(L,{name:"screen-full",size:14})})})})]},"bar"),a($E,{game:t,
open:p&&i},"caps")]}o(Wl,"EmulatorBar");function $l({game:e,rebuilt:t,onReload:n,onLater:r}){return a("div",{className:"cs-rp-over",children:t?f("div",{className:"cs-reload",role:"status",children:[a("span",{className:"dot"}),f("span",{children:[
a("b",{children:`Hermes rebuilt ${e.title}`}),a("span",{className:"cs-small",children:" · the player is still running the earlier build"})]}),a("span",{className:"cs-grow"}),f(z,{onClick:n,size:"sm",
variant:"default",children:[a(L,{name:"refresh",size:14}),"Load the new build"]}),a(z,{onClick:r,size:"sm",variant:"ghost",children:"Later"})]},"reload"):null})}o($l,"OverPlayer");var Hy=".cs-bg[data-bg=platformer] canvas{bottom:0;filter:saturate(.78);image-rendering:pixelated;image-rendering:crisp-edges;left:0;opacity:.4;position:absolute}";function ql(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}o(ql,"rngOf");var it=o((e,t)=>e.x<t.x+t.w&&e.
x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,"overlap"),Nt=32;function Yy(e){let t=Math.ceil(e.W/Nt)+1,n=Math.ceil((e.H+64)/Nt)+2,r=o(()=>Array.from({length:t*n},()=>[]),"mk"),s=o((i,l)=>{let c=Math.max(0,Math.
floor(l.x/Nt)),d=Math.min(t-1,Math.floor((l.x+l.w)/Nt)),p=Math.max(0,Math.floor((l.y+64)/Nt)),u=Math.min(n-1,Math.floor((l.y+l.h+64)/Nt));for(let h=p;h<=u;h++)for(let m=c;m<=d;m++)i[h*t+m].push(l)},"p\
ut");e.gw=t,e.gh=n,e.sGrid=r(),e.oGrid=r();for(let i of e.solids)s(e.sGrid,i);for(let i of e.oneways)i.mover||s(e.oGrid,i);e.stamp=0}o(Yy,"indexColliders");function ho(e,t,n,r){let s=[],i=++e.stamp,l=Math.
max(0,Math.floor((n.x-8)/Nt)),c=Math.min(e.gw-1,Math.floor((n.x+n.w+8)/Nt)),d=Math.max(0,Math.floor((n.y-8+64)/Nt)),p=Math.min(e.gh-1,Math.floor((n.y+n.h+8+64)/Nt));for(let u=d;u<=p;u++)for(let h=l;h<=
c;h++)for(let m of t[u*e.gw+h])m._st!==i&&(m._st=i,s.push(m));if(r)for(let u of r)s.push(u);return s}o(ho,"near");function Ct(e,t,n,r=.25){let s=null,i=null,l=!1;t.vy=Math.min(t.vy+r,5);let c=e.sGrid?
ho(e,e.sGrid,{x:t.x+Math.min(0,t.vx),y:t.y+Math.min(0,t.vy),w:t.w+Math.abs(t.vx),h:t.h+Math.abs(t.vy)}):e.solids,d=e.oGrid?ho(e,e.oGrid,{x:t.x+Math.min(0,t.vx),y:t.y,w:t.w+Math.abs(t.vx),h:t.h+Math.abs(
t.vy)+2},e.movers):e.oneways,p=t.x;if(t.x+=t.vx,t.vx!==0){for(let m of c)it(t,m)&&(t.vx>0&&p+t.w<=m.x+.01?(t.x=m.x-t.w,l=!0):t.vx<0&&p>=m.x+m.w-.01&&(t.x=m.x+m.w,l=!0));t.x<0&&(t.x=0,l=!0),t.x+t.w>e.W&&
(t.x=e.W-t.w,l=!0)}let u=t.y+t.h,h=t.y;t.y+=t.vy;for(let m of c)it(t,m)&&(t.vy>0&&u<=m.y+.01?(t.y=m.y-t.h,t.vy=0,s=m):t.vy<0&&h>=m.y+m.h-.01&&(t.y=m.y+m.h,t.vy=0,i=m));if(!n&&t.vy>=0)for(let m of d){let g=m.
y;t.x+t.w>m.x&&t.x<m.x+m.w&&u<=g+.01+Math.max(0,m.dy||0)+(m.dy<0?-m.dy:0)&&t.y+t.h>=g&&(t.y=g-t.h,t.vy=0,s=m)}return{ground:s,bumped:i,wall:l}}o(Ct,"physStep");function Qy(e,t,n){let r={x:t,y:n,w:1,h:1};
for(let s of ho(e,e.sGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+s.h)return!0;for(let s of ho(e,e.oGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+4)return!0;return!1}o(Qy,"solidAt");var go=2,Vy=1e3/60,qE=150,HE=o(([e,t,n])=>.2126*e+.7152*t+.0722*n>140?"day":"night","skyFor");function YE(e,t){let n=t.getBoundingClientRect(),r=[];for(let s of e.querySelectorAll("[data-at-flat]")){if(s.
getAttribute?.("data-at-flat")==="arrival")continue;let i=s.getBoundingClientRect();i.width>=4&&r.push([Math.floor((i.left-n.left)/go),Math.ceil((i.right-n.left)/go)])}return r}o(YE,"flatSpans");function Jy({
host:e,canvasEl:t,makeWorld:n,env:r,seed:s}){let{raf:i,caf:l,setTimer:c,clearTimer:d,afterPaint:p,getStyle:u,observeLayout:h,motion:m,isHidden:g,onVisibilityChange:b,onThemeChange:y}=r,x=null,K="",w="",
k="",A=null,v=null,N=null,T=0,C=null,E=null,S=o(()=>!!m?.matches,"still");e.style.setProperty("--cs-at-ground",`${48*go}px`);let _=o(()=>{A!==null&&l(A),A=null,N=null},"pause"),R=o(H=>{if(A=null,g()||
S()){_();return}T+=Math.min(100,H-(N??H)),N=H;let q=0;for(;T>=Vy&&q<4;)x.step(),T-=Vy,q++;q&&x.render(),A=i(R)},"frame"),P=o(()=>{if(v=null,g())return;let H={width:e.offsetWidth,height:e.offsetHeight};
if(H.width<40||H.height<40){_();return}let q=Math.ceil(H.width/go),re=Math.ceil(H.height/go),J=!!e.querySelector?.('[data-at-flat="arrival"]'),V=YE(e,t),oe=JSON.stringify(V),ie=ma(e,u),te=HE(ie.rgb);if(ie.
css!==k&&e.style.setProperty("--cs-at-bg",ie.css),k=ie.css,!x||x.W!==q||x.H!==re||K!==oe){let Ce=x;if(x=n(s),x.build(q,re,{flat:V}),K=oe,t.style.width=`${q*go}px`,t.style.height=`${re*go}px`,x.attach(
t,te),S())for(let Q=0;Q<90;Q++)x.step();Ce&&Object.assign(x,{score:Ce.score,coinsGot:Ce.coinsGot}),(J||Ce?.arriving)&&(x.arrive(),x.arriving=J),x.render()}else w!==te&&(x.setPalette(te),x.render());!!x.
arriving!==J&&(J&&x.arrive(),x.arriving=J,x.render()),w=te,!S()&&A===null&&(A=i(R))},"sync"),M=o((H,q=!x)=>{g()||v!==null||C||(q?C=p(()=>{C=null,P()}):v=c(P,H))},"schedule"),O=o(()=>{C?.(),C=null,v!==
null&&d(v),v=null},"cancelSync"),F=o(()=>{(g()||S())&&_(),!C&&(O(),M(0))},"motionChanged"),U=o(()=>{if(g())_(),e.style.removeProperty("--cs-at-bg"),k="",E?.(),E=null;else if(!E){let H=h("data-at-flat",
()=>M(qE)),q=y(()=>M(0));E=o(()=>{H(),q()},"unwatchPage")}O(),M(0,!0)},"visibilityChanged"),j=b(U);return m?.addEventListener("change",F),U(),()=>{_(),O(),E?.(),j(),e.style.removeProperty("--cs-at-bg"),
e.style.removeProperty("--cs-at-ground"),m?.removeEventListener("change",F)}}o(Jy,"runAttract");function Zy(e){let t=[],n=o(i=>i>=1&&i<=8,"isTop");for(let i=0;i<e.rows;i++){let l=0;for(;l<e.cols;){let c=e.at(l,i);if(n(c)&&!n(e.at(l,i-1))){let d=l;for(;d+1<e.cols&&n(e.at(d+1,i))&&!n(e.at(d+1,i-1));)
d++;t.push({x0:l*24,x1:(d+1)*24,y:e.oy+i*24}),l=d+1}else l++}}let r=[];for(let i of t){let l=Math.max(0,i.x0),c=Math.min(e.W,i.x1);c-l>=12&&r.push({...i,x0:l,x1:c})}let s=[];for(let i of r)for(let l of QE(
e,i))l.id=s.length,s.push(l);e.surfaces=s}o(Zy,"buildSurfaces");function QE(e,t){let n=o(c=>{let d={x:c-10/2,y:t.y-28,w:10,h:28-.5};for(let p of ho(e,e.sGrid,d))if(it(d,p))return!1;return!0},"standFre\
e"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1),i=[],l=null;for(let c=Math.ceil(r);c<=s+1;c++){let d=c<=s&&n(c);d&&l===null&&(l=c),!d&&l!==null&&(c-1-l>=2&&i.push({...t,x0:Math.max(t.x0,l-
4),x1:Math.min(t.x1,c-1+4),l,r:c-1}),l=null)}return!i.length&&s<r&&n((t.x0+t.x1)/2)&&i.push({...t,l:(t.x0+t.x1)/2,r:(t.x0+t.x1)/2}),i}o(QE,"standRuns");function VE(e,t){let n=o((i,l)=>{let c={x:i-10/2,
y:l-28,w:10,h:28-.5};for(let d of ho(e,e.sGrid,c))if(it(c,d))return!1;return!0},"standFree"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1);for(s<r&&(r=s=(t.x0+t.x1)/2);r<=s&&!n(r,t.y);)r++;for(;s>=
r&&!n(s,t.y);)s--;return t.l=r,t.r=s,s>=r}o(VE,"trimSpan");function xo(e,t,n){let r=null;for(let s of e.surfaces)Math.abs(s.y-n)<.6&&t>=s.x0-10/2&&t<=s.x1+10/2&&(!r||t>=s.x0&&t<=s.x1)&&(r=s);return r}
o(xo,"surfaceAt");function Qn(e,t,n,r,s){let i={x:t-10/2,y:n-28,w:10,h:28,vx:0,vy:r==="jump"||r==="djump"?-6.6:0},l=r!=="walk",c=r==="through"?14:0,d=n,p=r!=="djump";for(let u=0;u<200;u++){d=Math.min(
d,i.y+28),!p&&u>0&&i.vy>=-.5&&(i.vy=-5.2,p=!0);let h=i.x+10/2,m=Math.abs(s-h)>1.2?Math.sign(s-h):0;i.vx=m*1.4;let g=Ct(e,i,c>0||!1,.25);if(c>0&&c--,i.y>e.H+10)return null;if(g.ground){if(g.ground.mover)
return null;if(!l){if(m===0)return null;continue}if(u===0)continue;return{s:xo(e,i.x+10/2,i.y+28),frames:u,rise:n-d}}l=!0}return null}o(Qn,"simulate");function e0(e,t,n,r){let s={x:t-10/2,y:n-28,w:10,
h:28,vx:0,vy:-6.6},i=[];for(let l=0;l<200;l++){let c=s.x+10/2;s.vx=Math.abs(r-c)>1.2?Math.sign(r-c)*1.4:0;let d=Ct(e,s,!1,.25);if(s.y>e.groundY+10)return null;if(i.push({x:s.x+10/2,y:s.y+28*.45}),d.ground&&
l>0)return d.ground.mover?null:i}return null}o(e0,"trail");function Up(e,t,n){let r={x:t.x,y:t.y,w:10,h:28,vx:0,vy:t.vy};for(let s=0;s<200;s++){let i=r.x+10/2;r.vx=Math.abs(n-i)>1.2?Math.sign(n-i)*1.4:
0;let l=Ct(e,r,!1,.25);if(r.y>e.groundY+10)return null;if(l.ground)return l.ground.mover?null:xo(e,r.x+10/2,r.y+28)}return null}o(Up,"landsFrom");var Xy=[-120,-84,-60,-42,-27,-14,0,14,27,42,60,84,120];
function t0(e,t){let n=new Map,r=o((c,d,p,u)=>{if(!c||!c.s||c.s===t)return;let h=c.frames+24+(u==="walk"?0:u==="djump"?16:6),m=n.get(c.s.id);(!m||h<m.cost)&&n.set(c.s.id,{to:c.s.id,tx:d,lx:p,mode:u,cost:h})},
"keep"),s=new Set([Math.round(t.l),Math.round(t.r)]),i=Math.max(16,(t.r-t.l)/9);for(let c=t.l+i;c<t.r-6;c+=i)s.add(Math.round(c));let l=e.oneways.some(c=>!c.mover&&Math.abs(c.y-t.y)<.5&&c.x<=t.x0+1&&c.
x+c.w>=t.x1-1);for(let c of s){for(let d of Xy)r(Qn(e,c,t.y,"jump",c+d),c,c+d,"jump");for(let d of Xy)r(Qn(e,c,t.y,"djump",c+d),c,c+d,"djump");if(l)for(let d of[-21,0,21])r(Qn(e,c,t.y,"through",c+d),c,
c+d,"through")}for(let[c,d]of[[Math.round(t.l),-1],[Math.round(t.r),1]])for(let p of[18,36,60,90])r(Qn(e,c,t.y,"walk",c+d*p),c,c+d*p,"walk");return[...n.values()]}o(t0,"edgesFor");function Yl(e,t){let n=e.
oneways,r=e.movers;e.oneways=e.oneways.filter(s=>!s.mover),e.movers=[];try{return t()}finally{e.oneways=n,e.movers=r}}o(Yl,"withoutMovers");function n0(e){Yl(e,()=>{for(let t of e.surfaces)e.edges.set(
t.id,t0(e,t))})}o(n0,"buildEdges");function r0(e,t){let n=e.surfaces.filter(c=>Math.abs(c.y-e.groundY)<1),r=o(()=>{let c=new Set;for(let d of n)if(!c.has(d.id))for(let p of yo(e,d.id).dist.keys())c.add(
p);return c},"reach"),s=o(c=>Math.round((c-e.oy)/24),"rowOf"),i=new Set,l=0;for(let c=0;c<90;c++){let d=r(),p=e.surfaces.filter(v=>!d.has(v.id)&&!i.has(v.id)).sort((v,N)=>N.y-v.y);if(!p.length)break;let u=p[0],
h=s(u.y),m=Math.floor(u.x0/24),g=Math.ceil(u.x1/24)-1,b=null,y=o((v,N)=>{if(v>=e.gTop-1||N<0||N+2>=e.cols)return!1;for(let T=N;T<N+3;T++)if(!t(T,v)||e.at(T,v)!==0||e.at(T,v-1)!==0||e.at(T,v-2)!==0||e.
at(T,v+1)!==0||T>0&&e.at(T-1,v)!==0&&T===N||e.at(T+1,v)!==0&&T===N+2)return!1;return!0},"tryAt");for(let v of[3,2]){for(let N of[m-1,g-1,m-3,g+1,Math.floor((m+g)/2)-1,m-4,g+2])if(y(h+v,N)){b={r:h+v,c:N};
break}if(b)break}if(!b){i.add(u.id);continue}let{r:x,c:K}=b;for(let v=K;v<K+3;v++)e.grid[x*e.cols+v]=5;let w={x:K*24,y:e.oy+x*24,w:72,h:8,kind:"ledge",step:!0};e.oneways.push(w);let k=e.gw;for(let v=Math.
max(0,Math.floor((w.y+64)/Nt));v<=Math.min(e.gh-1,Math.floor((w.y+w.h+64)/Nt));v++)for(let N=Math.max(0,Math.floor(w.x/Nt));N<=Math.min(k-1,Math.floor((w.x+w.w)/Nt));N++)e.oGrid[v*k+N].push(w);let A={
x0:w.x,x1:w.x+w.w,y:w.y,id:e.surfaces.length};if(!VE(e,A)){i.add(u.id);continue}e.surfaces.push(A),Yl(e,()=>{for(let v of e.surfaces)(v===A||Math.abs(v.y-A.y)<160&&v.x1>A.x0-160&&v.x0<A.x1+160)&&e.edges.
set(v.id,t0(e,v))}),l++}return l}o(r0,"connect");function yo(e,t){let n=new Map([[t,0]]),r=new Map,s=new Set;for(;;){let i=null,l=1/0;for(let[c,d]of n)!s.has(c)&&d<l&&(l=d,i=c);if(i===null)break;s.add(
i);for(let c of e.edges.get(i)||[]){let d=l+c.cost;d<(n.get(c.to)??1/0)&&(n.set(c.to,d),r.set(c.to,{from:i,e:c}))}}return{dist:n,prev:r}}o(yo,"shortest");function o0(e,t,n){let r=n,s=null,i=0;for(;r!==
t&&i++<200;){let l=e.prev.get(r);if(!l)return null;s=l.e,r=l.from}return s}o(o0,"firstEdge");function s0(e,t){let n=e.W,r=e.H,s=e.cols;e.coinSpots=[],e.arcs=[];let i=o(b=>{for(let y of e.solids)if(it({x:b.x-2,y:b.y-2,w:b.w+4,h:b.h+4},y))return!0;for(let y of e.oneways)if(!y.mover&&it({x:b.x-1,
y:b.y,w:b.w+2,h:b.h+3},y))return!0;return b.x<2||b.x+b.w>n-2||b.y<14},"blocked"),l=n*r>38e4?56:42,c=o(b=>e.coinSpots.some(y=>Math.hypot(y.x-b.x,y.y-b.y)<l),"crowded"),d=o((b,y)=>{let x=[];for(let K of b){
let w={x:K.x,y:K.y,w:12,h:16};if(i(w)||c(w))return null;x.push(K)}for(let K of x)y&&(K.arc=y),e.coinSpots.push(K);return x},"add"),p=e.surfaces.map(b=>b.id).sort(()=>t()-.5),u=Math.max(3,Math.round(s/
5));Yl(e,()=>{for(let b of p){if(e.arcs.length>=u)break;let y=e.surfaces[b],x=(e.edges.get(b)||[]).filter(K=>K.mode==="jump"&&Math.abs(K.lx-K.tx)>=40&&e.surfaces[K.to].y<=y.y+4).sort(()=>t()-.5);for(let K of x){
let w=e0(e,K.tx,y.y,K.lx);if(!w)continue;let k=[],A=null;for(let E of w)(!A||Math.hypot(E.x-A.x,E.y-A.y)>=30)&&(k.push({x:Math.round(E.x)-6,y:Math.round(E.y)-8}),A=E);let v=k.slice(1,-1).filter(E=>!i(
{x:E.x,y:E.y,w:12,h:16}));if(v.length<3)continue;let N=Math.floor((v.length-Math.min(4,v.length))/2),T={from:b,to:K.to,tx:K.tx,lx:K.lx,coins:[]},C=d(v.slice(N,N+Math.min(4,v.length)),T);if(C){T.coins=
C,e.arcs.push(T);break}}}});let h=Math.max(30,Math.round(n*r/9e3)),m=[[],[],[],[]];for(let b of e.surfaces)b.r-b.l>=34&&m[Math.min(3,Math.floor(b.y/(e.groundY/4+.01)))].push(b);for(let b of m)b.sort(()=>t()-
.5);let g=[];for(let b=0;m.some(y=>y.length);b++){let y=m[b%4];y.length&&g.push(y.shift())}for(let b of g){if(e.coinSpots.length>=h)break;if(e.arcs.some(K=>K.from===b.id||K.to===b.id)&&t()<(l<50?.2:.6))
continue;let y=Math.max(1,Math.floor((b.r-b.l)/200)),x=(b.r-b.l)/y;for(let K=0;K<y&&e.coinSpots.length<h;K++){let w=b.l+K*x,k=w+x,A=k-w>=90&&t()<.6?3:2,v=30,N=t()<.25?52:0,T=(A-1)*v,C=w+T/2+t()*Math.max(
0,k-w-T);d(Array.from({length:A},(E,S)=>({x:Math.round(C+(S-(A-1)/2)*v)-6,y:b.y-22-N})))}}e.coinSpots=e.coinSpots.filter(b=>{if(b.arc)return!0;let y={x:b.x,y:b.y,w:12,h:16},x=null;for(let k of e.surfaces)
b.x+6>=k.l-1&&b.x+6<=k.r+1&&k.y>=b.y+16&&(!x||k.y<x.y)&&(x=k);if(!x)return!1;let K={x:b.x+6-10/2,y:x.y-28,w:10,h:28,vx:0,vy:0};if(it(K,y))return!0;let w={...K,vy:-6.6};for(let k=0;k<90;k++){if(Ct(e,w,
!1),it(w,y))return!0;if(w.vy===0&&k>2)break}return!1})}o(s0,"placeCoins");function i0(e,t,n,{flat:r=[]}={}){let s=ql(n),i=Math.ceil(e/24),l=Math.max(4,Math.floor(t/24)),c=t-l*24,d=new Uint8Array(i*l),p=o((R,P)=>R<0||R>=i||P<0||P>=l?0:d[P*i+R],"at"),u=o((R,P,M)=>{R>=0&&R<i&&
P>=0&&P<l&&(d[P*i+R]=M)},"set"),h=o(R=>c+R*24,"cellY"),m=o((R,P)=>P>=1,"free"),g=l-2;for(let R=0;R<i;R++)u(R,g,1),u(R,g+1,2);let b=new Uint8Array(i),y=o((R,P)=>{for(let M=Math.max(0,R);M<=Math.min(i-1,
P);M++)b[M]=1},"claim"),x=o((R,P)=>{for(let M=R;M<=P;M++)if(M<2||M>i-3||b[M])return!1;return!0},"open"),K=[],w=o((R,P,M)=>{for(let O=1;O<=M;O++)u(R,g-O,6),u(R+1,g-O,6);K.push({c:R,dir:P,h:M,x:R*24,y:h(
g-M),timer:60+Math.floor(s()*300)}),y(R-1,R+2)},"pipe");for(let[R,P]of r)y(Math.floor(R/24)-1,Math.ceil(P/24));if(i>=10&&l>=6){!b[1]&&!b[2]&&(w(1,1,2),y(0,4)),!b[i-3]&&!b[i-2]&&(w(i-3,-1,2),y(i-5,i-1));
let R=Math.floor(i/26);for(let P=0;P<R*3&&K.length<2+R;P++){let M=4+Math.floor(s()*(i-8));x(M-1,M+2)&&w(M,s()<.5?-1:1,2)}}let k=[];if(i>=14){let R=Math.max(1,Math.round(i/18));for(let P=0;P<R*6&&k.length<
R;P++){let O=3+Math.floor(s()*(i-6-2));if(x(O-2,O+2+1)){for(let F=O;F<O+2;F++)u(F,g,0),u(F,g+1,0);k.push({c0:O,c1:O+2-1}),y(O-2,O+2+1)}}}if(l>=9){let R=Math.floor(i/22);for(let P=0,M=0;P<R*6&&M<R;P++){
let O=2+Math.floor(s()*2),F=3+Math.floor(s()*(i-6-2*O));if(x(F-1,F+2*O)){for(let U=0;U<O;U++)for(let j=0;j<=U;j++)u(F+U,g-1-j,8),u(F+2*O-1-U,g-1-j,8);y(F-1,F+2*O),M++}}}if(l>=18){let R=Math.floor(i/30);
for(let P=0,M=0;P<R*8&&M<R;P++){let O=4+Math.floor(s()*Math.min(6,l/4)),F=4+Math.floor(s()*(i-9)),U=x(F-1,F+2);for(let j=1;j<=O+2&&U;j++)for(let H=F-1;H<=F+2;H++)(!m(H,g-j)||p(H,g-j)!==0)&&(U=!1);if(U){
for(let j=1;j<=O;j++)u(F,g-j,8),u(F+1,g-j,8);u(F-1,g-O,5),u(F+2,g-O,5),y(F-1,F+2),M++}}}let A=[],v=o((R,P,M=3)=>{for(let O=0;O<=M;O++)if(p(R,P+O)!==0&&O>0)return!1;return p(R,P)===0},"clear");{let R=[];
for(let P=g-3;P>=1;P-=3)R.push(P);R[R.length-1]>1&&R.push(1),R.forEach((P,M)=>{let O=M===R.length-1,F=(M%2?0:3)+Math.floor(s()*2),U="";for(;F<i;){let j=O?3+Math.floor(s()*3):3+Math.floor(s()*2),H=[];for(let te=F;te<
Math.min(i,F+j);te++)H.push(te);let q=o(te=>p(te,P-1)===0&&(P<2||p(te,P-2)===0),"head"),re=H.filter(te=>m(te,P)&&p(te,P)===0&&q(te)&&v(te,P,2)),J=H.filter(te=>m(te,P)&&p(te,P)===0&&q(te)&&v(te,P,2)),V=s();
(O||M===0)&&(V=0);let oe=V<.52?"ledge":V<.84?"brick":"qline";oe===U&&oe!=="ledge"&&(oe="ledge"),oe==="island"&&(P>g-4||J.length<3||J.some(te=>!m(te,P+1)||p(te,P+1)!==0))&&(oe="ledge"),(oe==="brick"||oe===
"qline")&&J.length<3&&(oe="ledge");let ie=!1;if(oe==="ledge")for(let te of re)u(te,P,5),ie=!0;else if(oe==="brick"){for(let Ce of J)u(Ce,P,3);let te=J[1+Math.floor(s()*(J.length-2))];u(te,P,4),ie=!0}else if(oe===
"island"){for(let te of J)u(te,P,1),u(te,P+1,2);ie=!0}else{for(let te=0;te<J.length;te+=2)u(J[te],P,4);ie=!0}ie&&(U=oe),F+=j+(ie?2+Math.floor(s()*2):1)}})}let N=[];if(e>=300&&l>=8)for(let R of[1,-1]){
let P=Math.max(4,Math.floor(i/4)),M=[];for(let U=3;U<g-3;U++)for(let j=0;j<P;j++){let H=R>0?i-1-j:j;(p(H,U)===5||p(H,U)===3)&&p(H,U-1)===0&&p(H-R,U-1)===0&&m(H,U-1)&&M.push([H,U])}if(!M.length)continue;
let[O,F]=M[Math.floor(s()*M.length)];u(O,F-1,7),N.push({c:O,r:F-1,x:O*24,y:h(F-1),timer:100+Math.floor(s()*200),dir:-R})}let T=null;if(i>=18){for(let R=i-5;R>i-11;R--)if(p(R,g)===1&&p(R,g-1)===0&&p(R+
1,g-1)===0){T={x:R*24+11,y:h(g),h:Math.min(5,g-2)*24};break}}for(let R of k){let P=g-3,M=R.c0*24-40,O=(R.c1+1)*24-8+48;for(let F=Math.floor(M/24)-1;F<=Math.ceil(O/24);F++)for(let U of[P,P-1])p(F,U)===
5&&u(F,U,0);for(let F=Math.floor(M/24)-2;F<=Math.ceil(O/24)+1;F++)for(let U of[P-2,P-3])(p(F,U)===3||p(F,U)===4)&&u(F,U,5)}let C=[],E=[];for(let R=0;R<l;R++){let P=0;for(;P<i;){let M=p(P,R);if(M===1||
M===2||M===3||M===6||M===7||M===8){let O=P;for(;O+1<i&&[1,2,3,6,7,8].includes(p(O+1,R));)O++;C.push({x:P*24,y:h(R),w:(O-P+1)*24,h:24,kind:"tile"}),P=O+1}else if(M===4){let O={c:P,r:R,x:P*24,y:h(R),active:!0,
bump:0,reset:0};A.push(O),C.push({x:O.x,y:O.y,w:24,h:24,kind:"block",ref:O}),P++}else if(M===5){let O=P;for(;O+1<i&&p(O+1,R)===5;)O++;E.push({x:P*24,y:h(R),w:(O-P+1)*24,h:8,kind:"ledge"}),P=O+1}else P++}}
let S=[];for(let R of k){let P=h(g-3);if(P<48)continue;let M=R.c0*24-40,O=(R.c1+1)*24-8,F={x:M,y:P,w:48,h:8,x0:M,x1:O,vx:.5,dx:0,dy:0,mover:!0,kind:"mover"};S.push(F),E.push(F)}let _={W:e,H:t,cols:i,rows:l,
oy:c,gTop:g,grid:d,at:p,solids:C,oneways:E,surfaces:[],edges:new Map,blocks:A,pipes:K,pits:k,movers:S,cannons:N,flag:T,rng:s,groundY:h(g)};Yy(_),Zy(_),n0(_),_.steps=r0(_,m),s0(_,s),_.decos=[];for(let R=0;R<
i;R++){if(p(R,g)!==1||p(R,g-1)!==0)continue;let P=s();P<.22?_.decos.push({type:"bush",x:R*24,y:_.groundY}):P<.36?_.decos.push({type:"flower",x:R*24+4,y:_.groundY,ph:Math.floor(s()*60)}):P<.42&&_.decos.
push({type:"tree",x:R*24,y:_.groundY})}return _}o(i0,"buildLevel");var a0={pickGoal(e){let t=this.L,n=this.girl,r=yo(t,e.id),s=[],i=o((h,m,g)=>{let b=null;for(let y of t.surfaces)h>=y.x0-2&&h<=y.x1+2&&y.y>=m&&y.y-m<=g&&(!b||y.y<b.y)&&(b=y);return b},"below"),l=this.coinsLeft(),
c=l.all?1-l.n/l.all:0;for(let h of this.coins){if(!h.on||h.arc||h.loose&&!h.rest||h.skipUntil>this.frame)continue;let m=i(h.x+6,h.y+16,70);if(!m)continue;let g=r.dist.get(m.id);g!==void 0&&s.push({kind:"\
coin",ref:h,s:m,x:h.x+6,jump:h.y+16<m.y-28+2,w:(h.loose?2.2:1+this.rng()*.5)*(1+2*c),cost:g,far:c>.5})}for(let h of t.arcs){let m=h.live.filter(b=>b.on).length;if(!m||h.skipUntil>this.frame)continue;let g=r.
dist.get(h.from);g!==void 0&&s.push({kind:"arc",ref:h,s:t.surfaces[h.from],x:h.tx,jump:!1,w:(.5+.35*m)*(1+2*c),cost:g,far:c>.5})}for(let h of t.blocks){if(!h.active||h.skipUntil>this.frame)continue;let m=i(
h.x+24/2,h.y+24,70);if(!m)continue;let g=r.dist.get(m.id);g!==void 0&&s.push({kind:"block",ref:h,s:m,x:h.x+24/2,jump:!0,w:1.3,cost:g})}for(let h of this.items){let m=i(h.x+11,h.y+h.h-1,40);if(!m)continue;
let g=r.dist.get(m.id);g!==void 0&&s.push({kind:"item",ref:h,s:m,x:h.x+11,jump:!1,w:4,cost:g})}let d=t.surfaces.filter(h=>h!==e&&r.dist.has(h.id));for(let h of d){let m=this.frame-(n.seen.get(h.id)??-1e9),
g=Math.min(1,m/2400);if(g<.25)continue;let b=Math.abs(h.y-t.groundY)<1,y=(t.groundY-h.y)/t.groundY;s.push({kind:"wander",s:h,x:h.l+this.rng()*(h.r-h.l),jump:!1,w:g*(b?1.5:1+.35*y),cost:r.dist.get(h.id),
far:!0})}let p=null,u=-1;for(let h of s){if((h.kind==="block"||h.kind==="coin")&&Math.abs(Math.max(h.s.l,Math.min(h.s.r,h.x))-h.x)>(h.kind==="block"?6:8))continue;let m=h.w*(.6+this.rng()*.8)/(1+h.cost/
(h.far?520:140));m>u&&(u=m,p=h)}p&&(p.x=Math.max(p.s.l,Math.min(p.s.r,p.x))),n.goalTries=0,n.goal=p,n.goalT=720,n.paths=r,n.pathsFrom=e.id},goalValid(e){return e?e.kind==="coin"?e.ref.on:e.kind==="blo\
ck"?e.ref.active:e.kind==="item"?this.items.includes(e.ref):e.kind==="arc"?e.ref.live.some(t=>t.on):!0:!1},safeJump(e,t,n,r,s="jump"){let i=this.L,l={x:e-10/2,y:t-28,w:10,h:28,vx:0,vy:-6.6},c=s!=="dju\
mp",d=!1,p={x:r.x-2,y:r.y,w:r.w+4,h:r.h};for(let u=0;u<160;u++){!c&&u>0&&l.vy>=-.5&&(l.vy=-5.2,c=!0);let h=l.x+10/2;l.vx=Math.abs(n-h)>1.2?Math.sign(n-h)*1.4:0;let m=l.y+28,g=Ct(i,l,!1);if(r.path){let b=r.
path(u+1);p.x=b.x-2,p.y=b.y}else p.x+=r.vx;if(!d&&it(l,p)){if(!(r.stompable&&l.vy>0&&m<=p.y+3))return!1;d=!0}if(g.ground&&u>0){let b=r.path?r.path(u+10):null,y=b?{x:b.x-2,y:b.y,w:p.w,h:p.h}:{x:p.x+r.vx*
10,y:p.y,w:p.w,h:p.h};return(d||!it(l,y))&&!!xo(i,l.x+10/2,l.y+28)}if(l.y>i.H)return!1}return!1},jumpSafe(e,t="jump"){let n=this.girl,r=n.x+10/2,s=n.y+28;for(let i of this.enemies)if(i.state==="walk"&&
Math.abs(i.x+i.w/2-r)<110&&Math.abs(i.y+i.h-s)<64&&!this.safeJump(r,s,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,path:this.enemyPath(i),stompable:i.kind!=="spiny"},t))return!1;for(let i of this.bullets)if(Math.
abs(i.x+8-r)<120&&Math.abs(i.y-s)<140&&!this.safeJump(r,s,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,stompable:!0},t))return!1;for(let i of this.bats){if(i.dead)continue;let l=o(d=>({x:i.x+1+i.vx*d,y:i.baseY+
Math.sin((i.t+d)*.045)*20}),"path"),c=l(0);if(Math.abs(c.x+10-r)<160&&c.y>s-170&&c.y<s+20&&!this.safeJump(r,s,e,{...c,w:20,h:12,path:l,stompable:!1},t))return!1}return!0},airBusy(){let e=this.girl,t=e.
x+10/2,n=e.y+28;for(let r of this.bullets){let s=t-(r.x+8);if(Math.sign(s)===Math.sign(r.vx)&&Math.abs(s)<120&&r.y>n-110&&r.y<n-6)return!0}return!1},replanAir(){let e=this.girl,t=e.x+10/2,n=e.exec?e.exec.
target:t;e.exec||(e.exec={mode:"jump",target:t,left:!0,t:0,dj:!0});for(let r of[0,14,-14,28,-28,42,-42,60,-60,84,-84])if(Up(this.L,e,n+r)){e.exec.target=n+r;return}for(let r of[0,20,-20,40,-40,70,-70,
100,-100])if(Up(this.L,e,t+r)){e.exec.target=t+r;return}},startExec(e,t){let n=this.girl;n.exec={mode:e,target:t,left:e!=="walk",t:0,dj:e!=="djump"},(e==="jump"||e==="djump")&&(n.vy=-6.6,n.ground=null),
e==="through"&&(n.through=14,n.ground=null)},threat(){let e=this.girl,t=e.x+10/2,n=e.y+28;for(let r of this.enemies){if(r.state!=="walk")continue;let s=r.x+r.w/2;if(Math.abs(r.y+r.h-n)>=(r.kind==="blo\
b"?40:6))continue;let i=Math.sign(t-s)===Math.sign((r.kind==="blob"?r.dir:r.vx)||1),l=!i&&Math.sign(s-t)===Math.sign(e.vx)&&e.vx!==0;if(i&&Math.abs(s-t)<64||l&&Math.abs(s-t)<32){let c=Math.sign(s-t||1)*
42,d=r.kind!=="spiny"&&this.rng()<.3;return{x:d?s+r.vx*22:s+c,alt:[s+c,s+r.vx*22,s+c*1.6,t],stomp:d,from:s,need:r.kind==="blob"?30:20,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,path:this.enemyPath(r),stompable:r.
kind!=="spiny"}}}}for(let r of this.bullets){let s=r.x+8;if(r.y+11>e.y&&r.y<n&&Math.abs(s-t)<64&&Math.sign(t-s)===Math.sign(r.vx))return{x:t,alt:[t,t-Math.sign(r.vx)*20,t+Math.sign(r.vx)*20],stomp:!1,
from:s,need:n-r.y+2,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,stompable:!0}}}for(let r of this.bats){if(r.dead)continue;let s=r.x+11,i=r.baseY+Math.sin(r.t*.045)*20;if(i+12>e.y-4&&i<n&&Math.abs(s-t)<64&&Math.
sign(t-s)===Math.sign(r.vx))return{x:t-Math.sign(r.vx)*6,stomp:!1,from:s,need:1/0}}return null},watchdog(){let e=this.girl,t=e.x+10/2,n=e.y+28;if(e.ground){let c=e.ground.mover?null:xo(this.L,t,n),d=e.
ground.mover?"mover":c?c.id:null;d!==null&&d!==e.pace?.key&&(e.pace={key:d,t:this.frame})}let r=e.pace&&this.frame-e.pace.t>1200;if(!r&&(!e.wd||Math.abs(t-e.wd.x)>40||Math.abs(n-e.wd.y)>40||e.stun>0)){
e.wd={x:t,y:n,t:this.frame};return}if(!r&&this.frame-e.wd.t<360||!e.ground)return;e.wd={x:t,y:n,t:this.frame},e.pace&&(e.pace.t=this.frame),this.stats.unsticks++,e.goal&&(e.goal.ref&&(e.goal.ref.skipUntil=
this.frame+2400),e.seen.set(e.goal.s.id,this.frame)),e.goal=null,e.exec=null,e.retreat=0,e.wait=0;let s=e.ground&&!e.ground.mover?xo(this.L,t,n):null;if(!s){for(let c of["jump","djump","walk"])for(let d of[
56,-56,84,-84,28,-28,40,-40]){let p=Qn(this.L,t,n,c,t+d);if(p&&p.s){this.startExec(c,t+d);return}}return}let i=yo(this.L,s.id),l=this.L.surfaces.filter(c=>i.dist.has(c.id)&&Math.hypot((c.l+c.r)/2-t,c.
y-n)>160);if(l.length){let c=l[Math.floor(this.rng()*l.length)];e.goal={kind:"wander",s:c,x:(c.l+c.r)/2,jump:!1,w:1,cost:i.dist.get(c.id)},e.goalT=900,e.paths=i,e.pathsFrom=s.id}},updateGirl(){let e=this.
girl,t=this.L;this.watchdog(),e.inv>0&&e.inv--,e.power>0&&(e.power--,this.frame%3===0&&this.parts.push({type:"spark",x:e.x+10/2-3+(this.rng()-.5)*8,y:e.y+6+this.rng()*14,t:0,life:14})),e.ground&&e.ground.
mover&&(e.x+=e.ground.dx);let n=0,r=e.x+10/2,s=e.y+28;if(e.stun>0)e.stun--,n=0,e.vx*=.92,e.stun===0&&!e.ground&&this.replanAir();else if(e.exec){let c=e.exec;c.t++,!c.dj&&!e.ground&&e.vy>=-.5&&(c.dj=!0,
e.vy=-5.2,e.spin=16,this.puff(r,s)),n=Math.abs(c.target-r)>1.2?Math.sign(c.target-r):0,e.ground||(c.left=!0),(e.ground&&c.left&&c.t>1||c.t>200)&&(e.exec=null,e.ground&&this.dust(r,s))}else if(e.ground){
let c=e.ground.mover?null:xo(t,r,s),d=this.threat(),p=null;if(d&&e.inv===0){let u=d.box?[d.x,...d.alt||[]]:[d.x,r,r-Math.sign(d.x-r)*42];for(let h of u)if(d.box?this.safeJump(r,s,h,d.box):(()=>{let m=Qn(
t,r,s,"jump",h);return m&&m.s&&m.rise>=d.need})()){p=h;break}if(p===null&&!e.retreat){let h=Math.max(c?c.l:r,Math.min(c?c.r:r,r+Math.sign(r-d.from||1)*60));Math.abs(h-r)>8&&(e.retreat=50,e.retreatTo=h)}}
if(e.retreat>0)e.retreat--,n=Math.abs(e.retreatTo-r)>1.2?Math.sign(e.retreatTo-r):0,(n===0||e.retreat===0)&&(e.retreat=0);else if(p!==null)this.startExec("jump",p),n=Math.abs(p-r)>1.2?Math.sign(p-r):0;else if(c){
e.seen.set(c.id,this.frame),e.goal&&e.goalT<=1&&e.goal.ref&&(e.goal.ref.skipUntil=this.frame+2400),(!this.goalValid(e.goal)||--e.goalT<=0)&&this.pickGoal(c);let u=e.goal;if(u)if(u.s.id===c.id){let h=u.
x-r;Math.abs(h)<=1.4?(e.x=u.x-10/2,u.jump?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.x)?e.wait=6:++e.goalTries>3?(u.ref&&(u.ref.skipUntil=this.frame+2400),e.goal=null):(this.startExec("jump",u.
x),e.wait=4+Math.floor(this.rng()*10)):u.kind==="arc"?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.ref.lx)?e.wait=6:++e.goalTries>3?(u.ref.skipUntil=this.frame+2400,e.goal=null):(this.startExec(
"jump",u.ref.lx),e.goal=null):u.kind==="wander"?(e.idle++,e.idle>40+this.rng()*60&&(e.goal=null,e.idle=0)):e.goal=null):n=Math.sign(h)}else{e.pathsFrom!==c.id&&(e.paths=yo(t,c.id),e.pathsFrom=c.id);let h=o0(
e.paths,c.id,u.s.id);h?Math.abs(h.tx-r)<=1.4?(e.x=h.tx-10/2,e.wait>0?e.wait--:h.mode!=="walk"&&(this.airBusy()||!this.jumpSafe(h.lx,h.mode))?e.wait=6:(this.startExec(h.mode,h.lx),n=Math.abs(h.lx-r)>1.2?
Math.sign(h.lx-r):0,e.wait=this.rng()<.3?4+Math.floor(this.rng()*14):0)):n=Math.sign(h.tx-r):e.goal=null}}else{let u=e.goal?e.goal.x:this.W/2,h=Math.sign(u-r)||1;if(e.ride=(e.ride||0)+1,this.frame%6===
0){let m=e.ride>240?[h*56,h*28,0,-h*28,-h*56,h*84,-h*84]:[h*56,h*34],g=!1;for(let b of m){let y=Qn(t,r,s,"jump",r+b);if(y&&y.s){this.startExec("jump",r+b),e.ride=0,g=!0;break}}if(!g&&e.ride>120)for(let b of[
h*40,-h*40,h*70,-h*70]){let y=Qn(t,r,s,"walk",r+b);if(y&&y.s){this.startExec("walk",r+b),e.ride=0;break}}}}}e.stun<=0&&(e.vx=n*1.4*(e.power>0,1)),n&&(e.face=n);let i=Ct(t,e,e.through>0);e.through>0&&e.
through--;let l=!e.ground;e.ground=i.ground,e.dist=(e.dist||0)+Math.abs(e.vx),i.ground&&l&&(e.landT=e.vy===0&&e.fallFrom&&e.y-e.fallFrom>36?8:4),i.ground?e.fallFrom=null:(l||(e.fallFrom=e.y),e.fallFrom=
Math.min(e.fallFrom??e.y,e.y)),e.landT>0&&e.landT--,e.skidT>0&&e.skidT--,e.cheerT>0&&e.cheerT--,e.spin>0&&e.spin--,i.ground&&n&&e.lastInput&&n!==e.lastInput&&(e.skidT=7),n&&(e.lastInput=n),(--e.blinkT<=
0||e.blinkT===void 0||isNaN(e.blinkT))&&(e.blinkT=150+Math.floor(this.rng()*200)),i.ground&&l&&!e.exec&&this.dust(e.x+10/2,e.y+28),i.bumped&&i.bumped.kind==="block"&&this.bumpBlock(i.bumped.ref),e.anim=
e.ground?n?e.anim+1:0:e.anim;for(let c of this.coins)c.on&&it(e,c)&&(c.on=!1,this.coinsGot++,this.score+=100,this.sparkle(c.x,c.y),this.lastCoin=this.frame);if(!this.coins.some(c=>c.pending)){let{n:c,
all:d}=this.coinsLeft();d&&c<=d*.1?(this.stats.waves90++,this.coinWave()):this.frame-this.lastCoin>4500&&this.coinWave()}for(let c of this.items)it(e,c)&&(c.got=!0,e.power=480,e.cheerT=32,this.addScore(
1e3,c.x,c.y-6),this.sparkle(c.x+4,c.y,5));e.y>t.groundY+20&&(this.parts.push({type:"splash",x:e.x+5,y:t.groundY+14,t:0,life:22}),this.hit(!0))}};var l0={hit(e,t){let n=this.girl;if(e?this.stats.falls++:this.stats.hits[t]=(this.stats.hits[t]||0)+1,this.hearts--,this.hearts<=0&&(this.hearts=3,this.sparkle(n.x,n.y,6)),e){this.respawn();return}n.inv=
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
x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1}if(l.ground&&i.edgeTurn&&!(i.noTurn>0)&&i.kind!=="blob"){let c=i.vx>0?i.x+i.w+1:i.x-1;Qy(e,c,i.y+i.h+1)||(i.vx=-i.vx)}i.y>e.groundY+16&&(i.dead=!0,this.parts.push({type:"\
splash",x:i.x+10,y:e.groundY+14,t:0,life:22})),it(t,i)&&(i.kind!=="spiny"&&t.vy>0&&t.y+28-i.y<11?(this.kill(i,!1),t.vy=-4.2,this.sparkle(i.x+7,i.y),this.replanAir()):t.power>0?this.kill(i,!0):t.inv===
0&&this.hit(!1,i.kind))}for(let i=0;i<this.enemies.length;i++)for(let l=i+1;l<this.enemies.length;l++){let c=this.enemies[i],d=this.enemies[l];if(c.state!=="walk"||d.state!=="walk"||!it(c,d)||Math.abs(
c.y-d.y)>3)continue;let p=Math.sign(c.x-d.x)||1;c.vx=Math.abs(c.vx)*p,d.vx=-Math.abs(d.vx)*p}this.enemies=this.enemies.filter(i=>!i.dead);for(let i of this.bats){if(i.dead){--i.dead===0&&(i.x=i.vx>0?-16:
this.W+2,i.t=0);continue}i.t++,i.x+=i.vx,i.x>this.W+20&&(i.x=-20),i.x<-20&&(i.x=this.W+20);let l={x:i.x+1,y:i.baseY+Math.sin(i.t*.045)*20,w:20,h:12};it(t,l)&&(t.vy>0&&t.y+28-l.y<10?(i.dead=240,t.vy=-4.2,
this.addScore(200,l.x,l.y),this.sparkle(l.x+4,l.y,3),this.replanAir()):t.power>0?(i.dead=240,this.addScore(200,l.x,l.y)):t.inv===0&&this.hit(!1,"bat"))}for(let i of e.cannons)--i.timer>0||(i.timer=200+
Math.floor(n()*220),this.bullets.push({x:i.dir<0?i.x-17:i.x+27,y:i.y+5,vx:1*i.dir,w:16,h:11}),this.parts.push({type:"dust",x:i.dir<0?i.x-4:i.x+28,y:i.y+10,vx:.3*i.dir,vy:-.2,t:0,life:14}));for(let i of this.
bullets)i.x+=i.vx,it(t,i)&&(t.vy>0&&t.y+28-i.y<9?(i.dead=!0,t.vy=-4.2,this.addScore(200,i.x,i.y),this.replanAir()):t.power>0?i.dead=!0:t.inv===0&&this.hit(!1,"bullet")),(i.x<-20||i.x>this.W+20)&&(i.dead=
!0);this.bullets=this.bullets.filter(i=>!i.dead)},addScore(e,t,n){this.score+=e,this.parts.push({type:"text",s:String(e),x:t,y:n,vy:-.5,t:0,life:45})},sparkle(e,t,n=1){for(let r=0;r<n;r++)this.parts.push(
{type:"spark",x:e+(this.rng()-.5)*10*(n>1),y:t+(this.rng()-.5)*10*(n>1),t:-r*4,life:18})},dust(e,t){for(let n of[-1,1])this.parts.push({type:"dust",x:e,y:t,vx:n*.4,vy:-.15,t:0,life:14})},puff(e,t){for(let[
n,r]of[[-1,.2],[1,.2],[-.5,.6],[.5,.6],[0,.8]])this.parts.push({type:"dust",x:e,y:t,vx:n,vy:r,t:0,life:16})}};var c0={K:"#5a3214",Y:"#f7c548",W:"#fff6c0",y:"#c08a1e"},Ql={day:{sky:["#7cc8ff","#a6dbff","#d2efff"],stars:!1,cloud:["#ffffff","#cbe6f7"],hill:["#a8dcc4","#7cc79a"],grass:["#a6ec6e","#5cb24a","#2f7a3\
a"],dirt:["#c98a4b","#9a5f2e","#6b3d1d"],brick:["#d0703c","#7a3318","#f2a272"],block:["#f7c548","#c08a1e","#fff2a8","#5a3214"],used:["#a0693a","#5a3214"],ledge:["#f0e0b8","#c09a62","#6b4f2a"],pipe:["#\
5ec46a","#2f7f3c","#bdf2a4","#123a1a"],water:["#3a8fd8","#8fd0f8"],deco:["#3c9a4e","#1f6b33","#ff8fb0","#fff36a"],hud:["#10131c","#f4f4f0","#ff5a6e","#f7c548","#3a3f4e"],girl:{K:"#000000",W:"#ffffff"},
girlLine:null,bug:{K:"#16131f",E:"#d84a4a",e:"#ff9a8a",d:"#7a2430",W:"#ffffff"},spiny:{K:"#1a1a24",S:"#6a4fb5",s:"#a890e8",P:"#ffffff",F:"#ffd8a8"},blob:{K:"#1a1a24",G:"#5ccf7a",g:"#2f8a4e",W:"#ffffff"},
bat:{K:"#16131f",B:"#7a4fb5",W:"#ffe27a"},cannon:{K:"#1a1a24",B:"#3a3f4e",b:"#9aa2b4",R:"#626a7e",W:"#c98a4b",w:"#6b3d1d"},coin:c0,bullet:{K:"#1a1a24",W:"#ffffff"},wing:{W:"#ffffff",K:"#16131f",Y:"#f7\
c548",y:"#c08a1e"},spark:"#ffffff",moon:null},night:{sky:["#070b22","#0e1640","#18245c","#243474"],stars:!0,cloud:["#2c3c7a","#1f2c62"],hill:["#18244e","#121c40"],grass:["#4ad0a0","#23907a","#124a46"],
dirt:["#34305e","#252248","#17142e"],brick:["#5a4a92","#221c44","#8e7ec8"],block:["#4a84fe","#2448b0","#b0ccff","#070b22"],used:["#34305e","#17142e"],ledge:["#a8b8f0","#5a6aa8","#202a5a"],pipe:["#3fb0\
c4","#1f6a82","#a6f0fa","#08283a"],water:["#1c3ea8","#4a84fe"],deco:["#23907a","#124a46","#ff6ad5","#fff36a"],hud:["#04060e","#e6edf3","#ff5a6e","#f7c548","#283050"],girl:{K:"#000000",W:"#ffffff"},girlLine:"\
#ffffff",bug:{K:"#05060c",E:"#e05a7a",e:"#ffa0b8",d:"#702040",W:"#ffffff"},spiny:{K:"#05060c",S:"#e08a3a",s:"#ffc070",P:"#f4f1ea",F:"#ffe0b8"},blob:{K:"#05060c",G:"#5ad8e0",g:"#2a8aa0",W:"#ffffff"},bat:{
K:"#05060c",B:"#8a6ad8",W:"#ffe27a"},cannon:{K:"#05060c",B:"#3a4262",b:"#9aa6cc",R:"#66729a",W:"#8a5a34",w:"#4a2c18"},coin:c0,bullet:{K:"#05060c",W:"#e6edf3"},wing:{W:"#ffffff",K:"#05060c",Y:"#f7c548",
y:"#c08a1e"},spark:"#ffffff",moon:"#f4f0d8"}};var JE=["........KWWWKKK.......","......KKKKKWWWKKK.....","....KKKKKKKKKWWKKKK...","...KKKKKKKKKKKWWKKKK..","..KKWWKKKWWWKKWWKKWKK.","..KWWKKKWWKWKKKWWKKKK.",".KKKKKKKKKKKKKKKWWKKK.",".KKKKKKWKKKKKKKW\
KKWKK.",".KKKKKKKKKKKKKWKWWKWK.",".KKKWWWWWWWWWKWKKKKWK.","..KKWKKWWKKKWKKWKKWKK.","...KWKKWWKKWWKKKWWKKK.","...KWKKWWKKWWKKKKKKKK.","...KWWWWWWWWWKKKKKKKK.","....KWWKWWWWKKKKKKKKKK","....KKWWWWWKKKKK\
KKKKKK","K....KKWWWKKKKKKKKKWKK","KWKKKKKWWKKKKKKKKKKKWK",".KWWKKKKKKKKKKKKKKKKKK","...KKK..KKKKK.....KKK."],Wp=JE.map(e=>[...e].reverse().join("")),XE=22,Vl=12,Jl=15,$p=o(([e,t])=>[XE-1-e,t],"ngM"),qp={
open:[[5,10],[6,10],[9,10],[10,10],[11,10],[5,12],[6,12],[9,12],[10,12]].map($p),hurtK:[[9,10],[11,10],[10,11],[9,12],[11,12]].map($p),hurtW:[[10,10],[9,11],[11,11],[10,12]].map($p)},d0=["...KKWKK...",
".KKWWWWWKK.",".KKKKKKKKK.",".KWWWWWWWK.","..KKKKKKK.."],ZE={still:["..KKKKKKKKK..",".KKKKKKKKKKK.",".KKKKKKKKKKK."],sway:[".KKKKKKKKKK..","KKKKKKKKKKK..","KKKKKKKKKKK.."],lift:["..KKKKKKKKK..",".KKKK\
KKKKKKK.","K.KKKKKKKK.K."]};function m0(){return Array.from({length:40},()=>Array(30).fill("."))}o(m0,"ngGrid");function Vn(e,t,n,r){t=Math.round(t),n=Math.round(n),t>=0&&n>=0&&t<30&&n<40&&(e[n][t]=r)}
o(Vn,"ngPut");function ki(e,t,n,r){t.forEach((s,i)=>{for(let l=0;l<s.length;l++)s[l]!=="."&&Vn(e,n+l,r+i,s[l])})}o(ki,"ngStamp");function Hp(e,t,n,r,s,i){t=Math.round(t),n=Math.round(n),r=Math.round(r),
s=Math.round(s);let l=Math.abs(r-t),c=-Math.abs(s-n),d=t<r?1:-1,p=n<s?1:-1,u=l+c;for(;Vn(e,t,n,i),!(t===r&&n===s);){let h=2*u;h>=c&&(u+=c,t+=d),h<=l&&(u+=l,n+=p)}}o(Hp,"ngLine");function Si(e,t,n,r,s,i){
Hp(e,t,n,r,s,i),Hp(e,t+1,n,r+1,s,i)}o(Si,"ngThick");var Xl=o(e=>e*Math.PI/180,"ngRad");function p0(e,t,n,r,s,i){let l=e+Math.sin(Xl(n))*s,c=t+Math.cos(Xl(n))*s,d=n+r;return{kx:l,ky:c,ex:l+Math.sin(Xl(
d))*i,ey:c+Math.cos(Xl(d))*i}}o(p0,"ngLimb");function f0(e){let t=[];for(let n=0;n<40;n++)for(let r=0;r<30;r++)e[n][r]==="."&&[[1,0],[-1,0],[0,1],[0,-1]].some(([s,i])=>e[n+i]&&e[n+i][r+s]==="W")&&t.push(
[r,n]);for(let[n,r]of t)e[r][n]="K"}o(f0,"ngOutline");function Zl(e,t,n=()=>!0){let r=m0();t(r),f0(r);for(let s=0;s<40;s++)for(let i=0;i<30;i++)r[s][i]!=="."&&n(i,s,r[s][i])&&(e[s][i]=r[s][i])}o(Zl,"n\
gLayer");var wo={thick:!1,upper:2,fore:2,dx:3,ink:"K",hand:!0};function u0(e){let t=m0(),n=14,r=3,s=4,i=38-r-s+(e.bob||0),l=["b","f"].map(C=>{let[E,S]=e.legs[C];return{k:C,...p0(n+(C==="f"?1:-2),i,E,-S,
r,s)}}),c=e.lift==null?38-Math.max(...l.map(C=>C.ey)):-e.lift;i+=c;for(let C of l)C.ky+=c,C.ey+=c;let d=e.lean||0,p=i-2,u=p-d0.length,h=u+1,m=n-Vl+d,g=u-Wp.length+1+(e.lag||0),b=o(C=>{let E=n+d+(C==="\
f"?wo.dx:-wo.dx),[S,_]=e.arms[C];return{sx:E,...p0(E,h+1,S,_,wo.upper,wo.fore)}},"arm"),y=o((C,E)=>{let S=wo.thick?Si:Hp,_=wo.ink||"W";S(C,E.sx,h+1,E.kx,E.ky,_),S(C,E.kx,E.ky,E.ex,E.ey,_),wo.hand&&Vn(
C,E.ex,E.ey+1,"W")},"drawArm"),x=o((C,E,S)=>{let _=Math.round(E.ex),R=Math.round(E.ey)+1;for(let P=-1;P<=(S?2:1);P++)Vn(C,_+P,R,"K");Vn(C,_,R-1,"K"),Vn(C,_+1,R-1,"K")},"shoe"),K=Wp.slice(Jl),w=K.map(C=>C.
slice(0,Vl-1)),k=K.map(C=>".".repeat(Vl-1)+C.slice(Vl-1));ki(t,w,m,g+Jl);let A=b("b");Zl(t,C=>y(C,A));let v=l[0];Zl(t,C=>{Si(C,n-2,i,v.kx,v.ky,"W"),Si(C,v.kx,v.ky,v.ex,v.ey,"W")}),x(t,v,!1),ki(t,ZE[e.
skirt||"still"],n-6,p),ki(t,d0,n-5+d,u);let N=l[1];if(Zl(t,C=>{Si(C,n+1,i+1,N.kx,N.ky,"W"),Si(C,N.kx,N.ky,N.ex,N.ey,"W")},(C,E,S)=>!(S==="K"&&E<i+1)),x(t,N,!0),ki(t,Wp.slice(0,Jl),m,g),ki(t,k,m,g+Jl),
e.blink)for(let[C,E]of qp.open)Vn(t,m+C,g+E,"W");if(e.eyes==="x"){for(let[C,E]of qp.hurtW)Vn(t,m+C,g+E,"W");for(let[C,E]of qp.hurtK)Vn(t,m+C,g+E,"K")}let T=b("f");return Zl(t,C=>y(C,T)),f0(t),t.map(C=>C.
join(""))}o(u0,"ngDraw");var eK=(()=>{let e={},t={f:[4,2],b:[-4,2]};e.idle=[0,0,1,1].map(n=>({legs:t,arms:{f:[8,6],b:[-8,6]},bob:n,lag:n,hair:"still"})),e.blink={...e.idle[0],blink:!0},e.run=[];for(let n=0;n<
8;n++){let r=n/8*Math.PI*2,s=o(i=>[38*Math.sin(i),12+62*Math.max(0,Math.cos(i))*(.6+.4*Math.max(0,Math.sin(i)+.4))],"leg");e.run.push({legs:{f:s(r),b:s(r+Math.PI)},arms:{f:[-18*Math.sin(r),12],b:[10*Math.
sin(r),8]},lean:1,skirt:n%4<2?"sway":"still"})}return e.jumpUp={legs:{f:[62,95],b:[-10,35]},arms:{f:[160,10],b:[-50,30]},lift:3,hair:"still",skirt:"still"},e.jumpTop={legs:{f:[35,60],b:[5,45]},arms:{f:[
115,20],b:[-95,20]},lift:3,hair:"lift",skirt:"lift"},e.fall=[{legs:{f:[18,22],b:[-12,40]},arms:{f:[125,10],b:[-120,10]},lift:2,hair:"lift",skirt:"lift",lag:-1},{legs:{f:[8,34],b:[-4,24]},arms:{f:[135,
10],b:[-130,10]},lift:2,hair:"lift",skirt:"lift",lag:-1}],e.land={legs:{f:[38,78],b:[-34,70]},arms:{f:[40,30],b:[-40,30]},bob:2,lag:3,hair:"still",lean:1},e.skid={legs:{f:[42,4],b:[-8,45]},arms:{f:[70,
30],b:[-30,60]},lean:-1,hair:"lift",skirt:"sway"},e.hurt={legs:{f:[25,30],b:[-25,30]},arms:{f:[150,20],b:[-150,20]},lift:1,lean:-1,eyes:"x",hair:"lift",skirt:"lift"},e.cheer=[{legs:t,arms:{f:[170,0],b:[
-170,0]},hair:"still"},{legs:{f:[10,30],b:[-10,30]},arms:{f:[165,0],b:[-165,0]},lift:2,hair:"lift",skirt:"lift"}],e})();function h0(){let e={};for(let[t,n]of Object.entries(eK))e[t]=Array.isArray(n)?n.
map(u0):u0(n);return e}o(h0,"ngFrames");var g0=[["....KKKK....","...KYYYYK...","..KYYYYyyK..",".KYYYYYYyyK.","KYYWYYYYYyyK","KYYWYYyYYyyK","KYYWYYyYYyyK","YYYWYYyYYyyy","YYYWYYyYYyyy","KYYWYYyYYyyK","KYYWYYyYYyyK","KYYWYYYYyyyK",".KYYYYYyyy\
K.","..KYYyyyyK..","...KYYyyK...","....KKKK...."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYWYYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",
"..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."],[".....KK.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....","..\
...Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....KK....."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYW\
YYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.","..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."]],b0=[".....KK...........",
"..KKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKWWKKKKKKKKKWK.","KKKKWKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.","..KKKKKKKK\
KKKKKWK.",".....KK..........."],x0=["........KKK...........","......KKWWWK..........","....KKWWWWWK..........","..KKWWWWWWWK..........",".KWWWWWWWWWKKKK.......","KWWWWWWWWWKYYYYKKK....",".KKWWWWWWYYYY\
YYYYYK...","...KKWWWYYYYYYYYYYYK..",".....KYYYYYYYYYYYYyYK.",".....KYYYYYYYYYYYYYyK.",".....KYYYYYYYYYYYYyyK.",".....KYYYYYYYYYYYyyyK.","......KYyyYYYYYyyyyK..",".......KYyyyyyyyyyK...","........KKKYy\
yyKKK...."],Yp=["..KKKKKK..",".KKKKKKKK.","KKK....KKK","KKK....KKK",".......KKK","......KKK.","....KKKK..","...KKK....","...KKK....","..........","..........","...KKK....","...KKK....","...KKK...."],y0=[
"..........................","..........................","..........................",".KKK......................","KRRRK..........KKKKKKKK...","KRRRKKKKKKKKKKKBBBBBBBBK..","KRRRBBBBBBBBBBBBRRBBBBBBK\
.",".KRRBbbbbbbbbbbBRRBbbBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBBB",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBB\
BBK.","KRRRBBBBBBBBBBwwRRBBBBBBK.","KRRRKKKKKKKKwwwwwwWWWWWK..","KRRRK.....KwwWWwWwwWWWWK..",".KKK......KwWWWwWWwWWWWK..",".........KwwWWWwWWwwWWWK..",".........KwwwwwbwwwwWWWK..","........KWwwWWWwWWw\
wwwwK..",".........KKwwWWwWwwKKKK...","...........KwwwwwwK.......","............KKwwKK........"],w0=["..KKKK..",".KYYYYK.","KYWYYYyK","KYWYYYyK","KYWYYYyK","KYWYYYyK",".KyyyyK.","..KKKK.."],Qp=[".KK.K\
K.","KRRKRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."],v0=[[".......",".......","...W...","..WWW..","...W...",".......","......."],["...W...","...W...",".......","WW.W.WW",".......","...W...","...W..."],
["W.....W",".......","..W.W..",".......","..W.W..",".......","W.....W"]];var A0=[["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEEEd\
EEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......","....K.....K...K.......","....KK.....KK.KK......","...............\
......."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEE\
EdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".............\
........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEK\
EEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K...K.....K......","......KK.KK.....KK....","...........\
..........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEd\
EKEEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".........\
............."]],k0=[".......................",".........KKKK..........","...KKKKKKEEEEKKKKKK....",".KKEEEEEEEEEEEEEEEEKK..","KEEEEEeeeEEEEEEEEEEEEK.","KEdddddddddddddddddddK.","KEEEEEEEEEEEEEEEEEEEEK\
.","KEEEEEEEEEEEEEEEEEEEEK."],S0=[["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSSSS\
SSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...",".....KFK......KFK.....",".....KKK......\
KKK.....","......................"],["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSS\
SSSSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...","......KFK....KFK......","......KKK...\
.KKK......","......................"]],E0=[["....................","....................",".......KKKKKK.......",".....KKGGGGGGKK.....","...KKGGGGGGGGGGKK...","..KGGGWWGGGGGGGGGK..",".KGGGGWGGGGGGGGGG\
GK.",".KGGGGGGGGGGGGGGGGK.","KGGGGGGGGGWGGGWGgGGK","KGGGGGGGGGKGGGKGggGK",".KGGGGGGGGGGKGGgggK.",".KGGgGGGGGGGGGgggGK.","..KGGgggGGGggggggK..","...KKGgggggggggKK...",".....KKGGgggGKK.....",".......KKK\
KKK......."],["....................","....................","....................","....................","....................",".......KKKKKK.......","...KKKKGGGGGGKKKK...","..KGGGGGGGGGGGGGGK..",".\
KGGGGWWGGGGGGGGGGK.","KGGGGGWGGGGGGGGGGGGK","GGGGGGGGGGWGGGWGGgGG","KGGGGGGGGGKGGGKGgggK","KGGggggGGGGGKgggggGK",".KKGgggggggggggggKK.","...KKKGGggggggKKK...","......KKKKKKKK......"],[".......KKKKKK..\
.....",".....KKGGGGGGKK.....","....KGWWGGGGGGGK....","...KGGWGGGGGGGGGK...","...KGGGGGGGGGGGGK...","...KGGGGGGGGGGgGK...","..KGGGGGGGWGGGWGGK..","..KGGGGGGGKGGGKgGK..","..KGGGGGGGGGGGggGK..","..KGGGGG\
GGGGGGggGK..","...KGGGGGGGGGgggK...","...KGGgGGGGGgggGK...","....KGGggggggggK....",".....KGGgggggGK.....","......KKKGGKKK......",".........KK........."]],K0=["....................","..................\
..","....KKKKKKKKKKKK....",".KKKGGGGGGGGGGGGKKK.","KGGGGGGGGGGGGGGGGGGK","GGGGGGGGGGGGGGGGGGGG","KGGGGGGGGGGGGGGGGGGK",".KKKGGGGGGGGGGGGKKK."],N0=[["..KK.....K...K....KK..",".KBBKKK.KBK.KBKKKKBBK.","K\
BKBBBBKKBK.KBKBBBBKBK",".KBBBBBBKBKKKBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKBBBWBWBBKK.....","......KBBBBBBBBK......",".......KBBBBBBK.......",".......KBBWBWBK.......",".\
.......KBBBBK........",".........KKKK.........","......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.",
"KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........",
"......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......","........KBKKKBK.......","........KBBBBK........",".......KBBBBBBK.......",
".....KKKBBWBWBKKK.....","...KKBBBBBBBBBBBBKK...","..KBKBBBBBBBBBBBBKBK..",".KBBBBBBBBWBWBBBBBBBK.","KBKBBBKKKBBBBKKKBBBKBK","KBBBKK...KKKK...KKBBBK","KBKK..............KKBK",".K..................K."],
[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.","KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..",
"...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........","......................","......................"]];function Zn(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n}o(Zn,"canvas");function Xn(e,t){let n=Zn(e[0].length,e.length),r=n.getContext("2d");return e.forEach((s,i)=>{for(let l=0;l<
s.length;l++){let c=s[l];c!=="."&&t[c]&&(r.fillStyle=t[c],r.fillRect(l,i,1,1))}}),n}o(Xn,"sprite");function tK(e,t){let n=e.getContext("2d"),r=n.getImageData(0,0,e.width,e.height),s=e.width,i=e.height,
l=o((d,p)=>d>=0&&p>=0&&d<s&&p<i&&r.data[(p*s+d)*4+3]>0,"on"),c=[];for(let d=0;d<i;d++)for(let p=0;p<s;p++)!l(p,d)&&(l(p-1,d)||l(p+1,d)||l(p,d-1)||l(p,d+1))&&c.push([p,d]);n.fillStyle=t;for(let[d,p]of c)
n.fillRect(d,p,1,1);return e}o(tK,"outlined");function Jn(e,t){let n=Xn(e,t);return[n,C0(n)]}o(Jn,"pair");function C0(e){let t=Zn(e.width,e.height),n=t.getContext("2d");return n.translate(e.width,0),n.
scale(-1,1),n.drawImage(e,0,0),t}o(C0,"flipped");var nK=h0();function B0(e){let t=Ql[e],n=o((i,l)=>{let c=i[0].length+2,d=Xn([".".repeat(c),...i.map(p=>"."+p+"."),".".repeat(c)],l);return t.girlLine&&
tK(d,t.girlLine),[d,C0(d)]},"pairO"),r=o(i=>Object.fromEntries(Object.entries(nK).map(([l,c])=>[l,Array.isArray(c[0])?c.map(d=>n(d,i)):n(c,i)])),"set"),s=r(t.girl);return s.inv=r({K:"#ffffff",W:"#0000\
00"}),{girl:s,bug:A0.map(i=>Jn(i,t.bug)),bugFlat:Jn(k0,t.bug),spiny:S0.map(i=>Jn(i,t.spiny)),blob:E0.map(i=>Jn(i,t.blob)),blobFlat:Jn(K0,t.blob),bat:N0.map(i=>Jn(i,t.bat)),bullet:Jn(b0,t.bullet),cannon:Jn(
y0,t.cannon),coin:g0.map(i=>Xn(i,t.coin)),coinHud:Xn(w0,t.coin),wing:Jn(x0,t.wing),heart:Xn(Qp,{K:t.hud[0],R:t.hud[2]}),heartOff:Xn(Qp,{K:t.hud[0],R:t.hud[4]}),spark:v0.map(i=>Xn(i,{W:t.spark})),q:Xn(
Yp,{K:t.block[3]}),qHi:Xn(Yp,{K:t.block[2]})}}o(B0,"makeSprites");var rK={0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010\
 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 011\
10 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100",A:"01110 10001 10001 11111 10001 10001 10001",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 1\
1110",E:"11111 10000 10000 11110 10000 10000 11111",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 1\
0001 10001 11110 10000 10000 10000",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",W:"10001 10001 10001 10101 10101 10101 01010",Y:"10001 10001 01010 00100\
 00100 00100 00100",x:"00000 00000 10001 01010 00100 01010 10001","-":"00000 00000 00000 11111 00000 00000 00000"},oK={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"\
101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111"},Ei=new Map;function R0(e,t){return Ei.has(e)||(Ei.size>300&&Ei.clear(),Ei.set(e,t())),
Ei.get(e)}o(R0,"remember");function ec(e,t){return R0(`t|${e}|${t}`,()=>{let n=Zn(e.length*6,7),r=n.getContext("2d");return r.fillStyle=t,[...e].forEach((s,i)=>{(rK[s]?.split(" ")||[]).forEach((c,d)=>{
for(let p=0;p<5;p++)c[p]==="1"&&r.fillRect(i*6+p,d,1,1)})}),n})}o(ec,"pixelText");function M0(e,t){return R0(`s|${e}|${t}`,()=>{let n=Zn(e.length*4+2,7),r=n.getContext("2d");for(let s=0;s<e.length;s++){
let i=oK[e[s]];if(i)for(let l=0;l<15;l++){if(i[l]!=="1")continue;let c=s*4+l%3+1,d=Math.floor(l/3)+1;r.fillStyle="#000",r.fillRect(c+1,d+1,1,1),r.fillStyle=t,r.fillRect(c,d,1,1)}}return n})}o(M0,"smal\
lText");function T0(e,t){let n=e.p,r=e.W,s=e.H-10,i=e.spr;t.fillStyle=n.hud[0],t.fillRect(0,s,r,10),t.fillStyle=n.hud[4],t.fillRect(0,s,r,1);let l=6;for(let g=0;g<3;g++)t.drawImage(g<e.hearts?i.heart:
i.heartOff,l,s+2),l+=9;l+=6,t.drawImage(i.coinHud,l,s+1),l+=10;let c=ec("x"+String(e.coinsGot%100).padStart(2,"0"),n.hud[3]);t.drawImage(c,l,s+2),l+=c.width+6;let d=ec("SCORE "+String(e.score%1e6).padStart(
6,"0"),n.hud[1]),p=ec("DEMO PLAY",n.hud[3]),u=ec("WORLD 1-1",n.hud[1]),h=r-6-p.width;e.frame%70<48&&t.drawImage(p,h,s+2);let m=Math.round(r/2-d.width/2);m>l+8&&m+d.width<h-8&&t.drawImage(d,m,s+2),r>420&&
l+14+u.width<m-12&&t.drawImage(u,l+14,s+2)}o(T0,"drawHud");var sK=o(e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],"hexRgb"),P0={attach(e,t){this.cv=e,this.ctx=e.getContext("2d"),this.setPalette(t)},setPalette(e){this.palName=
e,this.p=Ql[e],this.spr=B0(e);for(let t of this.clouds||[])t.c=null;this.L&&this.cv&&this.prerender()},cloudCanvas(e){let{w:t,h:n,circles:r}=e,s=Zn(t,n+2),i=s.getContext("2d");for(let l=0;l<n+2;l++)for(let c=0;c<
t;c++){if(!(r.some(u=>(c-u.cx)**2+(l-u.cy)**2<=u.r*u.r)&&l<=n))continue;let p=!r.some(u=>(c-u.cx)**2+(l-2-u.cy)**2<=u.r*u.r);i.fillStyle=p||l>n-3?this.p.cloud[1]:this.p.cloud[0],i.fillRect(c,l,1,1)}return s},
prerender(){let e=this.L,t=this.p,n=this.W,r=this.H;this.cv.width=n,this.cv.height=r;let s=this.bg=Zn(n,r),i=s.getContext("2d");{let h=t.sky.length,m=i.createImageData(n,r),g=t.sky.map(sK);for(let b=0;b<
r;b++){let y=b/r*h,x=Math.min(h-1,Math.floor(y)),K=y-x;for(let w=0;w<n;w++){let k=x;x<h-1&&K>.78&&(k=(w+b)%2===0?x+1:x),x<h-1&&K>.9&&(k=x+1-((w+b*3)%4===0?1:0));let A=(b*n+w)*4,v=g[k];m.data[A]=v[0],m.
data[A+1]=v[1],m.data[A+2]=v[2],m.data[A+3]=255}}if(i.putImageData(m,0,0),t.dither)for(let b=0;b<r*.6;b+=4)for(let y=b/4%2*2;y<n;y+=4)i.fillStyle=t.dither,i.fillRect(y,b,1,1);if(t.moon){let b=Math.round(
n*.84),y=Math.round(Math.min(40,r*.14));i.fillStyle=t.moon;for(let x=-9;x<=9;x++)for(let K=-9;K<=9;K++)K*K+x*x<=81&&(K+4)**2+(x-2)**2>40&&i.fillRect(b+K,y+x,1,1)}}if(this.stars=[],t.stars){let h=Math.
round(n*r/1500);for(let m=0;m<h;m++){let g=this.rng();this.stars.push({x:Math.floor(this.rng()*n),y:Math.floor(this.rng()*r*.6),lvl:g<.7?0:1,tw:this.rng()<.12,per:420+Math.floor(this.rng()*480),ph:Math.
floor(this.rng()*900),glint:g>.96})}}let l=e.groundY,c=o((h,m,g,b,y,x)=>{i.fillStyle=x;for(let K=0;K<n;K++){let w=Math.round(m+h*(.5+.5*Math.sin(K*g+y))+h*.35*Math.sin(K*b+y*2));i.fillRect(K,l-w,1,w)}},
"hill");c(Math.min(40,r*.16),18,.017,.053,1.3,t.hill[0]),c(Math.min(22,r*.09),6,.031,.081,4.1,t.hill[1]);let d=this.tiles=Zn(n,r),p=d.getContext("2d"),u=o(h=>h===1||h===2||h===3||h===4||h===6||h===7||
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
floor(l.t/6))],Math.round(l.x),Math.round(l.y));else if(l.type==="text")e.drawImage(M0(l.s,n.hud[1]),Math.round(l.x),Math.round(l.y));else if(l.type==="dust"){e.fillStyle=n.cloud[0];let c=l.t<7?2:1;e.
fillRect(Math.round(l.x),Math.round(l.y)-c,c,c)}else if(l.type==="coinpop")e.drawImage(r.coin[(l.t>>2)%4],Math.round(l.x),Math.round(l.y));else if(l.type==="splash"){e.fillStyle=n.water[1];for(let c of[
-6,-2,2,6])e.fillRect(Math.round(l.x+c*l.t*.15),Math.round(l.y-10*Math.sin(l.t/l.life*Math.PI)*(1-Math.abs(c)/10)),1,2)}}this.arriving||T0(this,e)},px(e,t,n,r,s=1,i=1){e.fillStyle=t,e.fillRect(n,r,s,i)},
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
e,s.ledge[2],t+i,n+4,2,2)}};var Ki=class{static{o(this,"World")}constructor(t=1){this.seed=t,this.frame=0,this.score=0,this.coinsGot=0,this.hearts=3,this.rng=ql(t*7+1),this.stats={hits:{},falls:0,unsticks:0,waves:0,waves90:0}}build(t,n,r={}){
this.W=t,this.H=n,this.L=i0(t,n,this.seed,r);let s=this.L;this.coins=s.coinSpots.map(p=>({x:p.x,y:p.y,w:12,h:16,on:!0,t:0,loose:!1,arc:p.arc||null}));for(let p of s.arcs)p.live=this.coins.filter(u=>u.
arc===p);this.lastCoin=this.frame,this.enemies=[],this.bats=[],this.bullets=[],this.items=[],this.parts=[];let i=Math.max(1,Math.min(3,Math.round(t/320)));for(let p=0;p<i;p++)this.bats.push({x:this.rng()*
t,baseY:30+this.rng()*Math.max(20,n*.5),vx:(this.rng()<.5?-1:1)*(.5+this.rng()*.3),t:this.rng()*400,w:20,h:12,dead:0,out:0});this.clouds=[];let l=Math.max(3,Math.round(t/90));for(let p=0;p<l;p++)this.
clouds.push(this.makeCloud(this.rng()*t,12+this.rng()*n*.45,.04+this.rng()*.08));let c=s.surfaces.filter(p=>Math.abs(p.y-s.groundY)<1).sort((p,u)=>u.x1-u.x0-(p.x1-p.x0))[0]||s.surfaces[0];this.spawnSurface=
c;let d=yo(s,c.id).dist;for(let p of this.coins){if(p.arc){p.counts=d.has(p.arc.from);continue}let u=this.surfaceUnder(p);p.counts=!!u&&d.has(u.id)}this.girl=null,this.respawn()}makeCloud(t,n,r){let s=this.
rng,i=26+Math.floor(s()*26),l=10+Math.floor(s()*6),c=[];for(let d=0;d<4;d++)c.push({cx:6+s()*(i-12),cy:l-4-s()*(l-8),r:4+s()*(l*.55)});return c.push({cx:i/2,cy:l-5,r:l*.5}),{x:t,y:n,vx:r,circles:c,w:i,
h:l,c:null}}surfaceUnder(t){let n=null;for(let r of this.L.surfaces)t.x+6>=r.x0-2&&t.x+6<=r.x1+2&&r.y>=t.y+16&&r.y-t.y-16<=70&&(!n||r.y<n.y)&&(n=r);return n}coinsLeft(){let t=0,n=0;for(let r of this.coins)
!r.loose&&r.counts&&(n++,r.on&&t++);return{n:t,all:n}}coinWave(){let t=0;for(let n of this.coins)!n.loose&&!n.on&&(n.on=!1,n.t=8+t++%40*3,n.pending=!0,n.skipUntil=0);for(let n of this.L.blocks)n.active=
!0,n.skipUntil=0;this.stats.waves++,this.lastCoin=this.frame}respawn(){let t=this.spawnSurface;this.girl={seen:this.girl&&this.girl.seen||new Map,x:(t.l+t.r)/2-10/2,y:t.y-28,w:10,h:28,vx:0,vy:0,face:1,
ground:null,inv:90,stun:0,power:0,exec:null,goal:null,goalT:0,wait:0,anim:0,alive:!0,through:0,idle:0}}arrive(){Object.assign(this.girl,{x:(this.W-10)/2,y:this.H*.48-28,vx:0,vy:0,ground:null,inv:0,stun:0,
spin:0,exec:null,goal:null,face:1})}step(){if(this.frame++,this.arriving)return;let t=this.L;for(let n of t.movers){let r=n.x+n.vx;(r<n.x0||r>n.x1)&&(n.vx=-n.vx),n.dx=n.vx,n.x+=n.vx}for(let n of this.
clouds)n.x+=n.vx,n.x>this.W+4&&(n.x=-n.w-4);this.updateGirl(),this.updateEnemies(),this.updateItems();for(let n of t.blocks)n.bump>0&&n.bump--;for(let n of this.coins){if(!n.on){n.pending&&--n.t<=0&&(n.
on=!0,n.pending=!1,this.sparkle(n.x+2,n.y+4));continue}n.loose&&(n.rest||(Ct(t,n,!1).ground&&(n.rest=!0,n.vx=0),n.vx*=.96),(--n.life<=0||n.y>this.H)&&(n.on=!1))}this.coins=this.coins.filter(n=>n.on||!n.
loose),this.parts=this.parts.filter(n=>(n.t++,n.x+=n.vx||0,n.y+=n.vy||0,n.g&&(n.vy+=n.g),n.t<n.life))}};Object.assign(Ki.prototype,a0,l0,P0);var _0={id:"platformer",css:[Hy],start({host:e,layer:t,env:n}){if(typeof CanvasRenderingContext2D!="function")return()=>{};let r=t.ownerDocument.createElement("canvas");t.append(r);let s=Jy({host:e,canvasEl:r,
makeWorld:o(i=>new Ki(i),"makeWorld"),env:n,seed:1+Math.floor(Math.random()*1e6)});return()=>{s(),r.remove()}}};var tc=[_0];var I0=`@container (max-width: 1000px){.cs-empty{grid-template-columns:1fr}.cs-empty>.cs-art{display:none}}@container (max-width: 900px){.cs-top{gap:16px}.cs-seg button{padding:7px 11px}.cs-top-end{wi\
dth:auto}
.cs-top-end .cs-lbl{display:none}}@container (max-width: 700px){.cs-rp-bar{flex-wrap:nowrap;gap:2px;overflow-x:auto;scrollbar-width:none}}@container (max-width: 600px){.cs-brand{display:none}.cs-top{g\
ap:8px;
grid-template-columns:auto minmax(0,1fr) auto;padding-left:12px;padding-right:8px}.cs-seg button{flex:1 0 auto;gap:5px;justify-content:center;letter-spacing:.06em;padding:7px 8px}}@container (max-widt\
h:
560px){.cs-rp-bar .cs-lbl{display:none}.cs-rp-focus{padding:0 6px}}@container (max-width: 760px){.cs-page-head{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.cs-lem .run,.cs-reload \
.dot{
animation:none!important}.cs-cart{transition:none}}`;var D0=`.cs-watch{align-items:center;animation:cs-watch-in .2s ease-out .3s backwards;background:var(--ui-bg-quaternary);color:var(--ui-text-secondary);display:flex;gap:12px;padding:11px 14px}.cs-watc\
h.quiet{
background:transparent;color:var(--ui-text-tertiary);font-size:12px;gap:8px;padding:0}.cs-lem{flex:none;height:18px;width:34px}.cs-watch.quiet .cs-lem{height:12px;width:24px}.cs-lem path{fill:none}.cs\
-lem
.track{stroke:var(--ui-stroke-tertiary);stroke-width:.07}.cs-lem .run{animation:cs-lem 1.4s linear infinite;stroke:var(--ui-accent);stroke-dasharray:18 82;stroke-linecap:round;stroke-width:.11}@keyfra\
mes cs-watch-in{from{
opacity:0}}@keyframes cs-lem{to{stroke-dashoffset:-100}}`;var O0=`.cs-opt-gear{align-items:center;appearance:none;background:transparent;border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-tertiary);cursor:pointer;display:inlin\
e-flex;font:700
10.5px/1 ${X};gap:8px;height:28px;letter-spacing:.12em;padding:0 12px;text-transform:uppercase}.cs-opt-gear:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-opt-gear:focus-vis\
ible{
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-opt-gear[aria-pressed=true]{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor)}.cs-pad.cs-opt-open>:not(.cs-bg):not(.cs-opt\
){
visibility:hidden}.cs-opt{inset:0;pointer-events:none;position:absolute}.cs-opt-box{-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:color-mix(in srgb\
,var(--ui-bg-editor)
72%,transparent);box-shadow:inset 0 0 0 3px var(--ui-accent),0 0 0 4px color-mix(in srgb,var(--ui-bg-editor) 70%,transparent);margin:34px auto 0;max-width:820px;outline:none;padding:30px 40px;pointer-\
events:auto;
position:sticky;top:92px;width:calc(100% - 48px)}.cs-opt-box h2{color:var(--ui-text-primary);font:700 40px/1 ${Ye};margin:0 0 6px;text-align:center;text-transform:uppercase}.cs-opt-box h2 em{color:var\
(--ui-text-tertiary);
font-style:normal}.cs-opt-tabs{display:flex;flex-wrap:wrap;gap:18px;justify-content:center;margin:18px 0 24px}.cs-opt-tabs button{appearance:none;background:none;border:0;color:var(--ui-text-tertiary)\
;
cursor:pointer;font:700 15px/1 ${Ye};padding:0;text-transform:uppercase}.cs-opt-tabs button:hover{color:var(--ui-text-primary)}.cs-opt-tabs button[aria-selected=true]{color:var(--ui-accent);text-decor\
ation:underline;
text-underline-offset:6px}.cs-opt-tabs.at button[aria-selected=true]{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:0 0 0 4px color-mix(in srgb,var(--ui-accent) 14%,transpar\
ent)}
.cs-opt-body{display:grid;gap:28px;grid-template-columns:minmax(0,1fr)}.cs-opt-body.aside{grid-template-columns:minmax(0,1fr) 190px}.cs-opt-gap{height:14px}.cs-opt-list{max-height:calc(41px * 12);min-\
height:41px;
overflow-y:auto;overscroll-behavior:contain;position:relative;scroll-snap-type:y mandatory}.cs-opt-list>.cs-opt-row{scroll-snap-align:start}.cs-opt-row{--cs-opt-mark: 26px;align-items:center;cursor:po\
inter;
display:grid;font:700 19px/1 ${Ye};grid-template-columns:var(--cs-opt-mark) minmax(0,1fr) minmax(0,max-content);height:41px;padding:0 6px;text-transform:uppercase;white-space:nowrap}.cs-opt-row.pick{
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
padding:32px 40px;text-align:center;width:min(440px,calc(100% - 32px))}.cs-opt-dlg h3{color:var(--ui-text-primary);font:700 26px/1 ${Ye};margin:0;text-transform:uppercase}.cs-opt-dlg p{color:var(--ui-\
text-secondary);
font:13px/1.5 ${X};margin:0}.cs-opt-dlg form{display:grid;gap:14px}.cs-opt-dlg input{background:var(--ui-bg-tertiary);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text\
-primary);
font:700 22px/1 ${Ye};letter-spacing:.12em;outline:none;padding:12px;text-align:center;text-transform:uppercase;width:100%}.cs-opt-dlg input:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-opt-d\
lg
input[type=password]{font:15px/1 ${X};letter-spacing:normal;text-transform:none}.cs-opt-dlg-acts{display:flex;gap:12px;justify-content:center}.cs-opt-dlg button{appearance:none;background:none;border:\
0;
color:var(--ui-text-primary);cursor:pointer;font:700 19px/1 ${Ye};padding:10px 18px;text-transform:uppercase}.cs-opt-dlg button:hover,.cs-opt-dlg button:focus-visible{background:color-mix(in srgb,var(\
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
font-size:15px}.cs-opt-row>span{gap:8px}}`;var G0=`@media(prefers-reduced-motion:no-preference){.cs-page[data-first-run-handoff] .cs-b-new{animation:cs-first-game-enter .65s ease-out both}@keyframes cs-first-game-enter{from{opacity:0}to{opacit\
y:1}}}.cs-refresh{
border:0;background:transparent;color:var(--ui-text-secondary);cursor:pointer;padding:4px}.cs-top{align-items:center;background:var(--ui-bg-editor);border-bottom:1px solid var(--ui-stroke-tertiary);di\
splay:grid;
gap:24px;grid-template-columns:minmax(max-content,1fr) auto minmax(max-content,1fr);padding:14px clamp(16px,3.5cqi,64px);position:sticky;top:0;z-index:10}.cs-brand{all:unset;color:var(--ui-text-primar\
y);
cursor:pointer;font:700 18px/.9 ${Ye};letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}.cs-brand span{color:var(--ui-accent)}.cs-brand:hover span{text-decoration:underline;text-underli\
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
.cs-tabs button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-tab-body{display:contents}`;var F0=`.cs-top-end{align-items:center;gap:10px}.cs-upd{position:relative}.cs-upd-chip{appearance:none;border:0;color:var(--ui-text-primary);cursor:pointer;font-weight:700;letter-spacing:.08em;text-tr\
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
${X};margin:0;max-height:160px;overflow:auto;padding:8px 10px;white-space:pre-wrap}`;var nc="",Vp=new WeakMap,L0="hermretro-page-style";function iK(e){let t=o(n=>[...n.css??[],...(n.tabs??[]).flatMap(r=>r.css??[])],"chunks");return[Ol,G0,F0,O0,D0,...tc.flatMap(n=>n.css??[]),...e.flatMap(
t),I0].join("")}o(iK,"composeStyles");function z0(e){nc=iK(e)}o(z0,"installPageStyles");function rc(){return ue(()=>{let e=typeof document<"u"?document:null;if(!e?.head)return;let t=Vp.get(e);if(!t){let n=e.
getElementById(L0);n||(n=e.createElement("style"),n.id=L0,e.head.appendChild(n)),t={count:0,node:n},Vp.set(e,t)}return t.node.textContent!==nc&&(t.node.textContent=nc),t.count+=1,()=>{t.count-=1,t.count<=
0&&(t.node.remove(),Vp.delete(e))}},[]),typeof document>"u"||!document.head?a("style",{children:nc}):null}o(rc,"PageStyle");var j0=fe(!0),er=fe(0),Ni=fe({}),oc=fe({}),xs=new Map,sc=new Set,Jp=o(e=>`side:${e}`,"sideSurface"),U0=o(e=>`${W}.emulator.${e}`,"sideKey");var ic=o((e,t)=>oc.set({...oc.get(),[e]:t}),"wait");function ac(e,t){if(!t||typeof I.openWorkspace!="function")return!1;let n=U0(t.id),r=Jp(t.id),s=document.documentElement.dataset.shell==="portal";s?
ic(t.id,!0):Lt(r);try{let i=I.openWorkspace(n,{...s?{surface:"tool-panel",tabLead:o(()=>a(L,{name:"play",size:13}),"tabLead")}:{dock:{pane:"workspace",pos:"right"}},minWidth:"22rem",title:`Emulator · ${t.
title}`,render:o(()=>a(lK,{ctx:e,initialGame:t,paneId:`plugin-workspace:${n}`}),"render"),onClose:o(()=>{xs.delete(t.id),ic(t.id,!1),fn(r)},"onClose")});return xs.set(t.id,typeof i=="function"?i:()=>{}),
!0}catch(i){return ic(t.id,!1),fn(r),console.warn("[hermretro] the emulator could not open beside the chat:",String(i?.message??i)),!1}}o(ac,"openSideEmulator");function aK(e){let[t,n]=B(typeof ResizeObserver!=
"function");return D(()=>yt(([r])=>n(r.contentRect.width>0),e.current),[]),t}o(aK,"useOnScreen");function lK({ctx:e,initialGame:t,paneId:n}){let r=t.id,s=r===vt,i=Jp(r),l=ee(Ft),c=ee(er),[d]=B(()=>typeof I.
paneVisibility=="function"?I.paneVisibility(n):j0),p=G(null),u=aK(p),h=ee(d)!==!1&&u,m=!!ee(oc)[r],g=l===i,b=g&&h&&!s;D(()=>{h&&(m||l===null)&&(ic(r,!1),Lt(i))},[l,h,m]),D(()=>()=>fn(i),[]);let y=Ae({
queryKey:[W,"gameBuildStatus","side",r],queryFn:o(()=>Ul(ut,r),"queryFn"),enabled:b,refetchInterval:b?5e3:!1,staleTime:2e3,retry:!1}),x=G({checking:b,tick:c}),K=y.data?.code==="NO_GAME";D(()=>Eo("game\
s.removed",V=>V?.id===r&&void y.refetch?.()),[r]),D(()=>{K&&!y.isError&&!y.isFetching&&xs.get(r)?.()},[K,y.isError,y.isFetching]),D(()=>{let V=x.current;x.current={checking:b,tick:c},b&&(!V.checking||
c!==V.tick)&&y.refetch?.({cancelRefetch:V.checking})},[b,c]);let w=s?Hi:y.data?.game??(y.data?.code==="NO_GAME"?{id:r,title:t.title}:t),[k,A]=B(0),[v,N]=B(null),[T,C]=B(!1),E=ee(Ni)[r]??null,S=G(E?.seq??
0),[_,R]=B(null);D(()=>{let V=E?.seq??0;V!==S.current&&(S.current=V,N(null),A(oe=>oe+1))},[E?.seq]);let P=E?.note&&_!==E.seq?E.note:null,{player:M,opened:O}=is({scope:"side",id:r,reload:k,game:y.data?.
game,queryFn:o(async()=>(await It(Pn,{id:r},3e4)).data,"queryFn"),enabled:g}),F=G(null),U=G(null),j=y.isError?null:os(y.data?.game,M.data),H=!!(g&&j&&v!==j),q=g&&M.data?.url?`${O}:${M.data.url}`:null,
re=ir({ctx:e,frameKey:q,frameRef:F,onAnnotate:o(V=>pl(e,w,V),"onAnnotate"),scopeRef:p,visible:g&&h}),J=!!y.data?.device?.hardwareEnabled;return f("div",{className:"cs-page cs-side","data-page":"emulat\
or",ref:p,children:[a(rc,{},"style"),...g?[a(Wl,{capturesOpen:T,ctx:e,focused:re.focused,game:w,hardwareOn:J,onAsk:o(()=>ul(e,w,re.snap),"onAsk"),onFull:o(()=>{U.current?.requestFullscreen?.()?.catch?.(
()=>{})},"onFull"),onToggleCaptures:o(()=>C(V=>!V),"onToggleCaptures"),player:M},"bar"),P?f("div",{className:"cs-side-note",role:"note",children:[a(L,{name:"comment",size:14}),a("span",{className:"cs-\
side-note-text",children:P}),a("button",{"aria-label":"Dismiss note",className:"cs-side-note-x",onClick:o(()=>R(E.seq),"onClick"),title:"Dismiss",type:"button",children:a(L,{name:"close",size:12})})]},
"note"):null,a(vr,{game:w,onRefresh:o(()=>A(V=>V+1),"onRefresh"),player:M,refreshing:M.isFetching},"notice"),a(Ar,{ctx:e,frameKey:q,frameRef:F,game:w,player:M,ready:re.frame.ready,stageRef:U,visible:!0,
over:a($l,{game:w,onLater:o(()=>N(j),"onLater"),onReload:o(()=>A(V=>V+1),"onReload"),rebuilt:H},"over")},"player")]:[a(ss,{onBring:o(()=>Lt(i),"onBring"),where:"Playing in hermretro"},"away")]]})}o(lK,
"SideEmulator");function W0({ctx:e,game:t,canMovePlayer:n}){let r=typeof I.openWorkspace=="function";return f("div",{className:"cs-rp-foot",children:[a("span",{className:"cs-rp-hint",children:"Hermes shows your game \
beside the chat when it is ready for you to try."}),a("span",{className:"cs-grow"}),r&&t?f(z,{onClick:o(()=>{n()&&ac(e,t)&&document.documentElement.dataset.shell==="portal"&&Mo("page",()=>I.navigate("\
/"))},"onClick"),size:"sm",variant:"ghost",children:[a(L,{name:"split-horizontal",size:14}),"Open beside the chat"]}):null]})}o(W0,"SideEmulatorRow");function cK(e){let t=e?.name==="tool_call"?en(null,"tool_call",e.args)[0]?.name:e?.name;if(!e||t!==Us||e.error)return null;let n=bn(e.result),r=n?.studio;return!n||n.ok!==!0||n.error||!r||typeof r.gameId!=
"string"||!r.gameId?null:r}o(cK,"presentedGame");function $0(e,{gameId:t,title:n,note:r,presentedAt:s},{fromBuild:i=!1,fromHistory:l=!1,sessionId:c,conversationId:d}={}){let p=`${t}:${s??""}`;if(s!=null&&
sc.has(p))return!1;sc.add(p);let u=Ni.get();if(Number.isFinite(s)&&u[t]?.t!=null&&s<u[t].t)return!1;let m={seq:(u[t]?.seq??0)+1,note:typeof r=="string"&&r.trim()?r.trim():null,t:s??null};return Ni.set(
{...u,[t]:m}),Rn("emulator.presented",{gameId:t,...m,fromHistory:l,sessionId:c,conversationId:d}),er.set(er.get()+1),i||Nd()===t?!1:ac(e,{id:t,title:typeof n=="string"&&n?n:"Game"})}o($0,"presentGame");
var dK=cn();function q0(e){let t=dK(e,()=>{sc.clear();for(let l of[...xs.values()])try{l()}catch{}}),n=typeof e.onEvent=="function"?e.onEvent:typeof I.onEvent=="function"?I.onEvent:null;if(!n)return;let r=performance.
now(),s=null,i=null;t.add(()=>i?.()),t.add(n("tool.complete",l=>{let c=l?.payload;if(!t.active()||!c||l.replayed)return;let p=(c.name==="tool_call"?en(c.tool_id??null,"tool_call",c.args)[0]:null)?.name??
c.name;if(_f.has(p))er.set(er.get()+1);else if(p===Us){let u=cK(c);u&&$0(e,u,{fromBuild:u.buildConversation===!0||qs(l.session_id),sessionId:l.session_id})}})),t.add(n("message.complete",l=>{if(!t.active()||
l?.replayed)return;i?.();let c=o(async()=>{if(!t.active())return;er.set(er.get()+1);let p,u=s;try{p=(await It(Ji,{since:u??0})).data}catch{return}if(!t.active()||!p?.ok)return;Number.isFinite(p.now)&&
(s=Math.max(s??0,p.now-1));let h=u??(Number.isFinite(p.now)?p.now-(performance.now()-r)/1e3-5:0),m=Array.isArray(p.presentations)?p.presentations:[],g=new Map;for(let b of m)b&&typeof b.gameId=="strin\
g"&&b.thisProfile!==!1&&b.t>h&&g.set(b.gameId,b);for(let b of g.values()){let y=b.buildConversation===!0||qs(b.sessionId)||qs(b.conversationId);$0(e,{gameId:b.gameId,title:b.title,note:b.note,presentedAt:b.
t},{fromBuild:y,fromHistory:!0,sessionId:b.sessionId,conversationId:b.conversationId})}},"run"),d=e.setTimeout?.(()=>{c()},600);i=typeof d=="function"?d:null}))}o(q0,"watchBuilds");function H0({shell:e}){let{ctx:t,hardwareOn:n,player:r}=e,{actionsReady:s}=ze(kr);return[a(Wl,{capturesOpen:r.capturesOpen,backendReady:e.backend==="ok"&&s,ctx:t,focused:r.focused,game:r.game,hardwareOn:n,
onAsk:r.ask,onFull:r.fullScreen,onToggleCaptures:r.toggleCaptures,player:r.query},"bar"),a(vr,{game:r.game,gameError:r.gameError,onRefresh:r.refresh,player:r.query,refreshing:r.query.isFetching},"noti\
ce")]}o(H0,"Emulator");function Y0({shell:e}){let{player:t}=e;return a($l,{game:t.game,onLater:t.later,onReload:t.reload,rebuilt:t.rebuilt})}o(Y0,"EmulatorOverPlayer");var Q0=`.cs-rp-over{bottom:0;display:flex;flex-direction:column;left:0;position:absolute;right:0;z-index:2}.cs-reload{align-items:center;animation:cs-watch-in .2s ease-out;background:var(--ui-bg-secon\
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
margin:0 auto;max-width:560px;padding:24px}`;function pK({shell:e,canMovePlayer:t}){return a(W0,{ctx:e.ctx,game:e.player.game,canMovePlayer:t})}o(pK,"BelowPlayer");function uK({nav:e}){return e.playing&&e.page!=="emulator"?a("i",{"aria-label":"a\
 game is loaded",className:"live",role:"img"}):null}o(uK,"EmulatorBadge");var V0={id:"emulator",label:"Emulator",Page:H0,Badge:uK,pad:"flush",BelowPlayer:pK,OverPlayer:Y0,css:[Q0],register:q0,events:{
"emulator.presented":"The agent presented a game (chromatic_present_game): { gameId, seq, note, t, fromHistory, sessionId?, conversationId? }. Build uses the recorded time and the presenting conversat\
ion to decide when to play."},slots:{"emulator.barActions":"Buttons in the bar above the player, after the keyboard light, for the user's own game (not the demo). Rendered on the Emulator page and in \
the emulator tab beside the chat. Props: { ctx, game, hardwareOn }."}};var Bi={waiting:"Waiting",running:"Working",finished:"Finished",incomplete:"Incomplete",failed:"Failed",stopped:"Stopped",not_run:"Not run",interrupted:"Interrupted"},Or=o(e=>typeof e=="number"&&Number.
isFinite(e),"isNumber");function vo(e){if(!Or(e))return"—";let t=Math.round(e/60);return e<60?`${Math.round(e)} s`:t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}o(vo,"d\
uration");var Ri=o(e=>Or(e)?`$${e.toFixed(2)}`:"—","usd"),ht=o(e=>Or(e)?e.toLocaleString("en-US"):"—","count");function lc(e){return Or(e)?e<1e4?ht(e):e<1e6?`${Math.round(e/1e3)}k`:`${(e/1e6).toFixed(
1)}M`:"—"}o(lc,"compact");function Bt(e){let t=String(e.prompt?.text??"").trim().split(`
`)[0];return e.prompt?.name||(t.length>48?`${t.slice(0,47).trimEnd()}…`:t)||e.id}o(Bt,"batchTitle");var Zp={gbdk:"GBDK",gbstudio:"GB Studio"},Nn=o(e=>Or(e.started)?new Date(e.started*1e3).toLocaleString(
"en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):e.id,"batchDate"),Dt=[{key:"time",label:"Time",of:o(e=>e.result?.seconds,"of"),show:vo},{key:"cost",label:"Cost",of:o(e=>e.result?.
cost?.usd,"of"),show:Ri},{key:"tools",label:"Tool calls",of:o(e=>e.result?.tool_calls,"of"),show:ht},{key:"mistakes",label:"Mistakes",of:o(e=>e.result?.tool_errors,"of"),show:ht},{key:"builds",label:"\
Builds",of:o(e=>e.result?.builds,"of"),show:ht}],Ci=o((e,t)=>Or(e.of(t))?e.of(t):null,"reported"),Xp=o(e=>e.state==="finished"&&e.game?.made?0:e.game?.made?1:2,"standing"),cc=o(e=>Xp(e)===0,"isRanked");
function eu(e,t){let n=t.filter(r=>cc(r)&&Ci(e,r)!==null);return n.length?n.reduce((r,s)=>e.of(s)<e.of(r)?s:r):null}o(eu,"best");function J0(e,t,n){let r=Math.max(0,...n.map(i=>Ci(e,i)??0)),s=Ci(e,t);
return s===null||r===0?0:s/r}o(J0,"share");function X0(e,t,n){let r=o(s=>Ci(t,s),"value");return[...e].sort((s,i)=>Xp(s)-Xp(i)||(r(s)===null)-(r(i)===null)||(n?r(i)-r(s):r(s)-r(i)))}o(X0,"boardOrder");
var Z0=o((e,t)=>e.state==="running"?{...e,result:{...e.live,seconds:Or(e.started)?Math.max(0,t/1e3-e.started):null}}:e,"soFar");function ew(e){let t=e.filter(r=>!["waiting","not_run"].includes(r.state)),
n=o(r=>t.length&&t.every(s=>Ci(r,s)!==null)?t.reduce((s,i)=>s+r.of(i),0):null,"sum");return{finished:e.filter(r=>r.state==="finished").length,seconds:n(Dt[0]),usd:n(Dt[1])}}o(ew,"totals");var mK=[{label:"\
Fastest",metric:Dt[0]},{label:"Cheapest to finish",metric:Dt[1]},{label:"Fewest mistakes",metric:Dt[3]}],tw=o(e=>mK.map(({label:t,metric:n})=>({label:t,run:eu(n,e),metric:n})).filter(t=>t.run).map(({label:t,
run:n,metric:r})=>({label:t,run:n,value:r.show(r.of(n))})),"verdicts");function nw(e){let t=new Map;for(let n of e)for(let[r,s]of Object.entries(n.result?.tools??{}))t.set(r,(t.get(r)??0)+(Or(s)?s:0));
return[...t.entries()].sort((n,r)=>r[1]-n[1]||n[0].localeCompare(r[0])).map(([n])=>({name:n,counts:e.map(r=>r.result?.tools?.[n]??0)}))}o(nw,"toolRows");function tu(e){let t=e.runs.filter(n=>n.state==="finished").length;return{state:e.state==="finished"&&t<e.runs.length?"incomplete":e.state,told:e.state==="running"?"Running":e.state==="stopped"?Bi.stopped:
`${t} of ${e.runs.length} finished`}}o(tu,"batchState");function dc({batch:e}){let{state:t,told:n}=tu(e);return a("span",{className:"cs-bm-state","data-state":t,children:n})}o(dc,"BatchState");function nu({target:e,store:t,batch:n,folder:r,enabled:s}){let i=Ae({enabled:s,queryKey:[W,"benchmarkCover",e.key,t,n,r],queryFn:o(()=>e.call(Uu,{store:t,batch:n,run:r}),"queryFn"),refetchOnWindowFocus:!1,
staleTime:1/0,retry:1});return i.data?.ok?i.data.cover:null}o(nu,"useCover");function pc(e,t){let n=o(c=>t.providers.find(d=>d.slug===c.provider)?.name??c.provider,"provider"),r=[c=>ot(c.model).name,c=>c.
model,c=>`${c.model} · ${n(c)}`,c=>`${c.model} · ${c.provider}`,c=>`${c.model} · ${c.provider} · ${c.place}`],s=new Map(e.map(c=>[c.folder,0])),i=o(c=>r[s.get(c.folder)](c),"label"),l=o(()=>e.filter(
c=>s.get(c.folder)<r.length-1&&e.some(d=>d!==c&&i(d)===i(c))),"shared");for(let c=l();c.length;c=l())c.forEach(d=>s.set(d.folder,s.get(d.folder)+1));return new Map(e.map(c=>[c.folder,i(c)]))}o(pc,"run\
Labels");function ys({target:e,store:t,batch:n,run:r,label:s,onClick:i}){let l=!!r.game?.made,c=nu({target:e,store:t,batch:n,folder:r.folder,enabled:!!(r.result&&l)}),d=r.state==="running"||r.state===
"waiting";return a(Dn,{className:l||r.state==="running"?"":"ghost",image:l&&c?{thumb:c,cover:!0}:null,label:s,onClick:i,title:l?r.game.title??s:d?Bi[r.state]:"No game"})}o(ys,"RunCart");function ws({run:e,
label:t,catalog:n,marks:r}){let s=n.providers.find(i=>i.slug===e.provider);return[a("b",{className:"cs-bm-model",title:e.model,children:t},"name"),f("span",{className:"cs-bm-by",children:[a(Ht,{className:"\
cs-bm-chip-mark",letters:r.get(e.provider)??e.provider.slice(0,1).toUpperCase(),slug:e.provider}),s?.name??e.provider]},"by")]}o(ws,"RunName");var uc=o(({run:e})=>a("span",{className:"cs-bm-state","da\
ta-state":e.state,children:Bi[e.state]??e.state}),"RunState");function mc({target:e,store:t,batch:n,run:r,onScreen:s}){let i=!["waiting","running","not_run"].includes(r.state),l=nu({target:e,store:t,batch:n,folder:r.folder,enabled:s&&i}),{name:c}=ot(r.model);return a(
Dn,{className:l?"":"ghost",disabled:!0,image:l?{thumb:l,cover:!0}:null,label:c,title:c})}o(mc,"StripCart");function rw({target:e,store:t,batch:n,ticked:r,onTick:s,onOpen:i}){let[l,c]=Fo(),d=Bt(n),p=Nn(n);return f("li",{className:s?"cs-bm-listed picking":"cs-bm-listed",ref:l,children:[s?a("input",{"aria-lab\
el":`Choose ${d}, ${p}`,checked:r,disabled:n.state==="running",onChange:s,type:"checkbox"}):null,f("button",{className:"cs-bm-open",onClick:i,type:"button",children:[a("b",{children:d}),a("span",{children:p})]}),
a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.map(u=>a(mc,{batch:n.id,onScreen:c,run:u,store:t,target:e},u.folder))}),a(dc,{batch:n})]})}o(rw,"BatchRow");function Ot({call:e,store:t,reread:n}){let[r,s]=B(!1),[i,l]=B(null);return{busy:r,problem:i,forget:o(()=>l(null),"forget"),ask:o(async(d,p)=>{s(!0),l(null);try{let u=await e(d,{store:t,...p});if(u?.ok)
return u;l(u?.error||"That did not work."),(u?.code==="STORE_CHANGED"||u?.code==="FLAG_OFF")&&n()}catch(u){l(String(u?.message??u))}finally{s(!1)}return null},"ask")}}o(Ot,"useStoreChange");function fc({target:e,store:t,reread:n,onDeleted:r}){let s=Ot({call:e.call,store:t,reread:n}),[i,l]=B(null),c=o(async()=>{let{ids:p}=i;l(null);let u=await s.ask(zu,{batches:p});u&&r(u.deleted)},"remov\
e"),d=a(Mt,{open:!!i,onOpenChange:o(p=>{p||l(null)},"onOpenChange"),children:i?f(Tt,{children:[a(gt,{children:a(bt,{children:`Delete ${i.title}?`})}),a(Pt,{children:[a(z,{onClick:o(()=>{c()},"onClick"),
size:"sm",variant:"destructive",children:"Delete"},"delete"),a(z,{onClick:o(()=>l(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null});return{ask:o((p,u)=>l({ids:p,title:u}),
"ask"),dialog:d,busy:s.busy,problem:s.problem}}o(fc,"useDeleteBatches");var fK=8;function ow({target:e,store:t,reread:n,batches:r,onBack:s,onOpen:i,onCompare:l,onDeleted:c}){let[d,p]=B(null),u=(d??[]).filter(y=>r.some(x=>x.id===y&&x.state!=="running")),h=o(y=>p(u.includes(
y)?u.filter(x=>x!==y):[...u,y]),"tick"),m=fc({target:e,store:t,reread:n,onDeleted:o(y=>{p(x=>x?.filter(K=>!y.includes(K))??null),c(y)},"onDeleted")}),g=o(()=>{let y=u.length===1?r.find(x=>x.id===u[0]):
null;m.ask(u,y?Bt(y):`${u.length} batches`)},"askDelete"),b=d?[a(z,{disabled:m.busy||!u.length,onClick:g,size:"sm",variant:"outline",children:u.length?`Delete ${u.length}`:"Delete"},"delete"),a(z,{disabled:u.
length<2||u.length>fK,onClick:o(()=>l(u),"onClick"),size:"sm",variant:"outline",children:u.length>1?`Compare ${u.length}`:"Compare"},"compare"),a(z,{onClick:o(()=>p(null),"onClick"),size:"sm",variant:"\
ghost",children:"Done"},"done")]:[a(z,{onClick:o(()=>p([]),"onClick"),size:"sm",variant:"ghost",children:"Select"},"select")];return f("div",{className:"cs-bm-all-batches",children:[f("div",{className:"\
cs-bm-top",children:[a(z,{onClick:s,size:"sm",variant:"ghost",children:"‹ Benchmark"},"back"),a("span",{className:"cs-bm-grow"},"grow"),...b]}),m.problem?a("p",{className:"cs-bm-note",role:"alert",children:m.
problem}):null,a("ol",{className:"cs-bm-rows",children:r.map(y=>a(rw,{batch:y,onOpen:o(()=>i(y.id),"onOpen"),onTick:d?()=>h(y.id):null,store:t,target:e,ticked:u.includes(y.id)},y.id))}),m.dialog]})}o(
ow,"AllBatches");var hK=5,sw=212,gK=40,bK=6,xK=o(e=>Math.max(0,Math.min(bK,Math.floor((e+gK)/sw)-1)),"stacksThatFit");function yK({target:e,store:t,batch:n,onOpen:r}){let[s,i]=Fo(),l=Bt(n);return f("div",{className:"c\
s-bm-stack",ref:s,children:[a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.slice(0,hK).map(c=>a(mc,{batch:n.id,onScreen:i,run:c,store:t,target:e},c.folder))}),f("button",{"aria-lab\
el":`${l}, ${Nn(n)}, ${tu(n).told}`,className:"cs-bm-open",onClick:r,title:l,type:"button",children:[a("b",{children:l}),a(dc,{batch:n})]})]})}o(yK,"BatchStack");function iw({target:e,store:t,batches:n,
onOpen:r,onAll:s}){let i=G(null),[l,c]=B(5*sw);return D(()=>{let d=i.current?.parentElement;if(!d||typeof ResizeObserver!="function")return;let p=o(()=>c(d.clientWidth),"measure");return p(),yt(p,d)},
[]),f("nav",{"aria-label":"Earlier",className:"cs-bm-shelf","data-at-flat":"",ref:i,children:[...n.slice(0,xK(l)).map(d=>a(yK,{batch:d,onOpen:o(()=>r(d.id),"onOpen"),store:t,target:e},d.id)),f("button",
{"aria-label":`All batches (${n.length})`,className:"cs-bm-all-open",onClick:s,type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-bm-all-tile",children:n.length}),a("b",{children:"All ba\
tches"})]},"all")]})}o(iw,"BatchShelf");var ru="benchmark",wK=2e4,vK=3e3,aw=o(e=>Lt(ru,e),"takePlayer"),Mi=o(({onClick:e})=>f(z,{onClick:e,size:"sm",variant:"default",children:[a(L,{name:"play",size:14}),"Play"]}),"PlayButton");function lw({
ctx:e,target:t,store:n,batch:r,run:s,back:i,onBack:l}){let c=ee(Ft)===ru,[d,p]=B(0),[u,h]=B(null),m=G(null),g={id:`benchmark:${r.id}/${s.folder}`,title:s.game?.title??i,source:!1};D(()=>()=>fn(ru),[]);
let b=G(c);D(()=>{c?b.current=!0:b.current&&l()},[c]);let[y,x]=B({attempt:-1}),K=y.attempt===d?y:{isFetching:!0};D(()=>{let C=c;return C&&t.call(Yu,{store:n,batch:r.id,run:s.folder}).then(E=>({data:E?.
ok?E:{error:E?.error||"This game could not be played."}}),E=>({isError:!0,error:E})).then(E=>C&&x({attempt:d,...E})),()=>{C=!1}},[d,c]);let w=c&&K.data?.url?`${d}:${K.data.url}`:null,A=ir({ctx:e,frameKey:w,
frameRef:m,visible:c}).frame.ready,v=o(()=>p(C=>C+1),"again"),N=G({heard:!1,wait:null});D(()=>{let C=N.current={heard:!1,wait:null},E=o(S=>{m.current&&S.source===m.current.contentWindow&&S.data?.cs===
St.LISTENING&&(C.heard=!0)},"listen");return window.addEventListener("message",E),()=>{window.removeEventListener("message",E),clearTimeout(C.wait)}},[w]);let T=o(()=>{let C=N.current,E=o(()=>{C.heard||
h(w),C.heard=!1},"judge");clearTimeout(C.wait),C.heard?E():C.wait=setTimeout(E,vK)},"onLoad");return D(()=>{if(!w||A)return;let C=setTimeout(()=>h(w),wK);return()=>clearTimeout(C)},[w,A]),f("div",{className:"\
cs-bm-play",children:[f("div",{className:"cs-bm-top",children:[a(z,{onClick:l,size:"sm",variant:"ghost",children:`‹ ${i}`}),a("h2",{className:"cs-word cs-title",children:g.title})]}),a(vr,{game:g,onRefresh:v,
player:K,refreshing:K.isFetching}),w&&u===w?a("div",{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg",role:"alert",children:[a("p",{className:"cs-eyebrow",children:"The game did not sta\
rt"}),a(Mi,{onClick:v})]})}):a(Ar,{ctx:e,frameKey:w,frameRef:m,game:g,onLoad:T,player:K,ready:A,visible:!0})]})}o(lw,"PlayView");var AK=[1,2,3,4,5];function hc({target:e,store:t,batch:n,run:r,label:s,refresh:i,reread:l}){let c=Ot({call:e.call,store:t,reread:l}),d=o(async p=>{await c.ask(Ju,{batch:n,run:r.folder,stars:p===r.rating?
null:p}),i()},"rate");return f("div",{className:"cs-bm-stars",children:[a("div",{"aria-label":`Your rating of ${s}`,role:"radiogroup",children:AK.map(p=>a("button",{"aria-checked":r.rating===p,"aria-l\
abel":p===1?"1 star":`${p} stars`,className:p<=(r.rating??0)?"on":"",disabled:c.busy,onClick:o(()=>{d(p)},"onClick"),role:"radio",type:"button",children:"★"},p))}),c.problem?a("p",{className:"cs-bm-\
note",role:"alert",children:c.problem}):null]})}o(hc,"Stars");var cw=o(e=>e.stopPropagation(),"keep"),kK={key:"time",down:!1};function SK({metric:e,run:t,runs:n,top:r,off:s}){let i=["cs-bm-measure",r?"best":"",s?"off":""].filter(Boolean).join(" ");return f("span",
{className:i,role:"cell",children:[a("b",{children:e.show(e.of(t))}),a("i",{children:a("u",{style:{width:`${Math.round(J0(e,t,n)*100)}%`}})})]})}o(SK,"Measure");function EK({sort:e,running:t,onSort:n}){
let r=o((s,i)=>a("span",{role:"columnheader",...i,children:s}),"header");return f("div",{className:"cs-bm-row head",role:"row",children:[r(null,{"aria-label":"Rank"}),r(null,{"aria-label":"Game"}),r("\
Model"),...Dt.map(s=>t?r(s.label):r(f("button",{className:s.key===e.key?"on":"",onClick:o(()=>n(s.key),"onClick"),type:"button",children:[s.label,s.key===e.key?a(L,{name:e.down?"arrow-down":"arrow-up",
size:11}):null]}),{"aria-sort":s.key===e.key?e.down?"descending":"ascending":"none"})),r(t?null:"Your rating",{"aria-label":"Your rating"}),r(null,{"aria-label":"Play"})]})}o(EK,"Head");function KK({target:e,
store:t,batch:n,run:r,label:s,running:i,refresh:l,reread:c,onPlay:d}){let p=r.result?.error;return p&&!r.game?.made?a("span",{"aria-colspan":2,className:"cs-bm-error",role:"cell",children:p}):[a("span",
{onClick:cw,role:"cell",children:!i&&r.result?a(hc,{batch:n.id,label:s,refresh:l,reread:c,run:r,store:t,target:e}):null},"stars"),a("span",{onClick:cw,role:"cell",children:r.game?.playable?a(Mi,{onClick:o(
()=>d(r.folder),"onClick")}):null},"play")]}o(KK,"After");function dw({target:e,store:t,batch:n,runs:r,labels:s,catalog:i,marks:l,running:c,sort:d=kK,onSort:p,onRun:u,onPlay:h,refresh:m,reread:g}){let b=Dt.
find(w=>w.key===d.key),y=c?r:X0(r,b,d.down),x=new Map(Dt.map(w=>[w.key,c?null:eu(w,r)]));return f("div",{className:"cs-bm-board",role:"table",children:[a(EK,{onSort:o(w=>p({key:w,down:d.key===w&&!d.down}),
"sortBy"),running:c,sort:d}),...y.map((w,k)=>f("div",{className:"cs-bm-row","data-state":w.state,onClick:o(()=>u(w.folder),"onClick"),role:"row",children:[a("span",{className:"cs-bm-rank",role:"cell",
children:!c&&cc(w)?k+1:""}),a("span",{role:"cell",children:a(ys,{batch:n.id,label:s.get(w.folder),run:w,store:t,target:e})}),f("div",{className:"cs-bm-who",role:"rowheader",children:[a(ws,{catalog:i,label:s.
get(w.folder),marks:l,run:w}),a(uc,{run:w})]}),...Dt.map(A=>a(SK,{metric:A,off:!c&&!cc(w),run:w,runs:r,top:x.get(A.key)===w},A.key)),a(KK,{batch:n,label:s.get(w.folder),onPlay:h,refresh:m,reread:g,run:w,
running:c,store:t,target:e})]},w.folder))]})}o(dw,"Board");var pw="Other",uw=[["Guides",/^(skill_view|skills_list|tool_describe|tool_search)$/],["Project",/^chromatic_(project_\w+|session_status|game_info|plan_\w+|settings_update|engine_field_\w+|world_dependencies)$/],
["Scenes and scripts",/^chromatic_(scene|actor|trigger|script|event|dialogue|variable|collision|tilemap)_\w+$/],["Art and sound",/^(chromatic_(asset|sprite|palette|graphics|music)_\w+|vision_analyze|image_generate)$/],
["Files and terminal",/^(terminal|execute_code|write_file|patch|read_file|search_files)$/],["Builds and playtests",/^chromatic_(rom_\w+|web_\w+|emulator_\w+|toolchain_\w+|playtest|build_report|present_game)$/],
["Helpers",/^delegate_task$/]],NK=o(e=>uw.find(([,t])=>t.test(e))?.[0]??pw,"kindOf"),CK=o(e=>e.reduce((t,n)=>t+n,0),"total");function mw(e){let t=nw(e);return[...uw.map(([n])=>n),pw].map(n=>({name:n,tools:t.
filter(r=>NK(r.name)===n)})).filter(n=>n.tools.length).map(n=>({...n,counts:e.map((r,s)=>CK(n.tools.map(i=>i.counts[s])))}))}o(mw,"toolKinds");var BK=o((e,t)=>e?{background:`color-mix(in srgb, var(--ui-accent) ${Math.round(8+e/t*46)}%, transparent)`}:void 0,"heat");function RK({kind:e,runs:t,most:n,open:r,onToggle:s}){return[f("tr",{className:"\
cs-bm-kind",children:[a("th",{scope:"row",children:f("button",{"aria-expanded":r,onClick:s,type:"button",children:[a(L,{name:r?"chevron-down":"chevron-right",size:12}),e.name]})}),...e.counts.map((i,l)=>a(
"td",{children:a("span",{style:BK(i,n),children:i||""})},t[l].folder))]},e.name),...r?e.tools.map(i=>f("tr",{className:"cs-bm-kind-tool",children:[a("th",{scope:"row",children:a("code",{children:i.name.
replace(/^chromatic_/,"")})}),...i.counts.map((l,c)=>a("td",{children:a("span",{children:l||""})},t[c].folder))]},i.name)):[]]}o(RK,"kindRows");function fw({runs:e,labels:t,open:n=[],onOpen:r}){let s=mw(
e),i=Math.max(...s.flatMap(c=>c.counts)),l=o(c=>r(n.includes(c)?n.filter(d=>d!==c):[...n,c]),"toggle");return s.length?a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-kinds",style:{
"--cs-bm-runs":e.length},children:[a("thead",{children:f("tr",{children:[a("th",{scope:"col",children:"Tool calls"}),...e.map(c=>a("th",{scope:"col",title:t.get(c.folder),children:t.get(c.folder)},c.folder))]})}),
a("tbody",{children:s.flatMap(c=>RK({kind:c,runs:e,most:i,open:n.includes(c.name),onToggle:o(()=>l(c.name),"onToggle")}))})]})}):null}o(fw,"ToolTable");function MK({target:e,store:t,batch:n,labels:r,onRun:s}){let i=tw(n.runs);return i.length?a("div",{className:"cs-bm-wins",children:i.map(l=>f("div",{children:[a(ys,{batch:n.id,label:r.get(l.run.folder),
onClick:o(()=>s(l.run.folder),"onClick"),run:l.run,store:t,target:e}),a("small",{children:l.label}),a("b",{children:r.get(l.run.folder)}),a("span",{children:l.value})]},l.label))}):null}o(MK,"Verdicts");
function TK({batch:e,runs:t}){let n=ew(t),r=e.effort?jn.find(([i])=>i===e.effort)?.[1]??e.effort:null,s=[["Finished",`${n.finished} of ${t.length}`],r?["Effort",r]:null,["Time",vo(n.seconds)],["Cost",
Ri(n.usd)]].filter(Boolean);return f("div",{className:"cs-bm-asked",children:[a("p",{children:e.prompt?.text??""}),a("dl",{children:s.map(([i,l])=>f("div",{children:[a("dt",{children:i}),a("dd",{children:l})]},
i))})]})}o(TK,"Asked");function hw({ctx:e,target:t,store:n,batch:r,labels:s,catalog:i,marks:l,arranged:c,back:d,onArrange:p,onBack:u,onDeleted:h,onPlay:m,onRun:g,refresh:b,reread:y,again:x}){let K=Ot(
{call:t.call,store:n,reread:y}),w=fc({target:t,store:n,reread:y,onDeleted:h}),k=K.busy||w.busy,A=K.problem||w.problem,v=r.state==="running",N=Vt(v),{runs:T}=r,C=T.filter(P=>!["waiting","running"].includes(
P.state)).length,E=v?T.map(P=>Z0(P,N)):T,S=o(async()=>{await K.ask(Zu,{batch:r.id}),b()},"stop"),_=o(async()=>{let P=await K.ask(Wu,{batch:r.id});P&&await An(e,P.path,"The export is on the computer ru\
nning Hermes. Its path is copied.")},"exportBatch"),R=o(async()=>{let P=await K.ask(Vi,{request:x.requestFor(JSON.stringify({again:r.id})),prompt:{name:r.prompt?.name??null,text:r.prompt?.text??""},models:T.
map(({provider:M,model:O})=>({provider:M,model:O})),effort:r.effort,turns:r.turns});P?x.started(P.batch):b()},"runAgain");return f("div",{className:"cs-bm-batch",children:[f("div",{className:"cs-bm-le\
ad",children:[f("div",{className:"cs-bm-top",children:[f("div",{className:"cs-bm-named",children:[a(z,{onClick:u,size:"sm",variant:"ghost",children:`‹ ${d}`}),a("h2",{className:"cs-word cs-title",children:Bt(
r)}),a("span",{className:"cs-bm-note",children:Nn(r)})]}),f("div",{className:"cs-bm-actions",children:[a("span",{className:"cs-bm-state","data-state":r.state,children:v?`Running · ${Math.min(C+1,T.length)}\
 of ${T.length}`:r.state}),v?a(z,{disabled:k,onClick:S,size:"sm",variant:"outline",children:"Stop"}):null,v?null:a(z,{disabled:k,onClick:_,size:"sm",variant:"outline",children:"Export"}),v?null:a(z,{disabled:k,
onClick:o(()=>w.ask([r.id],Bt(r)),"onClick"),size:"sm",variant:"outline",children:"Delete"}),v?null:a(z,{disabled:k||x.off,onClick:R,size:"sm",variant:"default",children:"Run again"})]})]}),a(TK,{batch:r,
runs:E})]}),A?a("p",{className:"cs-bm-note",role:"alert",children:A}):null,v?null:a(MK,{batch:r,labels:s,onRun:g,store:n,target:t}),a(dw,{batch:r,catalog:i,labels:s,marks:l,onPlay:m,onRun:g,onSort:o(P=>p(
{sort:P}),"onSort"),refresh:b,reread:y,running:v,runs:E,sort:c.sort,store:n,target:t}),v?null:a(fw,{labels:s,onOpen:o(P=>p({open:P}),"onOpen"),open:c.open,runs:T}),w.dialog]})}o(hw,"BatchView");var PK="custom";function gc(e){let t=Ae({...da(De(),[W,"benchmarkModels",e.key],()=>e.connection,()=>e.call("model.options",{})),staleTime:6e4,refetchOnWindowFocus:!1,retry:1}),n=t.data?.providers;return ae(
()=>{let r=Array.isArray(n),s=r?n.filter(i=>i?.authenticated&&i.slug!==PK&&Array.isArray(i.models)):[];return{providers:s.filter(i=>i.models.length),known:r,failed:t.isError,available:o(i=>{let l=s.find(
c=>c.slug===i.provider);return!r||!!(l&&(l.models.includes(i.model)||l.partial||(l.total_models??0)>l.models.length))},"available")}},[n,t.isError])}o(gc,"useCatalog");var bw=o(e=>e.length?e.reduce((t,n)=>t+n,0)/e.length:null,"mean"),xw=o(e=>typeof e=="number"&&Number.isFinite(e),"isNumber");function _K(e){let t=new Map;for(let n of e)for(let r of n.runs){let s=JSON.
stringify([r.provider,r.model]),i=JSON.stringify([r.provider,r.model,n.kind]),l=t.get(i)??{key:i,kind:n.kind,run:{...r,folder:s},all:[]};l.all.push(r),t.set(i,l)}return[...t.values()].map(({key:n,kind:r,
run:s,all:i})=>{let l=i.filter(c=>c.state==="finished"&&c.game?.made);return{key:n,kind:r,run:s,runs:i.length,finished:i.filter(c=>c.state==="finished").length,values:Object.fromEntries(Dt.map(c=>[c.key,
bw(l.map(c.of).filter(xw))])),rating:bw(i.map(c=>c.rating).filter(xw))}})}o(_K,"modelRows");var IK=o((e,t)=>e.filter(n=>n.values[t]!==null).reduce((n,r)=>n&&n.values[t]<=r.values[t]?n:r,null),"lowest");
function yw({target:e,store:t,ids:n,catalog:r,marks:s,onBack:i}){let l=Ae({queryKey:[W,"benchmarkCompare",e.key,t,...n],queryFn:o(()=>e.call(ju,{store:t,batches:n}),"queryFn"),refetchOnWindowFocus:!1,
retry:1}),c=ae(()=>l.data?.ok?l.data.batches.map(m=>({...m,kind:m.kind??"gbstudio"})):null,[l.data]),d=ae(()=>_K(c??[]),[c]),p=ae(()=>pc([...new Map(d.map(m=>[m.run.folder,m.run])).values()],r),[d,r]),
u=l.data?.error||l.error?.message,h=a("div",{className:"cs-bm-top",children:a(z,{onClick:i,size:"sm",variant:"ghost",children:"‹ All batches"})},"top");return c?f("div",{className:"cs-bm-batch",children:[
h,a("ul",{className:"cs-bm-compared",children:c.map(m=>f("li",{children:[a("b",{children:Bt(m)}),a("span",{className:"cs-bm-note",children:Nn(m)}),a("span",{className:"cs-bm-note",children:Zp[m.kind]})]},
m.id))}),a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-tools cs-bm-models",children:[a("thead",{children:f("tr",{children:[a("td",{}),a("th",{scope:"col",children:"Finished"}),
...Dt.map(m=>a("th",{scope:"col",children:m.label},m.key)),a("th",{scope:"col",children:"Your rating"})]})}),a("tbody",{children:d.map(m=>f("tr",{children:[a("th",{scope:"row",children:a("div",{className:"\
cs-bm-run-col",children:[a(ws,{catalog:r,label:p.get(m.run.folder),marks:s,run:m.run},"name"),a("span",{className:"cs-bm-note",children:Zp[m.kind]},"kind")]})}),a("td",{children:`${ht(m.finished)} of ${ht(
m.runs)}`}),...Dt.map(g=>a("td",{className:IK(d.filter(b=>b.kind===m.kind),g.key)===m?"best":"",children:m.values[g.key]===null?"—":g.show(m.values[g.key])},g.key)),a("td",{children:m.rating===null?
"—":`${m.rating.toFixed(1)} ★`})]},m.key))})]})})]}):[h,u?a("p",{className:"cs-bm-note",role:"alert",children:u},"note"):a(je,{quiet:!0,children:"Reading the batches…"},"wait")]}o(yw,"CompareVie\
w");var ww=o((e,t)=>e.map((n,r)=>a(Yt,{featuredPaths:[],item:n,onOpenAsset:null,root:null},`${t}${r}`)),"said");function vw({items:e,running:t}){let n=Wn(e);return n.flatMap((r,s)=>{let i=oo(r,null),l=t&&
s===n.length-1;return[...ww(i.intro,`i${r.key}`),i.entries.length||l?a(ui,{endedAt:i.end?.at??null,live:l,onOpenAsset:null,parts:i,root:null,startedAt:r.user?.at??i.end?.startedAt??null,status:i.end?.
status??null},`w${r.key}`):null,...ww(i.outro,`o${r.key}`)]})}o(vw,"SimpleChat");var DK=6,OK=600,GK=/("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/,ou=o(e=>e<10?`${e.toFixed(1)} s`:vo(e),"stepSeconds");function FK(e,t){return!t||!Object.keys(t).length?
null:e==="terminal"&&typeof t.command=="string"&&Object.keys(t).length===1?{text:`$ ${t.command}`,json:!1}:{text:JSON.stringify(t,null,2),json:!0}}o(FK,"sentCode");function LK(e){let t=bn(e);return t?
{text:JSON.stringify(t,null,2),json:!0}:{text:e,json:!1}}o(LK,"returnedCode");function zK(e){let t=e.split(GK);return t.map((n,r)=>{if(r%2===0)return n;let s=n.startsWith('"')?t[r+1]?.startsWith(":")?
"k":"s":"n";return a("span",{className:s,children:n},r)})}o(zK,"colored");function Aw({code:{text:e,json:t},bad:n,more:r,held:s}){let[i,l]=B(!1),c=e.split(`
`,DK).join(`
`).slice(0,OK),d=!i&&c.length<e.length,p=d?`${c}…`:e,u=o(async()=>l(!r||await r()),"showAll");return[a("pre",{className:n?"cs-bm-code bad":"cs-bm-code",children:t?zK(p):p},"code"),d||s?a("button",{className:"\
cs-bm-all",onClick:u,type:"button",children:"Show all"},"all"):null]}o(Aw,"Clamped");var kw=o(({label:e,children:t})=>f("div",{className:"cs-bm-io-pair",children:[a("span",{children:e}),t]}),"Pair"),Sw=rr(
({name:e,args:t,result:n,size:r,load:s,held:i,state:l,startedAt:c,took:d})=>{let[p,u]=B(null),h=p??{args:t,returned:n},m=FK(e,h.args),g=ae(()=>typeof h.returned=="string"&&h.returned?LK(h.returned):null,
[h.returned]),b=s&&!p?async()=>{let y=await s();return u(y),!!y}:null;return f("div",{className:"cs-bm-io","data-state":l,children:[f("div",{className:"cs-bm-io-meta",children:[a("code",{children:e}),
l==="running"?f("span",{children:["running ",a(Go,{since:c})]}):typeof d=="number"?a("span",{children:`took ${ou(d)}`}):null,g?a("span",{children:`returned ${lc(r??n.length)} characters`}):null]}),a(kw,
{label:"Sent",children:m?a(Aw,{code:m,held:i&&!p,more:b}):a("pre",{className:"cs-bm-code none",children:"no arguments"})}),g?a(kw,{label:"Returned",children:a(Aw,{bad:l==="failed",code:g,more:b})}):null]})});var jK=[];function UK(e,t,n){let r=n?.cut[e.call],s=n?.seconds[e.call]??(e.startedAt<e.finishedAt?e.duration:null);return a(co,{at:e.startedAt,since:t,children:f("div",{className:"cs-bm-step",children:[
a(so,{assets:jK,named:!0,tool:e}),a(Sw,{args:e.sent,held:!!r?.sent&&(r.members?.includes(e.member)??!0),load:r?()=>n.whole(e):null,name:e.name,result:e.returned,size:r?.returned,startedAt:e.startedAt,
state:e.state,took:s})]})},e.id)}o(UK,"stepView");function WK(e){return a(co,{children:f("div",{className:"cs-bm-call",children:[a("b",{children:`Model call ${e.number}`}),typeof e.took=="number"?a("s\
pan",{children:`thought ${ou(e.took)}`}):null]})},`call${e.number}`)}o(WK,"callView");function $K(e,t,n,r){return e.kind==="tools"?e.tools.map(s=>UK(s,n,r)):e.kind==="call"?WK(e):e.kind==="thought"||e.
kind==="assistant"?a(co,{at:e.at,since:n,children:a(wl,{item:e,onOpenAsset:null,root:null,thought:e.kind==="thought"})},`${e.kind}${t}`):[]}o($K,"itemView");function Ew({items:e,running:t,since:n,stored:r}){
return a("div",{className:`cs-b-wk${t?" live":""}`,"data-open":"true",children:a("div",{className:"cs-b-wk-body",children:e.flatMap((s,i)=>$K(s,i,n,r))})})}o(Ew,"TechnicalChat");var qK=2e3,HK=200,YK=32e3,QK=/^(not_found|permission_denied|profile_mismatch|session not found)$/i;function VK(e){let{message:t,notLoaded:n}=me(e);return n||e?.code===4007||QK.test(t.trim())}o(VK,"ref\
used");function JK(e,t,n){let[r,s]=B([]),[i,l]=B(!1),c=G(e.call),d=G({key:null,session:null,cursor:null,rows:[]});return c.current=e.call,D(()=>{if(!t)return;(d.current.key!==e.key||d.current.session!==
t)&&(d.current={key:e.key,session:t,cursor:null,rows:[]},s([]),l(!1));let p=d.current,u=!1,h=null,m=0,g=o(async()=>{let b=!1;try{for(;!b;){let y=await c.current("session.transcript",{session_id:t,order:"\
oldest",limit:HK,...p.cursor?{cursor:p.cursor}:{}});if(u)return;let x=y?.rows??[];p.rows=y?.reset?[...x]:[...p.rows,...x],p.cursor=y?.next_cursor??p.cursor,s(p.rows),m=0,b=!x.length||!y?.next_cursor}}catch(y){
if(u)return;if(VK(y)){l(!0);return}m+=1}!u&&(n||!b)&&(h=setTimeout(g,Math.min(qK*2**m,YK)))},"pull");return g(),()=>{u=!0,clearTimeout(h)}},[e.key,t,n]),{rows:r,gone:i}}o(JK,"useChatRows");var Kw=[["s\
imple","Simple"],["technical","Technical"]],XK=Kw.map(([e])=>e);function Nw({target:e,session:t,running:n,prompt:r,fallback:s,stored:i}){let{rows:l,gone:c}=JK(e,t,n),d=ae(()=>Ln(l,n,null,!0),[l,n]),p=d.
find(b=>b.kind==="user")?.at,[u,h]=B("simple"),m=G(null),g=G(!0);return ue(()=>{g.current&&m.current&&(m.current.scrollTop=m.current.scrollHeight)},[d,u]),c&&!l.length&&!i?s:f("section",{"aria-label":"\
Chat",className:"cs-bm-chat",children:[f("div",{className:"cs-bm-chat-head",children:[a("b",{children:"Chat"}),n?a("i",{className:"cs-b-spin"}):null,i?.partial&&u==="technical"?a("small",{className:"c\
s-bm-partial",children:"Partial"}):null,a("div",{"aria-label":"Detail",className:"cs-bm-effort",role:"radiogroup",children:Kw.map(([b,y],x)=>a("button",{...Zs(XK,u,x,h,!1),"aria-checked":b===u,onClick:o(
()=>h(b),"onClick"),role:"radio",type:"button",children:y},b))})]}),a("div",{className:"cs-bm-chat-body",onScroll:o(b=>{let y=b.currentTarget;g.current=y.scrollHeight-y.scrollTop-y.clientHeight<48},"o\
nScroll"),ref:m,children:f("section",{className:"cs-b-turn","data-live":n||void 0,children:[r?a("div",{className:"cs-b-user",children:a("span",{children:r})}):null,a("div",{className:"cs-b-her",children:u===
"simple"?a(vw,{items:d,running:n}):a(Ew,{items:i?.items??d,running:n,since:p,stored:i},i?"stored":"rows")})]})})]})}o(Nw,"LiveChat");async function ZK(e,t){let n={messages:[],cut:{},seconds:{}};for(let r=0;Number.isInteger(r);){let s=await e(Oc,{...t,from:r}),i=s?.ok?s.transcript:null;if(!i)return null;n.partial=i.partial,n.messages.
push(...i.messages),Object.assign(n.seconds,i.seconds);for(let[l,c]of Object.entries(i.cut))n.cut[l]={...n.cut[l],...c};r=i.next}return n}o(ZK,"readStored");function Cw({target:e,store:t,batch:n,run:r}){
let s=G(e.call);s.current=e.call;let i=ae(()=>({store:t,batch:n,run:r.folder}),[t,n,r.folder]),c=Ae({enabled:!!(r.result&&r.watch),queryKey:[W,"benchmarkTranscript",e.key,t,n,r.folder],queryFn:o(()=>ZK(
s.current,i),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1}).data??null,d=ae(()=>c?Ln(c.messages,!1,null,!0,!0):null,[c]),p=Se(async u=>{let h=await s.current(Oc,{...i,call:u.call}).catch(()=>null),
m=h?.ok?h.call:null;return m&&{args:en(u.call.replace(/^-?\d+:/,""),m.name,m.sent).find(g=>g.id===u.gatewayId)?.args??u.sent,returned:m.returned??u.returned}},[i]);return c&&{items:d,partial:c.partial,
cut:c.cut,seconds:c.seconds,whole:p}}o(Cw,"useStoredChat");function eN(e){if(typeof e!="number"||!Number.isFinite(e))return"";let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=`${String(Math.floor(t%3600/60)).padStart(n?2:1,"0")}:${String(t%60).padStart(
2,"0")}`;return n?`${n}:${r}`:r}o(eN,"clockAt");var tN=o(e=>lt({name:e})[1],"words");function Bw({target:e,store:t,batch:n,run:r}){let s=Ae({enabled:!!r.result,queryKey:[W,"benchmarkTimeline",e.key,t,
n,r.folder],queryFn:o(()=>e.call(nm,{store:t,batch:n,run:r.folder}),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1});return s.data?.ok?s.data:null}o(Bw,"useTimeline");function Rw({data:e}){return e?.
steps.length?f("section",{className:"cs-bm-steps",children:[a("h3",{className:"cs-bm-label",children:"What happened"}),a("ol",{children:e.steps.map((t,n)=>f("li",{className:t.errors?"bad":"",children:[
a("time",{children:eN(t.at)}),a("span",{children:tN(t.tool)}),t.calls>1?a("small",{children:`×${ht(t.calls)}`}):null,t.errors?a("small",{className:"bad",children:t.errors===1?"1 mistake":`${ht(t.errors)}\
 mistakes`}):null]},n))}),e.more?a("p",{className:"cs-bm-note",children:`${ht(e.more)} more`}):null]}):null}o(Rw,"Timeline");var nN=[["Input","input"],["Output","output"],["Reasoning","reasoning"],["Cache read","cache_read"],["Cache write","cache_write"]],Mw=o(e=>Object.entries(e??{}).sort((t,n)=>n[1]-t[1]||t[0].localeCompare(
n[0])).map(([t,n])=>[t.replace(/^chromatic_/,""),ht(n)]),"byUse"),Ao=o(({label:e,value:t,bad:n=!1})=>f("div",{className:n?"bad":"",children:[a("b",{children:t}),a("small",{children:e})]}),"Fact");function su({
label:e,rows:t}){return f("table",{className:"cs-bm-list",children:[a("caption",{children:e}),a("tbody",{children:t.map(([n,r])=>f("tr",{children:[a("th",{scope:"row",title:n,children:n}),a("td",{children:r})]},
n))})]})}o(su,"List");function rN({numbers:e,seconds:t}){return f("div",{className:"cs-bm-stats",children:[a(Ao,{label:"Time",value:vo(t)}),a(Ao,{label:e.cost?.status==="estimated"?"Cost, estimated":"\
Cost",value:Ri(e.cost?.usd)}),a(Ao,{label:"Model calls",value:ht(e.calls)}),a(Ao,{label:"Tool calls",value:ht(e.tool_calls)}),a(Ao,{bad:e.tool_errors>0,label:"Mistakes",value:ht(e.tool_errors)}),a(Ao,
{label:"Builds",value:ht(e.builds)}),e.kind?a(Ao,{label:"Made with",value:bd[e.kind]}):null]})}o(rN,"Facts");function Tw({target:e,store:t,batch:n,run:r,label:s,catalog:i,marks:l,onBack:c,onPlay:d,refresh:p,
reread:u}){let h=De(),m=Ot({call:e.call,store:t,reread:u}),g=Bw({target:e,store:t,batch:n.id,run:r}),b=Cw({target:e,store:t,batch:n.id,run:r}),y=r.result,x=r.state==="running",K=y??r.live,w=Vt(x),k=o(
async()=>{await m.ask($u,{batch:n.id,run:r.folder})&&(h.invalidateQueries({queryKey:[W,"games"]}),p())},"keep"),A=y?y.seconds:typeof r.started=="number"?Math.max(0,w/1e3-r.started):null,v=Mw(K?.tools),
N=Mw(g?.errors),T=a(Rw,{data:g}),C=[r.game?.playable?a(Mi,{onClick:o(()=>d(r.folder),"onClick")},"play"):null,r.game?.playable?a(z,{disabled:m.busy||r.kept,onClick:k,size:"sm",variant:"outline",children:r.
kept?"In your games":"Keep"},"keep"):null,r.chat?a(z,{onClick:o(()=>xn(r.chat),"onClick"),size:"sm",variant:"ghost",children:"Open the chat"},"chat"):null].filter(Boolean);return f("div",{className:"c\
s-bm-one",children:[a("div",{className:"cs-bm-top",children:a(z,{onClick:c,size:"sm",variant:"ghost",children:`‹ ${Bt(n)} · ${Nn(n)}`})}),f("div",{className:"cs-bm-hero",children:[a(ys,{batch:n.id,
label:s,run:r,store:t,target:e}),f("div",{className:"cs-bm-who",children:[a(ws,{catalog:i,label:s,marks:l,run:r}),f("div",{className:"cs-bm-standing",children:[x?a("i",{className:"cs-b-spin"}):null,a(
uc,{run:r}),y?a(hc,{batch:n.id,label:s,refresh:p,reread:u,run:r,store:t,target:e}):null]}),C.length?a("div",{className:"cs-bm-bar",children:C}):null,m.problem?a("p",{className:"cs-bm-note",role:"alert",
children:m.problem}):null]}),K?a(rN,{numbers:K,seconds:A}):null]}),y?.error?a("p",{className:"cs-bm-note",role:"alert",children:y.error}):null,f("div",{className:"cs-bm-under",children:[r.watch?a(Nw,{
fallback:T,prompt:n.prompt?.text??null,running:x,session:r.watch,stored:b,target:e}):T,f("aside",{className:"cs-bm-side",children:[K?a(su,{label:"Tokens",rows:nN.map(([E,S])=>[E,lc(K.tokens?.[S])])}):
null,v.length?a(su,{label:"Tools",rows:v}):null,N.length?a(su,{label:"Mistakes",rows:N}):null]})]})]})}o(Tw,"RunView");var oN=600,sN=new Set(["STORE_CHANGED","FLAG_OFF"]),Ti={prompt:{fields:["prompt","text"],kept:o((e,t)=>e.text===t.text,"kept")},models:{fields:["models"],kept:o((e,t)=>JSON.stringify(e.models)===JSON.
stringify(t.models),"kept")},effort:{fields:["effort"],kept:o((e,t)=>e.effort===t.effort,"kept")}},Pw=o(e=>Object.keys(Ti).find(t=>Ti[t].fields.includes(e)),"groupOf"),iN={prompt:null,text:"",models:[],
effort:"high"},iu=new Map;function aN(e,t){let n=new Set,r=new Set,s={...iN,...t},i=null,l={...s,problem:i,taken:0,alone:0},c=null,d=o(()=>{},"reread"),p=!1,u=!1,h=!1,m=0,g=0,b=0,y=0,x=null,K=o(()=>{l=
{...s,problem:i,taken:g,alone:b},n.forEach(v=>v())},"show"),w=o(v=>{let N=JSON.stringify(s.models);for(let[T,{fields:C}]of Object.entries(Ti))r.has(T)||(s={...s,...Object.fromEntries(C.filter(E=>E in v).
map(E=>[E,v[E]]))});g+=JSON.stringify(s.models)===N?0:1},"refresh");async function k(){if(u){h=!0;return}if(p||!c||!r.size)return;let v=[...r],N=Object.fromEntries(v.flatMap(E=>Ti[E].fields.map(S=>[S,
s[S]]))),T=[];r.clear(),u=!0,h=!1;try{let E=await c(tm,{store:e,...N});if(E?.ok){i=null,T=v.filter(_=>!Ti[_].kept(E.setup,N));let S=g;w(Object.fromEntries(Object.entries(E.setup).filter(([_])=>!v.includes(
Pw(_))))),b=g===S?b:Date.now()}else T=v,sN.has(E?.code)?(p=!0,d()):i=E?.error||"The benchmark could not be saved.";K()}catch{T=v}finally{u=!1,y=Date.now()}let C=r.size>0||h;T.forEach(E=>r.add(E)),C&&k()}
o(k,"send");let A=o(()=>{clearTimeout(x),x=setTimeout(()=>{k()},oN)},"later");return{get:o(()=>l,"get"),listen:o(v=>(n.add(v),()=>n.delete(v)),"listen"),change:o(v=>{m+="prompt"in v?1:0,Object.keys(v).
forEach(N=>r.add(Pw(N))),s={...s,...v},K(),A()},"change"),choices:o(()=>m,"choices"),flush:o(()=>{clearTimeout(x),k()},"flush"),reach:o((v,N)=>{c=v,d=N},"reach"),answered:o((v,N)=>{p=!1,!u&&N>y&&(w(v),
K()),r.size&&A()},"answered")}}o(aN,"makeDraft");function _w(e,t){let n=JSON.stringify([e,t.store]);return iu.has(n)||iu.set(n,aN(t.store,t.setup)),iu.get(n)}o(_w,"draftFor");function Pi({on:e,disabled:t,onClick:n,children:r}){return f("button",{"aria-checked":e,disabled:t,onClick:n,role:"menuitemradio",type:"button",children:[a("span",{className:"cs-bm-tick",children:e?a(
L,{name:"check",size:13}):null},"tick"),r]})}o(Pi,"MenuChoice");var au="[role^=menuitem]";function bc(){let[e,t]=B(!1),n=G(null),r=G(0),s=o(()=>{t(!1),n.current?.querySelector("button")?.focus()},"close");return D(()=>{if(!e)return;let l=n.current,c=o(u=>{l.contains(
u.target)||t(!1)},"away"),d=o(u=>{u.relatedTarget&&!l.contains(u.relatedTarget)&&t(!1)},"left"),p=o(u=>{u.key==="Escape"&&(u.stopPropagation(),s())},"escape");return(l.querySelector("[aria-checked=tru\
e]")??l.querySelector(au))?.focus(),window.addEventListener("pointerdown",c,!0),window.addEventListener("keydown",p,!0),l.addEventListener("focusout",d),()=>{r.current+=1,window.removeEventListener("p\
ointerdown",c,!0),window.removeEventListener("keydown",p,!0),l.removeEventListener("focusout",d)}},[e]),{open:e,root:n,toggle:o(()=>t(!e),"toggle"),close:s,opening:o(()=>{let l=r.current;return()=>r.current===
l},"opening")}}o(bc,"usePop");var xc=o(e=>e.target.matches(au)?Xa(e,e.currentTarget,au):null,"menuKeys");function Iw({effort:e,onChange:t}){let n=bc(),r=jn.find(([i])=>i===e)?.[1]??e,s=o(i=>{n.close(),t(i)},"choose");return f("span",{className:"cs-bm-pop",ref:n.root,children:[f("button",{"aria-expanded":n.
open,"aria-haspopup":"menu","aria-label":`Effort: ${r}`,className:"cs-bm-pill",onClick:n.toggle,type:"button",children:[a("span",{children:e==="none"?"Effort off":`${r} effort`}),a(L,{name:"chevron-do\
wn",size:12})]}),n.open?a("div",{className:"cs-bm-menu up",onKeyDown:xc,role:"menu",children:jn.map(([i,l])=>a(Pi,{on:i===e,onClick:o(()=>s(i),"onClick"),children:l},i))}):null]})}o(Iw,"EffortMenu");function Dw({ctx:e,catalog:t,models:n,full:r,settingsHere:s,onToggle:i}){let[l,c]=Qa(e),d=G(null),{providers:p}=t,u=ae(()=>hr(p),[p]),h=ae(()=>new Set(n.map(g=>br(g.provider,g.model))),[n]),m=Va(p,l);
return a("div",{"aria-label":"Add models",className:"cs-bm-panel",role:"group",children:a(Ja,{browse:m,failed:t.failed,full:r,known:t.known,many:!0,marks:u,onChoose:o(g=>i({provider:g.provider,model:g.
model}),"onChoose"),onConnect:s?Xs(()=>{}):null,onStar:c,picked:o(g=>h.has(br(g.provider,g.model)),"picked"),providers:p,search:d,stars:l,starredEmpty:"No starred models."})})}o(Dw,"ModelPanel");var lN=80;function yc({what:e,items:t,chosen:n,savable:r,changed:s,busy:i,problem:l,off:c=!1,onChoose:d,onSave:p,onDelete:u,onClosed:h}){let m=bc(),[g,b]=B(null),y=`${e[0].toUpperCase()}${e.slice(1)}`,
x=`Unsaved ${e}`,K=i||c;D(()=>{m.open||(b(null),h())},[m.open]);let w=o(async T=>{let C=m.opening(),E=await T;C()?E&&m.close():h()},"answered"),k=o((T,C)=>{w(p(T,C))},"save"),A=o(T=>{m.close(),d(T)},"\
choose"),v=o((T,C,E)=>f("button",{disabled:C,onClick:E,role:"menuitem",type:"button",children:[a("span",{className:"cs-bm-tick"},"tick"),T]},T),"action"),N=g===null?[n?v("Save changes",K||!r||!s,()=>k(
n.name,n.id)):null,v("Save as new",K||!r,()=>b("")),n?v("Delete",K,()=>{w(u())}):null]:f("div",{className:"cs-bm-naming",children:[a("input",{"aria-label":`${y} name`,autoFocus:!0,maxLength:lN,onChange:o(
T=>b(T.target.value),"onChange"),onKeyDown:o(T=>{T.key==="Enter"&&g.trim()&&!K&&k(g,null)},"onKeyDown"),placeholder:`${y} name`,value:g}),a(z,{disabled:K||!g.trim(),onClick:o(()=>k(g,null),"onClick"),
size:"sm",children:"Save"})]},"naming");return f("span",{className:"cs-bm-pop",ref:m.root,children:[f("button",{"aria-expanded":m.open,"aria-haspopup":"menu","aria-label":`Saved ${e}: ${n?.name??x}`,className:"\
cs-bm-name",disabled:c,onClick:m.toggle,type:"button",children:[a("span",{children:n?.name??x}),a(L,{name:"chevron-down",size:12})]}),m.open?f("div",{className:"cs-bm-menu",onKeyDown:xc,role:"menu",children:[
f("div",{className:"cs-bm-choices",children:[...t.map(T=>a(Pi,{disabled:K,on:T.id===n?.id,onClick:o(()=>A(T.id),"onClick"),children:T.name},T.id)),a(Pi,{disabled:K,on:!n,onClick:o(()=>A(null),"onClick"),
children:x},"none")]},"choices"),a("hr",{},"rule"),N,l?a("p",{className:"cs-bm-note",role:"alert",children:l},"problem"):null]}):null]})}o(yc,"SavedMenu");var Ow=24,cN=6,Fw=o(()=>a("span",{"aria-label":"Not available",className:"cs-bm-chip-mark",role:"img",title:"Not available",children:a(L,{name:"warning",size:12})}),"NotAvailable"),Gw=o((e,t)=>e.length===
t.length&&e.every((n,r)=>n.provider===t[r].provider&&n.model===t[r].model),"sameModels");function dN({pair:e,mark:t,provider:n,missing:r,onRemove:s}){let{name:i}=ot(e.model);return f("span",{className:`\
cs-bm-chip${r?" missing":""}`,title:`${e.model} · ${n?.name??e.provider}`,children:[r?a(Fw,{}):a(Ht,{className:"cs-bm-chip-mark",letters:t,slug:e.provider}),a("span",{className:"cs-bm-chip-name",children:i}),
a("button",{"aria-label":`Remove ${i}`,onClick:s,title:"Remove",type:"button",children:a(L,{name:"close",size:11})})]})}o(dN,"ModelChip");function Lw({ctx:e,target:t,state:n,kept:r,draft:s,catalog:i,call:l,
reread:c,show:d}){let p=n.lineups??[],{models:u}=s,h=Ot({call:l,store:n.store,reread:c}),[m,g]=B(!1),b=G(null),[y,x]=B(null),K=n.lineups!==null&&n.asked>=s.alone,w=K?p.find(S=>y?S.id===y.id:Gw(S.models,
u))??null:null;D(()=>{x(null),n.asked<s.alone&&c()},[s.taken]);let k=ae(()=>hr(i.providers),[i.providers]),A=o(S=>{let _=u.filter(R=>R.provider!==S.provider||R.model!==S.model);(_.length<u.length||u.length<
Ow)&&(x({id:w?.id??null}),r.change({models:_.length<u.length?_:[...u,S]}))},"toggle"),v=o(async(S,_)=>{let R=await h.ask(Hu,{id:_,name:S,models:u});return R&&(d({lineups:R.lineups}),x({id:R.lineup})),
!!R},"save"),N=o(async()=>{let S=await h.ask(qu,{id:w.id});return S&&(d({lineups:S.lineups}),x({id:null})),!!S},"remove"),T=o(S=>{let _=p.find(R=>R.id===S);x({id:_?.id??null}),_&&r.change({models:_.models})},
"choose"),C=o(S=>k.get(S.provider)??S.provider.slice(0,1).toUpperCase(),"mark"),E=o(S=>`${S.provider}:${S.model}`,"id");return[f("button",{"aria-haspopup":"dialog",className:"cs-bm-pill",onClick:o(()=>g(
!0),"onClick"),ref:b,type:"button",children:[u.length?a("span",{"aria-hidden":!0,className:"cs-bm-marks",children:u.slice(0,cN).map(S=>a("i",{children:a(Ht,{className:"cs-bm-chip-mark",letters:C(S),slug:S.
provider})},E(S)))},"marks"):null,u.every(i.available)?null:a(Fw,{},"missing"),a("span",{children:u.length?`${u.length} ${u.length===1?"model":"models"}`:"Add models"},"count"),a(L,{name:"chevron-down",
size:12},"more")]},"pill"),a(Mt,{open:m,onOpenChange:g,children:m?f(Tt,{className:"cs-bm-sheet",onCloseAutoFocus:o(S=>{S.preventDefault(),b.current?.focus()},"onCloseAutoFocus"),showCloseButton:!1,children:[
a(gt,{children:a(bt,{children:"Models"})}),f("div",{className:"cs-bm-foot",children:[a(yc,{busy:h.busy,changed:w?!Gw(w.models,u):!0,chosen:w,items:p,off:!K,onChoose:T,onClosed:h.forget,onDelete:N,onSave:v,
problem:h.problem,savable:u.length>0,what:"lineup"}),a("span",{className:"cs-bm-grow"}),a(z,{onClick:o(()=>g(!1),"onClick"),size:"sm",variant:"outline",children:"Done"})]}),a("div",{"aria-label":"Line\
up",className:"cs-bm-chips",role:"group",children:u.map(S=>a(dN,{mark:C(S),missing:!i.available(S),onRemove:o(()=>A(S),"onRemove"),pair:S,provider:i.providers.find(_=>_.slug===S.provider)},E(S)))}),a(
Dw,{catalog:i,ctx:e,full:u.length>=Ow,models:u,onToggle:A,settingsHere:t.here})]}):null},"sheet")]}o(Lw,"ModelsBox");var pN=8e3;function zw({state:e,kept:t,draft:n,call:r,reread:s,show:i}){let{prompts:l}=e,c=Ot({call:r,store:e.store,reread:s}),d=l.find(m=>m.id===n.prompt)??null,p=o(async(m,g)=>{let b=t.choices(),y=await c.
ask(Vu,{id:g,name:m,text:n.text});return y&&(i({prompts:y.prompts}),t.choices()===b&&t.change({prompt:y.prompt})),!!y},"save"),u=o(async()=>{let{id:m}=d,g=await c.ask(Qu,{id:m});return g&&(i({prompts:g.
prompts}),t.get().prompt===m&&t.change({prompt:null})),!!g},"remove"),h=o(m=>{let g=l.find(b=>b.id===m);t.change(g?{prompt:g.id,text:g.text}:{prompt:null})},"choose");return f("div",{className:"cs-bm-\
prompt",children:[a(yc,{busy:c.busy,changed:d?.text!==n.text,chosen:d,items:l,onChoose:h,onClosed:c.forget,onDelete:u,onSave:p,problem:c.problem,savable:!!n.text.trim(),what:"prompt"}),a("textarea",{"\
aria-label":"Prompt",maxLength:pN,onChange:o(m=>t.change({text:m.target.value}),"onChange"),placeholder:"Describe the game to make",value:n.text})]})}o(zw,"PromptBox");function jw({state:e,draft:t,change:n,runs:r}){let s=e.prompts.find(l=>l.id===t.prompt&&l.text===t.text),i=o(async()=>{let l={text:t.text,models:t.models,effort:t.effort},c=await n.ask(Vi,{request:r.requestFor(
JSON.stringify(l)),prompt:{name:s?.name??null,text:t.text},models:t.models,effort:t.effort});c?r.started(c.batch):r.refresh()},"run");return f(z,{disabled:n.busy||r.running||!r.ready||!t.text.trim()||
!t.models.length,onClick:i,children:[a(L,{name:"play",size:13}),"Run"]})}o(jw,"RunBox");function Uw({ctx:e,target:t,state:n,reread:r,show:s,runs:i}){let l=_w(t.key,n),c=ee(l),d=gc(t),p=Ot({call:t.call,reread:r,store:n.store});return D(()=>l.reach(t.call,r)),D(()=>l.answered(n.setup,n.asked),
[l,n.setup,n.asked]),D(()=>()=>l.flush(),[l]),[f("div",{className:"cs-bm-box",children:[a(zw,{call:t.call,draft:c,kept:l,reread:r,show:s,state:n},"prompt"),f("div",{className:"cs-bm-foot",children:[a(
Lw,{call:t.call,catalog:d,ctx:e,draft:c,kept:l,reread:r,show:s,state:n,target:t},"models"),a(Iw,{effort:c.effort,onChange:o(u=>l.change({effort:u}),"onChange")},"effort"),a("span",{className:"cs-bm-gr\
ow"},"grow"),a(jw,{change:p,draft:c,runs:i,state:n},"run")]},"foot")]},"box"),c.problem?a("p",{className:"cs-bm-note",role:"alert",children:c.problem},"unsaved"):null,p.problem?a("p",{className:"cs-bm\
-note",role:"alert",children:p.problem},"refused"):null]}o(Uw,"Setup");function Ww(){let e=Oe(),t=pt(),n=t?.route??null,r=n?.connectionId??e.connectionId;return{here:!!t&&!n,connection:r,key:JSON.stringify([r,!!t]),call:o(async(s,i={})=>{if(!t)throw new dn;if(Oe()!==e)throw new Error(
"The connection changed.");return n?I.requestProfile(n,s,i):I.request(s,i)},"call")}}o(Ww,"benchmarkTarget");var $w=2e3,wc="plugin.hermretro.benchmark";function qw({target:e,store:t,open:n}){let r=Ae({queryKey:[W,"benchmarkRuns",e.key,t],queryFn:o(()=>e.call(em,{store:t}),"queryFn"),refetchInterval:o(p=>p.state.
data?.batches?.some(u=>u.state==="running")?$w:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),s=Ae({enabled:!!n,queryKey:[W,"benchmarkRun",e.key,t,n],queryFn:o(()=>e.call(Xu,{store:t,batch:n}),
"queryFn"),refetchInterval:o(p=>p.state.data?.batch?.state==="running"?$w:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),i=r.refetch,l=s.refetch,c=o(()=>{i(),n&&l()},"refresh");D(()=>typeof I.
onEvent=="function"?I.onEvent(wc,c):void 0,[i,l,n]);let d=s.data?.batch?.state;return D(()=>{d&&d!=="running"&&i()},[d,i]),{history:r,batch:s,refresh:c}}o(qw,"useWatch");var uN=o(()=>Ur().replaceAll("-","").slice(0,16),"requestId");function mN({shell:e,target:t,state:n,reread:r,show:s,head:i}){let[l,c]=B(void 0),[d,p]=B(null),[u,h]=B(null),[m,g]=B(!1),[b,y]=B({}),x=G(
null),[K]=B(()=>Date.now()),w=gc(t),k=ae(()=>hr(w.providers),[w.providers]),{history:A,batch:v,refresh:N}=qw({target:t,store:n.store,open:l?.batch??null}),T=A.data?.ok?A.data.batches:null,C=T?.find(J=>J.
state==="running")??null,E=!!T&&A.dataUpdatedAt>=K;D(()=>{l===void 0&&E&&c(C?{batch:C.id}:null)},[l,E,C]);let S=l&&v.data?.ok&&v.data.batch.id===l.batch?v.data.batch:null,_=S&&l.run?S.runs.find(J=>J.folder===
l.run):null,R={catalog:w,marks:k,store:n.store,target:t},P=o(J=>(x.current?.asked!==J&&(x.current={asked:J,request:uN()}),x.current.request),"requestFor"),M=o(J=>{x.current=null,N(),c({batch:J.id})},"\
started"),O=o(J=>{c(null),h(J)},"compare"),F=o(J=>{c(V=>V&&J.includes(V.batch)?null:V),p(V=>V&&J.includes(V.batch)?null:V),h(V=>V?.some(oe=>J.includes(oe))?null:V)},"close"),U=o(J=>{N(),F(J)},"left");
D(()=>typeof I.onEvent=="function"?I.onEvent(wc,J=>J?.payload?.deleted&&F(J.payload.batches??[J.payload.batch])):void 0,[]),D(()=>{T&&!T.length&&g(!1)},[T]);let j=ae(()=>pc(S?.runs??[],w),[S,w]),H=m?"\
All batches":"Benchmark",q=d&&S?.id===d.batch?S.runs.find(J=>J.folder===d.run):null,re=o(J=>{aw(()=>p(null)),p({batch:S.id,run:J})},"onPlay");if(q)return a(lw,{...R,back:_?j.get(_.folder):Bt(S),batch:S,
ctx:e.ctx,onBack:o(()=>p(null),"onBack"),run:q},`play ${q.folder}`);if(_)return a(Tw,{...R,batch:S,label:j.get(_.folder),onBack:o(()=>c({batch:S.id}),"onBack"),onPlay:re,refresh:N,reread:r,run:_},"run");
if(S)return a(hw,{...R,again:{off:!!C,requestFor:P,started:M},arranged:b.batch===S.id?b:{},back:H,batch:S,ctx:e.ctx,labels:j,onArrange:o(J=>y(V=>({...V.batch===S.id?V:{},...J,batch:S.id})),"onArrange"),
onBack:o(()=>c(null),"onBack"),onDeleted:U,onPlay:re,onRun:o(J=>c({batch:S.id,run:J}),"onRun"),refresh:N,reread:r},"batch");if(u&&!l)return a(yw,{...R,ids:u,onBack:o(()=>h(null),"onBack")},"compare");
if(l){let J=v.data?.error||v.error?.message;return J?[a("div",{className:"cs-bm-top",children:a(z,{onClick:o(()=>c(null),"onClick"),size:"sm",variant:"ghost",children:`‹ ${H}`})},"top"),a("p",{className:"\
cs-bm-note",role:"alert",children:J},"note")]:[i,a(je,{quiet:!0,children:"Reading the batch…"},"wait")]}return m&&T?.length?a(ow,{batches:T,onBack:o(()=>g(!1),"onBack"),onCompare:O,onDeleted:U,onOpen:o(
J=>c({batch:J}),"onOpen"),reread:r,store:n.store,target:t},"all"):f("div",{className:"cs-bm-setup",children:[a(Io,{id:"platformer"},"level"),i,a(Uw,{ctx:e.ctx,target:t,state:n,reread:r,show:s,runs:{ready:E,
running:!!C,requestFor:P,started:M,refresh:N}},"setup"),T?.length?a(iw,{batches:T,onAll:o(()=>g(!0),"onAll"),onOpen:o(J=>c({batch:J}),"onOpen"),store:n.store,target:t},"shelf"):null]})}o(mN,"Views");var lu=o(
e=>a("div",{className:"cs-bm",children:e}),"page");function Hw({shell:e}){let t=De(),n=Ww(),r=[W,"benchmark",n.key],s=Ae({queryKey:r,queryFn:o(async()=>{let c=Date.now();return{...await n.call(Lu),asked:c}},
"queryFn"),refetchOnWindowFocus:!1,retry:1}),i=a("h2",{className:"cs-word cs-title cs-bm-title",children:"Benchmark"},"head"),l=s.refetch;if(D(()=>typeof I.onEvent=="function"?I.onEvent(wc,c=>c?.payload?.
reset&&void l()):void 0,[l]),s.data?.ok){let c=s.data.store;return lu(a(mN,{head:i,shell:e,target:n,state:s.data,reread:o(()=>{s.refetch()},"reread"),show:o(d=>t.setQueryData(r,p=>p?.ok&&p.store===c?{
...p,...d}:p),"show")},`${n.key} ${s.data.store}`))}return s.data||s.isError?lu([i,a("p",{className:"cs-bm-note",role:"alert",children:s.data?.error||s.error?.message||"The benchmark could not be read\
."},"note")]):lu([i,a(je,{quiet:!0,children:"Reading your prompts…"},"wait")])}o(Hw,"Benchmark");var Yw=`.cs-bm{--cs-bm-foot: 36px;--cs-bm-page: var(--cs-at-bg, var(--ui-bg-editor));--cs-bm-soft: color-mix(in srgb, var(--ui-text-primary) 6%, transparent);display:flex;flex:1;flex-direction:column;\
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
font:12px ${X}}.cs-bm-steps small.bad{color:var(--ui-red)}`;var Qw=`.cs-bm-lead{display:flex;flex-direction:column;gap:12px}.cs-bm-lead .cs-bm-top{gap:10px}.cs-bm-named{align-items:center;display:flex;flex:1 1 0;gap:10px;min-width:min(100%,320px)}.cs-bm-named>\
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
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-bm-rank{color:var(--ui-text-quaternary);font:700 18px/1 ${Ye};text-align:center}.cs-bm-who{align-items:center;column-gap:12px;display:grid;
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

align-items:stretch;flex-direction:column;gap:12px}.cs-bm-asked dl{flex-wrap:wrap;gap:12px 28px}}`;var Vw=`.cs-bm-one{display:flex;flex-direction:column;gap:16px;height:max(360px,calc(100svh - 152px))}.cs-bm-hero{align-items:center;display:grid;flex:none;gap:22px;grid-template-columns:78px minmax(1\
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
.cs-bm-side>*{flex:1 1 200px;width:auto}}`;var fN="96px",hN="-webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: color-mix(in srgb, var(--cs-bm-page) 62%, transparent);",gN="background: linea\
r-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-elevated);",Jw=`.cs-bm-setup{align-items:center;display:flex;flex:1;flex-direction:column;gap:28px}.cs-bm-setup>*{max-width:780p\
x;width:100%}.cs-bm-title{margin-top:18px;text-align:center;text-shadow:0 2px 0 color-mix(in
srgb,var(--cs-bm-page) 70%,black),0 0 18px var(--cs-bm-page),0 0 6px var(--cs-bm-page)}.cs-bm-box{${hN}border-radius:20px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direct\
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
height:26px;justify-content:center;width:26px}.cs-bm-marks i+i{margin-left:-7px}.cs-bm-marks .cs-bm-chip-mark{height:15px;min-width:15px}.cs-bm-menu{${gN}border:1px solid var(--ui-stroke-secondary);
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
.cs-bm-shelf{--cs-bm-cap: 40px;align-items:flex-end;display:flex;gap:40px;margin-bottom:calc(var(--cs-at-ground, ${fN}) - var(--cs-bm-cap) - var(--cs-bm-foot));margin-top:auto;max-width:100%;padding-t\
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
.cs-bm-listed .cs-bm-strip{display:flex;flex-wrap:wrap;gap:5px;justify-content:flex-end}.cs-bm-listed .cs-cart{width:30px}.cs-bm-listed .cs-bm-state{font-weight:600;text-align:right}`;var Xw={id:"benchmark",label:"Benchmark",Page:Hw,pad:"flush",css:[Yw,Jw,Qw,Vw],flag:"benchmark"};var cu=[py,qy,V0,Xw];var Zw=Object.freeze({benchmark:{hides:"the Benchmark page",setting:!0},custom_games:{hides:"nothing: when on, a new game is written in C",setting:!0}}),ev=o(e=>new Set(Array.isArray(e?.flags)?e.flags:
[]),"flagsOn");var bN=new Set(["id","label","Page","tabs","Badge","pad","BelowPlayer","OverPlayer","css","events","listens","slots","contributes","register","flag"]),xN=new Set(["id","label","Page","css","events","l\
istens","slots","contributes","flag"]),tv=/^[a-z][a-z0-9-]*$/,yN=/^[a-z][a-z0-9-]*\.[a-zA-Z][a-zA-Z0-9]*$/,vs=o(e=>typeof e=="function","isFunction");function wN(e,t=Zw){let n=[],r=new Set,s={events:new Set,
slots:new Set},i=[];e.forEach((l,c)=>{let d=`page/pages/${l?.id??`<#${c}>`}/index.js`;if(!l||typeof l!="object"){n.push(`page/pages/index.js lists something that is not a page descriptor at position ${c+
1}`);return}(!tv.test(l.id??"")||r.has(l.id))&&n.push(`${d}: id must be a unique lowercase name, got ${JSON.stringify(l.id)}`);let p=Array.isArray(l.tabs)?l.tabs:[],u=l.flag!=null||!vs(l.Page)&&p.length>
0&&p.every(m=>m?.flag!=null);c===0&&u&&n.push(`${d}: the first page cannot be hidden (no flag, and its own Page or a tab without a flag): a hidden page falls back to it`),r.add(l.id),i.push(...nv(l,d,
bN,n,t,u).map(m=>({...m,owner:l.id}))),!vs(l.Page)&&!p.length&&n.push(`${d}: give the page a Page component, or tabs`);let h=new Set;for(let m of p){let g=`${d} (tab ${m?.id})`;(!tv.test(m?.id??"")||h.
has(m.id))&&n.push(`${g}: tab id must be a unique lowercase name within the page`),vs(m?.Page)||n.push(`${g}: a tab needs a Page component`),h.add(m?.id),i.push(...nv(m??{},g,xN,n,t,u||m?.flag!=null).
map(b=>({...b,owner:l.id})))}});for(let{kind:l,name:c,where:d,owner:p}of i.filter(u=>u.kind==="events"||u.kind==="slots"))!yN.test(c)||!c.startsWith(`${p}.`)?n.push(`${d}: ${l} "${c}" must be named "${p}\
.<name>" (the owning page's id, a dot, a camelCase name)`):s[l].has(c)&&n.push(`${d}: ${l} "${c}" is declared twice; one page owns each name`),s[l].add(c);for(let{kind:l,name:c,where:d,value:p}of i)l===
"listens"&&!s.events.has(c)?n.push(`${d}: listens to "${c}", which no page declares in events`):l==="listens"&&!vs(p)?n.push(`${d}: listens["${c}"] must be a function (payload, ctx) => ...`):l==="cont\
ributes"&&!s.slots.has(c)?n.push(`${d}: contributes to "${c}", which no page declares in slots`):l==="contributes"&&!(Array.isArray(p)&&p.length&&p.every(vs))&&n.push(`${d}: contributes["${c}"] must b\
e a list of components`);return n}o(wN,"pageProblems");function nv(e,t,n,r,s,i){for(let c of Object.keys(e))n.has(c)||r.push(`${t}: unknown field "${c}" (known: ${[...n].join(", ")})`);(typeof e.label!=
"string"||!e.label)&&r.push(`${t}: label must be the text its nav segment or tab shows`);for(let c of["Badge","BelowPlayer","OverPlayer","register"])e[c]!=null&&!vs(e[c])&&r.push(`${t}: ${c} must be a\
 function`);if(e.flag!=null&&(typeof e.flag!="string"||!Object.hasOwn(s,e.flag))&&r.push(`${t}: flag ${JSON.stringify(e.flag)} is not in app/flags.js (known: ${Object.keys(s).join(", ")||"none"})`),i)
for(let c of["listens","contributes","register"].filter(d=>e[d]!=null))r.push(`${t}: a page or tab flags can hide cannot have ${c}: it would run for users who cannot see it. FIX: add it when the flag \
ships`);e.css!=null&&!(Array.isArray(e.css)&&e.css.every(c=>typeof c=="string"))&&r.push(`${t}: css must be a list of stylesheet strings`);let l=[];for(let c of["events","slots","listens","contributes"])
for(let[d,p]of Object.entries(e[c]??{}))(c==="events"||c==="slots")&&(typeof p!="string"||!p)&&r.push(`${t}: ${c}["${d}"] needs a one-line description (what it is, the payload or props)`),l.push({kind:c,
name:d,value:p,where:t});return l}o(nv,"describe");function vN(e,{events:t,slots:n}){let r=wN(e);if(r.length)throw new Error(`the page registry has problems:
  ${r.join(`
  `)}
FIX: see .agents/skills/hermretro-dev-page/references/adding.md#adding-to-the-page`);let s=e.flatMap(i=>[{owner:i.id,item:i},...(i.tabs??[]).map(l=>({owner:i.id,item:l}))]);for(let{owner:i,item:l}of s)
Object.entries(l.events??{}).forEach(([c,d])=>t.declare(c,i,d)),Object.entries(l.slots??{}).forEach(([c,d])=>n.declare(c,i,d));for(let{owner:i,item:l}of s)Object.entries(l.contributes??{}).forEach(([c,
d])=>d.forEach(p=>n.fill(c,p,i)));return{pages:e,listeners:s.flatMap(({owner:i,item:l})=>Object.entries(l.listens??{}).map(([c,d])=>({name:c,fn:d,owner:i}))),registers:e.filter(i=>i.register).map(i=>i.
register)}}o(vN,"wirePages");var du=vN(cu,{events:Ns,slots:Zd});z0(cu);var rv=du.pages,ov=o(e=>rv.find(t=>t.id===e)??null,"pageById");function sv(e,t=rv){let n=o(r=>r.flag==null||e.has(r.flag),"shown");
return t.filter(n).flatMap(r=>{let s=r.tabs?.filter(n);return!s||s.length===r.tabs.length?[r]:s.length||r.Page?[{...r,tabs:s}]:[]})}o(sv,"visiblePages");var AN=cn();function iv(e){let t=AN(e);for(let n of du.
registers)n(e);for(let{name:n,fn:r}of du.listeners)t.add(Ns.on(n,s=>{t.active()&&r(s,e)}))}o(iv,"startPages");var vc=`.cs-rst-page{display:flex;flex-direction:column;gap:8px}.cs-rst-head{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;letter-spacing:.06em;margin:8px 0 0;text-transform:uppercase\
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
.cs-rst-cols{grid-template-columns:1fr}.cs-rst-part>:last-child{width:120px}}`;var ko=[{id:"games",label:"Games"},{id:"benchmark",label:"Benchmark"},{id:"history",label:"Build history"},{id:"chats",label:"Studio chats"},{id:"profile",label:"Studio profile"},{id:"settings",label:"\
Plugin settings"},{id:"toolchain",label:"Toolchain & engine"},{id:"logs",label:"Logs & captures"}],kN=["games","benchmark"],Ac=Object.fromEntries(ko.map(e=>[e.id,kN.includes(e.id)?"keep":"delete"])),fu=o(
e=>ko.filter(t=>t.id!=="benchmark"||e?.benchmark?.bytes>0),"offeredParts");function Ii(e){return e?.route?.connectionId||I.activeConnectionId?.()||"local"}o(Ii,"connectionOf");function hu(){try{return I.
state.profile?.get?.()??null}catch{return null}}o(hu,"appProfile");var _i="resetDone",uu=["history","logs","games","benchmark","chats","settings","toolchain"],SN=6e5,mu=o(e=>ko.find(t=>t.id===e)?.label??
e,"label");function av(e,t={},n=ko){let r={...e},s={};for(let{id:c}of ko)n.some(d=>d.id===c)||(r[c]="keep");for(let[c,d]of Object.entries(t))d&&(r[c]="keep",s[c]=d);let i=o((c,d,p)=>{r[c]==="delete"&&
!s[d]&&(r[d]="delete",s[d]=p)},"takes");i("profile","chats","Deleted with the studio profile"),i("profile","settings","Deleted with the studio profile"),i("profile","history","Deleted with the studio \
profile"),i("games","history","Deleted with Games");let l={};return r.games==="delete"&&r.logs!=="delete"&&!s.logs&&(l.logs="Game captures go with Games"),r.chats==="delete"&&r.history!=="delete"&&!s.
history&&(l.history="Numbered builds go with the chats"),{choices:r,forced:s,notes:l}}o(av,"settleChoices");function gu(e){let t=o(n=>e[n]==="delete"&&!(n==="chats"&&e.profile==="delete"),"deleted");return[
{id:"stop",label:"Stopping the studio"},...uu.filter(t).map(n=>({id:n,label:mu(n)})),...t("profile")?[{id:"profile",label:mu("profile")}]:[],{id:"update",label:"Updating hermretro"}]}o(gu,"resetSteps");
async function EN(e,t){if(typeof I.deleteProfile!="function")throw new Error("This Hermes cannot delete a profile from a plugin. Update Hermes, then try again.");await I.deleteProfile(e.route??Ke),Nm(
t,e.route)}o(EN,"deleteStudioProfile");async function pu(e,t,n={}){let r=await Qt(e,vm,{part:t,...n},SN);if(!r?.ok)throw Object.assign(new Error(r?.error||`${mu(t)} could not be deleted.`),{removed:Number(
r?.removed_bytes)||0,partly:!!r?.partly});return Number(r.removed_bytes)||0}o(pu,"backendPart");function lv(e){let t=$e(e,_i);return t&&typeof t=="object"?t:null}o(lv,"pendingReset");function bu(e){Ne(
e,_i,null)}o(bu,"forgetReset");function KN(e,t){return!e.profile||e.profile===t.profile&&e.connectionId===Ii(t)}o(KN,"sameInstall");async function cv({ctx:e,choices:t,here:n,ambient:r,target:s,studio:i,
install:l,version:c,parts:d,onStep:p=o(()=>{},"onStep")}){let u=Oe(),h=gu(t),m=new Set,g=o(()=>fu(d).filter(x=>!m.has(x.id)).map(x=>x.label),"kept"),b={deleted:0,kept:g(),failed:null,update:null,from:c,
here:n,ambient:r,install:l},y=t.profile==="delete";for(let[x,K]of h.entries()){p(x);try{if(K.id!=="update"&&!m.has("profile")){let w=await on(i);if(w.length)throw new Error(ms(w,"reset hermretro"))}if(K.
id==="stop")await pu(s,"stop",{parts:h.map(w=>w.id).filter(w=>uu.includes(w))});else if(uu.includes(K.id))b.deleted+=await pu(s,K.id);else if(K.id==="profile")await EN(i,u),m.add("profile").add("chats").
add("history").add("settings"),b.kept=g(),b.ambient===Ke&&(b.ambient="default"),l&&await pu(l,"links");else if(l){let w=$e(e,rn);if(w&&!KN(w,l))throw new Error("Another hermretro update is unfinished.\
 Finish it on the hermretro page first.");let k=o(A=>Ne(e,rn,{at:Date.now(),error:A,connectionId:Ii(l),profile:l.profile}),"mark");Ne(e,_i,b),b.update=await Kl({install:l,resume:!!w,studio:y?null:i,busy:o(
()=>on(y?null:i),"busy"),confirmInstallIdle:o(async()=>null,"confirmInstallIdle"),installed:o(()=>k(null),"installed"),refused:o(()=>Ne(e,rn,null),"refused"),remember:o(A=>{Ne(e,rn,null),Ne(e,Nr,{...A,
from:c}),Ne(e,_i,{...b,update:{kind:"updated",restart:A.restart}})},"remember")}),b.update.kind==="partial"&&k(b.update.error??null)}}catch(w){b.failed={step:K.label,error:String(w?.message??w)},b.deleted+=
w?.removed??0,w?.partly&&(m.add(K.id),b.kept=g());break}K.id!=="stop"&&K.id!=="update"&&(m.add(K.id),b.kept=g())}return b.update&&Ne(e,_i,b),b}o(cv,"runReset");var xu=[{id:"keep",label:"Keep"},{id:"delete",label:"Delete"}],pv="reset",kc=o(e=>e.typed.trim().toLowerCase()===pv,"typedReset");function NN(e,t){let n=t[e]??{},r=n.bytes>0?Et(n.bytes):null;return e===
"games"?[`${n.count??0} ${n.count===1?"game":"games"}`,r].filter(Boolean).join(" · "):e==="chats"?n.count==null?null:`${n.count} ${n.count===1?"chat":"chats"}`:e==="profile"?"Model, sign-in, SOUL":r}
o(NN,"detail");function CN({reset:e}){let{parts:t}=e.context;return a("ul",{className:"cs-rst-parts",children:e.offered.map(({id:n,label:r})=>f("li",{className:"cs-rst-part",children:[f("div",{className:"\
cs-rst-name",children:[a("b",{children:r}),a("span",{children:[NN(n,t),e.forced[n]??e.notes[n]].filter(Boolean).join(" · ")})]}),a("div",{"aria-label":r,role:"group",children:a(Tu,{"aria-label":r,disabled:!!e.
forced[n],onChange:o(s=>e.choose(n,s),"onChange"),options:xu,sizing:"equal",value:e.choices[n]})})]},n))})}o(CN,"Choose");function dv({title:e,kind:t,ids:n,parts:r,notes:s={}}){return f("div",{className:"\
cs-rst-col","data-kind":t,children:[a("h4",{children:e}),a("ul",{children:n.map(i=>f("li",{children:[a("span",{children:ko.find(l=>l.id===i).label}),a("span",{children:s[i]??(r[i]?.bytes>0?Et(r[i].bytes):
"")})]},i))})]})}o(dv,"Column");function BN({reset:e}){let t=e.offered.map(r=>r.id),{parts:n}=e.context;return f("div",{className:"cs-rst-confirm",children:[f("div",{className:"cs-rst-cols",children:[
a(dv,{title:"Delete",kind:"delete",ids:t.filter(r=>e.choices[r]==="delete"),parts:n}),a(dv,{title:"Keep",kind:"keep",ids:t.filter(r=>e.choices[r]!=="delete"),parts:n,notes:e.notes})]}),f("label",{className:"\
cs-rst-type",children:[f("span",{children:["Type ",a("b",{children:pv})]}),a(Wi,{autoFocus:!0,onChange:o(r=>e.type(r.target.value),"onChange"),value:e.typed})]})]})}o(BN,"Confirm");function RN({reset:e}){
return f("div",{children:[a("div",{className:"cs-rst-bar",children:a("i",{style:{width:`${(e.step+1)/e.steps.length*100}%`}})}),a("ol",{className:"cs-rst-steps",children:e.steps.map((t,n)=>f("li",{"da\
ta-state":n<e.step?"done":n===e.step?"now":"todo",children:[n<e.step?a(L,{name:"check",size:13}):n===e.step?a(L,{name:"loading",size:13,spinning:!0}):a("i",{}),t.label]},t.id))})]})}o(RN,"Steps");function MN(e,t,n){
switch(e?.kind){case"updated":return e.restart?"Updated. Restart Hermes to finish.":n&&t&&n!==t?`${t} → ${n}`:"Updated";case"current":return t?`${t}, up to date`:"Up to date";case"review":return"The\
 update needs your review on the hermretro page";case"busy":return"Not updated: a game is being built";case void 0:case null:return t;default:return`Not updated: ${e.error??"the update did not finish"}`}}
o(MN,"versionLine");function TN({reset:e}){let{summary:t}=e,n=[...t.failed?[["Stopped at",`${t.failed.step}: ${t.failed.error}`]]:[],["Deleted",Et(t.deleted)],["Kept",t.kept.join(", ")||"Nothing"],["V\
ersion",MN(t.update,t.from,e.version)]].filter(([,r])=>r);return a("dl",{className:"cs-rst-done",children:n.map(([r,s])=>f("div",{"data-error":r==="Stopped at"?"":void 0,children:[a("dt",{children:r}),
a("dd",{children:s})]},r))})}o(TN,"Done");function PN(e){switch(e.phase){case"loading":return f("p",{className:"cs-rst-note",children:[a(L,{name:"loading",size:13,spinning:!0}),"Reading what hermretro\
 keeps…"]});case"failed":return a("p",{className:"cs-rst-note","data-error":"",children:e.error});case"choose":return a(CN,{reset:e});case"confirm":return a(BN,{reset:e});case"running":return a(RN,{
reset:e});default:return a(TN,{reset:e})}}o(PN,"body");function _N(e){let t=a(z,{onClick:e.close,size:"sm",variant:"ghost",children:e.phase==="done"||e.phase==="failed"?"Close":"Cancel"},"cancel");switch(e.
phase){case"choose":return[a(z,{className:"cs-rst-left",onClick:e.deleteAll,size:"sm",variant:"outline",children:"Delete everything"},"all"),t,a(z,{onClick:e.confirm,size:"sm",variant:"destructive",children:"\
Continue"},"go")];case"confirm":return[a(z,{className:"cs-rst-left",onClick:e.back,size:"sm",variant:"outline",children:"Back"},"back"),t,a(z,{disabled:!kc(e),onClick:e.run,size:"sm",variant:"destruct\
ive",children:"Reset"},"go")];case"running":return[];case"done":return[t,a(z,{disabled:!e.canRestart||e.restarting,onClick:e.restart,size:"sm",variant:"default",children:e.restarting?"Restarting…":"\
Reload & restart gateway"},"restart")];default:return[t]}}o(_N,"footer");var IN={running:"Resetting hermretro",done:"hermretro is reset"};function Sc({reset:e}){let t=e.phase==="running",n=e.phase==="\
done"&&e.summary?.failed;return a(Mt,{open:e.phase!=="closed",onOpenChange:o(r=>{!r&&!t&&e.close()},"onOpenChange"),children:f(Tt,{className:"cs-rst-dlg",showCloseButton:!t,children:[a(gt,{children:a(
bt,{children:n?"The reset stopped":IN[e.phase]??"Factory reset hermretro"})}),PN(e),a(Pt,{className:"cs-rst-foot",children:_N(e)})]})})}o(Sc,"ResetDialog");var DN="No studio profile",ON="Not made by hermretro";async function yu(e,t){let r=(typeof I.profileRoutes=="function"?await I.profileRoutes()??[]:[]).find(s=>He(s)===e&&(s.connectionId||"local")===t);
return r?{route:r,profile:e}:null}o(yu,"profileOn");async function uv(e,t,n=[]){let s=(typeof I.profileRoutes=="function"?await I.profileRoutes()??[]:[]).filter(l=>(l.connectionId||"local")===e).map(He),
i=[...new Set([Ke,t,...s].filter(l=>l&&!n.includes(l)))];for(let l of i){let c=await yu(l,e);if(c)try{let d=await Qt(c,At,{sync:!1},6e4);if(d?.ok)return{status:d,answered:c}}catch{}}return null}o(uv,"\
statusOn");async function mv(e){let t;try{t=await Qt(e,Fc,{},12e4)}catch(n){throw me(n).notLoaded?new Error(`Turn hermretro on in the ${e.profile} profile (or update it there), then try again.`):n}if(!t?.
ok)throw new Error(t?.error||"What hermretro keeps could not be read.");return t}o(mv,"readPlan");async function GN(){let e=Ii({route:null}),t=hu(),n=await uv(e,t);if(!n)throw new Error("hermretro did\
 not answer on this Hermes.");let{status:r,answered:s}=n,i=r.profile?.studio??{},l=!!(r.profile?.is_studio||i.exists&&i.ours&&i.installed),c=l?s.profile===Ke?s:await yu(Ke,e):null;if(l&&!c)throw new Error(
"The hermretro profile cannot be reached right now.");let d=c??s,p=await mv(d),u=!l&&!!i.exists;if(c&&!p.parts.profile?.ours){let K=await uv(e,t,[Ke]);if(!K)throw new Error("hermretro answers only in \
a profile named hermretro that it did not make.");c=null,u=!0,{status:r,answered:s}=K,d=s,p=await mv(d)}let h=r.plugin?.installed_in??null,m=h?.linked?null:h?.profile??null,g=m?await yu(m,e):null;if(m&&
!g)throw new Error(`The ${m} profile, where hermretro is installed, cannot be reached right now.`);let b=g?await Qt(g,Fc,{},12e4).then(K=>!!K?.ok,()=>!1):!1,y=c?null:u?ON:DN,x=!!h?.linked||h?.profile===
Ke;return{here:e,ambient:t,target:d,studio:c,install:g,version:r.plugin?.version??null,parts:p.parts,locked:{chats:y,profile:y??(x?"hermretro is installed here":p.parts.profile?.holds?"Holds your game\
s":typeof I.deleteProfile!="function"?"Update Hermes to delete it":b?null:`Turn hermretro on in ${m??"its profile"}`),toolchain:p.parts.toolchain?.custom?"A folder you chose":null}}}o(GN,"readContext");
function Ec(e){let t=De(),[n,r]=B(()=>{let K=lv(e);return K?{phase:"done",summary:K}:{phase:"closed"}}),[s,i]=B(Ac),[l,c]=B(!1),[d,p]=B(""),u=n.context??null,h=fu(u?.parts),m=av(s,u?.locked,h);D(()=>{
if(n.phase!=="loading")return;let K=!0;return GN().then(w=>K&&r({phase:"choose",context:w}),w=>K&&r({phase:"failed",error:String(w?.message??w)})),()=>{K=!1}},[n.phase]);let g=n.phase==="done"&&n.summary?.
update?.kind==="updated";D(()=>{if(!g||n.version)return;let K=n.summary?.install;K&&Qt(K,At,{sync:!1},6e4).then(w=>w?.plugin?.version&&r(k=>({...k,version:w.plugin.version})),()=>{})},[g]);let b=o(async()=>{
let K=gu(m.choices);r(k=>({...k,phase:"running",steps:K,step:0})),Jt(!0);let w;try{w=await cv({ctx:e,choices:m.choices,...u,onStep:o(k=>r(A=>({...A,step:k})),"onStep")})}finally{Jt(!1),m.choices.toolchain===
"delete"&&t.resetQueries({queryKey:$r})}r(k=>({...k,phase:"done",summary:w}))},"run"),y=o(()=>{n.phase!=="running"&&(bu(e),i(Ac),p(""),r({phase:"closed"}))},"close"),x=o(async()=>{c(!0);try{let K=n.summary?.
here??n.context?.here,w=n.summary?.ambient??n.context?.ambient;if(K&&Ii({route:null})!==K||w&&hu()!==w)throw new Error("Hermes is on another connection now.");await I.restartGateway()!==!1&&(bu(e),await El())}catch(K){
I.notify({kind:"error",message:`The gateway did not restart: ${String(K?.message??K)}`})}finally{c(!1)}},"restart");return{...n,offered:h,choices:m.choices,forced:m.forced,notes:m.notes,typed:d,type:p,
choose:o((K,w)=>{p(""),i(k=>({...k,[K]:w}))},"choose"),deleteAll:o(()=>{p(""),i(Object.fromEntries(Object.keys(Ac).map(K=>[K,"delete"])))},"deleteAll"),open:o(()=>r({phase:"loading"}),"open"),confirm:o(
()=>r(K=>({...K,phase:"confirm"})),"confirm"),back:o(()=>{p(""),r(K=>({...K,phase:"choose"}))},"back"),close:y,run:o(()=>{b()},"run"),canRestart:typeof I.restartGateway=="function",restarting:l,restart:o(
()=>{x()},"restart")}}o(Ec,"useReset");function fv({ctx:e}){let t=Ec(e);return f("div",{className:"cs-rst-page",children:[a("style",{children:vc}),a(Np,{ctx:e}),a("h3",{className:"cs-rst-head",children:"Reset"}),a("div",{className:"cs-rst-\
card",children:a(Nu,{title:"Factory reset",action:a(z,{onClick:t.open,size:"sm",variant:"destructive",children:"Factory reset…"})})}),a(Sc,{reset:t})]})}o(fv,"SettingsPage");var hv=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASwAAAGQAQMAAAAuu884AAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAI4hJREFU","eNrNe2lcVHXb//ecOcMc9gFBcQkOiIqQQWZlmxwIC7USlXE36H7uzCSX+mR6mzJHU8N\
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
pn5","YWxWgn3QiDWZgeRirclEZJOA/wdlkpII1K/nGAAAAABJRU5ErkJggg=="].join("");var gv={hermes:hv};var xv="background",Kc=[{id:"platformer",label:"Nous Platformer"},{id:"blank",label:"Blank"}],bv=fe(null);function FN(e){let t=$e(e,xv);return Kc.some(n=>n.id===t)?t:Kc[0].id}o(FN,"storedLook");function Nc(e){
let t=ee(bv)??FN(e),n=Se(r=>{e.storage.set(xv,r),bv.set(r)},[]);return[t,n]}o(Nc,"useLook");var Cc=new Map(tc.map(e=>[e.id,e]));function LN(e){let t=e.ownerDocument,n=t.defaultView,r=e.parentElement;return{raf:o(s=>n.requestAnimationFrame(s),"raf"),caf:o(s=>n.cancelAnimationFrame(s),"caf"),setTimer:o(
(s,i)=>n.setTimeout(s,i),"setTimer"),clearTimer:o(s=>n.clearTimeout(s),"clearTimer"),afterPaint:o(s=>{let i=null,l=new n.ResizeObserver(()=>{l.disconnect(),i=n.setTimeout(s,0)});return l.observe(r),()=>{
l.disconnect(),i!==null&&n.clearTimeout(i)}},"afterPaint"),getStyle:o(s=>n.getComputedStyle(s),"getStyle"),isHidden:o(()=>t.hidden||e.hidden,"isHidden"),motion:n.matchMedia?.("(prefers-reduced-motion:\
 reduce)"),onVisibilityChange:o(s=>{let i=new n.MutationObserver(s);return i.observe(e,{attributes:!0,attributeFilter:["hidden"]}),t.addEventListener("visibilitychange",s),()=>{i.disconnect(),t.removeEventListener(
"visibilitychange",s)}},"onVisibilityChange"),onThemeChange:o(s=>{let i=new n.MutationObserver(s),l=n.matchMedia?.("(prefers-color-scheme: dark)"),c=o(p=>{p.propertyName==="background-color"&&p.target.
contains(r)&&s()},"settled"),d=["class","data-hermes-theme","data-hermes-mode"];i.observe(r,{attributes:!0,attributeFilter:d});for(let p=r.parentElement;p;p=p.parentElement)i.observe(p,{attributes:!0,
attributeFilter:[...d,"style"]});return t.addEventListener("transitionend",c),l?.addEventListener("change",s),()=>{i.disconnect(),t.removeEventListener("transitionend",c),l?.removeEventListener("chang\
e",s)}},"onThemeChange"),observeLayout:o((s,i)=>{let l=`[${s}]`,c=n.ResizeObserver&&new n.ResizeObserver(i),d=new Set,p=o(()=>{let m=new Set(r.querySelectorAll(l));for(let g of d)m.has(g)||(c?.unobserve(
g),d.delete(g));for(let g of m)d.has(g)||(c?.observe(g),d.add(g))},"collect"),u=o(m=>m.matches?.(l)||m.querySelector?.(l),"hasMarker"),h=new n.MutationObserver(m=>{m.some(g=>g.type==="attributes"||[...g.
addedNodes,...g.removedNodes].some(u))&&(p(),i())});return c?.observe(r),p(),h.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[s]}),()=>{h.disconnect(),c?.disconnect()}},"observeLayo\
ut")}}o(LN,"browserEnv");function yv({background:e,shown:t}){let n=G(null);return ue(()=>{let r=n.current;return e.start({host:r.parentElement,layer:r,env:LN(r)})},[]),a("div",{"aria-hidden":!0,className:"\
cs-bg","data-bg":e.id,hidden:!t,ref:n})}o(yv,"BackgroundSlot");var zN=1230;function wv({id:e}){let t=G(null),[n,r]=B(0);return ue(()=>{let s=t.current,i=s.ownerDocument.defaultView.ResizeObserver,l=o(
()=>r(s.clientWidth/zN),"measure"),c=typeof i=="function"?new i(l):null;return l(),c?.observe(s),()=>c?.disconnect()},[]),a("div",{className:"cs-bg-frame",ref:t,children:a("div",{className:"cs-bg-prev\
iew",style:{transform:`scale(${n})`},children:a(yv,{background:Cc.get(e),shown:!0})})})}o(wv,"BackgroundPreview");function vv({ctx:e}){let[t]=Nc(e),[n,r]=B(id),s=t==="blank"?null:n,[i,l]=B([]);ue(()=>{
let d=o(()=>r(id()),"update");return d(),ff(d)},[]),s&&!Cc.has(s)&&console.warn(`[hermretro] no background "${s}" (page/backgrounds/index.js lists them)`);let c=s&&Cc.has(s)&&!i.includes(s)?[...i,s]:i;
return ue(()=>{c!==i&&l(c)}),c.map(d=>a(yv,{background:Cc.get(d),shown:d===s},d))}o(vv,"BackgroundLayer");function Av({open:e,onToggle:t}){return f("button",{"aria-label":"Settings","aria-pressed":e,className:"cs-opt-gear",onClick:t,type:"button",children:[a(L,{name:"settings-gear",size:14}),a("span",{className:"\
cs-opt-gear-label",children:"Settings"})]})}o(Av,"SettingsButton");var kv={idle:["accent","Update ready"],updating:["accent","Updating"],review:["warn","Needs a look"],failed:["bad","Update failed"],restart:["warn","Restart to finish"],partial:["bad","Finish update"],
done:["good","Updated"]};function Sv({update:e}){if(!e.visible)return null;let{open:t,phase:n,setOpen:r}=e,[s,i]=kv[n]??kv.idle;return a("span",{className:"cs-upd",children:f("button",{"aria-expanded":t,
"aria-haspopup":"dialog","aria-label":`hermretro: ${i}`,className:`cs-chip cs-upd-chip ${s}`,"data-phase":n,onClick:o(()=>r(!0),"onClick"),title:i,type:"button",children:[n==="updating"?a(L,{name:"loa\
ding",size:11,spinning:!0}):a("i",{}),a("span",{className:"cs-lbl",children:i})]})})}o(Sv,"UpdateChip");function Ev({pages:e,nav:t,onGo:n,onRefresh:r,options:s,viaProfile:i=null,update:l=null}){let c=s.open?null:t.page,d=G(null);return D(()=>{let p=d.current?.querySelector("[aria-current]")?.getBoundingClientRect(),
u=d.current?.getBoundingClientRect();p&&p.left<u.left?d.current.scrollLeft-=u.left-p.left:p&&p.right>u.right&&(d.current.scrollLeft+=p.right-u.right)},[c]),f("header",{className:"cs-top",children:[f("\
div",{className:"cs-top-start",children:[f("button",{"aria-label":"hermretro: Build",className:"cs-brand",onClick:o(()=>n("build"),"onClick"),type:"button",children:["herm",a("span",{children:"retro"})]}),
i?a(xt,{label:`Showing the "${i}" profile, where hermretro is switched on.`,children:f("span",{"aria-label":`Showing the "${i}" profile, where hermretro is switched on.`,className:"cs-top-profile",children:[
a(L,{name:"account",size:12}),i]})}):null]}),a("nav",{"aria-label":"Studio pages",className:"cs-seg",ref:d,children:e.map(({id:p,label:u,Badge:h})=>f("button",{"aria-current":c===p?"page":void 0,onClick:o(
()=>n(p),"onClick"),type:"button",children:[u,h?a(h,{nav:t}):null]},p))}),f("div",{className:"cs-top-end",children:[a("button",{type:"button",className:"cs-refresh",title:"Check studio connection",onClick:r,
children:f("span",{children:[a(L,{name:"refresh",size:14}),a("span",{className:"cs-sr",children:"Check studio connection"})]})}),l?a(Sv,{update:l}):null,a(Av,{onToggle:s.toggle,open:s.open})]})]})}o(Ev,
"StudioNav");function Kv({backend:e,status:t,gateway:n,onRefresh:r,refreshing:s}){let i=a("div",{className:"cs-actions",children:f(z,{disabled:s,onClick:r,size:"sm",variant:"default",children:[a(L,{name:"refresh",
size:14,spinning:s}),"Refresh"]})}),l="Checking hermretro…",c=a(je,{children:"Asking the plugin for its status."});if(e==="offline")l="Waiting for Hermes",c=a(je,{children:`The connection to Hermes \
is ${n||"idle"}. This page continues by itself.`});else if(e==="error")l="hermretro reported a problem",c=f("div",{className:"cs-content",children:[a("pre",{className:"cs-error",children:t.data?.error||
"Unknown error"}),i]});else if(e==="failed")l="Could not read hermretro's status",c=f("div",{className:"cs-content",children:[a(ft,{children:"The plugin is on, but its status request failed. Press Ref\
resh; if this stays, report the message below."}),a("pre",{className:"cs-error",children:me(t.error).message||"Unknown error"}),i]});else if(e==="unavailable"){let{message:d,notLoaded:p}=me(t.error);l=
"hermretro is not switched on in any profile",c=f("div",{className:"cs-content",children:[a(ft,{children:"This page is visible, but the part of the plugin that does the work is off. Switch hermretro o\
n in Hermes Market → Plugins for the profile you want to use it in. This page continues by itself once it is on."}),a("div",{className:"cs-actions",children:f(z,{onClick:o(()=>I.navigate(Co),"onClic\
k"),size:"sm",variant:"default",children:[a(L,{name:"extensions",size:14}),"Open Hermes Market → Plugins"]})}),f("div",{className:"cs-col",style:{gap:6},children:[a("span",{className:"cs-faint",children:"\
Or, from a terminal:"}),a(Eg,{command:Du})]}),!p&&d?a("span",{className:"cs-faint",children:`Details: ${d}`}):null]})}return a("section",{"aria-live":"polite",className:"cs-stage",style:{maxWidth:860},
children:f("div",{className:"cs-stage",style:{display:"contents"},children:[f("div",{className:"cs-stage-head",children:[a("p",{className:"cs-eyebrow",children:"Status"}),a("h2",{className:"cs-word cs\
-title",children:l})]}),c]})})}o(Kv,"NotRunning");var jN=[{id:!0,label:"On"},{id:!1,label:"Off"}];function Di({id:e,label:t,value:n="",gap:r=!1,tone:s,note:i}){return{id:e,label:t,value:n,gap:r,tone:s,note:i}}o(Di,"row");function mt({choices:e,current:t,
choose:n,locked:r=!1,...s}){let i=Math.max(0,e.findIndex(c=>c.id===t)),l=o(c=>n(e[(i+c+e.length)%e.length].id),"step");return{...Di({...s,value:e[i]?.label}),change:r||e.length<2?null:l}}o(mt,"choiceR\
ow");function Oi({on:e,set:t,...n}){return mt({...n,choices:jN,current:e,choose:t})}o(Oi,"toggleRow");function Xe({run:e,...t}){return{...Di(t),open:e??null}}o(Xe,"actionRow");function Gr({screen:e,...t}){
return{...Di(t),screen:e}}o(Gr,"screenRow");function an(e){return Di(e)}o(an,"infoRow");function As({picked:e,choose:t,title:n,verb:r="Choose",choices:s,current:i,switchTo:l,...c}){let{change:d}=s?mt(
{...c,choices:s,current:i,choose:l}):{};return{...Di(c),title:n,picked:e,pick:t,verb:r,change:d}}o(As,"itemRow");function ln({studio:e,setting:t,label:n,forcedOn:r=!1,gap:s}){let{status:i,statusKey:l}=e,c=De(),d=i?.[t],p=o(async u=>{let h=await Fe(ym,{key:t,value:u}).catch(m=>({ok:!1,error:Je(m,"change this sett\
ing")}));if(!h?.ok){I.notify({kind:"error",message:h?.error||"The setting could not be changed."});return}c.setQueryData(l,m=>m&&{...m,...h.settings}),c.invalidateQueries({queryKey:un})},"set");return r?
Oi({id:t,label:n,gap:s,on:!0,locked:!0}):typeof d!="boolean"?an({id:t,label:n,gap:s}):Oi({id:t,label:n,gap:s,on:d,set:o(u=>{p(u)},"set")})}o(ln,"useHermesSetting");function UN(e){return e.state==="done"?{value:e.id==="hardware"?"On":"Done",tone:"good"}:e.state==="blocked"?{value:"Unsupported"}:e.state==="waiting"?{value:"…"}:e.id==="hardware"?{value:"Off"}:{value:e.
id==="devicecli"?"Install":"To do",tone:"warn"}}o(UN,"shown");function WN({step:e,update:t,hardware:n,prompt:r}){return e.manual?()=>t({[ps[e.id]]:!e.complete}):e.id==="devicecli"?e.state==="todo"&&!r.
pending?()=>{r.send()}:null:n.change?()=>n.change(1):null}o(WN,"action");function $N({studio:e}){let t=ln({studio:e,setting:"hardware_enabled",label:us.hardware}),n=e.steps.filter(s=>s.hardware);return{
rows:n.map(s=>Xe({id:s.id,label:us[s.id],...UN(s),run:WN({step:s,update:e.updateSetup,hardware:t,prompt:e.deviceSoftware})})),start:Math.max(0,n.findIndex(s=>!s.complete))}}o($N,"useSetupRows");var Nv={
title:"Set up",useRows:$N};function qN({studio:e}){let t=e.steps.filter(r=>r.hardware),n=t.filter(r=>r.complete).length;return{rows:[ln({studio:e,setting:"hardware_enabled",label:"Hardware tools"}),Gr({id:"setup",label:"Set up \
my Chromatic",value:`${n} of ${t.length}`,tone:n===t.length?"good":"warn",screen:Nv})]}}o(qN,"useChromaticRows");var Cv={id:"chromatic",label:"Chromatic",useRows:qN};function HN({ctx:e,back:t}){let{pick:n,providers:r,slug:s,chooseModel:i}=Ya(e),l=r.flatMap(c=>c.models.map(d=>As({id:`${c.slug}:${d}`,label:Ua(d),title:d,value:c.name,picked:c.slug===s&&d===n.model,choose:o(
()=>{i(c,d),t()},"choose")})));return{rows:l,start:Math.max(0,l.findIndex(c=>c.picked))}}o(HN,"useModelRows");var Bv={title:"Model",useRows:HN};var YN=[{id:!1,label:"Build it"},{id:!0,label:"Plan first"}];function QN(e){let t=Xo(e)?[]:Zo(e).map(([n,r])=>({id:n,label:r}));return[{id:"",label:es("")},...t]}o(QN,"efforts");function VN({ctx:e,studio:t}){
let[n,r]=xg(),s=Ya(e),i=ln({studio:t,setting:"live_player",label:"Playable copy",gap:!0}),l=s.pick.effort??"";return{rows:[mt({id:"start",label:"Start with",choices:YN,current:n,choose:r}),Gr({id:"mod\
el",label:"Model",value:s.pick.model?Ua(s.pick.model):"",screen:Bv}),s.effortOpen?mt({id:"effort",label:"Effort",choices:QN(s.caps),current:l,choose:o(c=>s.change({effort:c}),"choose")}):an({id:"effor\
t",label:"Effort"}),s.fastOffered&&Oi({id:"fast",label:"Fast",on:s.pick.fast===!0,set:o(c=>s.change({fast:c}),"set")}),i]}}o(VN,"useGameRows");var Rv={id:"game",label:"Game",useRows:VN};function JN({studio:e}){let t=o(n=>!!e.status?.env_flags?.includes(n),"forced");return{rows:[ln({studio:e,setting:"flag_benchmark",label:"Benchmark page",forcedOn:t("benchmark")}),ln({studio:e,setting:"\
flag_custom_games",label:"Custom games",forcedOn:t("custom_games")})]}}o(JN,"useLabsRows");var Mv={id:"labs",label:"Labs",useRows:JN};function XN({ctx:e}){let[t,n]=Nc(e);return{rows:[mt({id:"background",label:"Background",choices:Kc,current:t,choose:n})],below:t==="blank"?a("div",{className:"cs-opt-preview blank"}):a("div",{className:"\
cs-opt-preview",children:a(wv,{id:t},t)})}}o(XN,"useLookRows");var Tv={id:"look",label:"Look",useRows:XN};var ZN=[{id:"screen",label:"Screen"},{id:"device",label:"Chromatic"}],eC=[{id:!0,label:"Open"},{id:!1,label:"Closed"}],tC=Er.map(e=>({id:e,label:ml(e)}));async function nC(e){let t=await ut(Am).catch(
n=>({ok:!1,error:n?.message}));if(!t?.ok){I.notify({kind:"error",message:t?.error||"The skins folder could not be made."});return}await An(e,t.path,"The skins folder is on the computer running Hermes.\
 Its path is copied.")}o(nC,"openSkinsFolder");function rC({url:e,skin:t,screen:n}){return!e||!t?null:f("div",{className:"cs-opt-device","data-skin":t,children:[a("img",{alt:"",className:"cs-opt-shell",
src:new URL(`codex-annotations/chromatic-${t}.webp`,e).href}),n?a("img",{alt:"",className:"cs-opt-screen",src:n}):null]})}o(rC,"SkinArt");function oC({ctx:e,studio:t}){let[n,r]=fl(e),s=Ae({queryKey:[W,
"optionSkins",t.scope],queryFn:o(d=>t.read(d,p=>p(Pn,{})),"queryFn"),enabled:t.ready,staleTime:0,retry:!1}),i=ya(t.games.find(d=>d.imageVersion)??null,t.ready),l=(s.data?.skins??[]).map(d=>({id:d.id,label:d.
name})),c=l.some(d=>d.id===n.finish)?n.finish:s.data?.skin??"";return{rows:[mt({id:"view",label:"View",choices:ZN,current:n.view,choose:o(d=>r({view:d}),"choose")}),mt({id:"skin",label:"Skin",choices:l,
current:c,choose:o(d=>r({finish:d}),"choose")}),mt({id:"scale",label:"Scale",choices:tC,current:n.scale,choose:o(d=>r({scale:d}),"choose")}),mt({id:"panel",label:"Playtest panel",choices:eC,current:n.
panel,choose:o(d=>r({panel:d}),"choose")}),Xe({id:"skins",label:"Your skins",value:"Open folder",gap:!0,run:o(()=>{nC(e)},"run")})],beside:a(rC,{screen:i?.thumb??null,skin:c,url:s.data?.ok?s.data.url:
null})}}o(oC,"usePlayerRows");var Pv={id:"player",label:"Player",useRows:oC};function ks({title:e,onCancel:t,onSubmit:n,actions:r,children:s}){let i=G(null);D(()=>{let d=i.current?.ownerDocument.activeElement;return i.current?.querySelector("input, button")?.focus(),()=>d?.focus?.(
{preventScroll:!0})},[]);let l=o(d=>{if(d.key==="Escape"&&t(),d.key!=="Tab")return;let p=[...i.current.querySelectorAll("input:not(:disabled), button:not(:disabled)")],u=d.shiftKey?p[0]:p.at(-1);(d.target===
u||!p.includes(d.target))&&(d.preventDefault(),(d.shiftKey?p.at(-1):p[0])?.focus())},"keys"),c=a("div",{className:"cs-opt-dlg-acts",children:r.map(d=>a("button",{className:d.danger?"danger":void 0,disabled:d.
disabled,onClick:d.run,type:"button",children:d.label},d.label))});return a("div",{className:"cs-opt-dlg",onKeyDown:l,children:f("div",{"aria-label":e,className:"cs-opt-dlg-box",ref:i,role:"dialog",children:[
a("h3",{children:e}),n?f("form",{onSubmit:o(d=>{d.preventDefault(),n()},"onSubmit"),children:[s,c]}):s,n?null:c]})})}o(ks,"OptionsDialog");function _v({request:e,ready:t}){let[n,r]=B("");return D(()=>{if(!t)return;let s=!0;return e("image_options").then(i=>s&&r(i.providers.find(l=>l.id===i.selected.provider)?.label??""),()=>{}),()=>{s=!1}},
[e,t]),n}o(_v,"useImageProvider");function Ss(e){D(()=>{e&&I.notify({kind:"error",message:e})},[e])}o(Ss,"useNotifyError");var Bc=[{id:"key",label:"Add key"},{id:"sign-in",label:"Sign in"}];function sC(e,t,n){let r=o(c=>e.busy?null:c,"idle"),s=r(()=>{n.hold(),e.setKeys({}),e.setAdding(t.id)}),i=o(()=>I.navigate(Yi),"signI\
n"),l={id:t.id,label:t.label,gap:n.gap};if(Kn(t))return Xe({...l,value:"Use",run:r(()=>{e.use(t.id)})});if(t.keys.length&&t.status==="needs_sign_in"){let c=Bc.find(d=>d.id===n.routes[t.id])??Bc[0];return As(
{...l,value:c.label,verb:c.label,choose:c===Bc[0]?s:i,choices:Bc,current:c.id,switchTo:o(d=>n.route(t.id,d),"switchTo")})}return t.keys.length?Xe({...l,value:"Add key",run:s}):t.status==="needs_sign_i\
n"?Xe({...l,value:"Sign in",run:i}):Xe(l)}o(sC,"otherRow");function iC({chosen:e,models:t,model:n,busy:r,choose:s}){if(!e)return[];let i=(t??[]).map(l=>({id:l.id,label:Ml(l)}));return[an({id:e.id,label:e.
label,value:"✓ Ready",tone:"good"}),mt({id:"model",label:"Model",choices:i,current:n,choose:o(l=>{s(l)},"choose"),locked:r})]}o(iC,"chosenRows");function aC({image:e,row:t,held:n}){let r=o(()=>e.setAdding(
null),"close"),s=o(async()=>{await e.saveKeys(t,n.request)&&await e.use(t.id,n.request)},"save");return a(ks,{title:t.label,onCancel:r,actions:[{label:"Cancel",run:r}],children:a(Rl,{row:t,keys:e.keys,
setKeys:e.setKeys,busy:e.busy,onSave:s})})}o(aC,"KeyDialog");function lC(){let e=Cr({checks:!1}),[t,n]=B({}),r=G(null),s=e.state?.first,i=!!(s?.completed&&s.studio_route&&s.image_decision!==void 0),l=Tl(
{request:e.request,ready:i,fallback:!1}),c=l.rows?.find(p=>p.id===l.adding),d={routes:t,route:o((p,u)=>n(h=>({...h,[p]:u})),"route"),hold:o(()=>r.current=e.hold(),"hold")};return Ss(e.error||l.error),
l.rows?{rows:[...iC(l),...l.others.map((p,u)=>sC(l,p,{...d,gap:u===0&&!!l.chosen}))],dialog:c&&r.current&&a(aC,{image:l,held:r.current,row:c})}:{rows:[e.error||l.error?Xe({id:"refresh",label:"Refresh",
run:l.busy?null:i?l.reload:e.refresh}):an({id:"finding",label:"Finding image providers…"})]}}o(lC,"useImagesRows");var Iv={title:"Images",useRows:lC};function cC(e,t){let n=e.sourceFor(t),r=e.selected.includes(n);return As({id:t.provider,label:t.label,value:r?`Added · ${wp(n)}`:wp(n),tone:r?"good":void 0,verb:"Add or remove",choose:e.busy||n.kind===
"unavailable"?null:()=>e.toggle(t.provider),choices:e.busy?[]:t.sources,current:n.id,switchTo:o(s=>e.pickSource(t.provider,s),"switchTo")})}o(cC,"providerRow");function dC(e){let t=[{id:"",label:"Choo\
se a model"},...e.opts.map(n=>({id:JSON.stringify(n),label:n.model}))];return mt({id:"model",label:"Default model",gap:!0,choices:t,current:e.choice?e.model:"",choose:e.setModel,locked:e.busy})}o(dC,"\
modelRow");function pC(e){let{rows:t,selected:n,busy:r,login:s,error:i}=e,l=o(d=>r||!e.opened?null:()=>{e.perform(d)},"run"),c=!e.opts.length;return[s?.browser&&Xe({id:"sign-in",label:"Sign in",gap:c,
run:l("provider_sign_in")}),Xe({id:"import",label:_l(t,n),gap:c&&!s?.browser,run:t.length>0&&!n.length?null:l("import_providers")}),i&&Xe({id:"refresh",label:"Refresh",run:r?null:e.reload})]}o(pC,"act\
ionRows");function uC({back:e}){let t=Cr({checks:!1}),n=t.state?.first,r=!!(n?.completed&&n.studio_route),s=Il({request:t.request,restartNeeded:t.restartNeeded,ready:r,skipOnLeave:!0,onDone:e});return Ss(
t.error||s.error),s.rows?{rows:[...s.rows.map(i=>cC(s,i)),s.opts.length>0&&dC(s),...pC(s)]}:{rows:[t.error||s.error?Xe({id:"refresh",label:"Refresh",run:t.busy?null:r?s.reload:t.refresh}):an({id:"find\
ing",label:"Finding providers…"})]}}o(uC,"useProvidersRows");var Dv={title:"Providers",useRows:uC};var mC=["loading","choose","confirm"];function fC({reset:e}){let t=o(()=>kc(e)&&e.run(),"go");return a(ks,{title:"Type reset",onCancel:e.back,onSubmit:t,actions:[{label:"Cancel",run:e.back},{label:"Re\
set",danger:!0,disabled:!kc(e),run:t}],children:a("input",{"aria-label":"Type reset",autoComplete:"off",onChange:o(n=>e.type(n.target.value),"onChange"),spellCheck:!1,value:e.typed})})}o(fC,"TypeReset");
function hC({studio:e,back:t}){let{reset:n}=e,r=G(n),s=G(!1);return r.current=n,D(()=>(n.phase==="closed"&&n.open(),()=>mC.includes(r.current.phase)&&r.current.close()),[]),D(()=>{n.phase!=="closed"?s.
current=!0:s.current&&t()},[n.phase]),{rows:[...n.offered.map(({id:i,label:l})=>mt({id:i,label:l,note:n.forced[i]??n.notes[i],choices:xu,current:n.choices[i],choose:o(c=>n.choose(i,c),"choose"),locked:!!n.
forced[i]})),Xe({id:"all",label:"Delete everything",tone:"danger",gap:!0,run:n.deleteAll}),Xe({id:"reset",label:"Reset",tone:"danger",run:n.phase==="choose"?n.confirm:null})],dialog:n.phase==="confirm"&&
a(fC,{reset:n})}}o(hC,"useResetRows");var Ov={title:"Reset",useRows:hC};function gC({removal:e}){return a(ks,{title:"Remove downloaded tools",onCancel:e.cancel,actions:[{label:"Cancel",run:e.cancel},{label:"Remove",danger:!0,disabled:e.updating,run:e.remove}],children:a("\
p",{children:Ep})})}o(gC,"RemoveDialog");function bC({studio:e}){let t=Cr({checks:!1}),n=G(null),r=Kp({status:{refetch:t.refresh},removeTools:o(()=>n.current.removeTools(),"removeTools")}),s=t.state?.
first,i=!!(s?.completed&&s.studio_route),l=i&&s.image_decision!==void 0,c=_v({request:t.request,ready:l}),d=s?.state==="repair",p=o((u,h)=>()=>!t.busy&&void t.act(()=>t.request(u,{},h)),"run");return Ss(
t.error),{rows:[ln({studio:e,setting:"auto_update",label:"Auto update"}),an({id:"version",label:"Version",value:e.status?.plugin?.version??""}),i&&Gr({id:"providers",label:"Model providers",gap:!0,screen:Dv}),
l&&Gr({id:"images",label:"Image generation",value:c,screen:Iv}),Xe({id:"tools",label:"Game tools",value:d?"Repair":s?.completed?"Ready":"",tone:d?"warn":"good",gap:!0,run:d?p("retry_install"):i?p("ver\
ify"):null}),hs(s)&&Xe({id:"profile",label:"Studio profile",value:"Repair",tone:"warn",run:p("repair_profile",24e4)}),i&&Xe({id:"remove",label:"Remove downloaded tools",run:r.state==="idle"?()=>{n.current=
t.hold(),r.ask()}:null}),Gr({id:"reset",label:"Factory reset",tone:"danger",gap:!0,screen:Ov})],dialog:r.state==="confirm"&&a(gC,{removal:r})}}o(bC,"useStudioRows");var Gv={id:"studio",label:"Studio",
useRows:bC};var Fv=[Rv,Pv,Tv,Cv,Gv,Mv];var xC=[["↑↓","Move",(e,t,n)=>e.length+(t?1:0)>(n?0:1)],["←→","Change",e=>e.some(t=>t.change)],["↵","Open",e=>e.some(t=>t.open??t.screen)],["↵",e=>e.find(t=>t.pick).verb,e=>e.some(t=>t.pick)],
["Esc","Back",()=>!0]];function zv(e,t=!1,n=!1){return xC.filter(([,,r])=>r(e,t,n)).map(([r,s])=>[r,typeof s=="function"?s(e):s])}o(zv,"footHints");function yC({row:e}){let t=e.tone?`cs-opt-${e.tone}`:
void 0;if(e.pick&&typeof e.picked=="boolean")return a("span",{className:e.picked?"cs-opt-picked":"cs-opt-dim",children:e.picked?`✓ ${e.value}`:e.value});if(e.open){let r=o(s=>{s.stopPropagation(),e.
open()},"open");return f("span",{className:t,children:[e.value,a("button",{"aria-label":e.value||e.label,onClick:r,type:"button",children:"▶︎"})]})}if(!e.change)return a("span",{className:t,children:e.
value});let n=o((r,s,i)=>a("button",{"aria-label":`${i} ${e.label}`,onClick:o(l=>{l.stopPropagation(),e.change(r)},"onClick"),type:"button",children:s}),"step");return f("span",{className:t,children:[
n(-1,"◀︎","Previous"),e.value,n(1,"▶︎","Next")]})}o(yC,"Value");var Lv=o(e=>t=>e.includes(t.key)&&t.preventDefault(),"cancel");function jv({rows:e,at:t,onPoint:n,onHover:r,onLeave:s}){let i=G(
null);return ue(()=>{let l=i.current,c=l?.querySelector(".on");c&&c.offsetTop<l.scrollTop?l.scrollTop=c.offsetTop:c&&c.offsetTop+c.offsetHeight>l.scrollTop+l.clientHeight&&(l.scrollTop=c.offsetTop+c.offsetHeight-
l.clientHeight)},[t,e[t]?.note]),a("div",{className:"cs-opt-list",ref:i,role:"list",children:e.flatMap((l,c)=>[l.gap?a("div",{className:"cs-opt-gap"},`${l.id}-gap`):null,f("div",{"aria-current":c===t||
void 0,className:["cs-opt-row",l.pick?"pick":"",c===t?"on":""].filter(Boolean).join(" "),onClick:o(()=>{n(c),l.pick?l.pick():l.screen&&l.open()},"onClick"),onKeyDown:c===t?void 0:Lv(["Enter"," "]),onKeyUp:c===
t?void 0:Lv([" "]),onPointerMove:o(d=>d.pointerType==="mouse"&&c!==t&&r(c,d.currentTarget),"onPointerMove"),onPointerLeave:o(d=>d.pointerType==="mouse"&&c===t&&s(d.currentTarget),"onPointerLeave"),role:"\
listitem",title:l.title,children:[a("i",{children:"▶︎"}),f("b",{children:[l.label,l.note&&a("small",{children:l.note})]}),a(yC,{row:l})]},l.id)])})}o(jv,"OptionRows");var Rc=-1;function wC(e,t,n){let r=e.findIndex(s=>s.id===t);return e[(r+n+e.length)%e.length].id}o(wC,"nextTab");function vC({view:e,ctx:t,studio:n,bar:r,at:s,setAt:i,lit:l,setLit:c,keys:d,onTab:p,onBack:u,
onOpen:h,onRun:m,onHover:g,onLeave:b}){let{rows:y,beside:x,below:K,dialog:w,start:k=0}=e.useRows({ctx:t,studio:n,back:u}),A=y.filter(Boolean).map((S,_)=>{let R=S.screen?()=>h(S.screen):S.open,P=S.change&&
(M=>{T(_),S.change(M)});return{...S,change:P,open:R&&(()=>{T(_),R(),m()})}}),v=p?s:s==null?k:Math.max(0,A.findIndex(S=>S.id===s)),N=A[v],T=o(S=>{i(p?S:A[S]?.id),c(!0)},"point"),C=o(S=>Math.max(p?Rc:0,
Math.min(A.length-1,v+S)),"next"),E=o(S=>C(S)!==v&&T(C(S)),"move");return d.current=(S,_)=>{if(S==="Escape")u();else if(l)if(S==="ArrowUp")E(-1);else if(S==="ArrowDown")E(1);else if(S==="ArrowLeft"||S===
"ArrowRight"){let R=S==="ArrowLeft"?-1:1;v===Rc?p(R):N?.change?.(R)}else if(S==="Enter"&&_)(N?.pick??N?.open)?.();else return!1;else return S==="ArrowUp"||S==="ArrowDown";return!0},[f("div",{className:"\
cs-opt-main",inert:!!w||void 0,children:[r,f("div",{className:x?"cs-opt-body aside":"cs-opt-body",role:p?"tabpanel":void 0,children:[a(jv,{at:l?v:null,onHover:o((S,_)=>{T(S),g(_)},"onHover"),onLeave:o(
S=>{c(!1),b(S)},"onLeave"),onPoint:T,rows:A}),x&&a("div",{className:"cs-opt-aside",children:x}),K]}),a("div",{className:"cs-opt-foot",children:zv(A,!!p,!l).map(([S,_])=>f("span",{children:[a("kbd",{children:S}),
_]},_))})]},"main"),w&&a("div",{className:"cs-opt-dlg-slot",onKeyDown:o(S=>S.stopPropagation(),"onKeyDown"),children:w},"dialog")]}o(vC,"OptionsBody");function AC({screens:e}){if(!e.length)return a("h\
2",{children:"Options"});let t=["Options",...e.map(n=>n.title)];return f("h2",{children:[a("em",{children:`${t.slice(0,-1).join(" › ")} › `}),t.at(-1)]})}o(AC,"Title");function Uv({ctx:e,studio:t,
onClose:n,tabs:r=Fv}){let[s,i]=B(r[0].id),[l,c]=B(0),[{screens:d,lit:p},u]=B({screens:[],lit:!1}),h=G(null),m=G(null),g=G(!1),b=G(!1),y=G(null),x=r.find(E=>E.id===s),K=d.at(-1);D(()=>h.current?.focus?.(
{preventScroll:!0}),[d.length]);let w=o((E,S)=>{i(E),c(S),k(!1)},"pick"),k=o(E=>u(S=>({...S,lit:E})),"setLit"),A=o(E=>u(S=>({...S,screens:E(S.screens)})),"setScreens"),v=o(E=>{let S=!g.current;u(_=>{let R=E(
_.screens);return R===_.screens?_:{screens:R,lit:S}})},"turn"),N=o(E=>{w(E,Rc),h.current?.focus?.({preventScroll:!0})},"switchTab"),T=K?{at:K.at,onBack:o(()=>v(E=>E.at(-1)?.key===K.key?E.slice(0,-1):E),
"onBack"),setAt:o(E=>A(S=>[...S.slice(0,-1),{...S.at(-1),at:E}]),"setAt"),view:K}:{at:l,onBack:n,onTab:o(E=>N(wC(r,s,E)),"onTab"),setAt:c,view:x};return a("div",{className:"cs-opt",children:f("section",
{"aria-label":"Options",className:"cs-opt-box",onClickCapture:o(E=>{g.current=E.detail>0},"onClickCapture"),onFocus:o(E=>{y.current=b.current?E.target:null},"onFocus"),onKeyDown:o(E=>{g.current=!1,b.current=
!1,!(E.metaKey||E.ctrlKey||E.altKey||E.shiftKey)&&m.current?.(E.key,E.target===E.currentTarget)&&(k(!0),E.preventDefault(),E.stopPropagation(),E.key.startsWith("Arrow")&&h.current?.focus?.({preventScroll:!0}))},
"press"),onPointerDown:o(()=>{b.current=!0},"onPointerDown"),ref:h,tabIndex:-1,children:[a(AC,{screens:d}),a(vC,{...T,bar:K?a("div",{className:"cs-opt-gap"}):a("div",{"aria-label":"Options tabs",className:p&&
l===Rc?"cs-opt-tabs at":"cs-opt-tabs",role:"tablist",children:r.map(E=>a("button",{"aria-selected":E.id===s,onClick:o(()=>w(E.id,0),"onClick"),role:"tab",type:"button",children:E.label},E.id))}),ctx:e,
keys:m,lit:p,onHover:o(E=>{let S=h.current?.querySelector("button:focus");S&&!E.contains(S)&&h.current.focus({preventScroll:!0})},"onHover"),onLeave:o(E=>{let S=E.ownerDocument.activeElement;S===y.current&&
E.contains(S)&&h.current.focus({preventScroll:!0})},"onLeave"),onRun:o(()=>h.current?.focus?.({preventScroll:!0}),"onRun"),onOpen:o(E=>v(S=>[...S,{...E,at:null,key:Symbol(E.title)}]),"onOpen"),setLit:k,
studio:t},K?d.map(E=>E.title).join("/"):s)]})})}o(Uv,"OptionsMenu");function kC(e,t){let n=$e(e,`tab:${t.id}`);return typeof n=="string"&&n?n:t.tabs[0]?.id??null}o(kC,"storedTab");function SC({page:e,shell:t}){let[n,r]=B(()=>kC(t.ctx,e)),s=e.tabs.find(l=>l.id===n)??e.
tabs[0],i=o(l=>{r(l),Ne(t.ctx,`tab:${e.id}`,l)},"pick");return[s?a("div",{"aria-label":`${e.label} tabs`,className:"cs-tabs",role:"tablist",children:e.tabs.map(l=>a("button",{"aria-selected":l.id===s.
id,className:l.id===s.id?"on":"",onClick:o(()=>i(l.id),"onClick"),role:"tab",type:"button",children:l.label},l.id))},"tabs"):null,e.Page?a(e.Page,{shell:t,tab:s?.id??null},"page"):null,s?f("div",{className:"\
cs-tab-body",role:"tabpanel",children:[a(s.Page,{shell:t},s.id)]},"tab"):null]}o(SC,"TabbedPage");function Wv({page:e,shell:t}){return Array.isArray(e.tabs)?a(SC,{page:e,shell:t}):a(e.Page,{shell:t})}
o(Wv,"PageView");var EC=fe(null),Tc="emulatorGame";function $v(e){let t=$e(e,Tc);return typeof t=="string"&&t?t:null}o($v,"pickedGame");function qv({frameRef:e,target:t,profile:n,selection:r,game:s}){let i=G(null),l=i.
current,c=l&&l.frame===e?.current&&l.target===t&&l.selection===r;return ue(()=>{let d=e?.current;d&&s&&s.id===r.id?i.current={frame:d,target:t,profile:n,selection:r,game:s}:(!d||!c)&&(i.current=null)}),
s??(c&&l.profile!==n?l.game:null)}o(qv,"useMountedGame");function Gi(e,t){let n=t?.route??null,r=n?.connectionId??e.connectionId,s=n?t.profile:e.profile;return{route:n,connection:r,key:JSON.stringify(
[r,s]),viaProfile:n?s:null}}o(Gi,"playerBackend");var Mc=o((e,t)=>e.key===t.key&&e.viaProfile===t.viaProfile,"sameMetadataBackend");function Hv({backend:e,canOpenPlayer:t,status:n,page:r,buildPlayer:s}){
let i=De(),l=G(null),c=G(!1),d=G(null),p=Oe(),u=dt().selection,h=Gi(p,u),m=n.data?.routeRevision??0,g=e==="ok",b=g&&t()&&pn(p,h.route,m),y=g||e==="checking",x=l.current,K=x&&pn(x.owner,x.route,x.revision),
w=K&&x.key===h.key,k=w||K&&x.owner===p&&x.connection===h.connection&&!!x.route!=!!h.route,A=K&&(y&&x.owner===p||(u?.route?w:p.connectionId===x.owner.connectionId&&(x.route||p.profile===x.owner.profile))),
v=b?{...h,owner:p,revision:m,frameKey:k?x.frameKey:JSON.stringify([h.key,m]),token:w?x.token:{}}:(y||e==="failed")&&A?x:null,N=b;ue(()=>(l.current=v,c.current=N,()=>{c.current=!1}),[v,N]);let T=ee(Ft),
C=T==="page",E=G(null),S=ee(s?.mountedGame??EC),_=!N&&!!(v&&C&&E.current),R=!N&&!!(v&&r==="build"&&s&&(S||d.current===s));ue(()=>{d.current=R?s:null},[R,s]);let P=o(()=>!!(v&&p===Oe()&&l.current?.token===
v.token&&pn(v.owner,v.route,v.revision)),"stillCurrent"),M=o(()=>Gi(p,dt().selection).key===v.key,"onServingBackend"),O=o(()=>c.current&&P()&&t()&&M(),"canUseBackend"),F=o(()=>{if(!P()||!Mc(v,l.current))
return!1;let H=I.state.focusedSessionId.get()??null,q=i.getQueryData([...un,H,p.profile,p.connectionId]);return q?.routeVisit!==p.stamp||Mc(v,Gi(p,q.doctorTarget))},"metadataCurrent");return{liveOwner:T,
pageLive:C,frameRef:E,buildFrame:S,retainingEmulator:_,retainingBuild:R,canUseBackend:O,actionsReady:N,canMovePlayer:o(()=>F()&&Mc(v,Gi(p,dt().selection)),"canMovePlayer"),readMetadata:o((H,q)=>Ms(H,F,
()=>q((re,J)=>{let V=Gi(p,dt().selection),oe=Mc(v,V)?V.route:v.route;return oe?I.requestProfile(oe,re,J):I.request(re,J)})),"readMetadata"),canHandoff:!!(v&&h.key===v.key),playerTarget:v?.frameKey??"n\
ull",gamesProfile:v?.viaProfile??null,metadataScope:v?.key??null}}o(Hv,"usePlayerContinuity");function Yv({enabled:e,showingGames:t,usingShelf:n,gamesProfile:r,metadataScope:s,readMetadata:i,selectedId:l}){let c=[W,"games",r,s],d=JSON.stringify(c),[p,u]=B(null);p&&e&&(p.scope!==d||p.id!==l)&&u(
null);let h=o(A=>({enabled:e&&A,refetchInterval:A?3e4:!1,refetchOnWindowFocus:A,staleTime:2e3,retry:!1}),"rules"),m=Ae({...h(t),queryKey:[...c,"catalog"],queryFn:o(A=>i(A,v=>Hc(v,{catalog:!0})),"query\
Fn")}),g=Ae({...h(n&&!t),queryKey:c,queryFn:o(A=>i(A,Hc),"queryFn"),placeholderData:o(()=>m.data,"placeholderData")}),b=!m.data&&g.data?{...m,data:g.data}:m,y=Array.isArray(g.data?.games)?g.data.games:
[],x=(g.data??m.data)?.demo,K={...Hi,...x&&typeof x=="object"?x:{},id:vt},w=p?.scope===d&&p.id===l?m.data?.games.find(A=>A.id===l):null;return{games:g,demo:K,gameList:y,shelf:t?b:g,catalogPick:w,seedPlay:o(
A=>u({id:A,scope:d}),"seedPlay")}}o(Yv,"useGamesShelf");function Qv({emulator:e,inline:t,refetchBuild:n,refetchShelf:r,isCurrentGateway:s}){let i=De();D(()=>Eo("games.removed",l=>{let c={queryKey:[W,"games"]},d=o(p=>p.queryKey.at(-1)==="catalog"&&p.state.data===
void 0,"firstCatalog");i.cancelQueries({...c,predicate:d}),i.invalidateQueries(c),i.invalidateQueries({queryKey:[W,"gameBuildStatus"]}),!(!l?.id||!s())&&(l.id===t?r?.():l.id===e&&n?.())}),[i,e,t,n,r,s])}
o(Qv,"useRemovedGames");function Vv(e){return new Promise(t=>{try{let n=new Image;n.onload=()=>{try{let r=document.createElement("canvas");r.width=160,r.height=144;let s=r.getContext("2d");s.imageSmoothingEnabled=!1,s.drawImage(
n,0,0,160,144);let i=s.getImageData(0,0,160,144).data,l=!1;for(let c=4;c<i.length&&!l;c+=4)l=i[c]!==i[0]||i[c+1]!==i[1]||i[c+2]!==i[2];t(l?r.toDataURL("image/png"):"")}catch{t("")}},n.onerror=()=>t(""),
n.src=e}catch{t("")}})}o(Vv,"shrinkFrame");function Jv({ctx:e,frameRef:t,frameKey:n,gameId:r,playing:s,snap:i,canUseBackend:l}){let[c,d]=B(null),p=G(null),u=G(new Set),h=De();return ue(()=>{if(!r||!s||!c||c.frame!==t.current||c.key!==n||u.current.
has(r))return;(p.current?.loaded!==c||p.current.gameId!==r)&&(p.current={gameId:r,loaded:c,attempts:0});let m=p.current,g=0,b,y=o(w=>w===g&&!document.hidden&&c.frame===t.current&&l(),"current"),x=o(async w=>{
if(!y(w))return;let k=await i(),A=y(w)?await Vv(k):"";if(y(w)){if(!A){m.attempts+=1,K();return}u.current.add(r);try{await ut(hm,{id:r,png:A}),h.invalidateQueries({queryKey:[W,"games"]})}catch(v){console.
warn("[hermretro] title screen not saved:",me(v).message)}}},"capture"),K=o(()=>{let w=++g;b?.(),y(w)&&m.attempts<4&&!u.current.has(r)&&(b=e.setTimeout(()=>{x(w)},m.attempts?5e3:3e3))},"schedule");return document.
addEventListener("visibilitychange",K),K(),()=>{g+=1,b?.(),document.removeEventListener("visibilitychange",K)}},[e,t,n,r,c,s,h,i]),m=>{m.currentTarget===t.current&&d({frame:m.currentTarget,key:n})}}o(
Jv,"useTitleScreen");function Xv({actionsReady:e,buildFrame:t,canOpenPlayer:n,canUseBackend:r,ctx:s,frameRef:i,gated:l,gamesProfile:c,go:d,isCurrentGateway:p,liveOwner:u,metadataScope:h,optionsOpen:m,page:g,pageLive:b,playerTarget:y,
readMetadata:x,retainingBuild:K,retainingEmulator:w,running:k}){let A=g==="emulator",[v,N]=B(()=>({id:$v(s),reload:0})),[T,C]=B(!1),[E,S]=B(null),[_,R]=B(!1),P=!!(v.id&&v.id!==vt),M=e&&P,O=Ae({queryKey:[
W,"gameBuildStatus",c,v.id,h],queryFn:o(se=>x(se,ce=>Ul(ce,v.id)),"queryFn"),enabled:M,refetchInterval:M&&A&&b?5e3:!1,refetchOnWindowFocus:A&&b,retry:!1}),F=O.data?.game,{games:U,shelf:j,demo:H,gameList:q,
catalogPick:re,seedPlay:J}=Yv({enabled:e,showingGames:g==="games",usingShelf:g==="games"||g==="build"||m,gamesProfile:c,metadataScope:h,readMetadata:x,selectedId:v.id});Qv({emulator:w?v.id:null,inline:K?
t:null,refetchBuild:O.refetch,refetchShelf:U.refetch,isCurrentGateway:p});let V=j.isError?Je(j.error,"list your games"):null,oe=q.find(se=>se.id===v.id),ie=O.data?.code==="NO_GAME"&&!O.isFetching&&!O.
isError,te=P&&(k||w)&&ie,Ce=te||v.id===vt||!v.id?H:F?{...re??oe,...F}:re??oe??null,Q=qv({frameRef:b?i:null,target:y,profile:c,selection:v,game:Ce}),$=Q?null:O.isError?Je(O.error,"read the game build"):
V;D(()=>{te&&(N(se=>({id:null,reload:se.reload})),Ne(s,Tc,null))},[te,v.id]),D(()=>{A&&Q&&C(!0)},[A,Q?.id]),D(()=>{A&&k&&u===null&&Lt("page")},[A,k,u]),D(()=>()=>fn("page"),[]);let{player:Z,opened:le}=is(
{id:Q?.id??null,reload:v.reload,game:F,queryFn:aa(Q?.id,()=>!!Ce&&n()),enabled:(k||w)&&T&&!!Q&&b,canRequest:e&&!!Ce,target:y}),ve=G(null),xe=os(O.isError?null:F,Z.data),Le=!!(b&&xe&&E!==xe),ye=k&&!l&&
(T||A),Me=(ye||w)&&b&&Q&&Z.data?.url&&!Z.isError&&!Z.data.error?`${le}:${Z.data.url}`:null,ge=!!(ye||Me)&&b&&A,Te=ir({ctx:s,frameKey:Me,frameRef:i,onAnnotate:o(se=>pl(s,Q,se,r),"onAnnotate"),visible:ge&&
!m}),Ve=o(()=>ul(s,Q,Te.snap,r),"ask"),We=O.isError?null:F,qe=ya(We,e&&A&&b),ct=e&&A&&b&&We?.id===Q?.id&&qe&&!qe.thumb?We?.id:null,ne=ge&&Te.frame.ready&&!Te.frame.paused,be=Jv({ctx:s,frameKey:Me,frameRef:i,
gameId:ct,playing:ne,snap:Te.snap,canUseBackend:r});return{ask:Ve,bridge:Te,capturesOpen:_,currentBuild:xe,frameKey:Me,game:Q,gameError:$,gameList:q,games:U,libraryError:V,onEmulator:A,onFrameLoad:be,
play:o(se=>{Mo("page",()=>{J(se),N(ce=>({id:se,reload:ce.reload+1})),Ne(s,Tc,se)}),d("emulator")},"play"),player:Z,playerVisible:ge,rebuilt:Le,selected:Ce,setCapturesOpen:R,setDismissed:S,setEmu:N,shelf:j,
showPlayerStage:ye,stageRef:ve}}o(Xv,"useStudioEmulator");var KC=["failed","running","done"];function Zv({reset:e}){return KC.includes(e.phase)&&[a("style",{children:vc},"style"),a(Sc,{reset:e},"dialog")]}o(Zv,"ResetRun");function e1({doctor:e,install:t,setPolling:n,studioActive:r,toolchainStep:s}){let i=t.data?.install?.state??null,l=!!t.data?.install?.elsewhere,c=G(l),d=t.data?.install?.finished_at??null,p=r&&i==="do\
ne"?`${t.data?.install?.run_id??""}@${d??""}`:null,u=G(null),h=G({fetching:!1,at:0,answerAt:0});D(()=>{let m=h.current;e.isFetching&&!m.fetching?m.at=Date.now():!e.isFetching&&m.fetching&&(m.answerAt=
m.at),m.fetching=!!e.isFetching},[e.isFetching]),D(()=>{let m=c.current;c.current=l,r&&m&&!l&&e.refetch?.()},[l,r]),D(()=>{if(!p||u.current===p)return;let m=Number(d)*1e3||0,g=h.current,b=g.answerAt||
Math.max(e.dataUpdatedAt??0,e.errorUpdatedAt??0),y=e.isFetching?g.at>=m:!!(e.data||e.isError)&&b>=m;u.current=p,(!m||!y)&&e.refetch?.()},[p,e.isFetching]),D(()=>{let m=s&&s.state!=="done"&&s.state!=="\
checking",g={fast:!!m,pollDoctor:!!m&&l};n(b=>b.fast===g.fast&&b.pollDoctor===g.pollDoctor?b:g)},[s?.state,l])}o(e1,"useInstallVerification");var t1=o(e=>[un[1],$r[1]].includes(e.queryKey[1]),"backendQuery");async function n1(e,t,n){if(!n())return;let r=Oe(),s=Km({rescan:!0}),i=o(()=>dt()===s,"current");if(await e.invalidateQueries({queryKey:[
W],predicate:t1,refetchType:"none"}),!i())return;let l=await t.refetch?.();if(i()){if(l?.isSuccess&&l.data?.ok&&l.data.doctorTarget){let{doctorTarget:c,routeRevision:d}=l.data,p=o(()=>i()&&pn(r,c.route,
d)&&$c(r,c),"routeCurrent");e.prefetchQuery(qc(l.data)),Qg(e,c,p)}e.invalidateQueries({queryKey:[W],predicate:o(c=>!t1(c)&&c.queryKey[1]!=="player","predicate")})}}o(n1,"refreshStudio");var NC=[["new","New"],["fixed","Fixed"]];function CC({release:e,dated:t}){let n=NC.map(([s,i])=>[s,i,e.notes.filter(l=>l.kind===s)]).filter(([,,s])=>s.length),r=e.date?new Date(e.date).toLocaleDateString(
void 0,{day:"numeric",month:"short"}):"";return f("section",{className:"cs-upd-rel",children:[t?f("div",{className:"cs-upd-relh",children:[a("b",{children:`v${e.version}`}),r?a("span",{children:r}):null]}):
null,...n.map(([s,i,l])=>f("div",{className:"cs-upd-grp",children:[a("span",{className:"cs-upd-tag","data-kind":s,children:i}),a("ul",{children:l.map((c,d)=>a("li",{children:c.text},d))})]},s))]})}o(CC,
"Release");function Fi({releases:e}){let t=(e??[]).filter(n=>n.notes?.length);return t.length?a("div",{className:"cs-upd-notes",children:t.map(n=>a(CC,{dated:t.length>1,release:n},n.version))}):null}o(
Fi,"ReleaseNotes");function Cn({title:e,accent:t=null,from:n=null,to:r=null,onClose:s=null}){return f("div",{className:"cs-upd-head",children:[a("p",{className:"cs-eyebrow",children:"hermretro"}),f("h2",{className:"cs-w\
ord",children:[e,t?a("span",{children:` ${t}`}):null]}),n&&r?f("div",{className:"cs-upd-ver",children:[n,a(L,{name:"arrow-right",size:12}),a("b",{children:r})]}):null,s?a("button",{"aria-label":"Close",
className:"cs-upd-x",onClick:s,type:"button",children:a(L,{name:"close",size:16})}):null]})}o(Cn,"UpdateHead");var Bn=o(({children:e})=>a("div",{className:"cs-upd-foot",children:e}),"UpdateFoot"),tr=o(
()=>a("span",{className:"cs-upd-fill"}),"Fill");function Li({text:e}){return e?f("p",{className:"cs-upd-wait",role:"status",children:[a(L,{name:"clock",size:13}),e]}):null}o(Li,"WaitLine");function Pc({
update:e}){return e.queued?a(z,{disabled:!0,size:"sm",variant:"default",children:"Waiting…"}):a(z,{disabled:!!e.blocked&&!e.queueable,onClick:e.start,size:"sm",variant:"default",children:"Update"})}
o(Pc,"UpdateButton");function r1({update:e}){let t=G(null),{card:n,later:r}=e,s=G(r);return s.current=r,D(()=>{if(!n)return;let i=o(c=>{t.current?.contains(c.target)||s.current()},"away"),l=o(c=>{c.key==="Escape"&&s.current()},
"escape");return window.addEventListener("pointerdown",i,!0),window.addEventListener("keydown",l,!0),()=>{window.removeEventListener("pointerdown",i,!0),window.removeEventListener("keydown",l,!0)}},[n]),
n?a("div",{className:"cs-upd-card",ref:t,children:a("div",{"aria-label":"hermretro update",className:"cs-upd-dlg",role:"dialog",children:[a(Cn,{accent:"ready",from:e.version,onClose:r,title:"Update",to:e.
latest},"h"),a(Fi,{releases:e.notes},"n"),a(Li,{text:e.blocked},"w"),a(Bn,{children:[a(z,{onClick:r,size:"sm",variant:"ghost",children:"Later"},"later"),a(tr,{},"fill"),a(Pc,{update:e},"go")]},"f")]})}):
null}o(r1,"UpdateCard");function BC({step:e,waiting:t}){let n=t?.length?kl.map((r,s)=>s===1?`Waiting for "${t[0]}" to finish building`:r):kl;return a("ol",{className:"cs-upd-steps",children:n.map((r,s)=>f("li",{"data-state":s<
e?"done":s===e?"now":"todo",children:[s<e?a(L,{name:"check",size:13}):s===e?a(L,{name:"loading",size:13,spinning:!0}):a("i",{}),r]},r))})}o(BC,"Steps");function RC({review:e}){let t=e.findings.length?
e.findings.slice(0,6).map(n=>`${String(n.severity??"").toUpperCase()}  ${n.file??""}:${n.line??""}  ${n.description||n.category||""}`):e.lines.slice(0,8);return t.length?a("pre",{className:"cs-upd-pre",
children:t.join(`
`)}):null}o(RC,"Findings");var _c=o((e,t="p")=>a("p",{className:"cs-upd-text",children:e},t),"p");function MC(e,t){let n={from:e.version,to:e.latest},r=a(z,{onClick:e.openPlugins,size:"sm",variant:"li\
nk",children:"Open Hermes Market → Plugins"},"plugins");switch(e.phase){case"updating":return[a(Cn,{title:"Updating",...n},"h"),a("div",{className:"cs-upd-bar",children:a("i",{style:{width:`${(e.step+
1)/kl.length*100}%`}})},"bar"),a(BC,{step:e.step,waiting:e.waiting},"s"),a(Bn,{children:a("span",{className:"cs-upd-note",children:"You can keep using Hermes."})},"f")];case"review":return[a(Cn,{title:"\
Review the new version",onClose:t,...n},"h"),f("div",{className:"cs-upd-body",children:[_c(e.review?.findings?.length?"Hermes's security check found something to look at before installing it. Nothing \
has changed yet.":"The new version adds to what hermretro can do in Hermes. Nothing has changed yet."),e.review?a(RC,{review:e.review},"f"):null]},"b"),a(Bn,{children:[a(z,{onClick:e.cancel,size:"sm",
variant:"ghost",children:"Cancel"},"no"),a(tr,{},"fill"),a(z,{disabled:!!e.blocked,onClick:e.agree,size:"sm",variant:"default",children:"Install anyway"},"yes")]},"f")];case"failed":return[a(Cn,{title:"\
Couldn't update",onClose:t},"h"),a("div",{className:"cs-upd-body",children:_c(`${e.error??"The update did not finish."} Nothing was changed${e.version?`; you are still on ${e.version}`:""}.`)},"b"),a(
Bn,{children:[r,a(tr,{},"fill"),a(z,{disabled:!!e.blocked,onClick:e.start,size:"sm",variant:"default",children:"Try again"},"again")]},"f")];case"partial":return[a(Cn,{title:"Almost there",onClose:t},
"h"),a("div",{className:"cs-upd-body",children:_c(`The new version is installed, but ${String(e.error??"its last steps did not finish").replace(/\.$/,"")}. Finish the update to load it everywhere.`)},
"b"),a(Li,{text:e.blocked},"w"),a(Bn,{children:[r,a(tr,{},"fill"),a(z,{disabled:!!e.blocked,onClick:e.finish,size:"sm",variant:"default",children:"Finish update"},"finish")]},"f")];case"restart":return[
a(Cn,{title:"Almost done",onClose:t},"h"),a("div",{className:"cs-upd-body",children:_c(`The new version is installed. ${e.restartAdvice} to finish loading it; until then hermretro keeps working.`)},"b"),
a(Bn,{children:[a(tr,{},"fill"),a(z,{onClick:t,size:"sm",variant:"default",children:"Got it"},"ok")]},"f")];case"done":return[a(Cn,{title:"You’re on",accent:e.version,onClose:t},"h"),a(Fi,{releases:e.
installedNotes},"n"),a(Bn,{children:[f("span",{className:"cs-upd-ok",children:[a(L,{name:"check",size:13}),"Ready to use"]},"ok"),a(tr,{},"fill"),a(z,{onClick:t,size:"sm",variant:"default",children:"D\
one"},"done")]},"f")];default:return[a(Cn,{title:"A new version",accent:"is ready",onClose:t,...n},"h"),a(Fi,{releases:e.notes},"n"),e.notes.length?null:f(z,{className:"cs-upd-link",onClick:e.whatsNew,
size:"sm",variant:"link",children:["What's new",a(L,{name:"link-external",size:12})]},"new"),a(Li,{text:e.blocked},"w"),a(Bn,{children:[a(z,{onClick:e.queued?e.cancel:t,size:"sm",variant:"ghost",children:e.
queued?"Cancel":"Later"},"later"),a(tr,{},"fill"),a(Pc,{update:e},"go")]},"f")]}}o(MC,"content");var TC='button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';function o1({
update:e}){let{open:t,phase:n,setOpen:r}=e,s=n!=="updating",i=o(()=>r(!1),"close"),l=G(null),c=t&&!(n==="idle"&&!e.ready);return D(()=>{if(!c)return;let d=document.activeElement,p=o(()=>[...l.current?.
querySelectorAll(TC)??[]],"inside");(p()[0]??l.current)?.focus();let u=o(h=>{if(h.key!=="Tab")return;let m=p();if(!m.length){h.preventDefault();return}let g=m.indexOf(document.activeElement),b=h.shiftKey?
g<=0?m.length-1:g-1:g===-1||g===m.length-1?0:g+1;h.preventDefault(),m[b].focus()},"tab");return window.addEventListener("keydown",u,!0),()=>{window.removeEventListener("keydown",u,!0),d?.focus?.()}},[
c]),D(()=>{if(!c||!s)return;let d=o(p=>{p.key==="Escape"&&r(!1)},"escape");return window.addEventListener("keydown",d,!0),()=>window.removeEventListener("keydown",d,!0)},[c,s]),c?a("div",{className:"c\
s-upd-scrim",onPointerDown:o(d=>{s&&d.target===d.currentTarget&&i()},"onPointerDown"),children:a("div",{"aria-label":"hermretro update","aria-modal":"true",className:"cs-upd-dlg",ref:l,role:"dialog",tabIndex:-1,
children:MC(e,s?i:null)})}):null}o(o1,"UpdateDialog");function s1({maintain:e,running:t,ready:n,revision:r,enabled:s,blocked:i,busy:l,phase:c,sampledAt:d,confirmInstallIdle:p,queryClient:u}){let h=G(null),[m,g]=B(0);return D(()=>{!e||!t||!n||!r||!s||i||l.
current||c!=="idle"||h.current===r||(h.current=r,l.current=!0,Jt(!0),(async()=>{let b=null;try{if(await p()){h.current=null;return}b=[W,"status"];let y=await e("maintain",{revision:r},315e3);b=["updat\
ed","current"].includes(y.result)?[W]:null}catch{h.current=null}finally{l.current=!1,Jt(!1),g(y=>y+1),b&&u.invalidateQueries({queryKey:b})}})())},[t,n,r,d,i,c,e,s]),m}o(s1,"useMaintenance");function i1(e){let t=/^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(e??"").trim());return t?t.slice(1).map(Number):null}o(i1,"parts");function a1(e,t){let[n,r]=[i1(e),i1(t)];if(!n||!r)return!1;let s=n.findIndex(
(i,l)=>i!==r[l]);return s!==-1&&n[s]>r[s]}o(a1,"isNewer");function wu(e,t,n=null){return(Array.isArray(e)?e:[]).filter(r=>a1(r.version,t)&&(!n||!a1(r.version,n)))}o(wu,"releasesBetween");var Ic=30*6e4,PC=15*6e4,_C=5e3,IC=o(e=>`The game tools are being installed. You can ${e} when that finishes.`,"installingSentence"),l1="updateLater";function vu(e){let t=$e(e,rn);return t&&typeof t=="\
object"?t:null}o(vu,"pendingUpdate");function DC(e){let t=$e(e,Nr);return t&&Ne(e,Nr,null),t&&Date.now()-Number(t.at??0)<PC?t:null}o(DC,"takeMarker");function OC(e,t){return t?"The game tools are bein\
g installed. The update starts as soon as that finishes.":e.length===1?`"${e[0]}" is building. The update starts as soon as it finishes.`:`Games are being built in ${e.length} chats. The update starts\
 as soon as they finish.`}o(OC,"queuedSentence");var Au={hermes:"Restart Hermes",app:"Quit and reopen Hermes"};function c1({ctx:e,status:t,running:n,installing:r=!1,installError:s=null,confirmInstallIdle:i,
maintain:l}){let c=De(),d=t.data?.plugin?.installed_in??null,p=d&&!d.linked?d.profile??null:null,u=t.data?.plugin?.version??null,h=Ae({queryKey:[W,"plugin-update",p],queryFn:o(async()=>{let Q=await xp(
d);return Q?{target:Q,row:Kx(await Qt(Q,"plugins.manage",{action:"list"},6e4))}:{target:null,row:null}},"queryFn"),enabled:n&&!!p,refetchInterval:Ic,staleTime:Ic/2,refetchOnWindowFocus:!1,retry:!1}),m=Ae(
{queryKey:[W,"releases"],queryFn:o(async()=>(await It(wm,{},3e4)).data,"queryFn"),enabled:n&&!!p,refetchInterval:Ic,staleTime:Ic/2,refetchOnWindowFocus:!1,retry:!1}),[g,b]=B(()=>{let Q=DC(e);if(Q)return{
phase:Q.restart?"restart":"done",step:0,announce:!!Q.restart,restartFor:"hermes",from:Q.from??null};let $=vu(e);return $?{phase:"partial",step:0,error:$.error??null}:{phase:"idle",step:0}}),[y,x]=B(()=>g.
phase==="done"),[K,w]=B(()=>$e(e,l1)),k=!!t.data?.restart_needed,A=G(!1),v=G({tried:!1,after:-1}),N=!!(t.data?.profile?.is_studio||t.data?.profile?.studio?.exists);D(()=>{g.announce&&I.notify({kind:"w\
arning",message:`hermretro was updated. ${Au.hermes} to finish loading it.`})},[]);let T=h.data?.row??null,C=h.data?.target??null,E=m.data?.ok?m.data.releases:[],S=wu(E,u),_=S[0]?.version??null,R=!!C&&
(T?.update_available===!0||S.length>0&&!!T&&!T.pinned_sha),P=T?.update_target??null,M=!!(K&&(_&&K.version===_||P&&K.target===P||!_&&!P&&K.version===null)),O=n&&k&&!!d&&!d.linked,F=Ae({queryKey:[W,"upd\
ate-busy"],queryFn:o(async()=>on(await Sl(N)),"queryFn"),enabled:n&&(R&&g.phase==="idle"||g.phase==="partial"||O),refetchInterval:_C,retry:!1}),U=g.raced&&(F.dataUpdatedAt??0)>g.racedAt,j=!U&&g.raced||
(Array.isArray(F.data)?F.data:[]);D(()=>{U&&b(Q=>({...Q,raced:void 0,racedAt:void 0}))},[U]);let H=o(Q=>r?IC(Q):s||(j.length?ms(j,Q):null),"blockedFor"),q=H("update"),re=s1({maintain:l,running:n,ready:R,
revision:P??_,blocked:q,busy:A,phase:g.phase,enabled:!k&&t.data?.auto_update&&!d?.linked&&!T?.pinned_sha&&Array.isArray(F.data),sampledAt:F.dataUpdatedAt,confirmInstallIdle:i,queryClient:c}),J=o(()=>{
let Q={version:_,target:P};w(Q),Ne(e,l1,Q)},"later"),V=o(async(Q={})=>{if(A.current||!C)return;if(x(!0),q){s||b(ve=>({...ve,queued:Q}));return}A.current=!0,Jt(!0),b({phase:"updating",step:0});let $=!!vu(
e),Z;try{let ve=null;try{ve=await Sl(N)}catch(xe){Z={kind:"failed",error:`Could not reach the hermretro profile (${String(xe?.message??xe)})`}}Z??=await Kl({install:C,studio:ve,options:Q,resume:$,busy:o(
()=>on(ve),"busy"),confirmInstallIdle:i,onStep:o(xe=>b(Le=>({...Le,step:xe})),"onStep"),onWaiting:o(xe=>b(Le=>({...Le,waiting:xe})),"onWaiting"),installed:o(()=>Ne(e,rn,{at:Date.now(),error:null}),"in\
stalled"),refused:o(()=>Ne(e,rn,null),"refused"),remember:o(xe=>{Ne(e,rn,null),Ne(e,Nr,{...xe,from:u})},"remember")})}finally{A.current=!1,Jt(!1)}c.invalidateQueries({queryKey:[W]}),Z.kind==="partial"||
vu(e)&&["failed","blocked"].includes(Z.kind)?(Ne(e,rn,{at:Date.now(),error:Z.error??null}),b({phase:"partial",step:0,error:Z.error??null})):Z.kind==="updated"?b({phase:Z.restart||!Z.pageRefreshed?"res\
tart":"done",step:2,restartFor:Z.restart?"hermes":"app",from:u}):Z.kind==="current"?(b({phase:"idle",step:0}),x(!1),J(),I.notify({kind:"success",message:"hermretro is already up to date."})):Z.kind===
"busy"?b(ve=>({phase:$?"partial":"idle",step:0,error:$?ve.error??null:null,queued:$?!1:Q,raced:Z.chats,racedAt:F.dataUpdatedAt??0})):Z.kind==="review"?b({phase:"review",step:0,review:Z}):b({phase:"fai\
led",step:0,error:Z.error})},"start"),oe=o(async()=>{if(A.current)return;A.current=!0,Jt(!0),b({phase:"updating",step:1});let Q;try{let $=null;try{let le=Oe();$=await Sl(N)??{...le.discovery.selection,
owner:le}}catch(le){Q={kind:"failed",error:`Could not reach the hermretro profile (${String(le?.message??le)})`}}let Z=await xp(d);!Q&&!Z&&p&&p!==Ke&&(Q={kind:"failed",error:`Could not reach the ${p} \
profile, where hermretro is installed`}),Q??=await Nl({install:Z,studio:$,busy:o(()=>on($),"busy"),confirmInstallIdle:i,loadedNow:o(()=>Ne(e,Nr,{result:"updated",restart:!1,at:Date.now(),from:u}),"loa\
dedNow")})}finally{A.current=!1,Jt(!1)}(Q.kind!=="reloaded"||!Q.pageRefreshed)&&Ne(e,Nr,null),Q.kind==="busy"?(v.current={tried:!1,after:Date.now()},b({phase:"idle",step:0})):Q.kind==="failed"?b({phase:"\
partial",step:0,error:Q.error,reloadOnly:!0}):b({phase:Q.kind==="reloaded"&&Q.pageRefreshed?"done":"restart",step:2,restartFor:Q.kind==="restart"?"hermes":"app",from:u}),c.invalidateQueries({queryKey:[
W]})},"reload"),ie=O&&["idle","failed"].includes(g.phase)&&Array.isArray(F.data)&&(F.dataUpdatedAt??0)>v.current.after&&!H("reload");D(()=>{k||(v.current={tried:!1,after:-1})},[k]),D(()=>{ie&&!v.current.
tried&&!A.current&&(v.current={...v.current,tried:!0},oe())},[ie,re]),D(()=>{g.queued&&g.phase==="idle"&&!q&&!A.current&&V(g.queued)},[g.queued,g.phase,q]);let te=g.phase,Ce=o(()=>b(Q=>Q.phase==="done"?
{phase:"idle",step:0}:Q),"finished");return{visible:te!=="idle"||R,ready:R,card:R&&te==="idle"&&!g.queued&&!y&&!M,checked:!!T,linked:!!d?.linked,phase:te,step:g.step,blocked:g.queued&&q&&!s?OC(j,r):q,
queued:!!g.queued,queueable:!s,waiting:g.waiting??null,error:g.error??null,review:g.review??null,version:u,latest:_,notes:S,installedNotes:g.from?wu(E,g.from,u):E.filter(Q=>Q.version===u),restartAdvice:Au[g.
restartFor]??Au.hermes,open:y,setOpen:o(Q=>{x(Q),Q||Ce()},"setOpen"),start:o(()=>{V()},"start"),finish:o(()=>{g.reloadOnly?oe():V()},"finish"),agree:o(()=>{V(g.review?.retry??{})},"agree"),cancel:o(()=>{
b({phase:"idle",step:0}),x(!1)},"cancel"),later:J,whatsNew:o(()=>{e.os?.openExternal?.(ns.releases)},"whatsNew"),openPlugins:o(()=>I.navigate(Co),"openPlugins")}}o(c1,"usePluginUpdate");function ku(e,t,n=null){let r=e==="build";return{page:e,visit:t,buildSelection:r?n:null,buildPending:[],buildPlayer:r?Ym():null}}o(ku,"pageVisit");function d1({ctx:e}){let[t,n]=B({fast:!0,pollDoctor:!1}),
r=Ap(),s=Gm({...t,enabled:r.state==="ready"||r.state==="arrival"});return a(ai.Provider,{value:s.backend==="ok",children:a(ia.Provider,{value:s.canOpenPlayer,children:a(GC,{ctx:e,backendState:s,setPolling:n,
flow:r})})})}o(d1,"StudioPage");function GC({ctx:e,backendState:t,setPolling:n,flow:r}){let s=De(),[i,l]=fi(e),[c,d]=B(()=>{let ke=$e(e,"page","build");return ku(ov(ke)?ke:"build",0)}),p=c.page,{backend:u,
canOpenPlayer:h,doctor:m,gateway:g,isCurrentGateway:b,status:y,statusKey:x}=t,K=y.isFetching||m.isFetching,w=u==="ok",k=hi({backend:u,doctor:m,memory:i,status:y}),A=dt(),v=w?y.data.via_profile??null:null,
N=w?!v&&!!y.data.profile?.is_studio:null;ue(()=>{N!==null&&Cm(A,N)},[A,N]);let T=G(null);(T.current===null||y.data&&!y.isFetching)&&(T.current=ev(y.data));let C=sv(T.current),E=C.find(ke=>ke.id===p)??
C[0],S=E.id,_=ae(()=>S===p?c:ku(S,c.visit+1),[S,p,c]);ue(()=>{w&&_!==c&&d(ke=>ke===c?_:ke)},[w,_,c]);let{buildSelection:R,buildPending:P,buildPlayer:M,visit:O}=_,F=Se(ke=>{d(Ze=>Ze.page==="build"&&Ze.
visit===O?ke(Ze):Ze)},[O]),U=Se(ke=>{F(Ze=>Ze.buildSelection===ke?Ze:{...Ze,buildSelection:ke})},[F]),j=o(ke=>{F(Ze=>({...Ze,buildPending:ke(Ze.buildPending)}))},"changeBuildPending"),H=!!y.data?.hardware_enabled,
q=w&&(!!m.data||m.isError),re=r.state!=="ready"&&!r.reconciling,J=k.find(ke=>ke.id==="toolchain"),V=w&&J?.state==="todo",oe=r.state==="ready"&&w,ie=hp({ctx:e,enabled:oe,polling:oe&&V}),te=c1({ctx:e,installing:ie.
starting||ie.busy,installError:ie.updateBlock,confirmInstallIdle:ie.confirmIdle,maintain:r.request,running:oe,status:y}),Ce=to(w?ut:null);e1({doctor:m,install:ie,setPolling:n,studioActive:oe,toolchainStep:J});
let Q=o((ke,Ze=null)=>{if(!C.some(Lr=>Lr.id===ke))return;let ji=o(()=>{d(Lr=>ke===Lr.page&&Ze===null?Lr:ku(ke,Lr.visit+1,Ze)),Ne(e,"page",ke)},"visitPage");M&&(ke!==p||Ze!==null)?M.leave(ji):ji()},"go"),
$=G(Q);$.current=Q,D(()=>Fm((ke,Ze)=>$.current(ke,Ze)),[]),D(()=>{r.state==="arrival"&&$.current("build","new")},[r.state]);let Z=o(()=>n1(s,y,b),"refresh"),le=o(()=>{l({hardwareWanted:!0}),I.navigate(
No)},"setUpDevice"),ve=Hv({backend:u,canOpenPlayer:h,status:y,page:S,buildPlayer:M}),{pageLive:xe,frameRef:Le,readMetadata:ye,retainingBuild:Me,actionsReady:ge,canUseBackend:Te,canHandoff:Ve,canMovePlayer:We}=ve,
[qe,ct]=B(!1),ne=String(ee(ra).id),be=Ec(e),Pe=gp({canUseBackend:Te,ready:ge,scope:ve.metadataScope,onSignedIn:Z}),se=kp(e,Sp,la(y.data?.doctorTarget?.route??null,h)),ce=Xv({...ve,canOpenPlayer:h,ctx:e,
gated:re,go:Q,isCurrentGateway:b,optionsOpen:qe,page:S,running:w}),nt=Me||!w&&ce.playerVisible,Ie={ambientStudio:!!N,ctx:e,page:S,go:Q,refresh:Z,refreshing:K,backend:u,doctor:m,gateway:g,status:y,viaProfile:v,
install:ie,pluginUpdate:te,hardwareOn:H,setUpDevice:le,buildSelection:R,buildPending:P,buildPlayer:M,retainingBuild:Me,changeBuildPending:j,selectBuild:U,games:ce.shelf,gameList:ce.gameList,libraryError:ce.
libraryError,gamesChanged:o(()=>{s.invalidateQueries({queryKey:[W,"games"]})},"gamesChanged"),play:ce.play,player:{game:ce.game,gameError:ce.gameError,query:ce.player,focused:ce.bridge.focused,rebuilt:ce.
rebuilt,capturesOpen:ce.capturesOpen,ask:ce.ask,fullScreen:o(()=>{ce.stageRef.current?.requestFullscreen?.()?.catch?.(()=>{})},"fullScreen"),later:o(()=>ce.setDismissed(ce.currentBuild),"later"),reload:o(
()=>ce.setEmu(ke=>({id:ce.game.id,reload:ke.reload+1})),"reload"),refresh:o(()=>{Z(),ce.setEmu(ke=>({id:ke.id,reload:ke.reload+1}))},"refresh"),toggleCaptures:o(()=>ce.setCapturesOpen(ke=>!ke),"toggle\
Captures")}},we=!re&&(w||nt),Gt=w?null:a(Kv,{backend:u,gateway:g,onRefresh:Z,refreshing:K,status:y},"off"),Fr=we?a(kr.Provider,{value:{key:ve.playerTarget,actionsReady:ge,canUseBackend:Te},children:a(
Wv,{page:E,shell:Ie},S)},"page"):re?a(vp,{flow:r},"first-run"):Gt,Rt=re?"cs-fr-pad":we?E.pad??null:null,nr=w&&q&&!re?k.find(ke=>!ke.hardware&&!ke.complete):null,Es=we&&E.OverPlayer?a(E.OverPlayer,{shell:Ie},
"over"):null,zi=ce.showPlayerStage||ce.frameKey?xe?a(Ar,{ctx:e,frameKey:ce.frameKey,frameRef:Le,game:ce.game,gameError:ce.gameError,onLoad:ce.onFrameLoad,player:ce.player,ready:ce.bridge.frame.ready,stageRef:ce.
stageRef,visible:ce.playerVisible,over:Es},"player"):ce.onEmulator?a(ss,{onBring:o(()=>Lt("page"),"onBring"),where:"Playing beside the chat"},"player"):null:null;return a(Mu,{className:"h-full",style:{
height:"100%"},children:f("div",{className:"cs-page","data-page":S,"data-first-run-handoff":r.arrived||void 0,inert:r.reconciling||void 0,style:{visibility:r.reconciling?"hidden":void 0,"--cs-hermes":`\
url("${gv.hermes}")`,"--cs-cart":Ce?`url("${Ce.cart}")`:void 0},children:[a(rc,{},"style"),!re&&a(r1,{update:te},"update-card"),!re&&a(o1,{update:te},"update-dialog"),a(Zv,{reset:be},"reset-run"),re?null:
a(Ev,{nav:{page:S,playing:!!(zi&&ce.game&&ce.player.data?.url)},onGo:o(ke=>{ct(!1),Q(ke)},"onGo"),onRefresh:Z,options:{open:qe,toggle:o(()=>ct(ke=>!ke),"toggle")},pages:C,update:te,viaProfile:v},"nav"),
f("div",{className:["cs-pad",Rt,!re&&qe?"cs-opt-open":null].filter(Boolean).join(" "),children:[a(vv,{ctx:e},"background"),!re&&qe?a(Uv,{ctx:e,onClose:o(()=>ct(!1),"onClose"),studio:{games:ce.gameList,
read:ye,ready:ge,scope:ve.metadataScope,status:y.data,statusKey:x,steps:k,updateSetup:l,deviceSoftware:se,reset:be}},ne):null,nr?a(bp,{step:nr,profile:y.data?.profile,signIn:Pe},"repair"):null,Fr,re?null:
zi,!re&&Rt&&Ve&&ce.selected&&E.BelowPlayer?a(E.BelowPlayer,{shell:Ie,canMovePlayer:We},"side"):null,!re&&nt?Gt:null,Rt?null:a(Kg,{ctx:e},"foot")]},"pad")]})})}o(GC,"StudioContents");var Jne={id:W,name:"hermretro",register(e){Om(e),iv(e),e.registerSettingsPage?.({id:"settings",title:"hermretro",icon:"game",render:o(()=>a(fv,{ctx:e}),"render")}),e.registerMany([{id:"page",area:Bu,data:{
path:Ko},render:o(()=>a(d1,{ctx:e}),"render")},{id:"nav",area:Pu,order:60,data:{codicon:"game",label:"HermRetro",path:Ko}},{id:"open",area:Cu,data:{id:`${W}.open`,label:"hermretro: Open",keywords:["ch\
romatic","modretro","game boy","gbc","gb studio","rom","cartridge"],run:o(()=>I.navigate(Ko),"run")}}])}};export{Jne as default};
