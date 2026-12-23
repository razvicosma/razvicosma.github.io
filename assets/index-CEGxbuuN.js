const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./FilmEngine-Go10xgkT.js","./vendor-three-CONZNVFQ.js","./vendor-gsap-DdEiTQuA.js"])))=>i.map(i=>d[i]);
import{g as di}from"./vendor-gsap-DdEiTQuA.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(a){if(a.ep)return;a.ep=!0;const i=t(a);fetch(a.href,i)}})();const ui="modulepreload",pi=function(r,e){return new URL(r,e).href},Kn={},hi=function(e,t,n){let a=Promise.resolve();if(t&&t.length>0){let o=function(u){return Promise.all(u.map(w=>Promise.resolve(w).then(b=>({status:"fulfilled",value:b}),b=>({status:"rejected",reason:b}))))};const s=document.getElementsByTagName("link"),f=document.querySelector("meta[property=csp-nonce]"),g=(f==null?void 0:f.nonce)||(f==null?void 0:f.getAttribute("nonce"));a=o(t.map(u=>{if(u=pi(u,n),u in Kn)return;Kn[u]=!0;const w=u.endsWith(".css"),b=w?'[rel="stylesheet"]':"";if(!!n)for(let p=s.length-1;p>=0;p--){const k=s[p];if(k.href===u&&(!w||k.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${b}`))return;const c=document.createElement("link");if(c.rel=w?"stylesheet":ui,w||(c.as="script"),c.crossOrigin="",c.href=u,g&&c.setAttribute("nonce",g),document.head.appendChild(c),w)return new Promise((p,k)=>{c.addEventListener("load",p),c.addEventListener("error",()=>k(new Error(`Unable to preload CSS for ${u}`)))})}))}function i(o){const s=new Event("vite:preloadError",{cancelable:!0});if(s.payload=o,window.dispatchEvent(s),!s.defaultPrevented)throw o}return a.then(o=>{for(const s of o||[])s.status==="rejected"&&i(s.reason);return e().catch(i)})};function fi(r,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function gi(r,e,t){return e&&fi(r.prototype,e),r}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Be,ln,et,Bt,jt,fr,Ia,qt,gr,La,It,mt,Ma,Pa=function(){return Be||typeof window<"u"&&(Be=window.gsap)&&Be.registerPlugin&&Be},Da=1,hr=[],W=[],xt=[],Pr=Date.now,In=function(e,t){return t},mi=function(){var e=gr.core,t=e.bridge||{},n=e._scrollers,a=e._proxies;n.push.apply(n,W),a.push.apply(a,xt),W=n,xt=a,In=function(o,s){return t[o](s)}},Ht=function(e,t){return~xt.indexOf(e)&&xt[xt.indexOf(e)+1][t]},Dr=function(e){return!!~La.indexOf(e)},Xe=function(e,t,n,a,i){return e.addEventListener(t,n,{passive:a!==!1,capture:!!i})},Ve=function(e,t,n,a){return e.removeEventListener(t,n,!!a)},Wr="scrollLeft",qr="scrollTop",Ln=function(){return It&&It.isPressed||W.cache++},fn=function(e,t){var n=function a(i){if(i||i===0){Da&&et.history.scrollRestoration!=="manual"&&(et.history.scrollRestoration="manual");var o=It&&It.isPressed;i=a.v=Math.round(i)||(It&&It.iOS?1:0),e(i),a.cacheID=W.cache,o&&In("ss",i)}else(t||W.cache!==a.cacheID||In("ref"))&&(a.cacheID=W.cache,a.v=e());return a.v+a.offset};return n.offset=0,e&&n},Qe={s:Wr,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:fn(function(r){return arguments.length?et.scrollTo(r,Ie.sc()):et.pageXOffset||Bt[Wr]||jt[Wr]||fr[Wr]||0})},Ie={s:qr,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Qe,sc:fn(function(r){return arguments.length?et.scrollTo(Qe.sc(),r):et.pageYOffset||Bt[qr]||jt[qr]||fr[qr]||0})},Ze=function(e,t){return(t&&t._ctx&&t._ctx.selector||Be.utils.toArray)(e)[0]||(typeof e=="string"&&Be.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},yi=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},Nt=function(e,t){var n=t.s,a=t.sc;Dr(e)&&(e=Bt.scrollingElement||jt);var i=W.indexOf(e),o=a===Ie.sc?1:2;!~i&&(i=W.push(e)-1),W[i+o]||Xe(e,"scroll",Ln);var s=W[i+o],f=s||(W[i+o]=fn(Ht(e,n),!0)||(Dr(e)?a:fn(function(g){return arguments.length?e[n]=g:e[n]})));return f.target=e,s||(f.smooth=Be.getProperty(e,"scrollBehavior")==="smooth"),f},Mn=function(e,t,n){var a=e,i=e,o=Pr(),s=o,f=t||50,g=Math.max(500,f*3),u=function(c,p){var k=Pr();p||k-o>f?(i=a,a=c,s=o,o=k):n?a+=c:a=i+(c-i)/(k-s)*(o-s)},w=function(){i=a=n?0:a,s=o=0},b=function(c){var p=s,k=i,A=Pr();return(c||c===0)&&c!==a&&u(c),o===s||A-s>g?0:(a+(n?k:-k))/((n?A:o)-p)*1e3};return{update:u,reset:w,getVelocity:b}},Er=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},Zn=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},Ra=function(){gr=Be.core.globals().ScrollTrigger,gr&&gr.core&&mi()},Oa=function(e){return Be=e||Pa(),!ln&&Be&&typeof document<"u"&&document.body&&(et=window,Bt=document,jt=Bt.documentElement,fr=Bt.body,La=[et,Bt,jt,fr],Be.utils.clamp,Ma=Be.core.context||function(){},qt="onpointerenter"in fr?"pointer":"mouse",Ia=Se.isTouch=et.matchMedia&&et.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in et||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,mt=Se.eventTypes=("ontouchstart"in jt?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in jt?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Da=0},500),ln=1),gr||Ra(),ln};Qe.op=Ie;W.cache=0;var Se=(function(){function r(t){this.init(t)}var e=r.prototype;return e.init=function(n){ln||Oa(Be)||console.warn("Please gsap.registerPlugin(Observer)"),gr||Ra();var a=n.tolerance,i=n.dragMinimum,o=n.type,s=n.target,f=n.lineHeight,g=n.debounce,u=n.preventDefault,w=n.onStop,b=n.onStopDelay,d=n.ignore,c=n.wheelSpeed,p=n.event,k=n.onDragStart,A=n.onDragEnd,T=n.onDrag,m=n.onPress,x=n.onRelease,$=n.onRight,S=n.onLeft,v=n.onUp,M=n.onDown,N=n.onChangeX,C=n.onChangeY,J=n.onChange,P=n.onToggleX,be=n.onToggleY,ae=n.onHover,ie=n.onHoverEnd,H=n.onMove,U=n.ignoreCheck,te=n.isNormalizer,re=n.onGestureStart,l=n.onGestureEnd,oe=n.onWheel,ce=n.onEnable,pe=n.onDisable,de=n.onClick,Je=n.scrollSpeed,Ee=n.capture,E=n.allowClicks,z=n.lockAxis,K=n.onLockAxis;this.target=s=Ze(s)||jt,this.vars=n,d&&(d=Be.utils.toArray(d)),a=a||1e-9,i=i||0,c=c||1,Je=Je||1,o=o||"wheel,touch,pointer",g=g!==!1,f||(f=parseFloat(et.getComputedStyle(fr).lineHeight)||22);var _e,q,le,G,he,Ke,tt,h=this,rt=0,Ct=0,Mt=n.passive||!u&&n.passive!==!1,ge=Nt(s,Qe),Et=Nt(s,Ie),Pt=ge(),zt=Et(),Le=~o.indexOf("touch")&&!~o.indexOf("pointer")&&mt[0]==="pointerdown",Dt=Dr(s),ve=s.ownerDocument||Bt,ut=[0,0,0],st=[0,0,0],_t=0,Sr=function(){return _t=Pr()},we=function(R,Z){return(h.event=R)&&d&&yi(R.target,d)||Z&&Le&&R.pointerType!=="touch"||U&&U(R,Z)},Gr=function(){h._vx.reset(),h._vy.reset(),q.pause(),w&&w(h)},At=function(){var R=h.deltaX=Zn(ut),Z=h.deltaY=Zn(st),_=Math.abs(R)>=a,O=Math.abs(Z)>=a;J&&(_||O)&&J(h,R,Z,ut,st),_&&($&&h.deltaX>0&&$(h),S&&h.deltaX<0&&S(h),N&&N(h),P&&h.deltaX<0!=rt<0&&P(h),rt=h.deltaX,ut[0]=ut[1]=ut[2]=0),O&&(M&&h.deltaY>0&&M(h),v&&h.deltaY<0&&v(h),C&&C(h),be&&h.deltaY<0!=Ct<0&&be(h),Ct=h.deltaY,st[0]=st[1]=st[2]=0),(G||le)&&(H&&H(h),le&&(k&&le===1&&k(h),T&&T(h),le=0),G=!1),Ke&&!(Ke=!1)&&K&&K(h),he&&(oe(h),he=!1),_e=0},ir=function(R,Z,_){ut[_]+=R,st[_]+=Z,h._vx.update(R),h._vy.update(Z),g?_e||(_e=requestAnimationFrame(At)):At()},or=function(R,Z){z&&!tt&&(h.axis=tt=Math.abs(R)>Math.abs(Z)?"x":"y",Ke=!0),tt!=="y"&&(ut[2]+=R,h._vx.update(R,!0)),tt!=="x"&&(st[2]+=Z,h._vy.update(Z,!0)),g?_e||(_e=requestAnimationFrame(At)):At()},Rt=function(R){if(!we(R,1)){R=Er(R,u);var Z=R.clientX,_=R.clientY,O=Z-h.x,D=_-h.y,F=h.isDragging;h.x=Z,h.y=_,(F||(O||D)&&(Math.abs(h.startX-Z)>=i||Math.abs(h.startY-_)>=i))&&(le||(le=F?2:1),F||(h.isDragging=!0),or(O,D))}},Gt=h.onPress=function(B){we(B,1)||B&&B.button||(h.axis=tt=null,q.pause(),h.isPressed=!0,B=Er(B),rt=Ct=0,h.startX=h.x=B.clientX,h.startY=h.y=B.clientY,h._vx.reset(),h._vy.reset(),Xe(te?s:ve,mt[1],Rt,Mt,!0),h.deltaX=h.deltaY=0,m&&m(h))},Y=h.onRelease=function(B){if(!we(B,1)){Ve(te?s:ve,mt[1],Rt,!0);var R=!isNaN(h.y-h.startY),Z=h.isDragging,_=Z&&(Math.abs(h.x-h.startX)>3||Math.abs(h.y-h.startY)>3),O=Er(B);!_&&R&&(h._vx.reset(),h._vy.reset(),u&&E&&Be.delayedCall(.08,function(){if(Pr()-_t>300&&!B.defaultPrevented){if(B.target.click)B.target.click();else if(ve.createEvent){var D=ve.createEvent("MouseEvents");D.initMouseEvent("click",!0,!0,et,1,O.screenX,O.screenY,O.clientX,O.clientY,!1,!1,!1,!1,0,null),B.target.dispatchEvent(D)}}})),h.isDragging=h.isGesturing=h.isPressed=!1,w&&Z&&!te&&q.restart(!0),le&&At(),A&&Z&&A(h),x&&x(h,_)}},Vt=function(R){return R.touches&&R.touches.length>1&&(h.isGesturing=!0)&&re(R,h.isDragging)},pt=function(){return(h.isGesturing=!1)||l(h)},ht=function(R){if(!we(R)){var Z=ge(),_=Et();ir((Z-Pt)*Je,(_-zt)*Je,1),Pt=Z,zt=_,w&&q.restart(!0)}},ft=function(R){if(!we(R)){R=Er(R,u),oe&&(he=!0);var Z=(R.deltaMode===1?f:R.deltaMode===2?et.innerHeight:1)*c;ir(R.deltaX*Z,R.deltaY*Z,0),w&&!te&&q.restart(!0)}},Xt=function(R){if(!we(R)){var Z=R.clientX,_=R.clientY,O=Z-h.x,D=_-h.y;h.x=Z,h.y=_,G=!0,w&&q.restart(!0),(O||D)&&or(O,D)}},sr=function(R){h.event=R,ae(h)},Tt=function(R){h.event=R,ie(h)},wr=function(R){return we(R)||Er(R,u)&&de(h)};q=h._dc=Be.delayedCall(b||.25,Gr).pause(),h.deltaX=h.deltaY=0,h._vx=Mn(0,50,!0),h._vy=Mn(0,50,!0),h.scrollX=ge,h.scrollY=Et,h.isDragging=h.isGesturing=h.isPressed=!1,Ma(this),h.enable=function(B){return h.isEnabled||(Xe(Dt?ve:s,"scroll",Ln),o.indexOf("scroll")>=0&&Xe(Dt?ve:s,"scroll",ht,Mt,Ee),o.indexOf("wheel")>=0&&Xe(s,"wheel",ft,Mt,Ee),(o.indexOf("touch")>=0&&Ia||o.indexOf("pointer")>=0)&&(Xe(s,mt[0],Gt,Mt,Ee),Xe(ve,mt[2],Y),Xe(ve,mt[3],Y),E&&Xe(s,"click",Sr,!0,!0),de&&Xe(s,"click",wr),re&&Xe(ve,"gesturestart",Vt),l&&Xe(ve,"gestureend",pt),ae&&Xe(s,qt+"enter",sr),ie&&Xe(s,qt+"leave",Tt),H&&Xe(s,qt+"move",Xt)),h.isEnabled=!0,h.isDragging=h.isGesturing=h.isPressed=G=le=!1,h._vx.reset(),h._vy.reset(),Pt=ge(),zt=Et(),B&&B.type&&Gt(B),ce&&ce(h)),h},h.disable=function(){h.isEnabled&&(hr.filter(function(B){return B!==h&&Dr(B.target)}).length||Ve(Dt?ve:s,"scroll",Ln),h.isPressed&&(h._vx.reset(),h._vy.reset(),Ve(te?s:ve,mt[1],Rt,!0)),Ve(Dt?ve:s,"scroll",ht,Ee),Ve(s,"wheel",ft,Ee),Ve(s,mt[0],Gt,Ee),Ve(ve,mt[2],Y),Ve(ve,mt[3],Y),Ve(s,"click",Sr,!0),Ve(s,"click",wr),Ve(ve,"gesturestart",Vt),Ve(ve,"gestureend",pt),Ve(s,qt+"enter",sr),Ve(s,qt+"leave",Tt),Ve(s,qt+"move",Xt),h.isEnabled=h.isPressed=h.isDragging=!1,pe&&pe(h))},h.kill=h.revert=function(){h.disable();var B=hr.indexOf(h);B>=0&&hr.splice(B,1),It===h&&(It=0)},hr.push(h),te&&Dr(s)&&(It=h),h.enable(p)},gi(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();Se.version="3.15.1";Se.create=function(r){return new Se(r)};Se.register=Oa;Se.getAll=function(){return hr.slice()};Se.getById=function(r){return hr.filter(function(e){return e.vars.id===r})[0]};Pa()&&Be.registerPlugin(Se);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var I,ur,X,ne,ot,ee,Hn,gn,Ur,Rr,Ar,Yr,Ne,kn,Pn,qe,ea,ta,pr,Fa,xn,Ba,We,Dn,ja,Ha,Ft,Rn,Un,mr,Nn,Ut,On,Cn,Qr=1,ze=Date.now,En=ze(),dt=0,Tr=0,ra=function(e,t,n){var a=it(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=a,a?e.substr(6,e.length-7):e},na=function(e,t){return t&&(!it(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},bi=function r(){return Tr&&requestAnimationFrame(r)},aa=function(){return kn=1},ia=function(){return kn=0},St=function(e){return e},$r=function(e){return Math.round(e*1e5)/1e5||0},Ua=function(){return typeof window<"u"},Na=function(){return I||Ua()&&(I=window.gsap)&&I.registerPlugin&&I},rr=function(e){return!!~Hn.indexOf(e)},za=function(e){return(e==="Height"?Nn:X["inner"+e])||ot["client"+e]||ee["client"+e]},Ga=function(e){return Ht(e,"getBoundingClientRect")||(rr(e)?function(){return hn.width=X.innerWidth,hn.height=Nn,hn}:function(){return $t(e)})},vi=function(e,t,n){var a=n.d,i=n.d2,o=n.a;return(o=Ht(e,"getBoundingClientRect"))?function(){return o()[a]}:function(){return(t?za(i):e["client"+i])||0}},ki=function(e,t){return!t||~xt.indexOf(e)?Ga(e):function(){return hn}},wt=function(e,t){var n=t.s,a=t.d2,i=t.d,o=t.a;return Math.max(0,(n="scroll"+a)&&(o=Ht(e,n))?o()-Ga(e)()[i]:rr(e)?(ot[n]||ee[n])-za(a):e[n]-e["offset"+a])},Jr=function(e,t){for(var n=0;n<pr.length;n+=3)(!t||~t.indexOf(pr[n+1]))&&e(pr[n],pr[n+1],pr[n+2])},it=function(e){return typeof e=="string"},Ge=function(e){return typeof e=="function"},Ir=function(e){return typeof e=="number"},Yt=function(e){return typeof e=="object"},_r=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},lr=function(e,t,n){if(e.enabled){var a=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);a&&a.totalTime&&(e.callbackAnimation=a)}},cr=Math.abs,Va="left",Xa="top",zn="right",Gn="bottom",Zt="width",er="height",Or="Right",Fr="Left",Br="Top",jr="Bottom",xe="padding",lt="margin",kr="Width",Vn="Height",Te="px",ct=function(e){return X.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},Si=function(e){var t=ct(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},oa=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},$t=function(e,t){var n=t&&ct(e)[Pn]!=="matrix(1, 0, 0, 1, 0, 0)"&&I.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),a=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),a},mn=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},Wa=function(e){var t=[],n=e.labels,a=e.duration(),i;for(i in n)t.push(n[i]/a);return t},wi=function(e){return function(t){return I.utils.snap(Wa(e),t)}},Xn=function(e){var t=I.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(a,i){return a-i});return n?function(a,i,o){o===void 0&&(o=.001);var s;if(!i)return t(a);if(i>0){for(a-=o,s=0;s<n.length;s++)if(n[s]>=a)return n[s];return n[s-1]}else for(s=n.length,a+=o;s--;)if(n[s]<=a)return n[s];return n[0]}:function(a,i,o){o===void 0&&(o=.001);var s=t(a);return!i||Math.abs(s-a)<o||s-a<0==i<0?s:t(i<0?a-e:a+e)}},xi=function(e){return function(t,n){return Xn(Wa(e))(t,n.direction)}},Kr=function(e,t,n,a){return n.split(",").forEach(function(i){return e(t,i,a)})},De=function(e,t,n,a,i){return e.addEventListener(t,n,{passive:!a,capture:!!i})},Pe=function(e,t,n,a){return e.removeEventListener(t,n,!!a)},Zr=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},sa={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},en={toggleActions:"play",anticipatePin:0},yn={top:0,left:0,center:.5,bottom:1,right:1},cn=function(e,t){if(it(e)){var n=e.indexOf("="),a=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(a*=t/100),e=e.substr(0,n-1)),e=a+(e in yn?yn[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},tn=function(e,t,n,a,i,o,s,f){var g=i.startColor,u=i.endColor,w=i.fontSize,b=i.indent,d=i.fontWeight,c=ne.createElement("div"),p=rr(n)||Ht(n,"pinType")==="fixed",k=e.indexOf("scroller")!==-1,A=p?ee:n.tagName==="IFRAME"?n.contentDocument.body:n,T=e.indexOf("start")!==-1,m=T?g:u,x="border-color:"+m+";font-size:"+w+";color:"+m+";font-weight:"+d+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return x+="position:"+((k||f)&&p?"fixed;":"absolute;"),(k||f||!p)&&(x+=(a===Ie?zn:Gn)+":"+(o+parseFloat(b))+"px;"),s&&(x+="box-sizing:border-box;text-align:left;width:"+s.offsetWidth+"px;"),c._isStart=T,c.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),c.style.cssText=x,c.innerText=t||t===0?e+"-"+t:e,A.children[0]?A.insertBefore(c,A.children[0]):A.appendChild(c),c._offset=c["offset"+a.op.d2],dn(c,0,a,T),c},dn=function(e,t,n,a){var i={display:"block"},o=n[a?"os2":"p2"],s=n[a?"p2":"os2"];e._isFlipped=a,i[n.a+"Percent"]=a?-100:0,i[n.a]=a?"1px":0,i["border"+o+kr]=1,i["border"+s+kr]=0,i[n.p]=t+"px",I.set(e,i)},V=[],Fn={},Nr,la=function(){return ze()-dt>34&&(Nr||(Nr=requestAnimationFrame(Lt)))},dr=function(){(!We||!We.isPressed||We.startX>ee.clientWidth)&&(W.cache++,We?Nr||(Nr=requestAnimationFrame(Lt)):Lt(),dt||ar("scrollStart"),dt=ze())},_n=function(){Ha=X.innerWidth,ja=X.innerHeight},Lr=function(e){W.cache++,(e===!0||!Ne&&!Ba&&!ne.fullscreenElement&&!ne.webkitFullscreenElement&&(!Dn||Ha!==X.innerWidth||Math.abs(X.innerHeight-ja)>X.innerHeight*.25))&&gn.restart(!0)},nr={},Ci=[],qa=function r(){return Pe(j,"scrollEnd",r)||Kt(!0)},ar=function(e){return nr[e]&&nr[e].map(function(t){return t()})||Ci},at=[],Ya=function(e){for(var t=0;t<at.length;t+=5)(!e||at[t+4]&&at[t+4].query===e)&&(at[t].style.cssText=at[t+1],at[t].getBBox&&at[t].setAttribute("transform",at[t+2]||""),at[t+3].uncache=1)},Qa=function(){W.cache++,W.forEach(function(e){return Ge(e)&&(e.rec=e())})},Wn=function(e,t){var n;for(qe=0;qe<V.length;qe++)n=V[qe],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));Ut=!0,t&&Ya(t),t||ar("revert")},Ja=function(e,t){W.cache++,(t||!Ye)&&W.forEach(function(n){return Ge(n)&&n.cacheID++&&(n.rec=0)}),it(e)&&(Un=e,X.history.scrollRestoration!==e&&(X.history.scrollRestoration=e))},Ye,tr=0,ca,Ei=function(){if(ca!==tr){var e=ca=tr;requestAnimationFrame(function(){return e===tr&&Kt(!0)})}},Ka=function(){ee.appendChild(mr),Nn=!We&&mr.offsetHeight||X.innerHeight,ee.removeChild(mr)},da=function(e){return Ur(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},Kt=function(e,t){if(ot=ne.documentElement,ee=ne.body,Hn=[X,ne,ot,ee],dt&&!e&&!Ut){De(j,"scrollEnd",qa);return}Ka(),Ye=j.isRefreshing=!0,Ut||Qa();var n=ar("refreshInit");Fa&&j.sort(),t||Wn(),W.forEach(function(a){Ge(a)&&(a.smooth&&(a.target.style.scrollBehavior="auto"),a(0))}),V.slice(0).forEach(function(a){return a.refresh()}),Ut=!1,V.forEach(function(a){if(a._subPinOffset&&a.pin){var i=a.vars.horizontal?"offsetWidth":"offsetHeight",o=a.pin[i];a.revert(!0,1),a.adjustPinSpacing(a.pin[i]-o),a.refresh()}}),On=1,da(!0),V.forEach(function(a){var i=wt(a.scroller,a._dir),o=a.vars.end==="max"||a._endClamp&&a.end>i,s=a._startClamp&&a.start>=i;(o||s)&&a.setPositions(s?i-1:a.start,o?Math.max(s?i:a.start+1,i):a.end,!0)}),da(!1),On=0,n.forEach(function(a){return a&&a.render&&a.render(-1)}),W.forEach(function(a){Ge(a)&&(a.smooth&&requestAnimationFrame(function(){return a.target.style.scrollBehavior="smooth"}),a.rec&&a(a.rec))}),Ja(Un,1),gn.pause(),tr++,Ye=2,Lt(2),V.forEach(function(a){return Ge(a.vars.onRefresh)&&a.vars.onRefresh(a)}),Ye=j.isRefreshing=!1,ar("refresh")},Bn=0,un=1,Hr,Lt=function(e){if(e===2||!Ye&&!Ut){j.isUpdating=!0,Hr&&Hr.update(0);var t=V.length,n=ze(),a=n-En>=50,i=t&&V[0].scroll();if(un=Bn>i?-1:1,Ye||(Bn=i),a&&(dt&&!kn&&n-dt>200&&(dt=0,ar("scrollEnd")),Ar=En,En=n),un<0){for(qe=t;qe-- >0;)V[qe]&&V[qe].update(0,a);un=1}else for(qe=0;qe<t;qe++)V[qe]&&V[qe].update(0,a);j.isUpdating=!1}Nr=0},jn=[Va,Xa,Gn,zn,lt+jr,lt+Or,lt+Br,lt+Fr,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],pn=jn.concat([Zt,er,"boxSizing","max"+kr,"max"+Vn,"position",lt,xe,xe+Br,xe+Or,xe+jr,xe+Fr]),_i=function(e,t,n){yr(n);var a=e._gsap;if(a.spacerIsNative)yr(a.spacerState);else if(e._gsap.swappedIn){var i=t.parentNode;i&&(i.insertBefore(e,t),i.removeChild(t))}e._gsap.swappedIn=!1},An=function(e,t,n,a){if(!e._gsap.swappedIn){for(var i=jn.length,o=t.style,s=e.style,f;i--;)f=jn[i],o[f]=n[f];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),s[Gn]=s[zn]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[Zt]=mn(e,Qe)+Te,o[er]=mn(e,Ie)+Te,o[xe]=s[lt]=s[Xa]=s[Va]="0",yr(a),s[Zt]=s["max"+kr]=n[Zt],s[er]=s["max"+Vn]=n[er],s[xe]=n[xe],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},Ai=/([A-Z])/g,yr=function(e){if(e){var t=e.t.style,n=e.length,a=0,i,o;for((e.t._gsap||I.core.getCache(e.t)).uncache=1;a<n;a+=2)o=e[a+1],i=e[a],o?t[i]=o:t[i]&&t.removeProperty(i.replace(Ai,"-$1").toLowerCase())}},rn=function(e){for(var t=pn.length,n=e.style,a=[],i=0;i<t;i++)a.push(pn[i],n[pn[i]]);return a.t=e,a},Ti=function(e,t,n){for(var a=[],i=e.length,o=n?8:0,s;o<i;o+=2)s=e[o],a.push(s,s in t?t[s]:e[o+1]);return a.t=e.t,a},hn={left:0,top:0},ua=function(e,t,n,a,i,o,s,f,g,u,w,b,d,c){Ge(e)&&(e=e(f)),it(e)&&e.substr(0,3)==="max"&&(e=b+(e.charAt(4)==="="?cn("0"+e.substr(3),n):0));var p=d?d.time():0,k,A,T;if(d&&d.seek(0),isNaN(e)||(e=+e),Ir(e))d&&(e=I.utils.mapRange(d.scrollTrigger.start,d.scrollTrigger.end,0,b,e)),s&&dn(s,n,a,!0);else{Ge(t)&&(t=t(f));var m=(e||"0").split(" "),x,$,S,v;T=Ze(t,f)||ee,x=$t(T)||{},(!x||!x.left&&!x.top)&&ct(T).display==="none"&&(v=T.style.display,T.style.display="block",x=$t(T),v?T.style.display=v:T.style.removeProperty("display")),$=cn(m[0],x[a.d]),S=cn(m[1]||"0",n),e=x[a.p]-g[a.p]-u+$+i-S,s&&dn(s,S,a,n-S<20||s._isStart&&S>20),n-=n-S}if(c&&(f[c]=e||-.001,e<0&&(e=0)),o){var M=e+n,N=o._isStart;k="scroll"+a.d2,dn(o,M,a,N&&M>20||!N&&(w?Math.max(ee[k],ot[k]):o.parentNode[k])<=M+1),w&&(g=$t(s),w&&(o.style[a.op.p]=g[a.op.p]-a.op.m-o._offset+Te))}return d&&T&&(k=$t(T),d.seek(b),A=$t(T),d._caScrollDist=k[a.p]-A[a.p],e=e/d._caScrollDist*b),d&&d.seek(p),d?e:Math.round(e)},$i=/(webkit|moz|length|cssText|inset)/i,pa=function(e,t,n,a){if(e.parentNode!==t){var i=e.style,o,s;if(t===ee){e._stOrig=i.cssText,s=ct(e);for(o in s)!+o&&!$i.test(o)&&s[o]&&typeof i[o]=="string"&&o!=="0"&&(i[o]=s[o]);i.top=n,i.left=a}else i.cssText=e._stOrig;I.core.getCache(e).uncache=1,t.appendChild(e)}},Za=function(e,t,n){var a=t,i=a;return function(o){var s=Math.round(e());return s!==a&&s!==i&&Math.abs(s-a)>3&&Math.abs(s-i)>3&&(o=s,n&&n()),i=a,a=Math.round(o),a}},nn=function(e,t,n){var a={};a[t.p]="+="+n,I.set(e,a)},ha=function(e,t){var n=Nt(e,t),a="_scroll"+t.p2,i=function o(s,f,g,u,w){var b=o.tween,d=f.onComplete,c={};g=g||n();var p=Za(n,g,function(){b.kill(),o.tween=0});return w=u&&w||0,u=u||s-g,b&&b.kill(),f[a]=s,f.inherit=!1,f.modifiers=c,c[a]=function(){return p(g+u*b.ratio+w*b.ratio*b.ratio)},f.onUpdate=function(){W.cache++,o.tween&&Lt()},f.onComplete=function(){o.tween=0,d&&d.call(b)},b=o.tween=I.to(e,f),b};return e[a]=n,n.wheelHandler=function(){return i.tween&&i.tween.kill()&&(i.tween=0)},De(e,"wheel",n.wheelHandler),j.isTouch&&De(e,"touchmove",n.wheelHandler),i},j=(function(){function r(t,n){ur||r.register(I)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Rn(this),this.init(t,n)}var e=r.prototype;return e.init=function(n,a){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Tr){this.update=this.refresh=this.kill=St;return}n=oa(it(n)||Ir(n)||n.nodeType?{trigger:n}:n,en);var i=n,o=i.onUpdate,s=i.toggleClass,f=i.id,g=i.onToggle,u=i.onRefresh,w=i.scrub,b=i.trigger,d=i.pin,c=i.pinSpacing,p=i.invalidateOnRefresh,k=i.anticipatePin,A=i.onScrubComplete,T=i.onSnapComplete,m=i.once,x=i.snap,$=i.pinReparent,S=i.pinSpacer,v=i.containerAnimation,M=i.fastScrollEnd,N=i.preventOverlaps,C=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Qe:Ie,J=!w&&w!==0,P=Ze(n.scroller||X),be=I.core.getCache(P),ae=rr(P),ie=("pinType"in n?n.pinType:Ht(P,"pinType")||ae&&"fixed")==="fixed",H=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],U=J&&n.toggleActions.split(" "),te="markers"in n?n.markers:en.markers,re=ae?0:parseFloat(ct(P)["border"+C.p2+kr])||0,l=this,oe=n.onRefreshInit&&function(){return n.onRefreshInit(l)},ce=vi(P,ae,C),pe=ki(P,ae),de=0,Je=0,Ee=0,E=Nt(P,C),z,K,_e,q,le,G,he,Ke,tt,h,rt,Ct,Mt,ge,Et,Pt,zt,Le,Dt,ve,ut,st,_t,Sr,we,Gr,At,ir,or,Rt,Gt,Y,Vt,pt,ht,ft,Xt,sr,Tt;if(l._startClamp=l._endClamp=!1,l._dir=C,k*=45,l.scroller=P,l.scroll=v?v.time.bind(v):E,q=E(),Ut&&E.rec==null&&(E.rec=q),l.vars=n,a=a||n.animation,"refreshPriority"in n&&(Fa=1,n.refreshPriority===-9999&&(Hr=l)),be.tweenScroll=be.tweenScroll||{top:ha(P,Ie),left:ha(P,Qe)},l.tweenTo=z=be.tweenScroll[C.p],l.scrubDuration=function(_){Vt=Ir(_)&&_,Vt?Y?Y.duration(_):Y=I.to(a,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:Vt,paused:!0,onComplete:function(){return A&&A(l)}}):(Y&&Y.progress(1).kill(),Y=0)},a&&(a.vars.lazy=!1,a._initted&&!l.isReverted||a.vars.immediateRender!==!1&&n.immediateRender!==!1&&a.duration()&&a.render(0,!0,!0),l.animation=a.pause(),a.scrollTrigger=l,l.scrubDuration(w),Rt=0,f||(f=a.vars.id)),x&&((!Yt(x)||x.push)&&(x={snapTo:x}),"scrollBehavior"in ee.style&&I.set(ae?[ee,ot]:P,{scrollBehavior:"auto"}),W.forEach(function(_){return Ge(_)&&_.target===(ae?ne.scrollingElement||ot:P)&&(_.smooth=!1)}),_e=Ge(x.snapTo)?x.snapTo:x.snapTo==="labels"?wi(a):x.snapTo==="labelsDirectional"?xi(a):x.directional!==!1?function(_,O){return Xn(x.snapTo)(_,ze()-Je<500?0:O.direction)}:I.utils.snap(x.snapTo),pt=x.duration||{min:.1,max:2},pt=Yt(pt)?Rr(pt.min,pt.max):Rr(pt,pt),ht=I.delayedCall(x.delay||Vt/2||.1,function(){var _=E(),O=ze()-Je<500,D=z.tween;if((O||Math.abs(l.getVelocity())<10)&&!D&&!kn&&de!==_){var F=(_-G)/ge,Me=a&&!J?a.totalProgress():F,Q=O?0:(Me-Gt)/(ze()-Ar)*1e3||0,ke=I.utils.clamp(-F,1-F,cr(Q/2)*Q/.185),je=F+(x.inertia===!1?0:ke),me,ue,se=x,gt=se.onStart,fe=se.onInterrupt,nt=se.onComplete;if(me=_e(je,l),Ir(me)||(me=je),ue=Math.max(0,Math.round(G+me*ge)),_<=he&&_>=G&&ue!==_){if(D&&!D._initted&&D.data<=cr(ue-_))return;x.inertia===!1&&(ke=me-F),z(ue,{duration:pt(cr(Math.max(cr(je-Me),cr(me-Me))*.185/Q/.05||0)),ease:x.ease||"power3",data:cr(ue-_),onInterrupt:function(){return ht.restart(!0)&&fe&&lr(l,fe)},onComplete:function(){l.update(),de=E(),a&&!J&&(Y?Y.resetTo("totalProgress",me,a._tTime/a._tDur):a.progress(me)),Rt=Gt=a&&!J?a.totalProgress():l.progress,T&&T(l),nt&&lr(l,nt)}},_,ke*ge,ue-_-ke*ge),gt&&lr(l,gt,z.tween)}}else l.isActive&&de!==_&&ht.restart(!0)}).pause()),f&&(Fn[f]=l),b=l.trigger=Ze(b||d!==!0&&d),Tt=b&&b._gsap&&b._gsap.stRevert,Tt&&(Tt=Tt(l)),d=d===!0?b:Ze(d),it(s)&&(s={targets:b,className:s}),d&&(c===!1||c===lt||(c=!c&&d.parentNode&&d.parentNode.style&&ct(d.parentNode).display==="flex"?!1:xe),l.pin=d,K=I.core.getCache(d),K.spacer?Et=K.pinState:(S&&(S=Ze(S),S&&!S.nodeType&&(S=S.current||S.nativeElement),K.spacerIsNative=!!S,S&&(K.spacerState=rn(S))),K.spacer=Le=S||ne.createElement("div"),Le.classList.add("pin-spacer"),f&&Le.classList.add("pin-spacer-"+f),K.pinState=Et=rn(d)),n.force3D!==!1&&I.set(d,{force3D:!0}),l.spacer=Le=K.spacer,or=ct(d),Sr=or[c+C.os2],ve=I.getProperty(d),ut=I.quickSetter(d,C.a,Te),An(d,Le,or),zt=rn(d)),te){Ct=Yt(te)?oa(te,sa):sa,h=tn("scroller-start",f,P,C,Ct,0),rt=tn("scroller-end",f,P,C,Ct,0,h),Dt=h["offset"+C.op.d2];var wr=Ze(Ht(P,"content")||P);Ke=this.markerStart=tn("start",f,wr,C,Ct,Dt,0,v),tt=this.markerEnd=tn("end",f,wr,C,Ct,Dt,0,v),v&&(sr=I.quickSetter([Ke,tt],C.a,Te)),!ie&&!(xt.length&&Ht(P,"fixedMarkers")===!0)&&(Si(ae?ee:P),I.set([h,rt],{force3D:!0}),Gr=I.quickSetter(h,C.a,Te),ir=I.quickSetter(rt,C.a,Te))}if(v){var B=v.vars.onUpdate,R=v.vars.onUpdateParams;v.eventCallback("onUpdate",function(){l.update(0,0,1),B&&B.apply(v,R||[])})}if(l.previous=function(){return V[V.indexOf(l)-1]},l.next=function(){return V[V.indexOf(l)+1]},l.revert=function(_,O){if(!O)return l.kill(!0);var D=_!==!1||!l.enabled,F=Ne;D!==l.isReverted&&(D&&(ft=Math.max(E(),l.scroll.rec||0),Ee=l.progress,Xt=a&&a.progress()),Ke&&[Ke,tt,h,rt].forEach(function(Me){return Me.style.display=D?"none":"block"}),D&&(Ne=l,l.update(D)),d&&(!$||!l.isActive)&&(D?_i(d,Le,Et):An(d,Le,ct(d),we)),D||l.update(D),Ne=F,l.isReverted=D)},l.refresh=function(_,O,D,F){if(!((Ne||!l.enabled)&&!O)){if(d&&_&&dt){De(r,"scrollEnd",qa);return}!Ye&&oe&&oe(l),Ne=l,z.tween&&!D&&(z.tween.kill(),z.tween=0),Y&&Y.pause(),p&&a&&(a.revert({kill:!1}).invalidate(),a.getChildren?a.getChildren(!0,!0,!1).forEach(function(Ot){return Ot.vars.immediateRender&&Ot.render(0,!0,!0)}):a.vars.immediateRender&&a.render(0,!0,!0)),l.isReverted||l.revert(!0,!0),l._subPinOffset=!1;var Me=ce(),Q=pe(),ke=v?v.duration():wt(P,C),je=ge<=.01||!ge,me=0,ue=F||0,se=Yt(D)?D.end:n.end,gt=n.endTrigger||b,fe=Yt(D)?D.start:n.start||(n.start===0||!b?0:d?"0 0":"0 100%"),nt=l.pinnedContainer=n.pinnedContainer&&Ze(n.pinnedContainer,l),yt=b&&Math.max(0,V.indexOf(l))||0,Oe=yt,Fe,He,Wt,Vr,Ue,Ae,bt,wn,Jn,xr,vt,Cr,Xr;for(te&&Yt(D)&&(Cr=I.getProperty(h,C.p),Xr=I.getProperty(rt,C.p));Oe-- >0;)Ae=V[Oe],Ae.end||Ae.refresh(0,1)||(Ne=l),bt=Ae.pin,bt&&(bt===b||bt===d||bt===nt)&&!Ae.isReverted&&(xr||(xr=[]),xr.unshift(Ae),Ae.revert(!0,!0)),Ae!==V[Oe]&&(yt--,Oe--);for(Ge(fe)&&(fe=fe(l)),fe=ra(fe,"start",l),G=ua(fe,b,Me,C,E(),Ke,h,l,Q,re,ie,ke,v,l._startClamp&&"_startClamp")||(d?-.001:0),Ge(se)&&(se=se(l)),it(se)&&!se.indexOf("+=")&&(~se.indexOf(" ")?se=(it(fe)?fe.split(" ")[0]:"")+se:(me=cn(se.substr(2),Me),se=it(fe)?fe:(v?I.utils.mapRange(0,v.duration(),v.scrollTrigger.start,v.scrollTrigger.end,G):G)+me,gt=b)),se=ra(se,"end",l),he=Math.max(G,ua(se||(gt?"100% 0":ke),gt,Me,C,E()+me,tt,rt,l,Q,re,ie,ke,v,l._endClamp&&"_endClamp"))||-.001,me=0,Oe=yt;Oe--;)Ae=V[Oe]||{},bt=Ae.pin,bt&&Ae.start-Ae._pinPush<=G&&!v&&Ae.end>0&&(Fe=Ae.end-(l._startClamp?Math.max(0,Ae.start):Ae.start),(bt===b&&Ae.start-Ae._pinPush<G||bt===nt)&&isNaN(fe)&&(me+=Fe*(1-Ae.progress)),bt===d&&(ue+=Fe));if(G+=me,he+=me,l._startClamp&&(l._startClamp+=me),l._endClamp&&!Ye&&(l._endClamp=he||-.001,he=Math.min(he,wt(P,C))),ge=he-G||(G-=.01)&&.001,je&&(Ee=I.utils.clamp(0,1,I.utils.normalize(G,he,ft))),l._pinPush=ue,Ke&&me&&(Fe={},Fe[C.a]="+="+me,nt&&(Fe[C.p]="-="+E()),I.set([Ke,tt],Fe)),d&&!(On&&l.end>=wt(P,C)))Fe=ct(d),Vr=C===Ie,Wt=E(),st=parseFloat(ve(C.a))+ue,!ke&&he>1&&(vt=(ae?ne.scrollingElement||ot:P).style,vt={style:vt,value:vt["overflow"+C.a.toUpperCase()]},ae&&ct(ee)["overflow"+C.a.toUpperCase()]!=="scroll"&&(vt.style["overflow"+C.a.toUpperCase()]="scroll")),An(d,Le,Fe),zt=rn(d),He=$t(d,!0),wn=ie&&Nt(P,Vr?Qe:Ie)(),c?(we=[c+C.os2,ge+ue+Te],we.t=Le,Oe=c===xe?mn(d,C)+ge+ue:0,Oe&&(we.push(C.d,Oe+Te),Le.style.flexBasis!=="auto"&&(Le.style.flexBasis=Oe+Te)),yr(we),nt&&V.forEach(function(Ot){Ot.pin===nt&&Ot.vars.pinSpacing!==!1&&(Ot._subPinOffset=!0)}),ie&&E(ft)):(Oe=mn(d,C),Oe&&Le.style.flexBasis!=="auto"&&(Le.style.flexBasis=Oe+Te)),ie&&(Ue={top:He.top+(Vr?Wt-G:wn)+Te,left:He.left+(Vr?wn:Wt-G)+Te,boxSizing:"border-box",position:"fixed"},Ue[Zt]=Ue["max"+kr]=Math.ceil(He.width)+Te,Ue[er]=Ue["max"+Vn]=Math.ceil(He.height)+Te,Ue[lt]=Ue[lt+Br]=Ue[lt+Or]=Ue[lt+jr]=Ue[lt+Fr]="0",Ue[xe]=Fe[xe],Ue[xe+Br]=Fe[xe+Br],Ue[xe+Or]=Fe[xe+Or],Ue[xe+jr]=Fe[xe+jr],Ue[xe+Fr]=Fe[xe+Fr],Pt=Ti(Et,Ue,$),Ye&&E(0)),a?(Jn=a._initted,xn(1),a.render(a.duration(),!0,!0),_t=ve(C.a)-st+ge+ue,At=Math.abs(ge-_t)>1,ie&&At&&Pt.splice(Pt.length-2,2),a.render(0,!0,!0),Jn||a.invalidate(!0),a.parent||a.totalTime(a.totalTime()),xn(0)):_t=ge,vt&&(vt.value?vt.style["overflow"+C.a.toUpperCase()]=vt.value:vt.style.removeProperty("overflow-"+C.a));else if(b&&E()&&!v)for(He=b.parentNode;He&&He!==ee;)He._pinOffset&&(G-=He._pinOffset,he-=He._pinOffset),He=He.parentNode;xr&&xr.forEach(function(Ot){return Ot.revert(!1,!0)}),l.start=G,l.end=he,q=le=Ye?ft:E(),!v&&!Ye&&!Ut&&(q<ft&&E(ft),l.scroll.rec=0),l.revert(!1,!0),Je=ze(),ht&&(de=-1,ht.restart(!0)),Ne=0,a&&J&&(a._initted||Xt)&&a.progress()!==Xt&&a.progress(Xt||0,!0).render(a.time(),!0,!0),(je||Ee!==l.progress||v||p||a&&!a._initted)&&(a&&!J&&(a._initted||Ee||a.vars.immediateRender!==!1)&&a.totalProgress(v&&G<-.001&&!Ee?I.utils.normalize(G,he,0):Ee,!0),l.progress=je||(q-G)/ge===Ee?0:Ee),d&&c&&(Le._pinOffset=Math.round(l.progress*_t)),Y&&Y.invalidate(),isNaN(Cr)||(Cr-=I.getProperty(h,C.p),Xr-=I.getProperty(rt,C.p),nn(h,C,Cr),nn(Ke,C,Cr-(F||0)),nn(rt,C,Xr),nn(tt,C,Xr-(F||0))),je&&!Ye&&l.update(),u&&!Ye&&!Mt&&(Mt=!0,u(l),Mt=!1)}},l.getVelocity=function(){return(E()-le)/(ze()-Ar)*1e3||0},l.endAnimation=function(){_r(l.callbackAnimation),a&&(Y?Y.progress(1):a.paused()?J||_r(a,l.direction<0,1):_r(a,a.reversed()))},l.labelToScroll=function(_){return a&&a.labels&&(G||l.refresh()||G)+a.labels[_]/a.duration()*ge||0},l.getTrailing=function(_){var O=V.indexOf(l),D=l.direction>0?V.slice(0,O).reverse():V.slice(O+1);return(it(_)?D.filter(function(F){return F.vars.preventOverlaps===_}):D).filter(function(F){return l.direction>0?F.end<=G:F.start>=he})},l.update=function(_,O,D){if(!(v&&!D&&!_)){var F=Ye===!0?ft:l.scroll(),Me=_?0:(F-G)/ge,Q=Me<0?0:Me>1?1:Me||0,ke=l.progress,je,me,ue,se,gt,fe,nt,yt;if(O&&(le=q,q=v?E():F,x&&(Gt=Rt,Rt=a&&!J?a.totalProgress():Q)),k&&d&&!Ne&&!Qr&&dt&&(!Q&&G<F+(F-le)/(ze()-Ar)*k?Q=1e-4:Q===1&&he>F+(F-le)/(ze()-Ar)*k&&(Q=.9999)),Q!==ke&&l.enabled){if(je=l.isActive=!!Q&&Q<1,me=!!ke&&ke<1,fe=je!==me,gt=fe||!!Q!=!!ke,l.direction=Q>ke?1:-1,l.progress=Q,gt&&!Ne&&(ue=Q&&!ke?0:Q===1?1:ke===1?2:3,J&&(se=!fe&&U[ue+1]!=="none"&&U[ue+1]||U[ue],yt=a&&(se==="complete"||se==="reset"||se in a))),N&&(fe||yt)&&(yt||w||!a)&&(Ge(N)?N(l):l.getTrailing(N).forEach(function(Wt){return Wt.endAnimation()})),J||(Y&&!Ne&&!Qr?(Y._dp._time-Y._start!==Y._time&&Y.render(Y._dp._time-Y._start),Y.resetTo?Y.resetTo("totalProgress",Q,a._tTime/a._tDur):(Y.vars.totalProgress=Q,Y.invalidate().restart())):a&&a.totalProgress(Q,!!(Ne&&(Je||_)))),d){if(_&&c&&(Le.style[c+C.os2]=Sr),!ie)ut($r(st+_t*Q));else if(gt){if(nt=!_&&Q>ke&&he+1>F&&F+1>=wt(P,C),$)if(!_&&(je||nt)){var Oe=$t(d,!0),Fe=F-G;pa(d,ee,Oe.top+(C===Ie?Fe:0)+Te,Oe.left+(C===Ie?0:Fe)+Te)}else pa(d,Le);yr(je||nt?Pt:zt),At&&Q<1&&je||ut(st+(Q===1&&!nt?_t:0))}}x&&!z.tween&&!Ne&&!Qr&&ht.restart(!0),s&&(fe||m&&Q&&(Q<1||!Cn))&&Ur(s.targets).forEach(function(Wt){return Wt.classList[je||m?"add":"remove"](s.className)}),o&&!J&&!_&&o(l),gt&&!Ne?(J&&(yt&&(se==="complete"?a.pause().totalProgress(1):se==="reset"?a.restart(!0).pause():se==="restart"?a.restart(!0):a[se]()),o&&o(l)),(fe||!Cn)&&(g&&fe&&lr(l,g),H[ue]&&lr(l,H[ue]),m&&(Q===1?l.kill(!1,1):H[ue]=0),fe||(ue=Q===1?1:3,H[ue]&&lr(l,H[ue]))),M&&!je&&Math.abs(l.getVelocity())>(Ir(M)?M:2500)&&(_r(l.callbackAnimation),Y?Y.progress(1):_r(a,se==="reverse"?1:!Q,1))):J&&o&&!Ne&&o(l)}if(ir){var He=v?F/v.duration()*(v._caScrollDist||0):F;Gr(He+(h._isFlipped?1:0)),ir(He)}sr&&sr(-F/v.duration()*(v._caScrollDist||0))}},l.enable=function(_,O){l.enabled||(l.enabled=!0,De(P,"resize",Lr),ae||De(P,"scroll",dr),oe&&De(r,"refreshInit",oe),_!==!1&&(l.progress=Ee=0,q=le=de=E()),O!==!1&&l.refresh())},l.getTween=function(_){return _&&z?z.tween:Y},l.setPositions=function(_,O,D,F){if(v){var Me=v.scrollTrigger,Q=v.duration(),ke=Me.end-Me.start;_=Me.start+ke*_/Q,O=Me.start+ke*O/Q}l.refresh(!1,!1,{start:na(_,D&&!!l._startClamp),end:na(O,D&&!!l._endClamp)},F),l.update()},l.adjustPinSpacing=function(_){if(we&&_){var O=we.indexOf(C.d)+1;we[O]=parseFloat(we[O])+_+Te,we[1]=parseFloat(we[1])+_+Te,yr(we)}},l.disable=function(_,O){if(_!==!1&&l.revert(!0,!0),l.enabled&&(l.enabled=l.isActive=!1,O||Y&&Y.pause(),ft=0,K&&(K.uncache=1),oe&&Pe(r,"refreshInit",oe),ht&&(ht.pause(),z.tween&&z.tween.kill()&&(z.tween=0)),!ae)){for(var D=V.length;D--;)if(V[D].scroller===P&&V[D]!==l)return;Pe(P,"resize",Lr),ae||Pe(P,"scroll",dr)}},l.kill=function(_,O){l.disable(_,O),Y&&!O&&Y.kill(),f&&delete Fn[f];var D=V.indexOf(l);D>=0&&V.splice(D,1),D===qe&&un>0&&qe--,D=0,V.forEach(function(F){return F.scroller===l.scroller&&(D=1)}),D||Ye||Ut||(l.scroll.rec=0),a&&(a.scrollTrigger=null,_&&a.revert({kill:!1}),O||a.kill()),Ke&&[Ke,tt,h,rt].forEach(function(F){return F.parentNode&&F.parentNode.removeChild(F)}),Hr===l&&(Hr=0),d&&(K&&(K.uncache=1),D=0,V.forEach(function(F){return F.pin===d&&D++}),D||(K.spacer=0)),n.onKill&&n.onKill(l)},V.push(l),l.enable(!1,!1),Tt&&Tt(l),a&&a.add&&!ge){var Z=l.update;l.update=function(){l.update=Z,W.cache++,G||he||l.refresh()},I.delayedCall(.01,l.update),ge=.01,G=he=0}else l.refresh();d&&Ei()},r.register=function(n){return ur||(I=n||Na(),Ua()&&window.document&&r.enable(),ur=Tr),ur},r.defaults=function(n){if(n)for(var a in n)en[a]=n[a];return en},r.disable=function(n,a){Tr=0,V.forEach(function(o){return o[a?"kill":"disable"](n)}),Pe(X,"wheel",dr),Pe(ne,"scroll",dr),clearInterval(Yr),Pe(ne,"touchcancel",St),Pe(ee,"touchstart",St),Kr(Pe,ne,"pointerdown,touchstart,mousedown",aa),Kr(Pe,ne,"pointerup,touchend,mouseup",ia),gn.kill(),Jr(Pe);for(var i=0;i<W.length;i+=3)Zr(Pe,W[i],W[i+1]),Zr(Pe,W[i],W[i+2])},r.enable=function(){if(X=window,ne=document,ot=ne.documentElement,ee=ne.body,I){if(Ur=I.utils.toArray,Rr=I.utils.clamp,Rn=I.core.context||St,xn=I.core.suppressOverwrites||St,Un=X.history.scrollRestoration||"auto",Bn=X.pageYOffset||0,I.core.globals("ScrollTrigger",r),ee){Tr=1,mr=document.createElement("div"),mr.style.height="100vh",mr.style.position="absolute",Ka(),bi(),Se.register(I),r.isTouch=Se.isTouch,Ft=Se.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Dn=Se.isTouch===1,De(X,"wheel",dr),Hn=[X,ne,ot,ee],I.matchMedia?(r.matchMedia=function(u){var w=I.matchMedia(),b;for(b in u)w.add(b,u[b]);return w},I.addEventListener("matchMediaInit",function(){Qa(),Wn()}),I.addEventListener("matchMediaRevert",function(){return Ya()}),I.addEventListener("matchMedia",function(){Kt(0,1),ar("matchMedia")}),I.matchMedia().add("(orientation: portrait)",function(){return _n(),_n})):console.warn("Requires GSAP 3.11.0 or later"),_n(),De(ne,"scroll",dr);var n=ee.hasAttribute("style"),a=ee.style,i=a.borderTopStyle,o=I.core.Animation.prototype,s,f;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),a.borderTopStyle="solid",s=$t(ee),Ie.m=Math.round(s.top+Ie.sc())||0,Qe.m=Math.round(s.left+Qe.sc())||0,i?a.borderTopStyle=i:a.removeProperty("border-top-style"),n||(ee.setAttribute("style",""),ee.removeAttribute("style")),Yr=setInterval(la,250),I.delayedCall(.5,function(){return Qr=0}),De(ne,"touchcancel",St),De(ee,"touchstart",St),Kr(De,ne,"pointerdown,touchstart,mousedown",aa),Kr(De,ne,"pointerup,touchend,mouseup",ia),Pn=I.utils.checkPrefix("transform"),pn.push(Pn),ur=ze(),gn=I.delayedCall(.2,Kt).pause(),pr=[ne,"visibilitychange",function(){var u=X.innerWidth,w=X.innerHeight;ne.hidden?(ea=u,ta=w):(ea!==u||ta!==w)&&Lr()},ne,"DOMContentLoaded",Kt,X,"load",Kt,X,"resize",Lr],Jr(De),V.forEach(function(u){return u.enable(0,1)}),f=0;f<W.length;f+=3)Zr(Pe,W[f],W[f+1]),Zr(Pe,W[f],W[f+2])}else if(ne){var g=function u(){r.enable(),ne.removeEventListener("DOMContentLoaded",u)};ne.addEventListener("DOMContentLoaded",g)}}},r.config=function(n){"limitCallbacks"in n&&(Cn=!!n.limitCallbacks);var a=n.syncInterval;a&&clearInterval(Yr)||(Yr=a)&&setInterval(la,a),"ignoreMobileResize"in n&&(Dn=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Jr(Pe)||Jr(De,n.autoRefreshEvents||"none"),Ba=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,a){var i=Ze(n),o=W.indexOf(i),s=rr(i);~o&&W.splice(o,s?6:2),a&&(s?xt.unshift(X,a,ee,a,ot,a):xt.unshift(i,a))},r.clearMatchMedia=function(n){V.forEach(function(a){return a._ctx&&a._ctx.query===n&&a._ctx.kill(!0,!0)})},r.isInViewport=function(n,a,i){var o=(it(n)?Ze(n):n).getBoundingClientRect(),s=o[i?Zt:er]*a||0;return i?o.right-s>0&&o.left+s<X.innerWidth:o.bottom-s>0&&o.top+s<X.innerHeight},r.positionInViewport=function(n,a,i){it(n)&&(n=Ze(n));var o=n.getBoundingClientRect(),s=o[i?Zt:er],f=a==null?s/2:a in yn?yn[a]*s:~a.indexOf("%")?parseFloat(a)*s/100:parseFloat(a)||0;return i?(o.left+f)/X.innerWidth:(o.top+f)/X.innerHeight},r.killAll=function(n){if(V.slice(0).forEach(function(i){return i.vars.id!=="ScrollSmoother"&&i.kill()}),n!==!0){var a=nr.killAll||[];nr={},a.forEach(function(i){return i()})}},r})();j.version="3.15.1";j.saveStyles=function(r){return r?Ur(r).forEach(function(e){if(e&&e.style){var t=at.indexOf(e);t>=0&&at.splice(t,5),at.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),I.core.getCache(e),Rn())}}):at};j.revert=function(r,e){return Wn(!r,e)};j.create=function(r,e){return new j(r,e)};j.refresh=function(r){return r?Lr(!0):(ur||j.register())&&Kt(!0)};j.update=function(r){return++W.cache&&Lt(r===!0?2:0)};j.clearScrollMemory=Ja;j.maxScroll=function(r,e){return wt(r,e?Qe:Ie)};j.getScrollFunc=function(r,e){return Nt(Ze(r),e?Qe:Ie)};j.getById=function(r){return Fn[r]};j.getAll=function(){return V.filter(function(r){return r.vars.id!=="ScrollSmoother"})};j.isScrolling=function(){return!!dt};j.snapDirectional=Xn;j.addEventListener=function(r,e){var t=nr[r]||(nr[r]=[]);~t.indexOf(e)||t.push(e)};j.removeEventListener=function(r,e){var t=nr[r],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};j.batch=function(r,e){var t=[],n={},a=e.interval||.016,i=e.batchMax||1e9,o=function(g,u){var w=[],b=[],d=I.delayedCall(a,function(){u(w,b),w=[],b=[]}).pause();return function(c){w.length||d.restart(!0),w.push(c.trigger),b.push(c),i<=w.length&&d.progress(1)}},s;for(s in e)n[s]=s.substr(0,2)==="on"&&Ge(e[s])&&s!=="onRefreshInit"?o(s,e[s]):e[s];return Ge(i)&&(i=i(),De(j,"refresh",function(){return i=e.batchMax()})),Ur(r).forEach(function(f){var g={};for(s in n)g[s]=n[s];g.trigger=f,t.push(j.create(g))}),t};var fa=function(e,t,n,a){return t>a?e(a):t<0&&e(0),n>a?(a-t)/(n-t):n<0?t/(t-n):1},Tn=function r(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(Se.isTouch?" pinch-zoom":""):"none",e===ot&&r(ee,t)},an={auto:1,scroll:1},Ii=function(e){var t=e.event,n=e.target,a=e.axis,i=(t.changedTouches?t.changedTouches[0]:t).target,o=i._gsap||I.core.getCache(i),s=ze(),f;if(!o._isScrollT||s-o._isScrollT>2e3){for(;i&&i!==ee&&(i.scrollHeight<=i.clientHeight&&i.scrollWidth<=i.clientWidth||!(an[(f=ct(i)).overflowY]||an[f.overflowX]));)i=i.parentNode;o._isScroll=i&&i!==n&&!rr(i)&&(an[(f=ct(i)).overflowY]||an[f.overflowX]),o._isScrollT=s}(o._isScroll||a==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},ei=function(e,t,n,a){return Se.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:a=a&&Ii,onPress:a,onDrag:a,onScroll:a,onEnable:function(){return n&&De(ne,Se.eventTypes[0],ma,!1,!0)},onDisable:function(){return Pe(ne,Se.eventTypes[0],ma,!0)}})},Li=/(input|label|select|textarea)/i,ga,ma=function(e){var t=Li.test(e.target.tagName);(t||ga)&&(e._gsapAllow=!0,ga=t)},Mi=function(e){Yt(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,a=t.momentum,i=t.allowNestedScroll,o=t.onRelease,s,f,g=Ze(e.target)||ot,u=I.core.globals().ScrollSmoother,w=u&&u.get(),b=Ft&&(e.content&&Ze(e.content)||w&&e.content!==!1&&!w.smooth()&&w.content()),d=Nt(g,Ie),c=Nt(g,Qe),p=1,k=(Se.isTouch&&X.visualViewport?X.visualViewport.scale*X.visualViewport.width:X.outerWidth)/X.innerWidth,A=0,T=Ge(a)?function(){return a(s)}:function(){return a||2.8},m,x,$=ei(g,e.type,!0,i),S=function(){return x=!1},v=St,M=St,N=function(){f=wt(g,Ie),M=Rr(Ft?1:0,f),n&&(v=Rr(0,wt(g,Qe))),m=tr},C=function(){b._gsap.y=$r(parseFloat(b._gsap.y)+d.offset)+"px",b.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(b._gsap.y)+", 0, 1)",d.offset=d.cacheID=0},J=function(){if(x){requestAnimationFrame(S);var te=$r(s.deltaY/2),re=M(d.v-te);if(b&&re!==d.v+d.offset){d.offset=re-d.v;var l=$r((parseFloat(b&&b._gsap.y)||0)-d.offset);b.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+l+", 0, 1)",b._gsap.y=l+"px",d.cacheID=W.cache,Lt()}return!0}d.offset&&C(),x=!0},P,be,ae,ie,H=function(){N(),P.isActive()&&P.vars.scrollY>f&&(d()>f?P.progress(1)&&d(f):P.resetTo("scrollY",f))};return b&&I.set(b,{y:"+=0"}),e.ignoreCheck=function(U){return Ft&&U.type==="touchmove"&&J()||p>1.05&&U.type!=="touchstart"||s.isGesturing||U.touches&&U.touches.length>1},e.onPress=function(){x=!1;var U=p;p=$r((X.visualViewport&&X.visualViewport.scale||1)/k),P.pause(),U!==p&&Tn(g,p>1.01?!0:n?!1:"x"),be=c(),ae=d(),N(),m=tr},e.onRelease=e.onGestureStart=function(U,te){if(d.offset&&C(),!te)ie.restart(!0);else{W.cache++;var re=T(),l,oe;n&&(l=c(),oe=l+re*.05*-U.velocityX/.227,re*=fa(c,l,oe,wt(g,Qe)),P.vars.scrollX=v(oe)),l=d(),oe=l+re*.05*-U.velocityY/.227,re*=fa(d,l,oe,wt(g,Ie)),P.vars.scrollY=M(oe),P.invalidate().duration(re).play(.01),(Ft&&P.vars.scrollY>=f||l>=f-1)&&I.to({},{onUpdate:H,duration:re})}o&&o(U)},e.onWheel=function(){P._ts&&P.pause(),ze()-A>1e3&&(m=0,A=ze())},e.onChange=function(U,te,re,l,oe){if(tr!==m&&N(),te&&n&&c(v(l[2]===te?be+(U.startX-U.x):c()+te-l[1])),re){d.offset&&C();var ce=oe[2]===re,pe=ce?ae+U.startY-U.y:d()+re-oe[1],de=M(pe);ce&&pe!==de&&(ae+=de-pe),d(de)}(re||te)&&Lt()},e.onEnable=function(){Tn(g,n?!1:"x"),j.addEventListener("refresh",H),De(X,"resize",H),d.smooth&&(d.target.style.scrollBehavior="auto",d.smooth=c.smooth=!1),$.enable()},e.onDisable=function(){Tn(g,!0),Pe(X,"resize",H),j.removeEventListener("refresh",H),$.kill()},e.lockAxis=e.lockAxis!==!1,s=new Se(e),s.iOS=Ft,Ft&&!d()&&d(1),Ft&&I.ticker.add(St),ie=s._dc,P=I.to(s,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:Za(d,d(),function(){return P.pause()})},onUpdate:Lt,onComplete:ie.vars.onComplete}),s};j.sort=function(r){if(Ge(r))return V.sort(r);var e=X.pageYOffset||0;return j.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+X.innerHeight}),V.sort(r||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};j.observe=function(r){return new Se(r)};j.normalizeScroll=function(r){if(typeof r>"u")return We;if(r===!0&&We)return We.enable();if(r===!1){We&&We.kill(),We=r;return}var e=r instanceof Se?r:Mi(r);return We&&We.target===e.target&&We.kill(),rr(e.target)&&(We=e),e};j.core={_getVelocityProp:Mn,_inputObserver:ei,_scrollers:W,_proxies:xt,bridge:{ss:function(){dt||ar("scrollStart"),dt=ze()},ref:function(){return Ne}}};Na()&&I.registerPlugin(j);const Bo=[.23,.37,.495,.62,.755,.89,1.01],jo=.019,Ho=.765,Uo=.89,No=.628,zo=.748,Re=[{id:"scene-1",role:"identity",chapter:"01",label:"Identity",start:0,end:.11,headline:{before:"Răzvan-Claudiu ",italic:"Cosma"},copy:["Machine Learning, Computer Vision & Scalable Systems — MSc Informatics at TUM."]},{id:"scene-2",role:"architecture",chapter:"02",label:"Architecture",start:.11,end:.23,morphStart:.205,morphEnd:.26,headline:{before:"Built from ",italic:"First",after:" Principles"},copy:["From low-level FPGA logic and C++ rendering pipelines to Vision Transformers and distributed microservices."]},{id:"scene-3",role:"trajectory",chapter:"03",label:"Trajectory",start:.23,end:.37,morphStart:.345,morphEnd:.4,headline:{before:"Education & ",italic:"Experience"},copy:["Graduate ML studies at TUM following production engineering at NTT DATA and Bosch Romania."]},{id:"scene-4",role:"research",chapter:"04",label:"Research",start:.37,end:.495,morphStart:.47,morphEnd:.525,headline:{before:"Seeing in ",italic:"Three",after:" Dimensions"},copy:["ResUNet perceptual reconstruction and fine-tuned DINOv3 Vision Transformer segmentation let clinicians compare drusen across visits in 3D.","Research paper published in IEEE Xplore (IEEE ICASC 2026)."]},{id:"scene-5",role:"systems",chapter:"05",label:"Systems",start:.495,end:.62,morphStart:.595,morphEnd:.65,headline:{before:"From Silicon to ",italic:"Cloud"},copy:["FastAPI, PostgreSQL, RabbitMQ, WebSockets, and local Phi-3 microservices paired with MIMIC-III clinical XGBoost.","VHDL FPGA MMX SIMD datapaths, a Point Quadtree spatial index, and C++/OpenGL real-time engines."]},{id:"scene-6",role:"onlychuds",chapter:"06",label:"OnlyChuds",start:.62,end:.755,morphStart:.73,morphEnd:.785,headline:{before:"The OnlyChuds ",italic:"Collective"},copy:["Independent engineering trio with Sebastian Duica and Cosmin Tianu spanning quant trading, security simulations, and agentic AI.","1st & 2nd at HRT × muniQuant and 3rd at START Hack Munich. Takt was built at CSEE × OpenAI."]},{id:"scene-7",role:"works",chapter:"07",label:"Works",start:.755,end:.89,morphStart:.865,morphEnd:.922,headline:{before:"Selected ",italic:"Works"},copy:["Six engineered systems across medical imaging, distributed cloud, explainable ML, and graphics. Select any plate to inspect."]},{id:"scene-8",role:"horizon",chapter:"08",label:"Horizon",start:.89,end:1,headline:{before:"Recognition & ",italic:"Next"},copy:["Podiums at HRT × muniQuant and START Hack Munich, Best Project at TU Sofia, and the TUM.ai EHL finale, alongside IEEE ICASC 2026 and engineering volunteering."]}],ti=[{index:"01",title:"ML & Computer Vision",detail:"PyTorch, DINOv3, GenAI, XGBoost",side:"left"},{index:"02",title:"Backend & Cloud",detail:"FastAPI, Spring Boot, RabbitMQ, Docker, AWS",side:"right"},{index:"03",title:"Systems & Hardware",detail:"C/C++, VHDL FPGA, OpenGL, Embedded",side:"left"},{index:"04",title:"Applied Research",detail:"TUM MSc · IEEE Xplore (ICASC 2026) · 3D OCT",side:"right"}],qn=[{id:"tum-msc",period:"Oct. 2026 – Aug. 2028",organization:"Technical University of Munich",role:"MSc in Informatics",detail:"Machine Learning & Data Analysis",side:"left",progressCenter:.258},{id:"ntt-data",period:"Dec. 2025 – Jun. 2026",organization:"NTT DATA Romania",role:"Software Developer",detail:"Spring Boot REST APIs · Led a team of 4 interns",side:"right",progressCenter:.288},{id:"bosch",period:"Aug. 2025 – Oct. 2025",organization:"Bosch Romania",role:"Software Developer",detail:"80% less processing time with Python, Flask/SQL & dashboards",side:"left",progressCenter:.318},{id:"tucn-porto",period:"Oct. 2022 – Jul. 2026",organization:"TUCN & University of Porto",role:"BEng CS & Erasmus",detail:"Computer Science, IT & Distributed Systems",side:"right",progressCenter:.346}],Yn=[{indexLabel:"01",badge:"1st HRT",title:"Aluminium Bot",projectId:"onlychuds-aluminium-trading-bot",nodeIndex:2},{indexLabel:"02",badge:"2nd HRT",title:"Algo Arena",projectId:"onlychuds-hrt-algo-arena",nodeIndex:2},{indexLabel:"03",badge:"3rd START",title:"Social Honeypot",projectId:"onlychuds-agentic-social-honey-pot",nodeIndex:1},{indexLabel:"04",badge:"OpenAI",title:"Takt Engine",projectId:"onlychuds-takt-engine",nodeIndex:0}],ri=["1st & 2nd · HRT × muniQuant (Dec. 2026)","3rd · START Hack Munich (2026)","TUM.ai EHL Finale · BMW Group (Oct. 2026)","IEEE Xplore · ICASC 2026 Paper","Best Project · TU Sofia (Nov. 2025)","Innovation Labs Accelerator (Mar. 2024)","JunctionX · CCC · FTC Robotics","ESN Cluj & NASA Space Apps"],ya="./cv/Razvan-Claudiu-Cosma-CV.pdf",Pi="./cv/Razvan-Claudiu-Cosma-CV.pdf#view=FitH&toolbar=0&navpanes=0",ba="./cv/Razvan-Claudiu-Cosma-CV-preview.png",Di="Razvan-Claudiu-Cosma-CV.pdf",Ri=["a[href]","button:not([disabled])","input:not([disabled])","select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(", ");function Oi(){return`
    <div class="cv-modal-backdrop" data-close-cv-modal="true" aria-hidden="true"></div>
    <div
      class="cv-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      tabindex="-1"
    >
      <div class="cv-modal-topbar">
        <div class="cv-modal-title-group">
          <h2 id="cv-modal-title" class="cv-modal-title">Curriculum Vitae</h2>
          <span class="cv-modal-subtitle">Răzvan-Claudiu Cosma · 1 Page · PDF</span>
        </div>

        <div class="cv-modal-actions">
          <a
            class="cv-modal-btn cv-modal-btn-primary"
            href="${ya}"
            download="${Di}"
          >
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M8 2.5v8.25" />
              <path d="M4.5 7.5L8 11l3.5-3.5" />
              <path d="M2.5 13.5h11" />
            </svg>
            <span>Download PDF</span>
          </a>
          <a
            class="cv-modal-btn"
            href="${ya}"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Open in New Tab</span>
            <span class="sr-only"> (opens in new tab)</span>
          </a>
          <button
            type="button"
            class="cv-modal-close"
            data-close-cv-modal="true"
            aria-label="Close CV preview"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>
      </div>

      <div class="cv-modal-stage">
        <object
          class="cv-preview-object"
          data="${Pi}"
          type="application/pdf"
          aria-label="Răzvan-Claudiu Cosma Curriculum Vitae PDF preview"
        >
          <img
            class="cv-preview-image"
            src="${ba}"
            alt="Răzvan-Claudiu Cosma Curriculum Vitae (1 page)"
          />
        </object>
        <img
          class="cv-preview-image cv-preview-image--mobile"
          src="${ba}"
          alt="Răzvan-Claudiu Cosma Curriculum Vitae (1 page)"
        />
      </div>
    </div>
  `}function va(r){return Array.from(r.querySelectorAll(Ri)).filter(e=>!e.hasAttribute("disabled")&&e.getAttribute("aria-hidden")!=="true")}function Fi(r){let e=!1,t=null;const n=()=>r.querySelector(".cv-modal"),a=()=>{if(!e)return;e=!1,document.removeEventListener("keydown",i),document.removeEventListener("focusin",o),r.removeAttribute("data-modal-open"),r.innerHTML="",document.querySelector('[data-modal-open="true"]')||document.body.classList.remove("modal-open");const g=t;t=null,g&&g.isConnected&&g.focus({preventScroll:!0})},i=g=>{if(!e)return;if(g.key==="Escape"){g.preventDefault(),a();return}if(g.key!=="Tab")return;const u=n();if(!u)return;const w=va(u);if(w.length===0){g.preventDefault(),u.focus({preventScroll:!0});return}const b=w[0],d=w[w.length-1],c=document.activeElement;if(g.shiftKey){(c===b||c===u||!u.contains(c))&&(g.preventDefault(),d.focus({preventScroll:!0}));return}(c===d||!u.contains(c))&&(g.preventDefault(),b.focus({preventScroll:!0}))},o=g=>{if(!e)return;const u=n();u&&g.target instanceof Node&&!u.contains(g.target)&&(va(u)[0]??u).focus({preventScroll:!0})};return r.addEventListener("click",g=>{if(!e||!(g.target instanceof Element))return;const u=g.target.closest('[data-close-cv-modal="true"]');u&&r.contains(u)&&a()}),{open:()=>{var w;e||(t=document.activeElement instanceof HTMLElement?document.activeElement:null),e=!0,r.innerHTML=Oi(),r.setAttribute("data-modal-open","true"),document.body.classList.add("modal-open"),document.addEventListener("keydown",i),document.addEventListener("focusin",o);const g=r.querySelector(".cv-modal-btn-primary"),u=n();(w=g??u)==null||w.focus({preventScroll:!0})},close:a,isOpen:()=>e}}function ka(r){const e=document.createElement("textarea");e.value=r,e.setAttribute("readonly",""),e.style.position="fixed",e.style.top="0",e.style.left="-9999px",e.style.opacity="0",document.body.appendChild(e),e.focus(),e.select(),e.setSelectionRange(0,r.length);let t=!1;try{t=document.execCommand("copy")}catch{t=!1}return document.body.removeChild(e),t}function Bi(r,e){const t=r.querySelector(".timeline-toggle-label, .toggle-label, [data-toggle-label], span");if(t){t.textContent=e;return}const n=Array.from(r.childNodes).find(a=>a.nodeType===Node.TEXT_NODE&&(a.nodeValue??"").trim().length>0);if(n&&r.children.length>0){n.nodeValue=`${e} `;return}r.textContent=e}function on(r,e,t){return Math.max(e,Math.min(t,r))}function ji(r){const e=window.matchMedia("(pointer: fine)"),t=window.matchMedia("(prefers-reduced-motion: reduce)");if(!e.matches||t.matches)return;const n=new Set([...Array.from(r.querySelectorAll(".cv-action-btn, .chrome-btn")),...Array.from(document.querySelectorAll(".cv-action-btn, .chrome-btn"))]),a=4.5;n.forEach(i=>{let o=null,s=0,f=0,g=0;const u=()=>{if(s=0,!o||o.width===0||o.height===0)return;const b=on((f-(o.left+o.width/2))/(o.width/2),-1,1),d=on((g-(o.top+o.height/2))/(o.height/2),-1,1),c=on(b*a,-5,5),p=on(d*a,-5,5);i.style.transform=`translate3d(${c.toFixed(2)}px,${p.toFixed(2)}px,0)`},w=()=>{s!==0&&(window.cancelAnimationFrame(s),s=0),o=null,i.classList.remove("is-magnetic-tracking"),i.style.transitionProperty="",i.style.transform=""};i.addEventListener("mouseenter",()=>{!e.matches||t.matches||(o=i.getBoundingClientRect(),i.classList.add("is-magnetic-tracking"),i.style.transitionProperty="background-color, border-color, color")}),i.addEventListener("mousemove",b=>{if(!e.matches||t.matches){w();return}o||(o=i.getBoundingClientRect(),i.classList.add("is-magnetic-tracking"),i.style.transitionProperty="background-color, border-color, color"),f=b.clientX,g=b.clientY,s===0&&(s=window.requestAnimationFrame(u))},{passive:!0}),i.addEventListener("mouseleave",w),i.addEventListener("blur",w)})}function Hi(r,e,t){var T;const n=Array.from(r.querySelectorAll(".copy-email-btn")),a=r.querySelector(".copy-feedback");let i;n.forEach(m=>{m.addEventListener("click",async()=>{const x=m.dataset.email??m.getAttribute("data-email")??"";if(x){if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")try{await navigator.clipboard.writeText(x)}catch{ka(x)}else ka(x);a&&(a.hasAttribute("aria-live")||a.setAttribute("aria-live","polite"),a.textContent="Email copied to clipboard",i!==void 0&&window.clearTimeout(i),i=window.setTimeout(()=>{a.textContent="",i=void 0},2400))}})}),Array.from(r.querySelectorAll(".print-cv-btn")).forEach(m=>{m.addEventListener("click",()=>{t?t():window.print()})});const s=r.querySelector("#cv-timeline")??r,f=Array.from(s.querySelectorAll("[data-timeline-filter]")),g=Array.from(s.querySelectorAll(".timeline-entry")),u=Array.from(s.querySelectorAll(".timeline-group")),w=Array.from(s.querySelectorAll(".timeline-group-heading")).filter(m=>!m.closest(".timeline-group"));f.forEach(m=>{m.addEventListener("click",()=>{const x=(m.dataset.timelineFilter??"all").trim().toLowerCase();f.forEach($=>{const S=$===m;$.setAttribute("aria-pressed",S?"true":"false"),$.classList.toggle("is-active",S)}),g.forEach($=>{const S=($.dataset.timelineKind??$.dataset.kind??"").trim().toLowerCase(),M=!(x==="all"||S===x);$.hidden!==M&&($.hidden=M)}),u.forEach($=>{const M=!Array.from($.querySelectorAll(".timeline-entry")).some(N=>!N.hidden);$.hidden!==M&&($.hidden=M)}),w.forEach($=>{const S=($.dataset.timelineKind??$.dataset.kind??"").trim().toLowerCase(),v=x!=="all"&&S.length>0&&S!==x;$.hidden!==v&&($.hidden=v)})})}),Array.from(r.querySelectorAll(".timeline-toggle")).forEach(m=>{m.addEventListener("click",()=>{const $=!(m.getAttribute("aria-expanded")==="true");m.setAttribute("aria-expanded",String($));const S=m.getAttribute("aria-controls");if(S){const v=r.querySelector(`#${CSS.escape(S)}`)??document.getElementById(S);v&&(v.hidden=!$)}Bi(m,$?"Hide details":"Show details")})});const d=r.querySelector("#cv-projects"),c=d?Array.from(d.querySelectorAll("[data-project-filter]")):[],p=d?Array.from(d.querySelectorAll(".project-entry")):[],k=d?d.querySelector("[data-project-count], [data-projects-count], #project-count, .project-count, .projects-count"):null,A=((T=k==null?void 0:k.textContent)==null?void 0:T.trim())??"";c.forEach(m=>{m.addEventListener("click",()=>{const x=(m.dataset.projectFilter??"all").trim(),$=x.toLowerCase();c.forEach(v=>{const M=v===m;v.setAttribute("aria-pressed",M?"true":"false"),v.classList.toggle("is-active",M)});let S=0;if(p.forEach(v=>{const M=(v.dataset.category??"").trim(),N=$==="all"||M===x||M.toLowerCase()===$,C=!N;v.hidden!==C&&(v.hidden=C),N&&(S+=1)}),k){const v=p.length,M=S===1?"project":"projects",N=v===1?"project":"projects";k.dataset.count=String(S),/^\d+$/.test(A)?k.textContent=String(S):/\bof\b/i.test(A)?k.textContent=`Showing ${S} of ${v} ${N}`:/^showing\b/i.test(A)?k.textContent=S===v?`Showing ${S} ${M}`:`Showing ${S} of ${v} ${M}`:k.textContent=S===v?`${S} ${M}`:`${S} of ${v} ${M}`}})}),r.addEventListener("click",m=>{const x=m.target;if(!(x instanceof Element))return;const $=x.closest("[data-open-project]");if(!$||!r.contains($))return;const S=$.dataset.openProject??$.getAttribute("data-open-project");S&&e(S)}),ji(r)}const $e={tagline:"Machine Learning, Computer Vision & Scalable Systems — MSc Informatics at TUM.",location:"Munich, Germany / Cluj-Napoca, Romania",email:"razvicosma@icloud.com",phonePrintOnly:"+40 724 966 977",githubUrl:"https://github.com/razvicosma",siteUrl:"https://razvicosma.github.io",linkedinUrl:"https://linkedin.com/in/razvicosma",scholarUrl:"https://scholar.google.com/citations?hl=en&user=m2aYPz4AAAAJ&view_op=list_works",researchGateUrl:"https://www.researchgate.net/profile/Razvan-Claudiu-Cosma",orcidUrl:"https://orcid.org/0009-0001-5220-7404"},Sa=[{id:"tum-msc",kind:"education",organization:"Technical University of Munich",roleOrDegree:"MSc in Informatics — Machine Learning & Data Analysis",period:"Oct. 2026 – Aug. 2028",location:"Munich, Germany",logo:"./logos/tum.png",logoAlt:"Technical University of Munich logo",summary:"Graduate studies focused on statistical machine learning, computer vision, and large-scale data analysis.",highlights:["Specializing in Machine Learning and Data Analysis within the Informatics graduate track."],expandedByDefault:!1},{id:"ntt-data",kind:"experience",organization:"NTT DATA Romania",roleOrDegree:"Software Developer",period:"Dec. 2025 – Jun. 2026",location:"Cluj-Napoca, Romania",logo:"./logos/ntt.png",logoAlt:"NTT DATA Romania logo",summary:"Backend-focused software engineering across enterprise Spring Boot REST APIs, Agile SDLC delivery, and intern team leadership.",highlights:["Led a team of 4 interns during project delivery, managing task distribution, Agile workflow execution, and code reviews.","Built a REST API from scratch using Spring Boot in an Agile team, collaborating via Git and documenting endpoints with Swagger.","Completed intensive hands-on training across the full SDLC, covering Frontend development, QA practices, and Mainframe systems.","Studied enterprise architecture patterns and legacy system workflows prior to transitioning into a specialized backend role."],expandedByDefault:!0},{id:"tu-sofia",kind:"education",organization:"Technical University of Sofia",roleOrDegree:"Blended Intensive Program — AI & Cybersecurity",period:"Nov. 2025",location:"Sofia, Bulgaria",logo:"./logos/sofia.png",logoAlt:"Technical University of Sofia logo",summary:"Intensive European exchange program focused on applied artificial intelligence and security engineering.",highlights:["Earned the Best Project Award for a multicultural BERT-based spam detection model."],expandedByDefault:!1},{id:"bosch-ro",kind:"experience",organization:"Bosch Romania",roleOrDegree:"Software Developer",period:"Aug. 2025 – Oct. 2025",location:"Cluj-Napoca, Romania",logo:"./logos/bosch.png",logoAlt:"Bosch Romania logo",summary:"Data automation, internal web tooling, and operational reliability for distributed manufacturing stations.",highlights:["Authored Python automation scripts to gather and centralize data from distributed stations, reducing processing time by 80%.","Built a Python/Flask application backed by SQL to migrate legacy spreadsheet workflows into a scalable relational database.","Developed an interactive data visualization dashboard providing clear chart views of migrated relational data.","Implemented automated endpoint operational monitoring to track equipment health and catch failures before causing downtime."],expandedByDefault:!0},{id:"u-porto",kind:"education",organization:"University of Porto",roleOrDegree:"Erasmus Mobility — BSc CS / BEng Informatics & Computing Engineering",period:"Feb. 2025 – Jul. 2025",location:"Porto, Portugal",logo:"./logos/porto.png",logoAlt:"University of Porto logo",summary:"Semester-long Erasmus+ academic exchange in computer science and informatics engineering.",highlights:["Completed upper-division coursework across computer science, distributed systems, and software engineering."],expandedByDefault:!1},{id:"tucn-beng",kind:"education",organization:"Technical University of Cluj-Napoca",roleOrDegree:"BEng in Computer Science & Information Technology",period:"Oct. 2022 – Jul. 2026",location:"Cluj-Napoca, Romania",logo:"./logos/utcn.png",logoAlt:"Technical University of Cluj-Napoca logo",summary:"Undergraduate engineering degree spanning algorithms, computer architecture, operating systems, and applied AI.",highlights:["Bachelor thesis focused on 3D OCT retinal drusen evolution tracking with ResUNet reconstruction and DINOv3 segmentation.","Research paper based on the bachelor thesis published in IEEE Xplore (IEEE ICASC 2026, DOI: 10.1109/ICASC71360.2026.11815716)."],expandedByDefault:!1}],Qn=[{indexLabel:"01",projectId:"oct-3d-drusen",shortTitle:"3D OCT Drusen Tracking",subtitle:"Thesis · ResUNet + DINOv3",category:"ML & AI"},{indexLabel:"02",projectId:"energy-management-system",shortTitle:"Energy Mgmt System",subtitle:"Microservices · FastAPI + Phi-3",category:"Backend & Full-Stack"},{indexLabel:"03",projectId:"icu-los-predictor",shortTitle:"ICU Length of Stay",subtitle:"MIMIC-III · XGBoost + LIME",category:"ML & AI"},{indexLabel:"04",projectId:"ride-sharing-app",shortTitle:"Ride Sharing Platform",subtitle:"Point Quadtree · Spring + Vaadin",category:"Backend & Full-Stack"},{indexLabel:"05",projectId:"fpga-mmx-embedded",shortTitle:"FPGA MMX & Embedded",subtitle:"VHDL SIMD + C++ Robotics",category:"Systems & Graphics"},{indexLabel:"06",projectId:"tropical-grandprix",shortTitle:"Tropical GrandPrix",subtitle:"C++ · OpenGL + Blender",category:"Systems & Graphics"}],ni=[{id:"oct-3d-drusen",title:"3D OCT Drusen Evolution Tracking",shortTitle:"3D OCT Drusen Tracking",category:"ML & AI",context:"BEng Thesis · Medical Computer Vision · Published in IEEE Xplore (ICASC 2026)",stack:["Python","PyTorch","ResUNet","DINOv3","3D Visualization"],summary:"Deep learning pipeline combining 3D reconstruction and retinal layer segmentation with a multidimensional viewer to compare retinal OCT scans from different visits, for example in age-related macular degeneration (AMD).",architecture:"A ResUNet reconstructs dense volumes from sparse slices and a fine-tuned DINOv3 model segments the retinal layers, feeding an interactive multidimensional OCT inspection view.",highlights:["Stacks dated scans into a 4D volume so visits can be compared side by side.","Lets a clinician inspect drusen visually, slice by slice or in 3D. It does not measure drusen volume automatically.","First-author paper “Sparse Is All You Need” published in IEEE Xplore (IEEE ICASC 2026, DOI: 10.1109/ICASC71360.2026.11815716)."],repoUrl:"https://github.com/razvicosma/OCT-3D-Drusen-Evolution-Tracking",paperUrl:"https://doi.org/10.1109/ICASC71360.2026.11815716",paperLabel:"IEEE Xplore Paper (DOI)",featured:!0},{id:"energy-management-system",title:"Energy Management System",shortTitle:"Energy Management System",category:"Backend & Full-Stack",context:"Distributed Microservices & Local AI",stack:["Python","FastAPI","PostgreSQL","RabbitMQ","WebSockets","Phi-3","Docker"],summary:"Microservices platform that monitors simulated smart-meter readings, built with FastAPI, PostgreSQL, RabbitMQ, WebSockets, and Docker with real-time threshold alerts and a local Phi-3 assistant.",architecture:"FastAPI services exchange messages over RabbitMQ and store data in PostgreSQL. Alerts reach the browser over WebSockets, and a local Phi-3 model answers questions limited to the app’s topics.",highlights:["Devices send readings through RabbitMQ, so services run independently, and PostgreSQL stores the results.","Users get an alert as soon as a device exceeds its limit."],repoUrl:"https://github.com/razvicosma/Energy-Management-System",featured:!0},{id:"icu-los-predictor",title:"ICU Length of Stay Predictor",shortTitle:"ICU Length of Stay",category:"ML & AI",context:"Clinical Tabular ML & Explainability",stack:["Python","Jupyter Notebook","XGBoost","LIME","Scikit-learn"],summary:"Explainable machine learning pipeline predicting hospital ICU length of stay for tachycardia patients using clinical records from the MIMIC-III dataset.",architecture:"Data preprocessing and cohort extraction over MIMIC-III feeding gradient-boosted trees (XGBoost) with local surrogate explanations generated via LIME.",highlights:["Models clinical stay duration on MIMIC-III tachycardia cohorts using XGBoost.","Shows how LIME explains an individual prediction, using one test patient as the example."],repoUrl:"https://github.com/razvicosma/ICU-Length-of-Stay-Prediction",featured:!0},{id:"ride-sharing-app",title:"Ride Sharing Platform",shortTitle:"Ride Sharing Platform",category:"Backend & Full-Stack",context:"Spatial Indexing & Full-Stack Engineering",stack:["Java","Spring Boot","Vaadin","Point Quadtree"],summary:"Full-stack ride-sharing platform with driver-passenger matching and a custom Point Quadtree implementation.",architecture:"Spring Boot domain and matching services paired with a Vaadin web interface, alongside a standalone Point Quadtree spatial index module.",highlights:["Implemented a custom Point Quadtree data structure for spatial lookup.","Matches drivers and passengers, with results sortable by better, cheaper or closer."],repoUrl:"https://github.com/razvicosma/Ride-Sharing-App",featured:!0},{id:"fpga-mmx-embedded",title:"Hardware, FPGA MMX SIMD & Embedded Systems",shortTitle:"FPGA MMX & Embedded",category:"Systems & Graphics",context:"Digital Hardware & Embedded Control",stack:["VHDL","FPGA","SIMD / MMX","C++","Embedded Sensors"],summary:"Hardware design of an MMX SIMD execution unit mapped to an FPGA for parallel multimedia instructions, alongside processor design and autonomous embedded robotics.",architecture:"Synthesizable VHDL datapath and SIMD ALU for FPGA targets, complemented by Arduino C++ firmware for sensor acquisition and closed-loop actuation.",highlights:["Designed and mapped a Multimedia Extension (MMX) SIMD instruction unit onto FPGA hardware in VHDL.","Spans low-level digital logic (16-bit MIPS, hardware calculator) through embedded C++ sensing and robotics."],repoUrl:"https://github.com/razvicosma/Multimedia-Extension-Unit",secondaryLinksLabel:"Linked Hardware & Embedded Repositories",secondaryLinks:[{label:"16-Bit MIPS",url:"https://github.com/razvicosma/Single-Cycle-16-Bit-MIPS"},{label:"Pocket Calculator",url:"https://github.com/razvicosma/Pocket-Calculator"},{label:"Radar Detector",url:"https://github.com/razvicosma/Radar-Detector"},{label:"Line Follower Robot",url:"https://github.com/razvicosma/Line-Follower-Robot"}],featured:!0},{id:"tropical-grandprix",title:"Tropical GrandPrix Simulation",shortTitle:"Tropical GrandPrix",category:"Systems & Graphics",context:"Real-Time 3D Graphics & Rendering",stack:["C++","OpenGL","GLSL","Blender"],summary:"Interactive 3D racetrack scene built from custom OpenGL shaders and Blender assets, with dynamic lighting, weather effects, and free camera control.",architecture:"Real-time C++ rendering loop driving Phong dynamic lighting, adjustable day and night lighting, fog, rain particle passes, and exported Blender meshes.",highlights:["Implements dynamic lighting, rain and fog atmospheric effects, and user-controlled day and night lighting.","Includes custom Blender 3D track/vehicle modeling and interactive user-controlled camera navigation."],repoUrl:"https://github.com/razvicosma/Tropical-GrandPrix-Simulation",featured:!0},{id:"chat-server-ai",title:"Chat Server App with AI Rooms",shortTitle:"Chat Server · AI Rooms",category:"Backend & Full-Stack",context:"Real-Time Messaging & AI Rooms",stack:["Client-Server Architecture","Real-Time Messaging","AI Rooms"],summary:"Multi-room chat server application enabling real-time user conversations alongside dedicated AI-assisted rooms.",architecture:"Room-oriented server handling concurrent client sessions, channel routing, and automated AI participant responses inside dedicated rooms.",highlights:["Supports concurrent multi-room messaging with seamless switching between human and AI-assisted rooms.","Routes room context cleanly to keep conversational state isolated per channel."]},{id:"apartment-booking-app",title:"Apartment Booking App",shortTitle:"Apartment Booking App",category:"Backend & Full-Stack",context:"Desktop Full-Stack & Relational Data",stack:["Java","JavaFX","PostgreSQL","SQL"],summary:"Desktop property booking platform featuring user accounts, multi-criteria search filters, reservation management, and an administrative dashboard.",architecture:"Layered JavaFX client connected to a normalized PostgreSQL database schema for listings, bookings, and user roles.",highlights:["Supports account authentication, filtered property discovery, and end-to-end reservation workflows.","Includes an administrative dashboard for managing listings and booking records."],repoUrl:"https://github.com/razvicosma/Apartment-booking-app"},{id:"single-cycle-mips",title:"Single-Cycle 16-Bit MIPS Processor",shortTitle:"16-Bit MIPS Processor",category:"Systems & Graphics",context:"Computer Architecture · VHDL",stack:["VHDL","Digital Logic","MIPS Architecture"],summary:"VHDL implementation of a single-cycle 16-bit MIPS processor architecture.",architecture:"Modular VHDL design integrating instruction memory, register file, control unit, ALU, and data memory within a single-cycle datapath.",highlights:["Implements instruction fetch, decode, execute, memory access, and write-back stages in VHDL."],repoUrl:"https://github.com/razvicosma/Single-Cycle-16-Bit-MIPS"},{id:"pocket-calculator",title:"Hardware Pocket Calculator",shortTitle:"Pocket Calculator (VHDL)",category:"Systems & Graphics",context:"Digital System Design · VHDL",stack:["VHDL","Finite State Machines","Digital Logic"],summary:"Digital pocket calculator designed in VHDL at the hardware logic level.",architecture:"Synthesizable VHDL arithmetic unit controlled by a finite-state machine handling operand input, operations, and display output.",highlights:["Built purely at the register-transfer and combinational logic level without software emulation."],repoUrl:"https://github.com/razvicosma/Pocket-Calculator"},{id:"radar-detector",title:"Radar-Style Object Detector",shortTitle:"Radar Detector",category:"Systems & Graphics",context:"Embedded Systems · C++",stack:["C++","Arduino","Distance Sensing"],summary:"Arduino object scanner that sweeps a distance sensor on a servo and draws a radar-style display on an OLED screen.",architecture:"Arduino C++ firmware driving the servo, trigger/echo distance sensor, OLED display and buzzer.",highlights:["Displays and signals objects detected within 40 cm."],repoUrl:"https://github.com/razvicosma/Radar-Detector"},{id:"line-follower-robot",title:"Autonomous Line Follower Robot",shortTitle:"Line Follower Robot",category:"Systems & Graphics",context:"Embedded Robotics · C++",stack:["C++","Embedded Control","Sensors"],summary:"Embedded control software enabling an autonomous robot to track and follow curved paths using continuous sensor feedback.",architecture:"Closed-loop C++ motor control translating optical array sensor readings into steering corrections.",highlights:["Real-time path tracking and motor actuation driven by on-board sensor telemetry."],repoUrl:"https://github.com/razvicosma/Line-Follower-Robot"},{id:"polynomial-calculator",title:"Polynomial Calculator",shortTitle:"Polynomial Calculator",category:"Backend & Full-Stack",context:"Desktop Application & Automated Testing",stack:["Java","JavaFX","JUnit"],summary:"Desktop mathematics application for symbolic polynomial operations including arithmetic, differentiation, and integration.",architecture:"Object-oriented polynomial model separated from a JavaFX user interface and backed by an automated JUnit test suite.",highlights:["Supports addition, subtraction, multiplication, division, derivatives, and indefinite integrals.","Validated across edge cases with automated JUnit unit tests."],repoUrl:"https://github.com/razvicosma/Polynomial-calculator"},{id:"public-transit-app",title:"Public Transit App",shortTitle:"Public Transit App",category:"Backend & Full-Stack",context:"Cross-Platform Mobile",stack:["Dart","Flutter"],summary:"Flutter prototype for managing a public transport card: scan it over NFC, view its profile and load a subscription.",architecture:"Flutter screens for NFC scanning, card profile and subscriptions, backed by a mocked API.",highlights:["Single-codebase mobile interface built in Dart and Flutter with NFC card scanning."],repoUrl:"https://github.com/razvicosma/Public-Transit-App"},{id:"queue-management-system",title:"Queue Management System",shortTitle:"Queue Management System",category:"Backend & Full-Stack",context:"Concurrent Systems · Java",stack:["Java","Multithreading","Concurrency"],summary:"Multi-threaded Java simulation built to model, dispatch, and optimize real-time customer service queues.",architecture:"Concurrent thread-pool server workers coordinated by a central scheduler logging waiting times and throughput.",highlights:["Simulates concurrent client arrivals and multi-server dispatch strategies using Java threads."],repoUrl:"https://github.com/razvicosma/Queue-Management-System"},{id:"order-management-system",title:"Order Management System",shortTitle:"Order Management System",category:"Backend & Full-Stack",context:"Layered Business Logic · Java",stack:["Java","JavaFX","PostgreSQL"],summary:"Software tool to track, update, and process customer orders, inventory, and billing across their full lifecycle.",architecture:"Layered Java application with a JavaFX interface and a reflection-based data-access layer over PostgreSQL.",highlights:["Manages client records, inventory stock validation, and end-to-end order lifecycle updates."],repoUrl:"https://github.com/razvicosma/Order-Management-System"}],Ui=[{id:"onlychuds-aluminium-trading-bot",title:"Aluminium Trading Bot",shortTitle:"Aluminium Trading Bot",category:"ML & AI",context:"HRT × muniQuant · Live Commodity Challenge · 1st Place",organization:"OnlyChuds",organizationUrl:"https://github.com/OnlyChuds",repoSlug:"aluminium-trading-bot",event:"HRT × muniQuant · Dec. 2026",challenge:"Live Commodity Challenge",placement:"1st Place (Trading)",placementRank:1,stack:["Python","Online State Machine","Walk-Forward Backtesting","WebSockets"],metrics:[{value:"+9.14%",label:"Backtest Ann. Return"},{value:"1.19",label:"Backtest Sharpe"},{value:"82.2%",label:"Rolling OOS Win Rate"}],summary:"Causal online trading system for a synthetic aluminium market, built on 22 years of hourly data (68,904 hourly bars and 45,937 headlines), combining structural commodity signals with a shared live and backtest engine.",architecture:"A strictly causal StrategyEngine online state machine processes streaming bars and headlines through the same code in live WebSocket trading and in backtests.",highlights:["Developed and evaluated on 22 years of synthetic data spanning 68,904 hourly bars and 45,937 news headlines.","Combines dual crash-momentum shorts, Friday production effects, 72-bar macro drift, and physical-demand drought signals inside a strictly causal StrategyEngine.","Checks that live and backtest decisions match on the last 3,000 bars (bot.py --verify)."],repoUrl:"https://github.com/OnlyChuds/aluminium-trading-bot"},{id:"onlychuds-hrt-algo-arena",title:"HRT Algo Arena",shortTitle:"HRT Algo Arena",category:"ML & AI",context:"HRT × muniQuant · Hudson River Trading Challenge · 2nd Place",organization:"OnlyChuds",organizationUrl:"https://github.com/OnlyChuds",repoSlug:"hrt-algo-arena",event:"HRT × muniQuant · Dec. 2026",challenge:"Hudson River Trading Challenge",placement:"2nd Place (Algo Design)",placementRank:2,stack:["Python","Bayesian Inference","Expectation-Maximization","HGBR","BFGS"],metrics:[{value:"0.57 → 3.52",label:"OOF Sharpe Lift"},{value:"10,000",label:"Sessions"},{value:"5-Fold",label:"Leak-Free CV"}],summary:"Quantitative trading strategy for the Hudson River Trading challenge that reverse-engineers the synthetic market simulator and couples Bayesian inference with gradient boosting and numerical optimization.",architecture:"The team first inferred how the simulator generates prices, then combined three models: a parametric model using Bayesian EM, one tuned directly for Sharpe with BFGS, and gradient boosting (HGBR).",highlights:["Reverse-engineered the synthetic market simulator from its data: 80 companies in 5 sectors, 50 headline templates, a steady price drift for about 10 bars after each headline, and prices that revert toward fair value.","Most of the gain came from modelling the headlines (Sharpe 0.57 to 3.04). Sector filtering, Bayesian EM and mean reversion added most of the rest.","Validated across 10,000 sessions with 5-fold leak-free cross-validation."],repoUrl:"https://github.com/OnlyChuds/hrt-algo-arena"},{id:"onlychuds-agentic-social-honey-pot",title:"Agentic Social Honeypot",shortTitle:"Agentic Social Honeypot",category:"ML & AI",context:"START Hack Munich 2026 · revel8 Challenge · 3rd Place",organization:"OnlyChuds",organizationUrl:"https://github.com/OnlyChuds",repoSlug:"agentic-social-honey-pot",event:"START Hack Munich 2026",challenge:"revel8 Challenge",placement:"3rd Place",placementRank:3,stack:["Python","FastAPI","Next.js","TypeScript","SQLite WAL","vLLM","Playwright"],metrics:[{value:"6 Agents",label:"Specialized Roles"},{value:"6 States",label:"Deterministic FSM"},{value:"Live SSE",label:"Decision Replay"}],summary:"Multi-agent social honeypot platform coordinated by a deterministic Python state machine, paired with a real-time Target Intelligence and Campaign Monitor dashboard for live decision replay.",architecture:"Single-writer deterministic Python orchestrator (BOOT → RESEARCH → ENGAGE → WIN / DONE / ABORT) persisted in SQLite WAL, driving six specialized agents over FastAPI and vLLM with a Next.js live SSE dashboard and Playwright automation.",highlights:["Coordinates 6 specialized agents (OSINT, Profile, Identity, Strategy, Messaging, QA Gate) across 22 channels and 10-turn live calls.","Backed by 131 automated tests, including orchestrator, QA and end-to-end tests.","Streams a live SSE Target Intelligence & Campaign Monitor dashboard featuring a timeline scrubber and suspicion chart."],repoUrl:"https://github.com/OnlyChuds/agentic-social-honey-pot",demoUrl:"https://www.youtube.com/watch?v=31mLhBaz1e4",demoLabel:"Watch Demo Video"},{id:"onlychuds-takt-engine",title:"Takt",shortTitle:"Takt",category:"ML & AI",context:"CSEE × OpenAI Hackathon 2026 · Lio Challenge",organization:"OnlyChuds",organizationUrl:"https://github.com/OnlyChuds",repoSlug:"takt-engine",event:"CSEE × OpenAI Hackathon 2026",challenge:"Lio Challenge",license:"MIT License",stack:["Python","FastAPI","Next.js","TypeScript","Gemini","Agentic RAG"],metrics:[{value:"80k vs. 8k",label:"Acme Pilot Audit"},{value:"18 Rules",label:"Risk Detection"},{value:"MIT",label:"Open Source"}],summary:"Open-source AI procurement agent suite for manufacturers that audits ERP records against signed delivery slips, shipment updates, and supplier contracts to surface discrepancies before they stall production.",architecture:"FastAPI backend combining Gemini-powered Agentic RAG and an 18-rule deterministic risk detector with multilingual reply parsing, paired with a Next.js operations UI exposing 7 live-editable plant approval policies.",highlights:["Reconciles ERP records against signed delivery slips, shipment updates, and supplier contracts — catching an 80,000 vs. 8,000 label discrepancy in the fictional Acme pilot.","Evaluates procurement risk through 18 detection rules and supports multilingual reply parsing across en, de, zh, ko, and pl.","Includes 7 live-editable plant approval policies released under the MIT License."],repoUrl:"https://github.com/OnlyChuds/takt-engine"}],Sn=[{id:"onlychuds",name:"OnlyChuds",displayPrefix:"Only",displayItalic:"Chuds",monogram:"OC",handle:"github.com/OnlyChuds",url:"https://github.com/OnlyChuds",founded:"Nov. 2026",teamLabel:"3-Person Hackathon Team",bio:"Three-person engineering team building quantitative trading systems, deterministic multi-agent platforms, and applied AI prototypes for European hackathons and live competitions.",scope:"Quantitative Trading · Multi-Agent Systems · Applied AI Prototypes",members:[{name:"Sebastian Duica",handle:"@pireu2",githubUrl:"https://github.com/pireu2"},{name:"Răzvan Cosma",handle:"@razvicosma",githubUrl:"https://github.com/razvicosma",isSelf:!0},{name:"Cosmin Tianu",handle:"@cosmintianu",githubUrl:"https://github.com/cosmintianu"}],podiums:[{rank:1,placement:"1st Place (Trading)",event:"HRT × muniQuant · Dec. 2026",challenge:"Live Commodity Challenge",projectTitle:"Aluminium Trading Bot",projectId:"onlychuds-aluminium-trading-bot"},{rank:2,placement:"2nd Place (Algo Design)",event:"HRT × muniQuant · Dec. 2026",challenge:"Hudson River Trading Challenge",projectTitle:"HRT Algo Arena",projectId:"onlychuds-hrt-algo-arena"},{rank:3,placement:"3rd Place",event:"START Hack Munich 2026",challenge:"revel8 Challenge",projectTitle:"Agentic Social Honeypot",projectId:"onlychuds-agentic-social-honey-pot"}],projectIds:["onlychuds-aluminium-trading-bot","onlychuds-hrt-algo-arena","onlychuds-agentic-social-honey-pot","onlychuds-takt-engine"]}],Ni=[...ni,...Ui],zi=[{title:"HRT × muniQuant — 1st Place (Trading)",period:"Dec. 2026",context:"Live Commodity Challenge · OnlyChuds",organization:"OnlyChuds",projectId:"onlychuds-aluminium-trading-bot",description:"Won 1st place with a causal, rule-based trading bot for a synthetic aluminium market, developed on 22 years of hourly data. A related variant of the strategy backtested at +9.14% a year with a Sharpe ratio of 1.19."},{title:"HRT × muniQuant — 2nd Place (Algo Design)",period:"Dec. 2026",context:"Hudson River Trading Challenge · OnlyChuds",organization:"OnlyChuds",projectId:"onlychuds-hrt-algo-arena",description:"Earned 2nd Place in algorithmic design by reverse-engineering the synthetic market simulator and modelling it, which raised cross-validated Sharpe from 0.57 to 3.52 on 10,000 synthetic sessions."},{title:"START Hack Munich 2026 — 3rd Place",period:"Nov. 2026",context:"revel8 Challenge · OnlyChuds",organization:"OnlyChuds",projectId:"onlychuds-agentic-social-honey-pot",description:"Placed 3rd in the revel8 challenge with a simulator of social-engineering attacks: six AI agents coordinated by a deterministic state machine, with 131 automated tests and a live dashboard."},{title:"TUM.ai EHL Finale",period:"Oct. 2026",context:"BMW Group Challenge · Munich",description:"Took part in the finale of the European Hackathon League (EHL), founded by TUM.ai, with an agentic AI product requirements platform for the BMW Group challenge."},{title:"AI & Cyber @ TU Sofia — Best Project Award",period:"Nov. 2025",context:"Technical University of Sofia · BIP",description:"Awarded Best Project for building a BERT-based spam detection model in a multicultural engineering team."},{title:"Innovation Labs",period:"Mar. 2024",context:"National Start-Up Accelerator · Romania",description:"Qualified for the national start-up accelerator from a nationwide hackathon, leading product mockups and financial analysis."},{title:"JunctionX Budapest",period:"Nov. 2023",context:"International 48-Hour Hackathon · Budapest",description:"Competed in an international 48-hour engineering hackathon building a rapid software prototype under tight deadlines."},{title:"Cloudflight Coding Contest",period:"38th & 39th Editions",context:"Algorithmic Programming Competition",description:"Competed in the 38th and 39th editions solving timed algorithmic and optimization challenges."},{title:"First Tech Challenge",period:"2018 & 2019 Seasons",context:"Competitive Robotics · National Stage",description:"Reached the national stage across two consecutive seasons in high-school competitive robotics."}],Gi=[{organization:"Erasmus Student Network (ESN Cluj-Napoca)",role:"Volunteer",period:"Sept. 2025 – Jul. 2026",description:"Supported incoming international exchange students with academic onboarding, logistics, and community events."},{organization:"NASA Space Apps Challenge Cluj-Napoca",role:"Organizer & Volunteer",period:"Oct. 2025",description:"Co-organized and supported participants during the local Cluj-Napoca edition of the global space and earth-science hackathon."},{organization:"EUT+ Week — TUCN",role:"Event Volunteer",period:"Oct. 2025",description:"Assisted with event coordination and hosting during the European University of Technology alliance week in Cluj-Napoca."}],Vi=[{domain:"Languages",items:["Python","Java","C / C++","SQL","VHDL","Dart","TypeScript / JavaScript","HTML / CSS"]},{domain:"ML & Data Science",items:["PyTorch","Transformers (BERT · DINOv3)","ResUNet","XGBoost","Scikit-learn","LIME","LLM Integration (Phi-3)","3D Medical Imaging (OCT)","Jupyter"]},{domain:"Backend & Cloud",items:["Spring Boot","FastAPI","Flask","RabbitMQ","WebSockets","PostgreSQL","REST APIs & Swagger","Vaadin","JavaFX","Flutter","JUnit","Git"]},{domain:"Tools, Hardware & Graphics",items:["OpenGL","Blender","FPGA & Digital Logic","Embedded C++","Docker","Linux","Agile / Scrum","QA & Mainframe Workflows"]}];function Xi(){return ni}function ai(r){return r.projectIds.map(e=>ii(e)).filter(e=>e!==void 0)}function ii(r){return Ni.find(e=>e.id===r)}const Wi=["a[href]","button:not([disabled])","input:not([disabled])","select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(", ");function ye(r){return r.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Mr(r){try{const e=new URL(r,window.location.origin);return e.protocol==="https:"||e.protocol==="http:"?e.href:null}catch{return null}}function qi(r,e="Related Repositories"){if(!r||r.length===0)return"";const t=r.map(n=>{const a=Mr(n.url);return a?`<a class="project-modal-secondary-pill" href="${ye(a)}" target="_blank" rel="noopener noreferrer">${ye(n.label)}<span class="sr-only"> (opens in new tab)</span></a>`:""}).filter(Boolean).join("");return t?`
    <div class="project-modal-secondary">
      <span class="project-modal-secondary-label">${ye(e)}</span>
      <div class="project-modal-secondary-list">${t}</div>
    </div>
  `:""}function Yi(r){const e=[];if(r.placement){const t=r.placementRank?` data-rank="${r.placementRank}"`:"";e.push(`<span class="org-project-badge"${t}>${ye(r.placement)}</span>`)}return r.license&&e.push(`<span class="org-project-badge is-license">${ye(r.license)}</span>`),e.length===0?"":`<div class="project-modal-badges">${e.join("")}</div>`}function Qi(r){return!r.metrics||r.metrics.length===0?"":`<dl class="org-project-metrics project-modal-metrics">${r.metrics.map(t=>`
        <div class="org-project-metric">
          <dt class="org-project-metric-label">${ye(t.label)}</dt>
          <dd class="org-project-metric-value tabular-nums">${ye(t.value)}</dd>
        </div>
      `).join("")}</dl>`}function Ji(r){const e=r.repoUrl?Mr(r.repoUrl):null,t=r.paperUrl?Mr(r.paperUrl):null,n=r.demoUrl?Mr(r.demoUrl):null,a=r.organizationUrl?Mr(r.organizationUrl):null,i=[];if(e&&i.push(`<a class="project-modal-repo-btn" href="${ye(e)}" target="_blank" rel="noopener noreferrer"><span>View Repository on GitHub</span><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10L10 4M5 4H10V9" /></svg><span class="sr-only"> (opens in new tab)</span></a>`),t){const g=r.paperLabel??"Read Published Paper (DOI)";i.push(`<a class="project-modal-demo-btn" href="${ye(t)}" target="_blank" rel="noopener noreferrer"><span>${ye(g)}</span><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10L10 4M5 4H10V9" /></svg><span class="sr-only"> (opens in new tab)</span></a>`)}if(n){const g=r.demoLabel??"Watch Demo Video";i.push(`<a class="project-modal-demo-btn" href="${ye(n)}" target="_blank" rel="noopener noreferrer"><span>${ye(g)}</span><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3.5L10.5 7L5 10.5V3.5Z" /></svg><span class="sr-only"> (opens in new tab)</span></a>`)}if(a){const g=`${r.organization??"OnlyChuds"} on GitHub`;i.push(`<a class="project-modal-org-btn" href="${ye(a)}" target="_blank" rel="noopener noreferrer"><span>${ye(g)}</span><span aria-hidden="true">↗</span><span class="sr-only"> (opens in new tab)</span></a>`)}const o=i.length>0?`<div class="project-modal-links-row">${i.join("")}</div>`:"",s=e?"":'<p class="project-modal-status-note">Private or academic repository — architectural details documented above.</p>',f=qi(r.secondaryLinks,r.secondaryLinksLabel);return`
    <section class="project-modal-section project-modal-links" aria-labelledby="modal-links-title">
      <h3 id="modal-links-title" class="project-modal-heading">Verified Links</h3>
      <div class="project-modal-links-body">
        ${o}
        ${s}
        ${f}
      </div>
    </section>
  `}function Ki(r){const e=r.highlights.map(o=>`<li>${ye(o)}</li>`).join(""),t=r.stack.map(o=>`<li class="project-modal-tag">${ye(o)}</li>`).join(""),n=r.organization?`<span class="project-modal-org">${ye(r.organization)}</span><span class="project-modal-meta-sep" aria-hidden="true">/</span>`:"",a=Yi(r),i=Qi(r);return`
    <div class="project-modal-backdrop" data-close-modal="true" aria-hidden="true"></div>
    <div
      class="project-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      tabindex="-1"
    >
      <div class="project-modal-topbar">
        <div class="project-modal-meta">
          ${n}
          <span class="project-modal-category">${ye(r.category)}</span>
          <span class="project-modal-meta-sep" aria-hidden="true">/</span>
          <span class="project-modal-context">${ye(r.context)}</span>
        </div>
        <button
          type="button"
          class="modal-close-btn"
          data-close-modal="true"
          aria-label="Close project details"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true">
            <path d="M4 4L14 14M14 4L4 14" />
          </svg>
        </button>
      </div>

      ${a}
      <h2 id="modal-project-title" class="project-modal-title">${ye(r.title)}</h2>
      <p class="project-modal-summary">${ye(r.summary)}</p>
      ${i}

      <section class="project-modal-section" aria-labelledby="modal-arch-title">
        <h3 id="modal-arch-title" class="project-modal-heading">Architecture &amp; Implementation</h3>
        <p class="project-modal-architecture">${ye(r.architecture)}</p>
      </section>

      <section class="project-modal-section" aria-labelledby="modal-highlights-title">
        <h3 id="modal-highlights-title" class="project-modal-heading">Key Highlights</h3>
        <ul class="project-modal-highlights">${e}</ul>
      </section>

      <section class="project-modal-section" aria-labelledby="modal-stack-title">
        <h3 id="modal-stack-title" class="project-modal-heading">Tech Stack</h3>
        <ul class="project-modal-stack">${t}</ul>
      </section>

      ${Ji(r)}
    </div>
  `}function wa(r){return Array.from(r.querySelectorAll(Wi)).filter(e=>!e.hasAttribute("disabled")&&e.getAttribute("aria-hidden")!=="true")}function Zi(r){let e=!1,t=null;const n=()=>r.querySelector(".project-modal"),a=()=>{if(!e)return;e=!1,document.removeEventListener("keydown",i),document.removeEventListener("focusin",o),r.removeAttribute("data-modal-open"),r.innerHTML="",document.querySelector('[data-modal-open="true"]')||document.body.classList.remove("modal-open");const g=t;t=null,g&&g.isConnected&&g.focus({preventScroll:!0})},i=g=>{if(!e)return;if(g.key==="Escape"){g.preventDefault(),a();return}if(g.key!=="Tab")return;const u=n();if(!u)return;const w=wa(u);if(w.length===0){g.preventDefault(),u.focus({preventScroll:!0});return}const b=w[0],d=w[w.length-1],c=document.activeElement;if(g.shiftKey){(c===b||c===u||!u.contains(c))&&(g.preventDefault(),d.focus({preventScroll:!0}));return}(c===d||!u.contains(c))&&(g.preventDefault(),b.focus({preventScroll:!0}))},o=g=>{if(!e)return;const u=n();u&&g.target instanceof Node&&!u.contains(g.target)&&(wa(u)[0]??u).focus({preventScroll:!0})};return r.addEventListener("click",g=>{if(!e||!(g.target instanceof Element))return;const u=g.target.closest('[data-close-modal="true"]');u&&r.contains(u)&&a()}),{open:g=>{var d;const u=ii(g);if(!u)return;e||(t=document.activeElement instanceof HTMLElement?document.activeElement:null),e=!0,r.innerHTML=Ki(u),r.setAttribute("data-modal-open","true"),document.body.classList.add("modal-open"),document.addEventListener("keydown",i),document.addEventListener("focusin",o);const w=r.querySelector(".modal-close-btn"),b=n();(d=w??b)==null||d.focus({preventScroll:!0})},close:a,isOpen:()=>e}}const br=Sn.find(r=>r.id==="onlychuds"),oi=(br==null?void 0:br.url)??"https://github.com/OnlyChuds",bn=(br==null?void 0:br.handle)??"github.com/OnlyChuds",eo=.018,to=.016,xa=.004,Ca=.972,ro=.028;let vr=null;function L(r){return r.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function zr(r){return Math.max(0,Math.min(1,r))}function kt(r){const e=zr(r);return e*e*(3-2*e)}function si(r){let e=L(r.before);e.includes("Răzvan-Claudiu ")&&(e=e.replace("Răzvan-Claudiu ",'<span class="nowrap-phrase">Răzvan-Claudiu</span> '));const t=L(r.italic),n=r.after?L(r.after):"";return`<span class="reveal-line"><span>${e}<em>${t}</em>${n}</span></span>`}function no(r){switch(r.role){case"identity":return`
        <div class="scroll-cue" aria-hidden="true">
          <span class="scroll-cue-label">Scroll to explore</span>
          <span class="scroll-cue-line"></span>
        </div>
      `;case"architecture":return`
        <div class="pillar-callouts" aria-label="Core engineering disciplines">
          ${ti.map(e=>`
              <div class="pillar-callout pillar-callout--${e.side}" data-side="${e.side}">
                <span class="pillar-index">${L(e.index)}</span>
                <span class="pillar-title">${L(e.title)}</span>
                <span class="pillar-detail">${L(e.detail)}</span>
                <span class="pillar-rule" aria-hidden="true"></span>
              </div>
            `).join("")}
        </div>
      `;case"trajectory":return`
        <div class="milestone-callouts" aria-label="Engineering and academic milestones">
          ${qn.map((e,t)=>`
              <article
                class="milestone-callout milestone-callout--${e.side}"
                data-milestone-index="${t}"
                data-milestone-id="${L(e.id)}"
                data-side="${e.side}"
                data-center="${e.progressCenter}"
              >
                <span class="milestone-period">${L(e.period)}</span>
                <h3 class="milestone-organization">${L(e.organization)}</h3>
                <p class="milestone-role">${L(e.role)}</p>
                <p class="milestone-detail">${L(e.detail)}</p>
              </article>
            `).join("")}
        </div>
      `;case"onlychuds":return`
        <div class="onlychuds-strip">
          <div class="onlychuds-strip-list" role="group" aria-label="OnlyChuds collective projects">
            ${Yn.map(e=>`
                <button
                  type="button"
                  class="onlychuds-strip-btn"
                  data-onlychuds-project="${L(e.projectId)}"
                  data-onlychuds-node="${e.nodeIndex}"
                  tabindex="-1"
                  aria-label="${L(`${e.indexLabel} · ${e.badge} — ${e.title}. Inspect project`)}"
                >
                  <span class="onlychuds-tab-meta">${L(e.indexLabel)} · ${L(e.badge)}</span>
                  <span class="onlychuds-tab-title">${L(e.title)}</span>
                </button>
              `).join("")}
            <a
              class="onlychuds-org-link"
              href="${L(oi)}"
              target="_blank"
              rel="noopener noreferrer"
              tabindex="-1"
              aria-label="${L(`Open ${bn} on GitHub (opens in new tab)`)}"
            >
              <span>${L(bn)}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <p class="onlychuds-hint">Select a project node or button to inspect architecture</p>
        </div>
      `;case"works":return`
        <div class="gallery-strip">
          <div class="gallery-strip-list" role="group" aria-label="Selected engineering works">
            ${Qn.map((e,t)=>`
                <button
                  type="button"
                  class="gallery-strip-btn"
                  data-project-id="${L(e.projectId)}"
                  data-panel-index="${t}"
                  tabindex="-1"
                  aria-label="${L(`${e.indexLabel} ${e.shortTitle} — ${e.subtitle}. Inspect project`)}"
                >
                  <span class="gallery-tab-index">${L(e.indexLabel)}</span>
                  <span class="gallery-strip-title">${L(e.shortTitle)}</span>
                </button>
              `).join("")}
          </div>
          <p class="gallery-hint">Select a glass plate or button to inspect architecture</p>
        </div>
      `;case"horizon":return`
        <div class="recognition-strip" role="list" aria-label="Awards and community recognition">
          ${ri.map(e=>`<span class="recognition-item" role="listitem">${L(e)}</span>`).join("")}
        </div>
      `;case"research":case"systems":return""}}function ao(){return`
    <svg class="fallback-motif fallback-motif--ring" viewBox="0 0 220 220" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="motif-ring-aura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#9B87F5" stop-opacity="0.38" />
          <stop offset="48%" stop-color="#6E56CF" stop-opacity="0.18" />
          <stop offset="82%" stop-color="#18142C" stop-opacity="0.06" />
          <stop offset="100%" stop-color="#07070D" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="motif-prism-edge" x1="18%" y1="10%" x2="82%" y2="90%">
          <stop offset="0%" stop-color="#ECEAF4" stop-opacity="0.86" />
          <stop offset="35%" stop-color="#C4B5FD" stop-opacity="0.72" />
          <stop offset="70%" stop-color="#9B87F5" stop-opacity="0.46" />
          <stop offset="100%" stop-color="#6E56CF" stop-opacity="0.78" />
        </linearGradient>
        <linearGradient id="motif-prism-facet" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#C4B5FD" stop-opacity="0.22" />
          <stop offset="50%" stop-color="#6E56CF" stop-opacity="0.10" />
          <stop offset="100%" stop-color="#18142C" stop-opacity="0.36" />
        </linearGradient>
        <linearGradient id="motif-specular-arc" x1="10%" y1="0%" x2="90%" y2="100%">
          <stop offset="0%" stop-color="#ECEAF4" stop-opacity="0.92" />
          <stop offset="45%" stop-color="#C4B5FD" stop-opacity="0.56" />
          <stop offset="100%" stop-color="#9B87F5" stop-opacity="0" />
        </linearGradient>
      </defs>
      <circle cx="110" cy="110" r="102" fill="url(#motif-ring-aura)" />
      <circle cx="110" cy="110" r="95" stroke="rgba(157, 154, 181, 0.24)" stroke-width="1" />
      <circle cx="110" cy="110" r="88" stroke="rgba(196, 181, 253, 0.16)" stroke-width="0.75" />
      <circle cx="110" cy="110" r="80" stroke="rgba(155, 135, 245, 0.24)" stroke-width="0.75" stroke-dasharray="2 6" />
      <!-- Specular rim arcs -->
      <path d="M 32 58 A 95 95 0 0 1 154 26" stroke="url(#motif-specular-arc)" stroke-width="1.65" stroke-linecap="round" />
      <path d="M 188 162 A 95 95 0 0 1 66 194" stroke="url(#motif-specular-arc)" stroke-width="1.25" stroke-linecap="round" opacity="0.72" />
      <path d="M 48 148 A 74 74 0 0 1 78 44" stroke="rgba(196, 181, 253, 0.42)" stroke-width="1" stroke-linecap="round" />
      <!-- Outer chamfered prism -->
      <polygon
        points="82,40 138,40 180,82 180,138 138,180 82,180 40,138 40,82"
        fill="rgba(24, 20, 44, 0.44)"
        stroke="url(#motif-prism-edge)"
        stroke-width="1.25"
      />
      <!-- Layered chamfered facet planes -->
      <polygon
        points="82,40 138,40 128,66 92,66"
        fill="url(#motif-prism-facet)"
        stroke="rgba(196, 181, 253, 0.26)"
        stroke-width="0.75"
      />
      <polygon
        points="138,40 180,82 154,92 128,66"
        fill="rgba(155, 135, 245, 0.14)"
        stroke="rgba(196, 181, 253, 0.34)"
        stroke-width="0.75"
      />
      <polygon
        points="40,82 82,40 92,66 66,92"
        fill="rgba(236, 234, 244, 0.08)"
        stroke="rgba(236, 234, 244, 0.28)"
        stroke-width="0.75"
      />
      <polygon
        points="180,138 138,180 128,154 154,128"
        fill="rgba(110, 86, 207, 0.16)"
        stroke="rgba(155, 135, 245, 0.26)"
        stroke-width="0.75"
      />
      <polygon
        points="82,180 40,138 66,128 92,154"
        fill="rgba(24, 20, 44, 0.56)"
        stroke="rgba(155, 135, 245, 0.22)"
        stroke-width="0.75"
      />
      <!-- Inner rotated prism bevel -->
      <polygon
        points="110,54 150,70 166,110 150,150 110,166 70,150 54,110 70,70"
        fill="rgba(14, 15, 31, 0.32)"
        stroke="rgba(155, 135, 245, 0.34)"
        stroke-width="0.85"
      />
      <polygon
        points="92,66 128,66 154,92 154,128 128,154 92,154 66,128 66,92"
        fill="rgba(110, 86, 207, 0.12)"
        stroke="rgba(196, 181, 253, 0.52)"
        stroke-width="1"
      />
      <!-- Optical aperture core -->
      <circle cx="110" cy="110" r="30" stroke="rgba(155, 135, 245, 0.62)" stroke-width="1" stroke-dasharray="4 4" />
      <circle cx="110" cy="110" r="18" stroke="rgba(196, 181, 253, 0.32)" stroke-width="0.75" />
      <circle cx="110" cy="110" r="11" fill="rgba(110, 86, 207, 0.32)" stroke="rgba(236, 234, 244, 0.78)" stroke-width="1.15" />
      <circle cx="110" cy="110" r="3.2" fill="#ECEAF4" />
      <g stroke="rgba(196, 181, 253, 0.46)" stroke-width="1">
        <line x1="110" y1="8" x2="110" y2="24" />
        <line x1="110" y1="196" x2="110" y2="212" />
        <line x1="8" y1="110" x2="24" y2="110" />
        <line x1="196" y1="110" x2="212" y2="110" />
        <line x1="161" y1="22" x2="155" y2="32" />
        <line x1="198" y1="59" x2="188" y2="65" />
        <line x1="198" y1="161" x2="188" y2="155" />
        <line x1="161" y1="198" x2="155" y2="188" />
        <line x1="59" y1="198" x2="65" y2="188" />
        <line x1="22" y1="161" x2="32" y2="155" />
        <line x1="22" y1="59" x2="32" y2="65" />
        <line x1="59" y1="22" x2="65" y2="32" />
      </g>
    </svg>
  `}function io(){return`
    <svg class="fallback-motif fallback-motif--strata" viewBox="0 0 280 128" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="motif-strata-glow" cx="50%" cy="46%" r="52%">
          <stop offset="0%" stop-color="#9B87F5" stop-opacity="0.32" />
          <stop offset="55%" stop-color="#6E56CF" stop-opacity="0.14" />
          <stop offset="100%" stop-color="#0E0F1F" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="motif-strata-wave" x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stop-color="#6E56CF" stop-opacity="0.24" />
          <stop offset="50%" stop-color="#C4B5FD" stop-opacity="0.88" />
          <stop offset="100%" stop-color="#9B87F5" stop-opacity="0.28" />
        </linearGradient>
        <linearGradient id="motif-strata-fill" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stop-color="#9B87F5" stop-opacity="0.22" />
          <stop offset="100%" stop-color="#0E0F1F" stop-opacity="0" />
        </linearGradient>
      </defs>
      <ellipse cx="140" cy="60" rx="122" ry="48" fill="url(#motif-strata-glow)" />
      <polygon
        points="20,16 260,16 270,26 270,102 260,112 20,112 10,102 10,26"
        stroke="rgba(157, 154, 181, 0.22)"
        stroke-width="1"
      />
      <path d="M16 90 C 70 86, 108 56, 140 54 C 172 52, 210 84, 264 90 L 264 106 L 16 106 Z" fill="url(#motif-strata-fill)" />
      <path d="M16 90 C 70 86, 108 56, 140 54 C 172 52, 210 84, 264 90" stroke="url(#motif-strata-wave)" stroke-width="1.4" />
      <path d="M16 74 C 76 72, 104 42, 140 40 C 176 38, 204 72, 264 74" stroke="rgba(155, 135, 245, 0.52)" stroke-width="1.1" />
      <path d="M16 58 C 82 58, 108 28, 140 26 C 172 24, 198 58, 264 58" stroke="rgba(196, 181, 253, 0.34)" stroke-width="1" stroke-dasharray="3 4" />
      <line x1="140" y1="16" x2="140" y2="112" stroke="rgba(196, 181, 253, 0.28)" stroke-width="1" />
      <g stroke="rgba(157, 154, 181, 0.32)" stroke-width="1">
        <line x1="56" y1="106" x2="56" y2="112" />
        <line x1="98" y1="106" x2="98" y2="112" />
        <line x1="182" y1="106" x2="182" y2="112" />
        <line x1="224" y1="106" x2="224" y2="112" />
      </g>
      <circle cx="140" cy="40" r="6" fill="rgba(110, 86, 207, 0.35)" stroke="#C4B5FD" stroke-width="1" />
      <circle cx="140" cy="40" r="2.2" fill="#ECEAF4" />
    </svg>
  `}function oo(){return`
    <svg class="fallback-motif fallback-motif--lattice" viewBox="0 0 260 128" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="motif-lattice-glow" cx="30%" cy="50%" r="55%">
          <stop offset="0%" stop-color="#9B87F5" stop-opacity="0.30" />
          <stop offset="55%" stop-color="#6E56CF" stop-opacity="0.14" />
          <stop offset="100%" stop-color="#07070D" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="motif-lattice-bus" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#9B87F5" stop-opacity="0.78" />
          <stop offset="100%" stop-color="#C4B5FD" stop-opacity="0.32" />
        </linearGradient>
      </defs>
      <circle cx="64" cy="64" r="56" fill="url(#motif-lattice-glow)" />
      <polygon
        points="34,24 94,24 104,34 104,94 94,104 34,104 24,94 24,34"
        fill="rgba(24, 20, 44, 0.56)"
        stroke="rgba(155, 135, 245, 0.56)"
        stroke-width="1.2"
      />
      <polygon
        points="46,38 82,38 90,46 90,82 82,90 46,90 38,82 38,46"
        fill="rgba(110, 86, 207, 0.16)"
        stroke="rgba(196, 181, 253, 0.68)"
        stroke-width="1"
      />
      <g stroke="rgba(196, 181, 253, 0.42)" stroke-width="1">
        <line x1="48" y1="16" x2="48" y2="24" />
        <line x1="64" y1="16" x2="64" y2="24" />
        <line x1="80" y1="16" x2="80" y2="24" />
        <line x1="48" y1="104" x2="48" y2="112" />
        <line x1="64" y1="104" x2="64" y2="112" />
        <line x1="80" y1="104" x2="80" y2="112" />
      </g>
      <path d="M104 64 H 178 M132 64 C 154 64, 158 34, 192 34 M132 64 C 154 64, 158 94, 192 94" stroke="url(#motif-lattice-bus)" stroke-width="1.15" />
      <circle cx="204" cy="34" r="11" fill="rgba(24, 20, 44, 0.72)" stroke="rgba(196, 181, 253, 0.64)" stroke-width="1.1" />
      <circle cx="222" cy="64" r="15" fill="rgba(110, 86, 207, 0.22)" stroke="rgba(155, 135, 245, 0.72)" stroke-width="1.2" />
      <circle cx="204" cy="94" r="11" fill="rgba(24, 20, 44, 0.72)" stroke="rgba(110, 86, 207, 0.78)" stroke-width="1.1" />
      <circle cx="204" cy="34" r="2.5" fill="#C4B5FD" />
      <circle cx="222" cy="64" r="3" fill="#ECEAF4" />
      <circle cx="204" cy="94" r="2.5" fill="#9B87F5" />
    </svg>
  `}function so(){return`
    <svg class="fallback-motif fallback-motif--horizon" viewBox="0 0 320 104" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="motif-horizon-aura" cx="50%" cy="76%" r="55%">
          <stop offset="0%" stop-color="#9B87F5" stop-opacity="0.34" />
          <stop offset="48%" stop-color="#6E56CF" stop-opacity="0.14" />
          <stop offset="100%" stop-color="#07070D" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="motif-horizon-arc" x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stop-color="#6E56CF" stop-opacity="0.12" />
          <stop offset="50%" stop-color="#C4B5FD" stop-opacity="0.88" />
          <stop offset="100%" stop-color="#6E56CF" stop-opacity="0.12" />
        </linearGradient>
      </defs>
      <ellipse cx="160" cy="78" rx="140" ry="48" fill="url(#motif-horizon-aura)" />
      <path d="M18 78 Q 160 12 302 78" stroke="url(#motif-horizon-arc)" stroke-width="1.35" />
      <path d="M52 78 Q 160 36 268 78" stroke="rgba(155, 135, 245, 0.42)" stroke-width="1" stroke-dasharray="4 5" />
      <polygon
        points="116,78 144,50 176,50 204,78"
        fill="rgba(24, 20, 44, 0.42)"
        stroke="rgba(196, 181, 253, 0.34)"
        stroke-width="1"
      />
      <line x1="16" y1="78" x2="304" y2="78" stroke="rgba(157, 154, 181, 0.34)" stroke-width="1" />
      <g stroke="rgba(196, 181, 253, 0.42)" stroke-width="1">
        <line x1="160" y1="16" x2="160" y2="26" />
        <line x1="92" y1="38" x2="96" y2="46" />
        <line x1="228" y1="38" x2="224" y2="46" />
      </g>
      <circle cx="160" cy="45" r="7" fill="rgba(110, 86, 207, 0.34)" stroke="rgba(196, 181, 253, 0.68)" stroke-width="1" />
      <circle cx="160" cy="45" r="2.6" fill="#ECEAF4" />
    </svg>
  `}function lo(r,e,t){const n=r.role==="identity",a="h2",i=r.role==="architecture"||r.role==="trajectory"||r.role==="onlychuds"||r.role==="works"||r.role==="horizon",o=`
    <p class="fallback-eyebrow">${L(r.chapter)} / ${t} · ${L(r.label)}</p>
    <${a} class="fallback-headline">${si(r.headline)}</${a}>
    <div class="fallback-copy">
      ${r.copy.map(u=>`<p>${L(u)}</p>`).join("")}
    </div>
  `;let s="",f="";switch(r.role){case"identity":f=`<div class="fallback-visual" aria-hidden="true">${ao()}</div>`;break;case"architecture":s=`
        <div class="fallback-pillars" aria-label="Core engineering disciplines">
          ${ti.map(u=>`
              <div class="fallback-pillar-card">
                <span class="pillar-index">${L(u.index)}</span>
                <h3 class="pillar-title">${L(u.title)}</h3>
                <p class="pillar-detail">${L(u.detail)}</p>
              </div>
            `).join("")}
        </div>
      `;break;case"trajectory":s=`
        <div class="fallback-milestones" aria-label="Engineering and academic milestones">
          ${qn.map(u=>`
              <article class="fallback-milestone-card">
                <span class="milestone-period">${L(u.period)}</span>
                <h3 class="milestone-organization">${L(u.organization)}</h3>
                <p class="milestone-role">${L(u.role)}</p>
                <p class="milestone-detail">${L(u.detail)}</p>
              </article>
            `).join("")}
        </div>
      `;break;case"research":f=`<div class="fallback-visual" aria-hidden="true">${io()}</div>`;break;case"systems":f=`<div class="fallback-visual" aria-hidden="true">${oo()}</div>`;break;case"onlychuds":s=`
        <div class="fallback-onlychuds" role="group" aria-label="OnlyChuds collective projects">
          <div class="fallback-onlychuds-grid">
            ${Yn.map(u=>`
                <button
                  type="button"
                  class="fallback-project-btn fallback-onlychuds-btn"
                  data-project-id="${L(u.projectId)}"
                  data-onlychuds-project="${L(u.projectId)}"
                  data-onlychuds-node="${u.nodeIndex}"
                  aria-label="${L(`${u.indexLabel} · ${u.badge} — ${u.title}. Inspect project`)}"
                >
                  <span class="fallback-index">${L(u.indexLabel)} · ${L(u.badge)}</span>
                  <span class="fallback-project-title">${L(u.title)}</span>
                </button>
              `).join("")}
          </div>
          <a
            class="onlychuds-org-link fallback-onlychuds-org-link"
            href="${L(oi)}"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="${L(`Open ${bn} on GitHub (opens in new tab)`)}"
          >
            <span>${L(bn)}</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      `;break;case"works":s=`
        <div class="fallback-gallery" role="group" aria-label="Selected engineering works">
          ${Qn.map(u=>`
              <button
                type="button"
                class="fallback-project-btn"
                data-project-id="${L(u.projectId)}"
                aria-label="${L(`${u.indexLabel} ${u.shortTitle} — ${u.subtitle}. Inspect project`)}"
              >
                <span class="fallback-index">${L(u.indexLabel)} · ${L(u.category)}</span>
                <span class="fallback-project-title">${L(u.shortTitle)}</span>
                <span class="fallback-project-subtitle">${L(u.subtitle)}</span>
              </button>
            `).join("")}
        </div>
      `;break;case"horizon":s=`
        <div class="fallback-recognition" role="list" aria-label="Awards and community recognition">
          ${ri.map(u=>`<span class="recognition-item" role="listitem">${L(u)}</span>`).join("")}
        </div>
        <div class="fallback-visual" aria-hidden="true">${so()}</div>
      `;break}return`
    <article
      class="${["fallback-chapter",`fallback-chapter--${L(r.role)}`,n?"fallback-chapter--hero":"",i?"fallback-chapter--wide":""].filter(Boolean).join(" ")}"
      data-scene-index="${e}"
      data-scene-role="${L(r.role)}"
    >
      <div class="fallback-chapter-inner">
        <div class="fallback-meta">
          ${o}
          ${s}
        </div>
        ${f}
      </div>
    </article>
  `}function co(r){const e=document.getElementById("film-stage");if(!e)return;const t=zr(r),n=e.getBoundingClientRect().top+window.scrollY,a=Math.max(0,e.offsetHeight-window.innerHeight),i=window.matchMedia("(prefers-reduced-motion: reduce)").matches;window.scrollTo({top:n+a*t,behavior:i?"auto":"smooth"})}function uo(r){const e=document.querySelector(".chrome-progress");if(!e)return[];e.removeAttribute("aria-hidden"),e.setAttribute("role","navigation"),e.setAttribute("aria-label","Film chapters"),e.querySelectorAll(".chrome-tick").forEach(n=>n.remove());const t=e.querySelector("#chapter-fill")??document.getElementById("chapter-fill");return t&&t.setAttribute("aria-hidden","true"),Re.map((n,a)=>{const i=Math.max(.01,n.end-n.start),o=document.createElement("button");o.type="button",o.className="chrome-tick",n.role==="identity"&&(o.classList.add("is-active"),o.setAttribute("aria-current","step")),o.style.flexGrow=i.toFixed(4),o.dataset.sceneIndex=String(a),o.dataset.sceneRole=n.role,o.setAttribute("aria-label",`${n.chapter} / ${n.label}`),o.title=`${n.chapter} · ${n.label}`;const s=zr((n.start+n.end)*.5);return o.addEventListener("click",()=>{r?r(s):co(s)}),e.appendChild(o),o})}function li(r,e){const t=Array.from(r.querySelectorAll(".scene-overlay")),n=t.map(H=>H.querySelector(".scene-copy-anchor")),a=t.map(H=>H.querySelector(".scene-eyebrow")),i=t.map(H=>H.querySelector(".reveal-line > span")),o=t.map(H=>H.querySelector(".scene-copy")),s=Re.find(H=>H.role==="architecture"),f=(s==null?void 0:s.start)??.11,g=(s==null?void 0:s.end)??.23,u=Math.max(.06,g-f),w=r.querySelector('.scene-overlay--architecture, [data-scene-role="architecture"]')??null,b=w?Array.from(w.querySelectorAll(".pillar-callout")):[],d=Math.max(1,b.length),c=f+u*.14,p=u*.08,k=u*.2,A=u*.16,T=u*.04,x=g-.008-A-(d-1)*T,$=b.map((H,U)=>U),S=b.map((H,U)=>H.classList.contains("pillar-callout--right")||H.dataset.side==="right"||!H.classList.contains("pillar-callout--left")&&U%2===1?12:-12),v=Re.find(H=>H.role==="trajectory"),M=(v==null?void 0:v.start)??.23,N=(v==null?void 0:v.end)??.37,C=Array.from(r.querySelectorAll(".milestone-callout")),J=C.map((H,U)=>{var re;const te=Number(H.dataset.center);return Number.isFinite(te)?te:((re=qn[U])==null?void 0:re.progressCenter)??(M+N)*.5}),P=Array.from(r.querySelectorAll(".gallery-strip-btn")),be=Array.from(r.querySelectorAll(".onlychuds-strip-btn")),ae=r.querySelector(".onlychuds-strip .onlychuds-org-link"),ie=e??Array.from(document.querySelectorAll(".chrome-progress .chrome-tick"));return{hudRoot:r,overlays:t,copyAnchors:n,eyebrows:a,headlineSpans:i,copyBlocks:o,overlayOpacityStr:new Array(t.length).fill(""),overlayTransformStr:new Array(t.length).fill(""),overlayVisible:new Array(t.length).fill(null),overlayActive:new Array(t.length).fill(null),eyebrowTransformStr:new Array(t.length).fill(""),eyebrowOpacityStr:new Array(t.length).fill(""),headlineSpanTransformStr:new Array(t.length).fill(""),copyBlockTransformStr:new Array(t.length).fill(""),copyBlockOpacityStr:new Array(t.length).fill(""),pillars:b,pillarIndices:$,pillarDirX:S,pillarOpacityStr:new Array(b.length).fill(""),pillarTransformStr:new Array(b.length).fill(""),pillarVisible:new Array(b.length).fill(null),archStart:f,archEnd:g,pillarInStart:c,pillarInStep:p,pillarInDuration:k,pillarOutStart:x,pillarOutStep:T,pillarOutDuration:A,milestones:C,milestoneCenters:J,milestoneOpacityStr:new Array(C.length).fill(""),milestoneVisible:new Array(C.length).fill(null),milestoneTransformStr:new Array(C.length).fill(""),milestoneActive:new Array(C.length).fill(null),trajStart:M,trajEnd:N,galleryBtns:P,onlyChudsBtns:be,onlyChudsOrgLink:ae,chapterTicks:ie,tickActive:new Array(ie.length).fill(null),tickProgressStr:new Array(ie.length).fill(""),chapterIndex:document.getElementById("chapter-index"),chapterName:document.getElementById("chapter-name"),chapterFill:document.getElementById("chapter-fill"),reducedMotionQuery:window.matchMedia("(prefers-reduced-motion: reduce)"),lastProgress:Number.NaN,lastActiveScene:-1,lastIsWorksActive:null,lastIsOnlyChudsActive:null,lastChapterFillStr:"",lastChapterIndexText:"",lastChapterNameText:"",lastPillarsActive:null,lastMilestoneIndex:-1,lastHoveredIndex:-2,lastHudTailOpacity:""}}function po(r,e,t,n,a){const i=typeof t=="function"?{...a,onSelectWork:t,onHoverWork:a==null?void 0:a.onHoverWork}:t,o=i.onSelectWork,s=i.onHoverWork,f=i.onOnlyChudsSelect??o,g=i.onOnlyChudsHover,u=i.onChapterJump,w=String(Re.length).padStart(2,"0");r.innerHTML=Re.map((p,k)=>{const A=p.role==="identity",T=p.role==="works",m="h2",x=p.eyebrow?L(p.eyebrow):`${L(p.chapter)} / ${L(p.label)}`;return`
      <section
        class="${["scene-overlay",`scene-overlay--${L(p.role)}`,A?"scene-overlay--hero":"",T?"scene-overlay--gallery":"",A?"is-active":""].filter(Boolean).join(" ")}"
        data-scene-index="${k}"
        data-scene="${k+1}"
        data-scene-id="${L(p.id)}"
        data-scene-role="${L(p.role)}"
        aria-hidden="${A?"false":"true"}"
      >
        <div class="scene-copy-anchor">
          <p class="scene-eyebrow">${x}</p>
          <${m} class="scene-headline">${si(p.headline)}</${m}>
          <div class="scene-copy">
            ${p.copy.map(S=>`<p>${L(S)}</p>`).join("")}
          </div>
        </div>
        ${no(p)}
      </section>
    `}).join(""),e.innerHTML=`
    <div class="fallback-narrative">
      ${Re.map((p,k)=>lo(p,k,w)).join("")}
    </div>
  `;const b=uo(u);vr=li(r,b),vr.galleryBtns.forEach((p,k)=>{var T;const A=p.dataset.projectId??((T=Qn[k])==null?void 0:T.projectId)??"";p.addEventListener("click",()=>{A&&(o==null||o(A))}),p.addEventListener("mouseenter",()=>{s==null||s(k)}),p.addEventListener("focus",()=>{s==null||s(k)}),p.addEventListener("mouseleave",()=>{s==null||s(-1)}),p.addEventListener("blur",()=>{s==null||s(-1)})}),vr.onlyChudsBtns.forEach((p,k)=>{const A=Yn[k],T=p.dataset.onlychudsProject??(A==null?void 0:A.projectId)??"",m=Number(p.dataset.onlychudsNode),x=Number.isFinite(m)?m:(A==null?void 0:A.nodeIndex)??-1;p.addEventListener("click",()=>{T&&(f==null||f(T))}),p.addEventListener("pointerenter",()=>{g==null||g(x)}),p.addEventListener("focus",()=>{g==null||g(x)}),p.addEventListener("pointerleave",()=>{g==null||g(-1)}),p.addEventListener("blur",()=>{g==null||g(-1)})}),Array.from(e.querySelectorAll(".fallback-project-btn:not(.fallback-onlychuds-btn)")).forEach(p=>{const k=p.dataset.projectId??"";p.addEventListener("click",()=>{k&&(o==null||o(k))})}),Array.from(e.querySelectorAll(".fallback-onlychuds-btn")).forEach(p=>{const k=p.dataset.onlychudsProject??p.dataset.projectId??"";p.addEventListener("click",()=>{k&&(f==null||f(k))})}),Qt(0,-1)}function Qt(r,e=-1){if(!vr){const o=document.getElementById("film-hud");if(!o)return;vr=li(o)}const t=vr,n=Number.isFinite(r)?zr(r):0,a=n!==t.lastProgress,i=e!==t.lastHoveredIndex;if(!(!a&&!i)){if(a){t.lastProgress=n;let o=Re.length-1;for(let c=0;c<Re.length;c+=1){const p=Re[c],k=c===Re.length-1;if(n>=p.start&&(k?n<=p.end:n<p.end)){o=c;break}}const s=o!==t.lastActiveScene,f=t.reducedMotionQuery.matches;for(let c=0;c<t.overlays.length;c+=1){const p=t.overlays[c],k=Re[c];if(!k)continue;const A=c===0,T=c===Re.length-1,m=A?0:k.start+xa,x=T?1:k.end-xa,$=c===o;let S=0,v=0,M=0;n>=m&&n<=x?(S=A?1:kt((n-m)/eo),v=T?1:kt((x-n)/to),M=Math.min(S,v)):n<m?(S=0,v=1):(S=1,v=0);const N=M===0?"0":M===1?"1":M.toFixed(3);N!==t.overlayOpacityStr[c]&&(p.style.opacity=N,t.overlayOpacityStr[c]=N);const C=t.overlayVisible[c],J=M>.005;if(J!==C&&(p.style.visibility=J?"visible":"hidden",t.overlayVisible[c]=J),J||C!==!1){const P=t.copyAnchors[c];if(P){const l=f?0:(1-S)*20,oe=f?0:(1-v)*-14,ce=l+oe,pe=Math.abs(ce)<.05?0:ce,de=f?1:.985+.015*M,Je=`translate3d(0, ${pe.toFixed(1)}px, 0) scale(${de.toFixed(4)})`;Je!==t.overlayTransformStr[c]&&(P.style.transform=Je,t.overlayTransformStr[c]=Je)}const be=kt(S/.72),ae=kt((S-.1)/.85),ie=v,H=kt((S-.22)/.78),U=t.eyebrows[c];if(U){const l=f?0:(1-be)*10,ce=`translate3d(0, ${(Math.abs(l)<.05?0:l).toFixed(1)}px, 0)`;ce!==t.eyebrowTransformStr[c]&&(U.style.transform=ce,t.eyebrowTransformStr[c]=ce);const pe=Math.min(be,v),de=pe===0?"0":pe===1?"1":pe.toFixed(3);de!==t.eyebrowOpacityStr[c]&&(U.style.opacity=de,t.eyebrowOpacityStr[c]=de)}const te=t.headlineSpans[c];if(te){const l=f?0:(1-ae)*105+(1-ie)*-65,ce=`translate3d(0, ${(Math.abs(l)<.05?0:l).toFixed(1)}%, 0)`;ce!==t.headlineSpanTransformStr[c]&&(te.style.transform=ce,t.headlineSpanTransformStr[c]=ce)}const re=t.copyBlocks[c];if(re){const l=f?0:(1-H)*14,ce=`translate3d(0, ${(Math.abs(l)<.05?0:l).toFixed(1)}px, 0)`;ce!==t.copyBlockTransformStr[c]&&(re.style.transform=ce,t.copyBlockTransformStr[c]=ce);const pe=Math.min(H,v),de=pe===0?"0":pe===1?"1":pe.toFixed(3);de!==t.copyBlockOpacityStr[c]&&(re.style.opacity=de,t.copyBlockOpacityStr[c]=de)}}$!==t.overlayActive[c]&&(p.classList.toggle("is-active",$),p.setAttribute("aria-hidden",$?"false":"true"),p.style.pointerEvents=$?"":"none",t.overlayActive[c]=$)}if(s){const c=Re[o],p=(c==null?void 0:c.role)==="works";if(p!==t.lastIsWorksActive){for(let A=0;A<t.galleryBtns.length;A+=1)t.galleryBtns[A].tabIndex=p?0:-1;t.lastIsWorksActive=p}const k=(c==null?void 0:c.role)==="onlychuds";if(k!==t.lastIsOnlyChudsActive){for(let A=0;A<t.onlyChudsBtns.length;A+=1)t.onlyChudsBtns[A].tabIndex=k?0:-1;t.onlyChudsOrgLink&&(t.onlyChudsOrgLink.tabIndex=k?0:-1),t.lastIsOnlyChudsActive=k}for(let A=0;A<t.chapterTicks.length;A+=1){const T=t.chapterTicks[A],m=A===o;m!==t.tickActive[A]&&(T.classList.toggle("is-active",m),m?T.setAttribute("aria-current","step"):T.removeAttribute("aria-current"),t.tickActive[A]=m)}if(c){const A=`${c.chapter} / ${String(Re.length).padStart(2,"0")}`;t.chapterIndex&&A!==t.lastChapterIndexText&&(t.chapterIndex.textContent=A,t.lastChapterIndexText=A),t.chapterName&&c.label!==t.lastChapterNameText&&(t.chapterName.textContent=c.label,t.lastChapterNameText=c.label)}t.lastActiveScene=o}if(t.chapterFill){const c=`scaleX(${n.toFixed(4)})`;c!==t.lastChapterFillStr&&(t.chapterFill.style.transform=c,t.lastChapterFillStr=c)}for(let c=0;c<t.chapterTicks.length;c+=1){const p=Re[c];if(!p)continue;const k=Math.max(1e-4,p.end-p.start),A=zr((n-p.start)/k),T=A===0?"0":A===1?"1":A.toFixed(3);T!==t.tickProgressStr[c]&&(t.chapterTicks[c].style.setProperty("--tick-progress",T),t.tickProgressStr[c]=T)}if(t.pillars.length>0){const c=t.pillarIndices[t.pillarIndices.length-1]??0,p=t.pillarInStart,k=t.pillarOutStart+c*t.pillarOutStep+t.pillarOutDuration;if(n>=p&&n<=k){for(let T=0;T<t.pillars.length;T+=1){const m=t.pillars[T],x=t.pillarIndices[T],$=t.pillarDirX[T],S=t.pillarInStart+x*t.pillarInStep,v=t.pillarOutStart+x*t.pillarOutStep+t.pillarOutDuration;let M=0;if(n>=S&&n<=v){const ae=kt((n-S)/t.pillarInDuration),ie=kt((v-n)/t.pillarOutDuration);M=Math.min(ae,ie)}const N=M===0?"0":M===1?"1":M.toFixed(3);N!==t.pillarOpacityStr[T]&&(m.style.opacity=N,t.pillarOpacityStr[T]=N);const C=M>.005;C!==t.pillarVisible[T]&&(m.style.visibility=C?"visible":"hidden",t.pillarVisible[T]=C);const J=f?0:(1-M)*$,P=f?0:(1-M)*10,be=`translate3d(${(Math.abs(J)<.05?0:J).toFixed(1)}px, ${(Math.abs(P)<.05?0:P).toFixed(1)}px, 0)`;be!==t.pillarTransformStr[T]&&(m.style.transform=be,t.pillarTransformStr[T]=be)}t.lastPillarsActive=!0}else if(t.lastPillarsActive!==!1){const T=f?"translate3d(0.0px, 0.0px, 0)":"";for(let m=0;m<t.pillars.length;m+=1){const x=t.pillars[m],$=t.pillarDirX[m];t.pillarOpacityStr[m]!=="0"&&(x.style.opacity="0",t.pillarOpacityStr[m]="0"),t.pillarVisible[m]!==!1&&(x.style.visibility="hidden",t.pillarVisible[m]=!1);const S=T||`translate3d(${$.toFixed(1)}px, 10.0px, 0)`;t.pillarTransformStr[m]!==S&&(x.style.transform=S,t.pillarTransformStr[m]=S)}t.lastPillarsActive=!1}}const g=t.trajStart,u=t.trajEnd,w=n>=g&&n<=u;let b=-1;if(w&&t.milestones.length>0){for(let p=0;p<t.milestones.length;p+=1){const k=t.milestoneCenters[p],A=p>0?t.milestoneCenters[p-1]:g,T=p<t.milestoneCenters.length-1?t.milestoneCenters[p+1]:u,m=p===0?g+.008:(A+k)*.5,x=p===t.milestoneCenters.length-1?u-.008:(k+T)*.5;let $=0;if(n>=m&&n<=x){const J=kt((n-m)/.012),P=kt((x-n)/.012);$=Math.min(J,P)}const S=t.milestones[p],v=$>.005;v&&(b=p);const M=$===0?"0":$===1?"1":$.toFixed(3);M!==t.milestoneOpacityStr[p]&&(S.style.opacity=M,t.milestoneOpacityStr[p]=M),v!==t.milestoneVisible[p]&&(S.style.visibility=v?"visible":"hidden",t.milestoneVisible[p]=v);const N=f?0:(1-$)*12,C=`translate3d(0, ${(Math.abs(N)<.05?0:N).toFixed(1)}px, 0)`;C!==t.milestoneTransformStr[p]&&(S.style.transform=C,t.milestoneTransformStr[p]=C),v!==t.milestoneActive[p]&&(S.classList.toggle("is-active",v),t.milestoneActive[p]=v)}t.lastMilestoneIndex=b}else if(t.lastMilestoneIndex!==-2){const c=f?"translate3d(0, 0.0px, 0)":"translate3d(0, 12.0px, 0)";for(let p=0;p<t.milestones.length;p+=1){const k=t.milestones[p];t.milestoneOpacityStr[p]!=="0"&&(k.style.opacity="0",t.milestoneOpacityStr[p]="0"),t.milestoneVisible[p]!==!1&&(k.style.visibility="hidden",t.milestoneVisible[p]=!1),t.milestoneTransformStr[p]!==c&&(k.style.transform=c,t.milestoneTransformStr[p]=c),t.milestoneActive[p]!==!1&&(k.classList.remove("is-active"),t.milestoneActive[p]=!1)}t.lastMilestoneIndex=-2}const d=n>Ca?(1-kt((n-Ca)/ro)).toFixed(3):"";d!==t.lastHudTailOpacity&&(t.hudRoot.style.opacity=d,t.lastHudTailOpacity=d)}if(i){for(let o=0;o<t.galleryBtns.length;o+=1)t.galleryBtns[o].classList.toggle("is-hovered",o===e);t.lastHoveredIndex=e}}}const vn={"oct-3d-drusen":"3d-oct-drusen-evolution-tracking","onlychuds-aluminium-trading-bot":"aluminium-trading-bot","onlychuds-hrt-algo-arena":"hrt-algo-arena","onlychuds-agentic-social-honey-pot":"agentic-social-honeypot","onlychuds-takt-engine":"takt-procurement-agent","energy-management-system":"energy-management-system","icu-los-predictor":"icu-length-of-stay-prediction","ride-sharing-app":"ride-sharing-platform","fpga-mmx-embedded":"fpga-mmx-simd-unit","tropical-grandprix":"tropical-grandprix-opengl"},ho=["ML & AI","Backend & Full-Stack","Systems & Graphics"],fo=["tum-msc","tucn-beng","u-porto","tu-sofia"],go=["ntt-data","bosch-ro"];function Ea(r,e){const t=new Map(e.map((n,a)=>[n,a]));return[...r].sort((n,a)=>{const i=t.get(n.id)??Number.MAX_SAFE_INTEGER,o=t.get(a.id)??Number.MAX_SAFE_INTEGER;return i-o})}function y(r){return r.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ce(r){const e=r.trim();if(!e)return null;if(e.startsWith("./")||e.startsWith("/"))return e;try{const t=new URL(e);return t.protocol==="https:"||t.protocol==="http:"||t.protocol==="mailto:"?t.href:null}catch{return null}}function Jt(r){return r.replace(/^https?:\/\//i,"").replace(/\/+$/,"")}function mo(){const r=y($e.email),e=y(Ce($e.githubUrl)??"#"),t=y(Ce($e.linkedinUrl)??"#"),n=Ce($e.scholarUrl),a=Ce($e.researchGateUrl),i=y(Ce($e.siteUrl)??"#"),o=y(Jt($e.githubUrl)),s=y(Jt($e.siteUrl)),f=y(Jt($e.linkedinUrl)),g=n?`
        <a
          class="cv-action-btn no-print"
          href="${y(n)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google Scholar<span class="sr-only"> (opens in new tab)</span>
        </a>
      `:"",u=a?`
        <a
          class="cv-action-btn no-print"
          href="${y(a)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          ResearchGate<span class="sr-only"> (opens in new tab)</span>
        </a>
      `:"",w=n?`<a href="${y(n)}">${y(Jt(n))}</a>`:"",b=a?`<a href="${y(a)}">${y(Jt(a))}</a>`:"",d=Sn[0],c=d?Ce(d.url):null,p=d&&c?`
        <a
          class="cv-action-btn no-print"
          href="${y(c)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          ${y(d.name)}<span class="sr-only"> (opens in new tab)</span>
        </a>
      `:"",k=d&&c?`<a href="${y(c)}">${y(Jt(d.url))}</a>`:"";return`
    <header class="cv-header">
      <p class="cv-eyebrow">Curriculum Vitae · Engineering &amp; Research</p>
      <h1 class="cv-name">Răzvan-Claudiu <em>Cosma</em></h1>
      <p class="cv-tagline">${y($e.tagline)}</p>
      <p class="cv-location">${y($e.location)}</p>

      <div class="cv-actions">
        <button
          type="button"
          class="cv-action-btn cv-action-primary copy-email-btn"
          data-email="${r}"
        >
          Copy Email <span class="mono-subtle">${r}</span>
        </button>
        <span class="copy-feedback no-print" aria-live="polite"></span>
        <a
          class="cv-action-btn no-print"
          href="${e}"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub<span class="sr-only"> (opens in new tab)</span>
        </a>
        ${p}
        <a
          class="cv-action-btn no-print"
          href="${t}"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn<span class="sr-only"> (opens in new tab)</span>
        </a>
        ${g}
        ${u}
        <a
          class="cv-action-btn no-print"
          href="${y($e.orcidUrl)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          ORCID<span class="sr-only"> (opens in new tab)</span>
        </a>
        <button type="button" class="cv-action-btn print-cv-btn no-print">
          View CV
        </button>
        <a class="cv-action-btn no-print" href="/about/">About</a>
        <a class="cv-action-btn no-print" href="/projects/">All projects</a>
      </div>

      <div class="cv-print-meta print-only" aria-label="Direct contact details">
        <a href="mailto:${r}">${r}</a>
        <span class="tabular-nums">${y($e.phonePrintOnly)}</span>
        <a href="${i}">${s}</a>
        <a href="${e}">${o}</a>
        ${k}
        <a href="${t}">${f}</a>
        ${w}
        ${b}
      </div>
    </header>
  `}function _a(r){const e=y(r.id),t=y(r.kind),n=y(Ce(r.logo)??""),a=!!r.expandedByDefault,i=r.kind==="experience"?"Experience":"Education",o=r.highlights.map(s=>`<li>${y(s)}</li>`).join("");return`
    <article
      class="timeline-entry"
      data-kind="${t}"
      data-timeline-kind="${t}"
      data-timeline-id="${e}"
    >
      <div class="timeline-entry-header">
        <div class="timeline-identity">
          <div class="logo-badge">
            <img
              class="timeline-logo"
              src="${n}"
              alt="${y(r.logoAlt)}"
              width="32"
              height="32"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div class="timeline-heading-group">
            <div class="timeline-org-row">
              <h4 class="timeline-org">${y(r.organization)}</h4>
              <span class="timeline-kind-tag">${i}</span>
            </div>
            <p class="timeline-role">${y(r.roleOrDegree)}</p>
          </div>
        </div>
        <div class="timeline-meta">
          <time class="timeline-period tabular-nums">${y(r.period)}</time>
          <span class="timeline-location">${y(r.location)}</span>
        </div>
      </div>

      <p class="timeline-summary">${y(r.summary)}</p>

      <div class="timeline-details-wrap">
        <button
          type="button"
          class="timeline-toggle"
          aria-expanded="${a?"true":"false"}"
          aria-controls="tl-details-${e}"
        >
          <span class="timeline-toggle-label">${a?"Hide details":"Show details"}</span>
          <span class="sr-only">: ${y(r.organization)}</span>
        </button>
        <ul
          id="tl-details-${e}"
          class="timeline-details timeline-highlights"${a?"":" hidden"}
        >
          ${o}
        </ul>
      </div>
    </article>
  `}function yo(){const r=Ea(Sa.filter(a=>a.kind==="education"),fo),e=Ea(Sa.filter(a=>a.kind==="experience"),go),t=r.map(_a).join(""),n=e.map(_a).join("");return`
    <section id="cv-timeline" class="cv-section" aria-labelledby="cv-timeline-heading">
      <div class="cv-section-header">
        <div class="cv-section-heading-group">
          <span class="cv-section-index tabular-nums" aria-hidden="true">01</span>
          <h2 id="cv-timeline-heading" class="section-heading">Education &amp; Experience</h2>
        </div>
        <div class="filter-bar" role="group" aria-label="Filter timeline entries">
          <button
            type="button"
            class="filter-btn is-active"
            data-timeline-filter="all"
            aria-pressed="true"
          >
            All
          </button>
          <button
            type="button"
            class="filter-btn"
            data-timeline-filter="education"
            aria-pressed="false"
          >
            Education
          </button>
          <button
            type="button"
            class="filter-btn"
            data-timeline-filter="experience"
            aria-pressed="false"
          >
            Experience
          </button>
        </div>
      </div>

      <div class="timeline-list">
        <div class="timeline-group" data-timeline-kind="education">
          <h3 class="timeline-group-heading" data-timeline-kind="education">Education</h3>
          <div class="timeline-group-entries">
            ${t}
          </div>
        </div>
        <div class="timeline-group" data-timeline-kind="experience">
          <h3 class="timeline-group-heading" data-timeline-kind="experience">Experience</h3>
          <div class="timeline-group-entries">
            ${n}
          </div>
        </div>
      </div>
    </section>
  `}function bo(r){const e=Ce(r.githubUrl)??"#";return`
    <li class="org-roster-item">
      <a
        class="org-member-link${r.isSelf?" is-self":""}"
        href="${y(e)}"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span class="org-member-name">${y(r.name)}</span>
        <span class="org-member-handle">${y(r.handle)}</span>
        <span class="sr-only"> (opens in new tab)</span>
      </a>
    </li>
  `}function vo(r){return`
    <button
      type="button"
      class="org-podium-item"
      data-rank="${r.rank}"
      data-open-project="${y(r.projectId)}"
    >
      <span class="org-podium-rank tabular-nums">${y(r.placement)}</span>
      <span class="org-podium-title">${y(r.projectTitle)}</span>
      <span class="org-podium-meta">${y(r.event)} · ${y(r.challenge)}</span>
    </button>
  `}function ko(r,e){const t=y(r.id),n=String(e+1).padStart(2,"0"),a=r.repoSlug??r.id,i=r.repoUrl?Ce(r.repoUrl):null,o=r.demoUrl?Ce(r.demoUrl):null,s=r.placement&&r.placementRank?`<span class="org-project-badge" data-rank="${r.placementRank}">${y(r.placement)}</span>`:r.license?`<span class="org-project-badge is-license">${y(r.license)}</span>`:"",f=r.event&&r.challenge?`${r.event} · ${r.challenge}`:r.context,g=r.metrics&&r.metrics.length>0?`
        <dl class="org-project-metrics">
          ${r.metrics.map(c=>`
                <div class="org-project-metric">
                  <dt class="org-project-metric-label">${y(c.label)}</dt>
                  <dd class="org-project-metric-value tabular-nums">${y(c.value)}</dd>
                </div>
              `).join("")}
        </dl>
      `:"",u=r.stack.map(c=>`<li class="stack-tag">${y(c)}</li>`).join(""),w=i?`
      <a
        class="project-repo-link"
        href="${y(i)}"
        target="_blank"
        rel="noopener noreferrer"
      >
        GitHub<span class="sr-only"> (opens in new tab)</span>
      </a>
    `:"",b=o?`
      <a
        class="org-demo-link"
        href="${y(o)}"
        target="_blank"
        rel="noopener noreferrer"
      >
        Watch Demo<span class="sr-only"> (opens in new tab)</span>
      </a>
    `:"",d=[];return i&&d.push(`<span class="project-url print-only">${y(i)}</span>`),o&&d.push(`<span class="project-url print-only">Demo: ${y(o)}</span>`),`
    <article class="org-project-card" data-project-id="${t}">
      <div class="org-project-top">
        <span class="org-project-slug tabular-nums">${n} · ${y(a)}</span>
        ${s}
      </div>

      <h4 class="org-project-title">
        <button
          type="button"
          class="org-project-title-btn"
          data-open-project="${t}"
        >
          ${y(r.title)}
        </button>
      </h4>

      <p class="org-project-event">${y(f)}</p>
      ${g}
      <p class="org-project-summary">${y(r.summary)}</p>

      <ul class="project-stack org-project-stack" aria-label="Technology stack">
        ${u}
      </ul>

      <footer class="org-project-footer">
        <div class="org-project-actions">
          <button
            type="button"
            class="project-inspect-btn"
            data-open-project="${t}"
          >
            Inspect Architecture
          </button>
          ${vn[r.id]?`<a class="org-demo-link project-page-link no-print" href="/projects/${vn[r.id]}/">Project page<span class="sr-only">: ${y(r.title)}</span></a>`:""}
          ${w}
          ${b}
        </div>
        ${d.join("")}
      </footer>
    </article>
  `}function So(r){const e=ai(r),t=y(Ce(r.url)??"#"),n=r.members.map(bo).join(""),a=r.podiums.map(vo).join(""),i=e.map((o,s)=>ko(o,s)).join("");return`
    <div class="org-dossier">
      <div class="org-masthead">
        <div class="org-identity">
          <div class="org-monogram" aria-hidden="true">${y(r.monogram)}</div>
          <div class="org-identity-copy">
            <p class="org-kicker">GitHub Organization · Est. ${y(r.founded)}</p>
            <h3 class="org-name">${y(r.displayPrefix)}<em>${y(r.displayItalic)}</em></h3>
            <p class="org-bio">${y(r.bio)}</p>
            <p class="org-scope">${y(r.scope)}</p>
            <span class="project-url print-only">${t}</span>
          </div>
        </div>

        <div class="org-roster">
          <h4 class="org-roster-heading">Core Team · ${r.members.length} Engineers</h4>
          <ul class="org-roster-list" aria-label="${y(r.name)} core team">
            ${n}
          </ul>
        </div>
      </div>

      <div class="org-podium-strip" role="group" aria-label="${y(r.name)} competition podiums">
        ${a}
      </div>

      <div class="org-projects-grid">
        ${i}
      </div>
    </div>
  `}function wo(){const r=Sn[0];if(!r)return"";const e=ai(r),t=y(Ce(r.url)??"#"),n=e.length===1?"Repository":"Repositories",a=r.podiums.length===1?"Podium":"Podiums";return`
    <section id="cv-onlychuds" class="cv-section" aria-labelledby="cv-onlychuds-heading">
      <div class="cv-section-header">
        <div class="cv-section-heading-group">
          <span class="cv-section-index tabular-nums" aria-hidden="true">02</span>
          <h2 id="cv-onlychuds-heading" class="section-heading">Organizations &amp; Collective</h2>
          <span class="org-section-count tabular-nums">
            ${y(r.name)} · ${e.length} ${n} · ${r.podiums.length} ${a}
          </span>
        </div>
        <a
          class="org-profile-link no-print"
          href="${t}"
          target="_blank"
          rel="noopener noreferrer"
        >
          ${y(r.handle)} <span aria-hidden="true">↗</span><span class="sr-only"> (opens in new tab)</span>
        </a>
      </div>

      ${So(r)}
    </section>
  `}function xo(r,e="Related repositories"){if(!r||r.length===0)return"";const t=r.map(n=>{const a=Ce(n.url);if(!a)return"";const i=y(a);return`
        <span class="project-secondary-item">
          <a
            class="project-secondary-chip"
            href="${i}"
            target="_blank"
            rel="noopener noreferrer"
          >
            ${y(n.label)}<span class="sr-only"> (opens in new tab)</span>
          </a>
          <span class="project-url print-only-inline">${i}</span>
        </span>
      `}).filter(Boolean).join("");return t?`<div class="project-secondary-links" aria-label="${y(e)}">${t}</div>`:""}function Co(r){const e=y(r.id),t=y(r.category),n=r.repoUrl?Ce(r.repoUrl):null,a=r.paperUrl?Ce(r.paperUrl):null,i=r.stack.map(d=>`<li class="stack-tag">${y(d)}</li>`).join(""),o=r.highlights.map(d=>`<li>${y(d)}</li>`).join(""),s=n?`
      <a
        class="project-repo-link"
        href="${y(n)}"
        target="_blank"
        rel="noopener noreferrer"
      >
        GitHub Repository<span class="sr-only"> (opens in new tab)</span>
      </a>
    `:'<span class="repo-private-tag">Private / Local Repository</span>',f=a?`
      <a
        class="project-repo-link org-demo-link"
        href="${y(a)}"
        target="_blank"
        rel="noopener noreferrer"
      >
        ${y(r.paperLabel??"Published Paper (DOI)")}<span class="sr-only"> (opens in new tab)</span>
      </a>
    `:"",g=a?`<span class="project-url print-only">DOI: ${y(a)}</span>`:"",u=n?`<span class="project-url print-only">${y(n)}</span>`:"",w=r.featured?`
      <button
        type="button"
        class="project-inspect-btn"
        data-open-project="${e}"
      >
        Inspect Architecture
      </button>
    `:"",b=xo(r.secondaryLinks,r.secondaryLinksLabel);return`
    <article
      class="project-entry${r.featured?" is-featured":""}"
      data-category="${t}"
      data-project-id="${e}"
    >
      <div class="project-entry-header">
        <div class="project-meta">
          <span class="project-category">${t}</span>
          <span class="project-context">${y(r.context)}</span>
        </div>
        <h3 class="project-title">${y(r.title)}</h3>
      </div>

      <ul class="project-stack" aria-label="Technology stack">
        ${i}
      </ul>

      <div class="project-spec">
        <div class="project-spec-row">
          <span class="spec-label">Built</span>
          <p class="project-summary spec-value">${y(r.summary)}</p>
        </div>
        <div class="project-spec-row">
          <span class="spec-label">Architecture</span>
          <p class="project-architecture spec-value">${y(r.architecture)}</p>
        </div>
        <div class="project-spec-row">
          <span class="spec-label">Highlights</span>
          <ul class="project-highlights">
            ${o}
          </ul>
        </div>
      </div>

      <footer class="project-footer">
        <div class="project-footer-primary">
          ${s}
          ${f}
          ${vn[r.id]?`<a class="project-repo-link project-page-link no-print" href="/projects/${vn[r.id]}/">Project page<span class="sr-only">: ${y(r.title)}</span></a>`:""}
          ${w}
        </div>
        ${u}
        ${g}
        ${b}
      </footer>
    </article>
  `}function Eo(){const r=Xi(),e=ho.map(i=>{const o=y(i);return`
      <button
        type="button"
        class="filter-btn"
        data-project-filter="${o}"
        aria-pressed="false"
      >
        ${o}
      </button>
    `}).join(""),t=r.map(Co).join(""),n=r.filter(i=>i.featured).length,a=r.length-n;return`
    <section id="cv-projects" class="cv-section" aria-labelledby="cv-projects-heading">
      <div class="cv-section-header">
        <div class="cv-section-heading-group">
          <span class="cv-section-index tabular-nums" aria-hidden="true">03</span>
          <h2 id="cv-projects-heading" class="section-heading">Individual &amp; Academic Projects</h2>
          <span class="projects-count tabular-nums" aria-live="polite">
            Showing ${r.length} of ${r.length} projects
          </span>
        </div>
        <span class="projects-print-note print-only">
          ${n} featured in detail · ${a} archive condensed
        </span>
        <div class="filter-bar" role="group" aria-label="Filter projects by domain">
          <button
            type="button"
            class="filter-btn is-active"
            data-project-filter="all"
            aria-pressed="true"
          >
            All (${r.length})
          </button>
          ${e}
        </div>
      </div>

      <div class="projects-archive">
        ${t}
      </div>
    </section>
  `}function _o(r){const e=r.projectId?`
      <button
        type="button"
        class="award-inspect-btn no-print"
        data-open-project="${y(r.projectId)}"
      >
        Inspect System →
      </button>
    `:"";return`
    <article class="award-entry">
      <div class="recognition-entry-header">
        <h4 class="award-title">${y(r.title)}</h4>
        <span class="award-period tabular-nums">${y(r.period)}</span>
      </div>
      <p class="award-context">${y(r.context)}</p>
      <p class="award-description">${y(r.description)}</p>
      ${e}
    </article>
  `}function Ao(r){return`
    <article class="volunteering-entry">
      <div class="recognition-entry-header">
        <h4 class="volunteering-title">${y(r.organization)}</h4>
        <span class="volunteering-period tabular-nums">${y(r.period)}</span>
      </div>
      <p class="volunteering-role">${y(r.role)}</p>
      <p class="volunteering-description">${y(r.description)}</p>
    </article>
  `}function To(){const r=zi.map(_o).join(""),e=Gi.map(Ao).join("");return`
    <section id="cv-recognition" class="cv-section" aria-labelledby="cv-recognition-heading">
      <div class="cv-section-header">
        <div class="cv-section-heading-group">
          <span class="cv-section-index tabular-nums" aria-hidden="true">04</span>
          <h2 id="cv-recognition-heading" class="section-heading">Awards, Competitions &amp; Volunteering</h2>
        </div>
      </div>

      <div class="recognition-grid">
        <div class="recognition-column">
          <h3 class="recognition-subheading">Awards &amp; Competitions</h3>
          ${r}
        </div>
        <div class="recognition-column">
          <h3 class="recognition-subheading">Leadership &amp; Volunteering</h3>
          ${e}
        </div>
      </div>
    </section>
  `}function $o(r){const e=r.items.map(t=>`<li class="skill-item">${y(t)}</li>`).join("");return`
    <article class="skill-group">
      <h3 class="skill-domain">${y(r.domain)}</h3>
      <ul class="skill-list">
        ${e}
      </ul>
    </article>
  `}function Io(){return`
    <section id="cv-skills" class="cv-section" aria-labelledby="cv-skills-heading">
      <div class="cv-section-header">
        <div class="cv-section-heading-group">
          <span class="cv-section-index tabular-nums" aria-hidden="true">05</span>
          <h2 id="cv-skills-heading" class="section-heading">Technical Skills</h2>
        </div>
      </div>

      <div class="skills-matrix">
        ${Vi.map($o).join("")}
      </div>
    </section>
  `}function Lo(){const r=y($e.email),e=y(Ce($e.githubUrl)??"#"),t=y(Ce($e.linkedinUrl)??"#"),n=Ce($e.scholarUrl),a=Ce($e.researchGateUrl),i=y(Jt($e.siteUrl)),o=n?`
        <a
          class="cv-footer-link"
          href="${y(n)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google Scholar<span class="sr-only"> (opens in new tab)</span>
        </a>
      `:"",s=a?`
        <a
          class="cv-footer-link"
          href="${y(a)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          ResearchGate<span class="sr-only"> (opens in new tab)</span>
        </a>
      `:"",f=Sn[0],g=f?Ce(f.url):null,u=f&&g?`
        <a
          class="cv-footer-link"
          href="${y(g)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          ${y(f.name)} Org<span class="sr-only"> (opens in new tab)</span>
        </a>
      `:"";return`
    <footer class="cv-footer" aria-label="Contact and colophon">
      <div class="cv-footer-top">
        <div class="cv-footer-editorial">
          <span class="cv-section-index tabular-nums" aria-hidden="true">06</span>
          <div>
            <h2 class="cv-footer-heading">Contact &amp; Availability</h2>
            <p class="cv-footer-note">
              Open to research collaborations and software, ML, or systems engineering opportunities across Munich and Europe.
            </p>
          </div>
        </div>

        <div class="cv-footer-links">
          <a class="cv-footer-link no-print" href="/about/">About</a>
          <a class="cv-footer-link no-print" href="/projects/">All projects</a>
          <a class="cv-footer-link no-print" href="/research/sparse-is-all-you-need/">IEEE paper</a>
          <a class="cv-footer-link no-print" href="/onlychuds/">OnlyChuds team</a>
          <a class="cv-footer-link" href="mailto:${r}">${r}</a>
          <a
            class="cv-footer-link"
            href="${e}"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub<span class="sr-only"> (opens in new tab)</span>
          </a>
          ${u}
          <a
            class="cv-footer-link"
            href="${t}"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn<span class="sr-only"> (opens in new tab)</span>
          </a>
          ${o}
          ${s}
        </div>
      </div>

      <div class="cv-footer-bottom">
        <div class="cv-footer-actions no-print">
          <button type="button" id="replay-film-btn" class="cv-action-btn replay-film-btn">
            Replay 3D Film
          </button>
        </div>
        <p class="cv-colophon">${i}</p>
      </div>
    </footer>
  `}function Mo(r){r.innerHTML=`
    <div class="cv-container">
      ${mo()}
      ${yo()}
      ${wo()}
      ${Eo()}
      ${To()}
      ${Io()}
      ${Lo()}
    </div>
  `}function Po(){try{const r=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(r.getContext("webgl2")||r.getContext("webgl")))}catch{return!1}}di.registerPlugin(j);const Do=2*Math.PI*52;let $n=null,Aa=-1,Ta="";function ci(){return $n||($n={loader:document.getElementById("loader"),percent:document.getElementById("loader-percent"),label:document.getElementById("loader-label"),arc:document.getElementById("loader-arc")}),$n}function sn(r,e){const t=Math.max(0,Math.min(100,Math.round(r))),n=ci();if(t!==Aa&&(Aa=t,n.percent&&(n.percent.textContent=String(t).padStart(3,"0")),n.arc)){const a=Do*(1-t/100);n.arc.setAttribute("stroke-dashoffset",a.toFixed(2))}e!==Ta&&(Ta=e,n.label&&(n.label.textContent=e))}function $a(){const{loader:r}=ci();r&&r.classList.add("is-loaded")}function Ro(r){for(let e=0;e<Re.length;e++){const t=Re[e];if(r>=t.start&&(r<t.end||e===Re.length-1))return e}return 0}async function Oo(){var Ee;const r=document.documentElement,e=document.getElementById("film-stage"),t=document.getElementById("film-hud"),n=document.getElementById("film-fallback"),a=document.getElementById("webgl-canvas"),i=document.getElementById("cv"),o=document.getElementById("project-modal-root"),s=document.getElementById("cv-modal-root"),f=document.getElementById("site-chrome");if(!e||!t||!n||!i||!o){$a();return}const g=window.matchMedia("(prefers-reduced-motion: reduce)"),u=g.matches,w=Po(),b=window.matchMedia("(max-width: 479px) and (max-height: 320px)").matches,c=!u&&w&&!b&&a!==null?hi(()=>import("./FilmEngine-Go10xgkT.js"),__vite__mapDeps([0,1,2]),import.meta.url):null;c==null||c.catch(()=>{}),u&&r.classList.add("reduced-motion"),(!w||b)&&r.classList.add("no-webgl");let p=0,k=-1,A=null,T=!1,m=null,x=null;const $=Zi(o),S=s?Fi(s):null;po(t,n,{onSelectWork:E=>$.open(E),onHoverWork:E=>{k=E,m==null||m.setHoveredPanelFromUI(E),Qt(p,k)},onOnlyChudsSelect:E=>$.open(E),onOnlyChudsHover:E=>{m==null||m.setHoveredOnlyChudsNode(E)},onChapterJump:E=>{const z=Math.max(0,Math.min(1,Number.isFinite(E)?E:0)),K=g.matches?"auto":"smooth";if(x){const le=x.start+z*(x.end-x.start);window.scrollTo({top:Math.max(0,le),behavior:K});return}const _e=Math.max(0,e.offsetHeight-window.innerHeight),q=e.getBoundingClientRect().top+window.scrollY;window.scrollTo({top:Math.max(0,q+z*_e),behavior:K})}}),Mo(i),Hi(i,E=>$.open(E),()=>S==null?void 0:S.open());const M=document.getElementById("skip-to-cv"),N=document.getElementById("back-to-film"),C=document.getElementById("print-cv-top"),J=document.getElementById("replay-film-btn"),P=()=>{const E=g.matches?"auto":"smooth",z=Math.max(0,i.getBoundingClientRect().top+window.scrollY);window.scrollTo({top:z,behavior:E}),i.focus({preventScroll:!0})},be=()=>{const E=g.matches?"auto":"smooth";window.scrollTo({top:0,behavior:E})},ae=async()=>{await Promise.all(Array.from(document.images).map(E=>(E.loading="eager",E.complete?typeof E.decode=="function"?E.decode().catch(()=>{}):Promise.resolve():new Promise(z=>{E.addEventListener("load",()=>{typeof E.decode=="function"?E.decode().catch(()=>{}).finally(z):z()},{once:!0}),E.addEventListener("error",()=>z(),{once:!0})}))))};M==null||M.addEventListener("click",P),N==null||N.addEventListener("click",be),J==null||J.addEventListener("click",be),C==null||C.addEventListener("click",()=>{S==null||S.open()}),window.addEventListener("beforeprint",()=>{ae()});let ie=!1,H=-1/0;const U=()=>{const E=performance.now();ie||E-H<250||(ie=!0,requestAnimationFrame(()=>{ie=!1,H=performance.now(),j.refresh()}))};window.addEventListener("afterprint",U),window.matchMedia("print").addEventListener("change",E=>{E.matches||U()}),sn(12,"Loading typography…");const te=((Ee=document.fonts)==null?void 0:Ee.ready)??Promise.resolve(),re=async(E,z)=>{const{FilmEngine:K}=await E,_e=new K(z,{onLoadProgress:(q,le)=>{sn(Math.max(15,q),le)},onPanelSelect:q=>{$.open(q)},onPanelHover:(q,le)=>{A=q,k=le,Qt(p,k)},onProgressUpdate:q=>{p=q,Qt(q,k)}});try{await _e.init()}catch(q){throw _e.dispose(),q}return _e};if(c&&a)try{[m]=await Promise.all([re(c,a),te])}catch{r.classList.add("no-webgl")}else await te,sn(100,"Ready");if(window.__PORTFOLIO_STATE__=()=>({progress:p,activeScene:Ro(p),fps:m?m.getFPS():60,webglActive:m!==null,reducedMotion:u,paused:T,hoveredPanel:A}),m){m.setProgress(0);let E=0,z=0,K=0;const _e=()=>{if(E=0,!m||T)return;const G=z/Math.max(1,window.innerWidth)*2-1,he=-(K/Math.max(1,window.innerHeight)*2-1);m.setPointer(G,he,!0)},q=G=>{G.pointerType==="touch"||!m||T||(z=G.clientX,K=G.clientY,E===0&&(E=requestAnimationFrame(_e)))},le=()=>{E!==0&&(cancelAnimationFrame(E),E=0),m==null||m.setPointer(0,0,!1)};window.addEventListener("pointermove",q,{passive:!0}),r.addEventListener("pointerleave",le,{passive:!0}),window.addEventListener("blur",le)}else Qt(0,-1);if(x=j.create({trigger:e,start:"top top",end:"bottom bottom",scrub:!0,invalidateOnRefresh:!0,onUpdate:E=>{m?m.setTargetProgress(E.progress):(p=E.progress,Qt(p,k))},onRefresh:E=>{p=E.progress,m?m.setTargetProgress(E.progress,!0):Qt(p,k)}}),m){let E=!1;const z=()=>{const q=E||document.hidden||$.isOpen()||!!(S!=null&&S.isOpen());q!==T&&(T=q,m==null||m.setPaused(q))};new IntersectionObserver(q=>{for(const le of q)E=!le.isIntersecting;z()},{threshold:0}).observe(e),document.addEventListener("visibilitychange",z);const _e=new MutationObserver(z);_e.observe(o,{attributes:!0,attributeFilter:["data-modal-open"]}),s&&_e.observe(s,{attributes:!0,attributeFilter:["data-modal-open"]}),z()}const l=window.matchMedia("(pointer: coarse)");let oe=window.innerWidth,ce=window.innerHeight,pe;window.addEventListener("resize",()=>{pe!==void 0&&window.clearTimeout(pe),pe=window.setTimeout(()=>{pe=void 0;const E=window.innerWidth,z=window.innerHeight,K=l.matches;Math.abs(E-oe)<2&&Math.abs(z-ce)<110&&K||(oe=E,ce=z,m==null||m.resize(),j.refresh())},150)});let de=null;new IntersectionObserver(E=>{for(const z of E){const K=z.isIntersecting;K!==de&&(de=K,f==null||f.classList.toggle("is-cv-mode",K))}},{rootMargin:"-8% 0px -82% 0px",threshold:0}).observe(i),requestAnimationFrame(()=>{sn(100,"Ready"),$a(),j.refresh()})}Oo();export{Ho as G,No as O,Bo as S,jo as T,Uo as a,zo as b};
