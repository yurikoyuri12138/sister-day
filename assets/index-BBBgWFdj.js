var e=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports);(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var t=e((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator,h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function y(){}y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var ee=b.prototype=new y;ee.constructor=b,g(ee,v.prototype),ee.isPureReactComponent=!0;var te=Array.isArray;function ne(){}var x={H:null,A:null,T:null,S:null},re=Object.prototype.hasOwnProperty;function S(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function ie(e){return typeof e==`object`&&!!e&&e.$$typeof===t}var ae=/\/+/g;function oe(e,t){return typeof e==`object`&&e&&e.key!=null?function(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}(``+e.key):t.toString(36)}function se(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(ne,ne):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function ce(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,ce(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+oe(e,0):a,te(o)?(i=``,c!=null&&(i=c.replace(ae,`$&/`)+`/`),ce(o,r,i,``,function(e){return e})):o!=null&&(ie(o)&&(o=function(e,t){return S(e.type,t,e.props)}(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(ae,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(te(e))for(var u=0;u<e.length;u++)a=e[u],s=l+oe(a,u),c+=ce(a,r,i,s,o);else if(typeof(u=function(e){return typeof e!=`object`||!e?null:typeof(e=m&&e[m]||e[`@@iterator`])==`function`?e:null}(e))==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+oe(a,u++),c+=ce(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return ce(se(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function le(e,t,n){if(e==null)return e;var r=[],i=0;return ce(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function ue(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var de=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function fe(e){var t=x.T,n={};n.types=t===null?null:t.types,x.T=n;try{var r=e(),i=x.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(ne,de)}catch(e){de(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),x.T=t}}function pe(e){var t=x.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else fe(pe.bind(null,e))}var me={map:le,forEach:function(e,t,n){le(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return le(e,function(){t++}),t},toArray:function(e){return le(e,function(e){return e})||[]},only:function(e){if(!ie(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=me,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=x,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return x.H.useMemoCache(e)}},e.addTransitionType=pe,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!re.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return S(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)re.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps)i[r]===void 0&&(i[r]=o[r]);return S(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=ie,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:ue}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=fe,e.unstable_useCacheRefresh=function(){return x.H.useCacheRefresh()},e.use=function(e){return x.H.use(e)},e.useActionState=function(e,t,n){return x.H.useActionState(e,t,n)},e.useCallback=function(e,t){return x.H.useCallback(e,t)},e.useContext=function(e){return x.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return x.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return x.H.useEffect(e,t)},e.useEffectEvent=function(e){return x.H.useEffectEvent(e)},e.useId=function(){return x.H.useId()},e.useImperativeHandle=function(e,t,n){return x.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return x.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return x.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return x.H.useMemo(e,t)},e.useOptimistic=function(e,t){return x.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return x.H.useReducer(e,t,n)},e.useRef=function(e){return x.H.useRef(e)},e.useState=function(e){return x.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return x.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return x.H.useTransition()},e.version=`19.3.1`})),n=e(((e,n)=>{n.exports=t()})),r=e((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function ee(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,te||(te=!0,ae());else{var t=n(l);t!==null&&ce(ee,t.startTime-e)}}}var te=!1,ne=-1,x=5,re=-1;function S(){return g?!0:!(e.unstable_now()-re<x)}function ie(){if(g=!1,te){var t=e.unstable_now();re=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(ne),ne=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&S());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&ce(ee,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?ae():te=!1}}}var ae;if(typeof y==`function`)ae=function(){y(ie)};else if(typeof MessageChannel<`u`){var oe=new MessageChannel,se=oe.port2;oe.port1.onmessage=ie,ae=function(){se.postMessage(null)}}else ae=function(){_(ie,0)};function ce(t,n){ne=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):x=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(ne),ne=-1):h=!0,ce(ee,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,te||(te=!0,ae()))),r},e.unstable_shouldYield=S,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),i=e(((e,t)=>{t.exports=r()})),a=e((e=>{var t=n();function r(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function i(){}var a={d:{f:i,r:function(){throw Error(r(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},o=Symbol.for(`react.portal`),s=Symbol.for(`react.recoverable`),c=Symbol.for(`react.optimistic_key`),l=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function u(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,e.browser=function(e){return{$$typeof:s,_reason:e}},e.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(r(299));return function(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:r==null?null:r===c?c:``+r,children:e,containerInfo:t,implementation:n}}(e,t,null,n)},e.flushSync=function(e){var t=l.T,n=a.p;try{if(l.T=null,a.p=2,e)return e()}finally{l.T=t,a.p=n,a.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,a.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&a.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=u(n,t.crossOrigin),i=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?a.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:i,fetchPriority:o}):n===`script`&&a.d.X(e,{crossOrigin:r,integrity:i,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=u(t.as,t.crossOrigin);a.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??a.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=u(n,t.crossOrigin);a.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=u(t.as,t.crossOrigin);a.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else a.d.m(e)}},e.requestFormReset=function(e){a.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return l.H.useFormState(e,t,n)},e.useFormStatus=function(){return l.H.useHostTransitionStatus()},e.version=`19.3.1`})),o=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=a()})),s=e((e=>{var t=i(),r=n(),a=o();function s(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function c(e){for(var t=e,n=t;n&&!n.alternate;)(t=n).flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function l(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function u(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function d(e){if(c(e)!==e)throw Error(s(188))}function f(e){var t=e.alternate;if(!t){if((t=c(e))===null)throw Error(s(188));return t===e?e:null}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var a=i.alternate;if(a===null){if((r=i.return)!==null){n=r;continue}break}if(i.child===a.child){for(a=i.child;a;){if(a===n)return d(i),e;if(a===r)return d(i),t;a=a.sibling}throw Error(s(188))}if(n.return!==r.return)n=i,r=a;else{for(var o=!1,l=i.child;l;){if(l===n){o=!0,n=i,r=a;break}if(l===r){o=!0,r=i,n=a;break}l=l.sibling}if(!o){for(l=a.child;l;){if(l===n){o=!0,n=a,r=i;break}if(l===r){o=!0,r=a,n=i;break}l=l.sibling}if(!o)throw Error(s(189))}}if(n.alternate!==r)throw Error(s(190))}if(n.tag!==3)throw Error(s(188));return n.stateNode.current===n?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if((t=p(e))!==null)return t;e=e.sibling}return null}function m(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&m(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function h(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function g(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function _(e){var t=[null,null],n=h(e);return n===null||v(t,e,n.child,{foundSelf:!1}),t}function v(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&v(e,t,n.child,r))return!0;n=n.sibling}return!1}function y(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var b=null,ee=null;function te(e,t,n){return e===n||e===t&&(b=e,!0)}function ne(e,t,n){return e===n?(ee=e,!1):e===t&&(ee!==null&&(b=e),!0)}function x(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function re(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var S=Object.assign,ie=Symbol.for(`react.element`),ae=Symbol.for(`react.transitional.element`),oe=Symbol.for(`react.portal`),se=Symbol.for(`react.fragment`),ce=Symbol.for(`react.strict_mode`),le=Symbol.for(`react.profiler`),ue=Symbol.for(`react.consumer`),de=Symbol.for(`react.context`),fe=Symbol.for(`react.forward_ref`),pe=Symbol.for(`react.suspense`),me=Symbol.for(`react.suspense_list`),he=Symbol.for(`react.memo`),ge=Symbol.for(`react.lazy`),_e=Symbol.for(`react.activity`),ve=Symbol.for(`react.legacy_hidden`),ye=Symbol.for(`react.memo_cache_sentinel`),be=Symbol.for(`react.view_transition`),xe=Symbol.for(`react.recoverable`),Se=Symbol.iterator;function Ce(e){return typeof e!=`object`||!e?null:typeof(e=Se&&e[Se]||e[`@@iterator`])==`function`?e:null}var we=Symbol.for(`react.client.reference`);function Te(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===we?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case se:return`Fragment`;case le:return`Profiler`;case ce:return`StrictMode`;case pe:return`Suspense`;case me:return`SuspenseList`;case _e:return`Activity`;case be:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case oe:return`Portal`;case de:return e.displayName||`Context`;case ue:return(e._context.displayName||`Context`)+`.Consumer`;case fe:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``)===``?`ForwardRef`:`ForwardRef(`+e+`)`;case he:return(t=e.displayName||null)===null?Te(e.type)||`Memo`:t;case ge:t=e._payload,e=e._init;try{return Te(e(t))}catch{}}return null}var Ee=Array.isArray,C=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,w=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,et={pending:!1,data:null,method:null,action:null},tt=[],nt=-1;function rt(e){return{current:e}}function it(e){0>nt||(e.current=tt[nt],tt[nt]=null,nt--)}function T(e,t){nt++,tt[nt]=e.current,e.current=t}var at=rt(null),ot=rt(null),st=rt(null),ct=rt(null);function lt(e,t){switch(T(st,t),T(ot,e),T(at,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?ib(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=ib(t),e=ab(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}it(at),T(at,e)}function ut(){it(at),it(ot),it(st)}function dt(e){var t=e.memoizedState;t!==null&&(_5._currentValue=t.memoizedState,T(ct,e)),t=at.current;var n=ab(t,e.type);t!==n&&(T(ot,e),T(at,n))}function ft(e){ot.current===e&&(it(at),it(ot)),ct.current===e&&(it(ct),_5._currentValue=et)}var pt,mt;function ht(e){if(pt===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);pt=t&&t[1]||``,mt=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+pt+e+mt}var gt=!1;function _t(e,t){if(!e||gt)return``;gt=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{gt=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?ht(n):``}function vt(e,t){switch(e.tag){case 26:case 27:case 5:return ht(e.type);case 16:return ht(`Lazy`);case 13:return e.child!==t&&t!==null?ht(`Suspense Fallback`):ht(`Suspense`);case 19:return ht(`SuspenseList`);case 0:case 15:return _t(e.type,!1);case 11:return _t(e.type.render,!1);case 1:return _t(e.type,!0);case 31:return ht(`Activity`);case 30:return ht(`ViewTransition`);default:return``}}function yt(e){try{var t=``,n=null;do t+=vt(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var bt=Object.prototype.hasOwnProperty,xt=t.unstable_scheduleCallback,St=t.unstable_cancelCallback,Ct=t.unstable_shouldYield,wt=t.unstable_requestPaint,Tt=t.unstable_now,Et=t.unstable_getCurrentPriorityLevel,en=t.unstable_ImmediatePriority,tn=t.unstable_UserBlockingPriority,nn=t.unstable_NormalPriority,rn=t.unstable_LowPriority,an=t.unstable_IdlePriority,on=t.log,sn=t.unstable_setDisableYieldValue,cn=null,ln=null;function un(e){if(typeof on==`function`&&sn(e),ln&&typeof ln.setStrictMode==`function`)try{ln.setStrictMode(cn,e)}catch{}}var dn=Math.clz32?Math.clz32:function(e){return(e>>>=0)==0?32:31-(fn(e)/pn|0)|0},fn=Math.log,pn=Math.LN2,mn=256,hn=262144,gn=4194304;function _n(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function vn(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a)===0?o===0?n||(n=r&~e)!==0&&(i=_n(n)):i=_n(o):i=_n(s):(r=s&~a)===0?(o&=s)===0?n||(n=s&~e)!==0&&(i=_n(n)):i=_n(o):i=_n(r),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function yn(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function bn(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-dn(n),i=1<<r;t|=e[r],n&=~i}return t}function xn(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function Sn(){var e=gn;return!((gn<<=1)&62914560)&&(gn=4194304),e}function Cn(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function wn(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Tn(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-dn(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&En(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function En(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-dn(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function er(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-dn(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function tr(e,t){var n=t&-t;return((n=n&42?1:nr(n))&(e.suspendedLanes|t))===0?n:0}function nr(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function rr(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function ir(){var e=w.p;return e===0?(e=window.event)===void 0?32:a7(e.type):e}function ar(e,t){var n=w.p;try{return w.p=e,t()}finally{w.p=n}}var or=Math.random().toString(36).slice(2),sr=`__reactFiber$`+or,cr=`__reactProps$`+or,lr=`__reactContainer$`+or,ur=`__reactEvents$`+or,dr=`__reactListeners$`+or,fr=`__reactHandles$`+or,pr=`__reactResources$`+or,mr=`__reactMarker$`+or,hr=`__reactLoad$`+or;function gr(e){delete e[sr],delete e[cr],delete e[dr],delete e[fr]}function _r(e){var t;if(t=e[sr])return t;for(var n=e.parentNode;n;){if(t=n[lr]||n[sr]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=ax(e);e!==null;){if(n=e[sr])return n;e=ax(e)}return t}e=n,n=e.parentNode}return null}function vr(e){if(e=e[sr]||e[lr]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function yr(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(s(33))}function br(e){var t=e[pr];return t||=e[pr]={hoistableStyles:new Map,hoistableScripts:new Map}}function E(e){e[mr]=!0}function xr(e){e[hr]=void 0}var Sr=new Set,Cr={};function wr(e,t){Tr(e,t),Tr(e+`Capture`,t)}function Tr(e,t){for(Cr[e]=t,e=0;e<t.length;e++)Sr.add(t[e])}var Er=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),ei={},ti={};function ni(e){return bt.call(ti,e)?!0:bt.call(ei,e)?!1:Er.test(e)?ti[e]=!0:(ei[e]=!0,!1)}var D=!1;function ri(){var e=D;return D=!1,e}function ii(e,t,n){if(ni(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function ai(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function oi(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function si(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function ci(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function li(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function ui(e){if(!e._valueTracker){var t=ci(e)?`checked`:`value`;e._valueTracker=li(e,t,``+e[t])}}function di(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=ci(e)?e.checked?`true`:`false`:e.value),(e=r)!==n&&(t.setValue(e),!0)}var fi=/[\n"\\]/g;function pi(e){return e.replace(fi,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function mi(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+si(t)):e.value!==``+si(t)&&(e.value=``+si(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):gi(e,si(n)):o===`number`&&e.value==t?gi(e,si(e.value)):gi(e,si(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+si(s):e.removeAttribute(`name`)}function hi(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){ui(e);return}n=n==null?``:``+si(n),t=t==null?n:``+si(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),ui(e)}function gi(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function _i(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+si(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function vi(e,t,n){t!=null&&((t=``+si(t))!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+si(n)}function yi(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(s(92));if(Ee(r)){if(1<r.length)throw Error(s(93));r=r[0]}n=r}t=n??=``}n=si(t),e.defaultValue=n,(r=e.textContent)===n&&r!==``&&r!==null&&(e.value=r),ui(e)}function bi(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var xi=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function Si(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||xi.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function Ci(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(s(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,D=!0);for(var i in t)r=t[i],t.hasOwnProperty(i)&&n[i]!==r&&(Si(e,i,r),D=!0)}else for(var a in t)t.hasOwnProperty(a)&&Si(e,a,t[a])}function wi(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var Ti=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),Ei=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ea(e){return Ei.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function ta(){}var na=null;function ra(e){return(e=e.target||e.srcElement||window).correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ia=null,aa=null;function oa(e){var t=vr(e);if(t&&(e=t.stateNode)){var n=e[cr]||null;switch(e=t.stateNode,t.type){case`input`:if(mi(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+pi(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=r[cr]||null;if(!i)throw Error(s(90));mi(r,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)(r=n[t]).form===e.form&&di(r)}break;case`textarea`:vi(e,n.value,n.defaultValue);break;case`select`:(t=n.value)!=null&&_i(e,!!n.multiple,t,!1)}}}var sa=!1;function ca(e,t,n){if(sa)return e(t,n);sa=!0;try{return e(t)}finally{if(sa=!1,(ia!==null||aa!==null)&&(l4(),ia&&(t=ia,e=aa,aa=ia=null,oa(t),e)))for(t=0;t<e.length;t++)oa(e[t])}}function la(e,t){var n=e.stateNode;if(n===null)return null;var r=n[cr]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(s(231,t,typeof n));return n}var ua=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,da=!1;if(ua)try{var fa={};Object.defineProperty(fa,"passive",{get:function(){da=!0}}),window.addEventListener(`test`,fa,fa),window.removeEventListener(`test`,fa,fa)}catch{da=!1}var pa=null,ma=null,ha=null;function ga(){if(ha)return ha;var e,t=ma,n=t.length,r,i=`value`in pa?pa.value:pa.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return ha=i.slice(e,1<r?1-r:void 0)}function _a(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode)===0&&t===13&&(e=13):e=t,e===10&&(e=13),32<=e||e===13?e:0}function va(){return!0}function ya(){return!1}function ba(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?va:ya,this.isPropagationStopped=ya,this}return S(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=va)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=va)},persist:function(){},isPersistent:va}),t}var xa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Sa=ba(xa),Ca=S({},xa,{view:0,detail:0}),wa=ba(Ca),Ta,Ea,eo,to=S({},Ca,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:po,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==eo&&(eo&&e.type===`mousemove`?(Ta=e.screenX-eo.screenX,Ea=e.screenY-eo.screenY):Ea=Ta=0,eo=e),Ta)},movementY:function(e){return`movementY`in e?e.movementY:Ea}}),no=ba(to),ro=ba(S({},to,{dataTransfer:0})),io=ba(S({},Ca,{relatedTarget:0})),ao=ba(S({},xa,{animationName:0,elapsedTime:0,pseudoElement:0})),oo=ba(S({},xa,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),so=ba(S({},xa,{data:0})),co={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},lo={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},uo={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function fo(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=uo[e])?!!t[e]:!1}function po(){return fo}var mo=ba(S({},Ca,{key:function(e){if(e.key){var t=co[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=_a(e))===13?`Enter`:String.fromCharCode(e):e.type===`keydown`||e.type===`keyup`?lo[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:po,charCode:function(e){return e.type===`keypress`?_a(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?_a(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),ho=ba(S({},to,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),go=ba(S({},xa,{submitter:0})),_o=ba(S({},Ca,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:po})),vo=ba(S({},xa,{propertyName:0,elapsedTime:0,pseudoElement:0})),yo=ba(S({},to,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),bo=ba(S({},xa,{newState:0,oldState:0,source:0})),xo=[9,13,27,32],So=ua&&`CompositionEvent`in window,Co=null;ua&&`documentMode`in document&&(Co=document.documentMode);var wo=ua&&`TextEvent`in window&&!Co,To=ua&&(!So||Co&&8<Co&&11>=Co),Eo=` `,es=!1;function ts(e,t){switch(e){case`keyup`:return xo.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function ns(e){return typeof(e=e.detail)==`object`&&`data`in e?e.data:null}var rs=!1;function is(e,t){switch(e){case`compositionend`:return ns(t);case`keypress`:return t.which===32?(es=!0,Eo):null;case`textInput`:return(e=t.data)===Eo&&es?null:e;default:return null}}function as(e,t){if(rs)return e===`compositionend`||!So&&ts(e,t)?(e=ga(),ha=ma=pa=null,rs=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return To&&t.locale!==`ko`?null:t.data;default:return null}}var os={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ss(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!os[e.type]:t===`textarea`}function cs(e,t,n,r){ia?aa?aa.push(r):aa=[r]:ia=r,t=h6(t,`onChange`),0<t.length&&(n=new Sa(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var ls=null,us=null;function ds(e){c6(e,0)}function fs(e){if(di(yr(e)))return e}function ps(e,t){if(e===`change`)return t}var ms=!1;if(ua){var hs;if(ua){var gs=`oninput`in document;if(!gs){var _s=document.createElement(`div`);_s.setAttribute(`oninput`,`return;`),gs=typeof _s.oninput==`function`}hs=gs}else hs=!1;ms=hs&&(!document.documentMode||9<document.documentMode)}function vs(){ls&&(ls.detachEvent(`onpropertychange`,ys),us=ls=null)}function ys(e){if(e.propertyName===`value`&&fs(us)){var t=[];cs(t,us,e,ra(e)),ca(ds,t)}}function bs(e,t,n){e===`focusin`?(vs(),ls=t,us=n,ls.attachEvent(`onpropertychange`,ys)):e===`focusout`&&vs()}function xs(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return fs(us)}function Ss(e,t){if(e===`click`)return fs(t)}function Cs(e,t){if(e===`input`||e===`change`)return fs(t)}var ws=typeof Object.is==`function`?Object.is:function(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t};function Ts(e,t){if(ws(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!bt.call(t,i)||!ws(e[i],t[i]))return!1}return!0}function Es(e){if((e||=typeof document<`u`?document:void 0)===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function ec(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function tc(e,t){var n=ec(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ec(n)}}function nc(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?nc(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function rc(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Es(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Es(e.document)}return t}function ic(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var ac=ua&&`documentMode`in document&&11>=document.documentMode,oc=null,sc=null,cc=null,lc=!1;function uc(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;lc||oc==null||oc!==Es(r)||(r=oc,`selectionStart`in r&&ic(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),cc&&Ts(cc,r)||(cc=r,r=h6(sc,`onSelect`),0<r.length&&(t=new Sa(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=oc)))}function dc(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var fc={animationend:dc(`Animation`,`AnimationEnd`),animationiteration:dc(`Animation`,`AnimationIteration`),animationstart:dc(`Animation`,`AnimationStart`),transitionrun:dc(`Transition`,`TransitionRun`),transitionstart:dc(`Transition`,`TransitionStart`),transitioncancel:dc(`Transition`,`TransitionCancel`),transitionend:dc(`Transition`,`TransitionEnd`)},pc={},mc={};ua&&(mc=document.createElement(`div`).style,`AnimationEvent`in window||(delete fc.animationend.animation,delete fc.animationiteration.animation,delete fc.animationstart.animation),`TransitionEvent`in window||delete fc.transitionend.transition);function hc(e){if(pc[e])return pc[e];if(!fc[e])return e;var t=fc[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in mc)return pc[e]=t[n];return e}var gc=hc(`animationend`),_c=hc(`animationiteration`),vc=hc(`animationstart`),yc=hc(`transitionrun`),bc=hc(`transitionstart`),xc=hc(`transitioncancel`),Sc=hc(`transitionend`),Cc=new Map,wc=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);wc.push(`scrollEnd`);function Tc(e,t){Cc.set(e,t),wr(t,[e])}var Ec=0;function el(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=_2.identifierPrefix;var n=Ec++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function tl(e){if(e==null||typeof e==`string`)return e;var t=null,n=T2;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function nl(e,t){return e=tl(e),(t=tl(t))==null?e===`auto`?null:e:t===`auto`?null:t}var rl=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},il=[],al=0,ol=0;function sl(){for(var e=al,t=ol=al=0;t<e;){var n=il[t];il[t++]=null;var r=il[t];il[t++]=null;var i=il[t];il[t++]=null;var a=il[t];if(il[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&dl(n,i,a)}}function cl(e,t,n,r){il[al++]=e,il[al++]=t,il[al++]=n,il[al++]=r,ol|=r,e.lanes|=r,(e=e.alternate)!==null&&(e.lanes|=r)}function ll(e,t,n,r){return cl(e,t,n,r),fl(e)}function ul(e,t){return cl(e,null,null,t),fl(e)}function dl(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,(r=a.alternate)!==null&&(r.childLanes|=n),a.tag===22&&((e=a.stateNode)===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-dn(n),e=a.hiddenUpdates,(r=e[i])===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function fl(e){if(50<E2)throw E2=0,e4=null,Error(s(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var pl={};function ml(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function hl(e,t,n,r){return new ml(e,t,n,r)}function gl(e){return!(!(e=e.prototype)||!e.isReactComponent)}function _l(e,t){var n=e.alternate;return n===null?(n=hl(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function vl(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function yl(e,t,n,r,i,a){var o=0;if(typeof(r=e)==`function`)gl(r)&&(o=1);else if(typeof r==`string`)o=r5(e,n,at.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case _e:return e=hl(31,n,t,i),e.elementType=_e,e.lanes=a,e;case se:return bl(n.children,i,a,t);case ce:o=8,i|=24;break;case le:return e=hl(12,n,t,i|2),e.elementType=le,e.lanes=a,e;case pe:return e=hl(13,n,t,i),e.elementType=pe,e.lanes=a,e;case me:return e=hl(19,n,t,i),e.elementType=me,e.lanes=a,e;case ve:case be:return e=i|32,e=hl(30,n,t,e),e.elementType=be,e.lanes=a,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case de:o=10;break e;case ue:o=9;break e;case fe:o=11;break e;case he:o=14;break e;case ge:o=16,r=null;break e}o=29,n=Error(s(130,e===null?`null`:typeof e,``)),r=null}return t=hl(o,n,t,i),t.elementType=e,t.type=r,t.lanes=a,t}function bl(e,t,n,r){return e=hl(7,e,r,t),e.lanes=n,e}function xl(e,t,n){return e=hl(6,e,null,t),e.lanes=n,e}function Sl(e){var t=hl(18,null,null,0);return t.stateNode=e,t}function Cl(e,t,n){return t=hl(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var wl=new WeakMap;function Tl(e,t){if(typeof e==`object`&&e){var n=wl.get(e);return n===void 0?(t={value:e,source:t,stack:yt(t)},wl.set(e,t),t):n}return{value:e,source:t,stack:yt(t)}}var El=[],eu=0,tu=null,nu=0,ru=[],iu=0,au=null,ou=1,su=``;function cu(e,t){El[eu++]=nu,El[eu++]=tu,tu=e,nu=t}function lu(e,t,n){ru[iu++]=ou,ru[iu++]=su,ru[iu++]=au,au=e;var r=ou;e=su;var i=32-dn(r)-1;r&=~(1<<i),n+=1;var a=32-dn(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,ou=1<<32-dn(t)+i|n<<i|r,su=a+e}else ou=1<<a|n<<i|r,su=e}function uu(e){e.return!==null&&(cu(e,1),lu(e,1,0))}function du(e){for(;e===tu;)tu=El[--eu],El[eu]=null,nu=El[--eu],El[eu]=null;for(;e===au;)au=ru[--iu],ru[iu]=null,su=ru[--iu],ru[iu]=null,ou=ru[--iu],ru[iu]=null}function fu(e,t){ru[iu++]=ou,ru[iu++]=su,ru[iu++]=au,ou=t.id,su=t.overflow,au=e}var O=null,k=null,A=!1,pu=null,mu=!1,hu=Error(s(519));function gu(e){throw Su(Tl(Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),hu}function _u(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[sr]=e,t[cr]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<o6.length;n++)Q(o6[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),hi(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),yi(t,r.value,r.defaultValue,r.children)}typeof(n=r.children)!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||x6(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=ta),t=!0):t=!1,t||gu(e,!0)}function vu(e){for(O=e.return;O;)switch(O.tag){case 5:case 31:case 13:mu=!1;return;case 27:case 3:mu=!0;return;default:O=O.return}}function yu(e){if(e!==O)return!1;if(!A)return vu(e),A=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||sb(e.type,e.memoizedProps)),n=!n),n&&k&&gu(e),vu(e),t===13){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(s(317));k=ix(e)}else if(t===31){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(s(317));k=ix(e)}else t===27?(t=k,hb(e.type)?(e=rx,rx=null,k=e):k=t):k=O?nx(e.stateNode.nextSibling):null;return!0}function bu(){k=O=null,A=!1}function xu(){var e=pu;return e!==null&&(u2===null?u2=e:u2.push.apply(u2,e),pu=null),e}function Su(e){pu===null?pu=[e]:pu.push(e)}var Cu=rt(null),wu=null,Tu=null;function Eu(e,t,n){T(Cu,t._currentValue),t._currentValue=n}function ed(e){e._currentValue=Cu.current,it(Cu)}function td(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function nd(e,t,n,r){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var a=i.dependencies;if(a!==null){var o=i.child;a=a.firstContext;e:for(;a!==null;){var c=a;a=i;for(var l=0;l<t.length;l++)if(c.context===t[l]){a.lanes|=n,(c=a.alternate)!==null&&(c.lanes|=n),td(a.return,n,e),r||(o=null);break e}a=c.next}}else if(i.tag===18){if((o=i.return)===null)throw Error(s(341));o.lanes|=n,(a=o.alternate)!==null&&(a.lanes|=n),td(o,n,e),o=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=n,(o=i.alternate)!==null&&(o.lanes|=n),td(i.return,n,e),o=i.child,o=o===null?null:o.sibling):o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===e){o=null;break}if((i=o.sibling)!==null){i.return=o.return,o=i;break}o=o.return}i=o}}function rd(e,t,n,r){e=null;for(var i=t,a=!1;i!==null;){if(!a){if(i.flags&524288)a=!0;else if(i.flags&262144)break}if(i.tag===10){var o=i.alternate;if(o===null)throw Error(s(387));if((o=o.memoizedProps)!==null){var c=i.type;ws(i.pendingProps.value,o.value)||(e===null?e=[c]:e.push(c))}}else if(i===ct.current){if((o=i.alternate)===null)throw Error(s(387));o.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e===null?e=[_5]:e.push(_5))}i=i.return}return e!==null&&nd(t,e,n,r),t.flags|=262144,e!==null}function id(e){for(e=e.firstContext;e!==null;){if(!ws(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ad(e){wu=e,Tu=null,(e=e.dependencies)!==null&&(e.firstContext=null)}function od(e){return cd(wu,e)}function sd(e,t){return wu===null&&ad(e),cd(e,t)}function cd(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Tu===null){if(e===null)throw Error(s(308));Tu=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Tu=Tu.next=t;return n}var ld=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},ud=t.unstable_scheduleCallback,dd=t.unstable_NormalPriority,j={$$typeof:de,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function fd(){return{controller:new ld,data:new Map,refCount:0}}function pd(e){e.refCount--,e.refCount===0&&ud(dd,function(){e.controller.abort()})}function md(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var hd=null,gd=null,_d=0,vd=0,yd=null;function bd(e,t){if(gd===null){var n=gd=[];_d=0,vd=t6(),yd={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return _d++,t.then(xd,xd),t}function xd(){if(--_d===0&&(hd=null,gd!==null)){yd!==null&&(yd.status=`fulfilled`);var e=gd;gd=null,vd=0,yd=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Sd(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Cd=C.S;C.S=function(e,t){if(p2=Tt(),typeof t==`object`&&t&&typeof t.then==`function`&&bd(e,t),hd!==null)for(var n=h3;n!==null;)md(n,hd),n=n.next;if((n=e.types)!==null){for(var r=h3;r!==null;)md(r,n),r=r.next;if(vd!==0){(r=hd)===null&&(r=hd=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Cd!==null&&Cd(e,t)};var wd=rt(null);function Td(){var e=wd.current;return e===null?G.pooledCache:e}function Ed(e,t){t===null?T(wd,wd.current):T(wd,t.pool)}function ef(){var e=Td();return e===null?null:{parent:j._currentValue,pool:e}}var tf=Error(s(460)),nf=Error(s(474)),rf=Error(s(542)),af={then:function(){}};function of(e){return(e=e.status)===`fulfilled`||e===`rejected`}function sf(e,t,n){switch((n=e[n])===void 0?e.push(t):n!==t&&(t.then(ta,ta),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,df(e),e===void 0&&!(`reason`in t)?Error(s(600)):e;default:if(typeof t.status==`string`)t.then(ta,ta);else{if((e=G)!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,df(e),e}throw lf=t,tf}}function cf(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(lf=e,tf):e}}var lf=null;function uf(){if(lf===null)throw Error(s(459));var e=lf;return lf=null,e}function df(e){if(e===tf||e===rf)throw Error(s(483))}var ff=null,pf=0;function mf(e){var t=pf;return pf+=1,ff===null&&(ff=[]),sf(ff,e,t)}function hf(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function gf(e,t){throw t.$$typeof===ie?Error(s(525)):(e=Object.prototype.toString.call(t),Error(s(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function _f(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function i(e,t){return e=_l(e,t),e.index=0,e.sibling=null,e}function a(t,n,r){return t.index=r,e?(r=t.alternate)===null?(t.flags|=0x8000002,n):(r=r.index)<n?(t.flags|=2,n):r:(t.flags|=1048576,n)}function o(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=xl(n,e.mode,r),t.return=e,t):(t=i(t,n),t.return=e,t)}function l(e,t,n,r){var a=n.type;return a===se?(e=d(e,t,n.props.children,r,n.key),hf(e,n),e):t!==null&&(t.elementType===a||typeof a==`object`&&a&&a.$$typeof===ge&&cf(a)===t.type)?(t=i(t,n.props),hf(t,n),t.return=e,t):(t=yl(n.type,n.key,n.props,null,e.mode,r),hf(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Cl(n,e.mode,r),t.return=e,t):(t=i(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,a){return t===null||t.tag!==7?(t=bl(n,e.mode,r,a),t.return=e,t):(t=i(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=xl(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case ae:return n=yl(t.type,t.key,t.props,null,e.mode,n),hf(n,t),n.return=e,n;case oe:return t=Cl(t,e.mode,n),t.return=e,t;case ge:return t=cf(t),f(e,t,n)}if(Ee(t)||Ce(t))return t=bl(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,mf(t),n);if(t.$$typeof===de)return f(e,sd(e,t),n);gf(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case ae:return n.key===i?l(e,t,n,r):null;case oe:return n.key===i?u(e,t,n,r):null;case ge:return n=cf(n),p(e,t,n,r)}if(Ee(n)||Ce(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,mf(n),r);if(n.$$typeof===de)return p(e,t,sd(e,n),r);gf(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case ae:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case oe:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case ge:return r=cf(r),m(e,t,n,r,i)}if(Ee(r)||Ce(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,mf(r),i);if(r.$$typeof===de)return m(e,t,n,sd(t,r),i);gf(t,r)}return null}function h(i,o,s,c){for(var l=null,u=null,d=o,h=o=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),o=a(_,o,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),A&&cu(i,h),l;if(d===null){for(;h<s.length;h++)(d=f(i,s[h],c))!==null&&(o=a(d,o,h),u===null?l=d:u.sibling=d,u=d);return A&&cu(i,h),l}for(d=r(d);h<s.length;h++)(g=m(d,i,h,s[h],c))!==null&&(e&&(_=g.alternate)!==null&&d.delete(_.key===null?h:_.key),o=a(g,o,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),A&&cu(i,h),l}function g(i,o,c,l){if(c==null)throw Error(s(151));for(var u=null,d=null,h=o,g=o=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(i,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(i,h),o=a(y,o,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(i,h),A&&cu(i,g),u;if(h===null){for(;!v.done;g++,v=c.next())(v=f(i,v.value,l))!==null&&(o=a(v,o,g),d===null?u=v:d.sibling=v,d=v);return A&&cu(i,g),u}for(h=r(h);!v.done;g++,v=c.next())(v=m(h,i,g,v.value,l))!==null&&(e&&(_=v.alternate)!==null&&h.delete(_.key===null?g:_.key),o=a(v,o,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(i,e)}),A&&cu(i,g),u}function _(e,r,a,c){if(typeof a==`object`&&a&&a.type===se&&a.key===null&&a.props.ref===void 0&&(a=a.props.children),typeof a==`object`&&a){switch(a.$$typeof){case ae:e:{for(var l=a.key;r!==null;){if(r.key===l){if((l=a.type)===se){if(r.tag===7){n(e,r.sibling),c=i(r,a.props.children),hf(c,a),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===ge&&cf(l)===r.type){n(e,r.sibling),c=i(r,a.props),hf(c,a),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}a.type===se?(c=bl(a.props.children,e.mode,c,a.key),hf(c,a),c.return=e,e=c):(c=yl(a.type,a.key,a.props,null,e.mode,c),hf(c,a),c.return=e,e=c)}return o(e);case oe:e:{for(l=a.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===a.containerInfo&&r.stateNode.implementation===a.implementation){n(e,r.sibling),c=i(r,a.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=Cl(a,e.mode,c),c.return=e,e=c}return o(e);case ge:return a=cf(a),_(e,r,a,c)}if(Ee(a))return h(e,r,a,c);if(Ce(a)){if(typeof(l=Ce(a))!=`function`)throw Error(s(150));return a=l.call(a),g(e,r,a,c)}if(typeof a.then==`function`)return _(e,r,mf(a),c);if(a.$$typeof===de)return _(e,r,sd(e,a),c);gf(e,a)}return typeof a==`string`&&a!==``||typeof a==`number`||typeof a==`bigint`?(a=``+a,r!==null&&r.tag===6?(n(e,r.sibling),c=i(r,a),c.return=e,e=c):(n(e,r),c=xl(a,e.mode,c),c.return=e,e=c),o(e)):n(e,r)}return function(e,t,n,r){try{pf=0;var i=_(e,t,n,r);return ff=null,i}catch(t){if(t===tf||t===rf)throw t;var a=hl(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var vf=_f(!0),yf=_f(!1),bf=!1;function xf(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Sf(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Cf(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function wf(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,W&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=fl(e),dl(e,null,n),t}return cl(e,r,t,n),fl(e)}function Tf(e,t,n){if((t=t.updateQueue)!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,er(e,n)}}function Ef(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if((n=n.firstBaseUpdate)!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else(e=n.lastBaseUpdate)===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var ep=!1;function tp(){if(ep){var e=yd;if(e!==null)throw e}}function np(e,t,n,r){ep=!1;var i=e.updateQueue;bf=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,(s=u.lastBaseUpdate)!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(q&f)===f:(r&f)===f){f!==0&&f===vd&&(ep=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(typeof(m=h.payload)==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,(f=typeof m==`function`?m.call(g,d,f):m)==null)break e;d=S({},d,f);break e;case 2:bf=!0}}(f=s.callback)!==null&&(e.flags|=64,p&&(e.flags|=8192),(p=i.callbacks)===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if((s=s.next)===null){if((s=i.shared.pending)===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),i2|=o,e.lanes=o,e.memoizedState=d}}function rp(e,t){if(typeof e!=`function`)throw Error(s(191,e));e.call(t)}function ip(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)rp(n[e],t)}var ap=rt(null),op=rt(0);function sp(e,t){e=r2,T(op,e),T(ap,t),r2=e|t.baseLanes}function cp(){T(op,r2),T(ap,ap.current)}function lp(){r2=op.current,it(ap),it(op)}var up=rt(null),dp=null;function fp(e){var t=e.alternate;T(_p,_p.current&1),T(up,e),dp===null&&(t===null||ap.current!==null||t.memoizedState!==null)&&(dp=e)}function pp(e){T(_p,_p.current),T(up,e),dp===null&&(dp=e)}function mp(e){e.tag===22?(T(_p,_p.current),T(up,e),dp===null&&(dp=e)):hp()}function hp(){T(_p,_p.current),T(up,up.current)}function gp(e){it(up),dp===e&&(dp=null),it(_p)}var _p=rt(0);function vp(e,t){T(up,up.current),T(_p,t)}function yp(e){it(_p),it(up),dp===e&&(dp=null)}function bp(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&((n=n.dehydrated)===null||E8(n)||ex(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var xp=0,M=null,N=null,P=null,Sp=!1,Cp=!1,wp=!1,Tp=0,Ep=0,em=null,tm=0;function F(){throw Error(s(321))}function nm(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!ws(e[n],t[n]))return!1;return!0}function rm(e,t,n,r,i,a){return xp=a,M=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,C.H=e===null||e.memoizedState===null?yg:bg,wp=!1,a=n(r,i),wp=!1,Cp&&(a=am(t,n,r,i)),im(e),a}function im(e){C.H=vg;var t=N!==null&&N.next!==null;if(xp=0,P=N=M=null,Sp=!1,Ep=0,em=null,t)throw Error(s(300));e===null||L||(e=e.dependencies)!==null&&id(e)&&(L=!0)}function am(e,t,n,r){M=e;var i=0;do{if(Cp&&(em=null),Ep=0,Cp=!1,25<=i)throw Error(s(301));if(i+=1,P=N=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}C.H=xg,a=t(n,r)}while(Cp);return a}function om(){var e=C.H,t=e.useState()[0];return t=typeof t.then==`function`?fm(t):t,e=e.useState()[0],(N===null?null:N.memoizedState)!==e&&(M.flags|=1024),t}function sm(){var e=Tp!==0;return Tp=0,e}function cm(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function lm(e){if(Sp){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Sp=!1}xp=0,P=N=M=null,Cp=!1,Ep=Tp=0,em=null}function um(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return P===null?M.memoizedState=P=e:P=P.next=e,P}function I(){if(N===null){var e=M.alternate;e=e===null?null:e.memoizedState}else e=N.next;var t=P===null?M.memoizedState:P.next;if(t!==null)P=t,N=e;else{if(e===null)throw M.alternate===null?Error(s(467)):Error(s(310));N=e,e={memoizedState:N.memoizedState,baseState:N.baseState,baseQueue:N.baseQueue,queue:N.queue,next:null},P===null?M.memoizedState=P=e:P=P.next=e}return P}function dm(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function fm(e){var t=Ep;return Ep+=1,em===null&&(em=[]),e=sf(em,e,t),t=M,(P===null?t.memoizedState:P.next)===null&&(t=t.alternate,C.H=t===null||t.memoizedState===null?yg:bg),e}function pm(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return fm(e);if(e.$$typeof===xe)return;if(e.$$typeof===de)return od(e)}throw Error(s(438,String(e)))}function mm(e){var t=null,n=M.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=M.alternate;r!==null&&(r=r.updateQueue)!==null&&(r=r.memoCache)!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})}if(t??={data:[],index:0},n===null&&(n=dm(),M.updateQueue=n),n.memoCache=t,(n=t.data[t.index])===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=ye;return t.index++,n}function hm(e,t){return typeof t==`function`?t(e):t}function gm(e){return _m(I(),N,e)}function _m(e,t,n){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=n;var i=e.baseQueue,a=r.pending;if(a!==null){if(i!==null){var o=i.next;i.next=a.next,a.next=o}t.baseQueue=i=a,r.pending=null}if(a=e.baseState,i===null)e.memoizedState=a;else{t=i.next;var c=o=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(xp&f)===f:(q&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===vd&&(d=!0);else if((xp&p)===p){u=u.next,p===vd&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,o=a):l=l.next=f,M.lanes|=p,i2|=p;f=u.action,wp&&n(a,f),a=u.hasEagerState?u.eagerState:n(a,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,o=a):l=l.next=p,M.lanes|=f,i2|=f;u=u.next}while(u!==null&&u!==t);if(l===null?o=a:l.next=c,!ws(a,e.memoizedState)&&(L=!0,d&&(n=yd)!==null))throw n;e.memoizedState=a,e.baseState=o,e.baseQueue=l,r.lastRenderedState=a}return i===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function vm(e){var t=I(),n=t.queue;if(n===null)throw Error(s(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,a=t.memoizedState;if(i!==null){n.pending=null;var o=i=i.next;do a=e(a,o.action),o=o.next;while(o!==i);ws(a,t.memoizedState)||(L=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,r]}function ym(e,t,n){var r=M,i=I(),a=A;if(a){if(n===void 0)throw Error(s(407));n=n()}else n=t();var o=!ws((N||i).memoizedState,n);if(o&&(i.memoizedState=n,L=!0),i=i.queue,_h(Sm.bind(null,r,i,e),[e]),e=i.getSnapshot!==t||o||P!==null&&!!(P.memoizedState.tag&1),fh(e?9:8,{destroy:void 0},xm.bind(null,r,i,n,t),null),e){if(r.flags|=2048,G===null)throw Error(s(349));a||xp&127||bm(r,t,n)}return n}function bm(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},(t=M.updateQueue)===null?(t=dm(),M.updateQueue=t,t.stores=[e]):(n=t.stores)===null?t.stores=[e]:n.push(e)}function xm(e,t,n,r){t.value=n,t.getSnapshot=r,Cm(t)&&wm(e)}function Sm(e,t,n){return n(function(){Cm(t)&&wm(e)})}function Cm(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!ws(e,n)}catch{return!0}}function wm(e){var t=ul(e,2);t!==null&&i4(t,e,2)}function Tm(e){var t=um();if(typeof e==`function`){var n=e;if(e=n(),wp){un(!0);try{n()}finally{un(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:hm,lastRenderedState:e},t}function Em(e,t,n,r){return e.baseState=n,_m(e,N,typeof r==`function`?r:hm)}function eh(e,t,n,r,i){if(hg(e))throw Error(s(485));if((e=t.action)!==null){var a={payload:i,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){a.listeners.push(e)}};C.T===null?a.isTransition=!1:n(!0),r(a),(n=t.pending)===null?(a.next=t.pending=a,th(t,a)):(a.next=n.next,t.pending=n.next=a)}}function th(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=C.T,o={};o.types=a===null?null:a.types,C.T=o;try{var s=n(i,r),c=C.S;c!==null&&c(o,s),nh(e,t,s)}catch(n){ih(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),C.T=a}}else try{a=n(i,r),nh(e,t,a)}catch(n){ih(e,t,n)}}function nh(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){rh(e,t,n)},function(n){return ih(e,t,n)}):rh(e,t,n)}function rh(e,t,n){t.status=`fulfilled`,t.value=n,ah(t),e.state=n,(t=e.pending)!==null&&((n=t.next)===t?e.pending=null:(n=n.next,t.next=n,th(e,n)))}function ih(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,ah(t),t=t.next;while(t!==r)}e.action=null}function ah(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function oh(e,t){return t}function sh(e,t){if(A){var n=G.formState;if(n!==null){e:{var r=M;if(A){if(k){t:{for(var i=k,a=mu;i.nodeType!==8;)if(!a||(i=nx(i.nextSibling))===null){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){k=nx(i.nextSibling),r=i.data===`F!`;break e}}gu(r)}r=!1}r&&(t=n[0])}}return n=um(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:oh,lastRenderedState:t},n.queue=r,n=fg.bind(null,M,r),r.dispatch=n,r=Tm(!1),a=mg.bind(null,M,!1,r.queue),r=um(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=eh.bind(null,M,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function ch(e){return lh(I(),N,e)}function lh(e,t,n){if(t=_m(e,t,oh)[0],e=gm(hm)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=fm(t)}catch(e){throw e===tf?rf:e}else r=t;t=I();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(M.flags|=2048,fh(9,{destroy:void 0},uh.bind(null,i,n),null)),[r,a,e]}function uh(e,t){e.action=t}function dh(e){var t=I(),n=N;if(n!==null)return lh(t,n,e);I(),t=t.memoizedState,n=I();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function fh(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},(t=M.updateQueue)===null&&(t=dm(),M.updateQueue=t),(n=t.lastEffect)===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function ph(){return I().memoizedState}function mh(e,t,n,r){var i=um();M.flags|=e,i.memoizedState=fh(1|t,{destroy:void 0},n,r===void 0?null:r)}function hh(e,t,n,r){var i=I();r=r===void 0?null:r;var a=i.memoizedState.inst;N!==null&&r!==null&&nm(r,N.memoizedState.deps)?i.memoizedState=fh(t,a,n,r):(M.flags|=e,i.memoizedState=fh(1|t,a,n,r))}function gh(e,t){mh(8390656,8,e,t)}function _h(e,t){hh(2048,8,e,t)}function vh(e){M.flags|=4;var t=M.updateQueue;if(t===null)t=dm(),M.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function yh(e){var t=I().memoizedState;return vh({ref:t,nextImpl:e}),function(){if(W&2)throw Error(s(440));return t.impl.apply(void 0,arguments)}}function bh(e,t){return hh(4,2,e,t)}function xh(e,t){return hh(4,4,e,t)}function Sh(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Ch(e,t,n){n=n==null?null:n.concat([e]),hh(4,4,Sh.bind(null,t,e),n)}function wh(){}function Th(e,t){var n=I();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&nm(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Eh(e,t){var n=I();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&nm(t,r[1]))return r[0];if(r=e(),wp){un(!0);try{e()}finally{un(!1)}}return n.memoizedState=[r,t],r}function eg(e,t,n){return n===void 0||xp&0x40000000&&!(q&261930)?e.memoizedState=t:(e.memoizedState=n,e=n4(),M.lanes|=e,i2|=e,n)}function tg(e,t,n,r){return ws(n,t)?n:ap.current===null?!(xp&106)||xp&0x40000000&&!(q&261930)?(L=!0,e.memoizedState=n):(e=n4(),M.lanes|=e,i2|=e,t):(e=eg(e,n,r),ws(e,t)||(L=!0),e)}function ng(e,t,n,r,i){var a=w.p;w.p=a!==0&&8>a?a:8;var o=C.T,s={};s.types=o===null?null:o.types,C.T=s,mg(e,!1,t,n);try{var c=i(),l=C.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?pg(e,t,Sd(c,r),t4(e)):pg(e,t,r,t4(e))}catch(n){pg(e,t,{then:function(){},status:`rejected`,reason:n},t4())}finally{w.p=a,o!==null&&s.types!==null&&(o.types=s.types),C.T=o}}function rg(){}function ig(e,t,n,r){if(e.tag!==5)throw Error(s(476));ng(e,ag(e).queue,t,et,n===null?rg:function(){return og(e),n(r)})}function ag(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:et,baseState:et,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:hm,lastRenderedState:et},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:hm,lastRenderedState:n},next:null},e.memoizedState=t,(e=e.alternate)!==null&&(e.memoizedState=t),t}function og(e){var t=ag(e);t.next===null&&(t=e.alternate.memoizedState),pg(e,t.next.queue,{},t4())}function sg(){return od(_5)}function cg(){return I().memoizedState}function lg(){return I().memoizedState}function ug(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=t4();e=Cf(n);var r=wf(t,e,n);r!==null&&(i4(r,t,n),Tf(r,t,n)),t={cache:fd()},e.payload=t;return}t=t.return}}function dg(e,t,n){var r=t4();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},hg(e)?gg(t,n):(n=ll(e,t,n,r))!==null&&(i4(n,e,r),_g(n,t,r))}function fg(e,t,n){pg(e,t,n,t4())}function pg(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(hg(e))gg(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer)!==null)try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,ws(s,o))return cl(e,t,i,0),G===null&&sl(),!1}catch{}if((n=ll(e,t,i,r))!==null)return i4(n,e,r),_g(n,t,r),!0}return!1}function mg(e,t,n,r){if(r={lane:2,revertLane:t6(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},hg(e)){if(t)throw Error(s(479))}else(t=ll(e,n,r,2))!==null&&i4(t,e,2)}function hg(e){var t=e.alternate;return e===M||t!==null&&t===M}function gg(e,t){Cp=Sp=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function _g(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,er(e,n)}}var vg={readContext:od,use:pm,useCallback:F,useContext:F,useEffect:F,useImperativeHandle:F,useLayoutEffect:F,useInsertionEffect:F,useMemo:F,useReducer:F,useRef:F,useState:F,useDebugValue:F,useDeferredValue:F,useTransition:F,useSyncExternalStore:F,useId:F,useHostTransitionStatus:F,useFormState:F,useActionState:F,useOptimistic:F,useMemoCache:F,useCacheRefresh:F,useEffectEvent:F},yg={readContext:od,use:pm,useCallback:function(e,t){return um().memoizedState=[e,t===void 0?null:t],e},useContext:od,useEffect:gh,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),mh(4194308,4,Sh.bind(null,t,e),n)},useLayoutEffect:function(e,t){return mh(4194308,4,e,t)},useInsertionEffect:function(e,t){mh(4,2,e,t)},useMemo:function(e,t){var n=um();t=t===void 0?null:t;var r=e();if(wp){un(!0);try{e()}finally{un(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=um();if(n!==void 0){var i=n(t);if(wp){un(!0);try{n(t)}finally{un(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=dg.bind(null,M,e),[r.memoizedState,e]},useRef:function(e){var t=um();return e={current:e},t.memoizedState=e},useState:function(e){e=Tm(e);var t=e.queue,n=fg.bind(null,M,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:wh,useDeferredValue:function(e,t){return eg(um(),e,t)},useTransition:function(){var e=Tm(!1);return e=ng.bind(null,M,e.queue,!0,!1),um().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=M,i=um();if(A){if(n===void 0)throw Error(s(407));n=n()}else{if(n=t(),G===null)throw Error(s(349));q&127||bm(r,t,n)}i.memoizedState=n;var a={value:n,getSnapshot:t};return i.queue=a,gh(Sm.bind(null,r,a,e),[e]),r.flags|=2048,fh(9,{destroy:void 0},xm.bind(null,r,a,n,t),null),n},useId:function(){var e=um(),t=G.identifierPrefix;if(A){var n=su,r=ou;n=(r&~(1<<32-dn(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Tp++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=tm++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:sg,useFormState:sh,useActionState:sh,useOptimistic:function(e){var t=um();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=mg.bind(null,M,!0,n),n.dispatch=t,[e,t]},useMemoCache:mm,useCacheRefresh:function(){return um().memoizedState=ug.bind(null,M)},useEffectEvent:function(e){var t=um(),n={impl:e};return t.memoizedState=n,function(){if(W&2)throw Error(s(440));return n.impl.apply(void 0,arguments)}}},bg={readContext:od,use:pm,useCallback:Th,useContext:od,useEffect:_h,useImperativeHandle:Ch,useInsertionEffect:bh,useLayoutEffect:xh,useMemo:Eh,useReducer:gm,useRef:ph,useState:function(){return gm(hm)},useDebugValue:wh,useDeferredValue:function(e,t){return tg(I(),N.memoizedState,e,t)},useTransition:function(){var e=gm(hm)[0],t=I().memoizedState;return[typeof e==`boolean`?e:fm(e),t]},useSyncExternalStore:ym,useId:cg,useHostTransitionStatus:sg,useFormState:ch,useActionState:ch,useOptimistic:function(e,t){return Em(I(),N,e,t)},useMemoCache:mm,useCacheRefresh:lg,useEffectEvent:yh},xg={readContext:od,use:pm,useCallback:Th,useContext:od,useEffect:_h,useImperativeHandle:Ch,useInsertionEffect:bh,useLayoutEffect:xh,useMemo:Eh,useReducer:vm,useRef:ph,useState:function(){return vm(hm)},useDebugValue:wh,useDeferredValue:function(e,t){var n=I();return N===null?eg(n,e,t):tg(n,N.memoizedState,e,t)},useTransition:function(){var e=vm(hm)[0],t=I().memoizedState;return[typeof e==`boolean`?e:fm(e),t]},useSyncExternalStore:ym,useId:cg,useHostTransitionStatus:sg,useFormState:dh,useActionState:dh,useOptimistic:function(e,t){var n=I();return N===null?(n.baseState=e,[e,n.queue.dispatch]):Em(n,N,e,t)},useMemoCache:mm,useCacheRefresh:lg,useEffectEvent:yh};function Sg(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:S({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Cg={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=t4(),i=Cf(r);i.payload=t,n!=null&&(i.callback=n),(t=wf(e,i,r))!==null&&(i4(t,e,r),Tf(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=t4(),i=Cf(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),(t=wf(e,i,r))!==null&&(i4(t,e,r),Tf(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=t4(),r=Cf(n);r.tag=2,t!=null&&(r.callback=t),(t=wf(e,r,n))!==null&&(i4(t,e,n),Tf(t,e,n))}};function wg(e,t,n,r,i,a,o){return typeof(e=e.stateNode).shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Ts(n,r)||!Ts(i,a):!0}function Tg(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Cg.enqueueReplaceState(t,t.state,null)}function Eg(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=S({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function e_(e){rl(e)}function t_(e){console.error(e)}function n_(e){rl(e)}function r_(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function i_(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function a_(e,t,n){return n=Cf(n),n.tag=3,n.payload={element:null},n.callback=function(){r_(e,t)},n}function o_(e){return e=Cf(e),e.tag=3,e}function s_(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){i_(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){i_(t,n,r),typeof i!=`function`&&(g2===null?g2=new Set([this]):g2.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function c_(e,t,n,r,i){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if((t=n.alternate)!==null&&rd(t,n,i,!0),(n=up.current)!==null){switch(n.tag){case 31:case 13:case 19:return dp===null?g4():n.alternate===null&&Y===0&&(Y=3),n.flags&=-257,n.flags|=65536,n.lanes=i,r===af?n.flags|=16384:((t=n.updateQueue)===null?n.updateQueue=new Set([r]):t.add(r),u3(e,r,i)),!1;case 22:return n.flags|=65536,r===af?n.flags|=16384:((t=n.updateQueue)===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue)===null?t.retryQueue=new Set([r]):n.add(r),u3(e,r,i)),!1}throw Error(s(435,n.tag))}return u3(e,r,i),g4(),!1}if(A)return(t=up.current)===null?(r!==hu&&(t=Error(s(423),{cause:r}),Su(Tl(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,r=Tl(r,n),i=a_(e.stateNode,r,i),Ef(e,i),Y!==4&&(Y=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=i,r!==hu&&(e=Error(s(422),{cause:r}),Su(Tl(e,n)))),!1;var a=Error(s(520),{cause:r});if(a=Tl(a,n),l2===null?l2=[a]:l2.push(a),Y!==4&&(Y=2),t===null)return!0;r=Tl(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=a_(n.stateNode,r,e),Ef(n,e),!1;case 1:if(t=n.type,a=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||a!==null&&typeof a.componentDidCatch==`function`&&(g2===null||!g2.has(a))))return n.flags|=65536,i&=-i,n.lanes|=i,i=o_(i),s_(i,e,n,r),Ef(n,i),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var l_=Error(s(461)),L=!1;function R(e,t,n,r){t.child=e===null?yf(t,null,n,r):vf(t,e.child,n,r)}function u_(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return ad(t),r=rm(e,t,n,o,a,i),s=sm(),e!==null&&!L?(cm(e,t,i),d1(e,t,i)):(A&&s&&uu(t),t.flags|=1,R(e,t,r,i),t.child)}function d_(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!gl(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,f_(e,t,a,r,i)):(e=yl(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!f1(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Ts:n,n(o,r)&&e.ref===t.ref)return d1(e,t,i)}return t.flags|=1,e=_l(a,r),e.ref=t.ref,e.return=t,t.child=e}function f_(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Ts(a,r)&&e.ref===t.ref){if(L=!1,t.pendingProps=r=a,f1(e,i))e.flags&131072&&(L=!0);else return t.lanes=e.lanes,d1(e,t,i)}}return b_(e,t,n,r,i)}function p_(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return h_(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ed(t,a===null?null:a.cachePool),a===null?cp():sp(t,a),mp(t);else return r=t.lanes=536870912,h_(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Ed(t,null),cp(),hp()):(Ed(t,a.cachePool),sp(t,a),hp(),t.memoizedState=null);return R(e,t,i,n),t.child}function m_(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function h_(e,t,n,r,i){var a=Td();return a=a===null?null:{parent:j._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Ed(t,null),cp(),mp(t),e!==null&&rd(e,t,r,!0),t.childLanes=i,null}function g_(e,t){return t=n1({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function __(e,t,n){return vf(t,e.child,null,n),e=g_(t,t.pendingProps),e.flags|=2,gp(t),t.memoizedState=null,e}function v_(e,t,n){var r=t.pendingProps,i=!!(t.flags&128);if(t.flags&=-129,e===null){if(A){if(r.mode===`hidden`)return e=g_(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},m_(null,e);if(pp(t),(e=k)?(e=T8(e,mu),(e=e!==null&&e.data===`&`?e:null)!==null&&(t.memoizedState={dehydrated:e,treeContext:au===null?null:{id:ou,overflow:su},retryLane:536870912,hydrationErrors:null},n=Sl(e),n.return=t,t.child=n,O=t,k=null)):e=null,e===null)throw gu(t);return t.lanes=536870912,null}return g_(t,r)}var a=e.memoizedState;if(a!==null){var o=a.dehydrated;if(pp(t),i){if(t.flags&256)t.flags&=-257,t=__(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(s(558))}else if(L||rd(e,t,n,!1),i=(n&e.childLanes)!==0,L||i){if(ap.current===null){if((r=G)!==null&&(o=tr(r,n))!==0&&o!==a.retryLane)throw a.retryLane=o,ul(e,o),i4(r,e,o),l_;g4()}t=__(e,t,n)}else e=a.treeContext,k=nx(o.nextSibling),O=t,A=!0,pu=null,mu=!1,e!==null&&fu(t,e),t=g_(t,r),t.flags|=0x8001000;return t}return e=_l(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function y_(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(s(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function b_(e,t,n,r,i){return ad(t),n=rm(e,t,n,r,void 0,i),r=sm(),e!==null&&!L?(cm(e,t,i),d1(e,t,i)):(A&&r&&uu(t),t.flags|=1,R(e,t,n,i),t.child)}function x_(e,t,n,r,i,a){return ad(t),t.updateQueue=null,n=am(t,r,n,i),im(e),r=sm(),e!==null&&!L?(cm(e,t,a),d1(e,t,a)):(A&&r&&uu(t),t.flags|=1,R(e,t,n,a),t.child)}function S_(e,t,n,r,i){if(ad(t),t.stateNode===null){var a=pl,o=n.contextType;typeof o==`object`&&o&&(a=od(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Cg,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},xf(t),o=n.contextType,a.context=typeof o==`object`&&o?od(o):pl,a.state=t.memoizedState,typeof(o=n.getDerivedStateFromProps)==`function`&&(Sg(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Cg.enqueueReplaceState(a,a.state,null),np(t,r,a,i),tp(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Eg(n,s);a.props=c;var l=a.context,u=n.contextType;o=pl,typeof u==`object`&&u&&(o=od(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Tg(t,a,r,o),bf=!1;var f=t.memoizedState;a.state=f,np(t,r,a,i),tp(),l=t.memoizedState,s||f!==l||bf?(typeof d==`function`&&(Sg(t,n,d,r),l=t.memoizedState),(c=bf||wg(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,Sf(e,t),o=t.memoizedProps,u=Eg(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=pl,typeof l==`object`&&l&&(c=od(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Tg(t,a,r,c),bf=!1,f=t.memoizedState,a.state=f,np(t,r,a,i),tp();var p=t.memoizedState;o!==d||f!==p||bf||e!==null&&e.dependencies!==null&&id(e.dependencies)?(typeof s==`function`&&(Sg(t,n,s,r),p=t.memoizedState),(u=bf||wg(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&id(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,y_(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=vf(t,e.child,null,i),t.child=vf(t,null,n,i)):R(e,t,n,i),t.memoizedState=a.state,e=t.child):e=d1(e,t,i),e}function C_(e,t,n,r){return bu(),t.flags|=256,R(e,t,n,r),t.child}var w_={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function T_(e){return{baseLanes:e,cachePool:ef()}}function E_(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=s2),e}function e1(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(_p.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(A){if(i?fp(t):hp(),(e=k)?(e=T8(e,mu),(e=e!==null&&e.data!==`&`?e:null)!==null&&(t.memoizedState={dehydrated:e,treeContext:au===null?null:{id:ou,overflow:su},retryLane:536870912,hydrationErrors:null},n=Sl(e),n.return=t,t.child=n,O=t,k=null)):e=null,e===null)throw gu(t);return t.lanes=ex(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(hp(),i=t.mode,a=n1({mode:`hidden`,children:a},i),r=bl(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=T_(n),r.childLanes=E_(e,o,n),t.memoizedState=w_,m_(null,r)):(fp(t),t1(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return i1(e,t,a,o,r,c,s,n)}return i?(hp(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=_l(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=bl(i,a,n,null),i.flags|=2):i=_l(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,m_(null,r),r=t.child,(i=e.child.memoizedState)===null?i=T_(n):((a=i.cachePool)===null?a=ef():(s=j._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=E_(e,o,n),t.memoizedState=w_,m_(e.child,r)):(fp(t),n=e.child,e=n.sibling,n=_l(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&((o=t.deletions)===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function t1(e,t){return t=n1({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function n1(e,t){return e=hl(22,e,null,t),e.lanes=0,e}function r1(e,t,n){return vf(t,e.child,null,n),e=t1(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function i1(e,t,n,r,i,a,o,c){if(n)return t.flags&256?(fp(t),t.flags&=-257,r1(e,t,c)):t.memoizedState===null?(hp(),a=i.fallback,o=t.mode,i=n1({mode:`visible`,children:i.children},o),a=bl(a,o,c,null),a.flags|=2,i.return=t,a.return=t,i.sibling=a,t.child=i,vf(t,e.child,null,c),i=t.child,i.memoizedState=T_(c),i.childLanes=E_(e,r,c),t.memoizedState=w_,m_(null,i)):(hp(),t.child=e.child,t.flags|=128,null);if(fp(t),ex(a)){if(r=a.nextSibling&&a.nextSibling.dataset)var l=r.dgst;return(r=l)!==``&&(i=Error(s(419)),i.stack=``,i.digest=r,Su({value:i,source:null,stack:null})),r1(e,t,c)}if(L||rd(e,t,c,!1),r=(c&e.childLanes)!==0,L||r){if(ap.current!==null)return r1(e,t,c);if((r=G)!==null&&(i=tr(r,c))!==0&&i!==o.retryLane)throw o.retryLane=i,ul(e,i),i4(r,e,i),l_;return E8(a)||g4(),r1(e,t,c)}return E8(a)?(t.flags|=192,t.child=e.child,null):(e=o.treeContext,k=nx(a.nextSibling),O=t,A=!0,pu=null,mu=!1,e!==null&&fu(t,e),t=t1(t,i.children),t.flags|=0x8001000,t)}function a1(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),td(e.return,t,n)}function o1(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&bp(n)===null&&(t=e),e=e.sibling}return t}function s1(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function c1(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function l1(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=_p.current;if(t.flags&128)return vp(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,vp(t,o),i===`backwards`&&e!==null?(c1(e),R(e,t,r,n),c1(e)):R(e,t,r,n),r=A?nu:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&a1(e,n,t);else if(e.tag===19)a1(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:(n=o1(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,c1(t)),s1(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if((e=i.alternate)!==null&&bp(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}s1(t,!0,n,null,a,r);break;case`together`:s1(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:(n=o1(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),s1(t,!1,i,n,a,r)}return t.child}function u1(e,t,n){var r=t.pendingProps;return Eu(t,t.type,r.value),R(e,t,r.children,n),t.child}function d1(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),i2|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(rd(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(s(153));if(t.child!==null){for(e=t.child,n=_l(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=_l(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function f1(e,t){return(e.lanes&t)!==0||!!((e=e.dependencies)!==null&&id(e))}function p1(e,t,n){switch(t.tag){case 3:lt(t,t.stateNode.containerInfo),Eu(t,j,e.memoizedState.cache),bu();break;case 27:case 5:dt(t);break;case 4:lt(t,t.stateNode.containerInfo);break;case 10:Eu(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,pp(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return fp(t),t.flags|=128,null;r=rd(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?e1(e,t,n):(fp(t),(e=d1(e,t,n))===null?null:e.sibling)}fp(t);break;case 19:if(t.flags&128)return l1(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(rd(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return l1(e,t,n);t.flags|=128}if((i=t.memoizedState)!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),vp(t,_p.current),r)break;return null;case 22:return t.lanes=0,p_(e,t,n,t.pendingProps);case 24:Eu(t,j,e.memoizedState.cache)}return d1(e,t,n)}function m1(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)L=!0;else{if(!f1(e,n)&&!(t.flags&128))return L=!1,p1(e,t,n);L=!!(e.flags&131072)}}else L=!1,A&&t.flags&1048576&&lu(t,nu,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=cf(t.elementType),t.type=e,typeof e==`function`)gl(e)?(r=Eg(e,r),t.tag=1,t=S_(null,t,e,r,n)):(t.tag=0,t=b_(null,t,e,r,n));else{if(e!=null){var i=e.$$typeof;if(i===fe){t.tag=11,t=u_(null,t,e,r,n);break e}if(i===he){t.tag=14,t=d_(null,t,e,r,n);break e}if(i===de){t.tag=10,t.type=e,t=u1(null,t,n);break e}}throw t=Te(e)||e,Error(s(306,t,``))}}return t;case 0:return b_(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,i=Eg(r,t.pendingProps),S_(e,t,r,i,n);case 3:e:{if(lt(t,t.stateNode.containerInfo),e===null)throw Error(s(387));r=t.pendingProps;var a=t.memoizedState;i=a.element,Sf(e,t),np(t,r,null,n);var o=t.memoizedState;if(r=o.cache,Eu(t,j,r),r!==a.cache&&nd(t,[j],n,!0),tp(),r=o.element,a.isDehydrated){if(a={element:r,isDehydrated:!1,cache:o.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=C_(e,t,r,n);break e}if(r!==i){i=Tl(Error(s(424)),t),Su(i),t=C_(e,t,r,n);break e}for(e=(e=t.stateNode.containerInfo).nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,k=nx(e.firstChild),O=t,A=!0,pu=null,mu=!0,n=yf(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(bu(),r===i){t=d1(e,t,n);break e}R(e,t,r,n)}t=t.child}return t;case 26:return y_(e,t),e===null?(n=gx(t.type,null,t.pendingProps,null))?t.memoizedState=n:A||(t.stateNode=ob(t.type,t.pendingProps,st.current,t)):t.memoizedState=gx(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return dt(t),e===null&&A&&(r=t.stateNode=sx(t.type,t.pendingProps,st.current),O=t,mu=!0,i=k,hb(t.type)?(rx=i,k=nx(r.firstChild)):k=i),R(e,t,t.pendingProps.children,n),y_(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&A&&((i=r=k)&&((r=C8(r,t.type,t.pendingProps,mu))===null?i=!1:(t.stateNode=r,O=t,k=nx(r.firstChild),mu=!1,i=!0)),i||gu(t)),dt(t),i=t.type,a=t.pendingProps,o=e===null?null:e.memoizedProps,r=a.children,sb(i,a)?r=null:o!==null&&sb(i,o)&&(t.flags|=32),t.memoizedState!==null&&(i=rm(e,t,om,null,null,n),_5._currentValue=i),y_(e,t),R(e,t,r,n),t.child;case 6:return e===null&&A&&((e=n=k)&&((n=w8(n,t.pendingProps,mu))===null?e=!1:(t.stateNode=n,O=t,k=null,e=!0)),e||gu(t)),null;case 13:return e1(e,t,n);case 4:return lt(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=vf(t,null,r,n):R(e,t,r,n),t.child;case 11:return u_(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,y_(e,t),R(e,t,r,n),t.child;case 8:case 12:return R(e,t,t.pendingProps.children,n),t.child;case 10:return u1(e,t,n);case 9:return i=t.type._context,r=t.pendingProps.children,ad(t),i=od(i),r=r(i),t.flags|=1,R(e,t,r,n),t.child;case 14:return d_(e,t,t.type,t.pendingProps,n);case 15:return f_(e,t,t.type,t.pendingProps,n);case 19:return l1(e,t,n);case 31:return v_(e,t,n);case 22:return p_(e,t,n,t.pendingProps);case 24:return ad(t),r=od(j),e===null?((i=Td())===null&&(i=G,a=fd(),i.pooledCache=a,a.refCount++,a!==null&&(i.pooledCacheLanes|=n),i=a),t.memoizedState={parent:r,cache:i},xf(t),Eu(t,j,i)):((e.lanes&n)!==0&&(Sf(e,t),np(t,null,null,n),tp()),i=e.memoizedState,a=t.memoizedState,i.parent===r?(r=a.cache,Eu(t,j,r),r!==i.cache&&nd(t,[j],n,!0)):(i={parent:r,cache:r},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),Eu(t,j,r))),R(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),(r=t.pendingProps).name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:A&&uu(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:y_(e,t),R(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(s(156,t.tag))}function h1(e){e.flags|=4}function g1(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?i5(t,r):i5(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(p4())e.flags|=8192;else throw lf=af,nf}}else e.flags&=-16777217}function _1(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!a5(t)){if(p4())e.flags|=8192;else throw lf=af,nf}}function v1(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:Sn(),e.lanes|=t,c2|=t)}function y1(e,t){if(!A)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function z(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function b1(e,t,n){var r=t.pendingProps;switch(du(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return z(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),ed(j),ut(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(yu(t)?h1(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,xu())),z(t),null;case 26:var i=t.type,a=t.memoizedState;return e===null?(h1(t),a===null?(z(t),g1(t,i,null,r,n)):(z(t),_1(t,a))):a?a===e.memoizedState?(z(t),t.flags&=-16777217):(h1(t),z(t),_1(t,a)):((e=e.memoizedProps)!==r&&h1(t),z(t),g1(t,i,e,r,n)),null;case 27:if(ft(t),n=st.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&h1(t);else{if(!r){if(t.stateNode===null)throw Error(s(166));return z(t),t.subtreeFlags&=-33554433,null}e=at.current,yu(t)?_u(t,e):(e=sx(i,r,n),t.stateNode=e,h1(t))}return z(t),t.subtreeFlags&=-33554433,null;case 5:if(ft(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&h1(t);else{if(!r){if(t.stateNode===null)throw Error(s(166));return z(t),t.subtreeFlags&=-33554433,null}if(a=at.current,yu(t))_u(t,a);else{var o=rb(st.current);switch(a){case 1:a=o.createElementNS(`http://www.w3.org/2000/svg`,i);break;case 2:a=o.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;default:switch(i){case`svg`:a=o.createElementNS(`http://www.w3.org/2000/svg`,i);break;case`math`:a=o.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;case`script`:a=o.createElement(`div`),a.innerHTML=`<script><\/script>`,a=a.removeChild(a.firstChild);break;case`select`:a=typeof r.is==`string`?o.createElement(`select`,{is:r.is}):o.createElement(`select`),r.multiple?a.multiple=!0:r.size&&(a.size=r.size);break;default:a=typeof r.is==`string`?o.createElement(i,{is:r.is}):o.createElement(i)}}a[sr]=t,a[cr]=r;e:for(o=t.child;o!==null;){if(o.tag===5||o.tag===6)a.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===t)break;for(;o.sibling===null;){if(o.return===null||o.return===t)break e;o=o.return}o.sibling.return=o.return,o=o.sibling}switch(t.stateNode=a,C6(a,i,r),i){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&h1(t)}}return z(t),t.subtreeFlags&=-33554433,g1(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&h1(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(s(166));if(e=st.current,yu(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,(i=O)!==null)switch(i.tag){case 27:case 5:r=i.memoizedProps}e[sr]=t,(e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||x6(e.nodeValue,n)))||gu(t,!0)}else e=rb(e).createTextNode(r),e[sr]=t,t.stateNode=e}return z(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=yu(t),n!==null){if(e===null){if(!r)throw Error(s(318));if(e=t.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(s(557));e[sr]=t}else bu(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;z(t),e=!1}else n=xu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(gp(t),t):(gp(t),null);if(t.flags&128)throw Error(s(558))}return z(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=yu(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(s(318));if(i=t.memoizedState,!(i=i===null?null:i.dehydrated))throw Error(s(317));i[sr]=t}else bu(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;z(t),i=!1}else i=xu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(gp(t),t):(gp(t),null)}return gp(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,i=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(i=r.alternate.memoizedState.cachePool.pool),a=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(a=r.memoizedState.cachePool.pool),a!==i&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),v1(t,t.updateQueue),z(t),null);case 4:return ut(),e===null&&d6(t.stateNode.containerInfo),t.flags|=67108864,z(t),null;case 10:return ed(t.type),z(t),null;case 19:if(yp(t),(r=t.memoizedState)===null)return z(t),null;if(i=!!(t.flags&128),(a=r.rendering)===null){if(i)y1(r,!1);else{if(Y!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if((a=bp(e))!==null){for(t.flags|=128,y1(r,!1),e=a.updateQueue,t.updateQueue=e,v1(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)vl(n,e),n=n.sibling;return vp(t,_p.current&1|2),A&&cu(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Tt()>m2&&(t.flags|=128,i=!0,y1(r,!1),t.lanes=4194304)}}else{if(!i){if((e=bp(a))!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,v1(t,e),y1(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!a.alternate&&!A)return z(t),null}else 2*Tt()-r.renderingStartTime>m2&&n!==536870912&&(t.flags|=128,i=!0,y1(r,!1),t.lanes=4194304)}r.isBackwards?(a.sibling=t.child,t.child=a):((e=r.last)===null?t.child=a:e.sibling=a,r.last=a)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Tt(),e.sibling=null,a=_p.current,a=i?a&1|2:a&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||A?vp(t,a):(n=a,T(up,t),T(_p,n),dp===null&&(dp=t)),A&&cu(t,r.treeForkCount),e}return z(t),null;case 22:case 23:return gp(t),lp(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(z(t),t.subtreeFlags&6&&(t.flags|=8192)):z(t),(n=t.updateQueue)!==null&&v1(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&it(wd),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),ed(j),z(t),null;case 25:return null;case 30:return t.flags|=33554432,z(t),null}throw Error(s(156,t.tag))}function x1(e,t){switch(du(t),t.tag){case 1:return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 3:return ed(j),ut(),(e=t.flags)&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return ft(t),null;case 31:if(t.memoizedState!==null){if(gp(t),t.alternate===null)throw Error(s(340));bu()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 13:if(gp(t),(e=t.memoizedState)!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(s(340));bu()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 19:return yp(t),(e=t.flags)&65536?(t.flags=e&-65537|128,(e=t.memoizedState)!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return ut(),null;case 10:return ed(t.type),null;case 22:case 23:return gp(t),lp(),e!==null&&it(wd),(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 24:return ed(j),null;default:return null}}function S1(e,t){switch(du(t),t.tag){case 3:ed(j),ut();break;case 26:case 27:case 5:ft(t);break;case 4:ut();break;case 31:t.memoizedState!==null&&gp(t);break;case 13:gp(t);break;case 19:yp(t);break;case 10:ed(t.type);break;case 22:case 23:gp(t),lp(),e!==null&&it(wd);break;case 24:ed(j)}}function C1(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function w1(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function T1(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{ip(t,n)}catch(t){Z(e,e.return,t)}}}function E1(e,t,n){n.props=Eg(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function e0(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=el(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=e8(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new t8(e);m(e.child,!1,v8,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function t0(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,(e=e.alternate)!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function n0(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)b8(e.stateNode,t[n])}function r0(e){for(var t=e.return;t!==null&&(o0(t)&&b8(e.stateNode,t.stateNode),!a0(t));)t=t.return}function i0(e){for(var t=e.return;t!==null&&(o0(t)&&x8(e.stateNode,t.stateNode),!a0(t));)t=t.return}function a0(e){return e.tag===5||e.tag===3||e.tag===27}function o0(e){return e&&e.tag===7&&e.stateNode!==null}function s0(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function c0(e,t,n){try{var r=e.stateNode;T6(r,e.type,n,t),r[cr]=t}catch(t){Z(e,e.return,t)}}function l0(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&hb(e.type)||e.tag===4}function u0(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||l0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&hb(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function d0(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):((t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).appendChild(i),(n=n._reactRootContainer)!=null||t.onclick!==null||(t.onclick=ta)),n0(e,r),D=!0;else if(i!==4&&(i===27&&(n0(e,r),r=null,hb(e.type)&&(n=e.stateNode,t=null)),(e=e.child)!==null))for(d0(e,t,n,r),e=e.sibling;e!==null;)d0(e,t,n,r),e=e.sibling}function f0(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),n0(e,r),D=!0;else if(i!==4&&(i===27&&(n0(e,r),r=null,hb(e.type)&&(n=e.stateNode)),(e=e.child)!==null))for(f0(e,t,n,r),e=e.sibling;e!==null;)f0(e,t,n,r),e=e.sibling}function p0(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);C6(t,r,n),t[sr]=e,t[cr]=n}catch(t){Z(e,e.return,t)}}var m0=!1,h0=null;function g0(e){(e.tag===30||e.subtreeFlags&33554432)&&(m0=!0)}var _0=null;function v0(){var e=_0;return _0=null,e}var y0=0;function b0(e,t,n,r,i){return y0=0,x0(e.child,t,n,r,i)}function x0(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=xb(o);r.push(s),s.view&&(a=!0)}else a||xb(o).view&&(a=!0);m0=!0,vb(o,y0===0?t:t+`_`+y0,n),y0++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||x0(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function S0(e,t){for(;e!==null;)e.tag===5?yb(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||S0(e.child,t),e=e.sibling}function C0(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(C0(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(s(544));var n=t.name;(t=nl(t.default,t.share))!==`none`&&(b0(e,n,t,null,!1)||S0(e.child,!1))}e=e.sibling}}function w0(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=el(r,n),a=nl(r.default,n.paired?r.share:r.enter);a===`none`?C0(e):b0(e,i,a,null,!1)?(C0(e),n.paired||t||r4(e,r.onEnter)):S0(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)w0(e,t),e=e.sibling;else C0(e)}function T0(e){if(h0!==null&&h0.size!==0){var t=h0;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=nl(n.default,n.share);if(a!==`none`&&(b0(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,r4(e,n.onShare)):S0(e.child,!1)),t.delete(r),t.size===0)break}}}T0(e)}e=e.sibling}}}function E0(e){if(e.tag===30){var t=e.memoizedProps,n=el(t,e.stateNode),r=h0===null?void 0:h0.get(n),i=nl(t.default,r===void 0?t.exit:t.share);i!==`none`&&(b0(e,n,i,null,!1)?r===void 0?r4(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,h0.delete(n),r4(e,t.onShare)):S0(e.child,!1)),h0!==null&&T0(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)E0(e),e=e.sibling;else h0!==null&&T0(e)}function ev(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=el(t,e.stateNode);t=nl(t.default,t.update),e.flags&=-5,t!==`none`&&b0(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&ev(e);e=e.sibling}}function tv(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,S0(e.child,!1))}tv(e)}e=e.sibling}}function nv(e){if(e.tag===30)e.stateNode.paired=null,S0(e.child,!1),tv(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)nv(e),e=e.sibling;else tv(e)}function rv(e){for(e=e.child;e!==null;)e.tag===30?S0(e.child,!1):e.subtreeFlags&33554432&&rv(e),e=e.sibling}function iv(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&y0<a.length){var l=a[y0],u=xb(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&vb(c,y0===0?n:n+`_`+y0,i),s&&e.flags&4||(_0===null&&(_0=[]),_0.push(c,y0===0?r:r+`_`+y0,t.memoizedProps)),y0++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:iv(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function av(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=el(n,r),a=nl(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(Sb)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;y0=0,i=iv(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||r4(e,n.onUpdate))}else e.subtreeFlags&33554432&&av(e,t);e=e.sibling}}var B=!1,V=!1,ov=!1,sv=!1,cv=typeof WeakSet==`function`?WeakSet:Set,H=null,lv=!1,uv=!1,dv=!1,fv=!1;function pv(e,t,n){if(e=e.containerInfo,tb=T5,e=rc(e),ic(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(nb={focusedElem:e,selectionRange:r},T5=!1,n=(n&335544064)===n,H=t,t=n?9270:1024;H!==null;){if(e=H,n&&(r=e.deletions)!==null)for(a=0;a<r.length;a++)n&&E0(r[a]);if(e.alternate===null&&e.flags&2)n&&g0(e),mv(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&E0(r),mv(n);continue}if(r!==null&&r.memoizedState!==null){n&&g0(e),mv(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,H=r):(n&&ev(e),mv(n))}}h0=null}function mv(e){for(;H!==null;){var t=H,n=e,r=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(i&1024&&r!==null){n=void 0,i=r.memoizedProps,r=r.memoizedState;var a=t.stateNode;try{var o=Eg(t.type,i);n=a.getSnapshotBeforeUpdate(o,r),a.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(i&1024){if(r=t.stateNode.containerInfo,(n=r.nodeType)===9)S8(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:S8(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=el(r.memoizedProps,r.stateNode),i=t.memoizedProps,(i=nl(i.default,i.update))!==`none`&&b0(r,n,i,r.memoizedState=[],!0));break;default:if(i&1024)throw Error(s(163))}if((r=t.sibling)!==null){r.return=t.return,H=r;break}H=t.return}}function hv(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:sy(e,n),r&4&&C1(5,n);break;case 1:if(sy(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=Eg(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&T1(n),r&512&&e0(n,n.return);break;case 3:if(sy(e,n),r&64&&(e=n.updateQueue)!==null){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{ip(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&p0(n);case 26:case 5:sy(e,n),t===null&&r&4&&s0(n),r&512&&e0(n,n.return);break;case 12:sy(e,n);break;case 31:sy(e,n),r&4&&Cv(e,n);break;case 13:sy(e,n),r&4&&wv(e,n),r&64&&(e=n.memoizedState)!==null&&(e=e.dehydrated)!==null&&(n=p3.bind(null,n),tx(e,n));break;case 22:if(!(r=n.memoizedState!==null||B)){var a=t!==null&&t.memoizedState!==null||V;t=B,i=V,B=r,(V=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),ly(e,n,r)):sy(e,n),B=t,V=i}break;case 30:sy(e,n),r&512&&e0(n,n.return);break;case 7:r&512&&e0(n,n.return);default:sy(e,n)}}function gv(e,t){for(e=e.child;e!==null;)_v(e,t),e=e.sibling}function _v(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}vv(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,D=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?_b(s,!0):_b(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&gv(e,t);break;default:gv(e,t)}}function vv(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:_v(n,r);break e;case 22:n.memoizedState===null&&vv(n,r);break e;default:vv(n,r)}}e=e.sibling}}function yv(e){var t=e.alternate;t!==null&&(e.alternate=null,yv(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode)!==null&&gr(t),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var U=null,bv=!1;function xv(e,t,n){for(n=n.child;n!==null;)Sv(e,t,n),n=n.sibling}function Sv(e,t,n){if(ln&&typeof ln.onCommitFiberUnmount==`function`)try{ln.onCommitFiberUnmount(cn,n)}catch{}switch(n.tag){case 26:V||t0(n,t),xv(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!V&&(n=n.stateNode).parentNode.removeChild(n);break;case 27:V||t0(n,t),i0(n);var r=U,i=bv;hb(n.type)&&(U=n.stateNode,bv=!1),xv(e,t,n),cx(n.stateNode,n.type,n.memoizedProps),U=r,bv=i;break;case 5:V||t0(n,t),i0(n);case 6:if(n.tag===6&&i0(n),r=U,i=bv,U=null,xv(e,t,n),U=r,bv=i,U!==null){if(bv)try{(U.nodeType===9?U.body:U.nodeName===`HTML`?U.ownerDocument.body:U).removeChild(n.stateNode),D=!0}catch(e){Z(n,t,e)}else try{U.removeChild(n.stateNode),D=!0}catch(e){Z(n,t,e)}}break;case 18:U!==null&&(bv?(e=U,gb(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),w7(e)):gb(U,n.stateNode));break;case 4:r=U,i=bv,U=n.stateNode.containerInfo,bv=!0,xv(e,t,n),U=r,bv=i;break;case 0:case 11:case 14:case 15:w1(2,n,t),V||w1(4,n,t),xv(e,t,n);break;case 1:V||(t0(n,t),typeof(r=n.stateNode).componentWillUnmount==`function`&&E1(n,t,r)),xv(e,t,n);break;case 21:xv(e,t,n);break;case 22:V=(r=V)||n.memoizedState!==null,xv(e,t,n),V=r;break;case 30:t0(n,t),xv(e,t,n);break;case 7:V||t0(n,t),xv(e,t,n);break;default:xv(e,t,n)}}function Cv(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null){e=e.dehydrated;try{w7(e)}catch(e){Z(t,t.return,e)}}}function wv(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null&&(e=e.dehydrated)!==null)try{w7(e)}catch(e){Z(t,t.return,e)}}function Tv(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new cv),t;case 22:return e=e.stateNode,(t=e._retryCache)===null&&(t=e._retryCache=new cv),t;default:throw Error(s(435,e.tag))}}function Ev(e,t){var n=Tv(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=m3.bind(null,e,t);t.then(r,r)}})}function ey(e,t,n){var r=t.deletions;if(r!==null)for(var i=0;i<r.length;i++){var a=r[i],o=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(hb(l.type)){U=l.stateNode,bv=!1;break e}break;case 5:U=l.stateNode,bv=!1;break e;case 3:case 4:U=l.stateNode.containerInfo,bv=!0;break e}l=l.return}if(U===null)throw Error(s(160));Sv(o,c,a),U=null,bv=!1,(o=a.alternate)!==null&&(o.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)ny(t,e,n),t=t.sibling}var ty=null;function ny(e,t,n){var r=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(r=e.updateQueue,(r=r===null?null:r.events)!==null))for(var a=0;a<r.length;a++){var o=r[a];o.ref.impl=o.nextImpl}ey(t,e,n),ry(e),i&4&&(w1(3,e,e.return),C1(3,e),w1(5,e,e.return));break;case 1:ey(t,e,n),ry(e),i&512&&(V||r===null||t0(r,r.return)),i&64&&B&&(e=e.updateQueue)!==null&&(t=e.callbacks)!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t));break;case 26:if(a=ty,ey(t,e,n),ry(e),i&512&&(V||r===null||t0(r,r.return)),i&4){if(i=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(B)e.stateNode=ob(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,i=a.ownerDocument||a;t:switch(t){case`title`:(!(r=i.getElementsByTagName(`title`)[0])||r[mr]||r[sr]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=i.createElement(t),i.head.insertBefore(r,i.querySelector(`head > title`))),C6(r,t,n),r[sr]=e,E(r),t=r;break e;case`link`:if(a=t5(`link`,`href`,i).get(t+(n.href||``))){for(o=0;o<a.length;o++)if((r=a[o]).getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){a.splice(o,1);break t}}r=i.createElement(t),C6(r,t,n),i.head.appendChild(r);break;case`meta`:if(a=t5(`meta`,`content`,i).get(t+(n.content||``))){for(o=0;o<a.length;o++)if((r=a[o]).getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){a.splice(o,1);break t}}r=i.createElement(t),C6(r,t,n),i.head.appendChild(r);break;default:throw Error(s(468,t))}r[sr]=e,E(r),t=r}e.stateNode=t}}else B||n5(a,e.type,e.stateNode)}else e.stateNode=Cx(a,n,e.memoizedProps)}else i===n?n===null&&e.stateNode!==null&&c0(e,e.memoizedProps,r.memoizedProps):(i===null?(t=r.stateNode)===null||V||t.parentNode.removeChild(t):i.count--,n===null?B||n5(a,e.type,e.stateNode):Cx(a,n,e.memoizedProps))}break;case 27:ey(t,e,n),ry(e),i&512&&(V||r===null||t0(r,r.return)),r!==null&&i&4&&c0(e,e.memoizedProps,r.memoizedProps);break;case 5:if(a=ov,ov=!1,ey(t,e,n),ov=a,ry(e),i&512&&(V||r===null||t0(r,r.return)),e.flags&32){t=e.stateNode;try{bi(t,``),D=!0}catch(t){Z(e,e.return,t)}}i&4&&e.stateNode!=null&&(t=e.memoizedProps,c0(e,t,r===null?t:r.memoizedProps)),i&1024&&(sv=!0);break;case 6:if(ey(t,e,n),ry(e),i&4){if(e.stateNode===null)throw Error(s(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,D=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(D=!1,e5=null,a=ty,ty=fx(t.containerInfo),ey(t,e,n),ty=a,ry(e),i&4&&r!==null&&r.memoizedState.isDehydrated)try{w7(t.containerInfo)}catch(t){Z(e,e.return,t)}sv&&(sv=!1,iy(e)),D=!1;break;case 4:i=ov,ov=B,r=ri(),a=ty,ty=fx(e.stateNode.containerInfo),ey(t,e,n),ry(e),ty=a,D&&uv&&(dv=!0),D=r,ov=i;break;case 12:ey(t,e,n),ry(e);break;case 31:ey(t,e,n),ry(e),i&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,Ev(e,t));break;case 13:ey(t,e,n),ry(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(f2=Tt()),i&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,Ev(e,t));break;case 22:a=e.memoizedState!==null,o=r!==null&&r.memoizedState!==null;var c=B,l=V,u=ov;B=c||a,ov=u||a,V=l||o,ey(t,e,n),V=l,ov=u,B=c,ry(e),i&8192&&(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,!a||r===null||o||B||V||(t=o||V,n=B,r=V,B=a||B,V=t,cy(e,2),B=n,V=r),!a&&ov||gv(e,a)),i&4&&(t=e.updateQueue)!==null&&(n=t.retryQueue)!==null&&(t.retryQueue=null,Ev(e,n));break;case 19:ey(t,e,n),ry(e),i&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,Ev(e,t));break;case 30:i&512&&(V||r===null||t0(r,r.return)),i=ri(),a=uv,o=(n&335544064)===n,c=e.memoizedProps,uv=o&&nl(c.default,c.update)!==`none`,ey(t,e,n),ry(e),o&&r!==null&&D&&(e.flags|=4),uv=a,D=i;break;case 21:break;case 7:i&512&&(V||r===null||t0(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:ey(t,e,n),ry(e)}}function ry(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(l0(r)){n=r;break}r=r.return}r=null;for(var i=e.return;i!==null;){if(o0(i)){var a=i.stateNode;r===null?r=[a]:r.push(a)}if(a0(i))break;i=i.return}var o=r;if(n==null)throw Error(s(160));switch(n.tag){case 27:var c=n.stateNode;f0(e,u0(e),c,o);break;case 5:var l=n.stateNode;n.flags&32&&(bi(l,``),n.flags&=-33),f0(e,u0(e),l,o);break;case 3:case 4:var u=n.stateNode.containerInfo;d0(e,u0(e),u,o);break;default:throw Error(s(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function iy(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;iy(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,T5=!0,t.reset(),T5=!1),e=e.sibling}}function ay(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)oy(t,e),t=t.sibling;else av(t,!1)}function oy(e,t){var n=e.alternate;if(n===null)w0(e,!1);else switch(e.tag){case 3:if(fv=lv=!1,v0(),ay(t,e),!lv&&!dv){if((e=_0)!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];yb(n,e[r+2]),(n=n.ownerDocument.documentElement)!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,(e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement)!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),fv=!0}_0=null;break;case 5:ay(t,e);break;case 4:r=lv,lv=!1,ay(t,e),lv&&(dv=!0),lv=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?ay(t,e):w0(e,!1));break;case 30:r=lv,i=v0(),lv=!1,ay(t,e),lv&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=el(a,o),o=el(n.memoizedProps,o);var s=nl(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,y0=0,t=iv(e,n,t,o,s,a,!0),y0!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(r4(e,e.memoizedProps.onUpdate),_0=i):i!==null&&(i.push.apply(i,_0),_0=i),lv=e.flags&32?!0:r;break;default:ay(t,e)}}function sy(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)hv(e,t.alternate,t),t=t.sibling}function cy(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:w1(4,n,n.return),cy(n,r);break;case 1:t0(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&E1(n,n.return,i),cy(n,r);break;case 27:r&2&&cx(n.stateNode,n.type,n.memoizedProps);case 5:t0(n,n.return),n.tag!==5&&n.tag!==27||i0(n),cy(n,r);break;case 6:i0(n);break;case 26:t0(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||V||i.parentNode.removeChild(i),cy(n,r);break;case 22:n.memoizedState===null&&cy(n,r);break;case 30:t0(n,n.return),cy(n,r);break;case 7:t0(n,n.return);default:cy(n,r)}e=e.sibling}}function ly(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:ly(i,a,n),C1(4,a);break;case 1:if(ly(i,a,n),r=a,typeof(i=r.stateNode).componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,(i=r.updateQueue)!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)rp(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&T1(a),e0(a,a.return);break;case 27:n&2&&p0(a);case 5:a.tag!==5&&a.tag!==27||r0(a),ly(i,a,n),s&&r===null&&o&4&&s0(a),e0(a,a.return);break;case 6:r0(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||B||n5(fx(c.ownerDocument),a.type,c),ly(i,a,n),s&&r===null&&o&4&&s0(a),e0(a,a.return);break;case 12:ly(i,a,n);break;case 31:ly(i,a,n),s&&o&4&&Cv(i,a);break;case 13:ly(i,a,n),s&&o&4&&wv(i,a);break;case 22:a.memoizedState===null&&ly(i,a,n),e0(a,a.return);break;case 30:ly(i,a,n),e0(a,a.return);break;case 7:e0(a,a.return);default:ly(i,a,n)}t=t.sibling}}function uy(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&pd(n))}function dy(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==e&&(t.refCount++,e!=null&&pd(e))}function fy(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)py(e,t,n,r),t=t.sibling;else i&&rv(t)}function py(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&nv(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:fy(e,t,n,r),a&2048&&C1(9,t);break;case 1:fy(e,t,n,r);break;case 3:fy(e,t,n,r),i&&fv&&(e=e.containerInfo,(e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e).style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),(e=e.ownerDocument.documentElement)!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==a&&(t.refCount++,a!=null&&pd(a)));break;case 12:if(a&2048){fy(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else fy(e,t,n,r);break;case 31:case 13:fy(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&nv(t),o._visibility&2?fy(e,t,n,r):(o._visibility|=2,my(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&nv(s),o._visibility&2?fy(e,t,n,r):hy(e,t)),a&2048&&uy(s,t);break;case 24:fy(e,t,n,r),a&2048&&dy(t.alternate,t);break;case 30:i&&(a=t.alternate)!==null&&(S0(a.child,!0),S0(t.child,!0)),fy(e,t,n,r);break;default:fy(e,t,n,r)}}function my(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:my(a,o,s,c,i),C1(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,my(a,o,s,c,i)):u._visibility&2?my(a,o,s,c,i):hy(a,o),i&&l&2048&&uy(o.alternate,o);break;case 24:my(a,o,s,c,i),i&&l&2048&&dy(o.alternate,o);break;default:my(a,o,s,c,i)}t=t.sibling}}function hy(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:hy(n,r),i&2048&&uy(r.alternate,r);break;case 24:hy(n,r),i&2048&&dy(r.alternate,r);break;default:hy(n,r)}t=t.sibling}}var gy=8192;function _y(e,t,n){if(e.subtreeFlags&gy)for(e=e.child;e!==null;)vy(e,t,n),e=e.sibling}function vy(e,t,n){switch(e.tag){case 26:_y(e,t,n),e.flags&gy&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&s5(n,e)):c5(n,ty,e.memoizedState,e.memoizedProps));break;case 5:_y(e,t,n),e.flags&gy&&(e=e.stateNode,(t&335544128)===t&&s5(n,e));break;case 3:case 4:var r=ty;ty=fx(e.stateNode.containerInfo),_y(e,t,n),ty=r;break;case 22:e.memoizedState===null&&((r=e.alternate)!==null&&r.memoizedState!==null?(r=gy,gy=16777216,_y(e,t,n),gy=r):_y(e,t,n));break;case 30:if((e.flags&gy)!==0&&(r=e.memoizedProps.name)!=null&&r!==`auto`){var i=e.stateNode;i.paired=null,h0===null&&(h0=new Map),h0.set(r,i)}_y(e,t,n);break;default:_y(e,t,n)}}function yy(e){var t=e.alternate;if(t!==null&&(e=t.child)!==null){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function by(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];H=r,Cy(r,e)}yy(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)xy(e),e=e.sibling}function xy(e){switch(e.tag){case 0:case 11:case 15:by(e),e.flags&2048&&w1(9,e,e.return);break;case 3:case 12:by(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Sy(e)):by(e);break;default:by(e)}}function Sy(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];H=r,Cy(r,e)}yy(e)}for(e=e.child;e!==null;){switch((t=e).tag){case 0:case 11:case 15:w1(8,t,t.return),Sy(t);break;case 22:(n=t.stateNode)._visibility&2&&(n._visibility&=-3,Sy(t));break;default:Sy(t)}e=e.sibling}}function Cy(e,t){for(;H!==null;){var n=H;switch(n.tag){case 0:case 11:case 15:w1(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:pd(n.memoizedState.cache)}if((r=n.child)!==null)r.return=n,H=r;else for(n=e;H!==null;){r=H;var i=r.sibling,a=r.return;if(yv(r),r===n){H=null;break}if(i!==null){i.return=a,H=i;break}H=a}}}var wy={getCacheForType:function(e){var t=od(j),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return od(j).controller.signal}},Ty=typeof WeakMap==`function`?WeakMap:Map,W=0,G=null,K=null,q=0,J=0,Ey=null,e2=!1,t2=!1,n2=!1,r2=0,Y=0,i2=0,a2=0,o2=0,s2=0,c2=0,l2=null,u2=null,d2=!1,f2=0,p2=0,m2=1/0,h2=null,g2=null,X=0,_2=null,v2=null,y2=0,b2=0,x2=null,S2=null,C2=null,w2=null,T2=null,E2=0,e4=null;function t4(){return W&2&&q!==0?q&-q:C.T===null?ir():t6()}function n4(){if(s2===0){if(!(q&536870912)||A){var e=hn;!((hn<<=1)&3932160)&&(hn=262144),s2=e}else s2=536870912}return(e=up.current)!==null&&(e.flags|=32),s2}function r4(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=e8(el(e.memoizedProps,n))),w2===null&&(w2=[]),w2.push(t.bind(null,r))}}function i4(e,t,n){(e===G&&(J===2||J===9)||e.cancelPendingCommit!==null)&&(d4(e,0),c4(e,q,s2,!1)),wn(e,n),W&2&&e===G||(e===G&&(!(W&2)&&(a2|=n),Y===4&&c4(e,q,s2,!1)),x3(e))}function a4(e,t,n){if(W&6)throw Error(s(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||yn(e,t),i=r?y4(e,t):_4(e,t,!0),a=r;do{if(i===0){t2&&!r&&c4(e,t,0,!1);break}if(n=e.current.alternate,a&&!s4(n))i=_4(e,t,!1),a=!1;else{if(i===2){if(a=t,e.errorRecoveryDisabledLanes&a)var o=0;else o=e.pendingLanes&-536870913,o=o===0?o&536870912?536870912:0:o;if(o!==0){t=o;e:{var c=e;i=l2;var l=c.current.memoizedState.isDehydrated;if(l&&(d4(c,o).flags|=256),(o=_4(c,o,!1))!==2&&o!==6){if(n2&&!l){c.errorRecoveryDisabledLanes|=a,a2|=a,i=4;break e}a=u2,u2=i,a!==null&&(u2===null?u2=a:u2.push.apply(u2,a))}i=o}if(a=!1,i!==2)continue}}if(i===1){d4(e,0),c4(e,t,0,!0);break}e:{switch(r=e,a=i){case 0:case 1:throw Error(s(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:c4(r,t,s2,!e2);break e;case 2:u2=null;break;case 3:case 5:break;default:throw Error(s(329))}if((t&62914560)===t&&(i=f2+300-Tt(),10<i)){if(c4(r,t,s2,!e2),vn(r,0,!0)!==0)break e;y2=t,r.timeoutHandle=lb(o4.bind(null,r,n,u2,h2,d2,t,s2,a2,c2,e2,a,`Throttled`,-0,0),i);break e}o4(r,n,u2,h2,d2,t,s2,a2,c2,e2,a,null,-0,0)}break}}while(1);x3(e)}function o4(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ta},h0=null,vy(t,a,d),h&&(m=d,h=e.containerInfo,(h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition)!=null&&(m.count++,m.waitingForViewTransition=!0,m=f5.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?f2-Tt():(a&4194048)===a?p2-Tt():0,(m=u5(d,m))!==null)?(y2=a,e.cancelPendingCommit=m(E4.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),c4(e,a,o,!l)):E4(e,t,a,n,r,i,o,s,c,l,u,d)}function s4(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue)!==null&&(n=n.stores)!==null)for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!ws(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function c4(e,t,n,r){t=bn(e,t),t&=~o2,t&=~a2,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-dn(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&En(e,n,t)}function l4(){return W&6?!0:(S3(0,!1),!1)}function u4(){if(K!==null){if(J===0)var e=K.return;else e=K,Tu=wu=null,lm(e),ff=null,pf=0,e=K;for(;e!==null;)S1(e.alternate,e),e=e.return;K=null}}function d4(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,ub(n)),(n=e.cancelPendingCommit)!==null&&(e.cancelPendingCommit=null,n()),y2=0,u4(),G=e,K=n=_l(e.current,null),q=t,J=0,Ey=null,e2=!1,t2=yn(e,t),n2=!1,c2=s2=o2=a2=i2=Y=0,u2=l2=null,d2=!1,r2=bn(e,t),sl(),n}function f4(e,t){M=null,C.H=vg,t===tf||t===rf?(t=uf(),J=3):t===nf?(t=uf(),J=4):J=t===l_?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,Ey=t,K===null&&(Y=1,r_(e,Tl(t,e.current)))}function p4(){var e=up.current;return e===null?!0:(q&4194048)===q?dp===null:(q&62914560)===q||q&536870912?e===dp:!1}function m4(){var e=C.H;return C.H=vg,e===null?vg:e}function h4(){var e=C.A;return C.A=wy,e}function g4(){Y=4,e2||(q&4194048)!==q&&up.current!==null||(t2=!0),!(i2&0x7ffffff)&&!(a2&0x7ffffff)||G===null||c4(G,q,s2,!1)}function _4(e,t,n){var r=W;W|=2;var i=m4(),a=h4();(G!==e||q!==t)&&(h2=null,d4(e,t)),t=!1;var o=Y;e:do try{if(J!==0&&K!==null){var s=K,c=Ey;switch(J){case 8:u4(),o=6;break e;case 3:case 2:case 9:case 6:up.current===null&&(t=!0);var l=J;if(J=0,Ey=null,C4(e,s,c,l),n&&t2){o=0;break e}break;default:l=J,J=0,Ey=null,C4(e,s,c,l)}}v4(),o=Y;break}catch(t){f4(e,t)}while(1);return t&&e.shellSuspendCounter++,Tu=wu=null,W=r,C.H=i,C.A=a,K===null&&(G=null,q=0,sl()),o}function v4(){for(;K!==null;)x4(K)}function y4(e,t){var n=W;W|=2;var r=m4(),i=h4();G!==e||q!==t?(h2=null,m2=Tt()+500,d4(e,t)):t2=yn(e,t);e:do try{if(J!==0&&K!==null){t=K;var a=Ey;t:switch(J){case 1:J=0,Ey=null,C4(e,t,a,1);break;case 2:case 9:if(of(a)){J=0,Ey=null,S4(t);break}t=function(){J!==2&&J!==9||G!==e||(J=7),x3(e)},a.then(t,t);break e;case 3:J=7;break e;case 4:J=5;break e;case 7:of(a)?(J=0,Ey=null,S4(t)):(J=0,Ey=null,C4(e,t,a,7));break;case 5:var o=null;switch(K.tag){case 26:o=K.memoizedState;case 5:case 27:var c=K;if(o?a5(o):c.stateNode.complete){J=0,Ey=null;var l=c.sibling;if(l!==null)K=l;else{var u=c.return;u===null?K=null:(K=u,w4(u))}break t}}J=0,Ey=null,C4(e,t,a,5);break;case 6:J=0,Ey=null,C4(e,t,a,6);break;case 8:u4(),Y=6;break e;default:throw Error(s(462))}}b4();break}catch(t){f4(e,t)}while(1);return Tu=wu=null,C.H=r,C.A=i,W=n,K===null?(G=null,q=0,sl(),Y):0}function b4(){for(;K!==null&&!Ct();)x4(K)}function x4(e){var t=m1(e.alternate,e,r2);e.memoizedProps=e.pendingProps,t===null?w4(e):K=t}function S4(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=x_(n,t,t.pendingProps,t.type,void 0,q);break;case 11:t=x_(n,t,t.pendingProps,t.type.render,t.ref,q);break;case 5:lm(t);var r=t;r===O&&(A?(vu(r),r.tag===5&&r.stateNode!=null&&(k=r.stateNode)):(vu(r),A=!0));default:S1(n,t),t=K=vl(t,r2),t=m1(n,t,r2)}e.memoizedProps=e.pendingProps,t===null?w4(e):K=t}function C4(e,t,n,r){Tu=wu=null,lm(t),ff=null,pf=0;var i=t.return;try{if(c_(e,i,t,n,q)){Y=1,r_(e,Tl(n,e.current)),K=null;return}}catch(t){if(i!==null)throw K=i,t;Y=1,r_(e,Tl(n,e.current)),K=null;return}t.flags&32768?(A||r===1?e=!0:t2||q&536870912?e=!1:(e2=e=!0,(r===2||r===9||r===3||r===6)&&(r=up.current)!==null&&r.tag===13&&(r.flags|=16384)),T4(t,e)):w4(t)}function w4(e){var t=e;do{if(t.flags&32768){T4(t,e2);return}e=t.return;var n=b1(t.alternate,t,r2);if(n!==null){K=n;return}if((t=t.sibling)!==null){K=t;return}K=t=e}while(t!==null);Y===0&&(Y=5)}function T4(e,t){do{var n=x1(e.alternate,e);if(n!==null){n.flags&=32767,K=n;return}if((n=e.return)!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling)!==null){K=e;return}K=e=n}while(e!==null);Y=6,K=null}function E4(e,t,n,r,i,a,o,c,l,u,d,f){e.cancelPendingCommit=null;do s3();while(X!==0);if(W&6)throw Error(s(327));if(t!==null){if(t===e.current)throw Error(s(177));e===G&&(K=G=null,q=0),v2=t,_2=e,y2=n,x2=i,S2=r,e3(e,t,n,o,c,l,f)}}function e3(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(b2=s,s|=ol,Tn(e,n,s,r,i,a),w2=null,(n&335544064)===n?(T2=function(e){var t=e.transitionTypes;return e.transitionTypes=null,t}(e),r=10262):(T2=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,function(e,t){return xt(e,t)}(nn,function(){return c3(),null})):(e.callbackNode=null,e.callbackPriority=0),m0=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=C.T,C.T=null,i=w.p,w.p=2,a=W,W|=4;try{pv(e,t,n)}finally{W=a,w.p=i,C.T=r}}X=1,m0?C2=Tb(o,e.containerInfo,T2,r3,i3,n3,a3,c3,t3,null,null):(r3(),i3(),a3())}function t3(e){X!==0&&(0,_2.onRecoverableError)(e,{componentStack:null})}function n3(){X===3&&(X=0,oy(v2,_2),X=4)}function r3(){if(X===1){X=0;var e=_2,t=v2,n=y2,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=C.T,C.T=null;var i=w.p;w.p=2;var a=W;W|=4;try{uv=dv=!1,ny(t,e,n),n=nb;var o=rc(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&nc(s.ownerDocument.documentElement,s)){if(c!==null&&ic(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=tc(s,h),v=tc(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}T5=!!tb,nb=tb=null}finally{W=a,w.p=i,C.T=r}}e.current=t,X=2}}function i3(){if(X===2){X=0;var e=_2,t=v2,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=C.T,C.T=null;var r=w.p;w.p=2;var i=W;W|=4;try{hv(e,t.alternate,t)}finally{W=i,w.p=r,C.T=n}}X=3}}function a3(){if(X===4||X===3){X=0;var e=C2;C2=null,wt();var t=_2,n=v2,r=y2,i=S2,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?X=5:(X=0,v2=_2=null,o3(t,t.pendingLanes)),(a=t.pendingLanes)===0&&(g2=null),rr(r),n=n.stateNode,ln&&typeof ln.onCommitFiberRoot==`function`)try{ln.onCommitFiberRoot(cn,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=C.T,a=w.p,w.p=2,C.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{C.T=n,w.p=a}}if(i=w2,o=T2,T2=null,i!==null&&(w2=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)(n=(0,i[c])(o))!==void 0&&e.finished.finally(n);y2&3&&s3(),x3(t),a=t.pendingLanes,r&261930&&a&42?t===e4?E2++:(E2=0,e4=t):(E2=0,e4=null),S3(0,!1)}}function o3(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache)!=null&&(e.pooledCache=null,pd(t))}function s3(){return C2!==null&&(C2.skipTransition(),C2=null),r3(),i3(),a3(),c3()}function c3(){if(X!==5)return!1;var e=_2,t=b2;b2=0;var n=rr(y2),r=C.T,i=w.p;try{w.p=32>n?32:n,C.T=null,n=x2,x2=null;var a=_2,o=y2;if(X=0,v2=_2=null,y2=0,W&6)throw Error(s(331));var c=W;if(W|=4,xy(a.current),py(a,a.current,o,n),W=c,S3(0,!1),ln&&typeof ln.onPostCommitFiberRoot==`function`)try{ln.onPostCommitFiberRoot(cn,a)}catch{}return!0}finally{w.p=i,C.T=r,o3(e,t)}}function l3(e,t,n){t=Tl(n,t),t=a_(e.stateNode,t,2),(e=wf(e,t,2))!==null&&(wn(e,2),x3(e))}function Z(e,t,n){if(e.tag===3)l3(e,e,n);else for(;t!==null;){if(t.tag===3){l3(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(g2===null||!g2.has(r))){e=Tl(n,e),n=o_(2),(r=wf(t,n,2))!==null&&(s_(n,r,t,e),wn(r,2),x3(r));break}}t=t.return}}function u3(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Ty;var i=new Set;r.set(t,i)}else(i=r.get(t))===void 0&&(i=new Set,r.set(t,i));i.has(n)||(n2=!0,i.add(n),e=d3.bind(null,e,t,n),t.then(e,e))}function d3(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,G===e&&(q&n)===n&&(Y===4||Y===3&&(q&62914560)===q&&300>Tt()-f2?W&2?o2|=n:d4(e,0):o2|=n,c2===q&&(c2=0)),x3(e)}function f3(e,t){t===0&&(t=Sn()),(e=ul(e,t))!==null&&(wn(e,t),x3(e))}function p3(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),f3(e,n)}function m3(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(t),f3(e,n)}var h3=null,g3=null,_3=!1,v3=!1,y3=!1,b3=0;function x3(e){e!==g3&&e.next===null&&(g3===null?h3=g3=e:g3=g3.next=e),v3=!0,_3||(_3=!0,pb(function(){W&6?xt(en,C3):w3()}))}function S3(e,t){if(!y3&&v3){y3=!0;do for(var n=!1,r=h3;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-dn(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,e6(r,a))}else a=q,!((a=vn(r,r===G?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1))&3)||yn(r,a)||(n=!0,e6(r,a))}r=r.next}while(n);y3=!1}}function C3(){w3()}function w3(){v3=_3=!1;var e=0;b3!==0&&function(){var e=window.event;return e&&e.type===`popstate`?e!==cb&&(cb=e,!0):(cb=null,!1)}()&&(e=b3);for(var t=Tt(),n=null,r=h3;r!==null;){var i=r.next,a=T3(r,t);a===0?(r.next=null,n===null?h3=i:n.next=i,i===null&&(g3=n)):(n=r,(e!==0||a&3)&&(v3=!0)),r=i}X!==0&&X!==5||S3(e,!1),b3!==0&&(b3=0)}function T3(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-dn(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=xn(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=G,n=q,n=vn(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(J===2||J===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&St(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||yn(e,n)){if((t=n&-n)===e.callbackPriority)return t;switch(r!==null&&St(r),rr(n)){case 2:case 8:n=tn;break;case 32:n=nn;break;case 268435456:n=an;break;default:n=nn}return r=E3.bind(null,e),n=xt(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&St(r),e.callbackPriority=2,e.callbackNode=null,2}function E3(e,t){if(X!==0&&X!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(s3()&&e.callbackNode!==n)return null;var r=q;return(r=vn(e,e===G?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1))===0?null:(a4(e,r,t),T3(e,Tt()),e.callbackNode!=null&&e.callbackNode===n?E3.bind(null,e):null)}function e6(e,t){if(s3())return null;a4(e,t,!0)}function t6(){if(b3===0){var e=vd;e===0&&(e=mn,!((mn<<=1)&261888)&&(mn=256)),b3=e}return b3}function n6(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:ea(e)}function r6(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=n6((i[cr]||null).action),o=r.submitter;o&&(t=(t=o[cr]||null)?n6(t.formAction):o.getAttribute(`formAction`))!==null&&(a=t,o=null);var s=new Sa(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(b3!==0){var e=new FormData(i,o);ig(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),ig(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var i6=0;i6<wc.length;i6++){var a6=wc[i6];Tc(a6.toLowerCase(),`on`+(a6[0].toUpperCase()+a6.slice(1)))}Tc(gc,`onAnimationEnd`),Tc(_c,`onAnimationIteration`),Tc(vc,`onAnimationStart`),Tc(`dblclick`,`onDoubleClick`),Tc(`focusin`,`onFocus`),Tc(`focusout`,`onBlur`),Tc(yc,`onTransitionRun`),Tc(bc,`onTransitionStart`),Tc(xc,`onTransitionCancel`),Tc(Sc,`onTransitionEnd`),Tr(`onMouseEnter`,[`mouseout`,`mouseover`]),Tr(`onMouseLeave`,[`mouseout`,`mouseover`]),Tr(`onPointerEnter`,[`pointerout`,`pointerover`]),Tr(`onPointerLeave`,[`pointerout`,`pointerover`]),wr(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),wr(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),wr(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),wr(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),wr(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),wr(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var o6=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),s6=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(o6));function c6(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){rl(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){rl(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[ur];n===void 0&&(n=t[ur]=new Set);var r=e+`__bubble`;n.has(r)||(f6(t,e,2,!1),n.add(r))}function l6(e,t,n){var r=0;t&&(r|=4),f6(n,e,r,t)}var u6=`_reactListening`+Math.random().toString(36).slice(2);function d6(e){if(!e[u6]){e[u6]=!0,Sr.forEach(function(t){t!==`selectionchange`&&(s6.has(t)||l6(t,!1,e),l6(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[u6]||(t[u6]=!0,l6(`selectionchange`,!1,t))}}function f6(e,t,n,r){switch(a7(t)){case 2:var i=E5;break;case 8:i=e7;break;default:i=t7}n=i.bind(null,t,n,e),i=void 0,!da||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function p6(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===i)break;if(o===4)for(o=r.return;o!==null;){var l=o.tag;if((l===3||l===4)&&o.stateNode.containerInfo===i)return;o=o.return}for(;s!==null;){if((o=_r(s))===null)return;if((l=o.tag)===5||l===6||l===26||l===27){r=a=o;continue e}s=s.parentNode}}r=r.return}ca(function(){var r=a,i=ra(n),o=[];e:{var s=Cc.get(e);if(s!==void 0){var l=Sa,u=e;switch(e){case`keypress`:if(_a(n)===0)break e;case`keydown`:case`keyup`:l=mo;break;case`focusin`:u=`focus`,l=io;break;case`focusout`:u=`blur`,l=io;break;case`beforeblur`:case`afterblur`:l=io;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=no;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=ro;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=_o;break;case gc:case _c:case vc:l=ao;break;case Sc:l=vo;break;case`scroll`:case`scrollend`:l=wa;break;case`wheel`:l=yo;break;case`copy`:case`cut`:case`paste`:l=oo;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=ho;break;case`submit`:l=go;break;case`toggle`:case`beforetoggle`:l=bo}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?s===null?null:s+`Capture`:s;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,(g=g.tag)!==5&&g!==26&&g!==27||h===null||p===null||(g=la(m,p))!=null&&d.push(m6(m,g,h)),f)break;m=m.return}0<d.length&&(s=new l(s,u,null,n,i),o.push({event:s,listeners:d}))}}if(!(t&7)){e:{if(l=e===`mouseover`||e===`pointerover`,s=e===`mouseout`||e===`pointerout`,l&&n!==na&&(u=n.relatedTarget||n.fromElement)&&(_r(u)||u[lr]))break e;(s||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,s?(l=n.relatedTarget||n.toElement,s=r,(l=l?_r(l):null)!==null&&(f=c(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(s=null,l=r),s!==l&&(d=no,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=ho,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=s==null?u:yr(s),h=l==null?u:yr(l),u=new d(g,m+`leave`,s,n,i),u.target=f,u.relatedTarget=h,g=null,_r(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=s&&l?re(s,l,g6):null,s!==null&&_6(o,u,s,d,!1),l!==null&&f!==null&&_6(o,f,l,d,!0)))}e:{if(s=r?yr(r):window,(l=s.nodeName&&s.nodeName.toLowerCase())===`select`||l===`input`&&s.type===`file`)var _=ps;else if(ss(s)){if(ms)_=Cs;else{_=xs;var v=bs}}else!(l=s.nodeName)||l.toLowerCase()!==`input`||s.type!==`checkbox`&&s.type!==`radio`?r&&wi(r.elementType)&&(_=ps):_=Ss;if(_&&=_(e,r)){cs(o,_,n,i);break e}v&&v(e,s,r)}switch(v=r?yr(r):window,e){case`focusin`:(ss(v)||v.contentEditable===`true`)&&(oc=v,sc=r,cc=null);break;case`focusout`:cc=sc=oc=null;break;case`mousedown`:lc=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:lc=!1,uc(o,n,i);break;case`selectionchange`:if(ac)break;case`keydown`:case`keyup`:uc(o,n,i)}var y;if(So)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else rs?ts(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(To&&n.locale!==`ko`&&(rs||b!==`onCompositionStart`?b===`onCompositionEnd`&&rs&&(y=ga()):(pa=i,ma=`value`in pa?pa.value:pa.textContent,rs=!0)),v=h6(r,b),0<v.length&&(b=new so(b,e,null,n,i),o.push({event:b,listeners:v}),(y||(y=ns(n))!==null)&&(b.data=y))),(y=wo?is(e,n):as(e,n))&&(b=h6(r,`onBeforeInput`),0<b.length&&(v=new so(`onBeforeInput`,`beforeinput`,null,n,i),o.push({event:v,listeners:b}),v.data=y)),r6(o,e,r,n,i)}c6(o,t)})}function m6(e,t,n){return{instance:e,listener:t,currentTarget:n}}function h6(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if((i=i.tag)!==5&&i!==26&&i!==27||a===null||((i=la(e,n))!=null&&r.unshift(m6(e,i,a)),(i=la(e,t))!=null&&r.push(m6(e,i,a))),e.tag===3)return r;e=e.return}return[]}function g6(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function _6(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=la(n,a))!=null&&o.unshift(m6(n,l,c)):i||(l=la(n,a))!=null&&o.push(m6(n,l,c))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var v6=/\r\n?/g,y6=/\u0000|\uFFFD/g;function b6(e){return(typeof e==`string`?e:``+e).replace(v6,`
`).replace(y6,``)}function x6(e,t){return t=b6(t),b6(e)===t}function $(e,t,n,r,i,a){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||bi(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&bi(e,``+r);else return;break;case`className`:ai(e,`class`,r);break;case`tabIndex`:ai(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:ai(e,n,r);break;case`style`:Ci(e,r,a);return;case`data`:if(t!==`object`){ai(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=ea(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof a==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,i.name,i,null),$(e,t,`formEncType`,i.formEncType,i,null),$(e,t,`formMethod`,i.formMethod,i,null),$(e,t,`formTarget`,i.formTarget,i,null)):($(e,t,`encType`,i.encType,i,null),$(e,t,`method`,i.method,i,null),$(e,t,`target`,i.target,i,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=ea(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=ta);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(s(61));if((n=r.__html)!=null){if(i.children!=null)throw Error(s(60));a?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=ea(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),ii(e,`popover`,r);break;case`xlinkActuate`:oi(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:oi(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:oi(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:oi(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:oi(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:oi(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:oi(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:oi(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:oi(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:ii(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=Ti.get(n)||n,ii(e,n,r);else return}D=!0}function S6(e,t,n,r,i,a){switch(n){case`style`:Ci(e,r,a);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(s(61));if((n=r.__html)!=null){if(i.children!=null)throw Error(s(60));a?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)bi(e,r);else if(typeof r==`number`||typeof r==`bigint`)bi(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=ta);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!Cr.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(i=n.endsWith(`Capture`),a=n.slice(2,i?n.length-7:void 0),t=e[cr]||null,typeof(t=t==null?null:t[n])==`function`&&e.removeEventListener(a,t,i),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,r,i);break e}D=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):ii(e,n,r)}return}D=!0}function C6(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,i=!1,a;for(a in n)if(n.hasOwnProperty(a)){var o=n[a];if(o!=null)switch(a){case`src`:r=!0;break;case`srcSet`:i=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(s(137,t));default:$(e,t,a,o,n,null)}}i&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=a=o=i=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:i=d;break;case`type`:o=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:a=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(s(137,t));break;default:$(e,t,r,d,n,null)}}hi(e,a,c,l,u,o,i,!1);return;case`select`:for(i in Q(`invalid`,e),r=o=a=null,n)if(n.hasOwnProperty(i)&&(c=n[i])!=null)switch(i){case`value`:a=c;break;case`defaultValue`:o=c;break;case`multiple`:r=c;default:$(e,t,i,c,n,null)}t=a,n=o,e.multiple=!!r,t==null?n!=null&&_i(e,!!r,n,!0):_i(e,!!r,t,!1);return;case`textarea`:for(o in Q(`invalid`,e),a=i=r=null,n)if(n.hasOwnProperty(o)&&(c=n[o])!=null)switch(o){case`value`:r=c;break;case`defaultValue`:i=c;break;case`children`:a=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(s(91));break;default:$(e,t,o,c,n,null)}yi(e,r,i,a);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l])!=null&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:$(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<o6.length;r++)Q(o6[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u])!=null)switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(s(137,t));default:$(e,t,u,r,n,null)}return;default:if(wi(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d])!==void 0&&S6(e,t,d,r,n,void 0);return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c])!=null&&$(e,t,c,r,n,null)}var w6={};function T6(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var i=null,a=null,o=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(D=!0),a=m;break;case`name`:m!==f&&(D=!0),i=m;break;case`checked`:m!==f&&(D=!0),u=m;break;case`defaultChecked`:m!==f&&(D=!0),d=m;break;case`value`:m!==f&&(D=!0),o=m;break;case`defaultValue`:m!==f&&(D=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(s(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}mi(e,o,c,l,u,d,a,i);return;case`select`:for(a in m=o=c=p=null,n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(a)||$(e,t,a,null,r,l)}for(i in r)if(a=r[i],l=n[i],r.hasOwnProperty(i)&&(a!=null||l!=null))switch(i){case`value`:a!==l&&(D=!0),p=a;break;case`defaultValue`:a!==l&&(D=!0),c=a;break;case`multiple`:a!==l&&(D=!0),o=a;default:a!==l&&$(e,t,i,a,r,l)}t=c,n=o,r=m,p==null?!!r!=!!n&&(t==null?_i(e,!!n,n?[]:``,!1):_i(e,!!n,t,!0)):_i(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(i=n[c],n.hasOwnProperty(c)&&i!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:$(e,t,c,null,r,i)}for(o in r)if(i=r[o],a=n[o],r.hasOwnProperty(o)&&(i!=null||a!=null))switch(o){case`value`:i!==a&&(D=!0),p=i;break;case`defaultValue`:i!==a&&(D=!0),m=i;break;case`children`:break;case`dangerouslySetInnerHTML`:if(i!=null)throw Error(s(91));break;default:i!==a&&$(e,t,o,i,r,a)}vi(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:$(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(D=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):$(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(s(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(wi(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&S6(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||S6(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function E6(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function eb(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&E6(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&E6(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&typeof(e=navigator.connection.downlink)==`number`?e:5}var tb=null,nb=null;function rb(e){return e.nodeType===9?e:e.ownerDocument}function ib(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function ab(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function ob(e,t,n,r){return n=rb(n).createElement(e),n[sr]=r,n[cr]=t,C6(n,e,t),E(n),n}function sb(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var cb=null,lb=typeof setTimeout==`function`?setTimeout:void 0,ub=typeof clearTimeout==`function`?clearTimeout:void 0,db=typeof Promise==`function`?Promise:void 0,fb=typeof requestAnimationFrame==`function`?requestAnimationFrame:lb,pb=typeof queueMicrotask==`function`?queueMicrotask:db===void 0?lb:function(e){return db.resolve(null).then(e).catch(mb)};function mb(e){setTimeout(function(){throw e})}function hb(e){return e===`head`}function gb(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if((n=i.data)===`/$`||n===`/&`){if(r===0){e.removeChild(i),w7(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)lx(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,lx(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[mr]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&lx(e.ownerDocument.body)}n=i}while(n);w7(t)}function _b(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if((n=r.data)===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function vb(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),(n=getComputedStyle(e)).display===`inline`){if((t=e.getClientRects()).length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function yb(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,(n=t.margin)==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function bb(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function xb(e){return bb(e.getBoundingClientRect(),getComputedStyle(e),e)}function Sb(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return bb(t,n,e)}function Cb(e){return e.documentElement.clientHeight}function wb(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Tb(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Cb(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if((u+=o5(f))>l5){s.length=o;break}f=new Promise(wb.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),(s=getComputedStyle(r.target,r.pseudoElement)).width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Eb(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Eb.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:S({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Eb.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Eb.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function e8(e){return{name:e,group:new Eb(`group`,e),imagePair:new Eb(`image-pair`,e),old:new Eb(`old`,e),new:new Eb(`new`,e)}}function t8(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}t8.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null)!==null&&r.aborted)){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(o8(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=i8(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),m(this._fragmentFiber.child,!1,n8,e,s,r)}this._eventListeners=a}};function n8(e,t,n,r){return y(e).addEventListener(t,n,r),!1}t8.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=o8(r,e,t,n))!==-1){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=i8(i.optionsOrUseCapture),m(this._fragmentFiber.child,!1,r8,e,n,i),r.splice(t,1),a!==null&&a()}};function r8(e,t,n,r){return y(e).removeEventListener(t,n,r),!1}function i8(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function a8(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function o8(e,t,n,r){if(e.length===0)return-1;r=a8(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&a8(a.optionsOrUseCapture)===r)return i}return-1}t8.prototype.dispatchEvent=function(e){var t=h(this._fragmentFiber);if(t===null)return!0;t=y(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,i8(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,i8(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},t8.prototype.focus=function(e){m(this._fragmentFiber.child,!0,s8,e,void 0,void 0)};function s8(e,t){return e.tag!==6&&(e=y(e),ox(e,t))}t8.prototype.focusLast=function(e){var t=[];m(this._fragmentFiber.child,!0,c8,t,void 0,void 0);for(var n=t.length-1;0<=n&&!s8(t[n],e);n--);};function c8(e,t){return t.push(e),!1}t8.prototype.blur=function(){var e=h(this._fragmentFiber);e!==null&&(e=y(e),(e=rb(e).activeElement)!==null&&m(this._fragmentFiber.child,!1,l8,e,void 0,void 0))};function l8(e,t){return e.tag===6?!1:(e=y(e))===t||e.contains(t)?(t.blur(),!0):!1}t8.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),m(this._fragmentFiber.child,!1,u8,e,void 0,void 0)};function u8(e,t){return e.tag===6||(e=y(e),t.observe(e)),!1}t8.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),m(this._fragmentFiber.child,!1,d8,e,void 0,void 0);for(var n=t=0;n<f8.length;n++){var r=f8[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):f8[t++]=r}f8.length=t}};function d8(e,t){return e.tag===6||(e=y(e),t.unobserve(e)),!1}var f8=[],p8=!1;function m8(e,t,n){f8.push({fragmentInstance:e,observer:t,instance:n}),p8||(p8=!0,function(e){fb(function(){fb(function(t){return e(t)})})}(function(){p8=!1;var e=f8;f8=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}t8.prototype.getClientRects=function(){var e=[];return m(this._fragmentFiber.child,!1,h8,e,void 0,void 0),e};function h8(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=y(e),t.push.apply(t,e.getClientRects());return!1}t8.prototype.getRootNode=function(e){var t=h(this._fragmentFiber);return t===null?this:y(t).getRootNode(e)},t8.prototype.compareDocumentPosition=function(e){var t=h(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];m(this._fragmentFiber.child,!1,c8,n,void 0,void 0);var r=y(t);if(n.length===0){if(n=r,g(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&((n=_(t)[1])===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=y(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=y(n[0]),i=y(n[n.length-1]);var a=g(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,(t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o)&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||g8(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function g8(e,t,n,r,i){var a=_r(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=h(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&((t=re(n,a,x))===null?t=!1:(m(t,!0,te,a,n),a=b,b=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&((t=re(r,a,x))===null?t=!1:(m(t,!0,ne,a,r),a=b,ee=b=null,t=a!==null)),t):!1}function _8(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}t8.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(s(566));var t=[];m(this._fragmentFiber.child,!1,c8,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=_(this._fragmentFiber);if((r=n?r[1]||r[0]||h(this._fragmentFiber):r[0]||r[1])===null)return;if(r.tag===6){e=y(r),_8(e,n);return}if((r=y(r)).nodeType!==9){if(r.nodeType===11){(n=`host`in r?r.host:null)!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var i=t[r];i.tag===6?(i=y(i),_8(i,n)):y(i).scrollIntoView(e),r+=n?-1:1}};function v8(e,t){return e=y(e),y8(e,t),!1}function y8(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function b8(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,i8(i.optionsOrUseCapture))}e.nodeType!==3&&((n=t._observers)!==null&&n.forEach(function(n){for(var r=0,i=0;i<f8.length;i++){var a=f8[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(f8[r++]=a)}f8.length=r,n.observe(e)}),y8(e,t))}function x8(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,i8(i.optionsOrUseCapture))}e.nodeType!==3&&((n=t._observers)!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?m8(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function S8(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:S8(n),gr(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function C8(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[mr])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if((a=e.getAttribute(`rel`))===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(((a=e.getAttribute(`src`))!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if((e=nx(e.nextSibling))===null)break}return null}function w8(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=nx(e.nextSibling))===null)return null;return e}function T8(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=nx(e.nextSibling))===null)return null;return e}function E8(e){return e.data===`$?`||e.data===`$~`}function ex(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function tx(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function nx(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if((t=e.data)===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var rx=null;function ix(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return nx(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function ax(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function ox(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function sx(e,t,n){switch(t=rb(n),e){case`html`:if(!(e=t.documentElement))throw Error(s(452));return e;case`head`:if(!(e=t.head))throw Error(s(453));return e;case`body`:if(!(e=t.body))throw Error(s(454));return e;default:throw Error(s(451))}}function cx(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,w6,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===ta&&(e.onclick=null),gr(e)}function lx(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);gr(e)}var ux=new Map,dx=new Set;function fx(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var px=w.d;w.d={f:function(){var e=px.f(),t=l4();return e||t},r:function(e){var t=vr(e);t!==null&&t.tag===5&&t.type===`form`?og(t):px.r(e)},D:function(e){px.D(e),hx(`dns-prefetch`,e,null)},C:function(e,t){px.C(e,t),hx(`preconnect`,e,t)},L:function(e,t,n){px.L(e,t,n);var r=mx;if(r&&e&&t){var i=`link[rel="preload"][as="`+pi(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+pi(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+pi(n.imageSizes)+`"]`)):i+=`[href="`+pi(e)+`"]`;var a=i;switch(t){case`style`:a=_x(e);break;case`script`:a=xx(e)}if(!(ux.has(a)||(e=S({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),ux.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(vx(a))||t===`script`&&r.querySelector(Sx(a))))){var o=r.createElement(`link`);C6(o,`link`,e),t===`style`&&(o[hr]=!0,o.onload=o.onerror=function(){xr(o)}),E(o),r.head.appendChild(o)}}},m:function(e,t){px.m(e,t);var n=mx;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+pi(r)+`"][href="`+pi(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=xx(e)}if(!ux.has(a)&&(e=S({rel:`modulepreload`,href:e},t),ux.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Sx(a)))return}r=n.createElement(`link`),C6(r,`link`,e),E(r),n.head.appendChild(r)}}},X:function(e,t){px.X(e,t);var n=mx;if(n&&e){var r=br(n).hoistableScripts,i=xx(e),a=r.get(i);a||((a=n.querySelector(Sx(i)))||(e=S({src:e,async:!0},t),(t=ux.get(i))&&Ex(e,t),a=n.createElement(`script`),E(a),C6(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}},S:function(e,t,n){px.S(e,t,n);var r=mx;if(r&&e){var i=br(r).hoistableStyles,a=_x(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(vx(a)))s.loading=5;else{e=S({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=ux.get(a))&&Tx(e,n);var c=o=r.createElement(`link`);E(c),C6(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,wx(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}},M:function(e,t){px.M(e,t);var n=mx;if(n&&e){var r=br(n).hoistableScripts,i=xx(e),a=r.get(i);a||((a=n.querySelector(Sx(i)))||(e=S({src:e,async:!0,type:`module`},t),(t=ux.get(i))&&Ex(e,t),a=n.createElement(`script`),E(a),C6(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}};var mx=typeof document>`u`?null:document;function hx(e,t,n){var r=mx;if(r&&typeof t==`string`&&t){var i=pi(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),dx.has(i)||(dx.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),C6(t,`link`,e),E(t),r.head.appendChild(t)))}}function gx(e,t,n,r){var i=(i=st.current)?fx(i):null;if(!i)throw Error(s(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=_x(n.href),t=br(i).hoistableStyles,(r=t.get(n))||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=_x(n.href);var a=br(i).hoistableStyles,o=a.get(e);if(o||(i=i.ownerDocument||i,o={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},a.set(e,o),(a=i.querySelector(vx(e)))?a._p||(o.instance=a,o.state.loading=5):((a=ux.get(e))||(a={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},ux.set(e,a)),bx(i,e,a,o.state))),t&&r===null)throw Error(s(528,``));return o}if(t&&r!==null)throw Error(s(529,``));return null;case`script`:return t=n.async,typeof(n=n.src)==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=xx(n),t=br(i).hoistableScripts,(r=t.get(n))||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(s(444,e))}}function _x(e){return`href="`+pi(e)+`"`}function vx(e){return`link[rel="stylesheet"][`+e+`]`}function yx(e){return S({},e,{"data-precedence":e.precedence,precedence:null})}function bx(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[hr]){r.loading=1;return}}else t=e.createElement(`link`),t[hr]=!0,t.onload=t.onerror=xr.bind(null,t),C6(t,`link`,n),E(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function xx(e){return`[src="`+pi(e)+`"]`}function Sx(e){return`script[async]`+e}function Cx(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+pi(n.href)+`"]`);if(r)return t.instance=r,E(r),r;var i=S({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),E(r),C6(r,`style`,i),wx(r,n.precedence,e),t.instance=r;case`stylesheet`:i=_x(n.href);var a=e.querySelector(vx(i));if(a)return t.state.loading|=4,t.instance=a,E(a),a;r=yx(n),(i=ux.get(i))&&Tx(r,i),a=(e.ownerDocument||e).createElement(`link`),E(a);var o=a;return o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),C6(a,`link`,r),t.state.loading|=4,wx(a,n.precedence,e),t.instance=a;case`script`:return a=xx(n.src),(i=e.querySelector(Sx(a)))?(t.instance=i,E(i),i):(r=n,(i=ux.get(a))&&(r=S({},n),Ex(r,i)),e=e.ownerDocument||e,i=e.createElement(`script`),E(i),C6(i,`link`,r),e.head.appendChild(i),t.instance=i);case`void`:return null;default:throw Error(s(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,wx(r,n.precedence,e));return t.instance}function wx(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n).insertBefore(e,t.firstChild)}function Tx(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Ex(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var e5=null;function t5(e,t,n){if(e5===null){var r=new Map,i=e5=new Map;i.set(n,r)}else i=e5,(r=i.get(n))||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[mr]||a[sr]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function n5(e,t,n){(e=e.ownerDocument||e).head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function r5(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function i5(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function a5(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function o5(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function s5(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=o5(t),e.suspenseyImages.push(t)),e=p5.bind(e),t.decode().then(e,e))}function c5(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=_x(r.href),a=t.querySelector(vx(i));if(a){typeof(t=a._p)==`object`&&t&&typeof t.then==`function`&&(e.count++,e=f5.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,E(a);return}a=t.ownerDocument||t,r=yx(r),(i=ux.get(i))&&Tx(r,i),a=a.createElement(`link`),E(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),C6(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=f5.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var l5=0;function u5(e,t){return e.stylesheets&&e.count===0&&h5(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&h5(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&l5===0&&(l5=62500*eb());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&h5(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>l5?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function d5(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)h5(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function f5(){this.count--,d5(this)}function p5(){this.imgCount--,d5(this)}var m5=null;function h5(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,m5=new Map,t.forEach(g5,e),m5=null,f5.call(e))}function g5(e,t){if(!(t.state.loading&4)){var n=m5.get(e);if(n)var r=n.get(null);else{n=new Map,m5.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),(a=n.get(o)||r)===r&&n.set(null,i),n.set(o,i),this.count++,r=f5.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e).insertBefore(i,e.firstChild),t.state.loading|=4}}var _5={$$typeof:de,Provider:null,Consumer:null,_currentValue:et,_currentValue2:et,_threadCount:0};function v5(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Cn(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Cn(0),this.hiddenUpdates=Cn(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function y5(e,t,n,r,i,a,o,s,c,l,u,d){return e=new v5(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=hl(3,null,null,t),e.current=a,a.stateNode=e,t=fd(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},xf(a),e}function b5(e,t,n,r,i,a){i=function(e){return e?e=pl:pl}(i),r.context===null?r.context=i:r.pendingContext=i,r=Cf(t),r.payload={element:n},(a=a===void 0?null:a)!==null&&(r.callback=a),(n=wf(e,r,t))!==null&&(i4(n,e,t),Tf(n,e,t))}function x5(e,t){if((e=e.memoizedState)!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function S5(e,t){x5(e,t),(e=e.alternate)&&x5(e,t)}function C5(e){if(e.tag===13||e.tag===31){var t=ul(e,67108864);t!==null&&i4(t,e,67108864),S5(e,67108864)}}function w5(e){if(e.tag===13||e.tag===31){var t=t4();t=nr(t);var n=ul(e,t);n!==null&&i4(n,e,t),S5(e,t)}}var T5=!0;function E5(e,t,n,r){var i=C.T;C.T=null;var a=w.p;try{w.p=2,t7(e,t,n,r)}finally{w.p=a,C.T=i}}function e7(e,t,n,r){var i=C.T;C.T=null;var a=w.p;try{w.p=8,t7(e,t,n,r)}finally{w.p=a,C.T=i}}function t7(e,t,n,r){if(T5){var i=n7(r);if(i===null)p6(e,t,r,r7,n),m7(e,r);else if(g7(i,e,t,n,r))r.stopPropagation();else if(m7(e,r),t&4&&-1<p7.indexOf(e)){for(;i!==null;){var a=vr(i);if(a!==null)switch(a.tag){case 3:if((a=a.stateNode).current.memoizedState.isDehydrated){var o=_n(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-dn(o);s.entanglements[1]|=c,o&=~c}x3(a),!(W&6)&&(m2=Tt()+500,S3(0,!1))}}break;case 31:case 13:(s=ul(a,2))!==null&&i4(s,a,2),l4(),S5(a,2)}if((a=n7(r))===null&&p6(e,t,r,r7,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else p6(e,t,r,null,n)}}function n7(e){return e=ra(e),i7(e)}var r7=null;function i7(e){if(r7=null,(e=_r(e))!==null){var t=c(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if((e=l(t))!==null)return e;e=null}else if(n===31){if((e=u(t))!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return r7=e,null}function a7(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Et()){case en:return 2;case tn:return 8;case nn:case rn:return 32;case an:return 268435456;default:return 32}default:return 32}}var o7=!1,s7=null,c7=null,l7=null,u7=new Map,d7=new Map,f7=[],p7=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function m7(e,t){switch(e){case`focusin`:case`focusout`:s7=null;break;case`dragenter`:case`dragleave`:c7=null;break;case`mouseover`:case`mouseout`:l7=null;break;case`pointerover`:case`pointerout`:u7.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:d7.delete(t.pointerId)}}function h7(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=vr(t))!==null&&C5(t),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function g7(e,t,n,r,i){switch(t){case`focusin`:return s7=h7(s7,e,t,n,r,i),!0;case`dragenter`:return c7=h7(c7,e,t,n,r,i),!0;case`mouseover`:return l7=h7(l7,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return u7.set(a,h7(u7.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,d7.set(a,h7(d7.get(a)||null,e,t,n,r,i)),!0}return!1}function _7(e){var t=_r(e.target);if(t!==null){var n=c(t);if(n!==null){if((t=n.tag)===13){if((t=l(n))!==null){e.blockedOn=t,ar(e.priority,function(){w5(n)});return}}else if(t===31){if((t=u(n))!==null){e.blockedOn=t,ar(e.priority,function(){w5(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function v7(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=n7(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);na=r,n.target.dispatchEvent(r),na=null}else return(t=vr(n))!==null&&C5(t),e.blockedOn=n,!1;t.shift()}return!0}function y7(e,t,n){v7(e)&&n.delete(t)}function b7(){o7=!1,s7!==null&&v7(s7)&&(s7=null),c7!==null&&v7(c7)&&(c7=null),l7!==null&&v7(l7)&&(l7=null),u7.forEach(y7),d7.forEach(y7)}function x7(e,n){e.blockedOn===n&&(e.blockedOn=null,o7||(o7=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,b7)))}var S7=null;function C7(e){S7!==e&&(S7=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){S7===e&&(S7=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(i7(r||n)===null)continue;break}var a=vr(n);a!==null&&(e.splice(t,3),t-=3,ig(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function w7(e){function t(t){return x7(t,e)}s7!==null&&x7(s7,e),c7!==null&&x7(c7,e),l7!==null&&x7(l7,e),u7.forEach(t),d7.forEach(t);for(var n=0;n<f7.length;n++){var r=f7[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<f7.length&&(n=f7[0]).blockedOn===null;)_7(n),n.blockedOn===null&&f7.shift();if((n=(e.ownerDocument||e).$$reactFormReplay)!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[cr]||null;if(typeof a==`function`)o||C7(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[cr]||null)s=o.formAction;else if(i7(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),C7(n)}}}function T7(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function E7(e){this._internalRoot=e}e9.prototype.render=E7.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(s(409));b5(t.current,t4(),e,t,null,null)},e9.prototype.unmount=E7.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;b5(e.current,2,null,e,null,null),l4(),t[lr]=null}};function e9(e){this._internalRoot=e}e9.prototype.unstable_scheduleHydration=function(e){if(e){var t=ir();e={blockedOn:null,target:e,priority:t};for(var n=0;n<f7.length&&t!==0&&t<f7[n].priority;n++);f7.splice(n,0,e),n===0&&_7(e)}};var t9=r.version;if(t9!==`19.3.1`)throw Error(s(527,t9,`19.3.1`));w.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(s(188)):(e=Object.keys(e).join(`,`),Error(s(268,e)));return e=f(t),e=e===null?null:p(e),e=e===null?null:e.stateNode};var n9={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:C,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var r9=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!r9.isDisabled&&r9.supportsFiber)try{cn=r9.inject(n9),ln=r9}catch{}}e.createRoot=function(e,t){if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(s(299));var n=!1,r=``,i=e_,a=t_,o=n_;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=y5(e,1,!1,null,null,n,r,null,i,a,o,T7),e[lr]=t.current,d6(e),new E7(t)}})),c=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=s()})),l=n(),u=c(),d={generatedAt:`2026-12-19T08:15:08.260Z`,editions:[{id:`sister`,tab:`妹妹日`,glyph:`妹`,date:`2026.09.06`,dateShort:`09.06`,weekday:`周日`,season:`LATE SUMMER · 2026`,kicker:`属于东方project妹妹们的 24H 接力之日`,title:`妹妹日接力作品一览`,intro:`自零点至午夜，以画、文、诗与影像接续妹妹们的故事。每一棒，都是写给姐妹的一次温柔回应。`,organizer:null,promos:[],stats:{works:37,creators:33,imageWorks:30,localImages:37,texts:7},works:[{id:`sister-01`,edition:`sister`,order:1,rank:`第一棒`,ordinal:`1`,time:`0:00`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@蓬莱Scarlet`,url:`https://space.bilibili.com/690041153?spm_id_from=333.788.upinfo.head.click`}],links:[{label:`插画绘制`,url:`https://www.bilibili.com/video/BV1qNbE6XEQ2/?spm_id_from=333.1035.list.card_archive.click`}],title:`妹妹组`,note:null,content:null,excerpt:``,wordCount:0,readingMinutes:0,externalVideo:!0,images:[{src:`media/sister/sister-01-01.webp`,thumb:`media/sister/sister-01-01-thumb.webp`,width:1062,height:594,thumbWidth:760,thumbHeight:425,aspectRatio:1.7879,blurDataURL:`data:image/webp;base64,UklGRnwAAABXRUJQVlA4IHAAAACwBACdASoYAA0APwFqrU6rJiQiMAgBYCAJbACdMoMYAFWQUhX3pGrFTO95sVwAAP7m3+wo1RdjM/BOnjOgMD0mYtnLhKwO8B5q6uT9qPjrmsKLyWA464RD6zwYrJYAzLIQYfdx9w4tmL1WiVNkeUAA`,alt:`妹妹组，第一棒，创作者 @蓬莱Scarlet`}]},{id:`sister-02`,edition:`sister`,order:2,rank:`第二棒`,ordinal:`2`,time:`1:00`,group:`main`,proxy:!1,kind:`art`,type:`meme`,creators:[{name:`@Jenkins_Gundolph`,url:`https://space.bilibili.com/3493122084440226/dynamic?spm_id_from=333.1035.list.card_avatar.click`}],links:[{label:`meme`,url:`https://www.bilibili.com/video/BV1tLtM6GEYk/?spm_id_from=333.1035.list.card_archive.click&vd_source=a870b32ee0c8f384b6a24eeb81d1cf56`}],title:`八桥的囊囊囊`,note:`囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋

BGM：Nom Nom Nom Nom Nom Nom Nom (Alternate Version)
绘：@以诺INOCH`,content:null,excerpt:`囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋囊囊囊😋`,wordCount:0,readingMinutes:0,externalVideo:!0,images:[{src:`media/sister/sister-02-01.webp`,thumb:`media/sister/sister-02-01-thumb.webp`,width:1064,height:595,thumbWidth:760,thumbHeight:425,aspectRatio:1.7882,blurDataURL:`data:image/webp;base64,UklGRnQAAABXRUJQVlA4IGgAAACQBACdASoYAA0APwFusFArJqSisAgBYCAJQAANYAi/WunkicFa0krPV5sNVgAA/vKyjjr8YqdABpHXn53e04NkNzBc/+VufaV8xiYwzA+pszH8ethySsB2JZKMVCI/0ATEGOdxPxCgAA==`,alt:`八桥的囊囊囊，第二棒，创作者 @Jenkins_Gundolph`}]},{id:`sister-03`,edition:`sister`,order:3,rank:`第三棒`,ordinal:`3`,time:`2:00`,group:`main`,proxy:!0,kind:`art`,type:`插画`,creators:[{name:`@符仙苓`,url:`https://space.bilibili.com/1165258670?spm_id_from=333.1369.0.0`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1244762800406921237?spm_id_from=333.1035.0.0`}],title:`妹妹日接力宣传素材`,note:`画师是@符仙苓 老师，非常感谢老师的供稿，妹妹们都很可爱!`,content:null,excerpt:`画师是@符仙苓 老师，非常感谢老师的供稿，妹妹们都很可爱!`,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/sister/sister-03-01.webp`,thumb:`media/sister/sister-03-01-thumb.webp`,width:807,height:817,thumbWidth:760,thumbHeight:769,aspectRatio:.9878,blurDataURL:`data:image/webp;base64,UklGRoYAAABXRUJQVlA4IHoAAABwBQCdASoYABgAPvFmrk6ppaSiMAwBMB4JaADG9CWNZVnsrHq2nJHJ4Xy6+1BLbVRYfrq4AP7xyVUpnV9ZyqX++CkWFSyfLUJV2HtY6LGK5D7QN+u5SKK1Zuv207wgtqgfSahqqlb9bLVXS3FfqZcUMUo7Lh944gAAAA==`,alt:`妹妹日接力宣传素材，第三棒，第 1 张，创作者 @符仙苓`},{src:`media/sister/sister-03-02.webp`,thumb:`media/sister/sister-03-02-thumb.webp`,width:632,height:803,thumbWidth:632,thumbHeight:803,aspectRatio:.787,blurDataURL:`data:image/webp;base64,UklGRoYAAABXRUJQVlA4IHoAAABwBQCdASoTABgAPwFkrE+rJSQiMBgMAWAgCWUAyJgShbyvvFoJ/t1ZgrW/44c2HggB97AQAP7vxrhQ2hCOuVhPJZP453t+9BtPwhj+yH7rU3cfa5CTif4XDGq2vmBXPwKn4vhj6EP4q5nChtILLQXvhHX7ub68mCEAAA==`,alt:`妹妹日接力宣传素材，第三棒，第 2 张，创作者 @符仙苓`},{src:`media/sister/sister-03-03.webp`,thumb:`media/sister/sister-03-03-thumb.webp`,width:1065,height:996,thumbWidth:760,thumbHeight:711,aspectRatio:1.0693,blurDataURL:`data:image/webp;base64,UklGRjYCAABXRUJQVlA4WAoAAAAQAAAAFwAAFQAAQUxQSCUBAAANgGXbtuloPzO2bfW/BfVpI06ZT/F9H8HtQkRMAHZZJRxLZMIq+bi9eV3hsBAtl8P4NZaMT/u8HVpkn1psxgyHAGDEaEZ4fZ7aAFhPvQnHxV5GzrYy3yfjNSBWe84GR/LBrO916ACBCk9wPB/SvwxXLQQN0AaKq6GZTZuESm+mnp4ivOFScZEyc2NJHMPQgNNF88uWgiIVHFv/vBdqfqrVP/Ev3lcRL0vhfg8VGeYrm1QpnNFPiMF8ssj6KX4eRR4gi40iUKxsFgAEceEy+7ZbjgMhHLPDr79UbfXrsFgZm3QE1q8c3Fn2+4nK5qq/YRa21s0Yr8ustPN3N1kmA+aH5cq6urC/1imZ2XF+nMe+WtMAYHE6CokM9hJCfvq2yu6svmzsBwBWUDgg6gAAALAHAJ0BKhgAFgA/AXSwUismpKKoCqlgIAlqAKw5QVKeFod8AAz0BBKsD3PUtv0Xtq+q5zVVavudmPPd9dZW5OUQ1PxXn4AA/qDgzoIFpUHSqPyH8IxoggJuxGDhxMDhCLX49SZ/PoHft+xFfxw3TO9tNJ5L4VRyagQ4Z0IAlt/L0Awqg39HomyuPIIVmrSl21/CgDvswK6LFSH//0EYxX+6JdEQP8Z1QtXtPmJBw+qa89OXmKlRU/ydpQfWVZjNe7rgTA8jxIoL6Z0IwXvhvL6kBu5wdYan13H/E3j5LD1noJOz9P4EanAAAA==`,alt:`妹妹日接力宣传素材，第三棒，第 3 张，创作者 @符仙苓`},{src:`media/sister/sister-03-04.webp`,thumb:`media/sister/sister-03-04-thumb.webp`,width:1011,height:969,thumbWidth:760,thumbHeight:728,aspectRatio:1.0433,blurDataURL:`data:image/webp;base64,UklGRnQCAABXRUJQVlA4WAoAAAAQAAAAFwAAFgAAQUxQSGIBAAANuQpE9D8A2bbttM2VzGEsMzPD/w8664iZKZwoppCkslb/IGICJgDhfx39cogAZZGaCjzSn3QZ05JAIDRSqOiNh/vN1ifFd+QMN6CrRjdtX0ZBUcsvCdMSbrywUAJlk2xzdmUVvGv7RsWYXtyLSwAIAEjMM2HTsqYKDgASxrQcECwU/NhV9w6WTWBcAJq4qGcDCPhjR4GwzMF0AfhuWUzw57YK06wuH3B1NQQoekL9bC2CztADqoJHGCC1RSUxhAoEhEHgoSQClDkuJcJXVZClI1SACczRVb3K66NRClTYpphMLkHN1vYiIS6pwUUoUbqyO5o4B9Oi1BYySYYY6IBfpa4ekw6EDo+rzyiursFmsBCuKskkhDyGfmlEVQEXEwe+Vw2cLSMr9IgBSYpI4iRNB5ExyePRGZg3DQFqwgKuwdQvhTl0Dlasod74BF3GAEfTmTOWEXkmzhPy9RCBNoaTAABWUDgg7AAAAHAGAJ0BKhgAFwA/AXayVCsnJCMoCAFgIAlqALDtjHZ+HDLaTr9TO2LobUfHVkMdeVKpq5myqmB6IKfWMAD91G9ZpskYc/Hp8ABgd+Av4mcmBt9BMIBTX6QQkumoW2rOnLEdTw7W4JJSVDH/08yU9hHhMB9MIwo5zr+Jj3Y9B08k6scZ3pD2VGBRDllpZp+EACM1UxAQ4EP1b9MylapYteyhfZPwbm8OtHRfmG/WBx/2c3DcLkNdKLTywxW631JAYh3Eqj0mdDOjf7M83QM3/jZBxByrunGMwJ+5cN+57yqG2m5BvdSVKMM4AAAA`,alt:`妹妹日接力宣传素材，第三棒，第 4 张，创作者 @符仙苓`},{src:`media/sister/sister-03-05.webp`,thumb:`media/sister/sister-03-05-thumb.webp`,width:1482,height:1242,thumbWidth:760,thumbHeight:637,aspectRatio:1.1932,blurDataURL:`data:image/webp;base64,UklGRhYCAABXRUJQVlA4WAoAAAAQAAAAFwAAEwAAQUxQSCUBAAANkGDbliFWt6rN2LadzH8Ctm2rVV1K8tFTiIgJwL+pRRVXqOy1NocWf7954RWc3qUeQ9GP5Y2kSk+v1DDxcM8qEMvWALFsydR/GXXxkyJAPOBcPop/UM/3eo1EA4imhx5Oi+RD/OH0DcXyXQOAWTfQ78ir4yemadzd3Ywvjb9HI0NUvm3dK3dkrsjxnySI3W5n+1ZbzW0SFa3I+GAoUt+rAk1NJctX1hhUMh3O9etDUyP5jzKzPKo1AZL3IOap41ECyPL5NBgOOGzADz558uQ6wqTZp0GurIkGP/rMYKhcMVY+XUojoYMtYUBg1XCGlz1Vn5c2vbricW+ctnkf2VtDCGTnJ6lt+93hJyfqBv7LeV7rEQDpwXmD857UU+ivV4rXU2YDAABWUDggygAAAJAFAJ0BKhgAFAA/AXayU6snJKKoCAFgIAlmAIAABRXZ4ArtGiwaqU+d3AYQ85mdoGT+kAEAAP7ZMNdRP/zCLyV2rhBowBbEZXrWd0DC147BQCmcrauzvw2ppxwlk9CxW55KAe+QybgHPuXRlpl12oGX7WKIcuaRcnC3Z6dQrqUzIQzmLpN1WucnEWnlRcHdV6FYiUYhXnu3aeTMxEimWJlUnbO2Ibr/TQRtU6HTZD8COUdRAeny4u9RkA9Ok6LKjRCai1zCJl8AAAA=`,alt:`妹妹日接力宣传素材，第三棒，第 5 张，创作者 @符仙苓`},{src:`media/sister/sister-03-06.webp`,thumb:`media/sister/sister-03-06-thumb.webp`,width:1048,height:936,thumbWidth:760,thumbHeight:679,aspectRatio:1.1197,blurDataURL:`data:image/webp;base64,UklGRhgCAABXRUJQVlA4WAoAAAAQAAAAFwAAFAAAQUxQSFMBAAANuTJE9D8gx7Zt07bmxsGzbduqf/Ai8xvRM4698XFQhYgJmACEcooiAHIpwsBAbaadLRdQQNFCqQ8dDDVMPTjXB0EiGFvh0TsqZasw9NJu/baIAI1iRg17cCuRspUwPaQTKcIFAEpG6rMhcSuSM/3XwXIpQUCpEgt12ZO7JUkMgKHVvWcEVGcc3Xa9+cIGAK1SP2ieGpBzDFr1nUMBMMR8A6B2IjGs14scULnUGE89CFAzPsSAyMX6QUOh0MoiELaQrxOl1QNN4zRCEAwUJzSwgA8EH1i4Fk0kMAHBKIERpkI9IWZrEyIg9A56UIJWogEFhVeBSb0cAFTs3YQBrgTBQCHj6NQn9EabNswEAEzqnTTPkgkonCJxtnGOF6s4+J/rFPntw6x+QkjhWvXodMx3pN2DEkbq5PrpUYtWAY+WCBSeDSCgkgGBC71RgJEAtEEvoBQAVlA4IJ4AAADQBQCdASoYABUAPwFwrVErJiQiqA1RYCAJQBdgAnutPBQosve+y97SY3awYwkP7E0dMkBAZcsAAP7LXgAIlhsGDjV9Oy9/RuD415k+ScEW+/S+eBJwjaBSg5WNFdC8aJmkL8Ql+J8htZTrz8TT5HyhYYs3DyXAv8azthIG2EvVuW175AEAZNFZaikHLJH648Y2SD7+0VeGu10OjAAAAA==`,alt:`妹妹日接力宣传素材，第三棒，第 6 张，创作者 @符仙苓`},{src:`media/sister/sister-03-07.webp`,thumb:`media/sister/sister-03-07-thumb.webp`,width:1078,height:1236,thumbWidth:760,thumbHeight:871,aspectRatio:.8722,blurDataURL:`data:image/webp;base64,UklGRiACAABXRUJQVlA4WAoAAAAQAAAAFAAAFwAAQUxQSDgBAAANkGXb2iFJ92faZduYQM3/wXa1ERGldDjie0jPICImACNlqTxrOHEfIlMUvp6fg1nlqH82QwCJmY0Z5fJsQBmZpK/v90YApNe3EpQM2oTxYhQn2t9MH/CqUWmmCABao/X/q6IAON++T2znGTrJ/tHUAEQynWQNQleWm3TePUCOb0xVCT0zGxPff/kgNZkm9GaVXXH7TqGseOhXzc4YfwMUy25fEClp+yonqL/YJw1wDKBlkxA2bFVM9KOyrBlE5rW9sZJmvVCeePuCeWrl9qcilUAkNAdVpqxPuNVqPc/++On8VCklQlsW4xAA2ZZp/pOH+1RnMnD5JDqss2CxvLr8fv3foaQvyh1h1YiTW6v//qXS1vE3UZYdFFEI/u8mebTPjEcH/ZqXn05+vjBdQN92LbKN/3o+0wFWUDggwgAAAHAGAJ0BKhUAGAA/AWyuUCsmJCKoDVFgIAlkALsBi4aBMC/dbdZcA6PT3+eY20HjxjuC4htrPtPCby7xgADMTosTLd53ShExOlLqCeKwWE8TGca9CqlHQRaL5wjuVOiiowrb55UeeE9LGgNoTuhUIBjG8wvnbnfDjS6nKDhyi3nKorc6GSJFmalV1ygPh5inHmzB24tJKIR5hUlrMWH4DbmGA1NJv7ikfb1pR14xxEdWfOrYzHAmeGjC/f7OmPwuHgAA`,alt:`妹妹日接力宣传素材，第三棒，第 7 张，创作者 @符仙苓`}]},{id:`sister-04`,edition:`sister`,order:4,rank:`第四棒`,ordinal:`4`,time:`3:00`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@妖精空`,url:`https://space.bilibili.com/282562598/dynamic?spm_id_from=333.1035.list.card_avatar.click`}],links:[{label:`插画绘制`,url:`https://www.bilibili.com/video/BV1n7b76dEJL/?spm_id_from=333.1035.list.card_archive.click`}],title:`古明地恋`,note:null,content:null,excerpt:``,wordCount:0,readingMinutes:0,externalVideo:!0,images:[{src:`media/sister/sister-04-01.webp`,thumb:`media/sister/sister-04-01-thumb.webp`,width:1062,height:597,thumbWidth:760,thumbHeight:427,aspectRatio:1.7789,blurDataURL:`data:image/webp;base64,UklGRk4AAABXRUJQVlA4IEIAAAAQBACdASoYAA0ALsGAwGAjqysrCwDASzgABr5JETXQ3PpiQOA4S3fAQAD++E5wHFwdlWmTTdtQGYB3r6A4jKB8AAA=`,alt:`古明地恋，第四棒，创作者 @妖精空`}]},{id:`sister-05`,edition:`sister`,order:5,rank:`第五棒`,ordinal:`5`,time:`4:00`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@幻想黑块`,url:`https://space.bilibili.com/352446903?spm_id_from=333.1369.opus.module_author_avatar.click`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1244681524570226756?spm_id_from=333.1035.0.0`}],title:`帽叠`,note:`这是咱第一次参加接力，也是终于作为一个小创作者出现在东方圈层中了。以后咱也会参加更多的活动，也会精进自己的画技的。加油捏！`,content:null,excerpt:`这是咱第一次参加接力，也是终于作为一个小创作者出现在东方圈层中了。以后咱也会参加更多的活动，也会精进自己的画技的。加油捏！`,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/sister/sister-05-01.webp`,thumb:`media/sister/sister-05-01-thumb.webp`,width:2200,height:3112,thumbWidth:693,thumbHeight:980,aspectRatio:.7069,blurDataURL:`data:image/webp;base64,UklGRmoAAABXRUJQVlA4IF4AAAAQBQCdASoRABgAPwFsrU8rJiQiMAgBYCAJYwC06CWO6B7tG3yMuGjyARD72LeeiRvgAP7vzZz98yumlLXnTsnwPPp+QstJJ/VeAKyUThVXYAHD89cztCstM1bgAAAA`,alt:`帽叠，第五棒，创作者 @幻想黑块`}]},{id:`sister-06`,edition:`sister`,order:6,rank:`SP棒`,ordinal:`SP`,time:`5:00`,group:`main`,proxy:!1,kind:`art`,type:`海报`,creators:[{name:`@yuri子`,url:`https://space.bilibili.com/606473948?spm_id_from=333.1369.opus.module_author_avatar.click`}],links:[{label:`海报`,url:`https://www.bilibili.com/opus/1244697214099390484?spm_id_from=333.1035.0.0`}],title:`妹妹日接力宣传图`,note:`感谢@符仙苓 的稿件，真的太萌哩!suki❤️
本来咱是想写一篇文参加，可惜实在是没有灵感和时间，ww，大概就以SP棒的形式把整点补完罢。`,content:null,excerpt:`感谢@符仙苓 的稿件，真的太萌哩!suki❤️ 本来咱是想写一篇文参加，可惜实在是没有灵感和时间，ww，大概就以SP棒的形式把整点补完罢。`,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/sister/sister-06-01.webp`,thumb:`media/sister/sister-06-01-thumb.webp`,width:1181,height:1654,thumbWidth:700,thumbHeight:980,aspectRatio:.714,blurDataURL:`data:image/webp;base64,UklGRpYAAABXRUJQVlA4IIoAAADQBQCdASoRABgAPwFqqk8rJiOiMBgMAWAgCUATpmX4O366LgJDTDZMIUhpLiaB4zDVCdHFFlAwAP60JWXG+2dyPll+zHHCGEaH8Ivumn6fmJwxarIltbyjzAMn5JPvd82pGyL/fcMURKb8+y2oEGVbDSsaahbP7CEhblUfoVdDPImECyoAC2P4AAA=`,alt:`妹妹日接力宣传图，SP棒，第 1 张，创作者 @yuri子`},{src:`media/sister/sister-06-02.webp`,thumb:`media/sister/sister-06-02-thumb.webp`,width:529,height:1600,thumbWidth:324,thumbHeight:980,aspectRatio:.3306,blurDataURL:`data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAACQBACdASoIABgAPwFqrE8rJiQiMAgBYCAJQBOmUAB1hac5GoB9xvq8283VKUAA/lWuyEeFqlrgrPDGs84Frtwo9V2/CgkyAAA=`,alt:`妹妹日接力宣传图，SP棒，第 2 张，创作者 @yuri子`}]},{id:`sister-07`,edition:`sister`,order:7,rank:`第六棒`,ordinal:`6`,time:`6:00`,group:`main`,proxy:!1,kind:`text`,type:`同人文`,creators:[{name:`@SL8167`,url:`https://space.bilibili.com/470028352?spm_id_from=333.1369.opus.module_author_avatar.click`}],links:[{label:`同人文`,url:`https://www.bilibili.com/opus/1244712446187274291?spm_id_from=333.1035.0.0`}],title:`花之安魂曲`,note:`构思了很长时间。一直在想，该怎样写出“姐妹”的关系，尤其是其中妹妹的心境。因为看到有人说，妹妹日当中也许不会有关于普莉兹姆利巴姐妹的创作。于是将主角设定成了莉莉卡（笑）。这次也写了很长时间，能顺利写完真是太好了。`,content:`第一章 废弃洋馆的妹妹

身为妹妹，被姐姐宠爱是理所应当的事。

身为姐姐，宠爱妹妹是不可推卸的责任。

无论做出什么事，都能够被姐姐原谅。

无论遇到什么事，都可以摆出有恃无恐的样子。

性格上的顽固与任性，正是被姐姐宠爱的证明。

正因如此，妹妹总是比姐姐更耀眼。

即便妹妹再耀眼，姐姐也不该心生嫉妒。

因为是姐妹，仅此而已。

只不过……

——在这栋洋馆以外的地方，在这五彩斑斓的世上，真的存在那样的姐妹吗？

“怎会有这种事呢？”

废弃洋馆的少女，莉莉卡·普莉兹姆利巴，无意识地思考着这些问题。与二位姐姐相比，她身上“人”的气息更重一些，能力也稍微普通一些。然而，身为普莉兹姆利巴家的三女，她演奏的却是独一无二的“幻想之音”。

所谓幻想之音，即自然界未曾有过的声音、尘世间不复存在的声音。

也就是音的幽灵。

在演奏方面，她有着远超姐姐的天赋。

然而，同样与姐姐对比，她演奏的音乐却是再纯粹不过的音乐。

显而易见的是，莉莉卡的音乐没法在听众的精神层面引起共鸣。她没法像二姐梅露兰那样，用小号声唤起躁狂的情绪；也没法像大姐露娜萨那样，用小提琴引出深沉的忧郁。

尽管能熟练使用各种乐器——

莉莉卡也只是用键盘一刻不停地弹奏着……

听过莉莉卡的幻想之音的人们，思绪总是被引向原野、山川、甚至大海……然而，伴随幻想之音而来的，却是独属于听众内心的风景。这是因为，莉莉卡自始至终都演奏着那些被她称为“思念”的旋律。然而，姐姐们给予人类的是更加直白的“情感的起伏”。人们往往更喜欢那两位姐姐，但无论如何……

只有与姐姐一起表演的时候，莉莉卡才能演奏真正的幻想之音。

因为是普莉兹姆利巴的三姐妹吧，这是显而易见的事呀。莉莉卡这样想道。

莉莉卡一刻不停地想着姐姐们的事情，回过神来的时候，已经走在了春天湖畔的小径上。今天的天气十分晴朗，仿佛一切都是活生生的。抬头望见湛蓝色的天际线，湖畔盛开着金黄色的油菜花，湖面波光粼粼……春天是最让人心动的快乐季节，许多重大的变化都在春天发生。莉莉卡尤其喜欢在春天取材。光是这么一想，都觉得音乐的灵感如同岸边的油菜花一般茁壮成长。

然而，或许是春天饱含思念的缘故，莉莉卡在满心欢喜的同时，隐隐感觉心底有一股难以言说的悲伤悄然蔓延开来……

油菜花随风摇曳着，虽然不是最能代表春天的花朵，但色彩鲜明的样子，就像充满活力的少女一样美好。既然如此，自己又为何会感到悲伤呢？莉莉卡困惑地注视着花海，总感觉花儿们正悄悄诉说着什么。

她决定沿湖畔继续往前走一段路。

在油菜花田的前边，嫩绿色的草地上，孤零零立着一棵老榉树。榉树是从何时起就伫立在此处的呢？莉莉卡没有一丝一毫的印象。榉树的树干比她的腰还粗，枝桠向四面八方伸展着，远远看去像一把撑开的大伞。

那是多么大的一棵树呀，莉莉卡心想，要是在这棵树下打秋千，该是多么惬意的事呀！

莉莉卡一想到秋千的事，便觉得浑身轻飘飘的。作为骚灵，她当然能轻松地飞到空中。然而，打秋千带来的快感却是飞行无法比拟的。细细想来，不久之前，自己还与姐姐一同行径此处，姐姐们没太在意这棵树，大概也理解不了自己的心境吧。不过，独自一人的时候，树枝与树枝相互摩擦的声响，让莉莉卡下意识地沉醉其中。

这个时候，哪怕闭上眼，也能在心里勾勒出秋千的模样。

轻晃的秋千、自然界的声音、榉树下残存的思念，共同组合出春天的旋律……

莉莉卡思索着动人的旋律，忍不住弹奏起来。

音乐从指尖流淌而出，飘向幻想乡的每一个角落。这么一来，“春天到来”的消息，想必能传递到人们心中。由此诞生的，徜徉在心中的思念，便是由音乐创造的生命……

音乐足以创造生命，自己就是从音乐的幽灵中诞生的生命，莉莉卡这样想。

“哎，姐姐，是姐姐吗？”

忽然，少女清脆的呼唤声打断了她的思绪。那声音听起来是如此纯粹，简直就像从心里边直接唱出来的一般。那……是谁的声音呢？莉莉卡心想，少女深切呼唤着“姐姐”，所以不是梅露兰，更不会是露娜萨。可若不是姐姐们，又有谁会来到这里呢？

莉莉卡自顾自地想象着。想着想着，一阵脚步声踏着泥土渐走渐近。

那是静悄悄的脚步声，仿佛在害怕着什么。莉莉卡睁开眼。油菜花丛中，一个小巧玲珑的少女走了出来。莉莉卡刚要出声，却看到少女微仰起头，眼睛睁得大大的，一下都不眨。虽然像个和蔼可亲的少女，但她的样子，就像把莉莉卡无视了一般，径直朝榉树走去。

见状，莉莉卡快活地溜到一旁。少女仍专心地向前走着，眼看就要撞上树干了。莉莉卡才出声提醒道：

“小心啊——”

“哎……”

少女还没来得及反应，身子就“咚”地一声撞在了树干上。慌乱中少女接连后退了几步，冷静下来后，两手茫然无措地摸索起来。然而，白皙的指尖与榉树还有着一段不小的距离。少女比划了半天，没能触碰到任何东西，就像泄气了一样，手自然而然地垂下来。

莉莉卡默然不语。

少女微侧着头，似乎在努力辨认周遭的环境，但她整个人陷入了不安之中。良久，她低声呢喃道：

“姐姐，不要开这种玩笑啦……”

“这里没有姐姐哦。”

少女好像才回过神来，困惑地转过头，眼睛都不眨一下地盯着莉莉卡。

莉莉卡觉得少女的反应很有趣，便又靠近了一些。少女感受到莉莉卡的气息，身体惊恐地往后缩了缩，像是为了防范危险似的。

“我呀，不是你姐姐啦。”莉莉卡解释说，“你的眼睛不好吗？”

“嗯。”

少女平静地点了点头。

少女圆睁着一双浅葱色的大眼睛。“这么漂亮的眼睛，却看不见东西，真是可惜。”莉莉卡一面这样说着，一面伸手在少女眼前晃了晃。她想，或许是因为看不见，才能拥有如此天真烂漫的眼神。少女的脸一下子红了起来。

“对不起。”

“咦。为什么道歉呀？”

“姐姐说，不能给人家添麻烦。”

少女畏缩的神情，令莉莉卡更加好奇了。

“可是现在，姐姐没在身边，不是么？”

“嗯。”

“你呀，好像很依赖姐姐呢。”

“嗯。”

少女的表情隐隐约约地快活起来。她一定是个被姐姐宠爱的孩子，莉莉卡心想，双目失明的少女，却连头发都梳得整整齐齐，衣裳也一尘不染，想必是个幸福的孩子。或许是不慎与姐姐走散，碰巧听到音乐找来的。这时，少女又说：

“小姐的声音很像我姐姐。”

“你说像，我的声音，真的假的？”

“听起来很像。”

少女瞪着大眼睛，前仰后合地点了点头。

莉莉卡戳戳键盘，发出轻快的几个音符，少女一副听得入迷的样子。

“撒谎唷，明明是听见音乐过来的。”

少女默默点头，腼腆地笑了。

莉莉卡待在榉树侧边，继续窥探着少女的神情。有传闻说，双目失明的人，全身都能发挥眼睛的功能。听觉聪颖，触觉敏锐。莉莉卡从未见过失明的人，她对少女产生了浓厚的兴趣。

少女忽然问：“小姐是音乐家吗？”

“是呀，我在尝试用前所未闻的声音打动听众呢。”

“如果是小姐的话，一定能成功的。”

少女就这样单纯地相信了。明明才认识莉莉卡，连莉莉卡是骚灵的事实都不知道，却已经能毫无保留地相信她。这一切仅仅是因为莉莉卡的声音很像她的姐姐。莉莉卡有些羡慕这种毫无保留的信任，尽管自己与姐姐之间也有着一定的默契，但梅露兰与露娜萨是否曾给予自己这般纯粹的信任呢？

“是的，我会成功的。”莉莉卡不假思索地回道，

“不过，待在这里没关系么？”

“没关系的。”

“姐姐说不定在找你。”

“嗯只是……没关系的。”

“我真的会当没关系哦。”

“嗯。”

“你横穿了油菜花田呢。”

“气味很好闻。”

“是花香吗？”

“嗯……”

“你呀，有希望我去做的事吧？”

少女晃晃身子，说：

“嗯，请让我听听曲子。”

“曲子……啊，你看不见嘛，能完完全全地用耳朵去听吧。”

怎样听都没关系，只要喜欢，谁都能成为听众。莉莉卡喃喃说着，绕到少女面前，弹奏起春天的曲子。那是在去年春天，与姐姐们在向日葵田一起演奏的曲子。莉莉卡对当时的事已经没什么印象了，唯独这段旋律，直到今天仍时不时地出现在心里。

少女用心地听着。

不会受到眼前事物干扰的她，用心灵感受着旋律中包裹的思念，那是心灵的眼睛。少女用心“看见”的，究竟是怎样的世界呢？莉莉卡忘我地独奏着，不知从何时起，思绪沉入了那温暖的旋律中。她用幻想的音乐引导着少女，一步步将她带回了人类村落。这个时候，夕阳染红了花海——

“再往前走走，应该会有人来接你的。”

莉莉卡懒洋洋地对少女说。

听到音乐停了下来，少女有些慌乱，很快又犹豫起来，羞得两颊绯红。但她的表情，显然是在期待着什么。那张绯红的脸上带着天真的喜悦。

“真是的呀，安可什么的没有啦。”

“嗯……”少女局促不安地走了几步，又回过头来问，“小姐，请问，我能摸摸小姐吗？”

“啊，是啊，你看不见嘛……”

尽管不想在村落附近停留太久，莉莉卡也没有回绝少女的请求。或许是因为少女殷切期盼的身姿，令她体会到一种作为“姐姐”的责任感吧。这份沉甸甸的责任让她浑身莫名温暖了起来。

少女柔软的手，仿佛成了她唯一的眼睛，小心翼翼地接近莉莉卡的脸颊。

莉莉卡本担心自己会下意识地避开少女的手，毕竟，就算是那两位姐姐，也鲜少有机会这样触碰自己。但出乎意料地，身体居然平静地接受了。

莉莉卡清楚地感受到少女的手，那双手像花儿一般展开——

乱糟糟的头发、稚气未脱的脸颊、圆润而单薄的肩膀……

少女用心灵的眼睛描摹出莉莉卡的模样。

“我从未遇见过像小姐这样的人。”少女用力握住莉莉卡的手，非常高兴地说，

“小姐，你是好人，好人会得到幸福的。”

“哎呀，就算你这么说……搞不好是最后一次见面哦。”

“不，我有预感，以后会再碰到小姐的。”

少女的脸上现出了微笑。

尽管知道少女看不见，莉莉卡还是用浅浅的笑容回应了她。

天色渐晚，莉莉卡目送着少女渐行渐远。忽然觉得自己刚才有些忘乎所以了。莉莉卡一本正经地想到——或许是自见到少女的那一刻起，就一直被少女的那声“姐姐”牵动着思绪。

“果然是不甘心当妹妹了么……”

对对。

就是这样的。

莉莉卡·普莉兹姆利巴，有了想大闹一场的冲动。

第二章 在油菜花的花丛中

“音乐太死沉了。”

“因为是晚上啦。”

“要去寻找更现实的无之音。”

“啊，姐姐也真是的，又讲莫名其妙的话。”

“比起这个——”梅露兰一下子跳到二人中间，用不怀好意的眼神打量着莉莉卡。

“白天的时候，莉莉卡一个人溜出去了吧？”

“意外吧——”莉莉卡装傻般地拖长了尾音，“偶尔还是想一个人出去嘛。”

“真是的，会担心的呀。”

“嘛，只是走到大榉树下面而已。我在想，往那榉树枝干上挂个秋千怎么样？”

“莉莉卡很喜欢油菜花呢。”露娜萨忽然这样说。

“对对。一有机会就往花田跑呢。而且，经过那里的时候，总是心不在焉的。”

“呜……”

“没有责备莉莉卡的意思啦。”

“对对。不是责备哦。倒不如说那里的气氛很适合莉莉卡呢。”

“气氛……适合？”

“嗯~莉莉卡一个人的话，出现在花田里一点都不奇怪。而且，在那边练习也影响不到其他人，所以怎样都没有问题的嘛。”

梅露兰莫名快乐地解释说。

仔细想来，她每天都是很快乐的样子，让莉莉卡有些羡慕。

不过，羡慕归羡慕，她心里却隐隐觉得，一直做出快乐的样子是一种负担。梅露兰从没露出过疲惫的神色，或许这就是梅露兰吧……如果继续深究下去，她会变得更加闹腾的。莉莉卡放弃了思考，与其在洋馆里琢磨姐姐的心思，不如到花田里去寻找新的灵感。

内心生出这样的想法，却给莉莉卡平添了几分忧愁。

两位姐姐平日里就很闹腾，梅露兰总说“三个女人赛过一窝鸭子”，这话形容她们再贴切不过了。假如因某些琐事吵了起来，最后大多会发展成比较噪音大小的局面。通常是谁的声音最吵谁就赢了，这种比赛对莉莉卡来说一点优势都没有。

是因为比不过姐姐，才当了妹妹吗？

不，没这种道理的。

从最初的一开始，姐姐就是姐姐，妹妹就是妹妹……

“油菜花不够热闹呢。”

“诶，什么？”

“不过，莉莉卡的话，或许能写出来哦。”

“姐姐……”

听到露娜萨说的话，梅露兰一反常态地退到一旁，只留莉莉卡一个人愣在原地。

“不过去看看吗，莉莉卡？”

晴朗的夜空，金黄的油菜花田，凉风习习……露娜萨平静地说着，莉莉卡感觉自己恍若身在梦中一样。姐姐的声音渐行渐远了。

莉莉卡的心怦怦直跳着，踏上被月光笼罩的原野。

她仔细琢磨着，白天的事有没有被姐姐看到呢？或许那时姐姐们就藏在某个地方悄悄地注视着自己。一想到姐姐有可能知道自己做的事，莉莉卡就怎样都冷静不下来。明明不是很特别的事，自己也没做错什么，可就是唯独不想被姐姐知道。

“知道了也没关系嘛。”

环境太过安静，莉莉卡丝毫没有弹奏的想法，只百无聊赖地盯着榉树看。枝干下没有秋千，果然还是觉得少了什么。她思索了一会儿，忽然纵身一跃，轻盈柔软的身体稳稳地挂在了粗壮的枝桠上。莉莉卡尽情舒展着身体，像只猫似的前后晃荡起来。

“呼噜——呼噜——”

夜风吹拂着发丝，风吹乱发迷了眼睛，她索性闭上双眼，用心灵去感受世界……

什么都看不见，却感觉什么都“看”得见。这大概是少女眼中的世界吧。

少女是能看到自己的——莉莉卡心想。

积压心中的情绪诞生了无法排遣的思念，万千思念联系着幻想，思念爆发之时，出现的就是喧嚣。那份喧嚣独立出来而变成了骚灵。骚灵存在的理由，自己存在的理由，是为了将那些难以言说的情绪重新传递给人类吧……

既然如此，自己为什么不能像姐姐们一样，用音乐唤起情感的起伏呢？

莉莉卡默默想着，闭起眼睛，却清晰地看到油菜花轻轻摇曳的模样。花田中央，一名少女在田间驻足，那个人——远远地注视着自己。

那是与盲眼女孩相似的眼神，但不知为何，给莉莉卡一种截然不同的感受。

尽管同样是年轻少女，但此刻正注视着自己的少女的眼神中，似乎夹带着些许异乎寻常的情绪。莉莉卡从那眼神中读到了不加掩饰的敌意。即便如此，她也不觉得害怕，只是睁开双眼，毫无畏惧地对视过去。

站在那里的，却是名与盲眼女孩有几分相像的少女。

会是她吗？不，也许是她的姐姐。

莉莉卡从枝桠上跳下，警惕地打量着对方。尽管面容相像，细看起来却很憔悴。那样疲惫的神情不该出现在这个年纪的少女身上才对……少女直直盯着莉莉卡看，却没有因为看到骚灵而紧张得不知所措。然而，她没有要靠近交流的意思。这让莉莉卡有些恼火。

那种讨厌的眼神……

经常跟随姐姐表演，莉莉卡当然知道，莫名其妙被人讨厌其实是很常见的事。可她心里不愿接受这种事情。因为这种事实在太奇怪了。毫无缘由地去讨厌一个陌生人，这不是很奇怪的事吗？她越想越生气。

真想做些什么……

莉莉卡一声不吭地做好了进攻的准备。就在这时——

“莉莉卡，在这里呀——”

被突然出现的梅露兰打乱了阵脚。

等她重新摆好架势，讨厌的少女已经消失不见了。

“啊，真是的，姐姐！”

没能将坏情绪发泄出来的莉莉卡，心情更加郁闷了。她自然而然地将这一切统统怪罪到了姐姐身上。“假如姐姐没跑出来的话，我一定能叫她好看的。”

“欸——真意外。”

梅露兰却浑然不觉，满脸意外的表情，晃着腿坐在半空，居高临下地俯视着莉莉卡。

“莉莉卡，到底怎么了？通常不会这样的。”

“就是搞不懂呀……我好像被人讨厌了。”

“说不定是误会呢。”

“跑到这里来，又一直盯着我看。怎么想都是专程过来的。就算不是，我也想不出究竟发生了什么。况且，那样的眼神很叫人为难呀。这世上有什么事不能好好沟通解决呢？”

“莉莉卡，刚才没想跟人家沟通吧？”

“呃，这个嘛……”

莉莉卡若无其事地移开了视线。

“但是呀，明明可以直接对话，最后却什么都没做。那个人还真是胆怯呐……”

“也不能说胆怯吧？肯定只是一个心灵坦诚但性格内向的人呗。再说，能做到若无其事跟骚灵说话的人类，本来就不多嘛。”

“就连姐姐也向着她说话……”

“那是当然的。假如没拦住你，那场面说不定会更难收场呢。”

“姐姐到头来不还是什么都没做。”

“因为没有特别的理由。话说回来，莉莉卡为什么要生气？”

月亮的光线洒在花田里。

平日里热闹非凡的梅露兰，这时却像个货真价实的姐姐，试图走进莉莉卡的内心。在梅露兰锲而不舍的“骚扰”下，莉莉卡终于坦白了白天的事情。出乎意料的是，梅露兰专心致志地听完了。

“非常相像的人，却给人截然不同的感受，这真奇怪。”

“因为，姐姐的眼睛就是妹妹的眼睛。”

冷不防听到露娜萨的声音，莉莉卡被吓得浑身一激灵。想来，从一开始，露娜萨估计就藏在某个地方默默看着自己。

“不要深究人类的事比较好哦。”

露娜萨留下这句话，头也不回地离开了。

梅露兰朝莉莉卡眨了眨眼睛。

“既然大姐这么说了，莉莉卡稍微‘收敛’一点比较好哦。”

月光斜斜地照在草地上。

不知为何，盲眼少女那对浅葱色的眼睛，仍挥之不去地出现在莉莉卡脑海中。

第三章 看得见的姐姐

“第二次的风葬”，曲终。

人们聚集在樱花之下，然后开始喧闹。按理说，已经演奏过的曲子，不该大受欢迎才是。然而，观众的反应却远超三姐妹的预料。“第二次的风葬”，那是为花之异变的“幽灵”献上的曲子。可如今，听众只是寻常人类。就算身在花田，莉莉卡也有些打不起精神。

三人啪哒落到舞台地面，人群同时爆发出经久不息的掌声。很快，掌声像阵风般远去了，连带着人类的喧闹声一起安静下来。整个花田恢复了往日的宁静。

莉莉卡的精神突然松垮下来。的确，演奏的时候很喧闹，喧闹时才能体会到存在的感觉。但，与去年的情形是不一样的。还有——

“让活生生的人类听这样的曲子没问题吗？”

莉莉卡·普莉兹姆利巴第一次开始思考这些事。此时，距离她与盲眼少女的见面已经过去了一个月。自那以后，她遵从姐姐的指示，减少了外出游荡的次数。然而，心里边偶尔会想起人类的事。

她对人类没有太好的印象。

比如说，就像现在这样，人类当中的“音乐评论家”与姐姐反复讨论着什么。所谓评论家，他们总是表现得高高在上，神情严肃，仿佛不这么做就没法评价似的。他们也的确不允许普通人来评价。莉莉卡只当人类是乐于互相打压的生物。然而，单纯谈论音乐的话，莉莉卡认为，不理解音乐的人也并非不能欣赏音乐。不懂音乐的人同样可以被音乐触动。他们能用自己的方式评论音乐。

莉莉卡唯独不喜欢心胸狭隘的人。

或许不是不喜欢，只是感觉合不来吧。但既然合不来，就没有任何理由让她继续留在这里。虽说观众看起来还没尽兴，但莉莉卡忍不住从舞台边缘溜走了。从一开始，她就对人类的赏花大会没有一丝一毫的兴趣。闷闷不乐地离开了人群，一如既往地，这次也没人注意到她。

台上表演的时候就是这样，因为身材矮小，总是被观众忽略在角落里。

当然，莉莉卡认为这没什么大不了的。自己表演的是音乐，又不是为了让听众“看”见，所以没有关系。相比之下，为了舞台效果而去迎合观众的两位姐姐，让莉莉卡愈发不自在了。

这是无可奈何的事——况且姐姐们也乐在其中。不，有时连自己都乐在其中吧。

花开得非常鲜艳，莉莉卡在花田里转着圈，就像淹没在万花丛中。向日葵很大。莉莉卡分不清自己在逃避什么，只觉得周遭有一股令人沉默的力量。

她见到那个本不该再见的少女。

盲眼少女与她的姐姐，像离群的鸟儿，在花田边缘徘徊。

看得见的姐姐与看不见的妹妹，姐姐眼里带着阴霾。妹妹却睁着大大的眼睛，那双眼眸令人怀疑究竟是不是属于盲人的，在阳光照耀下，就像刚刚洗濯一新般地闪闪发亮。那是一名天真无邪的少女。

远方传来悠扬的琴声。

就算没有莉莉卡，姐姐们也能轻松地将演出进行到底，这是在预料之中的。莉莉卡出神地望着那对姐妹，一不小心与妹妹的视线对上了。妹妹看不见东西，莉莉卡却清晰地感受到了视线。妹妹似乎也察觉到她的目光，微微侧过了头。

“音乐家……”妹妹柔声低语。

姐姐循声望了过来，目光落到莉莉卡身上。

姐姐脸上流露出复杂的神情。

“你就是小汐的朋友吗？”

“怎么说呢？”

莉莉卡不知如何回答是好了。

“是朋友呀，姐姐。”名叫汐的少女应道。

汐对于姐姐迟钝的反应，一点不感到奇怪。

“音乐家小姐是很厉害的人。”

“我叫透。”姐姐淡淡地报上名字。然而，她一脸厌恶的表情。

莉莉卡不想掺和姐妹的事了。

她虽然好奇汐是怎样认识世界的，但透的态度让她不得不保持距离。临行前，莉莉卡问道“汐是生来就看不见吗？”

得到了肯定的回答。

莉莉卡恍若梦醒一样，朝激荡着音乐的花之舞台跑去。四周都是花，因为是花田吧。然而，莉莉卡心里仍萦绕着那对姐妹的身影，她想，或许汐与透的关系没有想象中那么好。一想到这儿，就像是自己干下了什么天大的坏事似的，她的心跳陡然间加剧了。

不，跟自己没有关系。与人类接触是僭越本分的事，但是——

她们为什么会在那里？

……

“姐姐？”

汐仰头望着姐姐。姐姐沉浸在幽美的琴声里，她多么希望自己能在舞台下聆听音乐啊，哪怕只是静静地站在那里也好。可是，她没法放下盲眼的妹妹不管。

如果松开手，也不知汐一个人会走到哪里去。

倘若带着妹妹过去，恐怕会遭遇不幸的事。

这一切都是因为，妹妹有一双心灵的眼睛，妹妹“看”到的世界是独属于自己的世界。所以，透不愿意让汐与莉莉卡接触。换句话说——在汐的世界里，其实是不存在妖怪一说的。汐所“见”到的莉莉卡不过是个平凡的人类音乐家。透也当然知道，莉莉卡是无害的。可是……

幻想乡充满了危险。

不仅是妖怪带来的危险，还有人类引发的不幸。后者比前者要可怕得多。

“我们走吧。”

透的内心被无穷无尽的感伤填满，是为盲眼妹妹的命运而感到怜悯吗？她又想，最初是自己发誓要照顾妹妹，绝对不让现世的任何事物伤害到她。现在却觉得，既然今日如此，干脆把她杀死算了。

然而，汐却机缘巧合地见到了那位骚灵乐手。也不知乐手对她谈了些什么，汐对屋子外的世界产生了前所未有的好奇心。倒不如说，汐被乐手送回村落这件事就充满了古怪。透讨厌她。

与其说讨厌莉莉卡，倒不如说讨厌无能为力的自己。

只有妖怪的威胁也就罢了，如果是那样，透也觉得眼前的困境无所谓。不久的将来，汐会和众人一样走过人生之路。当然，摆在汐面前的会是一段漫长且未知的道路。不过，那时还有自己陪在她身边。可是……

“透，回家吧。”

汐好似体会到姐姐的心思，感到姐姐有些不同寻常。于是，用力捏了捏姐姐的手，脸颊微微红了。

“是吗，那就回去吧。”透擦了擦眼睛，汐点点头。

让姐姐牵着手，默默地走了。

吹拂到脸上的春风带着清爽的气息。

每天都是风和日丽的天气。

第四章 暮春

油菜花已经凋谢了。枯黄的花瓣零散飘落到田埂上，花杆被风吹得摇摇晃晃的。

孤零零的榉树上，如今已安好了秋千。莉莉卡百无聊赖地打着秋千。尽管对枯萎的花田并没有太大的兴趣，但她没有起身离开的迹象，只是专心致志地继续坐着。眼见到花枯萎了，好像情不自禁地失落起来，可若是承认失落，便觉得自己失败了一样。莉莉卡一副不服输的架势，与花田暗暗较量着。而这一切，都被梅露兰看在眼里。

“意料之中，莉莉卡——果然是放心不下呢。”

“欸，姐姐？”

说着，莉莉卡从秋千上跳了下来。

“上次跑回来，嘴里说‘不想跟人类打交道了’，身体不还是老老实实待在这边嘛。”

“呜……”

“啊，安心安心~这次不是按照姐姐的命令行事啦。不过这阵子的莉莉卡总是怪怪的……”

听了这话，莉莉卡昂起头，目光对准了梅露兰。

“真是的，哪里有什么怪怪的呀。”

“……虽然说不出缘由，但总觉得你怪怪的呗。”

莉莉卡意识到自己确实心不在焉，于是没再反驳，算是默认了姐姐的说法。她心里不禁暗自思忖到：或许自己的神态一直被姐姐看在眼里。

“不好奇吗？”梅露兰突然问道。

“很好奇嘛，但是，光好奇又没有用处……”

“其实，我有去打听消息唷。”

“姐姐？”

“别让大姐知道哦。大姐的意思，是叫我们好好练习嘛。嗯，而且要少管闲事，尤其还是人类那边的……所以呀，我只是在训练途中，‘机缘巧合’之下得到了一些消息呢。”

莉莉卡知道梅露兰是在卖关子，却故意表现出不在意的模样。

“再怎么样也只是两个人类而已。”

“莉莉卡真的这样想吗？嗯……不如说，正因为是人类，才诞生出那样的故事哦。”

梅露兰讲起人类少女的故事——

……

透曾有过幸福的人生。

她不奢求太多。人里的生活已经让她满足。每天过着平凡的日子，感觉就像身在水中的鱼儿一般。所以，她不觉得自己会度过命途多舛的一生，也不曾想象过，鱼眼中“水面”以外的世界究竟是什么模样。然而，就在那个时候，母亲怀上了妹妹。

妹妹尚未出生。透想成为一名好姐姐。

那时，所有人都觉得，妹妹一定会让生活变得更加多姿多彩。这是显而易见的事，家人们、朋友们都无比期待着妹妹的降生。以至于耀眼的透渐渐成了陪衬。当然，透其实也乐在其中。只是，谁都没有料到，妹妹为这个家庭带来的，似乎真的只有不幸而已。

是从何时起发觉的呢？

妹妹那双美丽的眼睛，竟看不到任何东西。

“多么不幸的孩子。”

即便不幸，也一定要让妹妹走上正常的人生道路——身为姐姐，透如此发誓。

那是一个漫长的冬天。

身强体壮的父亲，却在冬天倒下了。一开始只是感冒而已，他平时不怎么感冒，全家人都没太在意，结果不知怎么突然加重了。村里的医生说……说是肺炎。“肺炎杀不死人。”然而，父亲撑了一个多月，最终还是没能挺过去。

没过多久便到了春天，油菜花盛开了。所有人一如既往地赏花，赞美难得的好天气。

大家都像忘记了一样。

在幻想乡，生死是寻常事，死亡如同花开花落。没有人记得死人的事情。

透非常伤心，但还是对汐说——父亲只是出远门了而已。

或许是透自己不愿接受吧。有生以来第一次面对亲人的死亡，与其说悲伤，更多的是不知所措。仿佛一瞬间，整个世界忽然变得沉重、暗淡起来。好像一切就这么没头没尾地结束了。自那以后，每到油菜花盛开的季节，那些金黄色的花儿总会肆无忌惮地刺激透的记忆。只剩下淡淡的空虚。

她唯独不想让汐知道真相。

为汐打造一个真正的“乐园”，这是她唯一能为妹妹做的事。

然而，不久之后，母亲也离开了。

夏末，暴雨接连下了几天，洪水冲垮了木桥，也带走了母亲。

那是命运使然吗？注定孤立无援吗？

暴雨如注，透紧紧抱着汐。汐虽然看不见，但也能感受到姐姐的不安。

透仍记得自己留下的誓言，她只当往后的人生，都是为守护妹妹而存在的。

至少那时，她是这样想的。

……

夜色渐浓。

“梅露兰。”

“诶诶，怎么了，一本正经的样子？”

“你很不擅长讲悲伤故事。”

“那是当然的，不过，感觉还是怪怪的……”

两人彼此对望着。

“难以释怀呢。”莉莉卡说，“嗯，就用‘那个’吧。”

“大姐不在，效果不一定好哦。况且，故事还没结束的样子。”

“姐姐，今晚就陪陪我吧。”

“仅限今晚哦……渐强和渐弱的地方要控制好——”

孤独的曲调充溢着花田。因为花凋谢了，夜空不再有任何杂音。

不知何时，远处传来小提琴的旋律，与她们的演奏遥相呼应。

花总是会凋谢的。

第五章 妹妹与姐姐

莉莉卡曾有过一段既是妹妹、又是姐姐的生活。

“我们是诞生于思念的幽灵。”

那是在不知多久以前的过去。一位名叫蕾拉·普莉兹姆利巴的少女，怀揣着对三位姐姐的思念，用不可思议的魔法，拼尽全力，创造出了有着姐姐们身型的骚灵。在那之后的漫长岁月里，骚灵与少女在洋馆里共同生活着。

直到蕾拉逝世的那天。

蕾拉·普莉兹姆利巴作为人类，普通地用尽了寿命。然而，被她创造出的普莉兹姆利巴的骚灵却并没有消失。

渐渐地，骚灵们学会了演奏乐器，在蕾拉留下的宅邸里吵闹地生活着。

莉莉卡慢慢回忆起来，过去与人类“妹妹”的生活，已经遥远得仿佛一场幻梦。

实际上，她们不能算是蕾拉真正的姐姐，只是回应了少女的思念，从而得以存在的幻影。结果，少女离世后，她们又好像成为了真正意义上的骚灵。骚灵不喧闹的话，说不定就会消失。不过，莉莉卡很少去思考骚灵存在的意义。

思考这种事是毫无意义的。因为骚灵只是自然地存在着。

但，既然没有消失，就说明骚灵有存在的理由。为什么而存在？莉莉卡一面这样想，一面将残留的思念谱写成曲……她奏响幻想之音，与姐姐们共同演奏镇魂之曲。热爱音乐的人类为此驻足。骚灵存在的理由，也许是为了将“万物都有灵魂”这件事，告诉那些迟钝的人类……

可如今，花凋谢了。

莉莉卡躺在草坪中央，全神贯注地聆听晚风的声音。刚才回想起蕾拉的往事，一种难以言喻的悲哀紧紧地攫住了莉莉卡的心。

她好不容易重新打起精神来。马上取出乐器，奏响心中的旋律。

结果是一团乱麻。

那纯粹是噪音而已。不过，莉莉卡没有停止演奏。音乐是骚灵的生命。噪音也是音乐的一种，所谓音乐就是各种声音的组合……此刻，莉莉卡只想用声音将自己对蕾拉的思念顺利传达出来……

看到莉莉卡怔怔地沉浸在噪音里，露娜萨从中听出了寂寞，于是悄悄走过去。

“是随心而发的音乐唷。”

“哎呀，姐姐。”

“从一开始就听见了哦。”

“我在想事情……”

“嗯，听都能听出来啦。”

两人慢悠悠地走到莉莉卡心爱的榉树旁边。

沉默无言，莉莉卡不敢告诉露娜萨，自己刚刚在想蕾拉的事。因为姐姐们肯定也曾有过寂寞的时光，只是不会轻易表露出来。比起莉莉卡，姐姐们经历的事情更多，倘若莉莉卡承认了这份寂寞，未免显得太任性了些。

然而，妹妹的想法瞒不过姐姐。

“莉莉卡，最近有些太独立了，不要紧吗？”

“是吗？我不想什么事都依赖姐姐。”

“有时一个人前进比较好，有时也可以跟姐姐商量。而且，梅露兰也很在意。莉莉卡不要憋在心里边比较好哦。”

露娜萨以姐姐的方式轻松应对着莉莉卡。莉莉卡也很快放松下来。姐妹关系是复杂的，稍有差池，两个人之间就会产生难以愈合的伤痕，使得坚固的友情转眼间变得支离破碎。所以……

“‘与其说蕾拉，莉莉卡更在意的好像是透与汐的事。’梅露兰是这样对我说的哦。”

“就是觉得……难以释怀吧。”

“嗯，因为故事没有讲完。”

“但感觉就算讲完了，也跟我们没有关系。”

“莉莉卡，不要这样想哦。”

露娜萨凝望着秋千。秋千轻轻晃荡着，树下满是被风吹落的叶片。

“直觉灵敏的汐，是凭借对姐姐的思念，才能在黑暗中找到方向。”

“思念什么的，这……不可能吧。她又不是妖怪……”

“莉莉卡——”

普莉兹姆利巴的骚灵是从思念与幻想中诞生的。

弱小的人类能够通过思念创造出不可思议的事物。

同样的，人类也会因复杂的思念做出后悔终生的抉择。

“所以，莉莉卡的话，按自己的想法去做就好咯。难得的好演出，如果戛然而止，感觉兴奋度都会掉下去。”

莉莉卡有些困惑地笑着看姐姐：

“我以为姐姐会大发雷霆呢。”

“会的哦。要是莉莉卡瞒着不说，或者因此受伤了，我肯定是会生气的。”

露娜萨一本正经地盯着莉莉卡看。

“啊~姐姐，多笑一笑啦，笑起来更可爱。”

莉莉卡终于下定了决心。

……

……

透有些厌倦了。

这般不幸的人生。

她的人生足够不幸了。明明是少女的年龄，却被认为是突然长大成人了一般。若是以前，她或许会为此感到骄傲。可如今，只觉得厌烦。她是被迫长大的，如果不快点长大，就没有能力去保护妹妹。

透能忍受。不知为什么，到这里还好，透认为自己能够接受。

可是，所谓的“不幸”不是由自己说明的。不知为何，不幸者无法口述自己的不幸。世间所谓的“不幸”都是由旁观者讲述的。

透还有汐陪在身边。她觉得，至少妹妹没有离自己而去，这就足够了。

各式各样的不幸都是暂时的——只要这样想，照顾妹妹的生活也能让她精神抖擞。

然而……

“那孩子，看不见东西呢。”

“但是，听说直觉很灵敏，堪比妖怪呢。”

“她能察觉到的。”

父母离世后，针对汐的流言蜚语逐渐蔓延开来。就算透一心想保护汐，也显得心有余而力不足。甚至有好几次，她想对着街上的人群大声叫喊，但这样做只会让自己表现得更加不幸。被认为是不幸的人，无论做什么事，都仿佛会带来不幸似的。

即便透努力摆出无所谓的样子，人们还是会不断地提起“汐”。

那个闭门不出的，“带来不幸的妹妹”。

或许真的如他们所说……可那又如何呢？

汐是自己的妹妹。自己是汐的姐姐。这是命中注定的事。

只是，透有些厌倦了。

这般不幸的人生……

或许可以结束的……

……

第六章 花之安魂曲

在夜幕降临之前，铃兰反射起夕阳的光芒。

摇曳的铃兰被残阳映照得一片通红。

光彩夺目，但光照并不强烈。不过，直直蔓延到远处的铃兰草原，看起来仿佛货真价实的大海。这一定是幻觉所致——莉莉卡心想。铃兰散发着令人感到温馨的气味，那是一种令人依恋的气味。来到这里的人，会不自觉地被铃兰所吸引，久久不愿离开，直到死亡降临。

美丽、迷人的毒药。

越美丽的事物，越容易使人耽溺其中。这是一片不为人知的草原。与其说不为人知，倒不如说是被刻意遗忘的角落。因为在这美丽的草原上，曾发生过无数悲伤的故事——无名的婴儿被丢弃在铃兰丛中。有这样黑暗的过去，人类便不愿接近此地。渐渐地，连妖怪也不来这里活动了。

莉莉卡遵从内心的意愿，不知不觉走到了无名之丘。

她漫无目的地走着。铃兰毒气不会对她造成影响，残留在花丛中的思念是绝佳的素材。不过，广袤的天空就要被夜色侵染了。莉莉卡不愿在铃兰当中酣然入睡，便沿来时的小路往回走。走着走着，不由得闭上双眼，对周遭环境的感知蓦地敏锐起来。

这里是花的世界。

满目花朵，或者说，满目幽灵。

花丛中似乎藏着微弱的气息。

但……自己究竟是如何“见”到的呢？眼睛无法看见，难道是梦见的吗？只不过，有人在花丛里。既然如此，就没法坐视不管。

莉莉卡犹豫着悄悄走过去，用手拨开花丛——

少女安静地躺在铃兰丛中。

“怎么是你？”

因为太意外了。以至于让莉莉卡头晕目眩，垂下了视线。

“你可不能待在这里呀，得赶紧离开才行……”

可是……莉莉卡一反常态，变得沉默寡语了。少女圆睁着眼睛，整个人却像睡着了一般。那双眼睛没能倒映出任何事物，是因为少女本来就看不见吧。尽管呼吸很慢，但看起来是能够挽回的。

“真是的，你姐姐跑去哪里了？”

“啊，果然是你，音乐家小姐。”

听到莉莉卡的声音，汐的脸上露出了惊喜的神色。“我刚梦‘见’了小姐，没想到真的在这里‘见’到了。我与小姐真有缘分呢。”

“总之先离开这里吧。”

刚才，汐回避了莉莉卡的问题，这让莉莉卡更加认为是另有隐情了。不过，她满脑子只想着赶紧把汐带出去。这时她才发现，汐已经完全动不了了。

“小姐，就算这么说……小姐也该自己出去。我这样子，是走不了路的。”

“真是的，你姐姐肯定在附近。她不可能放着你不管的，她在哪里？”

“阿透不在的。我是一个人过来的。”

深邃的夜空隐约有星辰闪烁，月光温柔地洒在铃兰上。

她是如何过来的呢？莉莉卡想不通，很快她又回想起来，汐有着一双心灵的眼睛。莫非是她的心灵将她指引到了草原吗？也许来这里的路上，她确实是能够看“见”的。

莉莉卡席地坐了下来。

“我的眼睛能看到‘真实’。”汐喃喃自语道，“盲人说‘看’到东西，任何人听了都觉得奇怪吧。但我真的能看见，不知是怎么回事……”

“汐眼里的世界与我们看见的世界大概是不一样的吧。”

“嗯，也许是这样。但我看到山里有这样一片花的世界，就怎样也坐不住了……”

说着，一滴泪珠，顺着少女的脸颊流了下来。

失明的眼睛也会流泪，盲人也是会哭泣的——莉莉卡感到不可思议。

少女又一次肯定地说：

“清楚地能看见。”

“你不想离开了吗？”

“小姐，我想留在这里。这样，阿透就能从漫长的不幸中解放了。”

“不是这样的！”莉莉卡回应道。尽管说出的仅仅是短短的一句话，但其中蕴含的感情却是沉重而真挚的。

“小姐是个善良的人。”一无所知的少女伸出了手，说道，“但是，再留在这里的话，小姐会被毒气伤害的。”

“我是莉莉卡。莉莉卡·普莉兹姆利巴。”

“普莉兹姆利巴？是阿透喜欢的那个乐团。”

“对的，是我们。我们是骚灵——”

莉莉卡把手搭在少女的肩上。此刻她已经明白了，村落里那位名叫透的少女，在各种压力之下，究竟为自己失明的妹妹构建了一个怎样的“乐园”。然而现在，莉莉卡不得不将美好的“乐园”毁掉。这么做的原因，都是为了让眼前的少女继续活下去。

“反正，对你们来说，幻想乡是个比较危险的地方吧……”

莉莉卡隐约看到了蕾拉·普莉兹姆利巴的身影，她严肃而认真地讲述着，仿佛在追逐一个遥远的梦似的。然后莉莉卡又笑着说：“同时是充满思念与幻想的地方。”

“……思念，幻想？”

“嗯，其实可以说，我是从妹妹的思念中诞生的骚灵啦。”

“啊啊，怪不得。”

“诶，怪不得什么？”

莉莉卡被汐突如其来的话语吓了一跳。

“莉莉卡身上有股姐姐的味道。”

“嗯……”

是当过一段时间的姐姐啦——莉莉卡解释说。刚才的自己，确实以“姐姐”的身份来思考的。露娜萨与梅露兰平日里对待自己就是这幅样子。所以，她们身上也一定有着令莉莉卡安心的气味，也就是——

幸福的味道。

这时，树丛间传出了刺穿夜幕的小号声。莉莉卡连忙用键盘回应。

“姐姐，这里呀！”

莉莉卡对着号声的方向叫喊起来，连她自己也觉得意外。这时竟能轻松地去依赖姐姐们了。乐声一刻没有停止，组合成一段清澈的旋律，这正是莉莉卡所写下的安魂曲的旋律。梅露兰、露娜萨从山丘的另一侧走了过来。跟在她们身后的，毫无疑问，是满脸焦急的透。

如果不解释清楚，过于强烈的思念没准会引起误会，让人做出不可挽回的事情。

莉莉卡已清晰地认识到了这点。然而，带着透赶过来的两位姐姐却什么都没过问，好像只是演奏着音乐，就仿佛快活起来似的。莉莉卡整个人都容光焕发了，她深吸一口气，感觉胸腔里满是铃兰的气息。

山丘上开满了铃兰。

普莉兹姆利巴的三人尽情地演奏，为铃兰草原献上花之安魂曲。

尾声 花如幻想一般

“喔哦，好高好高，美极了！大姐，莉莉卡，红叶就跟火烧云一样。”

秋千越荡越高，梅露兰的身体轻盈地仿佛漂浮在半空似的。

“啊——姐姐真过分，让我也荡一次嘛！”

站在一旁的莉莉卡，虽心有不满，却还是为姐姐推起了秋千。露娜萨靠在榉树上，或许是被红叶迷了双眼，出神地拨弄着脚边散落的几片落叶。

河畔芦苇染上了淡淡的金色。

已经是秋天的季节。

“好啦好啦，给莉莉卡荡吧。”梅露兰说着从秋千上跳下来。

莉莉卡一副不服输的架势，直接站上踏板，仿佛要飞进远方的景色当中。

每天的生活快乐而充实。当然，也很吵闹。这是汐从自己身上“见”到的世界——也就是被人们认为是“幸福”的世界。从很久以前开始，三姐妹就过着这样的生活。或许曾有过争执，也有过难以互相理解的时刻。因为骚灵是迷惘的。不过，失去蕾拉·普莉兹姆利巴的三人，总算在幻想乡中找到了存在的理由。

音乐、赞歌、安魂曲……

凉风送爽，既然能够这么闲适地欣赏音乐的话，一直演奏下去也没什么不好吧。

演奏是为了喧闹，喧闹时才能确实体会到存在的感觉。演奏的时候，花朵总是随音乐翩翩起舞。那是花朵，是妖精，也是幽灵。莉莉卡为它们献上了安魂之曲。

这样一来，所有的阴霾都会烟消云散。

莉莉卡荡到高处，远远地看到那两个人影。她心头一紧。

那天，汐被护送到了永远亭。那时她已经陷入了昏迷。不过，据医生说，眼疾是有可能被治好的。

可是，从小就看不见的盲人，该如何认识这个世界呢？莉莉卡沉浸地想着，漫山的红叶刺到了她的眼睛。她想到——盲人复明的那一瞬间，或许就像现在这样光彩夺目吧。

这时，汐也远远地看到了三人，以及远方如梦似幻的红叶之海。

乱糟糟的头发、稚气未脱的脸颊、圆润而单薄的肩膀……

红叶的颜色，就跟莉莉卡的衣服一样——汐一眼就认出了莉莉卡。

她欢呼雀跃地跑起来。三姐妹奏响了花之曲。

美丽的曲声回旋在幻想乡上空，经久不息。`,excerpt:`第一章 废弃洋馆的妹妹 身为妹妹，被姐姐宠爱是理所应当的事。 身为姐姐，宠爱妹妹是不可推卸的责任。 无论做出什么事，都能够被姐姐原谅。 无论遇到什么事，都可以摆出有恃无恐的样子。 性格上的顽固与任性，正是被姐姐宠爱的证明。 正因如此，妹妹总是比姐姐更耀眼。 即便妹妹再耀眼，姐姐也不该心生嫉妒。 因为是姐妹，仅此而已。 只不过…… ——在这栋洋馆以外的地方，在`,wordCount:15285,readingMinutes:30,externalVideo:!1,images:[]},{id:`sister-08`,edition:`sister`,order:8,rank:`第七棒`,ordinal:`7`,time:`7:00`,group:`main`,proxy:!1,kind:`art`,type:`动画手书`,creators:[{name:`@XD_R`,url:`https://space.bilibili.com/3546373045619210?spm_id_from=333.788.upinfo.head.click`}],links:[{label:`动画手书`,url:`https://www.bilibili.com/video/BV1but66iE1S/?spm_id_from=333.1035.list.card_archive.click&vd_source=a870b32ee0c8f384b6a24eeb81d1cf56`}],title:`きゅびびびびずむ`,note:null,content:null,excerpt:``,wordCount:0,readingMinutes:0,externalVideo:!0,images:[{src:`media/sister/sister-08-01.webp`,thumb:`media/sister/sister-08-01-thumb.webp`,width:1062,height:593,thumbWidth:760,thumbHeight:424,aspectRatio:1.7909,blurDataURL:`data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAAAwBACdASoYAA0APwForE6rJaQiMAgBYCAJZQAAauKyHTM40hk6qFMEOQAA/t4pRS9g97IY1nWof5n/GveKLx6V5JvC4xqCnsgAAA==`,alt:`きゅびびびびずむ，第七棒，创作者 @XD_R`}]},{id:`sister-09`,edition:`sister`,order:9,rank:`第八棒`,ordinal:`8`,time:`8:00`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@上常_麓华`,url:`https://space.bilibili.com/487280618?spm_id_from=333.1369.opus.module_author_avatar.click`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1244743372086706177?spm_id_from=333.1035.0.0`}],title:`九十九八桥`,note:`八桥：再陪我弹一会琴嘛~
弁弁：♡♡♡♡♡ （真拿你没办法）`,content:null,excerpt:`八桥：再陪我弹一会琴嘛~ 弁弁：♡♡♡♡♡ （真拿你没办法）`,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/sister/sister-09-01.webp`,thumb:`media/sister/sister-09-01-thumb.webp`,width:1959,height:2422,thumbWidth:760,thumbHeight:940,aspectRatio:.8088,blurDataURL:`data:image/webp;base64,UklGRqgAAABXRUJQVlA4IJwAAAAwBgCdASoTABgAPv1uqk6rJqOiMBgMAWAfiWIAsR7aQdn/lrILrsdJEgjZSvub4uyN8cYeY+Itx1LAAP5SazP30UGCaK/g5Ql8SPuZjfc7UTtRe/UkiL383s38ZkcWra2ASlYi/T3UneYApI7kKSvLmTPuhJjlHrSITQhQtSUilUqDifpIxFEaqrSjgmRXznH97/Az3zf4GgJMAAA=`,alt:`九十九八桥，第八棒，创作者 @上常_麓华`}]},{id:`sister-10`,edition:`sister`,order:10,rank:`第九棒`,ordinal:`9`,time:`9:00`,group:`main`,proxy:!1,kind:`text`,type:`诗歌`,creators:[{name:`@醉倒街头的伞`,url:`https://space.bilibili.com/3546838428813504?spm_id_from=333.1369.opus.module_author_avatar.click`}],links:[{label:`诗歌`,url:`https://www.bilibili.com/opus/1244758831855042581?spm_id_from=333.1035.0.0`}],title:`静止`,note:null,content:`静止

秋天的山下

一家杂货店

时光是这里

唯一的货币

你若是用金钱交易

那只会得到一杯清茶草草离去

你若是用花言巧语

第二天就睡醒在铺满落叶的山坡上

秋天的山下

妹妹看着落叶纷纷

心想那秋天的时光

也许就在这落叶之中

我问你我问你秋叶

你是因为秋的美丽而落吗

我想啊我想啊秋叶

你是记载童年回忆的邮票

秋天的山下

姐姐看着硕果累累

心想那农民的笑脸

必然是风儿点缀的画卷

我猜啊我猜啊游子

你是背着行囊离开家乡的孩子吗

我听你说啊娃娃

远方的爹娘

白了头发

泪水打湿了衣裳

秋天的山下

摩托轰鸣声离开家乡

留下姐姐湿润的眼睛

看不清背影

妹妹何时回家乡

就在这炕头记住你的模样

又是一个秋天的到来

火红变白发

满地的落叶

那是我归家的长廊`,excerpt:`静止 秋天的山下 一家杂货店 时光是这里 唯一的货币 你若是用金钱交易 那只会得到一杯清茶草草离去 你若是用花言巧语 第二天就睡醒在铺满落叶的山坡上 秋天的山下 妹妹看着落叶纷纷 心想那秋天的时光 也许就在这落叶之中 我问你我问你秋叶 你是因为秋的美丽而落吗 我想啊我想啊秋叶 你是记载童年回忆的邮票 秋天的山下 姐姐看着硕果累累 心想那农民的笑脸 必然是风儿`,wordCount:283,readingMinutes:1,externalVideo:!1,images:[]},{id:`sister-11`,edition:`sister`,order:11,rank:`第十棒`,ordinal:`10`,time:`10:00`,group:`main`,proxy:!1,kind:`art`,type:`动画MMD`,creators:[{name:`@鱼茶柚柚米`,url:`https://space.bilibili.com/3546849466125014/dynamic?spm_id_from=333.1035.list.card_avatar.click`}],links:[{label:`动画MMD`,url:`https://www.bilibili.com/video/BV1cnbH6gEis/?spm_id_from=333.1035.list.card_archive.click`}],title:null,note:`正片没做完，所以切了个切片出来交作业了）没有时间做配音，所以口型也没做）节奏也没调）
我是猪鼻，刚学blender所以忘记加辉光节点了）我就说渲染出来怎么好奇怪）`,content:null,excerpt:`正片没做完，所以切了个切片出来交作业了）没有时间做配音，所以口型也没做）节奏也没调） 我是猪鼻，刚学blender所以忘记加辉光节点了）我就说渲染出来怎么好奇怪）`,wordCount:0,readingMinutes:0,externalVideo:!0,images:[{src:`media/sister/sister-11-01.webp`,thumb:`media/sister/sister-11-01-thumb.webp`,width:1062,height:596,thumbWidth:760,thumbHeight:427,aspectRatio:1.7819,blurDataURL:`data:image/webp;base64,UklGRm4AAABXRUJQVlA4IGIAAABwBACdASoYAA0APwFysFArJySisAgBYCAJZwAAa0wCwcBDPy3ztcD4XGs0jAD+5ctAXseMRg2KmjrGvxPCu349WMjrmA6meJpYipwiLGmUIk58inERGB2nRvY+1gBXmlmAAA==`,alt:`动画MMD，第十棒，创作者 @鱼茶柚柚米`}]},{id:`sister-12`,edition:`sister`,order:12,rank:`第十一棒`,ordinal:`11`,time:`10:30`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@ること`,url:`https://space.bilibili.com/498677497/dynamic?spm_id_from=333.1035.list.card_avatar.click`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1244782026828021768?spm_id_from=333.1035.0.0`}],title:`梦月上的芙兰`,note:`一切都是梦月上的芙兰——`,content:null,excerpt:`一切都是梦月上的芙兰——`,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/sister/sister-12-01.webp`,thumb:`media/sister/sister-12-01-thumb.webp`,width:1536,height:2048,thumbWidth:735,thumbHeight:980,aspectRatio:.75,blurDataURL:`data:image/webp;base64,UklGRoIAAABXRUJQVlA4IHYAAADwBQCdASoSABgAPwFsrU8rJiQiMAgBYCAJaACxHxs6AFGL6LauMmAf5cg+U4GVPANMe8ruqnhBAAD+7UfUkl8jeHCf4Hd0iIIbObCm44+Gkw2hep8h9Nv73KN8r8m8HvjCaKXkGtBuTEoyVRIWboh9qRmlpKAA`,alt:`梦月上的芙兰，第十一棒，创作者 @ること`}]},{id:`sister-13`,edition:`sister`,order:13,rank:`第十二棒`,ordinal:`12`,time:`11:00`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@Teddy柃`,url:`https://space.bilibili.com/514128012?spm_id_from=333.1369.opus.module_author_avatar.click`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1244789783486529543?spm_id_from=333.1035.0.0`}],title:`妹妹日接力！`,note:`妹妹组可爱捏`,content:null,excerpt:`妹妹组可爱捏`,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/sister/sister-13-01.webp`,thumb:`media/sister/sister-13-01-thumb.webp`,width:2200,height:1486,thumbWidth:760,thumbHeight:514,aspectRatio:1.4805,blurDataURL:`data:image/webp;base64,UklGRpAAAABXRUJQVlA4IIQAAADwBACdASoYABAAPwFqrE6rJiQiMAgBYCAJaACdMoGv/gQ1+NbF+GysbttCeYtI9sAA/teFVAOte5G8Ksj3TbBNV4dt2LShkiY1JIgtG5he0RMf1sN7ASekq6kVW+oD+FtpDLMAZ06iUiEDcAObUGsfI2/p3YpQypJFGwelCkCN9qz3IAA=`,alt:`妹妹日接力！，第十二棒，创作者 @Teddy柃`}]},{id:`sister-14`,edition:`sister`,order:14,rank:`第十三棒`,ordinal:`13`,time:`11:30`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@诺特米Nottomi`,url:`https://space.bilibili.com/74320359?spm_id_from=333.1369.opus.module_author_avatar.click`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1244797600360562691?spm_id_from=333.1035.0.0`}],title:`是窝大德鲁伊，恋恋sama哒！！！`,note:`摸太久了，没赶出来背景TAT
窝……窝错惹，再也不当ddl战士了TAT`,content:null,excerpt:`摸太久了，没赶出来背景TAT 窝……窝错惹，再也不当ddl战士了TAT`,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/sister/sister-14-01.webp`,thumb:`media/sister/sister-14-01-thumb.webp`,width:2200,height:3113,thumbWidth:693,thumbHeight:980,aspectRatio:.7067,blurDataURL:`data:image/webp;base64,UklGRowAAABXRUJQVlA4IIAAAABQBgCdASoRABgAPwFyslGrJqSiqAqpYCAJQBOmYgX/wEP7Dfnff1JX67rTyRzeCMEFtygFCy/lMz8gAAD29UUBfvh0AElzvU6I+IVzvl0YvypjoQ2f7SRTPsUkxKB6ULXtEG9W0OYxHaDFc6yXl4P+gSPqfSUHHb5LVp6aMqwAAA==`,alt:`是窝大德鲁伊，恋恋sama哒！！！，第十三棒，创作者 @诺特米Nottomi`}]},{id:`sister-15`,edition:`sister`,order:15,rank:`第十四棒`,ordinal:`14`,time:`12:00`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@梓墨RHL`,url:`https://space.bilibili.com/27651735?spm_id_from=333.1369.opus.module_author_avatar.click`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1244805288348876808?spm_id_from=333.1035.0.0`}],title:`古明地恋`,note:`这张还会有第二部分w 姐姐日那天可以期待哦w`,content:null,excerpt:`这张还会有第二部分w 姐姐日那天可以期待哦w`,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/sister/sister-15-01.webp`,thumb:`media/sister/sister-15-01-thumb.webp`,width:1280,height:1646,thumbWidth:760,thumbHeight:977,aspectRatio:.7776,blurDataURL:`data:image/webp;base64,UklGRpwAAABXRUJQVlA4IJAAAAAQBgCdASoTABgAPwFsrU8rJiQiMAgBYCAJYgCdM0Rv/gQyLLul9tK4g+887MoC+kJxivEhv8BIzoAA/fe+O2HW8n74rN6SXT0NupxT0YRGIGjWklCH8/C1SQWR1WaNVnCVnB71FBLgb+oKZ6rQchoiBsZihWhg44tRYe9dmYdnFwP102IlUUWItDE1jBTIAAA=`,alt:`古明地恋，第十四棒，创作者 @梓墨RHL`}]},{id:`sister-16`,edition:`sister`,order:16,rank:`第十五棒`,ordinal:`15`,time:`12:30`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@魔法少女秘封小博`,url:`https://space.bilibili.com/1942762548?spm_id_from=333.1369.opus.module_author_avatar.click`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1244813173921415174?spm_id_from=333.1035.0.0`}],title:`「骚灵们从土里钻了出来」`,note:`「骚灵们从土里钻了出来」
抱着“我去我怎么画的这么烂”的想法
在水课上完成了这张作品`,content:null,excerpt:`「骚灵们从土里钻了出来」 抱着“我去我怎么画的这么烂”的想法 在水课上完成了这张作品`,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/sister/sister-16-01.webp`,thumb:`media/sister/sister-16-01-thumb.webp`,width:2200,height:1650,thumbWidth:760,thumbHeight:570,aspectRatio:1.3333,blurDataURL:`data:image/webp;base64,UklGRm4AAABXRUJQVlA4IGIAAABQBQCdASoYABIAPvVoqU6qpiOiMAwBUB6JYwC90CWJ/KoZYSwmyn2KFHS4Ehn7DrkN6AAA/ozHVCTxnjpQlfkM32PKYY2apTgDEkJiCGY1h+xXSvScfUwY0ytCkT4gJyAAAA==`,alt:`「骚灵们从土里钻了出来」，第十五棒，创作者 @魔法少女秘封小博`}]},{id:`sister-17`,edition:`sister`,order:17,rank:`第十六棒`,ordinal:`16`,time:`13:00`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@风萧萧和曦`,url:`https://space.bilibili.com/699936564?spm_id_from=333.1369.opus.module_author_avatar.click`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1244820715886084117?spm_id_from=333.1035.0.0`}],title:`妹妹组`,note:`喜欢的两个妹🥰🥰
妹妹们真是太可爱了！`,content:null,excerpt:`喜欢的两个妹🥰🥰 妹妹们真是太可爱了！`,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/sister/sister-17-01.webp`,thumb:`media/sister/sister-17-01-thumb.webp`,width:2e3,height:1500,thumbWidth:760,thumbHeight:570,aspectRatio:1.3333,blurDataURL:`data:image/webp;base64,UklGRnAAAABXRUJQVlA4IGQAAAAQBACdASoYABIAPwFysVIrJqSiqAqpYCAJTMgK0gEG6dFFK1wqtG3cAAD+5xmWiZsEMv+8cMLq5GYSrjeglcjLl6qK0EbjWhttNbnX+yiJemHTAXFjMEeLAGToobIEoixVngAA`,alt:`妹妹组，第十六棒，创作者 @风萧萧和曦`}]},{id:`sister-18`,edition:`sister`,order:18,rank:`第十七棒`,ordinal:`17`,time:`13:30`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@魔法少女秘封小博`,url:`https://space.bilibili.com/1942762548?spm_id_from=333.1369.opus.module_author_avatar.click`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1244828665874743305?spm_id_from=333.1035.0.0`}],title:`「秋姐妹的双语谐音冷笑话讲解」`,note:`「秋姐妹的双语谐音冷笑话讲解」
抱着“哇我终于会画眼睛了诶”的想法
在去上海的火车上完成了这张作品`,content:null,excerpt:`「秋姐妹的双语谐音冷笑话讲解」 抱着“哇我终于会画眼睛了诶”的想法 在去上海的火车上完成了这张作品`,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/sister/sister-18-01.webp`,thumb:`media/sister/sister-18-01-thumb.webp`,width:2200,height:1650,thumbWidth:760,thumbHeight:570,aspectRatio:1.3333,blurDataURL:`data:image/webp;base64,UklGRp4AAABXRUJQVlA4IJIAAACQBgCdASoYABIAPwFysVIrJqSiqAqpYCAJaACdMoR5h1/AMZvjm/dSwtT9DVoSXM/NHU874LcwLsG/v444AP6QEE6y6CfPTnI16kZH+SGnoZ0aOXjyNomPymp+ce3z9iSIiW3UeJIq6VNpg5N8ySBwTxO/UaonvQkQPr1AZ7EZRJ2/MBKfDZhBqBD/HGrHaAAAAA==`,alt:`「秋姐妹的双语谐音冷笑话讲解」，第十七棒，创作者 @魔法少女秘封小博`}]},{id:`sister-19`,edition:`sister`,order:19,rank:`第十八棒`,ordinal:`18`,time:`14:00`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@上海人偶v`,url:`https://space.bilibili.com/1696316311?spm_id_from=333.1369.opus.module_author_avatar.click`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1244836143365619717?spm_id_from=333.1035.0.0`},{label:`插画绘制`,url:`https://www.bilibili.com/video/BV1GQty6WEeT/?spm_id_from=333.1035.list.card_archive.click`}],title:`芙兰朵露`,note:`正好红魔乡新典快发售了，画了芙兰提前庆祝下。（第一次尝试亮纯暗灰的画法，画得有点脏了ovo）`,content:null,excerpt:`正好红魔乡新典快发售了，画了芙兰提前庆祝下。（第一次尝试亮纯暗灰的画法，画得有点脏了ovo）`,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/sister/sister-19-01.webp`,thumb:`media/sister/sister-19-01-thumb.webp`,width:2200,height:3111,thumbWidth:693,thumbHeight:980,aspectRatio:.7072,blurDataURL:`data:image/webp;base64,UklGRogAAABXRUJQVlA4IHwAAABQBQCdASoRABgAPwF2slQrJyQjKAgBYCAJZADNwBMtjVsygIRVCXxPUhWVsY4/yPbr6QAA/uslp23ZM2IVYSEc+3akNZwL7sDGU8i9YKkhnJZ2jxAxia9CVyyIROUTxwC4oIyMx8iKN+vttYFzrjxHqG2snJ8aD5oPsAAA`,alt:`芙兰朵露，第十八棒，创作者 @上海人偶v`}]},{id:`sister-20`,edition:`sister`,order:20,rank:`第十九棒`,ordinal:`19`,time:`14:30`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@魔法少女秘封小博`,url:`https://space.bilibili.com/1942762548?spm_id_from=333.1369.opus.module_author_avatar.click`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1244844084777975833?spm_id_from=333.1035.0.0`}],title:`「吃完布丁就去睡觉吧的斯卡雷特姐妹」`,note:`「吃完布丁就去睡觉吧的斯卡雷特姐妹」
 抱着“意外的画的非常可爱呢”的想法
在机厅打完舞萌后完成了这张作品`,content:null,excerpt:`「吃完布丁就去睡觉吧的斯卡雷特姐妹」 抱着“意外的画的非常可爱呢”的想法 在机厅打完舞萌后完成了这张作品`,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/sister/sister-20-01.webp`,thumb:`media/sister/sister-20-01-thumb.webp`,width:2200,height:1650,thumbWidth:760,thumbHeight:570,aspectRatio:1.3333,blurDataURL:`data:image/webp;base64,UklGRnYAAABXRUJQVlA4IGoAAACQBQCdASoYABIAPwFsr0+rJaQiKA1RYCAJYgC7ABMGaA5u5pEsMZzyRUuSIyD3Y9NFF2AFgAD+7T8tfEkQqJg/0U3Pl6sEkXlTuw57DkMWpA7WVyH5t5Ho9niglMwhQIclguEKLG/DwAAA`,alt:`「吃完布丁就去睡觉吧的斯卡雷特姐妹」，第十九棒，创作者 @魔法少女秘封小博`}]},{id:`sister-21`,edition:`sister`,order:21,rank:`第二十棒`,ordinal:`20`,time:`15:00`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@-厄渊-`,url:`https://space.bilibili.com/3493109413447941?spm_id_from=333.1369.opus.module_author_avatar.click`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1244851738419134465?spm_id_from=333.1035.0.0`},{label:`插画绘制`,url:`https://www.bilibili.com/video/BV1q9tz62E4K/?spm_id_from=333.1035.list.card_archive.click`}],title:`古明地恋`,note:`画的是恋恋`,content:null,excerpt:`画的是恋恋`,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/sister/sister-21-01.webp`,thumb:`media/sister/sister-21-01-thumb.webp`,width:1500,height:2666,thumbWidth:551,thumbHeight:980,aspectRatio:.5626,blurDataURL:`data:image/webp;base64,UklGRmwAAABXRUJQVlA4IGAAAACwBACdASoOABgAPwFwrk+rJqQiMAgBYCAJYwAAate1FCXh5SS+QFW50LO4N8qAAP1Fac2R8IGVomY4Ws0ci/5+ncT27JpnzOT1u7FkLiggsDA44WrGfB8y5gAG7cqYAAA=`,alt:`古明地恋，第二十棒，创作者 @-厄渊-`}]},{id:`sister-22`,edition:`sister`,order:22,rank:`第二十一棒`,ordinal:`21`,time:`15:30`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@魔法少女秘封小博`,url:`https://space.bilibili.com/1942762548?spm_id_from=333.1369.opus.module_author_avatar.click`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1244859486531747863?spm_id_from=333.1035.0.0`}],title:`「古明地姐妹的焦糖舞」`,note:`「古明地姐妹的焦糖舞」
抱着“恋恋真的好可爱呀”的想法
在回南京的火车上完成了这张作品`,content:null,excerpt:`「古明地姐妹的焦糖舞」 抱着“恋恋真的好可爱呀”的想法 在回南京的火车上完成了这张作品`,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/sister/sister-22-01.webp`,thumb:`media/sister/sister-22-01-thumb.webp`,width:2200,height:1650,thumbWidth:760,thumbHeight:570,aspectRatio:1.3333,blurDataURL:`data:image/webp;base64,UklGRoYAAABXRUJQVlA4IHoAAACwBQCdASoYABIAPwFys1IrJqSiqAqpYCAJQBkTAmDPcyA9nFD5E5rGTdApY4RZUxpR5zVXzAAA/uppHMq7jMGu+od3UDTdZ9FZlJJniUD03jUPMNyCIcFMq42fu7mk7NLO+xKqBmBheOBV4oUmaUV1CmGluKrEPAAAAA==`,alt:`「古明地姐妹的焦糖舞」，第二十一棒，创作者 @魔法少女秘封小博`}]},{id:`sister-23`,edition:`sister`,order:23,rank:`第二十二棒`,ordinal:`22`,time:`16:00`,group:`main`,proxy:!1,kind:`art`,type:`动画手书`,creators:[{name:`@氢氧化钠来一口`,url:`https://space.bilibili.com/305758814?spm_id_from=333.788.upinfo.head.click`}],links:[{label:`动画手书`,url:`https://www.bilibili.com/video/BV1MYtz6wETG/?spm_id_from=333.1035.list.card_archive.click&vd_source=a870b32ee0c8f384b6a24eeb81d1cf56`}],title:`依神姐妹的愛㌦☆`,note:`头一次剪meme剪了依托出来（）祝依神姐妹年年有今日，岁岁有今朝，天天发大财
背景来源：@腦欸你`,content:null,excerpt:`头一次剪meme剪了依托出来（）祝依神姐妹年年有今日，岁岁有今朝，天天发大财 背景来源：@腦欸你`,wordCount:0,readingMinutes:0,externalVideo:!0,images:[{src:`media/sister/sister-23-01.webp`,thumb:`media/sister/sister-23-01-thumb.webp`,width:1058,height:596,thumbWidth:760,thumbHeight:428,aspectRatio:1.7752,blurDataURL:`data:image/webp;base64,UklGRnoAAABXRUJQVlA4IG4AAACQBACdASoYAA4APwFqrU6rJiQiMAgBYCAJbAC7ACdFUyr1nS8cn0Q7U1ouWAAA/vKrxiublBg/Qq31cV4ZUUIrd8OIRZtEkWczyfUeE5b6kLA1wk91O2JeY7AWeUvB8QP1fy0T5lBy6ge4GDAAAA==`,alt:`依神姐妹的愛㌦☆，第二十二棒，创作者 @氢氧化钠来一口`}]},{id:`sister-24`,edition:`sister`,order:24,rank:`第二十三棒`,ordinal:`23`,time:`16:30`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@魔法少女秘封小博`,url:`https://space.bilibili.com/1942762548?spm_id_from=333.1369.opus.module_author_avatar.click`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1244874991366832129?spm_id_from=333.1035.0.0`}],title:`「梦幻姐妹的天天天国地狱国」`,note:`「梦幻姐妹的天天天国地狱国」
抱着“卧槽我一个接力报五棒会不会挨骂”
“纯自虐来的吧”“画风都变了诶”的想法
在接力日当天早上完成了这张作品
说起来这五张确实看出来一点底力的提升呢`,content:null,excerpt:`「梦幻姐妹的天天天国地狱国」 抱着“卧槽我一个接力报五棒会不会挨骂” “纯自虐来的吧”“画风都变了诶”的想法 在接力日当天早上完成了这张作品 说起来这五张确实看出来一点底力的提升呢`,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/sister/sister-24-01.webp`,thumb:`media/sister/sister-24-01-thumb.webp`,width:2200,height:1650,thumbWidth:760,thumbHeight:570,aspectRatio:1.3333,blurDataURL:`data:image/webp;base64,UklGRrgAAABXRUJQVlA4IKwAAAAwBgCdASoYABIAPwF0r1IrJqQiqAqpYCAJQBWHKCqsAa/RfVZb41saT8DvWMkruv12fcV59dHDgU6QAP7Bu3k6JmPV+azSNwKn6+ETdsv4Xy9UAIapzmbAzVsS9r9TCWl4WyVm5O4N3Kd8N+fwvs6quB+jXs+SRSlmec72F87fRnnsFiy8nFMJq2+cG6ivywrIjKj1/xtsIPgdzzkQnM6Yeig1CmmUyDke4AAA`,alt:`「梦幻姐妹的天天天国地狱国」，第二十三棒，创作者 @魔法少女秘封小博`}]},{id:`sister-25`,edition:`sister`,order:25,rank:`第二十四棒`,ordinal:`24`,time:`17:00`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@比那名居桃子子`,url:`https://space.bilibili.com/35318917?spm_id_from=333.1369.opus.module_author_avatar.click`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1244882529029193728?spm_id_from=333.1035.0.0`}],title:`芙兰朵露`,note:`画了可爱芙兰其实是早几天画的了ww请多多支持我！`,content:null,excerpt:`画了可爱芙兰其实是早几天画的了ww请多多支持我！`,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/sister/sister-25-01.webp`,thumb:`media/sister/sister-25-01-thumb.webp`,width:1080,height:1440,thumbWidth:735,thumbHeight:980,aspectRatio:.75,blurDataURL:`data:image/webp;base64,UklGRpgAAABXRUJQVlA4IIwAAABQBgCdASoSABgAPwFyrFCrJyQisBgIAWAgCWgAv1jYgazQSxrlG09bWo1eIrkkIpLHi4b6YIx35oV44AD+79TgpauU4CiR5lLIYx1807bZpCvq2/DXhxASAbQzfY4ll6ccxEl61Hn0HJE5EFx+hYb2nqTXjH+eBIniLleQCrwtdlF035cAFOtSvAAAAA==`,alt:`芙兰朵露，第二十四棒，创作者 @比那名居桃子子`}]},{id:`sister-26`,edition:`sister`,order:26,rank:`第二十五棒`,ordinal:`25`,time:`17:30`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@交交反黑站`,url:`https://space.bilibili.com/3632303754447645?spm_id_from=333.1369.opus.module_author_avatar.click`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1244890259992346627?spm_id_from=333.1387.0.0`}],title:`接力`,note:null,content:null,excerpt:``,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/sister/sister-26-01.webp`,thumb:`media/sister/sister-26-01-thumb.webp`,width:1600,height:1600,thumbWidth:760,thumbHeight:760,aspectRatio:1,blurDataURL:`data:image/webp;base64,UklGRtwAAABXRUJQVlA4INAAAABQBgCdASoYABgAPwFwrVCrJiQiqA1RYCAJbADE3AgAucZwN2XSjUI1G/uHkyFtWOlXzvK18zUH1ZZ9wAD+yoCB1Kph7De09nHAYus7Gk5bHB0GRvtX0L9IFf5gI53K/mwbzU/JK4l/eOPAF/tCm+6rqVs4G+mHLiWgMnINre5l/uhlYluI9alGTf1HsX6z+rxWZl6LotdnIlD1uPJRebv3jy52WCacZi4JoWUfqKx3Gvrf3bKabm/z3YxF2nenridk6li4Q66r/lc0veyP9wAA`,alt:`接力，第二十五棒，创作者 @交交反黑站`}]},{id:`sister-27`,edition:`sister`,order:27,rank:`第二十六棒`,ordinal:`26`,time:`18:00`,group:`main`,proxy:!1,kind:`text`,type:`同人文`,creators:[{name:`@芬兰琴魔波尔卡`,url:`https://space.bilibili.com/479985033?spm_id_from=333.1369.opus.module_author_avatar.click`}],links:[{label:`同人文`,url:`https://www.bilibili.com/opus/1244897988758732872?spm_id_from=333.1035.0.0`}],title:`妹妹改造企划`,note:`迫切提高自推曝光度……

想说的都在后记了。总之在这里狠狠拉了一大坨。

cb文，八桥x依姬

预警：只为了让两个我爱的妹宝萌萌互动而诞生的极尽ooc之作，设定漏洞百出文笔粗制滥造角色形象应崩尽崩还可能夹带我可恶的cp私货，总之千错万错都是我错，两个妹妹够萌就行了。`,content:`妹妹改造计划
一
   一望无际的白色空间里没有风，却凉爽得恰到好处。这种凉意并不像雷鼓姐从河童那里买来的制冷机器。那台机器虽然确实很方便，却总是把刚排练完、浑身是汗的自己冻得直哆嗦。这里的温度更加自然而柔和，相比那生硬的工业冷风，这里更让人身心放松。

  嗯？

  等等！

  九十九八桥这才意识到，自己到了一个完全不知道的地方。

  “诶——？！”她猛地环顾四周，身边除了一望无际的白色，什么都没有。没有呼呼作响的制冷机器，没有走廊上散发着鹅黄色光芒的灯，没有贴着堀莉兹姆利巴乐团和「九十九+1夜行」巡演海报的墙壁，也没有弁弁和雷鼓姐，更没有刚才那个带自己来到这里的神秘斗篷少女。

  “我刚刚才从雷鼓姐的接待室出来啊！怎么一眨眼就到这种地方来了？”八桥疑问的声音在空旷的空间里荡开，没有得到任何回应。

  她迟疑了一下，抬起双手，用力拍了拍自己的脸颊。

“啪！”

“哇哇哇好痛好痛好痛！”

双颊传来的刺痛让她捂住脸，也提醒她这并非虚假。

“原来不是在做梦啊……”

但，确认了现实之后，眼下的问题反而更加严重了。

“所以这里到底是哪里啊？！我为什么一瞬间就到这里来了啊？！姐姐？雷鼓姐？有没有人可以告诉我呀——！”八桥抱着脑袋朝四周大喊。她巴不得下一秒，雷鼓就会从某个角落里钻出来，爽朗地笑着，告诉她这只是个恶作剧；紧接着弁弁也慢悠悠地走出来，故意摆出一副八桥平时看了会吐舌头的长辈样，调笑自己“真逊”。

  可是，没有任何回应。

  “呜……”八桥垂头丧气地蹲在地上，脑海里却不由得浮现出那个带她走斗篷少女最后留下的话。

——“啊拉，你问我要去哪里？一直向前走就好了哦～”

  那个少女有着犹如蜂蜜一般光泽亮丽的金发，穿着斗篷，八桥看不清她的脸。可是她身上有股味道，却让八桥莫名的熟悉。

  那是股清甜柔和的桃香，仿佛自己曾经在哪里闻到过，甚至亲密接触过。正因为这莫名其妙的熟悉感，还有雷鼓的担保，她才没有多想。

  就这样听从了对方的话，向前迈出了一步。

——然后就来到了这里。

  “向前走……”八桥喃喃重复着，站起身。反正一直待在这里也不是办法，与其坐在原地胡思乱想，不如先走一走，反着直着走也容易原路返回嘛！要是真的有什么发现就是自己赚到了。

  八桥迈开脚步，向前走着。白色的地面像云朵一样柔软。往日在幻想乡，八桥更习惯飘浮着，因为自己不爱穿鞋，地上的碎石、泥土等总会不经意硌伤自己的脚底。现在这样赤着脚走在地面上，反而有一种新鲜感。要不是这里实在寂静得可怕的话，也许她会喜欢这里呢。

  走了不知道多久，前方忽然出现了一点异样的颜色。

  “那是……树？”

  那是一棵枝繁叶茂的大树。粗壮的枝干向四周伸展，树上没有花也没有果实，翠绿的叶片在没有风的空间里纹丝不动，但和周围空无一物的白色对比，已足够富有生机。

  八桥加快脚步朝树跑去。

  她看见树下摆着一张小小的木桌，桌旁有两把木椅。更重要的是，其中一把椅子前站着一个人。

  八桥顿住了一下，取而代之的是喜出望外的欢呼：“有人！终于有人了！”她本来还想见机行事，小心翼翼地靠近，可确认那里有人之后，不安一下就被惊喜冲散了。她几乎想也没想，便朝着那棵树冲了过去。

  “喂——！你也是突然就到这里来的吗？！”她的话音未落，脚步却突然慢了下来。

  那是一名少女，立在那里，目光直直地注视着自己，仿佛早已等待许久。

  紫色的长发微微卷曲，被金黄色的蝴蝶结高高束起，清爽干练。她身着一件洁白的短袖衬衫，衬衫外穿着无袖棕红色连衣裙，仅右肩有带子将裙子固定在身上。腰间斜系着一条腰带，圆环套着长刀状的金色饰物自然垂在一边。她双腕各戴着两只金色手镯，右手还抱着一本古籍。

  重要的是，她站得笔直，眉眼凌厉，因为身高较自己更高，仿佛居高临下地审视着自己，那冷峻而庄严的面孔产生的压迫感，让八桥不由自主地定在原地。因为对方看起来太过一丝不苟，让八桥把已经到了嘴边的“你是谁”硬生生憋了回去，赶忙整理了一下被自己跑乱的头发，扯了扯衣服，好让自己看上去没那么潦草。

  “好、好有气势…呜，明明只是站在那里，为什么感觉比「魔鬼Leader」模式的雷鼓姐还要可怕？”

  八桥吞了吞口水。

  雷鼓在绝大部分情况下都是豁达开朗的可靠前辈，会耐心指点九十九姐妹一切关于音乐练习和组合运营的问题。可如果要面对「魔鬼Leader」模式的雷鼓，即因为赶不及日程而压缩时间，灌了七八杯咖啡顶着发黑的眼圈给她与弁弁的排练扣细节的雷鼓姐，会毫不留情地指出她与弁弁的一切问题，平时总是粘着雷鼓姐撒娇的弁弁面对这样的Leader大人也只能耷拉着头乖乖挨训——隔壁属于雷鼓姐自己的队员也是如此，即使以优等生著称的骚灵大姐也难逃一劫。在八桥的印象中，这种状态的堀川雷鼓绝对是全世界最可怕的存在。

  可是面前这个少女，静静地伫立于此，就带给了八桥莫大的压迫感。八桥甚至觉得，如果她训起人来，一定比雷鼓恐怖百倍。想到这里，八桥下意识站得更直了一些。

  “那个……那个……”见对面还是没有主动开口的意思，八桥决定自己打破这片尴尬的沉默，“你是谁？你知道这里是什么地方吗？”

    二
  绵月依姬注视着面前的少女。

  黑色折线条纹的紫色发箍别着棕色的齐肩短发，发梢因为剧烈运动而微微翘起，被她手忙脚乱整理了几下。白色长袖衬衣因为一路奔跑而有些凌乱，淡紫色的领口、门襟和袖口上有着和发箍一样的条纹。手指上戴着特殊的红色指套，这少女是个演奏者吧，绵月依姬猜着，目光移到了她的脚上——刚看到就想说了，居然是赤脚吗？不穿鞋甚至不穿袜子的那种。光着脚就在地上跑那么快么，这是否有点太冒失了？

  少女似乎意识到了自己不太体面，粗略整理了下自己的仪容仪表才抬起头。那双棕色的瞳孔充满了胆怯、好奇和疑惑，眼珠骨碌碌地转了一圈，最终定在自己的脸上，似乎正在观察自己的表情。

  可以的话，依姬也希望由自己开展话题，毕竟说到底，这个一脸茫然的女孩肯定是被自己的姐姐大人骗来的。但是——

  说不出口啊！

  要知道这都是自己那个随性而行的姐姐设的局，自己到底该怎么开口告诉面前这个茫然无措的女孩！姐姐大人啊姐姐大人，你真是把我坑惨了！

  “那个……那个……你是谁？你知道这是什么地方吗？”正当依姬还在脑海里对丰姬抒发哀怨之情的时候，那个女孩开口了。她歪了歪脑袋，希望从自己口中得到答案。

  “啊，忘记自我介绍了，我叫九十九八桥，有一个姐姐叫九十九弁弁，我是目前在幻想乡活动的古琴的付丧神哦！我的前辈很有名，她叫堀川雷鼓，你一定也看过她的表演吧！”八桥决定自己主动表达友好，把自己这边的信息全盘托出套个近乎。当务之急是搞清楚这是什么地方，才好决定下一步对策。

  “…并不是很认识你说的这些人。我是绵月依姬。付丧神小姐，请多指教。”

  “诶诶，不要这么生疏嘛。”居然完全不知道自己这边的事吗，八桥没料到是这个反应。而且——平时一直都是被粉丝叫“小八桥”“八桥妹妹”来着，被面前这位冷面小姐叫“付丧神小姐”，明摆着是社交失败了嘛！

  “难道……”八桥后退了两步，那副不自在的模样让依姬怀疑自己是否说了什么过分的话。

  “你没……”你没事吧——依姬本来是想这么说的，结果被八桥的下一句硬生生噎了回去。

  “你是不是看我光着脚才不喜欢我的？”

  依姬沉默了。

  “没有。”

  “真的？”

  “真的。”

  “可你刚刚盯着我的脚，盯完就管我叫付丧神小姐！”八桥大声说道，“我肯定没看错！我好久没被别人这么叫了！”

  “你光着脚还跑那么快，是谁都会看几眼的。”

  “我和姐姐平时生活都这样啊！没人觉得我们奇怪！”八桥理所当然地回答道。

  “既然这样，那你为什么觉得我会因为你光脚而对你有意见。”依姬扶了扶额头，她实在有些应付不来这样直来直去的小妖怪。

  “嗯……嗯……因为你把自己弄得很整齐，站得也很端正，感觉你不会很喜欢我这样子…”八桥不好意思看依姬的眼睛，低头玩弄自己的指套。她不知道自己是怎么了，明明与姐姐自觉醒以来脚上就没穿过任何东西，最多在演出时可能穿上精致的鞋袜作为脚饰物增添可爱度，她从不觉得自己这样有任何问题——但偏偏面对依姬，自己就是有说不出的尴尬和拘谨感。

  看着八桥躲闪的眼神和支支吾吾的话语，依姬想叹口气，觉得不礼貌又忍住了，却也不知道怎么继续这个话题。怎么说呢，眼前这个付丧神小姐思考方式有些别致，还是非战斗领域的，自己有些跟不上。

  见依姬又不说话了，八桥叫苦怎么天又被聊死了，作为炒热气氛的一把手，她决定再说点什么来终结这沉默的氛围：

  “好啦好啦，我平时在幻想乡里也不会这样奔跑呀~那里的地面又冷又硬，一不留神就会被硌得很痛！我和姐姐平时走路都是飘着的哦，只有在跳舞的时候才会接触地面，所以啊……”八桥低头看了一眼自己的脚，又踩了踩脚下柔软的白色地面，“这里的地这么软这么舒服，又不会突然冒出个小石头绊倒我，这么难得的机会，人家就是想在上面跑一跑跳一跳嘛。”说着，她甚至还轻轻蹦了两下。

  “看吧！你也可以试试，很舒服的哦。”八桥露出一个灿烂的笑容。

  “……”

  依姬花了0.1秒思考八桥是在邀请她脱鞋还是邀请她跳一跳，又花了0.1秒认为前一个思考毫无意义。最后得出结论——这孩子，也许比她想象中更加天然，更加冒失。

  不过，天然也好，冒失也好，这个孩子没有任何恶意。

  想到这里，依姬终于把气叹了出来。面前的孩子这么努力，自己实在应该说点什么。

  “算了。”

  “诶？”

  “我没有不喜欢你。”

  “真的吗？”

  “嗯。”

  八桥的脸一下子明朗起来：“太好啦！”她还拍了拍自己的胸口，一副如释重负的表情。

  依姬看着她这副模样，心中也不由得松动了一些。既然是姐姐大人把她带到了这里，那么至少在事情弄清楚之前，自己没有必要表现得太过冷淡。

  更何况……

  依姬的目光重新落回八桥身上。

  这个女孩看起来像个涉世未深的小动物，脱线又认真，和自己的现宠物Reisen倒有几分相似。

  “那么，重新正式介绍一下吧。”

  依姬重新站直了些，神态也恢复了平日里的端正。

  “我是绵月依姬。月之都的公主……”

  “哇！你还是公主大人！”

  “不要打岔！还有，叫我依姬小姐就好了。”

  “明白了！依姬小姐！”

  看着八桥那眼中闪烁起来的狂热兴奋，依姬有点汗颜，但还是继续介绍自己：

  “和我的姐姐绵月丰姬一起，我是月之使者的首领，也就是月之都的守卫者，负责监视地面以及处理与地上有关的事务。”说到这里，依姬的语气明显变得郑重了几分，“地上对我们来说，是污秽的存在。本来，你是没资格与我过多交流的，可这一切毕竟因我姐姐而起，加之这个空间并不在月之都内，所以，我会用友好的态度和相应的礼节来对待你。”

  八桥原本还听得津津有味，听到后面却稍微缩了缩脖子。怎么又变得这么严肃了！而且污秽是什么意思呢？不过难得对面一次性说了这么多话，不明觉厉的八桥还是点了点头意识捧场。

  看着面前一副似懂非懂模样的小妖怪，依姬决定把事情说得更清楚一些。

  “还有一件事，我认为你应该知道。”

  “诶？”

  “是我的姐姐大人把你带到这里来的。”

  “你姐姐？”八桥愣了一下。

  依姬点了点头：“我的姐姐，绵月丰姬。”提及姐姐的名字，依姬语气中多了几分无奈。

  八桥恍然大悟：“啊！那个穿着斗篷的金发大姐姐！原来她是你的姐姐！”

  “斗篷？看起来姐姐大人她没有告诉你她的身份了？”

  “没有。”八桥老老实实地摇头。

  “她只说请我给她帮个忙，带我出来后告诉我我一直向前走。”八桥拼命回忆着，“然后，回过神来，我就在这里了。”

  依姬的嘴角轻轻抽动了一下。这确实是自己那个令人头疼的姐姐做得出来的事。但直到现在，她也不知道自己的姐姐大人究竟在打什么样的主意。

  “不过，有一点我可以向你保证。”无论如何，眼前这个女孩是绝对无辜的，“既然你是姐姐大人带来的客人，那么在这里，我会以礼相待。”

  “嗯？”八桥不明白依姬为什么突然这么说。

  “嗯。”依姬的声音稍稍缓和：“虽然我们月之民并不认可地面的污秽，也不想沾染，但你并没有做过任何冒犯月之都的事情，我也没有理由因为你来自地上就对你抱有敌意。总之，我不会因为你是地上的妖怪，就故意为难你。”

  八桥怔怔地看着依姬，努力消化依姬刚刚说的话：“啊……你的意思是，你不喜欢我们那里，但是不会因为我是那里的人……啊不对，我是妖怪，就讨厌我？”

  “你要这么理解也没问题。”

  八桥的眼睛一下子亮了起来，像是在说“太好了”，但紧接着，她突然像意识到了什么一样，大喊起来：

  “你说那个丰姬小姐是你的姐姐？”

  “是的。”

  “那那那，那你就是丰姬小姐的妹妹！”

  “请问这是什么很难以理解的事实吗？”依姬完全不明白八桥为什么会有这么大反应，这种亲属关系的难道在付丧神之间是很小众的知识点吗？

  “才没有！只是从‘姐姐’到‘妹妹’的跳跃也是需要一点点时间的嘛——”八桥本能反驳。因为过于紧张忽略了重要信息什么的，这种事她怎么好意思说出口呢。

  “等等！我想说的不是这个！是这个！这个啊！”看着面前的小妖怪激动的语无伦次、手舞足蹈的，依姬心中毛毛的，有什么不好的预感油然而生。

  “依姬小姐，就是丰姬小姐拜托我要‘改造’的妹妹啊！”八桥眼瞳中闪着灼热的光芒，她伸出手指，指向了依姬，“丰姬小姐让我来这里，就是因为你！她拜托我，要让依姬小姐——她的妹妹，变成像我一样可爱的妹妹哦！”

  依姬愣住了，脸上的神情第一次彻底凝固。

  刹那间，白色的空间里一片寂静，所有事物就如被按下了暂停键一般。面前自信满满的八桥保持着她的姿势，以及灿烂无比的笑容，满心期待依姬的答复。

  依姬却觉得，自己的脑子里仿佛有什么东西烧得噼啪作响，然后又“啪”的一声断掉了——比看到手下的月兔递交模拟演练回顾报告八只有七只交的一样、剩下一只Reisen的还混杂了姐姐的笔迹这等绝望场景还令人发麻。

  依姬缓缓闭上眼睛，脸上的表情依旧维持着一贯的平静，只是额上的青筋疑似隐隐跳了一下。

  “姐姐大人……”

  依姬咬着牙，几乎是一字一顿地念出了这个称呼。

  “放心吧，依姬小姐！”而站在她面前的八桥完全没有察觉到有什么不对劲，反而因为依姬有了回应兴致勃勃地凑了过来，脸上的笑容甚至比刚才更加灿烂，“我一定会努力的！”

  “……努力什么？”

  依姬睁开眼睛，面无表情地看着她。

  “当然是——”八桥竖起一根手指，满脸认真地宣布道：

  “把你变成一个像我这样，可爱又受欢迎的妹妹啊！”

  “……”

  依姬并没有继续回应八桥，而是走到桌子前坐下，将右手一直抱着的古籍放到桌子上。指尖在封面划了一道，原本厚重得仿佛记录着千百年历史的“古籍”自动翻页，无声展开，页面泛起淡淡的光芒，随即，一个半透明的屏幕出现了“古籍”上方。

  这样惊奇的场面把八桥看得瞠目结舌，她在幻想乡可没见过这么新奇的东西。

  “月之都的书还可以这么用吗？好厉害——”

  “这是电脑。”

  八桥歪了歪脑袋，她显然不知道“电脑”是什么东西，依稀记得雷鼓姐向她们提起过，并且给河童发送了定制订单。雷鼓姐说，有了这个东西，她安排演出日程会更方便。

  依姬没有多解释什么，她利落地点开通讯界面，找到自己姐姐的名字，按下通讯键。

  很快，屏幕另一端便出现了丰姬的身影。

三
   “啊啦？怎么了，依姬？”丰姬笑吟吟地招了招手，语气自然得仿佛什么都没有发生过。她旁边是饶有兴趣地对着屏幕打招呼的堀川雷鼓，以及拼命探头想找自己妹妹的九十九弁弁。

  “……姐姐大人。”依姬的声音比平时更低了一些。

  “嗯？”

  “不打算解释一下吗？你的目的。”

  “啊，这个嘛……”丰姬眨了眨眼睛，脸上的笑容丝毫没有变化。

  “依姬很在意吗？明明和八桥妹妹相处是件很开心的事来着哦。”

  “……”

  “……？”

  依姬幽怨地瞪着丰姬。

  丰姬无辜地望着依姬。

  短暂的沉默之后，丰姬若无其事地补充道：“而且八桥小姐不是很可爱吗？和八桥小姐待在一起，依姬变成可爱的妹妹也说不定呢~”

  “这就是所谓的‘改造’？真是荒唐至极！”

  “一点也不荒唐哦。”

  丰姬笑得更加灿烂了。“我只是觉得，依姬平时太严肃了一点。偶尔和活泼的女孩子待在一起，说不定会发生一些很有趣的事情呢。”

  依姬眉头抽动了一下：“我不是在说这个。”

  “那你是在说什么？”

  “……”

  又来又来了，明明每一个字都听得懂，可为什么从姐姐嘴里说出来之后，总有一种没力气继续追问下去的感觉？

  依姬沉默片刻，最终还是说道：“至少，请告诉我你为什么认为我需要和她相处来‘改造’？”

  “这个嘛……”

  丰姬抬起手指抵着下巴，故作认真地思考了一会儿。

  “姐姐大人认为，这是为了妹妹的成长。”

  “成长？这种话来形容我合适吗？姐姐大人才是需要成长的人吧。”依姬挑了下眉毛，不以为然。

  “不是只有变得成熟可靠才是正常哦。依姬除了是月之使者的首领，还是我可爱的妹妹哦。”丰姬把手交叠，托着自己的脸，慢条斯理地说着，“但是依姬在‘妹妹’的修行之路上，可是一个十足的笨蛋呢！所以，我为你找来了完美的偶像妹妹八桥，在八桥的身上，依姬也许能找到自己缺少的部分呢。”

  “姐姐大人还是这么擅长一本正经地胡说八道。”

  “好啦好啦，不要这么严肃嘛依姬。”丰姬笑着摆了摆手，“放心吧，我和雷鼓小姐约定好了，晚饭前就会让八桥回家，在这之前，你只要和她好好相处就好啦！”

  “我可没说同意！我为什么要配合姐姐这么离谱的……”依姬大声抗议。

  “就这么定了哦。”丰姬笑着打断了依姬的抗议，不容置疑地为这件事定了音，“哦对了，在依姬出发之前，我还给你准备了一点东西，就放在你身上了。”

  “什么？”

  “待会儿你就知道了哦。”

  “姐姐大人——”

  “那么，先这样吧。祝妹妹们相处愉快哦。”

  “等等！让我看看八桥！”

  “我也想跟你家那个令人头疼的妹妹小姐打声招呼呢——”

  通讯界面随即暗了下去，还顺带掐断了弁弁和雷鼓的声音。

  依姬立刻再次按下通讯键，可这次丰姬并没有接听。

  依姬彻底对自己这个随意妄为的姐姐失语了，无言合上了“古籍”状的电脑，一转头却和贴上来的八桥的脸对上了。

  “哇啊啊啊啊！”

  “干什么？为什么突然离这么近！”严重超过社交距离了！依姬被八桥突然放大的脸惹得又惊又气。

  “不要那么生气嘛……因为我第一次看见这么神奇的东西呀！而且，而且……”八桥一副委屈巴巴的模样，“我还听见我姐姐和雷鼓姐的声音了，想看看怎么回事，刚凑过来就什么都没有了……”

  听见八桥这么说，依姬的气也消散了。对面确实是个货真价实思念姐姐和前辈的妹妹啊，和自己接下来至少三天不想给姐姐好脸色看的人不一样。

  “我只是被你突然贴过来吓了一跳，没有生气。”

  “那就好！”八桥又一下切换了笑脸。

  情绪转化真快啊，这孩子。依姬暗暗想着。

  “对了，依姬小姐，刚刚那个就是丰姬小姐吧？我终于看到她的脸了，和你一样都是美人呢！只是，我隐隐约约觉得她有些面熟，总觉得在哪见过……依姬小姐，她和我以前接触过吗？”

  依姬看着八桥：“怎么可能。我们是月之民，除非要事绝不可轻易去到地面，更别谈和你接触了。即使我见过你，也绝不会轻易忘记相遇过的地上妖怪的信息。”身为月之使者的首领，对每只兔子的战斗习惯都了如指掌的依姬，对自己的记忆力有百分百的自信。

  “呵，你们幻想乡不是有个金发的境界妖怪吗？她和我姐姐的打扮有几分相似，也许你认错人了。”

  “这、这样吗…”八桥若有所思。平日确实听说那境界妖怪神出鬼没，没准自己真认错了？

  “话说回来，丰姬小姐的性格真好啊…”八桥一脸陶醉地说道。

  “好在哪里？”依姬有点不敢相信自己的耳朵了。难道这个小妖怪刚刚没听到自己一直在被姐姐大人捉弄吗？

  八桥没有理会，自顾自点了点头：“你们两姐妹，给人的感觉完全不一样呢！”

  依姬看了她一眼：“哪里不一样？”

  “嗯……”八桥围着依姬坐着的椅子走了一圈，认真地打量着她，“依姬小姐说话很少又很认真，站着的时候背挺得直直的，而且表情一直很严肃。可依姬小姐的姐姐就一直在笑，说话的语气也温温和和的。我家的姐姐就不这样，她只会对雷鼓姐温温柔柔的，对我就喜欢学依姬小姐这样，装小大人——我是说我家姐姐爱装小大人，没有说依姬小姐像小大人的意思哦！”

  看着手忙脚乱解释的八桥，依姬无奈地笑了笑。

  “啊啊，就是这个！”八桥像是抓住了什么重要的东西似的，双手撑着依姬坐着的椅子两边，再次把脸贴了过来。

  “不要！突然贴这么近！”依姬被八桥突如其来的举动惹得满脸通红，赶紧喝止了八桥的进一步贴近。

  “抱歉抱歉，依姬小姐！我刚刚发现了，从见到你开始，你的笑容就这样，怎么说呢，感觉特别不自然，也感觉不到开心——依姬小姐，该不会不知道怎么可爱地笑吧？”八桥把手撤回，激动地握在胸前，等待依姬回应自己的猜想。

  “……”

  依姬盯着八桥。

  八桥盯着依姬。

  “我不明白什么叫‘可爱的笑’，不过，只是露出笑容的话我也能做到。”

  “真的吗？”

  “当然。”

  “那你笑一个给我看看！”

  “……”

  依姬的嘴角微微抽动。

  “为什么我要做这样的事情？”

  自己刚刚都这样苦恼了，还要自己立刻笑出来，这个小妖怪是不是不太会看气氛？

  “因为如果要成为一个可爱的妹妹的话，笑容是超级加分项哦！不不不，是必修课呢！”八桥理直气壮地说着。

  “哼哼……我可是经常在舞台上表演的人，对怎么和观众交流很有经验！表情管理是最重要的！尤其是笑容，如果一直板着脸的话，观众会觉得你很难接近的。”

  “第一，这是表演者的标准，和妹妹有什么关系？第二，我不是表演者，我不需要取悦观众；最后——我才没有一直板着脸！”依姬的脸上跑满了黑线，她越来越应付不来这个想到什么说什么的小妖怪了。

  “不要纠结那么多细节啦！而且，这不是取悦观众啦！”八桥连忙摆手，“我的意思是，可爱的笑容至少可以让你看起来亲切一点，妹妹在姐姐面前一副有距离感的样子，像样吗？”

  “我？在地上的生物面前，我现在已经很亲切了。”

  “完全看不出来！”

  “……”

  依姬深吸了一口气。她突然有点后悔和姐姐通讯了。如果不通讯，八桥就不会贴过来看；八桥不贴过来看，就不会看到姐姐大人的笑脸；八桥不看到姐姐大人的笑脸，就不会拿来和自己的笑容比较。然后，自己就不会像现在这样听八桥滔滔不绝地理论“妹妹应该如何可爱的微笑”……不，说到底这都是姐姐大人惹的祸，姐姐大人毁了我本该美好的休息日啊啊啊……依姬扶住了额头，试图将烦躁的情绪甩到一旁。

  “来嘛来嘛！”八桥并没有察觉到依姬的烦躁，兴致勃勃地走到她面前。

  “首先，眉毛不要皱得这么紧。”

  “我没有皱眉。”

  “现在就是！”

  “……”

  “然后眼睛要稍微弯一点。”八桥用手比划着。

  依姬感觉自己说什么也没用了，还不如先配合一下这个小妖怪，早点让她满意，自己早点脱身。

  “这样？”依姬试着按照她的要求调整表情。

  八桥盯着她看了几秒，脸上的笑容逐渐消失。

  “……不行。”

  “哪里不行？”

  “好可怕啊，感觉。”

  “……”

  依姬的眼角轻轻跳了一下，满脸写着“你在耍我吗”。

  八桥赶紧解释：“不是其他意思啦！就是……你太认真了，明明是在笑却好像在威胁别人一样！”

  自己现在确实很烦躁。依姬垂下了眼，默认了八桥的说法。

  “再来一次再来一次！”

   依姬听八桥的话，重新尝试了一次。

  “这样？”

  “还是不对。”

  “那么这样？”

  “不对。”

  “这样呢？”

  “好奇怪！”

  “……”

  依姬的耐心正在一点一点地消失。

  可八桥显然完全没有要放弃的意思。

  她一会儿让依姬抬高嘴角，一会儿让她放松眼神，一会儿又说“依姬小姐请想象一下自己看到了特别喜欢的东西的样子”，甚至还亲自做出示范。

  “你看！要像这样！”八桥咧开嘴，露出一个灿烂得几乎有些夸张的笑容。

“这样才叫可爱！这是幻想乡小有人气的超级偶像演奏家八桥妹妹好评如潮的招牌笑容哦！”

  依姬面无表情地看着她。

  “太夸张了，我不干，就算是我的姐姐大人也不会这样笑。话说回来，这不是你表演时候的笑容吗，普通人平时说话会这么笑吗？”

  “可是笑容就是要大一点才好看嘛！”而且普通人平时说话也会这么笑啊，八桥这么想着，平日里和雷鼓姐聊天，或者遇到骚灵二姐，又或者偶遇草根妖怪三人组——大家经常这样，笑得前仰后合。八桥不觉得这是什么奇怪的事情。

  “我可不认为这在任何场合都适用。”

  “那你至少试试看嘛！”

  “我已经在试了。”

  “你明明一点都没认真！”

  “我很认真！”不认真？这可是自己平日里训练月兔时才会说的话！从小到大依姬都严格要求自己，还从没听过有人说她没认真。这可真让依姬有些恼怒了。

  但当这句话脱口而出后，依姬很快冷静下来。她原本差一点就要直接训斥这个不懂得看气氛的付丧神，可话到了嘴边，她却又停住了。看了看愣住的八桥，她闭上眼睛，缓缓吐出一口气，平复自己的心情。依姬知道，八桥并没有任何恶意，不如说是真心为自己好，只是受了自己姐姐之托，又单纯地觉得她太严肃，所以想帮她变得“可爱”一些。

  而这一切的始作俑者，又偏偏是那个把八桥骗到这里来的姐姐。

  “……算了。”依姬最终把那口气咽了回去，“继续吧。”

  八桥顿时重新露出了笑容。

  “好！这次一定可以！”

  然而接下来的尝试，依旧以失败告终。

  无论八桥怎么教，依姬的笑容始终带着一种过分端正的感觉。她的嘴角明明已经抬了起来，可眼神坚定地像要入伍；等眼神好不容易柔和了一点，嘴角却又变得僵硬。

  依姬的脸色也有些难看。自己平日里手把手教月兔训练，什么高难度动作没挑战过？可今天一个普普通通的“笑容”训练就让她败下阵来。太丢人了！依姬这么想。

  “奇怪了……”八桥小声说着，她似乎有点怀疑琴生了，“明明我在台上就是这么笑的。”

  “都说过了。因为你是舞台表演者。”

  “那你就不能学我吗？”

  “我已经在学了。”

  “可是完全不像！”

  “……”

  “依姬小姐的笑容很奇怪，就是……”八桥歪着头，努力寻找依姬的笑容究竟是哪里出了问题，“就是……没有让看到的人跟着看出来的力量！”

  依姬的脸色顿时更加僵硬：“那到底是什么意思？”

  “就是很标准！”

  “……”

  “可是笑容不该是这样的……”八桥沉思着，思考该怎么描述那种感觉。

  “有什么奇怪的？所谓偶像不就有‘标准笑容’吗？”依姬没觉得有什么不对，“你用舞台表演的方法教我，我回赠给舞台标准的笑容，有什么不对吗？”

  “话是这么说……不对！不对不对不对！”八桥握紧双拳，“舞台上的标准笑容不是个模板一样的东西，它的意思是能够让观众发自内心地感到幸福和快乐的笑容啊！”

  “所以，这和妹妹的笑容有什么关系？”

  “唔……总之……总之……我的意思是，依姬小姐要再自然一点！太僵硬的话没人会想和你一起笑的！”

  “我已经很自然了。而且我一点也不想你因为我的表情想笑。”

  “完全不自然！而且好过分！”

  “……”

  好像又要循环一轮似曾相识的争执了，依姬从没感到这么累过，索性直接坐在椅子上等八桥说教。但出乎意料的，八桥没有继续喋喋不休，而是出神地盯着自己的肚子。

  “你怎么……”

  “咕——”

  声音在一片寂静的白色空间里格外清晰，打断了依姬的问话。

  八桥低头看了看自己的肚子，又抬起头。

  “我饿了。”

  “……”

  “依姬小姐，你有没有吃的？”

四
  “没有。”

  “没有？！”

  “我又不是来野餐的。”

  “可是我从刚才开始一直在教你笑诶！”

  “所以呢？”

  “所以我饿了！”八桥理直气壮地宣布。这句话倒真给依姬问住了，一时竟不知道该怎么回答。

  她看着八桥那副可怜巴巴的模样，突然想起丰姬之前在通讯里说的话。

——“我还给你准备了一点东西，就放在你身上了。”

  依姬立即检查衣服的所有口袋，果然摸到了一个纸包。她把纸包拿了出来。

  “这是什么？是好吃的吗？”

  打开之后，里面整整齐齐地摆放着几块精致的和菓子，筝形，粉色果肉内馅，看起来十分诱人。

  “哇！”八桥凑了上去，眼睛顿时亮了起来，咕咚地吞着口水。

  依姬看着手中的点心，眉头轻轻一皱。

  “姐姐大人……居然这都准备好了吗。”

  “那……那我可以吃吗？”没有理会依姬的自言自语，此时八桥只想填饱自己的肚子。

  “吃吧，你全部吃了也没关系，我不饿。”依姬将点心放在桌子上，推过去。

  “谢谢依姬小姐！”

  八桥毫不客气地坐下，伸手拿起一块，咬了一口，柔软香糯的外皮包裹饱满鲜甜的白桃果肉让八桥胃口大开，狼吞虎咽地消灭了第一个，准备去拿第二个的时候，动作便突然停了下来。

  “……等一下。”

  “怎么了？”

  “这个……”八桥把点心举了起来，“这个是‘我’吧？”

  “什么意思？”依姬不明白她想表达什么。

  “这个和菓子的名字啊！”八桥兴奋地举着手里的点心给依姬看，“八桥啊！八桥！”

  “……”

  依姬也低头看了一眼，吃了一惊。她当然知道这种和菓子的名字，只是在她心里一直以“小妖怪”“地上的付丧神”来代称八桥，一时没把这和菓子和八桥的名字对上号来。

  更让她意外的是，自己的姐姐大人居然会特意准备这个——能精准对上被拐来的妖怪的名字的点心。

  看起来姐姐大人并不是随便从街上抓来的小妖怪呢。

  ……那姐姐大人是从什么时候开始找人的？

  还没等依姬这边思考出什么眉目，八桥兴奋的声音又响了起来。

  “我的名字叫八桥，结果你的姐姐给你准备的点心也是八桥！这也太巧了吧！”

  “……”

  不得不承认，依姬也有些怀疑，这究竟是不是巧合。

  但看着八桥吃得那么开心，依姬最终也没有多说什么。

  “慢一点。”

  “唔嗯！”八桥嘴里塞着点心，一边用含糊不清的声音地应了一声，一边又拿起了下一块准备往嘴里塞。

  “太好吃了！我从来没吃过这么美味的点心！”

  “慢一点。”

  “真的很好吃！好想带回去给姐姐和雷鼓姐都尝尝！”

  “我知道了，所以慢一点。”

  “软软的，甜甜的，而且还有一种很特别的香味……啊对对，和你姐姐身上的味道好像！你姐姐身上的味道我也很喜欢，而且……”

  “都说了我已经知道了，你可以慢慢吃。”

  “可是这么好吃，不马上进入胃里的话真是对它的不尊重！话说依姬小姐，你们家还有这种点心吗，我要根据这个事实决定要不要留几块……”

  八桥的嘴巴没停过——一边继续往嘴里塞着，把两颊撑得鼓囊囊，一边又眉飞色舞地叽叽喳喳个没完没了。食物的残渣有的沾在嘴巴，有的掉在衣服上，桌子上更是到处都是，显得滑稽又潦草。

  依姬看着她逐渐变得凌乱的吃相，眉头又皱了起来。贵族出身的她，从小被教导周到的餐桌礼仪。重视礼法的依姬，历来严格要求自己，对周围人更是毫不留情。想当初灵梦留宿家中的时候，自己对她餐桌上的不雅行为也没容忍过。

  “……八桥小姐。”

  “嗯？”

  “请注意吃相。”依姬将手放在膝上，淡淡地说着。她想尽量让自己看起来冷静一点，但看着八桥僵住的笑容，自己脸上应该写满了嫌弃吧。

  ——可是，自己又没有错。对待这种情况，就是应该严厉一点。

  想到这里，依姬又挺了挺脊背。

  “不要吃得太急，不要把嘴里塞得太满，也不要一边说话一边吃。”依姬慢慢地说着，语气并不是太好，“就算是我手下最没规矩的月兔，也知道‘食不言寝不语’这个基本规矩吧。难道地上的妖怪都像你一样，吃东西吃得这么粗鲁吗？”她盯着八桥有些惊慌的眼睛，没有丝毫让步，认真地说道，“吃东西的时候就好好吃东西，这是基本的礼仪，难道没人教过你吗？”

  “……”

  八桥停止了咀嚼，呆呆地看着依姬。她看起来并没有很好地去消化依姬的话，反而垂下了头，似乎拼命忍耐着什么。

  慢慢地，她把嘴里的东西尽数咽下去，又抬起头，用手擦了擦眼角，大声说道：“我只是真的觉得这个点心很好吃……想和依姬小姐分享我的心情，而且，我也是真的饿了啊！依姬小姐有必要说得这么难听吗？只是吃点心而已，有必要有这么多规矩吗？”

  “怎么会没必要？所以说你们地上妖怪真是什么都不懂……比起我那荒谬的妹妹改造，恐怕你更需要学习什么叫做‘礼仪’吧。”依姬“哼”了一声，满不在乎地说道。

  “啪！”

  八桥双手重重地拍在桌子上，站了起来。

  “依姬小姐！”

  “嗯？”

  “我现在理解丰姬小姐的求助了。你真的——一点都不可爱！”

  “……！”依姬愣了一下。还没等她说什么，八桥已经转过身，气呼呼地朝大树跑去。

  “我不和你玩了！”

  “喂！”

  八桥没有理会依姬的呼唤。很快，她的身影便消失在树的背面。

  依姬留在原地，看着桌上还包还没有吃完的和菓子，又抬头看了看八桥离开的方向。

  “……”

  她不认为自己刚才做错了什么。无论从礼仪还是规矩来说，她的提醒都没有任何问题。

  可是……为什么事情会变成这样？

  依姬感觉心中很疲惫。处理一个陌生人的情绪，似乎比面对敌人还要困难。

  她再次打开电脑，按下姐姐的通讯键。

  这次通讯又很快接通了。不过画面中出现的却不只是丰姬。

  “啊，依姬。”丰姬笑着向她挥手，画面的另一半是和丰姬坐在一起的堀川雷鼓，她也把头探过来，大方地和依姬打招呼。

  “哟，妹妹小姐。”

  “你好。你就是雷鼓小姐吧？”

  “是的哦。”雷鼓笑着，“和八桥相处的怎么样？这孩子没给你添麻烦吧？”

  依姬沉默了几秒。

  “抱歉……事情变得很糟糕。”

  丰姬和雷鼓对视了一眼：“怎么回事？”

  “姐姐大人，请现在就把八桥小姐接回去。”

  “诶？”

  “我……实在无法和她相处。”

  “为什么？”

  “她太……”依姬按了按额角，“太随意了，我招架不了。”

  丰姬看着罕见的亲口认栽的妹妹，忍不住笑了：“这不是很好吗？”

  “哪里好了？”

  “依姬，你平时就是太一板一眼了。”

  “……”

  “八桥小姐只是想和你亲近一点而已呀。”

  “是么？可我觉得因为姐姐大人你那莫名其妙的要求，我们可是没办法和睦相处呢。”依姬毫不客气地回击，“她刚刚教我怎么笑，我照她说的都做了，她怎么都不满意。”

  “哈哈哈哈！”

  这回是雷鼓，她一下就笑出了声。

  依姬脸色微微发沉。

  “雷鼓小姐？有什么好笑的？”

  “抱歉抱歉。”雷鼓捂着嘴，却明显还是在笑。

  丰姬也忍着笑意说道：“虽然我不在现场，但我觉得，八桥应该没问题哦。”

  “姐姐大人！”

  “看吧，依姬，你太严肃了。”

  “这不是我是否严肃的问题。”

  “当然是。”丰姬轻轻叹了口气，语气却依旧温和，“依姬，你有没有想过，八桥只是想和你成为朋友呢？”

  “……”

  依姬没有说话。

  “她不认识月之都，也不认识你和我，更不知道你平时是什么样的人。对她来说，你只是我拜托要关照的人，是一个正在操心的姐姐的妹妹哦。”

  “她主动把自己觉得好的东西告诉你，想让你也拥有她拥有的东西，这其实是在表达她的亲近呢！”

  依姬低下头。

  “可是……我刚刚只是提醒她注意吃相，她就生气地跑开了。”

  “嗯……”

  “这又有什么问题？”

  “嗯……也许没有什么大问题。”丰姬笑了笑，“虽然我还是不知道具体发生了什么，但这百分百也是依姬的问题哦。和别人的日常相处，你不用把每件事都追求的那么标准呀。还是对一个第一次见面的人。”

  “……”

  “偶尔睁一只眼闭一只眼，也没什么不好。”

  看着依姬又沉默了，雷鼓忽然开口：“我倒觉得丰姬说得有道理。”

  “雷鼓小姐……也这么认为？”

  “嗯。”雷鼓笑着说道，“我知道，我家八桥那孩子，平时冒冒失失的，还吵吵闹闹的，但她没有什么坏心眼。这些日子的演艺生涯，她对每个新遇到的人都怀抱着成为朋友的期待哦。要是真的因为你刚刚说了什么难过地跑回来……”

  她故意停顿了一下，随后露出了一个意味深长的笑容。

  “我可不会放过你哦。”

  “……雷鼓小姐，请不要开这种玩笑。”

  “哈哈，也许是这样呢？”雷鼓笑得更加开心，“反正如果我家八桥哭着跑回来，弁弁也会吵闹个没完没了呢。我这个当前辈的，可得替她讨个说法。”

  “……”

  依姬一时无言，似乎在思考着什么。丰姬温柔地看着她。

  “所以啊，小依。”丰姬的语气一下子柔软下来，像在哄自己犯了错的妹妹，“去把八桥找回来吧。姐姐大人会替你应付这个难缠的前辈的！”

  “……”

  依姬低下头，看着面前的电脑，通讯界面渐渐暗下去，四周重新恢复了寂静。

  最终，她轻轻叹了口气。

  “……真是的。”

  她把电脑重新收好，抬起头，看向八桥离开的方向。

  她还是不觉得自己刚才有什么错，但姐姐和雷鼓小姐说得也有道理。既然八桥没有恶意，而她又是姐姐亲自带来的客人，那么自己作为主人，至少不应该因为这样一点小事就把她丢在这里不管。

  更何况……

  那个孩子刚才明明还笑得那么开心。

  “……要我主动道歉吗？”依姬轻声自语。说实话，这比让她面对一场战斗还要让她感到棘手。

  可是……

  “算了。”她站起身，整理了一下衣襟，神情重新恢复了平静。

  “先去找她再说。”

    于是，月之都骄傲的公主，最严谨的防卫者，正一脸窘迫地准备出发，只为了哄一个生闷气的付丧神。

  五
  八桥其实并没有跑远。

  准确地说，她只是赌气飞到了那棵桃树上。她骑在一根粗壮的树枝上，背靠着树干，两条腿悬在半空中踢来踢去，嘴里还念念有词地抱怨着刚才发生的一切。

  “真是的……只是说了几句话，有什么好认真的嘛。”她越想越觉得委屈，把脸扭向一旁，决定暂时不理那个一本正经的月之使者。

  可就在这时，面前忽然传来一道平静的声音。

  “八桥小姐。”

  “呀！”八桥猛地回过头，差点从树枝上跌下去。

  依姬不知什么时候已经站在了她面前。她的两只脚稳稳踩在面前的树枝上，衣裙随着动作微微摆动，神情依旧是一如既往的端正严肃，仿佛一瞬间就无声无息地到十几米高的树上来根本算不上费解的事情。

  “依、依姬小姐？！”八桥瞪大了眼睛，“你怎么上来的？”

  “就这样上来的。”

  “可是……你什么时候上来的？”

  “就在你说‘有什么好认真的’时候。”

  “这么快？！”八桥张大了嘴巴。

  依姬稍稍抬起下巴，语气中带着一点不容置疑的傲气：“我好歹是月之使者的首领，如果连一棵树都能拦住我，岂不是太丢人了？”

  “……”八桥张了张嘴。她觉得好像也没有什么不对。毕竟眼前这个人可是月之都的守卫者，刚刚还说什么手下有月兔，听起来就是那种把树枝设置成训练场的人。

  “哼。”不过八桥很快又想起了自己正在赌气，于是立刻别过脸去，“那你还追过来干什么？”

  “……”

  “我这么不像样，你干嘛还管我？”八桥故意把声音说得阴阳怪气，同时偷偷瞄了依姬一眼。

  依姬没有立即回答。

  她想起了丰姬刚刚对自己说的话。

  ——她主动把自己觉得好的东西告诉你，想让你也拥有她拥有的东西，这其实是在表达她的亲近呢！

  又想起雷鼓最后那句半开玩笑、半认真的话。

  ——要是真的因为你刚刚说了什么难过地跑回来……我可不会放过你哦。

  “……抱歉。”

  “诶？”八桥没意料到依姬会这么说。或者说，她没想过，面前这个初见面就把态度强硬到现在的公主大人还会道歉。

  依姬的视线落在另一侧，没有看她。

  “刚才的事情，是我说得太过分了。”她的声音依旧平静，可仔细听去，却能察觉出一丝不太自然的僵硬。“我承认，我的确不太习惯和别人以那样的方式相处。你之前想教我怎么笑……本意也是为了我姐姐……也为了让我不要那么严肃。所以……”

  “对不起。”

  “嗯……嗯……”

  八桥脸上泌出了汗珠。她原本还想着继续赌气，可看到依姬这副模样，反而不知道该说什么了。

  依姬依旧没有看她，只是稍稍把脸别回来。

  “不过，我提醒你注意吃相，也并不是因为讨厌你。”

  “唔！”

  “我只是觉得那样不太合适。”依姬语气又恢复了一贯的认真，“所以，我并不认为自己刚才的想法是错的。”

  “呜……”八桥的嘴角开始微微抽动。

  “但我确实态度和用词太过分了，以后会注意的。”依姬终于转过脸来，盯着八桥的眼睛，低下头，“对不起，请原谅我。”

  下一刻，抬起头来的依姬却发现八桥正死死咬着嘴唇，肩膀一颤一颤的。

  “……你怎么了？”依姬疑惑地看着她。

  “没……没有。”八桥的声音有些发颤。

  “真的？”

  “真的……”

  依姬皱起眉：“那你为什么一直在笑？”

  “噗……”八桥终于没忍住，“哈哈哈哈哈哈！”清脆的笑声顿时在树冠间响了起来。

  依姬没想到八桥会是这个反应，脸上一阵青一阵白的。

  “有什么好笑的？”

  “哈哈……对不起！我真的不是故意的！”八桥笑得眼泪都快出来了，一边捂着肚子一边说道：“可是……可是……依姬小姐你刚才的样子真的好可爱！”

  “……可爱？”什么意思？她刚刚跑走的时候还不是说我一点也不可爱吗？依姬彻底迷惑了。她实在看不懂这个小妖怪的心思。

  “这哪里可爱了？”

  “就是很可爱啊！”八桥擦了擦眼角，“依姬小姐明明就是想道歉，却还要一直强调自己没有错；明明不好意思看我，却还要装得特别认真……这不是很可爱吗？”

  “……”依姬完全无法理解。在她看来，这明明只是正常地承认自己的言行有需要调整的地方而已，为什么会是“可爱”？她思考了片刻，最终还是没能得出答案。

  “……算了。”依姬叹了口气。她放弃尝试理解这个付丧神的脑回路了。

  “我们下去吧。”

  “好！”八桥这一次倒是答应得很干脆。

  两人从树上跃下，稳稳落在柔软的白色地面上。

  八桥拍了拍衣服，又看向依姬。

  “那个……”

  “嗯？”

  “刚才我也有不对的地方。”八桥不好意思地挠了挠头。“我确实不太文雅……不应该因为你提醒我吃东西的样子，就赌气跑掉。”

  依姬摇摇头：“你知道我没有恶意就好。”

  “嘿嘿……所以，为了赔礼道歉，我决定给你看一样厉害的东西！”

  “什么？”

  “我的表演！”八桥说完，便兴奋地退开几步，“你站在那里看就好！这可是幻想乡好评如潮的表演哦！其他人想看是要买票的。而我现在免费表演给依姬小姐看哦！”

  依姬虽然不知道她想做什么，但还是听话地站在原地，等待八桥的表演。

  八桥伸出手，七道红光织成的琴弦穿过八桥的手，在空气中悄然浮现，围绕着八桥的裙子构成一幅奇妙的图景。八桥拨弄了一下弦，一道乐声随即响起，那是属于古琴的声音。

  可仅仅几个音符之后，依姬便察觉到了不对。琴声依旧清脆，却不再像传统的古琴曲那样沉静悠远，而是迅速变得轻快明亮，节奏仿佛拥有自己的生命一般不断跃动。

  紧接着，八桥也随琴声动了起来。她的动作轻盈而活泼，时而旋转，时而跳跃，裙摆随着动作飞扬，她那毫无保留的笑容与围绕着她、与她一同起舞的琴弦相映成趣，为她的舞蹈染上了明快的色彩。

  ——笑容。

  八桥脸上的笑容充满了陶醉和喜悦。和依姬刚刚刻意挤出来的笑不一样，那是因完全沉浸于自己划定的舞台，而发自内心的快乐。

  依姬不知不觉看得出了神。她曾见过无数种战斗，也研究过月之都最精密的训练与最严苛的技艺——可眼前的景象依旧令她感到新奇。

  古琴这种古老的乐器，怎么能够如此流畅地演奏出这种充满活力的流行舞曲？琴声与动作之间没有半点违和感，甚至让人觉得，它们本来就应该如此。

  一曲终了，八桥最后一个动作定格，随后轻轻一转身，笑着对依姬鞠了一躬。

  “怎么样？”

  “……很精彩。”这是依姬发自内心的称赞。

  八桥顿时露出得意的表情。

  “嘿嘿，我就知道！”

  “不过……”依姬看向她，“古琴这种乐器，竟然也能演奏出这样的风格，我确实没有想到。”

  “雷鼓姐告诉我们，要学习新鲜的东西！”八桥得意地晃了晃脑袋，“雷鼓姐教过我们很多呢！”

   “堀川雷鼓小姐？”

  “嗯！”八桥点点头，“她告诉我，技巧当然很重要，可是最重要的不是这个。”

  “那是什么？”

  “心意。”八桥认真地说道，“如果只是照着业界标准去演奏，就算每一个音都没有错，也只能算是一场常规的演奏吧！可是，如果想让别人真心喜欢你的演出，就必须把自己的心情放进去。”八桥指了指自己的心，一副意犹未尽的样子，仿佛还在回味刚刚的舞台。

  “开心的时候就要开心，想跳舞的时候就跟着音乐尽情地摇摆起来，想让大家笑的时候，自己必须第一个笑出来！”这样说着，八桥又笑了起来。她真是一个很爱笑的妖怪呢，依姬这么想着。

“只要是自己真正想表达的东西，就不要保留，把它们统统展示出来！什么规矩都把它抛在一边，跟随自己感情的指引就好了！”

  “抛弃规矩，跟随自己的感情……”

  依姬低声重复了一遍。这一刻，她仿佛终于明白了丰姬把八桥带到这里“改造”自己的用意。

    姐姐真正想让她改变的，是自己那种过于紧绷的处世方式。她尚且年幼的时候，就崇拜自己的恩师，月之都的大贤者八意永琳，励志向她学习，做周围人眼中无可挑剔的榜样。但是，自从师匠被月都通缉后，自己和姐姐也总是没来由地遭受异样眼光的审视。

  自那时起，她更是严苛地要求自己：每一步都要正确，每一句话都要合乎规矩，每一个表情都要恰到好处，不要落人口舌，要让所有人都承认自己的优秀。

  可这样一来，最自然的感情反而被压缩了起来，藏进了内心的最深处。

    八桥刚才说得没错，自己一直忽视了一些最简单的道理。身处自己宁愿奉献一切也要守护的家园，和相亲相爱的姐姐大人相处的每一天，就应该自由自在地笑着。那展露给外人的笑容即使再完美无瑕，不是发自内心，就失去了笑容本身的意义。或许，姐姐大人的目的就是这么简单吧，让自己坦率面对自己的心情。

  依姬忽然轻轻笑了一下。

  她没有考虑其他的，或许只是想到了自己居然这么笨蛋，所以笑了。

  “谢谢你，八桥小姐。”

  “诶？”

  “你的指点，我明白了。”

  “我……？指点……？”八桥显然没有想到会得到这样的评价。

  “嗯。”依姬点点头，“姐姐大人给你的委托，你出色地完成了呢。这可是我认可的。”

  “嘿嘿……”八桥挠了挠头。她虽然还是不太明白依姬究竟明白了什么，却突然觉得心里暖暖的。能帮到依姬小姐真是太好了。

  而且……她们现在应该算是朋友了吧？想到这里，八桥的脸上又浮现出灿烂的笑容。

  “依姬小姐！”

  “嗯？”

  “我们是朋友了吗？”八桥的眼睛亮晶晶的，“那……我可以叫你‘依姬’了吗？”

  “不行！”

  “诶诶！”八桥有些石化了。为什么这么快就拒绝了！

  “……太难为情了。请让我先适应一下吧。”依姬别过头，八桥还是看见了她那微微发烫的脸颊。

  “依姬真是好可爱呢！”

  “请不要这么说了！”

  “没关系哦，依姬也可以叫我‘八桥’。”八桥走上前，握住了依姬的手，“能交到依姬这样的朋友，我很开心！我有一个公主朋友了呢，我回家会告诉弁弁，她一定会羡慕我的！”

  看着八桥兴奋地说个没完，依姬也不由得再次露出了微笑。她忽然觉得，姐姐大人这一次虽然做得有些出格……但似乎，也并不是一件坏事。

六
  约定的时间终于到了。

  寂静的白色空间里，忽然传来了一阵脚步声。八桥抬起头，只见不远处，一道熟悉的身影缓缓走来。那名披着斗篷、曾经将她带到这里的女人，如今已摘下了兜帽，露出了那张与视频里别无二致的温柔笑意的脸。

  “八桥，该回去了哦～”

  “啊……”听见这句话，八桥脸上的笑容明显停了一拍。能够回到弁弁和雷鼓的身边固然高兴，可真正听到这句话的时候，心里还是莫名地空了一块。

  她回头看了看身后的依姬，又低头看了看脚下柔软的白色地面，仿佛短短的几个小时里，这个原本陌生得让她摸不着头脑的地方，离别之时竟有几分舍不得。

   “这么快就要回去了吗？”

  “已经比约定的时间晚了一点点了呢。”丰姬笑眯眯地说道，“再不回去的话，弁弁小姐和雷鼓小姐恐怕就要担心了。”

  “说得也是……”八桥虽然嘴上答应着，却还是磨磨蹭蹭地走到了依姬面前。她看着眼前那个依旧站得笔直、神情比起刚见面时却柔和了许多的月之民，忽然有些不知道该说什么。最后，她还是露出了那个熟悉的灿烂的笑容。

  “依姬小姐，谢谢你！”

  “……嗯。”依姬轻轻点了点头。

  “以后有机会的话，一定要来看我的演出哦！要专门给我应援哦！”八桥不舍得把目光移开，倒退着挥挥手，退到了丰姬身边。

  “依姬小姐，再见——！”

  “再见。”依姬也抬起手，朝她挥了挥。只是这个动作对于一向拘谨的她来说，似乎多少还是显得有些不太自然。她思考了一下应该怎样表达才算合适，最后才有些笨拙地说道：“希望你今后的演出能够顺利……也希望你能一直演奏自己喜欢的音乐。”

  八桥愣了一下，随即笑得更加开心。

  “嗯！”

  她再次用力挥了挥手。

  “那就约好了！”下一刻，八桥就消失在了空间里。

  “……约好了。”

  看着这一幕，丰姬忍不住捂着嘴笑了起来。

  “哎呀呀，看来这次的改造很成功呢。”

  “姐姐大人……”依姬的脸一下子就阴云密布。

  “以后我家小依也会越来越可爱了吧？”丰姬假装没看见依姬脸上的阴霾，反而直接用手戳了戳依姬的脸。

  “请不要擅自决定这种事情，太任性了。”依姬无奈地看着自己的姐姐，语气里虽然带着几分嗔怪，却已经没有了先前那种明显的抗拒。

  她稍稍停顿了一下，又轻声说道：“不过……姐姐大人的心意，我明白了。”

  “是这样吗？”

  “虽然我并不赞成姐姐大人擅自把别人带到异空间这种做法，但是……”依姬垂下眼眸，想起和八桥相处的点点滴滴，嘴角不自觉地浮现出一丝很浅的笑意，“如果是为了让我能够多接触一些不同的人，学着放松一些，那么，我想这也并不是一件坏事。”

  她抬起头，神情比以往温柔了许多。“以后，我会试着不在姐妹之间相处的时候，不加入那么多紧张感。”

  “哎呀。”丰姬的眼睛顿时弯了起来。“这不是已经变得很可爱了吗？”

  “姐姐大人。”依姬无奈地叹了口气，随即像是突然想到了什么，目光落在了丰姬身上。

  “不过，我倒是有一件事情想问姐姐。”

  “什么？”

  “刚刚雷鼓小姐在通讯中，一副很担心八桥小姐的模样。那你到底是怎么说服雷鼓小姐，把八桥借给你的？”

  “……唔嗯！”

  这下，倒是轮到丰姬脸上的笑容凝固了。

  “……嗯？”依姬敏锐地捕捉到了姐姐这一瞬间的迟疑，“怎么了？”

  “没、没什么。”丰姬轻轻咳了一声，脸上重新挂上笑容，只是怎么看都有点心虚。

  “如果告诉你的话，你可不要生气哦？”

  “我是姐姐大人的妹妹。”依姬的语气平静而认真，像是在陈述一件再理所当然不过的事情。“就当是我今天的课堂收获运用吧，我会用妹妹的立场去包容姐姐。”

  “真的？”

  “……至少在听完之前，我会这样做。”

  丰姬听着，终于忍不住笑了出来：“那就好。”说着，她从怀里取出了那个东西——一个盒子。

  依姬看着那个盒子，心中忽然升起了一股不太好的预感。

  “这是……”

  “……依姬自己打开看看吧。”丰姬将盒子递了过去。

  依姬接过盒子，迟疑片刻，还是将它缓缓打开。

  下一刻，她的表情就僵在了脸上。

  与此同时，另一边——

  八桥终于回到了雷鼓接待室。她刚站在熟悉的地板上，一道身影便猛地扑了过来。

  “八桥！”

  “姐姐！”

  弁弁紧紧抓住妹妹的肩膀，上上下下仔细打量着她，确认她没有缺胳膊少腿之后，才终于松了一口气。

  “你总算回来了！听说你和月之民的妹妹吵架了，你没事吧？没有被做什么奇奇怪怪的事情吧？”弁弁一副“她不会拆了你又把你重装回去”的恐怖表情。

  “哈哈，这个嘛……”八桥挠了挠头。不知道为什么姐姐会有那些奇怪的想法，难道是最近演出时和人里卖药的兔子接触多了的原因？

  “说来话长！”

  八桥把在异空间的事情一股脑说了出来。从自己最开始的不知所措，到第一次见到依姬，再到两个人因为笑容和点心闹别扭，最后又和好，以及自己为依姬演奏的那一场特别的演出……说到最后，八桥的眼睛都亮了起来。

  “姐姐，我跟你说，依姬其实是个很好的人！”

  “是吗？”

  “嗯！虽然一开始看起来超级严肃，讲话也特别正经，可是她其实很可爱的。”八桥说着，脸上浮现出期待的笑容，“等下次有机会见面，我一定要让她来看我的演出。到时候我一定要在给她留一个最好的位置！”

  弁弁看着兴高采烈的妹妹，也忍不住露出了笑容：“看来你交到了一个不错的朋友呢。”

  “嘿嘿，那当然！”八桥得意地叉起腰，“而且我还教会了她怎么笑！”

  “你？”

  “当然是我！”

  “……为什么我突然有点担心依姬小姐？”

  “喂！姐姐！什么意思嘛！”

  姐妹两人笑着闹成一团。

  “哟，八桥，欢迎回家。”待弁弁确认完她想听的事情放下心来，一旁的雷鼓才终于出声。看着八桥的笑脸，表面上风平浪静的雷鼓，心里的石头才算落了地。

  八桥忽然又想起了什么。她托着下巴，露出了若有所思的表情。

  “对了，说起来，雷鼓姐当时为什么那么爽快地答应让我跟丰姬小姐走来着？我记得丰姬小姐给雷鼓姐看了一个盒子……”

  弁弁的表情顿时变得有些微妙。

  “怎么了？”

  “没什么。”雷鼓笑着替弁弁回答，“至于那个盒子里有什么嘛……”

  听完雷鼓揭晓的答案，八桥听完之后，整个人愣了几秒，顿时记忆中几个疑惑的地方全部串联起来了。

  “……”她回过神来，然后——

  “哈哈哈哈哈哈哈哈！”整个接待室里顿时充满了八桥毫无顾忌的笑声。

  镜头回到绵月姐妹这边——

  依姬双手颤抖地抱着盒子。盒子里，塞满了堀莉兹姆利巴乐团的演出门票，还有九十九巡演的门票，以及一些明显不是普通观众能够轻易得到的限量特典，最刺眼最让依姬无法移开目光的，是各种各样带签名的合影照片。照片上除了雷鼓、八桥，还有一些自己没见过的演奏者，而她们旁边那个共同的、乔装打扮的少女，依姬一眼就认出来是自己的姐姐。

  而且，数量还相当可观，与每个人都有好几种不同的照片。

  “这……这都是什么？”

  “讨厌啦~依姬明明看出来啦。”丰姬挥了一下手，试图掩饰尴尬的氛围。

  “我当然知道这是什么……”依姬的声音也开始和手一样抖了，“我的意思是……为什么会有……而且有这么多？”

  “因为很精彩嘛。”丰姬决定惯例蒙混过关，可她现在的语气，比刚刚道歉和告白的依姬还要干巴巴。

  “……”依姬沉默了。她终于想起了一些过去自己曾经觉得奇怪的事情：姐姐偶尔莫名其妙地在月都找不到人。而那些她曾经无数次追问过、却总被姐姐用各种理由糊弄过去的行程……

  依姬又想起了八桥反复确认的疑惑。熟悉的面容，熟悉的味道……还有提前准备好的“八桥”点心。

  原来如此。原来如此！

  “姐……姐……大……人……”依姬慢慢抬起头，目光缓缓定在丰姬脸上。

  “那个……依姬，你先听我解释——”

  “姐姐大人——！！！”白色空间中，响起了依姬前所未有的大喊。

  看来，这一次的“妹妹改造计划”，成功了一大半……但丰姬自己，大概也要付出一点代价了。可喜可贺，可喜可贺。

零（乐团篇）
  一般来说，堀川雷鼓一般会在工作室里忙碌。比如操心下一次公演的内容，或者安排几天乐团成员的日程，再者往乐团的日常运营里塞塞新意思，还有模拟下一次向河童订购练习室设施、粉丝物料的清单——去外界冒险寻找魔力来源时学到的现代运营知识真有用吧。总之，作为幻想乡的热门表演组合——堀莉兹姆利巴乐团那成熟可靠的队长，雷鼓每天都有忙不完的事情。

  但今天不一样——准确说是每周的这个时间不一样，无论有多少繁重的事务，这天的安排都雷打不变。雷鼓坐在接待室里，沙发旁的桌子上摆着小巧玲珑的糕点，似乎在等待什么人似的。

  这是那两位幻想乡同样小有名气的付丧神奏者，九十九姐妹每周定期来拜访的日子。

  也许会有人好奇，这对姐妹前往是会带来什么重要的情报吗，值得日理万机的堀川队长每周都要特意腾出时间会见？其实，和那些都没有关系，仅仅只是因为——姐妹俩都是堀川雷鼓重要的人。

  “雷鼓姐——我们来了哦！”

  “打扰了。”

  没有敲门的环节，八桥大咧咧地推开门，热情地打着招呼；弁弁紧跟其后，与八桥相对，矜持地说着礼貌的前言。姐姐真是的，明明比谁都更想见到雷鼓姐，如果可以，她也许真想住在雷鼓姐身边，可见了面反而还不忘自己那“冷静成熟”的人设！八桥这么想。

  堀川雷鼓看着一前一后走进来的两位乐器付丧神，脸上浮现出微笑。

  “哟！又是好久不见了，弁弁，八桥。”

  九十九姐妹前来，从来没什么特别的目的，只是因为她们想见雷鼓了——虽然对雷鼓来说，这番理由足矣，足够让她在前一天加班加点把工作超额完成，只为能留出足够清闲的一天与九十九姐妹相处。

  一周一见倒也不是什么很低的频率，但相比以前，相比堀川雷鼓加入堀莉兹姆利巴、九十九组合独立的以前，相比三人形影不离的以前，已经算是长期的分离了。

  对九十九姐妹来说，雷鼓是给予了她们第二次生命的人；对雷鼓来说，九十九姐妹是自她再度以自由的姿态回到幻想乡之后，一直跟随在身边的人。她们都是彼此的至亲至近之人，以至于现在为了事业暂时分开甚至成为名义上的竞争对手，她们仍会特意挑一天时间见面，什么都不干也好，对她们来说，能和彼此坐在一起， 聊聊天、听听最近有什么有趣的演出，或者干脆拿起乐器胡乱试上一段，都算得上是很快乐的事情。

  说到底，也只是名义上的独立。九十九姐妹的运营经验远不如雷鼓，平日里没少得到雷鼓私心的关照，从雷鼓这获得演出的灵感。工作处的走廊上，也以“激励鞭策”为由，贴上了九十九组合巡演的海报，引得现乐团成员的前队长露娜萨颇有微词。不过在八桥看来，她只是吃醋了而已。

  反正，对于三人而言，强烈的羁绊是不能被现实因素冲散的存在，正如雷鼓特意为她们留出的这天一般。

  “所以说啊，我觉得那一场的灯光效果特别棒！河童的技术真是太厉害了！”八桥兴致勃勃地比划着手，回忆着几天前堀莉兹姆利巴在夜间太阳花田赢得满场喝彩的演出，“尤其是最后那一下，整个舞台突然暗下来，然后雷鼓姐的鼓点一响——砰！气氛一下子就起来了！”

  “你关注的重点为什么总是这些奇奇怪怪的地方？”弁弁无奈地看着自己的妹妹。

  “哪里奇怪了？舞台效果也是演出的一部分嘛！”

  “是吗——可是我们上一次演出，你还因为觉得灯光太漂亮，差点忘了自己什么时候该进拍。”

  “呃……”八桥的声音顿时弱了下来。

  雷鼓坐在一旁，忍不住笑出了声：“哈哈哈，八桥，我也记得那回事哦。虽然你临场应变的本领不错，可是瞒不过我的眼睛呢。真是的，不能没了有我就跟不上节拍啊。”

  “雷鼓姐，你怎么也这样！”八桥不服气地鼓起脸颊，“这也不能全怪我呀！我还没完全适应你说的什么什么‘现代偶像风’呢，要保持演奏和舞蹈的协调一点也不容易好吗——”

  “是呢，笨蛋八桥是这样的，我可是出色地完了任务呢。”

  “姐姐才是笨蛋！姐姐只是想让雷鼓姐夸你吧，笨蛋笨蛋笨蛋！”

  “八桥才是笨蛋笨蛋笨蛋！”

   “哈哈哈……”

  三个人就这样笑成了一团。接待室里的充满了一如既往的欢快的空气，直到那扇门被人轻轻推开。

  “打扰了。”

  一道陌生的声音传来。三个人同时转过头。

  站在门口的是一名披着斗篷的少女。她有着一头在灯光下格外耀眼的金色长发，斗篷的兜帽将大半脸遮掩其中，刻意模糊了面容，只展露出一抹温和的笑意。她看上去并没有什么敌意，甚至可以说态度相当自然，仿佛只是恰好路过这里，然后顺手推开门进来拜访一样。

  姐妹对视一眼，理解不了现在是什么情况，有双双把目光投向雷鼓，像是在问“怎么办”。

  雷鼓倒是依然稳重，眯着眼睛却也没遗漏了笑容，细细打量着这位不速之客。

  “请问，有预约吗？”雷鼓语气依旧客气，脸上的笑意也没有丝毫变化，“没有预约就进来的话，不符合我们对粉丝的管理标准呢，会让我们有些困扰哦。”

  斗篷少女却没有立即回答。“预约吗？这个嘛……”她微微歪了歪脑袋，像是在认真思考一个非常重要的问题，随后又丝滑地露出了一个若无其事的笑容。

  “为什么呢，大约是今天的风景很好，所以我就跟着感觉走过来啦。”

  “……”八桥眨了眨眼睛。弁弁也沉默了片刻。

  雷鼓脸上的表情倒是没什么变化。她点点头：“原来如此……那么，你确实不是因为预约才来的。”

  “是啊。”

  “那我能问问你为什么会来到这里吗？”

  “当然可以。”少女回答得十分干脆，可下一句话却又轻飘飘地绕了过去，“因为我知道这里有非常棒的音乐，所以忍不住想来看看。”

  “……”八桥忍不住悄悄看向弁弁，却发现弁弁也一脸苦相地看着自己，两姐妹就这样默契地交换了一个眼神。她们虽然没有说话，但意思已经非常明显了——这个人，说话真的很圆滑。

  但下一刻，斗篷少女却开始认真夸赞起她们的演出。

  “我是堀莉兹姆利巴乐团最早的几个粉丝之一哦！雷鼓大人对于节奏与舞台气氛的把握让我总是沉浸其中，而且堀莉兹姆利巴乐团的演出总是充满活力，让人看着就感觉沉闷了一天自己也被激活了一般呢。”

  接着她转向九十九姐妹。虽然八桥看不见她的脸，但觉得她一定在用炽热的目光看着自己和姐姐。

  “弁弁小姐和八桥小姐，你们姐妹两人的演出也非常有意思呢。”

  “真的吗？”八桥的眼睛一下子亮了起来。

  “当然。”斗篷少女笑着点头，“前几轮演出，古典乐器和现代偶像风的融合很棒呢。尤其是上一次八桥妹妹在最后灯光环节的巧思设计更是让我觉得眼前一亮呢。”

  “唔！”

  “噗！”

  看着拼命忍住笑的弁弁，八桥的脸涨得通红。明明是失误却被当做舞台设计的一环，这也太误会了吧！

  “嘿嘿……”可八桥还是露出了笑容。毕竟，对于音乐人而言，自己的演出能够被认真欣赏，本身就是一件令人高兴的事情。

  “咚、咚。”

  只是雷鼓的手指却轻轻敲了敲桌面，把八桥从畅想拉回了现实。

  “夸得这么详细。”她看着面前的斗篷少女，“看来你对我们很了解呢。”

  “因为我是你们的粉丝嘛，每场演出都看哦。”

  “粉丝？”

  “是的哦。”斗篷少女笑得十分自然。

  雷鼓也笑了：“那么，既然是粉丝，应该不会只是为了夸我们几句就特意跑到这里来吧？”

  空气安静了一瞬。

  八桥和弁弁又相视一眼，感叹不愧是雷鼓姐，完全没有被这个少女的思路牵着走。

  斗篷少女似乎也早就料到会是这种结果。

  “果然瞒不过你呢。”她放弃了继续绕圈子，伸手将斗篷稍稍整理了一下，终于说出了自己的来意。

  “其实，我今天是想借走八桥小姐，请她帮我一个忙。”

  “我？”八桥指了指自己。

  “没错。”少女认真地点头。

  “我家里有一个妹妹。”说到这里，她脸上的笑容突然变得有些微妙，“那个孩子……稍微有一点让人头疼。”

  “有多头疼？”

  “非常头疼。”

  “她做了什么？会偷吃你的零食吗？”

  “姐姐！”面对这个时候揭自己短的弁弁，八桥忍不住出声抗议。

  “这个嘛……不太好透露具体情况呢。”少女露出了一副颇为无奈的表情，“总之，我希望她能够稍微变得可爱一点。”

  “嗯……所以，你想请我帮忙？”

  “是的。”

  “让我教你的妹妹怎么变得可爱？”

  “准确来说，是教她怎么成为像你一样可爱的妹妹。哎呀，感觉用‘改造’这个词更恰当呢。”

  “……”八桥的脸瞬间红了起来，“像、像我一样可爱？”她的声音都提高了几分。

  “对。”

  “真的吗？”

  “真的。”

  “你真的觉得我很可爱？”

  “当然。”

  八桥顿时露出了灿烂的笑容。那一刻，她几乎已经完全忘记了刚才的警惕。能够被陌生的粉丝（自称）这样认真地认可，对于一个喜欢舞台、喜欢演出、也希望得到观众回应的少女来说，实在是一件让人心情愉快的事情。

  不过嘛，她倒也没有完全失去理智。回过神来，八桥的眼睛里的疑惑和不安又涌了上来。

  “可是……”她挠了挠头，“突然出现你这样打扮得可可疑疑的陌生人，即使自称粉丝，但我还是不能确定你的真实身份。我要是就这么跟你走的话，会不会有点奇怪？”

  弁弁立即认真起来，毫不犹豫地摇头：“当然奇怪！八桥，不可以跟陌生人走！”

  “嗯……”八桥点了点头。虽然刚才被夸得很开心，但姐姐的话她还是听得进去的。

  “我不相信陌生人。”弁弁看向斗篷少女，语气比刚才粗暴了不少。

  “如果你真的只是想请八桥帮忙，还请麻烦先证明你值得我们信任。”雷鼓也点了点头，“弁弁说的是对的哦。”

  她脸上的笑容仍旧没有消失，但眼神已经彻底变得认真。

  “我可以理解你喜欢我们乐团或者弁弁她们的演出，也可以理解你想请八桥帮忙的心情。不过，你突然出现在这里，而且没有预约，又希望带走八桥，我不可能只凭几句漂亮话就让她跟你走。”

  斗篷少女听完，并没有生气，反而像是早就准备好了一样，轻轻点了点头。

  “当然。”她伸手，从斗篷里取出了一个正方形大盒子。

  “那么，这个可以吗？”她捧着盒子走向雷鼓 。

  盒子打开，雷鼓看了一眼，弁弁也凑过来看了一眼。

  接待室里突然安静了下来。

  刚才还满脸笑意的两个人，此刻却谁都没有说话。

  八桥坐在旁边，一脸茫然地看看雷鼓，又看看姐姐：“怎么了？”

  没有人回答她。雷鼓沉默了好一会儿，最终轻轻呼出一口气。

  “……原来如此。”

  “这下，你们能放心我的身份了吧？”斗篷少女双手合十，一副真心恳切的模样，“我向你们保证，晚饭前一定会让八桥小姐回来的。”

  “雷鼓姐，那我们现在就吃晚饭。”

  “姐姐你在说什么啦——”八桥有时候觉得姐姐的本色出演说出的话更让人大跌眼镜。

  雷鼓举手示意了一下紧张的弁弁，又重新看向斗篷少女一眼，开口道：“八桥。”

  “诶？”

  “去吧。”

  “诶？”

  “这个人，可以信任。”

  “真的？”

  “真的。”

  弁弁显然没有完全放心。“雷鼓姐……”她皱起眉头，犹豫了一下，仍然选择开口。

  雷鼓站起身，轻轻拍了拍身旁弁弁的肩膀：“放心吧。”

  “可是……”

  “我知道你担心八桥。”雷鼓笑了笑，“但至少现在，我可以确定她不会伤害八桥，你也懂的，不是吗。”

  弁弁看着雷鼓，没有继续反对，只是仍旧有些不放心地叮嘱道：“八桥，你一定要小心。”

  “知道啦，姐姐。”八桥点点头，随后又看向那名斗篷少女。

  雷鼓也在这时重新开口。“不过，在她走之前，我还有一句话要说。”

  “请说。”

  “我家八桥，确实很可爱。”

  “嘿嘿……”八桥顿时又得意起来。

  “但是啊，她也是个冒失鬼，是想到什么就做什么的类型。”

  “雷鼓姐！”

  “我说的是事实。”雷鼓笑着，伸出手制止了八桥接下来想气鼓鼓反驳的话，随后再次看向斗篷少女。

  “你确定没问题吗？如果你真的希望她帮你改造妹妹，要是弄巧成拙了，可别来找我们说理哦，我可是事先提醒你了。”

  斗篷少女听完，却只是笑了笑：“这样刚刚好。不如说这样无拘无束向前进的八桥小姐，才最能帮我这个忙呢！”

  八桥懵懂但得意地点了点头。虽然和雷鼓的调侃没什么差别，但这个斗篷少女说的话中听多了。

  她就这么想着，斗篷少女已经朝她伸出了手。

  “那么，我们走吧。”

  “哦！”八桥赶忙跟了上去，随她离开了接待室。和那斗篷少女的距离一拉近，她就闻到了一股淡淡的香味：那清新甜蜜的味道，像之前表演那个热情的天人小姐塞给她的桃子。八桥总觉得，这是在哪个人身上闻到过的气味。她再悄悄端详少女斗篷下被遮掩的脸，虽仍然看不清真容，但也有几分熟悉的感觉。

  “奇怪……”她看着身旁的斗篷少女，“我们是不是在哪里见过？”

  斗篷少女脚步没有停，只是微微侧过脸，露出了一个意味深长的笑容：“是吗？”

  “嗯，总觉得你很让我熟悉……尤其是味道……”

  “那大概是你的错觉吧。”

  “真的吗？”

  “当然。”少女的声音十分自然。

  她真的很擅长不正面回答别人的问题。八桥歪着脑袋郁闷地想着。自己不如雷鼓姐那么聪明会说话，算了吧。想不起来就别想了，反正雷鼓姐都说了这个人可以信任呢，而且啊，自己还要去帮助一个苦恼的姐姐去解决她头疼的妹妹的问题呢！

  一想到这里，八桥又兴奋了起来。不过，她忽然又想起了另一个很重要的问题。

  “对了，我们到底要去哪里呀？”

  斗篷少女回过头，金色的长发随着动作轻轻晃动。

  “啊啦，你问我要去哪里？一直向前走就好了哦～”

  “好奇怪哦……”八桥小声嘀咕了一句，却还是迈开了脚步。

  然后，她走进了一片无边无际的纯白世界，再然后，她与那个一本正经、严肃得近乎刻板的紫发少女，结下了不可思议的缘分。

零（月都篇）
  月之都的休息日，对于大多数月兔而言，休息日意味着闲谈、饮酒、下棋，或者什么都不做地混过一天。

  但对绵月依姬而言，并非如此。

  即使是休息日，她也依旧保持着和平日相同的作息：起床后围着月之都的结界巡视一圈，检查有无入侵信号；之后去找总是往嘴里塞着桃子的姐姐大人，要求她整理最近关于地上的观测记录；暂时没事的话，就把月兔们鬼画符一般的训练报告翻出来，希望从中找到什么有效信息，再在工作日加倍派遣训练任务以示教训；即使真的无事可做，她也会阅读恩师八意永琳留下的笔记，希望学习师匠的行事作风，或者通讯探女探探月都高层的风向……

  对依姬来说，仿佛只要停下来，就是一种失职。

  就像现在，依姬在书房，对着她的电脑拨弄了三个小时，Reisen想给她分享点心，她也视若罔闻。

  Reisen垂头丧气地走开了，取而代之是另一个人进来。

  “依姬。”

  依姬抬起头，是绵月丰姬正站在房间门口。

  “姐姐大人。”

  “你又要这样过休息日吗？”

  “是的。”

  看着丰姬不满地鼓起了嘴，依姬补充着：“要忙的事情可不会因为休息日而减少。”

  “可是你会累哦。”

  “身为月之使者的首领，怎么会因为这点程度的工作就累？”

  “依姬并不只是月之使者的首领啊。再说了，你的身体是不会累，可我觉得你的心从没轻松呢？”丰姬的笑容收敛了几分，多了几分无可奈何。

  依姬沉默了一瞬，因为她从姐姐的语气和眼神中解读出了心疼。

  “我没有问题，姐姐大人不用这么担心。”依姬垂下了眼眸，“姐姐大人知道的，我没办法……就这样任由时间溜走。”

  丰姬轻轻叹了口气，她知道依姬为什么这么说。

  自小时候起，依姬也是这样。学战斗技巧的时候，会练到别人都离开；学习礼法的时候，会把每一条规则都记得清清楚楚。八百万神明，每一位该用什么口诀，依姬都牢记在心。那个时候，依姬满心都是家族的荣耀，她希望自己能成为家族的骄傲，为月之都追求的无上纯洁贡献自己的力量。

  接任月之使者的首领后，较真的依姬更是把职责都压在自己肩上。她对周围异样的眼光不以为然，却也无法完全忽视。她发誓，绝不辱没师匠的教诲，盼着有一日，连带着师匠的那份，夺回她们应有的荣誉。

  所以，明明还只是个小妹妹，却总想把自己活得比月之都的任何一个人都更像大人。但在丰姬心目中，依姬永远只是自己倔强的妹妹。

  是妹妹，就该向姐姐撒娇，就不应该把一切事都拿去自己扛，就应该大大方方地对家人袒露自己真正的心意。

  想到这里，丰姬决定实施那个自己想了很久的“计划”。

  “依姬，要不要和我去一个地方？”

  “什么地方？”

  “一个我找了很久的地方。”这话倒是不假，为了物色一个完美适配的异空间，丰姬可是花了不少功夫。

  “有什么任务吗？”

  “没有。”

  “有什么重要的事情吗？”

  “也没有。”

  “那么——”

  依姬刚想拒绝，丰姬却已经笑眯眯地走了过来，微微欠身，歪着头看着依姬：“偶尔陪姐姐散步，不可以吗？”

  依姬看着自己这个古灵精怪的姐姐大人，沉默了几秒，轻轻叹了一口气，把电脑合上抱在手里。

  “只有这次哦。”

  丰姬露出了胜利般的笑容：“太好了。”

  说着，丰姬向前伸出一只手，下一刻，空间轻轻扭曲，视野中的书房消失了。取而代之的是一片漫无边际的白茫茫。

  依姬环视一圈：“这里是？”

  “是姐姐偶然发现的风水宝地哦。”丰姬张开双手转了一个圈圈，像是在介绍自己的庭院，“很不错吧？空旷又安静，温度和湿度也刚刚好呢，而且还没人打扰。”

  依姬无言点了点头，确实如此。

  “姐姐大人。”

  “嗯？”

  “你又在打什么鬼主意？”

  丰姬用手抵住下巴：“诶——依姬怎么可以这样说姐姐——”

  “这不是废话吗？你说要我陪你散步，这么荒凉的地方，能满足姐姐大人散步的审美吗？”

  “哇，小依还记着姐姐喜欢在什么样的地点散步呢~姐姐我好感动啊。”丰姬捂住脸，一副欣慰的模样。

  “姐姐大人又在东拉西扯了。”被一下点出自己一直在意姐姐大人的事这个事实，依姬的脸有些发烫，赶紧把话题扯回正轨，“这种地方一看就是别有居心吧，什么都没有，偏偏贴心地设置了桌椅？”

  那空地上兀自多出的木质桌椅十分显眼，这倒确实是姐姐的审美。

  “真不愧是依姬！观察力超群！”丰姬热烈地鼓起了掌作捧场状，又指着旁边的一颗大树，“顺带一提，这里还有一颗桃树，依姬能猜到它存在的意义吗？”

  “……意义不明。”

  “错啦！因为姐姐大人我喜欢哦~”

  “姐姐大人——”

  “好啦好啦。”

  只要自己稍微转移话题，她就会立刻认真追问回来。这样的妹妹真是可爱，要是多这样自然情绪该多好啊。

  “具体的事情，你之后就知道了。现在，能先帮姐姐接待一下客人吗？”

  “客人？”依姬不理解这是什么意思，但直觉告诉她不是什么好事。

  “姐姐大人。”

  “嗯？”

  “请不要做多余的事。”

  “诶？我什么时候做过多余的事？”

  依姬看着她，丰姬惯例一副装傻的表情。

  就这样姐妹两人安静地对视了几秒，最终还是以依姬妥协告终。在这方面，自己一直不是姐姐的对手。

  “那么，我就在这里等待。希望姐姐大人能充分认识自己的行为，不要弄得太离谱。”

  “收到！”

  丰姬露出一个得逞的笑点，比了一个“耶”。下一个瞬间她消失了。

  白色空间重新恢复寂静。

  依姬坐在树下的椅子上，百无聊赖地等着姐姐口中的客人。

  一个时辰，两个时辰，三个时辰……

  就这样等着，让依姬又忍不住打开电脑，准备再整理一次月兔训练记录打发时间。

  突然，她感受到了什么动静，关上电脑，站起身，眺望着远方——那里出现了一个小小的身影。

  不知怎么的，她的直觉让她微微有些紧张。

  那身影似乎也发现了她。

  “有人！终于有人了！”

  是一位少女，她大叫着，朝依姬的方向冲过来。

  棕色短发，紫色发箍，最醒目的的是，她赤着脚，不穿鞋不穿袜子的那种。

  ……地上的妖怪？

  姐姐这一次，又自作主张地做了些什么？

  还没等依姬多想，那个女孩已经跑到了自己跟前。

    “喂——！你也是突然就到这里来的吗？！”

  就这样，两个个性迥异的少女相遇了。

end.

堪比废话的后记：
感谢您的观看。

如果你能忍到看完最后一个字的话，恭喜你已超过本站99%的用户，奖励九十九巡演门票一张，哪天幻想入了记得去看哦（笑）

这是我第一次尝试写（完整的）文，因为我没有能力驾驭严谨的剧情，所以放飞自我整了一篇毫无逻辑一秒六错的无厘头欢乐向文。因为对文章结构把控不当所以出现把故事背景当做彩蛋塞到结尾的取巧做法（本人先写了主体再填了零篇），又因为实在不擅长填充细节所以会用比车轱辘还会绕圈比两小儿吵嘴还幼稚的对话糊弄过去，来满足一下莫须有的戏剧效果。如果读者能宽容地接受，那就再好不过了。

  说回角色，说起妹妹角色，我最喜爱的是依姬，其次便是八桥，加上两位妹妹社区人设较为低迷，所以这次想尝试以她们为核心主角来创作文章。但一个月都一个幻想乡，一个守卫者一个演奏家，要怎么样才能让她们产生联系呢——正巧，依姬有一个可以串联天涯海角、还总是期待有趣事物的姐姐大人，于是劳驾她来当两位妹妹见面的媒介了。而依姬和八桥，这两位性格迥异的妹妹会如何摩擦出火花呢，如果让正经的一方学习活泼可爱的八桥会怎么样？怀抱着这样的想法，“妹妹改造”这个点子就在我脑子里生出来了，紧接着，这篇裹脚布小品文也这么诞生了。

  （后知后觉发现，这其实就是“不XXX就不能出来的房间”的套路啊！）

依姬：我和八桥小姐的相遇是命中注定吗？

丰姬：不，是我#高雅月语#机关算尽一手策划绞尽脑汁强求来的。

盒子的作用→让雷鼓确认丰姬确实是不是无可救药虔诚的乐团丝，以及给依姬一个姐姐没事就往地上跑还留痕的晴天霹雳。要是觉得降智我也没辙了，这就是我想出的惊天反转（躺）

八桥觉得丰姬熟悉，废话都合影那么多次了。丰姬的能力在抢前排这种事上真是不费吹灰之力啊。

  丰姬在通讯时就摘下了斗篷，毕竟雷鼓和弁弁已经认出了她是谁，没有再隐瞒的必要。而宠粉的雷鼓，只要丰姬对她说，她就会帮助丰姬保守她经常来到地面这个秘密。

  赛后补丁结束。写完之后自己有点没眼看，明明在写的时候还时刻回忆两位的剧情，从一设和零设中寻找两位妹妹可能的共鸣之处，在提笔的时候希望能创作出一些有深度的对话，但最后一笔落下后只剩无尽的“麻了”感。

  所以你最后看到了公式吵架公式包寿司（逐渐原谅用live来终结一切的写法了，我也干了），还有最刻板的esfp天然小太阳妹xestj傲娇大臭脸姐（bushi）。但会变成这样我全责，两位妹妹的本质是生动又可爱的，希望这篇文章能吸引大家更喜欢她们一点吧。`,excerpt:`妹妹改造计划 一 一望无际的白色空间里没有风，却凉爽得恰到好处。这种凉意并不像雷鼓姐从河童那里买来的制冷机器。那台机器虽然确实很方便，却总是把刚排练完、浑身是汗的自己冻得直哆嗦。这里的温度更加自然而柔和，相比那生硬的工业冷风，这里更让人身心放松。 嗯？ 等等！ 九十九八桥这才意识到，自己到了一个完全不知道的地方。 “诶——？！”她猛地环顾四周，身边除了一望无`,wordCount:29274,readingMinutes:57,externalVideo:!1,images:[]},{id:`sister-28`,edition:`sister`,order:28,rank:`第二十七棒`,ordinal:`27`,time:`18:30`,group:`main`,proxy:!0,kind:`text`,type:`同人文`,creators:[{name:`@语雀`,url:null}],links:[{label:`同人文`,url:`https://www.bilibili.com/opus/1244905719729225765?spm_id_from=333.1035.0.0`}],title:`蜡烛`,note:null,content:`「我讨厌蜡烛，因为它带走了生命。」

时间是什么？

是一段经历？一份情感？还是一个生命的寿命？时间不语，只是一昧的使地球旋转，如不朽的陀螺。

时间可以令一切凋零，腐朽，也可以令一切生机勃勃。唯有承载万物的大地永恒，将一切生出来又埋葬。

即使是永恒的造物，离开永恒之地，亦有凋零之期。

花瓣落在未完全燃烧的蜡烛旁，二者的倒影一起映射在土壁炉上，火光的故事从此处开始……

“当你出生时，把日历上的月份和日期记下来。这一天就是你的生日。”

“等到日历再次到达相同的月份和日期时，你就年长了一岁。”

“人类就是这样庆祝生日的，咲夜（さくや ちゃん）告诉我的。”

赤色洋管里，一个少女安静的坐在壁炉旁，她向伙伴诉说着自己从咲夜小姐那里听来的事情，壁炉散发出温馨的火光，火焰般温暖的颜色映在少女的脸上。

“所以，你也想要庆祝生日？”

“是的。并且我想要邀请恋恋酱（こいし ちゃん）来！”

“生日，要做什么呢？”恋恋问。

“要有一个蛋糕。”芙兰想了想说，“并且最后要分给所有人一起吃。”

恋点了点头，吃蛋糕对她来说是喜欢的事情。

“然后，是宴会……”

宴会，博丽的巫女也会来吗？那么地上的魔法使……

“最后，是礼物……”

快乐。

幸福。

期待。

盼望。

开心。

你从她的眼睛里读到了什么？还是说，你从未好好看过她的脸庞？草莓如海洋一般渗透进房间，芙兰在她的世界中和周围的环境一起，融化了。

恋陷入了无意识的海洋之中。

“给芙兰准备个什么礼物好呢?”

“恋？”芙兰晃晃手，可是并没有看见恋恋的身影。

“又无意识的跑走了吗？”

“也不知道她听完我说没有。”

芙兰气鼓鼓的躺下了。

明天让咲夜给地灵殿写一封信吧。

「烛火延续白昼的光明，光明延续圣洁的光辉。」

因在幽暗的深处，地灵殿的光线并不太好。起初，大家都用蜡烛照明。后来，油灯逐渐流行。不知道是非曲直厅有没有与时俱进呢？

恋回到了花园中，同以往的出游归家一样，向姐姐打了声招呼便赏花去了。

蝴蝶在蔷薇花间漫游，恋想着，要不要送芙兰一盆蔷薇？但是她会喜欢蔷薇花吗？她家里方便养蔷薇花吗？

“会不会太麻烦了？”恋恋摇了摇头，其实她自己也不怎么打理蔷薇，任由花儿随意生长，因此爬的花园到处都是。在地灵殿，这无所谓。但如果爬满红魔馆的话，也许墙壁会裂开。可一旦要对花朵负责，那就是很难坚持的事情了。

恋恋坐在花丛里，意识再次飘向了远方。

如果有一种花……她无处不在，又无忧无虑。那就可以送给芙兰了。

恋恋结束了冥想。她站起身，朝着姐姐的房间走去。

「吹灭火焰，无惧黑暗。」

夜深了。红魔馆里也渐渐寂静。

咲夜把芙兰抱到床上，盖好被子，正要吹灭蜡烛。就在这时，芙兰拉住了她的手。

“咲夜！”

“怎么了，二小姐？”

“我睡不着……”

“因为明天是妹妹大人的生日，所以今天不可以不睡觉哦。”

“可是……”

“妹妹大人放心，信已经送达地灵殿了。古明地觉亲自签收的。”

“万一……”

“觉小姐已经和我说过了，会给恋恋看的。”

见芙兰还是不安心，咲夜停滞了时间，去图书馆拿了一本睡前读物。

“这样，我们来听一个故事吧？”

芙兰点了点头。咲夜便坐在床边，她翻开书本轻声朗读。

随着故事的行进，芙兰的不安也渐渐驱散，咲夜轻轻吹熄蜡烛。离开了房间。

“晚安，二小姐。”

与此同时，地灵殿的书房里，恋正在画画。她要画一副画，上面开满蔷薇花，想看的时候就展开，不想看的时候就卷上。不会乱跑，不会把墙壁钻开，也不需要浇水松土。放着不管也不会有什么事。

蜡烛的火光渐渐暗了，恋感觉到越来越难落笔。

再点一根蜡烛吧。

这样想着，恋看到了姐姐。她端着蜡烛走了进来。

“小恋，还在画画吗？”

“嗯！我要把一园子的蔷薇花都画进去。”

“注意身体，别累坏了……”

“我知道啦！”

恋恋一把抱住姐姐，在她的怀里蹭了个够，这才扑回到画卷上。

谢谢姐姐！

恋恋感觉好多了哦。

在蜡烛的见证下，恋恋画了满满一卷的蔷薇花。

到了生日的这天，红魔馆宴请八方，蕾米给芙兰准备了华丽的宴会。在烛光下，整个洋馆其乐融融。

“为了妹妹的一时兴起，特地宴请了全乡吗，真不愧是你……”帕秋莉难得从图书馆深处走出来，还换了身礼服。

“哎呀，别这么说，你不也挺开心的嘛？”蕾米和老朋友碰了杯，深红的液体一饮而尽。

“不过，你的妹妹好像并不怎么开心的样子哦。”

“等一下，帕琪……”

“身为姐姐，你会负起责任的吧？”

但是帕秋莉留下这句话就慢悠悠的走了。

蕾米望向远处，芙兰的身影，分明花团锦簇，却好像形单影只。

“是孤单寂寞吗？”蕾米自问。

整个幻想乡的人都来了。

“是饿坏了吗？”

咲夜的手艺无可挑剔。

“是没有心仪的礼物吗？”

无人敢藐视斯卡雷特家族的威名。

（至少蕾米是这样想的。）

“难道是因为我不够爱她吗？”

我还能做些什么呢？

“芙兰……”蕾米轻轻的抱住了芙兰，从身后，“笑一个吧？”

芙兰先是一楞，随即脸上出现了蒙娜丽莎式的笑容。

“姐姐大人，我的好朋友来了！”

芙兰挥舞着双臂跑向壁炉，迫不及待点燃柴火，温暖的火焰又一次照亮了少女的脸庞，影子映在墙壁上，炉子噼里啪啦的响着，她的伙伴如约而至。

“我就知道你会来！”芙兰把恋恋搂在怀里，像是找到了失散多年的妹妹。

“当然会来。”恋恋俏皮的闭上了一只眼睛，双手托腮，“芙兰快把我放下来啦，给你带了亲手做的礼物。”

芙兰自然乐得做好好先生（年长者的威严）恋恋从袖子里掏出画卷，用石头压住卷曲的一边，慢慢展开，整个春天的蔷薇花尽数绽放。

“哇，好美！”芙兰赞叹道。

“这是一卷只要你想，随时都可以看到的春天！”恋恋介绍的时候，充满了自豪。画卷上的每一朵蔷薇花，都是她的心血浇灌出来的。

“如果有一天，能去到蔷薇园的话……”

两个妹妹不约而同的想着，如果真有那一天，一定要穿最好看的衣服陪她去看花。

“芙兰，到了吃蛋糕的时候了哦。”蕾米呼唤着芙兰。

“我们走！”妹妹们相视一笑，朝着礼堂奔去。

「千年之烛，止而不熄。」

蜡烛，点燃，插在蛋糕上。

许愿，吹灭，完成使命。

而后被遗忘，不知所踪，亦不再重要。

“可是我讨厌蜡烛。”古明地恋看够了生老病死，她发现，只要那个白白的圆柱体燃起，她的人类朋友就再也不会和她玩耍了。

她发现，只要那些红色的圆柱体烧够了一定次数，她的人类朋友就再也不会出现了。

她发现，蜡烛竟然是如此令人厌恶的存在。

她回忆起过去的一切。

她害怕，蜡烛把她如今的朋友芙兰也夺走。

“因为它总是夺走我的朋友。”

“只要不过生日，只要不点蜡烛，一切就会如故，我的朋友就不会离我而去。”

“我讨厌蜡烛！”

“过去它已经夺走了我的朋友，现在还要来夺走我吗？”

“所以芙兰，我不会过生日的。”

倾诉着，倾诉着，恋在花园里放声痛哭。

芙兰只是把恋抱在怀里，一遍又一遍给她顺毛。直到很久很久以后，大概太阳落山了，恋才停止哭泣。

“没关系的，恋。”芙兰吻在恋的额头上。

“我会一直守护你的。

“因为你的笑颜，真可爱啊。”

恋笑了，若有若无的。芙兰看见，也笑了，却是像骑士一般的笑。

到底是斯卡雷特家族的孩子，独一无二的底蕴是藏不住的。

也只有独一无二的孩子们会彼此欢喜。

蔷薇花的旅途还在继续，水晶的光辉将会洒满道路。

许久之后的某天

蕾米好奇人类的历法，便要求帕秋莉为她好好介绍一下。为此顺手在红魔馆内开了茶会。

“说到底，人类的生日不过是庆祝自己的行星又绕着恒星转了一圈罢了。”听完帕秋莉的讲解，蕾米叹息道。

“姐姐总是那么扫兴。”芙兰感到不满，拿来一块蛋糕解气。

“不过，仔细想想。我们到底是不会为了无聊的东西而去大费周章的。”

帕秋莉用魔法端来一盘新鲜的烤橘子，给偷偷溜进花园小可爱也上了一份红茶。

“因为真正的宝藏是藏在（行星）运行的每一天里的啊。”`,excerpt:`「我讨厌蜡烛，因为它带走了生命。」 时间是什么？ 是一段经历？一份情感？还是一个生命的寿命？时间不语，只是一昧的使地球旋转，如不朽的陀螺。 时间可以令一切凋零，腐朽，也可以令一切生机勃勃。唯有承载万物的大地永恒，将一切生出来又埋葬。 即使是永恒的造物，离开永恒之地，亦有凋零之期。 花瓣落在未完全燃烧的蜡烛旁，二者的倒影一起映射在土壁炉上，火光的故事从此处开始`,wordCount:3012,readingMinutes:6,externalVideo:!1,images:[]},{id:`sister-29`,edition:`sister`,order:29,rank:`第二十八棒`,ordinal:`28`,time:`19:00`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@1839059`,url:`https://space.bilibili.com/1377771?spm_id_from=333.1369.opus.module_author_avatar.click`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1244913517197262848?spm_id_from=333.1035.0.0`},{label:`插画绘制`,url:`https://www.bilibili.com/video/BV12zbs69EjF/?spm_id_from=333.1035.list.card_archive.click`}],title:`秋姐妹`,note:`秋天到了`,content:null,excerpt:`秋天到了`,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/sister/sister-29-01.webp`,thumb:`media/sister/sister-29-01-thumb.webp`,width:2200,height:2859,thumbWidth:754,thumbHeight:980,aspectRatio:.7695,blurDataURL:`data:image/webp;base64,UklGRqgAAABXRUJQVlA4IJwAAADQBQCdASoSABgAPwFwrFErJiQiqA1RYCAJZgB4NzAAIN3K+g4q4529U4EdzG4zk6jwcHhGtvI+APyLgUa9uFHP+OSb4+YWniA66NcFhI+Jzj6IP/wPLX//rVpNJEt2WIMsvFRHooD0oVrnoiuLWustsbSTO7tsYycBaJQ4u0+u+biX7tG8r8/cNzqQ43LlkLjvmIWwa1VFBHtSAAA=`,alt:`秋姐妹，第二十八棒，创作者 @1839059`}]},{id:`sister-30`,edition:`sister`,order:30,rank:`第二十九棒`,ordinal:`29`,time:`20:00`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@11451455477`,url:`https://space.bilibili.com/3546819617359900`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1244930527460327428?spm_id_from=333.1035.0.0`}],title:`秋穰子`,note:null,content:null,excerpt:``,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/sister/sister-30-01.webp`,thumb:`media/sister/sister-30-01-thumb.webp`,width:1279,height:1968,thumbWidth:637,thumbHeight:980,aspectRatio:.6499,blurDataURL:`data:image/webp;base64,UklGRnwAAABXRUJQVlA4IHAAAADwBACdASoQABgAPwFqrU8rJiQiMAgBYCAJbACdMoMljFHTcAbL8JnTfwxLmhXlWsAA/u/VE24o+LGTgmDq6Kd7yeBz7xwQDpppOO83yL6NC2sc1mzaa51LMr+ari/qzuzOczGphkqMVBJXNMkaoAAA`,alt:`秋穰子，第二十九棒，创作者 @11451455477`}]},{id:`sister-31`,edition:`sister`,order:31,rank:`第三十棒`,ordinal:`30`,time:`21:00`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@Astral_Hikari`,url:`https://space.bilibili.com/501091850?spm_id_from=333.1369.opus.module_author_avatar.click`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1244944449586331652?spm_id_from=333.1035.0.0`},{label:`插画绘制`,url:`https://www.bilibili.com/video/BV1xJbW6UEVN/?spm_id_from=333.1035.list.card_archive.click`}],title:`影流之“姬”`,note:`这次画了好久都没画过的依姬
这种帅气大姐姐最合咱胃口了

窝再也不极限滑铲了（真的吗）`,content:null,excerpt:`这次画了好久都没画过的依姬 这种帅气大姐姐最合咱胃口了 窝再也不极限滑铲了（真的吗）`,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/sister/sister-31-01.webp`,thumb:`media/sister/sister-31-01-thumb.webp`,width:2200,height:1650,thumbWidth:760,thumbHeight:570,aspectRatio:1.3333,blurDataURL:`data:image/webp;base64,UklGRngAAABXRUJQVlA4IGwAAACwBQCdASoYABIAPwFirk8rJSQiMBgMAWAgCUAYZoJY2T5G0Gwq4aeC3aBme8EQIYrdG4fg/QAA/uceqSkVxnL9ylcOfC52Pg52HKEnNrNU1EmfyacR+TUmg7giMM8XUfVzUr9L8wDN2vbwgAA=`,alt:`影流之“姬”，第三十棒，创作者 @Astral_Hikari`}]},{id:`sister-32`,edition:`sister`,order:32,rank:`第三十一棒`,ordinal:`31`,time:`23:00`,group:`main`,proxy:!1,kind:`text`,type:`同人文`,creators:[{name:`@生死于暗`,url:`https://space.bilibili.com/3461564877244701?spm_id_from=333.1369.opus.module_author_avatar.click`}],links:[{label:`同人文`,url:`https://www.bilibili.com/opus/1244959836326592513?spm_id_from=333.1035.0.0`}],title:`石樱`,note:`这一篇是芙兰与恋恋的故事。
妹妹组这对cp在一设里并没有任何交集，所以我想着写一个芙兰跟随姐姐造访地灵殿，在那里初次认识恋恋的剧情。在7月底与SL一起在杭州玩了几天之后，我就把一部分经历融入这篇小说中，确定了要写的东西。
中间出现的神秘鸟类就是一个彩蛋，对剧情并没有任何影响。之后芙兰和恋恋在夜雀食堂吃的晚饭就来自于我和SL在杭州滨寿司的经历。
当然前面的一切也就是为了最后这碟饺子醋——也就是芙兰和恋恋的亲亲。为什么突然就一转亲嘴了——我也不知道，但就是这样写了。也许我只是想写妹妹组的百合而已。
整篇其实也就是量产的工业小甜文罢了。由于下半年的时间安排问题以及前半个暑假我一直在拖延，这篇其实写得比较仓促，只看正文写作时间的话不会多于7小时。接下来还会有两篇接力文是我在暑假后期完成的，我也不知道写得怎么样，就到时候交给各位评判吧

明年我应该会少报些接力（虽然现在报的也不算多就是了），重心会放在另一些事情上面……不过就到时候再说吧。我创作只是为了自己快乐……至少这个目的是达到了。
以及关于妹妹组的一些想法。见过不少在妹妹组相关作品下ky恋跳的……只能说妹妹组就没少被恋跳小鬼迫害。有次我在一个群里的群友做了一个妹妹组的剧情向MMD，然后评论区不少刷恋跳的，我也不知道是怎么触发关键词了。妹妹组这对cp的起源与恋跳无关，我也绝对不喜欢在无关的妹妹组作品下提及恋跳——你知道的，无端ky是野蛮的。除非原作者允许。而我这个作品的底下，更绝对不容许恋跳的存在。我对正常的恋跳爱好者并无敌意，但绝对厌恶在无关的地方随意刷恋跳的小鬼们。
最后是一些碎碎念。可能有人知道我要办背德组的cp接力）我是cp杂食党，喜欢的角色之间的cp都可以吃，来者不拒。对于背德和妹妹组我都是同样地爱呀。`,content:`“外面的月色很美，满月向大地洒下银色的光辉……”芙兰朵露·斯卡蕾特今天也趴在客厅的沙发上看书，嘴里轻声念着书上的语句。她一手托腮，一手翻动书页，双脚悠闲地前后摆动着。

耳边传来由远及近的脚步声，芙兰将目光从书页上移开，看到姐姐拿起阳伞，好像要出门。“姐姐，你要去哪里？”她随口问了一句。

“觉邀请我去她家喝下午茶。”蕾米一边回答，一边换上外出的鞋子，准备出门了。

觉……地底的觉妖怪，会读心……芙兰低头回忆了片刻。芙兰知道姐姐有这个朋友，而且姐姐也经常去拜访她。原本芙兰想继续低头看自己的书，但此时她不知为何突然产生了出门的念头。也许自己偶尔也想出去逛一下？

念及此，她出声叫住了姐姐。“我可以跟你一起去吗？”

蕾米回过头，眼中闪过意外的神色。“当然可以呀，觉应该会很高兴的……不过芙兰今天居然想去外面玩吗？”

“唔……我好像待在家里太久了。偶尔也出去活动一下吧。”芙兰放下手中的书，换了双鞋，就凑到姐姐身边准备出发了。

“喂，芙兰，你不带阳伞吗？”蕾米看了看环抱住自己右臂的妹妹。

“我想跟姐姐共用一把伞嘛。”芙兰又往姐姐怀里蹭了蹭。

“真拿你没办法……”蕾米轻叹一声，宠溺地摸了摸妹妹的头。

二人走出了红魔馆，朝着妖怪之山的方向走去。

虽说姐姐之前跟她说过觉的事情，但芙兰自己从来没去过地底，也只是大概知道地下有个旧地狱。她不知道该如何前往觉的住所，于是询问身旁的姐姐：“姐姐，我们该怎么去地底呀？”

“从地上前往地底的通道有很多。”蕾米解释道，“从幻想风穴和地灵虹洞等地都可以进入地底，不过我一般是从另一个入口进去的——”蕾米手指向远处高耸的妖怪之山，“在妖怪之山附近的地方有一处隐蔽的小洞穴，从中经过一个长通道可以直达地灵殿。”

“原来是这样。”芙兰点了点头。

从这里到那个入口有一定路程，不过此时刚过正午，蕾米和芙兰并不着急，一边散步一边悠闲地聊天。虽然两姐妹的感情很好，但芙兰平时总宅在自己房间里看书，或者研究各种东西，蕾米和她聊天的机会不多。难得芙兰想出门玩玩，她们在路上自然要多聊一会。蕾米跟妹妹分享她在幻想乡看到的新鲜事，芙兰则跟姐姐分享自己刚看的小说。

时间过得很快，她们已经到达那个洞口了。洞口极其狭窄，刚好能让一个人走进去，里面黑洞洞的。

“姐姐，这地方没问题吗？”作为吸血鬼，芙兰并不害怕里面会有什么东西，但她担心这么狭窄的地方会很难以通行。

“没事，进去之后会变宽敞的。”蕾米拉着芙兰进了洞穴，确保太阳已经照不到里面，才收起阳伞。洞穴内部仍然极其狭窄，芙兰只能跟在蕾米后面。一开始地面是平的，不过逐渐有了坡度，越来越陡。在转过一个小弯之后，芙兰的视野突然开阔起来。

眼前出现了一个斜向下的通道。跟之前的狭窄洞穴相比，这个通道非常宽敞，一眼望不到尽头。吸血鬼可以夜视，芙兰没在通道里面看见任何生物，整个通道一片寂静。

“走吧。沿着这个通道一直飞就行了。”蕾米先飞了下去，芙兰紧随其后。她们飞行的速度非常快，两侧的石壁飞速从眼前掠过。

在飞行了数分钟后，芙兰产生了一个疑问。“姐姐，这个通道是不是太直了？好像被什么东西洞穿之后形成的……”

“谁知道呢。”蕾米不知可否，看起来她并不在意这个问题。其实芙兰心里有个猜测，但好像有点离谱了，所以她最终还是没说出口。

二人又飞行了一段时间，眼前逐渐出现了微弱的光亮。这光亮正在扩大，很快出口就近在眼前。

刚飞出通道，芙兰就感觉这里的空气不太对劲。似乎地底的气体有些毒性……不过她并不怕这个，只是有些不适。蕾米看起来没什么异常，可能她已经习惯了。

然后，芙兰才低头看向下方的旧地狱。

映入眼帘的景象并没有什么特别之处，只是一些荒凉的街道和破败的房屋，街道两侧种了很多树木。向更远处望去，在街道尽头有一幢很大的建筑物，没有人影。

这时蕾米拍了拍芙兰的肩，示意她向后看。芙兰一转身，随后看到了让她难以忘记的场景——

沿着视线望去，灯火变得越来越明亮，一直延伸至视野尽头。视线所至全部都是浩如烟海的灯火，还有高大的建筑物和川流不息的人群……芙兰愣在原地，一时间忘却了四周令人不适的空气。眼前的景象实在太过震撼，她第一时间就想到了外界的人类城市。不过她只在书上见过那些城市，书中的描写自然比不上见到实物的冲击。

“震撼吧。这就是旧都，旧地狱的妖怪们建立的城市。”蕾米笑着欣赏芙兰此刻的震惊，她第一次见到旧都也没比芙兰镇定多少。

芙兰过了一阵子才回过神来。“姐姐，地灵殿在哪里？是在那边最繁华的地方吗？”芙兰用手指向灯火最密集的地段。

蕾米一手握住芙兰的手臂，一手抱住芙兰，将她的身体转了一百八十度。“不对哦芙兰，这里才是地灵殿。”

“这，这里吗……？”芙兰只能看到一开始的那些破败房屋，然后远处还有个巨大建筑……好像那个就是地灵殿了。芙兰略显失望。

“别沮丧啦——”蕾米戳了戳芙兰的小脸，笑道：“觉妖怪可以读心，地底的其他妖怪都不愿意接近地灵殿，所以它才在旧都的边上。如果芙兰想去旧都中心那边看看的话，之后可以带你过去哦。”

“嗯！”芙兰兴奋地点了点头，姐妹二人一起飞向了地灵殿。

地灵殿离她们已经很近了，她们只是飞了几秒就降落下来。这时芙兰开始打量这幢巨大的建筑。地灵殿的整体风格是西方式的，这一点让芙兰感到亲切。仅从正面看的话，它的规模与红魔馆相差无几，不过红魔馆有围墙和守门的红美铃，地灵殿则没有围墙和守门人，门户大开。之前姐姐说没有人愿意拜访地灵殿的主人，可能这也是她根本不设防的原因吧。

除此之外，地灵殿的正门上方有一块圆形的……窗户？芙兰一时间没能明白这到底是不是一扇窗。总之这是一块圆形的彩色玻璃，中间有一只扬起双翅的鸟。

走进地灵殿，芙兰发现自己身处一个类似大堂的地方。周围有立柱和拱形门，正中间是铺着方砖的漫长走廊，一眼望不到头。脚底下铺设着深浅相交的方砖，方砖中间每隔一段距离就会有带着鸟图案的彩色玻璃，跟之前看到的那个圆形窗差不多，不过地上的这些是方形的。有炫目的光芒从下方透出来，为地灵殿提供光照，看不出来光源是什么。这个大堂中没有额外的灯，显得比较阴暗，不过芙兰是吸血鬼，没有觉得不适。

这时，一些动静从两侧的柱子后传出。芙兰循声看去，发现两侧的阴影处有不少小动物，大多是猫狗之类，还有一些少见的动物。它们中的一部分显得比较悠闲，就算看到有生人来访也没怎么慌张，另一部分则有目的性地跑来跑去，可能是在干活。此外，还有不少怨灵在远处游荡，显得氛围比较诡异。

“怎么会有这么多怨灵……”虽然不至于害怕，但芙兰还是觉得很奇怪。

“觉负责管理这里的怨灵，所以它们都聚在地灵殿里吧。”蕾米解释道。

二人走了一段时间，大堂里还是空无一人，不过左侧的一个房间透出一些亮光。“就是这了。”蕾米拉着芙兰走进房间，门口的宠物们给她们让路。

一进门，柔和的白色光照充满了房间。芙兰打量着房间内部的西式装潢，比较着与自己家的差异。紧接着，她看到了坐在茶桌对面的粉发少女。

“觉，这是我妹妹，芙兰朵露。”蕾米向两人互相介绍了对方。芙兰跟觉互相打了招呼，三人就在茶桌上坐下了。蕾米坐在觉的左手边，芙兰则坐在蕾米左手边——也就是觉的对面了。

光从外貌来看，这位觉小姐实在跟被厌恶者扯不上半点关系……是很温柔的一个人。她胸前的觉之瞳也并没有对着这边，虽然芙兰知道她不可避免地会读到自己的心声——好像也包括她正在想的东西。芙兰看向觉，觉大概也听到了自己对她的夸赞，脸上闪过一丝红晕。

芙兰不是一个擅长社交的人。在自己的姐姐面前，她无疑是健谈的，但她明白自己不知道如何跟初次见面的人交谈。因此她只是听着姐姐跟觉的谈话，自己默默地喝着面前的茶。

不过这时，她突然发现自己左手边还坐着一个人。意识到这边有个人之后，芙兰几乎被吓了一跳，因为她好像对这个人完全没有印象，就像是凭空冒出来的一样。镇定下来之后，芙兰对这个人产生了好奇，开始端详对方。

这个人有着一头浅绿色及肩短发，略卷，头戴黑色圆顶帽，上面系着一条黄色缎带。她有一双绿色的眼睛，非常漂亮。此刻这双眼睛正看着觉和蕾米两人聊天，没注意到芙兰的视线。她上身穿着黄色长袖上衣，下身穿着印有蔷薇纹样的渐变绿裙。最让芙兰在意的是，这位绿发少女的身边有一个紫色的眼球，通过两根管子与身体连接。芙兰看了看觉……这个紫色眼球跟觉的觉之瞳很像。

既然如此……绿发少女的身份就呼之欲出了。芙兰想起姐姐确实说过，觉有一个妹妹叫古明地恋，是个封闭内心的无意识觉妖怪。由于无意识，她自己也不知道自己要做什么，行为有些难以捉摸。大多数人都难以察觉古明地恋，包括蕾米自己。蕾米之前还跟芙兰说过，她经常会忽略掉恋恋的存在，过一阵子才能想起来。那看来这就是……

想到这里，恋恋已经看向自己这边，芙兰跟她四目相对。接着，恋恋向她招了招手。“你能看到我吗~”

“可以。你是——”芙兰想再确认下对方身份，但她的话被直接打断。恋恋直接向她这边靠了过来，身体前倾，右手托着脑袋近距离看着芙兰。“太好啦！你也能看见恋恋！”恋恋甜甜地笑道。

“哦！我忘记介绍了，这位是觉的妹妹，芙兰你可以叫她恋恋。”蕾米这时才如梦初醒地介绍起恋恋，看起来她刚刚又一次没注意到恋恋的存在。

由于觉通过读心已经知道芙兰明白恋恋的事情，她就没有主动向芙兰介绍恋恋，只是在蕾米介绍完之后对恋恋说道：“恋恋，这位是蕾米姐姐的妹妹芙兰，你们要好好相处哦。”

“好欸，芙兰酱你好！我们一起去玩吧！”恋恋说着就一下站了起来，拉着芙兰的手就往外跑。“欸？”芙兰虽然有点懵，但还是跟恋恋一起出去了。

“这孩子……”觉有些无奈地扶额。蕾米则轻笑道，“这不是挺好的嘛！让她带芙兰去玩会吧。”

恋恋带着芙兰走出了房间，来到大堂。门口聚集了不少宠物，它们看到恋恋之后没什么反应，依旧趴在地上。

“芙兰你看，这边是宠物的卧室，那边是存放杂物的……”恋恋牵着芙兰的手，带她参观地灵殿的不同房间。芙兰有些拘束，不知道该说些什么，只是一味点头。恋恋并不介意，聊天的热情并没有因此冷却。

“我们上二楼看看吧！”她们已经走到了楼梯前面，芙兰跟着恋恋走上了二楼。到了二楼，恋恋还是跟之前一样逐个介绍边上的房间，芙兰也逐渐明白了地灵殿的构造。她开始跟恋恋分享自己家和地灵殿的一些不同，总算是找到可以聊的话题了。

“我家没有恋恋的家这么大，不过有三层，地下还有大图书馆……”

“真的吗！恋恋好想去看看！”

“欢迎下次来红魔馆玩哦！”

就这样你一言我一语，芙兰感觉自己已经没那么拘束了。恋恋倒是从一开始就很自来熟，完全感觉不到她有任何不自在。

逛了一圈，恋恋停在了一个房间门口。“这是我的卧室，芙兰要进来坐坐吗？”

芙兰点头，跟着恋恋走进卧室。恋恋的卧室比较大，墙壁是粉色的，地上有一张黄色的圆桌和一些椅子。一面墙旁边是恋恋的床，看起来能睡两个人，被子上有蔷薇的图案。除此之外，卧室里还有不少东西，以及几只趴在地上的宠物。看到芙兰进来，这些宠物显得有些怕生。

“不用害怕，这是我的朋友芙兰！”恋恋一边给宠物喂食，一边跟它们介绍。芙兰看着围在恋恋身边的宠物，大多数都是猫，有三只，花色各不相同。还有一只鸟站在恋恋肩头，是一只相当漂亮的黑鸟。不过芙兰对鸟类不太了解，认不出这是什么鸟。

给宠物喂食后，恋恋开始逗它们玩，芙兰也尝试加入。不过她敏锐地发现了一件事情，这些宠物对她和恋恋都差不多，好像并没有对自己的主人展现出格外的亲昵。芙兰也养过宠物，所以她大概能感觉到，这些宠物对恋恋好像没那么亲近，可能是既不亲近也不生疏的样子。难道这是因为恋恋的无意识吗？

芙兰摇摇头，将这个疑惑抛到脑后。又玩了一阵子，恋恋带着芙兰出去了。

走出恋恋的房间后，边上就是觉的卧室。虽然恋恋很热情地跟芙兰介绍了，但芙兰也不可能直接进入觉的卧室，只是在外面看了一眼。觉的卧室墙壁是绿色的……芙兰看了一眼恋恋的绿色短发，好像明白了什么。回去之后也许该把自己的卧室涂成蓝色。

就这样，二人把地灵殿全都参观了一遍。芙兰准备回去继续喝下午茶，但恋恋似乎还没玩够。

“想去旧都玩吗，芙兰！”恋恋看起来兴致很高，期待地注视着芙兰。

“想！”芙兰不假思索地答应了。本来就想去那边玩玩……根本没有拒绝的理由，直接出发！

虽然恋恋早就在旧都逛过不知道多少次了，但她想带芙兰去参观，兴致非常高涨。没有片刻犹豫，二人朝着远处灯火通明的旧都中心飞去。

在飞行的时候，芙兰能够看到脚下的建筑物和人群，那些在远处看不清楚的大型建筑物也逐渐变得清晰。眼看快到了，她们找了个人少的地方降落，准备开始游览旧都。

芙兰的目光被两侧五花八门的店铺吸引过去，已经想买些东西了。街上各种地底妖怪也引起了她的注意，有边走路边往嘴里灌酒的鬼族，还有一些就不知道是什么妖怪了，芙兰只听姐姐讲过鬼族的事情。

随着二人走过几段路，芙兰越来越能体会到旧都的独特之处。这里有不少她从来没见过的事物，比如非常巨大的玉子烧，难以理解的地狱料理，芙兰有种尝尝的冲动但又不太敢真的下嘴。不过恋恋说到时候有用餐的好地方，芙兰就打消了买奇怪小吃的冲动。

走着走着，她们看到路边种着一些树木，有些鸟类在上面休息。树木不算很高，可以清楚看到上面的鸟，有几个人在下面看。芙兰对鸟没什么大兴趣，只是随便看了几眼就打算离开。不过这时她发现恋恋正聚精会神地看着某一棵树。

“恋恋，你在看什么？”

“芙兰你看那个！”恋恋伸手往树上一指。芙兰顺着这个方向看去，有一只造型奇特的鸟在树上梳理毛发。

芙兰从未见过造型如此奇特的鸟。这只鸟的头顶是深蓝色，由于它并不是正对芙兰，能看到它的背部也是深蓝色。它的翅膀呈灰色，其他部位的羽毛则是白色。它有一个长而尖锐的喙，眼睛是红色的，跟自己一样。在它低头理毛的时候，芙兰能看到它脑后有三根白色的长羽毛，非常显眼。

虽然这鸟看起来也没有非常奇怪，既不是很美也不是很丑，但芙兰总觉得它有种独特的气质。恋恋看起来对这鸟比较熟了，眼睛一眨不眨地盯着它看，似乎在期待着什么。芙兰决定先不出声问她，跟她一起安静地观察。

这鸟在理了几下毛之后就不动了，头略低，做沉思状。虽然它一动不动，但这个姿势有种莫名的喜感，让芙兰有些想笑。芙兰又看了一分钟，没发现它有什么动作，就准备去看别的鸟了。

就在这时，它动了。

毫无征兆，这只鸟突然直立起来，紧接着来回摆动翅膀拍打自己的肚皮！这一切只发生在瞬间，芙兰一时根本没反应过来，一脸呆滞地看着它意义不明的动作。然后她笑了出来。

“这鸟怎么这么好笑！”芙兰抓着恋恋的肩膀大笑起来。她自己也不知道为什么这么好笑，但这鸟怪诞的动作仿佛有种魔力，促使她笑了起来。芙兰这一笑把恋恋也逗笑了，两人笑了好久才缓过来。

这时，神秘的鸟又有新的动作。它低着头做出一副类似耸肩的样子，以夸张的幅度抬腿，在树上走来走去。芙兰没怎么留意过其他鸟类是怎么走路的，但这鸟走路明显不太正常，有种做贼心虚的滑稽感。非要形容的话，她有一次不小心看见魔理沙蹑手蹑脚地潜伏进大图书馆偷书，差不多就是这种感觉。

“这是什么鸟呀，恋恋？”芙兰一边看这只好玩的鸟在树上走路，一边问道。

“这只是来自外界的夜鹭~不知道为什么出现在这里，也不知道为什么可以在这里的有毒空气中生存，但这树上确实有一只，大家好像都很喜欢它。”恋恋笑了笑，“也许它无处不在也说不定？”

她们又观察了一段时间，感觉有些饿了。

“该吃晚饭了！我带芙兰找个地方吃吧~”恋恋迈着灵动的步伐走在前面，芙兰跟着她，想象着会去什么样的地方吃饭。难道是专门做诡异料理的地方？芙兰回忆了一下刚刚在路边看见的仰望天花板派（实际就是一堆诡异鱼头看着上方），心有余悸。旧地狱不少料理都比较诡异，她并不想吃这种东西……

正胡思乱想着，芙兰发现已经到地方了。眼前是一栋有几分熟悉的二层小屋，门口写着“旧地狱雀食堂”几个大字。

“这不是夜雀食堂吗！”芙兰有些意外，没想到夜雀食堂在这里也开了店。不过芙兰的心也放了下去，还好不是什么奇怪的餐厅。

“恋恋知道地上也有夜雀食堂，怕芙兰不习惯地底的食物，就来这边吃晚饭吧。”恋恋拉着芙兰走进夜雀食堂，找了个二人的桌子坐下。

芙兰打量着店内的装潢，看起来不同地方的夜雀食堂都长得差不多，不过做饭的厨师可能不太一样，毕竟老板娘一晚上只能选择在一家分店亲自下厨。今天米斯蒂娅应该不在这边，厨师是生面孔。

“恋恋，你想吃什么？”芙兰翻看着菜单，跟地上的夜雀食堂并没有什么差异，顶多是加了一些旧地狱风格的料理。看样子感觉很奇怪……芙兰并不想尝试它们，决定点些日料。

“我要吃炸虾天妇罗和啤酒！还要……”恋恋说了很多炸物的名字。

“啤酒配炸物吗……”芙兰更喜欢喝夜雀食堂二楼酒吧里的鸡尾酒，所以她没有点啤酒喝。她点了一些金枪鱼刺身和寿司之类，然后抱着好奇的心态点了杯梅酒。

“欸，芙兰你居然喜欢日料，我还以为你会点更西式的东西。”恋恋歪着头问芙兰。

“西式菜在家里吃的很多啦……我在外面吃饭一般都点的日料。”芙兰回答。

夜雀食堂的出餐速度飞快，这时已经在上菜了。传菜的人是一个在木桶里的绿发小姑娘，恋恋似乎与她认识，打了个招呼。接着，她们就开始享用佳肴了。

芙兰胃口不太大，所以没点太多东西，一小口一小口地吃着。恋恋就显得豪放很多，大口吃肉大口喝酒。在吃饭的时候恋恋还是有很多话题想聊，芙兰就听她说，主要是关于她在地上游玩的见闻。不过聊着聊着，芙兰感觉恋恋有些不对劲。

“恋恋，你的脸好像有点红？”芙兰感觉恋恋的脸比之前红了不少，于是开口询问。

“唔？有吗，可能是喝酒导致的吧！”恋恋说完就继续拿着啤酒杯喝了起来，丝毫不在意脸上的变化。

芙兰仔细看着她的脸，恋恋的脸之前是雪白的，现在却透着一层诱人的红晕，看起来非常可爱。不过芙兰很清楚，喝酒红脸是不能喝酒的表现，看起来她的酒量并不大。可是她就点了一杯啤酒，应该……不至于喝醉吧？

芙兰心里没底，因为她发现恋恋的话越来越多了，第三之眼也在上下摆动。“要不，你还是别喝了——”芙兰准备让恋恋停下，却发现她已经喝完了，正在吃最后的一点东西。

希望她没有醉得太厉害……芙兰只能这样想了。

“吃完啦！我们回去吧！”恋恋站起来，不小心摇晃了两下，但很快站住了。

“真的没问题吗……”芙兰面露担忧之色。

“没事没事！”恋恋笑道，“这顿饭我请客，我先去结账！”

结完账之后，芙兰和恋恋一起走出夜雀食堂。在饭前她们说好，晚饭之后就这样走回家，路上顺便再逛逛。但现在芙兰不太放心，因为她不知道身边的恋恋是否清醒。

“恋恋，你牵着我的手。”芙兰害怕恋恋摔倒，主动去牵了她的手。之前都是恋恋拉着她的手到处跑，芙兰没注意，现在才感觉恋恋的手好纤细好软……而且透着温热，让人忍不住想一直牵着。

不对不对，自己在想什么！芙兰回过神来，专心帮恋恋看路。恋恋现在的状态已经明显不对了，走路有些东倒西歪，嘴上倒是坚称自己没事。

不过这种样子的恋恋好可爱啊。芙兰也不知道自己在想什么，看着恋恋红彤彤的脸颊，她竟然有种想亲一口的冲动。“我这是怎么了……”芙兰一拍额头让自己清醒过来，不想做些过于冒犯的事。

“芙兰……玩得开心吗？下次还玩……”恋恋有些恍惚地呢喃道。她似乎没有意识到自己现在的状态，但芙兰感觉光牵手已经不能让恋恋保持平衡了。就在芙兰犹豫要不要扶着恋恋的时候，恋恋突然在地上滑了一下，整个身子朝着芙兰怀里撞去。

“唔……！”芙兰被吓了一跳，赶紧扶住恋恋。恋恋似乎有些昏沉，眼睛半睁半闭，好像快睡着了。芙兰感觉在街上走不是办法，将恋恋公主抱起来，飞到了附近的房屋顶上。

芙兰让恋恋枕在自己腿上，看着她的睡颜。恋恋这时已经完全昏睡过去，眼睛紧闭，看样子短时间内不会醒过来。这时，芙兰感觉自己正在被一种逐渐增强的躁动吞噬。

她想起了刚见面的时候，恋恋的可爱笑容。

她想起了恋恋牵着自己的手，带自己参观地灵殿，再和自己一起飞向旧都……

她想起了……

芙兰的大脑一片混乱，已经无法正常思考。她不知道是不是受到了梅酒的影响，自己也开始跟恋恋一样不清醒了。但是，此刻她想做一件事。

握住恋恋柔弱无骨的手，芙兰注视着她可爱的睡颜，慢慢托起了她的身子。同时，芙兰的身体也开始俯下。

二人的嘴唇正在缓慢靠近，靠近……

就在芙兰快要触碰到恋恋嘴唇的一刻，恋恋突然睁开了眼睛，随后立刻意识到了什么，双眼瞪得很大。芙兰没想到她这时候会醒，吓得赶紧后仰，别过头不敢看恋恋。

气氛陷入了一片尴尬的沉默。

这下完了……芙兰感觉自己脸羞得通红，恨不得赶紧消失。恋恋不知道在想什么，但本来就红的脸更红了。

就在芙兰尴尬的时候，她突然看到天上出现了一些光点。

“恋恋，那是什么！”芙兰可算是找到了话题，赶紧缓解一下气氛。

“哦！这是樱吹雪，来自地面的石樱落下来了！”恋恋也注意到了这难得的景象，立刻反应过来这是什么，“一年有少数时间能看到从天而降的石樱，我们运气真好！”

光点越来越多，向着旧地狱飘来，街上的行人也纷纷驻足观赏这难得的景象。它们发出摄人心魂的紫红色光芒，芙兰聚精会神地看着这些石樱，眼都不眨一下。

恋恋被吓了一跳之后也暂时清醒了，坐在芙兰左边一起看着石樱。然后，二人再一次沉默下来。没人有开口的勇气，只能用石樱分散自己的注意力，避免自己回忆起那尴尬的一刻。

不知过了多久，恋恋说话了。“芙兰……刚刚有点突然，我还没有缓过来……”

“恋恋对不起！我再也不会做让你感到困扰的事了！”芙兰也很害怕自己冒犯的行为伤了恋恋的心，赶紧道歉。她自己都不知道当时为什么会想做这种事……可能是鬼使神差吧。

看芙兰如此害怕，恋恋沉吟片刻，随后笑了出来。

“其实……我并不反感哦。”

说完这句话，恋恋又一次脸红了，但她没有移开视线，笑着看向芙兰。

芙兰愣住了。不知道是不是被石樱的光芒映照，恋恋的脸呈现出可爱的粉红色。芙兰摸了摸自己的脸，很烫，想必也是差不多的颜色了。这一次，她并没有犹豫，双手轻轻环抱住了恋恋的身体。

恋恋也予以回应。双唇相接，芙兰感受到了地底蔷薇的独特芬芳，那种触感是如此令人陶醉，她忍不住想索取更多。在激烈的索取后，二人的唇终于分开，留下一条亮晶晶的银线。

她们再次并肩看着石樱。不过这次，气氛不再尴尬，而是令人安心的平静。即便只是相识第一天，即使没有一人明确说出那句话，二人也已经明白了对方的心意。

埋在樱花树下之人的灵魂形成的结晶——这就是石樱的由来了。石樱的璀璨光华会是什么呢？是亡魂的美好记忆透出的色泽吗？这都不重要了。此刻二人能感觉到，无论这场樱吹雪多么绚丽，身边的人才是最为耀眼的存在。

因为这就是——爱情的力量啊。

（完）`,excerpt:`“外面的月色很美，满月向大地洒下银色的光辉……”芙兰朵露·斯卡蕾特今天也趴在客厅的沙发上看书，嘴里轻声念着书上的语句。她一手托腮，一手翻动书页，双脚悠闲地前后摆动着。 耳边传来由远及近的脚步声，芙兰将目光从书页上移开，看到姐姐拿起阳伞，好像要出门。“姐姐，你要去哪里？”她随口问了一句。 “觉邀请我去她家喝下午茶。”蕾米一边回答，一边换上外出的鞋子，准备出门了`,wordCount:8965,readingMinutes:18,externalVideo:!1,images:[]},{id:`sister-33`,edition:`sister`,order:33,rank:`第三十二棒`,ordinal:`32`,time:`23:00`,group:`main`,proxy:!1,kind:`text`,type:`同人文`,creators:[{name:`@龙胆紫苑`,url:`https://space.bilibili.com/25279854?spm_id_from=333.1369.opus.module_author_avatar.click`}],links:[{label:`同人文`,url:`https://www.bilibili.com/opus/1244975323950350336?spm_id_from=333.1035.0.0`}],title:`幕间`,note:`蕾米莉亚用食指比了一个1……两人不是姐妹的世界很少呢`,content:`“芙兰？”

“怎么了，姐姐？”

我看过了许多的命运，然后发现，我们总是姐妹。

你感到厌烦了吗？

不……

一

“就拿这个来说吧？”

“我们在做爱？”

“是的，我们是情侣，都是演员，总是在戏里扮演着姐妹。”

“我们会打扮成戏里的角色做吗？”

“似乎乐在其中呢。”

而且，在这里，我们并没有血缘的关系。

二

“还有这。”

“一所基督教的贵族女校？还真是讽刺啊……”

“也不是血缘上的姐妹吗？”

“一开始不是，但后来是了，我是二年生，有了你这个妹妹。”

此后不再有过别的妹妹。

只因我第一次见你时，望向你的第一眼，就感觉。

整颗心都要碎掉了。

三

“这个就有点俗套了。”

“我们的母亲也不是同一个了呢，突然才反应过来。”

“因为血型刚好相同，我救了你的命。”

“我就成了你的干妹妹。”

幕间

“姐妹啊，还真是神奇呢。”

“那么可以说，生来就是家人的，这一次的我们，其实非常幸运吧？”

“是啊，天生就是呢……继续看吧？”

四

“这回嘛……”

“叫小一点儿的伴侣‘妹妹’，是很正常的事情吧？”

“夫妻也是家人嘛。”

在那么多姐妹最后在一起的命运里，背德的结合也没有招致什么不幸。

姐妹关系从来不是什么阻碍，就像新叶在枝桠萌芽一样。

五

“这次，你是姐姐呢。”

“但还是姐妹哦。”

偶尔也会这样的吧？

“姐姐大人要不要试试叫我姐姐大人？”

“……不要。”

六

“这一个，因为各自的父母离异，于是两个一半的家庭拼在了一起。”

“义理上的姐妹呢。”

“但是……”

“……听到我们还是姐妹的时候，还是会感觉无比安心。”

终幕

“好啦，姐姐，我们别看这些了，比起这些，要不要明天陪陪我？”

“……好。”

我想不明白为何会这样……我甚至看到，有两个远古的部落一衣带水，一个奉你的名字，一个奉我的名字，最后交融成了一个王国，我们就成了她们的祖先姐妹……

也有我是一种小鸟，而你是这小鸟的亚种的时候。

蕾米莉亚和芙兰朵露这两个名字，好像是有魔力的一样，总是以姐妹的形式出现……反正我想，其中一定是有意义的。

但是，就算看得再多，我也很难再更爱你了。`,excerpt:`“芙兰？” “怎么了，姐姐？” 我看过了许多的命运，然后发现，我们总是姐妹。 你感到厌烦了吗？ 不…… 一 “就拿这个来说吧？” “我们在做爱？” “是的，我们是情侣，都是演员，总是在戏里扮演着姐妹。” “我们会打扮成戏里的角色做吗？” “似乎乐在其中呢。” 而且，在这里，我们并没有血缘的关系。 二 “还有这。” “一所基督教的贵族女校？还真是讽刺啊……” `,wordCount:808,readingMinutes:2,externalVideo:!1,images:[]},{id:`sister-34`,edition:`sister`,order:34,rank:`第三十三棒`,ordinal:`33`,time:`24:00`,group:`main`,proxy:!1,kind:`text`,type:`诗歌`,creators:[{name:`@流雏-左右`,url:`https://space.bilibili.com/509617690/dynamic?spm_id_from=333.1035.list.card_avatar.click`}],links:[{label:`诗歌`,url:`https://www.bilibili.com/opus/1244991593286467593?spm_id_from=333.1035.0.0`}],title:`减字木兰花·九十九(上)`,note:`写给九十九八桥的，不人气的姐妹，越考据越觉得心疼

PS:这里参考了一些零设，有八桥检校的典故，平家物语等等……铸币左右不看要求，先写的姐姐，接力的时候才发现是妹妹，一整天加急写出来的，改了七八次`,content:`减字木兰花·九十九(上)

岁穷历玖。旧谱遗徽纤指奏。
絮逐浮沤。残器尘埋世欲休。

靡寰尽朽。万井萧条弦独守。
泠响长留。一缕清音自古悠。`,excerpt:`减字木兰花·九十九(上) 岁穷历玖。旧谱遗徽纤指奏。 絮逐浮沤。残器尘埋世欲休。 靡寰尽朽。万井萧条弦独守。 泠响长留。一缕清音自古悠。`,wordCount:64,readingMinutes:1,externalVideo:!1,images:[]},{id:`sister-35`,edition:`sister`,order:35,rank:`特典第一棒`,ordinal:`特典1`,time:`9:06`,group:`tokuten`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@はるまきごはん好き`,url:`https://space.bilibili.com/34080568?spm_id_from=333.1369.opus.module_author_avatar.click`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1244846762713153571?spm_id_from=333.1387.0.0`}],title:`Where is koishi mind . Did you find koishi ？`,note:`Where is koishi mind
Did you find koishi？
“恋恋究竟在想什么呢？”
模仿了内勒马格力特的两幅作品。我觉得恋恋和超现实主义很合拍啊。然后我就会想把恋的虚无通过觉之瞳体现出来。就是这样的想法，于是这个作品就出来了。
另外恭喜恋恋获得第一，可以称帝了（bushi）
二编：之前脑子糊了点错话题了，重新再发一遍吧（）`,content:null,excerpt:`Where is koishi mind Did you find koishi？ “恋恋究竟在想什么呢？” 模仿了内勒马格力特的两幅作品。我觉得恋恋和超现实主义很合拍啊。然后我就会想把恋的虚无通过觉之瞳体现出来。就是这样的想法，于是这个作品就出来了。 另外恭喜恋恋获得第一，可以称帝了（bushi） 二编：之前脑子糊了点错话题了，重新再发一遍吧（）`,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/sister/sister-35-01.webp`,thumb:`media/sister/sister-35-01-thumb.webp`,width:2158,height:1500,thumbWidth:760,thumbHeight:528,aspectRatio:1.4387,blurDataURL:`data:image/webp;base64,UklGRqwAAABXRUJQVlA4IKAAAAAwBgCdASoYABEAPwF0rlKrJqQiqAqpYCAJagCdMoR00BhFPprqV7qAawJNnY7s9SaH7h5hk8QBemAAAP7jPEIlYQoAFIPfpN07DO41SCM1WuPWExZsx6CRdjbf+enjFhmle5gX6j5r6zhNKva8yxroj8P8WxCpX/Or4BV/WGm4SamtWjOM3EAReUylxOIZrdxrxvB8oMDSjsRx8LWQAAAA`,alt:`Where is koishi mind . Did you find koishi ？，特典第一棒，创作者 @はるまきごはん好き`}]},{id:`sister-36`,edition:`sister`,order:36,rank:`特典第二棒`,ordinal:`特典2`,time:`12:06`,group:`tokuten`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@时辰猫妖Times-up`,url:`https://space.bilibili.com/478209610`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1244806765807140867?spm_id_from=333.1387.0.0`}],title:`女仆芙兰`,note:`“可我不会用法杖啊”
“你不是说觉得魔法很酷一直找帕琪要吗，我专门给你做的”
“但是什么叫要穿上女仆服才能用的法杖！”`,content:null,excerpt:`“可我不会用法杖啊” “你不是说觉得魔法很酷一直找帕琪要吗，我专门给你做的” “但是什么叫要穿上女仆服才能用的法杖！”`,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/sister/sister-36-01.webp`,thumb:`media/sister/sister-36-01-thumb.webp`,width:2200,height:2750,thumbWidth:760,thumbHeight:950,aspectRatio:.8,blurDataURL:`data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAABwBACdASoTABgAPv1qrE6rJiQiMBgMAWAfiWMAqlwSxqlQWQv5yG2ZjFuAkAD+5xSMBOV6RdQKtMoAHZeXBKJxQCjj7uOiT7MVFIxwW7lWPtOsozE4gAAA`,alt:`女仆芙兰，特典第二棒，创作者 @时辰猫妖Times-up`}]},{id:`sister-37`,edition:`sister`,order:37,rank:`特典第三棒`,ordinal:`特典3`,time:`21:06`,group:`tokuten`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@计时器钧`,url:`https://space.bilibili.com/476280828/dynamic?spm_id_from=333.1035.list.card_avatar.click`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1244945922729705474?spm_id_from=333.1035.0.0`},{label:`插画绘制`,url:`https://www.bilibili.com/video/BV1Hjt16TEMp/?spm_id_from=333.1035.list.card_archive.click&vd_source=a870b32ee0c8f384b6a24eeb81d1cf56`}],title:`❤妹妹们的黑白巧克力`,note:null,content:null,excerpt:``,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/sister/sister-37-01.webp`,thumb:`media/sister/sister-37-01-thumb.webp`,width:2200,height:1237,thumbWidth:760,thumbHeight:427,aspectRatio:1.7785,blurDataURL:`data:image/webp;base64,UklGRoIAAABXRUJQVlA4IHYAAACwBACdASoYAA0APwFsrU8rJiQiMAgBYCAJbACdMoAD0vIbq1dYLH5V7mCWAwAAAP66bM7zNNZXmr1RBBSne5i01LDNRMB0Y8Pklt/G42H7tBqyS1yeOw8U7f4Gw6895JWh90MlAhPGUCoMhYCOyBXt0YXrksAA`,alt:`❤妹妹们的黑白巧克力，特典第三棒，创作者 @计时器钧`}]}]},{id:`elder`,tab:`姐姐日`,glyph:`姐`,date:`2026.12.06`,dateShort:`12.06`,weekday:`周日`,season:`EARLY WINTER · 2026`,kicker:`属于东方project姐姐们的 24H 接力之日`,title:`姐姐日接力作品一览`,intro:`从零点到午夜，把目光转向那些总是站在前面的身影。画与字之间，是姐姐们未曾说尽的心意。`,organizer:null,promos:[],stats:{works:36,creators:36,imageWorks:31,localImages:44,texts:5},works:[{id:`elder-01`,edition:`elder`,order:1,rank:`第一棒`,ordinal:`1`,time:`0:00`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@可燃冰块`,url:`https://space.bilibili.com/225531190`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1278388447239733346`}],title:`姐姐日`,note:`“你来啦，我们都到齐了”
“就差你了，来交流下吧”

作者留言：说实话姐姐日还真把我难住了，我感觉我应该还会完善一下后续脑子想的内容，但是奈何工作时间不足可能没完善到位（）总之就是如果所有姐姐都在一桌互相交谈怎么和妹妹交流的话，肯定很有意思吧，这一次接力也感谢让我参与了哦`,content:null,excerpt:`“你来啦，我们都到齐了” “就差你了，来交流下吧” 作者留言：说实话姐姐日还真把我难住了，我感觉我应该还会完善一下后续脑子想的内容，但是奈何工作时间不足可能没完善到位（）总之就是如果所有姐姐都在一桌互相交谈怎么和妹妹交流的话，肯定很有意思吧，这一次接力也感谢让我参与了哦`,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/elder/elder-01-01.webp`,thumb:`media/elder/elder-01-01-thumb.webp`,width:1920,height:1080,thumbWidth:760,thumbHeight:428,aspectRatio:1.7778,blurDataURL:`data:image/webp;base64,UklGRoIAAABXRUJQVlA4IHYAAACQBACdASoYAA4APwFqrU8rJaQiMAgBYCAJZgCdACdhCQMpsHkOZc3JoveZyQAA/s1m/FDvCRQdF5h/k6Slh0eYUGS7fsyCXRjrth+UrdN6xcNbHU/nPk9BGG71R6VVn9nuwsmVP0sJirzj1PxQcDg+x/UbAAAA`,alt:`姐姐日，第一棒，创作者 @可燃冰块`}]},{id:`elder-02`,edition:`elder`,order:2,rank:`第二棒`,ordinal:`2`,time:`1:00`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@录谜`,url:`https://space.bilibili.com/439250505`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1278403889813520384`}],title:null,note:`根本就没有这样的扑克牌！`,content:null,excerpt:`根本就没有这样的扑克牌！`,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/elder/elder-02-01.webp`,thumb:`media/elder/elder-02-01-thumb.webp`,width:1668,height:2420,thumbWidth:675,thumbHeight:980,aspectRatio:.6893,blurDataURL:`data:image/webp;base64,UklGRrIAAABXRUJQVlA4IKYAAADwBQCdASoRABgAPwFysFIrJqSiqAqpYCAJbACw+iQAFzrk2wlfK1hggaEpBxxpSO++42kTwxb4AAD+x2XUVRdAEypxMqPqCeRJaTQzdkOIGrJkZ+e1ybSTSGRW/zJvDLF0RZbt+V9bY1aIXJXXiDov+azMmsCeZaCTSJNeky76yuLu67klGTOzBwbzIplX0Y80cR0FOkUB/jUCN00Rgal0Jiv6AAAA`,alt:`插画，第二棒，第 1 张，创作者 @录谜`},{src:`media/elder/elder-02-02.webp`,thumb:`media/elder/elder-02-02-thumb.webp`,width:1668,height:2420,thumbWidth:675,thumbHeight:980,aspectRatio:.6893,blurDataURL:`data:image/webp;base64,UklGRqwAAABXRUJQVlA4IKAAAAAQBgCdASoRABgAPwFys1GrJqSiqAqpYCAJbACw+iMwF0YgMqxRsvxR45uST0NiP3kjDVKSxANFQoAA/tRWu0dOZ9UXwIck3CLdiferElgF5Y8WNe7gQG+c9GMjZpZvmQhncNy2QmwndS57WwDgOLPkB/V4NWyX1vwR/YdJB8gwLOj2Ue0Yu1VS7c98crjjO93mGOORFex1RbAqYqD2MAAA`,alt:`插画，第二棒，第 2 张，创作者 @录谜`}]},{id:`elder-03`,edition:`elder`,order:3,rank:`第三棒`,ordinal:`3`,time:`2:00`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@几点啊现在`,url:`https://space.bilibili.com/1370362872`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1278419351676911621`}],title:`把妹妹带出地灵殿`,note:`地灵殿的灯只留了两盏。 「姐姐，读不到也没关系。」 她把手伸过来，和我比了一个心
把第三只眼闭上，已经很久了。久到我习惯了听不见她的心声，习惯了猜她今天又跑到哪里去， 读心术能读所有人，唯独读不到她。 她把读不到的那颗心，亲手比给了我。 于是
那天，我牵着她推开了地灵殿的门。
 她一路按着帽子，说风会把心吹跑。 我说，要按住的是你的帽子——不过算了，她开心就好。 「姐姐，世界上最可爱的生物是什么？」
 「……是你。」
 「诶——姐姐刚才说什么？」
「我说，今天的太阳有点晃眼。」
「骗人。姐姐的第三只眼都睁开了。」
 「……那是因为风太大了。」
「姐姐，我们以后还来守矢神社吗？」
 「你想来，就来。」
 「那说好了。」
「……说好了。」`,content:null,excerpt:`地灵殿的灯只留了两盏。 「姐姐，读不到也没关系。」 她把手伸过来，和我比了一个心 把第三只眼闭上，已经很久了。久到我习惯了听不见她的心声，习惯了猜她今天又跑到哪里去， 读心术能读所有人，唯独读不到她。 她把读不到的那颗心，亲手比给了我。 于是 那天，我牵着她推开了地灵殿的门。 她一路按着帽子，说风会把心吹跑。 我说，要按住的是你的帽子——不过算了，她开心就好`,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/elder/elder-03-01.webp`,thumb:`media/elder/elder-03-01-thumb.webp`,width:2200,height:1235,thumbWidth:760,thumbHeight:427,aspectRatio:1.7814,blurDataURL:`data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAABQBACdASoYAA0APwFysFArJySisAgBYCAJZQDLLCc6zq3vKrvx/YDwQqUAAP7r/XPGjRHa0pp5AxaEgm3OuxW1UyxUlNAA`,alt:`把妹妹带出地灵殿，第三棒，第 1 张，创作者 @几点啊现在`},{src:`media/elder/elder-03-02.webp`,thumb:`media/elder/elder-03-02-thumb.webp`,width:1280,height:719,thumbWidth:760,thumbHeight:427,aspectRatio:1.7803,blurDataURL:`data:image/webp;base64,UklGRngAAABXRUJQVlA4IGwAAADwBACdASoYAA0APwForE6rJaQiMAgBYCAJQBWGUGXSirHTpYHWe1ODC8v2I8HHtgAA/jvP1f3DdmgV7D3LuQjBWgfZbMUty1IbY1u4WOkywSOraeqjB+mcgJZfasQWJOsaSAPXjc8Nj01wAAA=`,alt:`把妹妹带出地灵殿，第三棒，第 2 张，创作者 @几点啊现在`}]},{id:`elder-04`,edition:`elder`,order:4,rank:`第四棒`,ordinal:`4`,time:`3:00`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@toybox-`,url:`https://space.bilibili.com/493088394`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1278434985375694855`}],title:`古明地觉`,note:`额啊啊啊觉大人脑控我画的跟我没关系`,content:null,excerpt:`额啊啊啊觉大人脑控我画的跟我没关系`,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/elder/elder-04-01.webp`,thumb:`media/elder/elder-04-01-thumb.webp`,width:700,height:350,thumbWidth:700,thumbHeight:350,aspectRatio:2,blurDataURL:`data:image/webp;base64,UklGRnYAAABXRUJQVlA4IGoAAACwBACdASoYAAwAPwFqrU6rJiQiMAgBYCAJYwCxDExDXE8z2tS7Is0EMWs9gygAAPkzpjhPgJg89gS8lR3owa1skz2mxMvBWZhqwNppmNcCY3PVpY0TMUUzKKh8OxQefcx+IV7hqFl1gAAA`,alt:`古明地觉，第四棒，创作者 @toybox-`}]},{id:`elder-05`,edition:`elder`,order:5,rank:`第五棒`,ordinal:`5`,time:`4:00`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@半份抹茶麻薯Mochi`,url:`https://space.bilibili.com/1906083096`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1278450395693187106`}],title:`姐姐组`,note:`不太会画双人互动)`,content:null,excerpt:`不太会画双人互动)`,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/elder/elder-05-01.webp`,thumb:`media/elder/elder-05-01-thumb.webp`,width:2047,height:1732,thumbWidth:760,thumbHeight:643,aspectRatio:1.1819,blurDataURL:`data:image/webp;base64,UklGRowAAABXRUJQVlA4IIAAAACwBQCdASoYABQAPwForE6rJaQiMAgBYCAJYgDE2CUK6HnxHDJ3DUVxQFUhFFr9zG+bA8CrGwAA/u/Wda/Jxk9UtHhPO8vtyhWHWSHXhKz8alNgXto2T5cnnl2QisJf6Nm2WFiaHPR7S3G7lOhxFh9/OrCaCpB1hDCiAmgfCAAAAA==`,alt:`姐姐组，第五棒，创作者 @半份抹茶麻薯Mochi`}]},{id:`elder-06`,edition:`elder`,order:6,rank:`第六棒`,ordinal:`6`,time:`4:30`,group:`main`,proxy:!1,kind:`text`,type:`同人文`,creators:[{name:`@-yuri子-`,url:`https://space.bilibili.com/606473948`}],links:[{label:`同人文`,url:`https://www.bilibili.com/opus/1278458008549982214`}],title:`姐妹宣下`,note:`跌跌撞撞算是完成了... 尝试写了一下很有胡闹感觉的文章，或许真的有点梦到什么说什么的感觉）其实算是有些失败的尝试，不过好歹是铲出来啦）

里面有一些神秘的neta元素），标题“姐妹宣下”是“将军宣下”一词的改用，感兴趣也可以找找吧

这篇还是太失败了（捂脸`,content:`姐妹宣下

“绿茶。”博丽神社的巫女将一盏刚沏好的绿茶推到蕾米莉亚身前。

蕾米象征性地抿了一口，随后便迫不及待地开口:“这……绝对是异变！”

闻言，灵梦的身形愣了一下，“什么异变？”

“我的力量最近增强了数倍…”

“只是单纯地变强了也说不定呢？”

“不只是我，芙兰她——”

“姐姐是叫我吗？”

“呜哇？！”蕾米被突如其来的声音吓了一跳，从榻榻米上滑跌下去。

“芙兰你为什么会在这？”她还有些惊魂未定。

“今天地下室的锁不知道为什么，芙兰轻轻一握就碎了呢。所以就出来玩了呀！”

说完，芙兰猛地扑向她跌坐在地上的姐姐。

“姐姐你身上好香哇，芙兰喜欢，真想尝尝……”

“蕾米莉亚，不是还要说正事么？”巫女喝了口茶，呼出一团白气。

“啊对对…”蕾米有些吃力地推开黏着自己的妹妹，坐起身来，咳咳嗓子，“芙兰她的力量也增强了，而且，”她脸色一红，“看到芙兰的时候，总会有种莫名的悸动，以前都不会这样的……一定是有什么异变力量影响了我的心智。”

“什么嘛，”灵梦两肩一松，满不在乎地说，“你俩做一次就什么都解决了。”

蕾米莉亚发出了尖锐的爆鸣声。

“你……你在说些什么啊？”她气愤又有些羞涩地指着灵梦，“你这个……变态露腋巫女！”

“欸——”，灵梦一脸被扰了清净的烦闷之色，站起身来，手上不知道什么时候抓起了驱魔棒。

正当此时，又一位不速之客骑着扫帚突然闯入神社主殿。

“哟，灵梦。”魔理沙从扫帚上一跃而下，快步地贴近巫女。

灵梦瞥了她一眼，还疑惑着她想干什么时，一只手就摸到她脸颊上。

她顺势转头，魔理沙的嘴唇就直接贴上她的唇。

kiss~

“好孩子不要看哦。”蕾米遮住妹妹的双眼，自己也别过视线。

“灵梦，”魔理沙从围裙的兜中掏出一串蘑菇念珠，深情地望向灵梦，递出那串念珠，“你愿意做我的...第一百个妹妹吗？”

“魔理沙...”

“灵梦...”

“差不多给我适可而止！”硕大的驱魔棒直接砸在魔理沙脑袋上，生生砸出一个鼓起的包。

“应该是我当姐姐才对吧。”灵梦看着倒在地上的魔理沙，自言自语道。

“重点不在那种地方吧！”在一旁看戏的蕾米莉亚忍不住吐槽道。

……

灵梦揉着紧皱的眉头，“魔理沙你是说，现在人里少女之间特别流行这种……缔结义姐妹的仪式？”

刚醒来没多久，还感觉头上隐隐作痛的魔理沙回复道:“是这样的，我一开始也只是抱着玩乐的心态试试，后来就有些入魔了大概。”

“姐妹…”蕾米盯着趴在自己胳膊上的妹妹，开口说道，“也许这次异变和姐妹有关呢？”

“姐姐……这里好无聊啊，我们一块去玩些更有意思的事情吧？”芙兰贴着姐姐的耳朵轻声说道。

感受着芙兰温热的吐息不断冲入耳道，蕾米有些晕晕乎乎的…她使劲掐了自己一把，总算是清醒了些。

“果然还是要去一趟村里调查下。” 灵梦拍案而起。

“我...我也去。”蕾米莉亚快步跟上。

“芙兰也要一起！”

“你们俩太显眼了，我和魔理沙去调查就行。”巫女穿好外出的靴子，丢下这句话便走出门去。

......

“切~”蕾米满脸不甘心地走在回红魔馆的山路上，一脚将路边的石子踢得老远，“不就是巫女吗？神气什么，没有你们，我蕾米莉亚一样也能解决异变。”

“那，姐姐要做什么呢？”芙兰歪着头，轻轻一笑。

“唔，”蕾米一手托腮地思索了下，“那...既然异变是因为假姐妹变多导致的，那只要把那些假姐妹都消灭掉，异变就解决了哇。”

“喔喔！”芙兰拍手称赞，“那姐姐去杀掉假姐姐，芙兰去杀掉假妹妹，比比看谁先杀完吧！”

蕾米听完一脸黑线，“不不，在那之前，我们会先被巫女杀掉的。我的意思是，破坏她们之间的姐妹关系就好了。”

“要怎么破坏呢？”

蕾米踩在一块路边的石头上，手臂指向红魔馆的方向，昂着头说：“设立一个仲裁会，让我们这对真姐妹来判断这段关系是不是合情合理的，这个组织就叫...红魔百合会吧！”

“喔喔！”虽然芙兰完全没有听懂她的姐姐在说什么，但看到姐姐兴致这么高，她也不由得高兴起来。

......

灵梦和魔理沙在人里兜了一圈收获不多，暂且按下不表，反而是红魔百合会的筹备如火如荼（虽然主要都是某位女仆干活），两天后，蕾米莉亚以“姐妹茶会”的名义聚集起了很多乡里刚出现的义姐妹。

她站在红魔馆二楼的阳台向庭院里望去，人数远超她的预期，上至八十岁步履蹒跚的老奶，下至十几岁乳臭未干的女孩，都挤在这座庭院中。

“欢迎诸位来到红魔百合会，”蕾米左手轻微晃荡着装红酒的高脚杯，身体前倾，小臂支撑在阳台的围栏上，用右手托住腮，“接受我的挑战，得到我的认可，证明你们是真正的姐妹吧。”

说完，她放下手中的高脚杯，食指朝天伸出，一股股浓密的红雾从中腾起，很快便覆盖了整座红魔馆。

“胆怯之人现在还可以退出，”蕾米又拿起酒杯，抿了一口，“承认你们的姐妹关系是僭伪的，咲夜和美铃会保证你们安全回到村落。”

庭院中的人们看着被红雾彻底笼罩的天空，视野里满是血色，心中恐惧骇然，又闻此言，心灵不甚坚定者，双腿一软，便请求离开。

蕾米自然没有再为难她们，任由她们被架着扔出红魔馆大门。

看着庭院不一会便少了大半人，蕾米得意地微笑着，尽是些跟风流行的庸人罢了。

令她意外地是，随着数对义姐妹关系的解除，她感觉之前暴涨的力量又跌回去不少，看来这个方向是对的，的确能削弱异变的力量。

那些被丢出去的人还留下了一件东西，看起来似乎是银色的，她在楼上看不清，便让咲夜为她取来。

原来那是一串十字架念珠，不似乡里本来就有的东西，她也不管那么多，权且当成战利品收集起来堆放在了房间里。

随后，她伸手又收回了红雾。众人看见重新变得晴明的天空，不由得心中压力一轻。

“那么，第一项挑战…”

“姐姐～”蕾米话还没说完，身后便传来妹妹的呼唤，她本能地转过头去。

只见芙兰像泥头车一样朝她猛扑而来，竟然直接撞断了二楼的围栏，带着姐姐直往楼下坠去。

还好门口的咲夜眼疾手快，瞬移到楼下，稳稳接住这俩姐妹，才不至于让她们摔出个狼狈十足的模样。

“姐姐，这里怎么有这么多人，都是来陪芙兰玩的吗？”芙兰眨巴着眼看向姐姐。

刚站稳身子的蕾米回复道:“这些人是来接受姐妹试炼的。”

“那是什么？听起来好有趣，芙兰也要参加！”

“欸？”蕾米不太情愿，跟这群普通人类站在一起，本身就很掉身价了，她更不想自己参加自己设定的试炼。

“求求你了，姐姐~”芙兰继续眨巴眼，眼中似乎能看见些许泪花。

“……行，反正我们肯定是会第一个赢的。”毕竟哪个姐姐会拒绝自己妹妹如此可爱的请求呢。

在阳台上，帕秋莉站在先前蕾米的位置，宣布道:“那么，第一项挑战——在镜子迷宫中找到自己的妹妹。”

话音刚落，蕾米看着数面高达数米的镜子从天而降，落在庭院中，构成了一个复杂的迷宫。

这不小菜一碟，蕾米心想，随后她张开背后的翅膀，身体下压，纵身一跃，跃至空中，只要从上面观察这个迷宫，找出芙兰简直是轻而易举。

邦——

“为什么给一般人类的试炼会有禁飞的设定啊！”狠狠撞到上结界，接着重重地摔在地上的吸血鬼忍不住吐槽道。

疼疼疼……她揉着脑袋上刚撞出来的包。

虽然靠不了飞行，但，她和芙兰数百年的相处产生的羁绊可不是一般人类赶得上的。

蕾米向四周张望，无数面镜子中映出她奔走的身影，若是换做寻常人，早已在这迷宫中晕头转向，四处碰壁了。

“姐姐~我在这里哦。”芙兰的声音从某处传来，被镜子反射后形成层叠的回声。

这点小伎俩，芙兰哇，你还是太年轻了。蕾米径直走到一面镜子前，看着镜子中的自己，上去就是一拳。

镜子从被打中的地方破碎开来，向四周形成蛛网般的裂缝。

果然，芙兰就躲在镜子里。

“为什么姐姐这么快就能找到芙兰？”芙兰嘟起嘴，一脸不满，“这次不算，不算，芙兰要重来一次。”

可她的姐姐似乎没有再给她一次机会的意思。蕾米一把抓住她，将她从镜面中拉了出来。

不对！蕾米暗叫不好，这个分量不对。

“你果然又耍了那招吧？”

芙兰微微一笑，“那就看姐姐能不能找出剩下的三个芙兰吧？”

“轻而易举。”蕾米夸下海口道。

不靠声音，还可以靠气味啊，吸血鬼的嗅觉可是相当灵敏的。

芙兰长期待在地下室，那阵地下室的霉味和淡淡的体香混合起来产生的独特味道，她绝不会闻错。

“这里！”蕾米再次打破一面镜子，伸手一抓，果然有东西！

只是……摸到的东西，软软的，圆圆的，难道是○○吗？

想到这里，她脸上飞快地闪过一丝绯红。

不对，芙兰有这么大吗？她的手继续在那团东西上摸索着，这……恐怕有G罩杯了吧？

到底是什么东西？！她狠心用力一抓，将芙兰(？)从镜子中抓了出来。

“油库里ᗜ֊ᗜ”那团圆滚滚的只有一个头的生物，发出来非常可爱的叫声。

“这……这是什么东西？！”一位明显受惊的吸血鬼如此说道。她将那东西一下子丢出去，砸到了地上。

“油库里(T＿T)”被丢出去不明生物发出来非常可怜的声音。

“姐姐~不要这么粗暴地对待芙兰身体的一部分啦。”芙兰将那个生物捡起来，抱在身前，有些不满地向姐姐抱怨道。

“我可不记得你身体上有这块东西。。”蕾米扶额，有些无语。

不过芙兰自己都承认的话，应该那玩意也算一个“芙兰”，还有两个，蕾米心想。

声音和气味都试过了……那么还有什么呢？

现在这个迷宫里，她既听不到什么声音，也没再闻到任何气味……

但是，还有一种东西你疏忽了呀芙兰。蕾米竖起耳朵，作为吸血鬼，她是能听到同类发出的超声波的……而那声源的位置清晰无比。

“在这！啊—”蕾米打碎一面镜子，正打算把里面的“芙兰”拉出来，却被咬了一口。

蕾米小心翼翼地再次将手伸入其中，一把抓住。

这TM怎么是只蝙蝠？她看着那蝙蝠，身上的纹路还有那个标志性的帽子，好吧，这也算是“芙兰”……

她松开手，蝙蝠芙兰便飞到油库里芙兰的头上。

看着妹妹手里托着一个硕大的圆脑袋，脑袋上还站着一只蝙蝠，此情此景让蕾米不由得怀疑自己是不是还没睡醒。

还剩最后一只芙兰，蕾米已经没有可以识别妹妹的特征了，但是，她还有一个耍赖般的绝招——直觉。

是的，其实蕾米压根不需要那么多所谓的识别方式，闭着眼，阻塞住耳朵，仅凭直觉她也能够找到妹妹。

“直觉告诉我就是这里。”蕾米再度挥拳，打碎镜子，这次她学聪明了，没有立刻将手伸进去抓人。

她半蹲着，视线顺着破洞往里面看去——里面黑黢黢的，似乎什么也没有。

直觉出错了吗？蕾米怀疑着，嘶……

她还是选择相信自己的直觉，勇敢将手伸入……居然真的抓到了，这次不是什么奇奇怪怪的东西，这触感这大小，就是芙兰的小臂！

于是她赶紧用力一拉，但是没完全将芙兰拉出镜子。

她看了看，可能是光线不好，还是看不清芙兰的脸，只看到一片黑黑的。

蕾米再一拉，终于将芙兰拉出镜子，但……是不是有点不太对。

刚刚看着黑还真不是光线问题，是因为这位芙兰，纯脸黑……看不出五官的那种黑。

呃……蕾米挠挠头，将这位“芙兰·Alter”和刚刚三只芙兰放一起。

Ohno，场面变得更加诡异了...

“姐姐。”“油库里~”“吱吱。”“  。”

一道光束降下，四只“芙兰”合四为一。

“这次游戏，是姐姐的胜利呢。”芙兰微笑着说。

四周构成镜子迷宫的镜子纷纷化作齑粉消散在空气中，只有寥寥几对姐妹通过了试炼，没能通过试炼的姐妹都留下了自己的念珠，之后被丢了出去。

“那么，第二项试炼...”帕秋莉的声音还没有说完，一个巨大的阴阳玉便向她砸来。她迅速地撑起一面魔法盾牌，堪堪抵挡住这次进攻。

而那阴阳玉的主人，此时正飘在空中，大声喊道：“蕾米莉亚，出来！”

“不打招呼随意攻击我的友人可不是礼貌的行为呢。”蕾米也飞上天，她紧紧握住冈格尼尔之枪，与巫女对峙着。

“刚才的红雾，又是你搞的鬼吧？”

“是又如何？我有办法解决异变。”蕾米十分自信。

“别瞎胡闹，我和魔理沙已经搞清楚这次异变的载体了，你赶紧收拾下你弄出来的乱子，”灵梦伸出驱魔棒指着蕾米，“否则，我不介意再退治红魔馆一次。”

“你们要找的载体，”蕾米拿出一支收缴来的十字架念珠，“是这个吧？”

“这次，是我赢了！”

“还真是。”灵梦看着堆成小山的念珠，不由得感慨，也不知道她是在回复哪句话。`,excerpt:`姐妹宣下 “绿茶。”博丽神社的巫女将一盏刚沏好的绿茶推到蕾米莉亚身前。 蕾米象征性地抿了一口，随后便迫不及待地开口:“这……绝对是异变！” 闻言，灵梦的身形愣了一下，“什么异变？” “我的力量最近增强了数倍…” “只是单纯地变强了也说不定呢？” “不只是我，芙兰她——” “姐姐是叫我吗？” “呜哇？！”蕾米被突如其来的声音吓了一跳，从榻榻米上滑跌下去。 “芙`,wordCount:4711,readingMinutes:10,externalVideo:!1,images:[]},{id:`elder-07`,edition:`elder`,order:7,rank:`第七棒`,ordinal:`7`,time:`5:00`,group:`main`,proxy:!1,kind:`art`,type:`动画手书`,creators:[{name:`@芙兰爱蕾咪_rar`,url:`https://space.bilibili.com/3546810452806368`}],links:[{label:`动画手书`,url:`https://www.bilibili.com/video/BV11iCPzjE18`}],title:`变成猫猫的蕾米莉亚`,note:`蕾米莉亚变成猫猫的日常~
“假如姐姐大人变成猫猫
会怎样呢~”
跟着芙兰酱一起看看吧~
养一只蕾米猫猫这下晚上出去冒险不怕苦力怕和幻翼了（划掉）
因为调皮芙兰捣鼓魔法蕾米莉亚意外的变成了一只猫猫
于是......`,content:null,excerpt:`蕾米莉亚变成猫猫的日常~ “假如姐姐大人变成猫猫 会怎样呢~” 跟着芙兰酱一起看看吧~ 养一只蕾米猫猫这下晚上出去冒险不怕苦力怕和幻翼了（划掉） 因为调皮芙兰捣鼓魔法蕾米莉亚意外的变成了一只猫猫 于是......`,wordCount:0,readingMinutes:0,externalVideo:!0,images:[{src:`media/elder/elder-07-01.webp`,thumb:`media/elder/elder-07-01-thumb.webp`,width:1053,height:597,thumbWidth:760,thumbHeight:431,aspectRatio:1.7638,blurDataURL:`data:image/webp;base64,UklGRmwAAABXRUJQVlA4IGAAAABQBACdASoYAA4APwFysFArJySisAgBYCAJZQDKACdFZE4KpxH4BggGta4AAP7ytNw/bj4tXmUZTt2g6IL4iqLHmYWArSn9UFmNd1pPR1k9OiAYA+kzAtOttp199HSAAAA=`,alt:`变成猫猫的蕾米莉亚，第七棒，创作者 @芙兰爱蕾咪_rar`}]},{id:`elder-08`,edition:`elder`,order:8,rank:`第八棒`,ordinal:`8`,time:`5:30`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@Ssil_祭夜`,url:`https://space.bilibili.com/3493092392962810`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1278473601393098756`},{label:`插画绘制`,url:`https://www.bilibili.com/video/BV12bCwzVEyL/?spm_id_from=333.1035.list.card_archive.click`}],title:`血親🩸`,note:`这次画的好赶 以后争取不做ddl战士了（也许`,content:null,excerpt:`这次画的好赶 以后争取不做ddl战士了（也许`,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/elder/elder-08-01.webp`,thumb:`media/elder/elder-08-01-thumb.webp`,width:1500,height:2e3,thumbWidth:735,thumbHeight:980,aspectRatio:.75,blurDataURL:`data:image/webp;base64,UklGRqgAAABXRUJQVlA4IJwAAAAwBgCdASoSABgAPwFsrU6rJiQiMAgBYCAJZgCdIIjDXgS4Hf/Z7uRif/WWkTNdlnqc73PQtucGM4aAAP7tXrF0J35ml2QsD1K6qtxwjS6FJ7YC8mdTN8c2ViIW9MgaJzZpThUm6PkaRmksb3iXaXHUVm4XJH69KrOya6gw3MEB3DMJovozlQ3PDHU2sfYLflVeD8/B9OhWpowAAAA=`,alt:`血親🩸，第八棒，创作者 @Ssil_祭夜`}]},{id:`elder-09`,edition:`elder`,order:9,rank:`第九棒`,ordinal:`9`,time:`6:00`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@蓬莱Scarlet`,url:`https://space.bilibili.com/690041153`}],links:[{label:`插画`,url:`https://www.bilibili.com/video/BV1dBkYzCEUQ`}],title:`黄昏蕾咪`,note:null,content:null,excerpt:``,wordCount:0,readingMinutes:0,externalVideo:!0,images:[{src:`media/elder/elder-09-01.webp`,thumb:`media/elder/elder-09-01-thumb.webp`,width:310,height:595,thumbWidth:310,thumbHeight:595,aspectRatio:.521,blurDataURL:`data:image/webp;base64,UklGRo4AAABXRUJQVlA4IIIAAACwBACdASoNABgAPwForE6rJaQiMAgBYCAJbACsDiIAMCFMwCfmt9PU2AeiUz/YAP28dLNrbo5+mL32jbCK130Sk6JdV782cBQWH8jwCRBQWKxNjv4mb4eKMJ6JWb6Ubgupink1PE1AcG0gK3v5Jt3Fz5fBn5t7USF/yb0557vwAAAA`,alt:`黄昏蕾咪，第九棒，创作者 @蓬莱Scarlet`}]},{id:`elder-10`,edition:`elder`,order:10,rank:`第十棒`,ordinal:`10`,time:`7:00`,group:`main`,proxy:!1,kind:`art`,type:`cosplay`,creators:[{name:`@兔叽是个纯单推`,url:`https://space.bilibili.com/10541940`}],links:[{label:`cosplay`,url:`https://www.bilibili.com/opus/1278496661098725410`}],title:`蕾米莉亚cosplay`,note:`”欢迎来到红魔馆，不过，见到红魔馆的主人了，可就别想走了！“
第一次参加这样的接力，感觉只有自己好菜啊...`,content:null,excerpt:`”欢迎来到红魔馆，不过，见到红魔馆的主人了，可就别想走了！“ 第一次参加这样的接力，感觉只有自己好菜啊...`,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/elder/elder-10-01.webp`,thumb:`media/elder/elder-10-01-thumb.webp`,width:2200,height:3910,thumbWidth:551,thumbHeight:980,aspectRatio:.5627,blurDataURL:`data:image/webp;base64,UklGRm4AAABXRUJQVlA4IGIAAACQBACdASoOABgAPwFwrk+rJqQiMAgBYCAJZwDLLCdhCQRnGSEx0DHtpVLyfgAA/uw+ohhrq8t9STDVWluGIAv14y41dz56uyA/Kstf9nMusehrtQ7k+oaWuNGC7HqIrVNgAA==`,alt:`蕾米莉亚cosplay，第十棒，第 1 张，创作者 @兔叽是个纯单推`},{src:`media/elder/elder-10-02.webp`,thumb:`media/elder/elder-10-02-thumb.webp`,width:2200,height:3910,thumbWidth:551,thumbHeight:980,aspectRatio:.5627,blurDataURL:`data:image/webp;base64,UklGRmoAAABXRUJQVlA4IF4AAAAwBACdASoOABgALsGAwGAjqysrCwDASgDKAE7MjLf+CF/P6xHLdt14BkAA/vRToqMlSj4z/3BcsyvTfbH/u0RN0so6hBTuPBYPIYs6ZUtVWq+rNaYkouNaPWoxAAAA`,alt:`蕾米莉亚cosplay，第十棒，第 2 张，创作者 @兔叽是个纯单推`},{src:`media/elder/elder-10-03.webp`,thumb:`media/elder/elder-10-03-thumb.webp`,width:2200,height:3910,thumbWidth:551,thumbHeight:980,aspectRatio:.5627,blurDataURL:`data:image/webp;base64,UklGRmYAAABXRUJQVlA4IFoAAABwBACdASoOABgAPwFsrE6rJiQiMAgBYCAJZQDG9CdmRkhIiqN38e/c9G7fkAD+7D71IQn8SDOZEpsxaz8feRLdtS7d22pOuHs7P1lL3pmDk4B/ht4ki6/kAAA=`,alt:`蕾米莉亚cosplay，第十棒，第 3 张，创作者 @兔叽是个纯单推`},{src:`media/elder/elder-10-04.webp`,thumb:`media/elder/elder-10-04-thumb.webp`,width:2200,height:1238,thumbWidth:760,thumbHeight:428,aspectRatio:1.7771,blurDataURL:`data:image/webp;base64,UklGRnAAAABXRUJQVlA4IGQAAABQBACdASoYAA4APwFqrU6rJiQiMAgBYCAJZwAAatdSKLTjGWI92Fj1x7tYAP1wYOgUSo0y/Q0JpIZsvOX7fsUFWdhO7zxHbYTDrmKotjEh+RKbwgsAZ56ARU9BLQ77MuKO5wAA`,alt:`蕾米莉亚cosplay，第十棒，第 4 张，创作者 @兔叽是个纯单推`}]},{id:`elder-11`,edition:`elder`,order:11,rank:`第十一棒`,ordinal:`11`,time:`7:30`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@TwentyN1ne29`,url:`https://space.bilibili.com/476205724`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1278504392028323849`},{label:`插画绘制`,url:`https://www.bilibili.com/video/BV1Z4CAzYEsf/?spm_id_from=333.1035.list.card_archive.click`}],title:`蕾米莉亚的Axium Crisis`,note:`参考了Axium Crisis的曲绘`,content:null,excerpt:`参考了Axium Crisis的曲绘`,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/elder/elder-11-01.webp`,thumb:`media/elder/elder-11-01-thumb.webp`,width:2200,height:2552,thumbWidth:760,thumbHeight:882,aspectRatio:.8621,blurDataURL:`data:image/webp;base64,UklGRqAAAABXRUJQVlA4IJQAAABQBgCdASoVABgAPwFwrFErJiQiqA1RYCAJZgCw8bLA5jCJ5FaKZysn5w8NYJkbWojRSoh7dwQvVTnJYAD+lMQXVX0NfsG04CnM+xCNV+bbuADFlHnfXw8JLLWimPQEq6axIo5XnPU4U3HK9gNj1AmKWBQ159PN23w7GaqT76rOWQNZA3LH0vowdnUptBc6KhP7AAAA`,alt:`蕾米莉亚的Axium Crisis，第十一棒，创作者 @TwentyN1ne29`}]},{id:`elder-12`,edition:`elder`,order:12,rank:`第十二棒`,ordinal:`12`,time:`8:00`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@上常_麓华`,url:`https://space.bilibili.com/487280618`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1278512122978893824`}],title:`九十九弁弁`,note:`画了兔女郎的弁弁！`,content:null,excerpt:`画了兔女郎的弁弁！`,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/elder/elder-12-01.webp`,thumb:`media/elder/elder-12-01-thumb.webp`,width:2088,height:2784,thumbWidth:735,thumbHeight:980,aspectRatio:.75,blurDataURL:`data:image/webp;base64,UklGRpYAAABXRUJQVlA4IIoAAACwBQCdASoSABgAPv1qrU6rJiSiMBgMAWAfiWQAnTLiK2Qq3O/ib4Ji0+qvGl3BfEyJmQXGfmAA/qnCkkBFSVGGryLu+ay6KVLVRZnrjWYqZm5r+Re7gWk9JK5vSGJImQxUTxVxAWGSToc604AUuBO05LIjklQsBs13veSdAASTYu3d4BBNkKLkAAA=`,alt:`九十九弁弁，第十二棒，创作者 @上常_麓华`}]},{id:`elder-13`,edition:`elder`,order:13,rank:`第十三棒`,ordinal:`13`,time:`9:00`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@醉倒街头的伞`,url:`https://space.bilibili.com/3546838428813504`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1278527829664858133`}],title:`姐妹接力，姐姐篇`,note:`第一次画画接力，谢谢支持。`,content:null,excerpt:`第一次画画接力，谢谢支持。`,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/elder/elder-13-01.webp`,thumb:`media/elder/elder-13-01-thumb.webp`,width:1500,height:1500,thumbWidth:760,thumbHeight:760,aspectRatio:1,blurDataURL:`data:image/webp;base64,UklGRogAAABXRUJQVlA4IHwAAAAQBgCdASoYABgAPwF2slQrJyQjKAgBYCAJZgC290iBC2ZqnF7IZrdbN+RCBAmPoFtT+wmIYCeeiWgA8v/2S99xFARJo6BBaoUyFHOz2jDVgXxcCkdS/diEQxr97XW4Iztasopg8TsaMOt9EhvRgfZmFJD5+0f4Uw8LgAAA`,alt:`姐妹接力，姐姐篇，第十三棒，创作者 @醉倒街头的伞`}]},{id:`elder-14`,edition:`elder`,order:14,rank:`第十四棒`,ordinal:`14`,time:`10:00`,group:`main`,proxy:!1,kind:`text`,type:`同人文`,creators:[{name:`@小蛮想看到更多喵爷`,url:`https://space.bilibili.com/3747561919744814`}],links:[{label:`同人文`,url:`https://www.bilibili.com/opus/1278560714074619922`}],title:`地下室的纸牌屋`,note:`芙兰朵露也是东方中出场最少的人气角色之一了，她是一个怎样的孩子，会做些什么呢？自闭的她，日常是怎么和那个喜欢热闹的姐姐蕾米莉亚交流的？抱着这样的想法，写下了这篇作品，希望能喜欢。`,content:`地下室的纸牌屋

今日的红魔馆也是一如既往的昏暗，地下室的阶梯还是格外漫长。蕾米莉亚提着裙摆，顺着盘旋的楼梯，一步步往下走，鞋子叩在石板上，发出清冷而规律的回响。走到尽头那扇厚重的橡木门前时，她停下脚步，看着门环上暗沉的铜绿，忽然意识到，自己好像很久没来过这里了。

有多久没来过了呢？也许是一个月，也许是一年，自己记不太清了。

推开厚重的门，屋里一如既往不算明亮。烛光摇曳着，在深红的地毯上晃出一些斑斓。芙兰朵露盘腿坐在地上，小心翼翼的把两张黑桃纸牌抵在一起。面前的地板上正立着一座摇摇晃晃的三层纸牌屋，旁边摆着着半盒还没动过的糖渍橙皮，和一只白瓷茶壶。

“别用力关门哦，姐姐大人。”芙兰没抬头，将一张红心七轻轻架上塔尖，“风一吹就塌了。”

蕾米莉亚停在门边，手指在黄铜门把上顿了顿，把门合上的力度又轻柔了些。缓缓走到芙兰跟前，居高临下地打量着那座随时会散架的纸牌屋。

“芙兰，什么时候又迷上这种新游戏了？”

“是昨天才翻出来的旧扑克哦。”芙兰终于松开手，往后撤了半寸，确认纸牌没晃，这才抬起眼睛看她，“稀客呀，姐姐大人今天不找咲夜玩吗？”

蕾米莉亚撩起裙摆，在芙兰的身旁坐下，顺手拿过一只空茶杯倒了半杯茶，没有白雾蒸腾，显然凉了很久了。“晚些再说她。”然后端起杯子抿了一口“只是忽然想来看看你。”

“没事啦！”芙兰又从牌堆里摸出两张，没有看着蕾米莉亚，漫不经心的又开始企图搭的更高“反正姐姐大人想看芙兰什么时候都能看，毕竟已经过了四百多年了嘛，下一个四百年芙兰还会在这里哦。”

蕾米莉亚并没有回应，只是静静看着茶壶，芙兰也没有催，继续搭着她的纸牌屋，二人一时间就那么沉默了下来，只有烛光还在微微摇动。

“茶都凉成这样了，怎么不叫妖精女仆换一壶？”蕾米莉亚忽然开口，然后又倒了一杯，把冷茶喝了干净，杯子放回杯托，瓷底碰出一声清脆的响。

“因为她们很吵闹嘛。”芙兰撇撇嘴“那群小家伙一进门就叽叽喳喳的，上次端茶进来，翅膀就把芙兰搭到第四层的塔吹飞了。而且冷茶配糖渍橙皮本来就不错，姐姐大人尝一块？”

她把银盘往前推了推。蕾米莉亚捏起一小片裹着细砂糖的橙皮放进嘴里，酸甜的果香在舌尖散开。

“前几天你出门回来，好像顺手带了奇奇怪怪的东西。”蕾米莉亚目光扫过墙角堆着的那只木箱，“灵梦那家伙，没找你麻烦？”

“灵梦的话我给钱了哦，很多很多！”芙兰轻笑了几声，又架起一对人字形的牌，“倒是芙兰昨天路过图书馆的时候，帕秋莉正对着一堆发霉的魔导书发脾气，看起来好可怜呢。”

“那是帕琪咎由自取，谁让她死活不肯让咲夜把窗帘拉开晒晒太阳。”蕾米莉亚说着，也伸出手，从牌堆里抽出一张方块K，轻轻往纸牌屋左侧的空档凑，“这儿可以再放个支撑。”

“喂，手稳一点啊，姐姐大人。”

“你以为你在跟谁说话？”

蕾米莉亚嘴上傲慢，指尖却很轻柔。方块K稳稳落了位，第四层的底座总算拼齐了一半。她满意地收回手，拍了拍指尖沾上的糖霜坐了回去，背后的小蝙蝠翅膀轻轻摇晃。

屋里再度安静了下来，芙兰放牌的速度也变慢了，似乎在思考接下来怎么一气呵成把塔再搭一层，气氛再度变得静谧。

“刚才在外面，我碰见那个龙宫的使者了。”蕾米莉亚忽然开口。

“嗯？”芙兰正眯着一只眼对齐手里的红心A，“那个整天飘在云里、披着长长羽衣的家伙？”

“永江衣玖。”蕾米莉亚拖着下巴，手指在茶杯沿上慢慢划着圈，“她大概是又在替天人跑腿，我就陪她玩了一会。”

“姐姐大人又去逗她玩了？”

“我今天心情好，打得不太尽兴。”蕾米莉亚轻轻笑了笑“结果打完之后，那个女人一本正经地收起羽衣，用一种教训小孩的口吻对我说‘你要是太过任性的话，说不定有一天大家都会离你而去哦’这样的话。”

芙兰手里的红心A悬在半空，扑哧一声笑了出来。

“哈哈哈哈，她真的这么说？”

“一字不差。”

“大家都这么看姐姐大人呢~”芙兰笑得肩膀直抖，差点把面前的纸牌吹倒“姐姐大人当小孩子的形象真是超级深入人心啊，也该注意一下自己的威严哦？”

“这种事怎样都无所谓吧，我喜欢咲夜喂我蛋糕。”蕾米莉亚轻轻努了努嘴。

小翅膀又扇了扇，想起芙兰的纸牌屋扛不住，终于还是停下了。芙兰慢慢放下捂着嘴的手，把红心A又搁回地上。

“不过……”蕾米莉亚的声音忽然低了一点，好像想说什么，又好像没有再说，嘴唇动了动，又缩回去了。

“姐姐大人听进去了？”

“倒也不算听进去……”蕾米莉亚没有抬头，指腹抵着杯沿，摩挲着微微凸起的金漆。

“哈哈哈哈，姐姐过了几百年也是那么可爱。”虽然嘴上说的欢，可放牌的手却没有抖，又稳稳摆上了一张。

“说不定她说的挺对的哦，姐姐大人有一天，周围的人都哇一下受不了啦！”芙兰没有再摆弄纸牌，而是坐到了地上。

“万一哪天早上，咲夜端着红茶推开门，忽然说‘对不起大小姐，我实在受不了您的任性，恕我离开’咲夜是这么说话吗？芙兰模仿的还算很像吧。”芙兰好笑眯眯的，好像再说一个有趣的故事“帕秋莉也合上书，抱着手和姐姐说‘你太吵闹了，蕾米，我要搬走了’，说不定美铃哪天在大门口晒着太阳，也忽然不想当门卫……”

“芙兰……”蕾米莉亚打断了她，嘴里想说些什么，但终究没有开口。芙兰也没有插话，只是托着腮，安安静静地看着姐姐赤红的双眼。

“芙兰，这样很可笑吧。”蕾米莉亚又倒了一杯冷茶，手有些不太稳，茶稍微溢出来了一点点。

“那姐姐大人怎么不去问问咲夜，说自己害怕她离开呢？明明不用那么任性的对吧？”芙兰歪了歪头，笑眯眯的问。

“你明明知道的，没什么意义。”蕾米莉亚轻叹了口气，揉了揉眉心“她肯定会立刻单膝跪下来，一脸认真地发誓哪怕死后灵魂也要留在红魔馆里，甚至准备立血契，我可看不过去。”

“确实像咲夜会做的事呢，姐姐大人真了解她。”芙兰点了点头，又顺手往嘴里丢了块橙皮，“那帕秋莉呢？”

蕾米莉亚又思考了一下：“她大概只会说‘蕾米，你今天又吃错什么药了？’然后把我从图书馆里扔出来。”

“哈哈哈哈，好像确实是这么回事，毕竟难得见到忧郁的姐姐大人嘛”芙兰两只手往后一撑，腿张开着，整个身子完全舒展开了，笑眯眯的看着蕾米莉亚。

“所以啊。”蕾米莉亚抚摸着茶杯，盯着杯里已经凉透的红茶“这种丢人的话，也只有芙兰会看出来了。”

芙兰没有回答，只是咽下嘴里的橙皮，重新拿起膝头那张红心A。细白的手指夹着牌角，迎着烛光慢慢转动。火光透过她背后的七彩翼晶，在深红的地毯与石墙上投下一片斑斓的碎影。

“如果姐姐大人真的那么怕失去的话，”沉默了很久，芙兰终于开口了“其实办法也很简单哦。”

蕾米莉亚转过头，看着那双和自己相似的眼睛。

“姐姐也可以试试像我这样，把自己关起来呀！”芙兰说得极其认真，脸上还是挂着一如既往的微笑“把门锁上，什么都不要在意，也不要和外面的东西牵扯。一开始就没有的东西，不就永远不会失去了吗？”

蕾米莉亚没有接话，只是静静地注视着妹妹。

芙兰的指尖慢慢收拢，纸牌在她掌心弯出一道弧度。她抬起眼，露出一个有些危险的微笑。

“或者——还有一个更干脆的办法哦。趁着她们现在还最喜欢姐姐大人、还没来得及觉得腻的时候，干脆亲手把她们全部捏碎掉就好了。”芙兰把那张纸牌弯折到了极限“破坏掉，毁灭掉，彻底变成只属于姐姐大人的东西。那样她们就永远不会变心、永远不会走，姐姐大人也能永远记住她们死掉时最漂亮的样子呀。”

空气仿佛在这一瞬间凝固了，烛光还在摇曳着，弯曲到极致的扑克牌在芙兰指间微微发颤，仿佛下一秒就会彻底断成两截。蕾米莉亚一动不动地看着她，两双一模一样的红瞳在半空中静静相接，谁也没有移开视线。

不知沉默了多久，芙兰松开了弯曲纸牌的手指。纸牌又弹回了平整的模样。她微微倾身又拿了一张纸牌，极其小心地将那张红心A稳稳架在了第四层的塔尖上。纸牌屋轻轻晃了一下，但还是立住了。

“但是做不到吧，”芙兰拍了拍手，整个人往后一仰，回到了刚刚放松的坐姿，那股令人窒息的冷意散得一干二净，“因为那是姐姐大人嘛，其实换作我也做不到呢。我还想吃咲夜做的布丁。”

蕾米莉亚愣了愣，很快，一声没忍住的轻笑从她喉间溢了出来，眼睛弯弯的，绯色的眼睛都变得鲜活了许多。

“……布丁？”蕾米莉亚笑着问道。

“对呀，焦糖味的那种，”芙兰理直气壮地坐直身子，冲她扬了扬下巴，“底下那层焦糖烤得微微发苦，配红茶刚好。要是咲夜被捏碎了，那可就吃不到了！妖精女仆烤出来的都不好吃。”

蕾米莉亚微笑着，端起桌上那半杯早已凉透的红茶，一饮而尽。

“你呀，”她放下杯子，目光重新变得柔和“脑子里装的都是些什么乱七八糟的东西。”

“实话实说啦。”芙兰晃了晃脚尖，视线重新落回那座搭完的四层的纸牌屋上，“外头那些东西本来就脆得很，稍微不留神就会碎掉。能玩的时候就好好玩珍惜，反正——”

她顿了顿，冲姐姐笑了笑。

“反正还有下一个四百年的时光。”

蕾米莉亚接了她的话，缓慢站起了身子，拂了拂裙摆上的褶皱。看了一眼桌上那座颤巍巍却完好无损的四层纸牌屋，转身走向红木门。

“走吧。”蕾米莉亚的手扶着门把，却回头笑着说道。

“去哪儿？”芙兰歪着脑袋回问。

“大厅啊，”蕾米莉亚还是微笑着“再磨蹭下去，今天的焦糖布丁可就要被帕琪先挑走了。”

芙兰眼睛一亮，利落地从地上跳起来，绕过纸牌时还特意放轻了脚步，生怕带起的风吹倒了那座纸牌屋。

“芙兰也要吃！”

厚重的红木门被拉开，二人一同走出了这间小小的房间。烛光依旧摇曳着，四层纸牌屋立在那里，地下室没有窗子也没有风，想必会伫立很久，很久。`,excerpt:`地下室的纸牌屋 今日的红魔馆也是一如既往的昏暗，地下室的阶梯还是格外漫长。蕾米莉亚提着裙摆，顺着盘旋的楼梯，一步步往下走，鞋子叩在石板上，发出清冷而规律的回响。走到尽头那扇厚重的橡木门前时，她停下脚步，看着门环上暗沉的铜绿，忽然意识到，自己好像很久没来过这里了。 有多久没来过了呢？也许是一个月，也许是一年，自己记不太清了。 推开厚重的门，屋里一如既往不算明亮`,wordCount:3740,readingMinutes:8,externalVideo:!1,images:[]},{id:`elder-15`,edition:`elder`,order:15,rank:`第十五棒`,ordinal:`15`,time:`10:30`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@妖myon`,url:`https://space.bilibili.com/1701801832`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1278550923679891462`},{label:`插画绘制`,url:`https://www.bilibili.com/video/BV1kfk6zVEVn/?spm_id_from=333.1035.list.card_archive.click`}],title:`蕾米救妹`,note:`第一次参加绘画接力，尽管处于瓶颈期，换了好多不同的构图和人物版本，但好在还是顺利完成了`,content:null,excerpt:`第一次参加绘画接力，尽管处于瓶颈期，换了好多不同的构图和人物版本，但好在还是顺利完成了`,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/elder/elder-15-01.webp`,thumb:`media/elder/elder-15-01-thumb.webp`,width:1500,height:1607,thumbWidth:760,thumbHeight:814,aspectRatio:.9334,blurDataURL:`data:image/webp;base64,UklGRpgAAABXRUJQVlA4IIwAAAAQBgCdASoWABgAPwFqsE8rJiSiKA1RYCAJYgCo9BPz3OoFTtjQDjhc22RVT5al1Bg66/OHGsUnZgAAya772zrT4deqdJuQJqzKLPl6vajDkKRF3oE6mwsTzPk9/ngq4B3tnwUgz63yGqublyn71oswbyWa62A3r3kQ4BgD2IKzcJgC6d01WfAYj9IAAA==`,alt:`蕾米救妹，第十五棒，创作者 @妖myon`}]},{id:`elder-16`,edition:`elder`,order:16,rank:`第十六棒`,ordinal:`16`,time:`11:00`,group:`main`,proxy:!1,kind:`art`,type:`动画手书`,creators:[{name:`@梓墨RHL`,url:`https://space.bilibili.com/27651735`}],links:[{label:`动画手书`,url:`https://www.bilibili.com/video/BV1ai1izWEV7`}],title:`六兆年零一夜物语`,note:`拼尽全力尝试了以前不怎么画的风格`,content:null,excerpt:`拼尽全力尝试了以前不怎么画的风格`,wordCount:0,readingMinutes:0,externalVideo:!0,images:[{src:`media/elder/elder-16-01.webp`,thumb:`media/elder/elder-16-01-thumb.webp`,width:1062,height:598,thumbWidth:760,thumbHeight:428,aspectRatio:1.7759,blurDataURL:`data:image/webp;base64,UklGRpAAAABXRUJQVlA4IIQAAADwBACdASoYAA4APwFqrE6rJiQiMAgBYCAJbACdACdCm3F//VduWg4nqe2YpeJXhAAA+/mzwMAxSv+fxNi51u7yCNJbsr9436onOwkz4pxo95N7BWyJV2T0Tw030JmE3z2axeuKDBAqgyAPYE10Qf+nDwP34cyEys8GQAoha+pczd4AAAA=`,alt:`六兆年零一夜物语，第十六棒，创作者 @梓墨RHL`}]},{id:`elder-17`,edition:`elder`,order:17,rank:`第十七棒`,ordinal:`17`,time:`11:30`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@比那名居桃子子`,url:`https://space.bilibili.com/35318917`},{name:`@寒冬炉火`,url:`https://space.bilibili.com/15425627?spm_id_from=333.1035.0.0`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1278566239534317570`}],title:null,note:`这次是一个和@寒冬炉火 老师进行的合作接力w。非常感谢老师和我互动x画的很厉害！呜呜呜希望我没有拖炉火老师的后腿p1是表格，p1、p3是炉火老师的p2、p4是我的w`,content:null,excerpt:`这次是一个和@寒冬炉火 老师进行的合作接力w。非常感谢老师和我互动x画的很厉害！呜呜呜希望我没有拖炉火老师的后腿p1是表格，p1、p3是炉火老师的p2、p4是我的w`,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/elder/elder-17-01.webp`,thumb:`media/elder/elder-17-01-thumb.webp`,width:1080,height:1623,thumbWidth:652,thumbHeight:980,aspectRatio:.6654,blurDataURL:`data:image/webp;base64,UklGRswAAABXRUJQVlA4WAoAAAAQAAAADwAAFwAAQUxQSBYAAAABF9D/iAgQZNtcof4GYz1ARP9zt1AFVlA4IJAAAABQBACdASoQABgAPwFqrE6rJiQiMAgBYCAJYwDHD1bAZwmRWPDJWNX7/9EwAP7qAM5hz89MG9cLYkhW9YYaQbhHNxQT+GqkGQYM8faaW8FmkE//o7QyYAt8Thw6k3i1ZXER8EMEUExY+Y9YwVlw8H2f99IIoEcI99RF3aqPdVfjM4PYoFvkcFGjMA5VgABQAAA=`,alt:`插画，第十七棒，第 1 张，创作者 @比那名居桃子子、@寒冬炉火`},{src:`media/elder/elder-17-02.webp`,thumb:`media/elder/elder-17-02-thumb.webp`,width:1080,height:1080,thumbWidth:760,thumbHeight:760,aspectRatio:1,blurDataURL:`data:image/webp;base64,UklGRrIAAABXRUJQVlA4IKYAAABQBgCdASoYABgAPwFurlArJiQiqA1RYCAJZgC7M2c6DCAB3uIHDpayMLxQbOzZOH1ErhG5bxbSajN7gAD+0MraxHmkUVs0uL4kPP5fJTCt3KI3nh6A0A1qE38IeQG16Aif/Pk8lARs5fS5xuWMzwV1LF7XCFhEV0FWhPG5lDPPWXBzYqEsZRmwoiYdQvbTn7VEcF8OaylH3Zsw4XvqQFBoJ6o0pAAA`,alt:`插画，第十七棒，第 2 张，创作者 @比那名居桃子子、@寒冬炉火`},{src:`media/elder/elder-17-03.webp`,thumb:`media/elder/elder-17-03-thumb.webp`,width:1080,height:1080,thumbWidth:760,thumbHeight:760,aspectRatio:1,blurDataURL:`data:image/webp;base64,UklGRq4AAABXRUJQVlA4IKIAAAAwBgCdASoYABgAPv1wq06rJqOiMBgMAWAfiWwAnTLohVGCNKNsuLqXEMZXWId1RAKd9bXIpsyVBYnAAP7ri2HMGA/NpUNkFuNXcCxBHyk2k10+sp6xnstdsXz88rUH15gIVzO47jZmX8hnWxnNXywejIp6iNLCDRTvTRvw6R5QJJJLoA2UykUfhMa8YxmRV+9IWcmNjM8zs81YDuhrikAAAAA=`,alt:`插画，第十七棒，第 3 张，创作者 @比那名居桃子子、@寒冬炉火`},{src:`media/elder/elder-17-04.webp`,thumb:`media/elder/elder-17-04-thumb.webp`,width:1080,height:1080,thumbWidth:760,thumbHeight:760,aspectRatio:1,blurDataURL:`data:image/webp;base64,UklGRpwAAABXRUJQVlA4IJAAAAAwBgCdASoYABgAPwFwrlCrJqQiqA1RYCAJYgCo9BMcjh6//SfxeXQXStQ3fKC4dG/R74hSl/yMh2kAAP5R7RNi3dV6GKcOT6YWxnIrddduNeIbevhI/ol5HwiJY+vVDkthdTsvbcmwbmyEDx6wHfNmyDMXO8bzJmv5XgVGlSq4dOb2EOt0/eo/D+d1mLNgAAA=`,alt:`插画，第十七棒，第 4 张，创作者 @比那名居桃子子、@寒冬炉火`},{src:`media/elder/elder-17-05.webp`,thumb:`media/elder/elder-17-05-thumb.webp`,width:1080,height:1080,thumbWidth:760,thumbHeight:760,aspectRatio:1,blurDataURL:`data:image/webp;base64,UklGRp4AAABXRUJQVlA4IJIAAADwBQCdASoYABgAPwFyr1CrJyQisBgIAWAgCWoAnQASxvAkJOVV/B7mXM16N17YLdX/Onuu1P8WgAD+mTvsNvpbz/71ufHCsfgFJ6vDwopNLLomP+H/qx68MdSgFXEM6VYkITFA1Mxm61o4wpD59Rc7LOWvLoFQQJj6gMZIF3O1ShkOOWC2oy3r5btMx+y8NmCwAA==`,alt:`插画，第十七棒，第 5 张，创作者 @比那名居桃子子、@寒冬炉火`}]},{id:`elder-18`,edition:`elder`,order:18,rank:`第十八棒`,ordinal:`18`,time:`12:00`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@梓墨RHL`,url:`https://space.bilibili.com/27651735`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1278574133690499112`}],title:`古明地觉`,note:`这张的想法是和之前的妹妹日的接力相对称w（x`,content:null,excerpt:`这张的想法是和之前的妹妹日的接力相对称w（x`,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/elder/elder-18-01.webp`,thumb:`media/elder/elder-18-01-thumb.webp`,width:1280,height:1646,thumbWidth:760,thumbHeight:977,aspectRatio:.7776,blurDataURL:`data:image/webp;base64,UklGRowAAABXRUJQVlA4IIAAAAAQBgCdASoTABgAPwFyrlCrJyQisBgIAWAgCWIAvdAS0jOmDuUV0st3725jpJKqyglPaH6rG/SXg+AA9w1tbY4b8WN+mKcQnuIrUhODPYQIYSPMRCygsxOC4Xhwq8NFE7f+wZdKqckE/LqNy4gotngAraHVKcDmzZhE78KTRIAAAA==`,alt:`古明地觉，第十八棒，创作者 @梓墨RHL`}]},{id:`elder-19`,edition:`elder`,order:19,rank:`第十九棒`,ordinal:`19`,time:`12:30`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@幻想乡的Debian`,url:`https://space.bilibili.com/513026513`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1278581701433360387`},{label:`插画绘制`,url:`https://www.bilibili.com/video/BV1tGkYzaEeR/?spm_id_from=333.1035.list.card_archive.click&vd_source=a870b32ee0c8f384b6a24eeb81d1cf56`}],title:`蕾米莉亚`,note:`人生第一个东方同人绘。`,content:null,excerpt:`人生第一个东方同人绘。`,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/elder/elder-19-01.webp`,thumb:`media/elder/elder-19-01-thumb.webp`,width:1252,height:1764,thumbWidth:696,thumbHeight:980,aspectRatio:.7098,blurDataURL:`data:image/webp;base64,UklGRnwAAABXRUJQVlA4IHAAAAAQBQCdASoRABgAPvlopk6qpiMiMAwBUB8JQBbZBOdNHN63MC0sGU+9CG+CMcatieAAAP7wvf5GlDAfYvKCc2FQyJIIbLojPlZL3GAYsUjml9kYqKaP08TfkCSpMFG7ZoCvU+kDBPG7Dxn3Puew/oAA`,alt:`蕾米莉亚，第十九棒，第 1 张，创作者 @幻想乡的Debian`},{src:`media/elder/elder-19-02.webp`,thumb:`media/elder/elder-19-02-thumb.webp`,width:1252,height:1764,thumbWidth:696,thumbHeight:980,aspectRatio:.7098,blurDataURL:`data:image/webp;base64,UklGRpgBAABXRUJQVlA4WAoAAAAQAAAAEAAAFwAAQUxQSOYAAAANgB3ZtmlrbhzrPtv2yz8I++va9tHe55kJRMQE4P9y12FMtPriE315b16hg9un8Ufq6vm0H8e9THYIgHLdnJv1AdHrUwBUn5/286EExjWYAOBtTPjNgpBxo7sxN46QiCiYWm2GGPeN48l6I0q6zyV3b1JTiD0lY6U3gEhUk/mRpGoyDAyTwDs6JjlfStbrLXs5X4O1sTQUALhNSjEhgN/XPQKAefwy61Kg89Bc2jIZhWZ0agAQ5i7EjuUmo8SYsN4hKOXryUo1H9jz/APIzMPCZLbJVXw+HNI6YfhynEnb+LrojvCXAVZQOCCMAAAAEAUAnQEqEQAYAD8BcrNRqyakoqgKqWAgCUAZbTGIkFBtcpP8C/1yjfFMKX3r7vFrYAD+bwa61mdD6viDTgu98sw95HPqekEku/bOEoZf5nKS/U1cUpZHwK0J9oXOGgjmO2j/8HZOMteLv9dYnewaEfmBlFA9AKPNMxAhJ3YFgQqIdJYIihGy7WoAAAA=`,alt:`蕾米莉亚，第十九棒，第 2 张，创作者 @幻想乡的Debian`},{src:`media/elder/elder-19-03.webp`,thumb:`media/elder/elder-19-03-thumb.webp`,width:1252,height:1764,thumbWidth:696,thumbHeight:980,aspectRatio:.7098,blurDataURL:`data:image/webp;base64,UklGRpgBAABXRUJQVlA4WAoAAAAQAAAAEAAAFwAAQUxQSOYAAAANgB3ZtmlrbhzrPtv2yz8I++va9tHe55kJRMQE4P9y12FMtPriE315b16hg9un8Ufq6vm0H8e9THYIgHLdnJv1AdHrUwBUn5/286EExjWYAOBtTPjNgpBxo7sxN46QiCiYWm2GGPeN48l6I0q6zyV3b1JTiD0lY6U3gEhUk/mRpGoyDAyTwDs6JjlfStbrLXs5X4O1sTQUALhNSjEhgN/XPQKAefwy61Kg89Bc2jIZhWZ0agAQ5i7EjuUmo8SYsN4hKOXryUo1H9jz/APIzMPCZLbJVXw+HNI6YfhynEnb+LrojvCXAVZQOCCMAAAAUAUAnQEqEQAYAD8BcrNRqyakoqgKqWAgCUAZbYEBysSa7IZbv+ezsLlG+KYUwI1TurVgAP5vBZTb0HNH9ErF8fkNXTEDONmlKUWRD2UTDO1pnArTEyJE/zV1hpx+iyNBHMdtH/4OycZUKIITyvWwkixmdzI53mfdGFBKogC0CfZDJNQouKwf7Q0UAAA=`,alt:`蕾米莉亚，第十九棒，第 3 张，创作者 @幻想乡的Debian`}]},{id:`elder-20`,edition:`elder`,order:20,rank:`第二十棒`,ordinal:`20`,time:`13:00`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@风萧萧和曦`,url:`https://space.bilibili.com/699936564`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1278589651387416580`}],title:`依神紫苑`,note:`依神紫苑好萌好萌……放了两个版本`,content:null,excerpt:`依神紫苑好萌好萌……放了两个版本`,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/elder/elder-20-01.webp`,thumb:`media/elder/elder-20-01-thumb.webp`,width:1500,height:2117,thumbWidth:694,thumbHeight:980,aspectRatio:.7085,blurDataURL:`data:image/webp;base64,UklGRqoAAABXRUJQVlA4IJ4AAADQBgCdASoRABgAPwFoq0+rJaOiMBgMAWAgCWQAnTKDLqAgAeXVwCVASEKzVjHn3YzuzaHIrT7XnR7f2o72cIAAzjkwUgJy5WUsx+/B0zBuzgTRdjo/2x1AovbcAisLUqWZsVepbxJv52iw8TdF+hfGJnJx8WvccXQsriOf/DlUkt1OmJ5fym/Zj5ypC/0DOINNoUjiepz2tHd1tQAAAA==`,alt:`依神紫苑，第二十棒，第 1 张，创作者 @风萧萧和曦`},{src:`media/elder/elder-20-02.webp`,thumb:`media/elder/elder-20-02-thumb.webp`,width:1500,height:2e3,thumbWidth:735,thumbHeight:980,aspectRatio:.75,blurDataURL:`data:image/webp;base64,UklGRpAAAABXRUJQVlA4IIQAAADQBQCdASoSABgAPwFkrU+rJSQiMBgMAWAgCWQAuyEEgavV/JfAHk6Bh/3LCpxTSLhb7rsx4IAAAP7t3+UgiAxODRzqb8hzVE9IHnq2cn/JLGxipuP0tx83VqnKCE6IIriQJ5CqCDjGovZ/9YMaVjbHKKerWYO01mTc65xnAzD950IrAAA=`,alt:`依神紫苑，第二十棒，第 2 张，创作者 @风萧萧和曦`}]},{id:`elder-21`,edition:`elder`,order:21,rank:`第二十一棒`,ordinal:`21`,time:`13:30`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@上海人偶v`,url:`https://space.bilibili.com/1696316311`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1278597163327160322`},{label:`插画绘制`,url:`https://www.bilibili.com/video/BV1QYk4zXEmH/?spm_id_from=333.1035.list.card_archive.click`}],title:`威严满满大小姐`,note:null,content:null,excerpt:``,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/elder/elder-21-01.webp`,thumb:`media/elder/elder-21-01-thumb.webp`,width:2200,height:3111,thumbWidth:693,thumbHeight:980,aspectRatio:.7072,blurDataURL:`data:image/webp;base64,UklGRpIAAABXRUJQVlA4IIYAAACwBQCdASoRABgAPwF0rVKrJqOiqAqpYCAJYgC3uBMHbyWVR8u0jg/FT8AG+qqZKYORFRQkrSAA/sowY3fDG9XosWmTTajH+yxmx9tkVltanRAJUwjRmlwP9CYI0NwovrnvVbtQL/GWRInLiV4HrAYe7FPsDPpfei9bnaI4k3FA5Z2duC10AA==`,alt:`威严满满大小姐，第二十一棒，创作者 @上海人偶v`}]},{id:`elder-22`,edition:`elder`,order:22,rank:`第二十二棒`,ordinal:`22`,time:`14:00`,group:`main`,proxy:!1,kind:`text`,type:`同人文`,creators:[{name:`@龙胆紫苑`,url:`https://space.bilibili.com/25279854`}],links:[{label:`同人文`,url:`https://www.bilibili.com/opus/1278604909284950018`}],title:`山蔷薇与琉璃草`,note:null,content:`蕾米莉亚·斯卡雷特于清晨醒来。

一颗小草有三幅模样，嫩绿的春，映着萤火虫光辉的夏，哀啭的秋，但并没有冬天的衣裳可穿，因为蕾米莉亚看不到不存在的未来。

同时，蕾米莉亚·斯卡雷特又于清晨中睡去。

说到底，对于这只吸血鬼来说，梦境和现实其实并没有什么区别。她的梦境是她现实的预演，只消戴上睡帽，整个世界的小丑就纷纷开始掉眼泪，搭上一整个管弦乐团躲在幕布后面伴奏，还有披着假面活油彩的戏子在咿咿呀呀的鬼哭狼嚎，每天都有好戏上演，而蕾米莉亚根本无从选择。最后从那无常的现实回到既定的现实，她会慢慢找回那些哭脸，重逢那些悲剧，由此命运女神的威力便得以昭显。

蕾米莉亚·斯卡雷特于穿过竹林的斑驳月光中醒来。

纸门被拉开，地外之人仍然躲在屏风后面，道：你妹妹可以步入永恒，和她的痛苦一起永恒，直到世界末了。要知道治愈和永远保持现状是两码事。

蕾米莉亚·斯卡雷特于道观醒来，在那之前她已知晓她要面对的东西。无边的洋流从这四散开来，柱子支撑着天际，在这个过分夸张的舞台之中，仙人开口：

“你的妹妹挺不到修炼成仙的日子，况且——”

“况且恶魔怎有能修成正果的道理？”蕾米莉亚道出对方在梦中说过一遍的台词，此刻她感到有些厌烦。

蕾米莉亚·斯卡雷特于人里郊外醒来。

她藏住自己的尖牙和蝙蝠翅膀，躲开巫女的目光，几乎问遍了野心家和骗子，却依旧如梦中一样一无所获。

蕾米莉亚·斯卡雷特从一个现实奔向另一个现实，从一个梦境进入另一个梦境，她几乎要分不清哪里是梦境，哪里是现实。两只完全相同的黑猫围着她打转，一个月好像有连在一起的两个13号，而两个都是星期五。

蕾米莉亚在海面上醒来。

正午，月球正在杀死她，她生命所寄之月此刻变得和太阳一样致命，海面上刮起风来，它们一起让海水摇晃，摇晃，而蕾米莉亚是落入海水的一只吸血鬼。

她动弹不得，拼尽浑身解数也只能搅动周身的海水，让它们稍稍安歇一会，她的灼痛也就减轻。打水，呼吸，打水，呼吸……吸血鬼需要呼吸吗？她想象中的自己就是这样一个落水者，这片海的名字叫做命运。

至少有一件事可以选择……

清晨再从那长梦中醒来时，蕾米莉亚发现被数算的日子到了尽头，她该回家了。

终于到头了。

幽暗的红魔馆，推开雕花大门，蕾米莉亚径直地走下楼梯，来到地下，穿过昏黄的走廊，抵达尽头的房间——那是属于芙兰朵露，蕾米莉亚妹妹的小小牢笼。

“我回来了，芙兰。”知道不会有回应，但是蕾米莉亚依旧说出来了。她迈向爱妹的寝床，房间摆设上的每一颗灰尘都如她梦中所预见那样，每颗灰尘都在闪烁着凄凉的光芒。

“哎呀，这么贪睡呀，芙兰，快醒来，姐姐回来了呀。”蕾米莉亚带着一副僵住的笑，像个演员念出她的台词一样。

到了最后，蕾米莉亚还是被驯服了。

那名为命运的台本里自然没有安排回声，于是她走到床边，弯下身去——她本来想要下跪的，可是梦里，她什么都不知道，她只是当妹妹又睡着了，毕竟芙兰睡觉的时间越来越长，这也没什么奇怪的了。

她把芙兰的身子扶起来一半，让小小的芙兰靠着小小的自己身上，然后取过梳子替她梳头。在过去，芙兰赖床的时候，姐姐就会这样替她先把头发梳好，这样少到可怜的玩耍时间便会再多些。

芙兰啊……

头发好像长长了一些？

姐姐回来了呀……

是睡得太久了吗？芙兰本该濡湿的黄发现在却是干燥，比起黄金更近生锈的铜。

拜托呀……

蕾米莉亚沉默着，所有的话都在心底，那些不是命中注定的台词，那是她最后的反抗。可是即便能预料到，即便像上帝一样清晰的知道每件物事，知道每颗原子摆放的位置，但是做不到的事情就是做不到。

快醒过来吧……

没有回应，没有反应，甚至没有声音，房间里只有微乎其微的木梳划过头发的声音。

拜托……

蕾米莉亚微笑着，把芙兰朵露的身子又放回床上。

啊，果然是这样啊。

她哭了起来，或者说，流泪，没有愤怒，没有喊叫，甚至没有抽泣，像是出于一种礼节性的悲伤，然后因为自己只能表露这样的悲伤而悲伤。

啊——啊——蕾米莉亚听见心碎裂的声音，她要怎么为一件早就知道的事情而悲伤？

像是怕惊扰了熟睡的妹妹，蕾米莉亚为芙兰盖好被子，然后逃走了。

葬礼于隔天举行。

没有来吊唁的客人，也没有其他的家人，只有孤零零的姐妹俩。

芙兰朵露穿着一袭轻薄的白衣，望着是那么轻盈，躺着，一只可怜的小小鸟和她最后的囚笼。

小丘上雾气蒙蒙，今天是看不到远处的村落的。但是当天气好一些的时候，芙兰就可以看见，在她还可以下地走路的时候，她很喜欢让自己陪她去那里玩，蕾米莉亚想。

蕾米莉亚曾无数次梦见这个景象，那是那无数个梦境的终点，所有的追寻都通向妹妹的坟前，然后蕾米莉亚便会抱着头惊醒。

现在的蕾米莉亚早就哭干了眼泪，她分不清眼前是梦还是现实，这已经是无数次，她见证她妹妹的离去。

她不敢相信这是最后一次了。

会不会她再次睡去，便又回到小时候？不，蕾米莉亚从未梦见过去，记事以来，她便一直被古怪的长梦困扰。

她梦见自己的小熊碎成了几块，棉花弄的到处都是，小蕾米莉亚就把小熊藏进衣柜的最深处，一周后她发现是一只饥饿的肥老鼠把噩梦变成了现实。

她梦见对自己很好的那个人类女仆慢慢的长出皱纹，慢慢地无法再像以前那样疼爱自己，她当时不明白人类是会老的，然后她明白了。

所有的噩梦最终都会成真，无论蕾米莉亚做不做反抗。蕾米莉亚注视着什么，就能看到什么的终末。

她的妹妹，芙兰朵露·斯卡雷特也不例外……

才入幻想乡那时，蕾米莉亚和所有的前辈们一样，想要来一场昭示自己存在的异变。

要一轮血红的月亮，要遮住整个夏日的骄阳的红雾，把整个幻想乡都变为自己的游乐场。

弱者就受她的支配，遇上强者就打上一场。

这一切都因为妹妹的病而中断了。

那病源自吸血鬼对人类的诅咒，芙兰朵露的血统里混入了人类的血脉，于是终有一天……也就是那时，蕾米莉亚的噩梦开始了。

一开始只是尝不出糖果的味道，那时芙兰朵露笑着对姐姐说：“没关系的，这样以后我就不会挑食了，我会好好的吃下每一棵花椰菜的。”

然后是感受不到玩具熊的柔软。

“芙兰已经长大了，不再需要玩具熊先生陪我了。”

芙兰总是会知足，那么再多收去一些东西也无妨吧？

命运女神如此自问。

芙兰朵露的腿被收去了，它们变成了两支可悲的累赘，然后芙兰朵露学会了摇着轮椅去花园里看花。

芙兰朵露的眼睛被收去了，于是她常常会对着空无一物的房间发问：

“姐姐？你在吗？”

最后，芙兰朵露变成了一块石头。

蕾米莉亚再也无法忍受了，于是她试图去找办法解除这个诅咒——哪怕她一开始就知道自己绝对绝对无法找到办法。

只是徒资纷扰而已。

为什么是芙兰而不是我呀……

盘算着是时候了，蕾米莉亚打算帮妹妹把棺盖钉上。

“摸摸她吧，摸摸她的脸，那孩子，很喜欢呢。”

那是谁呢？只有姐姐一个人的，雾蒙蒙的葬礼，突然出现了另一个声音。

蕾米莉亚不做声，好像依旧只有她一个人似的。她拿起棺盖，很轻，对于吸血鬼来说算不上什么负担，轻的好像传说中的天堂那样。

芙兰会在这么轻飘飘的地方再走起路来，她会在那里唱歌，会有人教她怎么唱的。

“啊，你不明白吗？”

声音靠近了，蕾米莉亚感觉得到，就在自己的背后，十步，五步，两步……

然后突然闪到自己的面前，一种熟悉的感觉，这股微风轻轻的按住了蕾米莉亚的手。神奇的是，这小小的压力真的停住了蕾米莉亚的动作，连蕾米莉亚自己也不知道为何会这样。

“像这样……”

蕾米莉亚看清了来人，她也是一袭白衣，戴着白色黄丝带礼帽，望着轻飘飘的，正像那传说中素雅纯洁的天使。天使身边还有一颗绿色的眼睛，连在一圈青色的线上。

绿色头发的天使把手伸向睡美人，用手背轻轻的蹭了蹭她的左脸，然后换了只手去蹭右脸，就像小猫对她的同伴一样。

“她……很喜欢这样哦，来吧，该你了，来吧。”

蕾米莉亚就这么静静的看着这一切发生，怎么会有天使来为吸血鬼作终傅？于是蕾米莉亚放下那轻盈的，天堂一样的棺盖，走上前去，学着天使的模样轻抚妹妹的脸颊，好像她是第一次学习如何做姐姐。

凉，冰，死气沉沉的寒冷，蕾米莉亚突然想哭。

“接下来，握住她的手吧，可以紧一些，她喜欢‘被抓住’的感觉。”

天使发令，恶魔遵旨。

手，芙兰的手，有些湿，是雾的缘故吗？上次握住芙兰的是多久了？蕾米莉亚早就忘了自己在外边荒废了多少岁月，自从妹妹的病恶化到动也不能动一下的时候，她就离家去寻找解除这诅咒的方法，哪怕她早知道自己不会找到答案。

“我做错了吗？”恶魔发问，她感觉自己被妹妹抓住了，再不想松开。她当初是不是不该离家去，而是该到最后都紧握妹妹的手呢？

“该说晚安啦，不好好睡觉是坏孩子哦，来……”

天使不回答，只是继续发令，随后又是示范似的，用唇在永远睡去的小麻雀额上轻轻一点。

“晚安。”近在咫尺的蕾米莉亚把这呢喃尽收耳中。

正午了，雾要散了。

可是她欠了妹妹好多好多的晚安……蕾米莉亚的心开始空起来，好像妹妹这才离去，真正的离去，此刻已是现实，她知道不会再梦见妹妹了，哪怕是梦见妹妹的尸体。

不要！不要！蕾米莉亚不想放手。

可是，蕾米莉亚的身体太沉重了，她若继续抓着妹妹的手，妹妹就无法飞向轻飘飘的天堂。

可是吸血鬼能上天堂吗？她祈祷似的看向天使。

天使点点头，好像阳光穿过玻璃一样透过她的心思。

“如果是这孩子的话，一定没有问题的，她在那边会过得很好。”

那好，就让这成为诀别吧，蕾米莉亚松开她灌了铅的手，那手顺势垂下，好像再也举不起来了。

棺中小小的灵魂开始向天堂飘去。

蕾米莉亚再清楚不过了。或许她在命运长河里的挣扎可以稍稍改变一下未来，只是河流终将要汇入大海，一旦“未来”成为了“现在”，那么它很快也将成为“过去”，而过去已经无关命运了。

从她离家去做她自以为的对命运的反抗开始，她就已经对妹妹欠下了数也数不清的债……知道了结局却没有好好生活……唉。

但此刻她不打算欠下这最后一声晚安了。蕾米莉亚吻在方才天使吻住的地方，一次又一次，三次，好像还可以继续吻下去，只是没有。

这是最后的告别了。

“晚安，芙兰。”

“其实芙兰她，最喜欢你的晚安吻了。”

天使给恶魔落下最后的审判。

蕾米莉亚最后还是哭了，这次没有掩饰，也不再去管什么命运，痛痛快快的，像个孩子一样，终于像个孩子一样哭了。

“抱抱。”天使抱住了恶魔。

没有别的安慰，没有什么能安慰。

哭了好久好久，好久好久，足有从一片混沌到上帝创世那么久，好像蕾米莉亚已经体味过了世上所有的悲伤。

最后圣日到了，天使把恶魔扶起，她们还有工要行，她们合起力来，给可怜的小麻雀下了葬。

“好了，交出来吧，好孩子不可以玩危险的东西。”

真是奇怪，泥沙完全没有沾到天使的衣角，她依旧那么纯洁无瑕，正是这份纯洁点出蕾米莉亚打算犯下的最后的罪。

“交出来什么？我不明白……”蕾米莉亚说，但其实她清楚，天使什么都知道。那罪的载体是一个木尖桩。

木，树的尸体，用来造就另一具尸体和掩埋尸体。

尖，感觉到方向和疼痛，对准了便可以轻易撕碎洋装和血肉。

桩，像刀柄一样……

天使的食指和无名指并拢，按在蕾米莉亚的口袋上，似乎是想把这根毒刺压下去，像按揉一只猫咪的肉球一样。

蕾米莉亚打算行使她最后的自由：从命运之海里振翅而飞，追随伊卡洛斯的身影，要了结自己于骄阳之下。

按她本来的打算，在让芙兰好生安睡之后，她就会去找最近的能动起来的生物，告诉他“如果他不杀了自己那么自己就会杀了他”，如果这样的杀戮持续到了让她厌烦，那么她下一个受害者就是她自己了。

“蕾米莉亚，如果你不杀了我，那么我就杀了你。”

想象中的自己会在终局对着自己如此说，她本想找一面镜子再说台词的，随后她发现找镜子的吸血鬼太蠢了，于是哈哈大笑，这种荒诞的戏码配她正好，并不算一种耽搁。

这样的未来不在命运里而在自己的安排里，蕾米莉亚对此终于膨胀出一种恶魔该有的畅快，亵渎式的，凌驾于所谓秩序上的畅快——但那些罪恶的图腾都消失了，面前只剩下天使那张还维持着笑容的脸。

“她会不会生气？”“她会不会因此而讨厌我。”

蕾米莉亚有种把那张地狱直达票交出去的冲动，像是孩子害怕失去玩伴所以把自己最爱的玩具给她一样。

可是，都走到这里了……

“想想芙兰呀，她在等你，就在天堂之上，她在等你，等你把这一切都度过……”天使依旧微笑，对着恶魔许诺起来。

骗人，天堂什么的，怎么会存在？

就算存在，那也不是为我而留的。

蕾米莉亚无比希望芙兰朵露能有一个天堂，但她坚信自己决不会抵达那里。我承受这样的命运，难道是为了一朵轻飘飘的棉花糖吗？

神啊，你若许诺我幸福，为何又在我和幸福之前设下如此天堑？

“不！”天使震声，宛若一道雷霆把天堂推翻。“忘了那些吧，这样太卑鄙了！蕾米，我可以叫你蕾米吗？”

又一个拥抱。

“蕾米啊，你渴望幸福，像马儿要追逐水草。”

蕾米莉亚被抱在怀里，当真像一匹小马温驯地靠在主人的羊皮大衣上。

“可是小马啊，你不再想奔跑，你想停下，合上眼，就这样在雪堆里睡去，不想再管睁眼后会看见地狱还是天堂。”

天使抚上她宝石般的头发，手滑过哪里，哪里就变成鬃毛，天使轻拍她的背，她的眼里就泛起泪来。

“你现在当然需要休息，去做一个好好的梦——但是还是要醒来啊！”

我唯一的休息当是死亡……蕾米莉亚想要怒吼出来，除此之外我什么都做不了！

“我不是个好姐姐。”

嘴上说着治好妹妹的病，可实际上不是在逃避了吗？

“你是个好孩子。”

抚摸，不住的抚摸，像是一位母亲在安抚一位病痛的孩子，她也只能做到这里了，她还能说些什么呢？

“我们做个约定吧，我把这个危险的玩具收走，然后作为交换，我会给你一件更棒的礼物，怎么样？”

蕾米莉亚不点头也不摇头，于是天使直接从她的口袋里把尖桩掏出来，放到自己的口袋里。蕾米莉亚没有反抗。

“现在该上床了，好孩子该去休息。”

恶魔倚在天使的肩头，天使为她打着伞，她们回到了红魔馆。

自懂事以来，蕾米莉亚再也没有睡过这么平静的一觉。

梦里只是山川崩塌，连带着英雄并小人的遗骨一起落入暗无天日的地底，所谓亘古不变，所谓万世流芳，在足以与压力挂上钩的时间面前不过只是条活不过冬的蝉。地质级别的呼吸产生的哪怕最微小的反应对人类来说也是奇伟变化。

梦里只是大海干涸，鲸鱼的尸体腐烂的时间更长不是因为它强大而是因为它的皮囊更繁重，它们用了好几天时间窒息，然后再过上几天才被抬上天堂……或者被抛入地狱不如的地方，它们是蛋白质是营养，哪怕它们在腐烂。

蕾米莉亚看见所有的一切的全部消亡殆尽，大千万千又尽数归一，宇宙又统一回一个微不足道的点。

上帝从生命里拿走多少，就又把多少送还给生命，但是那些美丽新世界里欣欣向荣的小歌唱家与小宗教家们之中，在没有芙兰朵露的身影。

妹妹永远留在了过去的梦里，而命运不愿将重演过去给蕾米莉亚观赏。

但，她多想再见见妹妹呀……

从讲述关于世界毁灭的，温水一样的梦里醒来，蕾米莉亚一时居然不知道该去做什么——或许惟有最后一条路可走了吧？除此之外皆是徒资纷扰。

咚咚，咚咚。

好像是大雨击打窗户的声音，希望这雨不会打扰芙兰安眠吧？

芙兰！一想到芙兰，蕾米莉亚就感到心一紧，周遭的一切也都压过来，她下意识的翻开枕头——啊，那截罪恶已经被天使收走了。

蕾米莉亚转头看向窗户，可是屋外并没有下雨。

窗外只有轻薄的白色一角，像是一条露出的狐狸尾巴。是裙摆在晃？是风在晃？还是蕾米莉亚的心在晃？小猫的世界于昨日永永远远的凝固了下来，可是某条小路的边上忽地有长出一条随风摇曳的小花。

蕾米莉亚想上前看个仔细，想用她的小爪子碰碰她，但是那条白色的小尾巴唰的一下，再也找不见了。

那是昨日的天使，蕾米莉亚无比确信。

她翻出窗外，像小孩子一样，上一回这么做或许是几百年前？窄窄的窗台像可以走回童年的小路一样，只要在这里回头或许就能再看见芙兰？那时候她们姐妹俩还睡在一起……蕾米莉亚没有回头，把那只芙兰留在身后，不让她的笑声消失。

芙兰此刻在天上看着——轻飘飘的地方会不会很冷？那就带着芙兰的份，蕾米莉亚想，走向天使刚刚站立的地方，刚刚天使就在这里偷偷地望着她。

天使也是自天堂来的，可是好暖和，像小孩子一样有点发烫的，精神又活泼的暖和，对于吸血鬼来说刚刚好的温暖。蕾米莉亚在残余的体温抱住自己，左肩上是右手，右肩上是左手，看上去就像是想再抱抱芙兰但手却穿过了芙兰的灵魂一样。

她不愿意松手。

虽然没有直接见面，但是，天使确实开始来红魔馆了。

蕾米莉亚在棺材里以泪洗面的时候，棺外也随即传来漱漱的小雨似的哭声。

蕾米莉亚去酒窖里取酒，有时会发现没有关紧的龙头，比幻想乡还悠久的葡萄酒哗哗地留下，人子的血就被天使这么糟蹋。

蕾米莉亚不自觉的走向地下室，会听见匆忙逃开的脚步声，她停在芙兰的房门前，不向前也不向后，那么她就会感觉到诺大的空间里有什么属于虚无的位置被占据了，任意流动的空气里有什么和自己一起悲伤，一起望着那道不再愿意被打开的门——但是回过头去那里什么都没有。

蕾米莉亚为数不多的消遣是读书，这是她为数不多的，能保持对这个世界好奇的方式。毕竟不老老实实地一页页看下去本就会失掉不少意趣，况且她若是想要知道故事的结局的话，只消翻到末尾就好，犯不得动用她那双直达未来的眼。

哪怕贵为命运女神也有管辖不到的地带。

有一次她在看一本极好又极烂的小说，极好在于它不长，极烂在于它太短，半个时辰给了蕾咪难得能称得上是愉悦的东西。

她怀着满心欢喜地奔向结局——可是结局突然不再有意义。因为温暖，芙兰，恶作剧，天使，她们同时从背后靠近蕾米莉亚。

是她！蕾米莉亚知道。

所以故事里的公主此时卑贱得像个婢女，骑士也成了小混混，因为蕾米莉亚此时在畅想另一位好女儿的舞步。

停住了？可以感受到轻微的，混杂着砂糖和琉璃草的气息。

近，好近，近到蕾米莉亚可以一把把那呼吸抓着，让她窒息，从而好把她绑在自己身边，用一个脚镣把一只天使变成一只恶魔的宠物。

从舌尖的到肋骨，再到脚后跟的奴役，直到永远。

但是蕾米莉亚只是让眼睛回到书上，并不回头去。

如果我都察觉到了，就说明她在这很久了吧？她一定也对这个故事很感兴趣。蕾米莉亚知道。

于是公主又披上她的晚礼服，骑士也得到了可以褪去铠甲的惬意时光，恶魔大声给天使念出童话故事的结尾。

自那以后蕾米莉亚看书的时候都会大声读出来。

为什么不愿意出来见见我呢？

其实蕾米莉亚大可以看看天使在命运中的位置……她不愿意再剧透了。

蕾米莉亚曾也有朋友，一位魔法使，住在红魔馆的大图书馆里，她死于一段恋情，这世上最最忠诚的恋情。

蕾米莉亚记得她冲进图书馆用拳头把那头恶魔砸到图书馆的另一头，无数魔导书毁在这巨大的愤怒里，而那只怪物却只是晃晃脑袋，站起来，直对着蕾米莉亚笑。

你什么都做不了，微笑里是嘲弄。

你什么都做不了，甚至一点伤口都不能给我。

“要是你再和这只恶魔保持契约的话，帕琪！”

你就会被吃掉……

会死。

“我知道，蕾咪，可是她真心爱我，就像我爱着她一样。”

魔法使澄明的紫色眸子满怀爱意地望着她的爱人也望向一位教唆犯，她十分心疼地开始处理起爱人并不存在的伤口，对友人的警告她只是笑笑，她会不知道契约上写得是什么吗？那一字一句可都用的是她的鲜血啊！

被世人所恨的魔法使的夙愿却是被爱，世人的于她的恨加起来垒成多么高的山峰，她就希望她能有多么坚固，多么忠贞的爱，纵使栉风沐雨，这爱火也久久不息。

她要直到那山峰倒塌也不变更的爱！

爱，蕾米莉亚能给她的只有朋友的爱，而朋友的爱是远远不够的。

吸血鬼只能看着这只小美人鱼变成岩浆里的泡沫。

最后那只恶魔一边哭着一边笑，蕾米莉亚在旁边看着她唯一的朋友死去，死在她最爱之人的怀里。

“无论有没有契约我都永远爱你，帕秋莉大人。”恶魔说，眼里噙满泪水，泪水在烈火中蒸发，像是为了爱而掩盖悲伤——魔法使完成了她的悲愿，那爱就此便是永恒的了。

恶魔的身体也随着第一片落地的雪花一样隐去，好像这里从来未有人相爱过。

你可以看无数次剧本，蕾米莉亚。

或许你也可以改动几个字，蕾米莉亚。

但那只是把断头台换成绞刑架而已。

蕾米莉亚想要闭上眼睛。

在斯卡雷特宅某个小小的角落，有一间小小的告解室，在过往这家人还信仰上帝的年岁，这里曾经住过许多被昭示的念想。

蕾米莉亚心血来潮，不，她没有看向未来，也不愿意去确定。

两个想法：我想见你，和你一定会在这里。

蕾米莉亚走进属于罪人的那一间，她感觉就像是路过一座吵闹个不停的公共电话亭一样，一定是她在打给自己。

“喂，有人吗？”

“有哦，我在——嗯，我在，总之我在离你很远很远的地方呢。”

你不就在我的隔壁吗？或许只要稍稍踮起脚就能透过小窗看见……蕾米莉亚并没有这么不解风情。

“我想见你。”

“现在还不行。”

蕾米莉亚感到隔壁有什么东西挣扎着想要撕裂开来，而另一股力量却在使她聚合……

沉默，双方都在沉默，良久，蕾米莉亚又发问。

“你见过芙兰？”

“我是芙兰的好朋友。”

蕾米莉亚突然想起。

“我交了一个新朋友哦姐姐！”

芙兰那天特别精神，像是回光返照一样。蕾米莉亚没有太当回事。

可能是病越来越严重了吧？在地下室里怎么会有朋友？

蕾米莉亚早该想到的，之所以天使会出现葬礼上，是因为她是芙兰的朋友。

“那你和芙兰……”

给我讲讲芙兰的事吧，一种许久没有尝过血液才会有的饥饿感攀上喉头。

“提问机会已经用完啦！下面是恋恋的提问时间！”那头传来的回答让蕾米莉亚更感饥渴。

“蕾米，你真的非见我不可吗？”

“是，无论如何都想见你。”不止是见，想多和你说说话，想在被你抱抱，还有你身上的，属于芙兰的气息……

“那好，明，不，后天，后天我会来拜访的。”

“另外，说好的，今晚不要忘了看月亮。”

说好的？看月亮？

“喂？那是什么意思？”

“喂？”

对方已经把听筒放下了。

至少蕾米莉亚知道那位“天使”的名字了。

古明地恋，白色纱裙，身边绕着一圈青色的血管，线的末端是一个闭上的眼睛——她是个闭上了眼的觉妖怪。

可是，蕾米莉亚想——那只眼睛分明是睁开的呀？

没错，环绕在那个惹人怜爱的身影身边的眼球，明明就是睁开的呀？

如果是睁开的，那就说明：她一直知道蕾米莉亚在想什么。

蕾米莉亚从没有怀疑过这一点，她从始至终都觉得自己被看透了。

“因为我们都共同爱着一个人呀。”

蕾米莉亚抿一口红茶，看向窗外的月亮。

曾经的园丁告诉她：在她的家乡有一种说法：想念彼此的人们只要一起望着月亮，那么思念就能传达给对方。

可是天堂能看见月亮吗？我是那样怀念着你……

你会像我想念你一样……

蕾米莉亚的思绪被硬生生地折断了，因为她赫然望见……

望见天幕上是一轮血红色的满月。

“说好的”

“作为交换”

“礼物”

晶莹的，剔透的，如琥珀一样，其中好像扣押了几只可怜生物几十万年，月亮修得成了块带着血丝的珍珠，但是却并不显得狂躁。

后来幻想乡的贤者为着这异象调查了许久，博丽巫女也一宿没睡——可她们都是小偷，是一帮自命不凡而敢为自己戴上名为“冒险家”的牛仔帽的醉鬼而已。

这月亮是属于蕾米莉亚的，这月只属于蕾米莉亚，除此之外任何人对那月的追求都是妄念。

蕾米莉亚屏住呼吸看着这一切。

为什么？这是怎么做到的？蕾米莉亚想？可是如果是那位天使的话——说不定真的可以！

蕾米莉亚感到了置她于死地的潮汐平静下来。

重达15公克的眼球含水量为99%，小小的潮汐就在那里平静，在那里安息，由此，好像世上所有的潮汐都被画上休止符，那月亮像一支安眠曲，为潮汐奏响，世界安静了，留给蕾米莉亚的和她的绯红之月。

不！我一点也不好奇这个，我当然知道你会震惊世界！

初来乍到的蕾米莉亚想用一轮红月和一场红雾宣告自己的统治，这在她的计划之内，这正是她所期望的。

为什么等到我爱的人都消失了，你才出现？

本该属于我，也该属于芙兰，属于女仆，属于魔法使，也该属于那位园丁，蕾米莉亚想。

她早该见到这月亮了，于此时她走进花园，这里依旧是那副模样，是它的主人生前所维持的模样。

它的主人啊……蕾米莉亚开始回忆。

“美铃，你会死。”

那日蔷薇开得正好，那时小熊还在蕾米莉亚的怀里，园丁在阳光下工作，不住得擦汗。

“我知道，大小姐。”

童言无忌，当时的蕾米莉亚只是对着一位下人讲讲她的梦而已。

“唔，不过听大小姐你这么一说我果然会好奇呀！大小姐这么厉害，一定知道具体日期吧？”

蕾米莉亚告诉了园丁那个日子，然后在月亮出来后就忘了此事。

直到几百年后，园丁来辞行。

“大小姐呀，我，要去一个很远很远的地方。”

园丁的脸上带着笑，像是要去赴一个美妙的约。

如果蕾米莉亚此时没有看到桌上的日历的话……

10点，园丁没有回来。

11点，园丁没有回来。

12点，园丁没有回来。

蕾米莉亚想多等一会，日期是生灵的概念，午夜并不能成为另一天的开始，如果第一抹晨曦出现她还没有出现在地平线上……

不，园丁再也不回来了。

不知道园丁用了什么法门，那些蔷薇开得如她离开时那样好。

蕾米莉亚在书上看到，一个人死去了，就意味着和她有关的一切都被从这个世界抹除了，代表着所有记得她的人心里的某一个部分死去了。

红美铃。

蕾米莉亚猛然想起那个名字，所有记得红美铃的人，她们心里鲜活的红美铃都死了，变成一块坚冰。

但是……但是，月亮还在歌唱，记忆开始回潮。

园丁告别的那个日子，蕾米莉亚就在楼上看着她照着昨日和前日那样劳作，她额上的汗水好像是刻在那里一样，所有过往的日子共用这唯一一滴咸津津的玻璃。

她永远那样工作，永远那样辛劳，永远因为自己的工作幸福和骄傲。

唯一的变化是她擦去那亘古不变的汗珠，然后望了一眼红魔馆。

只用一眼，因为一眼把她的所爱所劳全部映下了，她可以观赏她们直到列车到站。

我不是只有一天了，我是仍旧拥有一天。

这将是我生命中最美好的一天。

是时候了，园丁心想。

蔷薇，玫瑰，百合，她审视她的杰作，她作为红魔馆的园丁转身离开。

往后花开的时候她就是花，花落的时候她也是花。

花总会落，但来年依旧会再开，她想。

即便做到了这个地步，命运女神也没有如她所愿——那花永远照着那日开放，风一吹过，整座花园都开始哈哈地笑起来，像是在说：我依旧是红美铃啊。那块坚冰永永远远地在微笑了。

献给大小姐，也献给十六夜咲夜。

在来自过去鲜红之梦里，蕾米莉亚漫步蔷薇从间，她闭上眼睛。

眼皮遮住所有的光芒，却唯有一点怎么也遮不住，像一滴滴在白纸上的墨水，越擦，它的颜色就越明亮——这不正是那日的汗珠吗？

由那小小的一点开始，整个红魔馆都苏醒过来：

红美铃的正装夺去了十六夜咲夜全部的视线，作为主人的蕾米莉亚不会在这种时候扫了仆从的兴，仅限宴会，她不用把自己放在第一位。

“赶快到美铃身旁去吧。”

说出这话的蕾米莉亚自己留在芙兰朵露的身旁，她弯下腰去亲吻妹妹的两颊。但妹妹不合时宜地咳嗽了两声，对自己不住地道歉。

蕾米莉亚摸摸她的头，说没关系。

和芙兰朵露一起咳嗽的还有帕秋莉，小恶魔像一位王子一样低处手绢，好一对璧人！

虽然蕾米莉亚仍然打心底讨厌她，但是蕾米莉亚不得不承认，她们简直天生一对。

蕾米莉亚的异变大获成功，巫女和贤者不得不对她们妥协，一旁的她们铁板一样清冷的表情可以笑话上一辈子，但这是余兴节目罢了。

妖精们好奇地看着轮椅上的芙兰朵露，却并无恶意。

“我们可以和她一起玩吗？”

“我可以和她们一起玩吗？”

蕾米莉亚说好。

蕾米莉亚屏住呼吸，她不敢把眼睛睁开，她知道这些本应都该存在，本都应该发生。

只是……

风只带来沙沙的吹过叶片的声音，妖精们从未在这里欢笑过。

蕾米莉亚赌着气，不愿意睁开眼睛，想让那个天堂多存留一会。

她就这样在蔷薇丛中睡去。

睁眼，蕾米莉亚就望见盯着自己笑的古明地恋，为自己打着一把伞。她发现自己躺在恋的腿上，而恋坐在花园的长椅上。

山蔷薇开得正好。

“早上好！蕾米！”

“早上好！恋……？”

“嗯，我在哦，蕾米。”

蕾米莉亚看了看古明地恋的“眼睛”，嗯，睁开的，没有看错。

“今天你要怎么招待我呢？”

恋看起来很高兴，高兴得像是虚空一样。

蕾米莉亚赶紧在心里想怎么招待这位贵客，根本无心留意那颗漂浮眼珠的颤抖。

去看电影吧？

约会看电影是理所当然的，这是来自女仆的说法。

红魔馆地下有一个放映厅，掌管放映机的那位女仆现在已经不叫十六夜咲夜了。

“我们看些什么？”

蕾米莉亚早把那些片子看过了，她有的是时间。

“芙兰最喜欢的那一部吧。”

“嗯，那有好多好多要看呀！”

毕竟每看一部电影，芙兰都会兴奋地说：这是我看过的最棒的电影。

蕾米莉亚选了《卡萨布兰卡》。

随着黑人钢琴家弹起《As time goes by》，里克端起酒，情不自禁地多加了一句台词：“永志不忘”

“这世界永远欢迎恋人们——”

“As time goes by——”

正如歌词所唱：

“Woman needs man

And man must have his mate

That no one can deny

it's still the same old story

A fight for love and glory

A case of do or die”

这部最伟大的爱情电影讲的是一位男人的选择，是公义还是爱情……同时也是一位女人的选择：

是旧情人还是今日的爱人？

蕾米莉亚看向一旁的恋，她的心思正在北非的卡萨布兰卡，她时不时闭上眼，时不时嘴唇微张，像是在为着什么而难受。

这是看入迷的表现吧？蕾米莉亚只是如此想，她现在已经被那张侧脸所俘获，她这才发觉她的女伴漂亮得像个天使。

是可以触摸到的天使。

恋突然转过头来，正好对上蕾米莉亚不安分的眼睛。

呀，她是个觉妖……想到一半蕾米莉亚就不敢往下想了。

蕾米莉亚只得颇为可惜地收回目光。

反正那确实值得再看一遍。

“蕾米？”

“我在。”

“这个，拿着。”

在影片的末尾，恋递给蕾米莉亚一张纸条，上面是一个陌生的地址。

“这是什么？”

“蕾米莉亚，你爱我吗？”

恋唐突地问到。

天使，天堂，礼物，血月，窗台的凝望，想做你的好孩子……

毫无疑问蕾米莉亚想对古明地恋说：

ai……

可是答案未等出口就凝结，因为蕾米莉亚想起芙兰朵露的脸。

她不能再爱上别人了。

“我的感受是和你一样的，蕾米，无论如何也忘不了芙兰的呀。”

蕾米莉亚第一次见到天使失态，姣好的面容像是要挤出去一颗眼球似地扭曲起来，眼泪和疯狂一起涌现在脸上。

同时是某种想要“闭合”的振动，像地震一样，有什么异变就要发生。

“芙兰呀……芙兰……在她不能动的日子里，我每天就在一边看着。”

蕾米莉亚感到一阵晴天霹雳——那本是她这个姐姐该做的事情！可是她逃了！她当然记得变成一具石膏像的芙兰朵露是什么样的，她一刻也不敢在那里待下去。那会叫自己疯掉的呀！

她知道古明地恋爱着自己的妹妹，只是她不知道……

蕾米莉亚开始计数那些亡命的日子，而那些日子长得不可思议。

在那长的不可思议的日子里，古明地恋一直守候在芙兰朵露的身旁。

或许更早？古明地恋或许从一开始就在芙兰身边，看着她慢慢不再是自己，而且比自己这个姐姐看得更久。

自己在逃亡的日子里她一直在那个墓穴里。

蕾米莉亚想起葬礼上的恋。

“摸摸她的脸吧”

“摸摸她的手吧”

“晚安吻”

她每天都对不会说早安的芙兰说早安。

她每天都对不会微笑的芙兰微笑。

她每天都会对不会回以自己晚安的芙兰晚安吻。

“我是多么想爱你啊，蕾米——可是，可是，明明我——”

我是那样深爱着芙兰！

即使不是觉妖怪，蕾米莉亚也听得到，因为她自己的心也是说着这番话。

如果在这之前，她或许还有底气说“自己喜欢古明地恋吧？”

她或许会邀请恋去游历幻想乡，会去找回园丁的尸体，一齐把红魔馆的电影库存看完然后选出恋最喜欢的那一部……

但是等这两份对准同一人的爱恋昭示……

她会不会喜欢上一个影子？

蕾米问自己，恋也问自己。

但答案是：我们都爱着芙兰朵露。

所以她和自己一样，想要闭上眼睛。

蕾米莉亚就眼睁睁地看着古明地恋闭上自己的第三只眼。

她知道那对于觉妖怪来说意味着什么。

很多事情，蕾米莉亚之后才知道。

“觉妖怪是没有心的。”所有人都这么说，因为所有人都害怕心思被看穿。

蕾米莉亚试过把耳朵贴在恋的胸口上，而那里没有任何声音传来。

或许最开始，恋是因为人们的厌恶才闭上眼睛的吧？然后小小的无意识四处游历，正正好好地碰见了芙兰，或许那时自己就在旁边？

无意识尾随着可怜的小吸血鬼回了家，知道了她的名字，她的住处，然后一些莫名的冲动。

她的眼睛睁开了。

就像我不知道为什么爱上你一样，古明地恋。

此时的蕾米莉亚正在帮古明地恋梳头，但她听不见自己的心声了。

在之后……蕾米莉亚不敢想象，她就在那样的芙兰身边一直待着。

所以她才想闭上眼。

无意识的恋是一枚小骰子，不受摩擦力影响，永远转动下去的小骰子，可是蕾米莉亚不知道那个骰子什么时候会自己停下，然后恰好是一个骷髅头正对着她。

一个寻常的日子，古明地恋又站在庭院里的蔷薇丛旁，手上是一把斩骨刀，然后她用这把刀对准了自己的喉咙。

正要刺下去的时候，一阵黑色的风刮过，夺走了她手中的刀，那把刀在空中打了一个旋，然后崩解，落在花丛里，只是带了几片花瓣下去。

蕾米莉亚什么也不说，只是抱着恋哭。

这是最危险的情况之一，不过蕾米莉亚已经习惯了。总之，闭上眼睛的恋就这么在红魔馆住下了。

到了晚上会轻松一些，为了保护好古明地恋，蕾米莉亚晚上总会抱着古明地恋睡去。

无意识的小兽在这里筑巢，彷佛鹅毛被另一边的振动能代替她胸口应有的东西。

破碎的心和虚无的心本就该为一颗已失去的心哭泣。

黑暗正在泛滥，但那是一种温暖的黑暗，不是那种亮堂堂的，没有救赎的黑暗，小兽就在这黑暗里一遍又一遍地怀念那具轻盈的棺椁。

她们都想紧握当下，但是又都被过去所桎梏，所以她们一齐蒙上眼睛，未来是什么样已经不重要了，只要牵着对方的手就好。

而也算是老天开眼，在那团无意识之中，蕾米莉亚也可以闭上她那望向未来的眼，她可以像个普通女孩一样做梦了，甚至有时候还会梦见妹妹。在经历了这么多之后，蕾米莉亚终于有了可以回望过去的权利，即使过去根本没有一点亮色可言，但余烬也是温暖的，骨灰都曾是被爱着的人。

在那样的梦之后蕾米莉亚总是发现泪水沾满了枕头，然后她再哭上一会，此时古明地恋也抱着她一起哭，哪怕她已经不知道为何而哭。

蕾米莉亚的心上缺了一块，名叫芙兰朵露，而古明地恋则干脆没有心，久而久之，却慢慢也结出来一颗赝品，也叫芙兰朵露。一个残次品和一个赝品就这么严丝合缝地拥抱在一起。

你们千万别以为她们不幸福——你看蕾米莉亚那空空的心，内里沾满了骨髓和血，你再看那颗虚假的心脏，这块小小的，凝聚的心魂里，全是古明地恋的泪。

你若是看见她们相拥……恍惚之中她们或许会有那么一刻像是恋人吧？但大多数时候，她们不像恋人，甚至不像朋友。

那是一对小小的寡妇，抑或者是婴儿，在没有希望，但也不会下落的未来里，她们相拥而眠，旋转，捧着来自过去的最后一点美好的残渣，像婴儿一样，不断地做着那个名为芙兰朵露的梦。

蕾米莉亚突然想起恋的纸条，于是照着纸条的地址，找到了一家杂货店。

店老板是个半妖，很殷勤地上来给蕾米莉亚做推销。

蕾米莉亚左看看，右看看，发现这里的不过都是垃圾。

她想转身就走，但是她看到了一个篮子，里面全是电影的拷贝。

恋或许为的是这个吧？

她或许曾从芙兰那里听过关于电影的事情，她或许想为我和芙兰添置一些新的片子，她或许想让我们去看看更远的，从未见过的风景……

这些“或许”只有一个方法可以验证了。

蕾米莉亚闭上眼睛，她不愿意去看有没有那样的未来，她在等待着一天，等待着古明地恋再度睁眼的一天。

不管命运里有没有那样一天。

As time goes by……

如果没有芙兰朵露的话——二人从未有过这样亵渎的念头，所以这个梦只能我们来想——或许那样的她们可以好好相爱了吧？

阿，别做这样不解风情的梦吧……`,excerpt:`蕾米莉亚·斯卡雷特于清晨醒来。 一颗小草有三幅模样，嫩绿的春，映着萤火虫光辉的夏，哀啭的秋，但并没有冬天的衣裳可穿，因为蕾米莉亚看不到不存在的未来。 同时，蕾米莉亚·斯卡雷特又于清晨中睡去。 说到底，对于这只吸血鬼来说，梦境和现实其实并没有什么区别。她的梦境是她现实的预演，只消戴上睡帽，整个世界的小丑就纷纷开始掉眼泪，搭上一整个管弦乐团躲在幕布后面伴奏，还有`,wordCount:13951,readingMinutes:27,externalVideo:!1,images:[]},{id:`elder-23`,edition:`elder`,order:23,rank:`第二十三棒`,ordinal:`23`,time:`14:30`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@瑷4饥`,url:`https://space.bilibili.com/168158883`},{name:`@48346156466`,url:`https://space.bilibili.com/388123838`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1278612642367275032`}],title:`ENTERING MIND DOMAIN`,note:null,content:null,excerpt:``,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/elder/elder-23-01.webp`,thumb:`media/elder/elder-23-01-thumb.webp`,width:2200,height:1344,thumbWidth:760,thumbHeight:464,aspectRatio:1.6369,blurDataURL:`data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAAAwBACdASoYAA8APwForE6rJaQiMAgBYCAJaQAAZNYHdq5URtt+MQfSaBAA/ufSWL+OufRTfJBs6MdV2+UKAQqidzYKAAEuNG+i4qyoazY6y9iCELsQAAAA`,alt:`ENTERING MIND DOMAIN，第二十三棒，创作者 @瑷4饥、@48346156466`}]},{id:`elder-24`,edition:`elder`,order:24,rank:`第二十四棒`,ordinal:`24`,time:`15:00`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@幻想黑块`,url:`https://space.bilibili.com/352446903`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1278620356103372850`},{label:`插画绘制`,url:`https://www.bilibili.com/video/BV1gXCTzAESg/?spm_id_from=333.1035.list.card_archive.click`}],title:`蕾米莉亚`,note:`这次画了更“吸血鬼”的蕾米，尝试了一下新的风格`,content:null,excerpt:`这次画了更“吸血鬼”的蕾米，尝试了一下新的风格`,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/elder/elder-24-01.webp`,thumb:`media/elder/elder-24-01-thumb.webp`,width:2200,height:2801,thumbWidth:760,thumbHeight:967,aspectRatio:.7854,blurDataURL:`data:image/webp;base64,UklGRnIAAABXRUJQVlA4IGYAAADwBACdASoTABgAPwFqsE8rJiSiKA1RYCAJQBibAmCZOaxQs49VFUAkiEQQBZ1hrGAA/cyDJjxLpZ1l03LHcxuYO9RspgF+Jp8H6yXckJvnOVUyShamqdZKyS4OsoDAUSQxnUgAAAA=`,alt:`蕾米莉亚，第二十四棒，创作者 @幻想黑块`}]},{id:`elder-25`,edition:`elder`,order:25,rank:`第二十五棒`,ordinal:`25`,time:`16:00`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@1839059`,url:`https://space.bilibili.com/1377771`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1278635818039115780`}],title:`斯卡雷特姐妹`,note:`是两只五百岁的圣诞老人`,content:null,excerpt:`是两只五百岁的圣诞老人`,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/elder/elder-25-01.webp`,thumb:`media/elder/elder-25-01-thumb.webp`,width:2200,height:2797,thumbWidth:760,thumbHeight:966,aspectRatio:.7866,blurDataURL:`data:image/webp;base64,UklGRpYAAABXRUJQVlA4IIoAAABwBgCdASoTABgAPwFsrk8rJiQiMAgBYCAJQBdmbkh6tp2gmsH/V9fv3q19ABQy8IrQvFS7zztfxdzSYwAA/rmKOa39QYX88CBwWvmpXAiWGQqUUDSvkFlQM1v5IzpE9Iq89hH07ifTCIiNJT0FZ/48WEV44blhXSoiBPjRIvo5Sl4uBIgAMaHkAAA=`,alt:`斯卡雷特姐妹，第二十五棒，创作者 @1839059`}]},{id:`elder-26`,edition:`elder`,order:26,rank:`第二十六棒`,ordinal:`26`,time:`17:00`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@魔法少女秘封小博`,url:`https://space.bilibili.com/1942762548`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1278651490342273028`}],title:`秋姊妹`,note:`每天一杯红薯奶，强健秋姐妹
最近板绘特别没有状态
所以在临港例会绘画角手绘了这张～`,content:null,excerpt:`每天一杯红薯奶，强健秋姐妹 最近板绘特别没有状态 所以在临港例会绘画角手绘了这张～`,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/elder/elder-26-01.webp`,thumb:`media/elder/elder-26-01-thumb.webp`,width:2200,height:1435,thumbWidth:760,thumbHeight:495,aspectRatio:1.5331,blurDataURL:`data:image/webp;base64,UklGRnwAAABXRUJQVlA4IHAAAADwBACdASoYABAAPwFsrU8rJiQiMAgBYCAJbACdMoADq0aY+12CmbYC/W2rflYJmoAA/l/RSQYyA6//Mmlpxn8mL2RlHw12Q6aMvSPZuzI1vi7W5U8KXip0+kevN0LR08uYh7+9YHJfHlxVsUOFAAAA`,alt:`秋姊妹，第二十六棒，创作者 @魔法少女秘封小博`}]},{id:`elder-27`,edition:`elder`,order:27,rank:`第二十七棒`,ordinal:`27`,time:`18:00`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@藏粮阁魔导书`,url:`https://space.bilibili.com/3546713306434121`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1278666741753315329`}],title:`第一次爱的人`,note:`「失去第一次爱的人竟然是这种感觉」

「总以为，

爱是全部的心跳

失去爱我们就要

就要  一点点慢慢的死掉」`,content:null,excerpt:`「失去第一次爱的人竟然是这种感觉」 「总以为， 爱是全部的心跳 失去爱我们就要 就要 一点点慢慢的死掉」`,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/elder/elder-27-01.webp`,thumb:`media/elder/elder-27-01-thumb.webp`,width:2200,height:1555,thumbWidth:760,thumbHeight:537,aspectRatio:1.4148,blurDataURL:`data:image/webp;base64,UklGRnIAAABXRUJQVlA4IGYAAABwBQCdASoYABEAPv1mr06rJSSiMBgMAWAfiWMAxgQSyMrVWlpgwVKH1ZtpOe1Woj53qF6YAP7v0i9ssMI/MBHrsjMQu0JIX+u1ArPtzF6mZ5zSBHNpsLyXLaMVCNu5evWgKCcSAAA=`,alt:`第一次爱的人，第二十七棒，第 1 张，创作者 @藏粮阁魔导书`},{src:`media/elder/elder-27-02.webp`,thumb:`media/elder/elder-27-02-thumb.webp`,width:2200,height:1555,thumbWidth:760,thumbHeight:537,aspectRatio:1.4148,blurDataURL:`data:image/webp;base64,UklGRpgAAABXRUJQVlA4IIwAAAAwBgCdASoYABEAPwFsrlErJaQisBgIAWAgCUAWIZ6mDMBb5XrhV7Zzdr8UzfONpZWAsP7lOaUgen4AAP7tUS2R9bvJl29rrxnVJkdG4xA8YY8eEikaacte8oI1iNnJSgT/3ZArOdT2ysnGw81ZPi2LO/JuE1RXvyWGJOs4JvGkQUAkm2reBut+TdAAAA==`,alt:`第一次爱的人，第二十七棒，第 2 张，创作者 @藏粮阁魔导书`}]},{id:`elder-28`,edition:`elder`,order:28,rank:`第二十八棒`,ordinal:`28`,time:`19:00`,group:`main`,proxy:!1,kind:`art`,type:`cosplay`,creators:[{name:`@弁星落`,url:`https://space.bilibili.com/3493105258989847`}],links:[{label:`cosplay`,url:`https://www.bilibili.com/video/BV1eRCwzxEVa`}],title:`弁知秋`,note:`拍了有段时间了算存货吧，很喜欢弁弁总觉得有种很特殊的共鸣不自觉地就喜欢上了`,content:null,excerpt:`拍了有段时间了算存货吧，很喜欢弁弁总觉得有种很特殊的共鸣不自觉地就喜欢上了`,wordCount:0,readingMinutes:0,externalVideo:!0,images:[{src:`media/elder/elder-28-01.webp`,thumb:`media/elder/elder-28-01-thumb.webp`,width:897,height:596,thumbWidth:760,thumbHeight:505,aspectRatio:1.505,blurDataURL:`data:image/webp;base64,UklGRm4AAABXRUJQVlA4IGIAAACwBACdASoYABAAPwFqrU6rJiQiMAgBYCAJZQDG9CXdEpuvdNccnPzHbTVHWgEAAPgyebIdhmG4WKbSnaimq/F48AP3ZHJMFlwso3Q0yFz7JZAPVpVBj20U9i4OjfiZBV+oAA==`,alt:`弁知秋，第二十八棒，创作者 @弁星落`}]},{id:`elder-29`,edition:`elder`,order:29,rank:`第二十九棒`,ordinal:`29`,time:`19:30`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@弁星落`,url:`https://space.bilibili.com/3493105258989847`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1278689958213713939`}],title:`姐姐我要这个`,note:`姐姐我要这个~🌙`,content:null,excerpt:`姐姐我要这个~🌙`,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/elder/elder-29-01.webp`,thumb:`media/elder/elder-29-01-thumb.webp`,width:1200,height:675,thumbWidth:760,thumbHeight:428,aspectRatio:1.7778,blurDataURL:`data:image/webp;base64,UklGRkoAAABXRUJQVlA4ID4AAAAwBACdASoYAA4APwFsrk+rJiQiMAgBYCAJZwDM0CWNjRokS67i7VOIHAAA/u/C1W89PEcsVazeKXcafwAAAA==`,alt:`姐姐我要这个，第二十九棒，创作者 @弁星落`}]},{id:`elder-30`,edition:`elder`,order:30,rank:`第三十棒`,ordinal:`30`,time:`20:00`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@厄淵`,url:`https://space.bilibili.com/3493109413447941`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1278697833069805592`},{label:`插画绘制`,url:`https://www.bilibili.com/video/BV1CrCKzDE27/?spm_id_from=333.1035.list.card_archive.click`}],title:`赤林檎`,note:`画得很潦草(大概是今年最后一次接力了，本来想画觉恋但是一直都没想到合适的构图。。。不过背德也不错()
画完这个baka才发现忘了画蕾米的手环`,content:null,excerpt:`画得很潦草(大概是今年最后一次接力了，本来想画觉恋但是一直都没想到合适的构图。。。不过背德也不错() 画完这个baka才发现忘了画蕾米的手环`,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/elder/elder-30-01.webp`,thumb:`media/elder/elder-30-01-thumb.webp`,width:1682,height:1805,thumbWidth:760,thumbHeight:816,aspectRatio:.9319,blurDataURL:`data:image/webp;base64,UklGRr4AAABXRUJQVlA4ILIAAABwBgCdASoWABgAPwFwtFGrJiUiqAqpYCAJaACw7BPVzugPmLDh0WVVf2ECXwpJwV46+1VXbw4chaXrAAAA/tpsC9B0DpvgViDSP9VIk5Stq6k9WFlCYkpaqu98N36jU6h9fWIIC4/reHzu4wpY5sZEQndxdUngD5HfGVJjaB15HqNkP8kLFgbKhpNt5d+LZAhm2XrvcPRURJrFwz4PVdWFC1NZqqHngmea4o0WPAtebwAA`,alt:`赤林檎，第三十棒，创作者 @厄淵`}]},{id:`elder-31`,edition:`elder`,order:31,rank:`第三十一棒`,ordinal:`31`,time:`20:30`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@我就思懒得起名`,url:`https://space.bilibili.com/521964452`}],links:[{label:`插画`,url:`https://www.bilibili.com/video/BV1pAkCzEEZe`}],title:`你眼眸中所映的鲜红之月`,note:`我骗你的，其实我根本不会画画，每一笔落下去的位置都是我猜的，画出来什么效果是我赌的，我其实是赌王（我就这样和诡秘一起参加接力`,content:null,excerpt:`我骗你的，其实我根本不会画画，每一笔落下去的位置都是我猜的，画出来什么效果是我赌的，我其实是赌王（我就这样和诡秘一起参加接力`,wordCount:0,readingMinutes:0,externalVideo:!0,images:[{src:`media/elder/elder-31-01.webp`,thumb:`media/elder/elder-31-01-thumb.webp`,width:843,height:567,thumbWidth:760,thumbHeight:511,aspectRatio:1.4868,blurDataURL:`data:image/webp;base64,UklGRnQAAABXRUJQVlA4IGgAAACQBACdASoYABAAPwFurU6rJqQiMAgBYCAJQAAMy5MICoqTJfACfL0hB6A4jqAA/u/VuSJYPaduoor8J3SVtTxkEzHzXQGN2+tit2pKDBMmP8eWEXe1dRSR4VgXd3FhVNYuBzAWmkzgAA==`,alt:`你眼眸中所映的鲜红之月，第三十一棒，创作者 @我就思懒得起名`}]},{id:`elder-32`,edition:`elder`,order:32,rank:`第三十二棒`,ordinal:`32`,time:`21:00`,group:`main`,proxy:!1,kind:`text`,type:`同人文`,creators:[{name:`@SL8167`,url:`https://space.bilibili.com/470028352`}],links:[{label:`同人文`,url:`https://www.bilibili.com/opus/1278713125302960165`}],title:`追忆之爱`,note:`本篇《追忆之爱》是妹妹日《花之安魂曲》的续作。`,content:`被认为不幸的人……无论做什么，都不会成功。无论做什么，都会带来无止境的不幸。

第一章   伴随光明而来的……

露娜萨看见大榉树后的天空出现了彩虹。

她原本正慢悠悠地散着步，走在连接洋馆与花田的小径上。时值岁末，雪季提前到来了。

晦暗的天空中，不知何时现出了彩虹，就好像突然浮现在河对岸的村落上空似的。“冬天也有彩虹啊。”露娜萨这样想。那道彩虹是如此飘忽不定，仿佛随时都可能消失一般。露娜萨静静眺望了一会儿。

冬日昼短夜长，还未到骚灵所熟识的夜晚，远方的天际线已悄然黯淡下来。或许是飘落雪花的缘故，若隐若现的彩虹看起来格外美丽。

“你看，彩虹……一到这时候就会……”

传来兴奋的叫喊声。

显然是跟在身后的梅露兰也发现了彩虹，梅露兰大声喊着：“噢，莉莉卡，莉莉卡——彩虹，彩虹，瞧，出彩虹了！”边喊边向更远处的莉莉卡招手。

露娜萨平静地望着两位妹妹。三姐妹一同生活在洋馆中，已不知过去多久了。不过，三人从不在意相处的时间，因为普莉兹姆利巴的三姐妹都是由大魔法创造出的骚灵。骚灵是不会在意时间的。

骚灵只在意声音，所以无论何时都特别吵。说来也奇怪，三姐妹中最沉稳的露娜萨，总给人一种安静的印象。可是，虽然很难想象，但……实际上，露娜萨的喧闹程度丝毫不亚于两位妹妹。不过，她的吵闹方式与妹妹们有所不同。至少在彩虹面前，露娜萨并不觉得干劲满满。况且……

“……真的，闹腾过头了。”

露娜萨嘟哝了一句。她并不觉得妹妹们这么吵闹有什么不好的地方。但这样吵下去真的没问题吗？——她有些担心这个。可是，妹妹们从来不会关注这种事。

即便感受到了来自露娜萨的视线，两位妹妹仍闹腾得厉害。这也不奇怪，毕竟她们是骚灵……喧闹是骚灵的使命。不过，喧闹是由大魔法赋予的使命，亦或是她们与生俱来的天性呢？答案无人知晓，但露娜萨时常会思考这些问题。相比之下，或许是露娜萨显得比较奇怪。“奇怪……难道我很奇怪吗？”露娜萨不由得这样想。想着想着，身体已不知不觉地沿着小石子路走向河边。妹妹们的吵闹声也渐行渐远了。

其实，露娜萨本就想一个人到河边散步。

奈何妹妹们总自说自话地跟上来。露娜萨知道莉莉卡和梅露兰想去榉树底下荡秋千，所以刻意装出一副自己也想荡的样子。“被妹妹们依赖着”，作为姐姐，露娜萨理所当然地为这件事感到骄傲。但在感到骄傲的同时，内心却不知怎的生出一种寂寞。……

“冬天的彩虹真少见。”

寂寞徘徊于内心，露娜萨便低头去看水面映出的倒影。天空晦暗，倒影也模糊不清，更不用说天边那道若隐若现的彩虹了。露娜萨只能依稀看清自己的脸庞。她感觉此时的天气就跟自己的心情一样阴沉无比。

唯有音乐能改变阴沉的心情。

作为三姐妹当中的长女，露娜萨·普莉兹姆利巴特别擅长音乐。她理所当然地成为了普莉兹姆利巴乐团的领队。但在三姐妹正式成为乐团之前，她们不过是刚刚学会不停发出声音的吵闹骚灵而已。好在，音乐的本质就是发出声音，创作音乐的是演奏者，乐器不过是个装饰——理解这一点后，三人很快学会了音乐。

换句话说，音乐是饱含思念的噪音。而创造噪音的骚灵本身也是思念的产物。

既然如此——

“冬天的彩虹很少见呐。”水面忽然出现了另一名少女的倒影。

“是吗？”

由于少女出现得太过突然，搭话也来得很突然，露娜萨一时间愣住了。

“啊……”少女很快意识到自己的唐突，连忙解释说，“小汐……啊，就是我家妹妹啦……夏天的时候，我家妹妹受您照顾了。不好意思，刚才远远看到您，就忍不住跑过来了。”

少女的确是一副气喘吁吁的样子。露娜萨注意到，少女提起妹妹的时候，脸上流露出幸福的笑容。

露娜萨想：那是一对幸福的姐妹。

但是她忽然又回想起来，夏末秋初的时候，是莉莉卡在铃兰花田救下了少女的妹妹。一瞬间她有些失落。姐妹关系是复杂的。时至今日，露娜萨仍感觉自己尚未理解姐妹之间的关系。做姐姐的没法理解，就更不必说两位妹妹了。那段时间的莉莉卡亦是如此。她整日烦恼着姐妹的关系，就连演奏时都无意识地混入了杂音。最后还是在梅露兰的撺掇下，与露娜萨谈话后才重新振作起来。……

怀念着姐妹之间的日常，露娜萨不禁想到，少女的故事就仿佛是三姐妹的缩影一般。她仍清晰地记得，少女名叫“透”，妹妹的名字是“汐”。透与汐曾因为“姐姐”与“妹妹”的关系险些走向分崩离析的道路。好在莉莉卡最终阻止了悲剧的发生。想到这里，刚才的失落已荡然无存。露娜萨不由含笑说道：

“找莉莉卡玩的话，去大榉树那边比较好哦……”

“嗯，小汐看到莉莉卡就迈不动步子，迫不及待地跑过去了。”

透看起来很幸福，但她的言语里却夹带着几分惆怅。是因为嫉妒吗？备受关爱的妹妹引来姐姐的嫉妒，好像也不是不可能发生的事。但露娜萨知道透不会因嫉妒而失去理智。因为她担任着姐姐的角色。世上几乎没有比她更好的姐姐了。然而即便如此，露娜萨也没有回应，只是安静地站在河边。天空虽然晦暗，但也充满了鲜艳的色彩。……

“不过，看到彩虹，总感觉好像是春天夏天呢。”

透惆怅地说着，她的眼睛也学着露娜萨往河川方向望去。水下的世界看起来灰蒙蒙的，晦暗的世界却丝毫不显寂寥之色。抬眼远眺，漫天飞雪中的彩虹莫名给人一种尘埃落定的感觉。露娜萨说：

“因为……彩虹本来就不是冬天的颜色哦。”

“嗯，我知道的。所以冬天的彩虹看起来很残缺不全。只是……小汐是第一次见到冬天嘛。”

或许是身为姐姐的共性，露娜萨听出了透的言外之意。透其实并不厌恶彩虹。露娜萨当然也不是讨厌彩虹。情况合适的话，露娜萨甚至想带着两位妹妹飞到河水对面的彩虹那边。只是，彩虹出现在寂寥的雪天，莫名多了一丝悲哀之感。而且，愈是这样想，悲哀的感觉就愈发强烈地袭来。

这是只有姐姐才能感觉到的情感。两位姐姐的妹妹，想来都不会对远处的景致感兴趣。也就是说，妹妹们不会看远处的东西，就算看了也不在意。不过，透的妹妹与世人略有不同……露娜萨回头仔细端详透的脸，说：

“你没必要担心那种事情。”

“……”

“你在担心，‘妹妹眼里的世界是什么样子？’……但是，没必要担心这种事的。请再多相信一些妹妹吧……”

露娜萨很难得地多说了几句。每到心情难以平复的时候，她的话就不由自主地变多。可徘徊在内心深处的究竟是一种怎样的情感？露娜萨没法用语言描述出来，但她又觉得，此时的心境或许能成为音乐的养料。于是她又一次郑重其事地强调说：

“一定要相信妹妹。”

……以免做出令自己后悔的抉择。露娜萨默默地在心里补充说。

透郑重地点点头，笑了。

“年末看见彩虹，说明来年会很幸福的。幸福会到来的。”透继续说道：

“您让我相信妹妹。我一定会照做的。况且，小汐她终于能亲眼见到世界的模样。我这个当姐姐的，也该感到高兴才是……”

透自言自语地说着妹妹的事。这次露娜萨也没有插嘴，她凝望着残缺的彩虹。

彩虹漂浮在半空之中。一缕微弱的阳光透过厚重的云层，这或许就是彩虹形成的原因。冬日的彩虹摇摇欲坠，既美丽又诱人。说它美丽，但实际是一种凄美的感觉。因为彩虹只露着下端，上端由于云彩遮掩而消失了。很快，彩虹就要消失在云里。

彩虹消失的时候，透礼貌地跟露娜萨道别，独自一人离开了。露娜萨留在河边，思索着透留下的话语。独自思考也是露娜萨的习惯之一。不知为何，她感觉透的话语完全是为了安慰自己。这一点很奇怪。但无论如何，这说明露娜萨的直觉没有出错。

露娜萨心想：她果然是对妹妹“复明”的事实感到不安了。……

可是，身为姐姐，她为什么对这件事深感不安呢？

透的妹妹，名叫汐的女孩，直到秋天到来前都还是位盲眼少女。“失去双亲的姐妹”、“失明的妹妹”，各种各样的事为她们的生活带来了不幸。然而即便如此，相依为命的两人仍在努力生活着。失明的人该怎样看待世界？从没有人知晓这种事。至少对人类来说，双目失明就如同全身失明。毕竟，人是因为眼中所见到的世界，才能模仿着做出生动的表情和动作。假如从一开始就看不见，就好像把内心的情感全都封印在黑暗的深渊中。如此这般，失明的少女就仿佛沉睡着一般。

可汐却没有沉睡下去。即便感受不到外界的光亮，她的内心也能释放出纯洁的光芒。所以说，她全身都发挥着眼睛的功能。这时常让人感觉，汐仿佛真的能“看”见似的。莉莉卡也说过，那是心灵的眼睛。汐渐渐学会用心灵的眼睛去感知世界，而透则将世界展现在汐的面前。因此，汐认知中的世界，并不存在遥远的空间与时间，唯有透努力构建出的幸福而已。也正因如此，汐能感知到幸福的气味。当初，汐正是追随着幸福，才在大榉树下找到了莉莉卡……

现如今，汐能看见了。在红叶烂漫的季节里，她恢复了视力，一睁眼便能见到美丽的世界。远山与红叶，从金色到鲜红，所有色彩都如刚降临于世般纯净。汐初次睁眼看见的便是这般纯粹的世界。只可惜，纯粹的世界不是永恒的……

这么一想，露娜萨便能理解了——

透是在担心，汐眼中那抹纯洁的色彩被现世染上污浊的颜色吧……

无论如何，姐姐担心妹妹都是非常合情合理的事。不过，就算合情合理，事实也正如露娜萨所说的那般——

“当姐姐的，要多相信妹妹啦。”

看到河畔长长的坡道上，欢呼雀跃奔跑着的梅露兰与莉莉卡，露娜萨松了一口气，感觉全身心都放松下来。

第二章   贫穷神

“祝您新年好！虽说新年已经过去了……”

汐旁若无人地对储藏室大声喊道。

这是岁末的拜年话。平时听起来也很舒服。可是，冬季已过去一半了。虽说新年到现在都非常平安地度过了，但不知为何，透与汐得了病。村里有不少人都得了病。据登门拜访的博丽巫女所说，是所谓的“流行性感冒”。透一开始非常慌乱，因为父亲正是死于肺病。可巫女还是说不用担心。据说，等到流行神离开的时候，病痛自然会退去。……

但真的什么都不用管吗？即便巫女这么说，透还是忍不住这样想。她心里放心不下。可面对现状，似乎没有什么好做的。

除此以外，家里没发生过奇怪的事情，理应如此。

既然如此，自己那天真烂漫的妹妹应该能平安度过流感吧。

话虽这么说没错，但汐刚才直勾勾地对储藏室说话，又令透感到非常不安。储藏室里什么都没有。至少透没看见任何东西。据说心灵纯洁的孩子能清楚地看到幽灵、亡灵之类的事物，而普通人只能隐约感知到一些模糊的影子。透心里清楚，自己的妹妹无疑有着一双“看得见”的眼睛。想到这儿，她愈发害怕起来。但在妹妹面前，不能做出害怕的样子。

“小汐，那边有东西么？”因为生病，透的声音略显疲惫，她一边往火盆的位置蜷缩一边看着妹妹说，“虽然谷灵大人在春天到来前都会寄住在储藏室里，但我们家根本没有那种灵啦……”

汐好像刚睡醒似的说：“诶，阿透，储藏室里没有东西吗？”

“……确实什么都没有。”

“是吗……”

汐突然站起来，摇摇晃晃地走过去。

“小汐，小汐！就算打开……到里面去看，也没有东西呀。”透很担忧地站起身来。她很久没进过储藏室了。因为，母亲以前很喜欢待在储藏室里，说是寂静无人的房间令她感到安心。透也继承了这个习惯。不过，自母亲离世后，透就决定不再踏入那间屋子了。可是，汐那笃定的眼神，又让透犹豫起来。汐的眼神仿佛在说，储藏室里真的有人居住着。

犹豫不决的时候，汐已经来到门前。她看起来完全不像生病的样子，把手放到门上。

“明明有过声音——虽然是在看不见的时候……”

汐只是小声自语，透没有听见。

说着，汐用力去拉储藏室的门，可她力气很小，并没能够拉动。透不禁松了一口气，又趁机说道：“小汐，你最好别这样做。这一定是谷灵大人在阻止你——”

汐歪着头，没有理会姐姐。

因为汐很清楚地知道，拉门卡住完全是屋顶积雪的缘故。每到冬天，她都能听见细雪挤压木板的声响。积的雪越厚屋顶就越往下压，门框便会变形，导致门难以拉开。何况她知道储藏室里藏着一位少女。她回过头看了看姐姐，然后再次拉门。

这次门松动了一些。见状，透也只好上前帮忙。姐妹同时发力，终于拉开了房门。门打开了，汐自言自语地说：“阿透，你看，谷灵大人才不会计较这种事。”说着，她将双手伸进黑暗的储藏室里。

“啊呀，啊呀，真是的……”

透不由分说地挤过去。她本想直接关上拉门，可房间里弥漫着的陈旧气息吸引住了她，让她忍不住朝里望去。狭小的储藏室内并没有安装窗户，因此光线十分昏暗。透只能隐约看清屋内的陈设，重要的东西早已被搬得一干二净。不过，屋里的灰尘却没有想象中那么多，就好像时常有人来打扫似的。透又仔细地看了看，角落里放着一个小巧的花盆。花盆里的花早已枯萎了。

汐好像达成了目的，只瞥了一眼便离开了。

“我那可怜的妹妹到底在想什么呢……”

透这样烦恼着，闹别扭般地回到火盆边上，低头便看到汐满脸悠闲地烤着火。

小汐，莫非是为了独占火盆，故意把姐姐支开的吧？透忍不住猜测道。虽然妹妹这么做很坏心眼，但天越来越冷了，透决定不计较这种事情。不过，事实似乎并不是透所想的那样。汐的身边多了样非同寻常的东西。虽说非同寻常，在常人眼里，那也不过是个普通茶碗罢了。

“阿透，来看看这个。”汐很开心地招呼说。

透默默地坐下了。她的神色有些恍惚。因为父亲很喜欢茶具。父亲曾迷恋茶具，还收藏了一些茶碗。不过，她从未见过如此破旧的茶碗。拿这种茶碗待客，未免也太失礼了——耳边仿佛响起了父亲的责备声。

“啊，真的是……好旧的茶碗呢。”

透的记忆随着物品的触感而复苏。右手紧紧握住茶碗，脑袋里便回想起汐出生之前的事。那段与父母一起度过的时光，让透感到无比幸福。在汐出生前，透曾认为妹妹会为家里带来更多的幸福，所以一直很努力地学着去做一个好姐姐。然而，汐出生后，各种各样的不幸接踵而至。……那时，透唯一能做的便是给予妹妹幸福。久而久之，她甚至淡忘了本该属于自己的幸福。茶碗让她想起了早已逝去的温暖时光。……

只是，这个破茶碗看起来并不像父亲的所有物。但透还是感到一种莫名的亲切感。透意识到，随着生活逐渐平静下来，她终于开始怀念过去了。怀念……妹妹尚未出生时的过去……

不过，尽管怀念往昔，现在的她也更珍惜与汐相处的每一天。人们曾说，汐的出生为这个家庭带来了不幸，汐是不幸的根源。可透却觉得，妹妹恰恰是幸福本身。

假如失去妹妹，自己确实可以去做任何事，但也会因此失去活下去的意义。透始终是这样想的。“就算妹妹会带来不幸，失去妹妹的自己会变得幸福，那样又如何呢？”只有透一个人的幸福是毫无意义的。姐妹永远要一起面对未来的每一天。因此，透想更加了解妹妹——从前，妹妹总是用语言描述心灵的世界。那是无比美好的世界。可现如今，在复明的妹妹眼中，世界究竟变成了何种模样呢？能够“亲眼见到”的世界，究竟有没有给妹妹带来幸福呢？

她无时不刻都在思考这个问题。

一刻不停地思考，以至于身心俱疲……但无论如何，妹妹的眼神仍旧天真烂漫。并且，眼里似乎带着对未来的憧憬，也像在用眼睛寻找着某种现世所没有的奇异的东西。

透无意中回看了妹妹一眼，被汐单纯的样子打动了。以前，汐总是圆睁着一双看不见的眼睛四处打量。如今，能用明亮的双眼去观察世界的妹妹更加惹人怜爱。只不过，汐的目光偶尔会停留在空无一物的角落，仿佛在和谁对话一般。透相信汐能看见常人注意不到的事物，因为汐拥有一双心灵的眼睛。她不禁顺着汐的目光看去——

“噢！——”

透叫了一声，整个人被吓到了。

忽然出现在储藏室门口的蓝发少女，也好像对透的反应大吃一惊，逃也似地躲回昏暗的储藏室里。透全身颤抖着，竟忘记追上去，只焦躁不安地看向妹妹。可妹妹却是一副若无其事的模样。汐对她说：

“阿透……刚才那位姐姐，据说是贫穷神。”

“说，说什么呀，小汐！”

透的声音很大。汐缩起了肩。

汐低下头，解释说，在她看不见的时候就与贫穷神成为了朋友，所以想让姐姐也见她一面。

可是，透一时间无法理解，愈发焦躁起来，甚至还觉得妹妹很讨厌。按照汐所说的，贫穷神似乎在很久以前就住在储藏室里了。“有这种可怕的事，为什么不早点告诉姐姐呢？”透心里这样想着，顿时感到万念俱灰。然后她又想到：小汐没有告诉自己，大概是因为害怕自己会毫不犹豫地把贫穷神赶走……

可是，有谁能容忍这种会带来厄运的神明住在自己家里呢？就算妹妹与贫穷神成了朋友，但这样也太奇怪了……

就算那样……

不，不行。

透意识到自己的混乱，不觉羞红了脸。

“对不起嘛。”汐凑过来，柔声低语地说道。

妹妹亲切地注视着自己。透感觉什么指责的话都说不出口。她转而问道：

“……小汐的贫穷神朋友，叫什么名字？”

“紫苑。已经住了很久了呢……姐姐一直没发现才奇怪呢。”

汐说着，一下子转到透身后，一只手抓住了她的肩膀。

“小汐，最近真是自主呐……”

透真的连脖子都红了。

但是，她很快想到，自己不能在妹妹面前做出这幅害羞的模样，于是拼尽全力冷静下来。汐伸出手抚摸着透的脸，就像以前用手去“看”姐姐的表情一样。透没有躲开，下意识地闭上了眼睛。

她感觉到汐的手指尖紧张地颤抖着，眼里仿佛也看到妹妹绯色的脸颊。妹妹脸上想必带着天真的喜悦。汐忽然停下来，平静地说：

“姐姐，我呢……从来没觉得生活很不幸。我是个幸福的人——”

“幸福……吗？”

汐点了点头。

“紫苑是没法带来幸福的神明。可即便如此，我也没有感到不幸。”

“是吗？”透避开妹妹那灼热的目光，发自内心地说，“那样真是太好了。”

“姐姐！”

汐呼喊着透，泪水从那纯净的眼眸中滑落。

“怎么了？小汐。”

“我一直在想，姐姐也要找到幸福才行。”

“小汐……”透看着妹妹的脸，说，“哭，多不好呐。不要哭了。”

“嗯。只是……紫苑姐她……”

贫穷神没法为人们带来幸福……相应地，贫穷神自己也没法得到幸福。

汐肩膀一耸一耸地抽噎着。

储藏室里也传来不合时宜的啜泣声。

……她们心里都知道，那毫无疑问是贫穷神，依神紫苑的哭声。

透抬起头来，小心翼翼地擦干妹妹的眼泪。她困惑地站起身。刚刚看见妹妹那副模样，她有些不知所措。不过，透好像不那么讨厌贫穷神了，只是想去询问个究竟，却被妹妹拦住了。

汐就像仔细观察着姐姐的神色，强忍住哭泣，悄悄贴在姐姐耳边说：

“姐姐，那是思念的哭声……不可以打断的。”

透感觉有些困惑，因为她忽然觉得身边的妹妹变得十分陌生。很快她便意识到：妹妹她终究是会长大的。这分明是值得高兴的事，却令透感到无比失落。……

不过，透还是决定尊重妹妹的想法。在冬日的很长一段时间里，姐妹俩与存在感如飘忽不定的路边野草般的贫穷神和睦共处着。

当透真正理解贫穷神——依神紫苑藏身于家中的原因，已是临近开春时候的事了。

第三章   乐团的见解

过去的洋馆、宅邸，在幻想乡度过日日夜夜后化作残破的废墟。这对露娜萨来说是尤为熟悉的场景。

骚灵居住的洋馆也曾是贵族宅邸。不过，发生在诞生前的更加久远之事，露娜萨·普莉兹姆利巴心中并没有特别清晰的印象。

“但，那时也是这样。我能感受到她心中非常强烈的孤独……”

人类是群居生物，一旦离开朝夕相处的同伴，便会陷入难以排遣的寂寞。……况且，那个孩子失去了她所拥有的一切。

“家人离世……三位姐姐被领养……自己却留在空荡的洋馆里。真是……寂寞。”

充满美好回忆的宅邸，转瞬间便成为如此安静的地方。女孩感到恐惧，姐姐们还在的时候，洋馆里从不会变得如此冷清的。露娜萨诞生之初的记忆，便停留在内心感受到女孩对孤独的深深恐惧的时候。

“于是，在女孩的期盼与思念中，继承姐姐样貌的骚灵诞生了。”

作为骚灵诞生于世的露娜萨，很快理解了女孩的恐惧。她意识到：女孩害怕安静，是因为寂静无声的洋馆令她回忆起姐姐们相继离开的那一天。既然如此，骚灵的使命，从一开始就很明确。那便是……

——让洋馆喧闹起来。

——让使用大魔法创造出自己的“妹妹”，度过一段幸福的人生。

直至今日，废弃的洋馆仍一刻不停地喧闹着。

……

露娜萨坐在秋千上。河对岸的人类村落沉浸在黄昏中。远处的湖面升起白色的雾，将黄昏的景色染得灰蒙蒙的。

或许是触景生情，露娜萨回忆起了诞生之初的事。骚灵很少回想过去，因为过去的事实在太过久远，以至于时常会遗忘一些细节。然而露娜萨却清楚地知道，被遗忘的事正是她们三姐妹存在的意义。……

对于“存在的意义”这件事，就连身为姐姐的露娜萨，也只是偶尔才认真思考一番。

不过，花之异变的时候——“你们的栖身之处是创造了你们的人类。然而，那个人类已经不在了……”露娜萨却把这句话牢牢记在了心中。但她没有跟妹妹们谈过自己的想法。

妹妹有时会与自己闹别扭。

“梅露兰很开朗……莉莉卡很聪明……”

三人的配合也很默契。只不过，偶尔会陷入“独奏”的状况。

“独奏”对普莉兹姆利巴乐团来说，其实也算不是天大的坏事。因为姐妹之间并没有发生争执，只是情不自禁地沉浸在了自己的节奏里，于是顺理成章地发展成三姐妹暂时分离的情形。至少，露娜萨觉得自己能够理解——是因为自己身为姐姐，所以理应能够理解妹妹的想法。她像往常一样堂堂正正地接受了妹妹的任性。不过，洋馆里安静下来后，她又开始因自己坦率的性格而感到些许无奈。

所以……她一个人来到大榉树下。

“假如坐在这里，或许能体会到妹妹的心情。”

露娜萨只是单纯地这样想。她把双腿悬在半空中，轻轻晃动摇曳的秋千，希望能捕捉到妹妹们的思绪。早春的晚风拂过她的脸颊。白天时还下过小雨，空气中仍带着湿润的气息。这就是春天的味道，露娜萨心想，春天果然是很棒的季节。而且……

“真静呀……”

或许是骚灵的本能作祟，露娜萨情不自禁地拉响了小提琴。

幽婉的旋律向着平原缓缓流淌，没有受到任何阻碍。乐声穿过花田，越过河岸，在暮色中久久回荡。露娜萨久违地享受着独奏的乐趣。她忘情地演奏着。尽管小提琴的旋律会使人情绪低落……受到露娜萨琴声影响的人们，会变得什么都不想做，陷入无尽的忧郁之中。尽管如此，露娜萨也不会停止演奏。因为这份忧郁的感情是独属于她的幸福。

所以……她也默默期盼着——

感知到这份忧郁的人们，能够更加珍惜身边的幸福……

灰蒙蒙的暮色中，似乎只有乐声在流淌。旋律停止后，周遭的景色才变得鲜活起来。

鲜活的色彩终会带走徘徊在人们心中的忧郁。忧郁源自于生活的不幸。因此，开春后的人们会变得很喜欢办赏花会。那是为了让鲜活的花儿带走冬日里积攒的不幸。而到了赏花会的时候，梅露兰和莉莉卡也会不约而同地回到洋馆，与姐姐一起筹备花田中央的演奏会。这是春天的惯例。

露娜萨心想：每年都按部就班地重复这样的生活。

总之，露娜萨知道妹妹一定会回来，所以一点也不担心“独奏”会引发分崩离析的结局。然而，她却没法想象出妹妹们离自己而去的情形。也许这样想对不起梅露兰和莉莉卡，可她自始至终都坦率地相信着——妹妹们一定会回到自己身边。

露娜萨一面这样思忖着，一面望向村落里零星亮起的灯火。

虽然隔着遥远的距离，但是可以看到村落，眺望升起的炊烟。或许……梅露兰和莉莉卡就是为了远眺村落，才时不时地来到榉树下面。骚灵虽然不是人类，却也被人类的习性深深吸引。即便是阴沉的露娜萨，偶尔也会生出向往的情愫。……

“露娜萨小姐！”

这时，少女从远处喊着，跑了过来。

“小姐，露娜萨小姐！见到您真是太好了……洋馆那边，什么声音都没有，实在太可怕了。”

“没有声音，很正常的。”

“但是，明明时常有演奏的声音……”

“演奏……”露娜萨从秋千上跳了下来。

“咦？梅露兰小姐，和……莉莉卡小姐，都不在么？”少女问道。

“嗯。直到赏花会前都不回来的。”

“赏花会……”

少女慌张地想到：小汐会跑到哪里去？如果不是在洋馆里，她能跑去哪儿呢？

少女露出可怕的表情的时候，露娜萨也认出了她。

“你是……透吧。在找妹妹吗？”

“抱歉，我太慌张了。一觉醒来发现小汐不在家。天又快黑了。汐又不在洋馆里，我实在不知道该怎么办才好……”透非常担忧地说。

“已经到樱花的季节了。”

“诶？这样么……时间过得真快。”

“有种樱花，先长叶子，后开花呢。”

露娜萨说着，引领透往河畔的小石子路走去。

“我很喜欢这里，这里时常有鸟群飞过。”

“哎呀，河水里有鹭鸟呢。”透心不在焉地说道。虽然觉得很新奇，但她没有欣赏美景的兴致。

“刚才说的那种樱花，寒樱……在初春的天气里，可以看到花苞与嫩叶同枝的景象……梅露兰很喜欢寒樱。”露娜萨说，“她喜欢得不得了……”

樱花林在河对岸开放着。

那是远离人烟的方向。从未在盛开的樱花树下走过的透，也被远处夹杂在花朵中的嫩绿吸引住了。即便隔着一条大河，她也能清晰地感受到樱树的美，就仿佛徜徉于樱海之中。她也立刻感觉到，小汐正身处那片寂静的樱花林中。虽然不明白自己为什么会这样想，但她对这个结论深信不疑。

透连道别的话都来不及讲，就想一刻不停地跑去樱花树下。……

然而，同样身为姐姐的露娜萨却拦住了她。露娜萨对她说：

“透小姐，你是为了谁而活？为自己，为别人，还是为了妹妹？”

“我……”

“是因为感到身为姐姐的责任吗？”

透不解地注视着露娜萨。

尽管透与露娜萨的相处时间不长，但她能理解露娜萨的用意——在普莉兹姆利巴的三姐妹中，作为长女的露娜萨有着非常敏感的一面。露娜萨是个按部就班、循规蹈矩的少女。虽然待在露娜萨身边会感到不安，但那种不安源于透对未知的恐惧。

因为露娜萨是最像骚灵的骚灵。不过，她总将吵闹的一面隐藏起来。

露娜萨继续说：“你愿意去寻找妹妹。那是你对妹妹的爱。为了什么而找也好，找不找不到也好，这份爱都不会改变。即便是妹妹偶尔想离开姐姐自己做事，即便你会因此感到委屈，这份爱也依然存在于你心中。今后无论什么时候见到妹妹，这份爱都会表现出来的。”

“可是……”

“所以，你要相信你的妹妹。每个人都有自己的节奏，你没法逼迫妹妹适应你的节奏。你在自己的节奏里拼命做些什么，都很难让妹妹感受到你的心意。……不，那孩子的话，应该是能感受到的，但她未必能够理解你的心情。情况已经变了，她不再是一个失明的孩子。你也不能再将她看作是失明的孩子。透小姐，你要意识到这一点。我是这样想的。”

“露娜萨小姐。”

“‘露娜萨’，就可以了。”

一口气说完心里话的露娜萨，似乎感到前所未有的畅快，舒服地眯起眼睛。

微冷的春风掠过河岸。风中俨然带着露娜萨的祝福。透的脸颊微微泛红，她惊叹于露娜萨的洞察力。这份温柔究竟源于何处呢？或许正是那份对妹妹们不变的信赖吧。即便妹妹们不在身边，作为姐姐的她也能安然独处。透还曾怀疑过露娜萨与妹妹们的关系，如今她为这份怀疑感到羞愧。

“所以说，要相信妹妹啦。”

透像不小心落到花田里的鸟儿一样无所适从地走在小石子路上。作为照顾失明妹妹多年的姐姐，她似乎已经忘记了“幸福”究竟是什么滋味，也忘记了该如何“普通”地去寻找幸福。仔细想来，露娜萨的话的确很有道理。毋庸置疑，透不能一直把汐当作需要保护的孩子。可是，假如妹妹某一天忽然成为了能够独当一面的少女，透又忍不住感到茫然无措，甚至还有了种被妹妹抛下的感觉。

相信妹妹吧——透的耳边又响起露娜萨提起的那句话。总之，透还是决定相信妹妹，相信汐一定会从樱花林回来，就像相信春天终会如期而至一样。怀揣着忐忑不安的心情，透独自一人回到了家。出门时很匆忙，火盆尚未熄灭，屋里暖洋洋的。火盆边上放着一个旧茶碗。那是紫苑留下的。

透又不禁担忧起来。

第四章   我的姐姐

初春的晴朗天气，尽管是雨过天晴，阳光照在水洼里闪闪发光。

阳光对依神紫苑来说有些刺眼，她又想回到那间阴冷的储藏室里面。可是，如寄生虫般依附于那对姐妹生活的她，不由回想起从诞生之初到现在的一切。她并不是人类，也不像透和汐，在经历了种种犹如破坏下的命运后仍能十分顽强地生活着。贫穷神依神紫苑的命运唯有不幸。

但不幸究竟指的是什么？

在漫长的岁月里，紫苑连“不幸”的意义都不曾弄明白过。她确实可以轻松地降下不幸，但这份不幸不仅作用于他人，也作用在她自己身上。所以，“被认为的不幸”如影随形地缠绕着她。因为会带来不幸，她遭人唾弃，没有容身之处，只能带着妹妹四处流浪。又或许是不幸的作用，身为疫病神的妹妹看不惯低三下四的姐姐，竟丢下她独自离开了。失去一切后无法变得更加不幸的紫苑，不知不觉间便赖在了汐的家里。

在汐尚未获得光明的时候，

这个家庭愈发贫穷。尽管如此，那对姐妹也没有赶走自己。作为姐姐的透一开始还有些怨言，但看到与自己玩得很好的妹妹汐，也就渐渐接纳了她。一见到初春的阳光，紫苑便联想起自己的过去、这对姐妹的过去，以及自己的妹妹。

妹妹，女苑她虽然是疫病神，但是莫名很受人欢迎，总能在人群中如鱼得水。相比之下，自己却一直遭人厌恶，很多时候还要靠妹妹救济才能活下去。“不幸”一词，仿佛只与自己深深绑在一起。

但，紫苑绝不想用这个能力去报复他人。

不幸是一种疾病。大范围地散播不幸，就会让不幸像可怕的传染病一样蔓延开来。虽然这样做可以让所有人的处境都变得和自己一样糟糕，但紫苑也有着作为贫穷神的自尊。她仍相信着自己的能力——让他人陷入贫穷，是为了让人们免受财祸之苦。所以，自己勉强算得上是守护神。不过……

不过这也只是她为了说服自己继续待在令她感到“幸福”的家里而找的借口罢了。

这样下去肯定不行。那对姐妹的命运已经遭到了破坏，再继续下去，她们迟早会遭遇无法逆转的不幸。所以……

“抛下她们，离开这里。”

只要看到阳光，这段话就在紫苑的头脑中反复出现。

这句话就好像是女苑对她说的一般。紫苑想起一整个冬天都没见到面的妹妹，倏然间感到黯然神伤。或许是低三下四的性格作祟，她始终没法鼓起勇气去面对女苑。最后还是决定再多待一段时间。然而，当她准备从阴影处躲回屋里时，却看到一个小巧的身影。

沐浴着早春午后的光线，小小的身影径直走出了家门。

是汐吗？她会去哪儿呢？紫苑仅仅是感到不解，回过神来时已经跟了上去。

她不由惊讶地想到，这个时候自己却不像往常那样犹豫了。仿佛只有在面对女苑时，才迟迟无法做出决定。依神紫苑一声不吭地跟在汐的身后。

穿过漆成鲜红色的人里大门，再走过宽敞的木桥。道路变得崎岖不平。

沿河往上游走。地势稍稍变高的草坪上，可以看到小片樱花林。

汐头也不回地说：“紫苑姐，会降下不幸吗？”

“哎哟！”

紫苑低声喊叫，似乎是想捂住嘴，双手抬到了胸前。

“紫苑姐，什么是‘不幸’？”

汐眺望着樱花林，用很低沉的语气问道。更远处山上的积雪尚未消融，衣着单薄的紫苑感到有些冷。她靠近汐，发现汐的脸色也有些苍白。

紫苑不想回答这个问题。

什么是不幸？这个问题就像在问依神紫苑是什么人一样好笑，让她无从开口。可是，这个问题，却是紫苑唯一有信心能给出明确答案的。她像发起牢骚般地说：

“我已经受够不幸了。”

汐眨巴着眼睛，在草坪上慢慢散起步来。她迷蒙的表情就好像在说：明明是贫穷神，为什么会受够不幸呢？

“不要以为我对不幸有抗性好不好……能习惯不幸的话，世上就不存在什么不幸了。嗯，如果能习惯的话，不幸根本不算什么……”

汐看出了紫苑的沮丧，一声不吭地往前走着。紫苑慢慢跟在身后，继续说：

“无人同情，无人信赖。无利可图，无人在意……你明明体验过这种程度的不幸吧？”

“嗯……”

汐扑哧一声笑了出来。

“以前呐，据说盲人能预知不幸呢。我只是眼睛看不见而已，他们却觉得无论做什么我都不可能知道。我其实是能知道的哦……虽然过程很漫长，但我也知道，许多人都以为我不幸，也认为我会带来不幸。只有姐姐不那么觉得。”

“咦，汐是从什么时候开始有这种感觉的？”

“遇见骚灵们的时候。”

与骚灵交流时的感觉，就跟和姐姐相处时一样，那是一种非常幸福的感觉。于是汐立刻明白了。为什么待在村落里会感到不舒服呢？那是因为村落里的人们对自己抱有偏见。这份偏见甚至深深伤害到了姐姐。

“但是，眼睛变得能看见以后，以前的事就跟没发生过一样。真奇怪呐，紫苑姐。”

紫苑盯着汐，说道：

“‘被认为不幸’，是最大的不幸吗？”

汐却摇了摇头。不知何时，樱花林已近在咫尺了。

“花上时间慢慢死去，与他人没有一丝关联。不幸中的不幸。”

说罢，汐回过头来看紫苑。她的眼神十分悲伤，脸上却带着笑容。紫苑感到心里猛然一震。

汐笑着对她说：

“但是，紫苑姐的不幸不一样啦。紫苑姐的不幸是只属于紫苑姐的不幸。”

……

汐和紫苑等待着日落降临，直到晚霞将樱花林染成温润的橘红色。

紫苑本想远远地保持一段距离，以防不幸忽然降临到汐的身上。可她最终还是并肩坐在了汐身旁。

“就像‘笨蛋不会感冒’一样。我的话，经历了那样的事情，是不会被所谓‘不幸’影响到的。”汐这样解释说。

听到这话，紫苑不由感到一阵难过。毫无疑问，她想起了女苑的事情。以前，女苑总是用花言巧语哄骗别人，让人毫无自制力地挥霍财产，直到家破人亡。可最后被记恨上的却往往是紫苑。然而即便如此，紫苑也不怨恨妹妹。紫苑只跟汐讲起过女苑的事。这时，又一阵风吹过。

“我的姐姐呢，是个多愁善感的人唷。”

汐百感交集地注视着樱花在黄昏中轻轻飘落的样子，对紫苑说：

“这些话我只跟紫苑姐你讲哦。我的姐姐，阿透她呀——”

自从眼睛好了后，汐发现姐姐有了记日记的习惯。那似乎是父亲留下来的纸簿。姐姐总是在纸上写着什么。冬天的时候，即便染上“流行性感冒”，透也没有停止书写。汐愈发好奇姐姐究竟在纸上写了些什么。

“阿透呢，有时忙昏了头，会忘记把纸簿收好。”

汐便偷偷拿来翻看。见到姐姐端正的字迹，汐便感觉自己的心如同萌发的花草一般茁壮成长。“透小姐会把什么事写成日记呢？”紫苑也跟着好奇起来。

“‘今天天空飘起了雪。雪花纷纷落下，恍如一层薄薄的雾霭。雾霭后头现出了彩虹。见到彩虹的那一瞬间里，我既有一种可怕的预感，也有一种对幸福的期许。不久后，我在榉树下远远看到了露娜萨小姐。她也正凝望着彩虹。仅仅是想到她的内心或许也正被同样的色彩所温暖，我便觉得冬天不再寒冷……’很惊讶吧？姐姐写了许多骚灵们的事，我真是惊讶极了！”

“……透小姐，没有写汐的事情吗？”

“写了哦。‘我有一个可爱的妹妹’……‘我是带着一颗姐姐的心成长起来的’……写了很多很多哦。一想起这些日记，我真想立刻回到阿透身边。是姐姐让我活到今天了呢。”

太阳的光线渐渐地暗淡了下来。

紫苑完全被樱花的影子笼罩了，脸上流露出寂寞的神色，非常倦怠地说：

“真是的。既然如此，汐又为什么要瞒着姐姐偷偷跑出来？透小姐会很担心的吧？”

“我在寻找‘幸福’。”

“可你已经足够幸福了吧？”

紫苑心里有些不安，便这样回了一句。

“但是，什么是‘幸福’？”

汐的声音宛如梦呓一般。

两人陷入了长久的沉默。这份沉默最终被藏身于樱花林的骚灵打破了。

“嘛，‘幸福’，是赏花会啦——”

“梅露兰小姐！”汐听到梅露兰·普莉兹姆利巴的声音，欣喜地跳了起来。或许是以前的习惯，她下意识地扑进梅露兰的怀里。

“嘿嘿，是梅露兰唷。”

梅露兰拥抱住汐柔软的身体，低头看去，汐的眼睛里闪烁着温润的光芒。刚才看到透不在汐的身边，梅露兰还有些惊讶。而且，汐的背影看起来也很难过。可现在却充满了活力，仿佛内心荡漾着由衷的喜悦。这究竟是怎么回事呢？

难道，对汐来说，仅仅是梅露兰的出现就足以让她感到幸福吗？

梅露兰笑吟吟地问道：

“呐，寒樱很漂亮吧？”

“就像海棠花一样呢。”

“嗯嗯，就算是独奏，寒樱也是超棒的听众唷。”

紫苑不知何时躲了起来。汐本想向梅露兰介绍一下紫苑，可环顾四周也没能找到紫苑的身影，不禁犯起愁来。而梅露兰就好像没察觉到一样，转而问起透的事情。

于是，汐迫不及待地讲起“姐姐的日记”。也许是汐的语气夸张过头了，梅露兰不由得“噗哧”一声笑了起来。樱花林里出奇地安静。汐终于意识到，梅露兰也是抛下姐姐独自一人来到这里。她不禁觉得梅露兰的怀抱很舒服，轻轻摇晃着肩膀，对梅露兰露出共犯般的眼神。当然，汐的动作在梅露兰眼里不过是在撒娇而已。

梅露兰想起了露娜萨，姐姐这时会做些什么呢？一个人独奏会不会感到寂寞呢？

“姐姐有时会‘姐姐’过头了。”像在斟酌语言似的，梅露兰慢悠悠地说，“要是姐姐也写日记就好了呢。大姐她有些努力过头了。我们做妹妹的只能看到大姐作为‘姐姐’的一面。光是想想就觉得悲哀嘛。莉莉卡一定也是这样想的。”

“是的呢。但是，日记里的姐姐偶尔会表现出另一面呢。看到阿透想要依赖露娜萨小姐的心意，我也会忍不住高兴起来……这就是幸福的感觉吗？”

“这是幸福呢，小汐。你一定被幸福之光照耀着——”

听到汐与梅露兰的对话，依神紫苑情不自禁地走了出来。然而，她像被压抑似的一时说不出话来。

意外的是，梅露兰似乎知道紫苑是什么人，笑着向她打了个招呼。

“哇！”

紫苑好像被梅露兰的动作吓到，下意识地后退了一步。

“我，我我我……”

紫苑浑身有些发抖，泪水夺眶而出。

也许是联想到自己的妹妹，感到委屈了吧。汐觉得心中多了一丝悲凉，但无论如何，与妹妹的事，只能由紫苑自己去面对。

樱花林被淹没在茫茫暮色之中。

“我要去找女苑！”说着，紫苑拼尽全力地奔跑出去。

落在地上的樱花瓣，在她身后轻轻飞了起来。

第五章 病

透病倒了，似乎是积劳成疾的缘故。

不过，汐忍不住想，会不会是因为自己，才让姐姐把身体都累垮了。

一次又一次地带姐姐出门，就好像是为了弥补以前看不见时的遗憾似的。另外，还总是缠着姐姐讲以前的事。那时自己还看不见，却也“看得见”。不过，许多事情一时间没法理解。姐姐会很耐心地解释给她听。

父母的离世，汐就是这样慢慢了解过来的。

也许是感觉到世上的亲人只剩下姐姐一人，汐格外珍惜起与姐姐相处的时光。

然而，姐姐却毫无征兆地病倒了。

恍若在做噩梦一样，汐完全没想象过姐姐会离开自己的情景。

“只是有些难受，没什么大不了的。”透很疲惫地说道。

“不行，我要去叫医生。”

“不至于严重到那种地步呐。”

“不行。姐姐，还是请医生看看吧……”

汐注视着姐姐躺着的样子，内心百感交集。

会不会是因为自己平日里太任性了，才让姐姐这么辛苦呢？

这么一想，汐的脸色变得一片煞白。

好像一旦姐姐病倒了，这个家忽然间变得昏天黑地了似的……

而如今，能够照顾姐姐的也只有自己。

“喂，小汐……我想喝点水。”

汐的心中一片悲凉，就好像眼睁睁看着树上的花儿簌簌飘落。她递过去凉水，又觉得心中生出了幻觉……

仿佛看到姐姐鲜活的生命如凋零的花儿般落下……

汐对心灵的眼睛深信不疑。唯有这时，她不愿再看，慌忙别过头去。

好像觉得光这样做还不够，便匆匆逃出了家门。虽然脑袋里没有村里医馆的印象，但双脚还是本能地往那个方向跑去。毕竟，这条路姐姐已经带她走过好多遍了。

而在姐姐房间里——

外面传来了轻盈的脚步声。

“不是小汐……是谁呢？”透默默地想着。

莉莉卡推门走了进来。

“嘿嘿，我进来啦。”

“要找小汐的话，不在哦……”

也许是想起去年秋天发生的事，透感觉精神变好了一些。

“我刚看见彩虹。于是就马不停蹄地过来啦。”

“彩虹？”

透努力坐了起来。“但是，今天没有下雨呀。”她困惑不解地问道。

“嘿嘿，待在瀑布边上，就能看到漂亮的彩虹哦。而且，瀑布的声音是很好的素材呢。”

“嗯。虽然我没有见过瀑布，但能想象，那应该是相当壮观的景象吧。”

“是呀是呀——”莉莉卡兴致勃勃地说着，哼起一段轻快的旋律。

两人都没提起生病的事。

“赏花会是什么时候？”透忽然这样问道。

“啊，应该没多久了吧。不用担心，花儿与我们相性很好。花儿们争相开放的时候，我们都会下意识地回到姐姐身边。”

“我总是麻烦露娜萨小姐。不过，露娜萨小姐一直都很努力呢。”

“姐姐就是这样的嘛。”

“我觉得，乐团就像盛开的花儿一样……”

“是吗？人类看到花儿，就忍不住想起什么呢。毕竟我们与思念息息相关嘛。”

思念爆发之时，出现的就是喧嚣。喧嚣独立出来而成为了骚灵。

“要是不闹腾的话，我们说不定会消失哦。所以，赏花时的演奏会，请一定要来哦……”

……

村医过来检查的时候，汐忍不住翻看起姐姐的日记。

她觉得，日记里一定藏着姐姐不愿说出口的心事。

X月X日

春雨时不时地落下。院子里长出了杂草。

春天的时节，花儿的美丽尽在不言之中。世间万物都像被春雨洗涤一新，一尘不染。

小汐喜欢趁没下雨的时候跑去院子里除草。她已然深深地迷上了花朵，而她本人也犹如一朵悄然绽放的雏菊惹人怜爱。

早晨，小汐露出很快活的表情，说院里开满了贫穷草。

“真的是贫穷草哦。”

这样说着。明明听起来很不吉利，却是一副天真烂漫的模样。

贫穷草，也就是春紫菀。

……

X月X日

偶尔有雨过天晴的时候，草坪闪闪发光，恍若蓝色的宝石。

最近我总是做梦。除草的时候也时不时地走神，甚至让小汐都察觉到我的异样。让妹妹察觉到异常，我这个姐姐真是太失败了。可我忍不住去想梦里的事情。

梦里出现各种各样的人。

未曾见过的人、今后没有机会再见面的人、过去很熟悉的人、渐渐变得陌生的人……

我也回忆想起父亲、母亲。

小汐理解了父母的离世，不再过问他们的事。

她没能直接地体会到失去双亲的痛苦，也不曾用双眼见过他们。这份悲哀让我的心灵变得更加深挚。我以前是依靠对妹妹的呵护来支撑自己活下去的。妹妹的笑容让我忘却了不幸和悲伤，从而得以坚强地生活过来。……

如今，我希望不幸只降临在我一个人的身上。

……

X月X日

小汐剪下了贫穷草。

“可以做成漂亮的书签吧？”

妹妹愈发心灵手巧了。见到这样的妹妹，我的心也不禁扑通直跳。

偷看日记似乎成为了汐的习惯。当着姐姐的面读日记，那根本不算是偷看了。不过，假如妹妹能够从日记里看到姐姐的另一面，我觉得那也是件值得欣慰的事。可是，有时觉得被妹妹看见了自己的丑态，难免会心生羞涩。

不过，小汐只是默默期待着第二天的到来。

对未来的期盼，或许是独属于小汐的幸福吧。

我还是不太懂“幸福”之类的事，但是……

“明天一起去河边吧，河边有许多花儿呢。”

妹妹对我许下了第二天的愿望。

所以我也要学会等待明天。

每天早晨，睁眼能看到温暖的阳光……

那是多么令人心生慰藉啊！

……

看到这里，汐差点忍不住“哇”地一下哭出声来。

日记里居然有着一个如此鲜活的姐姐。她默默期盼着，姐姐一定能好起来，她们还要一起去看花儿呢……

……

透醒过来的时候，村医已经离开了。

妹妹一副天要塌下来的表情。透心里一紧，随后在屋里寻找起莉莉卡的身影，但莉莉卡似乎很早就离开了。还没等透询问，汐就像下定了决心般地说：

“医生说……有可能是肺病。”

妹妹的反应不像是在撒谎。透先吃了一惊，随后无精打采地回应说：

“我想很快会好起来的。因为幸运眷顾着我们……”

说完，她把头扭到另一边，不想让妹妹见到自己眼中含泪的模样。

然而，这样做也无济于事。因为“肺病”二字早已在汐的心里掀起了可怕的波澜。姐姐曾对她说过：父亲是因肺病离世的。汐仍记得清清楚楚，绝不可能是记忆出错。而姐姐的反应更是让她确信，这病或许真的会一点点夺走姐姐的生命……

幸运也好，不幸也罢，汐只觉得整个世界失去了颜色。

然后她猛然回想起竹林里治好自己眼睛的地方，就像抓住一根救命稻草般地，坚信那里也一定能治好姐姐的病。

可是，姐姐的表情就像认为这病已经无药可救了似的。

如此这般，汐连清理杂草的心思都没有了。

院里的杂草肆意蔓延开来。

第六章 姐姐与妹妹

依神紫苑觉得，自己所做的一切都是徒劳无功。

为什么，姐妹间会诞生出如此深的隔阂呢？

妹妹总看不起自己，自己也没法在她面前争气。

这个事实令她非常痛苦，但痛苦也很快被饥饿感取代了。

“一鼓作气离开家，结果连回去的地方都没有了。为什么，一开始做有关女苑的事就会变成这样？”

妹妹是不幸的根源么？

走路走得很累，也不清楚走到了哪里，不如说没遇到危险已经是不幸之中的万幸。紫苑艰难地走到小路边上，在草坪上席地而坐。

几株花儿生长在路面与草丛的交汇处。

十分常见但不起眼的黄白小花，今天也在春天中努力地绽放着。

紫苑不由想起离家时候的事。

尽管透看起来不喜欢紫苑，但她的脸上露出了落寞的表情。看来透也将紫苑当成了家人，虽然家里居住着贫穷神会招来不幸，但她在很久以前就接受了这种程度的不幸。紫苑觉得，自己不能就这样离开。于是她把茶碗留下了。

“虽然时间很短，但我度过了愉快的时光。真奇怪，正常人对我的离开应该感到高兴才对。这里实在太舒适了。对我这样的人来说简直是毒药，我希望你们获得更多的幸福。”

那时，紫苑解释了女苑的存在，留下一段话，头也不回地走了。

不过，紫苑根本没有考虑以后的事情。

作为姐姐，应该去找女苑——但是，女苑住在哪里呢？以妹妹的能力，当然能生活得很好。不过，妹妹是个毫无自制力的人。紫苑又忍不住担心起来。

然后她转而想到：事到如今才开始担心妹妹，也难怪会被妹妹讨厌了。

这么一想，她又变得倦怠起来。

蜷缩在草坪上，双手抱住膝盖，想这样沉沉睡去。

睡过去的话，饥饿也不会产生什么影响。

不远处的河岸薄暮蒙蒙，花田的一角从薄暮中显露出来。花间小路的另一端，一棵大榉树投下斑驳的阴影。

树冠如伞一般撑开，枝叶随风摇曳。空中鸟群飞过。

“我是女苑的姐姐。”

身为姐妹，能力却截然不同。女苑有时还会用十分恶毒的话语来讽刺自己，说自己完全派不上用场、阴暗穷酸、小气巴巴、什么事都不会做……虽然这样说很过分，但说的也的确是事实。自己只会整天抱怨个没完，什么优点都没有，身边唯有源源不断的不幸。

但她也想寻找幸福。她没有放弃幸福的未来。

只不过，她无法理解，“幸福”是什么。或者说，无法理解，属于自己的“幸福”究竟是什么。

此时此刻，从紫苑的内心深处，突然涌起埋藏在心底的爱。

幸福源自于爱。

假如紫苑习惯了自己的不幸，那她就没资格去当一个贫穷神了。无论如何，她想和女苑一起过上幸福的生活。哪怕一直以来，想获得幸福也无法获得幸福，她的内心也依然愿意为了妹妹去努力。

所有的一切，都是为了让妹妹能够幸福。

所以，她会不知不觉地待在透和汐的身边。

做姐姐的透，努力让自己成为一个大人；做妹妹的汐，也努力往姐姐的方向成长着……

那是一种超越幸福的力量。

然而，紫苑却深感忐忑不安，鸟儿的叫声也让人静不下心来。

没过多久，在半睡半醒间，她隐约听到了声音。

轻快的脚步声令她回想起女苑，不过，女苑的脚步声会更加嚣张一些。面前的少女显然不是女苑，而是普莉兹姆利巴家的三女，莉莉卡·普莉兹姆利巴。

“哇~好安静啊。果然是这边最安逸呢。”

“一点也不安逸。”

“诶——这样吗？”

“你是乐团里年纪最小的妹妹吧？”

“呜……可以这么说吧。”

莉莉卡在离紫苑只有几步远的地方坐下了。

虽然是第一次见面，但似乎有一种“无言的亲近感”飘漾在周围的空气里。

“我是一个不称职的姐姐。”

“姐姐什么的，到底称不称职，那种事怎么可能知道嘛。”

“你的姐姐是什么样的人呢？”

“我的两位姐姐。是因为比我出生要早所以自然而然地成为了姐姐嘛。不过，就算我看起来是年纪最小的，其实我也当过一段时间的姐姐哦。”

莉莉卡无意识地弹奏起来。她演奏的音色有种不可思议的感觉，深深打动人心，是真正的幻想之音。莉莉卡说：

“这是已经死去的声音呢。”

紫苑本想就此远离，却忍不住问起莉莉卡的“妹妹”。

“看起来我们像凭依在乐器上的，但事实不是这样哦。我们是乐团，但并不是从一开始就是乐团……”

骚灵的使命是制造噪音。乐团只是噪音的副产物而已。

在十分遥远的从前，一位少女使用了创造骚灵的大魔法。

骚灵现象，据说是由少女使用的一种大魔法。

大魔法的本质，其实就是强烈的思念，仅此而已。

拥有少女姐姐外形的骚灵们，诞生之初就带着对“妹妹”的思念。

“不过，那时我们不会演奏，连说话都不怎么会。”

刚刚诞生的骚灵，拥有的仅是模糊不清的思念。只是对眼前正在哭泣着的少女，有一种“不可思议的怀念”。

“虽然姐姐以为我们都忘得一干二净了，但最开始的事我反而记得清清楚楚。”

记得是清晰的“啪”的一声。

身为长女的露娜萨拍响了双手，洋馆里便再次拥有了声音，那可怜的少女也重新获得了色彩。莉莉卡微笑着说：

“姐姐就是会做到妹妹做不到的事情，所以才被叫做姐姐呀。”

    ……

依神女苑曾远远望见紫苑寄居在那对姐妹家中的情形。

她十分鄙夷那样的姐姐。

“我的这个姐姐真是太没骨气了！那个时候也是这样……”

那时，是指女苑与姐姐分开的时候。女苑始终觉得，她们都是纯粹的受厌恶者，所以无论如何都没法得到“幸福”，所以，肆无忌惮地做任何事都无所谓。然而姐姐每次都像个拖油瓶一样，说着要来帮助自己，却总是把事情搞得一团糟。

女苑知道这是因为姐姐的能力。

“有姐姐在的话，无论做什么都会失败的。”

某次逃亡过后，她几乎是无意识地对紫苑说出了这句话。尽管刚说出口就后悔了，但少女倔强的性子让她没能立刻道歉。她是这样想的，只要紫苑反驳，她就能顺势把话说完。可紫苑只是低着头不说话。一夜过后，紫苑便不见了踪影。

失去了姐姐的女苑，哪怕心中有万般不愿承认，却也着急地四处寻找起来。

很快她便找到了寄居在别人家里的姐姐。

“真是的，只会躲在别人家里。”

女苑恨不得立刻把紫苑拽出来带回家。但她心里忽然间有了几个非常可怕的想法。那些想法令她感到如坠冰窟。要是……

要是姐姐离开自己后，日子反而过得比以前更好了怎么办？

要是姐姐不愿意跟自己走怎么办？

四处碰壁经历过各种失败的女苑，在即将去面对姐姐的时候，反而开始害怕起来。

即便如此，她的心也早已飞向了姐姐。

但在春天到来前，她都按捺住这种欲望，只是时不时地待在远处偷看姐姐的生活。

姐姐寄居在一对姐妹的家里。那对姐妹并不富有，却也努力照顾着姐姐。真是不可思议……

姐姐脸上居然露出了那样幸福的笑容。

露出笑容的姐姐让女苑愈发心烦意乱。这份情绪一直持续到春天到来。

当女苑终于下定决心要去找姐姐时，却发现紫苑已经离开了那里。不过，她并没有感到失落。因为她找到了姐姐留下的茶碗。对姐姐来说，茶碗是她最珍视的物件之一。贫穷神的茶碗，是类似于分神的东西，承载着贫穷神的神力与思念。

所以，姐姐总有一天会回到这里。女苑如此相信着。

直到院里长满了杂草。

“那些人是怎么回事？杂草也不清理掉，真是不像话。”

女苑嘴上这么说着，心里却隐隐担忧起紫苑来。姐姐究竟去了哪里？也许只有那对姐妹才知道答案。事到如今也只好去问问她们了。

于是，她紧挨着墙壁偷偷溜进院子，凝神搜寻着人类的身影。

从打开的遮雨板望进去，有一位少女藏在暗处。少女的视线也落到了女苑身上。

“哎！”

女苑的眼神中闪过一丝慌乱，随后又流露出困惑的神情。而少女脸上也倏然掠过了惊讶之色。那少女正是透。女苑曾远远地见过她。不过现在，看起来透似乎消瘦了不少，但不知是不是因为她蜷缩在角落里的缘故。

总之，女苑又变得精神焕发起来。

她没有提紫苑的事，只是自顾自地闯进家门。

“门口全是杂草，你们也不收拾一下。”

“嗯……抱歉。”

透有气无力的声音令女苑皱起了眉毛。

“你生病了，还是在午休？”

“我在静养。”

“静养”听起来多少有些悲凉的感觉。

女苑不以为然地四处寻找着姐姐留下的痕迹，她很快找到那个破旧的茶碗，脸上不禁流露出高兴的神情。

“你是紫苑的妹妹吧。”透平静地说道。

说着，她慢悠悠地起身，走到遮雨板边上。这里阳光充足，很适合晒太阳，也许她是想暖和一下身体。只是，那幻灭的眼神，就连女苑都不忍心看下去。女苑忍不住去想，会不会是姐姐的不幸带来了这样的结果。

但这样想实在太过残忍了。

“姐姐真是给你们添麻烦了。”女苑说完，就想离开这里。她犹豫了一下，又说，“敲响茶碗的话，姐姐应该会回来的。”最终她还是没有把茶碗带走。

走到门边的时候，背后传来透的声音。

“喂，我说……你们要和好哦。”

女苑默默地离开了。

她不禁想到，刚才干脆把茶碗拿走不就好了嘛？这天所做的一切实在不合自己的风格。

但，这或许就是“不幸”招致的后果吧。

……

第七章 追忆之爱

赏花会的日期愈发临近，姐姐的身体却每况愈下。

汐甚至有些不想回家，因为家里始终萦绕着一种苍凉的气氛。对汐来说，只要看看姐姐的面孔，就会觉得百感交集，一句话都说不出来。

不过，姐姐看到自己的时候，心情似乎会变好一些。

汐愈发觉得，姐姐就像田里的花儿一样。无比美丽，但也无比脆弱……

无意中对上了姐姐的眼睛。

那是一双清澈的眼睛，能够映照出世间的任何东西。在过去的很长一段时间里，这双眼睛同样是汐的眼睛。然而，当汐能够亲眼看见世界，姐姐的眼睛只属于姐姐自己以后，姐姐的那双眼里似乎又映照出了许许多多汐所不知道的东西……

无论遇到什么事，姐姐都能从容不迫地面对。

“今天天气很好吗？”姐姐低声问道。

“嗯……夕阳，非常好看。”

姐姐默默地点了点头。

“我去把遮雨板打开。”

姐姐依旧是默默地点了点头。

窗框里嵌着黯淡的晚霞。晚霞中央是将落的太阳。这个时候，即便直视太阳也不觉得刺眼了。可是，想到太阳落山后便是一片黑暗的世界，汐就有些止不住地想要哭泣。但她还是对姐姐说：

“夕阳也好，日出也好……姐姐想看到的其实是彩虹吧？”

“为什么这样说？”

姐姐歪头询问着，仿佛只有汐自己一个人沉浸在悲伤中。

“因为姐姐，总在日记里写到彩虹嘛。”

汐不想表现出悲伤的样子，所以，尽量装出什么事也没有的样子。然而姐姐却对她说：

“小汐也试着写写日记怎么样？”

“姐姐，我不会写啦……因为想写的事情实在太多了，根本不知道该从哪里开始写起。”

“把自己感觉到的东西，看到的东西，用毫不虚伪的心情真实地写出来就行了。”透一边说着，一边看向沉落的夕阳。

“小汐。‘日落渐黄昏’。因为夕阳足够美好，所以不需要彩虹也是可以的……要是能一直这样看下去就好了。”

“不要说‘要是’什么什么的话，姐姐……”

“我觉得这是命运。”

“才不是命运。”

“汐，这是命运对我的惩罚。”

透眼里闪烁着的，是一种汐暂时无法理解的神情，令她想起初春时浮冰刚刚化开的湖水。可是，只要姐姐身体欠佳，她就感觉不到一点儿春天的气息。透擦干涌上眼帘的泪水，对汐说：

“‘要相信妹妹’。露娜萨小姐曾这样对我说过。所以，现在经历的事情一定是我没能完全信任小汐的惩罚吧。”

透曾时不时地想过，家里遭遇的不幸，难道真的像邻居们所说的那样，因为汐是一个不幸的孩子吗？不过透也觉得，作为姐姐的自己，内心生出这样的想法实在是太可怕了。但是后来，即便汐的眼睛渐渐好了起来，她也没能摆脱以前的感觉。这一点就连她自己都感到不可思议。

获得光明的妹妹，居然令自己感到恐惧。

她甚至不敢相信妹妹的眼睛真的能够痊愈，也不相信妹妹能够依靠明亮的双眼来获得幸福。盘踞在家中的不幸，就像恶魔一样挥之不去。

“从很久以前开始，我就觉得现实也许没法改变了。就算小汐的眼睛好了，人们的看法也不一定会发生改变……我觉得只要我一个人来承担不幸就好。”

“姐姐！我讨厌你说这样的话！”

汐紧紧搂住了姐姐。

“汐很幸福，所以不要说这样的话！”

听见妹妹这样说，透似乎平静下来了。窗外的夕阳终于落了下去。

夜里天气会变冷，汐的脸上完全是忧虑的神情，也一反常态地寡言少语了。

“我相信汐可以一直幸福下去。因为汐是被幸福眷恋的孩子。”

……

X月X日

汐外出的次数渐渐变多了。虽然有时我也会感到寂寞，但汐真的学会了很多东西。

最近，居酒屋的师傅教会她烤味噌的做法，她似乎很喜欢这种食物。

看来如今的汐已成长成了一个受人喜爱的孩子。我想，这是因为她有着一颗令人由衷感到幸福的心灵。

……

天空中刮着冷嗖嗖的风，难以想象春天已经到来了。

不过，室内却十分温暖。

姐姐难得精神了一些，能坐起身来了。

晚饭的主厨是从居酒屋学习归来的汐。

“紫苑姐好像很喜欢烤味噌。”

“嗯……汐，前些天紫苑的妹妹来过哦。穿着十分华丽，吓了我一大跳呢。”

“紫苑姐的妹妹……”

汐与姐姐的眼神对上了。你看着我，我看着你。

“我觉得，那样的妹妹很过分吧。”汐低声说道。

“只是性格有些倔强罢了，其实她也很牵挂紫苑的，只是不太会表达出来。我是这样想的。”

“要是能团聚就好了。”

“噢，据说，敲响茶碗可以让紫苑回来。”

透虽这么说了，但她不太相信这种事情。毕竟茶碗看起来真的只是一个破旧的茶碗。

汐非常大声地敲起来。

“停下来啦，小汐，会招来贫穷的哦。”透下意识地劝阻说。

汐则回应说“就是为了招来贫穷才要努力敲”。

结果，率先进到家里的却是女苑。

“咦，我家姐姐不在么？等等——好香，这不是烤味噌嘛！”

汐满脸被忽然出现的女苑吓到的神情，透则偷偷地笑了出来。

笑着笑着，似乎感觉有些疲惫了。

这时门外又传来急促的脚步声。

“烤味噌？”

这次是紫苑的声音。只不过，当紫苑看到女苑的时候，却忽然间愣住了。

“姐姐，不是吧？你连我的名字都忘记了么？”

不知是不是看到透和汐的缘故，女苑一反常态地亲近紫苑了。

而紫苑只是单纯为再次见到女苑而感到高兴。

“女苑——”

“好啦好啦，姐姐。”女苑挥了挥手中的羽扇，“没错啦。我是依神女苑，是最凶最恶的疫病神。但也是姐姐可爱的妹妹。”

“嗯嗯……”

紫苑低头看了看女苑，又看向汐，最后再看向透，脸上是一副想说什么却又说不出口的神情。

女苑好似看穿了姐姐的想法，回应说：

“怎么了，姐姐？真是的，你怎么快哭了。哭出来也没事的吧。”

“我……”

“哎哟姐姐，我知道姐姐对我有怨气的。没有怨气就怪了。但是，姐妹之间什么话都可以说开，不是吗？”

紫苑深吸了一口气。

“都……都怪你这个最恶的妹妹，我这一生真是糟糕透顶！”

“嗯嗯。”女苑很高兴地点点头，就好像在鼓励姐姐继续说下去。

“说起来，很多债务都是你欠下来的！我们被人嫉恨也有你的缘故！”

“这是不是有些添油加醋了？不过姐姐你继续说吧。”

“全，全都怪你。我变成现在这样也全都怪你。”紫苑一扫以前畏缩的样子，浑身上下充满了气势。汐心里想，也不知紫苑姐究竟将这些话在心底积压了多久。

“所有人都知道，我是最凶最恶的贫穷神。我比所有人都要不幸，但是，女苑——”

没有你的话，我会变幸福的。

“听起来比贫穷神还惨诶，姐姐。”

“所以……”

“所以什么呢？”

“所以我不能没有女苑！”

“嗯，那这样就回到从前了。那么——”

门外街道传来喧闹的声音。

“不是吧，今天这里这么热闹？”女苑探头望去。

前来探望的是普莉兹姆利巴三姐妹。

“嗯。”

“是我们呀——”

“我们进来咯。”

之前看到姐姐疲惫的样子，汐已经把透扶到了床上。而此刻见到门边三位熟悉的“姐姐”，汐又迫不及待地微笑着对姐姐说：

“呐，姐姐你看，乐团也来了哦。”

姐姐动弹了一下她疲惫的身体，她仿佛已经累得精疲力尽了，只能用眼神表达着内心的声音。

“大家看起来都很幸福。”姐姐仿佛这样说。

汐挨近姐姐身边，嗫嚅道：

“姐姐，要快点康复哦。很快就到赏花会了。”

“嗯。”

汐默默端详着姐姐的脸。就在这时，露娜萨开口说：

“透小姐，汐小姐。我想邀请你们参加今年的赏花音乐会。”

汐强忍着不让泪水流下来，用盈满泪水的眼睛向露娜萨诉说起自己的心愿。直到现在，汐也没有放弃那微小的可能性，因为她自始至终都深深信赖着姐姐。姐姐最后肯定能好起来，因为姐姐一定会答应跟自己一起去赏花会。汐这样坚信着。

梅露兰接着说：“所以，刚才我们沿街一路吵闹着过来唷。哎呀，大姐的吵闹程度真是不一般。”

梅露兰的发言也很有乐团的风格。在一旁默默听着的依神姐妹很难得地没有插话。

“会有奇迹发生。”莉莉卡只是简短地说道。

汐深感自己依赖着房间里的每一个人，她们都可以是自己的“姐姐”。而这个夜晚会成为她们彼此分享的珍贵回忆。

“也许真的会有奇迹发生……你们看，那个茶碗——”

紫苑的茶碗泛着淡淡的光芒。有人敲响了房门，就好像印证了莉莉卡的话语。

“今天怎么回事？接二连三地有闯入者……我待在这里也真是倒霉……你好，有人在吗？”

门外传来少女的声音。

那个人的声音，汐一刻也没有忘记过。

因为那是曾护送自己前往竹林深处的少女的声音。

“哦，是你呀。我是藤原妹红。刚才好像看到有人闯进家里……？”

“请你救救我的姐姐！”

……

尾声 向彩虹祈愿

X月X日

今天是期待已久的赏花会。可惜姐姐仍在疗养，不过，她的笑容仿佛就在身边。

我觉得，姐姐果然还是像花儿一样。站在花儿边上，我能清晰地感受到姐姐的存在。

结果，我又忍不住回想起那一天，有许多人来探望姐姐。

所以姐姐一定感受到了幸福。

来年的赏花会，姐姐一定能和我一起站在樱花树下。想到这件事，我就感到无比高兴。听到乐团的演奏时，我感到无比高兴。那天，妹红小姐把紫苑姐和女苑小姐吓了一跳。后来在赏花会现场看到她们，我也觉得无比高兴。

真是高兴。姐姐在的话，一定会说我高兴过头了。

高兴以后，我也冷静了下来。这是我在“姐姐的日记”后面写上的日记。也是我第一次写日记。

日记也许就是用来记下充满自己特色的回忆的地方吧。

幻想乡已是满目春色。

空中也漂浮着春天的云彩。

大家嘴里嚼着团子，和平共处。时不时有人与我问好。

我感到无比幸福。

听到普莉兹姆利巴乐团的演奏声，我总感觉，在云的背后隐隐出现了彩虹。

于是，我向彩虹祈愿——

愿幸福伴随重要之人。`,excerpt:`被认为不幸的人……无论做什么，都不会成功。无论做什么，都会带来无止境的不幸。 第一章 伴随光明而来的…… 露娜萨看见大榉树后的天空出现了彩虹。 她原本正慢悠悠地散着步，走在连接洋馆与花田的小径上。时值岁末，雪季提前到来了。 晦暗的天空中，不知何时现出了彩虹，就好像突然浮现在河对岸的村落上空似的。“冬天也有彩虹啊。”露娜萨这样想。那道彩虹是如此飘忽不定，仿佛随`,wordCount:23815,readingMinutes:46,externalVideo:!1,images:[]},{id:`elder-33`,edition:`elder`,order:33,rank:`第三十三棒`,ordinal:`33`,time:`21:30`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@bili_34696133707`,url:`https://space.bilibili.com/3546714084477233`}],links:[{label:`插画绘制`,url:`https://www.bilibili.com/video/BV1YaCgzVEdq`}],title:`绝对威严少女（存疑）`,note:`我也骗你的，人体是我蒙的，结构是我编的，二分是我糊的，其实我也是赌王我就这样和诡秘一起参加接力`,content:null,excerpt:`我也骗你的，人体是我蒙的，结构是我编的，二分是我糊的，其实我也是赌王我就这样和诡秘一起参加接力`,wordCount:0,readingMinutes:0,externalVideo:!0,images:[{src:`media/elder/elder-33-01.webp`,thumb:`media/elder/elder-33-01-thumb.webp`,width:1143,height:1265,thumbWidth:760,thumbHeight:841,aspectRatio:.9036,blurDataURL:`data:image/webp;base64,UklGRowAAABXRUJQVlA4IIAAAADwBQCdASoWABgAPwF2sVQrJyQjKAgBYCAJQBbZAn3FnAUlh/e/Mt6CvaklEwTF4vhEpo1Uksa8wAD+poGPzCpAQw9Q4fjWTfdM59t/pxPDPgP+/Uyh2IUy6J/hEVyuP7L4OfLPrMT7tIVlovIX0iHaCYQWZtByIiJpo9weOAAAAA==`,alt:`绝对威严少女（存疑），第三十三棒，创作者 @bili_34696133707`}]},{id:`elder-34`,edition:`elder`,order:34,rank:`第三十四棒`,ordinal:`34`,time:`22:00`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@魂灵二分`,url:`https://space.bilibili.com/12564196`}],links:[{label:`插画`,url:`https://www.bilibili.com/opus/1278728589306494980`}],title:`露娜萨`,note:null,content:null,excerpt:``,wordCount:0,readingMinutes:0,externalVideo:!1,images:[{src:`media/elder/elder-34-01.webp`,thumb:`media/elder/elder-34-01-thumb.webp`,width:1960,height:1803,thumbWidth:760,thumbHeight:699,aspectRatio:1.0871,blurDataURL:`data:image/webp;base64,UklGRo4AAABXRUJQVlA4IIIAAADQBQCdASoYABYAPvlsrU6qpiSiMBgMAVAfCUAZVzZYHKo1/xmwHRFW5hKicYFCRfg36Ax07YQAAP7rICF384Xk/ASZ/n+CcYkMZb1POeA0RKvExlIyNEgY8b+mVI6K9xkfHIVeVXsu45+XH8n+MoSZgJndt77DJfyqxIr3J3f1CoAA`,alt:`露娜萨，第三十四棒，创作者 @魂灵二分`}]},{id:`elder-35`,edition:`elder`,order:35,rank:`第三十五棒`,ordinal:`35`,time:`23:00`,group:`main`,proxy:!1,kind:`art`,type:`插画`,creators:[{name:`@俞风结`,url:`https://space.bilibili.com/1522987890`}],links:[{label:`插画`,url:`https://www.bilibili.com/video/BV1NACMzxEr3`}],title:`21世纪fumo病人`,note:null,content:null,excerpt:``,wordCount:0,readingMinutes:0,externalVideo:!0,images:[{src:`media/elder/elder-35-01.webp`,thumb:`media/elder/elder-35-01-thumb.webp`,width:1048,height:586,thumbWidth:760,thumbHeight:425,aspectRatio:1.7884,blurDataURL:`data:image/webp;base64,UklGRngAAABXRUJQVlA4IGwAAABwBACdASoYAA0APwFqr0+rJiQiMAgBYCAJZwDLLCc8JeuYxqMf8EtyNMcxKAD+5EeGhZv2KFIEVOCosIDrfAPbuzvOP6WaNDu2rvoVhPPOPKVAVRSRuH48rET1RrbeOySAhg1XGqp0uhoIAAA=`,alt:`21世纪fumo病人，第三十五棒，创作者 @俞风结`}]},{id:`elder-36`,edition:`elder`,order:36,rank:`第三十六棒`,ordinal:`36`,time:`24:00`,group:`main`,proxy:!1,kind:`text`,type:`诗歌`,creators:[{name:`@流雏-左右`,url:`https://space.bilibili.com/509617690`}],links:[{label:`诗歌`,url:`https://www.bilibili.com/opus/1278759684885446658`}],title:`减字木兰花·九十九(下)`,note:`和上次一样，最后一棒！听了九十九星降,看了刘德海大师的十面埋伏，才明白原来白居易写的琵琶行是如此的务实。
PS:写的时候融入了一点平家物语的开场诗
栉：梳子，那句话就是指梳子突然折断，来表现出琵琶骤停。
狂言：日本的一种『能剧』`,content:`捻弦转揉。桫树钟音随逝朽。
玉栉折虬。别有狂言附浪沤。

裂帛猝透。不逐飘尘天外走。
琉瓘清幽。此响今存非曩丘。`,excerpt:`捻弦转揉。桫树钟音随逝朽。 玉栉折虬。别有狂言附浪沤。 裂帛猝透。不逐飘尘天外走。 琉瓘清幽。此响今存非曩丘。`,wordCount:52,readingMinutes:1,externalVideo:!1,images:[]}]}]},f=e((e=>{var t=Symbol.for(`react.transitional.element`);function n(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=Symbol.for(`react.fragment`),e.jsx=n,e.jsxs=n})),p=e(((e,t)=>{t.exports=f()}))(),m={xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`};function h({size:e=18,className:t=``}){return p.jsxs(`svg`,{...m,width:e,height:e,className:t,children:[p.jsx(`circle`,{cx:`11`,cy:`11`,r:`6.8`}),p.jsx(`path`,{d:`m16.2 16.2 4 4`})]})}function g({size:e=18,className:t=``}){return p.jsx(`svg`,{...m,width:e,height:e,className:t,children:p.jsx(`path`,{d:`m6 6 12 12M18 6 6 18`})})}function _({size:e=18,className:t=``}){return p.jsx(`svg`,{...m,width:e,height:e,className:t,children:p.jsx(`path`,{d:`m14.5 5-7 7 7 7`})})}function v({size:e=18,className:t=``}){return p.jsx(`svg`,{...m,width:e,height:e,className:t,children:p.jsx(`path`,{d:`m9.5 5 7 7-7 7`})})}function y({size:e=16,className:t=``}){return p.jsx(`svg`,{...m,width:e,height:e,className:t,children:p.jsx(`path`,{d:`M7 17 17 7M8 7h9v9`})})}function b({size:e=15,className:t=``}){return p.jsxs(`svg`,{...m,width:e,height:e,className:t,children:[p.jsx(`circle`,{cx:`12`,cy:`12`,r:`8.3`}),p.jsx(`path`,{d:`M12 7.6v4.8l3 1.8`})]})}function ee({size:e=16,className:t=``}){return p.jsxs(`svg`,{...m,width:e,height:e,className:t,children:[p.jsx(`rect`,{x:`3.5`,y:`4.5`,width:`17`,height:`15`,rx:`3`}),p.jsx(`circle`,{cx:`8.5`,cy:`9`,r:`1.5`}),p.jsx(`path`,{d:`m5.5 17 4.7-4.8 3.2 3.1 2.2-2.2 3.2 3.2`})]})}function te({size:e=17,className:t=``}){return p.jsxs(`svg`,{...m,width:e,height:e,className:t,children:[p.jsx(`path`,{d:`M4 5.5c2.8-.6 5.4.1 8 2.1v11c-2.6-2-5.2-2.7-8-2.1v-11Z`}),p.jsx(`path`,{d:`M20 5.5c-2.8-.6-5.4.1-8 2.1v11c2.6-2 5.2-2.7 8-2.1v-11Z`})]})}function ne({size:e=16,className:t=``}){return p.jsx(`svg`,{...m,width:e,height:e,className:t,children:p.jsx(`path`,{d:`m9 7 8 5-8 5V7Z`,fill:`currentColor`,stroke:`none`})})}function x({size:e=16,className:t=``}){return p.jsxs(`svg`,{...m,width:e,height:e,className:t,children:[p.jsx(`rect`,{x:`3.5`,y:`5`,width:`17`,height:`14`,rx:`3`}),p.jsx(`path`,{d:`M8 5v14M16 5v14M3.5 9.5H8M3.5 14.5H8M16 9.5h4.5M16 14.5h4.5`})]})}function re({size:e=16,className:t=``}){return p.jsx(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,width:e,height:e,fill:`currentColor`,"aria-hidden":`true`,className:t,children:p.jsx(`path`,{d:`M12 2.8c.65 4.85 4.25 8.45 9.1 9.1-4.85.65-8.45 4.25-9.1 9.1-.65-4.85-4.25-8.45-9.1-9.1 4.85-.65 8.45-4.25 9.1-9.1Z`})})}function S({size:e=16,className:t=``}){return p.jsx(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,width:e,height:e,fill:`currentColor`,"aria-hidden":`true`,className:t,children:p.jsx(`path`,{d:`M12 20.2S4.1 15.7 4.1 9.6c0-2.9 2.1-5 4.7-5 1.6 0 3 .8 3.2 2.1.2-1.3 1.6-2.1 3.2-2.1 2.6 0 4.7 2.1 4.7 5 0 6.1-7.9 10.6-7.9 10.6Z`})})}var ie={插画:{color:`#d94b8c`,soft:`#ffe4ef`,pale:`#fff4f9`,ink:`#8b1d52`},meme:{color:`#c77808`,soft:`#fff0c8`,pale:`#fffaf0`,ink:`#804900`},海报:{color:`#0e97a5`,soft:`#daf7f9`,pale:`#f2fdfe`,ink:`#08606a`},同人文:{color:`#7658df`,soft:`#ece8ff`,pale:`#f8f6ff`,ink:`#4c31a4`},动画手书:{color:`#129986`,soft:`#d9f7ef`,pale:`#f2fdf9`,ink:`#086657`},诗歌:{color:`#da586c`,soft:`#ffe3e7`,pale:`#fff6f7`,ink:`#8d2638`},动画MMD:{color:`#4b7fe5`,soft:`#e2ecff`,pale:`#f4f8ff`,ink:`#28509f`},cosplay:{color:`#d35f36`,soft:`#ffe8dc`,pale:`#fff8f4`,ink:`#8d361a`}},ae={color:`#766b82`,soft:`#eeeaf2`,pale:`#faf8fc`,ink:`#51475c`},oe=[`插画`,`动画手书`,`动画MMD`,`meme`,`海报`,`cosplay`,`同人文`,`诗歌`],se={sister:{accent:`#d5468c`,accentStrong:`#b4266c`,accent2:`#7458f4`,accent3:`#22a6d5`,page:`#fff8fb`,pageDeep:`#fff0f7`,ink:`#451c37`,inkSoft:`#79536a`,line:`rgba(176, 62, 125, 0.16)`,glowA:`rgba(255, 151, 204, 0.5)`,glowB:`rgba(137, 166, 255, 0.36)`,glowC:`rgba(255, 207, 150, 0.28)`,shadow:`rgba(110, 34, 82, 0.2)`},elder:{accent:`#c64b5f`,accentStrong:`#9f2f47`,accent2:`#855be3`,accent3:`#df8a36`,page:`#fff8f6`,pageDeep:`#fff0ef`,ink:`#461e2e`,inkSoft:`#7b5361`,line:`rgba(164, 63, 87, 0.16)`,glowA:`rgba(255, 171, 142, 0.46)`,glowB:`rgba(176, 158, 255, 0.34)`,glowC:`rgba(255, 214, 132, 0.3)`,shadow:`rgba(104, 31, 51, 0.2)`}};function ce(e){let t=se[e]??se.sister;return{"--accent":t.accent,"--accent-strong":t.accentStrong,"--accent-2":t.accent2,"--accent-3":t.accent3,"--page-bg":t.page,"--page-deep":t.pageDeep,"--ink":t.ink,"--ink-soft":t.inkSoft,"--line":t.line,"--glow-a":t.glowA,"--glow-b":t.glowB,"--glow-c":t.glowC,"--shadow-tint":t.shadow}}function le(e){let t=function(e){return ie[e]??ae}(e);return{"--type-color":t.color,"--type-soft":t.soft,"--type-pale":t.pale,"--type-ink":t.ink}}function ue(e){return String(e??``).normalize(`NFKC`).toLocaleLowerCase(`zh-CN`).replace(/\s+/g,` `).trim()}function de(e){let[t=`0`,n=`0`]=String(e.time??`0:00`).split(`:`);return Number(t)*60+Number(n)}function fe(e,{type:t,group:n,query:r}){let i=ue(r).split(` `).filter(Boolean);return e.filter(e=>{if(t!==`all`&&e.type!==t||n!==`all`&&e.group!==n)return!1;if(!i.length)return!0;let r=ue([e.rank,e.title,e.type,e.time,e.note,e.content,...e.creators.map(e=>e.name)].filter(Boolean).join(` `));return i.every(e=>r.includes(e))}).sort((e,t)=>de(e)-de(t)||e.order-t.order)}function pe(e){return e.title?e.title:e.kind===`text`?e.type===`诗歌`?`无题诗笺`:`未题手记`:e.images.length>1?`${e.images.length} 张组图`:`${e.type}作品`}function me(e,t=`、`){return e.creators.map(e=>e.name).join(t)}var he=new Set([`动画手书`,`动画MMD`,`meme`]);function ge(e){return!!(e.externalVideo||he.has(e.type))}function _e(e){return e?e.replace(/\r\n?/g,`
`).split(/\n\s*\n+/).map(e=>e.split(`
`).map(e=>e.replace(/[ \t]+$/g,``)).join(`
`).trim()).filter(Boolean):[]}function ve(e){return String(e??``).normalize(`NFKC`).replace(/[\u200b\ufeff]/g,``).replace(/\s+/g,``).replace(/[·•—\-…]/g,``)}function ye(e,t){return!e||!t?!1:ve(e).replace(/计划/g,`企划`)===ve(t).replace(/计划/g,`企划`)}function be(e){if(!e)return!1;let t=e.trim().replace(/[ \t\u3000]+/g,``);return t.length>38?!1:/^(第[零〇一二三四五六七八九十百千万两\d]+[章节回幕篇]|序章|序幕|终章|尾声|终幕|幕间|番外|后记)/.test(t)||/^(上|下|中)[卷篇部]$/.test(t)?`chapter`:/^[零〇一二三四五六七八九十百千万两]+[、.．]?$/.test(t)||/^[（(](?:[零〇一二三四五六七八九十百千万两]+|\d+)[）)][、.．]?$/.test(t)||/^\d+[、.．]?$/.test(t)?`section`:null}function xe(e,t,{isPoem:n=!1}={}){let r=_e(e),i=[],a=!1;for(let e of r){let r=e.split(`
`).map(e=>e.trim()).filter(Boolean);if(!r.length||(a||(a=!0,ye(r[0],t)&&r.shift()),!r.length))continue;if(n){i.push({type:`paragraph`,text:r.join(`
`)});continue}let o=[],s=()=>{o.length&&(i.push({type:`paragraph`,text:o.join(`
`)}),o=[])};for(let e of r){let t=be(e);t?(s(),i.push({type:`heading`,kind:t,text:e})):o.push(e)}s()}return i}function Se(e){return new Intl.NumberFormat(`zh-CN`).format(e)}function Ce({edition:e,types:t,filters:n,onFilterChange:r,onQueryChange:i,onReset:a,isDirty:o,resultsCount:s}){let c=e.works.some(e=>e.group===`tokuten`),l=e.works.filter(e=>e.group===`main`).length,u=e.works.filter(e=>e.group===`tokuten`).length;return p.jsxs(`section`,{className:`heroCard`,"aria-labelledby":`edition-title`,children:[p.jsx(`div`,{className:`heroOrnament heroOrnamentOne`,"aria-hidden":`true`}),p.jsx(`div`,{className:`heroOrnament heroOrnamentTwo`,"aria-hidden":`true`}),p.jsxs(`div`,{className:`heroCopy`,children:[p.jsxs(`div`,{className:`heroDateRow`,children:[p.jsxs(`div`,{className:`dateSeal`,"aria-label":`${e.date} ${e.weekday}`,children:[p.jsx(`strong`,{children:e.dateShort}),p.jsx(`span`,{children:e.weekday})]}),p.jsxs(`div`,{className:`heroKickerWrap`,children:[p.jsx(`p`,{className:`heroKicker`,children:e.kicker}),p.jsx(`p`,{className:`heroSeason`,children:e.season})]})]}),p.jsxs(`h1`,{id:`edition-title`,className:`heroTitle`,children:[p.jsx(`span`,{className:`heroEdition`,children:e.tab}),p.jsx(`span`,{className:`heroRest`,children:`接力作品一览`})]}),p.jsxs(`div`,{className:`heroStats`,"aria-label":`活动数据`,children:[p.jsxs(`span`,{className:`statPill`,children:[p.jsx(`strong`,{children:Se(e.stats.works)}),p.jsx(`span`,{children:`篇作品`})]}),p.jsxs(`span`,{className:`statPill`,children:[p.jsx(`strong`,{children:Se(e.stats.creators)}),p.jsx(`span`,{children:`位创作者`})]})]})]}),p.jsxs(`aside`,{className:`filterPanel`,"aria-label":`筛选作品`,children:[p.jsxs(`div`,{className:`filterHeading`,children:[p.jsxs(`div`,{children:[p.jsx(`p`,{className:`filterEyebrow`,children:`FIND YOUR WORK`}),p.jsx(`h2`,{children:`作品类型`})]}),p.jsxs(`span`,{className:`filterResult`,"aria-live":`polite`,children:[`当前 `,p.jsx(`strong`,{children:s}),` 篇`]})]}),p.jsxs(`label`,{className:`searchBox`,htmlFor:`work-search`,children:[p.jsx(h,{size:18}),p.jsx(`span`,{className:`srOnly`,children:`搜索作品`}),p.jsx(`input`,{id:`work-search`,type:`search`,value:n.query,onChange:e=>i(e.target.value),placeholder:`搜索作品、创作者或关键词…`,autoComplete:`off`}),n.query&&p.jsx(`button`,{type:`button`,className:`searchClear`,"aria-label":`清空搜索`,onClick:()=>i(``),children:p.jsx(g,{size:14})})]}),p.jsxs(`div`,{className:`typeChips`,role:`group`,"aria-label":`按作品类型筛选`,children:[p.jsxs(`button`,{type:`button`,className:`typeChip typeChipAll ${n.type===`all`?`isActive`:``}`,"aria-pressed":n.type===`all`,onClick:()=>r({type:`all`}),children:[p.jsx(`span`,{children:`全部`}),p.jsx(`em`,{children:e.works.length})]}),t.map(({type:e,count:t})=>p.jsxs(`button`,{type:`button`,className:`typeChip ${n.type===e?`isActive`:``}`,style:le(e),"aria-pressed":n.type===e,onClick:()=>r({type:e}),children:[p.jsx(`span`,{children:e}),p.jsx(`em`,{children:t})]},e))]}),c&&p.jsxs(`div`,{className:`groupFilter`,children:[p.jsx(`span`,{className:`groupFilterLabel`,children:`接力分组`}),p.jsx(`div`,{className:`groupSegment`,role:`group`,"aria-label":`按接力分组筛选`,children:[{id:`all`,label:`全部`,count:e.works.length},{id:`main`,label:`整点接力`,count:l},{id:`tokuten`,label:`特典棒`,count:u}].map(e=>p.jsxs(`button`,{type:`button`,className:n.group===e.id?`isActive`:``,"aria-pressed":n.group===e.id,onClick:()=>r({group:e.id}),children:[e.label,p.jsx(`small`,{children:e.count})]},e.id))})]}),p.jsxs(`div`,{className:`filterFooter`,children:[p.jsxs(`p`,{children:[p.jsx(re,{size:13}),`从 00:00 到 24:00 的创作接力`]}),o&&p.jsx(`button`,{type:`button`,className:`resetFilters`,onClick:a,children:`清除筛选`})]})]})]})}function we({editions:e,activeEditionId:t,onEditionChange:n}){return p.jsxs(`header`,{className:`siteHeader`,children:[p.jsxs(`div`,{className:`headerInner`,children:[p.jsxs(`div`,{className:`brandBlock`,"aria-label":`东方project姐妹24H接力创作活动`,children:[p.jsx(`span`,{className:`brandCrest`,"aria-hidden":`true`,children:p.jsx(S,{size:17})}),p.jsxs(`div`,{className:`brandCopy`,children:[p.jsx(`span`,{className:`brandOverline`,children:`TOUHOU SISTERS · 24H RELAY`}),p.jsx(`span`,{className:`brandTitle`,children:`东方project姐妹24H接力创作活动`})]})]}),p.jsx(`nav`,{className:`editionTabs`,role:`tablist`,"aria-label":`选择接力日`,onKeyDown:r=>{if(![`ArrowLeft`,`ArrowRight`,`Home`,`End`].includes(r.key))return;r.preventDefault();let i=e.findIndex(e=>e.id===t),a=i;r.key===`ArrowLeft`&&(a=(i-1+e.length)%e.length),r.key===`ArrowRight`&&(a=(i+1)%e.length),r.key===`Home`&&(a=0),r.key===`End`&&(a=e.length-1);let o=e[a];n(o.id),window.requestAnimationFrame(()=>{document.getElementById(`tab-${o.id}`)?.focus()})},children:e.map(e=>{let r=e.id===t;return p.jsxs(`button`,{type:`button`,role:`tab`,id:`tab-${e.id}`,"aria-selected":r,"aria-controls":`works`,tabIndex:r?0:-1,className:`editionTab ${r?`isActive`:``}`,onClick:()=>n(e.id),children:[p.jsx(`span`,{children:e.tab}),p.jsx(`small`,{children:e.dateShort})]},e.id)})}),p.jsxs(`div`,{className:`headerAside`,"aria-hidden":`true`,children:[p.jsx(re,{size:13}),p.jsx(`span`,{children:`2026 · 接力作品档案`})]})]}),p.jsx(`div`,{className:`headerLace`,"aria-hidden":`true`})]})}function Te({image:e,className:t=``,loading:n=`lazy`,fetchPriority:r=`auto`}){let[i,a]=l.useState(!1),[o,s]=l.useState(!1);return l.useEffect(()=>{a(!1),s(!1)},[e.src]),p.jsxs(`div`,{className:`progressiveImage ${t} ${i?`isLoaded`:``} ${o?`isFailed`:``}`,style:{backgroundImage:e.blurDataURL?`url("${e.blurDataURL}")`:void 0},"aria-busy":!i,children:[!o&&p.jsx(`img`,{src:e.src,alt:e.alt,loading:n,decoding:`async`,fetchPriority:r,draggable:`false`,onLoad:()=>a(!0),onError:()=>{s(!0),a(!0)}}),!i&&!o&&p.jsxs(`span`,{className:`imageLoadingMark`,role:`status`,"aria-label":`作品图片加载中`,children:[p.jsx(`i`,{}),p.jsx(`i`,{})]}),o&&p.jsxs(`span`,{className:`imageErrorMark`,children:[p.jsx(ee,{size:26}),`图片暂时无法显示`]})]})}function Ee({work:e,edition:t,onOpen:n,revealOrder:r=0}){let i=l.useRef(null),[a,o]=l.useState(`pending`),s=e.kind===`art`,c=pe(e),u=e.excerpt?e.title&&e.excerpt.toLocaleLowerCase(`zh-CN`).startsWith(e.title.toLocaleLowerCase(`zh-CN`))?e.excerpt.slice(e.title.length).trim():e.excerpt:``,d=e.images[0]??null,f=ge(e);return l.useEffect(()=>{let e=i.current;if(!e)return;if(window.matchMedia(`(prefers-reduced-motion: reduce)`).matches||!(`IntersectionObserver`in window)){o(`visible`);return}let t=new IntersectionObserver(([e])=>{e.isIntersecting&&(o(`visible`),t.disconnect())},{threshold:.08,rootMargin:`0px 0px -5% 0px`});return t.observe(e),()=>t.disconnect()},[]),p.jsxs(`button`,{ref:i,type:`button`,className:`workCard ${s?`artCard`:`textCard`}`,style:{...le(e.type),"--reveal-order":r},"data-reveal":a,onClick:()=>n(e.id),"aria-label":`查看${e.rank}，${e.type}，创作者${e.creators.map(e=>e.name).join(`、`)}`,"aria-haspopup":`dialog`,children:[s?p.jsxs(`div`,{className:`cardVisual artVisual`,children:[p.jsxs(`div`,{className:`cardBadges`,children:[p.jsxs(`span`,{className:`rankBadgeWrap`,children:[p.jsx(`span`,{className:`rankBadge`,children:e.rank}),e.proxy&&p.jsx(`span`,{className:`proxyBadge`,children:`代发`})]}),p.jsx(`span`,{className:`typeBadge`,children:e.type})]}),d?p.jsx(`div`,{className:`cardImageFrame`,children:p.jsx(Te,{image:d,className:`cardImage`})}):p.jsxs(`div`,{className:`missingCardVisual`,"aria-hidden":`true`,children:[p.jsx(`span`,{className:`missingGhostNumber`,children:String(e.order).padStart(2,`0`)}),p.jsx(`span`,{className:`missingGlyph`,children:t.glyph}),p.jsx(`p`,{children:`图像待补档`}),p.jsx(`small`,{children:`前往作品链接查看原作`})]}),p.jsxs(`div`,{className:`cardVisualHints`,children:[f&&p.jsxs(`span`,{className:`visualHint`,children:[p.jsx(ne,{size:13}),`影像`]}),e.images.length>1&&p.jsxs(`span`,{className:`visualHint`,children:[p.jsx(ee,{size:13}),e.images.length,` 张`]})]})]}):p.jsxs(`div`,{className:`cardVisual textVisual`,children:[p.jsxs(`div`,{className:`cardBadges`,children:[p.jsxs(`span`,{className:`rankBadgeWrap`,children:[p.jsx(`span`,{className:`rankBadge`,children:e.rank}),e.proxy&&p.jsx(`span`,{className:`proxyBadge`,children:`代发`})]}),p.jsx(`span`,{className:`typeBadge`,children:e.type})]}),p.jsx(`span`,{className:`textVisualWatermark`,"aria-hidden":`true`,children:e.type===`诗歌`?`诗`:`文`}),p.jsx(`span`,{className:`textVisualQuote`,"aria-hidden":`true`,children:`“`}),p.jsxs(`div`,{className:`textVisualCopy`,children:[p.jsxs(`p`,{className:`textVisualKicker`,children:[e.type===`诗歌`?`POEM`:`FICTION`,` · `,e.readingMinutes,` MIN READ`]}),p.jsx(`h3`,{children:c}),p.jsx(`p`,{className:`textVisualExcerpt`,children:u||`展开阅读这篇作品。`})]}),p.jsx(`span`,{className:`textVisualFold`,"aria-hidden":`true`})]}),p.jsxs(`div`,{className:`cardMeta`,children:[p.jsxs(`div`,{className:`cardMetaCopy`,children:[p.jsx(`span`,{className:`cardCreator`,children:function(e){let t=e.creators[0]?.name??`佚名`;return e.creators.length===1?t:`${t} 等 ${e.creators.length} 人`}(e)}),p.jsx(`span`,{className:`cardTitle`,children:c})]}),p.jsxs(`div`,{className:`cardMetaSide`,children:[p.jsxs(`span`,{className:`cardTime`,children:[p.jsx(b,{size:13}),e.time]}),p.jsx(`span`,{className:`cardOpenIcon`,"aria-hidden":`true`,children:e.kind===`art`&&f?p.jsx(x,{size:15}):p.jsx(y,{size:15})})]})]})]})}function C({groups:e,edition:t,onOpen:n}){return p.jsx(`div`,{className:`timelineBoard`,"aria-label":`按接力时刻排列的作品时间轴`,children:e.map(e=>{let r=`timeline-${t.id}-${e.id}`;return p.jsxs(`section`,{className:`timelineBlock`,"aria-labelledby":r,children:[p.jsx(`span`,{className:`timelineStop`,"aria-hidden":`true`,children:String(e.index+1).padStart(2,`0`)}),p.jsxs(`header`,{className:`timelineHeader`,children:[p.jsxs(`div`,{className:`timelineHeading`,children:[p.jsx(`p`,{className:`timelineRange`,children:e.range}),p.jsx(`h3`,{id:r,children:e.label})]}),p.jsxs(`span`,{className:`timelineCount`,children:[p.jsx(re,{size:12}),e.works.length,` 棒`]})]}),p.jsx(`div`,{className:`workGrid`,children:e.works.map((e,r)=>p.jsx(Ee,{work:e,edition:t,onOpen:n,revealOrder:r%4},e.id))})]},e.id)})})}var w=o();function et({work:e,edition:t,imageIndex:n,onImageChange:r}){let i=e.images[n],a=e.images.length,o=e.links[0]??null,s=ge(e);return i?p.jsxs(`div`,{className:`artViewer`,children:[p.jsxs(`div`,{className:`stageTopbar`,children:[p.jsxs(`div`,{className:`stageTopTags`,children:[p.jsx(`span`,{className:`stageTypeTag`,children:e.type}),a>1&&p.jsxs(`span`,{className:`stageCountTag`,"aria-live":`polite`,children:[n+1,` / `,a]})]}),!s&&o&&p.jsxs(`a`,{className:`stageOriginalLink`,href:o.url,target:`_blank`,rel:`noreferrer`,title:`前往 Bilibili 查看对应动态`,children:[`查看动态`,p.jsx(y,{size:14})]})]}),p.jsxs(`div`,{className:`artCanvas`,children:[p.jsx(Te,{image:i,className:`stageImage`,loading:`eager`,fetchPriority:`high`},`${e.id}-${n}`),a>1&&p.jsxs(p.Fragment,{children:[p.jsx(`button`,{type:`button`,className:`stageNavButton stageNavPrev`,onClick:()=>r(n-1),disabled:n===0,"aria-label":`上一张图片`,children:p.jsx(_,{size:22})}),p.jsx(`button`,{type:`button`,className:`stageNavButton stageNavNext`,onClick:()=>r(n+1),disabled:n===a-1,"aria-label":`下一张图片`,children:p.jsx(v,{size:22})})]})]}),a>1&&p.jsxs(`div`,{className:`galleryBar`,"aria-label":`作品图集`,children:[p.jsx(`button`,{type:`button`,className:`galleryStep`,onClick:()=>r(n-1),disabled:n===0,"aria-label":`上一张缩略图`,children:p.jsx(_,{size:17})}),p.jsx(`div`,{className:`galleryThumbs`,children:e.images.map((e,t)=>p.jsxs(`button`,{type:`button`,className:`galleryThumb ${t===n?`isActive`:``}`,onClick:()=>r(t),"aria-label":`查看第 ${t+1} 张`,"aria-current":t===n?`true`:void 0,children:[p.jsx(`img`,{src:e.thumb,alt:``,draggable:`false`}),p.jsx(`span`,{children:t+1})]},e.src))}),p.jsx(`button`,{type:`button`,className:`galleryStep`,onClick:()=>r(n+1),disabled:n===a-1,"aria-label":`下一张缩略图`,children:p.jsx(v,{size:17})})]}),s&&o&&p.jsxs(`a`,{className:`stageExternalCta`,href:o.url,target:`_blank`,rel:`noreferrer`,children:[p.jsx(ne,{size:15}),`打开原视频`,p.jsx(y,{size:14})]})]}):p.jsxs(`div`,{className:`missingArtwork`,children:[p.jsx(`div`,{className:`missingArtworkGlow`,"aria-hidden":`true`}),p.jsx(`span`,{className:`missingArtworkNumber`,"aria-hidden":`true`,children:String(e.order).padStart(2,`0`)}),p.jsxs(`div`,{className:`missingArtworkCopy`,children:[p.jsxs(`p`,{className:`missingArtworkKicker`,children:[t.tab,` · `,e.rank,` · `,e.type]}),p.jsx(`h2`,{children:e.title||`${e.rank}作品`}),p.jsxs(`p`,{children:[`这一棒的图像素材暂未收入本地图库。你仍然可以通过作品原链接，欣赏`,me(e),` 创作的完整版本。`]}),o&&p.jsxs(`a`,{href:o.url,target:`_blank`,rel:`noreferrer`,children:[`前往作品原链接`,p.jsx(y,{size:16})]})]}),p.jsx(`span`,{className:`missingArtworkSeal`,"aria-hidden":`true`,children:t.glyph})]})}function tt({work:e,edition:t}){let n=e.links[0]??null;return p.jsxs(`div`,{className:`missingTextViewer`,children:[p.jsx(`span`,{className:`missingTextGlyph`,"aria-hidden":`true`,children:`“`}),p.jsxs(`p`,{className:`missingTextKicker`,children:[t.tab,` · `,e.rank,` · `,e.type]}),p.jsx(`h2`,{children:`正文暂未收录`}),p.jsx(`p`,{children:`这篇作品尚未收入本地文本，可以前往原链接阅读完整版本。`}),n&&p.jsxs(`a`,{href:n.url,target:`_blank`,rel:`noreferrer`,children:[`前往原文查看`,p.jsx(y,{size:16})]})]})}function nt({work:e,edition:t}){let n=l.useRef(null),[r,i]=l.useState(0),a=e.type===`诗歌`,o=l.useMemo(()=>xe(e.content,e.title,{isPoem:a}),[a,e.content,e.title]);if(l.useEffect(()=>{i(0),n.current?.scrollTo({top:0,behavior:`auto`})},[e.id]),!e.content)return p.jsx(tt,{work:e,edition:t});let s=o.map((e,t)=>e.type===`heading`?p.jsx(`h3`,{className:`readerHeading ${e.kind===`section`?`sectionHeading`:``}`,children:p.jsx(`span`,{children:e.text})},`${t}-${e.text.slice(0,12)}`):p.jsx(`p`,{className:a?`poemParagraph`:`readerParagraph`,children:e.text},`${t}-${e.text.slice(0,12)}`));return p.jsxs(`div`,{className:`readerViewer`,children:[p.jsx(`div`,{className:`readerProgressTrack`,"aria-hidden":`true`,children:p.jsx(`span`,{style:{width:`${r}%`}})}),p.jsxs(`article`,{ref:n,className:`readerPaper ${a?`isPoem`:``}`,onScroll:e=>{let t=e.currentTarget,n=t.scrollHeight-t.clientHeight;i(n>0?Math.min(100,t.scrollTop/n*100):100)},tabIndex:`0`,"aria-label":`${e.title||e.rank} 正文`,children:[p.jsxs(`header`,{className:`readerHeader`,children:[p.jsxs(`div`,{className:`readerRule`,children:[p.jsx(`span`,{children:e.type}),p.jsx(`i`,{"aria-hidden":`true`}),p.jsx(`span`,{children:e.rank})]}),p.jsx(`h2`,{children:e.title||(a?`无题诗笺`:`${e.rank}手记`)}),p.jsx(`p`,{className:`readerByline`,children:p.jsx(`span`,{children:me(e)})})]}),p.jsx(`div`,{className:`readerBody`,children:s}),p.jsxs(`footer`,{className:`readerEnd`,children:[p.jsx(re,{size:15}),p.jsx(`span`,{children:`完`}),p.jsx(re,{size:15}),p.jsxs(`small`,{children:[`本文版权归创作者 `,me(e),` 所有`]})]})]})]})}function rt({edition:e,work:t,works:n,activeIndex:r,panelScrollRef:i,onSelect:a}){let o=r>0?n[r-1]:null,s=r<n.length-1?n[r+1]:null;t.links[0];let c=t.images.length>1;return p.jsxs(`aside`,{className:`infoPanel`,"aria-label":`作品信息`,children:[p.jsxs(`div`,{className:`panelScroll`,ref:i,children:[p.jsxs(`header`,{className:`panelHead`,children:[p.jsxs(`p`,{className:`panelEyebrow`,children:[e.tab,`档案 · `,String(r+1).padStart(2,`0`),` / `,n.length]}),p.jsx(`h2`,{id:`work-dialog-title`,className:`panelTitle`,children:t.rank}),p.jsx(`p`,{id:`work-dialog-subtitle`,className:`panelWorkTitle`,children:pe(t)}),p.jsxs(`div`,{className:`panelTags`,children:[p.jsx(`span`,{className:`panelTypeTag`,children:t.type}),p.jsxs(`span`,{className:`panelTag`,children:[p.jsx(b,{size:13}),t.time]}),t.proxy&&p.jsx(`span`,{className:`panelTag`,children:`代发`}),t.group===`tokuten`&&p.jsx(`span`,{className:`panelTag`,children:`特典棒`}),t.images.length>1&&p.jsxs(`span`,{className:`panelTag`,children:[p.jsx(ee,{size:13}),t.images.length,` 张`]}),t.kind===`text`&&t.content&&p.jsxs(`span`,{className:`panelTag`,children:[p.jsx(te,{size:13}),Se(t.wordCount),` 字`]})]})]}),p.jsxs(`section`,{className:`panelSection creatorSection`,children:[p.jsx(`p`,{className:`panelLabel`,children:`创作者`}),p.jsx(`div`,{className:`creatorList`,children:t.creators.map((e,t)=>e.url?p.jsxs(`a`,{className:`creatorPill`,href:e.url,target:`_blank`,rel:`noreferrer`,children:[e.name,p.jsx(y,{size:13})]},`${e.name}-${t}`):p.jsx(`span`,{className:`creatorPill`,children:e.name},`${e.name}-${t}`))})]}),t.links.length>0&&p.jsxs(`section`,{className:`panelSection`,children:[p.jsx(`p`,{className:`panelLabel`,children:`作品链接`}),p.jsx(`div`,{className:`workLinkList`,children:t.links.map((e,t)=>p.jsxs(`a`,{className:`workLinkButton`,href:e.url,target:`_blank`,rel:`noreferrer`,children:[p.jsxs(`span`,{children:[p.jsx(`strong`,{children:e.label}),p.jsx(`small`,{children:e.url.includes(`/video/`)?`Bilibili 视频`:e.url.includes(`/opus/`)?`Bilibili 图文`:`作品原链接`})]}),p.jsx(`i`,{"aria-hidden":`true`,children:p.jsx(y,{size:15})})]},`${e.url}-${t}`))})]}),t.kind===`art`&&t.note?p.jsxs(`section`,{className:`panelSection`,children:[p.jsx(`p`,{className:`panelLabel`,children:`寄语`}),p.jsx(`p`,{className:`noteBody`,children:t.note})]}):t.kind===`text`?p.jsxs(p.Fragment,{children:[t.note&&t.note!==t.content&&p.jsxs(`section`,{className:`panelSection`,children:[p.jsx(`p`,{className:`panelLabel`,children:`创作后记`}),p.jsx(`p`,{className:`noteBody`,children:t.note})]}),p.jsxs(`div`,{className:`readerTip`,children:[p.jsx(te,{size:16}),p.jsx(`span`,{children:t.content?`正文已完整收录，共 ${Se(t.wordCount)} 字。可在作品浏览区阅读全文。`:`本作正文尚未收入本地图库，可通过作品链接阅读原文。`})]})]}):null,p.jsxs(`div`,{className:`panelCopyright`,children:[p.jsx(S,{size:13}),p.jsx(`span`,{children:`作品版权归创作者所有，转载与使用请先取得授权。`})]})]}),p.jsxs(`footer`,{className:`panelFooter`,children:[p.jsxs(`div`,{className:`pagerButtons`,children:[p.jsxs(`button`,{type:`button`,disabled:!o,onClick:()=>o&&a(o.id),children:[p.jsx(`span`,{children:`← 上一篇`}),p.jsx(`small`,{children:o?o.rank:`已到开头`})]}),p.jsxs(`button`,{type:`button`,disabled:!s,onClick:()=>s&&a(s.id),children:[p.jsx(`span`,{children:`下一篇 →`}),p.jsx(`small`,{children:s?s.rank:`已到末尾`})]})]}),p.jsxs(`p`,{className:`keyboardHint`,children:[p.jsx(`kbd`,{children:`←`}),p.jsx(`kbd`,{children:`→`}),p.jsx(`span`,{children:c?`切换图片 / 作品`:`切换作品`}),p.jsx(`kbd`,{children:`Esc`}),p.jsx(`span`,{children:`关闭`})]})]})]})}function it({edition:e,works:t,activeId:n,onClose:r,onSelect:i}){let a=t.findIndex(e=>e.id===n),o=a>=0?t[a]:null,[s,c]=l.useState(0),u=l.useRef(null),d=l.useRef(null),f=l.useRef(null);l.useEffect(()=>{c(0),f.current?.scrollTo({top:0,behavior:`auto`})},[n]);let m=l.useCallback(e=>{let n=a+e;n>=0&&n<t.length&&i(t[n].id)},[a,i,t]),h=l.useCallback(()=>{o&&(o.kind===`art`&&o.images.length>1&&s<o.images.length-1?c(e=>e+1):m(1))},[m,s,o]),_=l.useCallback(()=>{o&&(o.kind===`art`&&o.images.length>1&&s>0?c(e=>e-1):m(-1))},[m,s,o]);if(l.useEffect(()=>{let e=document.activeElement,t=document.body.style.overflow,n=document.body.style.paddingRight,r=window.innerWidth-document.documentElement.clientWidth;document.body.style.overflow=`hidden`,r>0&&(document.body.style.paddingRight=`${r}px`);let i=window.requestAnimationFrame(()=>{d.current?.focus({preventScroll:!0})});return()=>{window.cancelAnimationFrame(i),document.body.style.overflow=t,document.body.style.paddingRight=n,e instanceof HTMLElement&&e.isConnected&&e.focus({preventScroll:!0})}},[]),l.useEffect(()=>{let e=e=>{if(e.key===`Escape`)e.preventDefault(),r();else if(e.key===`ArrowRight`){if(e.altKey||e.ctrlKey||e.metaKey)return;e.preventDefault(),h()}else if(e.key===`ArrowLeft`){if(e.altKey||e.ctrlKey||e.metaKey)return;e.preventDefault(),_()}};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[h,_,r]),!o)return null;let v=e=>{if(e.key!==`Tab`)return;let t=Array.from(u.current?.querySelectorAll(`a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])`)??[]).filter(e=>e.getClientRects().length>0);if(!t.length)return;let n=t[0],r=t[t.length-1];e.shiftKey&&document.activeElement===n?(e.preventDefault(),r.focus()):!e.shiftKey&&document.activeElement===r&&(e.preventDefault(),n.focus())},y={...ce(e.id),...le(o.type)};return w.createPortal(p.jsx(`div`,{className:`dialogBackdrop`,onMouseDown:e=>{e.target===e.currentTarget&&r()},children:p.jsxs(`div`,{ref:u,className:`workDialog`,role:`dialog`,"aria-modal":`true`,"aria-labelledby":`work-dialog-title`,"aria-describedby":`work-dialog-subtitle`,"data-edition":e.id,"data-kind":o.kind,style:y,onKeyDown:v,children:[p.jsx(`button`,{ref:d,type:`button`,className:`dialogClose`,"aria-label":`关闭作品浏览`,title:`关闭（Esc）`,onClick:r,children:p.jsx(g,{size:18})}),p.jsx(`section`,{className:`viewerStage`,"aria-label":`${o.rank}作品浏览`,children:o.kind===`art`?p.jsx(et,{work:o,edition:e,imageIndex:s,onImageChange:e=>{e>=0&&e<o.images.length&&c(e)}}):p.jsx(nt,{work:o,edition:e})}),p.jsx(rt,{edition:e,work:o,works:t,activeIndex:a,panelScrollRef:f,onSelect:i})]})}),document.body)}var T=[{id:`midnight`,startMinute:0,endMinute:360,range:`00:00 — 06:00`,label:`子夜 · 启程`},{id:`morning`,startMinute:360,endMinute:720,range:`06:00 — 12:00`,label:`清晨 · 展卷`},{id:`afternoon`,startMinute:720,endMinute:1080,range:`12:00 — 18:00`,label:`午后 · 相逢`},{id:`evening`,startMinute:1080,endMinute:1441,range:`18:00 — 24:00`,label:`入夜 · 终章`}],at=d.editions,ot=new Map(at.map(e=>[e.id,e]));function st(){let e=new URLSearchParams(window.location.search),t=e.get(`edition`),n=ot.has(t)?t:`sister`,r=ot.get(n),i=new Set(r.works.map(e=>e.type)),a=e.get(`type`),o=a===`all`||i.has(a)?a:`all`,s=r.works.some(e=>e.group===`tokuten`),c=e.get(`group`),l=c===`main`||s&&c===`tokuten`?c:`all`,u=e.get(`work`),d=r.works.some(e=>e.id===u)?u:null;return{editionId:n,filters:{type:o||`all`,group:l,query:e.get(`q`)||``},activeId:d}}function ct({onReset:e}){return p.jsxs(`div`,{className:`emptyState`,children:[p.jsxs(`span`,{className:`emptyStateIcon`,"aria-hidden":`true`,children:[p.jsx(h,{size:30}),p.jsx(re,{size:14})]}),p.jsx(`h3`,{children:`没有找到符合条件的作品`}),p.jsx(`p`,{children:`试试更换关键词，或者清除类型与接力分组筛选。`}),p.jsx(`button`,{type:`button`,onClick:e,children:`查看全部作品`})]})}u.createRoot(document.getElementById(`root`)).render(p.jsx(l.StrictMode,{children:p.jsx(function(){let e=l.useMemo(st,[]),[t,n]=l.useState(e.editionId),[r,i]=l.useState(e.filters),[a,o]=l.useState(e.activeId),s=l.useDeferredValue(r.query),c=ot.get(t)??at[0],u=ce(c.id),d=l.useMemo(()=>{let e=new Map;for(let t of c.works)e.set(t.type,(e.get(t.type)??0)+1);return[...e.entries()].map(([e,t])=>({type:e,count:t})).sort((e,t)=>{let n=oe.indexOf(e.type),r=oe.indexOf(t.type);return n===-1&&r===-1?t.count-e.count:n===-1?1:r===-1?-1:n-r})},[c]),f=l.useMemo(()=>fe(c.works,{type:r.type,group:r.group,query:s}),[s,c.works,r.group,r.type]),m=l.useMemo(()=>function(e){return T.map((t,n)=>({...t,index:n,works:e.filter(e=>{let n=de(e);return n>=t.startMinute&&n<t.endMinute})})).filter(e=>e.works.length>0)}(f),[f]),h=f.some(e=>e.id===a)?a:null,g=h?f.find(e=>e.id===h):null,_=r.type!==`all`||r.group!==`all`||r.query.trim().length>0;l.useEffect(()=>{a&&!h&&o(null)},[a,h]),l.useEffect(()=>{let e=new URLSearchParams;c.id!==`sister`&&e.set(`edition`,c.id),r.type!==`all`&&e.set(`type`,r.type),r.group!==`all`&&e.set(`group`,r.group),r.query.trim()&&e.set(`q`,r.query.trim()),h&&e.set(`work`,h);let t=e.toString(),n=`${window.location.pathname}${t?`?${t}`:``}${window.location.hash}`;window.history.replaceState(null,``,n)},[c.id,r,h]),l.useEffect(()=>{let e=`东方project姐妹24H接力创作活动`;if(!g)document.title=`${c.tab} · ${e}`;else return document.title=`${g.rank} · ${pe(g)} | ${c.tab}`,()=>{document.title=e}},[g,c.tab]);let v=e=>{if(e===t||!ot.get(e))return;n(e),i({type:`all`,group:`all`,query:``}),o(null);let r=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;window.scrollTo({top:0,behavior:r?`auto`:`smooth`})},y=e=>{i(t=>({...t,...e}))},b=()=>{i({type:`all`,group:`all`,query:``})};return p.jsxs(`div`,{className:`app`,"data-edition":c.id,style:u,children:[p.jsx(`a`,{className:`skipLink`,href:`#works`,children:`跳到作品列表`}),p.jsxs(`div`,{className:`ambientLayer`,"aria-hidden":`true`,children:[p.jsx(`span`,{className:`ambientGlow ambientGlowOne`}),p.jsx(`span`,{className:`ambientGlow ambientGlowTwo`}),p.jsx(`span`,{className:`ambientGlow ambientGlowThree`}),p.jsx(`span`,{className:`ambientPattern`})]}),p.jsx(we,{editions:at,activeEditionId:c.id,onEditionChange:v}),p.jsxs(`main`,{className:`pageMain`,children:[p.jsx(Ce,{edition:c,types:d,filters:r,onFilterChange:y,onQueryChange:e=>i(t=>({...t,query:e})),onReset:b,isDirty:_,resultsCount:f.length}),p.jsxs(`section`,{className:`worksSection`,id:`works`,role:`tabpanel`,"aria-labelledby":`tab-${c.id}`,children:[p.jsxs(`header`,{className:`sectionHeader`,children:[p.jsxs(`div`,{children:[p.jsxs(`p`,{className:`sectionEyebrow`,children:[`WORKS INDEX · `,c.date.replaceAll(`.`,` / `)]}),p.jsx(`h2`,{id:`works-heading`,children:`接力作品`})]}),p.jsxs(`div`,{className:`sectionSummary`,"aria-live":`polite`,children:[p.jsx(re,{size:14}),_?p.jsxs(`span`,{children:[`已从 `,c.works.length,` 棒中筛选出 `,p.jsx(`strong`,{children:f.length}),` 棒`]}):p.jsxs(`span`,{children:[`按接力时刻升序 · 共 `,p.jsx(`strong`,{children:f.length}),` 棒`]})]})]}),f.length>0?p.jsx(C,{groups:m,edition:c,onOpen:e=>o(e)}):p.jsx(ct,{onReset:b})]})]}),p.jsx(`footer`,{className:`siteFooter`,children:p.jsxs(`div`,{className:`footerInner`,children:[p.jsx(`span`,{className:`footerSparkle`,"aria-hidden":`true`,children:`✦`}),p.jsx(`p`,{children:`东方project姐妹24H接力创作活动 · 本站仅作作品索引与展示`}),p.jsxs(`p`,{children:[`作品版权完全归创作者所有 · `,c.date]}),p.jsx(`span`,{className:`footerSparkle`,"aria-hidden":`true`,children:`✦`})]})}),h&&p.jsx(it,{edition:c,works:f,activeId:h,onClose:()=>o(null),onSelect:e=>o(e)})]})},{})}));