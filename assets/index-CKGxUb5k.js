var U0=Object.defineProperty;var z0=(e,t,n)=>t in e?U0(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var Fe=(e,t,n)=>z0(e,typeof t!="symbol"?t+"":t,n);import{g as $0}from"./vendor-gsap-DdEiTQuA.js";import{M as oe,O as H0,B as Qo,F as Us,S as Dt,U as Ta,V as R,W as vr,H as yr,N as W0,C as V0,R as j0,a as Pc,b as X0,L as Y0,c as q0,d as Z0,A as Ec,e as Q0,f as K0,g as J0,h as D,i as ue,j as Ao,k as Gn,l as Et,G as ft,m as $o,n as De,o as vo,I as kt,p as An,T as Pn,q as kc,r as dn,s as zt,P as bo,t as ed,u as zs,v as Ys,w as ds,x as $t,E as Ct,y as _r,z as as,D as Wn,J as Zt,K as Ic,Q as xa,X as ha,Y as ln,Z as Ks,_ as Zo,$ as Ai,a0 as Pi,a1 as td,a2 as od,a3 as En,a4 as Rc,a5 as $s,a6 as ji,a7 as Xi,a8 as nd,a9 as Yi,aa as qi,ab as sd,ac as _c,ad as rd,ae as ad,af as Hs,ag as Fr,ah as Ei,ai as id,aj as ld,ak as cd,al as Ws,am as dd,an as ud,ao as pd}from"./vendor-three-4JDuxnVI.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&o(a)}).observe(document,{childList:!0,subtree:!0});function n(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function o(s){if(s.ep)return;s.ep=!0;const r=n(s);fetch(s.href,r)}})();function hd(e,t){for(var n=0;n<t.length;n++){var o=t[n];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(e,o.key,o)}}function md(e,t,n){return t&&hd(e.prototype,t),e}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var eo,ma,Po,Bn,On,Rs,Fc,Qn,_s,Dc,Tn,Xo,Lc,Nc=function(){return eo||typeof window<"u"&&(eo=window.gsap)&&eo.registerPlugin&&eo},Bc=1,ks=[],it=[],un=[],br=Date.now,ui=function(t,n){return n},fd=function(){var t=_s.core,n=t.bridge||{},o=t._scrollers,s=t._proxies;o.push.apply(o,it),s.push.apply(s,un),it=o,un=s,ui=function(a,i){return n[a](i)}},Un=function(t,n){return~un.indexOf(t)&&un[un.indexOf(t)+1][n]},Mr=function(t){return!!~Dc.indexOf(t)},po=function(t,n,o,s,r){return t.addEventListener(n,o,{passive:s!==!1,capture:!!r})},co=function(t,n,o,s){return t.removeEventListener(n,o,!!s)},Or="scrollLeft",Gr="scrollTop",pi=function(){return Tn&&Tn.isPressed||it.cache++},Ca=function(t,n){var o=function s(r){if(r||r===0){Bc&&Po.history.scrollRestoration!=="manual"&&(Po.history.scrollRestoration="manual");var a=Tn&&Tn.isPressed;r=s.v=Math.round(r)||(Tn&&Tn.iOS?1:0),t(r),s.cacheID=it.cache,a&&ui("ss",r)}else(n||it.cache!==s.cacheID||ui("ref"))&&(s.cacheID=it.cache,s.v=t());return s.v+s.offset};return o.offset=0,t&&o},yo={s:Or,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Ca(function(e){return arguments.length?Po.scrollTo(e,Wt.sc()):Po.pageXOffset||Bn[Or]||On[Or]||Rs[Or]||0})},Wt={s:Gr,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:yo,sc:Ca(function(e){return arguments.length?Po.scrollTo(yo.sc(),e):Po.pageYOffset||Bn[Gr]||On[Gr]||Rs[Gr]||0})},Co=function(t,n){return(n&&n._ctx&&n._ctx.selector||eo.utils.toArray)(t)[0]||(typeof t=="string"&&eo.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},gd=function(t,n){for(var o=n.length;o--;)if(n[o]===t||n[o].contains(t))return!0;return!1},Vn=function(t,n){var o=n.s,s=n.sc;Mr(t)&&(t=Bn.scrollingElement||On);var r=it.indexOf(t),a=s===Wt.sc?1:2;!~r&&(r=it.push(t)-1),it[r+a]||po(t,"scroll",pi);var i=it[r+a],u=i||(it[r+a]=Ca(Un(t,o),!0)||(Mr(t)?s:Ca(function(c){return arguments.length?t[o]=c:t[o]})));return u.target=t,i||(u.smooth=eo.getProperty(t,"scrollBehavior")==="smooth"),u},hi=function(t,n,o){var s=t,r=t,a=br(),i=a,u=n||50,c=Math.max(500,u*3),d=function(h,f){var y=br();f||y-a>u?(r=s,s=h,i=a,a=y):o?s+=h:s=r+(h-r)/(y-i)*(a-i)},m=function(){r=s=o?0:s,i=a=0},p=function(h){var f=i,y=r,g=br();return(h||h===0)&&h!==s&&d(h),a===i||g-i>c?0:(s+(o?y:-y))/((o?g:a)-f)*1e3};return{update:d,reset:m,getVelocity:p}},Js=function(t,n){return n&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},Zi=function(t){var n=Math.max.apply(Math,t),o=Math.min.apply(Math,t);return Math.abs(n)>=Math.abs(o)?n:o},Oc=function(){_s=eo.core.globals().ScrollTrigger,_s&&_s.core&&fd()},Gc=function(t){return eo=t||Nc(),!ma&&eo&&typeof document<"u"&&document.body&&(Po=window,Bn=document,On=Bn.documentElement,Rs=Bn.body,Dc=[Po,Bn,On,Rs],eo.utils.clamp,Lc=eo.core.context||function(){},Qn="onpointerenter"in Rs?"pointer":"mouse",Fc=Ot.isTouch=Po.matchMedia&&Po.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Po||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Xo=Ot.eventTypes=("ontouchstart"in On?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in On?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Bc=0},500),ma=1),_s||Oc(),ma};yo.op=Wt;it.cache=0;var Ot=(function(){function e(n){this.init(n)}var t=e.prototype;return t.init=function(o){ma||Gc(eo)||console.warn("Please gsap.registerPlugin(Observer)"),_s||Oc();var s=o.tolerance,r=o.dragMinimum,a=o.type,i=o.target,u=o.lineHeight,c=o.debounce,d=o.preventDefault,m=o.onStop,p=o.onStopDelay,l=o.ignore,h=o.wheelSpeed,f=o.event,y=o.onDragStart,g=o.onDragEnd,w=o.onDrag,v=o.onPress,b=o.onRelease,S=o.onRight,T=o.onLeft,x=o.onUp,P=o.onDown,E=o.onChangeX,A=o.onChangeY,N=o.onChange,_=o.onToggleX,$=o.onToggleY,j=o.onHover,X=o.onHoverEnd,Z=o.onMove,O=o.ignoreCheck,te=o.isNormalizer,z=o.onGestureStart,M=o.onGestureEnd,ne=o.onWheel,ce=o.onEnable,L=o.onDisable,k=o.onClick,B=o.scrollSpeed,re=o.capture,H=o.allowClicks,q=o.lockAxis,se=o.onLockAxis;this.target=i=Co(i)||On,this.vars=o,l&&(l=eo.utils.toArray(l)),s=s||1e-9,r=r||0,h=h||1,B=B||1,a=a||"wheel,touch,pointer",c=c!==!1,u||(u=parseFloat(Po.getComputedStyle(Rs).lineHeight)||22);var me,ve,Q,W,he,Se,ye,C=this,ze=0,We=0,pt=o.passive||!d&&o.passive!==!1,Pe=Vn(i,yo),et=Vn(i,Wt),Be=Pe(),Ze=et(),Xe=~a.indexOf("touch")&&!~a.indexOf("pointer")&&Xo[0]==="pointerdown",Ne=Mr(i),Ae=i.ownerDocument||Bn,Qe=[0,0,0],nt=[0,0,0],Re=0,I=function(){return Re=br()},ae=function(Me,Ge){return(C.event=Me)&&l&&gd(Me.target,l)||Ge&&Xe&&Me.pointerType!=="touch"||O&&O(Me,Ge)},V=function(){C._vx.reset(),C._vy.reset(),ve.pause(),m&&m(C)},ge=function(){var Me=C.deltaX=Zi(Qe),Ge=C.deltaY=Zi(nt),G=Math.abs(Me)>=s,Y=Math.abs(Ge)>=s;N&&(G||Y)&&N(C,Me,Ge,Qe,nt),G&&(S&&C.deltaX>0&&S(C),T&&C.deltaX<0&&T(C),E&&E(C),_&&C.deltaX<0!=ze<0&&_(C),ze=C.deltaX,Qe[0]=Qe[1]=Qe[2]=0),Y&&(P&&C.deltaY>0&&P(C),x&&C.deltaY<0&&x(C),A&&A(C),$&&C.deltaY<0!=We<0&&$(C),We=C.deltaY,nt[0]=nt[1]=nt[2]=0),(W||Q)&&(Z&&Z(C),Q&&(y&&Q===1&&y(C),w&&w(C),Q=0),W=!1),Se&&!(Se=!1)&&se&&se(C),he&&(ne(C),he=!1),me=0},Oe=function(Me,Ge,G){Qe[G]+=Me,nt[G]+=Ge,C._vx.update(Me),C._vy.update(Ge),c?me||(me=requestAnimationFrame(ge)):ge()},$e=function(Me,Ge){q&&!ye&&(C.axis=ye=Math.abs(Me)>Math.abs(Ge)?"x":"y",Se=!0),ye!=="y"&&(Qe[2]+=Me,C._vx.update(Me,!0)),ye!=="x"&&(nt[2]+=Ge,C._vy.update(Ge,!0)),c?me||(me=requestAnimationFrame(ge)):ge()},Ve=function(Me){if(!ae(Me,1)){Me=Js(Me,d);var Ge=Me.clientX,G=Me.clientY,Y=Ge-C.x,K=G-C.y,fe=C.isDragging;C.x=Ge,C.y=G,(fe||(Y||K)&&(Math.abs(C.startX-Ge)>=r||Math.abs(C.startY-G)>=r))&&(Q||(Q=fe?2:1),fe||(C.isDragging=!0),$e(Y,K))}},Ke=C.onPress=function(xe){ae(xe,1)||xe&&xe.button||(C.axis=ye=null,ve.pause(),C.isPressed=!0,xe=Js(xe),ze=We=0,C.startX=C.x=xe.clientX,C.startY=C.y=xe.clientY,C._vx.reset(),C._vy.reset(),po(te?i:Ae,Xo[1],Ve,pt,!0),C.deltaX=C.deltaY=0,v&&v(C))},de=C.onRelease=function(xe){if(!ae(xe,1)){co(te?i:Ae,Xo[1],Ve,!0);var Me=!isNaN(C.y-C.startY),Ge=C.isDragging,G=Ge&&(Math.abs(C.x-C.startX)>3||Math.abs(C.y-C.startY)>3),Y=Js(xe);!G&&Me&&(C._vx.reset(),C._vy.reset(),d&&H&&eo.delayedCall(.08,function(){if(br()-Re>300&&!xe.defaultPrevented){if(xe.target.click)xe.target.click();else if(Ae.createEvent){var K=Ae.createEvent("MouseEvents");K.initMouseEvent("click",!0,!0,Po,1,Y.screenX,Y.screenY,Y.clientX,Y.clientY,!1,!1,!1,!1,0,null),xe.target.dispatchEvent(K)}}})),C.isDragging=C.isGesturing=C.isPressed=!1,m&&Ge&&!te&&ve.restart(!0),Q&&ge(),g&&Ge&&g(C),b&&b(C,G)}},ie=function(Me){return Me.touches&&Me.touches.length>1&&(C.isGesturing=!0)&&z(Me,C.isDragging)},pe=function(){return(C.isGesturing=!1)||M(C)},Ee=function(Me){if(!ae(Me)){var Ge=Pe(),G=et();Oe((Ge-Be)*B,(G-Ze)*B,1),Be=Ge,Ze=G,m&&ve.restart(!0)}},je=function(Me){if(!ae(Me)){Me=Js(Me,d),ne&&(he=!0);var Ge=(Me.deltaMode===1?u:Me.deltaMode===2?Po.innerHeight:1)*h;Oe(Me.deltaX*Ge,Me.deltaY*Ge,0),m&&!te&&ve.restart(!0)}},be=function(Me){if(!ae(Me)){var Ge=Me.clientX,G=Me.clientY,Y=Ge-C.x,K=G-C.y;C.x=Ge,C.y=G,W=!0,m&&ve.restart(!0),(Y||K)&&$e(Y,K)}},lt=function(Me){C.event=Me,j(C)},ct=function(Me){C.event=Me,X(C)},dt=function(Me){return ae(Me)||Js(Me,d)&&k(C)};ve=C._dc=eo.delayedCall(p||.25,V).pause(),C.deltaX=C.deltaY=0,C._vx=hi(0,50,!0),C._vy=hi(0,50,!0),C.scrollX=Pe,C.scrollY=et,C.isDragging=C.isGesturing=C.isPressed=!1,Lc(this),C.enable=function(xe){return C.isEnabled||(po(Ne?Ae:i,"scroll",pi),a.indexOf("scroll")>=0&&po(Ne?Ae:i,"scroll",Ee,pt,re),a.indexOf("wheel")>=0&&po(i,"wheel",je,pt,re),(a.indexOf("touch")>=0&&Fc||a.indexOf("pointer")>=0)&&(po(i,Xo[0],Ke,pt,re),po(Ae,Xo[2],de),po(Ae,Xo[3],de),H&&po(i,"click",I,!0,!0),k&&po(i,"click",dt),z&&po(Ae,"gesturestart",ie),M&&po(Ae,"gestureend",pe),j&&po(i,Qn+"enter",lt),X&&po(i,Qn+"leave",ct),Z&&po(i,Qn+"move",be)),C.isEnabled=!0,C.isDragging=C.isGesturing=C.isPressed=W=Q=!1,C._vx.reset(),C._vy.reset(),Be=Pe(),Ze=et(),xe&&xe.type&&Ke(xe),ce&&ce(C)),C},C.disable=function(){C.isEnabled&&(ks.filter(function(xe){return xe!==C&&Mr(xe.target)}).length||co(Ne?Ae:i,"scroll",pi),C.isPressed&&(C._vx.reset(),C._vy.reset(),co(te?i:Ae,Xo[1],Ve,!0)),co(Ne?Ae:i,"scroll",Ee,re),co(i,"wheel",je,re),co(i,Xo[0],Ke,re),co(Ae,Xo[2],de),co(Ae,Xo[3],de),co(i,"click",I,!0),co(i,"click",dt),co(Ae,"gesturestart",ie),co(Ae,"gestureend",pe),co(i,Qn+"enter",lt),co(i,Qn+"leave",ct),co(i,Qn+"move",be),C.isEnabled=C.isPressed=C.isDragging=!1,L&&L(C))},C.kill=C.revert=function(){C.disable();var xe=ks.indexOf(C);xe>=0&&ks.splice(xe,1),Tn===C&&(Tn=0)},ks.push(C),te&&Mr(i)&&(Tn=C),C.enable(f)},md(e,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),e})();Ot.version="3.15.1";Ot.create=function(e){return new Ot(e)};Ot.register=Gc;Ot.getAll=function(){return ks.slice()};Ot.getById=function(e){return ks.filter(function(t){return t.vars.id===e})[0]};Nc()&&eo.registerPlugin(Ot);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Te,xs,at,xt,Lo,Mt,ki,Aa,Dr,wr,lr,Ur,so,Fa,mi,fo,Qi,Ki,Cs,Uc,Xa,zc,mo,fi,$c,Hc,Dn,gi,Ii,Fs,Ri,zn,vi,Ya,zr=1,ao=Date.now,qa=ao(),Ho=0,cr=0,Ji=function(t,n,o){var s=Do(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return o["_"+n+"Clamp"]=s,s?t.substr(6,t.length-7):t},el=function(t,n){return n&&(!Do(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},vd=function e(){return cr&&requestAnimationFrame(e)},tl=function(){return Fa=1},ol=function(){return Fa=0},rn=function(t){return t},dr=function(t){return Math.round(t*1e5)/1e5||0},Wc=function(){return typeof window<"u"},Vc=function(){return Te||Wc()&&(Te=window.gsap)&&Te.registerPlugin&&Te},is=function(t){return!!~ki.indexOf(t)},jc=function(t){return(t==="Height"?Ri:at["inner"+t])||Lo["client"+t]||Mt["client"+t]},Xc=function(t){return Un(t,"getBoundingClientRect")||(is(t)?function(){return ba.width=at.innerWidth,ba.height=Ri,ba}:function(){return Sn(t)})},yd=function(t,n,o){var s=o.d,r=o.d2,a=o.a;return(a=Un(t,"getBoundingClientRect"))?function(){return a()[s]}:function(){return(n?jc(r):t["client"+r])||0}},bd=function(t,n){return!n||~un.indexOf(t)?Xc(t):function(){return ba}},cn=function(t,n){var o=n.s,s=n.d2,r=n.d,a=n.a;return Math.max(0,(o="scroll"+s)&&(a=Un(t,o))?a()-Xc(t)()[r]:is(t)?(Lo[o]||Mt[o])-jc(s):t[o]-t["offset"+s])},$r=function(t,n){for(var o=0;o<Cs.length;o+=3)(!n||~n.indexOf(Cs[o+1]))&&t(Cs[o],Cs[o+1],Cs[o+2])},Do=function(t){return typeof t=="string"},io=function(t){return typeof t=="function"},ur=function(t){return typeof t=="number"},Kn=function(t){return typeof t=="object"},er=function(t,n,o){return t&&t.progress(n?0:1)&&o&&t.pause()},ps=function(t,n,o){if(t.enabled){var s=t._ctx?t._ctx.add(function(){return n(t,o)}):n(t,o);s&&s.totalTime&&(t.callbackAnimation=s)}},hs=Math.abs,Yc="left",qc="top",_i="right",Fi="bottom",ns="width",ss="height",Sr="Right",Tr="Left",xr="Top",Cr="Bottom",Gt="padding",Uo="margin",Vs="Width",Di="Height",Ht="px",zo=function(t){return at.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},Md=function(t){var n=zo(t).position;t.style.position=n==="absolute"||n==="fixed"?n:"relative"},nl=function(t,n){for(var o in n)o in t||(t[o]=n[o]);return t},Sn=function(t,n){var o=n&&zo(t)[mi]!=="matrix(1, 0, 0, 1, 0, 0)"&&Te.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),s=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return o&&o.progress(0).kill(),s},Pa=function(t,n){var o=n.d2;return t["offset"+o]||t["client"+o]||0},Zc=function(t){var n=[],o=t.labels,s=t.duration(),r;for(r in o)n.push(o[r]/s);return n},wd=function(t){return function(n){return Te.utils.snap(Zc(t),n)}},Li=function(t){var n=Te.utils.snap(t),o=Array.isArray(t)&&t.slice(0).sort(function(s,r){return s-r});return o?function(s,r,a){a===void 0&&(a=.001);var i;if(!r)return n(s);if(r>0){for(s-=a,i=0;i<o.length;i++)if(o[i]>=s)return o[i];return o[i-1]}else for(i=o.length,s+=a;i--;)if(o[i]<=s)return o[i];return o[0]}:function(s,r,a){a===void 0&&(a=.001);var i=n(s);return!r||Math.abs(i-s)<a||i-s<0==r<0?i:n(r<0?s-t:s+t)}},Sd=function(t){return function(n,o){return Li(Zc(t))(n,o.direction)}},Hr=function(t,n,o,s){return o.split(",").forEach(function(r){return t(n,r,s)})},Yt=function(t,n,o,s,r){return t.addEventListener(n,o,{passive:!s,capture:!!r})},Xt=function(t,n,o,s){return t.removeEventListener(n,o,!!s)},Wr=function(t,n,o){o=o&&o.wheelHandler,o&&(t(n,"wheel",o),t(n,"touchmove",o))},sl={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Vr={toggleActions:"play",anticipatePin:0},Ea={top:0,left:0,center:.5,bottom:1,right:1},fa=function(t,n){if(Do(t)){var o=t.indexOf("="),s=~o?+(t.charAt(o-1)+1)*parseFloat(t.substr(o+1)):0;~o&&(t.indexOf("%")>o&&(s*=n/100),t=t.substr(0,o-1)),t=s+(t in Ea?Ea[t]*n:~t.indexOf("%")?parseFloat(t)*n/100:parseFloat(t)||0)}return t},jr=function(t,n,o,s,r,a,i,u){var c=r.startColor,d=r.endColor,m=r.fontSize,p=r.indent,l=r.fontWeight,h=xt.createElement("div"),f=is(o)||Un(o,"pinType")==="fixed",y=t.indexOf("scroller")!==-1,g=f?Mt:o.tagName==="IFRAME"?o.contentDocument.body:o,w=t.indexOf("start")!==-1,v=w?c:d,b="border-color:"+v+";font-size:"+m+";color:"+v+";font-weight:"+l+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return b+="position:"+((y||u)&&f?"fixed;":"absolute;"),(y||u||!f)&&(b+=(s===Wt?_i:Fi)+":"+(a+parseFloat(p))+"px;"),i&&(b+="box-sizing:border-box;text-align:left;width:"+i.offsetWidth+"px;"),h._isStart=w,h.setAttribute("class","gsap-marker-"+t+(n?" marker-"+n:"")),h.style.cssText=b,h.innerText=n||n===0?t+"-"+n:t,g.children[0]?g.insertBefore(h,g.children[0]):g.appendChild(h),h._offset=h["offset"+s.op.d2],ga(h,0,s,w),h},ga=function(t,n,o,s){var r={display:"block"},a=o[s?"os2":"p2"],i=o[s?"p2":"os2"];t._isFlipped=s,r[o.a+"Percent"]=s?-100:0,r[o.a]=s?"1px":0,r["border"+a+Vs]=1,r["border"+i+Vs]=0,r[o.p]=n+"px",Te.set(t,r)},rt=[],yi={},Lr,rl=function(){return ao()-Ho>34&&(Lr||(Lr=requestAnimationFrame(kn)))},ms=function(){(!mo||!mo.isPressed||mo.startX>Mt.clientWidth)&&(it.cache++,mo?Lr||(Lr=requestAnimationFrame(kn)):kn(),Ho||cs("scrollStart"),Ho=ao())},Za=function(){Hc=at.innerWidth,$c=at.innerHeight},pr=function(t){it.cache++,(t===!0||!so&&!zc&&!xt.fullscreenElement&&!xt.webkitFullscreenElement&&(!fi||Hc!==at.innerWidth||Math.abs(at.innerHeight-$c)>at.innerHeight*.25))&&Aa.restart(!0)},ls={},Td=[],Qc=function e(){return Xt(Je,"scrollEnd",e)||ts(!0)},cs=function(t){return ls[t]&&ls[t].map(function(n){return n()})||Td},Fo=[],Kc=function(t){for(var n=0;n<Fo.length;n+=5)(!t||Fo[n+4]&&Fo[n+4].query===t)&&(Fo[n].style.cssText=Fo[n+1],Fo[n].getBBox&&Fo[n].setAttribute("transform",Fo[n+2]||""),Fo[n+3].uncache=1)},Jc=function(){it.cache++,it.forEach(function(t){return io(t)&&(t.rec=t())})},Ni=function(t,n){var o;for(fo=0;fo<rt.length;fo++)o=rt[fo],o&&(!n||o._ctx===n)&&(t?o.kill(1):o.revert(!0,!0));zn=!0,n&&Kc(n),n||cs("revert")},e0=function(t,n){it.cache++,(n||!go)&&it.forEach(function(o){return io(o)&&o.cacheID++&&(o.rec=0)}),Do(t)&&(Ii=t,at.history.scrollRestoration!==t&&(at.history.scrollRestoration=t))},go,rs=0,al,xd=function(){if(al!==rs){var t=al=rs;requestAnimationFrame(function(){return t===rs&&ts(!0)})}},t0=function(){Mt.appendChild(Fs),Ri=!mo&&Fs.offsetHeight||at.innerHeight,Mt.removeChild(Fs)},il=function(t){return Dr(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(n){return n.style.display=t?"none":"block"})},ts=function(t,n){if(Lo=xt.documentElement,Mt=xt.body,ki=[at,xt,Lo,Mt],Ho&&!t&&!zn){Yt(Je,"scrollEnd",Qc);return}t0(),go=Je.isRefreshing=!0,zn||Jc();var o=cs("refreshInit");Uc&&Je.sort(),n||Ni(),it.forEach(function(s){io(s)&&(s.smooth&&(s.target.style.scrollBehavior="auto"),s(0))}),rt.slice(0).forEach(function(s){return s.refresh()}),zn=!1,rt.forEach(function(s){if(s._subPinOffset&&s.pin){var r=s.vars.horizontal?"offsetWidth":"offsetHeight",a=s.pin[r];s.revert(!0,1),s.adjustPinSpacing(s.pin[r]-a),s.refresh()}}),vi=1,il(!0),rt.forEach(function(s){var r=cn(s.scroller,s._dir),a=s.vars.end==="max"||s._endClamp&&s.end>r,i=s._startClamp&&s.start>=r;(a||i)&&s.setPositions(i?r-1:s.start,a?Math.max(i?r:s.start+1,r):s.end,!0)}),il(!1),vi=0,o.forEach(function(s){return s&&s.render&&s.render(-1)}),it.forEach(function(s){io(s)&&(s.smooth&&requestAnimationFrame(function(){return s.target.style.scrollBehavior="smooth"}),s.rec&&s(s.rec))}),e0(Ii,1),Aa.pause(),rs++,go=2,kn(2),rt.forEach(function(s){return io(s.vars.onRefresh)&&s.vars.onRefresh(s)}),go=Je.isRefreshing=!1,cs("refresh")},bi=0,va=1,Ar,kn=function(t){if(t===2||!go&&!zn){Je.isUpdating=!0,Ar&&Ar.update(0);var n=rt.length,o=ao(),s=o-qa>=50,r=n&&rt[0].scroll();if(va=bi>r?-1:1,go||(bi=r),s&&(Ho&&!Fa&&o-Ho>200&&(Ho=0,cs("scrollEnd")),lr=qa,qa=o),va<0){for(fo=n;fo-- >0;)rt[fo]&&rt[fo].update(0,s);va=1}else for(fo=0;fo<n;fo++)rt[fo]&&rt[fo].update(0,s);Je.isUpdating=!1}Lr=0},Mi=[Yc,qc,Fi,_i,Uo+Cr,Uo+Sr,Uo+xr,Uo+Tr,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],ya=Mi.concat([ns,ss,"boxSizing","max"+Vs,"max"+Di,"position",Uo,Gt,Gt+xr,Gt+Sr,Gt+Cr,Gt+Tr]),Cd=function(t,n,o){Ds(o);var s=t._gsap;if(s.spacerIsNative)Ds(s.spacerState);else if(t._gsap.swappedIn){var r=n.parentNode;r&&(r.insertBefore(t,n),r.removeChild(n))}t._gsap.swappedIn=!1},Qa=function(t,n,o,s){if(!t._gsap.swappedIn){for(var r=Mi.length,a=n.style,i=t.style,u;r--;)u=Mi[r],a[u]=o[u];a.position=o.position==="absolute"?"absolute":"relative",o.display==="inline"&&(a.display="inline-block"),i[Fi]=i[_i]="auto",a.flexBasis=o.flexBasis||"auto",a.overflow="visible",a.boxSizing="border-box",a[ns]=Pa(t,yo)+Ht,a[ss]=Pa(t,Wt)+Ht,a[Gt]=i[Uo]=i[qc]=i[Yc]="0",Ds(s),i[ns]=i["max"+Vs]=o[ns],i[ss]=i["max"+Di]=o[ss],i[Gt]=o[Gt],t.parentNode!==n&&(t.parentNode.insertBefore(n,t),n.appendChild(t)),t._gsap.swappedIn=!0}},Ad=/([A-Z])/g,Ds=function(t){if(t){var n=t.t.style,o=t.length,s=0,r,a;for((t.t._gsap||Te.core.getCache(t.t)).uncache=1;s<o;s+=2)a=t[s+1],r=t[s],a?n[r]=a:n[r]&&n.removeProperty(r.replace(Ad,"-$1").toLowerCase())}},Xr=function(t){for(var n=ya.length,o=t.style,s=[],r=0;r<n;r++)s.push(ya[r],o[ya[r]]);return s.t=t,s},Pd=function(t,n,o){for(var s=[],r=t.length,a=o?8:0,i;a<r;a+=2)i=t[a],s.push(i,i in n?n[i]:t[a+1]);return s.t=t.t,s},ba={left:0,top:0},ll=function(t,n,o,s,r,a,i,u,c,d,m,p,l,h){io(t)&&(t=t(u)),Do(t)&&t.substr(0,3)==="max"&&(t=p+(t.charAt(4)==="="?fa("0"+t.substr(3),o):0));var f=l?l.time():0,y,g,w;if(l&&l.seek(0),isNaN(t)||(t=+t),ur(t))l&&(t=Te.utils.mapRange(l.scrollTrigger.start,l.scrollTrigger.end,0,p,t)),i&&ga(i,o,s,!0);else{io(n)&&(n=n(u));var v=(t||"0").split(" "),b,S,T,x;w=Co(n,u)||Mt,b=Sn(w)||{},(!b||!b.left&&!b.top)&&zo(w).display==="none"&&(x=w.style.display,w.style.display="block",b=Sn(w),x?w.style.display=x:w.style.removeProperty("display")),S=fa(v[0],b[s.d]),T=fa(v[1]||"0",o),t=b[s.p]-c[s.p]-d+S+r-T,i&&ga(i,T,s,o-T<20||i._isStart&&T>20),o-=o-T}if(h&&(u[h]=t||-.001,t<0&&(t=0)),a){var P=t+o,E=a._isStart;y="scroll"+s.d2,ga(a,P,s,E&&P>20||!E&&(m?Math.max(Mt[y],Lo[y]):a.parentNode[y])<=P+1),m&&(c=Sn(i),m&&(a.style[s.op.p]=c[s.op.p]-s.op.m-a._offset+Ht))}return l&&w&&(y=Sn(w),l.seek(p),g=Sn(w),l._caScrollDist=y[s.p]-g[s.p],t=t/l._caScrollDist*p),l&&l.seek(f),l?t:Math.round(t)},Ed=/(webkit|moz|length|cssText|inset)/i,cl=function(t,n,o,s){if(t.parentNode!==n){var r=t.style,a,i;if(n===Mt){t._stOrig=r.cssText,i=zo(t);for(a in i)!+a&&!Ed.test(a)&&i[a]&&typeof r[a]=="string"&&a!=="0"&&(r[a]=i[a]);r.top=o,r.left=s}else r.cssText=t._stOrig;Te.core.getCache(t).uncache=1,n.appendChild(t)}},o0=function(t,n,o){var s=n,r=s;return function(a){var i=Math.round(t());return i!==s&&i!==r&&Math.abs(i-s)>3&&Math.abs(i-r)>3&&(a=i,o&&o()),r=s,s=Math.round(a),s}},Yr=function(t,n,o){var s={};s[n.p]="+="+o,Te.set(t,s)},dl=function(t,n){var o=Vn(t,n),s="_scroll"+n.p2,r=function a(i,u,c,d,m){var p=a.tween,l=u.onComplete,h={};c=c||o();var f=o0(o,c,function(){p.kill(),a.tween=0});return m=d&&m||0,d=d||i-c,p&&p.kill(),u[s]=i,u.inherit=!1,u.modifiers=h,h[s]=function(){return f(c+d*p.ratio+m*p.ratio*p.ratio)},u.onUpdate=function(){it.cache++,a.tween&&kn()},u.onComplete=function(){a.tween=0,l&&l.call(p)},p=a.tween=Te.to(t,u),p};return t[s]=o,o.wheelHandler=function(){return r.tween&&r.tween.kill()&&(r.tween=0)},Yt(t,"wheel",o.wheelHandler),Je.isTouch&&Yt(t,"touchmove",o.wheelHandler),r},Je=(function(){function e(n,o){xs||e.register(Te)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),gi(this),this.init(n,o)}var t=e.prototype;return t.init=function(o,s){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!cr){this.update=this.refresh=this.kill=rn;return}o=nl(Do(o)||ur(o)||o.nodeType?{trigger:o}:o,Vr);var r=o,a=r.onUpdate,i=r.toggleClass,u=r.id,c=r.onToggle,d=r.onRefresh,m=r.scrub,p=r.trigger,l=r.pin,h=r.pinSpacing,f=r.invalidateOnRefresh,y=r.anticipatePin,g=r.onScrubComplete,w=r.onSnapComplete,v=r.once,b=r.snap,S=r.pinReparent,T=r.pinSpacer,x=r.containerAnimation,P=r.fastScrollEnd,E=r.preventOverlaps,A=o.horizontal||o.containerAnimation&&o.horizontal!==!1?yo:Wt,N=!m&&m!==0,_=Co(o.scroller||at),$=Te.core.getCache(_),j=is(_),X=("pinType"in o?o.pinType:Un(_,"pinType")||j&&"fixed")==="fixed",Z=[o.onEnter,o.onLeave,o.onEnterBack,o.onLeaveBack],O=N&&o.toggleActions.split(" "),te="markers"in o?o.markers:Vr.markers,z=j?0:parseFloat(zo(_)["border"+A.p2+Vs])||0,M=this,ne=o.onRefreshInit&&function(){return o.onRefreshInit(M)},ce=yd(_,j,A),L=bd(_,j),k=0,B=0,re=0,H=Vn(_,A),q,se,me,ve,Q,W,he,Se,ye,C,ze,We,pt,Pe,et,Be,Ze,Xe,Ne,Ae,Qe,nt,Re,I,ae,V,ge,Oe,$e,Ve,Ke,de,ie,pe,Ee,je,be,lt,ct;if(M._startClamp=M._endClamp=!1,M._dir=A,y*=45,M.scroller=_,M.scroll=x?x.time.bind(x):H,ve=H(),zn&&H.rec==null&&(H.rec=ve),M.vars=o,s=s||o.animation,"refreshPriority"in o&&(Uc=1,o.refreshPriority===-9999&&(Ar=M)),$.tweenScroll=$.tweenScroll||{top:dl(_,Wt),left:dl(_,yo)},M.tweenTo=q=$.tweenScroll[A.p],M.scrubDuration=function(G){ie=ur(G)&&G,ie?de?de.duration(G):de=Te.to(s,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:ie,paused:!0,onComplete:function(){return g&&g(M)}}):(de&&de.progress(1).kill(),de=0)},s&&(s.vars.lazy=!1,s._initted&&!M.isReverted||s.vars.immediateRender!==!1&&o.immediateRender!==!1&&s.duration()&&s.render(0,!0,!0),M.animation=s.pause(),s.scrollTrigger=M,M.scrubDuration(m),Ve=0,u||(u=s.vars.id)),b&&((!Kn(b)||b.push)&&(b={snapTo:b}),"scrollBehavior"in Mt.style&&Te.set(j?[Mt,Lo]:_,{scrollBehavior:"auto"}),it.forEach(function(G){return io(G)&&G.target===(j?xt.scrollingElement||Lo:_)&&(G.smooth=!1)}),me=io(b.snapTo)?b.snapTo:b.snapTo==="labels"?wd(s):b.snapTo==="labelsDirectional"?Sd(s):b.directional!==!1?function(G,Y){return Li(b.snapTo)(G,ao()-B<500?0:Y.direction)}:Te.utils.snap(b.snapTo),pe=b.duration||{min:.1,max:2},pe=Kn(pe)?wr(pe.min,pe.max):wr(pe,pe),Ee=Te.delayedCall(b.delay||ie/2||.1,function(){var G=H(),Y=ao()-B<500,K=q.tween;if((Y||Math.abs(M.getVelocity())<10)&&!K&&!Fa&&k!==G){var fe=(G-W)/Pe,Le=s&&!N?s.totalProgress():fe,_e=Y?0:(Le-Ke)/(ao()-lr)*1e3||0,Ue=Te.utils.clamp(-fe,1-fe,hs(_e/2)*_e/.185),ut=fe+(b.inertia===!1?0:Ue),st,ke,J=b,tt=J.onStart,Ye=J.onInterrupt,ht=J.onComplete;if(st=me(ut,M),ur(st)||(st=ut),ke=Math.max(0,Math.round(W+st*Pe)),G<=he&&G>=W&&ke!==G){if(K&&!K._initted&&K.data<=hs(ke-G))return;b.inertia===!1&&(Ue=st-fe),q(ke,{duration:pe(hs(Math.max(hs(ut-Le),hs(st-Le))*.185/_e/.05||0)),ease:b.ease||"power3",data:hs(ke-G),onInterrupt:function(){return Ee.restart(!0)&&Ye&&ps(M,Ye)},onComplete:function(){M.update(),k=H(),s&&!N&&(de?de.resetTo("totalProgress",st,s._tTime/s._tDur):s.progress(st)),Ve=Ke=s&&!N?s.totalProgress():M.progress,w&&w(M),ht&&ps(M,ht)}},G,Ue*Pe,ke-G-Ue*Pe),tt&&ps(M,tt,q.tween)}}else M.isActive&&k!==G&&Ee.restart(!0)}).pause()),u&&(yi[u]=M),p=M.trigger=Co(p||l!==!0&&l),ct=p&&p._gsap&&p._gsap.stRevert,ct&&(ct=ct(M)),l=l===!0?p:Co(l),Do(i)&&(i={targets:p,className:i}),l&&(h===!1||h===Uo||(h=!h&&l.parentNode&&l.parentNode.style&&zo(l.parentNode).display==="flex"?!1:Gt),M.pin=l,se=Te.core.getCache(l),se.spacer?et=se.pinState:(T&&(T=Co(T),T&&!T.nodeType&&(T=T.current||T.nativeElement),se.spacerIsNative=!!T,T&&(se.spacerState=Xr(T))),se.spacer=Xe=T||xt.createElement("div"),Xe.classList.add("pin-spacer"),u&&Xe.classList.add("pin-spacer-"+u),se.pinState=et=Xr(l)),o.force3D!==!1&&Te.set(l,{force3D:!0}),M.spacer=Xe=se.spacer,$e=zo(l),I=$e[h+A.os2],Ae=Te.getProperty(l),Qe=Te.quickSetter(l,A.a,Ht),Qa(l,Xe,$e),Ze=Xr(l)),te){We=Kn(te)?nl(te,sl):sl,C=jr("scroller-start",u,_,A,We,0),ze=jr("scroller-end",u,_,A,We,0,C),Ne=C["offset"+A.op.d2];var dt=Co(Un(_,"content")||_);Se=this.markerStart=jr("start",u,dt,A,We,Ne,0,x),ye=this.markerEnd=jr("end",u,dt,A,We,Ne,0,x),x&&(lt=Te.quickSetter([Se,ye],A.a,Ht)),!X&&!(un.length&&Un(_,"fixedMarkers")===!0)&&(Md(j?Mt:_),Te.set([C,ze],{force3D:!0}),V=Te.quickSetter(C,A.a,Ht),Oe=Te.quickSetter(ze,A.a,Ht))}if(x){var xe=x.vars.onUpdate,Me=x.vars.onUpdateParams;x.eventCallback("onUpdate",function(){M.update(0,0,1),xe&&xe.apply(x,Me||[])})}if(M.previous=function(){return rt[rt.indexOf(M)-1]},M.next=function(){return rt[rt.indexOf(M)+1]},M.revert=function(G,Y){if(!Y)return M.kill(!0);var K=G!==!1||!M.enabled,fe=so;K!==M.isReverted&&(K&&(je=Math.max(H(),M.scroll.rec||0),re=M.progress,be=s&&s.progress()),Se&&[Se,ye,C,ze].forEach(function(Le){return Le.style.display=K?"none":"block"}),K&&(so=M,M.update(K)),l&&(!S||!M.isActive)&&(K?Cd(l,Xe,et):Qa(l,Xe,zo(l),ae)),K||M.update(K),so=fe,M.isReverted=K)},M.refresh=function(G,Y,K,fe){if(!((so||!M.enabled)&&!Y)){if(l&&G&&Ho){Yt(e,"scrollEnd",Qc);return}!go&&ne&&ne(M),so=M,q.tween&&!K&&(q.tween.kill(),q.tween=0),de&&de.pause(),f&&s&&(s.revert({kill:!1}).invalidate(),s.getChildren?s.getChildren(!0,!0,!1).forEach(function(_t){return _t.vars.immediateRender&&_t.render(0,!0,!0)}):s.vars.immediateRender&&s.render(0,!0,!0)),M.isReverted||M.revert(!0,!0),M._subPinOffset=!1;var Le=ce(),_e=L(),Ue=x?x.duration():cn(_,A),ut=Pe<=.01||!Pe,st=0,ke=fe||0,J=Kn(K)?K.end:o.end,tt=o.endTrigger||p,Ye=Kn(K)?K.start:o.start||(o.start===0||!p?0:l?"0 0":"0 100%"),ht=M.pinnedContainer=o.pinnedContainer&&Co(o.pinnedContainer,M),U=p&&Math.max(0,rt.indexOf(M))||0,Ce=U,He,ot,St,Qt,yt,bt,vt,Vt,It,Kt,Nt,Jt,to;for(te&&Kn(K)&&(Jt=Te.getProperty(C,A.p),to=Te.getProperty(ze,A.p));Ce-- >0;)bt=rt[Ce],bt.end||bt.refresh(0,1)||(so=M),vt=bt.pin,vt&&(vt===p||vt===l||vt===ht)&&!bt.isReverted&&(Kt||(Kt=[]),Kt.unshift(bt),bt.revert(!0,!0)),bt!==rt[Ce]&&(U--,Ce--);for(io(Ye)&&(Ye=Ye(M)),Ye=Ji(Ye,"start",M),W=ll(Ye,p,Le,A,H(),Se,C,M,_e,z,X,Ue,x,M._startClamp&&"_startClamp")||(l?-.001:0),io(J)&&(J=J(M)),Do(J)&&!J.indexOf("+=")&&(~J.indexOf(" ")?J=(Do(Ye)?Ye.split(" ")[0]:"")+J:(st=fa(J.substr(2),Le),J=Do(Ye)?Ye:(x?Te.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,W):W)+st,tt=p)),J=Ji(J,"end",M),he=Math.max(W,ll(J||(tt?"100% 0":Ue),tt,Le,A,H()+st,ye,ze,M,_e,z,X,Ue,x,M._endClamp&&"_endClamp"))||-.001,st=0,Ce=U;Ce--;)bt=rt[Ce]||{},vt=bt.pin,vt&&bt.start-bt._pinPush<=W&&!x&&bt.end>0&&(He=bt.end-(M._startClamp?Math.max(0,bt.start):bt.start),(vt===p&&bt.start-bt._pinPush<W||vt===ht)&&isNaN(Ye)&&(st+=He*(1-bt.progress)),vt===l&&(ke+=He));if(W+=st,he+=st,M._startClamp&&(M._startClamp+=st),M._endClamp&&!go&&(M._endClamp=he||-.001,he=Math.min(he,cn(_,A))),Pe=he-W||(W-=.01)&&.001,ut&&(re=Te.utils.clamp(0,1,Te.utils.normalize(W,he,je))),M._pinPush=ke,Se&&st&&(He={},He[A.a]="+="+st,ht&&(He[A.p]="-="+H()),Te.set([Se,ye],He)),l&&!(vi&&M.end>=cn(_,A)))He=zo(l),Qt=A===Wt,St=H(),nt=parseFloat(Ae(A.a))+ke,!Ue&&he>1&&(Nt=(j?xt.scrollingElement||Lo:_).style,Nt={style:Nt,value:Nt["overflow"+A.a.toUpperCase()]},j&&zo(Mt)["overflow"+A.a.toUpperCase()]!=="scroll"&&(Nt.style["overflow"+A.a.toUpperCase()]="scroll")),Qa(l,Xe,He),Ze=Xr(l),ot=Sn(l,!0),Vt=X&&Vn(_,Qt?yo:Wt)(),h?(ae=[h+A.os2,Pe+ke+Ht],ae.t=Xe,Ce=h===Gt?Pa(l,A)+Pe+ke:0,Ce&&(ae.push(A.d,Ce+Ht),Xe.style.flexBasis!=="auto"&&(Xe.style.flexBasis=Ce+Ht)),Ds(ae),ht&&rt.forEach(function(_t){_t.pin===ht&&_t.vars.pinSpacing!==!1&&(_t._subPinOffset=!0)}),X&&H(je)):(Ce=Pa(l,A),Ce&&Xe.style.flexBasis!=="auto"&&(Xe.style.flexBasis=Ce+Ht)),X&&(yt={top:ot.top+(Qt?St-W:Vt)+Ht,left:ot.left+(Qt?Vt:St-W)+Ht,boxSizing:"border-box",position:"fixed"},yt[ns]=yt["max"+Vs]=Math.ceil(ot.width)+Ht,yt[ss]=yt["max"+Di]=Math.ceil(ot.height)+Ht,yt[Uo]=yt[Uo+xr]=yt[Uo+Sr]=yt[Uo+Cr]=yt[Uo+Tr]="0",yt[Gt]=He[Gt],yt[Gt+xr]=He[Gt+xr],yt[Gt+Sr]=He[Gt+Sr],yt[Gt+Cr]=He[Gt+Cr],yt[Gt+Tr]=He[Gt+Tr],Be=Pd(et,yt,S),go&&H(0)),s?(It=s._initted,Xa(1),s.render(s.duration(),!0,!0),Re=Ae(A.a)-nt+Pe+ke,ge=Math.abs(Pe-Re)>1,X&&ge&&Be.splice(Be.length-2,2),s.render(0,!0,!0),It||s.invalidate(!0),s.parent||s.totalTime(s.totalTime()),Xa(0)):Re=Pe,Nt&&(Nt.value?Nt.style["overflow"+A.a.toUpperCase()]=Nt.value:Nt.style.removeProperty("overflow-"+A.a));else if(p&&H()&&!x)for(ot=p.parentNode;ot&&ot!==Mt;)ot._pinOffset&&(W-=ot._pinOffset,he-=ot._pinOffset),ot=ot.parentNode;Kt&&Kt.forEach(function(_t){return _t.revert(!1,!0)}),M.start=W,M.end=he,ve=Q=go?je:H(),!x&&!go&&!zn&&(ve<je&&H(je),M.scroll.rec=0),M.revert(!1,!0),B=ao(),Ee&&(k=-1,Ee.restart(!0)),so=0,s&&N&&(s._initted||be)&&s.progress()!==be&&s.progress(be||0,!0).render(s.time(),!0,!0),(ut||re!==M.progress||x||f||s&&!s._initted)&&(s&&!N&&(s._initted||re||s.vars.immediateRender!==!1)&&s.totalProgress(x&&W<-.001&&!re?Te.utils.normalize(W,he,0):re,!0),M.progress=ut||(ve-W)/Pe===re?0:re),l&&h&&(Xe._pinOffset=Math.round(M.progress*Re)),de&&de.invalidate(),isNaN(Jt)||(Jt-=Te.getProperty(C,A.p),to-=Te.getProperty(ze,A.p),Yr(C,A,Jt),Yr(Se,A,Jt-(fe||0)),Yr(ze,A,to),Yr(ye,A,to-(fe||0))),ut&&!go&&M.update(),d&&!go&&!pt&&(pt=!0,d(M),pt=!1)}},M.getVelocity=function(){return(H()-Q)/(ao()-lr)*1e3||0},M.endAnimation=function(){er(M.callbackAnimation),s&&(de?de.progress(1):s.paused()?N||er(s,M.direction<0,1):er(s,s.reversed()))},M.labelToScroll=function(G){return s&&s.labels&&(W||M.refresh()||W)+s.labels[G]/s.duration()*Pe||0},M.getTrailing=function(G){var Y=rt.indexOf(M),K=M.direction>0?rt.slice(0,Y).reverse():rt.slice(Y+1);return(Do(G)?K.filter(function(fe){return fe.vars.preventOverlaps===G}):K).filter(function(fe){return M.direction>0?fe.end<=W:fe.start>=he})},M.update=function(G,Y,K){if(!(x&&!K&&!G)){var fe=go===!0?je:M.scroll(),Le=G?0:(fe-W)/Pe,_e=Le<0?0:Le>1?1:Le||0,Ue=M.progress,ut,st,ke,J,tt,Ye,ht,U;if(Y&&(Q=ve,ve=x?H():fe,b&&(Ke=Ve,Ve=s&&!N?s.totalProgress():_e)),y&&l&&!so&&!zr&&Ho&&(!_e&&W<fe+(fe-Q)/(ao()-lr)*y?_e=1e-4:_e===1&&he>fe+(fe-Q)/(ao()-lr)*y&&(_e=.9999)),_e!==Ue&&M.enabled){if(ut=M.isActive=!!_e&&_e<1,st=!!Ue&&Ue<1,Ye=ut!==st,tt=Ye||!!_e!=!!Ue,M.direction=_e>Ue?1:-1,M.progress=_e,tt&&!so&&(ke=_e&&!Ue?0:_e===1?1:Ue===1?2:3,N&&(J=!Ye&&O[ke+1]!=="none"&&O[ke+1]||O[ke],U=s&&(J==="complete"||J==="reset"||J in s))),E&&(Ye||U)&&(U||m||!s)&&(io(E)?E(M):M.getTrailing(E).forEach(function(St){return St.endAnimation()})),N||(de&&!so&&!zr?(de._dp._time-de._start!==de._time&&de.render(de._dp._time-de._start),de.resetTo?de.resetTo("totalProgress",_e,s._tTime/s._tDur):(de.vars.totalProgress=_e,de.invalidate().restart())):s&&s.totalProgress(_e,!!(so&&(B||G)))),l){if(G&&h&&(Xe.style[h+A.os2]=I),!X)Qe(dr(nt+Re*_e));else if(tt){if(ht=!G&&_e>Ue&&he+1>fe&&fe+1>=cn(_,A),S)if(!G&&(ut||ht)){var Ce=Sn(l,!0),He=fe-W;cl(l,Mt,Ce.top+(A===Wt?He:0)+Ht,Ce.left+(A===Wt?0:He)+Ht)}else cl(l,Xe);Ds(ut||ht?Be:Ze),ge&&_e<1&&ut||Qe(nt+(_e===1&&!ht?Re:0))}}b&&!q.tween&&!so&&!zr&&Ee.restart(!0),i&&(Ye||v&&_e&&(_e<1||!Ya))&&Dr(i.targets).forEach(function(St){return St.classList[ut||v?"add":"remove"](i.className)}),a&&!N&&!G&&a(M),tt&&!so?(N&&(U&&(J==="complete"?s.pause().totalProgress(1):J==="reset"?s.restart(!0).pause():J==="restart"?s.restart(!0):s[J]()),a&&a(M)),(Ye||!Ya)&&(c&&Ye&&ps(M,c),Z[ke]&&ps(M,Z[ke]),v&&(_e===1?M.kill(!1,1):Z[ke]=0),Ye||(ke=_e===1?1:3,Z[ke]&&ps(M,Z[ke]))),P&&!ut&&Math.abs(M.getVelocity())>(ur(P)?P:2500)&&(er(M.callbackAnimation),de?de.progress(1):er(s,J==="reverse"?1:!_e,1))):N&&a&&!so&&a(M)}if(Oe){var ot=x?fe/x.duration()*(x._caScrollDist||0):fe;V(ot+(C._isFlipped?1:0)),Oe(ot)}lt&&lt(-fe/x.duration()*(x._caScrollDist||0))}},M.enable=function(G,Y){M.enabled||(M.enabled=!0,Yt(_,"resize",pr),j||Yt(_,"scroll",ms),ne&&Yt(e,"refreshInit",ne),G!==!1&&(M.progress=re=0,ve=Q=k=H()),Y!==!1&&M.refresh())},M.getTween=function(G){return G&&q?q.tween:de},M.setPositions=function(G,Y,K,fe){if(x){var Le=x.scrollTrigger,_e=x.duration(),Ue=Le.end-Le.start;G=Le.start+Ue*G/_e,Y=Le.start+Ue*Y/_e}M.refresh(!1,!1,{start:el(G,K&&!!M._startClamp),end:el(Y,K&&!!M._endClamp)},fe),M.update()},M.adjustPinSpacing=function(G){if(ae&&G){var Y=ae.indexOf(A.d)+1;ae[Y]=parseFloat(ae[Y])+G+Ht,ae[1]=parseFloat(ae[1])+G+Ht,Ds(ae)}},M.disable=function(G,Y){if(G!==!1&&M.revert(!0,!0),M.enabled&&(M.enabled=M.isActive=!1,Y||de&&de.pause(),je=0,se&&(se.uncache=1),ne&&Xt(e,"refreshInit",ne),Ee&&(Ee.pause(),q.tween&&q.tween.kill()&&(q.tween=0)),!j)){for(var K=rt.length;K--;)if(rt[K].scroller===_&&rt[K]!==M)return;Xt(_,"resize",pr),j||Xt(_,"scroll",ms)}},M.kill=function(G,Y){M.disable(G,Y),de&&!Y&&de.kill(),u&&delete yi[u];var K=rt.indexOf(M);K>=0&&rt.splice(K,1),K===fo&&va>0&&fo--,K=0,rt.forEach(function(fe){return fe.scroller===M.scroller&&(K=1)}),K||go||zn||(M.scroll.rec=0),s&&(s.scrollTrigger=null,G&&s.revert({kill:!1}),Y||s.kill()),Se&&[Se,ye,C,ze].forEach(function(fe){return fe.parentNode&&fe.parentNode.removeChild(fe)}),Ar===M&&(Ar=0),l&&(se&&(se.uncache=1),K=0,rt.forEach(function(fe){return fe.pin===l&&K++}),K||(se.spacer=0)),o.onKill&&o.onKill(M)},rt.push(M),M.enable(!1,!1),ct&&ct(M),s&&s.add&&!Pe){var Ge=M.update;M.update=function(){M.update=Ge,it.cache++,W||he||M.refresh()},Te.delayedCall(.01,M.update),Pe=.01,W=he=0}else M.refresh();l&&xd()},e.register=function(o){return xs||(Te=o||Vc(),Wc()&&window.document&&e.enable(),xs=cr),xs},e.defaults=function(o){if(o)for(var s in o)Vr[s]=o[s];return Vr},e.disable=function(o,s){cr=0,rt.forEach(function(a){return a[s?"kill":"disable"](o)}),Xt(at,"wheel",ms),Xt(xt,"scroll",ms),clearInterval(Ur),Xt(xt,"touchcancel",rn),Xt(Mt,"touchstart",rn),Hr(Xt,xt,"pointerdown,touchstart,mousedown",tl),Hr(Xt,xt,"pointerup,touchend,mouseup",ol),Aa.kill(),$r(Xt);for(var r=0;r<it.length;r+=3)Wr(Xt,it[r],it[r+1]),Wr(Xt,it[r],it[r+2])},e.enable=function(){if(at=window,xt=document,Lo=xt.documentElement,Mt=xt.body,Te){if(Dr=Te.utils.toArray,wr=Te.utils.clamp,gi=Te.core.context||rn,Xa=Te.core.suppressOverwrites||rn,Ii=at.history.scrollRestoration||"auto",bi=at.pageYOffset||0,Te.core.globals("ScrollTrigger",e),Mt){cr=1,Fs=document.createElement("div"),Fs.style.height="100vh",Fs.style.position="absolute",t0(),vd(),Ot.register(Te),e.isTouch=Ot.isTouch,Dn=Ot.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),fi=Ot.isTouch===1,Yt(at,"wheel",ms),ki=[at,xt,Lo,Mt],Te.matchMedia?(e.matchMedia=function(d){var m=Te.matchMedia(),p;for(p in d)m.add(p,d[p]);return m},Te.addEventListener("matchMediaInit",function(){Jc(),Ni()}),Te.addEventListener("matchMediaRevert",function(){return Kc()}),Te.addEventListener("matchMedia",function(){ts(0,1),cs("matchMedia")}),Te.matchMedia().add("(orientation: portrait)",function(){return Za(),Za})):console.warn("Requires GSAP 3.11.0 or later"),Za(),Yt(xt,"scroll",ms);var o=Mt.hasAttribute("style"),s=Mt.style,r=s.borderTopStyle,a=Te.core.Animation.prototype,i,u;for(a.revert||Object.defineProperty(a,"revert",{value:function(){return this.time(-.01,!0)}}),s.borderTopStyle="solid",i=Sn(Mt),Wt.m=Math.round(i.top+Wt.sc())||0,yo.m=Math.round(i.left+yo.sc())||0,r?s.borderTopStyle=r:s.removeProperty("border-top-style"),o||(Mt.setAttribute("style",""),Mt.removeAttribute("style")),Ur=setInterval(rl,250),Te.delayedCall(.5,function(){return zr=0}),Yt(xt,"touchcancel",rn),Yt(Mt,"touchstart",rn),Hr(Yt,xt,"pointerdown,touchstart,mousedown",tl),Hr(Yt,xt,"pointerup,touchend,mouseup",ol),mi=Te.utils.checkPrefix("transform"),ya.push(mi),xs=ao(),Aa=Te.delayedCall(.2,ts).pause(),Cs=[xt,"visibilitychange",function(){var d=at.innerWidth,m=at.innerHeight;xt.hidden?(Qi=d,Ki=m):(Qi!==d||Ki!==m)&&pr()},xt,"DOMContentLoaded",ts,at,"load",ts,at,"resize",pr],$r(Yt),rt.forEach(function(d){return d.enable(0,1)}),u=0;u<it.length;u+=3)Wr(Xt,it[u],it[u+1]),Wr(Xt,it[u],it[u+2])}else if(xt){var c=function d(){e.enable(),xt.removeEventListener("DOMContentLoaded",d)};xt.addEventListener("DOMContentLoaded",c)}}},e.config=function(o){"limitCallbacks"in o&&(Ya=!!o.limitCallbacks);var s=o.syncInterval;s&&clearInterval(Ur)||(Ur=s)&&setInterval(rl,s),"ignoreMobileResize"in o&&(fi=e.isTouch===1&&o.ignoreMobileResize),"autoRefreshEvents"in o&&($r(Xt)||$r(Yt,o.autoRefreshEvents||"none"),zc=(o.autoRefreshEvents+"").indexOf("resize")===-1)},e.scrollerProxy=function(o,s){var r=Co(o),a=it.indexOf(r),i=is(r);~a&&it.splice(a,i?6:2),s&&(i?un.unshift(at,s,Mt,s,Lo,s):un.unshift(r,s))},e.clearMatchMedia=function(o){rt.forEach(function(s){return s._ctx&&s._ctx.query===o&&s._ctx.kill(!0,!0)})},e.isInViewport=function(o,s,r){var a=(Do(o)?Co(o):o).getBoundingClientRect(),i=a[r?ns:ss]*s||0;return r?a.right-i>0&&a.left+i<at.innerWidth:a.bottom-i>0&&a.top+i<at.innerHeight},e.positionInViewport=function(o,s,r){Do(o)&&(o=Co(o));var a=o.getBoundingClientRect(),i=a[r?ns:ss],u=s==null?i/2:s in Ea?Ea[s]*i:~s.indexOf("%")?parseFloat(s)*i/100:parseFloat(s)||0;return r?(a.left+u)/at.innerWidth:(a.top+u)/at.innerHeight},e.killAll=function(o){if(rt.slice(0).forEach(function(r){return r.vars.id!=="ScrollSmoother"&&r.kill()}),o!==!0){var s=ls.killAll||[];ls={},s.forEach(function(r){return r()})}},e})();Je.version="3.15.1";Je.saveStyles=function(e){return e?Dr(e).forEach(function(t){if(t&&t.style){var n=Fo.indexOf(t);n>=0&&Fo.splice(n,5),Fo.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),Te.core.getCache(t),gi())}}):Fo};Je.revert=function(e,t){return Ni(!e,t)};Je.create=function(e,t){return new Je(e,t)};Je.refresh=function(e){return e?pr(!0):(xs||Je.register())&&ts(!0)};Je.update=function(e){return++it.cache&&kn(e===!0?2:0)};Je.clearScrollMemory=e0;Je.maxScroll=function(e,t){return cn(e,t?yo:Wt)};Je.getScrollFunc=function(e,t){return Vn(Co(e),t?yo:Wt)};Je.getById=function(e){return yi[e]};Je.getAll=function(){return rt.filter(function(e){return e.vars.id!=="ScrollSmoother"})};Je.isScrolling=function(){return!!Ho};Je.snapDirectional=Li;Je.addEventListener=function(e,t){var n=ls[e]||(ls[e]=[]);~n.indexOf(t)||n.push(t)};Je.removeEventListener=function(e,t){var n=ls[e],o=n&&n.indexOf(t);o>=0&&n.splice(o,1)};Je.batch=function(e,t){var n=[],o={},s=t.interval||.016,r=t.batchMax||1e9,a=function(c,d){var m=[],p=[],l=Te.delayedCall(s,function(){d(m,p),m=[],p=[]}).pause();return function(h){m.length||l.restart(!0),m.push(h.trigger),p.push(h),r<=m.length&&l.progress(1)}},i;for(i in t)o[i]=i.substr(0,2)==="on"&&io(t[i])&&i!=="onRefreshInit"?a(i,t[i]):t[i];return io(r)&&(r=r(),Yt(Je,"refresh",function(){return r=t.batchMax()})),Dr(e).forEach(function(u){var c={};for(i in o)c[i]=o[i];c.trigger=u,n.push(Je.create(c))}),n};var ul=function(t,n,o,s){return n>s?t(s):n<0&&t(0),o>s?(s-n)/(o-n):o<0?n/(n-o):1},Ka=function e(t,n){n===!0?t.style.removeProperty("touch-action"):t.style.touchAction=n===!0?"auto":n?"pan-"+n+(Ot.isTouch?" pinch-zoom":""):"none",t===Lo&&e(Mt,n)},qr={auto:1,scroll:1},kd=function(t){var n=t.event,o=t.target,s=t.axis,r=(n.changedTouches?n.changedTouches[0]:n).target,a=r._gsap||Te.core.getCache(r),i=ao(),u;if(!a._isScrollT||i-a._isScrollT>2e3){for(;r&&r!==Mt&&(r.scrollHeight<=r.clientHeight&&r.scrollWidth<=r.clientWidth||!(qr[(u=zo(r)).overflowY]||qr[u.overflowX]));)r=r.parentNode;a._isScroll=r&&r!==o&&!is(r)&&(qr[(u=zo(r)).overflowY]||qr[u.overflowX]),a._isScrollT=i}(a._isScroll||s==="x")&&(n.stopPropagation(),n._gsapAllow=!0)},n0=function(t,n,o,s){return Ot.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:n,onWheel:s=s&&kd,onPress:s,onDrag:s,onScroll:s,onEnable:function(){return o&&Yt(xt,Ot.eventTypes[0],hl,!1,!0)},onDisable:function(){return Xt(xt,Ot.eventTypes[0],hl,!0)}})},Id=/(input|label|select|textarea)/i,pl,hl=function(t){var n=Id.test(t.target.tagName);(n||pl)&&(t._gsapAllow=!0,pl=n)},Rd=function(t){Kn(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var n=t,o=n.normalizeScrollX,s=n.momentum,r=n.allowNestedScroll,a=n.onRelease,i,u,c=Co(t.target)||Lo,d=Te.core.globals().ScrollSmoother,m=d&&d.get(),p=Dn&&(t.content&&Co(t.content)||m&&t.content!==!1&&!m.smooth()&&m.content()),l=Vn(c,Wt),h=Vn(c,yo),f=1,y=(Ot.isTouch&&at.visualViewport?at.visualViewport.scale*at.visualViewport.width:at.outerWidth)/at.innerWidth,g=0,w=io(s)?function(){return s(i)}:function(){return s||2.8},v,b,S=n0(c,t.type,!0,r),T=function(){return b=!1},x=rn,P=rn,E=function(){u=cn(c,Wt),P=wr(Dn?1:0,u),o&&(x=wr(0,cn(c,yo))),v=rs},A=function(){p._gsap.y=dr(parseFloat(p._gsap.y)+l.offset)+"px",p.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(p._gsap.y)+", 0, 1)",l.offset=l.cacheID=0},N=function(){if(b){requestAnimationFrame(T);var te=dr(i.deltaY/2),z=P(l.v-te);if(p&&z!==l.v+l.offset){l.offset=z-l.v;var M=dr((parseFloat(p&&p._gsap.y)||0)-l.offset);p.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+M+", 0, 1)",p._gsap.y=M+"px",l.cacheID=it.cache,kn()}return!0}l.offset&&A(),b=!0},_,$,j,X,Z=function(){E(),_.isActive()&&_.vars.scrollY>u&&(l()>u?_.progress(1)&&l(u):_.resetTo("scrollY",u))};return p&&Te.set(p,{y:"+=0"}),t.ignoreCheck=function(O){return Dn&&O.type==="touchmove"&&N()||f>1.05&&O.type!=="touchstart"||i.isGesturing||O.touches&&O.touches.length>1},t.onPress=function(){b=!1;var O=f;f=dr((at.visualViewport&&at.visualViewport.scale||1)/y),_.pause(),O!==f&&Ka(c,f>1.01?!0:o?!1:"x"),$=h(),j=l(),E(),v=rs},t.onRelease=t.onGestureStart=function(O,te){if(l.offset&&A(),!te)X.restart(!0);else{it.cache++;var z=w(),M,ne;o&&(M=h(),ne=M+z*.05*-O.velocityX/.227,z*=ul(h,M,ne,cn(c,yo)),_.vars.scrollX=x(ne)),M=l(),ne=M+z*.05*-O.velocityY/.227,z*=ul(l,M,ne,cn(c,Wt)),_.vars.scrollY=P(ne),_.invalidate().duration(z).play(.01),(Dn&&_.vars.scrollY>=u||M>=u-1)&&Te.to({},{onUpdate:Z,duration:z})}a&&a(O)},t.onWheel=function(){_._ts&&_.pause(),ao()-g>1e3&&(v=0,g=ao())},t.onChange=function(O,te,z,M,ne){if(rs!==v&&E(),te&&o&&h(x(M[2]===te?$+(O.startX-O.x):h()+te-M[1])),z){l.offset&&A();var ce=ne[2]===z,L=ce?j+O.startY-O.y:l()+z-ne[1],k=P(L);ce&&L!==k&&(j+=k-L),l(k)}(z||te)&&kn()},t.onEnable=function(){Ka(c,o?!1:"x"),Je.addEventListener("refresh",Z),Yt(at,"resize",Z),l.smooth&&(l.target.style.scrollBehavior="auto",l.smooth=h.smooth=!1),S.enable()},t.onDisable=function(){Ka(c,!0),Xt(at,"resize",Z),Je.removeEventListener("refresh",Z),S.kill()},t.lockAxis=t.lockAxis!==!1,i=new Ot(t),i.iOS=Dn,Dn&&!l()&&l(1),Dn&&Te.ticker.add(rn),X=i._dc,_=Te.to(i,{ease:"power4",paused:!0,inherit:!1,scrollX:o?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:o0(l,l(),function(){return _.pause()})},onUpdate:kn,onComplete:X.vars.onComplete}),i};Je.sort=function(e){if(io(e))return rt.sort(e);var t=at.pageYOffset||0;return Je.getAll().forEach(function(n){return n._sortY=n.trigger?t+n.trigger.getBoundingClientRect().top:n.start+at.innerHeight}),rt.sort(e||function(n,o){return(n.vars.refreshPriority||0)*-1e6+(n.vars.containerAnimation?1e6:n._sortY)-((o.vars.containerAnimation?1e6:o._sortY)+(o.vars.refreshPriority||0)*-1e6)})};Je.observe=function(e){return new Ot(e)};Je.normalizeScroll=function(e){if(typeof e>"u")return mo;if(e===!0&&mo)return mo.enable();if(e===!1){mo&&mo.kill(),mo=e;return}var t=e instanceof Ot?e:Rd(e);return mo&&mo.target===t.target&&mo.kill(),is(t.target)&&(mo=t),t};Je.core={_getVelocityProp:hi,_inputObserver:n0,_scrollers:it,_proxies:un,bridge:{ss:function(){Ho||cs("scrollStart"),Ho=ao()},ref:function(){return so}}};Vc()&&Te.registerPlugin(Je);const ro=[.23,.37,.495,.62,.755,.89,1.01],_d=.019,Zr=.765,Qr=.89,ml=.628,fl=.748,qt=[{id:"scene-1",role:"identity",chapter:"01",label:"Identity",start:0,end:.11,headline:{before:"Răzvan-Claudiu ",italic:"Cosma"},copy:["Machine Learning, Computer Vision & Scalable Systems — MSc Informatics at TUM."]},{id:"scene-2",role:"architecture",chapter:"02",label:"Architecture",start:.11,end:.23,morphStart:.205,morphEnd:.26,headline:{before:"Built from ",italic:"First",after:" Principles"},copy:["From low-level FPGA logic and C++ rendering pipelines to Vision Transformers and distributed microservices."]},{id:"scene-3",role:"trajectory",chapter:"03",label:"Trajectory",start:.23,end:.37,morphStart:.345,morphEnd:.4,headline:{before:"Education & ",italic:"Experience"},copy:["Graduate ML studies at TUM following production engineering at NTT DATA and Bosch Romania."]},{id:"scene-4",role:"research",chapter:"04",label:"Research",start:.37,end:.495,morphStart:.47,morphEnd:.525,headline:{before:"Seeing in ",italic:"Three",after:" Dimensions"},copy:["ResUNet perceptual reconstruction and fine-tuned DINOv3 Vision Transformer segmentation power longitudinal volumetric drusen evolution tracking.","Research paper presented at IEEE ICASC 2026 and proposed for publication in IEEE Xplore."]},{id:"scene-5",role:"systems",chapter:"05",label:"Systems",start:.495,end:.62,morphStart:.595,morphEnd:.65,headline:{before:"From Silicon to ",italic:"Cloud"},copy:["FastAPI, PostgreSQL, RabbitMQ, WebSockets, and local Phi-3 microservices paired with MIMIC-III clinical XGBoost.","VHDL FPGA MMX SIMD datapaths, Point-Quadtree routing, and C++/OpenGL real-time engines."]},{id:"scene-6",role:"onlychuds",chapter:"06",label:"OnlyChuds",start:.62,end:.755,morphStart:.73,morphEnd:.785,headline:{before:"The OnlyChuds ",italic:"Collective"},copy:["Independent engineering trio with Sebastian Duica and Cosmin Tianu spanning quant trading, security simulations, and agentic AI.","Podiums include 1st & 2nd at HRT × muniQuant, 3rd at START Hack Munich, and Takt at CSEE × OpenAI."]},{id:"scene-7",role:"works",chapter:"07",label:"Works",start:.755,end:.89,morphStart:.865,morphEnd:.922,headline:{before:"Selected ",italic:"Works"},copy:["Six engineered systems across medical imaging, distributed cloud, explainable ML, and graphics. Select any plate to inspect."]},{id:"scene-8",role:"horizon",chapter:"08",label:"Horizon",start:.89,end:1,headline:{before:"Recognition & ",italic:"Next"},copy:["Podiums at HRT × muniQuant, START Hack Munich, TUM.ai BMW Finale, and TU Sofia, alongside IEEE ICASC 2026 and engineering volunteering."]}],s0=[{index:"01",title:"ML & Computer Vision",detail:"PyTorch, DINOv3, GenAI, XGBoost",side:"left"},{index:"02",title:"Backend & Cloud",detail:"FastAPI, Spring Boot, RabbitMQ, AWS, K8s",side:"right"},{index:"03",title:"Systems & Hardware",detail:"C/C++, VHDL FPGA, OpenGL, Embedded",side:"left"},{index:"04",title:"Applied Research",detail:"TUM MSc · IEEE ICASC 2026 · 3D OCT",side:"right"}],Bi=[{id:"tum-msc",period:"Oct. 2026 – Aug. 2028",organization:"Technical University of Munich",role:"MSc in Informatics",detail:"Machine Learning & Data Analysis",side:"left",progressCenter:.258},{id:"ntt-data",period:"Dec. 2025 – Jun. 2026",organization:"NTT DATA Romania",role:"Software Developer",detail:"Spring Boot REST APIs · Led a team of 4 interns",side:"right",progressCenter:.288},{id:"bosch",period:"Aug. 2025 – Oct. 2025",organization:"Bosch Romania",role:"Software Developer",detail:"80% faster Python pipelines, Flask/SQL & dashboards",side:"left",progressCenter:.318},{id:"tucn-porto",period:"Oct. 2022 – Jul. 2026",organization:"TUCN & University of Porto",role:"BEng CS & Erasmus",detail:"Computer Science, IT & Distributed Systems",side:"right",progressCenter:.346}],Oi=[{indexLabel:"01",badge:"1st HRT",title:"Aluminium Bot",projectId:"onlychuds-aluminium-trading-bot",nodeIndex:2},{indexLabel:"02",badge:"2nd HRT",title:"Algo Arena",projectId:"onlychuds-hrt-algo-arena",nodeIndex:2},{indexLabel:"03",badge:"3rd START",title:"Social Honeypot",projectId:"onlychuds-agentic-social-honey-pot",nodeIndex:1},{indexLabel:"04",badge:"OpenAI",title:"Takt Engine",projectId:"onlychuds-takt-engine",nodeIndex:0}],r0=["1st & 2nd · HRT × muniQuant (Dec. 2026)","3rd · START Hack Munich (2026)","TUM.ai EHL Finale · BMW Group (Oct. 2026)","IEEE ICASC 2026 · OCT Paper","Best Project · TU Sofia (Nov. 2025)","Innovation Labs Accelerator (Mar. 2024)","JunctionX · CCC · FTC Robotics","ESN Cluj & NASA Space Apps"],gl="./cv/Razvan-Claudiu-Cosma-CV.pdf",Fd="./cv/Razvan-Claudiu-Cosma-CV.pdf#view=FitH&toolbar=0&navpanes=0",vl="./cv/Razvan-Claudiu-Cosma-CV-preview.png",Dd="Razvan-Claudiu-Cosma-CV.pdf",Ld=["a[href]","button:not([disabled])","input:not([disabled])","select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(", ");function Nd(){return`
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
            href="${gl}"
            download="${Dd}"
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
            href="${gl}"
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
          data="${Fd}"
          type="application/pdf"
          aria-label="Răzvan-Claudiu Cosma Curriculum Vitae PDF preview"
        >
          <img
            class="cv-preview-image"
            src="${vl}"
            alt="Răzvan-Claudiu Cosma Curriculum Vitae (1 page)"
          />
        </object>
        <img
          class="cv-preview-image cv-preview-image--mobile"
          src="${vl}"
          alt="Răzvan-Claudiu Cosma Curriculum Vitae (1 page)"
        />
      </div>
    </div>
  `}function yl(e){return Array.from(e.querySelectorAll(Ld)).filter(t=>!t.hasAttribute("disabled")&&t.getAttribute("aria-hidden")!=="true")}function Bd(e){let t=!1,n=null;const o=()=>e.querySelector(".cv-modal"),s=()=>{if(!t)return;t=!1,document.removeEventListener("keydown",r),document.removeEventListener("focusin",a),e.removeAttribute("data-modal-open"),e.innerHTML="",document.querySelector('[data-modal-open="true"]')||document.body.classList.remove("modal-open");const c=n;n=null,c&&c.isConnected&&c.focus({preventScroll:!0})},r=c=>{if(!t)return;if(c.key==="Escape"){c.preventDefault(),s();return}if(c.key!=="Tab")return;const d=o();if(!d)return;const m=yl(d);if(m.length===0){c.preventDefault(),d.focus({preventScroll:!0});return}const p=m[0],l=m[m.length-1],h=document.activeElement;if(c.shiftKey){(h===p||h===d||!d.contains(h))&&(c.preventDefault(),l.focus({preventScroll:!0}));return}(h===l||!d.contains(h))&&(c.preventDefault(),p.focus({preventScroll:!0}))},a=c=>{if(!t)return;const d=o();d&&c.target instanceof Node&&!d.contains(c.target)&&(yl(d)[0]??d).focus({preventScroll:!0})};return e.addEventListener("click",c=>{if(!t||!(c.target instanceof Element))return;const d=c.target.closest('[data-close-cv-modal="true"]');d&&e.contains(d)&&s()}),{open:()=>{var m;t||(n=document.activeElement instanceof HTMLElement?document.activeElement:null),t=!0,e.innerHTML=Nd(),e.setAttribute("data-modal-open","true"),document.body.classList.add("modal-open"),document.addEventListener("keydown",r),document.addEventListener("focusin",a);const c=e.querySelector(".cv-modal-btn-primary"),d=o();(m=c??d)==null||m.focus({preventScroll:!0})},close:s,isOpen:()=>t}}function bl(e){const t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="fixed",t.style.top="0",t.style.left="-9999px",t.style.opacity="0",document.body.appendChild(t),t.focus(),t.select(),t.setSelectionRange(0,e.length);let n=!1;try{n=document.execCommand("copy")}catch{n=!1}return document.body.removeChild(t),n}function Od(e,t){const n=e.querySelector(".timeline-toggle-label, .toggle-label, [data-toggle-label], span");if(n){n.textContent=t;return}const o=Array.from(e.childNodes).find(s=>s.nodeType===Node.TEXT_NODE&&(s.nodeValue??"").trim().length>0);if(o&&e.children.length>0){o.nodeValue=`${t} `;return}e.textContent=t}function Kr(e,t,n){return Math.max(t,Math.min(n,e))}function Gd(e){const t=window.matchMedia("(pointer: fine)"),n=window.matchMedia("(prefers-reduced-motion: reduce)");if(!t.matches||n.matches)return;const o=new Set([...Array.from(e.querySelectorAll(".cv-action-btn, .chrome-btn")),...Array.from(document.querySelectorAll(".cv-action-btn, .chrome-btn"))]),s=4.5;o.forEach(r=>{let a=null,i=0,u=0,c=0;const d=()=>{if(i=0,!a||a.width===0||a.height===0)return;const p=Kr((u-(a.left+a.width/2))/(a.width/2),-1,1),l=Kr((c-(a.top+a.height/2))/(a.height/2),-1,1),h=Kr(p*s,-5,5),f=Kr(l*s,-5,5);r.style.transform=`translate3d(${h.toFixed(2)}px,${f.toFixed(2)}px,0)`},m=()=>{i!==0&&(window.cancelAnimationFrame(i),i=0),a=null,r.classList.remove("is-magnetic-tracking"),r.style.transitionProperty="",r.style.transform=""};r.addEventListener("mouseenter",()=>{!t.matches||n.matches||(a=r.getBoundingClientRect(),r.classList.add("is-magnetic-tracking"),r.style.transitionProperty="background-color, border-color, color")}),r.addEventListener("mousemove",p=>{if(!t.matches||n.matches){m();return}a||(a=r.getBoundingClientRect(),r.classList.add("is-magnetic-tracking"),r.style.transitionProperty="background-color, border-color, color"),u=p.clientX,c=p.clientY,i===0&&(i=window.requestAnimationFrame(d))},{passive:!0}),r.addEventListener("mouseleave",m),r.addEventListener("blur",m)})}function Ud(e,t,n){var w;const o=Array.from(e.querySelectorAll(".copy-email-btn")),s=e.querySelector(".copy-feedback");let r;o.forEach(v=>{v.addEventListener("click",async()=>{const b=v.dataset.email??v.getAttribute("data-email")??"";if(b){if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")try{await navigator.clipboard.writeText(b)}catch{bl(b)}else bl(b);s&&(s.hasAttribute("aria-live")||s.setAttribute("aria-live","polite"),s.textContent="Email copied to clipboard",r!==void 0&&window.clearTimeout(r),r=window.setTimeout(()=>{s.textContent="",r=void 0},2400))}})}),Array.from(e.querySelectorAll(".print-cv-btn")).forEach(v=>{v.addEventListener("click",()=>{n?n():window.print()})});const i=e.querySelector("#cv-timeline")??e,u=Array.from(i.querySelectorAll("[data-timeline-filter]")),c=Array.from(i.querySelectorAll(".timeline-entry")),d=Array.from(i.querySelectorAll(".timeline-group")),m=Array.from(i.querySelectorAll(".timeline-group-heading")).filter(v=>!v.closest(".timeline-group"));u.forEach(v=>{v.addEventListener("click",()=>{const b=(v.dataset.timelineFilter??"all").trim().toLowerCase();u.forEach(S=>{const T=S===v;S.setAttribute("aria-pressed",T?"true":"false"),S.classList.toggle("is-active",T)}),c.forEach(S=>{const T=(S.dataset.timelineKind??S.dataset.kind??"").trim().toLowerCase(),P=!(b==="all"||T===b);S.hidden!==P&&(S.hidden=P)}),d.forEach(S=>{const P=!Array.from(S.querySelectorAll(".timeline-entry")).some(E=>!E.hidden);S.hidden!==P&&(S.hidden=P)}),m.forEach(S=>{const T=(S.dataset.timelineKind??S.dataset.kind??"").trim().toLowerCase(),x=b!=="all"&&T.length>0&&T!==b;S.hidden!==x&&(S.hidden=x)})})}),Array.from(e.querySelectorAll(".timeline-toggle")).forEach(v=>{v.addEventListener("click",()=>{const S=!(v.getAttribute("aria-expanded")==="true");v.setAttribute("aria-expanded",String(S));const T=v.getAttribute("aria-controls");if(T){const x=e.querySelector(`#${CSS.escape(T)}`)??document.getElementById(T);x&&(x.hidden=!S)}Od(v,S?"Hide details":"Show details")})});const l=e.querySelector("#cv-projects"),h=l?Array.from(l.querySelectorAll("[data-project-filter]")):[],f=l?Array.from(l.querySelectorAll(".project-entry")):[],y=l?l.querySelector("[data-project-count], [data-projects-count], #project-count, .project-count, .projects-count"):null,g=((w=y==null?void 0:y.textContent)==null?void 0:w.trim())??"";h.forEach(v=>{v.addEventListener("click",()=>{const b=(v.dataset.projectFilter??"all").trim(),S=b.toLowerCase();h.forEach(x=>{const P=x===v;x.setAttribute("aria-pressed",P?"true":"false"),x.classList.toggle("is-active",P)});let T=0;if(f.forEach(x=>{const P=(x.dataset.category??"").trim(),E=S==="all"||P===b||P.toLowerCase()===S,A=!E;x.hidden!==A&&(x.hidden=A),E&&(T+=1)}),y){const x=f.length,P=T===1?"project":"projects",E=x===1?"project":"projects";y.dataset.count=String(T),/^\d+$/.test(g)?y.textContent=String(T):/\bof\b/i.test(g)?y.textContent=`Showing ${T} of ${x} ${E}`:/^showing\b/i.test(g)?y.textContent=T===x?`Showing ${T} ${P}`:`Showing ${T} of ${x} ${P}`:y.textContent=T===x?`${T} ${P}`:`${T} of ${x} ${P}`}})}),e.addEventListener("click",v=>{const b=v.target;if(!(b instanceof Element))return;const S=b.closest("[data-open-project]");if(!S||!e.contains(S))return;const T=S.dataset.openProject??S.getAttribute("data-open-project");T&&t(T)}),Gd(e)}const xo={tagline:"Machine Learning, Computer Vision & Scalable Systems — MSc Informatics at TUM.",location:"Munich, Germany / Cluj-Napoca, Romania",email:"razvicosma@icloud.com",phonePrintOnly:"+40 724 966 977",githubUrl:"https://github.com/razvicosma",siteUrl:"https://razvicosma.github.io",linkedinUrl:"https://linkedin.com/in/razvicosma"},Ml=[{id:"tum-msc",kind:"education",organization:"Technical University of Munich",roleOrDegree:"MSc in Informatics — Machine Learning & Data Analysis",period:"Oct. 2026 – Aug. 2028",location:"Munich, Germany",logo:"./logos/tum.png",logoAlt:"Technical University of Munich logo",summary:"Graduate studies focused on statistical machine learning, computer vision, and large-scale data analysis.",highlights:["Specializing in Machine Learning and Data Analysis within the Informatics graduate track."],expandedByDefault:!1},{id:"ntt-data",kind:"experience",organization:"NTT DATA Romania",roleOrDegree:"Software Developer",period:"Dec. 2025 – Jun. 2026",location:"Cluj-Napoca, Romania",logo:"./logos/ntt.png",logoAlt:"NTT DATA Romania logo",summary:"Backend-focused software engineering across enterprise Spring Boot REST APIs, Agile SDLC delivery, and intern team leadership.",highlights:["Led a team of 4 interns during project delivery, managing task distribution, Agile workflow execution, and code reviews.","Built a REST API from scratch using Spring Boot in an Agile team, collaborating via Git and documenting endpoints with Swagger.","Completed intensive hands-on training across the full SDLC, covering Frontend development, QA practices, and Mainframe systems.","Studied enterprise architecture patterns and legacy system workflows prior to transitioning into a specialized backend role."],expandedByDefault:!0},{id:"tu-sofia",kind:"education",organization:"Technical University of Sofia",roleOrDegree:"Blended Intensive Program — AI & Cybersecurity",period:"Nov. 2025",location:"Sofia, Bulgaria",logo:"./logos/sofia.png",logoAlt:"Technical University of Sofia logo",summary:"Intensive European exchange program focused on applied artificial intelligence and security engineering.",highlights:["Earned the Best Project Award for a multicultural BERT-based spam detection model."],expandedByDefault:!1},{id:"bosch-ro",kind:"experience",organization:"Bosch Romania",roleOrDegree:"Software Developer",period:"Aug. 2025 – Oct. 2025",location:"Cluj-Napoca, Romania",logo:"./logos/bosch.png",logoAlt:"Bosch Romania logo",summary:"Data automation, internal web tooling, and operational reliability for distributed manufacturing stations.",highlights:["Authored Python automation scripts to gather and centralize data from distributed stations, reducing processing time by 80%.","Built a Python/Flask application backed by SQL to migrate legacy spreadsheet workflows into a scalable relational database.","Developed an interactive data visualization dashboard providing clear chart views of migrated relational data.","Implemented automated endpoint operational monitoring to track equipment health and catch failures before causing downtime."],expandedByDefault:!0},{id:"u-porto",kind:"education",organization:"University of Porto",roleOrDegree:"Erasmus Mobility — BSc CS / BEng Informatics & Computing Engineering",period:"Feb. 2025 – Jul. 2025",location:"Porto, Portugal",logo:"./logos/porto.png",logoAlt:"University of Porto logo",summary:"Semester-long Erasmus+ academic exchange in computer science and informatics engineering.",highlights:["Completed upper-division coursework across computer science, distributed systems, and software engineering."],expandedByDefault:!1},{id:"tucn-beng",kind:"education",organization:"Technical University of Cluj-Napoca",roleOrDegree:"BEng in Computer Science & Information Technology",period:"Oct. 2022 – Jul. 2026",location:"Cluj-Napoca, Romania",logo:"./logos/utcn.png",logoAlt:"Technical University of Cluj-Napoca logo",summary:"Undergraduate engineering degree spanning algorithms, computer architecture, operating systems, and applied AI.",highlights:["Bachelor thesis focused on 3D OCT retinal drusen evolution tracking with ResUNet segmentation and DINOv3 representations.","Research paper based on the bachelor thesis presented at IEEE ICASC 2026 and proposed for publication in IEEE Xplore."],expandedByDefault:!1}],Gi=[{indexLabel:"01",projectId:"oct-3d-drusen",shortTitle:"3D OCT Drusen Tracking",subtitle:"Thesis · ResUNet + DINOv3",category:"ML & AI"},{indexLabel:"02",projectId:"energy-management-system",shortTitle:"Energy Mgmt System",subtitle:"Microservices · FastAPI + Phi-3",category:"Backend & Full-Stack"},{indexLabel:"03",projectId:"icu-los-predictor",shortTitle:"ICU Length of Stay",subtitle:"MIMIC-III · XGBoost + LIME",category:"ML & AI"},{indexLabel:"04",projectId:"ride-sharing-app",shortTitle:"Ride Sharing Platform",subtitle:"Point Quadtree · Spring + Vaadin",category:"Backend & Full-Stack"},{indexLabel:"05",projectId:"fpga-mmx-embedded",shortTitle:"FPGA MMX & Embedded",subtitle:"VHDL SIMD + C++ Robotics",category:"Systems & Graphics"},{indexLabel:"06",projectId:"tropical-grandprix",shortTitle:"Tropical GrandPrix",subtitle:"C++ · OpenGL + Blender",category:"Systems & Graphics"}],a0=[{id:"oct-3d-drusen",title:"3D OCT Drusen Evolution Tracking",shortTitle:"3D OCT Drusen Tracking",category:"ML & AI",context:"BEng Thesis · Medical Computer Vision · IEEE ICASC 2026",stack:["Python","PyTorch","ResUNet","DINOv3","3D Visualization"],summary:"Deep learning pipeline combining retinal layer/drusen segmentation and 3D reconstruction with a multidimensional viewer to track age-related macular degeneration (AMD) progression across longitudinal OCT scans.",architecture:"Integrates a ResUNet segmentation stage with DINOv3 feature representations and volumetric alignment feeding an interactive multidimensional OCT inspection view.",highlights:["Couples automated segmentation with 3D volumetric reconstruction for longitudinal retinal evaluation.","Provides multidimensional slice and volume inspection to monitor drusen morphology over time.","Research paper presented at IEEE ICASC 2026 and proposed for publication in IEEE Xplore."],repoUrl:"https://github.com/razvicosma/OCT-3D-Drusen-Evolution-Tracking",featured:!0},{id:"energy-management-system",title:"Energy Management System",shortTitle:"Energy Management System",category:"Backend & Full-Stack",context:"Distributed Microservices & Local AI",stack:["Python","FastAPI","PostgreSQL","RabbitMQ","WebSockets","Phi-3","Docker"],summary:"Microservices-based smart energy monitoring platform built with FastAPI, PostgreSQL, RabbitMQ, WebSockets, and Docker for real-time device telemetry, threshold alerting, and a local Phi-3 assistant.",architecture:"Decoupled FastAPI services backed by PostgreSQL communicating over RabbitMQ queues, pushing live consumption alerts via WebSockets and exposing a local Phi-3 query layer with prompt-engineered topic restrictions.",highlights:["Asynchronous device telemetry ingestion and decoupled service orchestration through RabbitMQ with PostgreSQL persistence.","Real-time WebSocket alerting paired with an integrated local Phi-3 language model assistant constrained via prompt-engineered topic restrictions."],repoUrl:"https://github.com/razvicosma/Energy-Management-System",featured:!0},{id:"icu-los-predictor",title:"ICU Length of Stay Predictor",shortTitle:"ICU Length of Stay",category:"ML & AI",context:"Clinical Tabular ML & Explainability",stack:["Python","Jupyter Notebook","XGBoost","LIME","Scikit-learn"],summary:"Explainable machine learning pipeline predicting hospital ICU length of stay for tachycardia patients using clinical records from the MIMIC-III dataset.",architecture:"Data preprocessing and cohort extraction over MIMIC-III feeding gradient-boosted trees (XGBoost) with local surrogate explanations generated via LIME.",highlights:["Models clinical stay duration on MIMIC-III tachycardia cohorts using XGBoost.","Surfaces per-patient feature attributions with LIME to keep predictions interpretable."],repoUrl:"https://github.com/razvicosma/ICU-Length-of-Stay-Prediction",featured:!0},{id:"ride-sharing-app",title:"Ride Sharing Platform",shortTitle:"Ride Sharing Platform",category:"Backend & Full-Stack",context:"Spatial Indexing & Full-Stack Engineering",stack:["Java","Spring Boot","Vaadin","Point Quadtree","JUnit"],summary:"Full-stack ride-sharing platform backed by custom Point Quadtree spatial indexing and driver-passenger matching algorithms.",architecture:"Spring Boot domain and matching services paired with a Vaadin web interface and an in-memory Point Quadtree spatial index verified by JUnit test suites.",highlights:["Implemented a custom Point Quadtree spatial index for fast proximity lookup and rider-driver pairing.","Covered core spatial and matching algorithms with comprehensive JUnit unit tests."],repoUrl:"https://github.com/razvicosma/Ride-Sharing-App",featured:!0},{id:"fpga-mmx-embedded",title:"Hardware, FPGA MMX SIMD & Embedded Systems",shortTitle:"FPGA MMX & Embedded",category:"Systems & Graphics",context:"Digital Hardware & Embedded Control",stack:["VHDL","FPGA","SIMD / MMX","C++","Embedded Sensors"],summary:"Hardware design of an MMX SIMD execution unit mapped to an FPGA for parallel multimedia instructions, alongside processor design and autonomous embedded robotics.",architecture:"Synthesizable VHDL datapath and SIMD ALU pipelines for FPGA targets, complemented by bare-metal C++ firmware for sensor acquisition and closed-loop actuation.",highlights:["Designed and mapped a Multimedia Extension (MMX) SIMD instruction unit onto FPGA hardware in VHDL.","Spans low-level digital logic (16-bit MIPS, hardware calculator) through embedded C++ sensing and robotics."],repoUrl:"https://github.com/razvicosma/Multimedia-Extension-Unit",secondaryLinksLabel:"Linked Hardware & Embedded Repositories",secondaryLinks:[{label:"16-Bit MIPS",url:"https://github.com/razvicosma/Single-Cycle-16-Bit-MIPS"},{label:"Pocket Calculator",url:"https://github.com/razvicosma/Pocket-Calculator"},{label:"Radar Detector",url:"https://github.com/razvicosma/Radar-Detector"},{label:"Line Follower Robot",url:"https://github.com/razvicosma/Line-Follower-Robot"}],featured:!0},{id:"tropical-grandprix",title:"Tropical GrandPrix Simulation",shortTitle:"Tropical GrandPrix",category:"Systems & Graphics",context:"Real-Time 3D Graphics & Rendering",stack:["C++","OpenGL","GLSL","Blender"],summary:"Interactive 3D racing simulation built from custom OpenGL shaders and Blender assets with dynamic lighting, weather systems, and free camera control.",architecture:"Real-time C++ rendering loop driving Blinn-Phong/dynamic lighting, directional day-night transitions, fog, rain particle passes, and exported Blender meshes.",highlights:["Implements dynamic lighting, rain and fog atmospheric effects, and smooth day-night cycles.","Includes custom Blender 3D track/vehicle modeling and interactive user-controlled camera navigation."],repoUrl:"https://github.com/razvicosma/Tropical-GrandPrix-Simulation",featured:!0},{id:"chat-server-ai",title:"Chat Server App with AI Rooms",shortTitle:"Chat Server · AI Rooms",category:"Backend & Full-Stack",context:"Real-Time Messaging & AI Rooms",stack:["Client-Server Architecture","Real-Time Messaging","AI Rooms"],summary:"Multi-room chat server application enabling real-time user conversations alongside dedicated AI-assisted rooms.",architecture:"Room-oriented server handling concurrent client sessions, channel routing, and automated AI participant responses inside dedicated rooms.",highlights:["Supports concurrent multi-room messaging with seamless switching between human and AI-assisted rooms.","Routes room context cleanly to keep conversational state isolated per channel."]},{id:"apartment-booking-app",title:"Apartment Booking App",shortTitle:"Apartment Booking App",category:"Backend & Full-Stack",context:"Desktop Full-Stack & Relational Data",stack:["Java","JavaFX","PostgreSQL","SQL"],summary:"Desktop property booking platform featuring user accounts, multi-criteria search filters, reservation management, and an administrative dashboard.",architecture:"Layered JavaFX client connected to a normalized PostgreSQL database schema for listings, bookings, and user roles.",highlights:["Supports account authentication, filtered property discovery, and end-to-end reservation workflows.","Includes an administrative dashboard for managing listings and booking records."],repoUrl:"https://github.com/razvicosma/Apartment-booking-app"},{id:"single-cycle-mips",title:"Single-Cycle 16-Bit MIPS Processor",shortTitle:"16-Bit MIPS Processor",category:"Systems & Graphics",context:"Computer Architecture · VHDL",stack:["VHDL","Digital Logic","MIPS Architecture"],summary:"Ground-up hardware implementation of a single-cycle 16-bit MIPS processor architecture.",architecture:"Modular VHDL design integrating instruction memory, register file, control unit, ALU, and data memory within a single-cycle datapath.",highlights:["Implements instruction fetch, decode, execute, memory access, and write-back stages in VHDL."],repoUrl:"https://github.com/razvicosma/Single-Cycle-16-Bit-MIPS"},{id:"pocket-calculator",title:"Hardware Pocket Calculator",shortTitle:"Pocket Calculator (VHDL)",category:"Systems & Graphics",context:"Digital System Design · VHDL",stack:["VHDL","Finite State Machines","Digital Logic"],summary:"Fully functional digital pocket calculator designed and verified entirely at the hardware logic level.",architecture:"Synthesizable VHDL arithmetic unit controlled by a finite-state machine handling operand input, operations, and display output.",highlights:["Built purely at the register-transfer and combinational logic level without software emulation."],repoUrl:"https://github.com/razvicosma/Pocket-Calculator"},{id:"radar-detector",title:"Embedded Radar Detector",shortTitle:"Radar Detector",category:"Systems & Graphics",context:"Embedded Systems · C++",stack:["C++","Embedded Hardware","Signal Acquisition"],summary:"Embedded software project interfacing directly with hardware peripherals to capture and detect radar signals.",architecture:"Low-level C++ firmware sampling sensor inputs and classifying thresholded signal events in real time.",highlights:["Direct hardware-software integration for deterministic radar signal detection."],repoUrl:"https://github.com/razvicosma/Radar-Detector"},{id:"line-follower-robot",title:"Autonomous Line Follower Robot",shortTitle:"Line Follower Robot",category:"Systems & Graphics",context:"Embedded Robotics · C++",stack:["C++","Embedded Control","Sensors"],summary:"Embedded control software enabling an autonomous robot to track and follow curved paths using continuous sensor feedback.",architecture:"Closed-loop C++ motor control translating optical array sensor readings into steering corrections.",highlights:["Real-time path tracking and motor actuation driven by on-board sensor telemetry."],repoUrl:"https://github.com/razvicosma/Line-Follower-Robot"},{id:"polynomial-calculator",title:"Polynomial Calculator",shortTitle:"Polynomial Calculator",category:"Backend & Full-Stack",context:"Desktop Application & Automated Testing",stack:["Java","JavaFX","JUnit"],summary:"Desktop mathematics application for symbolic polynomial operations including arithmetic, differentiation, and integration.",architecture:"Object-oriented polynomial model separated from a JavaFX user interface and backed by an automated JUnit test suite.",highlights:["Supports addition, subtraction, multiplication, division, derivatives, and indefinite integrals.","Validated across edge cases with automated JUnit unit tests."],repoUrl:"https://github.com/razvicosma/Polynomial-calculator"},{id:"public-transit-app",title:"Public Transit App",shortTitle:"Public Transit App",category:"Backend & Full-Stack",context:"Cross-Platform Mobile",stack:["Dart","Flutter"],summary:"Cross-platform mobile application helping commuters inspect public transit schedules and plan routes.",architecture:"Reactive Flutter widget hierarchy in Dart providing schedule browsing and route mapping views.",highlights:["Single-codebase mobile interface built in Dart and Flutter for schedule lookup and route planning."],repoUrl:"https://github.com/razvicosma/Public-Transit-App"},{id:"queue-management-system",title:"Queue Management System",shortTitle:"Queue Management System",category:"Backend & Full-Stack",context:"Concurrent Systems · Java",stack:["Java","Multithreading","Concurrency"],summary:"Multi-threaded Java simulation built to model, dispatch, and optimize real-time customer service queues.",architecture:"Concurrent thread-pool server workers coordinated by a central scheduler logging waiting times and throughput.",highlights:["Simulates concurrent client arrivals and multi-server dispatch strategies using Java threads."],repoUrl:"https://github.com/razvicosma/Queue-Management-System"},{id:"order-management-system",title:"Order Management System",shortTitle:"Order Management System",category:"Backend & Full-Stack",context:"Layered Business Logic · Java",stack:["Java","HTML","SQL"],summary:"Software tool to track, update, and process customer orders, inventory, and billing across their full lifecycle.",architecture:"Modular Java business and data-access layers paired with HTML reporting/views for order processing.",highlights:["Manages client records, inventory stock validation, and end-to-end order lifecycle updates."],repoUrl:"https://github.com/razvicosma/Order-Management-System"}],zd=[{id:"onlychuds-aluminium-trading-bot",title:"Aluminium Trading Bot",shortTitle:"Aluminium Trading Bot",category:"ML & AI",context:"HRT × muniQuant · Live Commodity Challenge · 1st Place",organization:"OnlyChuds",organizationUrl:"https://github.com/OnlyChuds",repoSlug:"aluminium-trading-bot",event:"HRT × muniQuant · Dec. 2026",challenge:"Live Commodity Challenge",placement:"1st Place (Trading)",placementRank:1,stack:["Python","Online State Machine","Walk-Forward Backtesting","WebSockets"],metrics:[{value:"+9.14%",label:"Ann. Return"},{value:"1.19",label:"Full Sharpe"},{value:"93.8%",label:"H2 OOS (170d) Win Rate"}],summary:"Causal online aluminium trading system built on 22 years of hourly data (68,904 hourly bars and 45,937 headlines), combining structural commodity signals with exact live-vs-backtest execution parity.",architecture:"A strictly causal StrategyEngine online state machine processes streaming bars and headlines identically in WebSocket live execution and walk-forward backtesting, verified via bot.py --verify.",highlights:["Trained and evaluated over 22 years of historical data spanning 68,904 hourly bars and 45,937 news headlines.","Combines dual crash-momentum shorts, Friday production effects, 72-bar macro drift, and physical-demand drought signals inside a strictly causal StrategyEngine.","Maintains 100% live-vs-backtest bar parity checked directly through bot.py --verify."],repoUrl:"https://github.com/OnlyChuds/aluminium-trading-bot"},{id:"onlychuds-hrt-algo-arena",title:"HRT Algo Arena",shortTitle:"HRT Algo Arena",category:"ML & AI",context:"HRT × muniQuant · Hudson River Trading Challenge · 2nd Place",organization:"OnlyChuds",organizationUrl:"https://github.com/OnlyChuds",repoSlug:"hrt-algo-arena",event:"HRT × muniQuant · Dec. 2026",challenge:"Hudson River Trading Challenge",placement:"2nd Place (Algo Design)",placementRank:2,stack:["Python","Bayesian Inference","Expectation-Maximization","HGBR","BFGS"],metrics:[{value:"0.57 → 3.52",label:"OOF Sharpe Lift"},{value:"10,000",label:"Sessions"},{value:"5-Fold",label:"Leak-Free CV"}],summary:"Quantitative trading strategy for the Hudson River Trading challenge that reverse-engineers the synthetic market simulator and couples Bayesian inference with gradient boosting and numerical optimization.",architecture:"Structural simulator recovery feeds a Bayesian EM + HistGradientBoostingRegressor (HGBR) + BFGS ensemble evaluated across 10,000 sessions using strict 5-fold leak-free cross-validation.",highlights:["Reverse-engineered the synthetic market simulator covering 80 companies, 5 sectors of 16, 50 canonical headline templates, 10-bar flat boxcar drift, the Garman–Klass proportional volatility law, and OU mispricing mean-reversion.","Lifted out-of-fold Sharpe from 0.57 to 3.52 via a Bayesian EM + HGBR + BFGS ensemble.","Validated across 10,000 sessions with 5-fold leak-free cross-validation."],repoUrl:"https://github.com/OnlyChuds/hrt-algo-arena"},{id:"onlychuds-agentic-social-honey-pot",title:"Agentic Social Honeypot",shortTitle:"Agentic Social Honeypot",category:"ML & AI",context:"START Hack Munich 2026 · revel8 Challenge · 3rd Place",organization:"OnlyChuds",organizationUrl:"https://github.com/OnlyChuds",repoSlug:"agentic-social-honey-pot",event:"START Hack Munich 2026",challenge:"revel8 Challenge",placement:"3rd Place",placementRank:3,stack:["Python","FastAPI","Next.js","TypeScript","SQLite WAL","vLLM","Playwright"],metrics:[{value:"6 Agents",label:"Specialized Roles"},{value:"6 States",label:"Deterministic FSM"},{value:"Live SSE",label:"Decision Replay"}],summary:"Multi-agent social honeypot platform coordinated by a deterministic Python state machine, paired with a real-time Target Intelligence and Campaign Monitor dashboard for live decision replay.",architecture:"Single-writer deterministic Python orchestrator (BOOT → RESEARCH → ENGAGE → WIN / DONE / ABORT) persisted in SQLite WAL, driving six specialized agents over FastAPI and vLLM with a Next.js live SSE dashboard and Playwright automation.",highlights:["Coordinates 6 specialized agents (OSINT, Profile, Identity, Strategy, Messaging, QA Gate) across 22 channels and 10-turn live calls.","Backed by 131 automated tests verifying the single-writer deterministic orchestrator and state transitions.","Streams a live SSE Target Intelligence & Campaign Monitor dashboard featuring a timeline scrubber and suspicion chart."],repoUrl:"https://github.com/OnlyChuds/agentic-social-honey-pot",demoUrl:"https://www.youtube.com/watch?v=31mLhBaz1e4",demoLabel:"Watch Demo Video"},{id:"onlychuds-takt-engine",title:"Takt",shortTitle:"Takt",category:"ML & AI",context:"CSEE × OpenAI Hackathon 2026 · Lio Challenge",organization:"OnlyChuds",organizationUrl:"https://github.com/OnlyChuds",repoSlug:"takt-engine",event:"CSEE × OpenAI Hackathon 2026",challenge:"Lio Challenge",license:"MIT License",stack:["Python","FastAPI","Next.js","TypeScript","Gemini","Agentic RAG"],metrics:[{value:"80k vs. 8k",label:"Acme Pilot Audit"},{value:"18 Rules",label:"Risk Detection"},{value:"MIT",label:"Open Source"}],summary:"Open-source AI procurement agent suite for manufacturers that audits ERP records against signed delivery slips, shipment updates, and supplier contracts to surface discrepancies before they stall production.",architecture:"FastAPI backend combining Gemini-powered Agentic RAG and an 18-rule deterministic risk detector with multilingual reply parsing, paired with a Next.js operations UI exposing 7 live-editable plant approval policies.",highlights:["Reconciles ERP records against signed delivery slips, shipment updates, and supplier contracts — catching an 80,000 vs. 8,000 label discrepancy in the Acme pilot.","Evaluates procurement risk through 18 detection rules and supports multilingual reply parsing across en, de, zh, ko, and pl.","Includes 7 live-editable plant approval policies released under the MIT License."],repoUrl:"https://github.com/OnlyChuds/takt-engine"}],Da=[{id:"onlychuds",name:"OnlyChuds",displayPrefix:"Only",displayItalic:"Chuds",monogram:"OC",handle:"github.com/OnlyChuds",url:"https://github.com/OnlyChuds",founded:"Nov. 2026",teamLabel:"3-Person Hackathon Team",bio:"Three-person engineering team building quantitative trading systems, deterministic multi-agent platforms, and applied AI prototypes for European hackathons and live competitions.",scope:"Quantitative Trading · Multi-Agent Systems · Applied AI Prototypes",members:[{name:"Sebastian Duica",handle:"@pireu2",githubUrl:"https://github.com/pireu2"},{name:"Răzvan Cosma",handle:"@razvicosma",githubUrl:"https://github.com/razvicosma",isSelf:!0},{name:"Cosmin Tianu",handle:"@cosmintianu",githubUrl:"https://github.com/cosmintianu"}],podiums:[{rank:1,placement:"1st Place (Trading)",event:"HRT × muniQuant · Dec. 2026",challenge:"Live Commodity Challenge",projectTitle:"Aluminium Trading Bot",projectId:"onlychuds-aluminium-trading-bot"},{rank:2,placement:"2nd Place (Algo Design)",event:"HRT × muniQuant · Dec. 2026",challenge:"Hudson River Trading Challenge",projectTitle:"HRT Algo Arena",projectId:"onlychuds-hrt-algo-arena"},{rank:3,placement:"3rd Place",event:"START Hack Munich 2026",challenge:"revel8 Challenge",projectTitle:"Agentic Social Honeypot",projectId:"onlychuds-agentic-social-honey-pot"}],projectIds:["onlychuds-aluminium-trading-bot","onlychuds-hrt-algo-arena","onlychuds-agentic-social-honey-pot","onlychuds-takt-engine"]}],$d=[...a0,...zd],Hd=[{title:"HRT × muniQuant — 1st Place (Trading)",period:"Dec. 2026",context:"Live Commodity Challenge · OnlyChuds",organization:"OnlyChuds",projectId:"onlychuds-aluminium-trading-bot",description:"Won 1st Place in the live commodity trading challenge with a strictly causal online aluminium StrategyEngine trained on 22 years of hourly data (+9.14% ann. return, 1.19 full Sharpe, 93.8% H2 OOS (170d) win rate)."},{title:"HRT × muniQuant — 2nd Place (Algo Design)",period:"Dec. 2026",context:"Hudson River Trading Challenge · OnlyChuds",organization:"OnlyChuds",projectId:"onlychuds-hrt-algo-arena",description:"Earned 2nd Place in algorithmic design by reverse-engineering the synthetic market simulator and building a Bayesian EM + HGBR + BFGS ensemble lifting OOF Sharpe from 0.57 to 3.52 across 10,000 sessions."},{title:"START Hack Munich 2026 — 3rd Place",period:"2026",context:"revel8 Challenge · OnlyChuds",organization:"OnlyChuds",projectId:"onlychuds-agentic-social-honey-pot",description:"Placed 3rd with a deterministic 6-state, 6-agent social honeypot orchestrator, 131 automated tests, and a live SSE Target Intelligence & Campaign Monitor dashboard."},{title:"TUM.ai EHL Finale",period:"Oct. 2026",context:"BMW Group Challenge · Munich",description:"Finalist at the TUM.ai Entrepreneurship Hackathon League for an agentic AI product requirements platform built for the BMW Group challenge."},{title:"AI & Cyber @ TU Sofia — Best Project Award",period:"Nov. 2025",context:"Technical University of Sofia · BIP",description:"Awarded Best Project for building a BERT-based spam detection model in a multicultural engineering team."},{title:"Innovation Labs",period:"Mar. 2024",context:"National Start-Up Accelerator · Romania",description:"Qualified for the national start-up accelerator from a nationwide hackathon, leading product mockups and financial analysis."},{title:"JunctionX Budapest",period:"Nov. 2023",context:"International 48-Hour Hackathon · Budapest",description:"Competed in an international 48-hour engineering hackathon building a rapid software prototype under tight deadlines."},{title:"Cloudflight Coding Contest",period:"38th & 39th Editions",context:"Algorithmic Programming Competition",description:"Competed in the 38th and 39th editions solving timed algorithmic and optimization challenges."},{title:"First Tech Challenge",period:"2018 & 2019 Seasons",context:"Competitive Robotics · National Stage",description:"Reached the national stage across two consecutive seasons in high-school competitive robotics."}],Wd=[{organization:"Erasmus Student Network (ESN Cluj-Napoca)",role:"Volunteer",period:"Sept. 2025 – Jul. 2026",description:"Supported incoming international exchange students with academic onboarding, logistics, and community events."},{organization:"NASA Space Apps Challenge Cluj-Napoca",role:"Organizer & Volunteer",period:"Oct. 2025",description:"Co-organized and supported participants during the local Cluj-Napoca edition of the global space and earth-science hackathon."},{organization:"EUT+ Week — TUCN",role:"Event Volunteer",period:"Oct. 2025",description:"Assisted with event coordination and hosting during the European University of Technology alliance week in Cluj-Napoca."}],Vd=[{domain:"Languages",items:["Python","Java","C / C++","SQL","VHDL","Dart","TypeScript / JavaScript","HTML / CSS"]},{domain:"ML & Data Science",items:["PyTorch","Transformers (BERT · DINOv3)","ResUNet","XGBoost","Scikit-learn","LIME","LLM Integration (Phi-3)","3D Medical Imaging (OCT)","Jupyter"]},{domain:"Backend & Cloud",items:["Spring Boot","FastAPI","Flask","RabbitMQ","WebSockets","PostgreSQL","REST APIs & Swagger","Vaadin","JavaFX","Flutter","JUnit","Git"]},{domain:"Tools, Hardware & Graphics",items:["OpenGL","Blender","FPGA & Digital Logic","Embedded C++","Docker","Linux","Agile / Scrum","QA & Mainframe Workflows"]}];function jd(){return a0}function i0(e){return e.projectIds.map(t=>l0(t)).filter(t=>t!==void 0)}function l0(e){return $d.find(t=>t.id===e)}const Xd=["a[href]","button:not([disabled])","input:not([disabled])","select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(", ");function Ut(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ma(e){try{const t=new URL(e,window.location.origin);return t.protocol==="https:"||t.protocol==="http:"?t.href:null}catch{return null}}function Yd(e,t="Related Repositories"){if(!e||e.length===0)return"";const n=e.map(o=>{const s=Ma(o.url);return s?`<a class="project-modal-secondary-pill" href="${Ut(s)}" target="_blank" rel="noopener noreferrer">${Ut(o.label)}<span class="sr-only"> (opens in new tab)</span></a>`:""}).filter(Boolean).join("");return n?`
    <div class="project-modal-secondary">
      <span class="project-modal-secondary-label">${Ut(t)}</span>
      <div class="project-modal-secondary-list">${n}</div>
    </div>
  `:""}function qd(e){const t=[];if(e.placement){const n=e.placementRank?` data-rank="${e.placementRank}"`:"";t.push(`<span class="org-project-badge"${n}>${Ut(e.placement)}</span>`)}return e.license&&t.push(`<span class="org-project-badge is-license">${Ut(e.license)}</span>`),t.length===0?"":`<div class="project-modal-badges">${t.join("")}</div>`}function Zd(e){return!e.metrics||e.metrics.length===0?"":`<dl class="org-project-metrics project-modal-metrics">${e.metrics.map(n=>`
        <div class="org-project-metric">
          <dt class="org-project-metric-label">${Ut(n.label)}</dt>
          <dd class="org-project-metric-value tabular-nums">${Ut(n.value)}</dd>
        </div>
      `).join("")}</dl>`}function Qd(e){const t=e.repoUrl?Ma(e.repoUrl):null,n=e.demoUrl?Ma(e.demoUrl):null,o=e.organizationUrl?Ma(e.organizationUrl):null,s=[];if(t&&s.push(`<a class="project-modal-repo-btn" href="${Ut(t)}" target="_blank" rel="noopener noreferrer"><span>View Repository on GitHub</span><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10L10 4M5 4H10V9" /></svg><span class="sr-only"> (opens in new tab)</span></a>`),n){const u=e.demoLabel??"Watch Demo Video";s.push(`<a class="project-modal-demo-btn" href="${Ut(n)}" target="_blank" rel="noopener noreferrer"><span>${Ut(u)}</span><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3.5L10.5 7L5 10.5V3.5Z" /></svg><span class="sr-only"> (opens in new tab)</span></a>`)}if(o){const u=`${e.organization??"OnlyChuds"} on GitHub`;s.push(`<a class="project-modal-org-btn" href="${Ut(o)}" target="_blank" rel="noopener noreferrer"><span>${Ut(u)}</span><span aria-hidden="true">↗</span><span class="sr-only"> (opens in new tab)</span></a>`)}const r=s.length>0?`<div class="project-modal-links-row">${s.join("")}</div>`:"",a=t?"":'<p class="project-modal-status-note">Private or academic repository — architectural details documented above.</p>',i=Yd(e.secondaryLinks,e.secondaryLinksLabel);return`
    <section class="project-modal-section project-modal-links" aria-labelledby="modal-links-title">
      <h3 id="modal-links-title" class="project-modal-heading">Verified Links</h3>
      <div class="project-modal-links-body">
        ${r}
        ${a}
        ${i}
      </div>
    </section>
  `}function Kd(e){const t=e.highlights.map(a=>`<li>${Ut(a)}</li>`).join(""),n=e.stack.map(a=>`<li class="project-modal-tag">${Ut(a)}</li>`).join(""),o=e.organization?`<span class="project-modal-org">${Ut(e.organization)}</span><span class="project-modal-meta-sep" aria-hidden="true">/</span>`:"",s=qd(e),r=Zd(e);return`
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
          ${o}
          <span class="project-modal-category">${Ut(e.category)}</span>
          <span class="project-modal-meta-sep" aria-hidden="true">/</span>
          <span class="project-modal-context">${Ut(e.context)}</span>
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

      ${s}
      <h2 id="modal-project-title" class="project-modal-title">${Ut(e.title)}</h2>
      <p class="project-modal-summary">${Ut(e.summary)}</p>
      ${r}

      <section class="project-modal-section" aria-labelledby="modal-arch-title">
        <h3 id="modal-arch-title" class="project-modal-heading">Architecture &amp; Implementation</h3>
        <p class="project-modal-architecture">${Ut(e.architecture)}</p>
      </section>

      <section class="project-modal-section" aria-labelledby="modal-highlights-title">
        <h3 id="modal-highlights-title" class="project-modal-heading">Key Highlights</h3>
        <ul class="project-modal-highlights">${t}</ul>
      </section>

      <section class="project-modal-section" aria-labelledby="modal-stack-title">
        <h3 id="modal-stack-title" class="project-modal-heading">Tech Stack</h3>
        <ul class="project-modal-stack">${n}</ul>
      </section>

      ${Qd(e)}
    </div>
  `}function wl(e){return Array.from(e.querySelectorAll(Xd)).filter(t=>!t.hasAttribute("disabled")&&t.getAttribute("aria-hidden")!=="true")}function Jd(e){let t=!1,n=null;const o=()=>e.querySelector(".project-modal"),s=()=>{if(!t)return;t=!1,document.removeEventListener("keydown",r),document.removeEventListener("focusin",a),e.removeAttribute("data-modal-open"),e.innerHTML="",document.querySelector('[data-modal-open="true"]')||document.body.classList.remove("modal-open");const c=n;n=null,c&&c.isConnected&&c.focus({preventScroll:!0})},r=c=>{if(!t)return;if(c.key==="Escape"){c.preventDefault(),s();return}if(c.key!=="Tab")return;const d=o();if(!d)return;const m=wl(d);if(m.length===0){c.preventDefault(),d.focus({preventScroll:!0});return}const p=m[0],l=m[m.length-1],h=document.activeElement;if(c.shiftKey){(h===p||h===d||!d.contains(h))&&(c.preventDefault(),l.focus({preventScroll:!0}));return}(h===l||!d.contains(h))&&(c.preventDefault(),p.focus({preventScroll:!0}))},a=c=>{if(!t)return;const d=o();d&&c.target instanceof Node&&!d.contains(c.target)&&(wl(d)[0]??d).focus({preventScroll:!0})};return e.addEventListener("click",c=>{if(!t||!(c.target instanceof Element))return;const d=c.target.closest('[data-close-modal="true"]');d&&e.contains(d)&&s()}),{open:c=>{var l;const d=l0(c);if(!d)return;t||(n=document.activeElement instanceof HTMLElement?document.activeElement:null),t=!0,e.innerHTML=Kd(d),e.setAttribute("data-modal-open","true"),document.body.classList.add("modal-open"),document.addEventListener("keydown",r),document.addEventListener("focusin",a);const m=e.querySelector(".modal-close-btn"),p=o();(l=m??p)==null||l.focus({preventScroll:!0})},close:s,isOpen:()=>t}}const Ls=Da.find(e=>e.id==="onlychuds"),c0=(Ls==null?void 0:Ls.url)??"https://github.com/OnlyChuds",ka=(Ls==null?void 0:Ls.handle)??"github.com/OnlyChuds",eu=.022,tu=.02,Sl=.006,Tl=.972,ou=.028;let Ns=null;function Ie(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function Nr(e){return Math.max(0,Math.min(1,e))}function on(e){const t=Nr(e);return t*t*(3-2*t)}function d0(e){let t=Ie(e.before);t.includes("Răzvan-Claudiu ")&&(t=t.replace("Răzvan-Claudiu ",'<span class="nowrap-phrase">Răzvan-Claudiu</span> '));const n=Ie(e.italic),o=e.after?Ie(e.after):"";return`<span class="reveal-line"><span>${t}<em>${n}</em>${o}</span></span>`}function nu(e){switch(e.role){case"identity":return`
        <div class="scroll-cue" aria-hidden="true">
          <span class="scroll-cue-label">Scroll to explore</span>
          <span class="scroll-cue-line"></span>
        </div>
      `;case"architecture":return`
        <div class="pillar-callouts" aria-label="Core engineering disciplines">
          ${s0.map(t=>`
              <div class="pillar-callout pillar-callout--${t.side}" data-side="${t.side}">
                <span class="pillar-index">${Ie(t.index)}</span>
                <span class="pillar-title">${Ie(t.title)}</span>
                <span class="pillar-detail">${Ie(t.detail)}</span>
                <span class="pillar-rule" aria-hidden="true"></span>
              </div>
            `).join("")}
        </div>
      `;case"trajectory":return`
        <div class="milestone-callouts" aria-label="Engineering and academic milestones">
          ${Bi.map((t,n)=>`
              <article
                class="milestone-callout milestone-callout--${t.side}"
                data-milestone-index="${n}"
                data-milestone-id="${Ie(t.id)}"
                data-side="${t.side}"
                data-center="${t.progressCenter}"
              >
                <span class="milestone-period">${Ie(t.period)}</span>
                <h3 class="milestone-organization">${Ie(t.organization)}</h3>
                <p class="milestone-role">${Ie(t.role)}</p>
                <p class="milestone-detail">${Ie(t.detail)}</p>
              </article>
            `).join("")}
        </div>
      `;case"onlychuds":return`
        <div class="onlychuds-strip">
          <div class="onlychuds-strip-list" role="group" aria-label="OnlyChuds collective projects">
            ${Oi.map(t=>`
                <button
                  type="button"
                  class="onlychuds-strip-btn"
                  data-onlychuds-project="${Ie(t.projectId)}"
                  data-onlychuds-node="${t.nodeIndex}"
                  tabindex="-1"
                  aria-label="${Ie(`${t.indexLabel} · ${t.badge} — ${t.title}. Inspect project`)}"
                >
                  <span class="onlychuds-tab-meta">${Ie(t.indexLabel)} · ${Ie(t.badge)}</span>
                  <span class="onlychuds-tab-title">${Ie(t.title)}</span>
                </button>
              `).join("")}
            <a
              class="onlychuds-org-link"
              href="${Ie(c0)}"
              target="_blank"
              rel="noopener noreferrer"
              tabindex="-1"
              aria-label="${Ie(`Open ${ka} on GitHub (opens in new tab)`)}"
            >
              <span>${Ie(ka)}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <p class="onlychuds-hint">Select a project node or button to inspect architecture</p>
        </div>
      `;case"works":return`
        <div class="gallery-strip">
          <div class="gallery-strip-list" role="group" aria-label="Selected engineering works">
            ${Gi.map((t,n)=>`
                <button
                  type="button"
                  class="gallery-strip-btn"
                  data-project-id="${Ie(t.projectId)}"
                  data-panel-index="${n}"
                  tabindex="-1"
                  aria-label="${Ie(`${t.indexLabel} ${t.shortTitle} — ${t.subtitle}. Inspect project`)}"
                >
                  <span class="gallery-tab-index">${Ie(t.indexLabel)}</span>
                  <span class="gallery-strip-title">${Ie(t.shortTitle)}</span>
                </button>
              `).join("")}
          </div>
          <p class="gallery-hint">Select a glass plate or button to inspect architecture</p>
        </div>
      `;case"horizon":return`
        <div class="recognition-strip" role="list" aria-label="Awards and community recognition">
          ${r0.map(t=>`<span class="recognition-item" role="listitem">${Ie(t)}</span>`).join("")}
        </div>
      `;case"research":case"systems":return""}}function su(){return`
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
  `}function ru(){return`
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
  `}function au(){return`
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
  `}function iu(){return`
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
  `}function lu(e,t,n){const o=e.role==="identity",s=o?"h1":"h2",r=e.role==="architecture"||e.role==="trajectory"||e.role==="onlychuds"||e.role==="works"||e.role==="horizon",a=`
    <p class="fallback-eyebrow">${Ie(e.chapter)} / ${n} · ${Ie(e.label)}</p>
    <${s} class="fallback-headline">${d0(e.headline)}</${s}>
    <div class="fallback-copy">
      ${e.copy.map(d=>`<p>${Ie(d)}</p>`).join("")}
    </div>
  `;let i="",u="";switch(e.role){case"identity":u=`<div class="fallback-visual" aria-hidden="true">${su()}</div>`;break;case"architecture":i=`
        <div class="fallback-pillars" aria-label="Core engineering disciplines">
          ${s0.map(d=>`
              <div class="fallback-pillar-card">
                <span class="pillar-index">${Ie(d.index)}</span>
                <h3 class="pillar-title">${Ie(d.title)}</h3>
                <p class="pillar-detail">${Ie(d.detail)}</p>
              </div>
            `).join("")}
        </div>
      `;break;case"trajectory":i=`
        <div class="fallback-milestones" aria-label="Engineering and academic milestones">
          ${Bi.map(d=>`
              <article class="fallback-milestone-card">
                <span class="milestone-period">${Ie(d.period)}</span>
                <h3 class="milestone-organization">${Ie(d.organization)}</h3>
                <p class="milestone-role">${Ie(d.role)}</p>
                <p class="milestone-detail">${Ie(d.detail)}</p>
              </article>
            `).join("")}
        </div>
      `;break;case"research":u=`<div class="fallback-visual" aria-hidden="true">${ru()}</div>`;break;case"systems":u=`<div class="fallback-visual" aria-hidden="true">${au()}</div>`;break;case"onlychuds":i=`
        <div class="fallback-onlychuds" role="group" aria-label="OnlyChuds collective projects">
          <div class="fallback-onlychuds-grid">
            ${Oi.map(d=>`
                <button
                  type="button"
                  class="fallback-project-btn fallback-onlychuds-btn"
                  data-project-id="${Ie(d.projectId)}"
                  data-onlychuds-project="${Ie(d.projectId)}"
                  data-onlychuds-node="${d.nodeIndex}"
                  aria-label="${Ie(`${d.indexLabel} · ${d.badge} — ${d.title}. Inspect project`)}"
                >
                  <span class="fallback-index">${Ie(d.indexLabel)} · ${Ie(d.badge)}</span>
                  <span class="fallback-project-title">${Ie(d.title)}</span>
                </button>
              `).join("")}
          </div>
          <a
            class="onlychuds-org-link fallback-onlychuds-org-link"
            href="${Ie(c0)}"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="${Ie(`Open ${ka} on GitHub (opens in new tab)`)}"
          >
            <span>${Ie(ka)}</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      `;break;case"works":i=`
        <div class="fallback-gallery" role="group" aria-label="Selected engineering works">
          ${Gi.map(d=>`
              <button
                type="button"
                class="fallback-project-btn"
                data-project-id="${Ie(d.projectId)}"
                aria-label="${Ie(`${d.indexLabel} ${d.shortTitle} — ${d.subtitle}. Inspect project`)}"
              >
                <span class="fallback-index">${Ie(d.indexLabel)} · ${Ie(d.category)}</span>
                <span class="fallback-project-title">${Ie(d.shortTitle)}</span>
                <span class="fallback-project-subtitle">${Ie(d.subtitle)}</span>
              </button>
            `).join("")}
        </div>
      `;break;case"horizon":i=`
        <div class="fallback-recognition" role="list" aria-label="Awards and community recognition">
          ${r0.map(d=>`<span class="recognition-item" role="listitem">${Ie(d)}</span>`).join("")}
        </div>
        <div class="fallback-visual" aria-hidden="true">${iu()}</div>
      `;break}return`
    <article
      class="${["fallback-chapter",`fallback-chapter--${Ie(e.role)}`,o?"fallback-chapter--hero":"",r?"fallback-chapter--wide":""].filter(Boolean).join(" ")}"
      data-scene-index="${t}"
      data-scene-role="${Ie(e.role)}"
    >
      <div class="fallback-chapter-inner">
        <div class="fallback-meta">
          ${a}
          ${i}
        </div>
        ${u}
      </div>
    </article>
  `}function cu(e){const t=document.getElementById("film-stage");if(!t)return;const n=Nr(e),o=t.getBoundingClientRect().top+window.scrollY,s=Math.max(0,t.offsetHeight-window.innerHeight),r=window.matchMedia("(prefers-reduced-motion: reduce)").matches;window.scrollTo({top:o+s*n,behavior:r?"auto":"smooth"})}function du(e){const t=document.querySelector(".chrome-progress");if(!t)return[];t.removeAttribute("aria-hidden"),t.setAttribute("role","navigation"),t.setAttribute("aria-label","Film chapters"),t.querySelectorAll(".chrome-tick").forEach(o=>o.remove());const n=t.querySelector("#chapter-fill")??document.getElementById("chapter-fill");return n&&n.setAttribute("aria-hidden","true"),qt.map((o,s)=>{const r=Math.max(.01,o.end-o.start),a=document.createElement("button");a.type="button",a.className="chrome-tick",o.role==="identity"&&(a.classList.add("is-active"),a.setAttribute("aria-current","step")),a.style.flexGrow=r.toFixed(4),a.dataset.sceneIndex=String(s),a.dataset.sceneRole=o.role,a.setAttribute("aria-label",`${o.chapter} / ${o.label}`),a.title=`${o.chapter} · ${o.label}`;const i=Nr((o.start+o.end)*.5);return a.addEventListener("click",()=>{e?e(i):cu(i)}),t.appendChild(a),a})}function u0(e,t){const n=Array.from(e.querySelectorAll(".scene-overlay")),o=n.map(Z=>Z.querySelector(".scene-copy-anchor")),s=n.map(Z=>Z.querySelector(".scene-eyebrow")),r=n.map(Z=>Z.querySelector(".reveal-line > span")),a=n.map(Z=>Z.querySelector(".scene-copy")),i=qt.find(Z=>Z.role==="architecture"),u=(i==null?void 0:i.start)??.11,c=(i==null?void 0:i.end)??.23,d=Math.max(.06,c-u),m=e.querySelector('.scene-overlay--architecture, [data-scene-role="architecture"]')??null,p=m?Array.from(m.querySelectorAll(".pillar-callout")):[],l=Math.max(1,p.length),h=u+d*.14,f=d*.08,y=d*.2,g=d*.18,w=d*.045,b=c-d*.05-g-(l-1)*w,S=p.map((Z,O)=>O),T=p.map((Z,O)=>Z.classList.contains("pillar-callout--right")||Z.dataset.side==="right"||!Z.classList.contains("pillar-callout--left")&&O%2===1?12:-12),x=qt.find(Z=>Z.role==="trajectory"),P=(x==null?void 0:x.start)??.23,E=(x==null?void 0:x.end)??.37,A=Array.from(e.querySelectorAll(".milestone-callout")),N=A.map((Z,O)=>{var z;const te=Number(Z.dataset.center);return Number.isFinite(te)?te:((z=Bi[O])==null?void 0:z.progressCenter)??(P+E)*.5}),_=Array.from(e.querySelectorAll(".gallery-strip-btn")),$=Array.from(e.querySelectorAll(".onlychuds-strip-btn")),j=e.querySelector(".onlychuds-strip .onlychuds-org-link"),X=t??Array.from(document.querySelectorAll(".chrome-progress .chrome-tick"));return{hudRoot:e,overlays:n,copyAnchors:o,eyebrows:s,headlineSpans:r,copyBlocks:a,overlayOpacityStr:new Array(n.length).fill(""),overlayTransformStr:new Array(n.length).fill(""),overlayVisible:new Array(n.length).fill(null),overlayActive:new Array(n.length).fill(null),eyebrowTransformStr:new Array(n.length).fill(""),eyebrowOpacityStr:new Array(n.length).fill(""),headlineSpanTransformStr:new Array(n.length).fill(""),copyBlockTransformStr:new Array(n.length).fill(""),copyBlockOpacityStr:new Array(n.length).fill(""),pillars:p,pillarIndices:S,pillarDirX:T,pillarOpacityStr:new Array(p.length).fill(""),pillarTransformStr:new Array(p.length).fill(""),pillarVisible:new Array(p.length).fill(null),archStart:u,archEnd:c,pillarInStart:h,pillarInStep:f,pillarInDuration:y,pillarOutStart:b,pillarOutStep:w,pillarOutDuration:g,milestones:A,milestoneCenters:N,milestoneOpacityStr:new Array(A.length).fill(""),milestoneVisible:new Array(A.length).fill(null),milestoneTransformStr:new Array(A.length).fill(""),milestoneActive:new Array(A.length).fill(null),trajStart:P,trajEnd:E,galleryBtns:_,onlyChudsBtns:$,onlyChudsOrgLink:j,chapterTicks:X,tickActive:new Array(X.length).fill(null),tickProgressStr:new Array(X.length).fill(""),chapterIndex:document.getElementById("chapter-index"),chapterName:document.getElementById("chapter-name"),chapterFill:document.getElementById("chapter-fill"),reducedMotionQuery:window.matchMedia("(prefers-reduced-motion: reduce)"),lastProgress:Number.NaN,lastActiveScene:-1,lastIsWorksActive:null,lastIsOnlyChudsActive:null,lastChapterFillStr:"",lastChapterIndexText:"",lastChapterNameText:"",lastPillarsActive:null,lastMilestoneIndex:-1,lastHoveredIndex:-2,lastHudTailOpacity:""}}function uu(e,t,n,o,s){const r=typeof n=="function"?{...s,onSelectWork:n,onHoverWork:s==null?void 0:s.onHoverWork}:n,a=r.onSelectWork,i=r.onHoverWork,u=r.onOnlyChudsSelect??a,c=r.onOnlyChudsHover,d=r.onChapterJump,m=String(qt.length).padStart(2,"0");e.innerHTML=qt.map((f,y)=>{const g=f.role==="identity",w=f.role==="works",v=g?"h1":"h2",b=f.eyebrow?Ie(f.eyebrow):`${Ie(f.chapter)} / ${Ie(f.label)}`;return`
      <section
        class="${["scene-overlay",`scene-overlay--${Ie(f.role)}`,g?"scene-overlay--hero":"",w?"scene-overlay--gallery":"",g?"is-active":""].filter(Boolean).join(" ")}"
        data-scene-index="${y}"
        data-scene="${y+1}"
        data-scene-id="${Ie(f.id)}"
        data-scene-role="${Ie(f.role)}"
        aria-hidden="${g?"false":"true"}"
      >
        <div class="scene-copy-anchor">
          <p class="scene-eyebrow">${b}</p>
          <${v} class="scene-headline">${d0(f.headline)}</${v}>
          <div class="scene-copy">
            ${f.copy.map(T=>`<p>${Ie(T)}</p>`).join("")}
          </div>
        </div>
        ${nu(f)}
      </section>
    `}).join(""),t.innerHTML=`
    <div class="fallback-narrative">
      ${qt.map((f,y)=>lu(f,y,m)).join("")}
    </div>
  `;const p=du(d);Ns=u0(e,p),Ns.galleryBtns.forEach((f,y)=>{var w;const g=f.dataset.projectId??((w=Gi[y])==null?void 0:w.projectId)??"";f.addEventListener("click",()=>{g&&(a==null||a(g))}),f.addEventListener("mouseenter",()=>{i==null||i(y)}),f.addEventListener("focus",()=>{i==null||i(y)}),f.addEventListener("mouseleave",()=>{i==null||i(-1)}),f.addEventListener("blur",()=>{i==null||i(-1)})}),Ns.onlyChudsBtns.forEach((f,y)=>{const g=Oi[y],w=f.dataset.onlychudsProject??(g==null?void 0:g.projectId)??"",v=Number(f.dataset.onlychudsNode),b=Number.isFinite(v)?v:(g==null?void 0:g.nodeIndex)??-1;f.addEventListener("click",()=>{w&&(u==null||u(w))}),f.addEventListener("pointerenter",()=>{c==null||c(b)}),f.addEventListener("focus",()=>{c==null||c(b)}),f.addEventListener("pointerleave",()=>{c==null||c(-1)}),f.addEventListener("blur",()=>{c==null||c(-1)})}),Array.from(t.querySelectorAll(".fallback-project-btn:not(.fallback-onlychuds-btn)")).forEach(f=>{const y=f.dataset.projectId??"";f.addEventListener("click",()=>{y&&(a==null||a(y))})}),Array.from(t.querySelectorAll(".fallback-onlychuds-btn")).forEach(f=>{const y=f.dataset.onlychudsProject??f.dataset.projectId??"";f.addEventListener("click",()=>{y&&(u==null||u(y))})}),Jn(0,-1)}function Jn(e,t=-1){if(!Ns){const a=document.getElementById("film-hud");if(!a)return;Ns=u0(a)}const n=Ns,o=Number.isFinite(e)?Nr(e):0,s=o!==n.lastProgress,r=t!==n.lastHoveredIndex;if(!(!s&&!r)){if(s){n.lastProgress=o;let a=qt.length-1;for(let h=0;h<qt.length;h+=1){const f=qt[h],y=h===qt.length-1;if(o>=f.start&&(y?o<=f.end:o<f.end)){a=h;break}}const i=a!==n.lastActiveScene,u=n.reducedMotionQuery.matches;for(let h=0;h<n.overlays.length;h+=1){const f=n.overlays[h],y=qt[h];if(!y)continue;const g=h===0,w=h===qt.length-1,v=g?0:y.start-Sl,b=w?1:y.end+Sl,S=h===a;let T=0,x=0,P=0;o>=v&&o<=b?(T=g?1:on((o-v)/eu),x=w?1:on((b-o)/tu),P=Math.min(T,x)):o<v?(T=0,x=1):(T=1,x=0);const E=P===0?"0":P===1?"1":P.toFixed(3);E!==n.overlayOpacityStr[h]&&(f.style.opacity=E,n.overlayOpacityStr[h]=E);const A=n.overlayVisible[h],N=P>.005;if(N!==A&&(f.style.visibility=N?"visible":"hidden",n.overlayVisible[h]=N),N||A!==!1){const _=n.copyAnchors[h];if(_){const M=u?0:(1-T)*20,ne=u?0:(1-x)*-14,ce=M+ne,L=Math.abs(ce)<.05?0:ce,k=u?1:.985+.015*P,B=`translate3d(0, ${L.toFixed(1)}px, 0) scale(${k.toFixed(4)})`;B!==n.overlayTransformStr[h]&&(_.style.transform=B,n.overlayTransformStr[h]=B)}const $=on(T/.72),j=on((T-.1)/.85),X=x,Z=on((T-.22)/.78),O=n.eyebrows[h];if(O){const M=u?0:(1-$)*10,ce=`translate3d(0, ${(Math.abs(M)<.05?0:M).toFixed(1)}px, 0)`;ce!==n.eyebrowTransformStr[h]&&(O.style.transform=ce,n.eyebrowTransformStr[h]=ce);const L=Math.min($,x),k=L===0?"0":L===1?"1":L.toFixed(3);k!==n.eyebrowOpacityStr[h]&&(O.style.opacity=k,n.eyebrowOpacityStr[h]=k)}const te=n.headlineSpans[h];if(te){const M=u?0:(1-j)*105+(1-X)*-65,ce=`translate3d(0, ${(Math.abs(M)<.05?0:M).toFixed(1)}%, 0)`;ce!==n.headlineSpanTransformStr[h]&&(te.style.transform=ce,n.headlineSpanTransformStr[h]=ce)}const z=n.copyBlocks[h];if(z){const M=u?0:(1-Z)*14,ce=`translate3d(0, ${(Math.abs(M)<.05?0:M).toFixed(1)}px, 0)`;ce!==n.copyBlockTransformStr[h]&&(z.style.transform=ce,n.copyBlockTransformStr[h]=ce);const L=Math.min(Z,x),k=L===0?"0":L===1?"1":L.toFixed(3);k!==n.copyBlockOpacityStr[h]&&(z.style.opacity=k,n.copyBlockOpacityStr[h]=k)}}S!==n.overlayActive[h]&&(f.classList.toggle("is-active",S),f.setAttribute("aria-hidden",S?"false":"true"),f.style.pointerEvents=S?"":"none",n.overlayActive[h]=S)}if(i){const h=qt[a],f=(h==null?void 0:h.role)==="works";if(f!==n.lastIsWorksActive){for(let g=0;g<n.galleryBtns.length;g+=1)n.galleryBtns[g].tabIndex=f?0:-1;n.lastIsWorksActive=f}const y=(h==null?void 0:h.role)==="onlychuds";if(y!==n.lastIsOnlyChudsActive){for(let g=0;g<n.onlyChudsBtns.length;g+=1)n.onlyChudsBtns[g].tabIndex=y?0:-1;n.onlyChudsOrgLink&&(n.onlyChudsOrgLink.tabIndex=y?0:-1),n.lastIsOnlyChudsActive=y}for(let g=0;g<n.chapterTicks.length;g+=1){const w=n.chapterTicks[g],v=g===a;v!==n.tickActive[g]&&(w.classList.toggle("is-active",v),v?w.setAttribute("aria-current","step"):w.removeAttribute("aria-current"),n.tickActive[g]=v)}if(h){const g=`${h.chapter} / ${String(qt.length).padStart(2,"0")}`;n.chapterIndex&&g!==n.lastChapterIndexText&&(n.chapterIndex.textContent=g,n.lastChapterIndexText=g),n.chapterName&&h.label!==n.lastChapterNameText&&(n.chapterName.textContent=h.label,n.lastChapterNameText=h.label)}n.lastActiveScene=a}if(n.chapterFill){const h=`scaleX(${o.toFixed(4)})`;h!==n.lastChapterFillStr&&(n.chapterFill.style.transform=h,n.lastChapterFillStr=h)}for(let h=0;h<n.chapterTicks.length;h+=1){const f=qt[h];if(!f)continue;const y=Math.max(1e-4,f.end-f.start),g=Nr((o-f.start)/y),w=g===0?"0":g===1?"1":g.toFixed(3);w!==n.tickProgressStr[h]&&(n.chapterTicks[h].style.setProperty("--tick-progress",w),n.tickProgressStr[h]=w)}if(n.pillars.length>0){const h=n.pillarIndices[n.pillarIndices.length-1]??0,f=n.pillarInStart,y=n.pillarOutStart+h*n.pillarOutStep+n.pillarOutDuration;if(o>=f&&o<=y){for(let w=0;w<n.pillars.length;w+=1){const v=n.pillars[w],b=n.pillarIndices[w],S=n.pillarDirX[w],T=n.pillarInStart+b*n.pillarInStep,x=n.pillarOutStart+b*n.pillarOutStep+n.pillarOutDuration;let P=0;if(o>=T&&o<=x){const j=on((o-T)/n.pillarInDuration),X=on((x-o)/n.pillarOutDuration);P=Math.min(j,X)}const E=P===0?"0":P===1?"1":P.toFixed(3);E!==n.pillarOpacityStr[w]&&(v.style.opacity=E,n.pillarOpacityStr[w]=E);const A=P>.005;A!==n.pillarVisible[w]&&(v.style.visibility=A?"visible":"hidden",n.pillarVisible[w]=A);const N=u?0:(1-P)*S,_=u?0:(1-P)*10,$=`translate3d(${(Math.abs(N)<.05?0:N).toFixed(1)}px, ${(Math.abs(_)<.05?0:_).toFixed(1)}px, 0)`;$!==n.pillarTransformStr[w]&&(v.style.transform=$,n.pillarTransformStr[w]=$)}n.lastPillarsActive=!0}else if(n.lastPillarsActive!==!1){const w=u?"translate3d(0.0px, 0.0px, 0)":"";for(let v=0;v<n.pillars.length;v+=1){const b=n.pillars[v],S=n.pillarDirX[v];n.pillarOpacityStr[v]!=="0"&&(b.style.opacity="0",n.pillarOpacityStr[v]="0"),n.pillarVisible[v]!==!1&&(b.style.visibility="hidden",n.pillarVisible[v]=!1);const T=w||`translate3d(${S.toFixed(1)}px, 10.0px, 0)`;n.pillarTransformStr[v]!==T&&(b.style.transform=T,n.pillarTransformStr[v]=T)}n.lastPillarsActive=!1}}const c=n.trajStart,d=n.trajEnd,m=o>=c&&o<=d;let p=-1;if(m&&n.milestones.length>0){for(let f=0;f<n.milestones.length;f+=1){const y=n.milestoneCenters[f],g=f>0?n.milestoneCenters[f-1]:c,w=f<n.milestoneCenters.length-1?n.milestoneCenters[f+1]:d,v=f===0?c+.006:(g+y)*.5,b=f===n.milestoneCenters.length-1?d-.006:(y+w)*.5;let S=0;if(o>=v&&o<=b){const N=on((o-v)/.012),_=on((b-o)/.012);S=Math.min(N,_)}const T=n.milestones[f],x=S>.005;x&&(p=f);const P=S===0?"0":S===1?"1":S.toFixed(3);P!==n.milestoneOpacityStr[f]&&(T.style.opacity=P,n.milestoneOpacityStr[f]=P),x!==n.milestoneVisible[f]&&(T.style.visibility=x?"visible":"hidden",n.milestoneVisible[f]=x);const E=u?0:(1-S)*12,A=`translate3d(0, ${(Math.abs(E)<.05?0:E).toFixed(1)}px, 0)`;A!==n.milestoneTransformStr[f]&&(T.style.transform=A,n.milestoneTransformStr[f]=A),x!==n.milestoneActive[f]&&(T.classList.toggle("is-active",x),n.milestoneActive[f]=x)}n.lastMilestoneIndex=p}else if(n.lastMilestoneIndex!==-2){const h=u?"translate3d(0, 0.0px, 0)":"translate3d(0, 12.0px, 0)";for(let f=0;f<n.milestones.length;f+=1){const y=n.milestones[f];n.milestoneOpacityStr[f]!=="0"&&(y.style.opacity="0",n.milestoneOpacityStr[f]="0"),n.milestoneVisible[f]!==!1&&(y.style.visibility="hidden",n.milestoneVisible[f]=!1),n.milestoneTransformStr[f]!==h&&(y.style.transform=h,n.milestoneTransformStr[f]=h),n.milestoneActive[f]!==!1&&(y.classList.remove("is-active"),n.milestoneActive[f]=!1)}n.lastMilestoneIndex=-2}const l=o>Tl?(1-on((o-Tl)/ou)).toFixed(3):"";l!==n.lastHudTailOpacity&&(n.hudRoot.style.opacity=l,n.lastHudTailOpacity=l)}if(r){for(let a=0;a<n.galleryBtns.length;a+=1)n.galleryBtns[a].classList.toggle("is-hovered",a===t);n.lastHoveredIndex=t}}}const pu=["ML & AI","Backend & Full-Stack","Systems & Graphics"],hu=["tum-msc","tucn-beng","u-porto","tu-sofia"],mu=["ntt-data","bosch-ro"];function xl(e,t){const n=new Map(t.map((o,s)=>[o,s]));return[...e].sort((o,s)=>{const r=n.get(o.id)??Number.MAX_SAFE_INTEGER,a=n.get(s.id)??Number.MAX_SAFE_INTEGER;return r-a})}function ee(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Mo(e){const t=e.trim();if(!t)return null;if(t.startsWith("./")||t.startsWith("/"))return t;try{const n=new URL(t);return n.protocol==="https:"||n.protocol==="http:"||n.protocol==="mailto:"?n.href:null}catch{return null}}function hr(e){return e.replace(/^https?:\/\//i,"").replace(/\/+$/,"")}function fu(){const e=ee(xo.email),t=ee(Mo(xo.githubUrl)??"#"),n=ee(Mo(xo.linkedinUrl)??"#"),o=ee(Mo(xo.siteUrl)??"#"),s=ee(hr(xo.githubUrl)),r=ee(hr(xo.siteUrl)),a=ee(hr(xo.linkedinUrl)),i=Da[0],u=i?Mo(i.url):null,c=i&&u?`
        <a
          class="cv-action-btn no-print"
          href="${ee(u)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          ${ee(i.name)}<span class="sr-only"> (opens in new tab)</span>
        </a>
      `:"",d=i&&u?`<a href="${ee(u)}">${ee(hr(i.url))}</a>`:"";return`
    <header class="cv-header">
      <p class="cv-eyebrow">Curriculum Vitae · Engineering &amp; Research</p>
      <h1 class="cv-name">Răzvan-Claudiu <em>Cosma</em></h1>
      <p class="cv-tagline">${ee(xo.tagline)}</p>
      <p class="cv-location">${ee(xo.location)}</p>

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
        ${c}
        <a
          class="cv-action-btn no-print"
          href="${n}"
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
        <span class="tabular-nums">${ee(xo.phonePrintOnly)}</span>
        <a href="${o}">${r}</a>
        <a href="${t}">${s}</a>
        ${d}
        <a href="${n}">${a}</a>
      </div>
    </header>
  `}function Cl(e){const t=ee(e.id),n=ee(e.kind),o=ee(Mo(e.logo)??""),s=!!e.expandedByDefault,r=e.kind==="experience"?"Experience":"Education",a=e.highlights.map(i=>`<li>${ee(i)}</li>`).join("");return`
    <article
      class="timeline-entry"
      data-kind="${n}"
      data-timeline-kind="${n}"
      data-timeline-id="${t}"
    >
      <div class="timeline-entry-header">
        <div class="timeline-identity">
          <div class="logo-badge">
            <img
              class="timeline-logo"
              src="${o}"
              alt="${ee(e.logoAlt)}"
              width="32"
              height="32"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div class="timeline-heading-group">
            <div class="timeline-org-row">
              <h4 class="timeline-org">${ee(e.organization)}</h4>
              <span class="timeline-kind-tag">${r}</span>
            </div>
            <p class="timeline-role">${ee(e.roleOrDegree)}</p>
          </div>
        </div>
        <div class="timeline-meta">
          <time class="timeline-period tabular-nums">${ee(e.period)}</time>
          <span class="timeline-location">${ee(e.location)}</span>
        </div>
      </div>

      <p class="timeline-summary">${ee(e.summary)}</p>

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
          ${a}
        </ul>
      </div>
    </article>
  `}function gu(){const e=xl(Ml.filter(s=>s.kind==="education"),hu),t=xl(Ml.filter(s=>s.kind==="experience"),mu),n=e.map(Cl).join(""),o=t.map(Cl).join("");return`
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
            ${n}
          </div>
        </div>
        <div class="timeline-group" data-timeline-kind="experience">
          <h3 class="timeline-group-heading" data-timeline-kind="experience">Experience</h3>
          <div class="timeline-group-entries">
            ${o}
          </div>
        </div>
      </div>
    </section>
  `}function vu(e){const t=Mo(e.githubUrl)??"#";return`
    <li class="org-roster-item">
      <a
        class="org-member-link${e.isSelf?" is-self":""}"
        href="${ee(t)}"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span class="org-member-name">${ee(e.name)}</span>
        <span class="org-member-handle">${ee(e.handle)}</span>
        <span class="sr-only"> (opens in new tab)</span>
      </a>
    </li>
  `}function yu(e){return`
    <button
      type="button"
      class="org-podium-item"
      data-rank="${e.rank}"
      data-open-project="${ee(e.projectId)}"
    >
      <span class="org-podium-rank tabular-nums">${ee(e.placement)}</span>
      <span class="org-podium-title">${ee(e.projectTitle)}</span>
      <span class="org-podium-meta">${ee(e.event)} · ${ee(e.challenge)}</span>
    </button>
  `}function bu(e,t){const n=ee(e.id),o=String(t+1).padStart(2,"0"),s=e.repoSlug??e.id,r=e.repoUrl?Mo(e.repoUrl):null,a=e.demoUrl?Mo(e.demoUrl):null,i=e.placement&&e.placementRank?`<span class="org-project-badge" data-rank="${e.placementRank}">${ee(e.placement)}</span>`:e.license?`<span class="org-project-badge is-license">${ee(e.license)}</span>`:"",u=e.event&&e.challenge?`${e.event} · ${e.challenge}`:e.context,c=e.metrics&&e.metrics.length>0?`
        <dl class="org-project-metrics">
          ${e.metrics.map(h=>`
                <div class="org-project-metric">
                  <dt class="org-project-metric-label">${ee(h.label)}</dt>
                  <dd class="org-project-metric-value tabular-nums">${ee(h.value)}</dd>
                </div>
              `).join("")}
        </dl>
      `:"",d=e.stack.map(h=>`<li class="stack-tag">${ee(h)}</li>`).join(""),m=r?`
      <a
        class="project-repo-link"
        href="${ee(r)}"
        target="_blank"
        rel="noopener noreferrer"
      >
        GitHub<span class="sr-only"> (opens in new tab)</span>
      </a>
    `:"",p=a?`
      <a
        class="org-demo-link"
        href="${ee(a)}"
        target="_blank"
        rel="noopener noreferrer"
      >
        Watch Demo<span class="sr-only"> (opens in new tab)</span>
      </a>
    `:"",l=[];return r&&l.push(`<span class="project-url print-only">${ee(r)}</span>`),a&&l.push(`<span class="project-url print-only">Demo: ${ee(a)}</span>`),`
    <article class="org-project-card" data-project-id="${n}">
      <div class="org-project-top">
        <span class="org-project-slug tabular-nums">${o} · ${ee(s)}</span>
        ${i}
      </div>

      <h4 class="org-project-title">
        <button
          type="button"
          class="org-project-title-btn"
          data-open-project="${n}"
        >
          ${ee(e.title)}
        </button>
      </h4>

      <p class="org-project-event">${ee(u)}</p>
      ${c}
      <p class="org-project-summary">${ee(e.summary)}</p>

      <ul class="project-stack org-project-stack" aria-label="Technology stack">
        ${d}
      </ul>

      <footer class="org-project-footer">
        <div class="org-project-actions">
          <button
            type="button"
            class="project-inspect-btn"
            data-open-project="${n}"
          >
            Inspect Architecture
          </button>
          ${m}
          ${p}
        </div>
        ${l.join("")}
      </footer>
    </article>
  `}function Mu(e){const t=i0(e),n=ee(Mo(e.url)??"#"),o=e.members.map(vu).join(""),s=e.podiums.map(yu).join(""),r=t.map((a,i)=>bu(a,i)).join("");return`
    <div class="org-dossier">
      <div class="org-masthead">
        <div class="org-identity">
          <div class="org-monogram" aria-hidden="true">${ee(e.monogram)}</div>
          <div class="org-identity-copy">
            <p class="org-kicker">GitHub Organization · Est. ${ee(e.founded)}</p>
            <h3 class="org-name">${ee(e.displayPrefix)}<em>${ee(e.displayItalic)}</em></h3>
            <p class="org-bio">${ee(e.bio)}</p>
            <p class="org-scope">${ee(e.scope)}</p>
            <span class="project-url print-only">${n}</span>
          </div>
        </div>

        <div class="org-roster">
          <h4 class="org-roster-heading">Core Team · ${e.members.length} Engineers</h4>
          <ul class="org-roster-list" aria-label="${ee(e.name)} core team">
            ${o}
          </ul>
        </div>
      </div>

      <div class="org-podium-strip" role="group" aria-label="${ee(e.name)} competition podiums">
        ${s}
      </div>

      <div class="org-projects-grid">
        ${r}
      </div>
    </div>
  `}function wu(){const e=Da[0];if(!e)return"";const t=i0(e),n=ee(Mo(e.url)??"#"),o=t.length===1?"Repository":"Repositories",s=e.podiums.length===1?"Podium":"Podiums";return`
    <section id="cv-onlychuds" class="cv-section" aria-labelledby="cv-onlychuds-heading">
      <div class="cv-section-header">
        <div class="cv-section-heading-group">
          <span class="cv-section-index tabular-nums" aria-hidden="true">02</span>
          <h2 id="cv-onlychuds-heading" class="section-heading">Organizations &amp; Collective</h2>
          <span class="org-section-count tabular-nums">
            ${ee(e.name)} · ${t.length} ${o} · ${e.podiums.length} ${s}
          </span>
        </div>
        <a
          class="org-profile-link no-print"
          href="${n}"
          target="_blank"
          rel="noopener noreferrer"
        >
          ${ee(e.handle)} <span aria-hidden="true">↗</span><span class="sr-only"> (opens in new tab)</span>
        </a>
      </div>

      ${Mu(e)}
    </section>
  `}function Su(e,t="Related repositories"){if(!e||e.length===0)return"";const n=e.map(o=>{const s=Mo(o.url);if(!s)return"";const r=ee(s);return`
        <span class="project-secondary-item">
          <a
            class="project-secondary-chip"
            href="${r}"
            target="_blank"
            rel="noopener noreferrer"
          >
            ${ee(o.label)}<span class="sr-only"> (opens in new tab)</span>
          </a>
          <span class="project-url print-only-inline">${r}</span>
        </span>
      `}).filter(Boolean).join("");return n?`<div class="project-secondary-links" aria-label="${ee(t)}">${n}</div>`:""}function Tu(e){const t=ee(e.id),n=ee(e.category),o=e.repoUrl?Mo(e.repoUrl):null,s=e.stack.map(d=>`<li class="stack-tag">${ee(d)}</li>`).join(""),r=e.highlights.map(d=>`<li>${ee(d)}</li>`).join(""),a=o?`
      <a
        class="project-repo-link"
        href="${ee(o)}"
        target="_blank"
        rel="noopener noreferrer"
      >
        GitHub Repository<span class="sr-only"> (opens in new tab)</span>
      </a>
    `:'<span class="repo-private-tag">Private / Local Repository</span>',i=o?`<span class="project-url print-only">${ee(o)}</span>`:"",u=e.featured?`
      <button
        type="button"
        class="project-inspect-btn"
        data-open-project="${t}"
      >
        Inspect Architecture
      </button>
    `:"",c=Su(e.secondaryLinks,e.secondaryLinksLabel);return`
    <article
      class="project-entry${e.featured?" is-featured":""}"
      data-category="${n}"
      data-project-id="${t}"
    >
      <div class="project-entry-header">
        <div class="project-meta">
          <span class="project-category">${n}</span>
          <span class="project-context">${ee(e.context)}</span>
        </div>
        <h3 class="project-title">${ee(e.title)}</h3>
      </div>

      <ul class="project-stack" aria-label="Technology stack">
        ${s}
      </ul>

      <div class="project-spec">
        <div class="project-spec-row">
          <span class="spec-label">Built</span>
          <p class="project-summary spec-value">${ee(e.summary)}</p>
        </div>
        <div class="project-spec-row">
          <span class="spec-label">Architecture</span>
          <p class="project-architecture spec-value">${ee(e.architecture)}</p>
        </div>
        <div class="project-spec-row">
          <span class="spec-label">Highlights</span>
          <ul class="project-highlights">
            ${r}
          </ul>
        </div>
      </div>

      <footer class="project-footer">
        <div class="project-footer-primary">
          ${a}
          ${u}
        </div>
        ${i}
        ${c}
      </footer>
    </article>
  `}function xu(){const e=jd(),t=pu.map(r=>{const a=ee(r);return`
      <button
        type="button"
        class="filter-btn"
        data-project-filter="${a}"
        aria-pressed="false"
      >
        ${a}
      </button>
    `}).join(""),n=e.map(Tu).join(""),o=e.filter(r=>r.featured).length,s=e.length-o;return`
    <section id="cv-projects" class="cv-section" aria-labelledby="cv-projects-heading">
      <div class="cv-section-header">
        <div class="cv-section-heading-group">
          <span class="cv-section-index tabular-nums" aria-hidden="true">03</span>
          <h2 id="cv-projects-heading" class="section-heading">Individual &amp; Academic Projects</h2>
          <span class="projects-count tabular-nums" aria-live="polite">
            Showing ${e.length} of ${e.length} projects
          </span>
        </div>
        <span class="projects-print-note print-only">
          ${o} featured in detail · ${s} archive condensed
        </span>
        <div class="filter-bar" role="group" aria-label="Filter projects by domain">
          <button
            type="button"
            class="filter-btn is-active"
            data-project-filter="all"
            aria-pressed="true"
          >
            All (${e.length})
          </button>
          ${t}
        </div>
      </div>

      <div class="projects-archive">
        ${n}
      </div>
    </section>
  `}function Cu(e){const t=e.projectId?`
      <button
        type="button"
        class="award-inspect-btn no-print"
        data-open-project="${ee(e.projectId)}"
      >
        Inspect System →
      </button>
    `:"";return`
    <article class="award-entry">
      <div class="recognition-entry-header">
        <h4 class="award-title">${ee(e.title)}</h4>
        <span class="award-period tabular-nums">${ee(e.period)}</span>
      </div>
      <p class="award-context">${ee(e.context)}</p>
      <p class="award-description">${ee(e.description)}</p>
      ${t}
    </article>
  `}function Au(e){return`
    <article class="volunteering-entry">
      <div class="recognition-entry-header">
        <h4 class="volunteering-title">${ee(e.organization)}</h4>
        <span class="volunteering-period tabular-nums">${ee(e.period)}</span>
      </div>
      <p class="volunteering-role">${ee(e.role)}</p>
      <p class="volunteering-description">${ee(e.description)}</p>
    </article>
  `}function Pu(){const e=Hd.map(Cu).join(""),t=Wd.map(Au).join("");return`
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
          ${e}
        </div>
        <div class="recognition-column">
          <h3 class="recognition-subheading">Leadership &amp; Volunteering</h3>
          ${t}
        </div>
      </div>
    </section>
  `}function Eu(e){const t=e.items.map(n=>`<li class="skill-item">${ee(n)}</li>`).join("");return`
    <article class="skill-group">
      <h3 class="skill-domain">${ee(e.domain)}</h3>
      <ul class="skill-list">
        ${t}
      </ul>
    </article>
  `}function ku(){return`
    <section id="cv-skills" class="cv-section" aria-labelledby="cv-skills-heading">
      <div class="cv-section-header">
        <div class="cv-section-heading-group">
          <span class="cv-section-index tabular-nums" aria-hidden="true">05</span>
          <h2 id="cv-skills-heading" class="section-heading">Technical Skills</h2>
        </div>
      </div>

      <div class="skills-matrix">
        ${Vd.map(Eu).join("")}
      </div>
    </section>
  `}function Iu(){const e=ee(xo.email),t=ee(Mo(xo.githubUrl)??"#"),n=ee(Mo(xo.linkedinUrl)??"#"),o=ee(hr(xo.siteUrl)),s=Da[0],r=s?Mo(s.url):null,a=s&&r?`
        <a
          class="cv-footer-link"
          href="${ee(r)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          ${ee(s.name)} Org<span class="sr-only"> (opens in new tab)</span>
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
          <a class="cv-footer-link" href="mailto:${e}">${e}</a>
          <a
            class="cv-footer-link"
            href="${t}"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub<span class="sr-only"> (opens in new tab)</span>
          </a>
          ${a}
          <a
            class="cv-footer-link"
            href="${n}"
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
        <p class="cv-colophon">${o}</p>
      </div>
    </footer>
  `}function Ru(e){e.innerHTML=`
    <div class="cv-container">
      ${fu()}
      ${gu()}
      ${wu()}
      ${xu()}
      ${Pu()}
      ${ku()}
      ${Iu()}
    </div>
  `}const p0={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class qs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const _u=new H0(-1,1,1,-1,0,1);class Fu extends Qo{constructor(){super(),this.setAttribute("position",new Us([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Us([0,2,0,0,2,0],2))}}const Du=new Fu;class Ui{constructor(t){this._mesh=new oe(Du,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,_u)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class h0 extends qs{constructor(t,n){super(),this.textureID=n!==void 0?n:"tDiffuse",t instanceof Dt?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ta.clone(t.uniforms),this.material=new Dt({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Ui(this.material)}render(t,n,o){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=o.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Al extends qs{constructor(t,n){super(),this.scene=t,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,n,o){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,i;this.inverse?(a=0,i=1):(a=1,i=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(i),r.buffers.stencil.setLocked(!0),t.setRenderTarget(o),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Lu extends qs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Pl{constructor(t,n){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),n===void 0){const o=t.getSize(new R);this._width=o.width,this._height=o.height,n=new vr(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:yr}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new h0(p0),this.copyPass.material.blending=W0,this.clock=new V0}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,n){this.passes.splice(n,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const n=this.passes.indexOf(t);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(t){for(let n=t+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const n=this.renderer.getRenderTarget();let o=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,o),a.needsSwap){if(o){const i=this.renderer.getContext(),u=this.renderer.state.buffers.stencil;u.setFunc(i.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),u.setFunc(i.EQUAL,1,4294967295)}this.swapBuffers()}Al!==void 0&&(a instanceof Al?o=!0:a instanceof Lu&&(o=!1))}}this.renderer.setRenderTarget(n)}reset(t){if(t===void 0){const n=this.renderer.getSize(new R);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,n){this._width=t,this._height=n;const o=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(o,s),this.renderTarget2.setSize(o,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(o,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Nu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Bu extends qs{constructor(){super();const t=Nu;this.uniforms=Ta.clone(t.uniforms),this.material=new j0({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Ui(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,n,o){this.uniforms.tDiffuse.value=o.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Pc.getTransfer(this._outputColorSpace)===X0&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Y0?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===q0?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Z0?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ec?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Q0?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===K0?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===J0&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Ou extends qs{constructor(t,n,o=null,s=null,r=null){super(),this.scene=t,this.camera=n,this.overrideMaterial=o,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new D}render(t,n,o){const s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:o),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}const Gu={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new D(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class js extends qs{constructor(t,n,o,s){super(),this.strength=n!==void 0?n:1,this.radius=o,this.threshold=s,this.resolution=t!==void 0?new R(t.x,t.y):new R(256,256),this.clearColor=new D(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new vr(r,a,{type:yr}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let m=0;m<this.nMips;m++){const p=new vr(r,a,{type:yr});p.texture.name="UnrealBloomPass.h"+m,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);const l=new vr(r,a,{type:yr});l.texture.name="UnrealBloomPass.v"+m,l.texture.generateMipmaps=!1,this.renderTargetsVertical.push(l),r=Math.round(r/2),a=Math.round(a/2)}const i=Gu;this.highPassUniforms=Ta.clone(i.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Dt({uniforms:this.highPassUniforms,vertexShader:i.vertexShader,fragmentShader:i.fragmentShader}),this.separableBlurMaterials=[];const u=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let m=0;m<this.nMips;m++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(u[m])),this.separableBlurMaterials[m].uniforms.invSize.value=new R(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new ue(1,1,1),new ue(1,1,1),new ue(1,1,1),new ue(1,1,1),new ue(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const d=p0;this.copyUniforms=Ta.clone(d.uniforms),this.blendMaterial=new Dt({uniforms:this.copyUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader,blending:Ao,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new D,this.oldClearAlpha=1,this.basic=new Gn,this.fsQuad=new Ui(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,n){let o=Math.round(t/2),s=Math.round(n/2);this.renderTargetBright.setSize(o,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(o,s),this.renderTargetsVertical[r].setSize(o,s),this.separableBlurMaterials[r].uniforms.invSize.value=new R(1/o,1/s),o=Math.round(o/2),s=Math.round(s/2)}render(t,n,o,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=o.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=o.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let i=this.renderTargetBright;for(let u=0;u<this.nMips;u++)this.fsQuad.material=this.separableBlurMaterials[u],this.separableBlurMaterials[u].uniforms.colorTexture.value=i.texture,this.separableBlurMaterials[u].uniforms.direction.value=js.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[u]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[u].uniforms.colorTexture.value=this.renderTargetsHorizontal[u].texture,this.separableBlurMaterials[u].uniforms.direction.value=js.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[u]),t.clear(),this.fsQuad.render(t),i=this.renderTargetsVertical[u];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(o),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeparableBlurMaterial(t){const n=[];for(let o=0;o<t;o++)n.push(.39894*Math.exp(-.5*o*o/(t*t))/t);return new Dt({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new R(.5,.5)},direction:{value:new R(.5,.5)},gaussianCoefficients:{value:n}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Dt({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}js.BlurDirectionX=new R(1,0);js.BlurDirectionY=new R(0,1);function No(e,t=!1){const n=e[0].index!==null,o=new Set(Object.keys(e[0].attributes)),s=new Set(Object.keys(e[0].morphAttributes)),r={},a={},i=e[0].morphTargetsRelative,u=new Qo;let c=0;for(let d=0;d<e.length;++d){const m=e[d];let p=0;if(n!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const l in m.attributes){if(!o.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+l+'" attribute exists among all geometries, or in none of them.'),null;r[l]===void 0&&(r[l]=[]),r[l].push(m.attributes[l]),p++}if(p!==o.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(i!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const l in m.morphAttributes){if(!s.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;a[l]===void 0&&(a[l]=[]),a[l].push(m.morphAttributes[l])}if(t){let l;if(n)l=m.index.count;else if(m.attributes.position!==void 0)l=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;u.addGroup(c,l,d),c+=l}}if(n){let d=0;const m=[];for(let p=0;p<e.length;++p){const l=e[p].index;for(let h=0;h<l.count;++h)m.push(l.getX(h)+d);d+=e[p].attributes.position.count}u.setIndex(m)}for(const d in r){const m=El(r[d]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;u.setAttribute(d,m)}for(const d in a){const m=a[d][0].length;if(m===0)break;u.morphAttributes=u.morphAttributes||{},u.morphAttributes[d]=[];for(let p=0;p<m;++p){const l=[];for(let f=0;f<a[d].length;++f)l.push(a[d][f][p]);const h=El(l);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;u.morphAttributes[d].push(h)}}return u}function El(e){let t,n,o,s=-1,r=0;for(let c=0;c<e.length;++c){const d=e[c];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=d.itemSize),n!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(o===void 0&&(o=d.normalized),o!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*n}const a=new t(r),i=new Et(a,n,o);let u=0;for(let c=0;c<e.length;++c){const d=e[c];if(d.isInterleavedBufferAttribute){const m=u/n;for(let p=0,l=d.count;p<l;p++)for(let h=0;h<n;h++){const f=d.getComponent(p,h);i.setComponent(p+m,h,f)}}else a.set(d.array,u);u+=d.count*n}return s!==void 0&&(i.gpuType=s),i}const Bt=[{id:0,pStart:.205,pPeak:.232,pEnd:.26,srcIndex:0,dstIndex:1,srcP:.207,dstP:.256,modeA:0,modeB:2,torsion:2.15,radialBurst:.3,flowAxis:[0,0,1]},{id:1,pStart:.345,pPeak:.372,pEnd:.4,srcIndex:1,dstIndex:2,srcP:.347,dstP:.396,modeA:1,modeB:2,torsion:1.75,radialBurst:.32,flowAxis:[0,1,0]},{id:2,pStart:.47,pPeak:.497,pEnd:.525,srcIndex:2,dstIndex:3,srcP:.472,dstP:.521,modeA:1,modeB:1,torsion:-1.65,radialBurst:.38,flowAxis:[0,1,0]},{id:3,pStart:.595,pPeak:.622,pEnd:.65,srcIndex:3,dstIndex:4,srcP:.597,dstP:.646,modeA:2,modeB:2,torsion:2.25,radialBurst:.36,flowAxis:[0,1,0]},{id:4,pStart:.73,pPeak:.757,pEnd:.785,srcIndex:4,dstIndex:5,srcP:.732,dstP:.781,modeA:1,modeB:0,torsion:-2.1,radialBurst:.3,flowAxis:[0,1,0]},{id:5,pStart:.865,pPeak:.892,pEnd:.922,srcIndex:5,dstIndex:6,srcP:.867,dstP:.918,modeA:4,modeB:3,torsion:1.1,radialBurst:.24,flowAxis:[0,0,1]}],Br=`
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

float evalMorphField(vec3 p, vec3 center, float span, float mode) {
  vec3 d = p - center;
  float safeSpan = max(span, 0.1);
  if (mode < 0.5) {
    return clamp((d.y / safeSpan) * 0.5 + 0.5, 0.0, 1.0);
  }
  if (mode < 1.5) {
    return clamp(length(d) / safeSpan, 0.0, 1.0);
  }
  if (mode < 2.5) {
    return clamp(1.0 - length(d) / safeSpan, 0.0, 1.0);
  }
  if (mode < 3.5) {
    return clamp(abs(d.x) / safeSpan, 0.0, 1.0);
  }
  if (mode < 4.5) {
    return clamp(0.5 - (d.y / safeSpan) * 0.5, 0.0, 1.0);
  }
  return clamp((d.z / safeSpan) * 0.5 + 0.5, 0.0, 1.0);
}
`,Uu=`
vec3 fastCurl3D(vec3 p, float t) {
  vec3 q1 = p * 1.13;
  vec3 q2 = p * 2.27 + vec3(1.7, -2.3, 0.9);
  float t1 = t * 0.85;
  float t2 = t * -1.35;

  vec3 c1 = vec3(
    sin(q1.y + 0.71 * q1.z + t1) + cos(0.63 * q1.z - q1.y + t1 * 0.7),
    sin(q1.z + 0.67 * q1.x - t1) + cos(0.59 * q1.x - q1.z - t1 * 0.8),
    sin(q1.x + 0.73 * q1.y + t1 * 0.9) + cos(0.61 * q1.y - q1.x + t1)
  );

  vec3 c2 = vec3(
    cos(q2.y - 0.83 * q2.z + t2) - sin(0.57 * q2.z + q2.y - t2 * 0.6),
    cos(q2.z - 0.79 * q2.x - t2) - sin(0.53 * q2.x + q2.z + t2 * 0.7),
    cos(q2.x - 0.89 * q2.y + t2 * 0.8) - sin(0.61 * q2.y + q2.x - t2)
  );

  return (c1 + c2 * 0.45) * 0.52;
}
`;function gt(e){return e<=0?0:e>=1?1:e}function wt(e,t,n){const o=t-e;if(o===0)return n>=t?1:0;const s=gt((n-e)/o);return s*s*(3-2*s)}function wo(e,t,n){const o=t-e;if(o===0)return n>=t?1:0;const s=gt((n-e)/o);return s*s*s*(s*(s*6-15)+10)}function os(e){return e-Math.floor(e)}function Yn(e,t,n){return e+(t-e)*n}function Rn(e,t,n){let o=os(e*.1031),s=os(t*.1031),r=os(n*.1031);const a=o*(s+33.33)+s*(r+33.33)+r*(o+33.33);return o+=a,s+=a,r+=a,os((o+s)*r)}function zu(e,t,n){const o=Math.floor(e),s=Math.floor(t),r=Math.floor(n),a=os(e),i=os(t),u=os(n),c=a*a*(3-2*a),d=i*i*(3-2*i),m=u*u*(3-2*u),p=Rn(o,s,r),l=Rn(o+1,s,r),h=Rn(o,s+1,r),f=Rn(o+1,s+1,r),y=Rn(o,s,r+1),g=Rn(o+1,s,r+1),w=Rn(o,s+1,r+1),v=Rn(o+1,s+1,r+1),b=Yn(p,l,c),S=Yn(h,f,c),T=Yn(y,g,c),x=Yn(w,v,c),P=Yn(b,S,d),E=Yn(T,x,d);return Yn(P,E,m)-.5}function $u(e,t,n,o,s,r,a,i){const u=e-o,c=t-s,d=n-r,m=a>.1?a:.1;return i<.5?gt(c/m*.5+.5):i<1.5?gt(Math.hypot(u,c,d)/m):i<2.5?gt(1-Math.hypot(u,c,d)/m):i<3.5?gt(Math.abs(u)/m):i<4.5?gt(.5-c/m*.5):gt(d/m*.5+.5)}function wi(e){const t=_d;let n=0;for(let o=0;o<Bt.length;o++){const s=(e-Bt[o].pPeak)/t;n+=Math.exp(-s*s)}return gt(n)}function zi(e){for(let t=0;t<Bt.length;t++){const n=Bt[t];if(e>=n.pStart&&e<=n.pEnd){const o=Math.max(n.pEnd-n.pStart,1e-6);return{bridge:n,localT:gt((e-n.pStart)/o)}}}return null}function us(e){let o=1;for(let s=0;s<Bt.length;s++){const r=Bt[s],a=r.pStart-.008,i=r.pEnd+.008,u=1-wo(a-.012,a,e),c=wo(i,i+.012,e),d=e<a?u:e>i?c:0;d<o&&(o=d)}return o}function Wo(e){return{dissolveA:wo(0,.58,e),assembleB:wo(.42,1,e)}}const Hu="morph-dissolve-v2",m0=`
uniform float uMorphAmount;
uniform float uMorphMode;
uniform vec3 uMorphCenter;
uniform float uMorphSpan;
uniform float uMorphNoiseScale;
uniform float uMorphEdgeWidth;
uniform vec3 uMorphEdgeColor;
uniform vec3 uMorphCoreColor;
uniform float uMorphPeelAmp;
uniform float uMorphSwirlAmp;
uniform float uMorphPeelBand;
uniform float uMorphDirection;
varying vec3 vMorphWorldPos;
${Br}
`,Wu=`
#include <common>
${m0}
`,Vu=`
#include <beginnormal_vertex>
vec4 morphLocalPos = vec4(position, 1.0);
#ifdef USE_INSTANCING
  morphLocalPos = instanceMatrix * morphLocalPos;
#endif
vec4 morphRestWp = modelMatrix * morphLocalPos;
vMorphWorldPos = morphRestWp.xyz;

float morphPeelWeight = 0.0;
float morphCellRand = 0.5;
vec3 morphSafeN = vec3(0.0, 1.0, 0.0);
vec3 morphTangentSwirl = vec3(1.0, 0.0, 0.0);

if (uMorphAmount > 0.001 && uMorphAmount < 0.999 && uMorphPeelAmp > 0.0001) {
  float mField = evalMorphField(morphRestWp.xyz, uMorphCenter, uMorphSpan, uMorphMode);
  float mN = morphNoise3(morphRestWp.xyz * uMorphNoiseScale);
  float mThreshold = mix(-0.26, 1.26, uMorphAmount);
  float mDiff = mField + mN * 0.24 - mThreshold;
  float peelProx = 1.0 - smoothstep(0.0, max(uMorphPeelBand, 0.05), max(mDiff, 0.0));
  float morphEnv = smoothstep(0.0, 0.08, uMorphAmount) * (1.0 - smoothstep(0.92, 1.0, uMorphAmount));
  morphPeelWeight = peelProx * peelProx * morphEnv;
  morphCellRand = morphHash31(floor(morphRestWp.xyz * uMorphNoiseScale * 2.2));

  float morphNLen = length(objectNormal);
  morphSafeN = morphNLen > 0.0001 ? objectNormal / morphNLen : vec3(0.0, 1.0, 0.0);
  vec3 morphRefAxis = abs(morphSafeN.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 morphSwirlRaw = cross(morphSafeN, morphRefAxis);
  float morphSwirlLen = length(morphSwirlRaw);
  morphTangentSwirl = morphSwirlLen > 0.0001 ? morphSwirlRaw / morphSwirlLen : vec3(1.0, 0.0, 0.0);

  if (morphPeelWeight > 0.0001) {
    vec3 morphTiltedN = morphSafeN + morphTangentSwirl * (morphPeelWeight * 0.35 * (morphCellRand * 2.0 - 1.0));
    float morphTiltedLen = length(morphTiltedN);
    objectNormal = morphTiltedLen > 0.0001 ? morphTiltedN / morphTiltedLen : morphSafeN;
  }
}
`,ju=`
#include <begin_vertex>
if (morphPeelWeight > 0.0001) {
  transformed += morphSafeN * (morphPeelWeight * uMorphPeelAmp * (0.55 + 0.85 * morphCellRand))
    + morphTangentSwirl * (morphPeelWeight * uMorphSwirlAmp * (morphCellRand * 2.0 - 1.0) * uMorphDirection);
}
`,Xu=`
#include <common>
${m0}
`,Yu=`
#include <clipping_planes_fragment>
float morphCliffFactor = 0.0;
float morphCrackFactor = 0.0;
if (uMorphAmount > 0.001) {
  if (uMorphAmount >= 0.999) discard;
  float mField = evalMorphField(vMorphWorldPos, uMorphCenter, uMorphSpan, uMorphMode);
  float mN = morphNoise3(vMorphWorldPos * uMorphNoiseScale);
  float mThreshold = mix(-0.26, 1.26, uMorphAmount);
  float mDiff = mField + mN * 0.24 - mThreshold;
  if (mDiff < 0.0) discard;
  float edgeW = max(uMorphEdgeWidth, 0.001);
  morphCliffFactor = 1.0 - smoothstep(0.0, edgeW, mDiff);
  float mRidge = 1.0 - abs(morphNoise3(vMorphWorldPos * uMorphNoiseScale * 3.6) * 2.0);
  morphCrackFactor = smoothstep(0.76, 0.96, mRidge) * (1.0 - smoothstep(0.0, edgeW * 2.6, mDiff));
}
`,qu=`
#include <color_fragment>
if (morphCliffFactor > 0.001) {
  diffuseColor.rgb *= 1.0 - morphCliffFactor * 0.52;
}
`,Zu=`
#include <emissivemap_fragment>
if (morphCliffFactor > 0.001 || morphCrackFactor > 0.001) {
  totalEmissiveRadiance += mix(uMorphEdgeColor, uMorphCoreColor, morphCliffFactor * morphCliffFactor) * (morphCliffFactor * 3.1)
    + uMorphEdgeColor * (morphCrackFactor * 1.15);
}
`;function In(e){return{uMorphAmount:{value:0},uMorphMode:{value:(e==null?void 0:e.mode)??0},uMorphCenter:{value:new ue},uMorphSpan:{value:(e==null?void 0:e.span)??2.4},uMorphNoiseScale:{value:(e==null?void 0:e.noiseScale)??1.65},uMorphEdgeWidth:{value:(e==null?void 0:e.edgeWidth)??.09},uMorphEdgeColor:{value:new D((e==null?void 0:e.edgeColor)??"#9B87F5")},uMorphCoreColor:{value:new D((e==null?void 0:e.coreColor)??"#ECEAF4")},uMorphPeelAmp:{value:(e==null?void 0:e.peelAmp)??.14},uMorphSwirlAmp:{value:(e==null?void 0:e.swirlAmp)??.09},uMorphPeelBand:{value:(e==null?void 0:e.peelBand)??.18},uMorphDirection:{value:(e==null?void 0:e.direction)??1}}}function qe(e,t,n="v2"){return e.customProgramCacheKey=()=>Hu,e.onBeforeCompile=o=>{o.uniforms.uMorphAmount=t.uMorphAmount,o.uniforms.uMorphMode=t.uMorphMode,o.uniforms.uMorphCenter=t.uMorphCenter,o.uniforms.uMorphSpan=t.uMorphSpan,o.uniforms.uMorphNoiseScale=t.uMorphNoiseScale,o.uniforms.uMorphEdgeWidth=t.uMorphEdgeWidth,o.uniforms.uMorphEdgeColor=t.uMorphEdgeColor,o.uniforms.uMorphCoreColor=t.uMorphCoreColor,o.uniforms.uMorphPeelAmp=t.uMorphPeelAmp,o.uniforms.uMorphSwirlAmp=t.uMorphSwirlAmp,o.uniforms.uMorphPeelBand=t.uMorphPeelBand,o.uniforms.uMorphDirection=t.uMorphDirection,o.vertexShader=o.vertexShader.replace("#include <common>",Wu).replace("#include <beginnormal_vertex>",Vu).replace("#include <begin_vertex>",ju),o.fragmentShader=o.fragmentShader.replace("#include <common>",Xu).replace("#include <clipping_planes_fragment>",Yu).replace("#include <color_fragment>",qu).replace("#include <emissivemap_fragment>",Zu)},e.needsUpdate=!0,e}function Qu(e,t,n="v2"){for(const o of e)qe(o,t,n)}function As(e){return Math.max(0,Math.min(1,e))}function an(e,t,n){const o=As((n-e)/(t-e));return o*o*(3-2*o)}function Io(e,t,n){return e+(t-e)*n}const Oo=[.258,.288,.318,.346];function Ku(e){return e<=Oo[0]+.0055?0:e<Oo[1]-.0055?an(Oo[0]+.0055,Oo[1]-.0055,e):e<=Oo[1]+.0055?1:e<Oo[2]-.0055?1+an(Oo[1]+.0055,Oo[2]-.0055,e):e<=Oo[2]+.0055?2:e<Oo[3]-.0055?2+an(Oo[2]+.0055,Oo[3]-.0055,e):3}function Ju(e){const t=e.index?e.toNonIndexed():e.clone();if(t.getAttribute("normal")||t.computeVertexNormals(),!t.getAttribute("uv")){const n=t.getAttribute("position").count;t.setAttribute("uv",new Et(new Float32Array(n*2),2))}for(const n of Object.keys(t.attributes))n!=="position"&&n!=="normal"&&n!=="uv"&&t.deleteAttribute(n);return t}function f0(e){const t=e.map(Ju),n=No(t,!1);for(const o of t)o.dispose();for(const o of e)o.dispose();if(!n)throw new Error("ChronometerRingAssembly: failed to merge BufferGeometries");return n}function ep(){const s=460.2828282828283,r=512-s,a=document.createElement("canvas");a.width=1024,a.height=1024;const i=a.getContext("2d"),u=document.createElement("canvas");u.width=1024,u.height=1024;const c=u.getContext("2d");i.fillStyle="#0B0B17",i.fillRect(0,0,1024,1024),c.fillStyle="#808080",c.fillRect(0,0,1024,1024);for(let h=0;h<42;h++){const f=h/41,y=s+f*r,g=12+h%3*3;i.beginPath(),i.arc(512,512,y,0,Math.PI*2),i.strokeStyle=`rgba(${g+6}, ${g+5}, ${g+22}, 0.55)`,i.lineWidth=1.5,i.stroke();const w=120+h%2*14;c.beginPath(),c.arc(512,512,y,0,Math.PI*2),c.strokeStyle=`rgb(${w},${w},${w})`,c.lineWidth=1.2,c.stroke()}const d=[{frac:.94,lw:2.2,aColor:"#6D688B",bColor:"#282828"},{frac:.89,lw:1,aColor:"#3E3A5A",bColor:"#484848"},{frac:.08,lw:1.6,aColor:"#5B5679",bColor:"#343434"},{frac:.03,lw:2,aColor:"#2E2B46",bColor:"#222222"}];for(const h of d){const f=s+h.frac*r;i.beginPath(),i.arc(512,512,f,0,Math.PI*2),i.strokeStyle=h.aColor,i.lineWidth=h.lw,i.stroke(),c.beginPath(),c.arc(512,512,f,0,Math.PI*2),c.strokeStyle=h.bColor,c.lineWidth=h.lw+.8,c.stroke()}for(let h=0;h<120;h++){const f=h/120*Math.PI*2-Math.PI*.5,y=h%10===0,g=h%2===0,w=s+r*(y?.24:g?.42:.62),v=s+r*.92,b=Math.cos(f),S=Math.sin(f);i.beginPath(),i.moveTo(512+b*w,512+S*w),i.lineTo(512+b*v,512+S*v),i.strokeStyle=y?"#C4BFE0":g?"#7D789C":"#413D5B",i.lineWidth=y?2.6:g?1.5:1,i.stroke(),c.beginPath(),c.moveTo(512+b*w,512+S*w),c.lineTo(512+b*v,512+S*v),c.strokeStyle=y?"#181818":g?"#383838":"#565656",c.lineWidth=y?3.2:g?1.9:1.2,c.stroke()}const m=s+r*.165;i.font="600 13px ui-monospace, SFMono-Regular, Menlo, monospace",i.textAlign="center",i.textBaseline="middle",c.font="600 13px ui-monospace, SFMono-Regular, Menlo, monospace",c.textAlign="center",c.textBaseline="middle";for(let h=30;h<360;h+=30){if(h%90===0)continue;const f=h*Math.PI/180-Math.PI*.5,y=512+Math.cos(f)*m,g=512+Math.sin(f)*m,w=h.toString().padStart(3,"0");i.save(),i.translate(y,g),i.rotate(f+Math.PI*.5),i.fillStyle="#9D9AB5",i.fillText(w,0,0),i.restore(),c.save(),c.translate(y,g),c.rotate(f+Math.PI*.5),c.fillStyle="#2B2B2B",c.fillText(w,0,0),c.restore()}const p=new zs(a);p.colorSpace=Ys,p.anisotropy=4,p.needsUpdate=!0;const l=new zs(u);return l.colorSpace=ds,l.anisotropy=4,l.needsUpdate=!0,{albedo:p,bump:l}}function tp(){const t=document.createElement("canvas");t.width=128,t.height=128;const n=t.getContext("2d"),o=128*.5,s=n.createRadialGradient(o,o,0,o,o,o);s.addColorStop(0,"rgba(236, 234, 244, 0.95)"),s.addColorStop(.18,"rgba(196, 181, 253, 0.72)"),s.addColorStop(.42,"rgba(155, 135, 245, 0.28)"),s.addColorStop(.75,"rgba(110, 86, 207, 0.06)"),s.addColorStop(1,"rgba(110, 86, 207, 0.0)"),n.fillStyle=s,n.fillRect(0,0,128,128),n.save(),n.translate(o,o),n.globalCompositeOperation="lighter";const r=n.createLinearGradient(-o,0,o,0);r.addColorStop(0,"rgba(196,181,253,0)"),r.addColorStop(.42,"rgba(196,181,253,0.18)"),r.addColorStop(.5,"rgba(236,234,244,0.65)"),r.addColorStop(.58,"rgba(196,181,253,0.18)"),r.addColorStop(1,"rgba(196,181,253,0)"),n.fillStyle=r,n.fillRect(-o,-1.5,128,3),n.rotate(Math.PI*.5),n.fillRect(-o,-1.5,128,3),n.restore();const a=new zs(t);return a.colorSpace=Ys,a.needsUpdate=!0,a}function op(e,t){e.computeVertexNormals();const n=e.getAttribute("position"),o=e.getAttribute("normal"),s=Math.floor(n.count/(t+1));if(!(s<=0)){for(let r=0;r<s;r++){const a=r,i=t*s+r;if(i>=n.count)continue;const u=o.getX(a)+o.getX(i),c=o.getY(a)+o.getY(i),d=o.getZ(a)+o.getZ(i),m=Math.hypot(u,c,d);if(m>1e-6){const p=1/m;o.setXYZ(a,u*p,c*p,d*p),o.setXYZ(i,u*p,c*p,d*p)}}o.needsUpdate=!0}}function kl(e,t,n,o,s){const r=[],a=new $t;a.absarc(0,0,e,0,Math.PI*2,!1);const i=new _r;i.absarc(0,0,e-.088,0,Math.PI*2,!0),a.holes.push(i);const u=new Ct(a,{depth:n,bevelEnabled:!0,bevelThickness:o,bevelSize:o,bevelSegments:2,curveSegments:32});u.translate(0,0,-n*.5),r.push(u);const c=new $t,d=e-.035,m=t;c.moveTo(-.072,d),c.bezierCurveTo(-.088,d+.16,-.076,m-.18,-.048,m-.06),c.lineTo(-.072,m-.015),c.quadraticCurveTo(0,m+.048,.072,m-.015),c.lineTo(.048,m-.06),c.bezierCurveTo(.076,m-.18,.088,d+.16,.072,d),c.closePath();const p=d+.11,l=m-.135,h=new _r;h.moveTo(-.036,p),h.quadraticCurveTo(0,p-.04,.036,p),h.lineTo(.022,l),h.quadraticCurveTo(0,l+.032,-.022,l),h.closePath(),c.holes.push(h);const f=new Ct(c,{depth:n,bevelEnabled:!0,bevelThickness:o,bevelSize:o*.85,bevelSegments:2,curveSegments:16});f.translate(0,0,-n*.5);for(let y=0;y<3;y++){const g=y/3*Math.PI*2,w=f.clone();w.rotateZ(g),r.push(w);{const v=new $t;v.moveTo(-.034,m-.02),v.lineTo(-.026,1.195),v.lineTo(.026,1.195),v.lineTo(.034,m-.02),v.closePath();const b=new Ct(v,{depth:n*.88,bevelEnabled:!0,bevelThickness:o*.7,bevelSize:o*.6,bevelSegments:1});b.translate(0,0,-n*.44-.008),b.rotateZ(g),r.push(b)}}return f.dispose(),f0(r)}function np(){const o=Math.PI*2/15,s=new $t;for(let m=0;m<15;m++){const p=m*o,l=p,h=p+o*.34,f=p+o*.48,y=p+o*.6,g=p+o*.82,w=Math.cos(l)*.43,v=Math.sin(l)*.43;m===0?s.moveTo(w,v):s.lineTo(w,v),s.lineTo(Math.cos(h)*.56,Math.sin(h)*.56),s.lineTo(Math.cos(f)*(.56-.012),Math.sin(f)*(.56-.012)),s.lineTo(Math.cos(y)*(.43+.018),Math.sin(y)*(.43+.018)),s.lineTo(Math.cos(g)*.43,Math.sin(g)*.43)}s.closePath();const r=new _r;r.absarc(0,0,.075,0,Math.PI*2,!0),s.holes.push(r);const a=5,i=Math.PI*2/a,u=.145,c=.365;for(let m=0;m<a;m++){const p=m*i,l=.36,h=.48,f=new _r;f.absarc(0,0,u,p-l,p+l,!1),f.absarc(0,0,c,p+h,p-h,!0),f.closePath(),s.holes.push(f)}const d=new Ct(s,{depth:.02,bevelEnabled:!0,bevelThickness:.004,bevelSize:.003,bevelSegments:1,curveSegments:12});return d.translate(0,0,-.01),d}function sp(){const e=[],t=[new R(.748,-.013),new R(.792,-.013),new R(.798,-.006),new R(.798,.006),new R(.792,.013),new R(.748,.013),new R(.742,.006),new R(.742,-.006),new R(.748,-.013)],n=new $o(t,72);n.rotateX(Math.PI*.5),e.push(n);const o=new Pn(.118,.014,8,28);e.push(o);const s=new zt(.018,.64,.012);for(let i=0;i<3;i++){const u=i/3*Math.PI*2+Math.PI/6,c=s.clone();c.translate(0,.435,0),c.rotateZ(u),e.push(c)}s.dispose();const r=new vo(.011,.011,.022,8),a=new vo(.021,.018,.014,8);for(let i=0;i<8;i++){const u=i/8*Math.PI*2,c=Math.sin(u),d=Math.cos(u),m=r.clone();m.rotateZ(-u),m.translate(c*.805,d*.805,0),e.push(m);const p=a.clone();p.rotateZ(-u),p.translate(c*.819,d*.819,0),e.push(p)}return r.dispose(),a.dispose(),f0(e)}function rp(){const e=[];for(let a=0;a<=140;a++){const i=a/140,u=i*3.5*Math.PI*2,c=Io(.145,.365,i);e.push(new ue(Math.cos(u)*c,Math.sin(u)*c,0))}const r=new as(e);return new Wn(r,128,.0042,6,!1)}function Il(e,t,n,o){const s=[new R(.001,-o),new R(e*.58,-o*.52),new R(e,-.004),new R(e,.005),new R(e*.84,n*.56),new R(t,n),new R(.001,n)],r=new $o(s,8),a=r.toNonIndexed();return r.dispose(),a.computeVertexNormals(),a}function ap(){const e=new $t;e.moveTo(-.32,-.5),e.lineTo(.32,-.5),e.lineTo(.5,.5),e.lineTo(-.5,.5),e.closePath();const t=new Ct(e,{depth:.72,bevelEnabled:!0,bevelThickness:.14,bevelSize:.08,bevelSegments:2});return t.translate(0,0,-.36),t}function ip(){const e=new $t;e.moveTo(-.392,-.125),e.lineTo(-.392,.036),e.lineTo(-.332,.102),e.lineTo(.068,.106),e.lineTo(.128,.064),e.lineTo(.128,-.058),e.lineTo(.068,-.058),e.lineTo(.052,-.016),e.lineTo(.02,.016),e.lineTo(-.335,.016),e.lineTo(-.355,-.125),e.closePath();const t=new Ct(e,{depth:.18,bevelEnabled:!0,bevelThickness:.012,bevelSize:.008,bevelSegments:2});return t.translate(0,0,-.09),t.rotateY(-Math.PI*.5),t}function lp(e){const t=[],n=[],o=[],s=[],r=we=>(t.push(we),we),a=we=>(n.push(we),we),i=we=>(n.push(we),o.push(we),we),u=we=>(s.push(we),we),c=ep();u(c.albedo),u(c.bump);const d=u(tp()),m=new ft;m.name="ChronometerRingAssembly",m.visible=!0;const p=new ft;m.add(p);const l=new ft;p.add(l);const h=new ft;p.add(h);const f=new ft;p.add(f);const y=new ft;f.add(y);const g=new ft;g.position.z=-.028,y.add(g);const w=new ft;w.position.z=.012,y.add(w);const v=new ft;f.add(v);const b=[new R(1.66,-.145),new R(1.74,-.145),new R(1.78,-.1),new R(1.98,-.1),new R(2.02,-.182),new R(2.11,-.182),new R(2.15,-.132),new R(2.15,-.04),new R(2.126,-.016),new R(2.126,.016),new R(2.15,.04),new R(2.15,.132),new R(2.11,.182),new R(2.02,.182),new R(1.98,.088),new R(1.78,.088),new R(1.74,.15),new R(1.66,.15),new R(1.66,-.145)],S=96,T=r(new $o(b,S)),x=T.getAttribute("position");for(let we=0;we<x.count;we++){const mt=x.getX(we),Ft=x.getY(we),So=x.getZ(we),jt=Math.hypot(mt,So);if(jt>=2.115&&Math.abs(Ft)<=.142){const Ko=Math.atan2(So,mt),Bo=an(.42,.99,Math.cos(12*Ko));if(Bo>0){const oo=1-an(.085,.142,Math.abs(Ft)),Vo=.036*Bo*oo,To=(jt-Vo)/jt;x.setX(we,mt*To),x.setZ(we,So*To)}}}x.needsUpdate=!0,op(T,S);const P=i(new De({color:2236984,metalness:.93,roughness:.28,normalMap:e.brushedNormal,normalScale:new R(.14,.14),roughnessMap:e.brushedRoughness,envMapIntensity:1.25,transparent:!1,depthWrite:!0,opacity:1})),E=i(new De({color:13683940,metalness:.96,roughness:.17,normalMap:e.brushedNormal,normalScale:new R(.07,.07),envMapIntensity:1.4,transparent:!1,depthWrite:!0,opacity:1})),A=new oe(T,P);A.rotation.x=Math.PI*.5,h.add(A);const N=r(new vo(.022,.022,.095,6)),_=new kt(N,E,12),$=new An;for(let we=0;we<12;we++){const mt=we/12*Math.PI*2;$.position.set(Math.sin(mt)*2.118,Math.cos(mt)*2.118,0),$.rotation.set(Math.PI*.5,0,-mt),$.scale.set(.65,1,1.15),$.updateMatrix(),_.setMatrixAt(we,$.matrix)}_.instanceMatrix.needsUpdate=!0,_.matrixAutoUpdate=!1,_.updateMatrix(),h.add(_);const j=r(new Pn(1.715,.011,12,S)),X=i(new De({color:7231183,emissive:new D("#6E56CF"),emissiveIntensity:.48,metalness:.85,roughness:.2,envMapIntensity:1.2,transparent:!1,depthWrite:!0,opacity:1})),Z=new oe(j,X);Z.position.z=.156,h.add(Z);const O=r(new kc(1.78,1.98,S,1)),te=i(new De({color:16777215,map:c.albedo,bumpMap:c.bump,bumpScale:.012,metalness:.68,roughness:.36,envMapIntensity:1.1,transparent:!1,depthWrite:!0,opacity:1})),z=new oe(O,te);z.position.z=.095,h.add(z);const M=[new R(1.355,-.075),new R(1.645,-.075),new R(1.67,-.045),new R(1.67,.045),new R(1.64,.088),new R(1.395,.088),new R(1.35,.052),new R(1.35,-.052),new R(1.355,-.075)],ne=r(new $o(M,S)),ce=i(new dn({color:2497614,emissive:new D("#6E56CF"),emissiveIntensity:.14,roughness:.1,metalness:.08,clearcoat:1,clearcoatRoughness:.06,ior:1.52,reflectivity:.92,envMapIntensity:1.55,transparent:!0,depthWrite:!1,opacity:.52})),L=new oe(ne,ce);L.rotation.x=Math.PI*.5,h.add(L);const k=60,B=k-4,re=r(ap()),H=a(new De({color:16777215,metalness:.9,roughness:.2,envMapIntensity:1.35,transparent:!1,depthWrite:!0,opacity:1})),q=new kt(re,H,B),se=new D("#ECEAF4"),me=new D("#4A4668"),ve=1.88;let Q=0;for(let we=0;we<k;we++){if(we%15===0)continue;const mt=we/k*Math.PI*2,Ft=we%5===0,So=Ft?.142:.078,jt=Ft?.028:.015,Ko=Ft?.036:.022;$.position.set(Math.sin(mt)*ve,Math.cos(mt)*ve,.114),$.rotation.set(0,0,-mt),$.scale.set(jt,So,Ko),$.updateMatrix(),q.setMatrixAt(Q,$.matrix),q.setColorAt(Q,Ft?se:me),Q++}q.instanceMatrix.needsUpdate=!0,q.instanceColor&&(q.instanceColor.needsUpdate=!0),q.matrixAutoUpdate=!1,q.updateMatrix(),h.add(q);const W=r(Il(.068,.041,.03,.036)),he=[new R(.048,-.022),new R(.106,-.022),new R(.098,.012),new R(.084,.024),new R(.068,.024),new R(.062,-.008),new R(.048,-.022)],Se=r(new $o(he,16)),ye=r(new zt(.014,.028,.016)),C=r(new bo(.38,.38)),ze=[],We=[],pt=[],Pe=[],et=2.055,Be=new D("#6334A8"),Ze=new D("#C4B5FD"),Xe=new D;for(let we=0;we<4;we++){const mt=we*Math.PI*.5,Ft=Math.sin(mt)*et,So=Math.cos(mt)*et,jt=new ft;jt.position.set(Ft,So,.194),jt.rotation.z=-mt,h.add(jt);const Ko=new oe(Se,P);Ko.rotation.x=Math.PI*.5,jt.add(Ko);for(let hn=0;hn<4;hn++){const Jo=hn*Math.PI/2+Math.PI/4,Tt=new oe(ye,E);Tt.position.set(Math.cos(Jo)*.066,Math.sin(Jo)*.066,.024),Tt.rotation.z=Jo-Math.PI*.5,Tt.rotation.x=-.32,jt.add(Tt)}const Bo=i(new dn({color:Be.clone(),emissive:Be.clone(),emissiveIntensity:.3,metalness:.12,roughness:.08,clearcoat:1,clearcoatRoughness:.04,ior:1.77,reflectivity:1,envMapIntensity:1.7,flatShading:!0,transparent:!1,depthWrite:!0,opacity:1}));ze.push(Bo);const oo=new oe(W,Bo);oo.position.set(0,0,.02),oo.rotation.x=Math.PI*.5,oo.rotation.y=Math.PI/8,oo.scale.set(.95,1,1.24),jt.add(oo),We.push(oo);const Vo=a(new Gn({map:d,color:new D("#C4B5FD"),transparent:!0,opacity:0,blending:Ao,depthWrite:!1}));pt.push(Vo);const To=new oe(C,Vo);To.position.set(0,0,.056),To.userData.skipMorphSample=!0,To.userData.skipSurfaceSample=!0,jt.add(To),Pe.push(To)}const Ne=new ft;Ne.position.set(0,2.22,.16),l.add(Ne);const Ae=r(ip()),Qe=i(new De({color:1447462,metalness:.92,roughness:.24,normalMap:e.brushedNormal,normalScale:new R(.1,.1),envMapIntensity:1.35,transparent:!1,depthWrite:!0,opacity:1})),nt=new oe(Ae,Qe);Ne.add(nt);const Re=r(new vo(.022,.022,.228,6)),I=new oe(Re,E);I.rotation.z=Math.PI*.5,I.position.set(0,.048,-.085),Ne.add(I);const ae=r(new ed(.024,.125,4)),V=new oe(ae,E);V.position.set(0,-.078,.098),V.rotation.set(0,Math.PI*.25,Math.PI),Ne.add(V);const ge=r(new zt(.016,.096,.014)),Oe=i(new De({color:10192885,emissive:new D("#9B87F5"),emissiveIntensity:.95,metalness:.35,roughness:.16,transparent:!1,depthWrite:!0,opacity:1})),$e=new oe(ge,Oe);$e.position.set(0,.012,.132),Ne.add($e);const Ve=r(new bo(.11,.22)),Ke=a(new Gn({map:d,color:new D("#C4B5FD"),transparent:!0,opacity:.22,blending:Ao,depthWrite:!1})),de=new oe(Ve,Ke);de.position.set(0,.01,.144),de.userData.skipMorphSample=!0,de.userData.skipSurfaceSample=!0,Ne.add(de);const ie=[new R(1.18,-.068),new R(1.262,-.068),new R(1.282,-.044),new R(1.282,.044),new R(1.26,.072),new R(1.21,.072),new R(1.196,.046),new R(1.18,.038),new R(1.18,-.068)],pe=r(new $o(ie,72)),Ee=i(new De({color:2499646,metalness:.92,roughness:.24,normalMap:e.brushedNormal,normalScale:new R(.12,.12),envMapIntensity:1.3,transparent:!1,depthWrite:!0,opacity:1})),je=new oe(pe,Ee);je.rotation.x=Math.PI*.5,f.add(je);const be=[new R(.86,-.014),new R(.94,-.014),new R(.94,.014),new R(.86,.014),new R(.86,-.014)],lt=r(new $o(be,60)),ct=i(new De({color:1578539,metalness:.9,roughness:.3,normalMap:e.brushedNormal,normalScale:new R(.09,.09),envMapIntensity:1.15,transparent:!1,depthWrite:!0,opacity:1})),dt=new oe(lt,ct);dt.rotation.x=Math.PI*.5,dt.position.z=-.092,y.add(dt);const xe=r(kl(.21,.92,.018,.004)),Me=new oe(xe,ct);Me.position.z=-.092,Me.rotation.z=Math.PI/3,y.add(Me);const Ge=r(np()),G=i(new De({color:9271519,emissive:new D("#5A43B5"),emissiveIntensity:.22,metalness:.92,roughness:.2,envMapIntensity:1.45,transparent:!1,depthWrite:!0,opacity:1})),Y=new oe(Ge,G);g.add(Y);const K=r(sp()),fe=new oe(K,E);w.add(fe);const Le=r(rp()),_e=i(new De({color:10920396,emissive:new D("#6E56CF"),emissiveIntensity:.16,metalness:.94,roughness:.22,envMapIntensity:1.35,transparent:!1,depthWrite:!0,opacity:1})),Ue=new oe(Le,_e);Ue.position.z=.016,w.add(Ue);const ut=r(kl(.22,.94,.02,.005)),st=new oe(ut,E);st.position.z=.048,y.add(st);const ke=r(new vo(.022,.022,.016,10));for(let we=0;we<3;we++){const mt=we/3*Math.PI*2,Ft=new oe(ke,X);Ft.rotation.x=Math.PI*.5,Ft.position.set(-Math.sin(mt)*.895,Math.cos(mt)*.895,.062),y.add(Ft)}const J=r(new Pn(.132,.017,12,36)),tt=new oe(J,E);tt.position.z=.06,y.add(tt);const Ye=r(new zt(.02,.046,.028));for(let we=0;we<4;we++){const mt=we*Math.PI/2+Math.PI/4,Ft=new oe(Ye,E);Ft.position.set(Math.cos(mt)*.122,Math.sin(mt)*.122,.072),Ft.rotation.z=mt-Math.PI*.5,Ft.rotation.x=-.34,y.add(Ft)}const ht=r(Il(.118,.064,.048,.056)),U=i(new dn({color:new D("#5B2E91"),emissive:new D("#9B87F5"),emissiveIntensity:.44,metalness:.12,roughness:.08,clearcoat:1,clearcoatRoughness:.04,ior:1.77,reflectivity:1,envMapIntensity:1.75,flatShading:!0,transparent:!1,depthWrite:!0,opacity:1})),Ce=new oe(ht,U);Ce.position.z=.058,Ce.rotation.x=Math.PI*.5,Ce.rotation.y=Math.PI/8,y.add(Ce);const He=r(new bo(.46,.46)),ot=a(new Gn({map:d,color:new D("#9B87F5"),transparent:!0,opacity:.24,blending:Ao,depthWrite:!1})),St=new oe(He,ot);St.position.z=.018,St.userData.skipMorphSample=!0,St.userData.skipSurfaceSample=!0,y.add(St);const Qt=r(new Pn(1.045,.014,10,64,Math.PI*1.35)),yt=i(new De({color:10192885,emissive:new D("#6E56CF"),emissiveIntensity:.52,metalness:.78,roughness:.2,envMapIntensity:1.25,transparent:!1,depthWrite:!0,opacity:1})),bt=new oe(Qt,yt);v.add(bt);const vt=r(new vo(.008,.02,.16,6)),Vt=new oe(vt,Ee);Vt.rotation.z=Math.PI*.5,Vt.position.set(-1.312,0,0),f.add(Vt);const It=new oe(vt,Ee);It.rotation.z=-Math.PI*.5,It.position.set(1.312,0,0),f.add(It);const Kt=r(new vo(.004,.015,.22,4)),Nt=new oe(Kt,yt);Nt.position.set(0,1.115,0),Nt.rotation.set(0,Math.PI*.25,Math.PI),f.add(Nt);const Jt=new oe(Kt,yt);Jt.position.set(0,-1.115,0),Jt.rotation.set(0,Math.PI*.25,0),f.add(Jt);const to=In({mode:Bt[0].modeB,span:2.15,noiseScale:1.72,edgeWidth:.095,peelAmp:.11,swirlAmp:.07,peelBand:.18,direction:-1}),_t=In({mode:Bt[0].modeB,span:2.15,noiseScale:1.72,edgeWidth:.095,peelAmp:.06,swirlAmp:.035,peelBand:.16,direction:-1});for(const we of o)qe(we,to,"chronometer-v2");qe(H,_t,"chronometer-ticks-v2");const jn=[-1,-1,-1,-1],lo=Bt[0],pn=Bt[1],Oa=Math.max(lo.pEnd-lo.pStart,1e-6),Ga=Math.max(pn.pEnd-pn.pStart,1e-6);function Ua(we,mt,Ft,So){const jt=we>=.2&&we<=.405;if(m.visible=jt,!jt)return;const Ko=As((we-lo.pStart)/Oa),Bo=As((we-pn.pStart)/Ga);let oo=0,Vo=lo.modeB,To=-1;we<=lo.pEnd?(oo=1-Wo(Ko).assembleB,Vo=lo.modeB,To=-1):we>=pn.pStart&&(oo=Wo(Bo).dissolveA,Vo=pn.modeA,To=1);const hn=Ku(we),Jo=hn*Math.PI*.5,Tt=an(lo.pStart,lo.pEnd,we),Rt=an(pn.pStart,pn.pEnd,we),en=(1-Tt)*-.72,mn=Rt*.62;h.rotation.z=Jo+en+mn;const tn=As((we-.244)/(.354-.244));f.rotation.z=-Jo*.4-en*.45,f.rotation.x=Math.sin(tn*Math.PI*2+mt*.34)*.14*(1-Rt*.68),f.rotation.y=Math.cos(tn*Math.PI*2+mt*.26)*.17*(1-Rt*.68),y.rotation.z=-Jo*.16-mt*.08;const Xn=mt*4,$a=Xn-Math.floor(Xn),P0=Math.floor(Xn)+an(0,.35,$a);g.rotation.z=-P0*(Math.PI*2/15)*.5,w.rotation.z=.28*Math.sin(mt*2.4),v.rotation.z=Jo*.28+mt*.12;const Ha=us(we),E0=Io(-.08,-Math.PI*.36,Rt);p.rotation.x=E0+Ft.smoothY*.14*Ha,p.rotation.y=Ft.smoothX*.2*Ha,p.rotation.z=-Ft.smoothX*.05*Ha;const k0=So?.56:.8,I0=Io(.84,1,Tt),R0=Io(1,1.16,Rt);m.scale.setScalar(k0*I0*R0);const _0=So?0:Io(0,.32,Rt),F0=So?Io(.68,.62,Rt):Io(.06,.14,Rt),D0=Io(-.28,0,Tt)+Io(0,-.18,Rt);m.position.set(_0,F0,D0);const Vi=So?1.55:2.15;to.uMorphAmount.value=oo,to.uMorphMode.value=Vo,to.uMorphDirection.value=To,to.uMorphSpan.value=Vi,to.uMorphCenter.value.copy(m.position),_t.uMorphAmount.value=oo,_t.uMorphMode.value=Vo,_t.uMorphDirection.value=To,_t.uMorphSpan.value=Vi,_t.uMorphCenter.value.copy(m.position);const Wa=As(1-oo*1.25),L0=.12+.035*Math.sin(mt*2.8);let Qs=0;for(let fn=0;fn<4;fn++){const B0=Math.abs(hn-fn),gn=As(1-B0*1.55);if(gn>Qs&&(Qs=gn),Math.abs(gn-jn[fn])>1e-4){Xe.copy(Be).lerp(Ze,gn);const ja=ze[fn];ja.color.copy(Xe),ja.emissive.copy(Xe),ja.emissiveIntensity=Io(.3,1.18,gn),jn[fn]=gn}const Va=1+gn*L0;We[fn].scale.set(.95*Va,1*Va,1.24*Va);const O0=pt[fn];O0.opacity=gn*.68*Wa;const G0=Io(.75,1.22+.08*Math.sin(mt*3.2),gn);Pe[fn].scale.setScalar(G0)}Xe.copy(Be).lerp(Ze,Qs),Oe.color.copy(Xe),Oe.emissive.copy(Xe),Oe.emissiveIntensity=Io(.55,1.45,Qs),Ke.opacity=Io(.14,.56,Qs)*Wa;const N0=.2+.08*(1-an(0,.45,$a));ot.opacity=N0*Wa,U.emissiveIntensity=.4+.14*(1-an(0,.45,$a))}function za(){for(const we of t)we.dispose();for(const we of n)we.dispose();for(const we of s)we.dispose()}return{group:m,update:Ua,dispose:za}}const Jr=["oct-3d-drusen","energy-management-system","icu-los-predictor","ride-sharing-app","fpga-mmx-embedded","tropical-grandprix"],Pr=Bt[4],mr=Bt[5],cp=Pr.pStart-.005,dp=mr.pEnd+.005,up=Pr.pStart,pp=.775,Rl=.765,_l=.81,hp=.765,mp=.79,fp=.875,gp=.895,vp=1.65,Eo=2.45,vn=1.18,nn=1.82,Fl=.58,yp=.78,bp=.18,Dl=.24,Mp=.95,wp=.32,Sp=.35,Tp=.32,Ll=1.15,Ja=.26,Nl=.24,Bl=.2,Ol=.5,xp=new D("#9B87F5"),Cp=new D("#C4B5FD");function $n(e){return e<0?0:e>1?1:e}function uo(e,t,n){return e+(t-e)*n}function Is(e,t,n){const o=$n((n-e)/Math.max(t-e,1e-6));return o*o*(3-2*o)}function Ap(e,t,n){const o=$n((n-e)/Math.max(t-e,1e-6));return o*o*o*(o*(o*6-15)+10)}function Bs(e,t){const n=e.attributes.position;for(let o=0;o<n.count;o++){const s=n.getX(o),r=n.getY(o),a=n.getZ(o),i=s/t,u=t+a;n.setXYZ(o,u*Math.sin(i),r,u*Math.cos(i)-t)}n.needsUpdate=!0,e.computeVertexNormals(),e.computeBoundingBox(),e.computeBoundingSphere()}function ea(e,t,n,o,s,r,a){const i=new zt(e,t,n,14,2,2),u=i.attributes.position,c=t*.5,d=n*.5;for(let m=0;m<u.count;m++){let p=u.getY(m);const l=u.getZ(m);Math.abs(l)>d*.85&&Math.abs(p)>c*.85&&(p-=Math.sign(p)*o),u.setY(m,p+s),u.setZ(m,l+r)}return u.needsUpdate=!0,Bs(i,a),i}function ta(e,t,n,o,s,r,a){const i=new zt(e,t,n,2,1,2),u=i.attributes.position,c=e*.5,d=n*.5;for(let m=0;m<u.count;m++){let p=u.getX(m);const l=u.getZ(m);Math.abs(l)>d*.85&&Math.abs(p)>c*.85&&(p-=Math.sign(p)*o),u.setX(m,p+s),u.setZ(m,l+r)}return u.needsUpdate=!0,Bs(i,a),i}function Gl(e,t,n){const o=new $t,s=.14,r=.018;o.moveTo(-s,-r),o.lineTo(s,-r),o.lineTo(s*.82,r),o.lineTo(-s*.82,r),o.closePath();const a=new Ct(o,{depth:.048,bevelEnabled:!0,bevelThickness:.006,bevelSize:.006,bevelSegments:2,curveSegments:2});return a.translate(0,e,t-.024),Bs(a,n),a}function Pp(){const t=new vo(.72,.75,2.04,120,24,!0),n=t.attributes.position;for(let o=0;o<n.count;o++){const s=n.getX(o),r=n.getY(o),a=n.getZ(o),i=Math.hypot(s,a);if(i<.001)continue;const u=Math.atan2(a,s),c=$n((r+2.04*.5)/2.04),d=Is(0,.085,c)*(1-Is(.915,1,c)),m=.018*Math.sin(c*Math.PI),p=Math.abs(Math.sin(u*12)),l=.056*Math.pow(Math.max(p,1e-6),.85)*d,f=(i+m-l)/i;n.setX(o,s*f),n.setZ(o,a*f)}return n.needsUpdate=!0,t.computeVertexNormals(),t}function Ul(e){if(e){const i=[[0,0],[1.3,0],[1.34,.018],[1.34,.052],[1.29,.066],[1.24,.066],[1.24,.133],[1.18,.147],[1.08,.147],[1.08,.217],[1,.2345],[.92,.2345],[.92,.294],[.86,.3115],[0,.3115]].map(([c,d])=>new R(c,1.4865-d)).reverse(),u=new $o(i,48);return u.computeVertexNormals(),u}const n=[[0,0],[1.38,0],[1.38,.075],[1.32,.095],[1.24,.095],[1.24,.19],[1.18,.21],[1.08,.21],[1.08,.31],[1,.335],[.92,.335],[.92,.42],[.86,.445],[0,.445]].map(([s,r])=>new R(s,-1.62+r)),o=new $o(n,48);return o.computeVertexNormals(),o}function Ep(){const e=(s,r)=>{const a=new Pn(s,.018,12,96);a.rotateX(Math.PI*.5);const i=a.attributes.position,u=new Float32Array(i.count*3),c=new D;for(let d=0;d<i.count;d++){const m=Math.hypot(i.getX(d),i.getZ(d)),p=i.getY(d),l=$n((m-(s-.018))/.036),h=1-$n(Math.abs(p)/.018),f=$n(l*.55+h*.45);c.copy(xp).lerp(Cp,f),u[d*3]=c.r,u[d*3+1]=c.g,u[d*3+2]=c.b}return a.setAttribute("color",new Et(u,3)),a.translate(0,r,0),a},t=e(.785,1.06),n=e(.805,-1.06),o=No([t,n],!1);return t.dispose(),n.dispose(),o.computeBoundingBox(),o.computeBoundingSphere(),o}function kp(e){const t=new ft;t.name="gallery-column-assembly",t.visible=!0;const n=[],o=[],s=V=>(n.push(V),V),r=V=>(o.push(V),V),a=In({mode:0,span:2.65,noiseScale:1.55,edgeWidth:.095,direction:-1}),i=new ft;i.name="gallery-column-core",t.add(i);const u=r(qe(new De({color:1381414,metalness:.82,roughness:.25,normalMap:e.brushedNormal,normalScale:new R(.42,.42),roughnessMap:e.brushedRoughness,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),a)),c=r(qe(new De({color:7038863,emissive:3683930,emissiveIntensity:Ja,metalness:.82,roughness:.24,normalMap:e.brushedNormal,normalScale:new R(.3,.3),envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),a)),d=r(qe(new De({color:7038863,emissive:3683930,emissiveIntensity:Ja,metalness:.82,roughness:.24,normalMap:e.brushedNormal,normalScale:new R(.3,.3),envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),a)),m=r(qe(new De({color:11973329,emissive:5196659,emissiveIntensity:Nl,metalness:.88,roughness:.18,normalMap:e.brushedNormal,normalScale:new R(.22,.22),envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),a)),p=r(qe(new De({color:16777215,vertexColors:!0,emissive:10192885,emissiveIntensity:Ll,metalness:.08,roughness:.22,envMapIntensity:.9,transparent:!1,opacity:1,depthWrite:!0}),a)),l=r(qe(new De({color:1578028,emissive:7231183,emissiveIntensity:Bl,roughness:.09,metalness:.18,envMapIntensity:1.35,transparent:!0,opacity:.36,depthWrite:!1}),a)),h=r(qe(new De({color:10192885,emissive:7231183,emissiveIntensity:Ol,roughness:.2,metalness:.1,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),a)),f=Pp(),y=Ul(!1),g=Ul(!0),w=s(No([f,y,g],!1));f.dispose(),y.dispose(),g.dispose(),w.computeBoundingBox(),w.computeBoundingSphere();const v=new oe(w,u);v.name="column-fluted-obsidian",i.add(v);const b=s(Ep()),S=new oe(b,p);S.name="column-lighting-coves",i.add(S);const T=new Pn(1.242,.013,8,48);T.rotateX(Math.PI*.5);const x=new Pn(.925,.012,8,48);x.rotateX(Math.PI*.5);const P=[T.clone().translate(0,-1.43,0),x.clone().translate(0,-1.2,0),x.clone().translate(0,1.192,0),T.clone().translate(0,1.353,0)];T.dispose(),x.dispose();const E=s(No(P,!1));for(const V of P)V.dispose();E.computeBoundingBox(),E.computeBoundingSphere();const A=new oe(E,d);A.name="column-trim-rings",i.add(A);const N=s(new Pn(1.322,.0085,8,48));N.rotateX(Math.PI*.5),N.translate(0,1.477,0),N.computeBoundingBox(),N.computeBoundingSphere();const _=new oe(N,m);_.name="column-top-chamfer-ring",i.add(_);const $=s(new vo(.84,.86,2.38,48,1,!0)),j=new oe($,l);j.name="column-smoked-glass-core",i.add(j);const X=s(new vo(.18,.18,2.48,24,1)),Z=new oe(X,h);Z.name="column-amethyst-light-rod",i.add(Z);const O=new ft;O.name="gallery-panels-group",t.add(O);const te=s(new bo(vn,nn,14,1));te.translate(0,0,.008),Bs(te,Eo);const z=s(new zt(vn+.04,nn+.04,.036,14,1,1));z.translate(0,0,-.015),Bs(z,Eo);const M=ea(vn+.088,.038,.064,.008,nn*.5+.019,-.01,Eo),ne=ea(vn+.088,.038,.064,.008,-.929,-.01,Eo),ce=ta(.038,nn,.064,.008,-.615,-.01,Eo),L=ta(.038,nn,.064,.008,vn*.5+.025,-.01,Eo),k=s(No([M,ne,ce,L],!1));M.dispose(),ne.dispose(),ce.dispose(),L.dispose(),k.computeBoundingBox(),k.computeBoundingSphere();const B=ea(vn+.022,.012,.024,.004,nn*.5+.004,.008,Eo),re=ea(vn+.022,.012,.024,.004,-.914,.008,Eo),H=ta(.012,nn-.004,.024,.004,-.595,.008,Eo),q=ta(.012,nn-.004,.024,.004,vn*.5+.005,.008,Eo),se=s(No([B,re,H,q],!1));B.dispose(),re.dispose(),H.dispose(),q.dispose(),se.computeBoundingBox(),se.computeBoundingSphere();const me=Gl(nn*.5+.034,-.014,Eo),ve=Gl(-.9440000000000001,-.014,Eo),Q=s(No([me,ve],!1));me.dispose(),ve.dispose(),Q.computeBoundingBox(),Q.computeBoundingSphere();const W=new zt(vn-.06,.008,.012,14,1,1);W.translate(0,0,.014),Bs(W,Eo);const he=nn*.5-.002,Se=W.clone().translate(0,he,0),ye=W.clone().translate(0,-he,0);W.dispose();const C=s(No([Se,ye],!1));Se.dispose(),ye.dispose(),C.computeBoundingBox(),C.computeBoundingSphere();const ze=r(qe(new De({color:921375,emissive:1578028,emissiveIntensity:.24,roughness:.12,metalness:.2,envMapIntensity:1.3,transparent:!1,opacity:1,depthWrite:!0}),a)),We=r(qe(new De({color:2499899,metalness:.88,roughness:.28,normalMap:e.brushedNormal,normalScale:new R(.35,.35),roughnessMap:e.brushedRoughness,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),a)),pt=r(qe(new De({color:12104916,metalness:.92,roughness:.18,normalMap:e.brushedNormal,normalScale:new R(.24,.24),roughnessMap:e.brushedRoughness,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),a)),Pe=new kt(k,We,Jr.length);Pe.name="gallery-panel-frames",Pe.userData={morphSampleWeight:2},Pe.instanceMatrix.setUsage(Zt),Pe.frustumCulled=!1,O.add(Pe);const et=new kt(se,pt,Jr.length);et.name="gallery-panel-inner-trim",et.userData={morphSampleWeight:2},et.instanceMatrix.setUsage(Zt),et.frustumCulled=!1,O.add(et);const Be=new kt(Q,c,Jr.length);Be.name="gallery-panel-clasps",Be.instanceMatrix.setUsage(Zt),Be.frustumCulled=!1,O.add(Be);const Ze=Jr.map((V,ge)=>{const Oe=new ft;Oe.name=`gallery-monolith-${V}`,O.add(Oe);const $e=e.panelTextures[V]??null,Ve=r(qe(new dn({map:$e,emissiveMap:$e,emissive:new D(16777215),emissiveIntensity:Fl,roughness:.24,metalness:.06,clearcoat:.88,clearcoatRoughness:.14,envMapIntensity:.85,transparent:!1,opacity:1,depthWrite:!0}),a)),Ke=r(qe(new De({color:10328757,emissive:7231183,emissiveIntensity:Dl,metalness:.85,roughness:.22,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),a)),de=new oe(te,Ve);de.name=`gallery-panel-${V}`,de.userData={projectId:V,panelIndex:ge,morphSampleWeight:2},Oe.add(de);const ie=new oe(z,ze);ie.name=`gallery-backing-${V}`,Oe.add(ie);const pe=new oe(C,Ke);pe.name=`gallery-fillets-${V}`,Oe.add(pe);const Ee=(ge-2.5)*(Math.PI/3);return{root:Oe,frontMesh:de,frontMat:Ve,accentMat:Ke,cylAngle:Ee,hoverAmount:0}}),Xe=Ze.map(V=>V.frontMesh);let Ne=-1,Ae=0,Qe=null;function nt(){return Xe}function Re(V){Ne=V}function I(V,ge,Oe,$e){if(V<cp||V>dp){t.visible=!1,Qe=ge;return}t.visible=!0;const Ve=Qe===null?.016:Math.min(Math.max(ge-Qe,.001),.05);Qe=ge;const Ke=Ap(up,pp,V),de=Is(Rl,_l,V),ie=Is(hp,mp,V)*(1-Is(fp,gp,V)),pe=uo(-Math.PI*1.1,0,Ke),Ee=uo(-2.2,0,Ke),je=$e?.72:1,be=$e?.55:.22;if(a.uMorphSpan.value=$e?2.85:2.65,V<mr.pStart){const G=Math.max(Pr.pEnd-Pr.pStart,1e-6),Y=$n((V-Pr.pStart)/G),{assembleB:K}=Wo(Y);a.uMorphAmount.value=1-K,a.uMorphMode.value=0,a.uMorphDirection.value=-1,a.uMorphCenter.value.set(0,uo(Ee,be,Ke),0)}else{const G=Math.max(mr.pEnd-mr.pStart,1e-6),Y=$n((V-mr.pStart)/G),{dissolveA:K}=Wo(Y);a.uMorphAmount.value=K,a.uMorphMode.value=4,a.uMorphDirection.value=1,a.uMorphCenter.value.set(0,be,0)}const lt=uo(1,Tp,de),ct=je*uo(1,.86,de);i.visible=!0,i.position.set(0,Ee,uo(0,-2.85,de)),i.rotation.y=pe+ge*.08*(1-de*.55),i.scale.set(ct,ct,ct),d.emissiveIntensity=Ja*lt,m.emissiveIntensity=Nl*lt,p.emissiveIntensity=(Ll+.06*Math.sin(ge*1.65))*lt,l.emissiveIntensity=(Bl+.04*Math.sin(ge*1.8))*lt,h.emissiveIntensity=(Ol+.05*Math.sin(ge*2.1))*lt;const dt=1-Math.exp(-10*Ve),xe=Ne>=0&&Ne<Ze.length?1:0;Ae=uo(Ae,xe,dt);for(let G=0;G<Ze.length;G++){const Y=Ze[G],K=G===Ne?1:0;Y.hoverAmount=uo(Y.hoverAmount,K,dt);const fe=.004*Math.abs(G-2.5),Le=Is(Rl+fe,_l+fe,V),_e=Y.cylAngle+pe,Ue=vp*je,ut=Ue*Math.sin(_e),st=Ee,ke=Ue*Math.cos(_e),J=_e;let tt,Ye,ht,U,Ce;if($e){const _t=G%2,jn=Math.floor(G/2),lo=_t===0?-.5:.5;tt=lo*1.48,Ye=jn===0?1.88:jn===1?.82:-.24,ht=lo*lo*.22-.18,U=-lo*.12,Ce=.58}else{const _t=(G-2.5)/2.5;tt=_t*2.72,Ye=.58,ht=_t*_t*.36-.22,U=-_t*.24,Ce=.84}const He=Math.sin(Le*Math.PI),ot=He*($e?.32:.62),St=He*($e?.14:.22);let Qt=uo(ut,tt,Le),yt=uo(st,Ye,Le)+St,bt=uo(ke,ht,Le)+ot;const vt=uo(J,U,Le);yt+=Math.sin(ge*.95+G*.85)*.018*Le;const Vt=Y.hoverAmount*ie,It=wp*Vt;Qt+=Math.sin(vt)*It,bt+=Math.cos(vt)*It;const Kt=vt*(1-Sp*Vt),Nt=uo(je,Ce,Le);Y.root.position.set(Qt,yt,bt),Y.root.rotation.set(0,Kt,0),Y.root.scale.set(Nt,Nt,Nt),Y.root.updateMatrix(),Pe.setMatrixAt(G,Y.root.matrix),et.setMatrixAt(G,Y.root.matrix),Be.setMatrixAt(G,Y.root.matrix);const Jt=Math.max(0,Ae-Y.hoverAmount)*ie,to=1-bp*Jt;Y.frontMat.emissiveIntensity=uo(Fl*to,yp,Vt),Y.accentMat.emissiveIntensity=uo(Dl*to,Mp,Vt)}Pe.instanceMatrix.needsUpdate=!0,et.instanceMatrix.needsUpdate=!0,Be.instanceMatrix.needsUpdate=!0;const Me=us(V),Ge=(Oe.active?1:.45)*Me;t.rotation.y=Oe.smoothX*.052*Ge,t.rotation.x=-Oe.smoothY*.03*Ge}function ae(){Pe.dispose(),et.dispose(),Be.dispose();for(const V of n)V.dispose();for(const V of o)V.dispose()}return{group:t,update:I,dispose:ae,getInteractiveMeshes:nt,setHoveredIndex:Re}}const g0=`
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
`,v0=`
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
`,sn=8,tr=96,Yo=1.04,ei=3.5*Yo,es=Bt[5],Ip=Math.max(es.pEnd-es.pStart,1e-6),zl=[-3.5*Yo,-2.5*Yo,-1.5*Yo,-.5*Yo,.5*Yo,1.5*Yo,2.5*Yo,3.5*Yo],Rp=[.68,.84,1,1.16,1.16,1,.84,.68];function $l(e){return e>=1?1:1-Math.pow(2,-10*e)}function _p(){const t=new $t;t.moveTo(-5.65,-.058),t.lineTo(-4.15,.012),t.lineTo(-1.85,.052),t.lineTo(0,.072),t.lineTo(1.85,.052),t.lineTo(4.15,.012),t.lineTo(5.65,-.058),t.lineTo(5.25,-.155),t.lineTo(2.4,-.21),t.lineTo(0,-.24),t.lineTo(-2.4,-.21),t.lineTo(-5.25,-.155),t.closePath();const n=new Ct(t,{depth:1.16,bevelEnabled:!0,bevelThickness:.065,bevelSize:.055,bevelOffset:0,bevelSegments:2,curveSegments:12});n.translate(0,0,-.58);const o=n.getAttribute("uv");if(o){for(let s=0;s<o.count;s++)o.setXY(s,o.getX(s)*.24,o.getY(s)*.24);o.needsUpdate=!0}return n.computeVertexNormals(),n}function Fp(){const e=new $t;e.moveTo(-.134,0),e.lineTo(-.11,.98),e.lineTo(.112,.78),e.lineTo(.134,0),e.closePath();const t=new Ct(e,{depth:.2,bevelEnabled:!0,bevelThickness:.022,bevelSize:.018,bevelOffset:0,bevelSegments:2});t.translate(0,0,-.1),t.rotateY(-Math.PI/2);const n=t.getAttribute("position");for(let o=0;o<n.count;o++){const s=n.getX(o),r=n.getY(o)+.016,a=n.getZ(o),i=gt((a+.15)/.3),u=gt(r),c=(1-i*.2)*(1-u*.16);n.setXYZ(o,s*c,r,a)}return n.needsUpdate=!0,t.computeVertexNormals(),t}function Dp(){const e=new vo(.0095,.011,.74,8,2,!1);e.scale(1,1,.65);const t=e.getAttribute("position");for(let n=0;n<t.count;n++){const o=t.getY(n)+.4,s=gt((o-.03)/.74),r=ha.lerp(.152,.131,s);t.setY(n,o),t.setZ(n,t.getZ(n)+r)}return t.needsUpdate=!0,e.computeVertexNormals(),e}function Lp(){const e=new xa(.05,0);e.scale(.62,1.48,.62);const t=e.toNonIndexed();return e.dispose(),t.computeVertexNormals(),t}function Np(e){const t=new ft;t.name="HorizonAssembly",t.visible=!0;const n=new ft;t.add(n);const o=In({mode:es.modeB,span:3.8,noiseScale:1.5,edgeWidth:.095,direction:-1}),s=_p(),r=new De({color:new D(1447208),emissive:new D(591892),emissiveIntensity:.12,metalness:.88,roughness:.19,normalMap:e.brushedNormal,normalScale:new R(.18,.18),roughnessMap:e.brushedRoughness,envMapIntensity:1.55,opacity:1,depthWrite:!0});qe(r,o,"horizon-v2");const a=new oe(s,r);a.castShadow=!1,a.receiveShadow=!1,n.add(a);const i=new zt(7.2,.045,.42),u=new De({color:new D("#17152c"),metalness:.86,roughness:.34,envMapIntensity:1.05,opacity:1,depthWrite:!0});qe(u,o,"horizon-v2");const c=new oe(i,u);c.position.set(0,-.24,-.02),n.add(c);const d=new bo(60,40);d.rotateX(-Math.PI/2);const m={uOpacity:{value:.96}},p=new Dt({uniforms:m,vertexShader:`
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
    `,transparent:!0,depthWrite:!1}),l=new oe(d,p);l.userData.skipMorphSample=!0,l.userData.skipSurfaceSample=!0,l.position.set(0,-.024,.45),l.receiveShadow=!1,n.add(l);const h={uTime:{value:0},uIntensity:{value:0},uTickStep:{value:Yo*(3.25/ei)},uUnfurl:{value:1},uDeepColor:{value:new D("#6E56CF")},uMidColor:{value:new D("#9B87F5")},uPearlColor:{value:new D("#ECEAF4")}},f=new bo(28,12);f.rotateX(-Math.PI/2);const y=new Dt({uniforms:h,transparent:!0,depthWrite:!1,blending:Ao,vertexShader:`
      varying vec2 vUv;
      varying vec3 vLocalPos;
      varying vec3 vWorldPos;
      void main() {
        vUv = uv;
        vLocalPos = position;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIntensity;
      uniform float uTickStep;
      uniform float uUnfurl;
      uniform vec3 uDeepColor;
      uniform vec3 uMidColor;
      uniform vec3 uPearlColor;

      varying vec2 vUv;
      varying vec3 vLocalPos;
      varying vec3 vWorldPos;

      void main() {
        float nx = (vUv.x - 0.5) * 2.0;
        float nz = (vUv.y - 0.5) * 2.0;

        // Smooth edge feather reaching strictly 0.0 well before all 4 quad edges
        float xMask = 1.0 - smoothstep(0.30, 0.90, abs(nx));
        float zMask = 1.0 - smoothstep(0.26, 0.90, abs(nz));
        float ellipMask = 1.0 - smoothstep(0.34, 0.92, length(vec2(nx, nz)));
        float edgeMask = xMask * zMask * ellipMask;

        // Whisper-subtle anisotropic micro-ripple perturbed normal (stretched across X)
        float rx = vLocalPos.x;
        float rz = vLocalPos.z;
        float rippleA = sin(rx * 0.95 + rz * 6.4 - uTime * 0.55) * cos(rx * 0.55 - rz * 4.2 + uTime * 0.31);
        float rippleB = sin(rx * 1.85 - rz * 10.5 + uTime * 0.42);
        float microRipple = (rippleA * 0.65 + rippleB * 0.35) * 0.032;

        vec3 rawN = vec3(microRipple * 0.35, 1.0, microRipple * 1.25);
        float nLen = length(rawN);
        vec3 poolN = nLen > 0.0001 ? rawN / nLen : vec3(0.0, 1.0, 0.0);

        vec3 viewVec = cameraPosition - vWorldPos;
        float viewLen = length(viewVec);
        vec3 viewDir = viewLen > 0.0001 ? viewVec / viewLen : vec3(0.0, 1.0, 0.0);

        float ndotv = clamp(dot(poolN, viewDir), 0.0, 1.0);
        float fresnel = pow(max(1.0 - ndotv, 0.0001), 3.0);

        // Curved horizon crest reflection band aligned to blade dihedral arch & horizontal unfurl
        float bladeHalf = max(5.5 * uUnfurl, 0.5);
        float archZ = -0.82 + (rx * rx) * 0.011;
        float dCrestZ = rz - archZ;
        float spanMask = 1.0 - smoothstep(bladeHalf * 0.62, bladeHalf * 1.32, abs(rx));
        float crestBand = exp(-dCrestZ * dCrestZ * 0.68) * spanMask;
        float wideSheen = exp(-(rz + 0.12) * (rz + 0.12) * 0.11) * (0.34 + 0.66 * fresnel);

        // Elongated specular reflections aligned to all 8 symmetrically centered fins
        // Fin local X positions lie at half-integer multiples: (-3.5..+3.5) * uTickStep
        float safeStep = max(uTickStep, 0.1);
        float finIdx = clamp(floor(rx / safeStep), -4.0, 3.0) + 0.5;
        float finDx = (rx - finIdx * safeStep) / (safeStep * 0.16);
        float finColX = exp(-finDx * finDx);
        float finForwardZ = max(rz + 0.90, 0.0);
        float finTailZ = smoothstep(-1.18, -0.78, rz) * exp(-finForwardZ * 0.48);
        float finRippleMod = 0.88 + 0.12 * sin(rz * 9.0 + finIdx * 1.7 - uTime * 0.72);
        float finReflections = finColX * finTailZ * finRippleMod * (0.52 + 0.48 * fresnel);

        float energy = (wideSheen * 0.34 + crestBand * 0.58 + finReflections * 0.54) * edgeMask * uIntensity;
        vec3 baseCol = mix(uDeepColor, uMidColor, clamp(crestBand * 0.76 + fresnel * 0.34, 0.0, 1.0));
        vec3 col = mix(baseCol, uPearlColor, clamp(finReflections * 0.44 + crestBand * 0.22, 0.0, 1.0));

        gl_FragColor = vec4(col * energy * 0.48, clamp(energy * 0.46, 0.0, 0.44));
      }
    `}),g=new oe(f,y);g.userData.skipMorphSample=!0,g.userData.skipSurfaceSample=!0,g.position.set(0,-.015,.88),n.add(g);const w={uTime:{value:0},uIntensity:{value:0},uHaloColor:{value:new D("#6E56CF")},uMidColor:{value:new D("#9B87F5")},uCoreColor:{value:new D("#ECEAF4")}},v=new bo(24,4.2),b=new Dt({uniforms:w,transparent:!0,depthWrite:!1,blending:Ao,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIntensity;
      uniform vec3 uHaloColor;
      uniform vec3 uMidColor;
      uniform vec3 uCoreColor;
      varying vec2 vUv;

      void main() {
        float x = (vUv.x - 0.5) * 2.0;
        float y = (vUv.y - 0.5) * 2.0;

        // Strict smoothstep fade reaching exact 0.0 well inside all 4 quad edges
        float xMask = 1.0 - smoothstep(0.42, 0.92, abs(x));
        float yEdgeMask = 1.0 - smoothstep(0.40, 0.90, abs(y));
        float ellipMask = 1.0 - smoothstep(0.55, 0.94, length(vec2(x * 0.96, y * 0.96)));
        float edgeMask = xMask * yEdgeMask * ellipMask;

        // Gently arched razor-thin horizon limb rising slightly at center
        float archY = -0.14 - 0.24 * x * x;
        float dy = y - archY;

        float coreLine = exp(-dy * dy * 110.0);
        float upperGlow = exp(-max(dy, 0.0) * 7.5) * smoothstep(-0.18, 0.04, dy);
        float lowerVeil = exp(-max(-dy, 0.0) * 16.0) * 0.30;
        float centerFocus = exp(-x * x * 1.9);

        float shimmer = 0.94 + 0.06 * sin(x * 3.8 + uTime * 0.42);
        float limbEnergy = (coreLine * 0.95 + upperGlow * 0.36 + lowerVeil * 0.14)
          * (0.48 + 0.52 * centerFocus)
          * shimmer;

        vec3 col = mix(uHaloColor, uMidColor, clamp(upperGlow * 0.85 + centerFocus * 0.35, 0.0, 1.0));
        col = mix(col, uCoreColor, clamp(coreLine * 0.88, 0.0, 1.0));

        float finalIntensity = limbEnergy * edgeMask * uIntensity;
        gl_FragColor = vec4(col * finalIntensity * 0.62, clamp(finalIntensity * 0.55, 0.0, 0.72));
      }
    `}),S=new oe(v,b);S.userData.skipMorphSample=!0,S.userData.skipSurfaceSample=!0,S.position.set(0,.72,-1.75),n.add(S);const T=new as([new ue(-5.5,.025,.1),new ue(-4.15,.084,.1),new ue(-1.85,.124,.1),new ue(0,.145,.1),new ue(1.85,.124,.1),new ue(4.15,.084,.1),new ue(5.5,.025,.1)],!1,"catmullrom",.5),x=new Wn(T,40,.017,8,!1),P={uIntensity:{value:0},uOpacity:{value:.42},uEdgeColor:{value:new D("#6E56CF")},uMidColor:{value:new D("#9B87F5")},uCoreColor:{value:new D("#C4B5FD")}},E=new Dt({uniforms:P,transparent:!0,depthWrite:!1,blending:Ao,vertexShader:`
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
    `}),A=new oe(x,E);A.userData.skipMorphSample=!0,A.userData.skipSurfaceSample=!0,n.add(A);const N=new Wn(T,40,.0075,8,!1),_=new De({color:new D(12891645),emissive:new D(9139445),emissiveIntensity:.78,metalness:.35,roughness:.14,opacity:1,depthWrite:!0});qe(_,o,"horizon-v2");const $=new oe(N,_);n.add($);const j=Fp(),X=new De({color:new D(1775922),emissive:new D(723224),emissiveIntensity:.14,metalness:.88,roughness:.18,normalMap:e.brushedNormal,normalScale:new R(.18,.18),envMapIntensity:1.65,opacity:1,depthWrite:!0});qe(X,o,"horizon-v2");const Z=new kt(j,X,sn);Z.instanceMatrix.setUsage(Zt),Z.castShadow=!1,Z.receiveShadow=!1,n.add(Z);const O=new zt(.32,.055,.36),te=new De({color:new D(2630982),metalness:.88,roughness:.26,envMapIntensity:1.5,opacity:1,depthWrite:!0});qe(te,o,"horizon-v2");const z=new kt(O,te,sn);z.instanceMatrix.setUsage(Zt),n.add(z);const M=Dp(),ne=new De({color:new D(12891645),emissive:new D(10192885),emissiveIntensity:.62,metalness:.25,roughness:.22,opacity:1,depthWrite:!0});qe(ne,o,"horizon-v2");const ce=new kt(M,ne,sn);ce.instanceMatrix.setUsage(Zt),n.add(ce);const L=Lp(),k=new dn({color:new D("#C4B5FD"),emissive:new D("#9B87F5"),emissiveIntensity:.92,metalness:.14,roughness:.08,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.65,opacity:1,depthWrite:!0});qe(k,o,"horizon-v2");const B=new kt(L,k,sn);B.instanceMatrix.setUsage(Zt),B.castShadow=!1,B.receiveShadow=!1,n.add(B);const re=new bo(.24,1);re.translate(0,.5,0),re.rotateY(Math.PI);const H={uIntensity:{value:0},uColor:{value:new D("#8B74F5")}},q=new Dt({uniforms:H,transparent:!0,depthWrite:!1,blending:Ao,vertexShader:`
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
        float falloff = entryMask * tipFade * pow(max(1.0 - vFade, 0.0001), 1.4);
        float alpha = falloff * 0.18 * uIntensity;
        gl_FragColor = vec4(uColor * falloff * 0.72 * uIntensity, alpha);
      }
    `}),se=new kt(re,q,sn);se.userData.skipMorphSample=!0,se.userData.skipSurfaceSample=!0,se.instanceMatrix.setUsage(Zt),n.add(se);const me=new An,ve=new An,Q=new An;Q.rotation.order="YXZ";const W=new Float32Array(sn),he=new Float32Array(sn),Se=new Float32Array(sn);let ye=-1,C=null;const ze=new Float32Array(tr*3),We=new Float32Array(tr),pt=new Float32Array(tr),Pe=new Float32Array(tr*3),et=[new D("#9B87F5"),new D("#C4B5FD"),new D("#9D9AB5")],Be=Re=>{const I=Math.sin(Re*12.9898+78.233)*43758.5453;return I-Math.floor(I)};for(let Re=0;Re<tr;Re++){const I=Be(Re*3+1),ae=Be(Re*3+2),V=Be(Re*3+3);let ge=(I-.5)*11.6;const Oe=ae*2.2-.35,$e=(V-.5)*3.4-.4;ge<-1.8&&Oe>.9&&(ge=Math.abs(ge)),ze[Re*3]=ge,ze[Re*3+1]=Oe,ze[Re*3+2]=$e,We[Re]=Be(Re+101)*Math.PI*2,pt[Re]=.045+Be(Re+211)*.055;const Ve=et[Re%et.length];Pe[Re*3]=Ve.r,Pe[Re*3+1]=Ve.g,Pe[Re*3+2]=Ve.b}const Ze=new Qo;Ze.setAttribute("position",new Et(ze,3)),Ze.setAttribute("color",new Et(Pe,3)),Ze.setAttribute("aPhase",new Et(We,1)),Ze.setAttribute("aSpeed",new Et(pt,1));const Xe=typeof window<"u"&&Number.isFinite(window.devicePixelRatio)?window.devicePixelRatio:1,Ne=Math.min(Math.max(Xe,1),2),Ae={uTime:{value:0},uOpacity:{value:0},uPointScale:{value:38*Ne},uParticleMap:{value:e.particle}},Qe=new Dt({uniforms:Ae,transparent:!0,depthWrite:!1,blending:Ao,vertexShader:`
      ${g0}
      ${v0}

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
    `}),nt=new Ic(Ze,Qe);return nt.userData.skipMorphSample=!0,nt.userData.skipSurfaceSample=!0,t.add(nt),{group:t,update(Re,I,ae,V){if(Re<.86){t.visible=!1;return}t.visible=!0;const ge=gt((Re-es.pStart)/Ip),{assembleB:Oe}=Wo(ge),$e=wo(es.pStart,.915,Re),Ve=$l($e),Ke=wo(.915,1,Re),de=1-wo(.985,1,Re)*.12,ie=Math.sin(gt((Re-es.pStart)/.052)*Math.PI),pe=V?.46:1,Ee=V?.56:1,je=.94+.06*Ve;n.scale.setScalar(pe*je);const be=Ee*ha.lerp(.46,1,Ve);a.scale.set(be,1,1),c.scale.set(be,1,1),A.scale.set(be,1,1),$.scale.set(be,1,1);const lt=V?.14:-.1-Ke*.04,ct=V?ha.lerp(.5,.4,Ve):ha.lerp(.32,.24,Ve)-Ke*.015,dt=us(Re),xe=.035*(1-Ke*.35)*dt,Me=ae.smoothX*xe,Ge=ct+ae.smoothY*(xe*.55);n.position.set(0,lt,0),n.rotation.set(Ge,Me,0),o.uMorphMode.value=es.modeB,o.uMorphDirection.value=-1,o.uMorphAmount.value=1-Oe,o.uMorphCenter.value.set(0,V?.14:-.1,0),r.emissiveIntensity=.12*de,X.emissiveIntensity=.14*de,m.uOpacity.value=.96*$e*de,l.visible=m.uOpacity.value>.002;const G=.94+Math.sin(I*1.15)*.06,Y=$e*G*de,K=Y*.86,fe=$e*(.9+Math.sin(I*.72)*.08)*de+ie*.26;P.uIntensity.value=Y+ie*.58,P.uOpacity.value=.42*$e*de,A.visible=P.uOpacity.value>.002;const Le=V?.94:3.25/ei,_e=Yo*Ee*Le;h.uTime.value=I,h.uIntensity.value=K,h.uTickStep.value=_e,h.uUnfurl.value=be,g.visible=K>.002,w.uTime.value=I,w.uIntensity.value=fe,S.visible=fe>.002,H.uIntensity.value=Y,se.visible=Y>.002,_.emissiveIntensity=(.78*G+ie*.58)*de,ne.emissiveIntensity=.62*G*de,k.emissiveIntensity=(.92*G+ie*.34)*de;const Ue=.32,ut=Math.min(Re,.94);if(Math.abs(ut-ye)>1e-5||V!==C){ye=ut,C=V;for(let ke=0;ke<sn;ke++){const J=zl[ke]*Ee*Le,Ye=Math.abs(zl[ke])/ei*.35,ht=wo(.878+Ye*.016,.916+Ye*.012,Re),U=$l(ht),Ce=Rp[ke]*Math.max(.001,U);Se[ke]=J,W[ke]=Ce,he[ke]=U,me.position.set(J,0,-.02),me.rotation.set(0,Ue,0),me.scale.set(1,Ce,1),me.updateMatrix(),Z.setMatrixAt(ke,me.matrix),ce.setMatrixAt(ke,me.matrix),me.position.set(J,.018,-.02),me.rotation.set(0,Ue,0),me.scale.set(1,Math.max(.001,U),1),me.updateMatrix(),z.setMatrixAt(ke,me.matrix),Q.position.set(J,-.011,.56),Q.rotation.set(Math.PI/2,Ue,0),Q.scale.set(1,Ce*.9,1),Q.updateMatrix(),se.setMatrixAt(ke,Q.matrix)}Z.instanceMatrix.needsUpdate=!0,z.instanceMatrix.needsUpdate=!0,ce.instanceMatrix.needsUpdate=!0,se.instanceMatrix.needsUpdate=!0}for(let ke=0;ke<sn;ke++){const J=W[ke]+.13+.04*Math.sin(I*.85+ke*.9),tt=Math.max(.001,he[ke]);ve.position.set(Se[ke],J,-.02),ve.rotation.set(0,Ue+I*.32+ke*.42,0),ve.scale.setScalar(tt),ve.updateMatrix(),B.setMatrixAt(ke,ve.matrix)}B.instanceMatrix.needsUpdate=!0;const st=$e*.34*de;Ae.uTime.value=I,Ae.uOpacity.value=st,nt.visible=st>.002,nt.position.x=ae.smoothX*.18*dt,nt.position.y=ae.smoothY*.08*dt},dispose(){s.dispose(),r.dispose(),i.dispose(),u.dispose(),d.dispose(),p.dispose(),f.dispose(),y.dispose(),v.dispose(),b.dispose(),x.dispose(),E.dispose(),N.dispose(),_.dispose(),j.dispose(),X.dispose(),O.dispose(),te.dispose(),M.dispose(),ne.dispose(),L.dispose(),k.dispose(),re.dispose(),q.dispose(),Ze.dispose(),Qe.dispose()}}}const Go=18,Hl=12,Wl=24,Ia=[-.76,0,.76],Ra=.035,Bp=.036,wa=.28,Vl=.065,Si=.46,y0=.14,Op=.085,Gp=Si*.5+y0,Up=3.8,zp="monolith-glass-diffraction-v1",Ti=[[.03,-1.78],[.34,-1.78],[.54,-1.56],[.54,-.96],[.46,-.82],[.46,-.46],[.56,-.32],[.56,.34],[.46,.48],[.46,.84],[.54,.98],[.54,1.54],[.24,1.78],[.03,1.78]],_a=[[.03,1.78],[.03,.88],[.18,.72],[.18,-.72],[.03,-.88],[.03,-1.78]];function $i(e,t){const n=No(e,!1);for(const o of e)o.dispose();if(!n)throw new Error(`MonolithAssembly: failed to merge ${t}`);return n}function b0(e,t){const n=Math.abs(e);let o=0;n<=wa?o=Vl*gt((n-.03)/(wa-.03)):o=Vl*gt((.56-n)/(.56-wa));let s=0;for(let r=0;r<Ia.length;r++){const a=Math.abs(t-Ia[r]);if(a<Ra){const i=1-a/Ra;i>s&&(s=i)}}return o-s*Bp}function oa(e,t,n){const o=e.attributes.position,s=e.attributes.uv,r=Math.floor(o.count/3),a=[],i=[],u=!!s,c=1e-6,d=(p,l,h,f,y)=>{a.push(p,l,h),u&&i.push(f,y)};for(let p=0;p<r;p++){const l=p*3,h=l+1,f=l+2,y=[[o.getX(l),o.getY(l),o.getZ(l),u?s.getX(l):0,u?s.getY(l):0,(t===0?o.getX(l):o.getY(l))-n],[o.getX(h),o.getY(h),o.getZ(h),u?s.getX(h):0,u?s.getY(h):0,(t===0?o.getX(h):o.getY(h))-n],[o.getX(f),o.getY(f),o.getZ(f),u?s.getX(f):0,u?s.getY(f):0,(t===0?o.getX(f):o.getY(f))-n]],g=[],w=[];for(let z=0;z<3;z++)y[z][5]>=c?g.push(z):y[z][5]<=-c&&w.push(z);if(g.length===0||w.length===0){for(let z=0;z<3;z++)d(y[z][0],y[z][1],y[z][2],y[z][3],y[z][4]);continue}let v=-1;if(g.length===1&&w.length===2?v=g[0]:w.length===1&&g.length===2&&(v=w[0]),v===-1){const z=g[0]!==0&&w[0]!==0?0:g[0]!==1&&w[0]!==1?1:2,M=(z+1)%3,ne=(z+2)%3,ce=y[z],L=y[M],k=y[ne],B=L[5]/(L[5]-k[5]),re=L[0]+(k[0]-L[0])*B,H=L[1]+(k[1]-L[1])*B,q=L[2]+(k[2]-L[2])*B,se=L[3]+(k[3]-L[3])*B,me=L[4]+(k[4]-L[4])*B;d(ce[0],ce[1],ce[2],ce[3],ce[4]),d(L[0],L[1],L[2],L[3],L[4]),d(re,H,q,se,me),d(ce[0],ce[1],ce[2],ce[3],ce[4]),d(re,H,q,se,me),d(k[0],k[1],k[2],k[3],k[4]);continue}const b=y[v],S=y[(v+1)%3],T=y[(v+2)%3],x=b[5]/(b[5]-S[5]),P=b[5]/(b[5]-T[5]),E=b[0]+(S[0]-b[0])*x,A=b[1]+(S[1]-b[1])*x,N=b[2]+(S[2]-b[2])*x,_=b[3]+(S[3]-b[3])*x,$=b[4]+(S[4]-b[4])*x,j=b[0]+(T[0]-b[0])*P,X=b[1]+(T[1]-b[1])*P,Z=b[2]+(T[2]-b[2])*P,O=b[3]+(T[3]-b[3])*P,te=b[4]+(T[4]-b[4])*P;d(b[0],b[1],b[2],b[3],b[4]),d(E,A,N,_,$),d(j,X,Z,O,te),d(E,A,N,_,$),d(S[0],S[1],S[2],S[3],S[4]),d(T[0],T[1],T[2],T[3],T[4]),d(E,A,N,_,$),d(T[0],T[1],T[2],T[3],T[4]),d(j,X,Z,O,te)}const m=new Qo;return m.setAttribute("position",new Us(a,3)),u&&m.setAttribute("uv",new Us(i,2)),e.dispose(),m}function $p(e,t=.91){const n=e.attributes.position,o=n.count,s=Math.floor(o/3),r=new Float32Array(s*3),a=new Float32Array(s),i=new Map;for(let c=0;c<s;c++){const d=c*3,m=d+1,p=d+2,l=n.getX(d),h=n.getY(d),f=n.getZ(d),y=n.getX(m)-l,g=n.getY(m)-h,w=n.getZ(m)-f,v=n.getX(p)-l,b=n.getY(p)-h,S=n.getZ(p)-f,T=g*S-w*b,x=w*v-y*S,P=y*b-g*v,E=Math.hypot(T,x,P),A=c*3;E>1e-8?(r[A]=T/E,r[A+1]=x/E,r[A+2]=P/E,a[c]=E):(r[A]=0,r[A+1]=0,r[A+2]=1,a[c]=0);for(let N=0;N<3;N++){const _=d+N,$=`${Math.round(n.getX(_)*1e3)},${Math.round(n.getY(_)*1e3)},${Math.round(n.getZ(_)*1e3)}`;let j=i.get($);j||(j=[],i.set($,j)),j.push(c)}}const u=new Float32Array(o*3);for(let c=0;c<s;c++){const d=c*3,m=r[d],p=r[d+1],l=r[d+2];for(let h=0;h<3;h++){const f=c*3+h,y=`${Math.round(n.getX(f)*1e3)},${Math.round(n.getY(f)*1e3)},${Math.round(n.getZ(f)*1e3)}`,g=i.get(y);let w=0,v=0,b=0;if(g)for(let x=0;x<g.length;x++){const P=g[x],E=P*3,A=r[E],N=r[E+1],_=r[E+2];if(m*A+p*N+l*_>=t){const $=a[P];w+=A*$,v+=N*$,b+=_*$}}const S=Math.hypot(w,v,b),T=f*3;S>1e-8?(u[T]=w/S,u[T+1]=v/S,u[T+2]=b/S):(u[T]=m,u[T+1]=p,u[T+2]=l)}}e.setAttribute("normal",new Et(u,3))}function Hi(e,t=.45){const n=e.attributes.position,o=e.attributes.normal;if(!n||!o)return;let s=e.attributes.uv;(!s||s.count!==n.count)&&(s=new Et(new Float32Array(n.count*2),2),e.setAttribute("uv",s));for(let r=0;r<n.count;r++){const a=n.getX(r),i=n.getY(r),u=n.getZ(r),c=o.getX(r),d=o.getZ(r),m=(Math.abs(c)>Math.abs(d)?u:a)*t,p=i*t;s.setXY(r,m,p)}s.needsUpdate=!0}function Hp(e){const t=[...Ti,..._a.slice(1,_a.length-1)],n=e===1?t:t.slice().reverse().map(([s,r])=>[-s,r]),o=new $t;o.moveTo(n[0][0],n[0][1]);for(let s=1;s<n.length;s++)o.lineTo(n[s][0],n[s][1]);return o.closePath(),o}function jl(e){const t=Hp(e),n=new Ct(t,{depth:Si,bevelEnabled:!0,bevelThickness:y0,bevelSize:Op,bevelSegments:3,curveSegments:8});n.translate(0,0,-Si*.5),n.computeBoundingBox();let o=1;if(n.boundingBox){const a=n.boundingBox.max.y-n.boundingBox.min.y;a>0&&(o=Up/a,n.scale(1,o,1))}let s=n.toNonIndexed();n.dispose(),s=oa(s,0,e*wa);for(let a=0;a<Ia.length;a++){const i=Ia[a];s=oa(s,1,i-Ra),s=oa(s,1,i),s=oa(s,1,i+Ra)}const r=s.attributes.position;for(let a=0;a<r.count;a++){const i=r.getX(a),u=r.getY(a),c=r.getZ(a),d=wt(.18,.3,Math.abs(c));if(d>0){const m=c>=0?1:-1,p=b0(i,u)*d;r.setZ(a,c+m*p)}}return r.needsUpdate=!0,$p(s,.91),Hi(s,.45),s.computeBoundingSphere(),{geometry:s,scaleY:o}}function na(e,t,n,o,s,r,a,i){const u=e.map(([p,l])=>[(p+s)*t,l*n]),c=[],d=.022;for(let p=0;p<u.length;p++){const l=u[p];if(p>0&&p<u.length-1){const h=u[p-1],f=u[p+1],y=Math.hypot(l[0]-h[0],l[1]-h[1]),g=Math.hypot(f[0]-l[0],f[1]-l[1]),w=Math.min(d,y*.28),v=Math.min(d,g*.28);y>1e-4&&c.push([l[0]-(l[0]-h[0])/y*w,l[1]-(l[1]-h[1])/y*w]),g>1e-4&&c.push([l[0]+(f[0]-l[0])/g*v,l[1]+(f[1]-l[1])/g*v])}else c.push(l)}const m=[];for(const p of[1,-1]){const l=c.map(([f,y])=>{const g=p*(Gp+r+b0(f,y));return new ue(f,y,g)}),h=new as(l,!1,"centripetal",.08);m.push(new Wn(h,a,o,i,!1))}return $i(m,"shell contour tube")}function Wp(){const t=new $t;for(let s=0;s<6;s++){const r=s/6*Math.PI*2+Math.PI/6,a=Math.cos(r)*.36,i=Math.sin(r)*.36;s===0?t.moveTo(a,i):t.lineTo(a,i)}t.closePath();const n=new Ct(t,{depth:2.32,bevelEnabled:!0,bevelThickness:.14,bevelSize:.065,bevelSegments:3,curveSegments:1});n.translate(0,0,-1.16),n.rotateX(Math.PI/2);const o=n.toNonIndexed();return n.dispose(),o.computeVertexNormals(),o.computeBoundingSphere(),o}function Vp(){const e=[];for(let o=0;o<Hl;o++){const s=o/Hl*Math.PI*2,r=new zt(.01,2.1,.085);r.translate(0,0,.145),r.rotateY(s),e.push(r)}const n=$i(e,"diffraction ribs");return n.computeBoundingSphere(),n}function Xl(e,t,n,o){const s=e+(t-e)*.55,r=Math.min(.025,n*.32),a=[new R(e+r,-n),new R(s,-n),new R(s,-n*.62),new R(t-r,-n*.62),new R(t,-n*.62+r)],i=t+.014,u=.008;o?a.push(new R(t,-n*.24),new R(t-.032,-n*.15),new R(t-.032,n*.15),new R(t,n*.24)):a.push(new R(t,-n*.22),new R(i,-n*.22+u),new R(i,n*.22-u),new R(t,n*.22)),a.push(new R(t,n*.62-r),new R(t-r,n*.62),new R(s,n*.62),new R(s,n),new R(e+r,n),new R(e,n-r),new R(e,-n+r),new R(e+r,-n));const c=new $o(a,56);return c.computeVertexNormals(),Hi(c,.45),c}function jp(e){const t=[];for(let o=0;o<Wl;o++){const s=o%6===0,r=o/Wl*Math.PI*2,a=s?.068:.042,i=s?.014:.01,u=s?.028:.022,c=new zt(i,a,u);c.translate(0,0,e-.012),c.rotateY(r),t.push(c)}const n=$i(t,"ringMid notches");return n.computeBoundingSphere(),n}function Xp(){const e=new $t;e.moveTo(-.2,-.075),e.lineTo(.16,-.075),e.lineTo(.23,-.02),e.lineTo(.23,.02),e.lineTo(.16,.075),e.lineTo(-.2,.075),e.lineTo(-.24,.032),e.lineTo(-.24,-.032),e.closePath();const t=new Ct(e,{depth:.022,bevelEnabled:!0,bevelThickness:.004,bevelSize:.008,bevelSegments:1,curveSegments:1});return t.translate(0,0,-.011),t.rotateX(Math.PI/2),t.computeVertexNormals(),Hi(t,.65),t}function Yp(e,t,n){qe(e,t,"glass");const o=e.onBeforeCompile;e.customProgramCacheKey=()=>zp,e.onBeforeCompile=(s,r)=>{o.call(e,s,r),s.uniforms.uDiffTime=n,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying float vGlassLocalY;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGlassLocalY = position.y;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform float uDiffTime;
varying float vGlassLocalY;`).replace("#include <emissivemap_fragment>",`
#include <emissivemap_fragment>
{
  float gVLen = length(vViewPosition);
  vec3 gViewDir = gVLen > 0.0001 ? vViewPosition / gVLen : vec3(0.0, 0.0, 1.0);
  float gNLen = length(normal);
  vec3 gNormal = gNLen > 0.0001 ? normal / gNLen : vec3(0.0, 0.0, 1.0);
  float gNdotV = clamp(abs(dot(gNormal, gViewDir)), 0.0, 1.0);
  float gOm = 1.0 - gNdotV;
  float gFresnel = gOm * gOm * gOm;

  vec3 dispDeep = vec3(0.431, 0.337, 0.812);
  vec3 dispMid  = vec3(0.769, 0.710, 0.992);
  vec3 dispHigh = vec3(0.925, 0.918, 0.957);
  vec3 dispColor = gFresnel < 0.5
    ? mix(dispDeep, dispMid, gFresnel * 2.0)
    : mix(dispMid, dispHigh, (gFresnel - 0.5) * 2.0);

  float diffWaveA = sin(vGlassLocalY * 14.0 - uDiffTime * 1.4);
  float diffWaveB = sin(vGlassLocalY * 22.0 + uDiffTime * 0.9 + gOm * 3.14159265);
  float diffBand = smoothstep(0.35, 1.0, diffWaveA) * 0.65
    + smoothstep(0.55, 1.0, diffWaveB) * 0.35;

  totalEmissiveRadiance += dispColor * (gFresnel * 0.82 + diffBand * (0.14 + 0.28 * gFresnel));
}
`)},e.needsUpdate=!0}function qp(e){const t=new ft;t.name="MonolithAssembly";const n=new ft;n.name="MonolithPivot",t.add(n);const o=new ft;o.name="MonolithSolids",n.add(o);const s=[],r=[],a=Bt[0],i=In({mode:a.modeA,span:2.25,noiseScale:1.55,edgeWidth:.095,peelAmp:.14,swirlAmp:.09,peelBand:.18,direction:1}),u={value:0},c=jl(1),d=jl(-1);s.push(c.geometry,d.geometry);const m=new De({color:1710379,emissive:new D("#131126"),emissiveIntensity:.2,metalness:.8,roughness:.3,normalMap:e.brushedNormal,normalScale:new R(.2,.2),roughnessMap:e.brushedRoughness,envMapIntensity:1.55,transparent:!1,opacity:1,depthWrite:!0});r.push(m),qe(m,i);const p=new oe(c.geometry,m);p.name="MonolithShellRight";const l=new oe(d.geometry,m);l.name="MonolithShellLeft",o.add(l,p);const h=na(_a,1,c.scaleY,.011,.004,-.006,72,8),f=na(_a,-1,d.scaleY,.011,.004,-.006,72,8);s.push(h,f);const y=new De({color:new D("#9B87F5"),emissive:new D("#9B87F5"),emissiveIntensity:.8,roughness:.18,metalness:.22,transparent:!1,opacity:1,depthWrite:!0});r.push(y),qe(y,i);const g=new oe(h,y);g.name="MonolithInnerWaveguideRight";const w=new oe(f,y);w.name="MonolithInnerWaveguideLeft",p.add(g),l.add(w);const v=na(Ti,1,c.scaleY,.0075,.002,-.002,96,8),b=na(Ti,-1,d.scaleY,.0075,.002,-.002,96,8);s.push(v,b);const S=new De({color:new D("#B8B4D4"),metalness:.94,roughness:.18,envMapIntensity:1.65,transparent:!1,opacity:1,depthWrite:!0});r.push(S),qe(S,i);const T=new oe(v,S);T.name="MonolithChamferRibRight";const x=new oe(b,S);x.name="MonolithChamferRibLeft",p.add(T),l.add(x);const P=Wp();s.push(P);const E=new dn({color:5324704,emissive:new D("#2a1f58"),emissiveIntensity:.32,roughness:.1,metalness:.08,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:2,transparent:!0,opacity:.74,depthWrite:!1});r.push(E),Yp(E,i,u);const A=new oe(P,E);A.name="OpticalGlassCore",A.renderOrder=2,o.add(A);const N=new vo(.025,.025,2.75,16);s.push(N);const _=new De({color:new D("#9B87F5"),emissive:new D("#9B87F5"),emissiveIntensity:1,roughness:.15,metalness:.1,transparent:!1,opacity:1,depthWrite:!0});r.push(_),qe(_,i);const $=new oe(N,_);$.name="OpticalCoreFilament",$.renderOrder=1,A.add($);const j=Vp();s.push(j);const X=new De({color:new D("#7C69DB"),emissive:new D("#6E56CF"),emissiveIntensity:.42,metalness:.86,roughness:.2,envMapIntensity:1.5,transparent:!1,opacity:1,depthWrite:!0});r.push(X),qe(X,i);const Z=new oe(j,X);Z.name="OpticalDiffractionRibs",Z.renderOrder=1,A.add(Z);const O=Xl(.45,.62,.11,!1),te=Xl(.49,.74,.15,!0),z=jp(.74);s.push(O,te,z);const M=new De({color:new D("#2b2844"),metalness:.86,roughness:.26,normalMap:e.brushedNormal,normalScale:new R(.12,.12),roughnessMap:e.brushedRoughness,envMapIntensity:1.35,transparent:!1,opacity:1,depthWrite:!0});r.push(M),qe(M,i);function ne(Ne,Ae,Qe){const nt=new oe(Ae,M);return nt.name=Ne,nt.position.y=Qe,o.add(nt),nt}const ce=ne("CalibrationRingTop",O,.76),L=ne("CalibrationRingMid",te,0),k=ne("CalibrationRingBottom",O,-.76),B=new oe(z,S);B.name="CalibrationRingMidNotches",L.add(B);const re=Xp();s.push(re);const H=new dn({color:16777215,metalness:.85,roughness:.18,emissive:new D("#6E56CF"),emissiveIntensity:.08,clearcoat:1,clearcoatRoughness:.14,normalMap:e.brushedNormal,normalScale:new R(.08,.08),roughnessMap:e.brushedRoughness,envMapIntensity:1.65,transparent:!1,opacity:1,depthWrite:!0});r.push(H),qe(H,i);const q=new kt(re,H,Go);q.name="SignalLamellae",q.instanceMatrix.setUsage(Zt),o.add(q);const se=new Float32Array(Go),me=new Float32Array(Go),ve=new Float32Array(Go),Q=new Float32Array(Go),W=new Float32Array(Go),he=new Float32Array(Go),Se=new Float32Array(Go),ye=new D("#2B2848"),C=new D("#9B87F5");for(let Ne=0;Ne<Go;Ne++){const Ae=Ne/(Go-1)-.5,Qe=Ne/Go*Math.PI*2+.35;se[Ne]=Ae,me[Ne]=Math.cos(Qe),ve[Ne]=Math.sin(Qe),Q[Ne]=Ae*1.64,W[Ne]=Ae*2.42,he[Ne]=-Qe+Math.PI*.5,Se[Ne]=Ae*.32,q.setColorAt(Ne,Ne%2===1?C:ye)}q.instanceColor&&(q.instanceColor.needsUpdate=!0);const ze=new An,We=new ue;let pt=Number.NaN,Pe=Number.NaN,et=Number.NaN,Be=null;function Ze(Ne,Ae,Qe,nt){const Re=gt(Ne);if(Re>=.265){t.visible=!1;return}t.visible=!0;const I=wo(.085,.17,Re);nt?(t.position.set(0,.92+.14*I,0),t.scale.setScalar(.72-.18*I),Be=!0):Be!==!1&&(t.position.set(0,.06,0),t.scale.setScalar(.9),Be=!1);const ae=gt((Re-a.pStart)/(a.pEnd-a.pStart)),V=Wo(ae).dissolveA;i.uMorphAmount.value=V,i.uMorphMode.value=a.modeA,i.uMorphDirection.value=1,t.parent?(t.updateWorldMatrix(!0,!1),t.getWorldPosition(We)):We.copy(t.position),i.uMorphCenter.value.copy(We),u.value=Ae;const ge=1-wt(.14,.2,Re);n.position.y=Math.sin(Ae*.85)*.055*ge;const Oe=us(Re),$e=(Qe.active?1:.35)*Oe,Ve=1-.55*I,Ke=Qe.smoothX*.22*$e*Ve,de=Qe.smoothY*.14*$e*Ve,Ee=(.24+.35*wt(0,.11,Re))*(1-I)+Math.PI*I;n.rotation.y=Ee+Ke+Math.sin(Ae*.42)*.04*(1-I)*ge,n.rotation.x=de+Math.cos(Ae*.38)*.025*(1-I)*ge,y.emissiveIntensity=.8+.55*I;const je=.015+1.265*I,be=-.18*I;if(l.position.set(-je,0,be),l.rotation.z=.08*I,p.position.set(je,0,be),p.rotation.z=-.08*I,A.position.set(0,.06*I,.22*I),A.rotation.y=-.45*I+Ae*.12,ce.position.y=.76+.58*I,ce.scale.setScalar(1+.14*I),ce.rotation.set(.22*I,Ae*.18,-.14*I),L.position.y=0,L.scale.setScalar(1+.2*I),L.rotation.set(-.18*I,-Ae*.14,.16*I),k.position.y=-.76-.58*I,k.scale.setScalar(1+.14*I),k.rotation.set(.22*I,Ae*.16,.14*I),Math.abs(Ae-pt)>=1e-5||Math.abs(I-Pe)>=1e-5||Math.abs(ge-et)>=1e-5){const ct=.78*I,dt=1+.2*I,xe=.014*(1-I*.5)*ge,Me=Ae*1.4,Ge=Ae*.7,G=.1*I,Y=.26*I;for(let K=0;K<Go;K++){const fe=me[K],Le=ve[K],_e=Q[K],Ue=Math.sin(Me+K*.45)*xe;ze.position.set(fe*ct,_e+(W[K]-_e)*I+Ue,Le*ct);const ut=Se[K]+Math.sin(Ge+K*.25)*.04*ge;ze.rotation.set(.18+G*fe,ut+(he[K]-ut)*I,Y*Le),ze.scale.set(dt,1,dt),ze.updateMatrix(),q.setMatrixAt(K,ze.matrix)}q.instanceMatrix.needsUpdate=!0,pt=Ae,Pe=I,et=ge}}function Xe(){for(const Ne of s)Ne.dispose();for(const Ne of r)Ne.dispose()}return{group:t,update:Ze,dispose:Xe}}const yn=Bt[1],bn=Bt[2],Yl=.34,ql=.53,_n=24,sa=5,Zp=16,Qp=[0,5,11,17,23,2,3,6,8,9,12,14,15,18,20,21,1,4,7,10,13,16,19,22],Ln=4.2,Ps=1.52,fr=2.8,Zl=2.72,ti=-.25,Os=.045,Kp=1.28,Jp=.52,or=260,wn=[{x:.06,z:.08,amp:.54,sx:.42,sz:.36},{x:-.68,z:-.26,amp:.4,sx:.36,sz:.32},{x:.74,z:-.18,amp:.36,sx:.34,sz:.3},{x:-.28,z:.56,amp:.3,sx:.3,sz:.28},{x:.52,z:.52,amp:.24,sx:.28,sz:.25},{x:-1.18,z:.22,amp:.2,sx:.32,sz:.28},{x:1.24,z:-.52,amp:.17,sx:.28,sz:.24}];function Ql(e){const t=gt(e);return 1-(1-t)*(1-t)*(1-t)}function fs(e){const t=Math.sin(e*12.9898+78.233)*43758.5453;return t-Math.floor(t)}function Kl(e,t){let n=-.24+.042*Math.cos(e*.85)*Math.cos(t*1.05);for(let o=0;o<wn.length;o++){const s=wn[o],r=e-s.x,a=t-s.z,i=r*r/(2*s.sx*s.sx)+a*a/(2*s.sz*s.sz);n+=s.amp*Math.exp(-i)}return n+=.012*Math.sin(e*4.8+t*3.1)*Math.cos(t*5.2-e*2.1),n}function eh(){const n=new $t;n.moveTo(0,0),n.lineTo(.22,0),n.lineTo(.22,-.015),n.lineTo(.015,-.015),n.lineTo(.015,-.22),n.lineTo(0,-.22),n.lineTo(0,-.018),n.closePath();const o=new Ct(n,{depth:.015,bevelEnabled:!0,bevelThickness:.0025,bevelSize:.0025,bevelSegments:2});return o.translate(0,0,-.0075),o}function th(){const e=Ln*.5+Os,t=Ps*.5+Os,n=fr*.5+Os,o=.18,s=[],r=[-1,1];for(const i of r)for(const u of r)for(const c of r){const d=i*e,m=u*t,p=c*n;s.push(d,m,p,d,m,p-c*o),s.push(d,m,p,d-i*(o*.45),m,p),s.push(d,m,p,d,m-u*(o*.45),p)}s.push(-e,-t,-n,-e,-t,n),s.push(e,-t,-n,e,-t,n);const a=new Qo;return a.setAttribute("position",new Us(s,3)),a}function oh(){const e=new vo(.0055,.0055,1,6,1);e.translate(0,.5,0);const t=e.toNonIndexed();e.dispose();const n=t.attributes.position.count,o=new Float32Array(n);t.setAttribute("aIsRing",new Et(o,1));const s=new Pn(.048,.009,4,8);s.rotateX(-Math.PI/2),s.translate(0,1,0);const r=s.toNonIndexed();s.dispose();const a=r.attributes.position.count,i=new Float32Array(a);i.fill(1),r.setAttribute("aIsRing",new Et(i,1));const u=No([t,r],!1);if(t.dispose(),r.dispose(),!u)throw new Error("OctVolumeAssembly: failed to merge drusen apex stem geometry");return u}const La=`
  uniform float uMorphAmount;
  uniform float uMorphMode;
  uniform vec3 uMorphCenter;
  uniform float uMorphSpan;
  uniform float uMorphNoiseScale;
  uniform float uMorphEdgeWidth;
  uniform vec3 uMorphEdgeColor;
  uniform vec3 uMorphCoreColor;
  ${Br}
`,Na=`
  float morphCliffFactor = 0.0;
  float morphCrackFactor = 0.0;
  if (uMorphAmount > 0.001) {
    if (uMorphAmount >= 0.999) discard;
    float mField = evalMorphField(vMorphWorldPos, uMorphCenter, uMorphSpan, uMorphMode);
    float mN = morphNoise3(vMorphWorldPos * uMorphNoiseScale);
    float mThreshold = mix(-0.26, 1.26, uMorphAmount);
    float mDiff = mField + mN * 0.24 - mThreshold;
    if (mDiff < 0.0) discard;
    float edgeW = max(uMorphEdgeWidth, 0.001);
    morphCliffFactor = 1.0 - smoothstep(0.0, edgeW, mDiff);
    float mRidge = 1.0 - abs(morphNoise3(vMorphWorldPos * uMorphNoiseScale * 3.6) * 2.0);
    morphCrackFactor = smoothstep(0.76, 0.96, mRidge) * (1.0 - smoothstep(0.0, edgeW * 2.6, mDiff));
  }
`,Zs=`
  vec3 safeNormalize(vec3 v) {
    float len = length(v);
    return len > 0.0001 ? v / len : vec3(0.0, 0.0, 1.0);
  }
`,nh=`
  attribute float aSliceAlpha;
  attribute float aSliceIndex;
  attribute float aIsSparse;

  varying vec2 vUv;
  varying float vAlpha;
  varying float vSliceIndex;
  varying float vIsSparse;
  varying float vSliceZ;
  varying vec3 vViewNormal;
  varying vec3 vViewDir;
  varying vec3 vMorphWorldPos;

  ${Zs}

  void main() {
    vUv = uv;
    vAlpha = aSliceAlpha;
    vSliceIndex = aSliceIndex;
    vIsSparse = aIsSparse;

    vec4 localPos = vec4(position, 1.0);
    vec3 transformedNormal = normal;
    float sliceZLocal = 0.0;

    #ifdef USE_INSTANCING
      localPos = instanceMatrix * localPos;
      transformedNormal = mat3(instanceMatrix) * transformedNormal;
      sliceZLocal = instanceMatrix[3].z;
    #endif

    vSliceZ = sliceZLocal;

    vec4 worldPos = modelMatrix * localPos;
    vMorphWorldPos = worldPos.xyz;

    vec4 mvPosition = viewMatrix * worldPos;
    vViewNormal = safeNormalize(normalMatrix * transformedNormal);
    vViewDir = safeNormalize(-mvPosition.xyz);

    gl_Position = projectionMatrix * mvPosition;
  }
`,sh=`
  uniform sampler2D uOctMap;
  uniform float uTime;
  uniform float uScanZ;
  ${La}

  varying vec2 vUv;
  varying float vAlpha;
  varying float vSliceIndex;
  varying float vIsSparse;
  varying float vSliceZ;
  varying vec3 vViewNormal;
  varying vec3 vViewDir;
  varying vec3 vMorphWorldPos;

  ${Zs}

  void main() {
    if (vAlpha <= 0.003) discard;
    ${Na}

    bool isSparse = vIsSparse > 0.5;

    // 3D-coherent macula envelope so drusen domes peak cleanly through central slices
    // and flatten peripherally across the stack
    float sliceDx = (vSliceIndex - 0.5) * 2.15;
    float maculaEnv = exp(-(sliceDx * sliceDx) * 1.45);
    float uvCenterDx = (vUv.x - 0.5) * 2.4;
    float radialArch = exp(-(uvCenterDx * uvCenterDx) * 1.25);
    float drusenUvShift = maculaEnv * radialArch * 0.048;

    vec2 sampleUv = vec2(
      clamp(vUv.x + (vSliceIndex - 0.5) * 0.015, 0.0, 1.0),
      clamp(vUv.y + drusenUvShift, 0.0, 1.0)
    );

    vec4 tex = texture2D(uOctMap, sampleUv);
    float luma = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
    float scanBand = smoothstep(0.02, 0.34, luma) * 1.45;
    float scanSignal = clamp(tex.a * scanBand, 0.0, 1.0);

    // Live B-scan sweeping laser plane proximity flash
    float scanProx = 1.0 - smoothstep(0.0, 0.16, abs(vSliceZ - uScanZ));
    float scanFlash = scanProx * scanProx;

    // Architectural smoked-obsidian glass pane
    float ndotv = abs(dot(safeNormalize(vViewNormal), safeNormalize(vViewDir)));
    float g = 1.0 - clamp(ndotv, 0.0, 1.0);
    float grazing = g * g * sqrt(max(g, 0.0001));

    vec3 glassBase = vec3(0.0549, 0.0588, 0.1216);  // #0E0F1F
    vec3 amethyst = vec3(0.4314, 0.3373, 0.8118);   // #6E56CF
    vec3 iris = vec3(0.6078, 0.5294, 0.9608);       // #9B87F5
    vec3 violetGlow = vec3(0.7686, 0.7098, 0.9922); // #C4B5FD
    vec3 pearl = vec3(0.9255, 0.9176, 0.9569);      // #ECEAF4

    // Crisp perimeter architectural frame
    float edgeX = min(vUv.x, 1.0 - vUv.x);
    float edgeY = min(vUv.y, 1.0 - vUv.y);
    float borderX = 1.0 - smoothstep(0.002, 0.007, edgeX);
    float borderY = 1.0 - smoothstep(0.004, 0.012, edgeY);
    float border = max(borderX, borderY);
    float borderAlpha = (isSparse ? 0.48 : 0.15) + scanFlash * 0.48;

    // Subtle internal measurement crosshair tick mark along slice center
    float centerLine = (1.0 - smoothstep(0.0, 0.003, abs(vUv.x - 0.5))) * (isSparse ? 0.18 : 0.06);

    vec3 scanTint = mix(tex.rgb * 1.25, mix(iris, pearl, smoothstep(0.28, 0.85, luma)), 0.38);
    vec3 sliceColor = mix(glassBase, amethyst, grazing * 0.45);
    sliceColor = mix(sliceColor, scanTint, scanSignal);

    // Live laser interrogation flash in crisp Cool Mist Pearl #ECEAF4
    vec3 edgeRim = mix(mix(amethyst, violetGlow, 0.55), pearl, clamp(scanFlash * 0.95 + morphCliffFactor * 0.35, 0.0, 1.0));
    sliceColor += edgeRim * border * ((isSparse ? 0.62 : 0.22) + scanFlash * 0.85);
    sliceColor += pearl * scanFlash * (scanSignal * 0.55 + 0.08);
    sliceColor += iris * centerLine * (0.4 + 0.3 * sin(uTime * 0.8 + vSliceIndex * 6.283));

    // Gentle back-face dimming for clean double-sided depth hierarchy
    float facingDim = gl_FrontFacing ? 1.0 : 0.65;
    sliceColor *= facingDim;

    // Fracture cliff & stress-crack glow locked identically to solid PBR parts
    if (morphCliffFactor > 0.001 || morphCrackFactor > 0.001) {
      vec3 cliffGlow = mix(uMorphEdgeColor, uMorphCoreColor, morphCliffFactor * morphCliffFactor) * (morphCliffFactor * 2.8)
        + uMorphEdgeColor * (morphCrackFactor * 1.05);
      sliceColor += cliffGlow;
    }

    float glassAlpha = (isSparse ? 0.058 : 0.030) + grazing * (isSparse ? 0.072 : 0.038);
    float scanAlphaWeight = isSparse ? 0.84 : 0.46;
    float finalAlpha = clamp(
      glassAlpha + scanSignal * scanAlphaWeight + border * borderAlpha + centerLine * 0.25 + scanFlash * 0.16,
      0.0,
      0.94
    );
    finalAlpha = clamp(finalAlpha + morphCliffFactor * 0.55 + morphCrackFactor * 0.22, 0.0, 0.98);
    finalAlpha *= vAlpha * (gl_FrontFacing ? 1.0 : 0.86);

    gl_FragColor = vec4(sliceColor, finalAlpha);
  }
`,rh=`
  attribute float aElevation;

  varying vec3 vLocalPos;
  varying vec2 vUv;
  varying float vElevation;
  varying vec3 vViewNormal;
  varying vec3 vViewDir;
  varying vec3 vMorphWorldPos;

  ${Zs}

  void main() {
    vUv = uv;
    vElevation = aElevation;
    vLocalPos = position;

    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vMorphWorldPos = worldPos.xyz;

    vec4 mvPosition = viewMatrix * worldPos;
    vViewNormal = safeNormalize(normalMatrix * normal);
    vViewDir = safeNormalize(-mvPosition.xyz);

    gl_Position = projectionMatrix * mvPosition;
  }
`,ah=`
  uniform float uTime;
  uniform float uReveal;
  uniform float uScanZ;
  ${La}

  varying vec3 vLocalPos;
  varying vec2 vUv;
  varying float vElevation;
  varying vec3 vViewNormal;
  varying vec3 vViewDir;
  varying vec3 vMorphWorldPos;

  ${Zs}

  void main() {
    ${Na}

    // Scroll-driven ResUNet reconstruction scanline sweep across X in [-2.28, +2.28]
    float scanX = mix(-2.28, 2.28, uReveal);
    float distToScan = vLocalPos.x - scanX;
    float revealed = 1.0 - smoothstep(-0.04, 0.16, distToScan);
    float dScan = distToScan / 0.032;
    float scanWave = exp(-(dScan * dScan)) * smoothstep(0.005, 0.04, uReveal) * (1.0 - smoothstep(0.95, 0.998, uReveal));

    // Faint structural topology wireframe visible before reconstruction scan completes
    float preRevealBase = 0.22;

    // Live traveling Z-axis tomographic ridge line driven by B-scan laser plane
    float dzScan = (vLocalPos.z - uScanZ) / 0.042;
    float liveRidge = exp(-(dzScan * dzScan));
    float dzBand = (vLocalPos.z - uScanZ) / 0.16;
    float liveBand = exp(-(dzBand * dzBand));

    // Palette (Obsidian, Midnight Indigo & Smoked Violet)
    vec3 indigo = vec3(0.05490, 0.05882, 0.12157);     // #0E0F1F
    vec3 amethyst = vec3(0.43137, 0.33725, 0.81176);   // #6E56CF
    vec3 iris = vec3(0.60784, 0.52941, 0.96078);       // #9B87F5
    vec3 violetGlow = vec3(0.76863, 0.70980, 0.99216); // #C4B5FD
    vec3 pearl = vec3(0.92549, 0.91765, 0.95686);      // #ECEAF4

    // Fresnel rim glow
    float ndotv = abs(dot(safeNormalize(vViewNormal), safeNormalize(vViewDir)));
    float f = 1.0 - clamp(ndotv, 0.0, 1.0);
    float fresnel = f * f * sqrt(max(f, 0.0001));

    // Crisp hypsometric iso-elevation contours via screen-space derivatives
    float majorCoord = vElevation * 12.0;
    float majorFw = max(fwidth(majorCoord), 0.0005);
    float majorDist = abs(fract(majorCoord - 0.5) - 0.5) / majorFw;
    float majorLine = 1.0 - smoothstep(0.0, 1.35, majorDist);

    float minorCoord = vElevation * 36.0;
    float minorDist = abs(fract(minorCoord - 0.5) - 0.5) / (majorFw * 3.0);
    float minorLine = (1.0 - smoothstep(0.0, 1.1, minorDist)) * 0.48;

    // Fine coordinate mesh grid
    vec2 gridUv = vUv * vec2(28.0, 18.0);
    vec2 gridDist = abs(fract(gridUv - 0.5) - 0.5) / max(fwidth(gridUv), vec2(0.0005));
    float gridLine = 1.0 - smoothstep(0.0, 1.18, min(gridDist.x, gridDist.y));

    // Hypsometric depth shading: #0E0F1F -> #6E56CF -> #9B87F5 -> #ECEAF4
    vec3 surfaceColor = mix(indigo, amethyst * 0.85, smoothstep(0.08, 0.52, vElevation));
    surfaceColor = mix(surfaceColor, iris, smoothstep(0.46, 0.82, vElevation) * 0.65);
    surfaceColor = mix(surfaceColor, pearl, smoothstep(0.80, 1.0, vElevation) * 0.42);

    // Smoked-amethyst Fresnel rim
    surfaceColor += amethyst * fresnel * 0.90;
    surfaceColor += iris * (fresnel * fresnel) * 0.34;

    // Topographic contours & coordinate grid
    surfaceColor += amethyst * gridLine * 0.14;
    surfaceColor = mix(surfaceColor, iris, minorLine * 0.62);
    surfaceColor = mix(surfaceColor, violetGlow, majorLine * 0.88);
    surfaceColor = mix(surfaceColor, pearl, majorLine * smoothstep(0.72, 1.0, vElevation) * 0.55);

    // Gentle crest pulse along drusen peaks
    float peakPulse = 0.055 * sin(uTime * 1.4 - vElevation * 6.0) * smoothstep(0.55, 0.95, vElevation);
    surfaceColor += violetGlow * max(peakPulse, 0.0);

    // Reconstruction X-axis scanline leading edge
    surfaceColor += mix(iris, pearl, 0.45) * scanWave * 0.92;

    // Live traveling Z-axis tomographic ridge line & soft band illumination
    surfaceColor += violetGlow * liveBand * (0.24 + majorLine * 0.42 + smoothstep(0.45, 0.95, vElevation) * 0.35);
    surfaceColor += pearl * liveRidge * (0.95 + majorLine * 0.65);

    if (!gl_FrontFacing) {
      surfaceColor *= 0.62;
    }

    // Shared fracture cliff & stress-crack radiance
    if (morphCliffFactor > 0.001 || morphCrackFactor > 0.001) {
      surfaceColor += mix(uMorphEdgeColor, uMorphCoreColor, morphCliffFactor * morphCliffFactor) * (morphCliffFactor * 3.1)
        + uMorphEdgeColor * (morphCrackFactor * 1.15);
    }

    float edgeFade = smoothstep(0.0, 0.04, vUv.x)
                   * smoothstep(0.0, 0.04, 1.0 - vUv.x)
                   * smoothstep(0.0, 0.04, vUv.y)
                   * smoothstep(0.0, 0.04, 1.0 - vUv.y);

    float revealedFactor = mix(preRevealBase, 1.0, revealed);
    float surfaceAlpha = 0.58 + fresnel * 0.32 + majorLine * 0.38 + minorLine * 0.18 + gridLine * 0.08;
    float alpha = surfaceAlpha * revealedFactor + scanWave * 0.62 + liveRidge * 0.42 + liveBand * 0.12;
    alpha = clamp(alpha + morphCliffFactor * 0.55 + morphCrackFactor * 0.25, 0.0, 0.98);
    alpha *= edgeFade * (gl_FrontFacing ? 1.0 : 0.78);

    gl_FragColor = vec4(surfaceColor, alpha);
  }
`,ih=`
  varying vec2 vUv;
  varying vec3 vLocalPos;
  varying vec3 vMorphWorldPos;

  void main() {
    vUv = uv;
    vLocalPos = position;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vMorphWorldPos = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,lh=`
  uniform float uScanZ;
  ${La}

  varying vec2 vUv;
  varying vec3 vLocalPos;
  varying vec3 vMorphWorldPos;

  void main() {
    ${Na}

    vec2 centered = (vUv - 0.5) * 2.0;
    float radialDist = length(centered);
    float radialFade = 1.0 - smoothstep(0.45, 1.02, radialDist);

    vec2 gridUv = vUv * vec2(24.0, 16.0);
    vec2 gridDist = abs(fract(gridUv - 0.5) - 0.5) / max(fwidth(gridUv), vec2(0.0005));
    float gridLine = 1.0 - smoothstep(0.0, 1.15, min(gridDist.x, gridDist.y));

    vec2 majorUv = vUv * vec2(6.0, 4.0);
    vec2 majorDist = abs(fract(majorUv - 0.5) - 0.5) / max(fwidth(majorUv), vec2(0.0005));
    float majorLine = 1.0 - smoothstep(0.0, 1.35, min(majorDist.x, majorDist.y));

    // Subtle live B-scan ground trace line across Bruch's Membrane
    float dz = (vLocalPos.z - uScanZ) / 0.032;
    float scanTrace = exp(-(dz * dz));

    vec3 indigo = vec3(0.0549, 0.0588, 0.1216);      // #0E0F1F
    vec3 amethyst = vec3(0.4314, 0.3373, 0.8118);    // #6E56CF
    vec3 iris = vec3(0.6078, 0.5294, 0.9608);        // #9B87F5
    vec3 violetGlow = vec3(0.7686, 0.7098, 0.9922);  // #C4B5FD

    vec3 color = mix(indigo, amethyst, gridLine * 0.42 + majorLine * 0.36);
    color += iris * majorLine * 0.25;
    color += violetGlow * scanTrace * 0.65;

    if (morphCliffFactor > 0.001) {
      color += mix(uMorphEdgeColor, uMorphCoreColor, morphCliffFactor * morphCliffFactor) * (morphCliffFactor * 1.9);
    }

    float alpha = (0.045 + gridLine * 0.12 + majorLine * 0.14 + scanTrace * 0.26) * radialFade;
    alpha = clamp(alpha + morphCliffFactor * 0.3, 0.0, 0.52);

    gl_FragColor = vec4(color, alpha);
  }
`,ch=`
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,dh=`
  uniform float uOpacity;

  varying vec2 vUv;

  void main() {
    if (uOpacity <= 0.003) discard;

    vec2 edge = min(vUv, 1.0 - vUv);
    vec2 fw = max(fwidth(vUv), vec2(0.0005));

    // Razor laser perimeter frame
    float frameX = 1.0 - smoothstep(0.0, 1.75, edge.x / fw.x);
    float frameY = 1.0 - smoothstep(0.0, 1.75, edge.y / fw.y);
    float perimeter = max(frameX, frameY);

    // Subtle soft inner optical glow hugging the perimeter laser frame
    float innerHaloX = 1.0 - smoothstep(0.0, 0.032, edge.x);
    float innerHaloY = 1.0 - smoothstep(0.0, 0.032, edge.y);
    float innerHalo = max(innerHaloX, innerHaloY);

    // Crisp corner bracket ticks on the interrogation frame
    float cornerX = 1.0 - smoothstep(0.06, 0.08, edge.x);
    float cornerY = 1.0 - smoothstep(0.10, 0.13, edge.y);
    float cornerTick = perimeter * max(cornerX * (1.0 - smoothstep(0.0, 0.004, edge.y)),
                                       cornerY * (1.0 - smoothstep(0.0, 0.003, edge.x)));

    // Subtle optical scanline micro-grain inside the sheet
    float microLine = 0.5 + 0.5 * sin(vUv.y * 120.0);
    float sheetAlpha = 0.038 + innerHalo * 0.065 + microLine * 0.012;
    sheetAlpha = min(sheetAlpha, 0.14);

    vec3 iris = vec3(0.6078, 0.5294, 0.9608);        // #9B87F5
    vec3 violetGlow = vec3(0.7686, 0.7098, 0.9922);  // #C4B5FD
    vec3 pearl = vec3(0.9255, 0.9176, 0.9569);       // #ECEAF4

    vec3 color = mix(iris, violetGlow, innerHalo * 0.72 + 0.25);
    color = mix(color, pearl, clamp(perimeter * 0.85 + cornerTick * 0.5, 0.0, 1.0));

    float alpha = clamp(sheetAlpha + perimeter * 0.78 + cornerTick * 0.2, 0.0, 0.92) * uOpacity;
    gl_FragColor = vec4(color, alpha);
  }
`,uh=`
  attribute float aIsRing;
  attribute float aStemHeight;
  attribute float aPeakZ;

  varying float vIsRing;
  varying float vStemFrac;
  varying float vPeakZ;
  varying vec3 vViewNormal;
  varying vec3 vViewDir;
  varying vec3 vMorphWorldPos;

  ${Zs}

  void main() {
    vIsRing = aIsRing;
    vPeakZ = aPeakZ;

    vec3 instOrigin = vec3(0.0);
    #ifdef USE_INSTANCING
      instOrigin = instanceMatrix[3].xyz;
    #endif

    // Keep chamfered octagonal ring strictly undistorted while stem stretches exactly to peakY + 0.12
    vec3 localP;
    if (aIsRing < 0.5) {
      localP = vec3(position.x, position.y * aStemHeight, position.z);
    } else {
      localP = vec3(position.x, aStemHeight + (position.y - 1.0), position.z);
    }

    vStemFrac = clamp(localP.y / max(aStemHeight, 0.001), 0.0, 1.0);

    vec4 worldPos = modelMatrix * vec4(instOrigin + localP, 1.0);
    vMorphWorldPos = worldPos.xyz;

    vec4 mvPosition = viewMatrix * worldPos;
    vViewNormal = safeNormalize(normalMatrix * normal);
    vViewDir = safeNormalize(-mvPosition.xyz);

    gl_Position = projectionMatrix * mvPosition;
  }
`,ph=`
  uniform float uScanZ;
  ${La}

  varying float vIsRing;
  varying float vStemFrac;
  varying float vPeakZ;
  varying vec3 vViewNormal;
  varying vec3 vViewDir;
  varying vec3 vMorphWorldPos;

  ${Zs}

  void main() {
    ${Na}

    float dzPeak = abs(vPeakZ - uScanZ);
    float scanHit = 1.0 - smoothstep(0.0, 0.24, dzPeak);
    float scanPulse = scanHit * scanHit;

    float ndotv = abs(dot(safeNormalize(vViewNormal), safeNormalize(vViewDir)));
    float rim = 1.0 - clamp(ndotv, 0.0, 1.0);
    float fresnel = rim * rim;

    vec3 amethyst = vec3(0.4314, 0.3373, 0.8118);    // #6E56CF
    vec3 iris = vec3(0.6078, 0.5294, 0.9608);        // #9B87F5
    vec3 violetGlow = vec3(0.7686, 0.7098, 0.9922);  // #C4B5FD
    vec3 pearl = vec3(0.9255, 0.9176, 0.9569);       // #ECEAF4

    vec3 stemColor = mix(amethyst, iris, smoothstep(0.1, 0.95, vStemFrac));
    vec3 ringColor = mix(violetGlow, pearl, 0.42 + fresnel * 0.45);
    vec3 color = mix(stemColor, ringColor, step(0.5, vIsRing));

    color = mix(color, pearl, scanPulse * 0.88);
    color += violetGlow * scanPulse * (vIsRing > 0.5 ? 0.55 : 0.28);

    if (morphCliffFactor > 0.001 || morphCrackFactor > 0.001) {
      color += mix(uMorphEdgeColor, uMorphCoreColor, morphCliffFactor * morphCliffFactor) * (morphCliffFactor * 3.1)
        + uMorphEdgeColor * (morphCrackFactor * 1.15);
    }

    float baseAlpha = vIsRing > 0.5 ? 0.92 : (0.30 + vStemFrac * 0.56);
    float alpha = clamp(baseAlpha + scanPulse * 0.25 + morphCliffFactor * 0.4, 0.0, 0.98);

    gl_FragColor = vec4(color, alpha);
  }
`,hh=`
  ${g0}
  ${v0}
  attribute float aSeed;
  attribute float aScale;
  attribute float aColorMix;

  uniform float uTime;
  uniform float uDisperse;
  uniform float uExitSpread;

  varying float vColorMix;
  varying float vAlpha;

  void main() {
    vColorMix = aColorMix;

    vec3 pos = position;
    float phase = aSeed * 6.2831853;
    pos.x += sin(uTime * 0.32 + phase) * 0.08;
    pos.y += cos(uTime * 0.27 + phase * 1.37) * 0.05;
    pos.z += sin(uTime * 0.24 + phase * 0.81) * 0.08;

    // Gentle radial coalescence on entry (Bridge 1)
    vec3 cloudOffset = vec3(
      sin(phase * 3.1) * 1.55,
      cos(phase * 2.3) * 1.15,
      sin(phase * 4.7) * 1.35
    );
    pos += cloudOffset * uDisperse;

    // Subtle outward curl drift on exit (Bridge 2)
    vec3 exitDrift = curlNoise(pos * 0.6 + vec3(uTime * 0.22)) * (0.55 + aSeed * 0.45);
    float rLen = length(pos);
    vec3 radialDir = rLen > 0.0001 ? pos / rLen : vec3(0.0, 1.0, 0.0);
    pos += (radialDir * 0.9 + exitDrift) * uExitSpread;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    gl_PointSize = clamp(aScale * (28.0 / max(-mvPosition.z, 1.0)), 1.0, 4.2);
    vAlpha = 0.65 + 0.35 * sin(uTime * 1.4 + phase * 2.1);
  }
`,mh=`
  uniform sampler2D uParticleMap;
  uniform float uOpacity;

  varying float vColorMix;
  varying float vAlpha;

  void main() {
    vec4 tex = texture2D(uParticleMap, gl_PointCoord);
    float alpha = tex.a * vAlpha * uOpacity * 0.18;

    vec3 iris = vec3(0.6078, 0.5294, 0.9608);       // #9B87F5
    vec3 violetGlow = vec3(0.7686, 0.7098, 0.9922); // #C4B5FD
    vec3 pearl = vec3(0.9255, 0.9176, 0.9569);      // #ECEAF4

    vec3 color = mix(iris, violetGlow, smoothstep(0.0, 0.55, vColorMix));
    color = mix(color, pearl, smoothstep(0.55, 1.0, vColorMix));

    gl_FragColor = vec4(color * tex.rgb, alpha);
  }
`;function fh(e){const t=new ft;t.name="OctVolumeAssembly",t.visible=!0;const n=new ft;t.add(n);const o=In({mode:yn.modeB,span:2.65,noiseScale:1.6,edgeWidth:.095,direction:-1}),s=[],r=[],a=[];for(let I=0;I<_n;I++){const ae=Qp[I],V=ae/(_n-1),ge=I<sa,Oe=Math.abs(V-.5)>.32,$e={physIdx:ae,normIdx:V,isSparse:ge,isOuter:Oe,baseZ:-Zl*.5+V*Zl,sparseRiseAmp:ge?.16*Math.sin(ae*1.9):0,stagger:ge?0:V*.028};s.push($e),Oe?a.push($e):r.push($e)}function i(I){const ae=I.length,V=new bo(Ln,Ps),ge=new Float32Array(ae),Oe=new Float32Array(ae),$e=new Float32Array(ae);for(let Ke=0;Ke<ae;Ke++)Oe[Ke]=I[Ke].normIdx,$e[Ke]=I[Ke].isSparse?1:0,ge[Ke]=1;const Ve=new Zo(ge,1);return Ve.setUsage(Zt),V.setAttribute("aSliceAlpha",Ve),V.setAttribute("aSliceIndex",new Zo(Oe,1)),V.setAttribute("aIsSparse",new Zo($e,1)),{geo:V,alphas:ge,alphaAttr:Ve}}const u=new Dt({uniforms:{uOctMap:{value:e.octSlice},uTime:{value:0},uScanZ:{value:0},uMorphAmount:o.uMorphAmount,uMorphMode:o.uMorphMode,uMorphCenter:o.uMorphCenter,uMorphSpan:o.uMorphSpan,uMorphNoiseScale:o.uMorphNoiseScale,uMorphEdgeWidth:o.uMorphEdgeWidth,uMorphEdgeColor:o.uMorphEdgeColor,uMorphCoreColor:o.uMorphCoreColor},vertexShader:nh,fragmentShader:sh,transparent:!0,blending:Ks,depthWrite:!1,side:ln}),c=i(r),d=new kt(c.geo,u,r.length);d.name="OctInnerSlices",d.frustumCulled=!1,d.renderOrder=2,d.instanceMatrix.setUsage(Zt),d.userData.morphSampleWeight=.15;const m=i(a),p=new kt(m.geo,u,a.length);p.name="OctOuterSlices",p.frustumCulled=!1,p.renderOrder=2,p.instanceMatrix.setUsage(Zt),p.userData.skipMorphSample=!0,p.userData.skipSurfaceSample=!0,n.add(d,p);const l=new Uint8Array(_n),h=new Uint16Array(_n);{let I=0,ae=0;for(let V=0;V<_n;V++)s[V].isOuter?(l[V]=1,h[V]=ae++):(l[V]=0,h[V]=I++)}const f=new zt(Ln+.02,.014,.018),y=new De({color:2367549,metalness:.88,roughness:.26,normalMap:e.brushedNormal,roughnessMap:e.brushedRoughness,emissive:new D(7231183),emissiveIntensity:.16,transparent:!0,depthWrite:!1,opacity:.58});qe(y,o,"oct-rail");const g=new kt(f,y,sa*2);g.name="OctAnchorRails",g.frustumCulled=!1,g.renderOrder=1,g.instanceMatrix.setUsage(Zt),n.add(g);const w=new bo(Ln,fr,96,64);w.rotateX(-Math.PI/2);const v=w.attributes.position,b=v.count,S=new Float32Array(b);let T=1/0,x=-1/0;for(let I=0;I<b;I++){const ae=v.getX(I),V=v.getZ(I),ge=Kl(ae,V);v.setY(I,ge),S[I]=ge,ge<T&&(T=ge),ge>x&&(x=ge)}const P=Math.max(x-T,1e-4),E=new Float32Array(b);for(let I=0;I<b;I++)E[I]=gt((S[I]-T)/P);w.setAttribute("aElevation",new Et(E,1)),w.computeVertexNormals();const A=new Dt({uniforms:{uTime:{value:0},uReveal:{value:0},uScanZ:{value:0},uMorphAmount:o.uMorphAmount,uMorphMode:o.uMorphMode,uMorphCenter:o.uMorphCenter,uMorphSpan:o.uMorphSpan,uMorphNoiseScale:o.uMorphNoiseScale,uMorphEdgeWidth:o.uMorphEdgeWidth,uMorphEdgeColor:o.uMorphEdgeColor,uMorphCoreColor:o.uMorphCoreColor},vertexShader:rh,fragmentShader:ah,transparent:!0,blending:Ks,depthWrite:!1,side:ln}),N=new oe(w,A);N.name="OctRpeSurface",N.renderOrder=3,N.userData.morphSampleWeight=3.5,n.add(N);const _=new bo(Ln,fr,24,16);_.rotateX(-Math.PI/2);const $=new Dt({uniforms:{uScanZ:{value:0},uMorphAmount:o.uMorphAmount,uMorphMode:o.uMorphMode,uMorphCenter:o.uMorphCenter,uMorphSpan:o.uMorphSpan,uMorphNoiseScale:o.uMorphNoiseScale,uMorphEdgeWidth:o.uMorphEdgeWidth,uMorphEdgeColor:o.uMorphEdgeColor,uMorphCoreColor:o.uMorphCoreColor},vertexShader:ih,fragmentShader:lh,transparent:!0,blending:Ks,depthWrite:!1,side:ln}),j=new oe(_,$);j.name="OctBruchDatum",j.position.y=ti,j.renderOrder=1,j.userData.skipMorphSample=!0,j.userData.skipSurfaceSample=!0,n.add(j);const X=new bo(Ln+.08,Ps+.08),Z=new Dt({uniforms:{uOpacity:{value:1}},vertexShader:ch,fragmentShader:dh,transparent:!0,blending:Ks,depthWrite:!1,side:ln}),O=new oe(X,Z);O.name="OctBScanLaserPlane",O.renderOrder=5,O.userData.skipMorphSample=!0,O.userData.skipSurfaceSample=!0,n.add(O);const te=oh(),z=new Float32Array(wn.length),M=new Float32Array(wn.length);for(let I=0;I<wn.length;I++){const ae=wn[I],V=Kl(ae.x,ae.z);z[I]=Math.max(V+.12-ti,.12),M[I]=ae.z}te.setAttribute("aStemHeight",new Zo(z,1)),te.setAttribute("aPeakZ",new Zo(M,1));const ne=new Dt({uniforms:{uScanZ:{value:0},uMorphAmount:o.uMorphAmount,uMorphMode:o.uMorphMode,uMorphCenter:o.uMorphCenter,uMorphSpan:o.uMorphSpan,uMorphNoiseScale:o.uMorphNoiseScale,uMorphEdgeWidth:o.uMorphEdgeWidth,uMorphEdgeColor:o.uMorphEdgeColor,uMorphCoreColor:o.uMorphCoreColor},vertexShader:uh,fragmentShader:ph,transparent:!0,blending:Ks,depthWrite:!1,side:ln}),ce=new kt(te,ne,wn.length);ce.name="OctDrusenApexStems",ce.frustumCulled=!1,ce.renderOrder=4,ce.userData.morphSampleWeight=1.5,n.add(ce);const L=eh(),k=new De({color:2499396,metalness:.9,roughness:.24,normalMap:e.brushedNormal,roughnessMap:e.brushedRoughness,emissive:new D(7231183),emissiveIntensity:.1,transparent:!0,depthWrite:!1,opacity:.92});qe(k,o,"oct-bracket");const B=new kt(L,k,8);B.name="OctCornerBrackets",B.frustumCulled=!1,B.instanceMatrix.setUsage(Zt),B.userData.morphSampleWeight=3.5;const re=th(),H=new Ai({color:7231183,transparent:!0,opacity:.34,depthWrite:!1}),q=new Pi(re,H);q.name="OctCaliperLines",q.userData.skipMorphSample=!0,q.userData.skipSurfaceSample=!0,n.add(B,q);const se=[{sx:-1,sy:1,sz:-1,rotZ:0},{sx:-1,sy:1,sz:1,rotZ:0},{sx:1,sy:1,sz:-1,rotZ:-Math.PI/2},{sx:1,sy:1,sz:1,rotZ:-Math.PI/2},{sx:1,sy:-1,sz:-1,rotZ:Math.PI},{sx:1,sy:-1,sz:1,rotZ:Math.PI},{sx:-1,sy:-1,sz:-1,rotZ:Math.PI/2},{sx:-1,sy:-1,sz:1,rotZ:Math.PI/2}],me=new Qo,ve=new Float32Array(or*3),Q=new Float32Array(or),W=new Float32Array(or),he=new Float32Array(or);for(let I=0;I<or;I++){const ae=fs(I*3+1)-.5,V=fs(I*3+2)-.5,ge=fs(I*3+3)-.5;ve[I*3]=ae*(Ln*.9),ve[I*3+1]=V*(Ps*.82),ve[I*3+2]=ge*(fr*.88),Q[I]=fs(I*7+11),W[I]=.65+fs(I*11+17)*1.45,he[I]=fs(I*13+23)}me.setAttribute("position",new Et(ve,3)),me.setAttribute("aSeed",new Et(Q,1)),me.setAttribute("aScale",new Et(W,1)),me.setAttribute("aColorMix",new Et(he,1));const Se=new Dt({uniforms:{uParticleMap:{value:e.particle},uTime:{value:0},uOpacity:{value:0},uDisperse:{value:0},uExitSpread:{value:0}},vertexShader:hh,fragmentShader:mh,transparent:!0,blending:Ao,depthWrite:!1}),ye=new Ic(me,Se);ye.name="OctVolumeMotes",ye.renderOrder=6,ye.userData.skipMorphSample=!0,ye.userData.skipSurfaceSample=!0,n.add(ye);const C=new An,ze=Ps*.5+.008,We=Ln*.5+Os,pt=Ps*.5+Os,Pe=fr*.5+Os;for(let I=0;I<_n;I++){const ae=s[I];C.position.set(0,0,ae.baseZ),C.rotation.set(0,0,0),C.scale.set(1,1,1),C.updateMatrix(),l[I]===0?d.setMatrixAt(h[I],C.matrix):p.setMatrixAt(h[I],C.matrix),ae.isSparse&&(C.position.set(0,ze,ae.baseZ),C.updateMatrix(),g.setMatrixAt(I,C.matrix),C.position.set(0,-ze,ae.baseZ),C.updateMatrix(),g.setMatrixAt(sa+I,C.matrix))}d.instanceMatrix.needsUpdate=!0,p.instanceMatrix.needsUpdate=!0,g.instanceMatrix.needsUpdate=!0;for(let I=0;I<wn.length;I++){const ae=wn[I];C.position.set(ae.x,ti,ae.z),C.rotation.set(0,0,0),C.scale.set(1,z[I],1),C.updateMatrix(),ce.setMatrixAt(I,C.matrix)}ce.instanceMatrix.needsUpdate=!0;for(let I=0;I<se.length;I++){const ae=se[I];C.position.set(ae.sx*We,ae.sy*pt,ae.sz*Pe),C.rotation.set(0,0,ae.rotZ),C.scale.set(1,1,1),C.updateMatrix(),B.setMatrixAt(I,C.matrix)}B.instanceMatrix.needsUpdate=!0;const et=d.instanceMatrix.array,Be=p.instanceMatrix.array,Ze=g.instanceMatrix.array,Xe=B.instanceMatrix.array;let Ne=-1,Ae=!1,Qe=-1;function nt(I,ae,V,ge){const Oe=I>=Yl&&I<=ql;if(t.visible=Oe,!Oe)return;const $e=Math.max(yn.pEnd-yn.pStart,1e-6),Ve=Math.max(bn.pEnd-bn.pStart,1e-6),Ke=gt((I-yn.pStart)/$e),de=gt((I-bn.pStart)/Ve);let ie;I<bn.pStart?(ie=1-Wo(Ke).assembleB,o.uMorphMode.value=yn.modeB,o.uMorphDirection.value=-1):(ie=Wo(de).dissolveA,o.uMorphMode.value=bn.modeA,o.uMorphDirection.value=1),o.uMorphAmount.value=ie;const pe=ie<.999,Ee=wt(yn.pStart+.015,yn.pEnd+.01,I)*(1-wt(bn.pStart-.01,bn.pEnd-.015,I));ge?(t.position.set(0,.68,0),t.scale.setScalar(.5)):(t.position.set(.28*Ee,.28*Ee+.08*(1-Ee),0),t.scale.setScalar(.86)),o.uMorphCenter.value.copy(t.position);const je=wt(yn.pEnd-.01,bn.pStart+.01,I),be=us(I),lt=.35+.04*Math.sin(je*Math.PI),ct=-.44+je*.72+Math.sin(ae*.22)*.026*be;n.rotation.set(lt+V.smoothY*-.1*be,ct+V.smoothX*.16*be,V.smoothX*-.024*be),d.visible=pe,p.visible=pe,g.visible=pe,N.visible=pe,j.visible=pe,ce.visible=pe,B.visible=pe,q.visible=pe;const dt=Math.sin(ae*Jp)*Kp,xe=1-wt(0,.68,ie);O.visible=xe>.003,O.visible&&(O.position.z=dt,Z.uniforms.uOpacity.value=xe);const Me=ge?Zp:_n,Ge=1-Ke;if(pe&&(Math.abs(I-Ne)>=1e-5||ge!==Ae)){Ne=I,Ae=ge;const Y=Ql(1-Ge*.65),K=Y>.002?Y:1e-4;for(let fe=0;fe<_n;fe++){const Le=s[fe],_e=fe<Me;let Ue,ut;if(Le.isSparse)Ue=1,ut=Ge*Le.sparseRiseAmp;else if(!_e)Ue=0,ut=-.36;else{const J=Le.stagger,tt=wt(.385+J,.42+J,I);Ue=tt,ut=(1-Ql(tt))*-.36}const st=h[fe],ke=st*16;if(l[fe]===0?(c.alphas[st]=Ue,et[ke+13]=ut,et[ke+14]=Le.baseZ):(m.alphas[st]=Ue,Be[ke+13]=ut,Be[ke+14]=Le.baseZ),Le.isSparse){const J=fe*16;Ze[J]=K,Ze[J+13]=ut+ze,Ze[J+14]=Le.baseZ;const tt=(sa+fe)*16;Ze[tt]=K,Ze[tt+13]=ut-ze,Ze[tt+14]=Le.baseZ}}c.alphaAttr.needsUpdate=!0,m.alphaAttr.needsUpdate=!0,d.instanceMatrix.needsUpdate=!0,p.instanceMatrix.needsUpdate=!0,g.instanceMatrix.needsUpdate=!0}if(u.uniforms.uTime.value=ae,u.uniforms.uScanZ.value=dt,A.uniforms.uTime.value=ae,A.uniforms.uReveal.value=wt(.382,.452,I),A.uniforms.uScanZ.value=dt,$.uniforms.uScanZ.value=dt,ne.uniforms.uScanZ.value=dt,pe){const Y=1+Ge*.05;if(Math.abs(Y-Qe)>=1e-5){Qe=Y;for(let K=0;K<se.length;K++){const fe=se[K],Le=K*16;Xe[Le+12]=fe.sx*We*Y,Xe[Le+13]=fe.sy*pt*Y,Xe[Le+14]=fe.sz*Pe*Y}B.instanceMatrix.needsUpdate=!0,q.scale.setScalar(Y)}H.opacity=(1-ie)*.34}const G=(1-ie*.85)*wt(Yl,yn.pStart+.03,I)*(1-wt(bn.pEnd-.025,ql,I));ye.visible=G>.003,ye.visible&&(Se.uniforms.uTime.value=ae,Se.uniforms.uOpacity.value=G,Se.uniforms.uDisperse.value=Ge,Se.uniforms.uExitSpread.value=de)}function Re(){c.geo.dispose(),m.geo.dispose(),u.dispose(),f.dispose(),y.dispose(),w.dispose(),A.dispose(),_.dispose(),$.dispose(),X.dispose(),Z.dispose(),te.dispose(),ne.dispose(),L.dispose(),k.dispose(),re.dispose(),H.dispose(),me.dispose(),Se.dispose()}return{group:t,update:nt,dispose:Re}}const xn=Math.PI*2,qo=3,oi=36,ni=18,gs=6,Jl=28,ec=6,tc=.013,ho=1.32,ra=.68,Er=[1.24,1.58,2.2],M0=[[.42,0,.28],[-.58,1.05,-.34],[.26,-.85,.68]],oc=[.58,-.41,.29],aa=88,kr=[0,xn/3,2*xn/3],gh=.34,nc=.24,sc=-.14,vh="onlychuds-crystal-fresnel-morph-v1";function yh(e){const t=e.index?e.toNonIndexed():e.clone();t.getAttribute("normal")||t.computeVertexNormals();const n=t.getAttribute("position");t.getAttribute("uv")||t.setAttribute("uv",new Et(new Float32Array(n.count*2),2));for(const o of Object.keys(t.attributes))o!=="position"&&o!=="normal"&&o!=="uv"&&t.deleteAttribute(o);return e.dispose(),t}function Wi(e){const t=e.map(o=>yh(o)),n=No(t,!1);for(const o of t)o.dispose();if(!n)throw new Error("OnlyChudsCoreAssembly: mergeGeometries returned null");return n}function bh(e){const t=[new ue(e,0,0),new ue(-e,0,0),new ue(0,e,0),new ue(0,-e,0),new ue(0,0,e),new ue(0,0,-e)],n=[[2,0],[2,1],[2,4],[2,5],[3,0],[3,1],[3,4],[3,5],[0,4],[4,1],[1,5],[5,0]],o=new ue(0,1,0),s=new ue,r=new ue,a=new $s,i=[];for(let c=0;c<n.length;c++){const[d,m]=n[c],p=t[d],l=t[m];s.subVectors(l,p);const h=s.length();s.normalize(),r.addVectors(p,l).multiplyScalar(.5),a.setFromUnitVectors(o,s);const f=new vo(.022,.022,h*.94,6,1,!1);f.applyQuaternion(a),f.translate(r.x,r.y,r.z),i.push(f)}const u=[new R(.002,-.022),new R(.068,-.022),new R(.074,-.008),new R(.056,.022),new R(.036,.038),new R(.002,.038)];for(let c=0;c<t.length;c++){const d=t[c];s.copy(d).normalize(),a.setFromUnitVectors(o,s);const m=new $o(u,6);m.applyQuaternion(a),m.translate(d.x,d.y,d.z),i.push(m)}return Wi(i)}function Mh(){const e=new $t;e.moveTo(-.56,.14),e.lineTo(-.34,.19),e.lineTo(-.18,.08),e.lineTo(.18,.08),e.lineTo(.34,.19),e.lineTo(.56,.14),e.lineTo(.5,-.06),e.lineTo(.24,-.18),e.lineTo(0,-.21),e.lineTo(-.24,-.18),e.lineTo(-.5,-.06),e.closePath();const t={depth:.56,bevelEnabled:!0,bevelThickness:.05,bevelSize:.03,bevelSegments:2,curveSegments:1},n=new Ct(e,t);return n.center(),n.rotateX(-Math.PI*.5),n.computeVertexNormals(),n}function wh(){const e=[],t=new $t;t.moveTo(-.075,-.235),t.lineTo(.075,-.235),t.lineTo(.058,.245),t.lineTo(-.058,.245),t.closePath();const n=new Ct(t,{depth:.66,bevelEnabled:!0,bevelThickness:.015,bevelSize:.012,bevelSegments:1});n.center(),n.rotateX(-Math.PI*.5),n.translate(0,0,.04),e.push(n);for(const o of[-1,1]){const s=new zt(.11,.14,.34);s.translate(o*.33,0,.01),e.push(s);const r=new zt(.24,.045,.24);r.rotateZ(o*-.18),r.translate(o*.21,.31,.03),e.push(r);const a=new zt(.24,.045,.24);a.rotateZ(o*.18),a.translate(o*.21,-.31,.03),e.push(a)}return Wi(e)}function Sh(){const e=new xa(.135,0).toNonIndexed();return e.scale(.88,1.48,.72),e.translate(0,0,-.095),e.computeVertexNormals(),e}function Th(){const e=[new R(1.86,-.038),new R(1.885,-.056),new R(2.035,-.056),new R(2.06,-.034),new R(2.06,-.012),new R(2.035,-.008),new R(2.035,.008),new R(2.06,.012),new R(2.06,.034),new R(2.035,.056),new R(1.885,.056),new R(1.86,.038),new R(1.86,-.038)],t=104*Math.PI/180,n=16*Math.PI/180,o=[];for(let s=0;s<3;s++){const r=s*(xn/3)+n*.5,a=new $o(e,28,r,t);o.push(a)}return Wi(o)}function xh(){const e=new $t;e.moveTo(-.011,-.058),e.lineTo(.011,-.058),e.lineTo(.016,.035),e.lineTo(0,.068),e.lineTo(-.016,.035),e.closePath();const t=new Ct(e,{depth:.044,bevelEnabled:!0,bevelThickness:.006,bevelSize:.004,bevelSegments:1});return t.center(),t.rotateX(-Math.PI*.5),t.computeVertexNormals(),t}function Ch(){const e=[];for(let n=0;n<qo;n++){const o=(n+1)%qo,s=kr[n],r=kr[o],a=s+Math.PI/3,i=new ue(Math.sin(s)*ho,0,Math.cos(s)*ho),u=new ue(Math.sin(r)*ho,0,Math.cos(r)*ho),c=n===1?-.34:.34,d=new ue(Math.sin(s+.65)*(ho*1.12),c*.72,Math.cos(s+.65)*(ho*1.12)),m=new ue(Math.sin(a+.4)*(ho*1.12),c*.72,Math.cos(a+.4)*(ho*1.12)),p=new as([i,d,m,u]),l=new Wn(p,Jl,tc,ec,!1),h=l.toNonIndexed();l.dispose();const f=h.getAttribute("position").count,y=new Float32Array(f);y.fill(n),h.setAttribute("aArcId",new Et(y,1)),e.push(h)}for(let n=0;n<qo;n++){const o=kr[n],s=Math.sin(o),r=Math.cos(o),a=new ue(s*ho,0,r*ho),i=new ue(s*(ho*.76),.14*(n-1),r*(ho*.76)),u=new ue(s*(ra*1.06),.05*(n-1),r*(ra*1.06)),c=new ue(s*ra,0,r*ra),d=new as([a,i,u,c]),m=new Wn(d,Jl,tc,ec,!1),p=m.toNonIndexed();m.dispose();const l=p.getAttribute("position").count,h=new Float32Array(l);h.fill(3+n),p.setAttribute("aArcId",new Et(h,1)),e.push(p)}const t=No(e,!1);for(const n of e)n.dispose();if(!t)throw new Error("OnlyChudsCoreAssembly: signal arcs mergeGeometries failed");return t}function Ah(){const e=Er.length*aa*2,t=new Float32Array(e*3),n=new Rc,o=new $s,s=new ue,r=new ue;let a=0;for(let u=0;u<Er.length;u++){const c=Er[u],[d,m,p]=M0[u];n.set(d,m,p,"YXZ"),o.setFromEuler(n);for(let l=0;l<aa;l++){const h=l/aa*xn,f=(l+1)/aa*xn;s.set(Math.cos(h)*c,0,Math.sin(h)*c).applyQuaternion(o),r.set(Math.cos(f)*c,0,Math.sin(f)*c).applyQuaternion(o),t[a++]=s.x,t[a++]=s.y,t[a++]=s.z,t[a++]=r.x,t[a++]=r.y,t[a++]=r.z}}const i=new Qo;return i.setAttribute("position",new Et(t,3)),i}function Ph(e,t,n){e.customProgramCacheKey=()=>vh,e.onBeforeCompile=o=>{o.uniforms.uMorphAmount=t.uMorphAmount,o.uniforms.uMorphMode=t.uMorphMode,o.uniforms.uMorphCenter=t.uMorphCenter,o.uniforms.uMorphSpan=t.uMorphSpan,o.uniforms.uMorphNoiseScale=t.uMorphNoiseScale,o.uniforms.uMorphEdgeWidth=t.uMorphEdgeWidth,o.uniforms.uMorphEdgeColor=t.uMorphEdgeColor,o.uniforms.uMorphCoreColor=t.uMorphCoreColor,o.uniforms.uMorphPeelAmp=t.uMorphPeelAmp,o.uniforms.uMorphSwirlAmp=t.uMorphSwirlAmp,o.uniforms.uMorphPeelBand=t.uMorphPeelBand,o.uniforms.uMorphDirection=t.uMorphDirection,o.uniforms.uCrystalPulse=n;const s=`
uniform float uMorphAmount;
uniform float uMorphMode;
uniform vec3 uMorphCenter;
uniform float uMorphSpan;
uniform float uMorphNoiseScale;
uniform float uMorphEdgeWidth;
uniform vec3 uMorphEdgeColor;
uniform vec3 uMorphCoreColor;
uniform float uMorphPeelAmp;
uniform float uMorphSwirlAmp;
uniform float uMorphPeelBand;
uniform float uMorphDirection;
uniform float uCrystalPulse;
varying vec3 vMorphWorldPos;
${Br}
`;o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
${s}`).replace("#include <beginnormal_vertex>",`
#include <beginnormal_vertex>
vec4 crystalRestWp = modelMatrix * vec4(position, 1.0);
vMorphWorldPos = crystalRestWp.xyz;

float cPeelW = 0.0;
float cRand = 0.5;
vec3 cSafeN = vec3(0.0, 1.0, 0.0);
vec3 cSwirl = vec3(1.0, 0.0, 0.0);

if (uMorphAmount > 0.001 && uMorphAmount < 0.999 && uMorphPeelAmp > 0.0001) {
  float mField = evalMorphField(crystalRestWp.xyz, uMorphCenter, uMorphSpan, uMorphMode);
  float mN = morphNoise3(crystalRestWp.xyz * uMorphNoiseScale);
  float mThreshold = mix(-0.26, 1.26, uMorphAmount);
  float mDiff = mField + mN * 0.24 - mThreshold;
  float peelProx = 1.0 - smoothstep(0.0, max(uMorphPeelBand, 0.05), max(mDiff, 0.0));
  float morphEnv = smoothstep(0.0, 0.08, uMorphAmount) * (1.0 - smoothstep(0.92, 1.0, uMorphAmount));
  cPeelW = peelProx * peelProx * morphEnv;
  cRand = morphHash31(floor(crystalRestWp.xyz * uMorphNoiseScale * 2.2));

  float nLen = length(objectNormal);
  cSafeN = nLen > 0.0001 ? objectNormal / nLen : vec3(0.0, 1.0, 0.0);
  vec3 refAxis = abs(cSafeN.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 swRaw = cross(cSafeN, refAxis);
  float swLen = length(swRaw);
  cSwirl = swLen > 0.0001 ? swRaw / swLen : vec3(1.0, 0.0, 0.0);
}
`).replace("#include <begin_vertex>",`
#include <begin_vertex>
if (cPeelW > 0.0001) {
  transformed += cSafeN * (cPeelW * uMorphPeelAmp * (0.55 + 0.85 * cRand))
    + cSwirl * (cPeelW * uMorphSwirlAmp * (cRand * 2.0 - 1.0) * uMorphDirection);
}
`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
${s}`).replace("#include <clipping_planes_fragment>",`
#include <clipping_planes_fragment>
float morphCliffFactor = 0.0;
float morphCrackFactor = 0.0;
if (uMorphAmount > 0.001) {
  if (uMorphAmount >= 0.999) discard;
  float mField = evalMorphField(vMorphWorldPos, uMorphCenter, uMorphSpan, uMorphMode);
  float mN = morphNoise3(vMorphWorldPos * uMorphNoiseScale);
  float mThreshold = mix(-0.26, 1.26, uMorphAmount);
  float mDiff = mField + mN * 0.24 - mThreshold;
  if (mDiff < 0.0) discard;
  float edgeW = max(uMorphEdgeWidth, 0.001);
  morphCliffFactor = 1.0 - smoothstep(0.0, edgeW, mDiff);
  float mRidge = 1.0 - abs(morphNoise3(vMorphWorldPos * uMorphNoiseScale * 3.6) * 2.0);
  morphCrackFactor = smoothstep(0.76, 0.96, mRidge) * (1.0 - smoothstep(0.0, edgeW * 2.6, mDiff));
}
`).replace("#include <emissivemap_fragment>",`
#include <emissivemap_fragment>
float vLen = length(vViewPosition);
vec3 cViewDir = vLen > 0.0001 ? vViewPosition / vLen : vec3(0.0, 0.0, 1.0);
float nDotV = clamp(abs(dot(normal, cViewDir)), 0.0, 1.0);
float om = 1.0 - nDotV;
float fres2 = om * om;
float fres4 = fres2 * fres2;

// Chromatic smoked-violet Fresnel dispersion (iris -> soft glow -> mist pearl rim)
vec3 rimIris = vec3(0.608, 0.529, 0.961);
vec3 rimGlow = vec3(0.769, 0.710, 0.992);
vec3 rimPearl = vec3(0.925, 0.918, 0.957);
vec3 dispRim = mix(rimIris, rimGlow, fres2);
dispRim = mix(dispRim, rimPearl, fres4);
totalEmissiveRadiance += dispRim * (fres2 * (0.42 + 0.34 * uCrystalPulse) + fres4 * 0.65);
diffuseColor.a = clamp(diffuseColor.a + fres2 * 0.16, 0.0, 0.96);

if (morphCliffFactor > 0.001 || morphCrackFactor > 0.001) {
  totalEmissiveRadiance += mix(uMorphEdgeColor, uMorphCoreColor, morphCliffFactor * morphCliffFactor) * (morphCliffFactor * 3.0)
    + uMorphEdgeColor * (morphCrackFactor * 1.15);
}
`)},e.needsUpdate=!0}function Eh(e){const t=[],n=[],o=ie=>(t.push(ie),ie),s=ie=>(n.push(ie),ie),r=Bt[3],a=Bt[4],i=In({mode:r.modeB,span:2.55,noiseScale:1.7,edgeWidth:.095,edgeColor:"#9B87F5",coreColor:"#ECEAF4",peelAmp:.13,swirlAmp:.085,peelBand:.18,direction:-1}),u=In({mode:r.modeB,span:2.55,noiseScale:1.7,edgeWidth:.095,edgeColor:"#9B87F5",coreColor:"#ECEAF4",peelAmp:.06,swirlAmp:.04,peelBand:.14,direction:-1}),c={value:0},d=new ft;d.name="OnlyChudsCoreAssembly",d.visible=!0;const m=new ft;m.name="OnlyChudsPivot",d.add(m);const p=new ft;p.name="OnlyChudsTriad",m.add(p);const l=new ft;l.name="OnlyChudsEquatorialRing",l.rotation.set(nc,0,sc),m.add(l);const h=o(new xa(.7,0).toNonIndexed());h.computeVertexNormals();const f=s(new dn({color:3812218,emissive:new D("#5B43C4"),emissiveIntensity:.26,roughness:.09,metalness:.14,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:2,opacity:.78,transparent:!0,depthWrite:!1,side:td}));Ph(f,i,c);const y=new oe(h,f);y.name="ConsensusCrystalOctahedron",y.renderOrder=2,y.userData.morphSampleWeight=1.6,m.add(y);const g=o(bh(.745)),w=s(qe(new De({color:2104885,metalness:.92,roughness:.28,normalMap:e.brushedNormal,normalScale:new R(.18,.18),roughnessMap:e.brushedRoughness,envMapIntensity:1.75}),i)),v=new oe(g,w);v.name="MachinedExoCage",v.userData.morphSampleWeight=2,m.add(v);const b=o(new od(.24,0).toNonIndexed());b.computeVertexNormals();const S=s(qe(new De({color:new D("#C4B5FD"),emissive:new D("#9B87F5"),emissiveIntensity:.85,metalness:.28,roughness:.16}),i)),T=new oe(b,S);T.name="DecisionSeedCore",T.renderOrder=1,m.add(T);const x=o(Mh()),P=s(qe(new De({color:1776176,metalness:.9,roughness:.28,normalMap:e.brushedNormal,normalScale:new R(.16,.16),roughnessMap:e.brushedRoughness,envMapIntensity:1.75}),i)),E=new kt(x,P,qo);E.name="TriadPodCowlings",E.userData.morphSampleWeight=2.2,p.add(E);const A=o(wh()),N=s(qe(new De({color:11841743,metalness:.94,roughness:.2,normalMap:e.brushedNormal,normalScale:new R(.12,.12),envMapIntensity:1.9}),i)),_=new kt(A,N,qo);_.name="TriadPodClasps",_.userData.morphSampleWeight=1.8,p.add(_);const $=o(Sh()),j=s(qe(new De({color:16777215,emissive:new D("#6E56CF"),emissiveIntensity:.85,metalness:.2,roughness:.15}),i)),X=new kt($,j,qo);X.name="TriadPodOpticalCores";const Z=o(Ch()),O={uTime:{value:0},uPodRadius:{value:1.46},uRefRadius:{value:ho},uNodeWeights:{value:new ue(.45,.45,.45)},uConsensusLock:{value:0},uMorphAmount:i.uMorphAmount,uMorphMode:i.uMorphMode,uMorphCenter:i.uMorphCenter,uMorphSpan:i.uMorphSpan,uMorphNoiseScale:i.uMorphNoiseScale,uMorphEdgeColor:i.uMorphEdgeColor,uMorphCoreColor:i.uMorphCoreColor},te=s(new Dt({uniforms:O,transparent:!0,depthWrite:!1,blending:Ao,vertexShader:`
attribute float aArcId;
uniform float uPodRadius;
uniform float uRefRadius;
varying vec2 vUv;
varying float vArcId;
varying vec3 vArcWorldPos;

void main() {
  vUv = uv;
  vArcId = aArcId;

  float safeRef = max(uRefRadius, 0.1);
  float podScale = uPodRadius / safeRef;
  vec3 pos = position;

  if (aArcId < 2.5) {
    // Peer-to-peer arcs scale smoothly with triad radius
    pos.xz *= podScale;
    pos.y *= mix(0.85, 1.12, clamp(podScale - 0.6, 0.0, 1.0));
  } else {
    // Radial spokes stay anchored at the crystal surface (uv.x = 1) and follow pod (uv.x = 0)
    float radBlend = mix(podScale, 1.0, clamp(uv.x, 0.0, 1.0));
    pos.xz *= radBlend;
  }

  vec4 wp = modelMatrix * vec4(pos, 1.0);
  vArcWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,fragmentShader:`
uniform float uTime;
uniform vec3 uNodeWeights;
uniform float uConsensusLock;
uniform float uMorphAmount;
uniform float uMorphMode;
uniform vec3 uMorphCenter;
uniform float uMorphSpan;
uniform float uMorphNoiseScale;
uniform vec3 uMorphEdgeColor;
uniform vec3 uMorphCoreColor;

varying vec2 vUv;
varying float vArcId;
varying vec3 vArcWorldPos;

${Br}

float arcNodeWeight(float id) {
  if (id < 0.5) return max(uNodeWeights.x, uNodeWeights.y);
  if (id < 1.5) return max(uNodeWeights.y, uNodeWeights.z);
  if (id < 2.5) return max(uNodeWeights.z, uNodeWeights.x);
  if (id < 3.5) return uNodeWeights.x;
  if (id < 4.5) return uNodeWeights.y;
  return uNodeWeights.z;
}

void main() {
  float morphFade = 1.0;
  float morphGlow = 0.0;
  if (uMorphAmount > 0.001) {
    if (uMorphAmount >= 0.999) discard;
    float mField = evalMorphField(vArcWorldPos, uMorphCenter, uMorphSpan, uMorphMode);
    float mN = morphNoise3(vArcWorldPos * uMorphNoiseScale);
    float mThreshold = mix(-0.26, 1.26, uMorphAmount);
    float mDiff = mField + mN * 0.24 - mThreshold;
    if (mDiff < 0.0) discard;
    morphFade = smoothstep(0.0, 0.14, mDiff);
    morphGlow = (1.0 - smoothstep(0.0, 0.10, mDiff)) * 0.8;
  }

  float w = clamp(arcNodeWeight(vArcId) + uConsensusLock * 0.45, 0.0, 1.0);
  float phaseOffset = vArcId * 0.37;
  float speed = 0.42 + w * 0.36 + uConsensusLock * 0.24;

  // Bi-directional Gaussian verification packets (zero pow() calls)
  float f1 = fract(vUv.x - uTime * speed + phaseOffset);
  float f2 = fract(vUv.x + uTime * (speed * 0.86) - phaseOffset * 0.7);
  float d1 = min(f1, 1.0 - f1) * 6.5;
  float d2 = min(f2, 1.0 - f2) * 7.2;
  float pkt1 = exp(-d1 * d1);
  float pkt2 = exp(-d2 * d2);
  float pulse = clamp(pkt1 + pkt2 * 0.88, 0.0, 1.35);

  // Subtle fade near endpoints so arcs blend seamlessly into crystal/pod lenses
  float endCap = smoothstep(0.0, 0.07, vUv.x) * (1.0 - smoothstep(0.93, 1.0, vUv.x));

  vec3 irisCol = vec3(0.608, 0.529, 0.961);   // #9B87F5
  vec3 pearlCol = vec3(0.925, 0.918, 0.957);  // #ECEAF4
  vec3 col = mix(irisCol, pearlCol, clamp(pulse * 0.65 + uConsensusLock * 0.2, 0.0, 1.0));
  col += mix(uMorphEdgeColor, uMorphCoreColor, 0.5) * morphGlow;

  float baseLine = 0.16 + w * 0.22;
  float alpha = (baseLine + pulse * (0.58 + w * 0.48)) * endCap * morphFade;
  gl_FragColor = vec4(col * (0.85 + pulse * 0.75 + w * 0.35), clamp(alpha, 0.0, 1.0));
}
`})),z=new oe(Z,te);z.name="ConsensusSignalArcs",z.renderOrder=3,z.userData.skipMorphSample=!0,z.userData.skipSurfaceSample=!0,p.add(z);const M=o(Th()),ne=s(qe(new De({color:1973556,metalness:.92,roughness:.28,normalMap:e.brushedNormal,normalScale:new R(.16,.16),roughnessMap:e.brushedRoughness,envMapIntensity:1.75}),i)),ce=new oe(M,ne);ce.name="SplitEquatorialRing",ce.userData.morphSampleWeight=1.8,l.add(ce);const L=o(xh()),k=s(qe(new De({color:16777215,metalness:.9,roughness:.24,emissive:new D("#6E56CF"),emissiveIntensity:.32}),u)),B=new kt(L,k,oi);B.name="EquatorialVernierTicks",l.add(B);const re=o(new xa(.055,0).toNonIndexed());re.scale(.65,1.85,.65),re.rotateX(Math.PI*.5),re.computeVertexNormals();const H=s(qe(new dn({color:16777215,metalness:.86,roughness:.18,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.9,emissive:new D("#6E56CF"),emissiveIntensity:.24}),i)),q=new kt(re,H,ni);q.name="AgentMicroSatellites",m.add(q);const se=o(Ah()),me=s(new Ai({color:new D("#6E56CF"),opacity:.16,transparent:!0,depthWrite:!1})),ve=new Pi(se,me);ve.name="KeplerianOrbitHairlines",ve.userData.skipMorphSample=!0,ve.userData.skipSurfaceSample=!0,m.add(ve),p.add(X);const Q=new En,W=new ue,he=new ue,Se=new $s,ye=new ue(1,1,1),C=new D,ze=new Rc,We=new En,pt=new ue,Pe=new ue(0,1,0),et=M0.map(([ie,pe,Ee])=>(ze.set(ie,pe,Ee,"YXZ"),new $s().setFromEuler(ze))),Be=new D("#3B3166"),Ze=new D("#9B87F5"),Xe=new D("#C4B5FD"),Ne=new D("#ECEAF4"),Ae=new D("#4B4670"),Qe=new D("#8A79D6"),nt=new D("#C4B5FD"),Re=new D("#342F5C"),I=new D("#9B87F5"),ae=new D("#ECEAF4"),V=new Float32Array([.35,.35,.35]),ge=new Float32Array([.35,.35,.35]);let Oe=-1;for(let ie=0;ie<qo;ie++){const pe=kr[ie];W.set(Math.sin(pe)*ho,0,Math.cos(pe)*ho),he.set(0,0,0),We.lookAt(W,he,Pe),Se.setFromRotationMatrix(We),ye.set(1,1,1),Q.compose(W,Se,ye),E.setMatrixAt(ie,Q),_.setMatrixAt(ie,Q),X.setMatrixAt(ie,Q),C.copy(Ze),X.setColorAt(ie,C)}E.instanceMatrix.needsUpdate=!0,_.instanceMatrix.needsUpdate=!0,X.instanceMatrix.needsUpdate=!0,X.instanceColor&&(X.instanceColor.needsUpdate=!0);for(let ie=0;ie<oi;ie++){const pe=ie/oi*xn,Ee=ie===0||ie===12||ie===24,je=ie%3===0,be=Ee?1.805:1.828;W.set(Math.sin(pe)*be,0,Math.cos(pe)*be),he.set(0,0,0),We.lookAt(W,he,Pe),Se.setFromRotationMatrix(We);const lt=Ee?1.48:je?1.15:.78,ct=Ee?1.32:je?1:.82;ye.set(ct,Ee?1.25:.92,lt),Q.compose(W,Se,ye),B.setMatrixAt(ie,Q),B.setColorAt(ie,Ee?nt:je?Qe:Ae)}B.instanceMatrix.needsUpdate=!0,B.instanceColor&&(B.instanceColor.needsUpdate=!0);for(let ie=0;ie<ni;ie++){const pe=Math.floor(ie/gs),Ee=ie%gs,je=Er[pe],be=Ee/gs*xn,lt=et[pe];W.set(Math.cos(be)*je,0,Math.sin(be)*je).applyQuaternion(lt);const ct=oc[pe]>=0?1:-1;pt.set(-Math.sin(be)*ct,0,Math.cos(be)*ct).applyQuaternion(lt).normalize(),he.copy(W).add(pt),We.lookAt(he,W,Pe),Se.setFromRotationMatrix(We);const dt=Ee%3===0?1.16:.88;ye.set(dt,dt,dt),Q.compose(W,Se,ye),q.setMatrixAt(ie,Q);const xe=Ee===0?ae:Ee%2===0?I:Re;q.setColorAt(ie,xe)}q.instanceMatrix.needsUpdate=!0,q.instanceColor&&(q.instanceColor.needsUpdate=!0),d.scale.setScalar(.88),d.position.set(.48,.08,0);function $e(ie,pe,Ee,je,be,lt){i.uMorphAmount.value=ie,i.uMorphMode.value=pe,i.uMorphDirection.value=Ee,i.uMorphCenter.value.set(je,be,lt),u.uMorphAmount.value=ie,u.uMorphMode.value=pe,u.uMorphDirection.value=Ee,u.uMorphCenter.value.set(je,be,lt)}function Ve(ie){Oe=ie>=0&&ie<qo?ie:-1}function Ke(ie,pe,Ee,je){const be=gt(ie),lt=be>=.59&&be<=.79;if(d.visible=lt,!lt)return;je?(d.scale.setScalar(.56),d.position.set(0,.62,0)):(d.scale.setScalar(.88),d.position.set(.48,.08,0));let ct=0,dt=r.modeB,xe=-1;if(be<=r.pEnd){const J=gt((be-r.pStart)/Math.max(r.pEnd-r.pStart,1e-6));ct=1-Wo(J).assembleB,dt=r.modeB,xe=-1}else if(be>=a.pStart){const J=gt((be-a.pStart)/Math.max(a.pEnd-a.pStart,1e-6));ct=Wo(J).dissolveA,dt=a.modeA,xe=1}$e(ct,dt,xe,d.position.x,d.position.y,d.position.z);const Me=us(be),Ge=Ee.active?Ee.smoothX:0,G=Ee.active?Ee.smoothY:0;m.rotation.y=Ge*.24*Me,m.rotation.x=.14-G*.16*Me;const Y=wo(r.pStart,r.pEnd,be),K=wo(.648,.718,be),fe=wo(a.pStart,a.pEnd,be);let Le=2.18+(1.46-2.18)*Y;Le+=(1.12-1.46)*K,Le+=(1.72-1.12)*fe;const _e=wt(.706,.728,be)*(1-wt(.742,.77,be));if(Oe>=0)for(let J=0;J<qo;J++)ge[J]=J===Oe?1:.14;else{const J=wt(.636,.648,be)*(1-wt(.664,.674,be)),tt=wt(.662,.672,be)*(1-wt(.688,.698,be)),Ye=wt(.686,.696,be)*(1-wt(.712,.722,be)),ht=wt(.706,.726,be);ge[0]=Math.max(.24,Math.max(J,ht)),ge[1]=Math.max(.24,Math.max(tt,ht)),ge[2]=Math.max(.24,Math.max(Ye,ht))}for(let J=0;J<qo;J++)V[J]+=(ge[J]-V[J])*.14;const Ue=Oe>=0?.25:0;c.value=gt(_e+Ue),y.rotation.y=pe*.22+be*2.1,y.rotation.z=Math.sin(pe*.45)*.06,v.rotation.y=y.rotation.y,v.rotation.z=y.rotation.z,T.rotation.y=-pe*.72-be*3.8,T.rotation.x=pe*.48;const ut=1+_e*.14+Math.sin(pe*2.8)*.03;T.scale.setScalar(ut),S.emissiveIntensity=.85+_e*.6+Math.sin(pe*3.2)*.04;const st=(1-Y)*-1.45,ke=fe*.85;p.rotation.y=gh+st+(be-.65)*2.4+ke+pe*.12,p.rotation.x=Math.sin(pe*.38)*.05;for(let J=0;J<qo;J++){const tt=kr[J],Ye=Math.sin(pe*1.15+J*(xn/3))*.055*(1-_e*.45);W.set(Math.sin(tt)*Le,Ye,Math.cos(tt)*Le),he.set(0,Ye*.25,0),We.lookAt(W,he,Pe),Se.setFromRotationMatrix(We);const ht=V[J],U=.96+ht*.06;if(ye.set(U,U,U),Q.compose(W,Se,ye),E.setMatrixAt(J,Q),_.setMatrixAt(J,Q),X.setMatrixAt(J,Q),ht>.65){const Ce=(ht-.65)/.35;C.copy(Xe).lerp(Ne,Ce*.55)}else C.copy(Be).lerp(Ze,gt(ht/.65));X.setColorAt(J,C)}E.instanceMatrix.needsUpdate=!0,_.instanceMatrix.needsUpdate=!0,X.instanceMatrix.needsUpdate=!0,X.instanceColor&&(X.instanceColor.needsUpdate=!0),j.emissiveIntensity=.85+_e*.32+Ue*.45,O.uTime.value=pe,O.uPodRadius.value=Le,O.uNodeWeights.value.set(V[0],V[1],V[2]),O.uConsensusLock.value=_e,l.rotation.x=nc+Math.sin(pe*.31)*.03,l.rotation.z=sc+Math.cos(pe*.27)*.02,l.rotation.y=-pe*.16-be*1.4;for(let J=0;J<ni;J++){const tt=Math.floor(J/gs),Ye=J%gs,ht=Er[tt],U=oc[tt],Ce=U>=0?1:-1,He=Ye/gs*xn+pe*U+be*(2.6*Ce),ot=et[tt];W.set(Math.cos(He)*ht,0,Math.sin(He)*ht).applyQuaternion(ot),pt.set(-Math.sin(He)*Ce,0,Math.cos(He)*Ce).applyQuaternion(ot).normalize(),he.copy(W).add(pt),We.lookAt(he,W,Pe),Se.setFromRotationMatrix(We);const St=(Ye%3===0?1.16:.88)*(1+_e*.1);ye.set(St,St,St),Q.compose(W,Se,ye),q.setMatrixAt(J,Q)}q.instanceMatrix.needsUpdate=!0,me.opacity=.16*(1-wt(0,.85,ct))}function de(){for(const ie of t)ie.dispose();for(const ie of n)ie.dispose()}return{group:d,setHoveredNode:Ve,update:Ke,dispose:de}}const qn=Bt[2],vs=Bt[3],nr=.478,rc=.52,ac=.512,kh=.598,Ih=.465,Rh=.655,Gs=64,ic=16,lc=8,w0=96,gr=32,cc=new D(2630466),_h=new D(10192885),Fh=new D(14538494),ys=new D;function Lt(e,t,n){return e+(t-e)*n}function ko(e,t=.36){const n=new $t,o=e*(1-t),s=e;return n.moveTo(-o,-s),n.lineTo(o,-s),n.lineTo(s,-o),n.lineTo(s,o),n.lineTo(o,s),n.lineTo(-o,s),n.lineTo(-s,o),n.lineTo(-s,-o),n.closePath(),n}function jo(e,t,n,o,s){const r=new _r,a=Math.min(s,n*.45,o*.45);return r.moveTo(e-n+a,t-o),r.lineTo(e+n-a,t-o),r.lineTo(e+n,t-o+a),r.lineTo(e+n,t+o-a),r.lineTo(e+n-a,t+o),r.lineTo(e-n+a,t+o),r.lineTo(e-n,t+o-a),r.lineTo(e-n,t-o+a),r.closePath(),r}function Xs(e,t){return Hn(e,t,1.26,.34)?.302:Hn(e,t,2.26,.38)?.21:.095}function Hn(e,t,n,o=.36){const s=Math.abs(e),r=Math.abs(t);if(s>n||r>n)return!1;const a=n*(2-o);return s+r<=a}function Dh(){const e=new $t;e.moveTo(-.028,.03),e.lineTo(.002,.03),e.lineTo(.016,.018),e.lineTo(.03,.002),e.lineTo(.088,0),e.lineTo(.09,.012),e.lineTo(.042,.013),e.lineTo(.026,.03),e.lineTo(.01,.044),e.lineTo(-.028,.044),e.closePath();const t=new Ct(e,{depth:.022,bevelEnabled:!0,bevelThickness:.002,bevelSize:.002,bevelSegments:1,curveSegments:1});return t.translate(0,0,-.011),t}function Lh(){const e=[],n=[{axisX:1,axisZ:0,normalX:0,normalZ:1,dist:2.34,rotY:-Math.PI*.5},{axisX:1,axisZ:0,normalX:0,normalZ:-1,dist:2.34,rotY:Math.PI*.5},{axisX:0,axisZ:1,normalX:1,normalZ:0,dist:2.34,rotY:0},{axisX:0,axisZ:1,normalX:-1,normalZ:0,dist:2.34,rotY:Math.PI}];for(let s=0;s<n.length;s++){const r=n[s];for(let a=0;a<12;a++){const u=(a/11*2-1)*.48;e.push({x:r.normalX*r.dist+r.axisX*u,y:.095,z:r.normalZ*r.dist+r.axisZ*u,rotationY:r.rotY,scale:1,phase:(s*12+a)/48})}}const o=[{axisX:1,axisZ:0,normalX:0,normalZ:1,dist:1.24,rotY:-Math.PI*.5},{axisX:1,axisZ:0,normalX:0,normalZ:-1,dist:1.24,rotY:Math.PI*.5},{axisX:0,axisZ:1,normalX:1,normalZ:0,dist:1.24,rotY:0},{axisX:0,axisZ:1,normalX:-1,normalZ:0,dist:1.24,rotY:Math.PI}];for(let s=0;s<o.length;s++){const r=o[s];for(let a=0;a<12;a++){const u=(a/11*2-1)*.68;e.push({x:r.normalX*r.dist+r.axisX*u,y:.21,z:r.normalZ*r.dist+r.axisZ*u,rotationY:r.rotY,scale:.78,phase:(s*12+a)/48})}}return e.slice(0,w0)}function Nh(e,t){const n=[],o=[0,Math.PI*.25,Math.PI*.5,Math.PI*.75,Math.PI,Math.PI*1.25,Math.PI*1.5,Math.PI*1.75];for(let c=0;c<o.length;c++){const d=o[c],m=[1.38,1.85,2.38,2.82];for(let p=0;p<m.length;p++){const l=m[p],h=((c*7+p*13)%5-2)*.04;n.push({x:Math.cos(d+h)*l,z:Math.sin(d+h)*l})}}const s=[[1,1],[-1,1],[-1,-1],[1,-1]];for(const[c,d]of s)n.push({x:c*1.48,z:d*1.12}),n.push({x:c*1.12,z:d*1.48}),n.push({x:c*1.92,z:d*1.62}),n.push({x:c*1.62,z:d*1.92}),n.push({x:c*2.25,z:d*.68}),n.push({x:c*.68,z:d*2.25});function r(c,d,m,p,l){const h={cx:c,cz:d,half:m,depth:p,points:l,children:null},f=Math.hypot(c,d);if(p<t&&(l.length>1||p<2&&f<2.6)&&Hn(c,d,e*1.08,.34)){const g=m*.5,w=[[-g,-g],[g,-g],[-g,g],[g,g]];h.children=w.map(([v,b])=>{const S=c+v,T=d+b,x=l.filter(P=>P.x>=S-g&&P.x<S+g&&P.z>=T-g&&P.z<T+g);return r(S,T,g,p+1,x)})}return h}const a=r(0,0,e,0,n),i=[];function u(c){if(!c.children){i.push(c);return}for(const d of c.children)u(d)}return u(a),{root:a,leaves:i}}function Bh(e){const t=[];function n(r,a,i,u){if(!Hn(r,a,3.05,.36)||!Hn(i,u,3.05,.36))return;const c=(r+i)*.5,d=(a+u)*.5;if(Math.abs(c)<.88&&Math.abs(d)<.88)return;const m=Xs(r,a)+.016,p=Xs(i,u)+.016;t.push(r,m,a,i,p,u)}function o(r){if(r.children){const a=r.half;n(r.cx-a,r.cz,r.cx+a,r.cz),n(r.cx,r.cz-a,r.cx,r.cz+a);for(const i of r.children)o(i)}else if(Hn(r.cx,r.cz,2.95,.36)){const a=r.half;n(r.cx-a,r.cz-a,r.cx+a,r.cz-a),n(r.cx+a,r.cz-a,r.cx+a,r.cz+a)}}o(e);const s=new Qo;return s.setAttribute("position",new Us(t,3)),s}function Oh(e){const t=[],n=new Set,o=(s,r,a)=>{if(Math.abs(s)<1.08&&Math.abs(r)<1.08||!Hn(s,r,2.86,.36))return;const i=`${Math.round(s*10)}_${Math.round(r*10)}`;if(n.has(i))return;n.add(i);const c=Math.hypot(s,r)<2.05&&a>.5,m=(Math.atan2(r,s)+Math.PI)/(Math.PI*2),p=Math.round(m*8)*(Math.PI*.25);t.push({x:s,z:r,baseY:Xs(s,r)-.001,scale:c?1.08:.94,rotationY:p,phase:m,isComputePillar:c})};for(const s of e)s.points.length>0&&o(s.cx,s.cz,1);for(const s of e)o(s.cx,s.cz,.6);for(let s=0;s<3&&t.length<Gs;s++){const r=1.45+s*.58,a=24;for(let i=0;i<a&&t.length<Gs;i++){const u=i/a*Math.PI*2+s*.13;o(Math.cos(u)*r,Math.sin(u)*r,s===0?.8:.4)}}return t.sort((s,r)=>{const a=Math.hypot(s.x,s.z),i=Math.hypot(r.x,r.z);return Math.abs(a-i)>.02?a-i:Math.atan2(s.z,s.x)-Math.atan2(r.z,r.x)}),t.slice(0,Gs)}function Gh(e){const t=[],n=new Set,o=(s,r,a)=>{if(Math.abs(s)<1.18&&Math.abs(r)<1.18||!Hn(s,r,2.88,.36)||Math.abs(Math.abs(s)-1.22)<.28&&Math.abs(Math.abs(r)-1.22)<.28)return;const i=`${Math.round(s*6)}_${Math.round(r*6)}`;if(n.has(i))return;n.add(i);const u=Math.hypot(s,r),c=Math.atan2(r,s)+Math.PI;t.push({x:s,y:Xs(s,r)+.001,z:r,scale:a,phase:c/(Math.PI*2),radialNorm:gt((u-1.25)/1.7)})};for(const s of e){if(t.length>=gr)break;const r=s.cx+s.half*.52,a=s.cz-s.half*.52;o(r,a,s.depth>=3?.92:1.08)}for(let s=0;s<2&&t.length<gr;s++){const r=s===0?1.72:2.52,a=16;for(let i=0;i<a&&t.length<gr;i++){const u=i/a*Math.PI*2+s*.2+Math.PI/16;o(Math.cos(u)*r,Math.sin(u)*r,s===0?1:.88)}}return t.sort((s,r)=>s.phase-r.phase),t.slice(0,gr)}function Uh(){const e=[],n=[-.26,-.1,.1,.26],o=[0,Math.PI*.5,Math.PI,Math.PI*1.5];for(let s=0;s<4;s++){const r=o[s],a=Math.cos(r),i=Math.sin(r),u=(c,d,m)=>{const p=Math.hypot(c,m);let l=c,h=m;if(p>2.72){const f=2.72/p;l*=f,h*=f}return new ue(l*a-h*i,d,l*i+h*a)};for(let c=0;c<n.length;c++){const d=n[c],m=d>=0?1:-1,p=Math.abs(d)>.18,l=p?.88:.62,h=p?2.42:2.44,f=[u(d*.85,.315,.72),u(d*.92,.315,1.06),u(d+m*.12,.232,1.32),u(d+m*l*.58,.222,1.62),u(d+m*l*(p?1:.92),.222,1.96),u(d+m*l*1.04,.12,2.24),u(d+m*l*1.08,.112,h)];e.push(new as(f,!1,"centripetal",.2))}}return e}function zh(){const e=[],t=[[1,1],[-1,1],[-1,-1],[1,-1]],n=[-.075,.075];for(const[o,s]of t){const r=Math.SQRT1_2,a=-s*r,i=o*r;for(const u of n){const c=a*u,d=i*u,m=[new ue(o*.93+c,.34,s*.93+d),new ue(o*1.06+c,.405,s*1.06+d),new ue(o*1.22+c,.44,s*1.22+d),new ue(o*1.38+c,.405,s*1.38+d),new ue(o*1.54+c,.34,s*1.54+d)];e.push(new as(m,!1,"centripetal",.35))}}return e}const $h=`
  attribute float aPhase;
  attribute float aDirection;
  attribute float aLayer;

  varying vec2 vUv;
  varying float vPhase;
  varying float vDirection;
  varying float vLayer;
  varying vec3 vNormalView;
  varying vec3 vViewPos;
  varying vec3 vMorphWorldPos;

  void main() {
    vUv = uv;
    vPhase = aPhase;
    vDirection = aDirection;
    vLayer = aLayer;

    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vMorphWorldPos = worldPosition.xyz;
    vec4 mvPosition = viewMatrix * worldPosition;
    vViewPos = -mvPosition.xyz;
    vNormalView = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPosition;
  }
`,Hh=`
  uniform float uProgress;
  uniform float uTime;
  uniform float uOpacity;
  uniform float uPulseBoost;

  // Synchronized world-space morph dissolve uniforms
  uniform float uMorphAmount;
  uniform float uMorphMode;
  uniform vec3 uMorphCenter;
  uniform float uMorphSpan;
  uniform float uMorphNoiseScale;
  uniform float uMorphEdgeWidth;
  uniform vec3 uMorphEdgeColor;
  uniform vec3 uMorphCoreColor;

  varying vec2 vUv;
  varying float vPhase;
  varying float vDirection;
  varying float vLayer;
  varying vec3 vNormalView;
  varying vec3 vViewPos;
  varying vec3 vMorphWorldPos;

  ${Br}

  void main() {
    // Exact synchronized fracture cutoff shared with all solid wafer meshes
    float morphCliff = 0.0;
    if (uMorphAmount > 0.001) {
      if (uMorphAmount >= 0.999) discard;
      float mField = evalMorphField(vMorphWorldPos, uMorphCenter, uMorphSpan, uMorphMode);
      float mN = morphNoise3(vMorphWorldPos * uMorphNoiseScale);
      float mThreshold = mix(-0.26, 1.26, uMorphAmount);
      float mDiff = mField + mN * 0.24 - mThreshold;
      if (mDiff < 0.0) discard;
      morphCliff = 1.0 - smoothstep(0.0, max(uMorphEdgeWidth, 0.001), mDiff);
    }

    vec3 safeView = length(vViewPos) > 0.0001 ? normalize(vViewPos) : vec3(0.0, 0.0, 1.0);
    vec3 safeNorm = length(vNormalView) > 0.0001 ? normalize(vNormalView) : vec3(0.0, 1.0, 0.0);
    float ndotv = clamp(abs(dot(safeNorm, safeView)), 0.0, 1.0);
    float oneMinusNdotV = 1.0 - ndotv;
    float fresnel = oneMinusNdotV * oneMinusNdotV;

    // Muted bronze-amethyst / copper-violet optical fiber body
    vec3 copperVioletBody = vec3(0.48, 0.35, 0.46) * (0.42 + vLayer * 0.14);
    vec3 darkSheath = vec3(0.11, 0.085, 0.16);
    vec3 irisGlow = vec3(0.608, 0.529, 0.961);   // #9B87F5
    vec3 softPeak = vec3(0.867, 0.839, 0.996);   // #DDD6FE

    // Smooth scroll travel anchored to Ch.05 plateau + gentle time flow
    float layerSpeed = mix(1.0, 1.38, vLayer);
    float scrollTravel = (uProgress - 0.512) * 14.0 * layerSpeed;
    float timeDrift = uTime * (0.28 + vLayer * 0.12);
    float travel = (scrollTravel + timeDrift) * vDirection + vPhase;

    // Primary high-speed signal packet
    float packetCoord1 = fract(vUv.x * (2.0 + vLayer * 0.5) - travel);
    float dist1 = min(packetCoord1, 1.0 - packetCoord1);
    float packet1 = exp(-dist1 * dist1 * 76.0);

    // Secondary harmonic packet
    float packetCoord2 = fract(vUv.x * 3.0 - travel * 1.35 + 0.37);
    float dist2 = min(packetCoord2, 1.0 - packetCoord2);
    float packet2 = exp(-dist2 * dist2 * 112.0) * 0.62;

    float pulse = clamp(packet1 + packet2, 0.0, 1.18) * uPulseBoost;
    float endFade = smoothstep(0.0, 0.06, vUv.x) * smoothstep(1.0, 0.94, vUv.x);

    vec3 body = mix(darkSheath, copperVioletBody, 0.48 + fresnel * 0.52);
    vec3 packetTint = mix(irisGlow, softPeak, smoothstep(0.30, 0.94, packet1));
    vec3 color = mix(body, packetTint, clamp(pulse * 0.82, 0.0, 0.92));
    float packetPeak = packet1 * packet1;
    color = mix(color, softPeak, clamp(packetPeak * 0.58 * uPulseBoost, 0.0, 0.70));

    // Add glowing morph cliff energy right along the fracture frontier
    if (morphCliff > 0.001) {
      color += mix(uMorphEdgeColor, uMorphCoreColor, morphCliff * morphCliff) * (morphCliff * 2.4);
    }

    float alpha = (0.76 + pulse * 0.24 + fresnel * 0.16) * endFade * uOpacity;
    gl_FragColor = vec4(color, clamp(alpha, 0.0, 1.0));
  }
`;function Wh(e){const t=new ft;t.name="SiliconCircuitAssembly",t.visible=!0;const n=[],o=[],s=U=>(n.push(U),U),r=U=>(o.push(U),U),a=new ft,i=new ft,u=new ft,c=new ft,d=new ft;d.userData.skipMorphSample=!0,d.userData.skipSurfaceSample=!0;const m=new ft;t.add(a,i,u,c,d,m);const p=In({mode:qn.modeB,span:2.55,noiseScale:1.7,edgeWidth:.095,direction:-1}),l=ko(3.15,.36);l.holes.push(jo(0,2.48,.62,.16,.06),jo(0,-2.48,.62,.16,.06),jo(2.48,0,.16,.62,.06),jo(-2.48,0,.16,.62,.06));const h=s(new Ct(l,{depth:.12,bevelEnabled:!0,bevelThickness:.035,bevelSize:.035,bevelSegments:2,curveSegments:1}));h.rotateX(-Math.PI/2);const f=r(new De({color:1381670,metalness:.88,roughness:.38,bumpMap:e.circuitBump,bumpScale:.012,emissive:new D(1315112),emissiveIntensity:.25})),y=new oe(h,f);y.position.y=-.06,a.add(y);const g=ko(3.26,.36),w=s(new Ct(g,{depth:.06,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:2}));w.rotateX(-Math.PI/2);const v=r(new De({color:460557,metalness:.9,roughness:.36,normalMap:e.brushedNormal,normalScale:new R(.35,.35)})),b=new oe(w,v);b.position.y=-.16,a.add(b);const S=ko(2.24,.38);S.holes.push(jo(1.22,1.22,.22,.22,.06),jo(-1.22,1.22,.22,.22,.06),jo(-1.22,-1.22,.22,.22,.06),jo(1.22,-1.22,.22,.22,.06));const T=s(new Ct(S,{depth:.09,bevelEnabled:!0,bevelThickness:.025,bevelSize:.025,bevelSegments:2}));T.rotateX(-Math.PI/2);const x=new oe(T,f);x.position.y=.095,i.add(x);const P=ko(2.18,.38);P.holes.push(ko(2.11,.38));const E=s(new Ct(P,{depth:.02,bevelEnabled:!1}));E.rotateX(-Math.PI/2);const A=r(new De({color:7231183,metalness:.72,roughness:.42,emissive:new D(7231183),emissiveIntensity:.38,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),N=new oe(E,A);N.position.y=.205,i.add(N);const _=ko(1.24,.34),$=s(new Ct(_,{depth:.11,bevelEnabled:!0,bevelThickness:.022,bevelSize:.022,bevelSegments:2}));$.rotateX(-Math.PI/2);const j=r(new De({color:1118758,metalness:.88,roughness:.42,normalMap:e.brushedNormal,normalScale:new R(.22,.22),bumpMap:e.circuitBump,bumpScale:.01,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})),X=new oe($,j);X.position.y=.17,X.userData.morphSampleWeight=1.8,u.add(X);const Z=new $t(jo(0,0,.27,.27,.06).getPoints()),O=s(new Ct(Z,{depth:.085,bevelEnabled:!0,bevelThickness:.014,bevelSize:.014,bevelSegments:2}));O.rotateX(-Math.PI/2);const te=new $t(jo(0,0,.235,.235,.05).getPoints());te.holes.push(jo(0,0,.175,.175,.036));const z=s(new Ct(te,{depth:.012,bevelEnabled:!0,bevelThickness:.005,bevelSize:.005,bevelSegments:1}));z.rotateX(-Math.PI/2);const M=r(new De({color:1907764,metalness:.78,roughness:.22,envMapIntensity:1.65,bumpMap:e.circuitBump,bumpScale:.014,emissive:new D(5390504),emissiveIntensity:.22})),ne=r(new De({color:10920642,metalness:.92,roughness:.22,normalMap:e.brushedNormal,normalScale:new R(.3,.3),emissive:new D(7231183),emissiveIntensity:.18})),ce=[[-.36,-.36],[.36,-.36],[-.36,.36],[.36,.36]];for(const[U,Ce]of ce){const He=new oe(O,M);He.position.set(U,.295,Ce),He.userData.morphSampleWeight=1.8;const ot=new oe(z,ne);ot.position.set(U,.396,Ce),ot.userData.morphSampleWeight=1.8,u.add(He,ot)}const L=ko(.24,.35),k=s(new Ct(L,{depth:.1,bevelEnabled:!0,bevelThickness:.014,bevelSize:.014,bevelSegments:2}));k.rotateX(-Math.PI/2);const B=ko(.205,.35);B.holes.push(ko(.135,.35));const re=s(new Ct(B,{depth:.012,bevelEnabled:!0,bevelThickness:.005,bevelSize:.005,bevelSegments:1}));re.rotateX(-Math.PI/2);const H=r(new De({color:2368066,metalness:.82,roughness:.24,bumpMap:e.circuitBump,bumpScale:.016,emissive:new D(8219360),emissiveIntensity:.34})),q=new oe(k,H);q.position.y=.295,q.userData.morphSampleWeight=1.8;const se=new oe(re,ne);se.position.y=.411,se.userData.morphSampleWeight=1.8,u.add(q,se);const me=ko(.935,.35),ve=s(new Ct(me,{depth:.056,bevelEnabled:!0,bevelThickness:.024,bevelSize:.024,bevelSegments:3}));ve.rotateX(-Math.PI/2);const Q=r(new dn({color:1446699,metalness:.08,roughness:.07,reflectivity:.94,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.65,transparent:!0,opacity:1,depthWrite:!1})),W=new oe(ve,Q);W.position.y=.455,W.renderOrder=2,c.add(W);const he=ko(1.03,.35);he.holes.push(ko(.965,.35));const Se=s(new Ct(he,{depth:.055,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:1}));Se.rotateX(-Math.PI/2);const ye=r(new De({color:3880284,metalness:.86,roughness:.42,emissive:new D(7231183),emissiveIntensity:.16,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),C=new oe(Se,ye);C.position.y=.45,c.add(C);const ze=Lh(),We=s(Dh()),pt=r(new De({color:11710155,metalness:.94,roughness:.22,envMapIntensity:1.55,normalMap:e.brushedNormal,normalScale:new R(.24,.24),emissive:new D(4931450),emissiveIntensity:.08})),Pe=new kt(We,pt,w0);Pe.instanceMatrix.setUsage(Zt),Pe.userData.morphSampleWeight=1.8,u.add(Pe);const{root:et,leaves:Be}=Nh(3.05,4),Ze=s(Bh(et)),Xe=r(new Ai({color:7231183,transparent:!0,opacity:.25,depthWrite:!1})),Ne=new Pi(Ze,Xe);Ne.userData.skipMorphSample=!0,Ne.userData.skipSurfaceSample=!0,d.add(Ne);const Ae=Oh(Be),Qe=s(new zt(.072,.026,.044));Qe.translate(0,.013,0);const nt=s(new zt(.082,.022,.036));nt.translate(0,.011,0);const Re=r(new De({color:16777215,metalness:.26,roughness:.42,emissive:new D(2629962),emissiveIntensity:.16})),I=r(new De({color:11841737,metalness:.92,roughness:.24,normalMap:e.brushedNormal,roughnessMap:e.brushedRoughness,emissive:new D(7231183),emissiveIntensity:.1})),ae=new kt(Qe,Re,Gs);ae.instanceMatrix.setUsage(Zt);const V=new kt(nt,I,Gs);V.instanceMatrix.setUsage(Zt);const ge=new D(1776170),Oe=new D(2630973),$e=new D(3551064);for(let U=0;U<Ae.length;U++)Ae[U].isComputePillar?ys.copy(Oe).lerp($e,U%5*.2):ys.copy(ge).lerp(Oe,U%4*.22),ae.setColorAt(U,ys);ae.instanceColor&&(ae.instanceColor.needsUpdate=!0),i.add(ae,V);const Ve=Gh(Be),Ke=ko(.032,.36),de=s(new Ct(Ke,{depth:.011,bevelEnabled:!0,bevelThickness:.002,bevelSize:.002,bevelSegments:1}));de.rotateX(-Math.PI/2);const ie=r(new De({color:16777215,metalness:.62,roughness:.28,emissive:new D(7231183),emissiveIntensity:.55})),pe=new kt(de,ie,gr);pe.instanceMatrix.setUsage(Zt);const Ee=new An;for(let U=0;U<Ve.length;U++){const Ce=Ve[U];Ee.position.set(Ce.x,Ce.y,Ce.z),Ee.rotation.set(0,Math.PI*.25,0),Ee.scale.setScalar(Ce.scale),Ee.updateMatrix(),pe.setMatrixAt(U,Ee.matrix),pe.setColorAt(U,cc)}pe.instanceMatrix.needsUpdate=!0,pe.instanceColor&&(pe.instanceColor.needsUpdate=!0),i.add(pe);const je=Uh(),be=zh(),lt=r(new Dt({vertexShader:$h,fragmentShader:Hh,uniforms:{uProgress:{value:nr},uTime:{value:0},uOpacity:{value:0},uPulseBoost:{value:1},uMorphAmount:p.uMorphAmount,uMorphMode:p.uMorphMode,uMorphCenter:p.uMorphCenter,uMorphSpan:p.uMorphSpan,uMorphNoiseScale:p.uMorphNoiseScale,uMorphEdgeWidth:p.uMorphEdgeWidth,uMorphEdgeColor:p.uMorphEdgeColor,uMorphCoreColor:p.uMorphCoreColor},transparent:!0,depthWrite:!1})),ct=Math.min(ic,je.length),dt=Math.min(lc,be.length),xe=ct+dt*2,Me=s(new vo(.036,.036,.014,12));Me.translate(0,.007,0);const Ge=r(new De({color:12104910,metalness:.92,roughness:.22,envMapIntensity:1.45,normalMap:e.brushedNormal,normalScale:new R(.25,.25),emissive:new D(7231183),emissiveIntensity:.14})),G=new kt(Me,Ge,xe),Y=new An,K=[];let fe=0;for(let U=0;U<ct;U++){const He=U%4===1||U%4===2?.022:.015,ot=je[U],St=new Wn(ot,28,He,6,!1),Qt=St.getAttribute("position").count,yt=U/ic*1.7+U%2*.35,bt=U%2===0?1:-1;St.setAttribute("aPhase",new Et(new Float32Array(Qt).fill(yt),1)),St.setAttribute("aDirection",new Et(new Float32Array(Qt).fill(bt),1)),St.setAttribute("aLayer",new Et(new Float32Array(Qt).fill(0),1)),K.push(St);const vt=ot.getPoint(1);Y.position.set(vt.x,Xs(vt.x,vt.z)-.001,vt.z),Y.rotation.set(0,0,0),Y.scale.set(1,1,1),Y.updateMatrix(),G.setMatrixAt(fe++,Y.matrix)}for(let U=0;U<dt;U++){const Ce=be[U],He=new Wn(Ce,22,.016,6,!1),ot=He.getAttribute("position").count,St=U/lc*2.1+.18,Qt=U%2===0?1:-1;He.setAttribute("aPhase",new Et(new Float32Array(ot).fill(St),1)),He.setAttribute("aDirection",new Et(new Float32Array(ot).fill(Qt),1)),He.setAttribute("aLayer",new Et(new Float32Array(ot).fill(1),1)),K.push(He);const yt=Ce.getPoint(0),bt=Ce.getPoint(1);for(const vt of[yt,bt]){const Vt=Xs(vt.x,vt.z)-.002,It=Math.max(.02,vt.y-Vt);Y.position.set(vt.x,Vt,vt.z),Y.rotation.set(0,0,0),Y.scale.set(.68,It/.014,.68),Y.updateMatrix(),G.setMatrixAt(fe++,Y.matrix)}}if(K.length>0){const U=s(No(K,!1));for(const He of K)He.dispose();const Ce=new oe(U,lt);m.add(Ce)}G.instanceMatrix.needsUpdate=!0,a.add(G);const Le=[{mat:f,baseEmissive:.25},{mat:v,baseEmissive:0},{mat:A,baseEmissive:.38},{mat:j,baseEmissive:0},{mat:M,baseEmissive:.22},{mat:ne,baseEmissive:.18},{mat:H,baseEmissive:.34},{mat:ye,baseEmissive:.16},{mat:pt,baseEmissive:.08},{mat:Re,baseEmissive:.16},{mat:I,baseEmissive:.1},{mat:ie,baseEmissive:.55},{mat:Ge,baseEmissive:.14}];for(const U of Le)U.mat.transparent=!1,U.mat.depthWrite=!0;const _e=Le.map(U=>U.mat).filter(U=>U!==f);Qu(_e,p,"silicon-v2");const Ue={uClockTime:{value:0},uClockBoost:{value:.85}};qe(f,p,"silicon-wafer");const ut=f.onBeforeCompile;f.customProgramCacheKey=()=>"silicon-wafer-morph-v2",f.onBeforeCompile=(U,Ce)=>{ut.call(f,U,Ce),U.uniforms.uClockTime=Ue.uClockTime,U.uniforms.uClockBoost=Ue.uClockBoost,U.fragmentShader=U.fragmentShader.replace("#include <common>",`
        #include <common>
        uniform float uClockTime;
        uniform float uClockBoost;
        `).replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        float waferR = length(vMorphWorldPos.xz - uMorphCenter.xz);
        float clockWave = sin(waferR * 4.4 - uClockTime * 2.15) * 0.5 + 0.5;
        float clockRing = clockWave * clockWave * clockWave;
        float waferFade = smoothstep(0.65, 1.35, waferR) * (1.0 - smoothstep(2.65, 3.4, waferR));
        totalEmissiveRadiance += mix(vec3(0.431, 0.337, 0.812), vec3(0.608, 0.529, 0.961), clockWave)
          * (clockRing * waferFade * 0.24 * uClockBoost);
        `)},f.needsUpdate=!0;const st={uCapReveal:{value:1}};qe(Q,p,"silicon-glass");const ke=Q.onBeforeCompile;Q.customProgramCacheKey=()=>"silicon-glass-morph-v2",Q.onBeforeCompile=(U,Ce)=>{ke.call(Q,U,Ce),U.uniforms.uCapReveal=st.uCapReveal,U.vertexShader=U.vertexShader.replace("#include <common>",`
        #include <common>
        varying vec3 vCapLocalPos;
        `).replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vCapLocalPos = position;
        `),U.fragmentShader=U.fragmentShader.replace("#include <common>",`
        #include <common>
        uniform float uCapReveal;
        varying vec3 vCapLocalPos;
        `).replace("#include <opaque_fragment>",`
        vec3 capSafeN = length(normal) > 0.0001 ? normalize(normal) : vec3(0.0, 1.0, 0.0);
        vec3 capSafeV = length(vViewPosition) > 0.0001 ? normalize(vViewPosition) : vec3(0.0, 0.0, 1.0);
        float capNdotV = clamp(abs(dot(capSafeN, capSafeV)), 0.0, 1.0);
        float capFresnel = pow(max(1.0 - capNdotV, 0.0001), 2.35);
        float capRim = pow(max(1.0 - capNdotV, 0.0001), 4.2);

        // Grazing-angle lithographic micro-grid etching locked to die-cap local coords
        vec2 gCell = abs(fract(vCapLocalPos.xz * 20.0) - 0.5);
        float gLine = smoothstep(0.42, 0.495, max(gCell.x, gCell.y));
        float etchMask = smoothstep(0.16, 0.72, capFresnel) * 0.34 * gLine;

        vec3 capSheen = mix(vec3(0.608, 0.529, 0.961), vec3(0.925, 0.918, 0.957), capRim);
        outgoingLight += capSheen * (capFresnel * 0.48 + capRim * 0.42 + etchMask);
        float baseAlpha = mix(0.26, 0.82, clamp(capFresnel * 1.15 + etchMask * 0.4, 0.0, 1.0));
        diffuseColor.a = clamp((baseAlpha + morphCliffFactor * 0.55) * uCapReveal, 0.0, 1.0);
        #include <opaque_fragment>
        `)},Q.needsUpdate=!0;const J=new An;let tt=-1;function Ye(U,Ce,He,ot){const St=U>=Ih&&U<=Rh;if(t.visible=St,!St)return;const Qt=gt((U-qn.pStart)/(qn.pEnd-qn.pStart)),yt=Wo(Qt).assembleB,bt=gt((U-vs.pStart)/(vs.pEnd-vs.pStart)),vt=Wo(bt).dissolveA,Vt=wo(qn.pStart,qn.pEnd,U),It=wt(nr,rc,U),Kt=wo(nr,rc,U),Nt=gt((U-ac)/(kh-ac)),Jt=wo(vs.pStart,vs.pEnd,U),to=ot?.52:.78,_t=Lt(.92,1,Vt),jn=Lt(1,.96,Jt),lo=to*_t*jn;t.scale.setScalar(lo);const pn=ot?0:Lt(.62,.86,Kt),Oa=ot?Lt(.62,.56,Kt):Lt(.28,.42,Kt),Ga=Lt(-.14,0,Vt),Ua=Math.sin(Ce*.55)*.032*Kt*(1-Jt);t.position.set(Lt(pn,0,Jt*.35),Lt(Oa,ot?.42:.24,Jt*.55)+Ua,Ga);const za=us(U),we=(He.active?1:.45)*za,mt=He.smoothX*we,Ft=He.smoothY*we,So=Lt(.22,.4,Kt);t.rotation.x=Lt(So,.3,Jt)+Ft*.09;const jt=Lt(-.34,.44,Nt)+Math.sin(Ce*.22)*.04;t.rotation.y=jt+mt*.14,t.rotation.z=Lt(.03,0,Kt)-mt*.03;const Ko=wt(nr,.506,U),Bo=wt(nr,.514,U);if(a.scale.y=Lt(.55,1,Ko),i.scale.y=Lt(.42,1,Bo),i.position.y=Lt(-.04,0,Bo),u.scale.y=Lt(.46,1,It),u.position.y=Lt(-.08,0,It),c.position.y=Lt(.18,0,It)+Math.sin(Ce*.9)*.008*It,c.scale.setScalar(Lt(.92,1,It)),d.scale.setScalar(Lt(.9,1,Bo)),m.scale.y=Lt(.45,1,It),Math.abs(It-tt)>1e-4){tt=It;for(let Tt=0;Tt<Ae.length;Tt++){const Rt=Ae[Tt],en=Tt/Gs*.35,mn=wt(en,1,It),tn=Rt.scale,Xn=tn*Math.max(.08,mn);J.position.set(Rt.x,Rt.baseY,Rt.z),J.rotation.set(0,Rt.rotationY,0),J.scale.set(tn,Xn,tn),J.updateMatrix(),ae.setMatrixAt(Tt,J.matrix),V.setMatrixAt(Tt,J.matrix)}ae.instanceMatrix.needsUpdate=!0,V.instanceMatrix.needsUpdate=!0;for(let Tt=0;Tt<ze.length;Tt++){const Rt=ze[Tt],en=Rt.phase*.32,mn=wt(en,1,It),tn=Rt.scale,Xn=tn*Math.max(.06,mn);J.position.set(Rt.x,Rt.y,Rt.z),J.rotation.set(0,Rt.rotationY,0),J.scale.set(tn,Xn,tn),J.updateMatrix(),Pe.setMatrixAt(Tt,J.matrix)}Pe.instanceMatrix.needsUpdate=!0}const oo=Nt*6.283185+Ce*1.15;for(let Tt=0;Tt<Ve.length;Tt++){const Rt=Ve[Tt],en=Math.sin(oo-Rt.phase*6.283185-Rt.radialNorm*2.6)*.5+.5,mn=en*en*en;ys.copy(cc).lerp(_h,mn*.85),mn>.72&&ys.lerp(Fh,(mn-.72)*2.2),pe.setColorAt(Tt,ys)}pe.instanceColor&&(pe.instanceColor.needsUpdate=!0),U<.56?(p.uMorphMode.value=qn.modeB,p.uMorphAmount.value=1-yt,p.uMorphDirection.value=-1):(p.uMorphMode.value=vs.modeA,p.uMorphAmount.value=vt,p.uMorphDirection.value=1),p.uMorphCenter.value.copy(t.position),Ue.uClockTime.value=Ce,Ue.uClockBoost.value=.75+.35*Math.sin(Nt*Math.PI);const Vo=Lt(.75,1.18,wt(.495,.535,U));lt.uniforms.uProgress.value=U,lt.uniforms.uTime.value=Ce,lt.uniforms.uOpacity.value=gt(It*1.1),lt.uniforms.uPulseBoost.value=Vo,m.visible=It>.002&&p.uMorphAmount.value<.999;const hn=.25*(yt*(1-vt))*Bo;d.visible=hn>.002,d.visible&&(Xe.opacity=hn),st.uCapReveal.value=Lt(.55,1,It),W.visible=p.uMorphAmount.value<.999;const Jo=.9+.14*Math.sin(Ce*1.4);for(const Tt of Le)Tt.baseEmissive>0&&(Tt.mat.emissiveIntensity=Tt.baseEmissive*Jo)}function ht(){for(const U of n)U.dispose();for(const U of o)U.dispose();n.length=0,o.length=0}return{group:t,update:Ye,dispose:ht}}const Zn=new ue,bs=new ue,Ms=new ue,dc=new ue,uc=new ue,sr=new ue,ia=new ue,rr=new ue,si=new En,ri=new En,Fn=new En,ai=new En,pc=1e-6,Vh=1e-9,hc=1e-9,jh=1e-6,Xh=1e-8,Ir=.5,la=1024,Yh=.6180339887;function qh(e){let t=e>>>0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function Nn(e){const t=e.elements;for(let n=0;n<16;n++)if(!Number.isFinite(t[n]))return!1;return!0}function ii(e){return Number.isFinite(e.x)&&Number.isFinite(e.y)&&Number.isFinite(e.z)}function Zh(e){return Number.isFinite(e)?e<=0?0:e>=1?1:e:.5}function Qh(e,t){let n=Math.abs(e|0),o=Math.abs(t|0);for(;o!==0;){const s=n%o;n=o,o=s}return n}function Kh(e){var t,n;return!e.visible||((t=e.userData)==null?void 0:t.skipMorphSample)===!0||((n=e.userData)==null?void 0:n.skipSurfaceSample)===!0}function Jh(e){var n;const t=(n=e.userData)==null?void 0:n.morphSampleWeight;return typeof t=="number"&&Number.isFinite(t)?t>0?t:0:1}function em(e){return{vertices:new Float32Array(la*9),normals:new Float32Array(la*3),areas:new Float64Array(la),count:0,capacity:la,totalArea:0}}function tm(e){if(e.count<e.capacity)return;const t=e.capacity*2,n=new Float32Array(t*9);if(n.set(e.vertices),e.vertices=n,e.normals.length>0){const s=new Float32Array(t*3);s.set(e.normals),e.normals=s}const o=new Float64Array(t);o.set(e.areas),e.areas=o,e.capacity=t}function mc(e,t,n,o,s){if(o<=0)return;const r=e.attributes.position;if(!r||r.itemSize<3||r.count<3)return;const a=r.count,i=e.index,u=Math.floor(i?i.count/3:a/3);if(u<=0)return;const c=s.normals.length>0,d=n<0;for(let m=0;m<u;m++){const p=m*3,l=i?i.getX(p):p,h=i?i.getX(p+1):p+1,f=i?i.getX(p+2):p+2;if(l<0||l>=a||h<0||h>=a||f<0||f>=a||(Zn.fromBufferAttribute(r,l).applyMatrix4(t),bs.fromBufferAttribute(r,h).applyMatrix4(t),Ms.fromBufferAttribute(r,f).applyMatrix4(t),!ii(Zn)||!ii(bs)||!ii(Ms)))continue;dc.subVectors(bs,Zn),uc.subVectors(Ms,Zn),sr.crossVectors(dc,uc);const y=sr.length(),g=.5*y;if(!Number.isFinite(g)||g<=hc)continue;const w=g*o;if(!Number.isFinite(w)||w<=hc)continue;tm(s);const v=s.count*9;if(s.vertices[v]=Zn.x,s.vertices[v+1]=Zn.y,s.vertices[v+2]=Zn.z,s.vertices[v+3]=bs.x,s.vertices[v+4]=bs.y,s.vertices[v+5]=bs.z,s.vertices[v+6]=Ms.x,s.vertices[v+7]=Ms.y,s.vertices[v+8]=Ms.z,c){const b=s.count*3;if(y>jh){const S=(d?-1:1)/y;s.normals[b]=sr.x*S,s.normals[b+1]=sr.y*S,s.normals[b+2]=sr.z*S}else s.normals[b]=0,s.normals[b+1]=1,s.normals[b+2]=0}s.totalArea+=w,s.areas[s.count]=s.totalArea,s.count+=1}}function S0(e,t,n){if(Kh(e))return;const o=Jh(e);if(o>0){const r=e;if(r.isInstancedMesh){const a=r.geometry,i=r.instanceMatrix;if(a&&i&&Nn(r.matrixWorld)){const u=Math.min(r.count,i.count);for(let c=0;c<u;c++){if(r.getMatrixAt(c,si),!Nn(si)||(ri.multiplyMatrices(r.matrixWorld,si),!Nn(ri))||(Fn.multiplyMatrices(t,ri),!Nn(Fn)))continue;const d=Fn.determinant();!Number.isFinite(d)||Math.abs(d)<pc||mc(a,Fn,d,o,n)}}}else{const a=e;if(a.isMesh&&a.geometry&&Nn(a.matrixWorld)&&(Fn.multiplyMatrices(t,a.matrixWorld),Nn(Fn))){const i=Fn.determinant();Number.isFinite(i)&&Math.abs(i)>=pc&&mc(a.geometry,Fn,i,o,n)}}}const s=e.children;for(let r=0;r<s.length;r++)S0(s[r],t,n)}function om(e,t,n,o,s){const r=Number.isFinite(o.x)?o.x:0,a=Number.isFinite(o.y)?o.y:0,i=Number.isFinite(o.z)?o.z:0;for(let u=0;u<n;u++){const c=s()*2-1,d=s()*Math.PI*2,m=Math.sqrt(Math.max(0,1-c*c)),p=m*Math.cos(d),l=c,h=m*Math.sin(d),f=u*3;e[f]=r+Ir*p,e[f+1]=a+Ir*l,e[f+2]=i+Ir*h,t&&(t[f]=p,t[f+1]=l,t[f+2]=h)}}function fc(e,t,n,o,s,r,a=!0){const i=Number.isFinite(t)?Math.max(0,Math.floor(t)):0;if(i===0)return{positions:new Float32Array(0),normals:new Float32Array(0),fields:new Float32Array(0),center:new ue,rmsRadius:0};const u=qh(n),c=new Float32Array(i*3),d=new Float32Array(i*3),m=new Float32Array(i);e.updateMatrixWorld(!0),Nn(e.matrixWorld)&&Math.abs(e.matrixWorld.determinant())>=Vh?ai.copy(e.matrixWorld).invert():ai.identity();const p=em();S0(e,ai,p);const l=new ue;let h=Ir;if(p.count===0||p.totalArea<=Xh||!Number.isFinite(p.totalArea))om(c,d,i,l,u);else{const y=p.areas,g=p.vertices,w=p.normals,v=p.count,b=p.totalArea;let S=0,T=0,x=0;for(let N=0;N<i;N++){const _=u()*b;let $=0,j=v-1;for(;$<j;){const H=$+j>>>1;y[H]<_?$=H+1:j=H}const X=u(),Z=u(),O=Math.sqrt(X),te=1-O,z=O*(1-Z),M=O*Z,ne=$*9,ce=$*3,L=N*3,k=te*g[ne]+z*g[ne+3]+M*g[ne+6],B=te*g[ne+1]+z*g[ne+4]+M*g[ne+7],re=te*g[ne+2]+z*g[ne+5]+M*g[ne+8];c[L]=k,c[L+1]=B,c[L+2]=re,d[L]=w[ce],d[L+1]=w[ce+1],d[L+2]=w[ce+2],S+=k,T+=B,x+=re}const P=1/i;l.set(S*P,T*P,x*P);let E=0;for(let N=0;N<i;N++){const _=N*3,$=c[_]-l.x,j=c[_+1]-l.y,X=c[_+2]-l.z;E+=$*$+j*j+X*X}const A=Math.sqrt(E*P);h=Number.isFinite(A)&&A>1e-4?A:Ir}const f=a&&Nn(e.matrixWorld);f?rr.copy(l).applyMatrix4(e.matrixWorld):rr.copy(l);for(let y=0;y<i;y++){const g=y*3;let w=c[g],v=c[g+1],b=c[g+2];f&&(ia.set(w,v,b).applyMatrix4(e.matrixWorld),w=ia.x,v=ia.y,b=ia.z);const S=$u(w,v,b,rr.x,rr.y,rr.z,s,o),T=zu(w*r,v*r,b*r)*.24;m[y]=Zh(S+T)}return{positions:c,normals:d,fields:m,center:l,rmsRadius:h}}function nm(e,t,n){const o=Math.min(Number.isFinite(n)?Math.max(0,Math.floor(n)):0,Math.floor(e.positions.length/3),Math.floor(t.positions.length/3),e.fields.length,t.fields.length);if(o===0)return{posA:new Float32Array(0),normA:new Float32Array(0),posB:new Float32Array(0),normB:new Float32Array(0),phase:new Float32Array(0)};const s=new Float64Array(o),r=new Float64Array(o),a=new Int32Array(o),i=new Int32Array(o),u=1/(Math.PI*2),c=e.center.x,d=e.center.z,m=t.center.x,p=t.center.z;for(let v=0;v<o;v++){const b=v*3,S=Math.atan2(e.positions[b+2]-d,e.positions[b]-c)*u,T=Math.atan2(t.positions[b+2]-p,t.positions[b]-m)*u;s[v]=4*e.fields[v]+.45*S,r[v]=4*t.fields[v]+.45*T,a[v]=v,i[v]=v}a.sort((v,b)=>s[v]-s[b]),i.sort((v,b)=>r[v]-r[b]);let l=Math.max(1,Math.round(o*Yh));if(o>1)for(;Qh(l,o)!==1;)l=(l+1)%o,l===0&&(l=1);else l=1;const h=new Float32Array(o*3),f=new Float32Array(o*3),y=new Float32Array(o*3),g=new Float32Array(o*3),w=new Float32Array(o*2);for(let v=0;v<o;v++){const b=v*l%o,S=a[v],T=i[v],x=b*3,P=S*3,E=T*3;h[x]=e.positions[P],h[x+1]=e.positions[P+1],h[x+2]=e.positions[P+2],f[x]=e.normals[P],f[x+1]=e.normals[P+1],f[x+2]=e.normals[P+2],y[x]=t.positions[E],y[x+1]=t.positions[E+1],y[x+2]=t.positions[E+2],g[x]=t.normals[E],g[x+1]=t.normals[E+1],g[x+2]=t.normals[E+2];const A=.02+.52*e.fields[S],N=Math.min(.985,Math.max(.46,Math.max(.46+.52*t.fields[T],A+.34))),_=b*2;w[_]=A,w[_+1]=N}return{posA:h,normA:f,posB:y,normB:g,phase:w}}const _o=1600,sm=1050,rm=720,xi=900,am=550,im=420,ar=Bt.length,li=.885,lm=2.6,cm=3.6,gc={x:0,y:0,smoothX:0,smoothY:0,active:!1},dm=new D("#1A1830"),um=new D("#3C3A5C"),pm=new D("#6E56CF"),hm=new D("#B8B4D8");function mm(e){let t=e>>>0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function fm(e,t){return t||e>=2?rm:e>=1?sm:_o}function gm(e,t){return t||e>=2?im:e>=1?am:xi}function vc(e,t,n){if(t.setFromObject(e),t.isEmpty())return 3;t.getSize(n);const o=n.length()*.5;return!Number.isFinite(o)||o<.1?3:Math.min(cm,Math.max(lm,o))}function vm(){const e=[0,0,.35],t=[.5,0,-.02],n=[0,0,-.35],o=[-.5,0,-.02],s=[0,.155,.12],r=[0,.125,-.14],a=[0,-.085,.11],i=[0,-.068,-.13],u=[[e,t,s],[t,r,s],[t,n,r],[n,o,r],[o,s,r],[o,e,s],[t,e,a],[i,t,a],[n,t,i],[o,n,i],[a,o,i],[e,o,a]],c=new Float32Array(u.length*9),d=new Float32Array(u.length*6),m=new ue,p=new ue,l=new ue,h=new ue,f=new ue,y=new ue,g=new ue;for(let v=0;v<u.length;v++){const b=u[v];if(m.set(b[0][0],b[0][1],b[0][2]),p.set(b[1][0],b[1][1],b[1][2]),l.set(b[2][0],b[2][1],b[2][2]),h.subVectors(p,m),f.subVectors(l,m),y.crossVectors(h,f),g.addVectors(m,p).add(l).multiplyScalar(1/3),y.dot(g)<0){const x=p.x,P=p.y,E=p.z;p.copy(l),l.set(x,P,E)}const S=v*9;c[S]=m.x,c[S+1]=m.y,c[S+2]=m.z,c[S+3]=p.x,c[S+4]=p.y,c[S+5]=p.z,c[S+6]=l.x,c[S+7]=l.y,c[S+8]=l.z;const T=v*6;d[T]=m.x+.5,d[T+1]=(m.z+.35)/.7,d[T+2]=p.x+.5,d[T+3]=(p.z+.35)/.7,d[T+4]=l.x+.5,d[T+5]=(l.z+.35)/.7}const w=new Qo;return w.setAttribute("position",new Et(c,3)),w.setAttribute("uv",new Et(d,2)),w.computeVertexNormals(),w.computeBoundingSphere(),w}const T0=`
${Uu}

attribute vec3 aPosA;
attribute vec3 aNormA;
attribute vec3 aPosB;
attribute vec3 aNormB;
attribute vec2 aPhase;
attribute vec4 aSeed;

uniform mat4 uSrcMatrix;
uniform mat3 uSrcNormalMat;
uniform mat4 uDstMatrix;
uniform mat3 uDstNormalMat;
uniform float uMorphT;
uniform float uBridgeActive;
uniform float uTime;
uniform float uTorsion;
uniform float uRadialBurst;
uniform float uCurlAmp;
uniform vec3 uPivotCenter;
uniform vec3 uFlowAxis;
uniform vec2 uPointer;
uniform float uShardScale;

vec3 safeNorm3(vec3 v, vec3 fallback) {
  float lenSq = dot(v, v);
  if (lenSq < 1e-8) return fallback;
  return v * inversesqrt(lenSq);
}

mat3 shardAxisAngle(vec3 axis, float angle) {
  vec3 a = safeNorm3(axis, vec3(0.0, 1.0, 0.0));
  float s = sin(angle);
  float c = cos(angle);
  float oc = 1.0 - c;
  return mat3(
    oc * a.x * a.x + c,       oc * a.x * a.y + a.z * s, oc * a.z * a.x - a.y * s,
    oc * a.x * a.y - a.z * s, oc * a.y * a.y + c,       oc * a.y * a.z + a.x * s,
    oc * a.z * a.x + a.y * s, oc * a.y * a.z - a.x * s, oc * a.z * a.z + c
  );
}

mat3 shardBasisFromNormal(vec3 n, float twist) {
  vec3 up = safeNorm3(n, vec3(0.0, 1.0, 0.0));
  vec3 ref = abs(up.y) > 0.92 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
  // Right-handed basis: det([right, up, fwd]) = +1 so baked normals stay strictly outward
  vec3 right = safeNorm3(cross(up, ref), vec3(1.0, 0.0, 0.0));
  vec3 fwd = safeNorm3(cross(right, up), vec3(0.0, 0.0, 1.0));
  float ct = cos(twist);
  float st = sin(twist);
  vec3 r2 = right * ct + fwd * st;
  vec3 f2 = -right * st + fwd * ct;
  return mat3(r2, up, f2);
}

struct MorphTrajectory {
  vec3 pos;
  vec3 worldNormA;
  vec3 worldNormB;
  float rawT;
  float flight;
  float ease;
  float arc;
};

MorphTrajectory evalMorphTrajectory(float morphT) {
  vec3 worldPosA = (uSrcMatrix * vec4(aPosA, 1.0)).xyz;
  vec3 worldNormA = safeNorm3(uSrcNormalMat * aNormA, vec3(0.0, 1.0, 0.0));
  vec3 worldPosB = (uDstMatrix * vec4(aPosB, 1.0)).xyz;
  vec3 worldNormB = safeNorm3(uDstNormalMat * aNormB, vec3(0.0, 1.0, 0.0));

  float phaseSpan = max(aPhase.y - aPhase.x, 0.001);
  float rawT = (morphT - aPhase.x) / phaseSpan;
  float flight = clamp(rawT, 0.0, 1.0);
  float ease = flight * flight * flight * (flight * (flight * 6.0 - 15.0) + 10.0);
  float arc = sin(ease * 3.14159265);

  vec3 basePos = mix(worldPosA, worldPosB, ease);

  vec3 safeAxis = safeNorm3(uFlowAxis, vec3(0.0, 1.0, 0.0));
  float twistAngle = uTorsion * arc * (0.65 + 0.35 * aSeed.z);
  vec3 relPivot = basePos - uPivotCenter;
  vec3 twistedPos = uPivotCenter + shardAxisAngle(safeAxis, twistAngle) * relPivot;

  vec3 radialDir = safeNorm3(twistedPos - uPivotCenter, worldNormA);
  float radialAmp = uRadialBurst * arc * (0.55 + 0.75 * aSeed.y);
  vec3 peelKick = worldNormA * (0.16 * smoothstep(0.0, 0.25, flight) * (1.0 - ease));

  vec3 curlOffset = fastCurl3D(basePos * 0.52 + vec3(uTime * 0.18), uTime) * (arc * uCurlAmp);
  vec3 pointerDrift = vec3(uPointer.x, uPointer.y, 0.0) * (arc * 0.16);

  MorphTrajectory res;
  res.pos = twistedPos + radialDir * radialAmp + peelKick + curlOffset + pointerDrift;
  res.worldNormA = worldNormA;
  res.worldNormB = worldNormB;
  res.rawT = rawT;
  res.flight = flight;
  res.ease = ease;
  res.arc = arc;
  return res;
}
`,ym=`
${T0}

varying vec2 vUv;
varying float vStreakAlpha;
varying float vStreakHeat;

void main() {
  vUv = uv;

  float life =
    smoothstep(aPhase.x - 0.02, aPhase.x + 0.05, uMorphT) *
    (1.0 - smoothstep(aPhase.y - 0.05, aPhase.y + 0.02, uMorphT)) *
    uBridgeActive;

  MorphTrajectory cur = evalMorphTrajectory(uMorphT);
  MorphTrajectory ahead = evalMorphTrajectory(min(uMorphT + 0.022, 1.0));
  MorphTrajectory trail = evalMorphTrajectory(max(uMorphT + 0.006, 0.0));

  float activeMask = life * cur.arc;
  if (activeMask <= 0.002) {
    vStreakAlpha = 0.0;
    vStreakHeat = 0.0;
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }

  vec4 mvNow = modelViewMatrix * vec4(cur.pos, 1.0);
  vec4 mv1 = modelViewMatrix * vec4(ahead.pos, 1.0);
  vec4 mv0 = modelViewMatrix * vec4(trail.pos, 1.0);

  vec2 mvVel = mv1.xy - mv0.xy;
  float velLenSq = dot(mvVel, mvVel);
  vec2 dir = velLenSq > 1e-8 ? mvVel * inversesqrt(velLenSq) : vec2(0.0, 1.0);
  vec2 perp = vec2(-dir.y, dir.x);

  float speedFactor = clamp(sqrt(velLenSq) * 9.5, 0.0, 1.0);
  float streakLen = mix(0.08, 0.34, speedFactor) * (0.45 + 0.75 * cur.arc) * (0.75 + 0.50 * aSeed.y);
  float streakWidth = 0.010 * (0.85 + 0.35 * aSeed.x);

  mvNow.xy += dir * (position.y * streakLen) + perp * (position.x * streakWidth);
  gl_Position = projectionMatrix * mvNow;

  vStreakAlpha = clamp(activeMask * (0.38 + 0.42 * speedFactor), 0.0, 1.0);
  vStreakHeat = clamp(speedFactor * 0.65 + cur.arc * 0.35, 0.0, 1.0);
}
`,bm=`
varying vec2 vUv;
varying float vStreakAlpha;
varying float vStreakHeat;

void main() {
  float across = abs(vUv.x - 0.5) * 2.0;
  float core = exp(-across * across * 14.0);

  float tailFade = smoothstep(0.0, 0.82, vUv.y);
  float headCut = smoothstep(1.0, 0.90, vUv.y);
  float along = tailFade * headCut;

  // Linear-space palette: Smoked Amethyst -> Electric Iris -> Cool Mist Pearl
  vec3 amethyst = vec3(0.156, 0.093, 0.624);
  vec3 iris = vec3(0.326, 0.242, 0.913);
  vec3 pearl = vec3(0.840, 0.822, 0.905);

  vec3 color = vUv.y < 0.62
    ? mix(amethyst, iris, vUv.y / 0.62)
    : mix(iris, pearl, (vUv.y - 0.62) / 0.38);

  color = mix(color, pearl, smoothstep(0.72, 0.96, vUv.y) * (0.45 + 0.35 * vStreakHeat));

  float alpha = clamp(core * along * vStreakAlpha, 0.0, 1.0);
  gl_FragColor = vec4(color * core * along * 1.15, alpha);
}
`,Mm=`
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,wm=`
uniform float uAlpha;
uniform float uMorphT;
uniform float uTime;

varying vec2 vUv;

void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  float r = length(p);
  float angle = atan(p.y, p.x);

  float outerFeather = 1.0 - smoothstep(0.35, 1.0, r);
  float dRing1 = (r - 0.38 - 0.04 * sin(angle * 3.0 + uTime * 0.45 + uMorphT * 6.2831853)) * 6.5;
  float dRing2 = (r - 0.56 - 0.03 * cos(angle * 5.0 - uTime * 0.32)) * 8.0;
  float dPool = r * 2.4;

  float caustic = exp(-dRing1 * dRing1) * 0.72 + exp(-dRing2 * dRing2) * 0.42;
  float softPool = exp(-dPool * dPool) * 0.38;
  float harmonic = 0.76 + 0.24 * sin(angle * 2.0 + uTime * 0.6 + uMorphT * 3.14159265);

  vec3 indigo = vec3(0.015, 0.016, 0.048);
  vec3 amethyst = vec3(0.156, 0.093, 0.624);
  vec3 iris = vec3(0.326, 0.242, 0.913);

  vec3 col = mix(indigo, amethyst, clamp(softPool + caustic * 0.6, 0.0, 1.0));
  col = mix(col, iris, clamp(caustic * harmonic * 0.55, 0.0, 1.0));

  float alpha = clamp((caustic * 0.65 + softPool * 0.55) * outerFeather * harmonic * uAlpha, 0.0, 0.22);
  gl_FragColor = vec4(col * alpha * 2.6, alpha);
}
`,Sm=`
varying vec2 vRingPos;

void main() {
  vRingPos = position.xy;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Tm=`
#define TAU 6.28318530718

uniform float uAlpha;
uniform float uMorphT;
uniform float uTime;

varying vec2 vRingPos;

void main() {
  float r = length(vRingPos);
  float radial = clamp((r - 0.985) / 0.015, 0.0, 1.0);
  float band = sin(radial * 3.14159265);
  band = band * band;

  float theta = atan(vRingPos.y, vRingPos.x) + 3.14159265;
  // 6 precision-broken architectural meridian segments
  float segPhase = fract(theta / (TAU / 6.0));
  float segmentMask = smoothstep(0.06, 0.11, segPhase) * (1.0 - smoothstep(0.76, 0.81, segPhase));

  // Fine vernier graduation ticks along active segments
  float tickWave = abs(sin(theta * 36.0));
  float tickHighlight = 0.68 + 0.32 * smoothstep(0.84, 0.98, tickWave);

  float sweep = 0.58 + 0.42 * sin(theta * 2.0 - uTime * 0.85 + uMorphT * TAU);

  vec3 amethyst = vec3(0.156, 0.093, 0.624);
  vec3 iris = vec3(0.326, 0.242, 0.913);
  vec3 pearl = vec3(0.840, 0.822, 0.905);

  vec3 col = mix(amethyst, iris, sweep);
  col = mix(col, pearl, clamp(tickHighlight - 0.55, 0.0, 0.65));

  float alpha = clamp(band * segmentMask * tickHighlight * sweep * uAlpha, 0.0, 0.26);
  gl_FragColor = vec4(col * alpha * 2.4, alpha);
}
`;function xm(e,t){const n=e.aPosA.array,o=e.aNormA.array,s=e.aPosB.array,r=e.aNormB.array,a=e.aPhase.array,i=e.aSeed.array;for(let u=0;u<_o;u++){const c=t()*2-1,d=t()*Math.PI*2,m=Math.sqrt(Math.max(0,1-c*c)),p=m*Math.cos(d),l=c,h=m*Math.sin(d),f=u*3;n[f]=p,n[f+1]=l,n[f+2]=h,o[f]=p,o[f+1]=l,o[f+2]=h,s[f]=p,s[f+1]=l,s[f+2]=h,r[f]=p,r[f+1]=l,r[f+2]=h;const y=u*2,g=.02+t()*.45;a[y]=g,a[y+1]=Math.min(.985,g+.36+t()*.14);const w=u*4;i[w]=t(),i[w+1]=t(),i[w+2]=t(),i[w+3]=t()}e.aPosA.needsUpdate=!0,e.aNormA.needsUpdate=!0,e.aPosB.needsUpdate=!0,e.aNormB.needsUpdate=!0,e.aPhase.needsUpdate=!0,e.aSeed.needsUpdate=!0}function Cm(e){const t=new ft;t.name="TransitionBridgeAssembly",t.visible=!0;const n={uSrcMatrix:{value:new En},uSrcNormalMat:{value:new ji},uDstMatrix:{value:new En},uDstNormalMat:{value:new ji},uMorphT:{value:0},uBridgeActive:{value:0},uTime:{value:0},uTorsion:{value:0},uRadialBurst:{value:0},uCurlAmp:{value:.45},uPivotCenter:{value:new ue},uFlowAxis:{value:new ue(0,1,0)},uPointer:{value:new R(0,0)},uShardScale:{value:1}},o=new De({color:16777215,metalness:.86,roughness:.22,envMapIntensity:1.85,normalMap:e.brushedNormal,normalScale:new R(.18,.18),roughnessMap:e.brushedRoughness,transparent:!1,depthWrite:!0,dithering:!0});o.customProgramCacheKey=()=>"morph-pbr-shards-v1",o.onBeforeCompile=L=>{L.uniforms.uSrcMatrix=n.uSrcMatrix,L.uniforms.uSrcNormalMat=n.uSrcNormalMat,L.uniforms.uDstMatrix=n.uDstMatrix,L.uniforms.uDstNormalMat=n.uDstNormalMat,L.uniforms.uMorphT=n.uMorphT,L.uniforms.uBridgeActive=n.uBridgeActive,L.uniforms.uTime=n.uTime,L.uniforms.uTorsion=n.uTorsion,L.uniforms.uRadialBurst=n.uRadialBurst,L.uniforms.uCurlAmp=n.uCurlAmp,L.uniforms.uPivotCenter=n.uPivotCenter,L.uniforms.uFlowAxis=n.uFlowAxis,L.uniforms.uPointer=n.uPointer,L.uniforms.uShardScale=n.uShardScale,L.vertexShader=L.vertexShader.replace("#include <common>",`
#include <common>
${T0}
varying float vShardHeat;
varying float vShardEdge;
varying float vShardSeed;
`).replace("#include <beginnormal_vertex>",`
#include <beginnormal_vertex>
MorphTrajectory shardTraj = evalMorphTrajectory(uMorphT);
float shardLife =
  smoothstep(aPhase.x - 0.04, aPhase.x + 0.03, uMorphT) *
  (1.0 - smoothstep(aPhase.y - 0.03, aPhase.y + 0.04, uMorphT)) *
  uBridgeActive;

vec3 shardBlendNorm = safeNorm3(
  mix(shardTraj.worldNormA, shardTraj.worldNormB, shardTraj.ease),
  vec3(0.0, 1.0, 0.0)
);
mat3 shardAlign = shardBasisFromNormal(shardBlendNorm, aSeed.w * 6.2831853);
vec3 tumbleAxis = vec3(
  sin(aSeed.x * 19.31 + aSeed.z * 7.1),
  cos(aSeed.y * 13.73 - aSeed.w * 5.3),
  sin(aSeed.z * 23.17 + aSeed.x * 3.7)
);
float tumbleAngle = shardTraj.arc * (aSeed.y * 2.0 - 1.0) * 5.4;
mat3 shardRot = shardAxisAngle(tumbleAxis, tumbleAngle) * shardAlign;
objectNormal = shardRot * objectNormal;
`).replace("#include <begin_vertex>",`
#include <begin_vertex>
float shardSize = mix(0.048, 0.098, aSeed.x) * uShardScale * shardLife;
vec3 shardScaleVec = vec3(
  shardSize * (1.0 + 0.28 * shardTraj.arc),
  shardSize,
  shardSize * (1.0 + 0.16 * shardTraj.arc)
);
transformed = shardTraj.pos + shardRot * (transformed * shardScaleVec);

float dPeel = shardTraj.rawT * 6.0;
float dWeld = (shardTraj.rawT - 1.0) * 6.0;
vShardHeat = clamp(exp(-dPeel * dPeel) + exp(-dWeld * dWeld) + shardTraj.arc * 0.22, 0.0, 1.0) * shardLife;
vShardEdge = clamp(length(position.xz * vec2(1.9, 2.7)), 0.0, 1.0);
vShardSeed = aSeed.x;
`).replace("#include <project_vertex>",`
#include <project_vertex>
if (shardLife <= 0.001) {
  gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}
`),L.fragmentShader=L.fragmentShader.replace("#include <common>",`
#include <common>
varying float vShardHeat;
varying float vShardEdge;
varying float vShardSeed;
`).replace("#include <emissivemap_fragment>",`
#include <emissivemap_fragment>
float rimMask = smoothstep(0.42, 0.96, vShardEdge);
vec3 irisGlow = vec3(0.326, 0.242, 0.913);
vec3 pearlGlow = vec3(0.840, 0.822, 0.905);
vec3 edgeColor = mix(irisGlow, pearlGlow, smoothstep(0.35, 0.95, vShardHeat));
totalEmissiveRadiance += edgeColor * (rimMask * vShardHeat * 1.75 * (0.85 + 0.30 * vShardSeed));
`)};const s=new Dt({uniforms:{...n},vertexShader:ym,fragmentShader:bm,transparent:!0,depthWrite:!1,blending:Ao,side:ln});Object.assign(s.uniforms,n);const r=vm(),a=r.getAttribute("position"),i=r.getAttribute("normal"),u=r.getAttribute("uv"),c=new bo(1,1),d=c.getAttribute("position"),m=c.getAttribute("normal"),p=c.getAttribute("uv"),l=c.getIndex(),h=new En().identity(),f=[];for(let L=0;L<ar;L++){const k=mm(1380014678+L*2654435761),B=new Zo(new Float32Array(_o*3),3),re=new Zo(new Float32Array(_o*3),3),H=new Zo(new Float32Array(_o*3),3),q=new Zo(new Float32Array(_o*3),3),se=new Zo(new Float32Array(_o*2),2),me=new Zo(new Float32Array(_o*4),4),ve=new Qo;ve.setAttribute("position",a),ve.setAttribute("normal",i),ve.setAttribute("uv",u),ve.setAttribute("aPosA",B),ve.setAttribute("aNormA",re),ve.setAttribute("aPosB",H),ve.setAttribute("aNormB",q),ve.setAttribute("aPhase",se),ve.setAttribute("aSeed",me),ve.boundingSphere=new Xi(new ue,100);const Q=new Qo;Q.setAttribute("position",d),Q.setAttribute("normal",m),Q.setAttribute("uv",p),l&&Q.setIndex(l),Q.setAttribute("aPosA",B),Q.setAttribute("aNormA",re),Q.setAttribute("aPosB",H),Q.setAttribute("aNormB",q),Q.setAttribute("aPhase",se),Q.setAttribute("aSeed",me),Q.boundingSphere=new Xi(new ue,100);const W=new kt(ve,o,_o);W.name=`TransitionBridgeShards_${L}`,W.frustumCulled=!1,W.castShadow=!1,W.receiveShadow=!1,W.visible=!0;const he=new kt(Q,s,xi);he.name=`TransitionBridgeStreaks_${L}`,he.frustumCulled=!1,he.castShadow=!1,he.receiveShadow=!1,he.visible=!0;for(let ye=0;ye<_o;ye++){W.setMatrixAt(ye,h);const C=k();C<.5?W.setColorAt(ye,dm):C<.75?W.setColorAt(ye,um):C<.9?W.setColorAt(ye,pm):W.setColorAt(ye,hm)}W.instanceMatrix.needsUpdate=!0,W.instanceColor&&(W.instanceColor.needsUpdate=!0);for(let ye=0;ye<xi;ye++)he.setMatrixAt(ye,h);he.instanceMatrix.needsUpdate=!0;const Se={shardMesh:W,streakMesh:he,shardGeo:ve,streakGeo:Q,aPosA:B,aNormA:re,aPosB:H,aNormB:q,aPhase:se,aSeed:me,srcCenterLocal:new ue,dstCenterLocal:new ue,srcSpan:3,dstSpan:3,captured:!1};xm(Se,k),f.push(Se),t.add(W),t.add(he)}const y=new bo(14,14),g=new Dt({uniforms:{uAlpha:{value:0},uMorphT:{value:0},uTime:{value:0}},vertexShader:Mm,fragmentShader:wm,transparent:!0,depthWrite:!1,blending:Ao,side:ln}),w=new oe(y,g);w.name="TransitionBridgePedestalCaustic",w.rotation.x=-Math.PI*.5,w.frustumCulled=!1,w.visible=!0,t.add(w);const v=new kc(.985,1,72),b=new Dt({uniforms:{uAlpha:{value:0},uMorphT:{value:0},uTime:{value:0}},vertexShader:Sm,fragmentShader:Tm,transparent:!0,depthWrite:!1,blending:Ao,side:ln}),S=new oe(v,b);S.name="TransitionBridgeVernierArc",S.frustumCulled=!1,S.visible=!0,t.add(S);const T=new nd,x=new ue,P=new ue,E=new ue,A=new ue,N=new ue,_=new ue(0,0,1),$=new $s,j=new $s,X=[];let Z=[],O=0;function te(L){O=Number.isFinite(L)?Math.max(0,Math.floor(L)):0}function z(){for(let L=0;L<ar;L++)f[L].shardMesh.visible=!1,f[L].streakMesh.visible=!1;w.visible=!1,S.visible=!1}function M(L,k){if(Z=L,L.length!==0){X.length=L.length;for(let B=0;B<L.length;B++)X[B]=L[B].group.visible;for(let B=0;B<ar;B++){const re=Bt[B],H=f[B],q=L[re.srcIndex],se=L[re.dstIndex];if(!q||!se){H.captured=!1;continue}q.group.visible=!0,q.update(re.srcP,0,gc,k),q.group.updateMatrixWorld(!0);const me=vc(q.group,T,x),ve=fc(q.group,_o,2e3+B*2,re.modeA,me,.95,!0);se.group.visible=!0,se.update(re.dstP,0,gc,k),se.group.updateMatrixWorld(!0);const Q=vc(se.group,T,x),W=fc(se.group,_o,2e3+B*2+1,re.modeB,Q,.95,!0),he=nm(ve,W,_o);H.aPosA.array.set(he.posA),H.aNormA.array.set(he.normA),H.aPosB.array.set(he.posB),H.aNormB.array.set(he.normB),H.aPhase.array.set(he.phase),H.aPosA.needsUpdate=!0,H.aNormA.needsUpdate=!0,H.aPosB.needsUpdate=!0,H.aNormB.needsUpdate=!0,H.aPhase.needsUpdate=!0,H.srcCenterLocal.copy(ve.center),H.dstCenterLocal.copy(W.center),H.srcSpan=me,H.dstSpan=Q,H.captured=!0}for(let B=0;B<L.length;B++)L[B].group.visible=X[B]}}function ne(L,k,B,re){const H=gt(Number.isFinite(L)?L:0),q=zi(H);if(!q){z(),t.visible=!1;return}const{bridge:se,localT:me}=q,ve=se.id,Q=f[ve],W=Z[se.srcIndex],he=Z[se.dstIndex];if(!Q||!W||!he){z(),t.visible=!1;return}const Se=wt(0,.08,me)*(1-wt(.92,1,me));if(Se<=.002){z(),t.visible=!1;return}t.visible=!0;const ye=fm(O,re),C=gm(O,re);for(let Be=0;Be<ar;Be++){const Ze=Be===ve;f[Be].shardMesh.visible=Ze,f[Be].streakMesh.visible=Ze}Q.shardMesh.count=ye,Q.streakMesh.count=C;const ze=W.group.matrixWorld,We=he.group.matrixWorld;n.uSrcMatrix.value.copy(ze),n.uSrcNormalMat.value.getNormalMatrix(ze),n.uDstMatrix.value.copy(We),n.uDstNormalMat.value.getNormalMatrix(We),P.copy(Q.srcCenterLocal).applyMatrix4(ze),E.copy(Q.dstCenterLocal).applyMatrix4(We),n.uPivotCenter.value.addVectors(P,E).multiplyScalar(.5),A.lerpVectors(P,E,me),N.set(se.flowAxis[0],se.flowAxis[1],se.flowAxis[2]),N.lengthSq()>1e-6?N.normalize():N.set(0,1,0),n.uFlowAxis.value.copy(N),n.uMorphT.value=me,n.uBridgeActive.value=Se,n.uTime.value=k,n.uTorsion.value=se.torsion,n.uRadialBurst.value=se.radialBurst,n.uCurlAmp.value=re?.36:.46,n.uPointer.value.set(B.smoothX,B.smoothY),n.uShardScale.value=re?1.18:1;const pt=H<=li;if(w.visible=pt,pt){const Be=1-wt(li-.045,li,H);w.position.set(A.x,A.y-2.3,A.z),g.uniforms.uAlpha.value=Math.min(.22,Se*Be*.22),g.uniforms.uMorphT.value=me,g.uniforms.uTime.value=k}S.visible=!0;const Pe=.5*(Q.srcSpan+Q.dstSpan),et=Math.max(1.35,Math.min(3.15,Pe*(.68+.1*Math.sin(me*Math.PI))));S.position.copy(A),S.scale.setScalar(et),$.setFromUnitVectors(_,N),j.setFromAxisAngle(_,k*.12+me*Math.PI*.5),S.quaternion.multiplyQuaternions($,j),b.uniforms.uAlpha.value=Math.min(.26,Se*.26),b.uniforms.uMorphT.value=me,b.uniforms.uTime.value=k}function ce(){for(let L=0;L<ar;L++){const k=f[L];k.shardGeo.dispose(),k.streakGeo.dispose(),k.shardMesh.dispose(),k.streakMesh.dispose()}r.dispose(),c.dispose(),o.dispose(),s.dispose(),y.dispose(),g.dispose(),v.dispose(),b.dispose()}return{group:t,captureKeyframes:M,update:ne,setQualityTier:te,dispose:ce}}const Am=`
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Pm=`
  uniform sampler2D tDiffuse;
  uniform float uEnergy;
  uniform float uVelocity;
  uniform float uTime;
  uniform float uAspect;

  varying vec2 vUv;

  void main() {
    vec2 dir = vUv - 0.5;
    float r2 = dot(dir, dir);
    float safeDist = sqrt(max(r2, 1e-6));

    // Couple chromatic aberration and barrel warp to scroll velocity so pausing
    // mid-morph renders a razor-sharp frozen sculpture.
    float velFactor = clamp(uVelocity * 14.0, 0.0, 1.0);
    float dynamicEnergy = uEnergy * (0.14 + 0.86 * velFactor);

    // Subtle optical barrel warp driven by velocity-coupled energy
    vec2 warpedUv = clamp(vUv - dir * r2 * (dynamicEnergy * 0.036), 0.001, 0.999);

    // Anamorphic horizontal RGB chromatic aberration bias
    vec2 offset = vec2(dir.x * 1.35, dir.y * 0.45) * dynamicEnergy * 0.0036;
    vec4 baseSample = texture2D(tDiffuse, warpedUv);
    float r = texture2D(tDiffuse, clamp(warpedUv + offset, 0.001, 0.999)).r;
    float b = texture2D(tDiffuse, clamp(warpedUv - offset, 0.001, 0.999)).b;
    vec3 col = vec3(r, baseSample.g, b);

    // Clean dark obsidian-indigo radial vignette (zero-guarded length)
    float safeAspect = max(uAspect, 0.001);
    vec2 aspectDir = dir * vec2(safeAspect, 1.0);
    float aspectDist = sqrt(max(dot(aspectDir, aspectDir), 1e-6));

    float baseVignette = smoothstep(0.46, 1.12, aspectDist) * 0.16;
    float dynamicVignette = smoothstep(0.28, 0.92, aspectDist) * dynamicEnergy * 0.34;
    col *= mix(vec3(1.0), vec3(0.76, 0.74, 0.90), clamp(baseVignette + dynamicVignette, 0.0, 0.65));

    // Subtle smoked-violet center sheen during active scroll transitions
    float sheenBreath = 0.94 + 0.06 * sin(uTime * 1.4);
    col += vec3(0.022, 0.014, 0.048) * dynamicEnergy * sheenBreath * (1.0 - smoothstep(0.0, 0.65, safeDist));

    // Preserve linear RGBA for downstream OutputPass
    gl_FragColor = vec4(col, baseSample.a);
  }
`;function Em(){const e=new Dt({name:"TransitionPostPass",uniforms:{tDiffuse:{value:null},uEnergy:{value:0},uVelocity:{value:0},uTime:{value:0},uAspect:{value:1}},vertexShader:Am,fragmentShader:Pm,depthTest:!1,depthWrite:!1}),t=new h0(e);return t.enabled=!1,t}const Es=[{progress:0,color:new D("#07070D"),fogDensity:.05},{progress:.23,color:new D("#0B0D1D"),fogDensity:.052},{progress:.37,color:new D("#0D0F23"),fogDensity:.056},{progress:.5,color:new D("#121026"),fogDensity:.06},{progress:.62,color:new D("#0D0D20"),fogDensity:.058},{progress:.755,color:new D("#0D0D20"),fogDensity:.058},{progress:.76,color:new D("#0C0C1A"),fogDensity:.048},{progress:.89,color:new D("#0C0C1A"),fogDensity:.044},{progress:1,color:new D("#090914"),fogDensity:.024}],ir=[{progress:0,color:new D("#6E56CF")},{progress:.23,color:new D("#746BE0")},{progress:.37,color:new D("#7D78EA")},{progress:.5,color:new D("#7E68DE")},{progress:.62,color:new D("#8874F2")},{progress:.755,color:new D("#8874F2")},{progress:.76,color:new D("#7C67E3")},{progress:.89,color:new D("#7A63DF")},{progress:1,color:new D("#7662DA")}],ws=new D,yc=new D;function bc(e){const t=e<0?0:e>1?1:e;return t*t*(3-2*t)}function km(e=256,t=256){const n=document.createElement("canvas");n.width=e,n.height=t;const o=n.getContext("2d");if(o){const r=o.createImageData(e,t),a=r.data;for(let i=0;i<t;i++){const c=(i+.5)/t*2-1,d=Math.abs(c),m=i===0||i===t-1,p=Math.exp(-(c*c)/.52),l=bc((1-d)/.18),h=m?0:p*l;for(let f=0;f<e;f++){const y=(i*e+f)*4,g=f===0||f===e-1;let w=0;if(!g&&h>0){const S=(f+.5)/e*2-1,T=Math.abs(S),x=Math.exp(-(S*S)/.24),P=bc((1-T)/.2);w=x*P*h}const v=Math.max(0,Math.min(255,Math.round(w*255)));a[y]=v,a[y+1]=v,a[y+2]=v,a[y+3]=255}}o.putImageData(r,0,0)}const s=new zs(n);return s.name="StudioFeatheredSoftbox",s.colorSpace=ds,s.wrapS=Hs,s.wrapT=Hs,s.minFilter=Fr,s.magFilter=Fr,s.generateMipmaps=!1,s.needsUpdate=!0,s}function Im(e,t,n,o,s,r){const a=new Gn({color:new D(s).multiplyScalar(r),map:t,side:ln,toneMapped:!1}),i=new oe(e,a);return i.scale.set(n,o,1),i}function Rm(e,t,n){const o=new Gn({color:197382,side:ln,toneMapped:!1}),s=new oe(e,o);return s.scale.set(t,n,1),s}function _m(e){const t=new _c;t.background=new D("#07070D");const n=km(256,256),o=[],s=[],r=new zt(24,16,24),a=new Gn({color:460557,side:rd}),i=new oe(r,a);t.add(i),o.push(r),s.push(a);const u=new zt(.45,14,18),c=new Gn({color:592147});o.push(u),s.push(c);const d=new oe(u,c);d.position.set(-11.2,0,0),t.add(d);const m=new oe(u,c);m.position.set(11.2,0,0),t.add(m);const p=new bo(1,1);o.push(p);const l=(O,te,z,M)=>{const ne=Im(p,n,O,te,z,M);return t.add(ne),s.push(ne.material),ne},h=(O,te)=>{const z=Rm(p,O,te);return t.add(z),s.push(z.material),z},f=l(14,.75,"#ECEAF4",4.4);f.position.set(0,6.2,-7.8),f.lookAt(0,0,0);const y=l(12.5,2.4,"#ECEAF4",2.4);y.position.set(0,7.2,-.6),y.rotation.x=Math.PI/2;const g=l(3,10.5,"#6E56CF",2.75);g.position.set(-9.4,1,-2),g.rotation.y=Math.PI/2.2;const w=l(2.8,11,"#C4B5FD",3.5);w.position.set(9.4,1.6,-2.6),w.rotation.y=-Math.PI/2.3;const v=l(3.6,10.5,"#463F7A",1.8);v.position.set(-8.9,1.1,3.6),v.lookAt(0,.3,0);const b=l(3.6,10.5,"#524B8A",1.95);b.position.set(8.9,1.2,3.6),b.lookAt(0,.3,0);const S=42*Math.PI/180,T=7.4,x=Math.sin(S)*T,P=Math.cos(S)*T,E=h(5.5,11);E.position.set(-x,.2,P),E.lookAt(0,.2,0);const A=h(5.5,11);A.position.set(x,.2,P),A.lookAt(0,.2,0);const N=l(3.6,7.2,"#9D9AB5",1.55);N.position.set(1.6,2.8,9.6),N.lookAt(0,0,0);const _=l(3.8,5.8,"#9A96C4",1.75);_.position.set(-1.9,3.2,9.4),_.lookAt(0,0,0);const $=l(7.6,3,"#6E56CF",1.9);$.position.set(2.2,-5.8,6.4),$.lookAt(0,0,0);const j=l(16,16,"#18142C",1);j.position.set(0,-6.8,0),j.rotation.x=-Math.PI/2;const X=new ad(e),Z=X.fromScene(t,.035);for(const O of o)O.dispose();for(const O of s)O.dispose();return X.dispose(),{pmremTarget:Z,envMap:Z.texture,softboxTexture:n}}function Fm(e,t){const n=Math.max(0,Math.min(1,e));for(let s=0;s<Es.length-1;s++){const r=Es[s],a=Es[s+1];if(n<=a.progress){const i=a.progress-r.progress||1,u=Math.max(0,Math.min(1,(n-r.progress)/i)),c=u*u*(3-2*u);return t.lerpColors(r.color,a.color,c),r.fogDensity+(a.fogDensity-r.fogDensity)*c}}const o=Es[Es.length-1];return t.copy(o.color),o.fogDensity}function Dm(e,t){const n=Math.max(0,Math.min(1,e));for(let o=0;o<ir.length-1;o++){const s=ir[o],r=ir[o+1];if(n<=r.progress){const a=r.progress-s.progress||1,i=Math.max(0,Math.min(1,(n-s.progress)/a)),u=i*i*(3-2*i);t.lerpColors(s.color,r.color,u);return}}t.copy(ir[ir.length-1].color)}function Lm(e,t){const{pmremTarget:n,envMap:o,softboxTexture:s}=_m(e);t.environment=o,t.environmentIntensity=1.25;const r=new D("#07070D"),a=new Yi(460557,Es[0].fogDensity);t.background=r,t.fog=a;const i=new qi(14208767,2.4);i.position.set(5,6,-4),i.castShadow=!1,t.add(i);const u=new qi(7231183,2.25);u.position.set(-6,2.5,-3.5),u.castShadow=!1,t.add(u);const c=new sd(12891645,1.5,14,1.8);c.position.set(1.6,1.1,4.4),t.add(c);let d=Number.NaN,m=Number.NaN;const p=(v,b)=>{const S=Number.isFinite(v)?v:0,T=Number.isFinite(b)?b:0;Math.abs(S-d)<1e-4&&Math.abs(T-m)<1e-4||(d=S,m=T,c.position.set(S*3.5+1.6,T*2.2+1.1,4.4))};let l=Number.NaN,h=Number.NaN,f=-1,y=null;return{envMap:o,keyRim:i,counterRim:u,cursorLight:c,updatePointer:p,updateAtmosphere:(v,b,S=0)=>{const T=Number.isFinite(b)?Math.max(0,Math.min(1,b)):0,x=Number.isFinite(S)?S:0;if(v===y&&Math.abs(T-l)<1e-4&&Math.abs(x-h)<.001)return;v!==y&&(f=-1,y=v),l=T,h=x;const P=Fm(T,ws),E=wi(T),A=zi(T),N=A?A.localT:0,_=P+E*.012,$=ws.getHex();v.background instanceof D?$!==f&&v.background.copy(ws):(r.copy(ws),v.background=r),v.fog instanceof Yi?($!==f&&v.fog.color.copy(ws),v.fog.density=_):(a.color.copy(ws),a.density=_,v.fog=a),i.intensity=2.4+E*1.2,u.intensity=2.25+E*1.15,v.environmentIntensity=1.25+E*.33,c.intensity=1.5+E*.8,Dm(T,yc),u.color.copy(yc);const j=T*Math.PI*1.4,X=Math.sin(N*Math.PI*2)*E*1.15,Z=Math.sin(x*.65)*.08,O=5*Math.cos(j*.25)+1.8*Math.sin(j*.5),te=6-Math.sin(j)*.85+Z,z=-4+Math.sin(j*.35)*1.1,M=Math.cos(X),ne=Math.sin(X);i.position.set(O*M-z*ne,te,O*ne+z*M);const ce=-6*Math.cos(j*.22)-1.2*Math.sin(j*.45),L=2.5+Math.cos(j*.7)*.75-Z,k=-3.5-Math.cos(j*.3)*.9,B=Math.cos(-X),re=Math.sin(-X);u.position.set(ce*B-k*re,L,ce*re+k*B),f=$},dispose:()=>{t.environment===o&&(t.environment=null);const v=[i,u,c];for(const b of v)t.remove(b),b.dispose();s.dispose(),n.dispose()}}}const no=640,Ro=960,x0=768,Nm=1152,le={backdropTop:"#0B0B17",backdropMid:"#131126",backdropBottom:"#090A14",coolMistPearl:"#ECEAF4",silverLavender:"#9D9AB5",smokedAmethyst:"#6E56CF",electricIris:"#9B87F5",softVioletGlow:"#C4B5FD",frameStroke:"rgba(196, 181, 253, 0.38)",hairlineSoft:"rgba(196, 181, 253, 0.26)",gridLine:"rgba(157, 154, 181, 0.22)"},Bm='"Playfair Display", "Cormorant Garamond", Georgia, "Times New Roman", serif',Pt='"JetBrains Mono", "SF Mono", "Fira Code", ui-monospace, Menlo, monospace',Om='"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif',F={x:48,y:216,w:544,h:522};function Gm(e,t){const n=e.createLinearGradient(0,0,0,Ro);n.addColorStop(0,le.backdropTop),n.addColorStop(.48,le.backdropMid),n.addColorStop(1,le.backdropBottom),e.fillStyle=n,e.fillRect(0,0,no,Ro);const o=e.createRadialGradient(no*.5,Ro*.46,24,no*.5,Ro*.46,360);o.addColorStop(0,"rgba(110, 86, 207, 0.15)"),o.addColorStop(.55,"rgba(24, 20, 44, 0.08)"),o.addColorStop(1,"rgba(7, 7, 13, 0)"),e.fillStyle=o,e.fillRect(0,0,no,Ro);const s=e.createRadialGradient(no*.5,Ro*.5,no*.28,no*.5,Ro*.5,Ro*.64);s.addColorStop(0,"rgba(7, 7, 13, 0)"),s.addColorStop(1,"rgba(7, 7, 13, 0.52)"),e.fillStyle=s,e.fillRect(0,0,no,Ro);const r=24,a=no-r*2,i=Ro-r*2;e.strokeStyle=le.frameStroke,e.lineWidth=1,e.strokeRect(r+.5,r+.5,a-1,i-1);const u=12,c=[[r,r,1,1],[no-r,r,-1,1],[r,Ro-r,1,-1],[no-r,Ro-r,-1,-1]];e.strokeStyle="rgba(196, 181, 253, 0.78)",e.lineWidth=1.25;for(const[l,h,f,y]of c)e.beginPath(),e.moveTo(l,h+y*u),e.lineTo(l,h),e.lineTo(l+f*u,h),e.stroke(),e.beginPath(),e.moveTo(l-f*6,h),e.lineTo(l-f*2,h),e.moveTo(l,h-y*6),e.lineTo(l,h-y*2),e.stroke();e.save(),e.font=`600 18px ${Pt}`,e.fillStyle=le.softVioletGlow,e.textBaseline="middle",e.textAlign="left",e.fillText(t.index,48,68),e.strokeStyle="rgba(155, 135, 245, 0.55)",e.lineWidth=1,e.beginPath(),e.moveTo(84,68),e.lineTo(132,68),e.stroke(),e.font=`500 11px ${Pt}`,e.fillStyle=le.silverLavender,e.textAlign="right",e.fillText(`PLATE // ${t.index}`,no-48,68),e.font=`700 36px ${Bm}`,e.fillStyle=le.coolMistPearl,e.textAlign="left",e.textBaseline="alphabetic",e.fillText(t.title,48,128),e.font=`500 13px ${Pt}`,e.fillStyle=le.silverLavender,e.fillText(t.subtitle,49,162),e.strokeStyle=le.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(48,192.5),e.lineTo(no-48,192.5),e.stroke(),e.strokeStyle=le.electricIris,e.lineWidth=2,e.beginPath(),e.moveTo(48,192.5),e.lineTo(96,192.5),e.stroke(),e.fillStyle="rgba(7, 7, 13, 0.48)",e.fillRect(F.x,F.y,F.w,F.h),e.strokeStyle="rgba(157, 154, 181, 0.26)",e.lineWidth=1,e.strokeRect(F.x+.5,F.y+.5,F.w-1,F.h-1);const d=7;e.strokeStyle="rgba(196, 181, 253, 0.45)";const m=[[F.x,F.y,1,1],[F.x+F.w,F.y,-1,1],[F.x,F.y+F.h,1,-1],[F.x+F.w,F.y+F.h,-1,-1]];for(const[l,h,f,y]of m)e.beginPath(),e.moveTo(l,h+y*d),e.lineTo(l,h),e.lineTo(l+f*d,h),e.stroke();e.strokeStyle=le.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(48,762.5),e.lineTo(no-48,762.5),e.stroke(),e.font=`500 11px ${Pt}`,e.fillStyle="rgba(157, 154, 181, 0.82)",e.textAlign="left",e.fillText("SYSTEM SPECIFICATION",48,796),e.fillText("ARCHITECTURE",332,796),e.font=`500 13px ${Pt}`,e.fillStyle=le.coolMistPearl,e.fillText(t.metaLeft,48,822),e.fillText(t.metaRight,332,822);const p=890;e.strokeStyle="rgba(157, 154, 181, 0.34)",e.lineWidth=1,e.beginPath(),e.moveTo(48,p),e.lineTo(220,p),e.stroke();for(let l=0;l<=8;l++){const h=48+l*21.5,f=l%4===0?6:3;e.beginPath(),e.moveTo(h,p-f),e.lineTo(h,p+1),e.stroke()}e.font=`500 10px ${Pt}`,e.fillStyle="rgba(157, 154, 181, 0.75)",e.textAlign="right",e.fillText(t.id.toUpperCase(),no-48,p+3),e.restore()}function Um(e,t,n,o,s,r){const a=Math.min(r,o/2,s/2);e.beginPath(),e.moveTo(t+a,n),e.lineTo(t+o-a,n),e.quadraticCurveTo(t+o,n,t+o,n+a),e.lineTo(t+o,n+s-a),e.quadraticCurveTo(t+o,n+s,t+o-a,n+s),e.lineTo(t+a,n+s),e.quadraticCurveTo(t,n+s,t,n+s-a),e.lineTo(t,n+a),e.quadraticCurveTo(t,n,t+a,n),e.closePath()}function zm(e){e.save(),e.beginPath(),e.rect(F.x+1,F.y+1,F.w-2,F.h-2),e.clip(),e.strokeStyle=le.gridLine,e.lineWidth=1;for(let m=F.x+48;m<F.x+F.w;m+=48)e.beginPath(),e.moveTo(m+.5,F.y),e.lineTo(m+.5,F.y+F.h),e.stroke();e.font=`500 11px ${Pt}`,e.fillStyle=le.silverLavender,e.fillText("VOLUMETRIC B-SCAN STACK // Z = 01..14",F.x+22,F.y+28);const t=14,n=F.x+40,o=F.w-92,s=96;for(let m=0;m<t;m++){const p=m/(t-1),l=(1-p)*24,h=F.y+108+p*168,f=[],y=[];for(let g=0;g<=s;g++){const w=g/s,v=n+l+w*o,b=(w-.41)/.085,S=(w-.62)/.075,T=(w-.27)/.06,x=34*Math.exp(-(b*b)),P=22*Math.exp(-(S*S)),E=12*Math.exp(-(T*T)),A=.35+.65*Math.sin(Math.PI*(.15+.72*p)),N=Math.sin(w*28+m*.9)*1.6,_=h-(x+P+E)*A+N,$=(w-.5)/.14,j=20*Math.exp(-($*$)),X=h-34+j*(.5+.5*p)+Math.cos(w*18+m)*1.1;f.push([v,_]),y.push([v,X])}e.beginPath(),e.moveTo(f[0][0],f[0][1]);for(let g=1;g<f.length;g++)e.lineTo(f[g][0],f[g][1]);if(e.lineTo(f[f.length-1][0],h+26),e.lineTo(f[0][0],h+26),e.closePath(),e.fillStyle="rgba(11, 11, 23, 0.9)",e.fill(),m%2===0||m===t-1){e.beginPath(),e.moveTo(y[0][0],y[0][1]);for(let g=1;g<y.length;g++)e.lineTo(y[g][0],y[g][1]);e.strokeStyle=m===t-1?"rgba(157, 154, 181, 0.66)":"rgba(157, 154, 181, 0.28)",e.lineWidth=1,e.stroke()}e.beginPath(),e.moveTo(f[0][0],f[0][1]);for(let g=1;g<f.length;g++)e.lineTo(f[g][0],f[g][1]);m===t-1?(e.strokeStyle=le.coolMistPearl,e.lineWidth=2.1):m>=t-5?(e.strokeStyle=le.electricIris,e.lineWidth=1.4):(e.strokeStyle=le.smokedAmethyst,e.lineWidth=1.1),e.stroke()}const r=F.y+306;e.strokeStyle=le.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(F.x+20,r),e.lineTo(F.x+F.w-20,r),e.stroke(),e.font=`500 11px ${Pt}`,e.fillStyle=le.silverLavender,e.fillText("RPE DRUSEN ELEVATION CONTOUR MAP",F.x+22,r+24),e.textAlign="right",e.fillStyle=le.softVioletGlow,e.fillText("PEAK +142 µM",F.x+F.w-22,r+24),e.textAlign="left";const a=F.x+36,i=r+38,u=F.w-72,c=152;e.fillStyle="rgba(14, 15, 31, 0.72)",e.fillRect(a,i,u,c),e.strokeStyle="rgba(155, 135, 245, 0.36)",e.strokeRect(a+.5,i+.5,u-1,c-1),e.strokeStyle="rgba(157, 154, 181, 0.26)",e.beginPath(),e.moveTo(a+u*.5,i),e.lineTo(a+u*.5,i+c),e.moveTo(a,i+c*.5),e.lineTo(a+u,i+c*.5),e.stroke();const d=[{cx:a+u*.4,cy:i+c*.52,rx:98,ry:56,rings:6,angle:-.18},{cx:a+u*.67,cy:i+c*.46,rx:68,ry:42,rings:5,angle:.22}];for(const m of d){for(let p=m.rings;p>=1;p--){const l=p/m.rings;e.save(),e.translate(m.cx,m.cy),e.rotate(m.angle),e.beginPath();const h=48;for(let f=0;f<=h;f++){const y=f/h*Math.PI*2,g=1+.06*Math.sin(y*3+p)+.04*Math.cos(y*2),w=Math.cos(y)*m.rx*l*g,v=Math.sin(y)*m.ry*l*g;f===0?e.moveTo(w,v):e.lineTo(w,v)}e.closePath(),p===1?(e.fillStyle="rgba(236, 234, 244, 0.16)",e.fill(),e.strokeStyle=le.coolMistPearl,e.lineWidth=1.5):p<=3?(e.strokeStyle=le.electricIris,e.lineWidth=1.2):(e.strokeStyle="rgba(110, 86, 207, 0.78)",e.lineWidth=1),e.stroke(),e.restore()}e.fillStyle=le.coolMistPearl,e.beginPath(),e.arc(m.cx,m.cy,2.5,0,Math.PI*2),e.fill()}e.restore()}function $m(e){e.save(),e.beginPath(),e.rect(F.x+1,F.y+1,F.w-2,F.h-2),e.clip(),e.fillStyle="rgba(157, 154, 181, 0.25)";for(let b=F.x+28;b<F.x+F.w-16;b+=28)for(let S=F.y+28;S<F.y+F.h-16;S+=28)e.fillRect(b,S,1.5,1.5);e.font=`500 11px ${Pt}`,e.fillStyle=le.silverLavender,e.fillText("SERVICE MESH TOPOLOGY // AMQP + REST",F.x+22,F.y+28);const t=(b,S,T,x,P,E,A=!1)=>{e.fillStyle=A?"rgba(24, 20, 44, 0.94)":"rgba(14, 15, 31, 0.94)",Um(e,b,S,T,x,4),e.fill(),e.strokeStyle=A?le.electricIris:"rgba(196, 181, 253, 0.46)",e.lineWidth=A?1.5:1,e.stroke(),e.fillStyle=A?le.coolMistPearl:le.electricIris,e.beginPath(),e.arc(b+12,S+14,2.5,0,Math.PI*2),e.fill(),e.font=`600 13px ${Om}`,e.fillStyle=le.coolMistPearl,e.textAlign="center",e.fillText(P,b+T/2,S+x*.48),e.font=`500 10px ${Pt}`,e.fillStyle=le.silverLavender,e.fillText(E,b+T/2,S+x*.78),e.textAlign="left"},n=(b,S)=>{e.fillStyle=le.coolMistPearl,e.beginPath(),e.arc(b,S,2.5,0,Math.PI*2),e.fill()},o={x:F.x+172,y:F.y+52,w:200,h:56},s=F.y+188,r=114,a=72,i=16,u=F.x+(F.w-(r*4+i*3))/2,c=[{title:"AUTH",sub:"JWT · RBAC",x:u,accent:!1},{title:"DEVICE",sub:"FASTAPI · IOT",x:u+(r+i),accent:!1},{title:"MONITOR",sub:"WS STREAM",x:u+(r+i)*2,accent:!1},{title:"CHAT",sub:"PHI-3 LLM",x:u+(r+i)*3,accent:!0}],d=F.y+382,m=216,p=68,l={x:F.x+44,y:d,w:m,h:p},h={x:F.x+F.w-44-m,y:d,w:m,h:p},f=F.y+146,y=o.x+o.w/2,g=o.y+o.h;e.strokeStyle="rgba(196, 181, 253, 0.56)",e.lineWidth=1.1,e.beginPath(),e.moveTo(y,g),e.lineTo(y,f),e.moveTo(c[0].x+r/2,f),e.lineTo(c[3].x+r/2,f);for(const b of c){const S=b.x+r/2;e.moveTo(S,f),e.lineTo(S,s)}e.stroke();const w=F.y+314,v=F.y+340;e.strokeStyle="rgba(155, 135, 245, 0.74)",e.lineWidth=1.2,e.beginPath();for(const b of[1,2,3]){const S=c[b].x+r/2-12;e.moveTo(S,s+a),e.lineTo(S,w)}e.moveTo(l.x+l.w*.45,w),e.lineTo(c[3].x+r/2-12,w),e.moveTo(l.x+l.w*.45,w),e.lineTo(l.x+l.w*.45,l.y),e.stroke(),e.strokeStyle="rgba(157, 154, 181, 0.54)",e.lineWidth=1.1,e.setLineDash([4,3]),e.beginPath();for(const b of[0,1,2]){const S=c[b].x+r/2+14;e.moveTo(S,s+a),e.lineTo(S,v)}e.moveTo(c[0].x+r/2+14,v),e.lineTo(h.x+h.w*.55,v),e.moveTo(h.x+h.w*.55,v),e.lineTo(h.x+h.w*.55,h.y),e.stroke(),e.setLineDash([]),e.strokeStyle="rgba(196, 181, 253, 0.52)",e.lineWidth=1.1,e.beginPath(),e.moveTo(l.x+l.w,l.y+l.h/2),e.lineTo(h.x,h.y+h.h/2),e.stroke(),t(o.x,o.y,o.w,o.h,"TRAEFIK","REVERSE PROXY · TLS",!0),n(y,g);for(const b of c)t(b.x,s,r,a,b.title,b.sub,b.accent),n(b.x+r/2,s);t(l.x,l.y,l.w,l.h,"RABBITMQ","AMQP EVENT BROKER",!0),t(h.x,h.y,h.w,h.h,"POSTGRES","RELATIONAL STORE",!1),n(l.x+l.w*.45,l.y),n(h.x+h.w*.55,h.y),e.font=`500 10px ${Pt}`,e.fillStyle=le.softVioletGlow,e.fillText("HTTP/2 ROUTE",y+10,F.y+132),e.fillStyle=le.silverLavender,e.fillText("QUEUE",l.x+12,w-7),e.fillText("SQL",h.x+h.w-40,v-7),e.restore()}function Hm(e){e.save(),e.beginPath(),e.rect(F.x+1,F.y+1,F.w-2,F.h-2),e.clip();const t=F.x+24,n=F.y+44,o=F.w-48,s=166;e.font=`500 11px ${Pt}`,e.fillStyle=le.silverLavender,e.fillText("CARDIAC TELEMETRY // ECG + SPO2",t,F.y+28),e.textAlign="right",e.fillStyle=le.softVioletGlow,e.fillText("HR 78 BPM · LOS 4.2D",t+o,F.y+28),e.textAlign="left",e.fillStyle="rgba(11, 11, 23, 0.72)",e.fillRect(t,n,o,s),e.strokeStyle="rgba(157, 154, 181, 0.32)",e.lineWidth=1,e.strokeRect(t+.5,n+.5,o-1,s-1),e.strokeStyle=le.gridLine;for(let h=t+36;h<t+o;h+=36)e.beginPath(),e.moveTo(h+.5,n),e.lineTo(h+.5,n+s),e.stroke();for(let h=n+33;h<n+s;h+=33)e.beginPath(),e.moveTo(t,h+.5),e.lineTo(t+o,h+.5),e.stroke();const r=n+72;e.beginPath();const a=260;for(let h=0;h<=a;h++){const f=h/a,y=t+8+f*(o-16),g=f*4.4%1;let w=0;if(g>.12&&g<.22)w=-8*Math.sin((g-.12)/.1*Math.PI);else if(g>=.27&&g<.31)w=10*((g-.27)/.04);else if(g>=.31&&g<.35){const b=(g-.31)/.04;w=10-62*(b<.5?b*2:(1-b)*2)}else if(g>=.35&&g<.4){const b=(g-.35)/.05;w=16*Math.sin(b*Math.PI)}else g>=.5&&g<.68&&(w=-14*Math.sin((g-.5)/.18*Math.PI));const v=r+w;h===0?e.moveTo(y,v):e.lineTo(y,v)}e.strokeStyle="rgba(155, 135, 245, 0.46)",e.lineWidth=4,e.stroke(),e.strokeStyle=le.coolMistPearl,e.lineWidth=1.6,e.stroke();const i=n+132;e.beginPath();for(let h=0;h<=a;h++){const f=h/a,y=t+8+f*(o-16),g=(f*4.4+.85)%1,w=(g-.24)/.11,v=(g-.48)/.14,b=Math.exp(-(w*w))*20+Math.exp(-(v*v))*8,S=i-b;h===0?e.moveTo(y,S):e.lineTo(y,S)}e.strokeStyle=le.electricIris,e.lineWidth=1.35,e.stroke();const u=F.y+236;e.strokeStyle=le.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(t,u),e.lineTo(t+o,u),e.stroke(),e.font=`500 11px ${Pt}`,e.fillStyle=le.silverLavender,e.fillText("LIME FEATURE ATTRIBUTION // XGBOOST",t,u+26);const c=F.x+336,d=148,m=u+56,p=34;e.strokeStyle="rgba(196, 181, 253, 0.46)",e.beginPath(),e.moveTo(c+.5,u+40),e.lineTo(c+.5,m+p*5+22),e.stroke(),e.font=`500 10px ${Pt}`,e.fillStyle="rgba(157, 154, 181, 0.82)",e.textAlign="center",e.fillText("0.00",c,m+p*5+36),e.fillText("-0.5",c-d*.5,m+p*5+36),e.fillText("+0.5",c+d*.5,m+p*5+36),e.textAlign="left",[{label:"SOFA SCORE >= 7",weight:.68},{label:"LACTATE MAX",weight:.49},{label:"AGE / ADMIT TYPE",weight:.34},{label:"CREATININE MEAN",weight:.22},{label:"GCS SCORE >= 13",weight:-.36},{label:"SPO2 STABILITY",weight:-.24}].forEach((h,f)=>{const y=m+f*p;e.strokeStyle="rgba(157, 154, 181, 0.19)",e.beginPath(),e.moveTo(t,y+7),e.lineTo(t+o,y+7),e.stroke(),e.font=`500 11px ${Pt}`,e.fillStyle=le.coolMistPearl,e.textAlign="left",e.fillText(h.label,t,y+11);const g=Math.abs(h.weight)*d,w=12,v=h.weight>=0?c:c-g;e.fillStyle=h.weight>=0?"rgba(155, 135, 245, 0.36)":"rgba(110, 86, 207, 0.32)",e.fillRect(v,y+1,g,w),e.strokeStyle=h.weight>=0?le.softVioletGlow:le.smokedAmethyst,e.lineWidth=1.2,e.strokeRect(v+.5,y+1.5,g-1,w-1);const b=`${h.weight>=0?"+":""}${h.weight.toFixed(2)}`;e.font=`500 11px ${Pt}`,e.fillStyle=h.weight>=0?le.softVioletGlow:le.silverLavender,h.weight>=0?(e.textAlign="left",e.fillText(b,v+g+8,y+11)):(e.textAlign="right",e.fillText(b,v-8,y+11))}),e.restore()}function Sa(e,t,n){if(e.children!==null){for(const i of e.children)if(t.x>=i.x&&t.x<=i.x+i.w&&t.y>=i.y&&t.y<=i.y+i.h){Sa(i,t,n);return}return}if(e.point===null||e.depth>=n){e.point=t;return}const o=e.w/2,s=e.h/2,r=e.depth+1;e.children=[{x:e.x,y:e.y,w:o,h:s,depth:r,point:null,children:null},{x:e.x+o,y:e.y,w:o,h:s,depth:r,point:null,children:null},{x:e.x,y:e.y+s,w:o,h:s,depth:r,point:null,children:null},{x:e.x+o,y:e.y+s,w:o,h:s,depth:r,point:null,children:null}];const a=e.point;e.point=null,Sa(e,a,n),Sa(e,t,n)}function Wm(e){e.save(),e.beginPath(),e.rect(F.x+1,F.y+1,F.w-2,F.h-2),e.clip(),e.font=`500 11px ${Pt}`,e.fillStyle=le.silverLavender,e.fillText("POINT QUADTREE SPATIAL PARTITION",F.x+24,F.y+28),e.textAlign="right",e.fillStyle=le.softVioletGlow,e.fillText("MAX DEPTH 5 · K-NEAREST",F.x+F.w-24,F.y+28),e.textAlign="left";const t=420,n=F.x+(F.w-t)/2,o=F.y+48;e.fillStyle="rgba(11, 11, 23, 0.78)",e.fillRect(n,o,t,t),e.strokeStyle="rgba(196, 181, 253, 0.52)",e.lineWidth=1.2,e.strokeRect(n+.5,o+.5,t-1,t-1);const s=[[.14,.18],[.24,.32],[.39,.21],[.72,.16],[.85,.28],[.64,.34],[.17,.61],[.31,.74],[.19,.84],[.81,.79],[.69,.86],[.88,.62],[.44,.43],[.49,.51],[.54,.47],[.58,.55],[.47,.61],[.61,.46],[.52,.64],[.38,.53],[.66,.59],[.42,.57]],r={x:n,y:o,w:t,h:t,depth:0,point:null,children:null},a=s.map(([l,h])=>({x:n+l*t,y:o+h*t}));for(const l of a)Sa(r,l,5);const i=l=>{if(!l.children)return;const h=l.x+l.w/2,f=l.y+l.h/2,y=Math.max(.24,.58-l.depth*.08);e.strokeStyle=`rgba(196, 181, 253, ${y.toFixed(2)})`,e.lineWidth=l.depth===0?1.2:1,e.beginPath(),e.moveTo(h,l.y),e.lineTo(h,l.y+l.h),e.moveTo(l.x,f),e.lineTo(l.x+l.w,f),e.stroke();for(const g of l.children)i(g)};i(r);const u=n+.51*t,c=o+.53*t,d=.175*t,m=e.createRadialGradient(u,c,6,u,c,d);m.addColorStop(0,"rgba(155, 135, 245, 0.22)"),m.addColorStop(1,"rgba(110, 86, 207, 0.05)"),e.fillStyle=m,e.beginPath(),e.arc(u,c,d,0,Math.PI*2),e.fill(),e.strokeStyle=le.softVioletGlow,e.lineWidth=1.4,e.setLineDash([5,4]),e.beginPath(),e.arc(u,c,d,0,Math.PI*2),e.stroke(),e.setLineDash([]);let p=0;for(const l of a)Math.hypot(l.x-u,l.y-c)<=d?(p++,e.strokeStyle="rgba(236, 234, 244, 0.46)",e.lineWidth=1,e.beginPath(),e.moveTo(u,c),e.lineTo(l.x,l.y),e.stroke(),e.strokeStyle=le.electricIris,e.lineWidth=1.3,e.beginPath(),e.arc(l.x,l.y,6,0,Math.PI*2),e.stroke(),e.fillStyle=le.coolMistPearl,e.beginPath(),e.arc(l.x,l.y,3,0,Math.PI*2),e.fill()):(e.fillStyle="rgba(157, 154, 181, 0.78)",e.beginPath(),e.arc(l.x,l.y,3,0,Math.PI*2),e.fill());e.strokeStyle=le.coolMistPearl,e.lineWidth=1.5,e.beginPath(),e.moveTo(u-7,c),e.lineTo(u+7,c),e.moveTo(u,c-7),e.lineTo(u,c+7),e.stroke(),e.font=`500 11px ${Pt}`,e.fillStyle=le.softVioletGlow,e.fillText(`QUERY R = 1.5 KM · MATCHED: ${p} DRIVERS`,n,o+t+28),e.restore()}function Vm(e){e.save(),e.beginPath(),e.rect(F.x+1,F.y+1,F.w-2,F.h-2),e.clip(),e.font=`500 11px ${Pt}`,e.fillStyle=le.silverLavender,e.fillText("64-BIT SIMD MMX DATAPATH // 4×16-BIT LANES",F.x+22,F.y+28);const t=4,n=104,o=18,s=t*n+(t-1)*o,r=F.x+(F.w-s)/2,a=F.y+48,i=34;e.fillStyle="rgba(14, 15, 31, 0.9)",e.fillRect(r,a,s,i),e.strokeStyle="rgba(196, 181, 253, 0.56)",e.lineWidth=1.2,e.strokeRect(r+.5,a+.5,s-1,i-1);const u=F.y+102;e.fillRect(r,u,s,i),e.strokeRect(r+.5,u+.5,s-1,i-1);const c=["[63:48]","[47:32]","[31:16]","[15:00]"],d=F.y+172,m=44,p=F.y+248;e.fillStyle="rgba(24, 20, 44, 0.94)",e.fillRect(r,p,s,i),e.strokeStyle=le.electricIris,e.lineWidth=1.4,e.strokeRect(r+.5,p+.5,s-1,i-1);for(let P=0;P<t;P++){const E=r+P*(n+o),A=E+n/2;if(P>0){const N=E-o/2;e.strokeStyle="rgba(157, 154, 181, 0.38)",e.lineWidth=1,e.beginPath(),e.moveTo(N,a),e.lineTo(N,a+i),e.moveTo(N,u),e.lineTo(N,u+i),e.moveTo(N,p),e.lineTo(N,p+i),e.stroke()}e.font=`500 10px ${Pt}`,e.fillStyle=le.coolMistPearl,e.textAlign="center",e.fillText(`A${3-P} ${c[P]}`,A,a+21),e.fillText(`B${3-P} ${c[P]}`,A,u+21),e.fillStyle=le.softVioletGlow,e.fillText(`OUT${3-P}`,A,p+21),e.strokeStyle="rgba(196, 181, 253, 0.54)",e.lineWidth=1.1,e.beginPath(),e.moveTo(A-18,a+i),e.lineTo(A-18,d),e.moveTo(A+18,u+i),e.lineTo(A+18,d),e.moveTo(A,d+m),e.lineTo(A,p),e.stroke(),e.fillStyle="rgba(14, 15, 31, 0.96)",e.beginPath(),e.moveTo(E+4,d),e.lineTo(E+n-4,d),e.lineTo(E+n-14,d+m),e.lineTo(E+14,d+m),e.closePath(),e.fill(),e.strokeStyle=le.electricIris,e.lineWidth=1.3,e.stroke(),e.font=`600 11px ${Pt}`,e.fillStyle=le.coolMistPearl,e.fillText(`ALU ${3-P}`,A,d+20),e.font=`500 9px ${Pt}`,e.fillStyle=le.silverLavender,e.fillText("PADDW",A,d+34)}e.textAlign="left";const l=F.y+312;e.strokeStyle=le.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(F.x+22,l),e.lineTo(F.x+F.w-22,l),e.stroke(),e.font=`500 11px ${Pt}`,e.fillStyle=le.silverLavender,e.fillText("SYNCHRONOUS TIMING TRACE // 100 MHZ",F.x+22,l+24);const h=F.x+22,f=F.x+114,y=F.w-138,g=6,w=y/g;e.strokeStyle="rgba(157, 154, 181, 0.26)",e.setLineDash([3,3]);for(let P=0;P<=g;P++){const E=f+P*w;e.beginPath(),e.moveTo(E,l+40),e.lineTo(E,l+190),e.stroke()}e.setLineDash([]);const v=l+58;e.font=`500 11px ${Pt}`,e.fillStyle=le.silverLavender,e.fillText("CLK",h,v+4),e.strokeStyle=le.silverLavender,e.lineWidth=1.2,e.beginPath();for(let P=0;P<g;P++){const E=f+P*w,A=E+w*.5,N=E+w;P===0&&e.moveTo(E,v+10),e.lineTo(E,v-10),e.lineTo(A,v-10),e.lineTo(A,v+10),e.lineTo(N,v+10)}e.stroke();const b=l+100;e.fillStyle=le.softVioletGlow,e.fillText("SIMD_EN",h,b+4),e.strokeStyle=le.electricIris,e.lineWidth=1.4,e.beginPath(),e.moveTo(f,b+10),e.lineTo(f+w,b+10),e.lineTo(f+w,b-10),e.lineTo(f+w*5,b-10),e.lineTo(f+w*5,b+10),e.lineTo(f+y,b+10),e.stroke();const S=l+142;e.fillStyle=le.silverLavender,e.fillText("VALID",h,S+4),e.strokeStyle=le.softVioletGlow,e.lineWidth=1.3,e.beginPath(),e.moveTo(f,S+10),e.lineTo(f+w*2,S+10),e.lineTo(f+w*2,S-10),e.lineTo(f+w*5.4,S-10),e.lineTo(f+w*5.4,S+10),e.lineTo(f+y,S+10),e.stroke();const T=l+182;e.fillStyle=le.coolMistPearl,e.fillText("DATA64",h,T+4);const x=["IDLE","0x4A10","0x8F2C","0xC4B5","0xECEA","SYNC"];e.strokeStyle=le.coolMistPearl,e.lineWidth=1.25;for(let P=0;P<g;P++){const E=f+P*w,A=E+w,N=5;e.beginPath(),e.moveTo(E,T),e.lineTo(E+N,T-11),e.lineTo(A-N,T-11),e.lineTo(A,T),e.lineTo(A-N,T+11),e.lineTo(E+N,T+11),e.closePath(),e.fillStyle=P>=1&&P<=4?"rgba(155, 135, 245, 0.14)":"rgba(14, 15, 31, 0.6)",e.fill(),e.stroke(),e.font=`500 9px ${Pt}`,e.fillStyle=le.coolMistPearl,e.textAlign="center",e.fillText(x[P],(E+A)/2,T+3)}e.textAlign="left",e.restore()}function jm(e){e.save(),e.beginPath(),e.rect(F.x+1,F.y+1,F.w-2,F.h-2),e.clip(),e.font=`500 11px ${Pt}`,e.fillStyle=le.silverLavender,e.fillText("PERSPECTIVE TRACK SPLINE // OPENGL 3D",F.x+22,F.y+28);const t=F.y+56,n=F.x+F.w*.5,o=F.y+286;e.strokeStyle="rgba(157, 154, 181, 0.24)",e.lineWidth=1;for(let v=-6;v<=6;v++)e.beginPath(),e.moveTo(n+v*24,t),e.lineTo(n+v*84,o),e.stroke();for(let v=0;v<=6;v++){const b=Math.pow(v/6,1.7),S=t+b*(o-t);e.beginPath(),e.moveTo(F.x+20,S),e.lineTo(F.x+F.w-20,S),e.stroke()}const s=120,r=[],a=[],i=[];for(let v=0;v<=s;v++){const b=v/s*Math.PI*2,S=1+.24*Math.cos(b*2)-.16*Math.sin(b*3)+.1*Math.cos(b*4+.6),T=Math.cos(b)*S*185,x=Math.sin(b)*S*145,P=Math.sin(b*2+.5)*18,E=.01,A=1+.24*Math.cos((b+E)*2)-.16*Math.sin((b+E)*3)+.1*Math.cos((b+E)*4+.6),N=Math.cos(b+E)*A*185-T,_=Math.sin(b+E)*A*145-x,$=Math.hypot(N,_)||1,j=-_/$,X=N/$,Z=(te,z,M)=>{const L=z*.54-M*.84,B=390/(z*.84+M*.54+460);return[n+te*B,F.y+178+L*B*.85]},O=17;i.push(Z(T,P,x)),r.push(Z(T-j*O,P,x-X*O)),a.push(Z(T+j*O,P,x+X*O))}e.strokeStyle="rgba(110, 86, 207, 0.66)",e.lineWidth=1;for(let v=0;v<s;v+=3)e.beginPath(),e.moveTo(r[v][0],r[v][1]),e.lineTo(a[v][0],a[v][1]),e.stroke();const u=(v,b,S,T=!1)=>{e.beginPath(),e.moveTo(v[0][0],v[0][1]);for(let x=1;x<v.length;x++)e.lineTo(v[x][0],v[x][1]);e.strokeStyle=b,e.lineWidth=S,T&&e.setLineDash([4,4]),e.stroke(),e.setLineDash([])};u(a,le.coolMistPearl,1.5),u(r,le.electricIris,1.3),u(i,"rgba(196, 181, 253, 0.56)",1,!0);const c=i[18];e.fillStyle=le.coolMistPearl,e.beginPath(),e.arc(c[0],c[1],3.5,0,Math.PI*2),e.fill(),e.font=`500 10px ${Pt}`,e.fillStyle=le.softVioletGlow,e.fillText("T1 APEX",c[0]+8,c[1]-6);const d=F.y+306;e.strokeStyle=le.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(F.x+22,d),e.lineTo(F.x+F.w-22,d),e.stroke(),e.font=`500 11px ${Pt}`,e.fillStyle=le.silverLavender,e.fillText("AERODYNAMIC SILHOUETTE PROJECTION GRID",F.x+22,d+24);const m=F.x+30,p=d+38,l=F.w-60,h=152;e.fillStyle="rgba(11, 11, 23, 0.72)",e.fillRect(m,p,l,h),e.strokeStyle="rgba(157, 154, 181, 0.30)",e.strokeRect(m+.5,p+.5,l-1,h-1),e.strokeStyle=le.gridLine;for(let v=m+32;v<m+l;v+=32)e.beginPath(),e.moveTo(v+.5,p),e.lineTo(v+.5,p+h),e.stroke();for(let v=p+25;v<p+h;v+=25)e.beginPath(),e.moveTo(m,v+.5),e.lineTo(m+l,v+.5),e.stroke();const f=p+118,y=m+66;e.strokeStyle=le.coolMistPearl,e.lineWidth=1.6,e.beginPath(),e.moveTo(y+10,f-6),e.lineTo(y+72,f-14),e.lineTo(y+148,f-28),e.lineTo(y+178,f-46),e.lineTo(y+216,f-48),e.lineTo(y+306,f-28),e.lineTo(y+332,f-52),e.lineTo(y+354,f-52),e.lineTo(y+346,f-10),e.lineTo(y+10,f-6),e.stroke();const g=[{cx:y+78,cy:f-18,r:22},{cx:y+294,cy:f-20,r:24}];for(const v of g)e.fillStyle="rgba(11, 11, 23, 0.9)",e.beginPath(),e.arc(v.cx,v.cy,v.r,0,Math.PI*2),e.fill(),e.strokeStyle=le.softVioletGlow,e.lineWidth=1.4,e.stroke(),e.strokeStyle="rgba(157, 154, 181, 0.56)",e.lineWidth=1,e.beginPath(),e.arc(v.cx,v.cy,v.r*.48,0,Math.PI*2),e.stroke();[0,14,28].forEach((v,b)=>{const S=f-34-v;e.strokeStyle=b===0?le.electricIris:"rgba(196, 181, 253, 0.54)",e.lineWidth=b===0?1.3:1,e.beginPath(),e.moveTo(m+14,S+18),e.bezierCurveTo(y+84,S+12,y+178,S-26+v*.25,m+l-14,S-14),e.stroke()}),e.restore()}const Xm=[{id:"oct-3d-drusen",index:"01",title:"OCT 3D DRUSEN",subtitle:"RESUNET · DINOV3 · RPE",metaLeft:"3D VOLUMETRIC SEGMENTATION",metaRight:"MACULAR OCT · RPE LAYER",drawDiagram:zm},{id:"energy-management-system",index:"02",title:"ENERGY SYSTEM",subtitle:"FASTAPI · RABBITMQ · PHI-3",metaLeft:"DISTRIBUTED MICROSERVICES",metaRight:"TRAEFIK · AMQP · POSTGRES",drawDiagram:$m},{id:"icu-los-predictor",index:"03",title:"ICU PREDICTOR",subtitle:"MIMIC-III · XGBOOST · LIME",metaLeft:"CLINICAL LOS REGRESSION",metaRight:"MIMIC-III · LIME XAI",drawDiagram:Hm},{id:"ride-sharing-app",index:"04",title:"RIDE SHARING",subtitle:"QUADTREE · SPRING · VAADIN",metaLeft:"SPATIAL PROXIMITY INDEX",metaRight:"SPRING BOOT · VAADIN UI",drawDiagram:Wm},{id:"fpga-mmx-embedded",index:"05",title:"SILICON & EMBEDDED",subtitle:"VHDL MMX · MIPS · C++",metaLeft:"64-BIT SIMD VHDL CORE",metaRight:"FPGA · MIPS · C++",drawDiagram:Vm},{id:"tropical-grandprix",index:"06",title:"GRAND PRIX 3D",subtitle:"C++ · OPENGL · BLENDER",metaLeft:"REAL-TIME 3D RENDERER",metaRight:"C++ · OPENGL · SHADERS",drawDiagram:jm}],Mc=512/x0;function Ym(e){if(e.resolutionScale!==void 0&&Number.isFinite(e.resolutionScale))return Math.max(.5,Math.min(1,e.resolutionScale));if(e.isMobile!==void 0)return e.isMobile?Mc:1;if(typeof window<"u"){const t=window.innerWidth<768,n=typeof navigator<"u"&&navigator.maxTouchPoints>0&&(window.devicePixelRatio||1)<=1.5;if(t||n)return Mc}return 1}function qm(e=4){return Number.isFinite(e)?Math.max(1,Math.min(4,Math.floor(e))):4}function Zm(e,t={}){const n=Ym(t),o=qm(t.maxAnisotropy),s=document.createElement("canvas");s.width=Math.round(x0*n),s.height=Math.round(Nm*n);const r=s.getContext("2d");if(!r)throw new Error(`Unable to acquire 2D context for gallery plate "${e.id}"`);const a=s.width/no,i=s.height/Ro;r.scale(a,i),Gm(r,e),e.drawDiagram(r);const u=new zs(s);u.colorSpace=Ys,u.anisotropy=o,u.minFilter=Ei,u.magFilter=Fr,u.needsUpdate=!0;const c=u.dispose.bind(u);return u.dispose=()=>{c(),s.width=0,s.height=0},u}function Qm(e={}){const t={};for(const n of Xm)t[n.id]=Zm(n,e);return t}function Km(e=4){return Number.isFinite(e)?Math.max(1,Math.min(4,Math.floor(e))):4}function C0(e){let t=e>>>0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function Jm(e,t){const n=document.createElement("canvas");n.width=e,n.height=t;const o=n.getContext("2d");if(!o)throw new Error("Unable to acquire 2D canvas context for procedural PBR texture");return{canvas:n,ctx:o}}function Ba(e,t,n,{wrapS:o,wrapT:s,anisotropy:r=4,colorSpace:a=ds}){const i=new id(e,t,n,ld,cd);return i.wrapS=o,i.wrapT=s,i.anisotropy=r,i.colorSpace=a,i.minFilter=Ei,i.magFilter=Fr,i.generateMipmaps=!0,i.flipY=!1,i.unpackAlignment=4,i.needsUpdate=!0,i}function ef(e,{wrapS:t,wrapT:n,anisotropy:o=4,colorSpace:s=ds}){const r=new zs(e);r.wrapS=t,r.wrapT=n,r.anisotropy=o,r.colorSpace=s,r.minFilter=Ei,r.magFilter=Fr,r.generateMipmaps=!0,r.needsUpdate=!0;const a=r.dispose.bind(r);return r.dispose=()=>{a(),e.width=0,e.height=0},r}function Cn(e){return e<=0?0:e>=255?255:e|0}function Mn(e,t,n){const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function wc(e,t,n,o){const s=t-1,r=n*2+1;let a=new Float32Array(e),i=new Float32Array(t);for(let u=0;u<o;u++){for(let d=0;d<t;d++){let m=0;for(let p=-n;p<=n;p++)m+=a[d+p&s];i[d]=m/r}const c=a;a=i,i=c}return a}function tf(e){const t=C0(5351169),n=e-1,o=6,s=new Float32Array(o*e),r=new Float32Array(e);for(let p=0;p<o;p++){for(let w=0;w<e;w++)r[w]=t()*2-1;const l=wc(r,e,9,3),h=p*e,f=t()*Math.PI*2,y=t()*Math.PI*2,g=t()*Math.PI*2;for(let w=0;w<e;w++){const v=2*Math.PI*w/e,b=.45*Math.sin(v*1+f)+.32*Math.sin(v*2+y)+.23*Math.sin(v*4+g);s[h+w]=l[w]*1.15+b*.45}}const a=new Float32Array(e);for(let p=0;p<e;p++)a[p]=t()*2-1;const i=wc(a,e,4,3),u=new Float32Array(e),c=[{freq:3,amp:.34,phase:.4},{freq:7,amp:.24,phase:1.9},{freq:13,amp:.16,phase:3.1},{freq:21,amp:.11,phase:.8},{freq:31,amp:.07,phase:2.5}];for(let p=0;p<e;p++){const l=2*Math.PI*p/e;let h=0;for(const f of c)h+=f.amp*Math.sin(l*f.freq+f.phase);u[p]=h*.72+i[p]*.85}const d=new Int32Array(o);for(let p=0;p<o;p++)d[p]=(t()*e|0)&n;const m=new Float32Array(e*e);for(let p=0;p<e;p++){const l=p*e,h=2*Math.PI*p/e,f=u[p],y=.5+.5*Math.sin(h*2+.3),g=.5+.5*Math.cos(h*3+1.4),w=.5+.5*Math.sin(h*5+2.6),v=.5+.5*Math.cos(h*8+.9),b=.5+.5*Math.sin(h*11+4.1),S=.5+.5*Math.cos(h*15+2.2),T=1/(y+g+w+v+b+S),x=d[0],P=d[1],E=d[2],A=d[3],N=d[4],_=d[5];for(let $=0;$<e;$++){const j=(y*s[0*e+($+x&n)]+g*s[1*e+($+P&n)]+w*s[2*e+($+E&n)]+v*s[3*e+($+A&n)]+b*s[4*e+($+N&n)]+S*s[5*e+($+_&n)])*T;m[l+$]=f*.68+j*.32}}return m}function of(e,t,n){const o=new Uint8Array(t*t*4),s=t-1,r=.08,a=.36;for(let i=0;i<t;i++){const u=i*t,c=(i-1&s)*t,d=(i+1&s)*t,m=(t-1-i)*t;for(let p=0;p<t;p++){const l=p-1&s,h=p+1&s,f=(e[u+h]-e[u+l])*r,y=(e[d+p]-e[c+p])*a,g=1/Math.sqrt(f*f+y*y+1),w=-f*g,v=-y*g,b=g,S=(m+p)*4;o[S]=Cn(128+w*127),o[S+1]=Cn(128+v*127),o[S+2]=Cn(128+b*127),o[S+3]=255}}return Ba(o,t,t,{wrapS:Ws,wrapT:Ws,anisotropy:n,colorSpace:ds})}function nf(e,t,n){const s=new Uint8Array(262144),r=t-1,a=.68,i=.32;for(let u=0;u<256;u++){const c=u*2&r,d=c+1&r,m=c*t,p=d*t,h=(.5+.5*Math.sin(2*Math.PI*2*u/256+.8)-.5)*.2,f=(255-u)*256;for(let y=0;y<256;y++){const g=y*2&r,w=g+1&r,v=(e[m+g]+e[m+w]+e[p+g]+e[p+w])*.25,b=Math.max(0,Math.min(1,.5+v*.35+h)),S=Cn((a+b*i)*255),T=(f+y)*4;s[T]=S,s[T+1]=S,s[T+2]=S,s[T+3]=255}}return Ba(s,256,256,{wrapS:Ws,wrapT:Ws,anisotropy:n,colorSpace:ds})}function sf(e=512,t=4){const{canvas:n,ctx:o}=Jm(e,e),s=C0(12667905);o.fillStyle="rgb(10, 10, 10)",o.fillRect(0,0,e,e),o.strokeStyle="rgb(22, 22, 22)",o.lineWidth=1,o.beginPath();for(let m=0;m<e;m+=32)o.moveTo(m+.5,0),o.lineTo(m+.5,e),o.moveTo(0,m+.5),o.lineTo(e,m+.5);o.stroke();const r=(m,p,l,h,f)=>{for(let y=-e;y<=e;y+=e)if(!(h+y<0||p+y>e))for(let g=-e;g<=e;g+=e)l+g<0||m+g>e||f(g,y)},a=[{x:24,y:24,w:120,h:96,c:16},{x:296,y:40,w:168,h:112,c:20},{x:56,y:280,w:156,h:140,c:18},{x:320,y:312,w:144,h:132,c:16}];o.fillStyle="rgb(30, 30, 30)",o.strokeStyle="rgb(76, 76, 76)",o.lineWidth=1.35;for(const m of a)o.beginPath(),o.moveTo(m.x+m.c,m.y),o.lineTo(m.x+m.w,m.y),o.lineTo(m.x+m.w,m.y+m.h-m.c),o.lineTo(m.x+m.w-m.c,m.y+m.h),o.lineTo(m.x,m.y+m.h),o.lineTo(m.x,m.y+m.c),o.closePath(),o.fill(),o.stroke();const i=(m,p,l,h,f)=>{o.strokeStyle=`rgb(${f}, ${f}, ${f})`,o.lineWidth=h,o.lineJoin="miter",o.lineCap="square";let y=1/0,g=1/0,w=-1/0,v=-1/0;for(let T=0;T<m.length;T++){const[x,P]=m[T];x<y&&(y=x),P<g&&(g=P),x>w&&(w=x),P>v&&(v=P)}const b=(p-1)*l/2,S=(T,x)=>{r(T-4,x-4,T+4,x+4,(P,E)=>{o.fillStyle="rgb(236, 236, 236)",o.beginPath(),o.arc(T+P,x+E,3.6,0,Math.PI*2),o.fill(),o.fillStyle="rgb(6, 6, 6)",o.beginPath(),o.arc(T+P,x+E,1.5,0,Math.PI*2),o.fill()})};for(let T=0;T<p;T++){const x=T*l-b,P=h;r(y+x-P,g+x-P,w+x+P,v+x+P,($,j)=>{o.beginPath();for(let X=0;X<m.length;X++){const[Z,O]=m[X],te=Z+x+$,z=O+x+j;X===0?o.moveTo(te,z):o.lineTo(te,z)}o.stroke()});const[E,A]=m[0],[N,_]=m[m.length-1];S(E+x,A+x),S(N+x,_+x)}};i([[48,80],[160,80],[208,128],[208,240],[256,288],[384,288]],5,6,2.1,224),i([[80,448],[80,336],[128,288],[128,192],[176,144],[304,144]],4,5.5,1.8,198),i([[368,48],[368,144],[416,192],[416,368],[368,416],[240,416]],4,5.5,1.75,206),i([[16,208],[96,208],[128,240],[128,256],[288,256],[336,208],[480,208]],3,5,1.5,178),i([[240,-32],[240,48],[272,80],[272,176]],3,5,1.4,172),i([[-32,384],[48,384],[80,352],[192,352],[224,384],[224,480]],3,5,1.4,172);const u=(m,p,l,h)=>{o.fillStyle="rgb(36, 36, 36)",o.fillRect(m-l,p-l,l*2,l*2),o.strokeStyle="rgb(118, 118, 118)",o.lineWidth=1.3,o.strokeRect(m-l,p-l,l*2,l*2);const f=l*.48;o.fillStyle="rgb(190, 190, 190)",o.fillRect(m-f,p-f,f*2,f*2),o.fillStyle="rgb(242, 242, 242)";const y=l*1.44,g=y/Math.max(1,h-1);for(let w=0;w<h;w++){const v=-y/2+w*g;o.fillRect(m+v-2.2,p-l-6,4.4,8),o.fillRect(m+v-2.2,p+l-2,4.4,8),o.fillRect(m-l-6,p+v-2.2,8,4.4),o.fillRect(m+l-2,p+v-2.2,8,4.4)}};u(104,80,26,6),u(384,384,30,7);const c=336,d=96;o.strokeStyle="rgb(94, 94, 94)",o.lineWidth=1.1,o.strokeRect(c-10,d-10,84,84);for(let m=0;m<6;m++)for(let p=0;p<6;p++){const l=c+p*12.5,h=d+m*12.5;o.fillStyle=(p+m)%3===0?"rgb(236, 236, 236)":"rgb(190, 190, 190)",o.beginPath(),o.arc(l,h,2.4,0,Math.PI*2),o.fill()}for(let m=0;m<42;m++){const p=16+(s()*30|0)*16,l=16+(s()*30|0)*16,h=2.8+s()*1.3;o.fillStyle="rgb(220, 220, 220)",o.beginPath(),o.arc(p,l,h,0,Math.PI*2),o.fill(),o.fillStyle="rgb(6, 6, 6)",o.beginPath(),o.arc(p,l,h*.42,0,Math.PI*2),o.fill()}return ef(n,{wrapS:Ws,wrapT:Ws,anisotropy:t,colorSpace:ds})}function rf(e=512,t=256,n=4){const o=new Uint8Array(e*t*4),s=new Float32Array(e),r=new Float32Array(e),a=new Float32Array(e),i=new Float32Array(e),u=new Float32Array(e),c=new Float32Array(e),d=new Float32Array(e),m=new Float32Array(e),p=new Float32Array(e),l=new Float32Array(t),h=new Float32Array(e),f=new Float32Array(e),y=new Float32Array(e),g=new Float32Array(e),w=1/(e-1);for(let M=0;M<e;M++){const ne=M*w,ce=ne-.5,L=ce*ce;p[M]=Mn(.02,.14,ne)*(1-Mn(.86,.98,ne)),h[M]=Math.sin(M*.14),f[M]=Math.cos(M*.14),y[M]=Math.cos(M*.08),g[M]=Math.sin(M*.08);const k=12*L,B=16*Math.exp(-L/.011),re=ne-.435,H=ne-.515,q=ne-.595,se=15*Math.exp(-(re*re)/.0011),me=21*Math.exp(-(H*H)/.0015),ve=11*Math.exp(-(q*q)/9e-4),Q=se+me+ve,W=1.8*Math.sin(ne*Math.PI*7+.4)+1.1*Math.sin(ne*Math.PI*15+1.3),he=68+k+B+W*.55;s[M]=he,r[M]=he+18*(1-.68*Math.exp(-L/.009)),a[M]=r[M]+15*(1-.45*Math.exp(-L/.012)),i[M]=a[M]+14-Q*.12;const Se=168+k*.75+W*.35;d[M]=Se,c[M]=Se-2.5-Q,u[M]=c[M]-11.5,m[M]=Q>1.5?Math.min(1,Q/16):0}for(let M=0;M<t;M++)l[M]=Mn(14,52,M)*(1-Mn(t-54,t-10,M));const v=1/(4.8*4.8),b=11*(4.8*4.8),S=1/(6.2*6.2),T=11*(6.2*6.2),x=1/(4.5*4.5),P=11*(4.5*4.5),E=1/(3.8*3.8),A=11*(3.8*3.8),N=1/(2.6*2.6),_=11*(2.6*2.6),$=1/(3.6*3.6),j=11*(3.6*3.6),X=1/4,Z=44,O=1/24;let te=2654435769;const z=()=>(te^=te<<13,te^=te>>>17,te^=te<<5,(te>>>0&65535)/65535);for(let M=0;M<t;M++){const ne=l[M],ce=Math.sin(M*.19),L=Math.cos(M*.19),k=Math.cos(M*.11),B=Math.sin(M*.11),re=(t-1-M)*e;for(let H=0;H<e;H++){const q=ne*p[H],se=(re+H)*4;if(q<=.002){o[se]=14,o[se+1]=15,o[se+2]=31,o[se+3]=0;continue}const me=s[H],ve=r[H],Q=a[H],W=i[H],he=u[H],Se=c[H],ye=d[H],C=(M-me)*(M-me),ze=(M-ve)*(M-ve),We=(M-Q)*(M-Q),pt=(M-W)*(M-W),Pe=(M-he)*(M-he),et=(M-Se)*(M-Se),Be=(M-ye)*(M-ye),Ze=C<b?Math.exp(-C*v):0,Xe=ze<T?Math.exp(-ze*S):0,Ne=We<P?Math.exp(-We*x):0,Ae=pt<A?Math.exp(-pt*E):0,Qe=Pe<_?Math.exp(-Pe*N):0,nt=et<j?Math.exp(-et*$):0,Re=Be<Z?Math.exp(-Be*X):0,I=m[H],ae=I>0&&M>Se&&M<ye?Mn(Se,Se+3,M)*(1-Mn(ye-2.5,ye,M))*I:0,V=M>me-4&&M<Se+4?Mn(me-4,me+6,M)*(1-Mn(he-2,Se+4,M)):0;let ge=0;if(M>ye){const lt=Math.exp(-(M-ye)*O),ct=h[H]*L+f[H]*ce,dt=y[H]*k+g[H]*B,xe=.5+.5*ct*dt;ge=lt*(.28+.25*xe)}const Oe=.8+.4*(z()*.65+z()*.35),$e=Math.min(1,(Ze*.82+Qe*.78+nt*1.05+Re*.42)*Oe),Ve=Math.min(1,(Xe*.52+Ne*.38+Ae*.46+ae*.55+V*.16)*Oe),Ke=ge*Oe,de=Math.min(1,Ve*.9+Ke*.7),ie=Math.min(1,$e*.92),pe=14+de*141+ie*81,Ee=15+de*120+ie*99,je=31+de*214+ie*-1,be=Math.min(1,$e*.9+Ve*.56+Ke*.34);o[se]=Cn(pe),o[se+1]=Cn(Ee),o[se+2]=Cn(je),o[se+3]=Cn(be*q*255)}}return Ba(o,e,t,{wrapS:Hs,wrapT:Hs,anisotropy:n,colorSpace:Ys})}function af(e=64){const t=new Uint8Array(e*e*4),n=(e-1)/2,o=1/(e*.48),s=o*o;for(let r=0;r<e;r++){const a=r-n,i=a*a,u=r*e;for(let c=0;c<e;c++){const d=c-n,m=(d*d+i)*s;let p=0;if(m<1){const h=Math.sqrt(m),f=Math.exp(-m*18),y=Math.pow(1-h,2.4)*.65,g=1-Mn(.84,1,h);p=Math.min(1,(f+y)*g)}const l=(u+c)*4;t[l]=255,t[l+1]=255,t[l+2]=255,t[l+3]=Cn(p*255)}}return Ba(t,e,e,{wrapS:Hs,wrapT:Hs,anisotropy:1,colorSpace:Ys})}function lf(e=4){const t=Km(e),n=512,o=tf(n);return{brushedNormal:of(o,n,t),brushedRoughness:nf(o,n,t),circuitBump:sf(512,t),octSlice:rf(512,256,t),particle:af(64)}}function cf(e=4){return Number.isFinite(e)?Math.max(1,Math.min(4,Math.floor(e))):4}function df(e,t){e.initTexture(t.brushedNormal),e.initTexture(t.brushedRoughness),e.initTexture(t.circuitBump),e.initTexture(t.octSlice),e.initTexture(t.particle);for(const n of Object.values(t.panelTextures))e.initTexture(n)}function uf(e=4,t={}){const n=cf(e),o=lf(n),s={maxAnisotropy:n,isMobile:t.isMobile,resolutionScale:t.resolutionScale},r=Qm(s),a={...o,panelTextures:r,dispose(){o.brushedNormal.dispose(),o.brushedRoughness.dispose(),o.circuitBump.dispose(),o.octSlice.dispose(),o.particle.dispose();for(const i of Object.values(r))i.dispose()}};return t.renderer&&df(t.renderer,a),a}const ca=45,pf=30,Ss=.032,ci=16;function Rr(e){return e<0?0:e>1?1:e}function Ts(e,t,n){const o=t-e;if(o===0)return n>=t?1:0;const s=Rr((n-e)/o);return s*s*(3-2*s)}function Ci(e,t,n){const o=t-e;if(o===0)return n>=t?1:0;const s=Rr((n-e)/o);return s*s*s*(s*(s*6-15)+10)}function At(e,t,n){return e+(t-e)*n}function Sc(e,t,n,o){o.x=At(e.x,t.x,n),o.y=At(e.y,t.y,n),o.z=At(e.z,t.z,n),o.lookX=At(e.lookX,t.lookX,n),o.lookY=At(e.lookY,t.lookY,n),o.lookZ=At(e.lookZ,t.lookZ,n)}function da(e,t,n,o,s){switch(e){case 0:{const r=Ci(.06,.21,t);o?(s.x=0,s.y=At(.15,.28,r)+Math.sin(n*.45)*.02,s.z=At(6.4,7.1,r)):(s.x=At(0,.2,r),s.y=At(.12,.22,r)+Math.sin(n*.45)*.025,s.z=At(6.85,7.45,r)),s.lookX=0,s.lookY=o?.08:.04,s.lookZ=0;return}case 1:{const r=Ts(ro[0],ro[1],t);s.x=0,s.y=.05,s.z=o?At(8.4,8.1,r):At(7.25,7.05,r),s.lookX=0,s.lookY=o?.05:0,s.lookZ=0;return}case 2:{const r=Ts(ro[1],ro[2],t);s.x=At(-.55,.48,r),s.y=o?At(.45,.72,r):At(-.28,.25,r),s.z=o?At(6.7,6.3,r):At(6.2,5.85,r),s.lookX=o?0:-.1,s.lookY=o?-.16:.04,s.lookZ=0;return}case 3:{const r=Ts(ro[2],ro[3],t);s.x=o?At(.24,-.18,r):0,s.y=o?2.1:2.18,s.z=o?9.5:7.35,s.lookX=o?0:-.52,s.lookY=o?-.4:-.2,s.lookZ=0;return}case 4:{const r=Ts(ro[3],ro[4],t);s.x=0,s.y=o?.18:At(.08,.16,r),s.z=o?7.6:At(6.85,6.55,r),s.lookX=o?0:.14,s.lookY=o?.12:.02,s.lookZ=0;return}case 5:{const r=Ts(ro[4],ro[5],t),a=Math.sin((1-r)*Math.PI*.5)*.45;s.x=a,s.y=At(-.12,.22,r),s.z=o?At(8.4,8.8,r):At(7.1,7.6,r),s.lookX=0,s.lookY=o?-.3:-.26,s.lookZ=0;return}default:{const r=Ts(ro[5],1,t);s.x=0,s.y=o?1.55:At(1.05,.62,r),s.z=o?7.5:At(6,5.4,r),s.lookX=0,s.lookY=o?-.35:-.02,s.lookZ=0;return}}}function ua(){return new Promise(e=>{if(typeof document<"u"&&document.hidden){window.setTimeout(e,0);return}window.requestAnimationFrame(()=>e())})}class Tc{constructor(t,n={}){Fe(this,"canvas");Fe(this,"callbacks");Fe(this,"scene",new _c);Fe(this,"camera",new dd(42,1,.1,80));Fe(this,"raycaster",new ud);Fe(this,"pointerNdc",new R);Fe(this,"hitScratch",[]);Fe(this,"pointer",{x:0,y:0,smoothX:0,smoothY:0,active:!1});Fe(this,"renderer",null);Fe(this,"renderTarget",null);Fe(this,"composer",null);Fe(this,"renderPass",null);Fe(this,"bloomPass",null);Fe(this,"transitionPostPass",null);Fe(this,"outputPass",null);Fe(this,"studioRig",null);Fe(this,"textures",null);Fe(this,"assemblies",[]);Fe(this,"sceneAssemblies",[]);Fe(this,"bridgeAssembly",null);Fe(this,"onlyChudsAssembly",null);Fe(this,"galleryAssembly",null);Fe(this,"capturedIsMobile",null);Fe(this,"interactiveMeshes",[]);Fe(this,"progress",0);Fe(this,"targetProgress",0);Fe(this,"progressVelocity",0);Fe(this,"scrollVelocity",0);Fe(this,"elapsedTime",0);Fe(this,"lastTimestamp",0);Fe(this,"rafId",0);Fe(this,"paused",!1);Fe(this,"disposed",!1);Fe(this,"initialized",!1);Fe(this,"renderNeeded",!0);Fe(this,"isMobile",!1);Fe(this,"viewportWidth",0);Fe(this,"viewportHeight",0);Fe(this,"currentDpr",0);Fe(this,"canvasRect",null);Fe(this,"bloomEnabled",!0);Fe(this,"qualityTier",0);Fe(this,"currentFps",60);Fe(this,"frameDeltaRing",new Float64Array(ca));Fe(this,"frameRingIndex",0);Fe(this,"frameRingCount",0);Fe(this,"frameDeltaSum",0);Fe(this,"hoverRaycastPending",!1);Fe(this,"pointerHoveredIndex",-1);Fe(this,"pointerHoveredProjectId",null);Fe(this,"uiHoveredIndex",-1);Fe(this,"onlyChudsHoveredIndex",-1);Fe(this,"currentPose",{x:0,y:.12,z:6.85,lookX:0,lookY:.04,lookZ:0});Fe(this,"blendPoseScratch",{x:0,y:.12,z:6.85,lookX:0,lookY:.04,lookZ:0});Fe(this,"cameraLookCurrent",new ue(0,0,0));Fe(this,"handlePointerLeave",()=>{this.hoverRaycastPending=!1,this.clearPointerHover()});Fe(this,"handleCanvasClick",t=>{var o,s;if(this.disposed||!this.galleryAssembly||this.progress<Zr||this.progress>Qr)return;const n=this.pickGalleryPanelAtClient(t.clientX,t.clientY);n&&((s=(o=this.callbacks).onPanelSelect)==null||s.call(o,n.projectId))});this.canvas=t,this.callbacks=n,this.isMobile=typeof window<"u"&&window.innerWidth<768,this.camera.position.set(0,this.isMobile?.15:.12,this.isMobile?6.4:6.85),this.camera.lookAt(0,0,0)}static isWebGLAvailable(){try{const t=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(t.getContext("webgl2")||t.getContext("webgl")))}catch{return!1}}async init(){var x,P,E,A,N,_,$,j,X,Z;if(this.initialized||this.disposed)return;const t=Math.max(1,this.canvas.clientWidth||window.innerWidth),n=Math.max(1,this.canvas.clientHeight||window.innerHeight);this.isMobile=window.innerWidth<768;const o=this.computeTargetDpr();Pc.enabled=!0;const s=new pd({canvas:this.canvas,antialias:!1,powerPreference:"high-performance",alpha:!1});if(s.outputColorSpace=Ys,s.toneMapping=Ec,s.toneMappingExposure=1.12,s.setPixelRatio(o),s.setSize(t,n,!1),s.shadowMap.enabled=!1,this.renderer=s,(P=(x=this.callbacks).onLoadProgress)==null||P.call(x,15,"Renderer"),await ua(),this.disposed||(this.studioRig=Lm(s,this.scene),(A=(E=this.callbacks).onLoadProgress)==null||A.call(E,40,"Studio PMREM"),await ua(),this.disposed)||(this.textures=uf(),(_=(N=this.callbacks).onLoadProgress)==null||_.call(N,65,"Procedural PBR & Gallery Plates"),await ua(),this.disposed))return;const r=qp(this.textures),a=lp(this.textures),i=fh(this.textures),u=Wh(this.textures),c=Eh(this.textures),d=kp(this.textures),m=Np(this.textures),p=Cm(this.textures);this.onlyChudsAssembly=c,this.galleryAssembly=d,this.interactiveMeshes=d.getInteractiveMeshes(),this.sceneAssemblies=[r,a,i,u,c,d,m],this.bridgeAssembly=p,this.assemblies=[r,a,i,u,c,d,m,p];for(let O=0;O<this.assemblies.length;O++)this.scene.add(this.assemblies[O].group);const l=Math.max(1,Math.floor(t*o)),h=Math.max(1,Math.floor(n*o));let f;try{const O=s.capabilities.isWebGL2&&!this.isMobile?4:0,te=new vr(l,h,{type:yr,samples:O});f=new Pl(s,te),this.renderTarget=te}catch{this.renderTarget=null,f=new Pl(s)}const y=new Ou(this.scene,this.camera),g=Math.max(1,Math.floor(l*.5)),w=Math.max(1,Math.floor(h*.5)),v=new js(new R(g,w),.24,.42,.88),b=v.setSize.bind(v);v.setSize=(O,te)=>{const z=Math.max(1,Math.floor(O*.5)),M=Math.max(1,Math.floor(te*.5));v.resolution.set(z,M),b(z,M)};const S=Em(),T=new Bu;if(f.addPass(y),f.addPass(v),f.addPass(S),f.addPass(T),this.composer=f,this.renderPass=y,this.bloomPass=v,this.transitionPostPass=S,this.outputPass=T,this.canvas.addEventListener("pointerleave",this.handlePointerLeave),this.canvas.addEventListener("click",this.handleCanvasClick),(j=($=this.callbacks).onLoadProgress)==null||j.call($,85,"3D Assemblies"),await ua(),!this.disposed){this.resize(),p.captureKeyframes(this.sceneAssemblies,this.isMobile),this.capturedIsMobile=this.isMobile,this.prewarmTexturesAndShaders(s),this.updateCamera(this.progress,this.isMobile),this.studioRig.updateAtmosphere(this.scene,this.progress,this.elapsedTime);for(let O=0;O<this.assemblies.length;O++)this.assemblies[O].update(this.progress,0,this.pointer,this.isMobile);this.renderNeeded=!0,this.renderFrame(),this.initialized=!0,(Z=(X=this.callbacks).onLoadProgress)==null||Z.call(X,100,"Ready"),this.paused||this.startLoop()}}setProgress(t){this.setTargetProgress(t,!0)}setTargetProgress(t,n=!1){var s,r;const o=Rr(Number.isFinite(t)?t:0);if(this.targetProgress=o,n){const a=this.progress;this.progress=o,this.progressVelocity=0,this.scrollVelocity=0,this.renderNeeded=!0,this.syncHoverWindows(a,o),(r=(s=this.callbacks).onProgressUpdate)==null||r.call(s,this.progress,0);return}(Math.abs(o-this.progress)>1e-5||Math.abs(this.progressVelocity)>1e-4)&&(this.renderNeeded=!0)}setPointer(t,n,o){const s=Number.isFinite(t)?Math.max(-1,Math.min(1,t)):0,r=Number.isFinite(n)?Math.max(-1,Math.min(1,n)):0,a=s!==this.pointer.x||r!==this.pointer.y||o!==this.pointer.active;if(this.pointer.x=s,this.pointer.y=r,this.pointer.active=o,a&&(this.renderNeeded=!0),!o){this.hoverRaycastPending=!1,this.clearPointerHover();return}a&&this.progress>=Zr&&this.progress<=Qr&&(this.hoverRaycastPending=!0)}setHoveredPanelFromUI(t){if(this.uiHoveredIndex=t,this.renderNeeded=!0,!this.galleryAssembly)return;const n=t>=0?t:this.pointerHoveredIndex;this.galleryAssembly.setHoveredIndex(n)}setHoveredOnlyChudsNode(t){this.onlyChudsHoveredIndex=t,this.renderNeeded=!0,this.onlyChudsAssembly&&this.onlyChudsAssembly.setHoveredNode(t)}resize(){if(this.disposed||!this.renderer)return;const t=Math.max(1,this.canvas.clientWidth||window.innerWidth),n=Math.max(1,this.canvas.clientHeight||window.innerHeight);this.isMobile=window.innerWidth<768;const o=this.computeTargetDpr();this.canvasRect=this.canvas.getBoundingClientRect(),!(t===this.viewportWidth&&n===this.viewportHeight&&o===this.currentDpr)&&(this.viewportWidth=t,this.viewportHeight=n,this.currentDpr=o,this.camera.aspect=t/n,this.camera.fov=this.isMobile?48:42,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(o),this.renderer.setSize(t,n,!1),this.composer&&(this.composer.setPixelRatio(o),this.composer.setSize(t,n)),this.initialized&&this.bridgeAssembly&&this.capturedIsMobile!==this.isMobile&&(this.bridgeAssembly.captureKeyframes(this.sceneAssemblies,this.isMobile),this.capturedIsMobile=this.isMobile),this.renderNeeded=!0)}setPaused(t){if(this.paused=t,t){this.rafId!==0&&(window.cancelAnimationFrame(this.rafId),this.rafId=0);return}this.initialized&&!this.disposed&&this.rafId===0&&(this.lastTimestamp=performance.now(),this.renderNeeded=!0,this.startLoop())}getFPS(){return this.currentFps}dispose(){var t,n,o,s,r,a,i,u,c;if(!this.disposed){this.disposed=!0,this.rafId!==0&&(window.cancelAnimationFrame(this.rafId),this.rafId=0),this.canvas.removeEventListener("pointerleave",this.handlePointerLeave),this.canvas.removeEventListener("click",this.handleCanvasClick),this.canvas.style.cursor="";for(let d=0;d<this.assemblies.length;d++)this.scene.remove(this.assemblies[d].group),this.assemblies[d].dispose();this.assemblies=[],this.sceneAssemblies=[],this.bridgeAssembly=null,this.onlyChudsAssembly=null,this.galleryAssembly=null,this.capturedIsMobile=null,this.interactiveMeshes=[],(t=this.studioRig)==null||t.dispose(),this.studioRig=null,(n=this.textures)==null||n.dispose(),this.textures=null,(o=this.renderPass)==null||o.dispose(),(s=this.bloomPass)==null||s.dispose(),(r=this.transitionPostPass)==null||r.dispose(),(a=this.outputPass)==null||a.dispose(),(i=this.renderTarget)==null||i.dispose(),(u=this.composer)==null||u.dispose(),this.renderPass=null,this.bloomPass=null,this.transitionPostPass=null,this.outputPass=null,this.renderTarget=null,this.composer=null,(c=this.renderer)==null||c.dispose(),this.renderer=null}}syncHoverWindows(t,n){var a;n>=Zr&&n<=Qr?this.pointer.active&&t!==n&&(this.hoverRaycastPending=!0):(this.hoverRaycastPending=!1,this.clearPointerHover());const s=t>=ml&&t<=fl,r=n>=ml&&n<=fl;s&&!r&&this.onlyChudsHoveredIndex!==-1&&(this.onlyChudsHoveredIndex=-1,(a=this.onlyChudsAssembly)==null||a.setHoveredNode(-1))}computeTargetDpr(){if(this.qualityTier>=2)return 1;const t=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches,n=this.isMobile||t;return Math.min(window.devicePixelRatio||1,n?1.5:2)}prewarmTexturesAndShaders(t){var o;if(this.textures){t.initTexture(this.textures.brushedNormal),t.initTexture(this.textures.brushedRoughness),t.initTexture(this.textures.circuitBump),t.initTexture(this.textures.octSlice),t.initTexture(this.textures.particle);const s=Object.values(this.textures.panelTextures);for(let r=0;r<s.length;r++)t.initTexture(s[r])}const n=[];this.scene.traverse(s=>{n.push({node:s,visible:s.visible}),s.visible=!0}),this.transitionPostPass&&(this.transitionPostPass.enabled=!0);try{this.updateCamera(this.progress,this.isMobile),(o=this.studioRig)==null||o.updateAtmosphere(this.scene,this.progress,0),t.compile(this.scene,this.camera),this.composer?this.composer.render():t.render(this.scene,this.camera)}finally{this.transitionPostPass&&(this.transitionPostPass.enabled=!1);for(let s=0;s<n.length;s++)n[s].node.visible=n[s].visible;for(let s=0;s<this.assemblies.length;s++)this.assemblies[s].update(this.progress,0,this.pointer,this.isMobile)}}startLoop(){this.lastTimestamp=performance.now();const t=n=>{if(this.disposed||this.paused){this.rafId=0;return}if(typeof document<"u"&&document.hidden){this.lastTimestamp=n,this.rafId=window.requestAnimationFrame(t);return}const o=Math.max(1,n-this.lastTimestamp);this.lastTimestamp=n;const s=Math.min(o/1e3,.05);this.elapsedTime+=s,this.recordPerformanceSample(o),this.stepSimulation(s),this.renderFrame(),this.rafId=window.requestAnimationFrame(t)};this.rafId=window.requestAnimationFrame(t)}resetQualityWindow(){this.frameRingIndex=0,this.frameRingCount=0,this.frameDeltaSum=0}recordPerformanceSample(t){var o,s;if(t>250)return;this.frameRingCount<ca?(this.frameDeltaRing[this.frameRingIndex]=t,this.frameDeltaSum+=t,this.frameRingCount++):(this.frameDeltaSum-=this.frameDeltaRing[this.frameRingIndex],this.frameDeltaRing[this.frameRingIndex]=t,this.frameDeltaSum+=t),this.frameRingIndex=(this.frameRingIndex+1)%ca;const n=this.frameDeltaSum/this.frameRingCount;if(this.currentFps=n>0?Math.min(144,Math.round(1e3/n)):60,this.frameRingCount>=ca&&n>pf){if(this.qualityTier===0)this.qualityTier=1,this.bloomEnabled=!1,this.bloomPass&&(this.bloomPass.enabled=!1),this.transitionPostPass&&(this.transitionPostPass.enabled=!1),(o=this.bridgeAssembly)==null||o.setQualityTier(this.qualityTier),this.resetQualityWindow();else if(this.qualityTier===1){this.qualityTier=2,this.currentDpr=1;const r=this.viewportWidth||Math.max(1,this.canvas.clientWidth||window.innerWidth),a=this.viewportHeight||Math.max(1,this.canvas.clientHeight||window.innerHeight);this.renderer&&(this.renderer.setPixelRatio(1),this.renderer.setSize(r,a,!1)),this.composer&&(this.composer.setPixelRatio(1),this.composer.setSize(r,a)),(s=this.bridgeAssembly)==null||s.setQualityTier(this.qualityTier),this.resetQualityWindow()}}}stepSimulation(t){var u,c,d,m;const n=this.progress,o=this.progress-this.targetProgress;if(Math.abs(o)<1e-5&&Math.abs(this.progressVelocity)<1e-4)this.progress=this.targetProgress,this.progressVelocity=0;else{const p=Math.exp(-ci*t),l=(this.progressVelocity+ci*o)*t;this.progressVelocity=(this.progressVelocity-ci*l)*p,this.progress=Rr(this.targetProgress+(o+l)*p)}this.scrollVelocity=Math.abs(this.progress-n)/Math.max(t,.001),this.progress!==n&&this.syncHoverWindows(n,this.progress),(c=(u=this.callbacks).onProgressUpdate)==null||c.call(u,this.progress,this.scrollVelocity);const s=1-Math.exp(-t*8.5),r=this.pointer.active?this.pointer.x:0,a=this.pointer.active?this.pointer.y:0;this.pointer.smoothX=At(this.pointer.smoothX,r,s),this.pointer.smoothY=At(this.pointer.smoothY,a,s),(d=this.studioRig)==null||d.updatePointer(this.pointer.smoothX,this.pointer.smoothY),(m=this.studioRig)==null||m.updateAtmosphere(this.scene,this.progress,this.elapsedTime),this.updateCamera(this.progress,this.isMobile);const i=wi(this.progress);if(this.bloomPass&&this.bloomEnabled){const p=.24+i*.24;Math.abs(p-this.bloomPass.strength)>.001&&(this.bloomPass.strength=p)}if(this.transitionPostPass){const p=i>.002&&!this.paused&&this.qualityTier===0;this.transitionPostPass.enabled=p,p&&(this.transitionPostPass.uniforms.uEnergy.value=i,this.transitionPostPass.uniforms.uVelocity.value=this.scrollVelocity,this.transitionPostPass.uniforms.uTime.value=this.elapsedTime,this.transitionPostPass.uniforms.uAspect.value=this.camera.aspect)}for(let p=0;p<this.assemblies.length;p++)this.assemblies[p].update(this.progress,this.elapsedTime,this.pointer,this.isMobile);this.hoverRaycastPending&&(this.hoverRaycastPending=!1,this.updateHoverFromPointerNdc()),this.renderNeeded=!0}renderFrame(){!this.renderNeeded||!this.renderer||this.disposed||this.paused||this.initialized&&typeof document<"u"&&document.hidden||(this.bloomEnabled&&this.composer?this.composer.render():this.renderer.render(this.scene,this.camera),this.renderNeeded=!1)}evaluateScenePose(t,n){for(let o=0;o<ro.length;o++){const s=ro[o];if(t<=s){if(da(o,t,this.elapsedTime,n,this.currentPose),o<ro.length-1&&t>s-Ss){const r=Ci(s-Ss,s+Ss,t);da(o+1,t,this.elapsedTime,n,this.blendPoseScratch),Sc(this.currentPose,this.blendPoseScratch,r,this.currentPose)}else if(o>0){const r=ro[o-1];if(t<r+Ss){const a=Ci(r-Ss,r+Ss,t);da(o-1,t,this.elapsedTime,n,this.blendPoseScratch),Sc(this.blendPoseScratch,this.currentPose,a,this.currentPose)}}return}}da(ro.length-1,t,this.elapsedTime,n,this.currentPose)}updateCamera(t,n){this.evaluateScenePose(t,n);const o=wi(t),r=(n?48:42)+o*(n?1.6:2.8);Math.abs(r-this.camera.fov)>1e-4&&(this.camera.fov=r,this.camera.updateProjectionMatrix());const a=1-o*.68,i=this.pointer.smoothX*.16*a,u=this.pointer.smoothY*.1*a,c=o*(n?.28:.42);this.camera.position.set(this.currentPose.x+i,this.currentPose.y+u,this.currentPose.z+c),this.cameraLookCurrent.set(this.currentPose.lookX,this.currentPose.lookY,this.currentPose.lookZ);const d=zi(t),m=Rr(this.scrollVelocity*14),p=d?Math.sign(d.bridge.torsion)*Math.sin(d.localT*Math.PI)*.02*m:0;this.camera.up.set(Math.sin(p),Math.cos(p),0),this.camera.lookAt(this.cameraLookCurrent)}pickGalleryPanelFromNdc(t,n){if(!this.galleryAssembly||this.interactiveMeshes.length===0||(this.pointerNdc.set(t,n),this.raycaster.setFromCamera(this.pointerNdc,this.camera),this.hitScratch.length=0,this.raycaster.intersectObjects(this.interactiveMeshes,!1,this.hitScratch),this.hitScratch.length===0))return null;const o=this.hitScratch[0].object.userData;return typeof o.projectId!="string"||typeof o.panelIndex!="number"?null:{projectId:o.projectId,panelIndex:o.panelIndex}}pickGalleryPanelAtClient(t,n){const o=this.canvasRect??(this.canvasRect=this.canvas.getBoundingClientRect());if(o.width<=0||o.height<=0)return null;const s=(t-o.left)/o.width*2-1,r=-((n-o.top)/o.height)*2+1;return this.pickGalleryPanelFromNdc(s,r)}updateHoverFromPointerNdc(){var n,o;if(this.disposed||!this.galleryAssembly||!this.pointer.active)return;if(this.progress<Zr||this.progress>Qr){this.clearPointerHover();return}const t=this.pickGalleryPanelFromNdc(this.pointer.x,this.pointer.y);if(t){this.canvas.style.cursor!=="pointer"&&(this.canvas.style.cursor="pointer"),(t.panelIndex!==this.pointerHoveredIndex||t.projectId!==this.pointerHoveredProjectId)&&(this.pointerHoveredIndex=t.panelIndex,this.pointerHoveredProjectId=t.projectId,this.galleryAssembly.setHoveredIndex(t.panelIndex),(o=(n=this.callbacks).onPanelHover)==null||o.call(n,t.projectId,t.panelIndex));return}this.clearPointerHover()}clearPointerHover(){var t,n,o;this.canvas.style.cursor!==""&&(this.canvas.style.cursor=""),(this.pointerHoveredIndex!==-1||this.pointerHoveredProjectId!==null)&&(this.pointerHoveredIndex=-1,this.pointerHoveredProjectId=null,(t=this.galleryAssembly)==null||t.setHoveredIndex(this.uiHoveredIndex),(o=(n=this.callbacks).onPanelHover)==null||o.call(n,null,-1))}}$0.registerPlugin(Je);const hf=2*Math.PI*52;let di=null,xc=-1,Cc="";function A0(){return di||(di={loader:document.getElementById("loader"),percent:document.getElementById("loader-percent"),label:document.getElementById("loader-label"),arc:document.getElementById("loader-arc")}),di}function pa(e,t){const n=Math.max(0,Math.min(100,Math.round(e))),o=A0();if(n!==xc&&(xc=n,o.percent&&(o.percent.textContent=String(n).padStart(3,"0")),o.arc)){const s=hf*(1-n/100);o.arc.setAttribute("stroke-dashoffset",s.toFixed(2))}t!==Cc&&(Cc=t,o.label&&(o.label.textContent=t))}function Ac(){const{loader:e}=A0();e&&e.classList.add("is-loaded")}function mf(e){for(let t=0;t<qt.length;t++){const n=qt[t];if(e>=n.start&&(e<n.end||t===qt.length-1))return t}return 0}async function ff(){var L;const e=document.documentElement,t=document.getElementById("film-stage"),n=document.getElementById("film-hud"),o=document.getElementById("film-fallback"),s=document.getElementById("webgl-canvas"),r=document.getElementById("cv"),a=document.getElementById("project-modal-root"),i=document.getElementById("cv-modal-root"),u=document.getElementById("site-chrome");if(!t||!n||!o||!r||!a){Ac();return}const c=window.matchMedia("(prefers-reduced-motion: reduce)"),d=c.matches,m=Tc.isWebGLAvailable(),p=!d&&m&&s!==null;d&&e.classList.add("reduced-motion"),m||e.classList.add("no-webgl");let l=0,h=-1,f=null,y=!1,g=null,w=null;const v=Jd(a),b=i?Bd(i):null;uu(n,o,{onSelectWork:k=>v.open(k),onHoverWork:k=>{h=k,g==null||g.setHoveredPanelFromUI(k),Jn(l,h)},onOnlyChudsSelect:k=>v.open(k),onOnlyChudsHover:k=>{g==null||g.setHoveredOnlyChudsNode(k)},onChapterJump:k=>{const B=Math.max(0,Math.min(1,Number.isFinite(k)?k:0)),re=c.matches?"auto":"smooth";if(w){const se=w.start+B*(w.end-w.start);window.scrollTo({top:Math.max(0,se),behavior:re});return}const H=Math.max(0,t.offsetHeight-window.innerHeight),q=t.getBoundingClientRect().top+window.scrollY;window.scrollTo({top:Math.max(0,q+B*H),behavior:re})}}),Ru(r),Ud(r,k=>v.open(k),()=>b==null?void 0:b.open());const T=document.getElementById("skip-to-cv"),x=document.getElementById("back-to-film"),P=document.getElementById("print-cv-top"),E=document.getElementById("replay-film-btn"),A=()=>{const k=c.matches?"auto":"smooth",B=Math.max(0,r.getBoundingClientRect().top+window.scrollY);window.scrollTo({top:B,behavior:k})},N=()=>{const k=c.matches?"auto":"smooth";window.scrollTo({top:0,behavior:k})},_=async()=>{await Promise.all(Array.from(document.images).map(k=>(k.loading="eager",k.complete?typeof k.decode=="function"?k.decode().catch(()=>{}):Promise.resolve():new Promise(B=>{k.addEventListener("load",()=>{typeof k.decode=="function"?k.decode().catch(()=>{}).finally(B):B()},{once:!0}),k.addEventListener("error",()=>B(),{once:!0})}))))};T==null||T.addEventListener("click",A),x==null||x.addEventListener("click",N),E==null||E.addEventListener("click",N),P==null||P.addEventListener("click",()=>{b==null||b.open()}),window.addEventListener("beforeprint",()=>{_()});let $=!1,j=-1/0;const X=()=>{const k=performance.now();$||k-j<250||($=!0,requestAnimationFrame(()=>{$=!1,j=performance.now(),Je.refresh()}))};window.addEventListener("afterprint",X),window.matchMedia("print").addEventListener("change",k=>{k.matches||X()}),pa(12,"Loading typography…");const Z=((L=document.fonts)==null?void 0:L.ready)??Promise.resolve();if(p&&s){g=new Tc(s,{onLoadProgress:(k,B)=>{pa(Math.max(15,k),B)},onPanelSelect:k=>{v.open(k)},onPanelHover:(k,B)=>{f=k,h=B,Jn(l,h)},onProgressUpdate:k=>{l=k,Jn(k,h)}});try{await Promise.all([g.init(),Z])}catch{g.dispose(),g=null,e.classList.add("no-webgl")}}else await Z,pa(100,"Ready");if(window.__PORTFOLIO_STATE__=()=>({progress:l,activeScene:mf(l),fps:g?g.getFPS():60,webglActive:g!==null,reducedMotion:d,paused:y,hoveredPanel:f}),Jn(0,-1),g){g.setProgress(0);let k=0,B=0,re=0;const H=()=>{if(k=0,!g||y)return;const me=B/Math.max(1,window.innerWidth)*2-1,ve=-(re/Math.max(1,window.innerHeight)*2-1);g.setPointer(me,ve,!0)},q=me=>{me.pointerType==="touch"||!g||y||(B=me.clientX,re=me.clientY,k===0&&(k=requestAnimationFrame(H)))},se=()=>{k!==0&&(cancelAnimationFrame(k),k=0),g==null||g.setPointer(0,0,!1)};window.addEventListener("pointermove",q,{passive:!0}),e.addEventListener("pointerleave",se,{passive:!0}),window.addEventListener("blur",se)}if(w=Je.create({trigger:t,start:"top top",end:"bottom bottom",scrub:!0,invalidateOnRefresh:!0,onUpdate:k=>{g?g.setTargetProgress(k.progress):(l=k.progress,Jn(l,h))},onRefresh:k=>{l=k.progress,g?g.setTargetProgress(k.progress,!0):Jn(l,h)}}),g){let k=!1;const B=()=>{const q=k||document.hidden||v.isOpen()||!!(b!=null&&b.isOpen());q!==y&&(y=q,g==null||g.setPaused(q))};new IntersectionObserver(q=>{for(const se of q)k=!se.isIntersecting;B()},{threshold:0}).observe(t),document.addEventListener("visibilitychange",B);const H=new MutationObserver(B);H.observe(a,{attributes:!0,attributeFilter:["data-modal-open"]}),i&&H.observe(i,{attributes:!0,attributeFilter:["data-modal-open"]}),B()}const O=window.matchMedia("(pointer: coarse)");let te=window.innerWidth,z=window.innerHeight,M;window.addEventListener("resize",()=>{M!==void 0&&window.clearTimeout(M),M=window.setTimeout(()=>{M=void 0;const k=window.innerWidth,B=window.innerHeight,re=O.matches;Math.abs(k-te)<2&&Math.abs(B-z)<110&&re||(te=k,z=B,g==null||g.resize(),Je.refresh())},150)});let ne=null;new IntersectionObserver(k=>{for(const B of k){const re=B.isIntersecting;re!==ne&&(ne=re,u==null||u.classList.toggle("is-cv-mode",re))}},{rootMargin:"-8% 0px -82% 0px",threshold:0}).observe(r),requestAnimationFrame(()=>{pa(100,"Ready"),Ac(),Je.refresh()})}ff();
