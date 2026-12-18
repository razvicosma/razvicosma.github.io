var Ga=Object.defineProperty;var Na=(e,t,s)=>t in e?Ga(e,t,{enumerable:!0,configurable:!0,writable:!0,value:s}):e[t]=s;var be=(e,t,s)=>Na(e,typeof t!="symbol"?t+"":t,s);import{g as Hr}from"./vendor-gsap-DdEiTQuA.js";import{M as de,O as Ua,B as ss,F as Hn,S as _t,U as Wn,V as B,W as Rn,H as Dn,N as za,C as $a,R as Ha,a as Wr,b as Wa,L as Xa,c as Ya,d as Va,A as Xr,e as ja,f as qa,g as Qa,h as G,i as dt,j as Do,k as Xn,G as pt,l as tn,m as Re,T as Co,n as Yn,o as to,I as Vt,p as Ko,q as fo,r as Za,s as Ja,t as Rt,P as Fo,D as eo,u as So,E as Et,v as Yr,w as vi,x as Ai,y as ps,z as rn,J as ii,K as Xi,Q as Yi,X as Vr,Y as jr,Z as Ka,_ as Vi,$ as ji,a0 as el,a1 as qr,a2 as tl,a3 as ol,a4 as sl,a5 as Qr,a6 as ei,a7 as Ei,a8 as Ii,a9 as nl,aa as il,ab as rl,ac as nn,ad as xs,ae as Vn,af as al,ag as ll,ah as cl,ai as dl}from"./vendor-three-Bp48-0hj.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))o(n);new MutationObserver(n=>{for(const i of n)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function s(n){const i={};return n.integrity&&(i.integrity=n.integrity),n.referrerPolicy&&(i.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?i.credentials="include":n.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function o(n){if(n.ep)return;n.ep=!0;const i=s(n);fetch(n.href,i)}})();function ul(e,t){for(var s=0;s<t.length;s++){var o=t[s];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(e,o.key,o)}}function pl(e,t,s){return t&&ul(e.prototype,t),e}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Dt,Fn,Yt,Lo,Bo,ws,Zr,Wo,Ms,Jr,ko,po,Kr,ea=function(){return Dt||typeof window<"u"&&(Dt=window.gsap)&&Dt.registerPlugin&&Dt},ta=1,bs=[],ze=[],Mo=[],Xs=Date.now,yi=function(t,s){return s},hl=function(){var t=Ms.core,s=t.bridge||{},o=t._scrollers,n=t._proxies;o.push.apply(o,ze),n.push.apply(n,Mo),ze=o,Mo=n,yi=function(r,a){return s[r](a)}},Oo=function(t,s){return~Mo.indexOf(t)&&Mo[Mo.indexOf(t)+1][s]},Ys=function(t){return!!~Jr.indexOf(t)},Nt=function(t,s,o,n,i){return t.addEventListener(s,o,{passive:n!==!1,capture:!!i})},Gt=function(t,s,o,n){return t.removeEventListener(s,o,!!n)},an="scrollLeft",ln="scrollTop",bi=function(){return ko&&ko.isPressed||ze.cache++},jn=function(t,s){var o=function n(i){if(i||i===0){ta&&Yt.history.scrollRestoration!=="manual"&&(Yt.history.scrollRestoration="manual");var r=ko&&ko.isPressed;i=n.v=Math.round(i)||(ko&&ko.iOS?1:0),t(i),n.cacheID=ze.cache,r&&yi("ss",i)}else(s||ze.cache!==n.cacheID||yi("ref"))&&(n.cacheID=ze.cache,n.v=t());return n.v+n.offset};return o.offset=0,t&&o},Ht={s:an,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:jn(function(e){return arguments.length?Yt.scrollTo(e,Ct.sc()):Yt.pageXOffset||Lo[an]||Bo[an]||ws[an]||0})},Ct={s:ln,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Ht,sc:jn(function(e){return arguments.length?Yt.scrollTo(Ht.sc(),e):Yt.pageYOffset||Lo[ln]||Bo[ln]||ws[ln]||0})},Xt=function(t,s){return(s&&s._ctx&&s._ctx.selector||Dt.utils.toArray)(t)[0]||(typeof t=="string"&&Dt.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},fl=function(t,s){for(var o=s.length;o--;)if(s[o]===t||s[o].contains(t))return!0;return!1},Uo=function(t,s){var o=s.s,n=s.sc;Ys(t)&&(t=Lo.scrollingElement||Bo);var i=ze.indexOf(t),r=n===Ct.sc?1:2;!~i&&(i=ze.push(t)-1),ze[i+r]||Nt(t,"scroll",bi);var a=ze[i+r],d=a||(ze[i+r]=jn(Oo(t,o),!0)||(Ys(t)?n:jn(function(f){return arguments.length?t[o]=f:t[o]})));return d.target=t,a||(d.smooth=Dt.getProperty(t,"scrollBehavior")==="smooth"),d},wi=function(t,s,o){var n=t,i=t,r=Xs(),a=r,d=s||50,f=Math.max(500,d*3),h=function(u,m){var v=Xs();m||v-r>d?(i=n,n=u,a=r,r=v):o?n+=u:n=i+(u-i)/(v-a)*(r-a)},c=function(){i=n=o?0:n,a=r=0},p=function(u){var m=a,v=i,y=Xs();return(u||u===0)&&u!==n&&h(u),r===a||y-a>f?0:(n+(o?v:-v))/((o?y:r)-m)*1e3};return{update:h,reset:c,getVelocity:p}},Rs=function(t,s){return s&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},qi=function(t){var s=Math.max.apply(Math,t),o=Math.min.apply(Math,t);return Math.abs(s)>=Math.abs(o)?s:o},oa=function(){Ms=Dt.core.globals().ScrollTrigger,Ms&&Ms.core&&hl()},sa=function(t){return Dt=t||ea(),!Fn&&Dt&&typeof document<"u"&&document.body&&(Yt=window,Lo=document,Bo=Lo.documentElement,ws=Lo.body,Jr=[Yt,Lo,Bo,ws],Dt.utils.clamp,Kr=Dt.core.context||function(){},Wo="onpointerenter"in ws?"pointer":"mouse",Zr=Mt.isTouch=Yt.matchMedia&&Yt.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Yt||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,po=Mt.eventTypes=("ontouchstart"in Bo?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Bo?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return ta=0},500),Fn=1),Ms||oa(),Fn};Ht.op=Ct;ze.cache=0;var Mt=(function(){function e(s){this.init(s)}var t=e.prototype;return t.init=function(o){Fn||sa(Dt)||console.warn("Please gsap.registerPlugin(Observer)"),Ms||oa();var n=o.tolerance,i=o.dragMinimum,r=o.type,a=o.target,d=o.lineHeight,f=o.debounce,h=o.preventDefault,c=o.onStop,p=o.onStopDelay,l=o.ignore,u=o.wheelSpeed,m=o.event,v=o.onDragStart,y=o.onDragEnd,w=o.onDrag,b=o.onPress,M=o.onRelease,T=o.onRight,x=o.onLeft,C=o.onUp,A=o.onDown,E=o.onChangeX,k=o.onChangeY,U=o.onChange,D=o.onToggleX,H=o.onToggleY,K=o.onHover,oe=o.onHoverEnd,Ee=o.onMove,se=o.ignoreCheck,Z=o.isNormalizer,we=o.onGestureStart,g=o.onGestureEnd,_=o.onWheel,ee=o.onEnable,ue=o.onDisable,Ae=o.onClick,J=o.scrollSpeed,Ce=o.capture,q=o.allowClicks,pe=o.lockAxis,Pe=o.onLockAxis;this.target=a=Xt(a)||Bo,this.vars=o,l&&(l=Dt.utils.toArray(l)),n=n||1e-9,i=i||0,u=u||1,J=J||1,r=r||"wheel,touch,pointer",f=f!==!1,d||(d=parseFloat(Yt.getComputedStyle(ws).lineHeight)||22);var qe,z,W,V,fe,he,$,S=this,R=0,me=0,$e=o.passive||!h&&o.passive!==!1,L=Uo(a,Ht),Be=Uo(a,Ct),re=L(),Oe=Be(),Me=~r.indexOf("touch")&&!~r.indexOf("pointer")&&po[0]==="pointerdown",We=Ys(a),ne=a.ownerDocument||Lo,ye=[0,0,0],ke=[0,0,0],ge=0,ut=function(){return ge=Xs()},te=function(N,ae){return(S.event=N)&&l&&fl(N.target,l)||ae&&Me&&N.pointerType!=="touch"||se&&se(N,ae)},ht=function(){S._vx.reset(),S._vy.reset(),z.pause(),c&&c(S)},tt=function(){var N=S.deltaX=qi(ye),ae=S.deltaY=qi(ke),F=Math.abs(N)>=n,ce=Math.abs(ae)>=n;U&&(F||ce)&&U(S,N,ae,ye,ke),F&&(T&&S.deltaX>0&&T(S),x&&S.deltaX<0&&x(S),E&&E(S),D&&S.deltaX<0!=R<0&&D(S),R=S.deltaX,ye[0]=ye[1]=ye[2]=0),ce&&(A&&S.deltaY>0&&A(S),C&&S.deltaY<0&&C(S),k&&k(S),H&&S.deltaY<0!=me<0&&H(S),me=S.deltaY,ke[0]=ke[1]=ke[2]=0),(V||W)&&(Ee&&Ee(S),W&&(v&&W===1&&v(S),w&&w(S),W=0),V=!1),he&&!(he=!1)&&Pe&&Pe(S),fe&&(_(S),fe=!1),qe=0},rt=function(N,ae,F){ye[F]+=N,ke[F]+=ae,S._vx.update(N),S._vy.update(ae),f?qe||(qe=requestAnimationFrame(tt)):tt()},Xe=function(N,ae){pe&&!$&&(S.axis=$=Math.abs(N)>Math.abs(ae)?"x":"y",he=!0),$!=="y"&&(ye[2]+=N,S._vx.update(N,!0)),$!=="x"&&(ke[2]+=ae,S._vy.update(ae,!0)),f?qe||(qe=requestAnimationFrame(tt)):tt()},je=function(N){if(!te(N,1)){N=Rs(N,h);var ae=N.clientX,F=N.clientY,ce=ae-S.x,X=F-S.y,le=S.isDragging;S.x=ae,S.y=F,(le||(ce||X)&&(Math.abs(S.startX-ae)>=i||Math.abs(S.startY-F)>=i))&&(W||(W=le?2:1),le||(S.isDragging=!0),Xe(ce,X))}},Je=S.onPress=function(I){te(I,1)||I&&I.button||(S.axis=$=null,z.pause(),S.isPressed=!0,I=Rs(I),R=me=0,S.startX=S.x=I.clientX,S.startY=S.y=I.clientY,S._vx.reset(),S._vy.reset(),Nt(Z?a:ne,po[1],je,$e,!0),S.deltaX=S.deltaY=0,b&&b(S))},Q=S.onRelease=function(I){if(!te(I,1)){Gt(Z?a:ne,po[1],je,!0);var N=!isNaN(S.y-S.startY),ae=S.isDragging,F=ae&&(Math.abs(S.x-S.startX)>3||Math.abs(S.y-S.startY)>3),ce=Rs(I);!F&&N&&(S._vx.reset(),S._vy.reset(),h&&q&&Dt.delayedCall(.08,function(){if(Xs()-ge>300&&!I.defaultPrevented){if(I.target.click)I.target.click();else if(ne.createEvent){var X=ne.createEvent("MouseEvents");X.initMouseEvent("click",!0,!0,Yt,1,ce.screenX,ce.screenY,ce.clientX,ce.clientY,!1,!1,!1,!1,0,null),I.target.dispatchEvent(X)}}})),S.isDragging=S.isGesturing=S.isPressed=!1,c&&ae&&!Z&&z.restart(!0),W&&tt(),y&&ae&&y(S),M&&M(S,F)}},_e=function(N){return N.touches&&N.touches.length>1&&(S.isGesturing=!0)&&we(N,S.isDragging)},Y=function(){return(S.isGesturing=!1)||g(S)},Se=function(N){if(!te(N)){var ae=L(),F=Be();rt((ae-re)*J,(F-Oe)*J,1),re=ae,Oe=F,c&&z.restart(!0)}},ve=function(N){if(!te(N)){N=Rs(N,h),_&&(fe=!0);var ae=(N.deltaMode===1?d:N.deltaMode===2?Yt.innerHeight:1)*u;rt(N.deltaX*ae,N.deltaY*ae,0),c&&!Z&&z.restart(!0)}},De=function(N){if(!te(N)){var ae=N.clientX,F=N.clientY,ce=ae-S.x,X=F-S.y;S.x=ae,S.y=F,V=!0,c&&z.restart(!0),(ce||X)&&Xe(ce,X)}},ie=function(N){S.event=N,K(S)},He=function(N){S.event=N,oe(S)},Ie=function(N){return te(N)||Rs(N,h)&&Ae(S)};z=S._dc=Dt.delayedCall(p||.25,ht).pause(),S.deltaX=S.deltaY=0,S._vx=wi(0,50,!0),S._vy=wi(0,50,!0),S.scrollX=L,S.scrollY=Be,S.isDragging=S.isGesturing=S.isPressed=!1,Kr(this),S.enable=function(I){return S.isEnabled||(Nt(We?ne:a,"scroll",bi),r.indexOf("scroll")>=0&&Nt(We?ne:a,"scroll",Se,$e,Ce),r.indexOf("wheel")>=0&&Nt(a,"wheel",ve,$e,Ce),(r.indexOf("touch")>=0&&Zr||r.indexOf("pointer")>=0)&&(Nt(a,po[0],Je,$e,Ce),Nt(ne,po[2],Q),Nt(ne,po[3],Q),q&&Nt(a,"click",ut,!0,!0),Ae&&Nt(a,"click",Ie),we&&Nt(ne,"gesturestart",_e),g&&Nt(ne,"gestureend",Y),K&&Nt(a,Wo+"enter",ie),oe&&Nt(a,Wo+"leave",He),Ee&&Nt(a,Wo+"move",De)),S.isEnabled=!0,S.isDragging=S.isGesturing=S.isPressed=V=W=!1,S._vx.reset(),S._vy.reset(),re=L(),Oe=Be(),I&&I.type&&Je(I),ee&&ee(S)),S},S.disable=function(){S.isEnabled&&(bs.filter(function(I){return I!==S&&Ys(I.target)}).length||Gt(We?ne:a,"scroll",bi),S.isPressed&&(S._vx.reset(),S._vy.reset(),Gt(Z?a:ne,po[1],je,!0)),Gt(We?ne:a,"scroll",Se,Ce),Gt(a,"wheel",ve,Ce),Gt(a,po[0],Je,Ce),Gt(ne,po[2],Q),Gt(ne,po[3],Q),Gt(a,"click",ut,!0),Gt(a,"click",Ie),Gt(ne,"gesturestart",_e),Gt(ne,"gestureend",Y),Gt(a,Wo+"enter",ie),Gt(a,Wo+"leave",He),Gt(a,Wo+"move",De),S.isEnabled=S.isPressed=S.isDragging=!1,ue&&ue(S))},S.kill=S.revert=function(){S.disable();var I=bs.indexOf(S);I>=0&&bs.splice(I,1),ko===S&&(ko=0)},bs.push(S),Z&&Ys(a)&&(ko=S),S.enable(m)},pl(e,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),e})();Mt.version="3.15.1";Mt.create=function(e){return new Mt(e)};Mt.register=sa;Mt.getAll=function(){return bs.slice()};Mt.getById=function(e){return bs.filter(function(t){return t.vars.id===e})[0]};ea()&&Dt.registerPlugin(Mt);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var j,hs,Ue,it,Kt,nt,_i,qn,on,Vs,Gs,cn,Ft,ti,Mi,zt,Qi,Zi,fs,na,ri,ia,Ut,Si,ra,aa,Ro,Ti,Ri,Ss,Di,Go,Ci,ai,dn=1,Bt=Date.now,li=Bt(),ao=0,Ns=0,Ji=function(t,s,o){var n=Jt(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return o["_"+s+"Clamp"]=n,n?t.substr(6,t.length-7):t},Ki=function(t,s){return s&&(!Jt(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},ml=function e(){return Ns&&requestAnimationFrame(e)},er=function(){return ti=1},tr=function(){return ti=0},yo=function(t){return t},Us=function(t){return Math.round(t*1e5)/1e5||0},la=function(){return typeof window<"u"},ca=function(){return j||la()&&(j=window.gsap)&&j.registerPlugin&&j},es=function(t){return!!~_i.indexOf(t)},da=function(t){return(t==="Height"?Di:Ue["inner"+t])||Kt["client"+t]||nt["client"+t]},ua=function(t){return Oo(t,"getBoundingClientRect")||(es(t)?function(){return Nn.width=Ue.innerWidth,Nn.height=Di,Nn}:function(){return Po(t)})},gl=function(t,s,o){var n=o.d,i=o.d2,r=o.a;return(r=Oo(t,"getBoundingClientRect"))?function(){return r()[n]}:function(){return(s?da(i):t["client"+i])||0}},vl=function(t,s){return!s||~Mo.indexOf(t)?ua(t):function(){return Nn}},wo=function(t,s){var o=s.s,n=s.d2,i=s.d,r=s.a;return Math.max(0,(o="scroll"+n)&&(r=Oo(t,o))?r()-ua(t)()[i]:es(t)?(Kt[o]||nt[o])-da(n):t[o]-t["offset"+n])},un=function(t,s){for(var o=0;o<fs.length;o+=3)(!s||~s.indexOf(fs[o+1]))&&t(fs[o],fs[o+1],fs[o+2])},Jt=function(t){return typeof t=="string"},Ot=function(t){return typeof t=="function"},zs=function(t){return typeof t=="number"},Xo=function(t){return typeof t=="object"},Ds=function(t,s,o){return t&&t.progress(s?0:1)&&o&&t.pause()},ns=function(t,s,o){if(t.enabled){var n=t._ctx?t._ctx.add(function(){return s(t,o)}):s(t,o);n&&n.totalTime&&(t.callbackAnimation=n)}},is=Math.abs,pa="left",ha="top",Fi="right",Li="bottom",qo="width",Qo="height",js="Right",qs="Left",Qs="Top",Zs="Bottom",St="padding",io="margin",As="Width",Bi="Height",Tt="px",ro=function(t){return Ue.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},yl=function(t){var s=ro(t).position;t.style.position=s==="absolute"||s==="fixed"?s:"relative"},or=function(t,s){for(var o in s)o in t||(t[o]=s[o]);return t},Po=function(t,s){var o=s&&ro(t)[Mi]!=="matrix(1, 0, 0, 1, 0, 0)"&&j.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),n=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return o&&o.progress(0).kill(),n},Qn=function(t,s){var o=s.d2;return t["offset"+o]||t["client"+o]||0},fa=function(t){var s=[],o=t.labels,n=t.duration(),i;for(i in o)s.push(o[i]/n);return s},bl=function(t){return function(s){return j.utils.snap(fa(t),s)}},Oi=function(t){var s=j.utils.snap(t),o=Array.isArray(t)&&t.slice(0).sort(function(n,i){return n-i});return o?function(n,i,r){r===void 0&&(r=.001);var a;if(!i)return s(n);if(i>0){for(n-=r,a=0;a<o.length;a++)if(o[a]>=n)return o[a];return o[a-1]}else for(a=o.length,n+=r;a--;)if(o[a]<=n)return o[a];return o[0]}:function(n,i,r){r===void 0&&(r=.001);var a=s(n);return!i||Math.abs(a-n)<r||a-n<0==i<0?a:s(i<0?n-t:n+t)}},wl=function(t){return function(s,o){return Oi(fa(t))(s,o.direction)}},pn=function(t,s,o,n){return o.split(",").forEach(function(i){return t(s,i,n)})},At=function(t,s,o,n,i){return t.addEventListener(s,o,{passive:!n,capture:!!i})},xt=function(t,s,o,n){return t.removeEventListener(s,o,!!n)},hn=function(t,s,o){o=o&&o.wheelHandler,o&&(t(s,"wheel",o),t(s,"touchmove",o))},sr={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},fn={toggleActions:"play",anticipatePin:0},Zn={top:0,left:0,center:.5,bottom:1,right:1},Ln=function(t,s){if(Jt(t)){var o=t.indexOf("="),n=~o?+(t.charAt(o-1)+1)*parseFloat(t.substr(o+1)):0;~o&&(t.indexOf("%")>o&&(n*=s/100),t=t.substr(0,o-1)),t=n+(t in Zn?Zn[t]*s:~t.indexOf("%")?parseFloat(t)*s/100:parseFloat(t)||0)}return t},mn=function(t,s,o,n,i,r,a,d){var f=i.startColor,h=i.endColor,c=i.fontSize,p=i.indent,l=i.fontWeight,u=it.createElement("div"),m=es(o)||Oo(o,"pinType")==="fixed",v=t.indexOf("scroller")!==-1,y=m?nt:o.tagName==="IFRAME"?o.contentDocument.body:o,w=t.indexOf("start")!==-1,b=w?f:h,M="border-color:"+b+";font-size:"+c+";color:"+b+";font-weight:"+l+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return M+="position:"+((v||d)&&m?"fixed;":"absolute;"),(v||d||!m)&&(M+=(n===Ct?Fi:Li)+":"+(r+parseFloat(p))+"px;"),a&&(M+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),u._isStart=w,u.setAttribute("class","gsap-marker-"+t+(s?" marker-"+s:"")),u.style.cssText=M,u.innerText=s||s===0?t+"-"+s:t,y.children[0]?y.insertBefore(u,y.children[0]):y.appendChild(u),u._offset=u["offset"+n.op.d2],Bn(u,0,n,w),u},Bn=function(t,s,o,n){var i={display:"block"},r=o[n?"os2":"p2"],a=o[n?"p2":"os2"];t._isFlipped=n,i[o.a+"Percent"]=n?-100:0,i[o.a]=n?"1px":0,i["border"+r+As]=1,i["border"+a+As]=0,i[o.p]=s+"px",j.set(t,i)},Ne=[],Pi={},sn,nr=function(){return Bt()-ao>34&&(sn||(sn=requestAnimationFrame(Ao)))},rs=function(){(!Ut||!Ut.isPressed||Ut.startX>nt.clientWidth)&&(ze.cache++,Ut?sn||(sn=requestAnimationFrame(Ao)):Ao(),ao||os("scrollStart"),ao=Bt())},ci=function(){aa=Ue.innerWidth,ra=Ue.innerHeight},$s=function(t){ze.cache++,(t===!0||!Ft&&!ia&&!it.fullscreenElement&&!it.webkitFullscreenElement&&(!Si||aa!==Ue.innerWidth||Math.abs(Ue.innerHeight-ra)>Ue.innerHeight*.25))&&qn.restart(!0)},ts={},Ml=[],ma=function e(){return xt(Le,"scrollEnd",e)||jo(!0)},os=function(t){return ts[t]&&ts[t].map(function(s){return s()})||Ml},Zt=[],ga=function(t){for(var s=0;s<Zt.length;s+=5)(!t||Zt[s+4]&&Zt[s+4].query===t)&&(Zt[s].style.cssText=Zt[s+1],Zt[s].getBBox&&Zt[s].setAttribute("transform",Zt[s+2]||""),Zt[s+3].uncache=1)},va=function(){ze.cache++,ze.forEach(function(t){return Ot(t)&&(t.rec=t())})},Gi=function(t,s){var o;for(zt=0;zt<Ne.length;zt++)o=Ne[zt],o&&(!s||o._ctx===s)&&(t?o.kill(1):o.revert(!0,!0));Go=!0,s&&ga(s),s||os("revert")},ya=function(t,s){ze.cache++,(s||!$t)&&ze.forEach(function(o){return Ot(o)&&o.cacheID++&&(o.rec=0)}),Jt(t)&&(Ri=t,Ue.history.scrollRestoration!==t&&(Ue.history.scrollRestoration=t))},$t,Zo=0,ir,Sl=function(){if(ir!==Zo){var t=ir=Zo;requestAnimationFrame(function(){return t===Zo&&jo(!0)})}},ba=function(){nt.appendChild(Ss),Di=!Ut&&Ss.offsetHeight||Ue.innerHeight,nt.removeChild(Ss)},rr=function(t){return on(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(s){return s.style.display=t?"none":"block"})},jo=function(t,s){if(Kt=it.documentElement,nt=it.body,_i=[Ue,it,Kt,nt],ao&&!t&&!Go){At(Le,"scrollEnd",ma);return}ba(),$t=Le.isRefreshing=!0,Go||va();var o=os("refreshInit");na&&Le.sort(),s||Gi(),ze.forEach(function(n){Ot(n)&&(n.smooth&&(n.target.style.scrollBehavior="auto"),n(0))}),Ne.slice(0).forEach(function(n){return n.refresh()}),Go=!1,Ne.forEach(function(n){if(n._subPinOffset&&n.pin){var i=n.vars.horizontal?"offsetWidth":"offsetHeight",r=n.pin[i];n.revert(!0,1),n.adjustPinSpacing(n.pin[i]-r),n.refresh()}}),Ci=1,rr(!0),Ne.forEach(function(n){var i=wo(n.scroller,n._dir),r=n.vars.end==="max"||n._endClamp&&n.end>i,a=n._startClamp&&n.start>=i;(r||a)&&n.setPositions(a?i-1:n.start,r?Math.max(a?i:n.start+1,i):n.end,!0)}),rr(!1),Ci=0,o.forEach(function(n){return n&&n.render&&n.render(-1)}),ze.forEach(function(n){Ot(n)&&(n.smooth&&requestAnimationFrame(function(){return n.target.style.scrollBehavior="smooth"}),n.rec&&n(n.rec))}),ya(Ri,1),qn.pause(),Zo++,$t=2,Ao(2),Ne.forEach(function(n){return Ot(n.vars.onRefresh)&&n.vars.onRefresh(n)}),$t=Le.isRefreshing=!1,os("refresh")},ki=0,On=1,Js,Ao=function(t){if(t===2||!$t&&!Go){Le.isUpdating=!0,Js&&Js.update(0);var s=Ne.length,o=Bt(),n=o-li>=50,i=s&&Ne[0].scroll();if(On=ki>i?-1:1,$t||(ki=i),n&&(ao&&!ti&&o-ao>200&&(ao=0,os("scrollEnd")),Gs=li,li=o),On<0){for(zt=s;zt-- >0;)Ne[zt]&&Ne[zt].update(0,n);On=1}else for(zt=0;zt<s;zt++)Ne[zt]&&Ne[zt].update(0,n);Le.isUpdating=!1}sn=0},xi=[pa,ha,Li,Fi,io+Zs,io+js,io+Qs,io+qs,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Gn=xi.concat([qo,Qo,"boxSizing","max"+As,"max"+Bi,"position",io,St,St+Qs,St+js,St+Zs,St+qs]),Tl=function(t,s,o){Ts(o);var n=t._gsap;if(n.spacerIsNative)Ts(n.spacerState);else if(t._gsap.swappedIn){var i=s.parentNode;i&&(i.insertBefore(t,s),i.removeChild(s))}t._gsap.swappedIn=!1},di=function(t,s,o,n){if(!t._gsap.swappedIn){for(var i=xi.length,r=s.style,a=t.style,d;i--;)d=xi[i],r[d]=o[d];r.position=o.position==="absolute"?"absolute":"relative",o.display==="inline"&&(r.display="inline-block"),a[Li]=a[Fi]="auto",r.flexBasis=o.flexBasis||"auto",r.overflow="visible",r.boxSizing="border-box",r[qo]=Qn(t,Ht)+Tt,r[Qo]=Qn(t,Ct)+Tt,r[St]=a[io]=a[ha]=a[pa]="0",Ts(n),a[qo]=a["max"+As]=o[qo],a[Qo]=a["max"+Bi]=o[Qo],a[St]=o[St],t.parentNode!==s&&(t.parentNode.insertBefore(s,t),s.appendChild(t)),t._gsap.swappedIn=!0}},Cl=/([A-Z])/g,Ts=function(t){if(t){var s=t.t.style,o=t.length,n=0,i,r;for((t.t._gsap||j.core.getCache(t.t)).uncache=1;n<o;n+=2)r=t[n+1],i=t[n],r?s[i]=r:s[i]&&s.removeProperty(i.replace(Cl,"-$1").toLowerCase())}},gn=function(t){for(var s=Gn.length,o=t.style,n=[],i=0;i<s;i++)n.push(Gn[i],o[Gn[i]]);return n.t=t,n},Pl=function(t,s,o){for(var n=[],i=t.length,r=o?8:0,a;r<i;r+=2)a=t[r],n.push(a,a in s?s[a]:t[r+1]);return n.t=t.t,n},Nn={left:0,top:0},ar=function(t,s,o,n,i,r,a,d,f,h,c,p,l,u){Ot(t)&&(t=t(d)),Jt(t)&&t.substr(0,3)==="max"&&(t=p+(t.charAt(4)==="="?Ln("0"+t.substr(3),o):0));var m=l?l.time():0,v,y,w;if(l&&l.seek(0),isNaN(t)||(t=+t),zs(t))l&&(t=j.utils.mapRange(l.scrollTrigger.start,l.scrollTrigger.end,0,p,t)),a&&Bn(a,o,n,!0);else{Ot(s)&&(s=s(d));var b=(t||"0").split(" "),M,T,x,C;w=Xt(s,d)||nt,M=Po(w)||{},(!M||!M.left&&!M.top)&&ro(w).display==="none"&&(C=w.style.display,w.style.display="block",M=Po(w),C?w.style.display=C:w.style.removeProperty("display")),T=Ln(b[0],M[n.d]),x=Ln(b[1]||"0",o),t=M[n.p]-f[n.p]-h+T+i-x,a&&Bn(a,x,n,o-x<20||a._isStart&&x>20),o-=o-x}if(u&&(d[u]=t||-.001,t<0&&(t=0)),r){var A=t+o,E=r._isStart;v="scroll"+n.d2,Bn(r,A,n,E&&A>20||!E&&(c?Math.max(nt[v],Kt[v]):r.parentNode[v])<=A+1),c&&(f=Po(a),c&&(r.style[n.op.p]=f[n.op.p]-n.op.m-r._offset+Tt))}return l&&w&&(v=Po(w),l.seek(p),y=Po(w),l._caScrollDist=v[n.p]-y[n.p],t=t/l._caScrollDist*p),l&&l.seek(m),l?t:Math.round(t)},kl=/(webkit|moz|length|cssText|inset)/i,lr=function(t,s,o,n){if(t.parentNode!==s){var i=t.style,r,a;if(s===nt){t._stOrig=i.cssText,a=ro(t);for(r in a)!+r&&!kl.test(r)&&a[r]&&typeof i[r]=="string"&&r!=="0"&&(i[r]=a[r]);i.top=o,i.left=n}else i.cssText=t._stOrig;j.core.getCache(t).uncache=1,s.appendChild(t)}},wa=function(t,s,o){var n=s,i=n;return function(r){var a=Math.round(t());return a!==n&&a!==i&&Math.abs(a-n)>3&&Math.abs(a-i)>3&&(r=a,o&&o()),i=n,n=Math.round(r),n}},vn=function(t,s,o){var n={};n[s.p]="+="+o,j.set(t,n)},cr=function(t,s){var o=Uo(t,s),n="_scroll"+s.p2,i=function r(a,d,f,h,c){var p=r.tween,l=d.onComplete,u={};f=f||o();var m=wa(o,f,function(){p.kill(),r.tween=0});return c=h&&c||0,h=h||a-f,p&&p.kill(),d[n]=a,d.inherit=!1,d.modifiers=u,u[n]=function(){return m(f+h*p.ratio+c*p.ratio*p.ratio)},d.onUpdate=function(){ze.cache++,r.tween&&Ao()},d.onComplete=function(){r.tween=0,l&&l.call(p)},p=r.tween=j.to(t,d),p};return t[n]=o,o.wheelHandler=function(){return i.tween&&i.tween.kill()&&(i.tween=0)},At(t,"wheel",o.wheelHandler),Le.isTouch&&At(t,"touchmove",o.wheelHandler),i},Le=(function(){function e(s,o){hs||e.register(j)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Ti(this),this.init(s,o)}var t=e.prototype;return t.init=function(o,n){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Ns){this.update=this.refresh=this.kill=yo;return}o=or(Jt(o)||zs(o)||o.nodeType?{trigger:o}:o,fn);var i=o,r=i.onUpdate,a=i.toggleClass,d=i.id,f=i.onToggle,h=i.onRefresh,c=i.scrub,p=i.trigger,l=i.pin,u=i.pinSpacing,m=i.invalidateOnRefresh,v=i.anticipatePin,y=i.onScrubComplete,w=i.onSnapComplete,b=i.once,M=i.snap,T=i.pinReparent,x=i.pinSpacer,C=i.containerAnimation,A=i.fastScrollEnd,E=i.preventOverlaps,k=o.horizontal||o.containerAnimation&&o.horizontal!==!1?Ht:Ct,U=!c&&c!==0,D=Xt(o.scroller||Ue),H=j.core.getCache(D),K=es(D),oe=("pinType"in o?o.pinType:Oo(D,"pinType")||K&&"fixed")==="fixed",Ee=[o.onEnter,o.onLeave,o.onEnterBack,o.onLeaveBack],se=U&&o.toggleActions.split(" "),Z="markers"in o?o.markers:fn.markers,we=K?0:parseFloat(ro(D)["border"+k.p2+As])||0,g=this,_=o.onRefreshInit&&function(){return o.onRefreshInit(g)},ee=gl(D,K,k),ue=vl(D,K),Ae=0,J=0,Ce=0,q=Uo(D,k),pe,Pe,qe,z,W,V,fe,he,$,S,R,me,$e,L,Be,re,Oe,Me,We,ne,ye,ke,ge,ut,te,ht,tt,rt,Xe,je,Je,Q,_e,Y,Se,ve,De,ie,He;if(g._startClamp=g._endClamp=!1,g._dir=k,v*=45,g.scroller=D,g.scroll=C?C.time.bind(C):q,z=q(),Go&&q.rec==null&&(q.rec=z),g.vars=o,n=n||o.animation,"refreshPriority"in o&&(na=1,o.refreshPriority===-9999&&(Js=g)),H.tweenScroll=H.tweenScroll||{top:cr(D,Ct),left:cr(D,Ht)},g.tweenTo=pe=H.tweenScroll[k.p],g.scrubDuration=function(F){_e=zs(F)&&F,_e?Q?Q.duration(F):Q=j.to(n,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:_e,paused:!0,onComplete:function(){return y&&y(g)}}):(Q&&Q.progress(1).kill(),Q=0)},n&&(n.vars.lazy=!1,n._initted&&!g.isReverted||n.vars.immediateRender!==!1&&o.immediateRender!==!1&&n.duration()&&n.render(0,!0,!0),g.animation=n.pause(),n.scrollTrigger=g,g.scrubDuration(c),je=0,d||(d=n.vars.id)),M&&((!Xo(M)||M.push)&&(M={snapTo:M}),"scrollBehavior"in nt.style&&j.set(K?[nt,Kt]:D,{scrollBehavior:"auto"}),ze.forEach(function(F){return Ot(F)&&F.target===(K?it.scrollingElement||Kt:D)&&(F.smooth=!1)}),qe=Ot(M.snapTo)?M.snapTo:M.snapTo==="labels"?bl(n):M.snapTo==="labelsDirectional"?wl(n):M.directional!==!1?function(F,ce){return Oi(M.snapTo)(F,Bt()-J<500?0:ce.direction)}:j.utils.snap(M.snapTo),Y=M.duration||{min:.1,max:2},Y=Xo(Y)?Vs(Y.min,Y.max):Vs(Y,Y),Se=j.delayedCall(M.delay||_e/2||.1,function(){var F=q(),ce=Bt()-J<500,X=pe.tween;if((ce||Math.abs(g.getVelocity())<10)&&!X&&!ti&&Ae!==F){var le=(F-V)/L,ot=n&&!U?n.totalProgress():le,Te=ce?0:(ot-Je)/(Bt()-Gs)*1e3||0,Ye=j.utils.clamp(-le,1-le,is(Te/2)*Te/.185),Ze=le+(M.inertia===!1?0:Ye),et,Ke,Ve=M,Ge=Ve.onStart,Qe=Ve.onInterrupt,yt=Ve.onComplete;if(et=qe(Ze,g),zs(et)||(et=Ze),Ke=Math.max(0,Math.round(V+et*L)),F<=fe&&F>=V&&Ke!==F){if(X&&!X._initted&&X.data<=is(Ke-F))return;M.inertia===!1&&(Ye=et-le),pe(Ke,{duration:Y(is(Math.max(is(Ze-ot),is(et-ot))*.185/Te/.05||0)),ease:M.ease||"power3",data:is(Ke-F),onInterrupt:function(){return Se.restart(!0)&&Qe&&ns(g,Qe)},onComplete:function(){g.update(),Ae=q(),n&&!U&&(Q?Q.resetTo("totalProgress",et,n._tTime/n._tDur):n.progress(et)),je=Je=n&&!U?n.totalProgress():g.progress,w&&w(g),yt&&ns(g,yt)}},F,Ye*L,Ke-F-Ye*L),Ge&&ns(g,Ge,pe.tween)}}else g.isActive&&Ae!==F&&Se.restart(!0)}).pause()),d&&(Pi[d]=g),p=g.trigger=Xt(p||l!==!0&&l),He=p&&p._gsap&&p._gsap.stRevert,He&&(He=He(g)),l=l===!0?p:Xt(l),Jt(a)&&(a={targets:p,className:a}),l&&(u===!1||u===io||(u=!u&&l.parentNode&&l.parentNode.style&&ro(l.parentNode).display==="flex"?!1:St),g.pin=l,Pe=j.core.getCache(l),Pe.spacer?Be=Pe.pinState:(x&&(x=Xt(x),x&&!x.nodeType&&(x=x.current||x.nativeElement),Pe.spacerIsNative=!!x,x&&(Pe.spacerState=gn(x))),Pe.spacer=Me=x||it.createElement("div"),Me.classList.add("pin-spacer"),d&&Me.classList.add("pin-spacer-"+d),Pe.pinState=Be=gn(l)),o.force3D!==!1&&j.set(l,{force3D:!0}),g.spacer=Me=Pe.spacer,Xe=ro(l),ut=Xe[u+k.os2],ne=j.getProperty(l),ye=j.quickSetter(l,k.a,Tt),di(l,Me,Xe),Oe=gn(l)),Z){me=Xo(Z)?or(Z,sr):sr,S=mn("scroller-start",d,D,k,me,0),R=mn("scroller-end",d,D,k,me,0,S),We=S["offset"+k.op.d2];var Ie=Xt(Oo(D,"content")||D);he=this.markerStart=mn("start",d,Ie,k,me,We,0,C),$=this.markerEnd=mn("end",d,Ie,k,me,We,0,C),C&&(ie=j.quickSetter([he,$],k.a,Tt)),!oe&&!(Mo.length&&Oo(D,"fixedMarkers")===!0)&&(yl(K?nt:D),j.set([S,R],{force3D:!0}),ht=j.quickSetter(S,k.a,Tt),rt=j.quickSetter(R,k.a,Tt))}if(C){var I=C.vars.onUpdate,N=C.vars.onUpdateParams;C.eventCallback("onUpdate",function(){g.update(0,0,1),I&&I.apply(C,N||[])})}if(g.previous=function(){return Ne[Ne.indexOf(g)-1]},g.next=function(){return Ne[Ne.indexOf(g)+1]},g.revert=function(F,ce){if(!ce)return g.kill(!0);var X=F!==!1||!g.enabled,le=Ft;X!==g.isReverted&&(X&&(ve=Math.max(q(),g.scroll.rec||0),Ce=g.progress,De=n&&n.progress()),he&&[he,$,S,R].forEach(function(ot){return ot.style.display=X?"none":"block"}),X&&(Ft=g,g.update(X)),l&&(!T||!g.isActive)&&(X?Tl(l,Me,Be):di(l,Me,ro(l),te)),X||g.update(X),Ft=le,g.isReverted=X)},g.refresh=function(F,ce,X,le){if(!((Ft||!g.enabled)&&!ce)){if(l&&F&&ao){At(e,"scrollEnd",ma);return}!$t&&_&&_(g),Ft=g,pe.tween&&!X&&(pe.tween.kill(),pe.tween=0),Q&&Q.pause(),m&&n&&(n.revert({kill:!1}).invalidate(),n.getChildren?n.getChildren(!0,!0,!1).forEach(function(co){return co.vars.immediateRender&&co.render(0,!0,!0)}):n.vars.immediateRender&&n.render(0,!0,!0)),g.isReverted||g.revert(!0,!0),g._subPinOffset=!1;var ot=ee(),Te=ue(),Ye=C?C.duration():wo(D,k),Ze=L<=.01||!L,et=0,Ke=le||0,Ve=Xo(X)?X.end:o.end,Ge=o.endTrigger||p,Qe=Xo(X)?X.start:o.start||(o.start===0||!p?0:l?"0 0":"0 100%"),yt=g.pinnedContainer=o.pinnedContainer&&Xt(o.pinnedContainer,g),lt=p&&Math.max(0,Ne.indexOf(g))||0,gt=lt,st,ft,Pt,lo,mt,vt,kt,Eo,Io,mo,jt,go,zo;for(Z&&Xo(X)&&(go=j.getProperty(S,k.p),zo=j.getProperty(R,k.p));gt-- >0;)vt=Ne[gt],vt.end||vt.refresh(0,1)||(Ft=g),kt=vt.pin,kt&&(kt===p||kt===l||kt===yt)&&!vt.isReverted&&(mo||(mo=[]),mo.unshift(vt),vt.revert(!0,!0)),vt!==Ne[gt]&&(lt--,gt--);for(Ot(Qe)&&(Qe=Qe(g)),Qe=Ji(Qe,"start",g),V=ar(Qe,p,ot,k,q(),he,S,g,Te,we,oe,Ye,C,g._startClamp&&"_startClamp")||(l?-.001:0),Ot(Ve)&&(Ve=Ve(g)),Jt(Ve)&&!Ve.indexOf("+=")&&(~Ve.indexOf(" ")?Ve=(Jt(Qe)?Qe.split(" ")[0]:"")+Ve:(et=Ln(Ve.substr(2),ot),Ve=Jt(Qe)?Qe:(C?j.utils.mapRange(0,C.duration(),C.scrollTrigger.start,C.scrollTrigger.end,V):V)+et,Ge=p)),Ve=Ji(Ve,"end",g),fe=Math.max(V,ar(Ve||(Ge?"100% 0":Ye),Ge,ot,k,q()+et,$,R,g,Te,we,oe,Ye,C,g._endClamp&&"_endClamp"))||-.001,et=0,gt=lt;gt--;)vt=Ne[gt]||{},kt=vt.pin,kt&&vt.start-vt._pinPush<=V&&!C&&vt.end>0&&(st=vt.end-(g._startClamp?Math.max(0,vt.start):vt.start),(kt===p&&vt.start-vt._pinPush<V||kt===yt)&&isNaN(Qe)&&(et+=st*(1-vt.progress)),kt===l&&(Ke+=st));if(V+=et,fe+=et,g._startClamp&&(g._startClamp+=et),g._endClamp&&!$t&&(g._endClamp=fe||-.001,fe=Math.min(fe,wo(D,k))),L=fe-V||(V-=.01)&&.001,Ze&&(Ce=j.utils.clamp(0,1,j.utils.normalize(V,fe,ve))),g._pinPush=Ke,he&&et&&(st={},st[k.a]="+="+et,yt&&(st[k.p]="-="+q()),j.set([he,$],st)),l&&!(Ci&&g.end>=wo(D,k)))st=ro(l),lo=k===Ct,Pt=q(),ke=parseFloat(ne(k.a))+Ke,!Ye&&fe>1&&(jt=(K?it.scrollingElement||Kt:D).style,jt={style:jt,value:jt["overflow"+k.a.toUpperCase()]},K&&ro(nt)["overflow"+k.a.toUpperCase()]!=="scroll"&&(jt.style["overflow"+k.a.toUpperCase()]="scroll")),di(l,Me,st),Oe=gn(l),ft=Po(l,!0),Eo=oe&&Uo(D,lo?Ht:Ct)(),u?(te=[u+k.os2,L+Ke+Tt],te.t=Me,gt=u===St?Qn(l,k)+L+Ke:0,gt&&(te.push(k.d,gt+Tt),Me.style.flexBasis!=="auto"&&(Me.style.flexBasis=gt+Tt)),Ts(te),yt&&Ne.forEach(function(co){co.pin===yt&&co.vars.pinSpacing!==!1&&(co._subPinOffset=!0)}),oe&&q(ve)):(gt=Qn(l,k),gt&&Me.style.flexBasis!=="auto"&&(Me.style.flexBasis=gt+Tt)),oe&&(mt={top:ft.top+(lo?Pt-V:Eo)+Tt,left:ft.left+(lo?Eo:Pt-V)+Tt,boxSizing:"border-box",position:"fixed"},mt[qo]=mt["max"+As]=Math.ceil(ft.width)+Tt,mt[Qo]=mt["max"+Bi]=Math.ceil(ft.height)+Tt,mt[io]=mt[io+Qs]=mt[io+js]=mt[io+Zs]=mt[io+qs]="0",mt[St]=st[St],mt[St+Qs]=st[St+Qs],mt[St+js]=st[St+js],mt[St+Zs]=st[St+Zs],mt[St+qs]=st[St+qs],re=Pl(Be,mt,T),$t&&q(0)),n?(Io=n._initted,ri(1),n.render(n.duration(),!0,!0),ge=ne(k.a)-ke+L+Ke,tt=Math.abs(L-ge)>1,oe&&tt&&re.splice(re.length-2,2),n.render(0,!0,!0),Io||n.invalidate(!0),n.parent||n.totalTime(n.totalTime()),ri(0)):ge=L,jt&&(jt.value?jt.style["overflow"+k.a.toUpperCase()]=jt.value:jt.style.removeProperty("overflow-"+k.a));else if(p&&q()&&!C)for(ft=p.parentNode;ft&&ft!==nt;)ft._pinOffset&&(V-=ft._pinOffset,fe-=ft._pinOffset),ft=ft.parentNode;mo&&mo.forEach(function(co){return co.revert(!1,!0)}),g.start=V,g.end=fe,z=W=$t?ve:q(),!C&&!$t&&!Go&&(z<ve&&q(ve),g.scroll.rec=0),g.revert(!1,!0),J=Bt(),Se&&(Ae=-1,Se.restart(!0)),Ft=0,n&&U&&(n._initted||De)&&n.progress()!==De&&n.progress(De||0,!0).render(n.time(),!0,!0),(Ze||Ce!==g.progress||C||m||n&&!n._initted)&&(n&&!U&&(n._initted||Ce||n.vars.immediateRender!==!1)&&n.totalProgress(C&&V<-.001&&!Ce?j.utils.normalize(V,fe,0):Ce,!0),g.progress=Ze||(z-V)/L===Ce?0:Ce),l&&u&&(Me._pinOffset=Math.round(g.progress*ge)),Q&&Q.invalidate(),isNaN(go)||(go-=j.getProperty(S,k.p),zo-=j.getProperty(R,k.p),vn(S,k,go),vn(he,k,go-(le||0)),vn(R,k,zo),vn($,k,zo-(le||0))),Ze&&!$t&&g.update(),h&&!$t&&!$e&&($e=!0,h(g),$e=!1)}},g.getVelocity=function(){return(q()-W)/(Bt()-Gs)*1e3||0},g.endAnimation=function(){Ds(g.callbackAnimation),n&&(Q?Q.progress(1):n.paused()?U||Ds(n,g.direction<0,1):Ds(n,n.reversed()))},g.labelToScroll=function(F){return n&&n.labels&&(V||g.refresh()||V)+n.labels[F]/n.duration()*L||0},g.getTrailing=function(F){var ce=Ne.indexOf(g),X=g.direction>0?Ne.slice(0,ce).reverse():Ne.slice(ce+1);return(Jt(F)?X.filter(function(le){return le.vars.preventOverlaps===F}):X).filter(function(le){return g.direction>0?le.end<=V:le.start>=fe})},g.update=function(F,ce,X){if(!(C&&!X&&!F)){var le=$t===!0?ve:g.scroll(),ot=F?0:(le-V)/L,Te=ot<0?0:ot>1?1:ot||0,Ye=g.progress,Ze,et,Ke,Ve,Ge,Qe,yt,lt;if(ce&&(W=z,z=C?q():le,M&&(Je=je,je=n&&!U?n.totalProgress():Te)),v&&l&&!Ft&&!dn&&ao&&(!Te&&V<le+(le-W)/(Bt()-Gs)*v?Te=1e-4:Te===1&&fe>le+(le-W)/(Bt()-Gs)*v&&(Te=.9999)),Te!==Ye&&g.enabled){if(Ze=g.isActive=!!Te&&Te<1,et=!!Ye&&Ye<1,Qe=Ze!==et,Ge=Qe||!!Te!=!!Ye,g.direction=Te>Ye?1:-1,g.progress=Te,Ge&&!Ft&&(Ke=Te&&!Ye?0:Te===1?1:Ye===1?2:3,U&&(Ve=!Qe&&se[Ke+1]!=="none"&&se[Ke+1]||se[Ke],lt=n&&(Ve==="complete"||Ve==="reset"||Ve in n))),E&&(Qe||lt)&&(lt||c||!n)&&(Ot(E)?E(g):g.getTrailing(E).forEach(function(Pt){return Pt.endAnimation()})),U||(Q&&!Ft&&!dn?(Q._dp._time-Q._start!==Q._time&&Q.render(Q._dp._time-Q._start),Q.resetTo?Q.resetTo("totalProgress",Te,n._tTime/n._tDur):(Q.vars.totalProgress=Te,Q.invalidate().restart())):n&&n.totalProgress(Te,!!(Ft&&(J||F)))),l){if(F&&u&&(Me.style[u+k.os2]=ut),!oe)ye(Us(ke+ge*Te));else if(Ge){if(yt=!F&&Te>Ye&&fe+1>le&&le+1>=wo(D,k),T)if(!F&&(Ze||yt)){var gt=Po(l,!0),st=le-V;lr(l,nt,gt.top+(k===Ct?st:0)+Tt,gt.left+(k===Ct?0:st)+Tt)}else lr(l,Me);Ts(Ze||yt?re:Oe),tt&&Te<1&&Ze||ye(ke+(Te===1&&!yt?ge:0))}}M&&!pe.tween&&!Ft&&!dn&&Se.restart(!0),a&&(Qe||b&&Te&&(Te<1||!ai))&&on(a.targets).forEach(function(Pt){return Pt.classList[Ze||b?"add":"remove"](a.className)}),r&&!U&&!F&&r(g),Ge&&!Ft?(U&&(lt&&(Ve==="complete"?n.pause().totalProgress(1):Ve==="reset"?n.restart(!0).pause():Ve==="restart"?n.restart(!0):n[Ve]()),r&&r(g)),(Qe||!ai)&&(f&&Qe&&ns(g,f),Ee[Ke]&&ns(g,Ee[Ke]),b&&(Te===1?g.kill(!1,1):Ee[Ke]=0),Qe||(Ke=Te===1?1:3,Ee[Ke]&&ns(g,Ee[Ke]))),A&&!Ze&&Math.abs(g.getVelocity())>(zs(A)?A:2500)&&(Ds(g.callbackAnimation),Q?Q.progress(1):Ds(n,Ve==="reverse"?1:!Te,1))):U&&r&&!Ft&&r(g)}if(rt){var ft=C?le/C.duration()*(C._caScrollDist||0):le;ht(ft+(S._isFlipped?1:0)),rt(ft)}ie&&ie(-le/C.duration()*(C._caScrollDist||0))}},g.enable=function(F,ce){g.enabled||(g.enabled=!0,At(D,"resize",$s),K||At(D,"scroll",rs),_&&At(e,"refreshInit",_),F!==!1&&(g.progress=Ce=0,z=W=Ae=q()),ce!==!1&&g.refresh())},g.getTween=function(F){return F&&pe?pe.tween:Q},g.setPositions=function(F,ce,X,le){if(C){var ot=C.scrollTrigger,Te=C.duration(),Ye=ot.end-ot.start;F=ot.start+Ye*F/Te,ce=ot.start+Ye*ce/Te}g.refresh(!1,!1,{start:Ki(F,X&&!!g._startClamp),end:Ki(ce,X&&!!g._endClamp)},le),g.update()},g.adjustPinSpacing=function(F){if(te&&F){var ce=te.indexOf(k.d)+1;te[ce]=parseFloat(te[ce])+F+Tt,te[1]=parseFloat(te[1])+F+Tt,Ts(te)}},g.disable=function(F,ce){if(F!==!1&&g.revert(!0,!0),g.enabled&&(g.enabled=g.isActive=!1,ce||Q&&Q.pause(),ve=0,Pe&&(Pe.uncache=1),_&&xt(e,"refreshInit",_),Se&&(Se.pause(),pe.tween&&pe.tween.kill()&&(pe.tween=0)),!K)){for(var X=Ne.length;X--;)if(Ne[X].scroller===D&&Ne[X]!==g)return;xt(D,"resize",$s),K||xt(D,"scroll",rs)}},g.kill=function(F,ce){g.disable(F,ce),Q&&!ce&&Q.kill(),d&&delete Pi[d];var X=Ne.indexOf(g);X>=0&&Ne.splice(X,1),X===zt&&On>0&&zt--,X=0,Ne.forEach(function(le){return le.scroller===g.scroller&&(X=1)}),X||$t||Go||(g.scroll.rec=0),n&&(n.scrollTrigger=null,F&&n.revert({kill:!1}),ce||n.kill()),he&&[he,$,S,R].forEach(function(le){return le.parentNode&&le.parentNode.removeChild(le)}),Js===g&&(Js=0),l&&(Pe&&(Pe.uncache=1),X=0,Ne.forEach(function(le){return le.pin===l&&X++}),X||(Pe.spacer=0)),o.onKill&&o.onKill(g)},Ne.push(g),g.enable(!1,!1),He&&He(g),n&&n.add&&!L){var ae=g.update;g.update=function(){g.update=ae,ze.cache++,V||fe||g.refresh()},j.delayedCall(.01,g.update),L=.01,V=fe=0}else g.refresh();l&&Sl()},e.register=function(o){return hs||(j=o||ca(),la()&&window.document&&e.enable(),hs=Ns),hs},e.defaults=function(o){if(o)for(var n in o)fn[n]=o[n];return fn},e.disable=function(o,n){Ns=0,Ne.forEach(function(r){return r[n?"kill":"disable"](o)}),xt(Ue,"wheel",rs),xt(it,"scroll",rs),clearInterval(cn),xt(it,"touchcancel",yo),xt(nt,"touchstart",yo),pn(xt,it,"pointerdown,touchstart,mousedown",er),pn(xt,it,"pointerup,touchend,mouseup",tr),qn.kill(),un(xt);for(var i=0;i<ze.length;i+=3)hn(xt,ze[i],ze[i+1]),hn(xt,ze[i],ze[i+2])},e.enable=function(){if(Ue=window,it=document,Kt=it.documentElement,nt=it.body,j){if(on=j.utils.toArray,Vs=j.utils.clamp,Ti=j.core.context||yo,ri=j.core.suppressOverwrites||yo,Ri=Ue.history.scrollRestoration||"auto",ki=Ue.pageYOffset||0,j.core.globals("ScrollTrigger",e),nt){Ns=1,Ss=document.createElement("div"),Ss.style.height="100vh",Ss.style.position="absolute",ba(),ml(),Mt.register(j),e.isTouch=Mt.isTouch,Ro=Mt.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Si=Mt.isTouch===1,At(Ue,"wheel",rs),_i=[Ue,it,Kt,nt],j.matchMedia?(e.matchMedia=function(h){var c=j.matchMedia(),p;for(p in h)c.add(p,h[p]);return c},j.addEventListener("matchMediaInit",function(){va(),Gi()}),j.addEventListener("matchMediaRevert",function(){return ga()}),j.addEventListener("matchMedia",function(){jo(0,1),os("matchMedia")}),j.matchMedia().add("(orientation: portrait)",function(){return ci(),ci})):console.warn("Requires GSAP 3.11.0 or later"),ci(),At(it,"scroll",rs);var o=nt.hasAttribute("style"),n=nt.style,i=n.borderTopStyle,r=j.core.Animation.prototype,a,d;for(r.revert||Object.defineProperty(r,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle="solid",a=Po(nt),Ct.m=Math.round(a.top+Ct.sc())||0,Ht.m=Math.round(a.left+Ht.sc())||0,i?n.borderTopStyle=i:n.removeProperty("border-top-style"),o||(nt.setAttribute("style",""),nt.removeAttribute("style")),cn=setInterval(nr,250),j.delayedCall(.5,function(){return dn=0}),At(it,"touchcancel",yo),At(nt,"touchstart",yo),pn(At,it,"pointerdown,touchstart,mousedown",er),pn(At,it,"pointerup,touchend,mouseup",tr),Mi=j.utils.checkPrefix("transform"),Gn.push(Mi),hs=Bt(),qn=j.delayedCall(.2,jo).pause(),fs=[it,"visibilitychange",function(){var h=Ue.innerWidth,c=Ue.innerHeight;it.hidden?(Qi=h,Zi=c):(Qi!==h||Zi!==c)&&$s()},it,"DOMContentLoaded",jo,Ue,"load",jo,Ue,"resize",$s],un(At),Ne.forEach(function(h){return h.enable(0,1)}),d=0;d<ze.length;d+=3)hn(xt,ze[d],ze[d+1]),hn(xt,ze[d],ze[d+2])}else if(it){var f=function h(){e.enable(),it.removeEventListener("DOMContentLoaded",h)};it.addEventListener("DOMContentLoaded",f)}}},e.config=function(o){"limitCallbacks"in o&&(ai=!!o.limitCallbacks);var n=o.syncInterval;n&&clearInterval(cn)||(cn=n)&&setInterval(nr,n),"ignoreMobileResize"in o&&(Si=e.isTouch===1&&o.ignoreMobileResize),"autoRefreshEvents"in o&&(un(xt)||un(At,o.autoRefreshEvents||"none"),ia=(o.autoRefreshEvents+"").indexOf("resize")===-1)},e.scrollerProxy=function(o,n){var i=Xt(o),r=ze.indexOf(i),a=es(i);~r&&ze.splice(r,a?6:2),n&&(a?Mo.unshift(Ue,n,nt,n,Kt,n):Mo.unshift(i,n))},e.clearMatchMedia=function(o){Ne.forEach(function(n){return n._ctx&&n._ctx.query===o&&n._ctx.kill(!0,!0)})},e.isInViewport=function(o,n,i){var r=(Jt(o)?Xt(o):o).getBoundingClientRect(),a=r[i?qo:Qo]*n||0;return i?r.right-a>0&&r.left+a<Ue.innerWidth:r.bottom-a>0&&r.top+a<Ue.innerHeight},e.positionInViewport=function(o,n,i){Jt(o)&&(o=Xt(o));var r=o.getBoundingClientRect(),a=r[i?qo:Qo],d=n==null?a/2:n in Zn?Zn[n]*a:~n.indexOf("%")?parseFloat(n)*a/100:parseFloat(n)||0;return i?(r.left+d)/Ue.innerWidth:(r.top+d)/Ue.innerHeight},e.killAll=function(o){if(Ne.slice(0).forEach(function(i){return i.vars.id!=="ScrollSmoother"&&i.kill()}),o!==!0){var n=ts.killAll||[];ts={},n.forEach(function(i){return i()})}},e})();Le.version="3.15.1";Le.saveStyles=function(e){return e?on(e).forEach(function(t){if(t&&t.style){var s=Zt.indexOf(t);s>=0&&Zt.splice(s,5),Zt.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),j.core.getCache(t),Ti())}}):Zt};Le.revert=function(e,t){return Gi(!e,t)};Le.create=function(e,t){return new Le(e,t)};Le.refresh=function(e){return e?$s(!0):(hs||Le.register())&&jo(!0)};Le.update=function(e){return++ze.cache&&Ao(e===!0?2:0)};Le.clearScrollMemory=ya;Le.maxScroll=function(e,t){return wo(e,t?Ht:Ct)};Le.getScrollFunc=function(e,t){return Uo(Xt(e),t?Ht:Ct)};Le.getById=function(e){return Pi[e]};Le.getAll=function(){return Ne.filter(function(e){return e.vars.id!=="ScrollSmoother"})};Le.isScrolling=function(){return!!ao};Le.snapDirectional=Oi;Le.addEventListener=function(e,t){var s=ts[e]||(ts[e]=[]);~s.indexOf(t)||s.push(t)};Le.removeEventListener=function(e,t){var s=ts[e],o=s&&s.indexOf(t);o>=0&&s.splice(o,1)};Le.batch=function(e,t){var s=[],o={},n=t.interval||.016,i=t.batchMax||1e9,r=function(f,h){var c=[],p=[],l=j.delayedCall(n,function(){h(c,p),c=[],p=[]}).pause();return function(u){c.length||l.restart(!0),c.push(u.trigger),p.push(u),i<=c.length&&l.progress(1)}},a;for(a in t)o[a]=a.substr(0,2)==="on"&&Ot(t[a])&&a!=="onRefreshInit"?r(a,t[a]):t[a];return Ot(i)&&(i=i(),At(Le,"refresh",function(){return i=t.batchMax()})),on(e).forEach(function(d){var f={};for(a in o)f[a]=o[a];f.trigger=d,s.push(Le.create(f))}),s};var dr=function(t,s,o,n){return s>n?t(n):s<0&&t(0),o>n?(n-s)/(o-s):o<0?s/(s-o):1},ui=function e(t,s){s===!0?t.style.removeProperty("touch-action"):t.style.touchAction=s===!0?"auto":s?"pan-"+s+(Mt.isTouch?" pinch-zoom":""):"none",t===Kt&&e(nt,s)},yn={auto:1,scroll:1},xl=function(t){var s=t.event,o=t.target,n=t.axis,i=(s.changedTouches?s.changedTouches[0]:s).target,r=i._gsap||j.core.getCache(i),a=Bt(),d;if(!r._isScrollT||a-r._isScrollT>2e3){for(;i&&i!==nt&&(i.scrollHeight<=i.clientHeight&&i.scrollWidth<=i.clientWidth||!(yn[(d=ro(i)).overflowY]||yn[d.overflowX]));)i=i.parentNode;r._isScroll=i&&i!==o&&!es(i)&&(yn[(d=ro(i)).overflowY]||yn[d.overflowX]),r._isScrollT=a}(r._isScroll||n==="x")&&(s.stopPropagation(),s._gsapAllow=!0)},Ma=function(t,s,o,n){return Mt.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:s,onWheel:n=n&&xl,onPress:n,onDrag:n,onScroll:n,onEnable:function(){return o&&At(it,Mt.eventTypes[0],pr,!1,!0)},onDisable:function(){return xt(it,Mt.eventTypes[0],pr,!0)}})},Al=/(input|label|select|textarea)/i,ur,pr=function(t){var s=Al.test(t.target.tagName);(s||ur)&&(t._gsapAllow=!0,ur=s)},El=function(t){Xo(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var s=t,o=s.normalizeScrollX,n=s.momentum,i=s.allowNestedScroll,r=s.onRelease,a,d,f=Xt(t.target)||Kt,h=j.core.globals().ScrollSmoother,c=h&&h.get(),p=Ro&&(t.content&&Xt(t.content)||c&&t.content!==!1&&!c.smooth()&&c.content()),l=Uo(f,Ct),u=Uo(f,Ht),m=1,v=(Mt.isTouch&&Ue.visualViewport?Ue.visualViewport.scale*Ue.visualViewport.width:Ue.outerWidth)/Ue.innerWidth,y=0,w=Ot(n)?function(){return n(a)}:function(){return n||2.8},b,M,T=Ma(f,t.type,!0,i),x=function(){return M=!1},C=yo,A=yo,E=function(){d=wo(f,Ct),A=Vs(Ro?1:0,d),o&&(C=Vs(0,wo(f,Ht))),b=Zo},k=function(){p._gsap.y=Us(parseFloat(p._gsap.y)+l.offset)+"px",p.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(p._gsap.y)+", 0, 1)",l.offset=l.cacheID=0},U=function(){if(M){requestAnimationFrame(x);var Z=Us(a.deltaY/2),we=A(l.v-Z);if(p&&we!==l.v+l.offset){l.offset=we-l.v;var g=Us((parseFloat(p&&p._gsap.y)||0)-l.offset);p.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+g+", 0, 1)",p._gsap.y=g+"px",l.cacheID=ze.cache,Ao()}return!0}l.offset&&k(),M=!0},D,H,K,oe,Ee=function(){E(),D.isActive()&&D.vars.scrollY>d&&(l()>d?D.progress(1)&&l(d):D.resetTo("scrollY",d))};return p&&j.set(p,{y:"+=0"}),t.ignoreCheck=function(se){return Ro&&se.type==="touchmove"&&U()||m>1.05&&se.type!=="touchstart"||a.isGesturing||se.touches&&se.touches.length>1},t.onPress=function(){M=!1;var se=m;m=Us((Ue.visualViewport&&Ue.visualViewport.scale||1)/v),D.pause(),se!==m&&ui(f,m>1.01?!0:o?!1:"x"),H=u(),K=l(),E(),b=Zo},t.onRelease=t.onGestureStart=function(se,Z){if(l.offset&&k(),!Z)oe.restart(!0);else{ze.cache++;var we=w(),g,_;o&&(g=u(),_=g+we*.05*-se.velocityX/.227,we*=dr(u,g,_,wo(f,Ht)),D.vars.scrollX=C(_)),g=l(),_=g+we*.05*-se.velocityY/.227,we*=dr(l,g,_,wo(f,Ct)),D.vars.scrollY=A(_),D.invalidate().duration(we).play(.01),(Ro&&D.vars.scrollY>=d||g>=d-1)&&j.to({},{onUpdate:Ee,duration:we})}r&&r(se)},t.onWheel=function(){D._ts&&D.pause(),Bt()-y>1e3&&(b=0,y=Bt())},t.onChange=function(se,Z,we,g,_){if(Zo!==b&&E(),Z&&o&&u(C(g[2]===Z?H+(se.startX-se.x):u()+Z-g[1])),we){l.offset&&k();var ee=_[2]===we,ue=ee?K+se.startY-se.y:l()+we-_[1],Ae=A(ue);ee&&ue!==Ae&&(K+=Ae-ue),l(Ae)}(we||Z)&&Ao()},t.onEnable=function(){ui(f,o?!1:"x"),Le.addEventListener("refresh",Ee),At(Ue,"resize",Ee),l.smooth&&(l.target.style.scrollBehavior="auto",l.smooth=u.smooth=!1),T.enable()},t.onDisable=function(){ui(f,!0),xt(Ue,"resize",Ee),Le.removeEventListener("refresh",Ee),T.kill()},t.lockAxis=t.lockAxis!==!1,a=new Mt(t),a.iOS=Ro,Ro&&!l()&&l(1),Ro&&j.ticker.add(yo),oe=a._dc,D=j.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:o?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:wa(l,l(),function(){return D.pause()})},onUpdate:Ao,onComplete:oe.vars.onComplete}),a};Le.sort=function(e){if(Ot(e))return Ne.sort(e);var t=Ue.pageYOffset||0;return Le.getAll().forEach(function(s){return s._sortY=s.trigger?t+s.trigger.getBoundingClientRect().top:s.start+Ue.innerHeight}),Ne.sort(e||function(s,o){return(s.vars.refreshPriority||0)*-1e6+(s.vars.containerAnimation?1e6:s._sortY)-((o.vars.containerAnimation?1e6:o._sortY)+(o.vars.refreshPriority||0)*-1e6)})};Le.observe=function(e){return new Mt(e)};Le.normalizeScroll=function(e){if(typeof e>"u")return Ut;if(e===!0&&Ut)return Ut.enable();if(e===!1){Ut&&Ut.kill(),Ut=e;return}var t=e instanceof Mt?e:El(e);return Ut&&Ut.target===t.target&&Ut.kill(),es(t.target)&&(Ut=t),t};Le.core={_getVelocityProp:wi,_inputObserver:Ma,_scrollers:ze,_proxies:Mo,bridge:{ss:function(){ao||os("scrollStart"),ao=Bt()},ref:function(){return Ft}}};ca()&&j.registerPlugin(Le);const Lt=[{id:"scene-1",chapter:"01",label:"Identity",start:0,end:.14,headline:{before:"Răzvan-Claudiu ",italic:"Cosma"},copy:["Machine Learning, Computer Vision & Scalable Systems — MSc Informatics at TUM."]},{id:"scene-2",chapter:"02",label:"Architecture",start:.14,end:.3,headline:{before:"Built from ",italic:"First",after:" Principles"},copy:["From low-level FPGA logic and C++ rendering pipelines to Vision Transformers and distributed microservices."]},{id:"scene-3",chapter:"03",label:"Research",start:.3,end:.46,headline:{before:"Seeing in ",italic:"Three",after:" Dimensions"},copy:["Replaced sparse clinical OCT interpolation with a ResUNet trained on perceptual loss to reconstruct dense retinal volumes.","A fine-tuned DINOv3 Vision Transformer isolates the RPE surface to track volumetric drusen evolution over time."]},{id:"scene-4",chapter:"04",label:"Trajectory",start:.46,end:.61,headline:{before:"Engineering at ",italic:"Scale"},copy:["Production software delivery across Bosch, NTT DATA, and European research institutions."]},{id:"scene-5",chapter:"05",label:"Systems",start:.61,end:.75,headline:{before:"From Silicon to ",italic:"Cloud"},copy:["Hardware VHDL MMX SIMD units and C++/OpenGL engines paired with Point-Quadtree spatial routing.","Event-driven AWS microservices over FastAPI, RabbitMQ, WebSockets, and a local Phi-3 support assistant."]},{id:"scene-6",chapter:"06",label:"Works",start:.75,end:.9,headline:{before:"Selected ",italic:"Works"},copy:["Six engineered systems across medical imaging, distributed cloud, explainable ML, and graphics. Select any plate to inspect."]},{id:"scene-7",chapter:"07",label:"Horizon",start:.9,end:1,headline:{before:"Recognition & ",italic:"Next"},copy:["Awarded at TUM.ai EHL Finale (BMW Group) and TU Sofia, alongside international hackathons and engineering volunteering."]}],Sa=[{index:"01",title:"ML & Computer Vision",detail:"PyTorch, DINOv3, GenAI, XGBoost",side:"left"},{index:"02",title:"Backend & Cloud",detail:"FastAPI, Spring Boot, RabbitMQ, AWS, K8s",side:"right"},{index:"03",title:"Systems & Hardware",detail:"C/C++, VHDL FPGA, OpenGL, Embedded",side:"left"},{index:"04",title:"Applied Research",detail:"TUM MSc, 3D Medical Imaging",side:"right"}],Ni=[{id:"tum-msc",period:"Oct. 2026 – Present",organization:"Technical University of Munich",role:"MSc in Informatics",detail:"Machine Learning & Data Analysis",side:"left",progressCenter:.48},{id:"ntt-data",period:"Dec. 2025 – Jun. 2026",organization:"NTT DATA Romania",role:"Software Developer",detail:"Spring Boot REST APIs, Agile & Enterprise Systems",side:"right",progressCenter:.514},{id:"bosch",period:"Aug. 2025 – Oct. 2025",organization:"Bosch Romania",role:"Software Developer",detail:"80% faster Python pipelines, Flask/SQL & Monitoring",side:"left",progressCenter:.548},{id:"tucn-porto",period:"2022 – Jul. 2026",organization:"TUCN & University of Porto",role:"BEng CS & Erasmus",detail:"Informatics & Computing Engineering",side:"right",progressCenter:.586}],Ta=["TUM.ai EHL Finale · BMW Group (2026)","Best Project Award · TU Sofia (Nov. 2025)","Innovation Labs Accelerator (Mar. 2024)","JunctionX Budapest (Nov. 2023)","Cloudflight Coding Contest (38th & 39th)","First Tech Challenge (2018 & 2019)","ESN Cluj-Napoca & NASA Space Apps"];function hr(e){const t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="fixed",t.style.top="0",t.style.left="-9999px",t.style.opacity="0",document.body.appendChild(t),t.focus(),t.select(),t.setSelectionRange(0,e.length);let s=!1;try{s=document.execCommand("copy")}catch{s=!1}return document.body.removeChild(t),s}function Il(e,t){const s=e.querySelector(".timeline-toggle-label, .toggle-label, [data-toggle-label], span");if(s){s.textContent=t;return}const o=Array.from(e.childNodes).find(n=>n.nodeType===Node.TEXT_NODE&&(n.nodeValue??"").trim().length>0);if(o&&e.children.length>0){o.nodeValue=`${t} `;return}e.textContent=t}function bn(e,t,s){return Math.max(t,Math.min(s,e))}function _l(e){const t=window.matchMedia("(pointer: fine)"),s=window.matchMedia("(prefers-reduced-motion: reduce)");if(!t.matches||s.matches)return;const o=new Set([...Array.from(e.querySelectorAll(".cv-action-btn, .chrome-btn")),...Array.from(document.querySelectorAll(".cv-action-btn, .chrome-btn"))]),n=4.5;o.forEach(i=>{let r=null,a=0,d=0,f=0;const h=()=>{if(a=0,!r||r.width===0||r.height===0)return;const p=bn((d-(r.left+r.width/2))/(r.width/2),-1,1),l=bn((f-(r.top+r.height/2))/(r.height/2),-1,1),u=bn(p*n,-5,5),m=bn(l*n,-5,5);i.style.transform=`translate3d(${u.toFixed(2)}px,${m.toFixed(2)}px,0)`},c=()=>{a!==0&&(window.cancelAnimationFrame(a),a=0),r=null,i.classList.remove("is-magnetic-tracking"),i.style.transitionProperty="",i.style.transform=""};i.addEventListener("mouseenter",()=>{!t.matches||s.matches||(r=i.getBoundingClientRect(),i.classList.add("is-magnetic-tracking"),i.style.transitionProperty="background-color, border-color, color")}),i.addEventListener("mousemove",p=>{if(!t.matches||s.matches){c();return}r||(r=i.getBoundingClientRect(),i.classList.add("is-magnetic-tracking"),i.style.transitionProperty="background-color, border-color, color"),d=p.clientX,f=p.clientY,a===0&&(a=window.requestAnimationFrame(h))},{passive:!0}),i.addEventListener("mouseleave",c),i.addEventListener("blur",c)})}function Rl(e,t){var l;const s=Array.from(e.querySelectorAll(".copy-email-btn")),o=e.querySelector(".copy-feedback");let n;s.forEach(u=>{u.addEventListener("click",async()=>{const m=u.dataset.email??u.getAttribute("data-email")??"";if(m){if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")try{await navigator.clipboard.writeText(m)}catch{hr(m)}else hr(m);o&&(o.hasAttribute("aria-live")||o.setAttribute("aria-live","polite"),o.textContent="Email copied to clipboard",n!==void 0&&window.clearTimeout(n),n=window.setTimeout(()=>{o.textContent="",n=void 0},2400))}})}),Array.from(e.querySelectorAll(".print-cv-btn")).forEach(u=>{u.addEventListener("click",()=>{window.print()})});const r=Array.from(e.querySelectorAll("[data-timeline-filter]")),a=Array.from(e.querySelectorAll(".timeline-entry"));r.forEach(u=>{u.addEventListener("click",()=>{const m=(u.dataset.timelineFilter??"all").trim().toLowerCase();r.forEach(v=>{const y=v===u;v.setAttribute("aria-pressed",y?"true":"false"),v.classList.toggle("is-active",y)}),a.forEach(v=>{const y=(v.dataset.kind??"").trim().toLowerCase(),b=!(m==="all"||y===m);v.hidden!==b&&(v.hidden=b)})})}),Array.from(e.querySelectorAll(".timeline-toggle")).forEach(u=>{u.addEventListener("click",()=>{const v=!(u.getAttribute("aria-expanded")==="true");u.setAttribute("aria-expanded",String(v));const y=u.getAttribute("aria-controls");if(y){const w=e.querySelector(`#${CSS.escape(y)}`)??document.getElementById(y);w&&(w.hidden=!v)}Il(u,v?"Hide details":"Show details")})});const f=Array.from(e.querySelectorAll("[data-project-filter]")),h=Array.from(e.querySelectorAll(".project-entry")),c=e.querySelector("[data-project-count], [data-projects-count], #project-count, .project-count, .projects-count"),p=((l=c==null?void 0:c.textContent)==null?void 0:l.trim())??"";f.forEach(u=>{u.addEventListener("click",()=>{const m=(u.dataset.projectFilter??"all").trim(),v=m.toLowerCase();f.forEach(w=>{const b=w===u;w.setAttribute("aria-pressed",b?"true":"false"),w.classList.toggle("is-active",b)});let y=0;if(h.forEach(w=>{const b=(w.dataset.category??"").trim(),M=v==="all"||b===m||b.toLowerCase()===v,T=!M;w.hidden!==T&&(w.hidden=T),M&&(y+=1)}),c){const w=h.length,b=y===1?"project":"projects",M=w===1?"project":"projects";c.dataset.count=String(y),/^\d+$/.test(p)?c.textContent=String(y):/\bof\b/i.test(p)?c.textContent=`Showing ${y} of ${w} ${M}`:/^showing\b/i.test(p)?c.textContent=y===w?`Showing ${y} ${b}`:`Showing ${y} of ${w} ${b}`:c.textContent=y===w?`${y} ${b}`:`${y} of ${w} ${b}`}})}),e.addEventListener("click",u=>{const m=u.target;if(!(m instanceof Element))return;const v=m.closest("[data-open-project]");if(!v||!e.contains(v))return;const y=v.dataset.openProject??v.getAttribute("data-open-project");y&&t(y)}),_l(e)}const Wt={tagline:"Machine Learning, Computer Vision & Scalable Systems — MSc Informatics at TUM.",location:"Munich, Germany / Cluj-Napoca, Romania",email:"razvicosma@icloud.com",phonePrintOnly:"+40 724 966 977",githubUrl:"https://github.com/razvicosma",siteUrl:"https://razvicosma.github.io",linkedinUrl:"https://linkedin.com/in/razvicosma"},Dl=[{id:"tum-msc",kind:"education",organization:"Technical University of Munich",roleOrDegree:"MSc in Informatics — Machine Learning & Data Analysis",period:"Oct. 2026 – Present",location:"Munich, Germany",logo:"./logos/tum.png",logoAlt:"Technical University of Munich logo",summary:"Graduate studies focused on statistical machine learning, computer vision, and large-scale data analysis.",highlights:["Specializing in Machine Learning and Data Analysis within the Informatics graduate track."],expandedByDefault:!1},{id:"ntt-data",kind:"experience",organization:"NTT DATA Romania",roleOrDegree:"Software Developer",period:"Dec. 2025 – Jun. 2026",location:"Cluj-Napoca, Romania",logo:"./logos/ntt.png",logoAlt:"NTT DATA Romania logo",summary:"Backend-focused software engineering across enterprise REST services and cross-stack training.",highlights:["Built a REST API from scratch using Spring Boot in an Agile team, collaborating via Git and documenting endpoints with Swagger.","Completed intensive hands-on training across the stack, covering Frontend development, QA practices, and Mainframe systems.","Studied enterprise architecture patterns and legacy system workflows prior to transitioning into a specialized backend role."],expandedByDefault:!0},{id:"tu-sofia",kind:"education",organization:"Technical University of Sofia",roleOrDegree:"Blended Intensive Program — AI & Cybersecurity",period:"Nov. 2025",location:"Sofia, Bulgaria",logo:"./logos/sofia.png",logoAlt:"Technical University of Sofia logo",summary:"Intensive European exchange program focused on applied artificial intelligence and security engineering.",highlights:["Earned the Best Project Award for a multicultural BERT-based spam detection model."],expandedByDefault:!1},{id:"bosch-ro",kind:"experience",organization:"Bosch Romania",roleOrDegree:"Software Developer",period:"Aug. 2025 – Oct. 2025",location:"Cluj-Napoca, Romania",logo:"./logos/bosch.png",logoAlt:"Bosch Romania logo",summary:"Data automation, internal web tooling, and operational reliability for distributed manufacturing stations.",highlights:["Authored Python automation scripts to gather and centralize data from distributed stations, reducing processing time by 80%.","Built a Python/Flask application backed by SQL to migrate legacy spreadsheet workflows into a scalable relational database.","Implemented automated endpoint operational monitoring to track equipment health and catch failures before causing downtime."],expandedByDefault:!0},{id:"u-porto",kind:"education",organization:"University of Porto",roleOrDegree:"Erasmus Mobility — BSc CS / BEng Informatics & Computing Engineering",period:"Feb. 2025 – Jul. 2025",location:"Porto, Portugal",logo:"./logos/porto.png",logoAlt:"University of Porto logo",summary:"Semester-long Erasmus+ academic exchange in computer science and informatics engineering.",highlights:["Completed upper-division coursework across computer science, distributed systems, and software engineering."],expandedByDefault:!1},{id:"tucn-beng",kind:"education",organization:"Technical University of Cluj-Napoca",roleOrDegree:"BEng in Computer Science & Information Technology",period:"Oct. 2022 – Jul. 2026",location:"Cluj-Napoca, Romania",logo:"./logos/utcn.png",logoAlt:"Technical University of Cluj-Napoca logo",summary:"Undergraduate engineering degree spanning algorithms, computer architecture, operating systems, and applied AI.",highlights:["Bachelor thesis focused on 3D OCT retinal drusen evolution tracking with ResUNet segmentation and DINOv3 representations."],expandedByDefault:!1}],Ui=[{indexLabel:"01",projectId:"oct-3d-drusen",shortTitle:"3D OCT Drusen Tracking",subtitle:"Thesis · ResUNet + DINOv3",category:"ML & AI"},{indexLabel:"02",projectId:"energy-management-system",shortTitle:"Energy Mgmt System",subtitle:"Microservices · FastAPI + Phi-3",category:"Backend & Full-Stack"},{indexLabel:"03",projectId:"icu-los-predictor",shortTitle:"ICU Length of Stay",subtitle:"MIMIC-III · XGBoost + LIME",category:"ML & AI"},{indexLabel:"04",projectId:"ride-sharing-app",shortTitle:"Ride Sharing Platform",subtitle:"Point Quadtree · Spring + Vaadin",category:"Backend & Full-Stack"},{indexLabel:"05",projectId:"fpga-mmx-embedded",shortTitle:"FPGA MMX & Embedded",subtitle:"VHDL SIMD + C++ Robotics",category:"Systems & Graphics"},{indexLabel:"06",projectId:"tropical-grandprix",shortTitle:"Tropical GrandPrix",subtitle:"C++ · OpenGL + Blender",category:"Systems & Graphics"}],Yo=[{id:"oct-3d-drusen",title:"3D OCT Drusen Evolution Tracking",shortTitle:"3D OCT Drusen Tracking",category:"ML & AI",context:"BEng Thesis · Medical Computer Vision",stack:["Python","PyTorch","ResUNet","DINOv3","3D Visualization"],summary:"Deep learning pipeline combining retinal layer/drusen segmentation and 3D reconstruction with a multidimensional viewer to track age-related macular degeneration (AMD) progression across longitudinal OCT scans.",architecture:"Integrates a ResUNet segmentation stage with DINOv3 feature representations and volumetric alignment feeding an interactive multidimensional OCT inspection view.",highlights:["Couples automated segmentation with 3D volumetric reconstruction for longitudinal retinal evaluation.","Provides multidimensional slice and volume inspection to monitor drusen morphology over time."],repoUrl:"https://github.com/razvicosma/OCT-3D-Drusen-Evolution-Tracking",featured:!0},{id:"energy-management-system",title:"Energy Management System",shortTitle:"Energy Management System",category:"Backend & Full-Stack",context:"Distributed Microservices & Local AI",stack:["Python","FastAPI","RabbitMQ","WebSockets","Phi-3","Docker"],summary:"Microservices-based smart energy monitoring platform handling real-time device telemetry, asynchronous message brokering, threshold alerting, and local Phi-3 assistant support.",architecture:"Decoupled FastAPI services communicating over RabbitMQ queues, pushing live consumption alerts via WebSockets and exposing a Phi-3-backed query layer.",highlights:["Asynchronous device telemetry ingestion and decoupled service orchestration through RabbitMQ.","Real-time WebSocket alerting paired with an integrated Phi-3 language model assistant."],repoUrl:"https://github.com/razvicosma/Energy-Management-System",featured:!0},{id:"icu-los-predictor",title:"ICU Length of Stay Predictor",shortTitle:"ICU Length of Stay",category:"ML & AI",context:"Clinical Tabular ML & Explainability",stack:["Python","Jupyter Notebook","XGBoost","LIME","Scikit-learn"],summary:"Explainable machine learning pipeline predicting hospital ICU length of stay for tachycardia patients using clinical records from the MIMIC-III dataset.",architecture:"Data preprocessing and cohort extraction over MIMIC-III feeding gradient-boosted trees (XGBoost) with local surrogate explanations generated via LIME.",highlights:["Models clinical stay duration on MIMIC-III tachycardia cohorts using XGBoost.","Surfaces per-patient feature attributions with LIME to keep predictions interpretable."],repoUrl:"https://github.com/razvicosma/ICU-Length-of-Stay-Prediction",featured:!0},{id:"ride-sharing-app",title:"Ride Sharing Platform",shortTitle:"Ride Sharing Platform",category:"Backend & Full-Stack",context:"Spatial Indexing & Full-Stack Engineering",stack:["Java","Spring Boot","Vaadin","Point Quadtree","JUnit"],summary:"Full-stack ride-sharing platform backed by custom Point Quadtree spatial indexing and driver-passenger matching algorithms.",architecture:"Spring Boot domain and matching services paired with a Vaadin web interface and an in-memory Point Quadtree spatial index verified by JUnit test suites.",highlights:["Implemented a custom Point Quadtree spatial index for fast proximity lookup and rider-driver pairing.","Covered core spatial and matching algorithms with comprehensive JUnit unit tests."],repoUrl:"https://github.com/razvicosma/Ride-Sharing-App",featured:!0},{id:"fpga-mmx-embedded",title:"Hardware, FPGA MMX SIMD & Embedded Systems",shortTitle:"FPGA MMX & Embedded",category:"Systems & Graphics",context:"Digital Hardware & Embedded Control",stack:["VHDL","FPGA","SIMD / MMX","C++","Embedded Sensors"],summary:"Hardware design of an MMX SIMD execution unit mapped to an FPGA for parallel multimedia instructions, alongside processor design and autonomous embedded robotics.",architecture:"Synthesizable VHDL datapath and SIMD ALU pipelines for FPGA targets, complemented by bare-metal C++ firmware for sensor acquisition and closed-loop actuation.",highlights:["Designed and mapped a Multimedia Extension (MMX) SIMD instruction unit onto FPGA hardware in VHDL.","Spans low-level digital logic (16-bit MIPS, hardware calculator) through embedded C++ sensing and robotics."],repoUrl:"https://github.com/razvicosma/Multimedia-Extension-Unit",secondaryLinks:[{label:"16-Bit MIPS",url:"https://github.com/razvicosma/Single-Cycle-16-Bit-MIPS"},{label:"Pocket Calculator",url:"https://github.com/razvicosma/Pocket-Calculator"},{label:"Radar Detector",url:"https://github.com/razvicosma/Radar-Detector"},{label:"Line Follower Robot",url:"https://github.com/razvicosma/Line-Follower-Robot"}],featured:!0},{id:"tropical-grandprix",title:"Tropical GrandPrix Simulation",shortTitle:"Tropical GrandPrix",category:"Systems & Graphics",context:"Real-Time 3D Graphics & Rendering",stack:["C++","OpenGL","GLSL","Blender"],summary:"Interactive 3D racing simulation built from custom OpenGL shaders and Blender assets with dynamic lighting, weather systems, and free camera control.",architecture:"Real-time C++ rendering loop driving Blinn-Phong/dynamic lighting, directional day-night transitions, fog, rain particle passes, and exported Blender meshes.",highlights:["Implements dynamic lighting, rain and fog atmospheric effects, and smooth day-night cycles.","Includes custom Blender 3D track/vehicle modeling and interactive user-controlled camera navigation."],repoUrl:"https://github.com/razvicosma/Tropical-GrandPrix-Simulation",featured:!0},{id:"chat-server-ai",title:"Chat Server App with AI Rooms",shortTitle:"Chat Server · AI Rooms",category:"Backend & Full-Stack",context:"Real-Time Messaging & AI Rooms",stack:["Client-Server Architecture","Real-Time Messaging","AI Rooms"],summary:"Multi-room chat server application enabling real-time user conversations alongside dedicated AI-assisted rooms.",architecture:"Room-oriented server handling concurrent client sessions, channel routing, and automated AI participant responses inside dedicated rooms.",highlights:["Supports concurrent multi-room messaging with seamless switching between human and AI-assisted rooms.","Routes room context cleanly to keep conversational state isolated per channel."]},{id:"apartment-booking-app",title:"Apartment Booking App",shortTitle:"Apartment Booking App",category:"Backend & Full-Stack",context:"Desktop Full-Stack & Relational Data",stack:["Java","JavaFX","PostgreSQL","SQL"],summary:"Desktop property booking platform featuring user accounts, multi-criteria search filters, reservation management, and an administrative dashboard.",architecture:"Layered JavaFX client connected to a normalized PostgreSQL database schema for listings, bookings, and user roles.",highlights:["Supports account authentication, filtered property discovery, and end-to-end reservation workflows.","Includes an administrative dashboard for managing listings and booking records."],repoUrl:"https://github.com/razvicosma/Apartment-booking-app"},{id:"single-cycle-mips",title:"Single-Cycle 16-Bit MIPS Processor",shortTitle:"16-Bit MIPS Processor",category:"Systems & Graphics",context:"Computer Architecture · VHDL",stack:["VHDL","Digital Logic","MIPS Architecture"],summary:"Ground-up hardware implementation of a single-cycle 16-bit MIPS processor architecture.",architecture:"Modular VHDL design integrating instruction memory, register file, control unit, ALU, and data memory within a single-cycle datapath.",highlights:["Implements instruction fetch, decode, execute, memory access, and write-back stages in VHDL."],repoUrl:"https://github.com/razvicosma/Single-Cycle-16-Bit-MIPS"},{id:"pocket-calculator",title:"Hardware Pocket Calculator",shortTitle:"Pocket Calculator (VHDL)",category:"Systems & Graphics",context:"Digital System Design · VHDL",stack:["VHDL","Finite State Machines","Digital Logic"],summary:"Fully functional digital pocket calculator designed and verified entirely at the hardware logic level.",architecture:"Synthesizable VHDL arithmetic unit controlled by a finite-state machine handling operand input, operations, and display output.",highlights:["Built purely at the register-transfer and combinational logic level without software emulation."],repoUrl:"https://github.com/razvicosma/Pocket-Calculator"},{id:"radar-detector",title:"Embedded Radar Detector",shortTitle:"Radar Detector",category:"Systems & Graphics",context:"Embedded Systems · C++",stack:["C++","Embedded Hardware","Signal Acquisition"],summary:"Embedded software project interfacing directly with hardware peripherals to capture and detect radar signals.",architecture:"Low-level C++ firmware sampling sensor inputs and classifying thresholded signal events in real time.",highlights:["Direct hardware-software integration for deterministic radar signal detection."],repoUrl:"https://github.com/razvicosma/Radar-Detector"},{id:"line-follower-robot",title:"Autonomous Line Follower Robot",shortTitle:"Line Follower Robot",category:"Systems & Graphics",context:"Embedded Robotics · C++",stack:["C++","Embedded Control","Sensors"],summary:"Embedded control software enabling an autonomous robot to track and follow curved paths using continuous sensor feedback.",architecture:"Closed-loop C++ motor control translating optical array sensor readings into steering corrections.",highlights:["Real-time path tracking and motor actuation driven by on-board sensor telemetry."],repoUrl:"https://github.com/razvicosma/Line-Follower-Robot"},{id:"polynomial-calculator",title:"Polynomial Calculator",shortTitle:"Polynomial Calculator",category:"Backend & Full-Stack",context:"Desktop Application & Automated Testing",stack:["Java","JavaFX","JUnit"],summary:"Desktop mathematics application for symbolic polynomial operations including arithmetic, differentiation, and integration.",architecture:"Object-oriented polynomial model separated from a JavaFX user interface and backed by an automated JUnit test suite.",highlights:["Supports addition, subtraction, multiplication, division, derivatives, and indefinite integrals.","Validated across edge cases with automated JUnit unit tests."],repoUrl:"https://github.com/razvicosma/Polynomial-calculator"},{id:"public-transit-app",title:"Public Transit App",shortTitle:"Public Transit App",category:"Backend & Full-Stack",context:"Cross-Platform Mobile",stack:["Dart","Flutter"],summary:"Cross-platform mobile application helping commuters inspect public transit schedules and plan routes.",architecture:"Reactive Flutter widget hierarchy in Dart providing schedule browsing and route mapping views.",highlights:["Single-codebase mobile interface built in Dart and Flutter for schedule lookup and route planning."],repoUrl:"https://github.com/razvicosma/Public-Transit-App"},{id:"queue-management-system",title:"Queue Management System",shortTitle:"Queue Management System",category:"Backend & Full-Stack",context:"Concurrent Systems · Java",stack:["Java","Multithreading","Concurrency"],summary:"Multi-threaded Java simulation built to model, dispatch, and optimize real-time customer service queues.",architecture:"Concurrent thread-pool server workers coordinated by a central scheduler logging waiting times and throughput.",highlights:["Simulates concurrent client arrivals and multi-server dispatch strategies using Java threads."],repoUrl:"https://github.com/razvicosma/Queue-Management-System"},{id:"order-management-system",title:"Order Management System",shortTitle:"Order Management System",category:"Backend & Full-Stack",context:"Layered Business Logic · Java",stack:["Java","HTML","SQL"],summary:"Software tool to track, update, and process customer orders, inventory, and billing across their full lifecycle.",architecture:"Modular Java business and data-access layers paired with HTML reporting/views for order processing.",highlights:["Manages client records, inventory stock validation, and end-to-end order lifecycle updates."],repoUrl:"https://github.com/razvicosma/Order-Management-System"}],Fl=[{title:"TUM.ai EHL Finale",period:"2026",context:"BMW Group Challenge · Munich",description:"Finalist at the TUM.ai Entrepreneurship Hackathon League for an agentic AI product requirements platform built for the BMW Group challenge."},{title:"AI & Cyber @ TU Sofia — Best Project Award",period:"Nov. 2025",context:"Technical University of Sofia · BIP",description:"Awarded Best Project for building a BERT-based spam detection model in a multicultural engineering team."},{title:"Innovation Labs",period:"Mar. 2024",context:"National Start-Up Accelerator · Romania",description:"Qualified for the national start-up accelerator from a nationwide hackathon, leading product mockups and financial analysis."},{title:"JunctionX Budapest",period:"Nov. 2023",context:"International 48-Hour Hackathon · Budapest",description:"Competed in an international 48-hour engineering hackathon building a rapid software prototype under tight deadlines."},{title:"Cloudflight Coding Contest",period:"38th & 39th Editions",context:"Algorithmic Programming Competition",description:"Competed in the 38th and 39th editions solving timed algorithmic and optimization challenges."},{title:"First Tech Challenge",period:"2018 & 2019 Seasons",context:"Competitive Robotics · National Stage",description:"Reached the national stage across two consecutive seasons in high-school competitive robotics."}],Ll=[{organization:"Erasmus Student Network (ESN Cluj-Napoca)",role:"Volunteer",period:"Sept. 2025 – Jul. 2026",description:"Supported incoming international exchange students with academic onboarding, logistics, and community events."},{organization:"NASA Space Apps Challenge Cluj-Napoca",role:"Organizer & Volunteer",period:"Oct. 2025",description:"Co-organized and supported participants during the local Cluj-Napoca edition of the global space and earth-science hackathon."},{organization:"EUT+ Week — TUCN",role:"Event Volunteer",period:"Oct. 2025",description:"Assisted with event coordination and hosting during the European University of Technology alliance week in Cluj-Napoca."}],Bl=[{domain:"Languages",items:["Python","Java","C / C++","SQL","VHDL","Dart","TypeScript / JavaScript","HTML / CSS"]},{domain:"ML & Data Science",items:["PyTorch","Transformers (BERT · DINOv3)","ResUNet","XGBoost","Scikit-learn","LIME","LLM Integration (Phi-3)","3D Medical Imaging (OCT)","Jupyter"]},{domain:"Backend & Cloud",items:["Spring Boot","FastAPI","Flask","RabbitMQ","WebSockets","PostgreSQL","REST APIs & Swagger","Vaadin","JavaFX","Flutter","JUnit","Git"]},{domain:"Tools, Hardware & Graphics",items:["OpenGL","Blender","FPGA & Digital Logic","Embedded C++","Docker","Linux","Agile / Scrum","QA & Mainframe Workflows"]}];function Ol(e){return Yo.find(t=>t.id===e)}const Gl=["a[href]","button:not([disabled])","input:not([disabled])","select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(", ");function bo(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ca(e){try{const t=new URL(e,window.location.origin);return t.protocol==="https:"||t.protocol==="http:"?t.href:null}catch{return null}}function Nl(e){if(!e||e.length===0)return"";const t=e.map(s=>{const o=Ca(s.url);return o?`<a class="project-modal-secondary-pill" href="${bo(o)}" target="_blank" rel="noopener noreferrer">${bo(s.label)}<span class="sr-only"> (opens in new tab)</span></a>`:""}).filter(Boolean).join("");return t?`
    <div class="project-modal-secondary">
      <span class="project-modal-secondary-label">Linked Hardware &amp; Embedded Repositories</span>
      <div class="project-modal-secondary-list">${t}</div>
    </div>
  `:""}function Ul(e){const t=e.repoUrl?Ca(e.repoUrl):null,s=t?`<a class="project-modal-repo-btn" href="${bo(t)}" target="_blank" rel="noopener noreferrer"><span>View Repository on GitHub</span><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10L10 4M5 4H10V9" /></svg><span class="sr-only"> (opens in new tab)</span></a>`:'<p class="project-modal-status-note">Private or academic repository — architectural details documented above.</p>',o=Nl(e.secondaryLinks);return`
    <section class="project-modal-section project-modal-links" aria-labelledby="modal-links-title">
      <h3 id="modal-links-title" class="project-modal-heading">Verified Links</h3>
      <div class="project-modal-links-body">
        ${s}
        ${o}
      </div>
    </section>
  `}function zl(e){const t=e.highlights.map(o=>`<li>${bo(o)}</li>`).join(""),s=e.stack.map(o=>`<li class="project-modal-tag">${bo(o)}</li>`).join("");return`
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
          <span class="project-modal-category">${bo(e.category)}</span>
          <span class="project-modal-meta-sep" aria-hidden="true">/</span>
          <span class="project-modal-context">${bo(e.context)}</span>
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

      <h2 id="modal-project-title" class="project-modal-title">${bo(e.title)}</h2>
      <p class="project-modal-summary">${bo(e.summary)}</p>

      <section class="project-modal-section" aria-labelledby="modal-arch-title">
        <h3 id="modal-arch-title" class="project-modal-heading">Architecture &amp; Implementation</h3>
        <p class="project-modal-architecture">${bo(e.architecture)}</p>
      </section>

      <section class="project-modal-section" aria-labelledby="modal-highlights-title">
        <h3 id="modal-highlights-title" class="project-modal-heading">Key Highlights</h3>
        <ul class="project-modal-highlights">${t}</ul>
      </section>

      <section class="project-modal-section" aria-labelledby="modal-stack-title">
        <h3 id="modal-stack-title" class="project-modal-heading">Tech Stack</h3>
        <ul class="project-modal-stack">${s}</ul>
      </section>

      ${Ul(e)}
    </div>
  `}function fr(e){return Array.from(e.querySelectorAll(Gl)).filter(t=>!t.hasAttribute("disabled")&&t.getAttribute("aria-hidden")!=="true")}function $l(e){let t=!1,s=null;const o=()=>e.querySelector(".project-modal"),n=()=>{if(!t)return;t=!1,document.removeEventListener("keydown",i),document.removeEventListener("focusin",r),document.body.classList.remove("modal-open"),e.removeAttribute("data-modal-open"),e.innerHTML="";const f=s;s=null,f&&f.isConnected&&f.focus({preventScroll:!0})},i=f=>{if(!t)return;if(f.key==="Escape"){f.preventDefault(),n();return}if(f.key!=="Tab")return;const h=o();if(!h)return;const c=fr(h);if(c.length===0){f.preventDefault(),h.focus({preventScroll:!0});return}const p=c[0],l=c[c.length-1],u=document.activeElement;if(f.shiftKey){(u===p||u===h||!h.contains(u))&&(f.preventDefault(),l.focus({preventScroll:!0}));return}(u===l||!h.contains(u))&&(f.preventDefault(),p.focus({preventScroll:!0}))},r=f=>{if(!t)return;const h=o();h&&f.target instanceof Node&&!h.contains(f.target)&&(fr(h)[0]??h).focus({preventScroll:!0})};return e.addEventListener("click",f=>{if(!t||!(f.target instanceof Element))return;const h=f.target.closest('[data-close-modal="true"]');h&&e.contains(h)&&n()}),{open:f=>{var l;const h=Ol(f);if(!h)return;t||(s=document.activeElement instanceof HTMLElement?document.activeElement:null),t=!0,e.innerHTML=zl(h),e.setAttribute("data-modal-open","true"),document.body.classList.add("modal-open"),document.addEventListener("keydown",i),document.addEventListener("focusin",r);const c=e.querySelector(".modal-close-btn"),p=o();(l=c??p)==null||l.focus({preventScroll:!0})},close:n,isOpen:()=>t}}const Hl=.01,Wl=.012;let Ks=null;function Fe(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function Pa(e){return Math.max(0,Math.min(1,e))}function wn(e){const t=Pa(e);return t*t*(3-2*t)}function ka(e){let t=Fe(e.before);t.includes("Răzvan-Claudiu ")&&(t=t.replace("Răzvan-Claudiu ",'<span class="nowrap-phrase">Răzvan-Claudiu</span> '));const s=Fe(e.italic),o=e.after?Fe(e.after):"";return`<span class="reveal-line"><span>${t}<em>${s}</em>${o}</span></span>`}function Xl(e){switch(e.id){case"scene-1":return`
        <div class="scroll-cue" aria-hidden="true">
          <span class="scroll-cue-label">Scroll to explore</span>
          <span class="scroll-cue-line"></span>
        </div>
      `;case"scene-2":return`
        <div class="pillar-callouts" aria-label="Core engineering disciplines">
          ${Sa.map(t=>`
              <div class="pillar-callout pillar-callout--${t.side}" data-side="${t.side}">
                <span class="pillar-index">${Fe(t.index)}</span>
                <span class="pillar-title">${Fe(t.title)}</span>
                <span class="pillar-detail">${Fe(t.detail)}</span>
                <span class="pillar-rule" aria-hidden="true"></span>
              </div>
            `).join("")}
        </div>
      `;case"scene-4":return`
        <div class="milestone-callouts" aria-label="Engineering and academic milestones">
          ${Ni.map((t,s)=>`
              <article
                class="milestone-callout milestone-callout--${t.side}"
                data-milestone-index="${s}"
                data-milestone-id="${Fe(t.id)}"
                data-side="${t.side}"
                data-center="${t.progressCenter}"
              >
                <span class="milestone-period">${Fe(t.period)}</span>
                <h3 class="milestone-organization">${Fe(t.organization)}</h3>
                <p class="milestone-role">${Fe(t.role)}</p>
                <p class="milestone-detail">${Fe(t.detail)}</p>
              </article>
            `).join("")}
        </div>
      `;case"scene-6":return`
        <div class="gallery-strip">
          <div class="gallery-strip-list" role="group" aria-label="Selected engineering works">
            ${Ui.map((t,s)=>`
                <button
                  type="button"
                  class="gallery-strip-btn"
                  data-project-id="${Fe(t.projectId)}"
                  data-panel-index="${s}"
                  aria-label="${Fe(`${t.indexLabel} ${t.shortTitle} — ${t.subtitle}. Inspect project`)}"
                >
                  <span class="gallery-tab-index">${Fe(t.indexLabel)}</span>
                  <span class="gallery-strip-title">${Fe(t.shortTitle)}</span>
                </button>
              `).join("")}
          </div>
          <p class="gallery-hint">Select a glass plate or button to inspect architecture</p>
        </div>
      `;case"scene-7":return`
        <div class="recognition-strip" role="list" aria-label="Awards and community recognition">
          ${Ta.map(t=>`<span class="recognition-item" role="listitem">${Fe(t)}</span>`).join("")}
        </div>
      `;default:return""}}function Yl(){return`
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
  `}function Vl(){return`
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
  `}function jl(){return`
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
  `}function ql(){return`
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
  `}function Ql(e,t,s){const o=t===0?"h1":"h2",n=t===0,i=e.id==="scene-2"||e.id==="scene-4"||e.id==="scene-6"||e.id==="scene-7",r=`
    <p class="fallback-eyebrow">${Fe(e.chapter)} / ${s} · ${Fe(e.label)}</p>
    <${o} class="fallback-headline">${ka(e.headline)}</${o}>
    <div class="fallback-copy">
      ${e.copy.map(h=>`<p>${Fe(h)}</p>`).join("")}
    </div>
  `;let a="",d="";switch(e.id){case"scene-1":d=`<div class="fallback-visual" aria-hidden="true">${Yl()}</div>`;break;case"scene-2":a=`
        <div class="fallback-pillars" aria-label="Core engineering disciplines">
          ${Sa.map(h=>`
              <div class="fallback-pillar-card">
                <span class="pillar-index">${Fe(h.index)}</span>
                <h3 class="pillar-title">${Fe(h.title)}</h3>
                <p class="pillar-detail">${Fe(h.detail)}</p>
              </div>
            `).join("")}
        </div>
      `;break;case"scene-3":d=`<div class="fallback-visual" aria-hidden="true">${Vl()}</div>`;break;case"scene-4":a=`
        <div class="fallback-milestones" aria-label="Engineering and academic milestones">
          ${Ni.map(h=>`
              <article class="fallback-milestone-card">
                <span class="milestone-period">${Fe(h.period)}</span>
                <h3 class="milestone-organization">${Fe(h.organization)}</h3>
                <p class="milestone-role">${Fe(h.role)}</p>
                <p class="milestone-detail">${Fe(h.detail)}</p>
              </article>
            `).join("")}
        </div>
      `;break;case"scene-5":d=`<div class="fallback-visual" aria-hidden="true">${jl()}</div>`;break;case"scene-6":a=`
        <div class="fallback-gallery" role="group" aria-label="Selected engineering works">
          ${Ui.map(h=>`
              <button
                type="button"
                class="fallback-project-btn"
                data-project-id="${Fe(h.projectId)}"
                aria-label="${Fe(`${h.indexLabel} ${h.shortTitle} — ${h.subtitle}. Inspect project`)}"
              >
                <span class="fallback-index">${Fe(h.indexLabel)} · ${Fe(h.category)}</span>
                <span class="fallback-project-title">${Fe(h.shortTitle)}</span>
                <span class="fallback-project-subtitle">${Fe(h.subtitle)}</span>
              </button>
            `).join("")}
        </div>
      `;break;case"scene-7":a=`
        <div class="fallback-recognition" role="list" aria-label="Awards and community recognition">
          ${Ta.map(h=>`<span class="recognition-item" role="listitem">${Fe(h)}</span>`).join("")}
        </div>
        <div class="fallback-visual" aria-hidden="true">${ql()}</div>
      `;break}return`
    <article class="${["fallback-chapter",`fallback-chapter--${Fe(e.id)}`,n?"fallback-chapter--hero":"",i?"fallback-chapter--wide":""].filter(Boolean).join(" ")}" data-scene-index="${t}">
      <div class="fallback-chapter-inner">
        <div class="fallback-meta">
          ${r}
          ${a}
        </div>
        ${d}
      </div>
    </article>
  `}function xa(e){const t=Array.from(e.querySelectorAll(".scene-overlay")),s=Array.from(e.querySelectorAll(".milestone-callout")),o=s.map((i,r)=>{var d;const a=Number(i.dataset.center);return Number.isFinite(a)?a:((d=Ni[r])==null?void 0:d.progressCenter)??.5}),n=Array.from(e.querySelectorAll(".gallery-strip-btn"));return{overlays:t,overlayOpacityStr:new Array(t.length).fill(""),overlayVisible:new Array(t.length).fill(null),overlayActive:new Array(t.length).fill(null),milestones:s,milestoneCenters:o,milestoneOpacityStr:new Array(s.length).fill(""),milestoneVisible:new Array(s.length).fill(null),milestoneTransformStr:new Array(s.length).fill(""),milestoneActive:new Array(s.length).fill(null),galleryBtns:n,chapterIndex:document.getElementById("chapter-index"),chapterName:document.getElementById("chapter-name"),chapterFill:document.getElementById("chapter-fill"),lastProgress:Number.NaN,lastActiveScene:-1,lastIsScene6Active:null,lastChapterFillStr:"",lastMilestoneIndex:-1,lastHoveredIndex:-2}}function Zl(e,t,s,o){const n=String(Lt.length).padStart(2,"0");e.innerHTML=Lt.map((r,a)=>{const d=a===0?"h1":"h2",f=r.eyebrow?Fe(r.eyebrow):`${Fe(r.chapter)} / ${Fe(r.label)}`;return`
      <section
        class="${["scene-overlay",`scene-overlay--${Fe(r.id)}`,a===0?"scene-overlay--hero":"",a===5?"scene-overlay--gallery":"",a===0?"is-active":""].filter(Boolean).join(" ")}"
        data-scene-index="${a}"
        data-scene="${a+1}"
        data-scene-id="${Fe(r.id)}"
        aria-hidden="${a===0?"false":"true"}"
      >
        <div class="scene-copy-anchor">
          <p class="scene-eyebrow">${f}</p>
          <${d} class="scene-headline">${ka(r.headline)}</${d}>
          <div class="scene-copy">
            ${r.copy.map(c=>`<p>${Fe(c)}</p>`).join("")}
          </div>
        </div>
        ${Xl(r)}
      </section>
    `}).join(""),t.innerHTML=`
    <div class="fallback-narrative">
      ${Lt.map((r,a)=>Ql(r,a,n)).join("")}
    </div>
  `,Ks=xa(e),Ks.galleryBtns.forEach((r,a)=>{var f;const d=r.dataset.projectId??((f=Ui[a])==null?void 0:f.projectId)??"";r.addEventListener("click",()=>{d&&s(d)}),r.addEventListener("mouseenter",()=>{o(a)}),r.addEventListener("focus",()=>{o(a)}),r.addEventListener("mouseleave",()=>{o(-1)}),r.addEventListener("blur",()=>{o(-1)})}),Array.from(t.querySelectorAll(".fallback-project-btn")).forEach(r=>{const a=r.dataset.projectId??"";r.addEventListener("click",()=>{a&&s(a)})}),Hs(0,-1)}function Hs(e,t=-1){var r,a;if(!Ks){const d=document.getElementById("film-hud");if(!d)return;Ks=xa(d)}const s=Ks,o=Number.isFinite(e)?Pa(e):0,n=o!==s.lastProgress,i=t!==s.lastHoveredIndex;if(!(!n&&!i)){if(n){s.lastProgress=o;let d=Lt.length-1;for(let u=0;u<Lt.length;u+=1){const m=Lt[u],v=u===Lt.length-1;if(o>=m.start&&(v?o<=m.end:o<m.end)){d=u;break}}const f=d!==s.lastActiveScene;for(let u=0;u<s.overlays.length;u+=1){const m=s.overlays[u],v=Lt[u];if(!v)continue;const y=u===d;let w=0;if(y){const T=u===0?1:wn((o-v.start)/Hl),x=u===Lt.length-1?1:wn((v.end-o)/Wl);w=Math.min(T,x)}const b=w===0?"0":w===1?"1":w.toFixed(3);b!==s.overlayOpacityStr[u]&&(m.style.opacity=b,s.overlayOpacityStr[u]=b);const M=w>.005;M!==s.overlayVisible[u]&&(m.style.visibility=M?"visible":"hidden",s.overlayVisible[u]=M),y!==s.overlayActive[u]&&(m.classList.toggle("is-active",y),m.setAttribute("aria-hidden",y?"false":"true"),s.overlayActive[u]=y)}if(f){const u=d===5;if(u!==s.lastIsScene6Active){for(let v=0;v<s.galleryBtns.length;v+=1)s.galleryBtns[v].tabIndex=u?0:-1;s.lastIsScene6Active=u}const m=Lt[d];m&&(s.chapterIndex&&(s.chapterIndex.textContent=`${m.chapter} / ${String(Lt.length).padStart(2,"0")}`),s.chapterName&&(s.chapterName.textContent=m.label)),s.lastActiveScene=d}if(s.chapterFill){const u=`scaleX(${o.toFixed(4)})`;u!==s.lastChapterFillStr&&(s.chapterFill.style.transform=u,s.lastChapterFillStr=u)}const h=((r=Lt[3])==null?void 0:r.start)??.46,c=((a=Lt[3])==null?void 0:a.end)??.61,p=o>=h&&o<=c;let l=-1;if(p&&s.milestones.length>0){for(let m=0;m<s.milestones.length;m+=1){const v=s.milestoneCenters[m],y=m>0?s.milestoneCenters[m-1]:h,w=m<s.milestoneCenters.length-1?s.milestoneCenters[m+1]:c,b=m===0?h+.006:(y+v)*.5,M=m===s.milestoneCenters.length-1?c-.006:(v+w)*.5;let T=0;if(o>=b&&o<=M){const k=wn((o-b)/.003),U=wn((M-o)/.003);T=Math.min(k,U)}const x=s.milestones[m],C=T>.005;C&&(l=m);const A=T===0?"0":T===1?"1":T.toFixed(3);A!==s.milestoneOpacityStr[m]&&(x.style.opacity=A,s.milestoneOpacityStr[m]=A),C!==s.milestoneVisible[m]&&(x.style.visibility=C?"visible":"hidden",s.milestoneVisible[m]=C);const E=C?"translateY(0)":"translateY(8px)";E!==s.milestoneTransformStr[m]&&(x.style.transform=E,s.milestoneTransformStr[m]=E),C!==s.milestoneActive[m]&&(x.classList.toggle("is-active",C),s.milestoneActive[m]=C)}s.lastMilestoneIndex=l}else if(s.lastMilestoneIndex!==-2){for(let u=0;u<s.milestones.length;u+=1){const m=s.milestones[u];s.milestoneOpacityStr[u]!=="0"&&(m.style.opacity="0",s.milestoneOpacityStr[u]="0"),s.milestoneVisible[u]!==!1&&(m.style.visibility="hidden",s.milestoneVisible[u]=!1),s.milestoneTransformStr[u]!=="translateY(8px)"&&(m.style.transform="translateY(8px)",s.milestoneTransformStr[u]="translateY(8px)"),s.milestoneActive[u]!==!1&&(m.classList.remove("is-active"),s.milestoneActive[u]=!1)}s.lastMilestoneIndex=-2}}if(i){for(let d=0;d<s.galleryBtns.length;d+=1)s.galleryBtns[d].classList.toggle("is-hovered",d===t);s.lastHoveredIndex=t}}}const Jl=["ML & AI","Backend & Full-Stack","Systems & Graphics"];function xe(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function No(e){const t=e.trim();if(!t)return null;if(t.startsWith("./")||t.startsWith("/"))return t;try{const s=new URL(t);return s.protocol==="https:"||s.protocol==="http:"||s.protocol==="mailto:"?s.href:null}catch{return null}}function Un(e){return e.replace(/^https?:\/\//i,"").replace(/\/+$/,"")}function Kl(){const e=xe(Wt.email),t=xe(No(Wt.githubUrl)??"#"),s=xe(No(Wt.linkedinUrl)??"#"),o=xe(No(Wt.siteUrl)??"#"),n=xe(Un(Wt.githubUrl)),i=xe(Un(Wt.siteUrl)),r=xe(Un(Wt.linkedinUrl));return`
    <header class="cv-header">
      <p class="cv-eyebrow">Curriculum Vitae · Engineering &amp; Research</p>
      <h1 class="cv-name">Răzvan-Claudiu <em>Cosma</em></h1>
      <p class="cv-tagline">${xe(Wt.tagline)}</p>
      <p class="cv-location">${xe(Wt.location)}</p>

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
          href="${s}"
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
        <span class="tabular-nums">${xe(Wt.phonePrintOnly)}</span>
        <a href="${o}">${i}</a>
        <a href="${t}">${n}</a>
        <a href="${s}">${r}</a>
      </div>
    </header>
  `}function ec(e){const t=xe(e.id),s=xe(e.kind),o=xe(No(e.logo)??""),n=!!e.expandedByDefault,i=e.kind==="experience"?"Experience":"Education",r=e.highlights.map(a=>`<li>${xe(a)}</li>`).join("");return`
    <article class="timeline-entry" data-kind="${s}" data-timeline-id="${t}">
      <div class="timeline-entry-header">
        <div class="timeline-identity">
          <div class="logo-badge">
            <img
              class="timeline-logo"
              src="${o}"
              alt="${xe(e.logoAlt)}"
              width="32"
              height="32"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div class="timeline-heading-group">
            <div class="timeline-org-row">
              <h3 class="timeline-org">${xe(e.organization)}</h3>
              <span class="timeline-kind-tag">${i}</span>
            </div>
            <p class="timeline-role">${xe(e.roleOrDegree)}</p>
          </div>
        </div>
        <div class="timeline-meta">
          <time class="timeline-period tabular-nums">${xe(e.period)}</time>
          <span class="timeline-location">${xe(e.location)}</span>
        </div>
      </div>

      <p class="timeline-summary">${xe(e.summary)}</p>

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
          ${r}
        </ul>
      </div>
    </article>
  `}function tc(){return`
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
        ${Dl.map(ec).join("")}
      </div>
    </section>
  `}function oc(e){if(!e||e.length===0)return"";const t=e.map(s=>{const o=No(s.url);if(!o)return"";const n=xe(o);return`
        <span class="project-secondary-item">
          <a
            class="project-secondary-chip"
            href="${n}"
            target="_blank"
            rel="noopener noreferrer"
          >
            ${xe(s.label)}<span class="sr-only"> (opens in new tab)</span>
          </a>
          <span class="project-url print-only-inline">${n}</span>
        </span>
      `}).filter(Boolean).join("");return t?`<div class="project-secondary-links" aria-label="Related repositories">${t}</div>`:""}function sc(e){const t=xe(e.id),s=xe(e.category),o=e.repoUrl?No(e.repoUrl):null,n=e.stack.map(h=>`<li class="stack-tag">${xe(h)}</li>`).join(""),i=e.highlights.map(h=>`<li>${xe(h)}</li>`).join(""),r=o?`
      <a
        class="project-repo-link"
        href="${xe(o)}"
        target="_blank"
        rel="noopener noreferrer"
      >
        GitHub Repository<span class="sr-only"> (opens in new tab)</span>
      </a>
    `:'<span class="repo-private-tag">Private / Local Repository</span>',a=o?`<span class="project-url print-only">${xe(o)}</span>`:"",d=e.featured?`
      <button
        type="button"
        class="project-inspect-btn"
        data-open-project="${t}"
      >
        Inspect Architecture
      </button>
    `:"",f=oc(e.secondaryLinks);return`
    <article
      class="project-entry${e.featured?" is-featured":""}"
      data-category="${s}"
      data-project-id="${t}"
    >
      <div class="project-entry-header">
        <div class="project-meta">
          <span class="project-category">${s}</span>
          <span class="project-context">${xe(e.context)}</span>
        </div>
        <h3 class="project-title">${xe(e.title)}</h3>
      </div>

      <ul class="project-stack" aria-label="Technology stack">
        ${n}
      </ul>

      <div class="project-spec">
        <div class="project-spec-row">
          <span class="spec-label">Built</span>
          <p class="project-summary spec-value">${xe(e.summary)}</p>
        </div>
        <div class="project-spec-row">
          <span class="spec-label">Architecture</span>
          <p class="project-architecture spec-value">${xe(e.architecture)}</p>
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
          ${d}
        </div>
        ${a}
        ${f}
      </footer>
    </article>
  `}function nc(){const e=Jl.map(n=>{const i=xe(n);return`
      <button
        type="button"
        class="filter-btn"
        data-project-filter="${i}"
        aria-pressed="false"
      >
        ${i}
      </button>
    `}).join(""),t=Yo.map(sc).join(""),s=Yo.filter(n=>n.featured).length,o=Yo.length-s;return`
    <section id="cv-projects" class="cv-section" aria-labelledby="cv-projects-heading">
      <div class="cv-section-header">
        <div class="cv-section-heading-group">
          <span class="cv-section-index tabular-nums" aria-hidden="true">02</span>
          <h2 id="cv-projects-heading" class="section-heading">Selected &amp; Complete Projects</h2>
          <span class="projects-count tabular-nums" aria-live="polite">
            Showing ${Yo.length} of ${Yo.length} projects
          </span>
        </div>
        <span class="projects-print-note print-only">
          ${s} featured in detail · ${o} archive condensed
        </span>
        <div class="filter-bar" role="group" aria-label="Filter projects by domain">
          <button
            type="button"
            class="filter-btn is-active"
            data-project-filter="all"
            aria-pressed="true"
          >
            All (${Yo.length})
          </button>
          ${e}
        </div>
      </div>

      <div class="projects-archive">
        ${t}
      </div>
    </section>
  `}function ic(e){return`
    <article class="award-entry">
      <div class="recognition-entry-header">
        <h4 class="award-title">${xe(e.title)}</h4>
        <span class="award-period tabular-nums">${xe(e.period)}</span>
      </div>
      <p class="award-context">${xe(e.context)}</p>
      <p class="award-description">${xe(e.description)}</p>
    </article>
  `}function rc(e){return`
    <article class="volunteering-entry">
      <div class="recognition-entry-header">
        <h4 class="volunteering-title">${xe(e.organization)}</h4>
        <span class="volunteering-period tabular-nums">${xe(e.period)}</span>
      </div>
      <p class="volunteering-role">${xe(e.role)}</p>
      <p class="volunteering-description">${xe(e.description)}</p>
    </article>
  `}function ac(){const e=Fl.map(ic).join(""),t=Ll.map(rc).join("");return`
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
  `}function lc(e){const t=e.items.map(s=>`<li class="skill-item">${xe(s)}</li>`).join("");return`
    <article class="skill-group">
      <h3 class="skill-domain">${xe(e.domain)}</h3>
      <ul class="skill-list">
        ${t}
      </ul>
    </article>
  `}function cc(){return`
    <section id="cv-skills" class="cv-section" aria-labelledby="cv-skills-heading">
      <div class="cv-section-header">
        <div class="cv-section-heading-group">
          <span class="cv-section-index tabular-nums" aria-hidden="true">04</span>
          <h2 id="cv-skills-heading" class="section-heading">Technical Skills</h2>
        </div>
      </div>

      <div class="skills-matrix">
        ${Bl.map(lc).join("")}
      </div>
    </section>
  `}function dc(){const e=xe(Wt.email),t=xe(No(Wt.githubUrl)??"#"),s=xe(No(Wt.linkedinUrl)??"#"),o=xe(Un(Wt.siteUrl));return`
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
            href="${s}"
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
  `}function uc(e){e.innerHTML=`
    <div class="cv-container">
      ${Kl()}
      ${tc()}
      ${nc()}
      ${ac()}
      ${cc()}
      ${dc()}
    </div>
  `}const Aa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Is{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const pc=new Ua(-1,1,1,-1,0,1);class hc extends ss{constructor(){super(),this.setAttribute("position",new Hn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Hn([0,2,0,0,2,0],2))}}const fc=new hc;class zi{constructor(t){this._mesh=new de(fc,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,pc)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class mc extends Is{constructor(t,s){super(),this.textureID=s!==void 0?s:"tDiffuse",t instanceof _t?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Wn.clone(t.uniforms),this.material=new _t({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new zi(this.material)}render(t,s,o){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=o.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(s),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class mr extends Is{constructor(t,s){super(),this.scene=t,this.camera=s,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,s,o){const n=t.getContext(),i=t.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),i.buffers.stencil.setFunc(n.ALWAYS,r,4294967295),i.buffers.stencil.setClear(a),i.buffers.stencil.setLocked(!0),t.setRenderTarget(o),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(s),this.clear&&t.clear(),t.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(n.EQUAL,1,4294967295),i.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),i.buffers.stencil.setLocked(!0)}}class gc extends Is{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class vc{constructor(t,s){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),s===void 0){const o=t.getSize(new B);this._width=o.width,this._height=o.height,s=new Rn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Dn}),s.texture.name="EffectComposer.rt1"}else this._width=s.width,this._height=s.height;this.renderTarget1=s,this.renderTarget2=s.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new mc(Aa),this.copyPass.material.blending=za,this.clock=new $a}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,s){this.passes.splice(s,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const s=this.passes.indexOf(t);s!==-1&&this.passes.splice(s,1)}isLastEnabledPass(t){for(let s=t+1;s<this.passes.length;s++)if(this.passes[s].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const s=this.renderer.getRenderTarget();let o=!1;for(let n=0,i=this.passes.length;n<i;n++){const r=this.passes[n];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,o),r.needsSwap){if(o){const a=this.renderer.getContext(),d=this.renderer.state.buffers.stencil;d.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),d.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}mr!==void 0&&(r instanceof mr?o=!0:r instanceof gc&&(o=!1))}}this.renderer.setRenderTarget(s)}reset(t){if(t===void 0){const s=this.renderer.getSize(new B);this._pixelRatio=this.renderer.getPixelRatio(),this._width=s.width,this._height=s.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,s){this._width=t,this._height=s;const o=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(o,n),this.renderTarget2.setSize(o,n);for(let i=0;i<this.passes.length;i++)this.passes[i].setSize(o,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const yc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class bc extends Is{constructor(){super();const t=yc;this.uniforms=Wn.clone(t.uniforms),this.material=new Ha({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new zi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,s,o){this.uniforms.tDiffuse.value=o.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Wr.getTransfer(this._outputColorSpace)===Wa&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Xa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ya?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Va?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Xr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ja?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===qa?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Qa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(s),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class wc extends Is{constructor(t,s,o=null,n=null,i=null){super(),this.scene=t,this.camera=s,this.overrideMaterial=o,this.clearColor=n,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new G}render(t,s,o){const n=t.autoClear;t.autoClear=!1;let i,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(i=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:o),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=n}}const Mc={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new G(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Es extends Is{constructor(t,s,o,n){super(),this.strength=s!==void 0?s:1,this.radius=o,this.threshold=n,this.resolution=t!==void 0?new B(t.x,t.y):new B(256,256),this.clearColor=new G(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Rn(i,r,{type:Dn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const p=new Rn(i,r,{type:Dn});p.texture.name="UnrealBloomPass.h"+c,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);const l=new Rn(i,r,{type:Dn});l.texture.name="UnrealBloomPass.v"+c,l.texture.generateMipmaps=!1,this.renderTargetsVertical.push(l),i=Math.round(i/2),r=Math.round(r/2)}const a=Mc;this.highPassUniforms=Wn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new _t({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const d=[3,5,7,9,11];i=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(d[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new B(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=s,this.compositeMaterial.uniforms.bloomRadius.value=.1;const f=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=f,this.bloomTintColors=[new dt(1,1,1),new dt(1,1,1),new dt(1,1,1),new dt(1,1,1),new dt(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Aa;this.copyUniforms=Wn.clone(h.uniforms),this.blendMaterial=new _t({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Do,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new G,this.oldClearAlpha=1,this.basic=new Xn,this.fsQuad=new zi(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,s){let o=Math.round(t/2),n=Math.round(s/2);this.renderTargetBright.setSize(o,n);for(let i=0;i<this.nMips;i++)this.renderTargetsHorizontal[i].setSize(o,n),this.renderTargetsVertical[i].setSize(o,n),this.separableBlurMaterials[i].uniforms.invSize.value=new B(1/o,1/n),o=Math.round(o/2),n=Math.round(n/2)}render(t,s,o,n,i){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),i&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=o.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=o.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let d=0;d<this.nMips;d++)this.fsQuad.material=this.separableBlurMaterials[d],this.separableBlurMaterials[d].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[d].uniforms.direction.value=Es.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[d]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[d].uniforms.colorTexture.value=this.renderTargetsHorizontal[d].texture,this.separableBlurMaterials[d].uniforms.direction.value=Es.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[d]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[d];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,i&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(o),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeparableBlurMaterial(t){const s=[];for(let o=0;o<t;o++)s.push(.39894*Math.exp(-.5*o*o/(t*t))/t);return new _t({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new B(.5,.5)},direction:{value:new B(.5,.5)},gaussianCoefficients:{value:s}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new _t({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Es.BlurDirectionX=new B(1,0);Es.BlurDirectionY=new B(0,1);function en(e){return Math.max(0,Math.min(1,e))}function Mn(e,t,s){const o=en((s-e)/(t-e));return o*o*(3-2*o)}function ms(e,t,s){return e+(t-e)*s}function Sc(e){const s=en(e)*3,o=Math.min(2,Math.floor(s)),n=s-o,i=n*n*(3-2*n);return o+ms(n,i,.72)}function Tc(e){const t=[],s=[],o=[],n=Y=>(t.push(Y),Y),i=Y=>(s.push(Y),Y),r=Y=>(s.push(Y),o.push(Y),Y),a=new pt;a.name="ChronometerRingAssembly",a.visible=!1;const d=new pt;a.add(d);const f=new pt;d.add(f);const h=new pt;d.add(h);const c=new pt;d.add(c);const p=new pt;c.add(p);const l=new pt;c.add(l);const u=[new B(1.66,-.14),new B(1.74,-.14),new B(1.78,-.1),new B(1.98,-.1),new B(2.02,-.18),new B(2.11,-.18),new B(2.15,-.13),new B(2.15,-.03),new B(2.12,-.015),new B(2.12,.015),new B(2.15,.03),new B(2.15,.13),new B(2.11,.18),new B(2.02,.18),new B(1.98,.09),new B(1.78,.09),new B(1.74,.15),new B(1.66,.15),new B(1.66,-.14)],m=n(new tn(u,56)),v=r(new Re({color:2105396,metalness:.92,roughness:.32,normalMap:e.brushedNormal,normalScale:new B(.12,.12),roughnessMap:e.brushedRoughness,transparent:!1,depthWrite:!0,opacity:1})),y=new de(m,v);y.rotation.x=Math.PI*.5,h.add(y);const w=n(new Co(1.72,.012,10,56)),b=r(new Re({color:7231183,emissive:new G("#6E56CF"),emissiveIntensity:.45,metalness:.8,roughness:.22,transparent:!1,depthWrite:!0,opacity:1})),M=new de(w,b);M.position.z=.155,h.add(M);const T=[new B(1.36,-.075),new B(1.64,-.075),new B(1.67,-.045),new B(1.67,.045),new B(1.64,.085),new B(1.4,.085),new B(1.35,.05),new B(1.35,-.05),new B(1.36,-.075)],x=n(new tn(T,56)),C=i(new Yn({color:2760788,emissive:new G("#6E56CF"),emissiveIntensity:.14,roughness:.12,metalness:.1,clearcoat:1,clearcoatRoughness:.08,ior:1.5,reflectivity:.9,envMapIntensity:1.45,transparent:!0,depthWrite:!1,opacity:.56})),A=new de(x,C);A.rotation.x=Math.PI*.5,h.add(A);const E=60,k=E-4,U=n(new to(1,1,1)),D=r(new Re({color:16777215,metalness:.86,roughness:.24,transparent:!1,depthWrite:!0,opacity:1})),H=new Vt(U,D,k),K=new Ko,oe=new G("#ECEAF4"),Ee=new G("#34324D"),se=1.88;let Z=0;for(let Y=0;Y<E;Y++){if(Y%15===0)continue;const Se=Y/E*Math.PI*2,ve=Y%5===0,De=ve?.135:.075,ie=ve?.022:.011,He=ve?.036:.022,Ie=Math.sin(Se),I=Math.cos(Se);K.position.set(Ie*se,I*se,.112),K.rotation.set(0,0,-Se),K.scale.set(ie,De,He),K.updateMatrix(),H.setMatrixAt(Z,K.matrix),H.setColorAt(Z,ve?oe:Ee),Z++}H.instanceMatrix.needsUpdate=!0,H.instanceColor&&(H.instanceColor.needsUpdate=!0),H.matrixAutoUpdate=!1,H.updateMatrix(),h.add(H);const we=n(new fo(.06,.025,.05,8)),g=n(new fo(.092,.112,.055,12)),_=[],ee=[],ue=2.045;for(let Y=0;Y<4;Y++){const Se=Y*Math.PI*.5,ve=Math.sin(Se)*ue,De=Math.cos(Se)*ue,ie=new de(g,v);ie.position.set(ve,De,.175),ie.rotation.x=Math.PI*.5,ie.rotation.y=Se,h.add(ie);const He=r(new Re({color:new G("#9B87F5"),emissive:new G("#9B87F5"),emissiveIntensity:.35,metalness:.24,roughness:.14,flatShading:!0,transparent:!1,depthWrite:!0,opacity:1}));_.push(He);const Ie=new de(we,He);Ie.position.set(ve,De,.205),Ie.rotation.order="ZXY",Ie.rotation.set(-Math.PI*.5,0,-Se),Ie.scale.set(.92,1,1.28),h.add(Ie),ee.push(Ie)}const Ae=n(new Za(.032,.21,4)),J=r(new Re({color:15526644,emissive:new G("#C4B5FD"),emissiveIntensity:.55,metalness:.85,roughness:.18,flatShading:!0,transparent:!1,depthWrite:!0,opacity:1})),Ce=new de(Ae,J);Ce.position.set(0,2.27,.19),Ce.rotation.set(0,Math.PI*.25,Math.PI),f.add(Ce);const q=n(new Co(1.24,.026,12,56)),pe=r(new Re({color:2499645,metalness:.9,roughness:.28,normalMap:e.brushedNormal,normalScale:new B(.12,.12),transparent:!1,depthWrite:!0,opacity:1})),Pe=new de(q,pe);c.add(Pe);const qe=n(new fo(.88,.92,.04,40)),z=r(new Re({color:1184290,metalness:.85,roughness:.38,normalMap:e.brushedNormal,normalScale:new B(.08,.08),transparent:!1,depthWrite:!0,opacity:1})),W=new de(qe,z);W.rotation.x=Math.PI*.5,W.position.z=-.08,p.add(W);const V=n(new Co(.62,.008,8,40)),fe=n(new Co(.34,.007,8,32)),he=i(new Re({color:10328757,emissive:new G("#6E56CF"),emissiveIntensity:.24,metalness:.85,roughness:.28,transparent:!0,depthWrite:!1,opacity:.72})),$=new de(V,he);$.position.z=-.056,p.add($);const S=new de(fe,he);S.position.z=-.038,p.add(S);const R=n(new to(.008,.22,.008));for(let Y=0;Y<4;Y++){const Se=Y*Math.PI*.5,ve=new de(R,he);ve.position.set(Math.sin(Se)*.29,Math.cos(Se)*.29,-.047),ve.rotation.z=-Se,p.add(ve)}const me=n(new Ja(.115,20,14)),$e=r(new Re({color:2957148,emissive:new G("#6E56CF"),emissiveIntensity:.26,metalness:.82,roughness:.18,transparent:!1,depthWrite:!0,opacity:1})),L=new de(me,$e);L.position.z=-.048,L.scale.set(1,1,.42),p.add(L);const Be=n(new Co(.125,.014,10,32)),re=new de(Be,v);re.position.z=-.048,p.add(re);const Oe=n(new Co(1.04,.015,10,48,Math.PI*1.35)),Me=r(new Re({color:10192885,emissive:new G("#6E56CF"),emissiveIntensity:.55,metalness:.72,roughness:.2,transparent:!1,depthWrite:!0,opacity:1})),We=new de(Oe,Me);l.add(We);const ne=n(new fo(.006,.016,.18,6)),ye=new de(ne,pe);ye.rotation.z=Math.PI*.5,ye.position.set(-1.31,0,0),c.add(ye);const ke=new de(ne,pe);ke.rotation.z=-Math.PI*.5,ke.position.set(1.31,0,0),c.add(ke);const ge=n(new fo(.003,.014,.24,4)),ut=new de(ge,Me);ut.position.set(0,1.13,0),ut.rotation.set(0,Math.PI*.25,Math.PI),c.add(ut);const te=new de(ge,Me);te.position.set(0,-1.13,0),te.rotation.set(0,Math.PI*.25,0),c.add(te);const ht=new G("#9B87F5"),tt=new G("#C4B5FD"),rt=new G;let Xe=-1,je=null;const Je=[-1,-1,-1,-1];function Q(Y,Se,ve,De){const ie=Y>=.452&&Y<.622;if(a.visible=ie,!ie)return;const He=Mn(.452,.476,Y),Ie=Mn(.452,.476,Y),I=Mn(.595,.622,Y),N=1-Mn(.598,.622,Y),ae=en(Ie*N),F=en((Y-.47)/(.6-.47)),ce=Sc(F),X=ce*Math.PI*.5,le=(1-He)*-.45;h.rotation.z=X+le,c.rotation.z=-X*.45-le*.5,c.rotation.x=Math.sin(F*Math.PI*2+Se*.35)*.16*(1-I*.7),c.rotation.y=Math.cos(F*Math.PI*2+Se*.28)*.2*(1-I*.7),p.rotation.z=-X*.15-Se*.06,l.rotation.z=X*.28+Se*.12;const ot=ms(-.08,-Math.PI*.42,I),Te=1-I*.65;d.rotation.x=ot+ve.smoothY*.14*Te,d.rotation.y=ve.smoothX*.2*Te,d.rotation.z=-ve.smoothX*.05*Te;const Ye=De?.56:.8,Ze=ms(.42,1,He),et=ms(1,1.06,I),Ke=Ye*Ze*et;a.scale.setScalar(Ke),a.position.set(0,De?.7:.08,ms(-.35,0,He));const Ve=ae>=.995,Ge=Ve?1:ae,Qe=Math.abs(Ge-Xe)>1e-4;if(Ve!==je){for(const lt of o)lt.transparent=!Ve,lt.depthWrite=Ve;je=Ve}Qe&&(v.opacity=Ge,b.opacity=Ge,b.emissiveIntensity=.45*Ge,C.opacity=.56*Ge,C.emissiveIntensity=.14*Ge,D.opacity=Ge,J.opacity=Ge,J.emissiveIntensity=.55*Ge,pe.opacity=Ge,z.opacity=Ge,he.opacity=.72*Ge,he.emissiveIntensity=.24*Ge,$e.opacity=Ge,$e.emissiveIntensity=.26*Ge,Me.opacity=Ge,Me.emissiveIntensity=.55*Ge,Xe=Ge);const yt=.14+.04*Math.sin(Se*2.6);for(let lt=0;lt<4;lt++){const gt=Math.abs(ce-lt),st=en(1-gt*1.45),ft=Math.abs(st-Je[lt])>1e-4;if(st===0&&!ft&&!Qe)continue;const Pt=_[lt],lo=ee[lt];if((ft||Qe)&&(rt.copy(ht).lerp(tt,st),Pt.color.copy(rt),Pt.emissive.copy(rt),Pt.emissiveIntensity=ms(.35,.95,st)*Ge,Pt.opacity=Ge,Je[lt]=st),st>0||ft){const mt=1+st*yt;lo.scale.set(.92*mt,1*mt,1.28*mt)}}}function _e(){for(const Y of t)Y.dispose();for(const Y of s)Y.dispose()}return{group:a,update:Q,dispose:_e}}function gs(e,t=!1){const s=e[0].index!==null,o=new Set(Object.keys(e[0].attributes)),n=new Set(Object.keys(e[0].morphAttributes)),i={},r={},a=e[0].morphTargetsRelative,d=new ss;let f=0;for(let h=0;h<e.length;++h){const c=e[h];let p=0;if(s!==(c.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const l in c.attributes){if(!o.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+l+'" attribute exists among all geometries, or in none of them.'),null;i[l]===void 0&&(i[l]=[]),i[l].push(c.attributes[l]),p++}if(p!==o.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==c.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const l in c.morphAttributes){if(!n.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[l]===void 0&&(r[l]=[]),r[l].push(c.morphAttributes[l])}if(t){let l;if(s)l=c.index.count;else if(c.attributes.position!==void 0)l=c.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;d.addGroup(f,l,h),f+=l}}if(s){let h=0;const c=[];for(let p=0;p<e.length;++p){const l=e[p].index;for(let u=0;u<l.count;++u)c.push(l.getX(u)+h);h+=e[p].attributes.position.count}d.setIndex(c)}for(const h in i){const c=gr(i[h]);if(!c)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;d.setAttribute(h,c)}for(const h in r){const c=r[h][0].length;if(c===0)break;d.morphAttributes=d.morphAttributes||{},d.morphAttributes[h]=[];for(let p=0;p<c;++p){const l=[];for(let m=0;m<r[h].length;++m)l.push(r[h][m][p]);const u=gr(l);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;d.morphAttributes[h].push(u)}}return d}function gr(e){let t,s,o,n=-1,i=0;for(let f=0;f<e.length;++f){const h=e[f];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(s===void 0&&(s=h.itemSize),s!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(o===void 0&&(o=h.normalized),o!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;i+=h.count*s}const r=new t(i),a=new Rt(r,s,o);let d=0;for(let f=0;f<e.length;++f){const h=e[f];if(h.isInterleavedBufferAttribute){const c=d/s;for(let p=0,l=h.count;p<l;p++)for(let u=0;u<s;u++){const m=h.getComponent(p,u);a.setComponent(p+c,u,m)}}else r.set(h.array,d);d+=h.count*s}return n!==void 0&&(a.gpuType=n),a}const pi=["oct-3d-drusen","energy-management-system","icu-los-predictor","ride-sharing-app","fpga-mmx-embedded","tropical-grandprix"],vo=1.65,as=1.18,$o=1.82,vr=.58,Cc=.78,Pc=.28,hi=.736,kc=.76,yr=.76,br=.81,xc=.775,Ac=.815,Ec=.88,wr=.93,ls=new G(460557),Ic=new G(1381414),Mr=new G(7038863),_c=new G(11973329),Rc=new G(10192885),Dc=new G(2499899);function Ea(e){return e<0?0:e>1?1:e}function ct(e,t,s){return e+(t-e)*s}function ho(e,t,s){const o=Ea((s-e)/(t-e));return o*o*(3-2*o)}function Cs(e,t){const s=e.attributes.position;for(let o=0;o<s.count;o++){const n=s.getX(o),i=s.getY(o),r=s.getZ(o),a=n/t,d=t+r;s.setXYZ(o,d*Math.sin(a),i,d*Math.cos(a)-t)}s.needsUpdate=!0,e.computeVertexNormals(),e.computeBoundingBox(),e.computeBoundingSphere()}function Sr(e,t,s,o,n,i,r){const a=new to(e,t,s,12,2,2),d=a.attributes.position,f=t*.5,h=s*.5;for(let c=0;c<d.count;c++){let p=d.getY(c);const l=d.getZ(c);Math.abs(l)>h*.85&&Math.abs(p)>f*.85&&(p-=Math.sign(p)*o),d.setY(c,p+n),d.setZ(c,l+i)}return d.needsUpdate=!0,Cs(a,r),a}function Tr(e,t,s,o,n,i,r){const a=new to(e,t,s,2,1,2),d=a.attributes.position,f=e*.5,h=s*.5;for(let c=0;c<d.count;c++){let p=d.getX(c);const l=d.getZ(c);Math.abs(l)>h*.85&&Math.abs(p)>f*.85&&(p-=Math.sign(p)*o),d.setX(c,p+n),d.setZ(c,l+i)}return d.needsUpdate=!0,Cs(a,r),a}function Cr(e,t,s){const o=new So,n=.14,i=.018;o.moveTo(-n,-i),o.lineTo(n,-i),o.lineTo(n*.82,i),o.lineTo(-n*.82,i),o.closePath();const r=new Et(o,{depth:.048,bevelEnabled:!0,bevelThickness:.006,bevelSize:.006,bevelSegments:2,curveSegments:2});return r.translate(0,e,t-.024),Cs(r,s),r}function Fc(){const t=new fo(.72,.75,2.04,96,24,!0),s=t.attributes.position;for(let o=0;o<s.count;o++){const n=s.getX(o),i=s.getY(o),r=s.getZ(o),a=Math.hypot(n,r);if(a<.001)continue;const d=Math.atan2(r,n),f=Ea((i+2.04*.5)/2.04),h=ho(0,.09,f)*(1-ho(.91,1,f)),c=.018*Math.sin(f*Math.PI),p=.5+.5*Math.cos(d*24),l=.046*Math.pow(p,1.15)*h,m=(a+c-l)/a;s.setX(o,n*m),s.setZ(o,r*m)}return s.needsUpdate=!0,t.computeVertexNormals(),t}function Pr(e){if(e){const a=[[0,0],[1.3,0],[1.34,.018],[1.34,.052],[1.29,.066],[1.24,.066],[1.24,.133],[1.18,.147],[1.08,.147],[1.08,.217],[1,.2345],[.92,.2345],[.92,.294],[.86,.3115],[0,.3115]].map(([f,h])=>new B(f,1.4865-h)).reverse(),d=new tn(a,48);return d.computeVertexNormals(),d}const s=[[0,0],[1.38,0],[1.38,.075],[1.32,.095],[1.24,.095],[1.24,.19],[1.18,.21],[1.08,.21],[1.08,.31],[1,.335],[.92,.335],[.92,.42],[.86,.445],[0,.445]].map(([n,i])=>new B(n,-1.62+i)),o=new tn(s,48);return o.computeVertexNormals(),o}function Lc(e){const t=new pt;t.name="gallery-column-assembly",t.visible=!1;const s=[],o=[],n=L=>(s.push(L),L),i=L=>(o.push(L),L),r=new pt;r.name="gallery-column-core",t.add(r);const a=i(new Re({color:1381414,metalness:.82,roughness:.25,normalMap:e.brushedNormal,normalScale:new B(.42,.42),roughnessMap:e.brushedRoughness,transparent:!1,depthWrite:!0})),d=i(new Re({color:7038863,emissive:3683930,emissiveIntensity:.26,metalness:.82,roughness:.24,normalMap:e.brushedNormal,normalScale:new B(.3,.3),transparent:!1,depthWrite:!0})),f=i(new Re({color:7038863,emissive:3683930,emissiveIntensity:.26,metalness:.82,roughness:.24,normalMap:e.brushedNormal,normalScale:new B(.3,.3),transparent:!1,depthWrite:!0})),h=i(new Re({color:11973329,emissive:5196659,emissiveIntensity:.24,metalness:.88,roughness:.18,normalMap:e.brushedNormal,normalScale:new B(.22,.22),transparent:!1,depthWrite:!0})),c=i(new Re({color:1578028,emissive:7231183,emissiveIntensity:.2,roughness:.09,metalness:.18,envMapIntensity:1.35,transparent:!0,opacity:.38,depthWrite:!1})),p=i(new Re({color:10192885,emissive:7231183,emissiveIntensity:.5,roughness:.2,metalness:.1,transparent:!1,depthWrite:!0})),l=Fc(),u=Pr(!1),m=Pr(!0),v=n(gs([l,u,m],!1));l.dispose(),u.dispose(),m.dispose(),v.computeBoundingBox(),v.computeBoundingSphere();const y=new de(v,a);y.name="column-fluted-obsidian",r.add(y);const w=new Co(1.242,.013,8,48);w.rotateX(Math.PI*.5);const b=new Co(.925,.012,8,48);b.rotateX(Math.PI*.5);const M=[w.clone().translate(0,-1.43,0),b.clone().translate(0,-1.2,0),b.clone().translate(0,1.192,0),w.clone().translate(0,1.353,0)];w.dispose(),b.dispose();const T=n(gs(M,!1));for(const L of M)L.dispose();T.computeBoundingBox(),T.computeBoundingSphere();const x=new de(T,f);x.name="column-trim-rings",r.add(x);const C=n(new Co(1.322,.0085,8,48));C.rotateX(Math.PI*.5),C.translate(0,1.477,0),C.computeBoundingBox(),C.computeBoundingSphere();const A=new de(C,h);A.name="column-top-chamfer-ring",r.add(A);const E=n(new fo(.84,.86,2.38,48,1,!0)),k=new de(E,c);k.name="column-smoked-glass-core",r.add(k);const U=n(new fo(.18,.18,2.48,24,1)),D=new de(U,p);D.name="column-amethyst-light-rod",r.add(D);const H=new pt;H.name="gallery-panels-group",t.add(H);const K=n(new Fo(as,$o,12,1));K.translate(0,0,.008),Cs(K,vo);const oe=n(new to(as+.04,$o+.04,.036,12,1,1));oe.translate(0,0,-.015),Cs(oe,vo);const Ee=Sr(as+.088,.038,.064,.008,$o*.5+.019,-.01,vo),se=Sr(as+.088,.038,.064,.008,-.929,-.01,vo),Z=Tr(.038,$o,.064,.008,-.615,-.01,vo),we=Tr(.038,$o,.064,.008,as*.5+.025,-.01,vo),g=n(gs([Ee,se,Z,we],!1));Ee.dispose(),se.dispose(),Z.dispose(),we.dispose(),g.computeBoundingBox(),g.computeBoundingSphere();const _=Cr($o*.5+.034,-.014,vo),ee=Cr(-.9440000000000001,-.014,vo),ue=n(gs([_,ee],!1));_.dispose(),ee.dispose(),ue.computeBoundingBox(),ue.computeBoundingSphere();const Ae=new to(as-.06,.008,.012,12,1,1);Ae.translate(0,0,.014),Cs(Ae,vo);const J=$o*.5-.002,Ce=Ae.clone().translate(0,J,0),q=Ae.clone().translate(0,-J,0);Ae.dispose();const pe=n(gs([Ce,q],!1));Ce.dispose(),q.dispose(),pe.computeBoundingBox(),pe.computeBoundingSphere();const Pe=i(new Re({color:921375,emissive:1578028,emissiveIntensity:.24,roughness:.12,metalness:.2,envMapIntensity:1.3,transparent:!0,opacity:.92,depthWrite:!1})),qe=i(new Re({color:2499899,metalness:.88,roughness:.28,normalMap:e.brushedNormal,normalScale:new B(.35,.35),roughnessMap:e.brushedRoughness,transparent:!1,depthWrite:!0})),z=new Vt(g,qe,pi.length);z.name="gallery-panel-frames",z.instanceMatrix.setUsage(eo),z.frustumCulled=!1,H.add(z);const W=new Vt(ue,d,pi.length);W.name="gallery-panel-clasps",W.instanceMatrix.setUsage(eo),W.frustumCulled=!1,H.add(W);const V=pi.map((L,Be)=>{const re=new pt;re.name=`gallery-monolith-${L}`,H.add(re);const Oe=e.panelTextures[L]??null,Me=i(new Re({map:Oe,emissiveMap:Oe,emissive:new G(16777215),emissiveIntensity:vr,roughness:.28,metalness:.08,transparent:!0,opacity:1})),We=i(new Re({color:10328757,emissive:7231183,emissiveIntensity:.24,metalness:.85,roughness:.22,transparent:!0,opacity:1})),ne=new de(K,Me);ne.name=`gallery-panel-${L}`,ne.userData={projectId:L,panelIndex:Be},re.add(ne);const ye=new de(oe,Pe);ye.name=`gallery-backing-${L}`,re.add(ye);const ke=new de(pe,We);ke.name=`gallery-fillets-${L}`,re.add(ke);const ge=(Be-2.5)*(Math.PI/3);return{root:re,frontMesh:ne,frontMat:Me,accentMat:We,cylAngle:ge,hoverAmount:0}}),fe=V.map(L=>L.frontMesh);let he=-1,$=null;function S(){return fe}function R(L){he=L}function me(L,Be,re,Oe){if(L<hi||L>.935){t.visible=!1,$=Be;return}t.visible=!0;const Me=$===null?.016:Math.min(Math.max(Be-$,.001),.05);$=Be;const We=ho(hi,kc,L),ne=ho(hi,.75,L),ye=ho(yr,br,L),ke=1-ho(xc,Ac,L),ge=ho(Ec,wr,L),ut=1-ho(.892,wr,L),te=ne*ut,ht=ho(.79,.825,L)*(1-ho(.88,.902,L)),tt=ct(-Math.PI*.92,0,We),rt=ct(-6.5,0,We),Xe=Oe?.72:1,je=ct(1,.24,ye),Je=te*je*ke,Q=Xe*ct(1,.76,ye)*ct(.55,1,ke);r.visible=Je>.002,r.position.set(0,rt-ge*1.15,ct(0,-2.55,ye)),r.rotation.y=tt+Be*.08*(1-ye*.5),r.scale.set(Q,Q*ct(1,.08,ge),Q),a.color.copy(ls).lerp(Ic,Je),a.envMapIntensity=Je;const _e=te*ct(1,.45,ye)*ke;f.color.copy(ls).lerp(Mr,_e),f.envMapIntensity=_e,f.emissiveIntensity=.26*_e,h.color.copy(ls).lerp(_c,_e),h.envMapIntensity=_e,h.emissiveIntensity=.24*_e,c.opacity=.38*te*ct(1,.35,ye)*ke,c.emissiveIntensity=(.2+.04*Math.sin(Be*1.8))*ct(1,.3,ye)*ke;const Y=te*ct(1,.22,ye)*ke;p.color.copy(ls).lerp(Rc,Y),p.envMapIntensity=Y,p.emissiveIntensity=(.5+.05*Math.sin(Be*2.1))*ct(1,.25,ye)*ke,d.color.copy(ls).lerp(Mr,te),d.envMapIntensity=te,d.emissiveIntensity=.26*te,Pe.opacity=.92*te,qe.color.copy(ls).lerp(Dc,te),qe.envMapIntensity=te;const Se=1-Math.exp(-10*Me);for(let De=0;De<V.length;De++){const ie=V[De],Ie=De===he?1:0;ie.hoverAmount=ct(ie.hoverAmount,Ie,Se);const I=.005*Math.abs(De-2.5),N=ho(yr+I,br+I,L),ae=ie.cylAngle+tt,F=vo*Xe,ce=F*Math.sin(ae),X=rt,le=F*Math.cos(ae),ot=ae;let Te,Ye,Ze,et,Ke;if(Oe){const kt=De%2,Eo=Math.floor(De/2),Io=kt===0?-.5:.5;Te=Io*1.48,Ye=Eo===0?1.88:Eo===1?.82:-.24,Ze=-.18-Math.abs(Io)*.18,et=-Io*.08,Ke=.58}else{const kt=(De-2.5)/2.5;Te=kt*2.65,Ye=.58,Ze=-Math.abs(kt)*.42,et=-kt*.22,Ke=.84}const Ve=Math.sin(N*Math.PI)*(Oe?.35:.65);let Ge=ct(ce,Te,N),Qe=ct(X,Ye,N),yt=ct(le,Ze,N)+Ve;const lt=ct(ot,et,N),gt=Math.sin(Be*.95+De*.85)*.018*N*(1-ge);Qe+=gt;const st=Pc*ie.hoverAmount*ht;Ge+=Math.sin(lt)*st,yt+=Math.cos(lt)*st;const ft=Oe?.18:-.08;Ge=ct(Ge,Te*.24,ge),Qe=ct(Qe,ft,ge),yt=ct(yt,-.45,ge);const Pt=ct(Xe,Ke,N),lo=Pt*ct(1,1.12,ge),mt=Pt*ct(1,.032,ge),vt=Pt*ct(1,.35,ge);ie.root.position.set(Ge,Qe,yt),ie.root.rotation.set(0,ct(lt,0,ge),0),ie.root.scale.set(lo,mt,vt),ie.root.updateMatrix(),z.setMatrixAt(De,ie.root.matrix),W.setMatrixAt(De,ie.root.matrix),ie.frontMat.opacity=te,ie.frontMat.depthWrite=te>.45,ie.frontMat.emissiveIntensity=ct(vr,Cc,ie.hoverAmount*ht)*te,ie.accentMat.opacity=te,ie.accentMat.emissiveIntensity=ct(.24,.82,ie.hoverAmount*ht)*te}z.instanceMatrix.needsUpdate=!0,W.instanceMatrix.needsUpdate=!0;const ve=(re.active?1:.45)*(1-ge);t.rotation.y=re.smoothX*.052*ve,t.rotation.x=-re.smoothY*.03*ve}function $e(){z.dispose(),W.dispose();for(const L of s)L.dispose();for(const L of o)L.dispose()}return{group:t,update:me,dispose:$e,getInteractiveMeshes:S,setHoveredIndex:R}}const Fs=7,Ls=96;function Jn(e){return Math.max(0,Math.min(1,e))}function Sn(e,t,s){const o=Jn((s-e)/(t-e));return o*o*o*(o*(o*6-15)+10)}function kr(e){return e>=1?1:1-Math.pow(2,-10*e)}function Bc(){const t=new So;t.moveTo(-5.65,-.058),t.lineTo(-4.15,.012),t.lineTo(-1.85,.052),t.lineTo(0,.072),t.lineTo(1.85,.052),t.lineTo(4.15,.012),t.lineTo(5.65,-.058),t.lineTo(5.25,-.155),t.lineTo(2.4,-.21),t.lineTo(0,-.24),t.lineTo(-2.4,-.21),t.lineTo(-5.25,-.155),t.closePath();const s=new Et(t,{depth:1.16,bevelEnabled:!0,bevelThickness:.065,bevelSize:.055,bevelOffset:0,bevelSegments:2,curveSegments:12});s.translate(0,0,-.58);const o=s.getAttribute("uv");if(o){for(let n=0;n<o.count;n++)o.setXY(n,o.getX(n)*.24,o.getY(n)*.24);o.needsUpdate=!0}return s.computeVertexNormals(),s}function Oc(){const e=new So;e.moveTo(-.134,0),e.lineTo(-.11,.98),e.lineTo(.112,.78),e.lineTo(.134,0),e.closePath();const t=new Et(e,{depth:.2,bevelEnabled:!0,bevelThickness:.022,bevelSize:.018,bevelOffset:0,bevelSegments:2});t.translate(0,0,-.1),t.rotateY(-Math.PI/2);const s=t.getAttribute("position");for(let o=0;o<s.count;o++){const n=s.getX(o),i=s.getY(o)+.016,r=s.getZ(o),a=Jn((r+.15)/.3),d=Jn(i),f=(1-a*.2)*(1-d*.16);s.setXYZ(o,n*f,i,r)}return s.needsUpdate=!0,t.computeVertexNormals(),t}function Gc(){const e=new fo(.0095,.011,.74,8,2,!1);e.scale(1,1,.65);const t=e.getAttribute("position");for(let s=0;s<t.count;s++){const o=t.getY(s)+.4,n=Jn((o-.03)/.74),i=ps.lerp(.152,.131,n);t.setY(s,o),t.setZ(s,t.getZ(s)+i)}return t.needsUpdate=!0,e.computeVertexNormals(),e}function Nc(e){const t=new pt;t.name="HorizonAssembly",t.visible=!1;const s=new pt;t.add(s);const o=Bc(),n=new Re({color:new G(1447208),emissive:new G(591892),emissiveIntensity:.12,metalness:.88,roughness:.19,normalMap:e.brushedNormal,normalScale:new B(.18,.18),roughnessMap:e.brushedRoughness,envMapIntensity:1.55}),i=new de(o,n);i.castShadow=!1,i.receiveShadow=!1,s.add(i);const r=new to(7.2,.045,.42),a=new Re({color:new G("#17152c"),metalness:.86,roughness:.34,envMapIntensity:1.05}),d=new de(r,a);d.position.set(0,-.24,-.02),s.add(d);const f=new Fo(60,40);f.rotateX(-Math.PI/2);const h={uOpacity:{value:.96}},c=new _t({uniforms:h,vertexShader:`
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
    `,transparent:!0,depthWrite:!1}),p=new de(f,c);p.position.set(0,-.02,.45),p.receiveShadow=!1,s.add(p);const l={uIntensity:{value:0},uTickStep:{value:2.95/3},uTint:{value:new G("#9B87F5")},uDeepTint:{value:new G("#6E56CF")}},u=new Fo(24,10);u.rotateX(-Math.PI/2);const m=new _t({uniforms:l,transparent:!0,depthWrite:!1,blending:Do,vertexShader:`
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
    `}),v=new de(u,m);v.position.set(0,-.017,.92),s.add(v);const y={uIntensity:{value:0},uTickStep:{value:2.95/3},uTopColor:{value:new G("#9B87F5")},uBottomColor:{value:new G("#6E56CF")}},w=new Fo(18,4.2);w.rotateX(-Math.PI/2);const b=new _t({uniforms:y,transparent:!0,depthWrite:!1,blending:Do,vertexShader:`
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
    `}),M=new de(w,b);M.position.set(0,-.014,.88),s.add(M);const T=new Yr([new dt(-5.5,.025,.1),new dt(-4.15,.084,.1),new dt(-1.85,.124,.1),new dt(0,.145,.1),new dt(1.85,.124,.1),new dt(4.15,.084,.1),new dt(5.5,.025,.1)],!1,"catmullrom",.5),x=new vi(T,40,.017,8,!1),C={uIntensity:{value:0},uOpacity:{value:.42},uEdgeColor:{value:new G("#6E56CF")},uMidColor:{value:new G("#9B87F5")},uCoreColor:{value:new G("#C4B5FD")}},A=new _t({uniforms:C,transparent:!0,depthWrite:!1,blending:Do,vertexShader:`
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
    `}),E=new de(x,A);s.add(E);const k=new vi(T,40,.0075,8,!1),U=new Re({color:new G(12891645),emissive:new G(9139445),emissiveIntensity:.78,metalness:.35,roughness:.14}),D=new de(k,U);s.add(D);const H=Oc(),K=new Re({color:new G(1775922),emissive:new G(723224),emissiveIntensity:.14,metalness:.88,roughness:.18,normalMap:e.brushedNormal,normalScale:new B(.18,.18),envMapIntensity:1.65}),oe=new Vt(H,K,Fs);oe.instanceMatrix.setUsage(eo),oe.castShadow=!1,oe.receiveShadow=!1,s.add(oe);const Ee=new to(.32,.055,.36),se=new Re({color:new G(2630982),metalness:.88,roughness:.26,envMapIntensity:1.5}),Z=new Vt(Ee,se,Fs);Z.instanceMatrix.setUsage(eo),s.add(Z);const we=Gc(),g=new Re({color:new G(12891645),emissive:new G(10192885),emissiveIntensity:.62,metalness:.25,roughness:.22}),_=new Vt(we,g,Fs);_.instanceMatrix.setUsage(eo),s.add(_);const ee=new Fo(.24,1);ee.translate(0,.5,0),ee.rotateY(Math.PI);const ue={uIntensity:{value:0},uColor:{value:new G("#8B74F5")}},Ae=new _t({uniforms:ue,transparent:!0,depthWrite:!1,blending:Do,vertexShader:`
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
    `}),J=new Vt(ee,Ae,Fs);J.instanceMatrix.setUsage(eo),s.add(J);const Ce=[-3.6,-2.4,-1.2,0,1.2,2.4,3.6],q=[.72,.86,1.02,1.18,1.02,.86,.72],pe=new Ko,Pe=new Ko;Pe.rotation.order="YXZ";let qe=-1,z=null;const W=new Float32Array(Ls*3),V=new Float32Array(Ls),fe=new Float32Array(Ls),he=new Float32Array(Ls*3),$=[new G("#9B87F5"),new G("#C4B5FD"),new G("#9D9AB5")],S=re=>{const Oe=Math.sin(re*12.9898+78.233)*43758.5453;return Oe-Math.floor(Oe)};for(let re=0;re<Ls;re++){const Oe=S(re*3+1),Me=S(re*3+2),We=S(re*3+3);let ne=(Oe-.5)*11.6;const ye=Me*2.2-.35,ke=(We-.5)*3.4-.4;ne<-1.8&&ye>.9&&(ne=Math.abs(ne)),W[re*3]=ne,W[re*3+1]=ye,W[re*3+2]=ke,V[re]=S(re+101)*Math.PI*2,fe[re]=.045+S(re+211)*.055;const ge=$[re%$.length];he[re*3]=ge.r,he[re*3+1]=ge.g,he[re*3+2]=ge.b}const R=new ss;R.setAttribute("position",new Rt(W,3)),R.setAttribute("color",new Rt(he,3)),R.setAttribute("aPhase",new Rt(V,1)),R.setAttribute("aSpeed",new Rt(fe,1));const me=typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1,$e={uTime:{value:0},uOpacity:{value:0},uPointScale:{value:38*me},uParticleMap:{value:e.particle}},L=new _t({uniforms:$e,transparent:!0,depthWrite:!1,blending:Do,vertexShader:`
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

        vec4 mvPosition = modelViewMatrix * vec4(finalX, wrappedY, position.z + swayZ, 1.0);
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
    `}),Be=new Ai(R,L);return t.add(Be),{group:t,update(re,Oe,Me,We){if(re<.892){t.visible=!1;return}t.visible=!0;const ne=Sn(.892,.935,re),ye=kr(ne),ke=Sn(.935,1,re),ge=1-Sn(.975,1,re)*.25,ut=We?.46:1,te=We?.52:1,ht=.94+.06*ye;s.scale.setScalar(ut*ht),i.scale.set(te,1,1),d.scale.set(te,1,1),E.scale.set(te,1,1),D.scale.set(te,1,1),v.scale.set(te,1,1),M.scale.set(te,1,1);const tt=We?ps.lerp(-.42,.14,ye):ps.lerp(-1.05,-.1,ye)-ke*.04,rt=We?ps.lerp(.52,.4,ye):ps.lerp(.34,.24,ye)-ke*.015,Xe=.035*(1-ke*.35),je=Me.smoothX*Xe,Je=rt+Me.smoothY*(Xe*.55);s.position.set(0,tt,ps.lerp(-.6,0,ye)),s.rotation.set(Je,je,0),n.emissiveIntensity=.12*ne*ge,h.uOpacity.value=.96*ne*ge,p.visible=h.uOpacity.value>.002;const Q=.94+Math.sin(Oe*1.15)*.06,_e=ne*Q*ge,Y=_e*.78;C.uIntensity.value=_e,C.uOpacity.value=.42*ne*ge,E.visible=C.uOpacity.value>.002,l.uIntensity.value=Y,v.visible=Y>.002,y.uIntensity.value=Y,M.visible=Y>.002,ue.uIntensity.value=_e,J.visible=_e>.002,U.emissiveIntensity=ne*.78*Q*ge,g.emissiveIntensity=ne*.62*Q*ge,K.emissiveIntensity=.14*(.65+.35*ne)*ge;const Se=We?.92:2.95/3.6,ve=1.2*Se;l.uTickStep.value=ve,y.uTickStep.value=ve;const De=Math.min(re,.95);if(Math.abs(De-qe)>1e-5||We!==z){qe=De,z=We;const He=.32;for(let Ie=0;Ie<Fs;Ie++){const I=Ce[Ie]*te*Se,ae=Math.abs(Ce[Ie])/3.6*.35,F=Sn(.896+ae*.022,.942+ae*.018,re),ce=kr(F),X=q[Ie]*Math.max(.001,ce);pe.position.set(I,0,-.02),pe.rotation.set(0,He,0),pe.scale.set(1,X,1),pe.updateMatrix(),oe.setMatrixAt(Ie,pe.matrix),_.setMatrixAt(Ie,pe.matrix),pe.position.set(I,.018,-.02),pe.rotation.set(0,He,0),pe.scale.set(1,Math.max(.001,ce),1),pe.updateMatrix(),Z.setMatrixAt(Ie,pe.matrix),Pe.position.set(I,-.012,.56),Pe.rotation.set(Math.PI/2,He,0),Pe.scale.set(1,X*.9,1),Pe.updateMatrix(),J.setMatrixAt(Ie,Pe.matrix)}oe.instanceMatrix.needsUpdate=!0,Z.instanceMatrix.needsUpdate=!0,_.instanceMatrix.needsUpdate=!0,J.instanceMatrix.needsUpdate=!0}const ie=ne*.32*ge;$e.uTime.value=Oe,$e.uOpacity.value=ie,Be.visible=ie>.002,Be.position.x=Me.smoothX*.18,Be.position.y=Me.smoothY*.08},dispose(){o.dispose(),n.dispose(),r.dispose(),a.dispose(),f.dispose(),c.dispose(),u.dispose(),m.dispose(),w.dispose(),b.dispose(),x.dispose(),A.dispose(),k.dispose(),U.dispose(),H.dispose(),K.dispose(),Ee.dispose(),se.dispose(),we.dispose(),g.dispose(),ee.dispose(),Ae.dispose(),R.dispose(),L.dispose()}}}const xr=2400,qt=18;function $i(e){return e<0?0:e>1?1:e}function fi(e,t,s){const o=$i((s-e)/(t-e));return o*o*(3-2*o)}function Tn(e,t,s){const o=$i((s-e)/(t-e));return o*o*o*(o*(o*6-15)+10)}function Uc(e){let t=e>>>0;return()=>{t=t+1831565813|0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function Hi(e){const t=e.attributes.position,s=e.attributes.uv;if(!(!t||!s)){for(let o=0;o<t.count;o++){const n=t.getX(o),i=t.getY(o),r=t.getZ(o);s.setXY(o,(n+r)*.25,i*.25)}s.needsUpdate=!0}}function zc(e){const t=[[.03,-1.78],[.34,-1.78],[.54,-1.56],[.54,-.96],[.46,-.82],[.46,-.46],[.56,-.32],[.56,.34],[.46,.48],[.46,.84],[.54,.98],[.54,1.54],[.24,1.78],[.03,1.78],[.03,.88],[.18,.72],[.18,-.72],[.03,-.88]],s=e===1?t:t.slice().reverse().map(([n,i])=>[-n,i]),o=new So;o.moveTo(s[0][0],s[0][1]);for(let n=1;n<s.length;n++)o.lineTo(s[n][0],s[n][1]);return o.closePath(),o}function Ar(e){const t=zc(e),s=new Et(t,{depth:.46,bevelEnabled:!0,bevelThickness:.14,bevelSize:.085,bevelSegments:2,curveSegments:8});if(s.translate(0,0,-.23),s.computeBoundingBox(),s.boundingBox){const o=s.boundingBox.max.y-s.boundingBox.min.y;if(o>0){const i=3.8/o;s.scale(1,i,1)}}return Hi(s),s}function $c(){const t=new So;for(let o=0;o<6;o++){const n=o/6*Math.PI*2+Math.PI/6,i=Math.cos(n)*.36,r=Math.sin(n)*.36;o===0?t.moveTo(i,r):t.lineTo(i,r)}t.closePath();const s=new Et(t,{depth:2.32,bevelEnabled:!0,bevelThickness:.14,bevelSize:.065,bevelSegments:3,curveSegments:1});return s.translate(0,0,-1.16),s.rotateX(Math.PI/2),s}function Er(e,t,s,o){const n=e+(t-e)*.55,i=Math.min(.025,s*.32),r=[new B(e+i,-s),new B(n,-s),new B(n,-s*.62),new B(t-i,-s*.62),new B(t,-s*.62+i)],a=t+.014,d=.008;o?r.push(new B(t,-s*.24),new B(t-.032,-s*.15),new B(t-.032,s*.15),new B(t,s*.24)):r.push(new B(t,-s*.22),new B(a,-s*.22+d),new B(a,s*.22-d),new B(t,s*.22)),r.push(new B(t,s*.62-i),new B(t-i,s*.62),new B(n,s*.62),new B(n,s),new B(e+i,s),new B(e,s-i),new B(e,-s+i),new B(e+i,-s));const f=new tn(r,40);return Hi(f),f}function Hc(){const e=new So;e.moveTo(-.2,-.075),e.lineTo(.16,-.075),e.lineTo(.23,-.02),e.lineTo(.23,.02),e.lineTo(.16,.075),e.lineTo(-.2,.075),e.lineTo(-.24,.032),e.lineTo(-.24,-.032),e.closePath();const t=new Et(e,{depth:.022,bevelEnabled:!0,bevelThickness:.004,bevelSize:.008,bevelSegments:1,curveSegments:1});return t.translate(0,0,-.011),t.rotateX(Math.PI/2),Hi(t),t}function Wc(e,t){const s=[];let o=0;const n=new dt,i=new dt,r=new dt,a=new dt,d=new dt,f=new dt;for(const y of e){const w=y.geometry.attributes.position;if(!w)continue;const b=y.geometry.index,M=Math.floor(b?b.count/3:w.count/3);for(let T=0;T<M;T++){const x=b?b.getX(T*3):T*3,C=b?b.getX(T*3+1):T*3+1,A=b?b.getX(T*3+2):T*3+2;n.fromBufferAttribute(w,x).applyMatrix4(y.baseMatrix),i.fromBufferAttribute(w,C).applyMatrix4(y.baseMatrix),r.fromBufferAttribute(w,A).applyMatrix4(y.baseMatrix),a.subVectors(i,n),d.subVectors(r,n),f.crossVectors(a,d);const E=f.length()*.5*y.weight;E<=1e-7||(f.normalize(),o+=E,s.push({ax:n.x,ay:n.y,az:n.z,bx:i.x,by:i.y,bz:i.z,cx:r.x,cy:r.y,cz:r.z,nx:f.x,ny:f.y,nz:f.z,ex:y.explodeOffset.x,ey:y.explodeOffset.y,ez:y.explodeOffset.z,cumArea:o}))}}const h=new Float32Array(t*3),c=new Float32Array(t*3),p=new Float32Array(t*3),l=new Float32Array(t*3),u=new Float32Array(t*3),m=Uc(10192885);for(let y=0;y<t;y++){const w=m()*o;let b=0,M=s.length-1;for(;b<M;){const oe=b+M>>>1;s[oe].cumArea<w?b=oe+1:M=oe}const T=s[b];let x=m(),C=m();x+C>1&&(x=1-x,C=1-C);const A=1-x-C,E=y*3;h[E]=A*T.ax+x*T.bx+C*T.cx,h[E+1]=A*T.ay+x*T.by+C*T.cy,h[E+2]=A*T.az+x*T.bz+C*T.cz,c[E]=T.nx,c[E+1]=T.ny,c[E+2]=T.nz,p[E]=T.ex,p[E+1]=T.ey,p[E+2]=T.ez;const k=Math.floor(m()*5),U=-.28+(m()-.5)*2.4,D=(m()-.5)*1.35,H=Math.sin((U+.28)*1.65+D*1.1)*.1,K=(k-2)*.22+H+(m()-.5)*.05;l[E]=U,l[E+1]=K,l[E+2]=D,u[E]=m(),u[E+1]=m(),u[E+2]=m()}const v=new ss;return v.setAttribute("position",new Rt(h,3)),v.setAttribute("aNormal",new Rt(c,3)),v.setAttribute("aExplodeOffset",new Rt(p,3)),v.setAttribute("aTarget",new Rt(l,3)),v.setAttribute("aSeed",new Rt(u,3)),v.computeBoundingSphere(),v}const Xc=`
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
`,Yc=`
  uniform sampler2D uParticleTex;

  varying float vColorMix;
  varying float vAlpha;

  void main() {
    vec4 sprite = texture2D(uParticleTex, gl_PointCoord);
    vec3 electricIris = vec3(0.608, 0.529, 0.961);
    vec3 coolMistPearl = vec3(0.925, 0.918, 0.957);
    vec3 color = mix(electricIris, coolMistPearl, vColorMix);

    float alpha = min(sprite.a * vAlpha * 1.15, 1.0);

    gl_FragColor = vec4(color * alpha, alpha);
  }
`;function Vc(e){const t=new pt;t.name="MonolithAssembly";const s=new pt;s.name="MonolithPivot",t.add(s);const o=new pt;o.name="MonolithSolids",s.add(o);const n=[],i=[],r=Ar(1),a=Ar(-1);n.push(r,a);const d=new Re({color:2499645,emissive:new G("#131126"),emissiveIntensity:.22,metalness:.74,roughness:.28,normalMap:e.brushedNormal,normalScale:new B(.2,.2),roughnessMap:e.brushedRoughness,envMapIntensity:1.6,transparent:!0,opacity:1,depthWrite:!0});i.push(d);const f=new de(r,d);f.name="MonolithShellRight";const h=new de(a,d);h.name="MonolithShellLeft",o.add(h,f);const c=$c();n.push(c);const p=new Yn({color:5324704,emissive:new G("#2a1f58"),emissiveIntensity:.32,roughness:.12,metalness:.08,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.9,transparent:!0,opacity:.72,depthWrite:!1});i.push(p);const l=new de(c,p);l.name="OpticalGlassCore",l.renderOrder=2,o.add(l);const u=new fo(.025,.025,2.75,16);n.push(u);const m=new Re({color:new G("#9B87F5"),emissive:new G("#9B87F5"),emissiveIntensity:.95,roughness:.15,metalness:.1,transparent:!0,opacity:1,depthWrite:!0});i.push(m);const v=new de(u,m);v.name="OpticalCoreFilament",v.renderOrder=1,l.add(v);const y=Er(.45,.62,.11,!1),w=Er(.49,.74,.15,!0);n.push(y,w);const b=new Re({color:new G("#2b2844"),metalness:.86,roughness:.28,normalMap:e.brushedNormal,normalScale:new B(.12,.12),roughnessMap:e.brushedRoughness,envMapIntensity:1.3,transparent:!0,opacity:1,depthWrite:!0});i.push(b);function M(z,W,V){const fe=new de(W,b);return fe.name=z,fe.position.y=V,o.add(fe),fe}const T=M("CalibrationRingTop",y,.76),x=M("CalibrationRingMid",w,0),C=M("CalibrationRingBottom",y,-.76),A=Hc();n.push(A);const E=new Yn({color:2828360,metalness:.85,roughness:.18,emissive:new G("#6E56CF"),emissiveIntensity:.08,clearcoat:1,clearcoatRoughness:.14,normalMap:e.brushedNormal,normalScale:new B(.08,.08),roughnessMap:e.brushedRoughness,envMapIntensity:1.65,transparent:!0,opacity:1,depthWrite:!0});i.push(E);const k=new Vt(A,E,qt);k.name="SignalLamellae",k.instanceMatrix.setUsage(eo),o.add(k);const U=new Float32Array(qt),D=new Float32Array(qt),H=new Float32Array(qt),K=new Float32Array(qt),oe=new Float32Array(qt),Ee=new Float32Array(qt),se=new Float32Array(qt);for(let z=0;z<qt;z++){const W=z/(qt-1)-.5,V=z/qt*Math.PI*2+.35;U[z]=W,D[z]=Math.cos(V),H[z]=Math.sin(V),K[z]=W*1.64,oe[z]=W*2.42,Ee[z]=-V+Math.PI*.5,se[z]=W*.32}const Z=new rn,we=new rn().makeTranslation(0,.76,0),g=new rn().makeTranslation(0,-.76,0),_=[{geometry:a,baseMatrix:Z,explodeOffset:new dt(-1.085,0,.24),weight:1},{geometry:r,baseMatrix:Z,explodeOffset:new dt(1.085,0,.24),weight:1},{geometry:c,baseMatrix:Z,explodeOffset:new dt(0,.06,-.28),weight:1.25},{geometry:y,baseMatrix:we,explodeOffset:new dt(0,.58,0),weight:1.15},{geometry:w,baseMatrix:Z,explodeOffset:new dt(0,0,0),weight:1.2},{geometry:y,baseMatrix:g,explodeOffset:new dt(0,-.58,0),weight:1.15}];for(let z=0;z<qt;z+=3){const W=U[z],V=new rn().makeTranslation(0,K[z],0);_.push({geometry:A,baseMatrix:V,explodeOffset:new dt(D[z]*1.05,W*.78,H[z]*1.05),weight:.85})}const ee=Wc(_,xr);n.push(ee);const ue=new _t({uniforms:{uParticleTex:{value:e.particle},uTime:{value:0},uExplode:{value:0},uDissolve:{value:0},uFade:{value:0},uPixelRatio:{value:typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1}},vertexShader:Xc,fragmentShader:Yc,transparent:!0,depthWrite:!1,blending:Do});i.push(ue);const Ae=new Ai(ee,ue);Ae.name="MonolithDissolveCloud",Ae.frustumCulled=!1,s.add(Ae);const J=new Ko;let Ce=Number.NaN,q=Number.NaN,pe=null;function Pe(z,W,V,fe){const he=$i(z);if(he>.35){t.visible=!1;return}t.visible=!0;const $=Tn(.11,.225,he);fe!==pe&&ee.setDrawRange(0,fe?1600:xr),fe?(t.position.set(0,.92+.14*$,0),t.scale.setScalar(.72-.18*$),pe=!0):pe!==!1&&(t.position.set(0,.06,0),t.scale.setScalar(.9),pe=!1);const S=1-Tn(.245,.285,he),R=Tn(.255,.335,he),me=1-Tn(.255,.315,he),$e=1-.7*R;s.position.y=Math.sin(W*.85)*.055*$e;const L=V.active?1:.35,Be=1-.55*$,re=V.smoothX*.22*L*Be,Oe=V.smoothY*.14*L*Be,ne=(.24+.35*fi(0,.12,he))*(1-$)+Math.PI*$;s.rotation.y=ne+re+Math.sin(W*.42)*.04*(1-$),s.rotation.x=Oe+Math.cos(W*.38)*.025*(1-$);const ye=me>.004;if(o.visible=ye,ye){const te=.88+.12*me;o.scale.setScalar(te);const ht=me>=.995;d.depthWrite=ht,b.depthWrite=ht,E.depthWrite=ht,d.opacity=me,d.emissiveIntensity=.22*me,b.opacity=me,E.opacity=me,E.emissiveIntensity=.08*me;const tt=S>.004;l.visible=tt,tt&&(l.scale.setScalar(Math.max(.001,S)),p.opacity=.72*S,p.emissiveIntensity=.32*S,m.depthWrite=S>=.995,m.opacity=S,m.emissiveIntensity=.95*S);const rt=.015+1.085*$,Xe=.24*$;if(h.position.set(-rt,0,Xe),h.rotation.z=.08*$,f.position.set(rt,0,Xe),f.rotation.z=-.08*$,l.position.set(0,.06*$,-.28*$),l.rotation.y=-.45*$+W*.12,T.position.y=.76+.58*$,T.scale.setScalar(1+.14*$),T.rotation.set(.22*$,W*.18,-.14*$),x.position.y=0,x.scale.setScalar(1+.2*$),x.rotation.set(-.18*$,-W*.14,.16*$),C.position.y=-.76-.58*$,C.scale.setScalar(1+.14*$),C.rotation.set(.22*$,W*.16,.14*$),Math.abs(W-Ce)>=1e-5||Math.abs($-q)>=1e-5){const Je=1.05*$,Q=1+.22*$,_e=.014*(1-$*.5),Y=W*1.4,Se=W*.7,ve=.1*$,De=.26*$;for(let ie=0;ie<qt;ie++){const He=D[ie],Ie=H[ie],I=K[ie],N=Math.sin(Y+ie*.45)*_e;J.position.set(He*Je,I+(oe[ie]-I)*$+N,Ie*Je);const ae=se[ie]+Math.sin(Se+ie*.25)*.04;J.rotation.set(.18+ve*He,ae+(Ee[ie]-ae)*$,De*Ie),J.scale.set(Q,1,Q),J.updateMatrix(),k.setMatrixAt(ie,J.matrix)}k.instanceMatrix.needsUpdate=!0,Ce=W,q=$}}const ke=fi(.245,.275,he),ge=1-fi(.322,.348,he),ut=ke*ge;if(Ae.visible=ut>.004,Ae.visible){const te=typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1;ue.uniforms.uPixelRatio.value!==te&&(ue.uniforms.uPixelRatio.value=te),ue.uniforms.uTime.value=W,ue.uniforms.uExplode.value=$,ue.uniforms.uDissolve.value=R,ue.uniforms.uFade.value=ut}}function qe(){for(const z of n)z.dispose();for(const z of i)z.dispose()}return{group:t,update:Pe,dispose:qe}}const so=24,Ho=5,jc=16,qc=[0,5,11,17,23,2,3,6,8,9,12,14,15,18,20,21,1,4,7,10,13,16,19,22],vs=4.2,Ws=1.52,zn=2.8,Ir=2.72,Ps=.045,Bs=260,_r=[{x:.06,z:.08,amp:.54,sx:.42,sz:.36},{x:-.68,z:-.26,amp:.4,sx:.36,sz:.32},{x:.74,z:-.18,amp:.36,sx:.34,sz:.3},{x:-.28,z:.56,amp:.3,sx:.3,sz:.28},{x:.52,z:.52,amp:.24,sx:.28,sz:.25},{x:-1.18,z:.22,amp:.2,sx:.32,sz:.28},{x:1.24,z:-.52,amp:.17,sx:.28,sz:.24}];function oi(e){return Math.max(0,Math.min(1,e))}function Cn(e,t,s){const o=oi((s-e)/(t-e));return o*o*(3-2*o)}function Pn(e,t,s){const o=oi((s-e)/(t-e));return o*o*o*(o*(o*6-15)+10)}function Rr(e){const t=oi(e);return 1-(1-t)*(1-t)*(1-t)}function cs(e){const t=Math.sin(e*12.9898+78.233)*43758.5453;return t-Math.floor(t)}function Qc(e,t){let s=-.24+.042*Math.cos(e*.85)*Math.cos(t*1.05);for(let o=0;o<_r.length;o++){const n=_r[o],i=e-n.x,r=t-n.z,a=i*i/(2*n.sx*n.sx)+r*r/(2*n.sz*n.sz);s+=n.amp*Math.exp(-a)}return s+=.012*Math.sin(e*4.8+t*3.1)*Math.cos(t*5.2-e*2.1),s}function Zc(){const s=new So;s.moveTo(0,0),s.lineTo(.22,0),s.lineTo(.22,-.015),s.lineTo(.015,-.015),s.lineTo(.015,-.22),s.lineTo(0,-.22),s.lineTo(0,-.018),s.closePath();const o=new Et(s,{depth:.015,bevelEnabled:!0,bevelThickness:.0025,bevelSize:.0025,bevelSegments:2});return o.translate(0,0,-.0075),o}function Jc(){const e=vs*.5+Ps,t=Ws*.5+Ps,s=zn*.5+Ps,o=.18,n=[],i=[-1,1];for(const a of i)for(const d of i)for(const f of i){const h=a*e,c=d*t,p=f*s;n.push(h,c,p,h,c,p-f*o),n.push(h,c,p,h-a*(o*.45),c,p),n.push(h,c,p,h,c-d*(o*.45),p)}n.push(-e,-t,-s,-e,-t,s),n.push(e,-t,-s,e,-t,s);const r=new ss;return r.setAttribute("position",new Hn(n,3)),r}const Kc=`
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
`,ed=`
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
    sliceColor += mix(amethyst, violetGlow, 0.55) * border * (isSparse ? 0.62 : 0.20);
    sliceColor += iris * centerLine * (0.4 + 0.3 * sin(uTime * 0.8 + vSliceIndex * 6.283));

    float glassAlpha = (isSparse ? 0.06 : 0.032) + grazing * (isSparse ? 0.075 : 0.04);
    float scanAlphaWeight = isSparse ? 0.86 : 0.48;
    float finalAlpha = clamp(glassAlpha + scanSignal * scanAlphaWeight + border * borderAlpha + centerLine * 0.25, 0.0, 0.92);
    finalAlpha *= vAlpha;

    gl_FragColor = vec4(sliceColor, finalAlpha);
  }
