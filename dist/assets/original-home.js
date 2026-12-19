(()=>{var y1=Object.create;var Sh=Object.defineProperty;var _1=Object.getOwnPropertyDescriptor;var S1=Object.getOwnPropertyNames;var M1=Object.getPrototypeOf,b1=Object.prototype.hasOwnProperty;var Mh=(t,e)=>()=>(t&&(e=t(t=0)),e);var wn=(t,e)=>()=>(e||t((e={exports:{}}).exports,e),e.exports),C1=(t,e)=>{for(var a in e)Sh(t,a,{get:e[a],enumerable:!0})},L1=(t,e,a,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of S1(e))!b1.call(t,i)&&i!==a&&Sh(t,i,{get:()=>e[i],enumerable:!(n=_1(e,i))||n.enumerable});return t};var Ke=(t,e,a)=>(a=t!=null?y1(M1(t)):{},L1(e||!t||!t.__esModule?Sh(a,"default",{value:t,enumerable:!0}):a,t));var u0=wn(Dt=>{"use strict";function Ah(t,e){var a=t.length;t.push(e);e:for(;0<a;){var n=a-1>>>1,i=t[n];if(0<Nu(i,e))t[n]=e,t[a]=i,a=n;else break e}}function En(t){return t.length===0?null:t[0]}function zu(t){if(t.length===0)return null;var e=t[0],a=t.pop();if(a!==e){t[0]=a;e:for(var n=0,i=t.length,s=i>>>1;n<s;){var r=2*(n+1)-1,o=t[r],l=r+1,u=t[l];if(0>Nu(o,a))l<i&&0>Nu(u,o)?(t[n]=u,t[l]=a,n=l):(t[n]=o,t[r]=a,n=r);else if(l<i&&0>Nu(u,a))t[n]=u,t[l]=a,n=l;else break e}}return e}function Nu(t,e){var a=t.sortIndex-e.sortIndex;return a!==0?a:t.id-e.id}Dt.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(e0=performance,Dt.unstable_now=function(){return e0.now()}):(bh=Date,t0=bh.now(),Dt.unstable_now=function(){return bh.now()-t0});var e0,bh,t0,Xn=[],Ei=[],A1=1,en=null,la=3,Th=!1,zo=!1,ko=!1,wh=!1,i0=typeof setTimeout=="function"?setTimeout:null,s0=typeof clearTimeout=="function"?clearTimeout:null,a0=typeof setImmediate<"u"?setImmediate:null;function Fu(t){for(var e=En(Ei);e!==null;){if(e.callback===null)zu(Ei);else if(e.startTime<=t)zu(Ei),e.sortIndex=e.expirationTime,Ah(Xn,e);else break;e=En(Ei)}}function Eh(t){if(ko=!1,Fu(t),!zo)if(En(Xn)!==null)zo=!0,fr||(fr=!0,cr());else{var e=En(Ei);e!==null&&Ih(Eh,e.startTime-t)}}var fr=!1,Ho=-1,r0=5,o0=-1;function l0(){return wh?!0:!(Dt.unstable_now()-o0<r0)}function Ch(){if(wh=!1,fr){var t=Dt.unstable_now();o0=t;var e=!0;try{e:{zo=!1,ko&&(ko=!1,s0(Ho),Ho=-1),Th=!0;var a=la;try{t:{for(Fu(t),en=En(Xn);en!==null&&!(en.expirationTime>t&&l0());){var n=en.callback;if(typeof n=="function"){en.callback=null,la=en.priorityLevel;var i=n(en.expirationTime<=t);if(t=Dt.unstable_now(),typeof i=="function"){en.callback=i,Fu(t),e=!0;break t}en===En(Xn)&&zu(Xn),Fu(t)}else zu(Xn);en=En(Xn)}if(en!==null)e=!0;else{var s=En(Ei);s!==null&&Ih(Eh,s.startTime-t),e=!1}}break e}finally{en=null,la=a,Th=!1}e=void 0}}finally{e?cr():fr=!1}}}var cr;typeof a0=="function"?cr=function(){a0(Ch)}:typeof MessageChannel<"u"?(Lh=new MessageChannel,n0=Lh.port2,Lh.port1.onmessage=Ch,cr=function(){n0.postMessage(null)}):cr=function(){i0(Ch,0)};var Lh,n0;function Ih(t,e){Ho=i0(function(){t(Dt.unstable_now())},e)}Dt.unstable_IdlePriority=5;Dt.unstable_ImmediatePriority=1;Dt.unstable_LowPriority=4;Dt.unstable_NormalPriority=3;Dt.unstable_Profiling=null;Dt.unstable_UserBlockingPriority=2;Dt.unstable_cancelCallback=function(t){t.callback=null};Dt.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):r0=0<t?Math.floor(1e3/t):5};Dt.unstable_getCurrentPriorityLevel=function(){return la};Dt.unstable_next=function(t){switch(la){case 1:case 2:case 3:var e=3;break;default:e=la}var a=la;la=e;try{return t()}finally{la=a}};Dt.unstable_requestPaint=function(){wh=!0};Dt.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var a=la;la=t;try{return e()}finally{la=a}};Dt.unstable_scheduleCallback=function(t,e,a){var n=Dt.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?n+a:n):a=n,t){case 1:var i=-1;break;case 2:i=250;break;case 5:i=1073741823;break;case 4:i=1e4;break;default:i=5e3}return i=a+i,t={id:A1++,callback:e,priorityLevel:t,startTime:a,expirationTime:i,sortIndex:-1},a>n?(t.sortIndex=a,Ah(Ei,t),En(Xn)===null&&t===En(Ei)&&(ko?(s0(Ho),Ho=-1):ko=!0,Ih(Eh,a-n))):(t.sortIndex=i,Ah(Xn,t),zo||Th||(zo=!0,fr||(fr=!0,cr()))),t};Dt.unstable_shouldYield=l0;Dt.unstable_wrapCallback=function(t){var e=la;return function(){var a=la;la=e;try{return t.apply(this,arguments)}finally{la=a}}}});var f0=wn((TR,c0)=>{"use strict";c0.exports=u0()});var M0=wn(qe=>{"use strict";var Uh=Symbol.for("react.transitional.element"),T1=Symbol.for("react.portal"),w1=Symbol.for("react.fragment"),E1=Symbol.for("react.strict_mode"),I1=Symbol.for("react.profiler"),R1=Symbol.for("react.consumer"),D1=Symbol.for("react.context"),U1=Symbol.for("react.forward_ref"),P1=Symbol.for("react.suspense"),B1=Symbol.for("react.memo"),g0=Symbol.for("react.lazy"),O1=Symbol.for("react.activity"),d0=Symbol.iterator;function N1(t){return t===null||typeof t!="object"?null:(t=d0&&t[d0]||t["@@iterator"],typeof t=="function"?t:null)}var x0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},v0=Object.assign,y0={};function hr(t,e,a){this.props=t,this.context=e,this.refs=y0,this.updater=a||x0}hr.prototype.isReactComponent={};hr.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};hr.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function _0(){}_0.prototype=hr.prototype;function Ph(t,e,a){this.props=t,this.context=e,this.refs=y0,this.updater=a||x0}var Bh=Ph.prototype=new _0;Bh.constructor=Ph;v0(Bh,hr.prototype);Bh.isPureReactComponent=!0;var h0=Array.isArray;function Dh(){}var At={H:null,A:null,T:null,S:null},S0=Object.prototype.hasOwnProperty;function Oh(t,e,a){var n=a.ref;return{$$typeof:Uh,type:t,key:e,ref:n!==void 0?n:null,props:a}}function F1(t,e){return Oh(t.type,e,t.props)}function Nh(t){return typeof t=="object"&&t!==null&&t.$$typeof===Uh}function z1(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(a){return e[a]})}var p0=/\/+/g;function Rh(t,e){return typeof t=="object"&&t!==null&&t.key!=null?z1(""+t.key):e.toString(36)}function k1(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(Dh,Dh):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function dr(t,e,a,n,i){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var r=!1;if(t===null)r=!0;else switch(s){case"bigint":case"string":case"number":r=!0;break;case"object":switch(t.$$typeof){case Uh:case T1:r=!0;break;case g0:return r=t._init,dr(r(t._payload),e,a,n,i)}}if(r)return i=i(t),r=n===""?"."+Rh(t,0):n,h0(i)?(a="",r!=null&&(a=r.replace(p0,"$&/")+"/"),dr(i,e,a,"",function(u){return u})):i!=null&&(Nh(i)&&(i=F1(i,a+(i.key==null||t&&t.key===i.key?"":(""+i.key).replace(p0,"$&/")+"/")+r)),e.push(i)),1;r=0;var o=n===""?".":n+":";if(h0(t))for(var l=0;l<t.length;l++)n=t[l],s=o+Rh(n,l),r+=dr(n,e,a,s,i);else if(l=N1(t),typeof l=="function")for(t=l.call(t),l=0;!(n=t.next()).done;)n=n.value,s=o+Rh(n,l++),r+=dr(n,e,a,s,i);else if(s==="object"){if(typeof t.then=="function")return dr(k1(t),e,a,n,i);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return r}function ku(t,e,a){if(t==null)return t;var n=[],i=0;return dr(t,n,"","",function(s){return e.call(a,s,i++)}),n}function H1(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(a){(t._status===0||t._status===-1)&&(t._status=1,t._result=a)},function(a){(t._status===0||t._status===-1)&&(t._status=2,t._result=a)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var m0=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},V1={map:ku,forEach:function(t,e,a){ku(t,function(){e.apply(this,arguments)},a)},count:function(t){var e=0;return ku(t,function(){e++}),e},toArray:function(t){return ku(t,function(e){return e})||[]},only:function(t){if(!Nh(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};qe.Activity=O1;qe.Children=V1;qe.Component=hr;qe.Fragment=w1;qe.Profiler=I1;qe.PureComponent=Ph;qe.StrictMode=E1;qe.Suspense=P1;qe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=At;qe.__COMPILER_RUNTIME={__proto__:null,c:function(t){return At.H.useMemoCache(t)}};qe.cache=function(t){return function(){return t.apply(null,arguments)}};qe.cacheSignal=function(){return null};qe.cloneElement=function(t,e,a){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var n=v0({},t.props),i=t.key;if(e!=null)for(s in e.key!==void 0&&(i=""+e.key),e)!S0.call(e,s)||s==="key"||s==="__self"||s==="__source"||s==="ref"&&e.ref===void 0||(n[s]=e[s]);var s=arguments.length-2;if(s===1)n.children=a;else if(1<s){for(var r=Array(s),o=0;o<s;o++)r[o]=arguments[o+2];n.children=r}return Oh(t.type,i,n)};qe.createContext=function(t){return t={$$typeof:D1,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:R1,_context:t},t};qe.createElement=function(t,e,a){var n,i={},s=null;if(e!=null)for(n in e.key!==void 0&&(s=""+e.key),e)S0.call(e,n)&&n!=="key"&&n!=="__self"&&n!=="__source"&&(i[n]=e[n]);var r=arguments.length-2;if(r===1)i.children=a;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];i.children=o}if(t&&t.defaultProps)for(n in r=t.defaultProps,r)i[n]===void 0&&(i[n]=r[n]);return Oh(t,s,i)};qe.createRef=function(){return{current:null}};qe.forwardRef=function(t){return{$$typeof:U1,render:t}};qe.isValidElement=Nh;qe.lazy=function(t){return{$$typeof:g0,_payload:{_status:-1,_result:t},_init:H1}};qe.memo=function(t,e){return{$$typeof:B1,type:t,compare:e===void 0?null:e}};qe.startTransition=function(t){var e=At.T,a={};At.T=a;try{var n=t(),i=At.S;i!==null&&i(a,n),typeof n=="object"&&n!==null&&typeof n.then=="function"&&n.then(Dh,m0)}catch(s){m0(s)}finally{e!==null&&a.types!==null&&(e.types=a.types),At.T=e}};qe.unstable_useCacheRefresh=function(){return At.H.useCacheRefresh()};qe.use=function(t){return At.H.use(t)};qe.useActionState=function(t,e,a){return At.H.useActionState(t,e,a)};qe.useCallback=function(t,e){return At.H.useCallback(t,e)};qe.useContext=function(t){return At.H.useContext(t)};qe.useDebugValue=function(){};qe.useDeferredValue=function(t,e){return At.H.useDeferredValue(t,e)};qe.useEffect=function(t,e){return At.H.useEffect(t,e)};qe.useEffectEvent=function(t){return At.H.useEffectEvent(t)};qe.useId=function(){return At.H.useId()};qe.useImperativeHandle=function(t,e,a){return At.H.useImperativeHandle(t,e,a)};qe.useInsertionEffect=function(t,e){return At.H.useInsertionEffect(t,e)};qe.useLayoutEffect=function(t,e){return At.H.useLayoutEffect(t,e)};qe.useMemo=function(t,e){return At.H.useMemo(t,e)};qe.useOptimistic=function(t,e){return At.H.useOptimistic(t,e)};qe.useReducer=function(t,e,a){return At.H.useReducer(t,e,a)};qe.useRef=function(t){return At.H.useRef(t)};qe.useState=function(t){return At.H.useState(t)};qe.useSyncExternalStore=function(t,e,a){return At.H.useSyncExternalStore(t,e,a)};qe.useTransition=function(){return At.H.useTransition()};qe.version="19.2.5"});var ma=wn((ER,b0)=>{"use strict";b0.exports=M0()});var L0=wn(xa=>{"use strict";var G1=ma();function C0(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ii(){}var ga={d:{f:Ii,r:function(){throw Error(C0(522))},D:Ii,C:Ii,L:Ii,m:Ii,X:Ii,S:Ii,M:Ii},p:0,findDOMNode:null},q1=Symbol.for("react.portal");function W1(t,e,a){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:q1,key:n==null?null:""+n,children:t,containerInfo:e,implementation:a}}var Vo=G1.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Hu(t,e){if(t==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}xa.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=ga;xa.createPortal=function(t,e){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(C0(299));return W1(t,e,null,a)};xa.flushSync=function(t){var e=Vo.T,a=ga.p;try{if(Vo.T=null,ga.p=2,t)return t()}finally{Vo.T=e,ga.p=a,ga.d.f()}};xa.preconnect=function(t,e){typeof t=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,ga.d.C(t,e))};xa.prefetchDNS=function(t){typeof t=="string"&&ga.d.D(t)};xa.preinit=function(t,e){if(typeof t=="string"&&e&&typeof e.as=="string"){var a=e.as,n=Hu(a,e.crossOrigin),i=typeof e.integrity=="string"?e.integrity:void 0,s=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;a==="style"?ga.d.S(t,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:n,integrity:i,fetchPriority:s}):a==="script"&&ga.d.X(t,{crossOrigin:n,integrity:i,fetchPriority:s,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};xa.preinitModule=function(t,e){if(typeof t=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var a=Hu(e.as,e.crossOrigin);ga.d.M(t,{crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0})}}else e==null&&ga.d.M(t)};xa.preload=function(t,e){if(typeof t=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var a=e.as,n=Hu(a,e.crossOrigin);ga.d.L(t,a,{crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};xa.preloadModule=function(t,e){if(typeof t=="string")if(e){var a=Hu(e.as,e.crossOrigin);ga.d.m(t,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0})}else ga.d.m(t)};xa.requestFormReset=function(t){ga.d.r(t)};xa.unstable_batchedUpdates=function(t,e){return t(e)};xa.useFormState=function(t,e,a){return Vo.H.useFormState(t,e,a)};xa.useFormStatus=function(){return Vo.H.useHostTransitionStatus()};xa.version="19.2.5"});var Vu=wn((RR,T0)=>{"use strict";function A0(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(A0)}catch(t){console.error(t)}}A0(),T0.exports=L0()});var zS=wn(pf=>{"use strict";var Jt=f0(),$v=ma(),X1=Vu();function Y(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ey(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function wl(t){var e=t,a=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(a=e.return),t=e.return;while(t)}return e.tag===3?a:null}function ty(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function ay(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function w0(t){if(wl(t)!==t)throw Error(Y(188))}function Y1(t){var e=t.alternate;if(!e){if(e=wl(t),e===null)throw Error(Y(188));return e!==t?null:t}for(var a=t,n=e;;){var i=a.return;if(i===null)break;var s=i.alternate;if(s===null){if(n=i.return,n!==null){a=n;continue}break}if(i.child===s.child){for(s=i.child;s;){if(s===a)return w0(i),t;if(s===n)return w0(i),e;s=s.sibling}throw Error(Y(188))}if(a.return!==n.return)a=i,n=s;else{for(var r=!1,o=i.child;o;){if(o===a){r=!0,a=i,n=s;break}if(o===n){r=!0,n=i,a=s;break}o=o.sibling}if(!r){for(o=s.child;o;){if(o===a){r=!0,a=s,n=i;break}if(o===n){r=!0,n=s,a=i;break}o=o.sibling}if(!r)throw Error(Y(189))}}if(a.alternate!==n)throw Error(Y(190))}if(a.tag!==3)throw Error(Y(188));return a.stateNode.current===a?t:e}function ny(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=ny(t),e!==null)return e;t=t.sibling}return null}var Et=Object.assign,Z1=Symbol.for("react.element"),Gu=Symbol.for("react.transitional.element"),Jo=Symbol.for("react.portal"),yr=Symbol.for("react.fragment"),iy=Symbol.for("react.strict_mode"),xp=Symbol.for("react.profiler"),sy=Symbol.for("react.consumer"),ei=Symbol.for("react.context"),dm=Symbol.for("react.forward_ref"),vp=Symbol.for("react.suspense"),yp=Symbol.for("react.suspense_list"),hm=Symbol.for("react.memo"),Ri=Symbol.for("react.lazy");Symbol.for("react.scope");var _p=Symbol.for("react.activity");Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var K1=Symbol.for("react.memo_cache_sentinel");Symbol.for("react.view_transition");var E0=Symbol.iterator;function Go(t){return t===null||typeof t!="object"?null:(t=E0&&t[E0]||t["@@iterator"],typeof t=="function"?t:null)}var J1=Symbol.for("react.client.reference");function Sp(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===J1?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case yr:return"Fragment";case xp:return"Profiler";case iy:return"StrictMode";case vp:return"Suspense";case yp:return"SuspenseList";case _p:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case Jo:return"Portal";case ei:return t.displayName||"Context";case sy:return(t._context.displayName||"Context")+".Consumer";case dm:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case hm:return e=t.displayName||null,e!==null?e:Sp(t.type)||"Memo";case Ri:e=t._payload,t=t._init;try{return Sp(t(e))}catch{}}return null}var jo=Array.isArray,Ne=$v.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ut=X1.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ts={pending:!1,data:null,method:null,action:null},Mp=[],_r=-1;function Pn(t){return{current:t}}function ta(t){0>_r||(t.current=Mp[_r],Mp[_r]=null,_r--)}function Ct(t,e){_r++,Mp[_r]=t.current,t.current=e}var Un=Pn(null),pl=Pn(null),Vi=Pn(null),Mc=Pn(null);function bc(t,e){switch(Ct(Vi,e),Ct(pl,t),Ct(Un,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?Ov(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=Ov(e),t=LS(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}ta(Un),Ct(Un,t)}function Fr(){ta(Un),ta(pl),ta(Vi)}function bp(t){t.memoizedState!==null&&Ct(Mc,t);var e=Un.current,a=LS(e,t.type);e!==a&&(Ct(pl,t),Ct(Un,a))}function Cc(t){pl.current===t&&(ta(Un),ta(pl)),Mc.current===t&&(ta(Mc),Ll._currentValue=Ts)}var Fh,I0;function bs(t){if(Fh===void 0)try{throw Error()}catch(a){var e=a.stack.trim().match(/\n( *(at )?)/);Fh=e&&e[1]||"",I0=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Fh+t+I0}var zh=!1;function kh(t,e){if(!t||zh)return"";zh=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(e){var h=function(){throw Error()};if(Object.defineProperty(h.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(h,[])}catch(p){var d=p}Reflect.construct(t,[],h)}else{try{h.call()}catch(p){d=p}t.call(h.prototype)}}else{try{throw Error()}catch(p){d=p}(h=t())&&typeof h.catch=="function"&&h.catch(function(){})}}catch(p){if(p&&d&&typeof p.stack=="string")return[p.stack,d.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var s=n.DetermineComponentFrameRoot(),r=s[0],o=s[1];if(r&&o){var l=r.split(`
`),u=o.split(`
`);for(i=n=0;n<l.length&&!l[n].includes("DetermineComponentFrameRoot");)n++;for(;i<u.length&&!u[i].includes("DetermineComponentFrameRoot");)i++;if(n===l.length||i===u.length)for(n=l.length-1,i=u.length-1;1<=n&&0<=i&&l[n]!==u[i];)i--;for(;1<=n&&0<=i;n--,i--)if(l[n]!==u[i]){if(n!==1||i!==1)do if(n--,i--,0>i||l[n]!==u[i]){var c=`
`+l[n].replace(" at new "," at ");return t.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",t.displayName)),c}while(1<=n&&0<=i);break}}}finally{zh=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?bs(a):""}function j1(t,e){switch(t.tag){case 26:case 27:case 5:return bs(t.type);case 16:return bs("Lazy");case 13:return t.child!==e&&e!==null?bs("Suspense Fallback"):bs("Suspense");case 19:return bs("SuspenseList");case 0:case 15:return kh(t.type,!1);case 11:return kh(t.type.render,!1);case 1:return kh(t.type,!0);case 31:return bs("Activity");default:return""}}function R0(t){try{var e="",a=null;do e+=j1(t,a),a=t,t=t.return;while(t);return e}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var Cp=Object.prototype.hasOwnProperty,pm=Jt.unstable_scheduleCallback,Hh=Jt.unstable_cancelCallback,Q1=Jt.unstable_shouldYield,$1=Jt.unstable_requestPaint,Fa=Jt.unstable_now,eC=Jt.unstable_getCurrentPriorityLevel,ry=Jt.unstable_ImmediatePriority,oy=Jt.unstable_UserBlockingPriority,Lc=Jt.unstable_NormalPriority,tC=Jt.unstable_LowPriority,ly=Jt.unstable_IdlePriority,aC=Jt.log,nC=Jt.unstable_setDisableYieldValue,El=null,za=null;function Ni(t){if(typeof aC=="function"&&nC(t),za&&typeof za.setStrictMode=="function")try{za.setStrictMode(El,t)}catch{}}var ka=Math.clz32?Math.clz32:rC,iC=Math.log,sC=Math.LN2;function rC(t){return t>>>=0,t===0?32:31-(iC(t)/sC|0)|0}var qu=256,Wu=262144,Xu=4194304;function Cs(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function jc(t,e,a){var n=t.pendingLanes;if(n===0)return 0;var i=0,s=t.suspendedLanes,r=t.pingedLanes;t=t.warmLanes;var o=n&134217727;return o!==0?(n=o&~s,n!==0?i=Cs(n):(r&=o,r!==0?i=Cs(r):a||(a=o&~t,a!==0&&(i=Cs(a))))):(o=n&~s,o!==0?i=Cs(o):r!==0?i=Cs(r):a||(a=n&~t,a!==0&&(i=Cs(a)))),i===0?0:e!==0&&e!==i&&(e&s)===0&&(s=i&-i,a=e&-e,s>=a||s===32&&(a&4194048)!==0)?e:i}function Il(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function oC(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function uy(){var t=Xu;return Xu<<=1,(Xu&62914560)===0&&(Xu=4194304),t}function Vh(t){for(var e=[],a=0;31>a;a++)e.push(t);return e}function Rl(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function lC(t,e,a,n,i,s){var r=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var o=t.entanglements,l=t.expirationTimes,u=t.hiddenUpdates;for(a=r&~a;0<a;){var c=31-ka(a),h=1<<c;o[c]=0,l[c]=-1;var d=u[c];if(d!==null)for(u[c]=null,c=0;c<d.length;c++){var p=d[c];p!==null&&(p.lane&=-536870913)}a&=~h}n!==0&&cy(t,n,0),s!==0&&i===0&&t.tag!==0&&(t.suspendedLanes|=s&~(r&~e))}function cy(t,e,a){t.pendingLanes|=e,t.suspendedLanes&=~e;var n=31-ka(e);t.entangledLanes|=e,t.entanglements[n]=t.entanglements[n]|1073741824|a&261930}function fy(t,e){var a=t.entangledLanes|=e;for(t=t.entanglements;a;){var n=31-ka(a),i=1<<n;i&e|t[n]&e&&(t[n]|=e),a&=~i}}function dy(t,e){var a=e&-e;return a=(a&42)!==0?1:mm(a),(a&(t.suspendedLanes|e))!==0?0:a}function mm(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function gm(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function hy(){var t=ut.p;return t!==0?t:(t=window.event,t===void 0?32:OS(t.type))}function D0(t,e){var a=ut.p;try{return ut.p=t,e()}finally{ut.p=a}}var ts=Math.random().toString(36).slice(2),ia="__reactFiber$"+ts,Aa="__reactProps$"+ts,Kr="__reactContainer$"+ts,Lp="__reactEvents$"+ts,uC="__reactListeners$"+ts,cC="__reactHandles$"+ts,U0="__reactResources$"+ts,Dl="__reactMarker$"+ts;function xm(t){delete t[ia],delete t[Aa],delete t[Lp],delete t[uC],delete t[cC]}function Sr(t){var e=t[ia];if(e)return e;for(var a=t.parentNode;a;){if(e=a[Kr]||a[ia]){if(a=e.alternate,e.child!==null||a!==null&&a.child!==null)for(t=Hv(t);t!==null;){if(a=t[ia])return a;t=Hv(t)}return e}t=a,a=t.parentNode}return null}function Jr(t){if(t=t[ia]||t[Kr]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function Qo(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(Y(33))}function Rr(t){var e=t[U0];return e||(e=t[U0]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function ea(t){t[Dl]=!0}var py=new Set,my={};function Ns(t,e){zr(t,e),zr(t+"Capture",e)}function zr(t,e){for(my[t]=e,t=0;t<e.length;t++)py.add(e[t])}var fC=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),P0={},B0={};function dC(t){return Cp.call(B0,t)?!0:Cp.call(P0,t)?!1:fC.test(t)?B0[t]=!0:(P0[t]=!0,!1)}function oc(t,e,a){if(dC(e))if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var n=e.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,""+a)}}function Yu(t,e,a){if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,""+a)}}function Yn(t,e,a,n){if(n===null)t.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(e,a,""+n)}}function an(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function gy(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function hC(t,e,a){var n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return i.call(this)},set:function(r){a=""+r,s.call(this,r)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(r){a=""+r},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Ap(t){if(!t._valueTracker){var e=gy(t)?"checked":"value";t._valueTracker=hC(t,e,""+t[e])}}function xy(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var a=e.getValue(),n="";return t&&(n=gy(t)?t.checked?"true":"false":t.value),t=n,t!==a?(e.setValue(t),!0):!1}function Ac(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var pC=/[\n"\\]/g;function rn(t){return t.replace(pC,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Tp(t,e,a,n,i,s,r,o){t.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?t.type=r:t.removeAttribute("type"),e!=null?r==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+an(e)):t.value!==""+an(e)&&(t.value=""+an(e)):r!=="submit"&&r!=="reset"||t.removeAttribute("value"),e!=null?wp(t,r,an(e)):a!=null?wp(t,r,an(a)):n!=null&&t.removeAttribute("value"),i==null&&s!=null&&(t.defaultChecked=!!s),i!=null&&(t.checked=i&&typeof i!="function"&&typeof i!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?t.name=""+an(o):t.removeAttribute("name")}function vy(t,e,a,n,i,s,r,o){if(s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(t.type=s),e!=null||a!=null){if(!(s!=="submit"&&s!=="reset"||e!=null)){Ap(t);return}a=a!=null?""+an(a):"",e=e!=null?""+an(e):a,o||e===t.value||(t.value=e),t.defaultValue=e}n=n??i,n=typeof n!="function"&&typeof n!="symbol"&&!!n,t.checked=o?t.checked:!!n,t.defaultChecked=!!n,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(t.name=r),Ap(t)}function wp(t,e,a){e==="number"&&Ac(t.ownerDocument)===t||t.defaultValue===""+a||(t.defaultValue=""+a)}function Dr(t,e,a,n){if(t=t.options,e){e={};for(var i=0;i<a.length;i++)e["$"+a[i]]=!0;for(a=0;a<t.length;a++)i=e.hasOwnProperty("$"+t[a].value),t[a].selected!==i&&(t[a].selected=i),i&&n&&(t[a].defaultSelected=!0)}else{for(a=""+an(a),e=null,i=0;i<t.length;i++){if(t[i].value===a){t[i].selected=!0,n&&(t[i].defaultSelected=!0);return}e!==null||t[i].disabled||(e=t[i])}e!==null&&(e.selected=!0)}}function yy(t,e,a){if(e!=null&&(e=""+an(e),e!==t.value&&(t.value=e),a==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=a!=null?""+an(a):""}function _y(t,e,a,n){if(e==null){if(n!=null){if(a!=null)throw Error(Y(92));if(jo(n)){if(1<n.length)throw Error(Y(93));n=n[0]}a=n}a==null&&(a=""),e=a}a=an(e),t.defaultValue=a,n=t.textContent,n===a&&n!==""&&n!==null&&(t.value=n),Ap(t)}function kr(t,e){if(e){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=e;return}}t.textContent=e}var mC=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function O0(t,e,a){var n=e.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":n?t.setProperty(e,a):typeof a!="number"||a===0||mC.has(e)?e==="float"?t.cssFloat=a:t[e]=(""+a).trim():t[e]=a+"px"}function Sy(t,e,a){if(e!=null&&typeof e!="object")throw Error(Y(62));if(t=t.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||e!=null&&e.hasOwnProperty(n)||(n.indexOf("--")===0?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="");for(var i in e)n=e[i],e.hasOwnProperty(i)&&a[i]!==n&&O0(t,i,n)}else for(var s in e)e.hasOwnProperty(s)&&O0(t,s,e[s])}function vm(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var gC=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),xC=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function lc(t){return xC.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function ti(){}var Ep=null;function ym(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Mr=null,Ur=null;function N0(t){var e=Jr(t);if(e&&(t=e.stateNode)){var a=t[Aa]||null;e:switch(t=e.stateNode,e.type){case"input":if(Tp(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),e=a.name,a.type==="radio"&&e!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+rn(""+e)+'"][type="radio"]'),e=0;e<a.length;e++){var n=a[e];if(n!==t&&n.form===t.form){var i=n[Aa]||null;if(!i)throw Error(Y(90));Tp(n,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(e=0;e<a.length;e++)n=a[e],n.form===t.form&&xy(n)}break e;case"textarea":yy(t,a.value,a.defaultValue);break e;case"select":e=a.value,e!=null&&Dr(t,!!a.multiple,e,!1)}}}var Gh=!1;function My(t,e,a){if(Gh)return t(e,a);Gh=!0;try{var n=t(e);return n}finally{if(Gh=!1,(Mr!==null||Ur!==null)&&(cf(),Mr&&(e=Mr,t=Ur,Ur=Mr=null,N0(e),t)))for(e=0;e<t.length;e++)N0(t[e])}}function ml(t,e){var a=t.stateNode;if(a===null)return null;var n=a[Aa]||null;if(n===null)return null;a=n[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(t=t.type,n=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!n;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(Y(231,e,typeof a));return a}var ri=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ip=!1;if(ri)try{pr={},Object.defineProperty(pr,"passive",{get:function(){Ip=!0}}),window.addEventListener("test",pr,pr),window.removeEventListener("test",pr,pr)}catch{Ip=!1}var pr,Fi=null,_m=null,uc=null;function by(){if(uc)return uc;var t,e=_m,a=e.length,n,i="value"in Fi?Fi.value:Fi.textContent,s=i.length;for(t=0;t<a&&e[t]===i[t];t++);var r=a-t;for(n=1;n<=r&&e[a-n]===i[s-n];n++);return uc=i.slice(t,1<n?1-n:void 0)}function cc(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Zu(){return!0}function F0(){return!1}function Ta(t){function e(a,n,i,s,r){this._reactName=a,this._targetInst=i,this.type=n,this.nativeEvent=s,this.target=r,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(a=t[o],this[o]=a?a(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Zu:F0,this.isPropagationStopped=F0,this}return Et(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Zu)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Zu)},persist:function(){},isPersistent:Zu}),e}var Fs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Qc=Ta(Fs),Ul=Et({},Fs,{view:0,detail:0}),vC=Ta(Ul),qh,Wh,qo,$c=Et({},Ul,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Sm,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==qo&&(qo&&t.type==="mousemove"?(qh=t.screenX-qo.screenX,Wh=t.screenY-qo.screenY):Wh=qh=0,qo=t),qh)},movementY:function(t){return"movementY"in t?t.movementY:Wh}}),z0=Ta($c),yC=Et({},$c,{dataTransfer:0}),_C=Ta(yC),SC=Et({},Ul,{relatedTarget:0}),Xh=Ta(SC),MC=Et({},Fs,{animationName:0,elapsedTime:0,pseudoElement:0}),bC=Ta(MC),CC=Et({},Fs,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),LC=Ta(CC),AC=Et({},Fs,{data:0}),k0=Ta(AC),TC={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},wC={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},EC={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function IC(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=EC[t])?!!e[t]:!1}function Sm(){return IC}var RC=Et({},Ul,{key:function(t){if(t.key){var e=TC[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=cc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?wC[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Sm,charCode:function(t){return t.type==="keypress"?cc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?cc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),DC=Ta(RC),UC=Et({},$c,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),H0=Ta(UC),PC=Et({},Ul,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Sm}),BC=Ta(PC),OC=Et({},Fs,{propertyName:0,elapsedTime:0,pseudoElement:0}),NC=Ta(OC),FC=Et({},$c,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),zC=Ta(FC),kC=Et({},Fs,{newState:0,oldState:0}),HC=Ta(kC),VC=[9,13,27,32],Mm=ri&&"CompositionEvent"in window,tl=null;ri&&"documentMode"in document&&(tl=document.documentMode);var GC=ri&&"TextEvent"in window&&!tl,Cy=ri&&(!Mm||tl&&8<tl&&11>=tl),V0=" ",G0=!1;function Ly(t,e){switch(t){case"keyup":return VC.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ay(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var br=!1;function qC(t,e){switch(t){case"compositionend":return Ay(e);case"keypress":return e.which!==32?null:(G0=!0,V0);case"textInput":return t=e.data,t===V0&&G0?null:t;default:return null}}function WC(t,e){if(br)return t==="compositionend"||!Mm&&Ly(t,e)?(t=by(),uc=_m=Fi=null,br=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Cy&&e.locale!=="ko"?null:e.data;default:return null}}var XC={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function q0(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!XC[t.type]:e==="textarea"}function Ty(t,e,a,n){Mr?Ur?Ur.push(n):Ur=[n]:Mr=n,e=qc(e,"onChange"),0<e.length&&(a=new Qc("onChange","change",null,a,n),t.push({event:a,listeners:e}))}var al=null,gl=null;function YC(t){MS(t,0)}function ef(t){var e=Qo(t);if(xy(e))return t}function W0(t,e){if(t==="change")return e}var wy=!1;ri&&(ri?(Ju="oninput"in document,Ju||(Yh=document.createElement("div"),Yh.setAttribute("oninput","return;"),Ju=typeof Yh.oninput=="function"),Ku=Ju):Ku=!1,wy=Ku&&(!document.documentMode||9<document.documentMode));var Ku,Ju,Yh;function X0(){al&&(al.detachEvent("onpropertychange",Ey),gl=al=null)}function Ey(t){if(t.propertyName==="value"&&ef(gl)){var e=[];Ty(e,gl,t,ym(t)),My(YC,e)}}function ZC(t,e,a){t==="focusin"?(X0(),al=e,gl=a,al.attachEvent("onpropertychange",Ey)):t==="focusout"&&X0()}function KC(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return ef(gl)}function JC(t,e){if(t==="click")return ef(e)}function jC(t,e){if(t==="input"||t==="change")return ef(e)}function QC(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Va=typeof Object.is=="function"?Object.is:QC;function xl(t,e){if(Va(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var a=Object.keys(t),n=Object.keys(e);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var i=a[n];if(!Cp.call(e,i)||!Va(t[i],e[i]))return!1}return!0}function Y0(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Z0(t,e){var a=Y0(t);t=0;for(var n;a;){if(a.nodeType===3){if(n=t+a.textContent.length,t<=e&&n>=e)return{node:a,offset:e-t};t=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Y0(a)}}function Iy(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Iy(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Ry(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Ac(t.document);e instanceof t.HTMLIFrameElement;){try{var a=typeof e.contentWindow.location.href=="string"}catch{a=!1}if(a)t=e.contentWindow;else break;e=Ac(t.document)}return e}function bm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var $C=ri&&"documentMode"in document&&11>=document.documentMode,Cr=null,Rp=null,nl=null,Dp=!1;function K0(t,e,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Dp||Cr==null||Cr!==Ac(n)||(n=Cr,"selectionStart"in n&&bm(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),nl&&xl(nl,n)||(nl=n,n=qc(Rp,"onSelect"),0<n.length&&(e=new Qc("onSelect","select",null,e,a),t.push({event:e,listeners:n}),e.target=Cr)))}function Ms(t,e){var a={};return a[t.toLowerCase()]=e.toLowerCase(),a["Webkit"+t]="webkit"+e,a["Moz"+t]="moz"+e,a}var Lr={animationend:Ms("Animation","AnimationEnd"),animationiteration:Ms("Animation","AnimationIteration"),animationstart:Ms("Animation","AnimationStart"),transitionrun:Ms("Transition","TransitionRun"),transitionstart:Ms("Transition","TransitionStart"),transitioncancel:Ms("Transition","TransitionCancel"),transitionend:Ms("Transition","TransitionEnd")},Zh={},Dy={};ri&&(Dy=document.createElement("div").style,"AnimationEvent"in window||(delete Lr.animationend.animation,delete Lr.animationiteration.animation,delete Lr.animationstart.animation),"TransitionEvent"in window||delete Lr.transitionend.transition);function zs(t){if(Zh[t])return Zh[t];if(!Lr[t])return t;var e=Lr[t],a;for(a in e)if(e.hasOwnProperty(a)&&a in Dy)return Zh[t]=e[a];return t}var Uy=zs("animationend"),Py=zs("animationiteration"),By=zs("animationstart"),eL=zs("transitionrun"),tL=zs("transitionstart"),aL=zs("transitioncancel"),Oy=zs("transitionend"),Ny=new Map,Up="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Up.push("scrollEnd");function xn(t,e){Ny.set(t,e),Ns(e,[t])}var Tc=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},tn=[],Ar=0,Cm=0;function tf(){for(var t=Ar,e=Cm=Ar=0;e<t;){var a=tn[e];tn[e++]=null;var n=tn[e];tn[e++]=null;var i=tn[e];tn[e++]=null;var s=tn[e];if(tn[e++]=null,n!==null&&i!==null){var r=n.pending;r===null?i.next=i:(i.next=r.next,r.next=i),n.pending=i}s!==0&&Fy(a,i,s)}}function af(t,e,a,n){tn[Ar++]=t,tn[Ar++]=e,tn[Ar++]=a,tn[Ar++]=n,Cm|=n,t.lanes|=n,t=t.alternate,t!==null&&(t.lanes|=n)}function Lm(t,e,a,n){return af(t,e,a,n),wc(t)}function ks(t,e){return af(t,null,null,e),wc(t)}function Fy(t,e,a){t.lanes|=a;var n=t.alternate;n!==null&&(n.lanes|=a);for(var i=!1,s=t.return;s!==null;)s.childLanes|=a,n=s.alternate,n!==null&&(n.childLanes|=a),s.tag===22&&(t=s.stateNode,t===null||t._visibility&1||(i=!0)),t=s,s=s.return;return t.tag===3?(s=t.stateNode,i&&e!==null&&(i=31-ka(a),t=s.hiddenUpdates,n=t[i],n===null?t[i]=[e]:n.push(e),e.lane=a|536870912),s):null}function wc(t){if(50<dl)throw dl=0,em=null,Error(Y(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var Tr={};function nL(t,e,a,n){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Oa(t,e,a,n){return new nL(t,e,a,n)}function Am(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ni(t,e){var a=t.alternate;return a===null?(a=Oa(t.tag,e,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=e,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&65011712,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,e=t.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function zy(t,e){t.flags&=65011714;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,e=a.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function fc(t,e,a,n,i,s){var r=0;if(n=t,typeof t=="function")Am(t)&&(r=1);else if(typeof t=="string")r=rA(t,a,Un.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(t){case _p:return t=Oa(31,a,e,i),t.elementType=_p,t.lanes=s,t;case yr:return ws(a.children,i,s,e);case iy:r=8,i|=24;break;case xp:return t=Oa(12,a,e,i|2),t.elementType=xp,t.lanes=s,t;case vp:return t=Oa(13,a,e,i),t.elementType=vp,t.lanes=s,t;case yp:return t=Oa(19,a,e,i),t.elementType=yp,t.lanes=s,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case ei:r=10;break e;case sy:r=9;break e;case dm:r=11;break e;case hm:r=14;break e;case Ri:r=16,n=null;break e}r=29,a=Error(Y(130,t===null?"null":typeof t,"")),n=null}return e=Oa(r,a,e,i),e.elementType=t,e.type=n,e.lanes=s,e}function ws(t,e,a,n){return t=Oa(7,t,n,e),t.lanes=a,t}function Kh(t,e,a){return t=Oa(6,t,null,e),t.lanes=a,t}function ky(t){var e=Oa(18,null,null,0);return e.stateNode=t,e}function Jh(t,e,a){return e=Oa(4,t.children!==null?t.children:[],t.key,e),e.lanes=a,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var J0=new WeakMap;function on(t,e){if(typeof t=="object"&&t!==null){var a=J0.get(t);return a!==void 0?a:(e={value:t,source:e,stack:R0(e)},J0.set(t,e),e)}return{value:t,source:e,stack:R0(e)}}var wr=[],Er=0,Ec=null,vl=0,nn=[],sn=0,ji=null,In=1,Rn="";function Qn(t,e){wr[Er++]=vl,wr[Er++]=Ec,Ec=t,vl=e}function Hy(t,e,a){nn[sn++]=In,nn[sn++]=Rn,nn[sn++]=ji,ji=t;var n=In;t=Rn;var i=32-ka(n)-1;n&=~(1<<i),a+=1;var s=32-ka(e)+i;if(30<s){var r=i-i%5;s=(n&(1<<r)-1).toString(32),n>>=r,i-=r,In=1<<32-ka(e)+i|a<<i|n,Rn=s+t}else In=1<<s|a<<i|n,Rn=t}function Tm(t){t.return!==null&&(Qn(t,1),Hy(t,1,0))}function wm(t){for(;t===Ec;)Ec=wr[--Er],wr[Er]=null,vl=wr[--Er],wr[Er]=null;for(;t===ji;)ji=nn[--sn],nn[sn]=null,Rn=nn[--sn],nn[sn]=null,In=nn[--sn],nn[sn]=null}function Vy(t,e){nn[sn++]=In,nn[sn++]=Rn,nn[sn++]=ji,In=e.id,Rn=e.overflow,ji=t}var sa=null,wt=null,it=!1,Gi=null,ln=!1,Pp=Error(Y(519));function Qi(t){var e=Error(Y(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw yl(on(e,t)),Pp}function j0(t){var e=t.stateNode,a=t.type,n=t.memoizedProps;switch(e[ia]=t,e[Aa]=n,a){case"dialog":Qe("cancel",e),Qe("close",e);break;case"iframe":case"object":case"embed":Qe("load",e);break;case"video":case"audio":for(a=0;a<bl.length;a++)Qe(bl[a],e);break;case"source":Qe("error",e);break;case"img":case"image":case"link":Qe("error",e),Qe("load",e);break;case"details":Qe("toggle",e);break;case"input":Qe("invalid",e),vy(e,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":Qe("invalid",e);break;case"textarea":Qe("invalid",e),_y(e,n.value,n.defaultValue,n.children)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||e.textContent===""+a||n.suppressHydrationWarning===!0||CS(e.textContent,a)?(n.popover!=null&&(Qe("beforetoggle",e),Qe("toggle",e)),n.onScroll!=null&&Qe("scroll",e),n.onScrollEnd!=null&&Qe("scrollend",e),n.onClick!=null&&(e.onclick=ti),e=!0):e=!1,e||Qi(t,!0)}function Q0(t){for(sa=t.return;sa;)switch(sa.tag){case 5:case 31:case 13:ln=!1;return;case 27:case 3:ln=!0;return;default:sa=sa.return}}function mr(t){if(t!==sa)return!1;if(!it)return Q0(t),it=!0,!1;var e=t.tag,a;if((a=e!==3&&e!==27)&&((a=e===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||sm(t.type,t.memoizedProps)),a=!a),a&&wt&&Qi(t),Q0(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Y(317));wt=kv(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Y(317));wt=kv(t)}else e===27?(e=wt,as(t.type)?(t=um,um=null,wt=t):wt=e):wt=sa?cn(t.stateNode.nextSibling):null;return!0}function Ds(){wt=sa=null,it=!1}function jh(){var t=Gi;return t!==null&&(Ca===null?Ca=t:Ca.push.apply(Ca,t),Gi=null),t}function yl(t){Gi===null?Gi=[t]:Gi.push(t)}var Bp=Pn(null),Hs=null,ai=null;function Ui(t,e,a){Ct(Bp,e._currentValue),e._currentValue=a}function ii(t){t._currentValue=Bp.current,ta(Bp)}function Op(t,e,a){for(;t!==null;){var n=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,n!==null&&(n.childLanes|=e)):n!==null&&(n.childLanes&e)!==e&&(n.childLanes|=e),t===a)break;t=t.return}}function Np(t,e,a,n){var i=t.child;for(i!==null&&(i.return=t);i!==null;){var s=i.dependencies;if(s!==null){var r=i.child;s=s.firstContext;e:for(;s!==null;){var o=s;s=i;for(var l=0;l<e.length;l++)if(o.context===e[l]){s.lanes|=a,o=s.alternate,o!==null&&(o.lanes|=a),Op(s.return,a,t),n||(r=null);break e}s=o.next}}else if(i.tag===18){if(r=i.return,r===null)throw Error(Y(341));r.lanes|=a,s=r.alternate,s!==null&&(s.lanes|=a),Op(r,a,t),r=null}else r=i.child;if(r!==null)r.return=i;else for(r=i;r!==null;){if(r===t){r=null;break}if(i=r.sibling,i!==null){i.return=r.return,r=i;break}r=r.return}i=r}}function jr(t,e,a,n){t=null;for(var i=e,s=!1;i!==null;){if(!s){if((i.flags&524288)!==0)s=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var r=i.alternate;if(r===null)throw Error(Y(387));if(r=r.memoizedProps,r!==null){var o=i.type;Va(i.pendingProps.value,r.value)||(t!==null?t.push(o):t=[o])}}else if(i===Mc.current){if(r=i.alternate,r===null)throw Error(Y(387));r.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(t!==null?t.push(Ll):t=[Ll])}i=i.return}t!==null&&Np(e,t,a,n),e.flags|=262144}function Ic(t){for(t=t.firstContext;t!==null;){if(!Va(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Us(t){Hs=t,ai=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function ra(t){return Gy(Hs,t)}function ju(t,e){return Hs===null&&Us(t),Gy(t,e)}function Gy(t,e){var a=e._currentValue;if(e={context:e,memoizedValue:a,next:null},ai===null){if(t===null)throw Error(Y(308));ai=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else ai=ai.next=e;return a}var iL=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(a,n){t.push(n)}};this.abort=function(){e.aborted=!0,t.forEach(function(a){return a()})}},sL=Jt.unstable_scheduleCallback,rL=Jt.unstable_NormalPriority,Xt={$$typeof:ei,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Em(){return{controller:new iL,data:new Map,refCount:0}}function Pl(t){t.refCount--,t.refCount===0&&sL(rL,function(){t.controller.abort()})}var il=null,Fp=0,Hr=0,Pr=null;function oL(t,e){if(il===null){var a=il=[];Fp=0,Hr=eg(),Pr={status:"pending",value:void 0,then:function(n){a.push(n)}}}return Fp++,e.then($0,$0),e}function $0(){if(--Fp===0&&il!==null){Pr!==null&&(Pr.status="fulfilled");var t=il;il=null,Hr=0,Pr=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function lL(t,e){var a=[],n={status:"pending",value:null,reason:null,then:function(i){a.push(i)}};return t.then(function(){n.status="fulfilled",n.value=e;for(var i=0;i<a.length;i++)(0,a[i])(e)},function(i){for(n.status="rejected",n.reason=i,i=0;i<a.length;i++)(0,a[i])(void 0)}),n}var ev=Ne.S;Ne.S=function(t,e){nS=Fa(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&oL(t,e),ev!==null&&ev(t,e)};var Es=Pn(null);function Im(){var t=Es.current;return t!==null?t:yt.pooledCache}function dc(t,e){e===null?Ct(Es,Es.current):Ct(Es,e.pool)}function qy(){var t=Im();return t===null?null:{parent:Xt._currentValue,pool:t}}var Qr=Error(Y(460)),Rm=Error(Y(474)),nf=Error(Y(542)),Rc={then:function(){}};function tv(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Wy(t,e,a){switch(a=t[a],a===void 0?t.push(e):a!==e&&(e.then(ti,ti),e=a),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,nv(t),t;default:if(typeof e.status=="string")e.then(ti,ti);else{if(t=yt,t!==null&&100<t.shellSuspendCounter)throw Error(Y(482));t=e,t.status="pending",t.then(function(n){if(e.status==="pending"){var i=e;i.status="fulfilled",i.value=n}},function(n){if(e.status==="pending"){var i=e;i.status="rejected",i.reason=n}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,nv(t),t}throw Is=e,Qr}}function Ls(t){try{var e=t._init;return e(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Is=a,Qr):a}}var Is=null;function av(){if(Is===null)throw Error(Y(459));var t=Is;return Is=null,t}function nv(t){if(t===Qr||t===nf)throw Error(Y(483))}var Br=null,_l=0;function Qu(t){var e=_l;return _l+=1,Br===null&&(Br=[]),Wy(Br,t,e)}function Wo(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function $u(t,e){throw e.$$typeof===Z1?Error(Y(525)):(t=Object.prototype.toString.call(e),Error(Y(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function Xy(t){function e(f,v){if(t){var y=f.deletions;y===null?(f.deletions=[v],f.flags|=16):y.push(v)}}function a(f,v){if(!t)return null;for(;v!==null;)e(f,v),v=v.sibling;return null}function n(f){for(var v=new Map;f!==null;)f.key!==null?v.set(f.key,f):v.set(f.index,f),f=f.sibling;return v}function i(f,v){return f=ni(f,v),f.index=0,f.sibling=null,f}function s(f,v,y){return f.index=y,t?(y=f.alternate,y!==null?(y=y.index,y<v?(f.flags|=67108866,v):y):(f.flags|=67108866,v)):(f.flags|=1048576,v)}function r(f){return t&&f.alternate===null&&(f.flags|=67108866),f}function o(f,v,y,x){return v===null||v.tag!==6?(v=Kh(y,f.mode,x),v.return=f,v):(v=i(v,y),v.return=f,v)}function l(f,v,y,x){var L=y.type;return L===yr?c(f,v,y.props.children,x,y.key):v!==null&&(v.elementType===L||typeof L=="object"&&L!==null&&L.$$typeof===Ri&&Ls(L)===v.type)?(v=i(v,y.props),Wo(v,y),v.return=f,v):(v=fc(y.type,y.key,y.props,null,f.mode,x),Wo(v,y),v.return=f,v)}function u(f,v,y,x){return v===null||v.tag!==4||v.stateNode.containerInfo!==y.containerInfo||v.stateNode.implementation!==y.implementation?(v=Jh(y,f.mode,x),v.return=f,v):(v=i(v,y.children||[]),v.return=f,v)}function c(f,v,y,x,L){return v===null||v.tag!==7?(v=ws(y,f.mode,x,L),v.return=f,v):(v=i(v,y),v.return=f,v)}function h(f,v,y){if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return v=Kh(""+v,f.mode,y),v.return=f,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Gu:return y=fc(v.type,v.key,v.props,null,f.mode,y),Wo(y,v),y.return=f,y;case Jo:return v=Jh(v,f.mode,y),v.return=f,v;case Ri:return v=Ls(v),h(f,v,y)}if(jo(v)||Go(v))return v=ws(v,f.mode,y,null),v.return=f,v;if(typeof v.then=="function")return h(f,Qu(v),y);if(v.$$typeof===ei)return h(f,ju(f,v),y);$u(f,v)}return null}function d(f,v,y,x){var L=v!==null?v.key:null;if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return L!==null?null:o(f,v,""+y,x);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Gu:return y.key===L?l(f,v,y,x):null;case Jo:return y.key===L?u(f,v,y,x):null;case Ri:return y=Ls(y),d(f,v,y,x)}if(jo(y)||Go(y))return L!==null?null:c(f,v,y,x,null);if(typeof y.then=="function")return d(f,v,Qu(y),x);if(y.$$typeof===ei)return d(f,v,ju(f,y),x);$u(f,y)}return null}function p(f,v,y,x,L){if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return f=f.get(y)||null,o(v,f,""+x,L);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Gu:return f=f.get(x.key===null?y:x.key)||null,l(v,f,x,L);case Jo:return f=f.get(x.key===null?y:x.key)||null,u(v,f,x,L);case Ri:return x=Ls(x),p(f,v,y,x,L)}if(jo(x)||Go(x))return f=f.get(y)||null,c(v,f,x,L,null);if(typeof x.then=="function")return p(f,v,y,Qu(x),L);if(x.$$typeof===ei)return p(f,v,y,ju(v,x),L);$u(v,x)}return null}function g(f,v,y,x){for(var L=null,w=null,T=v,R=v=0,C=null;T!==null&&R<y.length;R++){T.index>R?(C=T,T=null):C=T.sibling;var M=d(f,T,y[R],x);if(M===null){T===null&&(T=C);break}t&&T&&M.alternate===null&&e(f,T),v=s(M,v,R),w===null?L=M:w.sibling=M,w=M,T=C}if(R===y.length)return a(f,T),it&&Qn(f,R),L;if(T===null){for(;R<y.length;R++)T=h(f,y[R],x),T!==null&&(v=s(T,v,R),w===null?L=T:w.sibling=T,w=T);return it&&Qn(f,R),L}for(T=n(T);R<y.length;R++)C=p(T,f,R,y[R],x),C!==null&&(t&&C.alternate!==null&&T.delete(C.key===null?R:C.key),v=s(C,v,R),w===null?L=C:w.sibling=C,w=C);return t&&T.forEach(function(I){return e(f,I)}),it&&Qn(f,R),L}function _(f,v,y,x){if(y==null)throw Error(Y(151));for(var L=null,w=null,T=v,R=v=0,C=null,M=y.next();T!==null&&!M.done;R++,M=y.next()){T.index>R?(C=T,T=null):C=T.sibling;var I=d(f,T,M.value,x);if(I===null){T===null&&(T=C);break}t&&T&&I.alternate===null&&e(f,T),v=s(I,v,R),w===null?L=I:w.sibling=I,w=I,T=C}if(M.done)return a(f,T),it&&Qn(f,R),L;if(T===null){for(;!M.done;R++,M=y.next())M=h(f,M.value,x),M!==null&&(v=s(M,v,R),w===null?L=M:w.sibling=M,w=M);return it&&Qn(f,R),L}for(T=n(T);!M.done;R++,M=y.next())M=p(T,f,R,M.value,x),M!==null&&(t&&M.alternate!==null&&T.delete(M.key===null?R:M.key),v=s(M,v,R),w===null?L=M:w.sibling=M,w=M);return t&&T.forEach(function(N){return e(f,N)}),it&&Qn(f,R),L}function m(f,v,y,x){if(typeof y=="object"&&y!==null&&y.type===yr&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case Gu:e:{for(var L=y.key;v!==null;){if(v.key===L){if(L=y.type,L===yr){if(v.tag===7){a(f,v.sibling),x=i(v,y.props.children),x.return=f,f=x;break e}}else if(v.elementType===L||typeof L=="object"&&L!==null&&L.$$typeof===Ri&&Ls(L)===v.type){a(f,v.sibling),x=i(v,y.props),Wo(x,y),x.return=f,f=x;break e}a(f,v);break}else e(f,v);v=v.sibling}y.type===yr?(x=ws(y.props.children,f.mode,x,y.key),x.return=f,f=x):(x=fc(y.type,y.key,y.props,null,f.mode,x),Wo(x,y),x.return=f,f=x)}return r(f);case Jo:e:{for(L=y.key;v!==null;){if(v.key===L)if(v.tag===4&&v.stateNode.containerInfo===y.containerInfo&&v.stateNode.implementation===y.implementation){a(f,v.sibling),x=i(v,y.children||[]),x.return=f,f=x;break e}else{a(f,v);break}else e(f,v);v=v.sibling}x=Jh(y,f.mode,x),x.return=f,f=x}return r(f);case Ri:return y=Ls(y),m(f,v,y,x)}if(jo(y))return g(f,v,y,x);if(Go(y)){if(L=Go(y),typeof L!="function")throw Error(Y(150));return y=L.call(y),_(f,v,y,x)}if(typeof y.then=="function")return m(f,v,Qu(y),x);if(y.$$typeof===ei)return m(f,v,ju(f,y),x);$u(f,y)}return typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint"?(y=""+y,v!==null&&v.tag===6?(a(f,v.sibling),x=i(v,y),x.return=f,f=x):(a(f,v),x=Kh(y,f.mode,x),x.return=f,f=x),r(f)):a(f,v)}return function(f,v,y,x){try{_l=0;var L=m(f,v,y,x);return Br=null,L}catch(T){if(T===Qr||T===nf)throw T;var w=Oa(29,T,null,f.mode);return w.lanes=x,w.return=f,w}finally{}}}var Ps=Xy(!0),Yy=Xy(!1),Di=!1;function Dm(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function zp(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function qi(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Wi(t,e,a){var n=t.updateQueue;if(n===null)return null;if(n=n.shared,(lt&2)!==0){var i=n.pending;return i===null?e.next=e:(e.next=i.next,i.next=e),n.pending=e,e=wc(t),Fy(t,null,a),e}return af(t,n,e,a),wc(t)}function sl(t,e,a){if(e=e.updateQueue,e!==null&&(e=e.shared,(a&4194048)!==0)){var n=e.lanes;n&=t.pendingLanes,a|=n,e.lanes=a,fy(t,a)}}function Qh(t,e){var a=t.updateQueue,n=t.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var i=null,s=null;if(a=a.firstBaseUpdate,a!==null){do{var r={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};s===null?i=s=r:s=s.next=r,a=a.next}while(a!==null);s===null?i=s=e:s=s.next=e}else i=s=e;a={baseState:n.baseState,firstBaseUpdate:i,lastBaseUpdate:s,shared:n.shared,callbacks:n.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=e:t.next=e,a.lastBaseUpdate=e}var kp=!1;function rl(){if(kp){var t=Pr;if(t!==null)throw t}}function ol(t,e,a,n){kp=!1;var i=t.updateQueue;Di=!1;var s=i.firstBaseUpdate,r=i.lastBaseUpdate,o=i.shared.pending;if(o!==null){i.shared.pending=null;var l=o,u=l.next;l.next=null,r===null?s=u:r.next=u,r=l;var c=t.alternate;c!==null&&(c=c.updateQueue,o=c.lastBaseUpdate,o!==r&&(o===null?c.firstBaseUpdate=u:o.next=u,c.lastBaseUpdate=l))}if(s!==null){var h=i.baseState;r=0,c=u=l=null,o=s;do{var d=o.lane&-536870913,p=d!==o.lane;if(p?(nt&d)===d:(n&d)===d){d!==0&&d===Hr&&(kp=!0),c!==null&&(c=c.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var g=t,_=o;d=e;var m=a;switch(_.tag){case 1:if(g=_.payload,typeof g=="function"){h=g.call(m,h,d);break e}h=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=_.payload,d=typeof g=="function"?g.call(m,h,d):g,d==null)break e;h=Et({},h,d);break e;case 2:Di=!0}}d=o.callback,d!==null&&(t.flags|=64,p&&(t.flags|=8192),p=i.callbacks,p===null?i.callbacks=[d]:p.push(d))}else p={lane:d,tag:o.tag,payload:o.payload,callback:o.callback,next:null},c===null?(u=c=p,l=h):c=c.next=p,r|=d;if(o=o.next,o===null){if(o=i.shared.pending,o===null)break;p=o,o=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(!0);c===null&&(l=h),i.baseState=l,i.firstBaseUpdate=u,i.lastBaseUpdate=c,s===null&&(i.shared.lanes=0),es|=r,t.lanes=r,t.memoizedState=h}}function Zy(t,e){if(typeof t!="function")throw Error(Y(191,t));t.call(e)}function Ky(t,e){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Zy(a[t],e)}var Vr=Pn(null),Dc=Pn(0);function iv(t,e){t=ci,Ct(Dc,t),Ct(Vr,e),ci=t|e.baseLanes}function Hp(){Ct(Dc,ci),Ct(Vr,Vr.current)}function Um(){ci=Dc.current,ta(Vr),ta(Dc)}var Ga=Pn(null),un=null;function Pi(t){var e=t.alternate;Ct(Vt,Vt.current&1),Ct(Ga,t),un===null&&(e===null||Vr.current!==null||e.memoizedState!==null)&&(un=t)}function Vp(t){Ct(Vt,Vt.current),Ct(Ga,t),un===null&&(un=t)}function Jy(t){t.tag===22?(Ct(Vt,Vt.current),Ct(Ga,t),un===null&&(un=t)):Bi(t)}function Bi(){Ct(Vt,Vt.current),Ct(Ga,Ga.current)}function Ba(t){ta(Ga),un===t&&(un=null),ta(Vt)}var Vt=Pn(0);function Uc(t){for(var e=t;e!==null;){if(e.tag===13){var a=e.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||om(a)||lm(a)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var oi=0,We=null,xt=null,qt=null,Pc=!1,Or=!1,Bs=!1,Bc=0,Sl=0,Nr=null,uL=0;function zt(){throw Error(Y(321))}function Pm(t,e){if(e===null)return!1;for(var a=0;a<e.length&&a<t.length;a++)if(!Va(t[a],e[a]))return!1;return!0}function Bm(t,e,a,n,i,s){return oi=s,We=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Ne.H=t===null||t.memoizedState===null?T_:Xm,Bs=!1,s=a(n,i),Bs=!1,Or&&(s=Qy(e,a,n,i)),jy(t),s}function jy(t){Ne.H=Ml;var e=xt!==null&&xt.next!==null;if(oi=0,qt=xt=We=null,Pc=!1,Sl=0,Nr=null,e)throw Error(Y(300));t===null||Yt||(t=t.dependencies,t!==null&&Ic(t)&&(Yt=!0))}function Qy(t,e,a,n){We=t;var i=0;do{if(Or&&(Nr=null),Sl=0,Or=!1,25<=i)throw Error(Y(301));if(i+=1,qt=xt=null,t.updateQueue!=null){var s=t.updateQueue;s.lastEffect=null,s.events=null,s.stores=null,s.memoCache!=null&&(s.memoCache.index=0)}Ne.H=w_,s=e(a,n)}while(Or);return s}function cL(){var t=Ne.H,e=t.useState()[0];return e=typeof e.then=="function"?Bl(e):e,t=t.useState()[0],(xt!==null?xt.memoizedState:null)!==t&&(We.flags|=1024),e}function Om(){var t=Bc!==0;return Bc=0,t}function Nm(t,e,a){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~a}function Fm(t){if(Pc){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Pc=!1}oi=0,qt=xt=We=null,Or=!1,Sl=Bc=0,Nr=null}function va(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return qt===null?We.memoizedState=qt=t:qt=qt.next=t,qt}function Gt(){if(xt===null){var t=We.alternate;t=t!==null?t.memoizedState:null}else t=xt.next;var e=qt===null?We.memoizedState:qt.next;if(e!==null)qt=e,xt=t;else{if(t===null)throw We.alternate===null?Error(Y(467)):Error(Y(310));xt=t,t={memoizedState:xt.memoizedState,baseState:xt.baseState,baseQueue:xt.baseQueue,queue:xt.queue,next:null},qt===null?We.memoizedState=qt=t:qt=qt.next=t}return qt}function sf(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Bl(t){var e=Sl;return Sl+=1,Nr===null&&(Nr=[]),t=Wy(Nr,t,e),e=We,(qt===null?e.memoizedState:qt.next)===null&&(e=e.alternate,Ne.H=e===null||e.memoizedState===null?T_:Xm),t}function rf(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Bl(t);if(t.$$typeof===ei)return ra(t)}throw Error(Y(438,String(t)))}function zm(t){var e=null,a=We.updateQueue;if(a!==null&&(e=a.memoCache),e==null){var n=We.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(e={data:n.data.map(function(i){return i.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),a===null&&(a=sf(),We.updateQueue=a),a.memoCache=e,a=e.data[e.index],a===void 0)for(a=e.data[e.index]=Array(t),n=0;n<t;n++)a[n]=K1;return e.index++,a}function li(t,e){return typeof e=="function"?e(t):e}function hc(t){var e=Gt();return km(e,xt,t)}function km(t,e,a){var n=t.queue;if(n===null)throw Error(Y(311));n.lastRenderedReducer=a;var i=t.baseQueue,s=n.pending;if(s!==null){if(i!==null){var r=i.next;i.next=s.next,s.next=r}e.baseQueue=i=s,n.pending=null}if(s=t.baseState,i===null)t.memoizedState=s;else{e=i.next;var o=r=null,l=null,u=e,c=!1;do{var h=u.lane&-536870913;if(h!==u.lane?(nt&h)===h:(oi&h)===h){var d=u.revertLane;if(d===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),h===Hr&&(c=!0);else if((oi&d)===d){u=u.next,d===Hr&&(c=!0);continue}else h={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(o=l=h,r=s):l=l.next=h,We.lanes|=d,es|=d;h=u.action,Bs&&a(s,h),s=u.hasEagerState?u.eagerState:a(s,h)}else d={lane:h,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(o=l=d,r=s):l=l.next=d,We.lanes|=h,es|=h;u=u.next}while(u!==null&&u!==e);if(l===null?r=s:l.next=o,!Va(s,t.memoizedState)&&(Yt=!0,c&&(a=Pr,a!==null)))throw a;t.memoizedState=s,t.baseState=r,t.baseQueue=l,n.lastRenderedState=s}return i===null&&(n.lanes=0),[t.memoizedState,n.dispatch]}function $h(t){var e=Gt(),a=e.queue;if(a===null)throw Error(Y(311));a.lastRenderedReducer=t;var n=a.dispatch,i=a.pending,s=e.memoizedState;if(i!==null){a.pending=null;var r=i=i.next;do s=t(s,r.action),r=r.next;while(r!==i);Va(s,e.memoizedState)||(Yt=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),a.lastRenderedState=s}return[s,n]}function $y(t,e,a){var n=We,i=Gt(),s=it;if(s){if(a===void 0)throw Error(Y(407));a=a()}else a=e();var r=!Va((xt||i).memoizedState,a);if(r&&(i.memoizedState=a,Yt=!0),i=i.queue,Hm(a_.bind(null,n,i,t),[t]),i.getSnapshot!==e||r||qt!==null&&qt.memoizedState.tag&1){if(n.flags|=2048,Gr(9,{destroy:void 0},t_.bind(null,n,i,a,e),null),yt===null)throw Error(Y(349));s||(oi&127)!==0||e_(n,e,a)}return a}function e_(t,e,a){t.flags|=16384,t={getSnapshot:e,value:a},e=We.updateQueue,e===null?(e=sf(),We.updateQueue=e,e.stores=[t]):(a=e.stores,a===null?e.stores=[t]:a.push(t))}function t_(t,e,a,n){e.value=a,e.getSnapshot=n,n_(e)&&i_(t)}function a_(t,e,a){return a(function(){n_(e)&&i_(t)})}function n_(t){var e=t.getSnapshot;t=t.value;try{var a=e();return!Va(t,a)}catch{return!0}}function i_(t){var e=ks(t,2);e!==null&&La(e,t,2)}function Gp(t){var e=va();if(typeof t=="function"){var a=t;if(t=a(),Bs){Ni(!0);try{a()}finally{Ni(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:li,lastRenderedState:t},e}function s_(t,e,a,n){return t.baseState=a,km(t,xt,typeof n=="function"?n:li)}function fL(t,e,a,n,i){if(lf(t))throw Error(Y(485));if(t=e.action,t!==null){var s={payload:i,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){s.listeners.push(r)}};Ne.T!==null?a(!0):s.isTransition=!1,n(s),a=e.pending,a===null?(s.next=e.pending=s,r_(e,s)):(s.next=a.next,e.pending=a.next=s)}}function r_(t,e){var a=e.action,n=e.payload,i=t.state;if(e.isTransition){var s=Ne.T,r={};Ne.T=r;try{var o=a(i,n),l=Ne.S;l!==null&&l(r,o),sv(t,e,o)}catch(u){qp(t,e,u)}finally{s!==null&&r.types!==null&&(s.types=r.types),Ne.T=s}}else try{s=a(i,n),sv(t,e,s)}catch(u){qp(t,e,u)}}function sv(t,e,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){rv(t,e,n)},function(n){return qp(t,e,n)}):rv(t,e,a)}function rv(t,e,a){e.status="fulfilled",e.value=a,o_(e),t.state=a,e=t.pending,e!==null&&(a=e.next,a===e?t.pending=null:(a=a.next,e.next=a,r_(t,a)))}function qp(t,e,a){var n=t.pending;if(t.pending=null,n!==null){n=n.next;do e.status="rejected",e.reason=a,o_(e),e=e.next;while(e!==n)}t.action=null}function o_(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function l_(t,e){return e}function ov(t,e){if(it){var a=yt.formState;if(a!==null){e:{var n=We;if(it){if(wt){t:{for(var i=wt,s=ln;i.nodeType!==8;){if(!s){i=null;break t}if(i=cn(i.nextSibling),i===null){i=null;break t}}s=i.data,i=s==="F!"||s==="F"?i:null}if(i){wt=cn(i.nextSibling),n=i.data==="F!";break e}}Qi(n)}n=!1}n&&(e=a[0])}}return a=va(),a.memoizedState=a.baseState=e,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:l_,lastRenderedState:e},a.queue=n,a=C_.bind(null,We,n),n.dispatch=a,n=Gp(!1),s=Wm.bind(null,We,!1,n.queue),n=va(),i={state:e,dispatch:null,action:t,pending:null},n.queue=i,a=fL.bind(null,We,i,s,a),i.dispatch=a,n.memoizedState=t,[e,a,!1]}function lv(t){var e=Gt();return u_(e,xt,t)}function u_(t,e,a){if(e=km(t,e,l_)[0],t=hc(li)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var n=Bl(e)}catch(r){throw r===Qr?nf:r}else n=e;e=Gt();var i=e.queue,s=i.dispatch;return a!==e.memoizedState&&(We.flags|=2048,Gr(9,{destroy:void 0},dL.bind(null,i,a),null)),[n,s,t]}function dL(t,e){t.action=e}function uv(t){var e=Gt(),a=xt;if(a!==null)return u_(e,a,t);Gt(),e=e.memoizedState,a=Gt();var n=a.queue.dispatch;return a.memoizedState=t,[e,n,!1]}function Gr(t,e,a,n){return t={tag:t,create:a,deps:n,inst:e,next:null},e=We.updateQueue,e===null&&(e=sf(),We.updateQueue=e),a=e.lastEffect,a===null?e.lastEffect=t.next=t:(n=a.next,a.next=t,t.next=n,e.lastEffect=t),t}function c_(){return Gt().memoizedState}function pc(t,e,a,n){var i=va();We.flags|=t,i.memoizedState=Gr(1|e,{destroy:void 0},a,n===void 0?null:n)}function of(t,e,a,n){var i=Gt();n=n===void 0?null:n;var s=i.memoizedState.inst;xt!==null&&n!==null&&Pm(n,xt.memoizedState.deps)?i.memoizedState=Gr(e,s,a,n):(We.flags|=t,i.memoizedState=Gr(1|e,s,a,n))}function cv(t,e){pc(8390656,8,t,e)}function Hm(t,e){of(2048,8,t,e)}function hL(t){We.flags|=4;var e=We.updateQueue;if(e===null)e=sf(),We.updateQueue=e,e.events=[t];else{var a=e.events;a===null?e.events=[t]:a.push(t)}}function f_(t){var e=Gt().memoizedState;return hL({ref:e,nextImpl:t}),function(){if((lt&2)!==0)throw Error(Y(440));return e.impl.apply(void 0,arguments)}}function d_(t,e){return of(4,2,t,e)}function h_(t,e){return of(4,4,t,e)}function p_(t,e){if(typeof e=="function"){t=t();var a=e(t);return function(){typeof a=="function"?a():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function m_(t,e,a){a=a!=null?a.concat([t]):null,of(4,4,p_.bind(null,e,t),a)}function Vm(){}function g_(t,e){var a=Gt();e=e===void 0?null:e;var n=a.memoizedState;return e!==null&&Pm(e,n[1])?n[0]:(a.memoizedState=[t,e],t)}function x_(t,e){var a=Gt();e=e===void 0?null:e;var n=a.memoizedState;if(e!==null&&Pm(e,n[1]))return n[0];if(n=t(),Bs){Ni(!0);try{t()}finally{Ni(!1)}}return a.memoizedState=[n,e],n}function Gm(t,e,a){return a===void 0||(oi&1073741824)!==0&&(nt&261930)===0?t.memoizedState=e:(t.memoizedState=a,t=sS(),We.lanes|=t,es|=t,a)}function v_(t,e,a,n){return Va(a,e)?a:Vr.current!==null?(t=Gm(t,a,n),Va(t,e)||(Yt=!0),t):(oi&42)===0||(oi&1073741824)!==0&&(nt&261930)===0?(Yt=!0,t.memoizedState=a):(t=sS(),We.lanes|=t,es|=t,e)}function y_(t,e,a,n,i){var s=ut.p;ut.p=s!==0&&8>s?s:8;var r=Ne.T,o={};Ne.T=o,Wm(t,!1,e,a);try{var l=i(),u=Ne.S;if(u!==null&&u(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=lL(l,n);ll(t,e,c,Ha(t))}else ll(t,e,n,Ha(t))}catch(h){ll(t,e,{then:function(){},status:"rejected",reason:h},Ha())}finally{ut.p=s,r!==null&&o.types!==null&&(r.types=o.types),Ne.T=r}}function pL(){}function Wp(t,e,a,n){if(t.tag!==5)throw Error(Y(476));var i=__(t).queue;y_(t,i,e,Ts,a===null?pL:function(){return S_(t),a(n)})}function __(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:Ts,baseState:Ts,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:li,lastRenderedState:Ts},next:null};var a={};return e.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:li,lastRenderedState:a},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function S_(t){var e=__(t);e.next===null&&(e=t.alternate.memoizedState),ll(t,e.next.queue,{},Ha())}function qm(){return ra(Ll)}function M_(){return Gt().memoizedState}function b_(){return Gt().memoizedState}function mL(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var a=Ha();t=qi(a);var n=Wi(e,t,a);n!==null&&(La(n,e,a),sl(n,e,a)),e={cache:Em()},t.payload=e;return}e=e.return}}function gL(t,e,a){var n=Ha();a={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},lf(t)?L_(e,a):(a=Lm(t,e,a,n),a!==null&&(La(a,t,n),A_(a,e,n)))}function C_(t,e,a){var n=Ha();ll(t,e,a,n)}function ll(t,e,a,n){var i={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(lf(t))L_(e,i);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var r=e.lastRenderedState,o=s(r,a);if(i.hasEagerState=!0,i.eagerState=o,Va(o,r))return af(t,e,i,0),yt===null&&tf(),!1}catch{}finally{}if(a=Lm(t,e,i,n),a!==null)return La(a,t,n),A_(a,e,n),!0}return!1}function Wm(t,e,a,n){if(n={lane:2,revertLane:eg(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},lf(t)){if(e)throw Error(Y(479))}else e=Lm(t,a,n,2),e!==null&&La(e,t,2)}function lf(t){var e=t.alternate;return t===We||e!==null&&e===We}function L_(t,e){Or=Pc=!0;var a=t.pending;a===null?e.next=e:(e.next=a.next,a.next=e),t.pending=e}function A_(t,e,a){if((a&4194048)!==0){var n=e.lanes;n&=t.pendingLanes,a|=n,e.lanes=a,fy(t,a)}}var Ml={readContext:ra,use:rf,useCallback:zt,useContext:zt,useEffect:zt,useImperativeHandle:zt,useLayoutEffect:zt,useInsertionEffect:zt,useMemo:zt,useReducer:zt,useRef:zt,useState:zt,useDebugValue:zt,useDeferredValue:zt,useTransition:zt,useSyncExternalStore:zt,useId:zt,useHostTransitionStatus:zt,useFormState:zt,useActionState:zt,useOptimistic:zt,useMemoCache:zt,useCacheRefresh:zt};Ml.useEffectEvent=zt;var T_={readContext:ra,use:rf,useCallback:function(t,e){return va().memoizedState=[t,e===void 0?null:e],t},useContext:ra,useEffect:cv,useImperativeHandle:function(t,e,a){a=a!=null?a.concat([t]):null,pc(4194308,4,p_.bind(null,e,t),a)},useLayoutEffect:function(t,e){return pc(4194308,4,t,e)},useInsertionEffect:function(t,e){pc(4,2,t,e)},useMemo:function(t,e){var a=va();e=e===void 0?null:e;var n=t();if(Bs){Ni(!0);try{t()}finally{Ni(!1)}}return a.memoizedState=[n,e],n},useReducer:function(t,e,a){var n=va();if(a!==void 0){var i=a(e);if(Bs){Ni(!0);try{a(e)}finally{Ni(!1)}}}else i=e;return n.memoizedState=n.baseState=i,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:i},n.queue=t,t=t.dispatch=gL.bind(null,We,t),[n.memoizedState,t]},useRef:function(t){var e=va();return t={current:t},e.memoizedState=t},useState:function(t){t=Gp(t);var e=t.queue,a=C_.bind(null,We,e);return e.dispatch=a,[t.memoizedState,a]},useDebugValue:Vm,useDeferredValue:function(t,e){var a=va();return Gm(a,t,e)},useTransition:function(){var t=Gp(!1);return t=y_.bind(null,We,t.queue,!0,!1),va().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,a){var n=We,i=va();if(it){if(a===void 0)throw Error(Y(407));a=a()}else{if(a=e(),yt===null)throw Error(Y(349));(nt&127)!==0||e_(n,e,a)}i.memoizedState=a;var s={value:a,getSnapshot:e};return i.queue=s,cv(a_.bind(null,n,s,t),[t]),n.flags|=2048,Gr(9,{destroy:void 0},t_.bind(null,n,s,a,e),null),a},useId:function(){var t=va(),e=yt.identifierPrefix;if(it){var a=Rn,n=In;a=(n&~(1<<32-ka(n)-1)).toString(32)+a,e="_"+e+"R_"+a,a=Bc++,0<a&&(e+="H"+a.toString(32)),e+="_"}else a=uL++,e="_"+e+"r_"+a.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:qm,useFormState:ov,useActionState:ov,useOptimistic:function(t){var e=va();e.memoizedState=e.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=a,e=Wm.bind(null,We,!0,a),a.dispatch=e,[t,e]},useMemoCache:zm,useCacheRefresh:function(){return va().memoizedState=mL.bind(null,We)},useEffectEvent:function(t){var e=va(),a={impl:t};return e.memoizedState=a,function(){if((lt&2)!==0)throw Error(Y(440));return a.impl.apply(void 0,arguments)}}},Xm={readContext:ra,use:rf,useCallback:g_,useContext:ra,useEffect:Hm,useImperativeHandle:m_,useInsertionEffect:d_,useLayoutEffect:h_,useMemo:x_,useReducer:hc,useRef:c_,useState:function(){return hc(li)},useDebugValue:Vm,useDeferredValue:function(t,e){var a=Gt();return v_(a,xt.memoizedState,t,e)},useTransition:function(){var t=hc(li)[0],e=Gt().memoizedState;return[typeof t=="boolean"?t:Bl(t),e]},useSyncExternalStore:$y,useId:M_,useHostTransitionStatus:qm,useFormState:lv,useActionState:lv,useOptimistic:function(t,e){var a=Gt();return s_(a,xt,t,e)},useMemoCache:zm,useCacheRefresh:b_};Xm.useEffectEvent=f_;var w_={readContext:ra,use:rf,useCallback:g_,useContext:ra,useEffect:Hm,useImperativeHandle:m_,useInsertionEffect:d_,useLayoutEffect:h_,useMemo:x_,useReducer:$h,useRef:c_,useState:function(){return $h(li)},useDebugValue:Vm,useDeferredValue:function(t,e){var a=Gt();return xt===null?Gm(a,t,e):v_(a,xt.memoizedState,t,e)},useTransition:function(){var t=$h(li)[0],e=Gt().memoizedState;return[typeof t=="boolean"?t:Bl(t),e]},useSyncExternalStore:$y,useId:M_,useHostTransitionStatus:qm,useFormState:uv,useActionState:uv,useOptimistic:function(t,e){var a=Gt();return xt!==null?s_(a,xt,t,e):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:zm,useCacheRefresh:b_};w_.useEffectEvent=f_;function ep(t,e,a,n){e=t.memoizedState,a=a(n,e),a=a==null?e:Et({},e,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Xp={enqueueSetState:function(t,e,a){t=t._reactInternals;var n=Ha(),i=qi(n);i.payload=e,a!=null&&(i.callback=a),e=Wi(t,i,n),e!==null&&(La(e,t,n),sl(e,t,n))},enqueueReplaceState:function(t,e,a){t=t._reactInternals;var n=Ha(),i=qi(n);i.tag=1,i.payload=e,a!=null&&(i.callback=a),e=Wi(t,i,n),e!==null&&(La(e,t,n),sl(e,t,n))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var a=Ha(),n=qi(a);n.tag=2,e!=null&&(n.callback=e),e=Wi(t,n,a),e!==null&&(La(e,t,a),sl(e,t,a))}};function fv(t,e,a,n,i,s,r){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(n,s,r):e.prototype&&e.prototype.isPureReactComponent?!xl(a,n)||!xl(i,s):!0}function dv(t,e,a,n){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(a,n),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(a,n),e.state!==t&&Xp.enqueueReplaceState(e,e.state,null)}function Os(t,e){var a=e;if("ref"in e){a={};for(var n in e)n!=="ref"&&(a[n]=e[n])}if(t=t.defaultProps){a===e&&(a=Et({},a));for(var i in t)a[i]===void 0&&(a[i]=t[i])}return a}function E_(t){Tc(t)}function I_(t){console.error(t)}function R_(t){Tc(t)}function Oc(t,e){try{var a=t.onUncaughtError;a(e.value,{componentStack:e.stack})}catch(n){setTimeout(function(){throw n})}}function hv(t,e,a){try{var n=t.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function Yp(t,e,a){return a=qi(a),a.tag=3,a.payload={element:null},a.callback=function(){Oc(t,e)},a}function D_(t){return t=qi(t),t.tag=3,t}function U_(t,e,a,n){var i=a.type.getDerivedStateFromError;if(typeof i=="function"){var s=n.value;t.payload=function(){return i(s)},t.callback=function(){hv(e,a,n)}}var r=a.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(t.callback=function(){hv(e,a,n),typeof i!="function"&&(Xi===null?Xi=new Set([this]):Xi.add(this));var o=n.stack;this.componentDidCatch(n.value,{componentStack:o!==null?o:""})})}function xL(t,e,a,n,i){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(e=a.alternate,e!==null&&jr(e,a,i,!0),a=Ga.current,a!==null){switch(a.tag){case 31:case 13:return un===null?Hc():a.alternate===null&&kt===0&&(kt=3),a.flags&=-257,a.flags|=65536,a.lanes=i,n===Rc?a.flags|=16384:(e=a.updateQueue,e===null?a.updateQueue=new Set([n]):e.add(n),fp(t,n,i)),!1;case 22:return a.flags|=65536,n===Rc?a.flags|=16384:(e=a.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=e):(a=e.retryQueue,a===null?e.retryQueue=new Set([n]):a.add(n)),fp(t,n,i)),!1}throw Error(Y(435,a.tag))}return fp(t,n,i),Hc(),!1}if(it)return e=Ga.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=i,n!==Pp&&(t=Error(Y(422),{cause:n}),yl(on(t,a)))):(n!==Pp&&(e=Error(Y(423),{cause:n}),yl(on(e,a))),t=t.current.alternate,t.flags|=65536,i&=-i,t.lanes|=i,n=on(n,a),i=Yp(t.stateNode,n,i),Qh(t,i),kt!==4&&(kt=2)),!1;var s=Error(Y(520),{cause:n});if(s=on(s,a),fl===null?fl=[s]:fl.push(s),kt!==4&&(kt=2),e===null)return!0;n=on(n,a),a=e;do{switch(a.tag){case 3:return a.flags|=65536,t=i&-i,a.lanes|=t,t=Yp(a.stateNode,n,t),Qh(a,t),!1;case 1:if(e=a.type,s=a.stateNode,(a.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||s!==null&&typeof s.componentDidCatch=="function"&&(Xi===null||!Xi.has(s))))return a.flags|=65536,i&=-i,a.lanes|=i,i=D_(i),U_(i,t,a,n),Qh(a,i),!1}a=a.return}while(a!==null);return!1}var Ym=Error(Y(461)),Yt=!1;function na(t,e,a,n){e.child=t===null?Yy(e,null,a,n):Ps(e,t.child,a,n)}function pv(t,e,a,n,i){a=a.render;var s=e.ref;if("ref"in n){var r={};for(var o in n)o!=="ref"&&(r[o]=n[o])}else r=n;return Us(e),n=Bm(t,e,a,r,s,i),o=Om(),t!==null&&!Yt?(Nm(t,e,i),ui(t,e,i)):(it&&o&&Tm(e),e.flags|=1,na(t,e,n,i),e.child)}function mv(t,e,a,n,i){if(t===null){var s=a.type;return typeof s=="function"&&!Am(s)&&s.defaultProps===void 0&&a.compare===null?(e.tag=15,e.type=s,P_(t,e,s,n,i)):(t=fc(a.type,null,n,e,e.mode,i),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!Zm(t,i)){var r=s.memoizedProps;if(a=a.compare,a=a!==null?a:xl,a(r,n)&&t.ref===e.ref)return ui(t,e,i)}return e.flags|=1,t=ni(s,n),t.ref=e.ref,t.return=e,e.child=t}function P_(t,e,a,n,i){if(t!==null){var s=t.memoizedProps;if(xl(s,n)&&t.ref===e.ref)if(Yt=!1,e.pendingProps=n=s,Zm(t,i))(t.flags&131072)!==0&&(Yt=!0);else return e.lanes=t.lanes,ui(t,e,i)}return Zp(t,e,a,n,i)}function B_(t,e,a,n){var i=n.children,s=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((e.flags&128)!==0){if(s=s!==null?s.baseLanes|a:a,t!==null){for(n=e.child=t.child,i=0;n!==null;)i=i|n.lanes|n.childLanes,n=n.sibling;n=i&~s}else n=0,e.child=null;return gv(t,e,s,a,n)}if((a&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&dc(e,s!==null?s.cachePool:null),s!==null?iv(e,s):Hp(),Jy(e);else return n=e.lanes=536870912,gv(t,e,s!==null?s.baseLanes|a:a,a,n)}else s!==null?(dc(e,s.cachePool),iv(e,s),Bi(e),e.memoizedState=null):(t!==null&&dc(e,null),Hp(),Bi(e));return na(t,e,i,a),e.child}function $o(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function gv(t,e,a,n,i){var s=Im();return s=s===null?null:{parent:Xt._currentValue,pool:s},e.memoizedState={baseLanes:a,cachePool:s},t!==null&&dc(e,null),Hp(),Jy(e),t!==null&&jr(t,e,n,!0),e.childLanes=i,null}function mc(t,e){return e=Nc({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function xv(t,e,a){return Ps(e,t.child,null,a),t=mc(e,e.pendingProps),t.flags|=2,Ba(e),e.memoizedState=null,t}function vL(t,e,a){var n=e.pendingProps,i=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(it){if(n.mode==="hidden")return t=mc(e,n),e.lanes=536870912,$o(null,t);if(Vp(e),(t=wt)?(t=TS(t,ln),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:ji!==null?{id:In,overflow:Rn}:null,retryLane:536870912,hydrationErrors:null},a=ky(t),a.return=e,e.child=a,sa=e,wt=null)):t=null,t===null)throw Qi(e);return e.lanes=536870912,null}return mc(e,n)}var s=t.memoizedState;if(s!==null){var r=s.dehydrated;if(Vp(e),i)if(e.flags&256)e.flags&=-257,e=xv(t,e,a);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(Y(558));else if(Yt||jr(t,e,a,!1),i=(a&t.childLanes)!==0,Yt||i){if(n=yt,n!==null&&(r=dy(n,a),r!==0&&r!==s.retryLane))throw s.retryLane=r,ks(t,r),La(n,t,r),Ym;Hc(),e=xv(t,e,a)}else t=s.treeContext,wt=cn(r.nextSibling),sa=e,it=!0,Gi=null,ln=!1,t!==null&&Vy(e,t),e=mc(e,n),e.flags|=4096;return e}return t=ni(t.child,{mode:n.mode,children:n.children}),t.ref=e.ref,e.child=t,t.return=e,t}function gc(t,e){var a=e.ref;if(a===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(Y(284));(t===null||t.ref!==a)&&(e.flags|=4194816)}}function Zp(t,e,a,n,i){return Us(e),a=Bm(t,e,a,n,void 0,i),n=Om(),t!==null&&!Yt?(Nm(t,e,i),ui(t,e,i)):(it&&n&&Tm(e),e.flags|=1,na(t,e,a,i),e.child)}function vv(t,e,a,n,i,s){return Us(e),e.updateQueue=null,a=Qy(e,n,a,i),jy(t),n=Om(),t!==null&&!Yt?(Nm(t,e,s),ui(t,e,s)):(it&&n&&Tm(e),e.flags|=1,na(t,e,a,s),e.child)}function yv(t,e,a,n,i){if(Us(e),e.stateNode===null){var s=Tr,r=a.contextType;typeof r=="object"&&r!==null&&(s=ra(r)),s=new a(n,s),e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=Xp,e.stateNode=s,s._reactInternals=e,s=e.stateNode,s.props=n,s.state=e.memoizedState,s.refs={},Dm(e),r=a.contextType,s.context=typeof r=="object"&&r!==null?ra(r):Tr,s.state=e.memoizedState,r=a.getDerivedStateFromProps,typeof r=="function"&&(ep(e,a,r,n),s.state=e.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(r=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),r!==s.state&&Xp.enqueueReplaceState(s,s.state,null),ol(e,n,s,i),rl(),s.state=e.memoizedState),typeof s.componentDidMount=="function"&&(e.flags|=4194308),n=!0}else if(t===null){s=e.stateNode;var o=e.memoizedProps,l=Os(a,o);s.props=l;var u=s.context,c=a.contextType;r=Tr,typeof c=="object"&&c!==null&&(r=ra(c));var h=a.getDerivedStateFromProps;c=typeof h=="function"||typeof s.getSnapshotBeforeUpdate=="function",o=e.pendingProps!==o,c||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o||u!==r)&&dv(e,s,n,r),Di=!1;var d=e.memoizedState;s.state=d,ol(e,n,s,i),rl(),u=e.memoizedState,o||d!==u||Di?(typeof h=="function"&&(ep(e,a,h,n),u=e.memoizedState),(l=Di||fv(e,a,l,n,d,u,r))?(c||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(e.flags|=4194308)):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=n,e.memoizedState=u),s.props=n,s.state=u,s.context=r,n=l):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),n=!1)}else{s=e.stateNode,zp(t,e),r=e.memoizedProps,c=Os(a,r),s.props=c,h=e.pendingProps,d=s.context,u=a.contextType,l=Tr,typeof u=="object"&&u!==null&&(l=ra(u)),o=a.getDerivedStateFromProps,(u=typeof o=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(r!==h||d!==l)&&dv(e,s,n,l),Di=!1,d=e.memoizedState,s.state=d,ol(e,n,s,i),rl();var p=e.memoizedState;r!==h||d!==p||Di||t!==null&&t.dependencies!==null&&Ic(t.dependencies)?(typeof o=="function"&&(ep(e,a,o,n),p=e.memoizedState),(c=Di||fv(e,a,c,n,d,p,l)||t!==null&&t.dependencies!==null&&Ic(t.dependencies))?(u||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(n,p,l),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(n,p,l)),typeof s.componentDidUpdate=="function"&&(e.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof s.componentDidUpdate!="function"||r===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=n,e.memoizedState=p),s.props=n,s.state=p,s.context=l,n=c):(typeof s.componentDidUpdate!="function"||r===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),n=!1)}return s=n,gc(t,e),n=(e.flags&128)!==0,s||n?(s=e.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:s.render(),e.flags|=1,t!==null&&n?(e.child=Ps(e,t.child,null,i),e.child=Ps(e,null,a,i)):na(t,e,a,i),e.memoizedState=s.state,t=e.child):t=ui(t,e,i),t}function _v(t,e,a,n){return Ds(),e.flags|=256,na(t,e,a,n),e.child}var tp={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ap(t){return{baseLanes:t,cachePool:qy()}}function np(t,e,a){return t=t!==null?t.childLanes&~a:0,e&&(t|=Na),t}function O_(t,e,a){var n=e.pendingProps,i=!1,s=(e.flags&128)!==0,r;if((r=s)||(r=t!==null&&t.memoizedState===null?!1:(Vt.current&2)!==0),r&&(i=!0,e.flags&=-129),r=(e.flags&32)!==0,e.flags&=-33,t===null){if(it){if(i?Pi(e):Bi(e),(t=wt)?(t=TS(t,ln),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:ji!==null?{id:In,overflow:Rn}:null,retryLane:536870912,hydrationErrors:null},a=ky(t),a.return=e,e.child=a,sa=e,wt=null)):t=null,t===null)throw Qi(e);return lm(t)?e.lanes=32:e.lanes=536870912,null}var o=n.children;return n=n.fallback,i?(Bi(e),i=e.mode,o=Nc({mode:"hidden",children:o},i),n=ws(n,i,a,null),o.return=e,n.return=e,o.sibling=n,e.child=o,n=e.child,n.memoizedState=ap(a),n.childLanes=np(t,r,a),e.memoizedState=tp,$o(null,n)):(Pi(e),Kp(e,o))}var l=t.memoizedState;if(l!==null&&(o=l.dehydrated,o!==null)){if(s)e.flags&256?(Pi(e),e.flags&=-257,e=ip(t,e,a)):e.memoizedState!==null?(Bi(e),e.child=t.child,e.flags|=128,e=null):(Bi(e),o=n.fallback,i=e.mode,n=Nc({mode:"visible",children:n.children},i),o=ws(o,i,a,null),o.flags|=2,n.return=e,o.return=e,n.sibling=o,e.child=n,Ps(e,t.child,null,a),n=e.child,n.memoizedState=ap(a),n.childLanes=np(t,r,a),e.memoizedState=tp,e=$o(null,n));else if(Pi(e),lm(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var u=r.dgst;r=u,n=Error(Y(419)),n.stack="",n.digest=r,yl({value:n,source:null,stack:null}),e=ip(t,e,a)}else if(Yt||jr(t,e,a,!1),r=(a&t.childLanes)!==0,Yt||r){if(r=yt,r!==null&&(n=dy(r,a),n!==0&&n!==l.retryLane))throw l.retryLane=n,ks(t,n),La(r,t,n),Ym;om(o)||Hc(),e=ip(t,e,a)}else om(o)?(e.flags|=192,e.child=t.child,e=null):(t=l.treeContext,wt=cn(o.nextSibling),sa=e,it=!0,Gi=null,ln=!1,t!==null&&Vy(e,t),e=Kp(e,n.children),e.flags|=4096);return e}return i?(Bi(e),o=n.fallback,i=e.mode,l=t.child,u=l.sibling,n=ni(l,{mode:"hidden",children:n.children}),n.subtreeFlags=l.subtreeFlags&65011712,u!==null?o=ni(u,o):(o=ws(o,i,a,null),o.flags|=2),o.return=e,n.return=e,n.sibling=o,e.child=n,$o(null,n),n=e.child,o=t.child.memoizedState,o===null?o=ap(a):(i=o.cachePool,i!==null?(l=Xt._currentValue,i=i.parent!==l?{parent:l,pool:l}:i):i=qy(),o={baseLanes:o.baseLanes|a,cachePool:i}),n.memoizedState=o,n.childLanes=np(t,r,a),e.memoizedState=tp,$o(t.child,n)):(Pi(e),a=t.child,t=a.sibling,a=ni(a,{mode:"visible",children:n.children}),a.return=e,a.sibling=null,t!==null&&(r=e.deletions,r===null?(e.deletions=[t],e.flags|=16):r.push(t)),e.child=a,e.memoizedState=null,a)}function Kp(t,e){return e=Nc({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function Nc(t,e){return t=Oa(22,t,null,e),t.lanes=0,t}function ip(t,e,a){return Ps(e,t.child,null,a),t=Kp(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Sv(t,e,a){t.lanes|=e;var n=t.alternate;n!==null&&(n.lanes|=e),Op(t.return,e,a)}function sp(t,e,a,n,i,s){var r=t.memoizedState;r===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:i,treeForkCount:s}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=n,r.tail=a,r.tailMode=i,r.treeForkCount=s)}function N_(t,e,a){var n=e.pendingProps,i=n.revealOrder,s=n.tail;n=n.children;var r=Vt.current,o=(r&2)!==0;if(o?(r=r&1|2,e.flags|=128):r&=1,Ct(Vt,r),na(t,e,n,a),n=it?vl:0,!o&&t!==null&&(t.flags&128)!==0)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Sv(t,a,e);else if(t.tag===19)Sv(t,a,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(i){case"forwards":for(a=e.child,i=null;a!==null;)t=a.alternate,t!==null&&Uc(t)===null&&(i=a),a=a.sibling;a=i,a===null?(i=e.child,e.child=null):(i=a.sibling,a.sibling=null),sp(e,!1,i,a,s,n);break;case"backwards":case"unstable_legacy-backwards":for(a=null,i=e.child,e.child=null;i!==null;){if(t=i.alternate,t!==null&&Uc(t)===null){e.child=i;break}t=i.sibling,i.sibling=a,a=i,i=t}sp(e,!0,a,null,s,n);break;case"together":sp(e,!1,null,null,void 0,n);break;default:e.memoizedState=null}return e.child}function ui(t,e,a){if(t!==null&&(e.dependencies=t.dependencies),es|=e.lanes,(a&e.childLanes)===0)if(t!==null){if(jr(t,e,a,!1),(a&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(Y(153));if(e.child!==null){for(t=e.child,a=ni(t,t.pendingProps),e.child=a,a.return=e;t.sibling!==null;)t=t.sibling,a=a.sibling=ni(t,t.pendingProps),a.return=e;a.sibling=null}return e.child}function Zm(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&Ic(t)))}function yL(t,e,a){switch(e.tag){case 3:bc(e,e.stateNode.containerInfo),Ui(e,Xt,t.memoizedState.cache),Ds();break;case 27:case 5:bp(e);break;case 4:bc(e,e.stateNode.containerInfo);break;case 10:Ui(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,Vp(e),null;break;case 13:var n=e.memoizedState;if(n!==null)return n.dehydrated!==null?(Pi(e),e.flags|=128,null):(a&e.child.childLanes)!==0?O_(t,e,a):(Pi(e),t=ui(t,e,a),t!==null?t.sibling:null);Pi(e);break;case 19:var i=(t.flags&128)!==0;if(n=(a&e.childLanes)!==0,n||(jr(t,e,a,!1),n=(a&e.childLanes)!==0),i){if(n)return N_(t,e,a);e.flags|=128}if(i=e.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Ct(Vt,Vt.current),n)break;return null;case 22:return e.lanes=0,B_(t,e,a,e.pendingProps);case 24:Ui(e,Xt,t.memoizedState.cache)}return ui(t,e,a)}function F_(t,e,a){if(t!==null)if(t.memoizedProps!==e.pendingProps)Yt=!0;else{if(!Zm(t,a)&&(e.flags&128)===0)return Yt=!1,yL(t,e,a);Yt=(t.flags&131072)!==0}else Yt=!1,it&&(e.flags&1048576)!==0&&Hy(e,vl,e.index);switch(e.lanes=0,e.tag){case 16:e:{var n=e.pendingProps;if(t=Ls(e.elementType),e.type=t,typeof t=="function")Am(t)?(n=Os(t,n),e.tag=1,e=yv(null,e,t,n,a)):(e.tag=0,e=Zp(null,e,t,n,a));else{if(t!=null){var i=t.$$typeof;if(i===dm){e.tag=11,e=pv(null,e,t,n,a);break e}else if(i===hm){e.tag=14,e=mv(null,e,t,n,a);break e}}throw e=Sp(t)||t,Error(Y(306,e,""))}}return e;case 0:return Zp(t,e,e.type,e.pendingProps,a);case 1:return n=e.type,i=Os(n,e.pendingProps),yv(t,e,n,i,a);case 3:e:{if(bc(e,e.stateNode.containerInfo),t===null)throw Error(Y(387));n=e.pendingProps;var s=e.memoizedState;i=s.element,zp(t,e),ol(e,n,null,a);var r=e.memoizedState;if(n=r.cache,Ui(e,Xt,n),n!==s.cache&&Np(e,[Xt],a,!0),rl(),n=r.element,s.isDehydrated)if(s={element:n,isDehydrated:!1,cache:r.cache},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){e=_v(t,e,n,a);break e}else if(n!==i){i=on(Error(Y(424)),e),yl(i),e=_v(t,e,n,a);break e}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(wt=cn(t.firstChild),sa=e,it=!0,Gi=null,ln=!0,a=Yy(e,null,n,a),e.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(Ds(),n===i){e=ui(t,e,a);break e}na(t,e,n,a)}e=e.child}return e;case 26:return gc(t,e),t===null?(a=Gv(e.type,null,e.pendingProps,null))?e.memoizedState=a:it||(a=e.type,t=e.pendingProps,n=Wc(Vi.current).createElement(a),n[ia]=e,n[Aa]=t,oa(n,a,t),ea(n),e.stateNode=n):e.memoizedState=Gv(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return bp(e),t===null&&it&&(n=e.stateNode=wS(e.type,e.pendingProps,Vi.current),sa=e,ln=!0,i=wt,as(e.type)?(um=i,wt=cn(n.firstChild)):wt=i),na(t,e,e.pendingProps.children,a),gc(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&it&&((i=n=wt)&&(n=YL(n,e.type,e.pendingProps,ln),n!==null?(e.stateNode=n,sa=e,wt=cn(n.firstChild),ln=!1,i=!0):i=!1),i||Qi(e)),bp(e),i=e.type,s=e.pendingProps,r=t!==null?t.memoizedProps:null,n=s.children,sm(i,s)?n=null:r!==null&&sm(i,r)&&(e.flags|=32),e.memoizedState!==null&&(i=Bm(t,e,cL,null,null,a),Ll._currentValue=i),gc(t,e),na(t,e,n,a),e.child;case 6:return t===null&&it&&((t=a=wt)&&(a=ZL(a,e.pendingProps,ln),a!==null?(e.stateNode=a,sa=e,wt=null,t=!0):t=!1),t||Qi(e)),null;case 13:return O_(t,e,a);case 4:return bc(e,e.stateNode.containerInfo),n=e.pendingProps,t===null?e.child=Ps(e,null,n,a):na(t,e,n,a),e.child;case 11:return pv(t,e,e.type,e.pendingProps,a);case 7:return na(t,e,e.pendingProps,a),e.child;case 8:return na(t,e,e.pendingProps.children,a),e.child;case 12:return na(t,e,e.pendingProps.children,a),e.child;case 10:return n=e.pendingProps,Ui(e,e.type,n.value),na(t,e,n.children,a),e.child;case 9:return i=e.type._context,n=e.pendingProps.children,Us(e),i=ra(i),n=n(i),e.flags|=1,na(t,e,n,a),e.child;case 14:return mv(t,e,e.type,e.pendingProps,a);case 15:return P_(t,e,e.type,e.pendingProps,a);case 19:return N_(t,e,a);case 31:return vL(t,e,a);case 22:return B_(t,e,a,e.pendingProps);case 24:return Us(e),n=ra(Xt),t===null?(i=Im(),i===null&&(i=yt,s=Em(),i.pooledCache=s,s.refCount++,s!==null&&(i.pooledCacheLanes|=a),i=s),e.memoizedState={parent:n,cache:i},Dm(e),Ui(e,Xt,i)):((t.lanes&a)!==0&&(zp(t,e),ol(e,null,null,a),rl()),i=t.memoizedState,s=e.memoizedState,i.parent!==n?(i={parent:n,cache:n},e.memoizedState=i,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=i),Ui(e,Xt,n)):(n=s.cache,Ui(e,Xt,n),n!==i.cache&&Np(e,[Xt],a,!0))),na(t,e,e.pendingProps.children,a),e.child;case 29:throw e.pendingProps}throw Error(Y(156,e.tag))}function Zn(t){t.flags|=4}function rp(t,e,a,n,i){if((e=(t.mode&32)!==0)&&(e=!1),e){if(t.flags|=16777216,(i&335544128)===i)if(t.stateNode.complete)t.flags|=8192;else if(lS())t.flags|=8192;else throw Is=Rc,Rm}else t.flags&=-16777217}function Mv(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!RS(e))if(lS())t.flags|=8192;else throw Is=Rc,Rm}function ec(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?uy():536870912,t.lanes|=e,qr|=e)}function Xo(t,e){if(!it)switch(t.tailMode){case"hidden":e=t.tail;for(var a=null;e!==null;)e.alternate!==null&&(a=e),e=e.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:n.sibling=null}}function Tt(t){var e=t.alternate!==null&&t.alternate.child===t.child,a=0,n=0;if(e)for(var i=t.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags&65011712,n|=i.flags&65011712,i.return=t,i=i.sibling;else for(i=t.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags,n|=i.flags,i.return=t,i=i.sibling;return t.subtreeFlags|=n,t.childLanes=a,e}function _L(t,e,a){var n=e.pendingProps;switch(wm(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Tt(e),null;case 1:return Tt(e),null;case 3:return a=e.stateNode,n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),ii(Xt),Fr(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(mr(e)?Zn(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,jh())),Tt(e),null;case 26:var i=e.type,s=e.memoizedState;return t===null?(Zn(e),s!==null?(Tt(e),Mv(e,s)):(Tt(e),rp(e,i,null,n,a))):s?s!==t.memoizedState?(Zn(e),Tt(e),Mv(e,s)):(Tt(e),e.flags&=-16777217):(t=t.memoizedProps,t!==n&&Zn(e),Tt(e),rp(e,i,t,n,a)),null;case 27:if(Cc(e),a=Vi.current,i=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&Zn(e);else{if(!n){if(e.stateNode===null)throw Error(Y(166));return Tt(e),null}t=Un.current,mr(e)?j0(e,t):(t=wS(i,n,a),e.stateNode=t,Zn(e))}return Tt(e),null;case 5:if(Cc(e),i=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&Zn(e);else{if(!n){if(e.stateNode===null)throw Error(Y(166));return Tt(e),null}if(s=Un.current,mr(e))j0(e,s);else{var r=Wc(Vi.current);switch(s){case 1:s=r.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:s=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":s=r.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":s=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":s=r.createElement("div"),s.innerHTML="<script><\/script>",s=s.removeChild(s.firstChild);break;case"select":s=typeof n.is=="string"?r.createElement("select",{is:n.is}):r.createElement("select"),n.multiple?s.multiple=!0:n.size&&(s.size=n.size);break;default:s=typeof n.is=="string"?r.createElement(i,{is:n.is}):r.createElement(i)}}s[ia]=e,s[Aa]=n;e:for(r=e.child;r!==null;){if(r.tag===5||r.tag===6)s.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===e)break e;for(;r.sibling===null;){if(r.return===null||r.return===e)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}e.stateNode=s;e:switch(oa(s,i,n),i){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&Zn(e)}}return Tt(e),rp(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,a),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==n&&Zn(e);else{if(typeof n!="string"&&e.stateNode===null)throw Error(Y(166));if(t=Vi.current,mr(e)){if(t=e.stateNode,a=e.memoizedProps,n=null,i=sa,i!==null)switch(i.tag){case 27:case 5:n=i.memoizedProps}t[ia]=e,t=!!(t.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||CS(t.nodeValue,a)),t||Qi(e,!0)}else t=Wc(t).createTextNode(n),t[ia]=e,e.stateNode=t}return Tt(e),null;case 31:if(a=e.memoizedState,t===null||t.memoizedState!==null){if(n=mr(e),a!==null){if(t===null){if(!n)throw Error(Y(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Y(557));t[ia]=e}else Ds(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Tt(e),t=!1}else a=jh(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return e.flags&256?(Ba(e),e):(Ba(e),null);if((e.flags&128)!==0)throw Error(Y(558))}return Tt(e),null;case 13:if(n=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(i=mr(e),n!==null&&n.dehydrated!==null){if(t===null){if(!i)throw Error(Y(318));if(i=e.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(Y(317));i[ia]=e}else Ds(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Tt(e),i=!1}else i=jh(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),i=!0;if(!i)return e.flags&256?(Ba(e),e):(Ba(e),null)}return Ba(e),(e.flags&128)!==0?(e.lanes=a,e):(a=n!==null,t=t!==null&&t.memoizedState!==null,a&&(n=e.child,i=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(i=n.alternate.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==i&&(n.flags|=2048)),a!==t&&a&&(e.child.flags|=8192),ec(e,e.updateQueue),Tt(e),null);case 4:return Fr(),t===null&&tg(e.stateNode.containerInfo),Tt(e),null;case 10:return ii(e.type),Tt(e),null;case 19:if(ta(Vt),n=e.memoizedState,n===null)return Tt(e),null;if(i=(e.flags&128)!==0,s=n.rendering,s===null)if(i)Xo(n,!1);else{if(kt!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(s=Uc(t),s!==null){for(e.flags|=128,Xo(n,!1),t=s.updateQueue,e.updateQueue=t,ec(e,t),e.subtreeFlags=0,t=a,a=e.child;a!==null;)zy(a,t),a=a.sibling;return Ct(Vt,Vt.current&1|2),it&&Qn(e,n.treeForkCount),e.child}t=t.sibling}n.tail!==null&&Fa()>zc&&(e.flags|=128,i=!0,Xo(n,!1),e.lanes=4194304)}else{if(!i)if(t=Uc(s),t!==null){if(e.flags|=128,i=!0,t=t.updateQueue,e.updateQueue=t,ec(e,t),Xo(n,!0),n.tail===null&&n.tailMode==="hidden"&&!s.alternate&&!it)return Tt(e),null}else 2*Fa()-n.renderingStartTime>zc&&a!==536870912&&(e.flags|=128,i=!0,Xo(n,!1),e.lanes=4194304);n.isBackwards?(s.sibling=e.child,e.child=s):(t=n.last,t!==null?t.sibling=s:e.child=s,n.last=s)}return n.tail!==null?(t=n.tail,n.rendering=t,n.tail=t.sibling,n.renderingStartTime=Fa(),t.sibling=null,a=Vt.current,Ct(Vt,i?a&1|2:a&1),it&&Qn(e,n.treeForkCount),t):(Tt(e),null);case 22:case 23:return Ba(e),Um(),n=e.memoizedState!==null,t!==null?t.memoizedState!==null!==n&&(e.flags|=8192):n&&(e.flags|=8192),n?(a&536870912)!==0&&(e.flags&128)===0&&(Tt(e),e.subtreeFlags&6&&(e.flags|=8192)):Tt(e),a=e.updateQueue,a!==null&&ec(e,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),n=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),n!==a&&(e.flags|=2048),t!==null&&ta(Es),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),ii(Xt),Tt(e),null;case 25:return null;case 30:return null}throw Error(Y(156,e.tag))}function SL(t,e){switch(wm(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return ii(Xt),Fr(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return Cc(e),null;case 31:if(e.memoizedState!==null){if(Ba(e),e.alternate===null)throw Error(Y(340));Ds()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(Ba(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(Y(340));Ds()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return ta(Vt),null;case 4:return Fr(),null;case 10:return ii(e.type),null;case 22:case 23:return Ba(e),Um(),t!==null&&ta(Es),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return ii(Xt),null;case 25:return null;default:return null}}function z_(t,e){switch(wm(e),e.tag){case 3:ii(Xt),Fr();break;case 26:case 27:case 5:Cc(e);break;case 4:Fr();break;case 31:e.memoizedState!==null&&Ba(e);break;case 13:Ba(e);break;case 19:ta(Vt);break;case 10:ii(e.type);break;case 22:case 23:Ba(e),Um(),t!==null&&ta(Es);break;case 24:ii(Xt)}}function Ol(t,e){try{var a=e.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var i=n.next;a=i;do{if((a.tag&t)===t){n=void 0;var s=a.create,r=a.inst;n=s(),r.destroy=n}a=a.next}while(a!==i)}}catch(o){ht(e,e.return,o)}}function $i(t,e,a){try{var n=e.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&t)===t){var r=n.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,i=e;var l=a,u=o;try{u()}catch(c){ht(i,l,c)}}}n=n.next}while(n!==s)}}catch(c){ht(e,e.return,c)}}function k_(t){var e=t.updateQueue;if(e!==null){var a=t.stateNode;try{Ky(e,a)}catch(n){ht(t,t.return,n)}}}function H_(t,e,a){a.props=Os(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(n){ht(t,e,n)}}function ul(t,e){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var n=t.stateNode;break;case 30:n=t.stateNode;break;default:n=t.stateNode}typeof a=="function"?t.refCleanup=a(n):a.current=n}}catch(i){ht(t,e,i)}}function Dn(t,e){var a=t.ref,n=t.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(i){ht(t,e,i)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(i){ht(t,e,i)}else a.current=null}function V_(t){var e=t.type,a=t.memoizedProps,n=t.stateNode;try{e:switch(e){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(i){ht(t,t.return,i)}}function op(t,e,a){try{var n=t.stateNode;HL(n,t.type,a,e),n[Aa]=e}catch(i){ht(t,t.return,i)}}function G_(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&as(t.type)||t.tag===4}function lp(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||G_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&as(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Jp(t,e,a){var n=t.tag;if(n===5||n===6)t=t.stateNode,e?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(t,e):(e=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,e.appendChild(t),a=a._reactRootContainer,a!=null||e.onclick!==null||(e.onclick=ti));else if(n!==4&&(n===27&&as(t.type)&&(a=t.stateNode,e=null),t=t.child,t!==null))for(Jp(t,e,a),t=t.sibling;t!==null;)Jp(t,e,a),t=t.sibling}function Fc(t,e,a){var n=t.tag;if(n===5||n===6)t=t.stateNode,e?a.insertBefore(t,e):a.appendChild(t);else if(n!==4&&(n===27&&as(t.type)&&(a=t.stateNode),t=t.child,t!==null))for(Fc(t,e,a),t=t.sibling;t!==null;)Fc(t,e,a),t=t.sibling}function q_(t){var e=t.stateNode,a=t.memoizedProps;try{for(var n=t.type,i=e.attributes;i.length;)e.removeAttributeNode(i[0]);oa(e,n,a),e[ia]=t,e[Aa]=a}catch(s){ht(t,t.return,s)}}var $n=!1,Wt=!1,up=!1,bv=typeof WeakSet=="function"?WeakSet:Set,$t=null;function ML(t,e){if(t=t.containerInfo,nm=Kc,t=Ry(t),bm(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else e:{a=(a=t.ownerDocument)&&a.defaultView||window;var n=a.getSelection&&a.getSelection();if(n&&n.rangeCount!==0){a=n.anchorNode;var i=n.anchorOffset,s=n.focusNode;n=n.focusOffset;try{a.nodeType,s.nodeType}catch{a=null;break e}var r=0,o=-1,l=-1,u=0,c=0,h=t,d=null;t:for(;;){for(var p;h!==a||i!==0&&h.nodeType!==3||(o=r+i),h!==s||n!==0&&h.nodeType!==3||(l=r+n),h.nodeType===3&&(r+=h.nodeValue.length),(p=h.firstChild)!==null;)d=h,h=p;for(;;){if(h===t)break t;if(d===a&&++u===i&&(o=r),d===s&&++c===n&&(l=r),(p=h.nextSibling)!==null)break;h=d,d=h.parentNode}h=p}a=o===-1||l===-1?null:{start:o,end:l}}else a=null}a=a||{start:0,end:0}}else a=null;for(im={focusedElem:t,selectionRange:a},Kc=!1,$t=e;$t!==null;)if(e=$t,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,$t=t;else for(;$t!==null;){switch(e=$t,s=e.alternate,t=e.flags,e.tag){case 0:if((t&4)!==0&&(t=e.updateQueue,t=t!==null?t.events:null,t!==null))for(a=0;a<t.length;a++)i=t[a],i.ref.impl=i.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&s!==null){t=void 0,a=e,i=s.memoizedProps,s=s.memoizedState,n=a.stateNode;try{var g=Os(a.type,i);t=n.getSnapshotBeforeUpdate(g,s),n.__reactInternalSnapshotBeforeUpdate=t}catch(_){ht(a,a.return,_)}}break;case 3:if((t&1024)!==0){if(t=e.stateNode.containerInfo,a=t.nodeType,a===9)rm(t);else if(a===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":rm(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(Y(163))}if(t=e.sibling,t!==null){t.return=e.return,$t=t;break}$t=e.return}}function W_(t,e,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:Jn(t,a),n&4&&Ol(5,a);break;case 1:if(Jn(t,a),n&4)if(t=a.stateNode,e===null)try{t.componentDidMount()}catch(r){ht(a,a.return,r)}else{var i=Os(a.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(i,e,t.__reactInternalSnapshotBeforeUpdate)}catch(r){ht(a,a.return,r)}}n&64&&k_(a),n&512&&ul(a,a.return);break;case 3:if(Jn(t,a),n&64&&(t=a.updateQueue,t!==null)){if(e=null,a.child!==null)switch(a.child.tag){case 27:case 5:e=a.child.stateNode;break;case 1:e=a.child.stateNode}try{Ky(t,e)}catch(r){ht(a,a.return,r)}}break;case 27:e===null&&n&4&&q_(a);case 26:case 5:Jn(t,a),e===null&&n&4&&V_(a),n&512&&ul(a,a.return);break;case 12:Jn(t,a);break;case 31:Jn(t,a),n&4&&Z_(t,a);break;case 13:Jn(t,a),n&4&&K_(t,a),n&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=RL.bind(null,a),KL(t,a))));break;case 22:if(n=a.memoizedState!==null||$n,!n){e=e!==null&&e.memoizedState!==null||Wt,i=$n;var s=Wt;$n=n,(Wt=e)&&!s?jn(t,a,(a.subtreeFlags&8772)!==0):Jn(t,a),$n=i,Wt=s}break;case 30:break;default:Jn(t,a)}}function X_(t){var e=t.alternate;e!==null&&(t.alternate=null,X_(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&xm(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Ut=null,ba=!1;function Kn(t,e,a){for(a=a.child;a!==null;)Y_(t,e,a),a=a.sibling}function Y_(t,e,a){if(za&&typeof za.onCommitFiberUnmount=="function")try{za.onCommitFiberUnmount(El,a)}catch{}switch(a.tag){case 26:Wt||Dn(a,e),Kn(t,e,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Wt||Dn(a,e);var n=Ut,i=ba;as(a.type)&&(Ut=a.stateNode,ba=!1),Kn(t,e,a),hl(a.stateNode),Ut=n,ba=i;break;case 5:Wt||Dn(a,e);case 6:if(n=Ut,i=ba,Ut=null,Kn(t,e,a),Ut=n,ba=i,Ut!==null)if(ba)try{(Ut.nodeType===9?Ut.body:Ut.nodeName==="HTML"?Ut.ownerDocument.body:Ut).removeChild(a.stateNode)}catch(s){ht(a,e,s)}else try{Ut.removeChild(a.stateNode)}catch(s){ht(a,e,s)}break;case 18:Ut!==null&&(ba?(t=Ut,Fv(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Zr(t)):Fv(Ut,a.stateNode));break;case 4:n=Ut,i=ba,Ut=a.stateNode.containerInfo,ba=!0,Kn(t,e,a),Ut=n,ba=i;break;case 0:case 11:case 14:case 15:$i(2,a,e),Wt||$i(4,a,e),Kn(t,e,a);break;case 1:Wt||(Dn(a,e),n=a.stateNode,typeof n.componentWillUnmount=="function"&&H_(a,e,n)),Kn(t,e,a);break;case 21:Kn(t,e,a);break;case 22:Wt=(n=Wt)||a.memoizedState!==null,Kn(t,e,a),Wt=n;break;default:Kn(t,e,a)}}function Z_(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Zr(t)}catch(a){ht(e,e.return,a)}}}function K_(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Zr(t)}catch(a){ht(e,e.return,a)}}function bL(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new bv),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new bv),e;default:throw Error(Y(435,t.tag))}}function tc(t,e){var a=bL(t);e.forEach(function(n){if(!a.has(n)){a.add(n);var i=DL.bind(null,t,n);n.then(i,i)}})}function Sa(t,e){var a=e.deletions;if(a!==null)for(var n=0;n<a.length;n++){var i=a[n],s=t,r=e,o=r;e:for(;o!==null;){switch(o.tag){case 27:if(as(o.type)){Ut=o.stateNode,ba=!1;break e}break;case 5:Ut=o.stateNode,ba=!1;break e;case 3:case 4:Ut=o.stateNode.containerInfo,ba=!0;break e}o=o.return}if(Ut===null)throw Error(Y(160));Y_(s,r,i),Ut=null,ba=!1,s=i.alternate,s!==null&&(s.return=null),i.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)J_(e,t),e=e.sibling}var gn=null;function J_(t,e){var a=t.alternate,n=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:Sa(e,t),Ma(t),n&4&&($i(3,t,t.return),Ol(3,t),$i(5,t,t.return));break;case 1:Sa(e,t),Ma(t),n&512&&(Wt||a===null||Dn(a,a.return)),n&64&&$n&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:var i=gn;if(Sa(e,t),Ma(t),n&512&&(Wt||a===null||Dn(a,a.return)),n&4){var s=a!==null?a.memoizedState:null;if(n=t.memoizedState,a===null)if(n===null)if(t.stateNode===null){e:{n=t.type,a=t.memoizedProps,i=i.ownerDocument||i;t:switch(n){case"title":s=i.getElementsByTagName("title")[0],(!s||s[Dl]||s[ia]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=i.createElement(n),i.head.insertBefore(s,i.querySelector("head > title"))),oa(s,n,a),s[ia]=t,ea(s),n=s;break e;case"link":var r=Wv("link","href",i).get(n+(a.href||""));if(r){for(var o=0;o<r.length;o++)if(s=r[o],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){r.splice(o,1);break t}}s=i.createElement(n),oa(s,n,a),i.head.appendChild(s);break;case"meta":if(r=Wv("meta","content",i).get(n+(a.content||""))){for(o=0;o<r.length;o++)if(s=r[o],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){r.splice(o,1);break t}}s=i.createElement(n),oa(s,n,a),i.head.appendChild(s);break;default:throw Error(Y(468,n))}s[ia]=t,ea(s),n=s}t.stateNode=n}else Xv(i,t.type,t.stateNode);else t.stateNode=qv(i,n,t.memoizedProps);else s!==n?(s===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):s.count--,n===null?Xv(i,t.type,t.stateNode):qv(i,n,t.memoizedProps)):n===null&&t.stateNode!==null&&op(t,t.memoizedProps,a.memoizedProps)}break;case 27:Sa(e,t),Ma(t),n&512&&(Wt||a===null||Dn(a,a.return)),a!==null&&n&4&&op(t,t.memoizedProps,a.memoizedProps);break;case 5:if(Sa(e,t),Ma(t),n&512&&(Wt||a===null||Dn(a,a.return)),t.flags&32){i=t.stateNode;try{kr(i,"")}catch(g){ht(t,t.return,g)}}n&4&&t.stateNode!=null&&(i=t.memoizedProps,op(t,i,a!==null?a.memoizedProps:i)),n&1024&&(up=!0);break;case 6:if(Sa(e,t),Ma(t),n&4){if(t.stateNode===null)throw Error(Y(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n}catch(g){ht(t,t.return,g)}}break;case 3:if(yc=null,i=gn,gn=Xc(e.containerInfo),Sa(e,t),gn=i,Ma(t),n&4&&a!==null&&a.memoizedState.isDehydrated)try{Zr(e.containerInfo)}catch(g){ht(t,t.return,g)}up&&(up=!1,j_(t));break;case 4:n=gn,gn=Xc(t.stateNode.containerInfo),Sa(e,t),Ma(t),gn=n;break;case 12:Sa(e,t),Ma(t);break;case 31:Sa(e,t),Ma(t),n&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,tc(t,n)));break;case 13:Sa(e,t),Ma(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(uf=Fa()),n&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,tc(t,n)));break;case 22:i=t.memoizedState!==null;var l=a!==null&&a.memoizedState!==null,u=$n,c=Wt;if($n=u||i,Wt=c||l,Sa(e,t),Wt=c,$n=u,Ma(t),n&8192)e:for(e=t.stateNode,e._visibility=i?e._visibility&-2:e._visibility|1,i&&(a===null||l||$n||Wt||As(t)),a=null,e=t;;){if(e.tag===5||e.tag===26){if(a===null){l=a=e;try{if(s=l.stateNode,i)r=s.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none";else{o=l.stateNode;var h=l.memoizedProps.style,d=h!=null&&h.hasOwnProperty("display")?h.display:null;o.style.display=d==null||typeof d=="boolean"?"":(""+d).trim()}}catch(g){ht(l,l.return,g)}}}else if(e.tag===6){if(a===null){l=e;try{l.stateNode.nodeValue=i?"":l.memoizedProps}catch(g){ht(l,l.return,g)}}}else if(e.tag===18){if(a===null){l=e;try{var p=l.stateNode;i?zv(p,!0):zv(l.stateNode,!1)}catch(g){ht(l,l.return,g)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===t)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;a===e&&(a=null),e=e.return}a===e&&(a=null),e.sibling.return=e.return,e=e.sibling}n&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,tc(t,a))));break;case 19:Sa(e,t),Ma(t),n&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,tc(t,n)));break;case 30:break;case 21:break;default:Sa(e,t),Ma(t)}}function Ma(t){var e=t.flags;if(e&2){try{for(var a,n=t.return;n!==null;){if(G_(n)){a=n;break}n=n.return}if(a==null)throw Error(Y(160));switch(a.tag){case 27:var i=a.stateNode,s=lp(t);Fc(t,s,i);break;case 5:var r=a.stateNode;a.flags&32&&(kr(r,""),a.flags&=-33);var o=lp(t);Fc(t,o,r);break;case 3:case 4:var l=a.stateNode.containerInfo,u=lp(t);Jp(t,u,l);break;default:throw Error(Y(161))}}catch(c){ht(t,t.return,c)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function j_(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;j_(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),t=t.sibling}}function Jn(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)W_(t,e.alternate,e),e=e.sibling}function As(t){for(t=t.child;t!==null;){var e=t;switch(e.tag){case 0:case 11:case 14:case 15:$i(4,e,e.return),As(e);break;case 1:Dn(e,e.return);var a=e.stateNode;typeof a.componentWillUnmount=="function"&&H_(e,e.return,a),As(e);break;case 27:hl(e.stateNode);case 26:case 5:Dn(e,e.return),As(e);break;case 22:e.memoizedState===null&&As(e);break;case 30:As(e);break;default:As(e)}t=t.sibling}}function jn(t,e,a){for(a=a&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var n=e.alternate,i=t,s=e,r=s.flags;switch(s.tag){case 0:case 11:case 15:jn(i,s,a),Ol(4,s);break;case 1:if(jn(i,s,a),n=s,i=n.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(u){ht(n,n.return,u)}if(n=s,i=n.updateQueue,i!==null){var o=n.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)Zy(l[i],o)}catch(u){ht(n,n.return,u)}}a&&r&64&&k_(s),ul(s,s.return);break;case 27:q_(s);case 26:case 5:jn(i,s,a),a&&n===null&&r&4&&V_(s),ul(s,s.return);break;case 12:jn(i,s,a);break;case 31:jn(i,s,a),a&&r&4&&Z_(i,s);break;case 13:jn(i,s,a),a&&r&4&&K_(i,s);break;case 22:s.memoizedState===null&&jn(i,s,a),ul(s,s.return);break;case 30:break;default:jn(i,s,a)}e=e.sibling}}function Km(t,e){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Pl(a))}function Jm(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Pl(t))}function mn(t,e,a,n){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Q_(t,e,a,n),e=e.sibling}function Q_(t,e,a,n){var i=e.flags;switch(e.tag){case 0:case 11:case 15:mn(t,e,a,n),i&2048&&Ol(9,e);break;case 1:mn(t,e,a,n);break;case 3:mn(t,e,a,n),i&2048&&(t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Pl(t)));break;case 12:if(i&2048){mn(t,e,a,n),t=e.stateNode;try{var s=e.memoizedProps,r=s.id,o=s.onPostCommit;typeof o=="function"&&o(r,e.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(l){ht(e,e.return,l)}}else mn(t,e,a,n);break;case 31:mn(t,e,a,n);break;case 13:mn(t,e,a,n);break;case 23:break;case 22:s=e.stateNode,r=e.alternate,e.memoizedState!==null?s._visibility&2?mn(t,e,a,n):cl(t,e):s._visibility&2?mn(t,e,a,n):(s._visibility|=2,xr(t,e,a,n,(e.subtreeFlags&10256)!==0||!1)),i&2048&&Km(r,e);break;case 24:mn(t,e,a,n),i&2048&&Jm(e.alternate,e);break;default:mn(t,e,a,n)}}function xr(t,e,a,n,i){for(i=i&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var s=t,r=e,o=a,l=n,u=r.flags;switch(r.tag){case 0:case 11:case 15:xr(s,r,o,l,i),Ol(8,r);break;case 23:break;case 22:var c=r.stateNode;r.memoizedState!==null?c._visibility&2?xr(s,r,o,l,i):cl(s,r):(c._visibility|=2,xr(s,r,o,l,i)),i&&u&2048&&Km(r.alternate,r);break;case 24:xr(s,r,o,l,i),i&&u&2048&&Jm(r.alternate,r);break;default:xr(s,r,o,l,i)}e=e.sibling}}function cl(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var a=t,n=e,i=n.flags;switch(n.tag){case 22:cl(a,n),i&2048&&Km(n.alternate,n);break;case 24:cl(a,n),i&2048&&Jm(n.alternate,n);break;default:cl(a,n)}e=e.sibling}}var el=8192;function gr(t,e,a){if(t.subtreeFlags&el)for(t=t.child;t!==null;)$_(t,e,a),t=t.sibling}function $_(t,e,a){switch(t.tag){case 26:gr(t,e,a),t.flags&el&&t.memoizedState!==null&&oA(a,gn,t.memoizedState,t.memoizedProps);break;case 5:gr(t,e,a);break;case 3:case 4:var n=gn;gn=Xc(t.stateNode.containerInfo),gr(t,e,a),gn=n;break;case 22:t.memoizedState===null&&(n=t.alternate,n!==null&&n.memoizedState!==null?(n=el,el=16777216,gr(t,e,a),el=n):gr(t,e,a));break;default:gr(t,e,a)}}function eS(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Yo(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];$t=n,aS(n,t)}eS(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)tS(t),t=t.sibling}function tS(t){switch(t.tag){case 0:case 11:case 15:Yo(t),t.flags&2048&&$i(9,t,t.return);break;case 3:Yo(t);break;case 12:Yo(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,xc(t)):Yo(t);break;default:Yo(t)}}function xc(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];$t=n,aS(n,t)}eS(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:$i(8,e,e.return),xc(e);break;case 22:a=e.stateNode,a._visibility&2&&(a._visibility&=-3,xc(e));break;default:xc(e)}t=t.sibling}}function aS(t,e){for(;$t!==null;){var a=$t;switch(a.tag){case 0:case 11:case 15:$i(8,a,e);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:Pl(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,$t=n;else e:for(a=t;$t!==null;){n=$t;var i=n.sibling,s=n.return;if(X_(n),n===a){$t=null;break e}if(i!==null){i.return=s,$t=i;break e}$t=s}}}var CL={getCacheForType:function(t){var e=ra(Xt),a=e.data.get(t);return a===void 0&&(a=t(),e.data.set(t,a)),a},cacheSignal:function(){return ra(Xt).controller.signal}},LL=typeof WeakMap=="function"?WeakMap:Map,lt=0,yt=null,$e=null,nt=0,dt=0,Pa=null,zi=!1,$r=!1,jm=!1,ci=0,kt=0,es=0,Rs=0,Qm=0,Na=0,qr=0,fl=null,Ca=null,jp=!1,uf=0,nS=0,zc=1/0,kc=null,Xi=null,Kt=0,Yi=null,Wr=null,si=0,Qp=0,$p=null,iS=null,dl=0,em=null;function Ha(){return(lt&2)!==0&&nt!==0?nt&-nt:Ne.T!==null?eg():hy()}function sS(){if(Na===0)if((nt&536870912)===0||it){var t=Wu;Wu<<=1,(Wu&3932160)===0&&(Wu=262144),Na=t}else Na=536870912;return t=Ga.current,t!==null&&(t.flags|=32),Na}function La(t,e,a){(t===yt&&(dt===2||dt===9)||t.cancelPendingCommit!==null)&&(Xr(t,0),ki(t,nt,Na,!1)),Rl(t,a),((lt&2)===0||t!==yt)&&(t===yt&&((lt&2)===0&&(Rs|=a),kt===4&&ki(t,nt,Na,!1)),Bn(t))}function rS(t,e,a){if((lt&6)!==0)throw Error(Y(327));var n=!a&&(e&127)===0&&(e&t.expiredLanes)===0||Il(t,e),i=n?wL(t,e):cp(t,e,!0),s=n;do{if(i===0){$r&&!n&&ki(t,e,0,!1);break}else{if(a=t.current.alternate,s&&!AL(a)){i=cp(t,e,!1),s=!1;continue}if(i===2){if(s=e,t.errorRecoveryDisabledLanes&s)var r=0;else r=t.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){e=r;e:{var o=t;i=fl;var l=o.current.memoizedState.isDehydrated;if(l&&(Xr(o,r).flags|=256),r=cp(o,r,!1),r!==2){if(jm&&!l){o.errorRecoveryDisabledLanes|=s,Rs|=s,i=4;break e}s=Ca,Ca=i,s!==null&&(Ca===null?Ca=s:Ca.push.apply(Ca,s))}i=r}if(s=!1,i!==2)continue}}if(i===1){Xr(t,0),ki(t,e,0,!0);break}e:{switch(n=t,s=i,s){case 0:case 1:throw Error(Y(345));case 4:if((e&4194048)!==e)break;case 6:ki(n,e,Na,!zi);break e;case 2:Ca=null;break;case 3:case 5:break;default:throw Error(Y(329))}if((e&62914560)===e&&(i=uf+300-Fa(),10<i)){if(ki(n,e,Na,!zi),jc(n,0,!0)!==0)break e;si=e,n.timeoutHandle=AS(Cv.bind(null,n,a,Ca,kc,jp,e,Na,Rs,qr,zi,s,"Throttled",-0,0),i);break e}Cv(n,a,Ca,kc,jp,e,Na,Rs,qr,zi,s,null,-0,0)}}break}while(!0);Bn(t)}function Cv(t,e,a,n,i,s,r,o,l,u,c,h,d,p){if(t.timeoutHandle=-1,h=e.subtreeFlags,h&8192||(h&16785408)===16785408){h={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ti},$_(e,s,h);var g=(s&62914560)===s?uf-Fa():(s&4194048)===s?nS-Fa():0;if(g=lA(h,g),g!==null){si=s,t.cancelPendingCommit=g(Av.bind(null,t,e,s,a,n,i,r,o,l,c,h,null,d,p)),ki(t,s,r,!u);return}}Av(t,e,s,a,n,i,r,o,l)}function AL(t){for(var e=t;;){var a=e.tag;if((a===0||a===11||a===15)&&e.flags&16384&&(a=e.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var i=a[n],s=i.getSnapshot;i=i.value;try{if(!Va(s(),i))return!1}catch{return!1}}if(a=e.child,e.subtreeFlags&16384&&a!==null)a.return=e,e=a;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function ki(t,e,a,n){e&=~Qm,e&=~Rs,t.suspendedLanes|=e,t.pingedLanes&=~e,n&&(t.warmLanes|=e),n=t.expirationTimes;for(var i=e;0<i;){var s=31-ka(i),r=1<<s;n[s]=-1,i&=~r}a!==0&&cy(t,a,e)}function cf(){return(lt&6)===0?(Nl(0,!1),!1):!0}function $m(){if($e!==null){if(dt===0)var t=$e.return;else t=$e,ai=Hs=null,Fm(t),Br=null,_l=0,t=$e;for(;t!==null;)z_(t.alternate,t),t=t.return;$e=null}}function Xr(t,e){var a=t.timeoutHandle;a!==-1&&(t.timeoutHandle=-1,qL(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),si=0,$m(),yt=t,$e=a=ni(t.current,null),nt=e,dt=0,Pa=null,zi=!1,$r=Il(t,e),jm=!1,qr=Na=Qm=Rs=es=kt=0,Ca=fl=null,jp=!1,(e&8)!==0&&(e|=e&32);var n=t.entangledLanes;if(n!==0)for(t=t.entanglements,n&=e;0<n;){var i=31-ka(n),s=1<<i;e|=t[i],n&=~s}return ci=e,tf(),a}function oS(t,e){We=null,Ne.H=Ml,e===Qr||e===nf?(e=av(),dt=3):e===Rm?(e=av(),dt=4):dt=e===Ym?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,Pa=e,$e===null&&(kt=1,Oc(t,on(e,t.current)))}function lS(){var t=Ga.current;return t===null?!0:(nt&4194048)===nt?un===null:(nt&62914560)===nt||(nt&536870912)!==0?t===un:!1}function uS(){var t=Ne.H;return Ne.H=Ml,t===null?Ml:t}function cS(){var t=Ne.A;return Ne.A=CL,t}function Hc(){kt=4,zi||(nt&4194048)!==nt&&Ga.current!==null||($r=!0),(es&134217727)===0&&(Rs&134217727)===0||yt===null||ki(yt,nt,Na,!1)}function cp(t,e,a){var n=lt;lt|=2;var i=uS(),s=cS();(yt!==t||nt!==e)&&(kc=null,Xr(t,e)),e=!1;var r=kt;e:do try{if(dt!==0&&$e!==null){var o=$e,l=Pa;switch(dt){case 8:$m(),r=6;break e;case 3:case 2:case 9:case 6:Ga.current===null&&(e=!0);var u=dt;if(dt=0,Pa=null,Ir(t,o,l,u),a&&$r){r=0;break e}break;default:u=dt,dt=0,Pa=null,Ir(t,o,l,u)}}TL(),r=kt;break}catch(c){oS(t,c)}while(!0);return e&&t.shellSuspendCounter++,ai=Hs=null,lt=n,Ne.H=i,Ne.A=s,$e===null&&(yt=null,nt=0,tf()),r}function TL(){for(;$e!==null;)fS($e)}function wL(t,e){var a=lt;lt|=2;var n=uS(),i=cS();yt!==t||nt!==e?(kc=null,zc=Fa()+500,Xr(t,e)):$r=Il(t,e);e:do try{if(dt!==0&&$e!==null){e=$e;var s=Pa;t:switch(dt){case 1:dt=0,Pa=null,Ir(t,e,s,1);break;case 2:case 9:if(tv(s)){dt=0,Pa=null,Lv(e);break}e=function(){dt!==2&&dt!==9||yt!==t||(dt=7),Bn(t)},s.then(e,e);break e;case 3:dt=7;break e;case 4:dt=5;break e;case 7:tv(s)?(dt=0,Pa=null,Lv(e)):(dt=0,Pa=null,Ir(t,e,s,7));break;case 5:var r=null;switch($e.tag){case 26:r=$e.memoizedState;case 5:case 27:var o=$e;if(r?RS(r):o.stateNode.complete){dt=0,Pa=null;var l=o.sibling;if(l!==null)$e=l;else{var u=o.return;u!==null?($e=u,ff(u)):$e=null}break t}}dt=0,Pa=null,Ir(t,e,s,5);break;case 6:dt=0,Pa=null,Ir(t,e,s,6);break;case 8:$m(),kt=6;break e;default:throw Error(Y(462))}}EL();break}catch(c){oS(t,c)}while(!0);return ai=Hs=null,Ne.H=n,Ne.A=i,lt=a,$e!==null?0:(yt=null,nt=0,tf(),kt)}function EL(){for(;$e!==null&&!Q1();)fS($e)}function fS(t){var e=F_(t.alternate,t,ci);t.memoizedProps=t.pendingProps,e===null?ff(t):$e=e}function Lv(t){var e=t,a=e.alternate;switch(e.tag){case 15:case 0:e=vv(a,e,e.pendingProps,e.type,void 0,nt);break;case 11:e=vv(a,e,e.pendingProps,e.type.render,e.ref,nt);break;case 5:Fm(e);default:z_(a,e),e=$e=zy(e,ci),e=F_(a,e,ci)}t.memoizedProps=t.pendingProps,e===null?ff(t):$e=e}function Ir(t,e,a,n){ai=Hs=null,Fm(e),Br=null,_l=0;var i=e.return;try{if(xL(t,i,e,a,nt)){kt=1,Oc(t,on(a,t.current)),$e=null;return}}catch(s){if(i!==null)throw $e=i,s;kt=1,Oc(t,on(a,t.current)),$e=null;return}e.flags&32768?(it||n===1?t=!0:$r||(nt&536870912)!==0?t=!1:(zi=t=!0,(n===2||n===9||n===3||n===6)&&(n=Ga.current,n!==null&&n.tag===13&&(n.flags|=16384))),dS(e,t)):ff(e)}function ff(t){var e=t;do{if((e.flags&32768)!==0){dS(e,zi);return}t=e.return;var a=_L(e.alternate,e,ci);if(a!==null){$e=a;return}if(e=e.sibling,e!==null){$e=e;return}$e=e=t}while(e!==null);kt===0&&(kt=5)}function dS(t,e){do{var a=SL(t.alternate,t);if(a!==null){a.flags&=32767,$e=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!e&&(t=t.sibling,t!==null)){$e=t;return}$e=t=a}while(t!==null);kt=6,$e=null}function Av(t,e,a,n,i,s,r,o,l){t.cancelPendingCommit=null;do df();while(Kt!==0);if((lt&6)!==0)throw Error(Y(327));if(e!==null){if(e===t.current)throw Error(Y(177));if(s=e.lanes|e.childLanes,s|=Cm,lC(t,a,s,r,o,l),t===yt&&($e=yt=null,nt=0),Wr=e,Yi=t,si=a,Qp=s,$p=i,iS=n,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,UL(Lc,function(){return xS(),null})):(t.callbackNode=null,t.callbackPriority=0),n=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||n){n=Ne.T,Ne.T=null,i=ut.p,ut.p=2,r=lt,lt|=4;try{ML(t,e,a)}finally{lt=r,ut.p=i,Ne.T=n}}Kt=1,hS(),pS(),mS()}}function hS(){if(Kt===1){Kt=0;var t=Yi,e=Wr,a=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||a){a=Ne.T,Ne.T=null;var n=ut.p;ut.p=2;var i=lt;lt|=4;try{J_(e,t);var s=im,r=Ry(t.containerInfo),o=s.focusedElem,l=s.selectionRange;if(r!==o&&o&&o.ownerDocument&&Iy(o.ownerDocument.documentElement,o)){if(l!==null&&bm(o)){var u=l.start,c=l.end;if(c===void 0&&(c=u),"selectionStart"in o)o.selectionStart=u,o.selectionEnd=Math.min(c,o.value.length);else{var h=o.ownerDocument||document,d=h&&h.defaultView||window;if(d.getSelection){var p=d.getSelection(),g=o.textContent.length,_=Math.min(l.start,g),m=l.end===void 0?_:Math.min(l.end,g);!p.extend&&_>m&&(r=m,m=_,_=r);var f=Z0(o,_),v=Z0(o,m);if(f&&v&&(p.rangeCount!==1||p.anchorNode!==f.node||p.anchorOffset!==f.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=h.createRange();y.setStart(f.node,f.offset),p.removeAllRanges(),_>m?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(h=[],p=o;p=p.parentNode;)p.nodeType===1&&h.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<h.length;o++){var x=h[o];x.element.scrollLeft=x.left,x.element.scrollTop=x.top}}Kc=!!nm,im=nm=null}finally{lt=i,ut.p=n,Ne.T=a}}t.current=e,Kt=2}}function pS(){if(Kt===2){Kt=0;var t=Yi,e=Wr,a=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||a){a=Ne.T,Ne.T=null;var n=ut.p;ut.p=2;var i=lt;lt|=4;try{W_(t,e.alternate,e)}finally{lt=i,ut.p=n,Ne.T=a}}Kt=3}}function mS(){if(Kt===4||Kt===3){Kt=0,$1();var t=Yi,e=Wr,a=si,n=iS;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?Kt=5:(Kt=0,Wr=Yi=null,gS(t,t.pendingLanes));var i=t.pendingLanes;if(i===0&&(Xi=null),gm(a),e=e.stateNode,za&&typeof za.onCommitFiberRoot=="function")try{za.onCommitFiberRoot(El,e,void 0,(e.current.flags&128)===128)}catch{}if(n!==null){e=Ne.T,i=ut.p,ut.p=2,Ne.T=null;try{for(var s=t.onRecoverableError,r=0;r<n.length;r++){var o=n[r];s(o.value,{componentStack:o.stack})}}finally{Ne.T=e,ut.p=i}}(si&3)!==0&&df(),Bn(t),i=t.pendingLanes,(a&261930)!==0&&(i&42)!==0?t===em?dl++:(dl=0,em=t):dl=0,Nl(0,!1)}}function gS(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Pl(e)))}function df(){return hS(),pS(),mS(),xS()}function xS(){if(Kt!==5)return!1;var t=Yi,e=Qp;Qp=0;var a=gm(si),n=Ne.T,i=ut.p;try{ut.p=32>a?32:a,Ne.T=null,a=$p,$p=null;var s=Yi,r=si;if(Kt=0,Wr=Yi=null,si=0,(lt&6)!==0)throw Error(Y(331));var o=lt;if(lt|=4,tS(s.current),Q_(s,s.current,r,a),lt=o,Nl(0,!1),za&&typeof za.onPostCommitFiberRoot=="function")try{za.onPostCommitFiberRoot(El,s)}catch{}return!0}finally{ut.p=i,Ne.T=n,gS(t,e)}}function Tv(t,e,a){e=on(a,e),e=Yp(t.stateNode,e,2),t=Wi(t,e,2),t!==null&&(Rl(t,2),Bn(t))}function ht(t,e,a){if(t.tag===3)Tv(t,t,a);else for(;e!==null;){if(e.tag===3){Tv(e,t,a);break}else if(e.tag===1){var n=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Xi===null||!Xi.has(n))){t=on(a,t),a=D_(2),n=Wi(e,a,2),n!==null&&(U_(a,n,e,t),Rl(n,2),Bn(n));break}}e=e.return}}function fp(t,e,a){var n=t.pingCache;if(n===null){n=t.pingCache=new LL;var i=new Set;n.set(e,i)}else i=n.get(e),i===void 0&&(i=new Set,n.set(e,i));i.has(a)||(jm=!0,i.add(a),t=IL.bind(null,t,e,a),e.then(t,t))}function IL(t,e,a){var n=t.pingCache;n!==null&&n.delete(e),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,yt===t&&(nt&a)===a&&(kt===4||kt===3&&(nt&62914560)===nt&&300>Fa()-uf?(lt&2)===0&&Xr(t,0):Qm|=a,qr===nt&&(qr=0)),Bn(t)}function vS(t,e){e===0&&(e=uy()),t=ks(t,e),t!==null&&(Rl(t,e),Bn(t))}function RL(t){var e=t.memoizedState,a=0;e!==null&&(a=e.retryLane),vS(t,a)}function DL(t,e){var a=0;switch(t.tag){case 31:case 13:var n=t.stateNode,i=t.memoizedState;i!==null&&(a=i.retryLane);break;case 19:n=t.stateNode;break;case 22:n=t.stateNode._retryCache;break;default:throw Error(Y(314))}n!==null&&n.delete(e),vS(t,a)}function UL(t,e){return pm(t,e)}var Vc=null,vr=null,tm=!1,Gc=!1,dp=!1,Hi=0;function Bn(t){t!==vr&&t.next===null&&(vr===null?Vc=vr=t:vr=vr.next=t),Gc=!0,tm||(tm=!0,BL())}function Nl(t,e){if(!dp&&Gc){dp=!0;do for(var a=!1,n=Vc;n!==null;){if(!e)if(t!==0){var i=n.pendingLanes;if(i===0)var s=0;else{var r=n.suspendedLanes,o=n.pingedLanes;s=(1<<31-ka(42|t)+1)-1,s&=i&~(r&~o),s=s&201326741?s&201326741|1:s?s|2:0}s!==0&&(a=!0,wv(n,s))}else s=nt,s=jc(n,n===yt?s:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(s&3)===0||Il(n,s)||(a=!0,wv(n,s));n=n.next}while(a);dp=!1}}function PL(){yS()}function yS(){Gc=tm=!1;var t=0;Hi!==0&&GL()&&(t=Hi);for(var e=Fa(),a=null,n=Vc;n!==null;){var i=n.next,s=_S(n,e);s===0?(n.next=null,a===null?Vc=i:a.next=i,i===null&&(vr=a)):(a=n,(t!==0||(s&3)!==0)&&(Gc=!0)),n=i}Kt!==0&&Kt!==5||Nl(t,!1),Hi!==0&&(Hi=0)}function _S(t,e){for(var a=t.suspendedLanes,n=t.pingedLanes,i=t.expirationTimes,s=t.pendingLanes&-62914561;0<s;){var r=31-ka(s),o=1<<r,l=i[r];l===-1?((o&a)===0||(o&n)!==0)&&(i[r]=oC(o,e)):l<=e&&(t.expiredLanes|=o),s&=~o}if(e=yt,a=nt,a=jc(t,t===e?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),n=t.callbackNode,a===0||t===e&&(dt===2||dt===9)||t.cancelPendingCommit!==null)return n!==null&&n!==null&&Hh(n),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Il(t,a)){if(e=a&-a,e===t.callbackPriority)return e;switch(n!==null&&Hh(n),gm(a)){case 2:case 8:a=oy;break;case 32:a=Lc;break;case 268435456:a=ly;break;default:a=Lc}return n=SS.bind(null,t),a=pm(a,n),t.callbackPriority=e,t.callbackNode=a,e}return n!==null&&n!==null&&Hh(n),t.callbackPriority=2,t.callbackNode=null,2}function SS(t,e){if(Kt!==0&&Kt!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(df()&&t.callbackNode!==a)return null;var n=nt;return n=jc(t,t===yt?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),n===0?null:(rS(t,n,e),_S(t,Fa()),t.callbackNode!=null&&t.callbackNode===a?SS.bind(null,t):null)}function wv(t,e){if(df())return null;rS(t,e,!0)}function BL(){WL(function(){(lt&6)!==0?pm(ry,PL):yS()})}function eg(){if(Hi===0){var t=Hr;t===0&&(t=qu,qu<<=1,(qu&261888)===0&&(qu=256)),Hi=t}return Hi}function Ev(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:lc(""+t)}function Iv(t,e){var a=e.ownerDocument.createElement("input");return a.name=e.name,a.value=e.value,t.id&&a.setAttribute("form",t.id),e.parentNode.insertBefore(a,e),t=new FormData(t),a.parentNode.removeChild(a),t}function OL(t,e,a,n,i){if(e==="submit"&&a&&a.stateNode===i){var s=Ev((i[Aa]||null).action),r=n.submitter;r&&(e=(e=r[Aa]||null)?Ev(e.formAction):r.getAttribute("formAction"),e!==null&&(s=e,r=null));var o=new Qc("action","action",null,n,i);t.push({event:o,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(Hi!==0){var l=r?Iv(i,r):new FormData(i);Wp(a,{pending:!0,data:l,method:i.method,action:s},null,l)}}else typeof s=="function"&&(o.preventDefault(),l=r?Iv(i,r):new FormData(i),Wp(a,{pending:!0,data:l,method:i.method,action:s},s,l))},currentTarget:i}]})}}for(ac=0;ac<Up.length;ac++)nc=Up[ac],Rv=nc.toLowerCase(),Dv=nc[0].toUpperCase()+nc.slice(1),xn(Rv,"on"+Dv);var nc,Rv,Dv,ac;xn(Uy,"onAnimationEnd");xn(Py,"onAnimationIteration");xn(By,"onAnimationStart");xn("dblclick","onDoubleClick");xn("focusin","onFocus");xn("focusout","onBlur");xn(eL,"onTransitionRun");xn(tL,"onTransitionStart");xn(aL,"onTransitionCancel");xn(Oy,"onTransitionEnd");zr("onMouseEnter",["mouseout","mouseover"]);zr("onMouseLeave",["mouseout","mouseover"]);zr("onPointerEnter",["pointerout","pointerover"]);zr("onPointerLeave",["pointerout","pointerover"]);Ns("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ns("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ns("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ns("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ns("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ns("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var bl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),NL=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(bl));function MS(t,e){e=(e&4)!==0;for(var a=0;a<t.length;a++){var n=t[a],i=n.event;n=n.listeners;e:{var s=void 0;if(e)for(var r=n.length-1;0<=r;r--){var o=n[r],l=o.instance,u=o.currentTarget;if(o=o.listener,l!==s&&i.isPropagationStopped())break e;s=o,i.currentTarget=u;try{s(i)}catch(c){Tc(c)}i.currentTarget=null,s=l}else for(r=0;r<n.length;r++){if(o=n[r],l=o.instance,u=o.currentTarget,o=o.listener,l!==s&&i.isPropagationStopped())break e;s=o,i.currentTarget=u;try{s(i)}catch(c){Tc(c)}i.currentTarget=null,s=l}}}}function Qe(t,e){var a=e[Lp];a===void 0&&(a=e[Lp]=new Set);var n=t+"__bubble";a.has(n)||(bS(e,t,2,!1),a.add(n))}function hp(t,e,a){var n=0;e&&(n|=4),bS(a,t,n,e)}var ic="_reactListening"+Math.random().toString(36).slice(2);function tg(t){if(!t[ic]){t[ic]=!0,py.forEach(function(a){a!=="selectionchange"&&(NL.has(a)||hp(a,!1,t),hp(a,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[ic]||(e[ic]=!0,hp("selectionchange",!1,e))}}function bS(t,e,a,n){switch(OS(e)){case 2:var i=fA;break;case 8:i=dA;break;default:i=sg}a=i.bind(null,e,a,t),i=void 0,!Ip||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(i=!0),n?i!==void 0?t.addEventListener(e,a,{capture:!0,passive:i}):t.addEventListener(e,a,!0):i!==void 0?t.addEventListener(e,a,{passive:i}):t.addEventListener(e,a,!1)}function pp(t,e,a,n,i){var s=n;if((e&1)===0&&(e&2)===0&&n!==null)e:for(;;){if(n===null)return;var r=n.tag;if(r===3||r===4){var o=n.stateNode.containerInfo;if(o===i)break;if(r===4)for(r=n.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===i)return;r=r.return}for(;o!==null;){if(r=Sr(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){n=s=r;continue e}o=o.parentNode}}n=n.return}My(function(){var u=s,c=ym(a),h=[];e:{var d=Ny.get(t);if(d!==void 0){var p=Qc,g=t;switch(t){case"keypress":if(cc(a)===0)break e;case"keydown":case"keyup":p=DC;break;case"focusin":g="focus",p=Xh;break;case"focusout":g="blur",p=Xh;break;case"beforeblur":case"afterblur":p=Xh;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=z0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=_C;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=BC;break;case Uy:case Py:case By:p=bC;break;case Oy:p=NC;break;case"scroll":case"scrollend":p=vC;break;case"wheel":p=zC;break;case"copy":case"cut":case"paste":p=LC;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=H0;break;case"toggle":case"beforetoggle":p=HC}var _=(e&4)!==0,m=!_&&(t==="scroll"||t==="scrollend"),f=_?d!==null?d+"Capture":null:d;_=[];for(var v=u,y;v!==null;){var x=v;if(y=x.stateNode,x=x.tag,x!==5&&x!==26&&x!==27||y===null||f===null||(x=ml(v,f),x!=null&&_.push(Cl(v,x,y))),m)break;v=v.return}0<_.length&&(d=new p(d,g,null,a,c),h.push({event:d,listeners:_}))}}if((e&7)===0){e:{if(d=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",d&&a!==Ep&&(g=a.relatedTarget||a.fromElement)&&(Sr(g)||g[Kr]))break e;if((p||d)&&(d=c.window===c?c:(d=c.ownerDocument)?d.defaultView||d.parentWindow:window,p?(g=a.relatedTarget||a.toElement,p=u,g=g?Sr(g):null,g!==null&&(m=wl(g),_=g.tag,g!==m||_!==5&&_!==27&&_!==6)&&(g=null)):(p=null,g=u),p!==g)){if(_=z0,x="onMouseLeave",f="onMouseEnter",v="mouse",(t==="pointerout"||t==="pointerover")&&(_=H0,x="onPointerLeave",f="onPointerEnter",v="pointer"),m=p==null?d:Qo(p),y=g==null?d:Qo(g),d=new _(x,v+"leave",p,a,c),d.target=m,d.relatedTarget=y,x=null,Sr(c)===u&&(_=new _(f,v+"enter",g,a,c),_.target=y,_.relatedTarget=m,x=_),m=x,p&&g)t:{for(_=FL,f=p,v=g,y=0,x=f;x;x=_(x))y++;x=0;for(var L=v;L;L=_(L))x++;for(;0<y-x;)f=_(f),y--;for(;0<x-y;)v=_(v),x--;for(;y--;){if(f===v||v!==null&&f===v.alternate){_=f;break t}f=_(f),v=_(v)}_=null}else _=null;p!==null&&Uv(h,d,p,_,!1),g!==null&&m!==null&&Uv(h,m,g,_,!0)}}e:{if(d=u?Qo(u):window,p=d.nodeName&&d.nodeName.toLowerCase(),p==="select"||p==="input"&&d.type==="file")var w=W0;else if(q0(d))if(wy)w=jC;else{w=KC;var T=ZC}else p=d.nodeName,!p||p.toLowerCase()!=="input"||d.type!=="checkbox"&&d.type!=="radio"?u&&vm(u.elementType)&&(w=W0):w=JC;if(w&&(w=w(t,u))){Ty(h,w,a,c);break e}T&&T(t,d,u),t==="focusout"&&u&&d.type==="number"&&u.memoizedProps.value!=null&&wp(d,"number",d.value)}switch(T=u?Qo(u):window,t){case"focusin":(q0(T)||T.contentEditable==="true")&&(Cr=T,Rp=u,nl=null);break;case"focusout":nl=Rp=Cr=null;break;case"mousedown":Dp=!0;break;case"contextmenu":case"mouseup":case"dragend":Dp=!1,K0(h,a,c);break;case"selectionchange":if($C)break;case"keydown":case"keyup":K0(h,a,c)}var R;if(Mm)e:{switch(t){case"compositionstart":var C="onCompositionStart";break e;case"compositionend":C="onCompositionEnd";break e;case"compositionupdate":C="onCompositionUpdate";break e}C=void 0}else br?Ly(t,a)&&(C="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(C="onCompositionStart");C&&(Cy&&a.locale!=="ko"&&(br||C!=="onCompositionStart"?C==="onCompositionEnd"&&br&&(R=by()):(Fi=c,_m="value"in Fi?Fi.value:Fi.textContent,br=!0)),T=qc(u,C),0<T.length&&(C=new k0(C,t,null,a,c),h.push({event:C,listeners:T}),R?C.data=R:(R=Ay(a),R!==null&&(C.data=R)))),(R=GC?qC(t,a):WC(t,a))&&(C=qc(u,"onBeforeInput"),0<C.length&&(T=new k0("onBeforeInput","beforeinput",null,a,c),h.push({event:T,listeners:C}),T.data=R)),OL(h,t,u,a,c)}MS(h,e)})}function Cl(t,e,a){return{instance:t,listener:e,currentTarget:a}}function qc(t,e){for(var a=e+"Capture",n=[];t!==null;){var i=t,s=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||s===null||(i=ml(t,a),i!=null&&n.unshift(Cl(t,i,s)),i=ml(t,e),i!=null&&n.push(Cl(t,i,s))),t.tag===3)return n;t=t.return}return[]}function FL(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Uv(t,e,a,n,i){for(var s=e._reactName,r=[];a!==null&&a!==n;){var o=a,l=o.alternate,u=o.stateNode;if(o=o.tag,l!==null&&l===n)break;o!==5&&o!==26&&o!==27||u===null||(l=u,i?(u=ml(a,s),u!=null&&r.unshift(Cl(a,u,l))):i||(u=ml(a,s),u!=null&&r.push(Cl(a,u,l)))),a=a.return}r.length!==0&&t.push({event:e,listeners:r})}var zL=/\r\n?/g,kL=/\u0000|\uFFFD/g;function Pv(t){return(typeof t=="string"?t:""+t).replace(zL,`
`).replace(kL,"")}function CS(t,e){return e=Pv(e),Pv(t)===e}function gt(t,e,a,n,i,s){switch(a){case"children":typeof n=="string"?e==="body"||e==="textarea"&&n===""||kr(t,n):(typeof n=="number"||typeof n=="bigint")&&e!=="body"&&kr(t,""+n);break;case"className":Yu(t,"class",n);break;case"tabIndex":Yu(t,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":Yu(t,a,n);break;case"style":Sy(t,n,s);break;case"data":if(e!=="object"){Yu(t,"data",n);break}case"src":case"href":if(n===""&&(e!=="a"||a!=="href")){t.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){t.removeAttribute(a);break}n=lc(""+n),t.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof s=="function"&&(a==="formAction"?(e!=="input"&&gt(t,e,"name",i.name,i,null),gt(t,e,"formEncType",i.formEncType,i,null),gt(t,e,"formMethod",i.formMethod,i,null),gt(t,e,"formTarget",i.formTarget,i,null)):(gt(t,e,"encType",i.encType,i,null),gt(t,e,"method",i.method,i,null),gt(t,e,"target",i.target,i,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){t.removeAttribute(a);break}n=lc(""+n),t.setAttribute(a,n);break;case"onClick":n!=null&&(t.onclick=ti);break;case"onScroll":n!=null&&Qe("scroll",t);break;case"onScrollEnd":n!=null&&Qe("scrollend",t);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(Y(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(Y(60));t.innerHTML=a}}break;case"multiple":t.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":t.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){t.removeAttribute("xlink:href");break}a=lc(""+n),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,""+n):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":n===!0?t.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,n):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?t.setAttribute(a,n):t.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?t.removeAttribute(a):t.setAttribute(a,n);break;case"popover":Qe("beforetoggle",t),Qe("toggle",t),oc(t,"popover",n);break;case"xlinkActuate":Yn(t,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":Yn(t,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":Yn(t,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":Yn(t,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":Yn(t,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":Yn(t,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":Yn(t,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":Yn(t,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":Yn(t,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":oc(t,"is",n);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=gC.get(a)||a,oc(t,a,n))}}function am(t,e,a,n,i,s){switch(a){case"style":Sy(t,n,s);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(Y(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(Y(60));t.innerHTML=a}}break;case"children":typeof n=="string"?kr(t,n):(typeof n=="number"||typeof n=="bigint")&&kr(t,""+n);break;case"onScroll":n!=null&&Qe("scroll",t);break;case"onScrollEnd":n!=null&&Qe("scrollend",t);break;case"onClick":n!=null&&(t.onclick=ti);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!my.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(i=a.endsWith("Capture"),e=a.slice(2,i?a.length-7:void 0),s=t[Aa]||null,s=s!=null?s[a]:null,typeof s=="function"&&t.removeEventListener(e,s,i),typeof n=="function")){typeof s!="function"&&s!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(e,n,i);break e}a in t?t[a]=n:n===!0?t.setAttribute(a,""):oc(t,a,n)}}}function oa(t,e,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Qe("error",t),Qe("load",t);var n=!1,i=!1,s;for(s in a)if(a.hasOwnProperty(s)){var r=a[s];if(r!=null)switch(s){case"src":n=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(Y(137,e));default:gt(t,e,s,r,a,null)}}i&&gt(t,e,"srcSet",a.srcSet,a,null),n&&gt(t,e,"src",a.src,a,null);return;case"input":Qe("invalid",t);var o=s=r=i=null,l=null,u=null;for(n in a)if(a.hasOwnProperty(n)){var c=a[n];if(c!=null)switch(n){case"name":i=c;break;case"type":r=c;break;case"checked":l=c;break;case"defaultChecked":u=c;break;case"value":s=c;break;case"defaultValue":o=c;break;case"children":case"dangerouslySetInnerHTML":if(c!=null)throw Error(Y(137,e));break;default:gt(t,e,n,c,a,null)}}vy(t,s,o,l,u,r,i,!1);return;case"select":Qe("invalid",t),n=r=s=null;for(i in a)if(a.hasOwnProperty(i)&&(o=a[i],o!=null))switch(i){case"value":s=o;break;case"defaultValue":r=o;break;case"multiple":n=o;default:gt(t,e,i,o,a,null)}e=s,a=r,t.multiple=!!n,e!=null?Dr(t,!!n,e,!1):a!=null&&Dr(t,!!n,a,!0);return;case"textarea":Qe("invalid",t),s=i=n=null;for(r in a)if(a.hasOwnProperty(r)&&(o=a[r],o!=null))switch(r){case"value":n=o;break;case"defaultValue":i=o;break;case"children":s=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(Y(91));break;default:gt(t,e,r,o,a,null)}_y(t,n,i,s);return;case"option":for(l in a)if(a.hasOwnProperty(l)&&(n=a[l],n!=null))switch(l){case"selected":t.selected=n&&typeof n!="function"&&typeof n!="symbol";break;default:gt(t,e,l,n,a,null)}return;case"dialog":Qe("beforetoggle",t),Qe("toggle",t),Qe("cancel",t),Qe("close",t);break;case"iframe":case"object":Qe("load",t);break;case"video":case"audio":for(n=0;n<bl.length;n++)Qe(bl[n],t);break;case"image":Qe("error",t),Qe("load",t);break;case"details":Qe("toggle",t);break;case"embed":case"source":case"link":Qe("error",t),Qe("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in a)if(a.hasOwnProperty(u)&&(n=a[u],n!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(Y(137,e));default:gt(t,e,u,n,a,null)}return;default:if(vm(e)){for(c in a)a.hasOwnProperty(c)&&(n=a[c],n!==void 0&&am(t,e,c,n,a,void 0));return}}for(o in a)a.hasOwnProperty(o)&&(n=a[o],n!=null&&gt(t,e,o,n,a,null))}function HL(t,e,a,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,s=null,r=null,o=null,l=null,u=null,c=null;for(p in a){var h=a[p];if(a.hasOwnProperty(p)&&h!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":l=h;default:n.hasOwnProperty(p)||gt(t,e,p,null,n,h)}}for(var d in n){var p=n[d];if(h=a[d],n.hasOwnProperty(d)&&(p!=null||h!=null))switch(d){case"type":s=p;break;case"name":i=p;break;case"checked":u=p;break;case"defaultChecked":c=p;break;case"value":r=p;break;case"defaultValue":o=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(Y(137,e));break;default:p!==h&&gt(t,e,d,p,n,h)}}Tp(t,r,o,l,u,c,s,i);return;case"select":p=r=o=d=null;for(s in a)if(l=a[s],a.hasOwnProperty(s)&&l!=null)switch(s){case"value":break;case"multiple":p=l;default:n.hasOwnProperty(s)||gt(t,e,s,null,n,l)}for(i in n)if(s=n[i],l=a[i],n.hasOwnProperty(i)&&(s!=null||l!=null))switch(i){case"value":d=s;break;case"defaultValue":o=s;break;case"multiple":r=s;default:s!==l&&gt(t,e,i,s,n,l)}e=o,a=r,n=p,d!=null?Dr(t,!!a,d,!1):!!n!=!!a&&(e!=null?Dr(t,!!a,e,!0):Dr(t,!!a,a?[]:"",!1));return;case"textarea":p=d=null;for(o in a)if(i=a[o],a.hasOwnProperty(o)&&i!=null&&!n.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:gt(t,e,o,null,n,i)}for(r in n)if(i=n[r],s=a[r],n.hasOwnProperty(r)&&(i!=null||s!=null))switch(r){case"value":d=i;break;case"defaultValue":p=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(Y(91));break;default:i!==s&&gt(t,e,r,i,n,s)}yy(t,d,p);return;case"option":for(var g in a)if(d=a[g],a.hasOwnProperty(g)&&d!=null&&!n.hasOwnProperty(g))switch(g){case"selected":t.selected=!1;break;default:gt(t,e,g,null,n,d)}for(l in n)if(d=n[l],p=a[l],n.hasOwnProperty(l)&&d!==p&&(d!=null||p!=null))switch(l){case"selected":t.selected=d&&typeof d!="function"&&typeof d!="symbol";break;default:gt(t,e,l,d,n,p)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var _ in a)d=a[_],a.hasOwnProperty(_)&&d!=null&&!n.hasOwnProperty(_)&&gt(t,e,_,null,n,d);for(u in n)if(d=n[u],p=a[u],n.hasOwnProperty(u)&&d!==p&&(d!=null||p!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(Y(137,e));break;default:gt(t,e,u,d,n,p)}return;default:if(vm(e)){for(var m in a)d=a[m],a.hasOwnProperty(m)&&d!==void 0&&!n.hasOwnProperty(m)&&am(t,e,m,void 0,n,d);for(c in n)d=n[c],p=a[c],!n.hasOwnProperty(c)||d===p||d===void 0&&p===void 0||am(t,e,c,d,n,p);return}}for(var f in a)d=a[f],a.hasOwnProperty(f)&&d!=null&&!n.hasOwnProperty(f)&&gt(t,e,f,null,n,d);for(h in n)d=n[h],p=a[h],!n.hasOwnProperty(h)||d===p||d==null&&p==null||gt(t,e,h,d,n,p)}function Bv(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function VL(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,a=performance.getEntriesByType("resource"),n=0;n<a.length;n++){var i=a[n],s=i.transferSize,r=i.initiatorType,o=i.duration;if(s&&o&&Bv(r)){for(r=0,o=i.responseEnd,n+=1;n<a.length;n++){var l=a[n],u=l.startTime;if(u>o)break;var c=l.transferSize,h=l.initiatorType;c&&Bv(h)&&(l=l.responseEnd,r+=c*(l<o?1:(o-u)/(l-u)))}if(--n,e+=8*(s+r)/(i.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var nm=null,im=null;function Wc(t){return t.nodeType===9?t:t.ownerDocument}function Ov(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function LS(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function sm(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var mp=null;function GL(){var t=window.event;return t&&t.type==="popstate"?t===mp?!1:(mp=t,!0):(mp=null,!1)}var AS=typeof setTimeout=="function"?setTimeout:void 0,qL=typeof clearTimeout=="function"?clearTimeout:void 0,Nv=typeof Promise=="function"?Promise:void 0,WL=typeof queueMicrotask=="function"?queueMicrotask:typeof Nv<"u"?function(t){return Nv.resolve(null).then(t).catch(XL)}:AS;function XL(t){setTimeout(function(){throw t})}function as(t){return t==="head"}function Fv(t,e){var a=e,n=0;do{var i=a.nextSibling;if(t.removeChild(a),i&&i.nodeType===8)if(a=i.data,a==="/$"||a==="/&"){if(n===0){t.removeChild(i),Zr(e);return}n--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")n++;else if(a==="html")hl(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,hl(a);for(var s=a.firstChild;s;){var r=s.nextSibling,o=s.nodeName;s[Dl]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&s.rel.toLowerCase()==="stylesheet"||a.removeChild(s),s=r}}else a==="body"&&hl(t.ownerDocument.body);a=i}while(a);Zr(e)}function zv(t,e){var a=t;t=0;do{var n=a.nextSibling;if(a.nodeType===1?e?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(e?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),n&&n.nodeType===8)if(a=n.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=n}while(a)}function rm(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var a=e;switch(e=e.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":rm(a),xm(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function YL(t,e,a,n){for(;t.nodeType===1;){var i=a;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!n&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(n){if(!t[Dl])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(s=t.getAttribute("rel"),s==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(s!==i.rel||t.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||t.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||t.getAttribute("title")!==(i.title==null?null:i.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(s=t.getAttribute("src"),(s!==(i.src==null?null:i.src)||t.getAttribute("type")!==(i.type==null?null:i.type)||t.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&s&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var s=i.name==null?null:""+i.name;if(i.type==="hidden"&&t.getAttribute("name")===s)return t}else return t;if(t=cn(t.nextSibling),t===null)break}return null}function ZL(t,e,a){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=cn(t.nextSibling),t===null))return null;return t}function TS(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=cn(t.nextSibling),t===null))return null;return t}function om(t){return t.data==="$?"||t.data==="$~"}function lm(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function KL(t,e){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||a.readyState!=="loading")e();else{var n=function(){e(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),t._reactRetry=n}}function cn(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var um=null;function kv(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(e===0)return cn(t.nextSibling);e--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||e++}t=t.nextSibling}return null}function Hv(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(e===0)return t;e--}else a!=="/$"&&a!=="/&"||e++}t=t.previousSibling}return null}function wS(t,e,a){switch(e=Wc(a),t){case"html":if(t=e.documentElement,!t)throw Error(Y(452));return t;case"head":if(t=e.head,!t)throw Error(Y(453));return t;case"body":if(t=e.body,!t)throw Error(Y(454));return t;default:throw Error(Y(451))}}function hl(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);xm(t)}var fn=new Map,Vv=new Set;function Xc(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var fi=ut.d;ut.d={f:JL,r:jL,D:QL,C:$L,L:eA,m:tA,X:nA,S:aA,M:iA};function JL(){var t=fi.f(),e=cf();return t||e}function jL(t){var e=Jr(t);e!==null&&e.tag===5&&e.type==="form"?S_(e):fi.r(t)}var eo=typeof document>"u"?null:document;function ES(t,e,a){var n=eo;if(n&&typeof e=="string"&&e){var i=rn(e);i='link[rel="'+t+'"][href="'+i+'"]',typeof a=="string"&&(i+='[crossorigin="'+a+'"]'),Vv.has(i)||(Vv.add(i),t={rel:t,crossOrigin:a,href:e},n.querySelector(i)===null&&(e=n.createElement("link"),oa(e,"link",t),ea(e),n.head.appendChild(e)))}}function QL(t){fi.D(t),ES("dns-prefetch",t,null)}function $L(t,e){fi.C(t,e),ES("preconnect",t,e)}function eA(t,e,a){fi.L(t,e,a);var n=eo;if(n&&t&&e){var i='link[rel="preload"][as="'+rn(e)+'"]';e==="image"&&a&&a.imageSrcSet?(i+='[imagesrcset="'+rn(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(i+='[imagesizes="'+rn(a.imageSizes)+'"]')):i+='[href="'+rn(t)+'"]';var s=i;switch(e){case"style":s=Yr(t);break;case"script":s=to(t)}fn.has(s)||(t=Et({rel:"preload",href:e==="image"&&a&&a.imageSrcSet?void 0:t,as:e},a),fn.set(s,t),n.querySelector(i)!==null||e==="style"&&n.querySelector(Fl(s))||e==="script"&&n.querySelector(zl(s))||(e=n.createElement("link"),oa(e,"link",t),ea(e),n.head.appendChild(e)))}}function tA(t,e){fi.m(t,e);var a=eo;if(a&&t){var n=e&&typeof e.as=="string"?e.as:"script",i='link[rel="modulepreload"][as="'+rn(n)+'"][href="'+rn(t)+'"]',s=i;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":s=to(t)}if(!fn.has(s)&&(t=Et({rel:"modulepreload",href:t},e),fn.set(s,t),a.querySelector(i)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(zl(s)))return}n=a.createElement("link"),oa(n,"link",t),ea(n),a.head.appendChild(n)}}}function aA(t,e,a){fi.S(t,e,a);var n=eo;if(n&&t){var i=Rr(n).hoistableStyles,s=Yr(t);e=e||"default";var r=i.get(s);if(!r){var o={loading:0,preload:null};if(r=n.querySelector(Fl(s)))o.loading=5;else{t=Et({rel:"stylesheet",href:t,"data-precedence":e},a),(a=fn.get(s))&&ag(t,a);var l=r=n.createElement("link");ea(l),oa(l,"link",t),l._p=new Promise(function(u,c){l.onload=u,l.onerror=c}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,vc(r,e,n)}r={type:"stylesheet",instance:r,count:1,state:o},i.set(s,r)}}}function nA(t,e){fi.X(t,e);var a=eo;if(a&&t){var n=Rr(a).hoistableScripts,i=to(t),s=n.get(i);s||(s=a.querySelector(zl(i)),s||(t=Et({src:t,async:!0},e),(e=fn.get(i))&&ng(t,e),s=a.createElement("script"),ea(s),oa(s,"link",t),a.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},n.set(i,s))}}function iA(t,e){fi.M(t,e);var a=eo;if(a&&t){var n=Rr(a).hoistableScripts,i=to(t),s=n.get(i);s||(s=a.querySelector(zl(i)),s||(t=Et({src:t,async:!0,type:"module"},e),(e=fn.get(i))&&ng(t,e),s=a.createElement("script"),ea(s),oa(s,"link",t),a.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},n.set(i,s))}}function Gv(t,e,a,n){var i=(i=Vi.current)?Xc(i):null;if(!i)throw Error(Y(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(e=Yr(a.href),a=Rr(i).hoistableStyles,n=a.get(e),n||(n={type:"style",instance:null,count:0,state:null},a.set(e,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Yr(a.href);var s=Rr(i).hoistableStyles,r=s.get(t);if(r||(i=i.ownerDocument||i,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},s.set(t,r),(s=i.querySelector(Fl(t)))&&!s._p&&(r.instance=s,r.state.loading=5),fn.has(t)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},fn.set(t,a),s||sA(i,t,a,r.state))),e&&n===null)throw Error(Y(528,""));return r}if(e&&n!==null)throw Error(Y(529,""));return null;case"script":return e=a.async,a=a.src,typeof a=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=to(a),a=Rr(i).hoistableScripts,n=a.get(e),n||(n={type:"script",instance:null,count:0,state:null},a.set(e,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(Y(444,t))}}function Yr(t){return'href="'+rn(t)+'"'}function Fl(t){return'link[rel="stylesheet"]['+t+"]"}function IS(t){return Et({},t,{"data-precedence":t.precedence,precedence:null})}function sA(t,e,a,n){t.querySelector('link[rel="preload"][as="style"]['+e+"]")?n.loading=1:(e=t.createElement("link"),n.preload=e,e.addEventListener("load",function(){return n.loading|=1}),e.addEventListener("error",function(){return n.loading|=2}),oa(e,"link",a),ea(e),t.head.appendChild(e))}function to(t){return'[src="'+rn(t)+'"]'}function zl(t){return"script[async]"+t}function qv(t,e,a){if(e.count++,e.instance===null)switch(e.type){case"style":var n=t.querySelector('style[data-href~="'+rn(a.href)+'"]');if(n)return e.instance=n,ea(n),n;var i=Et({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(t.ownerDocument||t).createElement("style"),ea(n),oa(n,"style",i),vc(n,a.precedence,t),e.instance=n;case"stylesheet":i=Yr(a.href);var s=t.querySelector(Fl(i));if(s)return e.state.loading|=4,e.instance=s,ea(s),s;n=IS(a),(i=fn.get(i))&&ag(n,i),s=(t.ownerDocument||t).createElement("link"),ea(s);var r=s;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),oa(s,"link",n),e.state.loading|=4,vc(s,a.precedence,t),e.instance=s;case"script":return s=to(a.src),(i=t.querySelector(zl(s)))?(e.instance=i,ea(i),i):(n=a,(i=fn.get(s))&&(n=Et({},a),ng(n,i)),t=t.ownerDocument||t,i=t.createElement("script"),ea(i),oa(i,"link",n),t.head.appendChild(i),e.instance=i);case"void":return null;default:throw Error(Y(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(n=e.instance,e.state.loading|=4,vc(n,a.precedence,t));return e.instance}function vc(t,e,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=n.length?n[n.length-1]:null,s=i,r=0;r<n.length;r++){var o=n[r];if(o.dataset.precedence===e)s=o;else if(s!==i)break}s?s.parentNode.insertBefore(t,s.nextSibling):(e=a.nodeType===9?a.head:a,e.insertBefore(t,e.firstChild))}function ag(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function ng(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var yc=null;function Wv(t,e,a){if(yc===null){var n=new Map,i=yc=new Map;i.set(a,n)}else i=yc,n=i.get(a),n||(n=new Map,i.set(a,n));if(n.has(t))return n;for(n.set(t,null),a=a.getElementsByTagName(t),i=0;i<a.length;i++){var s=a[i];if(!(s[Dl]||s[ia]||t==="link"&&s.getAttribute("rel")==="stylesheet")&&s.namespaceURI!=="http://www.w3.org/2000/svg"){var r=s.getAttribute(e)||"";r=t+r;var o=n.get(r);o?o.push(s):n.set(r,[s])}}return n}function Xv(t,e,a){t=t.ownerDocument||t,t.head.insertBefore(a,e==="title"?t.querySelector("head > title"):null)}function rA(t,e,a){if(a===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence=="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function RS(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function oA(t,e,a,n){if(a.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var i=Yr(n.href),s=e.querySelector(Fl(i));if(s){e=s._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=Yc.bind(t),e.then(t,t)),a.state.loading|=4,a.instance=s,ea(s);return}s=e.ownerDocument||e,n=IS(n),(i=fn.get(i))&&ag(n,i),s=s.createElement("link"),ea(s);var r=s;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),oa(s,"link",n),a.instance=s}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,e),(e=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=Yc.bind(t),e.addEventListener("load",a),e.addEventListener("error",a))}}var gp=0;function lA(t,e){return t.stylesheets&&t.count===0&&_c(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var n=setTimeout(function(){if(t.stylesheets&&_c(t,t.stylesheets),t.unsuspend){var s=t.unsuspend;t.unsuspend=null,s()}},6e4+e);0<t.imgBytes&&gp===0&&(gp=62500*VL());var i=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&_c(t,t.stylesheets),t.unsuspend)){var s=t.unsuspend;t.unsuspend=null,s()}},(t.imgBytes>gp?50:800)+e);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(n),clearTimeout(i)}}:null}function Yc(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)_c(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var Zc=null;function _c(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Zc=new Map,e.forEach(uA,t),Zc=null,Yc.call(t))}function uA(t,e){if(!(e.state.loading&4)){var a=Zc.get(t);if(a)var n=a.get(null);else{a=new Map,Zc.set(t,a);for(var i=t.querySelectorAll("link[data-precedence],style[data-precedence]"),s=0;s<i.length;s++){var r=i[s];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(a.set(r.dataset.precedence,r),n=r)}n&&a.set(null,n)}i=e.instance,r=i.getAttribute("data-precedence"),s=a.get(r)||n,s===n&&a.set(null,i),a.set(r,i),this.count++,n=Yc.bind(this),i.addEventListener("load",n),i.addEventListener("error",n),s?s.parentNode.insertBefore(i,s.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(i,t.firstChild)),e.state.loading|=4}}var Ll={$$typeof:ei,Provider:null,Consumer:null,_currentValue:Ts,_currentValue2:Ts,_threadCount:0};function cA(t,e,a,n,i,s,r,o,l){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Vh(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Vh(0),this.hiddenUpdates=Vh(null),this.identifierPrefix=n,this.onUncaughtError=i,this.onCaughtError=s,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.incompleteTransitions=new Map}function DS(t,e,a,n,i,s,r,o,l,u,c,h){return t=new cA(t,e,a,r,l,u,c,h,o),e=1,s===!0&&(e|=24),s=Oa(3,null,null,e),t.current=s,s.stateNode=t,e=Em(),e.refCount++,t.pooledCache=e,e.refCount++,s.memoizedState={element:n,isDehydrated:a,cache:e},Dm(s),t}function US(t){return t?(t=Tr,t):Tr}function PS(t,e,a,n,i,s){i=US(i),n.context===null?n.context=i:n.pendingContext=i,n=qi(e),n.payload={element:a},s=s===void 0?null:s,s!==null&&(n.callback=s),a=Wi(t,n,e),a!==null&&(La(a,t,e),sl(a,t,e))}function Yv(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<e?a:e}}function ig(t,e){Yv(t,e),(t=t.alternate)&&Yv(t,e)}function BS(t){if(t.tag===13||t.tag===31){var e=ks(t,67108864);e!==null&&La(e,t,67108864),ig(t,67108864)}}function Zv(t){if(t.tag===13||t.tag===31){var e=Ha();e=mm(e);var a=ks(t,e);a!==null&&La(a,t,e),ig(t,e)}}var Kc=!0;function fA(t,e,a,n){var i=Ne.T;Ne.T=null;var s=ut.p;try{ut.p=2,sg(t,e,a,n)}finally{ut.p=s,Ne.T=i}}function dA(t,e,a,n){var i=Ne.T;Ne.T=null;var s=ut.p;try{ut.p=8,sg(t,e,a,n)}finally{ut.p=s,Ne.T=i}}function sg(t,e,a,n){if(Kc){var i=cm(n);if(i===null)pp(t,e,n,Jc,a),Kv(t,n);else if(pA(i,t,e,a,n))n.stopPropagation();else if(Kv(t,n),e&4&&-1<hA.indexOf(t)){for(;i!==null;){var s=Jr(i);if(s!==null)switch(s.tag){case 3:if(s=s.stateNode,s.current.memoizedState.isDehydrated){var r=Cs(s.pendingLanes);if(r!==0){var o=s;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-ka(r);o.entanglements[1]|=l,r&=~l}Bn(s),(lt&6)===0&&(zc=Fa()+500,Nl(0,!1))}}break;case 31:case 13:o=ks(s,2),o!==null&&La(o,s,2),cf(),ig(s,2)}if(s=cm(n),s===null&&pp(t,e,n,Jc,a),s===i)break;i=s}i!==null&&n.stopPropagation()}else pp(t,e,n,null,a)}}function cm(t){return t=ym(t),rg(t)}var Jc=null;function rg(t){if(Jc=null,t=Sr(t),t!==null){var e=wl(t);if(e===null)t=null;else{var a=e.tag;if(a===13){if(t=ty(e),t!==null)return t;t=null}else if(a===31){if(t=ay(e),t!==null)return t;t=null}else if(a===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Jc=t,null}function OS(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(eC()){case ry:return 2;case oy:return 8;case Lc:case tC:return 32;case ly:return 268435456;default:return 32}default:return 32}}var fm=!1,Zi=null,Ki=null,Ji=null,Al=new Map,Tl=new Map,Oi=[],hA="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Kv(t,e){switch(t){case"focusin":case"focusout":Zi=null;break;case"dragenter":case"dragleave":Ki=null;break;case"mouseover":case"mouseout":Ji=null;break;case"pointerover":case"pointerout":Al.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Tl.delete(e.pointerId)}}function Zo(t,e,a,n,i,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:a,eventSystemFlags:n,nativeEvent:s,targetContainers:[i]},e!==null&&(e=Jr(e),e!==null&&BS(e)),t):(t.eventSystemFlags|=n,e=t.targetContainers,i!==null&&e.indexOf(i)===-1&&e.push(i),t)}function pA(t,e,a,n,i){switch(e){case"focusin":return Zi=Zo(Zi,t,e,a,n,i),!0;case"dragenter":return Ki=Zo(Ki,t,e,a,n,i),!0;case"mouseover":return Ji=Zo(Ji,t,e,a,n,i),!0;case"pointerover":var s=i.pointerId;return Al.set(s,Zo(Al.get(s)||null,t,e,a,n,i)),!0;case"gotpointercapture":return s=i.pointerId,Tl.set(s,Zo(Tl.get(s)||null,t,e,a,n,i)),!0}return!1}function NS(t){var e=Sr(t.target);if(e!==null){var a=wl(e);if(a!==null){if(e=a.tag,e===13){if(e=ty(a),e!==null){t.blockedOn=e,D0(t.priority,function(){Zv(a)});return}}else if(e===31){if(e=ay(a),e!==null){t.blockedOn=e,D0(t.priority,function(){Zv(a)});return}}else if(e===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Sc(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var a=cm(t.nativeEvent);if(a===null){a=t.nativeEvent;var n=new a.constructor(a.type,a);Ep=n,a.target.dispatchEvent(n),Ep=null}else return e=Jr(a),e!==null&&BS(e),t.blockedOn=a,!1;e.shift()}return!0}function Jv(t,e,a){Sc(t)&&a.delete(e)}function mA(){fm=!1,Zi!==null&&Sc(Zi)&&(Zi=null),Ki!==null&&Sc(Ki)&&(Ki=null),Ji!==null&&Sc(Ji)&&(Ji=null),Al.forEach(Jv),Tl.forEach(Jv)}function sc(t,e){t.blockedOn===e&&(t.blockedOn=null,fm||(fm=!0,Jt.unstable_scheduleCallback(Jt.unstable_NormalPriority,mA)))}var rc=null;function jv(t){rc!==t&&(rc=t,Jt.unstable_scheduleCallback(Jt.unstable_NormalPriority,function(){rc===t&&(rc=null);for(var e=0;e<t.length;e+=3){var a=t[e],n=t[e+1],i=t[e+2];if(typeof n!="function"){if(rg(n||a)===null)continue;break}var s=Jr(a);s!==null&&(t.splice(e,3),e-=3,Wp(s,{pending:!0,data:i,method:a.method,action:n},n,i))}}))}function Zr(t){function e(l){return sc(l,t)}Zi!==null&&sc(Zi,t),Ki!==null&&sc(Ki,t),Ji!==null&&sc(Ji,t),Al.forEach(e),Tl.forEach(e);for(var a=0;a<Oi.length;a++){var n=Oi[a];n.blockedOn===t&&(n.blockedOn=null)}for(;0<Oi.length&&(a=Oi[0],a.blockedOn===null);)NS(a),a.blockedOn===null&&Oi.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var i=a[n],s=a[n+1],r=i[Aa]||null;if(typeof s=="function")r||jv(a);else if(r){var o=null;if(s&&s.hasAttribute("formAction")){if(i=s,r=s[Aa]||null)o=r.formAction;else if(rg(i)!==null)continue}else o=r.action;typeof o=="function"?a[n+1]=o:(a.splice(n,3),n-=3),jv(a)}}}function FS(){function t(s){s.canIntercept&&s.info==="react-transition"&&s.intercept({handler:function(){return new Promise(function(r){return i=r})},focusReset:"manual",scroll:"manual"})}function e(){i!==null&&(i(),i=null),n||setTimeout(a,20)}function a(){if(!n&&!navigation.transition){var s=navigation.currentEntry;s&&s.url!=null&&navigation.navigate(s.url,{state:s.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,i=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(a,100),function(){n=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),i!==null&&(i(),i=null)}}}function og(t){this._internalRoot=t}hf.prototype.render=og.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(Y(409));var a=e.current,n=Ha();PS(a,n,t,e,null,null)};hf.prototype.unmount=og.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;PS(t.current,2,null,t,null,null),cf(),e[Kr]=null}};function hf(t){this._internalRoot=t}hf.prototype.unstable_scheduleHydration=function(t){if(t){var e=hy();t={blockedOn:null,target:t,priority:e};for(var a=0;a<Oi.length&&e!==0&&e<Oi[a].priority;a++);Oi.splice(a,0,t),a===0&&NS(t)}};var Qv=$v.version;if(Qv!=="19.2.5")throw Error(Y(527,Qv,"19.2.5"));ut.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(Y(188)):(t=Object.keys(t).join(","),Error(Y(268,t)));return t=Y1(e),t=t!==null?ny(t):null,t=t===null?null:t.stateNode,t};var gA={bundleType:0,version:"19.2.5",rendererPackageName:"react-dom",currentDispatcherRef:Ne,reconcilerVersion:"19.2.5"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Ko=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Ko.isDisabled&&Ko.supportsFiber))try{El=Ko.inject(gA),za=Ko}catch{}var Ko;pf.createRoot=function(t,e){if(!ey(t))throw Error(Y(299));var a=!1,n="",i=E_,s=I_,r=R_;return e!=null&&(e.unstable_strictMode===!0&&(a=!0),e.identifierPrefix!==void 0&&(n=e.identifierPrefix),e.onUncaughtError!==void 0&&(i=e.onUncaughtError),e.onCaughtError!==void 0&&(s=e.onCaughtError),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=DS(t,1,!1,null,null,a,n,null,i,s,r,FS),t[Kr]=e.current,tg(t),new og(e)};pf.hydrateRoot=function(t,e,a){if(!ey(t))throw Error(Y(299));var n=!1,i="",s=E_,r=I_,o=R_,l=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(i=a.identifierPrefix),a.onUncaughtError!==void 0&&(s=a.onUncaughtError),a.onCaughtError!==void 0&&(r=a.onCaughtError),a.onRecoverableError!==void 0&&(o=a.onRecoverableError),a.formState!==void 0&&(l=a.formState)),e=DS(t,1,!0,e,a??null,n,i,l,s,r,o,FS),e.context=US(null),a=e.current,n=Ha(),n=mm(n),i=qi(n),i.callback=null,Wi(a,i,n),a=n,e.current.lanes=a,Rl(e,a),Bn(e),t[Kr]=e.current,tg(t),new hf(e)};pf.version="19.2.5"});var VS=wn((UR,HS)=>{"use strict";function kS(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(kS)}catch(t){console.error(t)}}kS(),HS.exports=zS()});var WS=wn(gf=>{"use strict";var xA=Symbol.for("react.transitional.element"),vA=Symbol.for("react.fragment");function qS(t,e,a){var n=null;if(a!==void 0&&(n=""+a),e.key!==void 0&&(n=""+e.key),"key"in e){a={};for(var i in e)i!=="key"&&(a[i]=e[i])}else a=e;return e=a.ref,{$$typeof:xA,type:t,key:n,ref:e!==void 0?e:null,props:a}}gf.Fragment=vA;gf.jsx=qS;gf.jsxs=qS});var It=wn((OR,XS)=>{"use strict";XS.exports=WS()});function Uo(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,a=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ua[t&255]+ua[t>>8&255]+ua[t>>16&255]+ua[t>>24&255]+"-"+ua[e&255]+ua[e>>8&255]+"-"+ua[e>>16&15|64]+ua[e>>24&255]+"-"+ua[a&63|128]+ua[a>>8&255]+"-"+ua[a>>16&255]+ua[a>>24&255]+ua[n&255]+ua[n>>8&255]+ua[n>>16&255]+ua[n>>24&255]).toLowerCase()}function et(t,e,a){return Math.max(e,Math.min(a,t))}function zA(t,e){return(t%e+e)%e}function yg(t,e,a){return(1-a)*t+a*e}function Xl(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Ea(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}function Sx(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function nu(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function vb(){let t=nu("canvas");return t.style.display="block",t}function yo(t){t in uM||(uM[t]=!0,console.warn(t))}function yb(t,e,a){return new Promise(function(n,i){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:i();break;case t.TIMEOUT_EXPIRED:setTimeout(s,a);break;default:n()}}setTimeout(s,a)})}function kA(){let t={enabled:!0,workingColorSpace:js,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===pt&&(i.r=_i(i.r),i.g=_i(i.g),i.b=_i(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===pt&&(i.r=xo(i.r),i.g=xo(i.g),i.b=xo(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===wi?tu:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return yo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return yo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],n=[.3127,.329];return t.define({[js]:{primaries:e,whitePoint:n,transfer:tu,toXYZ:cM,fromXYZ:fM,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:Ya},outputColorSpaceConfig:{drawingBufferColorSpace:Ya}},[Ya]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:cM,fromXYZ:fM,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:Ya}}}),t}function _i(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function xo(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}function Mg(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?$f.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Cg(t,e,a,n,i){for(let s=0,r=t.length-3;s<=r;s+=3){qs.fromArray(t,s);let o=i.x*Math.abs(qs.x)+i.y*Math.abs(qs.y)+i.z*Math.abs(qs.z),l=e.dot(qs),u=a.dot(qs),c=n.dot(qs);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>o)return!1}return!0}function Ng(t,e,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?t+(e-t)*6*a:a<1/2?e:a<2/3?t+(e-t)*6*(2/3-a):t}function $A(t,e,a,n,i,s,r,o){let l;if(e.side===ya?l=n.intersectTriangle(r,s,i,!0,o):l=n.intersectTriangle(i,s,r,e.side===Si,o),l===null)return null;zf.copy(o),zf.applyMatrix4(t.matrixWorld);let u=a.ray.origin.distanceTo(zf);return u<a.near||u>a.far?null:{distance:u,point:zf.clone(),object:t}}function kf(t,e,a,n,i,s,r,o,l,u){t.getVertexPosition(o,Bf),t.getVertexPosition(l,Of),t.getVertexPosition(u,Nf);let c=$A(t,e,a,n,Bf,Of,Nf,MM);if(c){let h=new P;fs.getBarycoord(MM,Bf,Of,Nf,h),i&&(c.uv=fs.getInterpolatedAttribute(i,o,l,u,h,new xe)),s&&(c.uv1=fs.getInterpolatedAttribute(s,o,l,u,h,new xe)),r&&(c.normal=fs.getInterpolatedAttribute(r,o,l,u,h,new P),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:l,c:u,normal:new P,materialIndex:0};fs.getNormal(Bf,Of,Nf,d.normal),c.face=d,c.barycoord=h}return c}function nr(t){let e={};for(let a in t){e[a]={};for(let n in t[a]){let i=t[a][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[a][n]=null):e[a][n]=i.clone():Array.isArray(i)?e[a][n]=i.slice():e[a][n]=i}}return e}function ha(t){let e={};for(let a=0;a<t.length;a++){let n=nr(t[a]);for(let i in n)e[i]=n[i]}return e}function eT(t){let e=[];for(let a=0;a<t.length;a++)e.push(t[a].clone());return e}function Mx(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}function bx(){let t=0,e=0,a=0,n=0;function i(s,r,o,l){t=s,e=o,a=-3*s+3*r-2*o-l,n=2*s-2*r+o+l}return{initCatmullRom:function(s,r,o,l,u){i(r,o,u*(o-s),u*(l-r))},initNonuniformCatmullRom:function(s,r,o,l,u,c,h){let d=(r-s)/u-(o-s)/(u+c)+(o-r)/c,p=(o-r)/c-(l-r)/(c+h)+(l-o)/h;d*=c,p*=c,i(r,o,d,p)},calc:function(s){let r=s*s,o=r*s;return t+e*s+a*r+n*o}}}function LM(t,e,a,n,i){let s=(n-e)*.5,r=(i-a)*.5,o=t*t,l=t*o;return(2*a-2*n+s+r)*l+(-3*a+3*n-2*s-r)*o+s*t+a}function oT(t,e){let a=1-t;return a*a*e}function lT(t,e){return 2*(1-t)*t*e}function uT(t,e){return t*t*e}function Ql(t,e,a,n){return oT(t,e)+lT(t,a)+uT(t,n)}function cT(t,e){let a=1-t;return a*a*a*e}function fT(t,e){let a=1-t;return 3*a*a*t*e}function dT(t,e){return 3*(1-t)*t*t*e}function hT(t,e){return t*t*t*e}function $l(t,e,a,n,i){return cT(t,e)+fT(t,a)+dT(t,n)+hT(t,i)}function pT(t,e,a=2){let n=e&&e.length,i=n?e[0]*a:t.length,s=Mb(t,0,i,a,!0),r=[];if(!s||s.next===s.prev)return r;let o,l,u;if(n&&(s=yT(t,e,s,a)),t.length>80*a){o=1/0,l=1/0;let c=-1/0,h=-1/0;for(let d=a;d<i;d+=a){let p=t[d],g=t[d+1];p<o&&(o=p),g<l&&(l=g),p>c&&(c=p),g>h&&(h=g)}u=Math.max(c-o,h-l),u=u!==0?32767/u:0}return vu(s,r,a,o,l,u,0),r}function Mb(t,e,a,n,i){let s;if(i===IT(t,e,a,n)>0)for(let r=e;r<a;r+=n)s=AM(r/n|0,t[r],t[r+1],s);else for(let r=a-n;r>=e;r-=n)s=AM(r/n|0,t[r],t[r+1],s);return s&&Ao(s,s.next)&&(_u(s),s=s.next),s}function $s(t,e){if(!t)return t;e||(e=t);let a=t,n;do if(n=!1,!a.steiner&&(Ao(a,a.next)||Ot(a.prev,a,a.next)===0)){if(_u(a),a=e=a.prev,a===a.next)break;n=!0}else a=a.next;while(n||a!==e);return e}function vu(t,e,a,n,i,s,r){if(!t)return;!r&&s&&CT(t,n,i,s);let o=t;for(;t.prev!==t.next;){let l=t.prev,u=t.next;if(s?gT(t,n,i,s):mT(t)){e.push(l.i,t.i,u.i),_u(t),t=u.next,o=u.next;continue}if(t=u,t===o){r?r===1?(t=xT($s(t),e),vu(t,e,a,n,i,s,2)):r===2&&vT(t,e,a,n,i,s):vu($s(t),e,a,n,i,s,1);break}}}function mT(t){let e=t.prev,a=t,n=t.next;if(Ot(e,a,n)>=0)return!1;let i=e.x,s=a.x,r=n.x,o=e.y,l=a.y,u=n.y,c=Math.min(i,s,r),h=Math.min(o,l,u),d=Math.max(i,s,r),p=Math.max(o,l,u),g=n.next;for(;g!==e;){if(g.x>=c&&g.x<=d&&g.y>=h&&g.y<=p&&jl(i,o,s,l,r,u,g.x,g.y)&&Ot(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function gT(t,e,a,n){let i=t.prev,s=t,r=t.next;if(Ot(i,s,r)>=0)return!1;let o=i.x,l=s.x,u=r.x,c=i.y,h=s.y,d=r.y,p=Math.min(o,l,u),g=Math.min(c,h,d),_=Math.max(o,l,u),m=Math.max(c,h,d),f=jg(p,g,e,a,n),v=jg(_,m,e,a,n),y=t.prevZ,x=t.nextZ;for(;y&&y.z>=f&&x&&x.z<=v;){if(y.x>=p&&y.x<=_&&y.y>=g&&y.y<=m&&y!==i&&y!==r&&jl(o,c,l,h,u,d,y.x,y.y)&&Ot(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=p&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==r&&jl(o,c,l,h,u,d,x.x,x.y)&&Ot(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=f;){if(y.x>=p&&y.x<=_&&y.y>=g&&y.y<=m&&y!==i&&y!==r&&jl(o,c,l,h,u,d,y.x,y.y)&&Ot(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=v;){if(x.x>=p&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==r&&jl(o,c,l,h,u,d,x.x,x.y)&&Ot(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function xT(t,e){let a=t;do{let n=a.prev,i=a.next.next;!Ao(n,i)&&Cb(n,a,a.next,i)&&yu(n,i)&&yu(i,n)&&(e.push(n.i,a.i,i.i),_u(a),_u(a.next),a=t=i),a=a.next}while(a!==t);return $s(a)}function vT(t,e,a,n,i,s){let r=t;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&TT(r,o)){let l=Lb(r,o);r=$s(r,r.next),l=$s(l,l.next),vu(r,e,a,n,i,s,0),vu(l,e,a,n,i,s,0);return}o=o.next}r=r.next}while(r!==t)}function yT(t,e,a,n){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s]*n,l=s<r-1?e[s+1]*n:t.length,u=Mb(t,o,l,n,!1);u===u.next&&(u.steiner=!0),i.push(AT(u))}i.sort(_T);for(let s=0;s<i.length;s++)a=ST(i[s],a);return a}function _T(t,e){let a=t.x-e.x;if(a===0&&(a=t.y-e.y,a===0)){let n=(t.next.y-t.y)/(t.next.x-t.x),i=(e.next.y-e.y)/(e.next.x-e.x);a=n-i}return a}function ST(t,e){let a=MT(t,e);if(!a)return e;let n=Lb(a,t);return $s(n,n.next),$s(a,a.next)}function MT(t,e){let a=e,n=t.x,i=t.y,s=-1/0,r;if(Ao(t,a))return a;do{if(Ao(t,a.next))return a.next;if(i<=a.y&&i>=a.next.y&&a.next.y!==a.y){let h=a.x+(i-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(h<=n&&h>s&&(s=h,r=a.x<a.next.x?a:a.next,h===n))return r}a=a.next}while(a!==e);if(!r)return null;let o=r,l=r.x,u=r.y,c=1/0;a=r;do{if(n>=a.x&&a.x>=l&&n!==a.x&&bb(i<u?n:s,i,l,u,i<u?s:n,i,a.x,a.y)){let h=Math.abs(i-a.y)/(n-a.x);yu(a,t)&&(h<c||h===c&&(a.x>r.x||a.x===r.x&&bT(r,a)))&&(r=a,c=h)}a=a.next}while(a!==o);return r}function bT(t,e){return Ot(t.prev,t,e.prev)<0&&Ot(e.next,t,t.next)<0}function CT(t,e,a,n){let i=t;do i.z===0&&(i.z=jg(i.x,i.y,e,a,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==t);i.prevZ.nextZ=null,i.prevZ=null,LT(i)}function LT(t){let e,a=1;do{let n=t,i;t=null;let s=null;for(e=0;n;){e++;let r=n,o=0;for(let u=0;u<a&&(o++,r=r.nextZ,!!r);u++);let l=a;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,o--):(i=r,r=r.nextZ,l--),s?s.nextZ=i:t=i,i.prevZ=s,s=i;n=r}s.nextZ=null,a*=2}while(e>1);return t}function jg(t,e,a,n,i){return t=(t-a)*i|0,e=(e-n)*i|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function AT(t){let e=t,a=t;do(e.x<a.x||e.x===a.x&&e.y<a.y)&&(a=e),e=e.next;while(e!==t);return a}function bb(t,e,a,n,i,s,r,o){return(i-r)*(e-o)>=(t-r)*(s-o)&&(t-r)*(n-o)>=(a-r)*(e-o)&&(a-r)*(s-o)>=(i-r)*(n-o)}function jl(t,e,a,n,i,s,r,o){return!(t===r&&e===o)&&bb(t,e,a,n,i,s,r,o)}function TT(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!wT(t,e)&&(yu(t,e)&&yu(e,t)&&ET(t,e)&&(Ot(t.prev,t,e.prev)||Ot(t,e.prev,e))||Ao(t,e)&&Ot(t.prev,t,t.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(t,e,a){return(e.y-t.y)*(a.x-e.x)-(e.x-t.x)*(a.y-e.y)}function Ao(t,e){return t.x===e.x&&t.y===e.y}function Cb(t,e,a,n){let i=qf(Ot(t,e,a)),s=qf(Ot(t,e,n)),r=qf(Ot(a,n,t)),o=qf(Ot(a,n,e));return!!(i!==s&&r!==o||i===0&&Gf(t,a,e)||s===0&&Gf(t,n,e)||r===0&&Gf(a,t,n)||o===0&&Gf(a,e,n))}function Gf(t,e,a){return e.x<=Math.max(t.x,a.x)&&e.x>=Math.min(t.x,a.x)&&e.y<=Math.max(t.y,a.y)&&e.y>=Math.min(t.y,a.y)}function qf(t){return t>0?1:t<0?-1:0}function wT(t,e){let a=t;do{if(a.i!==t.i&&a.next.i!==t.i&&a.i!==e.i&&a.next.i!==e.i&&Cb(a,a.next,t,e))return!0;a=a.next}while(a!==t);return!1}function yu(t,e){return Ot(t.prev,t,t.next)<0?Ot(t,e,t.next)>=0&&Ot(t,t.prev,e)>=0:Ot(t,e,t.prev)<0||Ot(t,t.next,e)<0}function ET(t,e){let a=t,n=!1,i=(t.x+e.x)/2,s=(t.y+e.y)/2;do a.y>s!=a.next.y>s&&a.next.y!==a.y&&i<(a.next.x-a.x)*(s-a.y)/(a.next.y-a.y)+a.x&&(n=!n),a=a.next;while(a!==t);return n}function Lb(t,e){let a=Qg(t.i,t.x,t.y),n=Qg(e.i,e.x,e.y),i=t.next,s=e.prev;return t.next=e,e.prev=t,a.next=i,i.prev=a,n.next=a,a.prev=n,s.next=n,n.prev=s,n}function AM(t,e,a,n){let i=Qg(t,e,a);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function _u(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function Qg(t,e,a){return{i:t,x:e,y:a,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function IT(t,e,a,n){let i=0;for(let s=e,r=a-n;s<a;s+=n)i+=(t[r]-t[s])*(t[s+1]+t[r+1]),r=s;return i}function TM(t){let e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function wM(t,e){for(let a=0;a<e.length;a++)t.push(e[a].x),t.push(e[a].y)}function DT(t,e,a){if(a.shapes=[],Array.isArray(t))for(let n=0,i=t.length;n<i;n++){let s=t[n];a.shapes.push(s.uuid)}else a.shapes.push(t.uuid);return a.options=Object.assign({},e),e.extrudePath!==void 0&&(a.options.extrudePath=e.extrudePath.toJSON()),a}function Wf(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function UT(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Ax(t,e,a,n){let i=VT(n);switch(a){case px:return t*e;case gx:return t*e/i.components*i.byteLength;case Od:return t*e/i.components*i.byteLength;case xx:return t*e*2/i.components*i.byteLength;case Nd:return t*e*2/i.components*i.byteLength;case mx:return t*e*3/i.components*i.byteLength;case pn:return t*e*4/i.components*i.byteLength;case Fd:return t*e*4/i.components*i.byteLength;case Eu:case Iu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Ru:case Du:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case kd:case Vd:return Math.max(t,16)*Math.max(e,8)/4;case zd:case Hd:return Math.max(t,8)*Math.max(e,8)/2;case Gd:case qd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Wd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Xd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Yd:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Zd:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Kd:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Jd:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case jd:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Qd:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case $d:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case eh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case th:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case ah:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case nh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case ih:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case sh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case rh:case oh:case lh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case uh:case ch:return Math.ceil(t/4)*Math.ceil(e/4)*8;case fh:case dh:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function VT(t){switch(t){case An:case cx:return{byteLength:1,components:1};case Eo:case fx:case Io:return{byteLength:2,components:1};case Pd:case Bd:return{byteLength:2,components:4};case ys:case Ud:case Vn:return{byteLength:4,components:1};case dx:case hx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}var RM,nx,DM,ix,UM,kn,Si,ya,Hn,Ai,Ks,sx,rx,ox,PM,hs,BM,OM,NM,FM,zM,kM,HM,VM,Yf,Zf,GM,qM,WM,XM,YM,ZM,KM,JM,jM,bd,Cd,Ld,Js,Ad,Td,wd,Ed,lx,QM,$M,Ti,eb,tb,ab,nb,ib,sb,rb,ux,tr,ar,Id,Rd,Tu,Kf,ds,Jf,hn,ob,wu,bn,Dd,vs,An,cx,fx,Eo,Ud,ys,Vn,Io,Pd,Bd,Ro,dx,hx,px,mx,pn,vo,Do,gx,Od,xx,Nd,Fd,Eu,Iu,Ru,Du,zd,kd,Hd,Vd,Gd,qd,Wd,Xd,Yd,Zd,Kd,Jd,jd,Qd,$d,eh,th,ah,nh,ih,sh,rh,oh,lh,uh,ch,fh,dh,eu,jf,Xf,Wg,Xg,Yg,lb,ub,vx,cb,wi,Ya,js,tu,pt,Ys,Zg,fb,db,hb,yx,pb,mb,gb,xb,Kg,_x,Mn,au,Mi,ua,vg,Qf,xe,bi,P,_g,lM,Xe,Sg,uM,cM,fM,rt,io,$f,HA,_o,VA,bg,Ka,Nt,ed,zn,iu,td,ps,pi,yn,Lf,so,ro,oo,ss,rs,Gs,Yl,Af,Tf,qs,GA,Zl,Lg,So,mi,Ag,wf,os,Tg,Ef,wg,ad,Ht,lo,_n,qA,WA,ls,If,Wa,dM,hM,Cn,su,XA,pM,uo,gi,Rf,Kl,YA,ZA,mM,gM,xM,vM,KA,co,Eg,da,Sn,xi,Ig,vi,fo,ho,yM,Rg,Dg,Ug,Pg,Bg,Og,fs,_b,us,Df,Je,ca,JA,ms,ru,Zt,Uf,jA,Za,ou,lu,Ia,QA,dn,Fg,po,Xa,Jl,aa,Ci,_M,Ws,Pf,SM,Bf,Of,Nf,zg,Ff,MM,zf,Ra,Mo,Sb,tT,aT,Ln,uu,cs,bM,CM,fa,mo,go,nd,cu,id,yi,nT,bo,fu,kg,iT,sT,Fn,Xs,rT,Hf,Co,du,hu,Ja,Lo,sd,Vf,Hg,Vg,Gg,rd,pu,od,mu,ld,gu,ud,xu,Jg,cd,Qs,Li,$g,Zs,Su,RT,Mu,To,fd,dd,er,hd,pd,md,ja,gs,gd,xd,vd,bu,xs,yd,_d,Ab,Sd,Cu,Lu,qg,EM,IM,ex,Au,tx,wo,Md,Cx,PT,Lx,BT,OT,NT,FT,zT,kT,HT,ax,Rt,VD,Tx=Mh(()=>{RM=0,nx=1,DM=2,ix=1,UM=2,kn=3,Si=0,ya=1,Hn=2,Ai=0,Ks=1,sx=2,rx=3,ox=4,PM=5,hs=100,BM=101,OM=102,NM=103,FM=104,zM=200,kM=201,HM=202,VM=203,Yf=204,Zf=205,GM=206,qM=207,WM=208,XM=209,YM=210,ZM=211,KM=212,JM=213,jM=214,bd=0,Cd=1,Ld=2,Js=3,Ad=4,Td=5,wd=6,Ed=7,lx=0,QM=1,$M=2,Ti=0,eb=1,tb=2,ab=3,nb=4,ib=5,sb=6,rb=7,ux=300,tr=301,ar=302,Id=303,Rd=304,Tu=306,Kf=1e3,ds=1001,Jf=1002,hn=1003,ob=1004,wu=1005,bn=1006,Dd=1007,vs=1008,An=1009,cx=1010,fx=1011,Eo=1012,Ud=1013,ys=1014,Vn=1015,Io=1016,Pd=1017,Bd=1018,Ro=1020,dx=35902,hx=35899,px=1021,mx=1022,pn=1023,vo=1026,Do=1027,gx=1028,Od=1029,xx=1030,Nd=1031,Fd=1033,Eu=33776,Iu=33777,Ru=33778,Du=33779,zd=35840,kd=35841,Hd=35842,Vd=35843,Gd=36196,qd=37492,Wd=37496,Xd=37808,Yd=37809,Zd=37810,Kd=37811,Jd=37812,jd=37813,Qd=37814,$d=37815,eh=37816,th=37817,ah=37818,nh=37819,ih=37820,sh=37821,rh=36492,oh=36494,lh=36495,uh=36283,ch=36284,fh=36285,dh=36286,eu=2300,jf=2301,Xf=2302,Wg=2400,Xg=2401,Yg=2402,lb=3200,ub=3201,vx=0,cb=1,wi="",Ya="srgb",js="srgb-linear",tu="linear",pt="srgb",Ys=7680,Zg=519,fb=512,db=513,hb=514,yx=515,pb=516,mb=517,gb=518,xb=519,Kg=35044,_x="300 es",Mn=2e3,au=2001,Mi=class{addEventListener(e,a){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(a)===-1&&n[e].push(a)}hasEventListener(e,a){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(a)!==-1}removeEventListener(e,a){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(a);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let a=this._listeners;if(a===void 0)return;let n=a[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}},ua=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vg=Math.PI/180,Qf=180/Math.PI;xe=class t{constructor(e=0,a=0){t.prototype.isVector2=!0,this.x=e,this.y=a}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,a){return this.x=e,this.y=a,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let a=this.x,n=this.y,i=e.elements;return this.x=i[0]*a+i[3]*n+i[6],this.y=i[1]*a+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,a){return this.x=et(this.x,e.x,a.x),this.y=et(this.y,e.y,a.y),this}clampScalar(e,a){return this.x=et(this.x,e,a),this.y=et(this.y,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;let n=this.dot(e)/a;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let a=this.x-e.x,n=this.y-e.y;return a*a+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this}rotateAround(e,a){let n=Math.cos(a),i=Math.sin(a),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bi=class{constructor(e=0,a=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=a,this._z=n,this._w=i}static slerpFlat(e,a,n,i,s,r,o){let l=n[i+0],u=n[i+1],c=n[i+2],h=n[i+3],d=s[r+0],p=s[r+1],g=s[r+2],_=s[r+3];if(o===0){e[a+0]=l,e[a+1]=u,e[a+2]=c,e[a+3]=h;return}if(o===1){e[a+0]=d,e[a+1]=p,e[a+2]=g,e[a+3]=_;return}if(h!==_||l!==d||u!==p||c!==g){let m=1-o,f=l*d+u*p+c*g+h*_,v=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){let L=Math.sqrt(y),w=Math.atan2(L,f*v);m=Math.sin(m*w)/L,o=Math.sin(o*w)/L}let x=o*v;if(l=l*m+d*x,u=u*m+p*x,c=c*m+g*x,h=h*m+_*x,m===1-o){let L=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=L,u*=L,c*=L,h*=L}}e[a]=l,e[a+1]=u,e[a+2]=c,e[a+3]=h}static multiplyQuaternionsFlat(e,a,n,i,s,r){let o=n[i],l=n[i+1],u=n[i+2],c=n[i+3],h=s[r],d=s[r+1],p=s[r+2],g=s[r+3];return e[a]=o*g+c*h+l*p-u*d,e[a+1]=l*g+c*d+u*h-o*p,e[a+2]=u*g+c*p+o*d-l*h,e[a+3]=c*g-o*h-l*d-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,a,n,i){return this._x=e,this._y=a,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,a=!0){let n=e._x,i=e._y,s=e._z,r=e._order,o=Math.cos,l=Math.sin,u=o(n/2),c=o(i/2),h=o(s/2),d=l(n/2),p=l(i/2),g=l(s/2);switch(r){case"XYZ":this._x=d*c*h+u*p*g,this._y=u*p*h-d*c*g,this._z=u*c*g+d*p*h,this._w=u*c*h-d*p*g;break;case"YXZ":this._x=d*c*h+u*p*g,this._y=u*p*h-d*c*g,this._z=u*c*g-d*p*h,this._w=u*c*h+d*p*g;break;case"ZXY":this._x=d*c*h-u*p*g,this._y=u*p*h+d*c*g,this._z=u*c*g+d*p*h,this._w=u*c*h-d*p*g;break;case"ZYX":this._x=d*c*h-u*p*g,this._y=u*p*h+d*c*g,this._z=u*c*g-d*p*h,this._w=u*c*h+d*p*g;break;case"YZX":this._x=d*c*h+u*p*g,this._y=u*p*h+d*c*g,this._z=u*c*g-d*p*h,this._w=u*c*h-d*p*g;break;case"XZY":this._x=d*c*h-u*p*g,this._y=u*p*h-d*c*g,this._z=u*c*g+d*p*h,this._w=u*c*h+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,a){let n=a/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let a=e.elements,n=a[0],i=a[4],s=a[8],r=a[1],o=a[5],l=a[9],u=a[2],c=a[6],h=a[10],d=n+o+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-l)*p,this._y=(s-u)*p,this._z=(r-i)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(c-l)/p,this._x=.25*p,this._y=(i+r)/p,this._z=(s+u)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(s-u)/p,this._x=(i+r)/p,this._y=.25*p,this._z=(l+c)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(r-i)/p,this._x=(s+u)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,a){let n=e.dot(a)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*a.z-e.z*a.y,this._y=e.z*a.x-e.x*a.z,this._z=e.x*a.y-e.y*a.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,a){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,a/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,a){let n=e._x,i=e._y,s=e._z,r=e._w,o=a._x,l=a._y,u=a._z,c=a._w;return this._x=n*c+r*o+i*u-s*l,this._y=i*c+r*l+s*o-n*u,this._z=s*c+r*u+n*l-i*o,this._w=r*c-n*o-i*l-s*u,this._onChangeCallback(),this}slerp(e,a){if(a===0)return this;if(a===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,r=this._w,o=r*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-a;return this._w=p*r+a*this._w,this._x=p*n+a*this._x,this._y=p*i+a*this._y,this._z=p*s+a*this._z,this.normalize(),this}let u=Math.sqrt(l),c=Math.atan2(u,o),h=Math.sin((1-a)*c)/u,d=Math.sin(a*c)/u;return this._w=r*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,a,n){return this.copy(e).slerp(a,n)}random(){let e=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(a),s*Math.cos(a))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,a=0){return this._x=e[a],this._y=e[a+1],this._z=e[a+2],this._w=e[a+3],this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._w,e}fromBufferAttribute(e,a){return this._x=e.getX(a),this._y=e.getY(a),this._z=e.getZ(a),this._w=e.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class t{constructor(e=0,a=0,n=0){t.prototype.isVector3=!0,this.x=e,this.y=a,this.z=n}set(e,a,n){return n===void 0&&(n=this.z),this.x=e,this.y=a,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,a){return this.x=e.x*a.x,this.y=e.y*a.y,this.z=e.z*a.z,this}applyEuler(e){return this.applyQuaternion(lM.setFromEuler(e))}applyAxisAngle(e,a){return this.applyQuaternion(lM.setFromAxisAngle(e,a))}applyMatrix3(e){let a=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*a+s[3]*n+s[6]*i,this.y=s[1]*a+s[4]*n+s[7]*i,this.z=s[2]*a+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let a=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*a+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*a+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*a+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*a+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let a=this.x,n=this.y,i=this.z,s=e.x,r=e.y,o=e.z,l=e.w,u=2*(r*i-o*n),c=2*(o*a-s*i),h=2*(s*n-r*a);return this.x=a+l*u+r*h-o*c,this.y=n+l*c+o*u-s*h,this.z=i+l*h+s*c-r*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let a=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*a+s[4]*n+s[8]*i,this.y=s[1]*a+s[5]*n+s[9]*i,this.z=s[2]*a+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,a){return this.x=et(this.x,e.x,a.x),this.y=et(this.y,e.y,a.y),this.z=et(this.z,e.z,a.z),this}clampScalar(e,a){return this.x=et(this.x,e,a),this.y=et(this.y,e,a),this.z=et(this.z,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this.z=e.z+(a.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,a){let n=e.x,i=e.y,s=e.z,r=a.x,o=a.y,l=a.z;return this.x=i*l-s*o,this.y=s*r-n*l,this.z=n*o-i*r,this}projectOnVector(e){let a=e.lengthSq();if(a===0)return this.set(0,0,0);let n=e.dot(this)/a;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _g.copy(this).projectOnVector(e),this.sub(_g)}reflect(e){return this.sub(_g.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;let n=this.dot(e)/a;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let a=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return a*a+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,a,n){let i=Math.sin(a)*e;return this.x=i*Math.sin(n),this.y=Math.cos(a)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,a,n){return this.x=e*Math.sin(a),this.y=n,this.z=e*Math.cos(a),this}setFromMatrixPosition(e){let a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(e){let a=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=a,this.y=n,this.z=i,this}setFromMatrixColumn(e,a){return this.fromArray(e.elements,a*4)}setFromMatrix3Column(e,a){return this.fromArray(e.elements,a*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,a=Math.random()*2-1,n=Math.sqrt(1-a*a);return this.x=n*Math.cos(e),this.y=a,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_g=new P,lM=new bi,Xe=class t{constructor(e,a,n,i,s,r,o,l,u){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,a,n,i,s,r,o,l,u)}set(e,a,n,i,s,r,o,l,u){let c=this.elements;return c[0]=e,c[1]=i,c[2]=o,c[3]=a,c[4]=s,c[5]=l,c[6]=n,c[7]=r,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let a=this.elements,n=e.elements;return a[0]=n[0],a[1]=n[1],a[2]=n[2],a[3]=n[3],a[4]=n[4],a[5]=n[5],a[6]=n[6],a[7]=n[7],a[8]=n[8],this}extractBasis(e,a,n){return e.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let a=e.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){let n=e.elements,i=a.elements,s=this.elements,r=n[0],o=n[3],l=n[6],u=n[1],c=n[4],h=n[7],d=n[2],p=n[5],g=n[8],_=i[0],m=i[3],f=i[6],v=i[1],y=i[4],x=i[7],L=i[2],w=i[5],T=i[8];return s[0]=r*_+o*v+l*L,s[3]=r*m+o*y+l*w,s[6]=r*f+o*x+l*T,s[1]=u*_+c*v+h*L,s[4]=u*m+c*y+h*w,s[7]=u*f+c*x+h*T,s[2]=d*_+p*v+g*L,s[5]=d*m+p*y+g*w,s[8]=d*f+p*x+g*T,this}multiplyScalar(e){let a=this.elements;return a[0]*=e,a[3]*=e,a[6]*=e,a[1]*=e,a[4]*=e,a[7]*=e,a[2]*=e,a[5]*=e,a[8]*=e,this}determinant(){let e=this.elements,a=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],c=e[8];return a*r*c-a*o*u-n*s*c+n*o*l+i*s*u-i*r*l}invert(){let e=this.elements,a=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],c=e[8],h=c*r-o*u,d=o*l-c*s,p=u*s-r*l,g=a*h+n*d+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=h*_,e[1]=(i*u-c*n)*_,e[2]=(o*n-i*r)*_,e[3]=d*_,e[4]=(c*a-i*l)*_,e[5]=(i*s-o*a)*_,e[6]=p*_,e[7]=(n*l-u*a)*_,e[8]=(r*a-n*s)*_,this}transpose(){let e,a=this.elements;return e=a[1],a[1]=a[3],a[3]=e,e=a[2],a[2]=a[6],a[6]=e,e=a[5],a[5]=a[7],a[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let a=this.elements;return e[0]=a[0],e[1]=a[3],e[2]=a[6],e[3]=a[1],e[4]=a[4],e[5]=a[7],e[6]=a[2],e[7]=a[5],e[8]=a[8],this}setUvTransform(e,a,n,i,s,r,o){let l=Math.cos(s),u=Math.sin(s);return this.set(n*l,n*u,-n*(l*r+u*o)+r+e,-i*u,i*l,-i*(-u*r+l*o)+o+a,0,0,1),this}scale(e,a){return this.premultiply(Sg.makeScale(e,a)),this}rotate(e){return this.premultiply(Sg.makeRotation(-e)),this}translate(e,a){return this.premultiply(Sg.makeTranslation(e,a)),this}makeTranslation(e,a){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,a,0,0,1),this}makeRotation(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,-n,0,n,a,0,0,0,1),this}makeScale(e,a){return this.set(e,0,0,0,a,0,0,0,1),this}equals(e){let a=this.elements,n=e.elements;for(let i=0;i<9;i++)if(a[i]!==n[i])return!1;return!0}fromArray(e,a=0){for(let n=0;n<9;n++)this.elements[n]=e[n+a];return this}toArray(e=[],a=0){let n=this.elements;return e[a]=n[0],e[a+1]=n[1],e[a+2]=n[2],e[a+3]=n[3],e[a+4]=n[4],e[a+5]=n[5],e[a+6]=n[6],e[a+7]=n[7],e[a+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sg=new Xe;uM={};cM=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fM=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);rt=kA();$f=class{static getDataURL(e,a="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{io===void 0&&(io=nu("canvas")),io.width=e.width,io.height=e.height;let i=io.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=io}return n.toDataURL(a)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let a=nu("canvas");a.width=e.width,a.height=e.height;let n=a.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=_i(s[r]/255)*255;return n.putImageData(i,0,0),a}else if(e.data){let a=e.data.slice(0);for(let n=0;n<a.length;n++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[n]=Math.floor(_i(a[n]/255)*255):a[n]=_i(a[n]);return{data:a,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},HA=0,_o=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:HA++}),this.uuid=Uo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let a=this.data;return typeof HTMLVideoElement<"u"&&a instanceof HTMLVideoElement?e.set(a.videoWidth,a.videoHeight,0):a instanceof VideoFrame?e.set(a.displayHeight,a.displayWidth,0):a!==null?e.set(a.width,a.height,a.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let a=e===void 0||typeof e=="string";if(!a&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(Mg(i[r].image)):s.push(Mg(i[r]))}else s=Mg(i);n.url=s}return a||(e.images[this.uuid]=n),n}};VA=0,bg=new P,Ka=class t extends Mi{constructor(e=t.DEFAULT_IMAGE,a=t.DEFAULT_MAPPING,n=ds,i=ds,s=bn,r=vs,o=pn,l=An,u=t.DEFAULT_ANISOTROPY,c=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:VA++}),this.uuid=Uo(),this.name="",this.source=new _o(e),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(bg).x}get height(){return this.source.getSize(bg).y}get depth(){return this.source.getSize(bg).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let a in e){let n=e[a];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${a}' has value of undefined.`);continue}let i=this[a];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${a}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[a]=n}}toJSON(e){let a=e===void 0||typeof e=="string";if(!a&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),a||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ux)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kf:e.x=e.x-Math.floor(e.x);break;case ds:e.x=e.x<0?0:1;break;case Jf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kf:e.y=e.y-Math.floor(e.y);break;case ds:e.y=e.y<0?0:1;break;case Jf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ka.DEFAULT_IMAGE=null;Ka.DEFAULT_MAPPING=ux;Ka.DEFAULT_ANISOTROPY=1;Nt=class t{constructor(e=0,a=0,n=0,i=1){t.prototype.isVector4=!0,this.x=e,this.y=a,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,a,n,i){return this.x=e,this.y=a,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this.w=e.w+a.w,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this.w+=e.w*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this.w=e.w-a.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let a=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*a+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*a+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*a+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*a+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let a=Math.sqrt(1-e.w*e.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/a,this.y=e.y/a,this.z=e.z/a),this}setAxisAngleFromRotationMatrix(e){let a,n,i,s,l=e.elements,u=l[0],c=l[4],h=l[8],d=l[1],p=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(c-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(u+p+f-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;let y=(u+1)/2,x=(p+1)/2,L=(f+1)/2,w=(c+d)/4,T=(h+_)/4,R=(g+m)/4;return y>x&&y>L?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=w/n,s=T/n):x>L?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=w/i,s=R/i):L<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(L),n=T/s,i=R/s),this.set(n,i,s,a),this}let v=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(d-c)*(d-c));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-_)/v,this.z=(d-c)/v,this.w=Math.acos((u+p+f-1)/2),this}setFromMatrixPosition(e){let a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,a){return this.x=et(this.x,e.x,a.x),this.y=et(this.y,e.y,a.y),this.z=et(this.z,e.z,a.z),this.w=et(this.w,e.w,a.w),this}clampScalar(e,a){return this.x=et(this.x,e,a),this.y=et(this.y,e,a),this.z=et(this.z,e,a),this.w=et(this.w,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this.w+=(e.w-this.w)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this.z=e.z+(a.z-e.z)*n,this.w=e.w+(a.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this.w=e[a+3],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e[a+3]=this.w,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this.w=e.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ed=class extends Mi{constructor(e=1,a=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=a,this.depth=n.depth,this.scissor=new Nt(0,0,e,a),this.scissorTest=!1,this.viewport=new Nt(0,0,e,a);let i={width:e,height:a,depth:n.depth},s=new Ka(i);this.textures=[];let r=n.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let a={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(a.mapping=e.mapping),e.wrapS!==void 0&&(a.wrapS=e.wrapS),e.wrapT!==void 0&&(a.wrapT=e.wrapT),e.wrapR!==void 0&&(a.wrapR=e.wrapR),e.magFilter!==void 0&&(a.magFilter=e.magFilter),e.minFilter!==void 0&&(a.minFilter=e.minFilter),e.format!==void 0&&(a.format=e.format),e.type!==void 0&&(a.type=e.type),e.anisotropy!==void 0&&(a.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(a.colorSpace=e.colorSpace),e.flipY!==void 0&&(a.flipY=e.flipY),e.generateMipmaps!==void 0&&(a.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(a.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(a)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,a,n=1){if(this.width!==e||this.height!==a||this.depth!==n){this.width=e,this.height=a,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=a,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,a),this.scissor.set(0,0,e,a)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let a=0,n=e.textures.length;a<n;a++){this.textures[a]=e.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;let i=Object.assign({},e.textures[a].image);this.textures[a].source=new _o(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends ed{constructor(e=1,a=1,n={}){super(e,a,n),this.isWebGLRenderTarget=!0}},iu=class extends Ka{constructor(e=null,a=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:a,height:n,depth:i},this.magFilter=hn,this.minFilter=hn,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},td=class extends Ka{constructor(e=null,a=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:a,height:n,depth:i},this.magFilter=hn,this.minFilter=hn,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ps=class{constructor(e=new P(1/0,1/0,1/0),a=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=a}set(e,a){return this.min.copy(e),this.max.copy(a),this}setFromArray(e){this.makeEmpty();for(let a=0,n=e.length;a<n;a+=3)this.expandByPoint(yn.fromArray(e,a));return this}setFromBufferAttribute(e){this.makeEmpty();for(let a=0,n=e.count;a<n;a++)this.expandByPoint(yn.fromBufferAttribute(e,a));return this}setFromPoints(e){this.makeEmpty();for(let a=0,n=e.length;a<n;a++)this.expandByPoint(e[a]);return this}setFromCenterAndSize(e,a){let n=yn.copy(a).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,a=!1){return this.makeEmpty(),this.expandByObject(e,a)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,a=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(a===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,yn):yn.fromBufferAttribute(s,r),yn.applyMatrix4(e.matrixWorld),this.expandByPoint(yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Lf.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Lf.copy(n.boundingBox)),Lf.applyMatrix4(e.matrixWorld),this.union(Lf)}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],a);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,a){return a.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yn),yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let a,n;return e.normal.x>0?(a=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(a=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(a+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(a+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(a+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(a+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),a<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yl),Af.subVectors(this.max,Yl),so.subVectors(e.a,Yl),ro.subVectors(e.b,Yl),oo.subVectors(e.c,Yl),ss.subVectors(ro,so),rs.subVectors(oo,ro),Gs.subVectors(so,oo);let a=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Gs.z,Gs.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Gs.z,0,-Gs.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Gs.y,Gs.x,0];return!Cg(a,so,ro,oo,Af)||(a=[1,0,0,0,1,0,0,0,1],!Cg(a,so,ro,oo,Af))?!1:(Tf.crossVectors(ss,rs),a=[Tf.x,Tf.y,Tf.z],Cg(a,so,ro,oo,Af))}clampPoint(e,a){return a.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pi=[new P,new P,new P,new P,new P,new P,new P,new P],yn=new P,Lf=new ps,so=new P,ro=new P,oo=new P,ss=new P,rs=new P,Gs=new P,Yl=new P,Af=new P,Tf=new P,qs=new P;GA=new ps,Zl=new P,Lg=new P,So=class{constructor(e=new P,a=-1){this.isSphere=!0,this.center=e,this.radius=a}set(e,a){return this.center.copy(e),this.radius=a,this}setFromPoints(e,a){let n=this.center;a!==void 0?n.copy(a):GA.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let a=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=a*a}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,a){let n=this.center.distanceToSquared(e);return a.copy(e),n>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zl.subVectors(e,this.center);let a=Zl.lengthSq();if(a>this.radius*this.radius){let n=Math.sqrt(a),i=(n-this.radius)*.5;this.center.addScaledVector(Zl,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lg.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zl.copy(e.center).add(Lg)),this.expandByPoint(Zl.copy(e.center).sub(Lg))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mi=new P,Ag=new P,wf=new P,os=new P,Tg=new P,Ef=new P,wg=new P,ad=class{constructor(e=new P,a=new P(0,0,-1)){this.origin=e,this.direction=a}set(e,a){return this.origin.copy(e),this.direction.copy(a),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,a){return a.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,a){a.subVectors(e,this.origin);let n=a.dot(this.direction);return n<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let a=mi.subVectors(e,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(e):(mi.copy(this.origin).addScaledVector(this.direction,a),mi.distanceToSquared(e))}distanceSqToSegment(e,a,n,i){Ag.copy(e).add(a).multiplyScalar(.5),wf.copy(a).sub(e).normalize(),os.copy(this.origin).sub(Ag);let s=e.distanceTo(a)*.5,r=-this.direction.dot(wf),o=os.dot(this.direction),l=-os.dot(wf),u=os.lengthSq(),c=Math.abs(1-r*r),h,d,p,g;if(c>0)if(h=r*l-o,d=r*o-l,g=s*c,h>=0)if(d>=-g)if(d<=g){let _=1/c;h*=_,d*=_,p=h*(h+r*d+2*o)+d*(r*h+d+2*l)+u}else d=s,h=Math.max(0,-(r*d+o)),p=-h*h+d*(d+2*l)+u;else d=-s,h=Math.max(0,-(r*d+o)),p=-h*h+d*(d+2*l)+u;else d<=-g?(h=Math.max(0,-(-r*s+o)),d=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+u):d<=g?(h=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+u):(h=Math.max(0,-(r*s+o)),d=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+u);else d=r>0?-s:s,h=Math.max(0,-(r*d+o)),p=-h*h+d*(d+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Ag).addScaledVector(wf,d),p}intersectSphere(e,a){mi.subVectors(e.center,this.origin);let n=mi.dot(this.direction),i=mi.dot(mi)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,a):this.at(o,a)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let a=e.normal.dot(this.direction);if(a===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/a;return n>=0?n:null}intersectPlane(e,a){let n=this.distanceToPlane(e);return n===null?null:this.at(n,a)}intersectsPlane(e){let a=e.distanceToPoint(this.origin);return a===0||e.normal.dot(this.direction)*a<0}intersectBox(e,a){let n,i,s,r,o,l,u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return u>=0?(n=(e.min.x-d.x)*u,i=(e.max.x-d.x)*u):(n=(e.max.x-d.x)*u,i=(e.min.x-d.x)*u),c>=0?(s=(e.min.y-d.y)*c,r=(e.max.y-d.y)*c):(s=(e.max.y-d.y)*c,r=(e.min.y-d.y)*c),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,a)}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,a,n,i,s){Tg.subVectors(a,e),Ef.subVectors(n,e),wg.crossVectors(Tg,Ef);let r=this.direction.dot(wg),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;os.subVectors(this.origin,e);let l=o*this.direction.dot(Ef.crossVectors(os,Ef));if(l<0)return null;let u=o*this.direction.dot(Tg.cross(os));if(u<0||l+u>r)return null;let c=-o*os.dot(wg);return c<0?null:this.at(c/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ht=class t{constructor(e,a,n,i,s,r,o,l,u,c,h,d,p,g,_,m){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,a,n,i,s,r,o,l,u,c,h,d,p,g,_,m)}set(e,a,n,i,s,r,o,l,u,c,h,d,p,g,_,m){let f=this.elements;return f[0]=e,f[4]=a,f[8]=n,f[12]=i,f[1]=s,f[5]=r,f[9]=o,f[13]=l,f[2]=u,f[6]=c,f[10]=h,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let a=this.elements,n=e.elements;return a[0]=n[0],a[1]=n[1],a[2]=n[2],a[3]=n[3],a[4]=n[4],a[5]=n[5],a[6]=n[6],a[7]=n[7],a[8]=n[8],a[9]=n[9],a[10]=n[10],a[11]=n[11],a[12]=n[12],a[13]=n[13],a[14]=n[14],a[15]=n[15],this}copyPosition(e){let a=this.elements,n=e.elements;return a[12]=n[12],a[13]=n[13],a[14]=n[14],this}setFromMatrix3(e){let a=e.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(e,a,n){return e.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,a,n){return this.set(e.x,a.x,n.x,0,e.y,a.y,n.y,0,e.z,a.z,n.z,0,0,0,0,1),this}extractRotation(e){let a=this.elements,n=e.elements,i=1/lo.setFromMatrixColumn(e,0).length(),s=1/lo.setFromMatrixColumn(e,1).length(),r=1/lo.setFromMatrixColumn(e,2).length();return a[0]=n[0]*i,a[1]=n[1]*i,a[2]=n[2]*i,a[3]=0,a[4]=n[4]*s,a[5]=n[5]*s,a[6]=n[6]*s,a[7]=0,a[8]=n[8]*r,a[9]=n[9]*r,a[10]=n[10]*r,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(e){let a=this.elements,n=e.x,i=e.y,s=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),u=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=r*c,p=r*h,g=o*c,_=o*h;a[0]=l*c,a[4]=-l*h,a[8]=u,a[1]=p+g*u,a[5]=d-_*u,a[9]=-o*l,a[2]=_-d*u,a[6]=g+p*u,a[10]=r*l}else if(e.order==="YXZ"){let d=l*c,p=l*h,g=u*c,_=u*h;a[0]=d+_*o,a[4]=g*o-p,a[8]=r*u,a[1]=r*h,a[5]=r*c,a[9]=-o,a[2]=p*o-g,a[6]=_+d*o,a[10]=r*l}else if(e.order==="ZXY"){let d=l*c,p=l*h,g=u*c,_=u*h;a[0]=d-_*o,a[4]=-r*h,a[8]=g+p*o,a[1]=p+g*o,a[5]=r*c,a[9]=_-d*o,a[2]=-r*u,a[6]=o,a[10]=r*l}else if(e.order==="ZYX"){let d=r*c,p=r*h,g=o*c,_=o*h;a[0]=l*c,a[4]=g*u-p,a[8]=d*u+_,a[1]=l*h,a[5]=_*u+d,a[9]=p*u-g,a[2]=-u,a[6]=o*l,a[10]=r*l}else if(e.order==="YZX"){let d=r*l,p=r*u,g=o*l,_=o*u;a[0]=l*c,a[4]=_-d*h,a[8]=g*h+p,a[1]=h,a[5]=r*c,a[9]=-o*c,a[2]=-u*c,a[6]=p*h+g,a[10]=d-_*h}else if(e.order==="XZY"){let d=r*l,p=r*u,g=o*l,_=o*u;a[0]=l*c,a[4]=-h,a[8]=u*c,a[1]=d*h+_,a[5]=r*c,a[9]=p*h-g,a[2]=g*h-p,a[6]=o*c,a[10]=_*h+d}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qA,e,WA)}lookAt(e,a,n){let i=this.elements;return Wa.subVectors(e,a),Wa.lengthSq()===0&&(Wa.z=1),Wa.normalize(),ls.crossVectors(n,Wa),ls.lengthSq()===0&&(Math.abs(n.z)===1?Wa.x+=1e-4:Wa.z+=1e-4,Wa.normalize(),ls.crossVectors(n,Wa)),ls.normalize(),If.crossVectors(Wa,ls),i[0]=ls.x,i[4]=If.x,i[8]=Wa.x,i[1]=ls.y,i[5]=If.y,i[9]=Wa.y,i[2]=ls.z,i[6]=If.z,i[10]=Wa.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){let n=e.elements,i=a.elements,s=this.elements,r=n[0],o=n[4],l=n[8],u=n[12],c=n[1],h=n[5],d=n[9],p=n[13],g=n[2],_=n[6],m=n[10],f=n[14],v=n[3],y=n[7],x=n[11],L=n[15],w=i[0],T=i[4],R=i[8],C=i[12],M=i[1],I=i[5],N=i[9],G=i[13],X=i[2],q=i[6],H=i[10],j=i[14],F=i[3],ue=i[7],pe=i[11],_e=i[15];return s[0]=r*w+o*M+l*X+u*F,s[4]=r*T+o*I+l*q+u*ue,s[8]=r*R+o*N+l*H+u*pe,s[12]=r*C+o*G+l*j+u*_e,s[1]=c*w+h*M+d*X+p*F,s[5]=c*T+h*I+d*q+p*ue,s[9]=c*R+h*N+d*H+p*pe,s[13]=c*C+h*G+d*j+p*_e,s[2]=g*w+_*M+m*X+f*F,s[6]=g*T+_*I+m*q+f*ue,s[10]=g*R+_*N+m*H+f*pe,s[14]=g*C+_*G+m*j+f*_e,s[3]=v*w+y*M+x*X+L*F,s[7]=v*T+y*I+x*q+L*ue,s[11]=v*R+y*N+x*H+L*pe,s[15]=v*C+y*G+x*j+L*_e,this}multiplyScalar(e){let a=this.elements;return a[0]*=e,a[4]*=e,a[8]*=e,a[12]*=e,a[1]*=e,a[5]*=e,a[9]*=e,a[13]*=e,a[2]*=e,a[6]*=e,a[10]*=e,a[14]*=e,a[3]*=e,a[7]*=e,a[11]*=e,a[15]*=e,this}determinant(){let e=this.elements,a=e[0],n=e[4],i=e[8],s=e[12],r=e[1],o=e[5],l=e[9],u=e[13],c=e[2],h=e[6],d=e[10],p=e[14],g=e[3],_=e[7],m=e[11],f=e[15];return g*(+s*l*h-i*u*h-s*o*d+n*u*d+i*o*p-n*l*p)+_*(+a*l*p-a*u*d+s*r*d-i*r*p+i*u*c-s*l*c)+m*(+a*u*h-a*o*p-s*r*h+n*r*p+s*o*c-n*u*c)+f*(-i*o*c-a*l*h+a*o*d+i*r*h-n*r*d+n*l*c)}transpose(){let e=this.elements,a;return a=e[1],e[1]=e[4],e[4]=a,a=e[2],e[2]=e[8],e[8]=a,a=e[6],e[6]=e[9],e[9]=a,a=e[3],e[3]=e[12],e[12]=a,a=e[7],e[7]=e[13],e[13]=a,a=e[11],e[11]=e[14],e[14]=a,this}setPosition(e,a,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=a,i[14]=n),this}invert(){let e=this.elements,a=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],c=e[8],h=e[9],d=e[10],p=e[11],g=e[12],_=e[13],m=e[14],f=e[15],v=h*m*u-_*d*u+_*l*p-o*m*p-h*l*f+o*d*f,y=g*d*u-c*m*u-g*l*p+r*m*p+c*l*f-r*d*f,x=c*_*u-g*h*u+g*o*p-r*_*p-c*o*f+r*h*f,L=g*h*l-c*_*l-g*o*d+r*_*d+c*o*m-r*h*m,w=a*v+n*y+i*x+s*L;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/w;return e[0]=v*T,e[1]=(_*d*s-h*m*s-_*i*p+n*m*p+h*i*f-n*d*f)*T,e[2]=(o*m*s-_*l*s+_*i*u-n*m*u-o*i*f+n*l*f)*T,e[3]=(h*l*s-o*d*s-h*i*u+n*d*u+o*i*p-n*l*p)*T,e[4]=y*T,e[5]=(c*m*s-g*d*s+g*i*p-a*m*p-c*i*f+a*d*f)*T,e[6]=(g*l*s-r*m*s-g*i*u+a*m*u+r*i*f-a*l*f)*T,e[7]=(r*d*s-c*l*s+c*i*u-a*d*u-r*i*p+a*l*p)*T,e[8]=x*T,e[9]=(g*h*s-c*_*s-g*n*p+a*_*p+c*n*f-a*h*f)*T,e[10]=(r*_*s-g*o*s+g*n*u-a*_*u-r*n*f+a*o*f)*T,e[11]=(c*o*s-r*h*s-c*n*u+a*h*u+r*n*p-a*o*p)*T,e[12]=L*T,e[13]=(c*_*i-g*h*i+g*n*d-a*_*d-c*n*m+a*h*m)*T,e[14]=(g*o*i-r*_*i-g*n*l+a*_*l+r*n*m-a*o*m)*T,e[15]=(r*h*i-c*o*i+c*n*l-a*h*l-r*n*d+a*o*d)*T,this}scale(e){let a=this.elements,n=e.x,i=e.y,s=e.z;return a[0]*=n,a[4]*=i,a[8]*=s,a[1]*=n,a[5]*=i,a[9]*=s,a[2]*=n,a[6]*=i,a[10]*=s,a[3]*=n,a[7]*=i,a[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,a=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(a,n,i))}makeTranslation(e,a,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,a,0,0,1,n,0,0,0,1),this}makeRotationX(e){let a=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,a,-n,0,0,n,a,0,0,0,0,1),this}makeRotationY(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,0,n,0,0,1,0,0,-n,0,a,0,0,0,0,1),this}makeRotationZ(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,-n,0,0,n,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,a){let n=Math.cos(a),i=Math.sin(a),s=1-n,r=e.x,o=e.y,l=e.z,u=s*r,c=s*o;return this.set(u*r+n,u*o-i*l,u*l+i*o,0,u*o+i*l,c*o+n,c*l-i*r,0,u*l-i*o,c*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(e,a,n){return this.set(e,0,0,0,0,a,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,a,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,a,i,1,0,0,0,0,1),this}compose(e,a,n){let i=this.elements,s=a._x,r=a._y,o=a._z,l=a._w,u=s+s,c=r+r,h=o+o,d=s*u,p=s*c,g=s*h,_=r*c,m=r*h,f=o*h,v=l*u,y=l*c,x=l*h,L=n.x,w=n.y,T=n.z;return i[0]=(1-(_+f))*L,i[1]=(p+x)*L,i[2]=(g-y)*L,i[3]=0,i[4]=(p-x)*w,i[5]=(1-(d+f))*w,i[6]=(m+v)*w,i[7]=0,i[8]=(g+y)*T,i[9]=(m-v)*T,i[10]=(1-(d+_))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,a,n){let i=this.elements,s=lo.set(i[0],i[1],i[2]).length(),r=lo.set(i[4],i[5],i[6]).length(),o=lo.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],_n.copy(this);let u=1/s,c=1/r,h=1/o;return _n.elements[0]*=u,_n.elements[1]*=u,_n.elements[2]*=u,_n.elements[4]*=c,_n.elements[5]*=c,_n.elements[6]*=c,_n.elements[8]*=h,_n.elements[9]*=h,_n.elements[10]*=h,a.setFromRotationMatrix(_n),n.x=s,n.y=r,n.z=o,this}makePerspective(e,a,n,i,s,r,o=Mn,l=!1){let u=this.elements,c=2*s/(a-e),h=2*s/(n-i),d=(a+e)/(a-e),p=(n+i)/(n-i),g,_;if(l)g=s/(r-s),_=r*s/(r-s);else if(o===Mn)g=-(r+s)/(r-s),_=-2*r*s/(r-s);else if(o===au)g=-r/(r-s),_=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=h,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=_,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,a,n,i,s,r,o=Mn,l=!1){let u=this.elements,c=2/(a-e),h=2/(n-i),d=-(a+e)/(a-e),p=-(n+i)/(n-i),g,_;if(l)g=1/(r-s),_=r/(r-s);else if(o===Mn)g=-2/(r-s),_=-(r+s)/(r-s);else if(o===au)g=-1/(r-s),_=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=h,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=g,u[14]=_,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let a=this.elements,n=e.elements;for(let i=0;i<16;i++)if(a[i]!==n[i])return!1;return!0}fromArray(e,a=0){for(let n=0;n<16;n++)this.elements[n]=e[n+a];return this}toArray(e=[],a=0){let n=this.elements;return e[a]=n[0],e[a+1]=n[1],e[a+2]=n[2],e[a+3]=n[3],e[a+4]=n[4],e[a+5]=n[5],e[a+6]=n[6],e[a+7]=n[7],e[a+8]=n[8],e[a+9]=n[9],e[a+10]=n[10],e[a+11]=n[11],e[a+12]=n[12],e[a+13]=n[13],e[a+14]=n[14],e[a+15]=n[15],e}},lo=new P,_n=new Ht,qA=new P(0,0,0),WA=new P(1,1,1),ls=new P,If=new P,Wa=new P,dM=new Ht,hM=new bi,Cn=class t{constructor(e=0,a=0,n=0,i=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=a,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,a,n,i=this._order){return this._x=e,this._y=a,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,a=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],l=i[1],u=i[5],c=i[9],h=i[2],d=i[6],p=i[10];switch(a){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-et(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-et(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,a,n){return dM.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dM,a,n)}setFromVector3(e,a=this._order){return this.set(e.x,e.y,e.z,a)}reorder(e){return hM.setFromEuler(this),this.setFromQuaternion(hM,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";su=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},XA=0,pM=new P,uo=new bi,gi=new Ht,Rf=new P,Kl=new P,YA=new P,ZA=new bi,mM=new P(1,0,0),gM=new P(0,1,0),xM=new P(0,0,1),vM={type:"added"},KA={type:"removed"},co={type:"childadded",child:null},Eg={type:"childremoved",child:null},da=class t extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:XA++}),this.uuid=Uo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new P,a=new Cn,n=new bi,i=new P(1,1,1);function s(){n.setFromEuler(a,!1)}function r(){a.setFromQuaternion(n,void 0,!1)}a._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ht},normalMatrix:{value:new Xe}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new su,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,a){this.quaternion.setFromAxisAngle(e,a)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,a){return uo.setFromAxisAngle(e,a),this.quaternion.multiply(uo),this}rotateOnWorldAxis(e,a){return uo.setFromAxisAngle(e,a),this.quaternion.premultiply(uo),this}rotateX(e){return this.rotateOnAxis(mM,e)}rotateY(e){return this.rotateOnAxis(gM,e)}rotateZ(e){return this.rotateOnAxis(xM,e)}translateOnAxis(e,a){return pM.copy(e).applyQuaternion(this.quaternion),this.position.add(pM.multiplyScalar(a)),this}translateX(e){return this.translateOnAxis(mM,e)}translateY(e){return this.translateOnAxis(gM,e)}translateZ(e){return this.translateOnAxis(xM,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,a,n){e.isVector3?Rf.copy(e):Rf.set(e,a,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Kl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(Kl,Rf,this.up):gi.lookAt(Rf,Kl,this.up),this.quaternion.setFromRotationMatrix(gi),i&&(gi.extractRotation(i.matrixWorld),uo.setFromRotationMatrix(gi),this.quaternion.premultiply(uo.invert()))}add(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vM),co.child=e,this.dispatchEvent(co),co.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let a=this.children.indexOf(e);return a!==-1&&(e.parent=null,this.children.splice(a,1),e.dispatchEvent(KA),Eg.child=e,this.dispatchEvent(Eg),Eg.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vM),co.child=e,this.dispatchEvent(co),co.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,a){if(this[e]===a)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,a);if(r!==void 0)return r}}getObjectsByProperty(e,a,n=[]){this[e]===a&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,a,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kl,e,YA),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kl,ZA,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let a=this.matrixWorld.elements;return e.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(e){e(this);let a=this.children;for(let n=0,i=a.length;n<i;n++)a[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let a=this.children;for(let n=0,i=a.length;n<i;n++)a[n].traverseVisible(e)}traverseAncestors(e){let a=this.parent;a!==null&&(e(a),a.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let a=this.children;for(let n=0,i=a.length;n<i;n++)a[n].updateMatrixWorld(e)}updateWorldMatrix(e,a){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let a=e===void 0||typeof e=="string",n={};a&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){let h=l[u];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(a){let o=r(e.geometries),l=r(e.materials),u=r(e.textures),c=r(e.images),h=r(e.shapes),d=r(e.skeletons),p=r(e.animations),g=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),c.length>0&&(n.images=c),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(o){let l=[];for(let u in o){let c=o[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,a=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),a===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};da.DEFAULT_UP=new P(0,1,0);da.DEFAULT_MATRIX_AUTO_UPDATE=!0;da.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Sn=new P,xi=new P,Ig=new P,vi=new P,fo=new P,ho=new P,yM=new P,Rg=new P,Dg=new P,Ug=new P,Pg=new Nt,Bg=new Nt,Og=new Nt,fs=class t{constructor(e=new P,a=new P,n=new P){this.a=e,this.b=a,this.c=n}static getNormal(e,a,n,i){i.subVectors(n,a),Sn.subVectors(e,a),i.cross(Sn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,a,n,i,s){Sn.subVectors(i,a),xi.subVectors(n,a),Ig.subVectors(e,a);let r=Sn.dot(Sn),o=Sn.dot(xi),l=Sn.dot(Ig),u=xi.dot(xi),c=xi.dot(Ig),h=r*u-o*o;if(h===0)return s.set(0,0,0),null;let d=1/h,p=(u*l-o*c)*d,g=(r*c-o*l)*d;return s.set(1-p-g,g,p)}static containsPoint(e,a,n,i){return this.getBarycoord(e,a,n,i,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,a,n,i,s,r,o,l){return this.getBarycoord(e,a,n,i,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,vi.x),l.addScaledVector(r,vi.y),l.addScaledVector(o,vi.z),l)}static getInterpolatedAttribute(e,a,n,i,s,r){return Pg.setScalar(0),Bg.setScalar(0),Og.setScalar(0),Pg.fromBufferAttribute(e,a),Bg.fromBufferAttribute(e,n),Og.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Pg,s.x),r.addScaledVector(Bg,s.y),r.addScaledVector(Og,s.z),r}static isFrontFacing(e,a,n,i){return Sn.subVectors(n,a),xi.subVectors(e,a),Sn.cross(xi).dot(i)<0}set(e,a,n){return this.a.copy(e),this.b.copy(a),this.c.copy(n),this}setFromPointsAndIndices(e,a,n,i){return this.a.copy(e[a]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,a,n,i){return this.a.fromBufferAttribute(e,a),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Sn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Sn.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,a){return t.getBarycoord(e,this.a,this.b,this.c,a)}getInterpolation(e,a,n,i,s){return t.getInterpolation(e,this.a,this.b,this.c,a,n,i,s)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,a){let n=this.a,i=this.b,s=this.c,r,o;fo.subVectors(i,n),ho.subVectors(s,n),Rg.subVectors(e,n);let l=fo.dot(Rg),u=ho.dot(Rg);if(l<=0&&u<=0)return a.copy(n);Dg.subVectors(e,i);let c=fo.dot(Dg),h=ho.dot(Dg);if(c>=0&&h<=c)return a.copy(i);let d=l*h-c*u;if(d<=0&&l>=0&&c<=0)return r=l/(l-c),a.copy(n).addScaledVector(fo,r);Ug.subVectors(e,s);let p=fo.dot(Ug),g=ho.dot(Ug);if(g>=0&&p<=g)return a.copy(s);let _=p*u-l*g;if(_<=0&&u>=0&&g<=0)return o=u/(u-g),a.copy(n).addScaledVector(ho,o);let m=c*g-p*h;if(m<=0&&h-c>=0&&p-g>=0)return yM.subVectors(s,i),o=(h-c)/(h-c+(p-g)),a.copy(i).addScaledVector(yM,o);let f=1/(m+_+d);return r=_*f,o=d*f,a.copy(n).addScaledVector(fo,r).addScaledVector(ho,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_b={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},us={h:0,s:0,l:0},Df={h:0,s:0,l:0};Je=class{constructor(e,a,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,a,n)}set(e,a,n){if(a===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,a,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,a=Ya){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,a),this}setRGB(e,a,n,i=rt.workingColorSpace){return this.r=e,this.g=a,this.b=n,rt.colorSpaceToWorking(this,i),this}setHSL(e,a,n,i=rt.workingColorSpace){if(e=zA(e,1),a=et(a,0,1),n=et(n,0,1),a===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+a):n+a-n*a,r=2*n-s;this.r=Ng(r,s,e+1/3),this.g=Ng(r,s,e),this.b=Ng(r,s,e-1/3)}return rt.colorSpaceToWorking(this,i),this}setStyle(e,a=Ya){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,a);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,a);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,a);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,a);if(r===6)return this.setHex(parseInt(s,16),a);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,a);return this}setColorName(e,a=Ya){let n=_b[e.toLowerCase()];return n!==void 0?this.setHex(n,a):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}copyLinearToSRGB(e){return this.r=xo(e.r),this.g=xo(e.g),this.b=xo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ya){return rt.workingToColorSpace(ca.copy(this),e),Math.round(et(ca.r*255,0,255))*65536+Math.round(et(ca.g*255,0,255))*256+Math.round(et(ca.b*255,0,255))}getHexString(e=Ya){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,a=rt.workingColorSpace){rt.workingToColorSpace(ca.copy(this),a);let n=ca.r,i=ca.g,s=ca.b,r=Math.max(n,i,s),o=Math.min(n,i,s),l,u,c=(o+r)/2;if(o===r)l=0,u=0;else{let h=r-o;switch(u=c<=.5?h/(r+o):h/(2-r-o),r){case n:l=(i-s)/h+(i<s?6:0);break;case i:l=(s-n)/h+2;break;case s:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,a=rt.workingColorSpace){return rt.workingToColorSpace(ca.copy(this),a),e.r=ca.r,e.g=ca.g,e.b=ca.b,e}getStyle(e=Ya){rt.workingToColorSpace(ca.copy(this),e);let a=ca.r,n=ca.g,i=ca.b;return e!==Ya?`color(${e} ${a.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,a,n){return this.getHSL(us),this.setHSL(us.h+e,us.s+a,us.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,a){return this.r=e.r+a.r,this.g=e.g+a.g,this.b=e.b+a.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,a){return this.r+=(e.r-this.r)*a,this.g+=(e.g-this.g)*a,this.b+=(e.b-this.b)*a,this}lerpColors(e,a,n){return this.r=e.r+(a.r-e.r)*n,this.g=e.g+(a.g-e.g)*n,this.b=e.b+(a.b-e.b)*n,this}lerpHSL(e,a){this.getHSL(us),e.getHSL(Df);let n=yg(us.h,Df.h,a),i=yg(us.s,Df.s,a),s=yg(us.l,Df.l,a);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let a=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*a+s[3]*n+s[6]*i,this.g=s[1]*a+s[4]*n+s[7]*i,this.b=s[2]*a+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,a=0){return this.r=e[a],this.g=e[a+1],this.b=e[a+2],this}toArray(e=[],a=0){return e[a]=this.r,e[a+1]=this.g,e[a+2]=this.b,e}fromBufferAttribute(e,a){return this.r=e.getX(a),this.g=e.getY(a),this.b=e.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ca=new Je;Je.NAMES=_b;JA=0,ms=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:JA++}),this.uuid=Uo(),this.name="",this.type="Material",this.blending=Ks,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yf,this.blendDst=Zf,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=Js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ys,this.stencilZFail=Ys,this.stencilZPass=Ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let a in e){let n=e[a];if(n===void 0){console.warn(`THREE.Material: parameter '${a}' has value of undefined.`);continue}let i=this[a];if(i===void 0){console.warn(`THREE.Material: '${a}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[a]=n}}toJSON(e){let a=e===void 0||typeof e=="string";a&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ks&&(n.blending=this.blending),this.side!==Si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Yf&&(n.blendSrc=this.blendSrc),this.blendDst!==Zf&&(n.blendDst=this.blendDst),this.blendEquation!==hs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Js&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zg&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ys&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ys&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ys&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let r=[];for(let o in s){let l=s[o];delete l.metadata,r.push(l)}return r}if(a){let s=i(e.textures),r=i(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let a=e.clippingPlanes,n=null;if(a!==null){let i=a.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=a[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ru=class extends ms{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=lx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Zt=new P,Uf=new xe,jA=0,Za=class{constructor(e,a,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jA++}),this.name="",this.array=e,this.itemSize=a,this.count=e!==void 0?e.length/a:0,this.normalized=n,this.usage=Kg,this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,a,n){e*=this.itemSize,n*=a.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=a.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let a=0,n=this.count;a<n;a++)Uf.fromBufferAttribute(this,a),Uf.applyMatrix3(e),this.setXY(a,Uf.x,Uf.y);else if(this.itemSize===3)for(let a=0,n=this.count;a<n;a++)Zt.fromBufferAttribute(this,a),Zt.applyMatrix3(e),this.setXYZ(a,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let a=0,n=this.count;a<n;a++)Zt.fromBufferAttribute(this,a),Zt.applyMatrix4(e),this.setXYZ(a,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let a=0,n=this.count;a<n;a++)Zt.fromBufferAttribute(this,a),Zt.applyNormalMatrix(e),this.setXYZ(a,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let a=0,n=this.count;a<n;a++)Zt.fromBufferAttribute(this,a),Zt.transformDirection(e),this.setXYZ(a,Zt.x,Zt.y,Zt.z);return this}set(e,a=0){return this.array.set(e,a),this}getComponent(e,a){let n=this.array[e*this.itemSize+a];return this.normalized&&(n=Xl(n,this.array)),n}setComponent(e,a,n){return this.normalized&&(n=Ea(n,this.array)),this.array[e*this.itemSize+a]=n,this}getX(e){let a=this.array[e*this.itemSize];return this.normalized&&(a=Xl(a,this.array)),a}setX(e,a){return this.normalized&&(a=Ea(a,this.array)),this.array[e*this.itemSize]=a,this}getY(e){let a=this.array[e*this.itemSize+1];return this.normalized&&(a=Xl(a,this.array)),a}setY(e,a){return this.normalized&&(a=Ea(a,this.array)),this.array[e*this.itemSize+1]=a,this}getZ(e){let a=this.array[e*this.itemSize+2];return this.normalized&&(a=Xl(a,this.array)),a}setZ(e,a){return this.normalized&&(a=Ea(a,this.array)),this.array[e*this.itemSize+2]=a,this}getW(e){let a=this.array[e*this.itemSize+3];return this.normalized&&(a=Xl(a,this.array)),a}setW(e,a){return this.normalized&&(a=Ea(a,this.array)),this.array[e*this.itemSize+3]=a,this}setXY(e,a,n){return e*=this.itemSize,this.normalized&&(a=Ea(a,this.array),n=Ea(n,this.array)),this.array[e+0]=a,this.array[e+1]=n,this}setXYZ(e,a,n,i){return e*=this.itemSize,this.normalized&&(a=Ea(a,this.array),n=Ea(n,this.array),i=Ea(i,this.array)),this.array[e+0]=a,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,a,n,i,s){return e*=this.itemSize,this.normalized&&(a=Ea(a,this.array),n=Ea(n,this.array),i=Ea(i,this.array),s=Ea(s,this.array)),this.array[e+0]=a,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Kg&&(e.usage=this.usage),e}},ou=class extends Za{constructor(e,a,n){super(new Uint16Array(e),a,n)}},lu=class extends Za{constructor(e,a,n){super(new Uint32Array(e),a,n)}},Ia=class extends Za{constructor(e,a,n){super(new Float32Array(e),a,n)}},QA=0,dn=new Ht,Fg=new da,po=new P,Xa=new ps,Jl=new ps,aa=new P,Ci=class t extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:QA++}),this.uuid=Uo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sx(e)?lu:ou)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,a){return this.attributes[e]=a,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,a,n=0){this.groups.push({start:e,count:a,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,a){this.drawRange.start=e,this.drawRange.count=a}applyMatrix4(e){let a=this.attributes.position;a!==void 0&&(a.applyMatrix4(e),a.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Xe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,a,n){return dn.makeTranslation(e,a,n),this.applyMatrix4(dn),this}scale(e,a,n){return dn.makeScale(e,a,n),this.applyMatrix4(dn),this}lookAt(e){return Fg.lookAt(e),Fg.updateMatrix(),this.applyMatrix4(Fg.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(po).negate(),this.translate(po.x,po.y,po.z),this}setFromPoints(e){let a=this.getAttribute("position");if(a===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ia(n,3))}else{let n=Math.min(e.length,a.count);for(let i=0;i<n;i++){let s=e[i];a.setXYZ(i,s.x,s.y,s.z||0)}e.length>a.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ps);let e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),a)for(let n=0,i=a.length;n<i;n++){let s=a[n];Xa.setFromBufferAttribute(s),this.morphTargetsRelative?(aa.addVectors(this.boundingBox.min,Xa.min),this.boundingBox.expandByPoint(aa),aa.addVectors(this.boundingBox.max,Xa.max),this.boundingBox.expandByPoint(aa)):(this.boundingBox.expandByPoint(Xa.min),this.boundingBox.expandByPoint(Xa.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new So);let e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(Xa.setFromBufferAttribute(e),a)for(let s=0,r=a.length;s<r;s++){let o=a[s];Jl.setFromBufferAttribute(o),this.morphTargetsRelative?(aa.addVectors(Xa.min,Jl.min),Xa.expandByPoint(aa),aa.addVectors(Xa.max,Jl.max),Xa.expandByPoint(aa)):(Xa.expandByPoint(Jl.min),Xa.expandByPoint(Jl.max))}Xa.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)aa.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(aa));if(a)for(let s=0,r=a.length;s<r;s++){let o=a[s],l=this.morphTargetsRelative;for(let u=0,c=o.count;u<c;u++)aa.fromBufferAttribute(o,u),l&&(po.fromBufferAttribute(e,u),aa.add(po)),i=Math.max(i,n.distanceToSquared(aa))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,a=this.attributes;if(e===null||a.position===void 0||a.normal===void 0||a.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=a.position,i=a.normal,s=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Za(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new P,l[R]=new P;let u=new P,c=new P,h=new P,d=new xe,p=new xe,g=new xe,_=new P,m=new P;function f(R,C,M){u.fromBufferAttribute(n,R),c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,M),d.fromBufferAttribute(s,R),p.fromBufferAttribute(s,C),g.fromBufferAttribute(s,M),c.sub(u),h.sub(u),p.sub(d),g.sub(d);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(_.copy(c).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(I),m.copy(h).multiplyScalar(p.x).addScaledVector(c,-g.x).multiplyScalar(I),o[R].add(_),o[C].add(_),o[M].add(_),l[R].add(m),l[C].add(m),l[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let R=0,C=v.length;R<C;++R){let M=v[R],I=M.start,N=M.count;for(let G=I,X=I+N;G<X;G+=3)f(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let y=new P,x=new P,L=new P,w=new P;function T(R){L.fromBufferAttribute(i,R),w.copy(L);let C=o[R];y.copy(C),y.sub(L.multiplyScalar(L.dot(C))).normalize(),x.crossVectors(w,C);let I=x.dot(l[R])<0?-1:1;r.setXYZW(R,y.x,y.y,y.z,I)}for(let R=0,C=v.length;R<C;++R){let M=v[R],I=M.start,N=M.count;for(let G=I,X=I+N;G<X;G+=3)T(e.getX(G+0)),T(e.getX(G+1)),T(e.getX(G+2))}}computeVertexNormals(){let e=this.index,a=this.getAttribute("position");if(a!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Za(new Float32Array(a.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new P,s=new P,r=new P,o=new P,l=new P,u=new P,c=new P,h=new P;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(a,g),s.fromBufferAttribute(a,_),r.fromBufferAttribute(a,m),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),u.fromBufferAttribute(n,m),o.add(c),l.add(c),u.add(c),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,u.x,u.y,u.z)}else for(let d=0,p=a.count;d<p;d+=3)i.fromBufferAttribute(a,d+0),s.fromBufferAttribute(a,d+1),r.fromBufferAttribute(a,d+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let a=0,n=e.count;a<n;a++)aa.fromBufferAttribute(e,a),aa.normalize(),e.setXYZ(a,aa.x,aa.y,aa.z)}toNonIndexed(){function e(o,l){let u=o.array,c=o.itemSize,h=o.normalized,d=new u.constructor(l.length*c),p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*c;for(let f=0;f<c;f++)d[g++]=u[p++]}return new Za(d,c,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let a=new t,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],u=e(l,n);a.setAttribute(o,u)}let s=this.morphAttributes;for(let o in s){let l=[],u=s[o];for(let c=0,h=u.length;c<h;c++){let d=u[c],p=e(d,n);l.push(p)}a.morphAttributes[o]=l}a.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let u=r[o];a.addGroup(u.start,u.count,u.materialIndex)}return a}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let a=this.index;a!==null&&(e.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});let n=this.attributes;for(let l in n){let u=n[l];e.data.attributes[l]=u.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],c=[];for(let h=0,d=u.length;h<d;h++){let p=u[h];c.push(p.toJSON(e.data))}c.length>0&&(i[l]=c,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let a={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let u in i){let c=i[u];this.setAttribute(u,c.clone(a))}let s=e.morphAttributes;for(let u in s){let c=[],h=s[u];for(let d=0,p=h.length;d<p;d++)c.push(h[d].clone(a));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let u=0,c=r.length;u<c;u++){let h=r[u];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_M=new Ht,Ws=new ad,Pf=new So,SM=new P,Bf=new P,Of=new P,Nf=new P,zg=new P,Ff=new P,MM=new P,zf=new P,Ra=class extends da{constructor(e=new Ci,a=new ru){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,a){return super.copy(e,a),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let a=this.geometry.morphAttributes,n=Object.keys(a);if(n.length>0){let i=a[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,a){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;a.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){Ff.set(0,0,0);for(let l=0,u=s.length;l<u;l++){let c=o[l],h=s[l];c!==0&&(zg.fromBufferAttribute(h,e),r?Ff.addScaledVector(zg,c):Ff.addScaledVector(zg.sub(a),c))}a.add(Ff)}return a}raycast(e,a){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pf.copy(n.boundingSphere),Pf.applyMatrix4(s),Ws.copy(e.ray).recast(e.near),!(Pf.containsPoint(Ws.origin)===!1&&(Ws.intersectSphere(Pf,SM)===null||Ws.origin.distanceToSquared(SM)>(e.far-e.near)**2))&&(_M.copy(s).invert(),Ws.copy(e.ray).applyMatrix4(_M),!(n.boundingBox!==null&&Ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,a,Ws)))}_computeIntersections(e,a,n){let i,s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,_=d.length;g<_;g++){let m=d[g],f=r[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=v,L=y;x<L;x+=3){let w=o.getX(x),T=o.getX(x+1),R=o.getX(x+2);i=kf(this,f,e,n,u,c,h,w,T,R),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,a.push(i))}}else{let g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let v=o.getX(m),y=o.getX(m+1),x=o.getX(m+2);i=kf(this,r,e,n,u,c,h,v,y,x),i&&(i.faceIndex=Math.floor(m/3),a.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,_=d.length;g<_;g++){let m=d[g],f=r[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=v,L=y;x<L;x+=3){let w=x,T=x+1,R=x+2;i=kf(this,f,e,n,u,c,h,w,T,R),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,a.push(i))}}else{let g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let v=m,y=m+1,x=m+2;i=kf(this,r,e,n,u,c,h,v,y,x),i&&(i.faceIndex=Math.floor(m/3),a.push(i))}}}};Mo=class t extends Ci{constructor(e=1,a=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:a,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let l=[],u=[],c=[],h=[],d=0,p=0;g("z","y","x",-1,-1,n,a,e,r,s,0),g("z","y","x",1,-1,n,a,-e,r,s,1),g("x","z","y",1,1,e,n,a,i,r,2),g("x","z","y",1,-1,e,n,-a,i,r,3),g("x","y","z",1,-1,e,a,n,i,s,4),g("x","y","z",-1,-1,e,a,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Ia(u,3)),this.setAttribute("normal",new Ia(c,3)),this.setAttribute("uv",new Ia(h,2));function g(_,m,f,v,y,x,L,w,T,R,C){let M=x/T,I=L/R,N=x/2,G=L/2,X=w/2,q=T+1,H=R+1,j=0,F=0,ue=new P;for(let pe=0;pe<H;pe++){let _e=pe*I-G;for(let ke=0;ke<q;ke++){let je=ke*M-N;ue[_]=je*v,ue[m]=_e*y,ue[f]=X,u.push(ue.x,ue.y,ue.z),ue[_]=0,ue[m]=0,ue[f]=w>0?1:-1,c.push(ue.x,ue.y,ue.z),h.push(ke/T),h.push(1-pe/R),j+=1}}for(let pe=0;pe<R;pe++)for(let _e=0;_e<T;_e++){let ke=d+_e+q*pe,je=d+_e+q*(pe+1),ft=d+(_e+1)+q*(pe+1),st=d+(_e+1)+q*pe;l.push(ke,je,st),l.push(je,ft,st),F+=6}o.addGroup(p,F,C),p+=F,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Sb={clone:nr,merge:ha},tT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,aT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ln=class extends ms{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tT,this.fragmentShader=aT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=nr(e.uniforms),this.uniformsGroups=eT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let a=super.toJSON(e);a.glslVersion=this.glslVersion,a.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?a.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?a.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?a.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?a.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?a.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?a.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?a.uniforms[i]={type:"m4",value:r.toArray()}:a.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(a.extensions=n),a}},uu=class extends da{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=Mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,a){return super.copy(e,a),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,a){super.updateWorldMatrix(e,a),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},cs=new P,bM=new xe,CM=new xe,fa=class extends uu{constructor(e=50,a=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let a=.5*this.getFilmHeight()/e;this.fov=Qf*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vg*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qf*2*Math.atan(Math.tan(vg*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,a,n){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(cs.x,cs.y).multiplyScalar(-e/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cs.x,cs.y).multiplyScalar(-e/cs.z)}getViewSize(e,a){return this.getViewBounds(e,bM,CM),a.subVectors(CM,bM)}setViewOffset(e,a,n,i,s,r){this.aspect=e/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,a=e*Math.tan(vg*.5*this.fov)/this.zoom,n=2*a,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,u=r.fullHeight;s+=r.offsetX*i/l,a-=r.offsetY*n/u,i*=r.width/l,n*=r.height/u}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,a,a-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let a=super.toJSON(e);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}},mo=-90,go=1,nd=class extends da{constructor(e,a,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new fa(mo,go,e,a);i.layers=this.layers,this.add(i);let s=new fa(mo,go,e,a);s.layers=this.layers,this.add(s);let r=new fa(mo,go,e,a);r.layers=this.layers,this.add(r);let o=new fa(mo,go,e,a);o.layers=this.layers,this.add(o);let l=new fa(mo,go,e,a);l.layers=this.layers,this.add(l);let u=new fa(mo,go,e,a);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,a=this.children.concat(),[n,i,s,r,o,l]=a;for(let u of a)this.remove(u);if(e===Mn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===au)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of a)this.add(u),u.updateMatrixWorld()}update(e,a){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,l,u,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(a,s),e.setRenderTarget(n,1,i),e.render(a,r),e.setRenderTarget(n,2,i),e.render(a,o),e.setRenderTarget(n,3,i),e.render(a,l),e.setRenderTarget(n,4,i),e.render(a,u),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(a,c),e.setRenderTarget(h,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},cu=class extends Ka{constructor(e=[],a=tr,n,i,s,r,o,l,u,c){super(e,a,n,i,s,r,o,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},id=class extends zn{constructor(e=1,a={}){super(e,e,a),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new cu(i),this._setTextureOptions(a),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Mo(5,5,5),s=new Ln({name:"CubemapFromEquirect",uniforms:nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ya,blending:Ai});s.uniforms.tEquirect.value=a;let r=new Ra(i,s),o=a.minFilter;return a.minFilter===vs&&(a.minFilter=bn),new nd(1,10,this).update(e,r),a.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,a=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(a,n,i);e.setRenderTarget(s)}},yi=class extends da{constructor(){super(),this.isGroup=!0,this.type="Group"}},nT={type:"move"},bo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let a=this._hand;if(a)for(let n of e.hand.values())this._getHandJoint(a,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,a,n){let i=null,s=null,r=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&a.session.visibilityState!=="visible-blurred"){if(u&&e.hand){r=!0;for(let _ of e.hand.values()){let m=a.getJointPose(_,n),f=this._getHandJoint(u,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let c=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],d=c.position.distanceTo(h.position),p=.02,g=.005;u.inputState.pinching&&d>p+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=p-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=a.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=a.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(nT)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(e,a){if(e.joints[a.jointName]===void 0){let n=new yi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[a.jointName]=n,e.add(n)}return e.joints[a.jointName]}},fu=class extends da{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,a){return super.copy(e,a),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let a=super.toJSON(e);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(a.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(a.object.backgroundIntensity=this.backgroundIntensity),a.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(a.object.environmentIntensity=this.environmentIntensity),a.object.environmentRotation=this.environmentRotation.toArray(),a}},kg=new P,iT=new P,sT=new Xe,Fn=class{constructor(e=new P(1,0,0),a=0){this.isPlane=!0,this.normal=e,this.constant=a}set(e,a){return this.normal.copy(e),this.constant=a,this}setComponents(e,a,n,i){return this.normal.set(e,a,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,a){return this.normal.copy(e),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(e,a,n){let i=kg.subVectors(n,a).cross(iT.subVectors(e,a)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,a){return a.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,a){let n=e.delta(kg),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?a.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:a.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let a=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return a<0&&n>0||n<0&&a>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,a){let n=a||sT.getNormalMatrix(e),i=this.coplanarPoint(kg).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xs=new So,rT=new xe(.5,.5),Hf=new P,Co=class{constructor(e=new Fn,a=new Fn,n=new Fn,i=new Fn,s=new Fn,r=new Fn){this.planes=[e,a,n,i,s,r]}set(e,a,n,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(a),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let a=this.planes;for(let n=0;n<6;n++)a[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,a=Mn,n=!1){let i=this.planes,s=e.elements,r=s[0],o=s[1],l=s[2],u=s[3],c=s[4],h=s[5],d=s[6],p=s[7],g=s[8],_=s[9],m=s[10],f=s[11],v=s[12],y=s[13],x=s[14],L=s[15];if(i[0].setComponents(u-r,p-c,f-g,L-v).normalize(),i[1].setComponents(u+r,p+c,f+g,L+v).normalize(),i[2].setComponents(u+o,p+h,f+_,L+y).normalize(),i[3].setComponents(u-o,p-h,f-_,L-y).normalize(),n)i[4].setComponents(l,d,m,x).normalize(),i[5].setComponents(u-l,p-d,f-m,L-x).normalize();else if(i[4].setComponents(u-l,p-d,f-m,L-x).normalize(),a===Mn)i[5].setComponents(u+l,p+d,f+m,L+x).normalize();else if(a===au)i[5].setComponents(l,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let a=e.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),Xs.copy(a.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(e){Xs.center.set(0,0,0);let a=rT.distanceTo(e.center);return Xs.radius=.7071067811865476+a,Xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(e){let a=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(a[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let a=this.planes;for(let n=0;n<6;n++){let i=a[n];if(Hf.x=i.normal.x>0?e.max.x:e.min.x,Hf.y=i.normal.y>0?e.max.y:e.min.y,Hf.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Hf)<0)return!1}return!0}containsPoint(e){let a=this.planes;for(let n=0;n<6;n++)if(a[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},du=class extends Ka{constructor(e,a,n=ys,i,s,r,o=hn,l=hn,u,c=vo,h=1){if(c!==vo&&c!==Do)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:a,depth:h};super(d,i,s,r,o,l,c,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _o(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let a=super.toJSON(e);return this.compareFunction!==null&&(a.compareFunction=this.compareFunction),a}},hu=class extends Ka{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ja=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,a){let n=this.getUtoTmapping(e);return this.getPoint(n,a)}getPoints(e=5){let a=[];for(let n=0;n<=e;n++)a.push(this.getPoint(n/e));return a}getSpacedPoints(e=5){let a=[];for(let n=0;n<=e;n++)a.push(this.getPointAt(n/e));return a}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let a=[],n,i=this.getPoint(0),s=0;a.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),a.push(s),i=n;return this.cacheArcLengths=a,a}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,a=null){let n=this.getLengths(),i=0,s=n.length,r;a?r=a:r=e*n[s-1];let o=0,l=s-1,u;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),u=n[i]-r,u<0)o=i+1;else if(u>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(s-1);let c=n[i],d=n[i+1]-c,p=(r-c)/d;return(i+p)/(s-1)}getTangent(e,a){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let r=this.getPoint(i),o=this.getPoint(s),l=a||(r.isVector2?new xe:new P);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,a){let n=this.getUtoTmapping(e);return this.getTangent(n,a)}computeFrenetFrames(e,a=!1){let n=new P,i=[],s=[],r=[],o=new P,l=new Ht;for(let p=0;p<=e;p++){let g=p/e;i[p]=this.getTangentAt(g,new P)}s[0]=new P,r[0]=new P;let u=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);c<=u&&(u=c,n.set(1,0,0)),h<=u&&(u=h,n.set(0,1,0)),d<=u&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),r[p]=r[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(et(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,g))}r[p].crossVectors(i[p],s[p])}if(a===!0){let p=Math.acos(et(s[0].dot(s[e]),-1,1));p/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],p*g)),r[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Lo=class extends Ja{constructor(e=0,a=0,n=1,i=1,s=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=a,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(e,a=new xe){let n=a,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,p=u-this.aY;l=d*c-p*h+this.aX,u=d*h+p*c+this.aY}return n.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},sd=class extends Lo{constructor(e,a,n,i,s,r){super(e,a,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};Vf=new P,Hg=new bx,Vg=new bx,Gg=new bx,rd=class extends Ja{constructor(e=[],a=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=a,this.curveType=n,this.tension=i}getPoint(e,a=new P){let n=a,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let u,c;this.closed||o>0?u=i[(o-1)%s]:(Vf.subVectors(i[0],i[1]).add(i[0]),u=Vf);let h=i[o%s],d=i[(o+1)%s];if(this.closed||o+2<s?c=i[(o+2)%s]:(Vf.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=Vf),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(u.distanceToSquared(h),p),_=Math.pow(h.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(c),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Hg.initNonuniformCatmullRom(u.x,h.x,d.x,c.x,g,_,m),Vg.initNonuniformCatmullRom(u.y,h.y,d.y,c.y,g,_,m),Gg.initNonuniformCatmullRom(u.z,h.z,d.z,c.z,g,_,m)}else this.curveType==="catmullrom"&&(Hg.initCatmullRom(u.x,h.x,d.x,c.x,this.tension),Vg.initCatmullRom(u.y,h.y,d.y,c.y,this.tension),Gg.initCatmullRom(u.z,h.z,d.z,c.z,this.tension));return n.set(Hg.calc(l),Vg.calc(l),Gg.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let a=0,n=e.points.length;a<n;a++){let i=e.points[a];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let a=0,n=this.points.length;a<n;a++){let i=this.points[a];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let a=0,n=e.points.length;a<n;a++){let i=e.points[a];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};pu=class extends Ja{constructor(e=new xe,a=new xe,n=new xe,i=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=a,this.v2=n,this.v3=i}getPoint(e,a=new xe){let n=a,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set($l(e,i.x,s.x,r.x,o.x),$l(e,i.y,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},od=class extends Ja{constructor(e=new P,a=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=a,this.v2=n,this.v3=i}getPoint(e,a=new P){let n=a,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set($l(e,i.x,s.x,r.x,o.x),$l(e,i.y,s.y,r.y,o.y),$l(e,i.z,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mu=class extends Ja{constructor(e=new xe,a=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=a}getPoint(e,a=new xe){let n=a;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,a){return this.getPoint(e,a)}getTangent(e,a=new xe){return a.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,a){return this.getTangent(e,a)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ld=class extends Ja{constructor(e=new P,a=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=a}getPoint(e,a=new P){let n=a;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,a){return this.getPoint(e,a)}getTangent(e,a=new P){return a.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,a){return this.getTangent(e,a)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gu=class extends Ja{constructor(e=new xe,a=new xe,n=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=a,this.v2=n}getPoint(e,a=new xe){let n=a,i=this.v0,s=this.v1,r=this.v2;return n.set(Ql(e,i.x,s.x,r.x),Ql(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ud=class extends Ja{constructor(e=new P,a=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=a,this.v2=n}getPoint(e,a=new P){let n=a,i=this.v0,s=this.v1,r=this.v2;return n.set(Ql(e,i.x,s.x,r.x),Ql(e,i.y,s.y,r.y),Ql(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xu=class extends Ja{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,a=new xe){let n=a,i=this.points,s=(i.length-1)*e,r=Math.floor(s),o=s-r,l=i[r===0?r:r-1],u=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(LM(o,l.x,u.x,c.x,h.x),LM(o,l.y,u.y,c.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let a=0,n=e.points.length;a<n;a++){let i=e.points[a];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let a=0,n=this.points.length;a<n;a++){let i=this.points[a];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let a=0,n=e.points.length;a<n;a++){let i=e.points[a];this.points.push(new xe().fromArray(i))}return this}},Jg=Object.freeze({__proto__:null,ArcCurve:sd,CatmullRomCurve3:rd,CubicBezierCurve:pu,CubicBezierCurve3:od,EllipseCurve:Lo,LineCurve:mu,LineCurve3:ld,QuadraticBezierCurve:gu,QuadraticBezierCurve3:ud,SplineCurve:xu}),cd=class extends Ja{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),a=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(a)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jg[n](a,e))}return this}getPoint(e,a){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let r=i[s]-n,o=this.curves[s],l=o.getLength(),u=l===0?0:1-r/l;return o.getPointAt(u,a)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],a=0;for(let n=0,i=this.curves.length;n<i;n++)a+=this.curves[n].getLength(),e.push(a);return this.cacheLengths=e,e}getSpacedPoints(e=40){let a=[];for(let n=0;n<=e;n++)a.push(this.getPoint(n/e));return this.autoClose&&a.push(a[0]),a}getPoints(e=12){let a=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(o);for(let u=0;u<l.length;u++){let c=l[u];n&&n.equals(c)||(a.push(c),n=c)}}return this.autoClose&&a.length>1&&!a[a.length-1].equals(a[0])&&a.push(a[0]),a}copy(e){super.copy(e),this.curves=[];for(let a=0,n=e.curves.length;a<n;a++){let i=e.curves[a];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let a=0,n=this.curves.length;a<n;a++){let i=this.curves[a];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let a=0,n=e.curves.length;a<n;a++){let i=e.curves[a];this.curves.push(new Jg[i.type]().fromJSON(i))}return this}},Qs=class extends cd{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let a=1,n=e.length;a<n;a++)this.lineTo(e[a].x,e[a].y);return this}moveTo(e,a){return this.currentPoint.set(e,a),this}lineTo(e,a){let n=new mu(this.currentPoint.clone(),new xe(e,a));return this.curves.push(n),this.currentPoint.set(e,a),this}quadraticCurveTo(e,a,n,i){let s=new gu(this.currentPoint.clone(),new xe(e,a),new xe(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,a,n,i,s,r){let o=new pu(this.currentPoint.clone(),new xe(e,a),new xe(n,i),new xe(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(e){let a=[this.currentPoint.clone()].concat(e),n=new xu(a);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,a,n,i,s,r){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,a+l,n,i,s,r),this}absarc(e,a,n,i,s,r){return this.absellipse(e,a,n,n,i,s,r),this}ellipse(e,a,n,i,s,r,o,l){let u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,a+c,n,i,s,r,o,l),this}absellipse(e,a,n,i,s,r,o,l){let u=new Lo(e,a,n,i,s,r,o,l);if(this.curves.length>0){let h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);let c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Li=class extends Qs{constructor(e){super(e),this.uuid=Uo(),this.type="Shape",this.holes=[]}getPointsHoles(e){let a=[];for(let n=0,i=this.holes.length;n<i;n++)a[n]=this.holes[n].getPoints(e);return a}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let a=0,n=e.holes.length;a<n;a++){let i=e.holes[a];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let a=0,n=this.holes.length;a<n;a++){let i=this.holes[a];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let a=0,n=e.holes.length;a<n;a++){let i=e.holes[a];this.holes.push(new Qs().fromJSON(i))}return this}};$g=class{static triangulate(e,a,n=2){return pT(e,a,n)}},Zs=class t{static area(e){let a=e.length,n=0;for(let i=a-1,s=0;s<a;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return t.area(e)<0}static triangulateShape(e,a){let n=[],i=[],s=[];TM(e),wM(n,e);let r=e.length;a.forEach(TM);for(let l=0;l<a.length;l++)i.push(r),r+=a[l].length,wM(n,a[l]);let o=$g.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};Su=class t extends Ci{constructor(e=new Li([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),a={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:a},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,l=e.length;o<l;o++){let u=e[o];r(u)}this.setAttribute("position",new Ia(i,3)),this.setAttribute("uv",new Ia(s,2)),this.computeVertexNormals();function r(o){let l=[],u=a.curveSegments!==void 0?a.curveSegments:12,c=a.steps!==void 0?a.steps:1,h=a.depth!==void 0?a.depth:1,d=a.bevelEnabled!==void 0?a.bevelEnabled:!0,p=a.bevelThickness!==void 0?a.bevelThickness:.2,g=a.bevelSize!==void 0?a.bevelSize:p-.1,_=a.bevelOffset!==void 0?a.bevelOffset:0,m=a.bevelSegments!==void 0?a.bevelSegments:3,f=a.extrudePath,v=a.UVGenerator!==void 0?a.UVGenerator:RT,y,x=!1,L,w,T,R;f&&(y=f.getSpacedPoints(c),x=!0,d=!1,L=f.computeFrenetFrames(c,!1),w=new P,T=new P,R=new P),d||(m=0,p=0,g=0,_=0);let C=o.extractPoints(u),M=C.shape,I=C.holes;if(!Zs.isClockWise(M)){M=M.reverse();for(let ae=0,Q=I.length;ae<Q;ae++){let J=I[ae];Zs.isClockWise(J)&&(I[ae]=J.reverse())}}function G(ae){let J=10000000000000001e-36,K=ae[0];for(let fe=1;fe<=ae.length;fe++){let ie=fe%ae.length,de=ae[ie],Ve=de.x-K.x,He=de.y-K.y,A=Ve*Ve+He*He,S=Math.max(Math.abs(de.x),Math.abs(de.y),Math.abs(K.x),Math.abs(K.y)),O=J*S*S;if(A<=O){ae.splice(ie,1),fe--;continue}K=de}}G(M),I.forEach(G);let X=I.length,q=M;for(let ae=0;ae<X;ae++){let Q=I[ae];M=M.concat(Q)}function H(ae,Q,J){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(Q,J)}let j=M.length;function F(ae,Q,J){let K,fe,ie,de=ae.x-Q.x,Ve=ae.y-Q.y,He=J.x-ae.x,A=J.y-ae.y,S=de*de+Ve*Ve,O=de*A-Ve*He;if(Math.abs(O)>Number.EPSILON){let V=Math.sqrt(S),te=Math.sqrt(He*He+A*A),W=Q.x-Ve/V,Ee=Q.y+de/V,ce=J.x-A/te,Ae=J.y+He/te,Te=((ce-W)*A-(Ae-Ee)*He)/(de*A-Ve*He);K=W+de*Te-ae.x,fe=Ee+Ve*Te-ae.y;let se=K*K+fe*fe;if(se<=2)return new xe(K,fe);ie=Math.sqrt(se/2)}else{let V=!1;de>Number.EPSILON?He>Number.EPSILON&&(V=!0):de<-Number.EPSILON?He<-Number.EPSILON&&(V=!0):Math.sign(Ve)===Math.sign(A)&&(V=!0),V?(K=-Ve,fe=de,ie=Math.sqrt(S)):(K=de,fe=Ve,ie=Math.sqrt(S/2))}return new xe(K/ie,fe/ie)}let ue=[];for(let ae=0,Q=q.length,J=Q-1,K=ae+1;ae<Q;ae++,J++,K++)J===Q&&(J=0),K===Q&&(K=0),ue[ae]=F(q[ae],q[J],q[K]);let pe=[],_e,ke=ue.concat();for(let ae=0,Q=X;ae<Q;ae++){let J=I[ae];_e=[];for(let K=0,fe=J.length,ie=fe-1,de=K+1;K<fe;K++,ie++,de++)ie===fe&&(ie=0),de===fe&&(de=0),_e[K]=F(J[K],J[ie],J[de]);pe.push(_e),ke=ke.concat(_e)}let je;if(m===0)je=Zs.triangulateShape(q,I);else{let ae=[],Q=[];for(let J=0;J<m;J++){let K=J/m,fe=p*Math.cos(K*Math.PI/2),ie=g*Math.sin(K*Math.PI/2)+_;for(let de=0,Ve=q.length;de<Ve;de++){let He=H(q[de],ue[de],ie);Re(He.x,He.y,-fe),K===0&&ae.push(He)}for(let de=0,Ve=X;de<Ve;de++){let He=I[de];_e=pe[de];let A=[];for(let S=0,O=He.length;S<O;S++){let V=H(He[S],_e[S],ie);Re(V.x,V.y,-fe),K===0&&A.push(V)}K===0&&Q.push(A)}}je=Zs.triangulateShape(ae,Q)}let ft=je.length,st=g+_;for(let ae=0;ae<j;ae++){let Q=d?H(M[ae],ke[ae],st):M[ae];x?(T.copy(L.normals[0]).multiplyScalar(Q.x),w.copy(L.binormals[0]).multiplyScalar(Q.y),R.copy(y[0]).add(T).add(w),Re(R.x,R.y,R.z)):Re(Q.x,Q.y,0)}for(let ae=1;ae<=c;ae++)for(let Q=0;Q<j;Q++){let J=d?H(M[Q],ke[Q],st):M[Q];x?(T.copy(L.normals[ae]).multiplyScalar(J.x),w.copy(L.binormals[ae]).multiplyScalar(J.y),R.copy(y[ae]).add(T).add(w),Re(R.x,R.y,R.z)):Re(J.x,J.y,h/c*ae)}for(let ae=m-1;ae>=0;ae--){let Q=ae/m,J=p*Math.cos(Q*Math.PI/2),K=g*Math.sin(Q*Math.PI/2)+_;for(let fe=0,ie=q.length;fe<ie;fe++){let de=H(q[fe],ue[fe],K);Re(de.x,de.y,h+J)}for(let fe=0,ie=I.length;fe<ie;fe++){let de=I[fe];_e=pe[fe];for(let Ve=0,He=de.length;Ve<He;Ve++){let A=H(de[Ve],_e[Ve],K);x?Re(A.x,A.y+y[c-1].y,y[c-1].x+J):Re(A.x,A.y,h+J)}}}Z(),ne();function Z(){let ae=i.length/3;if(d){let Q=0,J=j*Q;for(let K=0;K<ft;K++){let fe=je[K];Le(fe[2]+J,fe[1]+J,fe[0]+J)}Q=c+m*2,J=j*Q;for(let K=0;K<ft;K++){let fe=je[K];Le(fe[0]+J,fe[1]+J,fe[2]+J)}}else{for(let Q=0;Q<ft;Q++){let J=je[Q];Le(J[2],J[1],J[0])}for(let Q=0;Q<ft;Q++){let J=je[Q];Le(J[0]+j*c,J[1]+j*c,J[2]+j*c)}}n.addGroup(ae,i.length/3-ae,0)}function ne(){let ae=i.length/3,Q=0;Me(q,Q),Q+=q.length;for(let J=0,K=I.length;J<K;J++){let fe=I[J];Me(fe,Q),Q+=fe.length}n.addGroup(ae,i.length/3-ae,1)}function Me(ae,Q){let J=ae.length;for(;--J>=0;){let K=J,fe=J-1;fe<0&&(fe=ae.length-1);for(let ie=0,de=c+m*2;ie<de;ie++){let Ve=j*ie,He=j*(ie+1),A=Q+K+Ve,S=Q+fe+Ve,O=Q+fe+He,V=Q+K+He;tt(A,S,O,V)}}}function Re(ae,Q,J){l.push(ae),l.push(Q),l.push(J)}function Le(ae,Q,J){Mt(ae),Mt(Q),Mt(J);let K=i.length/3,fe=v.generateTopUV(n,i,K-3,K-2,K-1);E(fe[0]),E(fe[1]),E(fe[2])}function tt(ae,Q,J,K){Mt(ae),Mt(Q),Mt(K),Mt(Q),Mt(J),Mt(K);let fe=i.length/3,ie=v.generateSideWallUV(n,i,fe-6,fe-3,fe-2,fe-1);E(ie[0]),E(ie[1]),E(ie[3]),E(ie[1]),E(ie[2]),E(ie[3])}function Mt(ae){i.push(l[ae*3+0]),i.push(l[ae*3+1]),i.push(l[ae*3+2])}function E(ae){s.push(ae.x),s.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),a=this.parameters.shapes,n=this.parameters.options;return DT(a,n,e)}static fromJSON(e,a){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=a[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Jg[i.type]().fromJSON(i)),new t(n,e.options)}},RT={generateTopUV:function(t,e,a,n,i){let s=e[a*3],r=e[a*3+1],o=e[n*3],l=e[n*3+1],u=e[i*3],c=e[i*3+1];return[new xe(s,r),new xe(o,l),new xe(u,c)]},generateSideWallUV:function(t,e,a,n,i,s){let r=e[a*3],o=e[a*3+1],l=e[a*3+2],u=e[n*3],c=e[n*3+1],h=e[n*3+2],d=e[i*3],p=e[i*3+1],g=e[i*3+2],_=e[s*3],m=e[s*3+1],f=e[s*3+2];return Math.abs(o-c)<Math.abs(r-u)?[new xe(r,1-l),new xe(u,1-h),new xe(d,1-g),new xe(_,1-f)]:[new xe(o,1-l),new xe(c,1-h),new xe(p,1-g),new xe(m,1-f)]}};Mu=class t extends Ci{constructor(e=1,a=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:a,widthSegments:n,heightSegments:i};let s=e/2,r=a/2,o=Math.floor(n),l=Math.floor(i),u=o+1,c=l+1,h=e/o,d=a/l,p=[],g=[],_=[],m=[];for(let f=0;f<c;f++){let v=f*d-r;for(let y=0;y<u;y++){let x=y*h-s;g.push(x,-v,0),_.push(0,0,1),m.push(y/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let v=0;v<o;v++){let y=v+u*f,x=v+u*(f+1),L=v+1+u*(f+1),w=v+1+u*f;p.push(y,x,w),p.push(x,L,w)}this.setIndex(p),this.setAttribute("position",new Ia(g,3)),this.setAttribute("normal",new Ia(_,3)),this.setAttribute("uv",new Ia(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}},To=class extends ms{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vx,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fd=class extends ms{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dd=class extends ms{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};er=class{constructor(e,a,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new a.constructor(n),this.sampleValues=a,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let a=this.parameterPositions,n=this._cachedIndex,i=a[n],s=a[n-1];e:{t:{let r;a:{n:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break n;return n=a.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=a[++n],e<i)break t}r=a.length;break a}if(!(e>=s)){let o=a[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=a[--n-1],e>=s)break t}r=n,n=0;break a}break e}for(;n<r;){let o=n+r>>>1;e<a[o]?r=o:n=o+1}if(i=a[n],s=a[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=a.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let a=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)a[r]=n[s+r];return a}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},hd=class extends er{constructor(e,a,n,i){super(e,a,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wg,endingEnd:Wg}}intervalChanged_(e,a,n){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],l=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case Xg:s=e,o=2*a-n;break;case Yg:s=i.length-2,o=a+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xg:r=e,l=2*n-a;break;case Yg:r=1,l=n+i[1]-i[0];break;default:r=e-1,l=a}let u=(n-a)*.5,c=this.valueSize;this._weightPrev=u/(a-o),this._weightNext=u/(l-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-a)/(i-a),_=g*g,m=_*g,f=-d*m+2*d*_-d*g,v=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,y=(-1-p)*m+(1.5+p)*_+.5*g,x=p*m-p*_;for(let L=0;L!==o;++L)s[L]=f*r[c+L]+v*r[u+L]+y*r[l+L]+x*r[h+L];return s}},pd=class extends er{constructor(e,a,n,i){super(e,a,n,i)}interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,c=(n-a)/(i-a),h=1-c;for(let d=0;d!==o;++d)s[d]=r[u+d]*h+r[l+d]*c;return s}},md=class extends er{constructor(e,a,n,i){super(e,a,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},ja=class{constructor(e,a,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(a===void 0||a.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wf(a,this.TimeBufferType),this.values=Wf(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let a=e.constructor,n;if(a.toJSON!==this.toJSON)n=a.toJSON(e);else{n={name:e.name,times:Wf(e.times,Array),values:Wf(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new md(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hd(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let a;switch(e){case eu:a=this.InterpolantFactoryMethodDiscrete;break;case jf:a=this.InterpolantFactoryMethodLinear;break;case Xf:a=this.InterpolantFactoryMethodSmooth;break}if(a===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=a,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return eu;case this.InterpolantFactoryMethodLinear:return jf;case this.InterpolantFactoryMethodSmooth:return Xf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let a=this.times;for(let n=0,i=a.length;n!==i;++n)a[n]+=e}return this}scale(e){if(e!==1){let a=this.times;for(let n=0,i=a.length;n!==i;++n)a[n]*=e}return this}trim(e,a){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<e;)++s;for(;r!==-1&&n[r]>a;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,a=this.getValueSize();a-Math.floor(a)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(i!==void 0&&UT(i))for(let o=0,l=i.length;o!==l;++o){let u=i[o];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),a=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Xf,s=e.length-1,r=1;for(let o=1;o<s;++o){let l=!1,u=e[o],c=e[o+1];if(u!==c&&(o!==1||u!==e[0]))if(i)l=!0;else{let h=o*n,d=h-n,p=h+n;for(let g=0;g!==n;++g){let _=a[h+g];if(_!==a[d+g]||_!==a[p+g]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let h=o*n,d=r*n;for(let p=0;p!==n;++p)a[d+p]=a[h+p]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,l=r*n,u=0;u!==n;++u)a[l+u]=a[o+u];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=a.slice(0,r*n)):(this.times=e,this.values=a),this}clone(){let e=this.times.slice(),a=this.values.slice(),n=this.constructor,i=new n(this.name,e,a);return i.createInterpolant=this.createInterpolant,i}};ja.prototype.ValueTypeName="";ja.prototype.TimeBufferType=Float32Array;ja.prototype.ValueBufferType=Float32Array;ja.prototype.DefaultInterpolation=jf;gs=class extends ja{constructor(e,a,n){super(e,a,n)}};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=eu;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;gd=class extends ja{constructor(e,a,n,i){super(e,a,n,i)}};gd.prototype.ValueTypeName="color";xd=class extends ja{constructor(e,a,n,i){super(e,a,n,i)}};xd.prototype.ValueTypeName="number";vd=class extends er{constructor(e,a,n,i){super(e,a,n,i)}interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-a)/(i-a),u=e*o;for(let c=u+o;u!==c;u+=4)bi.slerpFlat(s,0,r,u-o,r,u,l);return s}},bu=class extends ja{constructor(e,a,n,i){super(e,a,n,i)}InterpolantFactoryMethodLinear(e){return new vd(this.times,this.values,this.getValueSize(),e)}};bu.prototype.ValueTypeName="quaternion";bu.prototype.InterpolantFactoryMethodSmooth=void 0;xs=class extends ja{constructor(e,a,n){super(e,a,n)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=eu;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;yd=class extends ja{constructor(e,a,n,i){super(e,a,n,i)}};yd.prototype.ValueTypeName="vector";_d=class{constructor(e,a,n){let i=this,s=!1,r=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=a,this.onError=n,this.abortController=new AbortController,this.itemStart=function(c){o++,s===!1&&i.onStart!==void 0&&i.onStart(c,r,o),s=!0},this.itemEnd=function(c){r++,i.onProgress!==void 0&&i.onProgress(c,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,h){return u.push(c,h),this},this.removeHandler=function(c){let h=u.indexOf(c);return h!==-1&&u.splice(h,2),this},this.getHandler=function(c){for(let h=0,d=u.length;h<d;h+=2){let p=u[h],g=u[h+1];if(p.global&&(p.lastIndex=0),p.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ab=new _d,Sd=class{constructor(e){this.manager=e!==void 0?e:Ab,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,a){let n=this;return new Promise(function(i,s){n.load(e,i,a,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Sd.DEFAULT_MATERIAL_NAME="__DEFAULT";Cu=class extends da{constructor(e,a=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=a}dispose(){}copy(e,a){return super.copy(e,a),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let a=super.toJSON(e);return a.object.color=this.color.getHex(),a.object.intensity=this.intensity,this.groundColor!==void 0&&(a.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(a.object.distance=this.distance),this.angle!==void 0&&(a.object.angle=this.angle),this.decay!==void 0&&(a.object.decay=this.decay),this.penumbra!==void 0&&(a.object.penumbra=this.penumbra),this.shadow!==void 0&&(a.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(a.object.target=this.target.uuid),a}},Lu=class extends Cu{constructor(e,a,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(da.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(a)}copy(e,a){return super.copy(e,a),this.groundColor.copy(e.groundColor),this}},qg=new Ht,EM=new P,IM=new P,ex=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Co,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let a=this.camera,n=this.matrix;EM.setFromMatrixPosition(e.matrixWorld),a.position.copy(EM),IM.setFromMatrixPosition(e.target.matrixWorld),a.lookAt(IM),a.updateMatrixWorld(),qg.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qg,a.coordinateSystem,a.reversedDepth),a.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(qg)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Au=class extends uu{constructor(e=-1,a=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=a,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,a,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,o=i+a,l=i-a;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,r=s+u*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let a=super.toJSON(e);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}},tx=class extends ex{constructor(){super(new Au(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wo=class extends Cu{constructor(e,a){super(e,a),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(da.DEFAULT_UP),this.updateMatrix(),this.target=new da,this.shadow=new tx}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Md=class extends fa{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Cx="\\[\\]\\.:\\/",PT=new RegExp("["+Cx+"]","g"),Lx="[^"+Cx+"]",BT="[^"+Cx.replace("\\.","")+"]",OT=/((?:WC+[\/:])*)/.source.replace("WC",Lx),NT=/(WCOD+)?/.source.replace("WCOD",BT),FT=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lx),zT=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lx),kT=new RegExp("^"+OT+NT+FT+zT+"$"),HT=["material","materials","bones","map"],ax=class{constructor(e,a,n){let i=n||Rt.parseTrackName(a);this._targetGroup=e,this._bindings=e.subscribe_(a,i)}getValue(e,a){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,a)}setValue(e,a){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,a)}bind(){let e=this._bindings;for(let a=this._targetGroup.nCachedObjects_,n=e.length;a!==n;++a)e[a].bind()}unbind(){let e=this._bindings;for(let a=this._targetGroup.nCachedObjects_,n=e.length;a!==n;++a)e[a].unbind()}},Rt=class t{constructor(e,a,n){this.path=a,this.parsedPath=n||t.parseTrackName(a),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,a,n){return e&&e.isAnimationObjectGroup?new t.Composite(e,a,n):new t(e,a,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(PT,"")}static parseTrackName(e){let a=kT.exec(e);if(a===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:a[2],objectName:a[3],objectIndex:a[4],propertyName:a[5],propertyIndex:a[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);HT.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,a){if(a===void 0||a===""||a==="."||a===-1||a===e.name||a===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(a);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===a||o.uuid===a)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,a){e[a]=this.targetObject[this.propertyName]}_getValue_array(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[a++]=n[i]}_getValue_arrayElement(e,a){e[a]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,a){this.resolvedProperty.toArray(e,a)}_setValue_direct(e,a){this.targetObject[this.propertyName]=e[a]}_setValue_direct_setNeedsUpdate(e,a){this.targetObject[this.propertyName]=e[a],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,a){this.targetObject[this.propertyName]=e[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[a++]}_setValue_array_setNeedsUpdate(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[a++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[a++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,a){this.resolvedProperty[this.propertyIndex]=e[a]}_setValue_arrayElement_setNeedsUpdate(e,a){this.resolvedProperty[this.propertyIndex]=e[a],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,a){this.resolvedProperty[this.propertyIndex]=e[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,a){this.resolvedProperty.fromArray(e,a)}_setValue_fromArray_setNeedsUpdate(e,a){this.resolvedProperty.fromArray(e,a),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,a){this.resolvedProperty.fromArray(e,a),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,a){this.bind(),this.getValue(e,a)}_setValue_unbound(e,a){this.bind(),this.setValue(e,a)}bind(){let e=this.node,a=this.parsedPath,n=a.objectName,i=a.propertyName,s=a.propertyIndex;if(e||(e=t.findNode(this.rootNode,a.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=a.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===u){u=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let r=e[i];if(r===void 0){let u=a.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=ax;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];VD=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function Jb(){let t=null,e=!1,a=null,n=null;function i(s,r){a(s,r),n=t.requestAnimationFrame(i)}return{start:function(){e!==!0&&a!==null&&(n=t.requestAnimationFrame(i),e=!0)},stop:function(){t.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){a=s},setContext:function(s){t=s}}}function qT(t){let e=new WeakMap;function a(o,l){let u=o.array,c=o.usage,h=u.byteLength,d=t.createBuffer();t.bindBuffer(l,d),t.bufferData(l,u,c),o.onUploadCallback();let p;if(u instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=t.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=t.SHORT;else if(u instanceof Uint32Array)p=t.UNSIGNED_INT;else if(u instanceof Int32Array)p=t.INT;else if(u instanceof Int8Array)p=t.BYTE;else if(u instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,u){let c=l.array,h=l.updateRanges;if(t.bindBuffer(u,o),h.length===0)t.bufferSubData(u,0,c);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){let g=h[d],_=h[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){let _=h[p];t.bufferSubData(u,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,a(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:i,remove:s,update:r}}function LI(t,e,a,n,i,s,r){let o=new Je(0),l=s===!0?0:1,u,c,h=null,d=0,p=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?a:e).get(x)),x}function _(y){let x=!1,L=g(y);L===null?f(o,l):L&&L.isColor&&(f(L,1),x=!0);let w=t.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(t.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function m(y,x){let L=g(x);L&&(L.isCubeTexture||L.mapping===Tu)?(c===void 0&&(c=new Ra(new Mo(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:nr(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:ya,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),ir.copy(x.backgroundRotation),ir.x*=-1,ir.y*=-1,ir.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),c.material.uniforms.envMap.value=L,c.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(CI.makeRotationFromEuler(ir)),c.material.toneMapped=rt.getTransfer(L.colorSpace)!==pt,(h!==L||d!==L.version||p!==t.toneMapping)&&(c.material.needsUpdate=!0,h=L,d=L.version,p=t.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):L&&L.isTexture&&(u===void 0&&(u=new Ra(new Mu(2,2),new Ln({name:"BackgroundMaterial",uniforms:nr(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(u)),u.material.uniforms.t2D.value=L,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.toneMapped=rt.getTransfer(L.colorSpace)!==pt,L.matrixAutoUpdate===!0&&L.updateMatrix(),u.material.uniforms.uvTransform.value.copy(L.matrix),(h!==L||d!==L.version||p!==t.toneMapping)&&(u.material.needsUpdate=!0,h=L,d=L.version,p=t.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null))}function f(y,x){y.getRGB(hh,Mx(t)),n.buffers.color.setClear(hh.r,hh.g,hh.b,x,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),l=x,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,f(o,l)},render:_,addToRenderList:m,dispose:v}}function AI(t,e){let a=t.getParameter(t.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,r=!1;function o(M,I,N,G,X){let q=!1,H=h(G,N,I);s!==H&&(s=H,u(s.object)),q=p(M,G,N,X),q&&g(M,G,N,X),X!==null&&e.update(X,t.ELEMENT_ARRAY_BUFFER),(q||r)&&(r=!1,x(M,I,N,G),X!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return t.createVertexArray()}function u(M){return t.bindVertexArray(M)}function c(M){return t.deleteVertexArray(M)}function h(M,I,N){let G=N.wireframe===!0,X=n[M.id];X===void 0&&(X={},n[M.id]=X);let q=X[I.id];q===void 0&&(q={},X[I.id]=q);let H=q[G];return H===void 0&&(H=d(l()),q[G]=H),H}function d(M){let I=[],N=[],G=[];for(let X=0;X<a;X++)I[X]=0,N[X]=0,G[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:G,object:M,attributes:{},index:null}}function p(M,I,N,G){let X=s.attributes,q=I.attributes,H=0,j=N.getAttributes();for(let F in j)if(j[F].location>=0){let pe=X[F],_e=q[F];if(_e===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(_e=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(_e=M.instanceColor)),pe===void 0||pe.attribute!==_e||_e&&pe.data!==_e.data)return!0;H++}return s.attributesNum!==H||s.index!==G}function g(M,I,N,G){let X={},q=I.attributes,H=0,j=N.getAttributes();for(let F in j)if(j[F].location>=0){let pe=q[F];pe===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(pe=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(pe=M.instanceColor));let _e={};_e.attribute=pe,pe&&pe.data&&(_e.data=pe.data),X[F]=_e,H++}s.attributes=X,s.attributesNum=H,s.index=G}function _(){let M=s.newAttributes;for(let I=0,N=M.length;I<N;I++)M[I]=0}function m(M){f(M,0)}function f(M,I){let N=s.newAttributes,G=s.enabledAttributes,X=s.attributeDivisors;N[M]=1,G[M]===0&&(t.enableVertexAttribArray(M),G[M]=1),X[M]!==I&&(t.vertexAttribDivisor(M,I),X[M]=I)}function v(){let M=s.newAttributes,I=s.enabledAttributes;for(let N=0,G=I.length;N<G;N++)I[N]!==M[N]&&(t.disableVertexAttribArray(N),I[N]=0)}function y(M,I,N,G,X,q,H){H===!0?t.vertexAttribIPointer(M,I,N,X,q):t.vertexAttribPointer(M,I,N,G,X,q)}function x(M,I,N,G){_();let X=G.attributes,q=N.getAttributes(),H=I.defaultAttributeValues;for(let j in q){let F=q[j];if(F.location>=0){let ue=X[j];if(ue===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(ue=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(ue=M.instanceColor)),ue!==void 0){let pe=ue.normalized,_e=ue.itemSize,ke=e.get(ue);if(ke===void 0)continue;let je=ke.buffer,ft=ke.type,st=ke.bytesPerElement,Z=ft===t.INT||ft===t.UNSIGNED_INT||ue.gpuType===Ud;if(ue.isInterleavedBufferAttribute){let ne=ue.data,Me=ne.stride,Re=ue.offset;if(ne.isInstancedInterleavedBuffer){for(let Le=0;Le<F.locationSize;Le++)f(F.location+Le,ne.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Le=0;Le<F.locationSize;Le++)m(F.location+Le);t.bindBuffer(t.ARRAY_BUFFER,je);for(let Le=0;Le<F.locationSize;Le++)y(F.location+Le,_e/F.locationSize,ft,pe,Me*st,(Re+_e/F.locationSize*Le)*st,Z)}else{if(ue.isInstancedBufferAttribute){for(let ne=0;ne<F.locationSize;ne++)f(F.location+ne,ue.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let ne=0;ne<F.locationSize;ne++)m(F.location+ne);t.bindBuffer(t.ARRAY_BUFFER,je);for(let ne=0;ne<F.locationSize;ne++)y(F.location+ne,_e/F.locationSize,ft,pe,_e*st,_e/F.locationSize*ne*st,Z)}}else if(H!==void 0){let pe=H[j];if(pe!==void 0)switch(pe.length){case 2:t.vertexAttrib2fv(F.location,pe);break;case 3:t.vertexAttrib3fv(F.location,pe);break;case 4:t.vertexAttrib4fv(F.location,pe);break;default:t.vertexAttrib1fv(F.location,pe)}}}}v()}function L(){R();for(let M in n){let I=n[M];for(let N in I){let G=I[N];for(let X in G)c(G[X].object),delete G[X];delete I[N]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let N in I){let G=I[N];for(let X in G)c(G[X].object),delete G[X];delete I[N]}delete n[M.id]}function T(M){for(let I in n){let N=n[I];if(N[M.id]===void 0)continue;let G=N[M.id];for(let X in G)c(G[X].object),delete G[X];delete N[M.id]}}function R(){C(),r=!0,s!==i&&(s=i,u(s.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:C,dispose:L,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function TI(t,e,a){let n;function i(u){n=u}function s(u,c){t.drawArrays(n,u,c),a.update(c,n,1)}function r(u,c,h){h!==0&&(t.drawArraysInstanced(n,u,c,h),a.update(c,n,h))}function o(u,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,c,0,h);let p=0;for(let g=0;g<h;g++)p+=c[g];a.update(p,n,1)}function l(u,c,h,d){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<u.length;g++)r(u[g],c[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,u,0,c,0,d,0,h);let g=0;for(let _=0;_<h;_++)g+=c[_]*d[_];a.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function wI(t,e,a,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=t.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(T){return!(T!==pn&&n.convert(T)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let R=T===Io&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==An&&n.convert(T)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Vn&&!R)}function l(T){if(T==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=a.precision!==void 0?a.precision:"highp",c=l(u);c!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);let h=a.logarithmicDepthBuffer===!0,d=a.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),f=t.getParameter(t.MAX_VERTEX_ATTRIBS),v=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),y=t.getParameter(t.MAX_VARYING_VECTORS),x=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,w=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:L,maxSamples:w}}function EI(t){let e=this,a=null,n=0,i=!1,s=!1,r=new Fn,o=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||n!==0||i;return i=d,n=h.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){a=c(h,d,0)},this.setState=function(h,d,p){let g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,f=t.get(h);if(!i||g===null||g.length===0||s&&!m)s?c(null):u();else{let v=s?0:n,y=v*4,x=f.clippingState||null;l.value=x,x=c(g,d,y,p);for(let L=0;L!==y;++L)x[L]=a[L];f.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function u(){l.value!==a&&(l.value=a,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(h,d,p,g){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let f=p+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<f)&&(m=new Float32Array(f));for(let y=0,x=p;y!==_;++y,x+=4)r.copy(h[y]).applyMatrix4(v,o),r.normal.toArray(m,x),m[x+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function II(t){let e=new WeakMap;function a(r,o){return o===Id?r.mapping=tr:o===Rd&&(r.mapping=ar),r}function n(r){if(r&&r.isTexture){let o=r.mapping;if(o===Id||o===Rd)if(e.has(r)){let l=e.get(r).texture;return a(l,r.mapping)}else{let l=r.image;if(l&&l.height>0){let u=new id(l.height);return u.fromEquirectangularTexture(t,r),e.set(r,u),r.addEventListener("dispose",i),a(u.texture,r.mapping)}else return null}}return r}function i(r){let o=r.target;o.removeEventListener("dispose",i);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}function DI(t){let e=[],a=[],n=[],i=t,s=t-Bo+1+Tb.length;for(let r=0;r<s;r++){let o=Math.pow(2,i);a.push(o);let l=1/o;r>t-Bo?l=Tb[r-t+Bo-1]:r===0&&(l=0),n.push(l);let u=1/(o-2),c=-u,h=1+u,d=[c,c,h,c,h,h,c,c,h,h,c,h],p=6,g=6,_=3,m=2,f=1,v=new Float32Array(_*g*p),y=new Float32Array(m*g*p),x=new Float32Array(f*g*p);for(let w=0;w<p;w++){let T=w%3*2/3-1,R=w>2?0:-1,C=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];v.set(C,_*g*w),y.set(d,m*g*w);let M=[w,w,w,w,w,w];x.set(M,f*g*w)}let L=new Ci;L.setAttribute("position",new Za(v,_)),L.setAttribute("uv",new Za(y,m)),L.setAttribute("faceIndex",new Za(x,f)),e.push(L),i>Bo&&i--}return{lodPlanes:e,sizeLods:a,sigmas:n}}function Ib(t,e,a){let n=new zn(t,e,a);return n.texture.mapping=Tu,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ph(t,e,a,n,i){t.viewport.set(e,a,n,i),t.scissor.set(e,a,n,i)}function UI(t,e,a){let n=new Float32Array(or),i=new P(0,1,0);return new Ln({name:"SphericalGaussianBlur",defines:{n:or,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Vx(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Rb(){return new Ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vx(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Db(){return new Ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vx(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Vx(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function PI(t){let e=new WeakMap,a=null;function n(o){if(o&&o.isTexture){let l=o.mapping,u=l===Id||l===Rd,c=l===tr||l===ar;if(u||c){let h=e.get(o),d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return a===null&&(a=new gh(t)),h=u?a.fromEquirectangular(o,h):a.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let p=o.image;return u&&p&&p.height>0||c&&p&&i(p)?(a===null&&(a=new gh(t)),h=u?a.fromEquirectangular(o):a.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function i(o){let l=0,u=6;for(let c=0;c<u;c++)o[c]!==void 0&&l++;return l===u}function s(o){let l=o.target;l.removeEventListener("dispose",s);let u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function r(){e=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:n,dispose:r}}function BI(t){let e={};function a(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=t.getExtension(n)}return e[n]=i,i}return{has:function(n){return a(n)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(n){let i=a(n);return i===null&&yo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function OI(t,e,a,n){let i={},s=new WeakMap;function r(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",r),delete i[d.id];let p=s.get(d);p&&(e.remove(p),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,a.memory.geometries--}function o(h,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,a.memory.geometries++),d}function l(h){let d=h.attributes;for(let p in d)e.update(d[p],t.ARRAY_BUFFER)}function u(h){let d=[],p=h.index,g=h.attributes.position,_=0;if(p!==null){let v=p.array;_=p.version;for(let y=0,x=v.length;y<x;y+=3){let L=v[y+0],w=v[y+1],T=v[y+2];d.push(L,w,w,T,T,L)}}else if(g!==void 0){let v=g.array;_=g.version;for(let y=0,x=v.length/3-1;y<x;y+=3){let L=y+0,w=y+1,T=y+2;d.push(L,w,w,T,T,L)}}else return;let m=new(Sx(d)?lu:ou)(d,1);m.version=_;let f=s.get(h);f&&e.remove(f),s.set(h,m)}function c(h){let d=s.get(h);if(d){let p=h.index;p!==null&&d.version<p.version&&u(h)}else u(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:c}}function NI(t,e,a){let n;function i(d){n=d}let s,r;function o(d){s=d.type,r=d.bytesPerElement}function l(d,p){t.drawElements(n,p,s,d*r),a.update(p,n,1)}function u(d,p,g){g!==0&&(t.drawElementsInstanced(n,p,s,d*r,g),a.update(p,n,g))}function c(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];a.update(m,n,1)}function h(d,p,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)u(d[f]/r,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,d,0,_,0,g);let f=0;for(let v=0;v<g;v++)f+=p[v]*_[v];a.update(f,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=c,this.renderMultiDrawInstances=h}function FI(t){let e={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,o){switch(a.calls++,r){case t.TRIANGLES:a.triangles+=o*(s/3);break;case t.LINES:a.lines+=o*(s/2);break;case t.LINE_STRIP:a.lines+=o*(s-1);break;case t.LINE_LOOP:a.lines+=o*s;break;case t.POINTS:a.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:e,render:a,programs:null,autoReset:!0,reset:i,update:n}}function zI(t,e,a){let n=new WeakMap,i=new Nt;function s(r,o,l){let u=r.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=c!==void 0?c.length:0,d=n.get(o);if(d===void 0||d.count!==h){let C=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;p===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let x=o.attributes.position.count*y,L=1;x>e.maxTextureSize&&(L=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let w=new Float32Array(x*L*4*h),T=new iu(w,x,L,h);T.type=Vn,T.needsUpdate=!0;let R=y*4;for(let M=0;M<h;M++){let I=m[M],N=f[M],G=v[M],X=x*L*4*M;for(let q=0;q<I.count;q++){let H=q*R;p===!0&&(i.fromBufferAttribute(I,q),w[X+H+0]=i.x,w[X+H+1]=i.y,w[X+H+2]=i.z,w[X+H+3]=0),g===!0&&(i.fromBufferAttribute(N,q),w[X+H+4]=i.x,w[X+H+5]=i.y,w[X+H+6]=i.z,w[X+H+7]=0),_===!0&&(i.fromBufferAttribute(G,q),w[X+H+8]=i.x,w[X+H+9]=i.y,w[X+H+10]=i.z,w[X+H+11]=G.itemSize===4?i.w:1)}}d={count:h,texture:T,size:new xe(x,L)},n.set(o,d),o.addEventListener("dispose",C)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",r.morphTexture,a);else{let p=0;for(let _=0;_<u.length;_++)p+=u[_];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(t,"morphTargetBaseInfluence",g),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,a),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:s}}function kI(t,e,a,n){let i=new WeakMap;function s(l){let u=n.render.frame,c=l.geometry,h=e.get(l,c);if(i.get(h)!==u&&(e.update(h),i.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==u&&(a.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&a.update(l.instanceColor,t.ARRAY_BUFFER),i.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==u&&(d.update(),i.set(d,u))}return h}function r(){i=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),a.remove(u.instanceMatrix),u.instanceColor!==null&&a.remove(u.instanceColor)}return{update:s,dispose:r}}function No(t,e,a){let n=t[0];if(n<=0||n>0)return t;let i=e*a,s=Pb[i];if(s===void 0&&(s=new Float32Array(i),Pb[i]=s),e!==0){n.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=a,t[r].toArray(s,o)}return s}function jt(t,e){if(t.length!==e.length)return!1;for(let a=0,n=t.length;a<n;a++)if(t[a]!==e[a])return!1;return!0}function Qt(t,e){for(let a=0,n=e.length;a<n;a++)t[a]=e[a]}function vh(t,e){let a=Bb[e];a===void 0&&(a=new Int32Array(e),Bb[e]=a);for(let n=0;n!==e;++n)a[n]=t.allocateTextureUnit();return a}function HI(t,e){let a=this.cache;a[0]!==e&&(t.uniform1f(this.addr,e),a[0]=e)}function VI(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(jt(a,e))return;t.uniform2fv(this.addr,e),Qt(a,e)}}function GI(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else if(e.r!==void 0)(a[0]!==e.r||a[1]!==e.g||a[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),a[0]=e.r,a[1]=e.g,a[2]=e.b);else{if(jt(a,e))return;t.uniform3fv(this.addr,e),Qt(a,e)}}function qI(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(jt(a,e))return;t.uniform4fv(this.addr,e),Qt(a,e)}}function WI(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(jt(a,e))return;t.uniformMatrix2fv(this.addr,!1,e),Qt(a,e)}else{if(jt(a,n))return;Fb.set(n),t.uniformMatrix2fv(this.addr,!1,Fb),Qt(a,n)}}function XI(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(jt(a,e))return;t.uniformMatrix3fv(this.addr,!1,e),Qt(a,e)}else{if(jt(a,n))return;Nb.set(n),t.uniformMatrix3fv(this.addr,!1,Nb),Qt(a,n)}}function YI(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(jt(a,e))return;t.uniformMatrix4fv(this.addr,!1,e),Qt(a,e)}else{if(jt(a,n))return;Ob.set(n),t.uniformMatrix4fv(this.addr,!1,Ob),Qt(a,n)}}function ZI(t,e){let a=this.cache;a[0]!==e&&(t.uniform1i(this.addr,e),a[0]=e)}function KI(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(jt(a,e))return;t.uniform2iv(this.addr,e),Qt(a,e)}}function JI(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(jt(a,e))return;t.uniform3iv(this.addr,e),Qt(a,e)}}function jI(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(jt(a,e))return;t.uniform4iv(this.addr,e),Qt(a,e)}}function QI(t,e){let a=this.cache;a[0]!==e&&(t.uniform1ui(this.addr,e),a[0]=e)}function $I(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(jt(a,e))return;t.uniform2uiv(this.addr,e),Qt(a,e)}}function e2(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(jt(a,e))return;t.uniform3uiv(this.addr,e),Qt(a,e)}}function t2(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(jt(a,e))return;t.uniform4uiv(this.addr,e),Qt(a,e)}}function a2(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i);let s;this.type===t.SAMPLER_2D_SHADOW?(Ub.compareFunction=yx,s=Ub):s=jb,a.setTexture2D(e||s,i)}function n2(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),a.setTexture3D(e||$b,i)}function i2(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),a.setTextureCube(e||e1,i)}function s2(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),a.setTexture2DArray(e||Qb,i)}function r2(t){switch(t){case 5126:return HI;case 35664:return VI;case 35665:return GI;case 35666:return qI;case 35674:return WI;case 35675:return XI;case 35676:return YI;case 5124:case 35670:return ZI;case 35667:case 35671:return KI;case 35668:case 35672:return JI;case 35669:case 35673:return jI;case 5125:return QI;case 36294:return $I;case 36295:return e2;case 36296:return t2;case 35678:case 36198:case 36298:case 36306:case 35682:return a2;case 35679:case 36299:case 36307:return n2;case 35680:case 36300:case 36308:case 36293:return i2;case 36289:case 36303:case 36311:case 36292:return s2}}function o2(t,e){t.uniform1fv(this.addr,e)}function l2(t,e){let a=No(e,this.size,2);t.uniform2fv(this.addr,a)}function u2(t,e){let a=No(e,this.size,3);t.uniform3fv(this.addr,a)}function c2(t,e){let a=No(e,this.size,4);t.uniform4fv(this.addr,a)}function f2(t,e){let a=No(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,a)}function d2(t,e){let a=No(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,a)}function h2(t,e){let a=No(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,a)}function p2(t,e){t.uniform1iv(this.addr,e)}function m2(t,e){t.uniform2iv(this.addr,e)}function g2(t,e){t.uniform3iv(this.addr,e)}function x2(t,e){t.uniform4iv(this.addr,e)}function v2(t,e){t.uniform1uiv(this.addr,e)}function y2(t,e){t.uniform2uiv(this.addr,e)}function _2(t,e){t.uniform3uiv(this.addr,e)}function S2(t,e){t.uniform4uiv(this.addr,e)}function M2(t,e,a){let n=this.cache,i=e.length,s=vh(a,i);jt(n,s)||(t.uniform1iv(this.addr,s),Qt(n,s));for(let r=0;r!==i;++r)a.setTexture2D(e[r]||jb,s[r])}function b2(t,e,a){let n=this.cache,i=e.length,s=vh(a,i);jt(n,s)||(t.uniform1iv(this.addr,s),Qt(n,s));for(let r=0;r!==i;++r)a.setTexture3D(e[r]||$b,s[r])}function C2(t,e,a){let n=this.cache,i=e.length,s=vh(a,i);jt(n,s)||(t.uniform1iv(this.addr,s),Qt(n,s));for(let r=0;r!==i;++r)a.setTextureCube(e[r]||e1,s[r])}function L2(t,e,a){let n=this.cache,i=e.length,s=vh(a,i);jt(n,s)||(t.uniform1iv(this.addr,s),Qt(n,s));for(let r=0;r!==i;++r)a.setTexture2DArray(e[r]||Qb,s[r])}function A2(t){switch(t){case 5126:return o2;case 35664:return l2;case 35665:return u2;case 35666:return c2;case 35674:return f2;case 35675:return d2;case 35676:return h2;case 5124:case 35670:return p2;case 35667:case 35671:return m2;case 35668:case 35672:return g2;case 35669:case 35673:return x2;case 5125:return v2;case 36294:return y2;case 36295:return _2;case 36296:return S2;case 35678:case 36198:case 36298:case 36306:case 35682:return M2;case 35679:case 36299:case 36307:return b2;case 35680:case 36300:case 36308:case 36293:return C2;case 36289:case 36303:case 36311:case 36292:return L2}}function zb(t,e){t.seq.push(e),t.map[e.id]=e}function T2(t,e,a){let n=t.name,i=n.length;for(Ux.lastIndex=0;;){let s=Ux.exec(n),r=Ux.lastIndex,o=s[1],l=s[2]==="]",u=s[3];if(l&&(o=o|0),u===void 0||u==="["&&r+2===i){zb(a,u===void 0?new Px(o,t,e):new Bx(o,t,e));break}else{let h=a.map[o];h===void 0&&(h=new Ox(o),zb(a,h)),a=h}}}function kb(t,e,a){let n=t.createShader(e);return t.shaderSource(n,a),t.compileShader(n),n}function I2(t,e){let a=t.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,a.length);for(let r=i;r<s;r++){let o=r+1;n.push(`${o===e?">":" "} ${o}: ${a[r]}`)}return n.join(`
`)}function R2(t){rt._getMatrix(Hb,rt.workingColorSpace,t);let e=`mat3( ${Hb.elements.map(a=>a.toFixed(4))} )`;switch(rt.getTransfer(t)){case tu:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Vb(t,e,a){let n=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return a.toUpperCase()+`

`+s+`

`+I2(t.getShaderSource(e),o)}else return s}function D2(t,e){let a=R2(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${a[1]}( vec4( value.rgb * ${a[0]}, value.a ) );`,"}"].join(`
`)}function U2(t,e){let a;switch(e){case eb:a="Linear";break;case tb:a="Reinhard";break;case ab:a="Cineon";break;case nb:a="ACESFilmic";break;case sb:a="AgX";break;case rb:a="Neutral";break;case ib:a="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),a="Linear"}return"vec3 "+t+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}function P2(){rt.getLuminanceCoefficients(mh);let t=mh.x.toFixed(4),e=mh.y.toFixed(4),a=mh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B2(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Uu).join(`
`)}function O2(t){let e=[];for(let a in t){let n=t[a];n!==!1&&e.push("#define "+a+" "+n)}return e.join(`
`)}function N2(t,e){let a={},n=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=t.getActiveAttrib(e,i),r=s.name,o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),a[r]={type:s.type,location:t.getAttribLocation(e,r),locationSize:o}}return a}function Uu(t){return t!==""}function Gb(t,e){let a=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function qb(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Nx(t){return t.replace(F2,k2)}function k2(t,e){let a=Ze[e];if(a===void 0){let n=z2.get(e);if(n!==void 0)a=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Nx(a)}function Wb(t){return t.replace(H2,V2)}function V2(t,e,a,n){let i="";for(let s=parseInt(e);s<parseInt(a);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Xb(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function G2(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===ix?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===UM?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===kn&&(e="SHADOWMAP_TYPE_VSM"),e}function q2(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case tr:case ar:e="ENVMAP_TYPE_CUBE";break;case Tu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function W2(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case ar:e="ENVMAP_MODE_REFRACTION";break}return e}function X2(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case lx:e="ENVMAP_BLENDING_MULTIPLY";break;case QM:e="ENVMAP_BLENDING_MIX";break;case $M:e="ENVMAP_BLENDING_ADD";break}return e}function Y2(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let a=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,a),112)),texelHeight:n,maxMip:a}}function Z2(t,e,a,n){let i=t.getContext(),s=a.defines,r=a.vertexShader,o=a.fragmentShader,l=G2(a),u=q2(a),c=W2(a),h=X2(a),d=Y2(a),p=B2(a),g=O2(s),_=i.createProgram(),m,f,v=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(m=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,g].filter(Uu).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,g].filter(Uu).join(`
`),f.length>0&&(f+=`
`)):(m=[Xb(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,g,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+c:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+l:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Uu).join(`
`),f=[Xb(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,g,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+u:"",a.envMap?"#define "+c:"",a.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor||a.batchingColor?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+l:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==Ti?"#define TONE_MAPPING":"",a.toneMapping!==Ti?Ze.tonemapping_pars_fragment:"",a.toneMapping!==Ti?U2("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,D2("linearToOutputTexel",a.outputColorSpace),P2(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(Uu).join(`
`)),r=Nx(r),r=Gb(r,a),r=qb(r,a),o=Nx(o),o=Gb(o,a),o=qb(o,a),r=Wb(r),o=Wb(o),a.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",a.glslVersion===_x?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===_x?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=v+m+r,x=v+f+o,L=kb(i,i.VERTEX_SHADER,y),w=kb(i,i.FRAGMENT_SHADER,x);i.attachShader(_,L),i.attachShader(_,w),a.index0AttributeName!==void 0?i.bindAttribLocation(_,0,a.index0AttributeName):a.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function T(I){if(t.debug.checkShaderErrors){let N=i.getProgramInfoLog(_)||"",G=i.getShaderInfoLog(L)||"",X=i.getShaderInfoLog(w)||"",q=N.trim(),H=G.trim(),j=X.trim(),F=!0,ue=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(F=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(i,_,L,w);else{let pe=Vb(i,L,"vertex"),_e=Vb(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+q+`
`+pe+`
`+_e)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(H===""||j==="")&&(ue=!1);ue&&(I.diagnostics={runnable:F,programLog:q,vertexShader:{log:H,prefix:m},fragmentShader:{log:j,prefix:f}})}i.deleteShader(L),i.deleteShader(w),R=new Oo(i,_),C=N2(i,_)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let C;this.getAttributes=function(){return C===void 0&&T(this),C};let M=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(_,w2)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=E2++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=w,this}function J2(t,e,a,n,i,s,r){let o=new su,l=new Fx,u=new Set,c=[],h=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(C){return u.add(C),C===0?"uv":`uv${C}`}function m(C,M,I,N,G){let X=N.fog,q=G.geometry,H=C.isMeshStandardMaterial?N.environment:null,j=(C.isMeshStandardMaterial?a:e).get(C.envMap||H),F=j&&j.mapping===Tu?j.image.height:null,ue=g[C.type];C.precision!==null&&(p=i.getMaxPrecision(C.precision),p!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",p,"instead."));let pe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,_e=pe!==void 0?pe.length:0,ke=0;q.morphAttributes.position!==void 0&&(ke=1),q.morphAttributes.normal!==void 0&&(ke=2),q.morphAttributes.color!==void 0&&(ke=3);let je,ft,st,Z;if(ue){let ct=Gn[ue];je=ct.vertexShader,ft=ct.fragmentShader}else je=C.vertexShader,ft=C.fragmentShader,l.update(C),st=l.getVertexShaderID(C),Z=l.getFragmentShaderID(C);let ne=t.getRenderTarget(),Me=t.state.buffers.depth.getReversed(),Re=G.isInstancedMesh===!0,Le=G.isBatchedMesh===!0,tt=!!C.map,Mt=!!C.matcap,E=!!j,ae=!!C.aoMap,Q=!!C.lightMap,J=!!C.bumpMap,K=!!C.normalMap,fe=!!C.displacementMap,ie=!!C.emissiveMap,de=!!C.metalnessMap,Ve=!!C.roughnessMap,He=C.anisotropy>0,A=C.clearcoat>0,S=C.dispersion>0,O=C.iridescence>0,V=C.sheen>0,te=C.transmission>0,W=He&&!!C.anisotropyMap,Ee=A&&!!C.clearcoatMap,ce=A&&!!C.clearcoatNormalMap,Ae=A&&!!C.clearcoatRoughnessMap,Te=O&&!!C.iridescenceMap,se=O&&!!C.iridescenceThicknessMap,ye=V&&!!C.sheenColorMap,Oe=V&&!!C.sheenRoughnessMap,Ie=!!C.specularMap,ge=!!C.specularColorMap,Ye=!!C.specularIntensityMap,D=te&&!!C.transmissionMap,le=te&&!!C.thicknessMap,he=!!C.gradientMap,be=!!C.alphaMap,re=C.alphaTest>0,$=!!C.alphaHash,we=!!C.extensions,Ge=Ti;C.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Ge=t.toneMapping);let bt={shaderID:ue,shaderType:C.type,shaderName:C.name,vertexShader:je,fragmentShader:ft,defines:C.defines,customVertexShaderID:st,customFragmentShaderID:Z,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:p,batching:Le,batchingColor:Le&&G._colorsTexture!==null,instancing:Re,instancingColor:Re&&G.instanceColor!==null,instancingMorph:Re&&G.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ne===null?t.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:js,alphaToCoverage:!!C.alphaToCoverage,map:tt,matcap:Mt,envMap:E,envMapMode:E&&j.mapping,envMapCubeUVHeight:F,aoMap:ae,lightMap:Q,bumpMap:J,normalMap:K,displacementMap:d&&fe,emissiveMap:ie,normalMapObjectSpace:K&&C.normalMapType===cb,normalMapTangentSpace:K&&C.normalMapType===vx,metalnessMap:de,roughnessMap:Ve,anisotropy:He,anisotropyMap:W,clearcoat:A,clearcoatMap:Ee,clearcoatNormalMap:ce,clearcoatRoughnessMap:Ae,dispersion:S,iridescence:O,iridescenceMap:Te,iridescenceThicknessMap:se,sheen:V,sheenColorMap:ye,sheenRoughnessMap:Oe,specularMap:Ie,specularColorMap:ge,specularIntensityMap:Ye,transmission:te,transmissionMap:D,thicknessMap:le,gradientMap:he,opaque:C.transparent===!1&&C.blending===Ks&&C.alphaToCoverage===!1,alphaMap:be,alphaTest:re,alphaHash:$,combine:C.combine,mapUv:tt&&_(C.map.channel),aoMapUv:ae&&_(C.aoMap.channel),lightMapUv:Q&&_(C.lightMap.channel),bumpMapUv:J&&_(C.bumpMap.channel),normalMapUv:K&&_(C.normalMap.channel),displacementMapUv:fe&&_(C.displacementMap.channel),emissiveMapUv:ie&&_(C.emissiveMap.channel),metalnessMapUv:de&&_(C.metalnessMap.channel),roughnessMapUv:Ve&&_(C.roughnessMap.channel),anisotropyMapUv:W&&_(C.anisotropyMap.channel),clearcoatMapUv:Ee&&_(C.clearcoatMap.channel),clearcoatNormalMapUv:ce&&_(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&_(C.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&_(C.iridescenceMap.channel),iridescenceThicknessMapUv:se&&_(C.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&_(C.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&_(C.sheenRoughnessMap.channel),specularMapUv:Ie&&_(C.specularMap.channel),specularColorMapUv:ge&&_(C.specularColorMap.channel),specularIntensityMapUv:Ye&&_(C.specularIntensityMap.channel),transmissionMapUv:D&&_(C.transmissionMap.channel),thicknessMapUv:le&&_(C.thicknessMap.channel),alphaMapUv:be&&_(C.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(K||He),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!q.attributes.uv&&(tt||be),fog:!!X,useFog:C.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:C.flatShading===!0&&C.wireframe===!1,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Me,skinning:G.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:ke,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:C.dithering,shadowMapEnabled:t.shadowMap.enabled&&I.length>0,shadowMapType:t.shadowMap.type,toneMapping:Ge,decodeVideoTexture:tt&&C.map.isVideoTexture===!0&&rt.getTransfer(C.map.colorSpace)===pt,decodeVideoTextureEmissive:ie&&C.emissiveMap.isVideoTexture===!0&&rt.getTransfer(C.emissiveMap.colorSpace)===pt,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===Hn,flipSided:C.side===ya,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:we&&C.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&C.extensions.multiDraw===!0||Le)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return bt.vertexUv1s=u.has(1),bt.vertexUv2s=u.has(2),bt.vertexUv3s=u.has(3),u.clear(),bt}function f(C){let M=[];if(C.shaderID?M.push(C.shaderID):(M.push(C.customVertexShaderID),M.push(C.customFragmentShaderID)),C.defines!==void 0)for(let I in C.defines)M.push(I),M.push(C.defines[I]);return C.isRawShaderMaterial===!1&&(v(M,C),y(M,C),M.push(t.outputColorSpace)),M.push(C.customProgramCacheKey),M.join()}function v(C,M){C.push(M.precision),C.push(M.outputColorSpace),C.push(M.envMapMode),C.push(M.envMapCubeUVHeight),C.push(M.mapUv),C.push(M.alphaMapUv),C.push(M.lightMapUv),C.push(M.aoMapUv),C.push(M.bumpMapUv),C.push(M.normalMapUv),C.push(M.displacementMapUv),C.push(M.emissiveMapUv),C.push(M.metalnessMapUv),C.push(M.roughnessMapUv),C.push(M.anisotropyMapUv),C.push(M.clearcoatMapUv),C.push(M.clearcoatNormalMapUv),C.push(M.clearcoatRoughnessMapUv),C.push(M.iridescenceMapUv),C.push(M.iridescenceThicknessMapUv),C.push(M.sheenColorMapUv),C.push(M.sheenRoughnessMapUv),C.push(M.specularMapUv),C.push(M.specularColorMapUv),C.push(M.specularIntensityMapUv),C.push(M.transmissionMapUv),C.push(M.thicknessMapUv),C.push(M.combine),C.push(M.fogExp2),C.push(M.sizeAttenuation),C.push(M.morphTargetsCount),C.push(M.morphAttributeCount),C.push(M.numDirLights),C.push(M.numPointLights),C.push(M.numSpotLights),C.push(M.numSpotLightMaps),C.push(M.numHemiLights),C.push(M.numRectAreaLights),C.push(M.numDirLightShadows),C.push(M.numPointLightShadows),C.push(M.numSpotLightShadows),C.push(M.numSpotLightShadowsWithMaps),C.push(M.numLightProbes),C.push(M.shadowMapType),C.push(M.toneMapping),C.push(M.numClippingPlanes),C.push(M.numClipIntersection),C.push(M.depthPacking)}function y(C,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),C.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),C.push(o.mask)}function x(C){let M=g[C.type],I;if(M){let N=Gn[M];I=Sb.clone(N.uniforms)}else I=C.uniforms;return I}function L(C,M){let I;for(let N=0,G=c.length;N<G;N++){let X=c[N];if(X.cacheKey===M){I=X,++I.usedTimes;break}}return I===void 0&&(I=new Z2(t,M,C,s),c.push(I)),I}function w(C){if(--C.usedTimes===0){let M=c.indexOf(C);c[M]=c[c.length-1],c.pop(),C.destroy()}}function T(C){l.remove(C)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:L,releaseProgram:w,releaseShaderCache:T,programs:c,dispose:R}}function j2(){let t=new WeakMap;function e(r){return t.has(r)}function a(r){let o=t.get(r);return o===void 0&&(o={},t.set(r,o)),o}function n(r){t.delete(r)}function i(r,o,l){t.get(r)[o]=l}function s(){t=new WeakMap}return{has:e,get:a,remove:n,update:i,dispose:s}}function Q2(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Yb(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Zb(){let t=[],e=0,a=[],n=[],i=[];function s(){e=0,a.length=0,n.length=0,i.length=0}function r(h,d,p,g,_,m){let f=t[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},t[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=_,f.group=m),e++,f}function o(h,d,p,g,_,m){let f=r(h,d,p,g,_,m);p.transmission>0?n.push(f):p.transparent===!0?i.push(f):a.push(f)}function l(h,d,p,g,_,m){let f=r(h,d,p,g,_,m);p.transmission>0?n.unshift(f):p.transparent===!0?i.unshift(f):a.unshift(f)}function u(h,d){a.length>1&&a.sort(h||Q2),n.length>1&&n.sort(d||Yb),i.length>1&&i.sort(d||Yb)}function c(){for(let h=e,d=t.length;h<d;h++){let p=t[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:a,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:c,sort:u}}function $2(){let t=new WeakMap;function e(n,i){let s=t.get(n),r;return s===void 0?(r=new Zb,t.set(n,[r])):i>=s.length?(r=new Zb,s.push(r)):r=s[i],r}function a(){t=new WeakMap}return{get:e,dispose:a}}function eR(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let a;switch(e.type){case"DirectionalLight":a={direction:new P,color:new Je};break;case"SpotLight":a={position:new P,direction:new P,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new P,color:new Je,distance:0,decay:0};break;case"HemisphereLight":a={direction:new P,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":a={color:new Je,position:new P,halfWidth:new P,halfHeight:new P};break}return t[e.id]=a,a}}}function tR(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let a;switch(e.type){case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=a,a}}}function nR(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function iR(t){let e=new eR,a=tR(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new P);let i=new P,s=new Ht,r=new Ht;function o(u){let c=0,h=0,d=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,v=0,y=0,x=0,L=0,w=0,T=0;u.sort(nR);for(let C=0,M=u.length;C<M;C++){let I=u[C],N=I.color,G=I.intensity,X=I.distance,q=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)c+=N.r*G,h+=N.g*G,d+=N.b*G;else if(I.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(I.sh.coefficients[H],G);T++}else if(I.isDirectionalLight){let H=e.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let j=I.shadow,F=a.get(I);F.shadowIntensity=j.intensity,F.shadowBias=j.bias,F.shadowNormalBias=j.normalBias,F.shadowRadius=j.radius,F.shadowMapSize=j.mapSize,n.directionalShadow[p]=F,n.directionalShadowMap[p]=q,n.directionalShadowMatrix[p]=I.shadow.matrix,v++}n.directional[p]=H,p++}else if(I.isSpotLight){let H=e.get(I);H.position.setFromMatrixPosition(I.matrixWorld),H.color.copy(N).multiplyScalar(G),H.distance=X,H.coneCos=Math.cos(I.angle),H.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),H.decay=I.decay,n.spot[_]=H;let j=I.shadow;if(I.map&&(n.spotLightMap[L]=I.map,L++,j.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[_]=j.matrix,I.castShadow){let F=a.get(I);F.shadowIntensity=j.intensity,F.shadowBias=j.bias,F.shadowNormalBias=j.normalBias,F.shadowRadius=j.radius,F.shadowMapSize=j.mapSize,n.spotShadow[_]=F,n.spotShadowMap[_]=q,x++}_++}else if(I.isRectAreaLight){let H=e.get(I);H.color.copy(N).multiplyScalar(G),H.halfWidth.set(I.width*.5,0,0),H.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=H,m++}else if(I.isPointLight){let H=e.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),H.distance=I.distance,H.decay=I.decay,I.castShadow){let j=I.shadow,F=a.get(I);F.shadowIntensity=j.intensity,F.shadowBias=j.bias,F.shadowNormalBias=j.normalBias,F.shadowRadius=j.radius,F.shadowMapSize=j.mapSize,F.shadowCameraNear=j.camera.near,F.shadowCameraFar=j.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=I.shadow.matrix,y++}n.point[g]=H,g++}else if(I.isHemisphereLight){let H=e.get(I);H.skyColor.copy(I.color).multiplyScalar(G),H.groundColor.copy(I.groundColor).multiplyScalar(G),n.hemi[f]=H,f++}}m>0&&(t.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=h,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==p||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==m||R.hemiLength!==f||R.numDirectionalShadows!==v||R.numPointShadows!==y||R.numSpotShadows!==x||R.numSpotMaps!==L||R.numLightProbes!==T)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+L-w,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,R.directionalLength=p,R.pointLength=g,R.spotLength=_,R.rectAreaLength=m,R.hemiLength=f,R.numDirectionalShadows=v,R.numPointShadows=y,R.numSpotShadows=x,R.numSpotMaps=L,R.numLightProbes=T,n.version=aR++)}function l(u,c){let h=0,d=0,p=0,g=0,_=0,m=c.matrixWorldInverse;for(let f=0,v=u.length;f<v;f++){let y=u[f];if(y.isDirectionalLight){let x=n.directional[h];x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),h++}else if(y.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),r.identity(),s.copy(y.matrixWorld),s.premultiply(m),r.extractRotation(s),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),g++}else if(y.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function Kb(t){let e=new iR(t),a=[],n=[];function i(c){u.camera=c,a.length=0,n.length=0}function s(c){a.push(c)}function r(c){n.push(c)}function o(){e.setup(a)}function l(c){e.setupView(a,c)}let u={lightsArray:a,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:u,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:r}}function sR(t){let e=new WeakMap;function a(i,s=0){let r=e.get(i),o;return r===void 0?(o=new Kb(t),e.set(i,[o])):s>=r.length?(o=new Kb(t),r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:a,dispose:n}}function lR(t,e,a){let n=new Co,i=new xe,s=new xe,r=new Nt,o=new fd({depthPacking:ub}),l=new dd,u={},c=a.maxTextureSize,h={[Si]:ya,[ya]:Si,[Hn]:Hn},d=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:rR,fragmentShader:oR}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ci;g.setAttribute("position",new Za(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ra(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ix;let f=this.type;this.render=function(w,T,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let C=t.getRenderTarget(),M=t.getActiveCubeFace(),I=t.getActiveMipmapLevel(),N=t.state;N.setBlending(Ai),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let G=f!==kn&&this.type===kn,X=f===kn&&this.type!==kn;for(let q=0,H=w.length;q<H;q++){let j=w[q],F=j.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);let ue=F.getFrameExtents();if(i.multiply(ue),s.copy(F.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(s.x=Math.floor(c/ue.x),i.x=s.x*ue.x,F.mapSize.x=s.x),i.y>c&&(s.y=Math.floor(c/ue.y),i.y=s.y*ue.y,F.mapSize.y=s.y)),F.map===null||G===!0||X===!0){let _e=this.type!==kn?{minFilter:hn,magFilter:hn}:{};F.map!==null&&F.map.dispose(),F.map=new zn(i.x,i.y,_e),F.map.texture.name=j.name+".shadowMap",F.camera.updateProjectionMatrix()}t.setRenderTarget(F.map),t.clear();let pe=F.getViewportCount();for(let _e=0;_e<pe;_e++){let ke=F.getViewport(_e);r.set(s.x*ke.x,s.y*ke.y,s.x*ke.z,s.y*ke.w),N.viewport(r),F.updateMatrices(j,_e),n=F.getFrustum(),x(T,R,F.camera,j,this.type)}F.isPointLightShadow!==!0&&this.type===kn&&v(F,R),F.needsUpdate=!1}f=this.type,m.needsUpdate=!1,t.setRenderTarget(C,M,I)};function v(w,T){let R=e.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new zn(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,t.setRenderTarget(w.mapPass),t.clear(),t.renderBufferDirect(T,null,R,d,_,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,t.setRenderTarget(w.map),t.clear(),t.renderBufferDirect(T,null,R,p,_,null)}function y(w,T,R,C){let M=null,I=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)M=I;else if(M=R.isPointLight===!0?l:o,t.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let N=M.uuid,G=T.uuid,X=u[N];X===void 0&&(X={},u[N]=X);let q=X[G];q===void 0&&(q=M.clone(),X[G]=q,T.addEventListener("dispose",L)),M=q}if(M.visible=T.visible,M.wireframe=T.wireframe,C===kn?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:h[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let N=t.properties.get(M);N.light=R}return M}function x(w,T,R,C,M){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===kn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);let G=e.update(w),X=w.material;if(Array.isArray(X)){let q=G.groups;for(let H=0,j=q.length;H<j;H++){let F=q[H],ue=X[F.materialIndex];if(ue&&ue.visible){let pe=y(w,ue,C,M);w.onBeforeShadow(t,w,T,R,G,pe,F),t.renderBufferDirect(R,null,G,pe,w,F),w.onAfterShadow(t,w,T,R,G,pe,F)}}}else if(X.visible){let q=y(w,X,C,M);w.onBeforeShadow(t,w,T,R,G,q,null),t.renderBufferDirect(R,null,G,q,w,null),w.onAfterShadow(t,w,T,R,G,q,null)}}let N=w.children;for(let G=0,X=N.length;G<X;G++)x(N[G],T,R,C,M)}function L(w){w.target.removeEventListener("dispose",L);for(let R in u){let C=u[R],M=w.target.uuid;M in C&&(C[M].dispose(),delete C[M])}}}function cR(t,e){function a(){let D=!1,le=new Nt,he=null,be=new Nt(0,0,0,0);return{setMask:function(re){he!==re&&!D&&(t.colorMask(re,re,re,re),he=re)},setLocked:function(re){D=re},setClear:function(re,$,we,Ge,bt){bt===!0&&(re*=Ge,$*=Ge,we*=Ge),le.set(re,$,we,Ge),be.equals(le)===!1&&(t.clearColor(re,$,we,Ge),be.copy(le))},reset:function(){D=!1,he=null,be.set(-1,0,0,0)}}}function n(){let D=!1,le=!1,he=null,be=null,re=null;return{setReversed:function($){if(le!==$){let we=e.get("EXT_clip_control");$?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),le=$;let Ge=re;re=null,this.setClear(Ge)}},getReversed:function(){return le},setTest:function($){$?ne(t.DEPTH_TEST):Me(t.DEPTH_TEST)},setMask:function($){he!==$&&!D&&(t.depthMask($),he=$)},setFunc:function($){if(le&&($=uR[$]),be!==$){switch($){case bd:t.depthFunc(t.NEVER);break;case Cd:t.depthFunc(t.ALWAYS);break;case Ld:t.depthFunc(t.LESS);break;case Js:t.depthFunc(t.LEQUAL);break;case Ad:t.depthFunc(t.EQUAL);break;case Td:t.depthFunc(t.GEQUAL);break;case wd:t.depthFunc(t.GREATER);break;case Ed:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}be=$}},setLocked:function($){D=$},setClear:function($){re!==$&&(le&&($=1-$),t.clearDepth($),re=$)},reset:function(){D=!1,he=null,be=null,re=null,le=!1}}}function i(){let D=!1,le=null,he=null,be=null,re=null,$=null,we=null,Ge=null,bt=null;return{setTest:function(ct){D||(ct?ne(t.STENCIL_TEST):Me(t.STENCIL_TEST))},setMask:function(ct){le!==ct&&!D&&(t.stencilMask(ct),le=ct)},setFunc:function(ct,Wn,Tn){(he!==ct||be!==Wn||re!==Tn)&&(t.stencilFunc(ct,Wn,Tn),he=ct,be=Wn,re=Tn)},setOp:function(ct,Wn,Tn){($!==ct||we!==Wn||Ge!==Tn)&&(t.stencilOp(ct,Wn,Tn),$=ct,we=Wn,Ge=Tn)},setLocked:function(ct){D=ct},setClear:function(ct){bt!==ct&&(t.clearStencil(ct),bt=ct)},reset:function(){D=!1,le=null,he=null,be=null,re=null,$=null,we=null,Ge=null,bt=null}}}let s=new a,r=new n,o=new i,l=new WeakMap,u=new WeakMap,c={},h={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,v=null,y=null,x=null,L=null,w=null,T=new Je(0,0,0),R=0,C=!1,M=null,I=null,N=null,G=null,X=null,q=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,j=0,F=t.getParameter(t.VERSION);F.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(F)[1]),H=j>=1):F.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),H=j>=2);let ue=null,pe={},_e=t.getParameter(t.SCISSOR_BOX),ke=t.getParameter(t.VIEWPORT),je=new Nt().fromArray(_e),ft=new Nt().fromArray(ke);function st(D,le,he,be){let re=new Uint8Array(4),$=t.createTexture();t.bindTexture(D,$),t.texParameteri(D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(D,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let we=0;we<he;we++)D===t.TEXTURE_3D||D===t.TEXTURE_2D_ARRAY?t.texImage3D(le,0,t.RGBA,1,1,be,0,t.RGBA,t.UNSIGNED_BYTE,re):t.texImage2D(le+we,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,re);return $}let Z={};Z[t.TEXTURE_2D]=st(t.TEXTURE_2D,t.TEXTURE_2D,1),Z[t.TEXTURE_CUBE_MAP]=st(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[t.TEXTURE_2D_ARRAY]=st(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Z[t.TEXTURE_3D]=st(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ne(t.DEPTH_TEST),r.setFunc(Js),J(!1),K(nx),ne(t.CULL_FACE),ae(Ai);function ne(D){c[D]!==!0&&(t.enable(D),c[D]=!0)}function Me(D){c[D]!==!1&&(t.disable(D),c[D]=!1)}function Re(D,le){return h[D]!==le?(t.bindFramebuffer(D,le),h[D]=le,D===t.DRAW_FRAMEBUFFER&&(h[t.FRAMEBUFFER]=le),D===t.FRAMEBUFFER&&(h[t.DRAW_FRAMEBUFFER]=le),!0):!1}function Le(D,le){let he=p,be=!1;if(D){he=d.get(le),he===void 0&&(he=[],d.set(le,he));let re=D.textures;if(he.length!==re.length||he[0]!==t.COLOR_ATTACHMENT0){for(let $=0,we=re.length;$<we;$++)he[$]=t.COLOR_ATTACHMENT0+$;he.length=re.length,be=!0}}else he[0]!==t.BACK&&(he[0]=t.BACK,be=!0);be&&t.drawBuffers(he)}function tt(D){return g!==D?(t.useProgram(D),g=D,!0):!1}let Mt={[hs]:t.FUNC_ADD,[BM]:t.FUNC_SUBTRACT,[OM]:t.FUNC_REVERSE_SUBTRACT};Mt[NM]=t.MIN,Mt[FM]=t.MAX;let E={[zM]:t.ZERO,[kM]:t.ONE,[HM]:t.SRC_COLOR,[Yf]:t.SRC_ALPHA,[YM]:t.SRC_ALPHA_SATURATE,[WM]:t.DST_COLOR,[GM]:t.DST_ALPHA,[VM]:t.ONE_MINUS_SRC_COLOR,[Zf]:t.ONE_MINUS_SRC_ALPHA,[XM]:t.ONE_MINUS_DST_COLOR,[qM]:t.ONE_MINUS_DST_ALPHA,[ZM]:t.CONSTANT_COLOR,[KM]:t.ONE_MINUS_CONSTANT_COLOR,[JM]:t.CONSTANT_ALPHA,[jM]:t.ONE_MINUS_CONSTANT_ALPHA};function ae(D,le,he,be,re,$,we,Ge,bt,ct){if(D===Ai){_===!0&&(Me(t.BLEND),_=!1);return}if(_===!1&&(ne(t.BLEND),_=!0),D!==PM){if(D!==m||ct!==C){if((f!==hs||x!==hs)&&(t.blendEquation(t.FUNC_ADD),f=hs,x=hs),ct)switch(D){case Ks:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case sx:t.blendFunc(t.ONE,t.ONE);break;case rx:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case ox:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Ks:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case sx:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case rx:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ox:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}v=null,y=null,L=null,w=null,T.set(0,0,0),R=0,m=D,C=ct}return}re=re||le,$=$||he,we=we||be,(le!==f||re!==x)&&(t.blendEquationSeparate(Mt[le],Mt[re]),f=le,x=re),(he!==v||be!==y||$!==L||we!==w)&&(t.blendFuncSeparate(E[he],E[be],E[$],E[we]),v=he,y=be,L=$,w=we),(Ge.equals(T)===!1||bt!==R)&&(t.blendColor(Ge.r,Ge.g,Ge.b,bt),T.copy(Ge),R=bt),m=D,C=!1}function Q(D,le){D.side===Hn?Me(t.CULL_FACE):ne(t.CULL_FACE);let he=D.side===ya;le&&(he=!he),J(he),D.blending===Ks&&D.transparent===!1?ae(Ai):ae(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),s.setMask(D.colorWrite);let be=D.stencilWrite;o.setTest(be),be&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ie(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ne(t.SAMPLE_ALPHA_TO_COVERAGE):Me(t.SAMPLE_ALPHA_TO_COVERAGE)}function J(D){M!==D&&(D?t.frontFace(t.CW):t.frontFace(t.CCW),M=D)}function K(D){D!==RM?(ne(t.CULL_FACE),D!==I&&(D===nx?t.cullFace(t.BACK):D===DM?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Me(t.CULL_FACE),I=D}function fe(D){D!==N&&(H&&t.lineWidth(D),N=D)}function ie(D,le,he){D?(ne(t.POLYGON_OFFSET_FILL),(G!==le||X!==he)&&(t.polygonOffset(le,he),G=le,X=he)):Me(t.POLYGON_OFFSET_FILL)}function de(D){D?ne(t.SCISSOR_TEST):Me(t.SCISSOR_TEST)}function Ve(D){D===void 0&&(D=t.TEXTURE0+q-1),ue!==D&&(t.activeTexture(D),ue=D)}function He(D,le,he){he===void 0&&(ue===null?he=t.TEXTURE0+q-1:he=ue);let be=pe[he];be===void 0&&(be={type:void 0,texture:void 0},pe[he]=be),(be.type!==D||be.texture!==le)&&(ue!==he&&(t.activeTexture(he),ue=he),t.bindTexture(D,le||Z[D]),be.type=D,be.texture=le)}function A(){let D=pe[ue];D!==void 0&&D.type!==void 0&&(t.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function S(){try{t.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function O(){try{t.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function V(){try{t.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function te(){try{t.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function W(){try{t.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ee(){try{t.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ce(){try{t.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ae(){try{t.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Te(){try{t.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function se(){try{t.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ye(D){je.equals(D)===!1&&(t.scissor(D.x,D.y,D.z,D.w),je.copy(D))}function Oe(D){ft.equals(D)===!1&&(t.viewport(D.x,D.y,D.z,D.w),ft.copy(D))}function Ie(D,le){let he=u.get(le);he===void 0&&(he=new WeakMap,u.set(le,he));let be=he.get(D);be===void 0&&(be=t.getUniformBlockIndex(le,D.name),he.set(D,be))}function ge(D,le){let be=u.get(le).get(D);l.get(le)!==be&&(t.uniformBlockBinding(le,be,D.__bindingPointIndex),l.set(le,be))}function Ye(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),r.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),c={},ue=null,pe={},h={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,v=null,y=null,x=null,L=null,w=null,T=new Je(0,0,0),R=0,C=!1,M=null,I=null,N=null,G=null,X=null,je.set(0,0,t.canvas.width,t.canvas.height),ft.set(0,0,t.canvas.width,t.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:ne,disable:Me,bindFramebuffer:Re,drawBuffers:Le,useProgram:tt,setBlending:ae,setMaterial:Q,setFlipSided:J,setCullFace:K,setLineWidth:fe,setPolygonOffset:ie,setScissorTest:de,activeTexture:Ve,bindTexture:He,unbindTexture:A,compressedTexImage2D:S,compressedTexImage3D:O,texImage2D:Te,texImage3D:se,updateUBOMapping:Ie,uniformBlockBinding:ge,texStorage2D:ce,texStorage3D:Ae,texSubImage2D:V,texSubImage3D:te,compressedTexSubImage2D:W,compressedTexSubImage3D:Ee,scissor:ye,viewport:Oe,reset:Ye}}function fR(t,e,a,n,i,s,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new xe,c=new WeakMap,h,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,S){return p?new OffscreenCanvas(A,S):nu("canvas")}function _(A,S,O){let V=1,te=He(A);if((te.width>O||te.height>O)&&(V=O/Math.max(te.width,te.height)),V<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let W=Math.floor(V*te.width),Ee=Math.floor(V*te.height);h===void 0&&(h=g(W,Ee));let ce=S?g(W,Ee):h;return ce.width=W,ce.height=Ee,ce.getContext("2d").drawImage(A,0,0,W,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+W+"x"+Ee+")."),ce}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),A;return A}function m(A){return A.generateMipmaps}function f(A){t.generateMipmap(A)}function v(A){return A.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?t.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function y(A,S,O,V,te=!1){if(A!==null){if(t[A]!==void 0)return t[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let W=S;if(S===t.RED&&(O===t.FLOAT&&(W=t.R32F),O===t.HALF_FLOAT&&(W=t.R16F),O===t.UNSIGNED_BYTE&&(W=t.R8)),S===t.RED_INTEGER&&(O===t.UNSIGNED_BYTE&&(W=t.R8UI),O===t.UNSIGNED_SHORT&&(W=t.R16UI),O===t.UNSIGNED_INT&&(W=t.R32UI),O===t.BYTE&&(W=t.R8I),O===t.SHORT&&(W=t.R16I),O===t.INT&&(W=t.R32I)),S===t.RG&&(O===t.FLOAT&&(W=t.RG32F),O===t.HALF_FLOAT&&(W=t.RG16F),O===t.UNSIGNED_BYTE&&(W=t.RG8)),S===t.RG_INTEGER&&(O===t.UNSIGNED_BYTE&&(W=t.RG8UI),O===t.UNSIGNED_SHORT&&(W=t.RG16UI),O===t.UNSIGNED_INT&&(W=t.RG32UI),O===t.BYTE&&(W=t.RG8I),O===t.SHORT&&(W=t.RG16I),O===t.INT&&(W=t.RG32I)),S===t.RGB_INTEGER&&(O===t.UNSIGNED_BYTE&&(W=t.RGB8UI),O===t.UNSIGNED_SHORT&&(W=t.RGB16UI),O===t.UNSIGNED_INT&&(W=t.RGB32UI),O===t.BYTE&&(W=t.RGB8I),O===t.SHORT&&(W=t.RGB16I),O===t.INT&&(W=t.RGB32I)),S===t.RGBA_INTEGER&&(O===t.UNSIGNED_BYTE&&(W=t.RGBA8UI),O===t.UNSIGNED_SHORT&&(W=t.RGBA16UI),O===t.UNSIGNED_INT&&(W=t.RGBA32UI),O===t.BYTE&&(W=t.RGBA8I),O===t.SHORT&&(W=t.RGBA16I),O===t.INT&&(W=t.RGBA32I)),S===t.RGB&&(O===t.UNSIGNED_INT_5_9_9_9_REV&&(W=t.RGB9_E5),O===t.UNSIGNED_INT_10F_11F_11F_REV&&(W=t.R11F_G11F_B10F)),S===t.RGBA){let Ee=te?tu:rt.getTransfer(V);O===t.FLOAT&&(W=t.RGBA32F),O===t.HALF_FLOAT&&(W=t.RGBA16F),O===t.UNSIGNED_BYTE&&(W=Ee===pt?t.SRGB8_ALPHA8:t.RGBA8),O===t.UNSIGNED_SHORT_4_4_4_4&&(W=t.RGBA4),O===t.UNSIGNED_SHORT_5_5_5_1&&(W=t.RGB5_A1)}return(W===t.R16F||W===t.R32F||W===t.RG16F||W===t.RG32F||W===t.RGBA16F||W===t.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function x(A,S){let O;return A?S===null||S===ys||S===Ro?O=t.DEPTH24_STENCIL8:S===Vn?O=t.DEPTH32F_STENCIL8:S===Eo&&(O=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ys||S===Ro?O=t.DEPTH_COMPONENT24:S===Vn?O=t.DEPTH_COMPONENT32F:S===Eo&&(O=t.DEPTH_COMPONENT16),O}function L(A,S){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==hn&&A.minFilter!==bn?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function w(A){let S=A.target;S.removeEventListener("dispose",w),R(S),S.isVideoTexture&&c.delete(S)}function T(A){let S=A.target;S.removeEventListener("dispose",T),M(S)}function R(A){let S=n.get(A);if(S.__webglInit===void 0)return;let O=A.source,V=d.get(O);if(V){let te=V[S.__cacheKey];te.usedTimes--,te.usedTimes===0&&C(A),Object.keys(V).length===0&&d.delete(O)}n.remove(A)}function C(A){let S=n.get(A);t.deleteTexture(S.__webglTexture);let O=A.source,V=d.get(O);delete V[S.__cacheKey],r.memory.textures--}function M(A){let S=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(S.__webglFramebuffer[V]))for(let te=0;te<S.__webglFramebuffer[V].length;te++)t.deleteFramebuffer(S.__webglFramebuffer[V][te]);else t.deleteFramebuffer(S.__webglFramebuffer[V]);S.__webglDepthbuffer&&t.deleteRenderbuffer(S.__webglDepthbuffer[V])}else{if(Array.isArray(S.__webglFramebuffer))for(let V=0;V<S.__webglFramebuffer.length;V++)t.deleteFramebuffer(S.__webglFramebuffer[V]);else t.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&t.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&t.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let V=0;V<S.__webglColorRenderbuffer.length;V++)S.__webglColorRenderbuffer[V]&&t.deleteRenderbuffer(S.__webglColorRenderbuffer[V]);S.__webglDepthRenderbuffer&&t.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let O=A.textures;for(let V=0,te=O.length;V<te;V++){let W=n.get(O[V]);W.__webglTexture&&(t.deleteTexture(W.__webglTexture),r.memory.textures--),n.remove(O[V])}n.remove(A)}let I=0;function N(){I=0}function G(){let A=I;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),I+=1,A}function X(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function q(A,S){let O=n.get(A);if(A.isVideoTexture&&de(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&O.__version!==A.version){let V=A.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(O,A,S);return}}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);a.bindTexture(t.TEXTURE_2D,O.__webglTexture,t.TEXTURE0+S)}function H(A,S){let O=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){Z(O,A,S);return}a.bindTexture(t.TEXTURE_2D_ARRAY,O.__webglTexture,t.TEXTURE0+S)}function j(A,S){let O=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){Z(O,A,S);return}a.bindTexture(t.TEXTURE_3D,O.__webglTexture,t.TEXTURE0+S)}function F(A,S){let O=n.get(A);if(A.version>0&&O.__version!==A.version){ne(O,A,S);return}a.bindTexture(t.TEXTURE_CUBE_MAP,O.__webglTexture,t.TEXTURE0+S)}let ue={[Kf]:t.REPEAT,[ds]:t.CLAMP_TO_EDGE,[Jf]:t.MIRRORED_REPEAT},pe={[hn]:t.NEAREST,[ob]:t.NEAREST_MIPMAP_NEAREST,[wu]:t.NEAREST_MIPMAP_LINEAR,[bn]:t.LINEAR,[Dd]:t.LINEAR_MIPMAP_NEAREST,[vs]:t.LINEAR_MIPMAP_LINEAR},_e={[fb]:t.NEVER,[xb]:t.ALWAYS,[db]:t.LESS,[yx]:t.LEQUAL,[hb]:t.EQUAL,[gb]:t.GEQUAL,[pb]:t.GREATER,[mb]:t.NOTEQUAL};function ke(A,S){if(S.type===Vn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===bn||S.magFilter===Dd||S.magFilter===wu||S.magFilter===vs||S.minFilter===bn||S.minFilter===Dd||S.minFilter===wu||S.minFilter===vs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(A,t.TEXTURE_WRAP_S,ue[S.wrapS]),t.texParameteri(A,t.TEXTURE_WRAP_T,ue[S.wrapT]),(A===t.TEXTURE_3D||A===t.TEXTURE_2D_ARRAY)&&t.texParameteri(A,t.TEXTURE_WRAP_R,ue[S.wrapR]),t.texParameteri(A,t.TEXTURE_MAG_FILTER,pe[S.magFilter]),t.texParameteri(A,t.TEXTURE_MIN_FILTER,pe[S.minFilter]),S.compareFunction&&(t.texParameteri(A,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(A,t.TEXTURE_COMPARE_FUNC,_e[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===hn||S.minFilter!==wu&&S.minFilter!==vs||S.type===Vn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");t.texParameterf(A,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function je(A,S){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",w));let V=S.source,te=d.get(V);te===void 0&&(te={},d.set(V,te));let W=X(S);if(W!==A.__cacheKey){te[W]===void 0&&(te[W]={texture:t.createTexture(),usedTimes:0},r.memory.textures++,O=!0),te[W].usedTimes++;let Ee=te[A.__cacheKey];Ee!==void 0&&(te[A.__cacheKey].usedTimes--,Ee.usedTimes===0&&C(S)),A.__cacheKey=W,A.__webglTexture=te[W].texture}return O}function ft(A,S,O){return Math.floor(Math.floor(A/O)/S)}function st(A,S,O,V){let W=A.updateRanges;if(W.length===0)a.texSubImage2D(t.TEXTURE_2D,0,0,0,S.width,S.height,O,V,S.data);else{W.sort((se,ye)=>se.start-ye.start);let Ee=0;for(let se=1;se<W.length;se++){let ye=W[Ee],Oe=W[se],Ie=ye.start+ye.count,ge=ft(Oe.start,S.width,4),Ye=ft(ye.start,S.width,4);Oe.start<=Ie+1&&ge===Ye&&ft(Oe.start+Oe.count-1,S.width,4)===ge?ye.count=Math.max(ye.count,Oe.start+Oe.count-ye.start):(++Ee,W[Ee]=Oe)}W.length=Ee+1;let ce=t.getParameter(t.UNPACK_ROW_LENGTH),Ae=t.getParameter(t.UNPACK_SKIP_PIXELS),Te=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,S.width);for(let se=0,ye=W.length;se<ye;se++){let Oe=W[se],Ie=Math.floor(Oe.start/4),ge=Math.ceil(Oe.count/4),Ye=Ie%S.width,D=Math.floor(Ie/S.width),le=ge,he=1;t.pixelStorei(t.UNPACK_SKIP_PIXELS,Ye),t.pixelStorei(t.UNPACK_SKIP_ROWS,D),a.texSubImage2D(t.TEXTURE_2D,0,Ye,D,le,he,O,V,S.data)}A.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,ce),t.pixelStorei(t.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(t.UNPACK_SKIP_ROWS,Te)}}function Z(A,S,O){let V=t.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(V=t.TEXTURE_2D_ARRAY),S.isData3DTexture&&(V=t.TEXTURE_3D);let te=je(A,S),W=S.source;a.bindTexture(V,A.__webglTexture,t.TEXTURE0+O);let Ee=n.get(W);if(W.version!==Ee.__version||te===!0){a.activeTexture(t.TEXTURE0+O);let ce=rt.getPrimaries(rt.workingColorSpace),Ae=S.colorSpace===wi?null:rt.getPrimaries(S.colorSpace),Te=S.colorSpace===wi||ce===Ae?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let se=_(S.image,!1,i.maxTextureSize);se=Ve(S,se);let ye=s.convert(S.format,S.colorSpace),Oe=s.convert(S.type),Ie=y(S.internalFormat,ye,Oe,S.colorSpace,S.isVideoTexture);ke(V,S);let ge,Ye=S.mipmaps,D=S.isVideoTexture!==!0,le=Ee.__version===void 0||te===!0,he=W.dataReady,be=L(S,se);if(S.isDepthTexture)Ie=x(S.format===Do,S.type),le&&(D?a.texStorage2D(t.TEXTURE_2D,1,Ie,se.width,se.height):a.texImage2D(t.TEXTURE_2D,0,Ie,se.width,se.height,0,ye,Oe,null));else if(S.isDataTexture)if(Ye.length>0){D&&le&&a.texStorage2D(t.TEXTURE_2D,be,Ie,Ye[0].width,Ye[0].height);for(let re=0,$=Ye.length;re<$;re++)ge=Ye[re],D?he&&a.texSubImage2D(t.TEXTURE_2D,re,0,0,ge.width,ge.height,ye,Oe,ge.data):a.texImage2D(t.TEXTURE_2D,re,Ie,ge.width,ge.height,0,ye,Oe,ge.data);S.generateMipmaps=!1}else D?(le&&a.texStorage2D(t.TEXTURE_2D,be,Ie,se.width,se.height),he&&st(S,se,ye,Oe)):a.texImage2D(t.TEXTURE_2D,0,Ie,se.width,se.height,0,ye,Oe,se.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){D&&le&&a.texStorage3D(t.TEXTURE_2D_ARRAY,be,Ie,Ye[0].width,Ye[0].height,se.depth);for(let re=0,$=Ye.length;re<$;re++)if(ge=Ye[re],S.format!==pn)if(ye!==null)if(D){if(he)if(S.layerUpdates.size>0){let we=Ax(ge.width,ge.height,S.format,S.type);for(let Ge of S.layerUpdates){let bt=ge.data.subarray(Ge*we/ge.data.BYTES_PER_ELEMENT,(Ge+1)*we/ge.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,re,0,0,Ge,ge.width,ge.height,1,ye,bt)}S.clearLayerUpdates()}else a.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,re,0,0,0,ge.width,ge.height,se.depth,ye,ge.data)}else a.compressedTexImage3D(t.TEXTURE_2D_ARRAY,re,Ie,ge.width,ge.height,se.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?he&&a.texSubImage3D(t.TEXTURE_2D_ARRAY,re,0,0,0,ge.width,ge.height,se.depth,ye,Oe,ge.data):a.texImage3D(t.TEXTURE_2D_ARRAY,re,Ie,ge.width,ge.height,se.depth,0,ye,Oe,ge.data)}else{D&&le&&a.texStorage2D(t.TEXTURE_2D,be,Ie,Ye[0].width,Ye[0].height);for(let re=0,$=Ye.length;re<$;re++)ge=Ye[re],S.format!==pn?ye!==null?D?he&&a.compressedTexSubImage2D(t.TEXTURE_2D,re,0,0,ge.width,ge.height,ye,ge.data):a.compressedTexImage2D(t.TEXTURE_2D,re,Ie,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?he&&a.texSubImage2D(t.TEXTURE_2D,re,0,0,ge.width,ge.height,ye,Oe,ge.data):a.texImage2D(t.TEXTURE_2D,re,Ie,ge.width,ge.height,0,ye,Oe,ge.data)}else if(S.isDataArrayTexture)if(D){if(le&&a.texStorage3D(t.TEXTURE_2D_ARRAY,be,Ie,se.width,se.height,se.depth),he)if(S.layerUpdates.size>0){let re=Ax(se.width,se.height,S.format,S.type);for(let $ of S.layerUpdates){let we=se.data.subarray($*re/se.data.BYTES_PER_ELEMENT,($+1)*re/se.data.BYTES_PER_ELEMENT);a.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,$,se.width,se.height,1,ye,Oe,we)}S.clearLayerUpdates()}else a.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ye,Oe,se.data)}else a.texImage3D(t.TEXTURE_2D_ARRAY,0,Ie,se.width,se.height,se.depth,0,ye,Oe,se.data);else if(S.isData3DTexture)D?(le&&a.texStorage3D(t.TEXTURE_3D,be,Ie,se.width,se.height,se.depth),he&&a.texSubImage3D(t.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ye,Oe,se.data)):a.texImage3D(t.TEXTURE_3D,0,Ie,se.width,se.height,se.depth,0,ye,Oe,se.data);else if(S.isFramebufferTexture){if(le)if(D)a.texStorage2D(t.TEXTURE_2D,be,Ie,se.width,se.height);else{let re=se.width,$=se.height;for(let we=0;we<be;we++)a.texImage2D(t.TEXTURE_2D,we,Ie,re,$,0,ye,Oe,null),re>>=1,$>>=1}}else if(Ye.length>0){if(D&&le){let re=He(Ye[0]);a.texStorage2D(t.TEXTURE_2D,be,Ie,re.width,re.height)}for(let re=0,$=Ye.length;re<$;re++)ge=Ye[re],D?he&&a.texSubImage2D(t.TEXTURE_2D,re,0,0,ye,Oe,ge):a.texImage2D(t.TEXTURE_2D,re,Ie,ye,Oe,ge);S.generateMipmaps=!1}else if(D){if(le){let re=He(se);a.texStorage2D(t.TEXTURE_2D,be,Ie,re.width,re.height)}he&&a.texSubImage2D(t.TEXTURE_2D,0,0,0,ye,Oe,se)}else a.texImage2D(t.TEXTURE_2D,0,Ie,ye,Oe,se);m(S)&&f(V),Ee.__version=W.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function ne(A,S,O){if(S.image.length!==6)return;let V=je(A,S),te=S.source;a.bindTexture(t.TEXTURE_CUBE_MAP,A.__webglTexture,t.TEXTURE0+O);let W=n.get(te);if(te.version!==W.__version||V===!0){a.activeTexture(t.TEXTURE0+O);let Ee=rt.getPrimaries(rt.workingColorSpace),ce=S.colorSpace===wi?null:rt.getPrimaries(S.colorSpace),Ae=S.colorSpace===wi||Ee===ce?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let Te=S.isCompressedTexture||S.image[0].isCompressedTexture,se=S.image[0]&&S.image[0].isDataTexture,ye=[];for(let $=0;$<6;$++)!Te&&!se?ye[$]=_(S.image[$],!0,i.maxCubemapSize):ye[$]=se?S.image[$].image:S.image[$],ye[$]=Ve(S,ye[$]);let Oe=ye[0],Ie=s.convert(S.format,S.colorSpace),ge=s.convert(S.type),Ye=y(S.internalFormat,Ie,ge,S.colorSpace),D=S.isVideoTexture!==!0,le=W.__version===void 0||V===!0,he=te.dataReady,be=L(S,Oe);ke(t.TEXTURE_CUBE_MAP,S);let re;if(Te){D&&le&&a.texStorage2D(t.TEXTURE_CUBE_MAP,be,Ye,Oe.width,Oe.height);for(let $=0;$<6;$++){re=ye[$].mipmaps;for(let we=0;we<re.length;we++){let Ge=re[we];S.format!==pn?Ie!==null?D?he&&a.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+$,we,0,0,Ge.width,Ge.height,Ie,Ge.data):a.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+$,we,Ye,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?he&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+$,we,0,0,Ge.width,Ge.height,Ie,ge,Ge.data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+$,we,Ye,Ge.width,Ge.height,0,Ie,ge,Ge.data)}}}else{if(re=S.mipmaps,D&&le){re.length>0&&be++;let $=He(ye[0]);a.texStorage2D(t.TEXTURE_CUBE_MAP,be,Ye,$.width,$.height)}for(let $=0;$<6;$++)if(se){D?he&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,ye[$].width,ye[$].height,Ie,ge,ye[$].data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ye,ye[$].width,ye[$].height,0,Ie,ge,ye[$].data);for(let we=0;we<re.length;we++){let bt=re[we].image[$].image;D?he&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+$,we+1,0,0,bt.width,bt.height,Ie,ge,bt.data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+$,we+1,Ye,bt.width,bt.height,0,Ie,ge,bt.data)}}else{D?he&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Ie,ge,ye[$]):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ye,Ie,ge,ye[$]);for(let we=0;we<re.length;we++){let Ge=re[we];D?he&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+$,we+1,0,0,Ie,ge,Ge.image[$]):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+$,we+1,Ye,Ie,ge,Ge.image[$])}}}m(S)&&f(t.TEXTURE_CUBE_MAP),W.__version=te.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Me(A,S,O,V,te,W){let Ee=s.convert(O.format,O.colorSpace),ce=s.convert(O.type),Ae=y(O.internalFormat,Ee,ce,O.colorSpace),Te=n.get(S),se=n.get(O);if(se.__renderTarget=S,!Te.__hasExternalTextures){let ye=Math.max(1,S.width>>W),Oe=Math.max(1,S.height>>W);te===t.TEXTURE_3D||te===t.TEXTURE_2D_ARRAY?a.texImage3D(te,W,Ae,ye,Oe,S.depth,0,Ee,ce,null):a.texImage2D(te,W,Ae,ye,Oe,0,Ee,ce,null)}a.bindFramebuffer(t.FRAMEBUFFER,A),ie(S)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,V,te,se.__webglTexture,0,fe(S)):(te===t.TEXTURE_2D||te>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,V,te,se.__webglTexture,W),a.bindFramebuffer(t.FRAMEBUFFER,null)}function Re(A,S,O){if(t.bindRenderbuffer(t.RENDERBUFFER,A),S.depthBuffer){let V=S.depthTexture,te=V&&V.isDepthTexture?V.type:null,W=x(S.stencilBuffer,te),Ee=S.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ce=fe(S);ie(S)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ce,W,S.width,S.height):O?t.renderbufferStorageMultisample(t.RENDERBUFFER,ce,W,S.width,S.height):t.renderbufferStorage(t.RENDERBUFFER,W,S.width,S.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Ee,t.RENDERBUFFER,A)}else{let V=S.textures;for(let te=0;te<V.length;te++){let W=V[te],Ee=s.convert(W.format,W.colorSpace),ce=s.convert(W.type),Ae=y(W.internalFormat,Ee,ce,W.colorSpace),Te=fe(S);O&&ie(S)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Te,Ae,S.width,S.height):ie(S)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Te,Ae,S.width,S.height):t.renderbufferStorage(t.RENDERBUFFER,Ae,S.width,S.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Le(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(a.bindFramebuffer(t.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let V=n.get(S.depthTexture);V.__renderTarget=S,(!V.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),q(S.depthTexture,0);let te=V.__webglTexture,W=fe(S);if(S.depthTexture.format===vo)ie(S)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,te,0,W):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,te,0);else if(S.depthTexture.format===Do)ie(S)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,te,0,W):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function tt(A){let S=n.get(A),O=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let V=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),V){let te=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,V.removeEventListener("dispose",te)};V.addEventListener("dispose",te),S.__depthDisposeCallback=te}S.__boundDepthTexture=V}if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let V=A.texture.mipmaps;V&&V.length>0?Le(S.__webglFramebuffer[0],A):Le(S.__webglFramebuffer,A)}else if(O){S.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(a.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer[V]),S.__webglDepthbuffer[V]===void 0)S.__webglDepthbuffer[V]=t.createRenderbuffer(),Re(S.__webglDepthbuffer[V],A,!1);else{let te=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,W=S.__webglDepthbuffer[V];t.bindRenderbuffer(t.RENDERBUFFER,W),t.framebufferRenderbuffer(t.FRAMEBUFFER,te,t.RENDERBUFFER,W)}}else{let V=A.texture.mipmaps;if(V&&V.length>0?a.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer[0]):a.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=t.createRenderbuffer(),Re(S.__webglDepthbuffer,A,!1);else{let te=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,W=S.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,W),t.framebufferRenderbuffer(t.FRAMEBUFFER,te,t.RENDERBUFFER,W)}}a.bindFramebuffer(t.FRAMEBUFFER,null)}function Mt(A,S,O){let V=n.get(A);S!==void 0&&Me(V.__webglFramebuffer,A,A.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),O!==void 0&&tt(A)}function E(A){let S=A.texture,O=n.get(A),V=n.get(S);A.addEventListener("dispose",T);let te=A.textures,W=A.isWebGLCubeRenderTarget===!0,Ee=te.length>1;if(Ee||(V.__webglTexture===void 0&&(V.__webglTexture=t.createTexture()),V.__version=S.version,r.memory.textures++),W){O.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer[ce]=[];for(let Ae=0;Ae<S.mipmaps.length;Ae++)O.__webglFramebuffer[ce][Ae]=t.createFramebuffer()}else O.__webglFramebuffer[ce]=t.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer=[];for(let ce=0;ce<S.mipmaps.length;ce++)O.__webglFramebuffer[ce]=t.createFramebuffer()}else O.__webglFramebuffer=t.createFramebuffer();if(Ee)for(let ce=0,Ae=te.length;ce<Ae;ce++){let Te=n.get(te[ce]);Te.__webglTexture===void 0&&(Te.__webglTexture=t.createTexture(),r.memory.textures++)}if(A.samples>0&&ie(A)===!1){O.__webglMultisampledFramebuffer=t.createFramebuffer(),O.__webglColorRenderbuffer=[],a.bindFramebuffer(t.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ce=0;ce<te.length;ce++){let Ae=te[ce];O.__webglColorRenderbuffer[ce]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,O.__webglColorRenderbuffer[ce]);let Te=s.convert(Ae.format,Ae.colorSpace),se=s.convert(Ae.type),ye=y(Ae.internalFormat,Te,se,Ae.colorSpace,A.isXRRenderTarget===!0),Oe=fe(A);t.renderbufferStorageMultisample(t.RENDERBUFFER,Oe,ye,A.width,A.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ce,t.RENDERBUFFER,O.__webglColorRenderbuffer[ce])}t.bindRenderbuffer(t.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=t.createRenderbuffer(),Re(O.__webglDepthRenderbuffer,A,!0)),a.bindFramebuffer(t.FRAMEBUFFER,null)}}if(W){a.bindTexture(t.TEXTURE_CUBE_MAP,V.__webglTexture),ke(t.TEXTURE_CUBE_MAP,S);for(let ce=0;ce<6;ce++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ae=0;Ae<S.mipmaps.length;Ae++)Me(O.__webglFramebuffer[ce][Ae],A,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ae);else Me(O.__webglFramebuffer[ce],A,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);m(S)&&f(t.TEXTURE_CUBE_MAP),a.unbindTexture()}else if(Ee){for(let ce=0,Ae=te.length;ce<Ae;ce++){let Te=te[ce],se=n.get(Te),ye=t.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ye=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),a.bindTexture(ye,se.__webglTexture),ke(ye,Te),Me(O.__webglFramebuffer,A,Te,t.COLOR_ATTACHMENT0+ce,ye,0),m(Te)&&f(ye)}a.unbindTexture()}else{let ce=t.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ce=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),a.bindTexture(ce,V.__webglTexture),ke(ce,S),S.mipmaps&&S.mipmaps.length>0)for(let Ae=0;Ae<S.mipmaps.length;Ae++)Me(O.__webglFramebuffer[Ae],A,S,t.COLOR_ATTACHMENT0,ce,Ae);else Me(O.__webglFramebuffer,A,S,t.COLOR_ATTACHMENT0,ce,0);m(S)&&f(ce),a.unbindTexture()}A.depthBuffer&&tt(A)}function ae(A){let S=A.textures;for(let O=0,V=S.length;O<V;O++){let te=S[O];if(m(te)){let W=v(A),Ee=n.get(te).__webglTexture;a.bindTexture(W,Ee),f(W),a.unbindTexture()}}}let Q=[],J=[];function K(A){if(A.samples>0){if(ie(A)===!1){let S=A.textures,O=A.width,V=A.height,te=t.COLOR_BUFFER_BIT,W=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Ee=n.get(A),ce=S.length>1;if(ce)for(let Te=0;Te<S.length;Te++)a.bindFramebuffer(t.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Te,t.RENDERBUFFER,null),a.bindFramebuffer(t.FRAMEBUFFER,Ee.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Te,t.TEXTURE_2D,null,0);a.bindFramebuffer(t.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);let Ae=A.texture.mipmaps;Ae&&Ae.length>0?a.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):a.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Te=0;Te<S.length;Te++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(te|=t.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(te|=t.STENCIL_BUFFER_BIT)),ce){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Ee.__webglColorRenderbuffer[Te]);let se=n.get(S[Te]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,se,0)}t.blitFramebuffer(0,0,O,V,0,0,O,V,te,t.NEAREST),l===!0&&(Q.length=0,J.length=0,Q.push(t.COLOR_ATTACHMENT0+Te),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Q.push(W),J.push(W),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,J)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Q))}if(a.bindFramebuffer(t.READ_FRAMEBUFFER,null),a.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ce)for(let Te=0;Te<S.length;Te++){a.bindFramebuffer(t.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Te,t.RENDERBUFFER,Ee.__webglColorRenderbuffer[Te]);let se=n.get(S[Te]).__webglTexture;a.bindFramebuffer(t.FRAMEBUFFER,Ee.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Te,t.TEXTURE_2D,se,0)}a.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let S=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[S])}}}function fe(A){return Math.min(i.maxSamples,A.samples)}function ie(A){let S=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function de(A){let S=r.render.frame;c.get(A)!==S&&(c.set(A,S),A.update())}function Ve(A,S){let O=A.colorSpace,V=A.format,te=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==js&&O!==wi&&(rt.getTransfer(O)===pt?(V!==pn||te!==An)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),S}function He(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(u.width=A.naturalWidth||A.width,u.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(u.width=A.displayWidth,u.height=A.displayHeight):(u.width=A.width,u.height=A.height),u}this.allocateTextureUnit=G,this.resetTextureUnits=N,this.setTexture2D=q,this.setTexture2DArray=H,this.setTexture3D=j,this.setTextureCube=F,this.rebindTextures=Mt,this.setupRenderTarget=E,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=ie}function dR(t,e){function a(n,i=wi){let s,r=rt.getTransfer(i);if(n===An)return t.UNSIGNED_BYTE;if(n===Pd)return t.UNSIGNED_SHORT_4_4_4_4;if(n===Bd)return t.UNSIGNED_SHORT_5_5_5_1;if(n===dx)return t.UNSIGNED_INT_5_9_9_9_REV;if(n===hx)return t.UNSIGNED_INT_10F_11F_11F_REV;if(n===cx)return t.BYTE;if(n===fx)return t.SHORT;if(n===Eo)return t.UNSIGNED_SHORT;if(n===Ud)return t.INT;if(n===ys)return t.UNSIGNED_INT;if(n===Vn)return t.FLOAT;if(n===Io)return t.HALF_FLOAT;if(n===px)return t.ALPHA;if(n===mx)return t.RGB;if(n===pn)return t.RGBA;if(n===vo)return t.DEPTH_COMPONENT;if(n===Do)return t.DEPTH_STENCIL;if(n===gx)return t.RED;if(n===Od)return t.RED_INTEGER;if(n===xx)return t.RG;if(n===Nd)return t.RG_INTEGER;if(n===Fd)return t.RGBA_INTEGER;if(n===Eu||n===Iu||n===Ru||n===Du)if(r===pt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Eu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Iu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ru)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Du)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Eu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Iu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ru)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Du)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zd||n===kd||n===Hd||n===Vd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===zd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===kd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gd||n===qd||n===Wd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Gd||n===qd)return r===pt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Wd)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xd||n===Yd||n===Zd||n===Kd||n===Jd||n===jd||n===Qd||n===$d||n===eh||n===th||n===ah||n===nh||n===ih||n===sh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Xd)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yd)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zd)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kd)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jd)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jd)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qd)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$d)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===eh)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===th)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ah)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nh)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ih)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sh)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rh||n===oh||n===lh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===rh)return r===pt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uh||n===ch||n===fh||n===dh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===uh)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ch)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ro?t.UNSIGNED_INT_24_8:t[n]!==void 0?t[n]:null}return{convert:a}}function gR(t,e){function a(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Mx(t)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,v,y,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),h(m,f)):f.isMeshPhongMaterial?(s(m,f),c(m,f)):f.isMeshStandardMaterial?(s(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,x)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),_(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,v,y):f.isSpriteMaterial?u(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,a(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,a(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,a(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===ya&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,a(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===ya&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,a(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,a(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,a(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let v=e.get(f),y=v.envMap,x=v.envMapRotation;y&&(m.envMap.value=y,sr.copy(x),sr.x*=-1,sr.y*=-1,sr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(sr.y*=-1,sr.z*=-1),m.envMapRotation.value.setFromMatrix4(mR.makeRotationFromEuler(sr)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,a(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,a(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,a(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,v,y){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*v,m.scale.value=y*.5,f.map&&(m.map.value=f.map,a(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,a(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,a(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,a(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,a(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,a(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,v){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,a(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,a(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,a(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,a(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,a(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ya&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,a(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,a(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,a(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,a(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,a(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,a(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,a(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){let v=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function xR(t,e,a,n){let i={},s={},r=[],o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let x=y.program;n.uniformBlockBinding(v,x)}function u(v,y){let x=i[v.id];x===void 0&&(g(v),x=c(v),i[v.id]=x,v.addEventListener("dispose",m));let L=y.program;n.updateUBOMapping(v,L);let w=e.render.frame;s[v.id]!==w&&(d(v),s[v.id]=w)}function c(v){let y=h();v.__bindingPointIndex=y;let x=t.createBuffer(),L=v.__size,w=v.usage;return t.bindBuffer(t.UNIFORM_BUFFER,x),t.bufferData(t.UNIFORM_BUFFER,L,w),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,y,x),x}function h(){for(let v=0;v<o;v++)if(r.indexOf(v)===-1)return r.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let y=i[v.id],x=v.uniforms,L=v.__cache;t.bindBuffer(t.UNIFORM_BUFFER,y);for(let w=0,T=x.length;w<T;w++){let R=Array.isArray(x[w])?x[w]:[x[w]];for(let C=0,M=R.length;C<M;C++){let I=R[C];if(p(I,w,C,L)===!0){let N=I.__offset,G=Array.isArray(I.value)?I.value:[I.value],X=0;for(let q=0;q<G.length;q++){let H=G[q],j=_(H);typeof H=="number"||typeof H=="boolean"?(I.__data[0]=H,t.bufferSubData(t.UNIFORM_BUFFER,N+X,I.__data)):H.isMatrix3?(I.__data[0]=H.elements[0],I.__data[1]=H.elements[1],I.__data[2]=H.elements[2],I.__data[3]=0,I.__data[4]=H.elements[3],I.__data[5]=H.elements[4],I.__data[6]=H.elements[5],I.__data[7]=0,I.__data[8]=H.elements[6],I.__data[9]=H.elements[7],I.__data[10]=H.elements[8],I.__data[11]=0):(H.toArray(I.__data,X),X+=j.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,N,I.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(v,y,x,L){let w=v.value,T=y+"_"+x;if(L[T]===void 0)return typeof w=="number"||typeof w=="boolean"?L[T]=w:L[T]=w.clone(),!0;{let R=L[T];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return L[T]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function g(v){let y=v.uniforms,x=0,L=16;for(let T=0,R=y.length;T<R;T++){let C=Array.isArray(y[T])?y[T]:[y[T]];for(let M=0,I=C.length;M<I;M++){let N=C[M],G=Array.isArray(N.value)?N.value:[N.value];for(let X=0,q=G.length;X<q;X++){let H=G[X],j=_(H),F=x%L,ue=F%j.boundary,pe=F+ue;x+=ue,pe!==0&&L-pe<j.storage&&(x+=L-pe),N.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=j.storage}}}let w=x%L;return w>0&&(x+=L-w),v.__size=x,v.__cache={},this}function _(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let x=r.indexOf(y.__bindingPointIndex);r.splice(x,1),t.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function f(){for(let v in i)t.deleteBuffer(i[v]);r=[],i={},s={}}return{bind:l,update:u,dispose:f}}var WT,XT,YT,ZT,KT,JT,jT,QT,$T,ew,tw,aw,nw,iw,sw,rw,ow,lw,uw,cw,fw,dw,hw,pw,mw,gw,xw,vw,yw,_w,Sw,Mw,bw,Cw,Lw,Aw,Tw,ww,Ew,Iw,Rw,Dw,Uw,Pw,Bw,Ow,Nw,Fw,zw,kw,Hw,Vw,Gw,qw,Ww,Xw,Yw,Zw,Kw,Jw,jw,Qw,$w,eE,tE,aE,nE,iE,sE,rE,oE,lE,uE,cE,fE,dE,hE,pE,mE,gE,xE,vE,yE,_E,SE,ME,bE,CE,LE,AE,TE,wE,EE,IE,RE,DE,UE,PE,BE,OE,NE,FE,zE,kE,HE,VE,GE,qE,WE,XE,YE,ZE,KE,JE,jE,QE,$E,eI,tI,aI,nI,iI,sI,rI,oI,lI,uI,cI,fI,dI,hI,pI,mI,gI,xI,vI,yI,_I,SI,MI,bI,Ze,me,Gn,hh,ir,CI,Bo,Tb,or,wx,wb,Ex,Ix,Rx,Dx,rr,Po,Eb,RI,gh,jb,Ub,Qb,$b,e1,Pb,Bb,Ob,Nb,Fb,Px,Bx,Ox,Ux,Oo,w2,E2,Hb,mh,F2,z2,H2,K2,Fx,zx,aR,rR,oR,uR,hR,pR,kx,Hx,sr,mR,xh,t1=Mh(()=>{Tx();Tx();WT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,XT=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,YT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ZT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,KT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,JT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jT=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT )
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN )
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,QT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$T=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,ew=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,aw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nw=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iw=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,sw=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,rw=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ow=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cw=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fw=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,dw=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hw=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,pw=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,mw=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,gw=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,xw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_w=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bw=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Cw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,Lw=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Aw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tw=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ww=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ew=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Iw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dw=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Uw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bw=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ow=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Nw=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Fw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zw=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hw=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vw=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Gw=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,qw=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ww=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Xw=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$w=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,eE=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,aE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,iE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rE=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,oE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,uE=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,cE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hE=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,pE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yE=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,_E=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,SE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ME=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,CE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,LE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,AE=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;

		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,TE=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,wE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,EE=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,IE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,RE=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,DE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,UE=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,PE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,BE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,OE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,NE=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,FE=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,zE=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,kE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,HE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,VE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,GE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,WE=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,XE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,YE=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ZE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,JE=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,jE=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,QE=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,$E=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,eI=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tI=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aI=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,nI=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,iI=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,sI=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rI=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,oI=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lI=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,uI=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cI=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,fI=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,dI=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hI=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pI=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,mI=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gI=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xI=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vI=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,yI=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_I=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,SI=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,MI=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,bI=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ze={alphahash_fragment:WT,alphahash_pars_fragment:XT,alphamap_fragment:YT,alphamap_pars_fragment:ZT,alphatest_fragment:KT,alphatest_pars_fragment:JT,aomap_fragment:jT,aomap_pars_fragment:QT,batching_pars_vertex:$T,batching_vertex:ew,begin_vertex:tw,beginnormal_vertex:aw,bsdfs:nw,iridescence_fragment:iw,bumpmap_pars_fragment:sw,clipping_planes_fragment:rw,clipping_planes_pars_fragment:ow,clipping_planes_pars_vertex:lw,clipping_planes_vertex:uw,color_fragment:cw,color_pars_fragment:fw,color_pars_vertex:dw,color_vertex:hw,common:pw,cube_uv_reflection_fragment:mw,defaultnormal_vertex:gw,displacementmap_pars_vertex:xw,displacementmap_vertex:vw,emissivemap_fragment:yw,emissivemap_pars_fragment:_w,colorspace_fragment:Sw,colorspace_pars_fragment:Mw,envmap_fragment:bw,envmap_common_pars_fragment:Cw,envmap_pars_fragment:Lw,envmap_pars_vertex:Aw,envmap_physical_pars_fragment:Nw,envmap_vertex:Tw,fog_vertex:ww,fog_pars_vertex:Ew,fog_fragment:Iw,fog_pars_fragment:Rw,gradientmap_pars_fragment:Dw,lightmap_pars_fragment:Uw,lights_lambert_fragment:Pw,lights_lambert_pars_fragment:Bw,lights_pars_begin:Ow,lights_toon_fragment:Fw,lights_toon_pars_fragment:zw,lights_phong_fragment:kw,lights_phong_pars_fragment:Hw,lights_physical_fragment:Vw,lights_physical_pars_fragment:Gw,lights_fragment_begin:qw,lights_fragment_maps:Ww,lights_fragment_end:Xw,logdepthbuf_fragment:Yw,logdepthbuf_pars_fragment:Zw,logdepthbuf_pars_vertex:Kw,logdepthbuf_vertex:Jw,map_fragment:jw,map_pars_fragment:Qw,map_particle_fragment:$w,map_particle_pars_fragment:eE,metalnessmap_fragment:tE,metalnessmap_pars_fragment:aE,morphinstance_vertex:nE,morphcolor_vertex:iE,morphnormal_vertex:sE,morphtarget_pars_vertex:rE,morphtarget_vertex:oE,normal_fragment_begin:lE,normal_fragment_maps:uE,normal_pars_fragment:cE,normal_pars_vertex:fE,normal_vertex:dE,normalmap_pars_fragment:hE,clearcoat_normal_fragment_begin:pE,clearcoat_normal_fragment_maps:mE,clearcoat_pars_fragment:gE,iridescence_pars_fragment:xE,opaque_fragment:vE,packing:yE,premultiplied_alpha_fragment:_E,project_vertex:SE,dithering_fragment:ME,dithering_pars_fragment:bE,roughnessmap_fragment:CE,roughnessmap_pars_fragment:LE,shadowmap_pars_fragment:AE,shadowmap_pars_vertex:TE,shadowmap_vertex:wE,shadowmask_pars_fragment:EE,skinbase_vertex:IE,skinning_pars_vertex:RE,skinning_vertex:DE,skinnormal_vertex:UE,specularmap_fragment:PE,specularmap_pars_fragment:BE,tonemapping_fragment:OE,tonemapping_pars_fragment:NE,transmission_fragment:FE,transmission_pars_fragment:zE,uv_pars_fragment:kE,uv_pars_vertex:HE,uv_vertex:VE,worldpos_vertex:GE,background_vert:qE,background_frag:WE,backgroundCube_vert:XE,backgroundCube_frag:YE,cube_vert:ZE,cube_frag:KE,depth_vert:JE,depth_frag:jE,distanceRGBA_vert:QE,distanceRGBA_frag:$E,equirect_vert:eI,equirect_frag:tI,linedashed_vert:aI,linedashed_frag:nI,meshbasic_vert:iI,meshbasic_frag:sI,meshlambert_vert:rI,meshlambert_frag:oI,meshmatcap_vert:lI,meshmatcap_frag:uI,meshnormal_vert:cI,meshnormal_frag:fI,meshphong_vert:dI,meshphong_frag:hI,meshphysical_vert:pI,meshphysical_frag:mI,meshtoon_vert:gI,meshtoon_frag:xI,points_vert:vI,points_frag:yI,shadow_vert:_I,shadow_frag:SI,sprite_vert:MI,sprite_frag:bI},me={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Gn={basic:{uniforms:ha([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:ha([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Je(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:ha([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:ha([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:ha([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Je(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:ha([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:ha([me.points,me.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:ha([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:ha([me.common,me.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:ha([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:ha([me.sprite,me.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:ha([me.common,me.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:ha([me.lights,me.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Gn.physical={uniforms:ha([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};hh={r:0,b:0,g:0},ir=new Cn,CI=new Ht;Bo=4,Tb=[.125,.215,.35,.446,.526,.582],or=20,wx=new Au,wb=new Je,Ex=null,Ix=0,Rx=0,Dx=!1,rr=(1+Math.sqrt(5))/2,Po=1/rr,Eb=[new P(-rr,Po,0),new P(rr,Po,0),new P(-Po,0,rr),new P(Po,0,rr),new P(0,rr,-Po),new P(0,rr,Po),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],RI=new P,gh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,a=0,n=.1,i=100,s={}){let{size:r=256,position:o=RI}=s;Ex=this._renderer.getRenderTarget(),Ix=this._renderer.getActiveCubeFace(),Rx=this._renderer.getActiveMipmapLevel(),Dx=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),a>0&&this._blur(l,0,0,a),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,a=null){return this._fromTexture(e,a)}fromCubemap(e,a=null){return this._fromTexture(e,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Db(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rb(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ex,Ix,Rx),this._renderer.xr.enabled=Dx,e.scissorTest=!1,ph(e,0,0,e.width,e.height)}_fromTexture(e,a){e.mapping===tr||e.mapping===ar?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ex=this._renderer.getRenderTarget(),Ix=this._renderer.getActiveCubeFace(),Rx=this._renderer.getActiveMipmapLevel(),Dx=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=a||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),a=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:Io,format:pn,colorSpace:js,depthBuffer:!1},i=Ib(e,a,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==a){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ib(e,a,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=DI(s)),this._blurMaterial=UI(s,e,a)}return i}_compileMaterial(e){let a=new Ra(this._lodPlanes[0],e);this._renderer.compile(a,wx)}_sceneToCubeUV(e,a,n,i,s){let l=new fa(90,1,a,n),u=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(wb),h.toneMapping=Ti,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));let _=new ru({name:"PMREM.Background",side:ya,depthWrite:!1,depthTest:!1}),m=new Ra(new Mo,_),f=!1,v=e.background;v?v.isColor&&(_.color.copy(v),e.background=null,f=!0):(_.color.copy(wb),f=!0);for(let y=0;y<6;y++){let x=y%3;x===0?(l.up.set(0,u[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+c[y],s.y,s.z)):x===1?(l.up.set(0,0,u[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+c[y],s.z)):(l.up.set(0,u[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+c[y]));let L=this._cubeSize;ph(i,x*L,y>2?L:0,L,L),h.setRenderTarget(i),f&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=d,e.background=v}_textureToCubeUV(e,a){let n=this._renderer,i=e.mapping===tr||e.mapping===ar;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Db()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rb());let s=i?this._cubemapMaterial:this._equirectMaterial,r=new Ra(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;ph(a,0,0,3*l,2*l),n.setRenderTarget(a),n.render(r,wx)}_applyPMREM(e){let a=this._renderer,n=a.autoClear;a.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Eb[(i-s-1)%Eb.length];this._blur(e,s-1,s,r,o)}a.autoClear=n}_blur(e,a,n,i,s){let r=this._pingPongRenderTarget;this._halfBlur(e,r,a,n,i,"latitudinal",s),this._halfBlur(r,e,n,n,i,"longitudinal",s)}_halfBlur(e,a,n,i,s,r,o){let l=this._renderer,u=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,h=new Ra(this._lodPlanes[i],u),d=u.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*or-1),_=s/g,m=isFinite(s)?1+Math.floor(c*_):or;m>or&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${or}`);let f=[],v=0;for(let T=0;T<or;++T){let R=T/_,C=Math.exp(-R*R/2);f.push(C),T===0?v+=C:T<m&&(v+=2*C)}for(let T=0;T<f.length;T++)f[T]=f[T]/v;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;let x=this._sizeLods[i],L=3*x*(i>y-Bo?i-y+Bo:0),w=4*(this._cubeSize-x);ph(a,L,w,3*x,2*x),l.setRenderTarget(a),l.render(h,wx)}};jb=new Ka,Ub=new du(1,1),Qb=new iu,$b=new td,e1=new cu,Pb=[],Bb=[],Ob=new Float32Array(16),Nb=new Float32Array(9),Fb=new Float32Array(4);Px=class{constructor(e,a,n){this.id=e,this.addr=n,this.cache=[],this.type=a.type,this.setValue=r2(a.type)}},Bx=class{constructor(e,a,n){this.id=e,this.addr=n,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=A2(a.type)}},Ox=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,a,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,a[o.id],n)}}},Ux=/(\w+)(\])?(\[|\.)?/g;Oo=class{constructor(e,a){this.seq=[],this.map={};let n=e.getProgramParameter(a,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(a,i),r=e.getUniformLocation(a,s.name);T2(s,r,this)}}setValue(e,a,n,i){let s=this.map[a];s!==void 0&&s.setValue(e,n,i)}setOptional(e,a,n){let i=a[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,a,n,i){for(let s=0,r=a.length;s!==r;++s){let o=a[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,a){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];r.id in a&&n.push(r)}return n}};w2=37297,E2=0;Hb=new Xe;mh=new P;F2=/^[ \t]*#include +<([\w\d./]+)>/gm;z2=new Map;H2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;K2=0,Fx=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let a=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(a),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){let a=this.materialCache.get(e);for(let n of a)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let a=this.materialCache,n=a.get(e);return n===void 0&&(n=new Set,a.set(e,n)),n}_getShaderStage(e){let a=this.shaderCache,n=a.get(e);return n===void 0&&(n=new zx(e),a.set(e,n)),n}},zx=class{constructor(e){this.id=K2++,this.code=e,this.usedTimes=0}};aR=0;rR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oR=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;uR={[bd]:Cd,[Ld]:wd,[Ad]:Ed,[Js]:Td,[Cd]:bd,[wd]:Ld,[Ed]:Ad,[Td]:Js};hR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pR=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,kx=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,a){if(this.texture===null){let n=new hu(e.texture);(e.depthNear!==a.depthNear||e.depthFar!==a.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let a=e.cameras[0].viewport,n=new Ln({vertexShader:hR,fragmentShader:pR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new Ra(new Mu(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hx=class extends Mi{constructor(e,a){super();let n=this,i=null,s=1,r=null,o="local-floor",l=1,u=null,c=null,h=null,d=null,p=null,g=null,_=typeof XRWebGLBinding<"u",m=new kx,f={},v=a.getContextAttributes(),y=null,x=null,L=[],w=[],T=new xe,R=null,C=new fa;C.viewport=new Nt;let M=new fa;M.viewport=new Nt;let I=[C,M],N=new Md,G=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ne=L[Z];return ne===void 0&&(ne=new bo,L[Z]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Z){let ne=L[Z];return ne===void 0&&(ne=new bo,L[Z]=ne),ne.getGripSpace()},this.getHand=function(Z){let ne=L[Z];return ne===void 0&&(ne=new bo,L[Z]=ne),ne.getHandSpace()};function q(Z){let ne=w.indexOf(Z.inputSource);if(ne===-1)return;let Me=L[ne];Me!==void 0&&(Me.update(Z.inputSource,Z.frame,u||r),Me.dispatchEvent({type:Z.type,data:Z.inputSource}))}function H(){i.removeEventListener("select",q),i.removeEventListener("selectstart",q),i.removeEventListener("selectend",q),i.removeEventListener("squeeze",q),i.removeEventListener("squeezestart",q),i.removeEventListener("squeezeend",q),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",j);for(let Z=0;Z<L.length;Z++){let ne=w[Z];ne!==null&&(w[Z]=null,L[Z].disconnect(ne))}G=null,X=null,m.reset();for(let Z in f)delete f[Z];e.setRenderTarget(y),p=null,d=null,h=null,i=null,x=null,st.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function(Z){u=Z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(i,a)),h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",q),i.addEventListener("selectstart",q),i.addEventListener("selectend",q),i.addEventListener("squeeze",q),i.addEventListener("squeezestart",q),i.addEventListener("squeezeend",q),i.addEventListener("end",H),i.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await a.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(T),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Re=null,Le=null;v.depth&&(Le=v.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,Me=v.stencil?Do:vo,Re=v.stencil?Ro:ys);let tt={colorFormat:a.RGBA8,depthFormat:Le,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(tt),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new zn(d.textureWidth,d.textureHeight,{format:pn,type:An,depthTexture:new du(d.textureWidth,d.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Me={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,a,Me),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new zn(p.framebufferWidth,p.framebufferHeight,{format:pn,type:An,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),u=null,r=await i.requestReferenceSpace(o),st.setContext(i),st.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(Z){for(let ne=0;ne<Z.removed.length;ne++){let Me=Z.removed[ne],Re=w.indexOf(Me);Re>=0&&(w[Re]=null,L[Re].disconnect(Me))}for(let ne=0;ne<Z.added.length;ne++){let Me=Z.added[ne],Re=w.indexOf(Me);if(Re===-1){for(let tt=0;tt<L.length;tt++)if(tt>=w.length){w.push(Me),Re=tt;break}else if(w[tt]===null){w[tt]=Me,Re=tt;break}if(Re===-1)break}let Le=L[Re];Le&&Le.connect(Me)}}let F=new P,ue=new P;function pe(Z,ne,Me){F.setFromMatrixPosition(ne.matrixWorld),ue.setFromMatrixPosition(Me.matrixWorld);let Re=F.distanceTo(ue),Le=ne.projectionMatrix.elements,tt=Me.projectionMatrix.elements,Mt=Le[14]/(Le[10]-1),E=Le[14]/(Le[10]+1),ae=(Le[9]+1)/Le[5],Q=(Le[9]-1)/Le[5],J=(Le[8]-1)/Le[0],K=(tt[8]+1)/tt[0],fe=Mt*J,ie=Mt*K,de=Re/(-J+K),Ve=de*-J;if(ne.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Ve),Z.translateZ(de),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Le[10]===-1)Z.projectionMatrix.copy(ne.projectionMatrix),Z.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let He=Mt+de,A=E+de,S=fe-Ve,O=ie+(Re-Ve),V=ae*E/A*He,te=Q*E/A*He;Z.projectionMatrix.makePerspective(S,O,V,te,He,A),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function _e(Z,ne){ne===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ne.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let ne=Z.near,Me=Z.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(Me=m.depthFar)),N.near=M.near=C.near=ne,N.far=M.far=C.far=Me,(G!==N.near||X!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),G=N.near,X=N.far),N.layers.mask=Z.layers.mask|6,C.layers.mask=N.layers.mask&3,M.layers.mask=N.layers.mask&5;let Re=Z.parent,Le=N.cameras;_e(N,Re);for(let tt=0;tt<Le.length;tt++)_e(Le[tt],Re);Le.length===2?pe(N,C,M):N.projectionMatrix.copy(C.projectionMatrix),ke(Z,N,Re)};function ke(Z,ne,Me){Me===null?Z.matrix.copy(ne.matrixWorld):(Z.matrix.copy(Me.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ne.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ne.projectionMatrix),Z.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Qf*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(Z){return f[Z]};let je=null;function ft(Z,ne){if(c=ne.getViewerPose(u||r),g=ne,c!==null){let Me=c.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let Re=!1;Me.length!==N.cameras.length&&(N.cameras.length=0,Re=!0);for(let E=0;E<Me.length;E++){let ae=Me[E],Q=null;if(p!==null)Q=p.getViewport(ae);else{let K=h.getViewSubImage(d,ae);Q=K.viewport,E===0&&(e.setRenderTargetTextures(x,K.colorTexture,K.depthStencilTexture),e.setRenderTarget(x))}let J=I[E];J===void 0&&(J=new fa,J.layers.enable(E),J.viewport=new Nt,I[E]=J),J.matrix.fromArray(ae.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(ae.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Q.x,Q.y,Q.width,Q.height),E===0&&(N.matrix.copy(J.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Re===!0&&N.cameras.push(J)}let Le=i.enabledFeatures;if(Le&&Le.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let E=h.getDepthInformation(Me[0]);E&&E.isValid&&E.texture&&m.init(E,i.renderState)}if(Le&&Le.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let E=0;E<Me.length;E++){let ae=Me[E].camera;if(ae){let Q=f[ae];Q||(Q=new hu,f[ae]=Q);let J=h.getCameraImage(ae);Q.sourceTexture=J}}}}for(let Me=0;Me<L.length;Me++){let Re=w[Me],Le=L[Me];Re!==null&&Le!==void 0&&Le.update(Re,ne,u||r)}je&&je(Z,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}let st=new Jb;st.setAnimationLoop(ft),this.setAnimationLoop=function(Z){je=Z},this.dispose=function(){}}},sr=new Cn,mR=new Ht;xh=class{constructor(e={}){let{canvas:a=vb(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;let g=new Uint32Array(4),_=new Int32Array(4),m=null,f=null,v=[],y=[];this.domElement=a,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,L=!1;this._outputColorSpace=Ya;let w=0,T=0,R=null,C=-1,M=null,I=new Nt,N=new Nt,G=null,X=new Je(0),q=0,H=a.width,j=a.height,F=1,ue=null,pe=null,_e=new Nt(0,0,H,j),ke=new Nt(0,0,H,j),je=!1,ft=new Co,st=!1,Z=!1,ne=new Ht,Me=new P,Re=new Nt,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function Mt(){return R===null?F:1}let E=n;function ae(b,U){return a.getContext(b,U)}try{let b={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${"180"}`),a.addEventListener("webglcontextlost",he,!1),a.addEventListener("webglcontextrestored",be,!1),a.addEventListener("webglcontextcreationerror",re,!1),E===null){let U="webgl2";if(E=ae(U,b),E===null)throw ae(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Q,J,K,fe,ie,de,Ve,He,A,S,O,V,te,W,Ee,ce,Ae,Te,se,ye,Oe,Ie,ge,Ye;function D(){Q=new BI(E),Q.init(),Ie=new dR(E,Q),J=new wI(E,Q,e,Ie),K=new cR(E,Q),J.reversedDepthBuffer&&d&&K.buffers.depth.setReversed(!0),fe=new FI(E),ie=new j2,de=new fR(E,Q,K,ie,J,Ie,fe),Ve=new II(x),He=new PI(x),A=new qT(E),ge=new AI(E,A),S=new OI(E,A,fe,ge),O=new kI(E,S,A,fe),se=new zI(E,J,de),ce=new EI(ie),V=new J2(x,Ve,He,Q,J,ge,ce),te=new gR(x,ie),W=new $2,Ee=new sR(Q),Te=new LI(x,Ve,He,K,O,p,l),Ae=new lR(x,O,J),Ye=new xR(E,fe,J,K),ye=new TI(E,Q,fe),Oe=new NI(E,Q,fe),fe.programs=V.programs,x.capabilities=J,x.extensions=Q,x.properties=ie,x.renderLists=W,x.shadowMap=Ae,x.state=K,x.info=fe}D();let le=new Hx(x,E);this.xr=le,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let b=Q.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Q.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(b){b!==void 0&&(F=b,this.setSize(H,j,!1))},this.getSize=function(b){return b.set(H,j)},this.setSize=function(b,U,z=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=b,j=U,a.width=Math.floor(b*F),a.height=Math.floor(U*F),z===!0&&(a.style.width=b+"px",a.style.height=U+"px"),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(H*F,j*F).floor()},this.setDrawingBufferSize=function(b,U,z){H=b,j=U,F=z,a.width=Math.floor(b*z),a.height=Math.floor(U*z),this.setViewport(0,0,b,U)},this.getCurrentViewport=function(b){return b.copy(I)},this.getViewport=function(b){return b.copy(_e)},this.setViewport=function(b,U,z,k){b.isVector4?_e.set(b.x,b.y,b.z,b.w):_e.set(b,U,z,k),K.viewport(I.copy(_e).multiplyScalar(F).round())},this.getScissor=function(b){return b.copy(ke)},this.setScissor=function(b,U,z,k){b.isVector4?ke.set(b.x,b.y,b.z,b.w):ke.set(b,U,z,k),K.scissor(N.copy(ke).multiplyScalar(F).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(b){K.setScissorTest(je=b)},this.setOpaqueSort=function(b){ue=b},this.setTransparentSort=function(b){pe=b},this.getClearColor=function(b){return b.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(b=!0,U=!0,z=!0){let k=0;if(b){let B=!1;if(R!==null){let oe=R.texture.format;B=oe===Fd||oe===Nd||oe===Od}if(B){let oe=R.texture.type,ve=oe===An||oe===ys||oe===Eo||oe===Ro||oe===Pd||oe===Bd,Ce=Te.getClearColor(),Se=Te.getClearAlpha(),Pe=Ce.r,Fe=Ce.g,De=Ce.b;ve?(g[0]=Pe,g[1]=Fe,g[2]=De,g[3]=Se,E.clearBufferuiv(E.COLOR,0,g)):(_[0]=Pe,_[1]=Fe,_[2]=De,_[3]=Se,E.clearBufferiv(E.COLOR,0,_))}else k|=E.COLOR_BUFFER_BIT}U&&(k|=E.DEPTH_BUFFER_BIT),z&&(k|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){a.removeEventListener("webglcontextlost",he,!1),a.removeEventListener("webglcontextrestored",be,!1),a.removeEventListener("webglcontextcreationerror",re,!1),Te.dispose(),W.dispose(),Ee.dispose(),ie.dispose(),Ve.dispose(),He.dispose(),O.dispose(),ge.dispose(),Ye.dispose(),V.dispose(),le.dispose(),le.removeEventListener("sessionstart",Tn),le.removeEventListener("sessionend",Zx),_s.stop()};function he(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let b=fe.autoReset,U=Ae.enabled,z=Ae.autoUpdate,k=Ae.needsUpdate,B=Ae.type;D(),fe.autoReset=b,Ae.enabled=U,Ae.autoUpdate=z,Ae.needsUpdate=k,Ae.type=B}function re(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function $(b){let U=b.target;U.removeEventListener("dispose",$),we(U)}function we(b){Ge(b),ie.remove(b)}function Ge(b){let U=ie.get(b).programs;U!==void 0&&(U.forEach(function(z){V.releaseProgram(z)}),b.isShaderMaterial&&V.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,z,k,B,oe){U===null&&(U=Le);let ve=B.isMesh&&B.matrixWorld.determinant()<0,Ce=h1(b,U,z,k,B);K.setMaterial(k,ve);let Se=z.index,Pe=1;if(k.wireframe===!0){if(Se=S.getWireframeAttribute(z),Se===void 0)return;Pe=2}let Fe=z.drawRange,De=z.attributes.position,at=Fe.start*Pe,mt=(Fe.start+Fe.count)*Pe;oe!==null&&(at=Math.max(at,oe.start*Pe),mt=Math.min(mt,(oe.start+oe.count)*Pe)),Se!==null?(at=Math.max(at,0),mt=Math.min(mt,Se.count)):De!=null&&(at=Math.max(at,0),mt=Math.min(mt,De.count));let Ft=mt-at;if(Ft<0||Ft===1/0)return;ge.setup(B,k,Ce,z,Se);let Lt,vt=ye;if(Se!==null&&(Lt=A.get(Se),vt=Oe,vt.setIndex(Lt)),B.isMesh)k.wireframe===!0?(K.setLineWidth(k.wireframeLinewidth*Mt()),vt.setMode(E.LINES)):vt.setMode(E.TRIANGLES);else if(B.isLine){let Ue=k.linewidth;Ue===void 0&&(Ue=1),K.setLineWidth(Ue*Mt()),B.isLineSegments?vt.setMode(E.LINES):B.isLineLoop?vt.setMode(E.LINE_LOOP):vt.setMode(E.LINE_STRIP)}else B.isPoints?vt.setMode(E.POINTS):B.isSprite&&vt.setMode(E.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)yo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))vt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Ue=B._multiDrawStarts,Pt=B._multiDrawCounts,ot=B._multiDrawCount,Da=Se?A.get(Se).bytesPerElement:1,ur=ie.get(k).currentProgram.getUniforms();for(let Ua=0;Ua<ot;Ua++)ur.setValue(E,"_gl_DrawID",Ua),vt.render(Ue[Ua]/Da,Pt[Ua])}else if(B.isInstancedMesh)vt.renderInstances(at,Ft,B.count);else if(z.isInstancedBufferGeometry){let Ue=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Pt=Math.min(z.instanceCount,Ue);vt.renderInstances(at,Ft,Pt)}else vt.render(at,Ft)};function bt(b,U,z){b.transparent===!0&&b.side===Hn&&b.forceSinglePass===!1?(b.side=ya,b.needsUpdate=!0,Ou(b,U,z),b.side=Si,b.needsUpdate=!0,Ou(b,U,z),b.side=Hn):Ou(b,U,z)}this.compile=function(b,U,z=null){z===null&&(z=b),f=Ee.get(z),f.init(U),y.push(f),z.traverseVisible(function(B){B.isLight&&B.layers.test(U.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),b!==z&&b.traverseVisible(function(B){B.isLight&&B.layers.test(U.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),f.setupLights();let k=new Set;return b.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let oe=B.material;if(oe)if(Array.isArray(oe))for(let ve=0;ve<oe.length;ve++){let Ce=oe[ve];bt(Ce,z,B),k.add(Ce)}else bt(oe,z,B),k.add(oe)}),f=y.pop(),k},this.compileAsync=function(b,U,z=null){let k=this.compile(b,U,z);return new Promise(B=>{function oe(){if(k.forEach(function(ve){ie.get(ve).currentProgram.isReady()&&k.delete(ve)}),k.size===0){B(b);return}setTimeout(oe,10)}Q.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let ct=null;function Wn(b){ct&&ct(b)}function Tn(){_s.stop()}function Zx(){_s.start()}let _s=new Jb;_s.setAnimationLoop(Wn),typeof self<"u"&&_s.setContext(self),this.setAnimationLoop=function(b){ct=b,le.setAnimationLoop(b),b===null?_s.stop():_s.start()},le.addEventListener("sessionstart",Tn),le.addEventListener("sessionend",Zx),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(U),U=le.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,U,R),f=Ee.get(b,y.length),f.init(U),y.push(f),ne.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),ft.setFromProjectionMatrix(ne,Mn,U.reversedDepth),Z=this.localClippingEnabled,st=ce.init(this.clippingPlanes,Z),m=W.get(b,v.length),m.init(),v.push(m),le.enabled===!0&&le.isPresenting===!0){let oe=x.xr.getDepthSensingMesh();oe!==null&&yh(oe,U,-1/0,x.sortObjects)}yh(b,U,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ue,pe),tt=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,tt&&Te.addToRenderList(m,b),this.info.render.frame++,st===!0&&ce.beginShadows();let z=f.state.shadowsArray;Ae.render(z,b,U),st===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let k=m.opaque,B=m.transmissive;if(f.setupLights(),U.isArrayCamera){let oe=U.cameras;if(B.length>0)for(let ve=0,Ce=oe.length;ve<Ce;ve++){let Se=oe[ve];Jx(k,B,b,Se)}tt&&Te.render(b);for(let ve=0,Ce=oe.length;ve<Ce;ve++){let Se=oe[ve];Kx(m,b,Se,Se.viewport)}}else B.length>0&&Jx(k,B,b,U),tt&&Te.render(b),Kx(m,b,U);R!==null&&T===0&&(de.updateMultisampleRenderTarget(R),de.updateRenderTargetMipmap(R)),b.isScene===!0&&b.onAfterRender(x,b,U),ge.resetDefaultState(),C=-1,M=null,y.pop(),y.length>0?(f=y[y.length-1],st===!0&&ce.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function yh(b,U,z,k){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)z=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)f.pushLight(b),b.castShadow&&f.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||ft.intersectsSprite(b)){k&&Re.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ne);let ve=O.update(b),Ce=b.material;Ce.visible&&m.push(b,ve,Ce,z,Re.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||ft.intersectsObject(b))){let ve=O.update(b),Ce=b.material;if(k&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Re.copy(b.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Re.copy(ve.boundingSphere.center)),Re.applyMatrix4(b.matrixWorld).applyMatrix4(ne)),Array.isArray(Ce)){let Se=ve.groups;for(let Pe=0,Fe=Se.length;Pe<Fe;Pe++){let De=Se[Pe],at=Ce[De.materialIndex];at&&at.visible&&m.push(b,ve,at,z,Re.z,De)}}else Ce.visible&&m.push(b,ve,Ce,z,Re.z,null)}}let oe=b.children;for(let ve=0,Ce=oe.length;ve<Ce;ve++)yh(oe[ve],U,z,k)}function Kx(b,U,z,k){let B=b.opaque,oe=b.transmissive,ve=b.transparent;f.setupLightsView(z),st===!0&&ce.setGlobalState(x.clippingPlanes,z),k&&K.viewport(I.copy(k)),B.length>0&&Bu(B,U,z),oe.length>0&&Bu(oe,U,z),ve.length>0&&Bu(ve,U,z),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Jx(b,U,z,k){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[k.id]===void 0&&(f.state.transmissionRenderTarget[k.id]=new zn(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?Io:An,minFilter:vs,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));let oe=f.state.transmissionRenderTarget[k.id],ve=k.viewport||I;oe.setSize(ve.z*x.transmissionResolutionScale,ve.w*x.transmissionResolutionScale);let Ce=x.getRenderTarget(),Se=x.getActiveCubeFace(),Pe=x.getActiveMipmapLevel();x.setRenderTarget(oe),x.getClearColor(X),q=x.getClearAlpha(),q<1&&x.setClearColor(16777215,.5),x.clear(),tt&&Te.render(z);let Fe=x.toneMapping;x.toneMapping=Ti;let De=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),f.setupLightsView(k),st===!0&&ce.setGlobalState(x.clippingPlanes,k),Bu(b,z,k),de.updateMultisampleRenderTarget(oe),de.updateRenderTargetMipmap(oe),Q.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let mt=0,Ft=U.length;mt<Ft;mt++){let Lt=U[mt],vt=Lt.object,Ue=Lt.geometry,Pt=Lt.material,ot=Lt.group;if(Pt.side===Hn&&vt.layers.test(k.layers)){let Da=Pt.side;Pt.side=ya,Pt.needsUpdate=!0,jx(vt,z,k,Ue,Pt,ot),Pt.side=Da,Pt.needsUpdate=!0,at=!0}}at===!0&&(de.updateMultisampleRenderTarget(oe),de.updateRenderTargetMipmap(oe))}x.setRenderTarget(Ce,Se,Pe),x.setClearColor(X,q),De!==void 0&&(k.viewport=De),x.toneMapping=Fe}function Bu(b,U,z){let k=U.isScene===!0?U.overrideMaterial:null;for(let B=0,oe=b.length;B<oe;B++){let ve=b[B],Ce=ve.object,Se=ve.geometry,Pe=ve.group,Fe=ve.material;Fe.allowOverride===!0&&k!==null&&(Fe=k),Ce.layers.test(z.layers)&&jx(Ce,U,z,Se,Fe,Pe)}}function jx(b,U,z,k,B,oe){b.onBeforeRender(x,U,z,k,B,oe),b.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),B.onBeforeRender(x,U,z,k,b,oe),B.transparent===!0&&B.side===Hn&&B.forceSinglePass===!1?(B.side=ya,B.needsUpdate=!0,x.renderBufferDirect(z,U,k,B,b,oe),B.side=Si,B.needsUpdate=!0,x.renderBufferDirect(z,U,k,B,b,oe),B.side=Hn):x.renderBufferDirect(z,U,k,B,b,oe),b.onAfterRender(x,U,z,k,B,oe)}function Ou(b,U,z){U.isScene!==!0&&(U=Le);let k=ie.get(b),B=f.state.lights,oe=f.state.shadowsArray,ve=B.state.version,Ce=V.getParameters(b,B.state,oe,U,z),Se=V.getProgramCacheKey(Ce),Pe=k.programs;k.environment=b.isMeshStandardMaterial?U.environment:null,k.fog=U.fog,k.envMap=(b.isMeshStandardMaterial?He:Ve).get(b.envMap||k.environment),k.envMapRotation=k.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,Pe===void 0&&(b.addEventListener("dispose",$),Pe=new Map,k.programs=Pe);let Fe=Pe.get(Se);if(Fe!==void 0){if(k.currentProgram===Fe&&k.lightsStateVersion===ve)return $x(b,Ce),Fe}else Ce.uniforms=V.getUniforms(b),b.onBeforeCompile(Ce,x),Fe=V.acquireProgram(Ce,Se),Pe.set(Se,Fe),k.uniforms=Ce.uniforms;let De=k.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(De.clippingPlanes=ce.uniform),$x(b,Ce),k.needsLights=m1(b),k.lightsStateVersion=ve,k.needsLights&&(De.ambientLightColor.value=B.state.ambient,De.lightProbe.value=B.state.probe,De.directionalLights.value=B.state.directional,De.directionalLightShadows.value=B.state.directionalShadow,De.spotLights.value=B.state.spot,De.spotLightShadows.value=B.state.spotShadow,De.rectAreaLights.value=B.state.rectArea,De.ltc_1.value=B.state.rectAreaLTC1,De.ltc_2.value=B.state.rectAreaLTC2,De.pointLights.value=B.state.point,De.pointLightShadows.value=B.state.pointShadow,De.hemisphereLights.value=B.state.hemi,De.directionalShadowMap.value=B.state.directionalShadowMap,De.directionalShadowMatrix.value=B.state.directionalShadowMatrix,De.spotShadowMap.value=B.state.spotShadowMap,De.spotLightMatrix.value=B.state.spotLightMatrix,De.spotLightMap.value=B.state.spotLightMap,De.pointShadowMap.value=B.state.pointShadowMap,De.pointShadowMatrix.value=B.state.pointShadowMatrix),k.currentProgram=Fe,k.uniformsList=null,Fe}function Qx(b){if(b.uniformsList===null){let U=b.currentProgram.getUniforms();b.uniformsList=Oo.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function $x(b,U){let z=ie.get(b);z.outputColorSpace=U.outputColorSpace,z.batching=U.batching,z.batchingColor=U.batchingColor,z.instancing=U.instancing,z.instancingColor=U.instancingColor,z.instancingMorph=U.instancingMorph,z.skinning=U.skinning,z.morphTargets=U.morphTargets,z.morphNormals=U.morphNormals,z.morphColors=U.morphColors,z.morphTargetsCount=U.morphTargetsCount,z.numClippingPlanes=U.numClippingPlanes,z.numIntersection=U.numClipIntersection,z.vertexAlphas=U.vertexAlphas,z.vertexTangents=U.vertexTangents,z.toneMapping=U.toneMapping}function h1(b,U,z,k,B){U.isScene!==!0&&(U=Le),de.resetTextureUnits();let oe=U.fog,ve=k.isMeshStandardMaterial?U.environment:null,Ce=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:js,Se=(k.isMeshStandardMaterial?He:Ve).get(k.envMap||ve),Pe=k.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Fe=!!z.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),De=!!z.morphAttributes.position,at=!!z.morphAttributes.normal,mt=!!z.morphAttributes.color,Ft=Ti;k.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ft=x.toneMapping);let Lt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,vt=Lt!==void 0?Lt.length:0,Ue=ie.get(k),Pt=f.state.lights;if(st===!0&&(Z===!0||b!==M)){let pa=b===M&&k.id===C;ce.setState(k,b,pa)}let ot=!1;k.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==Pt.state.version||Ue.outputColorSpace!==Ce||B.isBatchedMesh&&Ue.batching===!1||!B.isBatchedMesh&&Ue.batching===!0||B.isBatchedMesh&&Ue.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ue.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ue.instancing===!1||!B.isInstancedMesh&&Ue.instancing===!0||B.isSkinnedMesh&&Ue.skinning===!1||!B.isSkinnedMesh&&Ue.skinning===!0||B.isInstancedMesh&&Ue.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ue.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ue.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ue.instancingMorph===!1&&B.morphTexture!==null||Ue.envMap!==Se||k.fog===!0&&Ue.fog!==oe||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ce.numPlanes||Ue.numIntersection!==ce.numIntersection)||Ue.vertexAlphas!==Pe||Ue.vertexTangents!==Fe||Ue.morphTargets!==De||Ue.morphNormals!==at||Ue.morphColors!==mt||Ue.toneMapping!==Ft||Ue.morphTargetsCount!==vt)&&(ot=!0):(ot=!0,Ue.__version=k.version);let Da=Ue.currentProgram;ot===!0&&(Da=Ou(k,U,B));let ur=!1,Ua=!1,Fo=!1,Bt=Da.getUniforms(),Qa=Ue.uniforms;if(K.useProgram(Da.program)&&(ur=!0,Ua=!0,Fo=!0),k.id!==C&&(C=k.id,Ua=!0),ur||M!==b){K.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Bt.setValue(E,"projectionMatrix",b.projectionMatrix),Bt.setValue(E,"viewMatrix",b.matrixWorldInverse);let _a=Bt.map.cameraPosition;_a!==void 0&&_a.setValue(E,Me.setFromMatrixPosition(b.matrixWorld)),J.logarithmicDepthBuffer&&Bt.setValue(E,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&Bt.setValue(E,"isOrthographic",b.isOrthographicCamera===!0),M!==b&&(M=b,Ua=!0,Fo=!0)}if(B.isSkinnedMesh){Bt.setOptional(E,B,"bindMatrix"),Bt.setOptional(E,B,"bindMatrixInverse");let pa=B.skeleton;pa&&(pa.boneTexture===null&&pa.computeBoneTexture(),Bt.setValue(E,"boneTexture",pa.boneTexture,de))}B.isBatchedMesh&&(Bt.setOptional(E,B,"batchingTexture"),Bt.setValue(E,"batchingTexture",B._matricesTexture,de),Bt.setOptional(E,B,"batchingIdTexture"),Bt.setValue(E,"batchingIdTexture",B._indirectTexture,de),Bt.setOptional(E,B,"batchingColorTexture"),B._colorsTexture!==null&&Bt.setValue(E,"batchingColorTexture",B._colorsTexture,de));let $a=z.morphAttributes;if(($a.position!==void 0||$a.normal!==void 0||$a.color!==void 0)&&se.update(B,z,Da),(Ua||Ue.receiveShadow!==B.receiveShadow)&&(Ue.receiveShadow=B.receiveShadow,Bt.setValue(E,"receiveShadow",B.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(Qa.envMap.value=Se,Qa.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&U.environment!==null&&(Qa.envMapIntensity.value=U.environmentIntensity),Ua&&(Bt.setValue(E,"toneMappingExposure",x.toneMappingExposure),Ue.needsLights&&p1(Qa,Fo),oe&&k.fog===!0&&te.refreshFogUniforms(Qa,oe),te.refreshMaterialUniforms(Qa,k,F,j,f.state.transmissionRenderTarget[b.id]),Oo.upload(E,Qx(Ue),Qa,de)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Oo.upload(E,Qx(Ue),Qa,de),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&Bt.setValue(E,"center",B.center),Bt.setValue(E,"modelViewMatrix",B.modelViewMatrix),Bt.setValue(E,"normalMatrix",B.normalMatrix),Bt.setValue(E,"modelMatrix",B.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){let pa=k.uniformsGroups;for(let _a=0,_h=pa.length;_a<_h;_a++){let Ss=pa[_a];Ye.update(Ss,Da),Ye.bind(Ss,Da)}}return Da}function p1(b,U){b.ambientLightColor.needsUpdate=U,b.lightProbe.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function m1(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(b,U,z){let k=ie.get(b);k.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),ie.get(b.texture).__webglTexture=U,ie.get(b.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:z,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,U){let z=ie.get(b);z.__webglFramebuffer=U,z.__useDefaultFramebuffer=U===void 0};let g1=E.createFramebuffer();this.setRenderTarget=function(b,U=0,z=0){R=b,w=U,T=z;let k=!0,B=null,oe=!1,ve=!1;if(b){let Se=ie.get(b);if(Se.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(E.FRAMEBUFFER,null),k=!1;else if(Se.__webglFramebuffer===void 0)de.setupRenderTarget(b);else if(Se.__hasExternalTextures)de.rebindTextures(b,ie.get(b.texture).__webglTexture,ie.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let De=b.depthTexture;if(Se.__boundDepthTexture!==De){if(De!==null&&ie.has(De)&&(b.width!==De.image.width||b.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(b)}}let Pe=b.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(ve=!0);let Fe=ie.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Fe[U])?B=Fe[U][z]:B=Fe[U],oe=!0):b.samples>0&&de.useMultisampledRTT(b)===!1?B=ie.get(b).__webglMultisampledFramebuffer:Array.isArray(Fe)?B=Fe[z]:B=Fe,I.copy(b.viewport),N.copy(b.scissor),G=b.scissorTest}else I.copy(_e).multiplyScalar(F).floor(),N.copy(ke).multiplyScalar(F).floor(),G=je;if(z!==0&&(B=g1),K.bindFramebuffer(E.FRAMEBUFFER,B)&&k&&K.drawBuffers(b,B),K.viewport(I),K.scissor(N),K.setScissorTest(G),oe){let Se=ie.get(b.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+U,Se.__webglTexture,z)}else if(ve){let Se=U;for(let Pe=0;Pe<b.textures.length;Pe++){let Fe=ie.get(b.textures[Pe]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+Pe,Fe.__webglTexture,z,Se)}}else if(b!==null&&z!==0){let Se=ie.get(b.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Se.__webglTexture,z)}C=-1},this.readRenderTargetPixels=function(b,U,z,k,B,oe,ve,Ce=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=ie.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ve!==void 0&&(Se=Se[ve]),Se){K.bindFramebuffer(E.FRAMEBUFFER,Se);try{let Pe=b.textures[Ce],Fe=Pe.format,De=Pe.type;if(!J.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-k&&z>=0&&z<=b.height-B&&(b.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Ce),E.readPixels(U,z,k,B,Ie.convert(Fe),Ie.convert(De),oe))}finally{let Pe=R!==null?ie.get(R).__webglFramebuffer:null;K.bindFramebuffer(E.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(b,U,z,k,B,oe,ve,Ce=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=ie.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ve!==void 0&&(Se=Se[ve]),Se)if(U>=0&&U<=b.width-k&&z>=0&&z<=b.height-B){K.bindFramebuffer(E.FRAMEBUFFER,Se);let Pe=b.textures[Ce],Fe=Pe.format,De=Pe.type;if(!J.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,at),E.bufferData(E.PIXEL_PACK_BUFFER,oe.byteLength,E.STREAM_READ),b.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Ce),E.readPixels(U,z,k,B,Ie.convert(Fe),Ie.convert(De),0);let mt=R!==null?ie.get(R).__webglFramebuffer:null;K.bindFramebuffer(E.FRAMEBUFFER,mt);let Ft=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await yb(E,Ft,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,at),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,oe),E.deleteBuffer(at),E.deleteSync(Ft),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,U=null,z=0){let k=Math.pow(2,-z),B=Math.floor(b.image.width*k),oe=Math.floor(b.image.height*k),ve=U!==null?U.x:0,Ce=U!==null?U.y:0;de.setTexture2D(b,0),E.copyTexSubImage2D(E.TEXTURE_2D,z,0,0,ve,Ce,B,oe),K.unbindTexture()};let x1=E.createFramebuffer(),v1=E.createFramebuffer();this.copyTextureToTexture=function(b,U,z=null,k=null,B=0,oe=null){oe===null&&(B!==0?(yo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=B,B=0):oe=0);let ve,Ce,Se,Pe,Fe,De,at,mt,Ft,Lt=b.isCompressedTexture?b.mipmaps[oe]:b.image;if(z!==null)ve=z.max.x-z.min.x,Ce=z.max.y-z.min.y,Se=z.isBox3?z.max.z-z.min.z:1,Pe=z.min.x,Fe=z.min.y,De=z.isBox3?z.min.z:0;else{let $a=Math.pow(2,-B);ve=Math.floor(Lt.width*$a),Ce=Math.floor(Lt.height*$a),b.isDataArrayTexture?Se=Lt.depth:b.isData3DTexture?Se=Math.floor(Lt.depth*$a):Se=1,Pe=0,Fe=0,De=0}k!==null?(at=k.x,mt=k.y,Ft=k.z):(at=0,mt=0,Ft=0);let vt=Ie.convert(U.format),Ue=Ie.convert(U.type),Pt;U.isData3DTexture?(de.setTexture3D(U,0),Pt=E.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(de.setTexture2DArray(U,0),Pt=E.TEXTURE_2D_ARRAY):(de.setTexture2D(U,0),Pt=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,U.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,U.unpackAlignment);let ot=E.getParameter(E.UNPACK_ROW_LENGTH),Da=E.getParameter(E.UNPACK_IMAGE_HEIGHT),ur=E.getParameter(E.UNPACK_SKIP_PIXELS),Ua=E.getParameter(E.UNPACK_SKIP_ROWS),Fo=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,Lt.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Lt.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Pe),E.pixelStorei(E.UNPACK_SKIP_ROWS,Fe),E.pixelStorei(E.UNPACK_SKIP_IMAGES,De);let Bt=b.isDataArrayTexture||b.isData3DTexture,Qa=U.isDataArrayTexture||U.isData3DTexture;if(b.isDepthTexture){let $a=ie.get(b),pa=ie.get(U),_a=ie.get($a.__renderTarget),_h=ie.get(pa.__renderTarget);K.bindFramebuffer(E.READ_FRAMEBUFFER,_a.__webglFramebuffer),K.bindFramebuffer(E.DRAW_FRAMEBUFFER,_h.__webglFramebuffer);for(let Ss=0;Ss<Se;Ss++)Bt&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,ie.get(b).__webglTexture,B,De+Ss),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,ie.get(U).__webglTexture,oe,Ft+Ss)),E.blitFramebuffer(Pe,Fe,ve,Ce,at,mt,ve,Ce,E.DEPTH_BUFFER_BIT,E.NEAREST);K.bindFramebuffer(E.READ_FRAMEBUFFER,null),K.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(B!==0||b.isRenderTargetTexture||ie.has(b)){let $a=ie.get(b),pa=ie.get(U);K.bindFramebuffer(E.READ_FRAMEBUFFER,x1),K.bindFramebuffer(E.DRAW_FRAMEBUFFER,v1);for(let _a=0;_a<Se;_a++)Bt?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,$a.__webglTexture,B,De+_a):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,$a.__webglTexture,B),Qa?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,pa.__webglTexture,oe,Ft+_a):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,pa.__webglTexture,oe),B!==0?E.blitFramebuffer(Pe,Fe,ve,Ce,at,mt,ve,Ce,E.COLOR_BUFFER_BIT,E.NEAREST):Qa?E.copyTexSubImage3D(Pt,oe,at,mt,Ft+_a,Pe,Fe,ve,Ce):E.copyTexSubImage2D(Pt,oe,at,mt,Pe,Fe,ve,Ce);K.bindFramebuffer(E.READ_FRAMEBUFFER,null),K.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else Qa?b.isDataTexture||b.isData3DTexture?E.texSubImage3D(Pt,oe,at,mt,Ft,ve,Ce,Se,vt,Ue,Lt.data):U.isCompressedArrayTexture?E.compressedTexSubImage3D(Pt,oe,at,mt,Ft,ve,Ce,Se,vt,Lt.data):E.texSubImage3D(Pt,oe,at,mt,Ft,ve,Ce,Se,vt,Ue,Lt):b.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,oe,at,mt,ve,Ce,vt,Ue,Lt.data):b.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,oe,at,mt,Lt.width,Lt.height,vt,Lt.data):E.texSubImage2D(E.TEXTURE_2D,oe,at,mt,ve,Ce,vt,Ue,Lt);E.pixelStorei(E.UNPACK_ROW_LENGTH,ot),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Da),E.pixelStorei(E.UNPACK_SKIP_PIXELS,ur),E.pixelStorei(E.UNPACK_SKIP_ROWS,Ua),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Fo),oe===0&&U.generateMipmaps&&E.generateMipmap(Pt),K.unbindTexture()},this.initRenderTarget=function(b){ie.get(b).__webglFramebuffer===void 0&&de.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?de.setTextureCube(b,0):b.isData3DTexture?de.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?de.setTexture2DArray(b,0):de.setTexture2D(b,0),K.unbindTexture()},this.resetState=function(){w=0,T=0,R=null,K.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let a=this.getContext();a.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),a.unpackColorSpace=rt._getUnpackColorSpace()}}});var a1={};C1(a1,{create:()=>yR});function yR(t,e){let a=new xh({canvas:t,antialias:!0,alpha:!0,powerPreference:"low-power"});a.setSize(1216,552,!1);let n=new fu,i=new fa(16,1216/552,.1,120);i.position.z=9;let s=new yi;n.add(s);let r=e==="c",o=r?"#f4f1ff":"#272b40",l=[];function u(L,w,T,R,C,M=!1){let I=new Su(L,{depth:.132,bevelThickness:.018,bevelSize:.016,bevelSegments:5,curveSegments:64});I.center(),I.computeBoundingBox();let N=I.boundingBox.getSize(new P);I.scale(T/N.x,R/N.y,1);let G=new To({roughness:.53,color:C,metalness:.035});if(M){let H=new Je(r?"#cbeea7":"#738262"),j=new Je(r?"#b698ff":"#9b82b4"),F=I.attributes.position,ue=[];for(let pe=0;pe<F.count;pe++){let _e=.5+(F.getX(pe)-F.getY(pe))*.41;ue.push(...H.clone().lerp(j,Math.min(1,Math.max(0,_e))).toArray())}I.setAttribute("color",new Ia(ue,3)),G.vertexColors=!0}let X=new To({color:M?"#827596":r?"#756298":"#595975",roughness:.3}),q=new Ra(I,[G,X]);return q.position.x=w,s.add(q),l.push(q),q}let c=new Li;[[0,1],[.96,1],[.96,.825],[.293,.195],[.98,.195],[.98,0],[0,0],[0,.175],[.665,.805],[0,.805]].forEach(([L,w],T)=>c[T?"lineTo":"moveTo"](L,w)),u(c,-1.49,1.38,1.674,o);let h=new Li,d=new Qs;h.absellipse(0,0,.785,.868,0,Math.PI*2,!1),d.absellipse(0,0,.433,.557,0,Math.PI*2,!0),h.holes.push(d);let p=u(h,.008,1.593,1.727,"#fff",!0),g=new Li;g.moveTo(.371,1),g.lineTo(.798,1),g.lineTo(.798,.309),g.bezierCurveTo(.798,-.103,.039,-.105,-.007,.268),g.lineTo(.193,.31),g.bezierCurveTo(.215,.148,.596,.116,.596,.34),g.lineTo(.596,.817),g.lineTo(.371,.817),u(g,1.385,1.191,1.695,o);let _=new Li;_.moveTo(0,0),_.lineTo(1,0),_.lineTo(1,1),_.lineTo(0,1);let m=u(_,2.169,.233,.233,"#9275b2");m.position.y=-.713;let f=new P;n.add(new Lu("#ffffff","#c6badb",1.99));let v=new wo("#fffaf9",1.55);v.position.set(-4,6,8),n.add(v);let y=new wo("#d4c3ff",1.2);y.position.set(4,1,-2),n.add(y);function x(L,w,T,R=!0){return s.rotation.set(L,w,0),p.rotation.y=T*2*Math.PI,m.visible=R,a.render(n,i),m.getWorldPosition(f).project(i)}return x(0,0,0),{paint:x,dispose(){l.forEach(L=>{L.geometry.dispose(),L.material.forEach(w=>w.dispose())}),a.dispose()}}}var n1=Mh(()=>{t1()});var f1=Ke(VS(),1);var ns=Ke(ma(),1);var mf=Ke(ma(),1),lg=(0,mf.createContext)({snakeActive:!1,openSnake:()=>{},openTyping:()=>{},tapSpotlight:()=>{}});function GS(){return(0,mf.useContext)(lg)}var qa=Ke(ma(),1);var Be=Ke(It(),1),yA={menu:(0,Be.jsx)("path",{d:"M4 6h16M4 12h16M4 18h16"}),link:(0,Be.jsx)("path",{d:"m10 13 4-4m-6 6-1 1a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0m2 2 1-1a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-6 0"}),asterisk:(0,Be.jsx)("path",{stroke:"none",fill:"currentColor",d:"M10.5 2h3v6.38L18 3.88 20.12 6l-4.5 4.5H22v3h-6.38l4.5 4.5L18 20.12l-4.5-4.5V22h-3v-6.38L6 20.12 3.88 18l4.5-4.5H2v-3h6.38L3.88 6 6 3.88l4.5 4.5Z"}),sparkle:(0,Be.jsx)("path",{stroke:"none",fill:"currentColor",d:"m12 1 3.2 7.8L23 12l-7.8 3.2L12 23l-3.2-7.8L1 12l7.8-3.2Z"}),check:(0,Be.jsx)("path",{d:"m5 12 4 4L19 6"}),circle:(0,Be.jsx)("circle",{cx:"12",cy:"12",r:"8"}),close:(0,Be.jsx)("path",{d:"m6 6 12 12M18 6 6 18"}),minus:(0,Be.jsx)("path",{d:"M5 12h14"}),arrowUpRight:(0,Be.jsx)("path",{d:"M6 18 18 6M6 6h12v12"}),arrowLeft:(0,Be.jsx)("path",{d:"M21 12H3m6-6-6 6 6 6"}),arrowUp:(0,Be.jsx)("path",{d:"M12 21V3m-6 6 6-6 6 6"}),arrowDown:(0,Be.jsx)("path",{d:"M12 3v18m-6-6 6 6 6-6"}),chevronDown:(0,Be.jsx)("path",{d:"m6 9 6 6 6-6"}),chevronUp:(0,Be.jsx)("path",{d:"m6 15 6-6 6 6"}),diamond:(0,Be.jsx)("path",{d:"m12 2 10 10-10 10L2 12Z"}),arrowRight:(0,Be.jsx)("path",{d:"M3 12h18m-6-6 6 6-6 6"}),exchange:(0,Be.jsx)("path",{d:"M3 8h18m-4-4 4 4-4 4M21 16H3m4-4-4 4 4 4"}),refresh:(0,Be.jsx)("path",{d:"M20 7a9 9 0 1 0 1 7M20 2v6h-6"}),code:(0,Be.jsx)("path",{d:"m7 6-5 6 5 6m10-12 5 6-5 6m-3-15-4 18"}),braces:(0,Be.jsx)("path",{d:"M8 3H6v6l-3 3 3 3v6h2M16 3h2v6l3 3-3 3v6h-2"}),list:(0,Be.jsx)("path",{d:"M8 5h13M8 12h13M8 19h13M3 5h.01M3 12h.01M3 19h.01"}),people:(0,Be.jsx)("path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-3.87M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm4-3.87a4 4 0 0 1 0 7.75"}),search:(0,Be.jsxs)(Be.Fragment,{children:[(0,Be.jsx)("circle",{cx:"10.5",cy:"10.5",r:"6.5"}),(0,Be.jsx)("path",{d:"m16 16 5 5"})]}),mail:(0,Be.jsxs)(Be.Fragment,{children:[(0,Be.jsx)("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2"}),(0,Be.jsx)("path",{d:"m3 6 9 7 9-7"})]}),clock:(0,Be.jsxs)(Be.Fragment,{children:[(0,Be.jsx)("circle",{cx:"12",cy:"12",r:"9"}),(0,Be.jsx)("path",{d:"M12 6v6l4 2"})]}),alert:(0,Be.jsxs)(Be.Fragment,{children:[(0,Be.jsx)("circle",{cx:"12",cy:"12",r:"9"}),(0,Be.jsx)("path",{d:"M12 7v6m0 4h.01"})]}),coffee:(0,Be.jsx)(Be.Fragment,{children:(0,Be.jsx)("path",{d:"M4 8h13v7a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Zm13 1h2a3 3 0 1 1 0 6h-2M8 2v3m5-3v3M3 23h17"})}),memory:(0,Be.jsxs)(Be.Fragment,{children:[(0,Be.jsx)("rect",{x:"2",y:"5",width:"20",height:"14",rx:"2"}),(0,Be.jsx)("path",{d:"M6 9v6m4-6v6m4-6v6m4-6v6"})]})};function On({name:t,size:e="1em",label:a,style:n,...i}){return(0,Be.jsx)("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":a?void 0:!0,"aria-label":a,role:a?"img":void 0,focusable:"false",style:{display:"inline-block",flexShrink:0,verticalAlign:"-0.125em",...n},...i,children:yA[t]})}var kl=Ke(ma(),1);var YS=Ke(Vu(),1);function ug({children:t}){return typeof document>"u"?null:(0,YS.createPortal)(t,document.body)}var vf=Ke(It(),1),xf=new Set,ZS="",KS="";function _A(){let t=Symbol();if(!xf.size){ZS=document.body.style.overflow,KS=document.body.style.paddingRight;let e=window.innerWidth-document.documentElement.clientWidth;if(e>0){let a=Number.parseFloat(window.getComputedStyle(document.body).paddingRight)||0;document.body.style.paddingRight=`${a+e}px`}document.body.style.overflow="hidden"}return xf.add(t),()=>{xf.delete(t),xf.size||(document.body.style.overflow=ZS,document.body.style.paddingRight=KS)}}function Hl({children:t,onClose:e,closeOnBackdrop:a=!0,drawer:n=!1,...i}){let s=(0,kl.useRef)(null),r=(0,kl.useRef)(!1);return(0,kl.useEffect)(()=>{let o=s.current;if(!o)return;let l=document.activeElement,u=_A();return o.showModal(),o.focus({preventScroll:!0}),()=>{o.close(),u(),l instanceof window.HTMLElement&&l.isConnected&&l.focus({preventScroll:!0})}},[]),(0,vf.jsx)(ug,{children:(0,vf.jsx)("dialog",{...i,"aria-modal":"true",className:"zoj-dialog",onCancel:o=>{o.preventDefault(),e?.()},ref:s,tabIndex:-1,children:(0,vf.jsx)("div",{className:n?"zoj-modal-backdrop zoj-modal-drawer":"zoj-modal-backdrop",onPointerDown:o=>{r.current=o.target===o.currentTarget},onClick:o=>{a&&r.current&&o.target===o.currentTarget&&e?.(),r.current=!1},children:t})})})}var di=`#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    cout << a + b << '\\n';
    return 0;
}`;function JS(t,e,a){if(a<=0)return 0;let n=[...e].filter((i,s)=>i===t[s]).length;return Math.round(n*6e4/Math.max(1e3,a))}var _t=Ke(It(),1);function cg({origin:t,onClose:e}){let a=(0,qa.useId)(),n=(0,qa.useRef)(null),i=(0,qa.useRef)(null),[s,r]=(0,qa.useState)(""),[o,l]=(0,qa.useState)(null),[u,c]=(0,qa.useState)(null),[h,d]=(0,qa.useState)(0),p=s===di;(0,qa.useEffect)(()=>(n.current?.focus({preventScroll:!0}),()=>{i.current!==null&&window.cancelAnimationFrame(i.current)}),[]),(0,qa.useEffect)(()=>{if(o===null||u!==null)return;let x=window.setInterval(()=>d(performance.now()),250);return()=>window.clearInterval(x)},[o,u]);function g(x){let L=performance.now();o===null&&x.length&&l(L),r(x.slice(0,di.length)),d(L),c(x===di?L:null)}function _(x){if(p||x.key!=="Tab"||x.shiftKey||x.ctrlKey||x.metaKey||x.altKey)return;x.preventDefault();let{selectionStart:L,selectionEnd:w}=x.currentTarget,T=s.slice(0,L)+"    "+s.slice(w);g(T),i.current!==null&&window.cancelAnimationFrame(i.current),i.current=window.requestAnimationFrame(()=>{n.current?.setSelectionRange(L+4,L+4),i.current=null})}function m(){i.current!==null&&window.cancelAnimationFrame(i.current),i.current=null,r(""),l(null),c(null),d(0),n.current?.focus()}let f=o===null?0:(u??h)-o,v=JS(di,s,f),y={"--typing-top":`${Math.max(0,t.top)}px`,"--typing-left":`${Math.max(0,t.left)}px`,"--typing-right":`${Math.max(0,window.innerWidth-t.left-t.width)}px`,"--typing-bottom":`${Math.max(0,window.innerHeight-t.top-t.height)}px`};return(0,_t.jsx)(Hl,{"aria-labelledby":"typing-room-title",onClose:e,closeOnBackdrop:!1,children:(0,_t.jsxs)("section",{className:"egg-typing",style:y,children:[(0,_t.jsxs)("header",{className:"egg-typing-bar",children:[(0,_t.jsxs)("h2",{id:"typing-room-title",children:[(0,_t.jsx)(On,{name:"code"}),(0,_t.jsx)("span",{children:"main.cpp"}),(0,_t.jsx)("small",{children:"C++17"})]}),(0,_t.jsxs)("div",{className:"egg-typing-tools",children:[p&&(0,_t.jsx)("span",{className:"egg-typing-done",children:"\uC644\uB8CC"}),(0,_t.jsxs)("output",{"aria-label":"\uD0C0\uC218",children:[(0,_t.jsx)("strong",{children:v}),(0,_t.jsx)("span",{children:"\uD0C0/\uBD84"})]}),(0,_t.jsx)("button",{type:"button","aria-label":"\uB2E4\uC2DC \uC2DC\uC791",onClick:m,children:(0,_t.jsx)(On,{name:"refresh"})}),(0,_t.jsx)("button",{type:"button","aria-label":"\uD0C0\uC774\uD551 \uB2EB\uAE30",onClick:e,children:(0,_t.jsx)(On,{name:"close"})})]})]}),(0,_t.jsxs)("div",{className:"egg-typing-sheet",children:[(0,_t.jsx)("div",{className:"egg-typing-gutter","aria-hidden":"true",children:di.split(`
`).map((x,L)=>(0,_t.jsx)("span",{children:String(L+1).padStart(2,"0")},L))}),(0,_t.jsxs)("div",{className:"egg-typing-surface",children:[(0,_t.jsx)("pre",{className:"egg-typing-reference","aria-hidden":"true",children:[...di].map((x,L)=>(0,_t.jsx)("span",{className:L<s.length?s[L]===x?"is-correct":"is-error":L===s.length?"is-current":"",children:x},L))}),(0,_t.jsx)("pre",{id:`${a}-source`,className:"sr-only",children:di}),(0,_t.jsx)("label",{className:"sr-only",htmlFor:a,children:"\uCF54\uB4DC \uB530\uB77C \uC785\uB825"}),(0,_t.jsx)("textarea",{id:a,ref:n,className:"egg-typing-input","aria-label":"\uCF54\uB4DC \uB530\uB77C \uC785\uB825","aria-describedby":`${a}-source`,value:s,onChange:x=>g(x.target.value),onKeyDown:_,onPaste:x=>x.preventDefault(),onDrop:x=>x.preventDefault(),maxLength:di.length,spellCheck:!1,autoCapitalize:"off",autoCorrect:"off",autoComplete:"off",readOnly:p,wrap:"off"})]})]})]})})}var vn=Ke(ma(),1);var SA={up:{x:0,y:-1},right:{x:1,y:0},down:{x:0,y:1},left:{x:-1,y:0}},MA={up:"down",down:"up",left:"right",right:"left"},jS=(t,e)=>t.x===e.x&&t.y===e.y,yf=(t,e,a)=>Math.max(e,Math.min(a,t));function bA(t,e,a=Math.random){let n=new Set(e.map(({x:s,y:r})=>`${s}:${r}`)),i=[];for(let s=0;s<t.rows;s++)for(let r=0;r<t.columns;r++)n.has(`${r}:${s}`)||i.push({x:r,y:s});return i.length?i[Math.floor(a()*i.length)]:null}function fg(t,e,a){let n=yf(Math.round(t.width||24),16,28),i=18,s=86,r=e<=760&&a>420?150:24,o=yf(t.left,i,e-i-n),l=yf(t.top,s,Math.max(s,a-r-n)),u=Math.max(0,Math.floor((o-i)/n)),c=Math.max(0,Math.floor((l-s)/n)),h=o-u*n,d=l-c*n,p=Math.max(4,Math.floor((e-i-h)/n)),g=Math.max(4,Math.floor((a-r-d)/n)),_={cell:n,columns:p,rows:g,left:h,top:d},m=[{x:u,y:c}],f=u>=p/2?"left":"right",v={x:yf(u+(f==="left"?-4:4),0,p-1),y:c};return{arena:_,body:m,direction:f,turns:[],food:v,phase:"ready"}}function _f(t,e){if(t.phase!=="running"&&t.phase!=="ready")return t;let a=t.turns.at(-1)??t.direction;return t.turns.length>=2||e===a||e===MA[a]?t:{...t,turns:[...t.turns,e]}}function QS(t,e=Math.random){if(t.phase!=="running")return t;let a=t.turns[0]??t.direction,n=SA[a],i={x:t.body[0].x+n.x,y:t.body[0].y+n.y},s=t.food!==null&&jS(i,t.food),r=s?t.body:t.body.slice(0,-1);if(i.x<0||i.y<0||i.x>=t.arena.columns||i.y>=t.arena.rows||r.some(u=>jS(u,i)))return{...t,direction:a,turns:[],phase:"over"};let o=[i,...t.body];s||o.pop();let l=s?bA(t.arena,o,e):t.food;return{...t,body:o,direction:a,turns:t.turns.slice(1),food:l,phase:l?"running":"won"}}var St=Ke(It(),1),$S={ArrowUp:"up",ArrowRight:"right",ArrowDown:"down",ArrowLeft:"left",w:"up",d:"right",s:"down",a:"left"};function CA(t){return window.addEventListener("resize",t),()=>window.removeEventListener("resize",t)}function LA(){return`${window.innerWidth}:${window.innerHeight}`}function dg({origin:t,onClose:e}){let a=(0,vn.useSyncExternalStore)(CA,LA,()=>"1024:768"),[n,i]=a.split(":").map(Number);return(0,St.jsx)(Hl,{"aria-label":"\uC9C0\uB801\uC774",onClose:e,closeOnBackdrop:!1,children:(0,St.jsx)(AA,{origin:t,width:n,height:i,onClose:e},a)})}function AA({origin:t,width:e,height:a,onClose:n}){let[i,s]=(0,vn.useState)(()=>fg(t,e,a)),[r,o]=(0,vn.useState)(0),l=(0,vn.useRef)(null),u=i.phase==="over"||i.phase==="won",c=i.phase==="paused";function h(){s(fg(t,e,a)),o(m=>m+1)}function d(){s(m=>({...m,phase:m.phase==="paused"?"running":m.phase==="ready"||m.phase==="running"?"paused":m.phase}))}(0,vn.useEffect)(()=>{if(i.phase!=="ready")return;let m=window.setTimeout(()=>s(f=>f.phase==="ready"?{...f,phase:"running"}:f),650);return()=>window.clearTimeout(m)},[i.phase,r]),(0,vn.useEffect)(()=>{if(i.phase!=="running")return;let m=window.setInterval(()=>s(f=>QS(f)),140);return()=>window.clearInterval(m)},[i.phase]),(0,vn.useEffect)(()=>{let m=v=>{if(v.ctrlKey||v.metaKey||v.altKey)return;let y=$S[v.key]??$S[v.key.toLowerCase()];y?(v.preventDefault(),s(x=>_f(x,y))):v.code==="Space"&&v.target===document.activeElement&&!(v.target instanceof window.HTMLButtonElement)&&(v.preventDefault(),s(x=>({...x,phase:x.phase==="paused"?"running":x.phase==="running"||x.phase==="ready"?"paused":x.phase})))},f=()=>{document.hidden&&s(v=>v.phase==="running"||v.phase==="ready"?{...v,phase:"paused"}:v)};return window.addEventListener("keydown",m),document.addEventListener("visibilitychange",f),()=>{window.removeEventListener("keydown",m),document.removeEventListener("visibilitychange",f)}},[]);function p(m){m.target.closest("button")||(l.current={x:m.clientX,y:m.clientY},m.currentTarget.setPointerCapture?.(m.pointerId))}function g(m){let f=l.current;if(l.current=null,!f)return;let v=m.clientX-f.x,y=m.clientY-f.y;if(Math.max(Math.abs(v),Math.abs(y))<18)return;let x=Math.abs(v)>Math.abs(y)?v>0?"right":"left":y>0?"down":"up";s(L=>_f(L,x))}let{arena:_}=i;return(0,St.jsxs)("section",{className:`egg-snake ${u?"is-ended":""}`,onPointerDown:p,onPointerUp:g,onPointerCancel:()=>{l.current=null},children:[(0,St.jsxs)("div",{className:"snake-toolbar",children:[(0,St.jsxs)("output",{"aria-label":"\uC9C0\uB801\uC774 \uAE38\uC774",children:[(0,St.jsx)("i",{"aria-hidden":"true"}),(0,St.jsx)("strong",{children:i.body.length})]}),(0,St.jsxs)("div",{children:[(0,St.jsx)("button",{type:"button","aria-label":c?"\uC9C0\uB801\uC774 \uACC4\uC18D\uD558\uAE30":"\uC9C0\uB801\uC774 \uC77C\uC2DC\uC815\uC9C0",onClick:d,disabled:u,children:(0,St.jsx)("svg",{viewBox:"0 0 24 24","aria-hidden":"true",fill:"currentColor",children:c?(0,St.jsx)("path",{d:"m8 5 11 7-11 7Z"}):(0,St.jsx)("path",{d:"M7 5h3v14H7zm7 0h3v14h-3z"})})}),(0,St.jsx)("button",{type:"button","aria-label":"\uC9C0\uB801\uC774 \uB2E4\uC2DC \uC2DC\uC791",onClick:h,children:(0,St.jsx)(On,{name:"refresh"})}),(0,St.jsx)("button",{type:"button","aria-label":"\uC9C0\uB801\uC774 \uB2EB\uAE30",onClick:n,children:(0,St.jsx)(On,{name:"close"})})]})]}),(0,St.jsxs)("div",{className:"snake-field","aria-hidden":"true",style:{left:_.left,top:_.top,width:_.columns*_.cell,height:_.rows*_.cell,"--snake-cell":`${_.cell}px`},children:[i.food&&(0,St.jsx)("i",{className:"snake-food",style:{left:i.food.x*_.cell,top:i.food.y*_.cell}}),i.body.map((m,f)=>(0,St.jsx)("i",{className:`snake-segment ${f===0?`is-head faces-${i.direction}`:""}`,style:{transform:`translate(${m.x*_.cell}px, ${m.y*_.cell}px)`,opacity:f===0?1:Math.max(.5,1-f*.025)}},`${r}:${f}`))]}),(c||u)&&(0,St.jsx)("div",{className:"snake-return",children:(0,St.jsxs)("button",{type:"button",onClick:u?h:d,children:[(0,St.jsx)(On,{name:u?"refresh":"arrowRight"}),u?"\uB2E4\uC2DC \uD558\uAE30":"\uACC4\uC18D\uD558\uAE30"]})}),(0,St.jsx)("div",{className:"snake-direction-pad","aria-label":"\uC9C0\uB801\uC774 \uBC29\uD5A5",children:["up","left","down","right"].map(m=>(0,St.jsx)("button",{type:"button",className:`points-${m}`,"aria-label":{up:"\uC704\uB85C",left:"\uC67C\uCABD\uC73C\uB85C",down:"\uC544\uB798\uB85C",right:"\uC624\uB978\uCABD\uC73C\uB85C"}[m],disabled:c||u,onClick:()=>s(f=>_f(f,m)),children:(0,St.jsx)(On,{name:"arrowRight"})},m))})]})}var Sf=Ke(ma(),1),tM=Ke(Vu(),1);var TA="zoj-spotlight-navigation";function eM(t,e){let a=0,n=e,i=()=>{t.style.setProperty("--spot-x",`${n.x}px`),t.style.setProperty("--spot-y",`${n.y}px`),a=0},s=o=>{o.pointerType&&o.pointerType!=="mouse"||(n={x:o.clientX,y:o.clientY},a||(a=window.requestAnimationFrame(i)))},r=o=>{if(o.defaultPrevented||o.button!==0||o.altKey||o.ctrlKey||o.metaKey||o.shiftKey)return;let l=o.composedPath().find(c=>c instanceof HTMLAnchorElement);if(!l?.href||l.hasAttribute("download")||l.target&&l.target!=="_self")return;let u=new URL(l.href);if(!(u.origin!==location.origin||u.pathname===location.pathname&&u.search===location.search))try{sessionStorage.setItem(TA,JSON.stringify({target:u.href,point:n}))}catch{}};return i(),window.addEventListener("pointermove",s,{passive:!0}),document.addEventListener("click",r),()=>{window.removeEventListener("pointermove",s),document.removeEventListener("click",r),window.cancelAnimationFrame(a)}}var aM=Ke(It(),1);function hg({point:t}){let e=(0,Sf.useRef)(null);return(0,Sf.useEffect)(()=>e.current?eM(e.current,t):void 0,[t]),(0,tM.createPortal)((0,aM.jsx)("div",{ref:e,className:"egg-spotlight","aria-hidden":"true",style:{"--spot-x":`${t.x}px`,"--spot-y":`${t.y}px`}}),document.body)}var ao=Ke(It(),1),nM="(min-width: 769px) and (hover: hover) and (pointer: fine)";function wA(t){if(typeof window.matchMedia!="function")return()=>{};let e=window.matchMedia(nM);return e.addEventListener("change",t),()=>e.removeEventListener("change",t)}function EA(){return typeof window.matchMedia=="function"&&window.matchMedia(nM).matches}function pg({children:t}){let e=(0,ns.useSyncExternalStore)(wA,EA,()=>!1),[a,n]=(0,ns.useState)(null),[i,s]=(0,ns.useState)(null),[r,o]=(0,ns.useState)(null),l=(0,ns.useRef)(0);return(0,ao.jsxs)(lg.Provider,{value:{snakeActive:i!==null,openSnake:u=>{n(null),s(u)},openTyping:u=>{s(null),n(u)},tapSpotlight:u=>{!e||r||document.querySelector(".egg-spotlight")||(l.current+=1,l.current>=3&&o(u))}},children:[t,i&&(0,ao.jsx)(dg,{origin:i,onClose:()=>s(null)}),a&&(0,ao.jsx)(cg,{origin:a,onClose:()=>n(null)}),r&&e&&(0,ao.jsx)(hg,{point:r})]})}var u1=Ke(ma(),1);var lr=Ke(ma(),1);var bf=Ke(ma());var iM=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),IA=t=>t.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,a,n)=>n?n.toUpperCase():a.toLowerCase()),mg=t=>{let e=IA(t);return e.charAt(0).toUpperCase()+e.slice(1)},Mf=(...t)=>t.filter((e,a,n)=>!!e&&e.trim()!==""&&n.indexOf(e)===a).join(" ").trim(),sM=t=>{for(let e in t)if(e.startsWith("aria-")||e==="role"||e==="title")return!0};var Vl=Ke(ma());var rM={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};var oM=(0,Vl.forwardRef)(({color:t="currentColor",size:e=24,strokeWidth:a=2,absoluteStrokeWidth:n,className:i="",children:s,iconNode:r,...o},l)=>(0,Vl.createElement)("svg",{ref:l,...rM,width:e,height:e,stroke:t,strokeWidth:n?Number(a)*24/Number(e):a,className:Mf("lucide",i),...!s&&!sM(o)&&{"aria-hidden":"true"},...o},[...r.map(([u,c])=>(0,Vl.createElement)(u,c)),...Array.isArray(s)?s:[s]]));var wa=(t,e)=>{let a=(0,bf.forwardRef)(({className:n,...i},s)=>(0,bf.createElement)(oM,{ref:s,iconNode:e,className:Mf(`lucide-${iM(mg(t))}`,`lucide-${t}`,n),...i}));return a.displayName=mg(t),a};var RA=[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]],Gl=wa("arrow-down",RA);var DA=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],hi=wa("arrow-right",DA);var UA=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Vs=wa("check",UA);var PA=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],no=wa("chevron-down",PA);var BA=[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]],is=wa("code-xml",BA);var OA=[["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M14 2v2",key:"6buw04"}],["path",{d:"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1",key:"pwadti"}],["path",{d:"M6 2v2",key:"colzsn"}]],ql=wa("coffee",OA);var NA=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],Wl=wa("refresh-cw",NA);var Cf=Ke(ma(),1),xg=Ke(It(),1),FA={editor:"https://editor.zoj.kr/problems","editor/about":"https://editor.zoj.kr/",contests:"https://contest.zoj.kr/contests",guide:"https://contest.zoj.kr/judge-status","contests/host":"https://contest.zoj.kr/support/host",problems:"https://problems.zoj.kr/problems",help:"/support/help/"};function Nn({to:t,...e}){return(0,xg.jsx)("a",{href:FA[t]||t,...e})}function gg({children:t,cls:e=""}){let a=(0,Cf.useRef)(null);return(0,Cf.useEffect)(()=>{let n=a.current;if(n.getBoundingClientRect().top<window.innerHeight-10)return;let i=new IntersectionObserver(([s])=>{s.isIntersecting&&(n.classList.remove("out"),i.disconnect())},{rootMargin:"0px 0px -3% 0px"});return n.classList.add("out"),i.observe(n),()=>i.disconnect()},[]),(0,xg.jsx)("div",{ref:a,className:"reveal "+e,children:t})}var ze=Ke(It(),1);function _R(){let{openSnake:t,snakeActive:e}=GS(),a=(0,lr.useRef)(),n=(0,lr.useRef)(),i=(0,lr.useRef)(),s=(0,lr.useRef)(),r="a";return(0,lr.useEffect)(()=>{let o=a.current,l=o.parentElement,u=n.current,c=i.current,h=!0,d=!0,p=!1,g=!1,_,m=0,f=0,v=0,y=0,x=0,L=0,w=0,T=-4e3;if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;function C(H){let j=l.getBoundingClientRect();y=Math.max(-1,Math.min(1,(H.clientX-j.left-j.width/2)*2/j.width)),x=Math.max(-1,Math.min(1,(H.clientY-j.top-j.height/2)*2/j.height))}function M(){y=x=0}function I(){performance.now()-T>1100&&(T=performance.now())}function N(H){if(!h||!d||(m=requestAnimationFrame(N),document.hidden||H-f<24))return;let j=c.dataset.playing==="true";if(g&&j)return;g=j,f=H,v=H*.001,L+=(y-L)*.09,w+=(x-w)*.09;let F=Math.min(1,Math.max(0,(H-T)/1100)),ue=F===1?0:F*F*(3-2*F),pe=Math.min(1,scrollY/760),_e=-w*.14+pe*.395+Math.sin(v*.68)*.028,ke=L*.235+Math.sin(v*.83)*.062;if(_){let je=_.paint(_e,ke,ue,!g);c.style.left=(1+je.x)*50+"%",c.style.top=(1-je.y)*50+"%"}else o.style.transform="rotateY("+(ke+ue*6.283)+"rad) rotateX("+-_e+"rad)";l.style.setProperty("--dx",L*14+"px"),l.style.setProperty("--dy",w*9+pe*42+"px")}let G=new IntersectionObserver(([H])=>{d=H.isIntersecting,cancelAnimationFrame(m),d&&(m=requestAnimationFrame(N))});G.observe(l),window.addEventListener("pointermove",C),window.addEventListener("blur",M),u.addEventListener("click",I);let X=document.createElement("canvas"),q=X.getContext("webgl2",{failIfMajorPerformanceCaveat:!0});if(q){let H=q.getExtension("WEBGL_debug_renderer_info"),j=H&&/swiftshader|llvmpipe/i.test(q.getParameter(H.UNMASKED_RENDERER_WEBGL));q.getExtension("WEBGL_lose_context")?.loseContext(),j||Promise.resolve().then(()=>(n1(),a1)).then(({create:F})=>{p||(_=F(s.current,r),g=!1,o.style.transform="",o.classList.add("loaded"))}).catch(()=>o.classList.remove("loaded"))}return()=>{p=!0,h=!1,G.disconnect(),cancelAnimationFrame(m),window.removeEventListener("pointermove",C),window.removeEventListener("blur",M),u.removeEventListener("click",I),_?.dispose(),o.style.transform="",o.classList.remove("loaded")}},[r]),(0,ze.jsxs)("div",{ref:a,className:"mono3d",children:[(0,ze.jsx)("button",{type:"button",ref:n,className:"mono-rotate","aria-label":"ZOJ \uD68C\uC804"}),(0,ze.jsxs)("div",{className:"mono-word",children:[(0,ze.jsxs)("span",{"aria-hidden":"true",children:["Z",(0,ze.jsx)("i",{children:"O"}),"J"]}),(0,ze.jsx)("button",{type:"button",ref:i,className:"home-monogram-dot","aria-label":"ZOJ \uB124\uBAA8 \uC810","aria-haspopup":"dialog","data-playing":e,onClick:o=>{o.currentTarget.focus({preventScroll:!0}),t(o.currentTarget.getBoundingClientRect())}})]}),(0,ze.jsx)("canvas",{ref:s,"aria-hidden":"true"},r)]})}function Gx(){return(0,ze.jsxs)("section",{className:"launch",children:[(0,ze.jsx)("div",{className:"aurora"}),(0,ze.jsxs)("div",{className:"wrap launchWrap",children:[(0,ze.jsxs)("div",{className:"launchHead",children:[(0,ze.jsx)("span",{children:"ZERONE ONLINE JUDGE"}),(0,ze.jsx)("h1",{children:(0,ze.jsxs)(ze.Fragment,{children:["\uD504\uB85C\uADF8\uB798\uBC0D \uB300\uD68C\uC640 ",(0,ze.jsx)("span",{children:"\uC54C\uACE0\uB9AC\uC998 \uBB38\uC81C \uD480\uC774"})]})}),(0,ze.jsx)("p",{children:"\uBB38\uC81C\uB97C \uB9CC\uB4E4\uACE0, \uB300\uD68C\uB97C \uC5F4\uACE0, \uD568\uAED8 \uD480\uC5B4\uC694."})]}),(0,ze.jsxs)("div",{className:"universe",children:[(0,ze.jsx)("div",{className:"halo"}),(0,ze.jsx)("div",{className:"orbit first",children:(0,ze.jsx)("i",{})}),(0,ze.jsx)("div",{className:"orbit second",children:(0,ze.jsx)("i",{})}),(0,ze.jsx)(_R,{}),(0,ze.jsxs)(Nn,{to:"editor",className:"satellite code",children:[(0,ze.jsx)("i",{children:(0,ze.jsx)(is,{})}),(0,ze.jsxs)("div",{children:[(0,ze.jsx)("small",{children:"C++17"}),(0,ze.jsxs)("strong",{children:["int main() ","{ return 0; }"]})]})]}),(0,ze.jsxs)(Nn,{to:"guide",className:"satellite result",children:[(0,ze.jsx)("i",{children:(0,ze.jsx)(Vs,{})}),(0,ze.jsxs)("div",{children:[(0,ze.jsx)("small",{children:"\uD310\uC815 \uC608\uC2DC"}),(0,ze.jsx)("strong",{children:"Accepted"})]})]}),(0,ze.jsx)("span",{className:"satStar one",children:"\u2733"}),(0,ze.jsx)("span",{className:"satStar two",children:"\u2726"}),(0,ze.jsxs)("small",{className:"coord",children:["ZERONE",(0,ze.jsx)("br",{}),"ONLINE JUDGE"]})]}),(0,ze.jsx)("div",{className:"launchGo",children:(0,ze.jsxs)(Nn,{className:"more",to:"#explore",children:["ZOJ \uB458\uB7EC\uBCF4\uAE30",(0,ze.jsx)(Gl,{size:16})]})})]})]})}var Pu=Ke(ma(),1);var i1=[{id:"2026-dspc",title:"2026 DSPC",name:"Dankook Univ. SWAG Programming Contest",organization:"\uB2E8\uAD6D\uB300\uD559\uAD50 \uC54C\uACE0\uB9AC\uC998 \uB3D9\uC544\uB9AC SWAG",date:"2026-11-15",hours:3,teams:14,participants:14,submissions:226,submissionScope:"\uB300\uD68C \uC911 \uCC38\uAC00\uC790 \uC81C\uCD9C",problems:8,testCases:480},{id:"2026-zoac",title:"2026 ZOAC",name:"Zero One Algorithm Contest",organization:"\uD55C\uC591\uB300\uD559\uAD50 ERICA \uD559\uD68C \uC601\uACFC\uC77C",date:"2026-11-12",hours:3,teams:16,participants:16,submissions:77,submissionScope:"\uB300\uD68C \uC911 \uCC38\uAC00\uC790 \uC81C\uCD9C",problems:10,testCases:569},{id:"2026-hepc",title:"2026 HEPC",name:"Hanyang ERICA Programming Contest",organization:"\uD55C\uC591\uB300\uD559\uAD50 ERICA \uD559\uD68C \uC601\uACFC\uC77C",date:"2026-05-28",hours:2,teams:30,participants:51,submissions:350,submissionScope:"\uC804\uCCB4 \uC81C\uCD9C \uAC74\uC218",problems:15,testCases:728}];var SR=["\uC544\uBA54\uB9AC\uCE74\uB178","\uB77C\uB5BC","\uBC14\uB2D0\uB77C\uB77C\uB5BC","\uCE74\uD478\uCE58\uB178","\uB808\uBAA8\uB124\uC774\uB4DC","\uB179\uCC28"];function qx(t=Math.random){let e=Array.from({length:3},()=>{let n=[...SR];for(let i=n.length-1;i>0;i--){let s=Math.floor(t()*(i+1));[n[i],n[s]]=[n[s],n[i]]}return n.slice(0,3+Math.floor(t()*3)).map(i=>({menu:i,quantity:1+Math.floor(t()*3)}))}),a=[...new Set(e.flat().map(n=>n.menu))];return{receipts:e,target:a[Math.floor(t()*a.length)]}}function s1({receipts:t,target:e}){return t.flat().reduce((a,n)=>a+(n.menu===e?n.quantity:0),0)}var ee=Ke(It(),1),MR=[{id:"problems",title:"\uBB38\uC81C\uC9D1",intro:"\uC6D0\uD558\uB294 \uBB38\uC81C\uB97C \uACE8\uB77C \uD480\uACE0, \uCE5C\uAD6C\uB4E4\uACFC \uBB38\uC81C\uC14B\uC744 \uACF5\uC720\uD574\uC694."},{id:"contests",title:"\uB300\uD68C",intro:"\uAC1C\uC778\uC774\uB098 \uD300\uC73C\uB85C \uCC38\uAC00\uD558\uACE0, \uC9C1\uC811 \uB300\uD68C\uB97C \uC5F4 \uC218\uB3C4 \uC788\uC5B4\uC694."},{id:"editor",title:"\uC5D0\uB514\uD130",intro:"\uC9C0\uBB38\uACFC \uD14C\uC2A4\uD2B8\uB97C \uB9CC\uB4E4\uACE0 \uC5EC\uB7EC \uD480\uC774\uB85C \uBB38\uC81C\uB97C \uAC80\uC99D\uD574\uC694.",to:"editor/about"}];function bR({id:t}){return(0,ee.jsxs)("svg",{className:"path-mark mark-"+t,width:"82",height:"72",viewBox:"0 0 82 72",fill:"none",stroke:"currentColor",strokeWidth:"2.1",strokeLinejoin:"round",strokeLinecap:"round","aria-hidden":"true",children:[(0,ee.jsx)("ellipse",{cx:"39",cy:"62",rx:"26",ry:"4.5",fill:"var(--wash)",stroke:"none"}),t==="contests"?(0,ee.jsxs)(ee.Fragment,{children:[(0,ee.jsx)("path",{fill:"var(--wash)",d:"M23 19h-12c0 13 6 18 17 19m28-19h12c0 13-6 18-17 19"}),(0,ee.jsx)("path",{strokeWidth:"5",stroke:"var(--card)",d:"M20 23h-4q1 7 7 9m35-9h5q-1 7-7 9"}),(0,ee.jsx)("path",{fill:"var(--fill)",d:"M36 39v7q0 6-7 9h21q-7-3-7-9v-7Z"}),(0,ee.jsx)("path",{fill:"var(--wash)",d:"M21 14h37Q58 44 39.5 44T21 14Z"}),(0,ee.jsx)("path",{stroke:"none",fill:"var(--fill)",d:"M51 15h6Q56 43 39 43l-4-.7c9-3 15-10 16-27Z"}),(0,ee.jsx)("path",{fill:"var(--card)",d:"M39.5 19l2.6 5.6 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6-4.4-4.2 6-.8Z"}),(0,ee.jsx)("rect",{x:"26",y:"55",width:"27",height:"6.8",rx:"2.4",fill:"var(--wash)"}),(0,ee.jsx)("path",{d:"M10 7l3 3m54 0 3-3M40 4v3"})]}):t==="editor"?(0,ee.jsxs)(ee.Fragment,{children:[(0,ee.jsx)("rect",{x:"10",y:"12",width:"54",height:"44",rx:"6",fill:"var(--wash)"}),(0,ee.jsx)("path",{d:"M10 23h54M17 17.5h.3m5 0h.3m5 0h.3"}),(0,ee.jsx)("path",{strokeWidth:"2.8",d:"m26 33-6 5.5 6 5.5m12-11 6 5.5-6 5.5m-3.5-14-5 17"}),(0,ee.jsx)("path",{fill:"var(--card)",d:"m46 60 2-11 19-24q3-4 7 0l1.5 1.2q3 3 .3 6.5l-19.5 24Z"}),(0,ee.jsx)("path",{fill:"var(--fill)",d:"m48 49 16-20 8 7-15.7 20.7Z"}),(0,ee.jsx)("path",{d:"m46.5 58.9.7-4.8 4.3 3.4Z",fill:"currentColor"})]}):(0,ee.jsxs)(ee.Fragment,{children:[(0,ee.jsx)("path",{d:"M10 19h61v37Q54 52 40 61q-14-9-30-5Z",fill:"var(--fill)"}),(0,ee.jsx)("path",{d:"M40 55q-9-7-26-6V12q17-1 26 6 9-7 26-6v37q-17-1-26 6Z",fill:"var(--wash)"}),(0,ee.jsx)("path",{d:"M40 18v37M21 23l11 2m-11 5 11 2m-11 5 7 1m20-13 10-2m-10 9 10-2"}),(0,ee.jsx)("circle",{cx:"60",cy:"49",r:"13",fill:"var(--card)"}),(0,ee.jsx)("path",{strokeWidth:"3",d:"m54 49 4 4 8-9"})]})]})}function r1(){return(0,ee.jsx)("section",{id:"explore",tabIndex:-1,className:"wrap home-block home-paths","aria-label":"ZOJ \uB458\uB7EC\uBCF4\uAE30",children:MR.map(({id:t,title:e,intro:a,to:n})=>(0,ee.jsx)("article",{id:"explore-"+t,tabIndex:-1,children:(0,ee.jsxs)(Nn,{to:n||t,className:"path-link",children:[(0,ee.jsx)(bR,{id:t}),(0,ee.jsxs)("h2",{children:[e," ",(0,ee.jsx)(hi,{size:21})]}),(0,ee.jsx)("p",{children:a})]})},t))})}function o1(){let[t,e]=(0,Pu.useState)(()=>{let c=7;return qx(()=>(c=c*16807%2147483647)/2147483647)}),[a,n]=(0,Pu.useState)(""),[i,s]=(0,Pu.useState)(null),[r,o]=(0,Pu.useState)(!1),l=s1(t);function u(){e(qx()),s(null),n("")}return(0,ee.jsx)("section",{id:"coding-test",tabIndex:-1,className:"home-block cafe","aria-labelledby":"cafe-title",children:(0,ee.jsxs)(gg,{cls:"wrap cafe-inner",children:[(0,ee.jsxs)("div",{className:"cafe-copy",children:[(0,ee.jsx)("h2",{id:"cafe-title",children:"\uCF54\uB529 \uD14C\uC2A4\uD2B8\uB780?"}),(0,ee.jsx)("p",{children:"\uC8FC\uC5B4\uC9C4 \uBB38\uC81C\uB97C \uCF54\uB4DC\uB85C \uD480\uC5B4 \uBCF4\uB294 \uC2DC\uD5D8\uC774\uC5D0\uC694."}),(0,ee.jsxs)("p",{children:["\uCE74\uD398\uC5D0\uC11C \uD558\uB8E8 \uB3D9\uC548 \uD314\uB9B0 \uC74C\uB8CC\uB97C \uC138\uC5B4 \uBCFC\uAE4C\uC694?",(0,ee.jsx)("br",{})," \uC601\uC218\uC99D \uC138 \uC7A5\uC740 \uAE08\uBC29 \uC138\uACA0\uC9C0\uB9CC, \uB9CC \uC7A5\uC774\uB77C\uBA74 \uC5B4\uB5A8\uAE4C\uC694?"]}),(0,ee.jsxs)("div",{className:"story-links",children:[(0,ee.jsxs)(Nn,{to:"problems",children:["\uCCAB \uBB38\uC81C \uD480\uC5B4\uBCF4\uAE30 ",(0,ee.jsx)(hi,{size:17})]}),(0,ee.jsxs)(Nn,{to:"guide",children:["\uCC44\uC810 \uBC29\uBC95 ",(0,ee.jsx)(hi,{size:17})]}),(0,ee.jsxs)(Nn,{to:"help",children:["\uB3C4\uC6C0\uB9D0 ",(0,ee.jsx)(hi,{size:17})]})]})]}),(0,ee.jsxs)("div",{className:"coffee-example",children:[(0,ee.jsxs)("div",{className:"coffee-prompt",children:[(0,ee.jsxs)("h3",{children:["\uC624\uB298 \uD314\uB9B0 ",(0,ee.jsx)("strong",{children:t.target}),"\uB294 \uBAA8\uB450 \uBA87 \uC794\uC77C\uAE4C\uC694?"]}),(0,ee.jsxs)("button",{type:"button",onClick:u,"aria-label":"\uB2E4\uB978 \uC8FC\uBB38 \uBCF4\uAE30",title:"\uB2E4\uB978 \uC8FC\uBB38 \uBCF4\uAE30",children:[(0,ee.jsx)(Wl,{size:15}),"\uB2E4\uB978 \uC8FC\uBB38"]})]}),(0,ee.jsx)("div",{className:"coffee-orders",children:t.receipts.map((c,h)=>(0,ee.jsxs)("section",{"aria-label":"\uC601\uC218\uC99D "+(h+1),children:[(0,ee.jsxs)("h4",{children:[(0,ee.jsx)(ql,{size:16}),"\uC8FC\uBB38 ",h+1]}),c.map(({menu:d,quantity:p})=>(0,ee.jsxs)("div",{"data-hit":(i!==null||r)&&d===t.target,children:[(0,ee.jsx)("span",{children:d}),(0,ee.jsxs)("b",{children:[p,"\uC794"]})]},d))]},h))}),(0,ee.jsxs)("form",{onSubmit:c=>{c.preventDefault(),s(Number(a)===l)},children:[(0,ee.jsxs)("label",{children:[(0,ee.jsx)("input",{"aria-label":"\uC74C\uB8CC \uC218\uB7C9",autoComplete:"off",placeholder:"0",inputMode:"numeric",pattern:"[0-9]+",maxLength:3,value:a,onChange:c=>{n(c.target.value),s(null)},required:!0}),"\uC794"]}),(0,ee.jsx)("button",{className:"btn",type:"submit",children:"\uC815\uB2F5 \uD655\uC778"}),(0,ee.jsxs)("button",{className:"coffee-code-toggle",type:"button","aria-controls":"coffee-solution","aria-expanded":r,onClick:()=>o(!r),children:["\uCF54\uB4DC\uB85C \uBCF4\uAE30 ",(0,ee.jsx)(no,{size:16})]})]}),(0,ee.jsx)("div",{role:"status",className:"coffee-answer","data-correct":i,children:i===!0?(0,ee.jsxs)(ee.Fragment,{children:[(0,ee.jsx)(Vs,{size:18}),"\uB9DE\uC558\uC5B4\uC694! ",t.target,"\uB294 \uBAA8\uB450 ",l,"\uC794\uC774\uC5D0\uC694."]}):i===!1?"\uD45C\uC2DC\uB41C \uC74C\uB8CC\uC758 \uC794 \uC218\uB97C \uB2E4\uC2DC \uB354\uD574 \uBCF4\uC138\uC694.":null}),(0,ee.jsxs)("div",{id:"coffee-solution",hidden:!r,children:[(0,ee.jsxs)("p",{children:["\uC8FC\uBB38\uC744 \uD558\uB098\uC529 \uC77D\uB2E4\uAC00 \uC774\uB984\uC774 \u2018",t.target,"\u2019\uC778 \uC74C\uB8CC\uB97C \uB9CC\uB098\uBA74 \uC794 \uC218\uB97C \uB354\uD574\uC694."]}),(0,ee.jsx)("pre",{"aria-label":"\uD30C\uC774\uC36C \uD480\uC774",children:(0,ee.jsxs)("code",{children:[`total = 0
`,(0,ee.jsx)("b",{children:"for"})," order ",(0,ee.jsx)("b",{children:"in"}),` receipts:
    `,(0,ee.jsx)("b",{children:"for"})," name, cups ",(0,ee.jsx)("b",{children:"in"}),` order:
        `,(0,ee.jsx)("b",{children:"if"})," name == ",(0,ee.jsx)("em",{children:JSON.stringify(t.target)}),`:
            total += cups
print(total)`,(0,ee.jsx)("span",{children:"  # "+l})]})}),(0,ee.jsx)("p",{children:"\uCC44\uC810\uAE30\uB294 \uB2E4\uB978 \uC8FC\uBB38\uC744 \uB123\uC5B4\uB3C4 \uC81C\uD55C \uC2DC\uAC04\uACFC \uBA54\uBAA8\uB9AC \uC548\uC5D0\uC11C \uB2F5\uC744 \uB9DE\uD788\uB294\uC9C0 \uD655\uC778\uD574\uC694."})]})]})]})})}var CR=new Intl.DateTimeFormat("ko-KR",{year:"numeric",month:"long",day:"numeric",timeZone:"UTC"});function l1(){return(0,ee.jsx)("section",{id:"past-contests",tabIndex:-1,"aria-labelledby":"past-title",className:"wrap home-block home-events",children:(0,ee.jsxs)(gg,{children:[(0,ee.jsxs)("div",{className:"past-heading",children:[(0,ee.jsx)("h2",{id:"past-title",children:"ZOJ\uC5D0\uC11C \uC5F4\uB9B0 \uB300\uD68C"}),(0,ee.jsxs)(Nn,{className:"more",to:"contests/host",children:["\uB300\uD68C \uAC1C\uCD5C \uBB38\uC758 ",(0,ee.jsx)(hi,{size:17})]})]}),(0,ee.jsx)("ol",{className:"past-list",children:i1.map(t=>(0,ee.jsx)("li",{children:(0,ee.jsxs)("details",{children:[(0,ee.jsxs)("summary",{children:[(0,ee.jsxs)("span",{className:"event-info",children:[(0,ee.jsx)("time",{dateTime:t.date,children:CR.format(new Date(t.date))}),(0,ee.jsx)("strong",{children:t.title}),(0,ee.jsx)("span",{children:t.organization})]}),(0,ee.jsxs)("span",{className:"event-size",children:[t.participants,"\uBA85 \uCC38\uC5EC ",(0,ee.jsx)("i",{})," ",t.problems,"\uBB38\uC81C ",(0,ee.jsx)("i",{})," ",t.hours,"\uC2DC\uAC04"]}),(0,ee.jsx)(no,{size:20})]}),(0,ee.jsxs)("div",{className:"past-details",children:[(0,ee.jsx)("p",{lang:"en",children:t.name}),(0,ee.jsxs)("p",{children:[t.teams,"\uD300 \xB7 \uD14C\uC2A4\uD2B8\uCF00\uC774\uC2A4 ",t.testCases,"\uAC1C \xB7"," ",t.submissionScope," ",t.submissions,"\uAC74"]})]})]})},t.id))})]})})}var qn=Ke(It(),1);function Wx(){return(0,qn.jsxs)(qn.Fragment,{children:[(0,qn.jsx)(Gx,{}),(0,qn.jsx)("div",{id:"home-explore",children:(0,qn.jsx)(r1,{})}),(0,qn.jsx)(o1,{}),(0,qn.jsx)(l1,{}),(0,u1.createElement)("zoj-public-notices")]})}var Xx=Ke(It(),1);function Yx(){return(0,Xx.jsx)(pg,{children:(0,Xx.jsx)(Wx,{})})}var d1=Ke(It(),1),c1=document.getElementById("home-app");c1&&(0,f1.hydrateRoot)(c1,(0,d1.jsx)(Yx,{}));})();
/*! Bundled license information:

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

lucide-react/dist/esm/shared/src/utils.js:
lucide-react/dist/esm/defaultAttributes.js:
lucide-react/dist/esm/Icon.js:
lucide-react/dist/esm/createLucideIcon.js:
lucide-react/dist/esm/icons/arrow-down.js:
lucide-react/dist/esm/icons/arrow-right.js:
lucide-react/dist/esm/icons/check.js:
lucide-react/dist/esm/icons/chevron-down.js:
lucide-react/dist/esm/icons/code-xml.js:
lucide-react/dist/esm/icons/coffee.js:
lucide-react/dist/esm/icons/refresh-cw.js:
lucide-react/dist/esm/lucide-react.js:
  (**
   * @license lucide-react v0.526.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
