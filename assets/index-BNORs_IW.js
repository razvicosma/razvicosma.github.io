var md=Object.defineProperty;var fd=(e,t,o)=>t in e?md(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var Ee=(e,t,o)=>fd(e,typeof t!="symbol"?t+"":t,o);import{g as gd}from"./vendor-gsap-DdEiTQuA.js";import{M as re,O as vd,B as uo,F as ps,S as Dt,U as Ga,V as F,W as kr,H as Ir,N as yd,C as bd,R as Md,a as Kc,b as wd,L as Sd,c as Td,d as xd,A as Jc,e as Ad,f as Cd,g as Pd,h as G,i as me,j as Eo,k as En,l as _e,G as vt,m as Jo,n as Ne,o as ko,I as Nt,p as vn,T as kn,q as e0,r as yn,s as to,P as Do,t as Ed,u as Qs,v as sr,w as vs,x as qt,E as Pt,y as Wr,z as hs,D as Vn,J as vo,K as t0,Q as Ua,X as Co,Y as en,Z as $r,_ as cl,$ as Wi,a0 as kd,a1 as Id,a2 as In,a3 as o0,a4 as Ks,a5 as dl,a6 as Ss,a7 as ul,a8 as _d,a9 as pl,aa as hl,ab as Rd,ac as n0,ad as Fd,ae as Dd,af as Js,ag as Vr,ah as $i,ai as Ld,aj as Nd,ak as s0,al as er,am as Bd,an as Od,ao as zd}from"./vendor-three-CONZNVFQ.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function o(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=o(s);fetch(s.href,r)}})();function Gd(e,t){for(var o=0;o<t.length;o++){var n=t[o];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,n.key,n)}}function Ud(e,t,o){return t&&Gd(e.prototype,t),e}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var co,Ra,Fo,zn,Gn,Ws,r0,ts,$s,a0,An,ln,i0,l0=function(){return co||typeof window<"u"&&(co=window.gsap)&&co.registerPlugin&&co},c0=1,Us=[],ct=[],bn=[],_r=Date.now,Ci=function(t,o){return o},Hd=function(){var t=$s.core,o=t.bridge||{},n=t._scrollers,s=t._proxies;n.push.apply(n,ct),s.push.apply(s,bn),ct=n,bn=s,Ci=function(a,i){return o[a](i)}},Un=function(t,o){return~bn.indexOf(t)&&bn[bn.indexOf(t)+1][o]},Rr=function(t){return!!~a0.indexOf(t)},wo=function(t,o,n,s,r){return t.addEventListener(o,n,{passive:s!==!1,capture:!!r})},bo=function(t,o,n,s){return t.removeEventListener(o,n,!!s)},ta="scrollLeft",oa="scrollTop",Pi=function(){return An&&An.isPressed||ct.cache++},Ha=function(t,o){var n=function s(r){if(r||r===0){c0&&Fo.history.scrollRestoration!=="manual"&&(Fo.history.scrollRestoration="manual");var a=An&&An.isPressed;r=s.v=Math.round(r)||(An&&An.iOS?1:0),t(r),s.cacheID=ct.cache,a&&Ci("ss",r)}else(o||ct.cache!==s.cacheID||Ci("ref"))&&(s.cacheID=ct.cache,s.v=t());return s.v+s.offset};return n.offset=0,t&&n},Io={s:ta,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Ha(function(e){return arguments.length?Fo.scrollTo(e,eo.sc()):Fo.pageXOffset||zn[ta]||Gn[ta]||Ws[ta]||0})},eo={s:oa,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Io,sc:Ha(function(e){return arguments.length?Fo.scrollTo(Io.sc(),e):Fo.pageYOffset||zn[oa]||Gn[oa]||Ws[oa]||0})},Ro=function(t,o){return(o&&o._ctx&&o._ctx.selector||co.utils.toArray)(t)[0]||(typeof t=="string"&&co.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},Wd=function(t,o){for(var n=o.length;n--;)if(o[n]===t||o[n].contains(t))return!0;return!1},Yn=function(t,o){var n=o.s,s=o.sc;Rr(t)&&(t=zn.scrollingElement||Gn);var r=ct.indexOf(t),a=s===eo.sc?1:2;!~r&&(r=ct.push(t)-1),ct[r+a]||wo(t,"scroll",Pi);var i=ct[r+a],d=i||(ct[r+a]=Ha(Un(t,n),!0)||(Rr(t)?s:Ha(function(l){return arguments.length?t[n]=l:t[n]})));return d.target=t,i||(d.smooth=co.getProperty(t,"scrollBehavior")==="smooth"),d},Ei=function(t,o,n){var s=t,r=t,a=_r(),i=a,d=o||50,l=Math.max(500,d*3),u=function(m,f){var g=_r();f||g-a>d?(r=s,s=m,i=a,a=g):n?s+=m:s=r+(m-r)/(g-i)*(a-i)},h=function(){r=s=n?0:s,i=a=0},p=function(m){var f=i,g=r,y=_r();return(m||m===0)&&m!==s&&u(m),a===i||y-i>l?0:(s+(n?g:-g))/((n?y:a)-f)*1e3};return{update:u,reset:h,getVelocity:p}},dr=function(t,o){return o&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},ml=function(t){var o=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(o)>=Math.abs(n)?o:n},d0=function(){$s=co.core.globals().ScrollTrigger,$s&&$s.core&&Hd()},u0=function(t){return co=t||l0(),!Ra&&co&&typeof document<"u"&&document.body&&(Fo=window,zn=document,Gn=zn.documentElement,Ws=zn.body,a0=[Fo,zn,Gn,Ws],co.utils.clamp,i0=co.core.context||function(){},ts="onpointerenter"in Ws?"pointer":"mouse",r0=Yt.isTouch=Fo.matchMedia&&Fo.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Fo||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,ln=Yt.eventTypes=("ontouchstart"in Gn?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Gn?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return c0=0},500),Ra=1),$s||d0(),Ra};Io.op=eo;ct.cache=0;var Yt=(function(){function e(o){this.init(o)}var t=e.prototype;return t.init=function(n){Ra||u0(co)||console.warn("Please gsap.registerPlugin(Observer)"),$s||d0();var s=n.tolerance,r=n.dragMinimum,a=n.type,i=n.target,d=n.lineHeight,l=n.debounce,u=n.preventDefault,h=n.onStop,p=n.onStopDelay,c=n.ignore,m=n.wheelSpeed,f=n.event,g=n.onDragStart,y=n.onDragEnd,M=n.onDrag,v=n.onPress,b=n.onRelease,S=n.onRight,w=n.onLeft,T=n.onUp,A=n.onDown,P=n.onChangeX,C=n.onChangeY,R=n.onChange,k=n.onToggleX,D=n.onToggleY,H=n.onHover,z=n.onHoverEnd,W=n.onMove,N=n.ignoreCheck,ne=n.isNormalizer,$=n.onGestureStart,x=n.onGestureEnd,le=n.onWheel,Z=n.onEnable,L=n.onDisable,E=n.onClick,B=n.scrollSpeed,U=n.capture,V=n.allowClicks,q=n.lockAxis,ee=n.onLockAxis;this.target=i=Ro(i)||Gn,this.vars=n,c&&(c=co.utils.toArray(c)),s=s||1e-9,r=r||0,m=m||1,B=B||1,a=a||"wheel,touch,pointer",l=l!==!1,d||(d=parseFloat(Fo.getComputedStyle(Ws).lineHeight)||22);var fe,te,J,Y,ue,Re,Fe,I=this,qe=0,Qe=0,ht=n.passive||!u&&n.passive!==!1,xe=Yn(i,Io),rt=Yn(i,eo),Oe=xe(),ut=rt(),Je=~a.indexOf("touch")&&!~a.indexOf("pointer")&&ln[0]==="pointerdown",_=Rr(i),oe=i.ownerDocument||zn,Ue=[0,0,0],Ye=[0,0,0],Me=0,ce=function(){return Me=_r()},ze=function(ye,He){return(I.event=ye)&&c&&Wd(ye.target,c)||He&&Je&&ye.pointerType!=="touch"||N&&N(ye,He)},Q=function(){I._vx.reset(),I._vy.reset(),te.pause(),h&&h(I)},Ce=function(){var ye=I.deltaX=ml(Ue),He=I.deltaY=ml(Ye),X=Math.abs(ye)>=s,se=Math.abs(He)>=s;R&&(X||se)&&R(I,ye,He,Ue,Ye),X&&(S&&I.deltaX>0&&S(I),w&&I.deltaX<0&&w(I),P&&P(I),k&&I.deltaX<0!=qe<0&&k(I),qe=I.deltaX,Ue[0]=Ue[1]=Ue[2]=0),se&&(A&&I.deltaY>0&&A(I),T&&I.deltaY<0&&T(I),C&&C(I),D&&I.deltaY<0!=Qe<0&&D(I),Qe=I.deltaY,Ye[0]=Ye[1]=Ye[2]=0),(Y||J)&&(W&&W(I),J&&(g&&J===1&&g(I),M&&M(I),J=0),Y=!1),Re&&!(Re=!1)&&ee&&ee(I),ue&&(le(I),ue=!1),fe=0},De=function(ye,He,X){Ue[X]+=ye,Ye[X]+=He,I._vx.update(ye),I._vy.update(He),l?fe||(fe=requestAnimationFrame(Ce)):Ce()},Ge=function(ye,He){q&&!Fe&&(I.axis=Fe=Math.abs(ye)>Math.abs(He)?"x":"y",Re=!0),Fe!=="y"&&(Ue[2]+=ye,I._vx.update(ye,!0)),Fe!=="x"&&(Ye[2]+=He,I._vy.update(He,!0)),l?fe||(fe=requestAnimationFrame(Ce)):Ce()},et=function(ye){if(!ze(ye,1)){ye=dr(ye,u);var He=ye.clientX,X=ye.clientY,se=He-I.x,ae=X-I.y,we=I.isDragging;I.x=He,I.y=X,(we||(se||ae)&&(Math.abs(I.startX-He)>=r||Math.abs(I.startY-X)>=r))&&(J||(J=we?2:1),we||(I.isDragging=!0),Ge(se,ae))}},gt=I.onPress=function(Ae){ze(Ae,1)||Ae&&Ae.button||(I.axis=Fe=null,te.pause(),I.isPressed=!0,Ae=dr(Ae),qe=Qe=0,I.startX=I.x=Ae.clientX,I.startY=I.y=Ae.clientY,I._vx.reset(),I._vy.reset(),wo(ne?i:oe,ln[1],et,ht,!0),I.deltaX=I.deltaY=0,v&&v(I))},he=I.onRelease=function(Ae){if(!ze(Ae,1)){bo(ne?i:oe,ln[1],et,!0);var ye=!isNaN(I.y-I.startY),He=I.isDragging,X=He&&(Math.abs(I.x-I.startX)>3||Math.abs(I.y-I.startY)>3),se=dr(Ae);!X&&ye&&(I._vx.reset(),I._vy.reset(),u&&V&&co.delayedCall(.08,function(){if(_r()-Me>300&&!Ae.defaultPrevented){if(Ae.target.click)Ae.target.click();else if(oe.createEvent){var ae=oe.createEvent("MouseEvents");ae.initMouseEvent("click",!0,!0,Fo,1,se.screenX,se.screenY,se.clientX,se.clientY,!1,!1,!1,!1,0,null),Ae.target.dispatchEvent(ae)}}})),I.isDragging=I.isGesturing=I.isPressed=!1,h&&He&&!ne&&te.restart(!0),J&&Ce(),y&&He&&y(I),b&&b(I,X)}},de=function(ye){return ye.touches&&ye.touches.length>1&&(I.isGesturing=!0)&&$(ye,I.isDragging)},ge=function(){return(I.isGesturing=!1)||x(I)},Pe=function(ye){if(!ze(ye)){var He=xe(),X=rt();De((He-Oe)*B,(X-ut)*B,1),Oe=He,ut=X,h&&te.restart(!0)}},We=function(ye){if(!ze(ye)){ye=dr(ye,u),le&&(ue=!0);var He=(ye.deltaMode===1?d:ye.deltaMode===2?Fo.innerHeight:1)*m;De(ye.deltaX*He,ye.deltaY*He,0),h&&!ne&&te.restart(!0)}},ve=function(ye){if(!ze(ye)){var He=ye.clientX,X=ye.clientY,se=He-I.x,ae=X-I.y;I.x=He,I.y=X,Y=!0,h&&te.restart(!0),(se||ae)&&Ge(se,ae)}},je=function(ye){I.event=ye,H(I)},nt=function(ye){I.event=ye,z(I)},st=function(ye){return ze(ye)||dr(ye,u)&&E(I)};te=I._dc=co.delayedCall(p||.25,Q).pause(),I.deltaX=I.deltaY=0,I._vx=Ei(0,50,!0),I._vy=Ei(0,50,!0),I.scrollX=xe,I.scrollY=rt,I.isDragging=I.isGesturing=I.isPressed=!1,i0(this),I.enable=function(Ae){return I.isEnabled||(wo(_?oe:i,"scroll",Pi),a.indexOf("scroll")>=0&&wo(_?oe:i,"scroll",Pe,ht,U),a.indexOf("wheel")>=0&&wo(i,"wheel",We,ht,U),(a.indexOf("touch")>=0&&r0||a.indexOf("pointer")>=0)&&(wo(i,ln[0],gt,ht,U),wo(oe,ln[2],he),wo(oe,ln[3],he),V&&wo(i,"click",ce,!0,!0),E&&wo(i,"click",st),$&&wo(oe,"gesturestart",de),x&&wo(oe,"gestureend",ge),H&&wo(i,ts+"enter",je),z&&wo(i,ts+"leave",nt),W&&wo(i,ts+"move",ve)),I.isEnabled=!0,I.isDragging=I.isGesturing=I.isPressed=Y=J=!1,I._vx.reset(),I._vy.reset(),Oe=xe(),ut=rt(),Ae&&Ae.type&&gt(Ae),Z&&Z(I)),I},I.disable=function(){I.isEnabled&&(Us.filter(function(Ae){return Ae!==I&&Rr(Ae.target)}).length||bo(_?oe:i,"scroll",Pi),I.isPressed&&(I._vx.reset(),I._vy.reset(),bo(ne?i:oe,ln[1],et,!0)),bo(_?oe:i,"scroll",Pe,U),bo(i,"wheel",We,U),bo(i,ln[0],gt,U),bo(oe,ln[2],he),bo(oe,ln[3],he),bo(i,"click",ce,!0),bo(i,"click",st),bo(oe,"gesturestart",de),bo(oe,"gestureend",ge),bo(i,ts+"enter",je),bo(i,ts+"leave",nt),bo(i,ts+"move",ve),I.isEnabled=I.isPressed=I.isDragging=!1,L&&L(I))},I.kill=I.revert=function(){I.disable();var Ae=Us.indexOf(I);Ae>=0&&Us.splice(Ae,1),An===I&&(An=0)},Us.push(I),ne&&Rr(i)&&(An=I),I.enable(f)},Ud(e,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),e})();Yt.version="3.15.1";Yt.create=function(e){return new Yt(e)};Yt.register=u0;Yt.getAll=function(){return Us.slice()};Yt.getById=function(e){return Us.filter(function(t){return t.vars.id===e})[0]};l0()&&co.registerPlugin(Yt);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Te,Ls,lt,At,Vo,Tt,Vi,Wa,Yr,Fr,Sr,na,mo,qa,ki,xo,fl,gl,Ns,p0,ii,h0,To,Ii,m0,f0,Bn,_i,Yi,Vs,Xi,Hn,Ri,li,sa=1,go=Date.now,ci=go(),tn=0,Tr=0,vl=function(t,o,n){var s=$o(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+o+"Clamp"]=s,s?t.substr(6,t.length-7):t},yl=function(t,o){return o&&(!$o(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},$d=function e(){return Tr&&requestAnimationFrame(e)},bl=function(){return qa=1},Ml=function(){return qa=0},mn=function(t){return t},xr=function(t){return Math.round(t*1e5)/1e5||0},g0=function(){return typeof window<"u"},v0=function(){return Te||g0()&&(Te=window.gsap)&&Te.registerPlugin&&Te},ms=function(t){return!!~Vi.indexOf(t)},y0=function(t){return(t==="Height"?Xi:lt["inner"+t])||Vo["client"+t]||Tt["client"+t]},b0=function(t){return Un(t,"getBoundingClientRect")||(ms(t)?function(){return Ba.width=lt.innerWidth,Ba.height=Xi,Ba}:function(){return xn(t)})},Vd=function(t,o,n){var s=n.d,r=n.d2,a=n.a;return(a=Un(t,"getBoundingClientRect"))?function(){return a()[s]}:function(){return(o?y0(r):t["client"+r])||0}},Yd=function(t,o){return!o||~bn.indexOf(t)?b0(t):function(){return Ba}},gn=function(t,o){var n=o.s,s=o.d2,r=o.d,a=o.a;return Math.max(0,(n="scroll"+s)&&(a=Un(t,n))?a()-b0(t)()[r]:ms(t)?(Vo[n]||Tt[n])-y0(s):t[n]-t["offset"+s])},ra=function(t,o){for(var n=0;n<Ns.length;n+=3)(!o||~o.indexOf(Ns[n+1]))&&t(Ns[n],Ns[n+1],Ns[n+2])},$o=function(t){return typeof t=="string"},yo=function(t){return typeof t=="function"},Ar=function(t){return typeof t=="number"},os=function(t){return typeof t=="object"},ur=function(t,o,n){return t&&t.progress(o?0:1)&&n&&t.pause()},Ts=function(t,o,n){if(t.enabled){var s=t._ctx?t._ctx.add(function(){return o(t,n)}):o(t,n);s&&s.totalTime&&(t.callbackAnimation=s)}},xs=Math.abs,M0="left",w0="top",ji="right",Zi="bottom",cs="width",ds="height",Dr="Right",Lr="Left",Nr="Top",Br="Bottom",jt="padding",Qo="margin",tr="Width",qi="Height",Jt="px",Ko=function(t){return lt.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},Xd=function(t){var o=Ko(t).position;t.style.position=o==="absolute"||o==="fixed"?o:"relative"},wl=function(t,o){for(var n in o)n in t||(t[n]=o[n]);return t},xn=function(t,o){var n=o&&Ko(t)[ki]!=="matrix(1, 0, 0, 1, 0, 0)"&&Te.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),s=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),s},$a=function(t,o){var n=o.d2;return t["offset"+n]||t["client"+n]||0},S0=function(t){var o=[],n=t.labels,s=t.duration(),r;for(r in n)o.push(n[r]/s);return o},jd=function(t){return function(o){return Te.utils.snap(S0(t),o)}},Qi=function(t){var o=Te.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(s,r){return s-r});return n?function(s,r,a){a===void 0&&(a=.001);var i;if(!r)return o(s);if(r>0){for(s-=a,i=0;i<n.length;i++)if(n[i]>=s)return n[i];return n[i-1]}else for(i=n.length,s+=a;i--;)if(n[i]<=s)return n[i];return n[0]}:function(s,r,a){a===void 0&&(a=.001);var i=o(s);return!r||Math.abs(i-s)<a||i-s<0==r<0?i:o(r<0?s-t:s+t)}},Zd=function(t){return function(o,n){return Qi(S0(t))(o,n.direction)}},aa=function(t,o,n,s){return n.split(",").forEach(function(r){return t(o,r,s)})},so=function(t,o,n,s,r){return t.addEventListener(o,n,{passive:!s,capture:!!r})},no=function(t,o,n,s){return t.removeEventListener(o,n,!!s)},ia=function(t,o,n){n=n&&n.wheelHandler,n&&(t(o,"wheel",n),t(o,"touchmove",n))},Sl={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},la={toggleActions:"play",anticipatePin:0},Va={top:0,left:0,center:.5,bottom:1,right:1},Fa=function(t,o){if($o(t)){var n=t.indexOf("="),s=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(s*=o/100),t=t.substr(0,n-1)),t=s+(t in Va?Va[t]*o:~t.indexOf("%")?parseFloat(t)*o/100:parseFloat(t)||0)}return t},ca=function(t,o,n,s,r,a,i,d){var l=r.startColor,u=r.endColor,h=r.fontSize,p=r.indent,c=r.fontWeight,m=At.createElement("div"),f=ms(n)||Un(n,"pinType")==="fixed",g=t.indexOf("scroller")!==-1,y=f?Tt:n.tagName==="IFRAME"?n.contentDocument.body:n,M=t.indexOf("start")!==-1,v=M?l:u,b="border-color:"+v+";font-size:"+h+";color:"+v+";font-weight:"+c+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return b+="position:"+((g||d)&&f?"fixed;":"absolute;"),(g||d||!f)&&(b+=(s===eo?ji:Zi)+":"+(a+parseFloat(p))+"px;"),i&&(b+="box-sizing:border-box;text-align:left;width:"+i.offsetWidth+"px;"),m._isStart=M,m.setAttribute("class","gsap-marker-"+t+(o?" marker-"+o:"")),m.style.cssText=b,m.innerText=o||o===0?t+"-"+o:t,y.children[0]?y.insertBefore(m,y.children[0]):y.appendChild(m),m._offset=m["offset"+s.op.d2],Da(m,0,s,M),m},Da=function(t,o,n,s){var r={display:"block"},a=n[s?"os2":"p2"],i=n[s?"p2":"os2"];t._isFlipped=s,r[n.a+"Percent"]=s?-100:0,r[n.a]=s?"1px":0,r["border"+a+tr]=1,r["border"+i+tr]=0,r[n.p]=o+"px",Te.set(t,r)},it=[],Fi={},Xr,Tl=function(){return go()-tn>34&&(Xr||(Xr=requestAnimationFrame(_n)))},As=function(){(!To||!To.isPressed||To.startX>Tt.clientWidth)&&(ct.cache++,To?Xr||(Xr=requestAnimationFrame(_n)):_n(),tn||gs("scrollStart"),tn=go())},di=function(){f0=lt.innerWidth,m0=lt.innerHeight},Cr=function(t){ct.cache++,(t===!0||!mo&&!h0&&!At.fullscreenElement&&!At.webkitFullscreenElement&&(!Ii||f0!==lt.innerWidth||Math.abs(lt.innerHeight-m0)>lt.innerHeight*.25))&&Wa.restart(!0)},fs={},qd=[],T0=function e(){return no(ot,"scrollEnd",e)||is(!0)},gs=function(t){return fs[t]&&fs[t].map(function(o){return o()})||qd},Wo=[],x0=function(t){for(var o=0;o<Wo.length;o+=5)(!t||Wo[o+4]&&Wo[o+4].query===t)&&(Wo[o].style.cssText=Wo[o+1],Wo[o].getBBox&&Wo[o].setAttribute("transform",Wo[o+2]||""),Wo[o+3].uncache=1)},A0=function(){ct.cache++,ct.forEach(function(t){return yo(t)&&(t.rec=t())})},Ki=function(t,o){var n;for(xo=0;xo<it.length;xo++)n=it[xo],n&&(!o||n._ctx===o)&&(t?n.kill(1):n.revert(!0,!0));Hn=!0,o&&x0(o),o||gs("revert")},C0=function(t,o){ct.cache++,(o||!Ao)&&ct.forEach(function(n){return yo(n)&&n.cacheID++&&(n.rec=0)}),$o(t)&&(Yi=t,lt.history.scrollRestoration!==t&&(lt.history.scrollRestoration=t))},Ao,us=0,xl,Qd=function(){if(xl!==us){var t=xl=us;requestAnimationFrame(function(){return t===us&&is(!0)})}},P0=function(){Tt.appendChild(Vs),Xi=!To&&Vs.offsetHeight||lt.innerHeight,Tt.removeChild(Vs)},Al=function(t){return Yr(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(o){return o.style.display=t?"none":"block"})},is=function(t,o){if(Vo=At.documentElement,Tt=At.body,Vi=[lt,At,Vo,Tt],tn&&!t&&!Hn){so(ot,"scrollEnd",T0);return}P0(),Ao=ot.isRefreshing=!0,Hn||A0();var n=gs("refreshInit");p0&&ot.sort(),o||Ki(),ct.forEach(function(s){yo(s)&&(s.smooth&&(s.target.style.scrollBehavior="auto"),s(0))}),it.slice(0).forEach(function(s){return s.refresh()}),Hn=!1,it.forEach(function(s){if(s._subPinOffset&&s.pin){var r=s.vars.horizontal?"offsetWidth":"offsetHeight",a=s.pin[r];s.revert(!0,1),s.adjustPinSpacing(s.pin[r]-a),s.refresh()}}),Ri=1,Al(!0),it.forEach(function(s){var r=gn(s.scroller,s._dir),a=s.vars.end==="max"||s._endClamp&&s.end>r,i=s._startClamp&&s.start>=r;(a||i)&&s.setPositions(i?r-1:s.start,a?Math.max(i?r:s.start+1,r):s.end,!0)}),Al(!1),Ri=0,n.forEach(function(s){return s&&s.render&&s.render(-1)}),ct.forEach(function(s){yo(s)&&(s.smooth&&requestAnimationFrame(function(){return s.target.style.scrollBehavior="smooth"}),s.rec&&s(s.rec))}),C0(Yi,1),Wa.pause(),us++,Ao=2,_n(2),it.forEach(function(s){return yo(s.vars.onRefresh)&&s.vars.onRefresh(s)}),Ao=ot.isRefreshing=!1,gs("refresh")},Di=0,La=1,Or,_n=function(t){if(t===2||!Ao&&!Hn){ot.isUpdating=!0,Or&&Or.update(0);var o=it.length,n=go(),s=n-ci>=50,r=o&&it[0].scroll();if(La=Di>r?-1:1,Ao||(Di=r),s&&(tn&&!qa&&n-tn>200&&(tn=0,gs("scrollEnd")),Sr=ci,ci=n),La<0){for(xo=o;xo-- >0;)it[xo]&&it[xo].update(0,s);La=1}else for(xo=0;xo<o;xo++)it[xo]&&it[xo].update(0,s);ot.isUpdating=!1}Xr=0},Li=[M0,w0,Zi,ji,Qo+Br,Qo+Dr,Qo+Nr,Qo+Lr,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Na=Li.concat([cs,ds,"boxSizing","max"+tr,"max"+qi,"position",Qo,jt,jt+Nr,jt+Dr,jt+Br,jt+Lr]),Kd=function(t,o,n){Ys(n);var s=t._gsap;if(s.spacerIsNative)Ys(s.spacerState);else if(t._gsap.swappedIn){var r=o.parentNode;r&&(r.insertBefore(t,o),r.removeChild(o))}t._gsap.swappedIn=!1},ui=function(t,o,n,s){if(!t._gsap.swappedIn){for(var r=Li.length,a=o.style,i=t.style,d;r--;)d=Li[r],a[d]=n[d];a.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(a.display="inline-block"),i[Zi]=i[ji]="auto",a.flexBasis=n.flexBasis||"auto",a.overflow="visible",a.boxSizing="border-box",a[cs]=$a(t,Io)+Jt,a[ds]=$a(t,eo)+Jt,a[jt]=i[Qo]=i[w0]=i[M0]="0",Ys(s),i[cs]=i["max"+tr]=n[cs],i[ds]=i["max"+qi]=n[ds],i[jt]=n[jt],t.parentNode!==o&&(t.parentNode.insertBefore(o,t),o.appendChild(t)),t._gsap.swappedIn=!0}},Jd=/([A-Z])/g,Ys=function(t){if(t){var o=t.t.style,n=t.length,s=0,r,a;for((t.t._gsap||Te.core.getCache(t.t)).uncache=1;s<n;s+=2)a=t[s+1],r=t[s],a?o[r]=a:o[r]&&o.removeProperty(r.replace(Jd,"-$1").toLowerCase())}},da=function(t){for(var o=Na.length,n=t.style,s=[],r=0;r<o;r++)s.push(Na[r],n[Na[r]]);return s.t=t,s},eu=function(t,o,n){for(var s=[],r=t.length,a=n?8:0,i;a<r;a+=2)i=t[a],s.push(i,i in o?o[i]:t[a+1]);return s.t=t.t,s},Ba={left:0,top:0},Cl=function(t,o,n,s,r,a,i,d,l,u,h,p,c,m){yo(t)&&(t=t(d)),$o(t)&&t.substr(0,3)==="max"&&(t=p+(t.charAt(4)==="="?Fa("0"+t.substr(3),n):0));var f=c?c.time():0,g,y,M;if(c&&c.seek(0),isNaN(t)||(t=+t),Ar(t))c&&(t=Te.utils.mapRange(c.scrollTrigger.start,c.scrollTrigger.end,0,p,t)),i&&Da(i,n,s,!0);else{yo(o)&&(o=o(d));var v=(t||"0").split(" "),b,S,w,T;M=Ro(o,d)||Tt,b=xn(M)||{},(!b||!b.left&&!b.top)&&Ko(M).display==="none"&&(T=M.style.display,M.style.display="block",b=xn(M),T?M.style.display=T:M.style.removeProperty("display")),S=Fa(v[0],b[s.d]),w=Fa(v[1]||"0",n),t=b[s.p]-l[s.p]-u+S+r-w,i&&Da(i,w,s,n-w<20||i._isStart&&w>20),n-=n-w}if(m&&(d[m]=t||-.001,t<0&&(t=0)),a){var A=t+n,P=a._isStart;g="scroll"+s.d2,Da(a,A,s,P&&A>20||!P&&(h?Math.max(Tt[g],Vo[g]):a.parentNode[g])<=A+1),h&&(l=xn(i),h&&(a.style[s.op.p]=l[s.op.p]-s.op.m-a._offset+Jt))}return c&&M&&(g=xn(M),c.seek(p),y=xn(M),c._caScrollDist=g[s.p]-y[s.p],t=t/c._caScrollDist*p),c&&c.seek(f),c?t:Math.round(t)},tu=/(webkit|moz|length|cssText|inset)/i,Pl=function(t,o,n,s){if(t.parentNode!==o){var r=t.style,a,i;if(o===Tt){t._stOrig=r.cssText,i=Ko(t);for(a in i)!+a&&!tu.test(a)&&i[a]&&typeof r[a]=="string"&&a!=="0"&&(r[a]=i[a]);r.top=n,r.left=s}else r.cssText=t._stOrig;Te.core.getCache(t).uncache=1,o.appendChild(t)}},E0=function(t,o,n){var s=o,r=s;return function(a){var i=Math.round(t());return i!==s&&i!==r&&Math.abs(i-s)>3&&Math.abs(i-r)>3&&(a=i,n&&n()),r=s,s=Math.round(a),s}},ua=function(t,o,n){var s={};s[o.p]="+="+n,Te.set(t,s)},El=function(t,o){var n=Yn(t,o),s="_scroll"+o.p2,r=function a(i,d,l,u,h){var p=a.tween,c=d.onComplete,m={};l=l||n();var f=E0(n,l,function(){p.kill(),a.tween=0});return h=u&&h||0,u=u||i-l,p&&p.kill(),d[s]=i,d.inherit=!1,d.modifiers=m,m[s]=function(){return f(l+u*p.ratio+h*p.ratio*p.ratio)},d.onUpdate=function(){ct.cache++,a.tween&&_n()},d.onComplete=function(){a.tween=0,c&&c.call(p)},p=a.tween=Te.to(t,d),p};return t[s]=n,n.wheelHandler=function(){return r.tween&&r.tween.kill()&&(r.tween=0)},so(t,"wheel",n.wheelHandler),ot.isTouch&&so(t,"touchmove",n.wheelHandler),r},ot=(function(){function e(o,n){Ls||e.register(Te)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),_i(this),this.init(o,n)}var t=e.prototype;return t.init=function(n,s){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Tr){this.update=this.refresh=this.kill=mn;return}n=wl($o(n)||Ar(n)||n.nodeType?{trigger:n}:n,la);var r=n,a=r.onUpdate,i=r.toggleClass,d=r.id,l=r.onToggle,u=r.onRefresh,h=r.scrub,p=r.trigger,c=r.pin,m=r.pinSpacing,f=r.invalidateOnRefresh,g=r.anticipatePin,y=r.onScrubComplete,M=r.onSnapComplete,v=r.once,b=r.snap,S=r.pinReparent,w=r.pinSpacer,T=r.containerAnimation,A=r.fastScrollEnd,P=r.preventOverlaps,C=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Io:eo,R=!h&&h!==0,k=Ro(n.scroller||lt),D=Te.core.getCache(k),H=ms(k),z=("pinType"in n?n.pinType:Un(k,"pinType")||H&&"fixed")==="fixed",W=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],N=R&&n.toggleActions.split(" "),ne="markers"in n?n.markers:la.markers,$=H?0:parseFloat(Ko(k)["border"+C.p2+tr])||0,x=this,le=n.onRefreshInit&&function(){return n.onRefreshInit(x)},Z=Vd(k,H,C),L=Yd(k,H),E=0,B=0,U=0,V=Yn(k,C),q,ee,fe,te,J,Y,ue,Re,Fe,I,qe,Qe,ht,xe,rt,Oe,ut,Je,_,oe,Ue,Ye,Me,ce,ze,Q,Ce,De,Ge,et,gt,he,de,ge,Pe,We,ve,je,nt;if(x._startClamp=x._endClamp=!1,x._dir=C,g*=45,x.scroller=k,x.scroll=T?T.time.bind(T):V,te=V(),Hn&&V.rec==null&&(V.rec=te),x.vars=n,s=s||n.animation,"refreshPriority"in n&&(p0=1,n.refreshPriority===-9999&&(Or=x)),D.tweenScroll=D.tweenScroll||{top:El(k,eo),left:El(k,Io)},x.tweenTo=q=D.tweenScroll[C.p],x.scrubDuration=function(X){de=Ar(X)&&X,de?he?he.duration(X):he=Te.to(s,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:de,paused:!0,onComplete:function(){return y&&y(x)}}):(he&&he.progress(1).kill(),he=0)},s&&(s.vars.lazy=!1,s._initted&&!x.isReverted||s.vars.immediateRender!==!1&&n.immediateRender!==!1&&s.duration()&&s.render(0,!0,!0),x.animation=s.pause(),s.scrollTrigger=x,x.scrubDuration(h),et=0,d||(d=s.vars.id)),b&&((!os(b)||b.push)&&(b={snapTo:b}),"scrollBehavior"in Tt.style&&Te.set(H?[Tt,Vo]:k,{scrollBehavior:"auto"}),ct.forEach(function(X){return yo(X)&&X.target===(H?At.scrollingElement||Vo:k)&&(X.smooth=!1)}),fe=yo(b.snapTo)?b.snapTo:b.snapTo==="labels"?jd(s):b.snapTo==="labelsDirectional"?Zd(s):b.directional!==!1?function(X,se){return Qi(b.snapTo)(X,go()-B<500?0:se.direction)}:Te.utils.snap(b.snapTo),ge=b.duration||{min:.1,max:2},ge=os(ge)?Fr(ge.min,ge.max):Fr(ge,ge),Pe=Te.delayedCall(b.delay||de/2||.1,function(){var X=V(),se=go()-B<500,ae=q.tween;if((se||Math.abs(x.getVelocity())<10)&&!ae&&!qa&&E!==X){var we=(X-Y)/xe,$e=s&&!R?s.totalProgress():we,ke=se?0:($e-gt)/(go()-Sr)*1e3||0,Xe=Te.utils.clamp(-we,1-we,xs(ke/2)*ke/.185),yt=we+(b.inertia===!1?0:Xe),dt,Le,ie=b,mt=ie.onStart,Ze=ie.onInterrupt,pt=ie.onComplete;if(dt=fe(yt,x),Ar(dt)||(dt=yt),Le=Math.max(0,Math.round(Y+dt*xe)),X<=ue&&X>=Y&&Le!==X){if(ae&&!ae._initted&&ae.data<=xs(Le-X))return;b.inertia===!1&&(Xe=dt-we),q(Le,{duration:ge(xs(Math.max(xs(yt-$e),xs(dt-$e))*.185/ke/.05||0)),ease:b.ease||"power3",data:xs(Le-X),onInterrupt:function(){return Pe.restart(!0)&&Ze&&Ts(x,Ze)},onComplete:function(){x.update(),E=V(),s&&!R&&(he?he.resetTo("totalProgress",dt,s._tTime/s._tDur):s.progress(dt)),et=gt=s&&!R?s.totalProgress():x.progress,M&&M(x),pt&&Ts(x,pt)}},X,Xe*xe,Le-X-Xe*xe),mt&&Ts(x,mt,q.tween)}}else x.isActive&&E!==X&&Pe.restart(!0)}).pause()),d&&(Fi[d]=x),p=x.trigger=Ro(p||c!==!0&&c),nt=p&&p._gsap&&p._gsap.stRevert,nt&&(nt=nt(x)),c=c===!0?p:Ro(c),$o(i)&&(i={targets:p,className:i}),c&&(m===!1||m===Qo||(m=!m&&c.parentNode&&c.parentNode.style&&Ko(c.parentNode).display==="flex"?!1:jt),x.pin=c,ee=Te.core.getCache(c),ee.spacer?rt=ee.pinState:(w&&(w=Ro(w),w&&!w.nodeType&&(w=w.current||w.nativeElement),ee.spacerIsNative=!!w,w&&(ee.spacerState=da(w))),ee.spacer=Je=w||At.createElement("div"),Je.classList.add("pin-spacer"),d&&Je.classList.add("pin-spacer-"+d),ee.pinState=rt=da(c)),n.force3D!==!1&&Te.set(c,{force3D:!0}),x.spacer=Je=ee.spacer,Ge=Ko(c),ce=Ge[m+C.os2],oe=Te.getProperty(c),Ue=Te.quickSetter(c,C.a,Jt),ui(c,Je,Ge),ut=da(c)),ne){Qe=os(ne)?wl(ne,Sl):Sl,I=ca("scroller-start",d,k,C,Qe,0),qe=ca("scroller-end",d,k,C,Qe,0,I),_=I["offset"+C.op.d2];var st=Ro(Un(k,"content")||k);Re=this.markerStart=ca("start",d,st,C,Qe,_,0,T),Fe=this.markerEnd=ca("end",d,st,C,Qe,_,0,T),T&&(je=Te.quickSetter([Re,Fe],C.a,Jt)),!z&&!(bn.length&&Un(k,"fixedMarkers")===!0)&&(Xd(H?Tt:k),Te.set([I,qe],{force3D:!0}),Q=Te.quickSetter(I,C.a,Jt),De=Te.quickSetter(qe,C.a,Jt))}if(T){var Ae=T.vars.onUpdate,ye=T.vars.onUpdateParams;T.eventCallback("onUpdate",function(){x.update(0,0,1),Ae&&Ae.apply(T,ye||[])})}if(x.previous=function(){return it[it.indexOf(x)-1]},x.next=function(){return it[it.indexOf(x)+1]},x.revert=function(X,se){if(!se)return x.kill(!0);var ae=X!==!1||!x.enabled,we=mo;ae!==x.isReverted&&(ae&&(We=Math.max(V(),x.scroll.rec||0),U=x.progress,ve=s&&s.progress()),Re&&[Re,Fe,I,qe].forEach(function($e){return $e.style.display=ae?"none":"block"}),ae&&(mo=x,x.update(ae)),c&&(!S||!x.isActive)&&(ae?Kd(c,Je,rt):ui(c,Je,Ko(c),ze)),ae||x.update(ae),mo=we,x.isReverted=ae)},x.refresh=function(X,se,ae,we){if(!((mo||!x.enabled)&&!se)){if(c&&X&&tn){so(e,"scrollEnd",T0);return}!Ao&&le&&le(x),mo=x,q.tween&&!ae&&(q.tween.kill(),q.tween=0),he&&he.pause(),f&&s&&(s.revert({kill:!1}).invalidate(),s.getChildren?s.getChildren(!0,!0,!1).forEach(function(_t){return _t.vars.immediateRender&&_t.render(0,!0,!0)}):s.vars.immediateRender&&s.render(0,!0,!0)),x.isReverted||x.revert(!0,!0),x._subPinOffset=!1;var $e=Z(),ke=L(),Xe=T?T.duration():gn(k,C),yt=xe<=.01||!xe,dt=0,Le=we||0,ie=os(ae)?ae.end:n.end,mt=n.endTrigger||p,Ze=os(ae)?ae.start:n.start||(n.start===0||!p?0:c?"0 0":"0 100%"),pt=x.pinnedContainer=n.pinnedContainer&&Ro(n.pinnedContainer,x),j=p&&Math.max(0,it.indexOf(x))||0,Se=j,Ve,Ke,St,Qt,bt,Mt,at,$t,xt,Xt,Lt,Ut,Kt;for(ne&&os(ae)&&(Ut=Te.getProperty(I,C.p),Kt=Te.getProperty(qe,C.p));Se-- >0;)Mt=it[Se],Mt.end||Mt.refresh(0,1)||(mo=x),at=Mt.pin,at&&(at===p||at===c||at===pt)&&!Mt.isReverted&&(Xt||(Xt=[]),Xt.unshift(Mt),Mt.revert(!0,!0)),Mt!==it[Se]&&(j--,Se--);for(yo(Ze)&&(Ze=Ze(x)),Ze=vl(Ze,"start",x),Y=Cl(Ze,p,$e,C,V(),Re,I,x,ke,$,z,Xe,T,x._startClamp&&"_startClamp")||(c?-.001:0),yo(ie)&&(ie=ie(x)),$o(ie)&&!ie.indexOf("+=")&&(~ie.indexOf(" ")?ie=($o(Ze)?Ze.split(" ")[0]:"")+ie:(dt=Fa(ie.substr(2),$e),ie=$o(Ze)?Ze:(T?Te.utils.mapRange(0,T.duration(),T.scrollTrigger.start,T.scrollTrigger.end,Y):Y)+dt,mt=p)),ie=vl(ie,"end",x),ue=Math.max(Y,Cl(ie||(mt?"100% 0":Xe),mt,$e,C,V()+dt,Fe,qe,x,ke,$,z,Xe,T,x._endClamp&&"_endClamp"))||-.001,dt=0,Se=j;Se--;)Mt=it[Se]||{},at=Mt.pin,at&&Mt.start-Mt._pinPush<=Y&&!T&&Mt.end>0&&(Ve=Mt.end-(x._startClamp?Math.max(0,Mt.start):Mt.start),(at===p&&Mt.start-Mt._pinPush<Y||at===pt)&&isNaN(Ze)&&(dt+=Ve*(1-Mt.progress)),at===c&&(Le+=Ve));if(Y+=dt,ue+=dt,x._startClamp&&(x._startClamp+=dt),x._endClamp&&!Ao&&(x._endClamp=ue||-.001,ue=Math.min(ue,gn(k,C))),xe=ue-Y||(Y-=.01)&&.001,yt&&(U=Te.utils.clamp(0,1,Te.utils.normalize(Y,ue,We))),x._pinPush=Le,Re&&dt&&(Ve={},Ve[C.a]="+="+dt,pt&&(Ve[C.p]="-="+V()),Te.set([Re,Fe],Ve)),c&&!(Ri&&x.end>=gn(k,C)))Ve=Ko(c),Qt=C===eo,St=V(),Ye=parseFloat(oe(C.a))+Le,!Xe&&ue>1&&(Lt=(H?At.scrollingElement||Vo:k).style,Lt={style:Lt,value:Lt["overflow"+C.a.toUpperCase()]},H&&Ko(Tt)["overflow"+C.a.toUpperCase()]!=="scroll"&&(Lt.style["overflow"+C.a.toUpperCase()]="scroll")),ui(c,Je,Ve),ut=da(c),Ke=xn(c,!0),$t=z&&Yn(k,Qt?Io:eo)(),m?(ze=[m+C.os2,xe+Le+Jt],ze.t=Je,Se=m===jt?$a(c,C)+xe+Le:0,Se&&(ze.push(C.d,Se+Jt),Je.style.flexBasis!=="auto"&&(Je.style.flexBasis=Se+Jt)),Ys(ze),pt&&it.forEach(function(_t){_t.pin===pt&&_t.vars.pinSpacing!==!1&&(_t._subPinOffset=!0)}),z&&V(We)):(Se=$a(c,C),Se&&Je.style.flexBasis!=="auto"&&(Je.style.flexBasis=Se+Jt)),z&&(bt={top:Ke.top+(Qt?St-Y:$t)+Jt,left:Ke.left+(Qt?$t:St-Y)+Jt,boxSizing:"border-box",position:"fixed"},bt[cs]=bt["max"+tr]=Math.ceil(Ke.width)+Jt,bt[ds]=bt["max"+qi]=Math.ceil(Ke.height)+Jt,bt[Qo]=bt[Qo+Nr]=bt[Qo+Dr]=bt[Qo+Br]=bt[Qo+Lr]="0",bt[jt]=Ve[jt],bt[jt+Nr]=Ve[jt+Nr],bt[jt+Dr]=Ve[jt+Dr],bt[jt+Br]=Ve[jt+Br],bt[jt+Lr]=Ve[jt+Lr],Oe=eu(rt,bt,S),Ao&&V(0)),s?(xt=s._initted,ii(1),s.render(s.duration(),!0,!0),Me=oe(C.a)-Ye+xe+Le,Ce=Math.abs(xe-Me)>1,z&&Ce&&Oe.splice(Oe.length-2,2),s.render(0,!0,!0),xt||s.invalidate(!0),s.parent||s.totalTime(s.totalTime()),ii(0)):Me=xe,Lt&&(Lt.value?Lt.style["overflow"+C.a.toUpperCase()]=Lt.value:Lt.style.removeProperty("overflow-"+C.a));else if(p&&V()&&!T)for(Ke=p.parentNode;Ke&&Ke!==Tt;)Ke._pinOffset&&(Y-=Ke._pinOffset,ue-=Ke._pinOffset),Ke=Ke.parentNode;Xt&&Xt.forEach(function(_t){return _t.revert(!1,!0)}),x.start=Y,x.end=ue,te=J=Ao?We:V(),!T&&!Ao&&!Hn&&(te<We&&V(We),x.scroll.rec=0),x.revert(!1,!0),B=go(),Pe&&(E=-1,Pe.restart(!0)),mo=0,s&&R&&(s._initted||ve)&&s.progress()!==ve&&s.progress(ve||0,!0).render(s.time(),!0,!0),(yt||U!==x.progress||T||f||s&&!s._initted)&&(s&&!R&&(s._initted||U||s.vars.immediateRender!==!1)&&s.totalProgress(T&&Y<-.001&&!U?Te.utils.normalize(Y,ue,0):U,!0),x.progress=yt||(te-Y)/xe===U?0:U),c&&m&&(Je._pinOffset=Math.round(x.progress*Me)),he&&he.invalidate(),isNaN(Ut)||(Ut-=Te.getProperty(I,C.p),Kt-=Te.getProperty(qe,C.p),ua(I,C,Ut),ua(Re,C,Ut-(we||0)),ua(qe,C,Kt),ua(Fe,C,Kt-(we||0))),yt&&!Ao&&x.update(),u&&!Ao&&!ht&&(ht=!0,u(x),ht=!1)}},x.getVelocity=function(){return(V()-J)/(go()-Sr)*1e3||0},x.endAnimation=function(){ur(x.callbackAnimation),s&&(he?he.progress(1):s.paused()?R||ur(s,x.direction<0,1):ur(s,s.reversed()))},x.labelToScroll=function(X){return s&&s.labels&&(Y||x.refresh()||Y)+s.labels[X]/s.duration()*xe||0},x.getTrailing=function(X){var se=it.indexOf(x),ae=x.direction>0?it.slice(0,se).reverse():it.slice(se+1);return($o(X)?ae.filter(function(we){return we.vars.preventOverlaps===X}):ae).filter(function(we){return x.direction>0?we.end<=Y:we.start>=ue})},x.update=function(X,se,ae){if(!(T&&!ae&&!X)){var we=Ao===!0?We:x.scroll(),$e=X?0:(we-Y)/xe,ke=$e<0?0:$e>1?1:$e||0,Xe=x.progress,yt,dt,Le,ie,mt,Ze,pt,j;if(se&&(J=te,te=T?V():we,b&&(gt=et,et=s&&!R?s.totalProgress():ke)),g&&c&&!mo&&!sa&&tn&&(!ke&&Y<we+(we-J)/(go()-Sr)*g?ke=1e-4:ke===1&&ue>we+(we-J)/(go()-Sr)*g&&(ke=.9999)),ke!==Xe&&x.enabled){if(yt=x.isActive=!!ke&&ke<1,dt=!!Xe&&Xe<1,Ze=yt!==dt,mt=Ze||!!ke!=!!Xe,x.direction=ke>Xe?1:-1,x.progress=ke,mt&&!mo&&(Le=ke&&!Xe?0:ke===1?1:Xe===1?2:3,R&&(ie=!Ze&&N[Le+1]!=="none"&&N[Le+1]||N[Le],j=s&&(ie==="complete"||ie==="reset"||ie in s))),P&&(Ze||j)&&(j||h||!s)&&(yo(P)?P(x):x.getTrailing(P).forEach(function(St){return St.endAnimation()})),R||(he&&!mo&&!sa?(he._dp._time-he._start!==he._time&&he.render(he._dp._time-he._start),he.resetTo?he.resetTo("totalProgress",ke,s._tTime/s._tDur):(he.vars.totalProgress=ke,he.invalidate().restart())):s&&s.totalProgress(ke,!!(mo&&(B||X)))),c){if(X&&m&&(Je.style[m+C.os2]=ce),!z)Ue(xr(Ye+Me*ke));else if(mt){if(pt=!X&&ke>Xe&&ue+1>we&&we+1>=gn(k,C),S)if(!X&&(yt||pt)){var Se=xn(c,!0),Ve=we-Y;Pl(c,Tt,Se.top+(C===eo?Ve:0)+Jt,Se.left+(C===eo?0:Ve)+Jt)}else Pl(c,Je);Ys(yt||pt?Oe:ut),Ce&&ke<1&&yt||Ue(Ye+(ke===1&&!pt?Me:0))}}b&&!q.tween&&!mo&&!sa&&Pe.restart(!0),i&&(Ze||v&&ke&&(ke<1||!li))&&Yr(i.targets).forEach(function(St){return St.classList[yt||v?"add":"remove"](i.className)}),a&&!R&&!X&&a(x),mt&&!mo?(R&&(j&&(ie==="complete"?s.pause().totalProgress(1):ie==="reset"?s.restart(!0).pause():ie==="restart"?s.restart(!0):s[ie]()),a&&a(x)),(Ze||!li)&&(l&&Ze&&Ts(x,l),W[Le]&&Ts(x,W[Le]),v&&(ke===1?x.kill(!1,1):W[Le]=0),Ze||(Le=ke===1?1:3,W[Le]&&Ts(x,W[Le]))),A&&!yt&&Math.abs(x.getVelocity())>(Ar(A)?A:2500)&&(ur(x.callbackAnimation),he?he.progress(1):ur(s,ie==="reverse"?1:!ke,1))):R&&a&&!mo&&a(x)}if(De){var Ke=T?we/T.duration()*(T._caScrollDist||0):we;Q(Ke+(I._isFlipped?1:0)),De(Ke)}je&&je(-we/T.duration()*(T._caScrollDist||0))}},x.enable=function(X,se){x.enabled||(x.enabled=!0,so(k,"resize",Cr),H||so(k,"scroll",As),le&&so(e,"refreshInit",le),X!==!1&&(x.progress=U=0,te=J=E=V()),se!==!1&&x.refresh())},x.getTween=function(X){return X&&q?q.tween:he},x.setPositions=function(X,se,ae,we){if(T){var $e=T.scrollTrigger,ke=T.duration(),Xe=$e.end-$e.start;X=$e.start+Xe*X/ke,se=$e.start+Xe*se/ke}x.refresh(!1,!1,{start:yl(X,ae&&!!x._startClamp),end:yl(se,ae&&!!x._endClamp)},we),x.update()},x.adjustPinSpacing=function(X){if(ze&&X){var se=ze.indexOf(C.d)+1;ze[se]=parseFloat(ze[se])+X+Jt,ze[1]=parseFloat(ze[1])+X+Jt,Ys(ze)}},x.disable=function(X,se){if(X!==!1&&x.revert(!0,!0),x.enabled&&(x.enabled=x.isActive=!1,se||he&&he.pause(),We=0,ee&&(ee.uncache=1),le&&no(e,"refreshInit",le),Pe&&(Pe.pause(),q.tween&&q.tween.kill()&&(q.tween=0)),!H)){for(var ae=it.length;ae--;)if(it[ae].scroller===k&&it[ae]!==x)return;no(k,"resize",Cr),H||no(k,"scroll",As)}},x.kill=function(X,se){x.disable(X,se),he&&!se&&he.kill(),d&&delete Fi[d];var ae=it.indexOf(x);ae>=0&&it.splice(ae,1),ae===xo&&La>0&&xo--,ae=0,it.forEach(function(we){return we.scroller===x.scroller&&(ae=1)}),ae||Ao||Hn||(x.scroll.rec=0),s&&(s.scrollTrigger=null,X&&s.revert({kill:!1}),se||s.kill()),Re&&[Re,Fe,I,qe].forEach(function(we){return we.parentNode&&we.parentNode.removeChild(we)}),Or===x&&(Or=0),c&&(ee&&(ee.uncache=1),ae=0,it.forEach(function(we){return we.pin===c&&ae++}),ae||(ee.spacer=0)),n.onKill&&n.onKill(x)},it.push(x),x.enable(!1,!1),nt&&nt(x),s&&s.add&&!xe){var He=x.update;x.update=function(){x.update=He,ct.cache++,Y||ue||x.refresh()},Te.delayedCall(.01,x.update),xe=.01,Y=ue=0}else x.refresh();c&&Qd()},e.register=function(n){return Ls||(Te=n||v0(),g0()&&window.document&&e.enable(),Ls=Tr),Ls},e.defaults=function(n){if(n)for(var s in n)la[s]=n[s];return la},e.disable=function(n,s){Tr=0,it.forEach(function(a){return a[s?"kill":"disable"](n)}),no(lt,"wheel",As),no(At,"scroll",As),clearInterval(na),no(At,"touchcancel",mn),no(Tt,"touchstart",mn),aa(no,At,"pointerdown,touchstart,mousedown",bl),aa(no,At,"pointerup,touchend,mouseup",Ml),Wa.kill(),ra(no);for(var r=0;r<ct.length;r+=3)ia(no,ct[r],ct[r+1]),ia(no,ct[r],ct[r+2])},e.enable=function(){if(lt=window,At=document,Vo=At.documentElement,Tt=At.body,Te){if(Yr=Te.utils.toArray,Fr=Te.utils.clamp,_i=Te.core.context||mn,ii=Te.core.suppressOverwrites||mn,Yi=lt.history.scrollRestoration||"auto",Di=lt.pageYOffset||0,Te.core.globals("ScrollTrigger",e),Tt){Tr=1,Vs=document.createElement("div"),Vs.style.height="100vh",Vs.style.position="absolute",P0(),$d(),Yt.register(Te),e.isTouch=Yt.isTouch,Bn=Yt.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Ii=Yt.isTouch===1,so(lt,"wheel",As),Vi=[lt,At,Vo,Tt],Te.matchMedia?(e.matchMedia=function(u){var h=Te.matchMedia(),p;for(p in u)h.add(p,u[p]);return h},Te.addEventListener("matchMediaInit",function(){A0(),Ki()}),Te.addEventListener("matchMediaRevert",function(){return x0()}),Te.addEventListener("matchMedia",function(){is(0,1),gs("matchMedia")}),Te.matchMedia().add("(orientation: portrait)",function(){return di(),di})):console.warn("Requires GSAP 3.11.0 or later"),di(),so(At,"scroll",As);var n=Tt.hasAttribute("style"),s=Tt.style,r=s.borderTopStyle,a=Te.core.Animation.prototype,i,d;for(a.revert||Object.defineProperty(a,"revert",{value:function(){return this.time(-.01,!0)}}),s.borderTopStyle="solid",i=xn(Tt),eo.m=Math.round(i.top+eo.sc())||0,Io.m=Math.round(i.left+Io.sc())||0,r?s.borderTopStyle=r:s.removeProperty("border-top-style"),n||(Tt.setAttribute("style",""),Tt.removeAttribute("style")),na=setInterval(Tl,250),Te.delayedCall(.5,function(){return sa=0}),so(At,"touchcancel",mn),so(Tt,"touchstart",mn),aa(so,At,"pointerdown,touchstart,mousedown",bl),aa(so,At,"pointerup,touchend,mouseup",Ml),ki=Te.utils.checkPrefix("transform"),Na.push(ki),Ls=go(),Wa=Te.delayedCall(.2,is).pause(),Ns=[At,"visibilitychange",function(){var u=lt.innerWidth,h=lt.innerHeight;At.hidden?(fl=u,gl=h):(fl!==u||gl!==h)&&Cr()},At,"DOMContentLoaded",is,lt,"load",is,lt,"resize",Cr],ra(so),it.forEach(function(u){return u.enable(0,1)}),d=0;d<ct.length;d+=3)ia(no,ct[d],ct[d+1]),ia(no,ct[d],ct[d+2])}else if(At){var l=function u(){e.enable(),At.removeEventListener("DOMContentLoaded",u)};At.addEventListener("DOMContentLoaded",l)}}},e.config=function(n){"limitCallbacks"in n&&(li=!!n.limitCallbacks);var s=n.syncInterval;s&&clearInterval(na)||(na=s)&&setInterval(Tl,s),"ignoreMobileResize"in n&&(Ii=e.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(ra(no)||ra(so,n.autoRefreshEvents||"none"),h0=(n.autoRefreshEvents+"").indexOf("resize")===-1)},e.scrollerProxy=function(n,s){var r=Ro(n),a=ct.indexOf(r),i=ms(r);~a&&ct.splice(a,i?6:2),s&&(i?bn.unshift(lt,s,Tt,s,Vo,s):bn.unshift(r,s))},e.clearMatchMedia=function(n){it.forEach(function(s){return s._ctx&&s._ctx.query===n&&s._ctx.kill(!0,!0)})},e.isInViewport=function(n,s,r){var a=($o(n)?Ro(n):n).getBoundingClientRect(),i=a[r?cs:ds]*s||0;return r?a.right-i>0&&a.left+i<lt.innerWidth:a.bottom-i>0&&a.top+i<lt.innerHeight},e.positionInViewport=function(n,s,r){$o(n)&&(n=Ro(n));var a=n.getBoundingClientRect(),i=a[r?cs:ds],d=s==null?i/2:s in Va?Va[s]*i:~s.indexOf("%")?parseFloat(s)*i/100:parseFloat(s)||0;return r?(a.left+d)/lt.innerWidth:(a.top+d)/lt.innerHeight},e.killAll=function(n){if(it.slice(0).forEach(function(r){return r.vars.id!=="ScrollSmoother"&&r.kill()}),n!==!0){var s=fs.killAll||[];fs={},s.forEach(function(r){return r()})}},e})();ot.version="3.15.1";ot.saveStyles=function(e){return e?Yr(e).forEach(function(t){if(t&&t.style){var o=Wo.indexOf(t);o>=0&&Wo.splice(o,5),Wo.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),Te.core.getCache(t),_i())}}):Wo};ot.revert=function(e,t){return Ki(!e,t)};ot.create=function(e,t){return new ot(e,t)};ot.refresh=function(e){return e?Cr(!0):(Ls||ot.register())&&is(!0)};ot.update=function(e){return++ct.cache&&_n(e===!0?2:0)};ot.clearScrollMemory=C0;ot.maxScroll=function(e,t){return gn(e,t?Io:eo)};ot.getScrollFunc=function(e,t){return Yn(Ro(e),t?Io:eo)};ot.getById=function(e){return Fi[e]};ot.getAll=function(){return it.filter(function(e){return e.vars.id!=="ScrollSmoother"})};ot.isScrolling=function(){return!!tn};ot.snapDirectional=Qi;ot.addEventListener=function(e,t){var o=fs[e]||(fs[e]=[]);~o.indexOf(t)||o.push(t)};ot.removeEventListener=function(e,t){var o=fs[e],n=o&&o.indexOf(t);n>=0&&o.splice(n,1)};ot.batch=function(e,t){var o=[],n={},s=t.interval||.016,r=t.batchMax||1e9,a=function(l,u){var h=[],p=[],c=Te.delayedCall(s,function(){u(h,p),h=[],p=[]}).pause();return function(m){h.length||c.restart(!0),h.push(m.trigger),p.push(m),r<=h.length&&c.progress(1)}},i;for(i in t)n[i]=i.substr(0,2)==="on"&&yo(t[i])&&i!=="onRefreshInit"?a(i,t[i]):t[i];return yo(r)&&(r=r(),so(ot,"refresh",function(){return r=t.batchMax()})),Yr(e).forEach(function(d){var l={};for(i in n)l[i]=n[i];l.trigger=d,o.push(ot.create(l))}),o};var kl=function(t,o,n,s){return o>s?t(s):o<0&&t(0),n>s?(s-o)/(n-o):n<0?o/(o-n):1},pi=function e(t,o){o===!0?t.style.removeProperty("touch-action"):t.style.touchAction=o===!0?"auto":o?"pan-"+o+(Yt.isTouch?" pinch-zoom":""):"none",t===Vo&&e(Tt,o)},pa={auto:1,scroll:1},ou=function(t){var o=t.event,n=t.target,s=t.axis,r=(o.changedTouches?o.changedTouches[0]:o).target,a=r._gsap||Te.core.getCache(r),i=go(),d;if(!a._isScrollT||i-a._isScrollT>2e3){for(;r&&r!==Tt&&(r.scrollHeight<=r.clientHeight&&r.scrollWidth<=r.clientWidth||!(pa[(d=Ko(r)).overflowY]||pa[d.overflowX]));)r=r.parentNode;a._isScroll=r&&r!==n&&!ms(r)&&(pa[(d=Ko(r)).overflowY]||pa[d.overflowX]),a._isScrollT=i}(a._isScroll||s==="x")&&(o.stopPropagation(),o._gsapAllow=!0)},k0=function(t,o,n,s){return Yt.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:o,onWheel:s=s&&ou,onPress:s,onDrag:s,onScroll:s,onEnable:function(){return n&&so(At,Yt.eventTypes[0],_l,!1,!0)},onDisable:function(){return no(At,Yt.eventTypes[0],_l,!0)}})},nu=/(input|label|select|textarea)/i,Il,_l=function(t){var o=nu.test(t.target.tagName);(o||Il)&&(t._gsapAllow=!0,Il=o)},su=function(t){os(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var o=t,n=o.normalizeScrollX,s=o.momentum,r=o.allowNestedScroll,a=o.onRelease,i,d,l=Ro(t.target)||Vo,u=Te.core.globals().ScrollSmoother,h=u&&u.get(),p=Bn&&(t.content&&Ro(t.content)||h&&t.content!==!1&&!h.smooth()&&h.content()),c=Yn(l,eo),m=Yn(l,Io),f=1,g=(Yt.isTouch&&lt.visualViewport?lt.visualViewport.scale*lt.visualViewport.width:lt.outerWidth)/lt.innerWidth,y=0,M=yo(s)?function(){return s(i)}:function(){return s||2.8},v,b,S=k0(l,t.type,!0,r),w=function(){return b=!1},T=mn,A=mn,P=function(){d=gn(l,eo),A=Fr(Bn?1:0,d),n&&(T=Fr(0,gn(l,Io))),v=us},C=function(){p._gsap.y=xr(parseFloat(p._gsap.y)+c.offset)+"px",p.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(p._gsap.y)+", 0, 1)",c.offset=c.cacheID=0},R=function(){if(b){requestAnimationFrame(w);var ne=xr(i.deltaY/2),$=A(c.v-ne);if(p&&$!==c.v+c.offset){c.offset=$-c.v;var x=xr((parseFloat(p&&p._gsap.y)||0)-c.offset);p.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+x+", 0, 1)",p._gsap.y=x+"px",c.cacheID=ct.cache,_n()}return!0}c.offset&&C(),b=!0},k,D,H,z,W=function(){P(),k.isActive()&&k.vars.scrollY>d&&(c()>d?k.progress(1)&&c(d):k.resetTo("scrollY",d))};return p&&Te.set(p,{y:"+=0"}),t.ignoreCheck=function(N){return Bn&&N.type==="touchmove"&&R()||f>1.05&&N.type!=="touchstart"||i.isGesturing||N.touches&&N.touches.length>1},t.onPress=function(){b=!1;var N=f;f=xr((lt.visualViewport&&lt.visualViewport.scale||1)/g),k.pause(),N!==f&&pi(l,f>1.01?!0:n?!1:"x"),D=m(),H=c(),P(),v=us},t.onRelease=t.onGestureStart=function(N,ne){if(c.offset&&C(),!ne)z.restart(!0);else{ct.cache++;var $=M(),x,le;n&&(x=m(),le=x+$*.05*-N.velocityX/.227,$*=kl(m,x,le,gn(l,Io)),k.vars.scrollX=T(le)),x=c(),le=x+$*.05*-N.velocityY/.227,$*=kl(c,x,le,gn(l,eo)),k.vars.scrollY=A(le),k.invalidate().duration($).play(.01),(Bn&&k.vars.scrollY>=d||x>=d-1)&&Te.to({},{onUpdate:W,duration:$})}a&&a(N)},t.onWheel=function(){k._ts&&k.pause(),go()-y>1e3&&(v=0,y=go())},t.onChange=function(N,ne,$,x,le){if(us!==v&&P(),ne&&n&&m(T(x[2]===ne?D+(N.startX-N.x):m()+ne-x[1])),$){c.offset&&C();var Z=le[2]===$,L=Z?H+N.startY-N.y:c()+$-le[1],E=A(L);Z&&L!==E&&(H+=E-L),c(E)}($||ne)&&_n()},t.onEnable=function(){pi(l,n?!1:"x"),ot.addEventListener("refresh",W),so(lt,"resize",W),c.smooth&&(c.target.style.scrollBehavior="auto",c.smooth=m.smooth=!1),S.enable()},t.onDisable=function(){pi(l,!0),no(lt,"resize",W),ot.removeEventListener("refresh",W),S.kill()},t.lockAxis=t.lockAxis!==!1,i=new Yt(t),i.iOS=Bn,Bn&&!c()&&c(1),Bn&&Te.ticker.add(mn),z=i._dc,k=Te.to(i,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:E0(c,c(),function(){return k.pause()})},onUpdate:_n,onComplete:z.vars.onComplete}),i};ot.sort=function(e){if(yo(e))return it.sort(e);var t=lt.pageYOffset||0;return ot.getAll().forEach(function(o){return o._sortY=o.trigger?t+o.trigger.getBoundingClientRect().top:o.start+lt.innerHeight}),it.sort(e||function(o,n){return(o.vars.refreshPriority||0)*-1e6+(o.vars.containerAnimation?1e6:o._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};ot.observe=function(e){return new Yt(e)};ot.normalizeScroll=function(e){if(typeof e>"u")return To;if(e===!0&&To)return To.enable();if(e===!1){To&&To.kill(),To=e;return}var t=e instanceof Yt?e:su(e);return To&&To.target===t.target&&To.kill(),ms(t.target)&&(To=t),t};ot.core={_getVelocityProp:Ei,_inputObserver:k0,_scrollers:ct,_proxies:bn,bridge:{ss:function(){tn||gs("scrollStart"),tn=go()},ref:function(){return mo}}};v0()&&Te.registerPlugin(ot);const fo=[.23,.37,.495,.62,.755,.89,1.01],ru=.019,ha=.765,ma=.89,Rl=.628,Fl=.748,ao=[{id:"scene-1",role:"identity",chapter:"01",label:"Identity",start:0,end:.11,headline:{before:"Răzvan-Claudiu ",italic:"Cosma"},copy:["Machine Learning, Computer Vision & Scalable Systems — MSc Informatics at TUM."]},{id:"scene-2",role:"architecture",chapter:"02",label:"Architecture",start:.11,end:.23,morphStart:.205,morphEnd:.26,headline:{before:"Built from ",italic:"First",after:" Principles"},copy:["From low-level FPGA logic and C++ rendering pipelines to Vision Transformers and distributed microservices."]},{id:"scene-3",role:"trajectory",chapter:"03",label:"Trajectory",start:.23,end:.37,morphStart:.345,morphEnd:.4,headline:{before:"Education & ",italic:"Experience"},copy:["Graduate ML studies at TUM following production engineering at NTT DATA and Bosch Romania."]},{id:"scene-4",role:"research",chapter:"04",label:"Research",start:.37,end:.495,morphStart:.47,morphEnd:.525,headline:{before:"Seeing in ",italic:"Three",after:" Dimensions"},copy:["ResUNet perceptual reconstruction and fine-tuned DINOv3 Vision Transformer segmentation power longitudinal volumetric drusen evolution tracking.","Research paper published in IEEE Xplore (IEEE ICASC 2026)."]},{id:"scene-5",role:"systems",chapter:"05",label:"Systems",start:.495,end:.62,morphStart:.595,morphEnd:.65,headline:{before:"From Silicon to ",italic:"Cloud"},copy:["FastAPI, PostgreSQL, RabbitMQ, WebSockets, and local Phi-3 microservices paired with MIMIC-III clinical XGBoost.","VHDL FPGA MMX SIMD datapaths, Point-Quadtree routing, and C++/OpenGL real-time engines."]},{id:"scene-6",role:"onlychuds",chapter:"06",label:"OnlyChuds",start:.62,end:.755,morphStart:.73,morphEnd:.785,headline:{before:"The OnlyChuds ",italic:"Collective"},copy:["Independent engineering trio with Sebastian Duica and Cosmin Tianu spanning quant trading, security simulations, and agentic AI.","Podiums include 1st & 2nd at HRT × muniQuant, 3rd at START Hack Munich, and Takt at CSEE × OpenAI."]},{id:"scene-7",role:"works",chapter:"07",label:"Works",start:.755,end:.89,morphStart:.865,morphEnd:.922,headline:{before:"Selected ",italic:"Works"},copy:["Six engineered systems across medical imaging, distributed cloud, explainable ML, and graphics. Select any plate to inspect."]},{id:"scene-8",role:"horizon",chapter:"08",label:"Horizon",start:.89,end:1,headline:{before:"Recognition & ",italic:"Next"},copy:["Podiums at HRT × muniQuant, START Hack Munich, TUM.ai BMW Finale, and TU Sofia, alongside IEEE ICASC 2026 and engineering volunteering."]}],I0=[{index:"01",title:"ML & Computer Vision",detail:"PyTorch, DINOv3, GenAI, XGBoost",side:"left"},{index:"02",title:"Backend & Cloud",detail:"FastAPI, Spring Boot, RabbitMQ, AWS, K8s",side:"right"},{index:"03",title:"Systems & Hardware",detail:"C/C++, VHDL FPGA, OpenGL, Embedded",side:"left"},{index:"04",title:"Applied Research",detail:"TUM MSc · IEEE Xplore (ICASC 2026) · 3D OCT",side:"right"}],Ji=[{id:"tum-msc",period:"Oct. 2026 – Aug. 2028",organization:"Technical University of Munich",role:"MSc in Informatics",detail:"Machine Learning & Data Analysis",side:"left",progressCenter:.258},{id:"ntt-data",period:"Dec. 2025 – Jun. 2026",organization:"NTT DATA Romania",role:"Software Developer",detail:"Spring Boot REST APIs · Led a team of 4 interns",side:"right",progressCenter:.288},{id:"bosch",period:"Aug. 2025 – Oct. 2025",organization:"Bosch Romania",role:"Software Developer",detail:"80% faster Python pipelines, Flask/SQL & dashboards",side:"left",progressCenter:.318},{id:"tucn-porto",period:"Oct. 2022 – Jul. 2026",organization:"TUCN & University of Porto",role:"BEng CS & Erasmus",detail:"Computer Science, IT & Distributed Systems",side:"right",progressCenter:.346}],el=[{indexLabel:"01",badge:"1st HRT",title:"Aluminium Bot",projectId:"onlychuds-aluminium-trading-bot",nodeIndex:2},{indexLabel:"02",badge:"2nd HRT",title:"Algo Arena",projectId:"onlychuds-hrt-algo-arena",nodeIndex:2},{indexLabel:"03",badge:"3rd START",title:"Social Honeypot",projectId:"onlychuds-agentic-social-honey-pot",nodeIndex:1},{indexLabel:"04",badge:"OpenAI",title:"Takt Engine",projectId:"onlychuds-takt-engine",nodeIndex:0}],_0=["1st & 2nd · HRT × muniQuant (Dec. 2026)","3rd · START Hack Munich (2026)","TUM.ai EHL Finale · BMW Group (Oct. 2026)","IEEE Xplore · ICASC 2026 Paper","Best Project · TU Sofia (Nov. 2025)","Innovation Labs Accelerator (Mar. 2024)","JunctionX · CCC · FTC Robotics","ESN Cluj & NASA Space Apps"],Dl="./cv/Razvan-Claudiu-Cosma-CV.pdf",au="./cv/Razvan-Claudiu-Cosma-CV.pdf#view=FitH&toolbar=0&navpanes=0",Ll="./cv/Razvan-Claudiu-Cosma-CV-preview.png",iu="Razvan-Claudiu-Cosma-CV.pdf",lu=["a[href]","button:not([disabled])","input:not([disabled])","select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(", ");function cu(){return`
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
            href="${Dl}"
            download="${iu}"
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
            href="${Dl}"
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
          data="${au}"
          type="application/pdf"
          aria-label="Răzvan-Claudiu Cosma Curriculum Vitae PDF preview"
        >
          <img
            class="cv-preview-image"
            src="${Ll}"
            alt="Răzvan-Claudiu Cosma Curriculum Vitae (1 page)"
          />
        </object>
        <img
          class="cv-preview-image cv-preview-image--mobile"
          src="${Ll}"
          alt="Răzvan-Claudiu Cosma Curriculum Vitae (1 page)"
        />
      </div>
    </div>
  `}function Nl(e){return Array.from(e.querySelectorAll(lu)).filter(t=>!t.hasAttribute("disabled")&&t.getAttribute("aria-hidden")!=="true")}function du(e){let t=!1,o=null;const n=()=>e.querySelector(".cv-modal"),s=()=>{if(!t)return;t=!1,document.removeEventListener("keydown",r),document.removeEventListener("focusin",a),e.removeAttribute("data-modal-open"),e.innerHTML="",document.querySelector('[data-modal-open="true"]')||document.body.classList.remove("modal-open");const l=o;o=null,l&&l.isConnected&&l.focus({preventScroll:!0})},r=l=>{if(!t)return;if(l.key==="Escape"){l.preventDefault(),s();return}if(l.key!=="Tab")return;const u=n();if(!u)return;const h=Nl(u);if(h.length===0){l.preventDefault(),u.focus({preventScroll:!0});return}const p=h[0],c=h[h.length-1],m=document.activeElement;if(l.shiftKey){(m===p||m===u||!u.contains(m))&&(l.preventDefault(),c.focus({preventScroll:!0}));return}(m===c||!u.contains(m))&&(l.preventDefault(),p.focus({preventScroll:!0}))},a=l=>{if(!t)return;const u=n();u&&l.target instanceof Node&&!u.contains(l.target)&&(Nl(u)[0]??u).focus({preventScroll:!0})};return e.addEventListener("click",l=>{if(!t||!(l.target instanceof Element))return;const u=l.target.closest('[data-close-cv-modal="true"]');u&&e.contains(u)&&s()}),{open:()=>{var h;t||(o=document.activeElement instanceof HTMLElement?document.activeElement:null),t=!0,e.innerHTML=cu(),e.setAttribute("data-modal-open","true"),document.body.classList.add("modal-open"),document.addEventListener("keydown",r),document.addEventListener("focusin",a);const l=e.querySelector(".cv-modal-btn-primary"),u=n();(h=l??u)==null||h.focus({preventScroll:!0})},close:s,isOpen:()=>t}}function Bl(e){const t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="fixed",t.style.top="0",t.style.left="-9999px",t.style.opacity="0",document.body.appendChild(t),t.focus(),t.select(),t.setSelectionRange(0,e.length);let o=!1;try{o=document.execCommand("copy")}catch{o=!1}return document.body.removeChild(t),o}function uu(e,t){const o=e.querySelector(".timeline-toggle-label, .toggle-label, [data-toggle-label], span");if(o){o.textContent=t;return}const n=Array.from(e.childNodes).find(s=>s.nodeType===Node.TEXT_NODE&&(s.nodeValue??"").trim().length>0);if(n&&e.children.length>0){n.nodeValue=`${t} `;return}e.textContent=t}function fa(e,t,o){return Math.max(t,Math.min(o,e))}function pu(e){const t=window.matchMedia("(pointer: fine)"),o=window.matchMedia("(prefers-reduced-motion: reduce)");if(!t.matches||o.matches)return;const n=new Set([...Array.from(e.querySelectorAll(".cv-action-btn, .chrome-btn")),...Array.from(document.querySelectorAll(".cv-action-btn, .chrome-btn"))]),s=4.5;n.forEach(r=>{let a=null,i=0,d=0,l=0;const u=()=>{if(i=0,!a||a.width===0||a.height===0)return;const p=fa((d-(a.left+a.width/2))/(a.width/2),-1,1),c=fa((l-(a.top+a.height/2))/(a.height/2),-1,1),m=fa(p*s,-5,5),f=fa(c*s,-5,5);r.style.transform=`translate3d(${m.toFixed(2)}px,${f.toFixed(2)}px,0)`},h=()=>{i!==0&&(window.cancelAnimationFrame(i),i=0),a=null,r.classList.remove("is-magnetic-tracking"),r.style.transitionProperty="",r.style.transform=""};r.addEventListener("mouseenter",()=>{!t.matches||o.matches||(a=r.getBoundingClientRect(),r.classList.add("is-magnetic-tracking"),r.style.transitionProperty="background-color, border-color, color")}),r.addEventListener("mousemove",p=>{if(!t.matches||o.matches){h();return}a||(a=r.getBoundingClientRect(),r.classList.add("is-magnetic-tracking"),r.style.transitionProperty="background-color, border-color, color"),d=p.clientX,l=p.clientY,i===0&&(i=window.requestAnimationFrame(u))},{passive:!0}),r.addEventListener("mouseleave",h),r.addEventListener("blur",h)})}function hu(e,t,o){var M;const n=Array.from(e.querySelectorAll(".copy-email-btn")),s=e.querySelector(".copy-feedback");let r;n.forEach(v=>{v.addEventListener("click",async()=>{const b=v.dataset.email??v.getAttribute("data-email")??"";if(b){if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")try{await navigator.clipboard.writeText(b)}catch{Bl(b)}else Bl(b);s&&(s.hasAttribute("aria-live")||s.setAttribute("aria-live","polite"),s.textContent="Email copied to clipboard",r!==void 0&&window.clearTimeout(r),r=window.setTimeout(()=>{s.textContent="",r=void 0},2400))}})}),Array.from(e.querySelectorAll(".print-cv-btn")).forEach(v=>{v.addEventListener("click",()=>{o?o():window.print()})});const i=e.querySelector("#cv-timeline")??e,d=Array.from(i.querySelectorAll("[data-timeline-filter]")),l=Array.from(i.querySelectorAll(".timeline-entry")),u=Array.from(i.querySelectorAll(".timeline-group")),h=Array.from(i.querySelectorAll(".timeline-group-heading")).filter(v=>!v.closest(".timeline-group"));d.forEach(v=>{v.addEventListener("click",()=>{const b=(v.dataset.timelineFilter??"all").trim().toLowerCase();d.forEach(S=>{const w=S===v;S.setAttribute("aria-pressed",w?"true":"false"),S.classList.toggle("is-active",w)}),l.forEach(S=>{const w=(S.dataset.timelineKind??S.dataset.kind??"").trim().toLowerCase(),A=!(b==="all"||w===b);S.hidden!==A&&(S.hidden=A)}),u.forEach(S=>{const A=!Array.from(S.querySelectorAll(".timeline-entry")).some(P=>!P.hidden);S.hidden!==A&&(S.hidden=A)}),h.forEach(S=>{const w=(S.dataset.timelineKind??S.dataset.kind??"").trim().toLowerCase(),T=b!=="all"&&w.length>0&&w!==b;S.hidden!==T&&(S.hidden=T)})})}),Array.from(e.querySelectorAll(".timeline-toggle")).forEach(v=>{v.addEventListener("click",()=>{const S=!(v.getAttribute("aria-expanded")==="true");v.setAttribute("aria-expanded",String(S));const w=v.getAttribute("aria-controls");if(w){const T=e.querySelector(`#${CSS.escape(w)}`)??document.getElementById(w);T&&(T.hidden=!S)}uu(v,S?"Hide details":"Show details")})});const c=e.querySelector("#cv-projects"),m=c?Array.from(c.querySelectorAll("[data-project-filter]")):[],f=c?Array.from(c.querySelectorAll(".project-entry")):[],g=c?c.querySelector("[data-project-count], [data-projects-count], #project-count, .project-count, .projects-count"):null,y=((M=g==null?void 0:g.textContent)==null?void 0:M.trim())??"";m.forEach(v=>{v.addEventListener("click",()=>{const b=(v.dataset.projectFilter??"all").trim(),S=b.toLowerCase();m.forEach(T=>{const A=T===v;T.setAttribute("aria-pressed",A?"true":"false"),T.classList.toggle("is-active",A)});let w=0;if(f.forEach(T=>{const A=(T.dataset.category??"").trim(),P=S==="all"||A===b||A.toLowerCase()===S,C=!P;T.hidden!==C&&(T.hidden=C),P&&(w+=1)}),g){const T=f.length,A=w===1?"project":"projects",P=T===1?"project":"projects";g.dataset.count=String(w),/^\d+$/.test(y)?g.textContent=String(w):/\bof\b/i.test(y)?g.textContent=`Showing ${w} of ${T} ${P}`:/^showing\b/i.test(y)?g.textContent=w===T?`Showing ${w} ${A}`:`Showing ${w} of ${T} ${A}`:g.textContent=w===T?`${w} ${A}`:`${w} of ${T} ${A}`}})}),e.addEventListener("click",v=>{const b=v.target;if(!(b instanceof Element))return;const S=b.closest("[data-open-project]");if(!S||!e.contains(S))return;const w=S.dataset.openProject??S.getAttribute("data-open-project");w&&t(w)}),pu(e)}const ro={tagline:"Machine Learning, Computer Vision & Scalable Systems — MSc Informatics at TUM.",location:"Munich, Germany / Cluj-Napoca, Romania",email:"razvicosma@icloud.com",phonePrintOnly:"+40 724 966 977",githubUrl:"https://github.com/razvicosma",siteUrl:"https://razvicosma.github.io",linkedinUrl:"https://linkedin.com/in/razvicosma",scholarUrl:"https://scholar.google.com/citations?hl=en&user=m2aYPz4AAAAJ&view_op=list_works",researchGateUrl:"https://www.researchgate.net/profile/Razvan-Claudiu-Cosma"},Ol=[{id:"tum-msc",kind:"education",organization:"Technical University of Munich",roleOrDegree:"MSc in Informatics — Machine Learning & Data Analysis",period:"Oct. 2026 – Aug. 2028",location:"Munich, Germany",logo:"./logos/tum.png",logoAlt:"Technical University of Munich logo",summary:"Graduate studies focused on statistical machine learning, computer vision, and large-scale data analysis.",highlights:["Specializing in Machine Learning and Data Analysis within the Informatics graduate track."],expandedByDefault:!1},{id:"ntt-data",kind:"experience",organization:"NTT DATA Romania",roleOrDegree:"Software Developer",period:"Dec. 2025 – Jun. 2026",location:"Cluj-Napoca, Romania",logo:"./logos/ntt.png",logoAlt:"NTT DATA Romania logo",summary:"Backend-focused software engineering across enterprise Spring Boot REST APIs, Agile SDLC delivery, and intern team leadership.",highlights:["Led a team of 4 interns during project delivery, managing task distribution, Agile workflow execution, and code reviews.","Built a REST API from scratch using Spring Boot in an Agile team, collaborating via Git and documenting endpoints with Swagger.","Completed intensive hands-on training across the full SDLC, covering Frontend development, QA practices, and Mainframe systems.","Studied enterprise architecture patterns and legacy system workflows prior to transitioning into a specialized backend role."],expandedByDefault:!0},{id:"tu-sofia",kind:"education",organization:"Technical University of Sofia",roleOrDegree:"Blended Intensive Program — AI & Cybersecurity",period:"Nov. 2025",location:"Sofia, Bulgaria",logo:"./logos/sofia.png",logoAlt:"Technical University of Sofia logo",summary:"Intensive European exchange program focused on applied artificial intelligence and security engineering.",highlights:["Earned the Best Project Award for a multicultural BERT-based spam detection model."],expandedByDefault:!1},{id:"bosch-ro",kind:"experience",organization:"Bosch Romania",roleOrDegree:"Software Developer",period:"Aug. 2025 – Oct. 2025",location:"Cluj-Napoca, Romania",logo:"./logos/bosch.png",logoAlt:"Bosch Romania logo",summary:"Data automation, internal web tooling, and operational reliability for distributed manufacturing stations.",highlights:["Authored Python automation scripts to gather and centralize data from distributed stations, reducing processing time by 80%.","Built a Python/Flask application backed by SQL to migrate legacy spreadsheet workflows into a scalable relational database.","Developed an interactive data visualization dashboard providing clear chart views of migrated relational data.","Implemented automated endpoint operational monitoring to track equipment health and catch failures before causing downtime."],expandedByDefault:!0},{id:"u-porto",kind:"education",organization:"University of Porto",roleOrDegree:"Erasmus Mobility — BSc CS / BEng Informatics & Computing Engineering",period:"Feb. 2025 – Jul. 2025",location:"Porto, Portugal",logo:"./logos/porto.png",logoAlt:"University of Porto logo",summary:"Semester-long Erasmus+ academic exchange in computer science and informatics engineering.",highlights:["Completed upper-division coursework across computer science, distributed systems, and software engineering."],expandedByDefault:!1},{id:"tucn-beng",kind:"education",organization:"Technical University of Cluj-Napoca",roleOrDegree:"BEng in Computer Science & Information Technology",period:"Oct. 2022 – Jul. 2026",location:"Cluj-Napoca, Romania",logo:"./logos/utcn.png",logoAlt:"Technical University of Cluj-Napoca logo",summary:"Undergraduate engineering degree spanning algorithms, computer architecture, operating systems, and applied AI.",highlights:["Bachelor thesis focused on 3D OCT retinal drusen evolution tracking with ResUNet segmentation and DINOv3 representations.","Research paper based on the bachelor thesis published in IEEE Xplore (IEEE ICASC 2026, DOI: 10.1109/ICASC71360.2026.11815716)."],expandedByDefault:!1}],tl=[{indexLabel:"01",projectId:"oct-3d-drusen",shortTitle:"3D OCT Drusen Tracking",subtitle:"Thesis · ResUNet + DINOv3",category:"ML & AI"},{indexLabel:"02",projectId:"energy-management-system",shortTitle:"Energy Mgmt System",subtitle:"Microservices · FastAPI + Phi-3",category:"Backend & Full-Stack"},{indexLabel:"03",projectId:"icu-los-predictor",shortTitle:"ICU Length of Stay",subtitle:"MIMIC-III · XGBoost + LIME",category:"ML & AI"},{indexLabel:"04",projectId:"ride-sharing-app",shortTitle:"Ride Sharing Platform",subtitle:"Point Quadtree · Spring + Vaadin",category:"Backend & Full-Stack"},{indexLabel:"05",projectId:"fpga-mmx-embedded",shortTitle:"FPGA MMX & Embedded",subtitle:"VHDL SIMD + C++ Robotics",category:"Systems & Graphics"},{indexLabel:"06",projectId:"tropical-grandprix",shortTitle:"Tropical GrandPrix",subtitle:"C++ · OpenGL + Blender",category:"Systems & Graphics"}],R0=[{id:"oct-3d-drusen",title:"3D OCT Drusen Evolution Tracking",shortTitle:"3D OCT Drusen Tracking",category:"ML & AI",context:"BEng Thesis · Medical Computer Vision · Published in IEEE Xplore (ICASC 2026)",stack:["Python","PyTorch","ResUNet","DINOv3","3D Visualization"],summary:"Deep learning pipeline combining retinal layer/drusen segmentation and 3D reconstruction with a multidimensional viewer to track age-related macular degeneration (AMD) progression across longitudinal OCT scans.",architecture:"Integrates a ResUNet segmentation stage with DINOv3 feature representations and volumetric alignment feeding an interactive multidimensional OCT inspection view.",highlights:["Couples automated segmentation with 3D volumetric reconstruction for longitudinal retinal evaluation.","Provides multidimensional slice and volume inspection to monitor drusen morphology over time.","Research paper published in IEEE Xplore (IEEE ICASC 2026, DOI: 10.1109/ICASC71360.2026.11815716)."],repoUrl:"https://github.com/razvicosma/OCT-3D-Drusen-Evolution-Tracking",paperUrl:"https://doi.org/10.1109/ICASC71360.2026.11815716",paperLabel:"IEEE Xplore Paper (DOI)",featured:!0},{id:"energy-management-system",title:"Energy Management System",shortTitle:"Energy Management System",category:"Backend & Full-Stack",context:"Distributed Microservices & Local AI",stack:["Python","FastAPI","PostgreSQL","RabbitMQ","WebSockets","Phi-3","Docker"],summary:"Microservices-based smart energy monitoring platform built with FastAPI, PostgreSQL, RabbitMQ, WebSockets, and Docker for real-time device telemetry, threshold alerting, and a local Phi-3 assistant.",architecture:"Decoupled FastAPI services backed by PostgreSQL communicating over RabbitMQ queues, pushing live consumption alerts via WebSockets and exposing a local Phi-3 query layer with prompt-engineered topic restrictions.",highlights:["Asynchronous device telemetry ingestion and decoupled service orchestration through RabbitMQ with PostgreSQL persistence.","Real-time WebSocket alerting paired with an integrated local Phi-3 language model assistant constrained via prompt-engineered topic restrictions."],repoUrl:"https://github.com/razvicosma/Energy-Management-System",featured:!0},{id:"icu-los-predictor",title:"ICU Length of Stay Predictor",shortTitle:"ICU Length of Stay",category:"ML & AI",context:"Clinical Tabular ML & Explainability",stack:["Python","Jupyter Notebook","XGBoost","LIME","Scikit-learn"],summary:"Explainable machine learning pipeline predicting hospital ICU length of stay for tachycardia patients using clinical records from the MIMIC-III dataset.",architecture:"Data preprocessing and cohort extraction over MIMIC-III feeding gradient-boosted trees (XGBoost) with local surrogate explanations generated via LIME.",highlights:["Models clinical stay duration on MIMIC-III tachycardia cohorts using XGBoost.","Surfaces per-patient feature attributions with LIME to keep predictions interpretable."],repoUrl:"https://github.com/razvicosma/ICU-Length-of-Stay-Prediction",featured:!0},{id:"ride-sharing-app",title:"Ride Sharing Platform",shortTitle:"Ride Sharing Platform",category:"Backend & Full-Stack",context:"Spatial Indexing & Full-Stack Engineering",stack:["Java","Spring Boot","Vaadin","Point Quadtree","JUnit"],summary:"Full-stack ride-sharing platform backed by custom Point Quadtree spatial indexing and driver-passenger matching algorithms.",architecture:"Spring Boot domain and matching services paired with a Vaadin web interface and an in-memory Point Quadtree spatial index verified by JUnit test suites.",highlights:["Implemented a custom Point Quadtree spatial index for fast proximity lookup and rider-driver pairing.","Covered core spatial and matching algorithms with comprehensive JUnit unit tests."],repoUrl:"https://github.com/razvicosma/Ride-Sharing-App",featured:!0},{id:"fpga-mmx-embedded",title:"Hardware, FPGA MMX SIMD & Embedded Systems",shortTitle:"FPGA MMX & Embedded",category:"Systems & Graphics",context:"Digital Hardware & Embedded Control",stack:["VHDL","FPGA","SIMD / MMX","C++","Embedded Sensors"],summary:"Hardware design of an MMX SIMD execution unit mapped to an FPGA for parallel multimedia instructions, alongside processor design and autonomous embedded robotics.",architecture:"Synthesizable VHDL datapath and SIMD ALU pipelines for FPGA targets, complemented by bare-metal C++ firmware for sensor acquisition and closed-loop actuation.",highlights:["Designed and mapped a Multimedia Extension (MMX) SIMD instruction unit onto FPGA hardware in VHDL.","Spans low-level digital logic (16-bit MIPS, hardware calculator) through embedded C++ sensing and robotics."],repoUrl:"https://github.com/razvicosma/Multimedia-Extension-Unit",secondaryLinksLabel:"Linked Hardware & Embedded Repositories",secondaryLinks:[{label:"16-Bit MIPS",url:"https://github.com/razvicosma/Single-Cycle-16-Bit-MIPS"},{label:"Pocket Calculator",url:"https://github.com/razvicosma/Pocket-Calculator"},{label:"Radar Detector",url:"https://github.com/razvicosma/Radar-Detector"},{label:"Line Follower Robot",url:"https://github.com/razvicosma/Line-Follower-Robot"}],featured:!0},{id:"tropical-grandprix",title:"Tropical GrandPrix Simulation",shortTitle:"Tropical GrandPrix",category:"Systems & Graphics",context:"Real-Time 3D Graphics & Rendering",stack:["C++","OpenGL","GLSL","Blender"],summary:"Interactive 3D racing simulation built from custom OpenGL shaders and Blender assets with dynamic lighting, weather systems, and free camera control.",architecture:"Real-time C++ rendering loop driving Blinn-Phong/dynamic lighting, directional day-night transitions, fog, rain particle passes, and exported Blender meshes.",highlights:["Implements dynamic lighting, rain and fog atmospheric effects, and smooth day-night cycles.","Includes custom Blender 3D track/vehicle modeling and interactive user-controlled camera navigation."],repoUrl:"https://github.com/razvicosma/Tropical-GrandPrix-Simulation",featured:!0},{id:"chat-server-ai",title:"Chat Server App with AI Rooms",shortTitle:"Chat Server · AI Rooms",category:"Backend & Full-Stack",context:"Real-Time Messaging & AI Rooms",stack:["Client-Server Architecture","Real-Time Messaging","AI Rooms"],summary:"Multi-room chat server application enabling real-time user conversations alongside dedicated AI-assisted rooms.",architecture:"Room-oriented server handling concurrent client sessions, channel routing, and automated AI participant responses inside dedicated rooms.",highlights:["Supports concurrent multi-room messaging with seamless switching between human and AI-assisted rooms.","Routes room context cleanly to keep conversational state isolated per channel."]},{id:"apartment-booking-app",title:"Apartment Booking App",shortTitle:"Apartment Booking App",category:"Backend & Full-Stack",context:"Desktop Full-Stack & Relational Data",stack:["Java","JavaFX","PostgreSQL","SQL"],summary:"Desktop property booking platform featuring user accounts, multi-criteria search filters, reservation management, and an administrative dashboard.",architecture:"Layered JavaFX client connected to a normalized PostgreSQL database schema for listings, bookings, and user roles.",highlights:["Supports account authentication, filtered property discovery, and end-to-end reservation workflows.","Includes an administrative dashboard for managing listings and booking records."],repoUrl:"https://github.com/razvicosma/Apartment-booking-app"},{id:"single-cycle-mips",title:"Single-Cycle 16-Bit MIPS Processor",shortTitle:"16-Bit MIPS Processor",category:"Systems & Graphics",context:"Computer Architecture · VHDL",stack:["VHDL","Digital Logic","MIPS Architecture"],summary:"Ground-up hardware implementation of a single-cycle 16-bit MIPS processor architecture.",architecture:"Modular VHDL design integrating instruction memory, register file, control unit, ALU, and data memory within a single-cycle datapath.",highlights:["Implements instruction fetch, decode, execute, memory access, and write-back stages in VHDL."],repoUrl:"https://github.com/razvicosma/Single-Cycle-16-Bit-MIPS"},{id:"pocket-calculator",title:"Hardware Pocket Calculator",shortTitle:"Pocket Calculator (VHDL)",category:"Systems & Graphics",context:"Digital System Design · VHDL",stack:["VHDL","Finite State Machines","Digital Logic"],summary:"Fully functional digital pocket calculator designed and verified entirely at the hardware logic level.",architecture:"Synthesizable VHDL arithmetic unit controlled by a finite-state machine handling operand input, operations, and display output.",highlights:["Built purely at the register-transfer and combinational logic level without software emulation."],repoUrl:"https://github.com/razvicosma/Pocket-Calculator"},{id:"radar-detector",title:"Embedded Radar Detector",shortTitle:"Radar Detector",category:"Systems & Graphics",context:"Embedded Systems · C++",stack:["C++","Embedded Hardware","Signal Acquisition"],summary:"Embedded software project interfacing directly with hardware peripherals to capture and detect radar signals.",architecture:"Low-level C++ firmware sampling sensor inputs and classifying thresholded signal events in real time.",highlights:["Direct hardware-software integration for deterministic radar signal detection."],repoUrl:"https://github.com/razvicosma/Radar-Detector"},{id:"line-follower-robot",title:"Autonomous Line Follower Robot",shortTitle:"Line Follower Robot",category:"Systems & Graphics",context:"Embedded Robotics · C++",stack:["C++","Embedded Control","Sensors"],summary:"Embedded control software enabling an autonomous robot to track and follow curved paths using continuous sensor feedback.",architecture:"Closed-loop C++ motor control translating optical array sensor readings into steering corrections.",highlights:["Real-time path tracking and motor actuation driven by on-board sensor telemetry."],repoUrl:"https://github.com/razvicosma/Line-Follower-Robot"},{id:"polynomial-calculator",title:"Polynomial Calculator",shortTitle:"Polynomial Calculator",category:"Backend & Full-Stack",context:"Desktop Application & Automated Testing",stack:["Java","JavaFX","JUnit"],summary:"Desktop mathematics application for symbolic polynomial operations including arithmetic, differentiation, and integration.",architecture:"Object-oriented polynomial model separated from a JavaFX user interface and backed by an automated JUnit test suite.",highlights:["Supports addition, subtraction, multiplication, division, derivatives, and indefinite integrals.","Validated across edge cases with automated JUnit unit tests."],repoUrl:"https://github.com/razvicosma/Polynomial-calculator"},{id:"public-transit-app",title:"Public Transit App",shortTitle:"Public Transit App",category:"Backend & Full-Stack",context:"Cross-Platform Mobile",stack:["Dart","Flutter"],summary:"Cross-platform mobile application helping commuters inspect public transit schedules and plan routes.",architecture:"Reactive Flutter widget hierarchy in Dart providing schedule browsing and route mapping views.",highlights:["Single-codebase mobile interface built in Dart and Flutter for schedule lookup and route planning."],repoUrl:"https://github.com/razvicosma/Public-Transit-App"},{id:"queue-management-system",title:"Queue Management System",shortTitle:"Queue Management System",category:"Backend & Full-Stack",context:"Concurrent Systems · Java",stack:["Java","Multithreading","Concurrency"],summary:"Multi-threaded Java simulation built to model, dispatch, and optimize real-time customer service queues.",architecture:"Concurrent thread-pool server workers coordinated by a central scheduler logging waiting times and throughput.",highlights:["Simulates concurrent client arrivals and multi-server dispatch strategies using Java threads."],repoUrl:"https://github.com/razvicosma/Queue-Management-System"},{id:"order-management-system",title:"Order Management System",shortTitle:"Order Management System",category:"Backend & Full-Stack",context:"Layered Business Logic · Java",stack:["Java","HTML","SQL"],summary:"Software tool to track, update, and process customer orders, inventory, and billing across their full lifecycle.",architecture:"Modular Java business and data-access layers paired with HTML reporting/views for order processing.",highlights:["Manages client records, inventory stock validation, and end-to-end order lifecycle updates."],repoUrl:"https://github.com/razvicosma/Order-Management-System"}],mu=[{id:"onlychuds-aluminium-trading-bot",title:"Aluminium Trading Bot",shortTitle:"Aluminium Trading Bot",category:"ML & AI",context:"HRT × muniQuant · Live Commodity Challenge · 1st Place",organization:"OnlyChuds",organizationUrl:"https://github.com/OnlyChuds",repoSlug:"aluminium-trading-bot",event:"HRT × muniQuant · Dec. 2026",challenge:"Live Commodity Challenge",placement:"1st Place (Trading)",placementRank:1,stack:["Python","Online State Machine","Walk-Forward Backtesting","WebSockets"],metrics:[{value:"+9.14%",label:"Ann. Return"},{value:"1.19",label:"Full Sharpe"},{value:"93.8%",label:"H2 OOS (170d) Win Rate"}],summary:"Causal online aluminium trading system built on 22 years of hourly data (68,904 hourly bars and 45,937 headlines), combining structural commodity signals with exact live-vs-backtest execution parity.",architecture:"A strictly causal StrategyEngine online state machine processes streaming bars and headlines identically in WebSocket live execution and walk-forward backtesting, verified via bot.py --verify.",highlights:["Trained and evaluated over 22 years of historical data spanning 68,904 hourly bars and 45,937 news headlines.","Combines dual crash-momentum shorts, Friday production effects, 72-bar macro drift, and physical-demand drought signals inside a strictly causal StrategyEngine.","Maintains 100% live-vs-backtest bar parity checked directly through bot.py --verify."],repoUrl:"https://github.com/OnlyChuds/aluminium-trading-bot"},{id:"onlychuds-hrt-algo-arena",title:"HRT Algo Arena",shortTitle:"HRT Algo Arena",category:"ML & AI",context:"HRT × muniQuant · Hudson River Trading Challenge · 2nd Place",organization:"OnlyChuds",organizationUrl:"https://github.com/OnlyChuds",repoSlug:"hrt-algo-arena",event:"HRT × muniQuant · Dec. 2026",challenge:"Hudson River Trading Challenge",placement:"2nd Place (Algo Design)",placementRank:2,stack:["Python","Bayesian Inference","Expectation-Maximization","HGBR","BFGS"],metrics:[{value:"0.57 → 3.52",label:"OOF Sharpe Lift"},{value:"10,000",label:"Sessions"},{value:"5-Fold",label:"Leak-Free CV"}],summary:"Quantitative trading strategy for the Hudson River Trading challenge that reverse-engineers the synthetic market simulator and couples Bayesian inference with gradient boosting and numerical optimization.",architecture:"Structural simulator recovery feeds a Bayesian EM + HistGradientBoostingRegressor (HGBR) + BFGS ensemble evaluated across 10,000 sessions using strict 5-fold leak-free cross-validation.",highlights:["Reverse-engineered the synthetic market simulator covering 80 companies, 5 sectors of 16, 50 canonical headline templates, 10-bar flat boxcar drift, the Garman–Klass proportional volatility law, and OU mispricing mean-reversion.","Lifted out-of-fold Sharpe from 0.57 to 3.52 via a Bayesian EM + HGBR + BFGS ensemble.","Validated across 10,000 sessions with 5-fold leak-free cross-validation."],repoUrl:"https://github.com/OnlyChuds/hrt-algo-arena"},{id:"onlychuds-agentic-social-honey-pot",title:"Agentic Social Honeypot",shortTitle:"Agentic Social Honeypot",category:"ML & AI",context:"START Hack Munich 2026 · revel8 Challenge · 3rd Place",organization:"OnlyChuds",organizationUrl:"https://github.com/OnlyChuds",repoSlug:"agentic-social-honey-pot",event:"START Hack Munich 2026",challenge:"revel8 Challenge",placement:"3rd Place",placementRank:3,stack:["Python","FastAPI","Next.js","TypeScript","SQLite WAL","vLLM","Playwright"],metrics:[{value:"6 Agents",label:"Specialized Roles"},{value:"6 States",label:"Deterministic FSM"},{value:"Live SSE",label:"Decision Replay"}],summary:"Multi-agent social honeypot platform coordinated by a deterministic Python state machine, paired with a real-time Target Intelligence and Campaign Monitor dashboard for live decision replay.",architecture:"Single-writer deterministic Python orchestrator (BOOT → RESEARCH → ENGAGE → WIN / DONE / ABORT) persisted in SQLite WAL, driving six specialized agents over FastAPI and vLLM with a Next.js live SSE dashboard and Playwright automation.",highlights:["Coordinates 6 specialized agents (OSINT, Profile, Identity, Strategy, Messaging, QA Gate) across 22 channels and 10-turn live calls.","Backed by 131 automated tests verifying the single-writer deterministic orchestrator and state transitions.","Streams a live SSE Target Intelligence & Campaign Monitor dashboard featuring a timeline scrubber and suspicion chart."],repoUrl:"https://github.com/OnlyChuds/agentic-social-honey-pot",demoUrl:"https://www.youtube.com/watch?v=31mLhBaz1e4",demoLabel:"Watch Demo Video"},{id:"onlychuds-takt-engine",title:"Takt",shortTitle:"Takt",category:"ML & AI",context:"CSEE × OpenAI Hackathon 2026 · Lio Challenge",organization:"OnlyChuds",organizationUrl:"https://github.com/OnlyChuds",repoSlug:"takt-engine",event:"CSEE × OpenAI Hackathon 2026",challenge:"Lio Challenge",license:"MIT License",stack:["Python","FastAPI","Next.js","TypeScript","Gemini","Agentic RAG"],metrics:[{value:"80k vs. 8k",label:"Acme Pilot Audit"},{value:"18 Rules",label:"Risk Detection"},{value:"MIT",label:"Open Source"}],summary:"Open-source AI procurement agent suite for manufacturers that audits ERP records against signed delivery slips, shipment updates, and supplier contracts to surface discrepancies before they stall production.",architecture:"FastAPI backend combining Gemini-powered Agentic RAG and an 18-rule deterministic risk detector with multilingual reply parsing, paired with a Next.js operations UI exposing 7 live-editable plant approval policies.",highlights:["Reconciles ERP records against signed delivery slips, shipment updates, and supplier contracts — catching an 80,000 vs. 8,000 label discrepancy in the Acme pilot.","Evaluates procurement risk through 18 detection rules and supports multilingual reply parsing across en, de, zh, ko, and pl.","Includes 7 live-editable plant approval policies released under the MIT License."],repoUrl:"https://github.com/OnlyChuds/takt-engine"}],Qa=[{id:"onlychuds",name:"OnlyChuds",displayPrefix:"Only",displayItalic:"Chuds",monogram:"OC",handle:"github.com/OnlyChuds",url:"https://github.com/OnlyChuds",founded:"Nov. 2026",teamLabel:"3-Person Hackathon Team",bio:"Three-person engineering team building quantitative trading systems, deterministic multi-agent platforms, and applied AI prototypes for European hackathons and live competitions.",scope:"Quantitative Trading · Multi-Agent Systems · Applied AI Prototypes",members:[{name:"Sebastian Duica",handle:"@pireu2",githubUrl:"https://github.com/pireu2"},{name:"Răzvan Cosma",handle:"@razvicosma",githubUrl:"https://github.com/razvicosma",isSelf:!0},{name:"Cosmin Tianu",handle:"@cosmintianu",githubUrl:"https://github.com/cosmintianu"}],podiums:[{rank:1,placement:"1st Place (Trading)",event:"HRT × muniQuant · Dec. 2026",challenge:"Live Commodity Challenge",projectTitle:"Aluminium Trading Bot",projectId:"onlychuds-aluminium-trading-bot"},{rank:2,placement:"2nd Place (Algo Design)",event:"HRT × muniQuant · Dec. 2026",challenge:"Hudson River Trading Challenge",projectTitle:"HRT Algo Arena",projectId:"onlychuds-hrt-algo-arena"},{rank:3,placement:"3rd Place",event:"START Hack Munich 2026",challenge:"revel8 Challenge",projectTitle:"Agentic Social Honeypot",projectId:"onlychuds-agentic-social-honey-pot"}],projectIds:["onlychuds-aluminium-trading-bot","onlychuds-hrt-algo-arena","onlychuds-agentic-social-honey-pot","onlychuds-takt-engine"]}],fu=[...R0,...mu],gu=[{title:"HRT × muniQuant — 1st Place (Trading)",period:"Dec. 2026",context:"Live Commodity Challenge · OnlyChuds",organization:"OnlyChuds",projectId:"onlychuds-aluminium-trading-bot",description:"Won 1st Place in the live commodity trading challenge with a strictly causal online aluminium StrategyEngine trained on 22 years of hourly data (+9.14% ann. return, 1.19 full Sharpe, 93.8% H2 OOS (170d) win rate)."},{title:"HRT × muniQuant — 2nd Place (Algo Design)",period:"Dec. 2026",context:"Hudson River Trading Challenge · OnlyChuds",organization:"OnlyChuds",projectId:"onlychuds-hrt-algo-arena",description:"Earned 2nd Place in algorithmic design by reverse-engineering the synthetic market simulator and building a Bayesian EM + HGBR + BFGS ensemble lifting OOF Sharpe from 0.57 to 3.52 across 10,000 sessions."},{title:"START Hack Munich 2026 — 3rd Place",period:"2026",context:"revel8 Challenge · OnlyChuds",organization:"OnlyChuds",projectId:"onlychuds-agentic-social-honey-pot",description:"Placed 3rd with a deterministic 6-state, 6-agent social honeypot orchestrator, 131 automated tests, and a live SSE Target Intelligence & Campaign Monitor dashboard."},{title:"TUM.ai EHL Finale",period:"Oct. 2026",context:"BMW Group Challenge · Munich",description:"Finalist at the TUM.ai Entrepreneurship Hackathon League for an agentic AI product requirements platform built for the BMW Group challenge."},{title:"AI & Cyber @ TU Sofia — Best Project Award",period:"Nov. 2025",context:"Technical University of Sofia · BIP",description:"Awarded Best Project for building a BERT-based spam detection model in a multicultural engineering team."},{title:"Innovation Labs",period:"Mar. 2024",context:"National Start-Up Accelerator · Romania",description:"Qualified for the national start-up accelerator from a nationwide hackathon, leading product mockups and financial analysis."},{title:"JunctionX Budapest",period:"Nov. 2023",context:"International 48-Hour Hackathon · Budapest",description:"Competed in an international 48-hour engineering hackathon building a rapid software prototype under tight deadlines."},{title:"Cloudflight Coding Contest",period:"38th & 39th Editions",context:"Algorithmic Programming Competition",description:"Competed in the 38th and 39th editions solving timed algorithmic and optimization challenges."},{title:"First Tech Challenge",period:"2018 & 2019 Seasons",context:"Competitive Robotics · National Stage",description:"Reached the national stage across two consecutive seasons in high-school competitive robotics."}],vu=[{organization:"Erasmus Student Network (ESN Cluj-Napoca)",role:"Volunteer",period:"Sept. 2025 – Jul. 2026",description:"Supported incoming international exchange students with academic onboarding, logistics, and community events."},{organization:"NASA Space Apps Challenge Cluj-Napoca",role:"Organizer & Volunteer",period:"Oct. 2025",description:"Co-organized and supported participants during the local Cluj-Napoca edition of the global space and earth-science hackathon."},{organization:"EUT+ Week — TUCN",role:"Event Volunteer",period:"Oct. 2025",description:"Assisted with event coordination and hosting during the European University of Technology alliance week in Cluj-Napoca."}],yu=[{domain:"Languages",items:["Python","Java","C / C++","SQL","VHDL","Dart","TypeScript / JavaScript","HTML / CSS"]},{domain:"ML & Data Science",items:["PyTorch","Transformers (BERT · DINOv3)","ResUNet","XGBoost","Scikit-learn","LIME","LLM Integration (Phi-3)","3D Medical Imaging (OCT)","Jupyter"]},{domain:"Backend & Cloud",items:["Spring Boot","FastAPI","Flask","RabbitMQ","WebSockets","PostgreSQL","REST APIs & Swagger","Vaadin","JavaFX","Flutter","JUnit","Git"]},{domain:"Tools, Hardware & Graphics",items:["OpenGL","Blender","FPGA & Digital Logic","Embedded C++","Docker","Linux","Agile / Scrum","QA & Mainframe Workflows"]}];function bu(){return R0}function F0(e){return e.projectIds.map(t=>D0(t)).filter(t=>t!==void 0)}function D0(e){return fu.find(t=>t.id===e)}const Mu=["a[href]","button:not([disabled])","input:not([disabled])","select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(", ");function Ht(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Pr(e){try{const t=new URL(e,window.location.origin);return t.protocol==="https:"||t.protocol==="http:"?t.href:null}catch{return null}}function wu(e,t="Related Repositories"){if(!e||e.length===0)return"";const o=e.map(n=>{const s=Pr(n.url);return s?`<a class="project-modal-secondary-pill" href="${Ht(s)}" target="_blank" rel="noopener noreferrer">${Ht(n.label)}<span class="sr-only"> (opens in new tab)</span></a>`:""}).filter(Boolean).join("");return o?`
    <div class="project-modal-secondary">
      <span class="project-modal-secondary-label">${Ht(t)}</span>
      <div class="project-modal-secondary-list">${o}</div>
    </div>
  `:""}function Su(e){const t=[];if(e.placement){const o=e.placementRank?` data-rank="${e.placementRank}"`:"";t.push(`<span class="org-project-badge"${o}>${Ht(e.placement)}</span>`)}return e.license&&t.push(`<span class="org-project-badge is-license">${Ht(e.license)}</span>`),t.length===0?"":`<div class="project-modal-badges">${t.join("")}</div>`}function Tu(e){return!e.metrics||e.metrics.length===0?"":`<dl class="org-project-metrics project-modal-metrics">${e.metrics.map(o=>`
        <div class="org-project-metric">
          <dt class="org-project-metric-label">${Ht(o.label)}</dt>
          <dd class="org-project-metric-value tabular-nums">${Ht(o.value)}</dd>
        </div>
      `).join("")}</dl>`}function xu(e){const t=e.repoUrl?Pr(e.repoUrl):null,o=e.paperUrl?Pr(e.paperUrl):null,n=e.demoUrl?Pr(e.demoUrl):null,s=e.organizationUrl?Pr(e.organizationUrl):null,r=[];if(t&&r.push(`<a class="project-modal-repo-btn" href="${Ht(t)}" target="_blank" rel="noopener noreferrer"><span>View Repository on GitHub</span><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10L10 4M5 4H10V9" /></svg><span class="sr-only"> (opens in new tab)</span></a>`),o){const l=e.paperLabel??"Read Published Paper (DOI)";r.push(`<a class="project-modal-demo-btn" href="${Ht(o)}" target="_blank" rel="noopener noreferrer"><span>${Ht(l)}</span><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10L10 4M5 4H10V9" /></svg><span class="sr-only"> (opens in new tab)</span></a>`)}if(n){const l=e.demoLabel??"Watch Demo Video";r.push(`<a class="project-modal-demo-btn" href="${Ht(n)}" target="_blank" rel="noopener noreferrer"><span>${Ht(l)}</span><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3.5L10.5 7L5 10.5V3.5Z" /></svg><span class="sr-only"> (opens in new tab)</span></a>`)}if(s){const l=`${e.organization??"OnlyChuds"} on GitHub`;r.push(`<a class="project-modal-org-btn" href="${Ht(s)}" target="_blank" rel="noopener noreferrer"><span>${Ht(l)}</span><span aria-hidden="true">↗</span><span class="sr-only"> (opens in new tab)</span></a>`)}const a=r.length>0?`<div class="project-modal-links-row">${r.join("")}</div>`:"",i=t?"":'<p class="project-modal-status-note">Private or academic repository — architectural details documented above.</p>',d=wu(e.secondaryLinks,e.secondaryLinksLabel);return`
    <section class="project-modal-section project-modal-links" aria-labelledby="modal-links-title">
      <h3 id="modal-links-title" class="project-modal-heading">Verified Links</h3>
      <div class="project-modal-links-body">
        ${a}
        ${i}
        ${d}
      </div>
    </section>
  `}function Au(e){const t=e.highlights.map(a=>`<li>${Ht(a)}</li>`).join(""),o=e.stack.map(a=>`<li class="project-modal-tag">${Ht(a)}</li>`).join(""),n=e.organization?`<span class="project-modal-org">${Ht(e.organization)}</span><span class="project-modal-meta-sep" aria-hidden="true">/</span>`:"",s=Su(e),r=Tu(e);return`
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
          <span class="project-modal-category">${Ht(e.category)}</span>
          <span class="project-modal-meta-sep" aria-hidden="true">/</span>
          <span class="project-modal-context">${Ht(e.context)}</span>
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
      <h2 id="modal-project-title" class="project-modal-title">${Ht(e.title)}</h2>
      <p class="project-modal-summary">${Ht(e.summary)}</p>
      ${r}

      <section class="project-modal-section" aria-labelledby="modal-arch-title">
        <h3 id="modal-arch-title" class="project-modal-heading">Architecture &amp; Implementation</h3>
        <p class="project-modal-architecture">${Ht(e.architecture)}</p>
      </section>

      <section class="project-modal-section" aria-labelledby="modal-highlights-title">
        <h3 id="modal-highlights-title" class="project-modal-heading">Key Highlights</h3>
        <ul class="project-modal-highlights">${t}</ul>
      </section>

      <section class="project-modal-section" aria-labelledby="modal-stack-title">
        <h3 id="modal-stack-title" class="project-modal-heading">Tech Stack</h3>
        <ul class="project-modal-stack">${o}</ul>
      </section>

      ${xu(e)}
    </div>
  `}function zl(e){return Array.from(e.querySelectorAll(Mu)).filter(t=>!t.hasAttribute("disabled")&&t.getAttribute("aria-hidden")!=="true")}function Cu(e){let t=!1,o=null;const n=()=>e.querySelector(".project-modal"),s=()=>{if(!t)return;t=!1,document.removeEventListener("keydown",r),document.removeEventListener("focusin",a),e.removeAttribute("data-modal-open"),e.innerHTML="",document.querySelector('[data-modal-open="true"]')||document.body.classList.remove("modal-open");const l=o;o=null,l&&l.isConnected&&l.focus({preventScroll:!0})},r=l=>{if(!t)return;if(l.key==="Escape"){l.preventDefault(),s();return}if(l.key!=="Tab")return;const u=n();if(!u)return;const h=zl(u);if(h.length===0){l.preventDefault(),u.focus({preventScroll:!0});return}const p=h[0],c=h[h.length-1],m=document.activeElement;if(l.shiftKey){(m===p||m===u||!u.contains(m))&&(l.preventDefault(),c.focus({preventScroll:!0}));return}(m===c||!u.contains(m))&&(l.preventDefault(),p.focus({preventScroll:!0}))},a=l=>{if(!t)return;const u=n();u&&l.target instanceof Node&&!u.contains(l.target)&&(zl(u)[0]??u).focus({preventScroll:!0})};return e.addEventListener("click",l=>{if(!t||!(l.target instanceof Element))return;const u=l.target.closest('[data-close-modal="true"]');u&&e.contains(u)&&s()}),{open:l=>{var c;const u=D0(l);if(!u)return;t||(o=document.activeElement instanceof HTMLElement?document.activeElement:null),t=!0,e.innerHTML=Au(u),e.setAttribute("data-modal-open","true"),document.body.classList.add("modal-open"),document.addEventListener("keydown",r),document.addEventListener("focusin",a);const h=e.querySelector(".modal-close-btn"),p=n();(c=h??p)==null||c.focus({preventScroll:!0})},close:s,isOpen:()=>t}}const Xs=Qa.find(e=>e.id==="onlychuds"),L0=(Xs==null?void 0:Xs.url)??"https://github.com/OnlyChuds",Ya=(Xs==null?void 0:Xs.handle)??"github.com/OnlyChuds",Pu=.018,Eu=.016,Gl=.004,Ul=.972,ku=.028;let js=null;function Ie(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function jr(e){return Math.max(0,Math.min(1,e))}function un(e){const t=jr(e);return t*t*(3-2*t)}function N0(e){let t=Ie(e.before);t.includes("Răzvan-Claudiu ")&&(t=t.replace("Răzvan-Claudiu ",'<span class="nowrap-phrase">Răzvan-Claudiu</span> '));const o=Ie(e.italic),n=e.after?Ie(e.after):"";return`<span class="reveal-line"><span>${t}<em>${o}</em>${n}</span></span>`}function Iu(e){switch(e.role){case"identity":return`
        <div class="scroll-cue" aria-hidden="true">
          <span class="scroll-cue-label">Scroll to explore</span>
          <span class="scroll-cue-line"></span>
        </div>
      `;case"architecture":return`
        <div class="pillar-callouts" aria-label="Core engineering disciplines">
          ${I0.map(t=>`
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
          ${Ji.map((t,o)=>`
              <article
                class="milestone-callout milestone-callout--${t.side}"
                data-milestone-index="${o}"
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
            ${el.map(t=>`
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
              href="${Ie(L0)}"
              target="_blank"
              rel="noopener noreferrer"
              tabindex="-1"
              aria-label="${Ie(`Open ${Ya} on GitHub (opens in new tab)`)}"
            >
              <span>${Ie(Ya)}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <p class="onlychuds-hint">Select a project node or button to inspect architecture</p>
        </div>
      `;case"works":return`
        <div class="gallery-strip">
          <div class="gallery-strip-list" role="group" aria-label="Selected engineering works">
            ${tl.map((t,o)=>`
                <button
                  type="button"
                  class="gallery-strip-btn"
                  data-project-id="${Ie(t.projectId)}"
                  data-panel-index="${o}"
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
          ${_0.map(t=>`<span class="recognition-item" role="listitem">${Ie(t)}</span>`).join("")}
        </div>
      `;case"research":case"systems":return""}}function _u(){return`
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
  `}function Ru(){return`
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
  `}function Fu(){return`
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
  `}function Du(){return`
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
  `}function Lu(e,t,o){const n=e.role==="identity",s=n?"h1":"h2",r=e.role==="architecture"||e.role==="trajectory"||e.role==="onlychuds"||e.role==="works"||e.role==="horizon",a=`
    <p class="fallback-eyebrow">${Ie(e.chapter)} / ${o} · ${Ie(e.label)}</p>
    <${s} class="fallback-headline">${N0(e.headline)}</${s}>
    <div class="fallback-copy">
      ${e.copy.map(u=>`<p>${Ie(u)}</p>`).join("")}
    </div>
  `;let i="",d="";switch(e.role){case"identity":d=`<div class="fallback-visual" aria-hidden="true">${_u()}</div>`;break;case"architecture":i=`
        <div class="fallback-pillars" aria-label="Core engineering disciplines">
          ${I0.map(u=>`
              <div class="fallback-pillar-card">
                <span class="pillar-index">${Ie(u.index)}</span>
                <h3 class="pillar-title">${Ie(u.title)}</h3>
                <p class="pillar-detail">${Ie(u.detail)}</p>
              </div>
            `).join("")}
        </div>
      `;break;case"trajectory":i=`
        <div class="fallback-milestones" aria-label="Engineering and academic milestones">
          ${Ji.map(u=>`
              <article class="fallback-milestone-card">
                <span class="milestone-period">${Ie(u.period)}</span>
                <h3 class="milestone-organization">${Ie(u.organization)}</h3>
                <p class="milestone-role">${Ie(u.role)}</p>
                <p class="milestone-detail">${Ie(u.detail)}</p>
              </article>
            `).join("")}
        </div>
      `;break;case"research":d=`<div class="fallback-visual" aria-hidden="true">${Ru()}</div>`;break;case"systems":d=`<div class="fallback-visual" aria-hidden="true">${Fu()}</div>`;break;case"onlychuds":i=`
        <div class="fallback-onlychuds" role="group" aria-label="OnlyChuds collective projects">
          <div class="fallback-onlychuds-grid">
            ${el.map(u=>`
                <button
                  type="button"
                  class="fallback-project-btn fallback-onlychuds-btn"
                  data-project-id="${Ie(u.projectId)}"
                  data-onlychuds-project="${Ie(u.projectId)}"
                  data-onlychuds-node="${u.nodeIndex}"
                  aria-label="${Ie(`${u.indexLabel} · ${u.badge} — ${u.title}. Inspect project`)}"
                >
                  <span class="fallback-index">${Ie(u.indexLabel)} · ${Ie(u.badge)}</span>
                  <span class="fallback-project-title">${Ie(u.title)}</span>
                </button>
              `).join("")}
          </div>
          <a
            class="onlychuds-org-link fallback-onlychuds-org-link"
            href="${Ie(L0)}"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="${Ie(`Open ${Ya} on GitHub (opens in new tab)`)}"
          >
            <span>${Ie(Ya)}</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      `;break;case"works":i=`
        <div class="fallback-gallery" role="group" aria-label="Selected engineering works">
          ${tl.map(u=>`
              <button
                type="button"
                class="fallback-project-btn"
                data-project-id="${Ie(u.projectId)}"
                aria-label="${Ie(`${u.indexLabel} ${u.shortTitle} — ${u.subtitle}. Inspect project`)}"
              >
                <span class="fallback-index">${Ie(u.indexLabel)} · ${Ie(u.category)}</span>
                <span class="fallback-project-title">${Ie(u.shortTitle)}</span>
                <span class="fallback-project-subtitle">${Ie(u.subtitle)}</span>
              </button>
            `).join("")}
        </div>
      `;break;case"horizon":i=`
        <div class="fallback-recognition" role="list" aria-label="Awards and community recognition">
          ${_0.map(u=>`<span class="recognition-item" role="listitem">${Ie(u)}</span>`).join("")}
        </div>
        <div class="fallback-visual" aria-hidden="true">${Du()}</div>
      `;break}return`
    <article
      class="${["fallback-chapter",`fallback-chapter--${Ie(e.role)}`,n?"fallback-chapter--hero":"",r?"fallback-chapter--wide":""].filter(Boolean).join(" ")}"
      data-scene-index="${t}"
      data-scene-role="${Ie(e.role)}"
    >
      <div class="fallback-chapter-inner">
        <div class="fallback-meta">
          ${a}
          ${i}
        </div>
        ${d}
      </div>
    </article>
  `}function Nu(e){const t=document.getElementById("film-stage");if(!t)return;const o=jr(e),n=t.getBoundingClientRect().top+window.scrollY,s=Math.max(0,t.offsetHeight-window.innerHeight),r=window.matchMedia("(prefers-reduced-motion: reduce)").matches;window.scrollTo({top:n+s*o,behavior:r?"auto":"smooth"})}function Bu(e){const t=document.querySelector(".chrome-progress");if(!t)return[];t.removeAttribute("aria-hidden"),t.setAttribute("role","navigation"),t.setAttribute("aria-label","Film chapters"),t.querySelectorAll(".chrome-tick").forEach(n=>n.remove());const o=t.querySelector("#chapter-fill")??document.getElementById("chapter-fill");return o&&o.setAttribute("aria-hidden","true"),ao.map((n,s)=>{const r=Math.max(.01,n.end-n.start),a=document.createElement("button");a.type="button",a.className="chrome-tick",n.role==="identity"&&(a.classList.add("is-active"),a.setAttribute("aria-current","step")),a.style.flexGrow=r.toFixed(4),a.dataset.sceneIndex=String(s),a.dataset.sceneRole=n.role,a.setAttribute("aria-label",`${n.chapter} / ${n.label}`),a.title=`${n.chapter} · ${n.label}`;const i=jr((n.start+n.end)*.5);return a.addEventListener("click",()=>{e?e(i):Nu(i)}),t.appendChild(a),a})}function B0(e,t){const o=Array.from(e.querySelectorAll(".scene-overlay")),n=o.map(W=>W.querySelector(".scene-copy-anchor")),s=o.map(W=>W.querySelector(".scene-eyebrow")),r=o.map(W=>W.querySelector(".reveal-line > span")),a=o.map(W=>W.querySelector(".scene-copy")),i=ao.find(W=>W.role==="architecture"),d=(i==null?void 0:i.start)??.11,l=(i==null?void 0:i.end)??.23,u=Math.max(.06,l-d),h=e.querySelector('.scene-overlay--architecture, [data-scene-role="architecture"]')??null,p=h?Array.from(h.querySelectorAll(".pillar-callout")):[],c=Math.max(1,p.length),m=d+u*.14,f=u*.08,g=u*.2,y=u*.16,M=u*.04,b=l-.008-y-(c-1)*M,S=p.map((W,N)=>N),w=p.map((W,N)=>W.classList.contains("pillar-callout--right")||W.dataset.side==="right"||!W.classList.contains("pillar-callout--left")&&N%2===1?12:-12),T=ao.find(W=>W.role==="trajectory"),A=(T==null?void 0:T.start)??.23,P=(T==null?void 0:T.end)??.37,C=Array.from(e.querySelectorAll(".milestone-callout")),R=C.map((W,N)=>{var $;const ne=Number(W.dataset.center);return Number.isFinite(ne)?ne:(($=Ji[N])==null?void 0:$.progressCenter)??(A+P)*.5}),k=Array.from(e.querySelectorAll(".gallery-strip-btn")),D=Array.from(e.querySelectorAll(".onlychuds-strip-btn")),H=e.querySelector(".onlychuds-strip .onlychuds-org-link"),z=t??Array.from(document.querySelectorAll(".chrome-progress .chrome-tick"));return{hudRoot:e,overlays:o,copyAnchors:n,eyebrows:s,headlineSpans:r,copyBlocks:a,overlayOpacityStr:new Array(o.length).fill(""),overlayTransformStr:new Array(o.length).fill(""),overlayVisible:new Array(o.length).fill(null),overlayActive:new Array(o.length).fill(null),eyebrowTransformStr:new Array(o.length).fill(""),eyebrowOpacityStr:new Array(o.length).fill(""),headlineSpanTransformStr:new Array(o.length).fill(""),copyBlockTransformStr:new Array(o.length).fill(""),copyBlockOpacityStr:new Array(o.length).fill(""),pillars:p,pillarIndices:S,pillarDirX:w,pillarOpacityStr:new Array(p.length).fill(""),pillarTransformStr:new Array(p.length).fill(""),pillarVisible:new Array(p.length).fill(null),archStart:d,archEnd:l,pillarInStart:m,pillarInStep:f,pillarInDuration:g,pillarOutStart:b,pillarOutStep:M,pillarOutDuration:y,milestones:C,milestoneCenters:R,milestoneOpacityStr:new Array(C.length).fill(""),milestoneVisible:new Array(C.length).fill(null),milestoneTransformStr:new Array(C.length).fill(""),milestoneActive:new Array(C.length).fill(null),trajStart:A,trajEnd:P,galleryBtns:k,onlyChudsBtns:D,onlyChudsOrgLink:H,chapterTicks:z,tickActive:new Array(z.length).fill(null),tickProgressStr:new Array(z.length).fill(""),chapterIndex:document.getElementById("chapter-index"),chapterName:document.getElementById("chapter-name"),chapterFill:document.getElementById("chapter-fill"),reducedMotionQuery:window.matchMedia("(prefers-reduced-motion: reduce)"),lastProgress:Number.NaN,lastActiveScene:-1,lastIsWorksActive:null,lastIsOnlyChudsActive:null,lastChapterFillStr:"",lastChapterIndexText:"",lastChapterNameText:"",lastPillarsActive:null,lastMilestoneIndex:-1,lastHoveredIndex:-2,lastHudTailOpacity:""}}function Ou(e,t,o,n,s){const r=typeof o=="function"?{...s,onSelectWork:o,onHoverWork:s==null?void 0:s.onHoverWork}:o,a=r.onSelectWork,i=r.onHoverWork,d=r.onOnlyChudsSelect??a,l=r.onOnlyChudsHover,u=r.onChapterJump,h=String(ao.length).padStart(2,"0");e.innerHTML=ao.map((f,g)=>{const y=f.role==="identity",M=f.role==="works",v=y?"h1":"h2",b=f.eyebrow?Ie(f.eyebrow):`${Ie(f.chapter)} / ${Ie(f.label)}`;return`
      <section
        class="${["scene-overlay",`scene-overlay--${Ie(f.role)}`,y?"scene-overlay--hero":"",M?"scene-overlay--gallery":"",y?"is-active":""].filter(Boolean).join(" ")}"
        data-scene-index="${g}"
        data-scene="${g+1}"
        data-scene-id="${Ie(f.id)}"
        data-scene-role="${Ie(f.role)}"
        aria-hidden="${y?"false":"true"}"
      >
        <div class="scene-copy-anchor">
          <p class="scene-eyebrow">${b}</p>
          <${v} class="scene-headline">${N0(f.headline)}</${v}>
          <div class="scene-copy">
            ${f.copy.map(w=>`<p>${Ie(w)}</p>`).join("")}
          </div>
        </div>
        ${Iu(f)}
      </section>
    `}).join(""),t.innerHTML=`
    <div class="fallback-narrative">
      ${ao.map((f,g)=>Lu(f,g,h)).join("")}
    </div>
  `;const p=Bu(u);js=B0(e,p),js.galleryBtns.forEach((f,g)=>{var M;const y=f.dataset.projectId??((M=tl[g])==null?void 0:M.projectId)??"";f.addEventListener("click",()=>{y&&(a==null||a(y))}),f.addEventListener("mouseenter",()=>{i==null||i(g)}),f.addEventListener("focus",()=>{i==null||i(g)}),f.addEventListener("mouseleave",()=>{i==null||i(-1)}),f.addEventListener("blur",()=>{i==null||i(-1)})}),js.onlyChudsBtns.forEach((f,g)=>{const y=el[g],M=f.dataset.onlychudsProject??(y==null?void 0:y.projectId)??"",v=Number(f.dataset.onlychudsNode),b=Number.isFinite(v)?v:(y==null?void 0:y.nodeIndex)??-1;f.addEventListener("click",()=>{M&&(d==null||d(M))}),f.addEventListener("pointerenter",()=>{l==null||l(b)}),f.addEventListener("focus",()=>{l==null||l(b)}),f.addEventListener("pointerleave",()=>{l==null||l(-1)}),f.addEventListener("blur",()=>{l==null||l(-1)})}),Array.from(t.querySelectorAll(".fallback-project-btn:not(.fallback-onlychuds-btn)")).forEach(f=>{const g=f.dataset.projectId??"";f.addEventListener("click",()=>{g&&(a==null||a(g))})}),Array.from(t.querySelectorAll(".fallback-onlychuds-btn")).forEach(f=>{const g=f.dataset.onlychudsProject??f.dataset.projectId??"";f.addEventListener("click",()=>{g&&(d==null||d(g))})}),ns(0,-1)}function ns(e,t=-1){if(!js){const a=document.getElementById("film-hud");if(!a)return;js=B0(a)}const o=js,n=Number.isFinite(e)?jr(e):0,s=n!==o.lastProgress,r=t!==o.lastHoveredIndex;if(!(!s&&!r)){if(s){o.lastProgress=n;let a=ao.length-1;for(let m=0;m<ao.length;m+=1){const f=ao[m],g=m===ao.length-1;if(n>=f.start&&(g?n<=f.end:n<f.end)){a=m;break}}const i=a!==o.lastActiveScene,d=o.reducedMotionQuery.matches;for(let m=0;m<o.overlays.length;m+=1){const f=o.overlays[m],g=ao[m];if(!g)continue;const y=m===0,M=m===ao.length-1,v=y?0:g.start+Gl,b=M?1:g.end-Gl,S=m===a;let w=0,T=0,A=0;n>=v&&n<=b?(w=y?1:un((n-v)/Pu),T=M?1:un((b-n)/Eu),A=Math.min(w,T)):n<v?(w=0,T=1):(w=1,T=0);const P=A===0?"0":A===1?"1":A.toFixed(3);P!==o.overlayOpacityStr[m]&&(f.style.opacity=P,o.overlayOpacityStr[m]=P);const C=o.overlayVisible[m],R=A>.005;if(R!==C&&(f.style.visibility=R?"visible":"hidden",o.overlayVisible[m]=R),R||C!==!1){const k=o.copyAnchors[m];if(k){const x=d?0:(1-w)*20,le=d?0:(1-T)*-14,Z=x+le,L=Math.abs(Z)<.05?0:Z,E=d?1:.985+.015*A,B=`translate3d(0, ${L.toFixed(1)}px, 0) scale(${E.toFixed(4)})`;B!==o.overlayTransformStr[m]&&(k.style.transform=B,o.overlayTransformStr[m]=B)}const D=un(w/.72),H=un((w-.1)/.85),z=T,W=un((w-.22)/.78),N=o.eyebrows[m];if(N){const x=d?0:(1-D)*10,Z=`translate3d(0, ${(Math.abs(x)<.05?0:x).toFixed(1)}px, 0)`;Z!==o.eyebrowTransformStr[m]&&(N.style.transform=Z,o.eyebrowTransformStr[m]=Z);const L=Math.min(D,T),E=L===0?"0":L===1?"1":L.toFixed(3);E!==o.eyebrowOpacityStr[m]&&(N.style.opacity=E,o.eyebrowOpacityStr[m]=E)}const ne=o.headlineSpans[m];if(ne){const x=d?0:(1-H)*105+(1-z)*-65,Z=`translate3d(0, ${(Math.abs(x)<.05?0:x).toFixed(1)}%, 0)`;Z!==o.headlineSpanTransformStr[m]&&(ne.style.transform=Z,o.headlineSpanTransformStr[m]=Z)}const $=o.copyBlocks[m];if($){const x=d?0:(1-W)*14,Z=`translate3d(0, ${(Math.abs(x)<.05?0:x).toFixed(1)}px, 0)`;Z!==o.copyBlockTransformStr[m]&&($.style.transform=Z,o.copyBlockTransformStr[m]=Z);const L=Math.min(W,T),E=L===0?"0":L===1?"1":L.toFixed(3);E!==o.copyBlockOpacityStr[m]&&($.style.opacity=E,o.copyBlockOpacityStr[m]=E)}}S!==o.overlayActive[m]&&(f.classList.toggle("is-active",S),f.setAttribute("aria-hidden",S?"false":"true"),f.style.pointerEvents=S?"":"none",o.overlayActive[m]=S)}if(i){const m=ao[a],f=(m==null?void 0:m.role)==="works";if(f!==o.lastIsWorksActive){for(let y=0;y<o.galleryBtns.length;y+=1)o.galleryBtns[y].tabIndex=f?0:-1;o.lastIsWorksActive=f}const g=(m==null?void 0:m.role)==="onlychuds";if(g!==o.lastIsOnlyChudsActive){for(let y=0;y<o.onlyChudsBtns.length;y+=1)o.onlyChudsBtns[y].tabIndex=g?0:-1;o.onlyChudsOrgLink&&(o.onlyChudsOrgLink.tabIndex=g?0:-1),o.lastIsOnlyChudsActive=g}for(let y=0;y<o.chapterTicks.length;y+=1){const M=o.chapterTicks[y],v=y===a;v!==o.tickActive[y]&&(M.classList.toggle("is-active",v),v?M.setAttribute("aria-current","step"):M.removeAttribute("aria-current"),o.tickActive[y]=v)}if(m){const y=`${m.chapter} / ${String(ao.length).padStart(2,"0")}`;o.chapterIndex&&y!==o.lastChapterIndexText&&(o.chapterIndex.textContent=y,o.lastChapterIndexText=y),o.chapterName&&m.label!==o.lastChapterNameText&&(o.chapterName.textContent=m.label,o.lastChapterNameText=m.label)}o.lastActiveScene=a}if(o.chapterFill){const m=`scaleX(${n.toFixed(4)})`;m!==o.lastChapterFillStr&&(o.chapterFill.style.transform=m,o.lastChapterFillStr=m)}for(let m=0;m<o.chapterTicks.length;m+=1){const f=ao[m];if(!f)continue;const g=Math.max(1e-4,f.end-f.start),y=jr((n-f.start)/g),M=y===0?"0":y===1?"1":y.toFixed(3);M!==o.tickProgressStr[m]&&(o.chapterTicks[m].style.setProperty("--tick-progress",M),o.tickProgressStr[m]=M)}if(o.pillars.length>0){const m=o.pillarIndices[o.pillarIndices.length-1]??0,f=o.pillarInStart,g=o.pillarOutStart+m*o.pillarOutStep+o.pillarOutDuration;if(n>=f&&n<=g){for(let M=0;M<o.pillars.length;M+=1){const v=o.pillars[M],b=o.pillarIndices[M],S=o.pillarDirX[M],w=o.pillarInStart+b*o.pillarInStep,T=o.pillarOutStart+b*o.pillarOutStep+o.pillarOutDuration;let A=0;if(n>=w&&n<=T){const H=un((n-w)/o.pillarInDuration),z=un((T-n)/o.pillarOutDuration);A=Math.min(H,z)}const P=A===0?"0":A===1?"1":A.toFixed(3);P!==o.pillarOpacityStr[M]&&(v.style.opacity=P,o.pillarOpacityStr[M]=P);const C=A>.005;C!==o.pillarVisible[M]&&(v.style.visibility=C?"visible":"hidden",o.pillarVisible[M]=C);const R=d?0:(1-A)*S,k=d?0:(1-A)*10,D=`translate3d(${(Math.abs(R)<.05?0:R).toFixed(1)}px, ${(Math.abs(k)<.05?0:k).toFixed(1)}px, 0)`;D!==o.pillarTransformStr[M]&&(v.style.transform=D,o.pillarTransformStr[M]=D)}o.lastPillarsActive=!0}else if(o.lastPillarsActive!==!1){const M=d?"translate3d(0.0px, 0.0px, 0)":"";for(let v=0;v<o.pillars.length;v+=1){const b=o.pillars[v],S=o.pillarDirX[v];o.pillarOpacityStr[v]!=="0"&&(b.style.opacity="0",o.pillarOpacityStr[v]="0"),o.pillarVisible[v]!==!1&&(b.style.visibility="hidden",o.pillarVisible[v]=!1);const w=M||`translate3d(${S.toFixed(1)}px, 10.0px, 0)`;o.pillarTransformStr[v]!==w&&(b.style.transform=w,o.pillarTransformStr[v]=w)}o.lastPillarsActive=!1}}const l=o.trajStart,u=o.trajEnd,h=n>=l&&n<=u;let p=-1;if(h&&o.milestones.length>0){for(let f=0;f<o.milestones.length;f+=1){const g=o.milestoneCenters[f],y=f>0?o.milestoneCenters[f-1]:l,M=f<o.milestoneCenters.length-1?o.milestoneCenters[f+1]:u,v=f===0?l+.008:(y+g)*.5,b=f===o.milestoneCenters.length-1?u-.008:(g+M)*.5;let S=0;if(n>=v&&n<=b){const R=un((n-v)/.012),k=un((b-n)/.012);S=Math.min(R,k)}const w=o.milestones[f],T=S>.005;T&&(p=f);const A=S===0?"0":S===1?"1":S.toFixed(3);A!==o.milestoneOpacityStr[f]&&(w.style.opacity=A,o.milestoneOpacityStr[f]=A),T!==o.milestoneVisible[f]&&(w.style.visibility=T?"visible":"hidden",o.milestoneVisible[f]=T);const P=d?0:(1-S)*12,C=`translate3d(0, ${(Math.abs(P)<.05?0:P).toFixed(1)}px, 0)`;C!==o.milestoneTransformStr[f]&&(w.style.transform=C,o.milestoneTransformStr[f]=C),T!==o.milestoneActive[f]&&(w.classList.toggle("is-active",T),o.milestoneActive[f]=T)}o.lastMilestoneIndex=p}else if(o.lastMilestoneIndex!==-2){const m=d?"translate3d(0, 0.0px, 0)":"translate3d(0, 12.0px, 0)";for(let f=0;f<o.milestones.length;f+=1){const g=o.milestones[f];o.milestoneOpacityStr[f]!=="0"&&(g.style.opacity="0",o.milestoneOpacityStr[f]="0"),o.milestoneVisible[f]!==!1&&(g.style.visibility="hidden",o.milestoneVisible[f]=!1),o.milestoneTransformStr[f]!==m&&(g.style.transform=m,o.milestoneTransformStr[f]=m),o.milestoneActive[f]!==!1&&(g.classList.remove("is-active"),o.milestoneActive[f]=!1)}o.lastMilestoneIndex=-2}const c=n>Ul?(1-un((n-Ul)/ku)).toFixed(3):"";c!==o.lastHudTailOpacity&&(o.hudRoot.style.opacity=c,o.lastHudTailOpacity=c)}if(r){for(let a=0;a<o.galleryBtns.length;a+=1)o.galleryBtns[a].classList.toggle("is-hovered",a===t);o.lastHoveredIndex=t}}}const zu=["ML & AI","Backend & Full-Stack","Systems & Graphics"],Gu=["tum-msc","tucn-beng","u-porto","tu-sofia"],Uu=["ntt-data","bosch-ro"];function Hl(e,t){const o=new Map(t.map((n,s)=>[n,s]));return[...e].sort((n,s)=>{const r=o.get(n.id)??Number.MAX_SAFE_INTEGER,a=o.get(s.id)??Number.MAX_SAFE_INTEGER;return r-a})}function K(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Zt(e){const t=e.trim();if(!t)return null;if(t.startsWith("./")||t.startsWith("/"))return t;try{const o=new URL(t);return o.protocol==="https:"||o.protocol==="http:"||o.protocol==="mailto:"?o.href:null}catch{return null}}function ss(e){return e.replace(/^https?:\/\//i,"").replace(/\/+$/,"")}function Hu(){const e=K(ro.email),t=K(Zt(ro.githubUrl)??"#"),o=K(Zt(ro.linkedinUrl)??"#"),n=Zt(ro.scholarUrl),s=Zt(ro.researchGateUrl),r=K(Zt(ro.siteUrl)??"#"),a=K(ss(ro.githubUrl)),i=K(ss(ro.siteUrl)),d=K(ss(ro.linkedinUrl)),l=n?`
        <a
          class="cv-action-btn no-print"
          href="${K(n)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google Scholar<span class="sr-only"> (opens in new tab)</span>
        </a>
      `:"",u=s?`
        <a
          class="cv-action-btn no-print"
          href="${K(s)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          ResearchGate<span class="sr-only"> (opens in new tab)</span>
        </a>
      `:"",h=n?`<a href="${K(n)}">${K(ss(n))}</a>`:"",p=s?`<a href="${K(s)}">${K(ss(s))}</a>`:"",c=Qa[0],m=c?Zt(c.url):null,f=c&&m?`
        <a
          class="cv-action-btn no-print"
          href="${K(m)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          ${K(c.name)}<span class="sr-only"> (opens in new tab)</span>
        </a>
      `:"",g=c&&m?`<a href="${K(m)}">${K(ss(c.url))}</a>`:"";return`
    <header class="cv-header">
      <p class="cv-eyebrow">Curriculum Vitae · Engineering &amp; Research</p>
      <h1 class="cv-name">Răzvan-Claudiu <em>Cosma</em></h1>
      <p class="cv-tagline">${K(ro.tagline)}</p>
      <p class="cv-location">${K(ro.location)}</p>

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
        ${f}
        <a
          class="cv-action-btn no-print"
          href="${o}"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn<span class="sr-only"> (opens in new tab)</span>
        </a>
        ${l}
        ${u}
        <button type="button" class="cv-action-btn print-cv-btn no-print">
          Download CV
        </button>
      </div>

      <div class="cv-print-meta print-only" aria-label="Direct contact details">
        <a href="mailto:${e}">${e}</a>
        <span class="tabular-nums">${K(ro.phonePrintOnly)}</span>
        <a href="${r}">${i}</a>
        <a href="${t}">${a}</a>
        ${g}
        <a href="${o}">${d}</a>
        ${h}
        ${p}
      </div>
    </header>
  `}function Wl(e){const t=K(e.id),o=K(e.kind),n=K(Zt(e.logo)??""),s=!!e.expandedByDefault,r=e.kind==="experience"?"Experience":"Education",a=e.highlights.map(i=>`<li>${K(i)}</li>`).join("");return`
    <article
      class="timeline-entry"
      data-kind="${o}"
      data-timeline-kind="${o}"
      data-timeline-id="${t}"
    >
      <div class="timeline-entry-header">
        <div class="timeline-identity">
          <div class="logo-badge">
            <img
              class="timeline-logo"
              src="${n}"
              alt="${K(e.logoAlt)}"
              width="32"
              height="32"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div class="timeline-heading-group">
            <div class="timeline-org-row">
              <h4 class="timeline-org">${K(e.organization)}</h4>
              <span class="timeline-kind-tag">${r}</span>
            </div>
            <p class="timeline-role">${K(e.roleOrDegree)}</p>
          </div>
        </div>
        <div class="timeline-meta">
          <time class="timeline-period tabular-nums">${K(e.period)}</time>
          <span class="timeline-location">${K(e.location)}</span>
        </div>
      </div>

      <p class="timeline-summary">${K(e.summary)}</p>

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
  `}function Wu(){const e=Hl(Ol.filter(s=>s.kind==="education"),Gu),t=Hl(Ol.filter(s=>s.kind==="experience"),Uu),o=e.map(Wl).join(""),n=t.map(Wl).join("");return`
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
            ${o}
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
  `}function $u(e){const t=Zt(e.githubUrl)??"#";return`
    <li class="org-roster-item">
      <a
        class="org-member-link${e.isSelf?" is-self":""}"
        href="${K(t)}"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span class="org-member-name">${K(e.name)}</span>
        <span class="org-member-handle">${K(e.handle)}</span>
        <span class="sr-only"> (opens in new tab)</span>
      </a>
    </li>
  `}function Vu(e){return`
    <button
      type="button"
      class="org-podium-item"
      data-rank="${e.rank}"
      data-open-project="${K(e.projectId)}"
    >
      <span class="org-podium-rank tabular-nums">${K(e.placement)}</span>
      <span class="org-podium-title">${K(e.projectTitle)}</span>
      <span class="org-podium-meta">${K(e.event)} · ${K(e.challenge)}</span>
    </button>
  `}function Yu(e,t){const o=K(e.id),n=String(t+1).padStart(2,"0"),s=e.repoSlug??e.id,r=e.repoUrl?Zt(e.repoUrl):null,a=e.demoUrl?Zt(e.demoUrl):null,i=e.placement&&e.placementRank?`<span class="org-project-badge" data-rank="${e.placementRank}">${K(e.placement)}</span>`:e.license?`<span class="org-project-badge is-license">${K(e.license)}</span>`:"",d=e.event&&e.challenge?`${e.event} · ${e.challenge}`:e.context,l=e.metrics&&e.metrics.length>0?`
        <dl class="org-project-metrics">
          ${e.metrics.map(m=>`
                <div class="org-project-metric">
                  <dt class="org-project-metric-label">${K(m.label)}</dt>
                  <dd class="org-project-metric-value tabular-nums">${K(m.value)}</dd>
                </div>
              `).join("")}
        </dl>
      `:"",u=e.stack.map(m=>`<li class="stack-tag">${K(m)}</li>`).join(""),h=r?`
      <a
        class="project-repo-link"
        href="${K(r)}"
        target="_blank"
        rel="noopener noreferrer"
      >
        GitHub<span class="sr-only"> (opens in new tab)</span>
      </a>
    `:"",p=a?`
      <a
        class="org-demo-link"
        href="${K(a)}"
        target="_blank"
        rel="noopener noreferrer"
      >
        Watch Demo<span class="sr-only"> (opens in new tab)</span>
      </a>
    `:"",c=[];return r&&c.push(`<span class="project-url print-only">${K(r)}</span>`),a&&c.push(`<span class="project-url print-only">Demo: ${K(a)}</span>`),`
    <article class="org-project-card" data-project-id="${o}">
      <div class="org-project-top">
        <span class="org-project-slug tabular-nums">${n} · ${K(s)}</span>
        ${i}
      </div>

      <h4 class="org-project-title">
        <button
          type="button"
          class="org-project-title-btn"
          data-open-project="${o}"
        >
          ${K(e.title)}
        </button>
      </h4>

      <p class="org-project-event">${K(d)}</p>
      ${l}
      <p class="org-project-summary">${K(e.summary)}</p>

      <ul class="project-stack org-project-stack" aria-label="Technology stack">
        ${u}
      </ul>

      <footer class="org-project-footer">
        <div class="org-project-actions">
          <button
            type="button"
            class="project-inspect-btn"
            data-open-project="${o}"
          >
            Inspect Architecture
          </button>
          ${h}
          ${p}
        </div>
        ${c.join("")}
      </footer>
    </article>
  `}function Xu(e){const t=F0(e),o=K(Zt(e.url)??"#"),n=e.members.map($u).join(""),s=e.podiums.map(Vu).join(""),r=t.map((a,i)=>Yu(a,i)).join("");return`
    <div class="org-dossier">
      <div class="org-masthead">
        <div class="org-identity">
          <div class="org-monogram" aria-hidden="true">${K(e.monogram)}</div>
          <div class="org-identity-copy">
            <p class="org-kicker">GitHub Organization · Est. ${K(e.founded)}</p>
            <h3 class="org-name">${K(e.displayPrefix)}<em>${K(e.displayItalic)}</em></h3>
            <p class="org-bio">${K(e.bio)}</p>
            <p class="org-scope">${K(e.scope)}</p>
            <span class="project-url print-only">${o}</span>
          </div>
        </div>

        <div class="org-roster">
          <h4 class="org-roster-heading">Core Team · ${e.members.length} Engineers</h4>
          <ul class="org-roster-list" aria-label="${K(e.name)} core team">
            ${n}
          </ul>
        </div>
      </div>

      <div class="org-podium-strip" role="group" aria-label="${K(e.name)} competition podiums">
        ${s}
      </div>

      <div class="org-projects-grid">
        ${r}
      </div>
    </div>
  `}function ju(){const e=Qa[0];if(!e)return"";const t=F0(e),o=K(Zt(e.url)??"#"),n=t.length===1?"Repository":"Repositories",s=e.podiums.length===1?"Podium":"Podiums";return`
    <section id="cv-onlychuds" class="cv-section" aria-labelledby="cv-onlychuds-heading">
      <div class="cv-section-header">
        <div class="cv-section-heading-group">
          <span class="cv-section-index tabular-nums" aria-hidden="true">02</span>
          <h2 id="cv-onlychuds-heading" class="section-heading">Organizations &amp; Collective</h2>
          <span class="org-section-count tabular-nums">
            ${K(e.name)} · ${t.length} ${n} · ${e.podiums.length} ${s}
          </span>
        </div>
        <a
          class="org-profile-link no-print"
          href="${o}"
          target="_blank"
          rel="noopener noreferrer"
        >
          ${K(e.handle)} <span aria-hidden="true">↗</span><span class="sr-only"> (opens in new tab)</span>
        </a>
      </div>

      ${Xu(e)}
    </section>
  `}function Zu(e,t="Related repositories"){if(!e||e.length===0)return"";const o=e.map(n=>{const s=Zt(n.url);if(!s)return"";const r=K(s);return`
        <span class="project-secondary-item">
          <a
            class="project-secondary-chip"
            href="${r}"
            target="_blank"
            rel="noopener noreferrer"
          >
            ${K(n.label)}<span class="sr-only"> (opens in new tab)</span>
          </a>
          <span class="project-url print-only-inline">${r}</span>
        </span>
      `}).filter(Boolean).join("");return o?`<div class="project-secondary-links" aria-label="${K(t)}">${o}</div>`:""}function qu(e){const t=K(e.id),o=K(e.category),n=e.repoUrl?Zt(e.repoUrl):null,s=e.paperUrl?Zt(e.paperUrl):null,r=e.stack.map(c=>`<li class="stack-tag">${K(c)}</li>`).join(""),a=e.highlights.map(c=>`<li>${K(c)}</li>`).join(""),i=n?`
      <a
        class="project-repo-link"
        href="${K(n)}"
        target="_blank"
        rel="noopener noreferrer"
      >
        GitHub Repository<span class="sr-only"> (opens in new tab)</span>
      </a>
    `:'<span class="repo-private-tag">Private / Local Repository</span>',d=s?`
      <a
        class="project-repo-link org-demo-link"
        href="${K(s)}"
        target="_blank"
        rel="noopener noreferrer"
      >
        ${K(e.paperLabel??"Published Paper (DOI)")}<span class="sr-only"> (opens in new tab)</span>
      </a>
    `:"",l=s?`<span class="project-url print-only">DOI: ${K(s)}</span>`:"",u=n?`<span class="project-url print-only">${K(n)}</span>`:"",h=e.featured?`
      <button
        type="button"
        class="project-inspect-btn"
        data-open-project="${t}"
      >
        Inspect Architecture
      </button>
    `:"",p=Zu(e.secondaryLinks,e.secondaryLinksLabel);return`
    <article
      class="project-entry${e.featured?" is-featured":""}"
      data-category="${o}"
      data-project-id="${t}"
    >
      <div class="project-entry-header">
        <div class="project-meta">
          <span class="project-category">${o}</span>
          <span class="project-context">${K(e.context)}</span>
        </div>
        <h3 class="project-title">${K(e.title)}</h3>
      </div>

      <ul class="project-stack" aria-label="Technology stack">
        ${r}
      </ul>

      <div class="project-spec">
        <div class="project-spec-row">
          <span class="spec-label">Built</span>
          <p class="project-summary spec-value">${K(e.summary)}</p>
        </div>
        <div class="project-spec-row">
          <span class="spec-label">Architecture</span>
          <p class="project-architecture spec-value">${K(e.architecture)}</p>
        </div>
        <div class="project-spec-row">
          <span class="spec-label">Highlights</span>
          <ul class="project-highlights">
            ${a}
          </ul>
        </div>
      </div>

      <footer class="project-footer">
        <div class="project-footer-primary">
          ${i}
          ${d}
          ${h}
        </div>
        ${u}
        ${l}
        ${p}
      </footer>
    </article>
  `}function Qu(){const e=bu(),t=zu.map(r=>{const a=K(r);return`
      <button
        type="button"
        class="filter-btn"
        data-project-filter="${a}"
        aria-pressed="false"
      >
        ${a}
      </button>
    `}).join(""),o=e.map(qu).join(""),n=e.filter(r=>r.featured).length,s=e.length-n;return`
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
          ${n} featured in detail · ${s} archive condensed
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
        ${o}
      </div>
    </section>
  `}function Ku(e){const t=e.projectId?`
      <button
        type="button"
        class="award-inspect-btn no-print"
        data-open-project="${K(e.projectId)}"
      >
        Inspect System →
      </button>
    `:"";return`
    <article class="award-entry">
      <div class="recognition-entry-header">
        <h4 class="award-title">${K(e.title)}</h4>
        <span class="award-period tabular-nums">${K(e.period)}</span>
      </div>
      <p class="award-context">${K(e.context)}</p>
      <p class="award-description">${K(e.description)}</p>
      ${t}
    </article>
  `}function Ju(e){return`
    <article class="volunteering-entry">
      <div class="recognition-entry-header">
        <h4 class="volunteering-title">${K(e.organization)}</h4>
        <span class="volunteering-period tabular-nums">${K(e.period)}</span>
      </div>
      <p class="volunteering-role">${K(e.role)}</p>
      <p class="volunteering-description">${K(e.description)}</p>
    </article>
  `}function ep(){const e=gu.map(Ku).join(""),t=vu.map(Ju).join("");return`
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
  `}function tp(e){const t=e.items.map(o=>`<li class="skill-item">${K(o)}</li>`).join("");return`
    <article class="skill-group">
      <h3 class="skill-domain">${K(e.domain)}</h3>
      <ul class="skill-list">
        ${t}
      </ul>
    </article>
  `}function op(){return`
    <section id="cv-skills" class="cv-section" aria-labelledby="cv-skills-heading">
      <div class="cv-section-header">
        <div class="cv-section-heading-group">
          <span class="cv-section-index tabular-nums" aria-hidden="true">05</span>
          <h2 id="cv-skills-heading" class="section-heading">Technical Skills</h2>
        </div>
      </div>

      <div class="skills-matrix">
        ${yu.map(tp).join("")}
      </div>
    </section>
  `}function np(){const e=K(ro.email),t=K(Zt(ro.githubUrl)??"#"),o=K(Zt(ro.linkedinUrl)??"#"),n=Zt(ro.scholarUrl),s=Zt(ro.researchGateUrl),r=K(ss(ro.siteUrl)),a=n?`
        <a
          class="cv-footer-link"
          href="${K(n)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google Scholar<span class="sr-only"> (opens in new tab)</span>
        </a>
      `:"",i=s?`
        <a
          class="cv-footer-link"
          href="${K(s)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          ResearchGate<span class="sr-only"> (opens in new tab)</span>
        </a>
      `:"",d=Qa[0],l=d?Zt(d.url):null,u=d&&l?`
        <a
          class="cv-footer-link"
          href="${K(l)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          ${K(d.name)} Org<span class="sr-only"> (opens in new tab)</span>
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
          ${u}
          <a
            class="cv-footer-link"
            href="${o}"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn<span class="sr-only"> (opens in new tab)</span>
          </a>
          ${a}
          ${i}
        </div>
      </div>

      <div class="cv-footer-bottom">
        <div class="cv-footer-actions no-print">
          <button type="button" id="replay-film-btn" class="cv-action-btn replay-film-btn">
            Replay 3D Film
          </button>
        </div>
        <p class="cv-colophon">${r}</p>
      </div>
    </footer>
  `}function sp(e){e.innerHTML=`
    <div class="cv-container">
      ${Hu()}
      ${Wu()}
      ${ju()}
      ${Qu()}
      ${ep()}
      ${op()}
      ${np()}
    </div>
  `}const O0={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class rr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const rp=new vd(-1,1,1,-1,0,1);class ap extends uo{constructor(){super(),this.setAttribute("position",new ps([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ps([0,2,0,0,2,0],2))}}const ip=new ap;class ol{constructor(t){this._mesh=new re(ip,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,rp)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class z0 extends rr{constructor(t,o){super(),this.textureID=o!==void 0?o:"tDiffuse",t instanceof Dt?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ga.clone(t.uniforms),this.material=new Dt({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new ol(this.material)}render(t,o,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(o),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class $l extends rr{constructor(t,o){super(),this.scene=t,this.camera=o,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,o,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,i;this.inverse?(a=0,i=1):(a=1,i=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(i),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(o),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class lp extends rr{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Vl{constructor(t,o){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),o===void 0){const n=t.getSize(new F);this._width=n.width,this._height=n.height,o=new kr(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ir}),o.texture.name="EffectComposer.rt1"}else this._width=o.width,this._height=o.height;this.renderTarget1=o,this.renderTarget2=o.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new z0(O0),this.copyPass.material.blending=yd,this.clock=new bd}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,o){this.passes.splice(o,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const o=this.passes.indexOf(t);o!==-1&&this.passes.splice(o,1)}isLastEnabledPass(t){for(let o=t+1;o<this.passes.length;o++)if(this.passes[o].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const o=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const i=this.renderer.getContext(),d=this.renderer.state.buffers.stencil;d.setFunc(i.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),d.setFunc(i.EQUAL,1,4294967295)}this.swapBuffers()}$l!==void 0&&(a instanceof $l?n=!0:a instanceof lp&&(n=!1))}}this.renderer.setRenderTarget(o)}reset(t){if(t===void 0){const o=this.renderer.getSize(new F);this._pixelRatio=this.renderer.getPixelRatio(),this._width=o.width,this._height=o.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,o){this._width=t,this._height=o;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const cp={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class dp extends rr{constructor(){super();const t=cp;this.uniforms=Ga.clone(t.uniforms),this.material=new Md({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new ol(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,o,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Kc.getTransfer(this._outputColorSpace)===wd&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Sd?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Td?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===xd?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Jc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ad?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Cd?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Pd&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(o),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class up extends rr{constructor(t,o,n=null,s=null,r=null){super(),this.scene=t,this.camera=o,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new G}render(t,o,n){const s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}const pp={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new G(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class or extends rr{constructor(t,o,n,s){super(),this.strength=o!==void 0?o:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new F(t.x,t.y):new F(256,256),this.clearColor=new G(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new kr(r,a,{type:Ir}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const p=new kr(r,a,{type:Ir});p.texture.name="UnrealBloomPass.h"+h,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);const c=new kr(r,a,{type:Ir});c.texture.name="UnrealBloomPass.v"+h,c.texture.generateMipmaps=!1,this.renderTargetsVertical.push(c),r=Math.round(r/2),a=Math.round(a/2)}const i=pp;this.highPassUniforms=Ga.clone(i.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Dt({uniforms:this.highPassUniforms,vertexShader:i.vertexShader,fragmentShader:i.fragmentShader}),this.separableBlurMaterials=[];const d=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(d[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new F(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=o,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new me(1,1,1),new me(1,1,1),new me(1,1,1),new me(1,1,1),new me(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=O0;this.copyUniforms=Ga.clone(u.uniforms),this.blendMaterial=new Dt({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Eo,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new G,this.oldClearAlpha=1,this.basic=new En,this.fsQuad=new ol(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,o){let n=Math.round(t/2),s=Math.round(o/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new F(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,o,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let i=this.renderTargetBright;for(let d=0;d<this.nMips;d++)this.fsQuad.material=this.separableBlurMaterials[d],this.separableBlurMaterials[d].uniforms.colorTexture.value=i.texture,this.separableBlurMaterials[d].uniforms.direction.value=or.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[d]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[d].uniforms.colorTexture.value=this.renderTargetsHorizontal[d].texture,this.separableBlurMaterials[d].uniforms.direction.value=or.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[d]),t.clear(),this.fsQuad.render(t),i=this.renderTargetsVertical[d];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeparableBlurMaterial(t){const o=[];for(let n=0;n<t;n++)o.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Dt({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new F(.5,.5)},direction:{value:new F(.5,.5)},gaussianCoefficients:{value:o}},vertexShader:`varying vec2 vUv;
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
				}`})}}or.BlurDirectionX=new F(1,0);or.BlurDirectionY=new F(0,1);function Po(e,t=!1){const o=e[0].index!==null,n=new Set(Object.keys(e[0].attributes)),s=new Set(Object.keys(e[0].morphAttributes)),r={},a={},i=e[0].morphTargetsRelative,d=new uo;let l=0;for(let u=0;u<e.length;++u){const h=e[u];let p=0;if(o!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const c in h.attributes){if(!n.has(c))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+c+'" attribute exists among all geometries, or in none of them.'),null;r[c]===void 0&&(r[c]=[]),r[c].push(h.attributes[c]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(i!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const c in h.morphAttributes){if(!s.has(c))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[c]===void 0&&(a[c]=[]),a[c].push(h.morphAttributes[c])}if(t){let c;if(o)c=h.index.count;else if(h.attributes.position!==void 0)c=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;d.addGroup(l,c,u),l+=c}}if(o){let u=0;const h=[];for(let p=0;p<e.length;++p){const c=e[p].index;for(let m=0;m<c.count;++m)h.push(c.getX(m)+u);u+=e[p].attributes.position.count}d.setIndex(h)}for(const u in r){const h=Yl(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;d.setAttribute(u,h)}for(const u in a){const h=a[u][0].length;if(h===0)break;d.morphAttributes=d.morphAttributes||{},d.morphAttributes[u]=[];for(let p=0;p<h;++p){const c=[];for(let f=0;f<a[u].length;++f)c.push(a[u][f][p]);const m=Yl(c);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;d.morphAttributes[u].push(m)}}return d}function Yl(e){let t,o,n,s=-1,r=0;for(let l=0;l<e.length;++l){const u=e[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(o===void 0&&(o=u.itemSize),o!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*o}const a=new t(r),i=new _e(a,o,n);let d=0;for(let l=0;l<e.length;++l){const u=e[l];if(u.isInterleavedBufferAttribute){const h=d/o;for(let p=0,c=u.count;p<c;p++)for(let m=0;m<o;m++){const f=u.getComponent(p,m);i.setComponent(p+h,m,f)}}else a.set(u.array,d);d+=u.count*o}return s!==void 0&&(i.gpuType=s),i}const Wt=[{id:0,pStart:.205,pPeak:.232,pEnd:.26,srcIndex:0,dstIndex:1,srcP:.207,dstP:.256,modeA:0,modeB:2,torsion:2.15,radialBurst:.3,flowAxis:[0,0,1]},{id:1,pStart:.345,pPeak:.372,pEnd:.4,srcIndex:1,dstIndex:2,srcP:.347,dstP:.396,modeA:1,modeB:2,torsion:1.75,radialBurst:.32,flowAxis:[0,1,0]},{id:2,pStart:.47,pPeak:.497,pEnd:.525,srcIndex:2,dstIndex:3,srcP:.472,dstP:.521,modeA:1,modeB:1,torsion:-1.65,radialBurst:.38,flowAxis:[0,1,0]},{id:3,pStart:.595,pPeak:.622,pEnd:.65,srcIndex:3,dstIndex:4,srcP:.597,dstP:.646,modeA:2,modeB:2,torsion:2.25,radialBurst:.36,flowAxis:[0,1,0]},{id:4,pStart:.73,pPeak:.757,pEnd:.785,srcIndex:4,dstIndex:5,srcP:.732,dstP:.781,modeA:1,modeB:0,torsion:-2.1,radialBurst:.3,flowAxis:[0,1,0]},{id:5,pStart:.865,pPeak:.892,pEnd:.922,srcIndex:5,dstIndex:6,srcP:.867,dstP:.918,modeA:4,modeB:3,torsion:1.1,radialBurst:.24,flowAxis:[0,0,1]}],qr=`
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
`,hp=`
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
`;function wt(e){return e<=0?0:e>=1?1:e}function kt(e,t,o){const n=t-e;if(n===0)return o>=t?1:0;const s=wt((o-e)/n);return s*s*(3-2*s)}function _o(e,t,o){const n=t-e;if(n===0)return o>=t?1:0;const s=wt((o-e)/n);return s*s*s*(s*(s*6-15)+10)}function ls(e){return e-Math.floor(e)}function qn(e,t,o){return e+(t-e)*o}function Ln(e,t,o){let n=ls(e*.1031),s=ls(t*.1031),r=ls(o*.1031);const a=n*(s+33.33)+s*(r+33.33)+r*(n+33.33);return n+=a,s+=a,r+=a,ls((n+s)*r)}function mp(e,t,o){const n=Math.floor(e),s=Math.floor(t),r=Math.floor(o),a=ls(e),i=ls(t),d=ls(o),l=a*a*(3-2*a),u=i*i*(3-2*i),h=d*d*(3-2*d),p=Ln(n,s,r),c=Ln(n+1,s,r),m=Ln(n,s+1,r),f=Ln(n+1,s+1,r),g=Ln(n,s,r+1),y=Ln(n+1,s,r+1),M=Ln(n,s+1,r+1),v=Ln(n+1,s+1,r+1),b=qn(p,c,l),S=qn(m,f,l),w=qn(g,y,l),T=qn(M,v,l),A=qn(b,S,u),P=qn(w,T,u);return qn(A,P,h)-.5}function fp(e,t,o,n,s,r,a,i){const d=e-n,l=t-s,u=o-r,h=a>.1?a:.1;return i<.5?wt(l/h*.5+.5):i<1.5?wt(Math.hypot(d,l,u)/h):i<2.5?wt(1-Math.hypot(d,l,u)/h):i<3.5?wt(Math.abs(d)/h):i<4.5?wt(.5-l/h*.5):wt(u/h*.5+.5)}function Ni(e){const t=ru;let o=0;for(let n=0;n<Wt.length;n++){const s=(e-Wt[n].pPeak)/t;o+=Math.exp(-s*s)}return wt(o)}function nl(e){for(let t=0;t<Wt.length;t++){const o=Wt[t];if(e>=o.pStart&&e<=o.pEnd){const n=Math.max(o.pEnd-o.pStart,1e-6);return{bridge:o,localT:wt((e-o.pStart)/n)}}}return null}function ys(e){let n=1;for(let s=0;s<Wt.length;s++){const r=Wt[s],a=r.pStart-.008,i=r.pEnd+.008,d=1-_o(a-.012,a,e),l=_o(i,i+.012,e),u=e<a?d:e>i?l:0;u<n&&(n=u)}return n}function on(e){return{dissolveA:_o(0,.58,e),assembleB:_o(.42,1,e)}}const gp="morph-dissolve-v2",G0=`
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
${qr}
`,vp=`
#include <common>
${G0}
`,yp=`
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
`,bp=`
#include <begin_vertex>
if (morphPeelWeight > 0.0001) {
  transformed += morphSafeN * (morphPeelWeight * uMorphPeelAmp * (0.55 + 0.85 * morphCellRand))
    + morphTangentSwirl * (morphPeelWeight * uMorphSwirlAmp * (morphCellRand * 2.0 - 1.0) * uMorphDirection);
}
`,Mp=`
#include <common>
${G0}
`,wp=`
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
`,Sp=`
#include <color_fragment>
if (morphCliffFactor > 0.001) {
  diffuseColor.rgb *= 1.0 - morphCliffFactor * 0.52;
}
`,Tp=`
#include <emissivemap_fragment>
if (morphCliffFactor > 0.001 || morphCrackFactor > 0.001) {
  totalEmissiveRadiance += mix(uMorphEdgeColor, uMorphCoreColor, morphCliffFactor * morphCliffFactor) * (morphCliffFactor * 3.1)
    + uMorphEdgeColor * (morphCrackFactor * 1.15);
}
`;function Rn(e){return{uMorphAmount:{value:0},uMorphMode:{value:(e==null?void 0:e.mode)??0},uMorphCenter:{value:new me},uMorphSpan:{value:(e==null?void 0:e.span)??2.4},uMorphNoiseScale:{value:(e==null?void 0:e.noiseScale)??1.65},uMorphEdgeWidth:{value:(e==null?void 0:e.edgeWidth)??.09},uMorphEdgeColor:{value:new G((e==null?void 0:e.edgeColor)??"#9B87F5")},uMorphCoreColor:{value:new G((e==null?void 0:e.coreColor)??"#ECEAF4")},uMorphPeelAmp:{value:(e==null?void 0:e.peelAmp)??.14},uMorphSwirlAmp:{value:(e==null?void 0:e.swirlAmp)??.09},uMorphPeelBand:{value:(e==null?void 0:e.peelBand)??.18},uMorphDirection:{value:(e==null?void 0:e.direction)??1}}}function tt(e,t,o="v2"){return e.customProgramCacheKey=()=>gp,e.onBeforeCompile=n=>{n.uniforms.uMorphAmount=t.uMorphAmount,n.uniforms.uMorphMode=t.uMorphMode,n.uniforms.uMorphCenter=t.uMorphCenter,n.uniforms.uMorphSpan=t.uMorphSpan,n.uniforms.uMorphNoiseScale=t.uMorphNoiseScale,n.uniforms.uMorphEdgeWidth=t.uMorphEdgeWidth,n.uniforms.uMorphEdgeColor=t.uMorphEdgeColor,n.uniforms.uMorphCoreColor=t.uMorphCoreColor,n.uniforms.uMorphPeelAmp=t.uMorphPeelAmp,n.uniforms.uMorphSwirlAmp=t.uMorphSwirlAmp,n.uniforms.uMorphPeelBand=t.uMorphPeelBand,n.uniforms.uMorphDirection=t.uMorphDirection,n.vertexShader=n.vertexShader.replace("#include <common>",vp).replace("#include <beginnormal_vertex>",yp).replace("#include <begin_vertex>",bp),n.fragmentShader=n.fragmentShader.replace("#include <common>",Mp).replace("#include <clipping_planes_fragment>",wp).replace("#include <color_fragment>",Sp).replace("#include <emissivemap_fragment>",Tp)},e.needsUpdate=!0,e}function xp(e,t,o="v2"){for(const n of e)tt(n,t,o)}function Bs(e){return Math.max(0,Math.min(1,e))}function fn(e,t,o){const n=Bs((o-e)/(t-e));return n*n*(3-2*n)}function zo(e,t,o){return e+(t-e)*o}const Zo=[.258,.288,.318,.346];function Ap(e){return e<=Zo[0]+.0055?0:e<Zo[1]-.0055?fn(Zo[0]+.0055,Zo[1]-.0055,e):e<=Zo[1]+.0055?1:e<Zo[2]-.0055?1+fn(Zo[1]+.0055,Zo[2]-.0055,e):e<=Zo[2]+.0055?2:e<Zo[3]-.0055?2+fn(Zo[2]+.0055,Zo[3]-.0055,e):3}function Cp(e){const t=e.index?e.toNonIndexed():e.clone();if(t.getAttribute("normal")||t.computeVertexNormals(),!t.getAttribute("uv")){const o=t.getAttribute("position").count;t.setAttribute("uv",new _e(new Float32Array(o*2),2))}for(const o of Object.keys(t.attributes))o!=="position"&&o!=="normal"&&o!=="uv"&&t.deleteAttribute(o);return t}function U0(e){const t=e.map(Cp),o=Po(t,!1);for(const n of t)n.dispose();for(const n of e)n.dispose();if(!o)throw new Error("ChronometerRingAssembly: failed to merge BufferGeometries");return o}function Pp(){const s=460.2828282828283,r=512-s,a=document.createElement("canvas");a.width=1024,a.height=1024;const i=a.getContext("2d"),d=document.createElement("canvas");d.width=1024,d.height=1024;const l=d.getContext("2d");i.fillStyle="#0B0B17",i.fillRect(0,0,1024,1024),l.fillStyle="#808080",l.fillRect(0,0,1024,1024);for(let m=0;m<42;m++){const f=m/41,g=s+f*r,y=12+m%3*3;i.beginPath(),i.arc(512,512,g,0,Math.PI*2),i.strokeStyle=`rgba(${y+6}, ${y+5}, ${y+22}, 0.55)`,i.lineWidth=1.5,i.stroke();const M=120+m%2*14;l.beginPath(),l.arc(512,512,g,0,Math.PI*2),l.strokeStyle=`rgb(${M},${M},${M})`,l.lineWidth=1.2,l.stroke()}const u=[{frac:.94,lw:2.2,aColor:"#6D688B",bColor:"#282828"},{frac:.89,lw:1,aColor:"#3E3A5A",bColor:"#484848"},{frac:.08,lw:1.6,aColor:"#5B5679",bColor:"#343434"},{frac:.03,lw:2,aColor:"#2E2B46",bColor:"#222222"}];for(const m of u){const f=s+m.frac*r;i.beginPath(),i.arc(512,512,f,0,Math.PI*2),i.strokeStyle=m.aColor,i.lineWidth=m.lw,i.stroke(),l.beginPath(),l.arc(512,512,f,0,Math.PI*2),l.strokeStyle=m.bColor,l.lineWidth=m.lw+.8,l.stroke()}for(let m=0;m<120;m++){const f=m/120*Math.PI*2-Math.PI*.5,g=m%10===0,y=m%2===0,M=s+r*(g?.24:y?.42:.62),v=s+r*.92,b=Math.cos(f),S=Math.sin(f);i.beginPath(),i.moveTo(512+b*M,512+S*M),i.lineTo(512+b*v,512+S*v),i.strokeStyle=g?"#C4BFE0":y?"#7D789C":"#413D5B",i.lineWidth=g?2.6:y?1.5:1,i.stroke(),l.beginPath(),l.moveTo(512+b*M,512+S*M),l.lineTo(512+b*v,512+S*v),l.strokeStyle=g?"#181818":y?"#383838":"#565656",l.lineWidth=g?3.2:y?1.9:1.2,l.stroke()}const h=s+r*.165;i.font="600 13px ui-monospace, SFMono-Regular, Menlo, monospace",i.textAlign="center",i.textBaseline="middle",l.font="600 13px ui-monospace, SFMono-Regular, Menlo, monospace",l.textAlign="center",l.textBaseline="middle";for(let m=30;m<360;m+=30){if(m%90===0)continue;const f=m*Math.PI/180-Math.PI*.5,g=512+Math.cos(f)*h,y=512+Math.sin(f)*h,M=m.toString().padStart(3,"0");i.save(),i.translate(g,y),i.rotate(f+Math.PI*.5),i.fillStyle="#9D9AB5",i.fillText(M,0,0),i.restore(),l.save(),l.translate(g,y),l.rotate(f+Math.PI*.5),l.fillStyle="#2B2B2B",l.fillText(M,0,0),l.restore()}const p=new Qs(a);p.colorSpace=sr,p.anisotropy=4,p.needsUpdate=!0;const c=new Qs(d);return c.colorSpace=vs,c.anisotropy=4,c.needsUpdate=!0,{albedo:p,bump:c}}function Ep(){const t=document.createElement("canvas");t.width=128,t.height=128;const o=t.getContext("2d"),n=128*.5,s=o.createRadialGradient(n,n,0,n,n,n);s.addColorStop(0,"rgba(236, 234, 244, 0.95)"),s.addColorStop(.18,"rgba(196, 181, 253, 0.72)"),s.addColorStop(.42,"rgba(155, 135, 245, 0.28)"),s.addColorStop(.75,"rgba(110, 86, 207, 0.06)"),s.addColorStop(1,"rgba(110, 86, 207, 0.0)"),o.fillStyle=s,o.fillRect(0,0,128,128),o.save(),o.translate(n,n),o.globalCompositeOperation="lighter";const r=o.createLinearGradient(-n,0,n,0);r.addColorStop(0,"rgba(196,181,253,0)"),r.addColorStop(.42,"rgba(196,181,253,0.18)"),r.addColorStop(.5,"rgba(236,234,244,0.65)"),r.addColorStop(.58,"rgba(196,181,253,0.18)"),r.addColorStop(1,"rgba(196,181,253,0)"),o.fillStyle=r,o.fillRect(-n,-1.5,128,3),o.rotate(Math.PI*.5),o.fillRect(-n,-1.5,128,3),o.restore();const a=new Qs(t);return a.colorSpace=sr,a.needsUpdate=!0,a}function kp(e,t){e.computeVertexNormals();const o=e.getAttribute("position"),n=e.getAttribute("normal"),s=Math.floor(o.count/(t+1));if(!(s<=0)){for(let r=0;r<s;r++){const a=r,i=t*s+r;if(i>=o.count)continue;const d=n.getX(a)+n.getX(i),l=n.getY(a)+n.getY(i),u=n.getZ(a)+n.getZ(i),h=Math.hypot(d,l,u);if(h>1e-6){const p=1/h;n.setXYZ(a,d*p,l*p,u*p),n.setXYZ(i,d*p,l*p,u*p)}}n.needsUpdate=!0}}function Xl(e,t,o,n,s){const r=[],a=new qt;a.absarc(0,0,e,0,Math.PI*2,!1);const i=new Wr;i.absarc(0,0,e-.088,0,Math.PI*2,!0),a.holes.push(i);const d=new Pt(a,{depth:o,bevelEnabled:!0,bevelThickness:n,bevelSize:n,bevelSegments:2,curveSegments:32});d.translate(0,0,-o*.5),r.push(d);const l=new qt,u=e-.035,h=t;l.moveTo(-.072,u),l.bezierCurveTo(-.088,u+.16,-.076,h-.18,-.048,h-.06),l.lineTo(-.072,h-.015),l.quadraticCurveTo(0,h+.048,.072,h-.015),l.lineTo(.048,h-.06),l.bezierCurveTo(.076,h-.18,.088,u+.16,.072,u),l.closePath();const p=u+.11,c=h-.135,m=new Wr;m.moveTo(-.036,p),m.quadraticCurveTo(0,p-.04,.036,p),m.lineTo(.022,c),m.quadraticCurveTo(0,c+.032,-.022,c),m.closePath(),l.holes.push(m);const f=new Pt(l,{depth:o,bevelEnabled:!0,bevelThickness:n,bevelSize:n*.85,bevelSegments:2,curveSegments:16});f.translate(0,0,-o*.5);for(let g=0;g<3;g++){const y=g/3*Math.PI*2,M=f.clone();M.rotateZ(y),r.push(M);{const v=new qt;v.moveTo(-.034,h-.02),v.lineTo(-.026,1.195),v.lineTo(.026,1.195),v.lineTo(.034,h-.02),v.closePath();const b=new Pt(v,{depth:o*.88,bevelEnabled:!0,bevelThickness:n*.7,bevelSize:n*.6,bevelSegments:1});b.translate(0,0,-o*.44-.008),b.rotateZ(y),r.push(b)}}return f.dispose(),U0(r)}function Ip(){const n=Math.PI*2/15,s=new qt;for(let h=0;h<15;h++){const p=h*n,c=p,m=p+n*.34,f=p+n*.48,g=p+n*.6,y=p+n*.82,M=Math.cos(c)*.43,v=Math.sin(c)*.43;h===0?s.moveTo(M,v):s.lineTo(M,v),s.lineTo(Math.cos(m)*.56,Math.sin(m)*.56),s.lineTo(Math.cos(f)*(.56-.012),Math.sin(f)*(.56-.012)),s.lineTo(Math.cos(g)*(.43+.018),Math.sin(g)*(.43+.018)),s.lineTo(Math.cos(y)*.43,Math.sin(y)*.43)}s.closePath();const r=new Wr;r.absarc(0,0,.075,0,Math.PI*2,!0),s.holes.push(r);const a=5,i=Math.PI*2/a,d=.145,l=.365;for(let h=0;h<a;h++){const p=h*i,c=.36,m=.48,f=new Wr;f.absarc(0,0,d,p-c,p+c,!1),f.absarc(0,0,l,p+m,p-m,!0),f.closePath(),s.holes.push(f)}const u=new Pt(s,{depth:.02,bevelEnabled:!0,bevelThickness:.004,bevelSize:.003,bevelSegments:1,curveSegments:12});return u.translate(0,0,-.01),u}function _p(){const e=[],t=[new F(.748,-.013),new F(.792,-.013),new F(.798,-.006),new F(.798,.006),new F(.792,.013),new F(.748,.013),new F(.742,.006),new F(.742,-.006),new F(.748,-.013)],o=new Jo(t,72);o.rotateX(Math.PI*.5),e.push(o);const n=new kn(.118,.014,8,28);e.push(n);const s=new to(.018,.64,.012);for(let i=0;i<3;i++){const d=i/3*Math.PI*2+Math.PI/6,l=s.clone();l.translate(0,.435,0),l.rotateZ(d),e.push(l)}s.dispose();const r=new ko(.011,.011,.022,8),a=new ko(.021,.018,.014,8);for(let i=0;i<8;i++){const d=i/8*Math.PI*2,l=Math.sin(d),u=Math.cos(d),h=r.clone();h.rotateZ(-d),h.translate(l*.805,u*.805,0),e.push(h);const p=a.clone();p.rotateZ(-d),p.translate(l*.819,u*.819,0),e.push(p)}return r.dispose(),a.dispose(),U0(e)}function Rp(){const e=[];for(let a=0;a<=140;a++){const i=a/140,d=i*3.5*Math.PI*2,l=zo(.145,.365,i);e.push(new me(Math.cos(d)*l,Math.sin(d)*l,0))}const r=new hs(e);return new Vn(r,128,.0042,6,!1)}function jl(e,t,o,n){const s=[new F(.001,-n),new F(e*.58,-n*.52),new F(e,-.004),new F(e,.005),new F(e*.84,o*.56),new F(t,o),new F(.001,o)],r=new Jo(s,8),a=r.toNonIndexed();return r.dispose(),a.computeVertexNormals(),a}function Fp(){const e=new qt;e.moveTo(-.32,-.5),e.lineTo(.32,-.5),e.lineTo(.5,.5),e.lineTo(-.5,.5),e.closePath();const t=new Pt(e,{depth:.72,bevelEnabled:!0,bevelThickness:.14,bevelSize:.08,bevelSegments:2});return t.translate(0,0,-.36),t}function Dp(){const e=new qt;e.moveTo(-.392,-.125),e.lineTo(-.392,.036),e.lineTo(-.332,.102),e.lineTo(.068,.106),e.lineTo(.128,.064),e.lineTo(.128,-.058),e.lineTo(.068,-.058),e.lineTo(.052,-.016),e.lineTo(.02,.016),e.lineTo(-.335,.016),e.lineTo(-.355,-.125),e.closePath();const t=new Pt(e,{depth:.18,bevelEnabled:!0,bevelThickness:.012,bevelSize:.008,bevelSegments:2});return t.translate(0,0,-.09),t.rotateY(-Math.PI*.5),t}function Lp(e){const t=[],o=[],n=[],s=[],r=be=>(t.push(be),be),a=be=>(o.push(be),be),i=be=>(o.push(be),n.push(be),be),d=be=>(s.push(be),be),l=Pp();d(l.albedo),d(l.bump);const u=d(Ep()),h=new vt;h.name="ChronometerRingAssembly",h.visible=!0;const p=new vt;h.add(p);const c=new vt;p.add(c);const m=new vt;p.add(m);const f=new vt;p.add(f);const g=new vt;f.add(g);const y=new vt;y.position.z=-.028,g.add(y);const M=new vt;M.position.z=.012,g.add(M);const v=new vt;f.add(v);const b=[new F(1.66,-.145),new F(1.74,-.145),new F(1.78,-.1),new F(1.98,-.1),new F(2.02,-.182),new F(2.11,-.182),new F(2.15,-.132),new F(2.15,-.04),new F(2.126,-.016),new F(2.126,.016),new F(2.15,.04),new F(2.15,.132),new F(2.11,.182),new F(2.02,.182),new F(1.98,.088),new F(1.78,.088),new F(1.74,.15),new F(1.66,.15),new F(1.66,-.145)],S=96,w=r(new Jo(b,S)),T=w.getAttribute("position");for(let be=0;be<T.count;be++){const ft=T.getX(be),Rt=T.getY(be),po=T.getZ(be),zt=Math.hypot(ft,po);if(zt>=2.115&&Math.abs(Rt)<=.142){const Lo=Math.atan2(po,ft),oo=fn(.42,.99,Math.cos(12*Lo));if(oo>0){const Ft=1-fn(.085,.142,Math.abs(Rt)),Vt=.036*oo*Ft,Bt=(zt-Vt)/zt;T.setX(be,ft*Bt),T.setZ(be,po*Bt)}}}T.needsUpdate=!0,kp(w,S);const A=i(new Ne({color:2236984,metalness:.93,roughness:.28,normalMap:e.brushedNormal,normalScale:new F(.14,.14),roughnessMap:e.brushedRoughness,envMapIntensity:1.25,transparent:!1,depthWrite:!0,opacity:1})),P=i(new Ne({color:13683940,metalness:.96,roughness:.17,normalMap:e.brushedNormal,normalScale:new F(.07,.07),envMapIntensity:1.4,transparent:!1,depthWrite:!0,opacity:1})),C=new re(w,A);C.rotation.x=Math.PI*.5,m.add(C);const R=r(new ko(.022,.022,.095,6)),k=new Nt(R,P,12),D=new vn;for(let be=0;be<12;be++){const ft=be/12*Math.PI*2;D.position.set(Math.sin(ft)*2.118,Math.cos(ft)*2.118,0),D.rotation.set(Math.PI*.5,0,-ft),D.scale.set(.65,1,1.15),D.updateMatrix(),k.setMatrixAt(be,D.matrix)}k.instanceMatrix.needsUpdate=!0,k.matrixAutoUpdate=!1,k.updateMatrix(),m.add(k);const H=r(new kn(1.715,.011,12,S)),z=i(new Ne({color:7231183,emissive:new G("#6E56CF"),emissiveIntensity:.48,metalness:.85,roughness:.2,envMapIntensity:1.2,transparent:!1,depthWrite:!0,opacity:1})),W=new re(H,z);W.position.z=.156,m.add(W);const N=r(new e0(1.78,1.98,S,1)),ne=i(new Ne({color:16777215,map:l.albedo,bumpMap:l.bump,bumpScale:.012,metalness:.68,roughness:.36,envMapIntensity:1.1,transparent:!1,depthWrite:!0,opacity:1})),$=new re(N,ne);$.position.z=.095,m.add($);const x=[new F(1.355,-.075),new F(1.645,-.075),new F(1.67,-.045),new F(1.67,.045),new F(1.64,.088),new F(1.395,.088),new F(1.35,.052),new F(1.35,-.052),new F(1.355,-.075)],le=r(new Jo(x,S)),Z=i(new yn({color:2497614,emissive:new G("#6E56CF"),emissiveIntensity:.14,roughness:.1,metalness:.08,clearcoat:1,clearcoatRoughness:.06,ior:1.52,reflectivity:.92,envMapIntensity:1.55,transparent:!0,depthWrite:!1,opacity:.52})),L=new re(le,Z);L.rotation.x=Math.PI*.5,m.add(L);const E=60,B=E-4,U=r(Fp()),V=a(new Ne({color:16777215,metalness:.9,roughness:.2,envMapIntensity:1.35,transparent:!1,depthWrite:!0,opacity:1})),q=new Nt(U,V,B),ee=new G("#ECEAF4"),fe=new G("#4A4668"),te=1.88;let J=0;for(let be=0;be<E;be++){if(be%15===0)continue;const ft=be/E*Math.PI*2,Rt=be%5===0,po=Rt?.142:.078,zt=Rt?.028:.015,Lo=Rt?.036:.022;D.position.set(Math.sin(ft)*te,Math.cos(ft)*te,.114),D.rotation.set(0,0,-ft),D.scale.set(zt,po,Lo),D.updateMatrix(),q.setMatrixAt(J,D.matrix),q.setColorAt(J,Rt?ee:fe),J++}q.instanceMatrix.needsUpdate=!0,q.instanceColor&&(q.instanceColor.needsUpdate=!0),q.matrixAutoUpdate=!1,q.updateMatrix(),m.add(q);const Y=r(jl(.068,.041,.03,.036)),ue=[new F(.048,-.022),new F(.106,-.022),new F(.098,.012),new F(.084,.024),new F(.068,.024),new F(.062,-.008),new F(.048,-.022)],Re=r(new Jo(ue,16)),Fe=r(new to(.014,.028,.016)),I=r(new Do(.38,.38)),qe=[],Qe=[],ht=[],xe=[],rt=2.055,Oe=new G("#6334A8"),ut=new G("#C4B5FD"),Je=new G;for(let be=0;be<4;be++){const ft=be*Math.PI*.5,Rt=Math.sin(ft)*rt,po=Math.cos(ft)*rt,zt=new vt;zt.position.set(Rt,po,.194),zt.rotation.z=-ft,m.add(zt);const Lo=new re(Re,A);Lo.rotation.x=Math.PI*.5,zt.add(Lo);for(let lo=0;lo<4;lo++){const Yo=lo*Math.PI/2+Math.PI/4,Be=new re(Fe,P);Be.position.set(Math.cos(Yo)*.066,Math.sin(Yo)*.066,.024),Be.rotation.z=Yo-Math.PI*.5,Be.rotation.x=-.32,zt.add(Be)}const oo=i(new yn({color:Oe.clone(),emissive:Oe.clone(),emissiveIntensity:.3,metalness:.12,roughness:.08,clearcoat:1,clearcoatRoughness:.04,ior:1.77,reflectivity:1,envMapIntensity:1.7,flatShading:!0,transparent:!1,depthWrite:!0,opacity:1}));qe.push(oo);const Ft=new re(Y,oo);Ft.position.set(0,0,.02),Ft.rotation.x=Math.PI*.5,Ft.rotation.y=Math.PI/8,Ft.scale.set(.95,1,1.24),zt.add(Ft),Qe.push(Ft);const Vt=a(new En({map:u,color:new G("#C4B5FD"),transparent:!0,opacity:0,blending:Eo,depthWrite:!1}));ht.push(Vt);const Bt=new re(I,Vt);Bt.position.set(0,0,.056),Bt.userData.skipMorphSample=!0,Bt.userData.skipSurfaceSample=!0,zt.add(Bt),xe.push(Bt)}const _=new vt;_.position.set(0,2.22,.16),c.add(_);const oe=r(Dp()),Ue=i(new Ne({color:1447462,metalness:.92,roughness:.24,normalMap:e.brushedNormal,normalScale:new F(.1,.1),envMapIntensity:1.35,transparent:!1,depthWrite:!0,opacity:1})),Ye=new re(oe,Ue);_.add(Ye);const Me=r(new ko(.022,.022,.228,6)),ce=new re(Me,P);ce.rotation.z=Math.PI*.5,ce.position.set(0,.048,-.085),_.add(ce);const ze=r(new Ed(.024,.125,4)),Q=new re(ze,P);Q.position.set(0,-.078,.098),Q.rotation.set(0,Math.PI*.25,Math.PI),_.add(Q);const Ce=r(new to(.016,.096,.014)),De=i(new Ne({color:10192885,emissive:new G("#9B87F5"),emissiveIntensity:.95,metalness:.35,roughness:.16,transparent:!1,depthWrite:!0,opacity:1})),Ge=new re(Ce,De);Ge.position.set(0,.012,.132),_.add(Ge);const et=r(new Do(.11,.22)),gt=a(new En({map:u,color:new G("#C4B5FD"),transparent:!0,opacity:.22,blending:Eo,depthWrite:!1})),he=new re(et,gt);he.position.set(0,.01,.144),he.userData.skipMorphSample=!0,he.userData.skipSurfaceSample=!0,_.add(he);const de=[new F(1.18,-.068),new F(1.262,-.068),new F(1.282,-.044),new F(1.282,.044),new F(1.26,.072),new F(1.21,.072),new F(1.196,.046),new F(1.18,.038),new F(1.18,-.068)],ge=r(new Jo(de,72)),Pe=i(new Ne({color:2499646,metalness:.92,roughness:.24,normalMap:e.brushedNormal,normalScale:new F(.12,.12),envMapIntensity:1.3,transparent:!1,depthWrite:!0,opacity:1})),We=new re(ge,Pe);We.rotation.x=Math.PI*.5,f.add(We);const ve=[new F(.86,-.014),new F(.94,-.014),new F(.94,.014),new F(.86,.014),new F(.86,-.014)],je=r(new Jo(ve,60)),nt=i(new Ne({color:1578539,metalness:.9,roughness:.3,normalMap:e.brushedNormal,normalScale:new F(.09,.09),envMapIntensity:1.15,transparent:!1,depthWrite:!0,opacity:1})),st=new re(je,nt);st.rotation.x=Math.PI*.5,st.position.z=-.092,g.add(st);const Ae=r(Xl(.21,.92,.018,.004)),ye=new re(Ae,nt);ye.position.z=-.092,ye.rotation.z=Math.PI/3,g.add(ye);const He=r(Ip()),X=i(new Ne({color:9271519,emissive:new G("#5A43B5"),emissiveIntensity:.22,metalness:.92,roughness:.2,envMapIntensity:1.45,transparent:!1,depthWrite:!0,opacity:1})),se=new re(He,X);y.add(se);const ae=r(_p()),we=new re(ae,P);M.add(we);const $e=r(Rp()),ke=i(new Ne({color:10920396,emissive:new G("#6E56CF"),emissiveIntensity:.16,metalness:.94,roughness:.22,envMapIntensity:1.35,transparent:!1,depthWrite:!0,opacity:1})),Xe=new re($e,ke);Xe.position.z=.016,M.add(Xe);const yt=r(Xl(.22,.94,.02,.005)),dt=new re(yt,P);dt.position.z=.048,g.add(dt);const Le=r(new ko(.022,.022,.016,10));for(let be=0;be<3;be++){const ft=be/3*Math.PI*2,Rt=new re(Le,z);Rt.rotation.x=Math.PI*.5,Rt.position.set(-Math.sin(ft)*.895,Math.cos(ft)*.895,.062),g.add(Rt)}const ie=r(new kn(.132,.017,12,36)),mt=new re(ie,P);mt.position.z=.06,g.add(mt);const Ze=r(new to(.02,.046,.028));for(let be=0;be<4;be++){const ft=be*Math.PI/2+Math.PI/4,Rt=new re(Ze,P);Rt.position.set(Math.cos(ft)*.122,Math.sin(ft)*.122,.072),Rt.rotation.z=ft-Math.PI*.5,Rt.rotation.x=-.34,g.add(Rt)}const pt=r(jl(.118,.064,.048,.056)),j=i(new yn({color:new G("#5B2E91"),emissive:new G("#9B87F5"),emissiveIntensity:.44,metalness:.12,roughness:.08,clearcoat:1,clearcoatRoughness:.04,ior:1.77,reflectivity:1,envMapIntensity:1.75,flatShading:!0,transparent:!1,depthWrite:!0,opacity:1})),Se=new re(pt,j);Se.position.z=.058,Se.rotation.x=Math.PI*.5,Se.rotation.y=Math.PI/8,g.add(Se);const Ve=r(new Do(.46,.46)),Ke=a(new En({map:u,color:new G("#9B87F5"),transparent:!0,opacity:.24,blending:Eo,depthWrite:!1})),St=new re(Ve,Ke);St.position.z=.018,St.userData.skipMorphSample=!0,St.userData.skipSurfaceSample=!0,g.add(St);const Qt=r(new kn(1.045,.014,10,64,Math.PI*1.35)),bt=i(new Ne({color:10192885,emissive:new G("#6E56CF"),emissiveIntensity:.52,metalness:.78,roughness:.2,envMapIntensity:1.25,transparent:!1,depthWrite:!0,opacity:1})),Mt=new re(Qt,bt);v.add(Mt);const at=r(new ko(.008,.02,.16,6)),$t=new re(at,Pe);$t.rotation.z=Math.PI*.5,$t.position.set(-1.312,0,0),f.add($t);const xt=new re(at,Pe);xt.rotation.z=-Math.PI*.5,xt.position.set(1.312,0,0),f.add(xt);const Xt=r(new ko(.004,.015,.22,4)),Lt=new re(Xt,bt);Lt.position.set(0,1.115,0),Lt.rotation.set(0,Math.PI*.25,Math.PI),f.add(Lt);const Ut=new re(Xt,bt);Ut.position.set(0,-1.115,0),Ut.rotation.set(0,Math.PI*.25,0),f.add(Ut);const Kt=Rn({mode:Wt[0].modeB,span:2.6,noiseScale:.95,edgeWidth:.095,peelAmp:.11,swirlAmp:.07,peelBand:.18,direction:-1}),_t=Rn({mode:Wt[0].modeB,span:2.6,noiseScale:.95,edgeWidth:.095,peelAmp:.06,swirlAmp:.035,peelBand:.16,direction:-1});for(const be of n)tt(be,Kt,"chronometer-v2");tt(V,_t,"chronometer-ticks-v2");const nn=[-1,-1,-1,-1],io=Wt[0],sn=Wt[1],ar=Math.max(io.pEnd-io.pStart,1e-6),Dn=Math.max(sn.pEnd-sn.pStart,1e-6);function jn(be,ft,Rt,po){const zt=be>=.2&&be<=.405;if(h.visible=zt,!zt)return;const Lo=Bs((be-io.pStart)/ar),oo=Bs((be-sn.pStart)/Dn);let Ft=0,Vt=io.modeB,Bt=-1;be<=io.pEnd?(Ft=1-on(Lo).assembleB,Vt=io.modeB,Bt=-1):be>=sn.pStart&&(Ft=on(oo).dissolveA,Vt=sn.modeA,Bt=1);const lo=Ap(be),Yo=lo*Math.PI*.5,Be=fn(io.pStart,io.pEnd,be),Et=fn(sn.pStart,sn.pEnd,be),No=(1-Be)*-.72,rn=Et*.62;m.rotation.z=Yo+No+rn;const Xo=Bs((be-.244)/(.354-.244));f.rotation.z=-Yo*.4-No*.45,f.rotation.x=Math.sin(Xo*Math.PI*2+ft*.34)*.14*(1-Et*.68),f.rotation.y=Math.cos(Xo*Math.PI*2+ft*.26)*.17*(1-Et*.68),g.rotation.z=-Yo*.16-ft*.08;const jo=ft*4,lr=jo-Math.floor(jo),ti=Math.floor(jo)+fn(0,.35,lr);y.rotation.z=-ti*(Math.PI*2/15)*.5,M.rotation.z=.28*Math.sin(ft*2.4),v.rotation.z=Yo*.28+ft*.12;const Zn=ys(be),Mn=zo(-.08,-Math.PI*.36,Et);p.rotation.x=Mn+Rt.smoothY*.14*Zn,p.rotation.y=Rt.smoothX*.2*Zn,p.rotation.z=-Rt.smoothX*.05*Zn;const Qr=po?.56:.8,Kr=zo(.84,1,Be),Jr=zo(1,1.16,Et);h.scale.setScalar(Qr*Kr*Jr);const oi=po?0:zo(0,.32,Et),ni=po?zo(.68,.62,Et):zo(.06,.14,Et),ea=zo(-.28,0,Be)+zo(0,-.18,Et);h.position.set(oi,ni,ea);const ll=2.6;Kt.uMorphAmount.value=Ft,Kt.uMorphMode.value=Vt,Kt.uMorphDirection.value=Bt,Kt.uMorphSpan.value=ll,Kt.uMorphCenter.value.copy(h.position),_t.uMorphAmount.value=Ft,_t.uMorphMode.value=Vt,_t.uMorphDirection.value=Bt,_t.uMorphSpan.value=ll,_t.uMorphCenter.value.copy(h.position);const si=Bs(1-Ft*1.25),cd=.12+.035*Math.sin(ft*2.8);let cr=0;for(let wn=0;wn<4;wn++){const ud=Math.abs(lo-wn),Sn=Bs(1-ud*1.55);if(Sn>cr&&(cr=Sn),Math.abs(Sn-nn[wn])>1e-4){Je.copy(Oe).lerp(ut,Sn);const ai=qe[wn];ai.color.copy(Je),ai.emissive.copy(Je),ai.emissiveIntensity=zo(.3,1.18,Sn),nn[wn]=Sn}const ri=1+Sn*cd;Qe[wn].scale.set(.95*ri,1*ri,1.24*ri);const pd=ht[wn];pd.opacity=Sn*.68*si;const hd=zo(.75,1.22+.08*Math.sin(ft*3.2),Sn);xe[wn].scale.setScalar(hd)}Je.copy(Oe).lerp(ut,cr),De.color.copy(Je),De.emissive.copy(Je),De.emissiveIntensity=zo(.55,1.45,cr),gt.opacity=zo(.14,.56,cr)*si;const dd=.2+.08*(1-fn(0,.45,lr));Ke.opacity=dd*si,j.emissiveIntensity=.4+.14*(1-fn(0,.45,lr))}function ir(){for(const be of t)be.dispose();for(const be of o)be.dispose();for(const be of s)be.dispose()}return{group:h,update:jn,dispose:ir}}const ga=["oct-3d-drusen","energy-management-system","icu-los-predictor","ride-sharing-app","fpga-mmx-embedded","tropical-grandprix"],rs=Wt[4],Os=Wt[5],Np=rs.pStart-.005,Bp=Os.pEnd+.005,Op=rs.pStart,zp=.775,Zl=.765,ql=.81,Gp=.765,Up=.79,Hp=.875,Wp=.895,$p=1.65,Bo=2.45,Tn=1.18,pn=1.82,Ql=.58,Vp=.78,Yp=.18,Kl=.24,Xp=.95,jp=.32,Zp=.35,qp=.32,Jl=1.15,hi=.26,ec=.24,tc=.2,oc=.5,Qp=new G("#9B87F5"),Kp=new G("#C4B5FD");function Wn(e){return e<0?0:e>1?1:e}function Mo(e,t,o){return e+(t-e)*o}function Hs(e,t,o){const n=Wn((o-e)/Math.max(t-e,1e-6));return n*n*(3-2*n)}function Jp(e,t,o){const n=Wn((o-e)/Math.max(t-e,1e-6));return n*n*n*(n*(n*6-15)+10)}function Zs(e,t){const o=e.attributes.position;for(let n=0;n<o.count;n++){const s=o.getX(n),r=o.getY(n),a=o.getZ(n),i=s/t,d=t+a;o.setXYZ(n,d*Math.sin(i),r,d*Math.cos(i)-t)}o.needsUpdate=!0,e.computeVertexNormals(),e.computeBoundingBox(),e.computeBoundingSphere()}function va(e,t,o,n,s,r,a){const i=new to(e,t,o,14,2,2),d=i.attributes.position,l=t*.5,u=o*.5;for(let h=0;h<d.count;h++){let p=d.getY(h);const c=d.getZ(h);Math.abs(c)>u*.85&&Math.abs(p)>l*.85&&(p-=Math.sign(p)*n),d.setY(h,p+s),d.setZ(h,c+r)}return d.needsUpdate=!0,Zs(i,a),i}function ya(e,t,o,n,s,r,a){const i=new to(e,t,o,2,1,2),d=i.attributes.position,l=e*.5,u=o*.5;for(let h=0;h<d.count;h++){let p=d.getX(h);const c=d.getZ(h);Math.abs(c)>u*.85&&Math.abs(p)>l*.85&&(p-=Math.sign(p)*n),d.setX(h,p+s),d.setZ(h,c+r)}return d.needsUpdate=!0,Zs(i,a),i}function nc(e,t,o){const n=new qt,s=.14,r=.018;n.moveTo(-s,-r),n.lineTo(s,-r),n.lineTo(s*.82,r),n.lineTo(-s*.82,r),n.closePath();const a=new Pt(n,{depth:.048,bevelEnabled:!0,bevelThickness:.006,bevelSize:.006,bevelSegments:2,curveSegments:2});return a.translate(0,e,t-.024),Zs(a,o),a}function eh(){const t=new ko(.72,.75,2.04,120,24,!0),o=t.attributes.position;for(let n=0;n<o.count;n++){const s=o.getX(n),r=o.getY(n),a=o.getZ(n),i=Math.hypot(s,a);if(i<.001)continue;const d=Math.atan2(a,s),l=Wn((r+2.04*.5)/2.04),u=Hs(0,.085,l)*(1-Hs(.915,1,l)),h=.018*Math.sin(l*Math.PI),p=Math.abs(Math.sin(d*12)),c=.056*Math.pow(Math.max(p,1e-6),.85)*u,f=(i+h-c)/i;o.setX(n,s*f),o.setZ(n,a*f)}return o.needsUpdate=!0,t.computeVertexNormals(),t}function sc(e){if(e){const i=[[0,0],[1.3,0],[1.34,.018],[1.34,.052],[1.29,.066],[1.24,.066],[1.24,.133],[1.18,.147],[1.08,.147],[1.08,.217],[1,.2345],[.92,.2345],[.92,.294],[.86,.3115],[0,.3115]].map(([l,u])=>new F(l,1.4865-u)).reverse(),d=new Jo(i,48);return d.computeVertexNormals(),d}const o=[[0,0],[1.38,0],[1.38,.075],[1.32,.095],[1.24,.095],[1.24,.19],[1.18,.21],[1.08,.21],[1.08,.31],[1,.335],[.92,.335],[.92,.42],[.86,.445],[0,.445]].map(([s,r])=>new F(s,-1.62+r)),n=new Jo(o,48);return n.computeVertexNormals(),n}function th(){const e=(s,r)=>{const a=new kn(s,.018,12,96);a.rotateX(Math.PI*.5);const i=a.attributes.position,d=new Float32Array(i.count*3),l=new G;for(let u=0;u<i.count;u++){const h=Math.hypot(i.getX(u),i.getZ(u)),p=i.getY(u),c=Wn((h-(s-.018))/.036),m=1-Wn(Math.abs(p)/.018),f=Wn(c*.55+m*.45);l.copy(Qp).lerp(Kp,f),d[u*3]=l.r,d[u*3+1]=l.g,d[u*3+2]=l.b}return a.setAttribute("color",new _e(d,3)),a.translate(0,r,0),a},t=e(.785,1.06),o=e(.805,-1.06),n=Po([t,o],!1);return t.dispose(),o.dispose(),n.computeBoundingBox(),n.computeBoundingSphere(),n}function oh(e){const t=new vt;t.name="gallery-column-assembly",t.visible=!0;const o=[],n=[],s=Q=>(o.push(Q),Q),r=Q=>(n.push(Q),Q),a=Rn({mode:rs.modeB,span:2.65,noiseScale:.95,edgeWidth:.095,direction:-1}),i=new vt;i.name="gallery-column-core",t.add(i);const d=r(tt(new Ne({color:1381414,metalness:.82,roughness:.25,normalMap:e.brushedNormal,normalScale:new F(.42,.42),roughnessMap:e.brushedRoughness,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),a)),l=r(tt(new Ne({color:7038863,emissive:3683930,emissiveIntensity:hi,metalness:.82,roughness:.24,normalMap:e.brushedNormal,normalScale:new F(.3,.3),envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),a)),u=r(tt(new Ne({color:7038863,emissive:3683930,emissiveIntensity:hi,metalness:.82,roughness:.24,normalMap:e.brushedNormal,normalScale:new F(.3,.3),envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),a)),h=r(tt(new Ne({color:11973329,emissive:5196659,emissiveIntensity:ec,metalness:.88,roughness:.18,normalMap:e.brushedNormal,normalScale:new F(.22,.22),envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),a)),p=r(tt(new Ne({color:16777215,vertexColors:!0,emissive:10192885,emissiveIntensity:Jl,metalness:.08,roughness:.22,envMapIntensity:.9,transparent:!1,opacity:1,depthWrite:!0}),a)),c=r(tt(new Ne({color:1578028,emissive:7231183,emissiveIntensity:tc,roughness:.09,metalness:.18,envMapIntensity:1.35,transparent:!0,opacity:.36,depthWrite:!1}),a)),m=r(tt(new Ne({color:10192885,emissive:7231183,emissiveIntensity:oc,roughness:.2,metalness:.1,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),a)),f=eh(),g=sc(!1),y=sc(!0),M=s(Po([f,g,y],!1));f.dispose(),g.dispose(),y.dispose(),M.computeBoundingBox(),M.computeBoundingSphere();const v=new re(M,d);v.name="column-fluted-obsidian",i.add(v);const b=s(th()),S=new re(b,p);S.name="column-lighting-coves",i.add(S);const w=new kn(1.242,.013,8,48);w.rotateX(Math.PI*.5);const T=new kn(.925,.012,8,48);T.rotateX(Math.PI*.5);const A=[w.clone().translate(0,-1.43,0),T.clone().translate(0,-1.2,0),T.clone().translate(0,1.192,0),w.clone().translate(0,1.353,0)];w.dispose(),T.dispose();const P=s(Po(A,!1));for(const Q of A)Q.dispose();P.computeBoundingBox(),P.computeBoundingSphere();const C=new re(P,u);C.name="column-trim-rings",i.add(C);const R=s(new kn(1.322,.0085,8,48));R.rotateX(Math.PI*.5),R.translate(0,1.477,0),R.computeBoundingBox(),R.computeBoundingSphere();const k=new re(R,h);k.name="column-top-chamfer-ring",i.add(k);const D=s(new ko(.84,.86,2.38,48,1,!0)),H=new re(D,c);H.name="column-smoked-glass-core",i.add(H);const z=s(new ko(.18,.18,2.48,24,1)),W=new re(z,m);W.name="column-amethyst-light-rod",i.add(W);const N=new vt;N.name="gallery-panels-group",t.add(N);const ne=s(new Do(Tn,pn,14,1));ne.translate(0,0,.008),Zs(ne,Bo);const $=s(new to(Tn+.04,pn+.04,.036,14,1,1));$.translate(0,0,-.015),Zs($,Bo);const x=va(Tn+.088,.038,.064,.008,pn*.5+.019,-.01,Bo),le=va(Tn+.088,.038,.064,.008,-.929,-.01,Bo),Z=ya(.038,pn,.064,.008,-.615,-.01,Bo),L=ya(.038,pn,.064,.008,Tn*.5+.025,-.01,Bo),E=s(Po([x,le,Z,L],!1));x.dispose(),le.dispose(),Z.dispose(),L.dispose(),E.computeBoundingBox(),E.computeBoundingSphere();const B=va(Tn+.022,.012,.024,.004,pn*.5+.004,.008,Bo),U=va(Tn+.022,.012,.024,.004,-.914,.008,Bo),V=ya(.012,pn-.004,.024,.004,-.595,.008,Bo),q=ya(.012,pn-.004,.024,.004,Tn*.5+.005,.008,Bo),ee=s(Po([B,U,V,q],!1));B.dispose(),U.dispose(),V.dispose(),q.dispose(),ee.computeBoundingBox(),ee.computeBoundingSphere();const fe=nc(pn*.5+.034,-.014,Bo),te=nc(-.9440000000000001,-.014,Bo),J=s(Po([fe,te],!1));fe.dispose(),te.dispose(),J.computeBoundingBox(),J.computeBoundingSphere();const Y=new to(Tn-.06,.008,.012,14,1,1);Y.translate(0,0,.014),Zs(Y,Bo);const ue=pn*.5-.002,Re=Y.clone().translate(0,ue,0),Fe=Y.clone().translate(0,-ue,0);Y.dispose();const I=s(Po([Re,Fe],!1));Re.dispose(),Fe.dispose(),I.computeBoundingBox(),I.computeBoundingSphere();const qe=r(tt(new Ne({color:921375,emissive:1578028,emissiveIntensity:.24,roughness:.12,metalness:.2,envMapIntensity:1.3,transparent:!1,opacity:1,depthWrite:!0}),a)),Qe=r(tt(new Ne({color:2499899,metalness:.88,roughness:.28,normalMap:e.brushedNormal,normalScale:new F(.35,.35),roughnessMap:e.brushedRoughness,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),a)),ht=r(tt(new Ne({color:12104916,metalness:.92,roughness:.18,normalMap:e.brushedNormal,normalScale:new F(.24,.24),roughnessMap:e.brushedRoughness,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),a)),xe=new Nt(E,Qe,ga.length);xe.name="gallery-panel-frames",xe.userData={morphSampleWeight:2},xe.instanceMatrix.setUsage(vo),xe.frustumCulled=!1,N.add(xe);const rt=new Nt(ee,ht,ga.length);rt.name="gallery-panel-inner-trim",rt.userData={morphSampleWeight:2},rt.instanceMatrix.setUsage(vo),rt.frustumCulled=!1,N.add(rt);const Oe=new Nt(J,l,ga.length);Oe.name="gallery-panel-clasps",Oe.instanceMatrix.setUsage(vo),Oe.frustumCulled=!1,N.add(Oe);const ut=ga.map((Q,Ce)=>{const De=new vt;De.name=`gallery-monolith-${Q}`,N.add(De);const Ge=e.panelTextures[Q]??null,et=r(tt(new yn({map:Ge,emissiveMap:Ge,emissive:new G(16777215),emissiveIntensity:Ql,roughness:.24,metalness:.06,clearcoat:.88,clearcoatRoughness:.14,envMapIntensity:.85,transparent:!1,opacity:1,depthWrite:!0}),a)),gt=r(tt(new Ne({color:10328757,emissive:7231183,emissiveIntensity:Kl,metalness:.85,roughness:.22,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),a)),he=new re(ne,et);he.name=`gallery-panel-${Q}`,he.userData={projectId:Q,panelIndex:Ce,morphSampleWeight:2},De.add(he);const de=new re($,qe);de.name=`gallery-backing-${Q}`,De.add(de);const ge=new re(I,gt);ge.name=`gallery-fillets-${Q}`,De.add(ge);const Pe=(Ce-2.5)*(Math.PI/3);return{root:De,frontMesh:he,frontMat:et,accentMat:gt,cylAngle:Pe,hoverAmount:0}}),Je=ut.map(Q=>Q.frontMesh);let _=-1,oe=0,Ue=null;function Ye(){return Je}function Me(Q){_=Q}function ce(Q,Ce,De,Ge){if(Q<Np||Q>Bp){t.visible=!1,Ue=Ce;return}t.visible=!0;const et=Ue===null?.016:Math.min(Math.max(Ce-Ue,.001),.05);Ue=Ce;const gt=Jp(Op,zp,Q),he=Hs(Zl,ql,Q),de=Hs(Gp,Up,Q)*(1-Hs(Hp,Wp,Q)),ge=Mo(-Math.PI*1.1,0,gt),Pe=Mo(-2.2,0,gt),We=Ge?.72:1,ve=Ge?.55:.22;if(a.uMorphSpan.value=Ge?2.85:2.65,Q<Os.pStart){const X=Math.max(rs.pEnd-rs.pStart,1e-6),se=Wn((Q-rs.pStart)/X),{assembleB:ae}=on(se);a.uMorphAmount.value=1-ae,a.uMorphMode.value=rs.modeB,a.uMorphDirection.value=-1,a.uMorphCenter.value.set(0,Mo(Pe,ve,gt),0)}else{const X=Math.max(Os.pEnd-Os.pStart,1e-6),se=Wn((Q-Os.pStart)/X),{dissolveA:ae}=on(se);a.uMorphAmount.value=ae,a.uMorphMode.value=Os.modeA,a.uMorphDirection.value=1,a.uMorphCenter.value.set(0,ve,0)}const je=Mo(1,qp,he),nt=We*Mo(1,.86,he);i.visible=!0,i.position.set(0,Pe,Mo(0,-2.85,he)),i.rotation.y=ge+Ce*.08*(1-he*.55),i.scale.set(nt,nt,nt),u.emissiveIntensity=hi*je,h.emissiveIntensity=ec*je,p.emissiveIntensity=(Jl+.06*Math.sin(Ce*1.65))*je,c.emissiveIntensity=(tc+.04*Math.sin(Ce*1.8))*je,m.emissiveIntensity=(oc+.05*Math.sin(Ce*2.1))*je;const st=1-Math.exp(-10*et),Ae=_>=0&&_<ut.length?1:0;oe=Mo(oe,Ae,st);for(let X=0;X<ut.length;X++){const se=ut[X],ae=X===_?1:0;se.hoverAmount=Mo(se.hoverAmount,ae,st);const we=.004*Math.abs(X-2.5),$e=Hs(Zl+we,ql+we,Q),ke=se.cylAngle+ge,Xe=$p*We,yt=Xe*Math.sin(ke),dt=Pe,Le=Xe*Math.cos(ke),ie=ke;let mt,Ze,pt,j,Se;if(Ge){const _t=X%2,nn=Math.floor(X/2),io=_t===0?-.5:.5;mt=io*1.48,Ze=nn===0?1.88:nn===1?.82:-.24,pt=io*io*.22-.18,j=-io*.12,Se=.58}else{const _t=(X-2.5)/2.5;mt=_t*2.72,Ze=.58,pt=_t*_t*.36-.22,j=-_t*.24,Se=.84}const Ve=Math.sin($e*Math.PI),Ke=Ve*(Ge?.32:.62),St=Ve*(Ge?.14:.22);let Qt=Mo(yt,mt,$e),bt=Mo(dt,Ze,$e)+St,Mt=Mo(Le,pt,$e)+Ke;const at=Mo(ie,j,$e);bt+=Math.sin(Ce*.95+X*.85)*.018*$e;const $t=se.hoverAmount*de,xt=jp*$t;Qt+=Math.sin(at)*xt,Mt+=Math.cos(at)*xt;const Xt=at*(1-Zp*$t),Lt=Mo(We,Se,$e);se.root.position.set(Qt,bt,Mt),se.root.rotation.set(0,Xt,0),se.root.scale.set(Lt,Lt,Lt),se.root.updateMatrix(),xe.setMatrixAt(X,se.root.matrix),rt.setMatrixAt(X,se.root.matrix),Oe.setMatrixAt(X,se.root.matrix);const Ut=Math.max(0,oe-se.hoverAmount)*de,Kt=1-Yp*Ut;se.frontMat.emissiveIntensity=Mo(Ql*Kt,Vp,$t),se.accentMat.emissiveIntensity=Mo(Kl*Kt,Xp,$t)}xe.instanceMatrix.needsUpdate=!0,rt.instanceMatrix.needsUpdate=!0,Oe.instanceMatrix.needsUpdate=!0;const ye=ys(Q),He=(De.active?1:.45)*ye;t.rotation.y=De.smoothX*.052*He,t.rotation.x=-De.smoothY*.03*He}function ze(){xe.dispose(),rt.dispose(),Oe.dispose();for(const Q of o)Q.dispose();for(const Q of n)Q.dispose()}return{group:t,update:ce,dispose:ze,getInteractiveMeshes:Ye,setHoveredIndex:Me}}const H0=`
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
`,W0=`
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
`,hn=8,pr=96,cn=1.04,mi=3.5*cn,as=Wt[5],nh=Math.max(as.pEnd-as.pStart,1e-6),rc=[-3.5*cn,-2.5*cn,-1.5*cn,-.5*cn,.5*cn,1.5*cn,2.5*cn,3.5*cn],sh=[.68,.84,1,1.16,1.16,1,.84,.68];function ac(e){return e>=1?1:1-Math.pow(2,-10*e)}function rh(){const t=new qt;t.moveTo(-5.65,-.058),t.lineTo(-4.15,.012),t.lineTo(-1.85,.052),t.lineTo(0,.072),t.lineTo(1.85,.052),t.lineTo(4.15,.012),t.lineTo(5.65,-.058),t.lineTo(5.25,-.155),t.lineTo(2.4,-.21),t.lineTo(0,-.24),t.lineTo(-2.4,-.21),t.lineTo(-5.25,-.155),t.closePath();const o=new Pt(t,{depth:1.16,bevelEnabled:!0,bevelThickness:.065,bevelSize:.055,bevelOffset:0,bevelSegments:2,curveSegments:12});o.translate(0,0,-.58);const n=o.getAttribute("uv");if(n){for(let s=0;s<n.count;s++)n.setXY(s,n.getX(s)*.24,n.getY(s)*.24);n.needsUpdate=!0}return o.computeVertexNormals(),o}function ah(){const e=new qt;e.moveTo(-.134,0),e.lineTo(-.11,.98),e.lineTo(.112,.78),e.lineTo(.134,0),e.closePath();const t=new Pt(e,{depth:.2,bevelEnabled:!0,bevelThickness:.022,bevelSize:.018,bevelOffset:0,bevelSegments:2});t.translate(0,0,-.1),t.rotateY(-Math.PI/2);const o=t.getAttribute("position");for(let n=0;n<o.count;n++){const s=o.getX(n),r=o.getY(n)+.016,a=o.getZ(n),i=wt((a+.15)/.3),d=wt(r),l=(1-i*.2)*(1-d*.16);o.setXYZ(n,s*l,r,a)}return o.needsUpdate=!0,t.computeVertexNormals(),t}function ih(){const e=new ko(.0095,.011,.74,8,2,!1);e.scale(1,1,.65);const t=e.getAttribute("position");for(let o=0;o<t.count;o++){const n=t.getY(o)+.4,s=wt((n-.03)/.74),r=Co.lerp(.152,.131,s);t.setY(o,n),t.setZ(o,t.getZ(o)+r)}return t.needsUpdate=!0,e.computeVertexNormals(),e}function lh(){const e=new Ua(.05,0);e.scale(.62,1.48,.62);const t=e.toNonIndexed();return e.dispose(),t.computeVertexNormals(),t}function ch(e){const t=new vt;t.name="HorizonAssembly",t.visible=!0;const o=new vt;t.add(o);const n=Rn({mode:as.modeB,span:3.6,noiseScale:.95,edgeWidth:.095,direction:-1}),s=rh(),r=new Ne({color:new G(1447208),emissive:new G(591892),emissiveIntensity:.12,metalness:.88,roughness:.19,normalMap:e.brushedNormal,normalScale:new F(.18,.18),roughnessMap:e.brushedRoughness,envMapIntensity:1.55,opacity:1,depthWrite:!0});tt(r,n,"horizon-v2");const a=new re(s,r);a.castShadow=!1,a.receiveShadow=!1,o.add(a);const i=new to(7.2,.045,.42),d=new Ne({color:new G("#17152c"),metalness:.86,roughness:.34,envMapIntensity:1.05,opacity:1,depthWrite:!0});tt(d,n,"horizon-v2");const l=new re(i,d);l.position.set(0,-.24,-.02),o.add(l);const u=new Do(60,40);u.rotateX(-Math.PI/2);const h={uOpacity:{value:.96}},p=new Dt({uniforms:h,vertexShader:`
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
    `,transparent:!0,depthWrite:!1}),c=new re(u,p);c.userData.skipMorphSample=!0,c.userData.skipSurfaceSample=!0,c.position.set(0,-.024,.45),c.receiveShadow=!1,o.add(c);const m={uTime:{value:0},uIntensity:{value:0},uTickStep:{value:cn*(3.25/mi)},uUnfurl:{value:1},uDeepColor:{value:new G("#6E56CF")},uMidColor:{value:new G("#9B87F5")},uPearlColor:{value:new G("#ECEAF4")}},f=new Do(28,12);f.rotateX(-Math.PI/2);const g=new Dt({uniforms:m,transparent:!0,depthWrite:!1,blending:Eo,vertexShader:`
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
    `}),y=new re(f,g);y.userData.skipMorphSample=!0,y.userData.skipSurfaceSample=!0,y.position.set(0,-.015,.88),o.add(y);const M={uTime:{value:0},uIntensity:{value:0},uHaloColor:{value:new G("#6E56CF")},uMidColor:{value:new G("#9B87F5")},uCoreColor:{value:new G("#ECEAF4")}},v=new Do(24,4.2),b=new Dt({uniforms:M,transparent:!0,depthWrite:!1,blending:Eo,vertexShader:`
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
    `}),S=new re(v,b);S.userData.skipMorphSample=!0,S.userData.skipSurfaceSample=!0,S.position.set(0,.72,-1.75),o.add(S);const w=new hs([new me(-5.5,.025,.1),new me(-4.15,.084,.1),new me(-1.85,.124,.1),new me(0,.145,.1),new me(1.85,.124,.1),new me(4.15,.084,.1),new me(5.5,.025,.1)],!1,"catmullrom",.5),T=new Vn(w,40,.017,8,!1),A={uIntensity:{value:0},uOpacity:{value:.42},uEdgeColor:{value:new G("#6E56CF")},uMidColor:{value:new G("#9B87F5")},uCoreColor:{value:new G("#C4B5FD")}},P=new Dt({uniforms:A,transparent:!0,depthWrite:!1,blending:Eo,vertexShader:`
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
    `}),C=new re(T,P);C.userData.skipMorphSample=!0,C.userData.skipSurfaceSample=!0,o.add(C);const R=new Vn(w,40,.0075,8,!1),k=new Ne({color:new G(12891645),emissive:new G(9139445),emissiveIntensity:.78,metalness:.35,roughness:.14,opacity:1,depthWrite:!0});tt(k,n,"horizon-v2");const D=new re(R,k);o.add(D);const H=ah(),z=new Ne({color:new G(1775922),emissive:new G(723224),emissiveIntensity:.14,metalness:.88,roughness:.18,normalMap:e.brushedNormal,normalScale:new F(.18,.18),envMapIntensity:1.65,opacity:1,depthWrite:!0});tt(z,n,"horizon-v2");const W=new Nt(H,z,hn);W.instanceMatrix.setUsage(vo),W.castShadow=!1,W.receiveShadow=!1,o.add(W);const N=new to(.32,.055,.36),ne=new Ne({color:new G(2630982),metalness:.88,roughness:.26,envMapIntensity:1.5,opacity:1,depthWrite:!0});tt(ne,n,"horizon-v2");const $=new Nt(N,ne,hn);$.instanceMatrix.setUsage(vo),o.add($);const x=ih(),le=new Ne({color:new G(12891645),emissive:new G(10192885),emissiveIntensity:.62,metalness:.25,roughness:.22,opacity:1,depthWrite:!0});tt(le,n,"horizon-v2");const Z=new Nt(x,le,hn);Z.instanceMatrix.setUsage(vo),o.add(Z);const L=lh(),E=new yn({color:new G("#C4B5FD"),emissive:new G("#9B87F5"),emissiveIntensity:.92,metalness:.14,roughness:.08,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.65,opacity:1,depthWrite:!0});tt(E,n,"horizon-v2");const B=new Nt(L,E,hn);B.instanceMatrix.setUsage(vo),B.castShadow=!1,B.receiveShadow=!1,o.add(B);const U=new Do(.24,1);U.translate(0,.5,0),U.rotateY(Math.PI);const V={uIntensity:{value:0},uColor:{value:new G("#8B74F5")}},q=new Dt({uniforms:V,transparent:!0,depthWrite:!1,blending:Eo,vertexShader:`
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
    `}),ee=new Nt(U,q,hn);ee.userData.skipMorphSample=!0,ee.userData.skipSurfaceSample=!0,ee.instanceMatrix.setUsage(vo),o.add(ee);const fe=new vn,te=new vn,J=new vn;J.rotation.order="YXZ";const Y=new Float32Array(hn),ue=new Float32Array(hn),Re=new Float32Array(hn);let Fe=-1,I=null;const qe=new Float32Array(pr*3),Qe=new Float32Array(pr),ht=new Float32Array(pr),xe=new Float32Array(pr*3),rt=[new G("#9B87F5"),new G("#C4B5FD"),new G("#9D9AB5")],Oe=Me=>{const ce=Math.sin(Me*12.9898+78.233)*43758.5453;return ce-Math.floor(ce)};for(let Me=0;Me<pr;Me++){const ce=Oe(Me*3+1),ze=Oe(Me*3+2),Q=Oe(Me*3+3);let Ce=(ce-.5)*11.6;const De=ze*2.2-.35,Ge=(Q-.5)*3.4-.4;Ce<-1.8&&De>.9&&(Ce=Math.abs(Ce)),qe[Me*3]=Ce,qe[Me*3+1]=De,qe[Me*3+2]=Ge,Qe[Me]=Oe(Me+101)*Math.PI*2,ht[Me]=.045+Oe(Me+211)*.055;const et=rt[Me%rt.length];xe[Me*3]=et.r,xe[Me*3+1]=et.g,xe[Me*3+2]=et.b}const ut=new uo;ut.setAttribute("position",new _e(qe,3)),ut.setAttribute("color",new _e(xe,3)),ut.setAttribute("aPhase",new _e(Qe,1)),ut.setAttribute("aSpeed",new _e(ht,1));const Je=typeof window<"u"&&Number.isFinite(window.devicePixelRatio)?window.devicePixelRatio:1,_=Math.min(Math.max(Je,1),2),oe={uTime:{value:0},uOpacity:{value:0},uPointScale:{value:38*_},uParticleMap:{value:e.particle}},Ue=new Dt({uniforms:oe,transparent:!0,depthWrite:!1,blending:Eo,vertexShader:`
      ${H0}
      ${W0}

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
    `}),Ye=new t0(ut,Ue);return Ye.userData.skipMorphSample=!0,Ye.userData.skipSurfaceSample=!0,t.add(Ye),{group:t,update(Me,ce,ze,Q){if(Me<.86){t.visible=!1;return}t.visible=!0;const Ce=wt((Me-as.pStart)/nh),{assembleB:De}=on(Ce),Ge=_o(as.pStart,.915,Me),et=ac(Ge),gt=_o(.915,1,Me),he=1-_o(.985,1,Me)*.12,de=Math.sin(wt((Me-as.pStart)/.052)*Math.PI),ge=Q?.46:1,Pe=Q?.56:1,We=.94+.06*et;o.scale.setScalar(ge*We);const ve=Pe*Co.lerp(.46,1,et);a.scale.set(ve,1,1),l.scale.set(ve,1,1),C.scale.set(ve,1,1),D.scale.set(ve,1,1);const je=Q?.14:-.1-gt*.04,nt=Q?Co.lerp(.5,.4,et):Co.lerp(.32,.24,et)-gt*.015,st=ys(Me),Ae=.035*(1-gt*.35)*st,ye=ze.smoothX*Ae,He=nt+ze.smoothY*(Ae*.55);o.position.set(0,je,0),o.rotation.set(He,ye,0),n.uMorphMode.value=as.modeB,n.uMorphDirection.value=-1,n.uMorphAmount.value=1-De,n.uMorphCenter.value.set(0,Q?.14:-.1,0),r.emissiveIntensity=.12*he,z.emissiveIntensity=.14*he,h.uOpacity.value=.96*Ge*he,c.visible=h.uOpacity.value>.002;const X=.94+Math.sin(ce*1.15)*.06,se=Ge*X*he,ae=se*.86,we=Ge*(.9+Math.sin(ce*.72)*.08)*he+de*.26;A.uIntensity.value=se+de*.58,A.uOpacity.value=.42*Ge*he,C.visible=A.uOpacity.value>.002;const $e=Q?.94:3.25/mi,ke=cn*Pe*$e;m.uTime.value=ce,m.uIntensity.value=ae,m.uTickStep.value=ke,m.uUnfurl.value=ve,y.visible=ae>.002,M.uTime.value=ce,M.uIntensity.value=we,S.visible=we>.002,V.uIntensity.value=se,ee.visible=se>.002,k.emissiveIntensity=(.78*X+de*.58)*he,le.emissiveIntensity=.62*X*he,E.emissiveIntensity=(.92*X+de*.34)*he;const Xe=.32,yt=Math.min(Me,.94);if(Math.abs(yt-Fe)>1e-5||Q!==I){Fe=yt,I=Q;for(let Le=0;Le<hn;Le++){const ie=rc[Le]*Pe*$e,Ze=Math.abs(rc[Le])/mi*.35,pt=_o(.878+Ze*.016,.916+Ze*.012,Me),j=ac(pt),Se=sh[Le]*Math.max(.001,j);Re[Le]=ie,Y[Le]=Se,ue[Le]=j,fe.position.set(ie,0,-.02),fe.rotation.set(0,Xe,0),fe.scale.set(1,Se,1),fe.updateMatrix(),W.setMatrixAt(Le,fe.matrix),Z.setMatrixAt(Le,fe.matrix),fe.position.set(ie,.018,-.02),fe.rotation.set(0,Xe,0),fe.scale.set(1,Math.max(.001,j),1),fe.updateMatrix(),$.setMatrixAt(Le,fe.matrix),J.position.set(ie,-.011,.56),J.rotation.set(Math.PI/2,Xe,0),J.scale.set(1,Se*.9,1),J.updateMatrix(),ee.setMatrixAt(Le,J.matrix)}W.instanceMatrix.needsUpdate=!0,$.instanceMatrix.needsUpdate=!0,Z.instanceMatrix.needsUpdate=!0,ee.instanceMatrix.needsUpdate=!0}for(let Le=0;Le<hn;Le++){const ie=Y[Le]+.13+.04*Math.sin(ce*.85+Le*.9),mt=Math.max(.001,ue[Le]);te.position.set(Re[Le],ie,-.02),te.rotation.set(0,Xe+ce*.32+Le*.42,0),te.scale.setScalar(mt),te.updateMatrix(),B.setMatrixAt(Le,te.matrix)}B.instanceMatrix.needsUpdate=!0;const dt=Ge*.34*he;oe.uTime.value=ce,oe.uOpacity.value=dt,Ye.visible=dt>.002,Ye.position.x=ze.smoothX*.18*st,Ye.position.y=ze.smoothY*.08*st},dispose(){s.dispose(),r.dispose(),i.dispose(),d.dispose(),u.dispose(),p.dispose(),f.dispose(),g.dispose(),v.dispose(),b.dispose(),T.dispose(),P.dispose(),R.dispose(),k.dispose(),H.dispose(),z.dispose(),N.dispose(),ne.dispose(),x.dispose(),le.dispose(),L.dispose(),E.dispose(),U.dispose(),q.dispose(),ut.dispose(),Ue.dispose()}}}const qo=18,ic=12,lc=24,Xa=[-.76,0,.76],ja=.035,dh=.036,Oa=.28,cc=.065,Bi=.46,$0=.14,uh=.085,ph=Bi*.5+$0,hh=3.8,mh="monolith-glass-diffraction-v1",Oi=[[.03,-1.78],[.34,-1.78],[.54,-1.56],[.54,-.96],[.46,-.82],[.46,-.46],[.56,-.32],[.56,.34],[.46,.48],[.46,.84],[.54,.98],[.54,1.54],[.24,1.78],[.03,1.78]],Za=[[.03,1.78],[.03,.88],[.18,.72],[.18,-.72],[.03,-.88],[.03,-1.78]];function sl(e,t){const o=Po(e,!1);for(const n of e)n.dispose();if(!o)throw new Error(`MonolithAssembly: failed to merge ${t}`);return o}function V0(e,t){const o=Math.abs(e);let n=0;o<=Oa?n=cc*wt((o-.03)/(Oa-.03)):n=cc*wt((.56-o)/(.56-Oa));let s=0;for(let r=0;r<Xa.length;r++){const a=Math.abs(t-Xa[r]);if(a<ja){const i=1-a/ja;i>s&&(s=i)}}return n-s*dh}function ba(e,t,o){const n=e.attributes.position,s=e.attributes.uv,r=Math.floor(n.count/3),a=[],i=[],d=!!s,l=1e-6,u=(p,c,m,f,g)=>{a.push(p,c,m),d&&i.push(f,g)};for(let p=0;p<r;p++){const c=p*3,m=c+1,f=c+2,g=[[n.getX(c),n.getY(c),n.getZ(c),d?s.getX(c):0,d?s.getY(c):0,(t===0?n.getX(c):n.getY(c))-o],[n.getX(m),n.getY(m),n.getZ(m),d?s.getX(m):0,d?s.getY(m):0,(t===0?n.getX(m):n.getY(m))-o],[n.getX(f),n.getY(f),n.getZ(f),d?s.getX(f):0,d?s.getY(f):0,(t===0?n.getX(f):n.getY(f))-o]],y=[],M=[];for(let $=0;$<3;$++)g[$][5]>=l?y.push($):g[$][5]<=-l&&M.push($);if(y.length===0||M.length===0){for(let $=0;$<3;$++)u(g[$][0],g[$][1],g[$][2],g[$][3],g[$][4]);continue}let v=-1;if(y.length===1&&M.length===2?v=y[0]:M.length===1&&y.length===2&&(v=M[0]),v===-1){const $=y[0]!==0&&M[0]!==0?0:y[0]!==1&&M[0]!==1?1:2,x=($+1)%3,le=($+2)%3,Z=g[$],L=g[x],E=g[le],B=L[5]/(L[5]-E[5]),U=L[0]+(E[0]-L[0])*B,V=L[1]+(E[1]-L[1])*B,q=L[2]+(E[2]-L[2])*B,ee=L[3]+(E[3]-L[3])*B,fe=L[4]+(E[4]-L[4])*B;u(Z[0],Z[1],Z[2],Z[3],Z[4]),u(L[0],L[1],L[2],L[3],L[4]),u(U,V,q,ee,fe),u(Z[0],Z[1],Z[2],Z[3],Z[4]),u(U,V,q,ee,fe),u(E[0],E[1],E[2],E[3],E[4]);continue}const b=g[v],S=g[(v+1)%3],w=g[(v+2)%3],T=b[5]/(b[5]-S[5]),A=b[5]/(b[5]-w[5]),P=b[0]+(S[0]-b[0])*T,C=b[1]+(S[1]-b[1])*T,R=b[2]+(S[2]-b[2])*T,k=b[3]+(S[3]-b[3])*T,D=b[4]+(S[4]-b[4])*T,H=b[0]+(w[0]-b[0])*A,z=b[1]+(w[1]-b[1])*A,W=b[2]+(w[2]-b[2])*A,N=b[3]+(w[3]-b[3])*A,ne=b[4]+(w[4]-b[4])*A;u(b[0],b[1],b[2],b[3],b[4]),u(P,C,R,k,D),u(H,z,W,N,ne),u(P,C,R,k,D),u(S[0],S[1],S[2],S[3],S[4]),u(w[0],w[1],w[2],w[3],w[4]),u(P,C,R,k,D),u(w[0],w[1],w[2],w[3],w[4]),u(H,z,W,N,ne)}const h=new uo;return h.setAttribute("position",new ps(a,3)),d&&h.setAttribute("uv",new ps(i,2)),e.dispose(),h}function fh(e,t=.91){const o=e.attributes.position,n=o.count,s=Math.floor(n/3),r=new Float32Array(s*3),a=new Float32Array(s),i=new Map;for(let l=0;l<s;l++){const u=l*3,h=u+1,p=u+2,c=o.getX(u),m=o.getY(u),f=o.getZ(u),g=o.getX(h)-c,y=o.getY(h)-m,M=o.getZ(h)-f,v=o.getX(p)-c,b=o.getY(p)-m,S=o.getZ(p)-f,w=y*S-M*b,T=M*v-g*S,A=g*b-y*v,P=Math.hypot(w,T,A),C=l*3;P>1e-8?(r[C]=w/P,r[C+1]=T/P,r[C+2]=A/P,a[l]=P):(r[C]=0,r[C+1]=0,r[C+2]=1,a[l]=0);for(let R=0;R<3;R++){const k=u+R,D=`${Math.round(o.getX(k)*1e3)},${Math.round(o.getY(k)*1e3)},${Math.round(o.getZ(k)*1e3)}`;let H=i.get(D);H||(H=[],i.set(D,H)),H.push(l)}}const d=new Float32Array(n*3);for(let l=0;l<s;l++){const u=l*3,h=r[u],p=r[u+1],c=r[u+2];for(let m=0;m<3;m++){const f=l*3+m,g=`${Math.round(o.getX(f)*1e3)},${Math.round(o.getY(f)*1e3)},${Math.round(o.getZ(f)*1e3)}`,y=i.get(g);let M=0,v=0,b=0;if(y)for(let T=0;T<y.length;T++){const A=y[T],P=A*3,C=r[P],R=r[P+1],k=r[P+2];if(h*C+p*R+c*k>=t){const D=a[A];M+=C*D,v+=R*D,b+=k*D}}const S=Math.hypot(M,v,b),w=f*3;S>1e-8?(d[w]=M/S,d[w+1]=v/S,d[w+2]=b/S):(d[w]=h,d[w+1]=p,d[w+2]=c)}}e.setAttribute("normal",new _e(d,3))}function rl(e,t=.45){const o=e.attributes.position,n=e.attributes.normal;if(!o||!n)return;let s=e.attributes.uv;(!s||s.count!==o.count)&&(s=new _e(new Float32Array(o.count*2),2),e.setAttribute("uv",s));for(let r=0;r<o.count;r++){const a=o.getX(r),i=o.getY(r),d=o.getZ(r),l=n.getX(r),u=n.getZ(r),h=(Math.abs(l)>Math.abs(u)?d:a)*t,p=i*t;s.setXY(r,h,p)}s.needsUpdate=!0}function gh(e){const t=[...Oi,...Za.slice(1,Za.length-1)],o=e===1?t:t.slice().reverse().map(([s,r])=>[-s,r]),n=new qt;n.moveTo(o[0][0],o[0][1]);for(let s=1;s<o.length;s++)n.lineTo(o[s][0],o[s][1]);return n.closePath(),n}function dc(e){const t=gh(e),o=new Pt(t,{depth:Bi,bevelEnabled:!0,bevelThickness:$0,bevelSize:uh,bevelSegments:3,curveSegments:8});o.translate(0,0,-Bi*.5),o.computeBoundingBox();let n=1;if(o.boundingBox){const a=o.boundingBox.max.y-o.boundingBox.min.y;a>0&&(n=hh/a,o.scale(1,n,1))}let s=o.toNonIndexed();o.dispose(),s=ba(s,0,e*Oa);for(let a=0;a<Xa.length;a++){const i=Xa[a];s=ba(s,1,i-ja),s=ba(s,1,i),s=ba(s,1,i+ja)}const r=s.attributes.position;for(let a=0;a<r.count;a++){const i=r.getX(a),d=r.getY(a),l=r.getZ(a),u=kt(.18,.3,Math.abs(l));if(u>0){const h=l>=0?1:-1,p=V0(i,d)*u;r.setZ(a,l+h*p)}}return r.needsUpdate=!0,fh(s,.91),rl(s,.45),s.computeBoundingSphere(),{geometry:s,scaleY:n}}function Ma(e,t,o,n,s,r,a,i){const d=e.map(([p,c])=>[(p+s)*t,c*o]),l=[],u=.022;for(let p=0;p<d.length;p++){const c=d[p];if(p>0&&p<d.length-1){const m=d[p-1],f=d[p+1],g=Math.hypot(c[0]-m[0],c[1]-m[1]),y=Math.hypot(f[0]-c[0],f[1]-c[1]),M=Math.min(u,g*.28),v=Math.min(u,y*.28);g>1e-4&&l.push([c[0]-(c[0]-m[0])/g*M,c[1]-(c[1]-m[1])/g*M]),y>1e-4&&l.push([c[0]+(f[0]-c[0])/y*v,c[1]+(f[1]-c[1])/y*v])}else l.push(c)}const h=[];for(const p of[1,-1]){const c=l.map(([f,g])=>{const y=p*(ph+r+V0(f,g));return new me(f,g,y)}),m=new hs(c,!1,"centripetal",.08);h.push(new Vn(m,a,n,i,!1))}return sl(h,"shell contour tube")}function vh(){const t=new qt;for(let s=0;s<6;s++){const r=s/6*Math.PI*2+Math.PI/6,a=Math.cos(r)*.36,i=Math.sin(r)*.36;s===0?t.moveTo(a,i):t.lineTo(a,i)}t.closePath();const o=new Pt(t,{depth:2.32,bevelEnabled:!0,bevelThickness:.14,bevelSize:.065,bevelSegments:3,curveSegments:1});o.translate(0,0,-1.16),o.rotateX(Math.PI/2);const n=o.toNonIndexed();return o.dispose(),n.computeVertexNormals(),n.computeBoundingSphere(),n}function yh(){const e=[];for(let n=0;n<ic;n++){const s=n/ic*Math.PI*2,r=new to(.01,2.1,.085);r.translate(0,0,.145),r.rotateY(s),e.push(r)}const o=sl(e,"diffraction ribs");return o.computeBoundingSphere(),o}function uc(e,t,o,n){const s=e+(t-e)*.55,r=Math.min(.025,o*.32),a=[new F(e+r,-o),new F(s,-o),new F(s,-o*.62),new F(t-r,-o*.62),new F(t,-o*.62+r)],i=t+.014,d=.008;n?a.push(new F(t,-o*.24),new F(t-.032,-o*.15),new F(t-.032,o*.15),new F(t,o*.24)):a.push(new F(t,-o*.22),new F(i,-o*.22+d),new F(i,o*.22-d),new F(t,o*.22)),a.push(new F(t,o*.62-r),new F(t-r,o*.62),new F(s,o*.62),new F(s,o),new F(e+r,o),new F(e,o-r),new F(e,-o+r),new F(e+r,-o));const l=new Jo(a,56);return l.computeVertexNormals(),rl(l,.45),l}function bh(e){const t=[];for(let n=0;n<lc;n++){const s=n%6===0,r=n/lc*Math.PI*2,a=s?.068:.042,i=s?.014:.01,d=s?.028:.022,l=new to(i,a,d);l.translate(0,0,e-.012),l.rotateY(r),t.push(l)}const o=sl(t,"ringMid notches");return o.computeBoundingSphere(),o}function Mh(){const e=new qt;e.moveTo(-.2,-.075),e.lineTo(.16,-.075),e.lineTo(.23,-.02),e.lineTo(.23,.02),e.lineTo(.16,.075),e.lineTo(-.2,.075),e.lineTo(-.24,.032),e.lineTo(-.24,-.032),e.closePath();const t=new Pt(e,{depth:.022,bevelEnabled:!0,bevelThickness:.004,bevelSize:.008,bevelSegments:1,curveSegments:1});return t.translate(0,0,-.011),t.rotateX(Math.PI/2),t.computeVertexNormals(),rl(t,.65),t}function wh(e,t,o){tt(e,t,"glass");const n=e.onBeforeCompile;e.customProgramCacheKey=()=>mh,e.onBeforeCompile=(s,r)=>{n.call(e,s,r),s.uniforms.uDiffTime=o,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
`)},e.needsUpdate=!0}function Sh(e){const t=new vt;t.name="MonolithAssembly";const o=new vt;o.name="MonolithPivot",t.add(o);const n=new vt;n.name="MonolithSolids",o.add(n);const s=[],r=[],a=Wt[0],i=Rn({mode:a.modeA,span:2.6,noiseScale:.95,edgeWidth:.095,peelAmp:.14,swirlAmp:.09,peelBand:.18,direction:1}),d={value:0},l=dc(1),u=dc(-1);s.push(l.geometry,u.geometry);const h=new Ne({color:1710379,emissive:new G("#131126"),emissiveIntensity:.2,metalness:.8,roughness:.3,normalMap:e.brushedNormal,normalScale:new F(.2,.2),roughnessMap:e.brushedRoughness,envMapIntensity:1.55,transparent:!1,opacity:1,depthWrite:!0});r.push(h),tt(h,i);const p=new re(l.geometry,h);p.name="MonolithShellRight";const c=new re(u.geometry,h);c.name="MonolithShellLeft",n.add(c,p);const m=Ma(Za,1,l.scaleY,.011,.004,-.006,72,8),f=Ma(Za,-1,u.scaleY,.011,.004,-.006,72,8);s.push(m,f);const g=new Ne({color:new G("#9B87F5"),emissive:new G("#9B87F5"),emissiveIntensity:.8,roughness:.18,metalness:.22,transparent:!1,opacity:1,depthWrite:!0});r.push(g),tt(g,i);const y=new re(m,g);y.name="MonolithInnerWaveguideRight";const M=new re(f,g);M.name="MonolithInnerWaveguideLeft",p.add(y),c.add(M);const v=Ma(Oi,1,l.scaleY,.0075,.002,-.002,96,8),b=Ma(Oi,-1,u.scaleY,.0075,.002,-.002,96,8);s.push(v,b);const S=new Ne({color:new G("#B8B4D4"),metalness:.94,roughness:.18,envMapIntensity:1.65,transparent:!1,opacity:1,depthWrite:!0});r.push(S),tt(S,i);const w=new re(v,S);w.name="MonolithChamferRibRight";const T=new re(b,S);T.name="MonolithChamferRibLeft",p.add(w),c.add(T);const A=vh();s.push(A);const P=new yn({color:5324704,emissive:new G("#2a1f58"),emissiveIntensity:.32,roughness:.1,metalness:.08,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:2,transparent:!0,opacity:.74,depthWrite:!1});r.push(P),wh(P,i,d);const C=new re(A,P);C.name="OpticalGlassCore",C.renderOrder=2,n.add(C);const R=new ko(.025,.025,2.75,16);s.push(R);const k=new Ne({color:new G("#9B87F5"),emissive:new G("#9B87F5"),emissiveIntensity:1,roughness:.15,metalness:.1,transparent:!1,opacity:1,depthWrite:!0});r.push(k),tt(k,i);const D=new re(R,k);D.name="OpticalCoreFilament",D.renderOrder=1,C.add(D);const H=yh();s.push(H);const z=new Ne({color:new G("#7C69DB"),emissive:new G("#6E56CF"),emissiveIntensity:.42,metalness:.86,roughness:.2,envMapIntensity:1.5,transparent:!1,opacity:1,depthWrite:!0});r.push(z),tt(z,i);const W=new re(H,z);W.name="OpticalDiffractionRibs",W.renderOrder=1,C.add(W);const N=uc(.45,.62,.11,!1),ne=uc(.49,.74,.15,!0),$=bh(.74);s.push(N,ne,$);const x=new Ne({color:new G("#2b2844"),metalness:.86,roughness:.26,normalMap:e.brushedNormal,normalScale:new F(.12,.12),roughnessMap:e.brushedRoughness,envMapIntensity:1.35,transparent:!1,opacity:1,depthWrite:!0});r.push(x),tt(x,i);function le(_,oe,Ue){const Ye=new re(oe,x);return Ye.name=_,Ye.position.y=Ue,n.add(Ye),Ye}const Z=le("CalibrationRingTop",N,.76),L=le("CalibrationRingMid",ne,0),E=le("CalibrationRingBottom",N,-.76),B=new re($,S);B.name="CalibrationRingMidNotches",L.add(B);const U=Mh();s.push(U);const V=new yn({color:16777215,metalness:.85,roughness:.18,emissive:new G("#6E56CF"),emissiveIntensity:.08,clearcoat:1,clearcoatRoughness:.14,normalMap:e.brushedNormal,normalScale:new F(.08,.08),roughnessMap:e.brushedRoughness,envMapIntensity:1.65,transparent:!1,opacity:1,depthWrite:!0});r.push(V),tt(V,i);const q=new Nt(U,V,qo);q.name="SignalLamellae",q.instanceMatrix.setUsage(vo),n.add(q);const ee=new Float32Array(qo),fe=new Float32Array(qo),te=new Float32Array(qo),J=new Float32Array(qo),Y=new Float32Array(qo),ue=new Float32Array(qo),Re=new Float32Array(qo),Fe=new G("#2B2848"),I=new G("#9B87F5");for(let _=0;_<qo;_++){const oe=_/(qo-1)-.5,Ue=_/qo*Math.PI*2+.35;ee[_]=oe,fe[_]=Math.cos(Ue),te[_]=Math.sin(Ue),J[_]=oe*1.64,Y[_]=oe*2.42,ue[_]=-Ue+Math.PI*.5,Re[_]=oe*.32,q.setColorAt(_,_%2===1?I:Fe)}q.instanceColor&&(q.instanceColor.needsUpdate=!0);const qe=new vn,Qe=new me;let ht=Number.NaN,xe=Number.NaN,rt=Number.NaN,Oe=null;function ut(_,oe,Ue,Ye){const Me=wt(_);if(Me>=.265){t.visible=!1;return}t.visible=!0;const ce=_o(.085,.17,Me);Ye?(t.position.set(0,.92+.14*ce,0),t.scale.setScalar(.72-.18*ce),Oe=!0):Oe!==!1&&(t.position.set(0,.06,0),t.scale.setScalar(.9),Oe=!1);const ze=wt((Me-a.pStart)/(a.pEnd-a.pStart)),Q=on(ze).dissolveA;i.uMorphAmount.value=Q,i.uMorphMode.value=a.modeA,i.uMorphDirection.value=1,t.parent?(t.updateWorldMatrix(!0,!1),t.getWorldPosition(Qe)):Qe.copy(t.position),i.uMorphCenter.value.copy(Qe),d.value=oe;const Ce=1-kt(.14,.2,Me);o.position.y=Math.sin(oe*.85)*.055*Ce;const De=ys(Me),Ge=(Ue.active?1:.35)*De,et=1-.55*ce,gt=Ue.smoothX*.22*Ge*et,he=Ue.smoothY*.14*Ge*et,Pe=(.24+.35*kt(0,.11,Me))*(1-ce)+Math.PI*ce;o.rotation.y=Pe+gt+Math.sin(oe*.42)*.04*(1-ce)*Ce,o.rotation.x=he+Math.cos(oe*.38)*.025*(1-ce)*Ce,g.emissiveIntensity=.8+.55*ce;const We=.015+1.265*ce,ve=-.18*ce;if(c.position.set(-We,0,ve),c.rotation.z=.08*ce,p.position.set(We,0,ve),p.rotation.z=-.08*ce,C.position.set(0,.06*ce,.22*ce),C.rotation.y=-.45*ce+oe*.12,Z.position.y=.76+.58*ce,Z.scale.setScalar(1+.14*ce),Z.rotation.set(.22*ce,oe*.18,-.14*ce),L.position.y=0,L.scale.setScalar(1+.2*ce),L.rotation.set(-.18*ce,-oe*.14,.16*ce),E.position.y=-.76-.58*ce,E.scale.setScalar(1+.14*ce),E.rotation.set(.22*ce,oe*.16,.14*ce),Math.abs(oe-ht)>=1e-5||Math.abs(ce-xe)>=1e-5||Math.abs(Ce-rt)>=1e-5){const nt=.78*ce,st=1+.2*ce,Ae=.014*(1-ce*.5)*Ce,ye=oe*1.4,He=oe*.7,X=.1*ce,se=.26*ce;for(let ae=0;ae<qo;ae++){const we=fe[ae],$e=te[ae],ke=J[ae],Xe=Math.sin(ye+ae*.45)*Ae;qe.position.set(we*nt,ke+(Y[ae]-ke)*ce+Xe,$e*nt);const yt=Re[ae]+Math.sin(He+ae*.25)*.04*Ce;qe.rotation.set(.18+X*we,yt+(ue[ae]-yt)*ce,se*$e),qe.scale.set(st,1,st),qe.updateMatrix(),q.setMatrixAt(ae,qe.matrix)}q.instanceMatrix.needsUpdate=!0,ht=oe,xe=ce,rt=Ce}}function Je(){for(const _ of s)_.dispose();for(const _ of r)_.dispose()}return{group:t,update:ut,dispose:Je}}const Ot={WIDTH:4.4,DEPTH:2.75,HALF_WIDTH:2.2,HALF_DEPTH:1.375,RPE_THICKNESS:.075},Ka=1/Ot.HALF_WIDTH,Ja=1/Ot.HALF_DEPTH,Th=.055,xh=.18,Ah=.085,Ch=.24,Zr=[{x:-.22,z:.14,amp:.28,sx:.13,sz:.12,sharpness:1.48},{x:.16,z:.08,amp:.26,sx:.12,sz:.13,sharpness:1.52},{x:-.04,z:-.28,amp:.31,sx:.14,sz:.13,sharpness:1.6},{x:.44,z:.28,amp:.27,sx:.15,sz:.13,sharpness:1.38},{x:-.52,z:-.1,amp:.25,sx:.14,sz:.15,sharpness:1.32},{x:.28,z:-.44,amp:.22,sx:.13,sz:.12,sharpness:1.55},{x:-.38,z:.48,amp:.21,sx:.15,sz:.13,sharpness:1.28},{x:.02,z:.56,amp:.17,sx:.16,sz:.14,sharpness:1.22},{x:-1.04,z:.44,amp:.22,sx:.22,sz:.18,sharpness:1.18},{x:-.76,z:.24,amp:.24,sx:.21,sz:.17,sharpness:1.22},{x:-.58,z:.56,amp:.19,sx:.2,sz:.16,sharpness:1.25},{x:.68,z:-.26,amp:.29,sx:.19,sz:.16,sharpness:1.35},{x:.96,z:-.44,amp:.23,sx:.21,sz:.17,sharpness:1.2},{x:.84,z:.46,amp:.2,sx:.16,sz:.14,sharpness:1.36},{x:-.88,z:-.46,amp:.23,sx:.17,sz:.15,sharpness:1.4},{x:-1.26,z:-.14,amp:.16,sx:.19,sz:.17,sharpness:1.18},{x:1.24,z:.16,amp:.18,sx:.17,sz:.15,sharpness:1.3},{x:.54,z:.82,amp:.14,sx:.2,sz:.22,sharpness:1.16},{x:-1.58,z:.26,amp:.09,sx:.16,sz:.15,sharpness:1.24},{x:-1.48,z:-.68,amp:.08,sx:.18,sz:.16,sharpness:1.18},{x:-.42,z:-.86,amp:.11,sx:.17,sz:.14,sharpness:1.26},{x:1.44,z:-.64,amp:.1,sx:.17,sz:.15,sharpness:1.22},{x:1.62,z:.52,amp:.07,sx:.16,sz:.15,sharpness:1.15},{x:-.94,z:.9,amp:.1,sx:.22,sz:.24,sharpness:1.17}],Ph=Zr.length;function pc(e){return e<-1.25?-1.25:e>1.25?1.25:e}function zs(e,t){const o=e*Ka,n=t*Ja,s=o*o,r=n*n,a=-.11*Math.exp(-(s/.14+r/.22)),i=.011*Math.sin(e*3.1+t*1.6)*Math.cos(t*2.4-e*.9)+.007*Math.sin(e*6.3-t*3.8);return .26+.56*s+.16*o+.08*r+a+i}function Eh(e,t){const o=e*Ka,n=t*Ja;return-.7+.12*o*o+.02*n*n+.02*o}function kh(e,t){const o=e*Ka,n=t*Ja;return-.38+.16*o*o+.03*n*n+.035*o}function Ih(e,t){let o=0;for(let u=0;u<Ph;u++){const h=Zr[u],p=(e-h.x)/h.sx,c=(t-h.z)/h.sz,m=p*p+c*c;if(m<14){const f=Math.pow(Math.max(m,0),h.sharpness);f<20&&(o+=h.amp*Math.exp(-f))}}const n=Math.sin(e*5.2+t*3.7)*Math.cos(t*4.9-e*2.1),s=Math.sin(e*9.8-t*7.4)*.5+.5,r=.009*(n*.5+.5)+.007*s,a=pc(e*Ka),i=pc(t*Ja),d=Math.max(.45,1-.35*a*a*i*i),l=o+r*d;return l>0?l:0}function Fn(e,t,o){const n=zs(e,t),s=Eh(e,t),r=kh(e,t),a=r+Th,i=n-xh,d=a+Ih(e,t),l=d<i?d:i;return o.bottomY=s,o.bruchY=r,o.rpeY=l,o.ezY=Math.min(l+Ah,n-.08),o.onlY=Math.min(l+Ch,n-.04),o.topY=n,o.drusenAmp=l-a,o}const Y0=1/.28,hr=.01,_h=.05;function al(e){return e<=0?0:e>=1?1:e}function Rh(e,t,o){const n=al((o-e)/(t-e));return n*n*(3-2*n)}function X0(e,t){return e>65535?new Uint32Array(t):new Uint16Array(t)}function j0(){return{bottomY:0,bruchY:0,rpeY:0,ezY:0,onlY:0,topY:0,drusenAmp:0}}function Fh(e=112,t=72){const o=Math.max(1,Math.floor(e)),n=Math.max(1,Math.floor(t)),s=o+1,r=n+1,a=s*r,i=o*n*6,d=new Float32Array(a*3),l=new Float32Array(a*3),u=new Float32Array(a*2),h=new Float32Array(a),p=new Float32Array(a),c=X0(a,i),{HALF_WIDTH:m,HALF_DEPTH:f,WIDTH:g,DEPTH:y}=Ot,M=1/m,v=1/f,b=1/(2*hr),S=j0();let w=0;for(let P=0;P<=n;P++){const C=P/n,R=-f+C*y,D=R*v/.86,H=D*D;for(let z=0;z<=o;z++){const W=z/o,N=-m+W*g,$=N*M/.88;Fn(N,R,S);const x=zs(N,R),le=(zs(N+hr,R)-zs(N-hr,R))*b,Z=(zs(N,R+hr)-zs(N,R-hr))*b,E=1/Math.hypot(le,1,Z),B=w*3;d[B]=N,d[B+1]=x,d[B+2]=R,l[B]=-le*E,l[B+1]=E,l[B+2]=-Z*E;const U=w*2;u[U]=W,u[U+1]=C;const V=Math.sqrt($*$+H);h[w]=1-Rh(.38,.96,V),p[w]=al(S.drusenAmp*Y0),w++}}let T=0;for(let P=0;P<n;P++){const C=P*s,R=C+s;for(let k=0;k<o;k++){const D=C+k,H=D+1,z=R+k,W=z+1;c[T++]=D,c[T++]=z,c[T++]=H,c[T++]=H,c[T++]=z,c[T++]=W}}const A=new uo;return A.setAttribute("position",new _e(d,3)),A.setAttribute("normal",new _e(l,3)),A.setAttribute("uv",new _e(u,2)),A.setAttribute("aFoveaMask",new _e(h,1)),A.setAttribute("aDrusenUnder",new _e(p,1)),A.setIndex(new _e(c,1)),A.computeBoundingBox(),A.computeBoundingSphere(),A}function Dh(e,t,o){const n=e.segments,s=n+1,r=t+1,a=s*r,i=n*t*6,d=new Float32Array(a*3),l=new Float32Array(a*3),u=new Float32Array(a*2),h=new Float32Array(a),p=new Float32Array(a),c=new Float32Array(a),m=new Float32Array(a),f=new Float32Array(a),g=new Float32Array(a),y=new Float32Array(a),M=X0(a,i),v=e.endX-e.startX,b=e.endZ-e.startZ,{normalX:S,normalZ:w,faceId:T}=e;for(let C=0;C<=n;C++){const R=C/n,k=e.startX+v*R,D=e.startZ+b*R;Fn(k,D,o);const{bottomY:H,topY:z,rpeY:W,bruchY:N,ezY:ne,onlY:$,drusenAmp:x}=o,le=z-H,L=1/Math.max(_h,le),E=(W-H)*L,B=(N-H)*L,U=(ne-H)*L,V=($-H)*L,q=al(x*Y0);for(let ee=0;ee<=t;ee++){const fe=ee/t,te=ee*s+C,J=te*3,Y=te*2;d[J]=k,d[J+1]=H+le*fe,d[J+2]=D,l[J]=S,l[J+1]=0,l[J+2]=w,u[Y]=R,u[Y+1]=fe,h[te]=fe,p[te]=E,c[te]=B,m[te]=U,f[te]=V,g[te]=q,y[te]=T}}let A=0;for(let C=0;C<t;C++){const R=C*s,k=R+s;for(let D=0;D<n;D++){const H=R+D,z=H+1,W=k+D,N=W+1;M[A++]=H,M[A++]=z,M[A++]=W,M[A++]=z,M[A++]=N,M[A++]=W}}const P=new uo;return P.setAttribute("position",new _e(d,3)),P.setAttribute("normal",new _e(l,3)),P.setAttribute("uv",new _e(u,2)),P.setAttribute("aStratT",new _e(h,1)),P.setAttribute("aRpeT",new _e(p,1)),P.setAttribute("aBruchT",new _e(c,1)),P.setAttribute("aEzT",new _e(m,1)),P.setAttribute("aOnlT",new _e(f,1)),P.setAttribute("aDrusenAmp",new _e(g,1)),P.setAttribute("aWallFace",new _e(y,1)),P.setIndex(new _e(M,1)),P}function Lh(e=112,t=72,o=28){const n=Math.max(1,Math.floor(e)),s=Math.max(1,Math.floor(t)),r=Math.max(1,Math.floor(o)),{HALF_WIDTH:a,HALF_DEPTH:i}=Ot,d=[{faceId:0,segments:n,startX:-a,endX:a,startZ:i,endZ:i,normalX:0,normalZ:1},{faceId:1,segments:n,startX:a,endX:-a,startZ:-i,endZ:-i,normalX:0,normalZ:-1},{faceId:2,segments:s,startX:-a,endX:-a,startZ:-i,endZ:i,normalX:-1,normalZ:0},{faceId:3,segments:s,startX:a,endX:a,startZ:i,endZ:-i,normalX:1,normalZ:0}],l=j0(),u=[];try{for(let p=0;p<d.length;p++)u.push(Dh(d[p],r,l));const h=Po(u,!1);if(!h)throw new Error("Failed to merge retinal cutaway wall geometries.");return h.computeBoundingBox(),h.computeBoundingSphere(),h}finally{for(let h=0;h<u.length;h++)u[h].dispose()}}const wa=.006,hc=.006,Nh=.28;function Bh(e){return e<=0?0:e>=1?1:e}function Z0(){return{bottomY:0,bruchY:0,rpeY:0,ezY:0,onlY:0,topY:0,drusenAmp:0}}function q0(e,t){return e>65535?new Uint32Array(t):new Uint16Array(t)}function Oh(e=128,t=88){const o=Math.max(1,Math.floor(e)),n=Math.max(1,Math.floor(t)),s=o+1,r=s*(n+1),a=o*n*6,i=-2.2+wa,d=Ot.HALF_WIDTH-wa,l=-1.375+wa,u=Ot.HALF_DEPTH-wa,h=d-i,p=u-l,c=new Float32Array(r*3),m=new Float32Array(r*2),f=new Float32Array(r),g=new Float32Array(r),y=q0(r,a),M=Z0(),v=1/o,b=1/n,S=1/Nh;let w=0;for(let P=0;P<=n;P++){const C=P*b,R=l+C*p;for(let k=0;k<=o;k++){const D=k*v,H=i+D*h;Fn(H,R,M);const z=w*3;c[z]=H,c[z+1]=M.rpeY,c[z+2]=R;const W=w*2;m[W]=D,m[W+1]=C,f[w]=Bh(M.drusenAmp*S),g[w]=M.rpeY-M.bruchY,w++}}let T=0;for(let P=0;P<n;P++){const C=P*s,R=C+s;for(let k=0;k<o;k++){const D=C+k,H=R+k,z=R+k+1,W=C+k+1;y[T++]=D,y[T++]=H,y[T++]=z,y[T++]=D,y[T++]=z,y[T++]=W}}const A=new uo;return A.setAttribute("position",new _e(c,3)),A.setAttribute("uv",new _e(m,2)),A.setAttribute("aDrusenHeight",new _e(f,1)),A.setAttribute("aTerraceStep",new _e(g,1)),A.setIndex(new _e(y,1)),A.computeVertexNormals(),A.computeBoundingBox(),A.computeBoundingSphere(),A}function Sa(e){const{segments:t,xStart:o,zStart:n,xEnd:s,zEnd:r,normalX:a,normalZ:i,lipFace:d}=e,l=(t+1)*2,u=t*6,h=new Float32Array(l*3),p=new Float32Array(l*3),c=new Float32Array(l*2),m=new Float32Array(l),f=new Float32Array(l),g=q0(l,u),y=Z0(),M=1/t,v=s-o,b=r-n,S=Ot.RPE_THICKNESS;for(let A=0;A<=t;A++){const P=A*M,C=o+v*P,R=n+b*P;Fn(C,R,y);const k=y.rpeY,D=k-S,H=A*2,z=H+1,W=H*3;h[W]=C,h[W+1]=D,h[W+2]=R,p[W]=a,p[W+1]=0,p[W+2]=i;const N=H*2;c[N]=P,c[N+1]=0,m[H]=d,f[H]=0;const ne=z*3;h[ne]=C,h[ne+1]=k,h[ne+2]=R,p[ne]=a,p[ne+1]=0,p[ne+2]=i;const $=z*2;c[$]=P,c[$+1]=1,m[z]=d,f[z]=1}let w=0;for(let A=0;A<t;A++){const P=A*2,C=P+1,R=P+2,k=P+3;g[w++]=P,g[w++]=R,g[w++]=k,g[w++]=P,g[w++]=k,g[w++]=C}const T=new uo;return T.setAttribute("position",new _e(h,3)),T.setAttribute("normal",new _e(p,3)),T.setAttribute("uv",new _e(c,2)),T.setAttribute("aLipFace",new _e(m,1)),T.setAttribute("aLipDepth",new _e(f,1)),T.setIndex(new _e(g,1)),T}function zh(e=128,t=88){const o=Math.max(1,Math.floor(e)),n=Math.max(1,Math.floor(t)),s=Ot.HALF_WIDTH-hc,r=Ot.HALF_DEPTH-hc,a=Sa({segments:o,xStart:-s,zStart:r,xEnd:s,zEnd:r,normalX:0,normalZ:1,lipFace:0}),i=Sa({segments:o,xStart:s,zStart:-r,xEnd:-s,zEnd:-r,normalX:0,normalZ:-1,lipFace:1}),d=Sa({segments:n,xStart:-s,zStart:-r,xEnd:-s,zEnd:r,normalX:-1,normalZ:0,lipFace:2}),l=Sa({segments:n,xStart:s,zStart:r,xEnd:s,zEnd:-r,normalX:1,normalZ:0,lipFace:3}),u=[a,i,d,l];let h=null;try{h=Po(u,!1)}finally{for(let p=0;p<u.length;p++)u[p].dispose()}if(!h)throw new Error("Failed to merge segmented RPE perimeter skirt geometries.");return h.computeBoundingBox(),h.computeBoundingSphere(),h}const bs=`
  uniform float uMorphAmount;
  uniform float uMorphMode;
  uniform vec3 uMorphCenter;
  uniform float uMorphSpan;
  uniform float uMorphNoiseScale;
  uniform float uMorphEdgeWidth;
  uniform vec3 uMorphEdgeColor;
  uniform vec3 uMorphCoreColor;
  ${qr}
`,Ms=`
  float morphCliffFactor = 0.0;
  float morphCrackFactor = 0.0;
  if (uMorphAmount > 0.001) {
    if (uMorphAmount >= 0.999) discard;
    float mNoiseScale = uMorphNoiseScale > 0.001 ? uMorphNoiseScale : 0.95;
    float mField = evalMorphField(vMorphWorldPos, uMorphCenter, uMorphSpan, uMorphMode);
    float mN = morphNoise3(vMorphWorldPos * mNoiseScale);
    float mThreshold = mix(-0.26, 1.26, uMorphAmount);
    float mDiff = mField + mN * 0.24 - mThreshold;
    if (mDiff < 0.0) discard;
    float edgeW = max(uMorphEdgeWidth, 0.001);
    morphCliffFactor = 1.0 - smoothstep(0.0, edgeW, mDiff);
    float mRidge = 1.0 - abs(morphNoise3(vMorphWorldPos * mNoiseScale * 3.6) * 2.0);
    morphCrackFactor = smoothstep(0.76, 0.96, mRidge) * (1.0 - smoothstep(0.0, edgeW * 2.6, mDiff));
  }
`,Xn=`
  vec3 safeNormalize(vec3 v) {
    float len = length(v);
    return len > 0.0001 ? v / len : vec3(0.0, 1.0, 0.0);
  }
`,Q0=`
  float octHash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float octNoise2(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = octHash21(i);
    float b = octHash21(i + vec2(1.0, 0.0));
    float c = octHash21(i + vec2(0.0, 1.0));
    float d = octHash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float octFbm2(vec2 p) {
    float sum = 0.0;
    sum += 0.56 * octNoise2(p);
    sum += 0.28 * octNoise2(p * 2.07 + vec2(11.3, 5.7));
    sum += 0.16 * octNoise2(p * 4.19 + vec2(-3.1, 17.9));
    return sum;
  }
`;function ws(e){return{uMorphAmount:e.uMorphAmount,uMorphMode:e.uMorphMode,uMorphCenter:e.uMorphCenter,uMorphSpan:e.uMorphSpan,uMorphNoiseScale:e.uMorphNoiseScale,uMorphEdgeWidth:e.uMorphEdgeWidth,uMorphEdgeColor:e.uMorphEdgeColor,uMorphCoreColor:e.uMorphCoreColor,uMorphPeelAmp:e.uMorphPeelAmp,uMorphSwirlAmp:e.uMorphSwirlAmp,uMorphPeelBand:e.uMorphPeelBand,uMorphDirection:e.uMorphDirection}}const Gh=`
  varying vec2 vUv;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  varying float vFoveaMask;
  varying float vDrusenUnder;
  varying vec3 vMorphWorldPos;

  ${Xn}

  void main() {
    vUv = uv;

    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vMorphWorldPos = worldPos.xyz;

    vec3 worldN = mat3(modelMatrix) * normal;
    vNormalWorld = safeNormalize(worldN);
    vViewDir = safeNormalize(cameraPosition - worldPos.xyz);

    // Normalized macular footprint matched to RETINA_DIMS
    vec2 nPos = position.xz / vec2(${Ot.HALF_WIDTH.toFixed(3)}, ${Ot.HALF_DEPTH.toFixed(3)});
    vec2 foveaScaled = nPos / vec2(0.70, 0.76);
    vFoveaMask = exp(-dot(foveaScaled, foveaScaled) * 1.45);

    // Approximate underlying drusen bed envelope (twin central peaks + diagonal ridge)
    vec2 pTwin = (position.xz - vec2(-0.04, 0.08)) / vec2(0.76, 0.56);
    vec2 pRidgeA = (position.xz - vec2(-0.76, 0.36)) / vec2(0.68, 0.44);
    vec2 pRidgeB = (position.xz - vec2(0.76, -0.32)) / vec2(0.64, 0.44);
    float drusenEnv =
      exp(-dot(pTwin, pTwin) * 1.35) * 0.95 +
      exp(-dot(pRidgeA, pRidgeA) * 1.45) * 0.65 +
      exp(-dot(pRidgeB, pRidgeB) * 1.45) * 0.72;
    vDrusenUnder = clamp(drusenEnv, 0.0, 1.0);

    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,Uh=`
  uniform float uTime;
  uniform float uScanZ;
  uniform float uRpeReveal;
  uniform float uOpacity;
  ${bs}

  varying vec2 vUv;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  varying float vFoveaMask;
  varying float vDrusenUnder;
  varying vec3 vMorphWorldPos;

  ${Xn}
  ${Q0}

  void main() {
    ${Ms}

    vec3 N = safeNormalize(vNormalWorld);
    if (!gl_FrontFacing) N = -N;
    vec3 V = safeNormalize(vViewDir);

    // Arched retinal nerve-fiber (RNFL) striations fanning gently around the fovea
    float arch = sin(vUv.x * 3.14159265) * 0.09;
    vec2 fiberCoord = vec2(vUv.x, vUv.y - 0.5 + arch * (vUv.y - 0.5) * 2.4);
    float fMacro = octNoise2(fiberCoord * vec2(5.2, 22.0) + vec2(0.4, 1.2));
    float fMid = octNoise2(fiberCoord * vec2(11.5, 58.0) + vec2(2.7, -0.8));
    float fFine = octNoise2(fiberCoord * vec2(22.0, 118.0) + vec2(-1.4, 4.1));
    float fibers = fMacro * 0.42 + fMid * 0.36 + fFine * 0.22;

    // Fine confocal/SD-OCT en-face grain
    float speckle = octHash21(floor(vUv * vec2(520.0, 340.0))) - 0.5;
    float microGrain = (octNoise2(vUv * vec2(190.0, 125.0)) - 0.5) * 0.10;

    // Crisp monochrome-silver / cool mist-pearl en-face nerve-fiber albedo
    vec3 darkSlate = vec3(0.115, 0.118, 0.168);
    vec3 midSilver = vec3(0.355, 0.352, 0.432);
    vec3 silverLavender = vec3(0.61569, 0.60392, 0.70980); // #9D9AB5
    vec3 pearl = vec3(0.92549, 0.91765, 0.95686);          // #ECEAF4
    vec3 iris = vec3(0.60784, 0.52941, 0.96078);           // #9B87F5
    vec3 violetGlow = vec3(0.76863, 0.70980, 0.99216);     // #C4B5FD

    float ridgeT = clamp(fibers * 1.18 - 0.10 + microGrain + speckle * 0.08, 0.0, 1.0);
    // Subtle dark foveal raphe depression at macula center
    float foveaDim = 1.0 - vFoveaMask * 0.22;
    vec3 baseCol = mix(darkSlate, midSilver, smoothstep(0.08, 0.55, ridgeT));
    baseCol = mix(baseCol, silverLavender, smoothstep(0.45, 0.85, ridgeT) * 0.72);
    baseCol = mix(baseCol, pearl, smoothstep(0.78, 1.0, ridgeT) * 0.26);
    baseCol *= foveaDim;

    // Subtle anatomical studio lighting catching the concave bowl curvature
    vec3 keyDir = safeNormalize(vec3(-0.38, 0.84, 0.48));
    vec3 rimDir = safeNormalize(vec3(0.66, 0.44, -0.58));
    float diff = 0.48 + 0.52 * max(dot(N, keyDir), 0.0);
    vec3 H = safeNormalize(keyDir + V);
    float ndoth = max(dot(N, H), 0.0);
    float spec2 = ndoth * ndoth;
    float spec = spec2 * spec2 * spec2 * spec2 * 0.30;

    float rimDiff = max(dot(N, rimDir), 0.0);
    float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
    float f = 1.0 - ndotv;
    float fresnel = f * f * sqrt(max(f, 0.0001));

    vec3 color = baseCol * diff;
    color += pearl * spec * (0.65 + 0.35 * ridgeT);
    color += silverLavender * rimDiff * 0.16;
    color += mix(silverLavender, pearl, 0.55) * fresnel * 0.44;

    // Whisper of subsurface violet bounce directly over drusen when X-ray reveal opens
    float revealT = smoothstep(0.15, 1.0, uRpeReveal);
    color += iris * vDrusenUnder * revealT * (0.14 + 0.04 * sin(uTime * 1.4));

    // Subtle perimeter architectural bevel rim so the curved bowl reads cleanly at all opacities
    float edgeDist = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
    float edgeHair = 1.0 - smoothstep(0.0, 0.0085, edgeDist);
    color += mix(silverLavender, pearl, 0.65) * edgeHair * 0.48;

    // Crisp laser intersection line along world Z = uScanZ
    float dz = abs(vMorphWorldPos.z - uScanZ);
    float laserCore = 1.0 - smoothstep(0.0, 0.08, dz);
    float laserSoft = 1.0 - smoothstep(0.0, 0.20, dz);
    color += pearl * (laserCore * laserCore * 0.92);
    color += violetGlow * (laserSoft * 0.26);

    // X-Ray Macula Reveal: sheer transparent curved top so darker purple RPE & 24 contoured slices shine through
    float rimKeep = 1.0 - smoothstep(0.0, 0.14, edgeDist);
    float maculaWindow = clamp(vFoveaMask * 0.92 + vDrusenUnder * 0.34 - rimKeep * 0.72, 0.0, 1.0);
    float wingsAlpha = mix(0.44, 0.20, revealT * (1.0 - rimKeep * 0.50));
    float centerTargetAlpha = mix(0.38, 0.08, revealT);
    float baseAlpha = mix(0.44, wingsAlpha, revealT);
    float alpha = mix(baseAlpha, centerTargetAlpha, maculaWindow * revealT);
    alpha = clamp(alpha + fresnel * 0.08 + edgeHair * 0.32 + laserCore * 0.28, 0.0, 0.85);

    // Fracture cliff & dual-band stress-crack glow
    if (morphCliffFactor > 0.001 || morphCrackFactor > 0.001) {
      color += mix(uMorphEdgeColor, uMorphCoreColor, morphCliffFactor * morphCliffFactor) * (morphCliffFactor * 2.8)
        + uMorphEdgeColor * (morphCrackFactor * 1.15);
      alpha = clamp(alpha + morphCliffFactor * 0.45 + morphCrackFactor * 0.22, 0.0, 0.98);
    }

    gl_FragColor = vec4(color, alpha * uOpacity);
  }
`;function Hh(e){return new Dt({uniforms:{...ws(e),uTime:{value:0},uScanZ:{value:0},uRpeReveal:{value:0},uOpacity:{value:1}},vertexShader:Gh,fragmentShader:Uh,transparent:!0,depthWrite:!1,side:en})}const Wh=`
  attribute float aStratT;
  attribute float aRpeT;
  attribute float aBruchT;
  attribute float aEzT;
  attribute float aOnlT;
  attribute float aDrusenAmp;
  attribute float aWallFace;

  varying vec2 vUv;
  varying vec3 vLocalPos;
  varying float vStratT;
  varying float vRpeT;
  varying float vBruchT;
  varying float vEzT;
  varying float vOnlT;
  varying float vDrusenAmp;
  varying float vWallFace;
  varying vec3 vMorphWorldPos;

  void main() {
    vUv = uv;
    vLocalPos = position;
    vStratT = aStratT;
    vRpeT = aRpeT;
    vBruchT = aBruchT;
    vEzT = aEzT;
    vOnlT = aOnlT;
    vDrusenAmp = aDrusenAmp;
    vWallFace = aWallFace;

    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vMorphWorldPos = worldPos.xyz;

    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,$h=`
  uniform float uTime;
  uniform float uScanZ;
  uniform float uRpeReveal;
  uniform float uOpacity;
  ${bs}

  varying vec2 vUv;
  varying vec3 vLocalPos;
  varying float vStratT;
  varying float vRpeT;
  varying float vBruchT;
  varying float vEzT;
  varying float vOnlT;
  varying float vDrusenAmp;
  varying float vWallFace;
  varying vec3 vMorphWorldPos;

  ${Q0}

  float gaussBand(float x, float center, float width) {
    float d = (x - center) / max(width, 0.002);
    return exp(-(d * d));
  }

  void main() {
    ${Ms}

    float t = clamp(vStratT, 0.0, 1.0);
    // Anchor procedural striations/lacunae to local wall coordinates so grain never swims
    float wallX = vLocalPos.x + vLocalPos.z * 0.85;

    // Fine coherent OCT speckle + horizontal scanline micro-grain
    float speckFine = octHash21(floor(vec2(wallX * 92.0, t * 230.0))) - 0.5;
    float speckHoriz = octNoise2(vec2(wallX * 26.0, t * 145.0)) - 0.5;
    float speckMacro = octNoise2(vec2(wallX * 8.5, t * 38.0)) - 0.5;
    float speckle = speckFine * 0.45 + speckHoriz * 0.35 + speckMacro * 0.20;

    // --- Inner Retina (aOnlT -> 1.0): crisp ILM + RNFL/GCL/IPL/INL/OPL striations ---
    float innerDenom = max(0.955 - vOnlT, 0.08);
    float innerT = clamp((t - vOnlT) / innerDenom, 0.0, 1.0);

    float rnfl = smoothstep(0.70, 0.90, innerT);
    float gclDip = gaussBand(innerT, 0.62, 0.14);
    float iplBand = gaussBand(innerT, 0.43, 0.12);
    float inlDip = gaussBand(innerT, 0.27, 0.08);
    float oplBand = gaussBand(innerT, 0.14, 0.08);
    float striations = sin(innerT * 42.0 + speckMacro * 1.4) * 0.055;

    float innerLum = 0.26 + rnfl * 0.44 - gclDip * 0.11 + iplBand * 0.18 - inlDip * 0.13 + oplBand * 0.16 + striations;
    innerLum *= smoothstep(vOnlT - 0.04, vOnlT + 0.05, t);

    // Top razor-bright ILM edge
    float ilmBand = smoothstep(0.945, 0.988, t);

    // --- Hyporeflective ONL valley ---
    float onlDip = gaussBand(t, vOnlT, 0.065);
    float onlBase = 0.055 + 0.025 * (speckHoriz + 0.5);

    // --- Razor-bright Ellipsoid Zone (EZ) photoreceptor line ---
    float ezLine = gaussBand(t, vEzT, 0.0155);
    float ezHalo = gaussBand(t, vEzT, 0.036) * 0.26;

    // --- Luminous RPE highlight band (cool pearl blended with electric amethyst) ---
    float rpeCore = gaussBand(t, vRpeT, 0.024);
    float rpeGlow = gaussBand(t, vRpeT, 0.055) * 0.34;

    // --- Subtle taut Bruch's membrane baseline ---
    float bruchLine = gaussBand(t, vBruchT, 0.009) * 0.55;

    // --- Spongy mottled vascular choroidal stroma below Bruch's membrane ---
    float belowBruch = 1.0 - smoothstep(vBruchT - 0.025, vBruchT + 0.012, t);
    // Elongated horizontal oval vessel lacunae (Haller / Sattler layers)
    float vesselLayerA = octFbm2(vec2(wallX * 3.1, t * 18.0 + 1.3));
    float vesselLayerB = octNoise2(vec2(wallX * 6.4 + 3.2, t * 28.0 - 0.7));
    float lacuna = smoothstep(0.32, 0.62, vesselLayerA * 0.68 + vesselLayerB * 0.32);
    float deeperFade = smoothstep(0.0, 0.42, clamp(t / max(vBruchT, 0.12), 0.0, 1.0));
    float choroidSepta = mix(0.038, 0.29, lacuna) * (0.35 + 0.65 * deeperFade);
    // Subtle dark micro-voids inside choroid
    float microVoid = smoothstep(0.24, 0.42, octNoise2(vec2(wallX * 13.5 - 2.1, t * 44.0)));
    choroidSepta *= (0.55 + 0.45 * microVoid);

    // Combine monochrome histological luminance
    float lum = innerLum + choroidSepta * belowBruch;
    lum = mix(lum, onlBase, onlDip * 0.88);
    lum += ezLine * 0.88 + ezHalo + bruchLine * 0.46 + ilmBand * 0.68;
    lum += speckle * (0.09 + 0.10 * smoothstep(0.18, 0.75, lum));
    lum = clamp(lum, 0.0, 1.18);

    // Palette
    vec3 obsidian = vec3(0.02745, 0.02745, 0.05098);       // #07070D
    vec3 slateIndigo = vec3(0.088, 0.088, 0.138);
    vec3 silverLavender = vec3(0.61569, 0.60392, 0.70980); // #9D9AB5
    vec3 pearl = vec3(0.92549, 0.91765, 0.95686);          // #ECEAF4
    vec3 iris = vec3(0.60784, 0.52941, 0.96078);           // #9B87F5
    vec3 violetGlow = vec3(0.76863, 0.70980, 0.99216);     // #C4B5FD

    vec3 color = mix(obsidian, slateIndigo, smoothstep(0.0, 0.24, lum));
    color = mix(color, silverLavender, smoothstep(0.18, 0.68, lum));
    color = mix(color, pearl, smoothstep(0.62, 1.05, lum));

    // Tint & illuminate RPE highlight band blending cool pearl with electric amethyst
    bool isFront = vWallFace < 0.5;
    float frontBoost = isFront ? 1.18 : 0.78;
    float revealPulse = 1.0 + uRpeReveal * (0.28 + 0.08 * sin(uTime * 1.9 + wallX * 2.2));
    float drusenHighlight = clamp(vDrusenAmp * 3.4, 0.0, 1.0);
    vec3 rpeCol = mix(iris, pearl, clamp(0.32 + rpeCore * 0.48 - drusenHighlight * 0.12, 0.0, 1.0));
    color = mix(color, rpeCol * frontBoost * revealPulse, clamp(rpeCore * 0.92, 0.0, 0.95));
    color += iris * (rpeGlow * 0.42 * frontBoost * revealPulse * (0.75 + drusenHighlight * 0.6));

    // Subtle crisp ILM & EZ pearl lift
    color += pearl * (ilmBand * 0.22 + ezLine * 0.18);

    // Slightly dimmer back/side walls for clear 3D readability
    float faceDim = vWallFace > 0.5 ? 0.80 : 1.0;
    color *= faceDim;

    // Live laser beam sweep intersection (restrained so front edge never blows out to white)
    float dz = abs(vMorphWorldPos.z - uScanZ);
    float laserCore = 1.0 - smoothstep(0.0, 0.06, dz);
    float laserSoft = 1.0 - smoothstep(0.0, 0.16, dz);
    color += pearl * (laserCore * laserCore * 0.42);
    color += violetGlow * (laserSoft * 0.12);

    // Clean smooth fade to alpha = 0 right at the straighter bottom choroid edge
    float bottomFade = smoothstep(0.0, 0.14, t);
    float wallAlpha = isFront
      ? mix(0.48, 0.14, uRpeReveal)
      : mix(0.44, 0.24, uRpeReveal);

    // Keep ILM edge and RPE band subtly defined on the sheer front cutaway
    float featureAnchor = max(ilmBand * 0.22, rpeCore * 0.18);
    float alpha = clamp((wallAlpha + featureAnchor * 0.35) * bottomFade, 0.0, 0.82);
    alpha = clamp(alpha + laserCore * 0.22 * bottomFade, 0.0, 0.88);

    // Morph dissolve fracture cliff & stress-crack glow
    if (morphCliffFactor > 0.001 || morphCrackFactor > 0.001) {
      color += mix(uMorphEdgeColor, uMorphCoreColor, morphCliffFactor * morphCliffFactor) * (morphCliffFactor * 2.9)
        + uMorphEdgeColor * (morphCrackFactor * 1.15);
      alpha = clamp(alpha + (morphCliffFactor * 0.45 + morphCrackFactor * 0.20) * bottomFade, 0.0, 0.98);
    }

    gl_FragColor = vec4(color, alpha * uOpacity);
  }
`;function Vh(e){return new Dt({uniforms:{...ws(e),uTime:{value:0},uScanZ:{value:0},uRpeReveal:{value:0},uOpacity:{value:1}},vertexShader:Wh,fragmentShader:$h,transparent:!0,depthWrite:!1,side:en})}const Yh=`
  attribute float aDrusenHeight;
  attribute float aTerraceStep;

  varying vec2 vUv;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  varying float vDrusenHeight;
  varying float vTerraceStep;
  varying vec3 vMorphWorldPos;

  ${Xn}

  void main() {
    vUv = uv;
    vDrusenHeight = aDrusenHeight;
    vTerraceStep = aTerraceStep;

    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vMorphWorldPos = worldPos.xyz;

    vNormalWorld = safeNormalize(mat3(modelMatrix) * normal);
    vViewDir = safeNormalize(cameraPosition - worldPos.xyz);

    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,Xh=`
  uniform float uTime;
  uniform float uScanZ;
  uniform float uHighlightBoost;
  ${bs}

  varying vec2 vUv;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  varying float vDrusenHeight;
  varying float vTerraceStep;
  varying vec3 vMorphWorldPos;

  ${Xn}

  void main() {
    // Compute screen-space derivatives BEFORE any non-uniform discard (Metal / ANGLE NaN safety)
    float tCoord = vTerraceStep * 28.0;
    float tFw = clamp(fwidth(tCoord), 0.0005, 10.0);
    float tMajor = vTerraceStep * 7.0;
    float tMajorFw = clamp(fwidth(tMajor), 0.0005, 10.0);

    ${Ms}

    vec3 N = safeNormalize(vNormalWorld);
    if (!gl_FrontFacing) N = -N;
    vec3 V = safeNormalize(vViewDir);

    float h = clamp(vDrusenHeight, 0.0, 1.0);
    float slope = 1.0 - clamp(abs(N.y), 0.0, 1.0);

    // Darker royal-purple segmented RPE palette (high contrast, zero pale/white blowout)
    vec3 valleyIndigo = vec3(0.04706, 0.02353, 0.14510);    // #0C0625
    vec3 deepPurple = vec3(0.14510, 0.06667, 0.39608);      // #251165
    vec3 royalAmethyst = vec3(0.28627, 0.14510, 0.66667);   // #4925AA
    vec3 vividIris = vec3(0.45490, 0.27843, 0.85490);       // #7447DA
    vec3 terraceAccent = vec3(0.65882, 0.54118, 0.96078);   // #A88AF5
    vec3 scanLavender = vec3(0.76863, 0.70980, 0.99216);    // #C4B5FD

    // Base hypsometric elevation ramp — rich saturated dark purple from valleys to tallest peaks
    vec3 albedo = mix(valleyIndigo, deepPurple, smoothstep(0.02, 0.32, h));
    albedo = mix(albedo, royalAmethyst, smoothstep(0.26, 0.68, h));
    albedo = mix(albedo, vividIris, smoothstep(0.60, 0.98, h));

    // Rich amethyst radiance defining steep drusen cone flanks
    albedo = mix(albedo, vividIris, slope * 0.32 * smoothstep(0.08, 0.55, h));

    // Subtle horizontal tomographic voxel-terrace contour striations via precomputed fwidth
    float tDist = abs(fract(tCoord - 0.5) - 0.5) / tFw;
    float terraceLine = 1.0 - smoothstep(0.0, 1.25, tDist);

    float tMajorDist = abs(fract(tMajor - 0.5) - 0.5) / tMajorFw;
    float terraceMajor = 1.0 - smoothstep(0.0, 1.35, tMajorDist);

    float stepPhase = fract(tCoord);
    float stepBevel = (smoothstep(0.0, 0.14, stepPhase) - smoothstep(0.86, 1.0, stepPhase)) * 0.06;

    // Crisp studio directional key, fill, and rim carving every narrow drusen cone & ridge
    vec3 keyDir = safeNormalize(vec3(-0.42, 0.80, 0.56));
    vec3 fillDir = safeNormalize(vec3(0.72, 0.38, -0.52));
    vec3 rimDir = safeNormalize(vec3(0.18, 0.35, -0.92));

    float ndotlKey = max(dot(N, keyDir), 0.0);
    float ndotlFill = max(dot(N, fillDir), 0.0);
    float ndotlRim = max(dot(N, rimDir), 0.0);

    vec3 Hkey = safeNormalize(keyDir + V);
    float kh = max(dot(N, Hkey), 0.0);
    float kh2 = kh * kh;
    float kh4 = kh2 * kh2;
    float kh8 = kh4 * kh4;
    float specKey = kh8 * kh4 * 0.72 + kh4 * 0.24;

    vec3 Hfill = safeNormalize(fillDir + V);
    float fh = max(dot(N, Hfill), 0.0);
    float fh2 = fh * fh;
    float specFill = fh2 * fh2 * fh2 * 0.22;

    float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
    float f = 1.0 - ndotv;
    float fresnel = f * f * sqrt(max(f, 0.0001));

    // Grounded lighting keeping deep royal-purple valleys and peaks distinctly legible
    float diffuseMix = 0.42 + 0.58 * ndotlKey + 0.22 * ndotlFill;
    vec3 color = albedo * (diffuseMix + stepBevel);

    // Subtle internal purple glow on drusen slopes (no white washout)
    float crownBreath = 0.03 * sin(uTime * 1.65 - h * 5.2) * smoothstep(0.35, 0.95, h);
    float boost = 1.0 + uHighlightBoost * 0.16;
    color += mix(deepPurple, vividIris, h) * (smoothstep(0.20, 1.0, h) * 0.22 + crownBreath) * boost;

    // Restrained violet-lavender specular glints defining cone silhouettes
    color += mix(vividIris, terraceAccent, 0.55) * specKey * 0.34 * boost;
    color += royalAmethyst * (specFill + ndotlRim * 0.26);
    color += mix(royalAmethyst, terraceAccent, 0.45) * fresnel * (0.36 + 0.20 * h);

    // Crisp violet tomographic terrace contour lines carved across slopes
    vec3 lineCol = mix(vividIris, terraceAccent, smoothstep(0.55, 1.0, h));
    color = mix(color, lineCol, terraceLine * (0.28 + 0.16 * slope));
    color = mix(color, terraceAccent, terraceMajor * 0.30);

    // Live uScanZ sweeping tomographic ridge line in electric iris-lavender (no blinding white)
    float dz = vMorphWorldPos.z - uScanZ;
    float dzCore = dz / 0.042;
    float scanCore = exp(-(dzCore * dzCore));
    float dzBand = dz / 0.15;
    float scanBand = exp(-(dzBand * dzBand));
    color += royalAmethyst * scanBand * 0.28;
    color += scanLavender * scanCore * 0.72;

    // Subtle UV border definition matching sliced slab footprint
    float uvEdge = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
    float rimLine = 1.0 - smoothstep(0.0, 0.008, uvEdge);
    color += terraceAccent * rimLine * 0.28;

    // Fracture cliff & dual-band stress-crack glow
    if (morphCliffFactor > 0.001 || morphCrackFactor > 0.001) {
      color *= 1.0 - morphCliffFactor * 0.45;
      color += mix(uMorphEdgeColor, uMorphCoreColor, morphCliffFactor * morphCliffFactor) * (morphCliffFactor * 3.1)
        + uMorphEdgeColor * (morphCrackFactor * 1.15);
    }

    gl_FragColor = vec4(color, 1.0);
  }
`;function jh(e){return new Dt({uniforms:{...ws(e),uTime:{value:0},uScanZ:{value:0},uHighlightBoost:{value:0}},vertexShader:Yh,fragmentShader:Xh,transparent:!1,depthWrite:!0,side:en})}const Zh=`
  attribute float aLipFace;
  attribute float aLipDepth;

  varying vec2 vUv;
  varying float vLipFace;
  varying float vLipDepth;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  varying vec3 vMorphWorldPos;

  ${Xn}

  void main() {
    vUv = uv;
    vLipFace = aLipFace;
    vLipDepth = aLipDepth;

    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vMorphWorldPos = worldPos.xyz;

    vNormalWorld = safeNormalize(mat3(modelMatrix) * normal);
    vViewDir = safeNormalize(cameraPosition - worldPos.xyz);

    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,qh=`
  uniform float uTime;
  uniform float uScanZ;
  uniform float uHighlightBoost;
  ${bs}

  varying vec2 vUv;
  varying float vLipFace;
  varying float vLipDepth;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  varying vec3 vMorphWorldPos;

  ${Xn}

  void main() {
    ${Ms}

    vec3 N = safeNormalize(vNormalWorld);
    if (!gl_FrontFacing) N = -N;
    vec3 V = safeNormalize(vViewDir);

    float d = clamp(vLipDepth, 0.0, 1.0);

    // Rich glowing royal-amethyst thickness band (#3A1C96 -> #663EDB -> #9370F5)
    vec3 deepAmethyst = vec3(0.22745, 0.10980, 0.58824);   // #3A1C96
    vec3 royalIris = vec3(0.40000, 0.24314, 0.85882);      // #663EDB
    vec3 luminousTop = vec3(0.57647, 0.43922, 0.96078);    // #9370F5
    vec3 softViolet = vec3(0.76863, 0.70980, 0.99216);     // #C4B5FD

    vec3 baseCol = mix(deepAmethyst, royalIris, smoothstep(0.05, 0.58, d));
    baseCol = mix(baseCol, luminousTop, smoothstep(0.55, 0.96, d));

    // Crisp top & bottom bevel catchlights
    float topBevel = smoothstep(0.82, 0.99, d);
    float botBevel = 1.0 - smoothstep(0.01, 0.16, d);
    baseCol = mix(baseCol, softViolet, topBevel * 0.52);
    baseCol += deepAmethyst * botBevel * 0.28;

    // Gentle vertical voxel tick cadence matching the segmented surface
    float tick = sin(vUv.x * 180.0) * 0.025 + 1.0;

    // Subtle directional lighting & grazing Fresnel
    float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
    float f = 1.0 - ndotv;
    float fresnel = f * f;

    // Brighter brilliance on the +Z front lip
    float faceBoost = vLipFace < 0.5 ? 1.12 : 0.80;
    float breathe = 1.0 + 0.04 * sin(uTime * 1.8) + uHighlightBoost * 0.24;

    vec3 color = baseCol * tick * faceBoost * breathe;
    color += softViolet * fresnel * 0.16 * faceBoost;

    // Live uScanZ pulse traveling along side lips as the laser beam glides past
    float dz = (vMorphWorldPos.z - uScanZ) / 0.075;
    float scanPulse = exp(-(dz * dz));
    color += softViolet * scanPulse * 0.58;

    // Fracture cliff & dual-band stress-crack glow
    if (morphCliffFactor > 0.001 || morphCrackFactor > 0.001) {
      color *= 1.0 - morphCliffFactor * 0.42;
      color += mix(uMorphEdgeColor, uMorphCoreColor, morphCliffFactor * morphCliffFactor) * (morphCliffFactor * 3.0)
        + uMorphEdgeColor * (morphCrackFactor * 1.15);
    }

    gl_FragColor = vec4(color, 1.0);
  }
`;function Qh(e){return new Dt({uniforms:{...ws(e),uTime:{value:0},uScanZ:{value:0},uHighlightBoost:{value:0}},vertexShader:Zh,fragmentShader:qh,transparent:!1,depthWrite:!0,side:en})}const Kh=`
  attribute float aSliceAlpha;
  attribute float aSliceZ;
  attribute float aIsSparse;

  varying vec2 vUv;
  varying float vSliceAlpha;
  varying float vSliceZ;
  varying float vIsSparse;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  varying vec3 vMorphWorldPos;

  ${Xn}

  void main() {
    vUv = uv;
    vSliceAlpha = aSliceAlpha;
    vSliceZ = aSliceZ;
    vIsSparse = aIsSparse;

    vec4 localPos = vec4(position, 1.0);
    vec3 localN = normal;
    #ifdef USE_INSTANCING
      localPos = instanceMatrix * localPos;
      localN = mat3(instanceMatrix) * localN;
    #endif

    vec4 worldPos = modelMatrix * localPos;
    vMorphWorldPos = worldPos.xyz;

    vNormalWorld = safeNormalize(mat3(modelMatrix) * localN);
    vViewDir = safeNormalize(cameraPosition - worldPos.xyz);

    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,Jh=`
  uniform sampler2D uOctMap;
  uniform float uTime;
  uniform float uScanZ;
  uniform float uGlobalOpacity;
  ${bs}

  varying vec2 vUv;
  varying float vSliceAlpha;
  varying float vSliceZ;
  varying float vIsSparse;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  varying vec3 vMorphWorldPos;

  ${Xn}

  void main() {
    float baseAlpha = vSliceAlpha * uGlobalOpacity;
    if (baseAlpha <= 0.003) discard;
    ${Ms}

    bool isSparse = vIsSparse > 0.5;
    vec4 tex = texture2D(uOctMap, vUv);
    float luma = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
    float scanBand = smoothstep(0.03, 0.36, luma);

    // Live laser interrogation flash when abs(vSliceZ - uScanZ) < 0.18
    float scanProx = 1.0 - smoothstep(0.0, 0.18, abs(vSliceZ - uScanZ));
    float scanFlash = scanProx * scanProx;

    vec3 N = safeNormalize(vNormalWorld);
    vec3 V = safeNormalize(vViewDir);
    float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
    float g = 1.0 - ndotv;
    float grazing = g * g;

    vec3 indigo = vec3(0.05490, 0.05882, 0.12157);   // #0E0F1F
    vec3 amethyst = vec3(0.43137, 0.33725, 0.81176); // #6E56CF
    vec3 iris = vec3(0.60784, 0.52941, 0.96078);     // #9B87F5
    vec3 pearl = vec3(0.92549, 0.91765, 0.95686);    // #ECEAF4

    // Crisp architectural cool-mist / iris B-scan bands with subtle sparse anchor highlight
    float anchorBoost = isSparse ? 1.28 : 0.92;
    vec3 mapped = mix(tex.rgb * 1.15, mix(iris, pearl, smoothstep(0.22, 0.86, luma)), 0.36);
    vec3 color = mix(indigo, amethyst * 0.72, grazing * 0.45);
    color = mix(color, mapped * anchorBoost, scanBand);

    // Crisp top/bottom contour hairlines and vertical edges on every slice
    float edgeX = min(vUv.x, 1.0 - vUv.x);
    float edgeY = min(vUv.y, 1.0 - vUv.y);
    float borderX = 1.0 - smoothstep(0.002, 0.008, edgeX);
    float borderY = 1.0 - smoothstep(0.004, 0.015, edgeY);
    float border = max(borderX, borderY * 1.15);
    vec3 borderCol = mix(isSparse ? iris : amethyst, pearl, clamp(scanFlash * 0.95 + (isSparse ? 0.28 : 0.0), 0.0, 1.0));
    color += borderCol * border * (isSparse ? 0.58 : 0.34 + scanFlash * 0.85);

    // Vivid Cool Mist Pearl + Electric Iris flash right on the scanned slice
    float pulse = 0.94 + 0.06 * sin(uTime * 2.2 + vSliceZ * 3.0);
    color += mix(iris, pearl, 0.65) * scanFlash * (scanBand * 0.72 + 0.16) * pulse;
    if (!gl_FrontFacing) color *= 0.76;

    float alpha = clamp(
      0.018 + scanBand * (isSparse ? 0.24 : 0.17) + scanFlash * 0.28 + border * (isSparse ? 0.32 : 0.18 + scanFlash * 0.42),
      0.0,
      0.86
    ) * baseAlpha * (gl_FrontFacing ? 1.0 : 0.85);

    // Morph dissolve fracture cliff & stress-crack glow
    if (morphCliffFactor > 0.001 || morphCrackFactor > 0.001) {
      color += mix(uMorphEdgeColor, uMorphCoreColor, morphCliffFactor * morphCliffFactor) * (morphCliffFactor * 2.8)
        + uMorphEdgeColor * (morphCrackFactor * 1.05);
      alpha = clamp(alpha + (morphCliffFactor * 0.5 + morphCrackFactor * 0.2) * uGlobalOpacity, 0.0, 0.96);
    }

    gl_FragColor = vec4(color, alpha);
  }
`;function em(e,t){return new Dt({uniforms:{...ws(t),uOctMap:{value:e},uTime:{value:0},uScanZ:{value:0},uGlobalOpacity:{value:1}},vertexShader:Kh,fragmentShader:Jh,transparent:!0,depthWrite:!1,side:en})}const tm=`
  varying vec2 vUv;
  varying vec3 vMorphWorldPos;

  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vMorphWorldPos = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,om=`
  uniform float uTime;
  uniform float uOpacity;
  ${bs}

  varying vec2 vUv;
  varying vec3 vMorphWorldPos;

  void main() {
    if (uOpacity <= 0.002) discard;
    ${Ms}

    vec3 iris = vec3(0.60784, 0.52941, 0.96078);       // #9B87F5
    vec3 softViolet = vec3(0.76863, 0.70980, 0.99216); // #C4B5FD
    vec3 pearl = vec3(0.92549, 0.91765, 0.95686);      // #ECEAF4

    // Distance to perimeter conforming to the curved retina cross-section UV
    float edgeX = min(vUv.x, 1.0 - vUv.x);
    float edgeY = min(vUv.y, 1.0 - vUv.y);
    float edgeDist = min(edgeX, edgeY);

    // Razor laser contour + soft optical halo
    float coreX = 1.0 - smoothstep(0.0, 0.0055, edgeX);
    float coreY = 1.0 - smoothstep(0.0, 0.011, edgeY);
    float contourCore = max(coreX, coreY);

    float haloX = 1.0 - smoothstep(0.0, 0.024, edgeX);
    float haloY = 1.0 - smoothstep(0.0, 0.042, edgeY);
    float contourHalo = max(haloX, haloY) * 0.45;

    // Gentle vertical optical scan wave + Vernier ticks along top/bottom laser frame
    float sweep = sin(vUv.x * 16.0 - uTime * 2.1) * 0.5 + 0.5;
    float scanLine = 0.5 + 0.5 * sin(vUv.y * 96.0 + uTime * 3.4);
    float centerBeam = exp(-((vUv.y - 0.52) * (vUv.y - 0.52)) / 0.09);
    float vernierTicks = smoothstep(0.84, 0.96, abs(sin(vUv.x * 48.0))) * (1.0 - smoothstep(0.0, 0.045, edgeY));

    // Soft optical sheet capped at alpha <= 0.16
    float sheetAlpha = min(0.04 + 0.055 * centerBeam + 0.032 * sweep * scanLine + 0.028 * (1.0 - smoothstep(0.0, 0.18, edgeDist)), 0.16);

    vec3 contourColor = mix(softViolet, pearl, clamp(contourCore * 0.88 + coreY * 0.25 + vernierTicks * 0.5, 0.0, 1.0));
    vec3 sheetColor = mix(iris, softViolet, 0.35 + 0.35 * centerBeam);

    float shimmer = 0.90 + 0.10 * sin(uTime * 3.6 + vUv.x * 12.0);
    vec3 color = sheetColor * sheetAlpha + contourColor * (contourCore * 1.15 + vernierTicks * 0.55 + contourHalo * 0.52) * shimmer;
    float alpha = clamp(sheetAlpha + contourCore * 0.92 + vernierTicks * 0.45 + contourHalo * 0.42, 0.0, 1.0);

    // Morph dissolve fracture cliff & stress-crack glow
    if (morphCliffFactor > 0.001 || morphCrackFactor > 0.001) {
      color += mix(uMorphEdgeColor, uMorphCoreColor, morphCliffFactor * morphCliffFactor) * (morphCliffFactor * 2.2)
        + uMorphEdgeColor * (morphCrackFactor * 0.85);
      alpha = clamp(alpha + morphCliffFactor * 0.45, 0.0, 1.0);
    }

    gl_FragColor = vec4(color, alpha * uOpacity);
  }
`;function nm(e){return new Dt({uniforms:{...ws(e),uTime:{value:0},uOpacity:{value:1}},vertexShader:tm,fragmentShader:om,transparent:!0,depthWrite:!1,blending:Eo,side:en})}const sm=`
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
`,rm=`
  uniform float uTime;
  uniform float uScanZ;
  uniform float uOpacity;
  ${bs}

  varying vec2 vUv;
  varying vec3 vLocalPos;
  varying vec3 vMorphWorldPos;

  void main() {
    if (uOpacity <= 0.002) discard;

    // Precompute screen-space derivatives BEFORE any non-uniform discard
    vec2 gridUv = vUv * vec2(12.0, 8.0);
    vec2 gFw = clamp(fwidth(gridUv), vec2(0.0005), vec2(4.0));
    vec2 gridDist = abs(fract(gridUv - 0.5) - 0.5) / gFw;
    float minorGrid = 1.0 - min(gridDist.x, gridDist.y);
    minorGrid = clamp(minorGrid, 0.0, 1.0);

    vec2 majorUv = vUv * vec2(4.0, 2.0);
    vec2 mFw = clamp(fwidth(majorUv), vec2(0.0005), vec2(4.0));
    vec2 majorDist = abs(fract(majorUv - 0.5) - 0.5) / mFw;
    float majorGrid = 1.0 - min(majorDist.x, majorDist.y);
    majorGrid = clamp(majorGrid, 0.0, 1.0);

    ${Ms}

    // Soft elliptical fade around the perimeter of the coordinate slab
    vec2 centered = (vUv - 0.5) * 2.0;
    float edgeFade = 1.0 - smoothstep(0.62, 1.0, max(abs(centered.x), abs(centered.y)));
    float centerAxisX = 1.0 - smoothstep(0.0, 0.012, abs(centered.y));
    float centerAxisZ = 1.0 - smoothstep(0.0, 0.010, abs(centered.x));
    float mainAxis = max(centerAxisX, centerAxisZ);

    // Live sweeping scan beam tracking uScanZ across the coordinate floor
    float dz = abs(vLocalPos.y - (-uScanZ));
    float scanLine = 1.0 - smoothstep(0.0, 0.06, dz);
    float scanGlow = 1.0 - smoothstep(0.0, 0.28, dz);

    vec3 deepIndigo = vec3(0.06, 0.05, 0.14);
    vec3 amethyst = vec3(0.43137, 0.33725, 0.81176); // #6E56CF
    vec3 iris = vec3(0.60784, 0.52941, 0.96078);     // #9B87F5
    vec3 violetGlow = vec3(0.76863, 0.70980, 0.99216); // #C4B5FD

    vec3 color = deepIndigo * 0.25;
    color += amethyst * (minorGrid * 0.32 + majorGrid * 0.55);
    color += iris * mainAxis * 0.62;
    color += mix(iris, violetGlow, scanLine) * (scanLine * 0.95 + scanGlow * 0.24);

    float alpha = clamp(
      minorGrid * 0.18 + majorGrid * 0.32 + mainAxis * 0.36 + scanLine * 0.65 + scanGlow * 0.12,
      0.0,
      0.85
    ) * edgeFade * uOpacity;

    if (morphCliffFactor > 0.001) {
      color += mix(uMorphEdgeColor, uMorphCoreColor, morphCliffFactor * morphCliffFactor) * (morphCliffFactor * 2.2);
      alpha = clamp(alpha + morphCliffFactor * 0.35 * edgeFade, 0.0, 0.92);
    }

    gl_FragColor = vec4(color, alpha);
  }
`;function am(e){return new Dt({uniforms:{...ws(e),uTime:{value:0},uScanZ:{value:0},uOpacity:{value:1}},vertexShader:sm,fragmentShader:rm,transparent:!0,depthWrite:!1,side:en})}const mr=24,fr=16,im=48,lm=1,K0=.08,cm=-1.375+K0,dm=Ot.HALF_DEPTH-K0,mc=Ot.HALF_WIDTH-.015,fc=.004,gr=56,um=1,gc=Ot.HALF_WIDTH-.01,vc=.03,pm=.018,hm=.008,mm=.85,fm=.58,gm=.92,vm=.78,yc=-.775,bc=Ot.HALF_WIDTH+.12,fi=32,ym=[0,5,11,17,23,2,3,6,8,9,12,14,15,18,20,21,1,4,7,10,13,16,19,22],gi=5;function zi(e){return e<=0?0:e>=1?1:e}function Mc(e,t,o){const n=zi((o-e)/(t-e));return n*n*(3-2*n)}function bm(e,t,o,n){const s=new Do(1,1,im,lm),r=s.getAttribute("position"),a=s.getAttribute("uv"),i=r.count,d=new Float32Array(i),l=new Float32Array(i),u=new Float32Array(i),h=new Float32Array(i),p=o?1:0;for(let m=0;m<i;m++){const f=a.getX(m),g=a.getY(m),y=Co.lerp(-mc,mc,f);Fn(y,e,n);const M=n.bottomY+fc,v=Math.max(M+.02,n.topY-fc),b=g>.5?v:M;r.setXYZ(m,y,b,0),d[m]=e,l[m]=t,u[m]=p,h[m]=0}r.needsUpdate=!0,s.setAttribute("aSliceZ",new _e(d,1)),s.setAttribute("aSliceIndex",new _e(l,1)),s.setAttribute("aIsSparse",new _e(u,1));const c=new _e(h,1);return c.setUsage(vo),s.setAttribute("aSliceAlpha",c),s.computeBoundingBox(),s.computeBoundingSphere(),{geometry:s,alphaArray:h,alphaAttr:c}}function Mm(e,t){if(t<=0)return 0;if(e.isSparse){const n=Math.abs(e.normZ-.5)*.14;return Mc(n,n+.24,t)}const o=.2+e.fillRank*.48;return Mc(o,o+.26,t)}function wm(e,t){const o=new vt;o.name="oct_internal_slices_group";const n={bottomY:0,bruchY:0,rpeY:0,ezY:0,onlY:0,topY:0,drusenAmp:0},s=em(e,t),r=[],a=[];for(let Z=0;Z<mr;Z++){const L=ym[Z],E=L/(mr-1),B=Co.lerp(cm,dm,E),U=Z<gi;let V=0;U||(Z<fr?V=(Z-gi)/(fr-gi-1):V=(Z-fr)/(mr-fr-1));const{geometry:q,alphaArray:ee,alphaAttr:fe}=bm(B,E,U,n),te=new re(q,s);te.name=`oct_internal_slice_${L}`,te.position.z=B,te.renderOrder=2,te.frustumCulled=!1,te.visible=!1,te.userData.skipMorphSample=!0,te.userData.skipSurfaceSample=!0,o.add(te),a.push(te),r.push({mesh:te,geometry:q,alphaArray:ee,alphaAttr:fe,isSparse:U,normZ:E,fillRank:V,slotIndex:Z})}const i=new Do(1,1,gr,um),d=i.getAttribute("position");d.setUsage(vo);const l=i.getAttribute("uv"),u=d.count,h=gr+1,p=new Float32Array(h),c=new Int16Array(h).fill(-1),m=new Int16Array(h).fill(-1);for(let Z=0;Z<u;Z++){const L=l.getX(Z),E=l.getY(Z),B=Math.min(gr,Math.max(0,Math.round(L*gr))),U=Co.lerp(-gc,gc,B/gr);p[B]=U,d.setXYZ(Z,U,0,0),E>.5?c[B]=Z:m[B]=Z}const f=nm(t),g=new re(i,f);g.name="oct_curved_laser_sheet",g.renderOrder=5,g.frustumCulled=!1,g.userData.skipMorphSample=!0,g.userData.skipSurfaceSample=!0;function y(Z){const L=d.array;for(let E=0;E<h;E++){const B=p[E];Fn(B,Z,n);const U=n.bottomY-hm,V=Math.max(U+.04,n.topY+pm),q=c[E],ee=m[E];q>=0&&(L[q*3+1]=V),ee>=0&&(L[ee*3+1]=U)}d.needsUpdate=!0,g.position.z=Z}y(0),i.computeBoundingBox(),i.computeBoundingSphere(),o.add(g);const M=new uo;M.setAttribute("position",new ps([-bc,yc,0,bc,yc,0],3));const v=new $r({color:12891645,transparent:!0,opacity:.72,depthWrite:!1}),b=new cl(M,v);b.name="oct_moving_z_cursor",b.renderOrder=5,b.frustumCulled=!1,b.userData.skipMorphSample=!0,b.userData.skipSurfaceSample=!0,o.add(b);const S=new Float32Array((fi+1)*3),w=new uo,T=new _e(S,3);T.setUsage(vo),w.setAttribute("position",T);const A=new $r({color:10192885,transparent:!0,opacity:.56,depthWrite:!1}),P=new cl(w,A);P.name="oct_moving_x_cross_scan",P.renderOrder=5,P.frustumCulled=!1,P.userData.skipMorphSample=!0,P.userData.skipSurfaceSample=!0,o.add(P);function C(Z){const L=T.array;for(let E=0;E<=fi;E++){const B=E/fi,U=Co.lerp(-1.375,Ot.HALF_DEPTH,B);Fn(Z,U,n),L[E*3]=Z,L[E*3+1]=n.topY+.024,L[E*3+2]=U}T.needsUpdate=!0}C(0);let R=-1,k=null,D=0,H=0;const z=new Float32Array(mr).fill(-1),W=s.uniforms,N=f.uniforms,ne=-1.375+vc,$=Ot.HALF_DEPTH-vc;function x(Z,L,E,B,U){const V=zi(Z),q=zi(L),ee=Co.clamp(E,ne,$),fe=Co.lerp(mm,fm,q);if(W.uGlobalOpacity&&(W.uGlobalOpacity.value=fe),W.uTime&&(W.uTime.value=B),W.uScanZ&&(W.uScanZ.value=ee),N.uTime&&(N.uTime.value=B),N.uOpacity&&(N.uOpacity.value=Co.lerp(gm,vm,q)),Math.abs(V-R)>1e-4||U!==k){R=V,k=U;for(let J=0;J<mr;J++){const Y=r[J],ue=!U||Y.slotIndex<fr,Re=ue?Mm(Y,V):0;Y.mesh.visible=ue&&Re>.002,Math.abs(Re-z[J])>1e-4&&(z[J]=Re,Y.alphaArray.fill(Re),Y.alphaAttr.needsUpdate=!0)}}Math.abs(ee-D)>1e-4&&(D=ee,y(ee),b.position.z=ee);const te=Math.sin(B*.31+.9)*(Ot.HALF_WIDTH*.84);Math.abs(te-H)>.002&&(H=te,C(te)),v.opacity=Co.lerp(.75,.56,q)*Math.max(.25,V),A.opacity=Co.lerp(.58,.44,q)*Math.max(.25,V)}function le(){for(let Z=0;Z<r.length;Z++)r[Z].geometry.dispose();s.dispose(),i.dispose(),f.dispose(),M.dispose(),v.dispose(),w.dispose(),A.dispose()}return{group:o,sliceMeshes:a,laserMesh:g,update:x,dispose:le}}const Qn=Wt[1],Kn=Wt[2],wc=.34,Sc=.53,Sm=.372,Tm=.412,xm=.37,Am=.406,Cm=.395,Pm=.435,Em=.52,km=1.24,J0=Ot.HALF_WIDTH+.1,ed=Ot.HALF_DEPTH+.1,Gi=-.78,td=1.12,Tc=.48,Im=8,Cs=160;function Ta(e){const t=Math.sin(e*12.9898+78.233)*43758.5453;return t-Math.floor(t)}function _m(){const o=new qt;o.moveTo(0,0),o.lineTo(.22,0),o.lineTo(.22,-.016),o.lineTo(.016,-.016),o.lineTo(.016,-.22),o.lineTo(0,-.22),o.lineTo(0,-.018),o.closePath();const n=new Pt(o,{depth:.016,bevelEnabled:!0,bevelThickness:.0025,bevelSize:.0025,bevelSegments:2});return n.translate(0,0,-.008),n}function Rm(){const e=J0,t=ed,o=Gi,n=td,s=.065,r=.22,a=[];a.push(-e,o,t,e,o,t),a.push(-e,o,-t,e,o,-t),a.push(-e,o,-t,-e,o,t),a.push(e,o,-t,e,o,t),a.push(-e,o,-t,-e,n,-t),a.push(e,o,t,e,n,t);for(let l=-2;l<=2.001;l+=.4){const u=Math.abs(l)<.01||Math.abs(Math.abs(l)-2)<.01?s*1.45:s;a.push(l,o,t,l,o+u,t),a.push(l,o,t,l,o,t+u*.65),a.push(l,o,-t,l,o+u*.8,-t)}for(let l=-1.2;l<=1.201;l+=.4){const u=Math.abs(l)<.01?s*1.4:s;a.push(-e,o,l,-e,o+u,l),a.push(-e,o,l,-e-u*.65,o,l),a.push(e,o,l,e,o+u,l)}for(let l=o+.3;l<=n+.001;l+=.3)a.push(-e,l,-t,-e+s,l,-t),a.push(-e,l,-t,-e,l,-t+s),a.push(e,l,t,e-s,l,t),a.push(e,l,t,e,l,t-s);const i=[-1,1];for(const l of i)for(const u of i){const h=l*e,p=u*t;a.push(h,n,p,h-l*r,n,p),a.push(h,n,p,h,n,p-u*r),a.push(h,n,p,h,n-r*.85,p)}const d=new uo;return d.setAttribute("position",new ps(a,3)),d.computeBoundingBox(),d.computeBoundingSphere(),d}function Fm(){const e=new ko(.0055,.0055,1,6,1);e.translate(0,.5,0);const t=e.index?e.toNonIndexed():e.clone();e.dispose();const o=new kn(.042,.0085,4,8);o.rotateX(-Math.PI/2),o.translate(0,1,0);const n=o.index?o.toNonIndexed():o.clone();o.dispose();const s=Po([t,n],!1);if(t.dispose(),n.dispose(),!s)throw new Error("OctVolumeAssembly: failed to merge apex stem geometry");return s}const Dm=`
  ${H0}
  ${W0}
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
    pos.x += sin(uTime * 0.30 + phase) * 0.07;
    pos.y += cos(uTime * 0.25 + phase * 1.37) * 0.045;
    pos.z += sin(uTime * 0.22 + phase * 0.81) * 0.07;

    // Gentle radial coalescence on Bridge 1 entry
    vec3 cloudOffset = vec3(
      sin(phase * 3.1) * 1.4,
      cos(phase * 2.3) * 0.95,
      sin(phase * 4.7) * 1.2
    );
    pos += cloudOffset * uDisperse;

    // Subtle outward curl drift on Bridge 2 exit
    vec3 exitDrift = curlNoise(pos * 0.58 + vec3(uTime * 0.20)) * (0.45 + aSeed * 0.35);
    float rLen = length(pos);
    vec3 radialDir = rLen > 0.0001 ? pos / rLen : vec3(0.0, 1.0, 0.0);
    pos += (radialDir * 0.8 + exitDrift) * uExitSpread;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    gl_PointSize = clamp(aScale * (26.0 / max(-mvPosition.z, 1.0)), 1.0, 3.8);
    vAlpha = 0.62 + 0.38 * sin(uTime * 1.35 + phase * 2.1);
  }
`,Lm=`
  uniform sampler2D uParticleMap;
  uniform float uOpacity;

  varying float vColorMix;
  varying float vAlpha;

  void main() {
    vec4 tex = texture2D(uParticleMap, gl_PointCoord);
    float alpha = tex.a * vAlpha * uOpacity * 0.14;

    vec3 iris = vec3(0.60784, 0.52941, 0.96078);       // #9B87F5
    vec3 violetGlow = vec3(0.76863, 0.70980, 0.99216); // #C4B5FD
    vec3 pearl = vec3(0.92549, 0.91765, 0.95686);      // #ECEAF4

    vec3 color = mix(iris, violetGlow, smoothstep(0.0, 0.55, vColorMix));
    color = mix(color, pearl, smoothstep(0.55, 1.0, vColorMix));

    gl_FragColor = vec4(color * tex.rgb, alpha);
  }
`;function Nm(){const e=new Float32Array(Cs*3),t=new Float32Array(Cs),o=new Float32Array(Cs),n=new Float32Array(Cs),s={bottomY:0,bruchY:0,rpeY:0,ezY:0,onlY:0,topY:0,drusenAmp:0},r=Zr.length;for(let i=0;i<Cs;i++){const d=Ta(i*4.13+1.7),l=Ta(i*7.31+2.9),u=Ta(i*11.47+5.3),h=Ta(i*13.89+8.1);let p,c;if(i<Cs*.5&&r>0){const g=Zr[i%r];p=g.x+(d-.5)*.95,c=g.z+(l-.5)*.78}else p=(d-.5)*(Ot.WIDTH*1.12),c=(l-.5)*(Ot.DEPTH*1.18);Fn(p,c,s);const m=s.topY+.14+u*1.05,f=i*3;e[f]=p,e[f+1]=m,e[f+2]=c,t[i]=d*.63+u*.37,o[i]=.75+h*1.35,n[i]=l*.55+h*.45}const a=new uo;return a.setAttribute("position",new _e(e,3)),a.setAttribute("aSeed",new _e(t,1)),a.setAttribute("aScale",new _e(o,1)),a.setAttribute("aColorMix",new _e(n,1)),a.computeBoundingBox(),a.computeBoundingSphere(),a}function Bm(e){const t=new vt;t.name="OctVolumeAssembly",t.visible=!0;const o=new vt;o.name="OctVolumeRoot",t.add(o);const n=Rn({mode:Qn.modeB,span:2.65,noiseScale:.95,edgeWidth:.095,direction:-1}),s=Oh(128,88),r=jh(n),a=new re(s,r);a.name="oct_rpe_top_surface",a.renderOrder=1,a.userData.morphSampleWeight=3.8,o.add(a);const i=zh(128,88),d=Qh(n),l=new re(i,d);l.name="oct_rpe_thickness_skirt",l.renderOrder=1,l.userData.morphSampleWeight=2.4,o.add(l);const u=wm(e.octSlice,n);o.add(u.group);const h=Lh(112,72,28),p=Vh(n),c=new re(h,p);c.name="oct_retina_cutaway_walls",c.renderOrder=3,c.userData.morphSampleWeight=1.8,o.add(c);const m=Fh(112,72),f=Hh(n),g=new re(m,f);g.name="oct_retina_top_ilm",g.renderOrder=4,g.userData.morphSampleWeight=2,o.add(g);const y=new Do(Ot.WIDTH+.36,Ot.DEPTH+.36,1,1),M=am(n),v=new re(y,M);v.name="oct_coordinate_floor_grid",v.rotation.x=-Math.PI/2,v.position.y=Gi,v.renderOrder=0,v.userData.skipMorphSample=!0,v.userData.skipSurfaceSample=!0,o.add(v);const b=_m(),S=new Ne({color:3025480,metalness:.9,roughness:.28,envMapIntensity:1.5});tt(S,n);const w=new Nt(b,S,8);w.name="oct_coord_corner_brackets",w.renderOrder=1,w.userData.morphSampleWeight=1.6;{const U=new vn,V=[-1,1];let q=0;for(const ee of V)for(const fe of V)for(const te of V)U.position.set(ee*J0,fe<0?Gi:td,te*ed),U.scale.set(-ee,-fe,1),U.rotation.set(0,te>0?0:Math.PI,0),U.updateMatrix(),w.setMatrixAt(q++,U.matrix);w.instanceMatrix.needsUpdate=!0}o.add(w);const T=Rm(),A=new $r({color:8811243,opacity:Tc,transparent:!0,depthWrite:!1}),P=new Wi(T,A);P.name="oct_coordinate_axes",P.renderOrder=2,P.userData.skipMorphSample=!0,P.userData.skipSurfaceSample=!0,o.add(P);const C=[...Zr].sort((U,V)=>V.amp-U.amp).slice(0,Im),R=Fm(),k=new En({color:16777215,transparent:!0,opacity:.85,depthWrite:!1}),D=new Nt(R,k,C.length);D.name="oct_drusen_apex_stems",D.renderOrder=2,D.userData.skipMorphSample=!0,D.userData.skipSurfaceSample=!0;const H=new G("#7447DA"),z=new G("#ECEAF4"),W=new G,N={bottomY:0,bruchY:0,rpeY:0,ezY:0,onlY:0,topY:0,drusenAmp:0};{const U=new vn;for(let V=0;V<C.length;V++){const q=C[V];Fn(q.x,q.z,N);const ee=Math.max(.08,N.rpeY+.09-N.bruchY);U.position.set(q.x,N.bruchY,q.z),U.scale.set(1,ee,1),U.rotation.set(0,0,0),U.updateMatrix(),D.setMatrixAt(V,U.matrix),D.setColorAt(V,H)}D.instanceMatrix.needsUpdate=!0,D.instanceColor&&(D.instanceColor.needsUpdate=!0)}o.add(D);const ne=Nm(),$=new Dt({uniforms:{uParticleMap:{value:e.particle},uTime:{value:0},uOpacity:{value:0},uDisperse:{value:0},uExitSpread:{value:0}},vertexShader:Dm,fragmentShader:Lm,transparent:!0,depthWrite:!1,blending:Eo}),x=new t0(ne,$);x.name="oct_vitreous_motes",x.renderOrder=6,x.userData.skipMorphSample=!0,x.userData.skipSurfaceSample=!0,o.add(x);const le=new me,Z=Math.max(Qn.pEnd-Qn.pStart,1e-6),L=Math.max(Kn.pEnd-Kn.pStart,1e-6);function E(U,V,q,ee){const fe=U>=wc&&U<=Sc;if(t.visible=fe,!fe)return;const te=wt((U-Qn.pStart)/Z),J=wt((U-Kn.pStart)/L);let Y;U<Kn.pStart?(Y=1-on(te).assembleB,n.uMorphMode.value=Qn.modeB,n.uMorphDirection.value=-1):(Y=on(J).dissolveA,n.uMorphMode.value=Kn.modeA,n.uMorphDirection.value=1),n.uMorphAmount.value=Y;const ue=Y<.999;ee?(t.scale.setScalar(.48),t.position.set(0,.34,0)):(t.scale.setScalar(.84),t.position.set(.42,.24,0));const Re=kt(Qn.pEnd-.01,Kn.pStart+.01,U),Fe=ys(U),I=ee?.22:.12,qe=ee?Co.lerp(-.18,.18,Re):Co.lerp(-.22,.24,Re);o.rotation.set(I-q.smoothY*.1*Fe,qe+q.smoothX*.16*Fe,0),Y>5e-4&&Y<.9995?(t.updateWorldMatrix(!0,!1),t.getWorldPosition(le),n.uMorphCenter.value.copy(le)):n.uMorphCenter.value.copy(t.position);const Qe=kt(Sm,Tm,U),ht=kt(xm,Am,U),xe=kt(Cm,Pm,U),rt=.85+.45*xe,Oe=Math.sin(V*Em)*km;a.visible=ue,l.visible=ue,u.group.visible=ue;const ut=ue&&ht>.002;if(c.visible=ut,g.visible=ut,v.visible=ue,w.visible=ue,P.visible=ue,D.visible=ue,r.uniforms.uTime.value=V,r.uniforms.uScanZ.value=Oe,r.uniforms.uHighlightBoost.value=rt,d.uniforms.uTime.value=V,d.uniforms.uScanZ.value=Oe,d.uniforms.uHighlightBoost.value=rt,p.uniforms.uTime.value=V,p.uniforms.uScanZ.value=Oe,p.uniforms.uRpeReveal.value=xe,p.uniforms.uOpacity.value=ht,f.uniforms.uTime.value=V,f.uniforms.uScanZ.value=Oe,f.uniforms.uRpeReveal.value=xe,f.uniforms.uOpacity.value=ht,u.update(Qe,xe,Oe,V,ee),v.visible&&(M.uniforms.uTime.value=V,M.uniforms.uScanZ.value=Oe,M.uniforms.uOpacity.value=(1-Y*.85)*.92),P.visible&&(A.opacity=(1-Y)*Tc),D.visible){k.opacity=(1-Y)*(.45+.4*xe);for(let _=0;_<C.length;_++){const oe=Math.abs(C[_].z-Oe),Ue=Math.max(0,1-oe/.28);W.copy(H).lerp(z,Ue*Ue),D.setColorAt(_,W)}D.instanceColor&&(D.instanceColor.needsUpdate=!0)}const Je=(1-Y*.85)*kt(wc,Qn.pStart+.03,U)*(1-kt(Kn.pEnd-.025,Sc,U));x.visible=Je>.003,x.visible&&($.uniforms.uTime.value=V,$.uniforms.uOpacity.value=Je,$.uniforms.uDisperse.value=1-te,$.uniforms.uExitSpread.value=J)}function B(){u.dispose(),s.dispose(),r.dispose(),i.dispose(),d.dispose(),h.dispose(),p.dispose(),m.dispose(),f.dispose(),y.dispose(),M.dispose(),b.dispose(),S.dispose(),T.dispose(),A.dispose(),R.dispose(),k.dispose(),ne.dispose(),$.dispose()}return{group:t,update:E,dispose:B}}const Cn=Math.PI*2,dn=3,vi=36,yi=18,Ps=6,xc=28,Ac=6,Cc=.013,So=1.32,xa=.68,zr=[1.24,1.58,2.2],od=[[.42,0,.28],[-.58,1.05,-.34],[.26,-.85,.68]],Pc=[.58,-.41,.29],Aa=88,Gr=[0,Cn/3,2*Cn/3],Om=.34,Ec=.24,kc=-.14,zm="onlychuds-crystal-fresnel-morph-v1";function Gm(e){const t=e.index?e.toNonIndexed():e.clone();t.getAttribute("normal")||t.computeVertexNormals();const o=t.getAttribute("position");t.getAttribute("uv")||t.setAttribute("uv",new _e(new Float32Array(o.count*2),2));for(const n of Object.keys(t.attributes))n!=="position"&&n!=="normal"&&n!=="uv"&&t.deleteAttribute(n);return e.dispose(),t}function il(e){const t=e.map(n=>Gm(n)),o=Po(t,!1);for(const n of t)n.dispose();if(!o)throw new Error("OnlyChudsCoreAssembly: mergeGeometries returned null");return o}function Um(e){const t=[new me(e,0,0),new me(-e,0,0),new me(0,e,0),new me(0,-e,0),new me(0,0,e),new me(0,0,-e)],o=[[2,0],[2,1],[2,4],[2,5],[3,0],[3,1],[3,4],[3,5],[0,4],[4,1],[1,5],[5,0]],n=new me(0,1,0),s=new me,r=new me,a=new Ks,i=[];for(let l=0;l<o.length;l++){const[u,h]=o[l],p=t[u],c=t[h];s.subVectors(c,p);const m=s.length();s.normalize(),r.addVectors(p,c).multiplyScalar(.5),a.setFromUnitVectors(n,s);const f=new ko(.022,.022,m*.94,6,1,!1);f.applyQuaternion(a),f.translate(r.x,r.y,r.z),i.push(f)}const d=[new F(.002,-.022),new F(.068,-.022),new F(.074,-.008),new F(.056,.022),new F(.036,.038),new F(.002,.038)];for(let l=0;l<t.length;l++){const u=t[l];s.copy(u).normalize(),a.setFromUnitVectors(n,s);const h=new Jo(d,6);h.applyQuaternion(a),h.translate(u.x,u.y,u.z),i.push(h)}return il(i)}function Hm(){const e=new qt;e.moveTo(-.56,.14),e.lineTo(-.34,.19),e.lineTo(-.18,.08),e.lineTo(.18,.08),e.lineTo(.34,.19),e.lineTo(.56,.14),e.lineTo(.5,-.06),e.lineTo(.24,-.18),e.lineTo(0,-.21),e.lineTo(-.24,-.18),e.lineTo(-.5,-.06),e.closePath();const t={depth:.56,bevelEnabled:!0,bevelThickness:.05,bevelSize:.03,bevelSegments:2,curveSegments:1},o=new Pt(e,t);return o.center(),o.rotateX(-Math.PI*.5),o.computeVertexNormals(),o}function Wm(){const e=[],t=new qt;t.moveTo(-.075,-.235),t.lineTo(.075,-.235),t.lineTo(.058,.245),t.lineTo(-.058,.245),t.closePath();const o=new Pt(t,{depth:.66,bevelEnabled:!0,bevelThickness:.015,bevelSize:.012,bevelSegments:1});o.center(),o.rotateX(-Math.PI*.5),o.translate(0,0,.04),e.push(o);for(const n of[-1,1]){const s=new to(.11,.14,.34);s.translate(n*.33,0,.01),e.push(s);const r=new to(.24,.045,.24);r.rotateZ(n*-.18),r.translate(n*.21,.31,.03),e.push(r);const a=new to(.24,.045,.24);a.rotateZ(n*.18),a.translate(n*.21,-.31,.03),e.push(a)}return il(e)}function $m(){const e=new Ua(.135,0).toNonIndexed();return e.scale(.88,1.48,.72),e.translate(0,0,-.095),e.computeVertexNormals(),e}function Vm(){const e=[new F(1.86,-.038),new F(1.885,-.056),new F(2.035,-.056),new F(2.06,-.034),new F(2.06,-.012),new F(2.035,-.008),new F(2.035,.008),new F(2.06,.012),new F(2.06,.034),new F(2.035,.056),new F(1.885,.056),new F(1.86,.038),new F(1.86,-.038)],t=104*Math.PI/180,o=16*Math.PI/180,n=[];for(let s=0;s<3;s++){const r=s*(Cn/3)+o*.5,a=new Jo(e,28,r,t);n.push(a)}return il(n)}function Ym(){const e=new qt;e.moveTo(-.011,-.058),e.lineTo(.011,-.058),e.lineTo(.016,.035),e.lineTo(0,.068),e.lineTo(-.016,.035),e.closePath();const t=new Pt(e,{depth:.044,bevelEnabled:!0,bevelThickness:.006,bevelSize:.004,bevelSegments:1});return t.center(),t.rotateX(-Math.PI*.5),t.computeVertexNormals(),t}function Xm(){const e=[];for(let o=0;o<dn;o++){const n=(o+1)%dn,s=Gr[o],r=Gr[n],a=s+Math.PI/3,i=new me(Math.sin(s)*So,0,Math.cos(s)*So),d=new me(Math.sin(r)*So,0,Math.cos(r)*So),l=o===1?-.34:.34,u=new me(Math.sin(s+.65)*(So*1.12),l*.72,Math.cos(s+.65)*(So*1.12)),h=new me(Math.sin(a+.4)*(So*1.12),l*.72,Math.cos(a+.4)*(So*1.12)),p=new hs([i,u,h,d]),c=new Vn(p,xc,Cc,Ac,!1),m=c.toNonIndexed();c.dispose();const f=m.getAttribute("position").count,g=new Float32Array(f);g.fill(o),m.setAttribute("aArcId",new _e(g,1)),e.push(m)}for(let o=0;o<dn;o++){const n=Gr[o],s=Math.sin(n),r=Math.cos(n),a=new me(s*So,0,r*So),i=new me(s*(So*.76),.14*(o-1),r*(So*.76)),d=new me(s*(xa*1.06),.05*(o-1),r*(xa*1.06)),l=new me(s*xa,0,r*xa),u=new hs([a,i,d,l]),h=new Vn(u,xc,Cc,Ac,!1),p=h.toNonIndexed();h.dispose();const c=p.getAttribute("position").count,m=new Float32Array(c);m.fill(3+o),p.setAttribute("aArcId",new _e(m,1)),e.push(p)}const t=Po(e,!1);for(const o of e)o.dispose();if(!t)throw new Error("OnlyChudsCoreAssembly: signal arcs mergeGeometries failed");return t}function jm(){const e=zr.length*Aa*2,t=new Float32Array(e*3),o=new o0,n=new Ks,s=new me,r=new me;let a=0;for(let d=0;d<zr.length;d++){const l=zr[d],[u,h,p]=od[d];o.set(u,h,p,"YXZ"),n.setFromEuler(o);for(let c=0;c<Aa;c++){const m=c/Aa*Cn,f=(c+1)/Aa*Cn;s.set(Math.cos(m)*l,0,Math.sin(m)*l).applyQuaternion(n),r.set(Math.cos(f)*l,0,Math.sin(f)*l).applyQuaternion(n),t[a++]=s.x,t[a++]=s.y,t[a++]=s.z,t[a++]=r.x,t[a++]=r.y,t[a++]=r.z}}const i=new uo;return i.setAttribute("position",new _e(t,3)),i}function Zm(e,t,o){e.customProgramCacheKey=()=>zm,e.onBeforeCompile=n=>{n.uniforms.uMorphAmount=t.uMorphAmount,n.uniforms.uMorphMode=t.uMorphMode,n.uniforms.uMorphCenter=t.uMorphCenter,n.uniforms.uMorphSpan=t.uMorphSpan,n.uniforms.uMorphNoiseScale=t.uMorphNoiseScale,n.uniforms.uMorphEdgeWidth=t.uMorphEdgeWidth,n.uniforms.uMorphEdgeColor=t.uMorphEdgeColor,n.uniforms.uMorphCoreColor=t.uMorphCoreColor,n.uniforms.uMorphPeelAmp=t.uMorphPeelAmp,n.uniforms.uMorphSwirlAmp=t.uMorphSwirlAmp,n.uniforms.uMorphPeelBand=t.uMorphPeelBand,n.uniforms.uMorphDirection=t.uMorphDirection,n.uniforms.uCrystalPulse=o;const s=`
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
${qr}
`;n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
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
`)},e.needsUpdate=!0}function qm(e){const t=[],o=[],n=de=>(t.push(de),de),s=de=>(o.push(de),de),r=Wt[3],a=Wt[4],i=Rn({mode:r.modeB,span:2.6,noiseScale:.95,edgeWidth:.095,edgeColor:"#9B87F5",coreColor:"#ECEAF4",peelAmp:.13,swirlAmp:.085,peelBand:.18,direction:-1}),d=Rn({mode:r.modeB,span:2.6,noiseScale:.95,edgeWidth:.095,edgeColor:"#9B87F5",coreColor:"#ECEAF4",peelAmp:.06,swirlAmp:.04,peelBand:.14,direction:-1}),l={value:0},u=new vt;u.name="OnlyChudsCoreAssembly",u.visible=!0;const h=new vt;h.name="OnlyChudsPivot",u.add(h);const p=new vt;p.name="OnlyChudsTriad",h.add(p);const c=new vt;c.name="OnlyChudsEquatorialRing",c.rotation.set(Ec,0,kc),h.add(c);const m=n(new Ua(.7,0).toNonIndexed());m.computeVertexNormals();const f=s(new yn({color:3812218,emissive:new G("#5B43C4"),emissiveIntensity:.26,roughness:.09,metalness:.14,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:2,opacity:.78,transparent:!0,depthWrite:!1,side:kd}));Zm(f,i,l);const g=new re(m,f);g.name="ConsensusCrystalOctahedron",g.renderOrder=2,g.userData.morphSampleWeight=1.6,h.add(g);const y=n(Um(.745)),M=s(tt(new Ne({color:2104885,metalness:.92,roughness:.28,normalMap:e.brushedNormal,normalScale:new F(.18,.18),roughnessMap:e.brushedRoughness,envMapIntensity:1.75}),i)),v=new re(y,M);v.name="MachinedExoCage",v.userData.morphSampleWeight=2,h.add(v);const b=n(new Id(.24,0).toNonIndexed());b.computeVertexNormals();const S=s(tt(new Ne({color:new G("#C4B5FD"),emissive:new G("#9B87F5"),emissiveIntensity:.85,metalness:.28,roughness:.16}),i)),w=new re(b,S);w.name="DecisionSeedCore",w.renderOrder=1,h.add(w);const T=n(Hm()),A=s(tt(new Ne({color:1776176,metalness:.9,roughness:.28,normalMap:e.brushedNormal,normalScale:new F(.16,.16),roughnessMap:e.brushedRoughness,envMapIntensity:1.75}),i)),P=new Nt(T,A,dn);P.name="TriadPodCowlings",P.userData.morphSampleWeight=2.2,p.add(P);const C=n(Wm()),R=s(tt(new Ne({color:11841743,metalness:.94,roughness:.2,normalMap:e.brushedNormal,normalScale:new F(.12,.12),envMapIntensity:1.9}),i)),k=new Nt(C,R,dn);k.name="TriadPodClasps",k.userData.morphSampleWeight=1.8,p.add(k);const D=n($m()),H=s(tt(new Ne({color:16777215,emissive:new G("#6E56CF"),emissiveIntensity:.85,metalness:.2,roughness:.15}),i)),z=new Nt(D,H,dn);z.name="TriadPodOpticalCores";const W=n(Xm()),N={uTime:{value:0},uPodRadius:{value:1.46},uRefRadius:{value:So},uNodeWeights:{value:new me(.45,.45,.45)},uConsensusLock:{value:0},uMorphAmount:i.uMorphAmount,uMorphMode:i.uMorphMode,uMorphCenter:i.uMorphCenter,uMorphSpan:i.uMorphSpan,uMorphNoiseScale:i.uMorphNoiseScale,uMorphEdgeColor:i.uMorphEdgeColor,uMorphCoreColor:i.uMorphCoreColor},ne=s(new Dt({uniforms:N,transparent:!0,depthWrite:!1,blending:Eo,vertexShader:`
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

${qr}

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
`})),$=new re(W,ne);$.name="ConsensusSignalArcs",$.renderOrder=3,$.userData.skipMorphSample=!0,$.userData.skipSurfaceSample=!0,p.add($);const x=n(Vm()),le=s(tt(new Ne({color:1973556,metalness:.92,roughness:.28,normalMap:e.brushedNormal,normalScale:new F(.16,.16),roughnessMap:e.brushedRoughness,envMapIntensity:1.75}),i)),Z=new re(x,le);Z.name="SplitEquatorialRing",Z.userData.morphSampleWeight=1.8,c.add(Z);const L=n(Ym()),E=s(tt(new Ne({color:16777215,metalness:.9,roughness:.24,emissive:new G("#6E56CF"),emissiveIntensity:.32}),d)),B=new Nt(L,E,vi);B.name="EquatorialVernierTicks",c.add(B);const U=n(new Ua(.055,0).toNonIndexed());U.scale(.65,1.85,.65),U.rotateX(Math.PI*.5),U.computeVertexNormals();const V=s(tt(new yn({color:16777215,metalness:.86,roughness:.18,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.9,emissive:new G("#6E56CF"),emissiveIntensity:.24}),i)),q=new Nt(U,V,yi);q.name="AgentMicroSatellites",h.add(q);const ee=n(jm()),fe=s(new $r({color:new G("#6E56CF"),opacity:.16,transparent:!0,depthWrite:!1})),te=new Wi(ee,fe);te.name="KeplerianOrbitHairlines",te.userData.skipMorphSample=!0,te.userData.skipSurfaceSample=!0,h.add(te),p.add(z);const J=new In,Y=new me,ue=new me,Re=new Ks,Fe=new me(1,1,1),I=new G,qe=new o0,Qe=new In,ht=new me,xe=new me(0,1,0),rt=od.map(([de,ge,Pe])=>(qe.set(de,ge,Pe,"YXZ"),new Ks().setFromEuler(qe))),Oe=new G("#3B3166"),ut=new G("#9B87F5"),Je=new G("#C4B5FD"),_=new G("#ECEAF4"),oe=new G("#4B4670"),Ue=new G("#8A79D6"),Ye=new G("#C4B5FD"),Me=new G("#342F5C"),ce=new G("#9B87F5"),ze=new G("#ECEAF4"),Q=new Float32Array([.35,.35,.35]),Ce=new Float32Array([.35,.35,.35]);let De=-1;for(let de=0;de<dn;de++){const ge=Gr[de];Y.set(Math.sin(ge)*So,0,Math.cos(ge)*So),ue.set(0,0,0),Qe.lookAt(Y,ue,xe),Re.setFromRotationMatrix(Qe),Fe.set(1,1,1),J.compose(Y,Re,Fe),P.setMatrixAt(de,J),k.setMatrixAt(de,J),z.setMatrixAt(de,J),I.copy(ut),z.setColorAt(de,I)}P.instanceMatrix.needsUpdate=!0,k.instanceMatrix.needsUpdate=!0,z.instanceMatrix.needsUpdate=!0,z.instanceColor&&(z.instanceColor.needsUpdate=!0);for(let de=0;de<vi;de++){const ge=de/vi*Cn,Pe=de===0||de===12||de===24,We=de%3===0,ve=Pe?1.805:1.828;Y.set(Math.sin(ge)*ve,0,Math.cos(ge)*ve),ue.set(0,0,0),Qe.lookAt(Y,ue,xe),Re.setFromRotationMatrix(Qe);const je=Pe?1.48:We?1.15:.78,nt=Pe?1.32:We?1:.82;Fe.set(nt,Pe?1.25:.92,je),J.compose(Y,Re,Fe),B.setMatrixAt(de,J),B.setColorAt(de,Pe?Ye:We?Ue:oe)}B.instanceMatrix.needsUpdate=!0,B.instanceColor&&(B.instanceColor.needsUpdate=!0);for(let de=0;de<yi;de++){const ge=Math.floor(de/Ps),Pe=de%Ps,We=zr[ge],ve=Pe/Ps*Cn,je=rt[ge];Y.set(Math.cos(ve)*We,0,Math.sin(ve)*We).applyQuaternion(je);const nt=Pc[ge]>=0?1:-1;ht.set(-Math.sin(ve)*nt,0,Math.cos(ve)*nt).applyQuaternion(je).normalize(),ue.copy(Y).add(ht),Qe.lookAt(ue,Y,xe),Re.setFromRotationMatrix(Qe);const st=Pe%3===0?1.16:.88;Fe.set(st,st,st),J.compose(Y,Re,Fe),q.setMatrixAt(de,J);const Ae=Pe===0?ze:Pe%2===0?ce:Me;q.setColorAt(de,Ae)}q.instanceMatrix.needsUpdate=!0,q.instanceColor&&(q.instanceColor.needsUpdate=!0),u.scale.setScalar(.88),u.position.set(.48,.08,0);function Ge(de,ge,Pe,We,ve,je){i.uMorphAmount.value=de,i.uMorphMode.value=ge,i.uMorphDirection.value=Pe,i.uMorphCenter.value.set(We,ve,je),d.uMorphAmount.value=de,d.uMorphMode.value=ge,d.uMorphDirection.value=Pe,d.uMorphCenter.value.set(We,ve,je)}function et(de){De=de>=0&&de<dn?de:-1}function gt(de,ge,Pe,We){const ve=wt(de),je=ve>=.59&&ve<=.79;if(u.visible=je,!je)return;We?(u.scale.setScalar(.56),u.position.set(0,.62,0)):(u.scale.setScalar(.88),u.position.set(.48,.08,0));let nt=0,st=r.modeB,Ae=-1;if(ve<=r.pEnd){const ie=wt((ve-r.pStart)/Math.max(r.pEnd-r.pStart,1e-6));nt=1-on(ie).assembleB,st=r.modeB,Ae=-1}else if(ve>=a.pStart){const ie=wt((ve-a.pStart)/Math.max(a.pEnd-a.pStart,1e-6));nt=on(ie).dissolveA,st=a.modeA,Ae=1}Ge(nt,st,Ae,u.position.x,u.position.y,u.position.z);const ye=ys(ve),He=Pe.active?Pe.smoothX:0,X=Pe.active?Pe.smoothY:0;h.rotation.y=He*.24*ye,h.rotation.x=.14-X*.16*ye;const se=_o(r.pStart,r.pEnd,ve),ae=_o(.648,.718,ve),we=_o(a.pStart,a.pEnd,ve);let $e=2.18+(1.46-2.18)*se;$e+=(1.12-1.46)*ae,$e+=(1.72-1.12)*we;const ke=kt(.706,.728,ve)*(1-kt(.742,.77,ve));if(De>=0)for(let ie=0;ie<dn;ie++)Ce[ie]=ie===De?1:.14;else{const ie=kt(.636,.648,ve)*(1-kt(.664,.674,ve)),mt=kt(.662,.672,ve)*(1-kt(.688,.698,ve)),Ze=kt(.686,.696,ve)*(1-kt(.712,.722,ve)),pt=kt(.706,.726,ve);Ce[0]=Math.max(.24,Math.max(ie,pt)),Ce[1]=Math.max(.24,Math.max(mt,pt)),Ce[2]=Math.max(.24,Math.max(Ze,pt))}for(let ie=0;ie<dn;ie++)Q[ie]+=(Ce[ie]-Q[ie])*.14;const Xe=De>=0?.25:0;l.value=wt(ke+Xe),g.rotation.y=ge*.22+ve*2.1,g.rotation.z=Math.sin(ge*.45)*.06,v.rotation.y=g.rotation.y,v.rotation.z=g.rotation.z,w.rotation.y=-ge*.72-ve*3.8,w.rotation.x=ge*.48;const yt=1+ke*.14+Math.sin(ge*2.8)*.03;w.scale.setScalar(yt),S.emissiveIntensity=.85+ke*.6+Math.sin(ge*3.2)*.04;const dt=(1-se)*-1.45,Le=we*.85;p.rotation.y=Om+dt+(ve-.65)*2.4+Le+ge*.12,p.rotation.x=Math.sin(ge*.38)*.05;for(let ie=0;ie<dn;ie++){const mt=Gr[ie],Ze=Math.sin(ge*1.15+ie*(Cn/3))*.055*(1-ke*.45);Y.set(Math.sin(mt)*$e,Ze,Math.cos(mt)*$e),ue.set(0,Ze*.25,0),Qe.lookAt(Y,ue,xe),Re.setFromRotationMatrix(Qe);const pt=Q[ie],j=.96+pt*.06;if(Fe.set(j,j,j),J.compose(Y,Re,Fe),P.setMatrixAt(ie,J),k.setMatrixAt(ie,J),z.setMatrixAt(ie,J),pt>.65){const Se=(pt-.65)/.35;I.copy(Je).lerp(_,Se*.55)}else I.copy(Oe).lerp(ut,wt(pt/.65));z.setColorAt(ie,I)}P.instanceMatrix.needsUpdate=!0,k.instanceMatrix.needsUpdate=!0,z.instanceMatrix.needsUpdate=!0,z.instanceColor&&(z.instanceColor.needsUpdate=!0),H.emissiveIntensity=.85+ke*.32+Xe*.45,N.uTime.value=ge,N.uPodRadius.value=$e,N.uNodeWeights.value.set(Q[0],Q[1],Q[2]),N.uConsensusLock.value=ke,c.rotation.x=Ec+Math.sin(ge*.31)*.03,c.rotation.z=kc+Math.cos(ge*.27)*.02,c.rotation.y=-ge*.16-ve*1.4;for(let ie=0;ie<yi;ie++){const mt=Math.floor(ie/Ps),Ze=ie%Ps,pt=zr[mt],j=Pc[mt],Se=j>=0?1:-1,Ve=Ze/Ps*Cn+ge*j+ve*(2.6*Se),Ke=rt[mt];Y.set(Math.cos(Ve)*pt,0,Math.sin(Ve)*pt).applyQuaternion(Ke),ht.set(-Math.sin(Ve)*Se,0,Math.cos(Ve)*Se).applyQuaternion(Ke).normalize(),ue.copy(Y).add(ht),Qe.lookAt(ue,Y,xe),Re.setFromRotationMatrix(Qe);const St=(Ze%3===0?1.16:.88)*(1+ke*.1);Fe.set(St,St,St),J.compose(Y,Re,Fe),q.setMatrixAt(ie,J)}q.instanceMatrix.needsUpdate=!0,fe.opacity=.16*(1-kt(0,.85,nt))}function he(){for(const de of t)de.dispose();for(const de of o)de.dispose()}return{group:u,setHoveredNode:et,update:gt,dispose:he}}const Jn=Wt[2],Es=Wt[3],vr=.478,Ic=.52,_c=.512,Qm=.598,Km=.465,Jm=.655,qs=64,Rc=16,Fc=8,nd=96,Er=32,Dc=new G(2630466),ef=new G(10192885),tf=new G(14538494),ks=new G;function Gt(e,t,o){return e+(t-e)*o}function Oo(e,t=.36){const o=new qt,n=e*(1-t),s=e;return o.moveTo(-n,-s),o.lineTo(n,-s),o.lineTo(s,-n),o.lineTo(s,n),o.lineTo(n,s),o.lineTo(-n,s),o.lineTo(-s,n),o.lineTo(-s,-n),o.closePath(),o}function an(e,t,o,n,s){const r=new Wr,a=Math.min(s,o*.45,n*.45);return r.moveTo(e-o+a,t-n),r.lineTo(e+o-a,t-n),r.lineTo(e+o,t-n+a),r.lineTo(e+o,t+n-a),r.lineTo(e+o-a,t+n),r.lineTo(e-o+a,t+n),r.lineTo(e-o,t+n-a),r.lineTo(e-o,t-n+a),r.closePath(),r}function nr(e,t){return $n(e,t,1.26,.34)?.302:$n(e,t,2.26,.38)?.21:.095}function $n(e,t,o,n=.36){const s=Math.abs(e),r=Math.abs(t);if(s>o||r>o)return!1;const a=o*(2-n);return s+r<=a}function of(){const e=new qt;e.moveTo(-.028,.03),e.lineTo(.002,.03),e.lineTo(.016,.018),e.lineTo(.03,.002),e.lineTo(.088,0),e.lineTo(.09,.012),e.lineTo(.042,.013),e.lineTo(.026,.03),e.lineTo(.01,.044),e.lineTo(-.028,.044),e.closePath();const t=new Pt(e,{depth:.022,bevelEnabled:!0,bevelThickness:.002,bevelSize:.002,bevelSegments:1,curveSegments:1});return t.translate(0,0,-.011),t}function nf(){const e=[],o=[{axisX:1,axisZ:0,normalX:0,normalZ:1,dist:2.34,rotY:-Math.PI*.5},{axisX:1,axisZ:0,normalX:0,normalZ:-1,dist:2.34,rotY:Math.PI*.5},{axisX:0,axisZ:1,normalX:1,normalZ:0,dist:2.34,rotY:0},{axisX:0,axisZ:1,normalX:-1,normalZ:0,dist:2.34,rotY:Math.PI}];for(let s=0;s<o.length;s++){const r=o[s];for(let a=0;a<12;a++){const d=(a/11*2-1)*.48;e.push({x:r.normalX*r.dist+r.axisX*d,y:.095,z:r.normalZ*r.dist+r.axisZ*d,rotationY:r.rotY,scale:1,phase:(s*12+a)/48})}}const n=[{axisX:1,axisZ:0,normalX:0,normalZ:1,dist:1.24,rotY:-Math.PI*.5},{axisX:1,axisZ:0,normalX:0,normalZ:-1,dist:1.24,rotY:Math.PI*.5},{axisX:0,axisZ:1,normalX:1,normalZ:0,dist:1.24,rotY:0},{axisX:0,axisZ:1,normalX:-1,normalZ:0,dist:1.24,rotY:Math.PI}];for(let s=0;s<n.length;s++){const r=n[s];for(let a=0;a<12;a++){const d=(a/11*2-1)*.68;e.push({x:r.normalX*r.dist+r.axisX*d,y:.21,z:r.normalZ*r.dist+r.axisZ*d,rotationY:r.rotY,scale:.78,phase:(s*12+a)/48})}}return e.slice(0,nd)}function sf(e,t){const o=[],n=[0,Math.PI*.25,Math.PI*.5,Math.PI*.75,Math.PI,Math.PI*1.25,Math.PI*1.5,Math.PI*1.75];for(let l=0;l<n.length;l++){const u=n[l],h=[1.38,1.85,2.38,2.82];for(let p=0;p<h.length;p++){const c=h[p],m=((l*7+p*13)%5-2)*.04;o.push({x:Math.cos(u+m)*c,z:Math.sin(u+m)*c})}}const s=[[1,1],[-1,1],[-1,-1],[1,-1]];for(const[l,u]of s)o.push({x:l*1.48,z:u*1.12}),o.push({x:l*1.12,z:u*1.48}),o.push({x:l*1.92,z:u*1.62}),o.push({x:l*1.62,z:u*1.92}),o.push({x:l*2.25,z:u*.68}),o.push({x:l*.68,z:u*2.25});function r(l,u,h,p,c){const m={cx:l,cz:u,half:h,depth:p,points:c,children:null},f=Math.hypot(l,u);if(p<t&&(c.length>1||p<2&&f<2.6)&&$n(l,u,e*1.08,.34)){const y=h*.5,M=[[-y,-y],[y,-y],[-y,y],[y,y]];m.children=M.map(([v,b])=>{const S=l+v,w=u+b,T=c.filter(A=>A.x>=S-y&&A.x<S+y&&A.z>=w-y&&A.z<w+y);return r(S,w,y,p+1,T)})}return m}const a=r(0,0,e,0,o),i=[];function d(l){if(!l.children){i.push(l);return}for(const u of l.children)d(u)}return d(a),{root:a,leaves:i}}function rf(e){const t=[];function o(r,a,i,d){if(!$n(r,a,3.05,.36)||!$n(i,d,3.05,.36))return;const l=(r+i)*.5,u=(a+d)*.5;if(Math.abs(l)<.88&&Math.abs(u)<.88)return;const h=nr(r,a)+.016,p=nr(i,d)+.016;t.push(r,h,a,i,p,d)}function n(r){if(r.children){const a=r.half;o(r.cx-a,r.cz,r.cx+a,r.cz),o(r.cx,r.cz-a,r.cx,r.cz+a);for(const i of r.children)n(i)}else if($n(r.cx,r.cz,2.95,.36)){const a=r.half;o(r.cx-a,r.cz-a,r.cx+a,r.cz-a),o(r.cx+a,r.cz-a,r.cx+a,r.cz+a)}}n(e);const s=new uo;return s.setAttribute("position",new ps(t,3)),s}function af(e){const t=[],o=new Set,n=(s,r,a)=>{if(Math.abs(s)<1.08&&Math.abs(r)<1.08||!$n(s,r,2.86,.36))return;const i=`${Math.round(s*10)}_${Math.round(r*10)}`;if(o.has(i))return;o.add(i);const l=Math.hypot(s,r)<2.05&&a>.5,h=(Math.atan2(r,s)+Math.PI)/(Math.PI*2),p=Math.round(h*8)*(Math.PI*.25);t.push({x:s,z:r,baseY:nr(s,r)-.001,scale:l?1.08:.94,rotationY:p,phase:h,isComputePillar:l})};for(const s of e)s.points.length>0&&n(s.cx,s.cz,1);for(const s of e)n(s.cx,s.cz,.6);for(let s=0;s<3&&t.length<qs;s++){const r=1.45+s*.58,a=24;for(let i=0;i<a&&t.length<qs;i++){const d=i/a*Math.PI*2+s*.13;n(Math.cos(d)*r,Math.sin(d)*r,s===0?.8:.4)}}return t.sort((s,r)=>{const a=Math.hypot(s.x,s.z),i=Math.hypot(r.x,r.z);return Math.abs(a-i)>.02?a-i:Math.atan2(s.z,s.x)-Math.atan2(r.z,r.x)}),t.slice(0,qs)}function lf(e){const t=[],o=new Set,n=(s,r,a)=>{if(Math.abs(s)<1.18&&Math.abs(r)<1.18||!$n(s,r,2.88,.36)||Math.abs(Math.abs(s)-1.22)<.28&&Math.abs(Math.abs(r)-1.22)<.28)return;const i=`${Math.round(s*6)}_${Math.round(r*6)}`;if(o.has(i))return;o.add(i);const d=Math.hypot(s,r),l=Math.atan2(r,s)+Math.PI;t.push({x:s,y:nr(s,r)+.001,z:r,scale:a,phase:l/(Math.PI*2),radialNorm:wt((d-1.25)/1.7)})};for(const s of e){if(t.length>=Er)break;const r=s.cx+s.half*.52,a=s.cz-s.half*.52;n(r,a,s.depth>=3?.92:1.08)}for(let s=0;s<2&&t.length<Er;s++){const r=s===0?1.72:2.52,a=16;for(let i=0;i<a&&t.length<Er;i++){const d=i/a*Math.PI*2+s*.2+Math.PI/16;n(Math.cos(d)*r,Math.sin(d)*r,s===0?1:.88)}}return t.sort((s,r)=>s.phase-r.phase),t.slice(0,Er)}function cf(){const e=[],o=[-.26,-.1,.1,.26],n=[0,Math.PI*.5,Math.PI,Math.PI*1.5];for(let s=0;s<4;s++){const r=n[s],a=Math.cos(r),i=Math.sin(r),d=(l,u,h)=>{const p=Math.hypot(l,h);let c=l,m=h;if(p>2.72){const f=2.72/p;c*=f,m*=f}return new me(c*a-m*i,u,c*i+m*a)};for(let l=0;l<o.length;l++){const u=o[l],h=u>=0?1:-1,p=Math.abs(u)>.18,c=p?.88:.62,m=p?2.42:2.44,f=[d(u*.85,.315,.72),d(u*.92,.315,1.06),d(u+h*.12,.232,1.32),d(u+h*c*.58,.222,1.62),d(u+h*c*(p?1:.92),.222,1.96),d(u+h*c*1.04,.12,2.24),d(u+h*c*1.08,.112,m)];e.push(new hs(f,!1,"centripetal",.2))}}return e}function df(){const e=[],t=[[1,1],[-1,1],[-1,-1],[1,-1]],o=[-.075,.075];for(const[n,s]of t){const r=Math.SQRT1_2,a=-s*r,i=n*r;for(const d of o){const l=a*d,u=i*d,h=[new me(n*.93+l,.34,s*.93+u),new me(n*1.06+l,.405,s*1.06+u),new me(n*1.22+l,.44,s*1.22+u),new me(n*1.38+l,.405,s*1.38+u),new me(n*1.54+l,.34,s*1.54+u)];e.push(new hs(h,!1,"centripetal",.35))}}return e}const uf=`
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
    vec3 rawNv = normalMatrix * normal;
    float nvLen = length(rawNv);
    vNormalView = nvLen > 0.0001 ? rawNv / nvLen : vec3(0.0, 1.0, 0.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`,pf=`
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

  ${qr}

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
`;function hf(e){const t=new vt;t.name="SiliconCircuitAssembly",t.visible=!0;const o=[],n=[],s=j=>(o.push(j),j),r=j=>(n.push(j),j),a=new vt,i=new vt,d=new vt,l=new vt,u=new vt;u.userData.skipMorphSample=!0,u.userData.skipSurfaceSample=!0;const h=new vt;t.add(a,i,d,l,u,h);const p=Rn({mode:Jn.modeB,span:2.6,noiseScale:.95,edgeWidth:.095,direction:-1}),c=Oo(3.15,.36);c.holes.push(an(0,2.48,.62,.16,.06),an(0,-2.48,.62,.16,.06),an(2.48,0,.16,.62,.06),an(-2.48,0,.16,.62,.06));const m=s(new Pt(c,{depth:.12,bevelEnabled:!0,bevelThickness:.035,bevelSize:.035,bevelSegments:2,curveSegments:1}));m.rotateX(-Math.PI/2);const f=r(new Ne({color:1381670,metalness:.88,roughness:.38,bumpMap:e.circuitBump,bumpScale:.012,emissive:new G(1315112),emissiveIntensity:.25})),g=new re(m,f);g.position.y=-.06,a.add(g);const y=Oo(3.26,.36),M=s(new Pt(y,{depth:.06,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:2}));M.rotateX(-Math.PI/2);const v=r(new Ne({color:460557,metalness:.9,roughness:.36,normalMap:e.brushedNormal,normalScale:new F(.35,.35)})),b=new re(M,v);b.position.y=-.16,a.add(b);const S=Oo(2.24,.38);S.holes.push(an(1.22,1.22,.22,.22,.06),an(-1.22,1.22,.22,.22,.06),an(-1.22,-1.22,.22,.22,.06),an(1.22,-1.22,.22,.22,.06));const w=s(new Pt(S,{depth:.09,bevelEnabled:!0,bevelThickness:.025,bevelSize:.025,bevelSegments:2}));w.rotateX(-Math.PI/2);const T=new re(w,f);T.position.y=.095,i.add(T);const A=Oo(2.18,.38);A.holes.push(Oo(2.11,.38));const P=s(new Pt(A,{depth:.02,bevelEnabled:!1}));P.rotateX(-Math.PI/2);const C=r(new Ne({color:7231183,metalness:.72,roughness:.42,emissive:new G(7231183),emissiveIntensity:.38,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),R=new re(P,C);R.position.y=.205,i.add(R);const k=Oo(1.24,.34),D=s(new Pt(k,{depth:.11,bevelEnabled:!0,bevelThickness:.022,bevelSize:.022,bevelSegments:2}));D.rotateX(-Math.PI/2);const H=r(new Ne({color:1118758,metalness:.88,roughness:.42,normalMap:e.brushedNormal,normalScale:new F(.22,.22),bumpMap:e.circuitBump,bumpScale:.01,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})),z=new re(D,H);z.position.y=.17,z.userData.morphSampleWeight=1.8,d.add(z);const W=new qt(an(0,0,.27,.27,.06).getPoints()),N=s(new Pt(W,{depth:.085,bevelEnabled:!0,bevelThickness:.014,bevelSize:.014,bevelSegments:2}));N.rotateX(-Math.PI/2);const ne=new qt(an(0,0,.235,.235,.05).getPoints());ne.holes.push(an(0,0,.175,.175,.036));const $=s(new Pt(ne,{depth:.012,bevelEnabled:!0,bevelThickness:.005,bevelSize:.005,bevelSegments:1}));$.rotateX(-Math.PI/2);const x=r(new Ne({color:1907764,metalness:.78,roughness:.22,envMapIntensity:1.65,bumpMap:e.circuitBump,bumpScale:.014,emissive:new G(5390504),emissiveIntensity:.22})),le=r(new Ne({color:10920642,metalness:.92,roughness:.22,normalMap:e.brushedNormal,normalScale:new F(.3,.3),emissive:new G(7231183),emissiveIntensity:.18})),Z=[[-.36,-.36],[.36,-.36],[-.36,.36],[.36,.36]];for(const[j,Se]of Z){const Ve=new re(N,x);Ve.position.set(j,.295,Se),Ve.userData.morphSampleWeight=1.8;const Ke=new re($,le);Ke.position.set(j,.396,Se),Ke.userData.morphSampleWeight=1.8,d.add(Ve,Ke)}const L=Oo(.24,.35),E=s(new Pt(L,{depth:.1,bevelEnabled:!0,bevelThickness:.014,bevelSize:.014,bevelSegments:2}));E.rotateX(-Math.PI/2);const B=Oo(.205,.35);B.holes.push(Oo(.135,.35));const U=s(new Pt(B,{depth:.012,bevelEnabled:!0,bevelThickness:.005,bevelSize:.005,bevelSegments:1}));U.rotateX(-Math.PI/2);const V=r(new Ne({color:2368066,metalness:.82,roughness:.24,bumpMap:e.circuitBump,bumpScale:.016,emissive:new G(8219360),emissiveIntensity:.34})),q=new re(E,V);q.position.y=.295,q.userData.morphSampleWeight=1.8;const ee=new re(U,le);ee.position.y=.411,ee.userData.morphSampleWeight=1.8,d.add(q,ee);const fe=Oo(.935,.35),te=s(new Pt(fe,{depth:.056,bevelEnabled:!0,bevelThickness:.024,bevelSize:.024,bevelSegments:3}));te.rotateX(-Math.PI/2);const J=r(new yn({color:1446699,metalness:.08,roughness:.07,reflectivity:.94,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.65,transparent:!0,opacity:1,depthWrite:!1})),Y=new re(te,J);Y.position.y=.455,Y.renderOrder=2,l.add(Y);const ue=Oo(1.03,.35);ue.holes.push(Oo(.965,.35));const Re=s(new Pt(ue,{depth:.055,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:1}));Re.rotateX(-Math.PI/2);const Fe=r(new Ne({color:3880284,metalness:.86,roughness:.42,emissive:new G(7231183),emissiveIntensity:.16,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),I=new re(Re,Fe);I.position.y=.45,l.add(I);const qe=nf(),Qe=s(of()),ht=r(new Ne({color:11710155,metalness:.94,roughness:.22,envMapIntensity:1.55,normalMap:e.brushedNormal,normalScale:new F(.24,.24),emissive:new G(4931450),emissiveIntensity:.08})),xe=new Nt(Qe,ht,nd);xe.instanceMatrix.setUsage(vo),xe.userData.morphSampleWeight=1.8,d.add(xe);const{root:rt,leaves:Oe}=sf(3.05,4),ut=s(rf(rt)),Je=r(new $r({color:7231183,transparent:!0,opacity:.25,depthWrite:!1})),_=new Wi(ut,Je);_.userData.skipMorphSample=!0,_.userData.skipSurfaceSample=!0,u.add(_);const oe=af(Oe),Ue=s(new to(.072,.026,.044));Ue.translate(0,.013,0);const Ye=s(new to(.082,.022,.036));Ye.translate(0,.011,0);const Me=r(new Ne({color:16777215,metalness:.26,roughness:.42,emissive:new G(2629962),emissiveIntensity:.16})),ce=r(new Ne({color:11841737,metalness:.92,roughness:.24,normalMap:e.brushedNormal,roughnessMap:e.brushedRoughness,emissive:new G(7231183),emissiveIntensity:.1})),ze=new Nt(Ue,Me,qs);ze.instanceMatrix.setUsage(vo);const Q=new Nt(Ye,ce,qs);Q.instanceMatrix.setUsage(vo);const Ce=new G(1776170),De=new G(2630973),Ge=new G(3551064);for(let j=0;j<oe.length;j++)oe[j].isComputePillar?ks.copy(De).lerp(Ge,j%5*.2):ks.copy(Ce).lerp(De,j%4*.22),ze.setColorAt(j,ks);ze.instanceColor&&(ze.instanceColor.needsUpdate=!0),i.add(ze,Q);const et=lf(Oe),gt=Oo(.032,.36),he=s(new Pt(gt,{depth:.011,bevelEnabled:!0,bevelThickness:.002,bevelSize:.002,bevelSegments:1}));he.rotateX(-Math.PI/2);const de=r(new Ne({color:16777215,metalness:.62,roughness:.28,emissive:new G(7231183),emissiveIntensity:.55})),ge=new Nt(he,de,Er);ge.instanceMatrix.setUsage(vo);const Pe=new vn;for(let j=0;j<et.length;j++){const Se=et[j];Pe.position.set(Se.x,Se.y,Se.z),Pe.rotation.set(0,Math.PI*.25,0),Pe.scale.setScalar(Se.scale),Pe.updateMatrix(),ge.setMatrixAt(j,Pe.matrix),ge.setColorAt(j,Dc)}ge.instanceMatrix.needsUpdate=!0,ge.instanceColor&&(ge.instanceColor.needsUpdate=!0),i.add(ge);const We=cf(),ve=df(),je=r(new Dt({vertexShader:uf,fragmentShader:pf,uniforms:{uProgress:{value:vr},uTime:{value:0},uOpacity:{value:0},uPulseBoost:{value:1},uMorphAmount:p.uMorphAmount,uMorphMode:p.uMorphMode,uMorphCenter:p.uMorphCenter,uMorphSpan:p.uMorphSpan,uMorphNoiseScale:p.uMorphNoiseScale,uMorphEdgeWidth:p.uMorphEdgeWidth,uMorphEdgeColor:p.uMorphEdgeColor,uMorphCoreColor:p.uMorphCoreColor},transparent:!0,depthWrite:!1})),nt=Math.min(Rc,We.length),st=Math.min(Fc,ve.length),Ae=nt+st*2,ye=s(new ko(.036,.036,.014,12));ye.translate(0,.007,0);const He=r(new Ne({color:12104910,metalness:.92,roughness:.22,envMapIntensity:1.45,normalMap:e.brushedNormal,normalScale:new F(.25,.25),emissive:new G(7231183),emissiveIntensity:.14})),X=new Nt(ye,He,Ae),se=new vn,ae=[];let we=0;for(let j=0;j<nt;j++){const Ve=j%4===1||j%4===2?.022:.015,Ke=We[j],St=new Vn(Ke,28,Ve,6,!1),Qt=St.getAttribute("position").count,bt=j/Rc*1.7+j%2*.35,Mt=j%2===0?1:-1;St.setAttribute("aPhase",new _e(new Float32Array(Qt).fill(bt),1)),St.setAttribute("aDirection",new _e(new Float32Array(Qt).fill(Mt),1)),St.setAttribute("aLayer",new _e(new Float32Array(Qt).fill(0),1)),ae.push(St);const at=Ke.getPoint(1);se.position.set(at.x,nr(at.x,at.z)-.001,at.z),se.rotation.set(0,0,0),se.scale.set(1,1,1),se.updateMatrix(),X.setMatrixAt(we++,se.matrix)}for(let j=0;j<st;j++){const Se=ve[j],Ve=new Vn(Se,22,.016,6,!1),Ke=Ve.getAttribute("position").count,St=j/Fc*2.1+.18,Qt=j%2===0?1:-1;Ve.setAttribute("aPhase",new _e(new Float32Array(Ke).fill(St),1)),Ve.setAttribute("aDirection",new _e(new Float32Array(Ke).fill(Qt),1)),Ve.setAttribute("aLayer",new _e(new Float32Array(Ke).fill(1),1)),ae.push(Ve);const bt=Se.getPoint(0),Mt=Se.getPoint(1);for(const at of[bt,Mt]){const $t=nr(at.x,at.z)-.002,xt=Math.max(.02,at.y-$t);se.position.set(at.x,$t,at.z),se.rotation.set(0,0,0),se.scale.set(.68,xt/.014,.68),se.updateMatrix(),X.setMatrixAt(we++,se.matrix)}}if(ae.length>0){const j=s(Po(ae,!1));for(const Ve of ae)Ve.dispose();const Se=new re(j,je);h.add(Se)}X.instanceMatrix.needsUpdate=!0,a.add(X);const $e=[{mat:f,baseEmissive:.25},{mat:v,baseEmissive:0},{mat:C,baseEmissive:.38},{mat:H,baseEmissive:0},{mat:x,baseEmissive:.22},{mat:le,baseEmissive:.18},{mat:V,baseEmissive:.34},{mat:Fe,baseEmissive:.16},{mat:ht,baseEmissive:.08},{mat:Me,baseEmissive:.16},{mat:ce,baseEmissive:.1},{mat:de,baseEmissive:.55},{mat:He,baseEmissive:.14}];for(const j of $e)j.mat.transparent=!1,j.mat.depthWrite=!0;const ke=$e.map(j=>j.mat).filter(j=>j!==f);xp(ke,p,"silicon-v2");const Xe={uClockTime:{value:0},uClockBoost:{value:.85}};tt(f,p,"silicon-wafer");const yt=f.onBeforeCompile;f.customProgramCacheKey=()=>"silicon-wafer-morph-v2",f.onBeforeCompile=(j,Se)=>{yt.call(f,j,Se),j.uniforms.uClockTime=Xe.uClockTime,j.uniforms.uClockBoost=Xe.uClockBoost,j.fragmentShader=j.fragmentShader.replace("#include <common>",`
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
        `)},f.needsUpdate=!0;const dt={uCapReveal:{value:1}};tt(J,p,"silicon-glass");const Le=J.onBeforeCompile;J.customProgramCacheKey=()=>"silicon-glass-morph-v2",J.onBeforeCompile=(j,Se)=>{Le.call(J,j,Se),j.uniforms.uCapReveal=dt.uCapReveal,j.vertexShader=j.vertexShader.replace("#include <common>",`
        #include <common>
        varying vec3 vCapLocalPos;
        `).replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vCapLocalPos = position;
        `),j.fragmentShader=j.fragmentShader.replace("#include <common>",`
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
        `)},J.needsUpdate=!0;const ie=new vn;let mt=-1;function Ze(j,Se,Ve,Ke){const St=j>=Km&&j<=Jm;if(t.visible=St,!St)return;const Qt=wt((j-Jn.pStart)/(Jn.pEnd-Jn.pStart)),bt=on(Qt).assembleB,Mt=wt((j-Es.pStart)/(Es.pEnd-Es.pStart)),at=on(Mt).dissolveA,$t=_o(Jn.pStart,Jn.pEnd,j),xt=kt(vr,Ic,j),Xt=_o(vr,Ic,j),Lt=wt((j-_c)/(Qm-_c)),Ut=_o(Es.pStart,Es.pEnd,j),Kt=Ke?.52:.78,_t=Gt(.92,1,$t),nn=Gt(1,.96,Ut),io=Kt*_t*nn;t.scale.setScalar(io);const sn=Ke?0:Gt(.62,.86,Xt),ar=Ke?Gt(.62,.56,Xt):Gt(.28,.42,Xt),Dn=Gt(-.14,0,$t),jn=Math.sin(Se*.55)*.032*Xt*(1-Ut);t.position.set(Gt(sn,0,Ut*.35),Gt(ar,Ke?.42:.24,Ut*.55)+jn,Dn);const ir=ys(j),be=(Ve.active?1:.45)*ir,ft=Ve.smoothX*be,Rt=Ve.smoothY*be,po=Gt(.22,.4,Xt);t.rotation.x=Gt(po,.3,Ut)+Rt*.09;const zt=Gt(-.34,.44,Lt)+Math.sin(Se*.22)*.04;t.rotation.y=zt+ft*.14,t.rotation.z=Gt(.03,0,Xt)-ft*.03;const Lo=kt(vr,.506,j),oo=kt(vr,.514,j);if(a.scale.y=Gt(.55,1,Lo),i.scale.y=Gt(.42,1,oo),i.position.y=Gt(-.04,0,oo),d.scale.y=Gt(.46,1,xt),d.position.y=Gt(-.08,0,xt),l.position.y=Gt(.18,0,xt)+Math.sin(Se*.9)*.008*xt,l.scale.setScalar(Gt(.92,1,xt)),u.scale.setScalar(Gt(.9,1,oo)),h.scale.y=Gt(.45,1,xt),Math.abs(xt-mt)>1e-4){mt=xt;for(let Be=0;Be<oe.length;Be++){const Et=oe[Be],No=Be/qs*.35,rn=kt(No,1,xt),Xo=Et.scale,jo=Xo*Math.max(.08,rn);ie.position.set(Et.x,Et.baseY,Et.z),ie.rotation.set(0,Et.rotationY,0),ie.scale.set(Xo,jo,Xo),ie.updateMatrix(),ze.setMatrixAt(Be,ie.matrix),Q.setMatrixAt(Be,ie.matrix)}ze.instanceMatrix.needsUpdate=!0,Q.instanceMatrix.needsUpdate=!0;for(let Be=0;Be<qe.length;Be++){const Et=qe[Be],No=Et.phase*.32,rn=kt(No,1,xt),Xo=Et.scale,jo=Xo*Math.max(.06,rn);ie.position.set(Et.x,Et.y,Et.z),ie.rotation.set(0,Et.rotationY,0),ie.scale.set(Xo,jo,Xo),ie.updateMatrix(),xe.setMatrixAt(Be,ie.matrix)}xe.instanceMatrix.needsUpdate=!0}const Ft=Lt*6.283185+Se*1.15;for(let Be=0;Be<et.length;Be++){const Et=et[Be],No=Math.sin(Ft-Et.phase*6.283185-Et.radialNorm*2.6)*.5+.5,rn=No*No*No;ks.copy(Dc).lerp(ef,rn*.85),rn>.72&&ks.lerp(tf,(rn-.72)*2.2),ge.setColorAt(Be,ks)}ge.instanceColor&&(ge.instanceColor.needsUpdate=!0),j<.56?(p.uMorphMode.value=Jn.modeB,p.uMorphAmount.value=1-bt,p.uMorphDirection.value=-1):(p.uMorphMode.value=Es.modeA,p.uMorphAmount.value=at,p.uMorphDirection.value=1),p.uMorphCenter.value.copy(t.position),Xe.uClockTime.value=Se,Xe.uClockBoost.value=.75+.35*Math.sin(Lt*Math.PI);const Vt=Gt(.75,1.18,kt(.495,.535,j));je.uniforms.uProgress.value=j,je.uniforms.uTime.value=Se,je.uniforms.uOpacity.value=wt(xt*1.1),je.uniforms.uPulseBoost.value=Vt,h.visible=xt>.002&&p.uMorphAmount.value<.999;const lo=.25*(bt*(1-at))*oo;u.visible=lo>.002,u.visible&&(Je.opacity=lo),dt.uCapReveal.value=Gt(.55,1,xt),Y.visible=p.uMorphAmount.value<.999;const Yo=.9+.14*Math.sin(Se*1.4);for(const Be of $e)Be.baseEmissive>0&&(Be.mat.emissiveIntensity=Be.baseEmissive*Yo)}function pt(){for(const j of o)j.dispose();for(const j of n)j.dispose();o.length=0,n.length=0}return{group:t,update:Ze,dispose:pt}}const es=new me,Is=new me,_s=new me,Lc=new me,Nc=new me,yr=new me,Ca=new me,br=new me,bi=new In,Mi=new In,Nn=new In,wi=new In,Bc=1e-6,mf=1e-9,Oc=1e-9,ff=1e-6,gf=1e-8,Ur=.5,Pa=1024,vf=.6180339887;function yf(e){let t=e>>>0;return()=>{t=t+1831565813|0;let o=Math.imul(t^t>>>15,1|t);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}function On(e){const t=e.elements;for(let o=0;o<16;o++)if(!Number.isFinite(t[o]))return!1;return!0}function Si(e){return Number.isFinite(e.x)&&Number.isFinite(e.y)&&Number.isFinite(e.z)}function bf(e){return Number.isFinite(e)?e<=0?0:e>=1?1:e:.5}function Mf(e,t){let o=Math.abs(e|0),n=Math.abs(t|0);for(;n!==0;){const s=o%n;o=n,n=s}return o}function wf(e){var t,o;return!e.visible||((t=e.userData)==null?void 0:t.skipMorphSample)===!0||((o=e.userData)==null?void 0:o.skipSurfaceSample)===!0}function Sf(e){var o;const t=(o=e.userData)==null?void 0:o.morphSampleWeight;return typeof t=="number"&&Number.isFinite(t)?t>0?t:0:1}function Tf(e){return{vertices:new Float32Array(Pa*9),normals:new Float32Array(Pa*3),areas:new Float64Array(Pa),count:0,capacity:Pa,totalArea:0}}function xf(e){if(e.count<e.capacity)return;const t=e.capacity*2,o=new Float32Array(t*9);if(o.set(e.vertices),e.vertices=o,e.normals.length>0){const s=new Float32Array(t*3);s.set(e.normals),e.normals=s}const n=new Float64Array(t);n.set(e.areas),e.areas=n,e.capacity=t}function zc(e,t,o,n,s){if(n<=0)return;const r=e.attributes.position;if(!r||r.itemSize<3||r.count<3)return;const a=r.count,i=e.index,d=Math.floor(i?i.count/3:a/3);if(d<=0)return;const l=s.normals.length>0,u=o<0;for(let h=0;h<d;h++){const p=h*3,c=i?i.getX(p):p,m=i?i.getX(p+1):p+1,f=i?i.getX(p+2):p+2;if(c<0||c>=a||m<0||m>=a||f<0||f>=a||(es.fromBufferAttribute(r,c).applyMatrix4(t),Is.fromBufferAttribute(r,m).applyMatrix4(t),_s.fromBufferAttribute(r,f).applyMatrix4(t),!Si(es)||!Si(Is)||!Si(_s)))continue;Lc.subVectors(Is,es),Nc.subVectors(_s,es),yr.crossVectors(Lc,Nc);const g=yr.length(),y=.5*g;if(!Number.isFinite(y)||y<=Oc)continue;const M=y*n;if(!Number.isFinite(M)||M<=Oc)continue;xf(s);const v=s.count*9;if(s.vertices[v]=es.x,s.vertices[v+1]=es.y,s.vertices[v+2]=es.z,s.vertices[v+3]=Is.x,s.vertices[v+4]=Is.y,s.vertices[v+5]=Is.z,s.vertices[v+6]=_s.x,s.vertices[v+7]=_s.y,s.vertices[v+8]=_s.z,l){const b=s.count*3;if(g>ff){const S=(u?-1:1)/g;s.normals[b]=yr.x*S,s.normals[b+1]=yr.y*S,s.normals[b+2]=yr.z*S}else s.normals[b]=0,s.normals[b+1]=1,s.normals[b+2]=0}s.totalArea+=M,s.areas[s.count]=s.totalArea,s.count+=1}}function sd(e,t,o){if(wf(e))return;const n=Sf(e);if(n>0){const r=e;if(r.isInstancedMesh){const a=r.geometry,i=r.instanceMatrix;if(a&&i&&On(r.matrixWorld)){const d=Math.min(r.count,i.count);for(let l=0;l<d;l++){if(r.getMatrixAt(l,bi),!On(bi)||(Mi.multiplyMatrices(r.matrixWorld,bi),!On(Mi))||(Nn.multiplyMatrices(t,Mi),!On(Nn)))continue;const u=Nn.determinant();!Number.isFinite(u)||Math.abs(u)<Bc||zc(a,Nn,u,n,o)}}}else{const a=e;if(a.isMesh&&a.geometry&&On(a.matrixWorld)&&(Nn.multiplyMatrices(t,a.matrixWorld),On(Nn))){const i=Nn.determinant();Number.isFinite(i)&&Math.abs(i)>=Bc&&zc(a.geometry,Nn,i,n,o)}}}const s=e.children;for(let r=0;r<s.length;r++)sd(s[r],t,o)}function Af(e,t,o,n,s){const r=Number.isFinite(n.x)?n.x:0,a=Number.isFinite(n.y)?n.y:0,i=Number.isFinite(n.z)?n.z:0;for(let d=0;d<o;d++){const l=s()*2-1,u=s()*Math.PI*2,h=Math.sqrt(Math.max(0,1-l*l)),p=h*Math.cos(u),c=l,m=h*Math.sin(u),f=d*3;e[f]=r+Ur*p,e[f+1]=a+Ur*c,e[f+2]=i+Ur*m,t&&(t[f]=p,t[f+1]=c,t[f+2]=m)}}function Gc(e,t,o,n,s,r,a=!0){const i=Number.isFinite(t)?Math.max(0,Math.floor(t)):0;if(i===0)return{positions:new Float32Array(0),normals:new Float32Array(0),fields:new Float32Array(0),center:new me,rmsRadius:0};const d=yf(o),l=new Float32Array(i*3),u=new Float32Array(i*3),h=new Float32Array(i);e.updateMatrixWorld(!0),On(e.matrixWorld)&&Math.abs(e.matrixWorld.determinant())>=mf?wi.copy(e.matrixWorld).invert():wi.identity();const p=Tf();sd(e,wi,p);const c=new me;let m=Ur;if(p.count===0||p.totalArea<=gf||!Number.isFinite(p.totalArea))Af(l,u,i,c,d);else{const g=p.areas,y=p.vertices,M=p.normals,v=p.count,b=p.totalArea;let S=0,w=0,T=0;for(let R=0;R<i;R++){const k=d()*b;let D=0,H=v-1;for(;D<H;){const V=D+H>>>1;g[V]<k?D=V+1:H=V}const z=d(),W=d(),N=Math.sqrt(z),ne=1-N,$=N*(1-W),x=N*W,le=D*9,Z=D*3,L=R*3,E=ne*y[le]+$*y[le+3]+x*y[le+6],B=ne*y[le+1]+$*y[le+4]+x*y[le+7],U=ne*y[le+2]+$*y[le+5]+x*y[le+8];l[L]=E,l[L+1]=B,l[L+2]=U,u[L]=M[Z],u[L+1]=M[Z+1],u[L+2]=M[Z+2],S+=E,w+=B,T+=U}const A=1/i;c.set(S*A,w*A,T*A);let P=0;for(let R=0;R<i;R++){const k=R*3,D=l[k]-c.x,H=l[k+1]-c.y,z=l[k+2]-c.z;P+=D*D+H*H+z*z}const C=Math.sqrt(P*A);m=Number.isFinite(C)&&C>1e-4?C:Ur}const f=a&&On(e.matrixWorld);f?br.copy(c).applyMatrix4(e.matrixWorld):br.copy(c);for(let g=0;g<i;g++){const y=g*3;let M=l[y],v=l[y+1],b=l[y+2];f&&(Ca.set(M,v,b).applyMatrix4(e.matrixWorld),M=Ca.x,v=Ca.y,b=Ca.z);const S=fp(M,v,b,br.x,br.y,br.z,s,n),w=mp(M*r,v*r,b*r)*.24;h[g]=bf(S+w)}return{positions:l,normals:u,fields:h,center:c,rmsRadius:m}}function Cf(e,t,o){const n=Math.min(Number.isFinite(o)?Math.max(0,Math.floor(o)):0,Math.floor(e.positions.length/3),Math.floor(t.positions.length/3),e.fields.length,t.fields.length);if(n===0)return{posA:new Float32Array(0),normA:new Float32Array(0),posB:new Float32Array(0),normB:new Float32Array(0),phase:new Float32Array(0)};const s=new Float64Array(n),r=new Float64Array(n),a=new Int32Array(n),i=new Int32Array(n),d=1/(Math.PI*2),l=e.center.x,u=e.center.z,h=t.center.x,p=t.center.z;for(let v=0;v<n;v++){const b=v*3,S=Math.atan2(e.positions[b+2]-u,e.positions[b]-l)*d,w=Math.atan2(t.positions[b+2]-p,t.positions[b]-h)*d;s[v]=4*e.fields[v]+.45*S,r[v]=4*t.fields[v]+.45*w,a[v]=v,i[v]=v}a.sort((v,b)=>s[v]-s[b]),i.sort((v,b)=>r[v]-r[b]);let c=Math.max(1,Math.round(n*vf));if(n>1)for(;Mf(c,n)!==1;)c=(c+1)%n,c===0&&(c=1);else c=1;const m=new Float32Array(n*3),f=new Float32Array(n*3),g=new Float32Array(n*3),y=new Float32Array(n*3),M=new Float32Array(n*2);for(let v=0;v<n;v++){const b=v*c%n,S=a[v],w=i[v],T=b*3,A=S*3,P=w*3;m[T]=e.positions[A],m[T+1]=e.positions[A+1],m[T+2]=e.positions[A+2],f[T]=e.normals[A],f[T+1]=e.normals[A+1],f[T+2]=e.normals[A+2],g[T]=t.positions[P],g[T+1]=t.positions[P+1],g[T+2]=t.positions[P+2],y[T]=t.normals[P],y[T+1]=t.normals[P+1],y[T+2]=t.normals[P+2];const C=.02+.52*e.fields[S],R=Math.min(.985,Math.max(.46,Math.max(.46+.52*t.fields[w],C+.34))),k=b*2;M[k]=C,M[k+1]=R}return{posA:m,normA:f,posB:g,normB:y,phase:M}}const Ho=1600,Pf=1050,Ef=720,Ui=900,kf=550,If=420,Mr=Wt.length,Ti=.885,_f=2.6,Rf=3.6,Uc={x:0,y:0,smoothX:0,smoothY:0,active:!1},Ff=new G("#1A1830"),Df=new G("#3C3A5C"),Lf=new G("#6E56CF"),Nf=new G("#B8B4D8");function Bf(e){let t=e>>>0;return()=>{t=t+1831565813|0;let o=Math.imul(t^t>>>15,1|t);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}function Of(e,t){return t||e>=2?Ef:e>=1?Pf:Ho}function zf(e,t){return t||e>=2?If:e>=1?kf:Ui}function Hc(e,t,o){if(t.setFromObject(e),t.isEmpty())return 3;t.getSize(o);const n=o.length()*.5;return!Number.isFinite(n)||n<.1?3:Math.min(Rf,Math.max(_f,n))}function Gf(){const e=[0,0,.35],t=[.5,0,-.02],o=[0,0,-.35],n=[-.5,0,-.02],s=[0,.155,.12],r=[0,.125,-.14],a=[0,-.085,.11],i=[0,-.068,-.13],d=[[e,t,s],[t,r,s],[t,o,r],[o,n,r],[n,s,r],[n,e,s],[t,e,a],[i,t,a],[o,t,i],[n,o,i],[a,n,i],[e,n,a]],l=new Float32Array(d.length*9),u=new Float32Array(d.length*6),h=new me,p=new me,c=new me,m=new me,f=new me,g=new me,y=new me;for(let v=0;v<d.length;v++){const b=d[v];if(h.set(b[0][0],b[0][1],b[0][2]),p.set(b[1][0],b[1][1],b[1][2]),c.set(b[2][0],b[2][1],b[2][2]),m.subVectors(p,h),f.subVectors(c,h),g.crossVectors(m,f),y.addVectors(h,p).add(c).multiplyScalar(1/3),g.dot(y)<0){const T=p.x,A=p.y,P=p.z;p.copy(c),c.set(T,A,P)}const S=v*9;l[S]=h.x,l[S+1]=h.y,l[S+2]=h.z,l[S+3]=p.x,l[S+4]=p.y,l[S+5]=p.z,l[S+6]=c.x,l[S+7]=c.y,l[S+8]=c.z;const w=v*6;u[w]=h.x+.5,u[w+1]=(h.z+.35)/.7,u[w+2]=p.x+.5,u[w+3]=(p.z+.35)/.7,u[w+4]=c.x+.5,u[w+5]=(c.z+.35)/.7}const M=new uo;return M.setAttribute("position",new _e(l,3)),M.setAttribute("uv",new _e(u,2)),M.computeVertexNormals(),M.computeBoundingSphere(),M}const rd=`
${hp}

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
`,Uf=`
${rd}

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

  float activeMask = life * cur.arc;
  if (activeMask <= 0.002) {
    vStreakAlpha = 0.0;
    vStreakHeat = 0.0;
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }

  MorphTrajectory ahead = evalMorphTrajectory(min(uMorphT + 0.022, 1.0));
  MorphTrajectory trail = evalMorphTrajectory(clamp(uMorphT - 0.006, 0.0, 1.0));

  vec4 mvNow = modelViewMatrix * vec4(cur.pos, 1.0);
  vec4 mv1 = modelViewMatrix * vec4(ahead.pos, 1.0);
  vec4 mv0 = modelViewMatrix * vec4(trail.pos, 1.0);

  vec2 mvVel = mv1.xy - mv0.xy;
  float velLenSq = dot(mvVel, mvVel);
  vec2 dir = velLenSq > 1e-8 ? mvVel * inversesqrt(velLenSq) : vec2(0.0, 1.0);
  vec2 perp = vec2(dir.y, -dir.x);

  float speedFactor = clamp(sqrt(velLenSq) * 9.5, 0.0, 1.0);
  float streakLen = mix(0.08, 0.34, speedFactor) * (0.45 + 0.75 * cur.arc) * (0.75 + 0.50 * aSeed.y);
  float streakWidth = 0.010 * (0.85 + 0.35 * aSeed.x);

  mvNow.xy += dir * (position.y * streakLen) + perp * (position.x * streakWidth);
  gl_Position = projectionMatrix * mvNow;

  vStreakAlpha = clamp(activeMask * (0.38 + 0.42 * speedFactor), 0.0, 1.0);
  vStreakHeat = clamp(speedFactor * 0.65 + cur.arc * 0.35, 0.0, 1.0);
}
`,Hf=`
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
`,Wf=`
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,$f=`
uniform float uAlpha;
uniform float uMorphT;
uniform float uTime;

varying vec2 vUv;

void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  float r = length(p);
  float angle = dot(p, p) > 1e-6 ? atan(p.y, p.x) : 0.0;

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
`,Vf=`
varying vec2 vRingPos;

void main() {
  vRingPos = position.xy;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Yf=`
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
`;function Xf(e,t){const o=e.aPosA.array,n=e.aNormA.array,s=e.aPosB.array,r=e.aNormB.array,a=e.aPhase.array,i=e.aSeed.array;for(let d=0;d<Ho;d++){const l=t()*2-1,u=t()*Math.PI*2,h=Math.sqrt(Math.max(0,1-l*l)),p=h*Math.cos(u),c=l,m=h*Math.sin(u),f=d*3;o[f]=p,o[f+1]=c,o[f+2]=m,n[f]=p,n[f+1]=c,n[f+2]=m,s[f]=p,s[f+1]=c,s[f+2]=m,r[f]=p,r[f+1]=c,r[f+2]=m;const g=d*2,y=.02+t()*.45;a[g]=y,a[g+1]=Math.min(.985,y+.36+t()*.14);const M=d*4;i[M]=t(),i[M+1]=t(),i[M+2]=t(),i[M+3]=t()}e.aPosA.needsUpdate=!0,e.aNormA.needsUpdate=!0,e.aPosB.needsUpdate=!0,e.aNormB.needsUpdate=!0,e.aPhase.needsUpdate=!0,e.aSeed.needsUpdate=!0}function jf(e){const t=new vt;t.name="TransitionBridgeAssembly",t.visible=!0;const o={uSrcMatrix:{value:new In},uSrcNormalMat:{value:new dl},uDstMatrix:{value:new In},uDstNormalMat:{value:new dl},uMorphT:{value:0},uBridgeActive:{value:0},uTime:{value:0},uTorsion:{value:0},uRadialBurst:{value:0},uCurlAmp:{value:.45},uPivotCenter:{value:new me},uFlowAxis:{value:new me(0,1,0)},uPointer:{value:new F(0,0)},uShardScale:{value:1}},n=new Ne({color:16777215,metalness:.86,roughness:.22,envMapIntensity:1.85,normalMap:e.brushedNormal,normalScale:new F(.18,.18),roughnessMap:e.brushedRoughness,transparent:!1,depthWrite:!0,dithering:!0});n.customProgramCacheKey=()=>"morph-pbr-shards-v1",n.onBeforeCompile=L=>{L.uniforms.uSrcMatrix=o.uSrcMatrix,L.uniforms.uSrcNormalMat=o.uSrcNormalMat,L.uniforms.uDstMatrix=o.uDstMatrix,L.uniforms.uDstNormalMat=o.uDstNormalMat,L.uniforms.uMorphT=o.uMorphT,L.uniforms.uBridgeActive=o.uBridgeActive,L.uniforms.uTime=o.uTime,L.uniforms.uTorsion=o.uTorsion,L.uniforms.uRadialBurst=o.uRadialBurst,L.uniforms.uCurlAmp=o.uCurlAmp,L.uniforms.uPivotCenter=o.uPivotCenter,L.uniforms.uFlowAxis=o.uFlowAxis,L.uniforms.uPointer=o.uPointer,L.uniforms.uShardScale=o.uShardScale,L.vertexShader=L.vertexShader.replace("#include <common>",`
#include <common>
${rd}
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
`)};const s=new Dt({uniforms:{...o},vertexShader:Uf,fragmentShader:Hf,transparent:!0,depthWrite:!1,blending:Eo,side:en});Object.assign(s.uniforms,o);const r=Gf(),a=r.getAttribute("position"),i=r.getAttribute("normal"),d=r.getAttribute("uv"),l=new Do(1,1),u=l.getAttribute("position"),h=l.getAttribute("normal"),p=l.getAttribute("uv"),c=l.getIndex(),m=new In().identity(),f=[];for(let L=0;L<Mr;L++){const E=Bf(1380014678+L*2654435761),B=new Ss(new Float32Array(Ho*3),3),U=new Ss(new Float32Array(Ho*3),3),V=new Ss(new Float32Array(Ho*3),3),q=new Ss(new Float32Array(Ho*3),3),ee=new Ss(new Float32Array(Ho*2),2),fe=new Ss(new Float32Array(Ho*4),4),te=new uo;te.setAttribute("position",a),te.setAttribute("normal",i),te.setAttribute("uv",d),te.setAttribute("aPosA",B),te.setAttribute("aNormA",U),te.setAttribute("aPosB",V),te.setAttribute("aNormB",q),te.setAttribute("aPhase",ee),te.setAttribute("aSeed",fe),te.boundingSphere=new ul(new me,100);const J=new uo;J.setAttribute("position",u),J.setAttribute("normal",h),J.setAttribute("uv",p),c&&J.setIndex(c),J.setAttribute("aPosA",B),J.setAttribute("aNormA",U),J.setAttribute("aPosB",V),J.setAttribute("aNormB",q),J.setAttribute("aPhase",ee),J.setAttribute("aSeed",fe),J.boundingSphere=new ul(new me,100);const Y=new Nt(te,n,Ho);Y.name=`TransitionBridgeShards_${L}`,Y.frustumCulled=!1,Y.castShadow=!1,Y.receiveShadow=!1,Y.visible=!0;const ue=new Nt(J,s,Ui);ue.name=`TransitionBridgeStreaks_${L}`,ue.frustumCulled=!1,ue.castShadow=!1,ue.receiveShadow=!1,ue.visible=!0;for(let Fe=0;Fe<Ho;Fe++){Y.setMatrixAt(Fe,m);const I=E();I<.5?Y.setColorAt(Fe,Ff):I<.75?Y.setColorAt(Fe,Df):I<.9?Y.setColorAt(Fe,Lf):Y.setColorAt(Fe,Nf)}Y.instanceMatrix.needsUpdate=!0,Y.instanceColor&&(Y.instanceColor.needsUpdate=!0);for(let Fe=0;Fe<Ui;Fe++)ue.setMatrixAt(Fe,m);ue.instanceMatrix.needsUpdate=!0;const Re={shardMesh:Y,streakMesh:ue,shardGeo:te,streakGeo:J,aPosA:B,aNormA:U,aPosB:V,aNormB:q,aPhase:ee,aSeed:fe,srcCenterLocal:new me,dstCenterLocal:new me,srcSpan:3,dstSpan:3,captured:!1};Xf(Re,E),f.push(Re),t.add(Y),t.add(ue)}const g=new Do(14,14),y=new Dt({uniforms:{uAlpha:{value:0},uMorphT:{value:0},uTime:{value:0}},vertexShader:Wf,fragmentShader:$f,transparent:!0,depthWrite:!1,blending:Eo,side:en}),M=new re(g,y);M.name="TransitionBridgePedestalCaustic",M.rotation.x=-Math.PI*.5,M.frustumCulled=!1,M.visible=!0,t.add(M);const v=new e0(.985,1,72),b=new Dt({uniforms:{uAlpha:{value:0},uMorphT:{value:0},uTime:{value:0}},vertexShader:Vf,fragmentShader:Yf,transparent:!0,depthWrite:!1,blending:Eo,side:en}),S=new re(v,b);S.name="TransitionBridgeVernierArc",S.frustumCulled=!1,S.visible=!0,t.add(S);const w=new _d,T=new me,A=new me,P=new me,C=new me,R=new me,k=new me(0,0,1),D=new Ks,H=new Ks,z=[];let W=[],N=0;function ne(L){N=Number.isFinite(L)?Math.max(0,Math.floor(L)):0}function $(){for(let L=0;L<Mr;L++)f[L].shardMesh.visible=!1,f[L].streakMesh.visible=!1;M.visible=!1,S.visible=!1}function x(L,E){if(W=L,L.length!==0){z.length=L.length;for(let B=0;B<L.length;B++)z[B]=L[B].group.visible;for(let B=0;B<Mr;B++){const U=Wt[B],V=f[B],q=L[U.srcIndex],ee=L[U.dstIndex];if(!q||!ee){V.captured=!1;continue}q.group.visible=!0,q.update(U.srcP,0,Uc,E),q.group.updateMatrixWorld(!0);const fe=Hc(q.group,w,T),te=Gc(q.group,Ho,2e3+B*2,U.modeA,fe,.95,!0);ee.group.visible=!0,ee.update(U.dstP,0,Uc,E),ee.group.updateMatrixWorld(!0);const J=Hc(ee.group,w,T),Y=Gc(ee.group,Ho,2e3+B*2+1,U.modeB,J,.95,!0),ue=Cf(te,Y,Ho);V.aPosA.array.set(ue.posA),V.aNormA.array.set(ue.normA),V.aPosB.array.set(ue.posB),V.aNormB.array.set(ue.normB),V.aPhase.array.set(ue.phase),V.aPosA.needsUpdate=!0,V.aNormA.needsUpdate=!0,V.aPosB.needsUpdate=!0,V.aNormB.needsUpdate=!0,V.aPhase.needsUpdate=!0,V.srcCenterLocal.copy(te.center),V.dstCenterLocal.copy(Y.center),V.srcSpan=fe,V.dstSpan=J,V.captured=!0}for(let B=0;B<L.length;B++)L[B].group.visible=z[B]}}function le(L,E,B,U){const V=wt(Number.isFinite(L)?L:0),q=nl(V);if(!q){$(),t.visible=!1;return}const{bridge:ee,localT:fe}=q,te=ee.id,J=f[te],Y=W[ee.srcIndex],ue=W[ee.dstIndex];if(!J||!Y||!ue){$(),t.visible=!1;return}const Re=kt(0,.08,fe)*(1-kt(.92,1,fe));if(Re<=.002){$(),t.visible=!1;return}t.visible=!0;const Fe=Of(N,U),I=zf(N,U);for(let Oe=0;Oe<Mr;Oe++){const ut=Oe===te;f[Oe].shardMesh.visible=ut,f[Oe].streakMesh.visible=ut}J.shardMesh.count=Fe,J.streakMesh.count=I,Y.group.updateWorldMatrix(!0,!1),ue.group.updateWorldMatrix(!0,!1);const qe=Y.group.matrixWorld,Qe=ue.group.matrixWorld;o.uSrcMatrix.value.copy(qe),o.uSrcNormalMat.value.getNormalMatrix(qe),o.uDstMatrix.value.copy(Qe),o.uDstNormalMat.value.getNormalMatrix(Qe),A.copy(J.srcCenterLocal).applyMatrix4(qe),P.copy(J.dstCenterLocal).applyMatrix4(Qe),o.uPivotCenter.value.addVectors(A,P).multiplyScalar(.5),C.lerpVectors(A,P,fe),R.set(ee.flowAxis[0],ee.flowAxis[1],ee.flowAxis[2]),R.lengthSq()>1e-6?R.normalize():R.set(0,1,0),o.uFlowAxis.value.copy(R),o.uMorphT.value=fe,o.uBridgeActive.value=Re,o.uTime.value=E,o.uTorsion.value=ee.torsion,o.uRadialBurst.value=ee.radialBurst,o.uCurlAmp.value=U?.36:.46,o.uPointer.value.set(B.smoothX,B.smoothY),o.uShardScale.value=U?1.18:1;const ht=V<=Ti;if(M.visible=ht,ht){const Oe=1-kt(Ti-.045,Ti,V);M.position.set(C.x,C.y-2.3,C.z),y.uniforms.uAlpha.value=Math.min(.22,Re*Oe*.22),y.uniforms.uMorphT.value=fe,y.uniforms.uTime.value=E}S.visible=!0;const xe=.5*(J.srcSpan+J.dstSpan),rt=Math.max(1.35,Math.min(3.15,xe*(.68+.1*Math.sin(fe*Math.PI))));S.position.copy(C),S.scale.setScalar(rt),D.setFromUnitVectors(k,R),H.setFromAxisAngle(k,E*.12+fe*Math.PI*.5),S.quaternion.multiplyQuaternions(D,H),b.uniforms.uAlpha.value=Math.min(.26,Re*.26),b.uniforms.uMorphT.value=fe,b.uniforms.uTime.value=E}function Z(){for(let L=0;L<Mr;L++){const E=f[L];E.shardGeo.dispose(),E.streakGeo.dispose(),E.shardMesh.dispose(),E.streakMesh.dispose()}r.dispose(),l.dispose(),n.dispose(),s.dispose(),g.dispose(),y.dispose(),v.dispose(),b.dispose()}return{group:t,captureKeyframes:x,update:le,setQualityTier:ne,dispose:Z}}const Zf=`
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,qf=`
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
`;function Qf(){const e=new Dt({name:"TransitionPostPass",uniforms:{tDiffuse:{value:null},uEnergy:{value:0},uVelocity:{value:0},uTime:{value:0},uAspect:{value:1}},vertexShader:Zf,fragmentShader:qf,depthTest:!1,depthWrite:!1}),t=new z0(e);return t.enabled=!1,t}const Gs=[{progress:0,color:new G("#07070D"),fogDensity:.05},{progress:.23,color:new G("#0B0D1D"),fogDensity:.052},{progress:.37,color:new G("#0D0F23"),fogDensity:.056},{progress:.5,color:new G("#121026"),fogDensity:.06},{progress:.62,color:new G("#0D0D20"),fogDensity:.058},{progress:.755,color:new G("#0D0D20"),fogDensity:.058},{progress:.76,color:new G("#0C0C1A"),fogDensity:.048},{progress:.89,color:new G("#0C0C1A"),fogDensity:.044},{progress:1,color:new G("#090914"),fogDensity:.024}],wr=[{progress:0,color:new G("#6E56CF")},{progress:.23,color:new G("#746BE0")},{progress:.37,color:new G("#7D78EA")},{progress:.5,color:new G("#7E68DE")},{progress:.62,color:new G("#8874F2")},{progress:.755,color:new G("#8874F2")},{progress:.76,color:new G("#7C67E3")},{progress:.89,color:new G("#7A63DF")},{progress:1,color:new G("#7662DA")}],Rs=new G,Wc=new G;function $c(e){const t=e<0?0:e>1?1:e;return t*t*(3-2*t)}function Kf(e=256,t=256){const o=document.createElement("canvas");o.width=e,o.height=t;const n=o.getContext("2d");if(n){const r=n.createImageData(e,t),a=r.data;for(let i=0;i<t;i++){const l=(i+.5)/t*2-1,u=Math.abs(l),h=i===0||i===t-1,p=Math.exp(-(l*l)/.52),c=$c((1-u)/.18),m=h?0:p*c;for(let f=0;f<e;f++){const g=(i*e+f)*4,y=f===0||f===e-1;let M=0;if(!y&&m>0){const S=(f+.5)/e*2-1,w=Math.abs(S),T=Math.exp(-(S*S)/.24),A=$c((1-w)/.2);M=T*A*m}const v=Math.max(0,Math.min(255,Math.round(M*255)));a[g]=v,a[g+1]=v,a[g+2]=v,a[g+3]=255}}n.putImageData(r,0,0)}const s=new Qs(o);return s.name="StudioFeatheredSoftbox",s.colorSpace=vs,s.wrapS=Js,s.wrapT=Js,s.minFilter=Vr,s.magFilter=Vr,s.generateMipmaps=!1,s.needsUpdate=!0,s}function Jf(e,t,o,n,s,r){const a=new En({color:new G(s).multiplyScalar(r),map:t,side:en,toneMapped:!1}),i=new re(e,a);return i.scale.set(o,n,1),i}function e1(e,t,o){const n=new En({color:197382,side:en,toneMapped:!1}),s=new re(e,n);return s.scale.set(t,o,1),s}function t1(e){const t=new n0;t.background=new G("#07070D");const o=Kf(256,256),n=[],s=[],r=new to(24,16,24),a=new En({color:460557,side:Fd}),i=new re(r,a);t.add(i),n.push(r),s.push(a);const d=new to(.45,14,18),l=new En({color:592147});n.push(d),s.push(l);const u=new re(d,l);u.position.set(-11.2,0,0),t.add(u);const h=new re(d,l);h.position.set(11.2,0,0),t.add(h);const p=new Do(1,1);n.push(p);const c=(N,ne,$,x)=>{const le=Jf(p,o,N,ne,$,x);return t.add(le),s.push(le.material),le},m=(N,ne)=>{const $=e1(p,N,ne);return t.add($),s.push($.material),$},f=c(14,.75,"#ECEAF4",4.4);f.position.set(0,6.2,-7.8),f.lookAt(0,0,0);const g=c(12.5,2.4,"#ECEAF4",2.4);g.position.set(0,7.2,-.6),g.rotation.x=Math.PI/2;const y=c(3,10.5,"#6E56CF",2.75);y.position.set(-9.4,1,-2),y.rotation.y=Math.PI/2.2;const M=c(2.8,11,"#C4B5FD",3.5);M.position.set(9.4,1.6,-2.6),M.rotation.y=-Math.PI/2.3;const v=c(3.6,10.5,"#463F7A",1.8);v.position.set(-8.9,1.1,3.6),v.lookAt(0,.3,0);const b=c(3.6,10.5,"#524B8A",1.95);b.position.set(8.9,1.2,3.6),b.lookAt(0,.3,0);const S=42*Math.PI/180,w=7.4,T=Math.sin(S)*w,A=Math.cos(S)*w,P=m(5.5,11);P.position.set(-T,.2,A),P.lookAt(0,.2,0);const C=m(5.5,11);C.position.set(T,.2,A),C.lookAt(0,.2,0);const R=c(3.6,7.2,"#9D9AB5",1.55);R.position.set(1.6,2.8,9.6),R.lookAt(0,0,0);const k=c(3.8,5.8,"#9A96C4",1.75);k.position.set(-1.9,3.2,9.4),k.lookAt(0,0,0);const D=c(7.6,3,"#6E56CF",1.9);D.position.set(2.2,-5.8,6.4),D.lookAt(0,0,0);const H=c(16,16,"#18142C",1);H.position.set(0,-6.8,0),H.rotation.x=-Math.PI/2;const z=new Dd(e),W=z.fromScene(t,.035);for(const N of n)N.dispose();for(const N of s)N.dispose();return z.dispose(),{pmremTarget:W,envMap:W.texture,softboxTexture:o}}function o1(e,t){const o=Math.max(0,Math.min(1,e));for(let s=0;s<Gs.length-1;s++){const r=Gs[s],a=Gs[s+1];if(o<=a.progress){const i=a.progress-r.progress||1,d=Math.max(0,Math.min(1,(o-r.progress)/i)),l=d*d*(3-2*d);return t.lerpColors(r.color,a.color,l),r.fogDensity+(a.fogDensity-r.fogDensity)*l}}const n=Gs[Gs.length-1];return t.copy(n.color),n.fogDensity}function n1(e,t){const o=Math.max(0,Math.min(1,e));for(let n=0;n<wr.length-1;n++){const s=wr[n],r=wr[n+1];if(o<=r.progress){const a=r.progress-s.progress||1,i=Math.max(0,Math.min(1,(o-s.progress)/a)),d=i*i*(3-2*i);t.lerpColors(s.color,r.color,d);return}}t.copy(wr[wr.length-1].color)}function s1(e,t){const{pmremTarget:o,envMap:n,softboxTexture:s}=t1(e);t.environment=n,t.environmentIntensity=1.25;const r=new G("#07070D"),a=new pl(460557,Gs[0].fogDensity);t.background=r,t.fog=a;const i=new hl(14208767,2.4);i.position.set(5,6,-4),i.castShadow=!1,t.add(i);const d=new hl(7231183,2.25);d.position.set(-6,2.5,-3.5),d.castShadow=!1,t.add(d);const l=new Rd(12891645,1.5,14,1.8);l.position.set(1.6,1.1,4.4),t.add(l);let u=Number.NaN,h=Number.NaN;const p=(v,b)=>{const S=Number.isFinite(v)?v:0,w=Number.isFinite(b)?b:0;Math.abs(S-u)<1e-4&&Math.abs(w-h)<1e-4||(u=S,h=w,l.position.set(S*3.5+1.6,w*2.2+1.1,4.4))};let c=Number.NaN,m=Number.NaN,f=-1,g=null;return{envMap:n,keyRim:i,counterRim:d,cursorLight:l,updatePointer:p,updateAtmosphere:(v,b,S=0)=>{const w=Number.isFinite(b)?Math.max(0,Math.min(1,b)):0,T=Number.isFinite(S)?S:0;if(v===g&&Math.abs(w-c)<1e-4&&Math.abs(T-m)<.001)return;v!==g&&(f=-1,g=v),c=w,m=T;const A=o1(w,Rs),P=Ni(w),C=nl(w),R=C?C.localT:0,k=A+P*.012,D=Rs.getHex();v.background instanceof G?D!==f&&v.background.copy(Rs):(r.copy(Rs),v.background=r),v.fog instanceof pl?(D!==f&&v.fog.color.copy(Rs),v.fog.density=k):(a.color.copy(Rs),a.density=k,v.fog=a),i.intensity=2.4+P*1.2,d.intensity=2.25+P*1.15,v.environmentIntensity=1.25+P*.33,l.intensity=1.5+P*.8,n1(w,Wc),d.color.copy(Wc);const H=w*Math.PI*1.4,z=Math.sin(R*Math.PI*2)*P*1.15,W=Math.sin(T*.65)*.08,N=5*Math.cos(H*.25)+1.8*Math.sin(H*.5),ne=6-Math.sin(H)*.85+W,$=-4+Math.sin(H*.35)*1.1,x=Math.cos(z),le=Math.sin(z);i.position.set(N*x-$*le,ne,N*le+$*x);const Z=-6*Math.cos(H*.22)-1.2*Math.sin(H*.45),L=2.5+Math.cos(H*.7)*.75-W,E=-3.5-Math.cos(H*.3)*.9,B=Math.cos(-z),U=Math.sin(-z);d.position.set(Z*B-E*U,L,Z*U+E*B),f=D},dispose:()=>{t.environment===n&&(t.environment=null);const v=[i,d,l];for(const b of v)t.remove(b),b.dispose();s.dispose(),o.dispose()}}}const ho=640,Go=960,ad=768,r1=1152,pe={backdropTop:"#0B0B17",backdropMid:"#131126",backdropBottom:"#090A14",coolMistPearl:"#ECEAF4",silverLavender:"#9D9AB5",smokedAmethyst:"#6E56CF",electricIris:"#9B87F5",softVioletGlow:"#C4B5FD",frameStroke:"rgba(196, 181, 253, 0.38)",hairlineSoft:"rgba(196, 181, 253, 0.26)",gridLine:"rgba(157, 154, 181, 0.22)"},a1='"Playfair Display", "Cormorant Garamond", Georgia, "Times New Roman", serif',It='"JetBrains Mono", "SF Mono", "Fira Code", ui-monospace, Menlo, monospace',i1='"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif',O={x:48,y:216,w:544,h:522};function l1(e,t){const o=e.createLinearGradient(0,0,0,Go);o.addColorStop(0,pe.backdropTop),o.addColorStop(.48,pe.backdropMid),o.addColorStop(1,pe.backdropBottom),e.fillStyle=o,e.fillRect(0,0,ho,Go);const n=e.createRadialGradient(ho*.5,Go*.46,24,ho*.5,Go*.46,360);n.addColorStop(0,"rgba(110, 86, 207, 0.15)"),n.addColorStop(.55,"rgba(24, 20, 44, 0.08)"),n.addColorStop(1,"rgba(7, 7, 13, 0)"),e.fillStyle=n,e.fillRect(0,0,ho,Go);const s=e.createRadialGradient(ho*.5,Go*.5,ho*.28,ho*.5,Go*.5,Go*.64);s.addColorStop(0,"rgba(7, 7, 13, 0)"),s.addColorStop(1,"rgba(7, 7, 13, 0.52)"),e.fillStyle=s,e.fillRect(0,0,ho,Go);const r=24,a=ho-r*2,i=Go-r*2;e.strokeStyle=pe.frameStroke,e.lineWidth=1,e.strokeRect(r+.5,r+.5,a-1,i-1);const d=12,l=[[r,r,1,1],[ho-r,r,-1,1],[r,Go-r,1,-1],[ho-r,Go-r,-1,-1]];e.strokeStyle="rgba(196, 181, 253, 0.78)",e.lineWidth=1.25;for(const[c,m,f,g]of l)e.beginPath(),e.moveTo(c,m+g*d),e.lineTo(c,m),e.lineTo(c+f*d,m),e.stroke(),e.beginPath(),e.moveTo(c-f*6,m),e.lineTo(c-f*2,m),e.moveTo(c,m-g*6),e.lineTo(c,m-g*2),e.stroke();e.save(),e.font=`600 18px ${It}`,e.fillStyle=pe.softVioletGlow,e.textBaseline="middle",e.textAlign="left",e.fillText(t.index,48,68),e.strokeStyle="rgba(155, 135, 245, 0.55)",e.lineWidth=1,e.beginPath(),e.moveTo(84,68),e.lineTo(132,68),e.stroke(),e.font=`500 11px ${It}`,e.fillStyle=pe.silverLavender,e.textAlign="right",e.fillText(`PLATE // ${t.index}`,ho-48,68),e.font=`700 36px ${a1}`,e.fillStyle=pe.coolMistPearl,e.textAlign="left",e.textBaseline="alphabetic",e.fillText(t.title,48,128),e.font=`500 13px ${It}`,e.fillStyle=pe.silverLavender,e.fillText(t.subtitle,49,162),e.strokeStyle=pe.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(48,192.5),e.lineTo(ho-48,192.5),e.stroke(),e.strokeStyle=pe.electricIris,e.lineWidth=2,e.beginPath(),e.moveTo(48,192.5),e.lineTo(96,192.5),e.stroke(),e.fillStyle="rgba(7, 7, 13, 0.48)",e.fillRect(O.x,O.y,O.w,O.h),e.strokeStyle="rgba(157, 154, 181, 0.26)",e.lineWidth=1,e.strokeRect(O.x+.5,O.y+.5,O.w-1,O.h-1);const u=7;e.strokeStyle="rgba(196, 181, 253, 0.45)";const h=[[O.x,O.y,1,1],[O.x+O.w,O.y,-1,1],[O.x,O.y+O.h,1,-1],[O.x+O.w,O.y+O.h,-1,-1]];for(const[c,m,f,g]of h)e.beginPath(),e.moveTo(c,m+g*u),e.lineTo(c,m),e.lineTo(c+f*u,m),e.stroke();e.strokeStyle=pe.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(48,762.5),e.lineTo(ho-48,762.5),e.stroke(),e.font=`500 11px ${It}`,e.fillStyle="rgba(157, 154, 181, 0.82)",e.textAlign="left",e.fillText("SYSTEM SPECIFICATION",48,796),e.fillText("ARCHITECTURE",332,796),e.font=`500 13px ${It}`,e.fillStyle=pe.coolMistPearl,e.fillText(t.metaLeft,48,822),e.fillText(t.metaRight,332,822);const p=890;e.strokeStyle="rgba(157, 154, 181, 0.34)",e.lineWidth=1,e.beginPath(),e.moveTo(48,p),e.lineTo(220,p),e.stroke();for(let c=0;c<=8;c++){const m=48+c*21.5,f=c%4===0?6:3;e.beginPath(),e.moveTo(m,p-f),e.lineTo(m,p+1),e.stroke()}e.font=`500 10px ${It}`,e.fillStyle="rgba(157, 154, 181, 0.75)",e.textAlign="right",e.fillText(t.id.toUpperCase(),ho-48,p+3),e.restore()}function c1(e,t,o,n,s,r){const a=Math.min(r,n/2,s/2);e.beginPath(),e.moveTo(t+a,o),e.lineTo(t+n-a,o),e.quadraticCurveTo(t+n,o,t+n,o+a),e.lineTo(t+n,o+s-a),e.quadraticCurveTo(t+n,o+s,t+n-a,o+s),e.lineTo(t+a,o+s),e.quadraticCurveTo(t,o+s,t,o+s-a),e.lineTo(t,o+a),e.quadraticCurveTo(t,o,t+a,o),e.closePath()}function d1(e){e.save(),e.beginPath(),e.rect(O.x+1,O.y+1,O.w-2,O.h-2),e.clip(),e.strokeStyle=pe.gridLine,e.lineWidth=1;for(let h=O.x+48;h<O.x+O.w;h+=48)e.beginPath(),e.moveTo(h+.5,O.y),e.lineTo(h+.5,O.y+O.h),e.stroke();e.font=`500 11px ${It}`,e.fillStyle=pe.silverLavender,e.fillText("VOLUMETRIC B-SCAN STACK // Z = 01..14",O.x+22,O.y+28);const t=14,o=O.x+40,n=O.w-92,s=96;for(let h=0;h<t;h++){const p=h/(t-1),c=(1-p)*24,m=O.y+108+p*168,f=[],g=[];for(let y=0;y<=s;y++){const M=y/s,v=o+c+M*n,b=(M-.41)/.085,S=(M-.62)/.075,w=(M-.27)/.06,T=34*Math.exp(-(b*b)),A=22*Math.exp(-(S*S)),P=12*Math.exp(-(w*w)),C=.35+.65*Math.sin(Math.PI*(.15+.72*p)),R=Math.sin(M*28+h*.9)*1.6,k=m-(T+A+P)*C+R,D=(M-.5)/.14,H=20*Math.exp(-(D*D)),z=m-34+H*(.5+.5*p)+Math.cos(M*18+h)*1.1;f.push([v,k]),g.push([v,z])}e.beginPath(),e.moveTo(f[0][0],f[0][1]);for(let y=1;y<f.length;y++)e.lineTo(f[y][0],f[y][1]);if(e.lineTo(f[f.length-1][0],m+26),e.lineTo(f[0][0],m+26),e.closePath(),e.fillStyle="rgba(11, 11, 23, 0.9)",e.fill(),h%2===0||h===t-1){e.beginPath(),e.moveTo(g[0][0],g[0][1]);for(let y=1;y<g.length;y++)e.lineTo(g[y][0],g[y][1]);e.strokeStyle=h===t-1?"rgba(157, 154, 181, 0.66)":"rgba(157, 154, 181, 0.28)",e.lineWidth=1,e.stroke()}e.beginPath(),e.moveTo(f[0][0],f[0][1]);for(let y=1;y<f.length;y++)e.lineTo(f[y][0],f[y][1]);h===t-1?(e.strokeStyle=pe.coolMistPearl,e.lineWidth=2.1):h>=t-5?(e.strokeStyle=pe.electricIris,e.lineWidth=1.4):(e.strokeStyle=pe.smokedAmethyst,e.lineWidth=1.1),e.stroke()}const r=O.y+306;e.strokeStyle=pe.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(O.x+20,r),e.lineTo(O.x+O.w-20,r),e.stroke(),e.font=`500 11px ${It}`,e.fillStyle=pe.silverLavender,e.fillText("RPE DRUSEN ELEVATION CONTOUR MAP",O.x+22,r+24),e.textAlign="right",e.fillStyle=pe.softVioletGlow,e.fillText("PEAK +142 µM",O.x+O.w-22,r+24),e.textAlign="left";const a=O.x+36,i=r+38,d=O.w-72,l=152;e.fillStyle="rgba(14, 15, 31, 0.72)",e.fillRect(a,i,d,l),e.strokeStyle="rgba(155, 135, 245, 0.36)",e.strokeRect(a+.5,i+.5,d-1,l-1),e.strokeStyle="rgba(157, 154, 181, 0.26)",e.beginPath(),e.moveTo(a+d*.5,i),e.lineTo(a+d*.5,i+l),e.moveTo(a,i+l*.5),e.lineTo(a+d,i+l*.5),e.stroke();const u=[{cx:a+d*.4,cy:i+l*.52,rx:98,ry:56,rings:6,angle:-.18},{cx:a+d*.67,cy:i+l*.46,rx:68,ry:42,rings:5,angle:.22}];for(const h of u){for(let p=h.rings;p>=1;p--){const c=p/h.rings;e.save(),e.translate(h.cx,h.cy),e.rotate(h.angle),e.beginPath();const m=48;for(let f=0;f<=m;f++){const g=f/m*Math.PI*2,y=1+.06*Math.sin(g*3+p)+.04*Math.cos(g*2),M=Math.cos(g)*h.rx*c*y,v=Math.sin(g)*h.ry*c*y;f===0?e.moveTo(M,v):e.lineTo(M,v)}e.closePath(),p===1?(e.fillStyle="rgba(236, 234, 244, 0.16)",e.fill(),e.strokeStyle=pe.coolMistPearl,e.lineWidth=1.5):p<=3?(e.strokeStyle=pe.electricIris,e.lineWidth=1.2):(e.strokeStyle="rgba(110, 86, 207, 0.78)",e.lineWidth=1),e.stroke(),e.restore()}e.fillStyle=pe.coolMistPearl,e.beginPath(),e.arc(h.cx,h.cy,2.5,0,Math.PI*2),e.fill()}e.restore()}function u1(e){e.save(),e.beginPath(),e.rect(O.x+1,O.y+1,O.w-2,O.h-2),e.clip(),e.fillStyle="rgba(157, 154, 181, 0.25)";for(let b=O.x+28;b<O.x+O.w-16;b+=28)for(let S=O.y+28;S<O.y+O.h-16;S+=28)e.fillRect(b,S,1.5,1.5);e.font=`500 11px ${It}`,e.fillStyle=pe.silverLavender,e.fillText("SERVICE MESH TOPOLOGY // AMQP + REST",O.x+22,O.y+28);const t=(b,S,w,T,A,P,C=!1)=>{e.fillStyle=C?"rgba(24, 20, 44, 0.94)":"rgba(14, 15, 31, 0.94)",c1(e,b,S,w,T,4),e.fill(),e.strokeStyle=C?pe.electricIris:"rgba(196, 181, 253, 0.46)",e.lineWidth=C?1.5:1,e.stroke(),e.fillStyle=C?pe.coolMistPearl:pe.electricIris,e.beginPath(),e.arc(b+12,S+14,2.5,0,Math.PI*2),e.fill(),e.font=`600 13px ${i1}`,e.fillStyle=pe.coolMistPearl,e.textAlign="center",e.fillText(A,b+w/2,S+T*.48),e.font=`500 10px ${It}`,e.fillStyle=pe.silverLavender,e.fillText(P,b+w/2,S+T*.78),e.textAlign="left"},o=(b,S)=>{e.fillStyle=pe.coolMistPearl,e.beginPath(),e.arc(b,S,2.5,0,Math.PI*2),e.fill()},n={x:O.x+172,y:O.y+52,w:200,h:56},s=O.y+188,r=114,a=72,i=16,d=O.x+(O.w-(r*4+i*3))/2,l=[{title:"AUTH",sub:"JWT · RBAC",x:d,accent:!1},{title:"DEVICE",sub:"FASTAPI · IOT",x:d+(r+i),accent:!1},{title:"MONITOR",sub:"WS STREAM",x:d+(r+i)*2,accent:!1},{title:"CHAT",sub:"PHI-3 LLM",x:d+(r+i)*3,accent:!0}],u=O.y+382,h=216,p=68,c={x:O.x+44,y:u,w:h,h:p},m={x:O.x+O.w-44-h,y:u,w:h,h:p},f=O.y+146,g=n.x+n.w/2,y=n.y+n.h;e.strokeStyle="rgba(196, 181, 253, 0.56)",e.lineWidth=1.1,e.beginPath(),e.moveTo(g,y),e.lineTo(g,f),e.moveTo(l[0].x+r/2,f),e.lineTo(l[3].x+r/2,f);for(const b of l){const S=b.x+r/2;e.moveTo(S,f),e.lineTo(S,s)}e.stroke();const M=O.y+314,v=O.y+340;e.strokeStyle="rgba(155, 135, 245, 0.74)",e.lineWidth=1.2,e.beginPath();for(const b of[1,2,3]){const S=l[b].x+r/2-12;e.moveTo(S,s+a),e.lineTo(S,M)}e.moveTo(c.x+c.w*.45,M),e.lineTo(l[3].x+r/2-12,M),e.moveTo(c.x+c.w*.45,M),e.lineTo(c.x+c.w*.45,c.y),e.stroke(),e.strokeStyle="rgba(157, 154, 181, 0.54)",e.lineWidth=1.1,e.setLineDash([4,3]),e.beginPath();for(const b of[0,1,2]){const S=l[b].x+r/2+14;e.moveTo(S,s+a),e.lineTo(S,v)}e.moveTo(l[0].x+r/2+14,v),e.lineTo(m.x+m.w*.55,v),e.moveTo(m.x+m.w*.55,v),e.lineTo(m.x+m.w*.55,m.y),e.stroke(),e.setLineDash([]),e.strokeStyle="rgba(196, 181, 253, 0.52)",e.lineWidth=1.1,e.beginPath(),e.moveTo(c.x+c.w,c.y+c.h/2),e.lineTo(m.x,m.y+m.h/2),e.stroke(),t(n.x,n.y,n.w,n.h,"TRAEFIK","REVERSE PROXY · TLS",!0),o(g,y);for(const b of l)t(b.x,s,r,a,b.title,b.sub,b.accent),o(b.x+r/2,s);t(c.x,c.y,c.w,c.h,"RABBITMQ","AMQP EVENT BROKER",!0),t(m.x,m.y,m.w,m.h,"POSTGRES","RELATIONAL STORE",!1),o(c.x+c.w*.45,c.y),o(m.x+m.w*.55,m.y),e.font=`500 10px ${It}`,e.fillStyle=pe.softVioletGlow,e.fillText("HTTP/2 ROUTE",g+10,O.y+132),e.fillStyle=pe.silverLavender,e.fillText("QUEUE",c.x+12,M-7),e.fillText("SQL",m.x+m.w-40,v-7),e.restore()}function p1(e){e.save(),e.beginPath(),e.rect(O.x+1,O.y+1,O.w-2,O.h-2),e.clip();const t=O.x+24,o=O.y+44,n=O.w-48,s=166;e.font=`500 11px ${It}`,e.fillStyle=pe.silverLavender,e.fillText("CARDIAC TELEMETRY // ECG + SPO2",t,O.y+28),e.textAlign="right",e.fillStyle=pe.softVioletGlow,e.fillText("HR 78 BPM · LOS 4.2D",t+n,O.y+28),e.textAlign="left",e.fillStyle="rgba(11, 11, 23, 0.72)",e.fillRect(t,o,n,s),e.strokeStyle="rgba(157, 154, 181, 0.32)",e.lineWidth=1,e.strokeRect(t+.5,o+.5,n-1,s-1),e.strokeStyle=pe.gridLine;for(let m=t+36;m<t+n;m+=36)e.beginPath(),e.moveTo(m+.5,o),e.lineTo(m+.5,o+s),e.stroke();for(let m=o+33;m<o+s;m+=33)e.beginPath(),e.moveTo(t,m+.5),e.lineTo(t+n,m+.5),e.stroke();const r=o+72;e.beginPath();const a=260;for(let m=0;m<=a;m++){const f=m/a,g=t+8+f*(n-16),y=f*4.4%1;let M=0;if(y>.12&&y<.22)M=-8*Math.sin((y-.12)/.1*Math.PI);else if(y>=.27&&y<.31)M=10*((y-.27)/.04);else if(y>=.31&&y<.35){const b=(y-.31)/.04;M=10-62*(b<.5?b*2:(1-b)*2)}else if(y>=.35&&y<.4){const b=(y-.35)/.05;M=16*Math.sin(b*Math.PI)}else y>=.5&&y<.68&&(M=-14*Math.sin((y-.5)/.18*Math.PI));const v=r+M;m===0?e.moveTo(g,v):e.lineTo(g,v)}e.strokeStyle="rgba(155, 135, 245, 0.46)",e.lineWidth=4,e.stroke(),e.strokeStyle=pe.coolMistPearl,e.lineWidth=1.6,e.stroke();const i=o+132;e.beginPath();for(let m=0;m<=a;m++){const f=m/a,g=t+8+f*(n-16),y=(f*4.4+.85)%1,M=(y-.24)/.11,v=(y-.48)/.14,b=Math.exp(-(M*M))*20+Math.exp(-(v*v))*8,S=i-b;m===0?e.moveTo(g,S):e.lineTo(g,S)}e.strokeStyle=pe.electricIris,e.lineWidth=1.35,e.stroke();const d=O.y+236;e.strokeStyle=pe.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(t,d),e.lineTo(t+n,d),e.stroke(),e.font=`500 11px ${It}`,e.fillStyle=pe.silverLavender,e.fillText("LIME FEATURE ATTRIBUTION // XGBOOST",t,d+26);const l=O.x+336,u=148,h=d+56,p=34;e.strokeStyle="rgba(196, 181, 253, 0.46)",e.beginPath(),e.moveTo(l+.5,d+40),e.lineTo(l+.5,h+p*5+22),e.stroke(),e.font=`500 10px ${It}`,e.fillStyle="rgba(157, 154, 181, 0.82)",e.textAlign="center",e.fillText("0.00",l,h+p*5+36),e.fillText("-0.5",l-u*.5,h+p*5+36),e.fillText("+0.5",l+u*.5,h+p*5+36),e.textAlign="left",[{label:"SOFA SCORE >= 7",weight:.68},{label:"LACTATE MAX",weight:.49},{label:"AGE / ADMIT TYPE",weight:.34},{label:"CREATININE MEAN",weight:.22},{label:"GCS SCORE >= 13",weight:-.36},{label:"SPO2 STABILITY",weight:-.24}].forEach((m,f)=>{const g=h+f*p;e.strokeStyle="rgba(157, 154, 181, 0.19)",e.beginPath(),e.moveTo(t,g+7),e.lineTo(t+n,g+7),e.stroke(),e.font=`500 11px ${It}`,e.fillStyle=pe.coolMistPearl,e.textAlign="left",e.fillText(m.label,t,g+11);const y=Math.abs(m.weight)*u,M=12,v=m.weight>=0?l:l-y;e.fillStyle=m.weight>=0?"rgba(155, 135, 245, 0.36)":"rgba(110, 86, 207, 0.32)",e.fillRect(v,g+1,y,M),e.strokeStyle=m.weight>=0?pe.softVioletGlow:pe.smokedAmethyst,e.lineWidth=1.2,e.strokeRect(v+.5,g+1.5,y-1,M-1);const b=`${m.weight>=0?"+":""}${m.weight.toFixed(2)}`;e.font=`500 11px ${It}`,e.fillStyle=m.weight>=0?pe.softVioletGlow:pe.silverLavender,m.weight>=0?(e.textAlign="left",e.fillText(b,v+y+8,g+11)):(e.textAlign="right",e.fillText(b,v-8,g+11))}),e.restore()}function za(e,t,o){if(e.children!==null){for(const i of e.children)if(t.x>=i.x&&t.x<=i.x+i.w&&t.y>=i.y&&t.y<=i.y+i.h){za(i,t,o);return}return}if(e.point===null||e.depth>=o){e.point=t;return}const n=e.w/2,s=e.h/2,r=e.depth+1;e.children=[{x:e.x,y:e.y,w:n,h:s,depth:r,point:null,children:null},{x:e.x+n,y:e.y,w:n,h:s,depth:r,point:null,children:null},{x:e.x,y:e.y+s,w:n,h:s,depth:r,point:null,children:null},{x:e.x+n,y:e.y+s,w:n,h:s,depth:r,point:null,children:null}];const a=e.point;e.point=null,za(e,a,o),za(e,t,o)}function h1(e){e.save(),e.beginPath(),e.rect(O.x+1,O.y+1,O.w-2,O.h-2),e.clip(),e.font=`500 11px ${It}`,e.fillStyle=pe.silverLavender,e.fillText("POINT QUADTREE SPATIAL PARTITION",O.x+24,O.y+28),e.textAlign="right",e.fillStyle=pe.softVioletGlow,e.fillText("MAX DEPTH 5 · K-NEAREST",O.x+O.w-24,O.y+28),e.textAlign="left";const t=420,o=O.x+(O.w-t)/2,n=O.y+48;e.fillStyle="rgba(11, 11, 23, 0.78)",e.fillRect(o,n,t,t),e.strokeStyle="rgba(196, 181, 253, 0.52)",e.lineWidth=1.2,e.strokeRect(o+.5,n+.5,t-1,t-1);const s=[[.14,.18],[.24,.32],[.39,.21],[.72,.16],[.85,.28],[.64,.34],[.17,.61],[.31,.74],[.19,.84],[.81,.79],[.69,.86],[.88,.62],[.44,.43],[.49,.51],[.54,.47],[.58,.55],[.47,.61],[.61,.46],[.52,.64],[.38,.53],[.66,.59],[.42,.57]],r={x:o,y:n,w:t,h:t,depth:0,point:null,children:null},a=s.map(([c,m])=>({x:o+c*t,y:n+m*t}));for(const c of a)za(r,c,5);const i=c=>{if(!c.children)return;const m=c.x+c.w/2,f=c.y+c.h/2,g=Math.max(.24,.58-c.depth*.08);e.strokeStyle=`rgba(196, 181, 253, ${g.toFixed(2)})`,e.lineWidth=c.depth===0?1.2:1,e.beginPath(),e.moveTo(m,c.y),e.lineTo(m,c.y+c.h),e.moveTo(c.x,f),e.lineTo(c.x+c.w,f),e.stroke();for(const y of c.children)i(y)};i(r);const d=o+.51*t,l=n+.53*t,u=.175*t,h=e.createRadialGradient(d,l,6,d,l,u);h.addColorStop(0,"rgba(155, 135, 245, 0.22)"),h.addColorStop(1,"rgba(110, 86, 207, 0.05)"),e.fillStyle=h,e.beginPath(),e.arc(d,l,u,0,Math.PI*2),e.fill(),e.strokeStyle=pe.softVioletGlow,e.lineWidth=1.4,e.setLineDash([5,4]),e.beginPath(),e.arc(d,l,u,0,Math.PI*2),e.stroke(),e.setLineDash([]);let p=0;for(const c of a)Math.hypot(c.x-d,c.y-l)<=u?(p++,e.strokeStyle="rgba(236, 234, 244, 0.46)",e.lineWidth=1,e.beginPath(),e.moveTo(d,l),e.lineTo(c.x,c.y),e.stroke(),e.strokeStyle=pe.electricIris,e.lineWidth=1.3,e.beginPath(),e.arc(c.x,c.y,6,0,Math.PI*2),e.stroke(),e.fillStyle=pe.coolMistPearl,e.beginPath(),e.arc(c.x,c.y,3,0,Math.PI*2),e.fill()):(e.fillStyle="rgba(157, 154, 181, 0.78)",e.beginPath(),e.arc(c.x,c.y,3,0,Math.PI*2),e.fill());e.strokeStyle=pe.coolMistPearl,e.lineWidth=1.5,e.beginPath(),e.moveTo(d-7,l),e.lineTo(d+7,l),e.moveTo(d,l-7),e.lineTo(d,l+7),e.stroke(),e.font=`500 11px ${It}`,e.fillStyle=pe.softVioletGlow,e.fillText(`QUERY R = 1.5 KM · MATCHED: ${p} DRIVERS`,o,n+t+28),e.restore()}function m1(e){e.save(),e.beginPath(),e.rect(O.x+1,O.y+1,O.w-2,O.h-2),e.clip(),e.font=`500 11px ${It}`,e.fillStyle=pe.silverLavender,e.fillText("64-BIT SIMD MMX DATAPATH // 4×16-BIT LANES",O.x+22,O.y+28);const t=4,o=104,n=18,s=t*o+(t-1)*n,r=O.x+(O.w-s)/2,a=O.y+48,i=34;e.fillStyle="rgba(14, 15, 31, 0.9)",e.fillRect(r,a,s,i),e.strokeStyle="rgba(196, 181, 253, 0.56)",e.lineWidth=1.2,e.strokeRect(r+.5,a+.5,s-1,i-1);const d=O.y+102;e.fillRect(r,d,s,i),e.strokeRect(r+.5,d+.5,s-1,i-1);const l=["[63:48]","[47:32]","[31:16]","[15:00]"],u=O.y+172,h=44,p=O.y+248;e.fillStyle="rgba(24, 20, 44, 0.94)",e.fillRect(r,p,s,i),e.strokeStyle=pe.electricIris,e.lineWidth=1.4,e.strokeRect(r+.5,p+.5,s-1,i-1);for(let A=0;A<t;A++){const P=r+A*(o+n),C=P+o/2;if(A>0){const R=P-n/2;e.strokeStyle="rgba(157, 154, 181, 0.38)",e.lineWidth=1,e.beginPath(),e.moveTo(R,a),e.lineTo(R,a+i),e.moveTo(R,d),e.lineTo(R,d+i),e.moveTo(R,p),e.lineTo(R,p+i),e.stroke()}e.font=`500 10px ${It}`,e.fillStyle=pe.coolMistPearl,e.textAlign="center",e.fillText(`A${3-A} ${l[A]}`,C,a+21),e.fillText(`B${3-A} ${l[A]}`,C,d+21),e.fillStyle=pe.softVioletGlow,e.fillText(`OUT${3-A}`,C,p+21),e.strokeStyle="rgba(196, 181, 253, 0.54)",e.lineWidth=1.1,e.beginPath(),e.moveTo(C-18,a+i),e.lineTo(C-18,u),e.moveTo(C+18,d+i),e.lineTo(C+18,u),e.moveTo(C,u+h),e.lineTo(C,p),e.stroke(),e.fillStyle="rgba(14, 15, 31, 0.96)",e.beginPath(),e.moveTo(P+4,u),e.lineTo(P+o-4,u),e.lineTo(P+o-14,u+h),e.lineTo(P+14,u+h),e.closePath(),e.fill(),e.strokeStyle=pe.electricIris,e.lineWidth=1.3,e.stroke(),e.font=`600 11px ${It}`,e.fillStyle=pe.coolMistPearl,e.fillText(`ALU ${3-A}`,C,u+20),e.font=`500 9px ${It}`,e.fillStyle=pe.silverLavender,e.fillText("PADDW",C,u+34)}e.textAlign="left";const c=O.y+312;e.strokeStyle=pe.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(O.x+22,c),e.lineTo(O.x+O.w-22,c),e.stroke(),e.font=`500 11px ${It}`,e.fillStyle=pe.silverLavender,e.fillText("SYNCHRONOUS TIMING TRACE // 100 MHZ",O.x+22,c+24);const m=O.x+22,f=O.x+114,g=O.w-138,y=6,M=g/y;e.strokeStyle="rgba(157, 154, 181, 0.26)",e.setLineDash([3,3]);for(let A=0;A<=y;A++){const P=f+A*M;e.beginPath(),e.moveTo(P,c+40),e.lineTo(P,c+190),e.stroke()}e.setLineDash([]);const v=c+58;e.font=`500 11px ${It}`,e.fillStyle=pe.silverLavender,e.fillText("CLK",m,v+4),e.strokeStyle=pe.silverLavender,e.lineWidth=1.2,e.beginPath();for(let A=0;A<y;A++){const P=f+A*M,C=P+M*.5,R=P+M;A===0&&e.moveTo(P,v+10),e.lineTo(P,v-10),e.lineTo(C,v-10),e.lineTo(C,v+10),e.lineTo(R,v+10)}e.stroke();const b=c+100;e.fillStyle=pe.softVioletGlow,e.fillText("SIMD_EN",m,b+4),e.strokeStyle=pe.electricIris,e.lineWidth=1.4,e.beginPath(),e.moveTo(f,b+10),e.lineTo(f+M,b+10),e.lineTo(f+M,b-10),e.lineTo(f+M*5,b-10),e.lineTo(f+M*5,b+10),e.lineTo(f+g,b+10),e.stroke();const S=c+142;e.fillStyle=pe.silverLavender,e.fillText("VALID",m,S+4),e.strokeStyle=pe.softVioletGlow,e.lineWidth=1.3,e.beginPath(),e.moveTo(f,S+10),e.lineTo(f+M*2,S+10),e.lineTo(f+M*2,S-10),e.lineTo(f+M*5.4,S-10),e.lineTo(f+M*5.4,S+10),e.lineTo(f+g,S+10),e.stroke();const w=c+182;e.fillStyle=pe.coolMistPearl,e.fillText("DATA64",m,w+4);const T=["IDLE","0x4A10","0x8F2C","0xC4B5","0xECEA","SYNC"];e.strokeStyle=pe.coolMistPearl,e.lineWidth=1.25;for(let A=0;A<y;A++){const P=f+A*M,C=P+M,R=5;e.beginPath(),e.moveTo(P,w),e.lineTo(P+R,w-11),e.lineTo(C-R,w-11),e.lineTo(C,w),e.lineTo(C-R,w+11),e.lineTo(P+R,w+11),e.closePath(),e.fillStyle=A>=1&&A<=4?"rgba(155, 135, 245, 0.14)":"rgba(14, 15, 31, 0.6)",e.fill(),e.stroke(),e.font=`500 9px ${It}`,e.fillStyle=pe.coolMistPearl,e.textAlign="center",e.fillText(T[A],(P+C)/2,w+3)}e.textAlign="left",e.restore()}function f1(e){e.save(),e.beginPath(),e.rect(O.x+1,O.y+1,O.w-2,O.h-2),e.clip(),e.font=`500 11px ${It}`,e.fillStyle=pe.silverLavender,e.fillText("PERSPECTIVE TRACK SPLINE // OPENGL 3D",O.x+22,O.y+28);const t=O.y+56,o=O.x+O.w*.5,n=O.y+286;e.strokeStyle="rgba(157, 154, 181, 0.24)",e.lineWidth=1;for(let v=-6;v<=6;v++)e.beginPath(),e.moveTo(o+v*24,t),e.lineTo(o+v*84,n),e.stroke();for(let v=0;v<=6;v++){const b=Math.pow(v/6,1.7),S=t+b*(n-t);e.beginPath(),e.moveTo(O.x+20,S),e.lineTo(O.x+O.w-20,S),e.stroke()}const s=120,r=[],a=[],i=[];for(let v=0;v<=s;v++){const b=v/s*Math.PI*2,S=1+.24*Math.cos(b*2)-.16*Math.sin(b*3)+.1*Math.cos(b*4+.6),w=Math.cos(b)*S*185,T=Math.sin(b)*S*145,A=Math.sin(b*2+.5)*18,P=.01,C=1+.24*Math.cos((b+P)*2)-.16*Math.sin((b+P)*3)+.1*Math.cos((b+P)*4+.6),R=Math.cos(b+P)*C*185-w,k=Math.sin(b+P)*C*145-T,D=Math.hypot(R,k)||1,H=-k/D,z=R/D,W=(ne,$,x)=>{const L=$*.54-x*.84,B=390/($*.84+x*.54+460);return[o+ne*B,O.y+178+L*B*.85]},N=17;i.push(W(w,A,T)),r.push(W(w-H*N,A,T-z*N)),a.push(W(w+H*N,A,T+z*N))}e.strokeStyle="rgba(110, 86, 207, 0.66)",e.lineWidth=1;for(let v=0;v<s;v+=3)e.beginPath(),e.moveTo(r[v][0],r[v][1]),e.lineTo(a[v][0],a[v][1]),e.stroke();const d=(v,b,S,w=!1)=>{e.beginPath(),e.moveTo(v[0][0],v[0][1]);for(let T=1;T<v.length;T++)e.lineTo(v[T][0],v[T][1]);e.strokeStyle=b,e.lineWidth=S,w&&e.setLineDash([4,4]),e.stroke(),e.setLineDash([])};d(a,pe.coolMistPearl,1.5),d(r,pe.electricIris,1.3),d(i,"rgba(196, 181, 253, 0.56)",1,!0);const l=i[18];e.fillStyle=pe.coolMistPearl,e.beginPath(),e.arc(l[0],l[1],3.5,0,Math.PI*2),e.fill(),e.font=`500 10px ${It}`,e.fillStyle=pe.softVioletGlow,e.fillText("T1 APEX",l[0]+8,l[1]-6);const u=O.y+306;e.strokeStyle=pe.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(O.x+22,u),e.lineTo(O.x+O.w-22,u),e.stroke(),e.font=`500 11px ${It}`,e.fillStyle=pe.silverLavender,e.fillText("AERODYNAMIC SILHOUETTE PROJECTION GRID",O.x+22,u+24);const h=O.x+30,p=u+38,c=O.w-60,m=152;e.fillStyle="rgba(11, 11, 23, 0.72)",e.fillRect(h,p,c,m),e.strokeStyle="rgba(157, 154, 181, 0.30)",e.strokeRect(h+.5,p+.5,c-1,m-1),e.strokeStyle=pe.gridLine;for(let v=h+32;v<h+c;v+=32)e.beginPath(),e.moveTo(v+.5,p),e.lineTo(v+.5,p+m),e.stroke();for(let v=p+25;v<p+m;v+=25)e.beginPath(),e.moveTo(h,v+.5),e.lineTo(h+c,v+.5),e.stroke();const f=p+118,g=h+66;e.strokeStyle=pe.coolMistPearl,e.lineWidth=1.6,e.beginPath(),e.moveTo(g+10,f-6),e.lineTo(g+72,f-14),e.lineTo(g+148,f-28),e.lineTo(g+178,f-46),e.lineTo(g+216,f-48),e.lineTo(g+306,f-28),e.lineTo(g+332,f-52),e.lineTo(g+354,f-52),e.lineTo(g+346,f-10),e.lineTo(g+10,f-6),e.stroke();const y=[{cx:g+78,cy:f-18,r:22},{cx:g+294,cy:f-20,r:24}];for(const v of y)e.fillStyle="rgba(11, 11, 23, 0.9)",e.beginPath(),e.arc(v.cx,v.cy,v.r,0,Math.PI*2),e.fill(),e.strokeStyle=pe.softVioletGlow,e.lineWidth=1.4,e.stroke(),e.strokeStyle="rgba(157, 154, 181, 0.56)",e.lineWidth=1,e.beginPath(),e.arc(v.cx,v.cy,v.r*.48,0,Math.PI*2),e.stroke();[0,14,28].forEach((v,b)=>{const S=f-34-v;e.strokeStyle=b===0?pe.electricIris:"rgba(196, 181, 253, 0.54)",e.lineWidth=b===0?1.3:1,e.beginPath(),e.moveTo(h+14,S+18),e.bezierCurveTo(g+84,S+12,g+178,S-26+v*.25,h+c-14,S-14),e.stroke()}),e.restore()}const g1=[{id:"oct-3d-drusen",index:"01",title:"OCT 3D DRUSEN",subtitle:"RESUNET · DINOV3 · RPE",metaLeft:"3D VOLUMETRIC SEGMENTATION",metaRight:"MACULAR OCT · RPE LAYER",drawDiagram:d1},{id:"energy-management-system",index:"02",title:"ENERGY SYSTEM",subtitle:"FASTAPI · RABBITMQ · PHI-3",metaLeft:"DISTRIBUTED MICROSERVICES",metaRight:"TRAEFIK · AMQP · POSTGRES",drawDiagram:u1},{id:"icu-los-predictor",index:"03",title:"ICU PREDICTOR",subtitle:"MIMIC-III · XGBOOST · LIME",metaLeft:"CLINICAL LOS REGRESSION",metaRight:"MIMIC-III · LIME XAI",drawDiagram:p1},{id:"ride-sharing-app",index:"04",title:"RIDE SHARING",subtitle:"QUADTREE · SPRING · VAADIN",metaLeft:"SPATIAL PROXIMITY INDEX",metaRight:"SPRING BOOT · VAADIN UI",drawDiagram:h1},{id:"fpga-mmx-embedded",index:"05",title:"SILICON & EMBEDDED",subtitle:"VHDL MMX · MIPS · C++",metaLeft:"64-BIT SIMD VHDL CORE",metaRight:"FPGA · MIPS · C++",drawDiagram:m1},{id:"tropical-grandprix",index:"06",title:"GRAND PRIX 3D",subtitle:"C++ · OPENGL · BLENDER",metaLeft:"REAL-TIME 3D RENDERER",metaRight:"C++ · OPENGL · SHADERS",drawDiagram:f1}],Vc=512/ad;function v1(e){if(e.resolutionScale!==void 0&&Number.isFinite(e.resolutionScale))return Math.max(.5,Math.min(1,e.resolutionScale));if(e.isMobile!==void 0)return e.isMobile?Vc:1;if(typeof window<"u"){const t=window.innerWidth<768,o=typeof navigator<"u"&&navigator.maxTouchPoints>0&&(window.devicePixelRatio||1)<=1.5;if(t||o)return Vc}return 1}function y1(e=4){return Number.isFinite(e)?Math.max(1,Math.min(4,Math.floor(e))):4}function b1(e,t={}){const o=v1(t),n=y1(t.maxAnisotropy),s=document.createElement("canvas");s.width=Math.round(ad*o),s.height=Math.round(r1*o);const r=s.getContext("2d");if(!r)throw new Error(`Unable to acquire 2D context for gallery plate "${e.id}"`);const a=s.width/ho,i=s.height/Go;r.scale(a,i),l1(r,e),e.drawDiagram(r);const d=new Qs(s);d.colorSpace=sr,d.anisotropy=n,d.minFilter=$i,d.magFilter=Vr,d.needsUpdate=!0;const l=d.dispose.bind(d);return d.dispose=()=>{l(),s.width=0,s.height=0},d}function M1(e={}){const t={};for(const o of g1)t[o.id]=b1(o,e);return t}function w1(e=4){return Number.isFinite(e)?Math.max(1,Math.min(4,Math.floor(e))):4}function id(e){let t=e>>>0;return()=>{t=t+1831565813|0;let o=Math.imul(t^t>>>15,1|t);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}function S1(e,t){const o=document.createElement("canvas");o.width=e,o.height=t;const n=o.getContext("2d");if(!n)throw new Error("Unable to acquire 2D canvas context for procedural PBR texture");return{canvas:o,ctx:n}}function ei(e,t,o,{wrapS:n,wrapT:s,anisotropy:r=4,colorSpace:a=vs}){const i=new Ld(e,t,o,Nd,s0);return i.wrapS=n,i.wrapT=s,i.anisotropy=r,i.colorSpace=a,i.minFilter=$i,i.magFilter=Vr,i.generateMipmaps=!0,i.flipY=!1,i.unpackAlignment=4,i.needsUpdate=!0,i}function T1(e,{wrapS:t,wrapT:o,anisotropy:n=4,colorSpace:s=vs}){const r=new Qs(e);r.wrapS=t,r.wrapT=o,r.anisotropy=n,r.colorSpace=s,r.minFilter=$i,r.magFilter=Vr,r.generateMipmaps=!0,r.needsUpdate=!0;const a=r.dispose.bind(r);return r.dispose=()=>{a(),e.width=0,e.height=0},r}function Pn(e){return e<=0?0:e>=255?255:e|0}function Uo(e,t,o){const n=Math.max(0,Math.min(1,(o-e)/(t-e)));return n*n*(3-2*n)}function Yc(e,t,o,n){const s=t-1,r=o*2+1;let a=new Float32Array(e),i=new Float32Array(t);for(let d=0;d<n;d++){for(let u=0;u<t;u++){let h=0;for(let p=-o;p<=o;p++)h+=a[u+p&s];i[u]=h/r}const l=a;a=i,i=l}return a}function x1(e){const t=id(5351169),o=e-1,n=6,s=new Float32Array(n*e),r=new Float32Array(e);for(let p=0;p<n;p++){for(let M=0;M<e;M++)r[M]=t()*2-1;const c=Yc(r,e,9,3),m=p*e,f=t()*Math.PI*2,g=t()*Math.PI*2,y=t()*Math.PI*2;for(let M=0;M<e;M++){const v=2*Math.PI*M/e,b=.45*Math.sin(v*1+f)+.32*Math.sin(v*2+g)+.23*Math.sin(v*4+y);s[m+M]=c[M]*1.15+b*.45}}const a=new Float32Array(e);for(let p=0;p<e;p++)a[p]=t()*2-1;const i=Yc(a,e,4,3),d=new Float32Array(e),l=[{freq:3,amp:.34,phase:.4},{freq:7,amp:.24,phase:1.9},{freq:13,amp:.16,phase:3.1},{freq:21,amp:.11,phase:.8},{freq:31,amp:.07,phase:2.5}];for(let p=0;p<e;p++){const c=2*Math.PI*p/e;let m=0;for(const f of l)m+=f.amp*Math.sin(c*f.freq+f.phase);d[p]=m*.72+i[p]*.85}const u=new Int32Array(n);for(let p=0;p<n;p++)u[p]=(t()*e|0)&o;const h=new Float32Array(e*e);for(let p=0;p<e;p++){const c=p*e,m=2*Math.PI*p/e,f=d[p],g=.5+.5*Math.sin(m*2+.3),y=.5+.5*Math.cos(m*3+1.4),M=.5+.5*Math.sin(m*5+2.6),v=.5+.5*Math.cos(m*8+.9),b=.5+.5*Math.sin(m*11+4.1),S=.5+.5*Math.cos(m*15+2.2),w=1/(g+y+M+v+b+S),T=u[0],A=u[1],P=u[2],C=u[3],R=u[4],k=u[5];for(let D=0;D<e;D++){const H=(g*s[0*e+(D+T&o)]+y*s[1*e+(D+A&o)]+M*s[2*e+(D+P&o)]+v*s[3*e+(D+C&o)]+b*s[4*e+(D+R&o)]+S*s[5*e+(D+k&o)])*w;h[c+D]=f*.68+H*.32}}return h}function A1(e,t,o){const n=new Uint8Array(t*t*4),s=t-1,r=.08,a=.36;for(let i=0;i<t;i++){const d=i*t,l=(i-1&s)*t,u=(i+1&s)*t,h=(t-1-i)*t;for(let p=0;p<t;p++){const c=p-1&s,m=p+1&s,f=(e[d+m]-e[d+c])*r,g=(e[u+p]-e[l+p])*a,y=1/Math.sqrt(f*f+g*g+1),M=-f*y,v=-g*y,b=y,S=(h+p)*4;n[S]=Pn(128+M*127),n[S+1]=Pn(128+v*127),n[S+2]=Pn(128+b*127),n[S+3]=255}}return ei(n,t,t,{wrapS:er,wrapT:er,anisotropy:o,colorSpace:vs})}function C1(e,t,o){const s=new Uint8Array(262144),r=t-1,a=.68,i=.32;for(let d=0;d<256;d++){const l=d*2&r,u=l+1&r,h=l*t,p=u*t,m=(.5+.5*Math.sin(2*Math.PI*2*d/256+.8)-.5)*.2,f=(255-d)*256;for(let g=0;g<256;g++){const y=g*2&r,M=y+1&r,v=(e[h+y]+e[h+M]+e[p+y]+e[p+M])*.25,b=Math.max(0,Math.min(1,.5+v*.35+m)),S=Pn((a+b*i)*255),w=(f+g)*4;s[w]=S,s[w+1]=S,s[w+2]=S,s[w+3]=255}}return ei(s,256,256,{wrapS:er,wrapT:er,anisotropy:o,colorSpace:vs})}function P1(e=512,t=4){const{canvas:o,ctx:n}=S1(e,e),s=id(12667905);n.fillStyle="rgb(10, 10, 10)",n.fillRect(0,0,e,e),n.strokeStyle="rgb(22, 22, 22)",n.lineWidth=1,n.beginPath();for(let h=0;h<e;h+=32)n.moveTo(h+.5,0),n.lineTo(h+.5,e),n.moveTo(0,h+.5),n.lineTo(e,h+.5);n.stroke();const r=(h,p,c,m,f)=>{for(let g=-e;g<=e;g+=e)if(!(m+g<0||p+g>e))for(let y=-e;y<=e;y+=e)c+y<0||h+y>e||f(y,g)},a=[{x:24,y:24,w:120,h:96,c:16},{x:296,y:40,w:168,h:112,c:20},{x:56,y:280,w:156,h:140,c:18},{x:320,y:312,w:144,h:132,c:16}];n.fillStyle="rgb(30, 30, 30)",n.strokeStyle="rgb(76, 76, 76)",n.lineWidth=1.35;for(const h of a)n.beginPath(),n.moveTo(h.x+h.c,h.y),n.lineTo(h.x+h.w,h.y),n.lineTo(h.x+h.w,h.y+h.h-h.c),n.lineTo(h.x+h.w-h.c,h.y+h.h),n.lineTo(h.x,h.y+h.h),n.lineTo(h.x,h.y+h.c),n.closePath(),n.fill(),n.stroke();const i=(h,p,c,m,f)=>{n.strokeStyle=`rgb(${f}, ${f}, ${f})`,n.lineWidth=m,n.lineJoin="miter",n.lineCap="square";let g=1/0,y=1/0,M=-1/0,v=-1/0;for(let w=0;w<h.length;w++){const[T,A]=h[w];T<g&&(g=T),A<y&&(y=A),T>M&&(M=T),A>v&&(v=A)}const b=(p-1)*c/2,S=(w,T)=>{r(w-4,T-4,w+4,T+4,(A,P)=>{n.fillStyle="rgb(236, 236, 236)",n.beginPath(),n.arc(w+A,T+P,3.6,0,Math.PI*2),n.fill(),n.fillStyle="rgb(6, 6, 6)",n.beginPath(),n.arc(w+A,T+P,1.5,0,Math.PI*2),n.fill()})};for(let w=0;w<p;w++){const T=w*c-b,A=m;r(g+T-A,y+T-A,M+T+A,v+T+A,(D,H)=>{n.beginPath();for(let z=0;z<h.length;z++){const[W,N]=h[z],ne=W+T+D,$=N+T+H;z===0?n.moveTo(ne,$):n.lineTo(ne,$)}n.stroke()});const[P,C]=h[0],[R,k]=h[h.length-1];S(P+T,C+T),S(R+T,k+T)}};i([[48,80],[160,80],[208,128],[208,240],[256,288],[384,288]],5,6,2.1,224),i([[80,448],[80,336],[128,288],[128,192],[176,144],[304,144]],4,5.5,1.8,198),i([[368,48],[368,144],[416,192],[416,368],[368,416],[240,416]],4,5.5,1.75,206),i([[16,208],[96,208],[128,240],[128,256],[288,256],[336,208],[480,208]],3,5,1.5,178),i([[240,-32],[240,48],[272,80],[272,176]],3,5,1.4,172),i([[-32,384],[48,384],[80,352],[192,352],[224,384],[224,480]],3,5,1.4,172);const d=(h,p,c,m)=>{n.fillStyle="rgb(36, 36, 36)",n.fillRect(h-c,p-c,c*2,c*2),n.strokeStyle="rgb(118, 118, 118)",n.lineWidth=1.3,n.strokeRect(h-c,p-c,c*2,c*2);const f=c*.48;n.fillStyle="rgb(190, 190, 190)",n.fillRect(h-f,p-f,f*2,f*2),n.fillStyle="rgb(242, 242, 242)";const g=c*1.44,y=g/Math.max(1,m-1);for(let M=0;M<m;M++){const v=-g/2+M*y;n.fillRect(h+v-2.2,p-c-6,4.4,8),n.fillRect(h+v-2.2,p+c-2,4.4,8),n.fillRect(h-c-6,p+v-2.2,8,4.4),n.fillRect(h+c-2,p+v-2.2,8,4.4)}};d(104,80,26,6),d(384,384,30,7);const l=336,u=96;n.strokeStyle="rgb(94, 94, 94)",n.lineWidth=1.1,n.strokeRect(l-10,u-10,84,84);for(let h=0;h<6;h++)for(let p=0;p<6;p++){const c=l+p*12.5,m=u+h*12.5;n.fillStyle=(p+h)%3===0?"rgb(236, 236, 236)":"rgb(190, 190, 190)",n.beginPath(),n.arc(c,m,2.4,0,Math.PI*2),n.fill()}for(let h=0;h<42;h++){const p=16+(s()*30|0)*16,c=16+(s()*30|0)*16,m=2.8+s()*1.3;n.fillStyle="rgb(220, 220, 220)",n.beginPath(),n.arc(p,c,m,0,Math.PI*2),n.fill(),n.fillStyle="rgb(6, 6, 6)",n.beginPath(),n.arc(p,c,m*.42,0,Math.PI*2),n.fill()}return T1(o,{wrapS:er,wrapT:er,anisotropy:t,colorSpace:vs})}function E1(e=512,t=256,o=4){const n=new Uint8Array(e*t*4);let s=2654435769;const r=()=>(s^=s<<13,s^=s>>>17,s^=s<<5,(s>>>0&65535)/65535),a=64,i=32,d=new Float32Array(a*i);for(let _=0;_<d.length;_++)d[_]=r();const l=(_,oe)=>{const Ue=(_%a+a)%a,Ye=(oe%i+i)%i,Me=Ue|0,ce=Ye|0,ze=(Me+1)%a,Q=(ce+1)%i,Ce=Ue-Me,De=Ye-ce,Ge=Ce*Ce*(3-2*Ce),et=De*De*(3-2*De),gt=ce*a,he=Q*a,de=d[gt+Me],ge=d[gt+ze],Pe=d[he+Me],We=d[he+ze],ve=de+(ge-de)*Ge,je=Pe+(We-Pe)*Ge;return ve+(je-ve)*et},u=(_,oe)=>l(_*.055,oe*.085)*.52+l(_*.13+17.3,oe*.19+9.1)*.3+l(_*.29+41.7,oe*.39+23.4)*.18,h=new Float32Array(e),p=new Float32Array(e),c=new Float32Array(e),m=new Float32Array(e),f=new Float32Array(e),g=new Float32Array(e),y=new Float32Array(e),M=new Float32Array(e),v=new Float32Array(e),b=new Float32Array(e),S=new Float32Array(e),w=new Float32Array(e),T=new Float32Array(e),A=new Float32Array(e),P=new Float32Array(e),C=new Float32Array(t);let R=1;for(let _=0;_<e;_++){const oe=.9+.2*r();R=R*.55+oe*.45,A[_]=R}const k=1/(e-1);for(let _=0;_<e;_++){const oe=_*k,Ue=oe-.5,Ye=Ue*Ue;P[_]=Uo(.015,.11,oe)*(1-Uo(.89,.985,oe));const Me=-64*Ye,ce=Math.exp(-Ye/.0085),ze=22*ce,Q=Math.abs(Ue)-.16,Ce=Math.exp(-(Q*Q)/.016),De=1.6*Math.sin(oe*Math.PI*5+.5)+.9*Math.sin(oe*Math.PI*11+1.9)+(l(_*.09,2.4)-.5)*2.1,Ge=oe-.355,et=oe-.445,gt=oe-.518,he=oe-.625,de=oe-.265,ge=9.5*Math.exp(-(Ge*Ge)/85e-5),Pe=16.5*Math.exp(-(et*et)/.0022),We=20.5*Math.exp(-(gt*gt)/.0014),ve=12*Math.exp(-(he*he)/.0013),je=4*Math.exp(-(de*de)/75e-5),nt=(l(_*.08+5.1,14.2)-.5)*1.9,st=Math.min(28,ge+Pe+We+ve+je),Ae=72+Me+ze+De,ye=(10.5+4*Math.exp(-((oe-.13)*(oe-.13))/.055))*(1-.78*ce),He=(14.5+4.5*Ce)*(1-.74*ce),X=(11.5+2.5*Ce)*(1-.68*ce),se=(9.5+1.5*Ce)*(1-.6*ce),ae=6.5*(1-.35*ce);h[_]=Ae,p[_]=h[_]+ye,c[_]=p[_]+He*.82,m[_]=c[_]+X*.85,f[_]=m[_]+se+ae*.45-st*.16,b[_]=Math.max(.2,1-.76*ce),S[_]=Math.max(.24,1-.66*ce);const we=174-10*Ye+.85*Math.sin(oe*Math.PI*4+.3)+(l(_*.06,22.8)-.5)*1.4;v[_]=we,M[_]=we-2.6-st+nt*(.45+.55*Math.min(1,st/10)),y[_]=M[_]-(8.8-1.5*Math.min(1,st/24))+nt*.25,g[_]=y[_]-5.2,w[_]=st>1.2?Math.min(1,st/14):0}for(let _=1;_<e-1;_++)T[_]=Math.min(1,Math.abs(M[_+1]-M[_-1])*.42);for(let _=0;_<t;_++)C[_]=Uo(8,30,_)*(1-Uo(t-30,t-4,_));const D=18,H=16,z=D+H,W=new Float32Array(z),N=new Float32Array(z),ne=new Float32Array(z),$=new Float32Array(z),x=new Float32Array(z),le=new Float32Array(z),Z=new Float32Array(z),L=new Float32Array(z),E=new Float32Array(z);for(let _=0;_<z;_++){const oe=_>=D,Ue=oe?_-D:_,Ye=oe?H:D,Me=(r()-.5)*.65,ce=28+(Ue+.5+Me)/Ye*(e-56),ze=Math.max(0,Math.min(e-1,Math.round(ce))),Q=v[ze],Ce=oe?13+r()*14:6.5+r()*6.5,De=oe?6.5+r()*6:3.4+r()*3,Ge=oe?Q+26+r()*20:Q+9.5+r()*11;W[_]=ce,N[_]=Ge,ne[_]=1/(Ce*Ce),$[_]=1/(De*De),Z[_]=ce-Ce*1.25,L[_]=ce+Ce*1.25,x[_]=Ge-De*1.25,le[_]=Ge+De*1.25,E[_]=oe?.85+r()*.14:.72+r()*.2}const B=1/(1.8*1.8),U=11*(1.8*1.8),V=1/(5.2*5.2),q=11*(5.2*5.2),ee=1/(5.8*5.8),fe=11*(5.8*5.8),te=1/(4.8*4.8),J=11*(4.8*4.8),Y=1/(3.8*3.8),ue=11*(3.8*3.8),Re=1/(2.8*2.8),Fe=11*(2.8*2.8),I=1/(1.45*1.45),qe=11*(1.45*1.45),Qe=1/(1.65*1.65),ht=11*(1.65*1.65),xe=1/9,rt=99,Oe=1/(1.5*1.5),ut=11*(1.5*1.5),Je=1/42;for(let _=0;_<t;_++){const oe=C[_],Ue=.92+.08*Math.sin(_*1.65+.4),Ye=(t-1-_)*e,Me=[];for(let Q=0;Q<z;Q++)_>=x[Q]&&_<=le[Q]&&Me.push(Q);const ce=Me.length;let ze=1;for(let Q=0;Q<e;Q++){const Ce=oe*P[Q],De=(Ye+Q)*4;if(Ce<=.002){n[De]=14,n[De+1]=16,n[De+2]=24,n[De+3]=0;continue}const Ge=h[Q],et=p[Q],gt=c[Q],he=m[Q],de=f[Q],ge=g[Q],Pe=y[Q],We=M[Q],ve=v[Q],je=_-Ge,nt=_-et,st=_-gt,Ae=_-he,ye=_-de,He=_-ge,X=_-Pe,se=_-We,ae=_-ve,we=je*je,$e=nt*nt,ke=st*st,Xe=Ae*Ae,yt=ye*ye,dt=He*He,Le=X*X,ie=se*se,mt=ae*ae,Ze=we<U?Math.exp(-we*B):0,pt=we<q?Math.exp(-((je-2.4)*(je-2.4))*V)*b[Q]:0,j=$e<fe?Math.exp(-$e*ee)*S[Q]:0,Se=ke<J?Math.exp(-ke*te):0,Ve=Xe<ue?Math.exp(-Xe*Y):0,Ke=yt<Fe?Math.exp(-yt*Re):0,St=dt<qe?Math.exp(-dt*I):0,Qt=Le<ht?Math.exp(-Le*Qe):0,bt=ie<rt?Math.exp(-ie*xe):0,Mt=mt<ut?Math.exp(-mt*Oe):0;let at=.5;_>Ge-3&&_<246&&(at=u(Q,_));const $t=.74+.26*(Math.sin(je*1.85+at*2.2)*Ue),xt=w[Q];let Xt=0;xt>0&&_>We&&_<ve&&(Xt=Uo(We+.5,We+4,_)*(1-Uo(ve-2,ve+.2,_))*xt*(.28+.42*at));let Lt=0;_>Ge-2&&_<de+4&&(Lt=Uo(Ge-1,Ge+4,_)*(1-Uo(de-.5,de+4,_)));let Ut=0;_>de-1&&_<ge+2&&(Ut=Uo(de,de+5,_)*(1-Uo(ge-3.5,ge+1.5,_)));const Kt=1-.44*Ve;let _t=0,nn=0;if(_>ve-.5){const Be=_-ve,Et=Math.exp(-Be*Je),No=1-Uo(208,248,_),rn=Math.exp(-Be*.22)*.35,Xo=.22+.92*at;let jo=0;for(let Zn=0;Zn<ce;Zn++){const Mn=Me[Zn];if(Q<Z[Mn]||Q>L[Mn])continue;const Qr=Q-W[Mn],Kr=_-N[Mn],Jr=Qr*Qr*ne[Mn]+Kr*Kr*$[Mn];if(Jr<1.38){const oi=(at-.5)*.36,ni=Math.sqrt(Math.max(0,Jr))+oi,ea=(1-Uo(.24,.96,ni))*E[Mn];ea>jo&&(jo=ea)}}const lr=1-.28*xt-.22*T[Q],ti=1-jo*.88;_t=Et*No*(rn+Xo*.62)*ti*lr,nn=Et*No*jo}const io=r(),sn=r(),ar=r(),Dn=.58+.86*(io*sn*.42+ar*.58),jn=(ze*.3+Dn*.7)*A[Q];ze=Dn;const ir=Ze*.92+Qt*1.18+bt*1.12+St*.4+Mt*.5,be=Math.min(1,ir*jn),ft=(pt*.78*$t+j*.36*Kt+Se*.58*$t+Ke*.62+Lt*(.28+.16*at)*Kt)*(1-Ut*.88),Rt=Ut*(.048+.042*at)*Dn,po=Math.min(1,(ft+Rt)*jn),zt=Math.min(1,Xt*jn),Lo=Math.min(1,_t*(.78+.44*Dn)),oo=Math.min(1,Math.max(be*.98,po*.8+Lo*.64+zt*.38));let Ft=14,Vt=16,Bt=24;if(oo<.36){const Be=oo/.36;Ft=14+Be*76,Vt=16+Be*79,Bt=24+Be*90}else if(oo<.72){const Be=(oo-.36)/.36;Ft=90+Be*94,Vt=95+Be*91,Bt=114+Be*86}else{const Be=(oo-.72)/.28;Ft=184+Be*52,Vt=186+Be*48,Bt=200+Be*44}const lo=Math.min(.18,bt*.16);if(lo>.002&&(Ft=Ft*(1-lo)+128*lo,Vt=Vt*(1-lo)+98*lo,Bt=Bt*(1-lo)+216*lo),zt>.01){const Be=Math.min(.55,zt*.75);Ft=Ft*(1-Be)+46*Be,Vt=Vt*(1-Be)+37*Be,Bt=Bt*(1-Be)+74*Be}if(nn>.02){const Be=1-Math.min(.9,nn*.9);Ft*=Be,Vt*=Be,Bt*=Be}const Yo=Math.min(1,be*.96+po*.74+Lo*.68+zt*.54+Ut*.16);n[De]=Pn(Ft),n[De+1]=Pn(Vt),n[De+2]=Pn(Bt),n[De+3]=Pn(Yo*Ce*255)}}return ei(n,e,t,{wrapS:Js,wrapT:Js,anisotropy:o,colorSpace:sr})}function k1(e=64){const t=new Uint8Array(e*e*4),o=(e-1)/2,n=1/(e*.48),s=n*n;for(let r=0;r<e;r++){const a=r-o,i=a*a,d=r*e;for(let l=0;l<e;l++){const u=l-o,h=(u*u+i)*s;let p=0;if(h<1){const m=Math.sqrt(h),f=Math.exp(-h*18),g=Math.pow(1-m,2.4)*.65,y=1-Uo(.84,1,m);p=Math.min(1,(f+g)*y)}const c=(d+l)*4;t[c]=255,t[c+1]=255,t[c+2]=255,t[c+3]=Pn(p*255)}}return ei(t,e,e,{wrapS:Js,wrapT:Js,anisotropy:1,colorSpace:sr})}function I1(e=4){const t=w1(e),o=512,n=x1(o);return{brushedNormal:A1(n,o,t),brushedRoughness:C1(n,o,t),circuitBump:P1(512,t),octSlice:E1(512,256,t),particle:k1(64)}}function _1(e=4){return Number.isFinite(e)?Math.max(1,Math.min(4,Math.floor(e))):4}function R1(e,t){e.initTexture(t.brushedNormal),e.initTexture(t.brushedRoughness),e.initTexture(t.circuitBump),e.initTexture(t.octSlice),e.initTexture(t.particle);for(const o of Object.values(t.panelTextures))e.initTexture(o)}function F1(e=4,t={}){const o=_1(e),n=I1(o),s={maxAnisotropy:o,isMobile:t.isMobile,resolutionScale:t.resolutionScale},r=M1(s),a={...n,panelTextures:r,dispose(){n.brushedNormal.dispose(),n.brushedRoughness.dispose(),n.circuitBump.dispose(),n.octSlice.dispose(),n.particle.dispose();for(const i of Object.values(r))i.dispose()}};return t.renderer&&R1(t.renderer,a),a}const Ea=45,D1=30,Fs=.032,xi=16;function Hr(e){return e<0?0:e>1?1:e}function Ds(e,t,o){const n=t-e;if(n===0)return o>=t?1:0;const s=Hr((o-e)/n);return s*s*(3-2*s)}function Hi(e,t,o){const n=t-e;if(n===0)return o>=t?1:0;const s=Hr((o-e)/n);return s*s*s*(s*(s*6-15)+10)}function Ct(e,t,o){return e+(t-e)*o}function Xc(e,t,o,n){n.x=Ct(e.x,t.x,o),n.y=Ct(e.y,t.y,o),n.z=Ct(e.z,t.z,o),n.lookX=Ct(e.lookX,t.lookX,o),n.lookY=Ct(e.lookY,t.lookY,o),n.lookZ=Ct(e.lookZ,t.lookZ,o)}function ka(e,t,o,n,s){switch(e){case 0:{const r=Hi(.06,.21,t);n?(s.x=0,s.y=Ct(.15,.28,r)+Math.sin(o*.45)*.02,s.z=Ct(6.4,7.1,r)):(s.x=Ct(0,.2,r),s.y=Ct(.12,.22,r)+Math.sin(o*.45)*.025,s.z=Ct(6.85,7.45,r)),s.lookX=0,s.lookY=n?.08:.04,s.lookZ=0;return}case 1:{const r=Ds(fo[0],fo[1],t);s.x=0,s.y=.05,s.z=n?Ct(8.4,8.1,r):Ct(7.25,7.05,r),s.lookX=0,s.lookY=n?.05:0,s.lookZ=0;return}case 2:{const r=Ds(fo[1],fo[2],t);s.x=n?Ct(-.18,.18,r):Ct(-.42,.42,r),s.y=n?Ct(1.22,1.8,r):Ct(.92,1.68,r),s.z=n?Ct(6.8,6.3,r):Ct(5.95,5.45,r),s.lookX=n?0:.12,s.lookY=n?-.1:.06,s.lookZ=0;return}case 3:{const r=Ds(fo[2],fo[3],t);s.x=n?Ct(.24,-.18,r):0,s.y=n?2.1:2.18,s.z=n?9.5:7.35,s.lookX=n?0:-.52,s.lookY=n?-.4:-.2,s.lookZ=0;return}case 4:{const r=Ds(fo[3],fo[4],t);s.x=0,s.y=n?.18:Ct(.08,.16,r),s.z=n?7.6:Ct(6.85,6.55,r),s.lookX=n?0:.14,s.lookY=n?.12:.02,s.lookZ=0;return}case 5:{const r=Ds(fo[4],fo[5],t),a=Math.sin((1-r)*Math.PI*.5)*.45;s.x=a,s.y=Ct(-.12,.22,r),s.z=n?Ct(8.4,8.8,r):Ct(7.1,7.6,r),s.lookX=0,s.lookY=n?-.3:-.26,s.lookZ=0;return}default:{const r=Ds(fo[5],1,t);s.x=0,s.y=n?1.55:Ct(1.05,.62,r),s.z=n?7.5:Ct(6,5.4,r),s.lookX=0,s.lookY=n?-.35:-.02,s.lookZ=0;return}}}function Ia(){return new Promise(e=>{if(typeof document<"u"&&document.hidden){window.setTimeout(e,0);return}window.requestAnimationFrame(()=>e())})}class jc{constructor(t,o={}){Ee(this,"canvas");Ee(this,"callbacks");Ee(this,"scene",new n0);Ee(this,"camera",new Bd(42,1,.1,80));Ee(this,"raycaster",new Od);Ee(this,"pointerNdc",new F);Ee(this,"hitScratch",[]);Ee(this,"pointer",{x:0,y:0,smoothX:0,smoothY:0,active:!1});Ee(this,"renderer",null);Ee(this,"renderTarget",null);Ee(this,"composer",null);Ee(this,"renderPass",null);Ee(this,"bloomPass",null);Ee(this,"transitionPostPass",null);Ee(this,"outputPass",null);Ee(this,"studioRig",null);Ee(this,"textures",null);Ee(this,"assemblies",[]);Ee(this,"sceneAssemblies",[]);Ee(this,"bridgeAssembly",null);Ee(this,"onlyChudsAssembly",null);Ee(this,"galleryAssembly",null);Ee(this,"capturedIsMobile",null);Ee(this,"interactiveMeshes",[]);Ee(this,"progress",0);Ee(this,"targetProgress",0);Ee(this,"progressVelocity",0);Ee(this,"scrollVelocity",0);Ee(this,"lastReportedProgress",-1);Ee(this,"lastReportedVelocity",-1);Ee(this,"elapsedTime",0);Ee(this,"lastTimestamp",0);Ee(this,"rafId",0);Ee(this,"paused",!1);Ee(this,"disposed",!1);Ee(this,"initialized",!1);Ee(this,"renderNeeded",!0);Ee(this,"isMobile",!1);Ee(this,"viewportWidth",0);Ee(this,"viewportHeight",0);Ee(this,"currentDpr",0);Ee(this,"canvasRect",null);Ee(this,"bloomEnabled",!0);Ee(this,"qualityTier",0);Ee(this,"currentFps",60);Ee(this,"frameDeltaRing",new Float64Array(Ea));Ee(this,"frameRingIndex",0);Ee(this,"frameRingCount",0);Ee(this,"frameDeltaSum",0);Ee(this,"hoverRaycastPending",!1);Ee(this,"pointerHoveredIndex",-1);Ee(this,"pointerHoveredProjectId",null);Ee(this,"uiHoveredIndex",-1);Ee(this,"onlyChudsHoveredIndex",-1);Ee(this,"currentPose",{x:0,y:.12,z:6.85,lookX:0,lookY:.04,lookZ:0});Ee(this,"blendPoseScratch",{x:0,y:.12,z:6.85,lookX:0,lookY:.04,lookZ:0});Ee(this,"cameraLookCurrent",new me(0,0,0));Ee(this,"handlePointerLeave",()=>{this.hoverRaycastPending=!1,this.clearPointerHover()});Ee(this,"handleCanvasClick",t=>{var n,s;if(this.disposed||!this.galleryAssembly||this.progress<ha||this.progress>ma)return;const o=this.pickGalleryPanelAtClient(t.clientX,t.clientY);o&&((s=(n=this.callbacks).onPanelSelect)==null||s.call(n,o.projectId))});this.canvas=t,this.callbacks=o,this.isMobile=typeof window<"u"&&window.innerWidth<768,this.camera.position.set(0,this.isMobile?.15:.12,this.isMobile?6.4:6.85),this.camera.lookAt(0,0,0)}static isWebGLAvailable(){try{const t=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(t.getContext("webgl2")||t.getContext("webgl")))}catch{return!1}}async init(){var T,A,P,C,R,k,D,H,z,W;if(this.initialized||this.disposed)return;const t=Math.max(1,this.canvas.clientWidth||window.innerWidth),o=Math.max(1,this.canvas.clientHeight||window.innerHeight);this.isMobile=window.innerWidth<768;const n=this.computeTargetDpr();Kc.enabled=!0;const s=new zd({canvas:this.canvas,antialias:!1,powerPreference:"high-performance",alpha:!1});if(s.outputColorSpace=sr,s.toneMapping=Jc,s.toneMappingExposure=1.12,s.setPixelRatio(n),s.setSize(t,o,!1),s.shadowMap.enabled=!1,this.renderer=s,(A=(T=this.callbacks).onLoadProgress)==null||A.call(T,15,"Renderer"),await Ia(),this.disposed||(this.studioRig=s1(s,this.scene),(C=(P=this.callbacks).onLoadProgress)==null||C.call(P,40,"Studio PMREM"),await Ia(),this.disposed)||(this.textures=F1(),(k=(R=this.callbacks).onLoadProgress)==null||k.call(R,65,"Procedural PBR & Gallery Plates"),await Ia(),this.disposed))return;const r=Sh(this.textures),a=Lp(this.textures),i=Bm(this.textures),d=hf(this.textures),l=qm(this.textures),u=oh(this.textures),h=ch(this.textures),p=jf(this.textures);this.onlyChudsAssembly=l,this.galleryAssembly=u,this.interactiveMeshes=u.getInteractiveMeshes(),this.sceneAssemblies=[r,a,i,d,l,u,h],this.bridgeAssembly=p,this.assemblies=[r,a,i,d,l,u,h,p];for(let N=0;N<this.assemblies.length;N++)this.scene.add(this.assemblies[N].group);const c=Math.max(1,Math.floor(t*n)),m=Math.max(1,Math.floor(o*n));let f;try{const N=s.getContext(),ne=s.capabilities.isWebGL2?s.extensions.has("EXT_color_buffer_float"):s.extensions.has("EXT_color_buffer_half_float"),$=s.capabilities.isWebGL2&&Number(N.getParameter(N.MAX_SAMPLES))||0,x=ne?Ir:s0,le=s.capabilities.isWebGL2&&!this.isMobile&&ne?Math.min(4,$):0,Z=new kr(c,m,{type:x,samples:le});f=new Vl(s,Z),this.renderTarget=Z}catch{this.renderTarget=null,f=new Vl(s)}const g=new up(this.scene,this.camera),y=Math.max(1,Math.floor(c*.5)),M=Math.max(1,Math.floor(m*.5)),v=new or(new F(y,M),.24,.42,.88),b=v.setSize.bind(v);v.setSize=(N,ne)=>{const $=Math.max(1,Math.floor(N*.5)),x=Math.max(1,Math.floor(ne*.5));v.resolution.set($,x),b($,x)};const S=Qf(),w=new dp;if(f.addPass(g),f.addPass(v),f.addPass(S),f.addPass(w),this.composer=f,this.renderPass=g,this.bloomPass=v,this.transitionPostPass=S,this.outputPass=w,this.canvas.addEventListener("pointerleave",this.handlePointerLeave),this.canvas.addEventListener("click",this.handleCanvasClick),(H=(D=this.callbacks).onLoadProgress)==null||H.call(D,85,"3D Assemblies"),await Ia(),!this.disposed){this.resize(),p.captureKeyframes(this.sceneAssemblies,this.isMobile),this.capturedIsMobile=this.isMobile,this.prewarmTexturesAndShaders(s),this.updateCamera(this.progress,this.isMobile),this.studioRig.updateAtmosphere(this.scene,this.progress,this.elapsedTime);for(let N=0;N<this.assemblies.length;N++)this.assemblies[N].update(this.progress,0,this.pointer,this.isMobile);this.renderNeeded=!0,this.renderFrame(),this.initialized=!0,(W=(z=this.callbacks).onLoadProgress)==null||W.call(z,100,"Ready"),this.paused||this.startLoop()}}setProgress(t){this.setTargetProgress(t,!0)}setTargetProgress(t,o=!1){var s,r;const n=Hr(Number.isFinite(t)?t:0);if(this.targetProgress=n,o){const a=this.progress;this.progress=n,this.progressVelocity=0,this.scrollVelocity=0,this.renderNeeded=!0,this.syncHoverWindows(a,n),this.lastReportedProgress=this.progress,this.lastReportedVelocity=0,(r=(s=this.callbacks).onProgressUpdate)==null||r.call(s,this.progress,0);return}(Math.abs(n-this.progress)>1e-5||Math.abs(this.progressVelocity)>1e-4)&&(this.renderNeeded=!0)}setPointer(t,o,n){const s=Number.isFinite(t)?Math.max(-1,Math.min(1,t)):0,r=Number.isFinite(o)?Math.max(-1,Math.min(1,o)):0,a=s!==this.pointer.x||r!==this.pointer.y||n!==this.pointer.active;if(this.pointer.x=s,this.pointer.y=r,this.pointer.active=n,a&&(this.renderNeeded=!0),!n){this.hoverRaycastPending=!1,this.clearPointerHover();return}a&&this.progress>=ha&&this.progress<=ma&&(this.hoverRaycastPending=!0)}setHoveredPanelFromUI(t){if(this.uiHoveredIndex=t,this.renderNeeded=!0,!this.galleryAssembly)return;const o=t>=0?t:this.pointerHoveredIndex;this.galleryAssembly.setHoveredIndex(o)}setHoveredOnlyChudsNode(t){this.onlyChudsHoveredIndex=t,this.renderNeeded=!0,this.onlyChudsAssembly&&this.onlyChudsAssembly.setHoveredNode(t)}resize(){if(this.disposed||!this.renderer)return;const t=Math.max(1,this.canvas.clientWidth||window.innerWidth),o=Math.max(1,this.canvas.clientHeight||window.innerHeight);this.isMobile=window.innerWidth<768;const n=this.computeTargetDpr();if(this.canvasRect=this.canvas.getBoundingClientRect(),!(t===this.viewportWidth&&o===this.viewportHeight&&n===this.currentDpr)){if(this.viewportWidth=t,this.viewportHeight=o,this.currentDpr=n,this.camera.aspect=t/o,this.camera.fov=this.isMobile?48:42,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(n),this.renderer.setSize(t,o,!1),this.composer&&(this.composer.setPixelRatio(n),this.composer.setSize(t,o)),this.initialized&&this.bridgeAssembly&&this.capturedIsMobile!==this.isMobile){this.bridgeAssembly.captureKeyframes(this.sceneAssemblies,this.isMobile);for(let s=0;s<this.assemblies.length;s++)this.assemblies[s].update(this.progress,this.elapsedTime,this.pointer,this.isMobile);this.capturedIsMobile=this.isMobile}this.renderNeeded=!0}}setPaused(t){var o,n;if(this.paused=t,t){this.rafId!==0&&(window.cancelAnimationFrame(this.rafId),this.rafId=0);const s=this.progress,r=this.progress!==this.targetProgress||this.progressVelocity!==0||this.scrollVelocity!==0;this.progress=this.targetProgress,this.progressVelocity=0,this.scrollVelocity=0,r&&(this.syncHoverWindows(s,this.progress),this.renderNeeded=!0,(Math.abs(this.progress-this.lastReportedProgress)>1e-6||Math.abs(this.scrollVelocity-this.lastReportedVelocity)>1e-4)&&(this.lastReportedProgress=this.progress,this.lastReportedVelocity=0,(n=(o=this.callbacks).onProgressUpdate)==null||n.call(o,this.progress,0)));return}this.initialized&&!this.disposed&&this.rafId===0&&(this.lastTimestamp=performance.now(),this.renderNeeded=!0,this.startLoop())}getFPS(){return this.currentFps}dispose(){var t,o,n,s,r,a,i,d,l;if(!this.disposed){this.disposed=!0,this.rafId!==0&&(window.cancelAnimationFrame(this.rafId),this.rafId=0),this.canvas.removeEventListener("pointerleave",this.handlePointerLeave),this.canvas.removeEventListener("click",this.handleCanvasClick),this.canvas.style.cursor="";for(let u=0;u<this.assemblies.length;u++)this.scene.remove(this.assemblies[u].group),this.assemblies[u].dispose();this.assemblies=[],this.sceneAssemblies=[],this.bridgeAssembly=null,this.onlyChudsAssembly=null,this.galleryAssembly=null,this.capturedIsMobile=null,this.interactiveMeshes=[],(t=this.studioRig)==null||t.dispose(),this.studioRig=null,(o=this.textures)==null||o.dispose(),this.textures=null,(n=this.renderPass)==null||n.dispose(),(s=this.bloomPass)==null||s.dispose(),(r=this.transitionPostPass)==null||r.dispose(),(a=this.outputPass)==null||a.dispose(),(i=this.renderTarget)==null||i.dispose(),(d=this.composer)==null||d.dispose(),this.renderPass=null,this.bloomPass=null,this.transitionPostPass=null,this.outputPass=null,this.renderTarget=null,this.composer=null,(l=this.renderer)==null||l.dispose(),this.renderer=null}}syncHoverWindows(t,o){var a;o>=ha&&o<=ma?this.pointer.active&&t!==o&&(this.hoverRaycastPending=!0):(this.hoverRaycastPending=!1,this.clearPointerHover());const s=t>=Rl&&t<=Fl,r=o>=Rl&&o<=Fl;s&&!r&&this.onlyChudsHoveredIndex!==-1&&(this.onlyChudsHoveredIndex=-1,(a=this.onlyChudsAssembly)==null||a.setHoveredNode(-1))}computeTargetDpr(){if(this.qualityTier>=2)return 1;const t=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches,o=this.isMobile||t;return Math.min(window.devicePixelRatio||1,o?1.5:2)}prewarmTexturesAndShaders(t){var n;if(this.textures){t.initTexture(this.textures.brushedNormal),t.initTexture(this.textures.brushedRoughness),t.initTexture(this.textures.circuitBump),t.initTexture(this.textures.octSlice),t.initTexture(this.textures.particle);const s=Object.values(this.textures.panelTextures);for(let r=0;r<s.length;r++)t.initTexture(s[r])}const o=[];this.scene.traverse(s=>{o.push({node:s,visible:s.visible}),s.visible=!0}),this.transitionPostPass&&(this.transitionPostPass.enabled=!0);try{this.updateCamera(this.progress,this.isMobile),(n=this.studioRig)==null||n.updateAtmosphere(this.scene,this.progress,0),t.compile(this.scene,this.camera),this.composer?this.composer.render():t.render(this.scene,this.camera)}finally{this.transitionPostPass&&(this.transitionPostPass.enabled=!1);for(let s=0;s<o.length;s++)o[s].node.visible=o[s].visible;for(let s=0;s<this.assemblies.length;s++)this.assemblies[s].update(this.progress,0,this.pointer,this.isMobile)}}startLoop(){this.lastTimestamp=performance.now();const t=o=>{if(this.disposed||this.paused){this.rafId=0;return}if(typeof document<"u"&&document.hidden){this.lastTimestamp=o,this.rafId=window.requestAnimationFrame(t);return}const n=Math.max(1,o-this.lastTimestamp);this.lastTimestamp=o;const s=Math.min(n/1e3,.05);this.elapsedTime+=s,this.recordPerformanceSample(n),this.stepSimulation(s),this.renderFrame(),this.rafId=window.requestAnimationFrame(t)};this.rafId=window.requestAnimationFrame(t)}resetQualityWindow(){this.frameRingIndex=0,this.frameRingCount=0,this.frameDeltaSum=0}recordPerformanceSample(t){var n,s;if(t>250)return;this.frameRingCount<Ea?(this.frameDeltaRing[this.frameRingIndex]=t,this.frameDeltaSum+=t,this.frameRingCount++):(this.frameDeltaSum-=this.frameDeltaRing[this.frameRingIndex],this.frameDeltaRing[this.frameRingIndex]=t,this.frameDeltaSum+=t),this.frameRingIndex=(this.frameRingIndex+1)%Ea;const o=this.frameDeltaSum/this.frameRingCount;if(this.currentFps=o>0?Math.min(144,Math.round(1e3/o)):60,this.frameRingCount>=Ea&&o>D1){if(this.qualityTier===0)this.qualityTier=1,this.bloomEnabled=!1,this.bloomPass&&(this.bloomPass.enabled=!1),this.transitionPostPass&&(this.transitionPostPass.enabled=!1),(n=this.bridgeAssembly)==null||n.setQualityTier(this.qualityTier),this.resetQualityWindow();else if(this.qualityTier===1){this.qualityTier=2,this.currentDpr=1;const r=this.viewportWidth||Math.max(1,this.canvas.clientWidth||window.innerWidth),a=this.viewportHeight||Math.max(1,this.canvas.clientHeight||window.innerHeight);this.renderer&&(this.renderer.setPixelRatio(1),this.renderer.setSize(r,a,!1)),this.composer&&(this.composer.setPixelRatio(1),this.composer.setSize(r,a)),(s=this.bridgeAssembly)==null||s.setQualityTier(this.qualityTier),this.resetQualityWindow()}}}stepSimulation(t){var d,l,u,h;const o=this.progress,n=this.progress-this.targetProgress;if(Math.abs(n)<1e-5&&Math.abs(this.progressVelocity)<1e-4)this.progress=this.targetProgress,this.progressVelocity=0;else{const p=Math.exp(-xi*t),c=(this.progressVelocity+xi*n)*t;this.progressVelocity=(this.progressVelocity-xi*c)*p,this.progress=Hr(this.targetProgress+(n+c)*p)}this.scrollVelocity=Math.abs(this.progress-o)/Math.max(t,.001),this.progress!==o&&this.syncHoverWindows(o,this.progress),(Math.abs(this.progress-this.lastReportedProgress)>1e-6||Math.abs(this.scrollVelocity-this.lastReportedVelocity)>1e-4)&&(this.lastReportedProgress=this.progress,this.lastReportedVelocity=this.scrollVelocity,(l=(d=this.callbacks).onProgressUpdate)==null||l.call(d,this.progress,this.scrollVelocity));const s=1-Math.exp(-t*8.5),r=this.pointer.active?this.pointer.x:0,a=this.pointer.active?this.pointer.y:0;this.pointer.smoothX=Ct(this.pointer.smoothX,r,s),this.pointer.smoothY=Ct(this.pointer.smoothY,a,s),(u=this.studioRig)==null||u.updatePointer(this.pointer.smoothX,this.pointer.smoothY),(h=this.studioRig)==null||h.updateAtmosphere(this.scene,this.progress,this.elapsedTime),this.updateCamera(this.progress,this.isMobile);const i=Ni(this.progress);if(this.bloomPass&&this.bloomEnabled){const p=.24+i*.24;Math.abs(p-this.bloomPass.strength)>.001&&(this.bloomPass.strength=p)}if(this.transitionPostPass){const p=i>.002&&!this.paused&&this.qualityTier===0;this.transitionPostPass.enabled=p,p&&(this.transitionPostPass.uniforms.uEnergy.value=i,this.transitionPostPass.uniforms.uVelocity.value=this.scrollVelocity,this.transitionPostPass.uniforms.uTime.value=this.elapsedTime,this.transitionPostPass.uniforms.uAspect.value=this.camera.aspect)}for(let p=0;p<this.assemblies.length;p++)this.assemblies[p].update(this.progress,this.elapsedTime,this.pointer,this.isMobile);this.hoverRaycastPending&&(this.hoverRaycastPending=!1,this.updateHoverFromPointerNdc()),this.renderNeeded=!0}renderFrame(){!this.renderNeeded||!this.renderer||this.disposed||this.paused||this.initialized&&typeof document<"u"&&document.hidden||(this.bloomEnabled&&this.composer?this.composer.render():this.renderer.render(this.scene,this.camera),this.renderNeeded=!1)}evaluateScenePose(t,o){for(let n=0;n<fo.length;n++){const s=fo[n];if(t<=s){if(ka(n,t,this.elapsedTime,o,this.currentPose),n<fo.length-1&&t>s-Fs){const r=Hi(s-Fs,s+Fs,t);ka(n+1,t,this.elapsedTime,o,this.blendPoseScratch),Xc(this.currentPose,this.blendPoseScratch,r,this.currentPose)}else if(n>0){const r=fo[n-1];if(t<r+Fs){const a=Hi(r-Fs,r+Fs,t);ka(n-1,t,this.elapsedTime,o,this.blendPoseScratch),Xc(this.blendPoseScratch,this.currentPose,a,this.currentPose)}}return}}ka(fo.length-1,t,this.elapsedTime,o,this.currentPose)}updateCamera(t,o){this.evaluateScenePose(t,o);const n=Ni(t),r=(o?48:42)+n*(o?1.6:2.8);Math.abs(r-this.camera.fov)>1e-4&&(this.camera.fov=r,this.camera.updateProjectionMatrix());const a=1-n*.68,i=this.pointer.smoothX*.16*a,d=this.pointer.smoothY*.1*a,l=n*(o?.28:.42);this.camera.position.set(this.currentPose.x+i,this.currentPose.y+d,this.currentPose.z+l),this.cameraLookCurrent.set(this.currentPose.lookX,this.currentPose.lookY,this.currentPose.lookZ);const u=nl(t),h=Hr(this.scrollVelocity*14),p=u?Math.sign(u.bridge.torsion)*Math.sin(u.localT*Math.PI)*.02*h:0;this.camera.up.set(Math.sin(p),Math.cos(p),0),this.camera.lookAt(this.cameraLookCurrent)}pickGalleryPanelFromNdc(t,o){if(!this.galleryAssembly||this.interactiveMeshes.length===0||(this.pointerNdc.set(t,o),this.raycaster.setFromCamera(this.pointerNdc,this.camera),this.hitScratch.length=0,this.raycaster.intersectObjects(this.interactiveMeshes,!1,this.hitScratch),this.hitScratch.length===0))return null;const n=this.hitScratch[0].object.userData;return typeof n.projectId!="string"||typeof n.panelIndex!="number"?null:{projectId:n.projectId,panelIndex:n.panelIndex}}pickGalleryPanelAtClient(t,o){const n=this.canvasRect??(this.canvasRect=this.canvas.getBoundingClientRect());if(n.width<=0||n.height<=0)return null;const s=(t-n.left)/n.width*2-1,r=-((o-n.top)/n.height)*2+1;return this.pickGalleryPanelFromNdc(s,r)}updateHoverFromPointerNdc(){var o,n;if(this.disposed||!this.galleryAssembly||!this.pointer.active)return;if(this.progress<ha||this.progress>ma){this.clearPointerHover();return}const t=this.pickGalleryPanelFromNdc(this.pointer.x,this.pointer.y);if(t){this.canvas.style.cursor!=="pointer"&&(this.canvas.style.cursor="pointer"),(t.panelIndex!==this.pointerHoveredIndex||t.projectId!==this.pointerHoveredProjectId)&&(this.pointerHoveredIndex=t.panelIndex,this.pointerHoveredProjectId=t.projectId,this.galleryAssembly.setHoveredIndex(t.panelIndex),(n=(o=this.callbacks).onPanelHover)==null||n.call(o,t.projectId,t.panelIndex));return}this.clearPointerHover()}clearPointerHover(){var t,o,n;this.canvas.style.cursor!==""&&(this.canvas.style.cursor=""),(this.pointerHoveredIndex!==-1||this.pointerHoveredProjectId!==null)&&(this.pointerHoveredIndex=-1,this.pointerHoveredProjectId=null,(t=this.galleryAssembly)==null||t.setHoveredIndex(this.uiHoveredIndex),(n=(o=this.callbacks).onPanelHover)==null||n.call(o,null,-1))}}gd.registerPlugin(ot);const L1=2*Math.PI*52;let Ai=null,Zc=-1,qc="";function ld(){return Ai||(Ai={loader:document.getElementById("loader"),percent:document.getElementById("loader-percent"),label:document.getElementById("loader-label"),arc:document.getElementById("loader-arc")}),Ai}function _a(e,t){const o=Math.max(0,Math.min(100,Math.round(e))),n=ld();if(o!==Zc&&(Zc=o,n.percent&&(n.percent.textContent=String(o).padStart(3,"0")),n.arc)){const s=L1*(1-o/100);n.arc.setAttribute("stroke-dashoffset",s.toFixed(2))}t!==qc&&(qc=t,n.label&&(n.label.textContent=t))}function Qc(){const{loader:e}=ld();e&&e.classList.add("is-loaded")}function N1(e){for(let t=0;t<ao.length;t++){const o=ao[t];if(e>=o.start&&(e<o.end||t===ao.length-1))return t}return 0}async function B1(){var L;const e=document.documentElement,t=document.getElementById("film-stage"),o=document.getElementById("film-hud"),n=document.getElementById("film-fallback"),s=document.getElementById("webgl-canvas"),r=document.getElementById("cv"),a=document.getElementById("project-modal-root"),i=document.getElementById("cv-modal-root"),d=document.getElementById("site-chrome");if(!t||!o||!n||!r||!a){Qc();return}const l=window.matchMedia("(prefers-reduced-motion: reduce)"),u=l.matches,h=jc.isWebGLAvailable(),p=!u&&h&&s!==null;u&&e.classList.add("reduced-motion"),h||e.classList.add("no-webgl");let c=0,m=-1,f=null,g=!1,y=null,M=null;const v=Cu(a),b=i?du(i):null;Ou(o,n,{onSelectWork:E=>v.open(E),onHoverWork:E=>{m=E,y==null||y.setHoveredPanelFromUI(E),ns(c,m)},onOnlyChudsSelect:E=>v.open(E),onOnlyChudsHover:E=>{y==null||y.setHoveredOnlyChudsNode(E)},onChapterJump:E=>{const B=Math.max(0,Math.min(1,Number.isFinite(E)?E:0)),U=l.matches?"auto":"smooth";if(M){const ee=M.start+B*(M.end-M.start);window.scrollTo({top:Math.max(0,ee),behavior:U});return}const V=Math.max(0,t.offsetHeight-window.innerHeight),q=t.getBoundingClientRect().top+window.scrollY;window.scrollTo({top:Math.max(0,q+B*V),behavior:U})}}),sp(r),hu(r,E=>v.open(E),()=>b==null?void 0:b.open());const w=document.getElementById("skip-to-cv"),T=document.getElementById("back-to-film"),A=document.getElementById("print-cv-top"),P=document.getElementById("replay-film-btn"),C=()=>{const E=l.matches?"auto":"smooth",B=Math.max(0,r.getBoundingClientRect().top+window.scrollY);window.scrollTo({top:B,behavior:E})},R=()=>{const E=l.matches?"auto":"smooth";window.scrollTo({top:0,behavior:E})},k=async()=>{await Promise.all(Array.from(document.images).map(E=>(E.loading="eager",E.complete?typeof E.decode=="function"?E.decode().catch(()=>{}):Promise.resolve():new Promise(B=>{E.addEventListener("load",()=>{typeof E.decode=="function"?E.decode().catch(()=>{}).finally(B):B()},{once:!0}),E.addEventListener("error",()=>B(),{once:!0})}))))};w==null||w.addEventListener("click",C),T==null||T.addEventListener("click",R),P==null||P.addEventListener("click",R),A==null||A.addEventListener("click",()=>{b==null||b.open()}),window.addEventListener("beforeprint",()=>{k()});let D=!1,H=-1/0;const z=()=>{const E=performance.now();D||E-H<250||(D=!0,requestAnimationFrame(()=>{D=!1,H=performance.now(),ot.refresh()}))};window.addEventListener("afterprint",z),window.matchMedia("print").addEventListener("change",E=>{E.matches||z()}),_a(12,"Loading typography…");const W=((L=document.fonts)==null?void 0:L.ready)??Promise.resolve();if(p&&s){y=new jc(s,{onLoadProgress:(E,B)=>{_a(Math.max(15,E),B)},onPanelSelect:E=>{v.open(E)},onPanelHover:(E,B)=>{f=E,m=B,ns(c,m)},onProgressUpdate:E=>{c=E,ns(E,m)}});try{await Promise.all([y.init(),W])}catch{y.dispose(),y=null,e.classList.add("no-webgl")}}else await W,_a(100,"Ready");if(window.__PORTFOLIO_STATE__=()=>({progress:c,activeScene:N1(c),fps:y?y.getFPS():60,webglActive:y!==null,reducedMotion:u,paused:g,hoveredPanel:f}),y){y.setProgress(0);let E=0,B=0,U=0;const V=()=>{if(E=0,!y||g)return;const fe=B/Math.max(1,window.innerWidth)*2-1,te=-(U/Math.max(1,window.innerHeight)*2-1);y.setPointer(fe,te,!0)},q=fe=>{fe.pointerType==="touch"||!y||g||(B=fe.clientX,U=fe.clientY,E===0&&(E=requestAnimationFrame(V)))},ee=()=>{E!==0&&(cancelAnimationFrame(E),E=0),y==null||y.setPointer(0,0,!1)};window.addEventListener("pointermove",q,{passive:!0}),e.addEventListener("pointerleave",ee,{passive:!0}),window.addEventListener("blur",ee)}else ns(0,-1);if(M=ot.create({trigger:t,start:"top top",end:"bottom bottom",scrub:!0,invalidateOnRefresh:!0,onUpdate:E=>{y?y.setTargetProgress(E.progress):(c=E.progress,ns(c,m))},onRefresh:E=>{c=E.progress,y?y.setTargetProgress(E.progress,!0):ns(c,m)}}),y){let E=!1;const B=()=>{const q=E||document.hidden||v.isOpen()||!!(b!=null&&b.isOpen());q!==g&&(g=q,y==null||y.setPaused(q))};new IntersectionObserver(q=>{for(const ee of q)E=!ee.isIntersecting;B()},{threshold:0}).observe(t),document.addEventListener("visibilitychange",B);const V=new MutationObserver(B);V.observe(a,{attributes:!0,attributeFilter:["data-modal-open"]}),i&&V.observe(i,{attributes:!0,attributeFilter:["data-modal-open"]}),B()}const N=window.matchMedia("(pointer: coarse)");let ne=window.innerWidth,$=window.innerHeight,x;window.addEventListener("resize",()=>{x!==void 0&&window.clearTimeout(x),x=window.setTimeout(()=>{x=void 0;const E=window.innerWidth,B=window.innerHeight,U=N.matches;Math.abs(E-ne)<2&&Math.abs(B-$)<110&&U||(ne=E,$=B,y==null||y.resize(),ot.refresh())},150)});let le=null;new IntersectionObserver(E=>{for(const B of E){const U=B.isIntersecting;U!==le&&(le=U,d==null||d.classList.toggle("is-cv-mode",U))}},{rootMargin:"-8% 0px -82% 0px",threshold:0}).observe(r),requestAnimationFrame(()=>{_a(100,"Ready"),Qc(),ot.refresh()})}B1();
