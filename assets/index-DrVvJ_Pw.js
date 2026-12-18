var br=Object.defineProperty;var wr=(e,t,o)=>t in e?br(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var De=(e,t,o)=>wr(e,typeof t!="symbol"?t+"":t,o);import{g as Mr}from"./vendor-gsap-DdEiTQuA.js";import{M as Y,O as Sr,B as Cs,F as On,S as Dt,U as Gn,V as L,W as kn,H as En,N as Tr,C as Cr,R as Pr,a as Ea,b as kr,L as Er,c as xr,d as Ir,A as xa,e as Ar,f as _r,g as Rr,h as O,i as tt,j as Eo,k as Nn,G as it,l as Qs,m as Oe,T as yo,n as To,o as Jt,I as so,p as qo,q as lo,r as Dr,s as Lr,P as Xo,t as mo,E as kt,D as Zs,u as Ia,v as hi,w as Yt,x as Fr,y as Ci,z as rs,J as Un,K as on,Q as Jn,X as Gi,Y as Aa,Z as _a,_ as Br,$ as Kn,a0 as sn,a1 as Or,a2 as Gr,a3 as Ra,a4 as Nr,a5 as Ur,a6 as Da,a7 as Wn,a8 as La,a9 as Fa,aa as qn,ab as Ms,ac as $n,ad as $r,ae as zr,af as Hr,ag as Xr}from"./vendor-three-Dyg3IPFV.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const i of n)if(i.type==="childList")for(const a of i.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&s(a)}).observe(document,{childList:!0,subtree:!0});function o(n){const i={};return n.integrity&&(i.integrity=n.integrity),n.referrerPolicy&&(i.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?i.credentials="include":n.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(n){if(n.ep)return;n.ep=!0;const i=o(n);fetch(n.href,i)}})();function Yr(e,t){for(var o=0;o<t.length;o++){var s=t[o];s.enumerable=s.enumerable||!1,s.configurable=!0,"value"in s&&(s.writable=!0),Object.defineProperty(e,s.key,s)}}function Vr(e,t,o){return t&&Yr(e.prototype,t),e}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Et,xn,Vt,xo,Io,fs,Ba,Uo,ms,Oa,wo,ao,Ga,Na=function(){return Et||typeof window<"u"&&(Et=window.gsap)&&Et.registerPlugin&&Et},Ua=1,hs=[],_e=[],fo=[],Us=Date.now,fi=function(t,o){return o},jr=function(){var t=ms.core,o=t.bridge||{},s=t._scrollers,n=t._proxies;s.push.apply(s,_e),n.push.apply(n,fo),_e=s,fo=n,fi=function(a,r){return o[a](r)}},Ao=function(t,o){return~fo.indexOf(t)&&fo[fo.indexOf(t)+1][o]},$s=function(t){return!!~Oa.indexOf(t)},Gt=function(t,o,s,n,i){return t.addEventListener(o,s,{passive:n!==!1,capture:!!i})},Ot=function(t,o,s,n){return t.removeEventListener(o,s,!!n)},nn="scrollLeft",an="scrollTop",mi=function(){return wo&&wo.isPressed||_e.cache++},zn=function(t,o){var s=function n(i){if(i||i===0){Ua&&Vt.history.scrollRestoration!=="manual"&&(Vt.history.scrollRestoration="manual");var a=wo&&wo.isPressed;i=n.v=Math.round(i)||(wo&&wo.iOS?1:0),t(i),n.cacheID=_e.cache,a&&fi("ss",i)}else(o||_e.cache!==n.cacheID||fi("ref"))&&(n.cacheID=_e.cache,n.v=t());return n.v+n.offset};return s.offset=0,t&&s},zt={s:nn,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:zn(function(e){return arguments.length?Vt.scrollTo(e,wt.sc()):Vt.pageXOffset||xo[nn]||Io[nn]||fs[nn]||0})},wt={s:an,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:zt,sc:zn(function(e){return arguments.length?Vt.scrollTo(zt.sc(),e):Vt.pageYOffset||xo[an]||Io[an]||fs[an]||0})},Xt=function(t,o){return(o&&o._ctx&&o._ctx.selector||Et.utils.toArray)(t)[0]||(typeof t=="string"&&Et.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},Wr=function(t,o){for(var s=o.length;s--;)if(o[s]===t||o[s].contains(t))return!0;return!1},Do=function(t,o){var s=o.s,n=o.sc;$s(t)&&(t=xo.scrollingElement||Io);var i=_e.indexOf(t),a=n===wt.sc?1:2;!~i&&(i=_e.push(t)-1),_e[i+a]||Gt(t,"scroll",mi);var r=_e[i+a],u=r||(_e[i+a]=zn(Ao(t,s),!0)||($s(t)?n:zn(function(f){return arguments.length?t[s]=f:t[s]})));return u.target=t,r||(u.smooth=Et.getProperty(t,"scrollBehavior")==="smooth"),u},gi=function(t,o,s){var n=t,i=t,a=Us(),r=a,u=o||50,f=Math.max(500,u*3),c=function(h,g){var m=Us();g||m-a>u?(i=n,n=h,r=a,a=m):s?n+=h:n=i+(h-i)/(m-r)*(a-r)},p=function(){i=n=s?0:n,r=a=0},d=function(h){var g=r,m=i,y=Us();return(h||h===0)&&h!==n&&c(h),a===r||y-r>f?0:(n+(s?m:-m))/((s?y:a)-g)*1e3};return{update:c,reset:p,getVelocity:d}},xs=function(t,o){return o&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},Ni=function(t){var o=Math.max.apply(Math,t),s=Math.min.apply(Math,t);return Math.abs(o)>=Math.abs(s)?o:s},$a=function(){ms=Et.core.globals().ScrollTrigger,ms&&ms.core&&jr()},za=function(t){return Et=t||Na(),!xn&&Et&&typeof document<"u"&&document.body&&(Vt=window,xo=document,Io=xo.documentElement,fs=xo.body,Oa=[Vt,xo,Io,fs],Et.utils.clamp,Ga=Et.core.context||function(){},Uo="onpointerenter"in fs?"pointer":"mouse",Ba=ht.isTouch=Vt.matchMedia&&Vt.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Vt||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,ao=ht.eventTypes=("ontouchstart"in Io?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Io?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Ua=0},500),xn=1),ms||$a(),xn};zt.op=wt;_e.cache=0;var ht=(function(){function e(o){this.init(o)}var t=e.prototype;return t.init=function(s){xn||za(Et)||console.warn("Please gsap.registerPlugin(Observer)"),ms||$a();var n=s.tolerance,i=s.dragMinimum,a=s.type,r=s.target,u=s.lineHeight,f=s.debounce,c=s.preventDefault,p=s.onStop,d=s.onStopDelay,l=s.ignore,h=s.wheelSpeed,g=s.event,m=s.onDragStart,y=s.onDragEnd,v=s.onDrag,w=s.onPress,M=s.onRelease,C=s.onRight,x=s.onLeft,E=s.onUp,A=s.onDown,I=s.onChangeX,P=s.onChangeY,B=s.onChange,k=s.onToggleX,V=s.onToggleY,be=s.onHover,K=s.onHoverEnd,ue=s.onMove,Z=s.ignoreCheck,te=s.isNormalizer,ge=s.onGestureStart,b=s.onGestureEnd,Te=s.onWheel,W=s.onEnable,we=s.onDisable,Ee=s.onClick,D=s.scrollSpeed,re=s.capture,R=s.allowClicks,pe=s.lockAxis,Ge=s.onLockAxis;this.target=r=Xt(r)||Io,this.vars=s,l&&(l=Et.utils.toArray(l)),n=n||1e-9,i=i||0,h=h||1,D=D||1,a=a||"wheel,touch,pointer",f=f!==!1,u||(u=parseFloat(Vt.getComputedStyle(fs).lineHeight)||22);var G,Se,ve,N,xe,Re,Ne,S=this,Le=0,Me=0,le=s.passive||!c&&s.passive!==!1,j=Do(r,zt),Ue=Do(r,wt),$e=j(),ce=Ue(),he=~a.indexOf("touch")&&!~a.indexOf("pointer")&&ao[0]==="pointerdown",je=$s(r),se=r.ownerDocument||xo,fe=[0,0,0],ne=[0,0,0],Xe=0,at=function(){return Xe=Us()},ye=function($,de){return(S.event=$)&&l&&Wr($.target,l)||de&&he&&$.pointerType!=="touch"||Z&&Z($,de)},Ye=function(){S._vx.reset(),S._vy.reset(),Se.pause(),p&&p(S)},rt=function(){var $=S.deltaX=Ni(fe),de=S.deltaY=Ni(ne),_=Math.abs($)>=n,Q=Math.abs(de)>=n;B&&(_||Q)&&B(S,$,de,fe,ne),_&&(C&&S.deltaX>0&&C(S),x&&S.deltaX<0&&x(S),I&&I(S),k&&S.deltaX<0!=Le<0&&k(S),Le=S.deltaX,fe[0]=fe[1]=fe[2]=0),Q&&(A&&S.deltaY>0&&A(S),E&&S.deltaY<0&&E(S),P&&P(S),V&&S.deltaY<0!=Me<0&&V(S),Me=S.deltaY,ne[0]=ne[1]=ne[2]=0),(N||ve)&&(ue&&ue(S),ve&&(m&&ve===1&&m(S),v&&v(S),ve=0),N=!1),Re&&!(Re=!1)&&Ge&&Ge(S),xe&&(Te(S),xe=!1),G=0},lt=function($,de,_){fe[_]+=$,ne[_]+=de,S._vx.update($),S._vy.update(de),f?G||(G=requestAnimationFrame(rt)):rt()},q=function($,de){pe&&!Ne&&(S.axis=Ne=Math.abs($)>Math.abs(de)?"x":"y",Re=!0),Ne!=="y"&&(fe[2]+=$,S._vx.update($,!0)),Ne!=="x"&&(ne[2]+=de,S._vy.update(de,!0)),f?G||(G=requestAnimationFrame(rt)):rt()},ee=function($){if(!ye($,1)){$=xs($,c);var de=$.clientX,_=$.clientY,Q=de-S.x,z=_-S.y,oe=S.isDragging;S.x=de,S.y=_,(oe||(Q||z)&&(Math.abs(S.startX-de)>=i||Math.abs(S.startY-_)>=i))&&(ve||(ve=oe?2:1),oe||(S.isDragging=!0),q(Q,z))}},ze=S.onPress=function(U){ye(U,1)||U&&U.button||(S.axis=Ne=null,Se.pause(),S.isPressed=!0,U=xs(U),Le=Me=0,S.startX=S.x=U.clientX,S.startY=S.y=U.clientY,S._vx.reset(),S._vy.reset(),Gt(te?r:se,ao[1],ee,le,!0),S.deltaX=S.deltaY=0,w&&w(S))},J=S.onRelease=function(U){if(!ye(U,1)){Ot(te?r:se,ao[1],ee,!0);var $=!isNaN(S.y-S.startY),de=S.isDragging,_=de&&(Math.abs(S.x-S.startX)>3||Math.abs(S.y-S.startY)>3),Q=xs(U);!_&&$&&(S._vx.reset(),S._vy.reset(),c&&R&&Et.delayedCall(.08,function(){if(Us()-Xe>300&&!U.defaultPrevented){if(U.target.click)U.target.click();else if(se.createEvent){var z=se.createEvent("MouseEvents");z.initMouseEvent("click",!0,!0,Vt,1,Q.screenX,Q.screenY,Q.clientX,Q.clientY,!1,!1,!1,!1,0,null),U.target.dispatchEvent(z)}}})),S.isDragging=S.isGesturing=S.isPressed=!1,p&&de&&!te&&Se.restart(!0),ve&&rt(),y&&de&&y(S),M&&M(S,_)}},st=function($){return $.touches&&$.touches.length>1&&(S.isGesturing=!0)&&ge($,S.isDragging)},We=function(){return(S.isGesturing=!1)||b(S)},ie=function($){if(!ye($)){var de=j(),_=Ue();lt((de-$e)*D,(_-ce)*D,1),$e=de,ce=_,p&&Se.restart(!0)}},qe=function($){if(!ye($)){$=xs($,c),Te&&(xe=!0);var de=($.deltaMode===1?u:$.deltaMode===2?Vt.innerHeight:1)*h;lt($.deltaX*de,$.deltaY*de,0),p&&!te&&Se.restart(!0)}},ft=function($){if(!ye($)){var de=$.clientX,_=$.clientY,Q=de-S.x,z=_-S.y;S.x=de,S.y=_,N=!0,p&&Se.restart(!0),(Q||z)&&q(Q,z)}},Fe=function($){S.event=$,be(S)},X=function($){S.event=$,K(S)},Je=function($){return ye($)||xs($,c)&&Ee(S)};Se=S._dc=Et.delayedCall(d||.25,Ye).pause(),S.deltaX=S.deltaY=0,S._vx=gi(0,50,!0),S._vy=gi(0,50,!0),S.scrollX=j,S.scrollY=Ue,S.isDragging=S.isGesturing=S.isPressed=!1,Ga(this),S.enable=function(U){return S.isEnabled||(Gt(je?se:r,"scroll",mi),a.indexOf("scroll")>=0&&Gt(je?se:r,"scroll",ie,le,re),a.indexOf("wheel")>=0&&Gt(r,"wheel",qe,le,re),(a.indexOf("touch")>=0&&Ba||a.indexOf("pointer")>=0)&&(Gt(r,ao[0],ze,le,re),Gt(se,ao[2],J),Gt(se,ao[3],J),R&&Gt(r,"click",at,!0,!0),Ee&&Gt(r,"click",Je),ge&&Gt(se,"gesturestart",st),b&&Gt(se,"gestureend",We),be&&Gt(r,Uo+"enter",Fe),K&&Gt(r,Uo+"leave",X),ue&&Gt(r,Uo+"move",ft)),S.isEnabled=!0,S.isDragging=S.isGesturing=S.isPressed=N=ve=!1,S._vx.reset(),S._vy.reset(),$e=j(),ce=Ue(),U&&U.type&&ze(U),W&&W(S)),S},S.disable=function(){S.isEnabled&&(hs.filter(function(U){return U!==S&&$s(U.target)}).length||Ot(je?se:r,"scroll",mi),S.isPressed&&(S._vx.reset(),S._vy.reset(),Ot(te?r:se,ao[1],ee,!0)),Ot(je?se:r,"scroll",ie,re),Ot(r,"wheel",qe,re),Ot(r,ao[0],ze,re),Ot(se,ao[2],J),Ot(se,ao[3],J),Ot(r,"click",at,!0),Ot(r,"click",Je),Ot(se,"gesturestart",st),Ot(se,"gestureend",We),Ot(r,Uo+"enter",Fe),Ot(r,Uo+"leave",X),Ot(r,Uo+"move",ft),S.isEnabled=S.isPressed=S.isDragging=!1,we&&we(S))},S.kill=S.revert=function(){S.disable();var U=hs.indexOf(S);U>=0&&hs.splice(U,1),wo===S&&(wo=0)},hs.push(S),te&&$s(r)&&(wo=S),S.enable(g)},Vr(e,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),e})();ht.version="3.15.1";ht.create=function(e){return new ht(e)};ht.register=za;ht.getAll=function(){return hs.slice()};ht.getById=function(e){return hs.filter(function(t){return t.vars.id===e})[0]};Na()&&Et.registerPlugin(ht);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var H,ls,Ae,et,Zt,Ze,Pi,Hn,Js,zs,Ds,rn,At,Qn,vi,Ut,Ui,$i,cs,Ha,ei,Xa,Nt,yi,Ya,Va,ko,bi,ki,gs,Ei,_o,wi,ti,ln=1,Rt=Date.now,oi=Rt(),no=0,Ls=0,zi=function(t,o,s){var n=Qt(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return s["_"+o+"Clamp"]=n,n?t.substr(6,t.length-7):t},Hi=function(t,o){return o&&(!Qt(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},qr=function e(){return Ls&&requestAnimationFrame(e)},Xi=function(){return Qn=1},Yi=function(){return Qn=0},uo=function(t){return t},Fs=function(t){return Math.round(t*1e5)/1e5||0},ja=function(){return typeof window<"u"},Wa=function(){return H||ja()&&(H=window.gsap)&&H.registerPlugin&&H},Qo=function(t){return!!~Pi.indexOf(t)},qa=function(t){return(t==="Height"?Ei:Ae["inner"+t])||Zt["client"+t]||Ze["client"+t]},Qa=function(t){return Ao(t,"getBoundingClientRect")||(Qo(t)?function(){return Dn.width=Ae.innerWidth,Dn.height=Ei,Dn}:function(){return bo(t)})},Qr=function(t,o,s){var n=s.d,i=s.d2,a=s.a;return(a=Ao(t,"getBoundingClientRect"))?function(){return a()[n]}:function(){return(o?qa(i):t["client"+i])||0}},Zr=function(t,o){return!o||~fo.indexOf(t)?Qa(t):function(){return Dn}},ho=function(t,o){var s=o.s,n=o.d2,i=o.d,a=o.a;return Math.max(0,(s="scroll"+n)&&(a=Ao(t,s))?a()-Qa(t)()[i]:Qo(t)?(Zt[s]||Ze[s])-qa(n):t[s]-t["offset"+n])},cn=function(t,o){for(var s=0;s<cs.length;s+=3)(!o||~o.indexOf(cs[s+1]))&&t(cs[s],cs[s+1],cs[s+2])},Qt=function(t){return typeof t=="string"},Lt=function(t){return typeof t=="function"},Bs=function(t){return typeof t=="number"},$o=function(t){return typeof t=="object"},Is=function(t,o,s){return t&&t.progress(o?0:1)&&s&&t.pause()},ts=function(t,o,s){if(t.enabled){var n=t._ctx?t._ctx.add(function(){return o(t,s)}):o(t,s);n&&n.totalTime&&(t.callbackAnimation=n)}},os=Math.abs,Za="left",Ja="top",xi="right",Ii="bottom",Yo="width",Vo="height",Hs="Right",Xs="Left",Ys="Top",Vs="Bottom",gt="padding",to="margin",Ss="Width",Ai="Height",bt="px",oo=function(t){return Ae.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},Jr=function(t){var o=oo(t).position;t.style.position=o==="absolute"||o==="fixed"?o:"relative"},Vi=function(t,o){for(var s in o)s in t||(t[s]=o[s]);return t},bo=function(t,o){var s=o&&oo(t)[vi]!=="matrix(1, 0, 0, 1, 0, 0)"&&H.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),n=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return s&&s.progress(0).kill(),n},Xn=function(t,o){var s=o.d2;return t["offset"+s]||t["client"+s]||0},Ka=function(t){var o=[],s=t.labels,n=t.duration(),i;for(i in s)o.push(s[i]/n);return o},Kr=function(t){return function(o){return H.utils.snap(Ka(t),o)}},_i=function(t){var o=H.utils.snap(t),s=Array.isArray(t)&&t.slice(0).sort(function(n,i){return n-i});return s?function(n,i,a){a===void 0&&(a=.001);var r;if(!i)return o(n);if(i>0){for(n-=a,r=0;r<s.length;r++)if(s[r]>=n)return s[r];return s[r-1]}else for(r=s.length,n+=a;r--;)if(s[r]<=n)return s[r];return s[0]}:function(n,i,a){a===void 0&&(a=.001);var r=o(n);return!i||Math.abs(r-n)<a||r-n<0==i<0?r:o(i<0?n-t:n+t)}},el=function(t){return function(o,s){return _i(Ka(t))(o,s.direction)}},dn=function(t,o,s,n){return s.split(",").forEach(function(i){return t(o,i,n)})},Pt=function(t,o,s,n,i){return t.addEventListener(o,s,{passive:!n,capture:!!i})},Ct=function(t,o,s,n){return t.removeEventListener(o,s,!!n)},un=function(t,o,s){s=s&&s.wheelHandler,s&&(t(o,"wheel",s),t(o,"touchmove",s))},ji={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},pn={toggleActions:"play",anticipatePin:0},Yn={top:0,left:0,center:.5,bottom:1,right:1},In=function(t,o){if(Qt(t)){var s=t.indexOf("="),n=~s?+(t.charAt(s-1)+1)*parseFloat(t.substr(s+1)):0;~s&&(t.indexOf("%")>s&&(n*=o/100),t=t.substr(0,s-1)),t=n+(t in Yn?Yn[t]*o:~t.indexOf("%")?parseFloat(t)*o/100:parseFloat(t)||0)}return t},hn=function(t,o,s,n,i,a,r,u){var f=i.startColor,c=i.endColor,p=i.fontSize,d=i.indent,l=i.fontWeight,h=et.createElement("div"),g=Qo(s)||Ao(s,"pinType")==="fixed",m=t.indexOf("scroller")!==-1,y=g?Ze:s.tagName==="IFRAME"?s.contentDocument.body:s,v=t.indexOf("start")!==-1,w=v?f:c,M="border-color:"+w+";font-size:"+p+";color:"+w+";font-weight:"+l+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return M+="position:"+((m||u)&&g?"fixed;":"absolute;"),(m||u||!g)&&(M+=(n===wt?xi:Ii)+":"+(a+parseFloat(d))+"px;"),r&&(M+="box-sizing:border-box;text-align:left;width:"+r.offsetWidth+"px;"),h._isStart=v,h.setAttribute("class","gsap-marker-"+t+(o?" marker-"+o:"")),h.style.cssText=M,h.innerText=o||o===0?t+"-"+o:t,y.children[0]?y.insertBefore(h,y.children[0]):y.appendChild(h),h._offset=h["offset"+n.op.d2],An(h,0,n,v),h},An=function(t,o,s,n){var i={display:"block"},a=s[n?"os2":"p2"],r=s[n?"p2":"os2"];t._isFlipped=n,i[s.a+"Percent"]=n?-100:0,i[s.a]=n?"1px":0,i["border"+a+Ss]=1,i["border"+r+Ss]=0,i[s.p]=o+"px",H.set(t,i)},Ie=[],Mi={},Ks,Wi=function(){return Rt()-no>34&&(Ks||(Ks=requestAnimationFrame(So)))},ss=function(){(!Nt||!Nt.isPressed||Nt.startX>Ze.clientWidth)&&(_e.cache++,Nt?Ks||(Ks=requestAnimationFrame(So)):So(),no||Jo("scrollStart"),no=Rt())},si=function(){Va=Ae.innerWidth,Ya=Ae.innerHeight},Os=function(t){_e.cache++,(t===!0||!At&&!Xa&&!et.fullscreenElement&&!et.webkitFullscreenElement&&(!yi||Va!==Ae.innerWidth||Math.abs(Ae.innerHeight-Ya)>Ae.innerHeight*.25))&&Hn.restart(!0)},Zo={},tl=[],er=function e(){return Ct(Ce,"scrollEnd",e)||Ho(!0)},Jo=function(t){return Zo[t]&&Zo[t].map(function(o){return o()})||tl},qt=[],tr=function(t){for(var o=0;o<qt.length;o+=5)(!t||qt[o+4]&&qt[o+4].query===t)&&(qt[o].style.cssText=qt[o+1],qt[o].getBBox&&qt[o].setAttribute("transform",qt[o+2]||""),qt[o+3].uncache=1)},or=function(){_e.cache++,_e.forEach(function(t){return Lt(t)&&(t.rec=t())})},Ri=function(t,o){var s;for(Ut=0;Ut<Ie.length;Ut++)s=Ie[Ut],s&&(!o||s._ctx===o)&&(t?s.kill(1):s.revert(!0,!0));_o=!0,o&&tr(o),o||Jo("revert")},sr=function(t,o){_e.cache++,(o||!$t)&&_e.forEach(function(s){return Lt(s)&&s.cacheID++&&(s.rec=0)}),Qt(t)&&(ki=t,Ae.history.scrollRestoration!==t&&(Ae.history.scrollRestoration=t))},$t,jo=0,qi,ol=function(){if(qi!==jo){var t=qi=jo;requestAnimationFrame(function(){return t===jo&&Ho(!0)})}},nr=function(){Ze.appendChild(gs),Ei=!Nt&&gs.offsetHeight||Ae.innerHeight,Ze.removeChild(gs)},Qi=function(t){return Js(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(o){return o.style.display=t?"none":"block"})},Ho=function(t,o){if(Zt=et.documentElement,Ze=et.body,Pi=[Ae,et,Zt,Ze],no&&!t&&!_o){Pt(Ce,"scrollEnd",er);return}nr(),$t=Ce.isRefreshing=!0,_o||or();var s=Jo("refreshInit");Ha&&Ce.sort(),o||Ri(),_e.forEach(function(n){Lt(n)&&(n.smooth&&(n.target.style.scrollBehavior="auto"),n(0))}),Ie.slice(0).forEach(function(n){return n.refresh()}),_o=!1,Ie.forEach(function(n){if(n._subPinOffset&&n.pin){var i=n.vars.horizontal?"offsetWidth":"offsetHeight",a=n.pin[i];n.revert(!0,1),n.adjustPinSpacing(n.pin[i]-a),n.refresh()}}),wi=1,Qi(!0),Ie.forEach(function(n){var i=ho(n.scroller,n._dir),a=n.vars.end==="max"||n._endClamp&&n.end>i,r=n._startClamp&&n.start>=i;(a||r)&&n.setPositions(r?i-1:n.start,a?Math.max(r?i:n.start+1,i):n.end,!0)}),Qi(!1),wi=0,s.forEach(function(n){return n&&n.render&&n.render(-1)}),_e.forEach(function(n){Lt(n)&&(n.smooth&&requestAnimationFrame(function(){return n.target.style.scrollBehavior="smooth"}),n.rec&&n(n.rec))}),sr(ki,1),Hn.pause(),jo++,$t=2,So(2),Ie.forEach(function(n){return Lt(n.vars.onRefresh)&&n.vars.onRefresh(n)}),$t=Ce.isRefreshing=!1,Jo("refresh")},Si=0,_n=1,js,So=function(t){if(t===2||!$t&&!_o){Ce.isUpdating=!0,js&&js.update(0);var o=Ie.length,s=Rt(),n=s-oi>=50,i=o&&Ie[0].scroll();if(_n=Si>i?-1:1,$t||(Si=i),n&&(no&&!Qn&&s-no>200&&(no=0,Jo("scrollEnd")),Ds=oi,oi=s),_n<0){for(Ut=o;Ut-- >0;)Ie[Ut]&&Ie[Ut].update(0,n);_n=1}else for(Ut=0;Ut<o;Ut++)Ie[Ut]&&Ie[Ut].update(0,n);Ce.isUpdating=!1}Ks=0},Ti=[Za,Ja,Ii,xi,to+Vs,to+Hs,to+Ys,to+Xs,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Rn=Ti.concat([Yo,Vo,"boxSizing","max"+Ss,"max"+Ai,"position",to,gt,gt+Ys,gt+Hs,gt+Vs,gt+Xs]),sl=function(t,o,s){vs(s);var n=t._gsap;if(n.spacerIsNative)vs(n.spacerState);else if(t._gsap.swappedIn){var i=o.parentNode;i&&(i.insertBefore(t,o),i.removeChild(o))}t._gsap.swappedIn=!1},ni=function(t,o,s,n){if(!t._gsap.swappedIn){for(var i=Ti.length,a=o.style,r=t.style,u;i--;)u=Ti[i],a[u]=s[u];a.position=s.position==="absolute"?"absolute":"relative",s.display==="inline"&&(a.display="inline-block"),r[Ii]=r[xi]="auto",a.flexBasis=s.flexBasis||"auto",a.overflow="visible",a.boxSizing="border-box",a[Yo]=Xn(t,zt)+bt,a[Vo]=Xn(t,wt)+bt,a[gt]=r[to]=r[Ja]=r[Za]="0",vs(n),r[Yo]=r["max"+Ss]=s[Yo],r[Vo]=r["max"+Ai]=s[Vo],r[gt]=s[gt],t.parentNode!==o&&(t.parentNode.insertBefore(o,t),o.appendChild(t)),t._gsap.swappedIn=!0}},nl=/([A-Z])/g,vs=function(t){if(t){var o=t.t.style,s=t.length,n=0,i,a;for((t.t._gsap||H.core.getCache(t.t)).uncache=1;n<s;n+=2)a=t[n+1],i=t[n],a?o[i]=a:o[i]&&o.removeProperty(i.replace(nl,"-$1").toLowerCase())}},fn=function(t){for(var o=Rn.length,s=t.style,n=[],i=0;i<o;i++)n.push(Rn[i],s[Rn[i]]);return n.t=t,n},il=function(t,o,s){for(var n=[],i=t.length,a=s?8:0,r;a<i;a+=2)r=t[a],n.push(r,r in o?o[r]:t[a+1]);return n.t=t.t,n},Dn={left:0,top:0},Zi=function(t,o,s,n,i,a,r,u,f,c,p,d,l,h){Lt(t)&&(t=t(u)),Qt(t)&&t.substr(0,3)==="max"&&(t=d+(t.charAt(4)==="="?In("0"+t.substr(3),s):0));var g=l?l.time():0,m,y,v;if(l&&l.seek(0),isNaN(t)||(t=+t),Bs(t))l&&(t=H.utils.mapRange(l.scrollTrigger.start,l.scrollTrigger.end,0,d,t)),r&&An(r,s,n,!0);else{Lt(o)&&(o=o(u));var w=(t||"0").split(" "),M,C,x,E;v=Xt(o,u)||Ze,M=bo(v)||{},(!M||!M.left&&!M.top)&&oo(v).display==="none"&&(E=v.style.display,v.style.display="block",M=bo(v),E?v.style.display=E:v.style.removeProperty("display")),C=In(w[0],M[n.d]),x=In(w[1]||"0",s),t=M[n.p]-f[n.p]-c+C+i-x,r&&An(r,x,n,s-x<20||r._isStart&&x>20),s-=s-x}if(h&&(u[h]=t||-.001,t<0&&(t=0)),a){var A=t+s,I=a._isStart;m="scroll"+n.d2,An(a,A,n,I&&A>20||!I&&(p?Math.max(Ze[m],Zt[m]):a.parentNode[m])<=A+1),p&&(f=bo(r),p&&(a.style[n.op.p]=f[n.op.p]-n.op.m-a._offset+bt))}return l&&v&&(m=bo(v),l.seek(d),y=bo(v),l._caScrollDist=m[n.p]-y[n.p],t=t/l._caScrollDist*d),l&&l.seek(g),l?t:Math.round(t)},al=/(webkit|moz|length|cssText|inset)/i,Ji=function(t,o,s,n){if(t.parentNode!==o){var i=t.style,a,r;if(o===Ze){t._stOrig=i.cssText,r=oo(t);for(a in r)!+a&&!al.test(a)&&r[a]&&typeof i[a]=="string"&&a!=="0"&&(i[a]=r[a]);i.top=s,i.left=n}else i.cssText=t._stOrig;H.core.getCache(t).uncache=1,o.appendChild(t)}},ir=function(t,o,s){var n=o,i=n;return function(a){var r=Math.round(t());return r!==n&&r!==i&&Math.abs(r-n)>3&&Math.abs(r-i)>3&&(a=r,s&&s()),i=n,n=Math.round(a),n}},mn=function(t,o,s){var n={};n[o.p]="+="+s,H.set(t,n)},Ki=function(t,o){var s=Do(t,o),n="_scroll"+o.p2,i=function a(r,u,f,c,p){var d=a.tween,l=u.onComplete,h={};f=f||s();var g=ir(s,f,function(){d.kill(),a.tween=0});return p=c&&p||0,c=c||r-f,d&&d.kill(),u[n]=r,u.inherit=!1,u.modifiers=h,h[n]=function(){return g(f+c*d.ratio+p*d.ratio*d.ratio)},u.onUpdate=function(){_e.cache++,a.tween&&So()},u.onComplete=function(){a.tween=0,l&&l.call(d)},d=a.tween=H.to(t,u),d};return t[n]=s,s.wheelHandler=function(){return i.tween&&i.tween.kill()&&(i.tween=0)},Pt(t,"wheel",s.wheelHandler),Ce.isTouch&&Pt(t,"touchmove",s.wheelHandler),i},Ce=(function(){function e(o,s){ls||e.register(H)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),bi(this),this.init(o,s)}var t=e.prototype;return t.init=function(s,n){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Ls){this.update=this.refresh=this.kill=uo;return}s=Vi(Qt(s)||Bs(s)||s.nodeType?{trigger:s}:s,pn);var i=s,a=i.onUpdate,r=i.toggleClass,u=i.id,f=i.onToggle,c=i.onRefresh,p=i.scrub,d=i.trigger,l=i.pin,h=i.pinSpacing,g=i.invalidateOnRefresh,m=i.anticipatePin,y=i.onScrubComplete,v=i.onSnapComplete,w=i.once,M=i.snap,C=i.pinReparent,x=i.pinSpacer,E=i.containerAnimation,A=i.fastScrollEnd,I=i.preventOverlaps,P=s.horizontal||s.containerAnimation&&s.horizontal!==!1?zt:wt,B=!p&&p!==0,k=Xt(s.scroller||Ae),V=H.core.getCache(k),be=Qo(k),K=("pinType"in s?s.pinType:Ao(k,"pinType")||be&&"fixed")==="fixed",ue=[s.onEnter,s.onLeave,s.onEnterBack,s.onLeaveBack],Z=B&&s.toggleActions.split(" "),te="markers"in s?s.markers:pn.markers,ge=be?0:parseFloat(oo(k)["border"+P.p2+Ss])||0,b=this,Te=s.onRefreshInit&&function(){return s.onRefreshInit(b)},W=Qr(k,be,P),we=Zr(k,be),Ee=0,D=0,re=0,R=Do(k,P),pe,Ge,G,Se,ve,N,xe,Re,Ne,S,Le,Me,le,j,Ue,$e,ce,he,je,se,fe,ne,Xe,at,ye,Ye,rt,lt,q,ee,ze,J,st,We,ie,qe,ft,Fe,X;if(b._startClamp=b._endClamp=!1,b._dir=P,m*=45,b.scroller=k,b.scroll=E?E.time.bind(E):R,Se=R(),_o&&R.rec==null&&(R.rec=Se),b.vars=s,n=n||s.animation,"refreshPriority"in s&&(Ha=1,s.refreshPriority===-9999&&(js=b)),V.tweenScroll=V.tweenScroll||{top:Ki(k,wt),left:Ki(k,zt)},b.tweenTo=pe=V.tweenScroll[P.p],b.scrubDuration=function(_){st=Bs(_)&&_,st?J?J.duration(_):J=H.to(n,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:st,paused:!0,onComplete:function(){return y&&y(b)}}):(J&&J.progress(1).kill(),J=0)},n&&(n.vars.lazy=!1,n._initted&&!b.isReverted||n.vars.immediateRender!==!1&&s.immediateRender!==!1&&n.duration()&&n.render(0,!0,!0),b.animation=n.pause(),n.scrollTrigger=b,b.scrubDuration(p),ee=0,u||(u=n.vars.id)),M&&((!$o(M)||M.push)&&(M={snapTo:M}),"scrollBehavior"in Ze.style&&H.set(be?[Ze,Zt]:k,{scrollBehavior:"auto"}),_e.forEach(function(_){return Lt(_)&&_.target===(be?et.scrollingElement||Zt:k)&&(_.smooth=!1)}),G=Lt(M.snapTo)?M.snapTo:M.snapTo==="labels"?Kr(n):M.snapTo==="labelsDirectional"?el(n):M.directional!==!1?function(_,Q){return _i(M.snapTo)(_,Rt()-D<500?0:Q.direction)}:H.utils.snap(M.snapTo),We=M.duration||{min:.1,max:2},We=$o(We)?zs(We.min,We.max):zs(We,We),ie=H.delayedCall(M.delay||st/2||.1,function(){var _=R(),Q=Rt()-D<500,z=pe.tween;if((Q||Math.abs(b.getVelocity())<10)&&!z&&!Qn&&Ee!==_){var oe=(_-N)/j,Ve=n&&!B?n.totalProgress():oe,ae=Q?0:(Ve-ze)/(Rt()-Ds)*1e3||0,Pe=H.utils.clamp(-oe,1-oe,os(ae/2)*ae/.185),ct=oe+(M.inertia===!1?0:Pe),Qe,He,Be=M,mt=Be.onStart,Ke=Be.onInterrupt,Ft=Be.onComplete;if(Qe=G(ct,b),Bs(Qe)||(Qe=ct),He=Math.max(0,Math.round(N+Qe*j)),_<=xe&&_>=N&&He!==_){if(z&&!z._initted&&z.data<=os(He-_))return;M.inertia===!1&&(Pe=Qe-oe),pe(He,{duration:We(os(Math.max(os(ct-Ve),os(Qe-Ve))*.185/ae/.05||0)),ease:M.ease||"power3",data:os(He-_),onInterrupt:function(){return ie.restart(!0)&&Ke&&ts(b,Ke)},onComplete:function(){b.update(),Ee=R(),n&&!B&&(J?J.resetTo("totalProgress",Qe,n._tTime/n._tDur):n.progress(Qe)),ee=ze=n&&!B?n.totalProgress():b.progress,v&&v(b),Ft&&ts(b,Ft)}},_,Pe*j,He-_-Pe*j),mt&&ts(b,mt,pe.tween)}}else b.isActive&&Ee!==_&&ie.restart(!0)}).pause()),u&&(Mi[u]=b),d=b.trigger=Xt(d||l!==!0&&l),X=d&&d._gsap&&d._gsap.stRevert,X&&(X=X(b)),l=l===!0?d:Xt(l),Qt(r)&&(r={targets:d,className:r}),l&&(h===!1||h===to||(h=!h&&l.parentNode&&l.parentNode.style&&oo(l.parentNode).display==="flex"?!1:gt),b.pin=l,Ge=H.core.getCache(l),Ge.spacer?Ue=Ge.pinState:(x&&(x=Xt(x),x&&!x.nodeType&&(x=x.current||x.nativeElement),Ge.spacerIsNative=!!x,x&&(Ge.spacerState=fn(x))),Ge.spacer=he=x||et.createElement("div"),he.classList.add("pin-spacer"),u&&he.classList.add("pin-spacer-"+u),Ge.pinState=Ue=fn(l)),s.force3D!==!1&&H.set(l,{force3D:!0}),b.spacer=he=Ge.spacer,q=oo(l),at=q[h+P.os2],se=H.getProperty(l),fe=H.quickSetter(l,P.a,bt),ni(l,he,q),ce=fn(l)),te){Me=$o(te)?Vi(te,ji):ji,S=hn("scroller-start",u,k,P,Me,0),Le=hn("scroller-end",u,k,P,Me,0,S),je=S["offset"+P.op.d2];var Je=Xt(Ao(k,"content")||k);Re=this.markerStart=hn("start",u,Je,P,Me,je,0,E),Ne=this.markerEnd=hn("end",u,Je,P,Me,je,0,E),E&&(Fe=H.quickSetter([Re,Ne],P.a,bt)),!K&&!(fo.length&&Ao(k,"fixedMarkers")===!0)&&(Jr(be?Ze:k),H.set([S,Le],{force3D:!0}),Ye=H.quickSetter(S,P.a,bt),lt=H.quickSetter(Le,P.a,bt))}if(E){var U=E.vars.onUpdate,$=E.vars.onUpdateParams;E.eventCallback("onUpdate",function(){b.update(0,0,1),U&&U.apply(E,$||[])})}if(b.previous=function(){return Ie[Ie.indexOf(b)-1]},b.next=function(){return Ie[Ie.indexOf(b)+1]},b.revert=function(_,Q){if(!Q)return b.kill(!0);var z=_!==!1||!b.enabled,oe=At;z!==b.isReverted&&(z&&(qe=Math.max(R(),b.scroll.rec||0),re=b.progress,ft=n&&n.progress()),Re&&[Re,Ne,S,Le].forEach(function(Ve){return Ve.style.display=z?"none":"block"}),z&&(At=b,b.update(z)),l&&(!C||!b.isActive)&&(z?sl(l,he,Ue):ni(l,he,oo(l),ye)),z||b.update(z),At=oe,b.isReverted=z)},b.refresh=function(_,Q,z,oe){if(!((At||!b.enabled)&&!Q)){if(l&&_&&no){Pt(e,"scrollEnd",er);return}!$t&&Te&&Te(b),At=b,pe.tween&&!z&&(pe.tween.kill(),pe.tween=0),J&&J.pause(),g&&n&&(n.revert({kill:!1}).invalidate(),n.getChildren?n.getChildren(!0,!0,!1).forEach(function(Kt){return Kt.vars.immediateRender&&Kt.render(0,!0,!0)}):n.vars.immediateRender&&n.render(0,!0,!0)),b.isReverted||b.revert(!0,!0),b._subPinOffset=!1;var Ve=W(),ae=we(),Pe=E?E.duration():ho(k,P),ct=j<=.01||!j,Qe=0,He=oe||0,Be=$o(z)?z.end:s.end,mt=s.endTrigger||d,Ke=$o(z)?z.start:s.start||(s.start===0||!d?0:l?"0 0":"0 100%"),Ft=b.pinnedContainer=s.pinnedContainer&&Xt(s.pinnedContainer,b),jt=d&&Math.max(0,Ie.indexOf(b))||0,vt=jt,yt,Mt,go,Ko,ut,dt,Bt,ks,Es,St,xt,Lo,es;for(te&&$o(z)&&(Lo=H.getProperty(S,P.p),es=H.getProperty(Le,P.p));vt-- >0;)dt=Ie[vt],dt.end||dt.refresh(0,1)||(At=b),Bt=dt.pin,Bt&&(Bt===d||Bt===l||Bt===Ft)&&!dt.isReverted&&(St||(St=[]),St.unshift(dt),dt.revert(!0,!0)),dt!==Ie[vt]&&(jt--,vt--);for(Lt(Ke)&&(Ke=Ke(b)),Ke=zi(Ke,"start",b),N=Zi(Ke,d,Ve,P,R(),Re,S,b,ae,ge,K,Pe,E,b._startClamp&&"_startClamp")||(l?-.001:0),Lt(Be)&&(Be=Be(b)),Qt(Be)&&!Be.indexOf("+=")&&(~Be.indexOf(" ")?Be=(Qt(Ke)?Ke.split(" ")[0]:"")+Be:(Qe=In(Be.substr(2),Ve),Be=Qt(Ke)?Ke:(E?H.utils.mapRange(0,E.duration(),E.scrollTrigger.start,E.scrollTrigger.end,N):N)+Qe,mt=d)),Be=zi(Be,"end",b),xe=Math.max(N,Zi(Be||(mt?"100% 0":Pe),mt,Ve,P,R()+Qe,Ne,Le,b,ae,ge,K,Pe,E,b._endClamp&&"_endClamp"))||-.001,Qe=0,vt=jt;vt--;)dt=Ie[vt]||{},Bt=dt.pin,Bt&&dt.start-dt._pinPush<=N&&!E&&dt.end>0&&(yt=dt.end-(b._startClamp?Math.max(0,dt.start):dt.start),(Bt===d&&dt.start-dt._pinPush<N||Bt===Ft)&&isNaN(Ke)&&(Qe+=yt*(1-dt.progress)),Bt===l&&(He+=yt));if(N+=Qe,xe+=Qe,b._startClamp&&(b._startClamp+=Qe),b._endClamp&&!$t&&(b._endClamp=xe||-.001,xe=Math.min(xe,ho(k,P))),j=xe-N||(N-=.01)&&.001,ct&&(re=H.utils.clamp(0,1,H.utils.normalize(N,xe,qe))),b._pinPush=He,Re&&Qe&&(yt={},yt[P.a]="+="+Qe,Ft&&(yt[P.p]="-="+R()),H.set([Re,Ne],yt)),l&&!(wi&&b.end>=ho(k,P)))yt=oo(l),Ko=P===wt,go=R(),ne=parseFloat(se(P.a))+He,!Pe&&xe>1&&(xt=(be?et.scrollingElement||Zt:k).style,xt={style:xt,value:xt["overflow"+P.a.toUpperCase()]},be&&oo(Ze)["overflow"+P.a.toUpperCase()]!=="scroll"&&(xt.style["overflow"+P.a.toUpperCase()]="scroll")),ni(l,he,yt),ce=fn(l),Mt=bo(l,!0),ks=K&&Do(k,Ko?zt:wt)(),h?(ye=[h+P.os2,j+He+bt],ye.t=he,vt=h===gt?Xn(l,P)+j+He:0,vt&&(ye.push(P.d,vt+bt),he.style.flexBasis!=="auto"&&(he.style.flexBasis=vt+bt)),vs(ye),Ft&&Ie.forEach(function(Kt){Kt.pin===Ft&&Kt.vars.pinSpacing!==!1&&(Kt._subPinOffset=!0)}),K&&R(qe)):(vt=Xn(l,P),vt&&he.style.flexBasis!=="auto"&&(he.style.flexBasis=vt+bt)),K&&(ut={top:Mt.top+(Ko?go-N:ks)+bt,left:Mt.left+(Ko?ks:go-N)+bt,boxSizing:"border-box",position:"fixed"},ut[Yo]=ut["max"+Ss]=Math.ceil(Mt.width)+bt,ut[Vo]=ut["max"+Ai]=Math.ceil(Mt.height)+bt,ut[to]=ut[to+Ys]=ut[to+Hs]=ut[to+Vs]=ut[to+Xs]="0",ut[gt]=yt[gt],ut[gt+Ys]=yt[gt+Ys],ut[gt+Hs]=yt[gt+Hs],ut[gt+Vs]=yt[gt+Vs],ut[gt+Xs]=yt[gt+Xs],$e=il(Ue,ut,C),$t&&R(0)),n?(Es=n._initted,ei(1),n.render(n.duration(),!0,!0),Xe=se(P.a)-ne+j+He,rt=Math.abs(j-Xe)>1,K&&rt&&$e.splice($e.length-2,2),n.render(0,!0,!0),Es||n.invalidate(!0),n.parent||n.totalTime(n.totalTime()),ei(0)):Xe=j,xt&&(xt.value?xt.style["overflow"+P.a.toUpperCase()]=xt.value:xt.style.removeProperty("overflow-"+P.a));else if(d&&R()&&!E)for(Mt=d.parentNode;Mt&&Mt!==Ze;)Mt._pinOffset&&(N-=Mt._pinOffset,xe-=Mt._pinOffset),Mt=Mt.parentNode;St&&St.forEach(function(Kt){return Kt.revert(!1,!0)}),b.start=N,b.end=xe,Se=ve=$t?qe:R(),!E&&!$t&&!_o&&(Se<qe&&R(qe),b.scroll.rec=0),b.revert(!1,!0),D=Rt(),ie&&(Ee=-1,ie.restart(!0)),At=0,n&&B&&(n._initted||ft)&&n.progress()!==ft&&n.progress(ft||0,!0).render(n.time(),!0,!0),(ct||re!==b.progress||E||g||n&&!n._initted)&&(n&&!B&&(n._initted||re||n.vars.immediateRender!==!1)&&n.totalProgress(E&&N<-.001&&!re?H.utils.normalize(N,xe,0):re,!0),b.progress=ct||(Se-N)/j===re?0:re),l&&h&&(he._pinOffset=Math.round(b.progress*Xe)),J&&J.invalidate(),isNaN(Lo)||(Lo-=H.getProperty(S,P.p),es-=H.getProperty(Le,P.p),mn(S,P,Lo),mn(Re,P,Lo-(oe||0)),mn(Le,P,es),mn(Ne,P,es-(oe||0))),ct&&!$t&&b.update(),c&&!$t&&!le&&(le=!0,c(b),le=!1)}},b.getVelocity=function(){return(R()-ve)/(Rt()-Ds)*1e3||0},b.endAnimation=function(){Is(b.callbackAnimation),n&&(J?J.progress(1):n.paused()?B||Is(n,b.direction<0,1):Is(n,n.reversed()))},b.labelToScroll=function(_){return n&&n.labels&&(N||b.refresh()||N)+n.labels[_]/n.duration()*j||0},b.getTrailing=function(_){var Q=Ie.indexOf(b),z=b.direction>0?Ie.slice(0,Q).reverse():Ie.slice(Q+1);return(Qt(_)?z.filter(function(oe){return oe.vars.preventOverlaps===_}):z).filter(function(oe){return b.direction>0?oe.end<=N:oe.start>=xe})},b.update=function(_,Q,z){if(!(E&&!z&&!_)){var oe=$t===!0?qe:b.scroll(),Ve=_?0:(oe-N)/j,ae=Ve<0?0:Ve>1?1:Ve||0,Pe=b.progress,ct,Qe,He,Be,mt,Ke,Ft,jt;if(Q&&(ve=Se,Se=E?R():oe,M&&(ze=ee,ee=n&&!B?n.totalProgress():ae)),m&&l&&!At&&!ln&&no&&(!ae&&N<oe+(oe-ve)/(Rt()-Ds)*m?ae=1e-4:ae===1&&xe>oe+(oe-ve)/(Rt()-Ds)*m&&(ae=.9999)),ae!==Pe&&b.enabled){if(ct=b.isActive=!!ae&&ae<1,Qe=!!Pe&&Pe<1,Ke=ct!==Qe,mt=Ke||!!ae!=!!Pe,b.direction=ae>Pe?1:-1,b.progress=ae,mt&&!At&&(He=ae&&!Pe?0:ae===1?1:Pe===1?2:3,B&&(Be=!Ke&&Z[He+1]!=="none"&&Z[He+1]||Z[He],jt=n&&(Be==="complete"||Be==="reset"||Be in n))),I&&(Ke||jt)&&(jt||p||!n)&&(Lt(I)?I(b):b.getTrailing(I).forEach(function(go){return go.endAnimation()})),B||(J&&!At&&!ln?(J._dp._time-J._start!==J._time&&J.render(J._dp._time-J._start),J.resetTo?J.resetTo("totalProgress",ae,n._tTime/n._tDur):(J.vars.totalProgress=ae,J.invalidate().restart())):n&&n.totalProgress(ae,!!(At&&(D||_)))),l){if(_&&h&&(he.style[h+P.os2]=at),!K)fe(Fs(ne+Xe*ae));else if(mt){if(Ft=!_&&ae>Pe&&xe+1>oe&&oe+1>=ho(k,P),C)if(!_&&(ct||Ft)){var vt=bo(l,!0),yt=oe-N;Ji(l,Ze,vt.top+(P===wt?yt:0)+bt,vt.left+(P===wt?0:yt)+bt)}else Ji(l,he);vs(ct||Ft?$e:ce),rt&&ae<1&&ct||fe(ne+(ae===1&&!Ft?Xe:0))}}M&&!pe.tween&&!At&&!ln&&ie.restart(!0),r&&(Ke||w&&ae&&(ae<1||!ti))&&Js(r.targets).forEach(function(go){return go.classList[ct||w?"add":"remove"](r.className)}),a&&!B&&!_&&a(b),mt&&!At?(B&&(jt&&(Be==="complete"?n.pause().totalProgress(1):Be==="reset"?n.restart(!0).pause():Be==="restart"?n.restart(!0):n[Be]()),a&&a(b)),(Ke||!ti)&&(f&&Ke&&ts(b,f),ue[He]&&ts(b,ue[He]),w&&(ae===1?b.kill(!1,1):ue[He]=0),Ke||(He=ae===1?1:3,ue[He]&&ts(b,ue[He]))),A&&!ct&&Math.abs(b.getVelocity())>(Bs(A)?A:2500)&&(Is(b.callbackAnimation),J?J.progress(1):Is(n,Be==="reverse"?1:!ae,1))):B&&a&&!At&&a(b)}if(lt){var Mt=E?oe/E.duration()*(E._caScrollDist||0):oe;Ye(Mt+(S._isFlipped?1:0)),lt(Mt)}Fe&&Fe(-oe/E.duration()*(E._caScrollDist||0))}},b.enable=function(_,Q){b.enabled||(b.enabled=!0,Pt(k,"resize",Os),be||Pt(k,"scroll",ss),Te&&Pt(e,"refreshInit",Te),_!==!1&&(b.progress=re=0,Se=ve=Ee=R()),Q!==!1&&b.refresh())},b.getTween=function(_){return _&&pe?pe.tween:J},b.setPositions=function(_,Q,z,oe){if(E){var Ve=E.scrollTrigger,ae=E.duration(),Pe=Ve.end-Ve.start;_=Ve.start+Pe*_/ae,Q=Ve.start+Pe*Q/ae}b.refresh(!1,!1,{start:Hi(_,z&&!!b._startClamp),end:Hi(Q,z&&!!b._endClamp)},oe),b.update()},b.adjustPinSpacing=function(_){if(ye&&_){var Q=ye.indexOf(P.d)+1;ye[Q]=parseFloat(ye[Q])+_+bt,ye[1]=parseFloat(ye[1])+_+bt,vs(ye)}},b.disable=function(_,Q){if(_!==!1&&b.revert(!0,!0),b.enabled&&(b.enabled=b.isActive=!1,Q||J&&J.pause(),qe=0,Ge&&(Ge.uncache=1),Te&&Ct(e,"refreshInit",Te),ie&&(ie.pause(),pe.tween&&pe.tween.kill()&&(pe.tween=0)),!be)){for(var z=Ie.length;z--;)if(Ie[z].scroller===k&&Ie[z]!==b)return;Ct(k,"resize",Os),be||Ct(k,"scroll",ss)}},b.kill=function(_,Q){b.disable(_,Q),J&&!Q&&J.kill(),u&&delete Mi[u];var z=Ie.indexOf(b);z>=0&&Ie.splice(z,1),z===Ut&&_n>0&&Ut--,z=0,Ie.forEach(function(oe){return oe.scroller===b.scroller&&(z=1)}),z||$t||_o||(b.scroll.rec=0),n&&(n.scrollTrigger=null,_&&n.revert({kill:!1}),Q||n.kill()),Re&&[Re,Ne,S,Le].forEach(function(oe){return oe.parentNode&&oe.parentNode.removeChild(oe)}),js===b&&(js=0),l&&(Ge&&(Ge.uncache=1),z=0,Ie.forEach(function(oe){return oe.pin===l&&z++}),z||(Ge.spacer=0)),s.onKill&&s.onKill(b)},Ie.push(b),b.enable(!1,!1),X&&X(b),n&&n.add&&!j){var de=b.update;b.update=function(){b.update=de,_e.cache++,N||xe||b.refresh()},H.delayedCall(.01,b.update),j=.01,N=xe=0}else b.refresh();l&&ol()},e.register=function(s){return ls||(H=s||Wa(),ja()&&window.document&&e.enable(),ls=Ls),ls},e.defaults=function(s){if(s)for(var n in s)pn[n]=s[n];return pn},e.disable=function(s,n){Ls=0,Ie.forEach(function(a){return a[n?"kill":"disable"](s)}),Ct(Ae,"wheel",ss),Ct(et,"scroll",ss),clearInterval(rn),Ct(et,"touchcancel",uo),Ct(Ze,"touchstart",uo),dn(Ct,et,"pointerdown,touchstart,mousedown",Xi),dn(Ct,et,"pointerup,touchend,mouseup",Yi),Hn.kill(),cn(Ct);for(var i=0;i<_e.length;i+=3)un(Ct,_e[i],_e[i+1]),un(Ct,_e[i],_e[i+2])},e.enable=function(){if(Ae=window,et=document,Zt=et.documentElement,Ze=et.body,H){if(Js=H.utils.toArray,zs=H.utils.clamp,bi=H.core.context||uo,ei=H.core.suppressOverwrites||uo,ki=Ae.history.scrollRestoration||"auto",Si=Ae.pageYOffset||0,H.core.globals("ScrollTrigger",e),Ze){Ls=1,gs=document.createElement("div"),gs.style.height="100vh",gs.style.position="absolute",nr(),qr(),ht.register(H),e.isTouch=ht.isTouch,ko=ht.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),yi=ht.isTouch===1,Pt(Ae,"wheel",ss),Pi=[Ae,et,Zt,Ze],H.matchMedia?(e.matchMedia=function(c){var p=H.matchMedia(),d;for(d in c)p.add(d,c[d]);return p},H.addEventListener("matchMediaInit",function(){or(),Ri()}),H.addEventListener("matchMediaRevert",function(){return tr()}),H.addEventListener("matchMedia",function(){Ho(0,1),Jo("matchMedia")}),H.matchMedia().add("(orientation: portrait)",function(){return si(),si})):console.warn("Requires GSAP 3.11.0 or later"),si(),Pt(et,"scroll",ss);var s=Ze.hasAttribute("style"),n=Ze.style,i=n.borderTopStyle,a=H.core.Animation.prototype,r,u;for(a.revert||Object.defineProperty(a,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle="solid",r=bo(Ze),wt.m=Math.round(r.top+wt.sc())||0,zt.m=Math.round(r.left+zt.sc())||0,i?n.borderTopStyle=i:n.removeProperty("border-top-style"),s||(Ze.setAttribute("style",""),Ze.removeAttribute("style")),rn=setInterval(Wi,250),H.delayedCall(.5,function(){return ln=0}),Pt(et,"touchcancel",uo),Pt(Ze,"touchstart",uo),dn(Pt,et,"pointerdown,touchstart,mousedown",Xi),dn(Pt,et,"pointerup,touchend,mouseup",Yi),vi=H.utils.checkPrefix("transform"),Rn.push(vi),ls=Rt(),Hn=H.delayedCall(.2,Ho).pause(),cs=[et,"visibilitychange",function(){var c=Ae.innerWidth,p=Ae.innerHeight;et.hidden?(Ui=c,$i=p):(Ui!==c||$i!==p)&&Os()},et,"DOMContentLoaded",Ho,Ae,"load",Ho,Ae,"resize",Os],cn(Pt),Ie.forEach(function(c){return c.enable(0,1)}),u=0;u<_e.length;u+=3)un(Ct,_e[u],_e[u+1]),un(Ct,_e[u],_e[u+2])}else if(et){var f=function c(){e.enable(),et.removeEventListener("DOMContentLoaded",c)};et.addEventListener("DOMContentLoaded",f)}}},e.config=function(s){"limitCallbacks"in s&&(ti=!!s.limitCallbacks);var n=s.syncInterval;n&&clearInterval(rn)||(rn=n)&&setInterval(Wi,n),"ignoreMobileResize"in s&&(yi=e.isTouch===1&&s.ignoreMobileResize),"autoRefreshEvents"in s&&(cn(Ct)||cn(Pt,s.autoRefreshEvents||"none"),Xa=(s.autoRefreshEvents+"").indexOf("resize")===-1)},e.scrollerProxy=function(s,n){var i=Xt(s),a=_e.indexOf(i),r=Qo(i);~a&&_e.splice(a,r?6:2),n&&(r?fo.unshift(Ae,n,Ze,n,Zt,n):fo.unshift(i,n))},e.clearMatchMedia=function(s){Ie.forEach(function(n){return n._ctx&&n._ctx.query===s&&n._ctx.kill(!0,!0)})},e.isInViewport=function(s,n,i){var a=(Qt(s)?Xt(s):s).getBoundingClientRect(),r=a[i?Yo:Vo]*n||0;return i?a.right-r>0&&a.left+r<Ae.innerWidth:a.bottom-r>0&&a.top+r<Ae.innerHeight},e.positionInViewport=function(s,n,i){Qt(s)&&(s=Xt(s));var a=s.getBoundingClientRect(),r=a[i?Yo:Vo],u=n==null?r/2:n in Yn?Yn[n]*r:~n.indexOf("%")?parseFloat(n)*r/100:parseFloat(n)||0;return i?(a.left+u)/Ae.innerWidth:(a.top+u)/Ae.innerHeight},e.killAll=function(s){if(Ie.slice(0).forEach(function(i){return i.vars.id!=="ScrollSmoother"&&i.kill()}),s!==!0){var n=Zo.killAll||[];Zo={},n.forEach(function(i){return i()})}},e})();Ce.version="3.15.1";Ce.saveStyles=function(e){return e?Js(e).forEach(function(t){if(t&&t.style){var o=qt.indexOf(t);o>=0&&qt.splice(o,5),qt.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),H.core.getCache(t),bi())}}):qt};Ce.revert=function(e,t){return Ri(!e,t)};Ce.create=function(e,t){return new Ce(e,t)};Ce.refresh=function(e){return e?Os(!0):(ls||Ce.register())&&Ho(!0)};Ce.update=function(e){return++_e.cache&&So(e===!0?2:0)};Ce.clearScrollMemory=sr;Ce.maxScroll=function(e,t){return ho(e,t?zt:wt)};Ce.getScrollFunc=function(e,t){return Do(Xt(e),t?zt:wt)};Ce.getById=function(e){return Mi[e]};Ce.getAll=function(){return Ie.filter(function(e){return e.vars.id!=="ScrollSmoother"})};Ce.isScrolling=function(){return!!no};Ce.snapDirectional=_i;Ce.addEventListener=function(e,t){var o=Zo[e]||(Zo[e]=[]);~o.indexOf(t)||o.push(t)};Ce.removeEventListener=function(e,t){var o=Zo[e],s=o&&o.indexOf(t);s>=0&&o.splice(s,1)};Ce.batch=function(e,t){var o=[],s={},n=t.interval||.016,i=t.batchMax||1e9,a=function(f,c){var p=[],d=[],l=H.delayedCall(n,function(){c(p,d),p=[],d=[]}).pause();return function(h){p.length||l.restart(!0),p.push(h.trigger),d.push(h),i<=p.length&&l.progress(1)}},r;for(r in t)s[r]=r.substr(0,2)==="on"&&Lt(t[r])&&r!=="onRefreshInit"?a(r,t[r]):t[r];return Lt(i)&&(i=i(),Pt(Ce,"refresh",function(){return i=t.batchMax()})),Js(e).forEach(function(u){var f={};for(r in s)f[r]=s[r];f.trigger=u,o.push(Ce.create(f))}),o};var ea=function(t,o,s,n){return o>n?t(n):o<0&&t(0),s>n?(n-o)/(s-o):s<0?o/(o-s):1},ii=function e(t,o){o===!0?t.style.removeProperty("touch-action"):t.style.touchAction=o===!0?"auto":o?"pan-"+o+(ht.isTouch?" pinch-zoom":""):"none",t===Zt&&e(Ze,o)},gn={auto:1,scroll:1},rl=function(t){var o=t.event,s=t.target,n=t.axis,i=(o.changedTouches?o.changedTouches[0]:o).target,a=i._gsap||H.core.getCache(i),r=Rt(),u;if(!a._isScrollT||r-a._isScrollT>2e3){for(;i&&i!==Ze&&(i.scrollHeight<=i.clientHeight&&i.scrollWidth<=i.clientWidth||!(gn[(u=oo(i)).overflowY]||gn[u.overflowX]));)i=i.parentNode;a._isScroll=i&&i!==s&&!Qo(i)&&(gn[(u=oo(i)).overflowY]||gn[u.overflowX]),a._isScrollT=r}(a._isScroll||n==="x")&&(o.stopPropagation(),o._gsapAllow=!0)},ar=function(t,o,s,n){return ht.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:o,onWheel:n=n&&rl,onPress:n,onDrag:n,onScroll:n,onEnable:function(){return s&&Pt(et,ht.eventTypes[0],oa,!1,!0)},onDisable:function(){return Ct(et,ht.eventTypes[0],oa,!0)}})},ll=/(input|label|select|textarea)/i,ta,oa=function(t){var o=ll.test(t.target.tagName);(o||ta)&&(t._gsapAllow=!0,ta=o)},cl=function(t){$o(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var o=t,s=o.normalizeScrollX,n=o.momentum,i=o.allowNestedScroll,a=o.onRelease,r,u,f=Xt(t.target)||Zt,c=H.core.globals().ScrollSmoother,p=c&&c.get(),d=ko&&(t.content&&Xt(t.content)||p&&t.content!==!1&&!p.smooth()&&p.content()),l=Do(f,wt),h=Do(f,zt),g=1,m=(ht.isTouch&&Ae.visualViewport?Ae.visualViewport.scale*Ae.visualViewport.width:Ae.outerWidth)/Ae.innerWidth,y=0,v=Lt(n)?function(){return n(r)}:function(){return n||2.8},w,M,C=ar(f,t.type,!0,i),x=function(){return M=!1},E=uo,A=uo,I=function(){u=ho(f,wt),A=zs(ko?1:0,u),s&&(E=zs(0,ho(f,zt))),w=jo},P=function(){d._gsap.y=Fs(parseFloat(d._gsap.y)+l.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",l.offset=l.cacheID=0},B=function(){if(M){requestAnimationFrame(x);var te=Fs(r.deltaY/2),ge=A(l.v-te);if(d&&ge!==l.v+l.offset){l.offset=ge-l.v;var b=Fs((parseFloat(d&&d._gsap.y)||0)-l.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+b+", 0, 1)",d._gsap.y=b+"px",l.cacheID=_e.cache,So()}return!0}l.offset&&P(),M=!0},k,V,be,K,ue=function(){I(),k.isActive()&&k.vars.scrollY>u&&(l()>u?k.progress(1)&&l(u):k.resetTo("scrollY",u))};return d&&H.set(d,{y:"+=0"}),t.ignoreCheck=function(Z){return ko&&Z.type==="touchmove"&&B()||g>1.05&&Z.type!=="touchstart"||r.isGesturing||Z.touches&&Z.touches.length>1},t.onPress=function(){M=!1;var Z=g;g=Fs((Ae.visualViewport&&Ae.visualViewport.scale||1)/m),k.pause(),Z!==g&&ii(f,g>1.01?!0:s?!1:"x"),V=h(),be=l(),I(),w=jo},t.onRelease=t.onGestureStart=function(Z,te){if(l.offset&&P(),!te)K.restart(!0);else{_e.cache++;var ge=v(),b,Te;s&&(b=h(),Te=b+ge*.05*-Z.velocityX/.227,ge*=ea(h,b,Te,ho(f,zt)),k.vars.scrollX=E(Te)),b=l(),Te=b+ge*.05*-Z.velocityY/.227,ge*=ea(l,b,Te,ho(f,wt)),k.vars.scrollY=A(Te),k.invalidate().duration(ge).play(.01),(ko&&k.vars.scrollY>=u||b>=u-1)&&H.to({},{onUpdate:ue,duration:ge})}a&&a(Z)},t.onWheel=function(){k._ts&&k.pause(),Rt()-y>1e3&&(w=0,y=Rt())},t.onChange=function(Z,te,ge,b,Te){if(jo!==w&&I(),te&&s&&h(E(b[2]===te?V+(Z.startX-Z.x):h()+te-b[1])),ge){l.offset&&P();var W=Te[2]===ge,we=W?be+Z.startY-Z.y:l()+ge-Te[1],Ee=A(we);W&&we!==Ee&&(be+=Ee-we),l(Ee)}(ge||te)&&So()},t.onEnable=function(){ii(f,s?!1:"x"),Ce.addEventListener("refresh",ue),Pt(Ae,"resize",ue),l.smooth&&(l.target.style.scrollBehavior="auto",l.smooth=h.smooth=!1),C.enable()},t.onDisable=function(){ii(f,!0),Ct(Ae,"resize",ue),Ce.removeEventListener("refresh",ue),C.kill()},t.lockAxis=t.lockAxis!==!1,r=new ht(t),r.iOS=ko,ko&&!l()&&l(1),ko&&H.ticker.add(uo),K=r._dc,k=H.to(r,{ease:"power4",paused:!0,inherit:!1,scrollX:s?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:ir(l,l(),function(){return k.pause()})},onUpdate:So,onComplete:K.vars.onComplete}),r};Ce.sort=function(e){if(Lt(e))return Ie.sort(e);var t=Ae.pageYOffset||0;return Ce.getAll().forEach(function(o){return o._sortY=o.trigger?t+o.trigger.getBoundingClientRect().top:o.start+Ae.innerHeight}),Ie.sort(e||function(o,s){return(o.vars.refreshPriority||0)*-1e6+(o.vars.containerAnimation?1e6:o._sortY)-((s.vars.containerAnimation?1e6:s._sortY)+(s.vars.refreshPriority||0)*-1e6)})};Ce.observe=function(e){return new ht(e)};Ce.normalizeScroll=function(e){if(typeof e>"u")return Nt;if(e===!0&&Nt)return Nt.enable();if(e===!1){Nt&&Nt.kill(),Nt=e;return}var t=e instanceof ht?e:cl(e);return Nt&&Nt.target===t.target&&Nt.kill(),Qo(t.target)&&(Nt=t),t};Ce.core={_getVelocityProp:gi,_inputObserver:ar,_scrollers:_e,_proxies:fo,bridge:{ss:function(){no||Jo("scrollStart"),no=Rt()},ref:function(){return At}}};Wa()&&H.registerPlugin(Ce);const _t=[{id:"scene-1",chapter:"01",label:"Identity",start:0,end:.14,headline:{before:"Răzvan-Claudiu ",italic:"Cosma"},copy:["Machine Learning, Computer Vision & Scalable Systems — MSc Informatics at TUM."]},{id:"scene-2",chapter:"02",label:"Architecture",start:.14,end:.3,headline:{before:"Built from ",italic:"First",after:" Principles"},copy:["From low-level FPGA logic and C++ rendering pipelines to Vision Transformers and distributed microservices."]},{id:"scene-3",chapter:"03",label:"Research",start:.3,end:.46,headline:{before:"Seeing in ",italic:"Three",after:" Dimensions"},copy:["Replaced sparse clinical OCT interpolation with a ResUNet trained on perceptual loss to reconstruct dense retinal volumes.","A fine-tuned DINOv3 Vision Transformer isolates the RPE surface to track volumetric drusen evolution over time."]},{id:"scene-4",chapter:"04",label:"Trajectory",start:.46,end:.61,headline:{before:"Engineering at ",italic:"Scale"},copy:["Production software delivery across Bosch, NTT DATA, and European research institutions."]},{id:"scene-5",chapter:"05",label:"Systems",start:.61,end:.75,headline:{before:"From Silicon to ",italic:"Cloud"},copy:["Hardware VHDL MMX SIMD units and C++/OpenGL engines paired with Point-Quadtree spatial routing.","Event-driven AWS microservices over FastAPI, RabbitMQ, WebSockets, and a local Phi-3 support assistant."]},{id:"scene-6",chapter:"06",label:"Works",start:.75,end:.9,headline:{before:"Selected ",italic:"Works"},copy:["Six engineered systems across medical imaging, distributed cloud, explainable ML, and graphics. Select any plate to inspect."]},{id:"scene-7",chapter:"07",label:"Horizon",start:.9,end:1,headline:{before:"Recognition & ",italic:"Next"},copy:["Awarded at TUM.ai EHL Finale (BMW Group) and TU Sofia, alongside international hackathons and engineering volunteering."]}],rr=[{index:"01",title:"ML & Computer Vision",detail:"PyTorch, DINOv3, GenAI, XGBoost",side:"left"},{index:"02",title:"Backend & Cloud",detail:"FastAPI, Spring Boot, RabbitMQ, AWS, K8s",side:"right"},{index:"03",title:"Systems & Hardware",detail:"C/C++, VHDL FPGA, OpenGL, Embedded",side:"left"},{index:"04",title:"Applied Research",detail:"TUM MSc, 3D Medical Imaging",side:"right"}],Di=[{id:"tum-msc",period:"Oct. 2026 – Present",organization:"Technical University of Munich",role:"MSc in Informatics",detail:"Machine Learning & Data Analysis",side:"left",progressCenter:.48},{id:"ntt-data",period:"Dec. 2025 – Jun. 2026",organization:"NTT DATA Romania",role:"Software Developer",detail:"Spring Boot REST APIs, Agile & Enterprise Systems",side:"right",progressCenter:.514},{id:"bosch",period:"Aug. 2025 – Oct. 2025",organization:"Bosch Romania",role:"Software Developer",detail:"80% faster Python pipelines, Flask/SQL & Monitoring",side:"left",progressCenter:.548},{id:"tucn-porto",period:"2022 – Jul. 2026",organization:"TUCN & University of Porto",role:"BEng CS & Erasmus",detail:"Informatics & Computing Engineering",side:"right",progressCenter:.586}],lr=["TUM.ai EHL Finale · BMW Group (2026)","Best Project Award · TU Sofia (Nov. 2025)","Innovation Labs Accelerator (Mar. 2024)","JunctionX Budapest (Nov. 2023)","Cloudflight Coding Contest (38th & 39th)","First Tech Challenge (2018 & 2019)","ESN Cluj-Napoca & NASA Space Apps"];function sa(e){const t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="fixed",t.style.top="0",t.style.left="-9999px",t.style.opacity="0",document.body.appendChild(t),t.focus(),t.select(),t.setSelectionRange(0,e.length);let o=!1;try{o=document.execCommand("copy")}catch{o=!1}return document.body.removeChild(t),o}function dl(e,t){const o=e.querySelector(".timeline-toggle-label, .toggle-label, [data-toggle-label], span");if(o){o.textContent=t;return}const s=Array.from(e.childNodes).find(n=>n.nodeType===Node.TEXT_NODE&&(n.nodeValue??"").trim().length>0);if(s&&e.children.length>0){s.nodeValue=`${t} `;return}e.textContent=t}function vn(e,t,o){return Math.max(t,Math.min(o,e))}function ul(e){const t=window.matchMedia("(pointer: fine)"),o=window.matchMedia("(prefers-reduced-motion: reduce)");if(!t.matches||o.matches)return;const s=new Set([...Array.from(e.querySelectorAll(".cv-action-btn, .chrome-btn")),...Array.from(document.querySelectorAll(".cv-action-btn, .chrome-btn"))]),n=4.5;s.forEach(i=>{const a=()=>{i.style.transform="translate3d(0,0,0)"};i.addEventListener("mousemove",r=>{if(!t.matches||o.matches){a();return}const u=i.getBoundingClientRect();if(u.width===0||u.height===0)return;const f=vn((r.clientX-(u.left+u.width/2))/(u.width/2),-1,1),c=vn((r.clientY-(u.top+u.height/2))/(u.height/2),-1,1),p=vn(f*n,-5,5),d=vn(c*n,-5,5);i.style.transform=`translate3d(${p.toFixed(2)}px,${d.toFixed(2)}px,0)`}),i.addEventListener("mouseleave",a),i.addEventListener("blur",a)})}function pl(e,t){var l;const o=Array.from(e.querySelectorAll(".copy-email-btn")),s=e.querySelector(".copy-feedback");let n;o.forEach(h=>{h.addEventListener("click",async()=>{const g=h.dataset.email??h.getAttribute("data-email")??"";if(g){if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")try{await navigator.clipboard.writeText(g)}catch{sa(g)}else sa(g);s&&(s.hasAttribute("aria-live")||s.setAttribute("aria-live","polite"),s.textContent="Email copied to clipboard",n!==void 0&&window.clearTimeout(n),n=window.setTimeout(()=>{s.textContent="",n=void 0},2400))}})}),Array.from(e.querySelectorAll(".print-cv-btn")).forEach(h=>{h.addEventListener("click",()=>{window.print()})});const a=Array.from(e.querySelectorAll("[data-timeline-filter]")),r=Array.from(e.querySelectorAll(".timeline-entry"));a.forEach(h=>{h.addEventListener("click",()=>{const g=(h.dataset.timelineFilter??"all").trim().toLowerCase();a.forEach(m=>{m.setAttribute("aria-pressed",m===h?"true":"false")}),r.forEach(m=>{const y=(m.dataset.kind??"").trim().toLowerCase(),v=g==="all"||y===g;m.hidden=!v,m.style.display=v?"":"none"})})}),Array.from(e.querySelectorAll(".timeline-toggle")).forEach(h=>{h.addEventListener("click",()=>{const m=!(h.getAttribute("aria-expanded")==="true");h.setAttribute("aria-expanded",String(m));const y=h.getAttribute("aria-controls");if(y){const v=e.querySelector(`#${CSS.escape(y)}`)??document.getElementById(y);v&&(v.hidden=!m)}dl(h,m?"Hide details":"Show details")})});const f=Array.from(e.querySelectorAll("[data-project-filter]")),c=Array.from(e.querySelectorAll(".project-entry")),p=e.querySelector("[data-project-count], [data-projects-count], #project-count, .project-count, .projects-count"),d=((l=p==null?void 0:p.textContent)==null?void 0:l.trim())??"";f.forEach(h=>{h.addEventListener("click",()=>{const g=(h.dataset.projectFilter??"all").trim(),m=g.toLowerCase();f.forEach(v=>{v.setAttribute("aria-pressed",v===h?"true":"false")});let y=0;if(c.forEach(v=>{const w=(v.dataset.category??"").trim(),M=m==="all"||w===g||w.toLowerCase()===m;v.hidden=!M,v.style.display=M?"":"none",M&&(y+=1)}),p){const v=c.length,w=y===1?"project":"projects",M=v===1?"project":"projects";p.dataset.count=String(y),/^\d+$/.test(d)?p.textContent=String(y):/\bof\b/i.test(d)?p.textContent=`Showing ${y} of ${v} ${M}`:/^showing\b/i.test(d)?p.textContent=y===v?`Showing ${y} ${w}`:`Showing ${y} of ${v} ${w}`:p.textContent=y===v?`${y} ${w}`:`${y} of ${v} ${w}`}})}),e.addEventListener("click",h=>{const g=h.target;if(!(g instanceof Element))return;const m=g.closest("[data-open-project]");if(!m||!e.contains(m))return;const y=m.dataset.openProject??m.getAttribute("data-open-project");y&&t(y)}),ul(e)}const Ht={tagline:"Machine Learning, Computer Vision & Scalable Systems — MSc Informatics at TUM.",location:"Munich, Germany / Cluj-Napoca, Romania",email:"razvicosma@icloud.com",phonePrintOnly:"+40 724 966 977",githubUrl:"https://github.com/razvicosma",siteUrl:"https://razvicosma.github.io",linkedinUrl:"https://linkedin.com/in/razvicosma"},hl=[{id:"tum-msc",kind:"education",organization:"Technical University of Munich",roleOrDegree:"MSc in Informatics — Machine Learning & Data Analysis",period:"Oct. 2026 – Present",location:"Munich, Germany",logo:"./logos/tum.png",logoAlt:"Technical University of Munich logo",summary:"Graduate studies focused on statistical machine learning, computer vision, and large-scale data analysis.",highlights:["Specializing in Machine Learning and Data Analysis within the Informatics graduate track."],expandedByDefault:!1},{id:"ntt-data",kind:"experience",organization:"NTT DATA Romania",roleOrDegree:"Software Developer",period:"Dec. 2025 – Jun. 2026",location:"Cluj-Napoca, Romania",logo:"./logos/ntt.png",logoAlt:"NTT DATA Romania logo",summary:"Backend-focused software engineering across enterprise REST services and cross-stack training.",highlights:["Built a REST API from scratch using Spring Boot in an Agile team, collaborating via Git and documenting endpoints with Swagger.","Completed intensive hands-on training across the stack, covering Frontend development, QA practices, and Mainframe systems.","Studied enterprise architecture patterns and legacy system workflows prior to transitioning into a specialized backend role."],expandedByDefault:!0},{id:"tu-sofia",kind:"education",organization:"Technical University of Sofia",roleOrDegree:"Blended Intensive Program — AI & Cybersecurity",period:"Nov. 2025",location:"Sofia, Bulgaria",logo:"./logos/sofia.png",logoAlt:"Technical University of Sofia logo",summary:"Intensive European exchange program focused on applied artificial intelligence and security engineering.",highlights:["Earned the Best Project Award for a multicultural BERT-based spam detection model."],expandedByDefault:!1},{id:"bosch-ro",kind:"experience",organization:"Bosch Romania",roleOrDegree:"Software Developer",period:"Aug. 2025 – Oct. 2025",location:"Cluj-Napoca, Romania",logo:"./logos/bosch.png",logoAlt:"Bosch Romania logo",summary:"Data automation, internal web tooling, and operational reliability for distributed manufacturing stations.",highlights:["Authored Python automation scripts to gather and centralize data from distributed stations, reducing processing time by 80%.","Built a Python/Flask application backed by SQL to migrate legacy spreadsheet workflows into a scalable relational database.","Implemented automated endpoint operational monitoring to track equipment health and catch failures before causing downtime."],expandedByDefault:!0},{id:"u-porto",kind:"education",organization:"University of Porto",roleOrDegree:"Erasmus Mobility — BSc CS / BEng Informatics & Computing Engineering",period:"Feb. 2025 – Jul. 2025",location:"Porto, Portugal",logo:"./logos/porto.png",logoAlt:"University of Porto logo",summary:"Semester-long Erasmus+ academic exchange in computer science and informatics engineering.",highlights:["Completed upper-division coursework across computer science, distributed systems, and software engineering."],expandedByDefault:!1},{id:"tucn-beng",kind:"education",organization:"Technical University of Cluj-Napoca",roleOrDegree:"BEng in Computer Science & Information Technology",period:"Oct. 2022 – Jul. 2026",location:"Cluj-Napoca, Romania",logo:"./logos/utcn.png",logoAlt:"Technical University of Cluj-Napoca logo",summary:"Undergraduate engineering degree spanning algorithms, computer architecture, operating systems, and applied AI.",highlights:["Bachelor thesis focused on 3D OCT retinal drusen evolution tracking with ResUNet segmentation and DINOv3 representations."],expandedByDefault:!1}],Li=[{indexLabel:"01",projectId:"oct-3d-drusen",shortTitle:"3D OCT Drusen Tracking",subtitle:"Thesis · ResUNet + DINOv3",category:"ML & AI"},{indexLabel:"02",projectId:"energy-management-system",shortTitle:"Energy Mgmt System",subtitle:"Microservices · FastAPI + Phi-3",category:"Backend & Full-Stack"},{indexLabel:"03",projectId:"icu-los-predictor",shortTitle:"ICU Length of Stay",subtitle:"MIMIC-III · XGBoost + LIME",category:"ML & AI"},{indexLabel:"04",projectId:"ride-sharing-app",shortTitle:"Ride Sharing Platform",subtitle:"Point Quadtree · Spring + Vaadin",category:"Backend & Full-Stack"},{indexLabel:"05",projectId:"fpga-mmx-embedded",shortTitle:"FPGA MMX & Embedded",subtitle:"VHDL SIMD + C++ Robotics",category:"Systems & Graphics"},{indexLabel:"06",projectId:"tropical-grandprix",shortTitle:"Tropical GrandPrix",subtitle:"C++ · OpenGL + Blender",category:"Systems & Graphics"}],zo=[{id:"oct-3d-drusen",title:"3D OCT Drusen Evolution Tracking",shortTitle:"3D OCT Drusen Tracking",category:"ML & AI",context:"BEng Thesis · Medical Computer Vision",stack:["Python","PyTorch","ResUNet","DINOv3","3D Visualization"],summary:"Deep learning pipeline combining retinal layer/drusen segmentation and 3D reconstruction with a multidimensional viewer to track age-related macular degeneration (AMD) progression across longitudinal OCT scans.",architecture:"Integrates a ResUNet segmentation stage with DINOv3 feature representations and volumetric alignment feeding an interactive multidimensional OCT inspection view.",highlights:["Couples automated segmentation with 3D volumetric reconstruction for longitudinal retinal evaluation.","Provides multidimensional slice and volume inspection to monitor drusen morphology over time."],repoUrl:"https://github.com/razvicosma/OCT-3D-Drusen-Evolution-Tracking",featured:!0},{id:"energy-management-system",title:"Energy Management System",shortTitle:"Energy Management System",category:"Backend & Full-Stack",context:"Distributed Microservices & Local AI",stack:["Python","FastAPI","RabbitMQ","WebSockets","Phi-3","Docker"],summary:"Microservices-based smart energy monitoring platform handling real-time device telemetry, asynchronous message brokering, threshold alerting, and local Phi-3 assistant support.",architecture:"Decoupled FastAPI services communicating over RabbitMQ queues, pushing live consumption alerts via WebSockets and exposing a Phi-3-backed query layer.",highlights:["Asynchronous device telemetry ingestion and decoupled service orchestration through RabbitMQ.","Real-time WebSocket alerting paired with an integrated Phi-3 language model assistant."],repoUrl:"https://github.com/razvicosma/Energy-Management-System",featured:!0},{id:"icu-los-predictor",title:"ICU Length of Stay Predictor",shortTitle:"ICU Length of Stay",category:"ML & AI",context:"Clinical Tabular ML & Explainability",stack:["Python","Jupyter Notebook","XGBoost","LIME","Scikit-learn"],summary:"Explainable machine learning pipeline predicting hospital ICU length of stay for tachycardia patients using clinical records from the MIMIC-III dataset.",architecture:"Data preprocessing and cohort extraction over MIMIC-III feeding gradient-boosted trees (XGBoost) with local surrogate explanations generated via LIME.",highlights:["Models clinical stay duration on MIMIC-III tachycardia cohorts using XGBoost.","Surfaces per-patient feature attributions with LIME to keep predictions interpretable."],repoUrl:"https://github.com/razvicosma/ICU-Length-of-Stay-Prediction",featured:!0},{id:"ride-sharing-app",title:"Ride Sharing Platform",shortTitle:"Ride Sharing Platform",category:"Backend & Full-Stack",context:"Spatial Indexing & Full-Stack Engineering",stack:["Java","Spring Boot","Vaadin","Point Quadtree","JUnit"],summary:"Full-stack ride-sharing platform backed by custom Point Quadtree spatial indexing and driver-passenger matching algorithms.",architecture:"Spring Boot domain and matching services paired with a Vaadin web interface and an in-memory Point Quadtree spatial index verified by JUnit test suites.",highlights:["Implemented a custom Point Quadtree spatial index for fast proximity lookup and rider-driver pairing.","Covered core spatial and matching algorithms with comprehensive JUnit unit tests."],repoUrl:"https://github.com/razvicosma/Ride-Sharing-App",featured:!0},{id:"fpga-mmx-embedded",title:"Hardware, FPGA MMX SIMD & Embedded Systems",shortTitle:"FPGA MMX & Embedded",category:"Systems & Graphics",context:"Digital Hardware & Embedded Control",stack:["VHDL","FPGA","SIMD / MMX","C++","Embedded Sensors"],summary:"Hardware design of an MMX SIMD execution unit mapped to an FPGA for parallel multimedia instructions, alongside processor design and autonomous embedded robotics.",architecture:"Synthesizable VHDL datapath and SIMD ALU pipelines for FPGA targets, complemented by bare-metal C++ firmware for sensor acquisition and closed-loop actuation.",highlights:["Designed and mapped a Multimedia Extension (MMX) SIMD instruction unit onto FPGA hardware in VHDL.","Spans low-level digital logic (16-bit MIPS, hardware calculator) through embedded C++ sensing and robotics."],repoUrl:"https://github.com/razvicosma/Multimedia-Extension-Unit",secondaryLinks:[{label:"16-Bit MIPS",url:"https://github.com/razvicosma/Single-Cycle-16-Bit-MIPS"},{label:"Pocket Calculator",url:"https://github.com/razvicosma/Pocket-Calculator"},{label:"Radar Detector",url:"https://github.com/razvicosma/Radar-Detector"},{label:"Line Follower Robot",url:"https://github.com/razvicosma/Line-Follower-Robot"}],featured:!0},{id:"tropical-grandprix",title:"Tropical GrandPrix Simulation",shortTitle:"Tropical GrandPrix",category:"Systems & Graphics",context:"Real-Time 3D Graphics & Rendering",stack:["C++","OpenGL","GLSL","Blender"],summary:"Interactive 3D racing simulation built from custom OpenGL shaders and Blender assets with dynamic lighting, weather systems, and free camera control.",architecture:"Real-time C++ rendering loop driving Blinn-Phong/dynamic lighting, directional day-night transitions, fog, rain particle passes, and exported Blender meshes.",highlights:["Implements dynamic lighting, rain and fog atmospheric effects, and smooth day-night cycles.","Includes custom Blender 3D track/vehicle modeling and interactive user-controlled camera navigation."],repoUrl:"https://github.com/razvicosma/Tropical-GrandPrix-Simulation",featured:!0},{id:"chat-server-ai",title:"Chat Server App with AI Rooms",shortTitle:"Chat Server · AI Rooms",category:"Backend & Full-Stack",context:"Real-Time Messaging & AI Rooms",stack:["Client-Server Architecture","Real-Time Messaging","AI Rooms"],summary:"Multi-room chat server application enabling real-time user conversations alongside dedicated AI-assisted rooms.",architecture:"Room-oriented server handling concurrent client sessions, channel routing, and automated AI participant responses inside dedicated rooms.",highlights:["Supports concurrent multi-room messaging with seamless switching between human and AI-assisted rooms.","Routes room context cleanly to keep conversational state isolated per channel."]},{id:"apartment-booking-app",title:"Apartment Booking App",shortTitle:"Apartment Booking App",category:"Backend & Full-Stack",context:"Desktop Full-Stack & Relational Data",stack:["Java","JavaFX","PostgreSQL","SQL"],summary:"Desktop property booking platform featuring user accounts, multi-criteria search filters, reservation management, and an administrative dashboard.",architecture:"Layered JavaFX client connected to a normalized PostgreSQL database schema for listings, bookings, and user roles.",highlights:["Supports account authentication, filtered property discovery, and end-to-end reservation workflows.","Includes an administrative dashboard for managing listings and booking records."],repoUrl:"https://github.com/razvicosma/Apartment-booking-app"},{id:"single-cycle-mips",title:"Single-Cycle 16-Bit MIPS Processor",shortTitle:"16-Bit MIPS Processor",category:"Systems & Graphics",context:"Computer Architecture · VHDL",stack:["VHDL","Digital Logic","MIPS Architecture"],summary:"Ground-up hardware implementation of a single-cycle 16-bit MIPS processor architecture.",architecture:"Modular VHDL design integrating instruction memory, register file, control unit, ALU, and data memory within a single-cycle datapath.",highlights:["Implements instruction fetch, decode, execute, memory access, and write-back stages in VHDL."],repoUrl:"https://github.com/razvicosma/Single-Cycle-16-Bit-MIPS"},{id:"pocket-calculator",title:"Hardware Pocket Calculator",shortTitle:"Pocket Calculator (VHDL)",category:"Systems & Graphics",context:"Digital System Design · VHDL",stack:["VHDL","Finite State Machines","Digital Logic"],summary:"Fully functional digital pocket calculator designed and verified entirely at the hardware logic level.",architecture:"Synthesizable VHDL arithmetic unit controlled by a finite-state machine handling operand input, operations, and display output.",highlights:["Built purely at the register-transfer and combinational logic level without software emulation."],repoUrl:"https://github.com/razvicosma/Pocket-Calculator"},{id:"radar-detector",title:"Embedded Radar Detector",shortTitle:"Radar Detector",category:"Systems & Graphics",context:"Embedded Systems · C++",stack:["C++","Embedded Hardware","Signal Acquisition"],summary:"Embedded software project interfacing directly with hardware peripherals to capture and detect radar signals.",architecture:"Low-level C++ firmware sampling sensor inputs and classifying thresholded signal events in real time.",highlights:["Direct hardware-software integration for deterministic radar signal detection."],repoUrl:"https://github.com/razvicosma/Radar-Detector"},{id:"line-follower-robot",title:"Autonomous Line Follower Robot",shortTitle:"Line Follower Robot",category:"Systems & Graphics",context:"Embedded Robotics · C++",stack:["C++","Embedded Control","Sensors"],summary:"Embedded control software enabling an autonomous robot to track and follow curved paths using continuous sensor feedback.",architecture:"Closed-loop C++ motor control translating optical array sensor readings into steering corrections.",highlights:["Real-time path tracking and motor actuation driven by on-board sensor telemetry."],repoUrl:"https://github.com/razvicosma/Line-Follower-Robot"},{id:"polynomial-calculator",title:"Polynomial Calculator",shortTitle:"Polynomial Calculator",category:"Backend & Full-Stack",context:"Desktop Application & Automated Testing",stack:["Java","JavaFX","JUnit"],summary:"Desktop mathematics application for symbolic polynomial operations including arithmetic, differentiation, and integration.",architecture:"Object-oriented polynomial model separated from a JavaFX user interface and backed by an automated JUnit test suite.",highlights:["Supports addition, subtraction, multiplication, division, derivatives, and indefinite integrals.","Validated across edge cases with automated JUnit unit tests."],repoUrl:"https://github.com/razvicosma/Polynomial-calculator"},{id:"public-transit-app",title:"Public Transit App",shortTitle:"Public Transit App",category:"Backend & Full-Stack",context:"Cross-Platform Mobile",stack:["Dart","Flutter"],summary:"Cross-platform mobile application helping commuters inspect public transit schedules and plan routes.",architecture:"Reactive Flutter widget hierarchy in Dart providing schedule browsing and route mapping views.",highlights:["Single-codebase mobile interface built in Dart and Flutter for schedule lookup and route planning."],repoUrl:"https://github.com/razvicosma/Public-Transit-App"},{id:"queue-management-system",title:"Queue Management System",shortTitle:"Queue Management System",category:"Backend & Full-Stack",context:"Concurrent Systems · Java",stack:["Java","Multithreading","Concurrency"],summary:"Multi-threaded Java simulation built to model, dispatch, and optimize real-time customer service queues.",architecture:"Concurrent thread-pool server workers coordinated by a central scheduler logging waiting times and throughput.",highlights:["Simulates concurrent client arrivals and multi-server dispatch strategies using Java threads."],repoUrl:"https://github.com/razvicosma/Queue-Management-System"},{id:"order-management-system",title:"Order Management System",shortTitle:"Order Management System",category:"Backend & Full-Stack",context:"Layered Business Logic · Java",stack:["Java","HTML","SQL"],summary:"Software tool to track, update, and process customer orders, inventory, and billing across their full lifecycle.",architecture:"Modular Java business and data-access layers paired with HTML reporting/views for order processing.",highlights:["Manages client records, inventory stock validation, and end-to-end order lifecycle updates."],repoUrl:"https://github.com/razvicosma/Order-Management-System"}],fl=[{title:"TUM.ai EHL Finale",period:"2026",context:"BMW Group Challenge · Munich",description:"Finalist at the TUM.ai Entrepreneurship Hackathon League for an agentic AI product requirements platform built for the BMW Group challenge."},{title:"AI & Cyber @ TU Sofia — Best Project Award",period:"Nov. 2025",context:"Technical University of Sofia · BIP",description:"Awarded Best Project for building a BERT-based spam detection model in a multicultural engineering team."},{title:"Innovation Labs",period:"Mar. 2024",context:"National Start-Up Accelerator · Romania",description:"Qualified for the national start-up accelerator from a nationwide hackathon, leading product mockups and financial analysis."},{title:"JunctionX Budapest",period:"Nov. 2023",context:"International 48-Hour Hackathon · Budapest",description:"Competed in an international 48-hour engineering hackathon building a rapid software prototype under tight deadlines."},{title:"Cloudflight Coding Contest",period:"38th & 39th Editions",context:"Algorithmic Programming Competition",description:"Competed in the 38th and 39th editions solving timed algorithmic and optimization challenges."},{title:"First Tech Challenge",period:"2018 & 2019 Seasons",context:"Competitive Robotics · National Stage",description:"Reached the national stage across two consecutive seasons in high-school competitive robotics."}],ml=[{organization:"Erasmus Student Network (ESN Cluj-Napoca)",role:"Volunteer",period:"Sept. 2025 – Jul. 2026",description:"Supported incoming international exchange students with academic onboarding, logistics, and community events."},{organization:"NASA Space Apps Challenge Cluj-Napoca",role:"Organizer & Volunteer",period:"Oct. 2025",description:"Co-organized and supported participants during the local Cluj-Napoca edition of the global space and earth-science hackathon."},{organization:"EUT+ Week — TUCN",role:"Event Volunteer",period:"Oct. 2025",description:"Assisted with event coordination and hosting during the European University of Technology alliance week in Cluj-Napoca."}],gl=[{domain:"Languages",items:["Python","Java","C / C++","SQL","VHDL","Dart","TypeScript / JavaScript","HTML / CSS"]},{domain:"ML & Data Science",items:["PyTorch","Transformers (BERT · DINOv3)","ResUNet","XGBoost","Scikit-learn","LIME","LLM Integration (Phi-3)","3D Medical Imaging (OCT)","Jupyter"]},{domain:"Backend & Cloud",items:["Spring Boot","FastAPI","Flask","RabbitMQ","WebSockets","PostgreSQL","REST APIs & Swagger","Vaadin","JavaFX","Flutter","JUnit","Git"]},{domain:"Tools, Hardware & Graphics",items:["OpenGL","Blender","FPGA & Digital Logic","Embedded C++","Docker","Linux","Agile / Scrum","QA & Mainframe Workflows"]}];function vl(e){return zo.find(t=>t.id===e)}const yl=["a[href]","button:not([disabled])","input:not([disabled])","select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(", ");function po(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function cr(e){try{const t=new URL(e,window.location.origin);return t.protocol==="https:"||t.protocol==="http:"?t.href:null}catch{return null}}function bl(e){if(!e||e.length===0)return"";const t=e.map(o=>{const s=cr(o.url);return s?`<a class="project-modal-secondary-pill" href="${po(s)}" target="_blank" rel="noopener noreferrer">${po(o.label)}<span class="sr-only"> (opens in new tab)</span></a>`:""}).filter(Boolean).join("");return t?`
    <div class="project-modal-secondary">
      <span class="project-modal-secondary-label">Linked Hardware &amp; Embedded Repositories</span>
      <div class="project-modal-secondary-list">${t}</div>
    </div>
  `:""}function wl(e){const t=e.repoUrl?cr(e.repoUrl):null,o=t?`<a class="project-modal-repo-btn" href="${po(t)}" target="_blank" rel="noopener noreferrer"><span>View Repository on GitHub</span><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10L10 4M5 4H10V9" /></svg><span class="sr-only"> (opens in new tab)</span></a>`:'<p class="project-modal-status-note">Private or academic repository — architectural details documented above.</p>',s=bl(e.secondaryLinks);return`
    <section class="project-modal-section project-modal-links" aria-labelledby="modal-links-title">
      <h3 id="modal-links-title" class="project-modal-heading">Verified Links</h3>
      <div class="project-modal-links-body">
        ${o}
        ${s}
      </div>
    </section>
  `}function Ml(e){const t=e.highlights.map(s=>`<li>${po(s)}</li>`).join(""),o=e.stack.map(s=>`<li class="project-modal-tag">${po(s)}</li>`).join("");return`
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
          <span class="project-modal-category">${po(e.category)}</span>
          <span class="project-modal-meta-sep" aria-hidden="true">/</span>
          <span class="project-modal-context">${po(e.context)}</span>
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

      <h2 id="modal-project-title" class="project-modal-title">${po(e.title)}</h2>
      <p class="project-modal-summary">${po(e.summary)}</p>

      <section class="project-modal-section" aria-labelledby="modal-arch-title">
        <h3 id="modal-arch-title" class="project-modal-heading">Architecture &amp; Implementation</h3>
        <p class="project-modal-architecture">${po(e.architecture)}</p>
      </section>

      <section class="project-modal-section" aria-labelledby="modal-highlights-title">
        <h3 id="modal-highlights-title" class="project-modal-heading">Key Highlights</h3>
        <ul class="project-modal-highlights">${t}</ul>
      </section>

      <section class="project-modal-section" aria-labelledby="modal-stack-title">
        <h3 id="modal-stack-title" class="project-modal-heading">Tech Stack</h3>
        <ul class="project-modal-stack">${o}</ul>
      </section>

      ${wl(e)}
    </div>
  `}function na(e){return Array.from(e.querySelectorAll(yl)).filter(t=>!t.hasAttribute("disabled")&&t.getAttribute("aria-hidden")!=="true")}function Sl(e){let t=!1,o=null;const s=()=>e.querySelector(".project-modal"),n=()=>{if(!t)return;t=!1,document.removeEventListener("keydown",i),document.removeEventListener("focusin",a),document.body.classList.remove("modal-open"),e.removeAttribute("data-modal-open"),e.innerHTML="";const f=o;o=null,f&&f.isConnected&&f.focus({preventScroll:!0})},i=f=>{if(!t)return;if(f.key==="Escape"){f.preventDefault(),n();return}if(f.key!=="Tab")return;const c=s();if(!c)return;const p=na(c);if(p.length===0){f.preventDefault(),c.focus({preventScroll:!0});return}const d=p[0],l=p[p.length-1],h=document.activeElement;if(f.shiftKey){(h===d||h===c||!c.contains(h))&&(f.preventDefault(),l.focus({preventScroll:!0}));return}(h===l||!c.contains(h))&&(f.preventDefault(),d.focus({preventScroll:!0}))},a=f=>{if(!t)return;const c=s();c&&f.target instanceof Node&&!c.contains(f.target)&&(na(c)[0]??c).focus({preventScroll:!0})};return e.addEventListener("click",f=>{if(!t||!(f.target instanceof Element))return;const c=f.target.closest('[data-close-modal="true"]');c&&e.contains(c)&&n()}),{open:f=>{var l;const c=vl(f);if(!c)return;t||(o=document.activeElement instanceof HTMLElement?document.activeElement:null),t=!0,e.innerHTML=Ml(c),e.setAttribute("data-modal-open","true"),document.body.classList.add("modal-open"),document.addEventListener("keydown",i),document.addEventListener("focusin",a);const p=e.querySelector(".modal-close-btn"),d=s();(l=p??d)==null||l.focus({preventScroll:!0})},close:n,isOpen:()=>t}}const Tl=.01,Cl=.012;let Ws=null;function ke(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function dr(e){return Math.max(0,Math.min(1,e))}function yn(e){const t=dr(e);return t*t*(3-2*t)}function ur(e){let t=ke(e.before);t.includes("Răzvan-Claudiu ")&&(t=t.replace("Răzvan-Claudiu ",'<span class="nowrap-phrase">Răzvan-Claudiu</span> '));const o=ke(e.italic),s=e.after?ke(e.after):"";return`<span class="reveal-line"><span>${t}<em>${o}</em>${s}</span></span>`}function Pl(e){switch(e.id){case"scene-1":return`
        <div class="scroll-cue" aria-hidden="true">
          <span class="scroll-cue-label">Scroll to explore</span>
          <span class="scroll-cue-line"></span>
        </div>
      `;case"scene-2":return`
        <div class="pillar-callouts" aria-label="Core engineering disciplines">
          ${rr.map(t=>`
              <div class="pillar-callout pillar-callout--${t.side}" data-side="${t.side}">
                <span class="pillar-index">${ke(t.index)}</span>
                <span class="pillar-title">${ke(t.title)}</span>
                <span class="pillar-detail">${ke(t.detail)}</span>
                <span class="pillar-rule" aria-hidden="true"></span>
              </div>
            `).join("")}
        </div>
      `;case"scene-4":return`
        <div class="milestone-callouts" aria-label="Engineering and academic milestones">
          ${Di.map((t,o)=>`
              <article
                class="milestone-callout milestone-callout--${t.side}"
                data-milestone-index="${o}"
                data-milestone-id="${ke(t.id)}"
                data-side="${t.side}"
                data-center="${t.progressCenter}"
              >
                <span class="milestone-period">${ke(t.period)}</span>
                <h3 class="milestone-organization">${ke(t.organization)}</h3>
                <p class="milestone-role">${ke(t.role)}</p>
                <p class="milestone-detail">${ke(t.detail)}</p>
              </article>
            `).join("")}
        </div>
      `;case"scene-6":return`
        <div class="gallery-strip">
          <div class="gallery-strip-list" role="group" aria-label="Selected engineering works">
            ${Li.map((t,o)=>`
                <button
                  type="button"
                  class="gallery-strip-btn"
                  data-project-id="${ke(t.projectId)}"
                  data-panel-index="${o}"
                  aria-label="${ke(`${t.indexLabel} ${t.shortTitle} — ${t.subtitle}. Inspect project`)}"
                >
                  <span class="gallery-tab-index">${ke(t.indexLabel)}</span>
                  <span class="gallery-strip-title">${ke(t.shortTitle)}</span>
                </button>
              `).join("")}
          </div>
          <p class="gallery-hint">Select a glass plate or button to inspect architecture</p>
        </div>
      `;case"scene-7":return`
        <div class="recognition-strip" role="list" aria-label="Awards and community recognition">
          ${lr.map(t=>`<span class="recognition-item" role="listitem">${ke(t)}</span>`).join("")}
        </div>
      `;default:return""}}function kl(){return`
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
  `}function El(){return`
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
  `}function xl(){return`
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
  `}function Il(){return`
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
  `}function Al(e,t,o){const s=t===0?"h1":"h2",n=t===0,i=e.id==="scene-2"||e.id==="scene-4"||e.id==="scene-6"||e.id==="scene-7",a=`
    <p class="fallback-eyebrow">${ke(e.chapter)} / ${o} · ${ke(e.label)}</p>
    <${s} class="fallback-headline">${ur(e.headline)}</${s}>
    <div class="fallback-copy">
      ${e.copy.map(c=>`<p>${ke(c)}</p>`).join("")}
    </div>
  `;let r="",u="";switch(e.id){case"scene-1":u=`<div class="fallback-visual" aria-hidden="true">${kl()}</div>`;break;case"scene-2":r=`
        <div class="fallback-pillars" aria-label="Core engineering disciplines">
          ${rr.map(c=>`
              <div class="fallback-pillar-card">
                <span class="pillar-index">${ke(c.index)}</span>
                <h3 class="pillar-title">${ke(c.title)}</h3>
                <p class="pillar-detail">${ke(c.detail)}</p>
              </div>
            `).join("")}
        </div>
      `;break;case"scene-3":u=`<div class="fallback-visual" aria-hidden="true">${El()}</div>`;break;case"scene-4":r=`
        <div class="fallback-milestones" aria-label="Engineering and academic milestones">
          ${Di.map(c=>`
              <article class="fallback-milestone-card">
                <span class="milestone-period">${ke(c.period)}</span>
                <h3 class="milestone-organization">${ke(c.organization)}</h3>
                <p class="milestone-role">${ke(c.role)}</p>
                <p class="milestone-detail">${ke(c.detail)}</p>
              </article>
            `).join("")}
        </div>
      `;break;case"scene-5":u=`<div class="fallback-visual" aria-hidden="true">${xl()}</div>`;break;case"scene-6":r=`
        <div class="fallback-gallery" role="group" aria-label="Selected engineering works">
          ${Li.map(c=>`
              <button
                type="button"
                class="fallback-project-btn"
                data-project-id="${ke(c.projectId)}"
                aria-label="${ke(`${c.indexLabel} ${c.shortTitle} — ${c.subtitle}. Inspect project`)}"
              >
                <span class="fallback-index">${ke(c.indexLabel)} · ${ke(c.category)}</span>
                <span class="fallback-project-title">${ke(c.shortTitle)}</span>
                <span class="fallback-project-subtitle">${ke(c.subtitle)}</span>
              </button>
            `).join("")}
        </div>
      `;break;case"scene-7":r=`
        <div class="fallback-recognition" role="list" aria-label="Awards and community recognition">
          ${lr.map(c=>`<span class="recognition-item" role="listitem">${ke(c)}</span>`).join("")}
        </div>
        <div class="fallback-visual" aria-hidden="true">${Il()}</div>
      `;break}return`
    <article class="${["fallback-chapter",`fallback-chapter--${ke(e.id)}`,n?"fallback-chapter--hero":"",i?"fallback-chapter--wide":""].filter(Boolean).join(" ")}" data-scene-index="${t}">
      <div class="fallback-chapter-inner">
        <div class="fallback-meta">
          ${a}
          ${r}
        </div>
        ${u}
      </div>
    </article>
  `}function pr(e){const t=Array.from(e.querySelectorAll(".scene-overlay")),o=Array.from(e.querySelectorAll(".milestone-callout")),s=o.map((i,a)=>{var u;const r=Number(i.dataset.center);return Number.isFinite(r)?r:((u=Di[a])==null?void 0:u.progressCenter)??.5}),n=Array.from(e.querySelectorAll(".gallery-strip-btn"));return{overlays:t,milestones:o,milestoneCenters:s,galleryBtns:n,chapterIndex:document.getElementById("chapter-index"),chapterName:document.getElementById("chapter-name"),chapterFill:document.getElementById("chapter-fill"),lastActiveScene:-1,lastMilestoneIndex:-1,lastHoveredIndex:-2}}function _l(e,t,o,s){const n=String(_t.length).padStart(2,"0");e.innerHTML=_t.map((a,r)=>{const u=r===0?"h1":"h2",f=a.eyebrow?ke(a.eyebrow):`${ke(a.chapter)} / ${ke(a.label)}`;return`
      <section
        class="${["scene-overlay",`scene-overlay--${ke(a.id)}`,r===0?"scene-overlay--hero":"",r===5?"scene-overlay--gallery":"",r===0?"is-active":""].filter(Boolean).join(" ")}"
        data-scene-index="${r}"
        data-scene="${r+1}"
        data-scene-id="${ke(a.id)}"
        aria-hidden="${r===0?"false":"true"}"
      >
        <div class="scene-copy-anchor">
          <p class="scene-eyebrow">${f}</p>
          <${u} class="scene-headline">${ur(a.headline)}</${u}>
          <div class="scene-copy">
            ${a.copy.map(p=>`<p>${ke(p)}</p>`).join("")}
          </div>
        </div>
        ${Pl(a)}
      </section>
    `}).join(""),t.innerHTML=`
    <div class="fallback-narrative">
      ${_t.map((a,r)=>Al(a,r,n)).join("")}
    </div>
  `,Ws=pr(e),Ws.galleryBtns.forEach((a,r)=>{var f;const u=a.dataset.projectId??((f=Li[r])==null?void 0:f.projectId)??"";a.addEventListener("click",()=>{u&&o(u)}),a.addEventListener("mouseenter",()=>{s(r)}),a.addEventListener("focus",()=>{s(r)}),a.addEventListener("mouseleave",()=>{s(-1)}),a.addEventListener("blur",()=>{s(-1)})}),Array.from(t.querySelectorAll(".fallback-project-btn")).forEach(a=>{const r=a.dataset.projectId??"";a.addEventListener("click",()=>{r&&o(r)})}),Gs(0,-1)}function Gs(e,t=-1){var c,p;if(!Ws){const d=document.getElementById("film-hud");if(!d)return;Ws=pr(d)}const o=Ws,s=Number.isFinite(e)?dr(e):0;let n=_t.length-1;for(let d=0;d<_t.length;d+=1){const l=_t[d],h=d===_t.length-1;if(s>=l.start&&(h?s<=l.end:s<l.end)){n=d;break}}const i=n!==o.lastActiveScene;for(let d=0;d<o.overlays.length;d+=1){const l=o.overlays[d],h=_t[d];if(!h)continue;const g=d===n;let m=0;if(g){const y=d===0?1:yn((s-h.start)/Tl),v=d===_t.length-1?1:yn((h.end-s)/Cl);m=Math.min(y,v)}l.style.opacity=m===0?"0":m===1?"1":m.toFixed(3),l.style.visibility=m<=.005?"hidden":"visible",i&&(l.classList.toggle("is-active",g),l.setAttribute("aria-hidden",g?"false":"true"))}if(i){const d=n===5;for(let h=0;h<o.galleryBtns.length;h+=1)o.galleryBtns[h].tabIndex=d?0:-1;const l=_t[n];l&&(o.chapterIndex&&(o.chapterIndex.textContent=`${l.chapter} / ${String(_t.length).padStart(2,"0")}`),o.chapterName&&(o.chapterName.textContent=l.label)),o.lastActiveScene=n}o.chapterFill&&(o.chapterFill.style.transform=`scaleX(${s.toFixed(4)})`);const a=((c=_t[3])==null?void 0:c.start)??.46,r=((p=_t[3])==null?void 0:p.end)??.61,u=s>=a&&s<=r;let f=-1;if(u&&o.milestones.length>0){for(let l=0;l<o.milestones.length;l+=1){const h=o.milestoneCenters[l],g=l>0?o.milestoneCenters[l-1]:a,m=l<o.milestoneCenters.length-1?o.milestoneCenters[l+1]:r,y=l===0?a+.006:(g+h)*.5,v=l===o.milestoneCenters.length-1?r-.006:(h+m)*.5;let w=0;if(s>=y&&s<=v){const x=yn((s-y)/.003),E=yn((v-s)/.003);w=Math.min(x,E)}const M=o.milestones[l],C=w>.005;C&&(f=l),M.style.opacity=w===0?"0":w===1?"1":w.toFixed(3),M.style.visibility=C?"visible":"hidden",M.style.transform=C?"translateY(0)":"translateY(8px)",M.classList.toggle("is-active",C)}o.lastMilestoneIndex=f}else if(o.lastMilestoneIndex!==-2){for(let d=0;d<o.milestones.length;d+=1){const l=o.milestones[d];l.style.opacity="0",l.style.visibility="hidden",l.style.transform="translateY(8px)",l.classList.remove("is-active")}o.lastMilestoneIndex=-2}if(t!==o.lastHoveredIndex){for(let d=0;d<o.galleryBtns.length;d+=1)o.galleryBtns[d].classList.toggle("is-hovered",d===t);o.lastHoveredIndex=t}}const Rl=["ML & AI","Backend & Full-Stack","Systems & Graphics"];function me(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ro(e){const t=e.trim();if(!t)return null;if(t.startsWith("./")||t.startsWith("/"))return t;try{const o=new URL(t);return o.protocol==="https:"||o.protocol==="http:"||o.protocol==="mailto:"?o.href:null}catch{return null}}function Ln(e){return e.replace(/^https?:\/\//i,"").replace(/\/+$/,"")}function Dl(){const e=me(Ht.email),t=me(Ro(Ht.githubUrl)??"#"),o=me(Ro(Ht.linkedinUrl)??"#"),s=me(Ro(Ht.siteUrl)??"#"),n=me(Ln(Ht.githubUrl)),i=me(Ln(Ht.siteUrl)),a=me(Ln(Ht.linkedinUrl));return`
    <header class="cv-header">
      <p class="cv-eyebrow">Curriculum Vitae · Engineering &amp; Research</p>
      <h1 class="cv-name">Răzvan-Claudiu <em>Cosma</em></h1>
      <p class="cv-tagline">${me(Ht.tagline)}</p>
      <p class="cv-location">${me(Ht.location)}</p>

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
          Download / Print PDF
        </button>
      </div>

      <div class="cv-print-meta print-only" aria-label="Direct contact details">
        <a href="mailto:${e}">${e}</a>
        <span class="tabular-nums">${me(Ht.phonePrintOnly)}</span>
        <a href="${s}">${i}</a>
        <a href="${t}">${n}</a>
        <a href="${o}">${a}</a>
      </div>
    </header>
  `}function Ll(e){const t=me(e.id),o=me(e.kind),s=me(Ro(e.logo)??""),n=!!e.expandedByDefault,i=e.kind==="experience"?"Experience":"Education",a=e.highlights.map(r=>`<li>${me(r)}</li>`).join("");return`
    <article class="timeline-entry" data-kind="${o}" data-timeline-id="${t}">
      <div class="timeline-entry-header">
        <div class="timeline-identity">
          <div class="logo-badge">
            <img
              class="timeline-logo"
              src="${s}"
              alt="${me(e.logoAlt)}"
              width="32"
              height="32"
              loading="eager"
            />
          </div>
          <div class="timeline-heading-group">
            <div class="timeline-org-row">
              <h3 class="timeline-org">${me(e.organization)}</h3>
              <span class="timeline-kind-tag">${i}</span>
            </div>
            <p class="timeline-role">${me(e.roleOrDegree)}</p>
          </div>
        </div>
        <div class="timeline-meta">
          <time class="timeline-period tabular-nums">${me(e.period)}</time>
          <span class="timeline-location">${me(e.location)}</span>
        </div>
      </div>

      <p class="timeline-summary">${me(e.summary)}</p>

      <div class="timeline-details-wrap">
        <button
          type="button"
          class="timeline-toggle"
          aria-expanded="${n?"true":"false"}"
          aria-controls="tl-details-${t}"
        >
          <span class="timeline-toggle-label">${n?"Hide details":"Show details"}</span>
        </button>
        <ul
          id="tl-details-${t}"
          class="timeline-details timeline-highlights"${n?"":" hidden"}
        >
          ${a}
        </ul>
      </div>
    </article>
  `}function Fl(){return`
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
        ${hl.map(Ll).join("")}
      </div>
    </section>
  `}function Bl(e){if(!e||e.length===0)return"";const t=e.map(o=>{const s=Ro(o.url);if(!s)return"";const n=me(s);return`
        <span class="project-secondary-item">
          <a
            class="project-secondary-chip"
            href="${n}"
            target="_blank"
            rel="noopener noreferrer"
          >
            ${me(o.label)}<span class="sr-only"> (opens in new tab)</span>
          </a>
          <span class="project-url print-only-inline">${n}</span>
        </span>
      `}).filter(Boolean).join("");return t?`<div class="project-secondary-links" aria-label="Related repositories">${t}</div>`:""}function Ol(e){const t=me(e.id),o=me(e.category),s=e.repoUrl?Ro(e.repoUrl):null,n=e.stack.map(c=>`<li class="stack-tag">${me(c)}</li>`).join(""),i=e.highlights.map(c=>`<li>${me(c)}</li>`).join(""),a=s?`
      <a
        class="project-repo-link"
        href="${me(s)}"
        target="_blank"
        rel="noopener noreferrer"
      >
        GitHub Repository<span class="sr-only"> (opens in new tab)</span>
      </a>
    `:'<span class="repo-private-tag">Private / Local Repository</span>',r=s?`<span class="project-url print-only">${me(s)}</span>`:"",u=e.featured?`
      <button
        type="button"
        class="project-inspect-btn"
        data-open-project="${t}"
      >
        Inspect Architecture
      </button>
    `:"",f=Bl(e.secondaryLinks);return`
    <article
      class="project-entry${e.featured?" is-featured":""}"
      data-category="${o}"
      data-project-id="${t}"
    >
      <div class="project-entry-header">
        <div class="project-meta">
          <span class="project-category">${o}</span>
          <span class="project-context">${me(e.context)}</span>
        </div>
        <h3 class="project-title">${me(e.title)}</h3>
      </div>

      <ul class="project-stack" aria-label="Technology stack">
        ${n}
      </ul>

      <div class="project-spec">
        <div class="project-spec-row">
          <span class="spec-label">Built</span>
          <p class="project-summary spec-value">${me(e.summary)}</p>
        </div>
        <div class="project-spec-row">
          <span class="spec-label">Architecture</span>
          <p class="project-architecture spec-value">${me(e.architecture)}</p>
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
          ${a}
          ${u}
        </div>
        ${r}
        ${f}
      </footer>
    </article>
  `}function Gl(){const e=Rl.map(n=>{const i=me(n);return`
      <button
        type="button"
        class="filter-btn"
        data-project-filter="${i}"
        aria-pressed="false"
      >
        ${i}
      </button>
    `}).join(""),t=zo.map(Ol).join(""),o=zo.filter(n=>n.featured).length,s=zo.length-o;return`
    <section id="cv-projects" class="cv-section" aria-labelledby="cv-projects-heading">
      <div class="cv-section-header">
        <div class="cv-section-heading-group">
          <span class="cv-section-index tabular-nums" aria-hidden="true">02</span>
          <h2 id="cv-projects-heading" class="section-heading">Selected &amp; Complete Projects</h2>
          <span class="projects-count tabular-nums" aria-live="polite">
            Showing ${zo.length} of ${zo.length} projects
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
            All (${zo.length})
          </button>
          ${e}
        </div>
      </div>

      <div class="projects-archive">
        ${t}
      </div>
    </section>
  `}function Nl(e){return`
    <article class="award-entry">
      <div class="recognition-entry-header">
        <h4 class="award-title">${me(e.title)}</h4>
        <span class="award-period tabular-nums">${me(e.period)}</span>
      </div>
      <p class="award-context">${me(e.context)}</p>
      <p class="award-description">${me(e.description)}</p>
    </article>
  `}function Ul(e){return`
    <article class="volunteering-entry">
      <div class="recognition-entry-header">
        <h4 class="volunteering-title">${me(e.organization)}</h4>
        <span class="volunteering-period tabular-nums">${me(e.period)}</span>
      </div>
      <p class="volunteering-role">${me(e.role)}</p>
      <p class="volunteering-description">${me(e.description)}</p>
    </article>
  `}function $l(){const e=fl.map(Nl).join(""),t=ml.map(Ul).join("");return`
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
  `}function zl(e){const t=e.items.map(o=>`<li class="skill-item">${me(o)}</li>`).join("");return`
    <article class="skill-group">
      <h3 class="skill-domain">${me(e.domain)}</h3>
      <ul class="skill-list">
        ${t}
      </ul>
    </article>
  `}function Hl(){return`
    <section id="cv-skills" class="cv-section" aria-labelledby="cv-skills-heading">
      <div class="cv-section-header">
        <div class="cv-section-heading-group">
          <span class="cv-section-index tabular-nums" aria-hidden="true">04</span>
          <h2 id="cv-skills-heading" class="section-heading">Technical Skills</h2>
        </div>
      </div>

      <div class="skills-matrix">
        ${gl.map(zl).join("")}
      </div>
    </section>
  `}function Xl(){const e=me(Ht.email),t=me(Ro(Ht.githubUrl)??"#"),o=me(Ro(Ht.linkedinUrl)??"#"),s=me(Ln(Ht.siteUrl));return`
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
        <p class="cv-colophon">${s}</p>
      </div>
    </footer>
  `}function Yl(e){e.innerHTML=`
    <div class="cv-container">
      ${Dl()}
      ${Fl()}
      ${Gl()}
      ${$l()}
      ${Hl()}
      ${Xl()}
    </div>
  `}const hr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ps{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Vl=new Sr(-1,1,1,-1,0,1);class jl extends Cs{constructor(){super(),this.setAttribute("position",new On([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new On([0,2,0,0,2,0],2))}}const Wl=new jl;class Fi{constructor(t){this._mesh=new Y(Wl,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Vl)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class ql extends Ps{constructor(t,o){super(),this.textureID=o!==void 0?o:"tDiffuse",t instanceof Dt?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Gn.clone(t.uniforms),this.material=new Dt({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Fi(this.material)}render(t,o,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(o),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class ia extends Ps{constructor(t,o){super(),this.scene=t,this.camera=o,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,o,s){const n=t.getContext(),i=t.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,r;this.inverse?(a=0,r=1):(a=1,r=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),i.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),i.buffers.stencil.setClear(r),i.buffers.stencil.setLocked(!0),t.setRenderTarget(s),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(o),this.clear&&t.clear(),t.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(n.EQUAL,1,4294967295),i.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),i.buffers.stencil.setLocked(!0)}}class Ql extends Ps{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Zl{constructor(t,o){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),o===void 0){const s=t.getSize(new L);this._width=s.width,this._height=s.height,o=new kn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:En}),o.texture.name="EffectComposer.rt1"}else this._width=o.width,this._height=o.height;this.renderTarget1=o,this.renderTarget2=o.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ql(hr),this.copyPass.material.blending=Tr,this.clock=new Cr}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,o){this.passes.splice(o,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const o=this.passes.indexOf(t);o!==-1&&this.passes.splice(o,1)}isLastEnabledPass(t){for(let o=t+1;o<this.passes.length;o++)if(this.passes[o].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const o=this.renderer.getRenderTarget();let s=!1;for(let n=0,i=this.passes.length;n<i;n++){const a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,s),a.needsSwap){if(s){const r=this.renderer.getContext(),u=this.renderer.state.buffers.stencil;u.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),u.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}ia!==void 0&&(a instanceof ia?s=!0:a instanceof Ql&&(s=!1))}}this.renderer.setRenderTarget(o)}reset(t){if(t===void 0){const o=this.renderer.getSize(new L);this._pixelRatio=this.renderer.getPixelRatio(),this._width=o.width,this._height=o.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,o){this._width=t,this._height=o;const s=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(s,n),this.renderTarget2.setSize(s,n);for(let i=0;i<this.passes.length;i++)this.passes[i].setSize(s,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Jl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Kl extends Ps{constructor(){super();const t=Jl;this.uniforms=Gn.clone(t.uniforms),this.material=new Pr({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Fi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,o,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ea.getTransfer(this._outputColorSpace)===kr&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Er?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===xr?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ir?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===xa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ar?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===_r?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Rr&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(o),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class ec extends Ps{constructor(t,o,s=null,n=null,i=null){super(),this.scene=t,this.camera=o,this.overrideMaterial=s,this.clearColor=n,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new O}render(t,o,s){const n=t.autoClear;t.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(i=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=n}}const tc={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new O(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ts extends Ps{constructor(t,o,s,n){super(),this.strength=o!==void 0?o:1,this.radius=s,this.threshold=n,this.resolution=t!==void 0?new L(t.x,t.y):new L(256,256),this.clearColor=new O(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new kn(i,a,{type:En}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let p=0;p<this.nMips;p++){const d=new kn(i,a,{type:En});d.texture.name="UnrealBloomPass.h"+p,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const l=new kn(i,a,{type:En});l.texture.name="UnrealBloomPass.v"+p,l.texture.generateMipmaps=!1,this.renderTargetsVertical.push(l),i=Math.round(i/2),a=Math.round(a/2)}const r=tc;this.highPassUniforms=Gn.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Dt({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const u=[3,5,7,9,11];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let p=0;p<this.nMips;p++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(u[p])),this.separableBlurMaterials[p].uniforms.invSize.value=new L(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=o,this.compositeMaterial.uniforms.bloomRadius.value=.1;const f=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=f,this.bloomTintColors=[new tt(1,1,1),new tt(1,1,1),new tt(1,1,1),new tt(1,1,1),new tt(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const c=hr;this.copyUniforms=Gn.clone(c.uniforms),this.blendMaterial=new Dt({uniforms:this.copyUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader,blending:Eo,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new O,this.oldClearAlpha=1,this.basic=new Nn,this.fsQuad=new Fi(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,o){let s=Math.round(t/2),n=Math.round(o/2);this.renderTargetBright.setSize(s,n);for(let i=0;i<this.nMips;i++)this.renderTargetsHorizontal[i].setSize(s,n),this.renderTargetsVertical[i].setSize(s,n),this.separableBlurMaterials[i].uniforms.invSize.value=new L(1/s,1/n),s=Math.round(s/2),n=Math.round(n/2)}render(t,o,s,n,i){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),i&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=s.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let r=this.renderTargetBright;for(let u=0;u<this.nMips;u++)this.fsQuad.material=this.separableBlurMaterials[u],this.separableBlurMaterials[u].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[u].uniforms.direction.value=Ts.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[u]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[u].uniforms.colorTexture.value=this.renderTargetsHorizontal[u].texture,this.separableBlurMaterials[u].uniforms.direction.value=Ts.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[u]),t.clear(),this.fsQuad.render(t),r=this.renderTargetsVertical[u];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,i&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(s),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeparableBlurMaterial(t){const o=[];for(let s=0;s<t;s++)o.push(.39894*Math.exp(-.5*s*s/(t*t))/t);return new Dt({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new L(.5,.5)},direction:{value:new L(.5,.5)},gaussianCoefficients:{value:o}},vertexShader:`varying vec2 vUv;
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
				}`})}}Ts.BlurDirectionX=new L(1,0);Ts.BlurDirectionY=new L(0,1);function qs(e){return Math.max(0,Math.min(1,e))}function bn(e,t,o){const s=qs((o-e)/(t-e));return s*s*(3-2*s)}function ds(e,t,o){return e+(t-e)*o}function oc(e){const o=qs(e)*3,s=Math.min(2,Math.floor(o)),n=o-s,i=n*n*(3-2*n);return s+ds(n,i,.72)}function sc(e){const t=[],o=[],s=q=>(t.push(q),q),n=q=>(o.push(q),q),i=new it;i.name="ChronometerRingAssembly",i.visible=!1;const a=new it;i.add(a);const r=new it;a.add(r);const u=new it;a.add(u);const f=new it;a.add(f);const c=new it;f.add(c);const p=new it;f.add(p);const d=[new L(1.66,-.14),new L(1.74,-.14),new L(1.78,-.1),new L(1.98,-.1),new L(2.02,-.18),new L(2.11,-.18),new L(2.15,-.13),new L(2.15,-.03),new L(2.12,-.015),new L(2.12,.015),new L(2.15,.03),new L(2.15,.13),new L(2.11,.18),new L(2.02,.18),new L(1.98,.09),new L(1.78,.09),new L(1.74,.15),new L(1.66,.15),new L(1.66,-.14)],l=s(new Qs(d,96)),h=n(new Oe({color:2105396,metalness:.92,roughness:.32,normalMap:e.brushedNormal,normalScale:new L(.12,.12),roughnessMap:e.brushedRoughness,transparent:!0,opacity:1})),g=new Y(l,h);g.rotation.x=Math.PI*.5,u.add(g);const m=s(new yo(1.72,.012,16,96)),y=n(new Oe({color:7231183,emissive:new O("#6E56CF"),emissiveIntensity:.45,metalness:.8,roughness:.22,transparent:!0,opacity:1})),v=new Y(m,y);v.position.z=.155,u.add(v);const w=[new L(1.36,-.075),new L(1.64,-.075),new L(1.67,-.045),new L(1.67,.045),new L(1.64,.085),new L(1.4,.085),new L(1.35,.05),new L(1.35,-.05),new L(1.36,-.075)],M=s(new Qs(w,96)),C=n(new To({color:2760788,transmission:.65,ior:1.5,roughness:.22,metalness:.04,thickness:.45,attenuationColor:new O("#6E56CF"),attenuationDistance:1.15,clearcoat:.2,clearcoatRoughness:.3,transparent:!0,opacity:1})),x=new Y(M,C);x.rotation.x=Math.PI*.5,u.add(x);const E=60,A=E-4,I=s(new Jt(1,1,1)),P=n(new Oe({color:16777215,metalness:.86,roughness:.24,transparent:!0,opacity:1})),B=new so(I,P,A),k=new qo,V=new O("#ECEAF4"),be=new O("#34324D"),K=1.88;let ue=0;for(let q=0;q<E;q++){if(q%15===0)continue;const ee=q/E*Math.PI*2,ze=q%5===0,J=ze?.135:.075,st=ze?.022:.011,We=ze?.036:.022,ie=Math.sin(ee),qe=Math.cos(ee);k.position.set(ie*K,qe*K,.112),k.rotation.set(0,0,-ee),k.scale.set(st,J,We),k.updateMatrix(),B.setMatrixAt(ue,k.matrix),B.setColorAt(ue,ze?V:be),ue++}B.instanceMatrix.needsUpdate=!0,B.instanceColor&&(B.instanceColor.needsUpdate=!0),u.add(B);const Z=s(new lo(.06,.025,.05,8)),te=s(new lo(.092,.112,.055,18)),ge=[],b=[],Te=2.045;for(let q=0;q<4;q++){const ee=q*Math.PI*.5,ze=Math.sin(ee)*Te,J=Math.cos(ee)*Te,st=new Y(te,h);st.position.set(ze,J,.175),st.rotation.x=Math.PI*.5,st.rotation.y=ee,u.add(st);const We=n(new Oe({color:new O("#9B87F5"),emissive:new O("#9B87F5"),emissiveIntensity:.35,metalness:.24,roughness:.14,flatShading:!0,transparent:!0,opacity:1}));ge.push(We);const ie=new Y(Z,We);ie.position.set(ze,J,.205),ie.rotation.order="ZXY",ie.rotation.set(-Math.PI*.5,0,-ee),ie.scale.set(.92,1,1.28),u.add(ie),b.push(ie)}const W=s(new Dr(.032,.21,4)),we=n(new Oe({color:15526644,emissive:new O("#C4B5FD"),emissiveIntensity:.55,metalness:.85,roughness:.18,flatShading:!0,transparent:!0,opacity:1})),Ee=new Y(W,we);Ee.position.set(0,2.27,.19),Ee.rotation.set(0,Math.PI*.25,Math.PI),r.add(Ee);const D=s(new yo(1.24,.026,20,96)),re=n(new Oe({color:2499645,metalness:.9,roughness:.28,normalMap:e.brushedNormal,normalScale:new L(.12,.12),transparent:!0,opacity:1})),R=new Y(D,re);f.add(R);const pe=s(new lo(.88,.92,.04,64)),Ge=n(new Oe({color:1184290,metalness:.85,roughness:.38,normalMap:e.brushedNormal,normalScale:new L(.08,.08),transparent:!0,opacity:1})),G=new Y(pe,Ge);G.rotation.x=Math.PI*.5,G.position.z=-.08,c.add(G);const Se=s(new yo(.62,.008,12,64)),ve=s(new yo(.34,.007,12,48)),N=n(new Oe({color:10328757,emissive:new O("#6E56CF"),emissiveIntensity:.24,metalness:.85,roughness:.28,transparent:!0,opacity:.72})),xe=new Y(Se,N);xe.position.z=-.056,c.add(xe);const Re=new Y(ve,N);Re.position.z=-.038,c.add(Re);const Ne=s(new Jt(.008,.22,.008));for(let q=0;q<4;q++){const ee=q*Math.PI*.5,ze=new Y(Ne,N);ze.position.set(Math.sin(ee)*.29,Math.cos(ee)*.29,-.047),ze.rotation.z=-ee,c.add(ze)}const S=s(new Lr(.115,32,24)),Le=n(new To({color:2957148,emissive:new O("#6E56CF"),emissiveIntensity:.22,metalness:.12,roughness:.1,clearcoat:.85,clearcoatRoughness:.12,ior:1.52,transparent:!0,opacity:1})),Me=new Y(S,Le);Me.position.z=-.048,Me.scale.set(1,1,.42),c.add(Me);const le=s(new yo(.125,.014,16,48)),j=new Y(le,h);j.position.z=-.048,c.add(j);const Ue=s(new yo(1.04,.015,16,84,Math.PI*1.35)),$e=n(new Oe({color:10192885,emissive:new O("#6E56CF"),emissiveIntensity:.55,metalness:.72,roughness:.2,transparent:!0,opacity:1})),ce=new Y(Ue,$e);p.add(ce);const he=s(new lo(.006,.016,.18,6)),je=new Y(he,re);je.rotation.z=Math.PI*.5,je.position.set(-1.31,0,0),f.add(je);const se=new Y(he,re);se.rotation.z=-Math.PI*.5,se.position.set(1.31,0,0),f.add(se);const fe=s(new lo(.003,.014,.24,4)),ne=new Y(fe,$e);ne.position.set(0,1.13,0),ne.rotation.set(0,Math.PI*.25,Math.PI),f.add(ne);const Xe=new Y(fe,$e);Xe.position.set(0,-1.13,0),Xe.rotation.set(0,Math.PI*.25,0),f.add(Xe);const at=new O("#9B87F5"),ye=new O("#C4B5FD"),Ye=new O;function rt(q,ee,ze,J){const st=q>=.452&&q<.622;if(i.visible=st,!st)return;const We=bn(.452,.476,q),ie=bn(.452,.476,q),qe=bn(.595,.622,q),ft=1-bn(.598,.622,q),Fe=qs(ie*ft),X=qs((q-.47)/(.6-.47)),Je=oc(X),U=Je*Math.PI*.5,$=(1-We)*-.45;u.rotation.z=U+$,f.rotation.z=-U*.45-$*.5,f.rotation.x=Math.sin(X*Math.PI*2+ee*.35)*.16*(1-qe*.7),f.rotation.y=Math.cos(X*Math.PI*2+ee*.28)*.2*(1-qe*.7),c.rotation.z=-U*.15-ee*.06,p.rotation.z=U*.28+ee*.12;const de=ds(-.08,-Math.PI*.42,qe),_=1-qe*.65;a.rotation.x=de+ze.smoothY*.14*_,a.rotation.y=ze.smoothX*.2*_,a.rotation.z=-ze.smoothX*.05*_;const Q=J?.56:.8,z=ds(.42,1,We),oe=ds(1,1.06,qe),Ve=Q*z*oe;i.scale.setScalar(Ve),i.position.set(0,J?.7:.08,ds(-.35,0,We));const ae=Fe>.92;for(const Pe of o)Pe.depthWrite=ae;h.opacity=Fe,y.opacity=Fe,y.emissiveIntensity=.45*Fe,C.opacity=Fe,C.transmission=.65*Fe,P.opacity=Fe,we.opacity=Fe,we.emissiveIntensity=.55*Fe,re.opacity=Fe,Ge.opacity=Fe,N.opacity=.72*Fe,N.emissiveIntensity=.24*Fe,Le.opacity=Fe,Le.emissiveIntensity=.22*Fe,$e.opacity=Fe,$e.emissiveIntensity=.55*Fe;for(let Pe=0;Pe<4;Pe++){const ct=Math.abs(Je-Pe),Qe=qs(1-ct*1.45),He=ge[Pe],Be=b[Pe];Ye.copy(at).lerp(ye,Qe),He.color.copy(Ye),He.emissive.copy(Ye),He.emissiveIntensity=ds(.35,.95,Qe)*Fe,He.opacity=Fe;const mt=1+Qe*(.14+.04*Math.sin(ee*2.6));Be.scale.set(.92*mt,1*mt,1.28*mt)}}function lt(){for(const q of t)q.dispose();for(const q of o)q.dispose()}return{group:i,update:rt,dispose:lt}}const nc=["oct-3d-drusen","energy-management-system","icu-los-predictor","ride-sharing-app","fpga-mmx-embedded","tropical-grandprix"],co=1.65,ns=1.18,Fo=1.82,aa=.58,ic=.78,ac=.28,ai=.736,rc=.76,ra=.76,la=.81,lc=.775,cc=.815,dc=.88,ca=.93;function fr(e){return e<0?0:e>1?1:e}function nt(e,t,o){return e+(t-e)*o}function ro(e,t,o){const s=fr((o-e)/(t-e));return s*s*(3-2*s)}function ys(e,t){const o=e.attributes.position;for(let s=0;s<o.count;s++){const n=o.getX(s),i=o.getY(s),a=o.getZ(s),r=n/t,u=t+a;o.setXYZ(s,u*Math.sin(r),i,u*Math.cos(r)-t)}o.needsUpdate=!0,e.computeVertexNormals()}function da(e,t,o,s,n,i,a){const r=new Jt(e,t,o,18,2,2),u=r.attributes.position,f=t*.5,c=o*.5;for(let p=0;p<u.count;p++){let d=u.getY(p);const l=u.getZ(p);Math.abs(l)>c*.85&&Math.abs(d)>f*.85&&(d-=Math.sign(d)*s),u.setY(p,d+n),u.setZ(p,l+i)}return u.needsUpdate=!0,ys(r,a),r}function ua(e,t,o,s,n,i,a){const r=new Jt(e,t,o,2,6,2),u=r.attributes.position,f=e*.5,c=o*.5;for(let p=0;p<u.count;p++){let d=u.getX(p);const l=u.getZ(p);Math.abs(l)>c*.85&&Math.abs(d)>f*.85&&(d-=Math.sign(d)*s),u.setX(p,d+n),u.setZ(p,l+i)}return u.needsUpdate=!0,ys(r,a),r}function pa(e,t,o){const s=new mo,n=.14,i=.018;s.moveTo(-n,-i),s.lineTo(n,-i),s.lineTo(n*.82,i),s.lineTo(-n*.82,i),s.closePath();const a=new kt(s,{depth:.048,bevelEnabled:!0,bevelThickness:.006,bevelSize:.006,bevelSegments:2,curveSegments:2});return a.translate(0,e,t-.024),ys(a,o),a}function uc(){const t=new lo(.72,.75,2.04,96,24,!0),o=t.attributes.position;for(let s=0;s<o.count;s++){const n=o.getX(s),i=o.getY(s),a=o.getZ(s),r=Math.hypot(n,a);if(r<.001)continue;const u=Math.atan2(a,n),f=fr((i+2.04*.5)/2.04),c=ro(0,.09,f)*(1-ro(.91,1,f)),p=.018*Math.sin(f*Math.PI),d=.5+.5*Math.cos(u*24),l=.046*Math.pow(d,1.15)*c,g=(r+p-l)/r;o.setX(s,n*g),o.setZ(s,a*g)}return o.needsUpdate=!0,t.computeVertexNormals(),t}function ha(e){if(e){const r=[[0,0],[1.3,0],[1.34,.018],[1.34,.052],[1.29,.066],[1.24,.066],[1.24,.133],[1.18,.147],[1.08,.147],[1.08,.217],[1,.2345],[.92,.2345],[.92,.294],[.86,.3115],[0,.3115]].map(([f,c])=>new L(f,1.4865-c)).reverse(),u=new Qs(r,48);return u.computeVertexNormals(),u}const o=[[0,0],[1.38,0],[1.38,.075],[1.32,.095],[1.24,.095],[1.24,.19],[1.18,.21],[1.08,.21],[1.08,.31],[1,.335],[.92,.335],[.92,.42],[.86,.445],[0,.445]].map(([n,i])=>new L(n,-1.62+i)),s=new Qs(o,48);return s.computeVertexNormals(),s}function pc(e){const t=new it;t.name="gallery-column-assembly",t.visible=!1;const o=[],s=[],n=G=>(o.push(G),G),i=G=>(s.push(G),G),a=new it;a.name="gallery-column-core",t.add(a);const r=i(new Oe({color:1381414,metalness:.82,roughness:.25,normalMap:e.brushedNormal,normalScale:new L(.42,.42),roughnessMap:e.brushedRoughness,transparent:!0,opacity:1})),u=i(new Oe({color:7038863,emissive:3683930,emissiveIntensity:.26,metalness:.82,roughness:.24,normalMap:e.brushedNormal,normalScale:new L(.3,.3),transparent:!0,opacity:1})),f=i(new Oe({color:7038863,emissive:3683930,emissiveIntensity:.26,metalness:.82,roughness:.24,normalMap:e.brushedNormal,normalScale:new L(.3,.3),transparent:!0,opacity:1})),c=i(new Oe({color:11973329,emissive:5196659,emissiveIntensity:.24,metalness:.88,roughness:.18,normalMap:e.brushedNormal,normalScale:new L(.22,.22),transparent:!0,opacity:1})),p=i(new To({color:1578028,emissive:7231183,emissiveIntensity:.2,roughness:.1,metalness:.08,ior:1.52,reflectivity:.9,clearcoat:1,clearcoatRoughness:.08,transparent:!0,opacity:.38,depthWrite:!1})),d=i(new Oe({color:10192885,emissive:7231183,emissiveIntensity:.5,roughness:.2,metalness:.1,transparent:!0,opacity:.85})),l=n(uc()),h=new Y(l,r);h.name="column-fluted-obsidian",a.add(h);const g=n(ha(!1)),m=new Y(g,r);m.name="column-plinth-bottom",a.add(m);const y=n(ha(!0)),v=new Y(y,r);v.name="column-plinth-top",a.add(v);const w=n(new yo(1.242,.013,12,64));w.rotateX(Math.PI*.5);const M=n(new yo(.925,.012,12,64));M.rotateX(Math.PI*.5);const C=n(new yo(1.322,.0085,12,64));C.rotateX(Math.PI*.5);const x=[[w,-1.43,f],[M,-1.2,f],[M,1.192,f],[w,1.353,f],[C,1.477,c]];for(const[G,Se,ve]of x){const N=new Y(G,ve);N.position.y=Se,a.add(N)}const E=n(new lo(.84,.86,2.38,48,1,!0)),A=new Y(E,p);A.name="column-smoked-glass-core",a.add(A);const I=n(new lo(.18,.18,2.48,24,1)),P=new Y(I,d);P.name="column-amethyst-light-rod",a.add(P);const B=new it;B.name="gallery-panels-group",t.add(B);const k=n(new Xo(ns,Fo,18,2));k.translate(0,0,.008),ys(k,co);const V=n(new Jt(ns+.04,Fo+.04,.036,18,2,1));V.translate(0,0,-.015),ys(V,co);const be=n(da(ns+.088,.038,.064,.008,Fo*.5+.019,-.01,co)),K=n(da(ns+.088,.038,.064,.008,-.929,-.01,co)),ue=n(ua(.038,Fo,.064,.008,-.615,-.01,co)),Z=n(ua(.038,Fo,.064,.008,ns*.5+.025,-.01,co)),te=n(pa(Fo*.5+.034,-.014,co)),ge=n(pa(-.9440000000000001,-.014,co)),b=n(new Jt(ns-.06,.008,.012,16,1,1));b.translate(0,0,.014),ys(b,co);const Te=i(new To({color:921375,emissive:1578028,emissiveIntensity:.24,roughness:.14,metalness:.12,ior:1.52,clearcoat:1,clearcoatRoughness:.1,transparent:!0,opacity:.92})),W=i(new Oe({color:2499899,metalness:.88,roughness:.28,normalMap:e.brushedNormal,normalScale:new L(.35,.35),roughnessMap:e.brushedRoughness,transparent:!0,opacity:1})),we=nc.map((G,Se)=>{const ve=new it;ve.name=`gallery-monolith-${G}`,B.add(ve);const N=e.panelTextures[G]??null,xe=i(new Oe({map:N,emissiveMap:N,emissive:new O(16777215),emissiveIntensity:aa,roughness:.28,metalness:.08,transparent:!0,opacity:1})),Re=i(new Oe({color:10328757,emissive:7231183,emissiveIntensity:.24,metalness:.85,roughness:.22,transparent:!0,opacity:1})),Ne=new Y(k,xe);Ne.name=`gallery-panel-${G}`,Ne.userData={projectId:G,panelIndex:Se},ve.add(Ne);const S=new Y(V,Te);S.name=`gallery-backing-${G}`,ve.add(S);const Le=new Y(be,W),Me=new Y(K,W),le=new Y(ue,W),j=new Y(Z,W),Ue=new Y(te,u),$e=new Y(ge,u);ve.add(Le,Me,le,j,Ue,$e);const ce=new Y(b,Re);ce.position.y=Fo*.5-.002;const he=new Y(b,Re);he.position.y=-.908,ve.add(ce,he);const je=(Se-2.5)*(Math.PI/3);return{root:ve,frontMesh:Ne,frontMat:xe,accentMat:Re,cylAngle:je,hoverAmount:0}});let Ee=-1,D=null;function re(){return we.map(G=>G.frontMesh)}function R(G){Ee=G}function pe(G,Se,ve,N){if(G<ai||G>.935){t.visible=!1,D=Se;return}t.visible=!0;const xe=D===null?.016:Math.min(Math.max(Se-D,.001),.05);D=Se;const Re=ro(ai,rc,G),Ne=ro(ai,.75,G),S=ro(ra,la,G),Le=1-ro(lc,cc,G),Me=ro(dc,ca,G),le=1-ro(.892,ca,G),j=Ne*le,Ue=ro(.79,.825,G)*(1-ro(.88,.902,G)),$e=nt(-Math.PI*.92,0,Re),ce=nt(-6.5,0,Re),he=N?.72:1,je=nt(1,.24,S),se=j*je*Le,fe=he*nt(1,.76,S);a.visible=se>.002,a.position.set(0,ce-Me*1.15,nt(0,-2.55,S)),a.rotation.y=$e+Se*.08*(1-S*.5),a.scale.set(fe,fe*nt(1,.08,Me),fe),r.opacity=se,r.depthWrite=se>.45;const ne=j*nt(1,.45,S)*Le;f.opacity=ne,f.emissiveIntensity=.26*ne,c.opacity=ne,c.emissiveIntensity=.24*ne,p.opacity=.38*j*nt(1,.35,S)*Le,p.emissiveIntensity=(.2+.04*Math.sin(Se*1.8))*nt(1,.3,S)*Le,d.opacity=.85*j*nt(1,.22,S)*Le,d.emissiveIntensity=(.5+.05*Math.sin(Se*2.1))*nt(1,.25,S)*Le,u.opacity=j,u.emissiveIntensity=.26*j,Te.opacity=.92*j,Te.depthWrite=j>.45,W.opacity=j,W.depthWrite=j>.45;const Xe=1-Math.exp(-10*xe);for(let ye=0;ye<we.length;ye++){const Ye=we[ye],lt=ye===Ee?1:0;Ye.hoverAmount=nt(Ye.hoverAmount,lt,Xe);const q=.005*Math.abs(ye-2.5),ee=ro(ra+q,la+q,G),ze=Ye.cylAngle+$e,J=co*he,st=J*Math.sin(ze),We=ce,ie=J*Math.cos(ze),qe=ze;let ft,Fe,X,Je,U;if(N){const Be=ye%2,mt=Math.floor(ye/2),Ke=Be===0?-.5:.5;ft=Ke*1.48,Fe=mt===0?1.88:mt===1?.82:-.24,X=-.18-Math.abs(Ke)*.18,Je=-Ke*.08,U=.58}else{const Be=(ye-2.5)/2.5;ft=Be*2.65,Fe=.58,X=-Math.abs(Be)*.42,Je=-Be*.22,U=.84}const $=Math.sin(ee*Math.PI)*(N?.35:.65);let de=nt(st,ft,ee),_=nt(We,Fe,ee),Q=nt(ie,X,ee)+$;const z=nt(qe,Je,ee),oe=Math.sin(Se*.95+ye*.85)*.018*ee*(1-Me);_+=oe;const Ve=ac*Ye.hoverAmount*Ue;de+=Math.sin(z)*Ve,Q+=Math.cos(z)*Ve;const ae=N?.18:-.08;de=nt(de,ft*.24,Me),_=nt(_,ae,Me),Q=nt(Q,-.45,Me);const Pe=nt(he,U,ee),ct=Pe*nt(1,1.12,Me),Qe=Pe*nt(1,.032,Me),He=Pe*nt(1,.35,Me);Ye.root.position.set(de,_,Q),Ye.root.rotation.set(0,nt(z,0,Me),0),Ye.root.scale.set(ct,Qe,He),Ye.frontMat.opacity=j,Ye.frontMat.depthWrite=j>.45,Ye.frontMat.emissiveIntensity=nt(aa,ic,Ye.hoverAmount*Ue)*j,Ye.accentMat.opacity=j,Ye.accentMat.emissiveIntensity=nt(.24,.82,Ye.hoverAmount*Ue)*j}const at=(ve.active?1:.45)*(1-Me);t.rotation.y=ve.smoothX*.052*at,t.rotation.x=-ve.smoothY*.03*at}function Ge(){for(const G of o)G.dispose();for(const G of s)G.dispose()}return{group:t,update:pe,dispose:Ge,getInteractiveMeshes:re,setHoveredIndex:R}}const As=7,Bo=96;function Vn(e){return Math.max(0,Math.min(1,e))}function wn(e,t,o){const s=Vn((o-e)/(t-e));return s*s*s*(s*(s*6-15)+10)}function fa(e){return e>=1?1:1-Math.pow(2,-10*e)}function hc(){const t=new mo;t.moveTo(-5.65,-.058),t.lineTo(-4.15,.012),t.lineTo(-1.85,.052),t.lineTo(0,.072),t.lineTo(1.85,.052),t.lineTo(4.15,.012),t.lineTo(5.65,-.058),t.lineTo(5.25,-.155),t.lineTo(2.4,-.21),t.lineTo(0,-.24),t.lineTo(-2.4,-.21),t.lineTo(-5.25,-.155),t.closePath();const o=new kt(t,{depth:1.16,bevelEnabled:!0,bevelThickness:.065,bevelSize:.055,bevelOffset:0,bevelSegments:5,curveSegments:16});o.translate(0,0,-.58);const s=o.getAttribute("uv");if(s){for(let n=0;n<s.count;n++)s.setXY(n,s.getX(n)*.24,s.getY(n)*.24);s.needsUpdate=!0}return o.computeVertexNormals(),o}function fc(){const e=new mo;e.moveTo(-.134,0),e.lineTo(-.11,.98),e.lineTo(.112,.78),e.lineTo(.134,0),e.closePath();const t=new kt(e,{depth:.2,bevelEnabled:!0,bevelThickness:.022,bevelSize:.018,bevelOffset:0,bevelSegments:4});t.translate(0,0,-.1),t.rotateY(-Math.PI/2);const o=t.getAttribute("position");for(let s=0;s<o.count;s++){const n=o.getX(s),i=o.getY(s)+.016,a=o.getZ(s),r=Vn((a+.15)/.3),u=Vn(i),f=(1-r*.2)*(1-u*.16);o.setXYZ(s,n*f,i,a)}return o.needsUpdate=!0,t.computeVertexNormals(),t}function mc(){const e=new lo(.0095,.011,.74,12,6,!1);e.scale(1,1,.65);const t=e.getAttribute("position");for(let o=0;o<t.count;o++){const s=t.getY(o)+.4,n=Vn((s-.03)/.74),i=rs.lerp(.152,.131,n);t.setY(o,s),t.setZ(o,t.getZ(o)+i)}return t.needsUpdate=!0,e.computeVertexNormals(),e}function gc(e){const t=new it;t.name="HorizonAssembly",t.visible=!1;const o=new it;t.add(o);const s=hc(),n=new To({color:new O(1447208),emissive:new O(591892),emissiveIntensity:.12,metalness:.86,roughness:.24,clearcoat:.65,clearcoatRoughness:.22,normalMap:e.brushedNormal,normalScale:new L(.18,.18),roughnessMap:e.brushedRoughness,envMapIntensity:1.45}),i=new Y(s,n);i.castShadow=!1,i.receiveShadow=!1,o.add(i);const a=new Jt(7.2,.045,.42),r=new Oe({color:new O("#17152c"),metalness:.86,roughness:.34,envMapIntensity:1.05}),u=new Y(a,r);u.position.set(0,-.24,-.02),o.add(u);const f=new Xo(180,120);f.rotateX(-Math.PI/2);const c={uOpacity:{value:.96}},p=new Dt({uniforms:c,vertexShader:`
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
        if (alpha <= 0.002) discard;
        gl_FragColor = vec4(0.027, 0.027, 0.051, alpha);
      }
    `,transparent:!0,depthWrite:!1}),d=new Y(f,p);d.position.set(0,-.02,.45),d.receiveShadow=!1,o.add(d);const l={uIntensity:{value:0},uTickStep:{value:2.95/3},uTint:{value:new O("#9B87F5")},uDeepTint:{value:new O("#6E56CF")}},h=new Xo(24,10);h.rotateX(-Math.PI/2);const g=new Dt({uniforms:l,transparent:!0,depthWrite:!1,blending:Eo,vertexShader:`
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

        // 7 subtle monolith reflection glints aligned with the compressed fin span
        float tickNorm = vUv.x * 24.0 - 12.0;
        float prismGlow = 0.0;
        for (int i = -3; i <= 3; i++) {
          float tx = float(i) * uTickStep;
          float dx = (tickNorm - tx) * 4.0;
          prismGlow += exp(-dx * dx) * 0.24;
        }

        float intensity = (zStreak * 0.52 + prismGlow * zStreak) * edgeMask * uIntensity;
        vec3 col = mix(uDeepTint, uTint, zStreak * 0.65);
        gl_FragColor = vec4(col * intensity * 0.40, clamp(intensity * 0.44, 0.0, 0.38));
      }
    `}),m=new Y(h,g);m.position.set(0,-.017,.92),o.add(m);const y={uIntensity:{value:0},uTickStep:{value:2.95/3},uTopColor:{value:new O("#9B87F5")},uBottomColor:{value:new O("#6E56CF")}},v=new Xo(18,4.2);v.rotateX(-Math.PI/2);const w=new Dt({uniforms:y,transparent:!0,depthWrite:!1,side:Zs,blending:Eo,vertexShader:`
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
        float finColumn = 0.0;
        for (int i = -3; i <= 3; i++) {
          float tx = float(i) * uTickStep;
          float dx = (worldX - tx) * 4.8;
          finColumn += exp(-dx * dx) * 0.26;
        }

        float combined = (crestGlow * 0.40 + finColumn * crestGlow * 0.55) * feather * uIntensity;
        vec3 col = mix(uBottomColor, uTopColor, smoothstep(0.15, 0.85, vUv.y));
        gl_FragColor = vec4(col * combined * 0.44, clamp(combined * 0.40, 0.0, 0.34));
      }
    `}),M=new Y(v,w);M.position.set(0,-.014,.88),o.add(M);const C=new Ia([new tt(-5.5,.025,.1),new tt(-4.15,.084,.1),new tt(-1.85,.124,.1),new tt(0,.145,.1),new tt(1.85,.124,.1),new tt(4.15,.084,.1),new tt(5.5,.025,.1)],!1,"catmullrom",.5),x=new hi(C,96,.017,12,!1),E={uIntensity:{value:0},uOpacity:{value:.42},uEdgeColor:{value:new O("#6E56CF")},uMidColor:{value:new O("#9B87F5")},uCoreColor:{value:new O("#C4B5FD")}},A=new Dt({uniforms:E,transparent:!0,depthWrite:!1,blending:Eo,vertexShader:`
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
    `}),I=new Y(x,A);o.add(I);const P=new hi(C,96,.0075,10,!1),B=new Oe({color:new O(12891645),emissive:new O(9139445),emissiveIntensity:.78,metalness:.35,roughness:.14}),k=new Y(P,B);o.add(k);const V=fc(),be=new To({color:new O(1775922),emissive:new O(723224),emissiveIntensity:.14,metalness:.86,roughness:.24,clearcoat:.72,clearcoatRoughness:.2,normalMap:e.brushedNormal,normalScale:new L(.18,.18),envMapIntensity:1.55}),K=new so(V,be,As);K.castShadow=!1,K.receiveShadow=!1,o.add(K);const ue=new Jt(.32,.055,.36),Z=new Oe({color:new O(2630982),metalness:.88,roughness:.26,envMapIntensity:1.5}),te=new so(ue,Z,As);o.add(te);const ge=mc(),b=new Oe({color:new O(12891645),emissive:new O(10192885),emissiveIntensity:.62,metalness:.25,roughness:.22}),Te=new so(ge,b,As);o.add(Te);const W={uIntensity:{value:0},uColor:{value:new O("#8B74F5")}},we=new Dt({uniforms:W,transparent:!0,depthWrite:!1,side:Zs,blending:Eo,vertexShader:`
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
    `}),Ee=new so(V,we,As);o.add(Ee);const D=[-3.6,-2.4,-1.2,0,1.2,2.4,3.6],re=[.72,.86,1.02,1.18,1.02,.86,.72],R=new qo,pe=new qo;pe.rotation.order="YXZ";const Ge=new Float32Array(Bo*3),G=new Float32Array(Bo*3),Se=new Float32Array(Bo),ve=new Float32Array(Bo),N=new Float32Array(Bo*3),xe=[new O("#9B87F5"),new O("#C4B5FD"),new O("#9D9AB5")],Re=le=>{const j=Math.sin(le*12.9898+78.233)*43758.5453;return j-Math.floor(j)};for(let le=0;le<Bo;le++){const j=Re(le*3+1),Ue=Re(le*3+2),$e=Re(le*3+3);let ce=(j-.5)*11.6;const he=Ue*2.2-.35,je=($e-.5)*3.4-.4;ce<-1.8&&he>.9&&(ce=Math.abs(ce)),G[le*3]=ce,G[le*3+1]=he,G[le*3+2]=je,Ge[le*3]=ce,Ge[le*3+1]=he,Ge[le*3+2]=je,Se[le]=Re(le+101)*Math.PI*2,ve[le]=.045+Re(le+211)*.055;const se=xe[le%xe.length];N[le*3]=se.r,N[le*3+1]=se.g,N[le*3+2]=se.b}const Ne=new Cs,S=new Yt(Ge,3);Ne.setAttribute("position",S),Ne.setAttribute("color",new Yt(N,3));const Le=new Fr({size:.095,map:e.particle,vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1,blending:Eo,sizeAttenuation:!0}),Me=new Ci(Ne,Le);return t.add(Me),{group:t,update(le,j,Ue,$e){if(le<.892){t.visible=!1;return}t.visible=!0;const ce=wn(.892,.935,le),he=fa(ce),je=wn(.935,1,le),se=1-wn(.975,1,le)*.25,fe=$e?.46:1,ne=$e?.52:1,Xe=.94+.06*he;o.scale.setScalar(fe*Xe),i.scale.set(ne,1,1),u.scale.set(ne,1,1),I.scale.set(ne,1,1),k.scale.set(ne,1,1),m.scale.set(ne,1,1),M.scale.set(ne,1,1);const at=$e?rs.lerp(-.42,.14,he):rs.lerp(-1.05,-.1,he)-je*.04,ye=$e?rs.lerp(.52,.4,he):rs.lerp(.34,.24,he)-je*.015,Ye=.035*(1-je*.35),rt=Ue.smoothX*Ye,lt=ye+Ue.smoothY*(Ye*.55);o.position.set(0,at,rs.lerp(-.6,0,he)),o.rotation.set(lt,rt,0),n.emissiveIntensity=.12*ce*se,c.uOpacity.value=.96*ce*se;const q=.94+Math.sin(j*1.15)*.06,ee=ce*q*se;E.uIntensity.value=ee,E.uOpacity.value=.42*ce*se,l.uIntensity.value=ee*.78,y.uIntensity.value=ee*.78,W.uIntensity.value=ee,B.emissiveIntensity=ce*.78*q*se,b.emissiveIntensity=ce*.62*q*se,be.emissiveIntensity=.14*(.65+.35*ce)*se;const ze=$e?.92:2.95/3.6,J=1.2*ze;l.uTickStep.value=J,y.uTickStep.value=J;const st=.32;for(let ie=0;ie<As;ie++){const qe=D[ie]*ne*ze,Fe=Math.abs(D[ie])/3.6*.35,X=wn(.896+Fe*.022,.942+Fe*.018,le),Je=fa(X),U=re[ie]*Math.max(.001,Je);R.position.set(qe,0,-.02),R.rotation.set(0,st,0),R.scale.set(1,U,1),R.updateMatrix(),K.setMatrixAt(ie,R.matrix),Te.setMatrixAt(ie,R.matrix),R.position.set(qe,.018,-.02),R.rotation.set(0,st,0),R.scale.set(1,Math.max(.001,Je),1),R.updateMatrix(),te.setMatrixAt(ie,R.matrix),pe.position.set(qe,-.012,.56),pe.rotation.set(Math.PI/2,st,0),pe.scale.set(1,U*.9,.08),pe.updateMatrix(),Ee.setMatrixAt(ie,pe.matrix)}K.instanceMatrix.needsUpdate=!0,te.instanceMatrix.needsUpdate=!0,Te.instanceMatrix.needsUpdate=!0,Ee.instanceMatrix.needsUpdate=!0;const We=Ne.getAttribute("position");for(let ie=0;ie<Bo;ie++){const qe=G[ie*3],ft=G[ie*3+1],Fe=G[ie*3+2],X=Se[ie],Je=ve[ie],U=qe<-1.65?(ft+j*Je+.45)%1.3-.45:(ft+j*Je+.45)%2.4-.45,$=Math.sin(j*.32+X)*.14,de=Math.cos(j*.25+X)*.08;let _=qe+$;_<-1.8&&U>.9&&(_=Math.abs(_)),We.setXYZ(ie,_,U,Fe+de)}We.needsUpdate=!0,Le.opacity=ce*.32*se,Me.position.x=Ue.smoothX*.18,Me.position.y=Ue.smoothY*.08},dispose(){s.dispose(),n.dispose(),a.dispose(),r.dispose(),f.dispose(),p.dispose(),h.dispose(),g.dispose(),v.dispose(),w.dispose(),x.dispose(),A.dispose(),P.dispose(),B.dispose(),V.dispose(),be.dispose(),ue.dispose(),Z.dispose(),ge.dispose(),b.dispose(),we.dispose(),Ne.dispose(),Le.dispose()}}}const vc=4e3,Oo=18;function Bi(e){return e<0?0:e>1?1:e}function ri(e,t,o){const s=Bi((o-e)/(t-e));return s*s*(3-2*s)}function Mn(e,t,o){const s=Bi((o-e)/(t-e));return s*s*s*(s*(s*6-15)+10)}function yc(e){let t=e>>>0;return()=>{t=t+1831565813|0;let o=Math.imul(t^t>>>15,1|t);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}function Oi(e){const t=e.attributes.position,o=e.attributes.uv;if(!(!t||!o)){for(let s=0;s<t.count;s++){const n=t.getX(s),i=t.getY(s),a=t.getZ(s);o.setXY(s,(n+a)*.25,i*.25)}o.needsUpdate=!0}}function bc(e){const t=[[.03,-1.78],[.34,-1.78],[.54,-1.56],[.54,-.96],[.46,-.82],[.46,-.46],[.56,-.32],[.56,.34],[.46,.48],[.46,.84],[.54,.98],[.54,1.54],[.24,1.78],[.03,1.78],[.03,.88],[.18,.72],[.18,-.72],[.03,-.88]],o=e===1?t:t.slice().reverse().map(([n,i])=>[-n,i]),s=new mo;s.moveTo(o[0][0],o[0][1]);for(let n=1;n<o.length;n++)s.lineTo(o[n][0],o[n][1]);return s.closePath(),s}function ma(e){const t=bc(e),o=new kt(t,{depth:.46,bevelEnabled:!0,bevelThickness:.14,bevelSize:.085,bevelSegments:5,curveSegments:8});if(o.translate(0,0,-.23),o.computeBoundingBox(),o.boundingBox){const s=o.boundingBox.max.y-o.boundingBox.min.y;if(s>0){const i=3.8/s;o.scale(1,i,1)}}return o.computeVertexNormals(),Oi(o),o}function wc(){const t=new mo;for(let s=0;s<6;s++){const n=s/6*Math.PI*2+Math.PI/6,i=Math.cos(n)*.36,a=Math.sin(n)*.36;s===0?t.moveTo(i,a):t.lineTo(i,a)}t.closePath();const o=new kt(t,{depth:2.32,bevelEnabled:!0,bevelThickness:.14,bevelSize:.065,bevelSegments:3,curveSegments:1});return o.translate(0,0,-1.16),o.rotateX(Math.PI/2),o.computeVertexNormals(),o}function li(e,t,o,s){const n=e+(t-e)*.55,i=Math.min(.025,o*.32),a=[new L(e+i,-o),new L(n,-o),new L(n,-o*.62),new L(t-i,-o*.62),new L(t,-o*.62+i)],r=t+.014,u=.008;s?a.push(new L(t,-o*.24),new L(t-.032,-o*.15),new L(t-.032,o*.15),new L(t,o*.24)):a.push(new L(t,-o*.22),new L(r,-o*.22+u),new L(r,o*.22-u),new L(t,o*.22)),a.push(new L(t,o*.62-i),new L(t-i,o*.62),new L(n,o*.62),new L(n,o),new L(e+i,o),new L(e,o-i),new L(e,-o+i),new L(e+i,-o));const f=new Qs(a,64);return f.computeVertexNormals(),Oi(f),f}function Mc(){const e=new mo;e.moveTo(-.2,-.075),e.lineTo(.16,-.075),e.lineTo(.23,-.02),e.lineTo(.23,.02),e.lineTo(.16,.075),e.lineTo(-.2,.075),e.lineTo(-.24,.032),e.lineTo(-.24,-.032),e.closePath();const t=new kt(e,{depth:.022,bevelEnabled:!0,bevelThickness:.004,bevelSize:.008,bevelSegments:2,curveSegments:1});return t.translate(0,0,-.011),t.rotateX(Math.PI/2),t.computeVertexNormals(),Oi(t),t}function Sc(e,t){const o=[];let s=0;const n=new tt,i=new tt,a=new tt,r=new tt,u=new tt,f=new tt;for(const y of e){const v=y.geometry.attributes.position;if(!v)continue;const w=y.geometry.index,M=Math.floor(w?w.count/3:v.count/3);for(let C=0;C<M;C++){const x=w?w.getX(C*3):C*3,E=w?w.getX(C*3+1):C*3+1,A=w?w.getX(C*3+2):C*3+2;n.fromBufferAttribute(v,x).applyMatrix4(y.baseMatrix),i.fromBufferAttribute(v,E).applyMatrix4(y.baseMatrix),a.fromBufferAttribute(v,A).applyMatrix4(y.baseMatrix),r.subVectors(i,n),u.subVectors(a,n),f.crossVectors(r,u);const I=f.length()*.5*y.weight;I<=1e-7||(f.normalize(),s+=I,o.push({ax:n.x,ay:n.y,az:n.z,bx:i.x,by:i.y,bz:i.z,cx:a.x,cy:a.y,cz:a.z,nx:f.x,ny:f.y,nz:f.z,ex:y.explodeOffset.x,ey:y.explodeOffset.y,ez:y.explodeOffset.z,cumArea:s}))}}const c=new Float32Array(t*3),p=new Float32Array(t*3),d=new Float32Array(t*3),l=new Float32Array(t*3),h=new Float32Array(t*3),g=yc(10192885);for(let y=0;y<t;y++){const v=g()*s;let w=0,M=o.length-1;for(;w<M;){const K=w+M>>>1;o[K].cumArea<v?w=K+1:M=K}const C=o[w];let x=g(),E=g();x+E>1&&(x=1-x,E=1-E);const A=1-x-E,I=y*3;c[I]=A*C.ax+x*C.bx+E*C.cx,c[I+1]=A*C.ay+x*C.by+E*C.cy,c[I+2]=A*C.az+x*C.bz+E*C.cz,p[I]=C.nx,p[I+1]=C.ny,p[I+2]=C.nz,d[I]=C.ex,d[I+1]=C.ey,d[I+2]=C.ez;const P=Math.floor(g()*5),B=-.28+(g()-.5)*2.4,k=(g()-.5)*1.35,V=Math.sin((B+.28)*1.65+k*1.1)*.1,be=(P-2)*.22+V+(g()-.5)*.05;l[I]=B,l[I+1]=be,l[I+2]=k,h[I]=g(),h[I+1]=g(),h[I+2]=g()}const m=new Cs;return m.setAttribute("position",new Yt(c,3)),m.setAttribute("aNormal",new Yt(p,3)),m.setAttribute("aExplodeOffset",new Yt(d,3)),m.setAttribute("aTarget",new Yt(l,3)),m.setAttribute("aSeed",new Yt(h,3)),m.computeBoundingSphere(),m}const Tc=`
  attribute vec3 aNormal;
  attribute vec3 aExplodeOffset;
  attribute vec3 aTarget;
  attribute vec3 aSeed;

  uniform float uTime;
  uniform float uExplode;
  uniform float uDissolve;
  uniform float uFade;
  uniform float uPixelRatio;

  varying float vColorMix;
  varying float vAlpha;

  void main() {
    float stagger = aSeed.x * 0.16;
    float localT = clamp((uDissolve - stagger) / 0.84, 0.0, 1.0);
    float easeT = localT * localT * (3.0 - 2.0 * localT);

    vec3 facetPos = position + aExplodeOffset * uExplode;

    // Tight normal release + compact helical curl along the core axis into Scene 3
    float arc = sin(easeT * 3.14159265);
    float swirlAngle = aSeed.y * 6.2831853 + uTime * 1.1 + easeT * 2.4;
    vec3 curl = vec3(
      cos(swirlAngle) * 0.11,
      sin(swirlAngle * 0.7 + aSeed.z * 3.14) * 0.08,
      sin(swirlAngle) * 0.11
    );

    vec3 releasedPos = facetPos + aNormal * (0.05 + 0.12 * aSeed.z) * arc + curl * arc;
    float morphT = smoothstep(0.06, 0.92, easeT);
    vec3 pos = mix(releasedPos, aTarget, morphT);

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
  }
`,Cc=`
  uniform sampler2D uParticleTex;

  varying float vColorMix;
  varying float vAlpha;

  void main() {
    vec4 sprite = texture2D(uParticleTex, gl_PointCoord);
    vec3 electricIris = vec3(0.608, 0.529, 0.961);
    vec3 coolMistPearl = vec3(0.925, 0.918, 0.957);
    vec3 color = mix(electricIris, coolMistPearl, vColorMix);

    float alpha = min(sprite.a * vAlpha * 1.15, 1.0);
    if (alpha < 0.008) discard;

    gl_FragColor = vec4(color * alpha, alpha);
  }
`;function Pc(e){const t=new it;t.name="MonolithAssembly";const o=new it;o.name="MonolithPivot",t.add(o);const s=new it;s.name="MonolithSolids",o.add(s);const n=[],i=[],a=ma(1),r=ma(-1);n.push(a,r);const u=new Oe({color:2499645,emissive:new O("#131126"),emissiveIntensity:.22,metalness:.74,roughness:.28,normalMap:e.brushedNormal,normalScale:new L(.2,.2),roughnessMap:e.brushedRoughness,envMapIntensity:1.6,transparent:!1,opacity:1});i.push(u);const f=new Y(a,u);f.name="MonolithShellRight";const c=new Y(r,u);c.name="MonolithShellLeft",s.add(c,f);const p=wc();n.push(p);const d=new To({color:5324704,emissive:new O("#2a1f58"),emissiveIntensity:.28,transmission:.78,thickness:.9,ior:1.52,roughness:.1,attenuationColor:new O(9139445),attenuationDistance:1.8,clearcoat:1,clearcoatRoughness:.08,sheen:.6,sheenColor:new O("#9B87F5"),iridescence:.35,iridescenceIOR:1.35,envMapIntensity:1.8,transparent:!1,opacity:1});i.push(d);const l=new Y(p,d);l.name="OpticalGlassCore",s.add(l);const h=new lo(.025,.025,2.75,16);n.push(h);const g=new Oe({color:new O("#9B87F5"),emissive:new O("#9B87F5"),emissiveIntensity:.95,roughness:.15,metalness:.1,transparent:!1,opacity:1});i.push(g);const m=new Y(h,g);m.name="OpticalCoreFilament",l.add(m);const y=li(.45,.62,.11,!1),v=li(.49,.74,.15,!0),w=li(.45,.62,.11,!1);n.push(y,v,w);const M=new Oe({color:new O("#2b2844"),metalness:.86,roughness:.28,normalMap:e.brushedNormal,normalScale:new L(.12,.12),roughnessMap:e.brushedRoughness,envMapIntensity:1.3,transparent:!1,opacity:1});i.push(M);function C(W,we,Ee){const D=new Y(we,M);return D.name=W,D.position.y=Ee,s.add(D),D}const x=C("CalibrationRingTop",y,.76),E=C("CalibrationRingMid",v,0),A=C("CalibrationRingBottom",w,-.76),I=Mc();n.push(I);const P=new To({color:2828360,metalness:.85,roughness:.18,emissive:new O("#6E56CF"),emissiveIntensity:.08,clearcoat:1,clearcoatRoughness:.14,sheen:.7,sheenRoughness:.25,sheenColor:new O("#9B87F5"),normalMap:e.brushedNormal,normalScale:new L(.08,.08),roughnessMap:e.brushedRoughness,envMapIntensity:1.65,transparent:!1,opacity:1});i.push(P);const B=new so(I,P,Oo);B.name="SignalLamellae",B.instanceMatrix.setUsage(Un),s.add(B);const k=new on,V=new on().makeTranslation(0,.76,0),be=new on().makeTranslation(0,-.76,0),K=[{geometry:r,baseMatrix:k,explodeOffset:new tt(-1.085,0,.24),weight:1},{geometry:a,baseMatrix:k,explodeOffset:new tt(1.085,0,.24),weight:1},{geometry:p,baseMatrix:k,explodeOffset:new tt(0,.06,-.28),weight:1.25},{geometry:y,baseMatrix:V,explodeOffset:new tt(0,.58,0),weight:1.15},{geometry:v,baseMatrix:k,explodeOffset:new tt(0,0,0),weight:1.2},{geometry:w,baseMatrix:be,explodeOffset:new tt(0,-.58,0),weight:1.15}];for(let W=0;W<Oo;W+=3){const we=W/(Oo-1)-.5,Ee=W/Oo*Math.PI*2+.35,D=new on().makeTranslation(0,we*1.64,0);K.push({geometry:I,baseMatrix:D,explodeOffset:new tt(Math.cos(Ee)*1.05,we*.78,Math.sin(Ee)*1.05),weight:.85})}const ue=Sc(K,vc);n.push(ue);const Z=new Dt({uniforms:{uParticleTex:{value:e.particle},uTime:{value:0},uExplode:{value:0},uDissolve:{value:0},uFade:{value:0},uPixelRatio:{value:typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1}},vertexShader:Tc,fragmentShader:Cc,transparent:!0,depthWrite:!1,blending:Eo});i.push(Z);const te=new Ci(ue,Z);te.name="MonolithDissolveCloud",te.frustumCulled=!1,o.add(te);const ge=new qo;function b(W,we,Ee,D){const re=Bi(W);if(re>.35){t.visible=!1;return}t.visible=!0;const R=Mn(.11,.225,re);t.position.set(0,D?.92+.14*R:.06,0),t.scale.setScalar(D?.72-.18*R:.9);const pe=1-Mn(.245,.285,re),Ge=Mn(.255,.335,re),G=1-Mn(.255,.315,re),Se=1-.7*Ge;o.position.y=Math.sin(we*.85)*.055*Se;const ve=Ee.active?1:.35,N=1-.55*R,xe=Ee.smoothX*.22*ve*N,Re=Ee.smoothY*.14*ve*N,Le=(.24+.35*ri(0,.12,re))*(1-R)+Math.PI*R;o.rotation.y=Le+xe+Math.sin(we*.42)*.04*(1-R),o.rotation.x=Re+Math.cos(we*.38)*.025*(1-R);const Me=G>.004;if(s.visible=Me,Me){const $e=.88+.12*G;s.scale.setScalar($e);const ce=G<.995;u.transparent!==ce&&(u.transparent=ce,u.needsUpdate=!0),M.transparent!==ce&&(M.transparent=ce,M.needsUpdate=!0),P.transparent!==ce&&(P.transparent=ce,P.needsUpdate=!0),u.opacity=G,u.emissiveIntensity=.22*G,M.opacity=G,P.opacity=G,P.emissiveIntensity=.08*G;const he=pe>.004;if(l.visible=he,he){l.scale.setScalar(Math.max(.001,pe)),d.emissiveIntensity=.28*pe;const fe=pe<.995;g.transparent!==fe&&(g.transparent=fe,g.needsUpdate=!0),g.opacity=pe,g.emissiveIntensity=.95*pe}const je=.015+1.085*R,se=.24*R;c.position.set(-je,0,se),c.rotation.z=.08*R,f.position.set(je,0,se),f.rotation.z=-.08*R,l.position.set(0,.06*R,-.28*R),l.rotation.y=-.45*R+we*.12,x.position.y=.76+.58*R,x.scale.setScalar(1+.14*R),x.rotation.set(.22*R,we*.18,-.14*R),E.position.y=0,E.scale.setScalar(1+.2*R),E.rotation.set(-.18*R,-we*.14,.16*R),A.position.y=-.76-.58*R,A.scale.setScalar(1+.14*R),A.rotation.set(.22*R,we*.16,.14*R);for(let fe=0;fe<Oo;fe++){const ne=fe/(Oo-1)-.5,Xe=fe/Oo*Math.PI*2+.35,at=1.05*R,ye=ne*1.64,Ye=ne*2.42,rt=Math.sin(we*1.4+fe*.45)*.014*(1-R*.5);ge.position.set(Math.cos(Xe)*at,ye+(Ye-ye)*R+rt,Math.sin(Xe)*at);const lt=ne*.32+Math.sin(we*.7+fe*.25)*.04,q=-Xe+Math.PI*.5;ge.rotation.set(.18+.1*R*Math.cos(Xe),lt+(q-lt)*R,.26*R*Math.sin(Xe));const ee=1+.22*R;ge.scale.set(ee,1,ee),ge.updateMatrix(),B.setMatrixAt(fe,ge.matrix)}B.instanceMatrix.needsUpdate=!0}const le=ri(.245,.275,re),j=1-ri(.322,.348,re),Ue=le*j;te.visible=Ue>.004,te.visible&&(Z.uniforms.uTime.value=we,Z.uniforms.uExplode.value=R,Z.uniforms.uDissolve.value=Ge,Z.uniforms.uFade.value=Ue)}function Te(){for(const W of n)W.dispose();for(const W of i)W.dispose()}return{group:t,update:b,dispose:Te}}const Co=24,ci=new Set([0,5,11,17,23]),us=4.2,Ns=1.52,Fn=2.8,ga=2.72,bs=.045,_s=260,va=[{x:.06,z:.08,amp:.54,sx:.42,sz:.36},{x:-.68,z:-.26,amp:.4,sx:.36,sz:.32},{x:.74,z:-.18,amp:.36,sx:.34,sz:.3},{x:-.28,z:.56,amp:.3,sx:.3,sz:.28},{x:.52,z:.52,amp:.24,sx:.28,sz:.25},{x:-1.18,z:.22,amp:.2,sx:.32,sz:.28},{x:1.24,z:-.52,amp:.17,sx:.28,sz:.24}];function Zn(e){return Math.max(0,Math.min(1,e))}function Sn(e,t,o){const s=Zn((o-e)/(t-e));return s*s*(3-2*s)}function Tn(e,t,o){const s=Zn((o-e)/(t-e));return s*s*s*(s*(s*6-15)+10)}function ya(e){const t=Zn(e);return 1-(1-t)*(1-t)*(1-t)}function is(e){const t=Math.sin(e*12.9898+78.233)*43758.5453;return t-Math.floor(t)}function kc(e,t){let o=-.24+.042*Math.cos(e*.85)*Math.cos(t*1.05);for(let s=0;s<va.length;s++){const n=va[s],i=e-n.x,a=t-n.z,r=i*i/(2*n.sx*n.sx)+a*a/(2*n.sz*n.sz);o+=n.amp*Math.exp(-r)}return o+=.012*Math.sin(e*4.8+t*3.1)*Math.cos(t*5.2-e*2.1),o}function Ec(){const o=new mo;o.moveTo(0,0),o.lineTo(.22,0),o.lineTo(.22,-.015),o.lineTo(.015,-.015),o.lineTo(.015,-.22),o.lineTo(0,-.22),o.lineTo(0,-.018),o.closePath();const s=new kt(o,{depth:.015,bevelEnabled:!0,bevelThickness:.0025,bevelSize:.0025,bevelSegments:2});return s.translate(0,0,-.0075),s}function xc(){const e=us*.5+bs,t=Ns*.5+bs,o=Fn*.5+bs,s=.18,n=[],i=[-1,1];for(const r of i)for(const u of i)for(const f of i){const c=r*e,p=u*t,d=f*o;n.push(c,p,d,c,p,d-f*s),n.push(c,p,d,c-r*(s*.45),p,d),n.push(c,p,d,c,p-u*(s*.45),d)}n.push(-e,-t,-o,-e,-t,o),n.push(e,-t,-o,e,-t,o);const a=new Cs;return a.setAttribute("position",new On(n,3)),a}const Ic=`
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
`,Ac=`
  uniform sampler2D uOctMap;
  uniform float uTime;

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
    float grazing = pow(1.0 - clamp(ndotv, 0.0, 1.0), 2.4);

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
    sliceColor += mix(amethyst, violetGlow, 0.55) * border * (isSparse ? 0.62 : 0.20);
    sliceColor += iris * centerLine * (0.4 + 0.3 * sin(uTime * 0.8 + vSliceIndex * 6.283));

    float glassAlpha = (isSparse ? 0.06 : 0.032) + grazing * (isSparse ? 0.075 : 0.04);
    float scanAlphaWeight = isSparse ? 0.86 : 0.48;
    float finalAlpha = clamp(glassAlpha + scanSignal * scanAlphaWeight + border * borderAlpha + centerLine * 0.25, 0.0, 0.92);
    finalAlpha *= vAlpha;

    gl_FragColor = vec4(sliceColor, finalAlpha);
  }
`,_c=`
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
`,Rc=`
  uniform float uTime;
  uniform float uReveal;
  uniform float uOpacity;

  varying vec3 vLocalPos;
  varying vec2 vUv;
  varying float vElevation;
  varying vec3 vViewNormal;
  varying vec3 vViewDir;

  void main() {
    if (uOpacity <= 0.002) discard;

    // Scroll-driven reconstruction scanline sweep across X in [-2.1, +2.1]
    float scanX = mix(-2.28, 2.28, uReveal);
    float distToScan = vLocalPos.x - scanX;
    float revealed = 1.0 - smoothstep(-0.04, 0.16, distToScan);
    float scanWave = exp(-pow(distToScan / 0.028, 2.0)) * smoothstep(0.005, 0.04, uReveal) * (1.0 - smoothstep(0.95, 0.998, uReveal));

    // Faint unrevealed topological grid hint right ahead of the scanline
    float preRevealFade = (1.0 - smoothstep(0.0, 0.48, distToScan)) * 0.055 * smoothstep(0.01, 0.08, uReveal);

    if (revealed + preRevealFade + scanWave <= 0.003) discard;

    // Palette
    vec3 deepBase = vec3(0.08235, 0.07059, 0.16863);   // #15122b
    vec3 velvetPlum = vec3(0.09412, 0.07843, 0.17255); // #18142C
    vec3 amethyst = vec3(0.43137, 0.33725, 0.81176);   // #6E56CF
    vec3 iris = vec3(0.60784, 0.52941, 0.96078);       // #9B87F5
    vec3 violetGlow = vec3(0.76863, 0.70980, 0.99216); // #C4B5FD

    // Fresnel rim glow
    float ndotv = abs(dot(normalize(vViewNormal), normalize(vViewDir)));
    float fresnel = pow(1.0 - clamp(ndotv, 0.0, 1.0), 2.35);

    // Topographic iso-elevation contour lines via screen-space derivatives
    float majorCoord = vElevation * 11.0;
    float majorDist = abs(fract(majorCoord - 0.5) - 0.5) / max(fwidth(majorCoord), 0.0005);
    float majorLine = 1.0 - smoothstep(0.0, 1.35, majorDist);

    float minorCoord = vElevation * 33.0;
    float minorDist = abs(fract(minorCoord - 0.5) - 0.5) / max(fwidth(minorCoord), 0.0005);
    float minorLine = (1.0 - smoothstep(0.0, 1.1, minorDist)) * 0.45;

    // Subtle segmented mesh coordinate grid
    vec2 gridUv = vUv * vec2(24.0, 16.0);
    vec2 gridDist = abs(fract(gridUv - 0.5) - 0.5) / max(fwidth(gridUv), vec2(0.0005));
    float gridLine = 1.0 - smoothstep(0.0, 1.2, min(gridDist.x, gridDist.y));

    // Base surface shading modulated by drusen mound elevation
    vec3 surfaceColor = mix(deepBase, velvetPlum, smoothstep(0.15, 0.65, vElevation));
    surfaceColor = mix(surfaceColor, amethyst * 0.72, smoothstep(0.45, 0.95, vElevation) * 0.55);

    // Add Fresnel smoked-amethyst rim
    surfaceColor += amethyst * fresnel * 0.92;
    surfaceColor += iris * pow(fresnel, 2.0) * 0.35;

    // Add subtle coordinate grid + topographic contours
    surfaceColor += amethyst * gridLine * 0.16;
    surfaceColor = mix(surfaceColor, iris, minorLine * 0.65);
    surfaceColor = mix(surfaceColor, violetGlow, majorLine * 0.92);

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
    if (alpha <= 0.003) discard;

    gl_FragColor = vec4(surfaceColor, clamp(alpha, 0.0, 0.96));
  }
`,Dc=`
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

    // Radial swirl inward toward Chronometer core (p in [0.44, 0.50])
    float angle = uCompress * (1.2 + aSeed * 0.8);
    float cs = cos(angle);
    float sn = sin(angle);
    vec2 swirledXZ = vec2(pos.x * cs - pos.z * sn, pos.x * sn + pos.z * cs);
    pos.x = mix(pos.x, swirledXZ.x * 0.18, uCompress);
    pos.z = mix(pos.z, swirledXZ.y * 0.18, uCompress);
    pos.y *= mix(1.0, 0.22, uCompress);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    gl_PointSize = clamp(aScale * (28.0 / max(-mvPosition.z, 1.0)), 1.0, 4.2);

    float twinkle = 0.65 + 0.35 * sin(uTime * 1.4 + phase * 2.1);
    vAlpha = twinkle;
  }
