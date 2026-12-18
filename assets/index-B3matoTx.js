var Ul=Object.defineProperty;var zl=(e,t,o)=>t in e?Ul(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var we=(e,t,o)=>zl(e,typeof t!="symbol"?t+"":t,o);import{g as Va}from"./vendor-gsap-DdEiTQuA.js";import{M as pe,O as $l,B as Wo,F as ni,S as wt,U as si,V as W,W as Xs,H as Vs,N as Hl,C as Wl,R as Xl,a as Ya,b as Vl,L as Yl,c as jl,d as ql,A as ja,e as Ql,f as Zl,g as Jl,h as z,i as Ge,j as go,k as ii,G as mt,l as hs,m as Be,T as ko,n as ri,o as io,I as Qt,p as on,q as vo,r as Kl,s as ec,t as Mt,P as Bo,D as so,u as Co,E as Rt,v as qa,w as $i,x as hi,y as Ys,z as Tn,J as tc,K as Ti,Q as Mr,X as Sr,Y as Qa,Z as Za,_ as oc,$ as nc,a0 as Hi,a1 as Tr,a2 as Pr,a3 as sc,a4 as Ja,a5 as ic,a6 as rc,a7 as Ka,a8 as fi,a9 as or,aa as nr,ab as ac,ac as lc,ad as cc,ae as vs,af as Rn,ag as ai,ah as uc,ai as dc,aj as pc,ak as hc}from"./vendor-three-CrAYHFxJ.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function o(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(s){if(s.ep)return;s.ep=!0;const i=o(s);fetch(s.href,i)}})();function fc(e,t){for(var o=0;o<t.length;o++){var n=t[o];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,n.key,n)}}function mc(e,t,o){return t&&fc(e.prototype,t),e}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Lt,js,qt,No,Go,xn,el,jo,Cn,tl,_o,mo,ol,nl=function(){return Lt||typeof window<"u"&&(Lt=window.gsap)&&Lt.registerPlugin&&Lt},sl=1,Pn=[],Ve=[],xo=[],ns=Date.now,Wi=function(t,o){return o},gc=function(){var t=Cn.core,o=t.bridge||{},n=t._scrollers,s=t._proxies;n.push.apply(n,Ve),s.push.apply(s,xo),Ve=n,xo=s,Wi=function(r,a){return o[r](a)}},Uo=function(t,o){return~xo.indexOf(t)&&xo[xo.indexOf(t)+1][o]},ss=function(t){return!!~tl.indexOf(t)},zt=function(t,o,n,s,i){return t.addEventListener(o,n,{passive:s!==!1,capture:!!i})},Ut=function(t,o,n,s){return t.removeEventListener(o,n,!!s)},bs="scrollLeft",ws="scrollTop",Xi=function(){return _o&&_o.isPressed||Ve.cache++},li=function(t,o){var n=function s(i){if(i||i===0){sl&&qt.history.scrollRestoration!=="manual"&&(qt.history.scrollRestoration="manual");var r=_o&&_o.isPressed;i=s.v=Math.round(i)||(_o&&_o.iOS?1:0),t(i),s.cacheID=Ve.cache,r&&Wi("ss",i)}else(o||Ve.cache!==s.cacheID||Wi("ref"))&&(s.cacheID=Ve.cache,s.v=t());return s.v+s.offset};return n.offset=0,t&&n},Xt={s:bs,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:li(function(e){return arguments.length?qt.scrollTo(e,At.sc()):qt.pageXOffset||No[bs]||Go[bs]||xn[bs]||0})},At={s:ws,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Xt,sc:li(function(e){return arguments.length?qt.scrollTo(Xt.sc(),e):qt.pageYOffset||No[ws]||Go[ws]||xn[ws]||0})},jt=function(t,o){return(o&&o._ctx&&o._ctx.selector||Lt.utils.toArray)(t)[0]||(typeof t=="string"&&Lt.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},vc=function(t,o){for(var n=o.length;n--;)if(o[n]===t||o[n].contains(t))return!0;return!1},Ho=function(t,o){var n=o.s,s=o.sc;ss(t)&&(t=No.scrollingElement||Go);var i=Ve.indexOf(t),r=s===At.sc?1:2;!~i&&(i=Ve.push(t)-1),Ve[i+r]||zt(t,"scroll",Xi);var a=Ve[i+r],c=a||(Ve[i+r]=li(Uo(t,n),!0)||(ss(t)?s:li(function(h){return arguments.length?t[n]=h:t[n]})));return c.target=t,a||(c.smooth=Lt.getProperty(t,"scrollBehavior")==="smooth"),c},Vi=function(t,o,n){var s=t,i=t,r=ns(),a=r,c=o||50,h=Math.max(500,c*3),d=function(f,y){var v=ns();y||v-r>c?(i=s,s=f,a=r,r=v):n?s+=f:s=i+(f-i)/(v-a)*(r-a)},u=function(){i=s=n?0:s,a=r=0},p=function(f){var y=a,v=i,m=ns();return(f||f===0)&&f!==s&&d(f),r===a||m-a>h?0:(s+(n?v:-v))/((n?m:r)-y)*1e3};return{update:d,reset:u,getVelocity:p}},Gn=function(t,o){return o&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},xr=function(t){var o=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(o)>=Math.abs(n)?o:n},il=function(){Cn=Lt.core.globals().ScrollTrigger,Cn&&Cn.core&&gc()},rl=function(t){return Lt=t||nl(),!js&&Lt&&typeof document<"u"&&document.body&&(qt=window,No=document,Go=No.documentElement,xn=No.body,tl=[qt,No,Go,xn],Lt.utils.clamp,ol=Lt.core.context||function(){},jo="onpointerenter"in xn?"pointer":"mouse",el=St.isTouch=qt.matchMedia&&qt.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in qt||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,mo=St.eventTypes=("ontouchstart"in Go?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Go?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return sl=0},500),js=1),Cn||il(),js};Xt.op=At;Ve.cache=0;var St=(function(){function e(o){this.init(o)}var t=e.prototype;return t.init=function(n){js||rl(Lt)||console.warn("Please gsap.registerPlugin(Observer)"),Cn||il();var s=n.tolerance,i=n.dragMinimum,r=n.type,a=n.target,c=n.lineHeight,h=n.debounce,d=n.preventDefault,u=n.onStop,p=n.onStopDelay,l=n.ignore,f=n.wheelSpeed,y=n.event,v=n.onDragStart,m=n.onDragEnd,w=n.onDrag,b=n.onPress,M=n.onRelease,P=n.onRight,A=n.onLeft,T=n.onUp,C=n.onDown,I=n.onChangeX,x=n.onChangeY,F=n.onChange,L=n.onToggleX,$=n.onToggleY,O=n.onHover,j=n.onHoverEnd,ee=n.onMove,q=n.ignoreCheck,G=n.isNormalizer,D=n.onGestureStart,g=n.onGestureEnd,K=n.onWheel,ie=n.onEnable,R=n.onDisable,B=n.onClick,te=n.scrollSpeed,Q=n.capture,X=n.allowClicks,Se=n.lockAxis,de=n.onLockAxis;this.target=a=jt(a)||Go,this.vars=n,l&&(l=Lt.utils.toArray(l)),s=s||1e-9,i=i||0,f=f||1,te=te||1,r=r||"wheel,touch,pointer",h=h!==!1,c||(c=parseFloat(qt.getComputedStyle(xn).lineHeight)||22);var Ne,xe,V,U,ce,ve,ke,S=this,Qe=0,N=0,ye=n.passive||!d&&n.passive!==!1,Me=Ho(a,Xt),H=Ho(a,At),Ue=Me(),Ye=H(),Te=~r.indexOf("touch")&&!~r.indexOf("pointer")&&mo[0]==="pointerdown",Le=ss(a),Ie=a.ownerDocument||No,ae=[0,0,0],be=[0,0,0],Oe=0,Re=function(){return Oe=ns()},he=function(k,ue){return(S.event=k)&&l&&vc(k.target,l)||ue&&Te&&k.pointerType!=="touch"||q&&q(k,ue)},Ae=function(){S._vx.reset(),S._vy.reset(),xe.pause(),u&&u(S)},je=function(){var k=S.deltaX=xr(ae),ue=S.deltaY=xr(be),_=Math.abs(k)>=s,oe=Math.abs(ue)>=s;F&&(_||oe)&&F(S,k,ue,ae,be),_&&(P&&S.deltaX>0&&P(S),A&&S.deltaX<0&&A(S),I&&I(S),L&&S.deltaX<0!=Qe<0&&L(S),Qe=S.deltaX,ae[0]=ae[1]=ae[2]=0),oe&&(C&&S.deltaY>0&&C(S),T&&S.deltaY<0&&T(S),x&&x(S),$&&S.deltaY<0!=N<0&&$(S),N=S.deltaY,be[0]=be[1]=be[2]=0),(U||V)&&(ee&&ee(S),V&&(v&&V===1&&v(S),w&&w(S),V=0),U=!1),ve&&!(ve=!1)&&de&&de(S),ce&&(K(S),ce=!1),Ne=0},He=function(k,ue,_){ae[_]+=k,be[_]+=ue,S._vx.update(k),S._vy.update(ue),h?Ne||(Ne=requestAnimationFrame(je)):je()},ot=function(k,ue){Se&&!ke&&(S.axis=ke=Math.abs(k)>Math.abs(ue)?"x":"y",ve=!0),ke!=="y"&&(ae[2]+=k,S._vx.update(k,!0)),ke!=="x"&&(be[2]+=ue,S._vy.update(ue,!0)),h?Ne||(Ne=requestAnimationFrame(je)):je()},nt=function(k){if(!he(k,1)){k=Gn(k,d);var ue=k.clientX,_=k.clientY,oe=ue-S.x,J=_-S.y,Z=S.isDragging;S.x=ue,S.y=_,(Z||(oe||J)&&(Math.abs(S.startX-ue)>=i||Math.abs(S.startY-_)>=i))&&(V||(V=Z?2:1),Z||(S.isDragging=!0),ot(oe,J))}},ut=S.onPress=function(ne){he(ne,1)||ne&&ne.button||(S.axis=ke=null,xe.pause(),S.isPressed=!0,ne=Gn(ne),Qe=N=0,S.startX=S.x=ne.clientX,S.startY=S.y=ne.clientY,S._vx.reset(),S._vy.reset(),zt(G?a:Ie,mo[1],nt,ye,!0),S.deltaX=S.deltaY=0,b&&b(S))},fe=S.onRelease=function(ne){if(!he(ne,1)){Ut(G?a:Ie,mo[1],nt,!0);var k=!isNaN(S.y-S.startY),ue=S.isDragging,_=ue&&(Math.abs(S.x-S.startX)>3||Math.abs(S.y-S.startY)>3),oe=Gn(ne);!_&&k&&(S._vx.reset(),S._vy.reset(),d&&X&&Lt.delayedCall(.08,function(){if(ns()-Oe>300&&!ne.defaultPrevented){if(ne.target.click)ne.target.click();else if(Ie.createEvent){var J=Ie.createEvent("MouseEvents");J.initMouseEvent("click",!0,!0,qt,1,oe.screenX,oe.screenY,oe.clientX,oe.clientY,!1,!1,!1,!1,0,null),ne.target.dispatchEvent(J)}}})),S.isDragging=S.isGesturing=S.isPressed=!1,u&&ue&&!G&&xe.restart(!0),V&&je(),m&&ue&&m(S),M&&M(S,_)}},Je=function(k){return k.touches&&k.touches.length>1&&(S.isGesturing=!0)&&D(k,S.isDragging)},tt=function(){return(S.isGesturing=!1)||g(S)},se=function(k){if(!he(k)){var ue=Me(),_=H();He((ue-Ue)*te,(_-Ye)*te,1),Ue=ue,Ye=_,u&&xe.restart(!0)}},ge=function(k){if(!he(k)){k=Gn(k,d),K&&(ce=!0);var ue=(k.deltaMode===1?c:k.deltaMode===2?qt.innerHeight:1)*f;He(k.deltaX*ue,k.deltaY*ue,0),u&&!G&&xe.restart(!0)}},Ce=function(k){if(!he(k)){var ue=k.clientX,_=k.clientY,oe=ue-S.x,J=_-S.y;S.x=ue,S.y=_,U=!0,u&&xe.restart(!0),(oe||J)&&ot(oe,J)}},et=function(k){S.event=k,O(S)},le=function(k){S.event=k,j(S)},me=function(k){return he(k)||Gn(k,d)&&B(S)};xe=S._dc=Lt.delayedCall(p||.25,Ae).pause(),S.deltaX=S.deltaY=0,S._vx=Vi(0,50,!0),S._vy=Vi(0,50,!0),S.scrollX=Me,S.scrollY=H,S.isDragging=S.isGesturing=S.isPressed=!1,ol(this),S.enable=function(ne){return S.isEnabled||(zt(Le?Ie:a,"scroll",Xi),r.indexOf("scroll")>=0&&zt(Le?Ie:a,"scroll",se,ye,Q),r.indexOf("wheel")>=0&&zt(a,"wheel",ge,ye,Q),(r.indexOf("touch")>=0&&el||r.indexOf("pointer")>=0)&&(zt(a,mo[0],ut,ye,Q),zt(Ie,mo[2],fe),zt(Ie,mo[3],fe),X&&zt(a,"click",Re,!0,!0),B&&zt(a,"click",me),D&&zt(Ie,"gesturestart",Je),g&&zt(Ie,"gestureend",tt),O&&zt(a,jo+"enter",et),j&&zt(a,jo+"leave",le),ee&&zt(a,jo+"move",Ce)),S.isEnabled=!0,S.isDragging=S.isGesturing=S.isPressed=U=V=!1,S._vx.reset(),S._vy.reset(),Ue=Me(),Ye=H(),ne&&ne.type&&ut(ne),ie&&ie(S)),S},S.disable=function(){S.isEnabled&&(Pn.filter(function(ne){return ne!==S&&ss(ne.target)}).length||Ut(Le?Ie:a,"scroll",Xi),S.isPressed&&(S._vx.reset(),S._vy.reset(),Ut(G?a:Ie,mo[1],nt,!0)),Ut(Le?Ie:a,"scroll",se,Q),Ut(a,"wheel",ge,Q),Ut(a,mo[0],ut,Q),Ut(Ie,mo[2],fe),Ut(Ie,mo[3],fe),Ut(a,"click",Re,!0),Ut(a,"click",me),Ut(Ie,"gesturestart",Je),Ut(Ie,"gestureend",tt),Ut(a,jo+"enter",et),Ut(a,jo+"leave",le),Ut(a,jo+"move",Ce),S.isEnabled=S.isPressed=S.isDragging=!1,R&&R(S))},S.kill=S.revert=function(){S.disable();var ne=Pn.indexOf(S);ne>=0&&Pn.splice(ne,1),_o===S&&(_o=0)},Pn.push(S),G&&ss(a)&&(_o=S),S.enable(y)},mc(e,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),e})();St.version="3.15.1";St.create=function(e){return new St(e)};St.register=rl;St.getAll=function(){return Pn.slice()};St.getById=function(e){return Pn.filter(function(t){return t.vars.id===e})[0]};nl()&&Lt.registerPlugin(St);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var re,vn,Xe,ct,no,rt,sr,ci,fs,is,Zn,Ms,Ot,mi,Yi,Ht,Cr,Ar,yn,al,Pi,ll,$t,ji,cl,ul,Oo,qi,ir,An,rr,zo,Qi,xi,Ss=1,Nt=Date.now,Ci=Nt(),po=0,Jn=0,Er=function(t,o,n){var s=oo(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+o+"Clamp"]=s,s?t.substr(6,t.length-7):t},kr=function(t,o){return o&&(!oo(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},yc=function e(){return Jn&&requestAnimationFrame(e)},Ir=function(){return mi=1},_r=function(){return mi=0},So=function(t){return t},Kn=function(t){return Math.round(t*1e5)/1e5||0},dl=function(){return typeof window<"u"},pl=function(){return re||dl()&&(re=window.gsap)&&re.registerPlugin&&re},nn=function(t){return!!~sr.indexOf(t)},hl=function(t){return(t==="Height"?rr:Xe["inner"+t])||no["client"+t]||rt["client"+t]},fl=function(t){return Uo(t,"getBoundingClientRect")||(nn(t)?function(){return Ks.width=Xe.innerWidth,Ks.height=rr,Ks}:function(){return Io(t)})},bc=function(t,o,n){var s=n.d,i=n.d2,r=n.a;return(r=Uo(t,"getBoundingClientRect"))?function(){return r()[s]}:function(){return(o?hl(i):t["client"+i])||0}},wc=function(t,o){return!o||~xo.indexOf(t)?fl(t):function(){return Ks}},Po=function(t,o){var n=o.s,s=o.d2,i=o.d,r=o.a;return Math.max(0,(n="scroll"+s)&&(r=Uo(t,n))?r()-fl(t)()[i]:nn(t)?(no[n]||rt[n])-hl(s):t[n]-t["offset"+s])},Ts=function(t,o){for(var n=0;n<yn.length;n+=3)(!o||~o.indexOf(yn[n+1]))&&t(yn[n],yn[n+1],yn[n+2])},oo=function(t){return typeof t=="string"},Gt=function(t){return typeof t=="function"},es=function(t){return typeof t=="number"},qo=function(t){return typeof t=="object"},Un=function(t,o,n){return t&&t.progress(o?0:1)&&n&&t.pause()},an=function(t,o,n){if(t.enabled){var s=t._ctx?t._ctx.add(function(){return o(t,n)}):o(t,n);s&&s.totalTime&&(t.callbackAnimation=s)}},ln=Math.abs,ml="left",gl="top",ar="right",lr="bottom",Jo="width",Ko="height",rs="Right",as="Left",ls="Top",cs="Bottom",Tt="padding",co="margin",Dn="Width",cr="Height",Ct="px",uo=function(t){return Xe.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},Mc=function(t){var o=uo(t).position;t.style.position=o==="absolute"||o==="fixed"?o:"relative"},Rr=function(t,o){for(var n in o)n in t||(t[n]=o[n]);return t},Io=function(t,o){var n=o&&uo(t)[Yi]!=="matrix(1, 0, 0, 1, 0, 0)"&&re.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),s=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),s},ui=function(t,o){var n=o.d2;return t["offset"+n]||t["client"+n]||0},vl=function(t){var o=[],n=t.labels,s=t.duration(),i;for(i in n)o.push(n[i]/s);return o},Sc=function(t){return function(o){return re.utils.snap(vl(t),o)}},ur=function(t){var o=re.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(s,i){return s-i});return n?function(s,i,r){r===void 0&&(r=.001);var a;if(!i)return o(s);if(i>0){for(s-=r,a=0;a<n.length;a++)if(n[a]>=s)return n[a];return n[a-1]}else for(a=n.length,s+=r;a--;)if(n[a]<=s)return n[a];return n[0]}:function(s,i,r){r===void 0&&(r=.001);var a=o(s);return!i||Math.abs(a-s)<r||a-s<0==i<0?a:o(i<0?s-t:s+t)}},Tc=function(t){return function(o,n){return ur(vl(t))(o,n.direction)}},Ps=function(t,o,n,s){return n.split(",").forEach(function(i){return t(o,i,s)})},_t=function(t,o,n,s,i){return t.addEventListener(o,n,{passive:!s,capture:!!i})},It=function(t,o,n,s){return t.removeEventListener(o,n,!!s)},xs=function(t,o,n){n=n&&n.wheelHandler,n&&(t(o,"wheel",n),t(o,"touchmove",n))},Dr={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Cs={toggleActions:"play",anticipatePin:0},di={top:0,left:0,center:.5,bottom:1,right:1},qs=function(t,o){if(oo(t)){var n=t.indexOf("="),s=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(s*=o/100),t=t.substr(0,n-1)),t=s+(t in di?di[t]*o:~t.indexOf("%")?parseFloat(t)*o/100:parseFloat(t)||0)}return t},As=function(t,o,n,s,i,r,a,c){var h=i.startColor,d=i.endColor,u=i.fontSize,p=i.indent,l=i.fontWeight,f=ct.createElement("div"),y=nn(n)||Uo(n,"pinType")==="fixed",v=t.indexOf("scroller")!==-1,m=y?rt:n.tagName==="IFRAME"?n.contentDocument.body:n,w=t.indexOf("start")!==-1,b=w?h:d,M="border-color:"+b+";font-size:"+u+";color:"+b+";font-weight:"+l+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return M+="position:"+((v||c)&&y?"fixed;":"absolute;"),(v||c||!y)&&(M+=(s===At?ar:lr)+":"+(r+parseFloat(p))+"px;"),a&&(M+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),f._isStart=w,f.setAttribute("class","gsap-marker-"+t+(o?" marker-"+o:"")),f.style.cssText=M,f.innerText=o||o===0?t+"-"+o:t,m.children[0]?m.insertBefore(f,m.children[0]):m.appendChild(f),f._offset=f["offset"+s.op.d2],Qs(f,0,s,w),f},Qs=function(t,o,n,s){var i={display:"block"},r=n[s?"os2":"p2"],a=n[s?"p2":"os2"];t._isFlipped=s,i[n.a+"Percent"]=s?-100:0,i[n.a]=s?"1px":0,i["border"+r+Dn]=1,i["border"+a+Dn]=0,i[n.p]=o+"px",re.set(t,i)},We=[],Zi={},ms,Fr=function(){return Nt()-po>34&&(ms||(ms=requestAnimationFrame(Do)))},cn=function(){(!$t||!$t.isPressed||$t.startX>rt.clientWidth)&&(Ve.cache++,$t?ms||(ms=requestAnimationFrame(Do)):Do(),po||rn("scrollStart"),po=Nt())},Ai=function(){ul=Xe.innerWidth,cl=Xe.innerHeight},ts=function(t){Ve.cache++,(t===!0||!Ot&&!ll&&!ct.fullscreenElement&&!ct.webkitFullscreenElement&&(!ji||ul!==Xe.innerWidth||Math.abs(Xe.innerHeight-cl)>Xe.innerHeight*.25))&&ci.restart(!0)},sn={},Pc=[],yl=function e(){return It($e,"scrollEnd",e)||Zo(!0)},rn=function(t){return sn[t]&&sn[t].map(function(o){return o()})||Pc},to=[],bl=function(t){for(var o=0;o<to.length;o+=5)(!t||to[o+4]&&to[o+4].query===t)&&(to[o].style.cssText=to[o+1],to[o].getBBox&&to[o].setAttribute("transform",to[o+2]||""),to[o+3].uncache=1)},wl=function(){Ve.cache++,Ve.forEach(function(t){return Gt(t)&&(t.rec=t())})},dr=function(t,o){var n;for(Ht=0;Ht<We.length;Ht++)n=We[Ht],n&&(!o||n._ctx===o)&&(t?n.kill(1):n.revert(!0,!0));zo=!0,o&&bl(o),o||rn("revert")},Ml=function(t,o){Ve.cache++,(o||!Wt)&&Ve.forEach(function(n){return Gt(n)&&n.cacheID++&&(n.rec=0)}),oo(t)&&(ir=t,Xe.history.scrollRestoration!==t&&(Xe.history.scrollRestoration=t))},Wt,en=0,Lr,xc=function(){if(Lr!==en){var t=Lr=en;requestAnimationFrame(function(){return t===en&&Zo(!0)})}},Sl=function(){rt.appendChild(An),rr=!$t&&An.offsetHeight||Xe.innerHeight,rt.removeChild(An)},Or=function(t){return fs(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(o){return o.style.display=t?"none":"block"})},Zo=function(t,o){if(no=ct.documentElement,rt=ct.body,sr=[Xe,ct,no,rt],po&&!t&&!zo){_t($e,"scrollEnd",yl);return}Sl(),Wt=$e.isRefreshing=!0,zo||wl();var n=rn("refreshInit");al&&$e.sort(),o||dr(),Ve.forEach(function(s){Gt(s)&&(s.smooth&&(s.target.style.scrollBehavior="auto"),s(0))}),We.slice(0).forEach(function(s){return s.refresh()}),zo=!1,We.forEach(function(s){if(s._subPinOffset&&s.pin){var i=s.vars.horizontal?"offsetWidth":"offsetHeight",r=s.pin[i];s.revert(!0,1),s.adjustPinSpacing(s.pin[i]-r),s.refresh()}}),Qi=1,Or(!0),We.forEach(function(s){var i=Po(s.scroller,s._dir),r=s.vars.end==="max"||s._endClamp&&s.end>i,a=s._startClamp&&s.start>=i;(r||a)&&s.setPositions(a?i-1:s.start,r?Math.max(a?i:s.start+1,i):s.end,!0)}),Or(!1),Qi=0,n.forEach(function(s){return s&&s.render&&s.render(-1)}),Ve.forEach(function(s){Gt(s)&&(s.smooth&&requestAnimationFrame(function(){return s.target.style.scrollBehavior="smooth"}),s.rec&&s(s.rec))}),Ml(ir,1),ci.pause(),en++,Wt=2,Do(2),We.forEach(function(s){return Gt(s.vars.onRefresh)&&s.vars.onRefresh(s)}),Wt=$e.isRefreshing=!1,rn("refresh")},Ji=0,Zs=1,us,Do=function(t){if(t===2||!Wt&&!zo){$e.isUpdating=!0,us&&us.update(0);var o=We.length,n=Nt(),s=n-Ci>=50,i=o&&We[0].scroll();if(Zs=Ji>i?-1:1,Wt||(Ji=i),s&&(po&&!mi&&n-po>200&&(po=0,rn("scrollEnd")),Zn=Ci,Ci=n),Zs<0){for(Ht=o;Ht-- >0;)We[Ht]&&We[Ht].update(0,s);Zs=1}else for(Ht=0;Ht<o;Ht++)We[Ht]&&We[Ht].update(0,s);$e.isUpdating=!1}ms=0},Ki=[ml,gl,lr,ar,co+cs,co+rs,co+ls,co+as,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Js=Ki.concat([Jo,Ko,"boxSizing","max"+Dn,"max"+cr,"position",co,Tt,Tt+ls,Tt+rs,Tt+cs,Tt+as]),Cc=function(t,o,n){En(n);var s=t._gsap;if(s.spacerIsNative)En(s.spacerState);else if(t._gsap.swappedIn){var i=o.parentNode;i&&(i.insertBefore(t,o),i.removeChild(o))}t._gsap.swappedIn=!1},Ei=function(t,o,n,s){if(!t._gsap.swappedIn){for(var i=Ki.length,r=o.style,a=t.style,c;i--;)c=Ki[i],r[c]=n[c];r.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(r.display="inline-block"),a[lr]=a[ar]="auto",r.flexBasis=n.flexBasis||"auto",r.overflow="visible",r.boxSizing="border-box",r[Jo]=ui(t,Xt)+Ct,r[Ko]=ui(t,At)+Ct,r[Tt]=a[co]=a[gl]=a[ml]="0",En(s),a[Jo]=a["max"+Dn]=n[Jo],a[Ko]=a["max"+cr]=n[Ko],a[Tt]=n[Tt],t.parentNode!==o&&(t.parentNode.insertBefore(o,t),o.appendChild(t)),t._gsap.swappedIn=!0}},Ac=/([A-Z])/g,En=function(t){if(t){var o=t.t.style,n=t.length,s=0,i,r;for((t.t._gsap||re.core.getCache(t.t)).uncache=1;s<n;s+=2)r=t[s+1],i=t[s],r?o[i]=r:o[i]&&o.removeProperty(i.replace(Ac,"-$1").toLowerCase())}},Es=function(t){for(var o=Js.length,n=t.style,s=[],i=0;i<o;i++)s.push(Js[i],n[Js[i]]);return s.t=t,s},Ec=function(t,o,n){for(var s=[],i=t.length,r=n?8:0,a;r<i;r+=2)a=t[r],s.push(a,a in o?o[a]:t[r+1]);return s.t=t.t,s},Ks={left:0,top:0},Br=function(t,o,n,s,i,r,a,c,h,d,u,p,l,f){Gt(t)&&(t=t(c)),oo(t)&&t.substr(0,3)==="max"&&(t=p+(t.charAt(4)==="="?qs("0"+t.substr(3),n):0));var y=l?l.time():0,v,m,w;if(l&&l.seek(0),isNaN(t)||(t=+t),es(t))l&&(t=re.utils.mapRange(l.scrollTrigger.start,l.scrollTrigger.end,0,p,t)),a&&Qs(a,n,s,!0);else{Gt(o)&&(o=o(c));var b=(t||"0").split(" "),M,P,A,T;w=jt(o,c)||rt,M=Io(w)||{},(!M||!M.left&&!M.top)&&uo(w).display==="none"&&(T=w.style.display,w.style.display="block",M=Io(w),T?w.style.display=T:w.style.removeProperty("display")),P=qs(b[0],M[s.d]),A=qs(b[1]||"0",n),t=M[s.p]-h[s.p]-d+P+i-A,a&&Qs(a,A,s,n-A<20||a._isStart&&A>20),n-=n-A}if(f&&(c[f]=t||-.001,t<0&&(t=0)),r){var C=t+n,I=r._isStart;v="scroll"+s.d2,Qs(r,C,s,I&&C>20||!I&&(u?Math.max(rt[v],no[v]):r.parentNode[v])<=C+1),u&&(h=Io(a),u&&(r.style[s.op.p]=h[s.op.p]-s.op.m-r._offset+Ct))}return l&&w&&(v=Io(w),l.seek(p),m=Io(w),l._caScrollDist=v[s.p]-m[s.p],t=t/l._caScrollDist*p),l&&l.seek(y),l?t:Math.round(t)},kc=/(webkit|moz|length|cssText|inset)/i,Nr=function(t,o,n,s){if(t.parentNode!==o){var i=t.style,r,a;if(o===rt){t._stOrig=i.cssText,a=uo(t);for(r in a)!+r&&!kc.test(r)&&a[r]&&typeof i[r]=="string"&&r!=="0"&&(i[r]=a[r]);i.top=n,i.left=s}else i.cssText=t._stOrig;re.core.getCache(t).uncache=1,o.appendChild(t)}},Tl=function(t,o,n){var s=o,i=s;return function(r){var a=Math.round(t());return a!==s&&a!==i&&Math.abs(a-s)>3&&Math.abs(a-i)>3&&(r=a,n&&n()),i=s,s=Math.round(r),s}},ks=function(t,o,n){var s={};s[o.p]="+="+n,re.set(t,s)},Gr=function(t,o){var n=Ho(t,o),s="_scroll"+o.p2,i=function r(a,c,h,d,u){var p=r.tween,l=c.onComplete,f={};h=h||n();var y=Tl(n,h,function(){p.kill(),r.tween=0});return u=d&&u||0,d=d||a-h,p&&p.kill(),c[s]=a,c.inherit=!1,c.modifiers=f,f[s]=function(){return y(h+d*p.ratio+u*p.ratio*p.ratio)},c.onUpdate=function(){Ve.cache++,r.tween&&Do()},c.onComplete=function(){r.tween=0,l&&l.call(p)},p=r.tween=re.to(t,c),p};return t[s]=n,n.wheelHandler=function(){return i.tween&&i.tween.kill()&&(i.tween=0)},_t(t,"wheel",n.wheelHandler),$e.isTouch&&_t(t,"touchmove",n.wheelHandler),i},$e=(function(){function e(o,n){vn||e.register(re)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),qi(this),this.init(o,n)}var t=e.prototype;return t.init=function(n,s){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Jn){this.update=this.refresh=this.kill=So;return}n=Rr(oo(n)||es(n)||n.nodeType?{trigger:n}:n,Cs);var i=n,r=i.onUpdate,a=i.toggleClass,c=i.id,h=i.onToggle,d=i.onRefresh,u=i.scrub,p=i.trigger,l=i.pin,f=i.pinSpacing,y=i.invalidateOnRefresh,v=i.anticipatePin,m=i.onScrubComplete,w=i.onSnapComplete,b=i.once,M=i.snap,P=i.pinReparent,A=i.pinSpacer,T=i.containerAnimation,C=i.fastScrollEnd,I=i.preventOverlaps,x=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Xt:At,F=!u&&u!==0,L=jt(n.scroller||Xe),$=re.core.getCache(L),O=nn(L),j=("pinType"in n?n.pinType:Uo(L,"pinType")||O&&"fixed")==="fixed",ee=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],q=F&&n.toggleActions.split(" "),G="markers"in n?n.markers:Cs.markers,D=O?0:parseFloat(uo(L)["border"+x.p2+Dn])||0,g=this,K=n.onRefreshInit&&function(){return n.onRefreshInit(g)},ie=bc(L,O,x),R=wc(L,O),B=0,te=0,Q=0,X=Ho(L,x),Se,de,Ne,xe,V,U,ce,ve,ke,S,Qe,N,ye,Me,H,Ue,Ye,Te,Le,Ie,ae,be,Oe,Re,he,Ae,je,He,ot,nt,ut,fe,Je,tt,se,ge,Ce,et,le;if(g._startClamp=g._endClamp=!1,g._dir=x,v*=45,g.scroller=L,g.scroll=T?T.time.bind(T):X,xe=X(),zo&&X.rec==null&&(X.rec=xe),g.vars=n,s=s||n.animation,"refreshPriority"in n&&(al=1,n.refreshPriority===-9999&&(us=g)),$.tweenScroll=$.tweenScroll||{top:Gr(L,At),left:Gr(L,Xt)},g.tweenTo=Se=$.tweenScroll[x.p],g.scrubDuration=function(_){Je=es(_)&&_,Je?fe?fe.duration(_):fe=re.to(s,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:Je,paused:!0,onComplete:function(){return m&&m(g)}}):(fe&&fe.progress(1).kill(),fe=0)},s&&(s.vars.lazy=!1,s._initted&&!g.isReverted||s.vars.immediateRender!==!1&&n.immediateRender!==!1&&s.duration()&&s.render(0,!0,!0),g.animation=s.pause(),s.scrollTrigger=g,g.scrubDuration(u),nt=0,c||(c=s.vars.id)),M&&((!qo(M)||M.push)&&(M={snapTo:M}),"scrollBehavior"in rt.style&&re.set(O?[rt,no]:L,{scrollBehavior:"auto"}),Ve.forEach(function(_){return Gt(_)&&_.target===(O?ct.scrollingElement||no:L)&&(_.smooth=!1)}),Ne=Gt(M.snapTo)?M.snapTo:M.snapTo==="labels"?Sc(s):M.snapTo==="labelsDirectional"?Tc(s):M.directional!==!1?function(_,oe){return ur(M.snapTo)(_,Nt()-te<500?0:oe.direction)}:re.utils.snap(M.snapTo),tt=M.duration||{min:.1,max:2},tt=qo(tt)?is(tt.min,tt.max):is(tt,tt),se=re.delayedCall(M.delay||Je/2||.1,function(){var _=X(),oe=Nt()-te<500,J=Se.tween;if((oe||Math.abs(g.getVelocity())<10)&&!J&&!mi&&B!==_){var Z=(_-U)/Me,qe=s&&!F?s.totalProgress():Z,Pe=oe?0:(qe-ut)/(Nt()-Zn)*1e3||0,st=re.utils.clamp(-Z,1-Z,ln(Pe/2)*Pe/.185),De=Z+(M.inertia===!1?0:st),Fe,Ze,Ke=M,Pt=Ke.onStart,at=Ke.onInterrupt,gt=Ke.onComplete;if(Fe=Ne(De,g),es(Fe)||(Fe=De),Ze=Math.max(0,Math.round(U+Fe*Me)),_<=ce&&_>=U&&Ze!==_){if(J&&!J._initted&&J.data<=ln(Ze-_))return;M.inertia===!1&&(st=Fe-Z),Se(Ze,{duration:tt(ln(Math.max(ln(De-qe),ln(Fe-qe))*.185/Pe/.05||0)),ease:M.ease||"power3",data:ln(Ze-_),onInterrupt:function(){return se.restart(!0)&&at&&an(g,at)},onComplete:function(){g.update(),B=X(),s&&!F&&(fe?fe.resetTo("totalProgress",Fe,s._tTime/s._tDur):s.progress(Fe)),nt=ut=s&&!F?s.totalProgress():g.progress,w&&w(g),gt&&an(g,gt)}},_,st*Me,Ze-_-st*Me),Pt&&an(g,Pt,Se.tween)}}else g.isActive&&B!==_&&se.restart(!0)}).pause()),c&&(Zi[c]=g),p=g.trigger=jt(p||l!==!0&&l),le=p&&p._gsap&&p._gsap.stRevert,le&&(le=le(g)),l=l===!0?p:jt(l),oo(a)&&(a={targets:p,className:a}),l&&(f===!1||f===co||(f=!f&&l.parentNode&&l.parentNode.style&&uo(l.parentNode).display==="flex"?!1:Tt),g.pin=l,de=re.core.getCache(l),de.spacer?H=de.pinState:(A&&(A=jt(A),A&&!A.nodeType&&(A=A.current||A.nativeElement),de.spacerIsNative=!!A,A&&(de.spacerState=Es(A))),de.spacer=Te=A||ct.createElement("div"),Te.classList.add("pin-spacer"),c&&Te.classList.add("pin-spacer-"+c),de.pinState=H=Es(l)),n.force3D!==!1&&re.set(l,{force3D:!0}),g.spacer=Te=de.spacer,ot=uo(l),Re=ot[f+x.os2],Ie=re.getProperty(l),ae=re.quickSetter(l,x.a,Ct),Ei(l,Te,ot),Ye=Es(l)),G){N=qo(G)?Rr(G,Dr):Dr,S=As("scroller-start",c,L,x,N,0),Qe=As("scroller-end",c,L,x,N,0,S),Le=S["offset"+x.op.d2];var me=jt(Uo(L,"content")||L);ve=this.markerStart=As("start",c,me,x,N,Le,0,T),ke=this.markerEnd=As("end",c,me,x,N,Le,0,T),T&&(et=re.quickSetter([ve,ke],x.a,Ct)),!j&&!(xo.length&&Uo(L,"fixedMarkers")===!0)&&(Mc(O?rt:L),re.set([S,Qe],{force3D:!0}),Ae=re.quickSetter(S,x.a,Ct),He=re.quickSetter(Qe,x.a,Ct))}if(T){var ne=T.vars.onUpdate,k=T.vars.onUpdateParams;T.eventCallback("onUpdate",function(){g.update(0,0,1),ne&&ne.apply(T,k||[])})}if(g.previous=function(){return We[We.indexOf(g)-1]},g.next=function(){return We[We.indexOf(g)+1]},g.revert=function(_,oe){if(!oe)return g.kill(!0);var J=_!==!1||!g.enabled,Z=Ot;J!==g.isReverted&&(J&&(ge=Math.max(X(),g.scroll.rec||0),Q=g.progress,Ce=s&&s.progress()),ve&&[ve,ke,S,Qe].forEach(function(qe){return qe.style.display=J?"none":"block"}),J&&(Ot=g,g.update(J)),l&&(!P||!g.isActive)&&(J?Cc(l,Te,H):Ei(l,Te,uo(l),he)),J||g.update(J),Ot=Z,g.isReverted=J)},g.refresh=function(_,oe,J,Z){if(!((Ot||!g.enabled)&&!oe)){if(l&&_&&po){_t(e,"scrollEnd",yl);return}!Wt&&K&&K(g),Ot=g,Se.tween&&!J&&(Se.tween.kill(),Se.tween=0),fe&&fe.pause(),y&&s&&(s.revert({kill:!1}).invalidate(),s.getChildren?s.getChildren(!0,!0,!1).forEach(function(ho){return ho.vars.immediateRender&&ho.render(0,!0,!0)}):s.vars.immediateRender&&s.render(0,!0,!0)),g.isReverted||g.revert(!0,!0),g._subPinOffset=!1;var qe=ie(),Pe=R(),st=T?T.duration():Po(L,x),De=Me<=.01||!Me,Fe=0,Ze=Z||0,Ke=qo(J)?J.end:n.end,Pt=n.endTrigger||p,at=qo(J)?J.start:n.start||(n.start===0||!p?0:l?"0 0":"0 100%"),gt=g.pinnedContainer=n.pinnedContainer&&jt(n.pinnedContainer,g),xt=p&&Math.max(0,We.indexOf(g))||0,lt=xt,_e,vt,Vt,Et,yt,it,bt,ro,Fo,Zt,kt,yo,Jt;for(G&&qo(J)&&(yo=re.getProperty(S,x.p),Jt=re.getProperty(Qe,x.p));lt-- >0;)it=We[lt],it.end||it.refresh(0,1)||(Ot=g),bt=it.pin,bt&&(bt===p||bt===l||bt===gt)&&!it.isReverted&&(Zt||(Zt=[]),Zt.unshift(it),it.revert(!0,!0)),it!==We[lt]&&(xt--,lt--);for(Gt(at)&&(at=at(g)),at=Er(at,"start",g),U=Br(at,p,qe,x,X(),ve,S,g,Pe,D,j,st,T,g._startClamp&&"_startClamp")||(l?-.001:0),Gt(Ke)&&(Ke=Ke(g)),oo(Ke)&&!Ke.indexOf("+=")&&(~Ke.indexOf(" ")?Ke=(oo(at)?at.split(" ")[0]:"")+Ke:(Fe=qs(Ke.substr(2),qe),Ke=oo(at)?at:(T?re.utils.mapRange(0,T.duration(),T.scrollTrigger.start,T.scrollTrigger.end,U):U)+Fe,Pt=p)),Ke=Er(Ke,"end",g),ce=Math.max(U,Br(Ke||(Pt?"100% 0":st),Pt,qe,x,X()+Fe,ke,Qe,g,Pe,D,j,st,T,g._endClamp&&"_endClamp"))||-.001,Fe=0,lt=xt;lt--;)it=We[lt]||{},bt=it.pin,bt&&it.start-it._pinPush<=U&&!T&&it.end>0&&(_e=it.end-(g._startClamp?Math.max(0,it.start):it.start),(bt===p&&it.start-it._pinPush<U||bt===gt)&&isNaN(at)&&(Fe+=_e*(1-it.progress)),bt===l&&(Ze+=_e));if(U+=Fe,ce+=Fe,g._startClamp&&(g._startClamp+=Fe),g._endClamp&&!Wt&&(g._endClamp=ce||-.001,ce=Math.min(ce,Po(L,x))),Me=ce-U||(U-=.01)&&.001,De&&(Q=re.utils.clamp(0,1,re.utils.normalize(U,ce,ge))),g._pinPush=Ze,ve&&Fe&&(_e={},_e[x.a]="+="+Fe,gt&&(_e[x.p]="-="+X()),re.set([ve,ke],_e)),l&&!(Qi&&g.end>=Po(L,x)))_e=uo(l),Et=x===At,Vt=X(),be=parseFloat(Ie(x.a))+Ze,!st&&ce>1&&(kt=(O?ct.scrollingElement||no:L).style,kt={style:kt,value:kt["overflow"+x.a.toUpperCase()]},O&&uo(rt)["overflow"+x.a.toUpperCase()]!=="scroll"&&(kt.style["overflow"+x.a.toUpperCase()]="scroll")),Ei(l,Te,_e),Ye=Es(l),vt=Io(l,!0),ro=j&&Ho(L,Et?Xt:At)(),f?(he=[f+x.os2,Me+Ze+Ct],he.t=Te,lt=f===Tt?ui(l,x)+Me+Ze:0,lt&&(he.push(x.d,lt+Ct),Te.style.flexBasis!=="auto"&&(Te.style.flexBasis=lt+Ct)),En(he),gt&&We.forEach(function(ho){ho.pin===gt&&ho.vars.pinSpacing!==!1&&(ho._subPinOffset=!0)}),j&&X(ge)):(lt=ui(l,x),lt&&Te.style.flexBasis!=="auto"&&(Te.style.flexBasis=lt+Ct)),j&&(yt={top:vt.top+(Et?Vt-U:ro)+Ct,left:vt.left+(Et?ro:Vt-U)+Ct,boxSizing:"border-box",position:"fixed"},yt[Jo]=yt["max"+Dn]=Math.ceil(vt.width)+Ct,yt[Ko]=yt["max"+cr]=Math.ceil(vt.height)+Ct,yt[co]=yt[co+ls]=yt[co+rs]=yt[co+cs]=yt[co+as]="0",yt[Tt]=_e[Tt],yt[Tt+ls]=_e[Tt+ls],yt[Tt+rs]=_e[Tt+rs],yt[Tt+cs]=_e[Tt+cs],yt[Tt+as]=_e[Tt+as],Ue=Ec(H,yt,P),Wt&&X(0)),s?(Fo=s._initted,Pi(1),s.render(s.duration(),!0,!0),Oe=Ie(x.a)-be+Me+Ze,je=Math.abs(Me-Oe)>1,j&&je&&Ue.splice(Ue.length-2,2),s.render(0,!0,!0),Fo||s.invalidate(!0),s.parent||s.totalTime(s.totalTime()),Pi(0)):Oe=Me,kt&&(kt.value?kt.style["overflow"+x.a.toUpperCase()]=kt.value:kt.style.removeProperty("overflow-"+x.a));else if(p&&X()&&!T)for(vt=p.parentNode;vt&&vt!==rt;)vt._pinOffset&&(U-=vt._pinOffset,ce-=vt._pinOffset),vt=vt.parentNode;Zt&&Zt.forEach(function(ho){return ho.revert(!1,!0)}),g.start=U,g.end=ce,xe=V=Wt?ge:X(),!T&&!Wt&&!zo&&(xe<ge&&X(ge),g.scroll.rec=0),g.revert(!1,!0),te=Nt(),se&&(B=-1,se.restart(!0)),Ot=0,s&&F&&(s._initted||Ce)&&s.progress()!==Ce&&s.progress(Ce||0,!0).render(s.time(),!0,!0),(De||Q!==g.progress||T||y||s&&!s._initted)&&(s&&!F&&(s._initted||Q||s.vars.immediateRender!==!1)&&s.totalProgress(T&&U<-.001&&!Q?re.utils.normalize(U,ce,0):Q,!0),g.progress=De||(xe-U)/Me===Q?0:Q),l&&f&&(Te._pinOffset=Math.round(g.progress*Oe)),fe&&fe.invalidate(),isNaN(yo)||(yo-=re.getProperty(S,x.p),Jt-=re.getProperty(Qe,x.p),ks(S,x,yo),ks(ve,x,yo-(Z||0)),ks(Qe,x,Jt),ks(ke,x,Jt-(Z||0))),De&&!Wt&&g.update(),d&&!Wt&&!ye&&(ye=!0,d(g),ye=!1)}},g.getVelocity=function(){return(X()-V)/(Nt()-Zn)*1e3||0},g.endAnimation=function(){Un(g.callbackAnimation),s&&(fe?fe.progress(1):s.paused()?F||Un(s,g.direction<0,1):Un(s,s.reversed()))},g.labelToScroll=function(_){return s&&s.labels&&(U||g.refresh()||U)+s.labels[_]/s.duration()*Me||0},g.getTrailing=function(_){var oe=We.indexOf(g),J=g.direction>0?We.slice(0,oe).reverse():We.slice(oe+1);return(oo(_)?J.filter(function(Z){return Z.vars.preventOverlaps===_}):J).filter(function(Z){return g.direction>0?Z.end<=U:Z.start>=ce})},g.update=function(_,oe,J){if(!(T&&!J&&!_)){var Z=Wt===!0?ge:g.scroll(),qe=_?0:(Z-U)/Me,Pe=qe<0?0:qe>1?1:qe||0,st=g.progress,De,Fe,Ze,Ke,Pt,at,gt,xt;if(oe&&(V=xe,xe=T?X():Z,M&&(ut=nt,nt=s&&!F?s.totalProgress():Pe)),v&&l&&!Ot&&!Ss&&po&&(!Pe&&U<Z+(Z-V)/(Nt()-Zn)*v?Pe=1e-4:Pe===1&&ce>Z+(Z-V)/(Nt()-Zn)*v&&(Pe=.9999)),Pe!==st&&g.enabled){if(De=g.isActive=!!Pe&&Pe<1,Fe=!!st&&st<1,at=De!==Fe,Pt=at||!!Pe!=!!st,g.direction=Pe>st?1:-1,g.progress=Pe,Pt&&!Ot&&(Ze=Pe&&!st?0:Pe===1?1:st===1?2:3,F&&(Ke=!at&&q[Ze+1]!=="none"&&q[Ze+1]||q[Ze],xt=s&&(Ke==="complete"||Ke==="reset"||Ke in s))),I&&(at||xt)&&(xt||u||!s)&&(Gt(I)?I(g):g.getTrailing(I).forEach(function(Vt){return Vt.endAnimation()})),F||(fe&&!Ot&&!Ss?(fe._dp._time-fe._start!==fe._time&&fe.render(fe._dp._time-fe._start),fe.resetTo?fe.resetTo("totalProgress",Pe,s._tTime/s._tDur):(fe.vars.totalProgress=Pe,fe.invalidate().restart())):s&&s.totalProgress(Pe,!!(Ot&&(te||_)))),l){if(_&&f&&(Te.style[f+x.os2]=Re),!j)ae(Kn(be+Oe*Pe));else if(Pt){if(gt=!_&&Pe>st&&ce+1>Z&&Z+1>=Po(L,x),P)if(!_&&(De||gt)){var lt=Io(l,!0),_e=Z-U;Nr(l,rt,lt.top+(x===At?_e:0)+Ct,lt.left+(x===At?0:_e)+Ct)}else Nr(l,Te);En(De||gt?Ue:Ye),je&&Pe<1&&De||ae(be+(Pe===1&&!gt?Oe:0))}}M&&!Se.tween&&!Ot&&!Ss&&se.restart(!0),a&&(at||b&&Pe&&(Pe<1||!xi))&&fs(a.targets).forEach(function(Vt){return Vt.classList[De||b?"add":"remove"](a.className)}),r&&!F&&!_&&r(g),Pt&&!Ot?(F&&(xt&&(Ke==="complete"?s.pause().totalProgress(1):Ke==="reset"?s.restart(!0).pause():Ke==="restart"?s.restart(!0):s[Ke]()),r&&r(g)),(at||!xi)&&(h&&at&&an(g,h),ee[Ze]&&an(g,ee[Ze]),b&&(Pe===1?g.kill(!1,1):ee[Ze]=0),at||(Ze=Pe===1?1:3,ee[Ze]&&an(g,ee[Ze]))),C&&!De&&Math.abs(g.getVelocity())>(es(C)?C:2500)&&(Un(g.callbackAnimation),fe?fe.progress(1):Un(s,Ke==="reverse"?1:!Pe,1))):F&&r&&!Ot&&r(g)}if(He){var vt=T?Z/T.duration()*(T._caScrollDist||0):Z;Ae(vt+(S._isFlipped?1:0)),He(vt)}et&&et(-Z/T.duration()*(T._caScrollDist||0))}},g.enable=function(_,oe){g.enabled||(g.enabled=!0,_t(L,"resize",ts),O||_t(L,"scroll",cn),K&&_t(e,"refreshInit",K),_!==!1&&(g.progress=Q=0,xe=V=B=X()),oe!==!1&&g.refresh())},g.getTween=function(_){return _&&Se?Se.tween:fe},g.setPositions=function(_,oe,J,Z){if(T){var qe=T.scrollTrigger,Pe=T.duration(),st=qe.end-qe.start;_=qe.start+st*_/Pe,oe=qe.start+st*oe/Pe}g.refresh(!1,!1,{start:kr(_,J&&!!g._startClamp),end:kr(oe,J&&!!g._endClamp)},Z),g.update()},g.adjustPinSpacing=function(_){if(he&&_){var oe=he.indexOf(x.d)+1;he[oe]=parseFloat(he[oe])+_+Ct,he[1]=parseFloat(he[1])+_+Ct,En(he)}},g.disable=function(_,oe){if(_!==!1&&g.revert(!0,!0),g.enabled&&(g.enabled=g.isActive=!1,oe||fe&&fe.pause(),ge=0,de&&(de.uncache=1),K&&It(e,"refreshInit",K),se&&(se.pause(),Se.tween&&Se.tween.kill()&&(Se.tween=0)),!O)){for(var J=We.length;J--;)if(We[J].scroller===L&&We[J]!==g)return;It(L,"resize",ts),O||It(L,"scroll",cn)}},g.kill=function(_,oe){g.disable(_,oe),fe&&!oe&&fe.kill(),c&&delete Zi[c];var J=We.indexOf(g);J>=0&&We.splice(J,1),J===Ht&&Zs>0&&Ht--,J=0,We.forEach(function(Z){return Z.scroller===g.scroller&&(J=1)}),J||Wt||zo||(g.scroll.rec=0),s&&(s.scrollTrigger=null,_&&s.revert({kill:!1}),oe||s.kill()),ve&&[ve,ke,S,Qe].forEach(function(Z){return Z.parentNode&&Z.parentNode.removeChild(Z)}),us===g&&(us=0),l&&(de&&(de.uncache=1),J=0,We.forEach(function(Z){return Z.pin===l&&J++}),J||(de.spacer=0)),n.onKill&&n.onKill(g)},We.push(g),g.enable(!1,!1),le&&le(g),s&&s.add&&!Me){var ue=g.update;g.update=function(){g.update=ue,Ve.cache++,U||ce||g.refresh()},re.delayedCall(.01,g.update),Me=.01,U=ce=0}else g.refresh();l&&xc()},e.register=function(n){return vn||(re=n||pl(),dl()&&window.document&&e.enable(),vn=Jn),vn},e.defaults=function(n){if(n)for(var s in n)Cs[s]=n[s];return Cs},e.disable=function(n,s){Jn=0,We.forEach(function(r){return r[s?"kill":"disable"](n)}),It(Xe,"wheel",cn),It(ct,"scroll",cn),clearInterval(Ms),It(ct,"touchcancel",So),It(rt,"touchstart",So),Ps(It,ct,"pointerdown,touchstart,mousedown",Ir),Ps(It,ct,"pointerup,touchend,mouseup",_r),ci.kill(),Ts(It);for(var i=0;i<Ve.length;i+=3)xs(It,Ve[i],Ve[i+1]),xs(It,Ve[i],Ve[i+2])},e.enable=function(){if(Xe=window,ct=document,no=ct.documentElement,rt=ct.body,re){if(fs=re.utils.toArray,is=re.utils.clamp,qi=re.core.context||So,Pi=re.core.suppressOverwrites||So,ir=Xe.history.scrollRestoration||"auto",Ji=Xe.pageYOffset||0,re.core.globals("ScrollTrigger",e),rt){Jn=1,An=document.createElement("div"),An.style.height="100vh",An.style.position="absolute",Sl(),yc(),St.register(re),e.isTouch=St.isTouch,Oo=St.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),ji=St.isTouch===1,_t(Xe,"wheel",cn),sr=[Xe,ct,no,rt],re.matchMedia?(e.matchMedia=function(d){var u=re.matchMedia(),p;for(p in d)u.add(p,d[p]);return u},re.addEventListener("matchMediaInit",function(){wl(),dr()}),re.addEventListener("matchMediaRevert",function(){return bl()}),re.addEventListener("matchMedia",function(){Zo(0,1),rn("matchMedia")}),re.matchMedia().add("(orientation: portrait)",function(){return Ai(),Ai})):console.warn("Requires GSAP 3.11.0 or later"),Ai(),_t(ct,"scroll",cn);var n=rt.hasAttribute("style"),s=rt.style,i=s.borderTopStyle,r=re.core.Animation.prototype,a,c;for(r.revert||Object.defineProperty(r,"revert",{value:function(){return this.time(-.01,!0)}}),s.borderTopStyle="solid",a=Io(rt),At.m=Math.round(a.top+At.sc())||0,Xt.m=Math.round(a.left+Xt.sc())||0,i?s.borderTopStyle=i:s.removeProperty("border-top-style"),n||(rt.setAttribute("style",""),rt.removeAttribute("style")),Ms=setInterval(Fr,250),re.delayedCall(.5,function(){return Ss=0}),_t(ct,"touchcancel",So),_t(rt,"touchstart",So),Ps(_t,ct,"pointerdown,touchstart,mousedown",Ir),Ps(_t,ct,"pointerup,touchend,mouseup",_r),Yi=re.utils.checkPrefix("transform"),Js.push(Yi),vn=Nt(),ci=re.delayedCall(.2,Zo).pause(),yn=[ct,"visibilitychange",function(){var d=Xe.innerWidth,u=Xe.innerHeight;ct.hidden?(Cr=d,Ar=u):(Cr!==d||Ar!==u)&&ts()},ct,"DOMContentLoaded",Zo,Xe,"load",Zo,Xe,"resize",ts],Ts(_t),We.forEach(function(d){return d.enable(0,1)}),c=0;c<Ve.length;c+=3)xs(It,Ve[c],Ve[c+1]),xs(It,Ve[c],Ve[c+2])}else if(ct){var h=function d(){e.enable(),ct.removeEventListener("DOMContentLoaded",d)};ct.addEventListener("DOMContentLoaded",h)}}},e.config=function(n){"limitCallbacks"in n&&(xi=!!n.limitCallbacks);var s=n.syncInterval;s&&clearInterval(Ms)||(Ms=s)&&setInterval(Fr,s),"ignoreMobileResize"in n&&(ji=e.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Ts(It)||Ts(_t,n.autoRefreshEvents||"none"),ll=(n.autoRefreshEvents+"").indexOf("resize")===-1)},e.scrollerProxy=function(n,s){var i=jt(n),r=Ve.indexOf(i),a=nn(i);~r&&Ve.splice(r,a?6:2),s&&(a?xo.unshift(Xe,s,rt,s,no,s):xo.unshift(i,s))},e.clearMatchMedia=function(n){We.forEach(function(s){return s._ctx&&s._ctx.query===n&&s._ctx.kill(!0,!0)})},e.isInViewport=function(n,s,i){var r=(oo(n)?jt(n):n).getBoundingClientRect(),a=r[i?Jo:Ko]*s||0;return i?r.right-a>0&&r.left+a<Xe.innerWidth:r.bottom-a>0&&r.top+a<Xe.innerHeight},e.positionInViewport=function(n,s,i){oo(n)&&(n=jt(n));var r=n.getBoundingClientRect(),a=r[i?Jo:Ko],c=s==null?a/2:s in di?di[s]*a:~s.indexOf("%")?parseFloat(s)*a/100:parseFloat(s)||0;return i?(r.left+c)/Xe.innerWidth:(r.top+c)/Xe.innerHeight},e.killAll=function(n){if(We.slice(0).forEach(function(i){return i.vars.id!=="ScrollSmoother"&&i.kill()}),n!==!0){var s=sn.killAll||[];sn={},s.forEach(function(i){return i()})}},e})();$e.version="3.15.1";$e.saveStyles=function(e){return e?fs(e).forEach(function(t){if(t&&t.style){var o=to.indexOf(t);o>=0&&to.splice(o,5),to.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),re.core.getCache(t),qi())}}):to};$e.revert=function(e,t){return dr(!e,t)};$e.create=function(e,t){return new $e(e,t)};$e.refresh=function(e){return e?ts(!0):(vn||$e.register())&&Zo(!0)};$e.update=function(e){return++Ve.cache&&Do(e===!0?2:0)};$e.clearScrollMemory=Ml;$e.maxScroll=function(e,t){return Po(e,t?Xt:At)};$e.getScrollFunc=function(e,t){return Ho(jt(e),t?Xt:At)};$e.getById=function(e){return Zi[e]};$e.getAll=function(){return We.filter(function(e){return e.vars.id!=="ScrollSmoother"})};$e.isScrolling=function(){return!!po};$e.snapDirectional=ur;$e.addEventListener=function(e,t){var o=sn[e]||(sn[e]=[]);~o.indexOf(t)||o.push(t)};$e.removeEventListener=function(e,t){var o=sn[e],n=o&&o.indexOf(t);n>=0&&o.splice(n,1)};$e.batch=function(e,t){var o=[],n={},s=t.interval||.016,i=t.batchMax||1e9,r=function(h,d){var u=[],p=[],l=re.delayedCall(s,function(){d(u,p),u=[],p=[]}).pause();return function(f){u.length||l.restart(!0),u.push(f.trigger),p.push(f),i<=u.length&&l.progress(1)}},a;for(a in t)n[a]=a.substr(0,2)==="on"&&Gt(t[a])&&a!=="onRefreshInit"?r(a,t[a]):t[a];return Gt(i)&&(i=i(),_t($e,"refresh",function(){return i=t.batchMax()})),fs(e).forEach(function(c){var h={};for(a in n)h[a]=n[a];h.trigger=c,o.push($e.create(h))}),o};var Ur=function(t,o,n,s){return o>s?t(s):o<0&&t(0),n>s?(s-o)/(n-o):n<0?o/(o-n):1},ki=function e(t,o){o===!0?t.style.removeProperty("touch-action"):t.style.touchAction=o===!0?"auto":o?"pan-"+o+(St.isTouch?" pinch-zoom":""):"none",t===no&&e(rt,o)},Is={auto:1,scroll:1},Ic=function(t){var o=t.event,n=t.target,s=t.axis,i=(o.changedTouches?o.changedTouches[0]:o).target,r=i._gsap||re.core.getCache(i),a=Nt(),c;if(!r._isScrollT||a-r._isScrollT>2e3){for(;i&&i!==rt&&(i.scrollHeight<=i.clientHeight&&i.scrollWidth<=i.clientWidth||!(Is[(c=uo(i)).overflowY]||Is[c.overflowX]));)i=i.parentNode;r._isScroll=i&&i!==n&&!nn(i)&&(Is[(c=uo(i)).overflowY]||Is[c.overflowX]),r._isScrollT=a}(r._isScroll||s==="x")&&(o.stopPropagation(),o._gsapAllow=!0)},Pl=function(t,o,n,s){return St.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:o,onWheel:s=s&&Ic,onPress:s,onDrag:s,onScroll:s,onEnable:function(){return n&&_t(ct,St.eventTypes[0],$r,!1,!0)},onDisable:function(){return It(ct,St.eventTypes[0],$r,!0)}})},_c=/(input|label|select|textarea)/i,zr,$r=function(t){var o=_c.test(t.target.tagName);(o||zr)&&(t._gsapAllow=!0,zr=o)},Rc=function(t){qo(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var o=t,n=o.normalizeScrollX,s=o.momentum,i=o.allowNestedScroll,r=o.onRelease,a,c,h=jt(t.target)||no,d=re.core.globals().ScrollSmoother,u=d&&d.get(),p=Oo&&(t.content&&jt(t.content)||u&&t.content!==!1&&!u.smooth()&&u.content()),l=Ho(h,At),f=Ho(h,Xt),y=1,v=(St.isTouch&&Xe.visualViewport?Xe.visualViewport.scale*Xe.visualViewport.width:Xe.outerWidth)/Xe.innerWidth,m=0,w=Gt(s)?function(){return s(a)}:function(){return s||2.8},b,M,P=Pl(h,t.type,!0,i),A=function(){return M=!1},T=So,C=So,I=function(){c=Po(h,At),C=is(Oo?1:0,c),n&&(T=is(0,Po(h,Xt))),b=en},x=function(){p._gsap.y=Kn(parseFloat(p._gsap.y)+l.offset)+"px",p.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(p._gsap.y)+", 0, 1)",l.offset=l.cacheID=0},F=function(){if(M){requestAnimationFrame(A);var G=Kn(a.deltaY/2),D=C(l.v-G);if(p&&D!==l.v+l.offset){l.offset=D-l.v;var g=Kn((parseFloat(p&&p._gsap.y)||0)-l.offset);p.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+g+", 0, 1)",p._gsap.y=g+"px",l.cacheID=Ve.cache,Do()}return!0}l.offset&&x(),M=!0},L,$,O,j,ee=function(){I(),L.isActive()&&L.vars.scrollY>c&&(l()>c?L.progress(1)&&l(c):L.resetTo("scrollY",c))};return p&&re.set(p,{y:"+=0"}),t.ignoreCheck=function(q){return Oo&&q.type==="touchmove"&&F()||y>1.05&&q.type!=="touchstart"||a.isGesturing||q.touches&&q.touches.length>1},t.onPress=function(){M=!1;var q=y;y=Kn((Xe.visualViewport&&Xe.visualViewport.scale||1)/v),L.pause(),q!==y&&ki(h,y>1.01?!0:n?!1:"x"),$=f(),O=l(),I(),b=en},t.onRelease=t.onGestureStart=function(q,G){if(l.offset&&x(),!G)j.restart(!0);else{Ve.cache++;var D=w(),g,K;n&&(g=f(),K=g+D*.05*-q.velocityX/.227,D*=Ur(f,g,K,Po(h,Xt)),L.vars.scrollX=T(K)),g=l(),K=g+D*.05*-q.velocityY/.227,D*=Ur(l,g,K,Po(h,At)),L.vars.scrollY=C(K),L.invalidate().duration(D).play(.01),(Oo&&L.vars.scrollY>=c||g>=c-1)&&re.to({},{onUpdate:ee,duration:D})}r&&r(q)},t.onWheel=function(){L._ts&&L.pause(),Nt()-m>1e3&&(b=0,m=Nt())},t.onChange=function(q,G,D,g,K){if(en!==b&&I(),G&&n&&f(T(g[2]===G?$+(q.startX-q.x):f()+G-g[1])),D){l.offset&&x();var ie=K[2]===D,R=ie?O+q.startY-q.y:l()+D-K[1],B=C(R);ie&&R!==B&&(O+=B-R),l(B)}(D||G)&&Do()},t.onEnable=function(){ki(h,n?!1:"x"),$e.addEventListener("refresh",ee),_t(Xe,"resize",ee),l.smooth&&(l.target.style.scrollBehavior="auto",l.smooth=f.smooth=!1),P.enable()},t.onDisable=function(){ki(h,!0),It(Xe,"resize",ee),$e.removeEventListener("refresh",ee),P.kill()},t.lockAxis=t.lockAxis!==!1,a=new St(t),a.iOS=Oo,Oo&&!l()&&l(1),Oo&&re.ticker.add(So),j=a._dc,L=re.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:Tl(l,l(),function(){return L.pause()})},onUpdate:Do,onComplete:j.vars.onComplete}),a};$e.sort=function(e){if(Gt(e))return We.sort(e);var t=Xe.pageYOffset||0;return $e.getAll().forEach(function(o){return o._sortY=o.trigger?t+o.trigger.getBoundingClientRect().top:o.start+Xe.innerHeight}),We.sort(e||function(o,n){return(o.vars.refreshPriority||0)*-1e6+(o.vars.containerAnimation?1e6:o._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};$e.observe=function(e){return new St(e)};$e.normalizeScroll=function(e){if(typeof e>"u")return $t;if(e===!0&&$t)return $t.enable();if(e===!1){$t&&$t.kill(),$t=e;return}var t=e instanceof St?e:Rc(e);return $t&&$t.target===t.target&&$t.kill(),nn(t.target)&&($t=t),t};$e.core={_getVelocityProp:Vi,_inputObserver:Pl,_scrollers:Ve,_proxies:xo,bridge:{ss:function(){po||rn("scrollStart"),po=Nt()},ref:function(){return Ot}}};pl()&&re.registerPlugin($e);const Bt=[{id:"scene-1",chapter:"01",label:"Identity",start:0,end:.14,headline:{before:"Răzvan-Claudiu ",italic:"Cosma"},copy:["Machine Learning, Computer Vision & Scalable Systems — MSc Informatics at TUM."]},{id:"scene-2",chapter:"02",label:"Architecture",start:.14,end:.3,headline:{before:"Built from ",italic:"First",after:" Principles"},copy:["From low-level FPGA logic and C++ rendering pipelines to Vision Transformers and distributed microservices."]},{id:"scene-3",chapter:"03",label:"Research",start:.3,end:.46,headline:{before:"Seeing in ",italic:"Three",after:" Dimensions"},copy:["Replaced sparse clinical OCT interpolation with a ResUNet trained on perceptual loss to reconstruct dense retinal volumes.","A fine-tuned DINOv3 Vision Transformer isolates the RPE surface to track volumetric drusen evolution over time."]},{id:"scene-4",chapter:"04",label:"Trajectory",start:.46,end:.61,headline:{before:"Engineering at ",italic:"Scale"},copy:["Production software delivery across Bosch, NTT DATA, and European research institutions."]},{id:"scene-5",chapter:"05",label:"Systems",start:.61,end:.75,headline:{before:"From Silicon to ",italic:"Cloud"},copy:["Hardware VHDL MMX SIMD units and C++/OpenGL engines paired with Point-Quadtree spatial routing.","Event-driven AWS microservices over FastAPI, RabbitMQ, WebSockets, and a local Phi-3 support assistant."]},{id:"scene-6",chapter:"06",label:"Works",start:.75,end:.9,headline:{before:"Selected ",italic:"Works"},copy:["Six engineered systems across medical imaging, distributed cloud, explainable ML, and graphics. Select any plate to inspect."]},{id:"scene-7",chapter:"07",label:"Horizon",start:.9,end:1,headline:{before:"Recognition & ",italic:"Next"},copy:["Awarded at TUM.ai EHL Finale (BMW Group) and TU Sofia, alongside international hackathons and engineering volunteering."]}],xl=[{index:"01",title:"ML & Computer Vision",detail:"PyTorch, DINOv3, GenAI, XGBoost",side:"left"},{index:"02",title:"Backend & Cloud",detail:"FastAPI, Spring Boot, RabbitMQ, AWS, K8s",side:"right"},{index:"03",title:"Systems & Hardware",detail:"C/C++, VHDL FPGA, OpenGL, Embedded",side:"left"},{index:"04",title:"Applied Research",detail:"TUM MSc, 3D Medical Imaging",side:"right"}],pr=[{id:"tum-msc",period:"Oct. 2026 – Present",organization:"Technical University of Munich",role:"MSc in Informatics",detail:"Machine Learning & Data Analysis",side:"left",progressCenter:.48},{id:"ntt-data",period:"Dec. 2025 – Jun. 2026",organization:"NTT DATA Romania",role:"Software Developer",detail:"Spring Boot REST APIs, Agile & Enterprise Systems",side:"right",progressCenter:.514},{id:"bosch",period:"Aug. 2025 – Oct. 2025",organization:"Bosch Romania",role:"Software Developer",detail:"80% faster Python pipelines, Flask/SQL & Monitoring",side:"left",progressCenter:.548},{id:"tucn-porto",period:"2022 – Jul. 2026",organization:"TUCN & University of Porto",role:"BEng CS & Erasmus",detail:"Informatics & Computing Engineering",side:"right",progressCenter:.586}],Cl=["TUM.ai EHL Finale · BMW Group (2026)","Best Project Award · TU Sofia (Nov. 2025)","Innovation Labs Accelerator (Mar. 2024)","JunctionX Budapest (Nov. 2023)","Cloudflight Coding Contest (38th & 39th)","First Tech Challenge (2018 & 2019)","ESN Cluj-Napoca & NASA Space Apps"],Hr="./cv/Razvan-Claudiu-Cosma-CV.pdf",Dc="./cv/Razvan-Claudiu-Cosma-CV.pdf#view=FitH&toolbar=0&navpanes=0",Wr="./cv/Razvan-Claudiu-Cosma-CV-preview.png",Fc="Razvan-Claudiu-Cosma-CV.pdf",Lc=["a[href]","button:not([disabled])","input:not([disabled])","select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(", ");function Oc(){return`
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
            href="${Hr}"
            download="${Fc}"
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
            href="${Hr}"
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
          data="${Dc}"
          type="application/pdf"
          aria-label="Răzvan-Claudiu Cosma Curriculum Vitae PDF preview"
        >
          <img
            class="cv-preview-image"
            src="${Wr}"
            alt="Răzvan-Claudiu Cosma Curriculum Vitae (1 page)"
          />
        </object>
        <img
          class="cv-preview-image cv-preview-image--mobile"
          src="${Wr}"
          alt="Răzvan-Claudiu Cosma Curriculum Vitae (1 page)"
        />
      </div>
    </div>
  `}function Xr(e){return Array.from(e.querySelectorAll(Lc)).filter(t=>!t.hasAttribute("disabled")&&t.getAttribute("aria-hidden")!=="true")}function Bc(e){let t=!1,o=null;const n=()=>e.querySelector(".cv-modal"),s=()=>{if(!t)return;t=!1,document.removeEventListener("keydown",i),document.removeEventListener("focusin",r),e.removeAttribute("data-modal-open"),e.innerHTML="",document.querySelector('[data-modal-open="true"]')||document.body.classList.remove("modal-open");const h=o;o=null,h&&h.isConnected&&h.focus({preventScroll:!0})},i=h=>{if(!t)return;if(h.key==="Escape"){h.preventDefault(),s();return}if(h.key!=="Tab")return;const d=n();if(!d)return;const u=Xr(d);if(u.length===0){h.preventDefault(),d.focus({preventScroll:!0});return}const p=u[0],l=u[u.length-1],f=document.activeElement;if(h.shiftKey){(f===p||f===d||!d.contains(f))&&(h.preventDefault(),l.focus({preventScroll:!0}));return}(f===l||!d.contains(f))&&(h.preventDefault(),p.focus({preventScroll:!0}))},r=h=>{if(!t)return;const d=n();d&&h.target instanceof Node&&!d.contains(h.target)&&(Xr(d)[0]??d).focus({preventScroll:!0})};return e.addEventListener("click",h=>{if(!t||!(h.target instanceof Element))return;const d=h.target.closest('[data-close-cv-modal="true"]');d&&e.contains(d)&&s()}),{open:()=>{var u;t||(o=document.activeElement instanceof HTMLElement?document.activeElement:null),t=!0,e.innerHTML=Oc(),e.setAttribute("data-modal-open","true"),document.body.classList.add("modal-open"),document.addEventListener("keydown",i),document.addEventListener("focusin",r);const h=e.querySelector(".cv-modal-btn-primary"),d=n();(u=h??d)==null||u.focus({preventScroll:!0})},close:s,isOpen:()=>t}}function Vr(e){const t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="fixed",t.style.top="0",t.style.left="-9999px",t.style.opacity="0",document.body.appendChild(t),t.focus(),t.select(),t.setSelectionRange(0,e.length);let o=!1;try{o=document.execCommand("copy")}catch{o=!1}return document.body.removeChild(t),o}function Nc(e,t){const o=e.querySelector(".timeline-toggle-label, .toggle-label, [data-toggle-label], span");if(o){o.textContent=t;return}const n=Array.from(e.childNodes).find(s=>s.nodeType===Node.TEXT_NODE&&(s.nodeValue??"").trim().length>0);if(n&&e.children.length>0){n.nodeValue=`${t} `;return}e.textContent=t}function _s(e,t,o){return Math.max(t,Math.min(o,e))}function Gc(e){const t=window.matchMedia("(pointer: fine)"),o=window.matchMedia("(prefers-reduced-motion: reduce)");if(!t.matches||o.matches)return;const n=new Set([...Array.from(e.querySelectorAll(".cv-action-btn, .chrome-btn")),...Array.from(document.querySelectorAll(".cv-action-btn, .chrome-btn"))]),s=4.5;n.forEach(i=>{let r=null,a=0,c=0,h=0;const d=()=>{if(a=0,!r||r.width===0||r.height===0)return;const p=_s((c-(r.left+r.width/2))/(r.width/2),-1,1),l=_s((h-(r.top+r.height/2))/(r.height/2),-1,1),f=_s(p*s,-5,5),y=_s(l*s,-5,5);i.style.transform=`translate3d(${f.toFixed(2)}px,${y.toFixed(2)}px,0)`},u=()=>{a!==0&&(window.cancelAnimationFrame(a),a=0),r=null,i.classList.remove("is-magnetic-tracking"),i.style.transitionProperty="",i.style.transform=""};i.addEventListener("mouseenter",()=>{!t.matches||o.matches||(r=i.getBoundingClientRect(),i.classList.add("is-magnetic-tracking"),i.style.transitionProperty="background-color, border-color, color")}),i.addEventListener("mousemove",p=>{if(!t.matches||o.matches){u();return}r||(r=i.getBoundingClientRect(),i.classList.add("is-magnetic-tracking"),i.style.transitionProperty="background-color, border-color, color"),c=p.clientX,h=p.clientY,a===0&&(a=window.requestAnimationFrame(d))},{passive:!0}),i.addEventListener("mouseleave",u),i.addEventListener("blur",u)})}function Uc(e,t,o){var f;const n=Array.from(e.querySelectorAll(".copy-email-btn")),s=e.querySelector(".copy-feedback");let i;n.forEach(y=>{y.addEventListener("click",async()=>{const v=y.dataset.email??y.getAttribute("data-email")??"";if(v){if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")try{await navigator.clipboard.writeText(v)}catch{Vr(v)}else Vr(v);s&&(s.hasAttribute("aria-live")||s.setAttribute("aria-live","polite"),s.textContent="Email copied to clipboard",i!==void 0&&window.clearTimeout(i),i=window.setTimeout(()=>{s.textContent="",i=void 0},2400))}})}),Array.from(e.querySelectorAll(".print-cv-btn")).forEach(y=>{y.addEventListener("click",()=>{o?o():window.print()})});const a=Array.from(e.querySelectorAll("[data-timeline-filter]")),c=Array.from(e.querySelectorAll(".timeline-entry"));a.forEach(y=>{y.addEventListener("click",()=>{const v=(y.dataset.timelineFilter??"all").trim().toLowerCase();a.forEach(m=>{const w=m===y;m.setAttribute("aria-pressed",w?"true":"false"),m.classList.toggle("is-active",w)}),c.forEach(m=>{const w=(m.dataset.kind??"").trim().toLowerCase(),M=!(v==="all"||w===v);m.hidden!==M&&(m.hidden=M)})})}),Array.from(e.querySelectorAll(".timeline-toggle")).forEach(y=>{y.addEventListener("click",()=>{const m=!(y.getAttribute("aria-expanded")==="true");y.setAttribute("aria-expanded",String(m));const w=y.getAttribute("aria-controls");if(w){const b=e.querySelector(`#${CSS.escape(w)}`)??document.getElementById(w);b&&(b.hidden=!m)}Nc(y,m?"Hide details":"Show details")})});const d=Array.from(e.querySelectorAll("[data-project-filter]")),u=Array.from(e.querySelectorAll(".project-entry")),p=e.querySelector("[data-project-count], [data-projects-count], #project-count, .project-count, .projects-count"),l=((f=p==null?void 0:p.textContent)==null?void 0:f.trim())??"";d.forEach(y=>{y.addEventListener("click",()=>{const v=(y.dataset.projectFilter??"all").trim(),m=v.toLowerCase();d.forEach(b=>{const M=b===y;b.setAttribute("aria-pressed",M?"true":"false"),b.classList.toggle("is-active",M)});let w=0;if(u.forEach(b=>{const M=(b.dataset.category??"").trim(),P=m==="all"||M===v||M.toLowerCase()===m,A=!P;b.hidden!==A&&(b.hidden=A),P&&(w+=1)}),p){const b=u.length,M=w===1?"project":"projects",P=b===1?"project":"projects";p.dataset.count=String(w),/^\d+$/.test(l)?p.textContent=String(w):/\bof\b/i.test(l)?p.textContent=`Showing ${w} of ${b} ${P}`:/^showing\b/i.test(l)?p.textContent=w===b?`Showing ${w} ${M}`:`Showing ${w} of ${b} ${M}`:p.textContent=w===b?`${w} ${M}`:`${w} of ${b} ${M}`}})}),e.addEventListener("click",y=>{const v=y.target;if(!(v instanceof Element))return;const m=v.closest("[data-open-project]");if(!m||!e.contains(m))return;const w=m.dataset.openProject??m.getAttribute("data-open-project");w&&t(w)}),Gc(e)}const Yt={tagline:"Machine Learning, Computer Vision & Scalable Systems — MSc Informatics at TUM.",location:"Munich, Germany / Cluj-Napoca, Romania",email:"razvicosma@icloud.com",phonePrintOnly:"+40 724 966 977",githubUrl:"https://github.com/razvicosma",siteUrl:"https://razvicosma.github.io",linkedinUrl:"https://linkedin.com/in/razvicosma"},zc=[{id:"tum-msc",kind:"education",organization:"Technical University of Munich",roleOrDegree:"MSc in Informatics — Machine Learning & Data Analysis",period:"Oct. 2026 – Present",location:"Munich, Germany",logo:"./logos/tum.png",logoAlt:"Technical University of Munich logo",summary:"Graduate studies focused on statistical machine learning, computer vision, and large-scale data analysis.",highlights:["Specializing in Machine Learning and Data Analysis within the Informatics graduate track."],expandedByDefault:!1},{id:"ntt-data",kind:"experience",organization:"NTT DATA Romania",roleOrDegree:"Software Developer",period:"Dec. 2025 – Jun. 2026",location:"Cluj-Napoca, Romania",logo:"./logos/ntt.png",logoAlt:"NTT DATA Romania logo",summary:"Backend-focused software engineering across enterprise REST services and cross-stack training.",highlights:["Built a REST API from scratch using Spring Boot in an Agile team, collaborating via Git and documenting endpoints with Swagger.","Completed intensive hands-on training across the stack, covering Frontend development, QA practices, and Mainframe systems.","Studied enterprise architecture patterns and legacy system workflows prior to transitioning into a specialized backend role."],expandedByDefault:!0},{id:"tu-sofia",kind:"education",organization:"Technical University of Sofia",roleOrDegree:"Blended Intensive Program — AI & Cybersecurity",period:"Nov. 2025",location:"Sofia, Bulgaria",logo:"./logos/sofia.png",logoAlt:"Technical University of Sofia logo",summary:"Intensive European exchange program focused on applied artificial intelligence and security engineering.",highlights:["Earned the Best Project Award for a multicultural BERT-based spam detection model."],expandedByDefault:!1},{id:"bosch-ro",kind:"experience",organization:"Bosch Romania",roleOrDegree:"Software Developer",period:"Aug. 2025 – Oct. 2025",location:"Cluj-Napoca, Romania",logo:"./logos/bosch.png",logoAlt:"Bosch Romania logo",summary:"Data automation, internal web tooling, and operational reliability for distributed manufacturing stations.",highlights:["Authored Python automation scripts to gather and centralize data from distributed stations, reducing processing time by 80%.","Built a Python/Flask application backed by SQL to migrate legacy spreadsheet workflows into a scalable relational database.","Implemented automated endpoint operational monitoring to track equipment health and catch failures before causing downtime."],expandedByDefault:!0},{id:"u-porto",kind:"education",organization:"University of Porto",roleOrDegree:"Erasmus Mobility — BSc CS / BEng Informatics & Computing Engineering",period:"Feb. 2025 – Jul. 2025",location:"Porto, Portugal",logo:"./logos/porto.png",logoAlt:"University of Porto logo",summary:"Semester-long Erasmus+ academic exchange in computer science and informatics engineering.",highlights:["Completed upper-division coursework across computer science, distributed systems, and software engineering."],expandedByDefault:!1},{id:"tucn-beng",kind:"education",organization:"Technical University of Cluj-Napoca",roleOrDegree:"BEng in Computer Science & Information Technology",period:"Oct. 2022 – Jul. 2026",location:"Cluj-Napoca, Romania",logo:"./logos/utcn.png",logoAlt:"Technical University of Cluj-Napoca logo",summary:"Undergraduate engineering degree spanning algorithms, computer architecture, operating systems, and applied AI.",highlights:["Bachelor thesis focused on 3D OCT retinal drusen evolution tracking with ResUNet segmentation and DINOv3 representations."],expandedByDefault:!1}],hr=[{indexLabel:"01",projectId:"oct-3d-drusen",shortTitle:"3D OCT Drusen Tracking",subtitle:"Thesis · ResUNet + DINOv3",category:"ML & AI"},{indexLabel:"02",projectId:"energy-management-system",shortTitle:"Energy Mgmt System",subtitle:"Microservices · FastAPI + Phi-3",category:"Backend & Full-Stack"},{indexLabel:"03",projectId:"icu-los-predictor",shortTitle:"ICU Length of Stay",subtitle:"MIMIC-III · XGBoost + LIME",category:"ML & AI"},{indexLabel:"04",projectId:"ride-sharing-app",shortTitle:"Ride Sharing Platform",subtitle:"Point Quadtree · Spring + Vaadin",category:"Backend & Full-Stack"},{indexLabel:"05",projectId:"fpga-mmx-embedded",shortTitle:"FPGA MMX & Embedded",subtitle:"VHDL SIMD + C++ Robotics",category:"Systems & Graphics"},{indexLabel:"06",projectId:"tropical-grandprix",shortTitle:"Tropical GrandPrix",subtitle:"C++ · OpenGL + Blender",category:"Systems & Graphics"}],Qo=[{id:"oct-3d-drusen",title:"3D OCT Drusen Evolution Tracking",shortTitle:"3D OCT Drusen Tracking",category:"ML & AI",context:"BEng Thesis · Medical Computer Vision",stack:["Python","PyTorch","ResUNet","DINOv3","3D Visualization"],summary:"Deep learning pipeline combining retinal layer/drusen segmentation and 3D reconstruction with a multidimensional viewer to track age-related macular degeneration (AMD) progression across longitudinal OCT scans.",architecture:"Integrates a ResUNet segmentation stage with DINOv3 feature representations and volumetric alignment feeding an interactive multidimensional OCT inspection view.",highlights:["Couples automated segmentation with 3D volumetric reconstruction for longitudinal retinal evaluation.","Provides multidimensional slice and volume inspection to monitor drusen morphology over time."],repoUrl:"https://github.com/razvicosma/OCT-3D-Drusen-Evolution-Tracking",featured:!0},{id:"energy-management-system",title:"Energy Management System",shortTitle:"Energy Management System",category:"Backend & Full-Stack",context:"Distributed Microservices & Local AI",stack:["Python","FastAPI","RabbitMQ","WebSockets","Phi-3","Docker"],summary:"Microservices-based smart energy monitoring platform handling real-time device telemetry, asynchronous message brokering, threshold alerting, and local Phi-3 assistant support.",architecture:"Decoupled FastAPI services communicating over RabbitMQ queues, pushing live consumption alerts via WebSockets and exposing a Phi-3-backed query layer.",highlights:["Asynchronous device telemetry ingestion and decoupled service orchestration through RabbitMQ.","Real-time WebSocket alerting paired with an integrated Phi-3 language model assistant."],repoUrl:"https://github.com/razvicosma/Energy-Management-System",featured:!0},{id:"icu-los-predictor",title:"ICU Length of Stay Predictor",shortTitle:"ICU Length of Stay",category:"ML & AI",context:"Clinical Tabular ML & Explainability",stack:["Python","Jupyter Notebook","XGBoost","LIME","Scikit-learn"],summary:"Explainable machine learning pipeline predicting hospital ICU length of stay for tachycardia patients using clinical records from the MIMIC-III dataset.",architecture:"Data preprocessing and cohort extraction over MIMIC-III feeding gradient-boosted trees (XGBoost) with local surrogate explanations generated via LIME.",highlights:["Models clinical stay duration on MIMIC-III tachycardia cohorts using XGBoost.","Surfaces per-patient feature attributions with LIME to keep predictions interpretable."],repoUrl:"https://github.com/razvicosma/ICU-Length-of-Stay-Prediction",featured:!0},{id:"ride-sharing-app",title:"Ride Sharing Platform",shortTitle:"Ride Sharing Platform",category:"Backend & Full-Stack",context:"Spatial Indexing & Full-Stack Engineering",stack:["Java","Spring Boot","Vaadin","Point Quadtree","JUnit"],summary:"Full-stack ride-sharing platform backed by custom Point Quadtree spatial indexing and driver-passenger matching algorithms.",architecture:"Spring Boot domain and matching services paired with a Vaadin web interface and an in-memory Point Quadtree spatial index verified by JUnit test suites.",highlights:["Implemented a custom Point Quadtree spatial index for fast proximity lookup and rider-driver pairing.","Covered core spatial and matching algorithms with comprehensive JUnit unit tests."],repoUrl:"https://github.com/razvicosma/Ride-Sharing-App",featured:!0},{id:"fpga-mmx-embedded",title:"Hardware, FPGA MMX SIMD & Embedded Systems",shortTitle:"FPGA MMX & Embedded",category:"Systems & Graphics",context:"Digital Hardware & Embedded Control",stack:["VHDL","FPGA","SIMD / MMX","C++","Embedded Sensors"],summary:"Hardware design of an MMX SIMD execution unit mapped to an FPGA for parallel multimedia instructions, alongside processor design and autonomous embedded robotics.",architecture:"Synthesizable VHDL datapath and SIMD ALU pipelines for FPGA targets, complemented by bare-metal C++ firmware for sensor acquisition and closed-loop actuation.",highlights:["Designed and mapped a Multimedia Extension (MMX) SIMD instruction unit onto FPGA hardware in VHDL.","Spans low-level digital logic (16-bit MIPS, hardware calculator) through embedded C++ sensing and robotics."],repoUrl:"https://github.com/razvicosma/Multimedia-Extension-Unit",secondaryLinks:[{label:"16-Bit MIPS",url:"https://github.com/razvicosma/Single-Cycle-16-Bit-MIPS"},{label:"Pocket Calculator",url:"https://github.com/razvicosma/Pocket-Calculator"},{label:"Radar Detector",url:"https://github.com/razvicosma/Radar-Detector"},{label:"Line Follower Robot",url:"https://github.com/razvicosma/Line-Follower-Robot"}],featured:!0},{id:"tropical-grandprix",title:"Tropical GrandPrix Simulation",shortTitle:"Tropical GrandPrix",category:"Systems & Graphics",context:"Real-Time 3D Graphics & Rendering",stack:["C++","OpenGL","GLSL","Blender"],summary:"Interactive 3D racing simulation built from custom OpenGL shaders and Blender assets with dynamic lighting, weather systems, and free camera control.",architecture:"Real-time C++ rendering loop driving Blinn-Phong/dynamic lighting, directional day-night transitions, fog, rain particle passes, and exported Blender meshes.",highlights:["Implements dynamic lighting, rain and fog atmospheric effects, and smooth day-night cycles.","Includes custom Blender 3D track/vehicle modeling and interactive user-controlled camera navigation."],repoUrl:"https://github.com/razvicosma/Tropical-GrandPrix-Simulation",featured:!0},{id:"chat-server-ai",title:"Chat Server App with AI Rooms",shortTitle:"Chat Server · AI Rooms",category:"Backend & Full-Stack",context:"Real-Time Messaging & AI Rooms",stack:["Client-Server Architecture","Real-Time Messaging","AI Rooms"],summary:"Multi-room chat server application enabling real-time user conversations alongside dedicated AI-assisted rooms.",architecture:"Room-oriented server handling concurrent client sessions, channel routing, and automated AI participant responses inside dedicated rooms.",highlights:["Supports concurrent multi-room messaging with seamless switching between human and AI-assisted rooms.","Routes room context cleanly to keep conversational state isolated per channel."]},{id:"apartment-booking-app",title:"Apartment Booking App",shortTitle:"Apartment Booking App",category:"Backend & Full-Stack",context:"Desktop Full-Stack & Relational Data",stack:["Java","JavaFX","PostgreSQL","SQL"],summary:"Desktop property booking platform featuring user accounts, multi-criteria search filters, reservation management, and an administrative dashboard.",architecture:"Layered JavaFX client connected to a normalized PostgreSQL database schema for listings, bookings, and user roles.",highlights:["Supports account authentication, filtered property discovery, and end-to-end reservation workflows.","Includes an administrative dashboard for managing listings and booking records."],repoUrl:"https://github.com/razvicosma/Apartment-booking-app"},{id:"single-cycle-mips",title:"Single-Cycle 16-Bit MIPS Processor",shortTitle:"16-Bit MIPS Processor",category:"Systems & Graphics",context:"Computer Architecture · VHDL",stack:["VHDL","Digital Logic","MIPS Architecture"],summary:"Ground-up hardware implementation of a single-cycle 16-bit MIPS processor architecture.",architecture:"Modular VHDL design integrating instruction memory, register file, control unit, ALU, and data memory within a single-cycle datapath.",highlights:["Implements instruction fetch, decode, execute, memory access, and write-back stages in VHDL."],repoUrl:"https://github.com/razvicosma/Single-Cycle-16-Bit-MIPS"},{id:"pocket-calculator",title:"Hardware Pocket Calculator",shortTitle:"Pocket Calculator (VHDL)",category:"Systems & Graphics",context:"Digital System Design · VHDL",stack:["VHDL","Finite State Machines","Digital Logic"],summary:"Fully functional digital pocket calculator designed and verified entirely at the hardware logic level.",architecture:"Synthesizable VHDL arithmetic unit controlled by a finite-state machine handling operand input, operations, and display output.",highlights:["Built purely at the register-transfer and combinational logic level without software emulation."],repoUrl:"https://github.com/razvicosma/Pocket-Calculator"},{id:"radar-detector",title:"Embedded Radar Detector",shortTitle:"Radar Detector",category:"Systems & Graphics",context:"Embedded Systems · C++",stack:["C++","Embedded Hardware","Signal Acquisition"],summary:"Embedded software project interfacing directly with hardware peripherals to capture and detect radar signals.",architecture:"Low-level C++ firmware sampling sensor inputs and classifying thresholded signal events in real time.",highlights:["Direct hardware-software integration for deterministic radar signal detection."],repoUrl:"https://github.com/razvicosma/Radar-Detector"},{id:"line-follower-robot",title:"Autonomous Line Follower Robot",shortTitle:"Line Follower Robot",category:"Systems & Graphics",context:"Embedded Robotics · C++",stack:["C++","Embedded Control","Sensors"],summary:"Embedded control software enabling an autonomous robot to track and follow curved paths using continuous sensor feedback.",architecture:"Closed-loop C++ motor control translating optical array sensor readings into steering corrections.",highlights:["Real-time path tracking and motor actuation driven by on-board sensor telemetry."],repoUrl:"https://github.com/razvicosma/Line-Follower-Robot"},{id:"polynomial-calculator",title:"Polynomial Calculator",shortTitle:"Polynomial Calculator",category:"Backend & Full-Stack",context:"Desktop Application & Automated Testing",stack:["Java","JavaFX","JUnit"],summary:"Desktop mathematics application for symbolic polynomial operations including arithmetic, differentiation, and integration.",architecture:"Object-oriented polynomial model separated from a JavaFX user interface and backed by an automated JUnit test suite.",highlights:["Supports addition, subtraction, multiplication, division, derivatives, and indefinite integrals.","Validated across edge cases with automated JUnit unit tests."],repoUrl:"https://github.com/razvicosma/Polynomial-calculator"},{id:"public-transit-app",title:"Public Transit App",shortTitle:"Public Transit App",category:"Backend & Full-Stack",context:"Cross-Platform Mobile",stack:["Dart","Flutter"],summary:"Cross-platform mobile application helping commuters inspect public transit schedules and plan routes.",architecture:"Reactive Flutter widget hierarchy in Dart providing schedule browsing and route mapping views.",highlights:["Single-codebase mobile interface built in Dart and Flutter for schedule lookup and route planning."],repoUrl:"https://github.com/razvicosma/Public-Transit-App"},{id:"queue-management-system",title:"Queue Management System",shortTitle:"Queue Management System",category:"Backend & Full-Stack",context:"Concurrent Systems · Java",stack:["Java","Multithreading","Concurrency"],summary:"Multi-threaded Java simulation built to model, dispatch, and optimize real-time customer service queues.",architecture:"Concurrent thread-pool server workers coordinated by a central scheduler logging waiting times and throughput.",highlights:["Simulates concurrent client arrivals and multi-server dispatch strategies using Java threads."],repoUrl:"https://github.com/razvicosma/Queue-Management-System"},{id:"order-management-system",title:"Order Management System",shortTitle:"Order Management System",category:"Backend & Full-Stack",context:"Layered Business Logic · Java",stack:["Java","HTML","SQL"],summary:"Software tool to track, update, and process customer orders, inventory, and billing across their full lifecycle.",architecture:"Modular Java business and data-access layers paired with HTML reporting/views for order processing.",highlights:["Manages client records, inventory stock validation, and end-to-end order lifecycle updates."],repoUrl:"https://github.com/razvicosma/Order-Management-System"}],$c=[{title:"TUM.ai EHL Finale",period:"2026",context:"BMW Group Challenge · Munich",description:"Finalist at the TUM.ai Entrepreneurship Hackathon League for an agentic AI product requirements platform built for the BMW Group challenge."},{title:"AI & Cyber @ TU Sofia — Best Project Award",period:"Nov. 2025",context:"Technical University of Sofia · BIP",description:"Awarded Best Project for building a BERT-based spam detection model in a multicultural engineering team."},{title:"Innovation Labs",period:"Mar. 2024",context:"National Start-Up Accelerator · Romania",description:"Qualified for the national start-up accelerator from a nationwide hackathon, leading product mockups and financial analysis."},{title:"JunctionX Budapest",period:"Nov. 2023",context:"International 48-Hour Hackathon · Budapest",description:"Competed in an international 48-hour engineering hackathon building a rapid software prototype under tight deadlines."},{title:"Cloudflight Coding Contest",period:"38th & 39th Editions",context:"Algorithmic Programming Competition",description:"Competed in the 38th and 39th editions solving timed algorithmic and optimization challenges."},{title:"First Tech Challenge",period:"2018 & 2019 Seasons",context:"Competitive Robotics · National Stage",description:"Reached the national stage across two consecutive seasons in high-school competitive robotics."}],Hc=[{organization:"Erasmus Student Network (ESN Cluj-Napoca)",role:"Volunteer",period:"Sept. 2025 – Jul. 2026",description:"Supported incoming international exchange students with academic onboarding, logistics, and community events."},{organization:"NASA Space Apps Challenge Cluj-Napoca",role:"Organizer & Volunteer",period:"Oct. 2025",description:"Co-organized and supported participants during the local Cluj-Napoca edition of the global space and earth-science hackathon."},{organization:"EUT+ Week — TUCN",role:"Event Volunteer",period:"Oct. 2025",description:"Assisted with event coordination and hosting during the European University of Technology alliance week in Cluj-Napoca."}],Wc=[{domain:"Languages",items:["Python","Java","C / C++","SQL","VHDL","Dart","TypeScript / JavaScript","HTML / CSS"]},{domain:"ML & Data Science",items:["PyTorch","Transformers (BERT · DINOv3)","ResUNet","XGBoost","Scikit-learn","LIME","LLM Integration (Phi-3)","3D Medical Imaging (OCT)","Jupyter"]},{domain:"Backend & Cloud",items:["Spring Boot","FastAPI","Flask","RabbitMQ","WebSockets","PostgreSQL","REST APIs & Swagger","Vaadin","JavaFX","Flutter","JUnit","Git"]},{domain:"Tools, Hardware & Graphics",items:["OpenGL","Blender","FPGA & Digital Logic","Embedded C++","Docker","Linux","Agile / Scrum","QA & Mainframe Workflows"]}];function Xc(e){return Qo.find(t=>t.id===e)}const Vc=["a[href]","button:not([disabled])","input:not([disabled])","select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(", ");function To(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Al(e){try{const t=new URL(e,window.location.origin);return t.protocol==="https:"||t.protocol==="http:"?t.href:null}catch{return null}}function Yc(e){if(!e||e.length===0)return"";const t=e.map(o=>{const n=Al(o.url);return n?`<a class="project-modal-secondary-pill" href="${To(n)}" target="_blank" rel="noopener noreferrer">${To(o.label)}<span class="sr-only"> (opens in new tab)</span></a>`:""}).filter(Boolean).join("");return t?`
    <div class="project-modal-secondary">
      <span class="project-modal-secondary-label">Linked Hardware &amp; Embedded Repositories</span>
      <div class="project-modal-secondary-list">${t}</div>
    </div>
  `:""}function jc(e){const t=e.repoUrl?Al(e.repoUrl):null,o=t?`<a class="project-modal-repo-btn" href="${To(t)}" target="_blank" rel="noopener noreferrer"><span>View Repository on GitHub</span><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10L10 4M5 4H10V9" /></svg><span class="sr-only"> (opens in new tab)</span></a>`:'<p class="project-modal-status-note">Private or academic repository — architectural details documented above.</p>',n=Yc(e.secondaryLinks);return`
    <section class="project-modal-section project-modal-links" aria-labelledby="modal-links-title">
      <h3 id="modal-links-title" class="project-modal-heading">Verified Links</h3>
      <div class="project-modal-links-body">
        ${o}
        ${n}
      </div>
    </section>
  `}function qc(e){const t=e.highlights.map(n=>`<li>${To(n)}</li>`).join(""),o=e.stack.map(n=>`<li class="project-modal-tag">${To(n)}</li>`).join("");return`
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
          <span class="project-modal-category">${To(e.category)}</span>
          <span class="project-modal-meta-sep" aria-hidden="true">/</span>
          <span class="project-modal-context">${To(e.context)}</span>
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

      <h2 id="modal-project-title" class="project-modal-title">${To(e.title)}</h2>
      <p class="project-modal-summary">${To(e.summary)}</p>

      <section class="project-modal-section" aria-labelledby="modal-arch-title">
        <h3 id="modal-arch-title" class="project-modal-heading">Architecture &amp; Implementation</h3>
        <p class="project-modal-architecture">${To(e.architecture)}</p>
      </section>

      <section class="project-modal-section" aria-labelledby="modal-highlights-title">
        <h3 id="modal-highlights-title" class="project-modal-heading">Key Highlights</h3>
        <ul class="project-modal-highlights">${t}</ul>
      </section>

      <section class="project-modal-section" aria-labelledby="modal-stack-title">
        <h3 id="modal-stack-title" class="project-modal-heading">Tech Stack</h3>
        <ul class="project-modal-stack">${o}</ul>
      </section>

      ${jc(e)}
    </div>
  `}function Yr(e){return Array.from(e.querySelectorAll(Vc)).filter(t=>!t.hasAttribute("disabled")&&t.getAttribute("aria-hidden")!=="true")}function Qc(e){let t=!1,o=null;const n=()=>e.querySelector(".project-modal"),s=()=>{if(!t)return;t=!1,document.removeEventListener("keydown",i),document.removeEventListener("focusin",r),document.body.classList.remove("modal-open"),e.removeAttribute("data-modal-open"),e.innerHTML="";const h=o;o=null,h&&h.isConnected&&h.focus({preventScroll:!0})},i=h=>{if(!t)return;if(h.key==="Escape"){h.preventDefault(),s();return}if(h.key!=="Tab")return;const d=n();if(!d)return;const u=Yr(d);if(u.length===0){h.preventDefault(),d.focus({preventScroll:!0});return}const p=u[0],l=u[u.length-1],f=document.activeElement;if(h.shiftKey){(f===p||f===d||!d.contains(f))&&(h.preventDefault(),l.focus({preventScroll:!0}));return}(f===l||!d.contains(f))&&(h.preventDefault(),p.focus({preventScroll:!0}))},r=h=>{if(!t)return;const d=n();d&&h.target instanceof Node&&!d.contains(h.target)&&(Yr(d)[0]??d).focus({preventScroll:!0})};return e.addEventListener("click",h=>{if(!t||!(h.target instanceof Element))return;const d=h.target.closest('[data-close-modal="true"]');d&&e.contains(d)&&s()}),{open:h=>{var l;const d=Xc(h);if(!d)return;t||(o=document.activeElement instanceof HTMLElement?document.activeElement:null),t=!0,e.innerHTML=qc(d),e.setAttribute("data-modal-open","true"),document.body.classList.add("modal-open"),document.addEventListener("keydown",i),document.addEventListener("focusin",r);const u=e.querySelector(".modal-close-btn"),p=n();(l=u??p)==null||l.focus({preventScroll:!0})},close:s,isOpen:()=>t}}const Zc=.028,Jc=.026,jr=.008,qr=.14,Kc=.014,e0=.035,Qr=.252,Zr=.008,Ii=.03,Jr=.968,t0=.032;let ds=null;function ze(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function El(e){return Math.max(0,Math.min(1,e))}function bo(e){const t=El(e);return t*t*(3-2*t)}function kl(e){let t=ze(e.before);t.includes("Răzvan-Claudiu ")&&(t=t.replace("Răzvan-Claudiu ",'<span class="nowrap-phrase">Răzvan-Claudiu</span> '));const o=ze(e.italic),n=e.after?ze(e.after):"";return`<span class="reveal-line"><span>${t}<em>${o}</em>${n}</span></span>`}function o0(e){switch(e.id){case"scene-1":return`
        <div class="scroll-cue" aria-hidden="true">
          <span class="scroll-cue-label">Scroll to explore</span>
          <span class="scroll-cue-line"></span>
        </div>
      `;case"scene-2":return`
        <div class="pillar-callouts" aria-label="Core engineering disciplines">
          ${xl.map(t=>`
              <div class="pillar-callout pillar-callout--${t.side}" data-side="${t.side}">
                <span class="pillar-index">${ze(t.index)}</span>
                <span class="pillar-title">${ze(t.title)}</span>
                <span class="pillar-detail">${ze(t.detail)}</span>
                <span class="pillar-rule" aria-hidden="true"></span>
              </div>
            `).join("")}
        </div>
      `;case"scene-4":return`
        <div class="milestone-callouts" aria-label="Engineering and academic milestones">
          ${pr.map((t,o)=>`
              <article
                class="milestone-callout milestone-callout--${t.side}"
                data-milestone-index="${o}"
                data-milestone-id="${ze(t.id)}"
                data-side="${t.side}"
                data-center="${t.progressCenter}"
              >
                <span class="milestone-period">${ze(t.period)}</span>
                <h3 class="milestone-organization">${ze(t.organization)}</h3>
                <p class="milestone-role">${ze(t.role)}</p>
                <p class="milestone-detail">${ze(t.detail)}</p>
              </article>
            `).join("")}
        </div>
      `;case"scene-6":return`
        <div class="gallery-strip">
          <div class="gallery-strip-list" role="group" aria-label="Selected engineering works">
            ${hr.map((t,o)=>`
                <button
                  type="button"
                  class="gallery-strip-btn"
                  data-project-id="${ze(t.projectId)}"
                  data-panel-index="${o}"
                  aria-label="${ze(`${t.indexLabel} ${t.shortTitle} — ${t.subtitle}. Inspect project`)}"
                >
                  <span class="gallery-tab-index">${ze(t.indexLabel)}</span>
                  <span class="gallery-strip-title">${ze(t.shortTitle)}</span>
                </button>
              `).join("")}
          </div>
          <p class="gallery-hint">Select a glass plate or button to inspect architecture</p>
        </div>
      `;case"scene-7":return`
        <div class="recognition-strip" role="list" aria-label="Awards and community recognition">
          ${Cl.map(t=>`<span class="recognition-item" role="listitem">${ze(t)}</span>`).join("")}
        </div>
      `;default:return""}}function n0(){return`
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
  `}function s0(){return`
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
  `}function i0(){return`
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
  `}function r0(){return`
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
  `}function a0(e,t,o){const n=t===0?"h1":"h2",s=t===0,i=e.id==="scene-2"||e.id==="scene-4"||e.id==="scene-6"||e.id==="scene-7",r=`
    <p class="fallback-eyebrow">${ze(e.chapter)} / ${o} · ${ze(e.label)}</p>
    <${n} class="fallback-headline">${kl(e.headline)}</${n}>
    <div class="fallback-copy">
      ${e.copy.map(d=>`<p>${ze(d)}</p>`).join("")}
    </div>
  `;let a="",c="";switch(e.id){case"scene-1":c=`<div class="fallback-visual" aria-hidden="true">${n0()}</div>`;break;case"scene-2":a=`
        <div class="fallback-pillars" aria-label="Core engineering disciplines">
          ${xl.map(d=>`
              <div class="fallback-pillar-card">
                <span class="pillar-index">${ze(d.index)}</span>
                <h3 class="pillar-title">${ze(d.title)}</h3>
                <p class="pillar-detail">${ze(d.detail)}</p>
              </div>
            `).join("")}
        </div>
      `;break;case"scene-3":c=`<div class="fallback-visual" aria-hidden="true">${s0()}</div>`;break;case"scene-4":a=`
        <div class="fallback-milestones" aria-label="Engineering and academic milestones">
          ${pr.map(d=>`
              <article class="fallback-milestone-card">
                <span class="milestone-period">${ze(d.period)}</span>
                <h3 class="milestone-organization">${ze(d.organization)}</h3>
                <p class="milestone-role">${ze(d.role)}</p>
                <p class="milestone-detail">${ze(d.detail)}</p>
              </article>
            `).join("")}
        </div>
      `;break;case"scene-5":c=`<div class="fallback-visual" aria-hidden="true">${i0()}</div>`;break;case"scene-6":a=`
        <div class="fallback-gallery" role="group" aria-label="Selected engineering works">
          ${hr.map(d=>`
              <button
                type="button"
                class="fallback-project-btn"
                data-project-id="${ze(d.projectId)}"
                aria-label="${ze(`${d.indexLabel} ${d.shortTitle} — ${d.subtitle}. Inspect project`)}"
              >
                <span class="fallback-index">${ze(d.indexLabel)} · ${ze(d.category)}</span>
                <span class="fallback-project-title">${ze(d.shortTitle)}</span>
                <span class="fallback-project-subtitle">${ze(d.subtitle)}</span>
              </button>
            `).join("")}
        </div>
      `;break;case"scene-7":a=`
        <div class="fallback-recognition" role="list" aria-label="Awards and community recognition">
          ${Cl.map(d=>`<span class="recognition-item" role="listitem">${ze(d)}</span>`).join("")}
        </div>
        <div class="fallback-visual" aria-hidden="true">${r0()}</div>
      `;break}return`
    <article class="${["fallback-chapter",`fallback-chapter--${ze(e.id)}`,s?"fallback-chapter--hero":"",i?"fallback-chapter--wide":""].filter(Boolean).join(" ")}" data-scene-index="${t}">
      <div class="fallback-chapter-inner">
        <div class="fallback-meta">
          ${r}
          ${a}
        </div>
        ${c}
      </div>
    </article>
  `}function Il(e){const t=Array.from(e.querySelectorAll(".scene-overlay")),o=t.map(l=>l.querySelector(".scene-copy-anchor")),n=t.map(l=>l.querySelector(".scene-eyebrow")),s=t.map(l=>l.querySelector(".reveal-line > span")),i=t.map(l=>l.querySelector(".scene-copy")),r=e.querySelector('.scene-overlay--scene-2, [data-scene-id="scene-2"]')??t[1]??null,a=r?Array.from(r.querySelectorAll(".pillar-callout")):[],c=a.map((l,f)=>f),h=a.map((l,f)=>l.classList.contains("pillar-callout--right")||l.dataset.side==="right"||!l.classList.contains("pillar-callout--left")&&f%2===1?12:-12),d=Array.from(e.querySelectorAll(".milestone-callout")),u=d.map((l,f)=>{var v;const y=Number(l.dataset.center);return Number.isFinite(y)?y:((v=pr[f])==null?void 0:v.progressCenter)??.5}),p=Array.from(e.querySelectorAll(".gallery-strip-btn"));return{hudRoot:e,overlays:t,copyAnchors:o,eyebrows:n,headlineSpans:s,copyBlocks:i,overlayOpacityStr:new Array(t.length).fill(""),overlayTransformStr:new Array(t.length).fill(""),overlayVisible:new Array(t.length).fill(null),overlayActive:new Array(t.length).fill(null),eyebrowTransformStr:new Array(t.length).fill(""),eyebrowOpacityStr:new Array(t.length).fill(""),headlineSpanTransformStr:new Array(t.length).fill(""),copyBlockTransformStr:new Array(t.length).fill(""),copyBlockOpacityStr:new Array(t.length).fill(""),pillars:a,pillarIndices:c,pillarDirX:h,pillarOpacityStr:new Array(a.length).fill(""),pillarTransformStr:new Array(a.length).fill(""),pillarVisible:new Array(a.length).fill(null),milestones:d,milestoneCenters:u,milestoneOpacityStr:new Array(d.length).fill(""),milestoneVisible:new Array(d.length).fill(null),milestoneTransformStr:new Array(d.length).fill(""),milestoneActive:new Array(d.length).fill(null),galleryBtns:p,chapterIndex:document.getElementById("chapter-index"),chapterName:document.getElementById("chapter-name"),chapterFill:document.getElementById("chapter-fill"),reducedMotionQuery:window.matchMedia("(prefers-reduced-motion: reduce)"),lastProgress:Number.NaN,lastActiveScene:-1,lastIsScene6Active:null,lastChapterFillStr:"",lastPillarsActive:null,lastMilestoneIndex:-1,lastHoveredIndex:-2,lastHudTailOpacity:""}}function l0(e,t,o,n){const s=String(Bt.length).padStart(2,"0");e.innerHTML=Bt.map((r,a)=>{const c=a===0?"h1":"h2",h=r.eyebrow?ze(r.eyebrow):`${ze(r.chapter)} / ${ze(r.label)}`;return`
      <section
        class="${["scene-overlay",`scene-overlay--${ze(r.id)}`,a===0?"scene-overlay--hero":"",a===5?"scene-overlay--gallery":"",a===0?"is-active":""].filter(Boolean).join(" ")}"
        data-scene-index="${a}"
        data-scene="${a+1}"
        data-scene-id="${ze(r.id)}"
        aria-hidden="${a===0?"false":"true"}"
      >
        <div class="scene-copy-anchor">
          <p class="scene-eyebrow">${h}</p>
          <${c} class="scene-headline">${kl(r.headline)}</${c}>
          <div class="scene-copy">
            ${r.copy.map(u=>`<p>${ze(u)}</p>`).join("")}
          </div>
        </div>
        ${o0(r)}
      </section>
    `}).join(""),t.innerHTML=`
    <div class="fallback-narrative">
      ${Bt.map((r,a)=>a0(r,a,s)).join("")}
    </div>
  `,ds=Il(e),ds.galleryBtns.forEach((r,a)=>{var h;const c=r.dataset.projectId??((h=hr[a])==null?void 0:h.projectId)??"";r.addEventListener("click",()=>{c&&o(c)}),r.addEventListener("mouseenter",()=>{n(a)}),r.addEventListener("focus",()=>{n(a)}),r.addEventListener("mouseleave",()=>{n(-1)}),r.addEventListener("blur",()=>{n(-1)})}),Array.from(t.querySelectorAll(".fallback-project-btn")).forEach(r=>{const a=r.dataset.projectId??"";r.addEventListener("click",()=>{a&&o(a)})}),bn(0,-1)}function bn(e,t=-1){var r,a;if(!ds){const c=document.getElementById("film-hud");if(!c)return;ds=Il(c)}const o=ds,n=Number.isFinite(e)?El(e):0,s=n!==o.lastProgress,i=t!==o.lastHoveredIndex;if(!(!s&&!i)){if(s){o.lastProgress=n;let c=Bt.length-1;for(let v=0;v<Bt.length;v+=1){const m=Bt[v],w=v===Bt.length-1;if(n>=m.start&&(w?n<=m.end:n<m.end)){c=v;break}}const h=c!==o.lastActiveScene,d=o.reducedMotionQuery.matches;for(let v=0;v<o.overlays.length;v+=1){const m=o.overlays[v],w=Bt[v];if(!w)continue;const b=v===0,M=v===Bt.length-1,P=b?0:w.start-jr,A=M?1:w.end+jr,T=v===c;let C=0,I=0,x=0;n>=P&&n<=A?(C=b?1:bo((n-P)/Zc),I=M?1:bo((A-n)/Jc),x=Math.min(C,I)):n<P?(C=0,I=1):(C=1,I=0);const F=x===0?"0":x===1?"1":x.toFixed(3);F!==o.overlayOpacityStr[v]&&(m.style.opacity=F,o.overlayOpacityStr[v]=F);const L=o.overlayVisible[v],$=x>.005;if($!==L&&(m.style.visibility=$?"visible":"hidden",o.overlayVisible[v]=$),$||L!==!1){const O=o.copyAnchors[v];if(O){const ie=d?0:(1-C)*20,R=d?0:(1-I)*-14,B=ie+R,te=Math.abs(B)<.05?0:B,Q=d?1:.985+.015*x,X=`translate3d(0, ${te.toFixed(1)}px, 0) scale(${Q.toFixed(4)})`;X!==o.overlayTransformStr[v]&&(O.style.transform=X,o.overlayTransformStr[v]=X)}const j=bo(C/.72),ee=bo((C-.1)/.85),q=I,G=bo((C-.22)/.78),D=o.eyebrows[v];if(D){const ie=d?0:(1-j)*10,B=`translate3d(0, ${(Math.abs(ie)<.05?0:ie).toFixed(1)}px, 0)`;B!==o.eyebrowTransformStr[v]&&(D.style.transform=B,o.eyebrowTransformStr[v]=B);const te=Math.min(j,I),Q=te===0?"0":te===1?"1":te.toFixed(3);Q!==o.eyebrowOpacityStr[v]&&(D.style.opacity=Q,o.eyebrowOpacityStr[v]=Q)}const g=o.headlineSpans[v];if(g){const ie=d?0:(1-ee)*105+(1-q)*-65,B=`translate3d(0, ${(Math.abs(ie)<.05?0:ie).toFixed(1)}%, 0)`;B!==o.headlineSpanTransformStr[v]&&(g.style.transform=B,o.headlineSpanTransformStr[v]=B)}const K=o.copyBlocks[v];if(K){const ie=d?0:(1-G)*14,B=`translate3d(0, ${(Math.abs(ie)<.05?0:ie).toFixed(1)}px, 0)`;B!==o.copyBlockTransformStr[v]&&(K.style.transform=B,o.copyBlockTransformStr[v]=B);const te=Math.min(G,I),Q=te===0?"0":te===1?"1":te.toFixed(3);Q!==o.copyBlockOpacityStr[v]&&(K.style.opacity=Q,o.copyBlockOpacityStr[v]=Q)}}T!==o.overlayActive[v]&&(m.classList.toggle("is-active",T),m.setAttribute("aria-hidden",T?"false":"true"),m.style.pointerEvents=T?"":"none",o.overlayActive[v]=T)}if(h){const v=c===5;if(v!==o.lastIsScene6Active){for(let w=0;w<o.galleryBtns.length;w+=1)o.galleryBtns[w].tabIndex=v?0:-1;o.lastIsScene6Active=v}const m=Bt[c];m&&(o.chapterIndex&&(o.chapterIndex.textContent=`${m.chapter} / ${String(Bt.length).padStart(2,"0")}`),o.chapterName&&(o.chapterName.textContent=m.label)),o.lastActiveScene=c}if(o.chapterFill){const v=`scaleX(${n.toFixed(4)})`;v!==o.lastChapterFillStr&&(o.chapterFill.style.transform=v,o.lastChapterFillStr=v)}if(o.pillars.length>0){const v=o.pillarIndices[o.pillarIndices.length-1]??0,m=qr,w=Qr+v*Zr+Ii;if(n>=m&&n<=w){for(let M=0;M<o.pillars.length;M+=1){const P=o.pillars[M],A=o.pillarIndices[M],T=o.pillarDirX[M],C=qr+A*Kc,I=Qr+A*Zr+Ii;let x=0;if(n>=C&&n<=I){const ee=bo((n-C)/e0),q=bo((I-n)/Ii);x=Math.min(ee,q)}const F=x===0?"0":x===1?"1":x.toFixed(3);F!==o.pillarOpacityStr[M]&&(P.style.opacity=F,o.pillarOpacityStr[M]=F);const L=x>.005;L!==o.pillarVisible[M]&&(P.style.visibility=L?"visible":"hidden",o.pillarVisible[M]=L);const $=d?0:(1-x)*T,O=d?0:(1-x)*10,j=`translate3d(${(Math.abs($)<.05?0:$).toFixed(1)}px, ${(Math.abs(O)<.05?0:O).toFixed(1)}px, 0)`;j!==o.pillarTransformStr[M]&&(P.style.transform=j,o.pillarTransformStr[M]=j)}o.lastPillarsActive=!0}else if(o.lastPillarsActive!==!1){const M=d?"translate3d(0.0px, 0.0px, 0)":"";for(let P=0;P<o.pillars.length;P+=1){const A=o.pillars[P],T=o.pillarDirX[P];o.pillarOpacityStr[P]!=="0"&&(A.style.opacity="0",o.pillarOpacityStr[P]="0"),o.pillarVisible[P]!==!1&&(A.style.visibility="hidden",o.pillarVisible[P]=!1);const C=M||`translate3d(${T.toFixed(1)}px, 10.0px, 0)`;o.pillarTransformStr[P]!==C&&(A.style.transform=C,o.pillarTransformStr[P]=C)}o.lastPillarsActive=!1}}const u=((r=Bt[3])==null?void 0:r.start)??.46,p=((a=Bt[3])==null?void 0:a.end)??.61,l=n>=u&&n<=p;let f=-1;if(l&&o.milestones.length>0){for(let m=0;m<o.milestones.length;m+=1){const w=o.milestoneCenters[m],b=m>0?o.milestoneCenters[m-1]:u,M=m<o.milestoneCenters.length-1?o.milestoneCenters[m+1]:p,P=m===0?u+.006:(b+w)*.5,A=m===o.milestoneCenters.length-1?p-.006:(w+M)*.5;let T=0;if(n>=P&&n<=A){const $=bo((n-P)/.012),O=bo((A-n)/.012);T=Math.min($,O)}const C=o.milestones[m],I=T>.005;I&&(f=m);const x=T===0?"0":T===1?"1":T.toFixed(3);x!==o.milestoneOpacityStr[m]&&(C.style.opacity=x,o.milestoneOpacityStr[m]=x),I!==o.milestoneVisible[m]&&(C.style.visibility=I?"visible":"hidden",o.milestoneVisible[m]=I);const F=d?0:(1-T)*12,L=`translate3d(0, ${(Math.abs(F)<.05?0:F).toFixed(1)}px, 0)`;L!==o.milestoneTransformStr[m]&&(C.style.transform=L,o.milestoneTransformStr[m]=L),I!==o.milestoneActive[m]&&(C.classList.toggle("is-active",I),o.milestoneActive[m]=I)}o.lastMilestoneIndex=f}else if(o.lastMilestoneIndex!==-2){const v=d?"translate3d(0, 0.0px, 0)":"translate3d(0, 12.0px, 0)";for(let m=0;m<o.milestones.length;m+=1){const w=o.milestones[m];o.milestoneOpacityStr[m]!=="0"&&(w.style.opacity="0",o.milestoneOpacityStr[m]="0"),o.milestoneVisible[m]!==!1&&(w.style.visibility="hidden",o.milestoneVisible[m]=!1),o.milestoneTransformStr[m]!==v&&(w.style.transform=v,o.milestoneTransformStr[m]=v),o.milestoneActive[m]!==!1&&(w.classList.remove("is-active"),o.milestoneActive[m]=!1)}o.lastMilestoneIndex=-2}const y=n>Jr?(1-bo((n-Jr)/t0)).toFixed(3):"";y!==o.lastHudTailOpacity&&(o.hudRoot.style.opacity=y,o.lastHudTailOpacity=y)}if(i){for(let c=0;c<o.galleryBtns.length;c+=1)o.galleryBtns[c].classList.toggle("is-hovered",c===t);o.lastHoveredIndex=t}}}const c0=["ML & AI","Backend & Full-Stack","Systems & Graphics"];function Ee(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function $o(e){const t=e.trim();if(!t)return null;if(t.startsWith("./")||t.startsWith("/"))return t;try{const o=new URL(t);return o.protocol==="https:"||o.protocol==="http:"||o.protocol==="mailto:"?o.href:null}catch{return null}}function ei(e){return e.replace(/^https?:\/\//i,"").replace(/\/+$/,"")}function u0(){const e=Ee(Yt.email),t=Ee($o(Yt.githubUrl)??"#"),o=Ee($o(Yt.linkedinUrl)??"#"),n=Ee($o(Yt.siteUrl)??"#"),s=Ee(ei(Yt.githubUrl)),i=Ee(ei(Yt.siteUrl)),r=Ee(ei(Yt.linkedinUrl));return`
    <header class="cv-header">
      <p class="cv-eyebrow">Curriculum Vitae · Engineering &amp; Research</p>
      <h1 class="cv-name">Răzvan-Claudiu <em>Cosma</em></h1>
      <p class="cv-tagline">${Ee(Yt.tagline)}</p>
      <p class="cv-location">${Ee(Yt.location)}</p>

      <div class="cv-actions">
        <button
          type="button"
          class="cv-action-btn cv-action-primary copy-email-btn"
          data-email="${e}"
        >
          Copy Email <span class="mono-subtle">${e}</span>
        </button>
        <span class="copy-feedback no-print" aria-live="polite"></span>
        <a
          class="cv-action-btn no-print"
          href="${t}"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub<span class="sr-only"> (opens in new tab)</span>
        </a>
        <a
          class="cv-action-btn no-print"
          href="${o}"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn<span class="sr-only"> (opens in new tab)</span>
        </a>
        <button type="button" class="cv-action-btn print-cv-btn no-print">
          Download CV
        </button>
      </div>

      <div class="cv-print-meta print-only" aria-label="Direct contact details">
        <a href="mailto:${e}">${e}</a>
        <span class="tabular-nums">${Ee(Yt.phonePrintOnly)}</span>
        <a href="${n}">${i}</a>
        <a href="${t}">${s}</a>
        <a href="${o}">${r}</a>
      </div>
    </header>
  `}function d0(e){const t=Ee(e.id),o=Ee(e.kind),n=Ee($o(e.logo)??""),s=!!e.expandedByDefault,i=e.kind==="experience"?"Experience":"Education",r=e.highlights.map(a=>`<li>${Ee(a)}</li>`).join("");return`
    <article class="timeline-entry" data-kind="${o}" data-timeline-id="${t}">
      <div class="timeline-entry-header">
        <div class="timeline-identity">
          <div class="logo-badge">
            <img
              class="timeline-logo"
              src="${n}"
              alt="${Ee(e.logoAlt)}"
              width="32"
              height="32"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div class="timeline-heading-group">
            <div class="timeline-org-row">
              <h3 class="timeline-org">${Ee(e.organization)}</h3>
              <span class="timeline-kind-tag">${i}</span>
            </div>
            <p class="timeline-role">${Ee(e.roleOrDegree)}</p>
          </div>
        </div>
        <div class="timeline-meta">
          <time class="timeline-period tabular-nums">${Ee(e.period)}</time>
          <span class="timeline-location">${Ee(e.location)}</span>
        </div>
      </div>

      <p class="timeline-summary">${Ee(e.summary)}</p>

      <div class="timeline-details-wrap">
        <button
          type="button"
          class="timeline-toggle"
          aria-expanded="${s?"true":"false"}"
          aria-controls="tl-details-${t}"
        >
          <span class="timeline-toggle-label">${s?"Hide details":"Show details"}</span>
        </button>
        <ul
          id="tl-details-${t}"
          class="timeline-details timeline-highlights"${s?"":" hidden"}
        >
          ${r}
        </ul>
      </div>
    </article>
  `}function p0(){return`
    <section id="cv-timeline" class="cv-section" aria-labelledby="cv-timeline-heading">
      <div class="cv-section-header">
        <div class="cv-section-heading-group">
          <span class="cv-section-index tabular-nums" aria-hidden="true">01</span>
          <h2 id="cv-timeline-heading" class="section-heading">Experience &amp; Education</h2>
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
            data-timeline-filter="experience"
            aria-pressed="false"
          >
            Experience
          </button>
          <button
            type="button"
            class="filter-btn"
            data-timeline-filter="education"
            aria-pressed="false"
          >
            Education
          </button>
        </div>
      </div>

      <div class="timeline-list">
        ${zc.map(d0).join("")}
      </div>
    </section>
  `}function h0(e){if(!e||e.length===0)return"";const t=e.map(o=>{const n=$o(o.url);if(!n)return"";const s=Ee(n);return`
        <span class="project-secondary-item">
          <a
            class="project-secondary-chip"
            href="${s}"
            target="_blank"
            rel="noopener noreferrer"
          >
            ${Ee(o.label)}<span class="sr-only"> (opens in new tab)</span>
          </a>
          <span class="project-url print-only-inline">${s}</span>
        </span>
      `}).filter(Boolean).join("");return t?`<div class="project-secondary-links" aria-label="Related repositories">${t}</div>`:""}function f0(e){const t=Ee(e.id),o=Ee(e.category),n=e.repoUrl?$o(e.repoUrl):null,s=e.stack.map(d=>`<li class="stack-tag">${Ee(d)}</li>`).join(""),i=e.highlights.map(d=>`<li>${Ee(d)}</li>`).join(""),r=n?`
      <a
        class="project-repo-link"
        href="${Ee(n)}"
        target="_blank"
        rel="noopener noreferrer"
      >
        GitHub Repository<span class="sr-only"> (opens in new tab)</span>
      </a>
    `:'<span class="repo-private-tag">Private / Local Repository</span>',a=n?`<span class="project-url print-only">${Ee(n)}</span>`:"",c=e.featured?`
      <button
        type="button"
        class="project-inspect-btn"
        data-open-project="${t}"
      >
        Inspect Architecture
      </button>
    `:"",h=h0(e.secondaryLinks);return`
    <article
      class="project-entry${e.featured?" is-featured":""}"
      data-category="${o}"
      data-project-id="${t}"
    >
      <div class="project-entry-header">
        <div class="project-meta">
          <span class="project-category">${o}</span>
          <span class="project-context">${Ee(e.context)}</span>
        </div>
        <h3 class="project-title">${Ee(e.title)}</h3>
      </div>

      <ul class="project-stack" aria-label="Technology stack">
        ${s}
      </ul>

      <div class="project-spec">
        <div class="project-spec-row">
          <span class="spec-label">Built</span>
          <p class="project-summary spec-value">${Ee(e.summary)}</p>
        </div>
        <div class="project-spec-row">
          <span class="spec-label">Architecture</span>
          <p class="project-architecture spec-value">${Ee(e.architecture)}</p>
        </div>
        <div class="project-spec-row">
          <span class="spec-label">Highlights</span>
          <ul class="project-highlights">
            ${i}
          </ul>
        </div>
      </div>

      <footer class="project-footer">
        <div class="project-footer-primary">
          ${r}
          ${c}
        </div>
        ${a}
        ${h}
      </footer>
    </article>
  `}function m0(){const e=c0.map(s=>{const i=Ee(s);return`
      <button
        type="button"
        class="filter-btn"
        data-project-filter="${i}"
        aria-pressed="false"
      >
        ${i}
      </button>
    `}).join(""),t=Qo.map(f0).join(""),o=Qo.filter(s=>s.featured).length,n=Qo.length-o;return`
    <section id="cv-projects" class="cv-section" aria-labelledby="cv-projects-heading">
      <div class="cv-section-header">
        <div class="cv-section-heading-group">
          <span class="cv-section-index tabular-nums" aria-hidden="true">02</span>
          <h2 id="cv-projects-heading" class="section-heading">Selected &amp; Complete Projects</h2>
          <span class="projects-count tabular-nums" aria-live="polite">
            Showing ${Qo.length} of ${Qo.length} projects
          </span>
        </div>
        <span class="projects-print-note print-only">
          ${o} featured in detail · ${n} archive condensed
        </span>
        <div class="filter-bar" role="group" aria-label="Filter projects by domain">
          <button
            type="button"
            class="filter-btn is-active"
            data-project-filter="all"
            aria-pressed="true"
          >
            All (${Qo.length})
          </button>
          ${e}
        </div>
      </div>

      <div class="projects-archive">
        ${t}
      </div>
    </section>
  `}function g0(e){return`
    <article class="award-entry">
      <div class="recognition-entry-header">
        <h4 class="award-title">${Ee(e.title)}</h4>
        <span class="award-period tabular-nums">${Ee(e.period)}</span>
      </div>
      <p class="award-context">${Ee(e.context)}</p>
      <p class="award-description">${Ee(e.description)}</p>
    </article>
  `}function v0(e){return`
    <article class="volunteering-entry">
      <div class="recognition-entry-header">
        <h4 class="volunteering-title">${Ee(e.organization)}</h4>
        <span class="volunteering-period tabular-nums">${Ee(e.period)}</span>
      </div>
      <p class="volunteering-role">${Ee(e.role)}</p>
      <p class="volunteering-description">${Ee(e.description)}</p>
    </article>
  `}function y0(){const e=$c.map(g0).join(""),t=Hc.map(v0).join("");return`
    <section id="cv-recognition" class="cv-section" aria-labelledby="cv-recognition-heading">
      <div class="cv-section-header">
        <div class="cv-section-heading-group">
          <span class="cv-section-index tabular-nums" aria-hidden="true">03</span>
          <h2 id="cv-recognition-heading" class="section-heading">Awards, Competitions &amp; Volunteering</h2>
        </div>
      </div>

      <div class="recognition-grid">
        <div class="recognition-column">
          <h3 class="recognition-subheading">Awards &amp; Competitions</h3>
          ${e}
        </div>
        <div class="recognition-column">
          <h3 class="recognition-subheading">Leadership &amp; Volunteering</h3>
          ${t}
        </div>
      </div>
    </section>
  `}function b0(e){const t=e.items.map(o=>`<li class="skill-item">${Ee(o)}</li>`).join("");return`
    <article class="skill-group">
      <h3 class="skill-domain">${Ee(e.domain)}</h3>
      <ul class="skill-list">
        ${t}
      </ul>
    </article>
  `}function w0(){return`
    <section id="cv-skills" class="cv-section" aria-labelledby="cv-skills-heading">
      <div class="cv-section-header">
        <div class="cv-section-heading-group">
          <span class="cv-section-index tabular-nums" aria-hidden="true">04</span>
          <h2 id="cv-skills-heading" class="section-heading">Technical Skills</h2>
        </div>
      </div>

      <div class="skills-matrix">
        ${Wc.map(b0).join("")}
      </div>
    </section>
  `}function M0(){const e=Ee(Yt.email),t=Ee($o(Yt.githubUrl)??"#"),o=Ee($o(Yt.linkedinUrl)??"#"),n=Ee(ei(Yt.siteUrl));return`
    <footer class="cv-footer" aria-label="Contact and colophon">
      <div class="cv-footer-top">
        <div class="cv-footer-editorial">
          <span class="cv-section-index tabular-nums" aria-hidden="true">05</span>
          <div>
            <h2 class="cv-footer-heading">Contact &amp; Availability</h2>
            <p class="cv-footer-note">
              Open to research collaborations and software, ML, or systems engineering opportunities across Munich and Europe.
            </p>
          </div>
        </div>

        <div class="cv-footer-links">
          <a class="cv-footer-link" href="mailto:${e}">${e}</a>
          <a
            class="cv-footer-link"
            href="${t}"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub<span class="sr-only"> (opens in new tab)</span>
          </a>
          <a
            class="cv-footer-link"
            href="${o}"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn<span class="sr-only"> (opens in new tab)</span>
          </a>
        </div>
      </div>

      <div class="cv-footer-bottom">
        <div class="cv-footer-actions no-print">
          <button type="button" id="replay-film-btn" class="cv-action-btn replay-film-btn">
            Replay 3D Film
          </button>
        </div>
        <p class="cv-colophon">${n}</p>
      </div>
    </footer>
  `}function S0(e){e.innerHTML=`
    <div class="cv-container">
      ${u0()}
      ${p0()}
      ${m0()}
      ${y0()}
      ${w0()}
      ${M0()}
    </div>
  `}const _l={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Ln{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const T0=new $l(-1,1,1,-1,0,1);class P0 extends Wo{constructor(){super(),this.setAttribute("position",new ni([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ni([0,2,0,0,2,0],2))}}const x0=new P0;class fr{constructor(t){this._mesh=new pe(x0,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,T0)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Rl extends Ln{constructor(t,o){super(),this.textureID=o!==void 0?o:"tDiffuse",t instanceof wt?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=si.clone(t.uniforms),this.material=new wt({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new fr(this.material)}render(t,o,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(o),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Kr extends Ln{constructor(t,o){super(),this.scene=t,this.camera=o,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,o,n){const s=t.getContext(),i=t.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),i.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),i.buffers.stencil.setClear(a),i.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(o),this.clear&&t.clear(),t.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(s.EQUAL,1,4294967295),i.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),i.buffers.stencil.setLocked(!0)}}class C0 extends Ln{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class A0{constructor(t,o){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),o===void 0){const n=t.getSize(new W);this._width=n.width,this._height=n.height,o=new Xs(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Vs}),o.texture.name="EffectComposer.rt1"}else this._width=o.width,this._height=o.height;this.renderTarget1=o,this.renderTarget2=o.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Rl(_l),this.copyPass.material.blending=Hl,this.clock=new Wl}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,o){this.passes.splice(o,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const o=this.passes.indexOf(t);o!==-1&&this.passes.splice(o,1)}isLastEnabledPass(t){for(let o=t+1;o<this.passes.length;o++)if(this.passes[o].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const o=this.renderer.getRenderTarget();let n=!1;for(let s=0,i=this.passes.length;s<i;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Kr!==void 0&&(r instanceof Kr?n=!0:r instanceof C0&&(n=!1))}}this.renderer.setRenderTarget(o)}reset(t){if(t===void 0){const o=this.renderer.getSize(new W);this._pixelRatio=this.renderer.getPixelRatio(),this._width=o.width,this._height=o.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,o){this._width=t,this._height=o;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let i=0;i<this.passes.length;i++)this.passes[i].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const E0={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class k0 extends Ln{constructor(){super();const t=E0;this.uniforms=si.clone(t.uniforms),this.material=new Xl({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new fr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,o,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ya.getTransfer(this._outputColorSpace)===Vl&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Yl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===jl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ql?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ja?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ql?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Zl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Jl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(o),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class I0 extends Ln{constructor(t,o,n=null,s=null,i=null){super(),this.scene=t,this.camera=o,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new z}render(t,o,n){const s=t.autoClear;t.autoClear=!1;let i,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(i=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=s}}const _0={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new z(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Fn extends Ln{constructor(t,o,n,s){super(),this.strength=o!==void 0?o:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new W(t.x,t.y):new W(256,256),this.clearColor=new z(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Xs(i,r,{type:Vs}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const p=new Xs(i,r,{type:Vs});p.texture.name="UnrealBloomPass.h"+u,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);const l=new Xs(i,r,{type:Vs});l.texture.name="UnrealBloomPass.v"+u,l.texture.generateMipmaps=!1,this.renderTargetsVertical.push(l),i=Math.round(i/2),r=Math.round(r/2)}const a=_0;this.highPassUniforms=si.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new wt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];i=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new W(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=o,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new Ge(1,1,1),new Ge(1,1,1),new Ge(1,1,1),new Ge(1,1,1),new Ge(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const d=_l;this.copyUniforms=si.clone(d.uniforms),this.blendMaterial=new wt({uniforms:this.copyUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader,blending:go,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new z,this.oldClearAlpha=1,this.basic=new ii,this.fsQuad=new fr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,o){let n=Math.round(t/2),s=Math.round(o/2);this.renderTargetBright.setSize(n,s);for(let i=0;i<this.nMips;i++)this.renderTargetsHorizontal[i].setSize(n,s),this.renderTargetsVertical[i].setSize(n,s),this.separableBlurMaterials[i].uniforms.invSize.value=new W(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,o,n,s,i){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),i&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=Fn.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Fn.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,i&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeparableBlurMaterial(t){const o=[];for(let n=0;n<t;n++)o.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new wt({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new W(.5,.5)},direction:{value:new W(.5,.5)},gaussianCoefficients:{value:o}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new wt({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Fn.BlurDirectionX=new W(1,0);Fn.BlurDirectionY=new W(0,1);const R0=`
float morphHash31(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}

float morphNoise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  vec3 u = f * f * (3.0 - 2.0 * f);

  float n000 = morphHash31(i + vec3(0.0, 0.0, 0.0));
  float n100 = morphHash31(i + vec3(1.0, 0.0, 0.0));
  float n010 = morphHash31(i + vec3(0.0, 1.0, 0.0));
  float n110 = morphHash31(i + vec3(1.0, 1.0, 0.0));
  float n001 = morphHash31(i + vec3(0.0, 0.0, 1.0));
  float n101 = morphHash31(i + vec3(1.0, 0.0, 1.0));
  float n011 = morphHash31(i + vec3(0.0, 1.0, 1.0));
  float n111 = morphHash31(i + vec3(1.0, 1.0, 1.0));

  float nx00 = mix(n000, n100, u.x);
  float nx10 = mix(n010, n110, u.x);
  float nx01 = mix(n001, n101, u.x);
  float nx11 = mix(n011, n111, u.x);

  float nxy0 = mix(nx00, nx10, u.y);
  float nxy1 = mix(nx01, nx11, u.y);

  return mix(nxy0, nxy1, u.z) - 0.5;
}
`,D0=`
#include <common>
uniform float uMorphAmount;
uniform float uMorphMode;
uniform vec3 uMorphCenter;
uniform float uMorphSpan;
uniform float uMorphNoiseScale;
uniform float uMorphEdgeWidth;
uniform vec3 uMorphEdgeColor;
uniform vec3 uMorphCoreColor;
varying vec3 vMorphWorldPos;
${R0}
`,F0=`
#include <project_vertex>
vec4 morphWp = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
  morphWp = instanceMatrix * morphWp;
#endif
morphWp = modelMatrix * morphWp;
vMorphWorldPos = morphWp.xyz;
`,L0=`
#include <clipping_planes_fragment>
float morphEdgeFactor = 0.0;
if (uMorphAmount > 0.001) {
  vec3 morphDelta = vMorphWorldPos - uMorphCenter;
  float safeSpan = max(uMorphSpan, 0.001);
  float morphField = 0.5;
  if (uMorphMode < 0.5) {
    morphField = clamp((morphDelta.y / safeSpan) * 0.5 + 0.5, 0.0, 1.0);
  } else if (uMorphMode < 1.5) {
    morphField = clamp(length(morphDelta) / safeSpan, 0.0, 1.0);
  } else if (uMorphMode < 2.5) {
    morphField = clamp(1.0 - length(morphDelta) / safeSpan, 0.0, 1.0);
  } else if (uMorphMode < 3.5) {
    morphField = clamp(abs(morphDelta.x) / safeSpan, 0.0, 1.0);
  } else {
    morphField = clamp((morphDelta.z / safeSpan) * 0.5 + 0.5, 0.0, 1.0);
  }
  float morphJitter = morphNoise3(vMorphWorldPos * uMorphNoiseScale) * 0.24;
  float morphVal = morphField + morphJitter;
  float morphThreshold = uMorphAmount * (1.0 + uMorphEdgeWidth * 2.0 + 0.24) - uMorphEdgeWidth - 0.12;
  float morphDiff = morphVal - morphThreshold;
  if (morphDiff < 0.0) discard;
  if (uMorphAmount < 0.999) {
    morphEdgeFactor = 1.0 - smoothstep(0.0, max(uMorphEdgeWidth, 0.001), morphDiff);
  }
}
`,O0=`
#include <emissivemap_fragment>
if (morphEdgeFactor > 0.001) {
  vec3 morphEdgeGlow = mix(uMorphEdgeColor, uMorphCoreColor, morphEdgeFactor * morphEdgeFactor);
  totalEmissiveRadiance += morphEdgeGlow * morphEdgeFactor * 2.6;
}
`;function On(e){return{uMorphAmount:{value:0},uMorphMode:{value:(e==null?void 0:e.mode)??0},uMorphCenter:{value:new Ge},uMorphSpan:{value:(e==null?void 0:e.span)??2.4},uMorphNoiseScale:{value:(e==null?void 0:e.noiseScale)??1.65},uMorphEdgeWidth:{value:(e==null?void 0:e.edgeWidth)??.09},uMorphEdgeColor:{value:new z((e==null?void 0:e.edgeColor)??"#9B87F5")},uMorphCoreColor:{value:new z((e==null?void 0:e.coreColor)??"#ECEAF4")}}}function B0(e,t,o="v1"){const n=`morph-dissolve-${o}`;return e.customProgramCacheKey=()=>n,e.onBeforeCompile=s=>{s.uniforms.uMorphAmount=t.uMorphAmount,s.uniforms.uMorphMode=t.uMorphMode,s.uniforms.uMorphCenter=t.uMorphCenter,s.uniforms.uMorphSpan=t.uMorphSpan,s.uniforms.uMorphNoiseScale=t.uMorphNoiseScale,s.uniforms.uMorphEdgeWidth=t.uMorphEdgeWidth,s.uniforms.uMorphEdgeColor=t.uMorphEdgeColor,s.uniforms.uMorphCoreColor=t.uMorphCoreColor,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vMorphWorldPos;`).replace("#include <project_vertex>",F0),s.fragmentShader=s.fragmentShader.replace("#include <common>",D0).replace("#include <clipping_planes_fragment>",L0).replace("#include <emissivemap_fragment>",O0)},e.needsUpdate=!0,e}function Bn(e,t,o="v1"){for(const n of e)B0(n,t,o)}function ps(e){return Math.max(0,Math.min(1,e))}function _i(e,t,o){const n=ps((o-e)/(t-e));return n*n*n*(n*(n*6-15)+10)}function Mo(e,t,o){return e+(t-e)*o}function N0(e){const o=ps(e)*3,n=Math.min(2,Math.floor(o)),s=o-n,i=s*s*(3-2*s);return n+Mo(s,i,.72)}function G0(e){const t=[],o=[],n=[],s=se=>(t.push(se),se),i=se=>(o.push(se),se),r=se=>(o.push(se),n.push(se),se),a=new mt;a.name="ChronometerRingAssembly",a.visible=!1;const c=new mt;a.add(c);const h=new mt;c.add(h);const d=new mt;c.add(d);const u=new mt;c.add(u);const p=new mt;u.add(p);const l=new mt;u.add(l);const f=[new W(1.66,-.14),new W(1.74,-.14),new W(1.78,-.1),new W(1.98,-.1),new W(2.02,-.18),new W(2.11,-.18),new W(2.15,-.13),new W(2.15,-.03),new W(2.12,-.015),new W(2.12,.015),new W(2.15,.03),new W(2.15,.13),new W(2.11,.18),new W(2.02,.18),new W(1.98,.09),new W(1.78,.09),new W(1.74,.15),new W(1.66,.15),new W(1.66,-.14)],y=s(new hs(f,56)),v=r(new Be({color:2105396,metalness:.92,roughness:.32,normalMap:e.brushedNormal,normalScale:new W(.12,.12),roughnessMap:e.brushedRoughness,transparent:!0,depthWrite:!0,opacity:1})),m=new pe(y,v);m.rotation.x=Math.PI*.5,d.add(m);const w=s(new ko(1.72,.012,10,56)),b=r(new Be({color:7231183,emissive:new z("#6E56CF"),emissiveIntensity:.45,metalness:.8,roughness:.22,transparent:!0,depthWrite:!0,opacity:1})),M=new pe(w,b);M.position.z=.155,d.add(M);const P=[new W(1.36,-.075),new W(1.64,-.075),new W(1.67,-.045),new W(1.67,.045),new W(1.64,.085),new W(1.4,.085),new W(1.35,.05),new W(1.35,-.05),new W(1.36,-.075)],A=s(new hs(P,56)),T=i(new ri({color:2760788,emissive:new z("#6E56CF"),emissiveIntensity:.14,roughness:.12,metalness:.1,clearcoat:1,clearcoatRoughness:.08,ior:1.5,reflectivity:.9,envMapIntensity:1.45,transparent:!0,depthWrite:!1,opacity:.56})),C=new pe(A,T);C.rotation.x=Math.PI*.5,d.add(C);const I=60,x=I-4,F=s(new io(1,1,1)),L=r(new Be({color:16777215,metalness:.86,roughness:.24,transparent:!0,depthWrite:!0,opacity:1})),$=new Qt(F,L,x),O=new on,j=new z("#ECEAF4"),ee=new z("#34324D"),q=1.88;let G=0;for(let se=0;se<I;se++){if(se%15===0)continue;const ge=se/I*Math.PI*2,Ce=se%5===0,et=Ce?.135:.075,le=Ce?.022:.011,me=Ce?.036:.022,ne=Math.sin(ge),k=Math.cos(ge);O.position.set(ne*q,k*q,.112),O.rotation.set(0,0,-ge),O.scale.set(le,et,me),O.updateMatrix(),$.setMatrixAt(G,O.matrix),$.setColorAt(G,Ce?j:ee),G++}$.instanceMatrix.needsUpdate=!0,$.instanceColor&&($.instanceColor.needsUpdate=!0),$.matrixAutoUpdate=!1,$.updateMatrix(),d.add($);const D=s(new vo(.06,.025,.05,8)),g=s(new vo(.092,.112,.055,12)),K=[],ie=[],R=2.045;for(let se=0;se<4;se++){const ge=se*Math.PI*.5,Ce=Math.sin(ge)*R,et=Math.cos(ge)*R,le=new pe(g,v);le.position.set(Ce,et,.175),le.rotation.x=Math.PI*.5,le.rotation.y=ge,d.add(le);const me=r(new Be({color:new z("#9B87F5"),emissive:new z("#9B87F5"),emissiveIntensity:.35,metalness:.24,roughness:.14,flatShading:!0,transparent:!0,depthWrite:!0,opacity:1}));K.push(me);const ne=new pe(D,me);ne.position.set(Ce,et,.205),ne.rotation.order="ZXY",ne.rotation.set(-Math.PI*.5,0,-ge),ne.scale.set(.92,1,1.28),d.add(ne),ie.push(ne)}const B=s(new Kl(.032,.21,4)),te=r(new Be({color:15526644,emissive:new z("#C4B5FD"),emissiveIntensity:.55,metalness:.85,roughness:.18,flatShading:!0,transparent:!0,depthWrite:!0,opacity:1})),Q=new pe(B,te);Q.position.set(0,2.27,.19),Q.rotation.set(0,Math.PI*.25,Math.PI),h.add(Q);const X=s(new ko(1.24,.026,12,56)),Se=r(new Be({color:2499645,metalness:.9,roughness:.28,normalMap:e.brushedNormal,normalScale:new W(.12,.12),transparent:!0,depthWrite:!0,opacity:1})),de=new pe(X,Se);u.add(de);const Ne=s(new vo(.88,.92,.04,40)),xe=r(new Be({color:1184290,metalness:.85,roughness:.38,normalMap:e.brushedNormal,normalScale:new W(.08,.08),transparent:!0,depthWrite:!0,opacity:1})),V=new pe(Ne,xe);V.rotation.x=Math.PI*.5,V.position.z=-.08,p.add(V);const U=s(new ko(.62,.008,8,40)),ce=s(new ko(.34,.007,8,32)),ve=i(new Be({color:10328757,emissive:new z("#6E56CF"),emissiveIntensity:.24,metalness:.85,roughness:.28,transparent:!0,depthWrite:!1,opacity:.72})),ke=new pe(U,ve);ke.position.z=-.056,p.add(ke);const S=new pe(ce,ve);S.position.z=-.038,p.add(S);const Qe=s(new io(.008,.22,.008));for(let se=0;se<4;se++){const ge=se*Math.PI*.5,Ce=new pe(Qe,ve);Ce.position.set(Math.sin(ge)*.29,Math.cos(ge)*.29,-.047),Ce.rotation.z=-ge,p.add(Ce)}const N=s(new ec(.115,20,14)),ye=r(new Be({color:2957148,emissive:new z("#6E56CF"),emissiveIntensity:.26,metalness:.82,roughness:.18,transparent:!0,depthWrite:!0,opacity:1})),Me=new pe(N,ye);Me.position.z=-.048,Me.scale.set(1,1,.42),p.add(Me);const H=s(new ko(.125,.014,10,32)),Ue=new pe(H,v);Ue.position.z=-.048,p.add(Ue);const Ye=s(new ko(1.04,.015,10,48,Math.PI*1.35)),Te=r(new Be({color:10192885,emissive:new z("#6E56CF"),emissiveIntensity:.55,metalness:.72,roughness:.2,transparent:!0,depthWrite:!0,opacity:1})),Le=new pe(Ye,Te);l.add(Le);const Ie=s(new vo(.006,.016,.18,6)),ae=new pe(Ie,Se);ae.rotation.z=Math.PI*.5,ae.position.set(-1.31,0,0),u.add(ae);const be=new pe(Ie,Se);be.rotation.z=-Math.PI*.5,be.position.set(1.31,0,0),u.add(be);const Oe=s(new vo(.003,.014,.24,4)),Re=new pe(Oe,Te);Re.position.set(0,1.13,0),Re.rotation.set(0,Math.PI*.25,Math.PI),u.add(Re);const he=new pe(Oe,Te);he.position.set(0,-1.13,0),he.rotation.set(0,Math.PI*.25,0),u.add(he);const Ae=On({mode:2,span:1.85,noiseScale:1.75,edgeWidth:.1});Bn(n,Ae,"chronometer-v1");const je=new z("#9B87F5"),He=new z("#C4B5FD"),ot=new z;let nt=-1,ut=null;const fe=[-1,-1,-1,-1];function Je(se,ge,Ce,et){const le=se>=.44&&se<.648;if(a.visible=le,!le)return;const me=_i(.44,.478,se),ne=me,k=_i(.588,.648,se),ue=1-_i(.598,.646,se),_=ps(ne*ue),oe=ps((se-.47)/(.6-.47)),J=N0(oe),Z=J*Math.PI*.5,qe=(1-me)*-.75,Pe=k*.65;d.rotation.z=Z+qe+Pe,u.rotation.z=-Z*.45-qe*.5,u.rotation.x=Math.sin(oe*Math.PI*2+ge*.35)*.16*(1-k*.7),u.rotation.y=Math.cos(oe*Math.PI*2+ge*.28)*.2*(1-k*.7),p.rotation.z=-Z*.15-ge*.06,l.rotation.z=Z*.28+ge*.12;const st=Mo(-.08,-Math.PI*.42,k),De=1-k*.65;c.rotation.x=st+Ce.smoothY*.14*De,c.rotation.y=Ce.smoothX*.2*De,c.rotation.z=-Ce.smoothX*.05*De;const Fe=et?.56:.8,Ze=Mo(.62,1,me),Ke=Mo(1,1.18,k),Pt=Fe*Ze*Ke;a.scale.setScalar(Pt);const at=et?0:Mo(0,.42,k),gt=et?Mo(.7,.64,k):Mo(.08,.18,k),xt=Mo(-.35,0,me)+Mo(0,-.2,k);a.position.set(at,gt,xt),se<.52?(Ae.uMorphMode.value=2,Ae.uMorphAmount.value=1-me):(Ae.uMorphMode.value=1,Ae.uMorphAmount.value=k),Ae.uMorphCenter.value.copy(a.position);const lt=_>=.995,_e=lt?1:_,vt=Math.abs(_e-nt)>1e-4;if(lt!==ut){for(const Et of n)Et.depthWrite=lt;ut=lt}vt&&(v.opacity=_e,b.opacity=_e,b.emissiveIntensity=.45*_e,T.opacity=.56*_e,T.emissiveIntensity=.14*_e,L.opacity=_e,te.opacity=_e,te.emissiveIntensity=.55*_e,Se.opacity=_e,xe.opacity=_e,ve.opacity=.72*_e,ve.emissiveIntensity=.24*_e,ye.opacity=_e,ye.emissiveIntensity=.26*_e,Te.opacity=_e,Te.emissiveIntensity=.55*_e,nt=_e);const Vt=.14+.04*Math.sin(ge*2.6);for(let Et=0;Et<4;Et++){const yt=Math.abs(J-Et),it=ps(1-yt*1.45),bt=Math.abs(it-fe[Et])>1e-4;if(it===0&&!bt&&!vt)continue;const ro=K[Et],Fo=ie[Et];if((bt||vt)&&(ot.copy(je).lerp(He,it),ro.color.copy(ot),ro.emissive.copy(ot),ro.emissiveIntensity=Mo(.35,.95,it)*_e,ro.opacity=_e,fe[Et]=it),it>0||bt){const Zt=1+it*Vt;Fo.scale.set(.92*Zt,1*Zt,1.28*Zt)}}}function tt(){for(const se of t)se.dispose();for(const se of o)se.dispose()}return{group:a,update:Je,dispose:tt}}function wn(e,t=!1){const o=e[0].index!==null,n=new Set(Object.keys(e[0].attributes)),s=new Set(Object.keys(e[0].morphAttributes)),i={},r={},a=e[0].morphTargetsRelative,c=new Wo;let h=0;for(let d=0;d<e.length;++d){const u=e[d];let p=0;if(o!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const l in u.attributes){if(!n.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+l+'" attribute exists among all geometries, or in none of them.'),null;i[l]===void 0&&(i[l]=[]),i[l].push(u.attributes[l]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const l in u.morphAttributes){if(!s.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;r[l]===void 0&&(r[l]=[]),r[l].push(u.morphAttributes[l])}if(t){let l;if(o)l=u.index.count;else if(u.attributes.position!==void 0)l=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,l,d),h+=l}}if(o){let d=0;const u=[];for(let p=0;p<e.length;++p){const l=e[p].index;for(let f=0;f<l.count;++f)u.push(l.getX(f)+d);d+=e[p].attributes.position.count}c.setIndex(u)}for(const d in i){const u=ea(i[d]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,u)}for(const d in r){const u=r[d][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let p=0;p<u;++p){const l=[];for(let y=0;y<r[d].length;++y)l.push(r[d][y][p]);const f=ea(l);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(f)}}return c}function ea(e){let t,o,n,s=-1,i=0;for(let h=0;h<e.length;++h){const d=e[h];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(o===void 0&&(o=d.itemSize),o!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;i+=d.count*o}const r=new t(i),a=new Mt(r,o,n);let c=0;for(let h=0;h<e.length;++h){const d=e[h];if(d.isInterleavedBufferAttribute){const u=c/o;for(let p=0,l=d.count;p<l;p++)for(let f=0;f<o;f++){const y=d.getComponent(p,f);a.setComponent(p+u,f,y)}}else r.set(d.array,c);c+=d.count*o}return s!==void 0&&(a.gpuType=s),a}const Ri=["oct-3d-drusen","energy-management-system","icu-los-predictor","ride-sharing-app","fpga-mmx-embedded","tropical-grandprix"],wo=1.65,un=1.18,Xo=1.82,ta=.58,U0=.78,z0=.28,Di=.72,$0=.768,oa=.768,na=.816,H0=.775,W0=.815,X0=.874,Rs=.935,dn=new z(460557),V0=new z(1381414),sa=new z(7038863),Y0=new z(11973329),j0=new z(10192885),q0=new z(2499899);function gi(e){return e<0?0:e>1?1:e}function pt(e,t,o){return e+(t-e)*o}function Eo(e,t,o){const n=gi((o-e)/(t-e));return n*n*(3-2*n)}function Fi(e,t,o){const n=gi((o-e)/(t-e));return n*n*n*(n*(n*6-15)+10)}function kn(e,t){const o=e.attributes.position;for(let n=0;n<o.count;n++){const s=o.getX(n),i=o.getY(n),r=o.getZ(n),a=s/t,c=t+r;o.setXYZ(n,c*Math.sin(a),i,c*Math.cos(a)-t)}o.needsUpdate=!0,e.computeVertexNormals(),e.computeBoundingBox(),e.computeBoundingSphere()}function ia(e,t,o,n,s,i,r){const a=new io(e,t,o,12,2,2),c=a.attributes.position,h=t*.5,d=o*.5;for(let u=0;u<c.count;u++){let p=c.getY(u);const l=c.getZ(u);Math.abs(l)>d*.85&&Math.abs(p)>h*.85&&(p-=Math.sign(p)*n),c.setY(u,p+s),c.setZ(u,l+i)}return c.needsUpdate=!0,kn(a,r),a}function ra(e,t,o,n,s,i,r){const a=new io(e,t,o,2,1,2),c=a.attributes.position,h=e*.5,d=o*.5;for(let u=0;u<c.count;u++){let p=c.getX(u);const l=c.getZ(u);Math.abs(l)>d*.85&&Math.abs(p)>h*.85&&(p-=Math.sign(p)*n),c.setX(u,p+s),c.setZ(u,l+i)}return c.needsUpdate=!0,kn(a,r),a}function aa(e,t,o){const n=new Co,s=.14,i=.018;n.moveTo(-s,-i),n.lineTo(s,-i),n.lineTo(s*.82,i),n.lineTo(-s*.82,i),n.closePath();const r=new Rt(n,{depth:.048,bevelEnabled:!0,bevelThickness:.006,bevelSize:.006,bevelSegments:2,curveSegments:2});return r.translate(0,e,t-.024),kn(r,o),r}function Q0(){const t=new vo(.72,.75,2.04,96,24,!0),o=t.attributes.position;for(let n=0;n<o.count;n++){const s=o.getX(n),i=o.getY(n),r=o.getZ(n),a=Math.hypot(s,r);if(a<.001)continue;const c=Math.atan2(r,s),h=gi((i+2.04*.5)/2.04),d=Eo(0,.09,h)*(1-Eo(.91,1,h)),u=.018*Math.sin(h*Math.PI),p=.5+.5*Math.cos(c*24),l=.046*Math.pow(p,1.15)*d,y=(a+u-l)/a;o.setX(n,s*y),o.setZ(n,r*y)}return o.needsUpdate=!0,t.computeVertexNormals(),t}function la(e){if(e){const a=[[0,0],[1.3,0],[1.34,.018],[1.34,.052],[1.29,.066],[1.24,.066],[1.24,.133],[1.18,.147],[1.08,.147],[1.08,.217],[1,.2345],[.92,.2345],[.92,.294],[.86,.3115],[0,.3115]].map(([h,d])=>new W(h,1.4865-d)).reverse(),c=new hs(a,48);return c.computeVertexNormals(),c}const o=[[0,0],[1.38,0],[1.38,.075],[1.32,.095],[1.24,.095],[1.24,.19],[1.18,.21],[1.08,.21],[1.08,.31],[1,.335],[.92,.335],[.92,.42],[.86,.445],[0,.445]].map(([s,i])=>new W(s,-1.62+i)),n=new hs(o,48);return n.computeVertexNormals(),n}function Z0(e){const t=new mt;t.name="gallery-column-assembly",t.visible=!1;const o=[],n=[],s=H=>(o.push(H),H),i=H=>(n.push(H),H),r=new mt;r.name="gallery-column-core",t.add(r);const a=i(new Be({color:1381414,metalness:.82,roughness:.25,normalMap:e.brushedNormal,normalScale:new W(.42,.42),roughnessMap:e.brushedRoughness,transparent:!1,depthWrite:!0})),c=i(new Be({color:7038863,emissive:3683930,emissiveIntensity:.26,metalness:.82,roughness:.24,normalMap:e.brushedNormal,normalScale:new W(.3,.3),transparent:!1,depthWrite:!0})),h=i(new Be({color:7038863,emissive:3683930,emissiveIntensity:.26,metalness:.82,roughness:.24,normalMap:e.brushedNormal,normalScale:new W(.3,.3),transparent:!1,depthWrite:!0})),d=i(new Be({color:11973329,emissive:5196659,emissiveIntensity:.24,metalness:.88,roughness:.18,normalMap:e.brushedNormal,normalScale:new W(.22,.22),transparent:!1,depthWrite:!0})),u=i(new Be({color:1578028,emissive:7231183,emissiveIntensity:.2,roughness:.09,metalness:.18,envMapIntensity:1.35,transparent:!0,opacity:.38,depthWrite:!1})),p=i(new Be({color:10192885,emissive:7231183,emissiveIntensity:.5,roughness:.2,metalness:.1,transparent:!1,depthWrite:!0})),l=Q0(),f=la(!1),y=la(!0),v=s(wn([l,f,y],!1));l.dispose(),f.dispose(),y.dispose(),v.computeBoundingBox(),v.computeBoundingSphere();const m=new pe(v,a);m.name="column-fluted-obsidian",r.add(m);const w=new ko(1.242,.013,8,48);w.rotateX(Math.PI*.5);const b=new ko(.925,.012,8,48);b.rotateX(Math.PI*.5);const M=[w.clone().translate(0,-1.43,0),b.clone().translate(0,-1.2,0),b.clone().translate(0,1.192,0),w.clone().translate(0,1.353,0)];w.dispose(),b.dispose();const P=s(wn(M,!1));for(const H of M)H.dispose();P.computeBoundingBox(),P.computeBoundingSphere();const A=new pe(P,h);A.name="column-trim-rings",r.add(A);const T=s(new ko(1.322,.0085,8,48));T.rotateX(Math.PI*.5),T.translate(0,1.477,0),T.computeBoundingBox(),T.computeBoundingSphere();const C=new pe(T,d);C.name="column-top-chamfer-ring",r.add(C);const I=s(new vo(.84,.86,2.38,48,1,!0)),x=new pe(I,u);x.name="column-smoked-glass-core",r.add(x);const F=s(new vo(.18,.18,2.48,24,1)),L=new pe(F,p);L.name="column-amethyst-light-rod",r.add(L);const $=new mt;$.name="gallery-panels-group",t.add($);const O=s(new Bo(un,Xo,12,1));O.translate(0,0,.008),kn(O,wo);const j=s(new io(un+.04,Xo+.04,.036,12,1,1));j.translate(0,0,-.015),kn(j,wo);const ee=ia(un+.088,.038,.064,.008,Xo*.5+.019,-.01,wo),q=ia(un+.088,.038,.064,.008,-.929,-.01,wo),G=ra(.038,Xo,.064,.008,-.615,-.01,wo),D=ra(.038,Xo,.064,.008,un*.5+.025,-.01,wo),g=s(wn([ee,q,G,D],!1));ee.dispose(),q.dispose(),G.dispose(),D.dispose(),g.computeBoundingBox(),g.computeBoundingSphere();const K=aa(Xo*.5+.034,-.014,wo),ie=aa(-.9440000000000001,-.014,wo),R=s(wn([K,ie],!1));K.dispose(),ie.dispose(),R.computeBoundingBox(),R.computeBoundingSphere();const B=new io(un-.06,.008,.012,12,1,1);B.translate(0,0,.014),kn(B,wo);const te=Xo*.5-.002,Q=B.clone().translate(0,te,0),X=B.clone().translate(0,-te,0);B.dispose();const Se=s(wn([Q,X],!1));Q.dispose(),X.dispose(),Se.computeBoundingBox(),Se.computeBoundingSphere();const de=i(new Be({color:921375,emissive:1578028,emissiveIntensity:.24,roughness:.12,metalness:.2,envMapIntensity:1.3,transparent:!0,opacity:.92,depthWrite:!1})),Ne=i(new Be({color:2499899,metalness:.88,roughness:.28,normalMap:e.brushedNormal,normalScale:new W(.35,.35),roughnessMap:e.brushedRoughness,transparent:!1,depthWrite:!0})),xe=On({mode:0,span:2.9,noiseScale:1.55,edgeWidth:.095});Bn([a,h,d,Ne,c,p],xe,"gallery-v1");const V=new Qt(g,Ne,Ri.length);V.name="gallery-panel-frames",V.instanceMatrix.setUsage(so),V.frustumCulled=!1,$.add(V);const U=new Qt(R,c,Ri.length);U.name="gallery-panel-clasps",U.instanceMatrix.setUsage(so),U.frustumCulled=!1,$.add(U);const ce=Ri.map((H,Ue)=>{const Ye=new mt;Ye.name=`gallery-monolith-${H}`,$.add(Ye);const Te=e.panelTextures[H]??null,Le=i(new Be({map:Te,emissiveMap:Te,emissive:new z(16777215),emissiveIntensity:ta,roughness:.28,metalness:.08,transparent:!0,opacity:1})),Ie=i(new Be({color:10328757,emissive:7231183,emissiveIntensity:.24,metalness:.85,roughness:.22,transparent:!0,opacity:1})),ae=new pe(O,Le);ae.name=`gallery-panel-${H}`,ae.userData={projectId:H,panelIndex:Ue},Ye.add(ae);const be=new pe(j,de);be.name=`gallery-backing-${H}`,Ye.add(be);const Oe=new pe(Se,Ie);Oe.name=`gallery-fillets-${H}`,Ye.add(Oe);const Re=(Ue-2.5)*(Math.PI/3);return{root:Ye,frontMesh:ae,frontMat:Le,accentMat:Ie,cylAngle:Re,hoverAmount:0}}),ve=ce.map(H=>H.frontMesh);let ke=-1,S=null;function Qe(){return ve}function N(H){ke=H}function ye(H,Ue,Ye,Te){if(H<Di||H>Rs){t.visible=!1,S=Ue;return}t.visible=!0;const Le=S===null?.016:Math.min(Math.max(Ue-S,.001),.05);S=Ue;const Ie=Fi(Di,$0,H),ae=Fi(Di,.754,H),be=Eo(oa,na,H),Oe=1-Eo(H0,W0,H),Re=Eo(X0,Rs,H),he=1-Fi(.898,Rs,H),Ae=ae*he,je=Math.sin(gi((H-.88)/.05)*Math.PI),He=Eo(.79,.825,H)*(1-Eo(.874,.902,H)),ot=pt(-Math.PI*1.15,0,Ie),nt=pt(-3.6,0,Ie),ut=Te?.72:1;H<.82?(xe.uMorphMode.value=0,xe.uMorphAmount.value=1-ae,xe.uMorphCenter.value.set(0,nt,0)):(xe.uMorphMode.value=0,xe.uMorphAmount.value=Eo(.892,Rs,H),xe.uMorphCenter.value.set(0,Te?.14:-.1,0));const fe=pt(1,.24,be),Je=Ae*fe*Oe,tt=ut*pt(1,.76,be)*pt(.55,1,Oe);r.visible=Je>.002,r.position.set(0,nt-Re*1.15,pt(0,-2.55,be)),r.rotation.y=ot+Ue*.08*(1-be*.5),r.scale.set(tt,tt*pt(1,.08,Re),tt),a.color.copy(dn).lerp(V0,Je),a.envMapIntensity=Je;const se=Ae*pt(1,.45,be)*Oe;h.color.copy(dn).lerp(sa,se),h.envMapIntensity=se,h.emissiveIntensity=.26*se,d.color.copy(dn).lerp(Y0,se),d.envMapIntensity=se,d.emissiveIntensity=.24*se,u.opacity=.38*Ae*pt(1,.35,be)*Oe,u.emissiveIntensity=(.2+.04*Math.sin(Ue*1.8))*pt(1,.3,be)*Oe;const ge=Ae*pt(1,.22,be)*Oe;p.color.copy(dn).lerp(j0,ge),p.envMapIntensity=ge,p.emissiveIntensity=(.5+.05*Math.sin(Ue*2.1))*pt(1,.25,be)*Oe,c.color.copy(dn).lerp(sa,Ae),c.envMapIntensity=Ae,c.emissiveIntensity=.26*Ae,de.opacity=.92*Ae,Ne.color.copy(dn).lerp(q0,Ae),Ne.envMapIntensity=Ae;const Ce=1-Math.exp(-10*Le);for(let le=0;le<ce.length;le++){const me=ce[le],k=le===ke?1:0;me.hoverAmount=pt(me.hoverAmount,k,Ce);const ue=.005*Math.abs(le-2.5),_=Eo(oa+ue,na+ue,H),oe=me.cylAngle+ot,J=wo*ut,Z=J*Math.sin(oe),qe=nt,Pe=J*Math.cos(oe),st=oe;let De,Fe,Ze,Ke,Pt;if(Te){const kt=le%2,yo=Math.floor(le/2),Jt=kt===0?-.5:.5;De=Jt*1.48,Fe=yo===0?1.88:yo===1?.82:-.24,Ze=-.18-Math.abs(Jt)*.18,Ke=-Jt*.08,Pt=.58}else{const kt=(le-2.5)/2.5;De=kt*2.65,Fe=.58,Ze=-Math.abs(kt)*.42,Ke=-kt*.22,Pt=.84}const at=Math.sin(_*Math.PI)*(Te?.35:.65);let gt=pt(Z,De,_),xt=pt(qe,Fe,_),lt=pt(Pe,Ze,_)+at;const _e=pt(st,Ke,_),vt=Math.sin(Ue*.95+le*.85)*.018*_*(1-Re);xt+=vt;const Vt=z0*me.hoverAmount*He;gt+=Math.sin(_e)*Vt,lt+=Math.cos(_e)*Vt;const Et=Te?.14:-.1,yt=0,it=Te?(le-2.5)/2.5*1.55:De*.92;gt=pt(gt,it,Re),xt=pt(xt,Et,Re),lt=pt(lt,yt,Re);const bt=pt(ut,Pt,_),ro=bt*pt(1,1.05,Re),Fo=bt*pt(1,.018,Re),Zt=bt*pt(1,.28,Re);me.root.position.set(gt,xt,lt),me.root.rotation.set(0,pt(_e,0,Re),0),me.root.scale.set(ro,Fo,Zt),me.root.updateMatrix(),V.setMatrixAt(le,me.root.matrix),U.setMatrixAt(le,me.root.matrix),me.frontMat.opacity=Ae,me.frontMat.depthWrite=Ae>.45,me.frontMat.emissiveIntensity=pt(ta,U0,me.hoverAmount*He)*Ae,me.accentMat.opacity=Ae,me.accentMat.emissiveIntensity=pt(.24,.82,me.hoverAmount*He)*Ae+je*.95}V.instanceMatrix.needsUpdate=!0,U.instanceMatrix.needsUpdate=!0;const et=(Ye.active?1:.45)*(1-Re);t.rotation.y=Ye.smoothX*.052*et,t.rotation.x=-Ye.smoothY*.03*et}function Me(){V.dispose(),U.dispose();for(const H of o)H.dispose();for(const H of n)H.dispose()}return{group:t,update:ye,dispose:Me,getInteractiveMeshes:Qe,setHoveredIndex:N}}const vi=`
vec3 mod289(vec3 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 mod289(vec4 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 permute(vec4 x) {
  return mod289(((x * 34.0) + 1.0) * x);
}

vec4 taylorInvSqrt(vec4 r) {
  return 1.79284291400159 - 0.85373472095314 * r;
}

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);

  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;

  i = mod289(i);
  vec4 p = permute(
    permute(
      permute(i.z + vec4(0.0, i1.z, i2.z, 1.0)) +
        i.y +
        vec4(0.0, i1.y, i2.y, 1.0)
    ) +
      i.x +
      vec4(0.0, i1.x, i2.x, 1.0)
  );

  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);

  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);

  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}
`,yi=`
vec3 snoiseVec3(vec3 x) {
  float s = snoise(x);
  float s1 = snoise(vec3(x.y - 19.1, x.z + 33.4, x.x + 47.2));
  float s2 = snoise(vec3(x.z + 74.2, x.x - 124.5, x.y + 99.4));
  return vec3(s, s1, s2);
}

vec3 curlNoise(vec3 p) {
  const float e = 0.05;
  vec3 dx = vec3(e, 0.0, 0.0);
  vec3 dy = vec3(0.0, e, 0.0);
  vec3 dz = vec3(0.0, 0.0, e);

  vec3 p_x0 = snoiseVec3(p - dx);
  vec3 p_x1 = snoiseVec3(p + dx);
  vec3 p_y0 = snoiseVec3(p - dy);
  vec3 p_y1 = snoiseVec3(p + dy);
  vec3 p_z0 = snoiseVec3(p - dz);
  vec3 p_z1 = snoiseVec3(p + dz);

  float x = p_y1.z - p_y0.z - p_z1.y + p_z0.y;
  float y = p_z1.x - p_z0.x - p_x1.z + p_x0.z;
  float z = p_x1.y - p_x0.y - p_y1.x + p_y0.x;

  const float divisor = 1.0 / (2.0 * e);
  vec3 curl = vec3(x, y, z) * divisor;
  float curlLen = length(curl);
  return curlLen > 0.00001 ? curl / curlLen : vec3(0.0);
}
`,zn=7,$n=96,ca=new z("#090912");function gs(e){return Math.max(0,Math.min(1,e))}function Ds(e,t,o){const n=gs((o-e)/(t-e));return n*n*n*(n*(n*6-15)+10)}function ua(e){return e>=1?1:1-Math.pow(2,-10*e)}function J0(){const t=new Co;t.moveTo(-5.65,-.058),t.lineTo(-4.15,.012),t.lineTo(-1.85,.052),t.lineTo(0,.072),t.lineTo(1.85,.052),t.lineTo(4.15,.012),t.lineTo(5.65,-.058),t.lineTo(5.25,-.155),t.lineTo(2.4,-.21),t.lineTo(0,-.24),t.lineTo(-2.4,-.21),t.lineTo(-5.25,-.155),t.closePath();const o=new Rt(t,{depth:1.16,bevelEnabled:!0,bevelThickness:.065,bevelSize:.055,bevelOffset:0,bevelSegments:2,curveSegments:12});o.translate(0,0,-.58);const n=o.getAttribute("uv");if(n){for(let s=0;s<n.count;s++)n.setXY(s,n.getX(s)*.24,n.getY(s)*.24);n.needsUpdate=!0}return o.computeVertexNormals(),o}function K0(){const e=new Co;e.moveTo(-.134,0),e.lineTo(-.11,.98),e.lineTo(.112,.78),e.lineTo(.134,0),e.closePath();const t=new Rt(e,{depth:.2,bevelEnabled:!0,bevelThickness:.022,bevelSize:.018,bevelOffset:0,bevelSegments:2});t.translate(0,0,-.1),t.rotateY(-Math.PI/2);const o=t.getAttribute("position");for(let n=0;n<o.count;n++){const s=o.getX(n),i=o.getY(n)+.016,r=o.getZ(n),a=gs((r+.15)/.3),c=gs(i),h=(1-a*.2)*(1-c*.16);o.setXYZ(n,s*h,i,r)}return o.needsUpdate=!0,t.computeVertexNormals(),t}function eu(){const e=new vo(.0095,.011,.74,8,2,!1);e.scale(1,1,.65);const t=e.getAttribute("position");for(let o=0;o<t.count;o++){const n=t.getY(o)+.4,s=gs((n-.03)/.74),i=Ys.lerp(.152,.131,s);t.setY(o,n),t.setZ(o,t.getZ(o)+i)}return t.needsUpdate=!0,e.computeVertexNormals(),e}function tu(e){const t=new mt;t.name="HorizonAssembly",t.visible=!1;const o=new mt;t.add(o);const n=J0(),s=new Be({color:new z(1447208),emissive:new z(591892),emissiveIntensity:.12,metalness:.88,roughness:.19,normalMap:e.brushedNormal,normalScale:new W(.18,.18),roughnessMap:e.brushedRoughness,envMapIntensity:1.55}),i=s.color.clone(),r=s.envMapIntensity,a=new pe(n,s);a.castShadow=!1,a.receiveShadow=!1,o.add(a);const c=new io(7.2,.045,.42),h=new Be({color:new z("#17152c"),metalness:.86,roughness:.34,envMapIntensity:1.05}),d=new pe(c,h);d.position.set(0,-.24,-.02),o.add(d);const u=new Bo(60,40);u.rotateX(-Math.PI/2);const p={uOpacity:{value:.96}},l=new wt({uniforms:p,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uOpacity;
      varying vec2 vUv;
      void main() {
        vec2 centered = (vUv - 0.5) * 2.0;
        float dist = length(centered);
        float alpha = (1.0 - smoothstep(0.45, 0.90, dist)) * uOpacity;
        gl_FragColor = vec4(0.027, 0.027, 0.051, alpha);
      }
    `,transparent:!0,depthWrite:!1}),f=new pe(u,l);f.userData.skipMorphSample=!0,f.position.set(0,-.02,.45),f.receiveShadow=!1,o.add(f);const y={uIntensity:{value:0},uTickStep:{value:2.95/3},uTint:{value:new z("#9B87F5")},uDeepTint:{value:new z("#6E56CF")}},v=new Bo(24,10);v.rotateX(-Math.PI/2);const m=new wt({uniforms:y,transparent:!0,depthWrite:!1,blending:go,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uIntensity;
      uniform float uTickStep;
      uniform vec3 uTint;
      uniform vec3 uDeepTint;
      varying vec2 vUv;

      void main() {
        float x = (vUv.x - 0.5) * 2.0;
        float z = (vUv.y - 0.5) * 2.0;
        float ellip = length(vec2(x / 0.90, z / 0.90));
        float radialMask = 1.0 - smoothstep(0.28, 0.90, ellip);
        float xMask = 1.0 - smoothstep(0.28, 0.88, abs(x));
        float zMask = 1.0 - smoothstep(0.24, 0.88, abs(z));
        float edgeMask = radialMask * xMask * zMask;

        float zStreak = exp(-z * z * 3.8);

        // 7 subtle monolith reflection glints aligned with the compressed fin span (analytical nearest-tick Gaussian)
        float tickNorm = vUv.x * 24.0 - 12.0;
        float nearestIdx = clamp(floor(tickNorm / uTickStep + 0.5), -3.0, 3.0);
        float dx = (tickNorm - nearestIdx * uTickStep) * 4.0;
        float prismGlow = exp(-dx * dx) * 0.24;

        float intensity = (zStreak * 0.52 + prismGlow * zStreak) * edgeMask * uIntensity;
        vec3 col = mix(uDeepTint, uTint, zStreak * 0.65);
        gl_FragColor = vec4(col * intensity * 0.40, clamp(intensity * 0.44, 0.0, 0.38));
      }
    `}),w=new pe(v,m);w.userData.skipMorphSample=!0,w.position.set(0,-.017,.92),o.add(w);const b={uIntensity:{value:0},uTickStep:{value:2.95/3},uTopColor:{value:new z("#9B87F5")},uBottomColor:{value:new z("#6E56CF")}},M=new Bo(18,4.2);M.rotateX(-Math.PI/2);const P=new wt({uniforms:b,transparent:!0,depthWrite:!1,blending:go,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uIntensity;
      uniform float uTickStep;
      uniform vec3 uTopColor;
      uniform vec3 uBottomColor;
      varying vec2 vUv;

      void main() {
        float x = (vUv.x - 0.5) * 2.0;
        float y = (vUv.y - 0.5) * 2.0;

        // Smooth elliptical and axis edge feathering so all 4 sides fade smoothly to 0
        float ellip = length(vec2(x / 0.90, y / 0.88));
        float radialMask = 1.0 - smoothstep(0.24, 0.90, ellip);
        float xMask = 1.0 - smoothstep(0.30, 0.90, abs(x));
        float yMask = 1.0 - smoothstep(0.24, 0.88, abs(y));
        float feather = radialMask * xMask * yMask;

        // vUv.y = 1.0 is closer to blade (-Z), vUv.y = 0.0 stretches forward toward camera (+Z)
        float forwardOffset = vUv.y - 0.52;
        float crestGlow = exp(-forwardOffset * forwardOffset * 7.2);

        float worldX = vUv.x * 18.0 - 9.0;
        float nearestIdx = clamp(floor(worldX / uTickStep + 0.5), -3.0, 3.0);
        float dx = (worldX - nearestIdx * uTickStep) * 4.8;
        float finColumn = exp(-dx * dx) * 0.26;

        float combined = (crestGlow * 0.40 + finColumn * crestGlow * 0.55) * feather * uIntensity;
        vec3 col = mix(uBottomColor, uTopColor, smoothstep(0.15, 0.85, vUv.y));
        gl_FragColor = vec4(col * combined * 0.44, clamp(combined * 0.40, 0.0, 0.34));
      }
    `}),A=new pe(M,P);A.userData.skipMorphSample=!0,A.position.set(0,-.014,.88),o.add(A);const T=new qa([new Ge(-5.5,.025,.1),new Ge(-4.15,.084,.1),new Ge(-1.85,.124,.1),new Ge(0,.145,.1),new Ge(1.85,.124,.1),new Ge(4.15,.084,.1),new Ge(5.5,.025,.1)],!1,"catmullrom",.5),C=new $i(T,40,.017,8,!1),I={uIntensity:{value:0},uOpacity:{value:.42},uEdgeColor:{value:new z("#6E56CF")},uMidColor:{value:new z("#9B87F5")},uCoreColor:{value:new z("#C4B5FD")}},x=new wt({uniforms:I,transparent:!0,depthWrite:!1,blending:go,vertexShader:`
      varying vec2 vUv;
      varying vec3 vLocalPos;
      void main() {
        vUv = uv;
        vLocalPos = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uIntensity;
      uniform float uOpacity;
      uniform vec3 uEdgeColor;
      uniform vec3 uMidColor;
      uniform vec3 uCoreColor;
      varying vec2 vUv;
      varying vec3 vLocalPos;

      void main() {
        float normX = abs(vLocalPos.x) / 5.5;
        float spanMask = 1.0 - smoothstep(0.62, 1.0, normX);
        float centerFocus = exp(-normX * normX * 2.8);

        vec3 tint = mix(uEdgeColor, uMidColor, smoothstep(0.96, 0.25, normX));
        tint = mix(tint, uCoreColor, centerFocus * 0.72);

        float alpha = clamp(spanMask * uIntensity * uOpacity, 0.0, uOpacity);
        vec3 irisColor = tint * (0.76 + centerFocus * 0.34) * uIntensity;
        gl_FragColor = vec4(irisColor, alpha);
      }
    `}),F=new pe(C,x);o.add(F);const L=new $i(T,40,.0075,8,!1),$=new Be({color:new z(12891645),emissive:new z(9139445),emissiveIntensity:.78,metalness:.35,roughness:.14}),O=new pe(L,$);o.add(O);const j=K0(),ee=new Be({color:new z(1775922),emissive:new z(723224),emissiveIntensity:.14,metalness:.88,roughness:.18,normalMap:e.brushedNormal,normalScale:new W(.18,.18),envMapIntensity:1.65}),q=ee.color.clone(),G=ee.envMapIntensity,D=new Qt(j,ee,zn);D.instanceMatrix.setUsage(so),D.castShadow=!1,D.receiveShadow=!1,o.add(D);const g=new io(.32,.055,.36),K=new Be({color:new z(2630982),metalness:.88,roughness:.26,envMapIntensity:1.5}),ie=new Qt(g,K,zn);ie.instanceMatrix.setUsage(so),o.add(ie);const R=eu(),B=new Be({color:new z(12891645),emissive:new z(10192885),emissiveIntensity:.62,metalness:.25,roughness:.22}),te=new Qt(R,B,zn);te.instanceMatrix.setUsage(so),o.add(te);const Q=new Bo(.24,1);Q.translate(0,.5,0),Q.rotateY(Math.PI);const X={uIntensity:{value:0},uColor:{value:new z("#8B74F5")}},Se=new wt({uniforms:X,transparent:!0,depthWrite:!1,blending:go,vertexShader:`
      varying float vFade;
      void main() {
        vFade = clamp(position.y, 0.0, 1.0);
        vec4 worldPos = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          worldPos = instanceMatrix * worldPos;
        #endif
        gl_Position = projectionMatrix * modelViewMatrix * worldPos;
      }
    `,fragmentShader:`
      uniform float uIntensity;
      uniform vec3 uColor;
      varying float vFade;

      void main() {
        float entryMask = smoothstep(0.0, 0.18, vFade);
        float tipFade = 1.0 - smoothstep(0.48, 1.0, vFade);
        float falloff = entryMask * tipFade * pow(1.0 - vFade, 1.4);
        float alpha = falloff * 0.18 * uIntensity;
        gl_FragColor = vec4(uColor * falloff * 0.72 * uIntensity, alpha);
      }
    `}),de=new Qt(Q,Se,zn);de.userData.skipMorphSample=!0,de.instanceMatrix.setUsage(so),o.add(de);const Ne=On({mode:3,span:3.8,noiseScale:1.5,edgeWidth:.095});Bn([s,h,$,ee,K,B],Ne,"horizon-v1");const xe=[-3.6,-2.4,-1.2,0,1.2,2.4,3.6],V=[.72,.86,1.02,1.18,1.02,.86,.72],U=new on,ce=new on;ce.rotation.order="YXZ";let ve=-1,ke=null;const S=new Float32Array($n*3),Qe=new Float32Array($n),N=new Float32Array($n),ye=new Float32Array($n*3),Me=[new z("#9B87F5"),new z("#C4B5FD"),new z("#9D9AB5")],H=ae=>{const be=Math.sin(ae*12.9898+78.233)*43758.5453;return be-Math.floor(be)};for(let ae=0;ae<$n;ae++){const be=H(ae*3+1),Oe=H(ae*3+2),Re=H(ae*3+3);let he=(be-.5)*11.6;const Ae=Oe*2.2-.35,je=(Re-.5)*3.4-.4;he<-1.8&&Ae>.9&&(he=Math.abs(he)),S[ae*3]=he,S[ae*3+1]=Ae,S[ae*3+2]=je,Qe[ae]=H(ae+101)*Math.PI*2,N[ae]=.045+H(ae+211)*.055;const He=Me[ae%Me.length];ye[ae*3]=He.r,ye[ae*3+1]=He.g,ye[ae*3+2]=He.b}const Ue=new Wo;Ue.setAttribute("position",new Mt(S,3)),Ue.setAttribute("color",new Mt(ye,3)),Ue.setAttribute("aPhase",new Mt(Qe,1)),Ue.setAttribute("aSpeed",new Mt(N,1));const Ye=typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1,Te={uTime:{value:0},uOpacity:{value:0},uPointScale:{value:38*Ye},uParticleMap:{value:e.particle}},Le=new wt({uniforms:Te,transparent:!0,depthWrite:!1,blending:go,vertexShader:`
      ${vi}
      ${yi}

      attribute float aPhase;
      attribute float aSpeed;
      attribute vec3 color;

      uniform float uTime;
      uniform float uPointScale;

      varying vec3 vColor;

      void main() {
        float span = position.x < -1.65 ? 1.3 : 2.4;
        float wrappedY = mod(position.y + uTime * aSpeed + 0.45, span) - 0.45;
        float swayX = sin(uTime * 0.32 + aPhase) * 0.14;
        float swayZ = cos(uTime * 0.25 + aPhase) * 0.08;

        float finalX = position.x + swayX;
        if (finalX < -1.8 && wrappedY > 0.9) {
          finalX = abs(finalX);
        }

        vec3 curlDrift = curlNoise(vec3(finalX, wrappedY, position.z) * 0.45 + vec3(uTime * 0.12)) * 0.08;
        vec3 displacedPos = vec3(finalX, wrappedY, position.z + swayZ) + curlDrift;

        vec4 mvPosition = modelViewMatrix * vec4(displacedPos, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        gl_PointSize = clamp(uPointScale / max(-mvPosition.z, 1.0), 1.5, 16.0);
        vColor = color;
      }
    `,fragmentShader:`
      uniform sampler2D uParticleMap;
      uniform float uOpacity;

      varying vec3 vColor;

      void main() {
        vec4 tex = texture2D(uParticleMap, gl_PointCoord);
        gl_FragColor = vec4(vColor * tex.rgb, tex.a * uOpacity);
      }
    `}),Ie=new hi(Ue,Le);return t.add(Ie),{group:t,update(ae,be,Oe,Re){if(ae<.88){t.visible=!1;return}t.visible=!0;const he=Ds(.88,.932,ae),Ae=ua(he),je=Ds(.935,1,ae),He=1-Ds(.975,1,ae)*.25,ot=Math.sin(gs((ae-.88)/.05)*Math.PI),nt=Re?.46:1,ut=Re?.52:1,fe=.94+.06*Ae;o.scale.setScalar(nt*fe);const Je=ut*Ys.lerp(.42,1,Ae);a.scale.set(Je,1,1),d.scale.set(Je,1,1),F.scale.set(Je,1,1),O.scale.set(Je,1,1),w.scale.set(Je,1,1),A.scale.set(Je,1,1);const tt=Re?.14:-.1-je*.04,se=Re?Ys.lerp(.52,.4,Ae):Ys.lerp(.34,.24,Ae)-je*.015,ge=.035*(1-je*.35),Ce=Oe.smoothX*ge,et=se+Oe.smoothY*(ge*.55);o.position.set(0,tt,0),o.rotation.set(et,Ce,0),Ne.uMorphMode.value=3,Ne.uMorphAmount.value=1-he,Ne.uMorphCenter.value.set(0,Re?.14:-.1,0),s.color.copy(ca).lerp(i,he),s.envMapIntensity=r*he,s.emissiveIntensity=.12*he*He,ee.color.copy(ca).lerp(q,he),ee.envMapIntensity=G*he,p.uOpacity.value=.96*he*He,f.visible=p.uOpacity.value>.002;const le=.94+Math.sin(be*1.15)*.06,me=he*le*He,ne=me*.78;I.uIntensity.value=me+ot*.65,I.uOpacity.value=.42*he*He,F.visible=I.uOpacity.value>.002,y.uIntensity.value=ne,w.visible=ne>.002,b.uIntensity.value=ne,A.visible=ne>.002,X.uIntensity.value=me,de.visible=me>.002,$.emissiveIntensity=he*.78*le*He+ot*.65,B.emissiveIntensity=he*.62*le*He,ee.emissiveIntensity=.14*(.65+.35*he)*He;const k=Re?.92:2.95/3.6,ue=1.2*k;y.uTickStep.value=ue,b.uTickStep.value=ue;const _=Math.min(ae,.965);if(Math.abs(_-ve)>1e-5||Re!==ke){ve=_,ke=Re;const J=.32;for(let Z=0;Z<zn;Z++){const qe=xe[Z]*ut*k,st=Math.abs(xe[Z])/3.6*.35,De=Ds(.9+st*.022,.952+st*.018,ae),Fe=ua(De),Ze=V[Z]*Math.max(.001,Fe);U.position.set(qe,0,-.02),U.rotation.set(0,J,0),U.scale.set(1,Ze,1),U.updateMatrix(),D.setMatrixAt(Z,U.matrix),te.setMatrixAt(Z,U.matrix),U.position.set(qe,.018,-.02),U.rotation.set(0,J,0),U.scale.set(1,Math.max(.001,Fe),1),U.updateMatrix(),ie.setMatrixAt(Z,U.matrix),ce.position.set(qe,-.012,.56),ce.rotation.set(Math.PI/2,J,0),ce.scale.set(1,Ze*.9,1),ce.updateMatrix(),de.setMatrixAt(Z,ce.matrix)}D.instanceMatrix.needsUpdate=!0,ie.instanceMatrix.needsUpdate=!0,te.instanceMatrix.needsUpdate=!0,de.instanceMatrix.needsUpdate=!0}const oe=he*.32*He;Te.uTime.value=be,Te.uOpacity.value=oe,Ie.visible=oe>.002,Ie.position.x=Oe.smoothX*.18,Ie.position.y=Oe.smoothY*.08},dispose(){n.dispose(),s.dispose(),c.dispose(),h.dispose(),u.dispose(),l.dispose(),v.dispose(),m.dispose(),M.dispose(),P.dispose(),C.dispose(),x.dispose(),L.dispose(),$.dispose(),j.dispose(),ee.dispose(),g.dispose(),K.dispose(),R.dispose(),B.dispose(),Q.dispose(),Se.dispose(),Ue.dispose(),Le.dispose()}}}const da=2400,Kt=18,pa=[-1.36,-.768,-.059,.65,1.36];function mr(e){return e<0?0:e>1?1:e}function Li(e,t,o){const n=mr((o-e)/(t-e));return n*n*(3-2*n)}function Hn(e,t,o){const n=mr((o-e)/(t-e));return n*n*n*(n*(n*6-15)+10)}function ou(e){let t=e>>>0;return()=>{t=t+1831565813|0;let o=Math.imul(t^t>>>15,1|t);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}function gr(e){const t=e.attributes.position,o=e.attributes.uv;if(!(!t||!o)){for(let n=0;n<t.count;n++){const s=t.getX(n),i=t.getY(n),r=t.getZ(n);o.setXY(n,(s+r)*.25,i*.25)}o.needsUpdate=!0}}function nu(e){const t=[[.03,-1.78],[.34,-1.78],[.54,-1.56],[.54,-.96],[.46,-.82],[.46,-.46],[.56,-.32],[.56,.34],[.46,.48],[.46,.84],[.54,.98],[.54,1.54],[.24,1.78],[.03,1.78],[.03,.88],[.18,.72],[.18,-.72],[.03,-.88]],o=e===1?t:t.slice().reverse().map(([s,i])=>[-s,i]),n=new Co;n.moveTo(o[0][0],o[0][1]);for(let s=1;s<o.length;s++)n.lineTo(o[s][0],o[s][1]);return n.closePath(),n}function ha(e){const t=nu(e),o=new Rt(t,{depth:.46,bevelEnabled:!0,bevelThickness:.14,bevelSize:.085,bevelSegments:2,curveSegments:8});if(o.translate(0,0,-.23),o.computeBoundingBox(),o.boundingBox){const n=o.boundingBox.max.y-o.boundingBox.min.y;if(n>0){const i=3.8/n;o.scale(1,i,1)}}return gr(o),o}function su(){const t=new Co;for(let n=0;n<6;n++){const s=n/6*Math.PI*2+Math.PI/6,i=Math.cos(s)*.36,r=Math.sin(s)*.36;n===0?t.moveTo(i,r):t.lineTo(i,r)}t.closePath();const o=new Rt(t,{depth:2.32,bevelEnabled:!0,bevelThickness:.14,bevelSize:.065,bevelSegments:3,curveSegments:1});return o.translate(0,0,-1.16),o.rotateX(Math.PI/2),o}function fa(e,t,o,n){const s=e+(t-e)*.55,i=Math.min(.025,o*.32),r=[new W(e+i,-o),new W(s,-o),new W(s,-o*.62),new W(t-i,-o*.62),new W(t,-o*.62+i)],a=t+.014,c=.008;n?r.push(new W(t,-o*.24),new W(t-.032,-o*.15),new W(t-.032,o*.15),new W(t,o*.24)):r.push(new W(t,-o*.22),new W(a,-o*.22+c),new W(a,o*.22-c),new W(t,o*.22)),r.push(new W(t,o*.62-i),new W(t-i,o*.62),new W(s,o*.62),new W(s,o),new W(e+i,o),new W(e,o-i),new W(e,-o+i),new W(e+i,-o));const h=new hs(r,40);return gr(h),h}function iu(){const e=new Co;e.moveTo(-.2,-.075),e.lineTo(.16,-.075),e.lineTo(.23,-.02),e.lineTo(.23,.02),e.lineTo(.16,.075),e.lineTo(-.2,.075),e.lineTo(-.24,.032),e.lineTo(-.24,-.032),e.closePath();const t=new Rt(e,{depth:.022,bevelEnabled:!0,bevelThickness:.004,bevelSize:.008,bevelSegments:1,curveSegments:1});return t.translate(0,0,-.011),t.rotateX(Math.PI/2),gr(t),t}function ru(e,t){const o=[];let n=0;const s=new Ge,i=new Ge,r=new Ge,a=new Ge,c=new Ge,h=new Ge;for(const b of e){const M=b.geometry.attributes.position;if(!M)continue;const P=b.geometry.index,A=Math.floor(P?P.count/3:M.count/3);for(let T=0;T<A;T++){const C=P?P.getX(T*3):T*3,I=P?P.getX(T*3+1):T*3+1,x=P?P.getX(T*3+2):T*3+2;s.fromBufferAttribute(M,C).applyMatrix4(b.baseMatrix),i.fromBufferAttribute(M,I).applyMatrix4(b.baseMatrix),r.fromBufferAttribute(M,x).applyMatrix4(b.baseMatrix),a.subVectors(i,s),c.subVectors(r,s),h.crossVectors(a,c);const F=h.length()*.5*b.weight;F<=1e-7||(h.normalize(),n+=F,o.push({ax:s.x,ay:s.y,az:s.z,bx:i.x,by:i.y,bz:i.z,cx:r.x,cy:r.y,cz:r.z,nx:h.x,ny:h.y,nz:h.z,ex:b.explodeOffset.x,ey:b.explodeOffset.y,ez:b.explodeOffset.z,cumArea:n}))}}const d=new Float32Array(t*3),u=new Float32Array(t*3),p=new Float32Array(t*3),l=new Float32Array(t*3),f=new Float32Array(t*3),y=ou(10192885),v=new Ge,m=new tc(.35,-.46,0,"XYZ");for(let b=0;b<t;b++){const M=y()*n;let P=0,A=o.length-1;for(;P<A;){const X=P+A>>>1;o[X].cumArea<M?P=X+1:A=X}const T=o[P];let C=y(),I=y();C+I>1&&(C=1-C,I=1-I);const x=1-C-I,F=b*3;d[F]=x*T.ax+C*T.bx+I*T.cx,d[F+1]=x*T.ay+C*T.by+I*T.cy,d[F+2]=x*T.az+C*T.bz+I*T.cz,u[F]=T.nx,u[F+1]=T.ny,u[F+2]=T.nz,p[F]=T.ex,p[F+1]=T.ey,p[F+2]=T.ez;const L=Math.floor(y()*pa.length),$=pa[L],O=(y()-.5)*3.9,j=O/4.2+.5,ee=j-.5,q=ee*ee,G=.25+.34*q-.11*Math.exp(-q/.011)+.025*Math.sin(O*2.4+$*.7),D=j-.435,g=j-.515,K=j-.595,ie=.095*Math.exp(-(D*D)/.0012)+.135*Math.exp(-(g*g)/.0016)+.075*Math.exp(-(K*K)/.001),R=-.24+.28*q+ie+.02*Math.cos(O*2.1-$*.6),B=y();let te;B<.42?te=G+(y()+y()-1)*.07:B<.84?te=R+(y()+y()-1)*.07:te=R-.08+y()*(G-R+.16);const Q=Math.max(-.58,Math.min(.58,te));v.set(O,Q,$).applyEuler(m),l[F]=v.x,l[F+1]=v.y,l[F+2]=v.z,f[F]=y(),f[F+1]=y(),f[F+2]=y()}const w=new Wo;return w.setAttribute("position",new Mt(d,3)),w.setAttribute("aNormal",new Mt(u,3)),w.setAttribute("aExplodeOffset",new Mt(p,3)),w.setAttribute("aTarget",new Mt(l,3)),w.setAttribute("aSeed",new Mt(f,3)),w.computeBoundingSphere(),w}const au=`
  ${vi}
  ${yi}

  attribute vec3 aNormal;
  attribute vec3 aExplodeOffset;
  attribute vec3 aTarget;
  attribute vec3 aSeed;

  uniform float uTime;
  uniform float uExplode;
  uniform float uDissolve;
  uniform float uFade;
  uniform float uPixelRatio;
  uniform float uPivotYaw;
  uniform float uPivotPitch;
  uniform float uPivotY;
  uniform vec3 uTargetOffset;
  uniform float uTargetScale;

  varying float vColorMix;
  varying float vAlpha;
  varying float vSpeed;

  vec3 applyPivotRotation(vec3 v, float yaw, float pitch) {
    float cy = cos(yaw);
    float sy = sin(yaw);
    vec3 yRot = vec3(
      v.x * cy + v.z * sy,
      v.y,
      -v.x * sy + v.z * cy
    );
    float cp = cos(pitch);
    float sp = sin(pitch);
    return vec3(
      yRot.x,
      yRot.y * cp - yRot.z * sp,
      yRot.y * sp + yRot.z * cp
    );
  }

  void main() {
    float stagger = aSeed.x * 0.16;
    float localT = clamp((uDissolve - stagger) / 0.84, 0.0, 1.0);
    float easeT = localT * localT * (3.0 - 2.0 * localT);

    vec3 facetPos = applyPivotRotation(position + aExplodeOffset * uExplode, uPivotYaw, uPivotPitch);
    facetPos.y += uPivotY;
    vec3 facetNormal = applyPivotRotation(aNormal, uPivotYaw, uPivotPitch);

    // Tight normal release + divergence-free 3D curl noise fluid filaments into Scene 3
    float arc = sin(easeT * 3.14159265);
    vec3 curl = curlNoise(facetPos * 0.75 + vec3(uTime * 0.25)) * arc * 0.42;

    vec3 releasedPos = facetPos + facetNormal * (0.05 + 0.12 * aSeed.z) * arc + curl;
    vec3 targetPos = uTargetOffset + aTarget * uTargetScale;
    float morphT = smoothstep(0.06, 0.92, easeT);
    vec3 pos = mix(releasedPos, targetPos, morphT);

    // Subtle harmonic drift as particles settle into the OCT volume
    pos.y += sin(uTime * 1.4 + aSeed.x * 12.0) * 0.02 * morphT;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float baseSize = mix(14.0, 24.0, aSeed.y) * (1.0 + 0.15 * arc);
    float distScale = 1.0 / max(-mvPosition.z, 1.0);
    gl_PointSize = clamp(baseSize * distScale * min(uPixelRatio, 1.5), 2.0, 6.2);

    vColorMix = clamp(morphT * 0.82 + aSeed.z * 0.22, 0.0, 1.0);
    float spark = 0.76 + 0.24 * sin(uTime * 2.6 + aSeed.y * 20.0);
    vAlpha = uFade * spark * smoothstep(0.0, 0.18, uDissolve + 0.04);
    vSpeed = arc;
  }
`,lu=`
  uniform sampler2D uParticleTex;

  varying float vColorMix;
  varying float vAlpha;
  varying float vSpeed;

  void main() {
    vec4 sprite = texture2D(uParticleTex, gl_PointCoord);
    vec3 electricIris = vec3(0.608, 0.529, 0.961);
    vec3 coolMistPearl = vec3(0.925, 0.918, 0.957);
    vec3 color = mix(electricIris, coolMistPearl, vColorMix) + vSpeed * 0.35 * coolMistPearl;

    float alpha = min(sprite.a * vAlpha * 1.15, 1.0);

    gl_FragColor = vec4(color * alpha, alpha);
  }
`;function cu(e){const t=new mt;t.name="MonolithAssembly";const o=new mt;o.name="MonolithPivot",t.add(o);const n=new mt;n.name="MonolithSolids",o.add(n);const s=[],i=[],r=ha(1),a=ha(-1);s.push(r,a);const c=new Be({color:2499645,emissive:new z("#131126"),emissiveIntensity:.22,metalness:.74,roughness:.28,normalMap:e.brushedNormal,normalScale:new W(.2,.2),roughnessMap:e.brushedRoughness,envMapIntensity:1.6,transparent:!0,opacity:1,depthWrite:!0});i.push(c);const h=new pe(r,c);h.name="MonolithShellRight";const d=new pe(a,c);d.name="MonolithShellLeft",n.add(d,h);const u=su();s.push(u);const p=new ri({color:5324704,emissive:new z("#2a1f58"),emissiveIntensity:.32,roughness:.12,metalness:.08,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.9,transparent:!0,opacity:.72,depthWrite:!1});i.push(p);const l=new pe(u,p);l.name="OpticalGlassCore",l.renderOrder=2,n.add(l);const f=new vo(.025,.025,2.75,16);s.push(f);const y=new Be({color:new z("#9B87F5"),emissive:new z("#9B87F5"),emissiveIntensity:.95,roughness:.15,metalness:.1,transparent:!0,opacity:1,depthWrite:!0});i.push(y);const v=new pe(f,y);v.name="OpticalCoreFilament",v.renderOrder=1,l.add(v);const m=fa(.45,.62,.11,!1),w=fa(.49,.74,.15,!0);s.push(m,w);const b=new Be({color:new z("#2b2844"),metalness:.86,roughness:.28,normalMap:e.brushedNormal,normalScale:new W(.12,.12),roughnessMap:e.brushedRoughness,envMapIntensity:1.3,transparent:!0,opacity:1,depthWrite:!0});i.push(b);function M(V,U,ce){const ve=new pe(U,b);return ve.name=V,ve.position.y=ce,n.add(ve),ve}const P=M("CalibrationRingTop",m,.76),A=M("CalibrationRingMid",w,0),T=M("CalibrationRingBottom",m,-.76),C=iu();s.push(C);const I=new ri({color:2828360,metalness:.85,roughness:.18,emissive:new z("#6E56CF"),emissiveIntensity:.08,clearcoat:1,clearcoatRoughness:.14,normalMap:e.brushedNormal,normalScale:new W(.08,.08),roughnessMap:e.brushedRoughness,envMapIntensity:1.65,transparent:!0,opacity:1,depthWrite:!0});i.push(I);const x=new Qt(C,I,Kt);x.name="SignalLamellae",x.instanceMatrix.setUsage(so),n.add(x);const F=On({mode:0,span:2.8,noiseScale:1.55,edgeWidth:.1});Bn([c,p,y,b,I],F,"monolith-v1");const L=new Float32Array(Kt),$=new Float32Array(Kt),O=new Float32Array(Kt),j=new Float32Array(Kt),ee=new Float32Array(Kt),q=new Float32Array(Kt),G=new Float32Array(Kt);for(let V=0;V<Kt;V++){const U=V/(Kt-1)-.5,ce=V/Kt*Math.PI*2+.35;L[V]=U,$[V]=Math.cos(ce),O[V]=Math.sin(ce),j[V]=U*1.64,ee[V]=U*2.42,q[V]=-ce+Math.PI*.5,G[V]=U*.32}const D=new Tn,g=new Tn().makeTranslation(0,.76,0),K=new Tn().makeTranslation(0,-.76,0),ie=[{geometry:a,baseMatrix:D,explodeOffset:new Ge(-1.085,0,.24),weight:1},{geometry:r,baseMatrix:D,explodeOffset:new Ge(1.085,0,.24),weight:1},{geometry:u,baseMatrix:D,explodeOffset:new Ge(0,.06,-.28),weight:1.25},{geometry:m,baseMatrix:g,explodeOffset:new Ge(0,.58,0),weight:1.15},{geometry:w,baseMatrix:D,explodeOffset:new Ge(0,0,0),weight:1.2},{geometry:m,baseMatrix:K,explodeOffset:new Ge(0,-.58,0),weight:1.15}];for(let V=0;V<Kt;V+=3){const U=L[V],ce=new Tn().makeTranslation(0,j[V],0);ie.push({geometry:C,baseMatrix:ce,explodeOffset:new Ge($[V]*1.05,U*.78,O[V]*1.05),weight:.85})}const R=ru(ie,da);s.push(R);const B=new wt({uniforms:{uParticleTex:{value:e.particle},uTime:{value:0},uExplode:{value:0},uDissolve:{value:0},uFade:{value:0},uPixelRatio:{value:typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1},uPivotYaw:{value:0},uPivotPitch:{value:0},uPivotY:{value:0},uTargetOffset:{value:new Ge},uTargetScale:{value:1}},vertexShader:au,fragmentShader:lu,transparent:!0,depthWrite:!1,blending:go});i.push(B);const te=new hi(R,B);te.name="MonolithDissolveCloud",te.frustumCulled=!1,t.add(te);const Q=new on;let X=Number.NaN,Se=Number.NaN,de=null;function Ne(V,U,ce,ve){const ke=mr(V);if(ke>.35){t.visible=!1;return}t.visible=!0;const S=Hn(.11,.225,ke);ve!==de&&R.setDrawRange(0,ve?1600:da),ve?(t.position.set(0,.92+.14*S,0),t.scale.setScalar(.72-.18*S),de=!0):de!==!1&&(t.position.set(0,.06,0),t.scale.setScalar(.9),de=!1);const Qe=1-Hn(.245,.285,ke),N=Hn(.255,.335,ke),ye=1-Hn(.255,.315,ke);F.uMorphAmount.value=Hn(.25,.312,ke),F.uMorphCenter.value.copy(t.position);const Me=1-.7*N;o.position.y=Math.sin(U*.85)*.055*Me;const H=ce.active?1:.35,Ue=1-.55*S,Ye=ce.smoothX*.22*H*Ue,Te=ce.smoothY*.14*H*Ue,ae=(.24+.35*Li(0,.12,ke))*(1-S)+Math.PI*S;o.rotation.y=ae+Ye+Math.sin(U*.42)*.04*(1-S),o.rotation.x=Te+Math.cos(U*.38)*.025*(1-S);const be=ye>.004;if(n.visible=be,be){const Ae=.88+.12*ye;n.scale.setScalar(Ae);const je=ye>=.995;c.depthWrite=je,b.depthWrite=je,I.depthWrite=je,c.opacity=ye,c.emissiveIntensity=.22*ye,b.opacity=ye,I.opacity=ye,I.emissiveIntensity=.08*ye;const He=Qe>.004;l.visible=He,He&&(l.scale.setScalar(Math.max(.001,Qe)),p.opacity=.72*Qe,p.emissiveIntensity=.32*Qe,y.depthWrite=Qe>=.995,y.opacity=Qe,y.emissiveIntensity=.95*Qe);const ot=.015+1.085*S,nt=.24*S;if(d.position.set(-ot,0,nt),d.rotation.z=.08*S,h.position.set(ot,0,nt),h.rotation.z=-.08*S,l.position.set(0,.06*S,-.28*S),l.rotation.y=-.45*S+U*.12,P.position.y=.76+.58*S,P.scale.setScalar(1+.14*S),P.rotation.set(.22*S,U*.18,-.14*S),A.position.y=0,A.scale.setScalar(1+.2*S),A.rotation.set(-.18*S,-U*.14,.16*S),T.position.y=-.76-.58*S,T.scale.setScalar(1+.14*S),T.rotation.set(.22*S,U*.16,.14*S),Math.abs(U-X)>=1e-5||Math.abs(S-Se)>=1e-5){const fe=1.05*S,Je=1+.22*S,tt=.014*(1-S*.5),se=U*1.4,ge=U*.7,Ce=.1*S,et=.26*S;for(let le=0;le<Kt;le++){const me=$[le],ne=O[le],k=j[le],ue=Math.sin(se+le*.45)*tt;Q.position.set(me*fe,k+(ee[le]-k)*S+ue,ne*fe);const _=G[le]+Math.sin(ge+le*.25)*.04;Q.rotation.set(.18+Ce*me,_+(q[le]-_)*S,et*ne),Q.scale.set(Je,1,Je),Q.updateMatrix(),x.setMatrixAt(le,Q.matrix)}x.instanceMatrix.needsUpdate=!0,X=U,Se=S}}const Oe=Li(.245,.275,ke),Re=1-Li(.315,.345,ke),he=Oe*Re;if(te.visible=he>.004,te.visible){const Ae=typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1;B.uniforms.uPixelRatio.value!==Ae&&(B.uniforms.uPixelRatio.value=Ae);const je=t.scale.x||1,He=ve?0:.28,ot=ve?.68:.32,nt=ve?.5:.86;B.uniforms.uTime.value=U,B.uniforms.uExplode.value=S,B.uniforms.uDissolve.value=N,B.uniforms.uFade.value=he,B.uniforms.uPivotYaw.value=o.rotation.y,B.uniforms.uPivotPitch.value=o.rotation.x,B.uniforms.uPivotY.value=o.position.y,B.uniforms.uTargetOffset.value.set((He-t.position.x)/je,(ot-t.position.y)/je,-t.position.z/je),B.uniforms.uTargetScale.value=nt/je}}function xe(){for(const V of s)V.dispose();for(const V of i)V.dispose()}return{group:t,update:Ne,dispose:xe}}const ao=24,Vo=5,uu=16,du=[0,5,11,17,23,2,3,6,8,9,12,14,15,18,20,21,1,4,7,10,13,16,19,22],Mn=4.2,os=1.52,ti=2.8,ma=2.72,In=.045,Wn=260,ga=[{x:.06,z:.08,amp:.54,sx:.42,sz:.36},{x:-.68,z:-.26,amp:.4,sx:.36,sz:.32},{x:.74,z:-.18,amp:.36,sx:.34,sz:.3},{x:-.28,z:.56,amp:.3,sx:.3,sz:.28},{x:.52,z:.52,amp:.24,sx:.28,sz:.25},{x:-1.18,z:.22,amp:.2,sx:.32,sz:.28},{x:1.24,z:-.52,amp:.17,sx:.28,sz:.24}];function bi(e){return Math.max(0,Math.min(1,e))}function Fs(e,t,o){const n=bi((o-e)/(t-e));return n*n*(3-2*n)}function Ls(e,t,o){const n=bi((o-e)/(t-e));return n*n*n*(n*(n*6-15)+10)}function va(e){const t=bi(e);return 1-(1-t)*(1-t)*(1-t)}function pn(e){const t=Math.sin(e*12.9898+78.233)*43758.5453;return t-Math.floor(t)}function pu(e,t){let o=-.24+.042*Math.cos(e*.85)*Math.cos(t*1.05);for(let n=0;n<ga.length;n++){const s=ga[n],i=e-s.x,r=t-s.z,a=i*i/(2*s.sx*s.sx)+r*r/(2*s.sz*s.sz);o+=s.amp*Math.exp(-a)}return o+=.012*Math.sin(e*4.8+t*3.1)*Math.cos(t*5.2-e*2.1),o}function hu(){const o=new Co;o.moveTo(0,0),o.lineTo(.22,0),o.lineTo(.22,-.015),o.lineTo(.015,-.015),o.lineTo(.015,-.22),o.lineTo(0,-.22),o.lineTo(0,-.018),o.closePath();const n=new Rt(o,{depth:.015,bevelEnabled:!0,bevelThickness:.0025,bevelSize:.0025,bevelSegments:2});return n.translate(0,0,-.0075),n}function fu(){const e=Mn*.5+In,t=os*.5+In,o=ti*.5+In,n=.18,s=[],i=[-1,1];for(const a of i)for(const c of i)for(const h of i){const d=a*e,u=c*t,p=h*o;s.push(d,u,p,d,u,p-h*n),s.push(d,u,p,d-a*(n*.45),u,p),s.push(d,u,p,d,u-c*(n*.45),p)}s.push(-e,-t,-o,-e,-t,o),s.push(e,-t,-o,e,-t,o);const r=new Wo;return r.setAttribute("position",new ni(s,3)),r}const mu=`
  attribute float aSliceAlpha;
  attribute float aSliceIndex;
  attribute float aIsSparse;

  varying vec2 vUv;
  varying float vAlpha;
  varying float vSliceIndex;
  varying float vIsSparse;
  varying vec3 vViewNormal;
  varying vec3 vViewDir;

  void main() {
    vUv = uv;
    vAlpha = aSliceAlpha;
    vSliceIndex = aSliceIndex;
    vIsSparse = aIsSparse;

    vec4 localPos = vec4(position, 1.0);
    vec3 transformedNormal = normal;

    #ifdef USE_INSTANCING
      localPos = instanceMatrix * localPos;
      transformedNormal = mat3(instanceMatrix) * transformedNormal;
    #endif

    vec4 mvPosition = modelViewMatrix * localPos;
    vViewNormal = normalize(normalMatrix * transformedNormal);
    vViewDir = normalize(-mvPosition.xyz);

    gl_Position = projectionMatrix * mvPosition;
  }
`,gu=`
  uniform sampler2D uOctMap;
  uniform float uTime;
  uniform float uMorphEdge;

  varying vec2 vUv;
  varying float vAlpha;
  varying float vSliceIndex;
  varying float vIsSparse;
  varying vec3 vViewNormal;
  varying vec3 vViewDir;

  void main() {
    if (vAlpha <= 0.003) discard;

    bool isSparse = vIsSparse > 0.5;

    // Subtle longitudinal variation across slices so the stack reads as a coherent 3D volume
    float centerDist = abs(vSliceIndex - 0.5) * 2.0;
    float fovealArch = (1.0 - centerDist * centerDist) * 0.032 * sin(vUv.x * 3.14159265);
    vec2 sampleUv = vec2(
      clamp(vUv.x + (vSliceIndex - 0.5) * 0.015, 0.0, 1.0),
      clamp(vUv.y + fovealArch, 0.0, 1.0)
    );

    vec4 tex = texture2D(uOctMap, sampleUv);
    float luma = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
    float scanBand = smoothstep(0.02, 0.34, luma) * 1.45;
    float scanSignal = clamp(tex.a * scanBand, 0.0, 1.0);

    // Architectural smoked-obsidian glass pane
    float ndotv = abs(dot(normalize(vViewNormal), normalize(vViewDir)));
    float g = 1.0 - clamp(ndotv, 0.0, 1.0);
    float grazing = g * g * sqrt(max(g, 1e-5));

    vec3 glassBase = vec3(0.0549, 0.0588, 0.1216); // #0E0F1F
    vec3 amethyst = vec3(0.4314, 0.3373, 0.8118);  // #6E56CF
    vec3 iris = vec3(0.6078, 0.5294, 0.9608);      // #9B87F5
    vec3 pearl = vec3(0.9255, 0.9176, 0.9569);     // #ECEAF4
    vec3 violetGlow = vec3(0.7686, 0.7098, 0.9922);// #C4B5FD

    // Crisp 1px perimeter architectural frame
    float edgeX = min(vUv.x, 1.0 - vUv.x);
    float edgeY = min(vUv.y, 1.0 - vUv.y);
    float borderX = 1.0 - smoothstep(0.002, 0.007, edgeX);
    float borderY = 1.0 - smoothstep(0.004, 0.012, edgeY);
    float border = max(borderX, borderY);
    float borderAlpha = isSparse ? 0.48 : 0.14;

    // Subtle internal measurement crosshair tick marks along slice center
    float centerLine = (1.0 - smoothstep(0.0, 0.003, abs(vUv.x - 0.5))) * (isSparse ? 0.18 : 0.06);

    vec3 scanTint = mix(tex.rgb * 1.25, mix(iris, pearl, smoothstep(0.28, 0.85, luma)), 0.35);
    vec3 sliceColor = mix(glassBase, amethyst, grazing * 0.45);
    sliceColor = mix(sliceColor, scanTint, scanSignal);
    vec3 edgeRim = mix(mix(amethyst, violetGlow, 0.55), pearl, uMorphEdge * 0.25);
    sliceColor += edgeRim * border * ((isSparse ? 0.62 : 0.20) + uMorphEdge * 0.22);
    sliceColor = mix(sliceColor, pearl, grazing * uMorphEdge * 0.25);
    sliceColor += iris * centerLine * (0.4 + 0.3 * sin(uTime * 0.8 + vSliceIndex * 6.283));

    float glassAlpha = (isSparse ? 0.06 : 0.032) + grazing * (isSparse ? 0.075 : 0.04);
    float scanAlphaWeight = isSparse ? 0.86 : 0.48;
    float finalAlpha = clamp(glassAlpha + scanSignal * scanAlphaWeight + border * borderAlpha + centerLine * 0.25, 0.0, 0.92);
    finalAlpha *= vAlpha;

    gl_FragColor = vec4(sliceColor, finalAlpha);
  }
`,vu=`
  attribute float aElevation;

  uniform float uCompress;

  varying vec3 vLocalPos;
  varying vec2 vUv;
  varying float vElevation;
  varying vec3 vViewNormal;
  varying vec3 vViewDir;

  void main() {
    vUv = uv;
    vElevation = aElevation;
    vLocalPos = position;

    vec3 pos = position;
    float radialScale = mix(1.0, 0.24, uCompress);
    pos.xz *= radialScale;
    pos.y *= mix(1.0, 0.35, uCompress);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    vViewNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPosition.xyz);

    gl_Position = projectionMatrix * mvPosition;
  }
`,yu=`
  uniform float uTime;
  uniform float uReveal;
  uniform float uOpacity;
  uniform float uMorphEdge;

  varying vec3 vLocalPos;
  varying vec2 vUv;
  varying float vElevation;
  varying vec3 vViewNormal;
  varying vec3 vViewDir;

  void main() {
    // Scroll-driven reconstruction scanline sweep across X in [-2.1, +2.1]
    float scanX = mix(-2.28, 2.28, uReveal);
    float distToScan = vLocalPos.x - scanX;
    float revealed = 1.0 - smoothstep(-0.04, 0.16, distToScan);
    float dScan = distToScan / 0.028;
    float scanWave = exp(-(dScan * dScan)) * smoothstep(0.005, 0.04, uReveal) * (1.0 - smoothstep(0.95, 0.998, uReveal));

    // Faint unrevealed topological grid hint right ahead of the scanline
    float preRevealFade = (1.0 - smoothstep(0.0, 0.48, distToScan)) * 0.055 * smoothstep(0.01, 0.08, uReveal);

    // Palette
    vec3 deepBase = vec3(0.08235, 0.07059, 0.16863);   // #15122b
    vec3 velvetPlum = vec3(0.09412, 0.07843, 0.17255); // #18142C
    vec3 amethyst = vec3(0.43137, 0.33725, 0.81176);   // #6E56CF
    vec3 iris = vec3(0.60784, 0.52941, 0.96078);       // #9B87F5
    vec3 violetGlow = vec3(0.76863, 0.70980, 0.99216); // #C4B5FD
    vec3 pearl = vec3(0.92549, 0.91765, 0.95686);      // #ECEAF4

    // Fresnel rim glow
    float ndotv = abs(dot(normalize(vViewNormal), normalize(vViewDir)));
    float f = 1.0 - clamp(ndotv, 0.0, 1.0);
    float fresnel = f * f * sqrt(max(f, 1e-5));

    // Topographic iso-elevation contour lines via screen-space derivatives
    float majorCoord = vElevation * 11.0;
    float majorFw = max(fwidth(majorCoord), 0.0005);
    float majorDist = abs(fract(majorCoord - 0.5) - 0.5) / majorFw;
    float majorLine = 1.0 - smoothstep(0.0, 1.35, majorDist);

    float minorCoord = vElevation * 33.0;
    float minorDist = abs(fract(minorCoord - 0.5) - 0.5) / (majorFw * 3.0);
    float minorLine = (1.0 - smoothstep(0.0, 1.1, minorDist)) * 0.45;

    // Subtle segmented mesh coordinate grid
    vec2 gridUv = vUv * vec2(24.0, 16.0);
    vec2 gridDist = abs(fract(gridUv - 0.5) - 0.5) / max(fwidth(gridUv), vec2(0.0005));
    float gridLine = 1.0 - smoothstep(0.0, 1.2, min(gridDist.x, gridDist.y));

    // Base surface shading modulated by drusen mound elevation
    vec3 surfaceColor = mix(deepBase, velvetPlum, smoothstep(0.15, 0.65, vElevation));
    surfaceColor = mix(surfaceColor, amethyst * 0.72, smoothstep(0.45, 0.95, vElevation) * 0.55);

    // Add Fresnel smoked-amethyst rim
    surfaceColor += mix(amethyst, pearl, uMorphEdge * 0.25) * fresnel * (0.92 + uMorphEdge * 0.24);
    surfaceColor += mix(iris, pearl, uMorphEdge * 0.25) * (fresnel * fresnel) * 0.35;

    // Add subtle coordinate grid + topographic contours
    surfaceColor += amethyst * gridLine * 0.16;
    surfaceColor = mix(surfaceColor, iris, minorLine * 0.65);
    surfaceColor = mix(surfaceColor, mix(violetGlow, pearl, uMorphEdge * 0.25), majorLine * 0.92);

    // Subtle crest pulse along drusen peaks
    float peakPulse = 0.06 * sin(uTime * 1.4 - vElevation * 6.0) * smoothstep(0.55, 0.95, vElevation);
    surfaceColor += violetGlow * max(peakPulse, 0.0);

    // Reconstruction scanline leading edge
    surfaceColor += mix(iris, violetGlow, 0.7) * scanWave * 0.85;

    float edgeFade = smoothstep(0.0, 0.04, vUv.x)
                   * smoothstep(0.0, 0.04, 1.0 - vUv.x)
                   * smoothstep(0.0, 0.04, vUv.y)
                   * smoothstep(0.0, 0.04, 1.0 - vUv.y);

    float surfaceAlpha = 0.54 + fresnel * 0.34 + majorLine * 0.38 + minorLine * 0.18 + gridLine * 0.08;
    float alpha = (surfaceAlpha * revealed + preRevealFade * (gridLine + majorLine * 0.5) + scanWave * 0.65);
    alpha *= edgeFade * uOpacity;

    gl_FragColor = vec4(surfaceColor, clamp(alpha, 0.0, 0.96));
  }
`,bu=`
  ${vi}
  ${yi}
  attribute float aSeed;
  attribute float aScale;
  attribute float aColorMix;

  uniform float uTime;
  uniform float uDisperse;
  uniform float uCompress;

  varying float vColorMix;
  varying float vAlpha;

  void main() {
    vColorMix = aColorMix;

    vec3 pos = position;

    // Gentle volumetric drift across the slice volume
    float phase = aSeed * 6.2831853;
    pos.x += sin(uTime * 0.32 + phase) * 0.08;
    pos.y += cos(uTime * 0.27 + phase * 1.37) * 0.05;
    pos.z += sin(uTime * 0.24 + phase * 0.81) * 0.08;

    // Coalescence from wide Monolith cloud (p in [0.27, 0.33])
    vec3 cloudOffset = vec3(
      sin(phase * 3.1) * 1.65,
      cos(phase * 2.3) * 1.25,
      sin(phase * 4.7) * 1.45
    );
    pos += cloudOffset * uDisperse;

    // Vortex spiral in XY plane converging into a circular radius ~1.3 ring matching Chronometer Ring
    float r0 = length(pos.xy);
    vec2 dirXY = r0 > 0.001 ? pos.xy / r0 : vec2(cos(phase), sin(phase));
    float targetRadius = 1.3 + (aSeed - 0.5) * 0.16;
    float radius = mix(r0, targetRadius, uCompress);
    float angle = uCompress * (1.6 + aSeed * 1.2);
    float cs = cos(angle);
    float sn = sin(angle);
    vec2 spiralXY = dirXY * radius;
    pos.x = spiralXY.x * cs - spiralXY.y * sn;
    pos.y = spiralXY.x * sn + spiralXY.y * cs;
    pos.z *= mix(1.0, 0.02, uCompress);
    pos += curlNoise(pos * 0.65 + vec3(uTime * 0.25)) * uCompress * 0.35;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    gl_PointSize = clamp(aScale * (28.0 / max(-mvPosition.z, 1.0)), 1.0, 4.2);

    float twinkle = 0.65 + 0.35 * sin(uTime * 1.4 + phase * 2.1);
    vAlpha = twinkle;
  }
`,wu=`
  uniform sampler2D uParticleMap;
  uniform float uOpacity;

  varying float vColorMix;
  varying float vAlpha;

  void main() {
    vec4 tex = texture2D(uParticleMap, gl_PointCoord);
    float alpha = tex.a * vAlpha * uOpacity * 0.18;

    vec3 pearl = vec3(0.9255, 0.9176, 0.9569);      // #ECEAF4
    vec3 iris = vec3(0.6078, 0.5294, 0.9608);       // #9B87F5
    vec3 violetGlow = vec3(0.7686, 0.7098, 0.9922); // #C4B5FD

    vec3 color = mix(iris, violetGlow, smoothstep(0.0, 0.55, vColorMix));
    color = mix(color, pearl, smoothstep(0.55, 1.0, vColorMix));

    gl_FragColor = vec4(color * tex.rgb, alpha);
  }
`;function Mu(e){const t=new mt;t.name="OctVolumeAssembly",t.visible=!1;const o=new mt;t.add(o);const n=new Bo(Mn,os),s=new Float32Array(ao),i=new Float32Array(ao),r=new Float32Array(ao),a=new Float32Array(ao),c=new Float32Array(ao),h=new Float32Array(ao),d=new Float32Array(ao);for(let N=0;N<ao;N++){const ye=du[N],Me=ye/(ao-1),H=N<Vo;i[N]=Me,r[N]=H?1:0,a[N]=-ma*.5+Me*ma,c[N]=H?.22*Math.sin(ye*1.9):0,h[N]=H?(Me-.5)*.75:0,d[N]=H?0:Me*.036}const u=new Ti(s,1);u.setUsage(so),n.setAttribute("aSliceAlpha",u),n.setAttribute("aSliceIndex",new Ti(i,1)),n.setAttribute("aIsSparse",new Ti(r,1));const p=new wt({uniforms:{uOctMap:{value:e.octSlice},uTime:{value:0},uMorphEdge:{value:0}},vertexShader:mu,fragmentShader:gu,transparent:!0,blending:Sr,depthWrite:!1,side:Mr}),l=new Qt(n,p,ao);l.frustumCulled=!1,l.renderOrder=2,l.instanceMatrix.setUsage(so),o.add(l);const f=new io(Mn+.02,.014,.018),y=new Be({color:2367549,metalness:.88,roughness:.26,normalMap:e.brushedNormal,roughnessMap:e.brushedRoughness,emissive:new z(7231183),emissiveIntensity:.14,transparent:!0,depthWrite:!1,opacity:0}),v=new Qt(f,y,Vo*2);v.frustumCulled=!1,v.renderOrder=1,v.instanceMatrix.setUsage(so),o.add(v);const m=new Bo(Mn,ti,64,44);m.rotateX(-Math.PI/2);const w=m.attributes.position,b=w.count,M=new Float32Array(b);let P=1/0,A=-1/0;for(let N=0;N<b;N++){const ye=w.getX(N),Me=w.getZ(N),H=pu(ye,Me);w.setY(N,H),M[N]=H,H<P&&(P=H),H>A&&(A=H)}const T=Math.max(A-P,1e-4),C=new Float32Array(b);for(let N=0;N<b;N++)C[N]=bi((M[N]-P)/T);m.setAttribute("aElevation",new Mt(C,1)),m.computeVertexNormals();const I=new wt({uniforms:{uTime:{value:0},uReveal:{value:0},uOpacity:{value:0},uCompress:{value:0},uMorphEdge:{value:0}},vertexShader:vu,fragmentShader:yu,transparent:!0,blending:Sr,depthWrite:!1,side:Mr}),x=new pe(m,I);x.renderOrder=3,o.add(x);const F=hu(),L=new Be({color:2499396,metalness:.9,roughness:.24,normalMap:e.brushedNormal,roughnessMap:e.brushedRoughness,emissive:new z(7231183),emissiveIntensity:.08,transparent:!0,depthWrite:!1,opacity:0}),$=new Qt(F,L,8);$.frustumCulled=!1,$.instanceMatrix.setUsage(so);const O=On({mode:2,span:2.6,noiseScale:1.6,edgeWidth:.09});Bn([y,L],O,"oct-v1");const j=fu(),ee=new Qa({color:7231183,transparent:!0,opacity:0,depthWrite:!1}),q=new Za(j,ee);o.add($,q);const G=[{sx:-1,sy:1,sz:-1,rotZ:0},{sx:-1,sy:1,sz:1,rotZ:0},{sx:1,sy:1,sz:-1,rotZ:-Math.PI/2},{sx:1,sy:1,sz:1,rotZ:-Math.PI/2},{sx:1,sy:-1,sz:-1,rotZ:Math.PI},{sx:1,sy:-1,sz:1,rotZ:Math.PI},{sx:-1,sy:-1,sz:-1,rotZ:Math.PI/2},{sx:-1,sy:-1,sz:1,rotZ:Math.PI/2}],D=new Wo,g=new Float32Array(Wn*3),K=new Float32Array(Wn),ie=new Float32Array(Wn),R=new Float32Array(Wn);for(let N=0;N<Wn;N++){const ye=pn(N*3+1)-.5,Me=pn(N*3+2)-.5,H=pn(N*3+3)-.5;g[N*3]=ye*(Mn*.9),g[N*3+1]=Me*(os*.82),g[N*3+2]=H*(ti*.88),K[N]=pn(N*7+11),ie[N]=.65+pn(N*11+17)*1.45,R[N]=pn(N*13+23)}D.setAttribute("position",new Mt(g,3)),D.setAttribute("aSeed",new Mt(K,1)),D.setAttribute("aScale",new Mt(ie,1)),D.setAttribute("aColorMix",new Mt(R,1));const B=new wt({uniforms:{uParticleMap:{value:e.particle},uTime:{value:0},uOpacity:{value:0},uDisperse:{value:0},uCompress:{value:0}},vertexShader:bu,fragmentShader:wu,transparent:!0,blending:go,depthWrite:!1}),te=new hi(D,B);te.renderOrder=4,o.add(te);const Q=new on,X=os*.5+.008,Se=Mn*.5+In,de=os*.5+In,Ne=ti*.5+In;for(let N=0;N<ao;N++){const ye=a[N];Q.position.set(0,0,ye),Q.rotation.set(0,0,0),Q.scale.set(1,1,1),Q.updateMatrix(),l.setMatrixAt(N,Q.matrix),N<Vo&&(Q.position.set(0,X,ye),Q.updateMatrix(),v.setMatrixAt(N,Q.matrix),Q.position.set(0,-X,ye),Q.updateMatrix(),v.setMatrixAt(Vo+N,Q.matrix))}l.instanceMatrix.needsUpdate=!0,v.instanceMatrix.needsUpdate=!0;for(let N=0;N<G.length;N++){const ye=G[N];Q.position.set(ye.sx*Se,ye.sy*de,ye.sz*Ne),Q.rotation.set(0,0,ye.rotZ),Q.scale.set(1,1,1),Q.updateMatrix(),$.setMatrixAt(N,Q.matrix)}$.instanceMatrix.needsUpdate=!0;const xe=l.instanceMatrix.array,V=v.instanceMatrix.array,U=$.instanceMatrix.array;let ce=-1,ve=!1,ke=-1;function S(N,ye,Me,H){const Ue=N>=.278&&N<=.482;if(t.visible=Ue,!Ue)return;const Ye=Ls(.278,.33,N),Te=1-Ye,Le=Ls(.415,.482,N),Ie=1-Ls(.428,.48,N),ae=Ye*Ie,be=Math.sin(Ye*Math.PI)*(N<.38?1:0)+Math.sin(Le*Math.PI);H?(t.position.set(0,.68+.02*Le,0),t.scale.setScalar(.5+.06*Le)):(t.position.set(.28*(1-Le),.32-.24*Le,0),t.scale.setScalar(.86-.06*Le)),N<.36?(O.uMorphMode.value=2,O.uMorphAmount.value=1-Ye):(O.uMorphMode.value=1,O.uMorphAmount.value=Le),O.uMorphCenter.value.copy(t.position);const Oe=Fs(.305,.445,N),Re=Ye*(1-Le),he=.35+.045*Math.sin(Oe*Math.PI),Ae=-.46+Oe*.74+Math.sin(ye*.22)*.028*Re,je=he+(-.08-he)*Le,He=Ae+(0-Ae)*Le,ot=Le*.55,nt=1-Le*.65;o.rotation.set(je+Me.smoothY*-.1*nt,He+Me.smoothX*.16*nt,ot+Me.smoothX*-.024*nt);const ut=ae>.002,fe=Fs(.322,.348,N)*Ie,Je=Ls(.292,.34,N)*Ie,tt=Je>.002;l.visible=ut,v.visible=ut,x.visible=fe>.002,$.visible=tt,q.visible=tt,te.visible=ae>.003;const se=N<.33?Vo:H?uu:ao;if(l.count=se,ut&&(Math.abs(N-ce)>=1e-5||H!==ve)){ce=N,ve=H;const ge=1-.98*Le,Ce=1-.48*Le,et=va(ae)*Ce,le=et>.002?et:1e-4;for(let me=0;me<se;me++){const ne=me<Vo;let k,ue;if(ne)k=ae,ue=Te*c[me];else{const J=d[me],Z=Fs(.33+J,.374+J,N);k=Z*Ie,ue=(1-va(Z))*-.42}s[me]=k;const _=(a[me]+Te*h[me])*ge,oe=me*16;if(xe[oe]=Ce,xe[oe+5]=Ce,xe[oe+13]=ue*Ce,xe[oe+14]=_,ne){const J=oe;V[J]=le,V[J+5]=Ce,V[J+13]=(ue+X)*Ce,V[J+14]=_;const Z=(Vo+me)*16;V[Z]=le,V[Z+5]=Ce,V[Z+13]=(ue-X)*Ce,V[Z+14]=_}}u.needsUpdate=!0,l.instanceMatrix.needsUpdate=!0,v.instanceMatrix.needsUpdate=!0}if(y.opacity=ae*.45,p.uniforms.uTime.value=ye,p.uniforms.uMorphEdge.value=be,x.visible&&(I.uniforms.uTime.value=ye,I.uniforms.uReveal.value=Fs(.33,.43,N),I.uniforms.uOpacity.value=fe,I.uniforms.uCompress.value=Le,I.uniforms.uMorphEdge.value=be),tt){const ge=1+Te*.08-Le*.58;if(Math.abs(ge-ke)>=1e-5){ke=ge;for(let Ce=0;Ce<G.length;Ce++){const et=G[Ce],le=Ce*16;U[le+12]=et.sx*Se*ge,U[le+13]=et.sy*de*ge,U[le+14]=et.sz*Ne*ge}$.instanceMatrix.needsUpdate=!0,q.scale.setScalar(ge)}L.opacity=Je*.9,ee.opacity=Je*.34}te.visible&&(B.uniforms.uTime.value=ye,B.uniforms.uOpacity.value=ae,B.uniforms.uDisperse.value=Te,B.uniforms.uCompress.value=Le)}function Qe(){n.dispose(),p.dispose(),f.dispose(),y.dispose(),m.dispose(),I.dispose(),F.dispose(),L.dispose(),j.dispose(),ee.dispose(),D.dispose(),B.dispose()}return{group:t,update:S,dispose:Qe}}const Su=.595,Xn=.608,Os=.656,ya=.706,Tu=.768,Pu=.592,xu=.772,Cu=new z("#120F24"),Au=new z("#0B0B19"),_n=64,ba=16;function vr(e){return e<0?0:e>1?1:e}function Vn(e,t,o){const n=vr((o-e)/(t-e));return n*n*(3-2*n)}function Oi(e,t,o){const n=vr((o-e)/(t-e));return n*n*n*(n*(n*6-15)+10)}function ht(e,t,o){return e+(t-e)*o}function lo(e,t=.36){const o=new Co,n=e*(1-t),s=e;return o.moveTo(-n,-s),o.lineTo(n,-s),o.lineTo(s,-n),o.lineTo(s,n),o.lineTo(n,s),o.lineTo(-n,s),o.lineTo(-s,n),o.lineTo(-s,-n),o.closePath(),o}function fo(e,t,o,n,s){const i=new oc,r=Math.min(s,o*.45,n*.45);return i.moveTo(e-o+r,t-n),i.lineTo(e+o-r,t-n),i.lineTo(e+o,t-n+r),i.lineTo(e+o,t+n-r),i.lineTo(e+o-r,t+n),i.lineTo(e-o+r,t+n),i.lineTo(e-o,t+n-r),i.lineTo(e-o,t-n+r),i.closePath(),i}function pi(e,t){return tn(e,t,1.26,.34)?.302:tn(e,t,2.26,.38)?.21:.095}function tn(e,t,o,n=.36){const s=Math.abs(e),i=Math.abs(t);if(s>o||i>o)return!1;const r=o*(2-n);return s+i<=r}function Eu(e,t){const o=[],n=[0,Math.PI*.25,Math.PI*.5,Math.PI*.75,Math.PI,Math.PI*1.25,Math.PI*1.5,Math.PI*1.75];for(let h=0;h<n.length;h++){const d=n[h],u=[1.38,1.85,2.38,2.82];for(let p=0;p<u.length;p++){const l=u[p],f=((h*7+p*13)%5-2)*.04;o.push({x:Math.cos(d+f)*l,z:Math.sin(d+f)*l})}}const s=[[1,1],[-1,1],[-1,-1],[1,-1]];for(const[h,d]of s)o.push({x:h*1.48,z:d*1.12}),o.push({x:h*1.12,z:d*1.48}),o.push({x:h*1.92,z:d*1.62}),o.push({x:h*1.62,z:d*1.92}),o.push({x:h*2.25,z:d*.68}),o.push({x:h*.68,z:d*2.25});function i(h,d,u,p,l){const f={cx:h,cz:d,half:u,depth:p,points:l,children:null},y=Math.hypot(h,d);if(p<t&&(l.length>1||p<2&&y<2.6)&&tn(h,d,e*1.08,.34)){const m=u*.5,w=[[-m,-m],[m,-m],[-m,m],[m,m]];f.children=w.map(([b,M])=>{const P=h+b,A=d+M,T=l.filter(C=>C.x>=P-m&&C.x<P+m&&C.z>=A-m&&C.z<A+m);return i(P,A,m,p+1,T)})}return f}const r=i(0,0,e,0,o),a=[];function c(h){if(!h.children){a.push(h);return}for(const d of h.children)c(d)}return c(r),{root:r,leaves:a}}function ku(e){const t=[];function o(i,r,a,c){if(!tn(i,r,3.05,.36)||!tn(a,c,3.05,.36))return;const h=(i+a)*.5,d=(r+c)*.5;if(Math.abs(h)<.88&&Math.abs(d)<.88)return;const u=pi(i,r)+.016,p=pi(a,c)+.016;t.push(i,u,r,a,p,c)}function n(i){if(i.children){const r=i.half;o(i.cx-r,i.cz,i.cx+r,i.cz),o(i.cx,i.cz-r,i.cx,i.cz+r);for(const a of i.children)n(a)}else if(tn(i.cx,i.cz,2.95,.36)){const r=i.half;o(i.cx-r,i.cz-r,i.cx+r,i.cz-r),o(i.cx+r,i.cz-r,i.cx+r,i.cz+r)}}n(e);const s=new Wo;return s.setAttribute("position",new ni(t,3)),s}function Iu(e){const t=[],o=new Set,n=(s,i,r)=>{if(Math.abs(s)<1.08&&Math.abs(i)<1.08||!tn(s,i,2.86,.36))return;const a=`${Math.round(s*10)}_${Math.round(i*10)}`;if(o.has(a))return;o.add(a);const h=Math.hypot(s,i)<2.05&&r>.5,u=(Math.atan2(i,s)+Math.PI)/(Math.PI*2),p=Math.round(u*8)*(Math.PI*.25);t.push({x:s,z:i,baseY:pi(s,i)-.001,scale:h?1.08:.94,rotationY:p,phase:u,isComputePillar:h})};for(const s of e)s.points.length>0&&n(s.cx,s.cz,1);for(const s of e)n(s.cx,s.cz,.6);for(let s=0;s<3&&t.length<_n;s++){const i=1.45+s*.58,r=24;for(let a=0;a<r&&t.length<_n;a++){const c=a/r*Math.PI*2+s*.13;n(Math.cos(c)*i,Math.sin(c)*i,s===0?.8:.4)}}return t.sort((s,i)=>{const r=Math.hypot(s.x,s.z),a=Math.hypot(i.x,i.z);return Math.abs(r-a)>.02?r-a:Math.atan2(s.z,s.x)-Math.atan2(i.z,i.x)}),t.slice(0,_n)}function _u(){const e=[],o=[-.26,-.1,.1,.26],n=[0,Math.PI*.5,Math.PI,Math.PI*1.5];for(let s=0;s<4;s++){const i=n[s],r=Math.cos(i),a=Math.sin(i),c=(h,d,u)=>{const p=Math.hypot(h,u);let l=h,f=u;if(p>2.72){const y=2.72/p;l*=y,f*=y}return new Ge(l*r-f*a,d,l*a+f*r)};for(let h=0;h<o.length;h++){const d=o[h],u=d>=0?1:-1,p=Math.abs(d)>.18,l=p?.88:.62,f=p?2.42:2.44,y=[c(d*.85,.315,.72),c(d*.92,.315,1.06),c(d+u*.12,.232,1.32),c(d+u*l*.58,.222,1.62),c(d+u*l*(p?1:.92),.222,1.96),c(d+u*l*1.04,.12,2.24),c(d+u*l*1.08,.112,f)];e.push(new qa(y,!1,"centripetal",.2))}}return e}const Ru=`
  attribute float aPhase;
  attribute float aDirection;

  varying vec2 vUv;
  varying float vPhase;
  varying float vDirection;
  varying vec3 vNormalView;
  varying vec3 vViewPos;

  void main() {
    vUv = uv;
    vPhase = aPhase;
    vDirection = aDirection;

    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPosition.xyz;
    vNormalView = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPosition;
  }
`,Du=`
  uniform float uProgress;
  uniform float uTime;
  uniform float uOpacity;
  uniform float uPulseBoost;

  varying vec2 vUv;
  varying float vPhase;
  varying float vDirection;
  varying vec3 vNormalView;
  varying vec3 vViewPos;

  void main() {
    vec3 viewDir = normalize(vViewPos);
    float ndotv = clamp(abs(dot(normalize(vNormalView), viewDir)), 0.0, 1.0);
    float fresnel = pow(max(1.0 - ndotv, 0.0), 2.2);

    // Base smoked-obsidian glass optical fiber body
    vec3 baseColor = vec3(0.086, 0.075, 0.165);
    vec3 amethystRim = vec3(0.431, 0.337, 0.812);
    vec3 irisGlow = vec3(0.608, 0.529, 0.961);
    vec3 violetPeak = vec3(0.769, 0.710, 0.992); // #C4B5FD
    vec3 softPeak = vec3(0.867, 0.839, 0.996);   // #DDD6FE

    // Travel coordinate driven smoothly by scroll progress + subtle ambient time drift
    float scrollTravel = (uProgress - 0.610) * 14.5;
    float timeDrift = uTime * 0.26;
    float travel = (scrollTravel + timeDrift) * vDirection + vPhase;

    // Primary high-speed signal packet
    float packetCoord1 = fract(vUv.x * 2.0 - travel);
    float dist1 = min(packetCoord1, 1.0 - packetCoord1);
    float packet1 = exp(-dist1 * dist1 * 72.0);

    // Secondary harmonic packet for distributed routing rhythm
    float packetCoord2 = fract(vUv.x * 3.0 - travel * 1.35 + 0.37);
    float dist2 = min(packetCoord2, 1.0 - packetCoord2);
    float packet2 = exp(-dist2 * dist2 * 110.0) * 0.65;

    float pulse = clamp(packet1 + packet2, 0.0, 1.15) * uPulseBoost;

    // Subtle endpoint attenuation so conduits seat cleanly into interposer & vias
    float endFade = smoothstep(0.0, 0.05, vUv.x) * smoothstep(1.0, 0.94, vUv.x);

    vec3 body = baseColor + amethystRim * (0.28 + fresnel * 0.50);
    vec3 signal = mix(irisGlow, violetPeak, smoothstep(0.35, 0.95, packet1));
    vec3 peakTint = mix(violetPeak, softPeak, 0.45);
    vec3 color = mix(body, signal, clamp(pulse * 0.72, 0.0, 0.88));
    color = mix(color, peakTint, clamp(pow(max(packet1, 0.0), 2.2) * 0.55 * uPulseBoost, 0.0, 0.65));

    float alpha = (0.72 + pulse * 0.28 + fresnel * 0.18) * endFade * uOpacity;
    gl_FragColor = vec4(color, clamp(alpha, 0.0, 1.0));
  }
`;function Fu(e){const t=new mt;t.name="SiliconCircuitAssembly",t.visible=!1;const o=[],n=[],s=k=>(o.push(k),k),i=k=>(n.push(k),k),r=new mt,a=new mt,c=new mt,h=new mt,d=new mt;d.userData.skipMorphSample=!0;const u=new mt;t.add(r,a,c,h,d,u);const p=lo(3.15,.36);p.holes.push(fo(0,2.48,.62,.16,.06),fo(0,-2.48,.62,.16,.06),fo(2.48,0,.16,.62,.06),fo(-2.48,0,.16,.62,.06));const l=s(new Rt(p,{depth:.12,bevelEnabled:!0,bevelThickness:.035,bevelSize:.035,bevelSegments:2,curveSegments:1}));l.rotateX(-Math.PI/2);const f=i(new Be({color:1381670,metalness:.88,roughness:.38,bumpMap:e.circuitBump,bumpScale:.012,emissive:new z(1315112),emissiveIntensity:.25})),y=new pe(l,f);y.position.y=-.06,r.add(y);const v=lo(3.26,.36),m=s(new Rt(v,{depth:.06,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:2}));m.rotateX(-Math.PI/2);const w=i(new Be({color:460557,metalness:.9,roughness:.36,normalMap:e.brushedNormal,normalScale:new W(.35,.35)})),b=new pe(m,w);b.position.y=-.16,r.add(b);const M=lo(2.24,.38);M.holes.push(fo(1.22,1.22,.22,.22,.06),fo(-1.22,1.22,.22,.22,.06),fo(-1.22,-1.22,.22,.22,.06),fo(1.22,-1.22,.22,.22,.06));const P=s(new Rt(M,{depth:.09,bevelEnabled:!0,bevelThickness:.025,bevelSize:.025,bevelSegments:2}));P.rotateX(-Math.PI/2);const A=new pe(P,f);A.position.y=.095,a.add(A);const T=lo(2.18,.38),C=lo(2.11,.38);T.holes.push(C);const I=s(new Rt(T,{depth:.02,bevelEnabled:!1}));I.rotateX(-Math.PI/2);const x=i(new Be({color:7231183,metalness:.72,roughness:.42,emissive:new z(7231183),emissiveIntensity:.38,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),F=new pe(I,x);F.position.y=.205,a.add(F);const L=lo(1.24,.34),$=s(new Rt(L,{depth:.11,bevelEnabled:!0,bevelThickness:.022,bevelSize:.022,bevelSegments:2}));$.rotateX(-Math.PI/2);const O=i(new Be({color:1118758,metalness:.88,roughness:.42,normalMap:e.brushedNormal,normalScale:new W(.22,.22),bumpMap:e.circuitBump,bumpScale:.01,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})),j=new pe($,O);j.position.y=.17,c.add(j);const ee=fo(0,0,.27,.27,.06),q=new Co(ee.getPoints()),G=s(new Rt(q,{depth:.085,bevelEnabled:!0,bevelThickness:.014,bevelSize:.014,bevelSegments:2}));G.rotateX(-Math.PI/2);const D=new Co(fo(0,0,.235,.235,.05).getPoints());D.holes.push(fo(0,0,.175,.175,.036));const g=s(new Rt(D,{depth:.012,bevelEnabled:!0,bevelThickness:.005,bevelSize:.005,bevelSegments:1}));g.rotateX(-Math.PI/2);const K=i(new Be({color:1907764,metalness:.78,roughness:.22,envMapIntensity:1.65,bumpMap:e.circuitBump,bumpScale:.014,emissive:new z(5390504),emissiveIntensity:.16})),ie=i(new Be({color:10920642,metalness:.92,roughness:.22,normalMap:e.brushedNormal,normalScale:new W(.3,.3),emissive:new z(7231183),emissiveIntensity:.14})),R=[[-.36,-.36],[.36,-.36],[-.36,.36],[.36,.36]];for(const[k,ue]of R){const _=new pe(G,K);_.position.set(k,.295,ue);const oe=new pe(g,ie);oe.position.set(k,.396,ue),c.add(_,oe)}const B=lo(.24,.35),te=s(new Rt(B,{depth:.1,bevelEnabled:!0,bevelThickness:.014,bevelSize:.014,bevelSegments:2}));te.rotateX(-Math.PI/2);const Q=lo(.205,.35);Q.holes.push(lo(.135,.35));const X=s(new Rt(Q,{depth:.012,bevelEnabled:!0,bevelThickness:.005,bevelSize:.005,bevelSegments:1}));X.rotateX(-Math.PI/2);const Se=i(new Be({color:2368066,metalness:.82,roughness:.24,bumpMap:e.circuitBump,bumpScale:.016,emissive:new z(8219360),emissiveIntensity:.28})),de=new pe(te,Se);de.position.y=.295;const Ne=new pe(X,ie);Ne.position.y=.411,c.add(de,Ne);const xe=lo(.935,.35),V=s(new Rt(xe,{depth:.065,bevelEnabled:!0,bevelThickness:.018,bevelSize:.018,bevelSegments:2}));V.rotateX(-Math.PI/2);const U=i(new ri({color:1840952,metalness:.12,roughness:.09,reflectivity:.92,clearcoat:1,clearcoatRoughness:.06,transparent:!0,opacity:.62,depthWrite:!1})),ce=new pe(V,U);ce.position.y=.455,h.add(ce);const ve=lo(1.03,.35);ve.holes.push(lo(.965,.35));const ke=s(new Rt(ve,{depth:.055,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:1}));ke.rotateX(-Math.PI/2);const S=i(new Be({color:3880284,metalness:.86,roughness:.42,emissive:new z(7231183),emissiveIntensity:.16,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),Qe=new pe(ke,S);Qe.position.y=.45,h.add(Qe);const{root:N,leaves:ye}=Eu(3.05,4),Me=s(ku(N)),H=i(new Qa({color:7231183,transparent:!0,opacity:.25,depthWrite:!1})),Ue=new Za(Me,H);d.add(Ue);const Ye=Iu(ye),Te=s(new io(.072,.026,.044));Te.translate(0,.013,0);const Le=s(new io(.082,.022,.036));Le.translate(0,.011,0);const Ie=i(new Be({color:16777215,metalness:.26,roughness:.42,emissive:new z(2629962),emissiveIntensity:.16})),ae=i(new Be({color:11841737,metalness:.92,roughness:.24,normalMap:e.brushedNormal,roughnessMap:e.brushedRoughness,emissive:new z(7231183),emissiveIntensity:.1})),be=new Qt(Te,Ie,_n);be.instanceMatrix.setUsage(so);const Oe=new Qt(Le,ae,_n);Oe.instanceMatrix.setUsage(so);const Re=new z(1776170),he=new z(2630973),Ae=new z(3551064),je=new z;for(let k=0;k<Ye.length;k++)Ye[k].isComputePillar?je.copy(he).lerp(Ae,k%5*.2):je.copy(Re).lerp(he,k%4*.22),be.setColorAt(k,je);be.instanceColor&&(be.instanceColor.needsUpdate=!0),a.add(be,Oe);const He=_u(),ot=i(new wt({vertexShader:Ru,fragmentShader:Du,uniforms:{uProgress:{value:Xn},uTime:{value:0},uOpacity:{value:0},uPulseBoost:{value:1}},transparent:!0,depthWrite:!1})),nt=Math.min(ba,He.length),ut=s(new vo(.036,.036,.012,12));ut.translate(0,.006,0);const fe=i(new Be({color:12104910,metalness:.92,roughness:.22,envMapIntensity:1.45,normalMap:e.brushedNormal,normalScale:new W(.25,.25),emissive:new z(7231183),emissiveIntensity:.14})),Je=new Qt(ut,fe,nt),tt=new on,se=[];for(let k=0;k<nt;k++){const _=k%4===1||k%4===2?.022:.015,oe=He[k],J=new $i(oe,28,_,6,!1),Z=J.getAttribute("position").count,qe=k/ba*1.7+k%2*.35,Pe=k%2===0?1:-1,st=new Float32Array(Z).fill(qe),De=new Float32Array(Z).fill(Pe);J.setAttribute("aPhase",new Mt(st,1)),J.setAttribute("aDirection",new Mt(De,1)),se.push(J);const Fe=oe.getPoint(1);tt.position.set(Fe.x,pi(Fe.x,Fe.z)-.001,Fe.z),tt.rotation.set(0,0,0),tt.scale.set(1,1,1),tt.updateMatrix(),Je.setMatrixAt(k,tt.matrix)}if(se.length>0){const k=s(wn(se,!1));for(const _ of se)_.dispose();const ue=new pe(k,ot);u.add(ue)}Je.instanceMatrix.needsUpdate=!0,r.add(Je);const ge=new on;let Ce=-1;const et=[{mat:f,baseEmissive:.25},{mat:w,baseEmissive:0},{mat:x,baseEmissive:.38},{mat:O,baseEmissive:0},{mat:K,baseEmissive:.16},{mat:ie,baseEmissive:.14},{mat:Se,baseEmissive:.28},{mat:S,baseEmissive:.16},{mat:Ie,baseEmissive:.16},{mat:ae,baseEmissive:.1},{mat:fe,baseEmissive:.14}].map(k=>(k.mat.transparent=!1,k.mat.depthWrite=!0,{...k,baseColor:k.mat.color.clone(),baseEnvMapIntensity:k.mat.envMapIntensity})),le=On({mode:1,span:2.4,noiseScale:1.7,edgeWidth:.095});Bn(et.map(k=>k.mat),le,"silicon-v1");function me(k,ue,_,oe){if(!(k>=Pu&&k<=xu)){t.visible=!1;return}const Z=Oi(Su,.64,k),qe=Vn(Xn,Os,k),Pe=Oi(Xn,Os,k),st=vr((k-Os)/(ya-Os)),De=Oi(ya,Tu,k),Fe=Z*(1-De),Ze=Fe>.002;if(t.visible=Ze,!Ze)return;const Ke=oe?.52:.78,Pt=ht(.62,1,Z),at=ht(.84,1,Pe),gt=Ke*Pt*at,xt=gt*ht(1,1.14,De),lt=gt*ht(1,.12,De),_e=gt*ht(1,1.14,De);t.scale.set(xt,lt,_e);const vt=oe?0:ht(.42,.86,Pe),Vt=oe?ht(.64,.56,Pe):ht(.18,.42,Pe),Et=ht(-.2,0,Z),yt=Math.sin(ue*.55)*.035*Pe*(1-De),it=oe?-.45:-.65;t.position.set(ht(vt,0,De),ht(Vt,it,De)+yt,ht(Et,0,De));const bt=_.active?_.smoothX:_.smoothX*.45,ro=_.active?_.smoothY:_.smoothY*.45,Fo=ht(.08,.4,Pe),Zt=ht(Fo,.1,De);t.rotation.x=Zt+ro*.09;const kt=ht(-.34,.44,st)+Math.sin(ue*.22)*.04;t.rotation.y=kt+bt*.14,t.rotation.z=ht(.04,0,Pe)-bt*.03;const yo=Vn(Xn,.642,k),Jt=Vn(Xn,.648,k),ho=qe,ys=qe;if(r.scale.y=ht(.18,1,yo),a.scale.y=ht(.15,1,Jt),a.position.y=ht(-.06,0,Jt),c.scale.y=ht(.22,1,ho),c.position.y=ht(-.12,0,ho),h.position.y=ht(.24,0,ys)+Math.sin(ue*.9)*.008*ys,h.scale.setScalar(ht(.88,1,ys)),d.scale.setScalar(ht(.85,1,Jt)),u.scale.y=ht(.25,1,qe),Math.abs(qe-Ce)>1e-4){Ce=qe;for(let Dt=0;Dt<Ye.length;Dt++){const Nn=Ye[Dt],Bl=Dt/_n*.35,Nl=Vn(Bl,1,qe),Si=Nn.scale,Gl=Si*Math.max(.05,Nl);ge.position.set(Nn.x,Nn.baseY,Nn.z),ge.rotation.set(0,Nn.rotationY,0),ge.scale.set(Si,Gl,Si),ge.updateMatrix(),be.setMatrixAt(Dt,ge.matrix),Oe.setMatrixAt(Dt,ge.matrix)}be.instanceMatrix.needsUpdate=!0,Oe.instanceMatrix.needsUpdate=!0}const yr=Fe*qe;if(u.visible=yr>.002,u.visible){const Dt=ht(.65,1.12,Vn(.62,.665,k))*(1-De*.85);ot.uniforms.uProgress.value=k,ot.uniforms.uTime.value=ue,ot.uniforms.uOpacity.value=yr,ot.uniforms.uPulseBoost.value=Dt}const br=.25*Fe*Jt;d.visible=br>.002,d.visible&&(H.opacity=br);const wr=.62*Fe*ys;ce.visible=wr>.002,ce.visible&&(U.opacity=wr);const Ol=Fe*(.85+.15*Math.sin(ue*1.4));for(const Dt of et)Dt.mat.color.copy(Cu).lerp(Dt.baseColor,Z),De>0&&Dt.mat.color.lerp(Au,De),Dt.mat.envMapIntensity=Dt.baseEnvMapIntensity*Fe,Dt.baseEmissive>0&&(Dt.mat.emissiveIntensity=Dt.baseEmissive*Ol);k<.68?(le.uMorphMode.value=1,le.uMorphAmount.value=1-Z):(le.uMorphMode.value=2,le.uMorphAmount.value=De),le.uMorphCenter.value.copy(t.position)}function ne(){for(const k of o)k.dispose();for(const k of n)k.dispose();o.length=0,n.length=0}return{group:t,update:me,dispose:ne}}const Yo=new Ge,hn=new Ge,fn=new Ge,wa=new Ge,Ma=new Ge,Sa=new Ge,Bi=new Tn,Bs=new Tn,Ta=1e-9,Lu=1e-9,Ou=1e-8,Bu=.5,Ni=1024;function Nu(e){let t=e>>>0;return()=>{t=t+1831565813|0;let o=Math.imul(t^t>>>15,1|t);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}function Ns(e){const t=e.elements;for(let o=0;o<16;o++)if(!Number.isFinite(t[o]))return!1;return!0}function Gi(e){return Number.isFinite(e.x)&&Number.isFinite(e.y)&&Number.isFinite(e.z)}function Gu(){return{vertices:new Float32Array(Ni*9),areas:new Float64Array(Ni),count:0,capacity:Ni,totalArea:0}}function Uu(e){if(e.count<e.capacity)return;const t=e.capacity*2,o=new Float32Array(t*9);o.set(e.vertices);const n=new Float64Array(t);n.set(e.areas),e.vertices=o,e.areas=n,e.capacity=t}function Pa(e,t,o){const n=e.attributes.position;if(!n||n.itemSize<3||n.count<3)return;const s=n.count,i=e.index,r=Math.floor(i?i.count/3:s/3);if(!(r<=0))for(let a=0;a<r;a++){const c=a*3,h=i?i.getX(c):c,d=i?i.getX(c+1):c+1,u=i?i.getX(c+2):c+2;if(h<0||h>=s||d<0||d>=s||u<0||u>=s||(Yo.fromBufferAttribute(n,h).applyMatrix4(t),hn.fromBufferAttribute(n,d).applyMatrix4(t),fn.fromBufferAttribute(n,u).applyMatrix4(t),!Gi(Yo)||!Gi(hn)||!Gi(fn)))continue;wa.subVectors(hn,Yo),Ma.subVectors(fn,Yo),Sa.crossVectors(wa,Ma);const p=.5*Sa.length();if(!Number.isFinite(p)||p<=Lu)continue;Uu(o);const l=o.count*9;o.vertices[l]=Yo.x,o.vertices[l+1]=Yo.y,o.vertices[l+2]=Yo.z,o.vertices[l+3]=hn.x,o.vertices[l+4]=hn.y,o.vertices[l+5]=hn.z,o.vertices[l+6]=fn.x,o.vertices[l+7]=fn.y,o.vertices[l+8]=fn.z,o.totalArea+=p,o.areas[o.count]=o.totalArea,o.count+=1}}function Dl(e,t){var s;if(!e.visible||((s=e.userData)==null?void 0:s.skipMorphSample)===!0)return;const o=e;if(o.isInstancedMesh){const i=o.geometry,r=o.instanceMatrix;if(i&&r&&Ns(o.matrixWorld)){const a=Math.min(o.count,r.count);for(let c=0;c<a;c++)o.getMatrixAt(c,Bi),Ns(Bi)&&(Bs.multiplyMatrices(o.matrixWorld,Bi),Ns(Bs)&&(Math.abs(Bs.determinant())<Ta||Pa(i,Bs,t)))}}else{const i=e;i.isMesh&&i.geometry&&Ns(i.matrixWorld)&&Math.abs(i.matrixWorld.determinant())>=Ta&&Pa(i.geometry,i.matrixWorld,t)}const n=e.children;for(let i=0;i<n.length;i++)Dl(n[i],t)}function zu(e,t,o,n){const s=Number.isFinite(o.x)?o.x:0,i=Number.isFinite(o.y)?o.y:0,r=Number.isFinite(o.z)?o.z:0;for(let a=0;a<t;a++){const c=n()*2-1,h=n()*Math.PI*2,d=Math.sqrt(Math.max(0,1-c*c)),u=Bu,p=a*3;e[p]=s+u*d*Math.cos(h),e[p+1]=i+u*c,e[p+2]=r+u*d*Math.sin(h)}}function xa(e,t){let o=1/0,n=1/0,s=1/0,i=-1/0,r=-1/0,a=-1/0;for(let f=0;f<t;f++){const y=f*3,v=e[y],m=e[y+1],w=e[y+2];v<o&&(o=v),v>i&&(i=v),m<n&&(n=m),m>r&&(r=m),w<s&&(s=w),w>a&&(a=w)}const c=(o+i)*.5,h=(n+r)*.5,d=(s+a)*.5,u=new Float64Array(t),p=new Int32Array(t);for(let f=0;f<t;f++){const y=f*3,v=e[y],m=e[y+1],w=e[y+2];u[f]=Math.atan2(w-d,v-c)*.55+(m-h)*1.15,p[f]=f}p.sort((f,y)=>u[f]-u[y]);const l=new Float32Array(t*3);for(let f=0;f<t;f++){const y=p[f]*3,v=f*3;l[v]=e[y],l[v+1]=e[y+1],l[v+2]=e[y+2]}return l}function Ca(e,t,o=1337){const n=Number.isFinite(t)?Math.max(0,Math.floor(t)):0;if(n===0)return new Float32Array(0);const s=Nu(o),i=new Float32Array(n*3);e.updateMatrixWorld(!0);const r=Gu();if(Dl(e,r),r.count===0||r.totalArea<=Ou||!Number.isFinite(r.totalArea))return zu(i,n,e.position,s),xa(i,n);const a=r.areas,c=r.vertices,h=r.count,d=r.totalArea;for(let u=0;u<n;u++){const p=s()*d;let l=0,f=h-1;for(;l<f;){const T=l+f>>>1;a[T]<p?l=T+1:f=T}const y=s(),v=s(),m=Math.sqrt(y),w=1-m,b=m*(1-v),M=m*v,P=l*9,A=u*3;i[A]=w*c[P]+b*c[P+3]+M*c[P+6],i[A+1]=w*c[P+1]+b*c[P+4]+M*c[P+7],i[A+2]=w*c[P+2]+b*c[P+5]+M*c[P+8]}return xa(i,n)}const Lo=4e3,Aa=2e3,$u=1.5,Hu=.002,Ea={x:0,y:0,smoothX:0,smoothY:0,active:!1},Yn=[{id:0,pStart:.415,pPeak:.452,pEnd:.49,srcIndex:1,dstIndex:2,srcP:.418,dstP:.478,ringRotStart:{x:.35,y:-.46,z:0},ringRotEnd:{x:0,y:0,z:.24}},{id:1,pStart:.585,pPeak:.62,pEnd:.655,srcIndex:2,dstIndex:3,srcP:.59,dstP:.654,ringRotStart:{x:-Math.PI*.42,y:0,z:0},ringRotEnd:{x:-Math.PI*.5+.28,y:0,z:.18}},{id:2,pStart:.705,pPeak:.74,pEnd:.775,srcIndex:3,dstIndex:4,srcP:.708,dstP:.768,ringRotStart:{x:-Math.PI*.5,y:0,z:0},ringRotEnd:{x:-Math.PI*.44,y:.32,z:0}},{id:3,pStart:.872,pPeak:.905,pEnd:.945,srcIndex:4,dstIndex:5,srcP:.874,dstP:.942,ringRotStart:{x:.16,y:0,z:0},ringRotEnd:{x:-Math.PI*.36,y:0,z:0}}];function er(e){return e<0?0:e>1?1:e}function ka(e,t,o){return e<t?t:e>o?o:e}function Ia(e,t,o){if(e===t)return o>=t?1:0;const n=er((o-e)/(t-e));return n*n*(3-2*n)}function Ui(e,t,o){return e+(t-e)*o}function Wu(e){let t=e>>>0;return()=>{t=t+1831565813|0;let o=Math.imul(t^t>>>15,1|t);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}function _a(){return typeof window>"u"?1:Math.min(window.devicePixelRatio||1,$u)}function Ra(e,t,o,n){if(t<=0||e.length<t*3){o.set(0,0,0),n.value=1.5;return}let s=0,i=0,r=0;for(let l=0;l<t;l++){const f=l*3;s+=e[f],i+=e[f+1],r+=e[f+2]}const a=1/t,c=s*a,h=i*a,d=r*a;o.set(c,h,d);let u=0;for(let l=0;l<t;l++){const f=l*3,y=e[f]-c,v=e[f+1]-h,m=e[f+2]-d;u+=y*y+v*v+m*m}const p=Math.sqrt(u*a);n.value=Number.isFinite(p)&&p>.05?p:1.5}const Xu=`
  ${vi}
  ${yi}

  attribute vec3 aSrcPos;
  attribute vec3 aDstPos;
  attribute vec4 aSeed;

  uniform float uMorphT;
  uniform float uAlpha;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uCurlScale;
  uniform vec2 uPointer;
  uniform vec3 uSrcCenter;
  uniform float uSrcScale;

  varying float vSpeed;
  varying float vAlpha;
  varying float vColorMix;

  void main() {
    // Organic wave-stagger combining deterministic seed jitter with spatial frontier progression
    vec3 srcRel = aSrcPos - uSrcCenter;
    float posWave = clamp(0.5 + (srcRel.y * 0.28 + srcRel.x * 0.10) / max(uSrcScale, 0.5), 0.0, 1.0);
    float stagger = clamp(aSeed.x * 0.15 + posWave * 0.07, 0.0, 0.22);
    float localT = clamp((uMorphT - stagger) / 0.78, 0.0, 1.0);
    float easeT = localT * localT * localT * (localT * (localT * 6.0 - 15.0) + 10.0);

    vec3 basePos = mix(aSrcPos, aDstPos, easeT);
    float arc = sin(easeT * 3.14159265);

    vec3 swirl = curlNoise(basePos * 0.65 + vec3(uTime * 0.22)) * arc * (0.72 * uCurlScale);
    vec3 finalPos = basePos + swirl + vec3(uPointer.xy * arc * 0.28, 0.0);

    vec4 mvPosition = modelViewMatrix * vec4(finalPos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    gl_PointSize = clamp(
      (mix(11.0, 21.0, aSeed.y) * (1.0 + 0.35 * arc)) / max(-mvPosition.z, 1.0) * min(uPixelRatio, 1.5),
      1.8,
      7.2
    );

    vSpeed = arc;
    vAlpha = uAlpha * (0.72 + 0.28 * sin(uTime * 2.4 + aSeed.z * 18.0));
    vColorMix = clamp(aSeed.z * 0.6 + arc * 0.4, 0.0, 1.0);
  }
`,Vu=`
  uniform sampler2D uParticleTex;
  uniform vec3 uAmethystColor;
  uniform vec3 uIrisColor;
  uniform vec3 uPearlColor;

  varying float vSpeed;
  varying float vAlpha;
  varying float vColorMix;

  void main() {
    vec2 fringe = (gl_PointCoord - 0.5) * vSpeed * 0.08;
    float texR = texture2D(uParticleTex, clamp(gl_PointCoord + fringe, 0.0, 1.0)).a;
    float texG = texture2D(uParticleTex, gl_PointCoord).a;
    float texB = texture2D(uParticleTex, clamp(gl_PointCoord - fringe, 0.0, 1.0)).a;
    vec3 spriteFringe = vec3(texR, texG, texB);

    vec3 baseColor = vColorMix < 0.55
      ? mix(uAmethystColor, uIrisColor, vColorMix / 0.55)
      : mix(uIrisColor, uPearlColor, (vColorMix - 0.55) / 0.45);

    float peakFlare = pow(clamp(vSpeed, 0.0, 1.0), 1.6);
    vec3 color = mix(baseColor, uPearlColor, peakFlare * 0.42) + uPearlColor * (peakFlare * 0.54);

    float alpha = clamp(vAlpha * (0.90 + 0.34 * peakFlare), 0.0, 1.0);
    gl_FragColor = vec4(color * spriteFringe, alpha);
  }
`,Da=`
  varying vec2 vRingPos;

  void main() {
    vRingPos = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Fa=`
  #define PI 3.14159265359

  uniform float uAlpha;
  uniform float uMorphT;
  uniform float uTime;
  uniform float uSweepDir;
  uniform float uPhaseOffset;
  uniform float uIntensity;
  uniform vec3 uAmethystColor;
  uniform vec3 uIrisColor;
  uniform vec3 uPearlColor;

  varying vec2 vRingPos;

  void main() {
    float r = length(vRingPos);
    float radial = clamp((r - 0.97) / 0.03, 0.0, 1.0);
    float bandFade = pow(sin(radial * PI), 0.9);

    float theta = atan(vRingPos.y, vRingPos.x);
    float orbitalSweep = 0.68 + 0.32 * sin(theta * 2.0 + uSweepDir * uTime * 1.25 + uMorphT * PI * 2.0 + uPhaseOffset);

    vec3 ringColor = mix(uAmethystColor, uIrisColor, uMorphT);
    ringColor = mix(ringColor, uPearlColor, orbitalSweep * 0.36);

    float pulse = uAlpha * sin(uMorphT * PI);
    float alpha = clamp(pulse * uIntensity * bandFade * orbitalSweep, 0.0, 1.0);
    gl_FragColor = vec4(ringColor * bandFade * orbitalSweep, alpha);
  }
`;function Yu(e){const t=new mt;t.name="TransitionBridgeAssembly",t.visible=!0;const o=Wu(1380014678),n=new Float32Array(Lo*3),s=new Float32Array(Lo*3),i=new Float32Array(Lo*3),r=new Float32Array(Lo*4);for(let O=0;O<Lo;O++){const j=o()*Math.PI*2,ee=o()*2-1,q=Math.sqrt(Math.max(0,1-ee*ee)),G=Math.cbrt(o()),D=O*3,g=G*q*Math.cos(j),K=G*ee,ie=G*q*Math.sin(j);n[D]=g,n[D+1]=K,n[D+2]=ie,s[D]=g,s[D+1]=K,s[D+2]=ie,i[D]=g,i[D+1]=K,i[D+2]=ie;const R=O*4;r[R]=o(),r[R+1]=o(),r[R+2]=o(),r[R+3]=o()}const a=new Mt(s,3),c=new Mt(i,3),h=a.array,d=c.array,u=new Wo;u.setAttribute("position",new Mt(n,3)),u.setAttribute("aSrcPos",a),u.setAttribute("aDstPos",c),u.setAttribute("aSeed",new Mt(r,4)),u.setDrawRange(0,Lo),u.computeBoundingSphere();const p=new z("#6E56CF"),l=new z("#9B87F5"),f=new z("#ECEAF4"),y=new wt({uniforms:{uParticleTex:{value:e.particle},uMorphT:{value:0},uAlpha:{value:0},uTime:{value:0},uPixelRatio:{value:_a()},uCurlScale:{value:1},uPointer:{value:new W(0,0)},uSrcCenter:{value:new Ge(0,0,0)},uSrcScale:{value:1.5},uAmethystColor:{value:p},uIrisColor:{value:l},uPearlColor:{value:f}},vertexShader:Xu,fragmentShader:Vu,transparent:!0,depthWrite:!1,blending:go}),v=new hi(u,y);v.name="TransitionBridgeParticles",v.frustumCulled=!1,t.add(v);const m=new nc(.97,1,64),w=new wt({uniforms:{uAlpha:{value:0},uMorphT:{value:0},uTime:{value:0},uSweepDir:{value:1},uPhaseOffset:{value:0},uIntensity:{value:.42},uAmethystColor:{value:p},uIrisColor:{value:l},uPearlColor:{value:f}},vertexShader:Da,fragmentShader:Fa,transparent:!0,depthWrite:!1,side:Hi,blending:go}),b=new wt({uniforms:{uAlpha:{value:0},uMorphT:{value:0},uTime:{value:0},uSweepDir:{value:-1},uPhaseOffset:{value:Math.PI*.5},uIntensity:{value:.34},uAmethystColor:{value:p},uIrisColor:{value:l},uPearlColor:{value:f}},vertexShader:Da,fragmentShader:Fa,transparent:!0,depthWrite:!1,side:Hi,blending:go}),M=new pe(m,w);M.name="TransitionBridgeOrbitalRingInner",M.frustumCulled=!1,t.add(M);const P=new pe(m,b);P.name="TransitionBridgeOrbitalRingOuter",P.frustumCulled=!1,t.add(P);const A=Yn.map(()=>({srcBuffer:n,dstBuffer:n,srcCenter:new Ge,dstCenter:new Ge,blendedCenter:new Ge,srcRadiusRef:{value:1.5},dstRadiusRef:{value:1.5},boundingScale:1.75})),T=[],C=new Ge;let I=null,x=-1;function F(O,j){if(O.length<6)return;T.length=O.length;for(let G=0;G<O.length;G++)T[G]=O[G].group.visible;const ee=j?Aa:Lo;for(let G=0;G<Yn.length;G++){const D=Yn[G],g=A[G],K=O[D.srcIndex],ie=O[D.dstIndex];K.update(D.srcP,0,Ea,j),K.group.updateMatrixWorld(!0),g.srcBuffer=Ca(K.group,ee,1e3+G*2),ie.update(D.dstP,0,Ea,j),ie.group.updateMatrixWorld(!0),g.dstBuffer=Ca(ie.group,ee,1e3+G*2+1),Ra(g.srcBuffer,ee,g.srcCenter,g.srcRadiusRef),Ra(g.dstBuffer,ee,g.dstCenter,g.dstRadiusRef),g.blendedCenter.addVectors(g.srcCenter,g.dstCenter).multiplyScalar(.5),g.boundingScale=ka(.5*(g.srcRadiusRef.value+g.dstRadiusRef.value)*1.18,1.15,2.9)}for(let G=0;G<O.length;G++)O[G].group.visible=T[G];I=j,u.setDrawRange(0,ee);const q=A[0];h.set(q.srcBuffer),d.set(q.dstBuffer),a.needsUpdate=!0,c.needsUpdate=!0,x=0}function L(O,j,ee,q){const G=er(Number.isFinite(O)?O:0);let D=null;for(let xe=0;xe<Yn.length;xe++){const V=Yn[xe];if(G>=V.pStart&&G<=V.pEnd){D=V;break}}if(!D){t.visible=!1;return}const g=G<=D.pPeak?Ia(D.pStart,D.pPeak,G):Ia(D.pEnd,D.pPeak,G);if(g<=Hu){t.visible=!1;return}t.visible=!0,I!==q&&(I=q,u.setDrawRange(0,q?Aa:Lo));const K=A[D.id];D.id!==x&&(x=D.id,h.set(K.srcBuffer),d.set(K.dstBuffer),a.needsUpdate=!0,c.needsUpdate=!0);const ie=er((G-D.pStart)/(D.pEnd-D.pStart)),R=y.uniforms;R.uMorphT.value=ie,R.uAlpha.value=g,R.uTime.value=j,R.uPixelRatio.value=_a(),R.uCurlScale.value=ka(K.boundingScale/1.9,.78,1.2)*(q?.86:1),R.uPointer.value.set(ee.smoothX,ee.smoothY),R.uSrcCenter.value.copy(K.srcCenter),R.uSrcScale.value=K.srcRadiusRef.value;const B=w.uniforms;B.uAlpha.value=g,B.uMorphT.value=ie,B.uTime.value=j;const te=b.uniforms;te.uAlpha.value=g,te.uMorphT.value=ie,te.uTime.value=j,C.lerpVectors(K.srcCenter,K.dstCenter,ie);const Q=.94+.14*Math.sin(ie*Math.PI),X=K.boundingScale*Q;M.position.copy(C),P.position.copy(C),M.scale.setScalar(X*.86),P.scale.setScalar(X*1.04);const Se=Ui(D.ringRotStart.x,D.ringRotEnd.x,ie),de=Ui(D.ringRotStart.y,D.ringRotEnd.y,ie),Ne=Ui(D.ringRotStart.z,D.ringRotEnd.z,ie);M.rotation.set(Se+.16,de-.22,Ne+j*.08),P.rotation.set(Se-.08,de+.12,Ne-j*.05),t.rotation.y=ee.smoothX*.035,t.rotation.x=-ee.smoothY*.02}function $(){u.dispose(),y.dispose(),m.dispose(),w.dispose(),b.dispose()}return{group:t,captureKeyframes:F,update:L,dispose:$}}const ju=`
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,qu=`
  uniform sampler2D tDiffuse;
  uniform float uEnergy;
  uniform float uTime;
  uniform float uAspect;

  varying vec2 vUv;

  void main() {
    vec2 dir = vUv - 0.5;
    float r2 = dot(dir, dir);

    // Subtle optical lens warp during chapter transitions
    vec2 warpedUv = clamp(vUv - dir * r2 * (uEnergy * 0.045), 0.001, 0.999);

    // Subtle anamorphic RGB chromatic aberration peaking at uEnergy
    vec2 caOffset = dir * (uEnergy * 0.0042 * (0.35 + r2 * 2.2));
    vec4 baseSample = texture2D(tDiffuse, warpedUv);
    float r = texture2D(tDiffuse, clamp(warpedUv + caOffset, 0.001, 0.999)).r;
    float b = texture2D(tDiffuse, clamp(warpedUv - caOffset, 0.001, 0.999)).b;
    vec3 col = vec3(r, baseSample.g, b);

    // Soft cool-indigo radial vignette during transitions
    float aspectDist = length(dir * vec2(uAspect, 1.0));
    col = mix(
      col,
      col * vec3(0.78, 0.76, 0.92),
      smoothstep(0.28, 0.92, aspectDist) * uEnergy * 0.36
    );

    // Subtle violet center sheen
    col += vec3(0.025, 0.016, 0.055) * uEnergy * (1.0 - smoothstep(0.0, 0.65, length(dir)));

    // Preserve linear RGBA for downstream OutputPass
    gl_FragColor = vec4(col, baseSample.a);
  }
`;function Qu(){const e=new wt({name:"TransitionPostPass",uniforms:{tDiffuse:{value:null},uEnergy:{value:0},uTime:{value:0},uAspect:{value:1}},vertexShader:ju,fragmentShader:qu,depthTest:!1,depthWrite:!1}),t=new Rl(e);return t.enabled=!1,t}const Sn=[{progress:0,color:new z("#07070D"),fogDensity:.05},{progress:.35,color:new z("#0E0F1F"),fogDensity:.056},{progress:.65,color:new z("#141026"),fogDensity:.062},{progress:.85,color:new z("#0B0B19"),fogDensity:.046},{progress:1,color:new z("#090912"),fogDensity:.022}],jn=[{progress:0,color:new z("#6E56CF")},{progress:.35,color:new z("#7F7AE8")},{progress:.62,color:new z("#8C77F2")},{progress:.85,color:new z("#7A63DF")},{progress:1,color:new z("#7A63DF")}],La=[.295,.452,.62,.74,.905],mn=new z,Oa=new z;function Zu(e){let t=0;for(let o=0;o<La.length;o++){const n=(e-La[o])/.024;t+=Math.exp(-n*n)}return Math.max(0,Math.min(1,t))}function Ju(e,t,o,n,s){const i=new ii({color:new z(n).multiplyScalar(s),side:Hi,toneMapped:!1}),r=new pe(e,i);return r.scale.set(t,o,1),r}function Ku(e){const t=new Ja;t.background=new z("#07070D");const o=[],n=[],s=new io(24,16,24),i=new ii({color:460557,side:ic}),r=new pe(s,i);t.add(r),o.push(s),n.push(i);const a=new io(.45,14,18),c=new ii({color:723735});o.push(a),n.push(c);const h=new pe(a,c);h.position.set(-11.2,0,0),t.add(h);const d=new pe(a,c);d.position.set(11.2,0,0),t.add(d);const u=new Bo(1,1);o.push(u);const p=(C,I,x,F)=>{const L=Ju(u,C,I,x,F);return t.add(L),n.push(L.material),L},l=p(14,3.2,"#ECEAF4",3.2);l.position.set(0,7.2,-1),l.rotation.x=Math.PI/2;const f=p(3.2,10.5,"#6E56CF",2.8);f.position.set(-9.2,1,-1.6),f.rotation.y=Math.PI/2.2;const y=p(2.8,11,"#C4B5FD",3.6);y.position.set(9.2,1.6,-2.4),y.rotation.y=-Math.PI/2.3;const v=p(10.5,11.5,"#3f3a70",2.7);v.position.set(-7.2,.8,8.6),v.lookAt(0,.4,0);const m=p(10.5,11.5,"#4b457d",2.8);m.position.set(7.2,1,8.6),m.lookAt(0,.4,0);const w=p(5,6.5,"#9d9ab5",1.5);w.position.set(4.5,2.2,8.5),w.lookAt(0,0,0);const b=p(7.5,6.2,"#9a96c4",1.95);b.position.set(-3.2,3.2,8.8),b.lookAt(0,0,0);const M=p(8.5,4.2,"#6E56CF",2.1);M.position.set(2.4,-5.8,6.4),M.lookAt(0,0,0);const P=p(16,16,"#18142C",1.35);P.position.set(0,-6.8,0),P.rotation.x=-Math.PI/2;const A=new rc(e),T=A.fromScene(t,.035);for(const C of o)C.dispose();for(const C of n)C.dispose();return A.dispose(),{pmremTarget:T,envMap:T.texture}}function ed(e,t){const o=Math.max(0,Math.min(1,e));for(let s=0;s<Sn.length-1;s++){const i=Sn[s],r=Sn[s+1];if(o<=r.progress){const a=r.progress-i.progress||1,c=Math.max(0,Math.min(1,(o-i.progress)/a)),h=c*c*(3-2*c);return t.lerpColors(i.color,r.color,h),i.fogDensity+(r.fogDensity-i.fogDensity)*h}}const n=Sn[Sn.length-1];return t.copy(n.color),n.fogDensity}function td(e,t){const o=Math.max(0,Math.min(1,e));for(let n=0;n<jn.length-1;n++){const s=jn[n],i=jn[n+1];if(o<=i.progress){const r=i.progress-s.progress||1,a=Math.max(0,Math.min(1,(o-s.progress)/r)),c=a*a*(3-2*a);t.lerpColors(s.color,i.color,c);return}}t.copy(jn[jn.length-1].color)}function od(e,t){const{pmremTarget:o,envMap:n}=Ku(e);t.environment=n,t.environmentIntensity=1.25;const s=new z("#07070D"),i=new Tr(460557,Sn[0].fogDensity);t.background=s,t.fog=i;const r=new Pr(14208767,2.4);r.position.set(5,6,-4),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),r.shadow.camera.near=1,r.shadow.camera.far=20,r.shadow.camera.left=-4,r.shadow.camera.right=4,r.shadow.camera.top=4,r.shadow.camera.bottom=-4,r.shadow.bias=-5e-4,r.shadow.normalBias=.02,r.shadow.camera.updateProjectionMatrix(),t.add(r);const a=new Pr(7231183,2.25);a.position.set(-6,2.5,-3.5),t.add(a);const c=new sc(12891645,1.5,14,1.8);c.position.set(1.6,1.1,4.4),t.add(c);let h=Number.NaN,d=Number.NaN;const u=(m,w)=>{const b=Number.isFinite(m)?m:0,M=Number.isFinite(w)?w:0;Math.abs(b-h)<1e-4&&Math.abs(M-d)<1e-4||(h=b,d=M,c.position.set(b*3.5+1.6,M*2.2+1.1,4.4))};let p=Number.NaN,l=-1,f=null;return{envMap:n,keyRim:r,counterRim:a,cursorLight:c,updatePointer:u,updateAtmosphere:(m,w)=>{const b=Number.isFinite(w)?Math.max(0,Math.min(1,w)):0;if(m===f&&Math.abs(b-p)<1e-4)return;m!==f&&(l=-1,f=m),p=b;const M=ed(b,mn),P=Zu(b),A=M+P*.012,T=mn.getHex();m.background instanceof z?T!==l&&m.background.copy(mn):(s.copy(mn),m.background=s),m.fog instanceof Tr?(T!==l&&m.fog.color.copy(mn),m.fog.density=A):(i.color.copy(mn),i.density=A,m.fog=i),r.intensity=2.4+P*.35,a.intensity=2.25+P*.45,td(b,Oa),a.color.copy(Oa);const C=b*Math.PI*1.4;r.position.set(5*Math.cos(C*.25)+1.8*Math.sin(C*.5),6-Math.sin(C)*.85,-4+Math.sin(C*.35)*1.1),a.position.set(-6*Math.cos(C*.22)-1.2*Math.sin(C*.45),2.5+Math.cos(C*.7)*.75,-3.5-Math.cos(C*.3)*.9),l=T},dispose:()=>{t.environment===n&&(t.environment=null);const m=[r,a,c];for(const w of m)t.remove(w),w.dispose();o.dispose()}}}const Ft=640,eo=960,Y={backdropTop:"#0B0B17",backdropMid:"#131126",backdropBottom:"#090A14",coolMistPearl:"#ECEAF4",silverLavender:"#9D9AB5",smokedAmethyst:"#6E56CF",electricIris:"#9B87F5",softVioletGlow:"#C4B5FD",frameStroke:"rgba(196, 181, 253, 0.28)",hairlineSoft:"rgba(196, 181, 253, 0.16)",gridLine:"rgba(157, 154, 181, 0.13)"},nd='"Playfair Display", "Cormorant Garamond", Georgia, "Times New Roman", serif',dt='"JetBrains Mono", "SF Mono", "Fira Code", ui-monospace, Menlo, monospace',sd='"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif',E={x:48,y:216,w:544,h:522};function id(e,t){const o=e.createLinearGradient(0,0,0,eo);o.addColorStop(0,Y.backdropTop),o.addColorStop(.48,Y.backdropMid),o.addColorStop(1,Y.backdropBottom),e.fillStyle=o,e.fillRect(0,0,Ft,eo);const n=e.createRadialGradient(Ft*.5,eo*.46,24,Ft*.5,eo*.46,360);n.addColorStop(0,"rgba(110, 86, 207, 0.15)"),n.addColorStop(.55,"rgba(24, 20, 44, 0.08)"),n.addColorStop(1,"rgba(7, 7, 13, 0)"),e.fillStyle=n,e.fillRect(0,0,Ft,eo);const s=e.createRadialGradient(Ft*.5,eo*.5,Ft*.28,Ft*.5,eo*.5,eo*.64);s.addColorStop(0,"rgba(7, 7, 13, 0)"),s.addColorStop(1,"rgba(7, 7, 13, 0.52)"),e.fillStyle=s,e.fillRect(0,0,Ft,eo);const i=24,r=Ft-i*2,a=eo-i*2;e.strokeStyle=Y.frameStroke,e.lineWidth=1,e.strokeRect(i+.5,i+.5,r-1,a-1);const c=12,h=[[i,i,1,1],[Ft-i,i,-1,1],[i,eo-i,1,-1],[Ft-i,eo-i,-1,-1]];e.strokeStyle="rgba(196, 181, 253, 0.68)",e.lineWidth=1.25;for(const[l,f,y,v]of h)e.beginPath(),e.moveTo(l,f+v*c),e.lineTo(l,f),e.lineTo(l+y*c,f),e.stroke(),e.beginPath(),e.moveTo(l-y*6,f),e.lineTo(l-y*2,f),e.moveTo(l,f-v*6),e.lineTo(l,f-v*2),e.stroke();e.save(),e.font=`600 18px ${dt}`,e.fillStyle=Y.softVioletGlow,e.textBaseline="middle",e.textAlign="left",e.fillText(t.index,48,68),e.strokeStyle="rgba(155, 135, 245, 0.45)",e.lineWidth=1,e.beginPath(),e.moveTo(84,68),e.lineTo(132,68),e.stroke(),e.font=`500 11px ${dt}`,e.fillStyle=Y.silverLavender,e.textAlign="right",e.fillText(`PLATE // ${t.index}`,Ft-48,68),e.font=`700 36px ${nd}`,e.fillStyle=Y.coolMistPearl,e.textAlign="left",e.textBaseline="alphabetic",e.fillText(t.title,48,128),e.font=`500 13px ${dt}`,e.fillStyle=Y.silverLavender,e.fillText(t.subtitle,49,162),e.strokeStyle=Y.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(48,192.5),e.lineTo(Ft-48,192.5),e.stroke(),e.strokeStyle=Y.electricIris,e.lineWidth=2,e.beginPath(),e.moveTo(48,192.5),e.lineTo(96,192.5),e.stroke(),e.fillStyle="rgba(7, 7, 13, 0.48)",e.fillRect(E.x,E.y,E.w,E.h),e.strokeStyle="rgba(157, 154, 181, 0.16)",e.lineWidth=1,e.strokeRect(E.x+.5,E.y+.5,E.w-1,E.h-1);const d=7;e.strokeStyle="rgba(196, 181, 253, 0.35)";const u=[[E.x,E.y,1,1],[E.x+E.w,E.y,-1,1],[E.x,E.y+E.h,1,-1],[E.x+E.w,E.y+E.h,-1,-1]];for(const[l,f,y,v]of u)e.beginPath(),e.moveTo(l,f+v*d),e.lineTo(l,f),e.lineTo(l+y*d,f),e.stroke();e.strokeStyle=Y.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(48,762.5),e.lineTo(Ft-48,762.5),e.stroke(),e.font=`500 11px ${dt}`,e.fillStyle="rgba(157, 154, 181, 0.72)",e.textAlign="left",e.fillText("SYSTEM SPECIFICATION",48,796),e.fillText("ARCHITECTURE",332,796),e.font=`500 13px ${dt}`,e.fillStyle=Y.coolMistPearl,e.fillText(t.metaLeft,48,822),e.fillText(t.metaRight,332,822);const p=890;e.strokeStyle="rgba(157, 154, 181, 0.24)",e.lineWidth=1,e.beginPath(),e.moveTo(48,p),e.lineTo(220,p),e.stroke();for(let l=0;l<=8;l++){const f=48+l*21.5,y=l%4===0?6:3;e.beginPath(),e.moveTo(f,p-y),e.lineTo(f,p+1),e.stroke()}e.font=`500 10px ${dt}`,e.fillStyle="rgba(157, 154, 181, 0.65)",e.textAlign="right",e.fillText(t.id.toUpperCase(),Ft-48,p+3),e.restore()}function rd(e,t,o,n,s,i){const r=Math.min(i,n/2,s/2);e.beginPath(),e.moveTo(t+r,o),e.lineTo(t+n-r,o),e.quadraticCurveTo(t+n,o,t+n,o+r),e.lineTo(t+n,o+s-r),e.quadraticCurveTo(t+n,o+s,t+n-r,o+s),e.lineTo(t+r,o+s),e.quadraticCurveTo(t,o+s,t,o+s-r),e.lineTo(t,o+r),e.quadraticCurveTo(t,o,t+r,o),e.closePath()}function ad(e){e.save(),e.beginPath(),e.rect(E.x+1,E.y+1,E.w-2,E.h-2),e.clip(),e.strokeStyle=Y.gridLine,e.lineWidth=1;for(let u=E.x+48;u<E.x+E.w;u+=48)e.beginPath(),e.moveTo(u+.5,E.y),e.lineTo(u+.5,E.y+E.h),e.stroke();e.font=`500 11px ${dt}`,e.fillStyle=Y.silverLavender,e.fillText("VOLUMETRIC B-SCAN STACK // Z = 01..14",E.x+22,E.y+28);const t=14,o=E.x+40,n=E.w-92,s=96;for(let u=0;u<t;u++){const p=u/(t-1),l=(1-p)*24,f=E.y+108+p*168,y=[],v=[];for(let m=0;m<=s;m++){const w=m/s,b=o+l+w*n,M=(w-.41)/.085,P=(w-.62)/.075,A=(w-.27)/.06,T=34*Math.exp(-(M*M)),C=22*Math.exp(-(P*P)),I=12*Math.exp(-(A*A)),x=.35+.65*Math.sin(Math.PI*(.15+.72*p)),F=Math.sin(w*28+u*.9)*1.6,L=f-(T+C+I)*x+F,$=(w-.5)/.14,O=20*Math.exp(-($*$)),j=f-34+O*(.5+.5*p)+Math.cos(w*18+u)*1.1;y.push([b,L]),v.push([b,j])}e.beginPath(),e.moveTo(y[0][0],y[0][1]);for(let m=1;m<y.length;m++)e.lineTo(y[m][0],y[m][1]);if(e.lineTo(y[y.length-1][0],f+26),e.lineTo(y[0][0],f+26),e.closePath(),e.fillStyle="rgba(11, 11, 23, 0.9)",e.fill(),u%2===0||u===t-1){e.beginPath(),e.moveTo(v[0][0],v[0][1]);for(let m=1;m<v.length;m++)e.lineTo(v[m][0],v[m][1]);e.strokeStyle=u===t-1?"rgba(157, 154, 181, 0.55)":"rgba(157, 154, 181, 0.18)",e.lineWidth=1,e.stroke()}e.beginPath(),e.moveTo(y[0][0],y[0][1]);for(let m=1;m<y.length;m++)e.lineTo(y[m][0],y[m][1]);u===t-1?(e.strokeStyle=Y.coolMistPearl,e.lineWidth=2.1):u>=t-5?(e.strokeStyle=Y.electricIris,e.lineWidth=1.4):(e.strokeStyle=Y.smokedAmethyst,e.lineWidth=1.1),e.stroke()}const i=E.y+306;e.strokeStyle=Y.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(E.x+20,i),e.lineTo(E.x+E.w-20,i),e.stroke(),e.font=`500 11px ${dt}`,e.fillStyle=Y.silverLavender,e.fillText("RPE DRUSEN ELEVATION CONTOUR MAP",E.x+22,i+24),e.textAlign="right",e.fillStyle=Y.softVioletGlow,e.fillText("PEAK +142 µM",E.x+E.w-22,i+24),e.textAlign="left";const r=E.x+36,a=i+38,c=E.w-72,h=152;e.fillStyle="rgba(14, 15, 31, 0.72)",e.fillRect(r,a,c,h),e.strokeStyle="rgba(155, 135, 245, 0.25)",e.strokeRect(r+.5,a+.5,c-1,h-1),e.strokeStyle="rgba(157, 154, 181, 0.16)",e.beginPath(),e.moveTo(r+c*.5,a),e.lineTo(r+c*.5,a+h),e.moveTo(r,a+h*.5),e.lineTo(r+c,a+h*.5),e.stroke();const d=[{cx:r+c*.4,cy:a+h*.52,rx:98,ry:56,rings:6,angle:-.18},{cx:r+c*.67,cy:a+h*.46,rx:68,ry:42,rings:5,angle:.22}];for(const u of d){for(let p=u.rings;p>=1;p--){const l=p/u.rings;e.save(),e.translate(u.cx,u.cy),e.rotate(u.angle),e.beginPath();const f=48;for(let y=0;y<=f;y++){const v=y/f*Math.PI*2,m=1+.06*Math.sin(v*3+p)+.04*Math.cos(v*2),w=Math.cos(v)*u.rx*l*m,b=Math.sin(v)*u.ry*l*m;y===0?e.moveTo(w,b):e.lineTo(w,b)}e.closePath(),p===1?(e.fillStyle="rgba(236, 234, 244, 0.16)",e.fill(),e.strokeStyle=Y.coolMistPearl,e.lineWidth=1.5):p<=3?(e.strokeStyle=Y.electricIris,e.lineWidth=1.2):(e.strokeStyle="rgba(110, 86, 207, 0.68)",e.lineWidth=1),e.stroke(),e.restore()}e.fillStyle=Y.coolMistPearl,e.beginPath(),e.arc(u.cx,u.cy,2.5,0,Math.PI*2),e.fill()}e.restore()}function ld(e){e.save(),e.beginPath(),e.rect(E.x+1,E.y+1,E.w-2,E.h-2),e.clip(),e.fillStyle="rgba(157, 154, 181, 0.16)";for(let M=E.x+28;M<E.x+E.w-16;M+=28)for(let P=E.y+28;P<E.y+E.h-16;P+=28)e.fillRect(M,P,1.5,1.5);e.font=`500 11px ${dt}`,e.fillStyle=Y.silverLavender,e.fillText("SERVICE MESH TOPOLOGY // AMQP + REST",E.x+22,E.y+28);const t=(M,P,A,T,C,I,x=!1)=>{e.fillStyle=x?"rgba(24, 20, 44, 0.94)":"rgba(14, 15, 31, 0.94)",rd(e,M,P,A,T,4),e.fill(),e.strokeStyle=x?Y.electricIris:"rgba(196, 181, 253, 0.36)",e.lineWidth=x?1.5:1,e.stroke(),e.fillStyle=x?Y.coolMistPearl:Y.electricIris,e.beginPath(),e.arc(M+12,P+14,2.5,0,Math.PI*2),e.fill(),e.font=`600 13px ${sd}`,e.fillStyle=Y.coolMistPearl,e.textAlign="center",e.fillText(C,M+A/2,P+T*.48),e.font=`500 10px ${dt}`,e.fillStyle=Y.silverLavender,e.fillText(I,M+A/2,P+T*.78),e.textAlign="left"},o=(M,P)=>{e.fillStyle=Y.coolMistPearl,e.beginPath(),e.arc(M,P,2.5,0,Math.PI*2),e.fill()},n={x:E.x+172,y:E.y+52,w:200,h:56},s=E.y+188,i=114,r=72,a=16,c=E.x+(E.w-(i*4+a*3))/2,h=[{title:"AUTH",sub:"JWT · RBAC",x:c,accent:!1},{title:"DEVICE",sub:"FASTAPI · IOT",x:c+(i+a),accent:!1},{title:"MONITOR",sub:"WS STREAM",x:c+(i+a)*2,accent:!1},{title:"CHAT",sub:"PHI-3 LLM",x:c+(i+a)*3,accent:!0}],d=E.y+382,u=216,p=68,l={x:E.x+44,y:d,w:u,h:p},f={x:E.x+E.w-44-u,y:d,w:u,h:p},y=E.y+146,v=n.x+n.w/2,m=n.y+n.h;e.strokeStyle="rgba(196, 181, 253, 0.45)",e.lineWidth=1.1,e.beginPath(),e.moveTo(v,m),e.lineTo(v,y),e.moveTo(h[0].x+i/2,y),e.lineTo(h[3].x+i/2,y);for(const M of h){const P=M.x+i/2;e.moveTo(P,y),e.lineTo(P,s)}e.stroke();const w=E.y+314,b=E.y+340;e.strokeStyle="rgba(155, 135, 245, 0.62)",e.lineWidth=1.2,e.beginPath();for(const M of[1,2,3]){const P=h[M].x+i/2-12;e.moveTo(P,s+r),e.lineTo(P,w)}e.moveTo(l.x+l.w*.45,w),e.lineTo(h[3].x+i/2-12,w),e.moveTo(l.x+l.w*.45,w),e.lineTo(l.x+l.w*.45,l.y),e.stroke(),e.strokeStyle="rgba(157, 154, 181, 0.42)",e.lineWidth=1.1,e.setLineDash([4,3]),e.beginPath();for(const M of[0,1,2]){const P=h[M].x+i/2+14;e.moveTo(P,s+r),e.lineTo(P,b)}e.moveTo(h[0].x+i/2+14,b),e.lineTo(f.x+f.w*.55,b),e.moveTo(f.x+f.w*.55,b),e.lineTo(f.x+f.w*.55,f.y),e.stroke(),e.setLineDash([]),e.strokeStyle="rgba(196, 181, 253, 0.4)",e.lineWidth=1.1,e.beginPath(),e.moveTo(l.x+l.w,l.y+l.h/2),e.lineTo(f.x,f.y+f.h/2),e.stroke(),t(n.x,n.y,n.w,n.h,"TRAEFIK","REVERSE PROXY · TLS",!0),o(v,m);for(const M of h)t(M.x,s,i,r,M.title,M.sub,M.accent),o(M.x+i/2,s);t(l.x,l.y,l.w,l.h,"RABBITMQ","AMQP EVENT BROKER",!0),t(f.x,f.y,f.w,f.h,"POSTGRES","RELATIONAL STORE",!1),o(l.x+l.w*.45,l.y),o(f.x+f.w*.55,f.y),e.font=`500 10px ${dt}`,e.fillStyle=Y.softVioletGlow,e.fillText("HTTP/2 ROUTE",v+10,E.y+132),e.fillStyle=Y.silverLavender,e.fillText("QUEUE",l.x+12,w-7),e.fillText("SQL",f.x+f.w-40,b-7),e.restore()}function cd(e){e.save(),e.beginPath(),e.rect(E.x+1,E.y+1,E.w-2,E.h-2),e.clip();const t=E.x+24,o=E.y+44,n=E.w-48,s=166;e.font=`500 11px ${dt}`,e.fillStyle=Y.silverLavender,e.fillText("CARDIAC TELEMETRY // ECG + SPO2",t,E.y+28),e.textAlign="right",e.fillStyle=Y.softVioletGlow,e.fillText("HR 78 BPM · LOS 4.2D",t+n,E.y+28),e.textAlign="left",e.fillStyle="rgba(11, 11, 23, 0.72)",e.fillRect(t,o,n,s),e.strokeStyle="rgba(157, 154, 181, 0.22)",e.lineWidth=1,e.strokeRect(t+.5,o+.5,n-1,s-1),e.strokeStyle=Y.gridLine;for(let f=t+36;f<t+n;f+=36)e.beginPath(),e.moveTo(f+.5,o),e.lineTo(f+.5,o+s),e.stroke();for(let f=o+33;f<o+s;f+=33)e.beginPath(),e.moveTo(t,f+.5),e.lineTo(t+n,f+.5),e.stroke();const i=o+72;e.beginPath();const r=260;for(let f=0;f<=r;f++){const y=f/r,v=t+8+y*(n-16),m=y*4.4%1;let w=0;if(m>.12&&m<.22)w=-8*Math.sin((m-.12)/.1*Math.PI);else if(m>=.27&&m<.31)w=10*((m-.27)/.04);else if(m>=.31&&m<.35){const M=(m-.31)/.04;w=10-62*(M<.5?M*2:(1-M)*2)}else if(m>=.35&&m<.4){const M=(m-.35)/.05;w=16*Math.sin(M*Math.PI)}else m>=.5&&m<.68&&(w=-14*Math.sin((m-.5)/.18*Math.PI));const b=i+w;f===0?e.moveTo(v,b):e.lineTo(v,b)}e.strokeStyle="rgba(155, 135, 245, 0.36)",e.lineWidth=4,e.stroke(),e.strokeStyle=Y.coolMistPearl,e.lineWidth=1.6,e.stroke();const a=o+132;e.beginPath();for(let f=0;f<=r;f++){const y=f/r,v=t+8+y*(n-16),m=(y*4.4+.85)%1,w=(m-.24)/.11,b=(m-.48)/.14,M=Math.exp(-(w*w))*20+Math.exp(-(b*b))*8,P=a-M;f===0?e.moveTo(v,P):e.lineTo(v,P)}e.strokeStyle=Y.electricIris,e.lineWidth=1.35,e.stroke();const c=E.y+236;e.strokeStyle=Y.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(t,c),e.lineTo(t+n,c),e.stroke(),e.font=`500 11px ${dt}`,e.fillStyle=Y.silverLavender,e.fillText("LIME FEATURE ATTRIBUTION // XGBOOST",t,c+26);const h=E.x+336,d=148,u=c+56,p=34;e.strokeStyle="rgba(196, 181, 253, 0.35)",e.beginPath(),e.moveTo(h+.5,c+40),e.lineTo(h+.5,u+p*5+22),e.stroke(),e.font=`500 10px ${dt}`,e.fillStyle="rgba(157, 154, 181, 0.72)",e.textAlign="center",e.fillText("0.00",h,u+p*5+36),e.fillText("-0.5",h-d*.5,u+p*5+36),e.fillText("+0.5",h+d*.5,u+p*5+36),e.textAlign="left",[{label:"SOFA SCORE >= 7",weight:.68},{label:"LACTATE MAX",weight:.49},{label:"AGE / ADMIT TYPE",weight:.34},{label:"CREATININE MEAN",weight:.22},{label:"GCS SCORE >= 13",weight:-.36},{label:"SPO2 STABILITY",weight:-.24}].forEach((f,y)=>{const v=u+y*p;e.strokeStyle="rgba(157, 154, 181, 0.09)",e.beginPath(),e.moveTo(t,v+7),e.lineTo(t+n,v+7),e.stroke(),e.font=`500 11px ${dt}`,e.fillStyle=Y.coolMistPearl,e.textAlign="left",e.fillText(f.label,t,v+11);const m=Math.abs(f.weight)*d,w=12,b=f.weight>=0?h:h-m;e.fillStyle=f.weight>=0?"rgba(155, 135, 245, 0.28)":"rgba(110, 86, 207, 0.24)",e.fillRect(b,v+1,m,w),e.strokeStyle=f.weight>=0?Y.softVioletGlow:Y.smokedAmethyst,e.lineWidth=1.2,e.strokeRect(b+.5,v+1.5,m-1,w-1);const M=`${f.weight>=0?"+":""}${f.weight.toFixed(2)}`;e.font=`500 11px ${dt}`,e.fillStyle=f.weight>=0?Y.softVioletGlow:Y.silverLavender,f.weight>=0?(e.textAlign="left",e.fillText(M,b+m+8,v+11)):(e.textAlign="right",e.fillText(M,b-8,v+11))}),e.restore()}function oi(e,t,o){if(e.children!==null){for(const a of e.children)if(t.x>=a.x&&t.x<=a.x+a.w&&t.y>=a.y&&t.y<=a.y+a.h){oi(a,t,o);return}return}if(e.point===null||e.depth>=o){e.point=t;return}const n=e.w/2,s=e.h/2,i=e.depth+1;e.children=[{x:e.x,y:e.y,w:n,h:s,depth:i,point:null,children:null},{x:e.x+n,y:e.y,w:n,h:s,depth:i,point:null,children:null},{x:e.x,y:e.y+s,w:n,h:s,depth:i,point:null,children:null},{x:e.x+n,y:e.y+s,w:n,h:s,depth:i,point:null,children:null}];const r=e.point;e.point=null,oi(e,r,o),oi(e,t,o)}function ud(e){e.save(),e.beginPath(),e.rect(E.x+1,E.y+1,E.w-2,E.h-2),e.clip(),e.font=`500 11px ${dt}`,e.fillStyle=Y.silverLavender,e.fillText("POINT QUADTREE SPATIAL PARTITION",E.x+24,E.y+28),e.textAlign="right",e.fillStyle=Y.softVioletGlow,e.fillText("MAX DEPTH 5 · K-NEAREST",E.x+E.w-24,E.y+28),e.textAlign="left";const t=420,o=E.x+(E.w-t)/2,n=E.y+48;e.fillStyle="rgba(11, 11, 23, 0.78)",e.fillRect(o,n,t,t),e.strokeStyle="rgba(196, 181, 253, 0.42)",e.lineWidth=1.2,e.strokeRect(o+.5,n+.5,t-1,t-1);const s=[[.14,.18],[.24,.32],[.39,.21],[.72,.16],[.85,.28],[.64,.34],[.17,.61],[.31,.74],[.19,.84],[.81,.79],[.69,.86],[.88,.62],[.44,.43],[.49,.51],[.54,.47],[.58,.55],[.47,.61],[.61,.46],[.52,.64],[.38,.53],[.66,.59],[.42,.57]],i={x:o,y:n,w:t,h:t,depth:0,point:null,children:null},r=s.map(([l,f])=>({x:o+l*t,y:n+f*t}));for(const l of r)oi(i,l,5);const a=l=>{if(!l.children)return;const f=l.x+l.w/2,y=l.y+l.h/2,v=Math.max(.14,.48-l.depth*.08);e.strokeStyle=`rgba(196, 181, 253, ${v.toFixed(2)})`,e.lineWidth=l.depth===0?1.2:1,e.beginPath(),e.moveTo(f,l.y),e.lineTo(f,l.y+l.h),e.moveTo(l.x,y),e.lineTo(l.x+l.w,y),e.stroke();for(const m of l.children)a(m)};a(i);const c=o+.51*t,h=n+.53*t,d=.175*t,u=e.createRadialGradient(c,h,6,c,h,d);u.addColorStop(0,"rgba(155, 135, 245, 0.22)"),u.addColorStop(1,"rgba(110, 86, 207, 0.05)"),e.fillStyle=u,e.beginPath(),e.arc(c,h,d,0,Math.PI*2),e.fill(),e.strokeStyle=Y.softVioletGlow,e.lineWidth=1.4,e.setLineDash([5,4]),e.beginPath(),e.arc(c,h,d,0,Math.PI*2),e.stroke(),e.setLineDash([]);let p=0;for(const l of r)Math.hypot(l.x-c,l.y-h)<=d?(p++,e.strokeStyle="rgba(236, 234, 244, 0.35)",e.lineWidth=1,e.beginPath(),e.moveTo(c,h),e.lineTo(l.x,l.y),e.stroke(),e.strokeStyle=Y.electricIris,e.lineWidth=1.3,e.beginPath(),e.arc(l.x,l.y,6,0,Math.PI*2),e.stroke(),e.fillStyle=Y.coolMistPearl,e.beginPath(),e.arc(l.x,l.y,3,0,Math.PI*2),e.fill()):(e.fillStyle="rgba(157, 154, 181, 0.68)",e.beginPath(),e.arc(l.x,l.y,3,0,Math.PI*2),e.fill());e.strokeStyle=Y.coolMistPearl,e.lineWidth=1.5,e.beginPath(),e.moveTo(c-7,h),e.lineTo(c+7,h),e.moveTo(c,h-7),e.lineTo(c,h+7),e.stroke(),e.font=`500 11px ${dt}`,e.fillStyle=Y.softVioletGlow,e.fillText(`QUERY R = 1.5 KM · MATCHED: ${p} DRIVERS`,o,n+t+28),e.restore()}function dd(e){e.save(),e.beginPath(),e.rect(E.x+1,E.y+1,E.w-2,E.h-2),e.clip(),e.font=`500 11px ${dt}`,e.fillStyle=Y.silverLavender,e.fillText("64-BIT SIMD MMX DATAPATH // 4×16-BIT LANES",E.x+22,E.y+28);const t=4,o=104,n=18,s=t*o+(t-1)*n,i=E.x+(E.w-s)/2,r=E.y+48,a=34;e.fillStyle="rgba(14, 15, 31, 0.9)",e.fillRect(i,r,s,a),e.strokeStyle="rgba(196, 181, 253, 0.45)",e.lineWidth=1.2,e.strokeRect(i+.5,r+.5,s-1,a-1);const c=E.y+102;e.fillRect(i,c,s,a),e.strokeRect(i+.5,c+.5,s-1,a-1);const h=["[63:48]","[47:32]","[31:16]","[15:00]"],d=E.y+172,u=44,p=E.y+248;e.fillStyle="rgba(24, 20, 44, 0.94)",e.fillRect(i,p,s,a),e.strokeStyle=Y.electricIris,e.lineWidth=1.4,e.strokeRect(i+.5,p+.5,s-1,a-1);for(let C=0;C<t;C++){const I=i+C*(o+n),x=I+o/2;if(C>0){const F=I-n/2;e.strokeStyle="rgba(157, 154, 181, 0.28)",e.lineWidth=1,e.beginPath(),e.moveTo(F,r),e.lineTo(F,r+a),e.moveTo(F,c),e.lineTo(F,c+a),e.moveTo(F,p),e.lineTo(F,p+a),e.stroke()}e.font=`500 10px ${dt}`,e.fillStyle=Y.coolMistPearl,e.textAlign="center",e.fillText(`A${3-C} ${h[C]}`,x,r+21),e.fillText(`B${3-C} ${h[C]}`,x,c+21),e.fillStyle=Y.softVioletGlow,e.fillText(`OUT${3-C}`,x,p+21),e.strokeStyle="rgba(196, 181, 253, 0.42)",e.lineWidth=1.1,e.beginPath(),e.moveTo(x-18,r+a),e.lineTo(x-18,d),e.moveTo(x+18,c+a),e.lineTo(x+18,d),e.moveTo(x,d+u),e.lineTo(x,p),e.stroke(),e.fillStyle="rgba(14, 15, 31, 0.96)",e.beginPath(),e.moveTo(I+4,d),e.lineTo(I+o-4,d),e.lineTo(I+o-14,d+u),e.lineTo(I+14,d+u),e.closePath(),e.fill(),e.strokeStyle=Y.electricIris,e.lineWidth=1.3,e.stroke(),e.font=`600 11px ${dt}`,e.fillStyle=Y.coolMistPearl,e.fillText(`ALU ${3-C}`,x,d+20),e.font=`500 9px ${dt}`,e.fillStyle=Y.silverLavender,e.fillText("PADDW",x,d+34)}e.textAlign="left";const l=E.y+312;e.strokeStyle=Y.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(E.x+22,l),e.lineTo(E.x+E.w-22,l),e.stroke(),e.font=`500 11px ${dt}`,e.fillStyle=Y.silverLavender,e.fillText("SYNCHRONOUS TIMING TRACE // 100 MHZ",E.x+22,l+24);const f=E.x+22,y=E.x+114,v=E.w-138,m=6,w=v/m;e.strokeStyle="rgba(157, 154, 181, 0.16)",e.setLineDash([3,3]);for(let C=0;C<=m;C++){const I=y+C*w;e.beginPath(),e.moveTo(I,l+40),e.lineTo(I,l+190),e.stroke()}e.setLineDash([]);const b=l+58;e.font=`500 11px ${dt}`,e.fillStyle=Y.silverLavender,e.fillText("CLK",f,b+4),e.strokeStyle=Y.silverLavender,e.lineWidth=1.2,e.beginPath();for(let C=0;C<m;C++){const I=y+C*w,x=I+w*.5,F=I+w;C===0&&e.moveTo(I,b+10),e.lineTo(I,b-10),e.lineTo(x,b-10),e.lineTo(x,b+10),e.lineTo(F,b+10)}e.stroke();const M=l+100;e.fillStyle=Y.softVioletGlow,e.fillText("SIMD_EN",f,M+4),e.strokeStyle=Y.electricIris,e.lineWidth=1.4,e.beginPath(),e.moveTo(y,M+10),e.lineTo(y+w,M+10),e.lineTo(y+w,M-10),e.lineTo(y+w*5,M-10),e.lineTo(y+w*5,M+10),e.lineTo(y+v,M+10),e.stroke();const P=l+142;e.fillStyle=Y.silverLavender,e.fillText("VALID",f,P+4),e.strokeStyle=Y.softVioletGlow,e.lineWidth=1.3,e.beginPath(),e.moveTo(y,P+10),e.lineTo(y+w*2,P+10),e.lineTo(y+w*2,P-10),e.lineTo(y+w*5.4,P-10),e.lineTo(y+w*5.4,P+10),e.lineTo(y+v,P+10),e.stroke();const A=l+182;e.fillStyle=Y.coolMistPearl,e.fillText("DATA64",f,A+4);const T=["IDLE","0x4A10","0x8F2C","0xC4B5","0xECEA","SYNC"];e.strokeStyle=Y.coolMistPearl,e.lineWidth=1.25;for(let C=0;C<m;C++){const I=y+C*w,x=I+w,F=5;e.beginPath(),e.moveTo(I,A),e.lineTo(I+F,A-11),e.lineTo(x-F,A-11),e.lineTo(x,A),e.lineTo(x-F,A+11),e.lineTo(I+F,A+11),e.closePath(),e.fillStyle=C>=1&&C<=4?"rgba(155, 135, 245, 0.14)":"rgba(14, 15, 31, 0.6)",e.fill(),e.stroke(),e.font=`500 9px ${dt}`,e.fillStyle=Y.coolMistPearl,e.textAlign="center",e.fillText(T[C],(I+x)/2,A+3)}e.textAlign="left",e.restore()}function pd(e){e.save(),e.beginPath(),e.rect(E.x+1,E.y+1,E.w-2,E.h-2),e.clip(),e.font=`500 11px ${dt}`,e.fillStyle=Y.silverLavender,e.fillText("PERSPECTIVE TRACK SPLINE // OPENGL 3D",E.x+22,E.y+28);const t=E.y+56,o=E.x+E.w*.5,n=E.y+286;e.strokeStyle="rgba(157, 154, 181, 0.14)",e.lineWidth=1;for(let b=-6;b<=6;b++)e.beginPath(),e.moveTo(o+b*24,t),e.lineTo(o+b*84,n),e.stroke();for(let b=0;b<=6;b++){const M=Math.pow(b/6,1.7),P=t+M*(n-t);e.beginPath(),e.moveTo(E.x+20,P),e.lineTo(E.x+E.w-20,P),e.stroke()}const s=120,i=[],r=[],a=[];for(let b=0;b<=s;b++){const M=b/s*Math.PI*2,P=1+.24*Math.cos(M*2)-.16*Math.sin(M*3)+.1*Math.cos(M*4+.6),A=Math.cos(M)*P*185,T=Math.sin(M)*P*145,C=Math.sin(M*2+.5)*18,I=.01,x=1+.24*Math.cos((M+I)*2)-.16*Math.sin((M+I)*3)+.1*Math.cos((M+I)*4+.6),F=Math.cos(M+I)*x*185-A,L=Math.sin(M+I)*x*145-T,$=Math.hypot(F,L)||1,O=-L/$,j=F/$,ee=(G,D,g)=>{const R=D*.54-g*.84,te=390/(D*.84+g*.54+460);return[o+G*te,E.y+178+R*te*.85]},q=17;a.push(ee(A,C,T)),i.push(ee(A-O*q,C,T-j*q)),r.push(ee(A+O*q,C,T+j*q))}e.strokeStyle="rgba(110, 86, 207, 0.55)",e.lineWidth=1;for(let b=0;b<s;b+=3)e.beginPath(),e.moveTo(i[b][0],i[b][1]),e.lineTo(r[b][0],r[b][1]),e.stroke();const c=(b,M,P,A=!1)=>{e.beginPath(),e.moveTo(b[0][0],b[0][1]);for(let T=1;T<b.length;T++)e.lineTo(b[T][0],b[T][1]);e.strokeStyle=M,e.lineWidth=P,A&&e.setLineDash([4,4]),e.stroke(),e.setLineDash([])};c(r,Y.coolMistPearl,1.5),c(i,Y.electricIris,1.3),c(a,"rgba(196, 181, 253, 0.45)",1,!0);const h=a[18];e.fillStyle=Y.coolMistPearl,e.beginPath(),e.arc(h[0],h[1],3.5,0,Math.PI*2),e.fill(),e.font=`500 10px ${dt}`,e.fillStyle=Y.softVioletGlow,e.fillText("T1 APEX",h[0]+8,h[1]-6);const d=E.y+306;e.strokeStyle=Y.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(E.x+22,d),e.lineTo(E.x+E.w-22,d),e.stroke(),e.font=`500 11px ${dt}`,e.fillStyle=Y.silverLavender,e.fillText("AERODYNAMIC SILHOUETTE PROJECTION GRID",E.x+22,d+24);const u=E.x+30,p=d+38,l=E.w-60,f=152;e.fillStyle="rgba(11, 11, 23, 0.72)",e.fillRect(u,p,l,f),e.strokeStyle="rgba(157, 154, 181, 0.2)",e.strokeRect(u+.5,p+.5,l-1,f-1),e.strokeStyle=Y.gridLine;for(let b=u+32;b<u+l;b+=32)e.beginPath(),e.moveTo(b+.5,p),e.lineTo(b+.5,p+f),e.stroke();for(let b=p+25;b<p+f;b+=25)e.beginPath(),e.moveTo(u,b+.5),e.lineTo(u+l,b+.5),e.stroke();const y=p+118,v=u+66;e.strokeStyle=Y.coolMistPearl,e.lineWidth=1.6,e.beginPath(),e.moveTo(v+10,y-6),e.lineTo(v+72,y-14),e.lineTo(v+148,y-28),e.lineTo(v+178,y-46),e.lineTo(v+216,y-48),e.lineTo(v+306,y-28),e.lineTo(v+332,y-52),e.lineTo(v+354,y-52),e.lineTo(v+346,y-10),e.lineTo(v+10,y-6),e.stroke();const m=[{cx:v+78,cy:y-18,r:22},{cx:v+294,cy:y-20,r:24}];for(const b of m)e.fillStyle="rgba(11, 11, 23, 0.9)",e.beginPath(),e.arc(b.cx,b.cy,b.r,0,Math.PI*2),e.fill(),e.strokeStyle=Y.softVioletGlow,e.lineWidth=1.4,e.stroke(),e.strokeStyle="rgba(157, 154, 181, 0.45)",e.lineWidth=1,e.beginPath(),e.arc(b.cx,b.cy,b.r*.48,0,Math.PI*2),e.stroke();[0,14,28].forEach((b,M)=>{const P=y-34-b;e.strokeStyle=M===0?Y.electricIris:"rgba(196, 181, 253, 0.42)",e.lineWidth=M===0?1.3:1,e.beginPath(),e.moveTo(u+14,P+18),e.bezierCurveTo(v+84,P+12,v+178,P-26+b*.25,u+l-14,P-14),e.stroke()}),e.restore()}const hd=[{id:"oct-3d-drusen",index:"01",title:"OCT 3D DRUSEN",subtitle:"RESUNET · DINOV3 · RPE",metaLeft:"3D VOLUMETRIC SEGMENTATION",metaRight:"MACULAR OCT · RPE LAYER",drawDiagram:ad},{id:"energy-management-system",index:"02",title:"ENERGY SYSTEM",subtitle:"FASTAPI · RABBITMQ · PHI-3",metaLeft:"DISTRIBUTED MICROSERVICES",metaRight:"TRAEFIK · AMQP · POSTGRES",drawDiagram:ld},{id:"icu-los-predictor",index:"03",title:"ICU PREDICTOR",subtitle:"MIMIC-III · XGBOOST · LIME",metaLeft:"CLINICAL LOS REGRESSION",metaRight:"MIMIC-III · LIME XAI",drawDiagram:cd},{id:"ride-sharing-app",index:"04",title:"RIDE SHARING",subtitle:"QUADTREE · SPRING · VAADIN",metaLeft:"SPATIAL PROXIMITY INDEX",metaRight:"SPRING BOOT · VAADIN UI",drawDiagram:ud},{id:"fpga-mmx-embedded",index:"05",title:"SILICON & EMBEDDED",subtitle:"VHDL MMX · MIPS · C++",metaLeft:"64-BIT SIMD VHDL CORE",metaRight:"FPGA · MIPS · C++",drawDiagram:dd},{id:"tropical-grandprix",index:"06",title:"GRAND PRIX 3D",subtitle:"C++ · OPENGL · BLENDER",metaLeft:"REAL-TIME 3D RENDERER",metaRight:"C++ · OPENGL · SHADERS",drawDiagram:pd}],Ba=512/Ft;function fd(e){if(e.resolutionScale!==void 0&&Number.isFinite(e.resolutionScale))return Math.max(.5,Math.min(1,e.resolutionScale));if(e.isMobile!==void 0)return e.isMobile?Ba:1;if(typeof window<"u"){const t=window.innerWidth<768,o=typeof navigator<"u"&&navigator.maxTouchPoints>0&&(window.devicePixelRatio||1)<=1.5;if(t||o)return Ba}return 1}function md(e=4){return Number.isFinite(e)?Math.max(1,Math.min(4,Math.floor(e))):4}function gd(e,t={}){const o=fd(t),n=md(t.maxAnisotropy),s=document.createElement("canvas");s.width=Math.round(Ft*o),s.height=Math.round(eo*o);const i=s.getContext("2d");if(!i)throw new Error(`Unable to acquire 2D context for gallery plate "${e.id}"`);o!==1&&i.scale(o,o),id(i,e),e.drawDiagram(i);const r=new Ka(s);r.colorSpace=fi,r.anisotropy=n,r.minFilter=or,r.magFilter=nr,r.needsUpdate=!0;const a=r.dispose.bind(r);return r.dispose=()=>{a(),s.width=0,s.height=0},r}function vd(e={}){const t={};for(const o of hd)t[o.id]=gd(o,e);return t}function yd(e=4){return Number.isFinite(e)?Math.max(1,Math.min(4,Math.floor(e))):4}function Fl(e){let t=e>>>0;return()=>{t=t+1831565813|0;let o=Math.imul(t^t>>>15,1|t);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}function bd(e,t){const o=document.createElement("canvas");o.width=e,o.height=t;const n=o.getContext("2d");if(!n)throw new Error("Unable to acquire 2D canvas context for procedural PBR texture");return{canvas:o,ctx:n}}function wi(e,t,o,{wrapS:n,wrapT:s,anisotropy:i=4,colorSpace:r=vs}){const a=new ac(e,t,o,lc,cc);return a.wrapS=n,a.wrapT=s,a.anisotropy=i,a.colorSpace=r,a.minFilter=or,a.magFilter=nr,a.generateMipmaps=!0,a.flipY=!1,a.unpackAlignment=4,a.needsUpdate=!0,a}function wd(e,{wrapS:t,wrapT:o,anisotropy:n=4,colorSpace:s=vs}){const i=new Ka(e);i.wrapS=t,i.wrapT=o,i.anisotropy=n,i.colorSpace=s,i.minFilter=or,i.magFilter=nr,i.generateMipmaps=!0,i.needsUpdate=!0;const r=i.dispose.bind(i);return i.dispose=()=>{r(),e.width=0,e.height=0},i}function Ro(e){return e<=0?0:e>=255?255:e|0}function Ao(e,t,o){const n=Math.max(0,Math.min(1,(o-e)/(t-e)));return n*n*(3-2*n)}function Na(e,t,o,n){const s=t-1,i=o*2+1;let r=new Float32Array(e),a=new Float32Array(t);for(let c=0;c<n;c++){for(let d=0;d<t;d++){let u=0;for(let p=-o;p<=o;p++)u+=r[d+p&s];a[d]=u/i}const h=r;r=a,a=h}return r}function Md(e){const t=Fl(5351169),o=e-1,n=6,s=new Float32Array(n*e),i=new Float32Array(e);for(let p=0;p<n;p++){for(let w=0;w<e;w++)i[w]=t()*2-1;const l=Na(i,e,9,3),f=p*e,y=t()*Math.PI*2,v=t()*Math.PI*2,m=t()*Math.PI*2;for(let w=0;w<e;w++){const b=2*Math.PI*w/e,M=.45*Math.sin(b*1+y)+.32*Math.sin(b*2+v)+.23*Math.sin(b*4+m);s[f+w]=l[w]*1.15+M*.45}}const r=new Float32Array(e);for(let p=0;p<e;p++)r[p]=t()*2-1;const a=Na(r,e,4,3),c=new Float32Array(e),h=[{freq:3,amp:.34,phase:.4},{freq:7,amp:.24,phase:1.9},{freq:13,amp:.16,phase:3.1},{freq:21,amp:.11,phase:.8},{freq:31,amp:.07,phase:2.5}];for(let p=0;p<e;p++){const l=2*Math.PI*p/e;let f=0;for(const y of h)f+=y.amp*Math.sin(l*y.freq+y.phase);c[p]=f*.72+a[p]*.85}const d=new Int32Array(n);for(let p=0;p<n;p++)d[p]=(t()*e|0)&o;const u=new Float32Array(e*e);for(let p=0;p<e;p++){const l=p*e,f=2*Math.PI*p/e,y=c[p],v=.5+.5*Math.sin(f*2+.3),m=.5+.5*Math.cos(f*3+1.4),w=.5+.5*Math.sin(f*5+2.6),b=.5+.5*Math.cos(f*8+.9),M=.5+.5*Math.sin(f*11+4.1),P=.5+.5*Math.cos(f*15+2.2),A=1/(v+m+w+b+M+P),T=d[0],C=d[1],I=d[2],x=d[3],F=d[4],L=d[5];for(let $=0;$<e;$++){const O=(v*s[0*e+($+T&o)]+m*s[1*e+($+C&o)]+w*s[2*e+($+I&o)]+b*s[3*e+($+x&o)]+M*s[4*e+($+F&o)]+P*s[5*e+($+L&o)])*A;u[l+$]=y*.68+O*.32}}return u}function Sd(e,t,o){const n=new Uint8Array(t*t*4),s=t-1,i=.08,r=.36;for(let a=0;a<t;a++){const c=a*t,h=(a-1&s)*t,d=(a+1&s)*t,u=(t-1-a)*t;for(let p=0;p<t;p++){const l=p-1&s,f=p+1&s,y=(e[c+f]-e[c+l])*i,v=(e[d+p]-e[h+p])*r,m=1/Math.sqrt(y*y+v*v+1),w=-y*m,b=-v*m,M=m,P=(u+p)*4;n[P]=Ro(128+w*127),n[P+1]=Ro(128+b*127),n[P+2]=Ro(128+M*127),n[P+3]=255}}return wi(n,t,t,{wrapS:Rn,wrapT:Rn,anisotropy:o,colorSpace:vs})}function Td(e,t,o){const s=new Uint8Array(262144),i=t-1,r=.28,a=.1;for(let c=0;c<256;c++){const h=c*2&i,d=h+1&i,u=h*t,p=d*t,f=(.5+.5*Math.sin(2*Math.PI*2*c/256+.8)-.5)*.2,y=(255-c)*256;for(let v=0;v<256;v++){const m=v*2&i,w=m+1&i,b=(e[u+m]+e[u+w]+e[p+m]+e[p+w])*.25,M=Math.max(0,Math.min(1,.5+b*.35+f)),P=Ro((r+M*a)*255),A=(y+v)*4;s[A]=P,s[A+1]=P,s[A+2]=P,s[A+3]=255}}return wi(s,256,256,{wrapS:Rn,wrapT:Rn,anisotropy:o,colorSpace:vs})}function Pd(e=512,t=4){const{canvas:o,ctx:n}=bd(e,e),s=Fl(12667905);n.fillStyle="rgb(18, 18, 18)",n.fillRect(0,0,e,e),n.strokeStyle="rgb(28, 28, 28)",n.lineWidth=1,n.beginPath();for(let u=0;u<e;u+=32)n.moveTo(u+.5,0),n.lineTo(u+.5,e),n.moveTo(0,u+.5),n.lineTo(e,u+.5);n.stroke();const i=(u,p,l,f,y)=>{for(let v=-e;v<=e;v+=e)if(!(f+v<0||p+v>e))for(let m=-e;m<=e;m+=e)l+m<0||u+m>e||y(m,v)},r=[{x:24,y:24,w:120,h:96,c:16},{x:296,y:40,w:168,h:112,c:20},{x:56,y:280,w:156,h:140,c:18},{x:320,y:312,w:144,h:132,c:16}];n.fillStyle="rgb(38, 38, 38)",n.strokeStyle="rgb(58, 58, 58)",n.lineWidth=1.25;for(const u of r)n.beginPath(),n.moveTo(u.x+u.c,u.y),n.lineTo(u.x+u.w,u.y),n.lineTo(u.x+u.w,u.y+u.h-u.c),n.lineTo(u.x+u.w-u.c,u.y+u.h),n.lineTo(u.x,u.y+u.h),n.lineTo(u.x,u.y+u.c),n.closePath(),n.fill(),n.stroke();const a=(u,p,l,f,y)=>{n.strokeStyle=`rgb(${y}, ${y}, ${y})`,n.lineWidth=f,n.lineJoin="miter",n.lineCap="square";let v=1/0,m=1/0,w=-1/0,b=-1/0;for(let A=0;A<u.length;A++){const[T,C]=u[A];T<v&&(v=T),C<m&&(m=C),T>w&&(w=T),C>b&&(b=C)}const M=(p-1)*l/2,P=(A,T)=>{i(A-4,T-4,A+4,T+4,(C,I)=>{n.fillStyle="rgb(208, 208, 208)",n.beginPath(),n.arc(A+C,T+I,3.6,0,Math.PI*2),n.fill(),n.fillStyle="rgb(10, 10, 10)",n.beginPath(),n.arc(A+C,T+I,1.5,0,Math.PI*2),n.fill()})};for(let A=0;A<p;A++){const T=A*l-M,C=f;i(v+T-C,m+T-C,w+T+C,b+T+C,($,O)=>{n.beginPath();for(let j=0;j<u.length;j++){const[ee,q]=u[j],G=ee+T+$,D=q+T+O;j===0?n.moveTo(G,D):n.lineTo(G,D)}n.stroke()});const[I,x]=u[0],[F,L]=u[u.length-1];P(I+T,x+T),P(F+T,L+T)}};a([[48,80],[160,80],[208,128],[208,240],[256,288],[384,288]],5,6,2.1,180),a([[80,448],[80,336],[128,288],[128,192],[176,144],[304,144]],4,5.5,1.8,158),a([[368,48],[368,144],[416,192],[416,368],[368,416],[240,416]],4,5.5,1.75,165),a([[16,208],[96,208],[128,240],[128,256],[288,256],[336,208],[480,208]],3,5,1.5,140),a([[240,-32],[240,48],[272,80],[272,176]],3,5,1.4,136),a([[-32,384],[48,384],[80,352],[192,352],[224,384],[224,480]],3,5,1.4,136);const c=(u,p,l,f)=>{n.fillStyle="rgb(44, 44, 44)",n.fillRect(u-l,p-l,l*2,l*2),n.strokeStyle="rgb(96, 96, 96)",n.lineWidth=1.25,n.strokeRect(u-l,p-l,l*2,l*2);const y=l*.48;n.fillStyle="rgb(165, 165, 165)",n.fillRect(u-y,p-y,y*2,y*2),n.fillStyle="rgb(218, 218, 218)";const v=l*1.44,m=v/Math.max(1,f-1);for(let w=0;w<f;w++){const b=-v/2+w*m;n.fillRect(u+b-2.2,p-l-6,4.4,8),n.fillRect(u+b-2.2,p+l-2,4.4,8),n.fillRect(u-l-6,p+b-2.2,8,4.4),n.fillRect(u+l-2,p+b-2.2,8,4.4)}};c(104,80,26,6),c(384,384,30,7);const h=336,d=96;n.strokeStyle="rgb(74, 74, 74)",n.lineWidth=1,n.strokeRect(h-10,d-10,84,84);for(let u=0;u<6;u++)for(let p=0;p<6;p++){const l=h+p*12.5,f=d+u*12.5;n.fillStyle=(p+u)%3===0?"rgb(212, 212, 212)":"rgb(168, 168, 168)",n.beginPath(),n.arc(l,f,2.4,0,Math.PI*2),n.fill()}for(let u=0;u<42;u++){const p=16+(s()*30|0)*16,l=16+(s()*30|0)*16,f=2.8+s()*1.3;n.fillStyle="rgb(192, 192, 192)",n.beginPath(),n.arc(p,l,f,0,Math.PI*2),n.fill(),n.fillStyle="rgb(12, 12, 12)",n.beginPath(),n.arc(p,l,f*.42,0,Math.PI*2),n.fill()}return wd(o,{wrapS:Rn,wrapT:Rn,anisotropy:t,colorSpace:vs})}function xd(e=512,t=256,o=4){const n=new Uint8Array(e*t*4),s=new Float32Array(e),i=new Float32Array(e),r=new Float32Array(e),a=new Float32Array(e),c=new Float32Array(e),h=new Float32Array(e),d=new Float32Array(e),u=new Float32Array(e),p=new Float32Array(e),l=new Float32Array(t),f=new Float32Array(e),y=new Float32Array(e),v=new Float32Array(e),m=new Float32Array(e),w=1/(e-1);for(let g=0;g<e;g++){const K=g*w,ie=K-.5,R=ie*ie;p[g]=Ao(.02,.14,K)*(1-Ao(.86,.98,K)),f[g]=Math.sin(g*.14),y[g]=Math.cos(g*.14),v[g]=Math.cos(g*.08),m[g]=Math.sin(g*.08);const B=12*R,te=16*Math.exp(-R/.011),Q=K-.435,X=K-.515,Se=K-.595,de=15*Math.exp(-(Q*Q)/.0011),Ne=21*Math.exp(-(X*X)/.0015),xe=11*Math.exp(-(Se*Se)/9e-4),V=de+Ne+xe,U=1.8*Math.sin(K*Math.PI*7+.4)+1.1*Math.sin(K*Math.PI*15+1.3),ce=68+B+te+U*.55;s[g]=ce,i[g]=ce+18*(1-.68*Math.exp(-R/.009)),r[g]=i[g]+15*(1-.45*Math.exp(-R/.012)),a[g]=r[g]+14-V*.12;const ve=168+B*.75+U*.35;d[g]=ve,h[g]=ve-2.5-V,c[g]=h[g]-11.5,u[g]=V>1.5?Math.min(1,V/16):0}for(let g=0;g<t;g++)l[g]=Ao(14,52,g)*(1-Ao(t-54,t-10,g));const b=1/(4.8*4.8),M=11*(4.8*4.8),P=1/(6.2*6.2),A=11*(6.2*6.2),T=1/(4.5*4.5),C=11*(4.5*4.5),I=1/(3.8*3.8),x=11*(3.8*3.8),F=1/(2.6*2.6),L=11*(2.6*2.6),$=1/(3.6*3.6),O=11*(3.6*3.6),j=1/4,ee=44,q=1/24;let G=2654435769;const D=()=>(G^=G<<13,G^=G>>>17,G^=G<<5,(G>>>0&65535)/65535);for(let g=0;g<t;g++){const K=l[g],ie=Math.sin(g*.19),R=Math.cos(g*.19),B=Math.cos(g*.11),te=Math.sin(g*.11),Q=(t-1-g)*e;for(let X=0;X<e;X++){const Se=K*p[X],de=(Q+X)*4;if(Se<=.002){n[de]=14,n[de+1]=15,n[de+2]=31,n[de+3]=0;continue}const Ne=s[X],xe=i[X],V=r[X],U=a[X],ce=c[X],ve=h[X],ke=d[X],S=(g-Ne)*(g-Ne),Qe=(g-xe)*(g-xe),N=(g-V)*(g-V),ye=(g-U)*(g-U),Me=(g-ce)*(g-ce),H=(g-ve)*(g-ve),Ue=(g-ke)*(g-ke),Ye=S<M?Math.exp(-S*b):0,Te=Qe<A?Math.exp(-Qe*P):0,Le=N<C?Math.exp(-N*T):0,Ie=ye<x?Math.exp(-ye*I):0,ae=Me<L?Math.exp(-Me*F):0,be=H<O?Math.exp(-H*$):0,Oe=Ue<ee?Math.exp(-Ue*j):0,Re=u[X],he=Re>0&&g>ve&&g<ke?Ao(ve,ve+3,g)*(1-Ao(ke-2.5,ke,g))*Re:0,Ae=g>Ne-4&&g<ve+4?Ao(Ne-4,Ne+6,g)*(1-Ao(ce-2,ve+4,g)):0;let je=0;if(g>ke){const et=Math.exp(-(g-ke)*q),le=f[X]*R+y[X]*ie,me=v[X]*B+m[X]*te,ne=.5+.5*le*me;je=et*(.28+.25*ne)}const He=.8+.4*(D()*.65+D()*.35),ot=Math.min(1,(Ye*.82+ae*.78+be*1.05+Oe*.42)*He),nt=Math.min(1,(Te*.52+Le*.38+Ie*.46+he*.55+Ae*.16)*He),ut=je*He,fe=Math.min(1,nt*.9+ut*.7),Je=Math.min(1,ot*.92),tt=14+fe*141+Je*81,se=15+fe*120+Je*99,ge=31+fe*214+Je*-1,Ce=Math.min(1,ot*.9+nt*.56+ut*.34);n[de]=Ro(tt),n[de+1]=Ro(se),n[de+2]=Ro(ge),n[de+3]=Ro(Ce*Se*255)}}return wi(n,e,t,{wrapS:ai,wrapT:ai,anisotropy:o,colorSpace:fi})}function Cd(e=64){const t=new Uint8Array(e*e*4),o=(e-1)/2,n=1/(e*.48),s=n*n;for(let i=0;i<e;i++){const r=i-o,a=r*r,c=i*e;for(let h=0;h<e;h++){const d=h-o,u=(d*d+a)*s;let p=0;if(u<1){const f=Math.sqrt(u),y=Math.exp(-u*18),v=Math.pow(1-f,2.4)*.65,m=1-Ao(.84,1,f);p=Math.min(1,(y+v)*m)}const l=(c+h)*4;t[l]=255,t[l+1]=255,t[l+2]=255,t[l+3]=Ro(p*255)}}return wi(t,e,e,{wrapS:ai,wrapT:ai,anisotropy:1,colorSpace:fi})}function Ad(e=4){const t=yd(e),o=512,n=Md(o);return{brushedNormal:Sd(n,o,t),brushedRoughness:Td(n,o,t),circuitBump:Pd(512,t),octSlice:xd(512,256,t),particle:Cd(64)}}function Ed(e=4){return Number.isFinite(e)?Math.max(1,Math.min(4,Math.floor(e))):4}function kd(e,t){e.initTexture(t.brushedNormal),e.initTexture(t.brushedRoughness),e.initTexture(t.circuitBump),e.initTexture(t.octSlice),e.initTexture(t.particle);for(const o of Object.values(t.panelTextures))e.initTexture(o)}function Id(e=4,t={}){const o=Ed(e),n=Ad(o),s={maxAnisotropy:o,isMobile:t.isMobile,resolutionScale:t.resolutionScale},i=vd(s),r={...n,panelTextures:i,dispose(){n.brushedNormal.dispose(),n.brushedRoughness.dispose(),n.circuitBump.dispose(),n.octSlice.dispose(),n.particle.dispose();for(const a of Object.values(i))a.dispose()}};return t.renderer&&kd(t.renderer,r),r}const Gs=.76,Us=.91,zs=45,_d=30,gn=.042,qn=[.3,.46,.61,.75,.9,1.01],Ga=[.295,.452,.62,.74,.905],Rd=.024;function Mi(e){return e<0?0:e>1?1:e}function Qn(e,t,o){const n=Mi((o-e)/(t-e));return n*n*(3-2*n)}function tr(e,t,o){const n=Mi((o-e)/(t-e));return n*n*n*(n*(n*6-15)+10)}function Ua(e){let t=0;for(let o=0;o<Ga.length;o++){const n=(e-Ga[o])/Rd;t+=Math.exp(-n*n)}return Mi(t)}function ft(e,t,o){return e+(t-e)*o}function za(e,t,o,n){n.x=ft(e.x,t.x,o),n.y=ft(e.y,t.y,o),n.z=ft(e.z,t.z,o),n.lookX=ft(e.lookX,t.lookX,o),n.lookY=ft(e.lookY,t.lookY,o),n.lookZ=ft(e.lookZ,t.lookZ,o)}function $s(e,t,o,n,s){switch(e){case 0:{const i=tr(.08,.24,t);n?(s.x=0,s.y=ft(.15,.28,i)+Math.sin(o*.45)*.02,s.z=ft(6.4,7.1,i)):(s.x=ft(0,.2,i),s.y=ft(.12,.22,i)+Math.sin(o*.45)*.025,s.z=ft(6.85,7.45,i)),s.lookX=0,s.lookY=n?.08:.04,s.lookZ=0;return}case 1:{const i=Qn(.3,.46,t);s.x=ft(-.6,.5,i),s.y=n?ft(.45,.72,i):ft(-.35,.25,i),s.z=n?ft(6.7,6.3,i):ft(6.2,5.85,i),s.lookX=n?0:-.1,s.lookY=n?-.16:.04,s.lookZ=0;return}case 2:{const i=Qn(.46,.61,t);s.x=0,s.y=.05,s.z=n?ft(8.4,8.1,i):ft(7.25,7.05,i),s.lookX=0,s.lookY=n?.05:0,s.lookZ=0;return}case 3:{const i=Qn(.61,.75,t);s.x=n?ft(.24,-.18,i):0,s.y=n?2.15:2.25,s.z=n?9.5:7.3,s.lookX=n?0:-.58,s.lookY=n?-.42:-.22,s.lookZ=0;return}case 4:{const i=Qn(.75,.9,t),r=Math.sin((1-i)*Math.PI*.5)*.45;s.x=r,s.y=ft(-.12,.22,i),s.z=n?ft(8.4,8.8,i):ft(7.1,7.6,i),s.lookX=0,s.lookY=n?-.3:-.26,s.lookZ=0;return}default:{const i=Qn(.9,1,t);s.x=0,s.y=n?1.55:ft(1.05,.62,i),s.z=n?7.5:ft(6,5.4,i),s.lookX=0,s.lookY=n?-.35:-.02,s.lookZ=0;return}}}function Hs(){return new Promise(e=>{if(typeof document<"u"&&document.hidden){window.setTimeout(e,0);return}window.requestAnimationFrame(()=>e())})}class $a{constructor(t,o={}){we(this,"canvas");we(this,"callbacks");we(this,"scene",new Ja);we(this,"camera",new uc(42,1,.1,80));we(this,"raycaster",new dc);we(this,"pointerNdc",new W);we(this,"hitScratch",[]);we(this,"pointer",{x:0,y:0,smoothX:0,smoothY:0,active:!1});we(this,"renderer",null);we(this,"composer",null);we(this,"renderPass",null);we(this,"bloomPass",null);we(this,"transitionPostPass",null);we(this,"outputPass",null);we(this,"studioRig",null);we(this,"textures",null);we(this,"assemblies",[]);we(this,"sceneAssemblies",[]);we(this,"bridgeAssembly",null);we(this,"capturedIsMobile",null);we(this,"galleryAssembly",null);we(this,"interactiveMeshes",[]);we(this,"progress",0);we(this,"lastAtmosphereProgress",-1);we(this,"elapsedTime",0);we(this,"lastTimestamp",0);we(this,"rafId",0);we(this,"paused",!1);we(this,"disposed",!1);we(this,"initialized",!1);we(this,"renderNeeded",!0);we(this,"isMobile",!1);we(this,"viewportWidth",0);we(this,"viewportHeight",0);we(this,"currentDpr",0);we(this,"canvasRect",null);we(this,"bloomEnabled",!0);we(this,"qualityTier",0);we(this,"currentFps",60);we(this,"frameDeltaRing",new Float64Array(zs));we(this,"frameRingIndex",0);we(this,"frameRingCount",0);we(this,"frameDeltaSum",0);we(this,"hoverRaycastPending",!1);we(this,"pointerHoveredIndex",-1);we(this,"pointerHoveredProjectId",null);we(this,"uiHoveredIndex",-1);we(this,"currentPose",{x:0,y:.12,z:6.85,lookX:0,lookY:.04,lookZ:0});we(this,"blendPoseScratch",{x:0,y:.12,z:6.85,lookX:0,lookY:.04,lookZ:0});we(this,"cameraLookCurrent",new Ge(0,0,0));we(this,"handlePointerLeave",()=>{this.hoverRaycastPending=!1,this.clearPointerHover()});we(this,"handleCanvasClick",t=>{var n,s;if(this.disposed||!this.galleryAssembly||this.progress<Gs||this.progress>Us)return;const o=this.pickGalleryPanelAtClient(t.clientX,t.clientY);o&&((s=(n=this.callbacks).onPanelSelect)==null||s.call(n,o.projectId))});this.canvas=t,this.callbacks=o,this.isMobile=typeof window<"u"&&window.innerWidth<768,this.camera.position.set(0,this.isMobile?.15:.16,this.isMobile?6.4:6),this.camera.lookAt(0,0,0)}static isWebGLAvailable(){try{const t=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(t.getContext("webgl2")||t.getContext("webgl")))}catch{return!1}}async init(){var M,P,A,T,C,I,x,F,L,$;if(this.initialized||this.disposed)return;const t=Math.max(1,this.canvas.clientWidth||window.innerWidth),o=Math.max(1,this.canvas.clientHeight||window.innerHeight);this.isMobile=window.innerWidth<768;const n=this.computeTargetDpr();Ya.enabled=!0;const s=new pc({canvas:this.canvas,antialias:!1,powerPreference:"high-performance",alpha:!1});if(s.outputColorSpace=fi,s.toneMapping=ja,s.toneMappingExposure=1.12,s.setPixelRatio(n),s.setSize(t,o,!1),s.shadowMap.enabled=!0,s.shadowMap.type=hc,this.renderer=s,(P=(M=this.callbacks).onLoadProgress)==null||P.call(M,15,"Renderer"),await Hs(),this.disposed||(this.studioRig=od(s,this.scene),(T=(A=this.callbacks).onLoadProgress)==null||T.call(A,40,"Studio PMREM"),await Hs(),this.disposed)||(this.textures=Id(),(I=(C=this.callbacks).onLoadProgress)==null||I.call(C,65,"Procedural PBR & Gallery Plates"),await Hs(),this.disposed))return;const i=cu(this.textures),r=Mu(this.textures),a=G0(this.textures),c=Fu(this.textures),h=Z0(this.textures),d=tu(this.textures),u=Yu(this.textures);this.galleryAssembly=h,this.interactiveMeshes=h.getInteractiveMeshes(),this.sceneAssemblies=[i,r,a,c,h,d],this.bridgeAssembly=u,this.assemblies=[i,r,a,c,h,d,u];for(let O=0;O<this.assemblies.length;O++)this.scene.add(this.assemblies[O].group);const p=new A0(s),l=new I0(this.scene,this.camera),f=Math.max(1,Math.floor(t*n*.5)),y=Math.max(1,Math.floor(o*n*.5)),v=new Fn(new W(f,y),.24,.42,.88),m=v.setSize.bind(v);v.setSize=(O,j)=>{const ee=Math.max(1,Math.floor(O*.5)),q=Math.max(1,Math.floor(j*.5));v.resolution.set(ee,q),m(ee,q)};const w=Qu(),b=new k0;if(p.addPass(l),p.addPass(v),p.addPass(w),p.addPass(b),this.composer=p,this.renderPass=l,this.bloomPass=v,this.transitionPostPass=w,this.outputPass=b,this.canvas.addEventListener("pointerleave",this.handlePointerLeave),this.canvas.addEventListener("click",this.handleCanvasClick),(F=(x=this.callbacks).onLoadProgress)==null||F.call(x,85,"3D Assemblies"),await Hs(),!this.disposed){this.resize(),u.captureKeyframes(this.sceneAssemblies,this.isMobile),this.capturedIsMobile=this.isMobile,this.prewarmTexturesAndShaders(s),this.updateCamera(this.progress,this.isMobile),this.studioRig.updateAtmosphere(this.scene,this.progress),this.lastAtmosphereProgress=this.progress;for(let O=0;O<this.assemblies.length;O++)this.assemblies[O].update(this.progress,0,this.pointer,this.isMobile);this.renderNeeded=!0,this.renderFrame(),this.initialized=!0,($=(L=this.callbacks).onLoadProgress)==null||$.call(L,100,"Ready"),this.paused||this.startLoop()}}setProgress(t){const o=Mi(Number.isFinite(t)?t:0);o!==this.progress&&(this.progress=o,this.renderNeeded=!0),o<Gs||o>Us?(this.hoverRaycastPending=!1,this.clearPointerHover()):this.pointer.active&&(this.hoverRaycastPending=!0)}setPointer(t,o,n){const s=Number.isFinite(t)?Math.max(-1,Math.min(1,t)):0,i=Number.isFinite(o)?Math.max(-1,Math.min(1,o)):0,r=s!==this.pointer.x||i!==this.pointer.y||n!==this.pointer.active;if(this.pointer.x=s,this.pointer.y=i,this.pointer.active=n,r&&(this.renderNeeded=!0),!n){this.hoverRaycastPending=!1,this.clearPointerHover();return}r&&this.progress>=Gs&&this.progress<=Us&&(this.hoverRaycastPending=!0)}setHoveredPanelFromUI(t){if(this.uiHoveredIndex=t,this.renderNeeded=!0,!this.galleryAssembly)return;const o=t>=0?t:this.pointerHoveredIndex;this.galleryAssembly.setHoveredIndex(o)}resize(){if(this.disposed||!this.renderer)return;const t=Math.max(1,this.canvas.clientWidth||window.innerWidth),o=Math.max(1,this.canvas.clientHeight||window.innerHeight);this.isMobile=window.innerWidth<768;const n=this.computeTargetDpr();this.canvasRect=this.canvas.getBoundingClientRect(),!(t===this.viewportWidth&&o===this.viewportHeight&&n===this.currentDpr)&&(this.viewportWidth=t,this.viewportHeight=o,this.currentDpr=n,this.camera.aspect=t/o,this.camera.fov=this.isMobile?48:42,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(n),this.renderer.setSize(t,o,!1),this.composer&&(this.composer.setPixelRatio(n),this.composer.setSize(t,o)),this.initialized&&this.bridgeAssembly&&this.capturedIsMobile!==this.isMobile&&(this.bridgeAssembly.captureKeyframes(this.sceneAssemblies,this.isMobile),this.capturedIsMobile=this.isMobile),this.renderNeeded=!0)}setPaused(t){if(this.paused=t,t){this.rafId!==0&&(window.cancelAnimationFrame(this.rafId),this.rafId=0);return}this.initialized&&!this.disposed&&this.rafId===0&&(this.lastTimestamp=performance.now(),this.renderNeeded=!0,this.startLoop())}getFPS(){return this.currentFps}dispose(){var t,o,n,s,i,r,a,c;if(!this.disposed){this.disposed=!0,this.rafId!==0&&(window.cancelAnimationFrame(this.rafId),this.rafId=0),this.canvas.removeEventListener("pointerleave",this.handlePointerLeave),this.canvas.removeEventListener("click",this.handleCanvasClick),this.canvas.style.cursor="";for(let h=0;h<this.assemblies.length;h++)this.scene.remove(this.assemblies[h].group),this.assemblies[h].dispose();this.assemblies=[],this.sceneAssemblies=[],this.bridgeAssembly=null,this.capturedIsMobile=null,this.interactiveMeshes=[],this.galleryAssembly=null,(t=this.studioRig)==null||t.dispose(),this.studioRig=null,(o=this.textures)==null||o.dispose(),this.textures=null,(n=this.renderPass)==null||n.dispose(),(s=this.bloomPass)==null||s.dispose(),(i=this.transitionPostPass)==null||i.dispose(),(r=this.outputPass)==null||r.dispose(),(a=this.composer)==null||a.dispose(),this.renderPass=null,this.bloomPass=null,this.transitionPostPass=null,this.outputPass=null,this.composer=null,(c=this.renderer)==null||c.dispose(),this.renderer=null}}computeTargetDpr(){if(this.qualityTier>=2)return 1;const t=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches,o=this.isMobile||t;return Math.min(window.devicePixelRatio||1,o?1.5:2)}prewarmTexturesAndShaders(t){var n;if(this.textures){t.initTexture(this.textures.brushedNormal),t.initTexture(this.textures.brushedRoughness),t.initTexture(this.textures.circuitBump),t.initTexture(this.textures.octSlice),t.initTexture(this.textures.particle);const s=Object.values(this.textures.panelTextures);for(let i=0;i<s.length;i++)t.initTexture(s[i])}const o=[];this.scene.traverse(s=>{o.push({node:s,visible:s.visible}),s.visible=!0}),this.transitionPostPass&&(this.transitionPostPass.enabled=!0);try{this.updateCamera(this.progress,this.isMobile),(n=this.studioRig)==null||n.updateAtmosphere(this.scene,this.progress),t.compile(this.scene,this.camera),this.composer?this.composer.render():t.render(this.scene,this.camera)}finally{this.transitionPostPass&&(this.transitionPostPass.enabled=!1);for(let s=0;s<o.length;s++)o[s].node.visible=o[s].visible}}startLoop(){this.lastTimestamp=performance.now();const t=o=>{if(this.disposed||this.paused){this.rafId=0;return}if(typeof document<"u"&&document.hidden){this.lastTimestamp=o,this.rafId=window.requestAnimationFrame(t);return}const n=Math.max(1,o-this.lastTimestamp);this.lastTimestamp=o;const s=Math.min(n/1e3,.05);this.elapsedTime+=s,this.recordPerformanceSample(n),this.stepSimulation(s),this.renderFrame(),this.rafId=window.requestAnimationFrame(t)};this.rafId=window.requestAnimationFrame(t)}resetQualityWindow(){this.frameRingIndex=0,this.frameRingCount=0,this.frameDeltaSum=0}recordPerformanceSample(t){if(t>250)return;this.frameRingCount<zs?(this.frameDeltaRing[this.frameRingIndex]=t,this.frameDeltaSum+=t,this.frameRingCount++):(this.frameDeltaSum-=this.frameDeltaRing[this.frameRingIndex],this.frameDeltaRing[this.frameRingIndex]=t,this.frameDeltaSum+=t),this.frameRingIndex=(this.frameRingIndex+1)%zs;const o=this.frameDeltaSum/this.frameRingCount;if(this.currentFps=o>0?Math.min(144,Math.round(1e3/o)):60,this.frameRingCount>=zs&&o>_d){if(this.qualityTier===0)this.qualityTier=1,this.bloomEnabled=!1,this.bloomPass&&(this.bloomPass.enabled=!1),this.transitionPostPass&&(this.transitionPostPass.enabled=!1),this.resetQualityWindow();else if(this.qualityTier===1){this.qualityTier=2,this.currentDpr=1;const n=this.viewportWidth||Math.max(1,this.canvas.clientWidth||window.innerWidth),s=this.viewportHeight||Math.max(1,this.canvas.clientHeight||window.innerHeight);this.renderer&&(this.renderer.setPixelRatio(1),this.renderer.setSize(n,s,!1)),this.composer&&(this.composer.setPixelRatio(1),this.composer.setSize(n,s)),this.resetQualityWindow()}}}stepSimulation(t){var r,a;const o=1-Math.exp(-t*8.5),n=this.pointer.active?this.pointer.x:0,s=this.pointer.active?this.pointer.y:0;this.pointer.smoothX=ft(this.pointer.smoothX,n,o),this.pointer.smoothY=ft(this.pointer.smoothY,s,o),(r=this.studioRig)==null||r.updatePointer(this.pointer.smoothX,this.pointer.smoothY),this.progress!==this.lastAtmosphereProgress&&(this.lastAtmosphereProgress=this.progress,(a=this.studioRig)==null||a.updateAtmosphere(this.scene,this.progress)),this.updateCamera(this.progress,this.isMobile);const i=Ua(this.progress);if(this.bloomPass&&this.bloomEnabled){const c=.24+i*.22;Math.abs(c-this.bloomPass.strength)>.001&&(this.bloomPass.strength=c)}if(this.transitionPostPass){const c=i>.002&&!this.paused&&this.qualityTier===0;this.transitionPostPass.enabled=c,c&&(this.transitionPostPass.uniforms.uEnergy.value=i,this.transitionPostPass.uniforms.uTime.value=this.elapsedTime,this.transitionPostPass.uniforms.uAspect.value=this.camera.aspect)}for(let c=0;c<this.assemblies.length;c++)this.assemblies[c].update(this.progress,this.elapsedTime,this.pointer,this.isMobile);this.hoverRaycastPending&&(this.hoverRaycastPending=!1,this.updateHoverFromPointerNdc()),this.renderNeeded=!0}renderFrame(){!this.renderNeeded||!this.renderer||this.disposed||this.paused||this.initialized&&typeof document<"u"&&document.hidden||(this.bloomEnabled&&this.composer?this.composer.render():this.renderer.render(this.scene,this.camera),this.renderNeeded=!1)}evaluateScenePose(t,o){for(let n=0;n<qn.length;n++){const s=qn[n];if(t<=s){if($s(n,t,this.elapsedTime,o,this.currentPose),n<qn.length-1&&t>s-gn){const i=tr(s-gn,s+gn,t);$s(n+1,t,this.elapsedTime,o,this.blendPoseScratch),za(this.currentPose,this.blendPoseScratch,i,this.currentPose)}else if(n>0){const i=qn[n-1];if(t<i+gn){const r=tr(i-gn,i+gn,t);$s(n-1,t,this.elapsedTime,o,this.blendPoseScratch),za(this.blendPoseScratch,this.currentPose,r,this.currentPose)}}return}}$s(qn.length-1,t,this.elapsedTime,o,this.currentPose)}updateCamera(t,o){this.evaluateScenePose(t,o);const n=Ua(t),i=(o?48:42)+n*(o?1.4:2.2);Math.abs(i-this.camera.fov)>.005&&(this.camera.fov=i,this.camera.updateProjectionMatrix());const r=1-n*.68,a=this.pointer.smoothX*.16*r,c=this.pointer.smoothY*.1*r;this.camera.position.set(this.currentPose.x+a,this.currentPose.y+c,this.currentPose.z),this.cameraLookCurrent.set(this.currentPose.lookX,this.currentPose.lookY,this.currentPose.lookZ),this.camera.lookAt(this.cameraLookCurrent);const h=Math.sin(t*Math.PI*10)*n*.018;this.camera.rotation.z+=h}pickGalleryPanelFromNdc(t,o){if(!this.galleryAssembly||this.interactiveMeshes.length===0||(this.pointerNdc.set(t,o),this.raycaster.setFromCamera(this.pointerNdc,this.camera),this.hitScratch.length=0,this.raycaster.intersectObjects(this.interactiveMeshes,!1,this.hitScratch),this.hitScratch.length===0))return null;const n=this.hitScratch[0].object.userData;return typeof n.projectId!="string"||typeof n.panelIndex!="number"?null:{projectId:n.projectId,panelIndex:n.panelIndex}}pickGalleryPanelAtClient(t,o){const n=this.canvasRect??(this.canvasRect=this.canvas.getBoundingClientRect());if(n.width<=0||n.height<=0)return null;const s=(t-n.left)/n.width*2-1,i=-((o-n.top)/n.height)*2+1;return this.pickGalleryPanelFromNdc(s,i)}updateHoverFromPointerNdc(){var o,n;if(this.disposed||!this.galleryAssembly||!this.pointer.active)return;if(this.progress<Gs||this.progress>Us){this.clearPointerHover();return}const t=this.pickGalleryPanelFromNdc(this.pointer.x,this.pointer.y);if(t){this.canvas.style.cursor!=="pointer"&&(this.canvas.style.cursor="pointer"),(t.panelIndex!==this.pointerHoveredIndex||t.projectId!==this.pointerHoveredProjectId)&&(this.pointerHoveredIndex=t.panelIndex,this.pointerHoveredProjectId=t.projectId,this.galleryAssembly.setHoveredIndex(t.panelIndex),(n=(o=this.callbacks).onPanelHover)==null||n.call(o,t.projectId,t.panelIndex));return}this.clearPointerHover()}clearPointerHover(){var t,o,n;this.canvas.style.cursor!==""&&(this.canvas.style.cursor=""),(this.pointerHoveredIndex!==-1||this.pointerHoveredProjectId!==null)&&(this.pointerHoveredIndex=-1,this.pointerHoveredProjectId=null,(t=this.galleryAssembly)==null||t.setHoveredIndex(this.uiHoveredIndex),(n=(o=this.callbacks).onPanelHover)==null||n.call(o,null,-1))}}Va.registerPlugin($e);const Dd=2*Math.PI*52;let zi=null,Ha=-1,Wa="";function Ll(){return zi||(zi={loader:document.getElementById("loader"),percent:document.getElementById("loader-percent"),label:document.getElementById("loader-label"),arc:document.getElementById("loader-arc")}),zi}function Ws(e,t){const o=Math.max(0,Math.min(100,Math.round(e))),n=Ll();if(o!==Ha&&(Ha=o,n.percent&&(n.percent.textContent=String(o).padStart(3,"0")),n.arc)){const s=Dd*(1-o/100);n.arc.setAttribute("stroke-dashoffset",s.toFixed(2))}t!==Wa&&(Wa=t,n.label&&(n.label.textContent=t))}function Xa(){const{loader:e}=Ll();e&&e.classList.add("is-loaded")}function Fd(e){for(let t=0;t<Bt.length;t++){const o=Bt[t];if(e>=o.start&&(e<o.end||t===Bt.length-1))return t}return 0}async function Ld(){var ie;const e=document.documentElement,t=document.getElementById("film-stage"),o=document.getElementById("film-hud"),n=document.getElementById("film-fallback"),s=document.getElementById("webgl-canvas"),i=document.getElementById("cv"),r=document.getElementById("project-modal-root"),a=document.getElementById("cv-modal-root"),c=document.getElementById("site-chrome");if(!t||!o||!n||!i||!r){Xa();return}const h=window.matchMedia("(prefers-reduced-motion: reduce)"),d=h.matches,u=$a.isWebGLAvailable(),p=!d&&u&&s!==null;d&&e.classList.add("reduced-motion"),u||e.classList.add("no-webgl");let l=0,f=-1,y=null,v=!1,m=null;const w=Qc(r),b=a?Bc(a):null;l0(o,n,R=>w.open(R),R=>{f=R,m==null||m.setHoveredPanelFromUI(R),bn(l,f)}),S0(i),Uc(i,R=>w.open(R),()=>b==null?void 0:b.open());const M=document.getElementById("skip-to-cv"),P=document.getElementById("back-to-film"),A=document.getElementById("print-cv-top"),T=document.getElementById("replay-film-btn"),C=()=>{const R=h.matches?"auto":"smooth",B=Math.max(0,i.getBoundingClientRect().top+window.scrollY);window.scrollTo({top:B,behavior:R})},I=()=>{const R=h.matches?"auto":"smooth";window.scrollTo({top:0,behavior:R})},x=async()=>{await Promise.all(Array.from(document.images).map(R=>(R.loading="eager",R.complete?typeof R.decode=="function"?R.decode().catch(()=>{}):Promise.resolve():new Promise(B=>{R.addEventListener("load",()=>{typeof R.decode=="function"?R.decode().catch(()=>{}).finally(B):B()},{once:!0}),R.addEventListener("error",()=>B(),{once:!0})}))))};M==null||M.addEventListener("click",C),P==null||P.addEventListener("click",I),T==null||T.addEventListener("click",I),A==null||A.addEventListener("click",()=>{b==null||b.open()}),window.addEventListener("beforeprint",()=>{x()});let F=!1,L=-1/0;const $=()=>{const R=performance.now();F||R-L<250||(F=!0,requestAnimationFrame(()=>{F=!1,L=performance.now(),$e.refresh()}))};window.addEventListener("afterprint",$),window.matchMedia("print").addEventListener("change",R=>{R.matches||$()}),Ws(12,"Loading typography…");const O=((ie=document.fonts)==null?void 0:ie.ready)??Promise.resolve();if(p&&s){m=new $a(s,{onLoadProgress:(R,B)=>{Ws(Math.max(15,R),B)},onPanelSelect:R=>{w.open(R)},onPanelHover:(R,B)=>{y=R,f=B,bn(l,f)}});try{await Promise.all([m.init(),O])}catch{m.dispose(),m=null,e.classList.add("no-webgl")}}else await O,Ws(100,"Ready");if(window.__PORTFOLIO_STATE__=()=>({progress:l,activeScene:Fd(l),fps:m?m.getFPS():60,webglActive:m!==null,reducedMotion:d,paused:v,hoveredPanel:y}),bn(0,-1),m){m.setProgress(0);let R=0,B=0,te=0;const Q=()=>{if(R=0,!m||v)return;const de=B/Math.max(1,window.innerWidth)*2-1,Ne=-(te/Math.max(1,window.innerHeight)*2-1);m.setPointer(de,Ne,!0)},X=de=>{de.pointerType==="touch"||!m||v||(B=de.clientX,te=de.clientY,R===0&&(R=requestAnimationFrame(Q)))},Se=()=>{R!==0&&(cancelAnimationFrame(R),R=0),m==null||m.setPointer(0,0,!1)};window.addEventListener("pointermove",X,{passive:!0}),e.addEventListener("pointerleave",Se,{passive:!0}),window.addEventListener("blur",Se)}const j={p:0};if(Va.to(j,{p:1,ease:"none",scrollTrigger:{trigger:t,start:"top top",end:"bottom bottom",scrub:d?!0:.72,invalidateOnRefresh:!0,onRefresh:R=>{l=R.progress,j.p=l,m==null||m.setProgress(l),bn(l,f)}},onUpdate:()=>{l=j.p,m==null||m.setProgress(l),bn(l,f)}}),m){let R=!1;const B=()=>{const X=R||document.hidden||w.isOpen()||!!(b!=null&&b.isOpen());X!==v&&(v=X,m==null||m.setPaused(X))};new IntersectionObserver(X=>{for(const Se of X)R=!Se.isIntersecting;B()},{threshold:0}).observe(t),document.addEventListener("visibilitychange",B);const Q=new MutationObserver(B);Q.observe(r,{attributes:!0,attributeFilter:["data-modal-open"]}),a&&Q.observe(a,{attributes:!0,attributeFilter:["data-modal-open"]}),B()}const ee=window.matchMedia("(pointer: coarse)");let q=window.innerWidth,G=window.innerHeight,D;window.addEventListener("resize",()=>{D!==void 0&&window.clearTimeout(D),D=window.setTimeout(()=>{D=void 0;const R=window.innerWidth,B=window.innerHeight,te=ee.matches;Math.abs(R-q)<2&&Math.abs(B-G)<110&&te||(q=R,G=B,m==null||m.resize(),$e.refresh())},150)});let g=null;new IntersectionObserver(R=>{for(const B of R){const te=B.isIntersecting;te!==g&&(g=te,c==null||c.classList.toggle("is-cv-mode",te))}},{rootMargin:"-8% 0px -82% 0px",threshold:0}).observe(i),requestAnimationFrame(()=>{Ws(100,"Ready"),Xa(),$e.refresh()})}Ld();