`,td=`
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
`,od=`
  uniform float uTime;
  uniform float uReveal;
  uniform float uOpacity;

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
    surfaceColor += amethyst * fresnel * 0.92;
    surfaceColor += iris * (fresnel * fresnel) * 0.35;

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

    gl_FragColor = vec4(surfaceColor, clamp(alpha, 0.0, 0.96));
  }
`,sd=`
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
`,nd=`
  uniform sampler2D uParticleMap;
  uniform float uOpacity;

  varying float vColorMix;
  varying float vAlpha;

  void main() {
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
`;function id(e){const t=new pt;t.name="OctVolumeAssembly",t.visible=!1;const s=new pt;t.add(s);const o=new Fo(vs,Ws),n=new Float32Array(so),i=new Float32Array(so),r=new Float32Array(so),a=new Float32Array(so),d=new Float32Array(so),f=new Float32Array(so),h=new Float32Array(so);for(let R=0;R<so;R++){const me=qc[R],$e=me/(so-1),L=R<Ho;i[R]=$e,r[R]=L?1:0,a[R]=-Ir*.5+$e*Ir,d[R]=L?.22*Math.sin(me*1.9):0,f[R]=L?($e-.5)*.75:0,h[R]=L?0:$e*.036}const c=new ii(n,1);c.setUsage(eo),o.setAttribute("aSliceAlpha",c),o.setAttribute("aSliceIndex",new ii(i,1)),o.setAttribute("aIsSparse",new ii(r,1));const p=new _t({uniforms:{uOctMap:{value:e.octSlice},uTime:{value:0}},vertexShader:Kc,fragmentShader:ed,transparent:!0,blending:Yi,depthWrite:!1,side:Xi}),l=new Vt(o,p,so);l.frustumCulled=!1,l.renderOrder=2,l.instanceMatrix.setUsage(eo),s.add(l);const u=new to(vs+.02,.014,.018),m=new Re({color:2367549,metalness:.88,roughness:.26,normalMap:e.brushedNormal,roughnessMap:e.brushedRoughness,emissive:new G(7231183),emissiveIntensity:.14,transparent:!0,depthWrite:!1,opacity:0}),v=new Vt(u,m,Ho*2);v.frustumCulled=!1,v.renderOrder=1,v.instanceMatrix.setUsage(eo),s.add(v);const y=new Fo(vs,zn,64,44);y.rotateX(-Math.PI/2);const w=y.attributes.position,b=w.count,M=new Float32Array(b);let T=1/0,x=-1/0;for(let R=0;R<b;R++){const me=w.getX(R),$e=w.getZ(R),L=Qc(me,$e);w.setY(R,L),M[R]=L,L<T&&(T=L),L>x&&(x=L)}const C=Math.max(x-T,1e-4),A=new Float32Array(b);for(let R=0;R<b;R++)A[R]=oi((M[R]-T)/C);y.setAttribute("aElevation",new Rt(A,1)),y.computeVertexNormals();const E=new _t({uniforms:{uTime:{value:0},uReveal:{value:0},uOpacity:{value:0},uCompress:{value:0}},vertexShader:td,fragmentShader:od,transparent:!0,blending:Yi,depthWrite:!1,side:Xi}),k=new de(y,E);k.renderOrder=3,s.add(k);const U=Zc(),D=new Re({color:2499396,metalness:.9,roughness:.24,normalMap:e.brushedNormal,roughnessMap:e.brushedRoughness,emissive:new G(7231183),emissiveIntensity:.08,transparent:!0,depthWrite:!1,opacity:0}),H=new Vt(U,D,8);H.frustumCulled=!1,H.instanceMatrix.setUsage(eo);const K=Jc(),oe=new Vr({color:7231183,transparent:!0,opacity:0,depthWrite:!1}),Ee=new jr(K,oe);s.add(H,Ee);const se=[{sx:-1,sy:1,sz:-1,rotZ:0},{sx:-1,sy:1,sz:1,rotZ:0},{sx:1,sy:1,sz:-1,rotZ:-Math.PI/2},{sx:1,sy:1,sz:1,rotZ:-Math.PI/2},{sx:1,sy:-1,sz:-1,rotZ:Math.PI},{sx:1,sy:-1,sz:1,rotZ:Math.PI},{sx:-1,sy:-1,sz:-1,rotZ:Math.PI/2},{sx:-1,sy:-1,sz:1,rotZ:Math.PI/2}],Z=new ss,we=new Float32Array(Bs*3),g=new Float32Array(Bs),_=new Float32Array(Bs),ee=new Float32Array(Bs);for(let R=0;R<Bs;R++){const me=cs(R*3+1)-.5,$e=cs(R*3+2)-.5,L=cs(R*3+3)-.5;we[R*3]=me*(vs*.9),we[R*3+1]=$e*(Ws*.82),we[R*3+2]=L*(zn*.88),g[R]=cs(R*7+11),_[R]=.65+cs(R*11+17)*1.45,ee[R]=cs(R*13+23)}Z.setAttribute("position",new Rt(we,3)),Z.setAttribute("aSeed",new Rt(g,1)),Z.setAttribute("aScale",new Rt(_,1)),Z.setAttribute("aColorMix",new Rt(ee,1));const ue=new _t({uniforms:{uParticleMap:{value:e.particle},uTime:{value:0},uOpacity:{value:0},uDisperse:{value:0},uCompress:{value:0}},vertexShader:sd,fragmentShader:nd,transparent:!0,blending:Do,depthWrite:!1}),Ae=new Ai(Z,ue);Ae.renderOrder=4,s.add(Ae);const J=new Ko,Ce=Ws*.5+.008,q=vs*.5+Ps,pe=Ws*.5+Ps,Pe=zn*.5+Ps;for(let R=0;R<so;R++){const me=a[R];J.position.set(0,0,me),J.rotation.set(0,0,0),J.scale.set(1,1,1),J.updateMatrix(),l.setMatrixAt(R,J.matrix),R<Ho&&(J.position.set(0,Ce,me),J.updateMatrix(),v.setMatrixAt(R,J.matrix),J.position.set(0,-Ce,me),J.updateMatrix(),v.setMatrixAt(Ho+R,J.matrix))}l.instanceMatrix.needsUpdate=!0,v.instanceMatrix.needsUpdate=!0;for(let R=0;R<se.length;R++){const me=se[R];J.position.set(me.sx*q,me.sy*pe,me.sz*Pe),J.rotation.set(0,0,me.rotZ),J.scale.set(1,1,1),J.updateMatrix(),H.setMatrixAt(R,J.matrix)}H.instanceMatrix.needsUpdate=!0;const qe=l.instanceMatrix.array,z=v.instanceMatrix.array,W=H.instanceMatrix.array;let V=-1,fe=!1,he=-1;function $(R,me,$e,L){const Be=R>=.292&&R<=.468;if(t.visible=Be,!Be)return;L?(t.position.set(0,.68,0),t.scale.setScalar(.5)):(t.position.set(.28,.32,0),t.scale.setScalar(.86));const re=Pn(.292,.335,R),Oe=1-re,Me=Pn(.425,.468,R),We=1-Pn(.43,.466,R),ne=re*We,ye=Cn(.292,.46,R),ke=.35+.045*Math.sin(ye*Math.PI),ge=-.46+ye*.74+Math.sin(me*.22)*.028;s.rotation.set(ke+$e.smoothY*-.1,ge+$e.smoothX*.16,$e.smoothX*-.024);const ut=ne>.002,te=Cn(.322,.348,R)*We,ht=Pn(.292,.34,R)*We,tt=ht>.002;l.visible=ut,v.visible=ut,k.visible=te>.002,H.visible=tt,Ee.visible=tt,Ae.visible=ne>.003;const rt=R<.33?Ho:L?jc:so;if(l.count=rt,ut&&(Math.abs(R-V)>=1e-5||L!==fe)){V=R,fe=L;const Xe=1-.84*Me,je=1-.66*Me,Je=Rr(ne)*je,Q=Je>.002?Je:1e-4;for(let _e=0;_e<rt;_e++){const Y=_e<Ho;let Se,ve;if(Y)Se=ne,ve=Oe*d[_e];else{const He=h[_e],Ie=Cn(.33+He,.374+He,R);Se=Ie*We,ve=(1-Rr(Ie))*-.42}n[_e]=Se;const De=(a[_e]+Oe*f[_e])*Xe,ie=_e*16;if(qe[ie]=je,qe[ie+5]=je,qe[ie+13]=ve*je,qe[ie+14]=De,Y){const He=ie;z[He]=Q,z[He+5]=je,z[He+13]=(ve+Ce)*je,z[He+14]=De;const Ie=(Ho+_e)*16;z[Ie]=Q,z[Ie+5]=je,z[Ie+13]=(ve-Ce)*je,z[Ie+14]=De}}c.needsUpdate=!0,l.instanceMatrix.needsUpdate=!0,v.instanceMatrix.needsUpdate=!0}if(m.opacity=ne*.45,p.uniforms.uTime.value=me,k.visible&&(E.uniforms.uTime.value=me,E.uniforms.uReveal.value=Cn(.33,.43,R),E.uniforms.uOpacity.value=te,E.uniforms.uCompress.value=Me),tt){const Xe=1+Oe*.08-Me*.58;if(Math.abs(Xe-he)>=1e-5){he=Xe;for(let je=0;je<se.length;je++){const Je=se[je],Q=je*16;W[Q+12]=Je.sx*q*Xe,W[Q+13]=Je.sy*pe*Xe,W[Q+14]=Je.sz*Pe*Xe}H.instanceMatrix.needsUpdate=!0,Ee.scale.setScalar(Xe)}D.opacity=ht*.9,oe.opacity=ht*.34}Ae.visible&&(ue.uniforms.uTime.value=me,ue.uniforms.uOpacity.value=ne,ue.uniforms.uDisperse.value=Oe,ue.uniforms.uCompress.value=Me)}function S(){o.dispose(),p.dispose(),u.dispose(),m.dispose(),y.dispose(),E.dispose(),U.dispose(),D.dispose(),K.dispose(),oe.dispose(),Z.dispose(),ue.dispose()}return{group:t,update:$,dispose:S}}const rd=.612,Dr=.618,mi=.654,Fr=.715,ad=.752,ld=.608,cd=.758,ks=64,Lr=16;function Ia(e){return e<0?0:e>1?1:e}function _o(e,t,s){const o=Ia((s-e)/(t-e));return o*o*(3-2*o)}function bt(e,t,s){return e+(t-e)*s}function no(e,t=.36){const s=new So,o=e*(1-t),n=e;return s.moveTo(-o,-n),s.lineTo(o,-n),s.lineTo(n,-o),s.lineTo(n,o),s.lineTo(o,n),s.lineTo(-o,n),s.lineTo(-n,o),s.lineTo(-n,-o),s.closePath(),s}function uo(e,t,s,o,n){const i=new Ka,r=Math.min(n,s*.45,o*.45);return i.moveTo(e-s+r,t-o),i.lineTo(e+s-r,t-o),i.lineTo(e+s,t-o+r),i.lineTo(e+s,t+o-r),i.lineTo(e+s-r,t+o),i.lineTo(e-s+r,t+o),i.lineTo(e-s,t+o-r),i.lineTo(e-s,t-o+r),i.closePath(),i}function Kn(e,t){return Jo(e,t,1.26,.34)?.302:Jo(e,t,2.26,.38)?.21:.095}function Jo(e,t,s,o=.36){const n=Math.abs(e),i=Math.abs(t);if(n>s||i>s)return!1;const r=s*(2-o);return n+i<=r}function dd(e,t){const s=[],o=[0,Math.PI*.25,Math.PI*.5,Math.PI*.75,Math.PI,Math.PI*1.25,Math.PI*1.5,Math.PI*1.75];for(let f=0;f<o.length;f++){const h=o[f],c=[1.38,1.85,2.38,2.82];for(let p=0;p<c.length;p++){const l=c[p],u=((f*7+p*13)%5-2)*.04;s.push({x:Math.cos(h+u)*l,z:Math.sin(h+u)*l})}}const n=[[1,1],[-1,1],[-1,-1],[1,-1]];for(const[f,h]of n)s.push({x:f*1.48,z:h*1.12}),s.push({x:f*1.12,z:h*1.48}),s.push({x:f*1.92,z:h*1.62}),s.push({x:f*1.62,z:h*1.92}),s.push({x:f*2.25,z:h*.68}),s.push({x:f*.68,z:h*2.25});function i(f,h,c,p,l){const u={cx:f,cz:h,half:c,depth:p,points:l,children:null},m=Math.hypot(f,h);if(p<t&&(l.length>1||p<2&&m<2.6)&&Jo(f,h,e*1.08,.34)){const y=c*.5,w=[[-y,-y],[y,-y],[-y,y],[y,y]];u.children=w.map(([b,M])=>{const T=f+b,x=h+M,C=l.filter(A=>A.x>=T-y&&A.x<T+y&&A.z>=x-y&&A.z<x+y);return i(T,x,y,p+1,C)})}return u}const r=i(0,0,e,0,s),a=[];function d(f){if(!f.children){a.push(f);return}for(const h of f.children)d(h)}return d(r),{root:r,leaves:a}}function ud(e){const t=[];function s(i,r,a,d){if(!Jo(i,r,3.05,.36)||!Jo(a,d,3.05,.36))return;const f=(i+a)*.5,h=(r+d)*.5;if(Math.abs(f)<.88&&Math.abs(h)<.88)return;const c=Kn(i,r)+.016,p=Kn(a,d)+.016;t.push(i,c,r,a,p,d)}function o(i){if(i.children){const r=i.half;s(i.cx-r,i.cz,i.cx+r,i.cz),s(i.cx,i.cz-r,i.cx,i.cz+r);for(const a of i.children)o(a)}else if(Jo(i.cx,i.cz,2.95,.36)){const r=i.half;s(i.cx-r,i.cz-r,i.cx+r,i.cz-r),s(i.cx+r,i.cz-r,i.cx+r,i.cz+r)}}o(e);const n=new ss;return n.setAttribute("position",new Hn(t,3)),n}function pd(e){const t=[],s=new Set,o=(n,i,r)=>{if(Math.abs(n)<1.08&&Math.abs(i)<1.08||!Jo(n,i,2.86,.36))return;const a=`${Math.round(n*10)}_${Math.round(i*10)}`;if(s.has(a))return;s.add(a);const f=Math.hypot(n,i)<2.05&&r>.5,c=(Math.atan2(i,n)+Math.PI)/(Math.PI*2),p=Math.round(c*8)*(Math.PI*.25);t.push({x:n,z:i,baseY:Kn(n,i)-.001,scale:f?1.08:.94,rotationY:p,phase:c,isComputePillar:f})};for(const n of e)n.points.length>0&&o(n.cx,n.cz,1);for(const n of e)o(n.cx,n.cz,.6);for(let n=0;n<3&&t.length<ks;n++){const i=1.45+n*.58,r=24;for(let a=0;a<r&&t.length<ks;a++){const d=a/r*Math.PI*2+n*.13;o(Math.cos(d)*i,Math.sin(d)*i,n===0?.8:.4)}}return t.sort((n,i)=>{const r=Math.hypot(n.x,n.z),a=Math.hypot(i.x,i.z);return Math.abs(r-a)>.02?r-a:Math.atan2(n.z,n.x)-Math.atan2(i.z,i.x)}),t.slice(0,ks)}function hd(){const e=[],s=[-.26,-.1,.1,.26],o=[0,Math.PI*.5,Math.PI,Math.PI*1.5];for(let n=0;n<4;n++){const i=o[n],r=Math.cos(i),a=Math.sin(i),d=(f,h,c)=>{const p=Math.hypot(f,c);let l=f,u=c;if(p>2.72){const m=2.72/p;l*=m,u*=m}return new dt(l*r-u*a,h,l*a+u*r)};for(let f=0;f<s.length;f++){const h=s[f],c=h>=0?1:-1,p=Math.abs(h)>.18,l=p?.88:.62,u=p?2.42:2.44,m=[d(h*.85,.315,.72),d(h*.92,.315,1.06),d(h+c*.12,.232,1.32),d(h+c*l*.58,.222,1.62),d(h+c*l*(p?1:.92),.222,1.96),d(h+c*l*1.04,.12,2.24),d(h+c*l*1.08,.112,u)];e.push(new Yr(m,!1,"centripetal",.2))}}return e}const fd=`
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
`,md=`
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
`;function gd(e){const t=new pt;t.name="SiliconCircuitAssembly",t.visible=!1;const s=[],o=[],n=I=>(s.push(I),I),i=I=>(o.push(I),I),r=new pt,a=new pt,d=new pt,f=new pt,h=new pt,c=new pt;t.add(r,a,d,f,h,c);const p=no(3.15,.36);p.holes.push(uo(0,2.48,.62,.16,.06),uo(0,-2.48,.62,.16,.06),uo(2.48,0,.16,.62,.06),uo(-2.48,0,.16,.62,.06));const l=n(new Et(p,{depth:.12,bevelEnabled:!0,bevelThickness:.035,bevelSize:.035,bevelSegments:2,curveSegments:1}));l.rotateX(-Math.PI/2);const u=i(new Re({color:1381670,metalness:.88,roughness:.38,bumpMap:e.circuitBump,bumpScale:.012,emissive:new G(1315112),emissiveIntensity:.25})),m=new de(l,u);m.position.y=-.06,r.add(m);const v=no(3.26,.36),y=n(new Et(v,{depth:.06,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:2}));y.rotateX(-Math.PI/2);const w=i(new Re({color:460557,metalness:.9,roughness:.36,normalMap:e.brushedNormal,normalScale:new B(.35,.35)})),b=new de(y,w);b.position.y=-.16,r.add(b);const M=no(2.24,.38);M.holes.push(uo(1.22,1.22,.22,.22,.06),uo(-1.22,1.22,.22,.22,.06),uo(-1.22,-1.22,.22,.22,.06),uo(1.22,-1.22,.22,.22,.06));const T=n(new Et(M,{depth:.09,bevelEnabled:!0,bevelThickness:.025,bevelSize:.025,bevelSegments:2}));T.rotateX(-Math.PI/2);const x=new de(T,u);x.position.y=.095,a.add(x);const C=no(2.18,.38),A=no(2.11,.38);C.holes.push(A);const E=n(new Et(C,{depth:.02,bevelEnabled:!1}));E.rotateX(-Math.PI/2);const k=i(new Re({color:7231183,metalness:.72,roughness:.42,emissive:new G(7231183),emissiveIntensity:.38,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),U=new de(E,k);U.position.y=.205,a.add(U);const D=no(1.24,.34),H=n(new Et(D,{depth:.11,bevelEnabled:!0,bevelThickness:.022,bevelSize:.022,bevelSegments:2}));H.rotateX(-Math.PI/2);const K=i(new Re({color:1118758,metalness:.88,roughness:.42,normalMap:e.brushedNormal,normalScale:new B(.22,.22),bumpMap:e.circuitBump,bumpScale:.01,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})),oe=new de(H,K);oe.position.y=.17,d.add(oe);const Ee=uo(0,0,.27,.27,.06),se=new So(Ee.getPoints()),Z=n(new Et(se,{depth:.085,bevelEnabled:!0,bevelThickness:.014,bevelSize:.014,bevelSegments:2}));Z.rotateX(-Math.PI/2);const we=new So(uo(0,0,.235,.235,.05).getPoints());we.holes.push(uo(0,0,.175,.175,.036));const g=n(new Et(we,{depth:.012,bevelEnabled:!0,bevelThickness:.005,bevelSize:.005,bevelSegments:1}));g.rotateX(-Math.PI/2);const _=i(new Re({color:1907764,metalness:.78,roughness:.22,envMapIntensity:1.65,bumpMap:e.circuitBump,bumpScale:.014,emissive:new G(5390504),emissiveIntensity:.16})),ee=i(new Re({color:10920642,metalness:.92,roughness:.22,normalMap:e.brushedNormal,normalScale:new B(.3,.3),emissive:new G(7231183),emissiveIntensity:.14})),ue=[[-.36,-.36],[.36,-.36],[-.36,.36],[.36,.36]];for(const[I,N]of ue){const ae=new de(Z,_);ae.position.set(I,.295,N);const F=new de(g,ee);F.position.set(I,.396,N),d.add(ae,F)}const Ae=no(.24,.35),J=n(new Et(Ae,{depth:.1,bevelEnabled:!0,bevelThickness:.014,bevelSize:.014,bevelSegments:2}));J.rotateX(-Math.PI/2);const Ce=no(.205,.35);Ce.holes.push(no(.135,.35));const q=n(new Et(Ce,{depth:.012,bevelEnabled:!0,bevelThickness:.005,bevelSize:.005,bevelSegments:1}));q.rotateX(-Math.PI/2);const pe=i(new Re({color:2368066,metalness:.82,roughness:.24,bumpMap:e.circuitBump,bumpScale:.016,emissive:new G(8219360),emissiveIntensity:.28})),Pe=new de(J,pe);Pe.position.y=.295;const qe=new de(q,ee);qe.position.y=.411,d.add(Pe,qe);const z=no(.935,.35),W=n(new Et(z,{depth:.065,bevelEnabled:!0,bevelThickness:.018,bevelSize:.018,bevelSegments:2}));W.rotateX(-Math.PI/2);const V=i(new Yn({color:1840952,metalness:.12,roughness:.09,reflectivity:.92,clearcoat:1,clearcoatRoughness:.06,transparent:!0,opacity:.62,depthWrite:!1})),fe=new de(W,V);fe.position.y=.455,f.add(fe);const he=no(1.03,.35);he.holes.push(no(.965,.35));const $=n(new Et(he,{depth:.055,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:1}));$.rotateX(-Math.PI/2);const S=i(new Re({color:3880284,metalness:.86,roughness:.42,emissive:new G(7231183),emissiveIntensity:.16,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),R=new de($,S);R.position.y=.45,f.add(R);const{root:me,leaves:$e}=dd(3.05,4),L=n(ud(me)),Be=i(new Vr({color:7231183,transparent:!0,opacity:.25,depthWrite:!1})),re=new jr(L,Be);h.add(re);const Oe=pd($e),Me=n(new to(.072,.026,.044));Me.translate(0,.013,0);const We=n(new to(.082,.022,.036));We.translate(0,.011,0);const ne=i(new Re({color:16777215,metalness:.26,roughness:.42,emissive:new G(2629962),emissiveIntensity:.16})),ye=i(new Re({color:11841737,metalness:.92,roughness:.24,normalMap:e.brushedNormal,roughnessMap:e.brushedRoughness,emissive:new G(7231183),emissiveIntensity:.1})),ke=new Vt(Me,ne,ks);ke.instanceMatrix.setUsage(eo);const ge=new Vt(We,ye,ks);ge.instanceMatrix.setUsage(eo);const ut=new G(1776170),te=new G(2630973),ht=new G(3551064),tt=new G;for(let I=0;I<Oe.length;I++)Oe[I].isComputePillar?tt.copy(te).lerp(ht,I%5*.2):tt.copy(ut).lerp(te,I%4*.22),ke.setColorAt(I,tt);ke.instanceColor&&(ke.instanceColor.needsUpdate=!0),a.add(ke,ge);const rt=hd(),Xe=i(new _t({vertexShader:fd,fragmentShader:md,uniforms:{uProgress:{value:Dr},uTime:{value:0},uOpacity:{value:0},uPulseBoost:{value:1}},transparent:!0,depthWrite:!1})),je=Math.min(Lr,rt.length),Je=n(new fo(.036,.036,.012,12));Je.translate(0,.006,0);const Q=i(new Re({color:12104910,metalness:.92,roughness:.22,envMapIntensity:1.45,normalMap:e.brushedNormal,normalScale:new B(.25,.25),emissive:new G(7231183),emissiveIntensity:.14})),_e=new Vt(Je,Q,je),Y=new Ko,Se=[];for(let I=0;I<je;I++){const ae=I%4===1||I%4===2?.022:.015,F=rt[I],ce=new vi(F,28,ae,6,!1),X=ce.getAttribute("position").count,le=I/Lr*1.7+I%2*.35,ot=I%2===0?1:-1,Te=new Float32Array(X).fill(le),Ye=new Float32Array(X).fill(ot);ce.setAttribute("aPhase",new Rt(Te,1)),ce.setAttribute("aDirection",new Rt(Ye,1)),Se.push(ce);const Ze=F.getPoint(1);Y.position.set(Ze.x,Kn(Ze.x,Ze.z)-.001,Ze.z),Y.rotation.set(0,0,0),Y.scale.set(1,1,1),Y.updateMatrix(),_e.setMatrixAt(I,Y.matrix)}if(Se.length>0){const I=n(gs(Se,!1));for(const ae of Se)ae.dispose();const N=new de(I,Xe);c.add(N)}_e.instanceMatrix.needsUpdate=!0,r.add(_e);const ve=new Ko;let De=-1;const ie=[{mat:u,baseEmissive:.25},{mat:w,baseEmissive:0},{mat:k,baseEmissive:.38},{mat:K,baseEmissive:0},{mat:_,baseEmissive:.16},{mat:ee,baseEmissive:.14},{mat:pe,baseEmissive:.28},{mat:S,baseEmissive:.16},{mat:ne,baseEmissive:.16},{mat:ye,baseEmissive:.1},{mat:Q,baseEmissive:.14}];function He(I,N,ae,F){if(!(I>=ld&&I<=cd)){t.visible=!1;return}const X=_o(rd,Dr+.012,I),le=_o(.61,.655,I),ot=_o(.61,mi,I),Te=Ia((I-mi)/(Fr-mi)),Ye=_o(Fr,ad,I),Ze=X*(1-Ye),et=Ze>.002;if(t.visible=et,!et)return;const Ke=F?.52:.78,Ve=bt(.02,1,X),Ge=bt(.84,1,ot),Qe=bt(1,.02,Ye);t.scale.setScalar(Ke*Ve*Ge*Qe);const yt=F?0:.86,lt=F?.56:.42,gt=bt(-1.25,0,ot),st=Math.sin(N*.55)*.035*ot*(1-Ye),ft=bt(0,-2,Ye),Pt=bt(-2.4,0,X)+bt(0,-3,Ye);t.position.set(yt,lt+gt+st+ft,Pt);const lo=ae.active?ae.smoothX:ae.smoothX*.45,mt=ae.active?ae.smoothY:ae.smoothY*.45,vt=bt(.06,.4,ot),kt=bt(vt,.14,Ye);t.rotation.x=kt+mt*.09;const Eo=bt(-.34,.44,Te)+Math.sin(N*.22)*.04;t.rotation.y=Eo+lo*.14,t.rotation.z=bt(.04,0,ot)-lo*.03;const Io=_o(.61,.642,I),mo=_o(.61,.648,I),jt=le,go=le;if(r.scale.y=bt(.18,1,Io),a.scale.y=bt(.15,1,mo),a.position.y=bt(-.06,0,mo),d.scale.y=bt(.22,1,jt),d.position.y=bt(-.12,0,jt),f.position.y=bt(.24,0,go)+Math.sin(N*.9)*.008*go,f.scale.setScalar(bt(.88,1,go)),h.scale.setScalar(bt(.85,1,mo)),c.scale.y=bt(.25,1,le),Math.abs(le-De)>1e-4){De=le;for(let oo=0;oo<Oe.length;oo++){const _s=Oe[oo],La=oo/ks*.35,Ba=_o(La,1,le),ni=_s.scale,Oa=ni*Math.max(.05,Ba);ve.position.set(_s.x,_s.baseY,_s.z),ve.rotation.set(0,_s.rotationY,0),ve.scale.set(ni,Oa,ni),ve.updateMatrix(),ke.setMatrixAt(oo,ve.matrix),ge.setMatrixAt(oo,ve.matrix)}ke.instanceMatrix.needsUpdate=!0,ge.instanceMatrix.needsUpdate=!0}const zo=Ze*le;if(c.visible=zo>.002,c.visible){const oo=bt(.65,1.12,_o(.62,.665,I))*(1-Ye*.85);Xe.uniforms.uProgress.value=I,Xe.uniforms.uTime.value=N,Xe.uniforms.uOpacity.value=zo,Xe.uniforms.uPulseBoost.value=oo}const co=.25*Ze*mo;h.visible=co>.002,h.visible&&(Be.opacity=co);const Wi=.62*Ze*go;fe.visible=Wi>.002,fe.visible&&(V.opacity=Wi);const Fa=Ze*(.85+.15*Math.sin(N*1.4));for(const oo of ie)oo.baseEmissive>0&&(oo.mat.emissiveIntensity=oo.baseEmissive*Fa)}function Ie(){for(const I of s)I.dispose();for(const I of o)I.dispose();s.length=0,o.length=0}return{group:t,update:He,dispose:Ie}}const ys=[{progress:0,color:new G("#07070D"),fogDensity:.05},{progress:.35,color:new G("#0E0F1F"),fogDensity:.056},{progress:.65,color:new G("#141026"),fogDensity:.062},{progress:.85,color:new G("#0B0B19"),fogDensity:.046},{progress:1,color:new G("#080810"),fogDensity:.022}],ds=new G;function vd(e,t,s,o,n){const i=new Xn({color:new G(o).multiplyScalar(n),side:sl,toneMapped:!1}),r=new de(e,i);return r.scale.set(t,s,1),r}function yd(e){const t=new qr;t.background=new G("#07070D");const s=[],o=[],n=new to(24,16,24),i=new Xn({color:460557,side:tl}),r=new de(n,i);t.add(r),s.push(n),o.push(i);const a=new to(.45,14,18),d=new Xn({color:723735});s.push(a),o.push(d);const f=new de(a,d);f.position.set(-11.2,0,0),t.add(f);const h=new de(a,d);h.position.set(11.2,0,0),t.add(h);const c=new Fo(1,1);s.push(c);const p=(A,E,k,U)=>{const D=vd(c,A,E,k,U);return t.add(D),o.push(D.material),D},l=p(14,3.2,"#ECEAF4",3.2);l.position.set(0,7.2,-1),l.rotation.x=Math.PI/2;const u=p(3.2,10.5,"#6E56CF",2.8);u.position.set(-9.2,1,-1.6),u.rotation.y=Math.PI/2.2;const m=p(2.8,11,"#C4B5FD",3.6);m.position.set(9.2,1.6,-2.4),m.rotation.y=-Math.PI/2.3;const v=p(10.5,11.5,"#3f3a70",2.7);v.position.set(-7.2,.8,8.6),v.lookAt(0,.4,0);const y=p(10.5,11.5,"#4b457d",2.8);y.position.set(7.2,1,8.6),y.lookAt(0,.4,0);const w=p(5,6.5,"#9d9ab5",1.5);w.position.set(4.5,2.2,8.5),w.lookAt(0,0,0);const b=p(7.5,6.2,"#9a96c4",1.95);b.position.set(-3.2,3.2,8.8),b.lookAt(0,0,0);const M=p(8.5,4.2,"#6E56CF",2.1);M.position.set(2.4,-5.8,6.4),M.lookAt(0,0,0);const T=p(16,16,"#18142C",1.35);T.position.set(0,-6.8,0),T.rotation.x=-Math.PI/2;const x=new ol(e),C=x.fromScene(t,.035);for(const A of s)A.dispose();for(const A of o)A.dispose();return x.dispose(),{pmremTarget:C,envMap:C.texture}}function bd(e,t){const s=Math.max(0,Math.min(1,e));for(let n=0;n<ys.length-1;n++){const i=ys[n],r=ys[n+1];if(s<=r.progress){const a=r.progress-i.progress||1,d=Math.max(0,Math.min(1,(s-i.progress)/a)),f=d*d*(3-2*d);return t.lerpColors(i.color,r.color,f),i.fogDensity+(r.fogDensity-i.fogDensity)*f}}const o=ys[ys.length-1];return t.copy(o.color),o.fogDensity}function wd(e,t){const{pmremTarget:s,envMap:o}=yd(e);t.environment=o,t.environmentIntensity=1.25;const n=new G("#07070D"),i=new Vi(460557,ys[0].fogDensity);t.background=n,t.fog=i;const r=new ji(14208767,2.4);r.position.set(5,6,-4),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),r.shadow.camera.near=1,r.shadow.camera.far=20,r.shadow.camera.left=-4,r.shadow.camera.right=4,r.shadow.camera.top=4,r.shadow.camera.bottom=-4,r.shadow.bias=-5e-4,r.shadow.normalBias=.02,r.shadow.camera.updateProjectionMatrix(),t.add(r);const a=new ji(7231183,2.25);a.position.set(-6,2.5,-3.5),t.add(a);const d=new el(12891645,1.5,14,1.8);d.position.set(1.6,1.1,4.4),t.add(d);let f=Number.NaN,h=Number.NaN;const c=(y,w)=>{const b=Number.isFinite(y)?y:0,M=Number.isFinite(w)?w:0;Math.abs(b-f)<1e-4&&Math.abs(M-h)<1e-4||(f=b,h=M,d.position.set(b*3.5+1.6,M*2.2+1.1,4.4))};let p=Number.NaN,l=-1,u=null;return{envMap:o,keyRim:r,counterRim:a,cursorLight:d,updatePointer:c,updateAtmosphere:(y,w)=>{const b=Number.isFinite(w)?Math.max(0,Math.min(1,w)):0;if(y===u&&Math.abs(b-p)<1e-4)return;y!==u&&(l=-1,u=y),p=b;const M=bd(b,ds),T=ds.getHex();y.background instanceof G?T!==l&&y.background.copy(ds):(n.copy(ds),y.background=n),y.fog instanceof Vi?(T!==l&&y.fog.color.copy(ds),y.fog.density=M):(i.color.copy(ds),i.density=M,y.fog=i),l=T},dispose:()=>{t.environment===o&&(t.environment=null);const y=[r,a,d];for(const w of y)t.remove(w),w.dispose();s.dispose()}}}const It=640,Qt=960,O={backdropTop:"#0B0B17",backdropMid:"#131126",backdropBottom:"#090A14",coolMistPearl:"#ECEAF4",silverLavender:"#9D9AB5",smokedAmethyst:"#6E56CF",electricIris:"#9B87F5",softVioletGlow:"#C4B5FD",frameStroke:"rgba(196, 181, 253, 0.28)",hairlineSoft:"rgba(196, 181, 253, 0.16)",gridLine:"rgba(157, 154, 181, 0.13)"},Md='"Playfair Display", "Cormorant Garamond", Georgia, "Times New Roman", serif',at='"JetBrains Mono", "SF Mono", "Fira Code", ui-monospace, Menlo, monospace',Sd='"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif',P={x:48,y:216,w:544,h:522};function Td(e,t){const s=e.createLinearGradient(0,0,0,Qt);s.addColorStop(0,O.backdropTop),s.addColorStop(.48,O.backdropMid),s.addColorStop(1,O.backdropBottom),e.fillStyle=s,e.fillRect(0,0,It,Qt);const o=e.createRadialGradient(It*.5,Qt*.46,24,It*.5,Qt*.46,360);o.addColorStop(0,"rgba(110, 86, 207, 0.15)"),o.addColorStop(.55,"rgba(24, 20, 44, 0.08)"),o.addColorStop(1,"rgba(7, 7, 13, 0)"),e.fillStyle=o,e.fillRect(0,0,It,Qt);const n=e.createRadialGradient(It*.5,Qt*.5,It*.28,It*.5,Qt*.5,Qt*.64);n.addColorStop(0,"rgba(7, 7, 13, 0)"),n.addColorStop(1,"rgba(7, 7, 13, 0.52)"),e.fillStyle=n,e.fillRect(0,0,It,Qt);const i=24,r=It-i*2,a=Qt-i*2;e.strokeStyle=O.frameStroke,e.lineWidth=1,e.strokeRect(i+.5,i+.5,r-1,a-1);const d=12,f=[[i,i,1,1],[It-i,i,-1,1],[i,Qt-i,1,-1],[It-i,Qt-i,-1,-1]];e.strokeStyle="rgba(196, 181, 253, 0.68)",e.lineWidth=1.25;for(const[l,u,m,v]of f)e.beginPath(),e.moveTo(l,u+v*d),e.lineTo(l,u),e.lineTo(l+m*d,u),e.stroke(),e.beginPath(),e.moveTo(l-m*6,u),e.lineTo(l-m*2,u),e.moveTo(l,u-v*6),e.lineTo(l,u-v*2),e.stroke();e.save(),e.font=`600 18px ${at}`,e.fillStyle=O.softVioletGlow,e.textBaseline="middle",e.textAlign="left",e.fillText(t.index,48,68),e.strokeStyle="rgba(155, 135, 245, 0.45)",e.lineWidth=1,e.beginPath(),e.moveTo(84,68),e.lineTo(132,68),e.stroke(),e.font=`500 11px ${at}`,e.fillStyle=O.silverLavender,e.textAlign="right",e.fillText(`PLATE // ${t.index}`,It-48,68),e.font=`700 36px ${Md}`,e.fillStyle=O.coolMistPearl,e.textAlign="left",e.textBaseline="alphabetic",e.fillText(t.title,48,128),e.font=`500 13px ${at}`,e.fillStyle=O.silverLavender,e.fillText(t.subtitle,49,162),e.strokeStyle=O.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(48,192.5),e.lineTo(It-48,192.5),e.stroke(),e.strokeStyle=O.electricIris,e.lineWidth=2,e.beginPath(),e.moveTo(48,192.5),e.lineTo(96,192.5),e.stroke(),e.fillStyle="rgba(7, 7, 13, 0.48)",e.fillRect(P.x,P.y,P.w,P.h),e.strokeStyle="rgba(157, 154, 181, 0.16)",e.lineWidth=1,e.strokeRect(P.x+.5,P.y+.5,P.w-1,P.h-1);const h=7;e.strokeStyle="rgba(196, 181, 253, 0.35)";const c=[[P.x,P.y,1,1],[P.x+P.w,P.y,-1,1],[P.x,P.y+P.h,1,-1],[P.x+P.w,P.y+P.h,-1,-1]];for(const[l,u,m,v]of c)e.beginPath(),e.moveTo(l,u+v*h),e.lineTo(l,u),e.lineTo(l+m*h,u),e.stroke();e.strokeStyle=O.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(48,762.5),e.lineTo(It-48,762.5),e.stroke(),e.font=`500 11px ${at}`,e.fillStyle="rgba(157, 154, 181, 0.72)",e.textAlign="left",e.fillText("SYSTEM SPECIFICATION",48,796),e.fillText("ARCHITECTURE",332,796),e.font=`500 13px ${at}`,e.fillStyle=O.coolMistPearl,e.fillText(t.metaLeft,48,822),e.fillText(t.metaRight,332,822);const p=890;e.strokeStyle="rgba(157, 154, 181, 0.24)",e.lineWidth=1,e.beginPath(),e.moveTo(48,p),e.lineTo(220,p),e.stroke();for(let l=0;l<=8;l++){const u=48+l*21.5,m=l%4===0?6:3;e.beginPath(),e.moveTo(u,p-m),e.lineTo(u,p+1),e.stroke()}e.font=`500 10px ${at}`,e.fillStyle="rgba(157, 154, 181, 0.65)",e.textAlign="right",e.fillText(t.id.toUpperCase(),It-48,p+3),e.restore()}function Cd(e,t,s,o,n,i){const r=Math.min(i,o/2,n/2);e.beginPath(),e.moveTo(t+r,s),e.lineTo(t+o-r,s),e.quadraticCurveTo(t+o,s,t+o,s+r),e.lineTo(t+o,s+n-r),e.quadraticCurveTo(t+o,s+n,t+o-r,s+n),e.lineTo(t+r,s+n),e.quadraticCurveTo(t,s+n,t,s+n-r),e.lineTo(t,s+r),e.quadraticCurveTo(t,s,t+r,s),e.closePath()}function Pd(e){e.save(),e.beginPath(),e.rect(P.x+1,P.y+1,P.w-2,P.h-2),e.clip(),e.strokeStyle=O.gridLine,e.lineWidth=1;for(let c=P.x+48;c<P.x+P.w;c+=48)e.beginPath(),e.moveTo(c+.5,P.y),e.lineTo(c+.5,P.y+P.h),e.stroke();e.font=`500 11px ${at}`,e.fillStyle=O.silverLavender,e.fillText("VOLUMETRIC B-SCAN STACK // Z = 01..14",P.x+22,P.y+28);const t=14,s=P.x+40,o=P.w-92,n=96;for(let c=0;c<t;c++){const p=c/(t-1),l=(1-p)*24,u=P.y+108+p*168,m=[],v=[];for(let y=0;y<=n;y++){const w=y/n,b=s+l+w*o,M=(w-.41)/.085,T=(w-.62)/.075,x=(w-.27)/.06,C=34*Math.exp(-(M*M)),A=22*Math.exp(-(T*T)),E=12*Math.exp(-(x*x)),k=.35+.65*Math.sin(Math.PI*(.15+.72*p)),U=Math.sin(w*28+c*.9)*1.6,D=u-(C+A+E)*k+U,H=(w-.5)/.14,K=20*Math.exp(-(H*H)),oe=u-34+K*(.5+.5*p)+Math.cos(w*18+c)*1.1;m.push([b,D]),v.push([b,oe])}e.beginPath(),e.moveTo(m[0][0],m[0][1]);for(let y=1;y<m.length;y++)e.lineTo(m[y][0],m[y][1]);if(e.lineTo(m[m.length-1][0],u+26),e.lineTo(m[0][0],u+26),e.closePath(),e.fillStyle="rgba(11, 11, 23, 0.9)",e.fill(),c%2===0||c===t-1){e.beginPath(),e.moveTo(v[0][0],v[0][1]);for(let y=1;y<v.length;y++)e.lineTo(v[y][0],v[y][1]);e.strokeStyle=c===t-1?"rgba(157, 154, 181, 0.55)":"rgba(157, 154, 181, 0.18)",e.lineWidth=1,e.stroke()}e.beginPath(),e.moveTo(m[0][0],m[0][1]);for(let y=1;y<m.length;y++)e.lineTo(m[y][0],m[y][1]);c===t-1?(e.strokeStyle=O.coolMistPearl,e.lineWidth=2.1):c>=t-5?(e.strokeStyle=O.electricIris,e.lineWidth=1.4):(e.strokeStyle=O.smokedAmethyst,e.lineWidth=1.1),e.stroke()}const i=P.y+306;e.strokeStyle=O.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(P.x+20,i),e.lineTo(P.x+P.w-20,i),e.stroke(),e.font=`500 11px ${at}`,e.fillStyle=O.silverLavender,e.fillText("RPE DRUSEN ELEVATION CONTOUR MAP",P.x+22,i+24),e.textAlign="right",e.fillStyle=O.softVioletGlow,e.fillText("PEAK +142 µM",P.x+P.w-22,i+24),e.textAlign="left";const r=P.x+36,a=i+38,d=P.w-72,f=152;e.fillStyle="rgba(14, 15, 31, 0.72)",e.fillRect(r,a,d,f),e.strokeStyle="rgba(155, 135, 245, 0.25)",e.strokeRect(r+.5,a+.5,d-1,f-1),e.strokeStyle="rgba(157, 154, 181, 0.16)",e.beginPath(),e.moveTo(r+d*.5,a),e.lineTo(r+d*.5,a+f),e.moveTo(r,a+f*.5),e.lineTo(r+d,a+f*.5),e.stroke();const h=[{cx:r+d*.4,cy:a+f*.52,rx:98,ry:56,rings:6,angle:-.18},{cx:r+d*.67,cy:a+f*.46,rx:68,ry:42,rings:5,angle:.22}];for(const c of h){for(let p=c.rings;p>=1;p--){const l=p/c.rings;e.save(),e.translate(c.cx,c.cy),e.rotate(c.angle),e.beginPath();const u=48;for(let m=0;m<=u;m++){const v=m/u*Math.PI*2,y=1+.06*Math.sin(v*3+p)+.04*Math.cos(v*2),w=Math.cos(v)*c.rx*l*y,b=Math.sin(v)*c.ry*l*y;m===0?e.moveTo(w,b):e.lineTo(w,b)}e.closePath(),p===1?(e.fillStyle="rgba(236, 234, 244, 0.16)",e.fill(),e.strokeStyle=O.coolMistPearl,e.lineWidth=1.5):p<=3?(e.strokeStyle=O.electricIris,e.lineWidth=1.2):(e.strokeStyle="rgba(110, 86, 207, 0.68)",e.lineWidth=1),e.stroke(),e.restore()}e.fillStyle=O.coolMistPearl,e.beginPath(),e.arc(c.cx,c.cy,2.5,0,Math.PI*2),e.fill()}e.restore()}function kd(e){e.save(),e.beginPath(),e.rect(P.x+1,P.y+1,P.w-2,P.h-2),e.clip(),e.fillStyle="rgba(157, 154, 181, 0.16)";for(let M=P.x+28;M<P.x+P.w-16;M+=28)for(let T=P.y+28;T<P.y+P.h-16;T+=28)e.fillRect(M,T,1.5,1.5);e.font=`500 11px ${at}`,e.fillStyle=O.silverLavender,e.fillText("SERVICE MESH TOPOLOGY // AMQP + REST",P.x+22,P.y+28);const t=(M,T,x,C,A,E,k=!1)=>{e.fillStyle=k?"rgba(24, 20, 44, 0.94)":"rgba(14, 15, 31, 0.94)",Cd(e,M,T,x,C,4),e.fill(),e.strokeStyle=k?O.electricIris:"rgba(196, 181, 253, 0.36)",e.lineWidth=k?1.5:1,e.stroke(),e.fillStyle=k?O.coolMistPearl:O.electricIris,e.beginPath(),e.arc(M+12,T+14,2.5,0,Math.PI*2),e.fill(),e.font=`600 13px ${Sd}`,e.fillStyle=O.coolMistPearl,e.textAlign="center",e.fillText(A,M+x/2,T+C*.48),e.font=`500 10px ${at}`,e.fillStyle=O.silverLavender,e.fillText(E,M+x/2,T+C*.78),e.textAlign="left"},s=(M,T)=>{e.fillStyle=O.coolMistPearl,e.beginPath(),e.arc(M,T,2.5,0,Math.PI*2),e.fill()},o={x:P.x+172,y:P.y+52,w:200,h:56},n=P.y+188,i=114,r=72,a=16,d=P.x+(P.w-(i*4+a*3))/2,f=[{title:"AUTH",sub:"JWT · RBAC",x:d,accent:!1},{title:"DEVICE",sub:"FASTAPI · IOT",x:d+(i+a),accent:!1},{title:"MONITOR",sub:"WS STREAM",x:d+(i+a)*2,accent:!1},{title:"CHAT",sub:"PHI-3 LLM",x:d+(i+a)*3,accent:!0}],h=P.y+382,c=216,p=68,l={x:P.x+44,y:h,w:c,h:p},u={x:P.x+P.w-44-c,y:h,w:c,h:p},m=P.y+146,v=o.x+o.w/2,y=o.y+o.h;e.strokeStyle="rgba(196, 181, 253, 0.45)",e.lineWidth=1.1,e.beginPath(),e.moveTo(v,y),e.lineTo(v,m),e.moveTo(f[0].x+i/2,m),e.lineTo(f[3].x+i/2,m);for(const M of f){const T=M.x+i/2;e.moveTo(T,m),e.lineTo(T,n)}e.stroke();const w=P.y+314,b=P.y+340;e.strokeStyle="rgba(155, 135, 245, 0.62)",e.lineWidth=1.2,e.beginPath();for(const M of[1,2,3]){const T=f[M].x+i/2-12;e.moveTo(T,n+r),e.lineTo(T,w)}e.moveTo(l.x+l.w*.45,w),e.lineTo(f[3].x+i/2-12,w),e.moveTo(l.x+l.w*.45,w),e.lineTo(l.x+l.w*.45,l.y),e.stroke(),e.strokeStyle="rgba(157, 154, 181, 0.42)",e.lineWidth=1.1,e.setLineDash([4,3]),e.beginPath();for(const M of[0,1,2]){const T=f[M].x+i/2+14;e.moveTo(T,n+r),e.lineTo(T,b)}e.moveTo(f[0].x+i/2+14,b),e.lineTo(u.x+u.w*.55,b),e.moveTo(u.x+u.w*.55,b),e.lineTo(u.x+u.w*.55,u.y),e.stroke(),e.setLineDash([]),e.strokeStyle="rgba(196, 181, 253, 0.4)",e.lineWidth=1.1,e.beginPath(),e.moveTo(l.x+l.w,l.y+l.h/2),e.lineTo(u.x,u.y+u.h/2),e.stroke(),t(o.x,o.y,o.w,o.h,"TRAEFIK","REVERSE PROXY · TLS",!0),s(v,y);for(const M of f)t(M.x,n,i,r,M.title,M.sub,M.accent),s(M.x+i/2,n);t(l.x,l.y,l.w,l.h,"RABBITMQ","AMQP EVENT BROKER",!0),t(u.x,u.y,u.w,u.h,"POSTGRES","RELATIONAL STORE",!1),s(l.x+l.w*.45,l.y),s(u.x+u.w*.55,u.y),e.font=`500 10px ${at}`,e.fillStyle=O.softVioletGlow,e.fillText("HTTP/2 ROUTE",v+10,P.y+132),e.fillStyle=O.silverLavender,e.fillText("QUEUE",l.x+12,w-7),e.fillText("SQL",u.x+u.w-40,b-7),e.restore()}function xd(e){e.save(),e.beginPath(),e.rect(P.x+1,P.y+1,P.w-2,P.h-2),e.clip();const t=P.x+24,s=P.y+44,o=P.w-48,n=166;e.font=`500 11px ${at}`,e.fillStyle=O.silverLavender,e.fillText("CARDIAC TELEMETRY // ECG + SPO2",t,P.y+28),e.textAlign="right",e.fillStyle=O.softVioletGlow,e.fillText("HR 78 BPM · LOS 4.2D",t+o,P.y+28),e.textAlign="left",e.fillStyle="rgba(11, 11, 23, 0.72)",e.fillRect(t,s,o,n),e.strokeStyle="rgba(157, 154, 181, 0.22)",e.lineWidth=1,e.strokeRect(t+.5,s+.5,o-1,n-1),e.strokeStyle=O.gridLine;for(let u=t+36;u<t+o;u+=36)e.beginPath(),e.moveTo(u+.5,s),e.lineTo(u+.5,s+n),e.stroke();for(let u=s+33;u<s+n;u+=33)e.beginPath(),e.moveTo(t,u+.5),e.lineTo(t+o,u+.5),e.stroke();const i=s+72;e.beginPath();const r=260;for(let u=0;u<=r;u++){const m=u/r,v=t+8+m*(o-16),y=m*4.4%1;let w=0;if(y>.12&&y<.22)w=-8*Math.sin((y-.12)/.1*Math.PI);else if(y>=.27&&y<.31)w=10*((y-.27)/.04);else if(y>=.31&&y<.35){const M=(y-.31)/.04;w=10-62*(M<.5?M*2:(1-M)*2)}else if(y>=.35&&y<.4){const M=(y-.35)/.05;w=16*Math.sin(M*Math.PI)}else y>=.5&&y<.68&&(w=-14*Math.sin((y-.5)/.18*Math.PI));const b=i+w;u===0?e.moveTo(v,b):e.lineTo(v,b)}e.strokeStyle="rgba(155, 135, 245, 0.36)",e.lineWidth=4,e.stroke(),e.strokeStyle=O.coolMistPearl,e.lineWidth=1.6,e.stroke();const a=s+132;e.beginPath();for(let u=0;u<=r;u++){const m=u/r,v=t+8+m*(o-16),y=(m*4.4+.85)%1,w=(y-.24)/.11,b=(y-.48)/.14,M=Math.exp(-(w*w))*20+Math.exp(-(b*b))*8,T=a-M;u===0?e.moveTo(v,T):e.lineTo(v,T)}e.strokeStyle=O.electricIris,e.lineWidth=1.35,e.stroke();const d=P.y+236;e.strokeStyle=O.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(t,d),e.lineTo(t+o,d),e.stroke(),e.font=`500 11px ${at}`,e.fillStyle=O.silverLavender,e.fillText("LIME FEATURE ATTRIBUTION // XGBOOST",t,d+26);const f=P.x+336,h=148,c=d+56,p=34;e.strokeStyle="rgba(196, 181, 253, 0.35)",e.beginPath(),e.moveTo(f+.5,d+40),e.lineTo(f+.5,c+p*5+22),e.stroke(),e.font=`500 10px ${at}`,e.fillStyle="rgba(157, 154, 181, 0.72)",e.textAlign="center",e.fillText("0.00",f,c+p*5+36),e.fillText("-0.5",f-h*.5,c+p*5+36),e.fillText("+0.5",f+h*.5,c+p*5+36),e.textAlign="left",[{label:"SOFA SCORE >= 7",weight:.68},{label:"LACTATE MAX",weight:.49},{label:"AGE / ADMIT TYPE",weight:.34},{label:"CREATININE MEAN",weight:.22},{label:"GCS SCORE >= 13",weight:-.36},{label:"SPO2 STABILITY",weight:-.24}].forEach((u,m)=>{const v=c+m*p;e.strokeStyle="rgba(157, 154, 181, 0.09)",e.beginPath(),e.moveTo(t,v+7),e.lineTo(t+o,v+7),e.stroke(),e.font=`500 11px ${at}`,e.fillStyle=O.coolMistPearl,e.textAlign="left",e.fillText(u.label,t,v+11);const y=Math.abs(u.weight)*h,w=12,b=u.weight>=0?f:f-y;e.fillStyle=u.weight>=0?"rgba(155, 135, 245, 0.28)":"rgba(110, 86, 207, 0.24)",e.fillRect(b,v+1,y,w),e.strokeStyle=u.weight>=0?O.softVioletGlow:O.smokedAmethyst,e.lineWidth=1.2,e.strokeRect(b+.5,v+1.5,y-1,w-1);const M=`${u.weight>=0?"+":""}${u.weight.toFixed(2)}`;e.font=`500 11px ${at}`,e.fillStyle=u.weight>=0?O.softVioletGlow:O.silverLavender,u.weight>=0?(e.textAlign="left",e.fillText(M,b+y+8,v+11)):(e.textAlign="right",e.fillText(M,b-8,v+11))}),e.restore()}function $n(e,t,s){if(e.children!==null){for(const a of e.children)if(t.x>=a.x&&t.x<=a.x+a.w&&t.y>=a.y&&t.y<=a.y+a.h){$n(a,t,s);return}return}if(e.point===null||e.depth>=s){e.point=t;return}const o=e.w/2,n=e.h/2,i=e.depth+1;e.children=[{x:e.x,y:e.y,w:o,h:n,depth:i,point:null,children:null},{x:e.x+o,y:e.y,w:o,h:n,depth:i,point:null,children:null},{x:e.x,y:e.y+n,w:o,h:n,depth:i,point:null,children:null},{x:e.x+o,y:e.y+n,w:o,h:n,depth:i,point:null,children:null}];const r=e.point;e.point=null,$n(e,r,s),$n(e,t,s)}function Ad(e){e.save(),e.beginPath(),e.rect(P.x+1,P.y+1,P.w-2,P.h-2),e.clip(),e.font=`500 11px ${at}`,e.fillStyle=O.silverLavender,e.fillText("POINT QUADTREE SPATIAL PARTITION",P.x+24,P.y+28),e.textAlign="right",e.fillStyle=O.softVioletGlow,e.fillText("MAX DEPTH 5 · K-NEAREST",P.x+P.w-24,P.y+28),e.textAlign="left";const t=420,s=P.x+(P.w-t)/2,o=P.y+48;e.fillStyle="rgba(11, 11, 23, 0.78)",e.fillRect(s,o,t,t),e.strokeStyle="rgba(196, 181, 253, 0.42)",e.lineWidth=1.2,e.strokeRect(s+.5,o+.5,t-1,t-1);const n=[[.14,.18],[.24,.32],[.39,.21],[.72,.16],[.85,.28],[.64,.34],[.17,.61],[.31,.74],[.19,.84],[.81,.79],[.69,.86],[.88,.62],[.44,.43],[.49,.51],[.54,.47],[.58,.55],[.47,.61],[.61,.46],[.52,.64],[.38,.53],[.66,.59],[.42,.57]],i={x:s,y:o,w:t,h:t,depth:0,point:null,children:null},r=n.map(([l,u])=>({x:s+l*t,y:o+u*t}));for(const l of r)$n(i,l,5);const a=l=>{if(!l.children)return;const u=l.x+l.w/2,m=l.y+l.h/2,v=Math.max(.14,.48-l.depth*.08);e.strokeStyle=`rgba(196, 181, 253, ${v.toFixed(2)})`,e.lineWidth=l.depth===0?1.2:1,e.beginPath(),e.moveTo(u,l.y),e.lineTo(u,l.y+l.h),e.moveTo(l.x,m),e.lineTo(l.x+l.w,m),e.stroke();for(const y of l.children)a(y)};a(i);const d=s+.51*t,f=o+.53*t,h=.175*t,c=e.createRadialGradient(d,f,6,d,f,h);c.addColorStop(0,"rgba(155, 135, 245, 0.22)"),c.addColorStop(1,"rgba(110, 86, 207, 0.05)"),e.fillStyle=c,e.beginPath(),e.arc(d,f,h,0,Math.PI*2),e.fill(),e.strokeStyle=O.softVioletGlow,e.lineWidth=1.4,e.setLineDash([5,4]),e.beginPath(),e.arc(d,f,h,0,Math.PI*2),e.stroke(),e.setLineDash([]);let p=0;for(const l of r)Math.hypot(l.x-d,l.y-f)<=h?(p++,e.strokeStyle="rgba(236, 234, 244, 0.35)",e.lineWidth=1,e.beginPath(),e.moveTo(d,f),e.lineTo(l.x,l.y),e.stroke(),e.strokeStyle=O.electricIris,e.lineWidth=1.3,e.beginPath(),e.arc(l.x,l.y,6,0,Math.PI*2),e.stroke(),e.fillStyle=O.coolMistPearl,e.beginPath(),e.arc(l.x,l.y,3,0,Math.PI*2),e.fill()):(e.fillStyle="rgba(157, 154, 181, 0.68)",e.beginPath(),e.arc(l.x,l.y,3,0,Math.PI*2),e.fill());e.strokeStyle=O.coolMistPearl,e.lineWidth=1.5,e.beginPath(),e.moveTo(d-7,f),e.lineTo(d+7,f),e.moveTo(d,f-7),e.lineTo(d,f+7),e.stroke(),e.font=`500 11px ${at}`,e.fillStyle=O.softVioletGlow,e.fillText(`QUERY R = 1.5 KM · MATCHED: ${p} DRIVERS`,s,o+t+28),e.restore()}function Ed(e){e.save(),e.beginPath(),e.rect(P.x+1,P.y+1,P.w-2,P.h-2),e.clip(),e.font=`500 11px ${at}`,e.fillStyle=O.silverLavender,e.fillText("64-BIT SIMD MMX DATAPATH // 4×16-BIT LANES",P.x+22,P.y+28);const t=4,s=104,o=18,n=t*s+(t-1)*o,i=P.x+(P.w-n)/2,r=P.y+48,a=34;e.fillStyle="rgba(14, 15, 31, 0.9)",e.fillRect(i,r,n,a),e.strokeStyle="rgba(196, 181, 253, 0.45)",e.lineWidth=1.2,e.strokeRect(i+.5,r+.5,n-1,a-1);const d=P.y+102;e.fillRect(i,d,n,a),e.strokeRect(i+.5,d+.5,n-1,a-1);const f=["[63:48]","[47:32]","[31:16]","[15:00]"],h=P.y+172,c=44,p=P.y+248;e.fillStyle="rgba(24, 20, 44, 0.94)",e.fillRect(i,p,n,a),e.strokeStyle=O.electricIris,e.lineWidth=1.4,e.strokeRect(i+.5,p+.5,n-1,a-1);for(let A=0;A<t;A++){const E=i+A*(s+o),k=E+s/2;if(A>0){const U=E-o/2;e.strokeStyle="rgba(157, 154, 181, 0.28)",e.lineWidth=1,e.beginPath(),e.moveTo(U,r),e.lineTo(U,r+a),e.moveTo(U,d),e.lineTo(U,d+a),e.moveTo(U,p),e.lineTo(U,p+a),e.stroke()}e.font=`500 10px ${at}`,e.fillStyle=O.coolMistPearl,e.textAlign="center",e.fillText(`A${3-A} ${f[A]}`,k,r+21),e.fillText(`B${3-A} ${f[A]}`,k,d+21),e.fillStyle=O.softVioletGlow,e.fillText(`OUT${3-A}`,k,p+21),e.strokeStyle="rgba(196, 181, 253, 0.42)",e.lineWidth=1.1,e.beginPath(),e.moveTo(k-18,r+a),e.lineTo(k-18,h),e.moveTo(k+18,d+a),e.lineTo(k+18,h),e.moveTo(k,h+c),e.lineTo(k,p),e.stroke(),e.fillStyle="rgba(14, 15, 31, 0.96)",e.beginPath(),e.moveTo(E+4,h),e.lineTo(E+s-4,h),e.lineTo(E+s-14,h+c),e.lineTo(E+14,h+c),e.closePath(),e.fill(),e.strokeStyle=O.electricIris,e.lineWidth=1.3,e.stroke(),e.font=`600 11px ${at}`,e.fillStyle=O.coolMistPearl,e.fillText(`ALU ${3-A}`,k,h+20),e.font=`500 9px ${at}`,e.fillStyle=O.silverLavender,e.fillText("PADDW",k,h+34)}e.textAlign="left";const l=P.y+312;e.strokeStyle=O.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(P.x+22,l),e.lineTo(P.x+P.w-22,l),e.stroke(),e.font=`500 11px ${at}`,e.fillStyle=O.silverLavender,e.fillText("SYNCHRONOUS TIMING TRACE // 100 MHZ",P.x+22,l+24);const u=P.x+22,m=P.x+114,v=P.w-138,y=6,w=v/y;e.strokeStyle="rgba(157, 154, 181, 0.16)",e.setLineDash([3,3]);for(let A=0;A<=y;A++){const E=m+A*w;e.beginPath(),e.moveTo(E,l+40),e.lineTo(E,l+190),e.stroke()}e.setLineDash([]);const b=l+58;e.font=`500 11px ${at}`,e.fillStyle=O.silverLavender,e.fillText("CLK",u,b+4),e.strokeStyle=O.silverLavender,e.lineWidth=1.2,e.beginPath();for(let A=0;A<y;A++){const E=m+A*w,k=E+w*.5,U=E+w;A===0&&e.moveTo(E,b+10),e.lineTo(E,b-10),e.lineTo(k,b-10),e.lineTo(k,b+10),e.lineTo(U,b+10)}e.stroke();const M=l+100;e.fillStyle=O.softVioletGlow,e.fillText("SIMD_EN",u,M+4),e.strokeStyle=O.electricIris,e.lineWidth=1.4,e.beginPath(),e.moveTo(m,M+10),e.lineTo(m+w,M+10),e.lineTo(m+w,M-10),e.lineTo(m+w*5,M-10),e.lineTo(m+w*5,M+10),e.lineTo(m+v,M+10),e.stroke();const T=l+142;e.fillStyle=O.silverLavender,e.fillText("VALID",u,T+4),e.strokeStyle=O.softVioletGlow,e.lineWidth=1.3,e.beginPath(),e.moveTo(m,T+10),e.lineTo(m+w*2,T+10),e.lineTo(m+w*2,T-10),e.lineTo(m+w*5.4,T-10),e.lineTo(m+w*5.4,T+10),e.lineTo(m+v,T+10),e.stroke();const x=l+182;e.fillStyle=O.coolMistPearl,e.fillText("DATA64",u,x+4);const C=["IDLE","0x4A10","0x8F2C","0xC4B5","0xECEA","SYNC"];e.strokeStyle=O.coolMistPearl,e.lineWidth=1.25;for(let A=0;A<y;A++){const E=m+A*w,k=E+w,U=5;e.beginPath(),e.moveTo(E,x),e.lineTo(E+U,x-11),e.lineTo(k-U,x-11),e.lineTo(k,x),e.lineTo(k-U,x+11),e.lineTo(E+U,x+11),e.closePath(),e.fillStyle=A>=1&&A<=4?"rgba(155, 135, 245, 0.14)":"rgba(14, 15, 31, 0.6)",e.fill(),e.stroke(),e.font=`500 9px ${at}`,e.fillStyle=O.coolMistPearl,e.textAlign="center",e.fillText(C[A],(E+k)/2,x+3)}e.textAlign="left",e.restore()}function Id(e){e.save(),e.beginPath(),e.rect(P.x+1,P.y+1,P.w-2,P.h-2),e.clip(),e.font=`500 11px ${at}`,e.fillStyle=O.silverLavender,e.fillText("PERSPECTIVE TRACK SPLINE // OPENGL 3D",P.x+22,P.y+28);const t=P.y+56,s=P.x+P.w*.5,o=P.y+286;e.strokeStyle="rgba(157, 154, 181, 0.14)",e.lineWidth=1;for(let b=-6;b<=6;b++)e.beginPath(),e.moveTo(s+b*24,t),e.lineTo(s+b*84,o),e.stroke();for(let b=0;b<=6;b++){const M=Math.pow(b/6,1.7),T=t+M*(o-t);e.beginPath(),e.moveTo(P.x+20,T),e.lineTo(P.x+P.w-20,T),e.stroke()}const n=120,i=[],r=[],a=[];for(let b=0;b<=n;b++){const M=b/n*Math.PI*2,T=1+.24*Math.cos(M*2)-.16*Math.sin(M*3)+.1*Math.cos(M*4+.6),x=Math.cos(M)*T*185,C=Math.sin(M)*T*145,A=Math.sin(M*2+.5)*18,E=.01,k=1+.24*Math.cos((M+E)*2)-.16*Math.sin((M+E)*3)+.1*Math.cos((M+E)*4+.6),U=Math.cos(M+E)*k*185-x,D=Math.sin(M+E)*k*145-C,H=Math.hypot(U,D)||1,K=-D/H,oe=U/H,Ee=(Z,we,g)=>{const ue=we*.54-g*.84,J=390/(we*.84+g*.54+460);return[s+Z*J,P.y+178+ue*J*.85]},se=17;a.push(Ee(x,A,C)),i.push(Ee(x-K*se,A,C-oe*se)),r.push(Ee(x+K*se,A,C+oe*se))}e.strokeStyle="rgba(110, 86, 207, 0.55)",e.lineWidth=1;for(let b=0;b<n;b+=3)e.beginPath(),e.moveTo(i[b][0],i[b][1]),e.lineTo(r[b][0],r[b][1]),e.stroke();const d=(b,M,T,x=!1)=>{e.beginPath(),e.moveTo(b[0][0],b[0][1]);for(let C=1;C<b.length;C++)e.lineTo(b[C][0],b[C][1]);e.strokeStyle=M,e.lineWidth=T,x&&e.setLineDash([4,4]),e.stroke(),e.setLineDash([])};d(r,O.coolMistPearl,1.5),d(i,O.electricIris,1.3),d(a,"rgba(196, 181, 253, 0.45)",1,!0);const f=a[18];e.fillStyle=O.coolMistPearl,e.beginPath(),e.arc(f[0],f[1],3.5,0,Math.PI*2),e.fill(),e.font=`500 10px ${at}`,e.fillStyle=O.softVioletGlow,e.fillText("T1 APEX",f[0]+8,f[1]-6);const h=P.y+306;e.strokeStyle=O.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(P.x+22,h),e.lineTo(P.x+P.w-22,h),e.stroke(),e.font=`500 11px ${at}`,e.fillStyle=O.silverLavender,e.fillText("AERODYNAMIC SILHOUETTE PROJECTION GRID",P.x+22,h+24);const c=P.x+30,p=h+38,l=P.w-60,u=152;e.fillStyle="rgba(11, 11, 23, 0.72)",e.fillRect(c,p,l,u),e.strokeStyle="rgba(157, 154, 181, 0.2)",e.strokeRect(c+.5,p+.5,l-1,u-1),e.strokeStyle=O.gridLine;for(let b=c+32;b<c+l;b+=32)e.beginPath(),e.moveTo(b+.5,p),e.lineTo(b+.5,p+u),e.stroke();for(let b=p+25;b<p+u;b+=25)e.beginPath(),e.moveTo(c,b+.5),e.lineTo(c+l,b+.5),e.stroke();const m=p+118,v=c+66;e.strokeStyle=O.coolMistPearl,e.lineWidth=1.6,e.beginPath(),e.moveTo(v+10,m-6),e.lineTo(v+72,m-14),e.lineTo(v+148,m-28),e.lineTo(v+178,m-46),e.lineTo(v+216,m-48),e.lineTo(v+306,m-28),e.lineTo(v+332,m-52),e.lineTo(v+354,m-52),e.lineTo(v+346,m-10),e.lineTo(v+10,m-6),e.stroke();const y=[{cx:v+78,cy:m-18,r:22},{cx:v+294,cy:m-20,r:24}];for(const b of y)e.fillStyle="rgba(11, 11, 23, 0.9)",e.beginPath(),e.arc(b.cx,b.cy,b.r,0,Math.PI*2),e.fill(),e.strokeStyle=O.softVioletGlow,e.lineWidth=1.4,e.stroke(),e.strokeStyle="rgba(157, 154, 181, 0.45)",e.lineWidth=1,e.beginPath(),e.arc(b.cx,b.cy,b.r*.48,0,Math.PI*2),e.stroke();[0,14,28].forEach((b,M)=>{const T=m-34-b;e.strokeStyle=M===0?O.electricIris:"rgba(196, 181, 253, 0.42)",e.lineWidth=M===0?1.3:1,e.beginPath(),e.moveTo(c+14,T+18),e.bezierCurveTo(v+84,T+12,v+178,T-26+b*.25,c+l-14,T-14),e.stroke()}),e.restore()}const _d=[{id:"oct-3d-drusen",index:"01",title:"OCT 3D DRUSEN",subtitle:"RESUNET · DINOV3 · RPE",metaLeft:"3D VOLUMETRIC SEGMENTATION",metaRight:"MACULAR OCT · RPE LAYER",drawDiagram:Pd},{id:"energy-management-system",index:"02",title:"ENERGY SYSTEM",subtitle:"FASTAPI · RABBITMQ · PHI-3",metaLeft:"DISTRIBUTED MICROSERVICES",metaRight:"TRAEFIK · AMQP · POSTGRES",drawDiagram:kd},{id:"icu-los-predictor",index:"03",title:"ICU PREDICTOR",subtitle:"MIMIC-III · XGBOOST · LIME",metaLeft:"CLINICAL LOS REGRESSION",metaRight:"MIMIC-III · LIME XAI",drawDiagram:xd},{id:"ride-sharing-app",index:"04",title:"RIDE SHARING",subtitle:"QUADTREE · SPRING · VAADIN",metaLeft:"SPATIAL PROXIMITY INDEX",metaRight:"SPRING BOOT · VAADIN UI",drawDiagram:Ad},{id:"fpga-mmx-embedded",index:"05",title:"SILICON & EMBEDDED",subtitle:"VHDL MMX · MIPS · C++",metaLeft:"64-BIT SIMD VHDL CORE",metaRight:"FPGA · MIPS · C++",drawDiagram:Ed},{id:"tropical-grandprix",index:"06",title:"GRAND PRIX 3D",subtitle:"C++ · OPENGL · BLENDER",metaLeft:"REAL-TIME 3D RENDERER",metaRight:"C++ · OPENGL · SHADERS",drawDiagram:Id}],Br=512/It;function Rd(e){if(e.resolutionScale!==void 0&&Number.isFinite(e.resolutionScale))return Math.max(.5,Math.min(1,e.resolutionScale));if(e.isMobile!==void 0)return e.isMobile?Br:1;if(typeof window<"u"){const t=window.innerWidth<768,s=typeof navigator<"u"&&navigator.maxTouchPoints>0&&(window.devicePixelRatio||1)<=1.5;if(t||s)return Br}return 1}function Dd(e=4){return Number.isFinite(e)?Math.max(1,Math.min(4,Math.floor(e))):4}function Fd(e,t={}){const s=Rd(t),o=Dd(t.maxAnisotropy),n=document.createElement("canvas");n.width=Math.round(It*s),n.height=Math.round(Qt*s);const i=n.getContext("2d");if(!i)throw new Error(`Unable to acquire 2D context for gallery plate "${e.id}"`);s!==1&&i.scale(s,s),Td(i,e),e.drawDiagram(i);const r=new Qr(n);r.colorSpace=ei,r.anisotropy=o,r.minFilter=Ei,r.magFilter=Ii,r.needsUpdate=!0;const a=r.dispose.bind(r);return r.dispose=()=>{a(),n.width=0,n.height=0},r}function Ld(e={}){const t={};for(const s of _d)t[s.id]=Fd(s,e);return t}function Bd(e=4){return Number.isFinite(e)?Math.max(1,Math.min(4,Math.floor(e))):4}function _a(e){let t=e>>>0;return()=>{t=t+1831565813|0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function Od(e,t){const s=document.createElement("canvas");s.width=e,s.height=t;const o=s.getContext("2d");if(!o)throw new Error("Unable to acquire 2D canvas context for procedural PBR texture");return{canvas:s,ctx:o}}function si(e,t,s,{wrapS:o,wrapT:n,anisotropy:i=4,colorSpace:r=nn}){const a=new nl(e,t,s,il,rl);return a.wrapS=o,a.wrapT=n,a.anisotropy=i,a.colorSpace=r,a.minFilter=Ei,a.magFilter=Ii,a.generateMipmaps=!0,a.flipY=!1,a.unpackAlignment=4,a.needsUpdate=!0,a}function Gd(e,{wrapS:t,wrapT:s,anisotropy:o=4,colorSpace:n=nn}){const i=new Qr(e);i.wrapS=t,i.wrapT=s,i.anisotropy=o,i.colorSpace=n,i.minFilter=Ei,i.magFilter=Ii,i.generateMipmaps=!0,i.needsUpdate=!0;const r=i.dispose.bind(i);return i.dispose=()=>{r(),e.width=0,e.height=0},i}function xo(e){return e<=0?0:e>=255?255:e|0}function To(e,t,s){const o=Math.max(0,Math.min(1,(s-e)/(t-e)));return o*o*(3-2*o)}function Or(e,t,s,o){const n=t-1,i=s*2+1;let r=new Float32Array(e),a=new Float32Array(t);for(let d=0;d<o;d++){for(let h=0;h<t;h++){let c=0;for(let p=-s;p<=s;p++)c+=r[h+p&n];a[h]=c/i}const f=r;r=a,a=f}return r}function Nd(e){const t=_a(5351169),s=e-1,o=6,n=new Float32Array(o*e),i=new Float32Array(e);for(let p=0;p<o;p++){for(let w=0;w<e;w++)i[w]=t()*2-1;const l=Or(i,e,9,3),u=p*e,m=t()*Math.PI*2,v=t()*Math.PI*2,y=t()*Math.PI*2;for(let w=0;w<e;w++){const b=2*Math.PI*w/e,M=.45*Math.sin(b*1+m)+.32*Math.sin(b*2+v)+.23*Math.sin(b*4+y);n[u+w]=l[w]*1.15+M*.45}}const r=new Float32Array(e);for(let p=0;p<e;p++)r[p]=t()*2-1;const a=Or(r,e,4,3),d=new Float32Array(e),f=[{freq:3,amp:.34,phase:.4},{freq:7,amp:.24,phase:1.9},{freq:13,amp:.16,phase:3.1},{freq:21,amp:.11,phase:.8},{freq:31,amp:.07,phase:2.5}];for(let p=0;p<e;p++){const l=2*Math.PI*p/e;let u=0;for(const m of f)u+=m.amp*Math.sin(l*m.freq+m.phase);d[p]=u*.72+a[p]*.85}const h=new Int32Array(o);for(let p=0;p<o;p++)h[p]=(t()*e|0)&s;const c=new Float32Array(e*e);for(let p=0;p<e;p++){const l=p*e,u=2*Math.PI*p/e,m=d[p],v=.5+.5*Math.sin(u*2+.3),y=.5+.5*Math.cos(u*3+1.4),w=.5+.5*Math.sin(u*5+2.6),b=.5+.5*Math.cos(u*8+.9),M=.5+.5*Math.sin(u*11+4.1),T=.5+.5*Math.cos(u*15+2.2),x=1/(v+y+w+b+M+T),C=h[0],A=h[1],E=h[2],k=h[3],U=h[4],D=h[5];for(let H=0;H<e;H++){const K=(v*n[0*e+(H+C&s)]+y*n[1*e+(H+A&s)]+w*n[2*e+(H+E&s)]+b*n[3*e+(H+k&s)]+M*n[4*e+(H+U&s)]+T*n[5*e+(H+D&s)])*x;c[l+H]=m*.68+K*.32}}return c}function Ud(e,t,s){const o=new Uint8Array(t*t*4),n=t-1,i=.08,r=.36;for(let a=0;a<t;a++){const d=a*t,f=(a-1&n)*t,h=(a+1&n)*t,c=(t-1-a)*t;for(let p=0;p<t;p++){const l=p-1&n,u=p+1&n,m=(e[d+u]-e[d+l])*i,v=(e[h+p]-e[f+p])*r,y=1/Math.sqrt(m*m+v*v+1),w=-m*y,b=-v*y,M=y,T=(c+p)*4;o[T]=xo(128+w*127),o[T+1]=xo(128+b*127),o[T+2]=xo(128+M*127),o[T+3]=255}}return si(o,t,t,{wrapS:xs,wrapT:xs,anisotropy:s,colorSpace:nn})}function zd(e,t,s){const n=new Uint8Array(262144),i=t-1,r=.28,a=.1;for(let d=0;d<256;d++){const f=d*2&i,h=f+1&i,c=f*t,p=h*t,u=(.5+.5*Math.sin(2*Math.PI*2*d/256+.8)-.5)*.2,m=(255-d)*256;for(let v=0;v<256;v++){const y=v*2&i,w=y+1&i,b=(e[c+y]+e[c+w]+e[p+y]+e[p+w])*.25,M=Math.max(0,Math.min(1,.5+b*.35+u)),T=xo((r+M*a)*255),x=(m+v)*4;n[x]=T,n[x+1]=T,n[x+2]=T,n[x+3]=255}}return si(n,256,256,{wrapS:xs,wrapT:xs,anisotropy:s,colorSpace:nn})}function $d(e=512,t=4){const{canvas:s,ctx:o}=Od(e,e),n=_a(12667905);o.fillStyle="rgb(18, 18, 18)",o.fillRect(0,0,e,e),o.strokeStyle="rgb(28, 28, 28)",o.lineWidth=1,o.beginPath();for(let c=0;c<e;c+=32)o.moveTo(c+.5,0),o.lineTo(c+.5,e),o.moveTo(0,c+.5),o.lineTo(e,c+.5);o.stroke();const i=(c,p,l,u,m)=>{for(let v=-e;v<=e;v+=e)if(!(u+v<0||p+v>e))for(let y=-e;y<=e;y+=e)l+y<0||c+y>e||m(y,v)},r=[{x:24,y:24,w:120,h:96,c:16},{x:296,y:40,w:168,h:112,c:20},{x:56,y:280,w:156,h:140,c:18},{x:320,y:312,w:144,h:132,c:16}];o.fillStyle="rgb(38, 38, 38)",o.strokeStyle="rgb(58, 58, 58)",o.lineWidth=1.25;for(const c of r)o.beginPath(),o.moveTo(c.x+c.c,c.y),o.lineTo(c.x+c.w,c.y),o.lineTo(c.x+c.w,c.y+c.h-c.c),o.lineTo(c.x+c.w-c.c,c.y+c.h),o.lineTo(c.x,c.y+c.h),o.lineTo(c.x,c.y+c.c),o.closePath(),o.fill(),o.stroke();const a=(c,p,l,u,m)=>{o.strokeStyle=`rgb(${m}, ${m}, ${m})`,o.lineWidth=u,o.lineJoin="miter",o.lineCap="square";let v=1/0,y=1/0,w=-1/0,b=-1/0;for(let x=0;x<c.length;x++){const[C,A]=c[x];C<v&&(v=C),A<y&&(y=A),C>w&&(w=C),A>b&&(b=A)}const M=(p-1)*l/2,T=(x,C)=>{i(x-4,C-4,x+4,C+4,(A,E)=>{o.fillStyle="rgb(208, 208, 208)",o.beginPath(),o.arc(x+A,C+E,3.6,0,Math.PI*2),o.fill(),o.fillStyle="rgb(10, 10, 10)",o.beginPath(),o.arc(x+A,C+E,1.5,0,Math.PI*2),o.fill()})};for(let x=0;x<p;x++){const C=x*l-M,A=u;i(v+C-A,y+C-A,w+C+A,b+C+A,(H,K)=>{o.beginPath();for(let oe=0;oe<c.length;oe++){const[Ee,se]=c[oe],Z=Ee+C+H,we=se+C+K;oe===0?o.moveTo(Z,we):o.lineTo(Z,we)}o.stroke()});const[E,k]=c[0],[U,D]=c[c.length-1];T(E+C,k+C),T(U+C,D+C)}};a([[48,80],[160,80],[208,128],[208,240],[256,288],[384,288]],5,6,2.1,180),a([[80,448],[80,336],[128,288],[128,192],[176,144],[304,144]],4,5.5,1.8,158),a([[368,48],[368,144],[416,192],[416,368],[368,416],[240,416]],4,5.5,1.75,165),a([[16,208],[96,208],[128,240],[128,256],[288,256],[336,208],[480,208]],3,5,1.5,140),a([[240,-32],[240,48],[272,80],[272,176]],3,5,1.4,136),a([[-32,384],[48,384],[80,352],[192,352],[224,384],[224,480]],3,5,1.4,136);const d=(c,p,l,u)=>{o.fillStyle="rgb(44, 44, 44)",o.fillRect(c-l,p-l,l*2,l*2),o.strokeStyle="rgb(96, 96, 96)",o.lineWidth=1.25,o.strokeRect(c-l,p-l,l*2,l*2);const m=l*.48;o.fillStyle="rgb(165, 165, 165)",o.fillRect(c-m,p-m,m*2,m*2),o.fillStyle="rgb(218, 218, 218)";const v=l*1.44,y=v/Math.max(1,u-1);for(let w=0;w<u;w++){const b=-v/2+w*y;o.fillRect(c+b-2.2,p-l-6,4.4,8),o.fillRect(c+b-2.2,p+l-2,4.4,8),o.fillRect(c-l-6,p+b-2.2,8,4.4),o.fillRect(c+l-2,p+b-2.2,8,4.4)}};d(104,80,26,6),d(384,384,30,7);const f=336,h=96;o.strokeStyle="rgb(74, 74, 74)",o.lineWidth=1,o.strokeRect(f-10,h-10,84,84);for(let c=0;c<6;c++)for(let p=0;p<6;p++){const l=f+p*12.5,u=h+c*12.5;o.fillStyle=(p+c)%3===0?"rgb(212, 212, 212)":"rgb(168, 168, 168)",o.beginPath(),o.arc(l,u,2.4,0,Math.PI*2),o.fill()}for(let c=0;c<42;c++){const p=16+(n()*30|0)*16,l=16+(n()*30|0)*16,u=2.8+n()*1.3;o.fillStyle="rgb(192, 192, 192)",o.beginPath(),o.arc(p,l,u,0,Math.PI*2),o.fill(),o.fillStyle="rgb(12, 12, 12)",o.beginPath(),o.arc(p,l,u*.42,0,Math.PI*2),o.fill()}return Gd(s,{wrapS:xs,wrapT:xs,anisotropy:t,colorSpace:nn})}function Hd(e=512,t=256,s=4){const o=new Uint8Array(e*t*4),n=new Float32Array(e),i=new Float32Array(e),r=new Float32Array(e),a=new Float32Array(e),d=new Float32Array(e),f=new Float32Array(e),h=new Float32Array(e),c=new Float32Array(e),p=new Float32Array(e),l=new Float32Array(t),u=new Float32Array(e),m=new Float32Array(e),v=new Float32Array(e),y=new Float32Array(e),w=1/(e-1);for(let g=0;g<e;g++){const _=g*w,ee=_-.5,ue=ee*ee;p[g]=To(.02,.14,_)*(1-To(.86,.98,_)),u[g]=Math.sin(g*.14),m[g]=Math.cos(g*.14),v[g]=Math.cos(g*.08),y[g]=Math.sin(g*.08);const Ae=12*ue,J=16*Math.exp(-ue/.011),Ce=_-.435,q=_-.515,pe=_-.595,Pe=15*Math.exp(-(Ce*Ce)/.0011),qe=21*Math.exp(-(q*q)/.0015),z=11*Math.exp(-(pe*pe)/9e-4),W=Pe+qe+z,V=1.8*Math.sin(_*Math.PI*7+.4)+1.1*Math.sin(_*Math.PI*15+1.3),fe=68+Ae+J+V*.55;n[g]=fe,i[g]=fe+18*(1-.68*Math.exp(-ue/.009)),r[g]=i[g]+15*(1-.45*Math.exp(-ue/.012)),a[g]=r[g]+14-W*.12;const he=168+Ae*.75+V*.35;h[g]=he,f[g]=he-2.5-W,d[g]=f[g]-11.5,c[g]=W>1.5?Math.min(1,W/16):0}for(let g=0;g<t;g++)l[g]=To(14,52,g)*(1-To(t-54,t-10,g));const b=1/(4.8*4.8),M=11*(4.8*4.8),T=1/(6.2*6.2),x=11*(6.2*6.2),C=1/(4.5*4.5),A=11*(4.5*4.5),E=1/(3.8*3.8),k=11*(3.8*3.8),U=1/(2.6*2.6),D=11*(2.6*2.6),H=1/(3.6*3.6),K=11*(3.6*3.6),oe=1/4,Ee=44,se=1/24;let Z=2654435769;const we=()=>(Z^=Z<<13,Z^=Z>>>17,Z^=Z<<5,(Z>>>0&65535)/65535);for(let g=0;g<t;g++){const _=l[g],ee=Math.sin(g*.19),ue=Math.cos(g*.19),Ae=Math.cos(g*.11),J=Math.sin(g*.11),Ce=(t-1-g)*e;for(let q=0;q<e;q++){const pe=_*p[q],Pe=(Ce+q)*4;if(pe<=.002){o[Pe]=14,o[Pe+1]=15,o[Pe+2]=31,o[Pe+3]=0;continue}const qe=n[q],z=i[q],W=r[q],V=a[q],fe=d[q],he=f[q],$=h[q],S=(g-qe)*(g-qe),R=(g-z)*(g-z),me=(g-W)*(g-W),$e=(g-V)*(g-V),L=(g-fe)*(g-fe),Be=(g-he)*(g-he),re=(g-$)*(g-$),Oe=S<M?Math.exp(-S*b):0,Me=R<x?Math.exp(-R*T):0,We=me<A?Math.exp(-me*C):0,ne=$e<k?Math.exp(-$e*E):0,ye=L<D?Math.exp(-L*U):0,ke=Be<K?Math.exp(-Be*H):0,ge=re<Ee?Math.exp(-re*oe):0,ut=c[q],te=ut>0&&g>he&&g<$?To(he,he+3,g)*(1-To($-2.5,$,g))*ut:0,ht=g>qe-4&&g<he+4?To(qe-4,qe+6,g)*(1-To(fe-2,he+4,g)):0;let tt=0;if(g>$){const ie=Math.exp(-(g-$)*se),He=u[q]*ue+m[q]*ee,Ie=v[q]*Ae+y[q]*J,I=.5+.5*He*Ie;tt=ie*(.28+.25*I)}const rt=.8+.4*(we()*.65+we()*.35),Xe=Math.min(1,(Oe*.82+ye*.78+ke*1.05+ge*.42)*rt),je=Math.min(1,(Me*.52+We*.38+ne*.46+te*.55+ht*.16)*rt),Je=tt*rt,Q=Math.min(1,je*.9+Je*.7),_e=Math.min(1,Xe*.92),Y=14+Q*141+_e*81,Se=15+Q*120+_e*99,ve=31+Q*214+_e*-1,De=Math.min(1,Xe*.9+je*.56+Je*.34);o[Pe]=xo(Y),o[Pe+1]=xo(Se),o[Pe+2]=xo(ve),o[Pe+3]=xo(De*pe*255)}}return si(o,e,t,{wrapS:Vn,wrapT:Vn,anisotropy:s,colorSpace:ei})}function Wd(e=64){const t=new Uint8Array(e*e*4),s=(e-1)/2,o=1/(e*.48),n=o*o;for(let i=0;i<e;i++){const r=i-s,a=r*r,d=i*e;for(let f=0;f<e;f++){const h=f-s,c=(h*h+a)*n;let p=0;if(c<1){const u=Math.sqrt(c),m=Math.exp(-c*18),v=Math.pow(1-u,2.4)*.65,y=1-To(.84,1,u);p=Math.min(1,(m+v)*y)}const l=(d+f)*4;t[l]=255,t[l+1]=255,t[l+2]=255,t[l+3]=xo(p*255)}}return si(t,e,e,{wrapS:Vn,wrapT:Vn,anisotropy:1,colorSpace:ei})}function Xd(e=4){const t=Bd(e),s=512,o=Nd(s);return{brushedNormal:Ud(o,s,t),brushedRoughness:zd(o,s,t),circuitBump:$d(512,t),octSlice:Hd(512,256,t),particle:Wd(64)}}function Yd(e=4){return Number.isFinite(e)?Math.max(1,Math.min(4,Math.floor(e))):4}function Vd(e,t){e.initTexture(t.brushedNormal),e.initTexture(t.brushedRoughness),e.initTexture(t.circuitBump),e.initTexture(t.octSlice),e.initTexture(t.particle);for(const s of Object.values(t.panelTextures))e.initTexture(s)}function jd(e=4,t={}){const s=Yd(e),o=Xd(s),n={maxAnisotropy:s,isMobile:t.isMobile,resolutionScale:t.resolutionScale},i=Ld(n),r={...o,panelTextures:i,dispose(){o.brushedNormal.dispose(),o.brushedRoughness.dispose(),o.circuitBump.dispose(),o.octSlice.dispose(),o.particle.dispose();for(const a of Object.values(i))a.dispose()}};return t.renderer&&Vd(t.renderer,r),r}const kn=.76,xn=.91,An=45,qd=30,us=.022,Os=[.3,.46,.61,.75,.9,1.01];function Ra(e){return e<0?0:e>1?1:e}function Vo(e,t,s){const o=Ra((s-e)/(t-e));return o*o*(3-2*o)}function wt(e,t,s){return e+(t-e)*s}function Gr(e,t,s,o){o.x=wt(e.x,t.x,s),o.y=wt(e.y,t.y,s),o.z=wt(e.z,t.z,s),o.lookX=wt(e.lookX,t.lookX,s),o.lookY=wt(e.lookY,t.lookY,s),o.lookZ=wt(e.lookZ,t.lookZ,s)}function En(e,t,s,o,n){switch(e){case 0:{n.x=0,n.y=(o?.15:.12)+Math.sin(s*.45)*.025,n.z=o?6.4:6.85,n.lookX=0,n.lookY=o?.08:.04,n.lookZ=0;return}case 1:{const i=Vo(.3,.46,t);n.x=wt(-.6,.5,i),n.y=o?wt(.45,.72,i):wt(-.35,.25,i),n.z=o?wt(6.7,6.3,i):wt(6.2,5.85,i),n.lookX=o?0:-.1,n.lookY=o?-.16:.04,n.lookZ=0;return}case 2:{const i=Vo(.46,.61,t);n.x=0,n.y=.05,n.z=o?wt(8.4,8.1,i):wt(7.25,7.05,i),n.lookX=0,n.lookY=o?.05:0,n.lookZ=0;return}case 3:{const i=Vo(.61,.75,t);n.x=o?wt(.24,-.18,i):0,n.y=o?2.15:2.25,n.z=o?9.5:7.3,n.lookX=o?0:-.58,n.lookY=o?-.42:-.22,n.lookZ=0;return}case 4:{const i=Vo(.75,.9,t),r=Math.sin((1-i)*Math.PI*.5)*.45;n.x=r,n.y=wt(-.12,.22,i),n.z=o?wt(8.4,8.8,i):wt(7.1,7.6,i),n.lookX=0,n.lookY=o?-.3:-.26,n.lookZ=0;return}default:{const i=Vo(.9,1,t);n.x=0,n.y=o?1.55:wt(1.05,.62,i),n.z=o?7.5:wt(6,5.4,i),n.lookX=0,n.lookY=o?-.35:-.02,n.lookZ=0;return}}}function In(){return new Promise(e=>{if(typeof document<"u"&&document.hidden){window.setTimeout(e,0);return}window.requestAnimationFrame(()=>e())})}class Nr{constructor(t,s={}){be(this,"canvas");be(this,"callbacks");be(this,"scene",new qr);be(this,"camera",new al(42,1,.1,80));be(this,"raycaster",new ll);be(this,"pointerNdc",new B);be(this,"hitScratch",[]);be(this,"pointer",{x:0,y:0,smoothX:0,smoothY:0,active:!1});be(this,"renderer",null);be(this,"composer",null);be(this,"renderPass",null);be(this,"bloomPass",null);be(this,"outputPass",null);be(this,"studioRig",null);be(this,"textures",null);be(this,"assemblies",[]);be(this,"galleryAssembly",null);be(this,"interactiveMeshes",[]);be(this,"progress",0);be(this,"lastAtmosphereProgress",-1);be(this,"elapsedTime",0);be(this,"lastTimestamp",0);be(this,"rafId",0);be(this,"paused",!1);be(this,"disposed",!1);be(this,"initialized",!1);be(this,"renderNeeded",!0);be(this,"isMobile",!1);be(this,"viewportWidth",0);be(this,"viewportHeight",0);be(this,"currentDpr",0);be(this,"canvasRect",null);be(this,"bloomEnabled",!0);be(this,"qualityTier",0);be(this,"currentFps",60);be(this,"frameDeltaRing",new Float64Array(An));be(this,"frameRingIndex",0);be(this,"frameRingCount",0);be(this,"frameDeltaSum",0);be(this,"hoverRaycastPending",!1);be(this,"pointerHoveredIndex",-1);be(this,"pointerHoveredProjectId",null);be(this,"uiHoveredIndex",-1);be(this,"currentPose",{x:0,y:.12,z:6.85,lookX:0,lookY:.04,lookZ:0});be(this,"blendPoseScratch",{x:0,y:.12,z:6.85,lookX:0,lookY:.04,lookZ:0});be(this,"cameraLookCurrent",new dt(0,0,0));be(this,"handlePointerLeave",()=>{this.hoverRaycastPending=!1,this.clearPointerHover()});be(this,"handleCanvasClick",t=>{var o,n;if(this.disposed||!this.galleryAssembly||this.progress<kn||this.progress>xn)return;const s=this.pickGalleryPanelAtClient(t.clientX,t.clientY);s&&((n=(o=this.callbacks).onPanelSelect)==null||n.call(o,s.projectId))});this.canvas=t,this.callbacks=s,this.isMobile=typeof window<"u"&&window.innerWidth<768,this.camera.position.set(0,this.isMobile?.15:.16,this.isMobile?6.4:6),this.camera.lookAt(0,0,0)}static isWebGLAvailable(){try{const t=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(t.getContext("webgl2")||t.getContext("webgl")))}catch{return!1}}async init(){var w,b,M,T,x,C,A,E,k,U;if(this.initialized||this.disposed)return;const t=Math.max(1,this.canvas.clientWidth||window.innerWidth),s=Math.max(1,this.canvas.clientHeight||window.innerHeight);this.isMobile=window.innerWidth<768;const o=this.computeTargetDpr();Wr.enabled=!0;const n=new cl({canvas:this.canvas,antialias:!1,powerPreference:"high-performance",alpha:!1});if(n.outputColorSpace=ei,n.toneMapping=Xr,n.toneMappingExposure=1.12,n.setPixelRatio(o),n.setSize(t,s,!1),n.shadowMap.enabled=!0,n.shadowMap.type=dl,this.renderer=n,(b=(w=this.callbacks).onLoadProgress)==null||b.call(w,15,"Renderer"),await In(),this.disposed||(this.studioRig=wd(n,this.scene),(T=(M=this.callbacks).onLoadProgress)==null||T.call(M,40,"Studio PMREM"),await In(),this.disposed)||(this.textures=jd(),(C=(x=this.callbacks).onLoadProgress)==null||C.call(x,65,"Procedural PBR & Gallery Plates"),await In(),this.disposed))return;const i=Vc(this.textures),r=id(this.textures),a=Tc(this.textures),d=gd(this.textures),f=Lc(this.textures),h=Nc(this.textures);this.galleryAssembly=f,this.interactiveMeshes=f.getInteractiveMeshes(),this.assemblies=[i,r,a,d,f,h];for(let D=0;D<this.assemblies.length;D++)this.scene.add(this.assemblies[D].group);const c=new vc(n),p=new wc(this.scene,this.camera),l=Math.max(1,Math.floor(t*o*.5)),u=Math.max(1,Math.floor(s*o*.5)),m=new Es(new B(l,u),.24,.42,.88),v=m.setSize.bind(m);m.setSize=(D,H)=>{const K=Math.max(1,Math.floor(D*.5)),oe=Math.max(1,Math.floor(H*.5));m.resolution.set(K,oe),v(K,oe)};const y=new bc;if(c.addPass(p),c.addPass(m),c.addPass(y),this.composer=c,this.renderPass=p,this.bloomPass=m,this.outputPass=y,this.canvas.addEventListener("pointerleave",this.handlePointerLeave),this.canvas.addEventListener("click",this.handleCanvasClick),(E=(A=this.callbacks).onLoadProgress)==null||E.call(A,85,"3D Assemblies"),await In(),!this.disposed){this.resize(),this.prewarmTexturesAndShaders(n),this.updateCamera(this.progress,this.isMobile),this.studioRig.updateAtmosphere(this.scene,this.progress),this.lastAtmosphereProgress=this.progress;for(let D=0;D<this.assemblies.length;D++)this.assemblies[D].update(this.progress,0,this.pointer,this.isMobile);this.renderNeeded=!0,this.renderFrame(),this.initialized=!0,(U=(k=this.callbacks).onLoadProgress)==null||U.call(k,100,"Ready"),this.paused||this.startLoop()}}setProgress(t){const s=Ra(Number.isFinite(t)?t:0);s!==this.progress&&(this.progress=s,this.renderNeeded=!0),s<kn||s>xn?(this.hoverRaycastPending=!1,this.clearPointerHover()):this.pointer.active&&(this.hoverRaycastPending=!0)}setPointer(t,s,o){const n=Number.isFinite(t)?Math.max(-1,Math.min(1,t)):0,i=Number.isFinite(s)?Math.max(-1,Math.min(1,s)):0,r=n!==this.pointer.x||i!==this.pointer.y||o!==this.pointer.active;if(this.pointer.x=n,this.pointer.y=i,this.pointer.active=o,r&&(this.renderNeeded=!0),!o){this.hoverRaycastPending=!1,this.clearPointerHover();return}r&&this.progress>=kn&&this.progress<=xn&&(this.hoverRaycastPending=!0)}setHoveredPanelFromUI(t){if(this.uiHoveredIndex=t,this.renderNeeded=!0,!this.galleryAssembly)return;const s=t>=0?t:this.pointerHoveredIndex;this.galleryAssembly.setHoveredIndex(s)}resize(){if(this.disposed||!this.renderer)return;const t=Math.max(1,this.canvas.clientWidth||window.innerWidth),s=Math.max(1,this.canvas.clientHeight||window.innerHeight);this.isMobile=window.innerWidth<768;const o=this.computeTargetDpr();this.canvasRect=this.canvas.getBoundingClientRect(),!(t===this.viewportWidth&&s===this.viewportHeight&&o===this.currentDpr)&&(this.viewportWidth=t,this.viewportHeight=s,this.currentDpr=o,this.camera.aspect=t/s,this.camera.fov=this.isMobile?48:42,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(o),this.renderer.setSize(t,s,!1),this.composer&&(this.composer.setPixelRatio(o),this.composer.setSize(t,s)),this.renderNeeded=!0)}setPaused(t){if(this.paused=t,t){this.rafId!==0&&(window.cancelAnimationFrame(this.rafId),this.rafId=0);return}this.initialized&&!this.disposed&&this.rafId===0&&(this.lastTimestamp=performance.now(),this.renderNeeded=!0,this.startLoop())}getFPS(){return this.currentFps}dispose(){var t,s,o,n,i,r,a;if(!this.disposed){this.disposed=!0,this.rafId!==0&&(window.cancelAnimationFrame(this.rafId),this.rafId=0),this.canvas.removeEventListener("pointerleave",this.handlePointerLeave),this.canvas.removeEventListener("click",this.handleCanvasClick),this.canvas.style.cursor="";for(let d=0;d<this.assemblies.length;d++)this.scene.remove(this.assemblies[d].group),this.assemblies[d].dispose();this.assemblies=[],this.interactiveMeshes=[],this.galleryAssembly=null,(t=this.studioRig)==null||t.dispose(),this.studioRig=null,(s=this.textures)==null||s.dispose(),this.textures=null,(o=this.renderPass)==null||o.dispose(),(n=this.bloomPass)==null||n.dispose(),(i=this.outputPass)==null||i.dispose(),(r=this.composer)==null||r.dispose(),this.renderPass=null,this.bloomPass=null,this.outputPass=null,this.composer=null,(a=this.renderer)==null||a.dispose(),this.renderer=null}}computeTargetDpr(){if(this.qualityTier>=2)return 1;const t=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches,s=this.isMobile||t;return Math.min(window.devicePixelRatio||1,s?1.5:2)}prewarmTexturesAndShaders(t){var o;if(this.textures){t.initTexture(this.textures.brushedNormal),t.initTexture(this.textures.brushedRoughness),t.initTexture(this.textures.circuitBump),t.initTexture(this.textures.octSlice),t.initTexture(this.textures.particle);const n=Object.values(this.textures.panelTextures);for(let i=0;i<n.length;i++)t.initTexture(n[i])}const s=[];this.scene.traverse(n=>{s.push({node:n,visible:n.visible}),n.visible=!0});try{this.updateCamera(this.progress,this.isMobile),(o=this.studioRig)==null||o.updateAtmosphere(this.scene,this.progress),t.compile(this.scene,this.camera),this.composer?this.composer.render():t.render(this.scene,this.camera)}finally{for(let n=0;n<s.length;n++)s[n].node.visible=s[n].visible}}startLoop(){this.lastTimestamp=performance.now();const t=s=>{if(this.disposed||this.paused){this.rafId=0;return}if(typeof document<"u"&&document.hidden){this.lastTimestamp=s,this.rafId=window.requestAnimationFrame(t);return}const o=Math.max(1,s-this.lastTimestamp);this.lastTimestamp=s;const n=Math.min(o/1e3,.05);this.elapsedTime+=n,this.recordPerformanceSample(o),this.stepSimulation(n),this.renderFrame(),this.rafId=window.requestAnimationFrame(t)};this.rafId=window.requestAnimationFrame(t)}resetQualityWindow(){this.frameRingIndex=0,this.frameRingCount=0,this.frameDeltaSum=0}recordPerformanceSample(t){if(t>250)return;this.frameRingCount<An?(this.frameDeltaRing[this.frameRingIndex]=t,this.frameDeltaSum+=t,this.frameRingCount++):(this.frameDeltaSum-=this.frameDeltaRing[this.frameRingIndex],this.frameDeltaRing[this.frameRingIndex]=t,this.frameDeltaSum+=t),this.frameRingIndex=(this.frameRingIndex+1)%An;const s=this.frameDeltaSum/this.frameRingCount;if(this.currentFps=s>0?Math.min(144,Math.round(1e3/s)):60,this.frameRingCount>=An&&s>qd){if(this.qualityTier===0)this.qualityTier=1,this.bloomEnabled=!1,this.bloomPass&&(this.bloomPass.enabled=!1),this.resetQualityWindow();else if(this.qualityTier===1){this.qualityTier=2,this.currentDpr=1;const o=this.viewportWidth||Math.max(1,this.canvas.clientWidth||window.innerWidth),n=this.viewportHeight||Math.max(1,this.canvas.clientHeight||window.innerHeight);this.renderer&&(this.renderer.setPixelRatio(1),this.renderer.setSize(o,n,!1)),this.composer&&(this.composer.setPixelRatio(1),this.composer.setSize(o,n)),this.resetQualityWindow()}}}stepSimulation(t){var i,r;const s=1-Math.exp(-t*8.5),o=this.pointer.active?this.pointer.x:0,n=this.pointer.active?this.pointer.y:0;this.pointer.smoothX=wt(this.pointer.smoothX,o,s),this.pointer.smoothY=wt(this.pointer.smoothY,n,s),(i=this.studioRig)==null||i.updatePointer(this.pointer.smoothX,this.pointer.smoothY),this.progress!==this.lastAtmosphereProgress&&(this.lastAtmosphereProgress=this.progress,(r=this.studioRig)==null||r.updateAtmosphere(this.scene,this.progress)),this.updateCamera(this.progress,this.isMobile);for(let a=0;a<this.assemblies.length;a++)this.assemblies[a].update(this.progress,this.elapsedTime,this.pointer,this.isMobile);this.hoverRaycastPending&&(this.hoverRaycastPending=!1,this.updateHoverFromPointerNdc()),this.renderNeeded=!0}renderFrame(){!this.renderNeeded||!this.renderer||this.disposed||this.paused||this.initialized&&typeof document<"u"&&document.hidden||(this.bloomEnabled&&this.composer?this.composer.render():this.renderer.render(this.scene,this.camera),this.renderNeeded=!1)}evaluateScenePose(t,s){for(let o=0;o<Os.length;o++){const n=Os[o];if(t<=n){if(En(o,t,this.elapsedTime,s,this.currentPose),o<Os.length-1&&t>n-us){const i=Vo(n-us,n+us,t);En(o+1,t,this.elapsedTime,s,this.blendPoseScratch),Gr(this.currentPose,this.blendPoseScratch,i,this.currentPose)}else if(o>0){const i=Os[o-1];if(t<i+us){const r=Vo(i-us,i+us,t);En(o-1,t,this.elapsedTime,s,this.blendPoseScratch),Gr(this.blendPoseScratch,this.currentPose,r,this.currentPose)}}return}}En(Os.length-1,t,this.elapsedTime,s,this.currentPose)}updateCamera(t,s){this.evaluateScenePose(t,s);const o=this.pointer.smoothX*.16,n=this.pointer.smoothY*.1;this.camera.position.set(this.currentPose.x+o,this.currentPose.y+n,this.currentPose.z),this.cameraLookCurrent.set(this.currentPose.lookX,this.currentPose.lookY,this.currentPose.lookZ),this.camera.lookAt(this.cameraLookCurrent)}pickGalleryPanelFromNdc(t,s){if(!this.galleryAssembly||this.interactiveMeshes.length===0||(this.pointerNdc.set(t,s),this.raycaster.setFromCamera(this.pointerNdc,this.camera),this.hitScratch.length=0,this.raycaster.intersectObjects(this.interactiveMeshes,!1,this.hitScratch),this.hitScratch.length===0))return null;const o=this.hitScratch[0].object.userData;return typeof o.projectId!="string"||typeof o.panelIndex!="number"?null:{projectId:o.projectId,panelIndex:o.panelIndex}}pickGalleryPanelAtClient(t,s){const o=this.canvasRect??(this.canvasRect=this.canvas.getBoundingClientRect());if(o.width<=0||o.height<=0)return null;const n=(t-o.left)/o.width*2-1,i=-((s-o.top)/o.height)*2+1;return this.pickGalleryPanelFromNdc(n,i)}updateHoverFromPointerNdc(){var s,o;if(this.disposed||!this.galleryAssembly||!this.pointer.active)return;if(this.progress<kn||this.progress>xn){this.clearPointerHover();return}const t=this.pickGalleryPanelFromNdc(this.pointer.x,this.pointer.y);if(t){this.canvas.style.cursor!=="pointer"&&(this.canvas.style.cursor="pointer"),(t.panelIndex!==this.pointerHoveredIndex||t.projectId!==this.pointerHoveredProjectId)&&(this.pointerHoveredIndex=t.panelIndex,this.pointerHoveredProjectId=t.projectId,this.galleryAssembly.setHoveredIndex(t.panelIndex),(o=(s=this.callbacks).onPanelHover)==null||o.call(s,t.projectId,t.panelIndex));return}this.clearPointerHover()}clearPointerHover(){var t,s,o;this.canvas.style.cursor!==""&&(this.canvas.style.cursor=""),(this.pointerHoveredIndex!==-1||this.pointerHoveredProjectId!==null)&&(this.pointerHoveredIndex=-1,this.pointerHoveredProjectId=null,(t=this.galleryAssembly)==null||t.setHoveredIndex(this.uiHoveredIndex),(o=(s=this.callbacks).onPanelHover)==null||o.call(s,null,-1))}}Hr.registerPlugin(Le);const Qd=2*Math.PI*52;let gi=null,Ur=-1,zr="";function Da(){return gi||(gi={loader:document.getElementById("loader"),percent:document.getElementById("loader-percent"),label:document.getElementById("loader-label"),arc:document.getElementById("loader-arc")}),gi}function _n(e,t){const s=Math.max(0,Math.min(100,Math.round(e))),o=Da();if(s!==Ur&&(Ur=s,o.percent&&(o.percent.textContent=String(s).padStart(3,"0")),o.arc)){const n=Qd*(1-s/100);o.arc.setAttribute("stroke-dashoffset",n.toFixed(2))}t!==zr&&(zr=t,o.label&&(o.label.textContent=t))}function $r(){const{loader:e}=Da();e&&e.classList.add("is-loaded")}function Zd(e){for(let t=0;t<Lt.length;t++){const s=Lt[t];if(e>=s.start&&(e<s.end||t===Lt.length-1))return t}return 0}async function Jd(){var g;const e=document.documentElement,t=document.getElementById("film-stage"),s=document.getElementById("film-hud"),o=document.getElementById("film-fallback"),n=document.getElementById("webgl-canvas"),i=document.getElementById("cv"),r=document.getElementById("project-modal-root"),a=document.getElementById("site-chrome");if(!t||!s||!o||!i||!r){$r();return}const d=window.matchMedia("(prefers-reduced-motion: reduce)"),f=d.matches,h=Nr.isWebGLAvailable(),c=!f&&h&&n!==null;f&&e.classList.add("reduced-motion"),h||e.classList.add("no-webgl");let p=0,l=-1,u=null,m=!1,v=null;const y=$l(r);Zl(s,o,_=>y.open(_),_=>{l=_,v==null||v.setHoveredPanelFromUI(_),Hs(p,l)}),uc(i),Rl(i,_=>y.open(_));const w=document.getElementById("skip-to-cv"),b=document.getElementById("back-to-film"),M=document.getElementById("print-cv-top"),T=document.getElementById("replay-film-btn"),x=()=>{const _=d.matches?"auto":"smooth",ee=Math.max(0,i.getBoundingClientRect().top+window.scrollY);window.scrollTo({top:ee,behavior:_})},C=()=>{const _=d.matches?"auto":"smooth";window.scrollTo({top:0,behavior:_})},A=async()=>{await Promise.all(Array.from(document.images).map(_=>(_.loading="eager",_.complete?typeof _.decode=="function"?_.decode().catch(()=>{}):Promise.resolve():new Promise(ee=>{_.addEventListener("load",()=>{typeof _.decode=="function"?_.decode().catch(()=>{}).finally(ee):ee()},{once:!0}),_.addEventListener("error",()=>ee(),{once:!0})}))))};w==null||w.addEventListener("click",x),b==null||b.addEventListener("click",C),T==null||T.addEventListener("click",C),M==null||M.addEventListener("click",async()=>{await A(),window.print()}),i.addEventListener("click",_=>{const ee=_.target;ee instanceof Element&&ee.closest(".print-cv-btn")&&A()},{capture:!0}),window.addEventListener("beforeprint",()=>{A()});let E=!1,k=-1/0;const U=()=>{const _=performance.now();E||_-k<250||(E=!0,requestAnimationFrame(()=>{E=!1,k=performance.now(),Le.refresh()}))};window.addEventListener("afterprint",U),window.matchMedia("print").addEventListener("change",_=>{_.matches||U()}),_n(12,"Loading typography…");const D=((g=document.fonts)==null?void 0:g.ready)??Promise.resolve();if(c&&n){v=new Nr(n,{onLoadProgress:(_,ee)=>{_n(Math.max(15,_),ee)},onPanelSelect:_=>{y.open(_)},onPanelHover:(_,ee)=>{u=_,l=ee,Hs(p,l)}});try{await Promise.all([v.init(),D])}catch{v.dispose(),v=null,e.classList.add("no-webgl")}}else await D,_n(100,"Ready");if(window.__PORTFOLIO_STATE__=()=>({progress:p,activeScene:Zd(p),fps:v?v.getFPS():60,webglActive:v!==null,reducedMotion:f,paused:m,hoveredPanel:u}),Hs(0,-1),v){v.setProgress(0);let _=0,ee=0,ue=0;const Ae=()=>{if(_=0,!v||m)return;const q=ee/Math.max(1,window.innerWidth)*2-1,pe=-(ue/Math.max(1,window.innerHeight)*2-1);v.setPointer(q,pe,!0)},J=q=>{q.pointerType==="touch"||!v||m||(ee=q.clientX,ue=q.clientY,_===0&&(_=requestAnimationFrame(Ae)))},Ce=()=>{_!==0&&(cancelAnimationFrame(_),_=0),v==null||v.setPointer(0,0,!1)};window.addEventListener("pointermove",J,{passive:!0}),e.addEventListener("pointerleave",Ce,{passive:!0}),window.addEventListener("blur",Ce)}const H={p:0};if(Hr.to(H,{p:1,ease:"none",scrollTrigger:{trigger:t,start:"top top",end:"bottom bottom",scrub:f?!0:.65,invalidateOnRefresh:!0},onUpdate:()=>{p=H.p,v==null||v.setProgress(p),Hs(p,l)}}),v){let _=!1;const ee=()=>{const J=_||document.hidden||y.isOpen();J!==m&&(m=J,v==null||v.setPaused(J))};new IntersectionObserver(J=>{for(const Ce of J)_=!Ce.isIntersecting;ee()},{threshold:0}).observe(t),document.addEventListener("visibilitychange",ee),new MutationObserver(ee).observe(r,{attributes:!0,attributeFilter:["data-modal-open"]}),ee()}const K=window.matchMedia("(pointer: coarse)");let oe=window.innerWidth,Ee=window.innerHeight,se;window.addEventListener("resize",()=>{se!==void 0&&window.clearTimeout(se),se=window.setTimeout(()=>{se=void 0;const _=window.innerWidth,ee=window.innerHeight,ue=K.matches;Math.abs(_-oe)<2&&Math.abs(ee-Ee)<110&&ue||(oe=_,Ee=ee,v==null||v.resize(),Le.refresh())},150)});let Z=null;new IntersectionObserver(_=>{for(const ee of _){const ue=ee.isIntersecting;ue!==Z&&(Z=ue,a==null||a.classList.toggle("is-cv-mode",ue))}},{rootMargin:"-2% 0px -75% 0px",threshold:0}).observe(i),requestAnimationFrame(()=>{_n(100,"Ready"),$r(),Le.refresh()})}Jd();