`,Lc=`
  uniform sampler2D uParticleMap;
  uniform float uOpacity;

  varying float vColorMix;
  varying float vAlpha;

  void main() {
    if (uOpacity <= 0.003) discard;

    vec4 tex = texture2D(uParticleMap, gl_PointCoord);
    float alpha = tex.a * vAlpha * uOpacity * 0.18;
    if (alpha <= 0.002) discard;

    vec3 pearl = vec3(0.9255, 0.9176, 0.9569);      // #ECEAF4
    vec3 iris = vec3(0.6078, 0.5294, 0.9608);       // #9B87F5
    vec3 violetGlow = vec3(0.7686, 0.7098, 0.9922); // #C4B5FD

    vec3 color = mix(iris, violetGlow, smoothstep(0.0, 0.55, vColorMix));
    color = mix(color, pearl, smoothstep(0.55, 1.0, vColorMix));

    gl_FragColor = vec4(color * tex.rgb, alpha);
  }
`;function Fc(e){const t=new it;t.name="OctVolumeAssembly",t.visible=!1;const o=new it;t.add(o);const s=new Xo(us,Ns),n=new Float32Array(Co),i=new Float32Array(Co),a=new Float32Array(Co);for(let D=0;D<Co;D++)i[D]=D/(Co-1),a[D]=ci.has(D)?1:0;const r=new Jn(n,1);r.setUsage(Un),s.setAttribute("aSliceAlpha",r),s.setAttribute("aSliceIndex",new Jn(i,1)),s.setAttribute("aIsSparse",new Jn(a,1));const u=new Dt({uniforms:{uOctMap:{value:e.octSlice},uTime:{value:0}},vertexShader:Ic,fragmentShader:Ac,transparent:!0,blending:Gi,depthWrite:!1,side:Zs}),f=new so(s,u,Co);f.frustumCulled=!1,f.renderOrder=2,o.add(f);const c=ci.size,p=new Jt(us+.02,.014,.018),d=new Oe({color:2367549,metalness:.88,roughness:.26,normalMap:e.brushedNormal,roughnessMap:e.brushedRoughness,emissive:new O(7231183),emissiveIntensity:.14,transparent:!0,depthWrite:!1,opacity:0}),l=new so(p,d,c*2);l.frustumCulled=!1,l.renderOrder=1,o.add(l);const h=new Xo(us,Fn,96,64);h.rotateX(-Math.PI/2);const g=h.attributes.position,m=g.count,y=new Float32Array(m);let v=1/0,w=-1/0;for(let D=0;D<m;D++){const re=g.getX(D),R=g.getZ(D),pe=kc(re,R);g.setY(D,pe),y[D]=pe,pe<v&&(v=pe),pe>w&&(w=pe)}const M=Math.max(w-v,1e-4),C=new Float32Array(m);for(let D=0;D<m;D++)C[D]=Zn((y[D]-v)/M);h.setAttribute("aElevation",new Yt(C,1)),h.computeVertexNormals();const x=new Dt({uniforms:{uTime:{value:0},uReveal:{value:0},uOpacity:{value:0},uCompress:{value:0}},vertexShader:_c,fragmentShader:Rc,transparent:!0,blending:Gi,depthWrite:!0,side:Zs}),E=new Y(h,x);E.renderOrder=3,o.add(E);const A=Ec(),I=new Oe({color:2499396,metalness:.9,roughness:.24,normalMap:e.brushedNormal,roughnessMap:e.brushedRoughness,emissive:new O(7231183),emissiveIntensity:.08,transparent:!0,opacity:0}),P=new so(A,I,8);P.frustumCulled=!1;const B=xc(),k=new Aa({color:7231183,transparent:!0,opacity:0,depthWrite:!1}),V=new _a(B,k);o.add(P,V);const be=[{sx:-1,sy:1,sz:-1,rotZ:0},{sx:-1,sy:1,sz:1,rotZ:0},{sx:1,sy:1,sz:-1,rotZ:-Math.PI/2},{sx:1,sy:1,sz:1,rotZ:-Math.PI/2},{sx:1,sy:-1,sz:-1,rotZ:Math.PI},{sx:1,sy:-1,sz:1,rotZ:Math.PI},{sx:-1,sy:-1,sz:-1,rotZ:Math.PI/2},{sx:-1,sy:-1,sz:1,rotZ:Math.PI/2}],K=new Cs,ue=new Float32Array(_s*3),Z=new Float32Array(_s),te=new Float32Array(_s),ge=new Float32Array(_s);for(let D=0;D<_s;D++){const re=is(D*3+1)-.5,R=is(D*3+2)-.5,pe=is(D*3+3)-.5;ue[D*3]=re*(us*.9),ue[D*3+1]=R*(Ns*.82),ue[D*3+2]=pe*(Fn*.88),Z[D]=is(D*7+11),te[D]=.65+is(D*11+17)*1.45,ge[D]=is(D*13+23)}K.setAttribute("position",new Yt(ue,3)),K.setAttribute("aSeed",new Yt(Z,1)),K.setAttribute("aScale",new Yt(te,1)),K.setAttribute("aColorMix",new Yt(ge,1));const b=new Dt({uniforms:{uParticleMap:{value:e.particle},uTime:{value:0},uOpacity:{value:0},uDisperse:{value:0},uCompress:{value:0}},vertexShader:Dc,fragmentShader:Lc,transparent:!0,blending:Eo,depthWrite:!1}),Te=new Ci(K,b);Te.renderOrder=4,o.add(Te);const W=new qo;function we(D,re,R,pe){const Ge=D>=.292&&D<=.468;if(t.visible=Ge,!Ge)return;pe?(t.position.set(0,.68,0),t.scale.setScalar(.5)):(t.position.set(.28,.32,0),t.scale.setScalar(.86));const G=Tn(.292,.335,D),Se=1-G,ve=Tn(.425,.468,D),N=1-Tn(.43,.466,D),xe=G*N,Re=Sn(.292,.46,D),Ne=.35+.045*Math.sin(Re*Math.PI),S=-.46+Re*.74+Math.sin(re*.22)*.028;o.rotation.set(Ne+R.smoothY*-.1,S+R.smoothX*.16,R.smoothX*-.024);const Le=1-.84*ve,Me=1-.66*ve,le=G*N,j=Ns*.5+.008;let Ue=0;for(let fe=0;fe<Co;fe++){const ne=ci.has(fe),Xe=fe/(Co-1);let at,ye=0;if(ne)at=le,ye=Se*(.22*Math.sin(fe*1.9));else{const q=Xe*.036,ee=Sn(.33+q,.374+q,D);at=ee*N,ye=(1-ya(ee))*-.42}n[fe]=at;const Ye=-ga*.5+Xe*ga,rt=ne?Se*(Xe-.5)*.75:0,lt=(Ye+rt)*Le;if(W.position.set(0,ye*Me,lt),W.rotation.set(0,0,0),W.scale.set(Me,Me,1),W.updateMatrix(),f.setMatrixAt(fe,W.matrix),ne){const q=ya(at)*Me,ee=q>.002?q:1e-4;W.position.set(0,(ye+j)*Me,lt),W.scale.set(ee,Me,1),W.updateMatrix(),l.setMatrixAt(Ue,W.matrix),W.position.set(0,(ye-j)*Me,lt),W.scale.set(ee,Me,1),W.updateMatrix(),l.setMatrixAt(c+Ue,W.matrix),Ue++}}r.needsUpdate=!0,f.instanceMatrix.needsUpdate=!0,l.instanceMatrix.needsUpdate=!0,d.opacity=xe*.45,u.uniforms.uTime.value=re,x.uniforms.uTime.value=re,x.uniforms.uReveal.value=Sn(.33,.43,D),x.uniforms.uOpacity.value=Sn(.322,.348,D)*N,x.uniforms.uCompress.value=ve;const $e=Tn(.292,.34,D)*N,ce=1+Se*.08-ve*.58,he=us*.5+bs,je=Ns*.5+bs,se=Fn*.5+bs;for(let fe=0;fe<be.length;fe++){const ne=be[fe];W.position.set(ne.sx*he*ce,ne.sy*je*ce,ne.sz*se*ce),W.rotation.set(0,0,ne.rotZ),W.scale.set(1,1,1),W.updateMatrix(),P.setMatrixAt(fe,W.matrix)}P.instanceMatrix.needsUpdate=!0,I.opacity=$e*.9,V.scale.setScalar(ce),k.opacity=$e*.34,b.uniforms.uTime.value=re,b.uniforms.uOpacity.value=G*N,b.uniforms.uDisperse.value=Se,b.uniforms.uCompress.value=ve}function Ee(){s.dispose(),u.dispose(),p.dispose(),d.dispose(),h.dispose(),x.dispose(),A.dispose(),I.dispose(),B.dispose(),k.dispose(),K.dispose(),b.dispose()}return{group:t,update:we,dispose:Ee}}const Bc=.612,ba=.618,di=.654,wa=.715,Oc=.752,Gc=.608,Nc=.758,ws=64,Ma=16;function mr(e){return e<0?0:e>1?1:e}function Po(e,t,o){const s=mr((o-e)/(t-e));return s*s*(3-2*s)}function Tt(e,t,o){return e+(t-e)*o}function eo(e,t=.36){const o=new mo,s=e*(1-t),n=e;return o.moveTo(-s,-n),o.lineTo(s,-n),o.lineTo(n,-s),o.lineTo(n,s),o.lineTo(s,n),o.lineTo(-s,n),o.lineTo(-n,s),o.lineTo(-n,-s),o.closePath(),o}function io(e,t,o,s,n){const i=new Br,a=Math.min(n,o*.45,s*.45);return i.moveTo(e-o+a,t-s),i.lineTo(e+o-a,t-s),i.lineTo(e+o,t-s+a),i.lineTo(e+o,t+s-a),i.lineTo(e+o-a,t+s),i.lineTo(e-o+a,t+s),i.lineTo(e-o,t+s-a),i.lineTo(e-o,t-s+a),i.closePath(),i}function jn(e,t){return Wo(e,t,1.26,.34)?.302:Wo(e,t,2.26,.38)?.21:.095}function Wo(e,t,o,s=.36){const n=Math.abs(e),i=Math.abs(t);if(n>o||i>o)return!1;const a=o*(2-s);return n+i<=a}function Uc(e,t){const o=[],s=[0,Math.PI*.25,Math.PI*.5,Math.PI*.75,Math.PI,Math.PI*1.25,Math.PI*1.5,Math.PI*1.75];for(let f=0;f<s.length;f++){const c=s[f],p=[1.38,1.85,2.38,2.82];for(let d=0;d<p.length;d++){const l=p[d],h=((f*7+d*13)%5-2)*.04;o.push({x:Math.cos(c+h)*l,z:Math.sin(c+h)*l})}}const n=[[1,1],[-1,1],[-1,-1],[1,-1]];for(const[f,c]of n)o.push({x:f*1.48,z:c*1.12}),o.push({x:f*1.12,z:c*1.48}),o.push({x:f*1.92,z:c*1.62}),o.push({x:f*1.62,z:c*1.92}),o.push({x:f*2.25,z:c*.68}),o.push({x:f*.68,z:c*2.25});function i(f,c,p,d,l){const h={cx:f,cz:c,half:p,depth:d,points:l,children:null},g=Math.hypot(f,c);if(d<t&&(l.length>1||d<2&&g<2.6)&&Wo(f,c,e*1.08,.34)){const y=p*.5,v=[[-y,-y],[y,-y],[-y,y],[y,y]];h.children=v.map(([w,M])=>{const C=f+w,x=c+M,E=l.filter(A=>A.x>=C-y&&A.x<C+y&&A.z>=x-y&&A.z<x+y);return i(C,x,y,d+1,E)})}return h}const a=i(0,0,e,0,o),r=[];function u(f){if(!f.children){r.push(f);return}for(const c of f.children)u(c)}return u(a),{root:a,leaves:r}}function $c(e){const t=[];function o(i,a,r,u){if(!Wo(i,a,3.05,.36)||!Wo(r,u,3.05,.36))return;const f=(i+r)*.5,c=(a+u)*.5;if(Math.abs(f)<.88&&Math.abs(c)<.88)return;const p=jn(i,a)+.016,d=jn(r,u)+.016;t.push(i,p,a,r,d,u)}function s(i){if(i.children){const a=i.half;o(i.cx-a,i.cz,i.cx+a,i.cz),o(i.cx,i.cz-a,i.cx,i.cz+a);for(const r of i.children)s(r)}else if(Wo(i.cx,i.cz,2.95,.36)){const a=i.half;o(i.cx-a,i.cz-a,i.cx+a,i.cz-a),o(i.cx+a,i.cz-a,i.cx+a,i.cz+a)}}s(e);const n=new Cs;return n.setAttribute("position",new On(t,3)),n}function zc(e){const t=[],o=new Set,s=(n,i,a)=>{if(Math.abs(n)<1.08&&Math.abs(i)<1.08||!Wo(n,i,2.86,.36))return;const r=`${Math.round(n*10)}_${Math.round(i*10)}`;if(o.has(r))return;o.add(r);const f=Math.hypot(n,i)<2.05&&a>.5,p=(Math.atan2(i,n)+Math.PI)/(Math.PI*2),d=Math.round(p*8)*(Math.PI*.25);t.push({x:n,z:i,baseY:jn(n,i)-.001,scale:f?1.08:.94,rotationY:d,phase:p,isComputePillar:f})};for(const n of e)n.points.length>0&&s(n.cx,n.cz,1);for(const n of e)s(n.cx,n.cz,.6);for(let n=0;n<3&&t.length<ws;n++){const i=1.45+n*.58,a=24;for(let r=0;r<a&&t.length<ws;r++){const u=r/a*Math.PI*2+n*.13;s(Math.cos(u)*i,Math.sin(u)*i,n===0?.8:.4)}}return t.sort((n,i)=>{const a=Math.hypot(n.x,n.z),r=Math.hypot(i.x,i.z);return Math.abs(a-r)>.02?a-r:Math.atan2(n.z,n.x)-Math.atan2(i.z,i.x)}),t.slice(0,ws)}function Hc(){const e=[],o=[-.26,-.1,.1,.26],s=[0,Math.PI*.5,Math.PI,Math.PI*1.5];for(let n=0;n<4;n++){const i=s[n],a=Math.cos(i),r=Math.sin(i),u=(f,c,p)=>{const d=Math.hypot(f,p);let l=f,h=p;if(d>2.72){const g=2.72/d;l*=g,h*=g}return new tt(l*a-h*r,c,l*r+h*a)};for(let f=0;f<o.length;f++){const c=o[f],p=c>=0?1:-1,d=Math.abs(c)>.18,l=d?.88:.62,h=d?2.42:2.44,g=[u(c*.85,.315,.72),u(c*.92,.315,1.06),u(c+p*.12,.232,1.32),u(c+p*l*.58,.222,1.62),u(c+p*l*(d?1:.92),.222,1.96),u(c+p*l*1.04,.12,2.24),u(c+p*l*1.08,.112,h)];e.push(new Ia(g,!1,"centripetal",.2))}}return e}const Xc=`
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
`,Yc=`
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
    float fresnel = pow(1.0 - abs(dot(normalize(vNormalView), viewDir)), 2.2);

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
    color = mix(color, peakTint, clamp(pow(packet1, 2.2) * 0.55 * uPulseBoost, 0.0, 0.65));

    float alpha = (0.72 + pulse * 0.28 + fresnel * 0.18) * endFade * uOpacity;
    gl_FragColor = vec4(color, clamp(alpha, 0.0, 1.0));
  }
