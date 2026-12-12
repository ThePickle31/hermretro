/**
 * hermretro — Hermes Desktop half. GENERATED FILE, do not edit.
 * Source: page/ (one folder per page). Rebuild: node tools/bundle/bundle.mjs
 * Minified ESM (functions and classes keep their names); imports only @hermes/plugin-sdk, react and react/jsx-runtime.
 * Shows provider logos from art/providers/, asked of the backend and not embedded: each belongs to its company, is
 * used only to name its provider and is not covered by the MIT licence; its source is in page/shared/art/providers/index.js.
 * build: esbuild 0.28.2
 * sources: sha256 c0e50f30b98f882d7a2624e127135b8af9b8a22f4b90d7ffbd6896a763e7ac14
 * body: sha256 0a2ba3da461ce5eb4cd4c22da5cba6de2b667a5801712b5f9f2c15ad2d669516
 */
var uk=Object.defineProperty;var o=(e,t)=>uk(e,"name",{value:t,configurable:!0});import{atom as he,Button as U,Codicon as F,CopyButton as Do,Dialog as yt,DialogContent as wt,DialogFooter as _t,DialogHeader as dt,DialogTitle as pt,host as D,Input as ua,ListRow as dm,MessageTextContent as Ys,
PALETTE_AREA as pm,randomUuid as no,ROUTES_AREA as um,SandboxedFrame as mm,ScrollArea as fm,SegmentedControl as hm,SIDEBAR_NAV_AREA as gm,Tip as vt,useQuery as Ke,useQueryClient as Le,useTheme as bm,useValue as se}from"@hermes/plugin-sdk";
import{createContext as It,createElement as i2,memo as hr,useCallback as Pe,useContext as ze,useEffect as I,useId as ma,useLayoutEffect as fe,useMemo as ue,useRef as G,useState as N,useSyncExternalStore as xm}from"react";
import{Fragment as Ze,jsx as a,jsxs as m}from"react/jsx-runtime";function mk(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown page event "${r}": declare it in the owning page's index.js (events: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`page event "${r}" is declared by both ${e.get(r).owner} and ${s}: one page owns each event`);e.set(r,{owner:s,doc:i})},declared:o(()=>new Map(e),"declared"),on(r,s){n(r);let i=t.
get(r)??new Set;return t.set(r,i),i.add(s),()=>i.delete(s)},emit(r,s){n(r);for(let i of[...t.get(r)??[]])try{i(s)}catch(l){console.error(`[hermretro] a listener of "${r}" failed:`,l)}}}}o(mk,"createEv\
ents");var Qs=mk(),Oo=o((e,t)=>Qs.on(e,t),"on"),On=o((e,t)=>Qs.emit(e,t),"emit");function hn(){let e;function t(n){for(let r of n.splice(0))try{r()}catch{}}return o(t,"stopAll"),(n,r)=>{let s=e,i=[];e=
i,s&&t(s);let l=o(()=>e===i,"active");return n.onDispose?.(()=>{l()&&(e=null,t(i),r?.())}),{active:l,add(c){typeof c=="function"&&i.push(c)}}}}o(hn,"createRegistration");var W="hermretro",Go="/hermretro",At="demo",fa={id:At,title:"Hello Color",kind:"gbdk",note:"ModRetro example"},Be="hermretro",ym=`hermes plugins enable ${W}`,Lo=`/settings?tab=plugins&agent=${W}&profi\
le=${Be}`,ha="/settings?tab=providers",Fo=`/capabilities?tab=plugins&plugin=${W}`,we="HermRetro";function ga(e="accounts",t=Be,n){let r=new URLSearchParams({panel:"settings",full:"1",tab:"agent:provid\
ers",agentProfile:t,pview:e});return n&&n!=="local"&&r.set("connection",n),"/settings?"+r}o(ga,"providerSettings");var ge=Object.freeze({asset:`plugin.${W}.asset`,asset_info:`plugin.${W}.asset_info`,asset_restore:`plugin.${W}.asset_restore`,assets:`plugin.${W}.assets`,benchmark:`plugin.${W}.benchmark`,benchmark_batch_delete:`\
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
.skins_folder`,status:`plugin.${W}.status`,studio_claude_sign_in:`plugin.${W}.studio_claude_sign_in`,studio_profile:`plugin.${W}.studio_profile`}),wm=ge.asset,vm=ge.asset_info,km=ge.asset_restore,Am=ge.
assets,Sm=ge.benchmark,Em=ge.benchmark_batch_delete,Km=ge.benchmark_compare,Cm=ge.benchmark_cover,Nm=ge.benchmark_export,Bm=ge.benchmark_keep,Rm=ge.benchmark_lineup_delete,Mm=ge.benchmark_lineup_save,
Pm=ge.benchmark_play,Tm=ge.benchmark_prompt_delete,_m=ge.benchmark_prompt_save,Im=ge.benchmark_rate,Dm=ge.benchmark_run,ba=ge.benchmark_run_start,Om=ge.benchmark_run_stop,Gm=ge.benchmark_runs,Lm=ge.benchmark_setup_save,
Fm=ge.benchmark_timeline,cd=ge.benchmark_transcript,jm=ge.build,zm=ge.build_restore,Um=ge.builds,Wm=ge.capture_image,qm=ge.captures,$m=ge.device_install,Vs=ge.doctor,Gn=ge.first_run,Hm=ge.game_build_status,
Js=ge.game_delete,Ym=ge.game_go_back,Qm=ge.game_image,Vm=ge.game_inspect,Jm=ge.game_install,Xm=ge.game_jobs,Xs=ge.game_share,ro=ge.game_share_setup,Zm=ge.game_thumb,dd=ge.game_update,ef=ge.game_updates,
tf=ge.games,Ln=ge.install,nf=ge.page_art,Fn=ge.player,rf=ge.plugin_setting,xa=ge.presentations,of=ge.releases,Zs=ge.remove_tools,sf=ge.reset,pd=ge.reset_plan,af=ge.skins_folder,St=ge.status,ei=ge.studio_claude_sign_in,
ya=ge.studio_profile;var fk=hn(),oo,hk=0,wa,Dt=he(0),va=he(0),jo=new Map,jn=new Map;function lf(e=null,t=0,n=!1){return{selection:e,scannedAt:t,ambientStudio:n,scan:null,adoption:null}}o(lf,"newDiscovery");function zo(){try{
return D.state.profile?.get?.()??null}catch{return null}}o(zo,"activeProfile");var $t=o(()=>D.activeConnectionId?.()??D.state.connectionId?.get()??null,"ambientConnection");function Me(){let e=$t(),t=zo();
if(oo?.connectionId!==e||oo?.profile!==t){let n=oo,r=JSON.stringify([e,t]);if(n){let s=n.discovery.selection;n.connectionId&&s?.route?.connectionId===n.connectionId?jo.set(n.key,s):jo.delete(n.key)}oo=
{connectionId:e,profile:t,key:r,id:++hk,stamp:Symbol(),discovery:lf(jo.get(r))},n&&wa?.(n)}return oo}o(Me,"routingVisit");var Sa={get:Me,listen(e){let t=D.state.connectionId?.listen?.(e),n=D.state.profile?.
listen?.(e);return()=>{t?.(),n?.()}}};function cf(e,t){wa=t;let n=fk(e,()=>{let r=oo;oo=void 0,wa=void 0,jo.clear();for(let{pending:s}of jn.values())for(let i of s)i();jn.clear(),r&&t(r)});n.add(D.state.
connectionId?.listen?.(Me)),n.add(D.state.profile?.listen?.(Me))}o(cf,"watchRouting");var ut=o(()=>Me().discovery,"currentRouting");function df({owner:e=Me(),rescan:t=!1}={}){if(e!==Me())return null;let{
ambientStudio:n,scannedAt:r}=e.discovery;return e.discovery=lf(null,t?0:r,n),wa?.(e),e.discovery}o(df,"forgetRoute");var ud=o((e,t)=>JSON.stringify([e??"local",t]),"routeKey"),ka=o((e,t)=>ud(t?.connectionId??
e.connectionId,Je(t)??e.profile),"targetRouteKey"),Aa=o((e,t)=>(jn.get(e)?.deletedAt??0)>t,"deletedAfter"),bn=o((e,t,n=0)=>!Aa(ka(e,t),n),"routeStillPresent");async function md(e,t,n={},r,s=Dt.get()){
let i=ka(e,t),l=o(()=>!Aa(i,s),"stillPresent");if(!l())return{stillPresent:l,revision:s};let c=jn.get(i)??{deletedAt:0,pending:new Set};jn.set(i,c);let{promise:d,resolve:p}=Promise.withResolvers();c.pending.
add(p);let u;try{let h=t?D.requestProfile(t,St,n,r):D.request(St,n,r);u=await Promise.race([h,d])}catch(h){if(l())throw h}finally{c.pending.delete(p),!c.deletedAt&&!c.pending.size&&jn.get(i)===c&&jn.delete(
i)}return{data:u,stillPresent:l,revision:s}}o(md,"readRouteStatus");function pf(e,t){let n=Me(),r=ud(t?.connectionId??e.connectionId,Je(t)??Be),s=jn.get(r)??{deletedAt:0,pending:new Set};s.deletedAt=Dt.
get()+1,jn.set(r,s);let i=o((c,d)=>c?.route&&ud(c.route.connectionId??d,c.profile)===r,"matches");for(let[c,d]of jo)i(d)&&jo.delete(c);let l=n.discovery;i(l.selection,n.connectionId)&&(l.selection=null),
l.scannedAt=0;for(let c of s.pending)c();Dt.set(s.deletedAt)}o(pf,"forgetDeletedStudio");var gn=class extends Error{static{o(this,"StudioProfileMissing")}constructor(){super("The hermretro profile is \
not set up. Open HermRetro to repair it."),this.code="STUDIO_PROFILE_MISSING"}};function uf(e,t){let n=!!t;e.ambientStudio!==n&&(e.ambientStudio=n,va.set(va.get()+1))}o(uf,"setAmbientStudio");function mt(){
let{selection:e,ambientStudio:t}=ut();return e?.profile===Be?e:t||zo()===Be?{route:null,profile:null}:null}o(mt,"studioTarget");var mf=3e4;function Je(e){return typeof e=="string"?e:e?.targetProfile??
e?.profile??null}o(Je,"routeProfile");async function gk(e,t){if(typeof D.profileRoutes!="function"||typeof D.requestProfile!="function")return[];let n=await D.profileRoutes().catch(()=>[])??[];if(!t())
return[];let r=o(s=>+(Je(s)===Be)*2+ +(!!e.connectionId&&s?.connectionId===e.connectionId),"rank");return[...n].sort((s,i)=>r(i)-r(s))}o(gk,"profileRoutes");async function*ff(e,t,n){let r=Dt.get(),s=new Set;
for(;t();){let i=Dt.get(),l=await gk(e,t),c=n?l.filter(d=>Je(d)===Be):l.filter(d=>(d?.profile??Je(d))!==e.profile||e.connectionId&&d?.connectionId&&d.connectionId!==e.connectionId);for(let d of c){if(!t())
return;let p=ka(e,d);if(!s.has(p)){s.add(p);try{let{data:u,stillPresent:h}=await md(e,d,{},void 0,r),f=n?u?.ok&&u.profile?.is_studio:u&&typeof u=="object"&&"ok"in u;h()&&f&&(yield{data:u,route:d,profile:Je(
d),stillPresent:h,revision:r})}catch{}if(n&&!Aa(p,r))return}}if(!c.some(d=>Aa(ka(e,d),i)))return}}o(ff,"probeRoutes");async function fd(e){let{value:t}=await e.next();if(!t)return null;let n;return{...t,
resume:o(()=>n??=fd(e),"resume")}}o(fd,"nextCandidate");function hf(e,t){return fd(ff(e,t,!1))}o(hf,"findRoute");function gf(e,t){return fd(ff(e,t,!0))}o(gf,"readStudioRoute");var Ca=It(()=>!0);function be(e){let t=String(e?.message??e??""),n=e?.code===-32601||/-32601|unknown method|method not found/i.test(t);return{message:t,notLoaded:n}}o(be,"describeRequestError");var bf=he(
null);function yf(e,t){return e?{route:e,profile:t,connectionId:e.connectionId??null}:{route:null,profile:zo(),connectionId:$t()}}o(yf,"backendTarget");async function hd(e,t,n,r,s=null,i=null){let l=yf(
s,i);return t===St?{...await md(e,s,n,r),profile:i,target:l}:{data:s?await D.requestProfile(s,t,n,r):await D.request(t,n,r),profile:i,target:l}}o(hd,"requestBackend");function Ot(e,t={},n){let r=Me(),
s=r.discovery;return wf(r,s,()=>ut()===s,e,t,n)}o(Ot,"callBackend");function xf(e,t){let n=t.then(r=>(!r&&e.scan===n&&(e.scan=null),r));e.scan=n}o(xf,"keepFallbackProbe");async function bk(e,t,n,r){for(;!t.
selection?.route&&n();){if(!t.scan){if(Date.now()-t.scannedAt<mf)return;t.scannedAt=Date.now(),xf(t,hf(e,()=>ut()===t))}let s=t.scan,i=await s;if(!n()||!i||!t.scan)return;if(t.scan===s){if(!i.stillPresent()){
xf(t,i.resume());continue}t.selection===r&&(t.scan=null,t.selection={route:i.route,profile:i.profile});return}}}o(bk,"discoverFallback");async function wf(e,t,n,r,s,i){let l=t.selection;if(l?.profile===
Be)try{return await hd(e,r,s,i,l.route,l.profile)}catch(d){if(!be(d).notLoaded||!n()||t.selection!==l)throw d;t.selection=null}let c=t.selection;try{let d=await hd(e,r,s,i);return n()&&d.stillPresent?.()!==
!1&&(t.selection===c&&(t.selection=null),r===St&&d.data?.ok&&!t.selection?.route&&(t.scan=null)),d}catch(d){if(!be(d).notLoaded||!n()||!t.selection?.route&&(await bk(e,t,n,c),!n()))throw d;let p=t.selection;
if(!p?.route)throw d;try{return await hd(e,r,s,i,p.route,p.profile)}catch(u){throw be(u).notLoaded&&n()&&t.selection===p&&(t.selection=null),u}}}o(wf,"callDiscoveredBackend");async function xk(e,t,n){
let{data:r,profile:s,target:i,stillPresent:l,revision:c}=await wf(e,t,n,St,{});if(!n())return null;if(l()&&r?.ok&&r.profile&&!r.profile.is_studio&&r.profile.studio?.installed&&t.selection?.profile!==Be){
let p=t.adoption??={first:gf(e,()=>ut()===t),waiters:0};p.waiters++;let u;try{for(u=await p.first;n()&&u&&!u.stillPresent();)u=await u.resume()}finally{p.waiters--,p.waiters===0&&(t.adoption=null)}if(!n())
return null;if(u?.stillPresent()&&(t.selection?.profile!==Be&&(t.scan=null,t.selection={route:u.route,profile:Be}),t.selection.route===u.route))return{data:{...u.data,via_profile:Be,doctorTarget:yf(u.
route,Be)},stillPresent:u.stillPresent,revision:u.revision}}let d=s?{...r,via_profile:s}:r;return{data:d?.ok?{...d,doctorTarget:i}:d,stillPresent:l,revision:c}}o(xk,"fetchStatus");var xn=[W,"status"],
so=[W,"doctor"],yk=hn(),Ea;function gd(e,t){return!t?.doctorTarget||bn(e,t.doctorTarget.route,t.routeRevision)}o(gd,"statusTargetPresent");function bd(e,t){let n=e.discovery.selection;return n?.route?
!!t.route&&t.profile===n.profile&&(t.connectionId??e.connectionId)===(n.route.connectionId??e.connectionId):!t.route&&t.profile===e.profile&&t.connectionId===e.connectionId}o(bd,"statusMatchesSelectio\
n");function vf(e){cf(e,n=>{Ea?.cancelQueries({queryKey:xn,predicate:o(({queryKey:r})=>r[3]===n.profile&&r[4]===n.connectionId,"predicate")})}),yk(e,()=>{Ea=void 0}).add(Dt.listen(()=>{Ea?.invalidateQueries(
{queryKey:xn,predicate:o(({queryKey:n,state:r})=>!gd({profile:n[3],connectionId:n[4]},r?.data),"predicate")},{cancelRefetch:!1})}))}o(vf,"startBackend");function Ka({client:e,queryKey:t,signal:n}){n.aborted||
e.cancelQueries({queryKey:t,exact:!0})}o(Ka,"cancelQuery");async function wk(e,t,n){let r=Me();if(r.profile!==t||r.connectionId!==n)return Ka(e),null;let s=r.discovery,i=e.client.getQueryCache?.().find?.(
{queryKey:e.queryKey,exact:!0}),l=i?.promise,c=o(()=>ut()===s&&(!l||i.promise===l&&i.state.fetchStatus==="fetching"),"current");for(;c();){let d=await xk(r,s,c);if(!c()||!d)return null;if(d.stillPresent())
return d.data?.ok?(s.ambientStudio=!(d.data.via_profile??null)&&!!d.data.profile?.is_studio,{...d.data,routeVisit:r.stamp,routeRevision:d.revision}):d.data}return null}o(wk,"fetchStatusForQuery");async function ti(e,t,n){
if(!t())return Ka(e),null;try{let r=await n();return t()?r:null}finally{t()||Ka(e)}}o(ti,"fetchWhileCurrent");async function vk(e,t){if(e?.route)return D.requestProfile(e.route,Vs,{},6e4);if(!e)throw new Error(
"The toolchain profile is unavailable.");return ti(t,()=>e.profile===zo()&&e.connectionId===$t(),()=>D.request(Vs,{},6e4))}o(vk,"fetchDoctor");function xd(e,t=zo()){let n=e?.doctorTarget;return{queryKey:[
...so,n?.profile??e?.via_profile??e?.profile?.name??t,n?.connectionId??null,e?.deps?.toolchain_root,e?.deps?.engine_root,e?.engine?.identity],queryFn:o(r=>vk(n,r),"queryFn"),staleTime:o(r=>r.state.status===
"success"&&r.state.data?.ok&&r.state.data.missing_required?.length===0?6e4:0,"staleTime"),retry:!1}}o(xd,"doctorQueryOptions");function kk(e,t,n){let r=o(({state:i})=>Math.max(i.dataUpdatedAt,i.errorUpdatedAt),
"settled"),s=e.getQueryCache().findAll({queryKey:xn}).filter(({queryKey:i})=>i[3]===t&&i[4]===n).sort((i,l)=>r(l)-r(i))[0]?.state;return s?.status==="success"&&s.data?.ok?s.data:void 0}o(kk,"lastStatu\
s");function kf({fast:e,pollDoctor:t,enabled:n=!0}){let r=Le();I(()=>{Ea=r},[r]);let s=se(D.state.gateway);se(D.state.connectionId??bf),se(D.state.profile??bf),se(Dt);let i=Me(),{connectionId:l,profile:c}=i,
d=se(D.state.focusedSessionId),p=s==="open",u=o(()=>i===Me(),"isCurrentGateway"),h=[...xn,d??null,c,l],f=Ke({queryKey:h,queryFn:o(k=>wk(k,c,l),"queryFn"),enabled:n&&p,refetchInterval:e?4e3:3e4,staleTime:2e3,
placeholderData:o(()=>kk(r,c,l),"placeholderData"),retry:!1}),b=f.data,g=!!b?.ok,x=b?.doctorTarget,y=o(()=>u()&&n&&p&&g&&!f.isError&&gd(i,b)&&(!x||bd(i,x)&&(b.routeVisit===i.stamp||!!x.route)),"canOpe\
nPlayer"),S=!!(x&&gd(i,b)&&(x.route||x.connectionId===l&&x.profile===c)),w=Ke({...xd(f.data,c),enabled:n&&p&&g&&!f.isError&&S,refetchInterval:t?8e3:!1,refetchOnReconnect:!1,refetchOnWindowFocus:!1}),E="\
checking";return p?f.isError?E=be(f.error).notLoaded?"unavailable":"failed":f.data&&!f.data.ok?E="error":g&&(E="ok"):E="offline",{backend:E,canOpenPlayer:y,connected:p,doctor:w,gateway:s,isCurrentGateway:u,
status:f,statusKey:h}}o(kf,"useBackend");async function ft(e,t={},n){let r=ut().selection?.route;return r?D.requestProfile(r,e,t,n):D.request(e,t,n)}o(ft,"callStudio");function Na(e,t){let n=Me();return r=>n!==
Me()||!t()?(Ka(r),null):ft(Fn,{id:e},3e4)}o(Na,"studioPlayerRequest");async function yd(e=ft,{catalog:t=!1}={}){let n=await e(tf,t?{summary:!0,catalog:!0}:{summary:!0});if(n?.ok!==!0||!Array.isArray(n.
games))throw new Error(n?.error||"The games list could not be read.");return n}o(yd,"readGamesShelf");async function Oe(e,t={},n,r){let s=mt();if(!s)throw new gn;return s.route?r?D.requestProfile(s.route,
e,t,n,r):D.requestProfile(s.route,e,t,n):D.request(e,t,n)}o(Oe,"callStudioOnly");function Qe(e,t){let{message:n,notLoaded:r}=be(e);return r?`This hermretro backend cannot ${t} yet. Update the plugin i\
n the profile it runs in.`:n||"Unknown error"}o(Qe,"studioError");function Ue(e,t,n=null){try{return e.storage.get(t,n)}catch{return n}}o(Ue,"stored");function ve(e,t,n){try{return e.storage.set(t,n),!0}catch{return!1}}o(ve,"remember");var ni=null;function Af(e){return ni=e,()=>{ni===e&&(ni=null)}}o(Af,"lendGo");async function vd(e,t){try{return await D.composer.insertText(e,t,{mode:"block"})===!0}catch{return!1}}o(vd,"insertText");
async function Ak(e,t,n,r){let s=o(i=>new Promise(l=>e.setTimeout(l,i)),"sleep");for(let i of[150,250,400,600,900]){if(await s(i),!r())return!1;if(await vd(t,n))return!0}return!1}o(Ak,"insertWhenMount\
ed");function Ba(e,t){return{target:{profile:e?Be:null,chatRoute:e},canUseBackend:t}}o(Ba,"studioChat");var wd=o(()=>D.notify({kind:"success",message:"Prompt added to the composer"}),"promptAdded");async function kd(e,t,{
fresh:n=!1,target:r=mt(),canUseBackend:s=o(()=>!0,"canUseBackend")}={}){if(!s())return;if(!r){let c=await e.os.writeClipboard(t).catch(()=>!1);D.notify({kind:"warning",message:`The hermretro profile i\
s not set up yet, so no chat can use this prompt. Open HermRetro to set up the studio${c?"; the prompt is copied":""}.`});return}let i=r.profile;if(!i&&!n){if(await vd(null,t)){wd();return}if(!s())return;
let c=D.state.focusedSessionId.get();if(c&&await vd(c,t)){wd();return}}if(!s())return;if(typeof D.newChat=="function")try{if(await(i?D.newChat(r.chatRoute??i):D.newChat()),await Ak(e,"new",t,s)){wd();
return}}catch{}if(!s())return;let l=await e.os.writeClipboard(t).catch(()=>!1);D.notify(l?{kind:"info",message:"Prompt copied — paste it into a chat to use it."}:{kind:"warning",message:"Could not r\
each a chat composer or the clipboard. Copy the prompt from the page."})}o(kd,"sendPromptToChat");var Et=o(e=>!!e&&e.id!==At&&e.source!==!0,"chatless");function yn(e,t,n=null,r=()=>!0){if(r()){if(t.id===
At)return n?kd(e,n,{fresh:!0,canUseBackend:r}):void 0;if(!Et(t)){if(n&&On("games.chatPromptRequested",{game:t,prompt:n}),ni){ni("build",t.id);return}ve(e,"page","build")&&ve(e,"buildSelected",t.id),D.
navigate(Go)}}}o(yn,"openGameChat");var Sf=5e3,Ef="modelCatalogs",Sk=4,Ad=new Map,Sd=null,ri=o(e=>Array.isArray(e?.models)?e.models:[],"listed"),Ra=o(e=>Array.isArray(e?.providers)?e.providers:[],"rows"),Ed=o((e,t)=>Ra(e).find(n=>n?.slug===
t.slug),"rowOf");function Kf(e){Sd=e??null,Ad.clear()}o(Kf,"keepCatalogs");function Cf(){let e=Ue(Sd,Ef);return Array.isArray(e)?e.filter(Array.isArray):[]}o(Cf,"saved");var Nf=o(e=>Ad.get(e)??{providers:Cf().
find(([t])=>t===e)?.[1]},"settledOn");function Bf(e,t){let n=ri(e),r=ri(t);if(n.every(i=>r.includes(i)))return t;let s=[...n,...r.filter(i=>!n.includes(i))];return{...t,models:s,capabilities:{...e.capabilities,
...t.capabilities},total_models:Math.max(t.total_models??0,s.length),partial:t.total_models>r.length}}o(Bf,"keepListed");function Ek(e,t){let n=Nf(e),r=Ra(t).map(s=>s.total_models>ri(s).length?Bf(Ed(n,
s),s):s).map(({slug:s,models:i,capabilities:l})=>({slug:s,models:i,capabilities:l}));Ad.set(e,{providers:r}),ve(Sd,Ef,[...Cf().filter(([s])=>s!==e).slice(1-Sk),[e,r]])}o(Ek,"settle");var Kk=o((e,t)=>Ra(
t).length?{...t,providers:t.providers.map(n=>Bf(Ed(e,n),n))}:t,"keepModels"),Ck=o((e,t)=>Ra(t).some(n=>ri(Ed(e,n)).some(r=>!ri(n).includes(r))),"leavesOut");function Ma(e,t,n,r){return{queryKey:t,queryFn:o(
async()=>{let s=e.getQueryCache().find?.({queryKey:t,exact:!0}),i=s?.promise,l=n(),c=Date.now(),d=e.getQueryData(t),p=d&&d.source===l?d:{answer:Nf(l),since:null},u=await r(),h=p.since!==null,f=h&&c-p.
since<Sf;return h&&!f&&!Ck(p.first,u)?(s?.promise===i&&Ek(l,u),{answer:u,source:l,since:null}):{answer:Kk(p.answer,u),source:l,since:f?p.since:Date.now(),first:f?p.first:h?null:u}},"queryFn"),refetchInterval:o(
s=>s.state.status==="success"&&s.state.data.since!==null?Sf:!1,"refetchInterval"),select:o(s=>s.answer,"select")}}o(Ma,"catalogRead");var jt=he(null),Pa=new Set,oi=new Map;function Ta(e,t=()=>{}){let n=[...Pa].map(i=>i()).filter(Boolean),r=o(()=>n.forEach(i=>i.resume()),"resume");if(!n.length){e();return}let s=!0;return Promise.all(
n.map(({kept:i})=>i)).then(i=>{s&&(s=!1,i.every(Boolean)?e():(r(),t()))}),()=>{s&&(s=!1,r())}}o(Ta,"afterSaves");var zt=o((e,t=()=>{})=>{if(jt.get()!==e&&!oi.has(e)){let n=o(s=>()=>{oi.delete(e),s()},
"settled"),r=Ta(n(()=>jt.set(e)),n(t));r&&oi.set(e,r)}},"claimLive"),wn=o(e=>{oi.get(e)?.(),oi.delete(e),jt.get()===e&&jt.set(null)},"releaseLive"),Uo=o((e,t)=>jt.get()===e?Ta(t):t(),"leaveLive");var Wo=he({});function Rf({gameId:e,...t}){Wo.set({...Wo.get(),[e]:t})}o(Rf,"notePresented");function Mf(e=null,t=void 0){let n=he(Number.isFinite(t)?t:void 0),r=null,s=o(()=>(n.get()==null&&!r&&(r=Oe(
xa,{cursorOnly:!0},3e3).then(i=>{n.set(i?.ok&&Number.isFinite(i.now)?i.now:null)}).catch(i=>n.set(be(i).notLoaded?-1/0:null)).finally(()=>{r=null})),r),"capture");return{openFor:null,seen:Wo.get(),since:n,
capture:s,startedChat:e}}o(Mf,"selectionState");async function Kd(e,t){let n=Mf(e,t);return await n.capture(),n}o(Kd,"playerSelection");function Pf(){let e=he(Mf()),t=he(null),n=null,r=o(i=>Uo(`build:${t.
get()}`,i),"leave"),s=o((i,l=()=>{})=>{n=null,r(()=>{e.set(i),l()})},"accept");return{state:e,mountedGame:t,accept:s,leave:r,async choose(i){let l=i?Kd():null;if(n=l,l){let c=await l;n===l&&s(c,i)}}}}
o(Pf,"createBuildPlayerVisit");var Tf=`.cs-b-strip{align-items:center;display:inline-flex;flex-wrap:wrap;gap:6px}.cs-b-more{color:var(--ui-text-quaternary);font-size:11px}.cs-b-th{align-items:center;appearance:none;background:repea\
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
cursor:default}@keyframes cs-b-pop{from{opacity:0;transform:scale(.85)}}@keyframes cs-b-skel{50%{opacity:.45}}`;var _f=`.cs-b-attract{--cs-at-glass: color-mix(in srgb, var(--cs-at-bg, var(--ui-bg-editor)) 60%, transparent)}.cs-b-attract>*{position:relative;z-index:1}.cs-b-attract>.cs-b-head{z-index:2}.cs-b-attr\
act .cs-b-new
.cs-title{align-self:center;text-shadow:0 2px 0 color-mix(in srgb,var(--cs-at-bg, var(--ui-bg-editor)) 70%,black),0 0 18px var(--cs-at-bg, var(--ui-bg-editor)),0 0 6px var(--cs-at-bg, var(--ui-bg-edit\
or))}
.cs-b-attract .cs-b-new .cs-b-comp{position:relative;z-index:2;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass);box-shadow:inset 0 \
0
0 1px var(--ui-stroke-secondary),0 0 0 1px color-mix(in srgb,var(--ui-accent) 45%,transparent)}.cs-b-attract .cs-b-opt{-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) satura\
te(.8);
background:var(--cs-at-glass)}.cs-b-attract .cs-b-opt.on{background:color-mix(in srgb,var(--ui-accent) 10%,var(--cs-at-glass))}`;var If=`@container (max-width: 640px){.cs-b-sw-pop.cs-b-builds{width:min(420px,calc(100cqi - 24px))}.cs-b-ba-pair{gap:8px}}@media(prefers-reduced-motion:reduce){.cs-b-spin,.cs-b-shimmer,.cs-b-pulse,.c\
s-b-live.on,
.cs-b-game .dot.wait,.cs-b-th.loading,.cs-b-skel i{animation:none}.cs-b-shimmer{color:var(--ui-text-primary)}.cs-b-user,.cs-b-her,.cs-b-tool,.cs-b-card,.cs-b-pc,.cs-b-dim,.cs-b-status,.cs-b-th.fresh{a\
nimation:none}
.cs-b-mp-pop,.cs-b-sw-pop,.cs-b-ctx,.cs-b-bc,.cs-b-mention,.cs-b-rchip.loading{animation:none}.cs-b-wk-fold{transition:none}}`;var Df=`.cs-pad.build{flex:none;gap:0;padding:0}.cs-studio-needed{align-self:center;display:flex;flex-direction:column;gap:12px;margin:48px auto;max-width:60ch}.cs-studio-needed>h2{font-size:1.15rem;m\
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
transform:rotate(360deg)}}`;var Cd={row:{alignItems:"center",display:"flex",flexWrap:"wrap",gap:8},code:{background:"var(--ui-bg-quaternary)",borderRadius:4,color:"var(--ui-text-primary)",fontSize:12,overflowWrap:"anywhere",padding:"\
4px 8px",userSelect:"text"}},ee="var(--dt-font-mono, 'JetBrains Mono', ui-monospace, monospace)",je="'Hermretro Pixel', var(--dt-font-sans, system-ui), sans-serif";var Of="96px",Gf=`.cs-b-attract>.cs-b-shelf,.cs-b-attract>.cs-b-shelf-probe{position:absolute}.cs-b-shelf-probe{height:0;width:0}.cs-b-attract{--cs-b-cap: 38px}.cs-b-shelf{align-items:flex-end;bottom:\
calc(var(--cs-at-ground,
${Of}) - var(--cs-b-cap));display:flex;gap:26px;left:50%;pointer-events:none;transform:translateX(-50%)}.cs-b-attract:has(>.cs-b-shelf) .cs-b-new{padding-bottom:calc(var(--cs-at-ground, ${Of}) +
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
var(--ui-text-quaternary, var(--ui-text-tertiary));border-radius:6px;color:var(--ui-text-secondary);cursor:pointer;display:grid;font:700 18px ${ee};justify-content:center;width:100px}.cs-b-shelf-more:\
hover,
.cs-b-shelf-more:focus-visible{border-color:var(--ui-accent);color:var(--ui-accent)}.cs-b-shelf-more:focus-visible{outline:2px solid var(--ui-accent);outline-offset:4px}`;function _a(e,t){for(let n=e;n&&n.nodeType===1;n=n.parentElement){let r=t(n).backgroundColor,s=(r.match(/[\d.]+/g)||[]).map(Number),i=r.startsWith("color(")?255:1;if(s.length>=3&&(s.length<4||s[3]>.5))
return{css:r,rgb:s.slice(0,3).map(l=>l*i)}}return{css:"rgb(16 18 24)",rgb:[16,18,24]}}o(_a,"backgroundOf");var Nk=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,Bk=/^#[0-9a-f]{6}$/i;var gr=o((e,t=300)=>typeof e=="string"?e.slice(0,t):"","text"),si=o(e=>typeof e=="string"&&e.length<=4e6&&Nk.test(e)?e:"","cleanImage"),Lf=o(e=>Array.isArray(e)?e.slice(0,4).filter(t=>typeof t=="strin\
g"&&Bk.test(t)):null,"cleanColors");function Ff(e){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).slice(0,12).map(([t,n])=>[gr(t,40),Number.isFinite(n)||typeof n=="boolean"?n:gr(
n,600)]))}o(Ff,"cleanMetadata");function Rk(e,t){let n=Lf(e?.colors),r=Lf(e?.original);return{n:Number.isInteger(e?.n)&&e.n>0&&e.n<=20?e.n:t+1,id:gr(e?.id,200),name:gr(e?.name,120),role:gr(e?.role,40),
metadata:Ff(e?.metadata),colors:n,original:n&&r?.length===n.length?r:n,image:si(e?.image)}}o(Rk,"cleanMark");var Nd=o(e=>Array.isArray(e)?e.slice(0,20).map(Rk).filter(t=>t.id):[],"cleanMarks");function jf(e){
return{target:{name:gr(e?.target?.name,120),role:gr(e?.target?.role,40),metadata:Ff(e?.target?.metadata)},note:gr(e?.note,2e3),image:si(e?.image)}}o(jf,"cleanNote");var zf={Down:["ArrowDown","s"],Left:["ArrowLeft","a"],Right:["ArrowRight","d"],Up:["ArrowUp","w"],A:["z","j","Alt"],B:["x","k","Control"],Start:["Enter"],Select:["Shift"]},Uf={arrowup:"↑",arrowdown:"\
↓",arrowleft:"←",arrowright:"→",enter:"Enter"," ":"Space"},Wf=o(e=>Object.hasOwn(Uf,e)?Uf[e]:e.length===1?e.toUpperCase():e,"cap"),Mk=new Set(["shift","control","alt","meta","tab","escape"]);function Bd(e){
let t=new Map;for(let[r,s]of Object.entries(zf)){let i=e?.[r.toLowerCase()],l=Array.isArray(i)&&i.length?i:s;for(let c of l)typeof c=="string"&&c&&c.length<=24&&!Mk.has(c.toLowerCase())&&t.set(c.toLowerCase(),
r)}t.set("p","Select");let n=Object.fromEntries(Object.keys(zf).map(r=>[r,[]]));for(let[r,s]of t)n[s].push(Wf(r));for(let[r,s,i]of[["A","Z","J"],["B","X","K"]])n[r].includes(s)&&n[r].includes(i)&&(n[r]=
n[r].filter(l=>l!==i));return{buttons:n,owner:t}}o(Bd,"bindingsFor");var qf=Bd(),ii=qf.buttons;function $f(e,t=qf){if(typeof e!="string")return null;let n=e.toLowerCase();return t.owner.get(n)?Wf(n):null}
o($f,"gameKey");var st=Object.freeze({KEY:"key",SNAP:"snap",HOLD:"hold",RELEASE:"release",THEME:"theme",VIEW:"view",PRESS:"press",FINISH:"finish",ANNOTATE:"annotate",MARK_COLOR:"mark-color",MARK_REMOVE:"mark-remove",
MARKS_TAKE:"marks-take",FLUSH:"flush",RESUME:"resume"}),Kt=Object.freeze({LISTENING:"listening",LOG:"log",FOCUS:"focus",KEYS:"keys",SNAP:"snap",NOTE:"annotate",STATE:"state",MARKS:"marks",TAKEN:"marks\
-taken",FLUSHED:"flushed"}),cR=Object.freeze(["full","screen","device"]),dR=Object.freeze(["play","sound","restart","history","screenshot","record-video","annotate"]),io=160,Vt=144,Hf=850/1440,Yf=.621177;var Tk="input, textarea, select, [contenteditable]",_k="button, a[href], [role=button], [role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",Ik="[role=tab], [role=radio], [role=menuitem], \
[role=menuitemradio]",Qf=Object.freeze({ready:!1,paused:!1,muted:!1,annotating:!1,recording:!1}),Dk=2500;function Ok(e){let t=getComputedStyle(e);return{accent:t.getPropertyValue("--ui-accent").trim()||
"#3d7bff",background:_a(e.parentElement,getComputedStyle).css,ink:t.color}}o(Ok,"appColours");function Gk({accent:e,background:t,ink:n}){return`:root{--hr-accent:${e}}body.codex-game-view-mounted{--cg\
v-background:${t}!important;--cgv-ink:${n}!important}`}o(Gk,"themeCss");function Rd(e,t){let n=e.target;return!$f(e.key,t)||e.metaKey||e.ctrlKey||e.altKey||n?.closest?.(Tk)?!1:e.key==="Enter"||e.key===
" "?!n?.closest?.(_k):!e.key.startsWith("Arrow")||!n?.closest?.(Ik)}o(Rd,"forwardsGameKey");function br({ctx:e,frameRef:t,visible:n,onAnnotate:r=null,scopeRef:s=null,frameKey:i=null}){let[l,c]=N(!1),[
d,p]=N(Qf),[u,h]=N([]),f=G(new Map),b=G(0),g=G({}),x=G(),y=G(!s),S=G(!1),w=G(new Map);g.current={frameKey:i,onAnnotate:r,visible:n};let E=Pe(B=>{try{t.current?.contentWindow?.postMessage(B,"*")}catch{}},
[]),k=Pe((B,O={})=>E({cs:"cmd",...O,type:B}),[]),v=Pe(()=>k(g.current.visible?st.RELEASE:st.HOLD),[]),C=G(""),M=Pe(B=>{let O=t.current?Gk(Ok(t.current)):"";O&&!(B&&O===C.current)&&(C.current=O,k(st.THEME,
{css:O}))},[]),P=Pe(()=>{for(let{key:B,code:O}of w.current.values())k(st.KEY,{key:B,code:O,down:!1});w.current.clear()},[]),K=Pe(()=>{x.current=void 0,p(Qf),h([]),w.current.clear(),S.current=!1;for(let B of f.
current.values())B();f.current.clear()},[]);I(K,[i,K]),I(()=>{if(!s)return;let B=o(O=>{y.current=!!(s.current&&O.target&&s.current.contains(O.target)),y.current||P()},"arm");return window.addEventListener(
"pointerdown",B,!0),window.addEventListener("focusin",B,!0),()=>{window.removeEventListener("pointerdown",B,!0),window.removeEventListener("focusin",B,!0)}},[]);let A=Pe((B,O,L=Dk)=>new Promise(z=>{let H=++b.
current;f.current.set(H,(X=O)=>z(X)),k(B,{id:H}),e.setTimeout(()=>{f.current.has(H)&&(f.current.delete(H),z(O))},L)}),[]);I(()=>{let B=o((z,H)=>{let X=f.current.get(z);X&&(f.current.delete(z),X(H))},"\
answer"),O={[Kt.LISTENING]:z=>{K(),S.current=z.saves===!0,v(),M(!1)},[Kt.FOCUS]:z=>c(!!z.value),[Kt.SNAP]:z=>B(z.id,si(z.url)),[Kt.STATE]:z=>{M(!1),x.current=Bd(z.controls),p({key:g.current.frameKey,buttons:x.
current.buttons,ready:!0,paused:!!z.paused,muted:!!z.muted,annotating:!!z.annotating,recording:!!z.recording})},[Kt.MARKS]:z=>h(Nd(z.marks)),[Kt.TAKEN]:z=>B(z.id,{image:si(z.image),marks:Nd(z.marks)}),
[Kt.FLUSHED]:z=>B(z.id,z.kept===!0),[Kt.NOTE]:z=>{g.current.onAnnotate?.(jf(z))},[Kt.LOG]:z=>z.level==="error"&&console.warn("[Chromatic player]",String(z.text??"").slice(0,500))},L=o(z=>{let H=t.current,
X=z.data;H&&z.source===H.contentWindow&&X&&typeof X=="object"&&O[X.cs]?.(X)},"onMessage");return window.addEventListener("message",L),()=>window.removeEventListener("message",L)},[]),I(()=>{if(!n)return;
let B=o(O=>{let L=O.type==="keydown",z=O.code||O.key,H=w.current.get(z);if(!L&&H){w.current.delete(z),k(st.KEY,{...H,down:!1});return}!t.current||!y.current||!Rd(O,x.current)||(O.preventDefault(),O.repeat||
(L&&w.current.set(z,{key:O.key,code:O.code}),k(st.KEY,{key:O.key,code:O.code,down:L})))},"forward");return window.addEventListener("keydown",B),window.addEventListener("keyup",B),window.addEventListener(
"blur",P),()=>{window.removeEventListener("keydown",B),window.removeEventListener("keyup",B),window.removeEventListener("blur",P),P()}},[n]),I(()=>{if(typeof MutationObserver!="function")return;let B=new MutationObserver(
()=>M(!0));return B.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-hermes-mode","data-hermes-theme"]}),()=>B.disconnect()},[]),I(v,[n,i]),I(()=>{let B=o(()=>S.current?
{kept:A(st.FLUSH,!1),resume:o(()=>k(st.RESUME),"resume")}:null,"save");return Pa.add(B),()=>Pa.delete(B)},[]);let _=Pe(B=>k(st.PRESS,{action:B}),[]),R=Pe(()=>A(st.SNAP,""),[]),T=Pe(()=>A(st.MARKS_TAKE,
null,1e4),[]);return{focused:l,frame:{...d,ready:d.ready&&d.key===i,press:_},marks:u,snap:R,send:k,press:_,takeMarks:T}}o(br,"usePlayerBridge");function Lk(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown UI slot "${r}": declare it in the host page's index.js (slots: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`UI slot "${r}" is declared by both ${e.get(r).owner} and ${s}: one page hosts each slot`);e.set(r,{owner:s,doc:i}),t.set(r,[])},declared:o(()=>new Map(e),"declared"),fill(r,s,i){
if(n(r),typeof s!="function")throw new Error(`${i} contributes something that is not a component to the UI slot "${r}"`);t.get(r).push(s)},contributions(r){return n(r),t.get(r)}}}o(Lk,"createSlots");var Md=Lk();
function xr({name:e,props:t={},slots:n=Md}){let r=n.contributions(e);return r.length?r.map((s,i)=>a(s,{...t},`${e}:${i}`)):null}o(xr,"Slot");var qo=[],Pd=new Set,Vf=o(()=>{for(let e of Pd)e()},"changed");function Td(){return qo.length?qo[qo.length-1].id:null}o(Td,"wantedBackground");function Jf(e){return Pd.add(e),()=>Pd.delete(e)}o(Jf,"on\
BackgroundChange");function $o({id:e}){return fe(()=>{let t={id:e};return qo.push(t),Vf(),()=>{qo.splice(qo.indexOf(t),1),Vf()}},[e]),null}o($o,"Background");var Xf="M0 0C.35-.6 1.15-.6 1.15 0S.35.6 0 0-1.15-.6-1.15 0-.35.6 0 0Z";function He({children:e,quiet:t=!1}){return m("div",{className:t?"cs-watch quiet":"cs-watch",role:"status",children:[m("svg",{"a\
ria-hidden":!0,className:"cs-lem",viewBox:"-1.25 -0.62 2.5 1.24",children:[a("path",{className:"track",d:Xf,pathLength:100}),a("path",{className:"run",d:Xf,pathLength:100})]}),a("span",{children:e})]})}
o(He,"Working");var Ut=It(null),Ld=It(!1),zn=new Map,vn=new Map,Da=new Set,yr=new Set,Dd=he(0),Zf=200,_d=32*1024*1024,Fk=15e3,ai={state:"loading"},eh={state:"none"},Ia=0,Id=0,Od=!1,th=o((e,t,n)=>JSON.stringify([n,e,t]),
"assetKey"),Gd=o(e=>zn.get(e)??vn.get(e),"findAsset"),nh=o(e=>!!e?.failedAt&&Date.now()-e.failedAt>Fk,"expired");function Fd(e){let t=vn.get(e);t&&(Ia-=t.bytes,vn.delete(e),Da.delete(e))}o(Fd,"dropCac\
hedAsset");function jk(e){let{dataUrl:t="",...n}=e.result.asset??{},r=2*(e.key.length+t.length+JSON.stringify(n).length),s=vn.size<Zf&&Ia+r<=_d;if(!(r>_d||!e.listeners.size&&!s))for(e.bytes=r,vn.set(e.
key,e),e.listeners.size||Da.add(e.key),Ia+=r;vn.size>Zf||Ia>_d;)Fd(Da.values().next().value??vn.keys().next().value)}o(jk,"keepCachedAsset");async function zk(e){let{path:t,version:n,root:r}=e,s=eh;try{
let i=typeof n=="string"&&n.startsWith("reply:")&&Number(n.slice(6))||null,l=await Oe(wm,{path:t,root:r,...i?{at:i}:{}},2e4);s=l?.ok&&typeof l.dataUrl=="string"?{state:"ok",asset:l}:{state:"none",code:l?.
code??null}}catch{}if(zn.get(e.key)===e&&!(!e.listeners.size&&(zn.delete(e.key),s.state!=="ok"))){e.result=s,e.failedAt=s.state==="ok"?0:Date.now(),jk(e);for(let i of e.listeners)i(s)}}o(zk,"loadAsset");
function Uk(){for(Od=!1;Id<4&&yr.size;){let e=yr.values().next().value;if(yr.delete(e),!e.listeners.size){zn.delete(e.key);continue}Id+=1,zk(e).finally(()=>{Id-=1,rh()})}}o(Uk,"pumpAssets");function rh(){
!Od&&yr.size&&(Od=!0,queueMicrotask(Uk))}o(rh,"scheduleAssetPump");function jd(e,t,n,r){let s=th(e,t,n),i=Gd(s),l=nh(i);if(i?l?(Fd(s),i.result=ai,i.failedAt=0,yr.add(i)):vn.delete(s)&&(vn.set(s,i),Da.
delete(s)):(i={key:s,path:e,version:t,root:n,listeners:new Set,result:ai,failedAt:0},yr.add(i)),zn.set(s,i),i.listeners.add(r),rh(),l)for(let c of i.listeners)c(i.result);else i.result!==ai&&r(i.result);
return()=>{i.listeners.delete(r),i.listeners.size||queueMicrotask(()=>{i.listeners.size||zn.get(s)!==i||(yr.delete(i)||i.result!==ai)&&zn.delete(s)})}}o(jd,"subscribeAsset");function Oa(...e){let t=new Set(
e.filter(Boolean)),n=o(r=>t.has(r.path)||t.has(r.result.asset?.path),"matches");for(let[r,s]of vn)n(s)&&Fd(r);for(let[r,s]of zn)n(s)&&(zn.delete(r),yr.delete(s));Dd.set(Dd.get()+1)}o(Oa,"forgetAsset");
function zd(){return se(Dd)}o(zd,"usePutBack");function Ct(e,t){let n=zd(),r=ze(Ut),s=ze(Ld),i=e?th(e,t,r):null,l=i&&!s?nh(Gd(i)):!1,c=Pe(d=>e&&!s?jd(e,t,r,d):()=>{},[e,t,r,n,l,s]);return xm(c,()=>i?Gd(
i)?.result??ai:eh)}o(Ct,"useAsset");function wr(e,t){let n=ze(Ut),r=Ct(e,t),{state:s,asset:i}=r,l=G(null);fe(()=>{s!=="loading"&&(l.current=s==="ok"?{path:e,version:t,root:n,asset:i}:null)},[e,t,n,s,i]);
let c=l.current;return s==="loading"&&c?.path===e&&c.version===t&&c.root===n?{state:"ok",asset:c.asset}:r}o(wr,"useAssetPreview");var Ud=he(!1);function Nt(){return!!Ud.get()}o(Nt,"isUpdating");function Ga(){return!!se(Ud)}o(Ga,"useUpdating");function Jt(e){Ud.set(!!e)}o(Jt,"setUpdating");var Xt="hermretro is updating. You can s\
tart again in a moment.";var vr=o(e=>e.key??e.path,"attachmentKey");function Wd(e,t){let n=new Set(e.map(vr));return[...e,...t.filter(r=>!n.has(vr(r)))]}o(Wd,"mergeAttachments");var oh=o(e=>e.detail??`About ${e.path}:`,"attac\
hmentLine");var qd=new Set(["openai-codex","openai-api"]),ao=o((e,t)=>qd.has(e)&&t?.fast===!0,"hasFastMode"),li=o((e,t)=>({model:t.model,provider:t.provider,...e&&!ao(t.provider,t.caps)?{fast:!1}:{}}),"modelChoic\
e");var Ho=he(null);function La(e,t){if(e!==Me())return;let n=Ho.get();t?.length?(n?.owner!==e||JSON.stringify(t)!==JSON.stringify(n.ids))&&Ho.set({owner:e,ids:t,token:Symbol()}):n&&Ho.set(null)}o(La,"rec\
ordProviders");function Yo(e,t){let n=e.find(i=>i.slug===t);if(n||!t?.startsWith("custom:"))return n;let r=e.find(i=>i.is_user_defined&&"custom:"+i.slug===t);if(r)return r;let s=e.filter(i=>i.is_user_defined&&
i.aliases?.includes(t));return s.length===1?s[0]:null}o(Yo,"confirmedProvider");function sh(e,t){if(!t||t.owner!==Me())return e;let n=Array.isArray(e?.providers)?e.providers:[],r=new Map(t.ids.map(l=>[
l,Yo(n,l)])),s=new Set(r.values()),i=n.filter(l=>s.has(l));return{...e,providers:i,resolved:r,token:t.token}}o(sh,"selectedCatalog");function $d(e,t){if(!t?.model||!t.provider||t.provider==="auto")return!1;
if(!e?.resolved)return!0;let n=e.resolved.get(t.provider)??e.providers.find(r=>r.slug===t.provider);return n?.authenticated&&n.models?.includes(t.model)}o($d,"allowedDraft");function ih(e,t){let n=Ho.
get();if(!(!n&&!e?.token)&&(n?.owner!==Me()||n.token!==e?.token||!$d(e,t)))throw new Error("Choose an available model from your selected providers.")}o(ih,"requireDraftRoute");var ci="chromatic_present_game",lo="chromatic_rom_build",ah=new Set([lo,"chromatic_web_preview"]),Fa="chromatic_build_report",kr="delegate_task";var ja=["subagent.spawn_requested","subagent.start","subagent.tool","subagent.thinking","subagent.progress","subagent.complete"],Yd="async_delegation_complete",Wk=/^\[ASYNC DELEGATION (?:BATCH COMPLETE|COMPLETE|TASK FAILED) — [^\]\n]+\]\r?\n(?:A background (?:fan-out unit|subagent) you dispatched earlier|One subagent in a background fan-out you dispatched)/;var Ye=o(e=>typeof e=="string"?e:"","text"),Zt=o(e=>typeof e=="number"&&Number.isFinite(e)?e:null,"number"),Un=o((e,t=220)=>{let n=Ye(e).replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-1)}\
…`:n},"oneLine");function di(e,t=!1){return e==="completed"||e==="success"?"done":["interrupted","cancelled","canceled"].includes(e)?"stopped":t||["failed","error","timeout","rejected","stalled"].includes(
e)?"failed":"working"}o(di,"helperStatus");var ch=o(e=>e.status!=="working","settled");function qk(e,t){let n=e.at(-1);return n&&n.name===t.name&&n.text===t.text?e:[...e,t].slice(-4)}o(qk,"withTail");
function $k(e,t,n,r){return n||(t==="subagent.thinking"?r??(e?.name?{...e,done:!0}:e):r&&!e?.name?r:e)}o($k,"activityOf");function dh(e={},t,n=Date.now()){let r=t.payload??{},s=Ye(r.subagent_id);if(!s)
return e;let i=e[s],l=t.type==="subagent.spawn_requested"||t.type==="subagent.start";if(!i&&!l&&t.type!=="subagent.complete"||i&&ch(i))return e;let c=t.type==="subagent.complete",d=c?di(Ye(r.status),!0):
"working",p=t.type==="subagent.tool"&&Ye(r.tool_name)?{name:r.tool_name,text:Un(r.tool_preview??r.text,160)}:null,u=(t.type==="subagent.thinking"||t.type==="subagent.progress")&&Un(r.text)?{text:Un(r.
text)}:null,h=Zt(r.duration_seconds),f={id:s,parentId:Ye(r.parent_id)||i?.parentId||null,depth:Zt(r.depth)??i?.depth??1,goal:Ye(r.goal)||i?.goal||"",model:Ye(r.model)||i?.model||null,delegationId:Ye(r.
delegation_id)||i?.delegationId||null,childSession:Ye(r.child_session_id)||i?.childSession||null,taskIndex:Zt(r.task_index)??i?.taskIndex??0,taskCount:Zt(r.task_count)??i?.taskCount??1,status:d,activity:$k(
i?.activity??null,t.type,p,u),tail:p?qk(i?.tail??[],p):i?.tail??[],summary:c&&Un(r.summary||r.text,400)||null,startedAt:i?.startedAt??n,endedAt:c?n:null,duration:c?h:null},b={...e,[s]:f},g=Object.keys(
b);for(let x of g.slice(0,Math.max(0,g.length-60)))delete b[x];return b}o(dh,"reduceHelpers");function ph(e={},t=[],n=Date.now()){let r=e;for(let s of Array.isArray(t)?t:[]){let i=Ye(s?.subagent_id),l=r[i];
if(!i||l&&ch(l))continue;let c=di(Ye(s.status)),d=Zt(s.started_at),p=Ye(s.last_tool);r={...r,[i]:{tail:[],activity:p?{name:p,text:""}:null,summary:null,endedAt:c==="working"?null:n,duration:null,...l,
id:i,parentId:Ye(s.parent_id)||l?.parentId||null,depth:Zt(s.depth)??l?.depth??1,goal:Ye(s.goal)||l?.goal||"",model:Ye(s.model)||l?.model||null,delegationId:Ye(s.delegation_id)||l?.delegationId||null,childSession:Ye(
s.child_session_id)||l?.childSession||null,taskIndex:l?.taskIndex??null,taskCount:l?.taskCount??null,status:c,startedAt:d?d*1e3:l?.startedAt??n}}}return r}o(ph,"rosterHelpers");function lh(e,t){return{
index:Zt(e.task_index)??t,status:di(Ye(e.status)||(e.error?"failed":"completed"),!0),summary:Un(e.summary||e.error,400)||null,duration:Zt(e.duration_seconds),subagentId:Ye(e.subagent_id)||null,model:Ye(
e.model)||null}}o(lh,"outcomeOf");var Hd=o(e=>Array.isArray(e)?e.filter(t=>t&&typeof t=="object"):[],"entries");function uh(e){if(!e||typeof e!="object")return null;let t=Hd(e.results),n=Ye(e.delegation_id)||
null;if(!n&&!t.length)return null;let r=Array.isArray(e.goals)?e.goals.map(d=>Un(d,400)):[],s=Hd(e.refused).map(lh),i=Array.isArray(e.subagent_ids)?e.subagent_ids.map(d=>Ye(d)||null):[],l=r.length?r.map(
(d,p)=>p).filter(d=>!s.some(p=>p.index===d)):i.map((d,p)=>p),c=[];return i.forEach((d,p)=>{c[l[p]??p]=d}),{delegationId:n,goals:r,started:l,subagentIds:Array.from(c,d=>d??null),refused:s,units:Hd(e.units).
map(d=>({delegationId:Ye(d.delegation_id)||null,indexes:Array.isArray(d.task_indexes)?d.task_indexes.filter(p=>Zt(p)!=null):[]})),results:t.map(lh)}}o(uh,"delegationOf");var Hk={Completed:"done",Incomplete:"\
done",Cancelled:"stopped",Interrupted:"stopped"},Yk=/^Subagent Tasks? ([A-Za-z ]+?): ([\s\S]*?)(?: \(\d+ tasks\))?$/,Qk=/^--- [✓✗⚠] TASK (\d+)\/\d+(?:: [\s\S]*?)? {2}\(status=([a-z_]+)[^\n]*\) ---\r?\n/gm;
function Vk(e){let t=e?.display_metadata;if(typeof t=="string")try{return JSON.parse(t)??{}}catch{return{}}return t&&typeof t=="object"?t:{}}o(Vk,"metadataOf");function Jk(e){if(e.startsWith("[ASYNC D\
ELEGATION BATCH COMPLETE")){let i=[...e.matchAll(Qk)];return i.map((l,c)=>{let d=i[c+1]?.index??e.length,p=e.slice(l.index+l[0].length,d).replace(/\nFull live transcript[^\n]*/g,""),u=/, ([\d.]+)s(?:,|\) ---)/.
exec(l[0])?.[1];return{index:Number(l[1])-1,status:di(l[2],!0),summary:Un(p,400)||null,duration:u?Number(u):null}})}let t=/^Status: ([a-z_]+)/m.exec(e)?.[1],n=/^\[ASYNC DELEGATION TASK FAILED[^\]]*, task (\d+)\/\d+\]/.
exec(e)?.[1],r=n?/^Error: (.*)$/m.exec(e)?.[1]??"":/^--- (?:RESULT|ERROR) ---\r?\n([\s\S]*)$/m.exec(e)?.[1]??"",s=/Duration: ([\d.]+)s/.exec(e)?.[1];return t?[{index:n?Number(n)-1:0,status:di(t,!0),summary:Un(
r,400)||null,duration:s?Number(s):null}]:[]}o(Jk,"noticeTasks");function za(e){return e?.display_kind?e.display_kind===Yd:Wk.test(Ye(e?.text??e?.content))}o(za,"isHelperNotice");function Ua(e,t=Ye(e?.
text)||Ye(e?.content)){let n=Vk(e),r=Ye(e?.display_text)||Ye(n.display_text),s=Yk.exec(r.trim()),i=Jk(t),l=Zt(n.task_count)??(i.length||1),d=(Zt(n.failed_count)??i.filter(u=>u.status==="failed").length)<
l?"done":"failed",p=s?Hk[s[1]]??(/Issues/.test(s[1])?d:"failed"):i.length?d:"done";return{delegationId:Ye(n.delegation_id)||/^\[ASYNC DELEGATION[^\]—]*— ([^\],]+)/.exec(t)?.[1]?.trim()||null,title:Un(
s?.[2]??/^Original goal: (.*)$/m.exec(t)?.[1]??"",200),outcome:p,line:l===1?i[0]?.summary??null:null,count:l,tasks:i,early:t.startsWith("[ASYNC DELEGATION TASK FAILED")}}o(Ua,"helperNotice");function Wa(e){
let t=new Map;for(let n of e.map(r=>r.notice).filter(r=>r?.delegationId))t.set(n.delegationId,[...t.get(n.delegationId)??[],n]);return t}o(Wa,"noticesOf");function qa(e,t,n){let r=[t.delegationId,...t.
units.filter(i=>i.indexes.includes(n)).map(i=>i.delegationId)],s=null;for(let i of r.flatMap(l=>l?e.get(l)??[]:[]))s=i.tasks.find(l=>l.index===n)??(i.tasks.length||i.early?null:{index:n,status:i.outcome,
summary:null,duration:null})??s;return s}o(qa,"noticedTask");var Xk=new Set(["added","changed","removed"]),Zk=new Set(["passed","failed","not run","blocked","needs review"]),eA=100,tA=9,nA=160,Wt=o((e,t)=>typeof e=="string"&&e.trim()?e.trim().slice(0,t):null,"l\
ine"),Qo=o((e,t,n)=>Array.isArray(e)?e.map(r=>Wt(r,n)).filter(Boolean).slice(0,t):[],"lines");function Qd(e,t,n=null){let r=Wt(e,nA);return r?{reason:r,notVerified:Qo(t,8,300),notCurrent:Wt(n,300)}:null}
o(Qd,"normalizeUnfinished");function Vd(...e){let t=e.filter(Boolean);return t.length?{reason:t[0].reason,notVerified:[...new Set(t.flatMap(n=>n.notVerified))],notCurrent:t.find(n=>n.notCurrent)?.notCurrent??
null}:null}o(Vd,"mergeUnfinished");function Jd(e){if(!e||typeof e!="object")return null;let t=Wt(e.title,60),n=Wt(e.summary,400);if(!t&&!n)return null;let r=(Array.isArray(e.checks)?e.checks:[]).map(s=>({
id:Wt(s?.id,tA),text:Wt(s?.text,100),result:Zk.has(s?.result)?s.result:"not run"})).filter(s=>s.id&&s.text).slice(0,eA);return{title:t,summary:n,changes:(Array.isArray(e.changes)?e.changes:[]).map(s=>({
kind:Xk.has(s?.kind)?s.kind:"changed",text:Wt(s?.text,140),asset:Wt(s?.asset,4096)})).filter(s=>s.text).slice(0,8),questions:(Array.isArray(e.questions)?e.questions:[]).slice(0,6).map(s=>({check:Wt(s?.
check,80),question:Wt(s?.question,140),works:Wt(s?.works,32),issues:Qo(s?.issues,2,32)})).filter(s=>s.check&&s.question&&s.works&&s.issues.length),tested:Qo(e.tested,6,100),untested:Qo(e.untested,6,100),
checks:r,difficulty:Wt(e.difficulty,240),notes:Qo(e.notes,3,200),suggestions:Qo(e.suggestions,4,60),unfinished:Qd(e.unfinished,e.notVerified)}}o(Jd,"normalizeReport");var pi=o(e=>`${e.id} · ${e.text}`,
"checkLine");function mh(e){let t=e?.checks??[],n=new Set(["passed","failed"]);return{tested:[...e?.tested??[],...t.filter(r=>r.result==="passed").map(pi)],failed:t.filter(r=>r.result==="failed").map(
pi),untested:[...e?.untested??[],...t.filter(r=>!n.has(r.result)).map(r=>`${pi(r)}${r.result==="not run"?"":` (${r.result})`}`)]}}o(mh,"reportLines");var Vo=o((e,t)=>String(e??"")===Fa?Jd(t):null,"rep\
ortOf");function kn(e){if(e&&typeof e=="object")return e._multimodal?kn(e.text_summary??e.content?.[0]?.text):e;if(typeof e=="string")try{let t=JSON.parse(e);return t&&typeof t=="object"?t:null}catch{return null}
return null}o(kn,"toolResultObject");function hh(e,t){if(typeof t?.buildRef=="string"&&t.buildRef)return t.buildRef;let n=t?.truncated===!0?t.output:e,r=typeof n=="string"&&n.startsWith(`<persisted-ou\
tput>
`)?n.split(/^Preview \(first [0-9]+ chars\):\n/m,2)[1]:t?.truncated===!0?n:null;return/^\{\s*"buildRef"\s*:\s*"([0-9a-f]{32})"\s*[,}]/.exec(r??"")?.[1]??null}o(hh,"toolBuildRef");function gh(e){if(typeof e==
"string")try{return JSON.parse(e)}catch{return null}return e}o(gh,"jsonValue");function fh(e){let t=gh(e);return t&&typeof t=="object"?t:null}o(fh,"callArgs");function en(e,t,n){let r=fh(n);if(t==="to\
ol_call"){let s=gh(r?.calls??(r?.name?[r]:null)),i=Array.isArray(s)?s:s&&typeof s=="object"?[s]:[];if(i.length)return i.map((l,c)=>({id:e==null||i.length===1?e:`${e}:${c}`,name:String(l?.name??"tool").
trim(),args:fh(l?.arguments)}))}return[{id:e,name:String(t??"tool"),args:r}]}o(en,"unwrapCalls");function $a(e){let t=kn(e?.result);return!!(e?.error||e?.is_error===!0||t?.ok===!1||t?.isError===!0||t?.structuredContent?.success===!1||t&&typeof t.error=="string"&&t.error)}o($a,"toolFailed");function rA(e,t){
return t.success!==!1?null:(Array.isArray(t.diagnostics)?t.diagnostics:[]).find(s=>s?.severity==="error"&&typeof s.message=="string")?.message??(typeof e.result=="string"&&e.result?e.result:null)}o(rA,
"engineError");var oA=["name","file_path","path","command","image_url","assetPath","outputPath","sourcePath","kind","query","url","question","questions","goal","sceneId","note","action"],sA=16;function co(e){
if(!e||typeof e!="object")return null;let t={};for(let n of oA){let r=e[n];typeof r=="string"?t[n]=r.length>400?`${r.slice(0,400)}…`:r:n==="questions"&&Array.isArray(r)&&(t.questions=r.slice(0,8).map(
s=>typeof s=="string"?s:String(s?.question??"")).filter(Boolean))}return Array.isArray(e.tasks)&&(t.goals=e.tasks.slice(0,sA).map(n=>String(n?.goal??"").trim().slice(0,400))),Object.keys(t).length?t:null}
o(co,"stepArgs");function Ha(e,t,n=!0){let r=kn(t),s=n&&e===lo?hh(t,r):null;if(!r&&!s)return null;let i=r??{},l=i.structuredContent&&typeof i.structuredContent=="object"?i.structuredContent:{},c=o(b=>typeof b==
"string"&&b?b:null,"text"),d=(Array.isArray(i.images)?i.images:[]).map(b=>typeof b?.file=="string"?b.file.replace(/^MEDIA:/,""):null).filter(Boolean),p=String(e??"")===Fa&&i.ok===!0?Jd(i.report):null,
u=String(e??"")===ci&&i.ok===!0,h=(Array.isArray(l.imported)?l.imported:[]).map(b=>c(b?.assetPath)).filter(Boolean),f=String(e??"")===kr?uh(i):null;return{error:(c(i.error)??rA(i,l))?.slice(0,400)??null,
projectRoot:c(l.projectRoot),assetPath:c(l.assetPath),...h.length?{assetPaths:h}:{},outputPath:c(l.outputPath)??(c(l.path)&&/\.(png|gif)$/i.test(l.path)?l.path:null),buildRef:s,images:/(?:^|_)emulator_/.
test(String(e))?d:d.slice(0,8),note:u?c(i.studio?.note):null,unfinished:u?Qd(i.unfinished?.request,i.unfinished?.notVerified,i.unfinished?.notCurrent):null,report:p,reportedAt:p&&Number.isFinite(i.reportedAt)&&
i.reportedAt>0?i.reportedAt:null,...f?{helpers:f}:{}}}o(Ha,"stepInfo");function Wn(e,t){if(!t||typeof t!="object")return e;let n=e.info??{},r={model:typeof t.model=="string"&&t.model?t.model:n.model??
null,provider:typeof t.provider=="string"&&t.provider?t.provider:n.provider??null,effort:typeof t.reasoning_effort=="string"?t.reasoning_effort:n.effort??"",fast:typeof t.fast=="boolean"?t.fast:n.fast??
!1};return r.model===n.model&&r.provider===n.provider&&r.effort===n.effort&&r.fast===n.fast?e:{...e,info:r}}o(Wn,"withInfo");var Ya=he(null),Xd=o(()=>Ya.get(),"buildShowing"),Ar=he({});function Xo(e,t){let n=Ar.get();Ar.set({...n,[e]:{seq:(n[e]?.seq??0)+1,text:t}})}o(Xo,"injectBuildDraft");var _e=he({}),Qa=o(e=>!!(e?.runtime&&
!e.busy&&!e.opening&&!e.queued?.length&&!e.lost?.length),"buildChatIdle"),Sr=he(new Set),qt=new Map,ui=o(e=>qt.has(e),"isBuildSession"),Jo=new Map,bh=["message.start","message.delta","message.interim",
"message.complete","reasoning.delta","reasoning.available","thinking.delta","status.update","tool.generating","tool.start","tool.progress","tool.complete","approval.request","clarify.request","approva\
l.settled","clarify.settled","error","session.replay_gap","session.info",...ja],Zo=he(null),Va=o((e,{key:t,id:n,origin:r})=>Zo.set({stored:e,key:t,id:n,origin:r}),"openHelperPanel"),Ja=o(()=>Zo.set(null),
"closeHelperPanel"),xh=o(()=>typeof no=="function"?no():globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.random().toString(16).slice(2)}`,"newId");async function Zd(){let e=mt()?.route;if(!e||
typeof D.retainProfile!="function")return;let t=JSON.stringify([e.connectionId??$t(),Je(e)??"default"]),n=Jo.get(t);if(n){await n;return}let r=Promise.resolve().then(()=>D.retainProfile(e,{spawnPriority:"\
foreground"})).catch(s=>{Jo.get(t)===r&&Jo.delete(t),console.warn("[hermretro] could not keep the studio profile connection open:",be(s).message)});Jo.set(t,r),await r}o(Zd,"retainChatRoute");function Xa(e){
return{...e,openId:null,runtime:null,seq:null,epoch:null,segments:{},opening:!1,unsettled:!1,waiting:!1,failure:null}}o(Xa,"detachedChat");function yh(){for(let n of Jo.values())n.then(r=>r?.()).catch(
()=>{});Jo.clear(),qt.clear();let e=_e.get(),t=Object.entries(e).filter(([,n])=>n.runtime||n.opening);if(t.length){let n={...e};for(let[r,s]of t)n[r]=Xa(s);_e.set(n)}}o(yh,"releaseBuildChats");async function et(e,t={},n){
let r=mt();if(!r)throw new gn;let{route:s}=r;return s?D.requestProfile(s,e,t,n,{spawnPriority:"foreground"}):D.request(e,t,n)}o(et,"chatRequest");function wh(e=[]){let t=new Set(e);for(let[n,r]of qt)t.
has(r)&&qt.delete(n);for(let n of t)_e.get()[n]&&Ie(n,r=>({...Xa(r),busy:!1,missing:!0,deleted:!0}))}o(wh,"forgetDeletedChats");function Ie(e,t){let n=_e.get(),r=n[e]??{stored:e,items:[],busy:!1,segments:{}},
s=t(r);s!==r&&_e.set({...n,[e]:s})}o(Ie,"patchChat");function vh(e,t){return ih(t,e),{...e?.model&&e?.provider?{model:e.model,provider:e.provider}:{},...e?.effort?{reasoning_effort:e.effort}:{},...typeof e?.fast=="boolean"&&qd.has(e?.provider)?{fast:e.fast}:
{}}}o(vh,"newChatChoice");var kh=new Map;async function Za(e,t){let n=_e.get()[e];return n?.runtime?(Ie(e,r=>({...r,heldPick:{...r.heldPick??{},...t}})),n.busy?{ok:!0,held:!0}:qn(e)):{ok:!1}}o(Za,"pic\
kBuildModel");async function qn(e,{confirmed:t=!1}={}){let n=_e.get()[e],r=n?.heldPick;if(!n?.runtime||!r||n.applyingPick)return{ok:!1};Ie(e,s=>({...s,applyingPick:!0}));try{if(r.model&&r.provider){let l=await et(
"config.set",{session_id:n.runtime,key:"model",value:`${r.model} --provider ${r.provider} --session`,...t?{confirm_expensive_model:!0}:{}});if(l?.confirm_required)return Ie(e,c=>({...c,applyingPick:!1,
pickConfirm:{message:String(l.confirm_message||"This model costs more to run.")}})),{ok:!1,confirm:!0};Ie(e,c=>Wn(c,{model:r.model,provider:r.provider}))}r.effort&&(await et("config.set",{session_id:n.
runtime,key:"reasoning",value:r.effort}),Ie(e,l=>Wn(l,{reasoning_effort:r.effort})));let s=r.fast===!0&&r.model&&r.fastOk===!1?!1:r.fast;typeof s=="boolean"&&(await et("config.set",{session_id:n.runtime,
key:"fast",value:s?"fast":"normal"}),Ie(e,l=>Wn(l,{fast:s}))),Ie(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l,h=c&&c!==r?c:null;return h?{...u,heldPick:h}:u});let i=_e.get()[e];return i?.
heldPick&&!i.busy&&qn(e),{ok:!0}}catch(s){let{message:i}=be(s);return kh.set(e,Date.now()),Ie(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l;return u}),D.notify({kind:"error",message:`Could\
 not switch: ${i}`}),{ok:!1}}}o(qn,"applyBuildPick");async function Ah(e,t=3e4){let n=Date.now();for(;Date.now()-n<t;){let r=_e.get()[e];if((kh.get(e)??0)>=n)return{ok:!1};if(!r?.heldPick||r.pickConfirm)
return{ok:!0};r.applyingPick?await new Promise(s=>setTimeout(s,25)):await qn(e)}return{ok:!0}}o(Ah,"settleBuildPick");function Sh(e){Ie(e,t=>{let{heldPick:n,pickConfirm:r,applyingPick:s,...i}=t;return i})}
o(Sh,"cancelBuildPick");var iA=200;function aA(e){let t=Wa(e);return e.some(n=>n.kind==="tools"&&n.tools.some(r=>{let s=r.info?.helpers;return r.name===kr&&(r.state==="running"||s&&!s.results.length&&s.started.some(i=>!qa(t,
s,i)))}))}o(aA,"helpersMayRun");async function Eh(e){let t=_e.get()[e];if(!(!t?.runtime||!aA(t.items??[])))try{let n=await et("subagent.list",{session_id:t.runtime});Array.isArray(n?.subagents)&&Ie(e,
r=>({...r,helpers:ph(r.helpers,n.subagents)}))}catch{}}o(Eh,"refreshHelpers");async function el(e,t){let n=_e.get()[e]?.runtime;if(!n||!t.length)return;let r=await Promise.all(t.map(i=>et("subagent.in\
terrupt",{session_id:n,subagent_id:i}).then(l=>l?.found===!1?"It had already finished.":null,l=>be(l).message))),s=r.find(Boolean);s&&r.every(Boolean)&&D.notify({kind:"error",message:`Could not stop t\
he helper: ${s}`})}o(el,"stopHelpers");async function Kh(e,t,n=null){let r=_e.get()[e]?.runtime;return r?et("session.transcript",{session_id:r,subagent_id:t,order:"oldest",limit:iA,...n?{cursor:n}:{}}):
null}o(Kh,"readHelperTranscript");var lA=new Set(["signature","projection","data","type"]);function ep(e,t){if(Array.isArray(e))e.forEach(n=>ep(n,t));else if(e&&typeof e=="object"){t(e.type==="reasoning.summary"?e.summary:e.type==="re\
asoning.text"?e.text:e.thinking);for(let[n,r]of Object.entries(e))lA.has(n)||ep(r,t)}}o(ep,"nestedReasoning");function cA(e){let t=e;if(typeof t=="string"){if(!/^\s*[[{]/.test(t))return t.trim();try{t=
JSON.parse(t)}catch{return""}}let n=[],r=o(s=>{let i=typeof s=="string"?s.trim():"";i&&!n.includes(i)&&n.push(i)},"keep");for(let s of Array.isArray(t)?t:[t])r(typeof s=="string"?s:[s?.summary,s?.thinking,
s?.content,s?.text].find(i=>typeof i=="string"&&i.trim())),ep(s,r);return n.join(`

`)}o(cA,"detailsText");function Ch(e){return Array.isArray(e)?new Map(e.filter(t=>t?.row_id!=null).map(t=>[t.row_id,t])):null}o(Ch,"displayRows");function Nh(e,t){let n=t&&e.row_id!=null?t.get(e.row_id):
e;return typeof n?.display_reasoning=="string"?n.display_reasoning.trim():[n?.reasoning,n?.reasoning_content].find(s=>typeof s=="string"&&s.trim())?.trim()??cA(n?.reasoning_details)}o(Nh,"storedThough\
t");function tp(e,t){return t?e.map(n=>n.held?{...n,held:!1}:n):e.filter(n=>!n.held)}o(tp,"settledThoughts");function Bh(e,t,n){let r=e.at(-1)?.kind==="assistant"?e.length-1:e.length;return[...e.slice(
0,r),{kind:"thought",open:!1,text:t,at:e[r]?.at??n},...e.slice(r)]}o(Bh,"thoughtBeforeWords");function dA(e){return typeof e.text=="string"&&e.text?e.text:typeof e.content=="string"?e.content:Array.isArray(e.content)?e.content.map(t=>t?.type==="text"&&typeof t.text=="string"?t.text:"").join(""):
""}o(dA,"messageText");function pA(e,t,n,r){if(!e)return null;let{steps:s,finished:i}=e;if(r===s.length){let c=s[n];return!i.has(c)&&(c.name===t.name||t.name==="tool")?c:null}let l=s.filter(c=>c.name===
t.name&&!i.has(c));return l.length===1?l[0]:null}o(pA,"matchingStep");function $n(e,t=!1,n=null,r=!1,s=!1){let i=[],l=Ch(n),c=new Map,d=!1,p=null,u=0,h=0,f=null,b=r?new Map:null,g=o(()=>{if(d){let y=i.
findLast(S=>S.kind==="user"&&!S.followup)?.at??null;i.push({kind:"end",status:"complete",at:p,startedAt:y,history:!0})}d=!1,c.clear()},"closeTurn"),x=o((y,S,w,E,k)=>{let v={id:`history-${u++}`,gatewayId:y.
id,name:y.name,args:co(y.args),report:Vo(y.name,y.args),state:y.name===lo?"unknown":"done",startedAt:S},C=i[i.length-1];return r&&Object.assign(v,{sent:y.args,call:`${E}:${w}`,member:k}),C?.kind==="to\
ols"?C.tools.push(v):i.push({kind:"tools",tools:[v]}),v},"addTool");for(let y of Array.isArray(e)?e:[]){if(!y||y.display_kind==="hidden")continue;let S=dA(y),w=Number.isFinite(y.timestamp)&&y.timestamp>
0?y.timestamp:null,E=w===null?null:w*1e3;if(y.role==="user"){if(!S.trim())continue;if(za({...y,text:S})){let v=Ua(y,S);g(),i.push({kind:"user",text:v.title,at:E,notice:v});continue}let k=y.display_kind===
"steer";k||g(),i.push({kind:"user",text:S,at:E,followup:k})}else if(y.role==="assistant"){d=!0,s&&i.push({kind:"call",number:++h,at:E,took:E&&f?(E-f)/1e3:null});let k=Nh(y,l);k&&i.push({kind:"thought",
open:!1,held:!0,text:k,at:E}),S.trim()&&i.push({kind:"assistant",open:!1,text:S,at:E});for(let v of Array.isArray(y.tool_calls)?y.tool_calls:[]){let C=v?.id??null,M=v?.function?.name??v?.name,P=b?.get(
C)??0,K=en(C,M,v?.function?.arguments??v?.args).map((A,_)=>x(A,E,C,P,_));b?.set(C,P+1),C&&c.set(C,{name:M,steps:K,finished:new Set})}}else if(y.role==="tool"){d=!0;let k=y.tool_call_id??null,v=y.name??
y.tool_name,C=c.get(k),M=en(k,v,y.args),P=S||y.content,K=kn(P),A=$a({result:K}),_=M.length===1&&(!C||C.steps.length===1),R=C?.name==="tool_call"&&M.length===1&&["tool_call","tool"].includes(M[0].name),
T;R&&(_||A)?T=C.steps.filter(B=>!C.finished.has(B)):T=M.map((B,O)=>{let L=pA(C,B,O,M.length)??x(B,E,k,(b?.get(k)??0)-1);return L.args=L.args??co(B.args),r&&(L.sent=L.sent??B.args),L});for(let B of T)B.
finishedAt=E,E&&B.startedAt&&(B.duration=Math.max(0,(E-B.startedAt)/1e3)),_&&typeof k=="string"&&w!==null&&(B.resultCall={id:k,timestamp:w}),P&&(r&&(B.returned=P),B.info=Ha(B.name,P,_)??B.info,A?B.state=
"failed":B.state==="unknown"&&(B.info?.buildRef||K?.ok===!0||K?.structuredContent?.success===!0)&&(B.state="done")),C?.steps.includes(B)&&C.finished.add(B);C&&(R||C.finished.size===C.steps.length)&&c.
delete(k)}E&&(p=E),s&&(f=E)}if(t)for(let[y,{steps:S,finished:w}]of c)for(let E of S.filter(k=>!w.has(k)))Object.assign(E,{state:"running",callId:y,turn:null});else g();return i}o($n,"historyItems");async function tl(e,t){let n=await Oe(Um,{game:e,stored:t},2e4);return n?.ok&&Array.isArray(n.builds)?n.builds:!1}o(tl,"requestBuildSnapshots");function nl(e,t){if(!Array.isArray(t))return null;let n=t.
flatMap(r=>{let s=Array.isArray(r.buildRefs)?r.buildRefs:[],i=Array.isArray(r.buildCalls)?r.buildCalls:[];return(e.buildRef?[e.buildRef]:i.filter(c=>e.resultCall&&e.resultCall.id===c.id&&e.resultCall.
timestamp===c.timestamp).map(c=>c.ref)).filter(c=>s.includes(c)).map(c=>({id:String(r.id),buildRef:c}))});return n.length===1?n[0]:null}o(nl,"snapshotFor");var uA=400;async function Rh(e){let t=(await et("config.get",{key:"show_reasoning",session_id:e},1e4).catch(()=>null))?.value;return t==="1"?!0:t==="0"?!1:null}o(Rh,"thoughtsShown");async function mA(e,t,n){
let r=n.flatMap(i=>i.kind==="tools"?i.tools:[]).filter(i=>i.name===lo&&i.state==="unknown"&&i.resultCall&&!i.args?.sourcePath);if(!t||!r.length)return new Set;let s=await tl(t,e).catch(()=>!1);return new Set(
r.filter(i=>nl(i,s)))}o(mA,"confirmedBuilds");function Mh(e,t,n,r){return[r.some(s=>s.held)?Rh(n).then(s=>({shown:s,confirmed:new Set})):null,mA(e,t,r).then(s=>({shown:null,confirmed:s}))].filter(Boolean)}
o(Mh,"historyAnswers");function Ph(e,t){return new Promise(n=>{let r=o(()=>{s(),clearTimeout(i),n()},"done"),s=_e.listen(l=>l[e]?.busy&&r()),i=setTimeout(r,uA);Promise.all(t).then(r)})}o(Ph,"answersSo\
on");function Th(e,{shown:t,confirmed:n}){let r=n.size?e.map(s=>s.kind==="tools"&&s.tools.some(i=>n.has(i))?{...s,tools:s.tools.map(i=>n.has(i)?{...i,state:"done"}:i)}:s):e;return t===null?r:tp(r,t)}o(
Th,"answered");async function _h(e,t){if(!_e.get()[e]?.items.some(r=>r.held))return;let n=await Rh(t);n!==null&&Ie(e,r=>({...r,items:tp(r.items,n)}))}o(_h,"settleThoughts");var es=o(e=>e.items[e.items.length-1],"lastItem");function ot(e){let t=es(e);return(t?.kind==="assistant"||t?.kind==="thought")&&t.open?{...e,items:[...e.items.slice(0,-1),{...t,open:!1}]}:e}o(ot,"sea\
lText");function Ih(e,t,n,r){let s=es(e);return s?.kind===t&&s.open?{...e,items:[...e.items.slice(0,-1),{...s,text:s.text+n}]}:{...e,items:[...ot(e).items,{kind:t,open:!0,text:n,at:r}]}}o(Ih,"appendTe\
xt");function np(e,t,n){if(!t)return e;let r=o(s=>s.callId===t&&s.state==="running"&&s.turn===(e.turn??null),"matches");for(let s=e.items.length-1;s>=0;s--){let i=e.items[s];if(i.kind==="user"&&!i.followup||
i.kind==="end")break;if(i.kind==="tools"&&i.tools.some(r)){let l=[...e.items];return l[s]={...i,tools:i.tools.map(c=>r(c)?n(c):c)},{...e,items:l}}}return e}o(np,"updateTool");function po(e,t=Date.now()){
return t-(e.lastEventAt??0)>500?{...e,lastEventAt:t}:e}o(po,"touched");function fA(e){if(!e.busy)return!1;for(let t=e.items.length-1;t>=0;t--){let n=e.items[t];if(n.kind==="user"&&!n.followup||n.kind===
"end")return!1;if(n.kind==="tools"&&n.tools.some(r=>r.name===kr&&r.state==="running"))return!0}return!1}o(fA,"waitsOnHelpers");function mi(e,t){return e.activity===t?e:{...e,activity:t}}o(mi,"withActi\
vity");function ts(e,t,n=Date.now()){let r=ot(e).items.map(s=>s.kind==="tools"&&s.tools.some(i=>i.state==="running")?{...s,tools:s.tools.map(i=>i.state==="running"?{...i,state:t==="interrupted"?"stopp\
ed":"done"}:i)}:s);return{...e,items:[...r,{kind:"end",status:t,at:n,startedAt:e.turnStartedAt??null}],busy:!1,waiting:!1,turnText:0,activity:null,turnStartedAt:null,lastCompleteAt:n,lastEventAt:n}}o(
ts,"endTurn");function rl(e){return Array.isArray(e)?e.filter(t=>t?.status==="unknown"&&typeof t.admission_id=="string").map(t=>({id:t.admission_id})):[]}o(rl,"lostTurns");function Dh(e,t){return(Array.
isArray(e)?e:[]).filter(n=>n?.status==="queued"&&typeof n.text=="string"&&n.text).map(n=>za(n)?{kind:"user",text:n.text,at:t,helperNotice:!0}:{kind:"user",text:n.text,at:t})}o(Dh,"queuedTurns");var rp=o(
e=>(e?.queued??[]).filter(t=>!t.helperNotice),"waitingMessages");function Oh(e,t){let n=t.payload??{},r=t.replay_epoch??n.replay_epoch;if(typeof r=="string"&&r!==e.epoch&&(e={...e,epoch:r,seq:null,segments:{}}),
typeof t.seq=="number"){if(typeof e.seq=="number"&&t.seq<=e.seq)return e;e={...e,seq:t.seq}}let s=Date.now();if(t.type?.startsWith("tool.")&&n.turn_id&&e.turn&&(n.turn_id!==e.turn||!e.busy&&es(e)?.kind===
"end"))return e;if(ja.includes(t.type)){let i=dh(e.helpers,t,s);return i===e.helpers?e:fA(e)?po({...e,helpers:i},s):{...e,helpers:i}}switch(t.type){case"message.start":{let i=!e.busy||es(e)?.kind==="e\
nd",[l,...c]=i?e.queued??[]:[];if(n.display_kind===Yd){let d=Ua(n);e={...ot(e),items:[...ot(e).items,{kind:"user",text:d.title,at:s,notice:d}],queued:l?.helperNotice?c:e.queued}}else if(l){let d=l.helperNotice?
{kind:"user",text:l.text,at:s}:{...l,at:s};e={...ot(e),items:[...ot(e).items,d],queued:c}}return{...ot(e),busy:!0,turn:n.turn_id??null,turnText:0,segments:{},activity:"thinking",turnStartedAt:e.busy&&
e.turnStartedAt?e.turnStartedAt:s,lastEventAt:s}}case"message.delta":{if(n.text==null)return ot(e);let i=String(n.text);if(typeof n.offset=="number"){let l=`${n.turn_id??""}:${n.segment??0}`,c=e.segments?.[l]??
0;if(n.offset+i.length<=c)return e;i=n.offset<c?i.slice(c-n.offset):i,e={...e,segments:{...e.segments,[l]:n.offset+n.text.length}}}return i?po(mi({...Ih(e,"assistant",i,s),turnText:(e.turnText??0)+i.length},
"writing"),s):e}case"reasoning.delta":case"thinking.delta":{let i=t.type==="reasoning.delta"&&typeof n.text=="string"?n.text:"";return e.busy?po(mi(i?Ih(e,"thought",i,s):e,"thinking"),s):e}case"reason\
ing.available":return e.busy&&n.text?po({...e,items:Bh(e.items,String(n.text),s)},s):e;case"status.update":{let i=String(n.kind??"");return/compress|compact/.test(i)&&e.busy?po(mi(e,"compacting"),s):e.
activity==="compacting"&&i==="ready"?mi(e,"thinking"):e}case"message.interim":return n.already_streamed||!n.text?ot(e):{...ot(e),items:[...ot(e).items,{kind:"assistant",open:!1,text:String(n.text),at:s}],
turnText:(e.turnText??0)+1};case"tool.generating":return e.busy?po(mi(e,"preparing"),s):e;case"tool.start":{if(n.tool_id!=null&&np(e,n.tool_id,p=>p)!==e)return e;let i=ot(e),l=en(n.tool_id??`t${s}`,String(
n.name??""),n.args).map(p=>({id:p.id,callId:n.tool_id,turn:e.turn??null,name:p.name,args:co(p.args),report:Vo(p.name,p.args),preview:n.preview??n.context??null,state:"running",startedAt:s})),c=es(i),d=c?.
kind==="tools"?[...i.items.slice(0,-1),{...c,tools:[...c.tools,...l]}]:[...i.items,{kind:"tools",tools:l}];return{...i,items:d,activity:"tool",lastEventAt:s}}case"tool.progress":{let i={percent:typeof n.
percent=="number"?n.percent:null,message:n.message??null};return po(np(e,n.tool_id,l=>({...l,progress:i})),s)}case"tool.complete":{let i=en(n.tool_id||`t${s}`,String(n.name??""),n.args),l=o(p=>({...p,
args:p.args??co(n.args),report:p.report??Vo(p.name,i[0]?.args),state:$a(n)?"failed":"done",summary:n.summary??null,finishedAt:s,duration:typeof n.duration_s=="number"?n.duration_s:p.startedAt?(s-p.startedAt)/
1e3:null,image:typeof n.image_path=="string"?n.image_path:null,info:Ha(p.name,n.result,(p.gatewayId??p.id)===n.tool_id||!n.tool_id&&i.length===1),progress:null}),"done"),c=np(e,n.tool_id,l);return{...c!==
e?c:{...ot(e),items:[...ot(e).items,{kind:"tools",tools:i.map(p=>l({id:p.id,name:p.name,args:co(p.args),report:Vo(p.name,p.args)}))}]},activity:e.busy?"thinking":e.activity,lastEventAt:s}}case"message\
.complete":{if(!e.busy&&es(e)?.kind==="end")return e;let i=ot(e),l=typeof n.text=="string"?n.text:"";l&&!n.response_reused&&!(e.turnText>0)&&(i={...i,items:[...i.items,{kind:"assistant",open:!1,text:l,
at:s}]});let c=n.error??n.failure_reason??(n.status==="error"?"The turn failed.":null);return c&&(i={...i,items:[...i.items,{kind:"error",text:String(c)}]}),ts(i,n.status==="interrupted"?"interrupted":
c?"error":"complete",s)}case"approval.request":case"clarify.request":{let i=n.request_id??n.prompt_id??null;return i&&e.items.some(l=>l.requestId===i)?e:{...ot(e),waiting:!0,lastEventAt:s,items:[...ot(
e).items,{kind:t.type==="approval.request"?"approval":"clarify",payload:n,requestId:i}]}}case"approval.settled":case"clarify.settled":{let i=n.request_id??n.prompt_id??null,l=e.items.map(c=>i&&c.requestId===
i&&!c.answered?{...c,answered:"answered"}:c);return{...e,items:l,waiting:l.some(c=>c.requestId&&!c.answered)}}case"session.info":{let i=Wn(e,n);if(!Array.isArray(n.pending))return i;let l=rl(n.pending),
c=i.lost??[],p=l.length!==c.length||l.some((u,h)=>u.id!==c[h].id)?{...i,lost:l}:i;return l.length&&p.busy&&n.running===!1?{...p,busy:!1,waiting:!1,activity:null,turnStartedAt:null}:p}case"error":{let i={
...ot(e),items:[...ot(e).items,{kind:"error",text:String(n.message??"Something went wrong.")}]};return e.busy?ts(i,"error",s):{...i,busy:!1,waiting:!1}}default:return e}}o(Oh,"reduceChat");var Hn=null;function Gh(){Hn??=new Map}o(Gh,"startPromptChecks");function Lh(){for(let e of Hn.values())clearTimeout(e);Hn=null}o(Lh,"stopPromptChecks");function hA(e){return!!(e?.busy&&e.items.some(t=>t.
kind==="tools"&&t.tools.some(n=>n.state==="running")))}o(hA,"toolRunning");function gA(e,t){let n=new Set(t.map(l=>l.id)),r=new Set(e.items.filter(l=>l.requestId).map(l=>l.requestId)),s=e.items.map(l=>l.
requestId&&!l.answered&&!n.has(l.requestId)?{...l,answered:"answered elsewhere"}:l),i=t.filter(l=>!r.has(l.id)).map(l=>({kind:l.method==="approval"?"approval":"clarify",requestId:l.id,payload:l.params??
{}}));return i.length||s.some((l,c)=>l!==e.items[c])?{...e,items:[...s,...i],waiting:i.length>0||s.some(l=>l.requestId&&!l.answered)}:e}o(gA,"mergeOpenRequests");async function bA(e,t){if(Hn!==t)return;
t.delete(e);let n=_e.get()[e];if(!(!n?.runtime||!n.busy)){try{let r=await et("session.resume",{session_id:e,omit_messages:!0});if(Hn!==t)return;let s=(Array.isArray(r?.open_requests)?r.open_requests:[]).
filter(i=>i&&typeof i.id=="string"&&(i.method==="clarify"||i.method==="approval"));Ie(e,i=>{let l=gA(i.unreachable?{...i,unreachable:0}:i,s);return r?.running===!1&&!s.length&&l.busy?ts(l,"complete"):
l}),Hn===t&&!_e.get()[e]?.busy&&_e.get()[e]?.heldPick&&qn(e)}catch{if(Hn!==t)return;Ie(e,r=>({...r,unreachable:(r.unreachable??0)+1}))}Hn===t&&_e.get()[e]?.busy&&ns(e,hA(_e.get()[e])?2500:4e3)}}o(bA,"\
checkOpenRequests");function ns(e,t=1200){let n=Hn;n&&!n.has(e)&&n.set(e,setTimeout(()=>{bA(e,n)},t))}o(ns,"schedulePromptCheck");var fi={once:"Allow once",session:"Allow for this chat",always:"Always\
 allow",deny:"Deny"};async function ol(e,t){let n=_e.get()[e];if(n?.runtime||n?.opening)return;t??=n?.game;let r=Symbol(),s=o(()=>_e.get()[e]?.openId===r,"active");Ie(e,i=>({...i,game:t,openId:r,opening:!0,failure:null}));
try{if(await Zd(),!s())return;let i=await et("session.resume",{session_id:e,display_projection:!0},6e4);if(!s())return;let l=i?.session_id;l&&qt.set(l,e);let c=typeof i?.running=="boolean"?i.running:!!_e.
get()[e]?.busy,d=i?.pending??i?.info?.pending_submissions,p=Date.now(),u=$n(i?.messages,c,i?.display_messages),h=!c&&!n?.items?.length;if(Ie(e,b=>({...Wn(b,i?.info),runtime:l,opening:h,unsettled:h,items:b.
failedTurn?[...u,...b.failedTurn]:u,queued:Dh(d,p),lost:rl(d),lostFailure:null,missing:!1,busy:c,turn:null,activity:c?b.activity??"thinking":null,turnStartedAt:c?b.turnStartedAt??Date.now():null,lastEventAt:Date.
now(),unreachable:0})),!s())return;l&&c&&ns(e),Eh(e);let f=Mh(e,t,l,u);for(let b of f)b.then(g=>{s()&&Ie(e,x=>({...x,items:Th(x.items,g)}))});if(h){if(await Ph(e,f),!s())return;Ie(e,b=>({...b,opening:!1,
unsettled:!1}))}}catch(i){if(!s())return;let{message:l}=be(i),c=i?.code===4007||/^session not found$/i.test(l.trim());Ie(e,d=>({...d,opening:!1,unsettled:!1,failure:l,missing:c}))}}o(ol,"openBuildChat");
async function hi(e){if(!_e.get()[e]?.opening){for(let[n,r]of qt)r===e&&qt.delete(n);Ie(e,Xa),await ol(e)}}o(hi,"reopenBuildChat");async function op(e,t,n){await Zd();let r=vh(t,n),s=await et("session\
.create",{hidden:!0,source:"gui",...r},6e4),i=s?.stored_session_id??s?.session_id,l=s?.session_id,c=s?.info;if(!i||!l)throw new Error("Hermes did not return a session.");if(s.message_count>0||s.messages?.
length)throw new Error("Hermes returned an existing conversation. Your message was not sent.");if(r.model&&(c?.model!==r.model||c?.provider!==r.provider))throw new Error(`Hermes did not confirm ${r.model}\
 (${r.provider}) for the new conversation. Your message was not sent.`);return qt.set(l,i),Ie(i,d=>({...Wn(d,c),runtime:l,title:e,items:[]})),i}o(op,"createBuildChat");async function uo(e,t,n=t,r=[],{
mustLand:s=!1,assetChange:i=null,retryInPlayer:l=!1}={}){if(Nt())return D.notify({kind:"warning",message:Xt}),!1;if(!_e.get()[e]?.runtime&&(await ol(e),Nt()))return D.notify({kind:"warning",message:Xt}),
!1;let c=_e.get()[e],d=c?.runtime&&!c.busy&&c.heldPick?await Ah(e):{ok:!0},p=_e.get()[e];if(i&&(p?.assetChange!==i||!Qa(p)))return!1;let u=Date.now(),h=!!p?.runtime,f=!!p?.lost?.length,b=!!p?.busy||f,
g=xh(),x={kind:"user",text:n,at:u,submission:g,followup:!!p?.busy,...i?{assetChange:i}:{},...p?.info?.model?{model:p.info.model,effort:p.info.effort??""}:{},...r.length?{attachments:r}:{}};Ie(e,S=>({...S,
busy:h&&!f,activity:h&&!f?"thinking":S.activity,turnStartedAt:h&&!f?S.busy&&S.turnStartedAt?S.turnStartedAt:u:S.turnStartedAt,lastEventAt:u,failedTurn:null,items:[...ot(S).items,x]}));function y(S){let w={
kind:"error",text:S};l||(w.resend={text:t,shown:n,attachments:r}),Ie(e,E=>{let k=ts({...E,items:[...E.items,w]},"error");return{...k,failedTurn:[{...x,followup:!1},w,k.items.at(-1)]}})}if(o(y,"failed"),
!p?.runtime)return y("This conversation could not be opened, so the message was not sent."),!s;if(!d.ok)return y("The model change did not go through, so the message was not sent."),!s;ns(e);try{let S=r.
length?`${r.map(oh).join(`
`)}
${t}`:t,w=await et("prompt.submit",{session_id:p.runtime,submission_id:g,text:S});b&&(w?.status==="queued"||w?.status==="streaming")&&Ie(e,E=>{let k=E.items.findIndex(K=>K.submission===g);if(k===-1)return E;
let v={...E.items[k],followup:!1},C=E.items.filter(K=>K.submission!==g);if(w.status==="queued")return{...E,items:C,queued:[...E.queued??[],v]};let M=C.findIndex((K,A)=>A>=k&&K.kind==="end"),P=M===-1?k:
M+1;return{...E,items:[...C.slice(0,P),v,...C.slice(P)]}})}catch(S){let{message:w}=be(S);return y(w),/not.?found|4007|unknown session/i.test(w)&&hi(e),!s}return!0}o(uo,"sendBuildChat");async function sp(e){
let t=_e.get()[e];t?.runtime&&await et("session.interrupt",{session_id:t.runtime}).catch(()=>{})}o(sp,"stopBuildChat");async function Fh(e){let t=_e.get()[e];if(!(!t?.runtime||t.resuming)){if(Nt()){D.
notify({kind:"warning",message:Xt});return}Ie(e,n=>({...n,resuming:!0,lostFailure:null}));try{let n=await et("session.resume",{session_id:e,omit_messages:!0},6e4),r=n?.session_id??t.runtime,s=n?.pending??
n?.info?.pending_submissions??[];for(let l of rl(s)){if(Nt()){Ie(e,c=>({...c,resuming:!1})),D.notify({kind:"warning",message:Xt});return}await et("prompt.resolve_unknown",{session_id:r,admission_id:l.
id})}let i=Array.isArray(s)&&s.some(l=>l?.status==="queued");Ie(e,l=>({...l,lost:[],resuming:!1})),i||await uo(e,"Your last turn was cut off when Hermes restarted. Continue where you left off.","Conti\
nue")}catch(n){Ie(e,r=>({...r,resuming:!1,lostFailure:be(n).message}))}}}o(Fh,"resumeBuildChat");async function ip(e,t,n){let r=_e.get()[e];if(!r?.runtime)return;let s=t.payload??{},i;if(t.requestId&&
t.kind==="clarify")i=(async()=>{try{for(let[l,c]of Object.entries(n??{}))await et("clarify.lock",{request_id:t.requestId,question_id:l,answer:c??""})}catch(l){if(!be(l).notLoaded)throw l;if((await et(
"request.answer",{id:t.requestId,result:{answers:n,outcome:"submitted"}}))?.status==="expired")throw new Error("That question has already closed.")}})();else if(t.kind==="approval")i=et("approval.resp\
ond",{session_id:r.runtime,choice:n,...s.request_id?{request_id:s.request_id}:{}});else{let l=s.prompt_id??s.request_id,c=typeof n=="string"?n:Object.values(n??{}).filter(Boolean).join("; ");i=et("cla\
rify.respond",{session_id:r.runtime,answer:c,...l?{request_id:l}:{}})}try{await i;let l=typeof n=="string"?n:Object.values(n??{}).map(d=>d??"skipped").join("; "),c=typeof n=="string"?[fi[n]??n]:Object.
values(n??{}).map(d=>String(d??"skipped"));Ie(e,d=>({...d,waiting:!1,items:d.items.map(p=>p===t||t.requestId&&p.requestId===t.requestId?{...p,answered:l,answers:c}:p)}))}catch(l){D.notify({kind:"error",
message:`Could not answer Hermes: ${be(l).message}`})}}o(ip,"answerBuildPrompt");function An(e){let t=mt();t&&typeof D.openSession=="function"&&D.openSession(e,t.profile?{profile:t.profile}:{}).catch(
n=>D.notify({kind:"error",message:`Could not open the chat: ${be(n).message}`}))}o(An,"openInFullChat");var ap=o(e=>Qa(e)&&!e.assetChange,"canSendAssetChange");async function jh(e,t,n,r){if(!ap(_e.get()[e]))return!1;let s={path:r[0].path,text:n};Ie(e,u=>({...u,assetChange:s}));let i=!1,l=!1,c=null,d=o(()=>{
let u=_e.get()[e];i||=u.items.at(-1)?.assetChange===s,l||=i&&!u.busy&&!u.opening,!(c===null||c&&!l)&&(p(),c&&Oa(s.path),Ie(e,h=>({...h,assetChange:null,...c?{lastAssetChange:s}:{}})))},"finish"),p=_e.
listen(d);try{return c=await uo(e,t,n,r,{assetChange:s,mustLand:!0}),c}finally{c??=!1,d()}}o(jh,"sendAssetChange");async function zh(e,t,n,r,s,i){let l=n[0].toUpperCase()+n.slice(1),c;try{c=await Oe(zm,{game:e,...t},6e4)}catch(d){return i(),D.notify({kind:"error",message:`Could not confirm restore of ${n}: ${be(d).
message}`}),!0}if(c?.code==="PARTIAL"||c?.problems?.length){i();let d=c.problems?.[0],p=c.backup?` (snapshot ${c.backup})`:"";return D.notify({kind:"error",message:`Restore of ${n} was incomplete. The\
 previous files were saved${p}.${d?` ${d}`:""}`}),!0}if(!c||c.code==="ERROR")return i(),D.notify({kind:"error",message:`Could not confirm restore of ${n}: ${c?.error??"No restore result was returned."}`}),
!0;if(!c.ok)return D.notify({kind:"error",message:`Could not restore ${n}: ${c.error??"Restore failed."}`}),!1;i();try{let d=r?`${n} ("${r}")`:`${n} (snapshot ${t.id})`;if(await s(`I restored the game\
 to ${d} from the hermretro Builds menu. The previous files are saved. Please build it again and check that it still works.`,r?`Restore ${n} · ${r}`:`Restore ${n}`))return!0}catch(d){return D.notify(
{kind:"error",message:`${l} was restored, but the rebuild request failed: ${be(d).message}`}),!0}return D.notify({kind:"error",message:`${l} was restored. The rebuild request could not be confirmed.`}),
!0}o(zh,"restoreProjectBuild");function Uh(e,t){let n=Math.max(0,Math.round(t/1e3-e));return n<5?"just now":n<60?`${n}s ago`:n<3600?`${Math.round(n/60)} min ago`:`${Math.round(n/3600)} h ago`}o(Uh,"ago");function tn(e,t=1e3){let[n,
r]=N(()=>Date.now());return I(()=>{if(!e)return;r(Date.now());let s=setInterval(()=>r(Date.now()),t);return()=>clearInterval(s)},[e,t]),n}o(tn,"useNow");function rs(e){let t=Math.max(0,Math.round(e/1e3));
if(t<60)return`${t}s`;let n=Math.floor(t/60);return n<60?`${n}m ${String(t%60).padStart(2,"0")}s`:`${Math.floor(n/60)}h ${n%60}m`}o(rs,"spanWords");function gi(e){let t=Math.max(0,Math.floor(e/1e3));return`${Math.
floor(t/60)}:${String(t%60).padStart(2,"0")}`}o(gi,"clock");function os(e){if(!e)return"";try{return new Date(e).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}catch{return""}}o(os,"timeOfDa\
y");function ss({since:e}){let t=tn(!!e);return e?gi(t-e):""}o(ss,"Elapsed");function Wh({builds:e,chat:t,game:n}){let r=e[e.length-1]??null,s=[...e].reverse().find(c=>c.state==="built")??null,i="quiet",l;return t?.busy?m("span",{className:"cs-b-pill busy",children:[a("i",{className:"\
cs-b-spin"}),"Working · ",a(ss,{since:t.turnStartedAt??Date.now()})]}):(n?r?.state==="failed"?(i="bad",l=`Build #${r.n} didn’t finish`):r?.state==="unknown"?l=`Build #${r.n} · outcome unknown`:n.state===
"changed"?(i="warn",l=s?`Edited since build #${s.n}`:"Edited since the last build"):s?(i="good",l=`Build #${s.n} · up to date`):n.state==="ready"?(i="good",l="Built · up to date"):n.state==="failed"?
(i="bad",l="The last build failed"):l="No builds yet":l="Setting up",m("span",{className:`cs-b-pill ${i}`,children:[i==="quiet"?null:a("i",{className:"cs-b-pill-dot"}),l]}))}o(Wh,"BuildPill");var xA=new Intl.
DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"medium"});function qh({builds:e,busy:t,game:n,stored:r,onShow:s,onRestore:i}){let[l,c]=N(!1),[d,p]=N(null),[u,h]=N(null),[f,b]=N(!1),g=G(null);I(()=>{
if(!l){h(null);return}let k=!0;p(null),tl(n.id,r).then(M=>k&&p(M)).catch(()=>k&&p(!1));let v=o(M=>{g.current&&!g.current.contains(M.target)&&c(!1)},"onDown"),C=o(M=>{M.key==="Escape"&&c(!1)},"onKey");
return window.addEventListener("mousedown",v),window.addEventListener("keydown",C),()=>{k=!1,window.removeEventListener("mousedown",v),window.removeEventListener("keydown",C)}},[l,n.id,r,e]);let x=e[e.
length-1]??null,y=[...e].reverse().map(k=>({build:k,snapshot:nl(k,d),key:k.key})),S=y.find(({build:k,snapshot:v})=>k.state==="built"||k.state==="unknown"&&v)?.build??null,w=new Set(y.map(k=>k.snapshot?.
id)),E=[];for(let k of Array.isArray(d)?d:[]){let v=String(k.id),C=k.builds?.length||k.reason==="build"&&!k.buildRefs?.length,M=k.reason==="before-restore"||Number.isFinite(k.backup?.at),P=Number.isFinite(
k.backup?.at)?k.backup.at:k.at,K=new Date(P);(M||C&&!w.has(v))&&Number.isFinite(P)&&Number.isFinite(K.getTime())&&E.push({key:`snapshot:${v}`,snapshot:{id:v},at:P,savedAt:xA.format(K),backup:M})}return y.
push(...E.sort((k,v)=>v.at-k.at)),m("div",{className:"cs-b-swwrap",ref:g,children:[m(U,{"aria-expanded":l,"aria-haspopup":"menu",onClick:o(()=>c(!l),"onClick"),size:"sm",variant:l?"secondary":"ghost",
children:[a(F,{name:"history",size:13}),a("span",{className:"cs-lbl",children:"Builds"}),e.length?a("span",{className:"cs-faint",children:e.length}):null,a(F,{name:"chevron-down",size:11})]}),l?m("div",
{className:"cs-b-sw-pop cs-b-builds",role:"menu",children:[a("span",{className:"cs-eyebrow",children:"Builds"}),y.length?a("div",{className:"cs-b-sw-list",children:y.map(({build:k,snapshot:v,key:C,savedAt:M,
backup:P})=>{let K=k===x,A=k===S,_=!k||k.state!=="failed"&&!(A&&K&&n.state!=="changed"),R=v?.id===u?.snapshot.id&&v?.buildRef===u?.snapshot.buildRef,T=k?.title??(P?"Before-restore backup":"Saved snaps\
hot"),B=k?`build #${k.n}`:`${T.toLowerCase()} from ${M}`,O=k?[k.endAt?os(k.endAt):null,k.unfinished?"unfinished":null,k.state==="failed"?"didn’t finish":k.state==="unknown"&&!v?"outcome unknown":A?n.
state==="changed"?"playing now · edited since":"playing now":null].filter(Boolean).join(" · "):P?`${M} · ${v.id}`:M;return m("div",{className:K?"cs-b-brow on":"cs-b-brow",children:[k?a("span",{className:`\
cs-b-bn${k.state==="failed"?" bad":K?"":" old"}`,children:`#${k.n}`}):a(F,{name:"history",size:16}),m("span",{className:"cs-col cs-grow",children:[a("b",{children:T}),a("small",{children:O})]}),u?.key===
C?m("span",{className:"cs-b-brow-acts",children:[a(U,{"aria-label":f?"Restoring…":`Restore ${B}`,disabled:f||t||!R||!_,onClick:o(async()=>{b(!0);try{await i(v,B,k?.title)&&c(!1)}finally{b(!1)}},"onC\
lick"),size:"sm",children:f?"Restoring…":k?`Restore #${k.n}`:"Restore snapshot"}),a(U,{disabled:f,onClick:o(()=>h(null),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):m("span",{className:"\
cs-b-brow-acts",children:[k?a(U,{onClick:o(()=>{c(!1),s(C)},"onClick"),size:"sm",variant:"ghost",children:"Show"}):null,_?a(vt,{label:t?`Wait until ${we} finishes`:v?`Put the game back to ${B}`:d===null?
"Looking for this build’s files…":d===!1?"Could not load saved builds":"No saved files match this build",children:a("span",{style:{display:"inline-flex"},children:a(U,{disabled:t||f||!v,onClick:o(
()=>h({key:C,snapshot:v}),"onClick"),size:"sm",variant:"outline",children:"Restore"})})}):null]})]},C)})}):d===null?null:a("p",{className:"cs-b-sw-empty cs-small cs-faint",children:d===!1?"Could not l\
oad saved builds":"No builds yet."}),a("p",{className:"cs-b-sw-foot",children:u?"The game as it is now is saved first, then HermRetro builds the restored files as a new build.":"Restore puts back the \
files from an earlier build."})]}):null]})}o(qh,"BuildsMenu");var sl=new Map,bi;function yA(e,t){if(typeof IntersectionObserver!="function"){t(!0);return}return bi??=new IntersectionObserver(n=>{for(let r of n)sl.get(r.target)?.(r.isIntersecting)}),sl.set(e,t),bi.
observe(e),()=>{sl.delete(e),bi.unobserve(e),sl.size||(bi.disconnect(),bi=null)}}o(yA,"observe");function is(e=!0){let t=G(null),[n,r]=N(!1);return I(()=>e&&t.current?yA(t.current,r):void 0,[e]),[t,n]}
o(is,"useOnScreen");var wA={get:o(()=>null,"get")};function $h(e,t){let n=se(D.state.profile??wA),r=ut().selection?.profile??n,s=e?.imageVersion,i=e?.id,l=Ke({queryKey:[W,"gameImage",r,i,s],queryFn:o(async()=>{let c=await ft(
Qm,{id:i,version:s});if(c?.ok!==!0)throw Object.assign(new Error(c?.error||"Could not read the game image."),{code:c?.code});return c},"queryFn"),enabled:!!(t&&i&&s),staleTime:1/0,gcTime:30*6e4,refetchInterval:o(
c=>t&&c.state.error?.code==="UNAVAILABLE"?3e4:!1,"refetchInterval"),retry:o((c,d)=>c<1&&!["CHANGED","NO_GAME","INVALID"].includes(d?.code),"retry")});return s?{image:l.data??null,pending:!l.data&&!l.isError}:
{image:e?{thumb:null,cover:!1}:null,pending:!1}}o($h,"useGameImageQuery");function as(e,t){return $h(e,t).image}o(as,"useGameImage");function Er(e){let[t,n]=is(!!e?.imageVersion),{image:r,pending:s}=$h(
e,n);return[t,r,s]}o(Er,"useVisibleGameImage");function ls({game:e,...t}){let[n,r,s]=Er(e);return a(nn,{...t,image:r,imageRef:n,pending:s})}o(ls,"Cartridge");function nn({image:e,imageRef:t,pending:n=!1,title:r,note:s=null,label:i,disabled:l=!1,play:c=!1,
onClick:d,className:p=""}){let u=e?.thumb,h=e?.cover,f=G(!1);return f.current||=n,m("button",{"aria-label":i??r,className:p?`cs-cart ${p}`:"cs-cart",disabled:l,onClick:d,ref:t,type:"button",children:[
a("span",{className:"slot",children:u?a("img",{alt:h?`${r} cover art`:`${r} title screen`,className:f.current?"late":void 0,draggable:!1,src:u}):m("span",{className:"ph",children:[r,s&&!n?a("small",{children:s},
"note"):null]})},"slot"),u&&!h?m("span",{className:"nocover",children:[a(F,{name:"sparkle",size:9}),"No cover"]},"nocover"):null,c?a("span",{className:"hov",children:a("span",{children:a(F,{name:"play",
size:22})})},"hov"):null]})}o(nn,"CartridgeButton");function kt(e,...t){if(typeof ResizeObserver!="function")return;let n=new ResizeObserver(e);for(let r of t)n.observe(r);return()=>n.disconnect()}o(kt,"watchSize");function Bt(e,{approx:t=!1,unit:n=null}={}){if(n==="MB"&&(e=e||0),!Number.isFinite(e)||e<0)return"";let r=e/1e6,s=n==="MB"?`${Math.round(r).toLocaleString()} MB`:n==="KB"?`${Math.max(1,Math.round(e/1024))}\
 KB`:r>=1e3?`${(r/1e3).toFixed(1)} GB`:r>=100?`${Math.round(r)} MB`:`${r.toFixed(1)} MB`;return t?`≈ ${s}`:s}o(Bt,"formatBytes");var lp=o(e=>`"${e.title}"${e.projectRoot?` (${e.projectRoot})`:""}`,"gameLabel");function xi(e){return`Build ${lp(e)} and its playable web player, so I can play it on the Emulator page of hermretro.`}
o(xi,"buildPrompt");var cp={gbstudio:"GB Studio",gbdk:"GBDK"},yi={ready:["good","Ready"],changed:["warn","Changed since last build"],failed:["bad","Build failed"],unbuilt:["quiet","Not built yet"],romChanged:["bad","ROM \
changed"]};function Hh(e,{kind:t=!0,now:n=Date.now()}={}){return[t?cp[e.kind]??e.kind??null:null,e.rom?.size?Bt(e.rom.size,{unit:"KB"}):null,e.rom?.builtAt?`built ${Uh(e.rom.builtAt,n)}`:"never built"].
filter(Boolean)}o(Hh,"gameMeta");function Yh(e){return`The last build of ${lp(e)} failed${e.error?`:
${e.error}
`:". "}Find the cause, fix it, rebuild, and show me the result.`}o(Yh,"fixPrompt");function Qh({game:e}){let[t,n]=Er(e);return a("span",{"aria-hidden":!0,className:n?.thumb?"cs-b-sw-thumb":"cs-b-sw-thumb ph",ref:t,children:n?.thumb?a("img",{alt:"",className:"cs-b-sw-thumb",draggable:!1,
src:n.thumb}):a(F,{name:e?"game":"sparkle",size:12})})}o(Qh,"SwitcherThumb");function Vh(e,t,n,r){let s=o((i,l)=>i?.waiting?"Needs your answer":i?.busy?`${we} is working…`:i?.unread?"New reply":l,"s\
ub");return[...t.map(i=>{let l=n[i.storedId]??null;return{key:`pending:${i.storedId}`,title:i.name||"New game",sub:s(l,"Setting up…"),state:l,game:null,pending:i,stored:i.storedId}}),...e.filter(i=>i.
buildSession||i.id===r).map(i=>{let l=i.buildSession?n[i.buildSession]??null:null,c=!!i.buildSession&&i.session?.thisProfile!==!1;return{key:i.id,title:i.title,sub:i.buildSession?s(l,(yi[i.state]??yi.
unbuilt)[1]):"New editing chat",state:l,game:i,stored:c?i.buildSession:null}})]}o(Vh,"switcherEntries");var dp=o(e=>e?.waiting?a("i",{"aria-label":"Needs your answer",className:"dot wait"}):e?.busy?a(
"i",{"aria-label":`${we} is working`,className:"cs-b-spin"}):e?.unread?a("i",{"aria-label":"New reply",className:"dot new"}):null,"statusMark"),vA=o(e=>(yi[e.state]??yi.unbuilt)[1],"libraryWhen");function Jh({
entries:e,library:t,selected:n,title:r,onSelect:s,onOpenChat:i,onStop:l,onDiscard:c,request:d=null,onRequestSeen:p=o(()=>{},"onRequestSeen")}){let[u,h]=N(!1),[f,b]=N("menu");I(()=>{d&&(b(d.view==="lib\
rary"&&t.length?"library":"menu"),h(!0),p())},[d?.seq]);let[g,x]=N(""),[y,S]=N(null),w=G(null),E=G(null),k=e.filter(V=>V.key!==n),v=k.filter(V=>V.state?.waiting).length,C=k.filter(V=>V.state?.busy&&!V.
state?.waiting).length,M=k.some(V=>V.state?.unread),P=g.trim().toLowerCase(),K=P?t.filter(V=>V.title.toLowerCase().includes(P)):t,A=o(()=>{h(!1),b("menu"),x(""),S(null)},"close");I(()=>{if(!u)return;let V=o(
()=>[...w.current?.querySelectorAll?.(y?".cs-b-ctx button:not(:disabled)":".cs-b-sw-pop button")??[]],"items"),Q=o(q=>{w.current&&!w.current.contains(q.target)?A():y&&!q.target.closest?.(".cs-b-ctx")&&
S(null)},"away"),$=o(q=>{if(q.key==="Escape")q.preventDefault(),y?S(null):f==="library"?(b("menu"),x("")):(A(),w.current?.querySelector?.(".cs-b-sw")?.focus?.());else if(q.key==="ArrowDown"||q.key==="\
ArrowUp"){let le=V(),ce=le.indexOf(document.activeElement);q.preventDefault(),le[(ce+(q.key==="ArrowDown"?1:-1)+le.length)%le.length]?.focus?.()}},"key");return document.addEventListener("mousedown",Q),
window.addEventListener("keydown",$),()=>{document.removeEventListener("mousedown",Q),window.removeEventListener("keydown",$)}},[u,f,!!y]),I(()=>{if(u)if(y)w.current?.querySelector?.(".cs-b-ctx button\
:not(:disabled)")?.focus?.();else if(f==="library")w.current?.querySelector?.(".cs-b-sw-search input")?.focus?.();else{let V=[...w.current?.querySelectorAll?.(".cs-b-sw-pop button")??[]];(V.find(Q=>Q.
getAttribute("aria-current")==="true")??V[0])?.focus?.()}},[u,f,y?.key]);let _=o(V=>{A(),s(V)},"pick"),R=o((V,Q,$)=>{if(!V.stored)return;let q=E.current?.getBoundingClientRect?.();S({key:V.key,x:q?Q-q.
left:16,y:q?$-q.top:16})},"openMenuAt"),T=y?e.find(V=>V.key===y.key):null,B=T?m("div",{"aria-label":`${T.title} options`,className:"cs-b-ctx",role:"menu",style:{left:Math.min(y.x,200),top:y.y},children:[
m("button",{onClick:o(()=>{A(),i(T.stored)},"onClick"),role:"menuitem",type:"button",children:[a(F,{name:"link-external",size:12}),"Open in full chat"]}),a("hr",{}),m("button",{className:"danger",disabled:!!T.
state?.busy,onClick:o(()=>{A(),T.pending?c(T.pending):l(T.game)},"onClick"),role:"menuitem",title:T.state?.busy?`Wait for ${we} to finish first`:void 0,type:"button",children:[a(F,{name:"close",size:12}),
T.pending?"Discard":"Stop editing"]})]}):null,L=e.filter(V=>V.game).map(V=>V.title),z=L.length?L.length===1?`${L[0]} is already open above.`:L.length===2?`${L[0]} and ${L[1]} are already open above.`:
`${L.length} games you’re editing are already open above.`:null,H=[m("button",{"aria-current":n==="new"?"true":void 0,className:"cs-b-game cs-b-sw-new",onClick:o(()=>_("new"),"onClick"),role:"menuit\
em",type:"button",children:[a("span",{className:"cs-b-sw-thumb add",children:a(F,{name:"add",size:14})}),a("b",{children:"New game"})]},"new"),t.length?m("button",{"aria-haspopup":"menu",className:"cs\
-b-game cs-b-sw-new",onClick:o(()=>b("library"),"onClick"),role:"menuitem",type:"button",children:[a("span",{className:"cs-b-sw-thumb edit",children:a(F,{name:"edit",size:12})}),m("span",{className:"n\
m",children:[a("b",{children:"Edit a game"}),a("small",{children:"Open one from your library"})]}),a("span",{className:"cs-b-sw-go",children:a(F,{name:"chevron-right",size:13})})]},"edit"):null,e.length?
a("p",{className:"cs-eyebrow",children:"Editing now"},"eyebrow"):null,a("div",{className:"cs-b-sw-list",children:e.map((V,Q)=>m("button",{"aria-current":n===V.key?"true":void 0,className:`cs-b-game${V.
state?.waiting?" wait":""}`,onClick:o(()=>_(V.key),"onClick"),onContextMenu:o($=>{V.stored&&($.preventDefault(),R(V,$.clientX,$.clientY))},"onContextMenu"),onKeyDown:o($=>{if(V.stored&&($.key==="Conte\
xtMenu"||$.shiftKey&&$.key==="F10")){$.preventDefault();let q=$.currentTarget.getBoundingClientRect();R(V,q.left+40,q.bottom-4)}},"onKeyDown"),role:"menuitem",type:"button",children:[a(Qh,{game:V.game}),
m("span",{className:"nm",children:[a("b",{children:V.title}),a("small",{children:V.sub})]}),dp(V.state),Q<9?m("span",{className:"cs-b-sw-key",children:["Ctrl ",Q+1]}):null]},V.key))},"list"),e.length||
t.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:"Games you make here show up in this list."},"empty")],X=[m("button",{className:"cs-b-sw-back",onClick:o(()=>{b("menu"),x("")},"onClick"),
type:"button",children:[a(F,{name:"chevron-left",size:13}),"Edit a game"]},"back"),m("label",{className:"cs-b-sw-search",children:[a(F,{name:"search",size:12}),a("input",{"aria-label":"Search your gam\
es",onChange:o(V=>x(V.target.value),"onChange"),onKeyDown:o(V=>{V.key==="Enter"&&K[0]&&(V.preventDefault(),_(K[0].id))},"onKeyDown"),placeholder:"Search your games",value:g})]},"search"),a("div",{className:"\
cs-b-sw-list",children:K.map(V=>m("button",{className:"cs-b-game",onClick:o(()=>_(V.id),"onClick"),role:"menuitem",type:"button",children:[a(Qh,{game:V}),m("span",{className:"nm",children:[a("b",{children:V.
title}),a("small",{children:vA(V)})]}),a("span",{className:"go",children:"Start editing"})]},V.id))},"shelf"),K.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:P?"No game by that name.":
"Every game is already open above."},"none"),z?a("p",{className:"cs-b-sw-foot",children:z},"foot"):null];return m("div",{className:"cs-b-swwrap",ref:w,children:[m("button",{"aria-expanded":u,"aria-has\
popup":"menu","aria-label":`${r}: switch game`,className:`cs-b-sw${u?" open":""}`,onClick:o(()=>u?A():h(!0),"onClick"),type:"button",children:[a("h2",{className:"cs-word",children:r}),a(F,{name:"chevr\
on-down",size:14})]}),v?a("button",{className:"cs-b-needs",onClick:o(()=>h(!0),"onClick"),title:k.filter(V=>V.state?.waiting).map(V=>V.title).join(", "),type:"button",children:`${v} needs you`}):C?m("\
span",{className:"cs-b-others",children:[a("i",{className:"cs-b-spin"}),`${C} working`]}):M?a("i",{"aria-label":"Another game has a new reply",className:"cs-b-otherdot"}):null,u?m("div",{"aria-label":f===
"library"?"Edit a game":"Your games",className:`cs-b-sw-pop${f==="library"?" lib":""}`,ref:E,role:"menu",children:[...f==="library"?X:H,B]}):null]})}o(Jh,"BuildSwitcher");var pp=126,Xh=560;function kA(e){let t=o(r=>r.state?.waiting?0:r.pending?1:2,"rank"),n=o(r=>r.pending?r.pending.createdAt??1/0:0,"started");return e.map((r,s)=>({entry:r,index:s})).sort((r,s)=>t(r.entry)-
t(s.entry)||n(s.entry)-n(r.entry)||r.index-s.index).map(r=>r.entry)}o(kA,"shelfOrder");function AA(e){return e?e.state==="unbuilt"||e.state==="failed"?"No build yet":"Title screen after first play":"B\
eing set up"}o(AA,"labelNote");function SA(e,t,n){let r=Math.max(1,Math.floor((e+26)/pp));return t+(n?1:0)<=r?t:Math.max(0,r-1)}o(SA,"shelfFit");function Zh({entries:e,others:t,onSelect:n,onAll:r}){let s=G(
null),[i,l]=N({width:5*pp,height:Xh});I(()=>{let u=s.current?.parentElement;if(!u||typeof ResizeObserver!="function")return;let h=o(()=>l({width:Math.min(u.clientWidth-48,8*pp),height:u.clientHeight}),
"measure");return h(),kt(h,u)},[]);let c=kA(e);if(!c.length||i.height<Xh)return a("div",{"aria-hidden":!0,className:"cs-b-shelf-probe",ref:s});let d=c.slice(0,SA(i.width,c.length,t.length>0)),p=c.length-
d.length+t.length;return m("nav",{"aria-label":"Your games",className:"cs-b-shelf","data-at-flat":"",ref:s,children:[...d.map(u=>m("div",{className:`cs-b-shelf-cart${u.state?.waiting?" wait":""}`,children:[
a(ls,{game:u.game,label:`${u.title}, ${u.sub}`,note:AA(u.game),onClick:o(()=>n(u.key),"onClick"),title:u.title}),m("span",{className:"cap",children:[a("b",{title:u.title,children:u.title}),m("small",{
children:[dp(u.state),u.sub]})]})]},u.key)),p?m("div",{className:"cs-b-shelf-cart all",children:[a("button",{"aria-label":`All games: ${p} more`,className:"cs-b-shelf-more",onClick:o(()=>r(c.length>d.
length?"menu":"library"),"onClick"),type:"button",children:`+${p}`}),m("span",{className:"cap",children:[a("b",{children:"All games"}),a("small",{children:t.length?"With your library":"Being worked on"})]})]},
"all"):null]})}o(Zh,"CartShelf");var mo=new Map;function up(e,t){e===t||!mo.has(e)||(mo.set(t,mo.get(e)),mo.delete(e))}o(up,"moveKeptState");function wi(e,t){let[n,r]=N(()=>e!=null&&mo.has(e)?mo.get(e):t);return[n,o(i=>r(l=>{let c=typeof i==
"function"?i(l):i;return e!=null&&mo.set(e,c),c}),"set")]}o(wi,"useKeptState");var ht=o(e=>String(e??"").split(/[\\/]/).filter(Boolean).pop()??"","baseName"),cs=o(e=>typeof e=="string"&&(e.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith("file://")),"isAbsolute"),ds=o((e,t)=>e?
`${e.replace(/[\\/]+$/,"")}/${t.replace(/^\.?[\\/]+/,"")}`:null,"joinPath");function il({item:e,onRemove:t=null,disabled:n=!1}){let r=e.name||ht(e.path);return m("span",{className:e.image?"cs-b-chip mention pic":"cs-b-chip mention",title:e.path,children:[e.image?a("img",{alt:"",
src:e.image}):"@",r,t?a("button",{"aria-label":`Remove ${r}`,className:"cs-b-x",disabled:n,onClick:o(()=>t(e),"onClick"),type:"button",children:a(F,{name:"close",size:10})}):null]})}o(il,"AttachmentCh\
ip");var ps=o(e=>typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e(),"later");var eg=new Map([[14743759,0],[8831084,1],[3172432,2],[464929,3]]),tg=new WeakMap;function Kr(e,t){let n=t?t.join(","):"plain",r=tg.get(e);if(r||(r=new Map,tg.set(e,r)),r.has(n))return r.get(n);let s=document.
createElement("canvas");s.width=e.naturalWidth,s.height=e.naturalHeight;let i=s.getContext("2d");if(!i)return e;i.drawImage(e,0,0);try{let l=i.getImageData(0,0,s.width,s.height),c=l.data,d=t?.map(p=>parseInt(
String(p).replace("#",""),16));for(let p=0;p<c.length;p+=4){let u=c[p]<<16|c[p+1]<<8|c[p+2];if(u===6684416||c[p]<130&&c[p+1]>215&&c[p+2]<80)c[p+3]=0;else if(d&&eg.has(u)){let h=d[eg.get(u)];c[p]=h>>16&
255,c[p+1]=h>>8&255,c[p+2]=h&255}}i.putImageData(l,0,0)}catch{}return r.set(n,s),s}o(Kr,"paintSheet");function mp(e){return e<16?0:e/2-8}o(mp,"spriteOriginX");function Yn(e,t,n,{width:r,height:s,left:i,
top:l,scale:c,flip:d=!1}){let p=mp(r);for(let u of n??[]){let h=p+(Number(u.x)||0),f=Number(u.y)||0,b=!!u.flipX!==d,g=d?r-h-8:h,x=s-16-f;e.save(),e.translate(i+(g+(b?8:0))*c,l+(x+(u.flipY?16:0))*c),e.
scale(b?-1:1,u.flipY?-1:1),e.drawImage(t,Number(u.sliceX)||0,Number(u.sliceY)||0,8,16,0,0,8*c,16*c),e.restore()}}o(Yn,"drawSpriteFrame");function al(e){let t=e?.animations??[],n=o(r=>r.some(s=>s.length),
"filled");return t.map(r=>{if(n(r.frames))return{...r,flip:!1};if(e.flipLeft&&/left/i.test(r.name)){let s=t.find(i=>i.name===r.name.replace(/left/i,l=>l==="Left"?"Right":"right"));if(s&&n(s.frames))return{
...r,frames:s.frames,flip:!0}}return null}).filter(Boolean)}o(al,"spriteAnimations");function us(e){let t=Number(e);return Number.isFinite(t)&&t>=0&&t<255?(t+1)*1e3/60:250}o(us,"spriteFrameMs");function vi({asset:e,onOpen:t,size:n="sm",fresh:r=!1}){let{state:s,asset:i}=wr(e.path,e.version);return s==="none"?null:s==="loading"?a("span",{"aria-hidden":!0,className:`cs-b-th ${n} loading`}):a("b\
utton",{"aria-label":`Look closer at ${i.name}`,className:`cs-b-th ${n}${r?" fresh":""}`,onClick:o(l=>{l.stopPropagation(),t?.(e,l.currentTarget)},"onClick"),title:`${i.name} · ${i.width}×${i.height}`,
type:"button",children:a(Cr,{animate:n==="lg",loaded:i})})}o(vi,"AssetThumb");function EA({loaded:e,animate:t=!1}){let n=G(null),r=fo(e.dataUrl,e),s=e.sprite,i=s.moving?.frames?.length>1?s.moving:null,
l=t&&i?i.frames:null,[c,d]=N(0),p=us(s.animSpeed);I(()=>{if(!l)return;let g=setInterval(()=>d(x=>(x+1)%l.length),p);return()=>clearInterval(g)},[l?.length,p]);let u=l?l[c%l.length]:s.standing?.tiles,h=l?
!!i.flip:!!s.standing?.flip,f=s.canvasWidth??s.frameWidth??16,b=s.canvasHeight??s.frameHeight??16;return fe(()=>{let g=n.current,x=g?.getContext?.("2d");if(!x||!r)return;let y=4;g.width=f*y,g.height=b*
y,x.imageSmoothingEnabled=!1,x.clearRect(0,0,g.width,g.height);let S=Kr(r,s.palette??null);u?.length?Yn(x,S,u,{flip:h,height:b,left:0,scale:y,top:0,width:f}):x.drawImage(S,0,0,s.frameWidth??f,s.frameHeight??
b,0,0,f*y,b*y)},[r,u,h,f,b,s.palette?.join(",")]),a("canvas",{"aria-hidden":!0,className:"cs-b-spr",ref:n,style:{aspectRatio:`${f} / ${b}`}})}o(EA,"SpriteImage");function Cr({loaded:e,animate:t=!1}){return e.
sprite?a(EA,{animate:t,loaded:e}):a("img",{alt:"",draggable:!1,src:e.dataUrl})}o(Cr,"SheetFrame");function ms({asset:e}){let{state:t,asset:n}=Ct(e.path,e.version);return t==="ok"?a(Cr,{loaded:n}):null}
o(ms,"AssetImage");function ng({assets:e,onOpen:t,size:n="sm",freshFrom:r=null}){if(!e.length)return null;let s=e.slice(-6);return m("span",{className:"cs-b-strip",children:[...s.map(i=>a(vi,{asset:i,
fresh:r!=null&&i.at!=null&&i.at>=r,onOpen:t,size:n},`${i.path}#${i.version}`)),e.length>s.length?a("span",{className:"cs-b-more",children:`+${e.length-s.length}`}):null]})}o(ng,"AssetStrip");var fp=new WeakMap;
function fo(e,t=null){let[n,r]=N(()=>(t&&fp.get(t))??null);return I(()=>{let s=(t&&fp.get(t))??null;if(r(s),!e||s)return;let i=!0,l=document.createElement("img");return l.onload=()=>{i&&(t&&fp.set(t,l),
r(l))},l.src=e,()=>{i=!1}},[e]),n}o(fo,"useImage");function rg({image:e,frame:t,scale:n}){let r=G(null);return fe(()=>{let s=r.current;if(!s||!e||!t?.w||!t?.h)return;let i=s.getContext?.("2d");i&&(s.width=
t.w*n,s.height=t.h*n,i.imageSmoothingEnabled=!1,i.clearRect(0,0,s.width,s.height),i.drawImage(e,t.x,t.y,t.w,t.h,0,0,t.w*n,t.h*n))},[e,t?.x,t?.y,t?.w,t?.h,n]),a("canvas",{ref:r})}o(rg,"FrameCanvas");var ll={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",frame:"Playtest frame",capture:"Capture",image:"Image"};var og=/(^|\s)@([^\s@]{0,40})$/;function sg({items:e,query:t,index:n,onPick:r,onHover:s}){return m("div",{className:"cs-b-mention",role:"listbox",children:[m("div",{className:"cs-b-mention-head",children:[
a("span",{className:"cs-eyebrow",children:"Assets"}),a("span",{className:"cs-faint",children:e===null?"Loading…":t?`matching “${t}”`:`${e.length} in this game`})]}),e&&e.length?e.map((i,l)=>m("b\
utton",{"aria-selected":l===n,className:"cs-b-mention-row",onClick:o(()=>r(i),"onClick"),onMouseDown:o(c=>c.preventDefault(),"onMouseDown"),onMouseEnter:o(()=>s(l),"onMouseEnter"),role:"option",type:"\
button",children:[a(KA,{asset:{path:i.path,version:`list:${i.modifiedAt}`}}),a("b",{children:i.name}),a("span",{className:"cs-faint",children:ll[i.kind]??"Image"})]},i.path)):e?a("p",{className:"cs-sm\
all cs-faint",children:t?"No asset matches that.":`No pictures yet. They show up here as ${we} draws them.`}):null]})}o(sg,"MentionPicker");function fs(e,t){let[n,r]=N(null);return I(()=>{if(!e){r(!1);
return}let s=!0;return Oe(Am,{game:e},2e4).then(i=>s&&r(i?.ok&&Array.isArray(i.assets)?i.assets:!1)).catch(()=>s&&r(!1)),()=>{s=!1}},[e,t]),n}o(fs,"useProjectAssets");function KA({asset:e}){let{state:t,
asset:n}=Ct(e.path,e.version);return a("span",{"aria-hidden":!0,className:`cs-b-th sm${t==="loading"?" loading":""}`,children:t==="ok"?a(Cr,{loaded:n}):null})}o(KA,"AssetTile");function ig(e,t){up(`draft:${e}`,`draft:${t}`),up(`attached:${e}`,`attached:${t}`)}o(ig,"moveBuildDraft");function cl(e,t,n=""){let r=Ar.get(),s=r[e];Ar.set({...r,[e]:{seq:(s?.seq??0)+1,text:n,attach:t}})}
o(cl,"attachToBuild");function ag({busy:e,disabled:t,placeholder:n,onSend:r,onStop:s,stored:i=null,status:l=null,picker:c=null,game:d=null,fresh:p=!1,ask:u=null,review:h=null,draftKey:f=null}){let[b,g]=wi(
f&&`draft:${f}`,""),[x,y]=wi(f&&`attached:${f}`,[]),[S,w]=N(null),[E,k]=N(0),v=se(Ar)[i??""]??null,C=G(null),M=fs(S&&d?d.id:null,S?"open":"closed"),P=(S?.query??"").toLowerCase(),K=Array.isArray(M)?M.
filter(B=>!P||String(B.name).toLowerCase().includes(P)||String(B.file??"").toLowerCase().includes(P)).slice(0,8):M===!1?[]:null;I(()=>{v&&!v.used&&(Ar.set({...Ar.get(),[i??""]:{...v,used:!0}}),v.attach?.
length&&y(B=>Wd(B,v.attach)),v.text&&g(B=>B.trim()?`${B.trimEnd()}
${v.text}`:v.text),ps(()=>C.current?.focus?.()))},[v?.seq,i]),fe(()=>{let B=C.current;B&&(B.style.height="auto",B.style.height=`${Math.min(B.scrollHeight,200)}px`)},[b]);let A=o((B,O)=>{let L=d?og.exec(
B.slice(0,O??B.length)):null;L?(w({start:(O??B.length)-L[2].length-1,query:L[2]}),k(0)):w(null)},"track"),_=o(B=>{if(!B||!S||t)return;let O=C.current,L=O?.selectionStart??b.length,z=`${b.slice(0,S.start)}${b.
slice(L)}`.replace(/^\s+$/,"");g(z),y(H=>Wd(H,[{path:B.path,name:B.name}])),w(null),ps(()=>{O?.focus?.(),O?.setSelectionRange?.(S.start,S.start)})},"choose"),R=o(()=>{let B=C.current,O=B?.selectionStart??
b.length,L=b.slice(0,O),z=L&&!/\s$/.test(L)?" @":"@",H=`${L}${z}${b.slice(O)}`;g(H),w({start:O+z.length-1,query:""}),k(0),ps(()=>{B?.focus?.(),B?.setSelectionRange?.(O+z.length,O+z.length)})},"openPic\
ker"),T=o(async()=>{let B=b.trim();!B&&!x.length||t||p&&!await r(B,x)||(g(""),y([]),w(null),p||r(B,x))},"send");return u?m("div",{className:"cs-b-comp asking",children:[l,u,e?a("div",{className:"cs-b-\
comp-row",children:[a("span",{className:"cs-grow"},"grow"),a(vt,{label:`Stop ${we}`,children:m("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:s,type:"button",children:[a("i",{}),a("span",
{className:"cs-sr",children:"Stop"})]})},"stop")]}):null]}):m("div",{className:"cs-b-comp",children:[l,h,S&&d&&!t?a(sg,{index:E,items:K,onHover:k,onPick:_,query:S.query}):null,x.length?a("div",{className:"\
cs-b-chips",children:x.map(B=>a(il,{item:B,disabled:t,onRemove:o(O=>y(L=>L.filter(z=>vr(z)!==vr(O))),"onRemove")},vr(B)))}):null,a("textarea",{"aria-label":"Message Hermes",disabled:t,onBlur:o(()=>w(null),
"onBlur"),onChange:o(B=>{g(B.target.value),A(B.target.value,B.target.selectionStart)},"onChange"),onKeyDown:o(B=>{if(S&&d){let O=K?.length??0;if(B.key==="Escape"){B.preventDefault(),w(null);return}if(O&&
(B.key==="ArrowDown"||B.key==="ArrowUp")){B.preventDefault(),k(L=>(L+(B.key==="ArrowDown"?1:O-1))%O);return}if(O&&(B.key==="Enter"||B.key==="Tab")&&!B.shiftKey){B.preventDefault(),_(K[Math.min(E,O-1)]);
return}}B.key==="Enter"&&!B.shiftKey&&!B.nativeEvent?.isComposing&&(B.preventDefault(),T())},"onKeyDown"),placeholder:n,ref:C,rows:1,value:b}),m("div",{className:"cs-b-comp-row",children:[d?a(vt,{label:"\
Point at a sprite, background or cover",children:a("span",{style:{display:"inline-flex"},children:m(U,{"aria-label":"Mention an asset",disabled:t,onClick:R,size:"sm",variant:"ghost",children:["@",a("s\
pan",{className:"cs-lbl",children:"Asset"})]})})}):null,c,a("span",{className:"cs-grow"}),e?a(vt,{label:`Stop ${we}`,children:m("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:s,type:"butt\
on",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})}):null,a("button",{"aria-label":"Send",className:"cs-b-send",disabled:t||!b.trim()&&!x.length,onClick:T,type:"button",children:[
a(F,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:"Send"},"label")]})]})]})}o(ag,"BuildComposer");var Nr=[["none","Off","No extra thinking"],["minimal","Minimal","Fastest. Fine for small tweaks"],["low","Low","Quick edits: text, colours, timing"],["medium","Medium","Most changes"],["high","High","\
New mechanics, tricky bugs"],["xhigh","X-high","Big features, whole levels"],["max","Max","Slowest, uses the most of your plan"]],Br=o(e=>e?e.reasoning===!1:!1,"fixedEffort");function Rr(e){let t=e?.reasoning_efforts??
e?.supported_efforts;return(t?.includes("ultra")?[...Nr,["ultra","Ultra","Maximum reasoning"]]:Nr).filter(([r])=>r==="none"?e?.can_disable_reasoning!==!1:!Array.isArray(t)||t.includes(r))}o(Rr,"effort\
Levels");var hs=o(e=>Nr.find(([t])=>t===e)?.[1]??(e==="ultra"?"Ultra":e||"Default"),"effortLabel");function it(e){let t=String(e??"").split("/").pop(),n=[];t=t.replace(/\[(\d+)m\]$/i,(i,l)=>(n.push(`${l}\
M`),"")),t=t.replace(/-(\d+)k$/i,(i,l)=>(n.push(`${l}K`),"")),t=t.replace(/-\d{8}$/,"");let r=[];for(let i of t.split("-").filter(Boolean)){let l=r[r.length-1];/^\d+$/.test(i)&&l&&/\d$/.test(l)?r[r.length-
1]=`${l}.${i}`:r.push(i)}return{name:r.map(i=>/^gpt$/i.test(i)?"GPT":/^[a-z]/.test(i)?i[0].toUpperCase()+i.slice(1):i).join(" ").replace(/^GPT (\d)/,"GPT-$1")||String(e??""),tags:n}}o(it,"modelName");
var gs=o(e=>{let{name:t,tags:n}=it(e);return[t,...n].join(" ")},"modelTitle"),lg=o(e=>(String(e??"?").replace(/[^A-Za-z0-9]/g,"")[0]??"?").toUpperCase(),"providerMark");function Mr(e){let t=e.map(r=>String(
r.name??r.slug??"?").replace(/[^A-Za-z0-9]/g,"")),n=t.map(r=>(r[0]??"?").toUpperCase());return new Map(e.map((r,s)=>[r.slug,n.filter(i=>i===n[s]).length>1?n[s]+(t[s][1]??"").toLowerCase():n[s]]))}o(Mr,
"providerMarks");var CA={nous:{name:"Nous Research",light:"nous.png",dark:"nous-dark.png",source:"https://nousresearch.com/ (its header badge, the girl’s head only, as the owner asked: black, white on dark)"},fireworks:{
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
lar","upstage"]},BA=new Map(Object.entries(NA).flatMap(([e,t])=>t.map(n=>[n,e]))),cg=o(e=>CA[BA.get(String(e??"").toLowerCase())]??null,"providerBrand");var RA=[`${W}-session`,"page-art"];function Qn(e=null){let{data:t}=Ke({queryKey:RA,queryFn:o(()=>e(nf,{},3e4).catch(()=>null),"queryFn"),enabled:!!e,staleTime:1/0,gcTime:1/0,refetchOnMount:!1,refetchOnWindowFocus:!1,
refetchOnReconnect:!1,retry:!1});return t?.ok?t:null}o(Qn,"usePageArt");function dl(e){let t=Qn()?.logos,n=cg(e),r=t?.[n?.light],s=t?.[n?.dark];return r&&s?{...n,light:r,dark:s}:null}o(dl,"useProvider\
Logo");function Ht({slug:e,letters:t,className:n,fallback:r}){let s=dl(e),i=bm().renderedMode==="dark";return s?a("span",{"aria-hidden":!0,className:`${n} cs-b-logo${s.plate===(i?"dark":"light")?" plate":""}`,
"data-brand":s.name,children:a("img",{alt:"",draggable:!1,src:i?s.dark:s.light})}):r??a("span",{"aria-hidden":!0,className:n,children:t})}o(Ht,"ProviderMark");var dg=o(()=>mt()?.route?.connectionId??$t(),"answering");function Pr(e,t=!0,n={}){let r=se(Ho),s=se(D.state.gateway);se(Dt),se(va);let i=mt(),l=dg(),c=Ma(Le(),[W,"models",l,e??"profile"],()=>l,()=>Oe(
"model.options",e?{session_id:e}:{},3e4,{spawnPriority:"foreground"})),d=Ke({...c,queryFn:o(u=>ti(u,()=>dg()===l,c.queryFn),"queryFn"),enabled:t&&s==="open"&&!!i,staleTime:5*6e4,refetchOnWindowFocus:!1,
retry:1,...n}),p=ue(()=>e?d.data:sh(d.isError||d.isPending?null:d.data,r),[e,d.data,d.isError,d.isPending,r]);return!e&&r?.owner===Me()?{...d,data:p}:d}o(Pr,"useModelOptions");var ug="buildModel",hp=he({saves:0,unsaved:null});function MA(e){let t=Ue(e,ug);return t&&typeof t=="object"?t:{}}o(MA,"saved");function bp(e,t){hp.set({saves:hp.get().saves+1,unsaved:ve(e,ug,t)?null:
t})}o(bp,"saveDraftModel");var PA=o((e,t)=>!e||!Br(e)&&Rr(e).some(([n])=>n===t),"effortAllowed");function pg({effort:e,...t},n){return e&&PA(n,e)?{...t,effort:e}:t}o(pg,"withEffort");var pl=o(e=>Array.
isArray(e?.providers)?e.providers.filter(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length):[],"signedInProviders"),ul=o((e,t)=>e.find(n=>n.slug===t)??(t?.startsWith("custom:")?e.find(n=>n.
is_user_defined&&`custom:${n.slug}`===t)??e.find(n=>n.aliases?.includes(t)):null)??null,"sessionProvider"),gp=o((e,t,n)=>ul(e,t)?.capabilities?.[n]??null,"modelCaps"),ml=o((e,t)=>!!(e.model&&e.provider)&&
!t.isPending,"effortReady");function xp(e,t){let{unsaved:n}=se(hp),r=Pr(null,t),s=n??MA(e),i=[s,r.data].find(u=>$d(r.data,u)),l=pl(r.data),c=gp(l,i?.provider,i?.model),d=pg({...r.data?.resolved&&i!==s?
{}:s,model:i?.model,provider:i?.provider},c);return[d,o(u=>{(u.effort??"")!==(d.effort??"")&&!ml(u,r)||bp(e,pg(u,gp(l,u.provider,u.model)))},"update"),r]}o(xp,"useDraftPick");function fl(e){let[t,n,r]=xp(
e,!0),s=ue(()=>pl(r.data),[r.data]),i=ul(s,t.provider)?.slug??t.provider,l=gp(s,t.provider,t.model);return{pick:t,providers:s,slug:i,caps:l,fastOffered:ao(i,l),effortOpen:ml(t,r),change:o(c=>n({...t,...c}),
"change"),chooseModel:o((c,d)=>n({...t,...li(t.fast,{model:d,provider:c.slug,caps:c.capabilities?.[d]??null})}),"chooseModel")}}o(fl,"useNewChatModel");var ho="*starred",Tr=o((e,t)=>`${e}:${t}`,"starKey");function mg(e,t,n,r){return ue(()=>{let s=o((l,c)=>({model:c,provider:l.slug,providerName:l.name,caps:l.capabilities?.[c]??null}),"row");if(n)return e.
map(l=>({name:l.name,rows:l.models.filter(c=>c.toLowerCase().includes(n)||it(c).name.toLowerCase().includes(n)).map(c=>s(l,c))})).filter(l=>l.rows.length);if(t===ho)return[{name:null,rows:e.flatMap(l=>l.
models.filter(c=>r.has(Tr(l.slug,c))).map(c=>s(l,c)))}];let i=e.find(l=>l.slug===t);return i?[{name:null,rows:i.models.map(l=>s(i,l))}]:[]},[e,t,n,r])}o(mg,"useModelRows");function fg({providers:e,marks:t,
tab:n,onTab:r,onConnect:s}){let i=o((l,c,d,p={})=>m("button",{"aria-label":c,"aria-pressed":n===l,className:`cs-b-mp-tile${p.className?` ${p.className}`:""}`,onClick:o(()=>r(l),"onClick"),title:c,type:"\
button",children:[d,a("span",{className:"cs-sr cs-b-mp-pname",children:c})]},l),"tile");return m("div",{"aria-label":"Providers",className:"cs-b-mp-rail",role:"group",children:[i(ho,"Starred",a(F,{name:"\
star-full",size:14}),{className:"cs-b-mp-starred"}),a("span",{"aria-hidden":!0,className:"cs-b-mp-sep"}),...e.map(l=>i(l.slug,l.name,a(Ht,{className:"cs-b-mp-pmark",letters:t.get(l.slug),slug:l.slug}),
{className:"cs-b-mp-prov"})),a("span",{className:"cs-grow"}),s?a("button",{"aria-label":"Connect another provider",className:"cs-b-mp-tile",onClick:s,title:"Connect another provider",type:"button",children:a(
F,{name:"add",size:14})}):null]})}o(fg,"ProviderRail");function TA({row:e,mark:t,on:n,many:r,closed:s,starred:i,withProvider:l,onChoose:c,onStar:d}){let p=it(e.model);return m("div",{className:`cs-b-m\
p-item${n?" on":""}${i?" starred":""}`,children:[m("button",{"aria-selected":n,className:"cs-b-mp-row",disabled:s,onClick:o(()=>c(e),"onClick"),role:"option",title:`${e.model} · ${e.providerName}`,type:"\
button",children:[r?a("span",{"aria-hidden":!0,className:"cs-b-mp-tick",children:n?a(F,{name:"check",size:11}):null}):null,a(Ht,{className:"cs-b-mp-glyph",letters:t,slug:e.provider}),l?m("span",{className:"\
cs-b-mp-label two",children:[a("span",{children:p.name}),a("small",{className:"cs-b-mp-from",children:e.providerName})]}):a("span",{className:"cs-b-mp-label",children:p.name}),...p.tags.map(u=>a("span",
{className:"cs-b-mp-tag",children:u},u)),n&&!r?a("span",{className:"cs-b-mp-check",children:a(F,{name:"check",size:12})}):null]}),a("button",{"aria-label":i?`Unstar ${p.name}`:`Star ${p.name}`,"aria-p\
ressed":i,className:"cs-b-mp-star",onClick:o(()=>d(e),"onClick"),title:i?"Unstar":"Star",type:"button",children:a(F,{name:i?"star-full":"star-empty",size:12})})]})}o(TA,"ModelRow");function hg({groups:e,
marks:t,head:n,search:r,query:s,setQuery:i,placeholder:l,picked:c,many:d=!1,full:p=!1,stars:u,onChoose:h,onStar:f,empty:b,withProvider:g}){let x=e[0]?.rows[0];return m("div",{className:"cs-b-mp-models",
children:[m("label",{className:"cs-b-mp-search",children:[a(F,{name:"search",size:12}),a("input",{"aria-label":"Search models",onChange:o(y=>i(y.target.value),"onChange"),onKeyDown:o(y=>{y.key==="Ente\
r"&&x&&!(p&&!c(x))&&(y.preventDefault(),h(x))},"onKeyDown"),placeholder:l,ref:r,value:s})]}),n?a("div",{className:"cs-b-mp-head",children:n}):null,a("div",{"aria-multiselectable":d||void 0,className:"\
cs-b-mp-list",role:"listbox",children:e.some(y=>y.rows.length)?e.flatMap(y=>[y.name?a("div",{className:"cs-b-mp-group",children:y.name},`g:${y.name}`):null,...y.rows.map(S=>a(TA,{closed:p&&!c(S),many:d,
mark:t.get(S.provider),on:c(S),onChoose:h,onStar:f,row:S,starred:u.has(Tr(S.provider,S.model)),withProvider:g},Tr(S.provider,S.model)))]):a("p",{className:"cs-faint",children:b})})]})}o(hg,"ModelList");
var ki=o(e=>()=>{e(),D.navigate?.("/settings?tab=providers")},"connectProvider");function hl(e){let[t,n]=N(()=>{let s=Ue(e,"buildModelStars",[]);return new Set(Array.isArray(s)?s:[])});return[t,o(s=>{let i=new Set(t);i.has(s)?i.delete(s):i.add(s),n(i),ve(e,"buildModelStars",[...i])},
"toggle")]}o(hl,"useModelStars");function gl(e,t,n=null){let[r,s]=N(null),[i,l]=N(""),c=r===ho||e.find(h=>h.slug===r)?r:n??e[0]?.slug??null,d=i.trim().toLowerCase(),p=mg(e,c,d,t);return{activeTab:c,groups:p,
needle:d,openTab:o(h=>{s(h),l("")},"openTab"),query:i,setQuery:l}}o(gl,"useModelBrowse");function _A({activeTab:e,needle:t},n,r,s){if(t)return null;if(e===ho)return[a("b",{children:"Starred"},"b"),r||
!s?null:a("span",{children:`· ${s}`},"n")];if(!n)return null;let i=n.total_models??n.models.length;return[a("b",{title:n.name,children:n.name},"b"),a("span",{children:r?`· ${i}`:`· ${i} ${i===1?"mo\
del":"models"}`},"n")]}o(_A,"listHead");function IA({activeTab:e,needle:t},n,r,s){return t?"No model matches.":e===ho?n:r?"Could not list the models.":s?"No provider is connected.":"Loading…"}o(IA,"\
listEmpty");function bl({browse:e,providers:t,marks:n,stars:r,onStar:s,search:i,picked:l,onChoose:c,onConnect:d,starredNote:p=null,starredEmpty:u,failed:h,known:f,narrow:b=!1,many:g=!1,full:x=!1}){let{
activeTab:y,groups:S,needle:w,openTab:E,query:k,setQuery:v}=e,C=t.find(M=>M.slug===y)??null;return[a(fg,{marks:n,onConnect:d,onTab:E,providers:t,tab:w?null:y},"rail"),a(hg,{empty:IA(e,u,h,f),full:x,groups:S,
head:_A(e,C,b,p),many:g,marks:n,onChoose:c,onStar:o(M=>s(Tr(M.provider,M.model)),"onStar"),picked:l,placeholder:"Search models",query:k,search:i,setQuery:v,stars:r,withProvider:!w&&y===ho},"list")]}o(
bl,"ModelBrowser");var yp={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};function xl(e,t,n){let r=[...t?.querySelectorAll(n)??[]].filter(l=>!l.disabled),s=r.indexOf(e.target),i=e.key==="Home"?r[0]:e.key==="End"?r.at(
-1):yp[e.key]&&r.length?r[(s+yp[e.key]+r.length)%r.length]:null;return i?(e.preventDefault(),i.focus(),i):null}o(xl,"moveFocus");function Ai(e,t,n,r,s){return{"data-key":e[n],tabIndex:(e.includes(t)?e[n]===
t:n===0)?0:-1,onKeyDown:o(i=>{let l=yp[i.key];if(!l||s)return;i.preventDefault();let c=e[(n+l+e.length)%e.length];r(c),i.currentTarget.parentElement?.querySelector(`[data-key="${c}"]`)?.focus?.()},"on\
KeyDown")}}o(Ai,"radioProps");var DA="Quicker replies. Uses more of your plan";function gg({caps:e,shown:t,disabled:n,narrow:r,onEffort:s}){let i=Br(e),l=Rr(e),c=l.find(([d])=>d===t.effort);return m("div",{className:"cs-b-mp-effor\
t",children:[m("div",{className:"cs-b-mp-ehead",children:[a("span",{children:"Effort"}),t.model?a("span",{className:"cs-b-mp-emodel",title:t.model,children:it(t.model).name}):null]}),a("div",{"aria-la\
bel":"Effort",className:"cs-b-mp-levels",role:"radiogroup",children:l.map(([d,p,u],h)=>m("button",{...Ai(l.map(([f])=>f),t.effort,h,f=>f!==t.effort&&s(f),n||i),"aria-checked":t.effort===d,disabled:n||
i,onClick:o(()=>d!==t.effort&&s(d),"onClick"),role:"radio",title:u,type:"button",children:[p,t.effort===d?a(F,{name:"check",size:12},"check"):null]},d))}),r?null:m("div",{className:"cs-b-mp-enote",children:i?
[a("b",{children:"Fixed"},"b"),"This model has a fixed effort"]:c?[a("b",{children:c[1]},"b"),c[2]]:[a("b",{children:"Default"},"b"),"The model’s own effort"]})]})}o(gg,"EffortColumn");function bg({
speed:e,fast:t,held:n,narrow:r,disabled:s,onFast:i,onManage:l}){return m("div",{className:"cs-b-mp-bar",children:[e?a("div",{"aria-label":"Speed",className:"cs-b-seg cs-b-mp-speed",role:"radiogroup",children:[
["normal",!1,"Standard","Standard speed"],["fast",!0,[a(F,{name:"zap",size:11},"zap"),"Fast"],DA]].map(([c,d,p,u],h)=>a("button",{...Ai(["normal","fast"],t?"fast":"normal",h,f=>f==="fast"!==t&&i(f==="\
fast"),s),"aria-checked":t===d,className:d?"cs-b-mp-fast":void 0,disabled:s,onClick:o(()=>d!==t&&i(d),"onClick"),role:"radio",title:u,type:"button",children:p},c))}):null,a("span",{className:"cs-grow"}),
n?a("span",{className:"cs-b-mp-held",children:r?"Switches after this turn":`Switches when ${we} finishes this turn`}):m("button",{className:"cs-b-mp-manage",onClick:l,type:"button",children:[r?"Provid\
ers":"Manage providers",a(F,{name:"chevron-right",size:11},"go")]})]})}o(bg,"SpeedBar");var OA=560,GA=500,LA=440;function FA(e){let t=0,n=window.innerWidth||1200,r=null;for(let s=e.parentElement;s&&s!==document.body;s=s.parentElement){let i=s.getBoundingClientRect();if(i.width>0&&getComputedStyle(
s).overflowX!=="visible"){t=Math.max(t,i.left),n=Math.min(n,i.right),r=s;break}}return{start:t,end:n,clip:r}}o(FA,"panelArea");function xg({ctx:e,value:t,pending:n=null,waiting:r=!1,confirm:s=null,options:i,
onPick:l,onEffort:c,onFast:d,onConfirm:p,onCancelConfirm:u,disabled:h=!1,effortLocked:f=!1,up:b=!0,draft:g=!1}){let[x,y]=N(!1),[S,w]=hl(e),E=G(null),k=G(null),v=i?.data,C=ue(()=>pl(v),[v]),M=g?null:v,
P={model:n?.model??t?.model??M?.model??null,provider:n?.provider??t?.provider??M?.provider??null,effort:n?.effort??t?.effort??"",fast:n?.fast??t?.fast??!1},K=ue(()=>Mr(C),[C]),A=ul(C,P.provider),_=A?.
slug??P.provider,R=!!(v&&P.provider&&!A&&Array.isArray(v.providers)),T=A?.capabilities?.[P.model]??null,B=gl(C,S,A?.slug),O=!B.needle&&B.activeTab===_&&ao(_,T),L=P.model?it(P.model).name:"Default mode\
l",[z,H]=N(null),X=!!(z&&z.width<GA),V=!!(z&&z.width<LA);fe(()=>{if(!x||!E.current?.getBoundingClientRect){H(null);return}let q=o(()=>{if(!E.current)return null;let ie=E.current.getBoundingClientRect().
left,{start:Ee,end:j,clip:te}=FA(E.current),ae=Math.min(OA,j-Ee-24),ke=Math.max(Ee+12-ie,Math.min(0,j-12-ie-ae));return H(ye=>ye&&ye.left===ke&&ye.width===ae?ye:{left:ke,width:ae}),te},"measure"),le=q(),
ce=typeof ResizeObserver=="function"&&le?new ResizeObserver(()=>q()):null;return ce?.observe(le),window.addEventListener("resize",q),()=>{ce?.disconnect(),window.removeEventListener("resize",q)}},[x]),
I(()=>{if(!x)return;B.openTab(null),ps(()=>k.current?.focus?.());let q=o(ce=>{E.current&&!E.current.contains(ce.target)&&y(!1)},"away"),le=o(ce=>{ce.key==="Escape"&&(ce.preventDefault(),y(!1))},"key");
return document.addEventListener("mousedown",q),window.addEventListener("keydown",le),()=>{document.removeEventListener("mousedown",q),window.removeEventListener("keydown",le)}},[x]),I(()=>{s&&y(!0)},
[s?.message]);let Q=o(q=>{y(!1),!h&&(g||q.model!==P.model||q.provider!==_)&&l(li(P.fast,q),q)},"choose"),$=o(()=>y(!1),"close");return m("div",{className:"cs-b-mp",ref:E,children:[m("button",{"aria-ex\
panded":x,"aria-haspopup":"dialog",className:`cs-b-mp-chip${x?" open":""}${R?" warn":""}`,disabled:h,onClick:o(()=>y(!x),"onClick"),title:P.model?`${P.model} · ${A?.name??P.provider??""}`:"Model and \
effort",type:"button",children:[R?a(F,{name:"warning",size:12}):a(Ht,{className:"cs-b-mp-mark",letters:K.get(A?.slug)??lg(_),slug:_}),a("span",{className:"cs-b-mp-name",children:R?`${P.provider} is si\
gned out`:L}),R?null:a("span",{className:"cs-b-mp-dot",children:"·"}),R?null:a("span",{className:"cs-b-mp-effortname",children:hs(P.effort)}),!R&&P.fast?a("span",{"aria-label":"Fast mode",className:"\
cs-b-mp-bolt",role:"img",title:"Fast mode",children:a(F,{name:"zap",size:11})}):null,r?a("span",{className:"cs-b-mp-next",title:`Switches when ${we} finishes this turn`,children:"next message"}):null,
a(F,{name:"chevron-down",size:11})]}),x?m("div",{"aria-label":"Model and effort",className:`cs-b-mp-pop${b?" up":""}${X?" narrow":""}${V?" tiny":""}`,role:"dialog",style:z?{left:z.left,width:z.width}:
void 0,children:[s?m("div",{className:"cs-b-mp-confirm",children:[a("span",{className:"cs-grow",children:s.message}),a(U,{onClick:p,size:"sm",children:"Use it"}),a(U,{onClick:u,size:"sm",variant:"ghos\
t",children:"Cancel"})]}):null,m("div",{className:"cs-b-mp-body",children:[a(bl,{browse:B,failed:i?.isError,known:!!v,marks:K,narrow:X,onChoose:Q,onConnect:ki($),onStar:w,picked:o(q=>q.model===P.model&&
q.provider===_,"picked"),providers:C,search:k,stars:S,starredEmpty:"Star a model with its ☆ to keep it here.",starredNote:"from every provider"}),a(gg,{caps:T,disabled:h||f,narrow:X,onEffort:c,shown:P})]}),
a(bg,{disabled:h||!!s,fast:P.fast,held:r,narrow:X,onFast:o(q=>d(q,{model:P.model,provider:P.provider}),"onFast"),onManage:ki($),speed:O})]}):null]})}o(xg,"ModelPicker");function yg({ctx:e,stored:t,chat:n,
disabled:r}){let s=Pr(n?.runtime??null);return a(xg,{ctx:e,confirm:n?.pickConfirm??null,disabled:r,pending:n?.pickConfirm?null:n?.heldPick??null,waiting:!!(n?.busy&&n?.heldPick),onCancelConfirm:o(()=>Sh(
t),"onCancelConfirm"),onConfirm:o(()=>{qn(t,{confirmed:!0})},"onConfirm"),onEffort:o(i=>{Za(t,{effort:i})},"onEffort"),onFast:o(i=>{Za(t,{fast:i})},"onFast"),onPick:o((i,l)=>{Za(t,{...i,fastOk:ao(l.provider,
l.caps)})},"onPick"),options:s,value:n?.info??null})}o(yg,"ChatModelPicker");function wp({ctx:e,pick:t,onPick:n,options:r,up:s=!0,disabled:i=!1}){return a(xg,{ctx:e,draft:!0,disabled:i,effortLocked:!ml(
t,r),up:s,onEffort:o(l=>n({...t,effort:l}),"onEffort"),onFast:o(l=>n({...t,fast:l}),"onFast"),onPick:o(l=>n({...t,...l}),"onPick"),options:r,value:t})}o(wp,"DraftModelPicker");var vp={build_report:null,game_info:["Writing the game card","Wrote the game card"],game_publish:["Preparing to share","Prepared to share"],plan_ask:null,plan_progress:null,plan_review:null,playtest:[
"Running the test plan","Ran the test plan"],present_game:["Handing you the game","Handed you the game"],studio_device_cli:["Setting up the Chromatic tools","Set up the Chromatic tools"]};var wg=o(e=>String(e?.name??"a").replace(/^hermretro:/,"").replace(/[-_]/g," "),"guideName"),kp=o((e,t,n="a file")=>r=>{let s=ht(r?.path??r?.file_path)||n;return[`${e} ${s}`,`${t} ${s}`]},"fileWords"),
jA={music:"music",sound:"sound","music sound":"music and sound"},zA=o(e=>{let t=[...new Set((Array.isArray(e?.assets)?e.assets:[e]).map(s=>s?.kind))].sort(),n=t.filter(s=>s==="music"||s==="sound"),r=n.
length===0?"art":n.length===t.length?jA[n.join(" ")]:"assets";return[`Adding ${r} to the game`,`Added ${r} to the game`]},"importWords"),UA={...vp,project_create:["Creating the project","Created the p\
roject"],project_create_blank:["Creating the project","Created the project"],project_select:["Opening the project","Opened the project"],project_inspect:["Reading the project","Read the project"],project_inventory:[
"Listing what’s in the game","Listed what’s in the game"],project_discover:["Looking for the project","Found the project"],project_refresh:["Checking the project","Checked the project"],scene_create:[
"Adding a scene","Added a scene"],scene_update:["Editing a scene","Edited a scene"],scene_apply:["Editing the scene","Edited the scene"],scene_inspect:["Looking at a scene","Looked at a scene"],scene_delete:[
"Removing a scene","Removed a scene"],actor_create:["Adding a character","Added a character"],actor_update:["Editing a character","Edited a character"],actor_inspect:["Looking at a character","Looked \
at a character"],actor_delete:["Removing a character","Removed a character"],trigger_create:["Adding a trigger","Added a trigger"],trigger_update:["Editing a trigger","Edited a trigger"],trigger_inspect:[
"Looking at a trigger","Looked at a trigger"],trigger_delete:["Removing a trigger","Removed a trigger"],script_edit:["Writing a script","Wrote a script"],script_inspect:["Reading a script","Read a scr\
ipt"],script_transition:["Linking two scenes","Linked two scenes"],event_describe:["Looking up script events","Looked up script events"],dialogue_update:["Writing dialogue","Wrote dialogue"],dialogue_analyze:[
"Checking the dialogue fits","Checked the dialogue fits"],dialogue_preview:["Previewing dialogue","Previewed dialogue"],asset_import:zA,asset_inspect:["Inspecting the asset","Inspected the asset"],music_compose:[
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
e=>[`Reading the ${wg(e)} guide`,`Read the ${wg(e)} guide`],"skill_view"),terminal:["Running a command","Ran a command"],execute_code:["Running some code","Ran some code"],write_file:kp("Writing","Wro\
te"),patch:kp("Editing","Edited"),read_file:kp("Reading","Read"),search_files:["Searching the files","Searched the files"],vision_analyze:o(e=>{let t=ht(e?.image_url)||"an image";return[`Looking at ${t}`,
`Looked at ${t}`]},"vision_analyze"),web_search:["Searching the web","Searched the web"],web_extract:["Reading a web page","Read a web page"],browser_exec:["Using the browser","Used the browser"],delegate_task:[
"Handing a task to a helper","A helper finished a task"],image_generate:["Generating an image","Generated an image"],desktop_preview:["Opening a preview","Opened a preview"],clarify:o(e=>{let t=Array.
isArray(e?.questions)?e.questions.length:1;return["Asking you",`Asked you ${t===1?"a question":`${t} questions`}`]},"clarify")},Si=new Set(["tool_describe","tool_search","todo","memory","skill_manage",
"skills_list","session_search","tool_call","session_status"]);for(let[e,t]of Object.entries(vp))t===null&&Si.add(e);var Ap=new Set(["rom_build","web_build","web_preview","present_game"]),Sp=/\.(png|gif|jpe?g|webp)$/i,
ct=o(e=>String(e??"").replace(/^chromatic_/,""),"shortTool");function Rt(e){let t=ct(e.name),n=UA[t],r=typeof n=="function"?n(e.args??{}):n;if(e.state==="unknown")return[r?.[0]??"Building","Build outc\
ome unknown"];if(r)return r;let s=t.replace(/[_.]/g," ");return[`Using ${s}`,`Used ${s}`]}o(Rt,"stepWords");function vg(e){if(e.state==="failed"&&e.info?.error)return e.info.error;if(e.progress?.message)
return e.progress.message;if(ct(e.name)==="terminal"&&e.args?.command)return e.args.command.split(`
`)[0];let t=e.summary??e.preview??"";return typeof t=="string"?t:""}o(vg,"stepDetail");function kg(e,t){return typeof e!="string"||!Sp.test(e)?null:cs(e)?e.replace(/^file:\/\//,""):ds(t,e)}o(kg,"image\
Path");function Ag(e,t){return e.state!=="done"||!ct(e.name).startsWith("emulator_")?[]:(e.info?.images??[]).map(n=>kg(n,t)).filter(n=>n&&Vn(n)==="Playtest frame")}o(Ag,"capturedFrames");function Sg(e,t){
let n=[],r=o(s=>{let i=kg(s,t);i&&!n.includes(i)&&n.push(i)},"add");r(e.image);for(let s of e.info?.images??[])r(s);r(e.args?.image_url),r(e.info?.assetPath??e.args?.assetPath);for(let s of e.info?.assetPaths??
[])r(s);return r(e.info?.outputPath??e.args?.outputPath),e.state==="failed"?[]:n}o(Sg,"stepImages");function Vn(e){let t=String(e??"");return/[\\/]assets[\\/]sprites[\\/]/.test(t)?"Sprite":/[\\/]assets[\\/]backgrounds[\\/]/.
test(t)?"Background":/[\\/]assets[\\/](ui|fonts)[\\/]/.test(t)?"Interface":/[\\/](playtests|frames)[\\/]/.test(t)?"Playtest frame":"Image"}o(Vn,"assetKind");var WA=/^[ \t]*MEDIA:[ \t]*([`"']?)(.+?\.(?:png|gif|jpe?g|webp))\1[ \t]*$/gim;function Eg(e,t){let n=[],r=0;for(let s of String(e??"").matchAll(WA)){let i=s[2].trim().replace(/^file:\/\//,""),l=cs(i)?
i:ds(t,i);l&&(n.push({type:"text",text:e.slice(r,s.index)}),n.push({type:"image",path:l,line:s[0]}),r=s.index+s[0].length)}return n.push({type:"text",text:String(e??"").slice(r)}),n.filter(s=>s.type===
"image"||s.text.trim())}o(Eg,"replySegments");function Ei(e,t){return e.flatMap(n=>Eg(n.text,t).filter(r=>r.type==="image").map(r=>({path:r.path,version:`reply:${n.at??""}`,kind:Vn(r.path),step:"In th\
e reply",at:n.at??null})))}o(Ei,"replyAssets");function qA({asset:e,line:t,onOpen:n,featured:r}){let s=ma(),{state:i,code:l,asset:c}=wr(e.path,e.version);if(i==="none")return Ys?a(Ys,l==="OTHER_GAME"?
{media:!1,previewOnly:!0,text:t}:{text:t}):null;if(r)return null;if(i==="loading")return a("span",{"aria-hidden":!0,className:"cs-b-rchip loading"});let d=c.kind==="sprite"?"Sprite":c.kind==="backgrou\
nd"?"Background":/(^|[\\/])cover\.png$/i.test(e.path)?"Game cover":e.kind;return m("button",{"aria-label":`Look closer at ${c.name}`,className:"cs-b-rchip",id:s,onClick:o(p=>{p.stopPropagation(),n?.(e,
p.currentTarget)},"onClick"),title:`${c.name} · ${c.width}×${c.height}`,type:"button",children:[a("span",{className:"cs-b-th sm",children:a(Cr,{loaded:c})}),m("span",{className:"cs-col",children:[a(
"b",{children:c.sprite?.name||c.name}),a("span",{children:`${d} · ${c.width}×${c.height}`})]})]})}o(qA,"ReplyImage");var Yt=hr(({item:e,root:t,onOpenAsset:n,featuredPaths:r})=>{let s=Eg(e.text,t),i=Ei(
[e],t),l=[];return s.forEach((c,d)=>{if(c.type==="image"){let p=i.find(f=>f.path===c.path),u=a(qA,{asset:p,featured:r.includes(p.path),line:c.line,onOpen:n},`m${d}`),h=l[l.length-1];h?.images?h.images.
push(u):l.push({images:[u],key:`r${d}`})}else l.push(Ys?a(Ys,{text:c.text},`t${d}`):a("span",{children:c.text},`t${d}`))}),a("div",{className:"cs-b-agent",children:l.map(c=>c?.images?a("div",{className:"\
cs-b-rimgs",children:c.images},c.key):c)})},(e,t)=>e.item.text===t.item.text&&e.root===t.root&&e.onOpenAsset===t.onOpenAsset&&e.featuredPaths.length===t.featuredPaths.length&&e.featuredPaths.every((n,r)=>n===
t.featuredPaths[r]));var _r=It({aside:null,quiet:!1,tail:null}),Ki=[["questions","Questions"],["brief","Brief"],["style","Style"],["art","Art"],["title","Title"],["cover","Cover"],["level","First level"],["levels","Levels"],
["build","Build"]],Sn=Object.fromEntries(Ki),go=["style","title","cover"],yl="Approved: ",$A=new RegExp(`^${yl}(${Ki.slice(1,-1).map(([,e])=>e.toLowerCase()).join("|")})( \\(.*\\))?\\.( Skip the rest of \
the reviews and build the game\\.)?$`),Kg=o(e=>$A.test(e),"isApproval");function Cg(e){if(e.building)return"build";let t=e.all.find(n=>!e.approved.includes(n));return t==="brief"&&e.shown!=="brief"?"q\
uestions":t}o(Cg,"planStep");var Ng=o((e,t)=>e.cards[t]?.options?.[e.picked[t]]??null,"pickedOption");function Jn(e){let t=[],n=null;for(let r of e)r.kind==="user"&&!r.followup||!n||n.ended&&r.kind!=="end"?(n={key:`t${t.length}`,user:r.kind==="user"?r:null,items:r.kind==="user"?[]:[r],ended:!1},t.push(
n)):n.items.push(r),r.kind==="end"&&(n.ended=!0);return t}o(Jn,"deriveTurns");function Ci(e,t){let n=[],r=[],s=[],i=null,l=null,c=null,d=e.items.some(C=>C.kind==="clarify");for(let C of e.items)if((C.
kind==="assistant"||C.kind==="thought")&&!C.held&&C.text.trim())n.push({type:C.kind==="thought"?"thought":"text",item:C});else if(C.kind==="tools")for(let M of C.tools){let P=ct(M.name),K=P==="build_r\
eport"&&M.state!=="failed"?M.info?.report??M.report:null;K&&(l=K,c=M.info?.reportedAt??M.finishedAt??M.startedAt??null),!Si.has(P)&&!(P==="clarify"&&d)&&n.push({type:"step",tool:M})}else C.kind==="cla\
rify"||C.kind==="approval"?C.answered?n.push({type:"asked",item:C}):r.push(C):C.kind==="error"?s.push(C):C.kind==="end"&&(i=C);let p=n.length;for(;i&&p>0&&n[p-1].type==="thought";)p--;let u=n.findIndex(
C=>C.type!=="text"),h=u===-1||u>=p?p:u,f=Math.max(h,n.slice(0,p).findLastIndex(C=>C.type!=="text")+1),b=n.slice(0,h),g=n.slice(f,p),x=[...n.slice(h,f),...n.slice(p)].map(C=>C.type==="text"?{type:"note",
item:C.item}:C),y=x.filter(C=>C.type==="step").map(C=>C.tool),S=[],w=[];for(let C of y){let M=Ag(C,t),P=new Map;for(let K of Sg(C,t)){let A=S.findIndex(T=>T.path===K),_=YA.test(ct(C.name))&&(A===-1||S[A].
looked);A!==-1&&S.splice(A,1);let R={path:K,version:C.id,kind:Vn(K),step:Rt(C)[1],at:C.startedAt??null,looked:_};S.push(R),P.set(K,R),!M.length&&!_&&R.kind==="Playtest frame"&&w.push(R)}for(let K of M)
w.push(P.get(K))}let E=y.filter(C=>Ap.has(ct(C.name))),k=E[E.length-1]??null,v=[...y].reverse().find(C=>ct(C.name)==="present_game"&&C.state==="done")??null;return{intro:b.map(C=>C.item),outro:g.map(C=>C.
item),replies:n.filter(C=>C.type==="text").map(C=>C.item),entries:x,steps:y,prompts:r,errors:s,end:i,assets:S,frames:w,built:E.some(C=>C.state==="done"),buildFailed:k?.state==="failed"?k.info?.error??
"The build failed.":null,buildState:Kp(Ep(e)),report:l,reportAt:c,note:v?.info?.note??null,unfinished:Vd(l?.unfinished,v?.info?.unfinished),running:y.find(C=>C.state==="running")??null}}o(Ci,"turnPart\
s");var HA=new Set(["rom_build","web_build"]);function Ep(e){let t=null;for(let n of e.items)if(n.kind==="tools")for(let r of n.tools)HA.has(ct(r.name))&&["done","failed","unknown"].includes(r.state)&&
(t=r);return t}o(Ep,"lastCompile");function Kp(e){return e?e.state==="done"?"built":e.state:null}o(Kp,"compileState");function Bg(e){return ct(e.name)==="rom_build"&&e.state!=="failed"&&!e.args?.sourcePath}
o(Bg,"isGameBuild");function wl(e){let t=[];return e.forEach((n,r)=>{let s=Ep(n),i=Kp(s);if(!i)return;let l=null,c=null,d=null,p=null;for(let f of n.items)if(f.kind==="end")d=f.at??d;else if(f.kind===
"tools")for(let b of f.tools){ct(b.name)==="build_report"&&b.state!=="failed"?l=b.info?.report??b.report??l:ct(b.name)==="present_game"&&b.state==="done"&&(c=b.info?.unfinished??null);for(let g of b.state===
"failed"?[]:b.info?.images??[])Vn(g)==="Playtest frame"&&(p={path:g,version:b.id,kind:"Playtest frame"})}let u=String(n.user?.text??"").trim(),h=Kg(u)?"":u.split(`
`)[0];t.push({n:t.length+1,key:n.key,index:r,state:i,title:l?.title??(h?h.length>48?`${h.slice(0,47)}…`:h:`Build ${t.length+1}`),endAt:d,unfinished:!!Vd(l?.unfinished,c),buildRef:Bg(s)?s.info?.buildRef??
null:null,resultCall:Bg(s)?s.resultCall??null:null,thumb:p})}),t}o(wl,"buildHistory");function Rg(e){let t=Kp(Ep(e));return(t===null||t==="built")&&e.items.some(n=>n.kind==="tools"&&n.tools.some(r=>r.
state==="done"&&Ap.has(ct(r.name))))}o(Rg,"turnBuilt");var YA=/^(vision_analyze|read_file|search_files|browser_exec|.+_inspect|.+_analyze|graphics_analyze_scene)$/;function vl(e,t){let n=e.assets.filter(
r=>!r.looked&&r.kind!=="Playtest frame");for(let r of Ei(e.replies,t))r.kind!=="Playtest frame"&&!n.some(s=>s.path===r.path)&&n.push(r);return n}o(vl,"madeAssets");var QA={failed:"error",stopped:"debug-stop",unknown:"question"},VA=o((e,t)=>e.tool===t.tool&&e.named===t.named&&!e.assets.length&&!t.assets.length,"sameStep"),bo=hr(o(function({tool:t,assets:n,onOpenAsset:r,
freshFrom:s,named:i=!1}){let[l,c]=Rt(t),d=t.state==="running",p=vg(t),u=typeof t.progress?.percent=="number"?Math.max(0,Math.min(100,t.progress.percent)):null;return m("div",{className:"cs-b-tool","da\
ta-state":t.state,children:[m("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:d?a("i",{className:"cs-b-spin"}):a(F,{name:QA[t.state]??"check",size:12})}),a("span",{
className:d?"cs-b-tool-name cs-b-shimmer":"cs-b-tool-name",children:d?l:t.state==="failed"?`${l} failed`:c}),i?a("code",{className:"cs-b-tool-id",children:ct(t.name)}):null,p?a("span",{className:"cs-b\
-tool-detail",title:p,children:p}):null,n.length?a(ng,{assets:n,freshFrom:s,onOpen:r,size:"xs"}):null,a("span",{className:"cs-grow"}),d?null:typeof t.duration=="number"&&t.duration>=1?a("span",{className:"\
cs-b-dur",children:rs(t.duration*1e3)}):null]}),u!=null&&d?a("div",{className:"cs-b-bar",children:a("i",{style:{width:`${u}%`}})}):null]})},"StepRow"),VA);var JA=[];function Mg(e,t){let n=[],r=[],s=o(()=>{r.length&&(n.push(a("div",{className:"cs-b-hp-steps",children:r.map(i=>a(bo,{assets:JA,tool:i},i.id))},`s${n.length}`)),r=[])},"endRun");for(let i of e)
i.kind==="assistant"?(s(),n.push(a(Yt,{featuredPaths:[],item:i,onOpenAsset:null,root:t},`a${n.length}`))):i.kind==="tools"&&r.push(...i.tools.filter(l=>!Si.has(ct(l.name))));return s(),n}o(Mg,"workBlo\
cks");var XA=o(e=>e.name===kr&&(!e.args?.action||e.args.action==="spawn"),"spawns"),Tg=o(e=>e.items.flatMap(t=>t.kind==="tools"?t.tools.filter(XA):[]),"spawnSteps"),kl=o(e=>String(e??"").replace(/\s+/g," ").
trim(),"plain"),Pg=o((e,t)=>!!kl(e)&&kl(e).slice(0,400)===kl(t).slice(0,400),"sameGoal");function _g(e,t,n,{found:r=null,task:s=null,result:i=null,id:l=null,origin:c=null,tool:d={}}){let p=r&&r.status!==
"working"?r.status:s?.status??i?.status??(r||d.state==="running"?"working":"unknown");return{key:e,index:t,origin:c,id:r?.id??l,title:kl(n||r?.goal).split(/(?<=[.!?])\s/)[0]||`Helper ${t+1}`,goal:r?.goal||
n,model:r?.model??i?.model??null,status:p,activity:p==="working"?r?.activity??null:null,summary:r?.summary??s?.summary??i?.summary??null,tail:r?.tail??[],startedAt:r?.startedAt??d.startedAt??null,endedAt:r?.
endedAt??null,duration:r?.duration??s?.duration??i?.duration??null,waited:d.state==="running",live:!!r,noticed:!!s}}o(_g,"helperOf");function ZA(e,{live:t,claimed:n,named:r,notices:s}){let i=e.info?.helpers??
null,l=new Set([i?.delegationId,...i?.units.map(b=>b.delegationId)??[]].filter(Boolean)),c=e.args?.goals?.length?e.args.goals:e.args?.goal?[e.args.goal]:i?.goals??[],d=Math.max(c.length,i?.results.length??
0,i?.subagentIds.length??0),p=i?.delegationId??null,u=e.gatewayId??e.id,h=[];for(let b=0;b<d;b++){let g=i?.refused.find(C=>C.index===b)??null,x=i?.results.find(C=>C.index===b)??g,y=i?.subagentIds[b]??
x?.subagentId??null,S=c[b]??"",w=o(C=>y?C.id===y:!r.has(C.id)&&(l.size?l.has(C.delegationId)&&(C.taskIndex==null?Pg(C.goal,S):C.taskIndex===b):(C.taskIndex==null||C.taskIndex===b)&&Pg(C.goal,S)),"matc\
hes"),E=g?null:t.find(C=>!n.has(C.id)&&w(C))??null;E&&n.add(E.id);let k=i?qa(s,i,b):null,v={delegationId:p,callId:u,index:b,goal:S};h.push(_g(`${e.id}:${b}`,b,S,{found:E,task:k,result:x,id:y,origin:v,
tool:e}))}return(!!i||h.some(b=>b.live||b.noticed))&&h.length?{stepId:e.id,ids:l,delegation:i,helpers:h}:null}o(ZA,"spawnHelpers");function eS(e,t){let n=e.find(s=>s.ids.has(t.delegationId)),r=t.tasks[0]?.
index??n?.delegation?.units.find(s=>s.delegationId===t.delegationId)?.indexes[0]??0;return n?.helpers.find(s=>s.index===r)??null}o(eS,"noticedHelper");function tS(e){let t=e.flatMap(Tg).flatMap(n=>{let r=n.
info?.helpers;return r?[...r.subagentIds,...r.results.map(s=>s.subagentId)]:[]});return new Set(t.filter(Boolean))}o(tS,"namedIds");function Al(e,t={}){let n=Object.values(t??{}).filter(d=>!d.parentId||
!t[d.parentId]),r={live:n,claimed:new Set,named:tS(e),notices:Wa(e.map(d=>d.user).filter(Boolean))},s=new Map;for(let d of[...e].reverse()){let p=Tg(d).reverse().map(u=>ZA(u,r)).filter(Boolean).reverse();
p.length&&s.set(d.key,p)}let i=[...s.values()].flat(),l=n.filter(d=>!r.claimed.has(d.id)).map((d,p)=>_g(`stray:${d.id}`,p,d.goal,{found:d})),c=new Map;for(let d of e){let p=s.get(d.key)??[],u=[...p.flatMap(
f=>f.helpers),...d===e.at(-1)?l:[]],h=d.user?.notice?{...d.user.notice,helper:eS(i,d.user.notice)}:null;(u.length||h)&&c.set(d.key,{key:d.key,helpers:u,stepIds:p.map(f=>f.stepId),notice:h})}return c}o(
Al,"helperGroups");var nS=o((e,t)=>e.index===t.index&&e.goal===t.goal&&(e.delegationId&&t.delegationId?e.delegationId===t.delegationId:e.callId===t.callId),"sameOrigin");function Sl(e,t){let n=[...e.values()].
flatMap(s=>s.helpers);if(t?.id)return n.find(s=>s.id===t.id)??null;let r=t?.origin?n.filter(s=>s.origin&&nS(s.origin,t.origin)):[];return r.length===1?r[0]:null}o(Sl,"findHelper");function Ig(e,t){let n=new Set(
t);if(!n.size)return e;let r=e.entries.filter(i=>i.type!=="step"||!n.has(i.tool.id)),s=e.steps.filter(i=>!n.has(i.id));return{...e,entries:r,steps:s,running:s.find(i=>i.state==="running")??null}}o(Ig,
"withoutHelperSteps");var rS=[[/^(gpt|o\d|codex|chatgpt)/,"openai-api"],[/^claude/,"anthropic"],[/^gemini/,"gemini"],[/^grok/,"xai"],[/^qwen/,"qwen-oauth"],[/^deepseek/,"deepseek"],[/^kimi/,"kimi-coding"],[/^glm/,"zai"],[/^minimax/,
"minimax"],[/^llama/,"meta"]];function oS(e,t,n){let r=String(e??"").trim();if(!r)return null;if(t?.provider&&r===t.model)return t.provider;let s=(n??[]).filter(l=>l?.authenticated!==!1&&Array.isArray(
l?.models)&&l.models.includes(r));if(s.length===1)return s[0].slug??null;let i=r.split("/").pop().toLowerCase();return rS.find(([l])=>l.test(i))?.[1]??null}o(oS,"helperProvider");var sS=o(()=>null,"NO\
NE"),Ni=It(sS);function El(e){let n=Pr(e?.runtime??null)?.data?.providers,r=e?.info?.model??null,s=e?.info?.provider??null;return ue(()=>{let i={model:r,provider:s};return l=>oS(l,i,Array.isArray(n)?n:
[])},[r,s,n])}o(El,"useHelperProviders");var Dg=o(e=>ze(Ni)(e),"useHelperProvider");function xo({status:e,model:t=null}){let n=Dg(t);return m("span",{"aria-hidden":!0,className:"cs-b-hp-av",children:[a(Ht,{className:"cs-b-hp-logo",slug:n,fallback:a(F,{name:"hubot",size:13})}),a("i",{
className:"cs-b-hp-dot","data-status":e})]})}o(xo,"HelperAvatar");var Og="buildHelperWidth",Kl=320,jg=420,Gg=16,Lg=o(e=>Number.isInteger(e)&&e>=Kl?e:null,"saved"),Fg=o((e,t)=>Math.round(Math.max(Kl,Math.min(e,t-jg))),"fitWidth");function zg(e){let[t,n]=N(()=>Lg(Ue(e,
Og))),r=Pe((s,i=!0)=>{let l=Lg(s);n(l),i&&ve(e,Og,l)},[]);return[t,r]}o(zg,"useHelperWidth");var Ug=o(e=>e?{"--cs-hp-w":`${e}px`}:void 0,"widthStyle");function iS(e){let[t,n]=N({now:null,max:null});return fe(
()=>{let r=e.current,s=r?.parentElement,i=r?.closest(".cs-b");if(!s||!i)return;let l=o(()=>{let c=Math.round(s.getBoundingClientRect().width),d=Math.max(Kl,i.clientWidth-jg);n(p=>p.now===c&&p.max===d?
p:{now:c,max:d})},"read");return l(),kt(l,s,i)},[]),t}o(iS,"useBounds");function Wg({width:e,onWidth:t}){let n=G(null),r=G(null),[s,i]=N(!1),l=iS(n),c=o(()=>{let p=r.current;p?.last&&p.last!==p.width?
t(p.last,!0):p?.last&&t(p.saved,!1),r.current=null,i(!1)},"end"),d=o(p=>({room:p.closest(".cs-b")?.clientWidth??window.innerWidth,width:Math.round(p.parentElement.getBoundingClientRect().width)}),"mea\
sure");return a("div",{"aria-label":"Resize","aria-orientation":"vertical","aria-valuemax":l.max??void 0,"aria-valuemin":Kl,"aria-valuenow":l.now??void 0,className:"cs-b-hp-edge","data-dragging":s?"tr\
ue":void 0,ref:n,role:"separator",tabIndex:0,onDoubleClick:o(()=>t(null),"onDoubleClick"),onKeyDown:o(p=>{let u=p.key==="ArrowLeft"?Gg:p.key==="ArrowRight"?-Gg:0;if(u&&!r.current){p.preventDefault();let{
room:h,width:f}=d(p.currentTarget),b=Fg(f+u,h);b!==f&&t(b)}},"onKeyDown"),onPointerDown:o(p=>{p.button===0&&(p.preventDefault(),p.currentTarget.setPointerCapture?.(p.pointerId),r.current={x:p.clientX,
...d(p.currentTarget),saved:e,last:null},i(!0))},"onPointerDown"),onPointerMove:o(p=>{let u=r.current;u&&(u.last=Fg(u.width+u.x-p.clientX,u.room),t(u.last===u.width?u.saved:u.last,!1))},"onPointerMove"),
onPointerUp:c,onPointerCancel:c})}o(Wg,"PanelEdge");var Cl={working:"Working",done:"Finished",failed:"Failed",stopped:"Stopped"};function qg({name:e,text:t},n){let r=Rt({name:e,args:{path:t,image_url:t,name:t},state:n?"running":"done"})[n?0:1];return t&&
!r.includes(ht(t))?`${r} · ${t}`:r}o(qg,"toolLine");function $g(e){if(e.status!=="working")return e.summary??"";let t=e.activity;return t?.name?qg(t,!t.done):t?.text??""}o($g,"helperLine");function Hg(e){
let t=e.status==="working"&&!!e.activity?.name&&!e.activity.done;return e.tail.map((n,r)=>qg(n,t&&r===e.tail.length-1))}o(Hg,"helperTail");function Xn(e,t){return typeof e.duration=="number"?e.duration*
1e3:e.startedAt?e.endedAt?e.endedAt-e.startedAt:e.status==="working"?t-e.startedAt:null:null}o(Xn,"helperElapsed");function Yg(e,t){let n=e.map(l=>l.startedAt).filter(Boolean),r=e.map(l=>Xn(l,t)).filter(
l=>l!=null);if(!n.length)return r.length?Math.max(...r):null;let s=Math.min(...n),i=e.map(l=>l.startedAt&&Xn(l,t)!=null?l.startedAt+Xn(l,t):null).filter(Boolean);return i.length?Math.max(...i)-s:null}
o(Yg,"groupElapsed");var Ir=o(e=>e==null?"":rs(e),"elapsedWords");var aS=2500,lS=10;function cS(e,t,n,r){let[s,i]=N([]);return I(()=>{if(!n)return;let l=!1,c=null,d=null,p=[],u=o(async()=>{let h=!0;try{for(let f=0;f<lS;f++){let b=await Kh(e,n,d);if(l)return;if(b&&typeof b.
available!="boolean"){h=!1;break}if(!b?.available||(p=b.reset?[...b.rows??[]]:[...p,...b.rows??[]],d=b.next_cursor??d,i(p),!b.rows?.length))break}}catch(f){h=!be(f).notLoaded}!l&&r&&h&&(c=setTimeout(u,
aS))},"pull");return u(),()=>{l=!0,clearTimeout(c)}},[e,t,n,r]),s}o(cS,"useHelperTranscript");function Qg({chat:e,stored:t,picked:n,width:r,onWidth:s}){let i=ze(Ut),l=e?.items,c=e?.helpers,d=ue(()=>Jn(
l??[]),[l]),p=ue(()=>Sl(Al(d,c),n),[d,c,n]),u=p?.status==="working",h=tn(u),f=El(e),b=cS(t,e?.runtime??null,p?.id??null,u),g=ue(()=>$n(b,u).filter(E=>E.kind!=="user"),[b,u]),x=G(null),y=G(!0);if(fe(()=>{
y.current&&x.current&&(x.current.scrollTop=x.current.scrollHeight)},[g]),I(()=>{p||Ja()},[p]),!p)return null;let S=Cl[p.status],w=Ir(Xn(p,h));return a(Ni.Provider,{value:f,children:m("aside",{"aria-la\
bel":p.title,className:"cs-b-hp-panel",children:[a(Wg,{onWidth:s,width:r}),m("div",{className:"cs-b-hp-panel-head",children:[a(xo,{model:p.model,status:p.status}),m("span",{className:"cs-b-hp-main",children:[
a("span",{className:"cs-b-hp-title",children:p.title}),a("span",{className:"cs-b-hp-line",children:p.model?`Helper · ${it(p.model).name}`:"Helper"})]}),S?a("span",{className:"cs-b-hp-word","data-stat\
us":p.status,children:S}):null,a("button",{"aria-label":"Close",className:"cs-b-hp-x",onClick:Ja,type:"button",children:a(F,{name:"close",size:14})})]}),m("div",{className:"cs-b-hp-panel-body",onScroll:o(
E=>{let k=E.currentTarget;y.current=k.scrollHeight-k.scrollTop-k.clientHeight<48},"onScroll"),ref:x,children:[p.goal?m("div",{className:"cs-b-hp-task",children:[a("b",{children:"Task"}),p.goal]}):null,
...Mg(g,i),!u&&p.summary&&!g.some(E=>E.kind==="assistant")?a(Yt,{featuredPaths:[],item:{text:p.summary},onOpenAsset:null,root:i},"summary"):null]}),m("div",{className:"cs-b-hp-panel-foot",children:[u?
a("i",{className:"cs-b-spin"}):a(xo,{model:p.model,status:p.status}),a("span",{children:[S,w].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),u&&p.id?a(U,{onClick:o(()=>{el(t,[p.id])},"\
onClick"),size:"sm",variant:"outline",children:"Stop"}):null,a(U,{onClick:Ja,size:"sm",variant:"outline",children:"Back to chat"})]})]})})}o(Qg,"HelperPanel");var dS="/settings?tab=providers";function pS(e){return!!(e&&Array.isArray(e.providers)&&!e.providers.some(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length))}o(pS,"noProviderReady");function Vg(){
let e=Pr(null,!0,{refetchOnMount:"always"});return e.isPending||e.isError||e.isFetching&&!e.isFetchedAfterMount||!pS(e.data)?null:m("div",{className:"cs-b-provider",role:"status",children:[a(F,{name:"\
warning",size:14}),m("span",{className:"cs-grow",children:[a("b",{children:`No model provider is signed in for the ${Be} profile yet.`}),` ${we} needs one to answer. Your idea stays here until you sen\
d it.`,` In Settings › Providers, check that “Applies to” is ${Be}.`]}),m(U,{onClick:o(()=>D.navigate?.(dS),"onClick"),size:"sm",variant:"outline",children:[a(F,{name:"settings-gear",size:14}),"\
Open provider settings"]})]})}o(Vg,"ProviderNotice");var Jg="buildStartWith",yo=he(!1),Cp=null,Xg=null;function Zg(e){Xg=e}o(Zg,"setStartPlanListener");function eb(e){Cp=e??null;try{yo.set(Cp?.storage?.get(Jg,null)==="plan")}catch{}}o(eb,"restoreStartPl\
an");function tb(){let e=o(t=>{yo.set(t),ve(Cp,Jg,t?"plan":"build"),Xg?.(t)},"choose");return[se(yo),e]}o(tb,"useStartPlan");var Zn=he({idea:"",plan:!1,rev:0}),Bi=he(!1),nb="buildNewGame",Np=null,uS=o(e=>({idea:typeof e?.idea=="string"?e.idea:"",plan:e?.plan===!0,rev:Number.isFinite(e?.rev)?e.rev:0}),"clean");function mS(e){
ve(Np,nb,e.idea||e.plan!==yo.get()?{idea:e.idea,plan:e.plan}:null)}o(mS,"save");function rb(e){Np=e??null,eb(e),Zg(t=>{Zn.get().idea||Ri({plan:t})});try{let t=Np?.storage?.get(nb,null);Zn.set({...uS(t&&
typeof t=="object"?t:{plan:yo.get()}),rev:Zn.get().rev})}catch{}}o(rb,"restoreNewGameDraft");function Ri(e){let t=Zn.get(),n={...t,...e,rev:t.rev+1};Zn.set(n),mS(n)}o(Ri,"editNewGameDraft");function ob(e){
Zn.get().rev===e&&Ri({idea:"",plan:yo.get()})}o(ob,"clearNewGameDraft");var fS=[{id:"build",title:"Build it",text:"Approve a short list before the project is created.",ends:"Ends with a game you can play"},{id:"plan",title:"Plan first",text:"Answer a few questions, then a\
pprove each part as it is made.",ends:"Ends with a game you can play"}];function sb({onStart:e,picker:t=null,updating:n=!1}){let r=se(Zn),s=r.idea,i=r.plan?"plan":"build",l=o(f=>Ri({idea:f}),"setIdea"),
c=o(f=>Ri({plan:f==="plan"}),"setMode"),d=se(Bi),p=G(null);fe(()=>{let f=p.current;f&&(f.style.height="auto",f.style.height=`${Math.min(Math.max(f.scrollHeight,66),220)}px`)},[s]);let u=o(async()=>{if(Bi.
get()||!s.trim()||n)return;let{rev:f}=Zn.get();Bi.set(!0);try{await e({idea:s,name:"",plan:i==="plan"})===!0&&ob(f)}finally{Bi.set(!1)}},"start"),h=o(f=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowD\
own"].includes(f.key)){f.preventDefault();let b=i==="build"?"plan":"build";c(b),f.currentTarget.parentElement?.querySelector(`[data-mode="${b}"]`)?.focus?.()}},"onModeKey");return m("section",{className:"\
cs-b-new",children:[m("h1",{className:"cs-word cs-title",children:["What are we ",a("span",{className:"cs-accent",children:"making?"})]}),m("div",{className:"cs-b-comp",children:[a("textarea",{"aria-l\
abel":"Your game idea",disabled:d,onChange:o(f=>l(f.target.value),"onChange"),onKeyDown:o(f=>{f.key==="Enter"&&!f.shiftKey&&!f.nativeEvent?.isComposing&&(f.preventDefault(),u())},"onKeyDown"),placeholder:"\
A lighthouse keeper who has to keep the lamp lit through one stormy night…",ref:p,rows:3,value:s}),m("div",{className:"cs-b-comp-row",children:[t,a("span",{className:"cs-grow"}),a("button",{"aria-la\
bel":i==="plan"?"Start planning":"Start building",className:"cs-b-send",disabled:d||n||!s.trim(),onClick:o(()=>{u()},"onClick"),title:n?"hermretro is updating. You can start in a moment.":i==="plan"?"\
Start planning":"Start building",type:"button",children:[a(F,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:d?"Starting…":"Start"},"label")]})]})]}),a(Vg,{},"providers"),a("d\
iv",{"aria-label":"How to start",className:"cs-b-opts",role:"radiogroup",children:fS.map(f=>m("button",{"aria-checked":i===f.id,className:i===f.id?"cs-b-opt on":"cs-b-opt","data-mode":f.id,onClick:o(()=>c(
f.id),"onClick"),onKeyDown:h,role:"radio",tabIndex:i===f.id?0:-1,type:"button",children:[a("i",{"aria-hidden":!0,className:"cs-b-opt-dot"}),m("span",{children:[a("b",{children:f.title}),a("span",{children:f.
text}),a("em",{children:f.ends})]})]},f.id))})]})}o(sb,"BuildNewGame");async function En(e){let t=await Oe(jm,e);if(t&&t.ok===!1)throw Object.assign(new Error(t.error||"The backend refused."),{code:t.code});return t}o(En,"buildRpc");var Bp=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],hS=["Right","Left","Up","Down"],gS=/^(.*?)\s*\b(right|left|up|down)$/i,Mi=o(e=>({key:e.path,path:e.path,version:`list:${e.
modifiedAt}`,name:e.name,kind:e.kind}),"projectPiece");function ib(e,t,n,r){let s=new Map(e.map(d=>[d.path,d.version])).set(t.path,t.version),i=o(d=>({...d,version:r.has(d.path)?null:s.has(d.path)?s.get(
d.path):d.version}),"fresh"),l=(n||[]).filter(d=>Bp.some(([p])=>p===d.kind)).map(d=>i(Mi(d)));return[["This turn",[...s.keys()].filter(d=>!l.some(p=>p.path===d)).map(d=>i({key:`turn:${d}`,path:d}))],...Bp.
map(([d,p])=>[p,l.filter(u=>u.kind===d)])].filter(([,d])=>d.length)}o(ib,"pieceSections");function Nl(e){let t=[];for(let n of e){let r=n.name.match(gS),s=r?r[1]:n.name,i=r?`${r[2][0].toUpperCase()}${r[2].
slice(1).toLowerCase()}`:"",l=t.find(c=>c.name===s);l||(l={name:s,byDirection:{}},t.push(l)),l.byDirection[i]=n}return t}o(Nl,"spriteStates");var Bl=o(e=>hS.filter(t=>e?.byDirection[t]),"stateDirectio\
ns"),bs=o((e,t)=>e?.byDirection[t]??Object.values(e?.byDirection??{})[0]??null,"stateAnimation");function ab(e){let t=o(r=>Object.values(r.byDirection).some(s=>s.frames.length>1),"moving"),n=e.findIndex(
r=>/walk|run|moving/i.test(r.name)&&t(r));return n===-1?Math.max(0,e.findIndex(t)):n}o(ab,"livelyState");var lb=o(e=>Bp.find(([t])=>t===e)?.[1]??null,"sectionName");function xs({image:e,sprite:t,tiles:n,flip:r,scale:s,colors:i,under:l=null}){let c=G(null),d=t?.canvasWidth??16,p=t?.canvasHeight??16;return fe(()=>{let u=c.current,h=u?.getContext?.("2d");if(!h||!e)return;
u.width=d*s,u.height=p*s,h.imageSmoothingEnabled=!1,h.clearRect(0,0,u.width,u.height);let f=Kr(e,i);l&&(h.globalAlpha=.28,Yn(h,f,l,{flip:r,height:p,left:0,scale:s,top:0,width:d}),h.globalAlpha=1),Yn(h,
f,n,{flip:r,height:p,left:0,scale:s,top:0,width:d})},[e,n,l,r,s,i?.join(","),d,p]),a("canvas",{className:"cs-v-px",ref:c})}o(xs,"SpriteFrameCanvas");function er(e=t=>t.parentElement){let t=G(null),[n,r]=N(typeof IntersectionObserver!="function");return I(()=>{let s=t.current;if(!s||typeof IntersectionObserver!="function")return;let i=new IntersectionObserver(
([l])=>r(l.isIntersecting),{root:e(s),rootMargin:"120px"});return i.observe(s),()=>i.disconnect()},[]),[t,n]}o(er,"useInList");function bS({piece:e}){let{asset:t}=Ct(e.path,e.version);return a("span",
{className:"cs-v-row-name",children:e.name??t?.name??ht(e.path)})}o(bS,"PieceName");function Rp({piece:e,near:t}){return a("span",{"aria-hidden":!0,className:`cs-v-th${e.kind==="background"?" wide":""}`,
children:t?a(ms,{asset:e}):null})}o(Rp,"PieceThumb");function xS({piece:e,on:t,noted:n,sprite:r,onPick:s}){let[i,l]=er();return I(()=>{t&&i.current?.scrollIntoView?.({block:"nearest"})},[t]),m("button",
{"aria-pressed":t,className:`cs-v-row${t?" on":""}`,onClick:o(()=>s(e),"onClick"),ref:i,type:"button",children:[e.kind==="sprite"?a(F,{name:r?"chevron-down":"chevron-right",size:12}):null,a(Rp,{near:l||
t,piece:e}),l||t?a(bS,{piece:e}):a("span",{className:"cs-v-row-name",children:e.name??ht(e.path)}),n?a("em",{"aria-label":"Noted"}):r?.states.length>1?a("i",{children:r.states.length}):null]})}o(xS,"P\
ieceRow");function yS({sprite:e,state:t,position:n}){let r=bs(t,e.direction),{canvasWidth:s,canvasHeight:i}=e.info,l=n===e.stateIndex;return m("button",{"aria-pressed":l,className:`cs-v-row sub${l?" o\
n":""}`,onClick:o(()=>e.onState(n),"onClick"),type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-v-th small",children:e.image&&r?a(xs,{colors:e.colors,flip:r.flip,image:e.image,scale:Math.
max(1,Math.floor(24/Math.max(s,i))),sprite:e.info,tiles:r.frames[0]}):null}),a("span",{className:"cs-v-row-name",children:t.name||e.info.name})]})}o(yS,"StateRow");function cb({sections:e,selected:t,notes:n,
sprite:r,onPick:s}){return a("nav",{"aria-label":"Pieces",className:"cs-v-list",children:e.map(([i,l])=>[a("small",{children:i},`h:${i}`),...l.flatMap(c=>{let d=c===t,p=d&&r?.states.length>1;return[a(
xS,{noted:!!n?.[c.path],on:d&&!p,onPick:s,piece:c,sprite:d?r:null},c.key),...p?r.states.map((u,h)=>a(yS,{position:h,sprite:r,state:u},`${c.key}:${h}`)):[]]})])})}o(cb,"PieceList");var wS=[["all","All"],["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"],null,["new","New"],["noted","Noted"]];function db({lists:e,shown:t,onPick:n}){return a("nav",{className:"cs-b\
-pm-rail",role:"tablist",children:wS.map((r,s)=>{if(!r)return a("hr",{},s);let[i,l]=r,c=e[i].length;return m("button",{"aria-selected":i===t,className:i===t?"on":"",disabled:!c,onClick:o(()=>n(i),"onC\
lick"),role:"tab",type:"button",children:[l,a("i",{children:c})]},i)})})}o(db,"ArtRail");var Dr=It(()=>{});function Mp({fresh:e,noted:t}){return[e?a("i",{children:"New"},"new"):null,t?a("em",{"aria-label":"Noted"},"noted"):null]}o(Mp,"artMarks");function Rl({asset:e,awake:t=!0,fresh:n,noted:r}){let[s,i]=er(),
l=ze(Dr),c=Mi(e);return m("button",{className:`cs-b-pm-tile ${e.kind}`,onClick:o(d=>l({assets:[c],index:0,opener:d.currentTarget}),"onClick"),ref:s,type:"button",children:[m("span",{className:"cs-b-pm\
-pic",children:[i&&t?a(ms,{asset:c}):null,...Mp({fresh:n,noted:r})]}),a("span",{className:"cs-b-pm-name",children:e.name})]})}o(Rl,"ArtTile");function Ml(e,t){let n=ze(Ut),[r,s]=N(null);return I(()=>{if(!e){s(null);return}let i=!0;return Oe(vm,{path:e,root:n},2e4).then(l=>i&&s(l?.ok?{path:e,root:n,refresh:t,answer:l}:null)).catch(()=>i&&s(null)),
()=>{i=!1}},[e,n,t]),r&&r.path===e&&r.root===n&&r.refresh===t?r.answer:null}o(Ml,"useAssetInfo");function pb(e,t){let n=ze(Ut),r=zd(),[s,i]=N({}),l=e.join(`
`);return I(()=>{let c=!0;i({});let d=e.map(p=>jd(p,t,n,({asset:u})=>{if(!u)return;let h=document.createElement("img");h.onload=()=>c&&i(f=>({...f,[p]:h})),h.src=u.dataUrl}));return()=>{c=!1;for(let p of d)
p()}},[l,t,n,r]),s}o(pb,"useImages");function ub({state:e,sprite:t,image:n,colors:r,tick:s,onOpen:i}){let l=bs(e,Bl(e)[0]),c=l?.frames??[],d=Math.max(1,Math.floor(56/Math.max(t.canvasWidth??16,t.canvasHeight??16)));return m("button",{className:"\
cs-b-pm-tile pose",onClick:o(p=>i(p.currentTarget),"onClick"),type:"button",children:[a("span",{className:"cs-b-pm-pic",children:n&&c.length?a(xs,{colors:r,flip:l.flip,image:n,scale:d,sprite:t,tiles:c[s%
c.length]}):null}),a("span",{className:"cs-b-pm-name",children:e.name||t.name})]})}o(ub,"StateTile");function mb({asset:e,awake:t}){let n=ze(Dr),r=Mi(e),[s,i]=N(t);t&&!s&&i(!0);let l=Ml(s?e.path:null,e.modifiedAt),{asset:c}=Ct(t?r.path:null,r.version),d=fo(c?.dataUrl,c),p=l?.sprite??null,u=ue(()=>Nl(
al(p)),[p]),h=t&&u.some(g=>Object.values(g.byDirection).some(x=>x.frames.length>1)),[f,b]=N(0);return I(()=>{if(!h)return;let g=setInterval(()=>b(x=>x+1),us(p?.animSpeed));return()=>clearInterval(g)},
[h,p?.animSpeed]),a("div",{className:"cs-b-pm-states",children:u.length?u.map((g,x)=>a(ub,{colors:l?.palette?.colors??null,image:d,onOpen:o(y=>n({assets:[r],index:0,opener:y,state:g.name}),"onOpen"),sprite:p,
state:g,tick:f},x)):a(Rl,{asset:e,awake:t})})}o(mb,"SpriteSet");function fb({asset:e,awake:t,fresh:n,noted:r}){let[s,i]=er();return a("div",{className:"cs-b-pm-set",ref:s,children:[m("b",{children:[a("span",{children:e.name},"name"),...Mp({fresh:n,noted:r})]},"nam\
e"),i?a(mb,{asset:e,awake:t},"states"):null]})}o(fb,"SpriteRow");var Pp=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],vS=["all","new","noted"],hb=o(e=>["Notes on the art:",...Object.entries(e).map(([t,n])=>`- ${n.name} (${t}): ${n.text}`)].
join(`
`),"notesMessage"),gb=o(e=>e?.findLast(t=>t.kind==="user"&&!t.notice&&!t.helperNotice)?.at??null,"lastSaid");function kS(e,t,n){let r=(e||[]).filter(s=>Pp.some(([i])=>i===s.kind));return{all:r,...Object.
fromEntries(Pp.map(([s])=>[s,r.filter(i=>i.kind===s)])),new:r.filter(s=>n!=null&&s.modifiedAt*1e3>n),noted:r.filter(s=>t[s.path])}}o(kS,"artFilters");function bb({game:e,notes:t,since:n}){let r=fs(e?.
id,e?.sourceDigest),[s,i]=N("all"),[l,c]=er(()=>null),d=G(null),p=kS(r,t,n),u=new Set(p.new.map(f=>f.path)),h=o(f=>({asset:f,awake:c,fresh:u.has(f.path),noted:!!t[f.path]}),"marks");return s!=="all"&&
!p[s].length&&i("all"),I(()=>{d.current&&(d.current.scrollTop=0)},[s]),m("div",{className:"cs-b-pm-card cs-b-pm-artcard",ref:l,children:[a("span",{className:"cs-b-pm-eyebrow",children:r?`Art · ${p.all.
length} pieces`:"Art"}),p.all.length?m("div",{className:"cs-b-pm-art",children:[a(db,{lists:p,onPick:i,shown:s}),a("div",{className:"cs-b-pm-art-scroll",ref:d,role:"tabpanel",children:Pp.flatMap(([f,b])=>{
let g=p[s].filter(x=>x.kind===f);return g.length?[vS.includes(s)?a("small",{children:b},`h:${f}`):null,...g.map(x=>a(f==="sprite"?fb:Rl,h(x),x.path))]:[]})})]}):null]})}o(bb,"ArtCard");var ys={firmware:"https://support.modretro.com/en_us/articles/chromatic-firmware-updater-ryhoYnzCx",quickstart:"https://support.modretro.com/en_us/chromatic-codex-edition-quickstart-guide-By1iOlcMg",releases:"\
https://github.com/ThePickle31/hermretro/releases"};function rn({ctx:e,href:t,children:n,variant:r="link"}){return m(U,{onClick:o(()=>{e.os.openExternal(t)},"onClick"),size:r==="link"?"inline":"sm",variant:r,
children:[n,a(F,{name:"link-external",size:12})]})}o(rn,"ExternalLink");function xb({command:e}){return m("div",{style:{...Cd.row,gap:4},children:[a("code",{className:"font-mono",style:Cd.code,children:e}),
a(Do,{appearance:"icon",label:"Copy command",text:e})]})}o(xb,"CommandLine");async function Kn(e,t,n){if(!await e.os?.revealPath?.(t).catch(()=>!1)){let s=await e.os?.writeClipboard?.(t).catch(()=>!1);
D.notify({kind:"info",message:s?n:t})}}o(Kn,"revealOrCopy");function yb({ctx:e}){return m("footer",{className:"cs-foot",children:[m("div",{className:"cs-row",style:{gap:16},children:[a(rn,{ctx:e,href:ys.quickstart,children:"ModRetro Chromatic quickstart"})]}),
a("p",{className:"cs-faint",children:"For original, user-created ROMs only. Do not use it for piracy or commercial games. Developer Mode is at your own risk. hermretro is an independent plugin and is \
not made or endorsed by ModRetro."})]})}o(yb,"Footer");function Pl({title:e,children:t}){return m("div",{className:"cs-page-head",children:[a("div",{className:"cs-col",children:a("h2",{className:"cs-w\
ord cs-title",children:e})}),t?a("div",{className:"cs-row",children:t}):null]})}o(Pl,"PageHead");function ws({run:e,disabled:t,icon:n,title:r,variant:s="outline",children:i}){let[l,c]=N(!1);return a(vt,
{label:r??i,children:a("span",{style:{display:"inline-flex"},children:m(U,{disabled:t||l,onClick:o(async()=>{c(!0);try{await e()}finally{c(!1)}},"onClick"),size:"sm",variant:s,"aria-label":n&&typeof i==
"string"?i:void 0,children:[n?a(F,{name:l?"loading":n,size:14,spinning:l}):null,n?a("span",{className:"cs-lbl",children:i}):i]})})})}o(ws,"AsyncButton");function bt({children:e}){return a("p",{className:"cs-lede",children:e})}o(bt,"Lede");function wb({tone:e="",children:t}){return m("span",{className:`cs-chip ${e}`,children:[a("i",{}),t]})}o(wb,"Chip");
function Or({children:e,tone:t}){return a("p",{className:t==="warn"?"cs-small cs-warn":"cs-small",children:e})}o(Or,"Small");function vb({rows:e}){return a("dl",{className:"cs-facts",children:e.flatMap(
([t,n])=>[a("dt",{children:t},`t-${t}`),a("dd",{children:n},`d-${t}`)])})}o(vb,"Facts");function Tp(e){return e?.web===void 0?e?.rom?.sha256??null:e.web?.sha256??null}o(Tp,"playableSha");function AS(e){return e?.web?.buildId??Tp(e)}o(AS,"playableIdentity");function vs(e,t){let n=t?.url&&
(t.buildId??t.romSha256),r=AS(e),s=t?.buildId&&!e?.web?.buildId&&(r===t.romSha256||e?.web?.builtAt<t.builtAt);return n&&r!==n&&!s?r:null}o(vs,"playableUpdate");function Ab(e,t){return t?.isError?be(t.
error).notLoaded?"This profile is running an older copy of the hermretro backend. Reload the plugin (Hermes Market › Plugins, switch it off and on) and press Refresh.":Qe(t.error,"run the player"):e?.
id===At&&t?.data?.error?String(t.data.error):null}o(Ab,"playerFailure");function Gr({game:e,gameError:t,player:n,onRefresh:r,refreshing:s}){let i=t||Ab(e,n);return i?m("div",{className:"cs-rp-note",role:"\
alert",children:[m("div",{children:[a("b",{children:"The player could not start"}),a("span",{children:i})]}),m(U,{disabled:s,onClick:r,size:"sm",variant:"outline",children:[a(F,{name:"refresh",size:14}),
"Refresh"]})]}):null}o(Gr,"PlayerNotice");function kb({game:e}){return a("div",{className:"cs-rp-msg cs-rp-starting",children:a(He,{children:`Starting the player for ${e.title}…`})})}o(kb,"Starting");
var SS=8e3;function ES(e,t){let[n,r]=N(null);return I(()=>{if(r(null),!e||t)return;let s=setTimeout(()=>r(e),SS);return()=>clearTimeout(s)},[e,t]),t||e!==null&&n===e}o(ES,"useFrameShown");function Lr({
game:e,gameError:t,player:n,visible:r,ready:s=!1,frameRef:i,stageRef:l,frameKey:c,onLoad:d,ctx:p,query:u="",over:h=null}){let f=ES(c??null,s),b=null;if(e){let g=n?.data;Ab(e,n)?b=a("div",{"aria-hidden":!0,
className:"cs-rp-void"}):g?.error?b=m("div",{className:"cs-rp-msg",children:[a("p",{className:"cs-eyebrow",children:"The player could not start"}),a(bt,{children:g.error}),Et(e)?null:a(ws,{icon:"comme\
nt-discussion",run:o(()=>yn(p,e,xi(e)),"run"),variant:"default",children:"Build it in chat"})]}):g?.url?b=[f?null:a(kb,{game:e},"starting"),a(mm,{onLoad:d,ref:i,sandbox:"allow-scripts allow-downloads",
src:u?`${g.url}?${u}`:g.url,title:`${e.title} in ModRetro's Chromatic player`},c)]:b=a(kb,{game:e})}else t||(b=a("div",{className:"cs-rp-msg",children:a(He,{quiet:!0,children:"Reading your games…"})}));
return m("div",{"aria-hidden":r?void 0:!0,className:r?"cs-rp-stage":"cs-rp-stage off","data-shown":f||void 0,ref:l,children:[b,h]})}o(Lr,"PlayerStage");function ks({where:e,onBring:t}){return a("div",
{className:"cs-rp-stage",children:m("div",{className:"cs-rp-msg cs-rp-away",children:[a("p",{className:"cs-eyebrow",children:e}),a(bt,{children:"The game runs in one place at a time. Bringing it here \
starts it again from the title screen."}),m(U,{onClick:t,size:"sm",variant:"default",children:[a(F,{name:"arrow-swap",size:14}),"Bring it here"]})]})})}o(ks,"PlayerAway");function Sb({game:e,image:t,className:n="cs-screen"}){return t?.thumb?a("img",{alt:`${e.title} ${t.cover?"cover art":"title screen"}`,className:n,src:t.thumb}):a("span",{"aria-hidden":!0,className:`${n}\
 ph`,children:e?.title??""})}o(Sb,"Screen");function Cn(e,t=!1){return!!(e?.webExport&&Tp(e)||t&&e?.rom)}o(Cn,"canPlayInBuild");function KS({game:e}){let[t,n]=Er(e);return a("span",{className:"cs-b-pc-img",ref:t,children:a(Sb,{className:"cs-b-p\
c-img",game:e,image:n})})}o(KS,"PlayScreen");function wo({game:e,state:t,onPlay:n}){let r=t==="ready";return m("div",{className:`cs-b-pc ${t}`,children:[a("button",{"aria-label":r?`Play ${e?.title??"t\
he game"}`:void 0,className:"cs-b-pc-screen",disabled:!r,onClick:n,tabIndex:-1,type:"button",children:a(KS,{game:e})}),r?m("button",{className:"cs-b-pc-go",onClick:n,type:"button",children:[a(F,{name:"\
play",size:13}),"Play"]}):a("span",{className:"cs-b-pc-wait",children:"The playable copy is not ready yet"})]})}o(wo,"PlayCard");var CS={done:"Done",now:"Building",next:"Next"};function NS(e){let n=(e?.items??[]).flatMap(r=>r.kind==="tools"?r.tools:[]).findLast(r=>r.state==="running");return n?Rt(n)[0]:e?.activity==="writing"?"\
Writing":"Thinking"}o(NS,"doing");function BS({ctx:e,game:t,hardwareOn:n,onPlay:r}){return m("div",{className:"cs-b-pm-card cs-b-pm-ready",children:[a(ls,{disabled:!0,game:t,label:t.title,title:t.title}),
m("div",{children:[a("h3",{children:`${t.title} is ready`}),a("span",{className:"cs-grow"}),m("div",{className:"cs-b-pm-row",children:[Cn(t)?a("button",{className:"cs-b-pm-btn go",onClick:r,type:"butt\
on",children:"Play"}):null,a(xr,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:n}})]})]})]})}o(BS,"Ready");function Eb({plan:e,chat:t,busy:n,ctx:r,game:s,hardwareOn:i,onPlay:l}){let c=e.tasks,
d=c.filter(p=>p.state==="done").length;return!n&&s&&c.length&&d===c.length?a(BS,{ctx:r,game:s,hardwareOn:i,onPlay:l}):m("div",{className:"cs-b-pm-card",children:[m("div",{className:"cs-b-pm-row",children:[
a("h3",{children:`Building ${s?.title??"the game"}`}),a("span",{className:"cs-grow"}),c.length?a("span",{className:"cs-b-pm-eyebrow",children:`${d} of ${c.length}`}):null]}),a("div",{className:"cs-b-p\
m-bar",children:a("i",{className:n?"on":"",style:{width:`${c.length?Math.max(6,Math.round(100*(d+.5)/c.length)):6}%`}})}),a("ul",{className:"cs-b-pm-jobs",children:c.map((p,u)=>m("li",{className:p.state,
children:[m("div",{children:[a("span",{children:p.name}),p.state==="now"&&n?a("small",{children:NS(t)}):null]}),p.state==="now"&&n?a("i",{className:"cs-b-pm-spin"}):p.state==="done"?a(F,{name:"check",
size:12}):null,a("em",{children:CS[p.state]})]},u))})]})}o(Eb,"BuildProgress");function RS(e){let t=new Map;for(let n of e)t.set(n.section,[...t.get(n.section)??[],n]);return[...t]}o(RS,"sections");function Kb({plan:e}){let t=go.map(n=>[n,e.approved.includes(n)?Ng(e,n):null]).filter(
([,n])=>n?.image);return m("aside",{"aria-label":"The plan",className:"cs-b-pm-sheet",children:[a("h3",{children:"The plan"}),...RS(e.sheet).map(([n,r])=>m("div",{className:"cs-b-pm-sec",children:[a("\
span",{className:"cs-b-pm-eyebrow",children:n}),...r.map((s,i)=>a("p",{className:s.by,children:s.text},i))]},n)),...t.map(([n,r])=>m("div",{className:"cs-b-pm-sec",children:[a("span",{className:"cs-b-\
pm-eyebrow",children:Sn[n]}),a("img",{alt:r.name,src:r.image}),a("p",{className:"user",children:r.name})]},n)),m("div",{className:"cs-b-pm-key",children:[a("span",{children:"From you"}),a("span",{children:`\
Decided by ${we}`})]})]})}o(Kb,"PlanSheet");function Cb({plan:e,work:t,onWork:n}){let r=Ki.findIndex(([s])=>s===Cg(e));return m("div",{className:"cs-b-pm-head",children:[a("span",{className:"cs-b-pm-tag",children:"Planning"}),a("ol",{"aria-labe\
l":"Planning steps",className:"cs-b-pm-track",children:Ki.map(([s,i],l)=>m("li",{"aria-current":l===r?"step":void 0,className:l<r?"done":l===r?"now":"",children:[l<r?a(F,{name:"check",size:10}):a("i",
{}),i]},s))}),a("button",{"aria-pressed":t,className:"cs-b-pm-quiet",onClick:n,type:"button",children:t?"Hide work":"Show work"})]})}o(Cb,"PlanTrack");var MS=o((e,t)=>e.map((n,r)=>`${n}
${t[r]?.trim()||"You decide."}`).join(`

`),"answersMessage");function Nb({questions:e,onSend:t}){let[n,r]=N(0),[s,i]=N(()=>e.map(()=>"")),l=G(null),c=n===e.length-1;I(()=>{l.current?.focus()},[n]);let d=o(p=>{let u=s.map((h,f)=>f===n?p:h);i(
u),c?t(MS(e,u)):r(n+1)},"next");return m("form",{className:"cs-b-pm-form",onSubmit:o(p=>{p.preventDefault(),d(s[n])},"onSubmit"),children:[m("div",{className:"cs-b-pm-one",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:`Question ${n+1} of ${e.length}`}),a("label",{htmlFor:"cs-b-pm-answer",children:e[n]}),a("textarea",{id:"cs-b-pm-answer",onChange:o(p=>i(s.map((u,h)=>h===n?p.target.value:u)),
"onChange"),onKeyDown:o(p=>{p.key==="Enter"&&!p.shiftKey&&(p.preventDefault(),d(s[n]))},"onKeyDown"),placeholder:"Your answer…",ref:l,rows:3,value:s[n]})]}),m("div",{className:"cs-b-pm-foot",children:[
a("div",{"aria-hidden":!0,className:"cs-b-pm-dots",children:e.map((p,u)=>a("i",{className:u<n?"done":u===n?"now":""},u))}),a("span",{className:"cs-grow"}),n?a("button",{className:"cs-b-pm-btn quiet",onClick:o(
()=>r(n-1),"onClick"),type:"button",children:"Back"}):null,a("button",{className:"cs-b-pm-btn quiet",onClick:o(()=>d(""),"onClick"),type:"button",children:"Decide for me"}),a("button",{className:"cs-b\
-pm-btn go",type:"submit",children:c?"Send":"Next"})]})]})}o(Nb,"QuestionForm");function PS({stage:e,rest:t,onCancel:n,onSkip:r}){return a("div",{className:"cs-b-pm-veil",onClick:n,children:m("div",{"aria-label":"Skip the rest","aria-modal":!0,className:"cs-b-pm-pop",onClick:o(s=>s.
stopPropagation(),"onClick"),role:"dialog",children:[a("h3",{children:`Approve the ${Sn[e].toLowerCase()} and skip the rest?`}),a("ul",{children:t.map(s=>m("li",{children:[a("i",{}),Sn[s]]},s))}),m("d\
iv",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-pm-btn quiet",onClick:n,type:"button",children:"Cancel"}),a("button",{autoFocus:!0,className:"cs-b-pm\
-btn go",onClick:r,type:"button",children:"Skip the rest"})]})]})})}o(PS,"SkipDialog");function Bb({plan:e,ready:t,notes:n,onApprove:r,onNotes:s}){let[i,l]=N(!1),c=e.shown,d=e.all.slice(e.all.indexOf(
c)+1);return m("div",{className:"cs-b-pm-review",children:[a("b",{children:Sn[c]}),a("span",{className:"cs-grow"}),d.length?a("button",{className:"cs-b-pm-btn quiet",disabled:!t,onClick:o(()=>l(!0),"o\
nClick"),type:"button",children:"Skip the rest"}):null,n?a("button",{className:"cs-b-pm-btn go",onClick:s,type:"button",children:n===1?"Send 1 note":`Send ${n} notes`}):a("button",{className:"cs-b-pm-\
btn go",disabled:!t,onClick:o(()=>r(!1),"onClick"),type:"button",children:"Approve"}),i?a(PS,{onCancel:o(()=>l(!1),"onCancel"),onSkip:o(()=>{l(!1),r(!0)},"onSkip"),rest:d,stage:c}):null]})}o(Bb,"Revie\
wBar");var TS={...ii,"D-pad":["←","↑","↓","→"]},Rb=o(e=>e.map(t=>a("kbd",{children:t},t)),"keys");function _S({controls:e}){return m("table",{className:"cs-b-pm-ctl",children:[a("thead",{children:m("\
tr",{children:[a("th",{}),a("th",{children:"Keyboard"}),a("th",{children:"Chromatic"})]})}),m("tbody",{children:[...e.map((t,n)=>m("tr",{children:[a("td",{children:t.action}),a("td",{children:Rb(TS[t.
button]??[])}),a("td",{children:Rb([t.button])})]},n)),m("tr",{children:[a("td",{children:"Mouse"}),a("td",{className:"wide",colSpan:2,children:"Click the buttons on the emulator’s Chromatic"})]},"m\
ouse")]})]})}o(_S,"Controls");var Mb=o((e,t)=>m("div",{className:"cs-b-pm-part",children:[a("span",{className:"cs-b-pm-eyebrow",children:e}),t]},e),"part");function Pb({brief:e}){return m("div",{className:"\
cs-b-pm-card cs-b-pm-brief",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Brief"}),a("h3",{children:e.title}),a("p",{children:e.summary}),Mb("How it plays",a("ul",{children:e.plays.map((t,n)=>a(
"li",{children:t},n))})),e.controls.length?Mb("Controls",a(_S,{controls:e.controls})):null,e.details.length?a("dl",{className:"cs-b-pm-rows",children:e.details.flatMap((t,n)=>[a("dt",{children:t.name},
`n${n}`),a("dd",{children:t.text},`t${n}`)])}):null]})}o(Pb,"BriefCard");var IS="ABCDEFGHIJKL";function DS({stage:e,option:t}){return e==="cover"?a(nn,{disabled:!0,image:{cover:t.image,thumb:t.image},label:t.name,title:t.name}):a("img",{alt:t.name,src:t.image})}o(DS,"Pictu\
re");function Tb({stage:e,options:t,pick:n,onPick:r}){let s=!!r;return m("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:Sn[e]}),a("div",{className:`cs-b-pm-sh\
ots n${Math.min(t.length,3)}`,children:t.map((i,l)=>m(s?"button":"div",{"aria-pressed":s?n===l:void 0,className:`cs-b-pm-shot${s&&n===l?" pick":""}`,onClick:s?()=>r(l):void 0,type:s?"button":void 0,children:[
a(DS,{option:i,stage:e}),m("b",{children:[s?a("span",{className:"cs-b-pm-letter",children:IS[l]}):null,i.name]}),i.note?a("span",{children:i.note}):null]},l))})]})}o(Tb,"OptionsCard");function _p({tuning:e}){return m("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Tuning"}),a("dl",{className:"cs-b-pm-rows",children:e.flatMap((t,n)=>[a("dt",
{children:t.name},`n${n}`),a("dd",{children:t.value},`v${n}`)])})]})}o(_p,"LevelCard");function _b({plan:e,game:t,pick:n,onPick:r,notes:s,since:i}){let l=e.shown,c=e.cards[l]??{};return l==="brief"?c.
title?a(Pb,{brief:c}):null:l==="art"?a(bb,{game:t,notes:s,since:i}):l==="level"?c.tuning?.length?a(_p,{tuning:c.tuning}):null:c.options?.length?a(Tb,{onPick:go.includes(l)?r:null,options:c.options,pick:n,
stage:l}):null}o(_b,"StageCard");function Ib({children:e}){let t=G(null);return I(()=>{t.current?.scrollIntoView?.({block:"end"})},[]),a("div",{className:"cs-b-pm-tail",ref:t,children:e})}o(Ib,"PlanTa\
il");function OS(e,t,n){let r=go.includes(e.shown)?e.cards[e.shown]?.options?.[t]:null,s=`${Sn[e.shown].toLowerCase()}${r?` (${r.name})`:""}`;return n?`${yl}${s}. Skip the rest of the reviews and build the\
 game.`:`${yl}${s}.`}o(OS,"approvalMessage");function GS(e,t,n){let[r,s]=N(null),i=e?JSON.stringify(e):null,l=o(()=>i?En({action:"plan",...JSON.parse(i)}).then(c=>s(c?.ok?{key:i,...c.plan}:null)).catch(
()=>{}):s(null),"load");return I(()=>{l()},[i,t,n]),[r?.key===i&&r.all?r:null,l]}o(GS,"usePlan");function Db({ctx:e,game:t,pending:n,chat:r,send:s,onPlay:i,playing:l,onLibraryChanged:c,hardwareOn:d}){
let p=t?t.stages?{game:t.id}:null:n?.stages?{stored:n.storedId}:null,u=!!r?.busy,[h,f]=GS(p,u,p&&u?r?.items?.length??0:0),[b,g]=N(!1),[x,y]=N(null),[S,w]=N({}),E=h?.shown??null;if(I(()=>{y(null),w({})},
[E]),I(()=>{p&&!u&&c()},[u]),!h)return null;let k=h,v=go.includes(E)?k.cards[E]?.options??[]:[],C=!!E&&!u,M=Object.keys(S).length,P=C&&E==="art",K=C&&E==="level"?k.cards.level?.tuning??[]:[],A=o(async R=>{
let T=await En({action:"approve",...p,pick:x,rest:R,review:k.review,stage:E}).catch(()=>null);T?.ok?s(OS(k,x,R)):D.notify({kind:"error",message:T?.error??"Could not approve it."}),f()},"approve"),_=null;
return k.building?_=a(Eb,{busy:u,chat:r,ctx:e,game:t,hardwareOn:d,onPlay:i,plan:k}):C&&!(l&&K.length)&&(_=a(_b,{game:t,notes:S,onPick:y,pick:x,plan:k,since:gb(r?.items)})),{ask:k.questions.length&&!u?
a(Nb,{onSend:o(R=>{s(R)},"onSend"),questions:k.questions},k.questions.join(`
`)):null,notes:P?S:null,onNotes:P?w:null,placeholder:C?"Or say what to change…":null,review:C?a(Bb,{notes:M,onApprove:o(R=>{A(R)},"onApprove"),onNotes:o(()=>{s(hb(S)),w({})},"onNotes"),plan:k,ready:!v.
length||x!=null}):null,sheet:a(Kb,{plan:k}),track:a(Cb,{onWork:o(()=>g(!b),"onWork"),plan:k,work:b}),view:{aside:K.length?a(_p,{tuning:K}):null,quiet:!b,tail:_?a(Ib,{children:_},k.building?"build":E):
null}}}o(Db,"usePlanSession");var Ob=0,Pi=It(!0),Fr=It({key:null,actionsReady:!0,canUseBackend:o(()=>!0,"canUseBackend")}),Gb=he(null),Fb=he(null),jb=o(e=>e.state.dataUpdateCount+e.state.errorUpdateCount,"settledCount");async function LS(e,t,n,{
promise:r,expectedCount:s},{target:i,isCurrent:l}){if(r&&await r.catch(()=>{}),!l()||D.state.gateway.get()!=="open"||!t.isActive()||jb(t)!==s||t.state.fetchStatus!=="idle"||t.state.status==="pending"||
t.state.data?.url)return;let c={id:n},d=3e4;await e.fetchQuery({...t.options,staleTime:0,networkMode:"always",queryFn:o(()=>i.route?D.requestProfile(i.route,Fn,c,d):D.request(Fn,c,d),"queryFn")}).catch(
()=>{})}o(LS,"recoverOpen");function zb(e,t,n){let r=o(l=>l.getObserversCount()>0&&!l.state.data?.url&&(l.state.fetchStatus!=="idle"||l.state.status!=="pending"),"predicate"),s=e.getQueryCache().findAll(
{queryKey:[W,"player"],predicate:r});if(!s.length)return;let i=new WeakMap(s.map(l=>[l,{promise:l.promise,expectedCount:jb(l)+ +(l.state.fetchStatus!=="idle")}]));Fb.set({target:t,isCurrent:n,attempts:i})}
o(zb,"recoverPlayerOpens");function Lb(e,t){let n=t?.buildId&&e?.rom;return!!e&&!e.webExport&&!n}o(Lb,"unavailable");function As({scope:e,id:t,reload:n,enabled:r,game:s,queryFn:i,followBuild:l=!1,target:c=null,
canRequest:d=!0}){let u=ze(Pi)&&d,h=Le(),f=se(Fb);se(D.state.connectionId??Gb),se(D.state.profile??Gb);let b=Me(),[g,x]=N(null),[y,S]=N(()=>({target:c,visit:b,id:t,reload:n,enabled:r,empty:Lb(s,null),
key:++Ob})),[w,E]=N(null),k=g?.key===y.key?g:null,v=Lb(s,k),C=l&&u?vs(s,k):null,P=y.visit!==b&&(!k||c===null&&y.visit.connectionId!==b.connectionId)||y.target!==c||y.id!==t||y.reload!==n||y.enabled!==
r||y.empty!==v||C&&C!==y.build,K=P&&r&&!!k&&w!==y.key,A=P&&!K?{target:c,visit:b,id:t,reload:n,enabled:r,empty:v,build:C,key:++Ob}:y;A!==y&&S(A),I(()=>{K&&Ta(()=>E(y.key))},[K,y.key,c,t,n,C]);let _=ue(
()=>[W,"player",...e?[e]:[],A.id,A.reload,A.key],[e,A]),R=Ke({queryKey:_,queryFn:i,enabled:r&&u,staleTime:1/0,refetchOnWindowFocus:!1,refetchOnReconnect:!1,retry:!1}),{url:T,buildId:B,romSha256:O,builtAt:L}=R.
data??{};return I(()=>{if(!r||!u||!f)return;let z=h.getQueryCache().find({queryKey:_,exact:!0}),H=f.attempts.get(z);H&&(f.attempts.delete(z),LS(h,z,A.id,H,f))},[r,u,f,h,_,A.id]),I(()=>{r&&T&&x({key:A.
key,url:T,buildId:B,romSha256:O,builtAt:L})},[A.key,r,T,B,O,L]),{player:R,opened:`${A.target}:${A.id}:${A.reload}`}}o(As,"usePlayerQuery");var FS={sprite:"Sprite",background:"Background tile",window:"Window tile",frame:"Whole screen"};function Ip(e){return String(e??"").replace(/^game-/,"")||"frame"}o(Ip,"targetKind");function Tl(e,t){let n=Ip(
t),r=/group;\s*(\d+)\s*parts/i.exec(String(e??""));return n==="sprite"?r?`Sprite · ${r[1]} parts`:"Sprite part":FS[n]??"Part of the screen"}o(Tl,"targetLabel");function Ub(e){let t=/^(-?\d+),(-?\d+)\s+(\d+)x(\d+)px/.
exec(String(e?.Hardware??""));return t?{x:Number(t[1]),y:Number(t[2]),w:Number(t[3]),h:Number(t[4])}:null}o(Ub,"targetRect");async function jr(e,t){if(!t)return{path:null,failure:"the frame could not be captured"};try{let n=await ft(Wm,{id:e.id,png:t});return n?.path?{path:n.path,failure:null}:{path:null,failure:n?.error||"\
no path returned"}}catch(n){return{path:null,failure:Qe(n,"save screenshots")}}}o(jr,"saveCapture");function jS(e,t,n){let r=t.target??{},s=String(r.role??"").replace(/^game-/,""),i=[`In ${e.title}, I\
 marked ${r.name||"part of the screen"}${s?` (${s})`:""}.`];return t.note&&i.push(String(t.note)),r.metadata&&typeof r.metadata=="object"&&Object.keys(r.metadata).length&&i.push(`Details: ${JSON.stringify(
r.metadata).slice(0,800)}`),n&&i.push(`Screenshot: ${n}`),i.join(`
`)}o(jS,"annotationText");async function _l(e,t,n,r=()=>!0){if(!t||Et(t)||!r())return;let{path:s,failure:i}=await jr(t,typeof n.image=="string"?n.image:"");r()&&(await yn(e,t,jS(t,n,s),r),i&&D.notify(
{kind:"warning",message:`The screenshot was not saved: ${i}`}))}o(_l,"annotateGame");async function Il(e,t,n,r=()=>!0){if(!t||Et(t)||!r())return;let s=await n();if(!r())return;let{path:i,failure:l}=await jr(
t,s);if(!r())return;let c=[`Here is what ${t.title} shows right now.`,i?`Screenshot: ${i}`:null].filter(Boolean).join(`
`)+`
`;await yn(e,t,c,r),l&&D.notify({kind:"warning",message:`The screenshot was not saved: ${l}`})}o(Il,"askAboutGame");function Wb(e){let[t,n]=N({}),r=e.frame.annotating;return I(()=>{r||n({})},[r]),{active:r,marks:r?e.marks:[],notes:t,setNote:Pe((s,i)=>n(l=>({...l,[s]:i})),[]),start:o(()=>e.send(st.ANNOTATE,{on:!0}),
"start"),cancel:o(()=>e.send(st.ANNOTATE,{on:!1}),"cancel"),setColor:o((s,i,l)=>e.send(st.MARK_COLOR,{id:s,index:i,value:l}),"setColor"),remove:o(s=>e.send(st.MARK_REMOVE,{id:s}),"remove")}}o(Wb,"useA\
nnotate");function qb(e){let t=Ub(e);return t?`at ${t.x}, ${t.y} · ${t.w} × ${t.h}`:""}o(qb,"markPosition");function zS(e,t,n){let r=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return[`Marked ${e.
n}: ${e.name} (${Ip(e.role)})${t?` on the frame ${t}`:""}${n?`, build #${n}`:""}.`,e.metadata?.Hardware?`Hardware: ${e.metadata.Hardware}.`:null,e.metadata?.Build?`${e.metadata.Build}.`:null,r?`The us\
er previewed new colours for it: ${e.original.join(" ")} → ${e.colors.join(" ")}.`:null].filter(Boolean).join(" ")}o(zS,"markDetail");async function $b({bridge:e,game:t,stored:n,build:r,notes:s,canUseBackend:i,
sameFrame:l,defer:c}){if(!i())return;let d=await e.takeMarks();if(!l())return;if(!d){D.notify({kind:"warning",message:"The game did not hand over the marks in time. Mark them again, then Add to messag\
e."});return}if(!d.marks.length)return;let p=null,u=o(async()=>{if(l()&&(i()&&(p??=await jr(t,d.image)),!!l())){if(!i()){c(u);return}US({stored:n,build:r,notes:s,taken:d,capture:p})}},"submit");await u()}
o($b,"sendMarks");function US({stored:e,build:t,notes:n,taken:r,capture:s}){let{path:i,failure:l}=s,c=i||String(Date.now()),d=r.marks.map(u=>({key:`mark:${c}:${u.n}`,path:i??"",name:`${u.n} · ${Tl(u.
name,u.role)}`,image:u.image,detail:zS(u,i,t)})),p=r.marks.map(u=>`${u.n}. ${(n[u.id]??"").trim()}`).join(`
`);cl(e,d,p),l&&D.notify({kind:"warning",message:`The frame was not saved: ${l}`})}o(US,"attachMarks");var Hb="[role^=menuitem]";function Dp({label:e,icon:t,text:n=null,items:r,onPick:s,disabled:i=!1}){let[l,c]=N(!1),d=G(null),p=G(null),u=o((h=!0)=>{c(!1),h&&p.current?.focus()},"close");return I(()=>{if(!l)
return;let h=o(b=>{d.current?.contains(b.target)||c(!1)},"away"),f=o(b=>{b.key==="Escape"&&(b.stopPropagation(),u())},"escape");return d.current?.querySelector(Hb)?.focus(),window.addEventListener("po\
interdown",h,!0),window.addEventListener("keydown",f,!0),()=>{window.removeEventListener("pointerdown",h,!0),window.removeEventListener("keydown",f,!0)}},[l]),m("span",{className:"cs-ip-menu",ref:d,children:[
m("button",{"aria-expanded":l,"aria-haspopup":"menu","aria-label":e,className:"cs-ip-btn",disabled:i,onClick:o(()=>c(!l),"onClick"),ref:p,title:e,type:"button",children:[a(F,{name:t,size:14}),n?a("spa\
n",{className:"cs-ip-lbl",children:n}):null]}),l?a("div",{className:"cs-ip-pop",onKeyDown:o(h=>h.key==="Tab"?u(!1):xl(h,h.currentTarget,Hb),"onKeyDown"),role:"menu",children:r.map(h=>m("button",{"aria\
-checked":h.checked??void 0,className:"cs-ip-pop-row",disabled:h.disabled,onClick:o(()=>{u(),s(h.id)},"onClick"),role:h.checked===void 0?"menuitem":"menuitemradio",type:"button",children:[h.swatch?a("\
i",{className:"cs-ip-swatch",style:{background:h.swatch}}):h.icon?a(F,{name:h.icon,size:13}):null,a("span",{children:h.label}),h.checked?a(F,{name:"check",size:12}):null]},h.id))}):null]})}o(Dp,"BarMe\
nu");var zr=Object.freeze(["fit",2,3,4]),Dl=o(e=>e==="fit"?"Fit":`${e}×`,"scaleLabel"),WS=o(e=>({width:io*e,height:Vt*e}),"screenAt"),qS=o(e=>{let t=io*e/Yf;return{width:t,height:t/Hf}},"deviceAt");function $S(e,t){
let n=1;for(;n<12;){let r=e(n+1);if(r.width>t.width||r.height>t.height)break;n+=1}return n}o($S,"largestStep");function Yb(e,t,n){let r=e==="device"?qS:WS,s=$S(r,n),i=t==="fit"||e==="device"?s:Math.min(
Number(t)||s,s);return{...r(i),step:i,fits:zr.filter(l=>l==="fit"||l<=s)}}o(Yb,"playerSize");function Nn({icon:e,label:t,text:n=null,onClick:r,pressed:s,disabled:i=!1,primary:l=!1,local:c=!1}){return m("button",{"aria-label":t,"aria-pressed":s,"data-player-local":c||void 0,className:`cs-ip-bt\
n${l?" primary":""}`,disabled:i,onClick:r,title:t,type:"button",children:[a(F,{name:e,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]})}o(Nn,"BarButton");function Qb({title:e,build:t,prefs:n,
setPrefs:r,skins:s,finish:i,fits:l,frame:c,ready:d,onAsk:p,onAnnotate:u,onShot:h,onMore:f,onFull:b,onClose:g}){let x=s.find(y=>y.id===i);return m("div",{className:"cs-ip-bar",children:[a("span",{className:d&&
!c.paused?"cs-b-live on":"cs-b-live"}),a("b",{className:"cs-ip-title",children:e}),t?a("span",{className:"cs-b-bn",children:`Build #${t}`}):null,a("span",{className:"cs-grow"}),n.view==="device"&&x?a(
Dp,{icon:"symbol-color",items:s.map(y=>({id:y.id,label:y.name,swatch:y.swatch,checked:y.id===x.id})),label:"Chromatic finish",onPick:o(y=>r({finish:y}),"onPick"),text:x.name}):null,a(Nn,{icon:"device-\
mobile",label:"Show the Chromatic around the game",onClick:o(()=>r({view:n.view==="device"?"screen":"device"}),"onClick"),pressed:n.view==="device"}),a("span",{className:"cs-ip-sep"}),a(Nn,{disabled:!d,
icon:"inspect",label:`Annotate: point at things in the game for ${we}`,onClick:u}),a(Nn,{disabled:!d,icon:c.muted?"mute":"unmute",label:c.muted?"Turn the sound on":"Mute",local:!0,onClick:o(()=>c.press(
"sound"),"onClick")}),a(Nn,{disabled:!d,icon:c.paused?"play":"debug-pause",label:c.paused?"Resume":"Pause",local:!0,onClick:o(()=>c.press("play"),"onClick")}),a(Nn,{disabled:!d,icon:"device-camera",label:"\
Screenshot into the game's captures",onClick:h}),a(Dp,{disabled:!d,icon:"ellipsis",items:[...n.view==="device"?[]:zr.map(y=>({id:y,checked:n.scale===y,disabled:!l.includes(y),label:Dl(y)})),{id:"ask",
icon:"comment-discussion",label:`Ask ${we}`},{id:"restart",icon:"debug-restart",label:"Restart the game"},{id:"record",icon:c.recording?"debug-stop":"record",label:c.recording?"Stop recording":"Record\
 a video"}],label:"More",onPick:o(y=>{zr.includes(y)?r({scale:y}):y==="ask"?p():f(y)},"onPick")}),a(Nn,{disabled:!d,icon:"screen-full",label:"Full screen",local:!0,onClick:b}),a(Nn,{icon:"close",label:"\
Close the game",local:!0,onClick:g})]})}o(Qb,"ControlBar");function Vb({title:e,count:t,busy:n,onCancel:r,onDone:s}){return m("div",{className:"cs-ip-bar annotating",children:[a("span",{className:"cs-ip-ann-ic",children:a(F,{name:"inspect",size:14})}),a("b",{
className:"cs-ip-title",children:`Annotating ${e}`}),a("span",{className:t?"cs-ip-hint marked":"cs-faint cs-ip-hint",children:t?`${t} marked`:"click a sprite or tile · Esc to finish"}),a("span",{className:"\
cs-grow"}),a(Nn,{icon:"close",label:"Cancel and let the game run",local:!0,onClick:r,text:"Cancel"}),a(Nn,{disabled:!t||n,icon:"arrow-right",label:"Add the marks to your message",onClick:s,primary:!0,
text:"Add to message"})]})}o(Vb,"AnnotateBar");function HS({mark:e,onColor:t}){let n=G(null),r=o((i,l)=>{let c=n.current===null;n.current={index:i,value:l},c&&requestAnimationFrame(()=>{let{index:d,value:p}=n.
current;n.current=null,t(e.id,d,p)})},"preview"),s=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return m("div",{className:"cs-ip-colors",children:[...(e.colors??[]).map((i,l)=>m("label",{className:i!==
e.original?.[l]?"cs-ip-swatch-in changed":"cs-ip-swatch-in",title:`Colour ${l+1}: ${i}`,children:[a("i",{style:{background:i}}),a("input",{"aria-label":`Colour ${l+1}`,onChange:o(c=>r(l,c.target.value),
"onChange"),type:"color",value:i})]},l)),s?a("button",{className:"cs-b-link",onClick:o(()=>e.colors.forEach((i,l)=>i!==e.original[l]&&t(e.id,l,null)),"onClick"),type:"button",children:"Reset"}):null]})}
o(HS,"Colors");function YS({mark:e,note:t,onNote:n,onColor:r,onRemove:s,onCancel:i}){return m("li",{className:"cs-ip-mark",children:[m("div",{className:"cs-ip-mark-head",children:[a("span",{className:"\
cs-ip-n",children:e.n}),e.image?a("img",{alt:"",className:"cs-ip-crop",src:e.image}):null,m("div",{className:"cs-ip-mark-name",children:[a("b",{children:Tl(e.name,e.role)}),a("span",{className:"cs-fai\
nt",children:qb(e.metadata)})]}),a("button",{"aria-label":`Remove mark ${e.n}`,className:"cs-b-x",onClick:o(()=>s(e.id),"onClick"),type:"button",children:a(F,{name:"close",size:12})})]}),e.colors?.length?
a(HS,{mark:e,onColor:r}):null,a("textarea",{"aria-label":`What should change about mark ${e.n}`,className:"cs-ip-mark-note",onChange:o(l=>n(e.id,l.target.value),"onChange"),onKeyDown:o(l=>{l.stopPropagation(),
l.key==="Escape"&&!l.nativeEvent.isComposing&&i()},"onKeyDown"),placeholder:"What should change here?",rows:2,value:t??""})]})}o(YS,"MarkCard");function Jb({layout:e,annotate:t}){return m("aside",{"ar\
ia-label":"Marked in the game",className:e==="side"?"cs-ip-panel":"cs-ip-panel tabs",children:[a("div",{className:"cs-ip-sh",children:a("span",{children:t.marks.length?`Marked ${t.marks.length}`:"Anno\
tate"})}),t.marks.length?a("ol",{className:"cs-ip-marks",children:t.marks.map(n=>a(YS,{mark:n,note:t.notes[n.id],onColor:t.setColor,onNote:t.setNote,onRemove:t.remove,onCancel:t.cancel},n.id))}):a("p",
{className:"cs-ip-note",children:`The game is frozen. Click a sprite or a tile to mark it; each one gets a number and a note for ${we}. Change its colours here to try them on the frozen frame.`})]})}o(
Jb,"AnnotatePanel");var QS=12,Xb=o(e=>String(e).trim().toLowerCase(),"keyOf"),VS={passed:"todo",failed:"failed","not run":"untested",blocked:"untested","needs review":"review"},Zb={failed:0,untested:1,review:1,todo:2};function JS(e){
let t=o((s,i)=>(s??[]).map(l=>({key:Xb(l),text:l,state:i})),"lines"),n=(e?.checks??[]).map(s=>({key:`#${Xb(s.id)}`,text:pi(s),state:VS[s.result]??"untested"})),r=new Set;return[...t(e?.untested,"untes\
ted"),...t(e?.tested,"todo"),...n].filter(s=>s.key&&!r.has(s.key)&&r.add(s.key)).sort((s,i)=>Zb[s.state]-Zb[i.state])}o(JS,"reportChecks");var Op=o(()=>({ticks:{},reported:{}}),"emptyBuild");function ex(e,t,n={}){
let r=n[t]??Op(),s=[],i=new Set;for(let[l,c]of Object.entries(n))if(!(Number(l)>=t))for(let[d,p]of Object.entries(c.reported??{}))!Object.entries(n).some(([h,f])=>Number(h)>=Number(l)&&Number(h)<t&&f.
ticks?.[d])&&!i.has(d)&&(i.add(d),s.push({key:d,text:p,state:r.ticks[d]?"done":r.reported[d]?"reported":"fixed",from:Number(l)}));for(let l of JS(e)){if(i.has(l.key))continue;i.add(l.key);let c=r.ticks[l.
key]?"done":r.reported[l.key]?"reported":l.state;s.push({key:l.key,text:l.text,state:c})}return s}o(ex,"checklist");function tx(e,t,n,r){let s=e[t]??Op(),i={...s.ticks};return r?i[n]=!0:delete i[n],rx(
{...e,[t]:{...s,ticks:i}})}o(tx,"withTick");function nx(e,t,n,r){let s=e[t]??Op(),i={...s.ticks};return delete i[n],rx({...e,[t]:{ticks:i,reported:{...s.reported,[n]:r}}})}o(nx,"withReport");function rx(e){
let t=Object.keys(e).map(Number).sort((n,r)=>r-n);return Object.fromEntries(t.slice(0,QS).map(n=>[n,e[n]]))}o(rx,"trim");function ox(e,t){let n=t?.questions?.find(r=>{let s=r.check.toLowerCase();return e.key===s||e.key==="#"+s});return{text:n?.question??e.text,replies:n?[n.works,...n.issues]:["Works","Something’s wrong"]}}
o(ox,"promptFor");function sx(e,t,n){let r=[e.displayTitle||e.title,t&&"Build #"+t].filter(Boolean).join(" · "),s=n.map(({question:i,text:l,pin:c},d)=>{let p=c?" (pin at x="+c.x+", y="+c.y+" on the 1\
60×144 screen)":"";return d+1+". "+i+p+`
`+l.trim()});return["Playtest feedback · "+r,...s].join(`

`)}o(sx,"messageFor");var ix="playtest",XS=40,ax=o(e=>{let t=e.storage.get(ix,null);return t&&typeof t=="object"?t:{}},"readAll"),tr=new Map,Gp=o((e,t,n,r,s)=>JSON.stringify([e,t,n,r,s]),"playtestKey");function lx(e,t,n){for(let[
r,s]of[...tr]){let[i,l,c,d,p]=JSON.parse(r);i!==e||l!==t||c!==null||(tr.delete(r),tr.set(Gp(e,t,n,d,p),s))}}o(lx,"bindPlaytest");function ZS(e){let t=tr.get(e)??he({entries:[],sending:!1});return tr.delete(
e),tr.set(e,t),tr.size>6&&tr.delete(tr.keys().next().value),t}o(ZS,"sessionFor");function eE(e,t,n,r){let s=ax(e),i=s[t]??{};for(let{item:c,outcome:d}of r)!c||!d||(i=d==="works"?tx(i,n,c.key,!0):nx(i,
n,c.key,c.text));let l=Object.entries(s).filter(([c])=>c!==t);e.storage.set(ix,Object.fromEntries([...l.slice(-(XS-1)),[t,i]]))}o(eE,"remember");function cx({ctx:e,game:t,build:n,report:r,sessionKey:s,
onSend:i,canUseBackend:l,frameRef:c}){let[d]=N(()=>ZS(s)),{entries:p,sending:u}=se(d),h=G(!1);I(()=>(h.current=!0,()=>{h.current=!1}),[]);let f=p.map(([,w])=>w).filter(w=>w.text.trim()),b=ax(e)[t.id],
g=ue(()=>ex(r,n,n?b:{}),[r,n,b]),x=g.filter(w=>["fixed","failed","untested","review"].includes(w.state)),y=o((w,E)=>{let k=d.get();if(k.sending)return;let v=new Map(k.entries);E?v.set(w,E):v.delete(w),
d.set({entries:[...v],sending:!1})},"update"),S=o(async()=>{if(!l()||d.get().sending||!f.length)return!1;let w=c.current,E=o(()=>h.current&&w&&c.current===w&&l(),"current"),k=[];d.set({entries:p,sending:!0});
try{for(let[M,P]of f.entries()){if(!P.image)continue;if(!E())return!1;let{path:K,failure:A}=await jr(t,P.image);if(!K)return D.notify({kind:"warning",message:"Could not attach frame: "+A}),!1;let _="F\
rame "+(M+1);k.push({path:K,name:_,image:P.image,detail:_+" for item "+(M+1)+": "+K})}if(!E())return!1;let v=sx(t,n,f);return await i(v,v,k,{mustLand:!0,retryInPlayer:!0,onBound:ig})?(d.set({entries:[],
sending:!1}),n&&eE(e,t.id,n,f),!0):!1}finally{d.get().sending&&d.set({entries:p,sending:!1})}},"send");return{answers:f,items:g,pending:x,update:y,drafts:new Map(p),sending:u,send:S}}o(cx,"usePlaytest");var Ti=o((e,t)=>({x:Math.max(0,Math.min(io-1,Math.floor(e))),y:Math.max(0,Math.min(Vt-1,Math.floor(t)))}),"position");function Lp({point:e}){return e?a("span",{className:"cs-pt-pin",style:{left:(e.x+.5)/
io*100+"%",top:(e.y+.5)/Vt*100+"%"},children:a("span",{className:"cs-ip-n",children:"1"})}):null}o(Lp,"Pin");function dx({capture:e,cancel:t}){let[n,r]=N(e.pin),s=G(null);return I(()=>{s.current?.focus()},
[]),m("div",{className:"cs-pt-editor",onKeyDown:o(c=>{if(c.key==="Escape"&&t(),!c.key.startsWith("Arrow"))return;c.preventDefault();let{x:d,y:p}=n??Ti(80,72);r(Ti(d+(c.key==="ArrowRight")-(c.key==="Ar\
rowLeft"),p+(c.key==="ArrowDown")-(c.key==="ArrowUp")))},"move"),children:[m("button",{ref:s,type:"button","aria-label":"Place pin",className:"cs-pt-image",onClick:o(c=>{let d=c.currentTarget.getBoundingClientRect();
r(c.detail===0?n??Ti(80,72):Ti(io*(c.clientX-d.left)/d.width,Vt*(c.clientY-d.top)/d.height))},"place"),children:[a("img",{alt:"",src:e.image}),a(Lp,{point:n})]}),m("div",{className:"cs-pt-row",children:[
m("button",{type:"button",className:"cs-ip-btn",onClick:()=>r(n?null:Ti(80,72)),children:[a(F,{name:"location",size:14}),n?"Remove pin":"Pinpoint"]}),a("span",{className:"cs-grow"}),a("button",{type:"\
button",className:"cs-ip-btn",onClick:t,children:"Cancel"}),a("button",{type:"button",className:"cs-b-pm-btn go",onClick:()=>{e.apply(n),t()},children:"Use frame"})]})]})}o(dx,"PinEditor");var Bn={key:null,text:"Report issue"},px={text:"",image:"",pin:null},tE=o(e=>e.state!=="done"&&e.state!=="reported","available");function ux({answer:e}){return e.image?m("span",{className:"cs-pt-thumb",
children:[a("img",{alt:"Game frame",src:e.image}),a(Lp,{point:e.pin})]}):null}o(ux,"Thumbnail");function nE({answers:e,edit:t,remove:n,send:r,back:s,enabled:i}){return m(Ze,{children:[a("div",{className:"\
cs-pt-list",children:e.map(l=>m("div",{className:"cs-pt-row cs-pt-answer",children:[a(ux,{answer:l}),m("div",{className:"cs-grow",children:[a("b",{children:l.question}),a("div",{children:l.text})]}),a(
"button",{type:"button",className:"cs-ip-btn","aria-label":"Edit "+l.question,onClick:()=>t(l.item??Bn),children:a(F,{name:"edit",size:14})}),a("button",{type:"button",className:"cs-ip-btn","aria-labe\
l":"Remove "+l.question,onClick:()=>n(l),children:a(F,{name:"trash",size:14})})]},l.item?.key??""))}),m("div",{className:"cs-pt-row",children:[m("button",{type:"button",className:"cs-ip-btn",onClick:s,
children:[a(F,{name:"arrow-left",size:14}),"Keep testing"]}),a("span",{className:"cs-grow"}),m("button",{type:"button",className:"cs-b-pm-btn go",disabled:!i,onClick:r,children:[a(F,{name:"send",size:14}),
"Send feedback"]})]})]})}o(nE,"Review");function rE({items:e,choose:t}){return a("div",{className:"cs-pt-list",children:["Try next","Tested by HermRetro","Sent"].map((n,r)=>{let s=e.filter(i=>(tE(i)?i.
state==="todo"?1:0:2)===r);return s.length?m("div",{children:[a("span",{className:"cs-b-pm-eyebrow",children:n}),s.map(i=>m("button",{type:"button",className:"cs-pt-check",onClick:()=>t(i),children:[i.
text,a(F,{name:"chevron-right",size:14})]},i.key))]},n):null})})}o(rE,"CheckList");function mx(e){let{bridge:t,ready:n,build:r,report:s,note:i,onPin:l,open:c,setOpen:d,frameRef:p,enabled:u}=e,{answers:h,
drafts:f,items:b,pending:g,update:x,send:y,sending:S}=cx(e),[w,E]=N("question"),[k,v]=N(null),[C,M]=N(!1),P=G(null),[K,A]=N(!1),_=G(null),R=G(null),T=g.filter(re=>!f.get(re.key)?.text.trim()),B=k??T[0]??
g[0]??Bn,O=B===Bn,L=f.get(B.key)??px,z=O?{text:Bn.text,replies:[]}:ox(B,s),H=w==="review"&&h.length>0,X=w==="list"||!H&&!k&&!g.length&&b.length>0,V=g.findIndex(re=>re.key===B.key),Q=!C&&!O&&g.slice(V+
1).find(re=>!f.get(re.key)?.text.trim()),$=h.length,q=S||K,le=c&&O&&!X&&!H;fe(()=>{le&&(P.current=f.get(null))},[le]);let ce=o((re,pe=!1)=>{v(re),M(pe),E("question"),d(!0)},"select"),ie=o(()=>{E("revi\
ew"),d(!0)},"showReview"),Ee=o(re=>{v(B);let pe={item:O?null:B,question:z.text,...L,...re},Te=pe.choice==="Other"?"":pe.choice;pe.text=[Te,pe.note?.trim()].filter(Boolean).join(" · "),x(B.key,pe)},"c\
hange"),j=o(()=>{Q?ce(Q):$?ie():(v(null),d(!1))},"next"),te=o(async(re,pe=B)=>{let Te=p.current,Ve=f.get(pe.key);A(!0);try{let Fe=re&&Ve?.image||await t.snap();if(!Te||p.current!==Te)return;if(!Fe){D.
notify({kind:"warning",message:"The game frame could not be captured."});return}let Ce=o(oe=>x(pe.key,{...px,item:pe===Bn?null:pe,question:pe===Bn?Bn.text:z.text,...Ve,image:Fe,pin:oe}),"apply");v(pe),
re?l({image:Fe,pin:Ve?.pin,apply:Ce}):Ce(null)}finally{A(!1)}},"capture"),ae=o(()=>{ce(Bn),n&&!f.get(null)?.image&&te(!1,Bn)},"reportIssue"),ke=o(()=>{x(null,P.current),v(null),C?ie():d(!1)},"cancelIs\
sue"),ye=o(async()=>{await y()&&(v(null),E("question"),d(!1))},"submit");I(()=>{if(!c||!R.current)return;let re=R.current,pe=re.closest(".cs-ip"),Te=re.closest(".cs-b-tx"),Ve=pe.offsetHeight;return kt(
Fe=>{let Ce=pe.offsetHeight-Ve;if(Ve=pe.offsetHeight,!Fe.some(oe=>oe.target===re)){if(Ce<=0)return;let oe=re.getBoundingClientRect(),xe=Te.getBoundingClientRect();if(oe.top-Ce>=xe.bottom||oe.bottom-Ce<=
xe.top)return}re.scrollIntoView?.({block:"nearest"})},re,pe)},[c]);let ne=O||L.choice==="Other"||L.addNote||L.image||C;I(()=>{c&&ne&&!q&&!H&&!X&&_.current?.focus()},[c,ne,q,H,X,B.key]);let Y=$?m("butt\
on",{type:"button",className:"cs-b-link",onClick:ie,children:[a(F,{name:"note",size:14})," Review (",$,")"]}):null;if(!c)return m("div",{className:"cs-pt-footer",children:[m("button",{type:"button",className:"\
cs-b-pm-btn","aria-label":"Playtest",onClick:()=>ce(null),children:[a(F,{name:"checklist",size:14}),"Playtest",T.length?a("span",{className:"cs-pt-badge",children:T.length}):null]}),i?a("span",{className:"\
cs-pt-note",title:i,children:i}):null,a("span",{className:"cs-grow"}),Y,m("button",{type:"button",className:"cs-ip-btn",disabled:q,onClick:ae,children:[a(F,{name:"flag",size:14}),"Report issue"]})]});
let J=o(()=>{T.length?ce(T[0]):b.length?E("list"):d(!1)},"back"),de=o(re=>{x(re.item?.key??null,null),$===1&&ce(re.item??Bn)},"remove");return m("fieldset",{ref:R,className:"cs-pt-panel",disabled:q,"a\
ria-label":"Playtest",children:[m("div",{className:"cs-b-pm-review",children:[a("b",{children:H?"Review feedback":X?"All checks":O?"Report issue":"Playtest"}),H&&r?m("span",{className:"cs-b-bn",children:[
"Build #",r]}):null,!X&&!H&&V>=0?m("span",{className:"cs-pt-progress",children:[V+1," of ",g.length]}):null,a("span",{className:"cs-grow"}),!H&&!X&&b.length?m("button",{type:"button",className:"cs-b-l\
ink",onClick:()=>E("list"),children:["All checks (",b.length,")"]}):null,H?null:Y,a("button",{type:"button",className:"cs-ip-btn","aria-label":"Back to free play",onClick:()=>d(!1),children:a(F,{name:"\
chevron-down",size:14})})]}),H?a(nE,{answers:h,edit:re=>ce(re,!0),remove:de,send:ye,enabled:u,back:J}):X?a(rE,{items:b,choose:re=>ce(re)}):m(Ze,{children:[O?null:m(Ze,{children:[a("div",{className:"cs\
-pt-question",children:z.text}),a("div",{className:"cs-pt-row",children:[...z.replies,"Other"].map((re,pe)=>a("button",{type:"button",className:"cs-b-sugg-chip","aria-pressed":L.choice===re,onClick:()=>Ee(
{choice:re,outcome:re==="Other"?null:pe===0?"works":"issue"}),children:re},re))})]}),ne?m("div",{className:"cs-pt-entry",children:[a(ux,{answer:L}),a("textarea",{ref:_,"aria-label":"Playtest feedback",
maxLength:1e3,placeholder:"What happened?",rows:2,value:L.note??"",onChange:re=>Ee({note:re.target.value,addNote:!0})}),L.image?a("button",{type:"button",className:"cs-ip-btn","aria-label":"Remove fra\
me",onClick:()=>Ee({image:"",pin:null}),children:a(F,{name:"close",size:14})}):null]}):null,m("div",{className:"cs-pt-row",children:[m("button",{type:"button",className:"cs-ip-btn",disabled:!n,onClick:()=>{
te(!0)},children:[a(F,{name:"location",size:14}),L.pin?"Edit pin":"Pinpoint"]}),L.image?null:a("button",{type:"button",className:"cs-ip-btn",disabled:!n,"aria-label":"Attach frame",onClick:()=>{te(!1)},
children:a(F,{name:"device-camera",size:14})}),!ne&&L.choice?m("button",{type:"button",className:"cs-ip-btn",onClick:()=>Ee({addNote:!0}),children:[a(F,{name:"note",size:14}),"Add note"]}):null,a("spa\
n",{className:"cs-grow"}),O?a("button",{type:"button",className:"cs-ip-btn",onClick:ke,children:"Cancel"}):L.text?a("button",{type:"button",className:"cs-ip-btn",onClick:()=>x(B.key,null),children:"Cl\
ear"}):a("button",{type:"button",className:"cs-ip-btn",onClick:j,children:"Skip"}),L.text.trim()?m("button",{type:"button",className:"cs-b-pm-btn go",onClick:j,children:[Q?"Save & next":"Review",a(F,{
name:"arrow-right",size:14})]}):null]})]})]})}o(mx,"PlaytestPanel");var oE=["Left","Up","Down","Right"],sE=["A","B","Start","Select"];function iE(e,t){let n=new Map(Object.entries(e??{}).filter(([,l])=>typeof l=="string"&&l.trim()).map(([l,c])=>[l.toLowerCase().trim(),
c.trim().charAt(0).toUpperCase()+c.trim().slice(1)])),r=o(l=>n.get(l.toLowerCase()),"action"),s=new Map;for(let l of oE){if(!t[l].length)continue;let c=r(l)||r("D-pad");s.has(c)||s.set(c,[]),s.get(c).
push(l)}return[...[...s].flatMap(([l,c])=>c.every(p=>t[p].join()===ii[p].join())?{label:l,button:c.length===4?"D-pad":c.join(" / "),keys:[0,1].map(p=>c.map(u=>t[u][p])),pad:c.length===4}:c.map(p=>({label:l,
button:p,keys:[t[p]]}))),...sE.filter(l=>t[l].length).map(l=>({button:l.length===1?l+" button":l,label:r(l),keys:[t[l]]}))]}o(iE,"rows");function fx({controls:e,bindings:t=ii,frameRef:n,active:r,stacked:s}){
let[i,l]=N([]);return I(()=>{if(!r){l([]);return}let c=o(d=>{if(!n.current||d.source!==n.current.contentWindow)return;let p=d.data;p?.cs===Kt.KEYS&&Array.isArray(p.keys)&&l(p.keys.slice(0,12)),p?.cs===
Kt.LISTENING&&l([])},"listen");return window.addEventListener("message",c),()=>window.removeEventListener("message",c)},[r,n]),a("aside",{className:s?"cs-pc stacked":"cs-pc","aria-label":"PC controls",
children:m("div",{className:"cs-pc-inner",children:[m("div",{className:"cs-pc-heading",children:[a(F,{name:"record-keys",size:16}),"PC controls"]}),iE(e,t).map(({label:c,button:d,keys:p,pad:u})=>m("di\
v",{className:"cs-pc-row",children:[m("div",{className:"cs-pc-name",children:[s?d:c||d,!s&&c&&c!==d?a("span",{children:d}):null]}),a("div",{className:"cs-pc-caps",children:p.map(h=>a("div",{className:u?
"cs-pc-pad":"",children:h.map(f=>a("kbd",{className:r&&i.includes(f)?"held":"",children:f},f))},h[0]))}),s&&c&&c!==d?a("div",{className:"cs-pc-action",children:c}):null]},d))]})})}o(fx,"PcControls");var bx="inlinePlayer",hx={view:"screen",scale:"fit",finish:"",panel:!1},Fp=he(null);function xx(e){let t={...hx,...e&&typeof e=="object"?e:{}};return{view:t.view==="device"?"device":"screen",scale:zr.
includes(t.scale)?t.scale:"fit",finish:/^[a-z0-9-]{1,40}$/.test(String(t.finish))?t.finish:hx.finish,panel:t.panel===!0}}o(xx,"clean");var gx=o(e=>Fp.get()??xx(e.storage.get(bx,null)),"current");function Ol(e){
let t=se(Fp)??gx(e),n=Pe(r=>{let s=xx({...gx(e),...r});e.storage.set(bx,s),Fp.set(s)},[]);return[t,n]}o(Ol,"usePlayerPrefs");async function aE({game:e,stored:t,image:n,text:r,canUseBackend:s}){if(!t||!s())return;let{path:i,failure:l}=await jr(e,n);s()&&(i?cl(t,[{key:i,path:i,name:"this frame"}],r):(Xo(t,r),D.notify({kind:"w\
arning",message:`The screenshot was not saved: ${l}`})))}o(aE,"attachFrame");async function yx({bridge:e,game:t,stored:n,canUseBackend:r}){r()&&await aE({game:t,stored:n,canUseBackend:r,image:await e.
snap(),text:`About what ${t.title} shows here: `})}o(yx,"askAboutMoment");var lE=300,cE=220,wx=176,jp=16,dE=40,pE=760,uE=.74;function mE(e,t,n){let[r,s]=N({width:0,height:Vt});return fe(()=>{let i=e.current,l=i?.parentElement,c=i?.closest(".cs-b-tx"),d=i?.querySelector(".cs\
-ip-body");if(!l||!c||!d)return;let p=o(()=>{let h=Math.round(window.innerHeight*(t?.38:uE));if(t&&n==="screen"){let f=i.offsetHeight-d.offsetHeight,b=Math.max(0,l.getBoundingClientRect().bottom-i.getBoundingClientRect().
bottom),g=c.clientHeight-b-f-2*jp-dE,x=Math.min(h,3*Vt);h=Math.max(x,Math.min(g,4*Vt))}s({width:i.clientWidth,height:h})},"measure"),u=kt(p,i,l,c);return window.addEventListener("resize",p),p(),()=>{u?.(),
window.removeEventListener("resize",p)}},[t,n]),r}o(mE,"useRoom");function fE(e){let[t,n]=N(!1);return I(()=>{let r=o(()=>n(!!e.current&&document.fullscreenElement===e.current),"change");return document.
addEventListener("fullscreenchange",r),()=>document.removeEventListener("fullscreenchange",r)},[]),t}o(fE,"useFullScreen");function Ss({ctx:e,game:t,stored:n,note:r,report:s,build:i,onSend:l,onClose:c,
onFrame:d}){let p=`build:${t.id}`,u=se(jt),h=u===p,f=ze(Ca);I(()=>{(u===null||u==="page")&&zt(p)},[u,p]),I(()=>()=>wn(p),[p]);let[b,g]=N(0),[x,y]=Ol(e),S=f(),w=ze(Pi)&&S,{key:E,canUseBackend:k}=ze(Fr),
{player:v,opened:C}=As({scope:"build",id:t.id,reload:b,game:t,queryFn:Na(t.id,f),enabled:h,canRequest:S,followBuild:!0,target:E}),M=G(null),P=G(null),K=Pe(We=>{P.current=We,d(We)},[d]),A=G(null),_=`${C}\
:${v.data?.buildId??v.data?.romSha256}`,R=h&&v.data?.url?`${_}:${v.data.url}`:null,T=G([]);I(()=>{let We=T.current.filter(qe=>qe.frame===P.current);if(T.current=w?[]:We,w)for(let qe of We)qe.submit()},
[R,w]);let[B,O]=N(null),L=B&&B.frame===R&&h?B:null,z=br({ctx:e,frameKey:R,frameRef:P,scopeRef:M,visible:h&&!L}),H=Wb(z),{aside:X}=ze(_r),[V,Q]=N(()=>!X&&x.panel),[$,q]=N(!1),le=V&&!L&&!H.active,ce=mE(
M,le,x.view),ie=fE(A),Ee=!!X&&!H.active&&!V,j=ce.width<(H.active?pE:wx+320+2*jp),te=Gp(E,t.id,n,i?.n,v.data?.buildId??v.data?.romSha256),ae=G(x.panel);I(()=>{ae.current!==x.panel&&(ae.current=x.panel,
Q(x.panel))},[x.panel]),I(()=>O(null),[R,te]),I(()=>{if(!H.active)return;let We=o(qe=>{qe.key==="Escape"&&!qe.target?.closest?.("textarea, input")&&H.cancel()},"escape");return window.addEventListener(
"keydown",We),()=>window.removeEventListener("keydown",We)},[H.active]);let ke=v.data?.skins??[],ye=G(null),ne=o(We=>ke.some(qe=>qe.id===We),"has"),Y=ye.current?.frame===R?ye.current.id:null,J=ne(x.finish)?
x.finish:Y??v.data?.skin??"";ne(J)&&(ye.current={frame:R,id:J});let de=ue(()=>`view=${x.view}&color=${J}`,[R]),re=!!v.data?.url&&z.frame.ready,pe=o(()=>{z.send(st.VIEW,{view:x.view}),z.send(st.FINISH,
{id:J})},"sync");I(()=>{re&&pe()},[re,x.view,J]);let Te=j?0:Ee?cE:H.active?lE:wx,Ve=ie?{width:screen.width,height:screen.height}:{width:Math.max(160,ce.width-Te-2*jp),height:Math.max(Vt,ce.height)},Fe=Yb(
x.view,x.scale,Ve);I(()=>{Ee&&M.current?.scrollIntoView?.({block:"end"})},[Ee,Fe.height]);let Ce={onAsk:o(()=>{yx({bridge:z,game:t,stored:n,canUseBackend:k})},"onAsk"),onAnnotate:H.start,onShot:o(()=>z.
press("screenshot"),"onShot")},oe=o(async()=>{let We=P.current;if(We){q(!0);try{await $b({bridge:z,build:i?.n??null,game:t,notes:H.notes,stored:n,canUseBackend:k,sameFrame:o(()=>P.current===We,"sameFr\
ame"),defer:o(qe=>T.current.push({frame:We,submit:qe}),"defer")})}finally{q(!1)}}},"done"),xe=a(fx,{controls:t.card?.controls,bindings:z.frame.buttons,frameRef:P,active:re&&!L&&!z.frame.paused,stacked:le&&
!j},_),De=H.active?a(Jb,{annotate:H,layout:j?"tabs":"side"}):Ee?m("div",{className:"cs-ip-aside",children:[xe,X]}):xe,Ae=v.data?.url&&a(mx,{bridge:z,build:i?.n,canUseBackend:k,ctx:e,enabled:w&&re,frameRef:P,
game:t,note:r,onSend:l,open:V,ready:re,report:s,sessionKey:te,setOpen:Q,onPin:o(We=>O({...We,frame:R}),"onPin")},te),me=H.active?a(Vb,{busy:$,count:H.marks.length,onCancel:H.cancel,onDone:o(()=>{oe()},
"onDone"),title:t.title}):a(Qb,{...Ce,fits:Fe.fits,finish:J,frame:z.frame,build:i?.n,onClose:c,onFull:o(()=>{A.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onMore:o(We=>We==="restart"?z.
press("restart"):z.press("record-video"),"onMore"),prefs:x,ready:re,setPrefs:y,skins:ke,title:t.title}),$e=h?m("div",{className:L?"cs-ip-stage marking":"cs-ip-stage",children:[a(Gr,{game:t,onRefresh:o(
()=>g(We=>We+1),"onRefresh"),player:v,refreshing:v.isFetching}),a("div",{className:"cs-ip-screen","data-view":x.view,inert:L?!0:void 0,ref:A,children:a("div",{className:"cs-ip-fit",style:{width:`${Fe.
width}px`,height:`${Fe.height}px`},children:a(Lr,{ctx:e,frameKey:_,frameRef:K,game:t,player:v,query:de,ready:re,visible:!0})})}),L?a(dx,{capture:L,cancel:o(()=>O(null),"cancel")}):null]}):a(ks,{onBring:o(
()=>zt(p),"onBring"),where:"Playing beside the chat"});return m("div",{"aria-label":`Play ${t.title}`,className:`cs-ip${j?" narrow":""}${le?" testing":""}`,ref:M,children:[L?null:me,m("div",{className:"\
cs-ip-body",children:[$e,j?null:De]}),j?De:null,a("div",{hidden:!!(L||H.active||!h),children:Ae})]})}o(Ss,"InlinePlayer");var hE=new Set(["project_create","project_create_blank","project_select"]);function vx(e,t){if(e?.projectRoot)return e.projectRoot;for(let n of t)for(let r of n.kind==="tools"?n.tools:[])if(hE.has(ct(
r.name))&&r.info?.projectRoot)return r.info.projectRoot;return null}o(vx,"rootOf");var Gl=/\s*\((recommended|suggested)\)\s*$/i;function gE({stored:e,item:t}){let n=t.payload??{},r=Array.isArray(n.questions)&&n.questions.length?n.questions:[{qid:"q0",question:n.question??"",choices:n.
choices??[]}],[s,i]=N({}),[l,c]=N({}),[d,p]=N(!1),u=r.every(g=>s[g.qid]),h=o((g,x)=>i(y=>({...y,[g]:x})),"pick"),f=G(null);I(()=>{let g=o(x=>{let y=x.target;if(x.metaKey||x.ctrlKey||x.altKey||y&&/^(INPUT|TEXTAREA|SELECT)$/.
test(y.tagName??"")||y?.isContentEditable)return;let S=Number(x.key),w=r.find(k=>!s[k.qid])??r[r.length-1],E=Array.isArray(w?.choices)?w.choices:[];S>=1&&S<=E.length&&(x.preventDefault(),h(w.qid,E[S-1]))},
"onKey");return window.addEventListener("keydown",g),()=>window.removeEventListener("keydown",g)},[s]);let b=o(async()=>{p(!0);try{await ip(e,t,s)}finally{p(!1)}},"send");return m("div",{className:"cs\
-b-qs",ref:f,children:[...r.map((g,x)=>m("div",{className:"cs-b-q",children:[m("p",{className:"cs-b-qt",children:[r.length>1?a("span",{className:"cs-faint",children:`${x+1} of ${r.length} · `}):null,
g.question]}),a("div",{className:"cs-b-choices",children:(Array.isArray(g.choices)?g.choices:[]).map((y,S)=>{let w=Gl.test(y),E=y.replace(Gl,"");return m("button",{"aria-pressed":s[g.qid]===y,className:"\
cs-b-choice",onClick:o(()=>h(g.qid,y),"onClick"),type:"button",children:[a("kbd",{children:S+1}),a("span",{className:"cs-grow",children:E}),w?a("span",{className:"cs-b-sugg",children:"Suggested"}):null]},
y)})}),a("input",{"aria-label":"Your own answer",className:"cs-b-own",onChange:o(y=>{let S=y.target.value;c(w=>({...w,[g.qid]:S})),h(g.qid,S.trim()?S:void 0)},"onChange"),placeholder:"Or type your own\
 answer",value:l[g.qid]??""})]},g.qid)),m("div",{className:"cs-row",children:[a(U,{disabled:!u||d,onClick:o(()=>{b()},"onClick"),size:"sm",variant:"outline",children:d?"Sending…":"Send answer"}),a("\
span",{className:"cs-faint cs-grow",children:`${we} is waiting for you`}),a(U,{onClick:o(()=>An(e),"onClick"),size:"sm",variant:"ghost",children:"Answer in full chat"})]})]})}o(gE,"BuildQuestions");function kx({
stored:e,item:t}){let n=t.payload??{},r=t.kind==="approval",s=(Array.isArray(n.choices)&&n.choices.length?n.choices:["once","deny"]).filter(i=>fi[i]);return m("div",{className:`cs-b-card ${r?"warn":"a\
sk"}`,"data-prompt":"open",children:[m("div",{className:"cs-row",children:[a(F,{name:r?"shield":"comment-discussion",size:14}),a("b",{children:r?`${we} needs your OK`:`${we} is asking`})]}),r?a("p",{className:"\
cs-small",children:n.description||n.tool_name||"A protected action"}):null,r&&n.command?a("pre",{className:"cs-b-cmd",children:n.command}):null,r?m("div",{className:"cs-row",children:[...s.map(i=>a(U,
{onClick:o(()=>{ip(e,t,i)},"onClick"),size:"sm",variant:i==="deny"?"ghost":"outline",children:fi[i]},i)),a("span",{className:"cs-grow"}),a(U,{onClick:o(()=>An(e),"onClick"),size:"sm",variant:"ghost",children:"\
Answer in full chat"})]}):a(gE,{item:t,stored:e})]})}o(kx,"BuildPromptCard");function Ax({chat:e,onStop:t}){let n=tn(!!e?.busy);if(!e?.busy)return null;let r=n-(e.lastEventAt??n),s=[...e.items].reverse().find(h=>h.kind==="tools"&&h.tools.some(f=>f.state==="running")),i=s?[...s.
tools].reverse().find(h=>h.state==="running"):null,l=e.waiting||e.items.some(h=>(h.kind==="clarify"||h.kind==="approval")&&!h.answered),c=i&&/rom_build|web_build|toolchain_prepare|emulator_step|emulator_replay|flash/.
test(i.name),d="",p,u=null;return l?(d="wait",p=`${we} is waiting for your answer`):(e.unreachable??0)>=3?(d="warn",p="Reconnecting to Hermes…",u="The work carries on; this page catches up when it r\
econnects."):(p=i?`${we} is ${Rt(i)[0].replace(/^./,h=>h.toLowerCase())}`:e.activity==="writing"?`${we} is writing`:e.activity==="compacting"?`${we} is tidying up the conversation`:e.activity==="prepa\
ring"?`${we} is getting the next step ready`:`${we} is thinking`,r>=(c?6e5:18e4)?(d="stuck",p=`${we} has been quiet for ${Math.floor(r/6e4)} minutes`,u="It may be stuck. Look in the full chat, or stop\
 it."):r>=45e3?u=c?`Nothing new for ${Math.round(r/1e3)}s. That is normal for this step.`:`Nothing new for ${Math.round(r/1e3)}s. Still working.`:u=r<3e3?"just now":`last update ${Math.round(r/1e3)}s \
ago`),!d&&r<45e3&&e.items.length?null:m("div",{"aria-live":"polite",className:`cs-b-status ${d}`,role:"status",children:[a("span",{className:d==="wait"?"cs-b-pulse wait":d==="stuck"||d==="warn"?"cs-b-\
pulse off":"cs-b-pulse"}),a("b",{children:p}),u?a("span",{className:"cs-faint",children:u}):null,a("span",{className:"cs-grow"}),e.turnStartedAt?a("span",{className:"cs-b-dur",children:gi(n-e.turnStartedAt)}):
null,d==="stuck"&&e.stored?a(U,{onClick:o(()=>An(e.stored),"onClick"),size:"sm",variant:"ghost",children:"Open full chat"}):null,d==="stuck"?a(U,{onClick:t,size:"sm",variant:"outline",children:"Stop"}):
null]})}o(Ax,"BuildStatus");var bE=".cs-b-user, .cs-b-her > *, .cs-b-bc > *";function Sx(e){let{top:t,bottom:n}=e.getBoundingClientRect(),r=[...e.querySelectorAll("[data-turn]")],s=r.findIndex(u=>u.getBoundingClientRect().bottom>t),i=r.slice(Math.max(s,0),s+2).flatMap(u=>[...u.
querySelectorAll(bE)]),l=i.map(u=>u.getBoundingClientRect()),c=l.findIndex(u=>u.top>=t&&u.top<n),d=l.findLastIndex(u=>u.top<t&&u.bottom>t),p=s===-1?null:i[c]??i[d]??r[s];return p?{node:p,offset:p.getBoundingClientRect().
top-t}:null}o(Sx,"readingPlace");var Ll=new Map;function Ex(e,t,n){let{top:r}=t.getBoundingClientRect(),s=n?null:[...t.querySelectorAll("[data-turn]")].find(i=>i.getBoundingClientRect().bottom>r);e&&s?
Ll.set(e,{turn:s.dataset.turn,into:r-s.getBoundingClientRect().top}):Ll.delete(e)}o(Ex,"keepPlace");function zp(e,t,n){let r=t.findIndex(s=>s.key===Ll.get(e)?.turn);return r===-1?null:Math.max(n,t.length-
r)}o(zp,"placeLimit");function Kx(e,t){let n=Ll.get(e),r=n&&[...t.querySelectorAll("[data-turn]")].find(s=>s.dataset.turn===n.turn);if(r){let s=r.getBoundingClientRect();t.scrollTop+=s.top-t.getBoundingClientRect().
top+Math.min(n.into,Math.max(0,s.bottom-s.top-64))}}o(Kx,"returnToPlace");function Cx(e,t=Date.now()){return e?.length===1&&!!e[0].submission&&t-e[0].at<1e3}o(Cx,"firstSend");function Nx(e){for(let t of e?.
getAnimations?.({subtree:!0})??[])t.animationName==="cs-b-in"&&t.finish()}o(Nx,"settleEntries");var xE={added:"+",changed:"~",removed:"−"};function Bx(e,t,n){let r=e.asset?.replace(/^file:\/\//,""),s=r&&(cs(r)?r:ds(t,r));return s?{path:s,version:n,kind:Vn(s),step:e.text}:null}o(Bx,"changeImage");
function Rx(e,t){let n=vl(e,t).filter(u=>u.kind!=="Image"||/cover\.png$/i.test(u.path)),s=(e.report?.changes??[]).map(u=>({...u,image:Bx(u,t,e.reportAt?`reply:${e.reportAt}`:"card")})),i=s.find(u=>u.kind!==
"removed"&&Sp.test(u.image?.path??""))?.image.path??e.assets.find(u=>!u.looked&&u.kind!=="Playtest frame")?.path??null,l=[...new Set([...s.filter(u=>u.kind==="changed"&&u.image).map(u=>u.image.path),...n.
map(u=>u.path)])].slice(0,2),c=e.report&&e.end?.at?`reply:${e.end.at}`:"card",d=[...new Set([i,...n.map(u=>u.path)])].filter(u=>u&&!s.some(h=>h.image?.path===u)).slice(0,6);return{changes:[...s,...d.map(
u=>({kind:"changed",text:ht(u),unlisted:!0,image:Bx({asset:u,text:ht(u)},t,c)}))],edited:l,primary:i}}o(Rx,"buildCardArt");function yE({path:e,from:t,to:n,actions:r,alone:s=!1,onOpen:i,onSend:l}){let c=t?
`reply:${t}`:null,d=n?`reply:${n}`:null,p=wr(t?e:null,c),u=wr(e,d),h=ze(Ut),[f,b]=N(null),g=p.state==="ok"&&p.asset.earlier;if(u.state!=="ok"||!g&&!s)return null;let x=u.asset.sprite?.name||u.asset.name,
y=o(async()=>{b("busy");try{let E=await Oe(km,{path:e,root:h,version:p.asset.versionId},2e4);if(!E?.ok)throw new Error(E?.error??"It could not be put back.");Oa(e,E.path),b("undone")}catch(E){b(null),
D.notify({kind:"error",message:`Could not undo ${x}: ${be(E).message}`})}},"undo"),S=o((E,k,v)=>a("button",{"aria-label":g?`Look closer at ${k.toLowerCase()} version of ${x}`:`Look closer at ${x}`,className:v?
"cs-b-ba-side now":"cs-b-ba-side",onClick:o(C=>i?.({path:e,version:v?d:c,kind:Vn(e),step:k},C.currentTarget),"onClick"),type:"button",children:a(Cr,{loaded:E})}),"side"),w=g&&r&&f!=="kept";return m("d\
iv",{className:"cs-b-ba",children:[m("div",{className:"cs-b-ba-pair",children:[g?S(p.asset,"Before",!1):null,g?a("span",{"aria-hidden":!0,className:"cs-b-ba-arrow",children:"→"}):null,S(u.asset,g?"A\
fter":x,!0),g?null:a("span",{className:"cs-b-ba-cap",children:x}),w&&f!=="undone"?a(U,{disabled:f==="busy",onClick:o(()=>b("kept"),"onClick"),size:"sm",variant:"outline",children:"Keep"}):null,w&&f!==
"undone"?a(U,{disabled:f==="busy",onClick:o(()=>{y()},"onClick"),size:"sm",variant:"outline",children:f==="busy"?"Undoing…":"Undo"}):null]}),w&&f==="undone"?m("div",{className:"cs-row",children:[a("\
span",{className:"cs-small cs-grow",children:`Put back the earlier ${x}. Rebuild to see it in the game.`}),a(U,{onClick:o(()=>l?.(`I put back the earlier version of ${ht(e)}. Please build the game aga\
in.`),"onClick"),size:"sm",children:"Rebuild"})]}):null]})}o(yE,"BeforeAfter");function Mx({change:e,onOpen:t}){return m("li",{"data-kind":e.kind,children:[a("span",{"aria-hidden":!0,className:"cs-b-b\
c-mark",children:xE[e.kind]??"~"}),e.image?a(vi,{asset:e.image,onOpen:t,size:"xs"}):null,a("span",{children:e.text})]})}o(Mx,"ChangeRow");function wE({change:e,onOpen:t}){let{state:n}=wr(e.image.path,
e.image.version);return n==="none"?null:a(Mx,{change:e,onOpen:t})}o(wE,"UnlistedRow");function vE({changes:e,onOpen:t}){return a("ul",{className:"cs-b-bc-changes",children:e.map((n,r)=>a(n.unlisted?wE:
Mx,{change:n,onOpen:t},r))})}o(vE,"ChangeList");function Px({icon:e,tone:t}){return a("span",{className:t?`cs-b-bc-ico ${t}`:"cs-b-bc-ico",children:a(F,{name:e,size:13})})}o(Px,"Mark");function Up({icon:e,
tone:t,lines:n,one:r=!1}){return a("ul",{className:r?"cs-b-bc-lines one":"cs-b-bc-lines",children:n.map((s,i)=>m("li",{children:[a(Px,{icon:e,tone:t}),a("span",{children:s})]},i))})}o(Up,"Lines");function Es({
heading:e,wide:t=!1,children:n}){return m("div",{className:t?"cs-b-bc-wide":void 0,children:[a("span",{className:"cs-eyebrow",children:e}),n]})}o(Es,"Section");function Tx({art:e,primary:t,replay:n,play:r,
build:s,parts:i,report:l,at:c,isLast:d,line:p=!1,chatBusy:u,onOpenAsset:h,onSend:f,playLabel:b}){let[g,x]=N(!1),y=s?.state==="failed",{changes:S,edited:w}=e,{tested:E,failed:k,untested:v}=mh(l),C=l?.notes??
[],M=l?.difficulty,P=i.unfinished,K=y?`Build #${s.n} didn’t finish`:l?.title??s?.title??(t?ht(t):"Done"),A=l?.summary,_=[...new Set([t,...w])].filter(Boolean),R=[[E.length,"check","ok","play-tested"],
[k.length,"close","bad","failed"],[v.length,"circle-large",null,"not tested"],[C.length,"warning","warn",C.length===1?"note":"notes"]].filter(([L])=>L),T=A||S.length||R.length||M||P||n,B=_.map(L=>a(yE,
{actions:d&&!u,alone:!s&&L===t,from:i.startedAt,onOpen:h,onSend:f,path:L,to:i.endedAt},L)),O=p&&!y;return m("div",{className:y?"cs-b-bc bad":O?"cs-b-bc line":"cs-b-bc","data-build":s?.n??void 0,children:[
y?null:r,...O?B:[],m("div",{className:"cs-b-bc-info",children:[a("b",{className:"cs-b-bc-title",title:O?K:void 0,children:K}),y?null:m("div",{className:"cs-b-bc-meta",children:[a("span",{children:[s?`\
Build #${s.n}`:null,c?os(c):null].filter(Boolean).join(" · ")}),s?.state==="unknown"?a("span",{children:"Outcome unknown"}):null,P?a("span",{className:"cs-b-bc-unfinished",children:"Unfinished"}):null,
b]}),y&&i.buildFailed?a("pre",{className:"cs-b-cmd",children:i.buildFailed}):null,r&&i.note?a("p",{className:"cs-b-bc-note",children:i.note}):null,...O?[]:B,R.length?a("ul",{className:"cs-b-bc-counts",
children:R.map(([L,z,H,X])=>m("li",{children:[a(Px,{icon:z,tone:H}),a("b",{children:L}),a("span",{children:X})]},X))}):null,y&&d&&!u?a("div",{className:"cs-row",children:a(U,{onClick:o(()=>f?.("The bu\
ild failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${we} to fix it`})}):null,T?m("button",{"aria-expanded":g,className:"cs-b-link cs-b-bc-more",onClick:o(
()=>x(!g),"onClick"),type:"button",children:["Details",a(F,{name:g?"chevron-down":"chevron-right",size:11})]}):null]}),g?m("div",{className:"cs-b-bc-details",children:[A?a("p",{className:"cs-b-bc-sum \
cs-b-bc-wide",children:A}):null,P?m("div",{className:"cs-b-bc-unfinished-why cs-b-bc-wide",children:[a("span",{className:"cs-eyebrow",children:"Unfinished"}),...[P.reason,P.notCurrent,...P.notVerified].
filter(Boolean).map((L,z)=>a("p",{children:L},z))]}):null,S.length?a(Es,{heading:S.every(L=>L.kind==="added")?"Made":"Changed",wide:!0,children:a(vE,{changes:S,onOpen:h})}):null,n?a("div",{className:"\
cs-b-bc-wide",children:n}):null,E.length?a(Es,{heading:"Play-tested",wide:!0,children:a(Up,{icon:"check",lines:E,tone:"ok"})}):null,k.length?a(Es,{heading:"Failed",wide:!0,children:a(Up,{icon:"close",
lines:k,tone:"bad"})}):null,v.length?a(Es,{heading:"Not tested",children:a(Up,{icon:"circle-large",lines:v,one:!0})}):null,C.length?a(Es,{heading:"You might notice",children:C.map((L,z)=>a("p",{children:L},
z))}):null,M?a(Es,{heading:"Difficulty",children:a("p",{children:M})}):null]}):null]})}o(Tx,"BuildCard");function _x({stored:e,suggestions:t}){return!e||!t?.length?null:a("div",{className:"cs-b-next-s\
teps",children:t.map(n=>a("button",{className:"cs-b-sugg-chip",onClick:o(()=>Xo(e,n),"onClick"),type:"button",children:n},n))})}o(_x,"NextSteps");function Ix({frames:e,onOpen:t}){let[n,r]=N(0),[s,i]=N(!1),l=Math.min(n,e.length-1),c=e[l],{state:d}=Ct(c.path,c.version),p=l===e.length-1;return I(()=>{if(!s||d==="loading")return;if(d==="none"){i(!1);
return}let u=setTimeout(()=>{l+1<e.length?r(l+1):i(!1)},350);return()=>clearTimeout(u)},[s,l,e.length,d]),m("div",{className:"cs-b-replay",children:[a(vi,{asset:c,onOpen:t,size:"lg"}),m("div",{className:"\
cs-col",children:[a("b",{children:"Playtest"}),d==="none"?a("span",{className:"cs-faint cs-small",children:"Frame unavailable"}):null,e.length>1?m("div",{className:"cs-col",children:[a("span",{className:"\
cs-faint cs-small",children:`Frame ${l+1} of ${e.length}`}),a("input",{"aria-label":"Playtest frame",max:e.length,min:1,onChange:o(u=>{i(!1),r(Number(u.target.value)-1)},"onChange"),type:"range",value:l+
1}),m("button",{className:"cs-b-link",onClick:o(()=>{!s&&p&&r(0),i(!s)},"onClick"),type:"button",children:[a(F,{name:s?"debug-pause":"play",size:12}),s?"Pause":l>0&&!p?"Resume":"Replay frames"]})]}):null]})]})}
o(Ix,"FrameReplay");function Dx({helper:e,now:t}){let n=Xn(e,t),r=Hg(e),s=[e.model?["Model",it(e.model).name]:null,n!=null?[e.status==="working"?"Running":"Took",Ir(n)]:null].filter(Boolean);return m("div",{className:"cs\
-b-hp-card",role:"tooltip",children:[a("span",{className:"cs-b-hp-title",children:e.title}),s.length?a("dl",{children:s.flatMap(([i,l])=>[a("dt",{children:i},`t${i}`),a("dd",{children:l},`d${i}`)])}):
null,r.length?a("pre",{children:r.join(`
`)}):null]})}o(Dx,"HelperCard");function Fl({helper:e,now:t,selected:n=!1,onOpen:r=null,card:s=!0,title:i=e.title,line:l=$g(e),time:c=null}){let[d,p]=N(!1),u=Cl[e.status];return m("div",{className:"cs-b-hp-item",onMouseEnter:o(()=>p(
!0),"onMouseEnter"),onMouseLeave:o(()=>p(!1),"onMouseLeave"),children:[m("button",{"aria-pressed":n,className:"cs-b-hp-row",onBlur:o(()=>p(!1),"onBlur"),disabled:!r,onClick:r??void 0,onFocus:o(()=>p(!0),
"onFocus"),type:"button",children:[a(xo,{model:e.model,status:e.status}),m("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:i}),l?a("span",{className:"cs-b-hp-li\
ne",children:l}):null]}),u?a("span",{className:"cs-b-hp-word","data-status":e.status,children:u}):null,a("span",{className:"cs-b-hp-time",children:c??Ir(Xn(e,t))}),a("span",{className:"cs-b-hp-chev",children:a(
F,{name:"chevron-right",size:12})})]}),d&&s?a(Dx,{helper:e,now:t}):null]})}o(Fl,"HelperRow");function kE({helpers:e}){let t=o(s=>e.filter(i=>i.status===s).length,"count"),n=t("working"),r=[[t("done"),"finished"],[t("failed"),"failed"],[t("stopped"),"stopped"]].filter(([s])=>s).map(([s,i])=>`${s}\
 ${i}`).join(" · ");return a("span",{className:"cs-b-hp-sum",children:n?m("span",{children:[a("b",{children:`${n} working`}),r?` · ${r}`:""]}):r})}o(kE,"Summary");function Ox({helpers:e,stored:t,picked:n=null}){
let[r,s]=N(!1),i=e.some(d=>d.status==="working"),l=tn(i),c=e.map(d=>a(Fl,{helper:d,now:l,onOpen:o(()=>Va(t,d),"onOpen"),selected:d===n},d.key));return m("div",{className:"cs-b-hp-group","data-settled":i?
void 0:"true",children:e.length===1?c:[m("button",{"aria-expanded":r,className:"cs-b-hp-head",onClick:o(()=>s(!r),"onClick"),type:"button",children:[a("span",{className:"cs-b-hp-stack",children:e.map(
d=>a(xo,{model:d.model,status:d.status},d.key))}),m("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:`${e.length} helpers`}),a(kE,{helpers:e})]}),a("span",{className:"\
cs-b-hp-time",children:Ir(Yg(e,l))}),a("span",{className:"cs-b-hp-chev",children:a(F,{name:r?"chevron-up":"chevron-down",size:12})})]},"head"),...r?c:[]]})}o(Ox,"HelperGroup");function Gx({notice:e,at:t,stored:n}){let s=`${e.count>1?"Helpers finished":"Helper finished"}${e.title?`: ${e.title}`:""}`;return a("div",{className:"cs-b-hp-group cs-b-hp-notice",children:a(Fl,{card:!1,
helper:{model:e.helper?.model??null,status:e.outcome,title:s,tail:[]},line:e.line??"",now:0,onOpen:e.helper&&n?()=>Va(n,e.helper):null,time:os(t),title:s})})}o(Gx,"HelperNotice");function Lx({helpers:e,stored:t}){let[n,r]=N(!1),s=e.map(l=>l.id).filter(Boolean),i=o(async()=>{r(!0);try{await el(t,s)}finally{r(!1)}},"stop");return m("div",{className:"cs-b-hp-wait",children:[a("i",
{className:"cs-b-spin"}),a("span",{children:`Waiting on ${e.length} ${e.length===1?"helper":"helpers"}`}),s.length?a(U,{disabled:n,onClick:o(()=>{i()},"onClick"),size:"sm",variant:"outline",children:"\
Stop"}):null]})}o(Lx,"HelperWaiting");var AE="800px 0px",Fx=new WeakMap;function SE(e,t){let n=e.closest(".cs-b-tx"),r=Fx.get(n);if(!r){let s=new Map;r={targets:s,observer:new IntersectionObserver(i=>{for(let l of i)l.isIntersecting&&s.get(
l.target)?.()},{root:n,rootMargin:AE})},Fx.set(n,r)}return r.targets.set(e,t),r.observer.observe(e),()=>{r.targets.delete(e),r.observer.unobserve(e)}}o(SE,"whenNear");function jx(){let e=G(null),[t,n]=N(
typeof IntersectionObserver!="function");return I(()=>t||!e.current?void 0:SE(e.current,()=>n(!0)),[t]),[e,t]}o(jx,"useNearView");var EE=o(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===!1,"moves");function zx(e){let[t,n]=N({shown:e,moved:!1,closing:!1});return t.shown!==e&&n({shown:e,moved:!0,closing:!e&&
EE()}),{drawn:e||t.closing,moved:t.moved,onTransitionEnd:o(r=>{r.target===r.currentTarget&&n(s=>({...s,closing:!1}))},"onTransitionEnd")}}o(zx,"useFoldBody");var jl="cs-b-fold";function KE({text:e}){let t=G(null),[n,r]=N(!1),[s,i]=N(!1),l=G(""),c=o(()=>i(t.current.scrollHeight>2*parseFloat(window.getComputedStyle(t.current).lineHeight)),"measure");fe(()=>{
(!s||!e.startsWith(l.current))&&c(),l.current=e},[e]),fe(()=>kt(c,t.current),[]);let d=o(()=>{t.current.dispatchEvent(new window.CustomEvent(jl,{bubbles:!0,detail:{closing:n}})),r(!n)},"flip");return a(
"span",{...s?{"aria-expanded":n,onClick:o(()=>{window.getSelection().isCollapsed&&d()},"onClick"),onKeyDown:o(h=>{(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),d())},"onKeyDown"),role:"button",tabIndex:0}:
{},className:"cs-b-said-text","data-open":n?"true":"false",ref:t,children:e})}o(KE,"Thought");function zl({item:e,thought:t,root:n,onOpenAsset:r}){return a("div",{className:t?"cs-b-tool cs-b-thought":
"cs-b-tool cs-b-note",children:m("div",{className:"cs-b-tool-line cs-b-said",children:[a("span",{className:"cs-b-ico",children:a(F,{name:t?"thinking":"comment",size:12})}),t?a(KE,{text:e.text.trim()}):
a(Yt,{featuredPaths:[],item:e,onOpenAsset:r,root:n})]})})}o(zl,"Said");function CE({item:e}){let t=e.answers??(e.answered&&e.answered!=="answered"&&e.answered!=="answered elsewhere"?[e.answered]:[]);return m(
"div",{className:"cs-b-tool","data-state":"done",children:[m("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:a(F,{name:"check",size:12})}),a("span",{className:"cs-b\
-tool-name",children:e.kind==="approval"?"You answered an approval":"You answered"})]}),t.length?a("div",{className:"cs-b-chips",children:t.map((n,r)=>a("span",{className:"cs-b-chip",children:String(n).
replace(Gl,"")},r))}):null]})}o(CE,"Answered");function vo({at:e,since:t,children:n}){return m("div",{className:"cs-b-tr",children:[a("span",{className:"cs-b-tr-at",children:e&&t?gi(e-t):""}),n]})}o(vo,
"TraceRow");function NE({assets:e}){let t=e.slice(-4);return a("span",{"aria-hidden":!0,className:"cs-b-stack",children:t.map(n=>a("span",{className:"cs-b-stack-i",children:a(ms,{asset:n})},`${n.path}\
#${n.version}`))})}o(NE,"AssetStack");function _i({parts:e,live:t,startedAt:n,endedAt:r,status:s,root:i,onOpenAsset:l,foldKey:c=null,folded:d=!1}){let p=ma(),[u,h]=wi(c&&`fold:${c}`,null),f=u?.live===
t?u.shown:t&&!d,b=zx(f&&e.entries.length>0),g=G(null),x=G(!1);fe(()=>{let K=g.current?.parentElement.nextElementSibling;!f&&x.current&&(x.current=!1,g.current.focus()),K&&(K.inert=!f)},[f]);let y=e.steps.
length,S=t?Date.now()-4e3:null,w=t?a("i",{className:"cs-b-spin"}):a(F,{name:s==="interrupted"?"debug-stop":s==="error"?"error":"check",size:12}),E=n&&r?rs(r-n):null,k=t?e.running?Rt(e.running)[0]:"Wor\
king…":s==="interrupted"?"Stopped":null,v=y?`${y} ${y===1?"step":"steps"}`:t?null:e.entries.every(K=>K.type==="thought")?"Thought":"Activity",C=new Map;for(let K of e.assets){let A=C.get(K.version)??
[];A.push(K),C.set(K.version,A)}let M=vl(e,i),P=b.drawn?e.entries.map((K,A)=>K.type==="step"?a(vo,{at:K.tool.startedAt,since:n,children:a(bo,{assets:C.get(K.tool.id)??[],freshFrom:S,named:!0,onOpenAsset:l,
tool:K.tool})},K.tool.id??`step${A}`):a(vo,{at:K.item.at,since:n,children:K.type==="asked"?a(CE,{item:K.item}):a(zl,{item:K.item,onOpenAsset:l,root:i,thought:K.type==="thought"})},`${K.type}${A}`)):null;
return m("div",{className:`cs-b-wk${t?" live":""}`,"data-open":f?"true":"false",children:[m("div",{className:"cs-b-wk-row",children:[m("button",{"aria-expanded":f,title:f?"Hide steps":"Show steps",className:"\
cs-b-wk-head",ref:g,onClick:o(()=>h({live:t,shown:!f}),"onClick"),type:"button",children:[a("span",{className:`cs-b-ico ${s??""}`,children:w}),k?a("b",{children:k}):null,v?a("span",{children:v}):null,
t?a("span",{className:"cs-b-dur",children:a(ss,{since:n})}):E?a("span",{className:"cs-b-dur",children:E}):null,a(F,{name:f?"chevron-down":"chevron-right",size:12})]}),M.length&&!f?m("button",{"aria-la\
bel":`See the ${M.length===1?"picture":`${M.length} pictures`} this made`,className:"cs-b-wk-assets",id:p,onClick:o(K=>l?.(M[0],K.currentTarget),"onClick"),type:"button",children:[a(NE,{assets:M}),a("\
span",{children:`${M.length} ${M.length===1?"asset":"assets"}`})]}):null]}),b.drawn?a("div",{className:b.moved?"cs-b-wk-fold moved":"cs-b-wk-fold","data-open":f?"true":"false",onBlur:o(()=>x.current=!1,
"onBlur"),onFocus:o(()=>x.current=!0,"onFocus"),onTransitionEnd:b.onTransitionEnd,children:a("div",{children:a("div",{className:"cs-b-wk-body",children:P})})}):null]})}o(_i,"Worked");function Ux({user:e,notice:t=null,stored:n}){return e.notice?a(Gx,{at:e.at,notice:t??e.notice,stored:n}):m("div",{className:"cs-b-user",children:[e.attachments?.length?a("div",{className:"cs-b-chips",
children:e.attachments.map(r=>a(il,{item:r},vr(r)))}):null,a("span",{children:e.text})]})}o(Ux,"UserMessage");function BE({turn:e,live:t,turnStartedAt:n=null,previousModel:r=null,chatBusy:s,latestBuild:i,
build:l=null,game:c,root:d,ctx:p,stored:u,playerOpen:h,onPlay:f,onClosePlayer:b,onFrame:g,onOpenAsset:x,onSend:y,isLast:S,helpers:w=null,pickedHelper:E=null}){let k=w?.helpers??[],v=Ig(Ci(e,d),w?.stepIds??
[]),C=k.filter(J=>J.status==="working"&&(J.waited||!t)),M=e.user,P=v.end,K=P?.at??null,A=t||e.items.length>0,_=M?.at??P?.startedAt??null,R=ze(_r).quiet,T=t||!R&&v.entries.length>0,B=P?.status==="compl\
ete"&&l?.state==="failed"?"error":P?.status??null,O=v.report,L=!t&&(l||O),z=t?null:Rx(v,d),H=l?.state==="failed"?null:z?.primary,X=v.frames,V=X.at(-1)??null,Q=[...v.assets];for(let J of[...X,...Ei(v.replies,
d),...z?.changes.map(de=>de.image)??[]])J&&!Q.some(de=>de.path===J.path&&de.version===J.version)&&Q.push(J);let $=G(null);$.current=Q;let q=Pe((J,de)=>{let re=$.current,pe=re.findIndex(Te=>Te.path===J.
path&&Te.version===J.version);pe===-1?x([...re,J],re.length,de):x(re,pe,de)},[x]),le=h&&!s,[ce,ie]=jx(),Ee=!t&&l?.state!=="failed"&&!H&&V?a(Ix,{frames:X,onOpen:q}):null,j=H?l?[]:[H]:Ee?X.map(J=>J.path):
[],te=null,ae=null;i&&c&&(s?ae=L?a("span",{children:`Playable again when ${we} finishes`}):null:le?te=a(Ss,{onSend:y,build:l,ctx:p,game:c,note:v.note,onClose:b,onFrame:g,report:O,stored:u},`player:${c.
id}`):Cn(c)?te=a(wo,{game:c,onPlay:f,state:"ready"}):te=a(wo,{game:c,state:"unplayable"}));let ke=le||L||H?null:te,ye=L||H?a(Tx,{art:z,primary:H,replay:Ee,play:le?null:te,at:K,build:l,chatBusy:s,isLast:S,
line:!!l&&!i,onOpenAsset:q,onSend:y,parts:{...v,startedAt:_??null,endedAt:P?.at??null},playLabel:ae,report:O}):Ee,ne=v.outro.map((J,de)=>a(Yt,{item:J,featuredPaths:j,onOpenAsset:q,root:d},`o${de}`)),Y=m(
"section",{className:"cs-b-turn","data-live":t||void 0,"data-turn":e.key,ref:ce,children:[M?a(Ux,{notice:w?.notice,stored:u,user:M}):null,...e.items.filter(J=>J.kind==="user"&&J.followup).map((J,de)=>a(
Ux,{user:J},J.submission??`followup${de}`)),A?m("div",{className:"cs-b-her",children:[M?.model&&r&&(M.model!==r.model||(M.effort??"")!==(r.effort??""))?a("div",{className:"cs-b-who",children:`${it(M.model).
name}${M.effort?` · ${hs(M.effort)}`:""}`}):null,...v.intro.map((J,de)=>a(Yt,{item:J,featuredPaths:j,onOpenAsset:q,root:d},`i${de}`)),T?a(_i,{endedAt:P?.at??null,folded:R,foldKey:u&&`${u}:${e.key}`,live:t,
onOpenAsset:q,parts:v,root:d,startedAt:_??n??(t?Date.now():null),status:B},"worked"):null,k.length?a(Ox,{helpers:k,picked:E,stored:u},"helpers"):null,C.length?a(Lx,{helpers:C,stored:u},"waiting"):null,
...ne,ye,le?te:null,ke&&v.note?m("div",{className:"cs-b-bc",children:[ke,a("div",{className:"cs-b-bc-info",children:a("p",{className:"cs-b-bc-note",children:v.note})})]}):ke,...v.errors.map((J,de)=>m(
"div",{className:"cs-b-card bad",children:[m("div",{className:"cs-row",children:[a(F,{name:"error",size:14}),a("b",{children:"Something went wrong"})]}),a("p",{className:"cs-small",children:J.text}),S&&
!s&&/(?:sign in again|authentication (?:failed|required|expired)|invalid api key|oauth.{0,25}expired)/i.test(J.text)&&a(U,{size:"sm",variant:"outline",onClick:o(()=>D.navigate(ga(/api key/i.test(J.text)?
"keys":"accounts",void 0,$t())),"onClick"),children:"Reconnect provider"}),S&&!s&&J.resend?a("div",{className:"cs-row",children:a(U,{onClick:o(()=>y(J.resend.text,J.resend.shown,J.resend.attachments??
[]),"onClick"),size:"sm",variant:"outline",children:"Try again"})}):null]},`e${de}`)),v.buildFailed&&!t&&!L?m("div",{className:"cs-b-card bad",children:[m("div",{className:"cs-row",children:[a(F,{name:"\
error",size:14}),a("b",{children:"The build failed"})]}),a("p",{className:"cs-small",children:v.buildFailed}),S&&!s?a("div",{className:"cs-row",children:a(U,{onClick:o(()=>y("The build failed. Please \
fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${we} to fix it`})}):null]}):null,P?.status==="interrupted"&&S&&!s?m("div",{className:"cs-b-stopped",children:[a("span",{
children:"You stopped it here. Nothing is lost, and the last build still plays."}),a(U,{onClick:o(()=>y("Please carry on where you left off."),"onClick"),size:"sm",variant:"outline",children:"Carry on"})]}):
null,S&&!s&&!t?a(_x,{stored:u,suggestions:O?.suggestions}):null]}):null]});return a(Ld.Provider,{value:!ie,children:Y})}o(BE,"TurnView");var RE=o((e,t)=>e.length===t.length&&e.every((n,r)=>n===t[r]),"\
sameItems"),Wx=hr(BE,(e,t)=>RE(e.turn.items,t.turn.items)&&e.turn.user===t.turn.user&&e.live===t.live&&e.turnStartedAt===t.turnStartedAt&&e.previousModel?.model===t.previousModel?.model&&e.previousModel?.
effort===t.previousModel?.effort&&e.chatBusy===t.chatBusy&&e.latestBuild===t.latestBuild&&e.build===t.build&&e.isLast===t.isLast&&e.playerOpen===t.playerOpen&&e.root===t.root&&e.stored===t.stored&&e.helpers===
t.helpers&&e.pickedHelper===t.pickedHelper&&(!t.latestBuild||e.game===t.game)&&e.onFrame===t.onFrame&&e.onOpenAsset===t.onOpenAsset);var Ks=40,qx=o(e=>e.scrollHeight-e.scrollTop-e.clientHeight<64,"atEnd");function $x({ctx:e,chat:t,stored:n,game:r,playerOpen:s,onPlay:i,onClosePlayer:l,onFrame:c,onSend:d,empty:p,focusTurn:u=null,onFocusHandled:h}){
let f=ze(_r),b=t?.items??[],g=ue(()=>Jn(b),[b]),x=G(new Map),y=ue(()=>{let j=new Map;for(let te of wl(g)){let ae=JSON.stringify(te),ke=x.current.get(te.key),ye=ke&&ke.sig===ae?ke.build:te;x.current.set(
te.key,{sig:ae,build:ye}),j.set(te.index,ye)}return j},[g]),S=G(new Map),w=ue(()=>{let j=new Map;for(let[te,ae]of Al(g,t?.helpers)){let ke=JSON.stringify(ae),ye=S.current.get(te);S.current.set(te,ye&&
ye.sig===ke?ye:{sig:ke,bundle:ae}),j.set(te,S.current.get(te).bundle)}return j},[g,t?.helpers]),E=se(Zo),k=ue(()=>E?.stored===n?Sl(w,E):null,[w,E,n]),v=ze(Ut),C=G(null),M=G(!0),[P,K]=N(!1),[A,_]=N(()=>zp(
n,g,Ks)??Ks),R=G(!1),T=!!t?.busy;fe(()=>{let j=zp(n,g,Ks);R.current=j!==null,M.current=j===null,_(j??Ks),K(j!==null)},[n]),fe(()=>{Cx(b)||Nx(C.current)},[n,A]);let B=G(null);fe(()=>{let j=C.current;j&&
(R.current?(R.current=!1,Kx(n,j),L()):B.current!=null?(j.scrollTop=j.scrollHeight-B.current,B.current=null):M.current?j.scrollTop=j.scrollHeight:K(!0))},[b,t?.queued,A]);let O=G(null),L=o(()=>{O.current=
Sx(C.current)},"noteReading");I(()=>{let j=C.current,te=j?.firstElementChild;if(!te||typeof ResizeObserver!="function")return;let ae=new ResizeObserver(()=>{let ye=O.current;B.current==null&&(M.current?
j.scrollTop=j.scrollHeight:ye?.node.isConnected&&(j.scrollTop+=ye.node.getBoundingClientRect().top-j.getBoundingClientRect().top-ye.offset,M.current=!!ye.closing&&qx(j),K(ne=>ne&&!M.current)))}),ke=o(
ye=>{M.current=!1,O.current={...ye.detail,node:ye.target,offset:ye.target.getBoundingClientRect().top-j.getBoundingClientRect().top}},"hold");return ae.observe(te),j.addEventListener(jl,ke),()=>{ae.disconnect(),
j.removeEventListener(jl,ke)}},[n]);let z=o(()=>{let j=C.current;j&&(M.current=qx(j),L(),Ex(n,j,M.current),M.current&&P&&K(!1))},"onScroll"),H=o(()=>{let j=C.current;M.current=!0,K(!1),j?.scrollTo?.({
behavior:"smooth",top:j.scrollHeight})},"jump"),[X,V]=N(null);I(()=>{if(!u)return;let j=g.findIndex(ae=>ae.key===u.key);if(j===-1)return;if(j<g.length-A){_(g.length-j);return}let te=C.current?.querySelector?.(
`[data-turn="${u.key}"]`);te&&(h(null),M.current=!1,te.scrollIntoView?.({block:"start"}),L(),V({node:te}))},[u,A,g,h]),I(()=>{if(!X)return;let{node:j}=X;j.setAttribute("data-flash","true");let te=setTimeout(
()=>j.removeAttribute("data-flash"),1600);return()=>{clearTimeout(te),j.removeAttribute("data-flash")}},[X]);let Q=ze(Dr),$=Pe((j,te,ae)=>Q({assets:j,index:te,opener:ae}),[Q]),q=ue(()=>{for(let j=g.length-
1;j>=0;j-=1)if(Rg(g[j]))return j;return-1},[g]),le=Math.max(0,g.length-A),ce=g.length-1,ie=ue(()=>{let j=[],te=null;return g.forEach((ae,ke)=>{j[ke]=te,ae.user?.model&&(te={model:ae.user.model,effort:ae.
user.effort??""})}),j},[g]),Ee=El(t);return a(Ni.Provider,{value:Ee,children:m("div",{className:"cs-b-txwrap",children:[a("div",{className:"cs-b-tx",onScroll:z,ref:C,children:m("div",{className:"cs-b-\
col",children:[le>0?a("div",{className:"cs-b-earlier",children:a(U,{onClick:o(()=>{let j=C.current;B.current=j?j.scrollHeight-j.scrollTop:null,_(te=>te+Ks)},"onClick"),size:"sm",variant:"ghost",children:`\
Show ${Math.min(le,Ks)} earlier messages`})},"earlier"):null,g.length?null:p,...g.slice(le).map((j,te)=>{let ae=le+te;return a(Wx,{build:y.get(ae)??null,chatBusy:T,ctx:e,game:ae===q?r:null,isLast:ae===
ce,helpers:w.get(j.key)??null,pickedHelper:w.get(j.key)?.helpers.includes(k)?k:null,latestBuild:ae===q,live:T&&ae===ce,turnStartedAt:T&&ae===ce?t?.turnStartedAt??null:null,previousModel:ie[ae]??null,onClosePlayer:l,
onFrame:c,onOpenAsset:$,onPlay:i,onSend:d,playerOpen:ae===q&&s,root:v,stored:n,turn:j},j.key)}),...rp(t).map((j,te)=>m("div",{className:"cs-b-user queued",children:[a("span",{className:"cs-b-qlabel",children:t.
lost?.length?"Waiting · sent when you continue":`Queued · ${we} reads this when it finishes`}),a("span",{children:j.text})]},`q${te}`)),t?.lost?.length&&!T?a(ME,{chat:t,stored:n},"lost"):null,q===-1&&
(s||Cn(r))&&g.length&&!T?a("div",{className:"cs-b-her",children:s?a(Ss,{onSend:d,ctx:e,game:r,note:null,onClose:l,onFrame:c,stored:n},`player:${r.id}`):a(wo,{game:r,onPlay:i,state:"ready"})}):null,f.tail]})}),
P?m("button",{className:"cs-b-jump",onClick:H,type:"button",children:[a(F,{name:"arrow-down",size:12}),"Latest"]}):null]})})}o($x,"Transcript");function ME({chat:e,stored:t}){let n=rp(e).length,r=Ga();
return m("div",{className:"cs-b-card warn",children:[m("div",{className:"cs-row",children:[a(F,{name:"debug-pause",size:14}),a("b",{children:`${we} stopped partway through`})]}),a("p",{className:"cs-s\
mall",children:`Hermes restarted while ${we} was working, so its last turn did not finish. What it already made is kept. ${n?`Continue to send your ${n===1?"waiting message":`${n} waiting messages`}.`:
`Continue to have ${we} pick up where it stopped.`}`}),e.lostFailure?a("p",{className:"cs-small",children:e.lostFailure}):null,a("div",{className:"cs-row",children:a(U,{disabled:!!(e.resuming||r),onClick:o(
()=>{Fh(t)},"onClick"),size:"sm",children:e.resuming?"Continuing…":"Continue"})})]})}o(ME,"LostTurnCard");function Hx({state:e,mountedGame:t,leave:n},r,s,i){let l=r?.id,{key:c}=ze(Fr),d=se(t),p=Pe(k=>t.set(k?l:null),[t,l]),{openFor:u,since:h,capture:f}=se(e),b=se(h),g=se(Wo),x=g[l],y=x?.fromHistory?x:null;
I(()=>{f()},[f,y]),I(()=>{if(!l||s?.busy||s?.opening)return;let k=e.get(),v=x&&x.seq>(k.seen[l]?.seq??0),C=k.startedChat&&[x?.sessionId,x?.conversationId].some(P=>P===k.startedChat||qt.get(P)===k.startedChat),
M=Number.isFinite(x?.t)?typeof b=="number"&&x.t>b:!y&&b!==void 0;k.since===h&&v&&(C||M)&&e.set({...k,openFor:l,seen:g})},[e,l,g,x,y,h,b,s?.busy,s?.opening]);let S=b!==void 0,w=i&&!s?.busy&&!s?.opening&&
!s?.missing&&!s?.failure;return{playerOpen:!!(S&&w&&l&&u===l&&Cn(r,d===l)),onBound:o(k=>lx(c,l,k),"onBound"),onFrame:p,onPlay:o(()=>l&&e.set({...e.get(),openFor:l}),"onPlay"),onClosePlayer:o(()=>n(()=>e.
set({...e.get(),openFor:null,seen:Wo.get()})),"onClosePlayer")}}o(Hx,"useInlinePlayer");function Yx(e,t,n){let[r]=N(()=>t!==null?t:Ue(e,"buildSelected","new")||"new"),s=t??r;return I(()=>{if(t===null){n(s);return}ve(e,"buildSelected",t)},[e,n,s,t]),s}o(Yx,"useBuildSelection");function Qx({backendReady:e,changePending:t,ctx:n,games:r,loaded:s,localPending:i,onLibraryChanged:l,onSelect:c,pendingGames:d,playerVisit:p,selection:u,unavailable:h}){let f=se(_e),b=se(Sr),[g,x]=N({
bound:{},released:{}}),y=Yx(n,u,c),S=ue(()=>r.map(oe=>{let xe=oe.session&&g.released[oe.id]!==oe.session.storedId?oe.session:null,De=g.bound[oe.id],Ae=xe?.storedId,me=(!Ae||Ae===De?.replaces?De?.stored:
null)??Ae??null;return{...oe,session:xe,title:oe.displayTitle||oe.title,buildSession:me}}),[r,g.bound,g.released]),w=ue(()=>[...Array.isArray(d)?d:[],...i.filter(oe=>!(d??[]).some(xe=>xe.storedId===oe.
storedId))].filter(oe=>!S.some(xe=>xe.buildSession===oe.storedId)),[d,i,S]),E=y.startsWith("pending:")?y.slice(8):null,k=E?S.find(oe=>oe.buildSession===E):null;I(()=>{k&&c(k.id)},[k?.id]),I(()=>{w.some(
oe=>f[oe.storedId]?.busy===!1)&&l()},[w.map(oe=>f[oe.storedId]?.busy).join(",")]);let v=k??S.find(oe=>oe.id===y)??null,C=w.find(oe=>oe.storedId===E)??null,M=y!=="new"&&!v&&!C,P=s&&M&&!E&&h.includes(y),
K=s&&M&&(E?!f[E]?.busy:!P),A=M&&(!s||!E),_=o(oe=>{e&&p.choose(oe===y?null:()=>c(oe))},"select");I(()=>{K&&_("new")},[K,y]),I(()=>(Ya.set(v?.id??null),()=>Ya.set(null)),[v?.id]);let R=!!(v?.session&&v.
session.thisProfile===!1),T=R?null:v?.buildSession??C?.storedId??null,B=T?f[T]:null,[O,L]=N({}),z=v&&T&&O[v.id]===T?T:null,H=!!(v&&!R&&(!T||z));I(()=>{L(oe=>{let xe=Object.entries(oe).filter(([De,Ae])=>S.
some(me=>me.id===De&&me.buildSession===Ae));return xe.length===Object.keys(oe).length?oe:Object.fromEntries(xe)})},[S]);let[X,V,Q]=xp(n,y==="new"||H),$=b.has(v?.id),q=!!(B?.opening||T&&!H&&!B?.runtime&&
!B?.failure&&!B?.missing&&!B?.deleted);I(()=>{T&&B?.runtime&&_h(T,B.runtime)},[T]),I(()=>{!T||B?.runtime||B?.opening||B?.failure||B?.deleted||(v?.session?.storedId===T&&v.session.exists===!1?Ie(T,oe=>oe.
missing?oe:{...oe,missing:!0}):ol(T,v?.id))},[T,B?.runtime]),I(()=>{T&&B&&!B.busy&&(B.lastCompleteAt??0)>(B.seenAt??0)&&Ie(T,oe=>({...oe,seenAt:Date.now()}))},[T,B?.lastCompleteAt,B?.busy]);let le=Hx(
p,v,B,!A&&!R),ce=o(()=>Nt()?(D.notify({kind:"warning",message:Xt}),!0):!1,"refuseWhileUpdating"),ie=o(async({idea:oe,name:xe,plan:De})=>{if(ce())return!1;let Ae=null;try{Ae=await op(xe.trim()||"New ga\
me",X,Q.data);let me=await En({action:"start",stored:Ae,name:xe.trim()||null,plan:De}),$e=await Kd(Ae,me?.pending?.createdAt);if(!await uo(Ae,oe.trim(),oe.trim(),[],{mustLand:!0}))return En({action:"c\
ancel",stored:Ae}).catch(()=>{}),Nt()||D.notify({kind:"error",message:"Could not start the conversation: Hermes did not take the first message."}),!1;let We={storedId:Ae,name:xe.trim()||null,createdAt:Date.
now()/1e3};return t(qe=>[...qe,We]),p.accept($e,()=>c(`pending:${Ae}`)),l(),!0}catch(me){return D.notify({kind:"error",message:`Could not start the conversation: ${be(me).message}`}),Ae&&En({action:"c\
ancel",stored:Ae}).catch(()=>{}),!1}},"startGame"),Ee=o(async oe=>{try{await En({action:"cancel",stored:oe.storedId})}catch(xe){D.notify({kind:"error",message:`Could not discard it: ${be(xe).message}`});
return}t(xe=>xe.filter(De=>De.storedId!==oe.storedId)),_("new"),l()},"discard"),j=H?null:T,te=j?B:null,ae=te?.unsettled?null:te?.items??null,ke=g.bound[v?.id],ye=ke&&ke.stored===T?ke.replaces??v.id:T??
v?.id??"",ne=G(null);(!te?.busy||ne.current===null)&&(ne.current=ae);let Y=ue(()=>wl(Jn(ne.current??[])),[ne.current]),J=o(async(oe,xe=[],De=oe,Ae)=>{if(ce())return!1;let me=p.state.get().capture();if(!H)
return me&&await me,T?uo(T,oe,De,xe,Ae):!1;let{id:$e,title:We}=v;if(Sr.get().has($e))return!1;Sr.set(new Set([...Sr.get(),$e]));try{let qe=await op(We,X,Q.data);return ce()?!1:(await Promise.all([En({
action:"bind",game:$e,stored:qe,...z?{replace:z}:{}}),me]),le.onBound(qe),Ae?.onBound?.(T??$e,qe),x(mn=>({...mn,bound:{...mn.bound,[$e]:{stored:qe,replaces:T}}})),l(),await uo(qe,oe,De,xe,Ae))}catch(qe){
return D.notify({kind:"error",message:`Could not start the conversation: ${be(qe).message}`}),!1}finally{Sr.set(new Set([...Sr.get()].filter(qe=>qe!==$e)))}},"send"),de=o(()=>{v&&T&&B?.missing&&!Sr.get().
has(v.id)&&L(oe=>({...oe,[v.id]:T}))},"startOver"),re=o(async oe=>{let xe=oe?.buildSession;if(xe){try{await En({action:"unbind",game:oe.id,stored:xe})}catch(De){D.notify({kind:"error",message:`Could n\
ot stop editing ${oe.title}: ${be(De).message}`});return}et("session.set_hidden",{session_id:xe,hidden:!1}).catch(De=>console.warn("[hermretro] could not show the old conversation in the sidebar:",be(
De).message)),x(De=>{let Ae={...De.bound};return delete Ae[oe.id],{...De,bound:Ae,released:{...De.released,[oe.id]:xe}}}),y===oe.id&&_("new"),l()}},"stopEditing"),pe=G({key:"",value:{}}),Te=ue(()=>{let oe={};
for(let[De,Ae]of Object.entries(f))oe[De]={busy:!!Ae?.busy,waiting:!!Ae?.items?.some(me=>(me.kind==="clarify"||me.kind==="approval")&&!me.answered),unread:De!==T&&(Ae?.lastCompleteAt??0)>(Ae?.seenAt??
0)};let xe=JSON.stringify(oe);return xe!==pe.current.key&&(pe.current={key:xe,value:oe}),pe.current.value},[f,T]),Ve=v?.title??C?.name??(A?"Build":"New game"),Fe=ue(()=>Vh(S,w,Te,y),[S,w,Te,y]),Ce=ue(
()=>S.filter(oe=>!oe.buildSession&&oe.id!==y),[S,y]);return I(()=>{if(!e)return;let oe=o(xe=>{if(!(xe.ctrlKey||xe.metaKey)||xe.altKey||xe.shiftKey||!/^[1-9]$/.test(xe.key))return;let De=Fe[Number(xe.key)-
1];De&&(xe.preventDefault(),_(De.key))},"onKey");return window.addEventListener("keydown",oe),()=>window.removeEventListener("keydown",oe)},[Fe,e]),{builds:Y,composerKey:ye,discard:Ee,draftOptions:Q,draftPick:X,
elsewhere:R,entries:Fe,fresh:H,game:v,inlinePlayer:le,library:Ce,opening:q,pendingItem:C,refuseWhileUpdating:ce,select:_,selected:y,send:J,setDraftPick:V,shownChat:te,shownStored:j,startGame:ie,startingGame:$,
startOver:de,stopEditing:re,stored:T,title:Ve,unreadable:P,waitingForSelection:A}}o(Qx,"useBuildConversation");function Vx({scene:e,scale:t,highlight:n,refresh:r}){let s=[...new Set([e.background,...(e.actors??[]).map(p=>p.sprite)].filter(Boolean))],i=pb(s,`scene:${r}`),l=G(null),c=(Number(e.width)||20)*8,d=(Number(
e.height)||18)*8;return fe(()=>{let p=l.current,u=p?.getContext?.("2d");if(!u)return;p.width=c*t,p.height=d*t,u.imageSmoothingEnabled=!1,u.fillStyle="#111",u.fillRect(0,0,p.width,p.height);let h=e.background?
i[e.background]:null;h&&u.drawImage(h,0,0,h.naturalWidth*t,h.naturalHeight*t);for(let f of e.actors??[]){let b=i[f.sprite];if(!b)continue;let g=(Number(f.x)||0)*8-mp(f.canvasWidth),x=((Number(f.y)||0)+
1)*8-f.canvasHeight;Yn(u,Kr(b,f.palette?.colors),f.tiles,{flip:f.flip,height:f.canvasHeight,left:g*t,scale:t,top:x*t,width:f.canvasWidth}),n&&f.spriteId===n&&(u.save(),u.strokeStyle="#fbbf24",u.lineWidth=
2,u.setLineDash([5,4]),u.strokeRect(g*t-3,x*t-3,f.canvasWidth*t+6,f.canvasHeight*t+6),u.restore())}},[e,i,t,n,c,d]),a("canvas",{className:"cs-v-px",ref:l})}o(Vx,"SceneCanvas");function Jx({image:e,game:t}){
let n=t?.card??null,r=n?.title||t?.title||"Your game",s=e?.src??null;return m("div",{className:"cs-v-ingame",children:[m("figure",{children:[m("div",{className:"cs-v-gcard",children:[s?a("img",{alt:"",
src:s}):a("span",{className:"cs-v-ph"}),m("div",{className:"cs-col",style:{gap:3,padding:"9px 11px"},children:[a("b",{children:r}),n?.tagline?a("span",{className:"cs-faint",children:n.tagline}):null,n?.
genres?.length?a("span",{className:"cs-row",style:{gap:5},children:n.genres.map(i=>a("span",{className:"cs-tag",children:i},i))}):null]})]}),a("figcaption",{children:"Games page"})]}),m("figure",{children:[
m("div",{className:"cs-v-device",children:[a("div",{className:"cs-v-device-screen",children:s?a("img",{alt:"",src:s}):null}),a("span",{className:"cs-v-device-name",children:"CHROMATIC"}),m("div",{"ari\
a-hidden":!0,className:"cs-v-device-pad",children:[a("i",{className:"dpad"}),m("span",{children:[a("i",{}),a("i",{})]})]})]}),a("figcaption",{children:"On a Chromatic"})]})]})}o(Jx,"CoverInGame");function Xx({hints:e}){return a("div",{className:"cs-v-keys",children:e.map(([t,n])=>m("span",{children:[a("kbd",{children:t}),n]},t))})}o(Xx,"HintBar");function Wp({action:e,disabled:t,initial:n="",inputRef:r,placeholder:s,onSubmit:i}){let[l,c]=N(n),d=o(async()=>{!t&&await i(l.trim())&&c("")},"submit");return m("form",{className:"cs-v-bar",onSubmit:o(
p=>{p.preventDefault(),d()},"onSubmit"),children:[a("input",{"aria-label":s,className:"cs-v-input",disabled:t,onChange:o(p=>c(p.target.value),"onChange"),placeholder:s,ref:r,value:l}),a("button",{className:"\
cs-v-b go",disabled:t,type:"submit",children:e})]})}o(Wp,"NoteBar");var on={width:160,height:144};function Zx({background:e,sprite:t,image:n,colors:r,animation:s,tiles:i,scale:l}){let c=G(null),{asset:d}=Ct(e.path,e.version),p=fo(d?.dataUrl,d),{canvasWidth:u,canvasHeight:h}=t;
return fe(()=>{let f=c.current,b=f?.getContext?.("2d");if(b&&(f.width=on.width*l,f.height=on.height*l,b.imageSmoothingEnabled=!1,b.clearRect(0,0,f.width,f.height),p&&b.drawImage(p,0,0,on.width,on.height,
0,0,on.width*l,on.height*l),n&&i)){let g=Math.floor((on.width-u)/2),x=Math.floor((on.height-h)/2);Yn(b,Kr(n,r),i,{flip:s?.flip,height:h,left:g*l,scale:l,top:x*l,width:u})}},[p,n,i,s,l,r?.join(","),u,h]),
a("div",{className:"cs-v-screen",children:a("canvas",{className:"cs-v-px",ref:c})})}o(Zx,"OnBackground");function PE({background:e,on:t,onPick:n}){let[r,s]=er();return m("button",{"aria-pressed":t,className:`\
cs-v-bg${t?" on":""}`,onClick:o(()=>n(e),"onClick"),ref:r,type:"button",children:[a(Rp,{near:s||t,piece:e}),a("span",{children:e.name})]})}o(PE,"BackgroundChoice");function ey({backgrounds:e,picked:t,
onPick:n}){return m("div",{className:"cs-v-bgs",children:[a("span",{className:"cs-v-crumb",children:"Background"}),...e.map(r=>a(PE,{background:r,on:r===t,onPick:n},r.key))]})}o(ey,"BackgroundStrip");var TE=[["½×",.5],["1×",1],["2×",2]];function _E({frame:e,frames:t,onFrame:n}){let r=o(s=>{let i=s.currentTarget.getBoundingClientRect(),l=i.width?(s.clientX-i.left)/i.width:0;n(Math.max(0,Math.min(
t-1,Math.floor(l*t))))},"seek");return a("div",{"aria-label":"Frame","aria-valuemax":t,"aria-valuemin":1,"aria-valuenow":e+1,className:"cs-v-time",onPointerDown:o(s=>{s.currentTarget.setPointerCapture?.(
s.pointerId),r(s)},"onPointerDown"),onPointerMove:o(s=>{s.buttons&1&&r(s)},"onPointerMove"),role:"slider",children:m("div",{children:[a("i",{style:{width:`${(e+1)/t*100}%`}}),a("b",{style:{left:`${(e+
.5)/t*100}%`}})]})})}o(_E,"Scrubber");function ty({frame:e,frames:t,playing:n,speed:r,onFrame:s,onPlaying:i,onSpeed:l,onStep:c}){return m("div",{className:"cs-v-bar",children:[a("button",{"aria-label":n?
"Pause":"Play",className:`cs-v-b${n?" on":""}`,onClick:o(()=>i(!n),"onClick"),type:"button",children:a(F,{name:n?"debug-pause":"play",size:14})}),a("button",{"aria-label":"Previous frame",className:"c\
s-v-b",onClick:o(()=>c(-1),"onClick"),type:"button",children:a(F,{name:"debug-step-back",size:14})}),a("button",{"aria-label":"Next frame",className:"cs-v-b",onClick:o(()=>c(1),"onClick"),type:"button",
children:a(F,{name:"debug-step-over",size:14})}),a(_E,{frame:e,frames:t,onFrame:s}),a("span",{className:"cs-v-seg",children:TE.map(([d,p])=>a("button",{"aria-pressed":p===r,className:`cs-v-b${p===r?" \
on":""}`,onClick:o(()=>l(p),"onClick"),type:"button",children:d},d))})]})}o(ty,"PlaybackBar");var IE={ArrowUp:["piece",-1],ArrowDown:["piece",1],ArrowLeft:["side",-1],ArrowRight:["side",1]," ":["play"],"+":["zoom",1],"=":["zoom",1],"-":["zoom",-1],b:["background"],B:["background"],n:["note"],N:[
"note"]};function ny(e,t){let n=G(e);n.current=e,I(()=>{let r=o(s=>{let i=s.target;if(s.ctrlKey||s.metaKey||s.altKey)return;if(s.key==="Escape"){s.preventDefault(),i===t.current?i.blur():n.current.close();
return}let[l,c]=IE[s.key]??[],d=l?n.current[l]:null;!d||/^(TEXTAREA|INPUT|SELECT)$/.test(i?.tagName??"")||s.key===" "&&i?.closest?.("button")||(s.preventDefault(),d(c))},"onKey");return window.addEventListener(
"keydown",r),()=>window.removeEventListener("keydown",r)},[])}o(ny,"usePopupKeys");var ry=[1,2,3,4,6,8,12,16],Ii=o(e=>ry.find(t=>t>e)??16,"zoomIn"),Di=o(e=>[...ry].reverse().find(t=>t<e)??1,"zoomOut");function oy(e){let[t,n]=N({width:0,height:0});return fe(()=>{let r=e.current;if(!r)
return;let s=o(()=>n({width:r.clientWidth,height:r.clientHeight}),"measure");return s(),kt(s,r)},[]),t}o(oy,"useBoxSize");function sy(e,t,n,r=48){if(!e.width||!e.height||!t||!n)return 1;let s=Math.min(
(e.width-r)/t,(e.height-r)/n);return s>=1?Math.min(16,Math.floor(s)):Math.max(.1,s)}o(sy,"fitScale");function iy({image:e,scale:t}){let n=e.naturalWidth,r=e.naturalHeight;return a("div",{className:"cs\
-v-canvas",style:{height:`${r*t}px`,width:`${n*t}px`},children:a(rg,{frame:{x:0,y:0,w:n,h:r},image:e,scale:t})})}o(iy,"ImageStage");function DE({scale:e,setZoom:t}){return m("div",{className:"cs-v-float br cs-v-seg",children:[a("button",{"aria-label":"Zoom out",className:"cs-v-b",onClick:o(()=>t(Di(e)),"onClick"),type:"button",children:"\
−"}),a("button",{className:"cs-v-b wide",onClick:o(()=>t("fit"),"onClick"),title:"Fit",type:"button",children:`${Math.round(e*10)/10}×`}),a("button",{"aria-label":"Zoom in",className:"cs-v-b",onClick:o(
()=>t(Ii(e)),"onClick"),type:"button",children:"+"})]})}o(DE,"ZoomControl");function ay({children:e,dark:t,frameTag:n,onStep:r,scale:s,setZoom:i,stageRef:l,working:c,zoomable:d}){let p=G(null);return I(
()=>{let u=l.current;if(!u||!d)return;let h=o(f=>{f.preventDefault(),i(f.deltaY<0?Ii(s):Di(s))},"onWheel");return u.addEventListener("wheel",h,{passive:!1}),()=>u.removeEventListener("wheel",h)},[d,s]),
m("div",{className:`cs-v-stage${t?" dark":""}`,children:[a("div",{className:"cs-v-scroll",onPointerDown:o(u=>{let h=l.current;u.button!==0||!h||h.scrollWidth<=h.clientWidth&&h.scrollHeight<=h.clientHeight||
(p.current={x:u.clientX,y:u.clientY,left:h.scrollLeft,top:h.scrollTop},h.setPointerCapture?.(u.pointerId))},"onPointerDown"),onPointerMove:o(u=>{let h=l.current;p.current&&h&&(h.scrollLeft=p.current.left-
(u.clientX-p.current.x),h.scrollTop=p.current.top-(u.clientY-p.current.y))},"onPointerMove"),onPointerUp:o(()=>{p.current=null},"onPointerUp"),ref:l,children:a("div",{className:"cs-v-stage-in",children:e})}),
r?[a("button",{"aria-label":"Previous piece",className:"cs-v-arrow left",onClick:o(()=>r(-1),"onClick"),type:"button",children:a(F,{name:"chevron-left",size:18})},"left"),a("button",{"aria-label":"Nex\
t piece",className:"cs-v-arrow right",onClick:o(()=>r(1),"onClick"),type:"button",children:a(F,{name:"chevron-right",size:18})},"right")]:null,n?a("span",{className:"cs-v-float tl cs-v-tag",children:n}):
null,d?a(DE,{scale:s,setZoom:i}):null,c?m("div",{className:"cs-v-working",children:[a("span",{className:"cs-b-spin"}),a("span",{children:`${we} is working on it`})]}):null]})}o(ay,"StageViewport");function ly(e,t){let n=t?.versions?.find(r=>r.current);return!e||e.earlier||!n?!1:n.id===e.versionId?!0:/^\d+$/.test(n.id)&&/^\d+$/.test(e.versionId??"")&&BigInt(e.versionId)>BigInt(n.id)}o(ly,"isCurr\
ent");var Rn="On a background";function Ul({className:e="",labels:t,value:n,onPick:r}){return a("span",{className:`cs-v-seg ${e}`,children:t.map((s,i)=>a("button",{"aria-pressed":i===n,className:`cs-v-b${i===
n?" on":""}`,onClick:o(()=>r(i),"onClick"),type:"button",children:s},i))})}o(Ul,"Segment");function cy({assets:e,index:t,state:n=null,opener:r,chat:s,game:i,notes:l,onNotes:c,onSend:d,onClose:p}){let u=fs(
i?.id,i?.sourceDigest),h=s?.lastAssetChange,[f,b]=N(()=>({last:h,paths:new Set}));h&&f.last!==h&&b({last:h,paths:new Set(f.paths).add(h.path)});let g=ue(()=>ib(e,e[t],u,f.paths),[e,t,u,f.paths]),x=g.flatMap(
([,Se])=>Se),[y,S]=N(()=>({key:`turn:${e[t].path}`,path:e[t].path,version:e[t].version,state:n})),w=x.find(Se=>Se.key===y.key)??x.find(Se=>Se.path===y.path)??null,E=y.path,{state:k,asset:v}=Ct(E,f.paths.
has(E)?null:y.version),C=fo(v?.dataUrl,v),M=s?.lastCompleteAt??0,P=Ml(E,M),K=P?.kind??(v?.sprite?"sprite":v?.kind)??"image",A=K==="sprite"?P?.sprite??null:null,_=ue(()=>Nl(al(A)),[A]),R=P?.scenes??[],
T=x.filter(Se=>Se.kind==="background"),B=K==="sprite"?["Alone",...A&&T.length?[Rn]:[],...R.length?["In game"]:[]]:K==="cover"?["Image","In game"]:K==="background"?["Image",...R.length?["In game"]:[]]:
[],[O,L]=N(null),z=B.includes(O)?O:B[0]??"Image",[H,X]=N(null),[V,Q]=N(null),[$,q]=N(0),[le,ce]=N(!0),[ie,Ee]=N(1),[j,te]=N("fit"),[ae,ke]=N(null),[ye,ne]=N(0),Y=G(null),J=G(null),de=G(null),re=oy(de),
pe=_[H]??_.find(Se=>Se.name===y.state)??_[ab(_)]??null,Te=Bl(pe),Ve=Te.includes(V)?V:Te[0]??"",Fe=bs(pe,Ve),Ce=Fe?.frames??[],oe=Ce.length?$%Ce.length:0,xe=(z==="Alone"||z===Rn)&&Ce.length>1,De=z==="A\
lone"&&Ce.length>1,Ae=P?.palette?.colors??null,me=T.find(Se=>Se.key===ae)??T[0]??null,$e=R[ye]??R[0]??null,We=s?.assetChange?.path===E,qe=!!c,Xe=ly(v,P)&&(qe||!!(d&&ap(s))),Ft=w?.name??v?.name??ht(E),
fn=A?.name||Ft,ur=K==="sprite"?[fn,_.length>1?pe?.name:""].filter(Boolean).join(" "):Ft;I(()=>{L(null),te("fit"),q(0),X(null),ne(0),ce(!0)},[E,y.version]),I(()=>q(0),[H,Ve]),I(()=>{if(!xe||!le)return;
let Se=setInterval(()=>q($s=>($s+1)%Ce.length),us(A?.animSpeed)/ie);return()=>clearInterval(Se)},[xe,le,Ce.length,A?.animSpeed,ie]),fe(()=>{let Se=r??document.activeElement,$s=Y.current;return $s?.focus(
{preventScroll:!0}),()=>{let Hs=document.activeElement;Se?.isConnected&&($s?.contains(Hs)||Hs===document.body)&&Se.focus({preventScroll:!0})}},[r]);let Dn=[C?.naturalWidth??0,C?.naturalHeight??0,48];z===
Rn?Dn=[on.width,on.height,48]:z==="In game"&&$e?Dn=[(Number($e.width)||20)*8,(Number($e.height)||18)*8,48]:Fe&&(Dn=[A.canvasWidth,A.canvasHeight,140]);let Ne=j==="fit"?sy(re,...Dn):j,rt=z!=="In game"||
K!=="cover",Ws=o(Se=>{L(Se),te("fit")},"showView"),mr=o(Se=>S({key:Se.key,path:Se.path,version:Se.version}),"pick"),ld=o(Se=>mr(x[(x.indexOf(w)+Se+x.length)%x.length]),"stepPiece"),lm=o(Se=>{ce(!1),q(
(oe+Se+Ce.length)%Ce.length)},"stepFrame"),qs=x.length>1&&w;ny({background:B.includes(Rn)?()=>Ws(z===Rn?"Alone":Rn):null,close:p,note:Xe?()=>J.current?.focus():null,piece:qs?ld:null,play:xe?()=>ce(Se=>!Se):
null,side:De?lm:qs?ld:null,zoom:rt?Se=>te(Se>0?Ii(Ne):Di(Ne)):null},J);let fr;k==="loading"||!C&&k!=="none"?fr=a("span",{className:"cs-b-th lg loading"}):C?z===Rn?fr=a(Zx,{animation:Fe,background:me,colors:Ae,
image:C,scale:Ne,sprite:A,tiles:Ce[oe]}):z==="In game"&&K==="cover"?fr=a(Jx,{game:i,image:C}):z==="In game"&&$e?fr=a(Vx,{highlight:A?.id??null,refresh:M,scale:Ne,scene:$e}):Fe?fr=a(xs,{colors:Ae,flip:Fe.
flip,image:C,scale:Ne,sprite:A,tiles:Ce[oe]}):fr=a(iy,{image:C,scale:Ne}):fr=a("p",{className:"cs-small",children:"This picture could not be loaded."});let pa=null;z==="In game"&&K!=="cover"&&R.length>
1?pa=a(Ul,{labels:R.map(Se=>Se.name),onPick:ne,value:R.indexOf($e)}):z!=="In game"&&Te.length>1&&(pa=a(Ul,{labels:Te,onPick:o(Se=>Q(Te[Se]),"onPick"),value:Te.indexOf(Ve)}));let cm=z!=="In game"&&_.length>
1?a(Ul,{className:"cs-v-states",labels:_.map(Se=>Se.name||fn),onPick:X,value:_.indexOf(pe)}):null,pk=o(Se=>{let{[E]:$s,...Hs}=l;return c(Se?{...Hs,[E]:{name:Ft,text:Se}}:Hs),!1},"saveNote");return a("\
div",{className:"cs-b-dim",onClick:p,children:m("div",{"aria-label":ur,"aria-modal":"true",className:"cs-v",onClick:o(Se=>Se.stopPropagation(),"onClick"),ref:Y,role:"dialog",tabIndex:-1,children:[m("d\
iv",{className:"cs-v-top",children:[a("span",{className:"cs-v-crumb",children:K==="sprite"?`Sprites / ${fn}`:lb(K)??ll[K]??"Image"}),a("h2",{className:"cs-v-name",title:E,children:ur}),a("span",{className:"\
cs-grow"}),a("button",{"aria-label":"Close",className:"cs-b-x",onClick:p,type:"button",children:a(F,{name:"close",size:16})})]}),m("div",{className:"cs-v-cols",children:[a(cb,{notes:l,onPick:mr,sections:g,
selected:w,sprite:A&&_.length?{colors:Ae,direction:Ve,image:C,info:A,onState:X,stateIndex:_.indexOf(pe),states:_}:null}),m("div",{className:"cs-v-main",children:[B.length>1||pa||cm?m("div",{className:"\
cs-v-views",children:[B.length>1?a(Ul,{labels:B,onPick:o(Se=>Ws(B[Se]),"onPick"),value:B.indexOf(z)}):null,cm,a("span",{className:"cs-grow"}),pa]}):null,a(ay,{dark:z===Rn,frameTag:De?`Frame ${oe+1} / ${Ce.
length}`:null,onStep:qs?ld:null,scale:Ne,setZoom:te,stageRef:de,working:We,zoomable:rt,children:fr}),z===Rn?a(ey,{backgrounds:T,onPick:o(Se=>ke(Se.key),"onPick"),picked:me}):null,De?a(ty,{frame:oe,frames:Ce.
length,onFrame:o(Se=>{ce(!1),q(Se)},"onFrame"),onPlaying:ce,onSpeed:Ee,onStep:lm,playing:le,speed:ie}):null,qe?a(Wp,{action:"Save note",disabled:!Xe,initial:l[E]?.text??"",inputRef:J,onSubmit:pk,placeholder:"\
Note on this piece"},E):a(Wp,{action:"Send",disabled:!Xe,inputRef:J,onSubmit:o(Se=>!!Se&&d(Se,Se,[{path:E,name:v?.name??ht(E)}]),"onSubmit"),placeholder:"Ask for a change"},E),a(Xx,{hints:[qs?["↑ ↓",
"Pieces"]:null,De?["← →","Frames"]:qs?["← →","Pieces"]:null,xe?["Space","Play"]:null,rt?["+ −","Zoom"]:null,B.includes(Rn)?["B","Background"]:null,Xe?["N",qe?"Note":"Change"]:null,["Esc","Cl\
ose"]].filter(Boolean)})]})]})]})})}o(cy,"AssetPopup");function dy({ctx:e,games:t,selection:n,onSelect:r,pendingGames:s,localPending:i,changePending:l,loaded:c,libraryError:d,unavailable:p=[],onLibraryChanged:u,playerVisit:h,hardwareOn:f=!1,backendReady:b=!0,
updating:g=!1}){let x=se(Zo),[y,S]=zg(e),[w,E]=N(null),[k,v]=N(null),C=Qx({backendReady:b,changePending:l,ctx:e,games:t,loaded:c,localPending:i,onLibraryChanged:u,onSelect:r,pendingGames:s,playerVisit:h,
selection:n,unavailable:p}),{builds:M,composerKey:P,discard:K,draftOptions:A,draftPick:_,elsewhere:R,entries:T,fresh:B,game:O,inlinePlayer:{onClosePlayer:L,onFrame:z,onPlay:H,playerOpen:X},library:V,opening:Q,
pendingItem:$,refuseWhileUpdating:q,select:le,selected:ce,send:ie,setDraftPick:Ee,shownChat:j,shownStored:te,startGame:ae,startingGame:ke,startOver:ye,stopEditing:ne,stored:Y,title:J,unreadable:de,waitingForSelection:re}=C,
[pe,Te]=N(null);I(()=>Te(null),[te,O?.id]);let Ve=o((Xe,Ft,fn,ur)=>ie(Xe,fn??[],Ft??Xe,ur),"sendFromTurn"),Fe=a(Jh,{entries:T,library:V,onRequestSeen:o(()=>v(null),"onRequestSeen"),request:k,onDiscard:o(
Xe=>K(Xe),"onDiscard"),onOpenChat:An,onSelect:le,onStop:ne,selected:ce,title:J}),Ce=Db({chat:j,ctx:e,game:O,hardwareOn:f,onLibraryChanged:u,onPlay:H,pending:$,playing:X,send:o(Xe=>ie(Xe),"send")}),oe=ce===
"new"?a("header",{className:"cs-b-head",children:Fe}):m("header",{className:"cs-b-head",children:[Fe,Ce?Ce.track:a(Wh,{builds:M,chat:j,game:O}),Ce?null:a("span",{className:"cs-grow"}),O&&!R?a(xr,{name:"\
build.gameActions",props:{ctx:e,game:O,busy:!!(g||j?.busy)}}):null,O&&!R?a(qh,{builds:M,busy:!!(j?.busy||j?.opening||j?.missing||j?.failure||ke||g),game:O,stored:te,onRestore:o((Xe,Ft,fn)=>!q()&&zh(O.
id,Xe,Ft,fn,(ur,Dn)=>ie(ur,[],Dn,{mustLand:!0}),u),"onRestore"),onShow:o(Xe=>E({key:Xe,stored:te}),"onShow")},O.id):null,$&&!j?.busy?a(U,{onClick:o(()=>{K($)},"onClick"),size:"sm",variant:"ghost",children:"\
Discard"}):null]}),xe=j?.runtime&&j.busy?j.items?.find(Xe=>(Xe.kind==="clarify"||Xe.kind==="approval")&&!Xe.answered):null,De=a("div",{className:"cs-b-hello",children:m("div",{className:"cs-col",children:[
a("p",{className:"cs-small",children:Q?"Opening the conversation…":`Tell ${we} what to make or change in ${J}.`}),Q?a("div",{className:"cs-b-skel",children:[a("i",{},"a"),a("i",{},"b"),a("i",{},"c")]}):
null]})}),Ae=d||(de?"Could not read the selected game.":null),me=Ae?a("p",{className:"cs-error cs-b-library-error",role:"alert",children:Ae},"library-error"):null,$e;re?$e=Ae?null:a("div",{className:"\
cs-b-empty",children:a(He,{quiet:!0,children:"Reading your games…"})}):R?$e=a("div",{className:"cs-b-empty",children:a("p",{className:"cs-small",children:`This game’s conversation is in the ${O.session.
profileName?`“${O.session.profileName}”`:"other"} Hermes profile. Switch to that profile to keep working on it here.`})}):j?.missing?$e=m("div",{className:"cs-b-empty",children:[a("p",{className:"\
cs-small",children:"This game’s conversation was removed from Hermes. The game itself is fine."}),O?a(U,{disabled:ke,onClick:ye,size:"sm",children:"Start a new conversation"}):null]}):j?.failure?$e=
m("div",{className:"cs-b-empty",children:[a("p",{className:"cs-error",children:`Could not open this conversation: ${j.failure}`}),a(U,{onClick:o(()=>{hi(te)},"onClick"),size:"sm",variant:"outline",children:"\
Try again"})]}):(!j?.items?.length||j.unsettled)&&!j?.busy?$e=a("div",{className:"cs-b-tx",children:m("div",{className:"cs-b-col",children:[De,(X||Cn(O))&&!Q?a("div",{className:"cs-b-her",children:X?a(
Ss,{ctx:e,game:O,onSend:Ve,note:null,onClose:L,onFrame:z,stored:te},`player:${O.id}`):a(wo,{game:O,onPlay:H,state:"ready"})}):null]})}):$e=a($x,{chat:j,ctx:e,empty:De,game:O,onClosePlayer:L,onFrame:z,
onPlay:H,onSend:Ve,focusTurn:w?.stored===te?w:null,onFocusHandled:E,playerOpen:X,stored:te},te??"none");let We=!re&&a(ag,{busy:!!j?.busy,game:O,fresh:B,disabled:!!(!b||g||ke||R||j?.opening||j?.missing||
j?.failure||!B&&!j?.runtime),onSend:ie,onStop:o(()=>{sp(te)},"onStop"),picker:R||j?.missing?null:B?a(wp,{ctx:e,disabled:ke||g,onPick:Ee,options:A,pick:_}):te?a(yg,{chat:j,ctx:e,disabled:!j?.runtime,stored:te}):
null,placeholder:g?"hermretro is updating. You can send again in a moment.":ke?"Starting the conversation…":j?.busy?`Reply to ${we}…`:Ce?.placeholder??`Tell ${we} what to change in ${J}…`,status:j?
a(Ax,{chat:{...j,stored:te},onStop:o(()=>{sp(te)},"onStop")}):null,ask:xe&&te?a(kx,{item:xe,stored:te},xe.requestId??"prompt"):Ce?.ask??null,review:Ce?.review??null,stored:te,draftKey:Y??O?.id??null},
`composer:${P}`),qe=ce==="new"?m("div",{className:"cs-b-chat cs-b-attract",children:[a($o,{id:"platformer"},"level"),oe,me,a(sb,{onStart:ae,updating:g,picker:a(wp,{ctx:e,onPick:Ee,options:A,pick:_,up:!1})},
"new"),a(Zh,{entries:T,onAll:o(Xe=>v(Ft=>({view:Xe,seq:(Ft?.seq??0)+1})),"onAll"),onSelect:le,others:V},"shelf")]}):m("div",{className:"cs-b-chat",children:[oe,me,m("div",{className:"cs-b-body",children:[
...Ce?[m("div",{className:"cs-b-plan",children:[m("div",{className:"cs-b-plan-main",children:[a(_r.Provider,{value:Ce.view,children:$e},"body"),We]},"main"),Ce.sheet]},"plan")]:[$e,We],pe?a(cy,{...pe,
chat:j,game:O,notes:Ce?.notes,onClose:o(()=>Te(null),"onClose"),onNotes:Ce?.onNotes,onSend:te?(...Xe)=>jh(te,...Xe):null},"popup"):null]})]}),mn=ce!=="new"&&j&&x?.stored===te?a(Qg,{chat:j,onWidth:S,picked:x,
stored:te,width:y},`helper:${te}:${x.key}`):null;return a(Ut.Provider,{value:vx(O,j?.items??[]),children:a(Dr.Provider,{value:Te,children:m("div",{className:"cs-b","data-helper":mn?"true":void 0,style:mn?
Ug(y):void 0,children:[qe,mn]})})})}o(dy,"BuildPage");async function OE(e){if(Nt())throw new Error(Xt);let{data:t}=await Ot(ya,{create:!e.studio?.exists},24e4);if(!t?.ok)throw new Error(t?.error||"The profile could not be set up.")}o(OE,"createStudioProf\
ile");var qp=null;function $p(e){return qp??=OE(e).finally(()=>{qp=null}),qp}o($p,"createStudioProfileOnce");var ql=[W,"install"],Oi="installStartPending",py="start_admitted",GE=6e4,LE=new Set(["idle","running","done","failed","cancelled","interrupted"]),an="The install status could not be confirmed.",FE="Th\
e game tools are being installed.";function Cs(e,t=!1){let n=e?.install,r=typeof n?.run_id=="string"&&!!n.run_id.trim();return e?.ok===!0&&LE.has(n?.state)&&(!t||n.state!=="idle")&&(n.worker_left===void 0||
typeof n.worker_left=="boolean")&&(t?r:n.state!=="running"||r)}o(Cs,"confirmedInstall");function sn(e){return e.storage.get(Oi,null)}o(sn,"pendingStart");function my(e){return typeof e?.boot_id=="stri\
ng"&&!!e.boot_id&&Number.isFinite(e.deadline)&&e.deadline>0}o(my,"validAdmission");function Ur(e,t){return my(e)&&e.boot_id===t?.boot_id&&e.deadline===t?.deadline}o(Ur,"sameAdmission");function Hp(e){
return e?.install?.state==="running"||e?.install?.elsewhere===!0||e?.install?.worker_left===!0}o(Hp,"installBusy");async function uy(e,t){let n;try{let s={action:"status"};t&&(s.admission=t.admission);
let{data:i}=await Ot(Ln,s,3e4);if(Cs(i))return i;n=i}catch(s){let{message:i,notLoaded:l}=be(s);n={error:i,unsupported:l}}let r=e.getQueryData(ql);return{...r,...n,ok:!1,install:r?.install,code:n?.code,
expired_admission:void 0,unsupported:!!n?.unsupported,error:n?.error||an}}o(uy,"fetchInstall");function Wl(e,t){return e&&t?.ok===!0&&Ur(e.admission,t.expired_admission)}o(Wl,"expired");function Yp({ctx:e,
enabled:t,polling:n}){let r=Le(),s=G(!1),[i,l]=N(null),c=sn(e),d=Ke({queryKey:ql,queryFn:o(()=>uy(r,sn(e)),"queryFn"),enabled:t,refetchInterval:t?w=>{let E=w?.state?w.state.data:w;return sn(e)||E?.ok===
!1||Hp(E)?1500:n?5e3:!1}:!1,staleTime:1e3,retry:!1}),p=!d.isError&&Cs(d.data),u=Hp(d.data),h=c&&!Wl(c,d.data),f=i===!0||!!h&&Ur(i,c.admission),b=d.isError?be(d.error).message:d.data?.error,g=h&&(c.error||
an)||!p&&(b||d.data&&an)||null,x=!h&&!u&&p;return I(()=>{Wl(c,d.data)&&Ur(c.admission,sn(e)?.admission)&&e.storage.set(Oi,null)},[e,c,d.data]),{...d,busy:u,canStart:x,start:o(async()=>{if(!t||!x||s.current||
sn(e)||Nt())return null;s.current=!0,l(!0);let w=null;try{let{data:E}=await Ot(Ln,{action:"prepare_start"},3e4);if(E?.ok!==!0||!my(E.admission))return{ok:!1,error:E?.error||an};if(sn(e)||Nt())return null;
if(e.storage.set(Oi,{admission:E.admission}),!Ur(E.admission,sn(e)?.admission))return{ok:!1,error:an};w=E.admission}catch(E){return{ok:!1,error:be(E).message||an}}finally{s.current=!1,l(w)}try{let E;try{
E=(await Ot(Ln,{action:py,admission:w},GE)).data}catch(C){E={error:be(C).message}}let k=Ur(w,E?.admission)&&Cs(E,!0),v=E?.ok===!1&&(Ur(w,E.admission)&&typeof E.code=="string"&&!!E.code&&E.code!=="UNAV\
AILABLE"||E.error===`Unknown action '${py}'.`);if(!Ur(w,sn(e)?.admission))return null;if(k){if(await r.cancelQueries({queryKey:ql}),!Ur(w,sn(e)?.admission))return null;r.setQueryData(ql,E)}if(k||v)e.storage.
set(Oi,null);else{let C=E?.error||an;e.storage.set(Oi,{admission:w,error:C}),E={...E,ok:!1,code:"UNAVAILABLE",error:C}}return d.refetch?.(),E}finally{l(E=>E===w?null:E)}},"start"),starting:f,unavailable:g,
confirmIdle:o(async()=>{let w=sn(e),E=await uy(r,w),k=sn(e);return s.current||Hp(E)?FE:w&&!Wl(w,E)||k&&!Wl(k,E)?k?.error||w?.error||an:Cs(E)?null:E.error},"confirmIdle"),updateBlock:g||(p?null:an)}}o(
Yp,"useInstall");function jE(e){if(!e)return{ok:!1,label:"Unknown"};let t=parseInt(String(e.required??"22"),10)||22,n=parseInt(String(e.version??"").replace(/^v/i,""),10);return{ok:!!e.found&&Number.isFinite(n)&&n>=t,
required:t,version:e.found?e.version:null}}o(jE,"nodeState");var fy=["firmware","devmode","devicecli","hardware"],zE=["profile","toolchain",...fy],UE={profile:"Create the hermretro profile",toolchain:"\
Install the game toolchain",firmware:"Update your Chromatic",devmode:"Activate Developer Mode",devicecli:"Install ModRetro's device software",hardware:"Turn on hardware tools"},Ns={firmware:"firmwareD\
one",devmode:"devmodeDone"};function Gi(e){let[t,n]=N(()=>({...Ue(e,"setup",{})??{}}));return[t,o(s=>n(i=>{let l={...i,...s};return ve(e,"setup",l),l}),"update")]}o(Gi,"useSetupMemory");function WE(e,t){
let n=t.data,r=e.engine??{};if(t.isError||n&&!n.ok)return"error";if(!n)return"checking";let s=r.verified===!1&&!e.restart_needed;return(n.missing_required??[]).length||!r.present||s?"todo":"done"}o(WE,
"toolchainState");function Li({backend:e,status:t,doctor:n,memory:r}){let s=e==="ok"?t.data:null,i=s?.deps?.device_cli,l={profile:s?!s.profile||s.profile.is_studio&&s.profile.studio?.claude_login?.signed_in!==
!1?"done":"todo":"waiting",toolchain:s?jE(s.node).ok?WE(s,n):"blocked":"waiting",firmware:r.firmwareDone?"done":"todo",devmode:r.devmodeDone?"done":"todo",devicecli:i?i.state==="installed"||i.state===
"bundled"?"done":i.state==="unsupported"?"blocked":"todo":"waiting",hardware:s?s.hardware_enabled?"done":"todo":"waiting"};return zE.map(c=>({id:c,title:UE[c],hardware:fy.includes(c),manual:c in Ns,state:l[c],
complete:l[c]==="done"}))}o(Li,"computeSteps");var Bs={profile:"Studio profile",toolchain:"Game toolchain",firmware:"Firmware",devmode:"Developer Mode",devicecli:"Device software",hardware:"Hardware t\
ools"};var qE=66e4;function $E(e,t){return e.id==="profile"&&!!t?.is_studio&&t.studio?.claude_login?.signed_in===!1}o($E,"needsClaude");function HE(e){return e?.ok?e.claude_login?.via==="token"?"Claude is st\
ill not signed in: the studio's CLAUDE_CODE_OAUTH_TOKEN is used first, and it does not work.":"Claude is still not signed in.":e?.error||"The Claude sign-in did not finish."}o(HE,"signInError");function Qp({
canUseBackend:e,ready:t,scope:n,onSignedIn:r}){let[s,i]=N([]),l=G(null);fe(()=>(l.current={scope:n,onSignedIn:r},()=>{l.current=null}));let c=s.includes(n);return{working:c,disabled:c||!t,signIn:o(async()=>{
if(!e())return;let p=n;i(u=>[...u,p]);try{let u=await ft(ei,{},qE);if(u?.claude_login?.signed_in!==!0)throw new Error(HE(u));let h=l.current;if(h?.scope!==p)return;D.notify({kind:"success",message:"Si\
gned in to Claude"}),await h.onSignedIn()}catch(u){l.current?.scope===p&&D.notify({kind:"error",message:Qe(u,"sign in to Claude")})}finally{i(u=>u.filter(h=>h!==p))}},"signIn")}}o(Qp,"useClaudeSignIn");
function YE(e,t,n){return t?{text:n.working?"Waiting for the Claude sign-in…":`${Bs[e.id]} needs attention: Claude is not signed in.`,button:{disabled:n.disabled,onClick:o(()=>{n.signIn()},"onClick"),
children:"Sign in to Claude"}}:{text:`${Bs[e.id]} needs attention: ${e.title.toLowerCase()} again to keep building games.`,button:{onClick:o(()=>D.navigate(Lo),"onClick"),children:"Repair"}}}o(YE,"ban\
nerParts");function Vp({step:e,profile:t,signIn:n}){let{text:r,button:s}=YE(e,$E(e,t),n);return m("div",{className:"cs-repair",role:"status",children:[a(F,{name:"warning",size:14}),a("span",{children:r}),
a(U,{...s,size:"sm",variant:"outline"})]})}o(Vp,"RepairBanner");var hy=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAAPAAAAEGCAMAAABsN+gQAAABIFBMVEUJFSuaoJ8NFjA1WJyk2LY2WJvRoY1qlJU1VphobXOX","bG/y7NFTbZHko2bazqc3Wpj+xnE0TF5KZa4fLFVCZrNDZ7iJbYUjL2hOcc2WhXgVVmy\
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
A81WkD8APwA/AD8APwA/AD8APwF+n/X+apc0WXu32awAAAABJRU5ErkJggg=="].join("");var gy=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAADkAAAAHCAYAAACyaOVYAAAAnUlEQVR42sVUwRGAIAxLOaZgATZxaDZhAdbAF3e9XilU8ewH","FUlKEqCUrw4ArRYCAPl+ugY+rx2uN30F/FStFpLCflXRo7zmdspXHyP/pj17ndZEsHi\
0/1stFPhiqegsylb0tIZma1dHRROI","J8Di4RjRUs3azMwdzT0rjhqGN76rlMQTIE/P5HBT4p/mCzubG82cviCsmEo+OefBvAFV963KDkTfqQAAAABJRU5ErkJggg=="].join("");var $l=["Downloading and checking the new version","Loading it into the hermretro profile","Refreshing this page"],Wr="update",ln="updatePending",QE=3e5;function Qt(e,t,n,r){return e.route?D.requestProfile(
e.route,t,n,r):D.request(t,n,r)}o(Qt,"requestOn");async function Jp(e){let t=e?.linked?null:e?.profile??null;if(!t)return null;let n=null;try{n=D.state.profile?.get?.()??null}catch{n=null}if(t===n)return{
route:null,profile:t};if(typeof D.profileRoutes!="function"||typeof D.requestProfile!="function")return null;let s=(await D.profileRoutes().catch(()=>[])??[]).find(i=>Je(i)===t);return s?{route:s,profile:t}:
null}o(Jp,"installTarget");async function Hl(e=!1){let t=Me(),n=mt();if(n)return{route:n.route,profile:Be,owner:t};if(typeof D.profileRoutes!="function"||typeof D.requestProfile!="function"){if(e)throw new Error(
"this Hermes cannot reach the hermretro profile from here");return null}let s=(await D.profileRoutes()??[]).find(i=>Je(i)===Be&&(i.connectionId??"local")===(t.connectionId??"local"));if(s)return{route:s,
profile:Be,owner:t};if(e)throw new Error("the hermretro profile is not reachable right now");return null}o(Hl,"studioReloadTarget");var VE=new Set(["starting","working","waiting","streaming"]);async function cn(e){
if(!e)return[];let t=await Qt(e,"session.active_list",{},15e3);if(!Array.isArray(t?.sessions))throw new Error("The studio could not confirm active chats.");return t.sessions.filter(n=>VE.has(n?.status)).
map(n=>String(n.title||n.preview||"a chat").trim())}o(cn,"busyChats");function Rs(e,t="update"){let n=e.slice(0,2).map(r=>`"${r}"`).join(" and ");return e.length===1?`A game is being built in ${n}. Yo\
u can ${t} when it finishes.`:`Games are being built in ${e.length} chats (${n}${e.length>2?"…":""}). You can ${t} when they finish.`}o(Rs,"busySentence");function by(e){return(Array.isArray(e?.plugins)?
e.plugins:[]).find(n=>n?.name===W||n?.key===W)??null}o(by,"pluginRow");async function Yl(){let e=globalThis.window?.hermesDesktop?.reconcileDesktopPlugins;if(typeof e!="function")return!1;try{return await e(),
!0}catch{return!1}}o(Yl,"refreshDesktopHalf");async function JE(e){if(e.owner&&e.owner!==Me())return!1;let t=e.route;if(!t?.connectionId){let s=e.owner;if(!s||typeof D.profileRoutes!="function")return!1;
let i=Je(t)??e.profile??s.profile;if(t=(await D.profileRoutes())?.find(c=>c.connectionId===(s.connectionId??"local")&&Je(c)===i),!t||s!==Me())return!1}let n=o(s=>D.requestProfile(t,"plugins.manage",{action:"\
toggle",name:W,enable:s},6e4),"toggle");await n(!1).catch(()=>null);let r=null;for(let s=0;s<2&&!r?.ok;s+=1)r=await n(!0).catch(()=>null);if(!r?.ok)throw new Error("hermretro could not be switched bac\
k on in the hermretro profile.");return!!r.gateway_reloaded&&!r.restart_required}o(JE,"reloadStudio");async function xy({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:s=o(()=>{},"onWaiting"),
waitMs:i=2e3,checkTries:l=5}){if(e&&t.profile===Be&&e.profile!==Be){let d=await r();if(d)return{ok:!1,error:d};let p;try{p=await Qt(e,ya,{},24e4)}catch(u){p={ok:!1,error:String(u?.message??u)}}if(!p?.
ok)return{ok:!1,error:`the hermretro profile's settings were not updated (${p?.error??"no answer"})`}}for(let d=0;;){let p;try{p=await n(),d=0}catch(u){if(d+=1,d>=l)return{ok:!1,error:`Could not check\
 whether a game is being built (${String(u?.message??u)})`};p=null}if(p&&!p.length)break;p&&s(p),await new Promise(u=>globalThis.setTimeout(u,i))}s(null);let c=await r();if(c)return{ok:!1,error:c};try{
return{ok:!0,reloaded:await JE(t)}}catch(d){return{ok:!1,error:String(d?.message??d)}}}o(xy,"loadIntoStudio");async function Ql({install:e,studio:t,options:n={},resume:r=!1,busy:s=o(async()=>[],"busy"),
confirmInstallIdle:i,onStep:l=o(()=>{},"onStep"),onWaiting:c=o(()=>{},"onWaiting"),installed:d=o(()=>{},"installed"),refused:p=o(()=>{},"refused"),remember:u=o(()=>{},"remember"),waitMs:h=2e3,checkTries:f=5}){
let b;try{b=await s()}catch(w){return{kind:"failed",error:`Could not check whether a game is being built (${String(w?.message??w)})`}}if(b.length)return{kind:"busy",chats:b};let g=await i();if(g)return{
kind:"failed",error:g};l(0),d();let x=o(w=>(r||p(),w),"refuse"),y;try{y=await Qt(e,"plugins.manage",{action:"update",name:W,...n},QE)}catch(w){let E=String(w?.message??w??"The update did not finish.");
return typeof w?.code=="number"?x({kind:"failed",error:E}):{kind:"partial",error:`Hermes's answer was lost (${E}), so the update may not have finished`}}if(y?.scan_blocked){let w=Array.isArray(y.scan_findings)?
y.scan_findings:[];return x(y.scan_verdict==="caution"&&!n.force?{kind:"review",findings:w,lines:[],retry:{...n,force:!0}}:{kind:"blocked",error:`Hermes's security check stopped this version (${y.scan_verdict??
"blocked"}).`})}if(y?.consent_required)return x(n.accept_capabilities?{kind:"failed",error:y.error??"Hermes did not apply the update."}:{kind:"review",findings:[],lines:Array.isArray(y.delta_lines)?y.
delta_lines:[],retry:{...n,accept_capabilities:!0}});if(!y?.ok)return x({kind:"failed",error:y?.error??"The update did not finish."});if(y.unchanged&&!r)return x({kind:"current"});let S=!!y.restart_required;
if(l(1),t&&t.profile!==e.profile){let w=await xy({install:e,studio:t,busy:s,confirmInstallIdle:i,onWaiting:c,waitMs:h,checkTries:f});if(!w.ok)return{kind:"partial",error:w.error};S=!w.reloaded||S}return l(
2),u({result:"updated",restart:S,at:Date.now()}),{kind:"updated",restart:S,pageRefreshed:await Yl()}}o(Ql,"runUpdate");async function Vl({install:e,studio:t,busy:n=o(async()=>[],"busy"),confirmInstallIdle:r,
loadedNow:s=o(()=>{},"loadedNow"),onWaiting:i,waitMs:l,checkTries:c}){let d;try{d=await n()}catch(u){return{kind:"failed",error:`Could not check whether a game is being built (${String(u?.message??u)}\
)`}}if(d.length)return{kind:"busy",chats:d};let p=await xy({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:i,waitMs:l,checkTries:c});return p.ok?p.reloaded?(s(),{kind:"reloaded",pageRefreshed:await Yl()}):
{kind:"restart"}:{kind:"failed",error:p.error}}o(Vl,"runReload");var Ms="Restart Hermes to load the updated plugin.";function XE(e){if(e?.ok===!0)return e;throw Object.assign(new Error(e?.error||"HermRetro could not confirm setup."),{answered:e?.ok===!1,code:e?.code,
browser:e?.browser,source:e?.source})}o(XE,"requireAnswer");function ko({owner:e,route:t,revision:n}){return e===Me()&&bn(e,t,n)}o(ko,"bindingCurrent");function Ps(e){return e?.state==="repair_profile"||
e?.profile_state==="owned"&&!e.studio_route&&["installing","verify","connect","repair"].includes(e.state)}o(Ps,"repairable");async function yy(e,t,n={},r=6e4){let{route:s}=e,i=o(()=>ko(e),"current");if(!i())
throw new Error("The studio connection changed.");let l=s?await D.requestProfile(s,t,n,r):await D.request(t,n,r);if(!i())throw new Error("The studio connection changed.");return l}o(yy,"readAt");async function at(e,t,n,r){
return XE(await yy(e,t,n,r))}o(at,"requestAt");async function Jl(e){return!!(await at(e,St,{sync:!1})).restart_needed}o(Jl,"restartNeeded");async function Fi(e){let t=Dt.get(),n={owner:e,revision:t,route:null},
r;try{if(r=await at(n,Gn),r.studio_route||["welcome","conflict"].includes(r.state))return{...n,data:r}}catch(c){if(!be(c).notLoaded)throw c}let i=((typeof D.profileRoutes=="function"?await D.profileRoutes():
[])??[]).filter(c=>!c?.connectionId||c.connectionId===(e.connectionId??"local")).sort((c,d)=>+(Je(d)===Be)-+(Je(c)===Be)),l=!1;for(let c of i){if(r&&Je(c)!==Be)continue;let d={owner:e,revision:t,route:c},
p;try{p=await at(d,Gn)}catch(u){if(be(u).notLoaded)continue;throw u}if(!(r&&p.installation!==r.installation)){if(p.studio_route||!r)return{...d,data:p,stale:!p.studio_route&&Je(c)===Be};l||=p.session===
r.session}}if(r)return{...n,data:r,stale:l};for(let c of[...i.filter(d=>Je(d)===Be),null,...i.filter(d=>Je(d)!==Be)]){let d={owner:e,revision:t,route:c};try{let p=await at(d,St,{sync:!1});if(p.plugin?.
id==="hermretro"){let u=Je(c)??p.profile?.name??e.profile,h=i.find(f=>f.connectionId===(e.connectionId??"local")&&f.targetProfile===u&&f.profile===(c?.profile??e.profile));return{...d,activationRoute:h,
data:{state:"legacy",status:p}}}}catch(p){if(!be(p).notLoaded)throw p}}throw new Error("Reconnect to a gateway with the current HermRetro plugin.")}o(Fi,"readFirstRun");async function Xp(e,t=!1){let n=await Fi(
Me());if(!n.data.studio_route||n.data.session!==e)throw new Error("Reconnect to HermRetro to load models.");let r=await yy(n,"model.options",t?{refresh:!0}:{},3e4);if(!Array.isArray(r?.providers))throw new Error(
"Studio models are unavailable.");return r.providers}o(Xp,"studioModels");async function ZE(e){let{status:t}=e.data,n=Je(e.route)??e.owner.profile;if(t.profile?.studio?.exists&&!t.profile?.is_studio&&n!==Be)throw new Error("Reconnect the hermretro profile before loading the\
 update.");let r=e.activationRoute;if(!r)throw new Error(Ms);let s={profile:n,route:r},i=await Vl({install:null,studio:s,busy:o(()=>cn(s),"busy"),loadedNow:o(()=>{if(!ko(e))throw new Error("The studio\
 connection changed.")},"loadedNow"),confirmInstallIdle:o(async()=>{let l=await at({...e,route:r},Ln,{action:"status"});return Cs(l)?l.install.state==="running"||l.install.elsewhere||l.install.worker_left?
"The game tools are being installed.":null:an},"confirmInstallIdle")});if(i.kind==="busy")throw new Error(Rs(i.chats,"reload"));if(i.kind==="failed")throw new Error(i.error);if(i.kind==="restart")throw new Error(
Ms)}o(ZE,"activate");function wy({binding:e,reload:t}){let[n,r]=N(!1),[s,i]=N(""),l=o(async()=>{r(!0);try{await ZE(e),ko(e)&&t()}catch(c){ko(e)&&i(c.message)}finally{r(!1)}},"load");return m("section",
{className:"cs-fr-state",children:[a("h2",{children:"Load the current HermRetro plugin"}),s&&a("p",{role:"alert",children:s}),e?.data.status.restart_needed&&a("button",{disabled:n,onClick:l,children:"\
Load updated plugin"}),a("button",{disabled:n,onClick:o(()=>D.navigate(Fo),"onClick"),children:"Open plugin settings"}),a("button",{disabled:n,onClick:t,children:"Check again"})]})}o(wy,"LegacyGateway");function Xl({row:e,keys:t,setKeys:n,busy:r,onSave:s}){return m("form",{className:"cs-fr-key",onSubmit:o(i=>{i.preventDefault(),s()},"onSubmit"),children:[...e.keys.map(i=>a("input",{type:"password",autoComplete:"\
off",placeholder:i,"aria-label":i,disabled:r,value:t[i]??"",onChange:o(l=>n({...t,[i]:l.target.value}),"onChange")},i)),a("button",{type:"submit",disabled:r||!e.keys.some(i=>t[i]?.trim()),children:"Sa\
ve"})]})}o(Xl,"ImageKeyForm");function nr({id:e,label:t}){let n=dl(e);return n?m("span",{className:"cs-fr-logo","aria-hidden":!0,children:[a("img",{alt:"",src:n.light}),a("img",{alt:"",src:n.dark})]}):a("b",{"aria-hidden":!0,children:t.
slice(0,1)})}o(nr,"ProviderLogo");var Mn=o(e=>e.status==="ready","readyImage"),Zl=o(e=>e.price?`${e.label} · ${e.price}`:e.label,"pricedModel"),vy=o(e=>e.default??e.models[0]?.id??"","defaultModel");function ec({request:e,ready:t=!0,
fallback:n=!0}){let[r,s]=N(null),[i,l]=N(null),[c,d]=N(null),[p,u]=N(""),[h,f]=N(null),[b,g]=N({}),[x,y]=N(""),[S,w]=N(!1),[E,k]=N(0),v=G(null);I(()=>{if(!t)return;let A=!0;return s(null),l(null),f(null),
g({}),y(""),e("image_options").then(_=>{A&&(v.current=_.selected,s(_.providers),l((_.providers.find(R=>R.id===_.selected.provider&&Mn(R))??(n?_.providers.find(Mn):null))?.id??null))},_=>{A&&y(_.message)}),
()=>{A=!1}},[e,E,t]),I(()=>{if(!i)return;let A=!0;return d(null),u(""),e("image_models",{provider:i}).then(_=>{if(!A)return;let R=v.current.provider===i&&_.models.some(T=>T.id===v.current.model);d(_.models),
u(R?v.current.model:vy(_))},_=>{A&&y(_.message)}),()=>{A=!1}},[e,i]);let C=o(async A=>{w(!0),y("");try{return await A()}catch(_){y(_.message)}finally{w(!1)}},"run"),M=o(async(A,_,R=e)=>{await R("image\
_select",{provider:A,model:_}),v.current={provider:A,model:_}},"select"),P=o((A,_=e)=>C(async()=>{let R;for(let B of A.keys)b[B]?.trim()&&(R=await _("image_key",{provider:A.id,name:B,value:b[B]}));if(!R)
return!1;s(R.providers),g({});let T=R.providers.some(B=>B.id===A.id&&Mn(B));return T&&f(null),T}),"saveKeys"),K=r?.find(A=>A.id===i);return{rows:r,picked:i,setPicked:l,models:c,model:p,setModel:u,adding:h,
setAdding:f,keys:b,setKeys:g,error:x,busy:S,run:C,saveKeys:P,chosen:K,others:(r??[]).filter(A=>A!==K),reload:o(()=>k(A=>A+1),"reload"),choose:o(A=>C(async()=>{await M(i,A),u(A)}),"choose"),use:o((A,_=e)=>C(
async()=>(await M(A,vy(await _("image_models",{provider:A})),_),l(A),!0)),"use")}}o(ec,"useImagePicker");function tc({request:e,read:t,onDone:n,onCancel:r}){Qn(t);let[s,i]=N(!1),{rows:l,picked:c,setPicked:d,models:p,model:u,setModel:h,adding:f,setAdding:b,keys:g,setKeys:x,error:y,busy:S,run:w,saveKeys:E,
chosen:k,others:v,reload:C}=ec({request:e}),M=o(A=>Mn(A)?a("button",{type:"button",disabled:S,onClick:o(()=>d(A.id),"onClick"),children:"Use"}):m("span",{children:[!!A.keys.length&&f!==A.id&&a("button",
{type:"button",disabled:S,onClick:o(()=>{x({}),b(A.id)},"onClick"),children:"Add key"}),A.status==="needs_sign_in"&&a("button",{type:"button",onClick:o(()=>D.navigate(ha),"onClick"),children:"Sign in"})]}),
"actions"),P=o(A=>[m("div",{className:"cs-fr-row cs-fr-act",children:[a(nr,{id:A.id,label:A.label}),a("strong",{children:A.label}),M(A)]},A.id),f===A.id&&a(Xl,{row:A,keys:g,setKeys:x,busy:S,onSave:o(async()=>{
await E(A)&&d(A.id)},"onSave")},`${A.id}-key`)],"line"),K=o((A,_)=>_.length?[a("div",{className:"cs-fr-group",children:A},A),..._.flatMap(P)]:[],"group");return m("section",{className:"cs-fr-providers",
"aria-label":"Image generation",children:[m("div",{className:"cs-fr-list-head",children:[a("h2",{children:"Image generation"}),l&&a("span",{children:`${l.filter(Mn).length} ready`})]}),!l&&!y&&a(He,{quiet:!0,
children:"Finding image providers…"}),k&&m("div",{className:"cs-fr-one",children:[a(nr,{id:k.id,label:k.label}),m("div",{children:[a("strong",{children:k.label}),a("small",{children:"Ready"})]}),a("\
select",{"aria-label":"Model",disabled:S||!p,value:u,onChange:o(A=>h(A.target.value),"onChange"),children:(p??[]).map(A=>a("option",{value:A.id,children:Zl(A)},A.id))})]}),k&&!!v.length&&m("button",{type:"\
button",className:"cs-fr-toggle","aria-expanded":s,onClick:o(()=>i(!s),"onClick"),children:[a("span",{children:"Other providers"}),a("span",{children:`${v.length} ${s?"⌄":"›"}`})]}),l&&(s||!k)&&a(
"div",{children:[...K("Ready",v.filter(Mn)),...K("Needs setup",v.filter(A=>!Mn(A)))]}),y&&a("p",{role:"alert",children:y}),m("div",{className:"cs-fr-actions",children:[a("button",{type:"button",className:"\
cs-fr-primary",disabled:S||!k||!u,onClick:o(()=>{w(async()=>{await e("image_select",{provider:c,model:u}),n()})},"onClick"),children:r?"Save":"Continue"}),y&&a("button",{type:"button",disabled:S,onClick:C,
children:"Refresh"}),r?a("button",{type:"button",disabled:S,onClick:r,children:"Cancel"}):a("button",{type:"button",disabled:S,onClick:o(()=>{w(async()=>{await e("skip_image"),n()})},"onClick"),children:"\
Skip for now"})]})]})}o(tc,"ImagePicker");var nc=o(e=>"pendingProviderDefault:"+e,"key");function ky(e,t,n,r,s){let i=Ue(e,nc(t));if(i?.visit===n&&i.localOnly===s&&JSON.stringify(i.pick)===JSON.stringify(r))return i.id;let l=Date.now().toString(
36)+"-"+Math.random().toString(36).slice(2),c={visit:n,id:l,pick:r,localOnly:s,before:Ue(e,"buildModel")};if(!ve(e,nc(t),c))throw new Error("Could not save model preferences.");return l}o(ky,"stagePre\
ference");function qr(e,{session:t,provider_finish:n}){if(!e||!t||!n)return;let r=Ue(e,nc(t));!r||r.visit!==n.visit||r.id!==n.id||(JSON.stringify(Ue(e,"buildModel"))===JSON.stringify(r.before)&&bp(e,r.
pick),ve(e,nc(t),null))}o(qr,"reconcilePreference");function Ay({connections:e,models:t,save:n,refresh:r,back:s,localOnly:i}){let[l,c]=N(null),d=e.map(w=>({...w,studio:Yo(t,w.provider)})).filter(w=>w.studio?.authenticated&&w.studio.models?.length),p=l?
d.find(w=>w.provider===l.provider):d[0],u=p?.studio,h=l?u?.models.includes(l.model)?l.model:"":u?.models[0],f=u?.capabilities?.[h],b=!h||Br(f)?[]:Rr(f),g=l?.effort??"",x=h&&(!g||b.some(([w])=>w===g)),
y=o(()=>{if(!x)return;let w={provider:p.provider,model:h,...g?{effort:g}:{}};c(w),n(w)},"submit"),S=o(w=>{let E=d.find(k=>k.provider===w);c({provider:w,model:E.studio.models[0]})},"chooseProvider");return m(
Ze,{children:[a("h2",{children:"Model defaults"}),d.length?m(Ze,{children:[m("label",{className:"cs-fr-field",children:["Provider",m("select",{value:p?.provider??"",onChange:w=>S(w.target.value),children:[
!p&&a("option",{disabled:!0,value:"",children:"Choose a provider"}),d.map(w=>m("option",{value:w.provider,children:[w.label," · ",w.profile]},w.provider))]})]}),u&&m("label",{className:"cs-fr-field",
children:["Default model",m("select",{value:h,onChange:w=>c({provider:p.provider,model:w.target.value}),children:[!h&&a("option",{disabled:!0,value:"",children:"Choose a model"}),u.models.map(w=>a("op\
tion",{value:w,children:gs(w)},w))]})]}),!!h&&(!!b.length||!x)&&m("div",{className:"cs-fr-field",children:["Reasoning level",a("div",{role:"group","aria-label":"Reasoning level",className:"cs-fr-effor\
ts",children:[["","Default"],...b].map(([w,E])=>a("button",{"aria-pressed":w===g,onClick:()=>c({provider:p.provider,model:h,effort:w}),children:E},w))})]})]}):a("p",{role:"status",children:"No studio \
models available"}),m("div",{className:"cs-fr-actions",children:[a("button",{onClick:s,children:"Back"}),a("button",{onClick:r,children:"Refresh models"}),a("button",{onClick:()=>n(null),children:"Ski\
p for now"}),!!d.length&&a("button",{className:"cs-fr-primary",disabled:!x,onClick:y,children:i?"Use for new games":"Save defaults"})]})]})}o(Ay,"ProviderDefaults");var Ts={api_key:"API key",token:"API token",shared_oauth:"Shared sign-in",sign_in:"Browser sign-in",unavailable:"Unavailable",plugin:"Hermes plugin",native:"Hermes sign-in",local:"Local",browser_key:"\
Browser key",external_process:"External sign-in",aws_sdk:"AWS identity",vertex:"Google identity",oauth_device_code:"Device code",oauth_external:"Account",oauth_minimax:"Device code"},Zp=o(e=>`${Ts[e.kind]}\
 · ${e.profile}`,"sourceLabel"),_s=o((e,t)=>e.length?["Import",t.length||null,t.length===1?"provider":"providers"].filter(Boolean).join(" "):"Continue","importLabel"),Sy=o((e,t)=>{Promise.resolve().then(
()=>e("skip_providers",{visit:t})).catch(()=>{})},"leave");function rc({ctx:e,request:t,restartNeeded:n,onDone:r,ready:s=!0,skipOnLeave:i=!1}){let[l,c]=N(null),[d,p]=N({}),[u,h]=N({}),[f,b]=N(null),[g,
x]=N(null),[y,S]=N(""),[w,E]=N(""),[k,v]=N(!1),[C,M]=N(0),[P,K]=N(null),[A,_]=N(!1),[R,T]=N(!1),B=G(null);I(()=>{if(!s)return;let Q=!0;return c(null),b(null),p({}),h({}),S(""),K(null),E(""),_(!1),T(!1),
n().then($=>{if($)throw new Error(Ms);return Q&&t("manage_providers")}).then($=>{if($){if(!$.visit)throw new Error(Ms);if(!Q){i&&Sy(t,$.visit);return}return qr(e,$),B.current=$.visit,_(!0),t("discover\
_providers",{visit:$.visit,connections:!0}).then(q=>{Q&&(Array.isArray(q.connections)&&b({...q,session:$.session}),x(q.model_revision),c(q.providers))})}}).catch($=>{Q&&E($.message)}),()=>{Q=!1,i&&B.current&&
Sy(t,B.current),B.current=null}},[t,C,s]);let O=o(Q=>Q.sources.find($=>$.id===u[Q.provider])??Q.sources.find($=>$.kind!=="unavailable")??Q.sources[0],"sourceFor"),L=(l??[]).filter(Q=>d[Q.provider]).map(
O).filter(Q=>Q.kind!=="unavailable"),z=L.flatMap(Q=>Q.models.map($=>({source:Q.id,model:$}))),H=z.find(Q=>JSON.stringify(Q)===y),X=o(async Q=>{let $=B.current;if($){v(!0),E("");try{Q==="skip_providers"?
await t(Q,{visit:$}):await t(Q,{visit:$,source:P?.source,sources:L.map(q=>q.id),default_model:H?{...H,revision:g}:null},Q==="provider_sign_in"?315e3:void 0),B.current===$&&(B.current=null,_(!1)),r()}catch(q){
E(q.message),K(q.code==="SIGN_IN_REQUIRED"?q:null),q.code==="PROVIDERS_REOPENED"&&T(!0)}finally{v(!1)}}},"perform"),V=o(()=>{K(null),R||E("")},"revise");return{rows:l,picked:d,model:y,setModel:S,error:w,
busy:k,login:P,opened:A,sourceFor:O,selected:L,opts:z,choice:H,perform:X,inventory:f,visit:B,request:t,onDone:r,toggle:o(Q=>{V(),p({...d,[Q]:!d[Q]})},"toggle"),pickSource:o((Q,$)=>{V(),h({...u,[Q]:$})},
"pickSource"),reload:o(()=>{V(),M(Q=>Q+1)},"reload")}}o(rc,"useProviderPicker");var eu="claude-subscription-directsdk-experimental",nu=o(e=>Ts[e.method]??Ts[e.kind]??"Hermes","label"),ru=o(e=>[e.profile,e.account].filter(Boolean).join(" · "),"profileLabel"),Ey=o(e=>["api_key","t\
oken","browser_key"].includes(e.method),"keyMethod"),eK=o(e=>Ey(e)?"keys":e.method==="local"?"custom-endpoints":"accounts","menu");function oc(e){let t=e.method==="shared_oauth"?"default":W;D.navigate(
ga(eK(e),t,$t()))}o(oc,"openProvider");function Ky(e,t){return e.sources.find(n=>n.id===t[e.provider])??e.sources.find(n=>n.kind!=="unavailable")??e.sources[0]}o(Ky,"sourceFor");function tK({rows:e,selected:t,
sources:n,change:r,warnings:s}){let[i,l]=N(""),c=e.filter(d=>d.label.toLowerCase().includes(i.trim().toLowerCase()));return m(Ze,{children:[m("div",{className:"cs-fr-list-head",children:[a("h2",{children:"\
Import providers"}),m("span",{children:[e.length," found"]})]}),e.length>6&&a("input",{type:"search",placeholder:"Find a provider…","aria-label":"Find a provider",value:i,onChange:d=>l(d.target.value)}),
a("div",{className:"cs-fr-list",children:c.map(d=>{let p=Ky(d,{...n,...t}),u=t[d.provider]===p.id;return m("div",{className:"cs-fr-row cs-fr-select","data-picked":u||void 0,children:[a("button",{type:"\
button","aria-pressed":u,"aria-label":(u?"Remove ":"Add ")+d.label,disabled:p.kind==="unavailable",onClick:()=>r(d,u?null:p.id),children:u?"✓":"+"}),a(nr,{id:d.provider,label:d.label}),m("div",{children:[
a("strong",{children:d.label}),p.plugin&&a("small",{children:p.plugin})]}),d.sources.length===1?a("small",{children:ru(p)}):a("select",{"aria-label":"Source for "+d.label,value:p.id,onChange:h=>r(d,h.
target.value,!0),children:d.sources.map(h=>m("option",{value:h.id,children:[ru(h)," · ",nu(h)]},h.id))}),a("small",{title:p.reason||void 0,children:p.kind==="unavailable"?p.reason:nu(p)})]},d.provider)})}),
!c.length&&a("p",{role:"status",children:e.length?"No matching providers":"No provider connections found"}),!!s.length&&m("p",{role:"alert",children:["Could not scan ",s.join(", ")]})]})}o(tK,"Selecti\
on");function tu({row:e,action:t,skip:n,status:r,retry:s}){return m("div",{className:"cs-fr-row cs-fr-act",children:[a(nr,{id:e.provider,label:e.label}),m("div",{children:[a("strong",{children:e.label}),
a("small",{children:[nu(e),ru(e)].join(" · ")}),r&&a("small",{role:"status",children:r})]}),m("span",{children:[t&&a("button",{type:"button",onClick:t.run,children:t.label}),s&&a("button",{type:"butt\
on",onClick:s,children:"Check again"}),n&&a("button",{type:"button",onClick:n,children:"Skip"})]})]})}o(tu,"Account");function sc({ctx:e,picker:t,read:n,settings:r}){let{inventory:s,request:i,visit:l,
onDone:c,perform:d}=t,p=Le(),u="providerSelection:"+s.session,[h,f]=N(s),[b,g]=N(()=>Ue(e,u,{})??{}),[x,y]=N({}),[S,w]=N(s.connections.length&&!Object.keys(b).length?"accounts":"select"),[E,k]=N([]),[
v,C]=N(null),[M,P]=N([]),[K,A]=N(!1),[_,R]=N(!1),[T,B]=N(""),O=G(!1),[L,z]=N(0),H=l.current,X=o(()=>l.current===H&&!!H,"current"),V=o((Y,J={},de)=>{if(!X())throw new Error("Provider setup changed.");return i(
Y,{visit:H,connections:!0,...J},de)},"call"),Q=o(async Y=>{if(!(O.current||!X())){O.current=!0,R(!0),B("");try{await Y()}catch(J){X()&&B(J.message)}finally{O.current=!1,R(!1)}}},"run"),$=h.providers,q=$.
map(Y=>({...Y,...Ky(Y,{...x,...b})})).filter(Y=>Y.id===b[Y.provider]&&Y.kind!=="unavailable"),le=o((Y,J,de=!1)=>{de&&y({...x,[Y.provider]:J});let re={...b};J&&(!de||b[Y.provider])?re[Y.provider]=J:delete re[Y.
provider],g(re),ve(e,u,re)},"change"),ce=o(async()=>{let Y=await V("discover_providers");return X()&&f(Y),Y},"scan"),ie=o(async(Y=!1)=>{let J=await Xp(s.session,Y);return X()&&(P(J),z(de=>de+1)),J},"c\
atalog");I(()=>{S==="accounts"&&Q(()=>ie())},[]),I(()=>{if(!L||_||S!=="defaults"&&S!=="accounts")return;let Y=!0,J=setTimeout(async()=>{if(!(!X()||O.current))try{let de=await Xp(s.session);Y&&X()&&!O.
current&&P(de)}catch{}},5e3);return()=>{Y=!1,clearTimeout(J)}},[L,_,S,H]);let Ee=o(async Y=>{try{let J=Me(),de=Y?ky(e,s.session,H,Y,K):null,re=await V("finish_providers",{preference_id:de,default_model:Y&&
!K?{provider:Y.provider,model:Y.model,revision:h.model_revision}:null});X()&&de&&qr(e,{session:s.session,provider_finish:{visit:H,id:de}}),X()&&re.provider_ids&&La(J,re.provider_ids)}catch(J){throw Y&&
J.code==="IMPORT_CONFLICT"&&A(!0),J}X()&&(ve(e,u,{}),l.current=null,p.invalidateQueries({queryKey:[W,"models"]}),c())},"done"),j=o(async(Y,J=!1)=>{if(["native","existing"].includes(Y.kind)&&(J&&Y.plugin===
eu&&await n(ei,{},66e4),!Yo(await ie(Y.kind==="native"),Y.provider)?.authenticated))throw new Error("Sign in to "+Y.label+" in HermRetro.");let de=J&&Y.kind==="sign_in"?"provider_sign_in":"import_prov\
iders";await V(de,{sources:[Y.id],source:Y.id,stage:!0,profile:Y.profile,studio_provider:Y.provider},J?315e3:void 0),X()&&(g(re=>{let pe={...re};return delete pe[Y.provider],ve(e,u,pe),pe}),f(re=>({...re,
connections:[...re.connections.filter(pe=>pe.provider!==Y.provider),Y]})),k(re=>re.filter(pe=>pe.id!==Y.id)))},"connect"),te=o(async()=>{await ce(),A(!1),w("defaults"),await ie(!0)},"defaults"),ae=o(async()=>{
if(!q.length)return Ee();w("connect"),k(q);let Y=[];for(let J of q)if(!["plugin","native","sign_in"].includes(J.kind))try{await j(J)}catch(de){Y.push(J.label+" · "+de.message)}Y.length?B(Y.join(" ")):
q.some(J=>["plugin","native","sign_in"].includes(J.kind))?await ce():await te()},"start"),ke=o(async Y=>{await V("enable_provider_plugin",{sources:[Y.id]},24e4);let J=await ce();if(C(null),!X())return;
let de={...b},re=!1,pe=E.map(Te=>{if(Te.kind!=="plugin")return Te;let Ve=J.providers.find(Ce=>Ce.provider===Te.provider)?.sources??[];if(Te!==Y&&Ve.some(Ce=>Ce.id===Te.id))return Te;let Fe=Ve.filter(Ce=>Te.
plugin_source&&Ce.plugin_source===Te.plugin_source);return Fe.length!==1||["plugin","unavailable"].includes(Fe[0].kind)?(delete de[Te.provider],re=!0,Te):(de[Te.provider]=Fe[0].id,{...Te,...Fe[0]})});
if(g(de),ve(e,u,de),re)throw w("select"),new Error("Review the changed provider connections.");k(pe)},"enable"),ye=o(Y=>{if(Y.kind==="existing")return{label:"Check again",run:o(()=>Q(()=>j(Y)),"run")};
if(Y.kind==="plugin")return{label:"Enable plugin",run:o(()=>C(Y),"run")};if(Y.kind==="native"&&Y.plugin!==eu)return{label:"Open Hermes",run:o(()=>oc(Y),"run")};let J=["native","sign_in"].includes(Y.kind);
return{label:J?"Sign in":"Import",run:o(()=>Q(()=>j(Y,J)),"run")}},"actionFor"),ne=o(()=>{ve(e,u,{}),d("skip_providers")},"skip");return m("section",{className:"cs-fr-providers","aria-label":"Model pr\
oviders",onKeyDown:Y=>{Y.key!=="Escape"&&Y.stopPropagation()},children:[a("fieldset",{disabled:_||t.busy||!X(),children:v?m(Ze,{children:[a("h2",{children:"Enable provider plugin?"}),m("div",{className:"\
cs-fr-one",children:[a(nr,{id:v.provider,label:v.label}),m("div",{children:[a("strong",{children:v.plugin}),m("small",{children:[v.profile," → HermRetro"]})]})]}),m("div",{className:"cs-fr-actions",
children:[a("button",{onClick:()=>C(null),children:"Cancel"}),a("button",{className:"cs-fr-primary",onClick:()=>Q(()=>ke(v)),children:"Enable in HermRetro"})]})]}):S==="select"?m(Ze,{children:[a(tK,{rows:$,
sources:x,warnings:h.skipped_profiles??[],selected:b,change:le}),m("div",{className:"cs-fr-actions",children:[a("button",{className:"cs-fr-primary",disabled:!!$.length&&!q.length,onClick:()=>Q(ae),children:_s(
$,q)}),a("button",{onClick:()=>Q(ce),children:"Refresh"}),a("button",{onClick:()=>oc({}),children:"Hermes Accounts"}),h.connections.length?a("button",{onClick:()=>w("accounts"),children:"Back"}):a("bu\
tton",{onClick:ne,children:r?"Close":"Skip for now"})]})]}):S==="connect"?m(Ze,{children:[a("h2",{children:"Connect providers"}),m("div",{className:"cs-fr-list",children:[h.connections.filter(Y=>!E.some(
J=>J.provider===Y.provider)).map(Y=>a(tu,{row:Y,status:"Imported"},Y.provider)),E.map(Y=>a(tu,{row:Y,action:ye(Y),retry:Y.kind==="native"?()=>Q(()=>j(Y)):null,skip:()=>{le(Y,null),k(E.filter(J=>J!==Y))}},
Y.id))]}),m("div",{className:"cs-fr-actions",children:[a("button",{onClick:()=>w("select"),children:"Back"}),a("button",{className:"cs-fr-primary",disabled:!!E.length,onClick:()=>Q(te),children:"Choos\
e defaults"}),a("button",{onClick:()=>Q(()=>Ee()),children:"Finish later"}),T&&a("button",{onClick:()=>oc(E[0]??{}),children:"Hermes Accounts"})]})]}):S==="accounts"?m(Ze,{children:[a("h2",{children:"\
Model providers"}),a("div",{className:"cs-fr-list",children:h.connections.map(Y=>{let de=Yo(M,Y.provider)?.authenticated?"Connected":"Check connection",re=o(()=>Y.plugin===eu?Q(async()=>{await n(ei,{},
66e4),await ie(!0)}):oc(Y),"reconnect");return a(tu,{row:Y,status:de,action:{label:Ey(Y)?"Manage key":Y.method==="local"?"Manage endpoint":"Sign in again",run:re}},Y.provider)})}),m("div",{className:"\
cs-fr-actions",children:[a("button",{onClick:()=>w("select"),children:"Import providers"}),a("button",{onClick:()=>Q(()=>ie(!0)),children:"Refresh"}),a("button",{className:"cs-fr-primary",onClick:()=>Q(
te),children:"Choose defaults"}),a("button",{onClick:()=>Q(()=>Ee()),children:r?"Done":"Continue"})]})]}):a(Ay,{localOnly:K,connections:h.connections,models:M,save:Y=>Q(()=>Ee(Y)),refresh:()=>Q(()=>ie(
!0)),back:()=>w(h.connections.length?"accounts":"select")})}),_&&a("small",{role:"status",children:"Checking providers…"}),(T||t.error)&&a("p",{role:"alert",children:T||t.error}),T&&a("button",{disabled:_,
onClick:t.reload,children:"Rescan providers"})]})}o(sc,"ProviderConnections");function ic({ctx:e,request:t,read:n,restartNeeded:r,onDone:s,skipOnLeave:i}){Qn(n);let[l,c]=N(""),d=rc({ctx:e,request:t,restartNeeded:r,onDone:s,skipOnLeave:i});if(d.inventory)return a(sc,{picker:d,ctx:e,
read:n,settings:i});let{rows:p,picked:u,model:h,setModel:f,error:b,busy:g,login:x,sourceFor:y,selected:S,opts:w,choice:E,perform:k,toggle:v,pickSource:C,reload:M,opened:P}=d,K=(p??[]).filter(A=>A.label.
toLowerCase().includes(l.trim().toLowerCase()));return m("section",{className:"cs-fr-providers","aria-label":"Model providers",children:[m("div",{className:"cs-fr-list-head",children:[a("h2",{children:"\
Model providers"}),p&&a("span",{children:`${p.length} found`})]}),p?.length>6&&a("input",{type:"search",placeholder:"Find a provider…","aria-label":"Find a provider",value:l,onChange:o(A=>c(A.target.
value),"onChange")}),a("div",{className:"cs-fr-list",children:K.map(A=>{let _=y(A),R=!!u[A.provider];return m("div",{className:"cs-fr-row","data-picked":R||void 0,children:[a(nr,{id:A.provider,label:A.
label}),m("div",{children:[a("strong",{children:A.label}),A.sources.length>1?a("select",{"aria-label":`Source for ${A.label}`,disabled:g,value:_.id,onChange:o(T=>C(A.provider,T.target.value),"onChange"),
children:A.sources.map(T=>a("option",{value:T.id,children:T.profile},T.id))}):a("small",{children:_.profile})]}),a("small",{title:_.reason||void 0,children:Ts[_.kind]}),a("button",{type:"button",disabled:g||
_.kind==="unavailable","aria-label":`${R?"Remove":"Add"} ${A.label}`,"aria-pressed":R,onClick:o(()=>v(A.provider),"onClick"),children:_.kind==="unavailable"?"–":R?"✓":"+"})]},A.provider)})}),p&&!K.
length&&a("p",{children:p.length?"No matching providers":"No provider connections found"}),!p&&!b&&a("p",{role:"status",children:"Finding providers…"}),!!w.length&&m("label",{className:"cs-fr-model",
children:["Default model",m("select",{value:E?h:"",disabled:g,onChange:o(A=>f(A.target.value),"onChange"),children:[a("option",{value:"",children:"Choose a model"}),...w.map(A=>a("option",{value:JSON.
stringify(A),children:A.model},JSON.stringify(A)))]})]}),b&&a("p",{role:"alert",children:b}),m("div",{className:"cs-fr-actions",children:[x?.browser&&a("button",{type:"button",disabled:g||!P,onClick:o(
()=>{k("provider_sign_in")},"onClick"),children:"Sign in"}),p&&a("button",{type:"button",className:"cs-fr-primary",disabled:g||!P||p.length>0&&!S.length,onClick:o(()=>{k("import_providers")},"onClick"),
children:_s(p,S)}),b&&a("button",{type:"button",disabled:g,onClick:M,children:"Refresh"}),a("button",{type:"button",disabled:g||!P,onClick:o(()=>{k("skip_providers")},"onClick"),children:"Skip for now"})]})]})}
o(ic,"ProviderPicker");var Ao=`.cs-pad.cs-fr-pad{padding:0;gap:0;min-height:100%}.cs-fr{color:var(--ui-text-primary);container-type:inline-size;display:flex;flex:1;min-height:min(530px,100dvh);isolation:isolate}.cs-fr-manua\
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
.cs-fr-providers fieldset{padding:0;border:0;margin:0;min-width:0}.cs-fr-providers .cs-fr-select{grid-template-columns:26px 20px minmax(0,1fr) minmax(0,.75fr) minmax(0,.8fr);padding:9px;margin-block:6\
px;
border:1px solid var(--ui-stroke-secondary);border-radius:6px;background:var(--ui-bg-secondary)}.cs-fr-select[data-picked]{border-color:var(--ui-accent);background:color-mix(in srgb,var(--ui-accent) 1\
4%,var(--ui-bg-editor))}
.cs-fr-select small,.cs-fr-act small{overflow-wrap:anywhere}.cs-fr-select button{height:26px;padding:0}.cs-fr-providers .cs-fr-field{display:grid;gap:6px;margin-block:15px;font-weight:600}.cs-fr-provi\
ders
.cs-fr-field select{width:100%;font-size:14px;padding:10px}.cs-fr-efforts{display:flex;gap:4px;flex-wrap:wrap}.cs-fr-providers .cs-fr-efforts button{padding:8px;flex:auto;font-size:12px}.cs-fr-efforts\

button[aria-pressed=true]{color:var(--ui-accent);border-color:var(--ui-accent)}.cs-fr-providers .cs-fr-actions{margin-top:14px}.cs-fr-providers .cs-fr-actions .cs-fr-primary{flex:1;min-height:38px}.cs\
-fr-providers
.cs-fr-act>span:last-child{flex-wrap:wrap;justify-content:end}.cs-opt-body:has(.cs-fr-providers) .cs-opt-list:empty{display:none}@container (max-width:740px){.cs-fr-providers .cs-fr-select{grid-templa\
te-columns:26px
20px minmax(0,1fr) minmax(0,1fr)}.cs-fr-select>:last-child{grid-column:3/-1}}.cs-fr-key{display:flex;gap:8px;align-items:center;padding:7px 1px 9px 30px;border-bottom:1px solid var(--ui-stroke-seconda\
ry)}
.cs-fr-providers .cs-fr-key input{margin:0;flex:1;min-width:0;width:auto;font:12px monospace;padding:6px 8px}.cs-fr-progress{border-top:1px solid var(--ui-stroke-secondary);padding-top:12px}.cs-fr-pro\
gress
div{flex:1;display:grid;grid-template-columns:1fr auto;font:12px monospace}.cs-fr progress{grid-column:1/-1;width:100%;height:6px;accent-color:var(--ui-accent)}.cs-fr-pad:has(.cs-fr-ready) canvas{opac\
ity:.93;
transition:opacity .8s ease}.cs-fr-pad:has(.cs-fr-ready){background:transparent}.cs-fr[data-scene=arrival]{pointer-events:none}.cs-fr[data-scene=checking]{align-items:center;justify-content:center}.cs\
-fr-ready{
position:absolute;top:55%;width:100%;text-align:center;margin:0;color:var(--ui-text-primary);font:800 clamp(25px,5cqi,62px)/1.1 system-ui,sans-serif;letter-spacing:-.05em;text-shadow:0 2px 0 var(--ui-\
bg-editor);
animation:cs-fr-finish 7.5s both}@keyframes cs-fr-finish{0%,100%{opacity:0}12%,87%{opacity:1}}@container (max-width:520px){.cs-fr-columns{grid-template-columns:1fr;gap:12px;padding-block:14px}.cs-fr-c\
art{
width:100px;max-height:100px}.cs-fr-manual{padding:16px}.cs-fr-list{max-height:30vh}}@media(prefers-reduced-motion:reduce){.cs-fr-ready{animation:none}}`;var nK=[["Studio profile","Create the hermretro profile in Hermes with its game-making skills. New Game opens after setup."],["Game tools","GB Studio, GBVM and GBDK build your games. uv installs Pytho\
n, PyBoy and Pillow for playtesting."],["Model providers","Choose connections from your other Hermes profiles, or skip this step."],["Image generation","Choose an image provider for painted art, or sk\
ip this step."]],rK={cli:"GB Studio",gbdk:"GBDK",uv:"uv",emulator:"Python and the emulator"},Cy={profile:"Preparing the studio profile…",checking:"Checking HermRetro…",connect:"Connecting to the s\
tudio…",offline:"Reconnect to Hermes to continue.",conflict:"A different profile already uses the name hermretro.",repair_profile:"The HermRetro studio profile needs repair."};function oK({manifest:e,
begin:t,busy:n}){return m("div",{className:"cs-fr-intro",children:[...nK.map(([r,s])=>m("section",{children:[a("h2",{children:r}),a("p",{children:s})]},r)),m("div",{className:"cs-fr-spec",children:[e&&
a("span",{children:`${Bt(e.bytes,{approx:!0})} download · ${Bt(e.disk_bytes,{approx:!0})} on disk`}),a("button",{className:"cs-fr-primary",disabled:n,onClick:t,children:"Setup HermRetro"})]})]})}o(oK,
"Welcome");function ou({flow:e,ctx:t}){let[n,r]=N(!1),[s,i]=N(""),l=o(async b=>{if(!n){r(!0),i("");try{await b(),e.reload()}catch(g){i(g.message)}finally{r(!1)}}},"act"),{state:c,data:d,progress:p}=e,
u=Number.isFinite(p?.fraction)?Math.round(p.fraction*100):null,h=c==="installing",f=c==="arrival";return c==="checking"?m("main",{className:"cs-fr","data-scene":c,children:[a("style",{children:Ao}),a(
He,{quiet:!0,children:Cy.checking})]}):m("main",{className:"cs-fr","data-scene":c,style:h&&u!==null?{"--cs-fr-veil":String(1-.28*Math.min(100,Math.max(0,u))/100)}:void 0,children:[a("style",{children:Ao}),
a($o,{id:"platformer"}),f?a("h1",{className:"cs-fr-ready","data-at-flat":"arrival",children:"HermRetro is ready"}):m("div",{className:"cs-fr-manual",children:[m("h1",{className:"cs-fr-title",children:[
"Setup ",a("span",{role:"img","aria-label":"HermRetro",style:{maskImage:`url("${gy}")`}})]}),m("div",{className:"cs-fr-columns",children:[a("img",{src:hy,alt:"",className:"cs-fr-cart"}),c==="welcome"?
a(oK,{manifest:d.manifest,busy:n,begin:o(()=>l(()=>e.request("begin")),"begin")}):c==="legacy"?a(wy,{binding:e.binding,reload:e.reload}):h&&d.provider_decision==="pending"?a(ic,{ctx:t,request:e.request,
read:e.read,restartNeeded:e.restartNeeded,onDone:e.reload},d.session):h&&d.image_decision==="pending"?a(tc,{request:e.request,read:e.read,onDone:e.reload},d.session):m("section",{className:"cs-fr-stat\
e",children:[a("h2",{role:"status",children:Cy[c]??(h?"Game tools":"Setup unavailable")}),(c==="error"||s)&&a("p",{role:"alert",children:s||e.error}),h&&!e.retry&&a("p",{children:p?.state==="done"?"Ve\
rifying your studio…":"Preparing your game tools…"}),Ps(d)&&a("button",{disabled:n,onClick:o(()=>l(()=>e.request("repair_profile",{},24e4)),"onClick"),children:"Repair studio profile"}),c==="confl\
ict"&&d.adoptable&&a("button",{disabled:n,onClick:o(()=>l(e.adopt),"onClick"),children:"Use this profile"}),["error","offline","conflict"].includes(c)&&a("button",{onClick:e.reload,children:"Check aga\
in"})]})]}),s&&c!=="error"&&a("p",{role:"alert",children:s}),h&&m("footer",{className:"cs-fr-progress",children:[m("div",{children:[a("span",{role:"status",children:e.retry?p.error||"Installation paus\
ed":p.current?`Installing ${rK[p.current]??p.current}`:p.state==="done"?"Game tools installed":"Installing game tools"}),a("b",{children:u===null?"":`${u}%`}),a("progress",{max:100,value:u??void 0,"ar\
ia-label":"Game tools installed"})]}),e.retry?a("button",{disabled:n,onClick:o(()=>l(()=>e.request("retry_install")),"onClick"),children:"Resume install"}):p.state==="running"&&p.run_id===d.operation&&
a("button",{disabled:n||!!p.cancel_requested_at,onClick:o(()=>l(e.cancel),"onClick"),children:"Pause"})]})]})]})}o(ou,"FirstRunScreen");var sK=new Set(["failed","cancelled","interrupted"]),Ny="Restart Hermes to finish.",By=o(e=>e.provider_decision==="pending"||e.image_decision==="pending","stepPending"),iK={state:"checking"},Is=null;function su(e){
let t=se(D.state.gateway),n=se(Dt),r=se(Sa),s=G(null),[i,l]=N(null),[c,d]=N(0),p=Pe(()=>d(k=>k+1),[]),u=Pe(async(k,v={},C)=>{let M=s.current;if(!M||M.owner!==r)throw new Error("Reconnect to the curren\
t studio.");let{session:P,operation:K,snapshot:A}=M.data;if(k==="maintain"&&(!M.data.studio_route||!M.data.completed||(await cn(M)).length))throw Object.assign(new Error("The studio is in use."),{code:"\
STUDIO_BUSY"});return at(M,Gn,{session:P,operation:K,snapshot:A,...v,action:k},C)},[r]),h=Pe(async()=>{if(s.current?.owner!==r)throw new Error("Reconnect to the current studio.");return Jl(s.current)},
[r]),f=G(null),b=G(null),g=G(null);I(()=>{let k=!0,v,C,M=o(A=>{k&&l({owner:r,revision:n,...A})},"publish"),P=o(A=>{k&&(v=setTimeout(K,A))},"later");async function K(){let A=!1;try{let _=C?{...C,data:await at(
C,Gn)}:await Fi(r);if(!k)return;if(C){let z=C.data;if(_.data.state===z.state&&_.data.snapshot===z.snapshot&&_.data.session===z.session&&_.data.operation===z.operation){M({state:"error",data:_.data,error:"\
Studio verification could not be confirmed."}),P(4e3);return}C=null}s.current=_;let R=_.data;qr(e,R);let T=R.state;if((T!=="ready"||!R.studio_route)&&(Is=null),T==="ready"&&R.studio_route){La(r,R.provider_ids),
f.current===R.session&&g.current!==R.session?(M({data:R,state:"arrival"}),v=setTimeout(()=>{g.current=R.session,P(0)},7500)):(Is={owner:r,revision:n,data:R},M({data:R,state:T,arrived:g.current===R.session}),
P(3e4));return}if(["welcome","conflict","legacy","repair_profile"].includes(T)){M({data:R,state:T,shown:_}),P(4e3);return}if(!R.completed&&R.session&&R.provider_decision!=="legacy"&&(f.current=R.session),
T==="recover"||T==="installing"&&R.profile_state==="missing"){M({data:R,state:"profile"}),await u("profile"),P(0);return}if(T==="verify"||T==="connect"){if(_.stale){M({data:R,state:"error",error:Ny}),
P(1800);return}M({data:R,state:"connect"}),R.studio_route&&(A=!0,await u("verify")),P(R.studio_route?0:1800);return}if(!["installing","repair"].includes(T))throw new Error("Reconnect to the updated He\
rmRetro plugin.");let B=(await at(_,Ln,{action:"status"})).install;if(!k)return;if(!B||typeof B.state!="string")throw new Error("The installer could not be reached.");let O=B.state==="running"||B.elsewhere||
B.worker_left;if(!O&&T==="repair"&&!R.repair_paused&&b.current!==R.operation){b.current=R.operation;let z=await u("retry_install",{automatic:!0});b.current=z.operation??R.operation,P(0);return}!O&&T===
"installing"&&(!R.admitted||B.run_id!==R.operation)&&(B=(await u("install")).install);let L=!O&&(sK.has(B.state)||T==="repair");if(_.stale&&B.state==="done"&&!O&&!L&&!By(R)){M({data:R,state:"error",error:Ny}),
P(1500);return}if(M({data:R,state:"installing",progress:B,retry:L}),L){P(4e3);return}B.state==="done"&&R.studio_route&&!By(R)&&!O?(A=!0,await u("verify"),P(0)):P(1500)}catch(_){if(_.code==="SETUP_CHAN\
GED"||_.code==="INSTALL_IN_PROGRESS")P(1500);else if(k){Is=null;let R=s.current,T=R?.owner===r&&R.revision===n?R.data:null;l(B=>B?.owner===r&&B.revision===n&&!A&&B.state==="installing"&&B.data.session===
T?.session&&B.data.operation===T?.operation?B:{owner:r,revision:n,state:"error",error:_.message,data:T}),A&&!_.answered&&(C=R),(!A||C)&&P(4e3)}}}return o(K,"tick"),t==="open"&&K(),()=>{k=!1,clearTimeout(
v)}},[t,r,n,c,u]);let x=i?.owner===r&&i.revision===n,y=!i&&Is?.owner===r&&Is.revision===n,S=x?i:y?{data:Is.data,state:"ready"}:iK,w=!x&&i?.state==="ready",E=x?s.current:null;return{...S,reconciling:w,
state:t==="open"||S.state==="ready"?S.state:"offline",request:u,reload:p,restartNeeded:h,binding:E,read:E?(k,v,C)=>at(E,k,v,C):null,adopt:o(()=>at(S.shown,Gn,{action:"adopt",session:S.data.session,snapshot:S.
data.snapshot,adoptable:S.data.adoptable}),"adopt"),cancel:o(async()=>{let k=s.current;if(!k||S.progress?.run_id!==k.data.operation)throw new Error("This install changed.");await at(k,Ln,{action:"canc\
el",run_id:k.data.operation}),p()},"cancel")}}o(su,"useFirstRun");function iu(e,t,n){let[r,s]=N(!1);return{pending:r,send:o(async()=>{if(!r){s(!0);try{await kd(e,t,n)}finally{s(!1)}}},"send")}}o(iu,"useSendPrompt");function aK({ctx:e,prompt:t,chat:n,primaryLabel:r="\
Use in chat",primaryVariant:s="secondary"}){let{pending:i,send:l}=iu(e,t,n);return m("div",{className:"cs-actions",children:[m(U,{disabled:i,onClick:o(()=>{l()},"onClick"),size:"sm",variant:s,children:[
a(F,{name:i?"loading":"comment-discussion",size:14,spinning:i}),r]}),a(Do,{buttonSize:"sm",buttonVariant:"outline",label:"Copy",text:t})]})}o(aK,"PromptActions");function Ry({ctx:e,prompt:t,chat:n,label:r}){
return m("div",{className:"cs-col",style:{gap:10},children:[a("p",{className:"cs-prompt",children:t}),a(aK,{ctx:e,chat:n,primaryLabel:r,primaryVariant:"default",prompt:t})]})}o(Ry,"PromptBlock");var au="Install ModRetro's Chromatic device software for hermretro so I can use my physical Chromatic.";function Py({step:e,update:t}){return e.state==="done"?a(U,{onClick:o(()=>t({[Ns[e.id]]:!1}),"on\
Click"),size:"sm",variant:"ghost",children:"Mark as not done"}):m(U,{onClick:o(()=>t({[Ns[e.id]]:!0}),"onClick"),size:"sm",variant:"default",children:[a(F,{name:"check",size:14}),"I've done this"]})}o(
Py,"Confirm");function Ty({ctx:e,step:t,update:n}){return m("div",{className:"cs-content",children:[a(bt,{children:"Install the latest firmware with ModRetro's Chromatic Firmware Updater. This happens\
 in ModRetro's app, not in Hermes, so confirm here when it is done."}),m("div",{className:"cs-actions",children:[a(rn,{ctx:e,href:ys.firmware,variant:"outline",children:"Open the Firmware Updater guid\
e"}),a(Py,{step:t,update:n})]})]})}o(Ty,"FirmwareBody");function My({keys:e}){return m("span",{className:"cs-row",style:{gap:6},children:e.flatMap((t,n)=>[n?a("span",{className:"cs-faint",children:"+"},
`p${n}`):null,a("kbd",{className:"cs-kbd",children:t},t)])})}o(My,"Keys");function _y({step:e,update:t}){return m("div",{className:"cs-content",children:[a(bt,{children:"Developer Mode lets this compu\
ter write your games to the cartridge. In ModRetro's Chromatic Firmware Updater press"}),m("div",{className:"cs-row",style:{gap:10},children:[a(My,{keys:["Ctrl","I"]}),a("span",{className:"cs-faint",children:"\
or, on macOS,"}),a(My,{keys:["⌘","I"]})]}),a(Or,{children:"then enter the activation code included with the Chromatic: Codex Edition."}),m("div",{className:"cs-warnline",children:[a("span",{children:a(
F,{name:"warning",size:14})}),a("span",{children:"Activation happens only in ModRetro's Updater. Never type the code into a chat."})]}),a("div",{className:"cs-actions",children:a(Py,{step:e,update:t})})]})}
o(_y,"DevModeBody");function Iy({ctx:e,step:t,status:n,chat:r}){let s=n.data?.deps?.device_cli;return s?t.state==="done"?a(bt,{children:`ModRetro Chromatic CLI${s.version?` ${s.version}`:""} is instal\
led in hermretro's folder.`}):s.state==="unsupported"?a(Or,{tone:"warn",children:s.detail||"ModRetro does not publish its device software for this computer."}):m("div",{className:"cs-content",children:[
a(bt,{children:"hermretro talks to the device through ModRetro's own Chromatic CLI. It is ModRetro's software, so it is not included: Hermes downloads it from ModRetro, checks it, and keeps it in herm\
retro's folder."}),a(vb,{rows:[["Source",m("span",{children:["ModRetro's npm package, checked against pinned hashes. ",s.terms?a(rn,{ctx:e,href:s.terms,children:"ModRetro's terms"}):null]})],["Approva\
l","Hermes asks for your approval before downloading, unless Approvals are turned off."]]}),a(Ry,{ctx:e,chat:r,label:"Install in chat",prompt:au})]}):a(Or,{children:n.data?.ok?"Not reported yet. Start\
 a new chat to finish loading the plugin.":"Checked once the plugin is on."})}o(Iy,"DeviceSoftwareBody");var lK=["Detect the device","Stream","Flash a cartridge","Capture"];function Dy({step:e}){let t=e.
state==="done";return m("div",{className:"cs-content",children:[a(bt,{children:t?"Hardware tools are on for this profile: device detection, streaming, flashing and capture are available.":'Device dete\
ction, streaming, flashing and capture are off until you allow them. Turn on "Chromatic hardware tools" in the plugin settings; this page continues once it is on.'}),a("div",{className:"cs-row",style:{
gap:6},children:lK.map(n=>a(wb,{tone:t?"good":"",children:n},n))}),a(Or,{children:"Writing a cartridge, streaming and driver setup ask for your approval first, unless Approvals are turned off in Herme\
s."}),a("div",{className:"cs-actions",children:m(U,{onClick:o(()=>D.navigate(Lo),"onClick"),size:"sm",variant:t?"outline":"default",children:[a(F,{name:"settings-gear",size:14}),"Open plugin settings"]})})]})}
o(Dy,"HardwareBody");var lu="Delete the downloaded tools? Your games stay. Building again needs a new install (about a minute).";function cu({status:e,removeTools:t}){let n=Le(),[r,s]=N("idle"),i=Ga(),l=o(async()=>{if(Nt()){
D.notify({kind:"error",message:Xt}),s("idle");return}s("working");try{let c=t?await t():(await Ot(Zs,{},12e4)).data;if(!c?.ok)throw new Error(c?.error||"The tools could not be removed.");D.notify({kind:"\
success",message:`Downloaded tools removed (${Bt(c.removed_bytes,{unit:"MB"})}). Your games are untouched.`}),s("idle")}catch(c){let{message:d,notLoaded:p}=be(c);D.notify({kind:"error",message:p?"This\
 hermretro backend cannot remove the tools yet. Restart Hermes, then try again.":d||String(c)}),s("idle")}finally{e.refetch?.(),n.resetQueries({queryKey:so})}},"remove");return{state:r,updating:i,ask:o(
()=>s("confirm"),"ask"),cancel:o(()=>s("idle"),"cancel"),remove:o(()=>{l()},"remove")}}o(cu,"useRemoveTools");function Oy({status:e,removeTools:t}){let{state:n,updating:r,ask:s,cancel:i,remove:l}=cu({
status:e,removeTools:t});return m("div",{className:"cs-col",style:{gap:8},children:[n==="confirm"?m("div",{className:"cs-actions",children:[a("span",{children:lu}),a(U,{disabled:r,onClick:l,size:"sm",
variant:"destructive",children:"Remove"}),a(U,{onClick:i,size:"sm",variant:"ghost",children:"Cancel"})]}):a("div",{children:a(U,{disabled:n==="working"||r,onClick:s,size:"sm",variant:"ghost",children:n===
"working"?"Removing…":"Remove downloaded tools"})})]})}o(Oy,"RemoveTools");function Gy(e){return(t,n={},r)=>{let{session:s,snapshot:i,operation:l}=e.data;return at(e,Gn,{session:s,snapshot:i,operation:l,...n,action:t},r)}}o(Gy,"sender");function $r({ctx:e,checks:t=!0}={}){let[
n,r]=N(null),[s,i]=N(""),[l,c]=N(!1),d=se(D.state.connectionId),p=se(D.state.profile),u=G(null),h=G(0),f=Pe(async()=>{let E=++h.current;try{let k=await Fi(Me()),v,C;t&&k.data.completed&&k.data.studio_route&&
(v=await at(k,St,{sync:!1}),C=await at(k,Vs)),E===h.current&&(qr(e,k.data),u.current=k,r({first:k.data,data:v,report:C}),i(""))}catch(k){E===h.current&&i(k.message)}},[t]);I(()=>(u.current=null,r(null),
f(),()=>{h.current++}),[f,d,p]);let b=Pe((...E)=>Gy(u.current)(...E),[]),g=o(async E=>{c(!0);try{await E(),await f()}catch(k){i(k.message)}finally{c(!1)}},"act"),x=Pe(()=>Jl(u.current),[]),y=Pe(()=>at(
u.current,Zs,{},12e4),[]),S=Pe((E,k,v)=>at(u.current,E,k,v),[]);return{state:n,error:s,busy:l,binding:u,connection:d,profile:p,refresh:f,request:b,read:S,act:g,removeTools:y,hold:o(()=>{let E=u.current;
return{request:Gy(E),removeTools:o(()=>at(E,Zs,{},12e4),"removeTools")}},"hold"),restartNeeded:x}}o($r,"useStudioSetup");var Ly=["data:font/ttf;base64,","AAEAAAAKAIAAAwAgT1MvMl75WkAAAACsAAAAYGNtYXADywVpAAABDAAAAMxnbHlmYPJkWAAAAdgAAArSaGVhZGFPQ7YAAAys","AAAANmhoZWEFUgJCAAAM5AAAACRobXR4bqAAAAAADQgAAADkbG9jYQABOQ4AAA3sAAAA\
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
AAAAAAAAAAAAA=="].join("");var ac=`@font-face{font-display:block;font-family:"Hermretro Pixel";font-weight:100 900;src:url(${Ly}) format("truetype")}.cs-page{container-type:inline-size;box-sizing:border-box;color:var(--ui-text-\
primary);
display:flex;flex-direction:column;font-size:13px;line-height:1.55;min-height:100%;overflow-x:clip;position:relative;width:100%}.cs-page *,.cs-page *::before,.cs-page *::after{box-sizing:border-box}.c\
s-eyebrow{
align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:700 10.5px/1.3 ${ee};gap:4px 10px;letter-spacing:.14em;margin:0;text-transform:uppercase}.cs-accent{color:var(--ui-acc\
ent)}
.cs-word{color:var(--ui-text-primary);font-family:${je};font-weight:700;line-height:.92;margin:0;text-transform:uppercase;text-wrap:balance}.cs-title{font-size:clamp(28px,3.4cqi,60px)}.cs-lede{color:v\
ar(--ui-text-secondary);
font-size:14px;line-height:1.6;margin:0;max-width:62ch;text-wrap:pretty}.cs-small{color:var(--ui-text-tertiary);font-size:12px;line-height:1.55;margin:0}.cs-faint{color:var(--ui-text-quaternary);font-\
size:11.5px;
line-height:1.5;margin:0;overflow-wrap:anywhere}.cs-mono{font-family:${ee}}.cs-row{align-items:center;display:flex;flex-wrap:wrap;gap:8px}.cs-col{display:flex;flex-direction:column;gap:8px;min-width:0\
}
.cs-grow{flex:1}.cs-error{color:var(--ui-red);font:12px/1.5 ${ee};margin:0;overflow-wrap:anywhere;white-space:pre-wrap}.cs-warn{color:var(--ui-yellow)}.cs-bad{color:var(--ui-red)}.cs-good{color:var(--\
ui-green)}
.cs-facts{display:grid;gap:9px 22px;grid-template-columns:max-content 1fr;margin:0}.cs-facts dt{color:var(--ui-text-tertiary);font:700 10px/2 ${ee};letter-spacing:.12em;text-transform:uppercase}.cs-fa\
cts
dd{color:var(--ui-text-secondary);margin:0}.cs-foot{border-top:1px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:10px;padding-top:16px}.cs-screen{aspect-ratio:10 / 9;backgroun\
d:var(--ui-bg-tertiary);
display:block;image-rendering:pixelated;object-fit:cover;width:100%}.cs-screen.ph{align-content:center;color:var(--ui-text-quaternary);display:grid;font:700 10px/1.4 ${ee};letter-spacing:.1em;padding:\
10px;
text-align:center;text-transform:uppercase}`;var Fy=`.cs-stage{display:flex;flex-direction:column;gap:22px;min-width:0}.cs-stage-head{display:flex;flex-direction:column;gap:14px}.cs-content{display:flex;flex-direction:column;gap:18px}.cs-actions\
{align-items:center;
display:flex;flex-wrap:wrap;gap:8px}.cs-kbd{background:transparent;border:1px solid var(--ui-stroke-tertiary);border-bottom-width:3px;color:var(--ui-text-primary);display:inline-grid;font:700 12px ${ee}\
;
height:30px;min-width:30px;padding:0 8px;place-items:center}.cs-warnline{align-items:flex-start;color:var(--ui-text-primary);display:flex;font-weight:500;gap:10px}.cs-warnline>span:first-child{color:v\
ar(--ui-yellow);
display:inline-flex;padding-top:2px}`;var cK={firmware:Ty,devmode:_y,devicecli:Iy,hardware:Dy};function du({ctx:e}){let[t,n]=N(!1),[r,s]=N(!1),[i,l]=Gi(e),{state:c,error:d,busy:p,binding:u,connection:h,profile:f,refresh:b,request:g,read:x,
act:y,removeTools:S,restartNeeded:w}=$r({ctx:e});I(()=>{n(!1),s(!1)},[h,f]);let E=u.current,k=E?.data.studio_route?Ba(E.route,()=>u.current===E&&ko(E)):void 0,v={data:c?.data,refetch:b},C={data:c?.report},
M=(c?.report?.components??[]).filter(K=>K.detected),P=Li({backend:c?.data?"ok":"checking",status:v,doctor:C,memory:i});return m("section",{className:"cs-maintenance",children:[a("style",{children:ac+Fy+
Ao}),a("h3",{className:"cs-rst-head",children:"Studio maintenance"}),d&&a("p",{role:"alert",children:d}),c?.data&&a("p",{children:[c.data.plugin?.version&&`HermRetro ${c.data.plugin.version}`,...M.map(
K=>`${K.label??K.id} ${K.detected}`)].filter(Boolean).join(" · ")}),a(U,{disabled:p,onClick:o(()=>{y(async()=>{c?.first.studio_route&&c.first.completed&&await g("verify")})},"onClick"),children:"Chec\
k again"}),c?.first.state==="repair"&&a(U,{disabled:p,onClick:o(()=>{y(()=>g("retry_install"))},"onClick"),children:"Repair game tools"}),Ps(c?.first)&&a(U,{disabled:p,onClick:o(()=>{y(()=>g("repair_p\
rofile",{},24e4))},"onClick"),children:"Repair studio profile"}),c?.first.completed&&c.first.studio_route&&m("div",{children:[t?a(ic,{ctx:e,request:g,read:x,restartNeeded:w,skipOnLeave:!0,onDone:o(()=>{
n(!1),b()},"onDone")}):a(U,{disabled:p,onClick:o(()=>n(!0),"onClick"),children:"Manage model providers"}),c.first.image_decision!==void 0&&a("div",{children:r?a(tc,{request:g,read:x,onDone:o(()=>{s(!1),
b()},"onDone"),onCancel:o(()=>s(!1),"onCancel")}):a(U,{disabled:p,onClick:o(()=>s(!0),"onClick"),children:"Manage image generation"})}),a(Oy,{status:v,removeTools:S}),m("details",{open:i.hardwareWanted||
void 0,children:[a("summary",{children:"Set up my Chromatic"}),...P.filter(K=>K.hardware).map(K=>m("section",{children:[a("h4",{children:K.title}),a(cK[K.id],{ctx:e,step:K,status:v,update:l,chat:k})]},
K.id))]})]})]})}o(du,"SetupSettings");function jy({status:e}){let t=e.data?.profile,[n,r]=N(!1),[s,i]=N(null),l=!!t?.studio?.exists,c=!!t?.studio?.installed&&!n,d=o(async()=>{if(!(n||!t)){r(!0),i(null);try{await $p(t),D.notify({kind:"succ\
ess",message:"hermretro profile ready"}),e.refetch?.()}catch(p){i(String(p?.message??p))}finally{r(!1)}}},"repair");return m("section",{className:"cs-studio-needed cs-content",role:"status",children:[
a("h2",{children:l?"The hermretro profile needs repair":"The hermretro profile is not set up"}),a(bt,{children:"Build chats run only in the hermretro profile, where the game-making tools and skills li\
ve. "+(l?"It exists but is not answering as it should.":"It has not been created yet.")}),n?a(He,{children:l?"Repairing the profile…":"Creating the profile…"}):m("div",{className:"cs-col",children:[
c?a(He,{children:"The profile is set up. Waiting for Hermes to start it…"}):null,a("div",{className:"cs-actions",children:a(U,{disabled:!t,onClick:d,size:"sm",variant:c?"ghost":"default",children:l?
"Repair":"Set up the profile"})})]}),s?a("p",{className:"cs-error",children:s}):null]})}o(jy,"StudioNeeded");function zy(e){e.target.closest?.(".cs-ip [data-player-local]")||(e.preventDefault(),e.stopPropagation())}o(zy,"blockRetainedControls");function dK(e){e.key==="Tab"||e.key==="Escape"||e.target.closest?.(
".cs-ip-stage")||e.target.closest?.(".cs-ip")&&Rd(e)||zy(e)}o(dK,"blockRetainedKeys");function Uy({shell:e}){let t=ue(()=>e.gameList.filter(s=>!Et(s)),[e.gameList]);if(!e.retainingBuild&&!mt()&&!e.ambientStudio)
return a(jy,{status:e.status},"studio-needed");let n=a(dy,{ctx:e.ctx,hardwareOn:e.hardwareOn,games:t,loaded:!!e.games.data&&!e.games.isPlaceholderData&&!e.games.isError&&!e.retainingBuild,libraryError:e.
libraryError,localPending:e.buildPending,changePending:e.changeBuildPending,onLibraryChanged:e.gamesChanged,onSelect:e.selectBuild,pendingGames:e.games.data?.pending??[],playerVisit:e.buildPlayer,backendReady:!e.
retainingBuild,selection:e.buildSelection,unavailable:e.games.data?.unavailable,updating:e.pluginUpdate?.phase==="updating"},"build"),r=e.retainingBuild?zy:void 0;return a("div",{onClickCapture:r,onKeyDownCapture:e.
retainingBuild?dK:void 0,onSubmitCapture:r,style:{display:"contents"},children:n})}o(Uy,"Build");var ji=new Map,Hr=null,pK=new Set(["message.delta","reasoning.delta","thinking.delta","tool.progress","subagent.tool","subagent.thinking","subagent.progress"]);function pu(){Hr=null;let e=[...ji];ji.clear();
for(let[t,n]of e){Ie(t,s=>n.reduce(Oh,s));let r=_e.get()[t];r&&!r.busy&&r.heldPick&&qn(t),n.some(s=>s.type==="message.start"||s.type==="tool.start"||s.type==="tool.generating")&&ns(t)}}o(pu,"flushChat\
Events");function uK(e,t){let n=ji.get(e);if(n?n.push(t):ji.set(e,[t]),!pK.has(t.type)){Hr&&Hr.cancel(),pu();return}if(!Hr)if((typeof document>"u"||document.visibilityState!=="hidden")&&typeof requestAnimationFrame==
"function"){let s=requestAnimationFrame(pu);Hr={cancel:o(()=>cancelAnimationFrame(s),"cancel")}}else{let s=setTimeout(pu,50);Hr={cancel:o(()=>clearTimeout(s),"cancel")}}}o(uK,"queueChatEvent");var mK=hn();
function Wy(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof D.onEvent=="function"?D.onEvent:null;Gh();let n=mK(e,()=>{Lh(),Hr?.cancel(),Hr=null,ji.clear(),yh()});if(t)for(let r of bh)n.add(t(r,
s=>{if(!n.active())return;let i=qt.get(s?.session_id);if(i){if(s.type==="session.replay_gap"){hi(i);return}uK(i,s)}}))}o(Wy,"watchBuildChats");var qy=`.cs-b-comp{align-self:center;background:var(--ui-bg-secondary);border-radius:16px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);box-sizing:border-box;display:flex;flex-direction:column\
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
55%,transparent)}70%,100%{box-shadow:0 0 0 7px transparent}}`;var $y=`.cs-b-comp{position:relative}.cs-b-chip.mention{background:color-mix(in srgb,var(--ui-accent) 15%,transparent);box-shadow:none;color:var(--ui-accent)}.cs-b-mention{animation:cs-b-in .12s ease-\
out;background:linear-gradient(var(--ui-bg-secondary),var(--ui-bg-secondary)),var(--ui-bg-editor);
border-radius:12px;bottom:calc(100% + 6px);box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 18px 48px color-mix(in srgb,black 45%,transparent);display:flex;flex-direction:column;gap:1px;left:0;max-he\
ight:min(50svh,380px);
overflow-y:auto;padding:6px;position:absolute;width:min(340px,100%);z-index:30}.cs-b-mention-head{align-items:center;display:flex;font-size:11px;justify-content:space-between;padding:4px 6px 6px}.cs-b\
-mention-row{
align-items:center;appearance:none;background:transparent;border:0;border-radius:7px;color:inherit;cursor:pointer;display:flex;font:inherit;font-size:12.5px;gap:9px;padding:5px 6px;text-align:left}.cs\
-b-mention-row
b{flex:1;font-weight:600;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-mention-row span.cs-faint{font-size:11px}.cs-b-mention-row[aria-selected=true]{background:color-mix\
(in
srgb,var(--ui-accent) 14%,transparent)}.cs-b-mention-row .cs-b-th{cursor:inherit;height:28px;width:28px}.cs-b-mention p{margin:6px}`;var Hy=`.cs-b-mp{position:relative;min-width:0}.cs-b-mp-chip{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;color:var(--ui-text-secondary);cursor:pointer;display:\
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
font-size:12px;padding:0}`;var Yy=`.cs-b-swwrap{align-items:center;display:flex;gap:10px;min-width:0;position:relative}.cs-b-sw{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;color:var(--ui\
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
gap:4px}`;var Qy=`.cs-b-chat{display:flex;flex-direction:column;min-height:0;min-width:0;position:relative}.cs-b-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);box-sizing:border-box;d\
isplay:flex;
flex:none;gap:10px;height:50px;padding:8px clamp(14px,3cqi,28px);width:100%}.cs-b-head .cs-word{font-size:22px}.cs-top-profile{align-items:center;border-radius:999px;box-shadow:inset 0 0 0 1px var(--u\
i-stroke-secondary);
color:var(--ui-text-tertiary);cursor:default;display:inline-flex;font-size:11px;gap:5px;margin-left:10px;min-width:0;overflow:hidden;padding:1px 9px 1px 7px;white-space:nowrap}.cs-top-profile>.codicon\
{
flex:none}.cs-b-body{display:flex;flex:1;flex-direction:column;min-height:0;position:relative}.cs-b-txwrap{display:flex;flex:1;flex-direction:column;min-height:0;position:relative}.cs-b-tx{flex:1;-web\
kit-mask-image:linear-gradient(transparent,black
18px);mask-image:linear-gradient(transparent,black 18px);min-height:0;overflow-anchor:none;overflow-y:auto;overscroll-behavior:contain;scrollbar-gutter:stable}.cs-b-chat{--cs-b-width: 56rem}.cs-b-col{\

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
opacity:0;transform:translateY(4px)}}`;var Vy=`.cs-b[data-helper]{grid-template-columns:minmax(0,1fr) clamp(320px,var(--cs-hp-w, min(420px, 45%)),max(320px,calc(100% - 420px)))}.cs-b-hp-panel{border-left:1px solid var(--ui-stroke-tertiary)\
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
display:none}.cs-b-hp-panel{border-left:0}.cs-b-hp-edge{display:none}}`;var Jy=`.cs-b-new{box-sizing:border-box;display:flex;flex:1;flex-direction:column;gap:18px;justify-content:safe center;margin:0 auto;max-width:680px;min-height:0;overflow:auto;padding:24px clamp(14px,\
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
margin-top:2px}.cs-b-opt em{color:var(--ui-text-quaternary, var(--ui-text-tertiary));display:block;font:700 10px/1.3 ${ee};font-style:normal;letter-spacing:.1em;margin-top:7px;text-transform:uppercase\
}
.cs-b-provider{align-items:center;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass, var(--ui-bg-tertiary));box-shadow:inset 0 0 0 1p\
x
color-mix(in srgb,var(--ui-yellow) 55%,transparent);color:var(--ui-text-secondary);display:flex;flex-wrap:wrap;font-size:12.5px;gap:10px;line-height:1.45;padding:10px 12px;position:relative;z-index:1}\

.cs-b-provider>span{flex:1 1 260px;min-width:0}.cs-b-provider>.codicon{flex:none}.cs-b-provider b{color:var(--ui-text-primary);font-weight:600}.cs-b-provider>.codicon:first-child{color:var(--ui-yellow\
)}`;var Xy=`.cs-ip-bar .cs-b-bn{color:var(--ui-text-tertiary);margin-left:5px}.cs-ip-aside{width:220px}.cs-ip.narrow .cs-ip-aside{border:0;width:100%}.cs-pc{align-items:center;background:var(--ui-bg-secon\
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
border-radius:5px;color:var(--ui-text-primary);display:inline-grid;font:600 11px/1 ${ee};height:23px;min-width:21px;padding:0 4px;place-items:center}.cs-pc-caps kbd.held{background:var(--ui-accent);
border-color:var(--ui-accent);color:white;transform:translateY(1px)}.cs-ip:not(.narrow) .cs-pc-row:has(.cs-pc-pad){flex-direction:column;text-align:center}.cs-ip:not(.narrow) .cs-pc-caps:has(.cs-pc-pa\
d){
display:flex;gap:12px}.cs-ip:not(.narrow) .cs-pc-caps .cs-pc-pad{display:grid;gap:2px;grid-template-columns:repeat(3,21px)}.cs-ip:not(.narrow) .cs-pc-pad kbd:nth-child(2){grid-area:1 / 2}.cs-ip:not(.n\
arrow)
.cs-pc-pad kbd:first-child{grid-area:2 / 1}.cs-ip:not(.narrow) .cs-pc-pad kbd:nth-child(3){grid-area:2 / 2}.cs-ip:not(.narrow) .cs-pc-pad kbd:last-child{grid-area:2 / 3}.cs-ip-stage+.cs-pc.stacked{ali\
gn-items:safe
center;contain:size;overflow-y:auto}.cs-pc.stacked .cs-pc-heading{border:0;padding-bottom:8px}.cs-pc.stacked .cs-pc-row{flex-wrap:wrap;font-size:13px;gap:6px;padding-top:12px}.cs-pc.stacked .cs-pc-row\
:has(.cs-pc-pad){
align-items:stretch;text-align:left}.cs-pc.stacked .cs-pc-caps:has(.cs-pc-pad){flex-wrap:wrap;gap:8px;justify-content:space-between}.cs-pc.stacked kbd{height:auto;min-height:23px;overflow-wrap:anywher\
e}
.cs-pc-action{color:var(--ui-text-secondary);flex-basis:100%;line-height:1.4;overflow-wrap:anywhere;text-wrap:pretty}.cs-ip.narrow .cs-pc{border:0;border-top:1px solid var(--ui-stroke-tertiary);paddin\
g:10px;
width:100%}.cs-ip.narrow .cs-pc-heading{display:none}.cs-ip.narrow .cs-pc-inner{display:flex;flex-wrap:wrap;gap:8px 14px;justify-content:space-evenly}.cs-ip.narrow .cs-pc-row{border:0;flex-direction:c\
olumn-reverse;
font-size:11.5px;gap:4px;padding:0;text-align:center}.cs-ip.narrow .cs-pc-caps{display:flex;gap:7px}.cs-ip.narrow .cs-pc-caps .cs-pc-pad:last-child kbd:nth-child(2){order:-1}.cs-ip.narrow .cs-pc-caps \
kbd{
height:21px;min-width:18px;padding:0 3px}.cs-pt-footer,.cs-pt-row,.cs-pt-entry{align-items:center;display:flex;gap:8px}.cs-pt-footer,.cs-pt-row{flex-wrap:wrap}.cs-pt-footer,.cs-pt-panel{background:var\
(--ui-bg-secondary);
border:0;border-top:1px solid var(--ui-stroke-tertiary);margin:0;min-width:0;padding:10px 14px}.cs-pt-footer .cs-b-pm-btn,.cs-pt-panel .cs-b-pm-btn,.cs-pt-editor .cs-b-pm-btn,.cs-pt-panel .cs-b-link,.\
cs-pt-footer
.cs-b-link{align-items:center;display:inline-flex;gap:6px}.cs-pt-note{color:var(--ui-text-secondary);flex:1 1 110px;font-size:12px;overflow-wrap:anywhere}.cs-pt-note+.cs-grow{display:none}.cs-pt-badge\
{
background:color-mix(in srgb,var(--ui-accent) 18%,transparent);border-radius:5px;font:600 11px ${ee};padding:2px 5px}.cs-pt-panel{display:flex;flex-direction:column;gap:12px;padding:14px 16px;scroll-m\
argin-block:12px}
.cs-pt-panel .cs-b-pm-review{flex-wrap:wrap}.cs-pt-panel .cs-b-pm-review>b{font-size:17px}.cs-pt-progress{color:var(--ui-text-tertiary);font:11px ${ee}}.cs-pt-question{font-size:14.5px;font-weight:600\
;
line-height:1.4;overflow-wrap:anywhere}.cs-pt-panel .cs-b-sugg-chip{font-size:12.5px;overflow-wrap:anywhere;padding:6px 12px}.cs-pt-panel .cs-b-sugg-chip[aria-pressed=true]{background:color-mix(in srg\
b,var(--ui-accent)
15%,transparent);border:1px solid var(--ui-accent);color:var(--ui-text-primary)}.cs-pt-entry{background:var(--ui-bg-editor);border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);padd\
ing:8px
10px}.cs-pt-entry:focus-within{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-pt-entry textarea{background:none;border:0;color:inherit;flex:1;font:inherit;min-width:0;outline:none;padding:0;resize:ve\
rtical}
.cs-pt-thumb{flex:none;position:relative;width:50px}.cs-pt-thumb img,.cs-pt-image img{border-radius:5px;display:block;image-rendering:pixelated;width:100%}.cs-pt-answer{border-bottom:1px solid var(--u\
i-stroke-tertiary);
padding:10px 0}.cs-pt-answer .cs-grow{min-width:80px;overflow-wrap:anywhere;white-space:pre-wrap}.cs-pt-list{max-height:260px;overflow-y:auto}.cs-pt-list .cs-b-pm-eyebrow{display:block;margin:10px 0 5\
px}
.cs-pt-check{align-items:center;background:none;border:0;border-radius:6px;color:var(--ui-text-secondary);cursor:pointer;display:flex;font:inherit;gap:8px;justify-content:space-between;overflow-wrap:a\
nywhere;
padding:7px;text-align:left;width:100%}.cs-pt-check:hover{background:var(--ui-bg-tertiary);color:var(--ui-text-primary)}.cs-ip-stage.marking{position:relative}.cs-ip-stage.marking .cs-ip-screen{visibi\
lity:hidden}
.cs-pt-editor{align-items:center;container-type:size;background:var(--ui-bg-editor);display:flex;flex-direction:column;gap:12px;inset:0;justify-content:center;padding:12px;position:absolute}.cs-pt-ima\
ge{
aspect-ratio:10 / 9;background:transparent;border:0;cursor:crosshair;display:block;padding:0;position:relative;width:min(100cqw,calc((100cqh - 48px) * 10 / 9))}.cs-pt-pin{background:color-mix(in srgb,\
var(--ui-accent)
15%,transparent);border:2px solid white;border-radius:4px;box-shadow:0 0 0 2px var(--ui-accent);height:8%;left:50%;pointer-events:none;position:absolute;top:50%;transform:translate(-50%,-50%);width:7.\
2%}
.cs-pt-pin .cs-ip-n{box-shadow:0 0 0 1px white;position:absolute;right:-10px;top:-10px}.cs-pt-thumb .cs-pt-pin{background:var(--ui-accent);border-radius:50%;height:8px;width:8px}.cs-pt-thumb .cs-ip-n{\

display:none}@container (max-width: 460px){.cs-ip-bar .cs-b-bn,.cs-ip-bar .cs-ip-sep{display:none}.cs-ip-bar{gap:1px;padding-left:8px}.cs-ip-bar .cs-ip-btn{padding:0 5px}.cs-pt-panel,.cs-pt-footer{pad\
ding:10px}
.cs-pt-row,.cs-pt-footer,.cs-pt-panel .cs-b-pm-review{gap:5px}.cs-pt-panel .cs-b-sugg-chip{font-size:11.5px;padding:5px 8px}.cs-pt-panel .cs-b-pm-btn{padding:8px}}`;var Zy=`.cs-b-pc{animation:cs-b-in .2s ease-out;display:flex;flex:none;flex-direction:column;gap:6px;max-width:100%;position:relative;width:208px}.cs-b-pc-screen{appearance:none;background:none;border\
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
color:var(--ui-text-quaternary);display:flex;font:700 10px ${ee};justify-content:space-between;letter-spacing:.08em;margin-top:10px;text-transform:uppercase}.cs-ip-sec:first-child .cs-ip-sh,.cs-ip-pan\
el>
.cs-ip-sh:first-child{margin-top:0}.cs-ip-count{color:var(--ui-green)}.cs-ip-note{color:var(--ui-text-secondary);line-height:1.45;margin:0}.cs-ip-marks{display:flex;flex-direction:column;gap:8px;list-\
style:none;
margin:0;padding:0}.cs-ip-mark{border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direction:column;gap:8px;padding:8px}.cs-ip-mark-head{align-items:center;displa\
y:flex;
gap:8px}.cs-ip-n{background:var(--ui-accent);border-radius:50%;color:white;display:grid;flex:none;font:700 10.5px ${ee};height:18px;place-items:center;width:18px}.cs-ip-crop{border-radius:5px;box-shad\
ow:0
0 0 1px var(--ui-stroke-secondary);flex:none;height:44px;image-rendering:pixelated;object-fit:contain;width:44px}.cs-ip-mark-name{display:flex;flex:1;flex-direction:column;min-width:0}.cs-ip-mark-name\

span{font-size:11px}.cs-ip-colors{align-items:center;display:flex;gap:6px}.cs-ip-swatch-in{border-radius:6px;cursor:pointer;display:block;height:24px;position:relative;width:24px}.cs-ip-swatch-in i{bo\
rder-radius:6px;
box-shadow:inset 0 0 0 1px color-mix(in srgb,white 22%,transparent);display:block;height:100%;width:100%}.cs-ip-swatch-in.changed{outline:2px solid var(--ui-accent);outline-offset:1px}.cs-ip-swatch-in\

input{cursor:pointer;height:100%;inset:0;opacity:0;position:absolute;width:100%}.cs-ip-mark-note{background:var(--ui-bg-editor);border:1px solid var(--ui-stroke-secondary);border-radius:7px;color:var(\
--ui-text-primary);
font:inherit;font-size:12.5px;padding:6px 8px;resize:vertical}.cs-ip-mark-note:focus{border-color:var(--ui-accent);outline:none}@container (max-width: 640px){.cs-ip-lbl,.cs-ip-hint{display:none}}@medi\
a(prefers-reduced-motion:reduce){
.cs-ip,.cs-b-pc,.cs-b-live.on{animation:none}}`;var e0=`.cs-b-bc{align-items:flex-start;animation:cs-b-in .2s ease-out;display:flex;flex-wrap:wrap;gap:14px 18px;min-width:0}.cs-b-bc.bad{border-left:2px solid color-mix(in srgb,var(--ui-red) 70%,tran\
sparent);
padding-left:12px}.cs-b-bc-info{align-items:flex-start;display:flex;flex:1 1 220px;flex-direction:column;gap:8px;min-width:0}.cs-b-bc-title{color:var(--ui-text-primary);font-size:14.5px;font-weight:60\
0;
line-height:1.35;min-width:0;overflow-wrap:anywhere}.cs-b-bc.bad .cs-b-bc-title{color:var(--ui-red)}.cs-b-bc-meta{align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font-size\
:12px;
gap:4px 10px;margin-top:-5px}.cs-b-bn{border-radius:5px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);flex:none;font:700 10.5px/1 ${ee};padding:4px 6px}.cs-b-bn.\
old{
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
0 0;padding:0}.cs-b-bc-changes li{align-items:center;color:var(--ui-text-secondary);display:flex;gap:8px;min-width:0}.cs-b-bc-mark{color:var(--ui-yellow);flex:none;font:700 12px ${ee};text-align:cente\
r;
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
.12s ease,color .12s ease}.cs-b-sugg-chip:hover:not(:disabled){border-color:var(--ui-accent);color:var(--ui-text-primary)}.cs-b-sugg-chip:disabled{cursor:default;opacity:.5}`;var t0=`.cs-b-card{animation:cs-b-in .2s ease-out;border-radius:12px;display:flex;flex-direction:column;gap:10px;padding:12px 14px}.cs-b-comp .cs-b-card.ask,.cs-b-comp .cs-b-card.warn{animation:none;g\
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
.cs-b-choice kbd{border:1px solid var(--ui-stroke-secondary);border-bottom-width:2px;border-radius:3px;color:var(--ui-text-tertiary);font:600 10px ${ee};padding:0 4px}.cs-b-choice[aria-pressed=true]{
background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-b-choice[aria-pressed=true] kbd{border-color:var(--ui-text-secondary);color:var(--ui-text-primary)}.cs-b-sugg{color:var(--ui-text-qu\
aternary);
flex:none;font-size:11.5px}.cs-b-own{background:transparent;border:0;color:var(--ui-text-primary);font:inherit;outline:none;padding:6px 8px 2px 36px}.cs-b-own::placeholder{color:var(--ui-text-quaterna\
ry)}
.cs-b-own:focus-visible{border-radius:6px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary)}.cs-b-cmd{background:var(--ui-bg-quaternary);border-radius:6px;font:11px/1.5 ${ee};margin:0;overflow:aut\
o;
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
font:inherit;font-size:12px;gap:6px;left:50%;padding:5px 12px;position:absolute;transform:translateX(-50%)}`;var n0=`.cs-b-hp-group{border:1px solid var(--ui-stroke-tertiary);border-radius:10px;display:flex;flex-direction:column;transition:opacity .2s}.cs-b-hp-group[data-settled]{opacity:.6}.cs-b-hp-group[da\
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
.cs-b-hp-group{transition:none}}`;var r0=`.cs-b-wk{container-type:inline-size;display:flex;flex-direction:column}.cs-b-wk-row{align-items:center;display:flex;flex-wrap:wrap;gap:4px 8px}.cs-b-wk-head{align-items:center;align-self:flex-\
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
flex-wrap:wrap;row-gap:0}.cs-b-tr .cs-b-tool-detail{flex-basis:100%;order:1;padding-left:22px}}.cs-b-tr-at{color:var(--ui-text-quaternary);font:10.5px/20px ${ee};font-variant-numeric:tabular-nums;padd\
ing-top:3px;
text-align:right;white-space:nowrap}.cs-b-tool{animation:cs-b-in .16s ease-out;color:var(--ui-text-tertiary);display:flex;flex-direction:column;font-size:12.5px;gap:5px;padding:3px 0}.cs-b-note{animat\
ion:none}
.cs-b-tool-line{align-items:center;display:flex;gap:8px;min-height:20px;min-width:0}.cs-b-tool[data-state=running]{color:var(--ui-text-primary)}.cs-b-tool[data-state=running] .cs-b-ico{color:var(--ui-\
accent)}
.cs-b-tool[data-state=failed] .cs-b-ico{color:var(--ui-red)}.cs-b-tool[data-state=stopped] .cs-b-ico{color:var(--ui-text-quaternary)}.cs-b-tool-name{flex:none}.cs-b-tr .cs-b-tool-name{flex:0 1 auto;mi\
n-width:0;
overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-tool-id{color:var(--ui-text-quaternary);flex:none;font:11px ${ee}}.cs-b-said{align-items:flex-start}.cs-b-said .cs-b-ico{color:var(--ui-\
text-quaternary);
height:20px}.cs-b-said-text{line-height:20px;min-width:0;overflow-wrap:anywhere;-webkit-user-select:text;user-select:text;white-space:pre-wrap}.cs-b-said-text[data-open=false]{-webkit-box-orient:verti\
cal;
display:-webkit-box;-webkit-line-clamp:2;overflow:hidden}.cs-b-said-text[role=button]{border-radius:4px;cursor:pointer}.cs-b-said-text[role=button]:hover{color:var(--ui-text-secondary)}.cs-b-said-text\
[role=button]:focus-visible{
outline:1px solid var(--ui-accent);outline-offset:2px}.cs-b-note .cs-b-agent{--conversation-text-font-size: 12.5px;--dt-line-height: 20px;flex:1}.cs-b-note .aui-md{color:var(--ui-text-secondary)}.cs-b\
-note
.aui-md>*>:first-child{margin-top:0}.cs-b-tool-detail{color:var(--ui-text-quaternary);flex:0 1 auto;font-size:11.5px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-tr .cs-\
b-tool-detail{
font:11px ${ee}}.cs-b-tool[data-state=failed] .cs-b-tool-detail{color:var(--ui-red);font-family:inherit;white-space:normal}.cs-b-dur{color:var(--ui-text-quaternary);flex:none;font:600 10.5px ${ee};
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
srgb,var(--ui-accent) 16%,transparent);background:color-mix(in srgb,var(--ui-accent) 6%,transparent)}}`;var o0="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0",s0=`.cs-b-dim{align-items:center;animation:cs-b-fade .15s ease-out;background:color-mix(in srgb,var(--ui-\
bg-editor) 78%,transparent);backdrop-filter:blur(3px);box-sizing:border-box;display:flex;inset:0;justify-content:center;
padding:20px;position:absolute;z-index:20}@keyframes cs-b-fade{from{opacity:0}}.cs-b-x{align-items:center;appearance:none;background:none;border:0;border-radius:4px;color:var(--ui-text-tertiary);curso\
r:pointer;
display:inline-flex;padding:3px}.cs-b-x:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-v{animation:cs-b-in .18s ease-out;background:var(--ui-bg-editor);box-shadow:0 0 0 2px \
var(--ui-accent),0
30px 80px color-mix(in srgb,black 50%,transparent);display:flex;flex-direction:column;height:min(700px,100%);container:cs-v / inline-size;outline:none;overflow:hidden;width:min(1000px,100%)}.cs-v-top{\

align-items:center;border-bottom:1px solid var(--ui-stroke-secondary);display:flex;flex:none;gap:12px;min-width:0;padding:12px 16px}.cs-v-crumb{color:var(--ui-accent);flex:none;font:700 10px/1 ${ee};
letter-spacing:.14em;text-transform:uppercase;white-space:nowrap}.cs-v-name{font:400 21px/1 ${je};letter-spacing:.02em;margin:0;min-width:0;overflow:hidden;text-overflow:ellipsis;text-transform:upperc\
ase;
white-space:nowrap}.cs-v-cols{display:grid;flex:1;grid-template-columns:230px minmax(0,1fr);min-height:0}.cs-v-list{border-right:1px solid var(--ui-stroke-secondary);display:flex;flex-direction:column\
;
min-height:0;overflow-y:auto;padding:6px 0}.cs-v-list small{color:var(--ui-text-tertiary);display:block;font:700 9.5px/1 ${ee};letter-spacing:.14em;padding:12px 12px 6px;text-transform:uppercase}.cs-v\
-row{
align-items:center;appearance:none;background:none;border:0;color:var(--ui-text-secondary);cursor:pointer;display:flex;flex:none;font:inherit;font-size:13px;gap:8px;padding:4px 12px 4px 8px;text-align\
:left}
.cs-v-row:hover{color:var(--ui-text-primary)}.cs-v-row>.codicon{color:var(--ui-text-tertiary);flex:none}.cs-v-row.sub{font-size:12.5px;padding-left:30px}.cs-v-row.on{background:color-mix(in srgb,var(-\
-ui-accent)
14%,transparent);box-shadow:inset 2px 0 0 var(--ui-accent);color:var(--ui-text-primary)}.cs-v-row-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-v-row>i{color:va\
r(--ui-text-tertiary);
flex:none;font:600 10px/1 ${ee};font-style:normal}.cs-v-row>em{background:var(--ui-yellow);flex:none;height:6px;width:6px}.cs-v-th{align-items:center;background:${o0} / 6px 6px;box-shadow:inset 0
0 0 1px var(--ui-stroke-tertiary);display:flex;flex:none;height:30px;justify-content:center;overflow:hidden;width:30px}.cs-v-th.small{height:24px;width:24px}.cs-v-th.wide{width:36px}.cs-v-th img,.cs-v\
-th
canvas{height:100%;image-rendering:pixelated;object-fit:contain;width:100%}.cs-v-main{display:flex;flex-direction:column;min-height:0;min-width:0}.cs-v-views{align-items:center;border-bottom:1px solid\

var(--ui-stroke-secondary);display:flex;flex:none;flex-wrap:wrap;gap:8px;padding:10px 14px}.cs-v-seg{display:inline-flex;flex-wrap:wrap}.cs-v-states{display:none}.cs-v-seg .cs-v-b+.cs-v-b{margin-left:\
-1px}
.cs-v-b{align-items:center;appearance:none;background:var(--ui-bg-editor);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);cursor:pointer;display:inline-fl\
ex;
flex:none;font:700 10.5px/1 ${ee};gap:6px;height:30px;justify-content:center;letter-spacing:.1em;min-width:30px;padding:0 10px;text-transform:uppercase;white-space:nowrap}.cs-v-b:hover{color:var(--ui-\
text-primary)}
.cs-v-b.on{background:color-mix(in srgb,var(--ui-accent) 16%,var(--ui-bg-editor));box-shadow:inset 0 0 0 1px var(--ui-accent);color:var(--ui-text-primary);position:relative}.cs-v-b.wide{min-width:52px\
}
.cs-v-b.go{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor);font:400 14px/1 ${je};letter-spacing:.03em;padding:0 12px}.cs-v-b:disabled{cursor:default;opacity:.45}.cs-v-stage{backg\
round:${o0}
/ 16px 16px;flex:1;min-height:0;overflow:hidden;position:relative}.cs-v-stage.dark{background:color-mix(in srgb,black 80%,var(--ui-bg-editor))}.cs-v-scroll{inset:0;overflow:auto;position:absolute}.cs-\
v-scroll:active{
cursor:grabbing}.cs-v-stage-in{align-items:center;box-sizing:border-box;display:flex;justify-content:center;min-height:100%;min-width:100%;padding:24px 60px;width:max-content}.cs-v-canvas{flex:none}.c\
s-v-canvas
canvas,.cs-v-px{display:block;image-rendering:pixelated}.cs-v-arrow{align-items:center;appearance:none;background:color-mix(in srgb,var(--ui-bg-editor) 85%,transparent);border:0;box-shadow:inset 0 0 0\

1px var(--ui-stroke-secondary);color:var(--ui-text-primary);cursor:pointer;display:flex;height:48px;justify-content:center;position:absolute;top:calc(50% - 24px);width:36px;z-index:2}.cs-v-arrow:hover\
{
box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-v-arrow.left{left:12px}.cs-v-arrow.right{right:12px}.cs-v-float{position:absolute;z-index:2}.cs-v-float.tl{left:12px;top:12px}.cs-v-float.br{bottom:12px\
;
right:12px}.cs-v-tag{background:var(--ui-bg-editor);box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);font:700 10px/1 ${ee};letter-spacing:.1em;padding:7px 8px;text-\
transform:uppercase}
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
0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);font:700 9.5px/1 ${ee};margin-right:5px;padding:3px 5px}.cs-v-bgs{align-items:center;border-top:1px solid var(--ui-stroke-secondary)\
;
display:flex;flex:none;gap:8px;overflow-x:auto;padding:8px 14px}.cs-v-bgs .cs-v-crumb{color:var(--ui-text-tertiary);margin-right:4px}.cs-v-bg{align-items:center;appearance:none;background:none;border:\
0;
color:var(--ui-text-tertiary);cursor:pointer;display:flex;flex:none;flex-direction:column;gap:5px;padding:0}.cs-v-bg .cs-v-th{height:56px;width:70px}.cs-v-bg>span:last-child{font:600 9.5px/1 ${ee};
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

.cs-v-keys{display:none}.cs-v-states{display:inline-flex}}@media(prefers-reduced-motion:reduce){.cs-v{animation:none}}`;var hK="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0 / 10px 10px",i0=`.cs-b-pm-artcard{container-type:inline-size}.cs-b-pm-art{display:grid;gap:14px;grid-templ\
ate-columns:150px minmax(0,1fr);height:420px}.cs-b-pm-rail{border-right:1px solid var(--ui-stroke-tertiary);display:flex;
flex-direction:column;gap:2px;min-height:0;overflow-y:auto;padding-right:12px}.cs-b-pm-rail button{align-items:center;appearance:none;background:none;border:0;color:var(--ui-text-secondary);cursor:poi\
nter;
display:flex;flex:none;font:inherit;font-size:13px;gap:8px;padding:7px 8px;text-align:left}.cs-b-pm-rail button:hover{color:var(--ui-text-primary)}.cs-b-pm-rail button i{color:var(--ui-text-tertiary);\

font:600 10px/1 ${ee};font-style:normal;margin-left:auto}.cs-b-pm-rail button.on{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:inset 2px 0 0 var(--ui-accent);color:var(--ui\
-text-primary)}
.cs-b-pm-rail button:disabled{cursor:default;opacity:.45}.cs-b-pm-rail hr{border:0;border-top:1px solid var(--ui-stroke-tertiary);flex:none;margin:6px 0;width:100%}.cs-b-pm-art-scroll{align-content:st\
art;
display:grid;gap:10px 8px;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));min-height:0;overflow-y:auto;padding-right:4px}.cs-b-pm-art-scroll>small{color:var(--ui-text-tertiary);font:700 9.5p\
x/1
${ee};grid-column:1 / -1;letter-spacing:.14em;padding:6px 0 2px;text-transform:uppercase}.cs-b-pm-art-scroll>small:first-child{padding-top:0}.cs-b-pm-tile{appearance:none;background:none;border:0;colo\
r:inherit;
cursor:pointer;display:flex;flex-direction:column;font:inherit;gap:5px;min-width:0;padding:0;text-align:left}.cs-b-pm-pic{align-items:center;aspect-ratio:1;background:${hK};box-shadow:inset 0 0 0 1px
var(--ui-stroke-secondary);display:flex;justify-content:center;overflow:hidden;position:relative}.cs-b-pm-tile.background .cs-b-pm-pic{aspect-ratio:160 / 144}.cs-b-pm-pic img,.cs-b-pm-pic canvas{heigh\
t:100%;
image-rendering:pixelated;object-fit:contain;width:100%}.cs-b-pm-tile.pose .cs-b-pm-pic canvas{height:auto;max-height:100%;max-width:100%;width:auto}.cs-b-pm-tile:hover .cs-b-pm-pic,.cs-b-pm-tile:focu\
s-visible
.cs-b-pm-pic{box-shadow:inset 0 0 0 2px var(--ui-accent)}.cs-b-pm-tile:focus-visible{outline:none}.cs-b-pm-name{color:var(--ui-text-secondary);font-size:11.5px;overflow:hidden;text-overflow:ellipsis;w\
hite-space:nowrap}
.cs-b-pm-pic>i,.cs-b-pm-set b>i{background:var(--ui-accent);color:var(--ui-bg-editor);font:700 8.5px/1 ${ee};font-style:normal;letter-spacing:.1em;padding:3px 4px;text-transform:uppercase}.cs-b-pm-pic\
>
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
olumn}}`;var a0=`.cs-b-plan{display:flex;flex:1;min-height:0}.cs-b-plan-main{display:flex;flex:1;flex-direction:column;margin:0 auto;max-width:calc(var(--cs-b-width) + 120px);min-height:0;min-width:0}.cs-b-pm-\
head{align-items:center;
container-type:inline-size;display:flex;flex:1;gap:12px;min-width:0}.cs-b-pm-tag{color:var(--ui-accent);font:700 10px/1 ${ee};letter-spacing:.14em;text-transform:uppercase}.cs-b-pm-track{display:flex;\

flex:1;gap:2px;list-style:none;margin:0;min-width:0;overflow:hidden;padding:0}.cs-b-pm-track li{align-items:center;color:var(--ui-text-quaternary, var(--ui-text-tertiary));display:flex;flex:none;font:\
600
10px/1 ${ee};gap:6px;letter-spacing:.08em;padding:6px 8px;text-transform:uppercase}.cs-b-pm-track li i{background:currentColor;display:block;height:6px;opacity:.5;width:6px}.cs-b-pm-track li.done{colo\
r:var(--ui-green)}
.cs-b-pm-track li.now{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:inset 0 0 0 1px var(--ui-accent);color:var(--ui-text-primary)}.cs-b-pm-track li.now i{background:var(--u\
i-accent);
opacity:1}.cs-b-pm-quiet{appearance:none;background:transparent;border:0;color:var(--ui-text-tertiary);cursor:pointer;flex:none;font:inherit;font-size:12.5px;padding:6px 4px}.cs-b-pm-quiet:hover{color\
:var(--ui-text-primary)}
.cs-b-pm-eyebrow{color:var(--ui-text-tertiary);font:700 10px/1 ${ee};letter-spacing:.14em;text-transform:uppercase}.cs-b-pm-tail{display:flex;flex-direction:column;gap:12px;margin-top:16px;position:re\
lative}
.cs-b-pm-card{background:var(--ui-bg-secondary);box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direction:column;font-size:13.5px;gap:12px;padding:14px 16px;position:relative}.\
cs-b-pm-card
h3{font:400 20px/1.1 ${je};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-card kbd{background:var(--ui-bg-editor);border-radius:4px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondar\
y);
font:600 11px/1 ${ee};margin-right:4px;padding:4px 6px}.cs-b-pm-brief>p{color:var(--ui-text-secondary);line-height:1.55;margin:0}.cs-b-pm-part{display:flex;flex-direction:column;gap:8px}.cs-b-pm-part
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

li.done,.cs-b-pm-jobs li.now{color:var(--ui-text-primary)}.cs-b-pm-jobs li em{font:600 10px/1 ${ee};font-style:normal;letter-spacing:.1em;text-transform:uppercase}.cs-b-pm-jobs li.done em,.cs-b-pm-job\
s
li.done .codicon{color:var(--ui-green)}.cs-b-pm-jobs li.now em{color:var(--ui-accent)}.cs-b-pm-ready{display:grid;gap:18px;grid-template-columns:170px 1fr}.cs-b-pm-ready>div{display:flex;flex-directio\
n:column;
gap:14px}.cs-b-pm-ready .cs-cart{pointer-events:none}@media(max-width:1100px){.cs-b-pm-sheet{display:none}}@container (max-width: 900px){.cs-b-pm-track li:not(.now){display:none}}@media(prefers-reduce\
d-motion:reduce){
.cs-b-pm-spin,.cs-b-pm-bar i.on,.cs-b-pm-pop{animation:none}}`;function l0({game:e,prompt:t}){if(Et(e))return;let n=e.session&&e.session.thisProfile!==!1&&e.session.exists!==!1;Xo(n?e.session.storedId:"",t)}o(l0,"coverRequested");var c0={id:"build",label:"Build",
Page:Uy,pad:"build",css:[Df,Jy,Qy,r0,Tf,s0,Zy,t0,qy,Hy,e0,Yy,$y,_f,Gf,n0,Vy,a0,i0,Xy,If],register:o(e=>{Wy(e),rb(e),Kf(e)},"register"),slots:{"build.gameActions":"Actions beside Builds for the active \
local game. Props: { ctx, game, busy }."},listens:{"games.coverRequested":l0,"games.chatPromptRequested":l0,"emulator.presented":o(e=>Rf(e),"emulator.presented"),"games.removed":o(e=>wh(e?.deleted),"g\
ames.removed")}};var d0="gameJobs",zi=he(null),uu=new Set,So=he({}),Eo=he(0),gK={install:"Installing…",update:"Updating…",go_back:"Going back…",delete:"Deleting…"},Vr=o(e=>gK[e?.kind]??"Working…","jobLabel"),
tt=o(e=>e?.state==="running","running");function p0(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof D.onEvent=="function"?D.onEvent:null;t&&(t("plugin.hermretro.job",n=>{n?.payload?.id&&mu(e,n.
payload)}),t("plugin.hermretro.updates",()=>Eo.set(Eo.get()+1)))}o(p0,"watchJobs");function mu(e,t){let n=So.get()[t.id];So.set({...So.get(),[t.id]:t}),!tt(t)&&n?.state!==t.state&&(Eo.set(Eo.get()+1),
bK(t),xK(e,t))}o(mu,"record");function bK(e){let t=e.kind==="delete"?e.result??e.error:null,n=e.kind==="install"&&e.state==="succeeded"?e.result?.replaced:null;if(t?.part&&(e.state==="succeeded"||t.trashed?.
length)){let r=t.part==="everything"&&e.state==="succeeded";On("games.removed",{id:e.game,part:t.part,deleted:t.deleted??[],left:r})}n&&On("games.removed",{id:n.id,part:"everything",deleted:n.deleted??
[],left:!1})}o(bK,"removed");function xK(e,t){Yr(e)[t.id]&&(t.state==="failed"&&D.notify({kind:"error",message:t.error?.error||"The change did not finish."}),t.state==="succeeded"&&t.result?.warning&&
D.notify({kind:"warning",message:t.result.warning}),t.state!=="needsChoice"&&Qr(e,t.id))}o(xK,"settle");function Yr(e){return zi.get()===null&&zi.set(e.storage.get(d0,{})??{}),zi.get()}o(Yr,"started");
function fu(e,t){e.storage.set(d0,t),zi.set(t)}o(fu,"keep");function Qr(e,t){let{[t]:n,...r}=Yr(e);fu(e,r)}o(Qr,"forget");function Ui(e){return Yr(e),se(zi)}o(Ui,"useStarted");async function Pn(e,t,n){
let r=no();fu(e,{...Yr(e),[r]:{method:t,params:n}}),uu.add(r);let s;try{s=await Oe(t,{...n,requestId:r})}catch(i){return i instanceof gn||be(i).notLoaded?(Qr(e,r),{error:Qe(i,"install games")}):{requestId:r}}finally{
yK(e,r)}return s?.ok===!0&&s.job?(mu(e,s.job),{job:s.job}):(Qr(e,r),{error:s?.error||"The change could not start."})}o(Pn,"startJob");function yK(e,t){uu.delete(t);let n=Yr(e)[t];n&&fu(e,{...Yr(e),[t]:{
...n,sentAt:Date.now()}})}o(yK,"sent");function wK(e,t,n){return!uu.has(t)&&(Yr(e)[t]?.sentAt??0)<n}o(wK,"couldSee");function lc(e,t,n){let r=Le(),s=se(So),i=se(Eo),l=Ui(e),d=Object.keys(l??{}).some(u=>!s[u])||
Object.values(s).some(tt)||(n??[]).some(u=>tt(u.job)),p=Ke({queryKey:[W,"gameJobs",t],queryFn:o(async()=>{let u=Date.now();return{...await Oe(Xm,{}),askedAt:u}},"queryFn"),refetchOnMount:"always",refetchInterval:d?
2e3:!1,refetchOnWindowFocus:!1,retry:!1});return I(()=>{if(p.data?.ok!==!0||!Array.isArray(p.data.jobs))return;let u=new Set(p.data.jobs.map(g=>g.id)),h=p.data.askedAt??0,f=o(g=>!u.has(g)&&wK(e,g,h),"\
gone");for(let g of p.data.jobs)mu(e,g);for(let g of Object.keys(Yr(e)))f(g)&&Qr(e,g);let b=Object.values(So.get()).filter(g=>tt(g)&&f(g.id));b.length&&(So.set(Object.fromEntries(Object.entries(So.get()).
filter(([g])=>!b.some(x=>x.id===g)))),Eo.set(Eo.get()+1))},[p.data]),I(()=>{i&&(r.invalidateQueries({queryKey:[W,"games"]}),r.invalidateQueries({queryKey:[W,"gameBuildStatus"]}))},[i]),s}o(lc,"useJobs");
function Jr(e,t){let n=t.job?e[t.job.id]??t.job:null;return Object.values(e).find(r=>r.game===t.id&&tt(r))??n}o(Jr,"jobFor");function u0({ctx:e,setup:t,install:n,refresh:r}){let[s,i]=N(null),[l,c]=N("");async function d(p){c("");try{let u=await Oe(ro,{action:p});p==="cancelLogin"?i(null):u?.waiting?i(u):(i(null),u?.error?c(
u.error):r())}catch(u){i(null),c(Qe(u,"sign in"))}}return o(d,"signIn"),I(()=>{if(!s?.waiting)return;let p=setTimeout(()=>{d("loginStatus")},1500);return()=>clearTimeout(p)},[s]),m("div",{className:"c\
s-share-setup",children:[t.git?t.gh?s?.waiting?m(Ze,{children:[s.userCode?m(Ze,{children:[a("code",{children:s.userCode}),a(Do,{label:"Copy code",text:s.userCode}),a(rn,{ctx:e,href:"https://github.com\
/login/device",children:"Continue on GitHub"})]}):"Waiting for GitHub…",a(U,{variant:"ghost",onClick:()=>{d("cancelLogin")},children:"Cancel sign-in"})]}):a(U,{onClick:()=>{d("login")},children:"Sig\
n in with GitHub CLI"}):m(Ze,{children:[a(U,{onClick:()=>{n("installCli")},children:"Install GitHub CLI for HermRetro"}),m(rn,{ctx:e,href:"https://github.com/cli/cli/releases/tag/v"+t.version,children:[
"GitHub CLI v",t.version]})]}):m(Ze,{children:[t.installer?a(U,{onClick:()=>{n("installGit")},children:"Install Git with system tools"}):null,a(rn,{ctx:e,href:"https://git-scm.com/downloads",children:"\
Git installation guide"})]}),l?a("div",{role:"alert",children:l}):null]})}o(u0,"GithubSetup");function cc({ctx:e,game:t,busy:n}){let[r,s]=N(!1),i=G(null);if(!t||t.install||t.imported)return null;function l(c){i.current=c.currentTarget,s(!0)}return o(l,"show"),m(Ze,{children:[m(U,{variant:"outl\
ine",size:"sm",disabled:n,onClick:l,children:[a(F,{name:"link-external",size:13}),"Share"]}),a(yt,{open:r,onOpenChange:s,children:r?a(EK,{opener:i,ctx:e,game:t,close:()=>s(!1)},t.id):null})]})}o(cc,"S\
hareButton");function m0(e){return e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/1048576).toFixed(1)+" MB"}o(m0,"size");function hu({label:e,choices:t,value:n,change:r}){return a("div",{className:"\
cs-share-options",role:"group","aria-label":e,children:t.map(([s,i,l])=>m("button",{type:"button","aria-pressed":s===n,onClick:()=>r(s),children:[l?a(F,{name:l,size:14}):null,i]},s))})}o(hu,"Choices");
function rr({name:e,children:t}){return m("div",{className:"cs-share-row",children:[a("span",{children:e}),t]})}o(rr,"Row");function vK({game:e,report:t,github:n}){let r=as(e,!0),s=Qn(),i=t?.manifest,
l=e.displayTitle||e.title,c=[t?.version&&"v"+t.version,i&&i.length+(i.length===1?" file":" files"),i&&m0(i.reduce((d,p)=>d+p.size,0))];return m("div",{className:"cs-share-game",children:[a("div",{"ari\
a-hidden":"true",style:{"--cs-cart":s?`url("${s.cart}")`:void 0},children:s?a(nn,{disabled:!0,image:r,title:l}):a(F,{name:"game",size:36})}),m("div",{className:"cs-share-title",children:[a("h3",{children:l}),
a("code",{children:c.filter(Boolean).join(" · ")})]}),n?m("strong",{children:[a(F,{name:"globe",size:14}),"Public repository"]}):m("strong",{className:"cs-share-ok",children:[a(F,{name:"shield",size:14}),
"No GitHub access"]})]})}o(vK,"GameSummary");function gu(e){return e.code==="GH_MISSING"||e.code==="GH_SIGNED_OUT"}o(gu,"setupProblem");function kK({files:e,changed:t,warnings:n}){let[r,s]=N(null),i=G(
null),l=r==="files"&&t?new Set(t):null;I(()=>{r&&i.current?.scrollIntoView?.({block:"start"})},[r]);function c(d){s(p=>p===d?null:d)}return o(c,"toggle"),m("div",{className:"cs-share-details",ref:i,children:[
m("div",{className:"cs-share-review",children:[e?m("button",{type:"button","aria-expanded":r==="files",onClick:()=>c("files"),children:[a(F,{name:"file",size:14}),"Review files (",e.length,")"]}):null,
n.length?m("button",{type:"button",className:"cs-share-warn","aria-expanded":r==="warnings",onClick:()=>c("warnings"),children:[a(F,{name:"warning",size:14}),n.length," ",n.length===1?"warning":"warni\
ngs"]}):null]}),r==="files"?e?.map(d=>a(rr,{name:d.path,children:m("code",{children:[l?.has(d.path)?"Changed · ":"",m0(d.size)]})},d.path)):null,r==="warnings"?n.map((d,p)=>a("div",{className:"cs-sha\
re-warn",children:d.message},p)):null]})}o(kK,"ReviewDetails");function AK({ctx:e,result:t,close:n}){let r=t.settled||t;return m("div",{className:"cs-share-result",children:[a("h3",{children:r.result===
"dropped"?"Upload interrupted":r.url?"Published":"Exported"}),m("code",{children:[r.path||r.repo," · v",r.version]}),m("div",{className:"cs-share-actions",children:[r.url?a(rn,{ctx:e,href:r.url,children:"\
Open on GitHub"}):a(U,{variant:"outline",onClick:()=>{Kn(e,r.path,"Export path copied.")},children:"Show in folder"}),r.url?a(U,{variant:"outline",onClick:()=>{e.os.writeClipboard(r.url)},children:"Co\
py link"}):null,a(U,{onClick:n,children:"Done"})]})]})}o(AK,"Result");var SK={starting:"Starting…",checking:"Checking files…",saving:"Saving…",creating:"Creating repository…",publishing:"Publi\
shing…",installing:"Installing…"};function EK({ctx:e,game:t,close:n,opener:r}){let s=lc(e,"share",[t]),i=Ui(e),[l,c]=N(()=>Object.keys(i||{}).find(ne=>i[ne].params.id===t.id&&[Xs,ro].includes(i[ne].
method))),d=s[l],[p,u]=N(()=>i?.[l]?.params.kind||(i?.[l]?.method===ro?"publish":"export")),h=p==="publish",[f,b]=N({mode:"source",format:"folder"}),[g,x]=N(null),[y,S]=N(!1),[w,E]=N(null),[k,v]=N(""),
[C,M]=N(!1),[P,K]=N(0),A=G(0),_=o(()=>K(ne=>ne+1),"refresh"),R=!!(l&&(!d||tt(d))),T=["installCli","installGit"].includes(d?.kind),B=d?.result&&!T?d.result:g?.settled?g:null;I(()=>{d?.state==="failed"?
(v(d.error?.error||"Try again."),c(null),S(!1),x(null)):T&&d?.state==="succeeded"?(c(null),_()):l&&!d&&!i?.[l]&&(c(null),v("Connection lost. Check the destination before retrying."))},[l,d,i,T]);async function O(ne){
let Y=++A.current;M(!0),v("");try{if(h&&!ne){let de=await Oe(ro,{action:"status"});if(Y!==A.current)return;if(!de?.ok)throw new Error(de?.error||"Could not check GitHub setup.");if(E(de),!de.git||!de.
gh){x(null);return}}let J=await Oe(Xs,{...f,id:t.id,kind:p,action:"review"});if(Y!==A.current)return;if(!J||J.error){v(J?.error||"Could not review the game."),x(de=>de&&{...de,review:null});return}x(J),
S(!!(ne&&J.review))}catch(J){Y===A.current&&v(Qe(J,"review the game"))}finally{Y===A.current&&M(!1)}}o(O,"review"),I(()=>(l||O(!1),()=>{A.current+=1}),[p,P]);function L(ne,Y){A.current+=1,M(!1),v(""),
S(!1),x(J=>J&&{...J,review:null,blocking:ne==="mode"?J.blocking?.filter(gu):[],warnings:[],manifest:null,removed:[]}),b(J=>({...J,[ne]:Y,...ne==="account"?{repo:void 0,copyright:void 0}:{}})),["mode",
"format","account","bump"].includes(ne)&&_()}o(L,"change");function z(ne){ne!==p&&(x(null),E(null),S(!1),u(ne))}o(z,"tab");async function H(ne){M(!0),v("");let Y=ne!=="confirm",J=await Pn(e,Y?ro:Xs,Y?
{action:ne,id:t.id}:{action:ne,id:t.id,kind:p,review:g.review});M(!1),J.error?(v(J.error),S(!1),x(null)):c(J.job?.id||J.requestId)}o(H,"begin");async function X(){try{let ne=await Oe(Xs,{action:"cance\
l",id:t.id,requestId:l});ne?.ok||v(ne?.error)}catch(ne){v(Qe(ne,"cancel sharing"))}}o(X,"cancel");async function V(){let ne=await e.os.pickOpenPath({directories:!0,title:"Export destination"});ne&&L("\
destination",ne)}o(V,"browse");function Q(ne,Y,J,de){let re=(y&&Y!=="bump"?J:f[Y])??J??"";return a(rr,{name:ne,children:Y==="destination"&&e.os?.pickOpenPath?m("div",{className:"cs-share-path",children:[
a("input",{"aria-label":ne,value:re,onChange:pe=>L(Y,pe.target.value)}),m("button",{type:"button",onClick:()=>{V()},children:[a(F,{name:"folder",size:14}),"Browse"]})]}):y?a("strong",{children:re}):de?
a("select",{"aria-label":ne,value:re,onChange:pe=>L(Y,pe.target.value),children:de.map(pe=>a("option",{value:pe,children:pe},pe))}):a("input",{"aria-label":ne,value:re,maxLength:Y==="changes"?300:void 0,
onChange:pe=>L(Y,pe.target.value)})})}o(Q,"field");let $=g?.manifest,q=[...new Set([g?.github?.login,...w?.accounts||[]].filter(Boolean))],le=g?.blocking||[],ce=h&&w&&(!w.gh||!w.git||le.some(gu)),ie=ce?
le.filter(ne=>!gu(ne)):le,Ee=g?.warnings?.find(ne=>ne.code==="PUBLIC_HISTORY"),j=(g?.warnings||[]).filter(ne=>ne.code!=="PUBLIC_HISTORY"),te=g?.repo?.state==="missing"?"Create & publish":g?.published?
"Publish update":"Publish",ae=f.format==="zip"?"Export ZIP":"Export folder",ke=g?.review&&(!h||y);function ye(ne){r.current?.isConnected&&(ne.preventDefault(),r.current.focus({preventScroll:!0}))}return o(
ye,"restoreFocus"),m(wt,{className:"cs-share",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-overlay",onCloseAutoFocus:ye,children:[m(dt,{children:[a(pt,{children:"Share game"}),!B&&!R?m(Ze,
{children:[a(hu,{label:"Destination",value:p,change:z,choices:[["export","Export","desktop-download"],["publish","GitHub","github"]]}),a("span",{children:h?"Publish your files to a public repository u\
sing GitHub CLI.":"Save your game as a folder or ZIP file without uploading it."})]}):null]}),B?a(AK,{ctx:e,result:B,close:n}):R?m("div",{className:"cs-share-result",role:"status",children:[SK[d?.step]||
"Connecting…",d&&!T&&["starting","checking"].includes(d.step)?a(U,{variant:"outline",onClick:()=>{X()},children:"Cancel"}):null,k]}):m(Ze,{children:[m("div",{className:"cs-share-body",children:[a(vK,
{game:t,report:g,github:h}),a(rr,{name:"Contents",children:y?a("strong",{children:f.mode==="source"?"Source":"Game only"}):a(hu,{label:"Contents",value:f.mode,change:ne=>L("mode",ne),choices:[["source",
"Source"],["game","Game only"]]})}),$?a(rr,{name:"ROM",children:a("code",{children:g.rom||"Not included"})}):null,h?ce?m(Ze,{children:[w.git&&w.gh&&q.length?a(rr,{name:"Account",children:m("select",{"\
aria-label":"Account",value:"",onChange:ne=>L("account",ne.target.value),children:[a("option",{value:"",disabled:!0,children:"Choose account"}),q.map(ne=>a("option",{value:ne,children:ne},ne))]})}):null,
a(u0,{ctx:e,setup:w,install:H,refresh:_})]}):g?.github?.signedIn?m(Ze,{children:[q.length>1&&!y?Q("Account","account",g.github.login,q):m(rr,{name:"Account",children:["@",g.github.login]}),g.published||
y?a(rr,{name:"Repository",children:a("code",{children:g.repo.name})}):Q("Repository","repo",g.repo.name),Q("License","license",g.licence,g.licenses),Q("Copyright","copyright",g.copyright),g.published?
Q("Version bump","bump","patch",["patch","minor","major"]):null,Q("Changelog","changes",g.changes||f.changes),g.published?m("details",{children:[a("summary",{children:"Publish history"}),[g.published,
...g.published.history||[]].map(ne=>a(rr,{name:"v"+ne.version,children:m("code",{children:[ne.commit.slice(0,8)," · ",ne.source?"Source":"Game only"]})},ne.commit))]}):null]}):null:m(Ze,{children:[a(
rr,{name:"Format",children:a(hu,{label:"Format",value:f.format,change:ne=>L("format",ne),choices:[["folder","Folder"],["zip","ZIP"]]})}),Q("Destination","destination",g?.destination),Q("Name","name",g?.
name)]}),k?a("div",{role:"alert",children:k}):null,ie.map((ne,Y)=>a("div",{role:"alert",children:ne.message},Y)),Ee?a("div",{className:"cs-share-warn",children:Ee.message}):null,g?.removed?.length?m("\
details",{open:!0,children:[m("summary",{children:["Removed from this version (",g.removed.length,")"]}),g.removed.map(ne=>a("div",{children:ne},ne))]}):null,$||j.length?a(kK,{files:$,changed:h&&g.changed,
warnings:j}):null]},p),m("div",{className:"cs-share-actions",children:[a("button",{type:"button",onClick:y?()=>S(!1):n,children:y?"Back":"Cancel"}),ce?a("button",{type:"button",disabled:C,onClick:_,children:"\
Check again"}):m("button",{type:"button",className:"cs-share-primary",disabled:C||h&&g?.github?.signedIn&&!f.changes?.trim()&&!k,onClick:()=>ke?void H("confirm"):void O(!0),children:[a(F,{name:h?"clou\
d-upload":"desktop-download",size:15}),C?"Checking…":ke?h?te:ae:h?"Review upload":"Review export"]})]})]})]})}o(EK,"SharePanel");var f0=`.cs-game-actions,.cs-share-actions,.cs-share-game,.cs-share-setup,.cs-share-review{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.cs-game-actions{align-self:end}:root [data-slot=dialo\
g-overlay].cs-share-overlay{
backdrop-filter:blur(2px);background:color-mix(in srgb,black 58%,transparent)}:root [data-slot=dialog-content].cs-share[role=dialog]{--share-pad: 30px;width:min(648px,calc(100% - 32px));max-width:none\
;
max-height:calc(100% - 32px);inset:50% auto auto 50%;translate:-50% -50%;height:auto;border:3px solid var(--ui-accent);border-radius:0;padding:0;background:var(--ui-bg-editor);color:var(--ui-text-prim\
ary);
font-size:13px;box-shadow:0 0 0 4px color-mix(in srgb,var(--ui-bg-editor) 70%,transparent),0 18px 58px color-mix(in srgb,black 50%,transparent)}.cs-share .cs-share-inner{display:flex;flex-direction:co\
lumn;
gap:0;min-height:0;overflow:hidden;padding:0}.cs-share [data-slot=dialog-header]{align-items:center;text-align:center;gap:11px;padding:24px 20px 17px;color:var(--ui-text-secondary);border-bottom:1px s\
olid
var(--ui-stroke-secondary)}.cs-share [data-slot=dialog-header] h2[data-slot=dialog-title],.cs-share h3{letter-spacing:normal;font:700 var(--share-heading, 34px)/1 ${je};margin:0;text-transform:upperca\
se;
color:var(--ui-text-primary)}.cs-share h3{font-size:22px;margin-bottom:5px}.cs-share-body{min-height:0;overflow:auto;overscroll-behavior:contain;overflow-wrap:anywhere;padding:0 var(--share-pad)}.cs-s\
hare-options{
display:flex;border:1px solid var(--ui-stroke-secondary)}.cs-share-options button,.cs-share-review button,.cs-share-path button,.cs-share-actions button,.cs-share-setup button{display:inline-flex;just\
ify-content:center;
align-items:center;gap:7px;font:700 11px/1.3 ${ee};letter-spacing:.08em;text-transform:uppercase;cursor:pointer;border-radius:0}.cs-share-options button{background:transparent;color:var(--ui-text-seco\
ndary);
padding:7px 12px}.cs-share-options button:not([aria-pressed=true]):hover,.cs-share-review button:hover{color:var(--ui-text-primary)}.cs-share-options [aria-pressed=true]{background:var(--ui-accent);co\
lor:var(--ui-bg-editor)}
.cs-share [data-slot=dialog-header] .cs-share-options{gap:31px;border:0}.cs-share [data-slot=dialog-header] .cs-share-options button{font:700 17px/1 ${je};letter-spacing:normal;padding:5px 0;border-bo\
ttom:2px
solid transparent}.cs-share [data-slot=dialog-header] .cs-share-options [aria-pressed=true]{background:transparent;color:var(--ui-accent);border-color:currentColor}.cs-share-game{gap:14px;padding:16px\

0}.cs-share-game .cs-cart{width:64px;pointer-events:none}.cs-share-title{flex:1;min-width:min(175px,60%)}.cs-share-game strong{display:inline-flex;align-items:center;gap:6px;font:700 11px/1.4 ${ee};
color:var(--ui-accent)}.cs-share-game .cs-share-ok{color:var(--ui-green)}.cs-share code{font:12px/1.6 ${ee};color:var(--ui-text-secondary);overflow-wrap:anywhere}.cs-share-game code{font-size:11px}
.cs-share-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;justify-content:space-between;border-top:1px solid var(--ui-stroke-secondary);padding:7px 0;min-height:46px}.cs-share-row>span\
{
color:var(--ui-text-secondary)}.cs-share-body>.cs-share-row>span{font:700 17px/1.2 ${je};text-transform:uppercase}.cs-share-path{display:flex;justify-content:flex-end;gap:6px}.cs-share-row input,.cs-s\
hare-path{
width:58%}.cs-share-row .cs-share-path input{flex:1;min-width:0}.cs-share-row input,.cs-share-row select{padding:6px 9px;height:32px;background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-\
secondary);
border-radius:0;font:12px/1.4 ${ee};color:var(--ui-text-primary)}.cs-share-row select{max-width:100%}.cs-share summary{cursor:pointer;color:var(--ui-accent);padding:12px 0}.cs-share-review{position:st\
icky;
top:0;background:var(--ui-bg-editor);border-top:1px solid var(--ui-stroke-secondary);justify-content:space-between;padding:10px 0}.cs-share-review button{padding:8px 0;background:transparent;color:var\
(--ui-accent)}
.cs-share-review button[aria-expanded=true]{text-decoration:underline;text-underline-offset:4px}.cs-share details .cs-share-row,.cs-share-details .cs-share-row{min-height:32px;font:12px/1.4 ${ee}}.cs-\
share-actions{
justify-content:space-between;padding:14px var(--share-pad);border-top:1px solid var(--ui-stroke-secondary)}.cs-share-actions button,.cs-share-path button{color:var(--ui-text-secondary);border:1px sol\
id
var(--ui-stroke-secondary);background:transparent;height:36px;padding:0 15px}.cs-share-path button{height:32px;padding:0 8px}.cs-share-actions button:hover,.cs-share-path button:hover{background:var(-\
-ui-bg-quaternary);
color:var(--ui-text-primary)}.cs-share-actions .cs-share-primary{font:700 16px/1 ${je};letter-spacing:.015em;padding:0 19px;background:var(--ui-accent);color:var(--ui-bg-editor);border:0}.cs-share-act\
ions
.cs-share-primary:hover{background:color-mix(in srgb,var(--ui-accent) 85%,var(--ui-text-primary));color:var(--ui-bg-editor)}.cs-share-actions button:disabled{opacity:.5;cursor:default;pointer-events:n\
one}
.cs-share :is(button,select,input,summary):focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-share-setup,.cs-share-warn,.cs-share [role=alert]{padding:7px 0}.cs-share .cs-share-w\
arn{
color:var(--ui-yellow)}.cs-share [role=alert]{color:var(--ui-red)}.cs-share-result{display:grid;gap:16px;padding:20px var(--share-pad);overflow:auto;overflow-wrap:anywhere}.cs-share-result .cs-share-a\
ctions{
padding:14px 0 0}@media(max-width:566px),(max-height:580px){:root [data-slot=dialog-content].cs-share[role=dialog]{--share-pad: 14px;--share-heading: 26px}.cs-share [data-slot=dialog-header]{padding:1\
4px
16px 12px;gap:6px;font-size:12px}.cs-share-game{padding:10px 0;gap:10px}.cs-share-game .cs-cart{width:45px}.cs-share-actions{padding-block:10px}.cs-share-actions button,.cs-share-actions .cs-share-pri\
mary,
.cs-share-options button{padding-inline:8px}}@media(max-width:480px){.cs-share-row input,.cs-share-path{width:100%}}`;var h0=`.cs-dev{align-items:center;background:var(--ui-bg-quaternary);display:flex;flex-wrap:wrap;gap:8px 14px;padding:11px 14px}.cs-dev .dot{background:var(--ui-text-quaternary);flex:none;height:8px;\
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
5cqw/1.3 ${ee};gap:3cqw;height:100%;letter-spacing:.06em;padding:6cqw;text-align:center;text-transform:uppercase;width:100%}.cs-cart .ph small{color:var(--ui-text-quaternary);font-size:3.6cqw}.cs-cart\

.hov{display:grid;inset:0;opacity:0;place-items:center;position:absolute;transition:opacity .15s}.cs-gcard:hover .cs-cart .hov,.cs-cart:focus-visible .hov{opacity:1}.cs-cart .hov span{background:var(-\
-ui-accent);
border-radius:50%;color:var(--ui-bg-editor);display:grid;height:18cqw;place-items:center;width:18cqw}.cs-cart.ghost::before{filter:grayscale(1);opacity:.28}.cs-cart.ghost .slot{color:var(--ui-text-sec\
ondary)}
.cs-gcard .info{display:flex;flex-direction:column;gap:4px;min-width:0}.cs-gcard h3{font:700 20px/1 ${je};letter-spacing:.03em;margin:0;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase;\

white-space:nowrap}.cs-gtag{color:var(--ui-text-secondary);font-size:12px;line-height:1.4;margin:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-gtag.none{color:var(--ui-text-quaternar\
y);
font-style:italic}.cs-gtag.bad{color:var(--ui-red)}.cs-gline{align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:11px ${ee};gap:4px 12px;min-height:18px}.cs-gst{align-ite\
ms:center;
display:inline-flex;font:700 10px/1 ${ee};gap:6px;letter-spacing:.08em;text-transform:uppercase;white-space:nowrap}.cs-gst i{background:currentColor;border-radius:50%;height:7px;width:7px}.cs-gst.good\
{
color:var(--ui-green)}.cs-gst.warn{color:var(--ui-yellow)}.cs-gst.bad{color:var(--ui-red)}.cs-gst.quiet{color:var(--ui-text-tertiary)}.cs-cart .nocover{align-items:center;background:color-mix(in srgb,\
black
72%,transparent);border-radius:1cqw;bottom:17.5%;color:white;display:inline-flex;font:700 3.4cqw/1 ${ee};gap:1.4cqw;letter-spacing:.08em;padding:1.4cqw 2.2cqw;position:absolute;right:16%;text-transfor\
m:uppercase}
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

color:var(--ui-text-secondary);display:inline-flex;font:700 10.5px/1 ${ee};gap:8px;letter-spacing:.08em;padding:7px 11px;text-transform:uppercase;white-space:nowrap}button.cs-hwchip{cursor:pointer}
button.cs-hwchip:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-hwchip i{background:var(--ui-text-quaternary);border-radius:50%;height:7px;width:7px}.cs-hwchip.on i{backgrou\
nd:var(--ui-green);
box-shadow:0 0 0 3px color-mix(in srgb,var(--ui-green) 22%,transparent)}.cs-empty{align-items:start;display:grid;gap:48px;grid-template-columns:minmax(0,560px) minmax(0,1fr)}.cs-empty>.cs-col{gap:16px\
}
.cs-empty>.cs-art{max-width:340px}.cs-gfolder{align-items:center;display:flex;flex-wrap:wrap;gap:4px 10px;margin-top:8px;min-width:0}.cs-gfolder>.cs-mono{min-width:0;overflow:hidden;text-overflow:elli\
psis;
white-space:nowrap}`;var g0=`.cs-mine{display:flex;flex-direction:column;gap:14px}.cs-sr{clip:rect(0 0 0 0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}.cs-flash .cs-col{gap:10px}.cs-flash-fa\
cts{display:grid;
gap:6px 14px;grid-template-columns:max-content minmax(0,1fr);margin:0}.cs-flash-fact{display:contents}.cs-flash-fact dt{color:var(--ui-text-tertiary);font-size:12px}.cs-flash-fact dd{color:var(--ui-te\
xt-primary);
font-size:12.5px;margin:0;min-width:0}.cs-flash-fact dd.mono{font:11.5px ${ee};overflow-wrap:anywhere}.cs-flash-warn{color:var(--ui-yellow);font-size:12.5px;margin:0}.cs-flash-notes{color:var(--ui-tex\
t-secondary);
display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-flash-devices{display:flex;flex-direction:column;gap:6px}.cs-delete .cs-why{font-size:11px;font-style:normal;ma\
rgin-left:8px;
opacity:.8}`;async function or(e,t={},n){try{return await Oe($m,{action:e,...t},n)}catch(r){return{ok:!1,error:Qe(r,"install on your Chromatic")}}}o(or,"askDevice");var bu=he(0),xu=he(0),Wi=new Map,KK=["scanning","dispatching","flashing"],CK={succeeded:"Installed on Chromatic",failed:"Install failed",refused:"Install failed",unknown:"Install outcome unknown"},NK=o(
()=>bu.set(bu.get()+1),"followFlashes"),b0=o(()=>xu.set(xu.get()+1),"forgetDeviceStatus");function x0(e){e?.requestId&&Wi.set(e.requestId,dn(e)?"following":"told"),NK()}o(x0,"followFlash");var dn=o(e=>!!e&&
e.phase!=="settled","writing");function dc(e){return dn(e)?e.stage?`Installing on Chromatic… (${e.stage})`:"Installing on Chromatic…":CK[e?.outcome]??null}o(dc,"flashLabel");function y0(e){e.outcome===
"succeeded"?D.notify({kind:"success",message:`Installed on Chromatic: ${e.title??"the game"}`}):(e.outcome==="failed"||e.outcome==="refused")&&D.notify({kind:"error",message:`Install failed${e.error?`\
: ${e.error}`:"."}`})}o(y0,"tell");function BK(e){for(let t of e){let n=Wi.get(t.requestId);dn(t)?n!=="told"&&Wi.set(t.requestId,"following"):n==="following"&&(Wi.set(t.requestId,"told"),y0(t))}}o(BK,
"observe");function yu(e){let t=Le(),n=se(bu),r=se(xu),s=(e??[]).filter(p=>p.deviceOp).map(p=>({...p.deviceOp,game:p.id})),i=Ke({queryKey:[W,"deviceInstall",r],queryFn:o(()=>or("status"),"queryFn"),enabled:n>
0||s.some(dn),refetchInterval:o(p=>{let u=p.state.data;return Object.values(u?.records??{}).some(dn)||KK.includes(u?.session?.state)||s.some(dn)?1e3:!1},"refetchInterval"),refetchOnWindowFocus:!1,retry:!1}),
l=i.data?.ok===!0?Object.values(i.data.records??{}).filter(p=>p?.game):[],c=Object.fromEntries([...s,...l].map(p=>[p.game,p]));return I(()=>{n>0&&i.refetch?.()},[n]),I(()=>{BK(l),l.some(p=>p.phase==="\
settled"&&Wi.get(p.requestId)==="told")&&t.invalidateQueries({queryKey:[W,"games"]})},[i.data]),{ops:c,check:o(async p=>{let u=await or("check",{game:p.id});u.ok!==!0?D.notify({kind:"error",message:u.
error||"The install could not be checked."}):u.record?.outcome==="unknown"?D.notify({kind:"info",message:"The install outcome is still unknown."}):u.record&&y0(u.record),t.invalidateQueries({queryKey:[
W,"games"]}),i.refetch?.()},"check")}}o(yu,"useDeviceOps");function w0(){return a("div",{"aria-hidden":!0,className:"cs-art"})}o(w0,"Art");function v0({ctx:e,path:t}){return typeof t!="string"||!t?null:m("div",{className:"cs-gfolder",children:[a("span",{className:"cs-faint",children:"Games folder"}),a("span",{className:"cs-mono",title:t,
children:t}),m(U,{onClick:o(()=>{Kn(e,t,"The games folder is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"ghost",children:[a(F,{name:"folder-opened",size:14}),"\
Open games folder"]})]})}o(v0,"GamesFolder");var Ko=he(null),k0=o(()=>se(Ko),"useFlash"),RK={NOT_BUILT:"Build it first",CHANGED:"Changed since its build",ROM_CHANGED:"ROM changed",NO_PROVENANCE:"No checksum from its author",NOT_A_ROM:"Not a cart\
ridge ROM"};function pc(e,{hardwareOn:t,busy:n}){return t?n?"Busy":e.state==="unchecked"?null:e.flash?.ok===!1?RK[e.flash.code]??"Not ready":e.flash||e.rom?null:"Build it first":"Needs your Chromatic"}
o(pc,"installBlocked");var wu=o(e=>Ko.get()===e,"current");function Ds(e,t){let n={...e,...t};return Ko.set(n),n}o(Ds,"show");async function qi(e,t){let n=Ds({surface:t,game:e},{step:"finding"}),r=await or(
"devices",{game:e.id},12e4);if(!wu(n)){r.session&&or("cancel",{session:r.session});return}let s=Array.isArray(r.devices)?r.devices:[];if(r.ok!==!0||!s.length){r.ok===!0||r.code==="NO_DEVICE"?Ds(n,{step:"\
none",diagnostics:r.diagnostics??[]}):(Ko.set(null),D.notify({kind:"error",message:r.error||"Install on Chromatic could not start."}));return}let i=Ds(n,{step:"choose",session:r.session,devices:s,diagnostics:r.
diagnostics??[]});s.length===1&&await vu(i,s[0].choice)}o(qi,"startFlash");async function vu(e,t){let n=Ds(e,{step:"reading"}),r=await or("confirm",{session:e.session,choice:t});if(wu(n)){if(r.ok!==!0){
uc(),D.notify({kind:"error",message:r.error||"The game could not be read."});return}Ds(n,{step:"confirm",facts:r})}}o(vu,"chooseDevice");async function A0(e){let t=Ds(e,{step:"sending"}),n=await or("f\
lash",{session:e.session,confirm:e.facts.confirm});wu(t)&&Ko.set(null),x0(n.record),n.ok!==!0&&D.notify({kind:"error",message:n.error||"Install failed."})}o(A0,"confirmFlash");function uc(){let e=Ko.get();
!e||e.step==="sending"||(Ko.set(null),e.session&&or("cancel",{session:e.session}))}o(uc,"closeFlash");var MK=36e5;function S0(e){let t=Le(),n=Ke({queryKey:[W,"gameUpdates",e],queryFn:o(()=>Oe(ef,{}),"queryFn"),refetchOnMount:"always",refetchInterval:MK,refetchOnWindowFocus:!1,retry:!1});I(()=>{n.data&&
t.invalidateQueries({queryKey:[W,"games"]})},[n.data])}o(S0,"useUpdateCheck");function E0(e){let{version:t,remoteVersion:n}=e??{};return t&&n&&t!==n?`Update available: ${t} → ${n}`:"Update available"}
o(E0,"updateLabel");var C0="Make this game’s card: draw a 160x144 pixel-art cover in the game’s own palette and write its tagline, description and genres, with chromatic_game_info.",K0={ready:["good","Ready"],changed:[
"warn","Changed"],failed:["bad","Build failed"],unbuilt:["quiet","Not built"],romChanged:["bad","ROM changed"]};function PK(e,t,n){return t.state==="romChanged"?{icon:"play",label:"Play",tone:"outline",
disabled:!0,title:"ROM changed since it was installed",run:o(()=>null,"run")}:Et(t)&&!["ready","unchecked"].includes(t.state)?{icon:"play",label:"Play",tone:"outline",disabled:!0,title:"No ROM to play",
run:o(()=>null,"run")}:t.state==="failed"?{icon:"tools",label:"Fix in chat",tone:"outline",title:"Puts the build error in its chat, not sent",run:o(()=>yn(e,t,Yh(t)),"run")}:t.state==="unbuilt"?{icon:"\
play",label:"Build in chat",title:"Puts a build prompt in its chat, not sent",run:o(()=>yn(e,t,xi(t)),"run")}:t.state==="changed"?{icon:"play",label:"Build & play",title:`Edited since its last build: \
puts a build prompt in its chat, not sent. ${we} shows it beside the chat when it is built.`,run:o(()=>yn(e,t,xi(t)),"run")}:{icon:"play",label:"Play",title:`Play ${t.displayTitle||t.title} on the Emu\
lator page`,run:o(()=>n(t.id),"run")}}o(PK,"primaryAction");function TK(e,t,n){let r=e.install;if(!r||!t)return[];let s=r.previous;return[r.update?.available?n("cloud-download","Update",()=>t.update(e)):
null,s?n("history",s.version?`Go back to ${s.version}`:"Go back",()=>t.goBack(e)):null,r.repair?n("refresh","Reinstall",()=>t.reinstall(e)):null]}o(TK,"changeRows");function _K({ctx:e,game:t,image:n,busy:r,
changes:s,deviceOp:i,hardwareOn:l,onInstall:c,onCheck:d,onDelete:p,onPlay:u,onMakeCover:h}){let[f,b]=N(!1),[g,x]=N(!1),y=G(null),S=t.displayTitle||t.title,w=PK(e,t,u),E=!["failed","unbuilt","romChange\
d"].includes(t.state),k=t.card??null,v=n?.cover??t.cover,C=k?.complete&&(t.imageVersion?v:!0),M=!Et(t),P=pc(t,{hardwareOn:l,busy:r});I(()=>{if(!f)return;let R=o(()=>[...y.current?.querySelectorAll?.("\
.cs-gmenu button:not(:disabled)")??[]],"items"),T=o(O=>{y.current&&!y.current.contains(O.target)&&b(!1)},"onDown"),B=o(O=>{if(O.key==="Escape")b(!1),y.current?.querySelector(".cs-split .caret")?.focus?.();else if(O.
key==="ArrowDown"||O.key==="ArrowUp"){let L=R(),z=L.indexOf(document.activeElement);O.preventDefault(),L[(z+(O.key==="ArrowDown"?1:L.length-1))%L.length]?.focus?.()}},"onKey");return R()[0]?.focus?.(),
window.addEventListener("mousedown",T),window.addEventListener("keydown",B),()=>{window.removeEventListener("mousedown",T),window.removeEventListener("keydown",B)}},[f]);let K=o(async R=>{b(!1),x(!0);
try{await R()}finally{x(!1)}},"run"),A=o((R,T,B,{disabled:O=!1,why:L}={})=>m("button",{disabled:O,onClick:o(()=>{K(B)},"onClick"),role:"menuitem",title:L,type:"button",children:[a(F,{name:R,size:13}),
a("span",{children:T}),L&&O?a("em",{children:L}):null]},T),"item"),_=[...TK(t,s,A),t.state==="changed"&&t.webExport?A("play","Play last build",()=>u(t.id)):null,E?A("desktop-download","Install on Chro\
matic",()=>c(t),{disabled:!!P,why:P??void 0}):null,i?.outcome==="unknown"&&d?A("question","Check",()=>d(t)):null,M?A("comment-discussion","Open its chat",()=>yn(e,t)):null,M&&!C&&h?A("sparkle",v?"Fini\
sh card":"Make cover art",()=>h(t)):null,t.projectRoot?A("folder-opened","Show in folder",()=>Kn(e,t.projectRoot,"The game is on the computer running Hermes. Its folder path is copied.")):null,p?A("tr\
ash","Delete",()=>p(t),{disabled:r,why:r?"Busy":void 0}):null,a(xr,{name:"games.cardMenu",props:{ctx:e,game:t,hardwareOn:l,item:A}},"more")].filter(Boolean);return m("div",{className:"cs-split",ref:y,
children:[a(vt,{label:w.title,children:m("button",{className:`main ${w.tone??"solid"}`,disabled:r||g||w.disabled===!0,onClick:o(()=>{K(w.run)},"onClick"),type:"button",children:[a(F,{name:w.icon,size:13}),
w.label]})}),a("button",{"aria-expanded":f,"aria-haspopup":"menu","aria-label":`More for ${S}`,className:`caret ${w.tone??"solid"}`,disabled:r,onClick:o(()=>b(!f),"onClick"),type:"button",children:a(F,
{name:"chevron-down",size:12})}),f&&!r?a("div",{"aria-label":`${S} actions`,className:"cs-gmenu",role:"menu",children:_}):null]})}o(_K,"GameActions");function IK({layout:e}){let t=[...e?.problems??[],
...e?.warnings??[]];return t.length?m("span",{className:`cs-gst ${e.problems?.length?"bad":"warn"}`,title:t.map(n=>n.message||n.path||n.code).join(`
`),children:[a("i",{}),"Layout"]}):null}o(IK,"LayoutTag");function DK({folders:e}){return e?.length?m("span",{className:"cs-gst warn",title:e.join(`
`),children:[a("i",{}),"Same id"]}):null}o(DK,"DuplicateTag");var OK={succeeded:"good",failed:"bad",refused:"bad",unknown:"bad"};function GK({game:e,job:t,deviceOp:n}){if(tt(t))return m("span",{className:"\
cs-gst change warn",children:[a("i",{}),Vr(t)]});let r=dc(n),s=o((i,l)=>m("span",{className:`cs-gst change ${i}`,children:[a("i",{}),l]}),"tag");return dn(n)?s("warn",r):n?.outcome==="unknown"?s("bad",
r):e.install?.update?.available?s("good",E0(e.install.update)):r?s(OK[n.outcome]??"bad",r):null}o(GK,"ChangeTag");function N0({ctx:e,game:t,job:n=null,changes:r=null,deviceOp:s=null,hardwareOn:i,onInstall:l,
onCheck:c,onDelete:d,onPlay:p,onMakeCover:u}){let[h,f,b]=Er(t),g=t.displayTitle||t.title,x=t.card??null,y=tt(n)||dn(s),S=!["unbuilt","failed","romChanged"].includes(t.state),w=S&&!y,[E,k]=K0[t.state]??
(t.state==="unchecked"?[]:K0.unbuilt),v=k?Hh(t,{kind:!1}):[],C=v[v.length-1];return m("article",{className:"cs-gcard",children:[a(nn,{disabled:!w,image:f,imageRef:h,pending:b,label:w?`Play ${g}`:g,note:S?
"Title screen after first play":"No build yet",onClick:o(()=>p(t.id),"onClick"),play:w,title:g}),m("div",{className:"info",children:[a("h3",{title:g,children:g}),t.state==="failed"&&t.error?a("p",{className:"\
cs-gtag bad",title:t.error,children:t.error}):x?.tagline?a("p",{className:"cs-gtag",title:[x.description||x.tagline,x.genres?.length?x.genres.join(" · "):null].filter(Boolean).join(`
`),children:x.tagline}):a("p",{className:"cs-gtag none",children:"No description yet"}),m("div",{className:"cs-gline",title:v.join(" · "),children:[k?m("span",{className:`cs-gst ${E}`,children:[a("i",
{}),k]}):null,a("span",{children:C}),a(GK,{deviceOp:s,game:t,job:n}),a(IK,{layout:t.layout}),a(DK,{folders:t.duplicateId})]})]}),m("div",{className:"cs-game-actions",children:[a(_K,{ctx:e,game:t,image:f,
busy:y,changes:r,deviceOp:s,hardwareOn:i,onCheck:c,onDelete:d,onInstall:l,onMakeCover:u,onPlay:p}),a(cc,{ctx:e,game:t,busy:y})]})]})}o(N0,"GameCard");var Xr=he(null),LK={OUTSIDE_GAMES:"Not in the games folder",NESTED_GAME:"Holds another game",NO_ROM_SHA:"No checksum from its author",NO_CHECKED_ROM:"Its checked ROM is gone"};async function R0(e){let t={
game:e,plan:null};Xr.set(t);let n;try{n=await Oe(Js,{action:"plan",id:e.id})}catch(r){n={ok:!1,error:Qe(r,"delete games")}}if(Xr.get()===t){if(n?.ok!==!0){Xr.set(null),D.notify({kind:"error",message:n?.
error||"The game could not be read."});return}Xr.set({game:e,plan:n})}}o(R0,"askDelete");var B0=o((e,t)=>t?"Delete":{game:"Game",source:"Source",everything:"Both"}[e],"label");function FK(e,t){return t.
trash?.ok===!1?"No trash for this folder":t.busy?"Busy":e.ok?null:LK[e.code]??"Not now"}o(FK,"why");function M0({ctx:e}){let t=se(Xr),n=t?.plan,r=t?t.game.displayTitle||t.game.title:"",s=o(async l=>{Xr.
set(null);let c=await Pn(e,Js,{action:"delete",id:t.game.id,part:l,revision:n.revision});c.error&&D.notify({kind:"error",message:c.error})},"choose"),i=n?n.choices.map(l=>{let c=FK(l,n);return a(U,{disabled:!!c,
onClick:o(()=>{s(l.part)},"onClick"),size:"sm",title:c??void 0,variant:"destructive",children:c?m("span",{children:[B0(l.part,n.choices.length===1),a("em",{className:"cs-why",children:c})]}):B0(l.part,
n.choices.length===1)},l.part)}):[];return a(yt,{open:!!t,onOpenChange:o(l=>{l||Xr.set(null)},"onOpenChange"),children:t?m(wt,{className:"cs-delete",children:[a(dt,{children:a(pt,{children:`Delete ${r}\
?`})}),n?null:a(He,{quiet:!0,children:"Reading the game…"}),a(_t,{children:[...i,a(U,{onClick:o(()=>Xr.set(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null})}o(M0,
"DeleteDialog");var P0=o(e=>[`Player ${e?.player??"?"}`,e?.location].filter(Boolean).join(" · "),"deviceName");function jK(e){if(!e)return null;let t=e.gameVersion??String(e.romSha256??"").slice(0,12),n=e.device?.player?
` (Player ${e.device.player})`:"";return`Last flashed from this computer: ${t}${n}`}o(jK,"lastFlashedLine");function mc({label:e,value:t,mono:n=!1}){return m("div",{className:"cs-flash-fact",children:[
a("dt",{children:e}),a("dd",{className:n?"mono":void 0,children:t})]})}o(mc,"Fact");function fc({diagnostics:e}){return e?.length?a("ul",{className:"cs-flash-notes",children:e.map((t,n)=>a("li",{children:t?.
message??String(t)},n))}):null}o(fc,"Notes");function zK(e){if(e.step==="finding")return a(He,{children:"Looking for your Chromatic…"});if(e.step==="none")return m("div",{className:"cs-col",children:[
a("p",{children:"No Chromatic found"}),a(fc,{diagnostics:e.diagnostics})]});if(e.step==="choose")return m("div",{className:"cs-col",children:[a("div",{className:"cs-flash-devices",role:"list",children:e.
devices.map(t=>a(U,{onClick:o(()=>{vu(e,t.choice)},"onClick"),role:"listitem",size:"sm",variant:"outline",children:P0(t)},t.choice))}),a(fc,{diagnostics:e.diagnostics})]});if(e.step==="confirm"||e.step===
"sending"){let t=e.facts;return m("div",{className:"cs-col",children:[m("dl",{className:"cs-flash-facts",children:[a(mc,{label:"Version",value:t.version??"—"}),a(mc,{label:"Device",value:P0(t.device)}),
a(mc,{label:"ROM size",value:Bt(t.sizeBytes,{unit:"KB"})}),a(mc,{label:"SHA-256",mono:!0,value:t.sha256})]}),t.lastFlashed?a("p",{className:"cs-faint",children:jK(t.lastFlashed)}):null,a("p",{className:"\
cs-flash-warn",role:"note",children:"This erases the game data on the cartridge, saves included."}),a(fc,{diagnostics:e.diagnostics})]})}return m("div",{className:"cs-col",children:[a(He,{children:"Re\
ading the game…"}),a(fc,{diagnostics:e.diagnostics})]})}o(zK,"body");function UK(e){let t=a(U,{disabled:e.step==="sending",onClick:uc,size:"sm",variant:"outline",children:"Cancel"},"cancel");return e.
step==="none"?[a(U,{onClick:o(()=>{qi(e.game,e.surface)},"onClick"),size:"sm",variant:"default",children:"Try again"},"again"),t]:e.step==="confirm"||e.step==="sending"?[a(U,{disabled:e.step==="sendin\
g",onClick:o(()=>{A0(e)},"onClick"),size:"sm",variant:"default",children:"Install"},"install"),t]:[t]}o(UK,"actions");function ku({surface:e}){let t=k0(),n=!!(t&&t.surface===e);return a(yt,{open:n,onOpenChange:o(
r=>{r||uc()},"onOpenChange"),children:n?m(wt,{className:"cs-flash",children:[a(dt,{children:a(pt,{children:t.facts?.title||t.game.displayTitle||t.game.title})}),zK(t),a(_t,{children:UK(t)})]}):null})}
o(ku,"FlashDialog");var WK=[["keep_mine","Keep mine"],["take_theirs","Take theirs"],["keep_both","Keep both"]];function qK(e,t,n){let r=t.expect?.baseline??{},s=e?Jr(n,e):null;return!e||tt(s)&&s.id!==t.id||e.install?.commit!==
r.commit||e.install?.mode!==r.mode}o(qK,"changedSince");function T0({ctx:e,jobs:t,games:n}){let r=Ui(e),s=Object.values(t).find(d=>d.state==="needsChoice"&&r[d.id])??null,i=s?n.find(d=>d.id===s.game)??
null:null,l=s?qK(i,s,t):!1;I(()=>{s&&l&&Qr(e,s.id)},[s?.id,l]);let c=o(async d=>{let p=r[s.id];if(Qr(e,s.id),d==="keep_mine"||!p)return;let u=await Pn(e,p.method,{...p.params,choice:d,expect:s.expect});
u.error&&D.notify({kind:"error",message:u.error})},"choose");return a(yt,{open:!!(s&&!l),onOpenChange:o(d=>{!d&&s&&Qr(e,s.id)},"onOpenChange"),children:m(wt,{className:"cs-dl-choice",children:[a(dt,{children:a(
pt,{children:"You edited this game"})}),a(_t,{children:WK.map(([d,p])=>a(U,{onClick:o(()=>{c(d)},"onClick"),size:"sm",variant:d==="keep_mine"?"outline":"default",children:p},d))})]})})}o(T0,"ChoiceDia\
log");var $K=66e4;function _0(){let[e,t]=N(""),[n,r]=N(null),[s,i]=N(null),l=G(""),c=G(0);return{link:e,change:o(u=>{l.current=u,t(u),i(h=>h&&h.link!==u.trim()?null:h)},"change"),reading:n,read:o(async()=>{
let u=l.current.trim();if(!u)return;let h=++c.current,f;r(u);try{f={link:u,answer:await Oe(Vm,{link:u},$K)}}catch(b){f={link:u,error:Qe(b,"read game links")}}h===c.current&&(r(null),l.current.trim()===
u&&i(f))},"read"),review:s,close:o(()=>i(null),"close")}}o(_0,"useLinkReview");function I0({review:e}){let t=e.reading!==null&&e.reading===e.link.trim();return m("div",{className:"cs-dl-link",children:[
a("input",{"aria-label":"Game link",onChange:o(n=>e.change(n.target.value),"onChange"),onKeyDown:o(n=>{n.key==="Enter"&&(n.preventDefault(),t||e.read())},"onKeyDown"),placeholder:"Game link",spellCheck:!1,
value:e.link}),a(U,{disabled:t||!e.link.trim(),onClick:o(()=>{e.read()},"onClick"),size:"sm",variant:"outline",children:t?"Reading…":"Read"})]})}o(I0,"LinkBox");function HK(e){return e.trash?.ok===!1?"No trash for this folder":e.busy?"Busy":e.choices?.find(t=>t.part==="everything")?.ok===!1?"Not now":null}o(HK,"blocker");var YK=60,D0=o(e=>e.toLowerCase().toUpperCase().
toLowerCase(),"fold");function QK(e,t){return[...e].length>YK?"Too long":t.some(n=>D0(n)===D0(e))?"Taken":null}o(QK,"titleBlocker");var VK=o((e,t)=>`${e} ${t}${e===1?"":"s"}`,"plural");function Au({title:e,
items:t}){return t.length?m("section",{children:[a("h4",{children:e}),a("ul",{children:t.map(n=>a("li",{children:n},n))})]}):null}o(Au,"List");function JK({changes:e,plan:t}){let n=t.chats?.length??0;
return m("div",{className:"cs-dl-changes",children:[a(Au,{items:[...e.deleted,...n?[VK(n,"chat")]:[]],title:"Deleted"}),a(Au,{items:e.replaced,title:"Replaced"}),a(Au,{items:e.added,title:"Added"})]})}
o(JK,"Changes");function O0({conflict:e,mode:t,onChoose:n,onClose:r}){let[s,i]=N(null),{holder:l,rename:c}=e,d=t?e.changes?.[t]:null,p=s?.plan,[u,h]=N(()=>new Set);I(()=>h(new Set),[e]),I(()=>Oo("game\
s.removed",E=>{E?.left&&h(k=>new Set(k).add(E.id))}),[]);let f=o(()=>{i(null),r()},"close"),b=o(E=>{i(null),n(E)},"choose"),g=o(async()=>{let E={plan:null};i(E);let k;try{k=await Oe(Js,{action:"plan",
id:l.id})}catch(v){k={ok:!1,error:Qe(v,"overwrite games")}}if(k?.ok!==!0){f(),D.notify({kind:"error",message:k?.error||"The game could not be read."});return}i(v=>v===E?{plan:k}:v)},"overwrite"),x=o(()=>[
a(dt,{children:a(pt,{children:`You already have ${l.title}`})},"head"),a(_t,{children:[a(U,{onClick:o(()=>{g()},"onClick"),size:"sm",variant:"destructive",children:"Overwrite"},"overwrite"),a(U,{onClick:o(
()=>i({title:c.title}),"onClick"),size:"sm",variant:"default",children:"Rename"},"rename"),a(U,{onClick:f,size:"sm",variant:"outline",children:"Skip"},"skip")]},"foot")],"asking"),y=o(()=>{let E=p?HK(
p):null;return[a(dt,{children:a(pt,{children:`Overwrite ${l.title}?`})},"head"),p?a(JK,{changes:d,plan:p},"changes"):a(He,{quiet:!0,children:"Reading the game…"},"reading"),a(_t,{children:[a(U,{disabled:!p||
!!E,onClick:o(()=>b({choice:"overwrite",holder:l.id,revision:p.revision}),"onClick"),size:"sm",title:E??void 0,variant:"destructive",children:E?m("span",{children:["Overwrite",a("em",{className:"cs-wh\
y",children:E})]}):"Overwrite"},"overwrite"),a(U,{onClick:f,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"confirmation"),S=o(()=>{let E=s.title.trim(),k=QK(E,c.taken.filter(M=>!u.
has(M.id)).map(M=>M.title)),v=!!E&&!k,C=o(()=>{v&&b({choice:"rename",holder:l.id,title:E})},"submit");return[a(dt,{children:a(pt,{children:"Rename"})},"head"),a(ua,{"aria-label":"Title",autoFocus:!0,onChange:o(
M=>i({title:M.target.value}),"onChange"),onFocus:o(M=>M.target.select(),"onFocus"),onKeyDown:o(M=>{M.key==="Enter"&&!M.nativeEvent?.isComposing&&(M.preventDefault(),C())},"onKeyDown"),value:s.title},"\
title"),a(_t,{children:[a(U,{disabled:!v,onClick:C,size:"sm",title:k??void 0,variant:"default",children:k?m("span",{children:["Rename",a("em",{className:"cs-why",children:k})]}):"Rename"},"rename"),a(
U,{onClick:f,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"renaming");return a(yt,{open:!!(t&&d),onOpenChange:o(E=>{E||f()},"onOpenChange"),children:t&&d?a(wt,{className:"cs-dl\
-conflict",children:o(()=>s===null?x():"title"in s?S():y(),"shown")()}):null})}o(O0,"ConflictDialog");var G0=[["game","Install game"],["game+source","Install game + source"]];function L0(e){return e?e.ok?null:e.problems?.[0]?.message??"This game cannot be installed this way.":"This game has no source \
to install."}o(L0,"blocker");var Su=o(e=>Bt(e,e<1e6?{unit:"KB"}:{}),"bytes");function XK(e,t){let n=o(s=>e.modes?.[s]?.size,"size"),r=e.modes?.["game+source"]?.ok?n("game+source"):null;return t?n(t.mode)?
Su(n(t.mode)):null:[n("game")?Su(n("game")):null,r?`${Su(r)} with source`:null].filter(Boolean).join(", ")||null}o(XK,"sizes");function ZK(e){let t=new Set;return[...e.problems??[],...Object.values(e.
modes??{}).flatMap(r=>r?.problems??[]),...e.warnings??[]].filter(r=>{let s=r.message??r.code;return t.has(s)?!1:t.add(s)})}o(ZK,"findings");function F0({ctx:e,answer:t,jobs:n,games:r,onClose:s}){let[i,
l]=N(null),[c,d]=N(null),p=i?n[i.requestId]:null,u=Object.values(n).find(K=>K.kind==="install"&&K.game===t.id&&tt(K))??null,f=(t.alreadyInstalled??[]).find(K=>K.sameSource)??null,b=f?null:t.conflict??
null,g=f?.id??b?.holder.id,x=g?r.find(K=>K.id===g):null,y=x?Jr(n,x):null,S=p?.state==="failed"&&p.error?.code==="SOURCE_MOVED",w=tt(p)||tt(y)||!!u;I(()=>{(p?.state==="succeeded"||p?.state==="needsChoi\
ce")&&s()},[p?.state]);let E=o(async(K,A={})=>{let _={source:t.source,commit:t.commit,mode:K,title:t.title,identity:t.id,...A},R=await Pn(e,Jm,_);R.error?D.notify({kind:"error",message:R.error}):l({requestId:R.
job?.id??R.requestId,mode:K})},"install"),k=o((K,A,_,R)=>a("span",{title:_??void 0,children:a(U,{disabled:!!_||w||S,onClick:R,size:"sm",variant:K==="game"?"default":"outline",children:tt(p)&&i?.mode===
K?Vr(p):A})},K),"button"),v=!!f&&f.ref===t.source?.ref&&f.commit===t.commit,C=f?[v?k("installed","Installed","This version is installed.",null):k(f.mode,"Update",L0(t.modes?.[f.mode]),()=>E(f.mode,{holder:f.
id}))]:G0.map(([K,A])=>k(K,A,L0(t.modes?.[K]),()=>b?d(K):E(K))),M=v?[]:f?[f.mode]:G0.map(([K])=>K),P=t.containsCode&&M.includes("game+source")?m("span",{className:"cs-gst warn",title:(t.plugins??[]).join(
`
`)||void 0,children:[a("i",{}),"Contains code"]},"code"):null;return m("article",{"aria-label":t.title,className:"cs-dl-review",children:[t.cover?a("img",{alt:`${t.title} cover art`,className:"cover",
src:t.cover}):null,m("div",{className:"cs-col",children:[a("h3",{children:t.title}),a("p",{className:"cs-dl-meta",children:[t.author,t.version,XK(t,f),t.licence].filter(Boolean).join(" · ")}),a("ul",
{className:"cs-dl-findings",children:ZK(t).map(K=>a("li",{children:K.message},K.message??K.code))}),m("div",{className:"cs-dl-actions",children:[...C,u&&!(tt(p)&&u.id===p.id)?m("span",{className:"cs-g\
st",children:[a("i",{}),Vr(u)]},"job"):null,P,a(U,{disabled:w,onClick:s,size:"sm",variant:"ghost",children:"Cancel"},"cancel")]})]}),b?a(O0,{conflict:b,mode:c,onChoose:o(K=>{let A=c;d(null),E(A,{conflict:K})},
"onChoose"),onClose:o(()=>d(null),"onClose")}):null]})}o(F0,"ReviewCard");async function Eu(e,t,n){let r=await Pn(e,t,n);r.error&&D.notify({kind:"error",message:r.error})}o(Eu,"changeGame");var j0=o(e=>({update:o(t=>Eu(e,dd,{id:t.id}),"update"),goBack:o(t=>Eu(e,Ym,{id:t.id}),
"goBack"),reinstall:o(t=>Eu(e,dd,{id:t.id,repair:!0}),"reinstall")}),"gameChanges");function eC({review:e}){let t=e.review;if(!t)return null;let n=t.error??(t.answer?.ok===!1&&!t.answer.problems?t.answer.
error:null);return n?a("p",{className:"cs-gtag bad",role:"alert",children:n}):t.answer?.ok===!1?a("ul",{className:"cs-dl-findings",role:"alert",children:t.answer.problems.map(r=>a("li",{children:r.message},
r.message))}):null}o(eC,"Read");function tC({job:e}){return m("article",{className:"cs-gcard",children:[a(ls,{disabled:!0,game:null,label:e.title,title:e.title}),m("div",{className:"info",children:[a(
"h3",{title:e.title,children:e.title}),a("div",{className:"cs-gline",children:m("span",{className:"cs-gst warn",children:[a("i",{}),Vr(e)]})})]})]})}o(tC,"Installing");function nC({jobs:e,games:t}){let n=Object.
fromEntries(t.map(s=>[s.id,s.displayTitle||s.title])),r=[...t.map(s=>Jr(e,s)),...Object.values(e).filter(s=>s.kind==="install")].filter(tt).map(s=>`${n[s.game]??s.title}: ${Vr(s)}`);return a("div",{"a\
ria-live":"polite",className:"cs-sr",children:[...new Set(r)].join(". ")})}o(nC,"Announcer");function z0({ctx:e,cards:t=[],games:n,jobs:r}){let s=_0(),i=s.review?.answer?.ok?s.review.answer:null,l=Object.
values(r).filter(c=>c.kind==="install"&&tt(c)&&c.game!==i?.id);return m("section",{"aria-label":"Downloaded",className:"cs-dl",children:[m("div",{className:"cs-dl-head",children:[a("h3",{className:"cs\
-dl-title",children:"Downloaded"}),a(I0,{review:s})]}),a(eC,{review:s}),i?a(F0,{ctx:e,answer:i,games:n,jobs:r,onClose:s.close},`${s.review.link}:${i.commit}`):null,t.length||l.length?a("div",{className:"\
cs-shelf",children:[...t,...l.map(c=>a(tC,{job:c},c.id))]}):null,a(T0,{ctx:e,games:n,jobs:r}),a(nC,{games:n,jobs:r})]})}o(z0,"Downloaded");function rC({hardwareOn:e,onSetUpDevice:t}){return e?m("div",{className:"cs-dev on",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Chromatic hardware tools are on"})]}):m("di\
v",{className:"cs-dev",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Playing in the emulator."}),a("span",{className:"cs-grow"}),a(U,{onClick:t,size:"sm",variant:"outline",children:"\
Set up my Chromatic"})]})}o(rC,"DeviceStrip");function U0({game:e,hardwareOn:t,label:n="Install"}){let{ops:r}=yu([e]),s=pc(e,{hardwareOn:t,busy:tt(e.job)||dn(r[e.id]??e.deviceOp)});return[a(ws,{disabled:!!s,
icon:"desktop-download",run:o(()=>qi(e,"bar"),"run"),title:s??void 0,variant:"outline",children:n},"install"),a(ku,{surface:"bar"},"dialog")]}o(U0,"InstallButton");function oC({hardwareOn:e,onSetUpDevice:t}){
return e?m("span",{className:"cs-hwchip on",children:[a("i",{}),"Chromatic tools on"]}):m("button",{className:"cs-hwchip",onClick:t,type:"button",children:[a("i",{}),"Emulator only · Set up my Chromat\
ic"]})}o(oC,"DeviceChip");function sC({games:e,ops:t}){let n=e.map(r=>[r,dc(t[r.id]??r.deviceOp)]).filter(([,r])=>r);return a("div",{"aria-live":"polite",className:"cs-sr",children:n.map(([r,s])=>`${r.
displayTitle||r.title}: ${s}`).join(". ")})}o(sC,"FlashAnnouncer");function iC({onNewGame:e}){return m("article",{className:"cs-gcard",children:[a("button",{"aria-label":"New game",className:"cs-cart \
ghost",onClick:e,type:"button",children:a("span",{className:"slot",children:m("span",{className:"cs-col",style:{alignItems:"center",gap:8},children:[a(F,{name:"add",size:26}),a("span",{className:"cs-e\
yebrow",children:"New game"})]})})}),m("div",{className:"info",children:[a("h3",{style:{color:"var(--ui-text-tertiary)"},children:"Blank cartridge"}),a("p",{className:"cs-gtag none",children:"Make a n\
ew game with Hermes"})]})]})}o(iC,"NewGameCard");function aC({ctx:e,games:t,jobs:n={},device:r={ops:{},check:null},libraryError:s,hardwareOn:i,onPlay:l,onNewGame:c,onSetUpDevice:d,onMakeCover:p}){let u=t.
data?.games,h=a(v0,{ctx:e,path:t.data?.gamesDir},"folder"),f=j0(e),b=m(U,{onClick:c,size:"sm",variant:"default",children:[a(F,{name:"add",size:14}),"New game"]}),g=[a(ku,{surface:"shelf"},"flash"),a(M0,
{ctx:e},"delete"),a(sC,{games:u??[],ops:r.ops},"announce")],x=o(w=>a(N0,{ctx:e,game:w,job:Jr(n,w),changes:f,deviceOp:r.ops[w.id]??w.deviceOp??null,hardwareOn:i,onCheck:r.check,onDelete:R0,onInstall:o(
E=>qi(E,"shelf"),"onInstall"),onMakeCover:p,onPlay:l},w.id),"card"),y=a(z0,{ctx:e,cards:(u??[]).filter(w=>w.section==="downloaded").map(x),games:u??[],jobs:n},"downloaded"),S=s?a(bt,{children:s}):null;
return s&&!u?.length?[a(Pl,{title:"Your games"},"head"),m("div",{className:"cs-col",style:{gap:12,maxWidth:"72ch"},children:[a("div",{role:"alert",children:S}),a("div",{children:b})]},"err")]:u?u.length?
[a(Pl,{title:"Your games",children:[a(oC,{hardwareOn:i,onSetUpDevice:d},"hw"),a("span",{style:{display:"contents"},children:b},"new")]},"head"),S?a("div",{role:"alert",children:S},"err"):null,m("secti\
on",{"aria-label":"My games",className:"cs-mine",children:[a("h3",{className:"cs-dl-title",children:"My games"}),m("div",{className:"cs-shelf",children:[...u.filter(w=>w.section!=="downloaded").map(x),
a(iC,{onNewGame:c},"new")]})]},"mine"),y,h,...g]:[a(rC,{hardwareOn:i,onSetUpDevice:d},"dev"),m("div",{className:"cs-empty",children:[m("div",{className:"cs-col",children:[a("h2",{className:"cs-word cs\
-title",children:"No games yet"}),a(bt,{children:"Games you make with Hermes land here, ready to play in the emulator or install on your Chromatic."}),a("div",{className:"cs-actions",children:a(U,{onClick:c,
size:"sm",variant:"default",children:"Create a new game"})}),a("p",{className:"cs-faint",children:"Already have a GB Studio project? Ask Hermes to select it and it shows up here."}),h]}),a(w0,{})]},"e\
mpty"),y,...g]:[a(Pl,{title:"Your games"},"head"),a(He,{quiet:!0,children:"Reading your games…"},"wait")]}o(aC,"GamesPage");function W0({shell:e}){let t=e.games.data?.unavailable,n=Array.isArray(t)&&
t.length?"Some games could not be read.":null,r=lc(e.ctx,e.viaProfile,e.games.data?.games),s=yu(e.games.data?.games);return S0(e.viaProfile),a(aC,{ctx:e.ctx,games:e.games,jobs:r,device:s,libraryError:e.
libraryError||n,hardwareOn:e.hardwareOn,onMakeCover:o(i=>{On("games.coverRequested",{game:i,prompt:C0}),e.go("build",i.id)},"onMakeCover"),onNewGame:o(()=>e.go("build","new"),"onNewGame"),onPlay:e.play,
onSetUpDevice:e.setUpDevice})}o(W0,"Games");var q0=`.cs-dl{display:flex;flex-direction:column;gap:14px;margin-top:8px}.cs-dl-head{align-items:center;display:flex;flex-wrap:wrap;gap:10px 18px}.cs-dl-title{font:700 13px/1 ${ee};letter-spacing:.1e\
m;margin:0;
text-transform:uppercase}.cs-dl-link{align-items:center;display:flex;flex:1 1 320px;gap:8px;max-width:560px;min-width:0}.cs-dl-link input{background:var(--ui-bg-secondary);border:1px solid var(--ui-st\
roke-secondary);
border-radius:6px;color:var(--ui-text-primary);flex:1;font:12.5px ${ee};height:30px;min-width:0;padding:0 10px}.cs-dl-link input:focus-visible{outline:2px solid var(--ui-accent);outline-offset:1px}
.cs-dl-review{align-items:start;background:var(--ui-bg-quaternary);border-radius:8px;display:grid;gap:16px;grid-template-columns:auto minmax(0,1fr);max-width:720px;padding:14px}.cs-dl-review .cover{he\
ight:144px;
image-rendering:pixelated;width:160px}.cs-dl-review h3{font:700 20px/1 ${je};letter-spacing:.03em;margin:0;text-transform:uppercase}.cs-dl-meta{color:var(--ui-text-tertiary);font:11.5px ${ee};margin:0\
}
.cs-dl-findings{color:var(--ui-text-secondary);display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-dl-findings:empty{display:none}.cs-dl-actions{align-items:center\
;
display:flex;flex-wrap:wrap;gap:8px 10px;margin-top:4px}.cs-gline .cs-gst.change{line-height:1.3;white-space:normal}.cs-gline .cs-gst.change i{flex:none}.cs-dl .cs-sr{clip:rect(0 0 0 0);height:1px;ove\
rflow:hidden;
position:absolute;white-space:nowrap;width:1px}.cs-dl-conflict .cs-why{font-size:11px;font-style:normal;margin-left:8px;opacity:.8}.cs-dl-changes{display:flex;flex-direction:column;gap:12px;max-height\
:50vh;
overflow-y:auto}.cs-dl-changes h4{font:700 11px/1 ${ee};letter-spacing:.08em;margin:0 0 6px;text-transform:uppercase}.cs-dl-changes ul{color:var(--ui-text-secondary);display:flex;flex-direction:column\
;
font:12px ${ee};gap:2px;margin:0;overflow-wrap:anywhere;padding-left:16px}@container (max-width: 520px){.cs-dl-review{grid-template-columns:1fr}}`;var $0={id:"games",label:"Games",Page:W0,css:[h0,q0,g0,f0],register:p0,listens:{"games.removed":b0},events:{"games.coverRequested":"Make cover art (or Finish card) was picked for a game: { game, promp\
t }. The game opens on Build with the prompt in its message box, not sent.","games.chatPromptRequested":"A prompt for a game's own Build conversation (Fix or Build in chat, the player's Ask Hermes and\
 notes): { game, prompt }. Emitted by openGameChat (app/chat-insert.js), which opens the game on Build; the prompt waits in its message box, not sent, and sending it makes and binds the conversation w\
hen it has none. Never for a game without its source, which has no chat.","games.removed":"A delete removed a game, its ROM or its source, or an install overwrote a game: { id, part ('everything', 'ga\
me' or 'source'), deleted (the chat ids it deleted), left (the game left the library: a whole delete that finished) }. The Studio reads the library again whichever page is shown, Build lets go of the \
deleted chats, and the emulator tab beside the chat reads the game again (gone: it closes; no ROM: its player unloads). A delete that failed part way tells what it moved too."},slots:{"games.cardMenu":"\
Extra items at the end of a game's arrow menu on the shelf. Props: { ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }; return item(...) for a menu button. icon is a Codicon name, e.g\
. 'folder-opened', 'copy'."},contributes:{"build.gameActions":[cc],"emulator.barActions":[U0]}};async function hc(e,t){let n=await e(Hm,{id:t,summary:!0});if(n?.ok===!0||n?.code==="NO_GAME")return n;throw new Error(n?.error||"Could not read the game build.")}o(hc,"readGameBuildStatus");function lC({game:e,open:t}){let n=Ke({queryKey:[W,"captures",e?.id??null],queryFn:o(()=>ft(qm,{id:e.id}),"queryFn"),enabled:!!(t&&e),refetchInterval:t?5e3:!1,retry:!1});if(!t)return null;let r=n.data?.
captures??[];return a("div",{className:"cs-rp-caps",children:n.isError?a(Or,{children:Qe(n.error,"list captures")}):r.length?r.map(s=>m("figure",{children:[s.kind==="screenshot"||/\.png$/i.test(s.path??
"")?a("img",{alt:"",src:s.url}):a("video",{controls:!0,src:s.url}),a("figcaption",{title:s.path,children:String(s.path??"").split("/").pop()})]},s.path??s.url)):a(Or,{children:"Screenshots and videos \
you take with the camera and video buttons beside the device land here and in the game's captures folder."})})}o(lC,"Captures");function gc({ctx:e,game:t,player:n,focused:r,hardwareOn:s,capturesOpen:i,
onAsk:l,onToggleCaptures:c,onFull:d,backendReady:p=!0}){let u=t?.id===At;return[m("div",{className:"cs-rp-bar",children:[a("span",{className:"cs-grow"}),a(vt,{label:"Lit while the player has keyboard \
focus. Keys typed on this page also reach the game.",children:m("span",{className:r?"cs-rp-focus on":"cs-rp-focus",children:[a("i",{}),a("span",{className:"cs-lbl",children:"Keyboard"})]})}),p&&t&&!u?
a(xr,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:s}}):null,Et(t)?null:a(ws,{disabled:!p||!n?.data?.url,icon:"comment-discussion",run:l,title:"Puts this frame and a note into the game's \
chat, not sent",variant:"ghost",children:"Ask Hermes"}),a(vt,{label:"Screenshots and videos of this game",children:a("span",{style:{display:"inline-flex"},children:m(U,{"aria-label":"Captures",disabled:!p||
!t,onClick:c,size:"sm",variant:i?"secondary":"ghost",children:[a(F,{name:"device-camera",size:14}),a("span",{className:"cs-lbl",children:"Captures"})]})})}),a(vt,{label:"Full screen",children:a("span",
{style:{display:"inline-flex"},children:a(U,{"aria-label":"Full screen",disabled:!n?.data?.url,onClick:d,size:"sm",variant:"ghost",children:a(F,{name:"screen-full",size:14})})})})]},"bar"),a(lC,{game:t,
open:p&&i},"caps")]}o(gc,"EmulatorBar");function bc({game:e,rebuilt:t,onReload:n,onLater:r}){return a("div",{className:"cs-rp-over",children:t?m("div",{className:"cs-reload",role:"status",children:[a("span",{className:"dot"}),m("span",{children:[
a("b",{children:`Hermes rebuilt ${e.title}`}),a("span",{className:"cs-small",children:" · the player is still running the earlier build"})]}),a("span",{className:"cs-grow"}),m(U,{onClick:n,size:"sm",
variant:"default",children:[a(F,{name:"refresh",size:14}),"Load the new build"]}),a(U,{onClick:r,size:"sm",variant:"ghost",children:"Later"})]},"reload"):null})}o(bc,"OverPlayer");var H0=".cs-bg[data-bg=platformer] canvas{bottom:0;filter:saturate(.78);image-rendering:pixelated;image-rendering:crisp-edges;left:0;opacity:.4;position:absolute}";function xc(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}o(xc,"rngOf");var lt=o((e,t)=>e.x<t.x+t.w&&e.
x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,"overlap"),Mt=32;function Y0(e){let t=Math.ceil(e.W/Mt)+1,n=Math.ceil((e.H+64)/Mt)+2,r=o(()=>Array.from({length:t*n},()=>[]),"mk"),s=o((i,l)=>{let c=Math.max(0,Math.
floor(l.x/Mt)),d=Math.min(t-1,Math.floor((l.x+l.w)/Mt)),p=Math.max(0,Math.floor((l.y+64)/Mt)),u=Math.min(n-1,Math.floor((l.y+l.h+64)/Mt));for(let h=p;h<=u;h++)for(let f=c;f<=d;f++)i[h*t+f].push(l)},"p\
ut");e.gw=t,e.gh=n,e.sGrid=r(),e.oGrid=r();for(let i of e.solids)s(e.sGrid,i);for(let i of e.oneways)i.mover||s(e.oGrid,i);e.stamp=0}o(Y0,"indexColliders");function Co(e,t,n,r){let s=[],i=++e.stamp,l=Math.
max(0,Math.floor((n.x-8)/Mt)),c=Math.min(e.gw-1,Math.floor((n.x+n.w+8)/Mt)),d=Math.max(0,Math.floor((n.y-8+64)/Mt)),p=Math.min(e.gh-1,Math.floor((n.y+n.h+8+64)/Mt));for(let u=d;u<=p;u++)for(let h=l;h<=
c;h++)for(let f of t[u*e.gw+h])f._st!==i&&(f._st=i,s.push(f));if(r)for(let u of r)s.push(u);return s}o(Co,"near");function Pt(e,t,n,r=.25){let s=null,i=null,l=!1;t.vy=Math.min(t.vy+r,5);let c=e.sGrid?
Co(e,e.sGrid,{x:t.x+Math.min(0,t.vx),y:t.y+Math.min(0,t.vy),w:t.w+Math.abs(t.vx),h:t.h+Math.abs(t.vy)}):e.solids,d=e.oGrid?Co(e,e.oGrid,{x:t.x+Math.min(0,t.vx),y:t.y,w:t.w+Math.abs(t.vx),h:t.h+Math.abs(
t.vy)+2},e.movers):e.oneways,p=t.x;if(t.x+=t.vx,t.vx!==0){for(let f of c)lt(t,f)&&(t.vx>0&&p+t.w<=f.x+.01?(t.x=f.x-t.w,l=!0):t.vx<0&&p>=f.x+f.w-.01&&(t.x=f.x+f.w,l=!0));t.x<0&&(t.x=0,l=!0),t.x+t.w>e.W&&
(t.x=e.W-t.w,l=!0)}let u=t.y+t.h,h=t.y;t.y+=t.vy;for(let f of c)lt(t,f)&&(t.vy>0&&u<=f.y+.01?(t.y=f.y-t.h,t.vy=0,s=f):t.vy<0&&h>=f.y+f.h-.01&&(t.y=f.y+f.h,t.vy=0,i=f));if(!n&&t.vy>=0)for(let f of d){let b=f.
y;t.x+t.w>f.x&&t.x<f.x+f.w&&u<=b+.01+Math.max(0,f.dy||0)+(f.dy<0?-f.dy:0)&&t.y+t.h>=b&&(t.y=b-t.h,t.vy=0,s=f)}return{ground:s,bumped:i,wall:l}}o(Pt,"physStep");function Q0(e,t,n){let r={x:t,y:n,w:1,h:1};
for(let s of Co(e,e.sGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+s.h)return!0;for(let s of Co(e,e.oGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+4)return!0;return!1}o(Q0,"solidAt");var No=2,V0=1e3/60,cC=150,dC=o(([e,t,n])=>.2126*e+.7152*t+.0722*n>140?"day":"night","skyFor");function pC(e,t){let n=t.getBoundingClientRect(),r=[];for(let s of e.querySelectorAll("[data-at-flat]")){if(s.
getAttribute?.("data-at-flat")==="arrival")continue;let i=s.getBoundingClientRect();i.width>=4&&r.push([Math.floor((i.left-n.left)/No),Math.ceil((i.right-n.left)/No)])}return r}o(pC,"flatSpans");function J0({
host:e,canvasEl:t,makeWorld:n,env:r,seed:s}){let{raf:i,caf:l,setTimer:c,clearTimer:d,afterPaint:p,getStyle:u,observeLayout:h,motion:f,isHidden:b,onVisibilityChange:g,onThemeChange:x}=r,y=null,S="",w="",
E="",k=null,v=null,C=null,M=0,P=null,K=null,A=o(()=>!!f?.matches,"still");e.style.setProperty("--cs-at-ground",`${48*No}px`);let _=o(()=>{k!==null&&l(k),k=null,C=null},"pause"),R=o(X=>{if(k=null,b()||
A()){_();return}M+=Math.min(100,X-(C??X)),C=X;let V=0;for(;M>=V0&&V<4;)y.step(),M-=V0,V++;V&&y.render(),k=i(R)},"frame"),T=o(()=>{if(v=null,b())return;let X={width:e.offsetWidth,height:e.offsetHeight};
if(X.width<40||X.height<40){_();return}let V=Math.ceil(X.width/No),Q=Math.ceil(X.height/No),$=!!e.querySelector?.('[data-at-flat="arrival"]'),q=pC(e,t),le=JSON.stringify(q),ce=_a(e,u),ie=dC(ce.rgb);if(ce.
css!==E&&e.style.setProperty("--cs-at-bg",ce.css),E=ce.css,!y||y.W!==V||y.H!==Q||S!==le){let Ee=y;if(y=n(s),y.build(V,Q,{flat:q}),S=le,t.style.width=`${V*No}px`,t.style.height=`${Q*No}px`,y.attach(t,ie),
A())for(let j=0;j<90;j++)y.step();Ee&&Object.assign(y,{score:Ee.score,coinsGot:Ee.coinsGot}),($||Ee?.arriving)&&(y.arrive(),y.arriving=$),y.render()}else w!==ie&&(y.setPalette(ie),y.render());!!y.arriving!==
$&&($&&y.arrive(),y.arriving=$,y.render()),w=ie,!A()&&k===null&&(k=i(R))},"sync"),B=o((X,V=!y)=>{b()||v!==null||P||(V?P=p(()=>{P=null,T()}):v=c(T,X))},"schedule"),O=o(()=>{P?.(),P=null,v!==null&&d(v),
v=null},"cancelSync"),L=o(()=>{(b()||A())&&_(),!P&&(O(),B(0))},"motionChanged"),z=o(()=>{if(b())_(),e.style.removeProperty("--cs-at-bg"),E="",K?.(),K=null;else if(!K){let X=h("data-at-flat",()=>B(cC)),
V=x(()=>B(0));K=o(()=>{X(),V()},"unwatchPage")}O(),B(0,!0)},"visibilityChanged"),H=g(z);return f?.addEventListener("change",L),z(),()=>{_(),O(),K?.(),H(),e.style.removeProperty("--cs-at-bg"),e.style.removeProperty(
"--cs-at-ground"),f?.removeEventListener("change",L)}}o(J0,"runAttract");function Z0(e){let t=[],n=o(i=>i>=1&&i<=8,"isTop");for(let i=0;i<e.rows;i++){let l=0;for(;l<e.cols;){let c=e.at(l,i);if(n(c)&&!n(e.at(l,i-1))){let d=l;for(;d+1<e.cols&&n(e.at(d+1,i))&&!n(e.at(d+1,i-1));)
d++;t.push({x0:l*24,x1:(d+1)*24,y:e.oy+i*24}),l=d+1}else l++}}let r=[];for(let i of t){let l=Math.max(0,i.x0),c=Math.min(e.W,i.x1);c-l>=12&&r.push({...i,x0:l,x1:c})}let s=[];for(let i of r)for(let l of uC(
e,i))l.id=s.length,s.push(l);e.surfaces=s}o(Z0,"buildSurfaces");function uC(e,t){let n=o(c=>{let d={x:c-10/2,y:t.y-28,w:10,h:28-.5};for(let p of Co(e,e.sGrid,d))if(lt(d,p))return!1;return!0},"standFre\
e"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1),i=[],l=null;for(let c=Math.ceil(r);c<=s+1;c++){let d=c<=s&&n(c);d&&l===null&&(l=c),!d&&l!==null&&(c-1-l>=2&&i.push({...t,x0:Math.max(t.x0,l-
4),x1:Math.min(t.x1,c-1+4),l,r:c-1}),l=null)}return!i.length&&s<r&&n((t.x0+t.x1)/2)&&i.push({...t,l:(t.x0+t.x1)/2,r:(t.x0+t.x1)/2}),i}o(uC,"standRuns");function mC(e,t){let n=o((i,l)=>{let c={x:i-10/2,
y:l-28,w:10,h:28-.5};for(let d of Co(e,e.sGrid,c))if(lt(c,d))return!1;return!0},"standFree"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1);for(s<r&&(r=s=(t.x0+t.x1)/2);r<=s&&!n(r,t.y);)r++;for(;s>=
r&&!n(s,t.y);)s--;return t.l=r,t.r=s,s>=r}o(mC,"trimSpan");function Ro(e,t,n){let r=null;for(let s of e.surfaces)Math.abs(s.y-n)<.6&&t>=s.x0-10/2&&t<=s.x1+10/2&&(!r||t>=s.x0&&t<=s.x1)&&(r=s);return r}
o(Ro,"surfaceAt");function sr(e,t,n,r,s){let i={x:t-10/2,y:n-28,w:10,h:28,vx:0,vy:r==="jump"||r==="djump"?-6.6:0},l=r!=="walk",c=r==="through"?14:0,d=n,p=r!=="djump";for(let u=0;u<200;u++){d=Math.min(
d,i.y+28),!p&&u>0&&i.vy>=-.5&&(i.vy=-5.2,p=!0);let h=i.x+10/2,f=Math.abs(s-h)>1.2?Math.sign(s-h):0;i.vx=f*1.4;let b=Pt(e,i,c>0||!1,.25);if(c>0&&c--,i.y>e.H+10)return null;if(b.ground){if(b.ground.mover)
return null;if(!l){if(f===0)return null;continue}if(u===0)continue;return{s:Ro(e,i.x+10/2,i.y+28),frames:u,rise:n-d}}l=!0}return null}o(sr,"simulate");function ew(e,t,n,r){let s={x:t-10/2,y:n-28,w:10,
h:28,vx:0,vy:-6.6},i=[];for(let l=0;l<200;l++){let c=s.x+10/2;s.vx=Math.abs(r-c)>1.2?Math.sign(r-c)*1.4:0;let d=Pt(e,s,!1,.25);if(s.y>e.groundY+10)return null;if(i.push({x:s.x+10/2,y:s.y+28*.45}),d.ground&&
l>0)return d.ground.mover?null:i}return null}o(ew,"trail");function Cu(e,t,n){let r={x:t.x,y:t.y,w:10,h:28,vx:0,vy:t.vy};for(let s=0;s<200;s++){let i=r.x+10/2;r.vx=Math.abs(n-i)>1.2?Math.sign(n-i)*1.4:
0;let l=Pt(e,r,!1,.25);if(r.y>e.groundY+10)return null;if(l.ground)return l.ground.mover?null:Ro(e,r.x+10/2,r.y+28)}return null}o(Cu,"landsFrom");var X0=[-120,-84,-60,-42,-27,-14,0,14,27,42,60,84,120];
function tw(e,t){let n=new Map,r=o((c,d,p,u)=>{if(!c||!c.s||c.s===t)return;let h=c.frames+24+(u==="walk"?0:u==="djump"?16:6),f=n.get(c.s.id);(!f||h<f.cost)&&n.set(c.s.id,{to:c.s.id,tx:d,lx:p,mode:u,cost:h})},
"keep"),s=new Set([Math.round(t.l),Math.round(t.r)]),i=Math.max(16,(t.r-t.l)/9);for(let c=t.l+i;c<t.r-6;c+=i)s.add(Math.round(c));let l=e.oneways.some(c=>!c.mover&&Math.abs(c.y-t.y)<.5&&c.x<=t.x0+1&&c.
x+c.w>=t.x1-1);for(let c of s){for(let d of X0)r(sr(e,c,t.y,"jump",c+d),c,c+d,"jump");for(let d of X0)r(sr(e,c,t.y,"djump",c+d),c,c+d,"djump");if(l)for(let d of[-21,0,21])r(sr(e,c,t.y,"through",c+d),c,
c+d,"through")}for(let[c,d]of[[Math.round(t.l),-1],[Math.round(t.r),1]])for(let p of[18,36,60,90])r(sr(e,c,t.y,"walk",c+d*p),c,c+d*p,"walk");return[...n.values()]}o(tw,"edgesFor");function wc(e,t){let n=e.
oneways,r=e.movers;e.oneways=e.oneways.filter(s=>!s.mover),e.movers=[];try{return t()}finally{e.oneways=n,e.movers=r}}o(wc,"withoutMovers");function nw(e){wc(e,()=>{for(let t of e.surfaces)e.edges.set(
t.id,tw(e,t))})}o(nw,"buildEdges");function rw(e,t){let n=e.surfaces.filter(c=>Math.abs(c.y-e.groundY)<1),r=o(()=>{let c=new Set;for(let d of n)if(!c.has(d.id))for(let p of Mo(e,d.id).dist.keys())c.add(
p);return c},"reach"),s=o(c=>Math.round((c-e.oy)/24),"rowOf"),i=new Set,l=0;for(let c=0;c<90;c++){let d=r(),p=e.surfaces.filter(v=>!d.has(v.id)&&!i.has(v.id)).sort((v,C)=>C.y-v.y);if(!p.length)break;let u=p[0],
h=s(u.y),f=Math.floor(u.x0/24),b=Math.ceil(u.x1/24)-1,g=null,x=o((v,C)=>{if(v>=e.gTop-1||C<0||C+2>=e.cols)return!1;for(let M=C;M<C+3;M++)if(!t(M,v)||e.at(M,v)!==0||e.at(M,v-1)!==0||e.at(M,v-2)!==0||e.
at(M,v+1)!==0||M>0&&e.at(M-1,v)!==0&&M===C||e.at(M+1,v)!==0&&M===C+2)return!1;return!0},"tryAt");for(let v of[3,2]){for(let C of[f-1,b-1,f-3,b+1,Math.floor((f+b)/2)-1,f-4,b+2])if(x(h+v,C)){g={r:h+v,c:C};
break}if(g)break}if(!g){i.add(u.id);continue}let{r:y,c:S}=g;for(let v=S;v<S+3;v++)e.grid[y*e.cols+v]=5;let w={x:S*24,y:e.oy+y*24,w:72,h:8,kind:"ledge",step:!0};e.oneways.push(w);let E=e.gw;for(let v=Math.
max(0,Math.floor((w.y+64)/Mt));v<=Math.min(e.gh-1,Math.floor((w.y+w.h+64)/Mt));v++)for(let C=Math.max(0,Math.floor(w.x/Mt));C<=Math.min(E-1,Math.floor((w.x+w.w)/Mt));C++)e.oGrid[v*E+C].push(w);let k={
x0:w.x,x1:w.x+w.w,y:w.y,id:e.surfaces.length};if(!mC(e,k)){i.add(u.id);continue}e.surfaces.push(k),wc(e,()=>{for(let v of e.surfaces)(v===k||Math.abs(v.y-k.y)<160&&v.x1>k.x0-160&&v.x0<k.x1+160)&&e.edges.
set(v.id,tw(e,v))}),l++}return l}o(rw,"connect");function Mo(e,t){let n=new Map([[t,0]]),r=new Map,s=new Set;for(;;){let i=null,l=1/0;for(let[c,d]of n)!s.has(c)&&d<l&&(l=d,i=c);if(i===null)break;s.add(
i);for(let c of e.edges.get(i)||[]){let d=l+c.cost;d<(n.get(c.to)??1/0)&&(n.set(c.to,d),r.set(c.to,{from:i,e:c}))}}return{dist:n,prev:r}}o(Mo,"shortest");function ow(e,t,n){let r=n,s=null,i=0;for(;r!==
t&&i++<200;){let l=e.prev.get(r);if(!l)return null;s=l.e,r=l.from}return s}o(ow,"firstEdge");function sw(e,t){let n=e.W,r=e.H,s=e.cols;e.coinSpots=[],e.arcs=[];let i=o(g=>{for(let x of e.solids)if(lt({x:g.x-2,y:g.y-2,w:g.w+4,h:g.h+4},x))return!0;for(let x of e.oneways)if(!x.mover&&lt({x:g.x-1,
y:g.y,w:g.w+2,h:g.h+3},x))return!0;return g.x<2||g.x+g.w>n-2||g.y<14},"blocked"),l=n*r>38e4?56:42,c=o(g=>e.coinSpots.some(x=>Math.hypot(x.x-g.x,x.y-g.y)<l),"crowded"),d=o((g,x)=>{let y=[];for(let S of g){
let w={x:S.x,y:S.y,w:12,h:16};if(i(w)||c(w))return null;y.push(S)}for(let S of y)x&&(S.arc=x),e.coinSpots.push(S);return y},"add"),p=e.surfaces.map(g=>g.id).sort(()=>t()-.5),u=Math.max(3,Math.round(s/
5));wc(e,()=>{for(let g of p){if(e.arcs.length>=u)break;let x=e.surfaces[g],y=(e.edges.get(g)||[]).filter(S=>S.mode==="jump"&&Math.abs(S.lx-S.tx)>=40&&e.surfaces[S.to].y<=x.y+4).sort(()=>t()-.5);for(let S of y){
let w=ew(e,S.tx,x.y,S.lx);if(!w)continue;let E=[],k=null;for(let K of w)(!k||Math.hypot(K.x-k.x,K.y-k.y)>=30)&&(E.push({x:Math.round(K.x)-6,y:Math.round(K.y)-8}),k=K);let v=E.slice(1,-1).filter(K=>!i(
{x:K.x,y:K.y,w:12,h:16}));if(v.length<3)continue;let C=Math.floor((v.length-Math.min(4,v.length))/2),M={from:g,to:S.to,tx:S.tx,lx:S.lx,coins:[]},P=d(v.slice(C,C+Math.min(4,v.length)),M);if(P){M.coins=
P,e.arcs.push(M);break}}}});let h=Math.max(30,Math.round(n*r/9e3)),f=[[],[],[],[]];for(let g of e.surfaces)g.r-g.l>=34&&f[Math.min(3,Math.floor(g.y/(e.groundY/4+.01)))].push(g);for(let g of f)g.sort(()=>t()-
.5);let b=[];for(let g=0;f.some(x=>x.length);g++){let x=f[g%4];x.length&&b.push(x.shift())}for(let g of b){if(e.coinSpots.length>=h)break;if(e.arcs.some(S=>S.from===g.id||S.to===g.id)&&t()<(l<50?.2:.6))
continue;let x=Math.max(1,Math.floor((g.r-g.l)/200)),y=(g.r-g.l)/x;for(let S=0;S<x&&e.coinSpots.length<h;S++){let w=g.l+S*y,E=w+y,k=E-w>=90&&t()<.6?3:2,v=30,C=t()<.25?52:0,M=(k-1)*v,P=w+M/2+t()*Math.max(
0,E-w-M);d(Array.from({length:k},(K,A)=>({x:Math.round(P+(A-(k-1)/2)*v)-6,y:g.y-22-C})))}}e.coinSpots=e.coinSpots.filter(g=>{if(g.arc)return!0;let x={x:g.x,y:g.y,w:12,h:16},y=null;for(let E of e.surfaces)
g.x+6>=E.l-1&&g.x+6<=E.r+1&&E.y>=g.y+16&&(!y||E.y<y.y)&&(y=E);if(!y)return!1;let S={x:g.x+6-10/2,y:y.y-28,w:10,h:28,vx:0,vy:0};if(lt(S,x))return!0;let w={...S,vy:-6.6};for(let E=0;E<90;E++){if(Pt(e,w,
!1),lt(w,x))return!0;if(w.vy===0&&E>2)break}return!1})}o(sw,"placeCoins");function iw(e,t,n,{flat:r=[]}={}){let s=xc(n),i=Math.ceil(e/24),l=Math.max(4,Math.floor(t/24)),c=t-l*24,d=new Uint8Array(i*l),p=o((R,T)=>R<0||R>=i||T<0||T>=l?0:d[T*i+R],"at"),u=o((R,T,B)=>{R>=0&&R<i&&
T>=0&&T<l&&(d[T*i+R]=B)},"set"),h=o(R=>c+R*24,"cellY"),f=o((R,T)=>T>=1,"free"),b=l-2;for(let R=0;R<i;R++)u(R,b,1),u(R,b+1,2);let g=new Uint8Array(i),x=o((R,T)=>{for(let B=Math.max(0,R);B<=Math.min(i-1,
T);B++)g[B]=1},"claim"),y=o((R,T)=>{for(let B=R;B<=T;B++)if(B<2||B>i-3||g[B])return!1;return!0},"open"),S=[],w=o((R,T,B)=>{for(let O=1;O<=B;O++)u(R,b-O,6),u(R+1,b-O,6);S.push({c:R,dir:T,h:B,x:R*24,y:h(
b-B),timer:60+Math.floor(s()*300)}),x(R-1,R+2)},"pipe");for(let[R,T]of r)x(Math.floor(R/24)-1,Math.ceil(T/24));if(i>=10&&l>=6){!g[1]&&!g[2]&&(w(1,1,2),x(0,4)),!g[i-3]&&!g[i-2]&&(w(i-3,-1,2),x(i-5,i-1));
let R=Math.floor(i/26);for(let T=0;T<R*3&&S.length<2+R;T++){let B=4+Math.floor(s()*(i-8));y(B-1,B+2)&&w(B,s()<.5?-1:1,2)}}let E=[];if(i>=14){let R=Math.max(1,Math.round(i/18));for(let T=0;T<R*6&&E.length<
R;T++){let O=3+Math.floor(s()*(i-6-2));if(y(O-2,O+2+1)){for(let L=O;L<O+2;L++)u(L,b,0),u(L,b+1,0);E.push({c0:O,c1:O+2-1}),x(O-2,O+2+1)}}}if(l>=9){let R=Math.floor(i/22);for(let T=0,B=0;T<R*6&&B<R;T++){
let O=2+Math.floor(s()*2),L=3+Math.floor(s()*(i-6-2*O));if(y(L-1,L+2*O)){for(let z=0;z<O;z++)for(let H=0;H<=z;H++)u(L+z,b-1-H,8),u(L+2*O-1-z,b-1-H,8);x(L-1,L+2*O),B++}}}if(l>=18){let R=Math.floor(i/30);
for(let T=0,B=0;T<R*8&&B<R;T++){let O=4+Math.floor(s()*Math.min(6,l/4)),L=4+Math.floor(s()*(i-9)),z=y(L-1,L+2);for(let H=1;H<=O+2&&z;H++)for(let X=L-1;X<=L+2;X++)(!f(X,b-H)||p(X,b-H)!==0)&&(z=!1);if(z){
for(let H=1;H<=O;H++)u(L,b-H,8),u(L+1,b-H,8);u(L-1,b-O,5),u(L+2,b-O,5),x(L-1,L+2),B++}}}let k=[],v=o((R,T,B=3)=>{for(let O=0;O<=B;O++)if(p(R,T+O)!==0&&O>0)return!1;return p(R,T)===0},"clear");{let R=[];
for(let T=b-3;T>=1;T-=3)R.push(T);R[R.length-1]>1&&R.push(1),R.forEach((T,B)=>{let O=B===R.length-1,L=(B%2?0:3)+Math.floor(s()*2),z="";for(;L<i;){let H=O?3+Math.floor(s()*3):3+Math.floor(s()*2),X=[];for(let ie=L;ie<
Math.min(i,L+H);ie++)X.push(ie);let V=o(ie=>p(ie,T-1)===0&&(T<2||p(ie,T-2)===0),"head"),Q=X.filter(ie=>f(ie,T)&&p(ie,T)===0&&V(ie)&&v(ie,T,2)),$=X.filter(ie=>f(ie,T)&&p(ie,T)===0&&V(ie)&&v(ie,T,2)),q=s();
(O||B===0)&&(q=0);let le=q<.52?"ledge":q<.84?"brick":"qline";le===z&&le!=="ledge"&&(le="ledge"),le==="island"&&(T>b-4||$.length<3||$.some(ie=>!f(ie,T+1)||p(ie,T+1)!==0))&&(le="ledge"),(le==="brick"||le===
"qline")&&$.length<3&&(le="ledge");let ce=!1;if(le==="ledge")for(let ie of Q)u(ie,T,5),ce=!0;else if(le==="brick"){for(let Ee of $)u(Ee,T,3);let ie=$[1+Math.floor(s()*($.length-2))];u(ie,T,4),ce=!0}else if(le===
"island"){for(let ie of $)u(ie,T,1),u(ie,T+1,2);ce=!0}else{for(let ie=0;ie<$.length;ie+=2)u($[ie],T,4);ce=!0}ce&&(z=le),L+=H+(ce?2+Math.floor(s()*2):1)}})}let C=[];if(e>=300&&l>=8)for(let R of[1,-1]){
let T=Math.max(4,Math.floor(i/4)),B=[];for(let z=3;z<b-3;z++)for(let H=0;H<T;H++){let X=R>0?i-1-H:H;(p(X,z)===5||p(X,z)===3)&&p(X,z-1)===0&&p(X-R,z-1)===0&&f(X,z-1)&&B.push([X,z])}if(!B.length)continue;
let[O,L]=B[Math.floor(s()*B.length)];u(O,L-1,7),C.push({c:O,r:L-1,x:O*24,y:h(L-1),timer:100+Math.floor(s()*200),dir:-R})}let M=null;if(i>=18){for(let R=i-5;R>i-11;R--)if(p(R,b)===1&&p(R,b-1)===0&&p(R+
1,b-1)===0){M={x:R*24+11,y:h(b),h:Math.min(5,b-2)*24};break}}for(let R of E){let T=b-3,B=R.c0*24-40,O=(R.c1+1)*24-8+48;for(let L=Math.floor(B/24)-1;L<=Math.ceil(O/24);L++)for(let z of[T,T-1])p(L,z)===
5&&u(L,z,0);for(let L=Math.floor(B/24)-2;L<=Math.ceil(O/24)+1;L++)for(let z of[T-2,T-3])(p(L,z)===3||p(L,z)===4)&&u(L,z,5)}let P=[],K=[];for(let R=0;R<l;R++){let T=0;for(;T<i;){let B=p(T,R);if(B===1||
B===2||B===3||B===6||B===7||B===8){let O=T;for(;O+1<i&&[1,2,3,6,7,8].includes(p(O+1,R));)O++;P.push({x:T*24,y:h(R),w:(O-T+1)*24,h:24,kind:"tile"}),T=O+1}else if(B===4){let O={c:T,r:R,x:T*24,y:h(R),active:!0,
bump:0,reset:0};k.push(O),P.push({x:O.x,y:O.y,w:24,h:24,kind:"block",ref:O}),T++}else if(B===5){let O=T;for(;O+1<i&&p(O+1,R)===5;)O++;K.push({x:T*24,y:h(R),w:(O-T+1)*24,h:8,kind:"ledge"}),T=O+1}else T++}}
let A=[];for(let R of E){let T=h(b-3);if(T<48)continue;let B=R.c0*24-40,O=(R.c1+1)*24-8,L={x:B,y:T,w:48,h:8,x0:B,x1:O,vx:.5,dx:0,dy:0,mover:!0,kind:"mover"};A.push(L),K.push(L)}let _={W:e,H:t,cols:i,rows:l,
oy:c,gTop:b,grid:d,at:p,solids:P,oneways:K,surfaces:[],edges:new Map,blocks:k,pipes:S,pits:E,movers:A,cannons:C,flag:M,rng:s,groundY:h(b)};Y0(_),Z0(_),nw(_),_.steps=rw(_,f),sw(_,s),_.decos=[];for(let R=0;R<
i;R++){if(p(R,b)!==1||p(R,b-1)!==0)continue;let T=s();T<.22?_.decos.push({type:"bush",x:R*24,y:_.groundY}):T<.36?_.decos.push({type:"flower",x:R*24+4,y:_.groundY,ph:Math.floor(s()*60)}):T<.42&&_.decos.
push({type:"tree",x:R*24,y:_.groundY})}return _}o(iw,"buildLevel");var aw={pickGoal(e){let t=this.L,n=this.girl,r=Mo(t,e.id),s=[],i=o((h,f,b)=>{let g=null;for(let x of t.surfaces)h>=x.x0-2&&h<=x.x1+2&&x.y>=f&&x.y-f<=b&&(!g||x.y<g.y)&&(g=x);return g},"below"),l=this.coinsLeft(),
c=l.all?1-l.n/l.all:0;for(let h of this.coins){if(!h.on||h.arc||h.loose&&!h.rest||h.skipUntil>this.frame)continue;let f=i(h.x+6,h.y+16,70);if(!f)continue;let b=r.dist.get(f.id);b!==void 0&&s.push({kind:"\
coin",ref:h,s:f,x:h.x+6,jump:h.y+16<f.y-28+2,w:(h.loose?2.2:1+this.rng()*.5)*(1+2*c),cost:b,far:c>.5})}for(let h of t.arcs){let f=h.live.filter(g=>g.on).length;if(!f||h.skipUntil>this.frame)continue;let b=r.
dist.get(h.from);b!==void 0&&s.push({kind:"arc",ref:h,s:t.surfaces[h.from],x:h.tx,jump:!1,w:(.5+.35*f)*(1+2*c),cost:b,far:c>.5})}for(let h of t.blocks){if(!h.active||h.skipUntil>this.frame)continue;let f=i(
h.x+24/2,h.y+24,70);if(!f)continue;let b=r.dist.get(f.id);b!==void 0&&s.push({kind:"block",ref:h,s:f,x:h.x+24/2,jump:!0,w:1.3,cost:b})}for(let h of this.items){let f=i(h.x+11,h.y+h.h-1,40);if(!f)continue;
let b=r.dist.get(f.id);b!==void 0&&s.push({kind:"item",ref:h,s:f,x:h.x+11,jump:!1,w:4,cost:b})}let d=t.surfaces.filter(h=>h!==e&&r.dist.has(h.id));for(let h of d){let f=this.frame-(n.seen.get(h.id)??-1e9),
b=Math.min(1,f/2400);if(b<.25)continue;let g=Math.abs(h.y-t.groundY)<1,x=(t.groundY-h.y)/t.groundY;s.push({kind:"wander",s:h,x:h.l+this.rng()*(h.r-h.l),jump:!1,w:b*(g?1.5:1+.35*x),cost:r.dist.get(h.id),
far:!0})}let p=null,u=-1;for(let h of s){if((h.kind==="block"||h.kind==="coin")&&Math.abs(Math.max(h.s.l,Math.min(h.s.r,h.x))-h.x)>(h.kind==="block"?6:8))continue;let f=h.w*(.6+this.rng()*.8)/(1+h.cost/
(h.far?520:140));f>u&&(u=f,p=h)}p&&(p.x=Math.max(p.s.l,Math.min(p.s.r,p.x))),n.goalTries=0,n.goal=p,n.goalT=720,n.paths=r,n.pathsFrom=e.id},goalValid(e){return e?e.kind==="coin"?e.ref.on:e.kind==="blo\
ck"?e.ref.active:e.kind==="item"?this.items.includes(e.ref):e.kind==="arc"?e.ref.live.some(t=>t.on):!0:!1},safeJump(e,t,n,r,s="jump"){let i=this.L,l={x:e-10/2,y:t-28,w:10,h:28,vx:0,vy:-6.6},c=s!=="dju\
mp",d=!1,p={x:r.x-2,y:r.y,w:r.w+4,h:r.h};for(let u=0;u<160;u++){!c&&u>0&&l.vy>=-.5&&(l.vy=-5.2,c=!0);let h=l.x+10/2;l.vx=Math.abs(n-h)>1.2?Math.sign(n-h)*1.4:0;let f=l.y+28,b=Pt(i,l,!1);if(r.path){let g=r.
path(u+1);p.x=g.x-2,p.y=g.y}else p.x+=r.vx;if(!d&&lt(l,p)){if(!(r.stompable&&l.vy>0&&f<=p.y+3))return!1;d=!0}if(b.ground&&u>0){let g=r.path?r.path(u+10):null,x=g?{x:g.x-2,y:g.y,w:p.w,h:p.h}:{x:p.x+r.vx*
10,y:p.y,w:p.w,h:p.h};return(d||!lt(l,x))&&!!Ro(i,l.x+10/2,l.y+28)}if(l.y>i.H)return!1}return!1},jumpSafe(e,t="jump"){let n=this.girl,r=n.x+10/2,s=n.y+28;for(let i of this.enemies)if(i.state==="walk"&&
Math.abs(i.x+i.w/2-r)<110&&Math.abs(i.y+i.h-s)<64&&!this.safeJump(r,s,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,path:this.enemyPath(i),stompable:i.kind!=="spiny"},t))return!1;for(let i of this.bullets)if(Math.
abs(i.x+8-r)<120&&Math.abs(i.y-s)<140&&!this.safeJump(r,s,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,stompable:!0},t))return!1;for(let i of this.bats){if(i.dead)continue;let l=o(d=>({x:i.x+1+i.vx*d,y:i.baseY+
Math.sin((i.t+d)*.045)*20}),"path"),c=l(0);if(Math.abs(c.x+10-r)<160&&c.y>s-170&&c.y<s+20&&!this.safeJump(r,s,e,{...c,w:20,h:12,path:l,stompable:!1},t))return!1}return!0},airBusy(){let e=this.girl,t=e.
x+10/2,n=e.y+28;for(let r of this.bullets){let s=t-(r.x+8);if(Math.sign(s)===Math.sign(r.vx)&&Math.abs(s)<120&&r.y>n-110&&r.y<n-6)return!0}return!1},replanAir(){let e=this.girl,t=e.x+10/2,n=e.exec?e.exec.
target:t;e.exec||(e.exec={mode:"jump",target:t,left:!0,t:0,dj:!0});for(let r of[0,14,-14,28,-28,42,-42,60,-60,84,-84])if(Cu(this.L,e,n+r)){e.exec.target=n+r;return}for(let r of[0,20,-20,40,-40,70,-70,
100,-100])if(Cu(this.L,e,t+r)){e.exec.target=t+r;return}},startExec(e,t){let n=this.girl;n.exec={mode:e,target:t,left:e!=="walk",t:0,dj:e!=="djump"},(e==="jump"||e==="djump")&&(n.vy=-6.6,n.ground=null),
e==="through"&&(n.through=14,n.ground=null)},threat(){let e=this.girl,t=e.x+10/2,n=e.y+28;for(let r of this.enemies){if(r.state!=="walk")continue;let s=r.x+r.w/2;if(Math.abs(r.y+r.h-n)>=(r.kind==="blo\
b"?40:6))continue;let i=Math.sign(t-s)===Math.sign((r.kind==="blob"?r.dir:r.vx)||1),l=!i&&Math.sign(s-t)===Math.sign(e.vx)&&e.vx!==0;if(i&&Math.abs(s-t)<64||l&&Math.abs(s-t)<32){let c=Math.sign(s-t||1)*
42,d=r.kind!=="spiny"&&this.rng()<.3;return{x:d?s+r.vx*22:s+c,alt:[s+c,s+r.vx*22,s+c*1.6,t],stomp:d,from:s,need:r.kind==="blob"?30:20,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,path:this.enemyPath(r),stompable:r.
kind!=="spiny"}}}}for(let r of this.bullets){let s=r.x+8;if(r.y+11>e.y&&r.y<n&&Math.abs(s-t)<64&&Math.sign(t-s)===Math.sign(r.vx))return{x:t,alt:[t,t-Math.sign(r.vx)*20,t+Math.sign(r.vx)*20],stomp:!1,
from:s,need:n-r.y+2,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,stompable:!0}}}for(let r of this.bats){if(r.dead)continue;let s=r.x+11,i=r.baseY+Math.sin(r.t*.045)*20;if(i+12>e.y-4&&i<n&&Math.abs(s-t)<64&&Math.
sign(t-s)===Math.sign(r.vx))return{x:t-Math.sign(r.vx)*6,stomp:!1,from:s,need:1/0}}return null},watchdog(){let e=this.girl,t=e.x+10/2,n=e.y+28;if(e.ground){let c=e.ground.mover?null:Ro(this.L,t,n),d=e.
ground.mover?"mover":c?c.id:null;d!==null&&d!==e.pace?.key&&(e.pace={key:d,t:this.frame})}let r=e.pace&&this.frame-e.pace.t>1200;if(!r&&(!e.wd||Math.abs(t-e.wd.x)>40||Math.abs(n-e.wd.y)>40||e.stun>0)){
e.wd={x:t,y:n,t:this.frame};return}if(!r&&this.frame-e.wd.t<360||!e.ground)return;e.wd={x:t,y:n,t:this.frame},e.pace&&(e.pace.t=this.frame),this.stats.unsticks++,e.goal&&(e.goal.ref&&(e.goal.ref.skipUntil=
this.frame+2400),e.seen.set(e.goal.s.id,this.frame)),e.goal=null,e.exec=null,e.retreat=0,e.wait=0;let s=e.ground&&!e.ground.mover?Ro(this.L,t,n):null;if(!s){for(let c of["jump","djump","walk"])for(let d of[
56,-56,84,-84,28,-28,40,-40]){let p=sr(this.L,t,n,c,t+d);if(p&&p.s){this.startExec(c,t+d);return}}return}let i=Mo(this.L,s.id),l=this.L.surfaces.filter(c=>i.dist.has(c.id)&&Math.hypot((c.l+c.r)/2-t,c.
y-n)>160);if(l.length){let c=l[Math.floor(this.rng()*l.length)];e.goal={kind:"wander",s:c,x:(c.l+c.r)/2,jump:!1,w:1,cost:i.dist.get(c.id)},e.goalT=900,e.paths=i,e.pathsFrom=s.id}},updateGirl(){let e=this.
girl,t=this.L;this.watchdog(),e.inv>0&&e.inv--,e.power>0&&(e.power--,this.frame%3===0&&this.parts.push({type:"spark",x:e.x+10/2-3+(this.rng()-.5)*8,y:e.y+6+this.rng()*14,t:0,life:14})),e.ground&&e.ground.
mover&&(e.x+=e.ground.dx);let n=0,r=e.x+10/2,s=e.y+28;if(e.stun>0)e.stun--,n=0,e.vx*=.92,e.stun===0&&!e.ground&&this.replanAir();else if(e.exec){let c=e.exec;c.t++,!c.dj&&!e.ground&&e.vy>=-.5&&(c.dj=!0,
e.vy=-5.2,e.spin=16,this.puff(r,s)),n=Math.abs(c.target-r)>1.2?Math.sign(c.target-r):0,e.ground||(c.left=!0),(e.ground&&c.left&&c.t>1||c.t>200)&&(e.exec=null,e.ground&&this.dust(r,s))}else if(e.ground){
let c=e.ground.mover?null:Ro(t,r,s),d=this.threat(),p=null;if(d&&e.inv===0){let u=d.box?[d.x,...d.alt||[]]:[d.x,r,r-Math.sign(d.x-r)*42];for(let h of u)if(d.box?this.safeJump(r,s,h,d.box):(()=>{let f=sr(
t,r,s,"jump",h);return f&&f.s&&f.rise>=d.need})()){p=h;break}if(p===null&&!e.retreat){let h=Math.max(c?c.l:r,Math.min(c?c.r:r,r+Math.sign(r-d.from||1)*60));Math.abs(h-r)>8&&(e.retreat=50,e.retreatTo=h)}}
if(e.retreat>0)e.retreat--,n=Math.abs(e.retreatTo-r)>1.2?Math.sign(e.retreatTo-r):0,(n===0||e.retreat===0)&&(e.retreat=0);else if(p!==null)this.startExec("jump",p),n=Math.abs(p-r)>1.2?Math.sign(p-r):0;else if(c){
e.seen.set(c.id,this.frame),e.goal&&e.goalT<=1&&e.goal.ref&&(e.goal.ref.skipUntil=this.frame+2400),(!this.goalValid(e.goal)||--e.goalT<=0)&&this.pickGoal(c);let u=e.goal;if(u)if(u.s.id===c.id){let h=u.
x-r;Math.abs(h)<=1.4?(e.x=u.x-10/2,u.jump?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.x)?e.wait=6:++e.goalTries>3?(u.ref&&(u.ref.skipUntil=this.frame+2400),e.goal=null):(this.startExec("jump",u.
x),e.wait=4+Math.floor(this.rng()*10)):u.kind==="arc"?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.ref.lx)?e.wait=6:++e.goalTries>3?(u.ref.skipUntil=this.frame+2400,e.goal=null):(this.startExec(
"jump",u.ref.lx),e.goal=null):u.kind==="wander"?(e.idle++,e.idle>40+this.rng()*60&&(e.goal=null,e.idle=0)):e.goal=null):n=Math.sign(h)}else{e.pathsFrom!==c.id&&(e.paths=Mo(t,c.id),e.pathsFrom=c.id);let h=ow(
e.paths,c.id,u.s.id);h?Math.abs(h.tx-r)<=1.4?(e.x=h.tx-10/2,e.wait>0?e.wait--:h.mode!=="walk"&&(this.airBusy()||!this.jumpSafe(h.lx,h.mode))?e.wait=6:(this.startExec(h.mode,h.lx),n=Math.abs(h.lx-r)>1.2?
Math.sign(h.lx-r):0,e.wait=this.rng()<.3?4+Math.floor(this.rng()*14):0)):n=Math.sign(h.tx-r):e.goal=null}}else{let u=e.goal?e.goal.x:this.W/2,h=Math.sign(u-r)||1;if(e.ride=(e.ride||0)+1,this.frame%6===
0){let f=e.ride>240?[h*56,h*28,0,-h*28,-h*56,h*84,-h*84]:[h*56,h*34],b=!1;for(let g of f){let x=sr(t,r,s,"jump",r+g);if(x&&x.s){this.startExec("jump",r+g),e.ride=0,b=!0;break}}if(!b&&e.ride>120)for(let g of[
h*40,-h*40,h*70,-h*70]){let x=sr(t,r,s,"walk",r+g);if(x&&x.s){this.startExec("walk",r+g),e.ride=0;break}}}}}e.stun<=0&&(e.vx=n*1.4*(e.power>0,1)),n&&(e.face=n);let i=Pt(t,e,e.through>0);e.through>0&&e.
through--;let l=!e.ground;e.ground=i.ground,e.dist=(e.dist||0)+Math.abs(e.vx),i.ground&&l&&(e.landT=e.vy===0&&e.fallFrom&&e.y-e.fallFrom>36?8:4),i.ground?e.fallFrom=null:(l||(e.fallFrom=e.y),e.fallFrom=
Math.min(e.fallFrom??e.y,e.y)),e.landT>0&&e.landT--,e.skidT>0&&e.skidT--,e.cheerT>0&&e.cheerT--,e.spin>0&&e.spin--,i.ground&&n&&e.lastInput&&n!==e.lastInput&&(e.skidT=7),n&&(e.lastInput=n),(--e.blinkT<=
0||e.blinkT===void 0||isNaN(e.blinkT))&&(e.blinkT=150+Math.floor(this.rng()*200)),i.ground&&l&&!e.exec&&this.dust(e.x+10/2,e.y+28),i.bumped&&i.bumped.kind==="block"&&this.bumpBlock(i.bumped.ref),e.anim=
e.ground?n?e.anim+1:0:e.anim;for(let c of this.coins)c.on&&lt(e,c)&&(c.on=!1,this.coinsGot++,this.score+=100,this.sparkle(c.x,c.y),this.lastCoin=this.frame);if(!this.coins.some(c=>c.pending)){let{n:c,
all:d}=this.coinsLeft();d&&c<=d*.1?(this.stats.waves90++,this.coinWave()):this.frame-this.lastCoin>4500&&this.coinWave()}for(let c of this.items)lt(e,c)&&(c.got=!0,e.power=480,e.cheerT=32,this.addScore(
1e3,c.x,c.y-6),this.sparkle(c.x+4,c.y,5));e.y>t.groundY+20&&(this.parts.push({type:"splash",x:e.x+5,y:t.groundY+14,t:0,life:22}),this.hit(!0))}};var lw={hit(e,t){let n=this.girl;if(e?this.stats.falls++:this.stats.hits[t]=(this.stats.hits[t]||0)+1,this.hearts--,this.hearts<=0&&(this.hearts=3,this.sparkle(n.x,n.y,6)),e){this.respawn();return}n.inv=
120,n.stun=16,n.vy=-2.6,n.vx=-n.face*1.3,n.exec=null,n.ground=null},bumpBlock(e){if(e.active){e.active=!1,e.bump=8,this.lastCoin=this.frame,this.rng()<.22&&this.items.length===0?this.items.push({x:e.x+
1,y:e.y,w:22,h:15,rise:18,got:!1,t:0}):(this.coinsGot++,this.score+=100,this.parts.push({type:"coinpop",x:e.x+6,y:e.y-12,vy:-3,g:.16,t:0,life:30}),this.parts.push({type:"text",s:"100",x:e.x+4,y:e.y-20,
vy:-.4,t:-18,life:50}));for(let t of this.enemies)t.state==="walk"&&Math.abs(t.y+t.h-e.y)<2&&t.x+t.w>e.x&&t.x<e.x+24&&this.kill(t,!0)}},kill(e,t){t?(e.state="flip",e.vy=-2.5,e.vx=.6*Math.sign(e.vx||1),
e.t=0):(e.state="squish",e.t=0),this.addScore(200,e.x,e.y-6)},updateItems(){for(let e of this.items){if(e.t++,e.rise>0){e.y-=1,e.rise--;continue}e.y+=Math.sin(e.t*.08)*.15,e.t>900&&(e.got=!0)}this.items=
this.items.filter(e=>!e.got)},blobStep(e,t=this.L){if(e.ground&&e.vy===0&&(e.vx=0,--e.hopT<=0)){let r=e.dir||1,s={x:e.x,y:e.y,w:e.w,h:e.h,vx:.9*r,vy:-3.4},i=!1;for(let l=0;l<80;l++){let c=Pt(t,s,!1);if(c.
wall)break;if(c.ground){i=Math.abs(s.y-e.y)<30;break}}i||(e.dir=-r),e.vx=.9*(e.dir||1),e.vy=-3.4,e.hopT=70+(e.x*7|0)%40,e.ground=null}let n=Pt(t,e,!1);n.wall&&(e.dir=-(e.dir||1),e.vx=-e.vx),n.ground?(e.
ground||(e.landT=8),e.ground=n.ground):e.ground=null,e.landT>0&&e.landT--,e.res=n},enemyPath(e,t=160){if(e.kind!=="blob")return null;if(e.pathF===this.frame&&e.pathC)return e.pathC;let n={...e,res:null},
r=[];for(let s=0;s<t;s++)this.blobStep(n),r.push({x:n.x,y:n.y});return e.pathF=this.frame,e.pathC=s=>r[Math.min(r.length-1,Math.max(0,s-1))],e.pathC},updateEnemies(){let e=this.L,t=this.girl,n=this.rng,
r=this.H<160?1:Math.max(1,Math.min(8,Math.round(this.W*this.H/6e4)));for(let i of e.pipes)if(!(--i.timer>0)&&(i.timer=Math.round((320+n()*380)*Math.max(1,e.pipes.length/3)),this.enemies.length<r&&!this.
enemies.some(l=>Math.abs(l.x-i.x-14)<40&&Math.abs(l.y-i.y)<28))){let l=n(),c=l<.5?"bug":l<.75?"spiny":"blob",d={bug:[20,15],spiny:[20,14],blob:[18,13]}[c];this.enemies.push({kind:c,x:i.x+24-d[0]/2,y:i.
y+6,w:d[0],h:d[1],vx:(c==="spiny"?.4:.5)*i.dir,vy:0,state:"emerge",t:0,edgeTurn:c==="blob"||n()<.55,ground:null,pipeY:i.y,hopT:40+Math.floor(n()*60),dir:i.dir})}let s=e.surfaces.filter(i=>i.x1-i.x0>=72&&
i.y<e.groundY-1);if(this.frame%600===300&&this.enemies.length<r&&s.length&&!this.enemies.some(i=>i.dropped)){let i=s[Math.floor(n()*s.length)],l={x:i.x0,w:i.x1-i.x0};this.enemies.push({kind:"bug",x:l.
x+24+n()*(l.w-48),y:-18,w:20,h:15,vx:n()<.5?-.5:.5,vy:0,state:"walk",t:0,edgeTurn:!0,ground:null,dropped:!0})}for(let i of this.enemies){if(i.t++,i.state==="emerge"){i.y-=.35,i.y+i.h<=i.pipeY&&(i.y=i.
pipeY-i.h,i.state="walk",i.noTurn=90);continue}if(i.noTurn>0&&i.noTurn--,i.state==="squish"){i.t>30&&(i.dead=!0);continue}if(i.state==="flip"){i.vy+=.25,i.y+=i.vy,i.x+=i.vx,i.y>this.H+20&&(i.dead=!0);
continue}if(i.state==="leave"){i.x+=i.vx,++i.leaveT>50&&(i.dead=!0);continue}if(i.kind==="blob"&&(this.blobStep(i),i.dead))continue;let l=i.kind==="blob"?i.res:Pt(e,i,!1);if(l.wall&&i.t>500&&e.pipes.some(
c=>i.y+i.h>c.y&&i.y<c.y+c.h*24&&(i.vx>0?Math.abs(i.x+i.w-c.x)<3:Math.abs(i.x-c.x-48)<3))){i.state="leave",i.leaveT=0;continue}if(l.wall&&i.kind!=="blob"&&(i.vx=-i.vx),e.tunnel&&l.ground&&Math.abs(i.y+
i.h-e.groundY)<1){let c=i.vx>0?i.x+i.w:i.x;c>e.tunnel.x0&&c<e.tunnel.x1&&!(i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1&&i.inTunnel)&&(i.vx=-i.vx,i.x+=i.vx*2,i.kind==="blob"&&(i.dir=-(i.dir||1))),i.inTunnel=i.
x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1}if(l.ground&&i.edgeTurn&&!(i.noTurn>0)&&i.kind!=="blob"){let c=i.vx>0?i.x+i.w+1:i.x-1;Q0(e,c,i.y+i.h+1)||(i.vx=-i.vx)}i.y>e.groundY+16&&(i.dead=!0,this.parts.push({type:"\
splash",x:i.x+10,y:e.groundY+14,t:0,life:22})),lt(t,i)&&(i.kind!=="spiny"&&t.vy>0&&t.y+28-i.y<11?(this.kill(i,!1),t.vy=-4.2,this.sparkle(i.x+7,i.y),this.replanAir()):t.power>0?this.kill(i,!0):t.inv===
0&&this.hit(!1,i.kind))}for(let i=0;i<this.enemies.length;i++)for(let l=i+1;l<this.enemies.length;l++){let c=this.enemies[i],d=this.enemies[l];if(c.state!=="walk"||d.state!=="walk"||!lt(c,d)||Math.abs(
c.y-d.y)>3)continue;let p=Math.sign(c.x-d.x)||1;c.vx=Math.abs(c.vx)*p,d.vx=-Math.abs(d.vx)*p}this.enemies=this.enemies.filter(i=>!i.dead);for(let i of this.bats){if(i.dead){--i.dead===0&&(i.x=i.vx>0?-16:
this.W+2,i.t=0);continue}i.t++,i.x+=i.vx,i.x>this.W+20&&(i.x=-20),i.x<-20&&(i.x=this.W+20);let l={x:i.x+1,y:i.baseY+Math.sin(i.t*.045)*20,w:20,h:12};lt(t,l)&&(t.vy>0&&t.y+28-l.y<10?(i.dead=240,t.vy=-4.2,
this.addScore(200,l.x,l.y),this.sparkle(l.x+4,l.y,3),this.replanAir()):t.power>0?(i.dead=240,this.addScore(200,l.x,l.y)):t.inv===0&&this.hit(!1,"bat"))}for(let i of e.cannons)--i.timer>0||(i.timer=200+
Math.floor(n()*220),this.bullets.push({x:i.dir<0?i.x-17:i.x+27,y:i.y+5,vx:1*i.dir,w:16,h:11}),this.parts.push({type:"dust",x:i.dir<0?i.x-4:i.x+28,y:i.y+10,vx:.3*i.dir,vy:-.2,t:0,life:14}));for(let i of this.
bullets)i.x+=i.vx,lt(t,i)&&(t.vy>0&&t.y+28-i.y<9?(i.dead=!0,t.vy=-4.2,this.addScore(200,i.x,i.y),this.replanAir()):t.power>0?i.dead=!0:t.inv===0&&this.hit(!1,"bullet")),(i.x<-20||i.x>this.W+20)&&(i.dead=
!0);this.bullets=this.bullets.filter(i=>!i.dead)},addScore(e,t,n){this.score+=e,this.parts.push({type:"text",s:String(e),x:t,y:n,vy:-.5,t:0,life:45})},sparkle(e,t,n=1){for(let r=0;r<n;r++)this.parts.push(
{type:"spark",x:e+(this.rng()-.5)*10*(n>1),y:t+(this.rng()-.5)*10*(n>1),t:-r*4,life:18})},dust(e,t){for(let n of[-1,1])this.parts.push({type:"dust",x:e,y:t,vx:n*.4,vy:-.15,t:0,life:14})},puff(e,t){for(let[
n,r]of[[-1,.2],[1,.2],[-.5,.6],[.5,.6],[0,.8]])this.parts.push({type:"dust",x:e,y:t,vx:n,vy:r,t:0,life:16})}};var cw={K:"#5a3214",Y:"#f7c548",W:"#fff6c0",y:"#c08a1e"},vc={day:{sky:["#7cc8ff","#a6dbff","#d2efff"],stars:!1,cloud:["#ffffff","#cbe6f7"],hill:["#a8dcc4","#7cc79a"],grass:["#a6ec6e","#5cb24a","#2f7a3\
a"],dirt:["#c98a4b","#9a5f2e","#6b3d1d"],brick:["#d0703c","#7a3318","#f2a272"],block:["#f7c548","#c08a1e","#fff2a8","#5a3214"],used:["#a0693a","#5a3214"],ledge:["#f0e0b8","#c09a62","#6b4f2a"],pipe:["#\
5ec46a","#2f7f3c","#bdf2a4","#123a1a"],water:["#3a8fd8","#8fd0f8"],deco:["#3c9a4e","#1f6b33","#ff8fb0","#fff36a"],hud:["#10131c","#f4f4f0","#ff5a6e","#f7c548","#3a3f4e"],girl:{K:"#000000",W:"#ffffff"},
girlLine:null,bug:{K:"#16131f",E:"#d84a4a",e:"#ff9a8a",d:"#7a2430",W:"#ffffff"},spiny:{K:"#1a1a24",S:"#6a4fb5",s:"#a890e8",P:"#ffffff",F:"#ffd8a8"},blob:{K:"#1a1a24",G:"#5ccf7a",g:"#2f8a4e",W:"#ffffff"},
bat:{K:"#16131f",B:"#7a4fb5",W:"#ffe27a"},cannon:{K:"#1a1a24",B:"#3a3f4e",b:"#9aa2b4",R:"#626a7e",W:"#c98a4b",w:"#6b3d1d"},coin:cw,bullet:{K:"#1a1a24",W:"#ffffff"},wing:{W:"#ffffff",K:"#16131f",Y:"#f7\
c548",y:"#c08a1e"},spark:"#ffffff",moon:null},night:{sky:["#070b22","#0e1640","#18245c","#243474"],stars:!0,cloud:["#2c3c7a","#1f2c62"],hill:["#18244e","#121c40"],grass:["#4ad0a0","#23907a","#124a46"],
dirt:["#34305e","#252248","#17142e"],brick:["#5a4a92","#221c44","#8e7ec8"],block:["#4a84fe","#2448b0","#b0ccff","#070b22"],used:["#34305e","#17142e"],ledge:["#a8b8f0","#5a6aa8","#202a5a"],pipe:["#3fb0\
c4","#1f6a82","#a6f0fa","#08283a"],water:["#1c3ea8","#4a84fe"],deco:["#23907a","#124a46","#ff6ad5","#fff36a"],hud:["#04060e","#e6edf3","#ff5a6e","#f7c548","#283050"],girl:{K:"#000000",W:"#ffffff"},girlLine:"\
#ffffff",bug:{K:"#05060c",E:"#e05a7a",e:"#ffa0b8",d:"#702040",W:"#ffffff"},spiny:{K:"#05060c",S:"#e08a3a",s:"#ffc070",P:"#f4f1ea",F:"#ffe0b8"},blob:{K:"#05060c",G:"#5ad8e0",g:"#2a8aa0",W:"#ffffff"},bat:{
K:"#05060c",B:"#8a6ad8",W:"#ffe27a"},cannon:{K:"#05060c",B:"#3a4262",b:"#9aa6cc",R:"#66729a",W:"#8a5a34",w:"#4a2c18"},coin:cw,bullet:{K:"#05060c",W:"#e6edf3"},wing:{W:"#ffffff",K:"#05060c",Y:"#f7c548",
y:"#c08a1e"},spark:"#ffffff",moon:"#f4f0d8"}};var fC=["........KWWWKKK.......","......KKKKKWWWKKK.....","....KKKKKKKKKWWKKKK...","...KKKKKKKKKKKWWKKKK..","..KKWWKKKWWWKKWWKKWKK.","..KWWKKKWWKWKKKWWKKKK.",".KKKKKKKKKKKKKKKWWKKK.",".KKKKKKWKKKKKKKW\
KKWKK.",".KKKKKKKKKKKKKWKWWKWK.",".KKKWWWWWWWWWKWKKKKWK.","..KKWKKWWKKKWKKWKKWKK.","...KWKKWWKKWWKKKWWKKK.","...KWKKWWKKWWKKKKKKKK.","...KWWWWWWWWWKKKKKKKK.","....KWWKWWWWKKKKKKKKKK","....KKWWWWWKKKKK\
KKKKKK","K....KKWWWKKKKKKKKKWKK","KWKKKKKWWKKKKKKKKKKKWK",".KWWKKKKKKKKKKKKKKKKKK","...KKK..KKKKK.....KKK."],Nu=fC.map(e=>[...e].reverse().join("")),hC=22,kc=12,Ac=15,Bu=o(([e,t])=>[hC-1-e,t],"ngM"),Ru={
open:[[5,10],[6,10],[9,10],[10,10],[11,10],[5,12],[6,12],[9,12],[10,12]].map(Bu),hurtK:[[9,10],[11,10],[10,11],[9,12],[11,12]].map(Bu),hurtW:[[10,10],[9,11],[11,11],[10,12]].map(Bu)},dw=["...KKWKK...",
".KKWWWWWKK.",".KKKKKKKKK.",".KWWWWWWWK.","..KKKKKKK.."],gC={still:["..KKKKKKKKK..",".KKKKKKKKKKK.",".KKKKKKKKKKK."],sway:[".KKKKKKKKKK..","KKKKKKKKKKK..","KKKKKKKKKKK.."],lift:["..KKKKKKKKK..",".KKKK\
KKKKKKK.","K.KKKKKKKK.K."]};function mw(){return Array.from({length:40},()=>Array(30).fill("."))}o(mw,"ngGrid");function ir(e,t,n,r){t=Math.round(t),n=Math.round(n),t>=0&&n>=0&&t<30&&n<40&&(e[n][t]=r)}
o(ir,"ngPut");function Hi(e,t,n,r){t.forEach((s,i)=>{for(let l=0;l<s.length;l++)s[l]!=="."&&ir(e,n+l,r+i,s[l])})}o(Hi,"ngStamp");function Mu(e,t,n,r,s,i){t=Math.round(t),n=Math.round(n),r=Math.round(r),
s=Math.round(s);let l=Math.abs(r-t),c=-Math.abs(s-n),d=t<r?1:-1,p=n<s?1:-1,u=l+c;for(;ir(e,t,n,i),!(t===r&&n===s);){let h=2*u;h>=c&&(u+=c,t+=d),h<=l&&(u+=l,n+=p)}}o(Mu,"ngLine");function Yi(e,t,n,r,s,i){
Mu(e,t,n,r,s,i),Mu(e,t+1,n,r+1,s,i)}o(Yi,"ngThick");var Sc=o(e=>e*Math.PI/180,"ngRad");function pw(e,t,n,r,s,i){let l=e+Math.sin(Sc(n))*s,c=t+Math.cos(Sc(n))*s,d=n+r;return{kx:l,ky:c,ex:l+Math.sin(Sc(
d))*i,ey:c+Math.cos(Sc(d))*i}}o(pw,"ngLimb");function fw(e){let t=[];for(let n=0;n<40;n++)for(let r=0;r<30;r++)e[n][r]==="."&&[[1,0],[-1,0],[0,1],[0,-1]].some(([s,i])=>e[n+i]&&e[n+i][r+s]==="W")&&t.push(
[r,n]);for(let[n,r]of t)e[r][n]="K"}o(fw,"ngOutline");function Ec(e,t,n=()=>!0){let r=mw();t(r),fw(r);for(let s=0;s<40;s++)for(let i=0;i<30;i++)r[s][i]!=="."&&n(i,s,r[s][i])&&(e[s][i]=r[s][i])}o(Ec,"n\
gLayer");var Po={thick:!1,upper:2,fore:2,dx:3,ink:"K",hand:!0};function uw(e){let t=mw(),n=14,r=3,s=4,i=38-r-s+(e.bob||0),l=["b","f"].map(P=>{let[K,A]=e.legs[P];return{k:P,...pw(n+(P==="f"?1:-2),i,K,-A,
r,s)}}),c=e.lift==null?38-Math.max(...l.map(P=>P.ey)):-e.lift;i+=c;for(let P of l)P.ky+=c,P.ey+=c;let d=e.lean||0,p=i-2,u=p-dw.length,h=u+1,f=n-kc+d,b=u-Nu.length+1+(e.lag||0),g=o(P=>{let K=n+d+(P==="\
f"?Po.dx:-Po.dx),[A,_]=e.arms[P];return{sx:K,...pw(K,h+1,A,_,Po.upper,Po.fore)}},"arm"),x=o((P,K)=>{let A=Po.thick?Yi:Mu,_=Po.ink||"W";A(P,K.sx,h+1,K.kx,K.ky,_),A(P,K.kx,K.ky,K.ex,K.ey,_),Po.hand&&ir(
P,K.ex,K.ey+1,"W")},"drawArm"),y=o((P,K,A)=>{let _=Math.round(K.ex),R=Math.round(K.ey)+1;for(let T=-1;T<=(A?2:1);T++)ir(P,_+T,R,"K");ir(P,_,R-1,"K"),ir(P,_+1,R-1,"K")},"shoe"),S=Nu.slice(Ac),w=S.map(P=>P.
slice(0,kc-1)),E=S.map(P=>".".repeat(kc-1)+P.slice(kc-1));Hi(t,w,f,b+Ac);let k=g("b");Ec(t,P=>x(P,k));let v=l[0];Ec(t,P=>{Yi(P,n-2,i,v.kx,v.ky,"W"),Yi(P,v.kx,v.ky,v.ex,v.ey,"W")}),y(t,v,!1),Hi(t,gC[e.
skirt||"still"],n-6,p),Hi(t,dw,n-5+d,u);let C=l[1];if(Ec(t,P=>{Yi(P,n+1,i+1,C.kx,C.ky,"W"),Yi(P,C.kx,C.ky,C.ex,C.ey,"W")},(P,K,A)=>!(A==="K"&&K<i+1)),y(t,C,!0),Hi(t,Nu.slice(0,Ac),f,b),Hi(t,E,f,b+Ac),
e.blink)for(let[P,K]of Ru.open)ir(t,f+P,b+K,"W");if(e.eyes==="x"){for(let[P,K]of Ru.hurtW)ir(t,f+P,b+K,"W");for(let[P,K]of Ru.hurtK)ir(t,f+P,b+K,"K")}let M=g("f");return Ec(t,P=>x(P,M)),fw(t),t.map(P=>P.
join(""))}o(uw,"ngDraw");var bC=(()=>{let e={},t={f:[4,2],b:[-4,2]};e.idle=[0,0,1,1].map(n=>({legs:t,arms:{f:[8,6],b:[-8,6]},bob:n,lag:n,hair:"still"})),e.blink={...e.idle[0],blink:!0},e.run=[];for(let n=0;n<
8;n++){let r=n/8*Math.PI*2,s=o(i=>[38*Math.sin(i),12+62*Math.max(0,Math.cos(i))*(.6+.4*Math.max(0,Math.sin(i)+.4))],"leg");e.run.push({legs:{f:s(r),b:s(r+Math.PI)},arms:{f:[-18*Math.sin(r),12],b:[10*Math.
sin(r),8]},lean:1,skirt:n%4<2?"sway":"still"})}return e.jumpUp={legs:{f:[62,95],b:[-10,35]},arms:{f:[160,10],b:[-50,30]},lift:3,hair:"still",skirt:"still"},e.jumpTop={legs:{f:[35,60],b:[5,45]},arms:{f:[
115,20],b:[-95,20]},lift:3,hair:"lift",skirt:"lift"},e.fall=[{legs:{f:[18,22],b:[-12,40]},arms:{f:[125,10],b:[-120,10]},lift:2,hair:"lift",skirt:"lift",lag:-1},{legs:{f:[8,34],b:[-4,24]},arms:{f:[135,
10],b:[-130,10]},lift:2,hair:"lift",skirt:"lift",lag:-1}],e.land={legs:{f:[38,78],b:[-34,70]},arms:{f:[40,30],b:[-40,30]},bob:2,lag:3,hair:"still",lean:1},e.skid={legs:{f:[42,4],b:[-8,45]},arms:{f:[70,
30],b:[-30,60]},lean:-1,hair:"lift",skirt:"sway"},e.hurt={legs:{f:[25,30],b:[-25,30]},arms:{f:[150,20],b:[-150,20]},lift:1,lean:-1,eyes:"x",hair:"lift",skirt:"lift"},e.cheer=[{legs:t,arms:{f:[170,0],b:[
-170,0]},hair:"still"},{legs:{f:[10,30],b:[-10,30]},arms:{f:[165,0],b:[-165,0]},lift:2,hair:"lift",skirt:"lift"}],e})();function hw(){let e={};for(let[t,n]of Object.entries(bC))e[t]=Array.isArray(n)?n.
map(uw):uw(n);return e}o(hw,"ngFrames");var gw=[["....KKKK....","...KYYYYK...","..KYYYYyyK..",".KYYYYYYyyK.","KYYWYYYYYyyK","KYYWYYyYYyyK","KYYWYYyYYyyK","YYYWYYyYYyyy","YYYWYYyYYyyy","KYYWYYyYYyyK","KYYWYYyYYyyK","KYYWYYYYyyyK",".KYYYYYyyy\
K.","..KYYyyyyK..","...KYYyyK...","....KKKK...."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYWYYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",
"..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."],[".....KK.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....","..\
...Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....KK....."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYW\
YYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.","..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."]],bw=[".....KK...........",
"..KKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKWWKKKKKKKKKWK.","KKKKWKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.","..KKKKKKKK\
KKKKKWK.",".....KK..........."],xw=["........KKK...........","......KKWWWK..........","....KKWWWWWK..........","..KKWWWWWWWK..........",".KWWWWWWWWWKKKK.......","KWWWWWWWWWKYYYYKKK....",".KKWWWWWWYYYY\
YYYYYK...","...KKWWWYYYYYYYYYYYK..",".....KYYYYYYYYYYYYyYK.",".....KYYYYYYYYYYYYYyK.",".....KYYYYYYYYYYYYyyK.",".....KYYYYYYYYYYYyyyK.","......KYyyYYYYYyyyyK..",".......KYyyyyyyyyyK...","........KKKYy\
yyKKK...."],Pu=["..KKKKKK..",".KKKKKKKK.","KKK....KKK","KKK....KKK",".......KKK","......KKK.","....KKKK..","...KKK....","...KKK....","..........","..........","...KKK....","...KKK....","...KKK...."],yw=[
"..........................","..........................","..........................",".KKK......................","KRRRK..........KKKKKKKK...","KRRRKKKKKKKKKKKBBBBBBBBK..","KRRRBBBBBBBBBBBBRRBBBBBBK\
.",".KRRBbbbbbbbbbbBRRBbbBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBBB",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBB\
BBK.","KRRRBBBBBBBBBBwwRRBBBBBBK.","KRRRKKKKKKKKwwwwwwWWWWWK..","KRRRK.....KwwWWwWwwWWWWK..",".KKK......KwWWWwWWwWWWWK..",".........KwwWWWwWWwwWWWK..",".........KwwwwwbwwwwWWWK..","........KWwwWWWwWWw\
wwwwK..",".........KKwwWWwWwwKKKK...","...........KwwwwwwK.......","............KKwwKK........"],ww=["..KKKK..",".KYYYYK.","KYWYYYyK","KYWYYYyK","KYWYYYyK","KYWYYYyK",".KyyyyK.","..KKKK.."],Tu=[".KK.K\
K.","KRRKRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."],vw=[[".......",".......","...W...","..WWW..","...W...",".......","......."],["...W...","...W...",".......","WW.W.WW",".......","...W...","...W..."],
["W.....W",".......","..W.W..",".......","..W.W..",".......","W.....W"]];var kw=[["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEEEd\
EEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......","....K.....K...K.......","....KK.....KK.KK......","...............\
......."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEE\
EdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".............\
........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEK\
EEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K...K.....K......","......KK.KK.....KK....","...........\
..........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEd\
EKEEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".........\
............."]],Aw=[".......................",".........KKKK..........","...KKKKKKEEEEKKKKKK....",".KKEEEEEEEEEEEEEEEEKK..","KEEEEEeeeEEEEEEEEEEEEK.","KEdddddddddddddddddddK.","KEEEEEEEEEEEEEEEEEEEEK\
.","KEEEEEEEEEEEEEEEEEEEEK."],Sw=[["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSSSS\
SSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...",".....KFK......KFK.....",".....KKK......\
KKK.....","......................"],["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSS\
SSSSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...","......KFK....KFK......","......KKK...\
.KKK......","......................"]],Ew=[["....................","....................",".......KKKKKK.......",".....KKGGGGGGKK.....","...KKGGGGGGGGGGKK...","..KGGGWWGGGGGGGGGK..",".KGGGGWGGGGGGGGGG\
GK.",".KGGGGGGGGGGGGGGGGK.","KGGGGGGGGGWGGGWGgGGK","KGGGGGGGGGKGGGKGggGK",".KGGGGGGGGGGKGGgggK.",".KGGgGGGGGGGGGgggGK.","..KGGgggGGGggggggK..","...KKGgggggggggKK...",".....KKGGgggGKK.....",".......KKK\
KKK......."],["....................","....................","....................","....................","....................",".......KKKKKK.......","...KKKKGGGGGGKKKK...","..KGGGGGGGGGGGGGGK..",".\
KGGGGWWGGGGGGGGGGK.","KGGGGGWGGGGGGGGGGGGK","GGGGGGGGGGWGGGWGGgGG","KGGGGGGGGGKGGGKGgggK","KGGggggGGGGGKgggggGK",".KKGgggggggggggggKK.","...KKKGGggggggKKK...","......KKKKKKKK......"],[".......KKKKKK..\
.....",".....KKGGGGGGKK.....","....KGWWGGGGGGGK....","...KGGWGGGGGGGGGK...","...KGGGGGGGGGGGGK...","...KGGGGGGGGGGgGK...","..KGGGGGGGWGGGWGGK..","..KGGGGGGGKGGGKgGK..","..KGGGGGGGGGGGggGK..","..KGGGGG\
GGGGGGggGK..","...KGGGGGGGGGgggK...","...KGGgGGGGGgggGK...","....KGGggggggggK....",".....KGGgggggGK.....","......KKKGGKKK......",".........KK........."]],Kw=["....................","..................\
..","....KKKKKKKKKKKK....",".KKKGGGGGGGGGGGGKKK.","KGGGGGGGGGGGGGGGGGGK","GGGGGGGGGGGGGGGGGGGG","KGGGGGGGGGGGGGGGGGGK",".KKKGGGGGGGGGGGGKKK."],Cw=[["..KK.....K...K....KK..",".KBBKKK.KBK.KBKKKKBBK.","K\
BKBBBBKKBK.KBKBBBBKBK",".KBBBBBBKBKKKBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKBBBWBWBBKK.....","......KBBBBBBBBK......",".......KBBBBBBK.......",".......KBBWBWBK.......",".\
.......KBBBBK........",".........KKKK.........","......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.",
"KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........",
"......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......","........KBKKKBK.......","........KBBBBK........",".......KBBBBBBK.......",
".....KKKBBWBWBKKK.....","...KKBBBBBBBBBBBBKK...","..KBKBBBBBBBBBBBBKBK..",".KBBBBBBBBWBWBBBBBBBK.","KBKBBBKKKBBBBKKKBBBKBK","KBBBKK...KKKK...KKBBBK","KBKK..............KKBK",".K..................K."],
[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.","KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..",
"...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........","......................","......................"]];function cr(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n}o(cr,"canvas");function lr(e,t){let n=cr(e[0].length,e.length),r=n.getContext("2d");return e.forEach((s,i)=>{for(let l=0;l<
s.length;l++){let c=s[l];c!=="."&&t[c]&&(r.fillStyle=t[c],r.fillRect(l,i,1,1))}}),n}o(lr,"sprite");function xC(e,t){let n=e.getContext("2d"),r=n.getImageData(0,0,e.width,e.height),s=e.width,i=e.height,
l=o((d,p)=>d>=0&&p>=0&&d<s&&p<i&&r.data[(p*s+d)*4+3]>0,"on"),c=[];for(let d=0;d<i;d++)for(let p=0;p<s;p++)!l(p,d)&&(l(p-1,d)||l(p+1,d)||l(p,d-1)||l(p,d+1))&&c.push([p,d]);n.fillStyle=t;for(let[d,p]of c)
n.fillRect(d,p,1,1);return e}o(xC,"outlined");function ar(e,t){let n=lr(e,t);return[n,Nw(n)]}o(ar,"pair");function Nw(e){let t=cr(e.width,e.height),n=t.getContext("2d");return n.translate(e.width,0),n.
scale(-1,1),n.drawImage(e,0,0),t}o(Nw,"flipped");var yC=hw();function Bw(e){let t=vc[e],n=o((i,l)=>{let c=i[0].length+2,d=lr([".".repeat(c),...i.map(p=>"."+p+"."),".".repeat(c)],l);return t.girlLine&&
xC(d,t.girlLine),[d,Nw(d)]},"pairO"),r=o(i=>Object.fromEntries(Object.entries(yC).map(([l,c])=>[l,Array.isArray(c[0])?c.map(d=>n(d,i)):n(c,i)])),"set"),s=r(t.girl);return s.inv=r({K:"#ffffff",W:"#0000\
00"}),{girl:s,bug:kw.map(i=>ar(i,t.bug)),bugFlat:ar(Aw,t.bug),spiny:Sw.map(i=>ar(i,t.spiny)),blob:Ew.map(i=>ar(i,t.blob)),blobFlat:ar(Kw,t.blob),bat:Cw.map(i=>ar(i,t.bat)),bullet:ar(bw,t.bullet),cannon:ar(
yw,t.cannon),coin:gw.map(i=>lr(i,t.coin)),coinHud:lr(ww,t.coin),wing:ar(xw,t.wing),heart:lr(Tu,{K:t.hud[0],R:t.hud[2]}),heartOff:lr(Tu,{K:t.hud[0],R:t.hud[4]}),spark:vw.map(i=>lr(i,{W:t.spark})),q:lr(
Pu,{K:t.block[3]}),qHi:lr(Pu,{K:t.block[2]})}}o(Bw,"makeSprites");var wC={0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010\
 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 011\
10 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100",A:"01110 10001 10001 11111 10001 10001 10001",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 1\
1110",E:"11111 10000 10000 11110 10000 10000 11111",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 1\
0001 10001 11110 10000 10000 10000",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",W:"10001 10001 10001 10101 10101 10101 01010",Y:"10001 10001 01010 00100\
 00100 00100 00100",x:"00000 00000 10001 01010 00100 01010 10001","-":"00000 00000 00000 11111 00000 00000 00000"},vC={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"\
101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111"},Qi=new Map;function Rw(e,t){return Qi.has(e)||(Qi.size>300&&Qi.clear(),Qi.set(e,t())),
Qi.get(e)}o(Rw,"remember");function Kc(e,t){return Rw(`t|${e}|${t}`,()=>{let n=cr(e.length*6,7),r=n.getContext("2d");return r.fillStyle=t,[...e].forEach((s,i)=>{(wC[s]?.split(" ")||[]).forEach((c,d)=>{
for(let p=0;p<5;p++)c[p]==="1"&&r.fillRect(i*6+p,d,1,1)})}),n})}o(Kc,"pixelText");function Mw(e,t){return Rw(`s|${e}|${t}`,()=>{let n=cr(e.length*4+2,7),r=n.getContext("2d");for(let s=0;s<e.length;s++){
let i=vC[e[s]];if(i)for(let l=0;l<15;l++){if(i[l]!=="1")continue;let c=s*4+l%3+1,d=Math.floor(l/3)+1;r.fillStyle="#000",r.fillRect(c+1,d+1,1,1),r.fillStyle=t,r.fillRect(c,d,1,1)}}return n})}o(Mw,"smal\
lText");function Pw(e,t){let n=e.p,r=e.W,s=e.H-10,i=e.spr;t.fillStyle=n.hud[0],t.fillRect(0,s,r,10),t.fillStyle=n.hud[4],t.fillRect(0,s,r,1);let l=6;for(let b=0;b<3;b++)t.drawImage(b<e.hearts?i.heart:
i.heartOff,l,s+2),l+=9;l+=6,t.drawImage(i.coinHud,l,s+1),l+=10;let c=Kc("x"+String(e.coinsGot%100).padStart(2,"0"),n.hud[3]);t.drawImage(c,l,s+2),l+=c.width+6;let d=Kc("SCORE "+String(e.score%1e6).padStart(
6,"0"),n.hud[1]),p=Kc("DEMO PLAY",n.hud[3]),u=Kc("WORLD 1-1",n.hud[1]),h=r-6-p.width;e.frame%70<48&&t.drawImage(p,h,s+2);let f=Math.round(r/2-d.width/2);f>l+8&&f+d.width<h-8&&t.drawImage(d,f,s+2),r>420&&
l+14+u.width<f-12&&t.drawImage(u,l+14,s+2)}o(Pw,"drawHud");var kC=o(e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],"hexRgb"),Tw={attach(e,t){this.cv=e,this.ctx=e.getContext("2d"),this.setPalette(t)},setPalette(e){this.palName=
e,this.p=vc[e],this.spr=Bw(e);for(let t of this.clouds||[])t.c=null;this.L&&this.cv&&this.prerender()},cloudCanvas(e){let{w:t,h:n,circles:r}=e,s=cr(t,n+2),i=s.getContext("2d");for(let l=0;l<n+2;l++)for(let c=0;c<
t;c++){if(!(r.some(u=>(c-u.cx)**2+(l-u.cy)**2<=u.r*u.r)&&l<=n))continue;let p=!r.some(u=>(c-u.cx)**2+(l-2-u.cy)**2<=u.r*u.r);i.fillStyle=p||l>n-3?this.p.cloud[1]:this.p.cloud[0],i.fillRect(c,l,1,1)}return s},
prerender(){let e=this.L,t=this.p,n=this.W,r=this.H;this.cv.width=n,this.cv.height=r;let s=this.bg=cr(n,r),i=s.getContext("2d");{let h=t.sky.length,f=i.createImageData(n,r),b=t.sky.map(kC);for(let g=0;g<
r;g++){let x=g/r*h,y=Math.min(h-1,Math.floor(x)),S=x-y;for(let w=0;w<n;w++){let E=y;y<h-1&&S>.78&&(E=(w+g)%2===0?y+1:y),y<h-1&&S>.9&&(E=y+1-((w+g*3)%4===0?1:0));let k=(g*n+w)*4,v=b[E];f.data[k]=v[0],f.
data[k+1]=v[1],f.data[k+2]=v[2],f.data[k+3]=255}}if(i.putImageData(f,0,0),t.dither)for(let g=0;g<r*.6;g+=4)for(let x=g/4%2*2;x<n;x+=4)i.fillStyle=t.dither,i.fillRect(x,g,1,1);if(t.moon){let g=Math.round(
n*.84),x=Math.round(Math.min(40,r*.14));i.fillStyle=t.moon;for(let y=-9;y<=9;y++)for(let S=-9;S<=9;S++)S*S+y*y<=81&&(S+4)**2+(y-2)**2>40&&i.fillRect(g+S,x+y,1,1)}}if(this.stars=[],t.stars){let h=Math.
round(n*r/1500);for(let f=0;f<h;f++){let b=this.rng();this.stars.push({x:Math.floor(this.rng()*n),y:Math.floor(this.rng()*r*.6),lvl:b<.7?0:1,tw:this.rng()<.12,per:420+Math.floor(this.rng()*480),ph:Math.
floor(this.rng()*900),glint:b>.96})}}let l=e.groundY,c=o((h,f,b,g,x,y)=>{i.fillStyle=y;for(let S=0;S<n;S++){let w=Math.round(f+h*(.5+.5*Math.sin(S*b+x))+h*.35*Math.sin(S*g+x*2));i.fillRect(S,l-w,1,w)}},
"hill");c(Math.min(40,r*.16),18,.017,.053,1.3,t.hill[0]),c(Math.min(22,r*.09),6,.031,.081,4.1,t.hill[1]);let d=this.tiles=cr(n,r),p=d.getContext("2d"),u=o(h=>h===1||h===2||h===3||h===4||h===6||h===7||
h===8,"isSolidTop");for(let h of e.decos)h.type==="tree"&&this.drawTree(p,h.x,h.y);for(let h=0;h<e.rows;h++)for(let f=0;f<e.cols;f++){let b=e.at(f,h),g=f*24,x=e.oy+h*24;b===1?this.drawGround(p,g,x,!u(
e.at(f,h-1)),e.at(f-1,h)===0,e.at(f+1,h)===0):b===2?this.drawDirt(p,g,x,e.at(f-1,h)===0,e.at(f+1,h)===0,h<e.gTop&&e.at(f,h+1)===0):b===3?this.drawBrick(p,g,x):b===5?this.drawLedge(p,g,x,e.at(f-1,h)!==
5,e.at(f+1,h)!==5):b===8&&this.drawStone(p,g,x)}for(let h of e.pipes)this.drawPipe(p,h.x,h.y,h.h);for(let h of e.cannons)this.drawCannon(p,h.x,h.y,h.dir);e.flag&&this.drawPole(p,e.flag);for(let h of e.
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
floor(l.t/6))],Math.round(l.x),Math.round(l.y));else if(l.type==="text")e.drawImage(Mw(l.s,n.hud[1]),Math.round(l.x),Math.round(l.y));else if(l.type==="dust"){e.fillStyle=n.cloud[0];let c=l.t<7?2:1;e.
fillRect(Math.round(l.x),Math.round(l.y)-c,c,c)}else if(l.type==="coinpop")e.drawImage(r.coin[(l.t>>2)%4],Math.round(l.x),Math.round(l.y));else if(l.type==="splash"){e.fillStyle=n.water[1];for(let c of[
-6,-2,2,6])e.fillRect(Math.round(l.x+c*l.t*.15),Math.round(l.y-10*Math.sin(l.t/l.life*Math.PI)*(1-Math.abs(c)/10)),1,2)}}this.arriving||Pw(this,e)},px(e,t,n,r,s=1,i=1){e.fillStyle=t,e.fillRect(n,r,s,i)},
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
e,s.ledge[2],t+i,n+4,2,2)}};var Vi=class{static{o(this,"World")}constructor(t=1){this.seed=t,this.frame=0,this.score=0,this.coinsGot=0,this.hearts=3,this.rng=xc(t*7+1),this.stats={hits:{},falls:0,unsticks:0,waves:0,waves90:0}}build(t,n,r={}){
this.W=t,this.H=n,this.L=iw(t,n,this.seed,r);let s=this.L;this.coins=s.coinSpots.map(p=>({x:p.x,y:p.y,w:12,h:16,on:!0,t:0,loose:!1,arc:p.arc||null}));for(let p of s.arcs)p.live=this.coins.filter(u=>u.
arc===p);this.lastCoin=this.frame,this.enemies=[],this.bats=[],this.bullets=[],this.items=[],this.parts=[];let i=Math.max(1,Math.min(3,Math.round(t/320)));for(let p=0;p<i;p++)this.bats.push({x:this.rng()*
t,baseY:30+this.rng()*Math.max(20,n*.5),vx:(this.rng()<.5?-1:1)*(.5+this.rng()*.3),t:this.rng()*400,w:20,h:12,dead:0,out:0});this.clouds=[];let l=Math.max(3,Math.round(t/90));for(let p=0;p<l;p++)this.
clouds.push(this.makeCloud(this.rng()*t,12+this.rng()*n*.45,.04+this.rng()*.08));let c=s.surfaces.filter(p=>Math.abs(p.y-s.groundY)<1).sort((p,u)=>u.x1-u.x0-(p.x1-p.x0))[0]||s.surfaces[0];this.spawnSurface=
c;let d=Mo(s,c.id).dist;for(let p of this.coins){if(p.arc){p.counts=d.has(p.arc.from);continue}let u=this.surfaceUnder(p);p.counts=!!u&&d.has(u.id)}this.girl=null,this.respawn()}makeCloud(t,n,r){let s=this.
rng,i=26+Math.floor(s()*26),l=10+Math.floor(s()*6),c=[];for(let d=0;d<4;d++)c.push({cx:6+s()*(i-12),cy:l-4-s()*(l-8),r:4+s()*(l*.55)});return c.push({cx:i/2,cy:l-5,r:l*.5}),{x:t,y:n,vx:r,circles:c,w:i,
h:l,c:null}}surfaceUnder(t){let n=null;for(let r of this.L.surfaces)t.x+6>=r.x0-2&&t.x+6<=r.x1+2&&r.y>=t.y+16&&r.y-t.y-16<=70&&(!n||r.y<n.y)&&(n=r);return n}coinsLeft(){let t=0,n=0;for(let r of this.coins)
!r.loose&&r.counts&&(n++,r.on&&t++);return{n:t,all:n}}coinWave(){let t=0;for(let n of this.coins)!n.loose&&!n.on&&(n.on=!1,n.t=8+t++%40*3,n.pending=!0,n.skipUntil=0);for(let n of this.L.blocks)n.active=
!0,n.skipUntil=0;this.stats.waves++,this.lastCoin=this.frame}respawn(){let t=this.spawnSurface;this.girl={seen:this.girl&&this.girl.seen||new Map,x:(t.l+t.r)/2-10/2,y:t.y-28,w:10,h:28,vx:0,vy:0,face:1,
ground:null,inv:90,stun:0,power:0,exec:null,goal:null,goalT:0,wait:0,anim:0,alive:!0,through:0,idle:0}}arrive(){Object.assign(this.girl,{x:(this.W-10)/2,y:this.H*.48-28,vx:0,vy:0,ground:null,inv:0,stun:0,
spin:0,exec:null,goal:null,face:1})}step(){if(this.frame++,this.arriving)return;let t=this.L;for(let n of t.movers){let r=n.x+n.vx;(r<n.x0||r>n.x1)&&(n.vx=-n.vx),n.dx=n.vx,n.x+=n.vx}for(let n of this.
clouds)n.x+=n.vx,n.x>this.W+4&&(n.x=-n.w-4);this.updateGirl(),this.updateEnemies(),this.updateItems();for(let n of t.blocks)n.bump>0&&n.bump--;for(let n of this.coins){if(!n.on){n.pending&&--n.t<=0&&(n.
on=!0,n.pending=!1,this.sparkle(n.x+2,n.y+4));continue}n.loose&&(n.rest||(Pt(t,n,!1).ground&&(n.rest=!0,n.vx=0),n.vx*=.96),(--n.life<=0||n.y>this.H)&&(n.on=!1))}this.coins=this.coins.filter(n=>n.on||!n.
loose),this.parts=this.parts.filter(n=>(n.t++,n.x+=n.vx||0,n.y+=n.vy||0,n.g&&(n.vy+=n.g),n.t<n.life))}};Object.assign(Vi.prototype,aw,lw,Tw);var _w={id:"platformer",css:[H0],start({host:e,layer:t,env:n}){if(typeof CanvasRenderingContext2D!="function")return()=>{};let r=t.ownerDocument.createElement("canvas");t.append(r);let s=J0({host:e,canvasEl:r,
makeWorld:o(i=>new Vi(i),"makeWorld"),env:n,seed:1+Math.floor(Math.random()*1e6)});return()=>{s(),r.remove()}}};var Cc=[_w];var Iw=`@container (max-width: 1000px){.cs-empty{grid-template-columns:1fr}.cs-empty>.cs-art{display:none}}@container (max-width: 900px){.cs-top{gap:16px}.cs-seg button{padding:7px 11px}.cs-top-end{wi\
dth:auto}
.cs-top-end .cs-lbl{display:none}}@container (max-width: 700px){.cs-rp-bar{flex-wrap:nowrap;gap:2px;overflow-x:auto;scrollbar-width:none}}@container (max-width: 600px){.cs-brand{display:none}.cs-top{g\
ap:8px;
grid-template-columns:auto minmax(0,1fr) auto;padding-left:12px;padding-right:8px}.cs-seg button{flex:1 0 auto;gap:5px;justify-content:center;letter-spacing:.06em;padding:7px 8px}}@container (max-widt\
h:
560px){.cs-rp-bar .cs-lbl{display:none}.cs-rp-focus{padding:0 6px}}@container (max-width: 760px){.cs-page-head{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.cs-lem .run,.cs-reload \
.dot{
animation:none!important}.cs-cart{transition:none}}`;var Dw=`.cs-watch{align-items:center;animation:cs-watch-in .2s ease-out .3s backwards;background:var(--ui-bg-quaternary);color:var(--ui-text-secondary);display:flex;gap:12px;padding:11px 14px}.cs-watc\
h.quiet{
background:transparent;color:var(--ui-text-tertiary);font-size:12px;gap:8px;padding:0}.cs-lem{flex:none;height:18px;width:34px}.cs-watch.quiet .cs-lem{height:12px;width:24px}.cs-lem path{fill:none}.cs\
-lem
.track{stroke:var(--ui-stroke-tertiary);stroke-width:.07}.cs-lem .run{animation:cs-lem 1.4s linear infinite;stroke:var(--ui-accent);stroke-dasharray:18 82;stroke-linecap:round;stroke-width:.11}@keyfra\
mes cs-watch-in{from{
opacity:0}}@keyframes cs-lem{to{stroke-dashoffset:-100}}`;var Ow=`.cs-opt-gear{align-items:center;appearance:none;background:transparent;border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-tertiary);cursor:pointer;display:inlin\
e-flex;font:700
10.5px/1 ${ee};gap:8px;height:28px;letter-spacing:.12em;padding:0 12px;text-transform:uppercase}.cs-opt-gear:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-opt-gear:focus-vi\
sible{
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
text-overflow:ellipsis}.cs-opt-row:has(>b>small){height:auto;min-height:41px;padding-block:6px}.cs-opt-row>b>small{color:var(--ui-text-tertiary);display:block;font:700 10.5px/1.3 ${ee};letter-spacing:\
.12em;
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
font:13px/1.5 ${ee};margin:0}.cs-opt-dlg form{display:grid;gap:14px}.cs-opt-dlg input{background:var(--ui-bg-tertiary);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-tex\
t-primary);
font:700 22px/1 ${je};letter-spacing:.12em;outline:none;padding:12px;text-align:center;text-transform:uppercase;width:100%}.cs-opt-dlg input:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-opt-d\
lg
input[type=password]{font:15px/1 ${ee};letter-spacing:normal;text-transform:none}.cs-opt-dlg-acts{display:flex;gap:12px;justify-content:center}.cs-opt-dlg button{appearance:none;background:none;border\
:0;
color:var(--ui-text-primary);cursor:pointer;font:700 19px/1 ${je};padding:10px 18px;text-transform:uppercase}.cs-opt-dlg button:hover,.cs-opt-dlg button:focus-visible{background:color-mix(in srgb,var(\
--ui-accent)
20%,transparent);outline:none}.cs-opt-dlg button.danger{color:var(--ui-red)}.cs-opt-dlg button:disabled{cursor:default;opacity:.45}.cs-opt-foot{color:var(--ui-text-tertiary);display:flex;flex-wrap:wra\
p;
font:700 10.5px/1 ${ee};gap:20px;justify-content:center;letter-spacing:.12em;margin-top:24px;text-transform:uppercase}.cs-opt-foot kbd{background:var(--ui-bg-tertiary);box-shadow:inset 0 0 0 1px var(-\
-ui-stroke-secondary);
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
font-size:15px}.cs-opt-row>span{gap:8px}}`;var Gw=`@media(prefers-reduced-motion:no-preference){.cs-page[data-first-run-handoff] .cs-b-new{animation:cs-first-game-enter .65s ease-out both}@keyframes cs-first-game-enter{from{opacity:0}to{opacit\
y:1}}}.cs-refresh{
border:0;background:transparent;color:var(--ui-text-secondary);cursor:pointer;padding:4px}.cs-top{align-items:center;background:var(--ui-bg-editor);border-bottom:1px solid var(--ui-stroke-tertiary);di\
splay:grid;
gap:24px;grid-template-columns:minmax(max-content,1fr) auto minmax(max-content,1fr);padding:14px clamp(16px,3.5cqi,64px);position:sticky;top:0;z-index:10}.cs-brand{all:unset;color:var(--ui-text-primar\
y);
cursor:pointer;font:700 18px/.9 ${je};letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}.cs-brand span{color:var(--ui-accent)}.cs-brand:hover span{text-decoration:underline;text-underli\
ne-offset:4px}
.cs-brand:focus-visible{outline:2px solid var(--ui-accent);outline-offset:4px}.cs-seg{box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:inline-flex;min-width:0;overflow-x:auto;scrollbar-wi\
dth:none}
.cs-seg button{align-items:center;appearance:none;background:transparent;border:0;color:var(--ui-text-tertiary);cursor:pointer;display:inline-flex;font:700 10.5px/1 ${ee};gap:7px;letter-spacing:.12em;\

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
display:inline-flex;font:400 11px/1 ${ee};gap:6px;padding:5px 8px;white-space:nowrap}.cs-chip>i{background:var(--ui-text-quaternary);display:block;flex:none;height:6px;width:6px}.cs-chip.good>i{backgr\
ound:var(--ui-green)}
.cs-chip.warn>i{background:var(--ui-yellow)}.cs-chip.bad>i{background:var(--ui-red)}.cs-chip.accent>i{background:var(--ui-accent)}.cs-tag{font:700 9.5px/1 ${ee};letter-spacing:.1em;padding:4px 6px;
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
font:700 10.5px/1 ${ee};letter-spacing:.12em;padding:8px 12px;text-transform:uppercase}.cs-tabs button:hover{color:var(--ui-text-primary)}.cs-tabs button.on{border-bottom-color:var(--ui-accent);color:\
var(--ui-text-primary)}
.cs-tabs button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-tab-body{display:contents}`;var Lw=`.cs-top-end{align-items:center;gap:10px}.cs-upd{position:relative}.cs-upd-chip{appearance:none;border:0;color:var(--ui-text-primary);cursor:pointer;font-weight:700;letter-spacing:.08em;text-tr\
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
color:var(--ui-text-secondary);display:flex;font:700 11px ${ee};gap:8px;letter-spacing:.1em}.cs-upd-ver b{background:color-mix(in srgb,var(--ui-accent) 16%,transparent);border-radius:4px;color:var(--u\
i-text-primary);
padding:3px 7px}.cs-upd-x{appearance:none;background:none;border:0;color:var(--ui-text-tertiary);cursor:pointer;position:absolute;right:14px;top:14px}.cs-upd-x:hover{color:var(--ui-text-primary)}.cs-u\
pd-notes,
.cs-upd-body{border-top:1px solid var(--ui-stroke-secondary);display:flex;flex-direction:column;gap:18px;min-height:0;overflow:auto;padding:16px 24px 18px}.cs-upd-body{gap:10px}.cs-upd-card .cs-upd-no\
tes{
padding:12px 18px 14px}.cs-upd-text{color:var(--ui-text-secondary);font-size:13.5px;line-height:1.45;margin:0}.cs-upd-rel{display:flex;flex-direction:column;gap:10px}.cs-upd-rel+.cs-upd-rel{border-top\
:1px
dashed var(--ui-stroke-secondary);padding-top:16px}.cs-upd-relh{align-items:baseline;display:flex;gap:10px}.cs-upd-relh b{color:var(--ui-text-primary);font:700 12px ${ee};letter-spacing:.08em}.cs-upd-\
relh
span{color:var(--ui-text-tertiary);font:11px ${ee}}.cs-upd-grp{display:flex;flex-direction:column;gap:6px}.cs-upd-tag{align-self:flex-start;border-radius:3px;font:700 9.5px ${ee};letter-spacing:.14em;\

padding:2px 6px;text-transform:uppercase}.cs-upd-tag[data-kind=new]{background:color-mix(in srgb,var(--ui-accent) 16%,transparent);color:var(--ui-accent)}.cs-upd-tag[data-kind=fixed]{background:color-\
mix(in
srgb,var(--ui-green) 14%,transparent);color:var(--ui-green)}.cs-upd-grp ul{display:flex;flex-direction:column;gap:5px;margin:0;padding-left:18px}.cs-upd-grp li{color:var(--ui-text-secondary);font-size\
:13.5px;
line-height:1.45}.cs-upd-link{align-self:flex-start;margin:0 24px 12px}.cs-upd-foot{align-items:center;border-top:1px solid var(--ui-stroke-secondary);display:flex;flex-wrap:wrap;gap:10px;padding:14px\

24px}.cs-upd-card .cs-upd-foot{padding:12px 18px}.cs-upd-fill{flex:1}.cs-upd-note{color:var(--ui-text-tertiary);font-size:12px}.cs-upd-ok{align-items:center;color:var(--ui-green);display:flex;font:700\

11px ${ee};gap:8px;letter-spacing:.12em;text-transform:uppercase}.cs-upd-bar{background:var(--ui-bg-quaternary);height:3px;overflow:hidden}.cs-upd-bar i{background:var(--ui-accent);display:block;heigh\
t:100%;
transition:width .3s}.cs-upd-wait{align-items:flex-start;background:color-mix(in srgb,var(--ui-yellow) 10%,transparent);border-radius:6px;color:var(--ui-text-primary);display:flex;font-size:13px;gap:8\
px;
line-height:1.45;margin:0 24px 14px;padding:9px 11px}.cs-upd-card .cs-upd-wait{margin:0 18px 12px}.cs-upd-wait>:first-child{color:var(--ui-yellow);flex:none;margin-top:2px}.cs-upd-steps{border-top:1px\

solid var(--ui-stroke-secondary);display:flex;flex-direction:column;gap:8px;list-style:none;margin:0;padding:16px 24px 18px}.cs-upd-steps li{align-items:center;color:var(--ui-text-tertiary);display:fl\
ex;
font-size:13.5px;gap:10px}.cs-upd-steps li>:first-child{box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:block;height:13px;width:13px}.cs-upd-steps li[data-state=done]{color:var(--ui-text\
-secondary)}
.cs-upd-steps li[data-state=done]>:first-child{color:var(--ui-green)}.cs-upd-steps li[data-state=now]{color:var(--ui-text-primary);font-weight:600}.cs-upd-pre{background:var(--ui-bg-quaternary);font:1\
1.5px/1.5
${ee};margin:0;max-height:160px;overflow:auto;padding:8px 10px;white-space:pre-wrap}`;var Nc="",_u=new WeakMap,Fw="hermretro-page-style";function AC(e){let t=o(n=>[...n.css??[],...(n.tabs??[]).flatMap(r=>r.css??[])],"chunks");return[ac,Gw,Lw,Ow,Dw,...Cc.flatMap(n=>n.css??[]),...e.flatMap(
t),Iw].join("")}o(AC,"composeStyles");function jw(e){Nc=AC(e)}o(jw,"installPageStyles");function Bc(){return fe(()=>{let e=typeof document<"u"?document:null;if(!e?.head)return;let t=_u.get(e);if(!t){let n=e.
getElementById(Fw);n||(n=e.createElement("style"),n.id=Fw,e.head.appendChild(n)),t={count:0,node:n},_u.set(e,t)}return t.node.textContent!==Nc&&(t.node.textContent=Nc),t.count+=1,()=>{t.count-=1,t.count<=
0&&(t.node.remove(),_u.delete(e))}},[]),typeof document>"u"||!document.head?a("style",{children:Nc}):null}o(Bc,"PageStyle");var zw=he(!0),dr=he(0),Ji=he({}),Rc=he({}),Os=new Map,Mc=new Set,Iu=o(e=>`side:${e}`,"sideSurface"),Uw=o(e=>`${W}.emulator.${e}`,"sideKey");var Pc=o((e,t)=>Rc.set({...Rc.get(),[e]:t}),"wait");function Tc(e,t){if(!t||typeof D.openWorkspace!="function")return!1;let n=Uw(t.id),r=Iu(t.id),s=document.documentElement.dataset.shell==="portal";s?
Pc(t.id,!0):zt(r);try{let i=D.openWorkspace(n,{...s?{surface:"tool-panel",tabLead:o(()=>a(F,{name:"play",size:13}),"tabLead")}:{dock:{pane:"workspace",pos:"right"}},minWidth:"22rem",title:`Emulator · ${t.
title}`,render:o(()=>a(EC,{ctx:e,initialGame:t,paneId:`plugin-workspace:${n}`}),"render"),onClose:o(()=>{Os.delete(t.id),Pc(t.id,!1),wn(r)},"onClose")});return Os.set(t.id,typeof i=="function"?i:()=>{}),
!0}catch(i){return Pc(t.id,!1),wn(r),console.warn("[hermretro] the emulator could not open beside the chat:",String(i?.message??i)),!1}}o(Tc,"openSideEmulator");function SC(e){let[t,n]=N(typeof ResizeObserver!=
"function");return I(()=>kt(([r])=>n(r.contentRect.width>0),e.current),[]),t}o(SC,"useOnScreen");function EC({ctx:e,initialGame:t,paneId:n}){let r=t.id,s=r===At,i=Iu(r),l=se(jt),c=se(dr),[d]=N(()=>typeof D.
paneVisibility=="function"?D.paneVisibility(n):zw),p=G(null),u=SC(p),h=se(d)!==!1&&u,f=!!se(Rc)[r],b=l===i,g=b&&h&&!s;I(()=>{h&&(f||l===null)&&(Pc(r,!1),zt(i))},[l,h,f]),I(()=>()=>wn(i),[]);let x=Ke({
queryKey:[W,"gameBuildStatus","side",r],queryFn:o(()=>hc(ft,r),"queryFn"),enabled:g,refetchInterval:g?5e3:!1,staleTime:2e3,retry:!1}),y=G({checking:g,tick:c}),S=x.data?.code==="NO_GAME";I(()=>Oo("game\
s.removed",q=>q?.id===r&&void x.refetch?.()),[r]),I(()=>{S&&!x.isError&&!x.isFetching&&Os.get(r)?.()},[S,x.isError,x.isFetching]),I(()=>{let q=y.current;y.current={checking:g,tick:c},g&&(!q.checking||
c!==q.tick)&&x.refetch?.({cancelRefetch:q.checking})},[g,c]);let w=s?fa:x.data?.game??(x.data?.code==="NO_GAME"?{id:r,title:t.title}:t),[E,k]=N(0),[v,C]=N(null),[M,P]=N(!1),K=se(Ji)[r]??null,A=G(K?.seq??
0),[_,R]=N(null);I(()=>{let q=K?.seq??0;q!==A.current&&(A.current=q,C(null),k(le=>le+1))},[K?.seq]);let T=K?.note&&_!==K.seq?K.note:null,{player:B,opened:O}=As({scope:"side",id:r,reload:E,game:x.data?.
game,queryFn:o(async()=>(await Ot(Fn,{id:r},3e4)).data,"queryFn"),enabled:b}),L=G(null),z=G(null),H=x.isError?null:vs(x.data?.game,B.data),X=!!(b&&H&&v!==H),V=b&&B.data?.url?`${O}:${B.data.url}`:null,
Q=br({ctx:e,frameKey:V,frameRef:L,onAnnotate:o(q=>_l(e,w,q),"onAnnotate"),scopeRef:p,visible:b&&h}),$=!!x.data?.device?.hardwareEnabled;return m("div",{className:"cs-page cs-side","data-page":"emulato\
r",ref:p,children:[a(Bc,{},"style"),...b?[a(gc,{capturesOpen:M,ctx:e,focused:Q.focused,game:w,hardwareOn:$,onAsk:o(()=>Il(e,w,Q.snap),"onAsk"),onFull:o(()=>{z.current?.requestFullscreen?.()?.catch?.(()=>{})},
"onFull"),onToggleCaptures:o(()=>P(q=>!q),"onToggleCaptures"),player:B},"bar"),T?m("div",{className:"cs-side-note",role:"note",children:[a(F,{name:"comment",size:14}),a("span",{className:"cs-side-note\
-text",children:T}),a("button",{"aria-label":"Dismiss note",className:"cs-side-note-x",onClick:o(()=>R(K.seq),"onClick"),title:"Dismiss",type:"button",children:a(F,{name:"close",size:12})})]},"note"):
null,a(Gr,{game:w,onRefresh:o(()=>k(q=>q+1),"onRefresh"),player:B,refreshing:B.isFetching},"notice"),a(Lr,{ctx:e,frameKey:V,frameRef:L,game:w,player:B,ready:Q.frame.ready,stageRef:z,visible:!0,over:a(
bc,{game:w,onLater:o(()=>C(H),"onLater"),onReload:o(()=>k(q=>q+1),"onReload"),rebuilt:X},"over")},"player")]:[a(ks,{onBring:o(()=>zt(i),"onBring"),where:"Playing in hermretro"},"away")]]})}o(EC,"SideE\
mulator");function Ww({ctx:e,game:t,canMovePlayer:n}){let r=typeof D.openWorkspace=="function";return m("div",{className:"cs-rp-foot",children:[a("span",{className:"cs-rp-hint",children:"Hermes shows your game \
beside the chat when it is ready for you to try."}),a("span",{className:"cs-grow"}),r&&t?m(U,{onClick:o(()=>{n()&&Tc(e,t)&&document.documentElement.dataset.shell==="portal"&&Uo("page",()=>D.navigate("\
/"))},"onClick"),size:"sm",variant:"ghost",children:[a(F,{name:"split-horizontal",size:14}),"Open beside the chat"]}):null]})}o(Ww,"SideEmulatorRow");function KC(e){let t=e?.name==="tool_call"?en(null,"tool_call",e.args)[0]?.name:e?.name;if(!e||t!==ci||e.error)return null;let n=kn(e.result),r=n?.studio;return!n||n.ok!==!0||n.error||!r||typeof r.gameId!=
"string"||!r.gameId?null:r}o(KC,"presentedGame");function qw(e,{gameId:t,title:n,note:r,presentedAt:s},{fromBuild:i=!1,fromHistory:l=!1,sessionId:c,conversationId:d}={}){let p=`${t}:${s??""}`;if(s!=null&&
Mc.has(p))return!1;Mc.add(p);let u=Ji.get();if(Number.isFinite(s)&&u[t]?.t!=null&&s<u[t].t)return!1;let f={seq:(u[t]?.seq??0)+1,note:typeof r=="string"&&r.trim()?r.trim():null,t:s??null};return Ji.set(
{...u,[t]:f}),On("emulator.presented",{gameId:t,...f,fromHistory:l,sessionId:c,conversationId:d}),dr.set(dr.get()+1),i||Xd()===t?!1:Tc(e,{id:t,title:typeof n=="string"&&n?n:"Game"})}o(qw,"presentGame");
var CC=hn();function $w(e){let t=CC(e,()=>{Mc.clear();for(let l of[...Os.values()])try{l()}catch{}}),n=typeof e.onEvent=="function"?e.onEvent:typeof D.onEvent=="function"?D.onEvent:null;if(!n)return;let r=performance.
now(),s=null,i=null;t.add(()=>i?.()),t.add(n("tool.complete",l=>{let c=l?.payload;if(!t.active()||!c||l.replayed)return;let p=(c.name==="tool_call"?en(c.tool_id??null,"tool_call",c.args)[0]:null)?.name??
c.name;if(ah.has(p))dr.set(dr.get()+1);else if(p===ci){let u=KC(c);u&&qw(e,u,{fromBuild:u.buildConversation===!0||ui(l.session_id),sessionId:l.session_id})}})),t.add(n("message.complete",l=>{if(!t.active()||
l?.replayed)return;i?.();let c=o(async()=>{if(!t.active())return;dr.set(dr.get()+1);let p,u=s;try{p=(await Ot(xa,{since:u??0})).data}catch{return}if(!t.active()||!p?.ok)return;Number.isFinite(p.now)&&
(s=Math.max(s??0,p.now-1));let h=u??(Number.isFinite(p.now)?p.now-(performance.now()-r)/1e3-5:0),f=Array.isArray(p.presentations)?p.presentations:[],b=new Map;for(let g of f)g&&typeof g.gameId=="strin\
g"&&g.thisProfile!==!1&&g.t>h&&b.set(g.gameId,g);for(let g of b.values()){let x=g.buildConversation===!0||ui(g.sessionId)||ui(g.conversationId);qw(e,{gameId:g.gameId,title:g.title,note:g.note,presentedAt:g.
t},{fromBuild:x,fromHistory:!0,sessionId:g.sessionId,conversationId:g.conversationId})}},"run"),d=e.setTimeout?.(()=>{c()},600);i=typeof d=="function"?d:null}))}o($w,"watchBuilds");function Hw({shell:e}){let{ctx:t,hardwareOn:n,player:r}=e,{actionsReady:s}=ze(Fr);return[a(gc,{capturesOpen:r.capturesOpen,backendReady:e.backend==="ok"&&s,ctx:t,focused:r.focused,game:r.game,hardwareOn:n,
onAsk:r.ask,onFull:r.fullScreen,onToggleCaptures:r.toggleCaptures,player:r.query},"bar"),a(Gr,{game:r.game,gameError:r.gameError,onRefresh:r.refresh,player:r.query,refreshing:r.query.isFetching},"noti\
ce")]}o(Hw,"Emulator");function Yw({shell:e}){let{player:t}=e;return a(bc,{game:t.game,onLater:t.later,onReload:t.reload,rebuilt:t.rebuilt})}o(Yw,"EmulatorOverPlayer");var Qw=`.cs-rp-over{bottom:0;display:flex;flex-direction:column;left:0;position:absolute;right:0;z-index:2}.cs-reload{align-items:center;animation:cs-watch-in .2s ease-out;background:var(--ui-bg-secon\
dary);box-shadow:0
-1px 0 var(--ui-stroke-tertiary);color:var(--ui-text-primary);display:flex;flex-wrap:wrap;gap:12px;padding:10px clamp(12px,2cqi,32px)}.cs-reload .dot{animation:cs-pulse 1.2s ease-in-out infinite;backg\
round:var(--ui-accent);
flex:none;height:8px;width:8px}@keyframes cs-pulse{50%{opacity:.3}}.cs-rp-bar{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;flex-wrap:wrap;gap:6px;padding:8px clamp\
(12px,2cqi,32px)}
.cs-rp-focus{align-items:center;color:var(--ui-text-quaternary);display:inline-flex;font:700 9.5px ${ee};gap:6px;letter-spacing:.1em;padding:0 8px;text-transform:uppercase}.cs-rp-focus i{background:va\
r(--ui-text-quaternary);
border-radius:50%;height:7px;width:7px}.cs-rp-focus.on{color:var(--ui-green)}.cs-rp-focus.on i{background:var(--ui-green);box-shadow:0 0 0 3px color-mix(in srgb,var(--ui-green) 25%,transparent)}.cs-rp\
-caps{
animation:cs-watch-in .2s ease-out;background:var(--ui-bg-quaternary);border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;gap:12px;overflow-x:auto;padding:12px clamp(12px,2cqi,32px)}.cs-rp-\
caps
figure{display:flex;flex:none;flex-direction:column;gap:4px;margin:0}.cs-rp-caps img,.cs-rp-caps video{aspect-ratio:auto 10 / 9;background:var(--ui-bg-tertiary);height:120px;image-rendering:pixelated}\

.cs-rp-caps figcaption{color:var(--ui-text-tertiary);font:10px ${ee};max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-rp-stage{height:max(560px,calc(100svh - 150px));posit\
ion:relative}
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
margin:0 auto;max-width:560px;padding:24px}`;function NC({shell:e,canMovePlayer:t}){return a(Ww,{ctx:e.ctx,game:e.player.game,canMovePlayer:t})}o(NC,"BelowPlayer");function BC({nav:e}){return e.playing&&e.page!=="emulator"?a("i",{"aria-label":"a\
 game is loaded",className:"live",role:"img"}):null}o(BC,"EmulatorBadge");var Vw={id:"emulator",label:"Emulator",Page:Hw,Badge:BC,pad:"flush",BelowPlayer:NC,OverPlayer:Yw,css:[Qw],register:$w,events:{
"emulator.presented":"The agent presented a game (chromatic_present_game): { gameId, seq, note, t, fromHistory, sessionId?, conversationId? }. Build uses the recorded time and the presenting conversat\
ion to decide when to play."},slots:{"emulator.barActions":"Buttons in the bar above the player, after the keyboard light, for the user's own game (not the demo). Rendered on the Emulator page and in \
the emulator tab beside the chat. Props: { ctx, game, hardwareOn }."}};var Zi={waiting:"Waiting",running:"Working",finished:"Finished",incomplete:"Incomplete",failed:"Failed",stopped:"Stopped",not_run:"Not run",interrupted:"Interrupted"},eo=o(e=>typeof e=="number"&&Number.
isFinite(e),"isNumber");function To(e){if(!eo(e))return"—";let t=Math.round(e/60);return e<60?`${Math.round(e)} s`:t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}o(To,"d\
uration");var ea=o(e=>eo(e)?`$${e.toFixed(2)}`:"—","usd"),xt=o(e=>eo(e)?e.toLocaleString("en-US"):"—","count");function _c(e){return eo(e)?e<1e4?xt(e):e<1e6?`${Math.round(e/1e3)}k`:`${(e/1e6).toFixed(
1)}M`:"—"}o(_c,"compact");function Tt(e){let t=String(e.prompt?.text??"").trim().split(`
`)[0];return e.prompt?.name||(t.length>48?`${t.slice(0,47).trimEnd()}…`:t)||e.id}o(Tt,"batchTitle");var Ou={gbdk:"GBDK",gbstudio:"GB Studio"},Tn=o(e=>eo(e.started)?new Date(e.started*1e3).toLocaleString(
"en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):e.id,"batchDate"),Gt=[{key:"time",label:"Time",of:o(e=>e.result?.seconds,"of"),show:To},{key:"cost",label:"Cost",of:o(e=>e.result?.
cost?.usd,"of"),show:ea},{key:"tools",label:"Tool calls",of:o(e=>e.result?.tool_calls,"of"),show:xt},{key:"mistakes",label:"Mistakes",of:o(e=>e.result?.tool_errors,"of"),show:xt},{key:"builds",label:"\
Builds",of:o(e=>e.result?.builds,"of"),show:xt}],Xi=o((e,t)=>eo(e.of(t))?e.of(t):null,"reported"),Du=o(e=>e.state==="finished"&&e.game?.made?0:e.game?.made?1:2,"standing"),Ic=o(e=>Du(e)===0,"isRanked");
function Gu(e,t){let n=t.filter(r=>Ic(r)&&Xi(e,r)!==null);return n.length?n.reduce((r,s)=>e.of(s)<e.of(r)?s:r):null}o(Gu,"best");function Jw(e,t,n){let r=Math.max(0,...n.map(i=>Xi(e,i)??0)),s=Xi(e,t);
return s===null||r===0?0:s/r}o(Jw,"share");function Xw(e,t,n){let r=o(s=>Xi(t,s),"value");return[...e].sort((s,i)=>Du(s)-Du(i)||(r(s)===null)-(r(i)===null)||(n?r(i)-r(s):r(s)-r(i)))}o(Xw,"boardOrder");
var Zw=o((e,t)=>e.state==="running"?{...e,result:{...e.live,seconds:eo(e.started)?Math.max(0,t/1e3-e.started):null}}:e,"soFar");function ev(e){let t=e.filter(r=>!["waiting","not_run"].includes(r.state)),
n=o(r=>t.length&&t.every(s=>Xi(r,s)!==null)?t.reduce((s,i)=>s+r.of(i),0):null,"sum");return{finished:e.filter(r=>r.state==="finished").length,seconds:n(Gt[0]),usd:n(Gt[1])}}o(ev,"totals");var RC=[{label:"\
Fastest",metric:Gt[0]},{label:"Cheapest to finish",metric:Gt[1]},{label:"Fewest mistakes",metric:Gt[3]}],tv=o(e=>RC.map(({label:t,metric:n})=>({label:t,run:Gu(n,e),metric:n})).filter(t=>t.run).map(({label:t,
run:n,metric:r})=>({label:t,run:n,value:r.show(r.of(n))})),"verdicts");function nv(e){let t=new Map;for(let n of e)for(let[r,s]of Object.entries(n.result?.tools??{}))t.set(r,(t.get(r)??0)+(eo(s)?s:0));
return[...t.entries()].sort((n,r)=>r[1]-n[1]||n[0].localeCompare(r[0])).map(([n])=>({name:n,counts:e.map(r=>r.result?.tools?.[n]??0)}))}o(nv,"toolRows");function Lu(e){let t=e.runs.filter(n=>n.state==="finished").length;return{state:e.state==="finished"&&t<e.runs.length?"incomplete":e.state,told:e.state==="running"?"Running":e.state==="stopped"?Zi.stopped:
`${t} of ${e.runs.length} finished`}}o(Lu,"batchState");function Dc({batch:e}){let{state:t,told:n}=Lu(e);return a("span",{className:"cs-bm-state","data-state":t,children:n})}o(Dc,"BatchState");function Fu({target:e,store:t,batch:n,folder:r,enabled:s}){let i=Ke({enabled:s,queryKey:[W,"benchmarkCover",e.key,t,n,r],queryFn:o(()=>e.call(Cm,{store:t,batch:n,run:r}),"queryFn"),refetchOnWindowFocus:!1,
staleTime:1/0,retry:1});return i.data?.ok?i.data.cover:null}o(Fu,"useCover");function Oc(e,t){let n=o(c=>t.providers.find(d=>d.slug===c.provider)?.name??c.provider,"provider"),r=[c=>it(c.model).name,c=>c.
model,c=>`${c.model} · ${n(c)}`,c=>`${c.model} · ${c.provider}`,c=>`${c.model} · ${c.provider} · ${c.place}`],s=new Map(e.map(c=>[c.folder,0])),i=o(c=>r[s.get(c.folder)](c),"label"),l=o(()=>e.filter(
c=>s.get(c.folder)<r.length-1&&e.some(d=>d!==c&&i(d)===i(c))),"shared");for(let c=l();c.length;c=l())c.forEach(d=>s.set(d.folder,s.get(d.folder)+1));return new Map(e.map(c=>[c.folder,i(c)]))}o(Oc,"run\
Labels");function Gs({target:e,store:t,batch:n,run:r,label:s,onClick:i}){let l=!!r.game?.made,c=Fu({target:e,store:t,batch:n,folder:r.folder,enabled:!!(r.result&&l)}),d=r.state==="running"||r.state===
"waiting";return a(nn,{className:l||r.state==="running"?"":"ghost",image:l&&c?{thumb:c,cover:!0}:null,label:s,onClick:i,title:l?r.game.title??s:d?Zi[r.state]:"No game"})}o(Gs,"RunCart");function Ls({run:e,
label:t,catalog:n,marks:r}){let s=n.providers.find(i=>i.slug===e.provider);return[a("b",{className:"cs-bm-model",title:e.model,children:t},"name"),m("span",{className:"cs-bm-by",children:[a(Ht,{className:"\
cs-bm-chip-mark",letters:r.get(e.provider)??e.provider.slice(0,1).toUpperCase(),slug:e.provider}),s?.name??e.provider]},"by")]}o(Ls,"RunName");var Gc=o(({run:e})=>a("span",{className:"cs-bm-state","da\
ta-state":e.state,children:Zi[e.state]??e.state}),"RunState");function Lc({target:e,store:t,batch:n,run:r,onScreen:s}){let i=!["waiting","running","not_run"].includes(r.state),l=Fu({target:e,store:t,batch:n,folder:r.folder,enabled:s&&i}),{name:c}=it(r.model);return a(
nn,{className:l?"":"ghost",disabled:!0,image:l?{thumb:l,cover:!0}:null,label:c,title:c})}o(Lc,"StripCart");function rv({target:e,store:t,batch:n,ticked:r,onTick:s,onOpen:i}){let[l,c]=is(),d=Tt(n),p=Tn(n);return m("li",{className:s?"cs-bm-listed picking":"cs-bm-listed",ref:l,children:[s?a("input",{"aria-lab\
el":`Choose ${d}, ${p}`,checked:r,disabled:n.state==="running",onChange:s,type:"checkbox"}):null,m("button",{className:"cs-bm-open",onClick:i,type:"button",children:[a("b",{children:d}),a("span",{children:p})]}),
a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.map(u=>a(Lc,{batch:n.id,onScreen:c,run:u,store:t,target:e},u.folder))}),a(Dc,{batch:n})]})}o(rv,"BatchRow");function Lt({call:e,store:t,reread:n}){let[r,s]=N(!1),[i,l]=N(null);return{busy:r,problem:i,forget:o(()=>l(null),"forget"),ask:o(async(d,p)=>{s(!0),l(null);try{let u=await e(d,{store:t,...p});if(u?.ok)
return u;l(u?.error||"That did not work."),(u?.code==="STORE_CHANGED"||u?.code==="FLAG_OFF")&&n()}catch(u){l(String(u?.message??u))}finally{s(!1)}return null},"ask")}}o(Lt,"useStoreChange");function Fc({target:e,store:t,reread:n,onDeleted:r}){let s=Lt({call:e.call,store:t,reread:n}),[i,l]=N(null),c=o(async()=>{let{ids:p}=i;l(null);let u=await s.ask(Em,{batches:p});u&&r(u.deleted)},"remov\
e"),d=a(yt,{open:!!i,onOpenChange:o(p=>{p||l(null)},"onOpenChange"),children:i?m(wt,{children:[a(dt,{children:a(pt,{children:`Delete ${i.title}?`})}),a(_t,{children:[a(U,{onClick:o(()=>{c()},"onClick"),
size:"sm",variant:"destructive",children:"Delete"},"delete"),a(U,{onClick:o(()=>l(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null});return{ask:o((p,u)=>l({ids:p,title:u}),
"ask"),dialog:d,busy:s.busy,problem:s.problem}}o(Fc,"useDeleteBatches");var MC=8;function ov({target:e,store:t,reread:n,batches:r,onBack:s,onOpen:i,onCompare:l,onDeleted:c}){let[d,p]=N(null),u=(d??[]).filter(x=>r.some(y=>y.id===x&&y.state!=="running")),h=o(x=>p(u.includes(
x)?u.filter(y=>y!==x):[...u,x]),"tick"),f=Fc({target:e,store:t,reread:n,onDeleted:o(x=>{p(y=>y?.filter(S=>!x.includes(S))??null),c(x)},"onDeleted")}),b=o(()=>{let x=u.length===1?r.find(y=>y.id===u[0]):
null;f.ask(u,x?Tt(x):`${u.length} batches`)},"askDelete"),g=d?[a(U,{disabled:f.busy||!u.length,onClick:b,size:"sm",variant:"outline",children:u.length?`Delete ${u.length}`:"Delete"},"delete"),a(U,{disabled:u.
length<2||u.length>MC,onClick:o(()=>l(u),"onClick"),size:"sm",variant:"outline",children:u.length>1?`Compare ${u.length}`:"Compare"},"compare"),a(U,{onClick:o(()=>p(null),"onClick"),size:"sm",variant:"\
ghost",children:"Done"},"done")]:[a(U,{onClick:o(()=>p([]),"onClick"),size:"sm",variant:"ghost",children:"Select"},"select")];return m("div",{className:"cs-bm-all-batches",children:[m("div",{className:"\
cs-bm-top",children:[a(U,{onClick:s,size:"sm",variant:"ghost",children:"‹ Benchmark"},"back"),a("span",{className:"cs-bm-grow"},"grow"),...g]}),f.problem?a("p",{className:"cs-bm-note",role:"alert",children:f.
problem}):null,a("ol",{className:"cs-bm-rows",children:r.map(x=>a(rv,{batch:x,onOpen:o(()=>i(x.id),"onOpen"),onTick:d?()=>h(x.id):null,store:t,target:e,ticked:u.includes(x.id)},x.id))}),f.dialog]})}o(
ov,"AllBatches");var PC=5,sv=212,TC=40,_C=6,IC=o(e=>Math.max(0,Math.min(_C,Math.floor((e+TC)/sv)-1)),"stacksThatFit");function DC({target:e,store:t,batch:n,onOpen:r}){let[s,i]=is(),l=Tt(n);return m("div",{className:"c\
s-bm-stack",ref:s,children:[a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.slice(0,PC).map(c=>a(Lc,{batch:n.id,onScreen:i,run:c,store:t,target:e},c.folder))}),m("button",{"aria-lab\
el":`${l}, ${Tn(n)}, ${Lu(n).told}`,className:"cs-bm-open",onClick:r,title:l,type:"button",children:[a("b",{children:l}),a(Dc,{batch:n})]})]})}o(DC,"BatchStack");function iv({target:e,store:t,batches:n,
onOpen:r,onAll:s}){let i=G(null),[l,c]=N(5*sv);return I(()=>{let d=i.current?.parentElement;if(!d||typeof ResizeObserver!="function")return;let p=o(()=>c(d.clientWidth),"measure");return p(),kt(p,d)},
[]),m("nav",{"aria-label":"Earlier",className:"cs-bm-shelf","data-at-flat":"",ref:i,children:[...n.slice(0,IC(l)).map(d=>a(DC,{batch:d,onOpen:o(()=>r(d.id),"onOpen"),store:t,target:e},d.id)),m("button",
{"aria-label":`All batches (${n.length})`,className:"cs-bm-all-open",onClick:s,type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-bm-all-tile",children:n.length}),a("b",{children:"All ba\
tches"})]},"all")]})}o(iv,"BatchShelf");var ju="benchmark",OC=2e4,GC=3e3,av=o(e=>zt(ju,e),"takePlayer"),ta=o(({onClick:e})=>m(U,{onClick:e,size:"sm",variant:"default",children:[a(F,{name:"play",size:14}),"Play"]}),"PlayButton");function lv({
ctx:e,target:t,store:n,batch:r,run:s,back:i,onBack:l}){let c=se(jt)===ju,[d,p]=N(0),[u,h]=N(null),f=G(null),b={id:`benchmark:${r.id}/${s.folder}`,title:s.game?.title??i,source:!1};I(()=>()=>wn(ju),[]);
let g=G(c);I(()=>{c?g.current=!0:g.current&&l()},[c]);let[x,y]=N({attempt:-1}),S=x.attempt===d?x:{isFetching:!0};I(()=>{let P=c;return P&&t.call(Pm,{store:n,batch:r.id,run:s.folder}).then(K=>({data:K?.
ok?K:{error:K?.error||"This game could not be played."}}),K=>({isError:!0,error:K})).then(K=>P&&y({attempt:d,...K})),()=>{P=!1}},[d,c]);let w=c&&S.data?.url?`${d}:${S.data.url}`:null,k=br({ctx:e,frameKey:w,
frameRef:f,visible:c}).frame.ready,v=o(()=>p(P=>P+1),"again"),C=G({heard:!1,wait:null});I(()=>{let P=C.current={heard:!1,wait:null},K=o(A=>{f.current&&A.source===f.current.contentWindow&&A.data?.cs===
Kt.LISTENING&&(P.heard=!0)},"listen");return window.addEventListener("message",K),()=>{window.removeEventListener("message",K),clearTimeout(P.wait)}},[w]);let M=o(()=>{let P=C.current,K=o(()=>{P.heard||
h(w),P.heard=!1},"judge");clearTimeout(P.wait),P.heard?K():P.wait=setTimeout(K,GC)},"onLoad");return I(()=>{if(!w||k)return;let P=setTimeout(()=>h(w),OC);return()=>clearTimeout(P)},[w,k]),m("div",{className:"\
cs-bm-play",children:[m("div",{className:"cs-bm-top",children:[a(U,{onClick:l,size:"sm",variant:"ghost",children:`‹ ${i}`}),a("h2",{className:"cs-word cs-title",children:b.title})]}),a(Gr,{game:b,onRefresh:v,
player:S,refreshing:S.isFetching}),w&&u===w?a("div",{className:"cs-rp-stage",children:m("div",{className:"cs-rp-msg",role:"alert",children:[a("p",{className:"cs-eyebrow",children:"The game did not sta\
rt"}),a(ta,{onClick:v})]})}):a(Lr,{ctx:e,frameKey:w,frameRef:f,game:b,onLoad:M,player:S,ready:k,visible:!0})]})}o(lv,"PlayView");var LC=[1,2,3,4,5];function jc({target:e,store:t,batch:n,run:r,label:s,refresh:i,reread:l}){let c=Lt({call:e.call,store:t,reread:l}),d=o(async p=>{await c.ask(Im,{batch:n,run:r.folder,stars:p===r.rating?
null:p}),i()},"rate");return m("div",{className:"cs-bm-stars",children:[a("div",{"aria-label":`Your rating of ${s}`,role:"radiogroup",children:LC.map(p=>a("button",{"aria-checked":r.rating===p,"aria-l\
abel":p===1?"1 star":`${p} stars`,className:p<=(r.rating??0)?"on":"",disabled:c.busy,onClick:o(()=>{d(p)},"onClick"),role:"radio",type:"button",children:"★"},p))}),c.problem?a("p",{className:"cs-bm-\
note",role:"alert",children:c.problem}):null]})}o(jc,"Stars");var cv=o(e=>e.stopPropagation(),"keep"),FC={key:"time",down:!1};function jC({metric:e,run:t,runs:n,top:r,off:s}){let i=["cs-bm-measure",r?"best":"",s?"off":""].filter(Boolean).join(" ");return m("span",
{className:i,role:"cell",children:[a("b",{children:e.show(e.of(t))}),a("i",{children:a("u",{style:{width:`${Math.round(Jw(e,t,n)*100)}%`}})})]})}o(jC,"Measure");function zC({sort:e,running:t,onSort:n}){
let r=o((s,i)=>a("span",{role:"columnheader",...i,children:s}),"header");return m("div",{className:"cs-bm-row head",role:"row",children:[r(null,{"aria-label":"Rank"}),r(null,{"aria-label":"Game"}),r("\
Model"),...Gt.map(s=>t?r(s.label):r(m("button",{className:s.key===e.key?"on":"",onClick:o(()=>n(s.key),"onClick"),type:"button",children:[s.label,s.key===e.key?a(F,{name:e.down?"arrow-down":"arrow-up",
size:11}):null]}),{"aria-sort":s.key===e.key?e.down?"descending":"ascending":"none"})),r(t?null:"Your rating",{"aria-label":"Your rating"}),r(null,{"aria-label":"Play"})]})}o(zC,"Head");function UC({target:e,
store:t,batch:n,run:r,label:s,running:i,refresh:l,reread:c,onPlay:d}){let p=r.result?.error;return p&&!r.game?.made?a("span",{"aria-colspan":2,className:"cs-bm-error",role:"cell",children:p}):[a("span",
{onClick:cv,role:"cell",children:!i&&r.result?a(jc,{batch:n.id,label:s,refresh:l,reread:c,run:r,store:t,target:e}):null},"stars"),a("span",{onClick:cv,role:"cell",children:r.game?.playable?a(ta,{onClick:o(
()=>d(r.folder),"onClick")}):null},"play")]}o(UC,"After");function dv({target:e,store:t,batch:n,runs:r,labels:s,catalog:i,marks:l,running:c,sort:d=FC,onSort:p,onRun:u,onPlay:h,refresh:f,reread:b}){let g=Gt.
find(w=>w.key===d.key),x=c?r:Xw(r,g,d.down),y=new Map(Gt.map(w=>[w.key,c?null:Gu(w,r)]));return m("div",{className:"cs-bm-board",role:"table",children:[a(zC,{onSort:o(w=>p({key:w,down:d.key===w&&!d.down}),
"sortBy"),running:c,sort:d}),...x.map((w,E)=>m("div",{className:"cs-bm-row","data-state":w.state,onClick:o(()=>u(w.folder),"onClick"),role:"row",children:[a("span",{className:"cs-bm-rank",role:"cell",
children:!c&&Ic(w)?E+1:""}),a("span",{role:"cell",children:a(Gs,{batch:n.id,label:s.get(w.folder),run:w,store:t,target:e})}),m("div",{className:"cs-bm-who",role:"rowheader",children:[a(Ls,{catalog:i,label:s.
get(w.folder),marks:l,run:w}),a(Gc,{run:w})]}),...Gt.map(k=>a(jC,{metric:k,off:!c&&!Ic(w),run:w,runs:r,top:y.get(k.key)===w},k.key)),a(UC,{batch:n,label:s.get(w.folder),onPlay:h,refresh:f,reread:b,run:w,
running:c,store:t,target:e})]},w.folder))]})}o(dv,"Board");var pv="Other",uv=[["Guides",/^(skill_view|skills_list|tool_describe|tool_search)$/],["Project",/^chromatic_(project_\w+|session_status|game_info|plan_\w+|settings_update|engine_field_\w+|world_dependencies)$/],
["Scenes and scripts",/^chromatic_(scene|actor|trigger|script|event|dialogue|variable|collision|tilemap)_\w+$/],["Art and sound",/^(chromatic_(asset|sprite|palette|graphics|music)_\w+|vision_analyze|image_generate)$/],
["Files and terminal",/^(terminal|execute_code|write_file|patch|read_file|search_files)$/],["Builds and playtests",/^chromatic_(rom_\w+|web_\w+|emulator_\w+|toolchain_\w+|playtest|build_report|present_game)$/],
["Helpers",/^delegate_task$/]],WC=o(e=>uv.find(([,t])=>t.test(e))?.[0]??pv,"kindOf"),qC=o(e=>e.reduce((t,n)=>t+n,0),"total");function mv(e){let t=nv(e);return[...uv.map(([n])=>n),pv].map(n=>({name:n,tools:t.
filter(r=>WC(r.name)===n)})).filter(n=>n.tools.length).map(n=>({...n,counts:e.map((r,s)=>qC(n.tools.map(i=>i.counts[s])))}))}o(mv,"toolKinds");var $C=o((e,t)=>e?{background:`color-mix(in srgb, var(--ui-accent) ${Math.round(8+e/t*46)}%, transparent)`}:void 0,"heat");function HC({kind:e,runs:t,most:n,open:r,onToggle:s}){return[m("tr",{className:"\
cs-bm-kind",children:[a("th",{scope:"row",children:m("button",{"aria-expanded":r,onClick:s,type:"button",children:[a(F,{name:r?"chevron-down":"chevron-right",size:12}),e.name]})}),...e.counts.map((i,l)=>a(
"td",{children:a("span",{style:$C(i,n),children:i||""})},t[l].folder))]},e.name),...r?e.tools.map(i=>m("tr",{className:"cs-bm-kind-tool",children:[a("th",{scope:"row",children:a("code",{children:i.name.
replace(/^chromatic_/,"")})}),...i.counts.map((l,c)=>a("td",{children:a("span",{children:l||""})},t[c].folder))]},i.name)):[]]}o(HC,"kindRows");function fv({runs:e,labels:t,open:n=[],onOpen:r}){let s=mv(
e),i=Math.max(...s.flatMap(c=>c.counts)),l=o(c=>r(n.includes(c)?n.filter(d=>d!==c):[...n,c]),"toggle");return s.length?a("div",{className:"cs-bm-scroll",children:m("table",{className:"cs-bm-kinds",style:{
"--cs-bm-runs":e.length},children:[a("thead",{children:m("tr",{children:[a("th",{scope:"col",children:"Tool calls"}),...e.map(c=>a("th",{scope:"col",title:t.get(c.folder),children:t.get(c.folder)},c.folder))]})}),
a("tbody",{children:s.flatMap(c=>HC({kind:c,runs:e,most:i,open:n.includes(c.name),onToggle:o(()=>l(c.name),"onToggle")}))})]})}):null}o(fv,"ToolTable");function YC({target:e,store:t,batch:n,labels:r,onRun:s}){let i=tv(n.runs);return i.length?a("div",{className:"cs-bm-wins",children:i.map(l=>m("div",{children:[a(Gs,{batch:n.id,label:r.get(l.run.folder),
onClick:o(()=>s(l.run.folder),"onClick"),run:l.run,store:t,target:e}),a("small",{children:l.label}),a("b",{children:r.get(l.run.folder)}),a("span",{children:l.value})]},l.label))}):null}o(YC,"Verdicts");
function QC({batch:e,runs:t}){let n=ev(t),r=e.effort?Nr.find(([i])=>i===e.effort)?.[1]??e.effort:null,s=[["Finished",`${n.finished} of ${t.length}`],r?["Effort",r]:null,["Time",To(n.seconds)],["Cost",
ea(n.usd)]].filter(Boolean);return m("div",{className:"cs-bm-asked",children:[a("p",{children:e.prompt?.text??""}),a("dl",{children:s.map(([i,l])=>m("div",{children:[a("dt",{children:i}),a("dd",{children:l})]},
i))})]})}o(QC,"Asked");function hv({ctx:e,target:t,store:n,batch:r,labels:s,catalog:i,marks:l,arranged:c,back:d,onArrange:p,onBack:u,onDeleted:h,onPlay:f,onRun:b,refresh:g,reread:x,again:y}){let S=Lt(
{call:t.call,store:n,reread:x}),w=Fc({target:t,store:n,reread:x,onDeleted:h}),E=S.busy||w.busy,k=S.problem||w.problem,v=r.state==="running",C=tn(v),{runs:M}=r,P=M.filter(T=>!["waiting","running"].includes(
T.state)).length,K=v?M.map(T=>Zw(T,C)):M,A=o(async()=>{await S.ask(Om,{batch:r.id}),g()},"stop"),_=o(async()=>{let T=await S.ask(Nm,{batch:r.id});T&&await Kn(e,T.path,"The export is on the computer ru\
nning Hermes. Its path is copied.")},"exportBatch"),R=o(async()=>{let T=await S.ask(ba,{request:y.requestFor(JSON.stringify({again:r.id})),prompt:{name:r.prompt?.name??null,text:r.prompt?.text??""},models:M.
map(({provider:B,model:O})=>({provider:B,model:O})),effort:r.effort,turns:r.turns});T?y.started(T.batch):g()},"runAgain");return m("div",{className:"cs-bm-batch",children:[m("div",{className:"cs-bm-le\
ad",children:[m("div",{className:"cs-bm-top",children:[m("div",{className:"cs-bm-named",children:[a(U,{onClick:u,size:"sm",variant:"ghost",children:`‹ ${d}`}),a("h2",{className:"cs-word cs-title",children:Tt(
r)}),a("span",{className:"cs-bm-note",children:Tn(r)})]}),m("div",{className:"cs-bm-actions",children:[a("span",{className:"cs-bm-state","data-state":r.state,children:v?`Running · ${Math.min(P+1,M.length)}\
 of ${M.length}`:r.state}),v?a(U,{disabled:E,onClick:A,size:"sm",variant:"outline",children:"Stop"}):null,v?null:a(U,{disabled:E,onClick:_,size:"sm",variant:"outline",children:"Export"}),v?null:a(U,{disabled:E,
onClick:o(()=>w.ask([r.id],Tt(r)),"onClick"),size:"sm",variant:"outline",children:"Delete"}),v?null:a(U,{disabled:E||y.off,onClick:R,size:"sm",variant:"default",children:"Run again"})]})]}),a(QC,{batch:r,
runs:K})]}),k?a("p",{className:"cs-bm-note",role:"alert",children:k}):null,v?null:a(YC,{batch:r,labels:s,onRun:b,store:n,target:t}),a(dv,{batch:r,catalog:i,labels:s,marks:l,onPlay:f,onRun:b,onSort:o(T=>p(
{sort:T}),"onSort"),refresh:g,reread:x,running:v,runs:K,sort:c.sort,store:n,target:t}),v?null:a(fv,{labels:s,onOpen:o(T=>p({open:T}),"onOpen"),open:c.open,runs:M}),w.dialog]})}o(hv,"BatchView");var VC="custom";function zc(e){let t=Ke({...Ma(Le(),[W,"benchmarkModels",e.key],()=>e.connection,()=>e.call("model.options",{})),staleTime:6e4,refetchOnWindowFocus:!1,retry:1}),n=t.data?.providers;return ue(
()=>{let r=Array.isArray(n),s=r?n.filter(i=>i?.authenticated&&i.slug!==VC&&Array.isArray(i.models)):[];return{providers:s.filter(i=>i.models.length),known:r,failed:t.isError,available:o(i=>{let l=s.find(
c=>c.slug===i.provider);return!r||!!(l&&(l.models.includes(i.model)||l.partial||(l.total_models??0)>l.models.length))},"available")}},[n,t.isError])}o(zc,"useCatalog");var bv=o(e=>e.length?e.reduce((t,n)=>t+n,0)/e.length:null,"mean"),xv=o(e=>typeof e=="number"&&Number.isFinite(e),"isNumber");function JC(e){let t=new Map;for(let n of e)for(let r of n.runs){let s=JSON.
stringify([r.provider,r.model]),i=JSON.stringify([r.provider,r.model,n.kind]),l=t.get(i)??{key:i,kind:n.kind,run:{...r,folder:s},all:[]};l.all.push(r),t.set(i,l)}return[...t.values()].map(({key:n,kind:r,
run:s,all:i})=>{let l=i.filter(c=>c.state==="finished"&&c.game?.made);return{key:n,kind:r,run:s,runs:i.length,finished:i.filter(c=>c.state==="finished").length,values:Object.fromEntries(Gt.map(c=>[c.key,
bv(l.map(c.of).filter(xv))])),rating:bv(i.map(c=>c.rating).filter(xv))}})}o(JC,"modelRows");var XC=o((e,t)=>e.filter(n=>n.values[t]!==null).reduce((n,r)=>n&&n.values[t]<=r.values[t]?n:r,null),"lowest");
function yv({target:e,store:t,ids:n,catalog:r,marks:s,onBack:i}){let l=Ke({queryKey:[W,"benchmarkCompare",e.key,t,...n],queryFn:o(()=>e.call(Km,{store:t,batches:n}),"queryFn"),refetchOnWindowFocus:!1,
retry:1}),c=ue(()=>l.data?.ok?l.data.batches.map(f=>({...f,kind:f.kind??"gbstudio"})):null,[l.data]),d=ue(()=>JC(c??[]),[c]),p=ue(()=>Oc([...new Map(d.map(f=>[f.run.folder,f.run])).values()],r),[d,r]),
u=l.data?.error||l.error?.message,h=a("div",{className:"cs-bm-top",children:a(U,{onClick:i,size:"sm",variant:"ghost",children:"‹ All batches"})},"top");return c?m("div",{className:"cs-bm-batch",children:[
h,a("ul",{className:"cs-bm-compared",children:c.map(f=>m("li",{children:[a("b",{children:Tt(f)}),a("span",{className:"cs-bm-note",children:Tn(f)}),a("span",{className:"cs-bm-note",children:Ou[f.kind]})]},
f.id))}),a("div",{className:"cs-bm-scroll",children:m("table",{className:"cs-bm-tools cs-bm-models",children:[a("thead",{children:m("tr",{children:[a("td",{}),a("th",{scope:"col",children:"Finished"}),
...Gt.map(f=>a("th",{scope:"col",children:f.label},f.key)),a("th",{scope:"col",children:"Your rating"})]})}),a("tbody",{children:d.map(f=>m("tr",{children:[a("th",{scope:"row",children:a("div",{className:"\
cs-bm-run-col",children:[a(Ls,{catalog:r,label:p.get(f.run.folder),marks:s,run:f.run},"name"),a("span",{className:"cs-bm-note",children:Ou[f.kind]},"kind")]})}),a("td",{children:`${xt(f.finished)} of ${xt(
f.runs)}`}),...Gt.map(b=>a("td",{className:XC(d.filter(g=>g.kind===f.kind),b.key)===f?"best":"",children:f.values[b.key]===null?"—":b.show(f.values[b.key])},b.key)),a("td",{children:f.rating===null?
"—":`${f.rating.toFixed(1)} ★`})]},f.key))})]})})]}):[h,u?a("p",{className:"cs-bm-note",role:"alert",children:u},"note"):a(He,{quiet:!0,children:"Reading the batches…"},"wait")]}o(yv,"CompareVie\
w");var wv=o((e,t)=>e.map((n,r)=>a(Yt,{featuredPaths:[],item:n,onOpenAsset:null,root:null},`${t}${r}`)),"said");function vv({items:e,running:t}){let n=Jn(e);return n.flatMap((r,s)=>{let i=Ci(r,null),l=t&&
s===n.length-1;return[...wv(i.intro,`i${r.key}`),i.entries.length||l?a(_i,{endedAt:i.end?.at??null,live:l,onOpenAsset:null,parts:i,root:null,startedAt:r.user?.at??i.end?.startedAt??null,status:i.end?.
status??null},`w${r.key}`):null,...wv(i.outro,`o${r.key}`)]})}o(vv,"SimpleChat");var ZC=6,eN=600,tN=/("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/,zu=o(e=>e<10?`${e.toFixed(1)} s`:To(e),"stepSeconds");function nN(e,t){return!t||!Object.keys(t).length?
null:e==="terminal"&&typeof t.command=="string"&&Object.keys(t).length===1?{text:`$ ${t.command}`,json:!1}:{text:JSON.stringify(t,null,2),json:!0}}o(nN,"sentCode");function rN(e){let t=kn(e);return t?
{text:JSON.stringify(t,null,2),json:!0}:{text:e,json:!1}}o(rN,"returnedCode");function oN(e){let t=e.split(tN);return t.map((n,r)=>{if(r%2===0)return n;let s=n.startsWith('"')?t[r+1]?.startsWith(":")?
"k":"s":"n";return a("span",{className:s,children:n},r)})}o(oN,"colored");function kv({code:{text:e,json:t},bad:n,more:r,held:s}){let[i,l]=N(!1),c=e.split(`
`,ZC).join(`
`).slice(0,eN),d=!i&&c.length<e.length,p=d?`${c}…`:e,u=o(async()=>l(!r||await r()),"showAll");return[a("pre",{className:n?"cs-bm-code bad":"cs-bm-code",children:t?oN(p):p},"code"),d||s?a("button",{className:"\
cs-bm-all",onClick:u,type:"button",children:"Show all"},"all"):null]}o(kv,"Clamped");var Av=o(({label:e,children:t})=>m("div",{className:"cs-bm-io-pair",children:[a("span",{children:e}),t]}),"Pair"),Sv=hr(
({name:e,args:t,result:n,size:r,load:s,held:i,state:l,startedAt:c,took:d})=>{let[p,u]=N(null),h=p??{args:t,returned:n},f=nN(e,h.args),b=ue(()=>typeof h.returned=="string"&&h.returned?rN(h.returned):null,
[h.returned]),g=s&&!p?async()=>{let x=await s();return u(x),!!x}:null;return m("div",{className:"cs-bm-io","data-state":l,children:[m("div",{className:"cs-bm-io-meta",children:[a("code",{children:e}),
l==="running"?m("span",{children:["running ",a(ss,{since:c})]}):typeof d=="number"?a("span",{children:`took ${zu(d)}`}):null,b?a("span",{children:`returned ${_c(r??n.length)} characters`}):null]}),a(Av,
{label:"Sent",children:f?a(kv,{code:f,held:i&&!p,more:g}):a("pre",{className:"cs-bm-code none",children:"no arguments"})}),b?a(Av,{label:"Returned",children:a(kv,{bad:l==="failed",code:b,more:g})}):null]})});var sN=[];function iN(e,t,n){let r=n?.cut[e.call],s=n?.seconds[e.call]??(e.startedAt<e.finishedAt?e.duration:null);return a(vo,{at:e.startedAt,since:t,children:m("div",{className:"cs-bm-step",children:[
a(bo,{assets:sN,named:!0,tool:e}),a(Sv,{args:e.sent,held:!!r?.sent&&(r.members?.includes(e.member)??!0),load:r?()=>n.whole(e):null,name:e.name,result:e.returned,size:r?.returned,startedAt:e.startedAt,
state:e.state,took:s})]})},e.id)}o(iN,"stepView");function aN(e){return a(vo,{children:m("div",{className:"cs-bm-call",children:[a("b",{children:`Model call ${e.number}`}),typeof e.took=="number"?a("s\
pan",{children:`thought ${zu(e.took)}`}):null]})},`call${e.number}`)}o(aN,"callView");function lN(e,t,n,r){return e.kind==="tools"?e.tools.map(s=>iN(s,n,r)):e.kind==="call"?aN(e):e.kind==="thought"||e.
kind==="assistant"?a(vo,{at:e.at,since:n,children:a(zl,{item:e,onOpenAsset:null,root:null,thought:e.kind==="thought"})},`${e.kind}${t}`):[]}o(lN,"itemView");function Ev({items:e,running:t,since:n,stored:r}){
return a("div",{className:`cs-b-wk${t?" live":""}`,"data-open":"true",children:a("div",{className:"cs-b-wk-body",children:e.flatMap((s,i)=>lN(s,i,n,r))})})}o(Ev,"TechnicalChat");var cN=2e3,dN=200,pN=32e3,uN=/^(not_found|permission_denied|profile_mismatch|session not found)$/i;function mN(e){let{message:t,notLoaded:n}=be(e);return n||e?.code===4007||uN.test(t.trim())}o(mN,"ref\
used");function fN(e,t,n){let[r,s]=N([]),[i,l]=N(!1),c=G(e.call),d=G({key:null,session:null,cursor:null,rows:[]});return c.current=e.call,I(()=>{if(!t)return;(d.current.key!==e.key||d.current.session!==
t)&&(d.current={key:e.key,session:t,cursor:null,rows:[]},s([]),l(!1));let p=d.current,u=!1,h=null,f=0,b=o(async()=>{let g=!1;try{for(;!g;){let x=await c.current("session.transcript",{session_id:t,order:"\
oldest",limit:dN,...p.cursor?{cursor:p.cursor}:{}});if(u)return;let y=x?.rows??[];p.rows=x?.reset?[...y]:[...p.rows,...y],p.cursor=x?.next_cursor??p.cursor,s(p.rows),f=0,g=!y.length||!x?.next_cursor}}catch(x){
if(u)return;if(mN(x)){l(!0);return}f+=1}!u&&(n||!g)&&(h=setTimeout(b,Math.min(cN*2**f,pN)))},"pull");return b(),()=>{u=!0,clearTimeout(h)}},[e.key,t,n]),{rows:r,gone:i}}o(fN,"useChatRows");var Kv=[["s\
imple","Simple"],["technical","Technical"]],hN=Kv.map(([e])=>e);function Cv({target:e,session:t,running:n,prompt:r,fallback:s,stored:i}){let{rows:l,gone:c}=fN(e,t,n),d=ue(()=>$n(l,n,null,!0),[l,n]),p=d.
find(g=>g.kind==="user")?.at,[u,h]=N("simple"),f=G(null),b=G(!0);return fe(()=>{b.current&&f.current&&(f.current.scrollTop=f.current.scrollHeight)},[d,u]),c&&!l.length&&!i?s:m("section",{"aria-label":"\
Chat",className:"cs-bm-chat",children:[m("div",{className:"cs-bm-chat-head",children:[a("b",{children:"Chat"}),n?a("i",{className:"cs-b-spin"}):null,i?.partial&&u==="technical"?a("small",{className:"c\
s-bm-partial",children:"Partial"}):null,a("div",{"aria-label":"Detail",className:"cs-bm-effort",role:"radiogroup",children:Kv.map(([g,x],y)=>a("button",{...Ai(hN,u,y,h,!1),"aria-checked":g===u,onClick:o(
()=>h(g),"onClick"),role:"radio",type:"button",children:x},g))})]}),a("div",{className:"cs-bm-chat-body",onScroll:o(g=>{let x=g.currentTarget;b.current=x.scrollHeight-x.scrollTop-x.clientHeight<48},"o\
nScroll"),ref:f,children:m("section",{className:"cs-b-turn","data-live":n||void 0,children:[r?a("div",{className:"cs-b-user",children:a("span",{children:r})}):null,a("div",{className:"cs-b-her",children:u===
"simple"?a(vv,{items:d,running:n}):a(Ev,{items:i?.items??d,running:n,since:p,stored:i},i?"stored":"rows")})]})})]})}o(Cv,"LiveChat");async function gN(e,t){let n={messages:[],cut:{},seconds:{}};for(let r=0;Number.isInteger(r);){let s=await e(cd,{...t,from:r}),i=s?.ok?s.transcript:null;if(!i)return null;n.partial=i.partial,n.messages.
push(...i.messages),Object.assign(n.seconds,i.seconds);for(let[l,c]of Object.entries(i.cut))n.cut[l]={...n.cut[l],...c};r=i.next}return n}o(gN,"readStored");function Nv({target:e,store:t,batch:n,run:r}){
let s=G(e.call);s.current=e.call;let i=ue(()=>({store:t,batch:n,run:r.folder}),[t,n,r.folder]),c=Ke({enabled:!!(r.result&&r.watch),queryKey:[W,"benchmarkTranscript",e.key,t,n,r.folder],queryFn:o(()=>gN(
s.current,i),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1}).data??null,d=ue(()=>c?$n(c.messages,!1,null,!0,!0):null,[c]),p=Pe(async u=>{let h=await s.current(cd,{...i,call:u.call}).catch(()=>null),
f=h?.ok?h.call:null;return f&&{args:en(u.call.replace(/^-?\d+:/,""),f.name,f.sent).find(b=>b.id===u.gatewayId)?.args??u.sent,returned:f.returned??u.returned}},[i]);return c&&{items:d,partial:c.partial,
cut:c.cut,seconds:c.seconds,whole:p}}o(Nv,"useStoredChat");function bN(e){if(typeof e!="number"||!Number.isFinite(e))return"";let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=`${String(Math.floor(t%3600/60)).padStart(n?2:1,"0")}:${String(t%60).padStart(
2,"0")}`;return n?`${n}:${r}`:r}o(bN,"clockAt");var xN=o(e=>Rt({name:e})[1],"words");function Bv({target:e,store:t,batch:n,run:r}){let s=Ke({enabled:!!r.result,queryKey:[W,"benchmarkTimeline",e.key,t,
n,r.folder],queryFn:o(()=>e.call(Fm,{store:t,batch:n,run:r.folder}),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1});return s.data?.ok?s.data:null}o(Bv,"useTimeline");function Rv({data:e}){return e?.
steps.length?m("section",{className:"cs-bm-steps",children:[a("h3",{className:"cs-bm-label",children:"What happened"}),a("ol",{children:e.steps.map((t,n)=>m("li",{className:t.errors?"bad":"",children:[
a("time",{children:bN(t.at)}),a("span",{children:xN(t.tool)}),t.calls>1?a("small",{children:`×${xt(t.calls)}`}):null,t.errors?a("small",{className:"bad",children:t.errors===1?"1 mistake":`${xt(t.errors)}\
 mistakes`}):null]},n))}),e.more?a("p",{className:"cs-bm-note",children:`${xt(e.more)} more`}):null]}):null}o(Rv,"Timeline");var yN=[["Input","input"],["Output","output"],["Reasoning","reasoning"],["Cache read","cache_read"],["Cache write","cache_write"]],Mv=o(e=>Object.entries(e??{}).sort((t,n)=>n[1]-t[1]||t[0].localeCompare(
n[0])).map(([t,n])=>[t.replace(/^chromatic_/,""),xt(n)]),"byUse"),_o=o(({label:e,value:t,bad:n=!1})=>m("div",{className:n?"bad":"",children:[a("b",{children:t}),a("small",{children:e})]}),"Fact");function Uu({
label:e,rows:t}){return m("table",{className:"cs-bm-list",children:[a("caption",{children:e}),a("tbody",{children:t.map(([n,r])=>m("tr",{children:[a("th",{scope:"row",title:n,children:n}),a("td",{children:r})]},
n))})]})}o(Uu,"List");function wN({numbers:e,seconds:t}){return m("div",{className:"cs-bm-stats",children:[a(_o,{label:"Time",value:To(t)}),a(_o,{label:e.cost?.status==="estimated"?"Cost, estimated":"\
Cost",value:ea(e.cost?.usd)}),a(_o,{label:"Model calls",value:xt(e.calls)}),a(_o,{label:"Tool calls",value:xt(e.tool_calls)}),a(_o,{bad:e.tool_errors>0,label:"Mistakes",value:xt(e.tool_errors)}),a(_o,
{label:"Builds",value:xt(e.builds)}),e.kind?a(_o,{label:"Made with",value:cp[e.kind]}):null]})}o(wN,"Facts");function Pv({target:e,store:t,batch:n,run:r,label:s,catalog:i,marks:l,onBack:c,onPlay:d,refresh:p,
reread:u}){let h=Le(),f=Lt({call:e.call,store:t,reread:u}),b=Bv({target:e,store:t,batch:n.id,run:r}),g=Nv({target:e,store:t,batch:n.id,run:r}),x=r.result,y=r.state==="running",S=x??r.live,w=tn(y),E=o(
async()=>{await f.ask(Bm,{batch:n.id,run:r.folder})&&(h.invalidateQueries({queryKey:[W,"games"]}),p())},"keep"),k=x?x.seconds:typeof r.started=="number"?Math.max(0,w/1e3-r.started):null,v=Mv(S?.tools),
C=Mv(b?.errors),M=a(Rv,{data:b}),P=[r.game?.playable?a(ta,{onClick:o(()=>d(r.folder),"onClick")},"play"):null,r.game?.playable?a(U,{disabled:f.busy||r.kept,onClick:E,size:"sm",variant:"outline",children:r.
kept?"In your games":"Keep"},"keep"):null,r.chat?a(U,{onClick:o(()=>An(r.chat),"onClick"),size:"sm",variant:"ghost",children:"Open the chat"},"chat"):null].filter(Boolean);return m("div",{className:"c\
s-bm-one",children:[a("div",{className:"cs-bm-top",children:a(U,{onClick:c,size:"sm",variant:"ghost",children:`‹ ${Tt(n)} · ${Tn(n)}`})}),m("div",{className:"cs-bm-hero",children:[a(Gs,{batch:n.id,
label:s,run:r,store:t,target:e}),m("div",{className:"cs-bm-who",children:[a(Ls,{catalog:i,label:s,marks:l,run:r}),m("div",{className:"cs-bm-standing",children:[y?a("i",{className:"cs-b-spin"}):null,a(
Gc,{run:r}),x?a(jc,{batch:n.id,label:s,refresh:p,reread:u,run:r,store:t,target:e}):null]}),P.length?a("div",{className:"cs-bm-bar",children:P}):null,f.problem?a("p",{className:"cs-bm-note",role:"alert",
children:f.problem}):null]}),S?a(wN,{numbers:S,seconds:k}):null]}),x?.error?a("p",{className:"cs-bm-note",role:"alert",children:x.error}):null,m("div",{className:"cs-bm-under",children:[r.watch?a(Cv,{
fallback:M,prompt:n.prompt?.text??null,running:y,session:r.watch,stored:g,target:e}):M,m("aside",{className:"cs-bm-side",children:[S?a(Uu,{label:"Tokens",rows:yN.map(([K,A])=>[K,_c(S.tokens?.[A])])}):
null,v.length?a(Uu,{label:"Tools",rows:v}):null,C.length?a(Uu,{label:"Mistakes",rows:C}):null]})]})]})}o(Pv,"RunView");var vN=600,kN=new Set(["STORE_CHANGED","FLAG_OFF"]),na={prompt:{fields:["prompt","text"],kept:o((e,t)=>e.text===t.text,"kept")},models:{fields:["models"],kept:o((e,t)=>JSON.stringify(e.models)===JSON.
stringify(t.models),"kept")},effort:{fields:["effort"],kept:o((e,t)=>e.effort===t.effort,"kept")}},Tv=o(e=>Object.keys(na).find(t=>na[t].fields.includes(e)),"groupOf"),AN={prompt:null,text:"",models:[],
effort:"high"},Wu=new Map;function SN(e,t){let n=new Set,r=new Set,s={...AN,...t},i=null,l={...s,problem:i,taken:0,alone:0},c=null,d=o(()=>{},"reread"),p=!1,u=!1,h=!1,f=0,b=0,g=0,x=0,y=null,S=o(()=>{l=
{...s,problem:i,taken:b,alone:g},n.forEach(v=>v())},"show"),w=o(v=>{let C=JSON.stringify(s.models);for(let[M,{fields:P}]of Object.entries(na))r.has(M)||(s={...s,...Object.fromEntries(P.filter(K=>K in v).
map(K=>[K,v[K]]))});b+=JSON.stringify(s.models)===C?0:1},"refresh");async function E(){if(u){h=!0;return}if(p||!c||!r.size)return;let v=[...r],C=Object.fromEntries(v.flatMap(K=>na[K].fields.map(A=>[A,
s[A]]))),M=[];r.clear(),u=!0,h=!1;try{let K=await c(Lm,{store:e,...C});if(K?.ok){i=null,M=v.filter(_=>!na[_].kept(K.setup,C));let A=b;w(Object.fromEntries(Object.entries(K.setup).filter(([_])=>!v.includes(
Tv(_))))),g=b===A?g:Date.now()}else M=v,kN.has(K?.code)?(p=!0,d()):i=K?.error||"The benchmark could not be saved.";S()}catch{M=v}finally{u=!1,x=Date.now()}let P=r.size>0||h;M.forEach(K=>r.add(K)),P&&E()}
o(E,"send");let k=o(()=>{clearTimeout(y),y=setTimeout(()=>{E()},vN)},"later");return{get:o(()=>l,"get"),listen:o(v=>(n.add(v),()=>n.delete(v)),"listen"),change:o(v=>{f+="prompt"in v?1:0,Object.keys(v).
forEach(C=>r.add(Tv(C))),s={...s,...v},S(),k()},"change"),choices:o(()=>f,"choices"),flush:o(()=>{clearTimeout(y),E()},"flush"),reach:o((v,C)=>{c=v,d=C},"reach"),answered:o((v,C)=>{p=!1,!u&&C>x&&(w(v),
S()),r.size&&k()},"answered")}}o(SN,"makeDraft");function _v(e,t){let n=JSON.stringify([e,t.store]);return Wu.has(n)||Wu.set(n,SN(t.store,t.setup)),Wu.get(n)}o(_v,"draftFor");function ra({on:e,disabled:t,onClick:n,children:r}){return m("button",{"aria-checked":e,disabled:t,onClick:n,role:"menuitemradio",type:"button",children:[a("span",{className:"cs-bm-tick",children:e?a(
F,{name:"check",size:13}):null},"tick"),r]})}o(ra,"MenuChoice");var qu="[role^=menuitem]";function Uc(){let[e,t]=N(!1),n=G(null),r=G(0),s=o(()=>{t(!1),n.current?.querySelector("button")?.focus()},"close");return I(()=>{if(!e)return;let l=n.current,c=o(u=>{l.contains(
u.target)||t(!1)},"away"),d=o(u=>{u.relatedTarget&&!l.contains(u.relatedTarget)&&t(!1)},"left"),p=o(u=>{u.key==="Escape"&&(u.stopPropagation(),s())},"escape");return(l.querySelector("[aria-checked=tru\
e]")??l.querySelector(qu))?.focus(),window.addEventListener("pointerdown",c,!0),window.addEventListener("keydown",p,!0),l.addEventListener("focusout",d),()=>{r.current+=1,window.removeEventListener("p\
ointerdown",c,!0),window.removeEventListener("keydown",p,!0),l.removeEventListener("focusout",d)}},[e]),{open:e,root:n,toggle:o(()=>t(!e),"toggle"),close:s,opening:o(()=>{let l=r.current;return()=>r.current===
l},"opening")}}o(Uc,"usePop");var Wc=o(e=>e.target.matches(qu)?xl(e,e.currentTarget,qu):null,"menuKeys");function Iv({effort:e,onChange:t}){let n=Uc(),r=Nr.find(([i])=>i===e)?.[1]??e,s=o(i=>{n.close(),t(i)},"choose");return m("span",{className:"cs-bm-pop",ref:n.root,children:[m("button",{"aria-expanded":n.
open,"aria-haspopup":"menu","aria-label":`Effort: ${r}`,className:"cs-bm-pill",onClick:n.toggle,type:"button",children:[a("span",{children:e==="none"?"Effort off":`${r} effort`}),a(F,{name:"chevron-do\
wn",size:12})]}),n.open?a("div",{className:"cs-bm-menu up",onKeyDown:Wc,role:"menu",children:Nr.map(([i,l])=>a(ra,{on:i===e,onClick:o(()=>s(i),"onClick"),children:l},i))}):null]})}o(Iv,"EffortMenu");function Dv({ctx:e,catalog:t,models:n,full:r,settingsHere:s,onToggle:i}){let[l,c]=hl(e),d=G(null),{providers:p}=t,u=ue(()=>Mr(p),[p]),h=ue(()=>new Set(n.map(b=>Tr(b.provider,b.model))),[n]),f=gl(p,l);
return a("div",{"aria-label":"Add models",className:"cs-bm-panel",role:"group",children:a(bl,{browse:f,failed:t.failed,full:r,known:t.known,many:!0,marks:u,onChoose:o(b=>i({provider:b.provider,model:b.
model}),"onChoose"),onConnect:s?ki(()=>{}):null,onStar:c,picked:o(b=>h.has(Tr(b.provider,b.model)),"picked"),providers:p,search:d,stars:l,starredEmpty:"No starred models."})})}o(Dv,"ModelPanel");var EN=80;function qc({what:e,items:t,chosen:n,savable:r,changed:s,busy:i,problem:l,off:c=!1,onChoose:d,onSave:p,onDelete:u,onClosed:h}){let f=Uc(),[b,g]=N(null),x=`${e[0].toUpperCase()}${e.slice(1)}`,
y=`Unsaved ${e}`,S=i||c;I(()=>{f.open||(g(null),h())},[f.open]);let w=o(async M=>{let P=f.opening(),K=await M;P()?K&&f.close():h()},"answered"),E=o((M,P)=>{w(p(M,P))},"save"),k=o(M=>{f.close(),d(M)},"\
choose"),v=o((M,P,K)=>m("button",{disabled:P,onClick:K,role:"menuitem",type:"button",children:[a("span",{className:"cs-bm-tick"},"tick"),M]},M),"action"),C=b===null?[n?v("Save changes",S||!r||!s,()=>E(
n.name,n.id)):null,v("Save as new",S||!r,()=>g("")),n?v("Delete",S,()=>{w(u())}):null]:m("div",{className:"cs-bm-naming",children:[a("input",{"aria-label":`${x} name`,autoFocus:!0,maxLength:EN,onChange:o(
M=>g(M.target.value),"onChange"),onKeyDown:o(M=>{M.key==="Enter"&&b.trim()&&!S&&E(b,null)},"onKeyDown"),placeholder:`${x} name`,value:b}),a(U,{disabled:S||!b.trim(),onClick:o(()=>E(b,null),"onClick"),
size:"sm",children:"Save"})]},"naming");return m("span",{className:"cs-bm-pop",ref:f.root,children:[m("button",{"aria-expanded":f.open,"aria-haspopup":"menu","aria-label":`Saved ${e}: ${n?.name??y}`,className:"\
cs-bm-name",disabled:c,onClick:f.toggle,type:"button",children:[a("span",{children:n?.name??y}),a(F,{name:"chevron-down",size:12})]}),f.open?m("div",{className:"cs-bm-menu",onKeyDown:Wc,role:"menu",children:[
m("div",{className:"cs-bm-choices",children:[...t.map(M=>a(ra,{disabled:S,on:M.id===n?.id,onClick:o(()=>k(M.id),"onClick"),children:M.name},M.id)),a(ra,{disabled:S,on:!n,onClick:o(()=>k(null),"onClick"),
children:y},"none")]},"choices"),a("hr",{},"rule"),C,l?a("p",{className:"cs-bm-note",role:"alert",children:l},"problem"):null]}):null]})}o(qc,"SavedMenu");var Ov=24,KN=6,Lv=o(()=>a("span",{"aria-label":"Not available",className:"cs-bm-chip-mark",role:"img",title:"Not available",children:a(F,{name:"warning",size:12})}),"NotAvailable"),Gv=o((e,t)=>e.length===
t.length&&e.every((n,r)=>n.provider===t[r].provider&&n.model===t[r].model),"sameModels");function CN({pair:e,mark:t,provider:n,missing:r,onRemove:s}){let{name:i}=it(e.model);return m("span",{className:`\
cs-bm-chip${r?" missing":""}`,title:`${e.model} · ${n?.name??e.provider}`,children:[r?a(Lv,{}):a(Ht,{className:"cs-bm-chip-mark",letters:t,slug:e.provider}),a("span",{className:"cs-bm-chip-name",children:i}),
a("button",{"aria-label":`Remove ${i}`,onClick:s,title:"Remove",type:"button",children:a(F,{name:"close",size:11})})]})}o(CN,"ModelChip");function Fv({ctx:e,target:t,state:n,kept:r,draft:s,catalog:i,call:l,
reread:c,show:d}){let p=n.lineups??[],{models:u}=s,h=Lt({call:l,store:n.store,reread:c}),[f,b]=N(!1),g=G(null),[x,y]=N(null),S=n.lineups!==null&&n.asked>=s.alone,w=S?p.find(A=>x?A.id===x.id:Gv(A.models,
u))??null:null;I(()=>{y(null),n.asked<s.alone&&c()},[s.taken]);let E=ue(()=>Mr(i.providers),[i.providers]),k=o(A=>{let _=u.filter(R=>R.provider!==A.provider||R.model!==A.model);(_.length<u.length||u.length<
Ov)&&(y({id:w?.id??null}),r.change({models:_.length<u.length?_:[...u,A]}))},"toggle"),v=o(async(A,_)=>{let R=await h.ask(Mm,{id:_,name:A,models:u});return R&&(d({lineups:R.lineups}),y({id:R.lineup})),
!!R},"save"),C=o(async()=>{let A=await h.ask(Rm,{id:w.id});return A&&(d({lineups:A.lineups}),y({id:null})),!!A},"remove"),M=o(A=>{let _=p.find(R=>R.id===A);y({id:_?.id??null}),_&&r.change({models:_.models})},
"choose"),P=o(A=>E.get(A.provider)??A.provider.slice(0,1).toUpperCase(),"mark"),K=o(A=>`${A.provider}:${A.model}`,"id");return[m("button",{"aria-haspopup":"dialog",className:"cs-bm-pill",onClick:o(()=>b(
!0),"onClick"),ref:g,type:"button",children:[u.length?a("span",{"aria-hidden":!0,className:"cs-bm-marks",children:u.slice(0,KN).map(A=>a("i",{children:a(Ht,{className:"cs-bm-chip-mark",letters:P(A),slug:A.
provider})},K(A)))},"marks"):null,u.every(i.available)?null:a(Lv,{},"missing"),a("span",{children:u.length?`${u.length} ${u.length===1?"model":"models"}`:"Add models"},"count"),a(F,{name:"chevron-down",
size:12},"more")]},"pill"),a(yt,{open:f,onOpenChange:b,children:f?m(wt,{className:"cs-bm-sheet",onCloseAutoFocus:o(A=>{A.preventDefault(),g.current?.focus()},"onCloseAutoFocus"),showCloseButton:!1,children:[
a(dt,{children:a(pt,{children:"Models"})}),m("div",{className:"cs-bm-foot",children:[a(qc,{busy:h.busy,changed:w?!Gv(w.models,u):!0,chosen:w,items:p,off:!S,onChoose:M,onClosed:h.forget,onDelete:C,onSave:v,
problem:h.problem,savable:u.length>0,what:"lineup"}),a("span",{className:"cs-bm-grow"}),a(U,{onClick:o(()=>b(!1),"onClick"),size:"sm",variant:"outline",children:"Done"})]}),a("div",{"aria-label":"Line\
up",className:"cs-bm-chips",role:"group",children:u.map(A=>a(CN,{mark:P(A),missing:!i.available(A),onRemove:o(()=>k(A),"onRemove"),pair:A,provider:i.providers.find(_=>_.slug===A.provider)},K(A)))}),a(
Dv,{catalog:i,ctx:e,full:u.length>=Ov,models:u,onToggle:k,settingsHere:t.here})]}):null},"sheet")]}o(Fv,"ModelsBox");var NN=8e3;function jv({state:e,kept:t,draft:n,call:r,reread:s,show:i}){let{prompts:l}=e,c=Lt({call:r,store:e.store,reread:s}),d=l.find(f=>f.id===n.prompt)??null,p=o(async(f,b)=>{let g=t.choices(),x=await c.
ask(_m,{id:b,name:f,text:n.text});return x&&(i({prompts:x.prompts}),t.choices()===g&&t.change({prompt:x.prompt})),!!x},"save"),u=o(async()=>{let{id:f}=d,b=await c.ask(Tm,{id:f});return b&&(i({prompts:b.
prompts}),t.get().prompt===f&&t.change({prompt:null})),!!b},"remove"),h=o(f=>{let b=l.find(g=>g.id===f);t.change(b?{prompt:b.id,text:b.text}:{prompt:null})},"choose");return m("div",{className:"cs-bm-\
prompt",children:[a(qc,{busy:c.busy,changed:d?.text!==n.text,chosen:d,items:l,onChoose:h,onClosed:c.forget,onDelete:u,onSave:p,problem:c.problem,savable:!!n.text.trim(),what:"prompt"}),a("textarea",{"\
aria-label":"Prompt",maxLength:NN,onChange:o(f=>t.change({text:f.target.value}),"onChange"),placeholder:"Describe the game to make",value:n.text})]})}o(jv,"PromptBox");function zv({state:e,draft:t,change:n,runs:r}){let s=e.prompts.find(l=>l.id===t.prompt&&l.text===t.text),i=o(async()=>{let l={text:t.text,models:t.models,effort:t.effort},c=await n.ask(ba,{request:r.requestFor(
JSON.stringify(l)),prompt:{name:s?.name??null,text:t.text},models:t.models,effort:t.effort});c?r.started(c.batch):r.refresh()},"run");return m(U,{disabled:n.busy||r.running||!r.ready||!t.text.trim()||
!t.models.length,onClick:i,children:[a(F,{name:"play",size:13}),"Run"]})}o(zv,"RunBox");function Uv({ctx:e,target:t,state:n,reread:r,show:s,runs:i}){let l=_v(t.key,n),c=se(l),d=zc(t),p=Lt({call:t.call,reread:r,store:n.store});return I(()=>l.reach(t.call,r)),I(()=>l.answered(n.setup,n.asked),
[l,n.setup,n.asked]),I(()=>()=>l.flush(),[l]),[m("div",{className:"cs-bm-box",children:[a(jv,{call:t.call,draft:c,kept:l,reread:r,show:s,state:n},"prompt"),m("div",{className:"cs-bm-foot",children:[a(
Fv,{call:t.call,catalog:d,ctx:e,draft:c,kept:l,reread:r,show:s,state:n,target:t},"models"),a(Iv,{effort:c.effort,onChange:o(u=>l.change({effort:u}),"onChange")},"effort"),a("span",{className:"cs-bm-gr\
ow"},"grow"),a(zv,{change:p,draft:c,runs:i,state:n},"run")]},"foot")]},"box"),c.problem?a("p",{className:"cs-bm-note",role:"alert",children:c.problem},"unsaved"):null,p.problem?a("p",{className:"cs-bm\
-note",role:"alert",children:p.problem},"refused"):null]}o(Uv,"Setup");function Wv(){let e=Me(),t=mt(),n=t?.route??null,r=n?.connectionId??e.connectionId;return{here:!!t&&!n,connection:r,key:JSON.stringify([r,!!t]),call:o(async(s,i={})=>{if(!t)throw new gn;if(Me()!==e)throw new Error(
"The connection changed.");return n?D.requestProfile(n,s,i):D.request(s,i)},"call")}}o(Wv,"benchmarkTarget");var qv=2e3,$c="plugin.hermretro.benchmark";function $v({target:e,store:t,open:n}){let r=Ke({queryKey:[W,"benchmarkRuns",e.key,t],queryFn:o(()=>e.call(Gm,{store:t}),"queryFn"),refetchInterval:o(p=>p.state.
data?.batches?.some(u=>u.state==="running")?qv:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),s=Ke({enabled:!!n,queryKey:[W,"benchmarkRun",e.key,t,n],queryFn:o(()=>e.call(Dm,{store:t,batch:n}),
"queryFn"),refetchInterval:o(p=>p.state.data?.batch?.state==="running"?qv:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),i=r.refetch,l=s.refetch,c=o(()=>{i(),n&&l()},"refresh");I(()=>typeof D.
onEvent=="function"?D.onEvent($c,c):void 0,[i,l,n]);let d=s.data?.batch?.state;return I(()=>{d&&d!=="running"&&i()},[d,i]),{history:r,batch:s,refresh:c}}o($v,"useWatch");var BN=o(()=>no().replaceAll("-","").slice(0,16),"requestId");function RN({shell:e,target:t,state:n,reread:r,show:s,head:i}){let[l,c]=N(void 0),[d,p]=N(null),[u,h]=N(null),[f,b]=N(!1),[g,x]=N({}),y=G(
null),[S]=N(()=>Date.now()),w=zc(t),E=ue(()=>Mr(w.providers),[w.providers]),{history:k,batch:v,refresh:C}=$v({target:t,store:n.store,open:l?.batch??null}),M=k.data?.ok?k.data.batches:null,P=M?.find($=>$.
state==="running")??null,K=!!M&&k.dataUpdatedAt>=S;I(()=>{l===void 0&&K&&c(P?{batch:P.id}:null)},[l,K,P]);let A=l&&v.data?.ok&&v.data.batch.id===l.batch?v.data.batch:null,_=A&&l.run?A.runs.find($=>$.folder===
l.run):null,R={catalog:w,marks:E,store:n.store,target:t},T=o($=>(y.current?.asked!==$&&(y.current={asked:$,request:BN()}),y.current.request),"requestFor"),B=o($=>{y.current=null,C(),c({batch:$.id})},"\
started"),O=o($=>{c(null),h($)},"compare"),L=o($=>{c(q=>q&&$.includes(q.batch)?null:q),p(q=>q&&$.includes(q.batch)?null:q),h(q=>q?.some(le=>$.includes(le))?null:q)},"close"),z=o($=>{C(),L($)},"left");
I(()=>typeof D.onEvent=="function"?D.onEvent($c,$=>$?.payload?.deleted&&L($.payload.batches??[$.payload.batch])):void 0,[]),I(()=>{M&&!M.length&&b(!1)},[M]);let H=ue(()=>Oc(A?.runs??[],w),[A,w]),X=f?"\
All batches":"Benchmark",V=d&&A?.id===d.batch?A.runs.find($=>$.folder===d.run):null,Q=o($=>{av(()=>p(null)),p({batch:A.id,run:$})},"onPlay");if(V)return a(lv,{...R,back:_?H.get(_.folder):Tt(A),batch:A,
ctx:e.ctx,onBack:o(()=>p(null),"onBack"),run:V},`play ${V.folder}`);if(_)return a(Pv,{...R,batch:A,label:H.get(_.folder),onBack:o(()=>c({batch:A.id}),"onBack"),onPlay:Q,refresh:C,reread:r,run:_},"run");
if(A)return a(hv,{...R,again:{off:!!P,requestFor:T,started:B},arranged:g.batch===A.id?g:{},back:X,batch:A,ctx:e.ctx,labels:H,onArrange:o($=>x(q=>({...q.batch===A.id?q:{},...$,batch:A.id})),"onArrange"),
onBack:o(()=>c(null),"onBack"),onDeleted:z,onPlay:Q,onRun:o($=>c({batch:A.id,run:$}),"onRun"),refresh:C,reread:r},"batch");if(u&&!l)return a(yv,{...R,ids:u,onBack:o(()=>h(null),"onBack")},"compare");if(l){
let $=v.data?.error||v.error?.message;return $?[a("div",{className:"cs-bm-top",children:a(U,{onClick:o(()=>c(null),"onClick"),size:"sm",variant:"ghost",children:`‹ ${X}`})},"top"),a("p",{className:"\
cs-bm-note",role:"alert",children:$},"note")]:[i,a(He,{quiet:!0,children:"Reading the batch…"},"wait")]}return f&&M?.length?a(ov,{batches:M,onBack:o(()=>b(!1),"onBack"),onCompare:O,onDeleted:z,onOpen:o(
$=>c({batch:$}),"onOpen"),reread:r,store:n.store,target:t},"all"):m("div",{className:"cs-bm-setup",children:[a($o,{id:"platformer"},"level"),i,a(Uv,{ctx:e.ctx,target:t,state:n,reread:r,show:s,runs:{ready:K,
running:!!P,requestFor:T,started:B,refresh:C}},"setup"),M?.length?a(iv,{batches:M,onAll:o(()=>b(!0),"onAll"),onOpen:o($=>c({batch:$}),"onOpen"),store:n.store,target:t},"shelf"):null]})}o(RN,"Views");var $u=o(
e=>a("div",{className:"cs-bm",children:e}),"page");function Hv({shell:e}){let t=Le(),n=Wv(),r=[W,"benchmark",n.key],s=Ke({queryKey:r,queryFn:o(async()=>{let c=Date.now();return{...await n.call(Sm),asked:c}},
"queryFn"),refetchOnWindowFocus:!1,retry:1}),i=a("h2",{className:"cs-word cs-title cs-bm-title",children:"Benchmark"},"head"),l=s.refetch;if(I(()=>typeof D.onEvent=="function"?D.onEvent($c,c=>c?.payload?.
reset&&void l()):void 0,[l]),s.data?.ok){let c=s.data.store;return $u(a(RN,{head:i,shell:e,target:n,state:s.data,reread:o(()=>{s.refetch()},"reread"),show:o(d=>t.setQueryData(r,p=>p?.ok&&p.store===c?{
...p,...d}:p),"show")},`${n.key} ${s.data.store}`))}return s.data||s.isError?$u([i,a("p",{className:"cs-bm-note",role:"alert",children:s.data?.error||s.error?.message||"The benchmark could not be read\
."},"note")]):$u([i,a(He,{quiet:!0,children:"Reading your prompts…"},"wait")])}o(Hv,"Benchmark");var Yv=`.cs-bm{--cs-bm-foot: 36px;--cs-bm-page: var(--cs-at-bg, var(--ui-bg-editor));--cs-bm-soft: color-mix(in srgb, var(--ui-text-primary) 6%, transparent);display:flex;flex:1;flex-direction:column;\
gap:28px;
min-height:calc(100svh - 130px);padding:26px clamp(16px,3.5cqi,64px) var(--cs-bm-foot)}.cs-bm-bar{align-items:center;display:flex;flex-wrap:wrap;gap:8px}.cs-bm-grow{flex:1}.cs-bm-note{color:var(--ui-t\
ext-secondary);
font-size:13px;margin:0}.cs-bm-label{color:var(--ui-text-tertiary);font:700 11px/1 ${ee};letter-spacing:.1em;margin:0;text-transform:uppercase}.cs-bm-effort{background:var(--ui-bg-quaternary);border-r\
adius:7px;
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
.cs-bm-panel{border:1px solid var(--ui-stroke-tertiary);border-radius:10px;display:flex;height:320px;min-height:0;overflow:hidden}.cs-bm-state{color:var(--ui-text-tertiary);font:700 11px/1 ${ee};lette\
r-spacing:.06em;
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
font-weight:600}.cs-bm-tools thead td{border-top:0}.cs-bm-tools tbody th{font:12px ${ee}}.cs-bm-tools td{color:var(--ui-text-primary);font:12px ${ee};text-align:right}.cs-bm-play{display:flex;flex-dir\
ection:column;
gap:14px}.cs-bm-bar{align-items:center;display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}.cs-bm-stars{display:flex;flex-direction:column;gap:6px}.cs-bm-stars [role=radiogroup]{display:inline-flex;gap\
:1px}
.cs-bm-stars button{appearance:none;background:transparent;border:0;border-radius:4px;color:var(--ui-stroke-secondary);cursor:pointer;font-size:17px;line-height:1;padding:2px}.cs-bm-stars button.on{co\
lor:var(--ui-accent)}
.cs-bm-stars button:hover:not(:disabled){color:var(--ui-text-primary)}.cs-bm-stars button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:1px}.cs-bm-steps{display:flex;flex-direction:c\
olumn;
gap:10px;min-width:0}.cs-bm-steps ol{display:flex;flex-direction:column;list-style:none;margin:0;padding:0}.cs-bm-steps li{align-items:baseline;border-top:1px solid var(--ui-stroke-tertiary);color:var\
(--ui-text-primary);
display:flex;font-size:12.5px;gap:12px;padding:5px 0}.cs-bm-steps time{color:var(--ui-text-tertiary);flex:none;font:12px ${ee};min-width:52px;text-align:right}.cs-bm-steps small{color:var(--ui-text-te\
rtiary);
font:12px ${ee}}.cs-bm-steps small.bad{color:var(--ui-red)}`;var Qv=`.cs-bm-lead{display:flex;flex-direction:column;gap:12px}.cs-bm-lead .cs-bm-top{gap:10px}.cs-bm-named{align-items:center;display:flex;flex:1 1 0;gap:10px;min-width:min(100%,320px)}.cs-bm-named>\
*{flex:none}
.cs-bm-named .cs-title{flex:0 1 auto;margin:0 4px 0 2px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-actions{align-items:center;display:flex;flex-wrap:wrap;gap:10px;mar\
gin-left:auto}
.cs-bm-asked{align-items:center;border-block:1px solid var(--ui-stroke-tertiary);display:flex;gap:28px;justify-content:space-between;padding:12px 2px}.cs-bm-asked p{-webkit-box-orient:vertical;-webkit\
-line-clamp:3;
color:var(--ui-text-secondary);display:-webkit-box;font-size:13.5px;line-height:1.5;margin:0;max-width:68ch;overflow:hidden;white-space:pre-line}.cs-bm-asked dl{display:flex;flex:none;gap:28px;margin:\
0}
.cs-bm-asked dt{color:var(--ui-text-tertiary);font-size:11px}.cs-bm-asked dd{color:var(--ui-text-primary);font:600 14px/1.3 ${ee};margin:3px 0 0;white-space:nowrap}.cs-bm-wins{display:grid;gap:12px;
grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}.cs-bm-wins>div{align-content:center;background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;column-ga\
p:14px;
display:grid;grid-template-columns:44px minmax(0,1fr) auto;padding:12px 16px 12px 12px}.cs-bm-wins .cs-cart{grid-row:span 2}.cs-bm-wins small{color:var(--ui-text-tertiary);font-size:11.5px;grid-column\
:2}
.cs-bm-wins b{color:var(--ui-text-primary);font-size:14.5px;font-weight:700;grid-column:2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-wins span{align-self:center;color:var(--ui-te\
xt-primary);
font:600 20px/1 ${ee};grid-column:3;grid-row:1 / span 2;letter-spacing:-.02em}.cs-bm-board{background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;overflow-x:a\
uto}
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
.cs-bm-measure{display:flex;flex-direction:column;gap:5px;min-width:0}.cs-bm-measure b{color:var(--ui-text-primary);font:600 13px/1 ${ee}}.cs-bm-measure i{background:color-mix(in srgb,var(--ui-text-pr\
imary)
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
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-bm-kinds td span{border-radius:5px;color:var(--ui-text-primary);display:block;font:12px ${ee};min-height:24px;padding:5px 9px}.cs-bm-kind-tool\

code{color:var(--ui-text-tertiary);font:11.5px ${ee};padding-left:18px}.cs-bm-kind-tool td span{color:var(--ui-text-secondary);min-height:0;padding-block:2px}@container (max-width: 760px){.cs-bm-asked\
{
align-items:stretch;flex-direction:column;gap:12px}.cs-bm-asked dl{flex-wrap:wrap;gap:12px 28px}}`;var Vv=`.cs-bm-one{display:flex;flex-direction:column;gap:16px;height:max(360px,calc(100svh - 152px))}.cs-bm-hero{align-items:center;display:grid;flex:none;gap:22px;grid-template-columns:78px minmax(1\
80px,1fr)
auto}.cs-bm-who{align-items:flex-start;display:flex;flex-direction:column;gap:5px;min-width:0}.cs-bm-who .cs-bm-model{font-size:19px;margin:0}.cs-bm-who .cs-bm-bar{margin-top:4px}.cs-bm-standing{align\
-items:center;
display:flex;flex-wrap:wrap;gap:4px 8px}.cs-bm-standing .cs-bm-state{font-family:inherit;font-size:12px;font-weight:600;letter-spacing:0;line-height:1.4;text-transform:none}.cs-bm-stats{display:flex;f\
lex-wrap:wrap;
row-gap:12px}.cs-bm-stats>div{border-left:1px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:5px;min-width:104px;padding:2px 20px}.cs-bm-stats b{color:var(--ui-text-primary);fo\
nt:600
24px/1 ${ee};letter-spacing:-.02em}.cs-bm-stats small{color:var(--ui-text-tertiary);font-size:11.5px}.cs-bm-stats .bad b{color:var(--ui-red)}.cs-bm-under{display:grid;flex:1 0 160px;gap:26px;grid-temp\
late-columns:minmax(0,1fr)
216px;min-height:0}.cs-bm-under>.cs-bm-steps{min-height:0;overflow-y:auto}.cs-bm-side{display:flex;flex-direction:column;gap:22px;grid-column:2;min-height:0;overflow-y:auto}.cs-bm-list{border-collapse\
:collapse;
font-size:12px;width:100%}.cs-bm-list caption{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;padding-bottom:6px;text-align:left}.cs-bm-list th{color:var(--ui-text-secondary);font-weigh\
t:400;
max-width:0;overflow:hidden;padding:3px 12px 3px 0;text-align:left;text-overflow:ellipsis;white-space:nowrap;width:100%}.cs-bm-list td{color:var(--ui-text-primary);font:12px ${ee};padding:3px 0;text-a\
lign:right;
white-space:nowrap}.cs-bm-chat{background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;display:flex;flex-direction:column;min-height:0;min-width:0;overflow:hid\
den}
.cs-bm-chat-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;flex:none;gap:10px;padding:8px 10px 8px 16px}.cs-bm-chat-head b{font-size:12.5px;font-weight:600}.cs-\
bm-chat-head
.cs-bm-effort{margin-left:auto}.cs-bm-partial{color:var(--ui-text-tertiary);font-size:11.5px}.cs-bm-chat-body{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:18px 20px 20px}.cs\
-bm-chat-body>
.cs-b-turn{margin:0 auto;max-width:54rem}.cs-bm-step{display:flex;flex-direction:column;min-width:0}.cs-bm-call{align-items:baseline;color:var(--ui-text-quaternary);display:flex;font:10.5px ${ee};gap:\
14px;
padding:10px 0 3px}.cs-bm-call b{color:var(--ui-text-secondary);font-weight:600}.cs-bm-io{background:color-mix(in srgb,var(--ui-text-primary) 4%,transparent);border-radius:6px;display:flex;flex-direct\
ion:column;
gap:6px;margin:1px 0 6px 22px;padding:8px 12px 9px}.cs-bm-io[data-state=failed]{background:color-mix(in srgb,var(--ui-red) 8%,transparent)}.cs-bm-io[data-state=running]{background:color-mix(in srgb,va\
r(--ui-accent)
9%,transparent)}.cs-bm-io-meta{align-items:baseline;color:var(--ui-text-quaternary);display:flex;flex-wrap:wrap;font:10.5px ${ee};gap:2px 14px}.cs-bm-io-meta code{color:var(--ui-text-secondary);font:i\
nherit}
.cs-bm-io-pair{display:grid;gap:0 12px;grid-template-columns:58px minmax(0,1fr)}.cs-bm-io-pair>span{color:var(--ui-text-quaternary);font-size:11px;line-height:18.4px}.cs-bm-code{color:var(--ui-text-se\
condary);
font:11.5px/1.6 ${ee};margin:0;overflow-wrap:anywhere;white-space:pre-wrap;-webkit-user-select:text;user-select:text}.cs-bm-code .k{color:var(--ui-text-primary)}.cs-bm-code .s{color:color-mix(in srgb,\
var(--ui-green)
72%,var(--ui-text-primary))}.cs-bm-code .n{color:var(--ui-accent)}.cs-bm-code.bad,.cs-bm-code.bad .s{color:color-mix(in srgb,var(--ui-red) 80%,var(--ui-text-primary))}.cs-bm-code.none{color:var(--ui-t\
ext-quaternary)}
.cs-bm-all{appearance:none;background:none;border:0;color:var(--ui-accent);cursor:pointer;font:inherit;font-size:11px;grid-column:2;justify-self:start;padding:2px 0 0}@container (max-width: 1000px){.c\
s-bm-hero{
grid-template-columns:78px minmax(0,1fr)}.cs-bm-stats{grid-column:1 / -1}.cs-bm-stats>div:first-child{border-left:0;padding-left:0}.cs-bm-under{gap:18px;grid-template-columns:minmax(0,1fr) 168px}}@con\
tainer (max-width:
640px){.cs-bm-under{flex-basis:288px;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(160px,1fr) auto}.cs-bm-side{flex-direction:row;flex-wrap:wrap;gap:16px 40px;grid-column:1;max-height:\
112px}
.cs-bm-side>*{flex:1 1 200px;width:auto}}`;var MN="96px",PN="-webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: color-mix(in srgb, var(--cs-bm-page) 62%, transparent);",TN="background: linea\
r-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-elevated);",Jv=`.cs-bm-setup{align-items:center;display:flex;flex:1;flex-direction:column;gap:28px}.cs-bm-setup>*{max-width:780p\
x;width:100%}.cs-bm-title{margin-top:18px;text-align:center;text-shadow:0 2px 0 color-mix(in
srgb,var(--cs-bm-page) 70%,black),0 0 18px var(--cs-bm-page),0 0 6px var(--cs-bm-page)}.cs-bm-box{${PN}border-radius:20px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direct\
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
height:26px;justify-content:center;width:26px}.cs-bm-marks i+i{margin-left:-7px}.cs-bm-marks .cs-bm-chip-mark{height:15px;min-width:15px}.cs-bm-menu{${TN}border:1px solid var(--ui-stroke-secondary);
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
.cs-bm-shelf{--cs-bm-cap: 40px;align-items:flex-end;display:flex;gap:40px;margin-bottom:calc(var(--cs-at-ground, ${MN}) - var(--cs-bm-cap) - var(--cs-bm-foot));margin-top:auto;max-width:100%;padding-t\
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
55%,transparent);border:2px dashed var(--ui-text-quaternary, var(--ui-text-tertiary));border-radius:6px;box-sizing:border-box;color:var(--ui-text-secondary);display:grid;font:700 18px ${ee};justify-co\
ntent:center;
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
.cs-bm-listed .cs-bm-strip{display:flex;flex-wrap:wrap;gap:5px;justify-content:flex-end}.cs-bm-listed .cs-cart{width:30px}.cs-bm-listed .cs-bm-state{font-weight:600;text-align:right}`;var Xv={id:"benchmark",label:"Benchmark",Page:Hv,pad:"flush",css:[Yv,Jv,Qv,Vv],flag:"benchmark"};var Hu=[c0,$0,Vw,Xv];var Zv=Object.freeze({benchmark:{hides:"the Benchmark page",setting:!0},custom_games:{hides:"nothing: when on, a new game is written in C",setting:!0}}),e1=o(e=>new Set(Array.isArray(e?.flags)?e.flags:
[]),"flagsOn");var _N=new Set(["id","label","Page","tabs","Badge","pad","BelowPlayer","OverPlayer","css","events","listens","slots","contributes","register","flag"]),IN=new Set(["id","label","Page","css","events","l\
istens","slots","contributes","flag"]),t1=/^[a-z][a-z0-9-]*$/,DN=/^[a-z][a-z0-9-]*\.[a-zA-Z][a-zA-Z0-9]*$/,Fs=o(e=>typeof e=="function","isFunction");function ON(e,t=Zv){let n=[],r=new Set,s={events:new Set,
slots:new Set},i=[];e.forEach((l,c)=>{let d=`page/pages/${l?.id??`<#${c}>`}/index.js`;if(!l||typeof l!="object"){n.push(`page/pages/index.js lists something that is not a page descriptor at position ${c+
1}`);return}(!t1.test(l.id??"")||r.has(l.id))&&n.push(`${d}: id must be a unique lowercase name, got ${JSON.stringify(l.id)}`);let p=Array.isArray(l.tabs)?l.tabs:[],u=l.flag!=null||!Fs(l.Page)&&p.length>
0&&p.every(f=>f?.flag!=null);c===0&&u&&n.push(`${d}: the first page cannot be hidden (no flag, and its own Page or a tab without a flag): a hidden page falls back to it`),r.add(l.id),i.push(...n1(l,d,
_N,n,t,u).map(f=>({...f,owner:l.id}))),!Fs(l.Page)&&!p.length&&n.push(`${d}: give the page a Page component, or tabs`);let h=new Set;for(let f of p){let b=`${d} (tab ${f?.id})`;(!t1.test(f?.id??"")||h.
has(f.id))&&n.push(`${b}: tab id must be a unique lowercase name within the page`),Fs(f?.Page)||n.push(`${b}: a tab needs a Page component`),h.add(f?.id),i.push(...n1(f??{},b,IN,n,t,u||f?.flag!=null).
map(g=>({...g,owner:l.id})))}});for(let{kind:l,name:c,where:d,owner:p}of i.filter(u=>u.kind==="events"||u.kind==="slots"))!DN.test(c)||!c.startsWith(`${p}.`)?n.push(`${d}: ${l} "${c}" must be named "${p}\
.<name>" (the owning page's id, a dot, a camelCase name)`):s[l].has(c)&&n.push(`${d}: ${l} "${c}" is declared twice; one page owns each name`),s[l].add(c);for(let{kind:l,name:c,where:d,value:p}of i)l===
"listens"&&!s.events.has(c)?n.push(`${d}: listens to "${c}", which no page declares in events`):l==="listens"&&!Fs(p)?n.push(`${d}: listens["${c}"] must be a function (payload, ctx) => ...`):l==="cont\
ributes"&&!s.slots.has(c)?n.push(`${d}: contributes to "${c}", which no page declares in slots`):l==="contributes"&&!(Array.isArray(p)&&p.length&&p.every(Fs))&&n.push(`${d}: contributes["${c}"] must b\
e a list of components`);return n}o(ON,"pageProblems");function n1(e,t,n,r,s,i){for(let c of Object.keys(e))n.has(c)||r.push(`${t}: unknown field "${c}" (known: ${[...n].join(", ")})`);(typeof e.label!=
"string"||!e.label)&&r.push(`${t}: label must be the text its nav segment or tab shows`);for(let c of["Badge","BelowPlayer","OverPlayer","register"])e[c]!=null&&!Fs(e[c])&&r.push(`${t}: ${c} must be a\
 function`);if(e.flag!=null&&(typeof e.flag!="string"||!Object.hasOwn(s,e.flag))&&r.push(`${t}: flag ${JSON.stringify(e.flag)} is not in app/flags.js (known: ${Object.keys(s).join(", ")||"none"})`),i)
for(let c of["listens","contributes","register"].filter(d=>e[d]!=null))r.push(`${t}: a page or tab flags can hide cannot have ${c}: it would run for users who cannot see it. FIX: add it when the flag \
ships`);e.css!=null&&!(Array.isArray(e.css)&&e.css.every(c=>typeof c=="string"))&&r.push(`${t}: css must be a list of stylesheet strings`);let l=[];for(let c of["events","slots","listens","contributes"])
for(let[d,p]of Object.entries(e[c]??{}))(c==="events"||c==="slots")&&(typeof p!="string"||!p)&&r.push(`${t}: ${c}["${d}"] needs a one-line description (what it is, the payload or props)`),l.push({kind:c,
name:d,value:p,where:t});return l}o(n1,"describe");function GN(e,{events:t,slots:n}){let r=ON(e);if(r.length)throw new Error(`the page registry has problems:
  ${r.join(`
  `)}
FIX: see .agents/skills/hermretro-dev-page/references/adding.md#adding-to-the-page`);let s=e.flatMap(i=>[{owner:i.id,item:i},...(i.tabs??[]).map(l=>({owner:i.id,item:l}))]);for(let{owner:i,item:l}of s)
Object.entries(l.events??{}).forEach(([c,d])=>t.declare(c,i,d)),Object.entries(l.slots??{}).forEach(([c,d])=>n.declare(c,i,d));for(let{owner:i,item:l}of s)Object.entries(l.contributes??{}).forEach(([c,
d])=>d.forEach(p=>n.fill(c,p,i)));return{pages:e,listeners:s.flatMap(({owner:i,item:l})=>Object.entries(l.listens??{}).map(([c,d])=>({name:c,fn:d,owner:i}))),registers:e.filter(i=>i.register).map(i=>i.
register)}}o(GN,"wirePages");var Yu=GN(Hu,{events:Qs,slots:Md});jw(Hu);var r1=Yu.pages,o1=o(e=>r1.find(t=>t.id===e)??null,"pageById");function s1(e,t=r1){let n=o(r=>r.flag==null||e.has(r.flag),"shown");
return t.filter(n).flatMap(r=>{let s=r.tabs?.filter(n);return!s||s.length===r.tabs.length?[r]:s.length||r.Page?[{...r,tabs:s}]:[]})}o(s1,"visiblePages");var LN=hn();function i1(e){let t=LN(e);for(let n of Yu.
registers)n(e);for(let{name:n,fn:r}of Yu.listeners)t.add(Qs.on(n,s=>{t.active()&&r(s,e)}))}o(i1,"startPages");var Hc=`.cs-rst-page{display:flex;flex-direction:column;gap:8px}.cs-rst-head{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;letter-spacing:.06em;margin:8px 0 0;text-transform:uppercase\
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
.cs-rst-cols{grid-template-columns:1fr}.cs-rst-part>:last-child{width:120px}}`;var Io=[{id:"games",label:"Games"},{id:"benchmark",label:"Benchmark"},{id:"history",label:"Build history"},{id:"chats",label:"Studio chats"},{id:"profile",label:"Studio profile"},{id:"settings",label:"\
Plugin settings"},{id:"toolchain",label:"Toolchain & engine"},{id:"logs",label:"Logs & captures"}],FN=["games","benchmark"],Yc=Object.fromEntries(Io.map(e=>[e.id,FN.includes(e.id)?"keep":"delete"])),Xu=o(
e=>Io.filter(t=>t.id!=="benchmark"||e?.benchmark?.bytes>0),"offeredParts");function sa(e){return e?.route?.connectionId||D.activeConnectionId?.()||"local"}o(sa,"connectionOf");function Zu(){try{return D.
state.profile?.get?.()??null}catch{return null}}o(Zu,"appProfile");var oa="resetDone",Vu=["history","logs","games","benchmark","chats","settings","toolchain"],jN=6e5,Ju=o(e=>Io.find(t=>t.id===e)?.label??
e,"label");function a1(e,t={},n=Io){let r={...e},s={};for(let{id:c}of Io)n.some(d=>d.id===c)||(r[c]="keep");for(let[c,d]of Object.entries(t))d&&(r[c]="keep",s[c]=d);let i=o((c,d,p)=>{r[c]==="delete"&&
!s[d]&&(r[d]="delete",s[d]=p)},"takes");i("profile","chats","Deleted with the studio profile"),i("profile","settings","Deleted with the studio profile"),i("profile","history","Deleted with the studio \
profile"),i("games","history","Deleted with Games");let l={};return r.games==="delete"&&r.logs!=="delete"&&!s.logs&&(l.logs="Game captures go with Games"),r.chats==="delete"&&r.history!=="delete"&&!s.
history&&(l.history="Numbered builds go with the chats"),{choices:r,forced:s,notes:l}}o(a1,"settleChoices");function em(e){let t=o(n=>e[n]==="delete"&&!(n==="chats"&&e.profile==="delete"),"deleted");return[
{id:"stop",label:"Stopping the studio"},...Vu.filter(t).map(n=>({id:n,label:Ju(n)})),...t("profile")?[{id:"profile",label:Ju("profile")}]:[],{id:"update",label:"Updating hermretro"}]}o(em,"resetSteps");
async function zN(e,t){if(typeof D.deleteProfile!="function")throw new Error("This Hermes cannot delete a profile from a plugin. Update Hermes, then try again.");await D.deleteProfile(e.route??Be),pf(
t,e.route)}o(zN,"deleteStudioProfile");async function Qu(e,t,n={}){let r=await Qt(e,sf,{part:t,...n},jN);if(!r?.ok)throw Object.assign(new Error(r?.error||`${Ju(t)} could not be deleted.`),{removed:Number(
r?.removed_bytes)||0,partly:!!r?.partly});return Number(r.removed_bytes)||0}o(Qu,"backendPart");function l1(e){let t=Ue(e,oa);return t&&typeof t=="object"?t:null}o(l1,"pendingReset");function tm(e){ve(
e,oa,null)}o(tm,"forgetReset");function UN(e,t){return!e.profile||e.profile===t.profile&&e.connectionId===sa(t)}o(UN,"sameInstall");async function c1({ctx:e,choices:t,here:n,ambient:r,target:s,studio:i,
install:l,version:c,parts:d,onStep:p=o(()=>{},"onStep")}){let u=Me(),h=em(t),f=new Set,b=o(()=>Xu(d).filter(y=>!f.has(y.id)).map(y=>y.label),"kept"),g={deleted:0,kept:b(),failed:null,update:null,from:c,
here:n,ambient:r,install:l},x=t.profile==="delete";for(let[y,S]of h.entries()){p(y);try{if(S.id!=="update"&&!f.has("profile")){let w=await cn(i);if(w.length)throw new Error(Rs(w,"reset hermretro"))}if(S.
id==="stop")await Qu(s,"stop",{parts:h.map(w=>w.id).filter(w=>Vu.includes(w))});else if(Vu.includes(S.id))g.deleted+=await Qu(s,S.id);else if(S.id==="profile")await zN(i,u),f.add("profile").add("chats").
add("history").add("settings"),g.kept=b(),g.ambient===Be&&(g.ambient="default"),l&&await Qu(l,"links");else if(l){let w=Ue(e,ln);if(w&&!UN(w,l))throw new Error("Another hermretro update is unfinished.\
 Finish it on the hermretro page first.");let E=o(k=>ve(e,ln,{at:Date.now(),error:k,connectionId:sa(l),profile:l.profile}),"mark");ve(e,oa,g),g.update=await Ql({install:l,resume:!!w,studio:x?null:i,busy:o(
()=>cn(x?null:i),"busy"),confirmInstallIdle:o(async()=>null,"confirmInstallIdle"),installed:o(()=>E(null),"installed"),refused:o(()=>ve(e,ln,null),"refused"),remember:o(k=>{ve(e,ln,null),ve(e,Wr,{...k,
from:c}),ve(e,oa,{...g,update:{kind:"updated",restart:k.restart}})},"remember")}),g.update.kind==="partial"&&E(g.update.error??null)}}catch(w){g.failed={step:S.label,error:String(w?.message??w)},g.deleted+=
w?.removed??0,w?.partly&&(f.add(S.id),g.kept=b());break}S.id!=="stop"&&S.id!=="update"&&(f.add(S.id),g.kept=b())}return g.update&&ve(e,oa,g),g}o(c1,"runReset");var nm=[{id:"keep",label:"Keep"},{id:"delete",label:"Delete"}],p1="reset",Qc=o(e=>e.typed.trim().toLowerCase()===p1,"typedReset");function WN(e,t){let n=t[e]??{},r=n.bytes>0?Bt(n.bytes):null;return e===
"games"?[`${n.count??0} ${n.count===1?"game":"games"}`,r].filter(Boolean).join(" · "):e==="chats"?n.count==null?null:`${n.count} ${n.count===1?"chat":"chats"}`:e==="profile"?"Model, sign-in, SOUL":r}
o(WN,"detail");function qN({reset:e}){let{parts:t}=e.context;return a("ul",{className:"cs-rst-parts",children:e.offered.map(({id:n,label:r})=>m("li",{className:"cs-rst-part",children:[m("div",{className:"\
cs-rst-name",children:[a("b",{children:r}),a("span",{children:[WN(n,t),e.forced[n]??e.notes[n]].filter(Boolean).join(" · ")})]}),a("div",{"aria-label":r,role:"group",children:a(hm,{"aria-label":r,disabled:!!e.
forced[n],onChange:o(s=>e.choose(n,s),"onChange"),options:nm,sizing:"equal",value:e.choices[n]})})]},n))})}o(qN,"Choose");function d1({title:e,kind:t,ids:n,parts:r,notes:s={}}){return m("div",{className:"\
cs-rst-col","data-kind":t,children:[a("h4",{children:e}),a("ul",{children:n.map(i=>m("li",{children:[a("span",{children:Io.find(l=>l.id===i).label}),a("span",{children:s[i]??(r[i]?.bytes>0?Bt(r[i].bytes):
"")})]},i))})]})}o(d1,"Column");function $N({reset:e}){let t=e.offered.map(r=>r.id),{parts:n}=e.context;return m("div",{className:"cs-rst-confirm",children:[m("div",{className:"cs-rst-cols",children:[
a(d1,{title:"Delete",kind:"delete",ids:t.filter(r=>e.choices[r]==="delete"),parts:n}),a(d1,{title:"Keep",kind:"keep",ids:t.filter(r=>e.choices[r]!=="delete"),parts:n,notes:e.notes})]}),m("label",{className:"\
cs-rst-type",children:[m("span",{children:["Type ",a("b",{children:p1})]}),a(ua,{autoFocus:!0,onChange:o(r=>e.type(r.target.value),"onChange"),value:e.typed})]})]})}o($N,"Confirm");function HN({reset:e}){
return m("div",{children:[a("div",{className:"cs-rst-bar",children:a("i",{style:{width:`${(e.step+1)/e.steps.length*100}%`}})}),a("ol",{className:"cs-rst-steps",children:e.steps.map((t,n)=>m("li",{"da\
ta-state":n<e.step?"done":n===e.step?"now":"todo",children:[n<e.step?a(F,{name:"check",size:13}):n===e.step?a(F,{name:"loading",size:13,spinning:!0}):a("i",{}),t.label]},t.id))})]})}o(HN,"Steps");function YN(e,t,n){
switch(e?.kind){case"updated":return e.restart?"Updated. Restart Hermes to finish.":n&&t&&n!==t?`${t} → ${n}`:"Updated";case"current":return t?`${t}, up to date`:"Up to date";case"review":return"The\
 update needs your review on the hermretro page";case"busy":return"Not updated: a game is being built";case void 0:case null:return t;default:return`Not updated: ${e.error??"the update did not finish"}`}}
o(YN,"versionLine");function QN({reset:e}){let{summary:t}=e,n=[...t.failed?[["Stopped at",`${t.failed.step}: ${t.failed.error}`]]:[],["Deleted",Bt(t.deleted)],["Kept",t.kept.join(", ")||"Nothing"],["V\
ersion",YN(t.update,t.from,e.version)]].filter(([,r])=>r);return a("dl",{className:"cs-rst-done",children:n.map(([r,s])=>m("div",{"data-error":r==="Stopped at"?"":void 0,children:[a("dt",{children:r}),
a("dd",{children:s})]},r))})}o(QN,"Done");function VN(e){switch(e.phase){case"loading":return m("p",{className:"cs-rst-note",children:[a(F,{name:"loading",size:13,spinning:!0}),"Reading what hermretro\
 keeps…"]});case"failed":return a("p",{className:"cs-rst-note","data-error":"",children:e.error});case"choose":return a(qN,{reset:e});case"confirm":return a($N,{reset:e});case"running":return a(HN,{
reset:e});default:return a(QN,{reset:e})}}o(VN,"body");function JN(e){let t=a(U,{onClick:e.close,size:"sm",variant:"ghost",children:e.phase==="done"||e.phase==="failed"?"Close":"Cancel"},"cancel");switch(e.
phase){case"choose":return[a(U,{className:"cs-rst-left",onClick:e.deleteAll,size:"sm",variant:"outline",children:"Delete everything"},"all"),t,a(U,{onClick:e.confirm,size:"sm",variant:"destructive",children:"\
Continue"},"go")];case"confirm":return[a(U,{className:"cs-rst-left",onClick:e.back,size:"sm",variant:"outline",children:"Back"},"back"),t,a(U,{disabled:!Qc(e),onClick:e.run,size:"sm",variant:"destruct\
ive",children:"Reset"},"go")];case"running":return[];case"done":return[t,a(U,{disabled:!e.canRestart||e.restarting,onClick:e.restart,size:"sm",variant:"default",children:e.restarting?"Restarting…":"\
Reload & restart gateway"},"restart")];default:return[t]}}o(JN,"footer");var XN={running:"Resetting hermretro",done:"hermretro is reset"};function Vc({reset:e}){let t=e.phase==="running",n=e.phase==="\
done"&&e.summary?.failed;return a(yt,{open:e.phase!=="closed",onOpenChange:o(r=>{!r&&!t&&e.close()},"onOpenChange"),children:m(wt,{className:"cs-rst-dlg",showCloseButton:!t,children:[a(dt,{children:a(
pt,{children:n?"The reset stopped":XN[e.phase]??"Factory reset hermretro"})}),VN(e),a(_t,{className:"cs-rst-foot",children:JN(e)})]})})}o(Vc,"ResetDialog");var ZN="No studio profile",eB="Not made by hermretro";async function rm(e,t){let r=(typeof D.profileRoutes=="function"?await D.profileRoutes()??[]:[]).find(s=>Je(s)===e&&(s.connectionId||"local")===t);
return r?{route:r,profile:e}:null}o(rm,"profileOn");async function u1(e,t,n=[]){let s=(typeof D.profileRoutes=="function"?await D.profileRoutes()??[]:[]).filter(l=>(l.connectionId||"local")===e).map(Je),
i=[...new Set([Be,t,...s].filter(l=>l&&!n.includes(l)))];for(let l of i){let c=await rm(l,e);if(c)try{let d=await Qt(c,St,{sync:!1},6e4);if(d?.ok)return{status:d,answered:c}}catch{}}return null}o(u1,"\
statusOn");async function m1(e){let t;try{t=await Qt(e,pd,{},12e4)}catch(n){throw be(n).notLoaded?new Error(`Turn hermretro on in the ${e.profile} profile (or update it there), then try again.`):n}if(!t?.
ok)throw new Error(t?.error||"What hermretro keeps could not be read.");return t}o(m1,"readPlan");async function tB(){let e=sa({route:null}),t=Zu(),n=await u1(e,t);if(!n)throw new Error("hermretro did\
 not answer on this Hermes.");let{status:r,answered:s}=n,i=r.profile?.studio??{},l=!!(r.profile?.is_studio||i.exists&&i.ours&&i.installed),c=l?s.profile===Be?s:await rm(Be,e):null;if(l&&!c)throw new Error(
"The hermretro profile cannot be reached right now.");let d=c??s,p=await m1(d),u=!l&&!!i.exists;if(c&&!p.parts.profile?.ours){let S=await u1(e,t,[Be]);if(!S)throw new Error("hermretro answers only in \
a profile named hermretro that it did not make.");c=null,u=!0,{status:r,answered:s}=S,d=s,p=await m1(d)}let h=r.plugin?.installed_in??null,f=h?.linked?null:h?.profile??null,b=f?await rm(f,e):null;if(f&&
!b)throw new Error(`The ${f} profile, where hermretro is installed, cannot be reached right now.`);let g=b?await Qt(b,pd,{},12e4).then(S=>!!S?.ok,()=>!1):!1,x=c?null:u?eB:ZN,y=!!h?.linked||h?.profile===
Be;return{here:e,ambient:t,target:d,studio:c,install:b,version:r.plugin?.version??null,parts:p.parts,locked:{chats:x,profile:x??(y?"hermretro is installed here":p.parts.profile?.holds?"Holds your game\
s":typeof D.deleteProfile!="function"?"Update Hermes to delete it":g?null:`Turn hermretro on in ${f??"its profile"}`),toolchain:p.parts.toolchain?.custom?"A folder you chose":null}}}o(tB,"readContext");
function Jc(e){let t=Le(),[n,r]=N(()=>{let S=l1(e);return S?{phase:"done",summary:S}:{phase:"closed"}}),[s,i]=N(Yc),[l,c]=N(!1),[d,p]=N(""),u=n.context??null,h=Xu(u?.parts),f=a1(s,u?.locked,h);I(()=>{
if(n.phase!=="loading")return;let S=!0;return tB().then(w=>S&&r({phase:"choose",context:w}),w=>S&&r({phase:"failed",error:String(w?.message??w)})),()=>{S=!1}},[n.phase]);let b=n.phase==="done"&&n.summary?.
update?.kind==="updated";I(()=>{if(!b||n.version)return;let S=n.summary?.install;S&&Qt(S,St,{sync:!1},6e4).then(w=>w?.plugin?.version&&r(E=>({...E,version:w.plugin.version})),()=>{})},[b]);let g=o(async()=>{
let S=em(f.choices);r(E=>({...E,phase:"running",steps:S,step:0})),Jt(!0);let w;try{w=await c1({ctx:e,choices:f.choices,...u,onStep:o(E=>r(k=>({...k,step:E})),"onStep")})}finally{Jt(!1),f.choices.toolchain===
"delete"&&t.resetQueries({queryKey:so})}r(E=>({...E,phase:"done",summary:w}))},"run"),x=o(()=>{n.phase!=="running"&&(tm(e),i(Yc),p(""),r({phase:"closed"}))},"close"),y=o(async()=>{c(!0);try{let S=n.summary?.
here??n.context?.here,w=n.summary?.ambient??n.context?.ambient;if(S&&sa({route:null})!==S||w&&Zu()!==w)throw new Error("Hermes is on another connection now.");await D.restartGateway()!==!1&&(tm(e),await Yl())}catch(S){
D.notify({kind:"error",message:`The gateway did not restart: ${String(S?.message??S)}`})}finally{c(!1)}},"restart");return{...n,offered:h,choices:f.choices,forced:f.forced,notes:f.notes,typed:d,type:p,
choose:o((S,w)=>{p(""),i(E=>({...E,[S]:w}))},"choose"),deleteAll:o(()=>{p(""),i(Object.fromEntries(Object.keys(Yc).map(S=>[S,"delete"])))},"deleteAll"),open:o(()=>r({phase:"loading"}),"open"),confirm:o(
()=>r(S=>({...S,phase:"confirm"})),"confirm"),back:o(()=>{p(""),r(S=>({...S,phase:"choose"}))},"back"),close:x,run:o(()=>{g()},"run"),canRestart:typeof D.restartGateway=="function",restarting:l,restart:o(
()=>{y()},"restart")}}o(Jc,"useReset");function f1({ctx:e}){let t=Jc(e);return m("div",{className:"cs-rst-page",children:[a("style",{children:Hc}),a(du,{ctx:e}),a("h3",{className:"cs-rst-head",children:"Reset"}),a("div",{className:"cs-rst-\
card",children:a(dm,{title:"Factory reset",action:a(U,{onClick:t.open,size:"sm",variant:"destructive",children:"Factory reset…"})})}),a(Vc,{reset:t})]})}o(f1,"SettingsPage");var h1=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASwAAAGQAQMAAAAuu884AAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAI4hJREFU","eNrNe2lcVHXb//ecOcMc9gFBcQkOiIqQQWZlmxwIC7USlXE36H7uzCSX+mR6mzJHU8N\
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
pn5","YWxWgn3QiDWZgeRirclEZJOA/wdlkpII1K/nGAAAAABJRU5ErkJggg=="].join("");var g1={hermes:h1};var x1="background",Xc=[{id:"platformer",label:"Nous Platformer"},{id:"blank",label:"Blank"}],b1=he(null);function nB(e){let t=Ue(e,x1);return Xc.some(n=>n.id===t)?t:Xc[0].id}o(nB,"storedLook");function Zc(e){
let t=se(b1)??nB(e),n=Pe(r=>{e.storage.set(x1,r),b1.set(r)},[]);return[t,n]}o(Zc,"useLook");var ed=new Map(Cc.map(e=>[e.id,e]));function rB(e){let t=e.ownerDocument,n=t.defaultView,r=e.parentElement;return{raf:o(s=>n.requestAnimationFrame(s),"raf"),caf:o(s=>n.cancelAnimationFrame(s),"caf"),setTimer:o(
(s,i)=>n.setTimeout(s,i),"setTimer"),clearTimer:o(s=>n.clearTimeout(s),"clearTimer"),afterPaint:o(s=>{let i=null,l=new n.ResizeObserver(()=>{l.disconnect(),i=n.setTimeout(s,0)});return l.observe(r),()=>{
l.disconnect(),i!==null&&n.clearTimeout(i)}},"afterPaint"),getStyle:o(s=>n.getComputedStyle(s),"getStyle"),isHidden:o(()=>t.hidden||e.hidden,"isHidden"),motion:n.matchMedia?.("(prefers-reduced-motion:\
 reduce)"),onVisibilityChange:o(s=>{let i=new n.MutationObserver(s);return i.observe(e,{attributes:!0,attributeFilter:["hidden"]}),t.addEventListener("visibilitychange",s),()=>{i.disconnect(),t.removeEventListener(
"visibilitychange",s)}},"onVisibilityChange"),onThemeChange:o(s=>{let i=new n.MutationObserver(s),l=n.matchMedia?.("(prefers-color-scheme: dark)"),c=o(p=>{p.propertyName==="background-color"&&p.target.
contains(r)&&s()},"settled"),d=["class","data-hermes-theme","data-hermes-mode"];i.observe(r,{attributes:!0,attributeFilter:d});for(let p=r.parentElement;p;p=p.parentElement)i.observe(p,{attributes:!0,
attributeFilter:[...d,"style"]});return t.addEventListener("transitionend",c),l?.addEventListener("change",s),()=>{i.disconnect(),t.removeEventListener("transitionend",c),l?.removeEventListener("chang\
e",s)}},"onThemeChange"),observeLayout:o((s,i)=>{let l=`[${s}]`,c=n.ResizeObserver&&new n.ResizeObserver(i),d=new Set,p=o(()=>{let f=new Set(r.querySelectorAll(l));for(let b of d)f.has(b)||(c?.unobserve(
b),d.delete(b));for(let b of f)d.has(b)||(c?.observe(b),d.add(b))},"collect"),u=o(f=>f.matches?.(l)||f.querySelector?.(l),"hasMarker"),h=new n.MutationObserver(f=>{f.some(b=>b.type==="attributes"||[...b.
addedNodes,...b.removedNodes].some(u))&&(p(),i())});return c?.observe(r),p(),h.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[s]}),()=>{h.disconnect(),c?.disconnect()}},"observeLayo\
ut")}}o(rB,"browserEnv");function y1({background:e,shown:t}){let n=G(null);return fe(()=>{let r=n.current;return e.start({host:r.parentElement,layer:r,env:rB(r)})},[]),a("div",{"aria-hidden":!0,className:"\
cs-bg","data-bg":e.id,hidden:!t,ref:n})}o(y1,"BackgroundSlot");var oB=1230;function w1({id:e}){let t=G(null),[n,r]=N(0);return fe(()=>{let s=t.current,i=s.ownerDocument.defaultView.ResizeObserver,l=o(
()=>r(s.clientWidth/oB),"measure"),c=typeof i=="function"?new i(l):null;return l(),c?.observe(s),()=>c?.disconnect()},[]),a("div",{className:"cs-bg-frame",ref:t,children:a("div",{className:"cs-bg-prev\
iew",style:{transform:`scale(${n})`},children:a(y1,{background:ed.get(e),shown:!0})})})}o(w1,"BackgroundPreview");function v1({ctx:e}){let[t]=Zc(e),[n,r]=N(Td),s=t==="blank"?null:n,[i,l]=N([]);fe(()=>{
let d=o(()=>r(Td()),"update");return d(),Jf(d)},[]),s&&!ed.has(s)&&console.warn(`[hermretro] no background "${s}" (page/backgrounds/index.js lists them)`);let c=s&&ed.has(s)&&!i.includes(s)?[...i,s]:i;
return fe(()=>{c!==i&&l(c)}),c.map(d=>a(y1,{background:ed.get(d),shown:d===s},d))}o(v1,"BackgroundLayer");function k1({open:e,onToggle:t}){return m("button",{"aria-label":"Settings","aria-pressed":e,className:"cs-opt-gear",onClick:t,type:"button",children:[a(F,{name:"settings-gear",size:14}),a("span",{className:"\
cs-opt-gear-label",children:"Settings"})]})}o(k1,"SettingsButton");var A1={idle:["accent","Update ready"],updating:["accent","Updating"],review:["warn","Needs a look"],failed:["bad","Update failed"],restart:["warn","Restart to finish"],partial:["bad","Finish update"],
done:["good","Updated"]};function S1({update:e}){if(!e.visible)return null;let{open:t,phase:n,setOpen:r}=e,[s,i]=A1[n]??A1.idle;return a("span",{className:"cs-upd",children:m("button",{"aria-expanded":t,
"aria-haspopup":"dialog","aria-label":`hermretro: ${i}`,className:`cs-chip cs-upd-chip ${s}`,"data-phase":n,onClick:o(()=>r(!0),"onClick"),title:i,type:"button",children:[n==="updating"?a(F,{name:"loa\
ding",size:11,spinning:!0}):a("i",{}),a("span",{className:"cs-lbl",children:i})]})})}o(S1,"UpdateChip");function E1({pages:e,nav:t,onGo:n,onRefresh:r,options:s,viaProfile:i=null,update:l=null}){let c=s.open?null:t.page,d=G(null);return I(()=>{let p=d.current?.querySelector("[aria-current]")?.getBoundingClientRect(),
u=d.current?.getBoundingClientRect();p&&p.left<u.left?d.current.scrollLeft-=u.left-p.left:p&&p.right>u.right&&(d.current.scrollLeft+=p.right-u.right)},[c]),m("header",{className:"cs-top",children:[m("\
div",{className:"cs-top-start",children:[m("button",{"aria-label":"hermretro: Build",className:"cs-brand",onClick:o(()=>n("build"),"onClick"),type:"button",children:["herm",a("span",{children:"retro"})]}),
i?a(vt,{label:`Showing the "${i}" profile, where hermretro is switched on.`,children:m("span",{"aria-label":`Showing the "${i}" profile, where hermretro is switched on.`,className:"cs-top-profile",children:[
a(F,{name:"account",size:12}),i]})}):null]}),a("nav",{"aria-label":"Studio pages",className:"cs-seg",ref:d,children:e.map(({id:p,label:u,Badge:h})=>m("button",{"aria-current":c===p?"page":void 0,onClick:o(
()=>n(p),"onClick"),type:"button",children:[u,h?a(h,{nav:t}):null]},p))}),m("div",{className:"cs-top-end",children:[a("button",{type:"button",className:"cs-refresh",title:"Check studio connection",onClick:r,
children:m("span",{children:[a(F,{name:"refresh",size:14}),a("span",{className:"cs-sr",children:"Check studio connection"})]})}),l?a(S1,{update:l}):null,a(k1,{onToggle:s.toggle,open:s.open})]})]})}o(E1,
"StudioNav");function K1({backend:e,status:t,gateway:n,onRefresh:r,refreshing:s}){let i=a("div",{className:"cs-actions",children:m(U,{disabled:s,onClick:r,size:"sm",variant:"default",children:[a(F,{name:"refresh",
size:14,spinning:s}),"Refresh"]})}),l="Checking hermretro…",c=a(He,{children:"Asking the plugin for its status."});if(e==="offline")l="Waiting for Hermes",c=a(He,{children:`The connection to Hermes \
is ${n||"idle"}. This page continues by itself.`});else if(e==="error")l="hermretro reported a problem",c=m("div",{className:"cs-content",children:[a("pre",{className:"cs-error",children:t.data?.error||
"Unknown error"}),i]});else if(e==="failed")l="Could not read hermretro's status",c=m("div",{className:"cs-content",children:[a(bt,{children:"The plugin is on, but its status request failed. Press Ref\
resh; if this stays, report the message below."}),a("pre",{className:"cs-error",children:be(t.error).message||"Unknown error"}),i]});else if(e==="unavailable"){let{message:d,notLoaded:p}=be(t.error);l=
"hermretro is not switched on in any profile",c=m("div",{className:"cs-content",children:[a(bt,{children:"This page is visible, but the part of the plugin that does the work is off. Switch hermretro o\
n in Hermes Market → Plugins for the profile you want to use it in. This page continues by itself once it is on."}),a("div",{className:"cs-actions",children:m(U,{onClick:o(()=>D.navigate(Fo),"onClic\
k"),size:"sm",variant:"default",children:[a(F,{name:"extensions",size:14}),"Open Hermes Market → Plugins"]})}),m("div",{className:"cs-col",style:{gap:6},children:[a("span",{className:"cs-faint",children:"\
Or, from a terminal:"}),a(xb,{command:ym})]}),!p&&d?a("span",{className:"cs-faint",children:`Details: ${d}`}):null]})}return a("section",{"aria-live":"polite",className:"cs-stage",style:{maxWidth:860},
children:m("div",{className:"cs-stage",style:{display:"contents"},children:[m("div",{className:"cs-stage-head",children:[a("p",{className:"cs-eyebrow",children:"Status"}),a("h2",{className:"cs-word cs\
-title",children:l})]}),c]})})}o(K1,"NotRunning");var sB=[{id:!0,label:"On"},{id:!1,label:"Off"}];function ia({id:e,label:t,value:n="",gap:r=!1,tone:s,note:i}){return{id:e,label:t,value:n,gap:r,tone:s,note:i}}o(ia,"row");function gt({choices:e,current:t,
choose:n,locked:r=!1,...s}){let i=Math.max(0,e.findIndex(c=>c.id===t)),l=o(c=>n(e[(i+c+e.length)%e.length].id),"step");return{...ia({...s,value:e[i]?.label}),change:r||e.length<2?null:l}}o(gt,"choiceR\
ow");function aa({on:e,set:t,...n}){return gt({...n,choices:sB,current:e,choose:t})}o(aa,"toggleRow");function nt({run:e,...t}){return{...ia(t),open:e??null}}o(nt,"actionRow");function to({screen:e,...t}){
return{...ia(t),screen:e}}o(to,"screenRow");function pn(e){return ia(e)}o(pn,"infoRow");function js({picked:e,choose:t,title:n,verb:r="Choose",choices:s,current:i,switchTo:l,...c}){let{change:d}=s?gt(
{...c,choices:s,current:i,choose:l}):{};return{...ia(c),title:n,picked:e,pick:t,verb:r,change:d}}o(js,"itemRow");function un({studio:e,setting:t,label:n,forcedOn:r=!1,gap:s}){let{status:i,statusKey:l}=e,c=Le(),d=i?.[t],p=o(async u=>{let h=await Oe(rf,{key:t,value:u}).catch(f=>({ok:!1,error:Qe(f,"change this sett\
ing")}));if(!h?.ok){D.notify({kind:"error",message:h?.error||"The setting could not be changed."});return}c.setQueryData(l,f=>f&&{...f,...h.settings}),c.invalidateQueries({queryKey:xn})},"set");return r?
aa({id:t,label:n,gap:s,on:!0,locked:!0}):typeof d!="boolean"?pn({id:t,label:n,gap:s}):aa({id:t,label:n,gap:s,on:d,set:o(u=>{p(u)},"set")})}o(un,"useHermesSetting");function iB(e){return e.state==="done"?{value:e.id==="hardware"?"On":"Done",tone:"good"}:e.state==="blocked"?{value:"Unsupported"}:e.state==="waiting"?{value:"…"}:e.id==="hardware"?{value:"Off"}:{value:e.
id==="devicecli"?"Install":"To do",tone:"warn"}}o(iB,"shown");function aB({step:e,update:t,hardware:n,prompt:r}){return e.manual?()=>t({[Ns[e.id]]:!e.complete}):e.id==="devicecli"?e.state==="todo"&&!r.
pending?()=>{r.send()}:null:n.change?()=>n.change(1):null}o(aB,"action");function lB({studio:e}){let t=un({studio:e,setting:"hardware_enabled",label:Bs.hardware}),n=e.steps.filter(s=>s.hardware);return{
rows:n.map(s=>nt({id:s.id,label:Bs[s.id],...iB(s),run:aB({step:s,update:e.updateSetup,hardware:t,prompt:e.deviceSoftware})})),start:Math.max(0,n.findIndex(s=>!s.complete))}}o(lB,"useSetupRows");var C1={
title:"Set up",useRows:lB};function cB({studio:e}){let t=e.steps.filter(r=>r.hardware),n=t.filter(r=>r.complete).length;return{rows:[un({studio:e,setting:"hardware_enabled",label:"Hardware tools"}),to({id:"setup",label:"Set up \
my Chromatic",value:`${n} of ${t.length}`,tone:n===t.length?"good":"warn",screen:C1})]}}o(cB,"useChromaticRows");var N1={id:"chromatic",label:"Chromatic",useRows:cB};function dB({ctx:e,back:t}){let{pick:n,providers:r,slug:s,chooseModel:i}=fl(e),l=r.flatMap(c=>c.models.map(d=>js({id:`${c.slug}:${d}`,label:gs(d),title:d,value:c.name,picked:c.slug===s&&d===n.model,choose:o(
()=>{i(c,d),t()},"choose")})));return{rows:l,start:Math.max(0,l.findIndex(c=>c.picked))}}o(dB,"useModelRows");var B1={title:"Model",useRows:dB};var pB=[{id:!1,label:"Build it"},{id:!0,label:"Plan first"}];function uB(e){let t=Br(e)?[]:Rr(e).map(([n,r])=>({id:n,label:r}));return[{id:"",label:hs("")},...t]}o(uB,"efforts");function mB({ctx:e,studio:t}){
let[n,r]=tb(),s=fl(e),i=un({studio:t,setting:"live_player",label:"Playable copy",gap:!0}),l=s.pick.effort??"";return{rows:[gt({id:"start",label:"Start with",choices:pB,current:n,choose:r}),to({id:"mod\
el",label:"Model",value:s.pick.model?gs(s.pick.model):"",screen:B1}),s.effortOpen?gt({id:"effort",label:"Effort",choices:uB(s.caps),current:l,choose:o(c=>s.change({effort:c}),"choose")}):pn({id:"effor\
t",label:"Effort"}),s.fastOffered&&aa({id:"fast",label:"Fast",on:s.pick.fast===!0,set:o(c=>s.change({fast:c}),"set")}),i]}}o(mB,"useGameRows");var R1={id:"game",label:"Game",useRows:mB};function fB({studio:e}){let t=o(n=>!!e.status?.env_flags?.includes(n),"forced");return{rows:[un({studio:e,setting:"flag_benchmark",label:"Benchmark page",forcedOn:t("benchmark")}),un({studio:e,setting:"\
flag_custom_games",label:"Custom games",forcedOn:t("custom_games")})]}}o(fB,"useLabsRows");var M1={id:"labs",label:"Labs",useRows:fB};function hB({ctx:e}){let[t,n]=Zc(e);return{rows:[gt({id:"background",label:"Background",choices:Xc,current:t,choose:n})],below:t==="blank"?a("div",{className:"cs-opt-preview blank"}):a("div",{className:"\
cs-opt-preview",children:a(w1,{id:t},t)})}}o(hB,"useLookRows");var P1={id:"look",label:"Look",useRows:hB};var gB=[{id:"screen",label:"Screen"},{id:"device",label:"Chromatic"}],bB=[{id:!0,label:"Open"},{id:!1,label:"Closed"}],xB=zr.map(e=>({id:e,label:Dl(e)}));async function yB(e){let t=await ft(af).catch(
n=>({ok:!1,error:n?.message}));if(!t?.ok){D.notify({kind:"error",message:t?.error||"The skins folder could not be made."});return}await Kn(e,t.path,"The skins folder is on the computer running Hermes.\
 Its path is copied.")}o(yB,"openSkinsFolder");function wB({url:e,skin:t,screen:n}){return!e||!t?null:m("div",{className:"cs-opt-device","data-skin":t,children:[a("img",{alt:"",className:"cs-opt-shell",
src:new URL(`codex-annotations/chromatic-${t}.webp`,e).href}),n?a("img",{alt:"",className:"cs-opt-screen",src:n}):null]})}o(wB,"SkinArt");function vB({ctx:e,studio:t}){let[n,r]=Ol(e),s=Ke({queryKey:[W,
"optionSkins",t.scope],queryFn:o(d=>t.read(d,p=>p(Fn,{})),"queryFn"),enabled:t.ready,staleTime:0,retry:!1}),i=as(t.games.find(d=>d.imageVersion)??null,t.ready),l=(s.data?.skins??[]).map(d=>({id:d.id,label:d.
name})),c=l.some(d=>d.id===n.finish)?n.finish:s.data?.skin??"";return{rows:[gt({id:"view",label:"View",choices:gB,current:n.view,choose:o(d=>r({view:d}),"choose")}),gt({id:"skin",label:"Skin",choices:l,
current:c,choose:o(d=>r({finish:d}),"choose")}),gt({id:"scale",label:"Scale",choices:xB,current:n.scale,choose:o(d=>r({scale:d}),"choose")}),gt({id:"panel",label:"Playtest panel",choices:bB,current:n.
panel,choose:o(d=>r({panel:d}),"choose")}),nt({id:"skins",label:"Your skins",value:"Open folder",gap:!0,run:o(()=>{yB(e)},"run")})],beside:a(wB,{screen:i?.thumb??null,skin:c,url:s.data?.ok?s.data.url:
null})}}o(vB,"usePlayerRows");var T1={id:"player",label:"Player",useRows:vB};function zs({title:e,onCancel:t,onSubmit:n,actions:r,children:s}){let i=G(null);I(()=>{let d=i.current?.ownerDocument.activeElement;return i.current?.querySelector("input, button")?.focus(),()=>d?.focus?.(
{preventScroll:!0})},[]);let l=o(d=>{if(d.key==="Escape"&&t(),d.key!=="Tab")return;let p=[...i.current.querySelectorAll("input:not(:disabled), button:not(:disabled)")],u=d.shiftKey?p[0]:p.at(-1);(d.target===
u||!p.includes(d.target))&&(d.preventDefault(),(d.shiftKey?p.at(-1):p[0])?.focus())},"keys"),c=a("div",{className:"cs-opt-dlg-acts",children:r.map(d=>a("button",{className:d.danger?"danger":void 0,disabled:d.
disabled,onClick:d.run,type:"button",children:d.label},d.label))});return a("div",{className:"cs-opt-dlg",onKeyDown:l,children:m("div",{"aria-label":e,className:"cs-opt-dlg-box",ref:i,role:"dialog",children:[
a("h3",{children:e}),n?m("form",{onSubmit:o(d=>{d.preventDefault(),n()},"onSubmit"),children:[s,c]}):s,n?null:c]})})}o(zs,"OptionsDialog");function _1({request:e,ready:t}){let[n,r]=N("");return I(()=>{if(!t)return;let s=!0;return e("image_options").then(i=>s&&r(i.providers.find(l=>l.id===i.selected.provider)?.label??""),()=>{}),()=>{s=!1}},
[e,t]),n}o(_1,"useImageProvider");function Us(e){I(()=>{e&&D.notify({kind:"error",message:e})},[e])}o(Us,"useNotifyError");var td=[{id:"key",label:"Add key"},{id:"sign-in",label:"Sign in"}];function kB(e,t,n){let r=o(c=>e.busy?null:c,"idle"),s=r(()=>{n.hold(),e.setKeys({}),e.setAdding(t.id)}),i=o(()=>D.navigate(ha),"signI\
n"),l={id:t.id,label:t.label,gap:n.gap};if(Mn(t))return nt({...l,value:"Use",run:r(()=>{e.use(t.id)})});if(t.keys.length&&t.status==="needs_sign_in"){let c=td.find(d=>d.id===n.routes[t.id])??td[0];return js(
{...l,value:c.label,verb:c.label,choose:c===td[0]?s:i,choices:td,current:c.id,switchTo:o(d=>n.route(t.id,d),"switchTo")})}return t.keys.length?nt({...l,value:"Add key",run:s}):t.status==="needs_sign_i\
n"?nt({...l,value:"Sign in",run:i}):nt(l)}o(kB,"otherRow");function AB({chosen:e,models:t,model:n,busy:r,choose:s}){if(!e)return[];let i=(t??[]).map(l=>({id:l.id,label:Zl(l)}));return[pn({id:e.id,label:e.
label,value:"✓ Ready",tone:"good"}),gt({id:"model",label:"Model",choices:i,current:n,choose:o(l=>{s(l)},"choose"),locked:r})]}o(AB,"chosenRows");function SB({image:e,row:t,held:n}){let r=o(()=>e.setAdding(
null),"close"),s=o(async()=>{await e.saveKeys(t,n.request)&&await e.use(t.id,n.request)},"save");return a(zs,{title:t.label,onCancel:r,actions:[{label:"Cancel",run:r}],children:a(Xl,{row:t,keys:e.keys,
setKeys:e.setKeys,busy:e.busy,onSave:s})})}o(SB,"KeyDialog");function EB(){let e=$r({checks:!1}),[t,n]=N({}),r=G(null),s=e.state?.first,i=!!(s?.completed&&s.studio_route&&s.image_decision!==void 0),l=ec(
{request:e.request,ready:i,fallback:!1}),c=l.rows?.find(p=>p.id===l.adding),d={routes:t,route:o((p,u)=>n(h=>({...h,[p]:u})),"route"),hold:o(()=>r.current=e.hold(),"hold")};return Us(e.error||l.error),
l.rows?{rows:[...AB(l),...l.others.map((p,u)=>kB(l,p,{...d,gap:u===0&&!!l.chosen}))],dialog:c&&r.current&&a(SB,{image:l,held:r.current,row:c})}:{rows:[e.error||l.error?nt({id:"refresh",label:"Refresh",
run:l.busy?null:i?l.reload:e.refresh}):pn({id:"finding",label:"Finding image providers…"})]}}o(EB,"useImagesRows");var I1={title:"Images",useRows:EB};function KB(e,t){let n=e.sourceFor(t),r=e.selected.includes(n);return js({id:t.provider,label:t.label,value:r?`Added · ${Zp(n)}`:Zp(n),tone:r?"good":void 0,verb:"Add or remove",choose:e.busy||n.kind===
"unavailable"?null:()=>e.toggle(t.provider),choices:e.busy?[]:t.sources,current:n.id,switchTo:o(s=>e.pickSource(t.provider,s),"switchTo")})}o(KB,"providerRow");function CB(e){let t=[{id:"",label:"Choo\
se a model"},...e.opts.map(n=>({id:JSON.stringify(n),label:n.model}))];return gt({id:"model",label:"Default model",gap:!0,choices:t,current:e.choice?e.model:"",choose:e.setModel,locked:e.busy})}o(CB,"\
modelRow");function NB(e){let{rows:t,selected:n,busy:r,login:s,error:i}=e,l=o(d=>r||!e.opened?null:()=>{e.perform(d)},"run"),c=!e.opts.length;return[s?.browser&&nt({id:"sign-in",label:"Sign in",gap:c,
run:l("provider_sign_in")}),nt({id:"import",label:_s(t,n),gap:c&&!s?.browser,run:t.length>0&&!n.length?null:l("import_providers")}),i&&nt({id:"refresh",label:"Refresh",run:r?null:e.reload})]}o(NB,"act\
ionRows");function BB({ctx:e,back:t}){let n=$r({ctx:e,checks:!1}),r=n.state?.first,s=!!(r?.completed&&r.studio_route),i=rc({ctx:e,request:n.request,restartNeeded:n.restartNeeded,ready:s,skipOnLeave:!0,
onDone:t});return Us(n.error||i.error),i.inventory?{rows:[],below:m("div",{children:[a("style",{children:Ao}),a(sc,{ctx:e,picker:i,settings:!0,read:n.read})]})}:i.rows?{rows:[...i.rows.map(l=>KB(i,l)),
i.opts.length>0&&CB(i),...NB(i)]}:{rows:[n.error||i.error?nt({id:"refresh",label:"Refresh",run:n.busy?null:s?i.reload:n.refresh}):pn({id:"finding",label:"Finding providers…"})]}}o(BB,"useProvidersRo\
ws");var D1={title:"Providers",useRows:BB};var RB=["loading","choose","confirm"];function MB({reset:e}){let t=o(()=>Qc(e)&&e.run(),"go");return a(zs,{title:"Type reset",onCancel:e.back,onSubmit:t,actions:[{label:"Cancel",run:e.back},{label:"Re\
set",danger:!0,disabled:!Qc(e),run:t}],children:a("input",{"aria-label":"Type reset",autoComplete:"off",onChange:o(n=>e.type(n.target.value),"onChange"),spellCheck:!1,value:e.typed})})}o(MB,"TypeReset");
function PB({studio:e,back:t}){let{reset:n}=e,r=G(n),s=G(!1);return r.current=n,I(()=>(n.phase==="closed"&&n.open(),()=>RB.includes(r.current.phase)&&r.current.close()),[]),I(()=>{n.phase!=="closed"?s.
current=!0:s.current&&t()},[n.phase]),{rows:[...n.offered.map(({id:i,label:l})=>gt({id:i,label:l,note:n.forced[i]??n.notes[i],choices:nm,current:n.choices[i],choose:o(c=>n.choose(i,c),"choose"),locked:!!n.
forced[i]})),nt({id:"all",label:"Delete everything",tone:"danger",gap:!0,run:n.deleteAll}),nt({id:"reset",label:"Reset",tone:"danger",run:n.phase==="choose"?n.confirm:null})],dialog:n.phase==="confirm"&&
a(MB,{reset:n})}}o(PB,"useResetRows");var O1={title:"Reset",useRows:PB};function TB({removal:e}){return a(zs,{title:"Remove downloaded tools",onCancel:e.cancel,actions:[{label:"Cancel",run:e.cancel},{label:"Remove",danger:!0,disabled:e.updating,run:e.remove}],children:a("\
p",{children:lu})})}o(TB,"RemoveDialog");function _B({studio:e}){let t=$r({checks:!1}),n=G(null),r=cu({status:{refetch:t.refresh},removeTools:o(()=>n.current.removeTools(),"removeTools")}),s=t.state?.
first,i=!!(s?.completed&&s.studio_route),l=i&&s.image_decision!==void 0,c=_1({request:t.request,ready:l}),d=s?.state==="repair",p=o((u,h)=>()=>!t.busy&&void t.act(()=>t.request(u,{},h)),"run");return Us(
t.error),{rows:[un({studio:e,setting:"auto_update",label:"Auto update"}),pn({id:"version",label:"Version",value:e.status?.plugin?.version??""}),i&&to({id:"providers",label:"Model providers",gap:!0,screen:D1}),
l&&to({id:"images",label:"Image generation",value:c,screen:I1}),nt({id:"tools",label:"Game tools",value:d?"Repair":s?.completed?"Ready":"",tone:d?"warn":"good",gap:!0,run:d?p("retry_install"):i?p("ver\
ify"):null}),Ps(s)&&nt({id:"profile",label:"Studio profile",value:"Repair",tone:"warn",run:p("repair_profile",24e4)}),i&&nt({id:"remove",label:"Remove downloaded tools",run:r.state==="idle"?()=>{n.current=
t.hold(),r.ask()}:null}),to({id:"reset",label:"Factory reset",tone:"danger",gap:!0,screen:O1})],dialog:r.state==="confirm"&&a(TB,{removal:r})}}o(_B,"useStudioRows");var G1={id:"studio",label:"Studio",
useRows:_B};var L1=[R1,T1,P1,N1,G1,M1];var IB=[["↑↓","Move",(e,t,n)=>e.length+(t?1:0)>(n?0:1)],["←→","Change",e=>e.some(t=>t.change)],["↵","Open",e=>e.some(t=>t.open??t.screen)],["↵",e=>e.find(t=>t.pick).verb,e=>e.some(t=>t.pick)],
["Esc","Back",()=>!0]];function j1(e,t=!1,n=!1){return IB.filter(([,,r])=>r(e,t,n)).map(([r,s])=>[r,typeof s=="function"?s(e):s])}o(j1,"footHints");function DB({row:e}){let t=e.tone?`cs-opt-${e.tone}`:
void 0;if(e.pick&&typeof e.picked=="boolean")return a("span",{className:e.picked?"cs-opt-picked":"cs-opt-dim",children:e.picked?`✓ ${e.value}`:e.value});if(e.open){let r=o(s=>{s.stopPropagation(),e.
open()},"open");return m("span",{className:t,children:[e.value,a("button",{"aria-label":e.value||e.label,onClick:r,type:"button",children:"▶︎"})]})}if(!e.change)return a("span",{className:t,children:e.
value});let n=o((r,s,i)=>a("button",{"aria-label":`${i} ${e.label}`,onClick:o(l=>{l.stopPropagation(),e.change(r)},"onClick"),type:"button",children:s}),"step");return m("span",{className:t,children:[
n(-1,"◀︎","Previous"),e.value,n(1,"▶︎","Next")]})}o(DB,"Value");var F1=o(e=>t=>e.includes(t.key)&&t.preventDefault(),"cancel");function z1({rows:e,at:t,onPoint:n,onHover:r,onLeave:s}){let i=G(
null);return fe(()=>{let l=i.current,c=l?.querySelector(".on");c&&c.offsetTop<l.scrollTop?l.scrollTop=c.offsetTop:c&&c.offsetTop+c.offsetHeight>l.scrollTop+l.clientHeight&&(l.scrollTop=c.offsetTop+c.offsetHeight-
l.clientHeight)},[t,e[t]?.note]),a("div",{className:"cs-opt-list",ref:i,role:"list",children:e.flatMap((l,c)=>[l.gap?a("div",{className:"cs-opt-gap"},`${l.id}-gap`):null,m("div",{"aria-current":c===t||
void 0,className:["cs-opt-row",l.pick?"pick":"",c===t?"on":""].filter(Boolean).join(" "),onClick:o(()=>{n(c),l.pick?l.pick():l.screen&&l.open()},"onClick"),onKeyDown:c===t?void 0:F1(["Enter"," "]),onKeyUp:c===
t?void 0:F1([" "]),onPointerMove:o(d=>d.pointerType==="mouse"&&c!==t&&r(c,d.currentTarget),"onPointerMove"),onPointerLeave:o(d=>d.pointerType==="mouse"&&c===t&&s(d.currentTarget),"onPointerLeave"),role:"\
listitem",title:l.title,children:[a("i",{children:"▶︎"}),m("b",{children:[l.label,l.note&&a("small",{children:l.note})]}),a(DB,{row:l})]},l.id)])})}o(z1,"OptionRows");var nd=-1;function OB(e,t,n){let r=e.findIndex(s=>s.id===t);return e[(r+n+e.length)%e.length].id}o(OB,"nextTab");function GB({view:e,ctx:t,studio:n,bar:r,at:s,setAt:i,lit:l,setLit:c,keys:d,onTab:p,onBack:u,
onOpen:h,onRun:f,onHover:b,onLeave:g}){let{rows:x,beside:y,below:S,dialog:w,start:E=0}=e.useRows({ctx:t,studio:n,back:u}),k=x.filter(Boolean).map((A,_)=>{let R=A.screen?()=>h(A.screen):A.open,T=A.change&&
(B=>{M(_),A.change(B)});return{...A,change:T,open:R&&(()=>{M(_),R(),f()})}}),v=p?s:s==null?E:Math.max(0,k.findIndex(A=>A.id===s)),C=k[v],M=o(A=>{i(p?A:k[A]?.id),c(!0)},"point"),P=o(A=>Math.max(p?nd:0,
Math.min(k.length-1,v+A)),"next"),K=o(A=>P(A)!==v&&M(P(A)),"move");return d.current=(A,_)=>{if(A==="Escape")u();else if(l)if(A==="ArrowUp")K(-1);else if(A==="ArrowDown")K(1);else if(A==="ArrowLeft"||A===
"ArrowRight"){let R=A==="ArrowLeft"?-1:1;v===nd?p(R):C?.change?.(R)}else if(A==="Enter"&&_)(C?.pick??C?.open)?.();else return!1;else return A==="ArrowUp"||A==="ArrowDown";return!0},[m("div",{className:"\
cs-opt-main",inert:!!w||void 0,children:[r,m("div",{className:y?"cs-opt-body aside":"cs-opt-body",role:p?"tabpanel":void 0,children:[a(z1,{at:l?v:null,onHover:o((A,_)=>{M(A),b(_)},"onHover"),onLeave:o(
A=>{c(!1),g(A)},"onLeave"),onPoint:M,rows:k}),y&&a("div",{className:"cs-opt-aside",children:y}),S]}),a("div",{className:"cs-opt-foot",children:j1(k,!!p,!l).map(([A,_])=>m("span",{children:[a("kbd",{children:A}),
_]},_))})]},"main"),w&&a("div",{className:"cs-opt-dlg-slot",onKeyDown:o(A=>A.stopPropagation(),"onKeyDown"),children:w},"dialog")]}o(GB,"OptionsBody");function LB({screens:e}){if(!e.length)return a("h\
2",{children:"Options"});let t=["Options",...e.map(n=>n.title)];return m("h2",{children:[a("em",{children:`${t.slice(0,-1).join(" › ")} › `}),t.at(-1)]})}o(LB,"Title");function U1({ctx:e,studio:t,
onClose:n,tabs:r=L1}){let[s,i]=N(r[0].id),[l,c]=N(0),[{screens:d,lit:p},u]=N({screens:[],lit:!1}),h=G(null),f=G(null),b=G(!1),g=G(!1),x=G(null),y=r.find(K=>K.id===s),S=d.at(-1);I(()=>h.current?.focus?.(
{preventScroll:!0}),[d.length]);let w=o((K,A)=>{i(K),c(A),E(!1)},"pick"),E=o(K=>u(A=>({...A,lit:K})),"setLit"),k=o(K=>u(A=>({...A,screens:K(A.screens)})),"setScreens"),v=o(K=>{let A=!b.current;u(_=>{let R=K(
_.screens);return R===_.screens?_:{screens:R,lit:A}})},"turn"),C=o(K=>{w(K,nd),h.current?.focus?.({preventScroll:!0})},"switchTab"),M=S?{at:S.at,onBack:o(()=>v(K=>K.at(-1)?.key===S.key?K.slice(0,-1):K),
"onBack"),setAt:o(K=>k(A=>[...A.slice(0,-1),{...A.at(-1),at:K}]),"setAt"),view:S}:{at:l,onBack:n,onTab:o(K=>C(OB(r,s,K)),"onTab"),setAt:c,view:y};return a("div",{className:"cs-opt",children:m("section",
{"aria-label":"Options",className:"cs-opt-box",onClickCapture:o(K=>{b.current=K.detail>0},"onClickCapture"),onFocus:o(K=>{x.current=g.current?K.target:null},"onFocus"),onKeyDown:o(K=>{b.current=!1,g.current=
!1,!(K.metaKey||K.ctrlKey||K.altKey||K.shiftKey)&&f.current?.(K.key,K.target===K.currentTarget)&&(E(!0),K.preventDefault(),K.stopPropagation(),K.key.startsWith("Arrow")&&h.current?.focus?.({preventScroll:!0}))},
"press"),onPointerDown:o(()=>{g.current=!0},"onPointerDown"),ref:h,tabIndex:-1,children:[a(LB,{screens:d}),a(GB,{...M,bar:S?a("div",{className:"cs-opt-gap"}):a("div",{"aria-label":"Options tabs",className:p&&
l===nd?"cs-opt-tabs at":"cs-opt-tabs",role:"tablist",children:r.map(K=>a("button",{"aria-selected":K.id===s,onClick:o(()=>w(K.id,0),"onClick"),role:"tab",type:"button",children:K.label},K.id))}),ctx:e,
keys:f,lit:p,onHover:o(K=>{let A=h.current?.querySelector("button:focus");A&&!K.contains(A)&&h.current.focus({preventScroll:!0})},"onHover"),onLeave:o(K=>{let A=K.ownerDocument.activeElement;A===x.current&&
K.contains(A)&&h.current.focus({preventScroll:!0})},"onLeave"),onRun:o(()=>h.current?.focus?.({preventScroll:!0}),"onRun"),onOpen:o(K=>v(A=>[...A,{...K,at:null,key:Symbol(K.title)}]),"onOpen"),setLit:E,
studio:t},S?d.map(K=>K.title).join("/"):s)]})})}o(U1,"OptionsMenu");function FB(e,t){let n=Ue(e,`tab:${t.id}`);return typeof n=="string"&&n?n:t.tabs[0]?.id??null}o(FB,"storedTab");function jB({page:e,shell:t}){let[n,r]=N(()=>FB(t.ctx,e)),s=e.tabs.find(l=>l.id===n)??e.
tabs[0],i=o(l=>{r(l),ve(t.ctx,`tab:${e.id}`,l)},"pick");return[s?a("div",{"aria-label":`${e.label} tabs`,className:"cs-tabs",role:"tablist",children:e.tabs.map(l=>a("button",{"aria-selected":l.id===s.
id,className:l.id===s.id?"on":"",onClick:o(()=>i(l.id),"onClick"),role:"tab",type:"button",children:l.label},l.id))},"tabs"):null,e.Page?a(e.Page,{shell:t,tab:s?.id??null},"page"):null,s?m("div",{className:"\
cs-tab-body",role:"tabpanel",children:[a(s.Page,{shell:t},s.id)]},"tab"):null]}o(jB,"TabbedPage");function W1({page:e,shell:t}){return Array.isArray(e.tabs)?a(jB,{page:e,shell:t}):a(e.Page,{shell:t})}
o(W1,"PageView");var zB=he(null),od="emulatorGame";function q1(e){let t=Ue(e,od);return typeof t=="string"&&t?t:null}o(q1,"pickedGame");function $1({frameRef:e,target:t,profile:n,selection:r,game:s}){let i=G(null),l=i.
current,c=l&&l.frame===e?.current&&l.target===t&&l.selection===r;return fe(()=>{let d=e?.current;d&&s&&s.id===r.id?i.current={frame:d,target:t,profile:n,selection:r,game:s}:(!d||!c)&&(i.current=null)}),
s??(c&&l.profile!==n?l.game:null)}o($1,"useMountedGame");function la(e,t){let n=t?.route??null,r=n?.connectionId??e.connectionId,s=n?t.profile:e.profile;return{route:n,connection:r,key:JSON.stringify(
[r,s]),viaProfile:n?s:null}}o(la,"playerBackend");var rd=o((e,t)=>e.key===t.key&&e.viaProfile===t.viaProfile,"sameMetadataBackend");function H1({backend:e,canOpenPlayer:t,status:n,page:r,buildPlayer:s}){
let i=Le(),l=G(null),c=G(!1),d=G(null),p=Me(),u=ut().selection,h=la(p,u),f=n.data?.routeRevision??0,b=e==="ok",g=b&&t()&&bn(p,h.route,f),x=b||e==="checking",y=l.current,S=y&&bn(y.owner,y.route,y.revision),
w=S&&y.key===h.key,E=w||S&&y.owner===p&&y.connection===h.connection&&!!y.route!=!!h.route,k=S&&(x&&y.owner===p||(u?.route?w:p.connectionId===y.owner.connectionId&&(y.route||p.profile===y.owner.profile))),
v=g?{...h,owner:p,revision:f,frameKey:E?y.frameKey:JSON.stringify([h.key,f]),token:w?y.token:{}}:(x||e==="failed")&&k?y:null,C=g;fe(()=>(l.current=v,c.current=C,()=>{c.current=!1}),[v,C]);let M=se(jt),
P=M==="page",K=G(null),A=se(s?.mountedGame??zB),_=!C&&!!(v&&P&&K.current),R=!C&&!!(v&&r==="build"&&s&&(A||d.current===s));fe(()=>{d.current=R?s:null},[R,s]);let T=o(()=>!!(v&&p===Me()&&l.current?.token===
v.token&&bn(v.owner,v.route,v.revision)),"stillCurrent"),B=o(()=>la(p,ut().selection).key===v.key,"onServingBackend"),O=o(()=>c.current&&T()&&t()&&B(),"canUseBackend"),L=o(()=>{if(!T()||!rd(v,l.current))
return!1;let X=D.state.focusedSessionId.get()??null,V=i.getQueryData([...xn,X,p.profile,p.connectionId]);return V?.routeVisit!==p.stamp||rd(v,la(p,V.doctorTarget))},"metadataCurrent");return{liveOwner:M,
pageLive:P,frameRef:K,buildFrame:A,retainingEmulator:_,retainingBuild:R,canUseBackend:O,actionsReady:C,canMovePlayer:o(()=>L()&&rd(v,la(p,ut().selection)),"canMovePlayer"),readMetadata:o((X,V)=>ti(X,L,
()=>V((Q,$)=>{let q=la(p,ut().selection),le=rd(v,q)?q.route:v.route;return le?D.requestProfile(le,Q,$):D.request(Q,$)})),"readMetadata"),canHandoff:!!(v&&h.key===v.key),playerTarget:v?.frameKey??"null",
gamesProfile:v?.viaProfile??null,metadataScope:v?.key??null}}o(H1,"usePlayerContinuity");function Y1({enabled:e,showingGames:t,usingShelf:n,gamesProfile:r,metadataScope:s,readMetadata:i,selectedId:l}){let c=[W,"games",r,s],d=JSON.stringify(c),[p,u]=N(null);p&&e&&(p.scope!==d||p.id!==l)&&u(
null);let h=o(k=>({enabled:e&&k,refetchInterval:k?3e4:!1,refetchOnWindowFocus:k,staleTime:2e3,retry:!1}),"rules"),f=Ke({...h(t),queryKey:[...c,"catalog"],queryFn:o(k=>i(k,v=>yd(v,{catalog:!0})),"query\
Fn")}),b=Ke({...h(n&&!t),queryKey:c,queryFn:o(k=>i(k,yd),"queryFn"),placeholderData:o(()=>f.data,"placeholderData")}),g=!f.data&&b.data?{...f,data:b.data}:f,x=Array.isArray(b.data?.games)?b.data.games:
[],y=(b.data??f.data)?.demo,S={...fa,...y&&typeof y=="object"?y:{},id:At},w=p?.scope===d&&p.id===l?f.data?.games.find(k=>k.id===l):null;return{games:b,demo:S,gameList:x,shelf:t?g:b,catalogPick:w,seedPlay:o(
k=>u({id:k,scope:d}),"seedPlay")}}o(Y1,"useGamesShelf");function Q1({emulator:e,inline:t,refetchBuild:n,refetchShelf:r,isCurrentGateway:s}){let i=Le();I(()=>Oo("games.removed",l=>{let c={queryKey:[W,"games"]},d=o(p=>p.queryKey.at(-1)==="catalog"&&p.state.data===
void 0,"firstCatalog");i.cancelQueries({...c,predicate:d}),i.invalidateQueries(c),i.invalidateQueries({queryKey:[W,"gameBuildStatus"]}),!(!l?.id||!s())&&(l.id===t?r?.():l.id===e&&n?.())}),[i,e,t,n,r,s])}
o(Q1,"useRemovedGames");function V1(e){return new Promise(t=>{try{let n=new Image;n.onload=()=>{try{let r=document.createElement("canvas");r.width=160,r.height=144;let s=r.getContext("2d");s.imageSmoothingEnabled=!1,s.drawImage(
n,0,0,160,144);let i=s.getImageData(0,0,160,144).data,l=!1;for(let c=4;c<i.length&&!l;c+=4)l=i[c]!==i[0]||i[c+1]!==i[1]||i[c+2]!==i[2];t(l?r.toDataURL("image/png"):"")}catch{t("")}},n.onerror=()=>t(""),
n.src=e}catch{t("")}})}o(V1,"shrinkFrame");function J1({ctx:e,frameRef:t,frameKey:n,gameId:r,playing:s,snap:i,canUseBackend:l}){let[c,d]=N(null),p=G(null),u=G(new Set),h=Le();return fe(()=>{if(!r||!s||!c||c.frame!==t.current||c.key!==n||u.current.
has(r))return;(p.current?.loaded!==c||p.current.gameId!==r)&&(p.current={gameId:r,loaded:c,attempts:0});let f=p.current,b=0,g,x=o(w=>w===b&&!document.hidden&&c.frame===t.current&&l(),"current"),y=o(async w=>{
if(!x(w))return;let E=await i(),k=x(w)?await V1(E):"";if(x(w)){if(!k){f.attempts+=1,S();return}u.current.add(r);try{await ft(Zm,{id:r,png:k}),h.invalidateQueries({queryKey:[W,"games"]})}catch(v){console.
warn("[hermretro] title screen not saved:",be(v).message)}}},"capture"),S=o(()=>{let w=++b;g?.(),x(w)&&f.attempts<4&&!u.current.has(r)&&(g=e.setTimeout(()=>{y(w)},f.attempts?5e3:3e3))},"schedule");return document.
addEventListener("visibilitychange",S),S(),()=>{b+=1,g?.(),document.removeEventListener("visibilitychange",S)}},[e,t,n,r,c,s,h,i]),f=>{f.currentTarget===t.current&&d({frame:f.currentTarget,key:n})}}o(
J1,"useTitleScreen");function X1({actionsReady:e,buildFrame:t,canOpenPlayer:n,canUseBackend:r,ctx:s,frameRef:i,gated:l,gamesProfile:c,go:d,isCurrentGateway:p,liveOwner:u,metadataScope:h,optionsOpen:f,page:b,pageLive:g,playerTarget:x,
readMetadata:y,retainingBuild:S,retainingEmulator:w,running:E}){let k=b==="emulator",[v,C]=N(()=>({id:q1(s),reload:0})),[M,P]=N(!1),[K,A]=N(null),[_,R]=N(!1),T=!!(v.id&&v.id!==At),B=e&&T,O=Ke({queryKey:[
W,"gameBuildStatus",c,v.id,h],queryFn:o(Ae=>y(Ae,me=>hc(me,v.id)),"queryFn"),enabled:B,refetchInterval:B&&k&&g?5e3:!1,refetchOnWindowFocus:k&&g,retry:!1}),L=O.data?.game,{games:z,shelf:H,demo:X,gameList:V,
catalogPick:Q,seedPlay:$}=Y1({enabled:e,showingGames:b==="games",usingShelf:b==="games"||b==="build"||f,gamesProfile:c,metadataScope:h,readMetadata:y,selectedId:v.id});Q1({emulator:w?v.id:null,inline:S?
t:null,refetchBuild:O.refetch,refetchShelf:z.refetch,isCurrentGateway:p});let q=H.isError?Qe(H.error,"list your games"):null,le=V.find(Ae=>Ae.id===v.id),ce=O.data?.code==="NO_GAME"&&!O.isFetching&&!O.
isError,ie=T&&(E||w)&&ce,Ee=ie||v.id===At||!v.id?X:L?{...Q??le,...L}:Q??le??null,j=$1({frameRef:g?i:null,target:x,profile:c,selection:v,game:Ee}),te=j?null:O.isError?Qe(O.error,"read the game build"):
q;I(()=>{ie&&(C(Ae=>({id:null,reload:Ae.reload})),ve(s,od,null))},[ie,v.id]),I(()=>{k&&j&&P(!0)},[k,j?.id]),I(()=>{k&&E&&u===null&&zt("page")},[k,E,u]),I(()=>()=>wn("page"),[]);let{player:ae,opened:ke}=As(
{id:j?.id??null,reload:v.reload,game:L,queryFn:Na(j?.id,()=>!!Ee&&n()),enabled:(E||w)&&M&&!!j&&g,canRequest:e&&!!Ee,target:x}),ye=G(null),ne=vs(O.isError?null:L,ae.data),Y=!!(g&&ne&&K!==ne),J=E&&!l&&(M||
k),de=(J||w)&&g&&j&&ae.data?.url&&!ae.isError&&!ae.data.error?`${ke}:${ae.data.url}`:null,re=!!(J||de)&&g&&k,pe=br({ctx:s,frameKey:de,frameRef:i,onAnnotate:o(Ae=>_l(s,j,Ae,r),"onAnnotate"),visible:re&&
!f}),Te=o(()=>Il(s,j,pe.snap,r),"ask"),Ve=O.isError?null:L,Fe=as(Ve,e&&k&&g),Ce=e&&k&&g&&Ve?.id===j?.id&&Fe&&!Fe.thumb?Ve?.id:null,oe=re&&pe.frame.ready&&!pe.frame.paused,xe=J1({ctx:s,frameKey:de,frameRef:i,
gameId:Ce,playing:oe,snap:pe.snap,canUseBackend:r});return{ask:Te,bridge:pe,capturesOpen:_,currentBuild:ne,frameKey:de,game:j,gameError:te,gameList:V,games:z,libraryError:q,onEmulator:k,onFrameLoad:xe,
play:o(Ae=>{Uo("page",()=>{$(Ae),C(me=>({id:Ae,reload:me.reload+1})),ve(s,od,Ae)}),d("emulator")},"play"),player:ae,playerVisible:re,rebuilt:Y,selected:Ee,setCapturesOpen:R,setDismissed:A,setEmu:C,shelf:H,
showPlayerStage:J,stageRef:ye}}o(X1,"useStudioEmulator");var UB=["failed","running","done"];function Z1({reset:e}){return UB.includes(e.phase)&&[a("style",{children:Hc},"style"),a(Vc,{reset:e},"dialog")]}o(Z1,"ResetRun");function ek({doctor:e,install:t,setPolling:n,studioActive:r,toolchainStep:s}){let i=t.data?.install?.state??null,l=!!t.data?.install?.elsewhere,c=G(l),d=t.data?.install?.finished_at??null,p=r&&i==="do\
ne"?`${t.data?.install?.run_id??""}@${d??""}`:null,u=G(null),h=G({fetching:!1,at:0,answerAt:0});I(()=>{let f=h.current;e.isFetching&&!f.fetching?f.at=Date.now():!e.isFetching&&f.fetching&&(f.answerAt=
f.at),f.fetching=!!e.isFetching},[e.isFetching]),I(()=>{let f=c.current;c.current=l,r&&f&&!l&&e.refetch?.()},[l,r]),I(()=>{if(!p||u.current===p)return;let f=Number(d)*1e3||0,b=h.current,g=b.answerAt||
Math.max(e.dataUpdatedAt??0,e.errorUpdatedAt??0),x=e.isFetching?b.at>=f:!!(e.data||e.isError)&&g>=f;u.current=p,(!f||!x)&&e.refetch?.()},[p,e.isFetching]),I(()=>{let f=s&&s.state!=="done"&&s.state!=="\
checking",b={fast:!!f,pollDoctor:!!f&&l};n(g=>g.fast===b.fast&&g.pollDoctor===b.pollDoctor?g:b)},[s?.state,l])}o(ek,"useInstallVerification");var tk=o(e=>[xn[1],so[1]].includes(e.queryKey[1]),"backendQuery");async function nk(e,t,n){if(!n())return;let r=Me(),s=df({rescan:!0}),i=o(()=>ut()===s,"current");if(await e.invalidateQueries({queryKey:[
W],predicate:tk,refetchType:"none"}),!i())return;let l=await t.refetch?.();if(i()){if(l?.isSuccess&&l.data?.ok&&l.data.doctorTarget){let{doctorTarget:c,routeRevision:d}=l.data,p=o(()=>i()&&bn(r,c.route,
d)&&bd(r,c),"routeCurrent");e.prefetchQuery(xd(l.data)),zb(e,c,p)}e.invalidateQueries({queryKey:[W],predicate:o(c=>!tk(c)&&c.queryKey[1]!=="player","predicate")})}}o(nk,"refreshStudio");var WB=[["new","New"],["fixed","Fixed"]];function qB({release:e,dated:t}){let n=WB.map(([s,i])=>[s,i,e.notes.filter(l=>l.kind===s)]).filter(([,,s])=>s.length),r=e.date?new Date(e.date).toLocaleDateString(
void 0,{day:"numeric",month:"short"}):"";return m("section",{className:"cs-upd-rel",children:[t?m("div",{className:"cs-upd-relh",children:[a("b",{children:`v${e.version}`}),r?a("span",{children:r}):null]}):
null,...n.map(([s,i,l])=>m("div",{className:"cs-upd-grp",children:[a("span",{className:"cs-upd-tag","data-kind":s,children:i}),a("ul",{children:l.map((c,d)=>a("li",{children:c.text},d))})]},s))]})}o(qB,
"Release");function ca({releases:e}){let t=(e??[]).filter(n=>n.notes?.length);return t.length?a("div",{className:"cs-upd-notes",children:t.map(n=>a(qB,{dated:t.length>1,release:n},n.version))}):null}o(
ca,"ReleaseNotes");function _n({title:e,accent:t=null,from:n=null,to:r=null,onClose:s=null}){return m("div",{className:"cs-upd-head",children:[a("p",{className:"cs-eyebrow",children:"hermretro"}),m("h2",{className:"cs-w\
ord",children:[e,t?a("span",{children:` ${t}`}):null]}),n&&r?m("div",{className:"cs-upd-ver",children:[n,a(F,{name:"arrow-right",size:12}),a("b",{children:r})]}):null,s?a("button",{"aria-label":"Close",
className:"cs-upd-x",onClick:s,type:"button",children:a(F,{name:"close",size:16})}):null]})}o(_n,"UpdateHead");var In=o(({children:e})=>a("div",{className:"cs-upd-foot",children:e}),"UpdateFoot"),pr=o(
()=>a("span",{className:"cs-upd-fill"}),"Fill");function da({text:e}){return e?m("p",{className:"cs-upd-wait",role:"status",children:[a(F,{name:"clock",size:13}),e]}):null}o(da,"WaitLine");function sd({
update:e}){return e.queued?a(U,{disabled:!0,size:"sm",variant:"default",children:"Waiting…"}):a(U,{disabled:!!e.blocked&&!e.queueable,onClick:e.start,size:"sm",variant:"default",children:"Update"})}
o(sd,"UpdateButton");function rk({update:e}){let t=G(null),{card:n,later:r}=e,s=G(r);return s.current=r,I(()=>{if(!n)return;let i=o(c=>{t.current?.contains(c.target)||s.current()},"away"),l=o(c=>{c.key==="Escape"&&s.current()},
"escape");return window.addEventListener("pointerdown",i,!0),window.addEventListener("keydown",l,!0),()=>{window.removeEventListener("pointerdown",i,!0),window.removeEventListener("keydown",l,!0)}},[n]),
n?a("div",{className:"cs-upd-card",ref:t,children:a("div",{"aria-label":"hermretro update",className:"cs-upd-dlg",role:"dialog",children:[a(_n,{accent:"ready",from:e.version,onClose:r,title:"Update",to:e.
latest},"h"),a(ca,{releases:e.notes},"n"),a(da,{text:e.blocked},"w"),a(In,{children:[a(U,{onClick:r,size:"sm",variant:"ghost",children:"Later"},"later"),a(pr,{},"fill"),a(sd,{update:e},"go")]},"f")]})}):
null}o(rk,"UpdateCard");function $B({step:e,waiting:t}){let n=t?.length?$l.map((r,s)=>s===1?`Waiting for "${t[0]}" to finish building`:r):$l;return a("ol",{className:"cs-upd-steps",children:n.map((r,s)=>m("li",{"data-state":s<
e?"done":s===e?"now":"todo",children:[s<e?a(F,{name:"check",size:13}):s===e?a(F,{name:"loading",size:13,spinning:!0}):a("i",{}),r]},r))})}o($B,"Steps");function HB({review:e}){let t=e.findings.length?
e.findings.slice(0,6).map(n=>`${String(n.severity??"").toUpperCase()}  ${n.file??""}:${n.line??""}  ${n.description||n.category||""}`):e.lines.slice(0,8);return t.length?a("pre",{className:"cs-upd-pre",
children:t.join(`
`)}):null}o(HB,"Findings");var id=o((e,t="p")=>a("p",{className:"cs-upd-text",children:e},t),"p");function YB(e,t){let n={from:e.version,to:e.latest},r=a(U,{onClick:e.openPlugins,size:"sm",variant:"li\
nk",children:"Open Hermes Market → Plugins"},"plugins");switch(e.phase){case"updating":return[a(_n,{title:"Updating",...n},"h"),a("div",{className:"cs-upd-bar",children:a("i",{style:{width:`${(e.step+
1)/$l.length*100}%`}})},"bar"),a($B,{step:e.step,waiting:e.waiting},"s"),a(In,{children:a("span",{className:"cs-upd-note",children:"You can keep using Hermes."})},"f")];case"review":return[a(_n,{title:"\
Review the new version",onClose:t,...n},"h"),m("div",{className:"cs-upd-body",children:[id(e.review?.findings?.length?"Hermes's security check found something to look at before installing it. Nothing \
has changed yet.":"The new version adds to what hermretro can do in Hermes. Nothing has changed yet."),e.review?a(HB,{review:e.review},"f"):null]},"b"),a(In,{children:[a(U,{onClick:e.cancel,size:"sm",
variant:"ghost",children:"Cancel"},"no"),a(pr,{},"fill"),a(U,{disabled:!!e.blocked,onClick:e.agree,size:"sm",variant:"default",children:"Install anyway"},"yes")]},"f")];case"failed":return[a(_n,{title:"\
Couldn't update",onClose:t},"h"),a("div",{className:"cs-upd-body",children:id(`${e.error??"The update did not finish."} Nothing was changed${e.version?`; you are still on ${e.version}`:""}.`)},"b"),a(
In,{children:[r,a(pr,{},"fill"),a(U,{disabled:!!e.blocked,onClick:e.start,size:"sm",variant:"default",children:"Try again"},"again")]},"f")];case"partial":return[a(_n,{title:"Almost there",onClose:t},
"h"),a("div",{className:"cs-upd-body",children:id(`The new version is installed, but ${String(e.error??"its last steps did not finish").replace(/\.$/,"")}. Finish the update to load it everywhere.`)},
"b"),a(da,{text:e.blocked},"w"),a(In,{children:[r,a(pr,{},"fill"),a(U,{disabled:!!e.blocked,onClick:e.finish,size:"sm",variant:"default",children:"Finish update"},"finish")]},"f")];case"restart":return[
a(_n,{title:"Almost done",onClose:t},"h"),a("div",{className:"cs-upd-body",children:id(`The new version is installed. ${e.restartAdvice} to finish loading it; until then hermretro keeps working.`)},"b"),
a(In,{children:[a(pr,{},"fill"),a(U,{onClick:t,size:"sm",variant:"default",children:"Got it"},"ok")]},"f")];case"done":return[a(_n,{title:"You’re on",accent:e.version,onClose:t},"h"),a(ca,{releases:e.
installedNotes},"n"),a(In,{children:[m("span",{className:"cs-upd-ok",children:[a(F,{name:"check",size:13}),"Ready to use"]},"ok"),a(pr,{},"fill"),a(U,{onClick:t,size:"sm",variant:"default",children:"D\
one"},"done")]},"f")];default:return[a(_n,{title:"A new version",accent:"is ready",onClose:t,...n},"h"),a(ca,{releases:e.notes},"n"),e.notes.length?null:m(U,{className:"cs-upd-link",onClick:e.whatsNew,
size:"sm",variant:"link",children:["What's new",a(F,{name:"link-external",size:12})]},"new"),a(da,{text:e.blocked},"w"),a(In,{children:[a(U,{onClick:e.queued?e.cancel:t,size:"sm",variant:"ghost",children:e.
queued?"Cancel":"Later"},"later"),a(pr,{},"fill"),a(sd,{update:e},"go")]},"f")]}}o(YB,"content");var QB='button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';function ok({
update:e}){let{open:t,phase:n,setOpen:r}=e,s=n!=="updating",i=o(()=>r(!1),"close"),l=G(null),c=t&&!(n==="idle"&&!e.ready);return I(()=>{if(!c)return;let d=document.activeElement,p=o(()=>[...l.current?.
querySelectorAll(QB)??[]],"inside");(p()[0]??l.current)?.focus();let u=o(h=>{if(h.key!=="Tab")return;let f=p();if(!f.length){h.preventDefault();return}let b=f.indexOf(document.activeElement),g=h.shiftKey?
b<=0?f.length-1:b-1:b===-1||b===f.length-1?0:b+1;h.preventDefault(),f[g].focus()},"tab");return window.addEventListener("keydown",u,!0),()=>{window.removeEventListener("keydown",u,!0),d?.focus?.()}},[
c]),I(()=>{if(!c||!s)return;let d=o(p=>{p.key==="Escape"&&r(!1)},"escape");return window.addEventListener("keydown",d,!0),()=>window.removeEventListener("keydown",d,!0)},[c,s]),c?a("div",{className:"c\
s-upd-scrim",onPointerDown:o(d=>{s&&d.target===d.currentTarget&&i()},"onPointerDown"),children:a("div",{"aria-label":"hermretro update","aria-modal":"true",className:"cs-upd-dlg",ref:l,role:"dialog",tabIndex:-1,
children:YB(e,s?i:null)})}):null}o(ok,"UpdateDialog");function sk({maintain:e,running:t,ready:n,revision:r,enabled:s,blocked:i,busy:l,phase:c,sampledAt:d,confirmInstallIdle:p,queryClient:u}){let h=G(null),[f,b]=N(0);return I(()=>{!e||!t||!n||!r||!s||i||l.
current||c!=="idle"||h.current===r||(h.current=r,l.current=!0,Jt(!0),(async()=>{let g=null;try{if(await p()){h.current=null;return}g=[W,"status"];let x=await e("maintain",{revision:r},315e3);g=["updat\
ed","current"].includes(x.result)?[W]:null}catch{h.current=null}finally{l.current=!1,Jt(!1),b(x=>x+1),g&&u.invalidateQueries({queryKey:g})}})())},[t,n,r,d,i,c,e,s]),f}o(sk,"useMaintenance");function ik(e){let t=/^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(e??"").trim());return t?t.slice(1).map(Number):null}o(ik,"parts");function ak(e,t){let[n,r]=[ik(e),ik(t)];if(!n||!r)return!1;let s=n.findIndex(
(i,l)=>i!==r[l]);return s!==-1&&n[s]>r[s]}o(ak,"isNewer");function om(e,t,n=null){return(Array.isArray(e)?e:[]).filter(r=>ak(r.version,t)&&(!n||!ak(r.version,n)))}o(om,"releasesBetween");var ad=30*6e4,VB=15*6e4,JB=5e3,XB=o(e=>`The game tools are being installed. You can ${e} when that finishes.`,"installingSentence"),lk="updateLater";function sm(e){let t=Ue(e,ln);return t&&typeof t=="\
object"?t:null}o(sm,"pendingUpdate");function ZB(e){let t=Ue(e,Wr);return t&&ve(e,Wr,null),t&&Date.now()-Number(t.at??0)<VB?t:null}o(ZB,"takeMarker");function e2(e,t){return t?"The game tools are bein\
g installed. The update starts as soon as that finishes.":e.length===1?`"${e[0]}" is building. The update starts as soon as it finishes.`:`Games are being built in ${e.length} chats. The update starts\
 as soon as they finish.`}o(e2,"queuedSentence");var im={hermes:"Restart Hermes",app:"Quit and reopen Hermes"};function ck({ctx:e,status:t,running:n,installing:r=!1,installError:s=null,confirmInstallIdle:i,
maintain:l}){let c=Le(),d=t.data?.plugin?.installed_in??null,p=d&&!d.linked?d.profile??null:null,u=t.data?.plugin?.version??null,h=Ke({queryKey:[W,"plugin-update",p],queryFn:o(async()=>{let j=await Jp(
d);return j?{target:j,row:by(await Qt(j,"plugins.manage",{action:"list"},6e4))}:{target:null,row:null}},"queryFn"),enabled:n&&!!p,refetchInterval:ad,staleTime:ad/2,refetchOnWindowFocus:!1,retry:!1}),f=Ke(
{queryKey:[W,"releases"],queryFn:o(async()=>(await Ot(of,{},3e4)).data,"queryFn"),enabled:n&&!!p,refetchInterval:ad,staleTime:ad/2,refetchOnWindowFocus:!1,retry:!1}),[b,g]=N(()=>{let j=ZB(e);if(j)return{
phase:j.restart?"restart":"done",step:0,announce:!!j.restart,restartFor:"hermes",from:j.from??null};let te=sm(e);return te?{phase:"partial",step:0,error:te.error??null}:{phase:"idle",step:0}}),[x,y]=N(
()=>b.phase==="done"),[S,w]=N(()=>Ue(e,lk)),E=!!t.data?.restart_needed,k=G(!1),v=G({tried:!1,after:-1}),C=!!(t.data?.profile?.is_studio||t.data?.profile?.studio?.exists);I(()=>{b.announce&&D.notify({kind:"\
warning",message:`hermretro was updated. ${im.hermes} to finish loading it.`})},[]);let M=h.data?.row??null,P=h.data?.target??null,K=f.data?.ok?f.data.releases:[],A=om(K,u),_=A[0]?.version??null,R=!!P&&
(M?.update_available===!0||A.length>0&&!!M&&!M.pinned_sha),T=M?.update_target??null,B=!!(S&&(_&&S.version===_||T&&S.target===T||!_&&!T&&S.version===null)),O=n&&E&&!!d&&!d.linked,L=Ke({queryKey:[W,"upd\
ate-busy"],queryFn:o(async()=>cn(await Hl(C)),"queryFn"),enabled:n&&(R&&b.phase==="idle"||b.phase==="partial"||O),refetchInterval:JB,retry:!1}),z=b.raced&&(L.dataUpdatedAt??0)>b.racedAt,H=!z&&b.raced||
(Array.isArray(L.data)?L.data:[]);I(()=>{z&&g(j=>({...j,raced:void 0,racedAt:void 0}))},[z]);let X=o(j=>r?XB(j):s||(H.length?Rs(H,j):null),"blockedFor"),V=X("update"),Q=sk({maintain:l,running:n,ready:R,
revision:T??_,blocked:V,busy:k,phase:b.phase,enabled:!E&&t.data?.auto_update&&!d?.linked&&!M?.pinned_sha&&Array.isArray(L.data),sampledAt:L.dataUpdatedAt,confirmInstallIdle:i,queryClient:c}),$=o(()=>{
let j={version:_,target:T};w(j),ve(e,lk,j)},"later"),q=o(async(j={})=>{if(k.current||!P)return;if(y(!0),V){s||g(ye=>({...ye,queued:j}));return}k.current=!0,Jt(!0),g({phase:"updating",step:0});let te=!!sm(
e),ae;try{let ye=null;try{ye=await Hl(C)}catch(ne){ae={kind:"failed",error:`Could not reach the hermretro profile (${String(ne?.message??ne)})`}}ae??=await Ql({install:P,studio:ye,options:j,resume:te,
busy:o(()=>cn(ye),"busy"),confirmInstallIdle:i,onStep:o(ne=>g(Y=>({...Y,step:ne})),"onStep"),onWaiting:o(ne=>g(Y=>({...Y,waiting:ne})),"onWaiting"),installed:o(()=>ve(e,ln,{at:Date.now(),error:null}),
"installed"),refused:o(()=>ve(e,ln,null),"refused"),remember:o(ne=>{ve(e,ln,null),ve(e,Wr,{...ne,from:u})},"remember")})}finally{k.current=!1,Jt(!1)}c.invalidateQueries({queryKey:[W]}),ae.kind==="part\
ial"||sm(e)&&["failed","blocked"].includes(ae.kind)?(ve(e,ln,{at:Date.now(),error:ae.error??null}),g({phase:"partial",step:0,error:ae.error??null})):ae.kind==="updated"?g({phase:ae.restart||!ae.pageRefreshed?
"restart":"done",step:2,restartFor:ae.restart?"hermes":"app",from:u}):ae.kind==="current"?(g({phase:"idle",step:0}),y(!1),$(),D.notify({kind:"success",message:"hermretro is already up to date."})):ae.
kind==="busy"?g(ye=>({phase:te?"partial":"idle",step:0,error:te?ye.error??null:null,queued:te?!1:j,raced:ae.chats,racedAt:L.dataUpdatedAt??0})):ae.kind==="review"?g({phase:"review",step:0,review:ae}):
g({phase:"failed",step:0,error:ae.error})},"start"),le=o(async()=>{if(k.current)return;k.current=!0,Jt(!0),g({phase:"updating",step:1});let j;try{let te=null;try{let ke=Me();te=await Hl(C)??{...ke.discovery.
selection,owner:ke}}catch(ke){j={kind:"failed",error:`Could not reach the hermretro profile (${String(ke?.message??ke)})`}}let ae=await Jp(d);!j&&!ae&&p&&p!==Be&&(j={kind:"failed",error:`Could not rea\
ch the ${p} profile, where hermretro is installed`}),j??=await Vl({install:ae,studio:te,busy:o(()=>cn(te),"busy"),confirmInstallIdle:i,loadedNow:o(()=>ve(e,Wr,{result:"updated",restart:!1,at:Date.now(),
from:u}),"loadedNow")})}finally{k.current=!1,Jt(!1)}(j.kind!=="reloaded"||!j.pageRefreshed)&&ve(e,Wr,null),j.kind==="busy"?(v.current={tried:!1,after:Date.now()},g({phase:"idle",step:0})):j.kind==="fa\
iled"?g({phase:"partial",step:0,error:j.error,reloadOnly:!0}):g({phase:j.kind==="reloaded"&&j.pageRefreshed?"done":"restart",step:2,restartFor:j.kind==="restart"?"hermes":"app",from:u}),c.invalidateQueries(
{queryKey:[W]})},"reload"),ce=O&&["idle","failed"].includes(b.phase)&&Array.isArray(L.data)&&(L.dataUpdatedAt??0)>v.current.after&&!X("reload");I(()=>{E||(v.current={tried:!1,after:-1})},[E]),I(()=>{ce&&
!v.current.tried&&!k.current&&(v.current={...v.current,tried:!0},le())},[ce,Q]),I(()=>{b.queued&&b.phase==="idle"&&!V&&!k.current&&q(b.queued)},[b.queued,b.phase,V]);let ie=b.phase,Ee=o(()=>g(j=>j.phase===
"done"?{phase:"idle",step:0}:j),"finished");return{visible:ie!=="idle"||R,ready:R,card:R&&ie==="idle"&&!b.queued&&!x&&!B,checked:!!M,linked:!!d?.linked,phase:ie,step:b.step,blocked:b.queued&&V&&!s?e2(
H,r):V,queued:!!b.queued,queueable:!s,waiting:b.waiting??null,error:b.error??null,review:b.review??null,version:u,latest:_,notes:A,installedNotes:b.from?om(K,b.from,u):K.filter(j=>j.version===u),restartAdvice:im[b.
restartFor]??im.hermes,open:x,setOpen:o(j=>{y(j),j||Ee()},"setOpen"),start:o(()=>{q()},"start"),finish:o(()=>{b.reloadOnly?le():q()},"finish"),agree:o(()=>{q(b.review?.retry??{})},"agree"),cancel:o(()=>{
g({phase:"idle",step:0}),y(!1)},"cancel"),later:$,whatsNew:o(()=>{e.os?.openExternal?.(ys.releases)},"whatsNew"),openPlugins:o(()=>D.navigate(Fo),"openPlugins")}}o(ck,"usePluginUpdate");function am(e,t,n=null){let r=e==="build";return{page:e,visit:t,buildSelection:r?n:null,buildPending:[],buildPlayer:r?Pf():null}}o(am,"pageVisit");function dk({ctx:e}){let[t,n]=N({fast:!0,pollDoctor:!1}),
r=su(e),s=kf({...t,enabled:r.state==="ready"||r.state==="arrival"});return a(Pi.Provider,{value:s.backend==="ok",children:a(Ca.Provider,{value:s.canOpenPlayer,children:a(t2,{ctx:e,backendState:s,setPolling:n,
flow:r})})})}o(dk,"StudioPage");function t2({ctx:e,backendState:t,setPolling:n,flow:r}){let s=Le(),[i,l]=Gi(e),[c,d]=N(()=>{let Ne=Ue(e,"page","build");return am(o1(Ne)?Ne:"build",0)}),p=c.page,{backend:u,
canOpenPlayer:h,doctor:f,gateway:b,isCurrentGateway:g,status:x,statusKey:y}=t,S=x.isFetching||f.isFetching,w=u==="ok",E=Li({backend:u,doctor:f,memory:i,status:x}),k=ut(),v=w?x.data.via_profile??null:null,
C=w?!v&&!!x.data.profile?.is_studio:null;fe(()=>{C!==null&&uf(k,C)},[k,C]);let M=G(null);(M.current===null||x.data&&!x.isFetching)&&(M.current=e1(x.data));let P=s1(M.current),K=P.find(Ne=>Ne.id===p)??
P[0],A=K.id,_=ue(()=>A===p?c:am(A,c.visit+1),[A,p,c]);fe(()=>{w&&_!==c&&d(Ne=>Ne===c?_:Ne)},[w,_,c]);let{buildSelection:R,buildPending:T,buildPlayer:B,visit:O}=_,L=Pe(Ne=>{d(rt=>rt.page==="build"&&rt.
visit===O?Ne(rt):rt)},[O]),z=Pe(Ne=>{L(rt=>rt.buildSelection===Ne?rt:{...rt,buildSelection:Ne})},[L]),H=o(Ne=>{L(rt=>({...rt,buildPending:Ne(rt.buildPending)}))},"changeBuildPending"),X=!!x.data?.hardware_enabled,
V=w&&(!!f.data||f.isError),Q=r.state!=="ready"&&!r.reconciling,$=E.find(Ne=>Ne.id==="toolchain"),q=w&&$?.state==="todo",le=r.state==="ready"&&w,ce=Yp({ctx:e,enabled:le,polling:le&&q}),ie=ck({ctx:e,installing:ce.
starting||ce.busy,installError:ce.updateBlock,confirmInstallIdle:ce.confirmIdle,maintain:r.request,running:le,status:x}),Ee=Qn(w?ft:null);ek({doctor:f,install:ce,setPolling:n,studioActive:le,toolchainStep:$});
let j=o((Ne,rt=null)=>{if(!P.some(mr=>mr.id===Ne))return;let Ws=o(()=>{d(mr=>Ne===mr.page&&rt===null?mr:am(Ne,mr.visit+1,rt)),ve(e,"page",Ne)},"visitPage");B&&(Ne!==p||rt!==null)?B.leave(Ws):Ws()},"go"),
te=G(j);te.current=j,I(()=>Af((Ne,rt)=>te.current(Ne,rt)),[]),I(()=>{r.state==="arrival"&&te.current("build","new")},[r.state]);let ae=o(()=>nk(s,x,g),"refresh"),ke=o(()=>{l({hardwareWanted:!0}),D.navigate(
Lo)},"setUpDevice"),ye=H1({backend:u,canOpenPlayer:h,status:x,page:A,buildPlayer:B}),{pageLive:ne,frameRef:Y,readMetadata:J,retainingBuild:de,actionsReady:re,canUseBackend:pe,canHandoff:Te,canMovePlayer:Ve}=ye,
[Fe,Ce]=N(!1),oe=String(se(Sa).id),xe=Jc(e),De=Qp({canUseBackend:pe,ready:re,scope:ye.metadataScope,onSignedIn:ae}),Ae=iu(e,au,Ba(x.data?.doctorTarget?.route??null,h)),me=X1({...ye,canOpenPlayer:h,ctx:e,
gated:Q,go:j,isCurrentGateway:g,optionsOpen:Fe,page:A,running:w}),$e=de||!w&&me.playerVisible,We={ambientStudio:!!C,ctx:e,page:A,go:j,refresh:ae,refreshing:S,backend:u,doctor:f,gateway:b,status:x,viaProfile:v,
install:ce,pluginUpdate:ie,hardwareOn:X,setUpDevice:ke,buildSelection:R,buildPending:T,buildPlayer:B,retainingBuild:de,changeBuildPending:H,selectBuild:z,games:me.shelf,gameList:me.gameList,libraryError:me.
libraryError,gamesChanged:o(()=>{s.invalidateQueries({queryKey:[W,"games"]})},"gamesChanged"),play:me.play,player:{game:me.game,gameError:me.gameError,query:me.player,focused:me.bridge.focused,rebuilt:me.
rebuilt,capturesOpen:me.capturesOpen,ask:me.ask,fullScreen:o(()=>{me.stageRef.current?.requestFullscreen?.()?.catch?.(()=>{})},"fullScreen"),later:o(()=>me.setDismissed(me.currentBuild),"later"),reload:o(
()=>me.setEmu(Ne=>({id:me.game.id,reload:Ne.reload+1})),"reload"),refresh:o(()=>{ae(),me.setEmu(Ne=>({id:Ne.id,reload:Ne.reload+1}))},"refresh"),toggleCaptures:o(()=>me.setCapturesOpen(Ne=>!Ne),"toggl\
eCaptures")}},qe=!Q&&(w||$e),mn=w?null:a(K1,{backend:u,gateway:b,onRefresh:ae,refreshing:S,status:x},"off"),Xe=qe?a(Fr.Provider,{value:{key:ye.playerTarget,actionsReady:re,canUseBackend:pe},children:a(
W1,{page:K,shell:We},A)},"page"):Q?a(ou,{flow:r,ctx:e},"first-run"):mn,Ft=Q?"cs-fr-pad":qe?K.pad??null:null,fn=w&&V&&!Q?E.find(Ne=>!Ne.hardware&&!Ne.complete):null,ur=qe&&K.OverPlayer?a(K.OverPlayer,{
shell:We},"over"):null,Dn=me.showPlayerStage||me.frameKey?ne?a(Lr,{ctx:e,frameKey:me.frameKey,frameRef:Y,game:me.game,gameError:me.gameError,onLoad:me.onFrameLoad,player:me.player,ready:me.bridge.frame.
ready,stageRef:me.stageRef,visible:me.playerVisible,over:ur},"player"):me.onEmulator?a(ks,{onBring:o(()=>zt("page"),"onBring"),where:"Playing beside the chat"},"player"):null:null;return a(fm,{className:"\
h-full",style:{height:"100%"},children:m("div",{className:"cs-page","data-page":A,"data-first-run-handoff":r.arrived||void 0,inert:r.reconciling||void 0,style:{visibility:r.reconciling?"hidden":void 0,
"--cs-hermes":`url("${g1.hermes}")`,"--cs-cart":Ee?`url("${Ee.cart}")`:void 0},children:[a(Bc,{},"style"),!Q&&a(rk,{update:ie},"update-card"),!Q&&a(ok,{update:ie},"update-dialog"),a(Z1,{reset:xe},"res\
et-run"),Q?null:a(E1,{nav:{page:A,playing:!!(Dn&&me.game&&me.player.data?.url)},onGo:o(Ne=>{Ce(!1),j(Ne)},"onGo"),onRefresh:ae,options:{open:Fe,toggle:o(()=>Ce(Ne=>!Ne),"toggle")},pages:P,update:ie,viaProfile:v},
"nav"),m("div",{className:["cs-pad",Ft,!Q&&Fe?"cs-opt-open":null].filter(Boolean).join(" "),children:[a(v1,{ctx:e},"background"),!Q&&Fe?a(U1,{ctx:e,onClose:o(()=>Ce(!1),"onClose"),studio:{games:me.gameList,
read:J,ready:re,scope:ye.metadataScope,status:x.data,statusKey:y,steps:E,updateSetup:l,deviceSoftware:Ae,reset:xe}},oe):null,fn?a(Vp,{step:fn,profile:x.data?.profile,signIn:De},"repair"):null,Xe,Q?null:
Dn,!Q&&Ft&&Te&&me.selected&&K.BelowPlayer?a(K.BelowPlayer,{shell:We,canMovePlayer:Ve},"side"):null,!Q&&$e?mn:null,Ft?null:a(yb,{ctx:e},"foot")]},"pad")]})})}o(t2,"StudioContents");var Sie={id:W,name:"hermretro",register(e){vf(e),i1(e),e.registerSettingsPage?.({id:"settings",title:"hermretro",icon:"game",render:o(()=>a(f1,{ctx:e}),"render")}),e.registerMany([{id:"page",area:um,data:{
path:Go},render:o(()=>a(dk,{ctx:e}),"render")},{id:"nav",area:gm,order:60,data:{codicon:"game",label:"HermRetro",path:Go}},{id:"open",area:pm,data:{id:`${W}.open`,label:"hermretro: Open",keywords:["ch\
romatic","modretro","game boy","gbc","gb studio","rom","cartridge"],run:o(()=>D.navigate(Go),"run")}}])}};export{Sie as default};