`;function Vc(e){const t=new it;t.name="SiliconCircuitAssembly",t.visible=!1;const o=[],s=[],n=X=>(o.push(X),X),i=X=>(s.push(X),X),a=new it,r=new it,u=new it,f=new it,c=new it,p=new it;t.add(a,r,u,f,c,p);const d=eo(3.15,.36);d.holes.push(io(0,2.48,.62,.16,.06),io(0,-2.48,.62,.16,.06),io(2.48,0,.16,.62,.06),io(-2.48,0,.16,.62,.06));const l=n(new kt(d,{depth:.12,bevelEnabled:!0,bevelThickness:.035,bevelSize:.035,bevelSegments:3,curveSegments:1}));l.rotateX(-Math.PI/2);const h=i(new Oe({color:1381670,metalness:.88,roughness:.38,bumpMap:e.circuitBump,bumpScale:.012,emissive:new O(1315112),emissiveIntensity:.25})),g=new Y(l,h);g.position.y=-.06,a.add(g);const m=eo(3.26,.36),y=n(new kt(m,{depth:.06,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:2}));y.rotateX(-Math.PI/2);const v=i(new Oe({color:460557,metalness:.9,roughness:.36,normalMap:e.brushedNormal,normalScale:new L(.35,.35)})),w=new Y(y,v);w.position.y=-.16,a.add(w);const M=eo(2.24,.38);M.holes.push(io(1.22,1.22,.22,.22,.06),io(-1.22,1.22,.22,.22,.06),io(-1.22,-1.22,.22,.22,.06),io(1.22,-1.22,.22,.22,.06));const C=n(new kt(M,{depth:.09,bevelEnabled:!0,bevelThickness:.025,bevelSize:.025,bevelSegments:3}));C.rotateX(-Math.PI/2);const x=new Y(C,h);x.position.y=.095,r.add(x);const E=eo(2.18,.38),A=eo(2.11,.38);E.holes.push(A);const I=n(new kt(E,{depth:.02,bevelEnabled:!1}));I.rotateX(-Math.PI/2);const P=i(new Oe({color:7231183,metalness:.72,roughness:.42,emissive:new O(7231183),emissiveIntensity:.38,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),B=new Y(I,P);B.position.y=.205,r.add(B);const k=eo(1.24,.34),V=n(new kt(k,{depth:.11,bevelEnabled:!0,bevelThickness:.022,bevelSize:.022,bevelSegments:3}));V.rotateX(-Math.PI/2);const be=i(new Oe({color:1118758,metalness:.88,roughness:.42,normalMap:e.brushedNormal,normalScale:new L(.22,.22),bumpMap:e.circuitBump,bumpScale:.01,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})),K=new Y(V,be);K.position.y=.17,u.add(K);const ue=io(0,0,.27,.27,.06),Z=new mo(ue.getPoints()),te=n(new kt(Z,{depth:.085,bevelEnabled:!0,bevelThickness:.014,bevelSize:.014,bevelSegments:2}));te.rotateX(-Math.PI/2);const ge=new mo(io(0,0,.235,.235,.05).getPoints());ge.holes.push(io(0,0,.175,.175,.036));const b=n(new kt(ge,{depth:.012,bevelEnabled:!0,bevelThickness:.005,bevelSize:.005,bevelSegments:2}));b.rotateX(-Math.PI/2);const Te=i(new Oe({color:1907764,metalness:.78,roughness:.22,envMapIntensity:1.65,bumpMap:e.circuitBump,bumpScale:.014,emissive:new O(5390504),emissiveIntensity:.16})),W=i(new Oe({color:10920642,metalness:.92,roughness:.22,normalMap:e.brushedNormal,normalScale:new L(.3,.3),emissive:new O(7231183),emissiveIntensity:.14})),we=[[-.36,-.36],[.36,-.36],[-.36,.36],[.36,.36]];for(const[X,Je]of we){const U=new Y(te,Te);U.position.set(X,.295,Je);const $=new Y(b,W);$.position.set(X,.396,Je),u.add(U,$)}const Ee=eo(.24,.35),D=n(new kt(Ee,{depth:.1,bevelEnabled:!0,bevelThickness:.014,bevelSize:.014,bevelSegments:2}));D.rotateX(-Math.PI/2);const re=eo(.205,.35);re.holes.push(eo(.135,.35));const R=n(new kt(re,{depth:.012,bevelEnabled:!0,bevelThickness:.005,bevelSize:.005,bevelSegments:2}));R.rotateX(-Math.PI/2);const pe=i(new Oe({color:2368066,metalness:.82,roughness:.24,bumpMap:e.circuitBump,bumpScale:.016,emissive:new O(8219360),emissiveIntensity:.28})),Ge=new Y(D,pe);Ge.position.y=.295;const G=new Y(R,W);G.position.y=.411,u.add(Ge,G);const Se=eo(.935,.35),ve=n(new kt(Se,{depth:.065,bevelEnabled:!0,bevelThickness:.018,bevelSize:.018,bevelSegments:3}));ve.rotateX(-Math.PI/2);const N=i(new To({color:1840952,metalness:.08,roughness:.09,transmission:.64,thickness:.45,ior:1.52,reflectivity:.92,clearcoat:1,clearcoatRoughness:.06,attenuationColor:new O(7231183),attenuationDistance:1.35,transparent:!0,opacity:.86,depthWrite:!1})),xe=new Y(ve,N);xe.position.y=.455,f.add(xe);const Re=eo(1.03,.35);Re.holes.push(eo(.965,.35));const Ne=n(new kt(Re,{depth:.055,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:2}));Ne.rotateX(-Math.PI/2);const S=i(new Oe({color:3880284,metalness:.86,roughness:.42,emissive:new O(7231183),emissiveIntensity:.16,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),Le=new Y(Ne,S);Le.position.y=.45,f.add(Le);const{root:Me,leaves:le}=Uc(3.05,4),j=n($c(Me)),Ue=i(new Aa({color:7231183,transparent:!0,opacity:.25,depthWrite:!1})),$e=new _a(j,Ue);c.add($e);const ce=zc(le),he=n(new Jt(.072,.026,.044));he.translate(0,.013,0);const je=n(new Jt(.082,.022,.036));je.translate(0,.011,0);const se=i(new Oe({color:16777215,metalness:.26,roughness:.42,emissive:new O(2629962),emissiveIntensity:.16})),fe=i(new Oe({color:11841737,metalness:.92,roughness:.24,normalMap:e.brushedNormal,roughnessMap:e.brushedRoughness,emissive:new O(7231183),emissiveIntensity:.1})),ne=new so(he,se,ws);ne.instanceMatrix.setUsage(Un);const Xe=new so(je,fe,ws);Xe.instanceMatrix.setUsage(Un);const at=new O(1776170),ye=new O(2630973),Ye=new O(3551064),rt=new O;for(let X=0;X<ce.length;X++)ce[X].isComputePillar?rt.copy(ye).lerp(Ye,X%5*.2):rt.copy(at).lerp(ye,X%4*.22),ne.setColorAt(X,rt);ne.instanceColor&&(ne.instanceColor.needsUpdate=!0),r.add(ne,Xe);const lt=Hc(),q=i(new Dt({vertexShader:Xc,fragmentShader:Yc,uniforms:{uProgress:{value:ba},uTime:{value:0},uOpacity:{value:0},uPulseBoost:{value:1}},transparent:!0,depthWrite:!0})),ee=Math.min(Ma,lt.length),ze=n(new lo(.036,.036,.012,12));ze.translate(0,.006,0);const J=i(new Oe({color:12104910,metalness:.92,roughness:.22,envMapIntensity:1.45,normalMap:e.brushedNormal,normalScale:new L(.25,.25),emissive:new O(7231183),emissiveIntensity:.14})),st=new so(ze,J,ee),We=new qo;for(let X=0;X<ee;X++){const U=X%4===1||X%4===2?.022:.015,$=lt[X],de=n(new hi($,56,U,8,!1)),_=de.getAttribute("position").count,Q=X/Ma*1.7+X%2*.35,z=X%2===0?1:-1,oe=new Float32Array(_).fill(Q),Ve=new Float32Array(_).fill(z);de.setAttribute("aPhase",new Yt(oe,1)),de.setAttribute("aDirection",new Yt(Ve,1));const ae=new Y(de,q);p.add(ae);const Pe=$.getPoint(1);We.position.set(Pe.x,jn(Pe.x,Pe.z)-.001,Pe.z),We.rotation.set(0,0,0),We.scale.set(1,1,1),We.updateMatrix(),st.setMatrixAt(X,We.matrix)}st.instanceMatrix.needsUpdate=!0,a.add(st);const ie=new qo,qe=[{mat:h,baseEmissive:.25},{mat:v,baseEmissive:0},{mat:P,baseEmissive:.38},{mat:be,baseEmissive:0},{mat:Te,baseEmissive:.16},{mat:W,baseEmissive:.14},{mat:pe,baseEmissive:.28},{mat:S,baseEmissive:.16},{mat:se,baseEmissive:.16},{mat:fe,baseEmissive:.1},{mat:J,baseEmissive:.14}];function ft(X,Je,U,$){const de=X>=Gc&&X<=Nc;if(t.visible=de,!de)return;const _=Po(Bc,ba+.012,X),Q=Po(.61,.655,X),z=Po(.61,di,X),oe=mr((X-di)/(wa-di)),Ve=Po(wa,Oc,X),ae=_*(1-Ve),Pe=$?.52:.78,ct=Tt(.84,1,z),Qe=Tt(1,.9,Ve);t.scale.setScalar(Pe*ct*Qe);const He=$?0:.86,Be=$?.56:.42,mt=Tt(-.92,0,z),Ke=Math.sin(Je*.55)*.035*z*(1-Ve),Ft=Tt(0,-1.55,Ve);t.position.set(He,Be+mt+Ke+Ft,0);const jt=U.active?U.smoothX:U.smoothX*.45,vt=U.active?U.smoothY:U.smoothY*.45,yt=Tt(.06,.4,z),Mt=Tt(yt,.14,Ve);t.rotation.x=Mt+vt*.09;const go=Tt(-.34,.44,oe)+Math.sin(Je*.22)*.04;t.rotation.y=go+jt*.14,t.rotation.z=Tt(.04,0,z)-jt*.03;const Ko=Po(.61,.642,X),ut=Po(.61,.648,X),dt=Q,Bt=Q;a.scale.y=Tt(.18,1,Ko),r.scale.y=Tt(.15,1,ut),r.position.y=Tt(-.06,0,ut),u.scale.y=Tt(.22,1,dt),u.position.y=Tt(-.12,0,dt),f.position.y=Tt(.24,0,Bt)+Math.sin(Je*.9)*.008*Bt,f.scale.setScalar(Tt(.88,1,Bt)),c.scale.setScalar(Tt(.85,1,ut)),p.scale.y=Tt(.25,1,Q);for(let St=0;St<ce.length;St++){const xt=ce[St],Lo=St/ws*.35,es=Po(Lo,1,Q),Kt=xt.scale,yr=Kt*Math.max(.05,es);ie.position.set(xt.x,xt.baseY,xt.z),ie.rotation.set(0,xt.rotationY,0),ie.scale.set(Kt,yr,Kt),ie.updateMatrix(),ne.setMatrixAt(St,ie.matrix),Xe.setMatrixAt(St,ie.matrix)}ne.instanceMatrix.needsUpdate=!0,Xe.instanceMatrix.needsUpdate=!0;const ks=Tt(.65,1.12,Po(.62,.665,X))*(1-Ve*.85);q.uniforms.uProgress.value=X,q.uniforms.uTime.value=Je,q.uniforms.uOpacity.value=ae*Q,q.uniforms.uPulseBoost.value=ks,Ue.opacity=.25*ae*ut,N.opacity=.86*ae*Bt,N.transmission=.64*ae;const Es=ae<.995;for(const St of qe)St.mat.transparent=Es,St.mat.opacity=ae,St.mat.depthWrite=!Es||ae>.45,St.mat.emissiveIntensity=St.baseEmissive*ae*(.85+.15*Math.sin(Je*1.4))}function Fe(){for(const X of o)X.dispose();for(const X of s)X.dispose();o.length=0,s.length=0}return{group:t,update:ft,dispose:Fe}}const ps=[{progress:0,color:new O("#07070D"),fogDensity:.05},{progress:.35,color:new O("#0E0F1F"),fogDensity:.056},{progress:.65,color:new O("#141026"),fogDensity:.062},{progress:.85,color:new O("#0B0B19"),fogDensity:.046},{progress:1,color:new O("#080810"),fogDensity:.022}],Rs=new O;function Go(e,t,o,s){const n=new Xo(e,t),i=new Nn({color:new O(o).multiplyScalar(s),side:Zs,toneMapped:!1});return new Y(n,i)}function jc(e){const t=new Ra;t.background=new O("#07070D");const o=[],s=[],n=new Jt(24,16,24),i=new Nn({color:460557,side:Nr}),a=new Y(n,i);t.add(a),o.push(n),s.push(i);const r=new Jt(.45,14,18),u=new Nn({color:723735});o.push(r),s.push(u);const f=new Y(r,u);f.position.set(-11.2,0,0),t.add(f);const c=new Y(r,u);c.position.set(11.2,0,0),t.add(c);const p=Go(14,3.2,"#ECEAF4",3.2);p.position.set(0,7.2,-1),p.rotation.x=Math.PI/2,t.add(p),o.push(p.geometry),s.push(p.material);const d=Go(3.2,10.5,"#6E56CF",2.8);d.position.set(-9.2,1,-1.6),d.rotation.y=Math.PI/2.2,t.add(d),o.push(d.geometry),s.push(d.material);const l=Go(2.8,11,"#C4B5FD",3.6);l.position.set(9.2,1.6,-2.4),l.rotation.y=-Math.PI/2.3,t.add(l),o.push(l.geometry),s.push(l.material);const h=Go(10.5,11.5,"#3f3a70",2.7);h.position.set(-7.2,.8,8.6),h.lookAt(0,.4,0),t.add(h),o.push(h.geometry),s.push(h.material);const g=Go(10.5,11.5,"#4b457d",2.8);g.position.set(7.2,1,8.6),g.lookAt(0,.4,0),t.add(g),o.push(g.geometry),s.push(g.material);const m=Go(5,6.5,"#9d9ab5",1.5);m.position.set(4.5,2.2,8.5),m.lookAt(0,0,0),t.add(m),o.push(m.geometry),s.push(m.material);const y=Go(16,16,"#18142C",1.1);y.position.set(0,-6.8,0),y.rotation.x=-Math.PI/2,t.add(y),o.push(y.geometry),s.push(y.material);const v=new Ur(e),w=v.fromScene(t,.035);for(const M of o)M.dispose();for(const M of s)M.dispose();return v.dispose(),{pmremTarget:w,envMap:w.texture}}function Wc(e,t){const o=Math.max(0,Math.min(1,e));for(let n=0;n<ps.length-1;n++){const i=ps[n],a=ps[n+1];if(o<=a.progress){const r=a.progress-i.progress||1,u=Math.max(0,Math.min(1,(o-i.progress)/r)),f=u*u*(3-2*u);return t.copy(i.color).lerp(a.color,f),i.fogDensity+(a.fogDensity-i.fogDensity)*f}}const s=ps[ps.length-1];return t.copy(s.color),s.fogDensity}function qc(e,t){const{pmremTarget:o,envMap:s}=jc(e);t.environment=s,t.environmentIntensity=1.15;const n=new O("#07070D"),i=new Kn(460557,ps[0].fogDensity);t.background=n,t.fog=i;const a=new sn(14208767,2.4);a.position.set(5,6,-4),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),a.shadow.camera.near=1,a.shadow.camera.far=26,a.shadow.camera.left=-7,a.shadow.camera.right=7,a.shadow.camera.top=7,a.shadow.camera.bottom=-7,a.shadow.bias=-5e-4,a.shadow.normalBias=.02,a.shadow.radius=3,t.add(a);const r=new sn(7231183,2.25);r.position.set(-6,2.5,-3.5),t.add(r);const u=new sn(12104916,1.35);u.position.set(-2.2,2.4,6.5),t.add(u);const f=new sn(7231183,1.25);f.position.set(1.5,-4.2,4.2),t.add(f);const c=new Or(2301250,460557,.55);t.add(c);const p=new Gr(12891645,1.5,14,1.8);return p.position.set(1.6,1.1,4.4),t.add(p),{envMap:s,keyRim:a,counterRim:r,fillLight:u,lowerRim:f,cursorLight:p,ambient:c,updatePointer:(g,m)=>{const y=Number.isFinite(g)?g:0,v=Number.isFinite(m)?m:0;p.position.set(y*3.5+1.6,v*2.2+1.1,4.4)},updateAtmosphere:(g,m)=>{const y=Wc(m,Rs);g.background instanceof O?g.background.copy(Rs):g.background=Rs.clone(),g.fog instanceof Kn?(g.fog.color.copy(Rs),g.fog.density=y):g.fog=new Kn(Rs.getHex(),y)},dispose:()=>{var m;t.environment===s&&(t.environment=null),(m=a.shadow.map)==null||m.dispose();const g=[a,r,u,f,p,c];for(const y of g)t.remove(y),y.dispose();o.dispose(),s.dispose()}}}const It=640,Wt=960,F={backdropTop:"#0B0B17",backdropMid:"#131126",backdropBottom:"#090A14",coolMistPearl:"#ECEAF4",silverLavender:"#9D9AB5",smokedAmethyst:"#6E56CF",electricIris:"#9B87F5",softVioletGlow:"#C4B5FD",frameStroke:"rgba(196, 181, 253, 0.28)",hairlineSoft:"rgba(196, 181, 253, 0.16)",gridLine:"rgba(157, 154, 181, 0.13)"},Qc='"Playfair Display", "Cormorant Garamond", Georgia, "Times New Roman", serif',ot='"JetBrains Mono", "SF Mono", "Fira Code", ui-monospace, Menlo, monospace',Zc='"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif',T={x:48,y:216,w:544,h:522};function Jc(e,t){const o=e.createLinearGradient(0,0,0,Wt);o.addColorStop(0,F.backdropTop),o.addColorStop(.48,F.backdropMid),o.addColorStop(1,F.backdropBottom),e.fillStyle=o,e.fillRect(0,0,It,Wt);const s=e.createRadialGradient(It*.5,Wt*.46,24,It*.5,Wt*.46,360);s.addColorStop(0,"rgba(110, 86, 207, 0.15)"),s.addColorStop(.55,"rgba(24, 20, 44, 0.08)"),s.addColorStop(1,"rgba(7, 7, 13, 0)"),e.fillStyle=s,e.fillRect(0,0,It,Wt);const n=e.createRadialGradient(It*.5,Wt*.5,It*.28,It*.5,Wt*.5,Wt*.64);n.addColorStop(0,"rgba(7, 7, 13, 0)"),n.addColorStop(1,"rgba(7, 7, 13, 0.52)"),e.fillStyle=n,e.fillRect(0,0,It,Wt);const i=24,a=It-i*2,r=Wt-i*2;e.strokeStyle=F.frameStroke,e.lineWidth=1,e.strokeRect(i+.5,i+.5,a-1,r-1);const u=12,f=[[i,i,1,1],[It-i,i,-1,1],[i,Wt-i,1,-1],[It-i,Wt-i,-1,-1]];e.strokeStyle="rgba(196, 181, 253, 0.68)",e.lineWidth=1.25;for(const[l,h,g,m]of f)e.beginPath(),e.moveTo(l,h+m*u),e.lineTo(l,h),e.lineTo(l+g*u,h),e.stroke(),e.beginPath(),e.moveTo(l-g*6,h),e.lineTo(l-g*2,h),e.moveTo(l,h-m*6),e.lineTo(l,h-m*2),e.stroke();e.save(),e.font=`600 18px ${ot}`,e.fillStyle=F.softVioletGlow,e.textBaseline="middle",e.textAlign="left",e.fillText(t.index,48,68),e.strokeStyle="rgba(155, 135, 245, 0.45)",e.lineWidth=1,e.beginPath(),e.moveTo(84,68),e.lineTo(132,68),e.stroke(),e.font=`500 11px ${ot}`,e.fillStyle=F.silverLavender,e.textAlign="right",e.fillText(`PLATE // ${t.index}`,It-48,68),e.font=`700 36px ${Qc}`,e.fillStyle=F.coolMistPearl,e.textAlign="left",e.textBaseline="alphabetic",e.fillText(t.title,48,128),e.font=`500 13px ${ot}`,e.fillStyle=F.silverLavender,e.fillText(t.subtitle,49,162),e.strokeStyle=F.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(48,192.5),e.lineTo(It-48,192.5),e.stroke(),e.strokeStyle=F.electricIris,e.lineWidth=2,e.beginPath(),e.moveTo(48,192.5),e.lineTo(96,192.5),e.stroke(),e.fillStyle="rgba(7, 7, 13, 0.48)",e.fillRect(T.x,T.y,T.w,T.h),e.strokeStyle="rgba(157, 154, 181, 0.16)",e.lineWidth=1,e.strokeRect(T.x+.5,T.y+.5,T.w-1,T.h-1);const c=7;e.strokeStyle="rgba(196, 181, 253, 0.35)";const p=[[T.x,T.y,1,1],[T.x+T.w,T.y,-1,1],[T.x,T.y+T.h,1,-1],[T.x+T.w,T.y+T.h,-1,-1]];for(const[l,h,g,m]of p)e.beginPath(),e.moveTo(l,h+m*c),e.lineTo(l,h),e.lineTo(l+g*c,h),e.stroke();e.strokeStyle=F.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(48,762.5),e.lineTo(It-48,762.5),e.stroke(),e.font=`500 11px ${ot}`,e.fillStyle="rgba(157, 154, 181, 0.72)",e.textAlign="left",e.fillText("SYSTEM SPECIFICATION",48,796),e.fillText("ARCHITECTURE",332,796),e.font=`500 13px ${ot}`,e.fillStyle=F.coolMistPearl,e.fillText(t.metaLeft,48,822),e.fillText(t.metaRight,332,822);const d=890;e.strokeStyle="rgba(157, 154, 181, 0.24)",e.lineWidth=1,e.beginPath(),e.moveTo(48,d),e.lineTo(220,d),e.stroke();for(let l=0;l<=8;l++){const h=48+l*21.5,g=l%4===0?6:3;e.beginPath(),e.moveTo(h,d-g),e.lineTo(h,d+1),e.stroke()}e.font=`500 10px ${ot}`,e.fillStyle="rgba(157, 154, 181, 0.65)",e.textAlign="right",e.fillText(t.id.toUpperCase(),It-48,d+3),e.restore()}function Kc(e,t,o,s,n,i){const a=Math.min(i,s/2,n/2);e.beginPath(),e.moveTo(t+a,o),e.lineTo(t+s-a,o),e.quadraticCurveTo(t+s,o,t+s,o+a),e.lineTo(t+s,o+n-a),e.quadraticCurveTo(t+s,o+n,t+s-a,o+n),e.lineTo(t+a,o+n),e.quadraticCurveTo(t,o+n,t,o+n-a),e.lineTo(t,o+a),e.quadraticCurveTo(t,o,t+a,o),e.closePath()}function e0(e){e.save(),e.beginPath(),e.rect(T.x+1,T.y+1,T.w-2,T.h-2),e.clip(),e.strokeStyle=F.gridLine,e.lineWidth=1;for(let p=T.x+48;p<T.x+T.w;p+=48)e.beginPath(),e.moveTo(p+.5,T.y),e.lineTo(p+.5,T.y+T.h),e.stroke();e.font=`500 11px ${ot}`,e.fillStyle=F.silverLavender,e.fillText("VOLUMETRIC B-SCAN STACK // Z = 01..14",T.x+22,T.y+28);const t=14,o=T.x+40,s=T.w-92,n=96;for(let p=0;p<t;p++){const d=p/(t-1),l=(1-d)*24,h=T.y+108+d*168,g=[],m=[];for(let y=0;y<=n;y++){const v=y/n,w=o+l+v*s,M=34*Math.exp(-Math.pow((v-.41)/.085,2)),C=22*Math.exp(-Math.pow((v-.62)/.075,2)),x=12*Math.exp(-Math.pow((v-.27)/.06,2)),E=.35+.65*Math.sin(Math.PI*(.15+.72*d)),A=Math.sin(v*28+p*.9)*1.6,I=h-(M+C+x)*E+A,P=20*Math.exp(-Math.pow((v-.5)/.14,2)),B=h-34+P*(.5+.5*d)+Math.cos(v*18+p)*1.1;g.push([w,I]),m.push([w,B])}e.beginPath(),e.moveTo(g[0][0],g[0][1]);for(let y=1;y<g.length;y++)e.lineTo(g[y][0],g[y][1]);if(e.lineTo(g[g.length-1][0],h+26),e.lineTo(g[0][0],h+26),e.closePath(),e.fillStyle="rgba(11, 11, 23, 0.9)",e.fill(),p%2===0||p===t-1){e.beginPath(),e.moveTo(m[0][0],m[0][1]);for(let y=1;y<m.length;y++)e.lineTo(m[y][0],m[y][1]);e.strokeStyle=p===t-1?"rgba(157, 154, 181, 0.55)":"rgba(157, 154, 181, 0.18)",e.lineWidth=1,e.stroke()}e.beginPath(),e.moveTo(g[0][0],g[0][1]);for(let y=1;y<g.length;y++)e.lineTo(g[y][0],g[y][1]);p===t-1?(e.strokeStyle=F.coolMistPearl,e.lineWidth=2.1):p>=t-5?(e.strokeStyle=F.electricIris,e.lineWidth=1.4):(e.strokeStyle=F.smokedAmethyst,e.lineWidth=1.1),e.stroke()}const i=T.y+306;e.strokeStyle=F.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(T.x+20,i),e.lineTo(T.x+T.w-20,i),e.stroke(),e.font=`500 11px ${ot}`,e.fillStyle=F.silverLavender,e.fillText("RPE DRUSEN ELEVATION CONTOUR MAP",T.x+22,i+24),e.textAlign="right",e.fillStyle=F.softVioletGlow,e.fillText("PEAK +142 µM",T.x+T.w-22,i+24),e.textAlign="left";const a=T.x+36,r=i+38,u=T.w-72,f=152;e.fillStyle="rgba(14, 15, 31, 0.72)",e.fillRect(a,r,u,f),e.strokeStyle="rgba(155, 135, 245, 0.25)",e.strokeRect(a+.5,r+.5,u-1,f-1),e.strokeStyle="rgba(157, 154, 181, 0.16)",e.beginPath(),e.moveTo(a+u*.5,r),e.lineTo(a+u*.5,r+f),e.moveTo(a,r+f*.5),e.lineTo(a+u,r+f*.5),e.stroke();const c=[{cx:a+u*.4,cy:r+f*.52,rx:98,ry:56,rings:6,angle:-.18},{cx:a+u*.67,cy:r+f*.46,rx:68,ry:42,rings:5,angle:.22}];for(const p of c){for(let d=p.rings;d>=1;d--){const l=d/p.rings;e.save(),e.translate(p.cx,p.cy),e.rotate(p.angle),e.beginPath();const h=48;for(let g=0;g<=h;g++){const m=g/h*Math.PI*2,y=1+.06*Math.sin(m*3+d)+.04*Math.cos(m*2),v=Math.cos(m)*p.rx*l*y,w=Math.sin(m)*p.ry*l*y;g===0?e.moveTo(v,w):e.lineTo(v,w)}e.closePath(),d===1?(e.fillStyle="rgba(236, 234, 244, 0.16)",e.fill(),e.strokeStyle=F.coolMistPearl,e.lineWidth=1.5):d<=3?(e.strokeStyle=F.electricIris,e.lineWidth=1.2):(e.strokeStyle="rgba(110, 86, 207, 0.68)",e.lineWidth=1),e.stroke(),e.restore()}e.fillStyle=F.coolMistPearl,e.beginPath(),e.arc(p.cx,p.cy,2.5,0,Math.PI*2),e.fill()}e.restore()}function t0(e){e.save(),e.beginPath(),e.rect(T.x+1,T.y+1,T.w-2,T.h-2),e.clip(),e.fillStyle="rgba(157, 154, 181, 0.16)";for(let M=T.x+28;M<T.x+T.w-16;M+=28)for(let C=T.y+28;C<T.y+T.h-16;C+=28)e.fillRect(M,C,1.5,1.5);e.font=`500 11px ${ot}`,e.fillStyle=F.silverLavender,e.fillText("SERVICE MESH TOPOLOGY // AMQP + REST",T.x+22,T.y+28);const t=(M,C,x,E,A,I,P=!1)=>{e.fillStyle=P?"rgba(24, 20, 44, 0.94)":"rgba(14, 15, 31, 0.94)",Kc(e,M,C,x,E,4),e.fill(),e.strokeStyle=P?F.electricIris:"rgba(196, 181, 253, 0.36)",e.lineWidth=P?1.5:1,e.stroke(),e.fillStyle=P?F.coolMistPearl:F.electricIris,e.beginPath(),e.arc(M+12,C+14,2.5,0,Math.PI*2),e.fill(),e.font=`600 13px ${Zc}`,e.fillStyle=F.coolMistPearl,e.textAlign="center",e.fillText(A,M+x/2,C+E*.48),e.font=`500 10px ${ot}`,e.fillStyle=F.silverLavender,e.fillText(I,M+x/2,C+E*.78),e.textAlign="left"},o=(M,C)=>{e.fillStyle=F.coolMistPearl,e.beginPath(),e.arc(M,C,2.5,0,Math.PI*2),e.fill()},s={x:T.x+172,y:T.y+52,w:200,h:56},n=T.y+188,i=114,a=72,r=16,u=T.x+(T.w-(i*4+r*3))/2,f=[{title:"AUTH",sub:"JWT · RBAC",x:u,accent:!1},{title:"DEVICE",sub:"FASTAPI · IOT",x:u+(i+r),accent:!1},{title:"MONITOR",sub:"WS STREAM",x:u+(i+r)*2,accent:!1},{title:"CHAT",sub:"PHI-3 LLM",x:u+(i+r)*3,accent:!0}],c=T.y+382,p=216,d=68,l={x:T.x+44,y:c,w:p,h:d},h={x:T.x+T.w-44-p,y:c,w:p,h:d},g=T.y+146,m=s.x+s.w/2,y=s.y+s.h;e.strokeStyle="rgba(196, 181, 253, 0.45)",e.lineWidth=1.1,e.beginPath(),e.moveTo(m,y),e.lineTo(m,g),e.moveTo(f[0].x+i/2,g),e.lineTo(f[3].x+i/2,g);for(const M of f){const C=M.x+i/2;e.moveTo(C,g),e.lineTo(C,n)}e.stroke();const v=T.y+314,w=T.y+340;e.strokeStyle="rgba(155, 135, 245, 0.62)",e.lineWidth=1.2,e.beginPath();for(const M of[1,2,3]){const C=f[M].x+i/2-12;e.moveTo(C,n+a),e.lineTo(C,v)}e.moveTo(l.x+l.w*.45,v),e.lineTo(f[3].x+i/2-12,v),e.moveTo(l.x+l.w*.45,v),e.lineTo(l.x+l.w*.45,l.y),e.stroke(),e.strokeStyle="rgba(157, 154, 181, 0.42)",e.lineWidth=1.1,e.setLineDash([4,3]),e.beginPath();for(const M of[0,1,2]){const C=f[M].x+i/2+14;e.moveTo(C,n+a),e.lineTo(C,w)}e.moveTo(f[0].x+i/2+14,w),e.lineTo(h.x+h.w*.55,w),e.moveTo(h.x+h.w*.55,w),e.lineTo(h.x+h.w*.55,h.y),e.stroke(),e.setLineDash([]),e.strokeStyle="rgba(196, 181, 253, 0.4)",e.lineWidth=1.1,e.beginPath(),e.moveTo(l.x+l.w,l.y+l.h/2),e.lineTo(h.x,h.y+h.h/2),e.stroke(),t(s.x,s.y,s.w,s.h,"TRAEFIK","REVERSE PROXY · TLS",!0),o(m,y);for(const M of f)t(M.x,n,i,a,M.title,M.sub,M.accent),o(M.x+i/2,n);t(l.x,l.y,l.w,l.h,"RABBITMQ","AMQP EVENT BROKER",!0),t(h.x,h.y,h.w,h.h,"POSTGRES","RELATIONAL STORE",!1),o(l.x+l.w*.45,l.y),o(h.x+h.w*.55,h.y),e.font=`500 10px ${ot}`,e.fillStyle=F.softVioletGlow,e.fillText("HTTP/2 ROUTE",m+10,T.y+132),e.fillStyle=F.silverLavender,e.fillText("QUEUE",l.x+12,v-7),e.fillText("SQL",h.x+h.w-40,w-7),e.restore()}function o0(e){e.save(),e.beginPath(),e.rect(T.x+1,T.y+1,T.w-2,T.h-2),e.clip();const t=T.x+24,o=T.y+44,s=T.w-48,n=166;e.font=`500 11px ${ot}`,e.fillStyle=F.silverLavender,e.fillText("CARDIAC TELEMETRY // ECG + SPO2",t,T.y+28),e.textAlign="right",e.fillStyle=F.softVioletGlow,e.fillText("HR 78 BPM · LOS 4.2D",t+s,T.y+28),e.textAlign="left",e.fillStyle="rgba(11, 11, 23, 0.72)",e.fillRect(t,o,s,n),e.strokeStyle="rgba(157, 154, 181, 0.22)",e.lineWidth=1,e.strokeRect(t+.5,o+.5,s-1,n-1),e.strokeStyle=F.gridLine;for(let h=t+36;h<t+s;h+=36)e.beginPath(),e.moveTo(h+.5,o),e.lineTo(h+.5,o+n),e.stroke();for(let h=o+33;h<o+n;h+=33)e.beginPath(),e.moveTo(t,h+.5),e.lineTo(t+s,h+.5),e.stroke();const i=o+72;e.beginPath();const a=260;for(let h=0;h<=a;h++){const g=h/a,m=t+8+g*(s-16),y=g*4.4%1;let v=0;if(y>.12&&y<.22)v=-8*Math.sin((y-.12)/.1*Math.PI);else if(y>=.27&&y<.31)v=10*((y-.27)/.04);else if(y>=.31&&y<.35){const M=(y-.31)/.04;v=10-62*(M<.5?M*2:(1-M)*2)}else if(y>=.35&&y<.4){const M=(y-.35)/.05;v=16*Math.sin(M*Math.PI)}else y>=.5&&y<.68&&(v=-14*Math.sin((y-.5)/.18*Math.PI));const w=i+v;h===0?e.moveTo(m,w):e.lineTo(m,w)}e.strokeStyle="rgba(155, 135, 245, 0.36)",e.lineWidth=4,e.stroke(),e.strokeStyle=F.coolMistPearl,e.lineWidth=1.6,e.stroke();const r=o+132;e.beginPath();for(let h=0;h<=a;h++){const g=h/a,m=t+8+g*(s-16),y=(g*4.4+.85)%1,v=Math.exp(-Math.pow((y-.24)/.11,2))*20+Math.exp(-Math.pow((y-.48)/.14,2))*8,w=r-v;h===0?e.moveTo(m,w):e.lineTo(m,w)}e.strokeStyle=F.electricIris,e.lineWidth=1.35,e.stroke();const u=T.y+236;e.strokeStyle=F.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(t,u),e.lineTo(t+s,u),e.stroke(),e.font=`500 11px ${ot}`,e.fillStyle=F.silverLavender,e.fillText("LIME FEATURE ATTRIBUTION // XGBOOST",t,u+26);const f=T.x+336,c=148,p=u+56,d=34;e.strokeStyle="rgba(196, 181, 253, 0.35)",e.beginPath(),e.moveTo(f+.5,u+40),e.lineTo(f+.5,p+d*5+22),e.stroke(),e.font=`500 10px ${ot}`,e.fillStyle="rgba(157, 154, 181, 0.72)",e.textAlign="center",e.fillText("0.00",f,p+d*5+36),e.fillText("-0.5",f-c*.5,p+d*5+36),e.fillText("+0.5",f+c*.5,p+d*5+36),e.textAlign="left",[{label:"SOFA SCORE >= 7",weight:.68},{label:"LACTATE MAX",weight:.49},{label:"AGE / ADMIT TYPE",weight:.34},{label:"CREATININE MEAN",weight:.22},{label:"GCS SCORE >= 13",weight:-.36},{label:"SPO2 STABILITY",weight:-.24}].forEach((h,g)=>{const m=p+g*d;e.strokeStyle="rgba(157, 154, 181, 0.09)",e.beginPath(),e.moveTo(t,m+7),e.lineTo(t+s,m+7),e.stroke(),e.font=`500 11px ${ot}`,e.fillStyle=F.coolMistPearl,e.textAlign="left",e.fillText(h.label,t,m+11);const y=Math.abs(h.weight)*c,v=12,w=h.weight>=0?f:f-y;e.fillStyle=h.weight>=0?"rgba(155, 135, 245, 0.28)":"rgba(110, 86, 207, 0.24)",e.fillRect(w,m+1,y,v),e.strokeStyle=h.weight>=0?F.softVioletGlow:F.smokedAmethyst,e.lineWidth=1.2,e.strokeRect(w+.5,m+1.5,y-1,v-1);const M=`${h.weight>=0?"+":""}${h.weight.toFixed(2)}`;e.font=`500 11px ${ot}`,e.fillStyle=h.weight>=0?F.softVioletGlow:F.silverLavender,h.weight>=0?(e.textAlign="left",e.fillText(M,w+y+8,m+11)):(e.textAlign="right",e.fillText(M,w-8,m+11))}),e.restore()}function Bn(e,t,o){if(e.children!==null){for(const r of e.children)if(t.x>=r.x&&t.x<=r.x+r.w&&t.y>=r.y&&t.y<=r.y+r.h){Bn(r,t,o);return}return}if(e.point===null||e.depth>=o){e.point=t;return}const s=e.w/2,n=e.h/2,i=e.depth+1;e.children=[{x:e.x,y:e.y,w:s,h:n,depth:i,point:null,children:null},{x:e.x+s,y:e.y,w:s,h:n,depth:i,point:null,children:null},{x:e.x,y:e.y+n,w:s,h:n,depth:i,point:null,children:null},{x:e.x+s,y:e.y+n,w:s,h:n,depth:i,point:null,children:null}];const a=e.point;e.point=null,Bn(e,a,o),Bn(e,t,o)}function s0(e){e.save(),e.beginPath(),e.rect(T.x+1,T.y+1,T.w-2,T.h-2),e.clip(),e.font=`500 11px ${ot}`,e.fillStyle=F.silverLavender,e.fillText("POINT QUADTREE SPATIAL PARTITION",T.x+24,T.y+28),e.textAlign="right",e.fillStyle=F.softVioletGlow,e.fillText("MAX DEPTH 5 · K-NEAREST",T.x+T.w-24,T.y+28),e.textAlign="left";const t=420,o=T.x+(T.w-t)/2,s=T.y+48;e.fillStyle="rgba(11, 11, 23, 0.78)",e.fillRect(o,s,t,t),e.strokeStyle="rgba(196, 181, 253, 0.42)",e.lineWidth=1.2,e.strokeRect(o+.5,s+.5,t-1,t-1);const n=[[.14,.18],[.24,.32],[.39,.21],[.72,.16],[.85,.28],[.64,.34],[.17,.61],[.31,.74],[.19,.84],[.81,.79],[.69,.86],[.88,.62],[.44,.43],[.49,.51],[.54,.47],[.58,.55],[.47,.61],[.61,.46],[.52,.64],[.38,.53],[.66,.59],[.42,.57]],i={x:o,y:s,w:t,h:t,depth:0,point:null,children:null},a=n.map(([l,h])=>({x:o+l*t,y:s+h*t}));for(const l of a)Bn(i,l,5);const r=l=>{if(!l.children)return;const h=l.x+l.w/2,g=l.y+l.h/2,m=Math.max(.14,.48-l.depth*.08);e.strokeStyle=`rgba(196, 181, 253, ${m.toFixed(2)})`,e.lineWidth=l.depth===0?1.2:1,e.beginPath(),e.moveTo(h,l.y),e.lineTo(h,l.y+l.h),e.moveTo(l.x,g),e.lineTo(l.x+l.w,g),e.stroke();for(const y of l.children)r(y)};r(i);const u=o+.51*t,f=s+.53*t,c=.175*t,p=e.createRadialGradient(u,f,6,u,f,c);p.addColorStop(0,"rgba(155, 135, 245, 0.22)"),p.addColorStop(1,"rgba(110, 86, 207, 0.05)"),e.fillStyle=p,e.beginPath(),e.arc(u,f,c,0,Math.PI*2),e.fill(),e.strokeStyle=F.softVioletGlow,e.lineWidth=1.4,e.setLineDash([5,4]),e.beginPath(),e.arc(u,f,c,0,Math.PI*2),e.stroke(),e.setLineDash([]);let d=0;for(const l of a)Math.hypot(l.x-u,l.y-f)<=c?(d++,e.strokeStyle="rgba(236, 234, 244, 0.35)",e.lineWidth=1,e.beginPath(),e.moveTo(u,f),e.lineTo(l.x,l.y),e.stroke(),e.strokeStyle=F.electricIris,e.lineWidth=1.3,e.beginPath(),e.arc(l.x,l.y,6,0,Math.PI*2),e.stroke(),e.fillStyle=F.coolMistPearl,e.beginPath(),e.arc(l.x,l.y,3,0,Math.PI*2),e.fill()):(e.fillStyle="rgba(157, 154, 181, 0.68)",e.beginPath(),e.arc(l.x,l.y,3,0,Math.PI*2),e.fill());e.strokeStyle=F.coolMistPearl,e.lineWidth=1.5,e.beginPath(),e.moveTo(u-7,f),e.lineTo(u+7,f),e.moveTo(u,f-7),e.lineTo(u,f+7),e.stroke(),e.font=`500 11px ${ot}`,e.fillStyle=F.softVioletGlow,e.fillText(`QUERY R = 1.5 KM · MATCHED: ${d} DRIVERS`,o,s+t+28),e.restore()}function n0(e){e.save(),e.beginPath(),e.rect(T.x+1,T.y+1,T.w-2,T.h-2),e.clip(),e.font=`500 11px ${ot}`,e.fillStyle=F.silverLavender,e.fillText("64-BIT SIMD MMX DATAPATH // 4×16-BIT LANES",T.x+22,T.y+28);const t=4,o=104,s=18,n=t*o+(t-1)*s,i=T.x+(T.w-n)/2,a=T.y+48,r=34;e.fillStyle="rgba(14, 15, 31, 0.9)",e.fillRect(i,a,n,r),e.strokeStyle="rgba(196, 181, 253, 0.45)",e.lineWidth=1.2,e.strokeRect(i+.5,a+.5,n-1,r-1);const u=T.y+102;e.fillRect(i,u,n,r),e.strokeRect(i+.5,u+.5,n-1,r-1);const f=["[63:48]","[47:32]","[31:16]","[15:00]"],c=T.y+172,p=44,d=T.y+248;e.fillStyle="rgba(24, 20, 44, 0.94)",e.fillRect(i,d,n,r),e.strokeStyle=F.electricIris,e.lineWidth=1.4,e.strokeRect(i+.5,d+.5,n-1,r-1);for(let A=0;A<t;A++){const I=i+A*(o+s),P=I+o/2;if(A>0){const B=I-s/2;e.strokeStyle="rgba(157, 154, 181, 0.28)",e.lineWidth=1,e.beginPath(),e.moveTo(B,a),e.lineTo(B,a+r),e.moveTo(B,u),e.lineTo(B,u+r),e.moveTo(B,d),e.lineTo(B,d+r),e.stroke()}e.font=`500 10px ${ot}`,e.fillStyle=F.coolMistPearl,e.textAlign="center",e.fillText(`A${3-A} ${f[A]}`,P,a+21),e.fillText(`B${3-A} ${f[A]}`,P,u+21),e.fillStyle=F.softVioletGlow,e.fillText(`OUT${3-A}`,P,d+21),e.strokeStyle="rgba(196, 181, 253, 0.42)",e.lineWidth=1.1,e.beginPath(),e.moveTo(P-18,a+r),e.lineTo(P-18,c),e.moveTo(P+18,u+r),e.lineTo(P+18,c),e.moveTo(P,c+p),e.lineTo(P,d),e.stroke(),e.fillStyle="rgba(14, 15, 31, 0.96)",e.beginPath(),e.moveTo(I+4,c),e.lineTo(I+o-4,c),e.lineTo(I+o-14,c+p),e.lineTo(I+14,c+p),e.closePath(),e.fill(),e.strokeStyle=F.electricIris,e.lineWidth=1.3,e.stroke(),e.font=`600 11px ${ot}`,e.fillStyle=F.coolMistPearl,e.fillText(`ALU ${3-A}`,P,c+20),e.font=`500 9px ${ot}`,e.fillStyle=F.silverLavender,e.fillText("PADDW",P,c+34)}e.textAlign="left";const l=T.y+312;e.strokeStyle=F.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(T.x+22,l),e.lineTo(T.x+T.w-22,l),e.stroke(),e.font=`500 11px ${ot}`,e.fillStyle=F.silverLavender,e.fillText("SYNCHRONOUS TIMING TRACE // 100 MHZ",T.x+22,l+24);const h=T.x+22,g=T.x+114,m=T.w-138,y=6,v=m/y;e.strokeStyle="rgba(157, 154, 181, 0.16)",e.setLineDash([3,3]);for(let A=0;A<=y;A++){const I=g+A*v;e.beginPath(),e.moveTo(I,l+40),e.lineTo(I,l+190),e.stroke()}e.setLineDash([]);const w=l+58;e.font=`500 11px ${ot}`,e.fillStyle=F.silverLavender,e.fillText("CLK",h,w+4),e.strokeStyle=F.silverLavender,e.lineWidth=1.2,e.beginPath();for(let A=0;A<y;A++){const I=g+A*v,P=I+v*.5,B=I+v;A===0&&e.moveTo(I,w+10),e.lineTo(I,w-10),e.lineTo(P,w-10),e.lineTo(P,w+10),e.lineTo(B,w+10)}e.stroke();const M=l+100;e.fillStyle=F.softVioletGlow,e.fillText("SIMD_EN",h,M+4),e.strokeStyle=F.electricIris,e.lineWidth=1.4,e.beginPath(),e.moveTo(g,M+10),e.lineTo(g+v,M+10),e.lineTo(g+v,M-10),e.lineTo(g+v*5,M-10),e.lineTo(g+v*5,M+10),e.lineTo(g+m,M+10),e.stroke();const C=l+142;e.fillStyle=F.silverLavender,e.fillText("VALID",h,C+4),e.strokeStyle=F.softVioletGlow,e.lineWidth=1.3,e.beginPath(),e.moveTo(g,C+10),e.lineTo(g+v*2,C+10),e.lineTo(g+v*2,C-10),e.lineTo(g+v*5.4,C-10),e.lineTo(g+v*5.4,C+10),e.lineTo(g+m,C+10),e.stroke();const x=l+182;e.fillStyle=F.coolMistPearl,e.fillText("DATA64",h,x+4);const E=["IDLE","0x4A10","0x8F2C","0xC4B5","0xECEA","SYNC"];e.strokeStyle=F.coolMistPearl,e.lineWidth=1.25;for(let A=0;A<y;A++){const I=g+A*v,P=I+v,B=5;e.beginPath(),e.moveTo(I,x),e.lineTo(I+B,x-11),e.lineTo(P-B,x-11),e.lineTo(P,x),e.lineTo(P-B,x+11),e.lineTo(I+B,x+11),e.closePath(),e.fillStyle=A>=1&&A<=4?"rgba(155, 135, 245, 0.14)":"rgba(14, 15, 31, 0.6)",e.fill(),e.stroke(),e.font=`500 9px ${ot}`,e.fillStyle=F.coolMistPearl,e.textAlign="center",e.fillText(E[A],(I+P)/2,x+3)}e.textAlign="left",e.restore()}function i0(e){e.save(),e.beginPath(),e.rect(T.x+1,T.y+1,T.w-2,T.h-2),e.clip(),e.font=`500 11px ${ot}`,e.fillStyle=F.silverLavender,e.fillText("PERSPECTIVE TRACK SPLINE // OPENGL 3D",T.x+22,T.y+28);const t=T.y+56,o=T.x+T.w*.5,s=T.y+286;e.strokeStyle="rgba(157, 154, 181, 0.14)",e.lineWidth=1;for(let w=-6;w<=6;w++)e.beginPath(),e.moveTo(o+w*24,t),e.lineTo(o+w*84,s),e.stroke();for(let w=0;w<=6;w++){const M=Math.pow(w/6,1.7),C=t+M*(s-t);e.beginPath(),e.moveTo(T.x+20,C),e.lineTo(T.x+T.w-20,C),e.stroke()}const n=120,i=[],a=[],r=[];for(let w=0;w<=n;w++){const M=w/n*Math.PI*2,C=1+.24*Math.cos(M*2)-.16*Math.sin(M*3)+.1*Math.cos(M*4+.6),x=Math.cos(M)*C*185,E=Math.sin(M)*C*145,A=Math.sin(M*2+.5)*18,I=.01,P=1+.24*Math.cos((M+I)*2)-.16*Math.sin((M+I)*3)+.1*Math.cos((M+I)*4+.6),B=Math.cos(M+I)*P*185-x,k=Math.sin(M+I)*P*145-E,V=Math.hypot(B,k)||1,be=-k/V,K=B/V,ue=(te,ge,b)=>{const we=ge*.54-b*.84,D=390/(ge*.84+b*.54+460);return[o+te*D,T.y+178+we*D*.85]},Z=17;r.push(ue(x,A,E)),i.push(ue(x-be*Z,A,E-K*Z)),a.push(ue(x+be*Z,A,E+K*Z))}e.strokeStyle="rgba(110, 86, 207, 0.55)",e.lineWidth=1;for(let w=0;w<n;w+=3)e.beginPath(),e.moveTo(i[w][0],i[w][1]),e.lineTo(a[w][0],a[w][1]),e.stroke();const u=(w,M,C,x=!1)=>{e.beginPath(),e.moveTo(w[0][0],w[0][1]);for(let E=1;E<w.length;E++)e.lineTo(w[E][0],w[E][1]);e.strokeStyle=M,e.lineWidth=C,x&&e.setLineDash([4,4]),e.stroke(),e.setLineDash([])};u(a,F.coolMistPearl,1.5),u(i,F.electricIris,1.3),u(r,"rgba(196, 181, 253, 0.45)",1,!0);const f=r[18];e.fillStyle=F.coolMistPearl,e.beginPath(),e.arc(f[0],f[1],3.5,0,Math.PI*2),e.fill(),e.font=`500 10px ${ot}`,e.fillStyle=F.softVioletGlow,e.fillText("T1 APEX",f[0]+8,f[1]-6);const c=T.y+306;e.strokeStyle=F.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(T.x+22,c),e.lineTo(T.x+T.w-22,c),e.stroke(),e.font=`500 11px ${ot}`,e.fillStyle=F.silverLavender,e.fillText("AERODYNAMIC SILHOUETTE PROJECTION GRID",T.x+22,c+24);const p=T.x+30,d=c+38,l=T.w-60,h=152;e.fillStyle="rgba(11, 11, 23, 0.72)",e.fillRect(p,d,l,h),e.strokeStyle="rgba(157, 154, 181, 0.2)",e.strokeRect(p+.5,d+.5,l-1,h-1),e.strokeStyle=F.gridLine;for(let w=p+32;w<p+l;w+=32)e.beginPath(),e.moveTo(w+.5,d),e.lineTo(w+.5,d+h),e.stroke();for(let w=d+25;w<d+h;w+=25)e.beginPath(),e.moveTo(p,w+.5),e.lineTo(p+l,w+.5),e.stroke();const g=d+118,m=p+66;e.strokeStyle=F.coolMistPearl,e.lineWidth=1.6,e.beginPath(),e.moveTo(m+10,g-6),e.lineTo(m+72,g-14),e.lineTo(m+148,g-28),e.lineTo(m+178,g-46),e.lineTo(m+216,g-48),e.lineTo(m+306,g-28),e.lineTo(m+332,g-52),e.lineTo(m+354,g-52),e.lineTo(m+346,g-10),e.lineTo(m+10,g-6),e.stroke();const y=[{cx:m+78,cy:g-18,r:22},{cx:m+294,cy:g-20,r:24}];for(const w of y)e.fillStyle="rgba(11, 11, 23, 0.9)",e.beginPath(),e.arc(w.cx,w.cy,w.r,0,Math.PI*2),e.fill(),e.strokeStyle=F.softVioletGlow,e.lineWidth=1.4,e.stroke(),e.strokeStyle="rgba(157, 154, 181, 0.45)",e.lineWidth=1,e.beginPath(),e.arc(w.cx,w.cy,w.r*.48,0,Math.PI*2),e.stroke();[0,14,28].forEach((w,M)=>{const C=g-34-w;e.strokeStyle=M===0?F.electricIris:"rgba(196, 181, 253, 0.42)",e.lineWidth=M===0?1.3:1,e.beginPath(),e.moveTo(p+14,C+18),e.bezierCurveTo(m+84,C+12,m+178,C-26+w*.25,p+l-14,C-14),e.stroke()}),e.restore()}const a0=[{id:"oct-3d-drusen",index:"01",title:"OCT 3D DRUSEN",subtitle:"RESUNET · DINOV3 · RPE",metaLeft:"3D VOLUMETRIC SEGMENTATION",metaRight:"MACULAR OCT · RPE LAYER",drawDiagram:e0},{id:"energy-management-system",index:"02",title:"ENERGY SYSTEM",subtitle:"FASTAPI · RABBITMQ · PHI-3",metaLeft:"DISTRIBUTED MICROSERVICES",metaRight:"TRAEFIK · AMQP · POSTGRES",drawDiagram:t0},{id:"icu-los-predictor",index:"03",title:"ICU PREDICTOR",subtitle:"MIMIC-III · XGBOOST · LIME",metaLeft:"CLINICAL LOS REGRESSION",metaRight:"MIMIC-III · LIME XAI",drawDiagram:o0},{id:"ride-sharing-app",index:"04",title:"RIDE SHARING",subtitle:"QUADTREE · SPRING · VAADIN",metaLeft:"SPATIAL PROXIMITY INDEX",metaRight:"SPRING BOOT · VAADIN UI",drawDiagram:s0},{id:"fpga-mmx-embedded",index:"05",title:"SILICON & EMBEDDED",subtitle:"VHDL MMX · MIPS · C++",metaLeft:"64-BIT SIMD VHDL CORE",metaRight:"FPGA · MIPS · C++",drawDiagram:n0},{id:"tropical-grandprix",index:"06",title:"GRAND PRIX 3D",subtitle:"C++ · OPENGL · BLENDER",metaLeft:"REAL-TIME 3D RENDERER",metaRight:"C++ · OPENGL · SHADERS",drawDiagram:i0}];function r0(e){const t=document.createElement("canvas");t.width=It,t.height=Wt;const o=t.getContext("2d");if(!o)throw new Error(`Unable to acquire 2D context for gallery plate "${e.id}"`);Jc(o,e),e.drawDiagram(o);const s=new Da(t);return s.colorSpace=Wn,s.anisotropy=4,s.minFilter=La,s.magFilter=Fa,s.needsUpdate=!0,s}function l0(){const e={};for(const t of a0)e[t.id]=r0(t);return e}function gr(e){let t=e>>>0;return()=>{t=t+1831565813|0;let o=Math.imul(t^t>>>15,1|t);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}function en(e,t){const o=document.createElement("canvas");o.width=e,o.height=t;const s=o.getContext("2d");if(!s)throw new Error("Unable to acquire 2D canvas context for procedural PBR texture");return{canvas:o,ctx:s}}function tn(e,{wrapS:t,wrapT:o,anisotropy:s=4,colorSpace:n=qn}){const i=new Da(e);return i.wrapS=t,i.wrapT=o,i.anisotropy=s,i.colorSpace=n,i.minFilter=La,i.magFilter=Fa,i.generateMipmaps=!0,i.needsUpdate=!0,i}function Mo(e){return e<=0?0:e>=255?255:e|0}function vo(e,t,o){const s=Math.max(0,Math.min(1,(o-e)/(t-e)));return s*s*(3-2*s)}function Sa(e,t,o,s){const n=t-1,i=o*2+1;let a=new Float32Array(e),r=new Float32Array(t);for(let u=0;u<s;u++){for(let c=0;c<t;c++){let p=0;for(let d=-o;d<=o;d++)p+=a[c+d&n];r[c]=p/i}const f=a;a=r,r=f}return a}function c0(e){const t=gr(5351169),o=e-1,s=6,n=new Float32Array(s*e),i=new Float32Array(e);for(let d=0;d<s;d++){for(let v=0;v<e;v++)i[v]=t()*2-1;const l=Sa(i,e,9,3),h=d*e,g=t()*Math.PI*2,m=t()*Math.PI*2,y=t()*Math.PI*2;for(let v=0;v<e;v++){const w=2*Math.PI*v/e,M=.45*Math.sin(w*1+g)+.32*Math.sin(w*2+m)+.23*Math.sin(w*4+y);n[h+v]=l[v]*1.15+M*.45}}const a=new Float32Array(e);for(let d=0;d<e;d++)a[d]=t()*2-1;const r=Sa(a,e,4,3),u=new Float32Array(e),f=[{freq:3,amp:.34,phase:.4},{freq:7,amp:.24,phase:1.9},{freq:13,amp:.16,phase:3.1},{freq:21,amp:.11,phase:.8},{freq:31,amp:.07,phase:2.5}];for(let d=0;d<e;d++){const l=2*Math.PI*d/e;let h=0;for(const g of f)h+=g.amp*Math.sin(l*g.freq+g.phase);u[d]=h*.72+r[d]*.85}const c=new Int32Array(s);for(let d=0;d<s;d++)c[d]=(t()*e|0)&o;const p=new Float32Array(e*e);for(let d=0;d<e;d++){const l=d*e,h=2*Math.PI*d/e,g=u[d],m=.5+.5*Math.sin(h*2+.3),y=.5+.5*Math.cos(h*3+1.4),v=.5+.5*Math.sin(h*5+2.6),w=.5+.5*Math.cos(h*8+.9),M=.5+.5*Math.sin(h*11+4.1),C=.5+.5*Math.cos(h*15+2.2),x=1/(m+y+v+w+M+C),E=c[0],A=c[1],I=c[2],P=c[3],B=c[4],k=c[5];for(let V=0;V<e;V++){const be=(m*n[0*e+(V+E&o)]+y*n[1*e+(V+A&o)]+v*n[2*e+(V+I&o)]+w*n[3*e+(V+P&o)]+M*n[4*e+(V+B&o)]+C*n[5*e+(V+k&o)])*x;p[l+V]=g*.68+be*.32}}return p}function d0(e,t){const{canvas:o,ctx:s}=en(t,t),n=s.createImageData(t,t),i=n.data,a=t-1,r=.08,u=.36;for(let f=0;f<t;f++){const c=f*t,p=(f-1&a)*t,d=(f+1&a)*t;for(let l=0;l<t;l++){const h=l-1&a,g=l+1&a,m=(e[c+g]-e[c+h])*r,y=(e[d+l]-e[p+l])*u,v=1/Math.sqrt(m*m+y*y+1),w=-m*v,M=-y*v,C=v,x=(c+l)*4;i[x]=Mo(128+w*127),i[x+1]=Mo(128+M*127),i[x+2]=Mo(128+C*127),i[x+3]=255}}return s.putImageData(n,0,0),tn(o,{wrapS:Ms,wrapT:Ms,anisotropy:4,colorSpace:qn})}function u0(e,t){const{canvas:o,ctx:s}=en(t,t),n=s.createImageData(t,t),i=n.data,a=.28,r=.1;for(let u=0;u<t;u++){const f=u*t,c=.5+.5*Math.sin(2*Math.PI*2*u/t+.8);for(let p=0;p<t;p++){const d=e[f+p],l=Math.max(0,Math.min(1,.5+d*.35+(c-.5)*.2)),h=Mo((a+l*r)*255),g=(f+p)*4;i[g]=h,i[g+1]=h,i[g+2]=h,i[g+3]=255}}return s.putImageData(n,0,0),tn(o,{wrapS:Ms,wrapT:Ms,anisotropy:4,colorSpace:qn})}function p0(e=512){const{canvas:t,ctx:o}=en(e,e),s=gr(12667905);o.fillStyle="rgb(18, 18, 18)",o.fillRect(0,0,e,e),o.strokeStyle="rgb(28, 28, 28)",o.lineWidth=1,o.beginPath();for(let c=0;c<e;c+=32)o.moveTo(c+.5,0),o.lineTo(c+.5,e),o.moveTo(0,c+.5),o.lineTo(e,c+.5);o.stroke();const n=c=>{for(let p=-e;p<=e;p+=e)for(let d=-e;d<=e;d+=e)c(d,p)},i=[{x:24,y:24,w:120,h:96,c:16},{x:296,y:40,w:168,h:112,c:20},{x:56,y:280,w:156,h:140,c:18},{x:320,y:312,w:144,h:132,c:16}];o.fillStyle="rgb(38, 38, 38)",o.strokeStyle="rgb(58, 58, 58)",o.lineWidth=1.25;for(const c of i)o.beginPath(),o.moveTo(c.x+c.c,c.y),o.lineTo(c.x+c.w,c.y),o.lineTo(c.x+c.w,c.y+c.h-c.c),o.lineTo(c.x+c.w-c.c,c.y+c.h),o.lineTo(c.x,c.y+c.h),o.lineTo(c.x,c.y+c.c),o.closePath(),o.fill(),o.stroke();const a=(c,p,d,l,h)=>{o.strokeStyle=`rgb(${h}, ${h}, ${h})`,o.lineWidth=l,o.lineJoin="miter",o.lineCap="square";const g=(p-1)*d/2,m=(y,v)=>{n((w,M)=>{o.fillStyle="rgb(208, 208, 208)",o.beginPath(),o.arc(y+w,v+M,3.6,0,Math.PI*2),o.fill(),o.fillStyle="rgb(10, 10, 10)",o.beginPath(),o.arc(y+w,v+M,1.5,0,Math.PI*2),o.fill()})};for(let y=0;y<p;y++){const v=y*d-g;n((E,A)=>{o.beginPath();for(let I=0;I<c.length;I++){const[P,B]=c[I],k=P+v+E,V=B+v+A;I===0?o.moveTo(k,V):o.lineTo(k,V)}o.stroke()});const[w,M]=c[0],[C,x]=c[c.length-1];m(w+v,M+v),m(C+v,x+v)}};a([[48,80],[160,80],[208,128],[208,240],[256,288],[384,288]],5,6,2.1,180),a([[80,448],[80,336],[128,288],[128,192],[176,144],[304,144]],4,5.5,1.8,158),a([[368,48],[368,144],[416,192],[416,368],[368,416],[240,416]],4,5.5,1.75,165),a([[16,208],[96,208],[128,240],[128,256],[288,256],[336,208],[480,208]],3,5,1.5,140),a([[240,-32],[240,48],[272,80],[272,176]],3,5,1.4,136),a([[-32,384],[48,384],[80,352],[192,352],[224,384],[224,480]],3,5,1.4,136);const r=(c,p,d,l)=>{o.fillStyle="rgb(44, 44, 44)",o.fillRect(c-d,p-d,d*2,d*2),o.strokeStyle="rgb(96, 96, 96)",o.lineWidth=1.25,o.strokeRect(c-d,p-d,d*2,d*2);const h=d*.48;o.fillStyle="rgb(165, 165, 165)",o.fillRect(c-h,p-h,h*2,h*2),o.fillStyle="rgb(218, 218, 218)";const g=d*1.44,m=g/Math.max(1,l-1);for(let y=0;y<l;y++){const v=-g/2+y*m;o.fillRect(c+v-2.2,p-d-6,4.4,8),o.fillRect(c+v-2.2,p+d-2,4.4,8),o.fillRect(c-d-6,p+v-2.2,8,4.4),o.fillRect(c+d-2,p+v-2.2,8,4.4)}};r(104,80,26,6),r(384,384,30,7);const u=336,f=96;o.strokeStyle="rgb(74, 74, 74)",o.lineWidth=1,o.strokeRect(u-10,f-10,84,84);for(let c=0;c<6;c++)for(let p=0;p<6;p++){const d=u+p*12.5,l=f+c*12.5;o.fillStyle=(p+c)%3===0?"rgb(212, 212, 212)":"rgb(168, 168, 168)",o.beginPath(),o.arc(d,l,2.4,0,Math.PI*2),o.fill()}for(let c=0;c<42;c++){const p=16+(s()*30|0)*16,d=16+(s()*30|0)*16,l=2.8+s()*1.3;o.fillStyle="rgb(192, 192, 192)",o.beginPath(),o.arc(p,d,l,0,Math.PI*2),o.fill(),o.fillStyle="rgb(12, 12, 12)",o.beginPath(),o.arc(p,d,l*.42,0,Math.PI*2),o.fill()}return tn(t,{wrapS:Ms,wrapT:Ms,anisotropy:4,colorSpace:qn})}function h0(e=512,t=256){const{canvas:o,ctx:s}=en(e,t),n=s.createImageData(e,t),i=n.data,a=new Float32Array(e),r=new Float32Array(e),u=new Float32Array(e),f=new Float32Array(e),c=new Float32Array(e),p=new Float32Array(e),d=new Float32Array(e),l=new Float32Array(e);for(let m=0;m<e;m++){const y=m/(e-1),v=y-.5,w=12*v*v,M=16*Math.exp(-(v*v)/.011),C=15*Math.exp(-((y-.435)*(y-.435))/.0011),x=21*Math.exp(-((y-.515)*(y-.515))/.0015),E=11*Math.exp(-((y-.595)*(y-.595))/9e-4),A=C+x+E,I=1.8*Math.sin(y*Math.PI*7+.4)+1.1*Math.sin(y*Math.PI*15+1.3),P=68+w+M+I*.55;a[m]=P,r[m]=P+18*(1-.68*Math.exp(-(v*v)/.009)),u[m]=r[m]+15*(1-.45*Math.exp(-(v*v)/.012)),f[m]=u[m]+14-A*.12;const B=168+w*.75+I*.35;d[m]=B,p[m]=B-2.5-A,c[m]=p[m]-11.5,l[m]=A}let h=2654435769;const g=()=>(h^=h<<13,h^=h>>>17,h^=h<<5,(h>>>0&65535)/65535);for(let m=0;m<t;m++){const y=vo(14,52,m)*(1-vo(t-54,t-10,m));for(let v=0;v<e;v++){const w=v/(e-1),M=vo(.02,.14,w)*(1-vo(.86,.98,w)),C=y*M,x=(m*e+v)*4;if(C<=.002){i[x]=14,i[x+1]=15,i[x+2]=31,i[x+3]=0;continue}const E=Math.exp(-Math.pow((m-a[v])/4.8,2)),A=Math.exp(-Math.pow((m-r[v])/6.2,2)),I=Math.exp(-Math.pow((m-u[v])/4.5,2)),P=Math.exp(-Math.pow((m-f[v])/3.8,2)),B=Math.exp(-Math.pow((m-c[v])/2.6,2)),k=Math.exp(-Math.pow((m-p[v])/3.6,2)),V=Math.exp(-Math.pow((m-d[v])/2,2)),be=l[v]>1.5&&m>p[v]&&m<d[v]?vo(p[v],p[v]+3,m)*(1-vo(d[v]-2.5,d[v],m))*Math.min(1,l[v]/16):0,K=vo(a[v]-4,a[v]+6,m)*(1-vo(c[v]-2,p[v]+4,m)),ue=m>d[v]?Math.exp(-(m-d[v])/24):0,Z=.5+.5*Math.sin(v*.14+m*.19)*Math.cos(v*.08-m*.11),te=.8+.4*(g()*.65+g()*.35),ge=Math.min(1,(E*.82+B*.78+k*1.05+V*.42)*te),b=Math.min(1,(A*.52+I*.38+P*.46+be*.55+K*.16)*te),Te=ue*(.28+.25*Z)*te,W=Math.min(1,b*.9+Te*.7),we=Math.min(1,ge*.92),Ee=14+W*141+we*81,D=15+W*120+we*99,re=31+W*214+we*-1,R=Math.min(1,ge*.9+b*.56+Te*.34);i[x]=Mo(Ee),i[x+1]=Mo(D),i[x+2]=Mo(re),i[x+3]=Mo(R*C*255)}}return s.putImageData(n,0,0),tn(o,{wrapS:$n,wrapT:$n,anisotropy:4,colorSpace:Wn})}function f0(e=128){const{canvas:t,ctx:o}=en(e,e),s=o.createImageData(e,e),n=s.data,i=(e-1)/2,a=1/(e*.48);for(let r=0;r<e;r++){const u=r-i;for(let f=0;f<e;f++){const c=f-i,p=Math.sqrt(c*c+u*u)*a;let d=0;if(p<1){const h=Math.exp(-p*p*18),g=Math.pow(1-p,2.4)*.65,m=1-vo(.84,1,p);d=Math.min(1,(h+g)*m)}const l=(r*e+f)*4;n[l]=255,n[l+1]=255,n[l+2]=255,n[l+3]=Mo(d*255)}}return o.putImageData(s,0,0),tn(t,{wrapS:$n,wrapT:$n,anisotropy:4,colorSpace:Wn})}function m0(){const t=c0(512);return{brushedNormal:d0(t,512),brushedRoughness:u0(t,512),circuitBump:p0(512),octSlice:h0(512,256),particle:f0(128)}}function g0(){const e=m0(),t=l0();return{...e,panelTextures:t,dispose(){e.brushedNormal.dispose(),e.brushedRoughness.dispose(),e.circuitBump.dispose(),e.octSlice.dispose(),e.particle.dispose();for(const o of Object.values(t))o.dispose()}}}const ui=.76,pi=.91,Ta=45,v0=30,as=.022;function vr(e){return e<0?0:e>1?1:e}function No(e,t,o){const s=vr((o-e)/(t-e));return s*s*(3-2*s)}function pt(e,t,o){return e+(t-e)*o}function Ca(e,t,o){return{x:pt(e.x,t.x,o),y:pt(e.y,t.y,o),z:pt(e.z,t.z,o),lookX:pt(e.lookX,t.lookX,o),lookY:pt(e.lookY,t.lookY,o),lookZ:pt(e.lookZ,t.lookZ,o)}}function Cn(){return new Promise(e=>{if(typeof document<"u"&&document.hidden){window.setTimeout(e,0);return}window.requestAnimationFrame(()=>e())})}class Pa{constructor(t,o={}){De(this,"canvas");De(this,"callbacks");De(this,"scene",new Ra);De(this,"camera",new $r(42,1,.1,80));De(this,"raycaster",new zr);De(this,"pointerNdc",new L);De(this,"pointer",{x:0,y:0,smoothX:0,smoothY:0,active:!1});De(this,"renderer",null);De(this,"composer",null);De(this,"renderPass",null);De(this,"bloomPass",null);De(this,"outputPass",null);De(this,"studioRig",null);De(this,"textures",null);De(this,"assemblies",[]);De(this,"galleryAssembly",null);De(this,"progress",0);De(this,"elapsedTime",0);De(this,"lastTimestamp",0);De(this,"rafId",0);De(this,"paused",!1);De(this,"disposed",!1);De(this,"initialized",!1);De(this,"isMobile",!1);De(this,"bloomEnabled",!0);De(this,"currentFps",60);De(this,"frameDeltas",[]);De(this,"pointerHoveredIndex",-1);De(this,"pointerHoveredProjectId",null);De(this,"uiHoveredIndex",-1);De(this,"cameraPosTarget",new tt(0,.08,6.8));De(this,"cameraLookTarget",new tt(0,0,0));De(this,"cameraLookCurrent",new tt(0,0,0));De(this,"handleMouseMove",t=>{this.onPointerSurfaceMove(t.clientX,t.clientY)});De(this,"handlePointerMove",t=>{this.onPointerSurfaceMove(t.clientX,t.clientY)});De(this,"handlePointerLeave",()=>{this.clearPointerHover()});De(this,"handleCanvasClick",t=>{var s,n;if(this.disposed||!this.galleryAssembly||this.progress<ui||this.progress>pi)return;const o=this.pickGalleryPanel(t.clientX,t.clientY);o&&((n=(s=this.callbacks).onPanelSelect)==null||n.call(s,o.projectId))});this.canvas=t,this.callbacks=o,this.isMobile=typeof window<"u"&&window.innerWidth<768,this.camera.position.set(0,this.isMobile?.15:.16,this.isMobile?6.4:6),this.camera.lookAt(0,0,0)}static isWebGLAvailable(){try{const t=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(t.getContext("webgl2")||t.getContext("webgl")))}catch{return!1}}async init(){var g,m,y,v,w,M,C,x,E,A;if(this.initialized||this.disposed)return;const t=Math.max(1,this.canvas.clientWidth||window.innerWidth),o=Math.max(1,this.canvas.clientHeight||window.innerHeight);this.isMobile=window.innerWidth<768,Ea.enabled=!0;const s=new Hr({canvas:this.canvas,antialias:!0,powerPreference:"high-performance",alpha:!1});s.outputColorSpace=Wn,s.toneMapping=xa,s.toneMappingExposure=1.12;const n=Math.min(window.devicePixelRatio||1,2);if(s.setPixelRatio(n),s.setSize(t,o,!1),s.shadowMap.enabled=!0,s.shadowMap.type=Xr,this.renderer=s,(m=(g=this.callbacks).onLoadProgress)==null||m.call(g,15,"Renderer"),await Cn(),this.disposed||(this.studioRig=qc(s,this.scene),(v=(y=this.callbacks).onLoadProgress)==null||v.call(y,40,"Studio PMREM"),await Cn(),this.disposed)||(this.textures=g0(),(M=(w=this.callbacks).onLoadProgress)==null||M.call(w,65,"Procedural PBR & Gallery Plates"),await Cn(),this.disposed))return;const i=Pc(this.textures),a=Fc(this.textures),r=sc(this.textures),u=Vc(this.textures),f=pc(this.textures),c=gc(this.textures);this.galleryAssembly=f,this.assemblies=[i,a,r,u,f,c];for(const I of this.assemblies)this.scene.add(I.group);const p=new Zl(s);p.setPixelRatio(n),p.setSize(t,o);const d=new ec(this.scene,this.camera),l=new Ts(new L(t,o),.24,.42,.88),h=new Kl;if(p.addPass(d),p.addPass(l),p.addPass(h),this.composer=p,this.renderPass=d,this.bloomPass=l,this.outputPass=h,this.canvas.addEventListener("mousemove",this.handleMouseMove,{passive:!0}),this.canvas.addEventListener("pointermove",this.handlePointerMove,{passive:!0}),this.canvas.addEventListener("pointerleave",this.handlePointerLeave),this.canvas.addEventListener("click",this.handleCanvasClick),(x=(C=this.callbacks).onLoadProgress)==null||x.call(C,85,"3D Assemblies"),await Cn(),!this.disposed){this.resize(),this.updateCamera(this.progress,this.isMobile,1),this.studioRig.updateAtmosphere(this.scene,this.progress);for(const I of this.assemblies)I.update(this.progress,0,this.pointer,this.isMobile);this.renderFrame(),this.initialized=!0,(A=(E=this.callbacks).onLoadProgress)==null||A.call(E,100,"Ready"),this.paused||this.startLoop()}}setProgress(t){const o=vr(Number.isFinite(t)?t:0);this.progress=o,(o<ui||o>pi)&&this.clearPointerHover()}setPointer(t,o,s){this.pointer.x=Number.isFinite(t)?Math.max(-1,Math.min(1,t)):0,this.pointer.y=Number.isFinite(o)?Math.max(-1,Math.min(1,o)):0,this.pointer.active=s}setHoveredPanelFromUI(t){if(this.uiHoveredIndex=t,!this.galleryAssembly)return;const o=t>=0?t:this.pointerHoveredIndex;this.galleryAssembly.setHoveredIndex(o)}resize(){if(this.disposed||!this.renderer)return;const t=Math.max(1,this.canvas.clientWidth||window.innerWidth),o=Math.max(1,this.canvas.clientHeight||window.innerHeight);this.isMobile=window.innerWidth<768,this.camera.aspect=t/o,this.camera.fov=this.isMobile?48:42,this.camera.updateProjectionMatrix();const s=this.bloomEnabled?Math.min(window.devicePixelRatio||1,2):1;this.renderer.setPixelRatio(s),this.renderer.setSize(t,o,!1),this.composer&&(this.composer.setPixelRatio(s),this.composer.setSize(t,o)),this.bloomPass&&this.bloomPass.setSize(t,o)}setPaused(t){if(this.paused=t,t){this.rafId!==0&&(window.cancelAnimationFrame(this.rafId),this.rafId=0);return}this.initialized&&!this.disposed&&this.rafId===0&&(this.lastTimestamp=performance.now(),this.startLoop())}getFPS(){return this.currentFps}dispose(){var t,o,s,n,i,a,r;if(!this.disposed){this.disposed=!0,this.rafId!==0&&(window.cancelAnimationFrame(this.rafId),this.rafId=0),this.canvas.removeEventListener("mousemove",this.handleMouseMove),this.canvas.removeEventListener("pointermove",this.handlePointerMove),this.canvas.removeEventListener("pointerleave",this.handlePointerLeave),this.canvas.removeEventListener("click",this.handleCanvasClick),this.canvas.style.cursor="";for(const u of this.assemblies)this.scene.remove(u.group),u.dispose();this.assemblies=[],this.galleryAssembly=null,(t=this.studioRig)==null||t.dispose(),this.studioRig=null,(o=this.textures)==null||o.dispose(),this.textures=null,(s=this.renderPass)==null||s.dispose(),(n=this.bloomPass)==null||n.dispose(),(i=this.outputPass)==null||i.dispose(),(a=this.composer)==null||a.dispose(),this.renderPass=null,this.bloomPass=null,this.outputPass=null,this.composer=null,(r=this.renderer)==null||r.dispose(),this.renderer=null}}startLoop(){this.lastTimestamp=performance.now();const t=o=>{if(this.disposed||this.paused){this.rafId=0;return}const s=Math.max(1,o-this.lastTimestamp);this.lastTimestamp=o;const n=Math.min(s/1e3,.05);this.elapsedTime+=n,this.recordPerformanceSample(s),this.stepSimulation(n),this.renderFrame(),this.rafId=window.requestAnimationFrame(t)};this.rafId=window.requestAnimationFrame(t)}recordPerformanceSample(t){if(t>250)return;this.frameDeltas.push(t),this.frameDeltas.length>Ta&&this.frameDeltas.shift();let o=0;for(let n=0;n<this.frameDeltas.length;n++)o+=this.frameDeltas[n];const s=o/this.frameDeltas.length;this.currentFps=s>0?Math.min(144,Math.round(1e3/s)):60,this.bloomEnabled&&this.frameDeltas.length>=Ta&&s>v0&&(this.bloomEnabled=!1,this.bloomPass&&(this.bloomPass.enabled=!1),this.renderer&&this.renderer.setPixelRatio(1),this.composer&&this.composer.setPixelRatio(1))}stepSimulation(t){var a,r;const o=1-Math.exp(-t*7.5),s=this.pointer.active?this.pointer.x:0,n=this.pointer.active?this.pointer.y:0;this.pointer.smoothX=pt(this.pointer.smoothX,s,o),this.pointer.smoothY=pt(this.pointer.smoothY,n,o),(a=this.studioRig)==null||a.updatePointer(this.pointer.smoothX,this.pointer.smoothY),(r=this.studioRig)==null||r.updateAtmosphere(this.scene,this.progress);const i=1-Math.exp(-t*8.5);this.updateCamera(this.progress,this.isMobile,i);for(let u=0;u<this.assemblies.length;u++)this.assemblies[u].update(this.progress,this.elapsedTime,this.pointer,this.isMobile)}renderFrame(){this.renderer&&(this.bloomEnabled&&this.composer?this.composer.render():this.renderer.render(this.scene,this.camera))}evaluateScenePose(t,o){const s=()=>({x:0,y:(o?.15:.12)+Math.sin(this.elapsedTime*.45)*.025,z:o?6.4:6.85,lookX:0,lookY:o?.08:.04,lookZ:0}),n=()=>{const c=No(.3,.46,t);return{x:pt(-.6,.5,c),y:o?pt(.45,.72,c):pt(-.35,.25,c),z:o?pt(6.7,6.3,c):pt(6.2,5.85,c),lookX:o?0:-.1,lookY:o?-.16:.04,lookZ:0}},i=()=>{const c=No(.46,.61,t);return{x:0,y:.05,z:o?pt(8.4,8.1,c):pt(7.25,7.05,c),lookX:0,lookY:o?.05:0,lookZ:0}},a=()=>{const c=No(.61,.75,t);return{x:o?pt(.24,-.18,c):0,y:o?2.15:2.25,z:o?9.5:7.3,lookX:o?0:-.58,lookY:o?-.42:-.22,lookZ:0}},r=()=>{const c=No(.75,.9,t);return{x:Math.sin((1-c)*Math.PI*.5)*.45,y:pt(-.12,.22,c),z:o?pt(8.4,8.8,c):pt(7.1,7.6,c),lookX:0,lookY:o?-.3:-.26,lookZ:0}},u=()=>{const c=No(.9,1,t);return{x:0,y:o?1.55:pt(1.05,.62,c),z:o?7.5:pt(6,5.4,c),lookX:0,lookY:o?-.35:-.02,lookZ:0}},f=[{end:.3,evalFn:s},{end:.46,evalFn:n},{end:.61,evalFn:i},{end:.75,evalFn:a},{end:.9,evalFn:r},{end:1.01,evalFn:u}];for(let c=0;c<f.length;c++){const p=f[c];if(t<=p.end){let d=p.evalFn();if(c<f.length-1&&t>p.end-as){const l=No(p.end-as,p.end+as,t);d=Ca(d,f[c+1].evalFn(),l)}else if(c>0){const l=f[c-1].end;if(t<l+as){const h=No(l-as,l+as,t);d=Ca(f[c-1].evalFn(),d,h)}}return d}}return u()}updateCamera(t,o,s=1){const n=this.evaluateScenePose(t,o),i=this.pointer.smoothX*.16,a=this.pointer.smoothY*.1;this.cameraPosTarget.set(n.x+i,n.y+a,n.z),this.cameraLookTarget.set(n.lookX,n.lookY,n.lookZ),s>=1?(this.camera.position.copy(this.cameraPosTarget),this.cameraLookCurrent.copy(this.cameraLookTarget)):(this.camera.position.lerp(this.cameraPosTarget,s),this.cameraLookCurrent.lerp(this.cameraLookTarget,s)),this.camera.lookAt(this.cameraLookCurrent)}pickGalleryPanel(t,o){if(!this.galleryAssembly)return null;const s=this.canvas.getBoundingClientRect();if(s.width<=0||s.height<=0)return null;this.pointerNdc.x=(t-s.left)/s.width*2-1,this.pointerNdc.y=-((o-s.top)/s.height)*2+1,this.raycaster.setFromCamera(this.pointerNdc,this.camera);const n=this.galleryAssembly.getInteractiveMeshes(),i=this.raycaster.intersectObjects(n,!1);if(i.length===0)return null;const a=i[0].object.userData;return typeof a.projectId!="string"||typeof a.panelIndex!="number"?null:{projectId:a.projectId,panelIndex:a.panelIndex}}onPointerSurfaceMove(t,o){var n,i;if(this.disposed||!this.galleryAssembly)return;if(this.progress<ui||this.progress>pi){this.clearPointerHover();return}const s=this.pickGalleryPanel(t,o);if(s){this.canvas.style.cursor="pointer",(s.panelIndex!==this.pointerHoveredIndex||s.projectId!==this.pointerHoveredProjectId)&&(this.pointerHoveredIndex=s.panelIndex,this.pointerHoveredProjectId=s.projectId,this.galleryAssembly.setHoveredIndex(s.panelIndex),(i=(n=this.callbacks).onPanelHover)==null||i.call(n,s.projectId,s.panelIndex));return}this.clearPointerHover()}clearPointerHover(){var t,o,s;this.canvas.style.cursor!==""&&(this.canvas.style.cursor=""),(this.pointerHoveredIndex!==-1||this.pointerHoveredProjectId!==null)&&(this.pointerHoveredIndex=-1,this.pointerHoveredProjectId=null,(t=this.galleryAssembly)==null||t.setHoveredIndex(this.uiHoveredIndex),(s=(o=this.callbacks).onPanelHover)==null||s.call(o,null,-1))}}Mr.registerPlugin(Ce);const y0=2*Math.PI*52;function Pn(e,t){const o=Math.max(0,Math.min(100,Math.round(e))),s=document.getElementById("loader-percent"),n=document.getElementById("loader-label"),i=document.getElementById("loader-arc");if(s&&(s.textContent=String(o).padStart(3,"0")),n&&(n.textContent=t),i){const a=y0*(1-o/100);i.setAttribute("stroke-dashoffset",a.toFixed(2))}}function ka(){const e=document.getElementById("loader");e&&e.classList.add("is-loaded")}function b0(e){for(let t=0;t<_t.length;t++){const o=_t[t];if(e>=o.start&&(e<o.end||t===_t.length-1))return t}return 0}async function w0(){var B;const e=document.documentElement,t=document.getElementById("film-stage"),o=document.getElementById("film-hud"),s=document.getElementById("film-fallback"),n=document.getElementById("webgl-canvas"),i=document.getElementById("cv"),a=document.getElementById("project-modal-root"),r=document.getElementById("site-chrome");if(!t||!o||!s||!i||!a){ka();return}const f=window.matchMedia("(prefers-reduced-motion: reduce)").matches,c=Pa.isWebGLAvailable(),p=!f&&c&&n!==null;f&&e.classList.add("reduced-motion"),c||e.classList.add("no-webgl");let d=0,l=-1,h=null,g=!1,m=null;const y=Sl(a);_l(o,s,k=>y.open(k),k=>{l=k,m==null||m.setHoveredPanelFromUI(k),Gs(d,l)}),Yl(i),pl(i,k=>y.open(k));const v=document.getElementById("skip-to-cv"),w=document.getElementById("back-to-film"),M=document.getElementById("print-cv-top"),C=document.getElementById("replay-film-btn"),x=()=>{i.scrollIntoView({behavior:f?"auto":"smooth",block:"start"})},E=()=>{window.scrollTo({top:0,behavior:f?"auto":"smooth"})},A=async()=>{await Promise.all(Array.from(document.images).map(k=>(k.loading="eager",k.complete?typeof k.decode=="function"?k.decode().catch(()=>{}):Promise.resolve():new Promise(V=>{k.addEventListener("load",()=>{typeof k.decode=="function"?k.decode().catch(()=>{}).finally(V):V()},{once:!0}),k.addEventListener("error",()=>V(),{once:!0})}))))};v==null||v.addEventListener("click",x),w==null||w.addEventListener("click",E),C==null||C.addEventListener("click",E),M==null||M.addEventListener("click",async()=>{await A(),window.print()}),i.addEventListener("click",k=>{const V=k.target;V instanceof Element&&V.closest(".print-cv-btn")&&A()},{capture:!0}),window.addEventListener("beforeprint",()=>{A()}),window.addEventListener("afterprint",()=>Ce.refresh()),window.matchMedia("print").addEventListener("change",k=>{k.matches||Ce.refresh()}),Pn(12,"Loading typography…");const I=((B=document.fonts)==null?void 0:B.ready)??Promise.resolve();if(p&&n){m=new Pa(n,{onLoadProgress:(k,V)=>{Pn(Math.max(15,k),V)},onPanelSelect:k=>{y.open(k)},onPanelHover:(k,V)=>{h=k,l=V,Gs(d,l)}});try{await Promise.all([m.init(),I])}catch{m.dispose(),m=null,e.classList.add("no-webgl")}}else await I,Pn(100,"Ready");if(window.__PORTFOLIO_STATE__=()=>({progress:d,activeScene:b0(d),fps:m?m.getFPS():60,webglActive:m!==null,reducedMotion:f,paused:g,hoveredPanel:h}),Gs(0,-1),m){m.setProgress(0);const k=ue=>{if(!m||g)return;const Z=ue.clientX/Math.max(1,window.innerWidth)*2-1,te=-(ue.clientY/Math.max(1,window.innerHeight)*2-1);m.setPointer(Z,te,!0)},V=()=>{m==null||m.setPointer(0,0,!1)};window.addEventListener("pointermove",k,{passive:!0}),window.addEventListener("pointerleave",V,{passive:!0}),Ce.create({trigger:t,start:"top top",end:"bottom bottom",scrub:.75,onUpdate:ue=>{d=ue.progress,m==null||m.setProgress(d),Gs(d,l)}}),new IntersectionObserver(ue=>{for(const Z of ue){const te=!Z.isIntersecting;g=te,m==null||m.setPaused(te)}},{threshold:.01}).observe(t);let K=0;window.addEventListener("resize",()=>{K&&cancelAnimationFrame(K),K=requestAnimationFrame(()=>{m==null||m.resize(),Ce.refresh()})})}new IntersectionObserver(k=>{for(const V of k)e.classList.toggle("cv-active",V.isIntersecting),r==null||r.classList.toggle("is-cv-mode",V.isIntersecting)},{rootMargin:"-2% 0px -75% 0px",threshold:0}).observe(i),requestAnimationFrame(()=>{Pn(100,"Ready"),ka(),Ce.refresh()})}w0();
