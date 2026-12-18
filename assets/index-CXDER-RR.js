var pl=Object.defineProperty;var hl=(e,t,s)=>t in e?pl(e,t,{enumerable:!0,configurable:!0,writable:!0,value:s}):e[t]=s;var Te=(e,t,s)=>hl(e,typeof t!="symbol"?t+"":t,s);import{g as ba}from"./vendor-gsap-DdEiTQuA.js";import{M as pe,O as fl,B as zo,F as jn,S as xt,U as qn,V as G,W as On,H as Bn,N as ml,C as gl,R as vl,a as wa,b as yl,L as bl,c as wl,d as Sl,A as Sa,e as Ml,f as Tl,g as Pl,h as N,i as ot,j as So,k as Qn,G as mt,l as nn,m as _e,T as Ao,n as Zn,o as io,I as Qt,p as es,q as fo,r as Cl,s as xl,t as At,P as Fo,D as no,u as Po,E as It,v as Ma,w as ki,x as ni,y as Nn,z as dn,J as Al,K as pi,Q as rr,X as ar,Y as Ta,Z as Pa,_ as kl,$ as El,a0 as Ca,a1 as lr,a2 as cr,a3 as Il,a4 as xa,a5 as Rl,a6 as _l,a7 as Aa,a8 as ii,a9 as zi,aa as $i,ab as Dl,ac as Fl,ad as Ll,ae as cn,af as xs,ag as Jn,ah as Ol,ai as Bl,aj as Nl,ak as Gl}from"./vendor-three-CrAYHFxJ.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))o(n);new MutationObserver(n=>{for(const i of n)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function s(n){const i={};return n.integrity&&(i.integrity=n.integrity),n.referrerPolicy&&(i.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?i.credentials="include":n.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function o(n){if(n.ep)return;n.ep=!0;const i=s(n);fetch(n.href,i)}})();function Ul(e,t){for(var s=0;s<t.length;s++){var o=t[s];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(e,o.key,o)}}function zl(e,t,s){return t&&Ul(e.prototype,t),e}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Ft,Gn,qt,Lo,Oo,bs,ka,Wo,ws,Ea,Eo,ho,Ia,Ra=function(){return Ft||typeof window<"u"&&(Ft=window.gsap)&&Ft.registerPlugin&&Ft},_a=1,ys=[],Ue=[],To=[],js=Date.now,Ei=function(t,s){return s},$l=function(){var t=ws.core,s=t.bridge||{},o=t._scrollers,n=t._proxies;o.push.apply(o,Ue),n.push.apply(n,To),Ue=o,To=n,Ei=function(r,a){return s[r](a)}},Bo=function(t,s){return~To.indexOf(t)&&To[To.indexOf(t)+1][s]},qs=function(t){return!!~Ea.indexOf(t)},zt=function(t,s,o,n,i){return t.addEventListener(s,o,{passive:n!==!1,capture:!!i})},Ut=function(t,s,o,n){return t.removeEventListener(s,o,!!n)},un="scrollLeft",pn="scrollTop",Ii=function(){return Eo&&Eo.isPressed||Ue.cache++},Kn=function(t,s){var o=function n(i){if(i||i===0){_a&&qt.history.scrollRestoration!=="manual"&&(qt.history.scrollRestoration="manual");var r=Eo&&Eo.isPressed;i=n.v=Math.round(i)||(Eo&&Eo.iOS?1:0),t(i),n.cacheID=Ue.cache,r&&Ei("ss",i)}else(s||Ue.cache!==n.cacheID||Ei("ref"))&&(n.cacheID=Ue.cache,n.v=t());return n.v+n.offset};return o.offset=0,t&&o},Yt={s:un,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Kn(function(e){return arguments.length?qt.scrollTo(e,Ct.sc()):qt.pageXOffset||Lo[un]||Oo[un]||bs[un]||0})},Ct={s:pn,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Yt,sc:Kn(function(e){return arguments.length?qt.scrollTo(Yt.sc(),e):qt.pageYOffset||Lo[pn]||Oo[pn]||bs[pn]||0})},jt=function(t,s){return(s&&s._ctx&&s._ctx.selector||Ft.utils.toArray)(t)[0]||(typeof t=="string"&&Ft.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},Hl=function(t,s){for(var o=s.length;o--;)if(s[o]===t||s[o].contains(t))return!0;return!1},Uo=function(t,s){var o=s.s,n=s.sc;qs(t)&&(t=Lo.scrollingElement||Oo);var i=Ue.indexOf(t),r=n===Ct.sc?1:2;!~i&&(i=Ue.push(t)-1),Ue[i+r]||zt(t,"scroll",Ii);var a=Ue[i+r],d=a||(Ue[i+r]=Kn(Bo(t,o),!0)||(qs(t)?n:Kn(function(h){return arguments.length?t[o]=h:t[o]})));return d.target=t,a||(d.smooth=Ft.getProperty(t,"scrollBehavior")==="smooth"),d},Ri=function(t,s,o){var n=t,i=t,r=js(),a=r,d=s||50,h=Math.max(500,d*3),u=function(f,m){var b=js();m||b-r>d?(i=n,n=f,a=r,r=b):o?n+=f:n=i+(f-i)/(b-a)*(r-a)},c=function(){i=n=o?0:n,a=r=0},p=function(f){var m=a,b=i,v=js();return(f||f===0)&&f!==n&&u(f),r===a||v-a>h?0:(n+(o?b:-b))/((o?v:r)-m)*1e3};return{update:u,reset:c,getVelocity:p}},Rs=function(t,s){return s&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},dr=function(t){var s=Math.max.apply(Math,t),o=Math.min.apply(Math,t);return Math.abs(s)>=Math.abs(o)?s:o},Da=function(){ws=Ft.core.globals().ScrollTrigger,ws&&ws.core&&$l()},Fa=function(t){return Ft=t||Ra(),!Gn&&Ft&&typeof document<"u"&&document.body&&(qt=window,Lo=document,Oo=Lo.documentElement,bs=Lo.body,Ea=[qt,Lo,Oo,bs],Ft.utils.clamp,Ia=Ft.core.context||function(){},Wo="onpointerenter"in bs?"pointer":"mouse",ka=St.isTouch=qt.matchMedia&&qt.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in qt||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,ho=St.eventTypes=("ontouchstart"in Oo?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Oo?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return _a=0},500),Gn=1),ws||Da(),Gn};Yt.op=Ct;Ue.cache=0;var St=(function(){function e(s){this.init(s)}var t=e.prototype;return t.init=function(o){Gn||Fa(Ft)||console.warn("Please gsap.registerPlugin(Observer)"),ws||Da();var n=o.tolerance,i=o.dragMinimum,r=o.type,a=o.target,d=o.lineHeight,h=o.debounce,u=o.preventDefault,c=o.onStop,p=o.onStopDelay,l=o.ignore,f=o.wheelSpeed,m=o.event,b=o.onDragStart,v=o.onDragEnd,S=o.onDrag,g=o.onPress,w=o.onRelease,P=o.onRight,C=o.onLeft,M=o.onUp,x=o.onDown,E=o.onChangeX,A=o.onChangeY,D=o.onChange,_=o.onToggleX,B=o.onToggleY,Q=o.onHover,re=o.onHoverEnd,ue=o.onMove,ne=o.ignoreCheck,te=o.isNormalizer,ie=o.onGestureStart,y=o.onGestureEnd,me=o.onWheel,Le=o.onEnable,F=o.onDisable,Z=o.onClick,J=o.scrollSpeed,we=o.capture,j=o.allowClicks,Se=o.lockAxis,ve=o.onLockAxis;this.target=a=jt(a)||Oo,this.vars=o,l&&(l=Ft.utils.toArray(l)),n=n||1e-9,i=i||0,f=f||1,J=J||1,r=r||"wheel,touch,pointer",h=h!==!1,d||(d=parseFloat(qt.getComputedStyle(bs).lineHeight)||22);var ze,W,$,q,he,ye,X,T=this,O=0,ge=0,$e=o.passive||!u&&o.passive!==!1,L=Uo(a,Yt),De=Uo(a,Ct),Ye=L(),Xe=De(),fe=~r.indexOf("touch")&&!~r.indexOf("pointer")&&ho[0]==="pointerdown",Je=qs(a),V=a.ownerDocument||Lo,xe=[0,0,0],Pe=[0,0,0],Ce=0,Fe=function(){return Ce=js()},le=function(H,K){return(T.event=H)&&l&&Hl(H.target,l)||K&&fe&&H.pointerType!=="touch"||ne&&ne(H,K)},it=function(){T._vx.reset(),T._vy.reset(),W.pause(),c&&c(T)},Re=function(){var H=T.deltaX=dr(xe),K=T.deltaY=dr(Pe),R=Math.abs(H)>=n,ee=Math.abs(K)>=n;D&&(R||ee)&&D(T,H,K,xe,Pe),R&&(P&&T.deltaX>0&&P(T),C&&T.deltaX<0&&C(T),E&&E(T),_&&T.deltaX<0!=O<0&&_(T),O=T.deltaX,xe[0]=xe[1]=xe[2]=0),ee&&(x&&T.deltaY>0&&x(T),M&&T.deltaY<0&&M(T),A&&A(T),B&&T.deltaY<0!=ge<0&&B(T),ge=T.deltaY,Pe[0]=Pe[1]=Pe[2]=0),(q||$)&&(ue&&ue(T),$&&(b&&$===1&&b(T),S&&S(T),$=0),q=!1),ye&&!(ye=!1)&&ve&&ve(T),he&&(me(T),he=!1),ze=0},Ke=function(H,K,R){xe[R]+=H,Pe[R]+=K,T._vx.update(H),T._vy.update(K),h?ze||(ze=requestAnimationFrame(Re)):Re()},et=function(H,K){Se&&!X&&(T.axis=X=Math.abs(H)>Math.abs(K)?"x":"y",ye=!0),X!=="y"&&(xe[2]+=H,T._vx.update(H,!0)),X!=="x"&&(Pe[2]+=K,T._vy.update(K,!0)),h?ze||(ze=requestAnimationFrame(Re)):Re()},at=function(H){if(!le(H,1)){H=Rs(H,u);var K=H.clientX,R=H.clientY,ee=K-T.x,z=R-T.y,ae=T.isDragging;T.x=K,T.y=R,(ae||(ee||z)&&(Math.abs(T.startX-K)>=i||Math.abs(T.startY-R)>=i))&&($||($=ae?2:1),ae||(T.isDragging=!0),et(ee,z))}},ut=T.onPress=function(I){le(I,1)||I&&I.button||(T.axis=X=null,W.pause(),T.isPressed=!0,I=Rs(I),O=ge=0,T.startX=T.x=I.clientX,T.startY=T.y=I.clientY,T._vx.reset(),T._vy.reset(),zt(te?a:V,ho[1],at,$e,!0),T.deltaX=T.deltaY=0,g&&g(T))},se=T.onRelease=function(I){if(!le(I,1)){Ut(te?a:V,ho[1],at,!0);var H=!isNaN(T.y-T.startY),K=T.isDragging,R=K&&(Math.abs(T.x-T.startX)>3||Math.abs(T.y-T.startY)>3),ee=Rs(I);!R&&H&&(T._vx.reset(),T._vy.reset(),u&&j&&Ft.delayedCall(.08,function(){if(js()-Ce>300&&!I.defaultPrevented){if(I.target.click)I.target.click();else if(V.createEvent){var z=V.createEvent("MouseEvents");z.initMouseEvent("click",!0,!0,qt,1,ee.screenX,ee.screenY,ee.clientX,ee.clientY,!1,!1,!1,!1,0,null),I.target.dispatchEvent(z)}}})),T.isDragging=T.isGesturing=T.isPressed=!1,c&&K&&!te&&W.restart(!0),$&&Re(),v&&K&&v(T),w&&w(T,R)}},lt=function(H){return H.touches&&H.touches.length>1&&(T.isGesturing=!0)&&ie(H,T.isDragging)},Y=function(){return(T.isGesturing=!1)||y(T)},de=function(H){if(!le(H)){var K=L(),R=De();Ke((K-Ye)*J,(R-Xe)*J,1),Ye=K,Xe=R,c&&W.restart(!0)}},Me=function(H){if(!le(H)){H=Rs(H,u),me&&(he=!0);var K=(H.deltaMode===1?d:H.deltaMode===2?qt.innerHeight:1)*f;Ke(H.deltaX*K,H.deltaY*K,0),c&&!te&&W.restart(!0)}},We=function(H){if(!le(H)){var K=H.clientX,R=H.clientY,ee=K-T.x,z=R-T.y;T.x=K,T.y=R,q=!0,c&&W.restart(!0),(ee||z)&&et(ee,z)}},ce=function(H){T.event=H,Q(T)},be=function(H){T.event=H,re(T)},Qe=function(H){return le(H)||Rs(H,u)&&Z(T)};W=T._dc=Ft.delayedCall(p||.25,it).pause(),T.deltaX=T.deltaY=0,T._vx=Ri(0,50,!0),T._vy=Ri(0,50,!0),T.scrollX=L,T.scrollY=De,T.isDragging=T.isGesturing=T.isPressed=!1,Ia(this),T.enable=function(I){return T.isEnabled||(zt(Je?V:a,"scroll",Ii),r.indexOf("scroll")>=0&&zt(Je?V:a,"scroll",de,$e,we),r.indexOf("wheel")>=0&&zt(a,"wheel",Me,$e,we),(r.indexOf("touch")>=0&&ka||r.indexOf("pointer")>=0)&&(zt(a,ho[0],ut,$e,we),zt(V,ho[2],se),zt(V,ho[3],se),j&&zt(a,"click",Fe,!0,!0),Z&&zt(a,"click",Qe),ie&&zt(V,"gesturestart",lt),y&&zt(V,"gestureend",Y),Q&&zt(a,Wo+"enter",ce),re&&zt(a,Wo+"leave",be),ue&&zt(a,Wo+"move",We)),T.isEnabled=!0,T.isDragging=T.isGesturing=T.isPressed=q=$=!1,T._vx.reset(),T._vy.reset(),Ye=L(),Xe=De(),I&&I.type&&ut(I),Le&&Le(T)),T},T.disable=function(){T.isEnabled&&(ys.filter(function(I){return I!==T&&qs(I.target)}).length||Ut(Je?V:a,"scroll",Ii),T.isPressed&&(T._vx.reset(),T._vy.reset(),Ut(te?a:V,ho[1],at,!0)),Ut(Je?V:a,"scroll",de,we),Ut(a,"wheel",Me,we),Ut(a,ho[0],ut,we),Ut(V,ho[2],se),Ut(V,ho[3],se),Ut(a,"click",Fe,!0),Ut(a,"click",Qe),Ut(V,"gesturestart",lt),Ut(V,"gestureend",Y),Ut(a,Wo+"enter",ce),Ut(a,Wo+"leave",be),Ut(a,Wo+"move",We),T.isEnabled=T.isPressed=T.isDragging=!1,F&&F(T))},T.kill=T.revert=function(){T.disable();var I=ys.indexOf(T);I>=0&&ys.splice(I,1),Eo===T&&(Eo=0)},ys.push(T),te&&qs(a)&&(Eo=T),T.enable(m)},zl(e,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),e})();St.version="3.15.1";St.create=function(e){return new St(e)};St.register=Fa;St.getAll=function(){return ys.slice()};St.getById=function(e){return ys.filter(function(t){return t.vars.id===e})[0]};Ra()&&Ft.registerPlugin(St);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var oe,ps,Ge,rt,so,nt,Hi,ei,rn,Qs,$s,hn,Lt,ri,_i,Ht,ur,pr,hs,La,hi,Oa,$t,Di,Ba,Na,_o,Fi,Xi,Ss,Yi,No,Li,fi,fn=1,Bt=Date.now,mi=Bt(),uo=0,Hs=0,hr=function(t,s,o){var n=oo(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return o["_"+s+"Clamp"]=n,n?t.substr(6,t.length-7):t},fr=function(t,s){return s&&(!oo(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},Xl=function e(){return Hs&&requestAnimationFrame(e)},mr=function(){return ri=1},gr=function(){return ri=0},bo=function(t){return t},Xs=function(t){return Math.round(t*1e5)/1e5||0},Ga=function(){return typeof window<"u"},Ua=function(){return oe||Ga()&&(oe=window.gsap)&&oe.registerPlugin&&oe},ts=function(t){return!!~Hi.indexOf(t)},za=function(t){return(t==="Height"?Yi:Ge["inner"+t])||so["client"+t]||nt["client"+t]},$a=function(t){return Bo(t,"getBoundingClientRect")||(ts(t)?function(){return Xn.width=Ge.innerWidth,Xn.height=Yi,Xn}:function(){return ko(t)})},Yl=function(t,s,o){var n=o.d,i=o.d2,r=o.a;return(r=Bo(t,"getBoundingClientRect"))?function(){return r()[n]}:function(){return(s?za(i):t["client"+i])||0}},Wl=function(t,s){return!s||~To.indexOf(t)?$a(t):function(){return Xn}},Mo=function(t,s){var o=s.s,n=s.d2,i=s.d,r=s.a;return Math.max(0,(o="scroll"+n)&&(r=Bo(t,o))?r()-$a(t)()[i]:ts(t)?(so[o]||nt[o])-za(n):t[o]-t["offset"+n])},mn=function(t,s){for(var o=0;o<hs.length;o+=3)(!s||~s.indexOf(hs[o+1]))&&t(hs[o],hs[o+1],hs[o+2])},oo=function(t){return typeof t=="string"},Nt=function(t){return typeof t=="function"},Ys=function(t){return typeof t=="number"},Vo=function(t){return typeof t=="object"},_s=function(t,s,o){return t&&t.progress(s?0:1)&&o&&t.pause()},ns=function(t,s,o){if(t.enabled){var n=t._ctx?t._ctx.add(function(){return s(t,o)}):s(t,o);n&&n.totalTime&&(t.callbackAnimation=n)}},is=Math.abs,Ha="left",Xa="top",Wi="right",Vi="bottom",Qo="width",Zo="height",Zs="Right",Js="Left",Ks="Top",en="Bottom",Mt="padding",lo="margin",As="Width",ji="Height",Pt="px",co=function(t){return Ge.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},Vl=function(t){var s=co(t).position;t.style.position=s==="absolute"||s==="fixed"?s:"relative"},vr=function(t,s){for(var o in s)o in t||(t[o]=s[o]);return t},ko=function(t,s){var o=s&&co(t)[_i]!=="matrix(1, 0, 0, 1, 0, 0)"&&oe.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),n=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return o&&o.progress(0).kill(),n},ti=function(t,s){var o=s.d2;return t["offset"+o]||t["client"+o]||0},Ya=function(t){var s=[],o=t.labels,n=t.duration(),i;for(i in o)s.push(o[i]/n);return s},jl=function(t){return function(s){return oe.utils.snap(Ya(t),s)}},qi=function(t){var s=oe.utils.snap(t),o=Array.isArray(t)&&t.slice(0).sort(function(n,i){return n-i});return o?function(n,i,r){r===void 0&&(r=.001);var a;if(!i)return s(n);if(i>0){for(n-=r,a=0;a<o.length;a++)if(o[a]>=n)return o[a];return o[a-1]}else for(a=o.length,n+=r;a--;)if(o[a]<=n)return o[a];return o[0]}:function(n,i,r){r===void 0&&(r=.001);var a=s(n);return!i||Math.abs(a-n)<r||a-n<0==i<0?a:s(i<0?n-t:n+t)}},ql=function(t){return function(s,o){return qi(Ya(t))(s,o.direction)}},gn=function(t,s,o,n){return o.split(",").forEach(function(i){return t(s,i,n)})},Et=function(t,s,o,n,i){return t.addEventListener(s,o,{passive:!n,capture:!!i})},kt=function(t,s,o,n){return t.removeEventListener(s,o,!!n)},vn=function(t,s,o){o=o&&o.wheelHandler,o&&(t(s,"wheel",o),t(s,"touchmove",o))},yr={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},yn={toggleActions:"play",anticipatePin:0},oi={top:0,left:0,center:.5,bottom:1,right:1},Un=function(t,s){if(oo(t)){var o=t.indexOf("="),n=~o?+(t.charAt(o-1)+1)*parseFloat(t.substr(o+1)):0;~o&&(t.indexOf("%")>o&&(n*=s/100),t=t.substr(0,o-1)),t=n+(t in oi?oi[t]*s:~t.indexOf("%")?parseFloat(t)*s/100:parseFloat(t)||0)}return t},bn=function(t,s,o,n,i,r,a,d){var h=i.startColor,u=i.endColor,c=i.fontSize,p=i.indent,l=i.fontWeight,f=rt.createElement("div"),m=ts(o)||Bo(o,"pinType")==="fixed",b=t.indexOf("scroller")!==-1,v=m?nt:o.tagName==="IFRAME"?o.contentDocument.body:o,S=t.indexOf("start")!==-1,g=S?h:u,w="border-color:"+g+";font-size:"+c+";color:"+g+";font-weight:"+l+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return w+="position:"+((b||d)&&m?"fixed;":"absolute;"),(b||d||!m)&&(w+=(n===Ct?Wi:Vi)+":"+(r+parseFloat(p))+"px;"),a&&(w+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),f._isStart=S,f.setAttribute("class","gsap-marker-"+t+(s?" marker-"+s:"")),f.style.cssText=w,f.innerText=s||s===0?t+"-"+s:t,v.children[0]?v.insertBefore(f,v.children[0]):v.appendChild(f),f._offset=f["offset"+n.op.d2],zn(f,0,n,S),f},zn=function(t,s,o,n){var i={display:"block"},r=o[n?"os2":"p2"],a=o[n?"p2":"os2"];t._isFlipped=n,i[o.a+"Percent"]=n?-100:0,i[o.a]=n?"1px":0,i["border"+r+As]=1,i["border"+a+As]=0,i[o.p]=s+"px",oe.set(t,i)},Ne=[],Oi={},an,br=function(){return Bt()-uo>34&&(an||(an=requestAnimationFrame(Ro)))},rs=function(){(!$t||!$t.isPressed||$t.startX>nt.clientWidth)&&(Ue.cache++,$t?an||(an=requestAnimationFrame(Ro)):Ro(),uo||ss("scrollStart"),uo=Bt())},gi=function(){Na=Ge.innerWidth,Ba=Ge.innerHeight},Ws=function(t){Ue.cache++,(t===!0||!Lt&&!Oa&&!rt.fullscreenElement&&!rt.webkitFullscreenElement&&(!Di||Na!==Ge.innerWidth||Math.abs(Ge.innerHeight-Ba)>Ge.innerHeight*.25))&&ei.restart(!0)},os={},Ql=[],Wa=function e(){return kt(Be,"scrollEnd",e)||qo(!0)},ss=function(t){return os[t]&&os[t].map(function(s){return s()})||Ql},to=[],Va=function(t){for(var s=0;s<to.length;s+=5)(!t||to[s+4]&&to[s+4].query===t)&&(to[s].style.cssText=to[s+1],to[s].getBBox&&to[s].setAttribute("transform",to[s+2]||""),to[s+3].uncache=1)},ja=function(){Ue.cache++,Ue.forEach(function(t){return Nt(t)&&(t.rec=t())})},Qi=function(t,s){var o;for(Ht=0;Ht<Ne.length;Ht++)o=Ne[Ht],o&&(!s||o._ctx===s)&&(t?o.kill(1):o.revert(!0,!0));No=!0,s&&Va(s),s||ss("revert")},qa=function(t,s){Ue.cache++,(s||!Xt)&&Ue.forEach(function(o){return Nt(o)&&o.cacheID++&&(o.rec=0)}),oo(t)&&(Xi=t,Ge.history.scrollRestoration!==t&&(Ge.history.scrollRestoration=t))},Xt,Jo=0,wr,Zl=function(){if(wr!==Jo){var t=wr=Jo;requestAnimationFrame(function(){return t===Jo&&qo(!0)})}},Qa=function(){nt.appendChild(Ss),Yi=!$t&&Ss.offsetHeight||Ge.innerHeight,nt.removeChild(Ss)},Sr=function(t){return rn(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(s){return s.style.display=t?"none":"block"})},qo=function(t,s){if(so=rt.documentElement,nt=rt.body,Hi=[Ge,rt,so,nt],uo&&!t&&!No){Et(Be,"scrollEnd",Wa);return}Qa(),Xt=Be.isRefreshing=!0,No||ja();var o=ss("refreshInit");La&&Be.sort(),s||Qi(),Ue.forEach(function(n){Nt(n)&&(n.smooth&&(n.target.style.scrollBehavior="auto"),n(0))}),Ne.slice(0).forEach(function(n){return n.refresh()}),No=!1,Ne.forEach(function(n){if(n._subPinOffset&&n.pin){var i=n.vars.horizontal?"offsetWidth":"offsetHeight",r=n.pin[i];n.revert(!0,1),n.adjustPinSpacing(n.pin[i]-r),n.refresh()}}),Li=1,Sr(!0),Ne.forEach(function(n){var i=Mo(n.scroller,n._dir),r=n.vars.end==="max"||n._endClamp&&n.end>i,a=n._startClamp&&n.start>=i;(r||a)&&n.setPositions(a?i-1:n.start,r?Math.max(a?i:n.start+1,i):n.end,!0)}),Sr(!1),Li=0,o.forEach(function(n){return n&&n.render&&n.render(-1)}),Ue.forEach(function(n){Nt(n)&&(n.smooth&&requestAnimationFrame(function(){return n.target.style.scrollBehavior="smooth"}),n.rec&&n(n.rec))}),qa(Xi,1),ei.pause(),Jo++,Xt=2,Ro(2),Ne.forEach(function(n){return Nt(n.vars.onRefresh)&&n.vars.onRefresh(n)}),Xt=Be.isRefreshing=!1,ss("refresh")},Bi=0,$n=1,tn,Ro=function(t){if(t===2||!Xt&&!No){Be.isUpdating=!0,tn&&tn.update(0);var s=Ne.length,o=Bt(),n=o-mi>=50,i=s&&Ne[0].scroll();if($n=Bi>i?-1:1,Xt||(Bi=i),n&&(uo&&!ri&&o-uo>200&&(uo=0,ss("scrollEnd")),$s=mi,mi=o),$n<0){for(Ht=s;Ht-- >0;)Ne[Ht]&&Ne[Ht].update(0,n);$n=1}else for(Ht=0;Ht<s;Ht++)Ne[Ht]&&Ne[Ht].update(0,n);Be.isUpdating=!1}an=0},Ni=[Ha,Xa,Vi,Wi,lo+en,lo+Zs,lo+Ks,lo+Js,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Hn=Ni.concat([Qo,Zo,"boxSizing","max"+As,"max"+ji,"position",lo,Mt,Mt+Ks,Mt+Zs,Mt+en,Mt+Js]),Jl=function(t,s,o){Ms(o);var n=t._gsap;if(n.spacerIsNative)Ms(n.spacerState);else if(t._gsap.swappedIn){var i=s.parentNode;i&&(i.insertBefore(t,s),i.removeChild(s))}t._gsap.swappedIn=!1},vi=function(t,s,o,n){if(!t._gsap.swappedIn){for(var i=Ni.length,r=s.style,a=t.style,d;i--;)d=Ni[i],r[d]=o[d];r.position=o.position==="absolute"?"absolute":"relative",o.display==="inline"&&(r.display="inline-block"),a[Vi]=a[Wi]="auto",r.flexBasis=o.flexBasis||"auto",r.overflow="visible",r.boxSizing="border-box",r[Qo]=ti(t,Yt)+Pt,r[Zo]=ti(t,Ct)+Pt,r[Mt]=a[lo]=a[Xa]=a[Ha]="0",Ms(n),a[Qo]=a["max"+As]=o[Qo],a[Zo]=a["max"+ji]=o[Zo],a[Mt]=o[Mt],t.parentNode!==s&&(t.parentNode.insertBefore(s,t),s.appendChild(t)),t._gsap.swappedIn=!0}},Kl=/([A-Z])/g,Ms=function(t){if(t){var s=t.t.style,o=t.length,n=0,i,r;for((t.t._gsap||oe.core.getCache(t.t)).uncache=1;n<o;n+=2)r=t[n+1],i=t[n],r?s[i]=r:s[i]&&s.removeProperty(i.replace(Kl,"-$1").toLowerCase())}},wn=function(t){for(var s=Hn.length,o=t.style,n=[],i=0;i<s;i++)n.push(Hn[i],o[Hn[i]]);return n.t=t,n},ec=function(t,s,o){for(var n=[],i=t.length,r=o?8:0,a;r<i;r+=2)a=t[r],n.push(a,a in s?s[a]:t[r+1]);return n.t=t.t,n},Xn={left:0,top:0},Mr=function(t,s,o,n,i,r,a,d,h,u,c,p,l,f){Nt(t)&&(t=t(d)),oo(t)&&t.substr(0,3)==="max"&&(t=p+(t.charAt(4)==="="?Un("0"+t.substr(3),o):0));var m=l?l.time():0,b,v,S;if(l&&l.seek(0),isNaN(t)||(t=+t),Ys(t))l&&(t=oe.utils.mapRange(l.scrollTrigger.start,l.scrollTrigger.end,0,p,t)),a&&zn(a,o,n,!0);else{Nt(s)&&(s=s(d));var g=(t||"0").split(" "),w,P,C,M;S=jt(s,d)||nt,w=ko(S)||{},(!w||!w.left&&!w.top)&&co(S).display==="none"&&(M=S.style.display,S.style.display="block",w=ko(S),M?S.style.display=M:S.style.removeProperty("display")),P=Un(g[0],w[n.d]),C=Un(g[1]||"0",o),t=w[n.p]-h[n.p]-u+P+i-C,a&&zn(a,C,n,o-C<20||a._isStart&&C>20),o-=o-C}if(f&&(d[f]=t||-.001,t<0&&(t=0)),r){var x=t+o,E=r._isStart;b="scroll"+n.d2,zn(r,x,n,E&&x>20||!E&&(c?Math.max(nt[b],so[b]):r.parentNode[b])<=x+1),c&&(h=ko(a),c&&(r.style[n.op.p]=h[n.op.p]-n.op.m-r._offset+Pt))}return l&&S&&(b=ko(S),l.seek(p),v=ko(S),l._caScrollDist=b[n.p]-v[n.p],t=t/l._caScrollDist*p),l&&l.seek(m),l?t:Math.round(t)},tc=/(webkit|moz|length|cssText|inset)/i,Tr=function(t,s,o,n){if(t.parentNode!==s){var i=t.style,r,a;if(s===nt){t._stOrig=i.cssText,a=co(t);for(r in a)!+r&&!tc.test(r)&&a[r]&&typeof i[r]=="string"&&r!=="0"&&(i[r]=a[r]);i.top=o,i.left=n}else i.cssText=t._stOrig;oe.core.getCache(t).uncache=1,s.appendChild(t)}},Za=function(t,s,o){var n=s,i=n;return function(r){var a=Math.round(t());return a!==n&&a!==i&&Math.abs(a-n)>3&&Math.abs(a-i)>3&&(r=a,o&&o()),i=n,n=Math.round(r),n}},Sn=function(t,s,o){var n={};n[s.p]="+="+o,oe.set(t,n)},Pr=function(t,s){var o=Uo(t,s),n="_scroll"+s.p2,i=function r(a,d,h,u,c){var p=r.tween,l=d.onComplete,f={};h=h||o();var m=Za(o,h,function(){p.kill(),r.tween=0});return c=u&&c||0,u=u||a-h,p&&p.kill(),d[n]=a,d.inherit=!1,d.modifiers=f,f[n]=function(){return m(h+u*p.ratio+c*p.ratio*p.ratio)},d.onUpdate=function(){Ue.cache++,r.tween&&Ro()},d.onComplete=function(){r.tween=0,l&&l.call(p)},p=r.tween=oe.to(t,d),p};return t[n]=o,o.wheelHandler=function(){return i.tween&&i.tween.kill()&&(i.tween=0)},Et(t,"wheel",o.wheelHandler),Be.isTouch&&Et(t,"touchmove",o.wheelHandler),i},Be=(function(){function e(s,o){ps||e.register(oe)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Fi(this),this.init(s,o)}var t=e.prototype;return t.init=function(o,n){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Hs){this.update=this.refresh=this.kill=bo;return}o=vr(oo(o)||Ys(o)||o.nodeType?{trigger:o}:o,yn);var i=o,r=i.onUpdate,a=i.toggleClass,d=i.id,h=i.onToggle,u=i.onRefresh,c=i.scrub,p=i.trigger,l=i.pin,f=i.pinSpacing,m=i.invalidateOnRefresh,b=i.anticipatePin,v=i.onScrubComplete,S=i.onSnapComplete,g=i.once,w=i.snap,P=i.pinReparent,C=i.pinSpacer,M=i.containerAnimation,x=i.fastScrollEnd,E=i.preventOverlaps,A=o.horizontal||o.containerAnimation&&o.horizontal!==!1?Yt:Ct,D=!c&&c!==0,_=jt(o.scroller||Ge),B=oe.core.getCache(_),Q=ts(_),re=("pinType"in o?o.pinType:Bo(_,"pinType")||Q&&"fixed")==="fixed",ue=[o.onEnter,o.onLeave,o.onEnterBack,o.onLeaveBack],ne=D&&o.toggleActions.split(" "),te="markers"in o?o.markers:yn.markers,ie=Q?0:parseFloat(co(_)["border"+A.p2+As])||0,y=this,me=o.onRefreshInit&&function(){return o.onRefreshInit(y)},Le=Yl(_,Q,A),F=Wl(_,Q),Z=0,J=0,we=0,j=Uo(_,A),Se,ve,ze,W,$,q,he,ye,X,T,O,ge,$e,L,De,Ye,Xe,fe,Je,V,xe,Pe,Ce,Fe,le,it,Re,Ke,et,at,ut,se,lt,Y,de,Me,We,ce,be;if(y._startClamp=y._endClamp=!1,y._dir=A,b*=45,y.scroller=_,y.scroll=M?M.time.bind(M):j,W=j(),No&&j.rec==null&&(j.rec=W),y.vars=o,n=n||o.animation,"refreshPriority"in o&&(La=1,o.refreshPriority===-9999&&(tn=y)),B.tweenScroll=B.tweenScroll||{top:Pr(_,Ct),left:Pr(_,Yt)},y.tweenTo=Se=B.tweenScroll[A.p],y.scrubDuration=function(R){lt=Ys(R)&&R,lt?se?se.duration(R):se=oe.to(n,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:lt,paused:!0,onComplete:function(){return v&&v(y)}}):(se&&se.progress(1).kill(),se=0)},n&&(n.vars.lazy=!1,n._initted&&!y.isReverted||n.vars.immediateRender!==!1&&o.immediateRender!==!1&&n.duration()&&n.render(0,!0,!0),y.animation=n.pause(),n.scrollTrigger=y,y.scrubDuration(c),at=0,d||(d=n.vars.id)),w&&((!Vo(w)||w.push)&&(w={snapTo:w}),"scrollBehavior"in nt.style&&oe.set(Q?[nt,so]:_,{scrollBehavior:"auto"}),Ue.forEach(function(R){return Nt(R)&&R.target===(Q?rt.scrollingElement||so:_)&&(R.smooth=!1)}),ze=Nt(w.snapTo)?w.snapTo:w.snapTo==="labels"?jl(n):w.snapTo==="labelsDirectional"?ql(n):w.directional!==!1?function(R,ee){return qi(w.snapTo)(R,Bt()-J<500?0:ee.direction)}:oe.utils.snap(w.snapTo),Y=w.duration||{min:.1,max:2},Y=Vo(Y)?Qs(Y.min,Y.max):Qs(Y,Y),de=oe.delayedCall(w.delay||lt/2||.1,function(){var R=j(),ee=Bt()-J<500,z=Se.tween;if((ee||Math.abs(y.getVelocity())<10)&&!z&&!ri&&Z!==R){var ae=(R-q)/L,Ze=n&&!D?n.totalProgress():ae,Ee=ee?0:(Ze-ut)/(Bt()-$s)*1e3||0,Ae=oe.utils.clamp(-ae,1-ae,is(Ee/2)*Ee/.185),He=ae+(w.inertia===!1?0:Ae),je,tt,Ve=w,Rt=Ve.onStart,qe=Ve.onInterrupt,yt=Ve.onComplete;if(je=ze(He,y),Ys(je)||(je=He),tt=Math.max(0,Math.round(q+je*L)),R<=he&&R>=q&&tt!==R){if(z&&!z._initted&&z.data<=is(tt-R))return;w.inertia===!1&&(Ae=je-ae),Se(tt,{duration:Y(is(Math.max(is(He-Ze),is(je-Ze))*.185/Ee/.05||0)),ease:w.ease||"power3",data:is(tt-R),onInterrupt:function(){return de.restart(!0)&&qe&&ns(y,qe)},onComplete:function(){y.update(),Z=j(),n&&!D&&(se?se.resetTo("totalProgress",je,n._tTime/n._tDur):n.progress(je)),at=ut=n&&!D?n.totalProgress():y.progress,S&&S(y),yt&&ns(y,yt)}},R,Ae*L,tt-R-Ae*L),Rt&&ns(y,Rt,Se.tween)}}else y.isActive&&Z!==R&&de.restart(!0)}).pause()),d&&(Oi[d]=y),p=y.trigger=jt(p||l!==!0&&l),be=p&&p._gsap&&p._gsap.stRevert,be&&(be=be(y)),l=l===!0?p:jt(l),oo(a)&&(a={targets:p,className:a}),l&&(f===!1||f===lo||(f=!f&&l.parentNode&&l.parentNode.style&&co(l.parentNode).display==="flex"?!1:Mt),y.pin=l,ve=oe.core.getCache(l),ve.spacer?De=ve.pinState:(C&&(C=jt(C),C&&!C.nodeType&&(C=C.current||C.nativeElement),ve.spacerIsNative=!!C,C&&(ve.spacerState=wn(C))),ve.spacer=fe=C||rt.createElement("div"),fe.classList.add("pin-spacer"),d&&fe.classList.add("pin-spacer-"+d),ve.pinState=De=wn(l)),o.force3D!==!1&&oe.set(l,{force3D:!0}),y.spacer=fe=ve.spacer,et=co(l),Fe=et[f+A.os2],V=oe.getProperty(l),xe=oe.quickSetter(l,A.a,Pt),vi(l,fe,et),Xe=wn(l)),te){ge=Vo(te)?vr(te,yr):yr,T=bn("scroller-start",d,_,A,ge,0),O=bn("scroller-end",d,_,A,ge,0,T),Je=T["offset"+A.op.d2];var Qe=jt(Bo(_,"content")||_);ye=this.markerStart=bn("start",d,Qe,A,ge,Je,0,M),X=this.markerEnd=bn("end",d,Qe,A,ge,Je,0,M),M&&(ce=oe.quickSetter([ye,X],A.a,Pt)),!re&&!(To.length&&Bo(_,"fixedMarkers")===!0)&&(Vl(Q?nt:_),oe.set([T,O],{force3D:!0}),it=oe.quickSetter(T,A.a,Pt),Ke=oe.quickSetter(O,A.a,Pt))}if(M){var I=M.vars.onUpdate,H=M.vars.onUpdateParams;M.eventCallback("onUpdate",function(){y.update(0,0,1),I&&I.apply(M,H||[])})}if(y.previous=function(){return Ne[Ne.indexOf(y)-1]},y.next=function(){return Ne[Ne.indexOf(y)+1]},y.revert=function(R,ee){if(!ee)return y.kill(!0);var z=R!==!1||!y.enabled,ae=Lt;z!==y.isReverted&&(z&&(Me=Math.max(j(),y.scroll.rec||0),we=y.progress,We=n&&n.progress()),ye&&[ye,X,T,O].forEach(function(Ze){return Ze.style.display=z?"none":"block"}),z&&(Lt=y,y.update(z)),l&&(!P||!y.isActive)&&(z?Jl(l,fe,De):vi(l,fe,co(l),le)),z||y.update(z),Lt=ae,y.isReverted=z)},y.refresh=function(R,ee,z,ae){if(!((Lt||!y.enabled)&&!ee)){if(l&&R&&uo){Et(e,"scrollEnd",Wa);return}!Xt&&me&&me(y),Lt=y,Se.tween&&!z&&(Se.tween.kill(),Se.tween=0),se&&se.pause(),m&&n&&(n.revert({kill:!1}).invalidate(),n.getChildren?n.getChildren(!0,!0,!1).forEach(function(Jt){return Jt.vars.immediateRender&&Jt.render(0,!0,!0)}):n.vars.immediateRender&&n.render(0,!0,!0)),y.isReverted||y.revert(!0,!0),y._subPinOffset=!1;var Ze=Le(),Ee=F(),Ae=M?M.duration():Mo(_,A),He=L<=.01||!L,je=0,tt=ae||0,Ve=Vo(z)?z.end:o.end,Rt=o.endTrigger||p,qe=Vo(z)?z.start:o.start||(o.start===0||!p?0:l?"0 0":"0 100%"),yt=y.pinnedContainer=o.pinnedContainer&&jt(o.pinnedContainer,y),bt=p&&Math.max(0,Ne.indexOf(y))||0,Ie=bt,gt,vt,wt,mo,ct,st,Tt,Co,go,Zt,Gt,Wt,$o;for(te&&Vo(z)&&(Wt=oe.getProperty(T,A.p),$o=oe.getProperty(O,A.p));Ie-- >0;)st=Ne[Ie],st.end||st.refresh(0,1)||(Lt=y),Tt=st.pin,Tt&&(Tt===p||Tt===l||Tt===yt)&&!st.isReverted&&(Zt||(Zt=[]),Zt.unshift(st),st.revert(!0,!0)),st!==Ne[Ie]&&(bt--,Ie--);for(Nt(qe)&&(qe=qe(y)),qe=hr(qe,"start",y),q=Mr(qe,p,Ze,A,j(),ye,T,y,Ee,ie,re,Ae,M,y._startClamp&&"_startClamp")||(l?-.001:0),Nt(Ve)&&(Ve=Ve(y)),oo(Ve)&&!Ve.indexOf("+=")&&(~Ve.indexOf(" ")?Ve=(oo(qe)?qe.split(" ")[0]:"")+Ve:(je=Un(Ve.substr(2),Ze),Ve=oo(qe)?qe:(M?oe.utils.mapRange(0,M.duration(),M.scrollTrigger.start,M.scrollTrigger.end,q):q)+je,Rt=p)),Ve=hr(Ve,"end",y),he=Math.max(q,Mr(Ve||(Rt?"100% 0":Ae),Rt,Ze,A,j()+je,X,O,y,Ee,ie,re,Ae,M,y._endClamp&&"_endClamp"))||-.001,je=0,Ie=bt;Ie--;)st=Ne[Ie]||{},Tt=st.pin,Tt&&st.start-st._pinPush<=q&&!M&&st.end>0&&(gt=st.end-(y._startClamp?Math.max(0,st.start):st.start),(Tt===p&&st.start-st._pinPush<q||Tt===yt)&&isNaN(qe)&&(je+=gt*(1-st.progress)),Tt===l&&(tt+=gt));if(q+=je,he+=je,y._startClamp&&(y._startClamp+=je),y._endClamp&&!Xt&&(y._endClamp=he||-.001,he=Math.min(he,Mo(_,A))),L=he-q||(q-=.01)&&.001,He&&(we=oe.utils.clamp(0,1,oe.utils.normalize(q,he,Me))),y._pinPush=tt,ye&&je&&(gt={},gt[A.a]="+="+je,yt&&(gt[A.p]="-="+j()),oe.set([ye,X],gt)),l&&!(Li&&y.end>=Mo(_,A)))gt=co(l),mo=A===Ct,wt=j(),Pe=parseFloat(V(A.a))+tt,!Ae&&he>1&&(Gt=(Q?rt.scrollingElement||so:_).style,Gt={style:Gt,value:Gt["overflow"+A.a.toUpperCase()]},Q&&co(nt)["overflow"+A.a.toUpperCase()]!=="scroll"&&(Gt.style["overflow"+A.a.toUpperCase()]="scroll")),vi(l,fe,gt),Xe=wn(l),vt=ko(l,!0),Co=re&&Uo(_,mo?Yt:Ct)(),f?(le=[f+A.os2,L+tt+Pt],le.t=fe,Ie=f===Mt?ti(l,A)+L+tt:0,Ie&&(le.push(A.d,Ie+Pt),fe.style.flexBasis!=="auto"&&(fe.style.flexBasis=Ie+Pt)),Ms(le),yt&&Ne.forEach(function(Jt){Jt.pin===yt&&Jt.vars.pinSpacing!==!1&&(Jt._subPinOffset=!0)}),re&&j(Me)):(Ie=ti(l,A),Ie&&fe.style.flexBasis!=="auto"&&(fe.style.flexBasis=Ie+Pt)),re&&(ct={top:vt.top+(mo?wt-q:Co)+Pt,left:vt.left+(mo?Co:wt-q)+Pt,boxSizing:"border-box",position:"fixed"},ct[Qo]=ct["max"+As]=Math.ceil(vt.width)+Pt,ct[Zo]=ct["max"+ji]=Math.ceil(vt.height)+Pt,ct[lo]=ct[lo+Ks]=ct[lo+Zs]=ct[lo+en]=ct[lo+Js]="0",ct[Mt]=gt[Mt],ct[Mt+Ks]=gt[Mt+Ks],ct[Mt+Zs]=gt[Mt+Zs],ct[Mt+en]=gt[Mt+en],ct[Mt+Js]=gt[Mt+Js],Ye=ec(De,ct,P),Xt&&j(0)),n?(go=n._initted,hi(1),n.render(n.duration(),!0,!0),Ce=V(A.a)-Pe+L+tt,Re=Math.abs(L-Ce)>1,re&&Re&&Ye.splice(Ye.length-2,2),n.render(0,!0,!0),go||n.invalidate(!0),n.parent||n.totalTime(n.totalTime()),hi(0)):Ce=L,Gt&&(Gt.value?Gt.style["overflow"+A.a.toUpperCase()]=Gt.value:Gt.style.removeProperty("overflow-"+A.a));else if(p&&j()&&!M)for(vt=p.parentNode;vt&&vt!==nt;)vt._pinOffset&&(q-=vt._pinOffset,he-=vt._pinOffset),vt=vt.parentNode;Zt&&Zt.forEach(function(Jt){return Jt.revert(!1,!0)}),y.start=q,y.end=he,W=$=Xt?Me:j(),!M&&!Xt&&!No&&(W<Me&&j(Me),y.scroll.rec=0),y.revert(!1,!0),J=Bt(),de&&(Z=-1,de.restart(!0)),Lt=0,n&&D&&(n._initted||We)&&n.progress()!==We&&n.progress(We||0,!0).render(n.time(),!0,!0),(He||we!==y.progress||M||m||n&&!n._initted)&&(n&&!D&&(n._initted||we||n.vars.immediateRender!==!1)&&n.totalProgress(M&&q<-.001&&!we?oe.utils.normalize(q,he,0):we,!0),y.progress=He||(W-q)/L===we?0:we),l&&f&&(fe._pinOffset=Math.round(y.progress*Ce)),se&&se.invalidate(),isNaN(Wt)||(Wt-=oe.getProperty(T,A.p),$o-=oe.getProperty(O,A.p),Sn(T,A,Wt),Sn(ye,A,Wt-(ae||0)),Sn(O,A,$o),Sn(X,A,$o-(ae||0))),He&&!Xt&&y.update(),u&&!Xt&&!$e&&($e=!0,u(y),$e=!1)}},y.getVelocity=function(){return(j()-$)/(Bt()-$s)*1e3||0},y.endAnimation=function(){_s(y.callbackAnimation),n&&(se?se.progress(1):n.paused()?D||_s(n,y.direction<0,1):_s(n,n.reversed()))},y.labelToScroll=function(R){return n&&n.labels&&(q||y.refresh()||q)+n.labels[R]/n.duration()*L||0},y.getTrailing=function(R){var ee=Ne.indexOf(y),z=y.direction>0?Ne.slice(0,ee).reverse():Ne.slice(ee+1);return(oo(R)?z.filter(function(ae){return ae.vars.preventOverlaps===R}):z).filter(function(ae){return y.direction>0?ae.end<=q:ae.start>=he})},y.update=function(R,ee,z){if(!(M&&!z&&!R)){var ae=Xt===!0?Me:y.scroll(),Ze=R?0:(ae-q)/L,Ee=Ze<0?0:Ze>1?1:Ze||0,Ae=y.progress,He,je,tt,Ve,Rt,qe,yt,bt;if(ee&&($=W,W=M?j():ae,w&&(ut=at,at=n&&!D?n.totalProgress():Ee)),b&&l&&!Lt&&!fn&&uo&&(!Ee&&q<ae+(ae-$)/(Bt()-$s)*b?Ee=1e-4:Ee===1&&he>ae+(ae-$)/(Bt()-$s)*b&&(Ee=.9999)),Ee!==Ae&&y.enabled){if(He=y.isActive=!!Ee&&Ee<1,je=!!Ae&&Ae<1,qe=He!==je,Rt=qe||!!Ee!=!!Ae,y.direction=Ee>Ae?1:-1,y.progress=Ee,Rt&&!Lt&&(tt=Ee&&!Ae?0:Ee===1?1:Ae===1?2:3,D&&(Ve=!qe&&ne[tt+1]!=="none"&&ne[tt+1]||ne[tt],bt=n&&(Ve==="complete"||Ve==="reset"||Ve in n))),E&&(qe||bt)&&(bt||c||!n)&&(Nt(E)?E(y):y.getTrailing(E).forEach(function(wt){return wt.endAnimation()})),D||(se&&!Lt&&!fn?(se._dp._time-se._start!==se._time&&se.render(se._dp._time-se._start),se.resetTo?se.resetTo("totalProgress",Ee,n._tTime/n._tDur):(se.vars.totalProgress=Ee,se.invalidate().restart())):n&&n.totalProgress(Ee,!!(Lt&&(J||R)))),l){if(R&&f&&(fe.style[f+A.os2]=Fe),!re)xe(Xs(Pe+Ce*Ee));else if(Rt){if(yt=!R&&Ee>Ae&&he+1>ae&&ae+1>=Mo(_,A),P)if(!R&&(He||yt)){var Ie=ko(l,!0),gt=ae-q;Tr(l,nt,Ie.top+(A===Ct?gt:0)+Pt,Ie.left+(A===Ct?0:gt)+Pt)}else Tr(l,fe);Ms(He||yt?Ye:Xe),Re&&Ee<1&&He||xe(Pe+(Ee===1&&!yt?Ce:0))}}w&&!Se.tween&&!Lt&&!fn&&de.restart(!0),a&&(qe||g&&Ee&&(Ee<1||!fi))&&rn(a.targets).forEach(function(wt){return wt.classList[He||g?"add":"remove"](a.className)}),r&&!D&&!R&&r(y),Rt&&!Lt?(D&&(bt&&(Ve==="complete"?n.pause().totalProgress(1):Ve==="reset"?n.restart(!0).pause():Ve==="restart"?n.restart(!0):n[Ve]()),r&&r(y)),(qe||!fi)&&(h&&qe&&ns(y,h),ue[tt]&&ns(y,ue[tt]),g&&(Ee===1?y.kill(!1,1):ue[tt]=0),qe||(tt=Ee===1?1:3,ue[tt]&&ns(y,ue[tt]))),x&&!He&&Math.abs(y.getVelocity())>(Ys(x)?x:2500)&&(_s(y.callbackAnimation),se?se.progress(1):_s(n,Ve==="reverse"?1:!Ee,1))):D&&r&&!Lt&&r(y)}if(Ke){var vt=M?ae/M.duration()*(M._caScrollDist||0):ae;it(vt+(T._isFlipped?1:0)),Ke(vt)}ce&&ce(-ae/M.duration()*(M._caScrollDist||0))}},y.enable=function(R,ee){y.enabled||(y.enabled=!0,Et(_,"resize",Ws),Q||Et(_,"scroll",rs),me&&Et(e,"refreshInit",me),R!==!1&&(y.progress=we=0,W=$=Z=j()),ee!==!1&&y.refresh())},y.getTween=function(R){return R&&Se?Se.tween:se},y.setPositions=function(R,ee,z,ae){if(M){var Ze=M.scrollTrigger,Ee=M.duration(),Ae=Ze.end-Ze.start;R=Ze.start+Ae*R/Ee,ee=Ze.start+Ae*ee/Ee}y.refresh(!1,!1,{start:fr(R,z&&!!y._startClamp),end:fr(ee,z&&!!y._endClamp)},ae),y.update()},y.adjustPinSpacing=function(R){if(le&&R){var ee=le.indexOf(A.d)+1;le[ee]=parseFloat(le[ee])+R+Pt,le[1]=parseFloat(le[1])+R+Pt,Ms(le)}},y.disable=function(R,ee){if(R!==!1&&y.revert(!0,!0),y.enabled&&(y.enabled=y.isActive=!1,ee||se&&se.pause(),Me=0,ve&&(ve.uncache=1),me&&kt(e,"refreshInit",me),de&&(de.pause(),Se.tween&&Se.tween.kill()&&(Se.tween=0)),!Q)){for(var z=Ne.length;z--;)if(Ne[z].scroller===_&&Ne[z]!==y)return;kt(_,"resize",Ws),Q||kt(_,"scroll",rs)}},y.kill=function(R,ee){y.disable(R,ee),se&&!ee&&se.kill(),d&&delete Oi[d];var z=Ne.indexOf(y);z>=0&&Ne.splice(z,1),z===Ht&&$n>0&&Ht--,z=0,Ne.forEach(function(ae){return ae.scroller===y.scroller&&(z=1)}),z||Xt||No||(y.scroll.rec=0),n&&(n.scrollTrigger=null,R&&n.revert({kill:!1}),ee||n.kill()),ye&&[ye,X,T,O].forEach(function(ae){return ae.parentNode&&ae.parentNode.removeChild(ae)}),tn===y&&(tn=0),l&&(ve&&(ve.uncache=1),z=0,Ne.forEach(function(ae){return ae.pin===l&&z++}),z||(ve.spacer=0)),o.onKill&&o.onKill(y)},Ne.push(y),y.enable(!1,!1),be&&be(y),n&&n.add&&!L){var K=y.update;y.update=function(){y.update=K,Ue.cache++,q||he||y.refresh()},oe.delayedCall(.01,y.update),L=.01,q=he=0}else y.refresh();l&&Zl()},e.register=function(o){return ps||(oe=o||Ua(),Ga()&&window.document&&e.enable(),ps=Hs),ps},e.defaults=function(o){if(o)for(var n in o)yn[n]=o[n];return yn},e.disable=function(o,n){Hs=0,Ne.forEach(function(r){return r[n?"kill":"disable"](o)}),kt(Ge,"wheel",rs),kt(rt,"scroll",rs),clearInterval(hn),kt(rt,"touchcancel",bo),kt(nt,"touchstart",bo),gn(kt,rt,"pointerdown,touchstart,mousedown",mr),gn(kt,rt,"pointerup,touchend,mouseup",gr),ei.kill(),mn(kt);for(var i=0;i<Ue.length;i+=3)vn(kt,Ue[i],Ue[i+1]),vn(kt,Ue[i],Ue[i+2])},e.enable=function(){if(Ge=window,rt=document,so=rt.documentElement,nt=rt.body,oe){if(rn=oe.utils.toArray,Qs=oe.utils.clamp,Fi=oe.core.context||bo,hi=oe.core.suppressOverwrites||bo,Xi=Ge.history.scrollRestoration||"auto",Bi=Ge.pageYOffset||0,oe.core.globals("ScrollTrigger",e),nt){Hs=1,Ss=document.createElement("div"),Ss.style.height="100vh",Ss.style.position="absolute",Qa(),Xl(),St.register(oe),e.isTouch=St.isTouch,_o=St.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Di=St.isTouch===1,Et(Ge,"wheel",rs),Hi=[Ge,rt,so,nt],oe.matchMedia?(e.matchMedia=function(u){var c=oe.matchMedia(),p;for(p in u)c.add(p,u[p]);return c},oe.addEventListener("matchMediaInit",function(){ja(),Qi()}),oe.addEventListener("matchMediaRevert",function(){return Va()}),oe.addEventListener("matchMedia",function(){qo(0,1),ss("matchMedia")}),oe.matchMedia().add("(orientation: portrait)",function(){return gi(),gi})):console.warn("Requires GSAP 3.11.0 or later"),gi(),Et(rt,"scroll",rs);var o=nt.hasAttribute("style"),n=nt.style,i=n.borderTopStyle,r=oe.core.Animation.prototype,a,d;for(r.revert||Object.defineProperty(r,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle="solid",a=ko(nt),Ct.m=Math.round(a.top+Ct.sc())||0,Yt.m=Math.round(a.left+Yt.sc())||0,i?n.borderTopStyle=i:n.removeProperty("border-top-style"),o||(nt.setAttribute("style",""),nt.removeAttribute("style")),hn=setInterval(br,250),oe.delayedCall(.5,function(){return fn=0}),Et(rt,"touchcancel",bo),Et(nt,"touchstart",bo),gn(Et,rt,"pointerdown,touchstart,mousedown",mr),gn(Et,rt,"pointerup,touchend,mouseup",gr),_i=oe.utils.checkPrefix("transform"),Hn.push(_i),ps=Bt(),ei=oe.delayedCall(.2,qo).pause(),hs=[rt,"visibilitychange",function(){var u=Ge.innerWidth,c=Ge.innerHeight;rt.hidden?(ur=u,pr=c):(ur!==u||pr!==c)&&Ws()},rt,"DOMContentLoaded",qo,Ge,"load",qo,Ge,"resize",Ws],mn(Et),Ne.forEach(function(u){return u.enable(0,1)}),d=0;d<Ue.length;d+=3)vn(kt,Ue[d],Ue[d+1]),vn(kt,Ue[d],Ue[d+2])}else if(rt){var h=function u(){e.enable(),rt.removeEventListener("DOMContentLoaded",u)};rt.addEventListener("DOMContentLoaded",h)}}},e.config=function(o){"limitCallbacks"in o&&(fi=!!o.limitCallbacks);var n=o.syncInterval;n&&clearInterval(hn)||(hn=n)&&setInterval(br,n),"ignoreMobileResize"in o&&(Di=e.isTouch===1&&o.ignoreMobileResize),"autoRefreshEvents"in o&&(mn(kt)||mn(Et,o.autoRefreshEvents||"none"),Oa=(o.autoRefreshEvents+"").indexOf("resize")===-1)},e.scrollerProxy=function(o,n){var i=jt(o),r=Ue.indexOf(i),a=ts(i);~r&&Ue.splice(r,a?6:2),n&&(a?To.unshift(Ge,n,nt,n,so,n):To.unshift(i,n))},e.clearMatchMedia=function(o){Ne.forEach(function(n){return n._ctx&&n._ctx.query===o&&n._ctx.kill(!0,!0)})},e.isInViewport=function(o,n,i){var r=(oo(o)?jt(o):o).getBoundingClientRect(),a=r[i?Qo:Zo]*n||0;return i?r.right-a>0&&r.left+a<Ge.innerWidth:r.bottom-a>0&&r.top+a<Ge.innerHeight},e.positionInViewport=function(o,n,i){oo(o)&&(o=jt(o));var r=o.getBoundingClientRect(),a=r[i?Qo:Zo],d=n==null?a/2:n in oi?oi[n]*a:~n.indexOf("%")?parseFloat(n)*a/100:parseFloat(n)||0;return i?(r.left+d)/Ge.innerWidth:(r.top+d)/Ge.innerHeight},e.killAll=function(o){if(Ne.slice(0).forEach(function(i){return i.vars.id!=="ScrollSmoother"&&i.kill()}),o!==!0){var n=os.killAll||[];os={},n.forEach(function(i){return i()})}},e})();Be.version="3.15.1";Be.saveStyles=function(e){return e?rn(e).forEach(function(t){if(t&&t.style){var s=to.indexOf(t);s>=0&&to.splice(s,5),to.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),oe.core.getCache(t),Fi())}}):to};Be.revert=function(e,t){return Qi(!e,t)};Be.create=function(e,t){return new Be(e,t)};Be.refresh=function(e){return e?Ws(!0):(ps||Be.register())&&qo(!0)};Be.update=function(e){return++Ue.cache&&Ro(e===!0?2:0)};Be.clearScrollMemory=qa;Be.maxScroll=function(e,t){return Mo(e,t?Yt:Ct)};Be.getScrollFunc=function(e,t){return Uo(jt(e),t?Yt:Ct)};Be.getById=function(e){return Oi[e]};Be.getAll=function(){return Ne.filter(function(e){return e.vars.id!=="ScrollSmoother"})};Be.isScrolling=function(){return!!uo};Be.snapDirectional=qi;Be.addEventListener=function(e,t){var s=os[e]||(os[e]=[]);~s.indexOf(t)||s.push(t)};Be.removeEventListener=function(e,t){var s=os[e],o=s&&s.indexOf(t);o>=0&&s.splice(o,1)};Be.batch=function(e,t){var s=[],o={},n=t.interval||.016,i=t.batchMax||1e9,r=function(h,u){var c=[],p=[],l=oe.delayedCall(n,function(){u(c,p),c=[],p=[]}).pause();return function(f){c.length||l.restart(!0),c.push(f.trigger),p.push(f),i<=c.length&&l.progress(1)}},a;for(a in t)o[a]=a.substr(0,2)==="on"&&Nt(t[a])&&a!=="onRefreshInit"?r(a,t[a]):t[a];return Nt(i)&&(i=i(),Et(Be,"refresh",function(){return i=t.batchMax()})),rn(e).forEach(function(d){var h={};for(a in o)h[a]=o[a];h.trigger=d,s.push(Be.create(h))}),s};var Cr=function(t,s,o,n){return s>n?t(n):s<0&&t(0),o>n?(n-s)/(o-s):o<0?s/(s-o):1},yi=function e(t,s){s===!0?t.style.removeProperty("touch-action"):t.style.touchAction=s===!0?"auto":s?"pan-"+s+(St.isTouch?" pinch-zoom":""):"none",t===so&&e(nt,s)},Mn={auto:1,scroll:1},oc=function(t){var s=t.event,o=t.target,n=t.axis,i=(s.changedTouches?s.changedTouches[0]:s).target,r=i._gsap||oe.core.getCache(i),a=Bt(),d;if(!r._isScrollT||a-r._isScrollT>2e3){for(;i&&i!==nt&&(i.scrollHeight<=i.clientHeight&&i.scrollWidth<=i.clientWidth||!(Mn[(d=co(i)).overflowY]||Mn[d.overflowX]));)i=i.parentNode;r._isScroll=i&&i!==o&&!ts(i)&&(Mn[(d=co(i)).overflowY]||Mn[d.overflowX]),r._isScrollT=a}(r._isScroll||n==="x")&&(s.stopPropagation(),s._gsapAllow=!0)},Ja=function(t,s,o,n){return St.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:s,onWheel:n=n&&oc,onPress:n,onDrag:n,onScroll:n,onEnable:function(){return o&&Et(rt,St.eventTypes[0],Ar,!1,!0)},onDisable:function(){return kt(rt,St.eventTypes[0],Ar,!0)}})},sc=/(input|label|select|textarea)/i,xr,Ar=function(t){var s=sc.test(t.target.tagName);(s||xr)&&(t._gsapAllow=!0,xr=s)},nc=function(t){Vo(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var s=t,o=s.normalizeScrollX,n=s.momentum,i=s.allowNestedScroll,r=s.onRelease,a,d,h=jt(t.target)||so,u=oe.core.globals().ScrollSmoother,c=u&&u.get(),p=_o&&(t.content&&jt(t.content)||c&&t.content!==!1&&!c.smooth()&&c.content()),l=Uo(h,Ct),f=Uo(h,Yt),m=1,b=(St.isTouch&&Ge.visualViewport?Ge.visualViewport.scale*Ge.visualViewport.width:Ge.outerWidth)/Ge.innerWidth,v=0,S=Nt(n)?function(){return n(a)}:function(){return n||2.8},g,w,P=Ja(h,t.type,!0,i),C=function(){return w=!1},M=bo,x=bo,E=function(){d=Mo(h,Ct),x=Qs(_o?1:0,d),o&&(M=Qs(0,Mo(h,Yt))),g=Jo},A=function(){p._gsap.y=Xs(parseFloat(p._gsap.y)+l.offset)+"px",p.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(p._gsap.y)+", 0, 1)",l.offset=l.cacheID=0},D=function(){if(w){requestAnimationFrame(C);var te=Xs(a.deltaY/2),ie=x(l.v-te);if(p&&ie!==l.v+l.offset){l.offset=ie-l.v;var y=Xs((parseFloat(p&&p._gsap.y)||0)-l.offset);p.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+y+", 0, 1)",p._gsap.y=y+"px",l.cacheID=Ue.cache,Ro()}return!0}l.offset&&A(),w=!0},_,B,Q,re,ue=function(){E(),_.isActive()&&_.vars.scrollY>d&&(l()>d?_.progress(1)&&l(d):_.resetTo("scrollY",d))};return p&&oe.set(p,{y:"+=0"}),t.ignoreCheck=function(ne){return _o&&ne.type==="touchmove"&&D()||m>1.05&&ne.type!=="touchstart"||a.isGesturing||ne.touches&&ne.touches.length>1},t.onPress=function(){w=!1;var ne=m;m=Xs((Ge.visualViewport&&Ge.visualViewport.scale||1)/b),_.pause(),ne!==m&&yi(h,m>1.01?!0:o?!1:"x"),B=f(),Q=l(),E(),g=Jo},t.onRelease=t.onGestureStart=function(ne,te){if(l.offset&&A(),!te)re.restart(!0);else{Ue.cache++;var ie=S(),y,me;o&&(y=f(),me=y+ie*.05*-ne.velocityX/.227,ie*=Cr(f,y,me,Mo(h,Yt)),_.vars.scrollX=M(me)),y=l(),me=y+ie*.05*-ne.velocityY/.227,ie*=Cr(l,y,me,Mo(h,Ct)),_.vars.scrollY=x(me),_.invalidate().duration(ie).play(.01),(_o&&_.vars.scrollY>=d||y>=d-1)&&oe.to({},{onUpdate:ue,duration:ie})}r&&r(ne)},t.onWheel=function(){_._ts&&_.pause(),Bt()-v>1e3&&(g=0,v=Bt())},t.onChange=function(ne,te,ie,y,me){if(Jo!==g&&E(),te&&o&&f(M(y[2]===te?B+(ne.startX-ne.x):f()+te-y[1])),ie){l.offset&&A();var Le=me[2]===ie,F=Le?Q+ne.startY-ne.y:l()+ie-me[1],Z=x(F);Le&&F!==Z&&(Q+=Z-F),l(Z)}(ie||te)&&Ro()},t.onEnable=function(){yi(h,o?!1:"x"),Be.addEventListener("refresh",ue),Et(Ge,"resize",ue),l.smooth&&(l.target.style.scrollBehavior="auto",l.smooth=f.smooth=!1),P.enable()},t.onDisable=function(){yi(h,!0),kt(Ge,"resize",ue),Be.removeEventListener("refresh",ue),P.kill()},t.lockAxis=t.lockAxis!==!1,a=new St(t),a.iOS=_o,_o&&!l()&&l(1),_o&&oe.ticker.add(bo),re=a._dc,_=oe.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:o?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:Za(l,l(),function(){return _.pause()})},onUpdate:Ro,onComplete:re.vars.onComplete}),a};Be.sort=function(e){if(Nt(e))return Ne.sort(e);var t=Ge.pageYOffset||0;return Be.getAll().forEach(function(s){return s._sortY=s.trigger?t+s.trigger.getBoundingClientRect().top:s.start+Ge.innerHeight}),Ne.sort(e||function(s,o){return(s.vars.refreshPriority||0)*-1e6+(s.vars.containerAnimation?1e6:s._sortY)-((o.vars.containerAnimation?1e6:o._sortY)+(o.vars.refreshPriority||0)*-1e6)})};Be.observe=function(e){return new St(e)};Be.normalizeScroll=function(e){if(typeof e>"u")return $t;if(e===!0&&$t)return $t.enable();if(e===!1){$t&&$t.kill(),$t=e;return}var t=e instanceof St?e:nc(e);return $t&&$t.target===t.target&&$t.kill(),ts(t.target)&&($t=t),t};Be.core={_getVelocityProp:Ri,_inputObserver:Ja,_scrollers:Ue,_proxies:To,bridge:{ss:function(){uo||ss("scrollStart"),uo=Bt()},ref:function(){return Lt}}};Ua()&&oe.registerPlugin(Be);const Ot=[{id:"scene-1",chapter:"01",label:"Identity",start:0,end:.14,headline:{before:"Răzvan-Claudiu ",italic:"Cosma"},copy:["Machine Learning, Computer Vision & Scalable Systems — MSc Informatics at TUM."]},{id:"scene-2",chapter:"02",label:"Architecture",start:.14,end:.3,headline:{before:"Built from ",italic:"First",after:" Principles"},copy:["From low-level FPGA logic and C++ rendering pipelines to Vision Transformers and distributed microservices."]},{id:"scene-3",chapter:"03",label:"Research",start:.3,end:.46,headline:{before:"Seeing in ",italic:"Three",after:" Dimensions"},copy:["Replaced sparse clinical OCT interpolation with a ResUNet trained on perceptual loss to reconstruct dense retinal volumes.","A fine-tuned DINOv3 Vision Transformer isolates the RPE surface to track volumetric drusen evolution over time."]},{id:"scene-4",chapter:"04",label:"Trajectory",start:.46,end:.61,headline:{before:"Engineering at ",italic:"Scale"},copy:["Production software delivery across Bosch, NTT DATA, and European research institutions."]},{id:"scene-5",chapter:"05",label:"Systems",start:.61,end:.75,headline:{before:"From Silicon to ",italic:"Cloud"},copy:["Hardware VHDL MMX SIMD units and C++/OpenGL engines paired with Point-Quadtree spatial routing.","Event-driven AWS microservices over FastAPI, RabbitMQ, WebSockets, and a local Phi-3 support assistant."]},{id:"scene-6",chapter:"06",label:"Works",start:.75,end:.9,headline:{before:"Selected ",italic:"Works"},copy:["Six engineered systems across medical imaging, distributed cloud, explainable ML, and graphics. Select any plate to inspect."]},{id:"scene-7",chapter:"07",label:"Horizon",start:.9,end:1,headline:{before:"Recognition & ",italic:"Next"},copy:["Awarded at TUM.ai EHL Finale (BMW Group) and TU Sofia, alongside international hackathons and engineering volunteering."]}],Ka=[{index:"01",title:"ML & Computer Vision",detail:"PyTorch, DINOv3, GenAI, XGBoost",side:"left"},{index:"02",title:"Backend & Cloud",detail:"FastAPI, Spring Boot, RabbitMQ, AWS, K8s",side:"right"},{index:"03",title:"Systems & Hardware",detail:"C/C++, VHDL FPGA, OpenGL, Embedded",side:"left"},{index:"04",title:"Applied Research",detail:"TUM MSc, 3D Medical Imaging",side:"right"}],Zi=[{id:"tum-msc",period:"Oct. 2026 – Present",organization:"Technical University of Munich",role:"MSc in Informatics",detail:"Machine Learning & Data Analysis",side:"left",progressCenter:.48},{id:"ntt-data",period:"Dec. 2025 – Jun. 2026",organization:"NTT DATA Romania",role:"Software Developer",detail:"Spring Boot REST APIs, Agile & Enterprise Systems",side:"right",progressCenter:.514},{id:"bosch",period:"Aug. 2025 – Oct. 2025",organization:"Bosch Romania",role:"Software Developer",detail:"80% faster Python pipelines, Flask/SQL & Monitoring",side:"left",progressCenter:.548},{id:"tucn-porto",period:"2022 – Jul. 2026",organization:"TUCN & University of Porto",role:"BEng CS & Erasmus",detail:"Informatics & Computing Engineering",side:"right",progressCenter:.586}],el=["TUM.ai EHL Finale · BMW Group (2026)","Best Project Award · TU Sofia (Nov. 2025)","Innovation Labs Accelerator (Mar. 2024)","JunctionX Budapest (Nov. 2023)","Cloudflight Coding Contest (38th & 39th)","First Tech Challenge (2018 & 2019)","ESN Cluj-Napoca & NASA Space Apps"],kr="./cv/Razvan-Claudiu-Cosma-CV.pdf",ic="./cv/Razvan-Claudiu-Cosma-CV.pdf#view=FitH&toolbar=0&navpanes=0",Er="./cv/Razvan-Claudiu-Cosma-CV-preview.png",rc="Razvan-Claudiu-Cosma-CV.pdf",ac=["a[href]","button:not([disabled])","input:not([disabled])","select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(", ");function lc(){return`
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
            href="${kr}"
            download="${rc}"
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
            href="${kr}"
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
          data="${ic}"
          type="application/pdf"
          aria-label="Răzvan-Claudiu Cosma Curriculum Vitae PDF preview"
        >
          <img
            class="cv-preview-image"
            src="${Er}"
            alt="Răzvan-Claudiu Cosma Curriculum Vitae (1 page)"
          />
        </object>
        <img
          class="cv-preview-image cv-preview-image--mobile"
          src="${Er}"
          alt="Răzvan-Claudiu Cosma Curriculum Vitae (1 page)"
        />
      </div>
    </div>
  `}function Ir(e){return Array.from(e.querySelectorAll(ac)).filter(t=>!t.hasAttribute("disabled")&&t.getAttribute("aria-hidden")!=="true")}function cc(e){let t=!1,s=null;const o=()=>e.querySelector(".cv-modal"),n=()=>{if(!t)return;t=!1,document.removeEventListener("keydown",i),document.removeEventListener("focusin",r),e.removeAttribute("data-modal-open"),e.innerHTML="",document.querySelector('[data-modal-open="true"]')||document.body.classList.remove("modal-open");const h=s;s=null,h&&h.isConnected&&h.focus({preventScroll:!0})},i=h=>{if(!t)return;if(h.key==="Escape"){h.preventDefault(),n();return}if(h.key!=="Tab")return;const u=o();if(!u)return;const c=Ir(u);if(c.length===0){h.preventDefault(),u.focus({preventScroll:!0});return}const p=c[0],l=c[c.length-1],f=document.activeElement;if(h.shiftKey){(f===p||f===u||!u.contains(f))&&(h.preventDefault(),l.focus({preventScroll:!0}));return}(f===l||!u.contains(f))&&(h.preventDefault(),p.focus({preventScroll:!0}))},r=h=>{if(!t)return;const u=o();u&&h.target instanceof Node&&!u.contains(h.target)&&(Ir(u)[0]??u).focus({preventScroll:!0})};return e.addEventListener("click",h=>{if(!t||!(h.target instanceof Element))return;const u=h.target.closest('[data-close-cv-modal="true"]');u&&e.contains(u)&&n()}),{open:()=>{var c;t||(s=document.activeElement instanceof HTMLElement?document.activeElement:null),t=!0,e.innerHTML=lc(),e.setAttribute("data-modal-open","true"),document.body.classList.add("modal-open"),document.addEventListener("keydown",i),document.addEventListener("focusin",r);const h=e.querySelector(".cv-modal-btn-primary"),u=o();(c=h??u)==null||c.focus({preventScroll:!0})},close:n,isOpen:()=>t}}function Rr(e){const t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="fixed",t.style.top="0",t.style.left="-9999px",t.style.opacity="0",document.body.appendChild(t),t.focus(),t.select(),t.setSelectionRange(0,e.length);let s=!1;try{s=document.execCommand("copy")}catch{s=!1}return document.body.removeChild(t),s}function dc(e,t){const s=e.querySelector(".timeline-toggle-label, .toggle-label, [data-toggle-label], span");if(s){s.textContent=t;return}const o=Array.from(e.childNodes).find(n=>n.nodeType===Node.TEXT_NODE&&(n.nodeValue??"").trim().length>0);if(o&&e.children.length>0){o.nodeValue=`${t} `;return}e.textContent=t}function Tn(e,t,s){return Math.max(t,Math.min(s,e))}function uc(e){const t=window.matchMedia("(pointer: fine)"),s=window.matchMedia("(prefers-reduced-motion: reduce)");if(!t.matches||s.matches)return;const o=new Set([...Array.from(e.querySelectorAll(".cv-action-btn, .chrome-btn")),...Array.from(document.querySelectorAll(".cv-action-btn, .chrome-btn"))]),n=4.5;o.forEach(i=>{let r=null,a=0,d=0,h=0;const u=()=>{if(a=0,!r||r.width===0||r.height===0)return;const p=Tn((d-(r.left+r.width/2))/(r.width/2),-1,1),l=Tn((h-(r.top+r.height/2))/(r.height/2),-1,1),f=Tn(p*n,-5,5),m=Tn(l*n,-5,5);i.style.transform=`translate3d(${f.toFixed(2)}px,${m.toFixed(2)}px,0)`},c=()=>{a!==0&&(window.cancelAnimationFrame(a),a=0),r=null,i.classList.remove("is-magnetic-tracking"),i.style.transitionProperty="",i.style.transform=""};i.addEventListener("mouseenter",()=>{!t.matches||s.matches||(r=i.getBoundingClientRect(),i.classList.add("is-magnetic-tracking"),i.style.transitionProperty="background-color, border-color, color")}),i.addEventListener("mousemove",p=>{if(!t.matches||s.matches){c();return}r||(r=i.getBoundingClientRect(),i.classList.add("is-magnetic-tracking"),i.style.transitionProperty="background-color, border-color, color"),d=p.clientX,h=p.clientY,a===0&&(a=window.requestAnimationFrame(u))},{passive:!0}),i.addEventListener("mouseleave",c),i.addEventListener("blur",c)})}function pc(e,t,s){var f;const o=Array.from(e.querySelectorAll(".copy-email-btn")),n=e.querySelector(".copy-feedback");let i;o.forEach(m=>{m.addEventListener("click",async()=>{const b=m.dataset.email??m.getAttribute("data-email")??"";if(b){if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")try{await navigator.clipboard.writeText(b)}catch{Rr(b)}else Rr(b);n&&(n.hasAttribute("aria-live")||n.setAttribute("aria-live","polite"),n.textContent="Email copied to clipboard",i!==void 0&&window.clearTimeout(i),i=window.setTimeout(()=>{n.textContent="",i=void 0},2400))}})}),Array.from(e.querySelectorAll(".print-cv-btn")).forEach(m=>{m.addEventListener("click",()=>{s?s():window.print()})});const a=Array.from(e.querySelectorAll("[data-timeline-filter]")),d=Array.from(e.querySelectorAll(".timeline-entry"));a.forEach(m=>{m.addEventListener("click",()=>{const b=(m.dataset.timelineFilter??"all").trim().toLowerCase();a.forEach(v=>{const S=v===m;v.setAttribute("aria-pressed",S?"true":"false"),v.classList.toggle("is-active",S)}),d.forEach(v=>{const S=(v.dataset.kind??"").trim().toLowerCase(),w=!(b==="all"||S===b);v.hidden!==w&&(v.hidden=w)})})}),Array.from(e.querySelectorAll(".timeline-toggle")).forEach(m=>{m.addEventListener("click",()=>{const v=!(m.getAttribute("aria-expanded")==="true");m.setAttribute("aria-expanded",String(v));const S=m.getAttribute("aria-controls");if(S){const g=e.querySelector(`#${CSS.escape(S)}`)??document.getElementById(S);g&&(g.hidden=!v)}dc(m,v?"Hide details":"Show details")})});const u=Array.from(e.querySelectorAll("[data-project-filter]")),c=Array.from(e.querySelectorAll(".project-entry")),p=e.querySelector("[data-project-count], [data-projects-count], #project-count, .project-count, .projects-count"),l=((f=p==null?void 0:p.textContent)==null?void 0:f.trim())??"";u.forEach(m=>{m.addEventListener("click",()=>{const b=(m.dataset.projectFilter??"all").trim(),v=b.toLowerCase();u.forEach(g=>{const w=g===m;g.setAttribute("aria-pressed",w?"true":"false"),g.classList.toggle("is-active",w)});let S=0;if(c.forEach(g=>{const w=(g.dataset.category??"").trim(),P=v==="all"||w===b||w.toLowerCase()===v,C=!P;g.hidden!==C&&(g.hidden=C),P&&(S+=1)}),p){const g=c.length,w=S===1?"project":"projects",P=g===1?"project":"projects";p.dataset.count=String(S),/^\d+$/.test(l)?p.textContent=String(S):/\bof\b/i.test(l)?p.textContent=`Showing ${S} of ${g} ${P}`:/^showing\b/i.test(l)?p.textContent=S===g?`Showing ${S} ${w}`:`Showing ${S} of ${g} ${w}`:p.textContent=S===g?`${S} ${w}`:`${S} of ${g} ${w}`}})}),e.addEventListener("click",m=>{const b=m.target;if(!(b instanceof Element))return;const v=b.closest("[data-open-project]");if(!v||!e.contains(v))return;const S=v.dataset.openProject??v.getAttribute("data-open-project");S&&t(S)}),uc(e)}const Vt={tagline:"Machine Learning, Computer Vision & Scalable Systems — MSc Informatics at TUM.",location:"Munich, Germany / Cluj-Napoca, Romania",email:"razvicosma@icloud.com",phonePrintOnly:"+40 724 966 977",githubUrl:"https://github.com/razvicosma",siteUrl:"https://razvicosma.github.io",linkedinUrl:"https://linkedin.com/in/razvicosma"},hc=[{id:"tum-msc",kind:"education",organization:"Technical University of Munich",roleOrDegree:"MSc in Informatics — Machine Learning & Data Analysis",period:"Oct. 2026 – Present",location:"Munich, Germany",logo:"./logos/tum.png",logoAlt:"Technical University of Munich logo",summary:"Graduate studies focused on statistical machine learning, computer vision, and large-scale data analysis.",highlights:["Specializing in Machine Learning and Data Analysis within the Informatics graduate track."],expandedByDefault:!1},{id:"ntt-data",kind:"experience",organization:"NTT DATA Romania",roleOrDegree:"Software Developer",period:"Dec. 2025 – Jun. 2026",location:"Cluj-Napoca, Romania",logo:"./logos/ntt.png",logoAlt:"NTT DATA Romania logo",summary:"Backend-focused software engineering across enterprise REST services and cross-stack training.",highlights:["Built a REST API from scratch using Spring Boot in an Agile team, collaborating via Git and documenting endpoints with Swagger.","Completed intensive hands-on training across the stack, covering Frontend development, QA practices, and Mainframe systems.","Studied enterprise architecture patterns and legacy system workflows prior to transitioning into a specialized backend role."],expandedByDefault:!0},{id:"tu-sofia",kind:"education",organization:"Technical University of Sofia",roleOrDegree:"Blended Intensive Program — AI & Cybersecurity",period:"Nov. 2025",location:"Sofia, Bulgaria",logo:"./logos/sofia.png",logoAlt:"Technical University of Sofia logo",summary:"Intensive European exchange program focused on applied artificial intelligence and security engineering.",highlights:["Earned the Best Project Award for a multicultural BERT-based spam detection model."],expandedByDefault:!1},{id:"bosch-ro",kind:"experience",organization:"Bosch Romania",roleOrDegree:"Software Developer",period:"Aug. 2025 – Oct. 2025",location:"Cluj-Napoca, Romania",logo:"./logos/bosch.png",logoAlt:"Bosch Romania logo",summary:"Data automation, internal web tooling, and operational reliability for distributed manufacturing stations.",highlights:["Authored Python automation scripts to gather and centralize data from distributed stations, reducing processing time by 80%.","Built a Python/Flask application backed by SQL to migrate legacy spreadsheet workflows into a scalable relational database.","Implemented automated endpoint operational monitoring to track equipment health and catch failures before causing downtime."],expandedByDefault:!0},{id:"u-porto",kind:"education",organization:"University of Porto",roleOrDegree:"Erasmus Mobility — BSc CS / BEng Informatics & Computing Engineering",period:"Feb. 2025 – Jul. 2025",location:"Porto, Portugal",logo:"./logos/porto.png",logoAlt:"University of Porto logo",summary:"Semester-long Erasmus+ academic exchange in computer science and informatics engineering.",highlights:["Completed upper-division coursework across computer science, distributed systems, and software engineering."],expandedByDefault:!1},{id:"tucn-beng",kind:"education",organization:"Technical University of Cluj-Napoca",roleOrDegree:"BEng in Computer Science & Information Technology",period:"Oct. 2022 – Jul. 2026",location:"Cluj-Napoca, Romania",logo:"./logos/utcn.png",logoAlt:"Technical University of Cluj-Napoca logo",summary:"Undergraduate engineering degree spanning algorithms, computer architecture, operating systems, and applied AI.",highlights:["Bachelor thesis focused on 3D OCT retinal drusen evolution tracking with ResUNet segmentation and DINOv3 representations."],expandedByDefault:!1}],Ji=[{indexLabel:"01",projectId:"oct-3d-drusen",shortTitle:"3D OCT Drusen Tracking",subtitle:"Thesis · ResUNet + DINOv3",category:"ML & AI"},{indexLabel:"02",projectId:"energy-management-system",shortTitle:"Energy Mgmt System",subtitle:"Microservices · FastAPI + Phi-3",category:"Backend & Full-Stack"},{indexLabel:"03",projectId:"icu-los-predictor",shortTitle:"ICU Length of Stay",subtitle:"MIMIC-III · XGBoost + LIME",category:"ML & AI"},{indexLabel:"04",projectId:"ride-sharing-app",shortTitle:"Ride Sharing Platform",subtitle:"Point Quadtree · Spring + Vaadin",category:"Backend & Full-Stack"},{indexLabel:"05",projectId:"fpga-mmx-embedded",shortTitle:"FPGA MMX & Embedded",subtitle:"VHDL SIMD + C++ Robotics",category:"Systems & Graphics"},{indexLabel:"06",projectId:"tropical-grandprix",shortTitle:"Tropical GrandPrix",subtitle:"C++ · OpenGL + Blender",category:"Systems & Graphics"}],jo=[{id:"oct-3d-drusen",title:"3D OCT Drusen Evolution Tracking",shortTitle:"3D OCT Drusen Tracking",category:"ML & AI",context:"BEng Thesis · Medical Computer Vision",stack:["Python","PyTorch","ResUNet","DINOv3","3D Visualization"],summary:"Deep learning pipeline combining retinal layer/drusen segmentation and 3D reconstruction with a multidimensional viewer to track age-related macular degeneration (AMD) progression across longitudinal OCT scans.",architecture:"Integrates a ResUNet segmentation stage with DINOv3 feature representations and volumetric alignment feeding an interactive multidimensional OCT inspection view.",highlights:["Couples automated segmentation with 3D volumetric reconstruction for longitudinal retinal evaluation.","Provides multidimensional slice and volume inspection to monitor drusen morphology over time."],repoUrl:"https://github.com/razvicosma/OCT-3D-Drusen-Evolution-Tracking",featured:!0},{id:"energy-management-system",title:"Energy Management System",shortTitle:"Energy Management System",category:"Backend & Full-Stack",context:"Distributed Microservices & Local AI",stack:["Python","FastAPI","RabbitMQ","WebSockets","Phi-3","Docker"],summary:"Microservices-based smart energy monitoring platform handling real-time device telemetry, asynchronous message brokering, threshold alerting, and local Phi-3 assistant support.",architecture:"Decoupled FastAPI services communicating over RabbitMQ queues, pushing live consumption alerts via WebSockets and exposing a Phi-3-backed query layer.",highlights:["Asynchronous device telemetry ingestion and decoupled service orchestration through RabbitMQ.","Real-time WebSocket alerting paired with an integrated Phi-3 language model assistant."],repoUrl:"https://github.com/razvicosma/Energy-Management-System",featured:!0},{id:"icu-los-predictor",title:"ICU Length of Stay Predictor",shortTitle:"ICU Length of Stay",category:"ML & AI",context:"Clinical Tabular ML & Explainability",stack:["Python","Jupyter Notebook","XGBoost","LIME","Scikit-learn"],summary:"Explainable machine learning pipeline predicting hospital ICU length of stay for tachycardia patients using clinical records from the MIMIC-III dataset.",architecture:"Data preprocessing and cohort extraction over MIMIC-III feeding gradient-boosted trees (XGBoost) with local surrogate explanations generated via LIME.",highlights:["Models clinical stay duration on MIMIC-III tachycardia cohorts using XGBoost.","Surfaces per-patient feature attributions with LIME to keep predictions interpretable."],repoUrl:"https://github.com/razvicosma/ICU-Length-of-Stay-Prediction",featured:!0},{id:"ride-sharing-app",title:"Ride Sharing Platform",shortTitle:"Ride Sharing Platform",category:"Backend & Full-Stack",context:"Spatial Indexing & Full-Stack Engineering",stack:["Java","Spring Boot","Vaadin","Point Quadtree","JUnit"],summary:"Full-stack ride-sharing platform backed by custom Point Quadtree spatial indexing and driver-passenger matching algorithms.",architecture:"Spring Boot domain and matching services paired with a Vaadin web interface and an in-memory Point Quadtree spatial index verified by JUnit test suites.",highlights:["Implemented a custom Point Quadtree spatial index for fast proximity lookup and rider-driver pairing.","Covered core spatial and matching algorithms with comprehensive JUnit unit tests."],repoUrl:"https://github.com/razvicosma/Ride-Sharing-App",featured:!0},{id:"fpga-mmx-embedded",title:"Hardware, FPGA MMX SIMD & Embedded Systems",shortTitle:"FPGA MMX & Embedded",category:"Systems & Graphics",context:"Digital Hardware & Embedded Control",stack:["VHDL","FPGA","SIMD / MMX","C++","Embedded Sensors"],summary:"Hardware design of an MMX SIMD execution unit mapped to an FPGA for parallel multimedia instructions, alongside processor design and autonomous embedded robotics.",architecture:"Synthesizable VHDL datapath and SIMD ALU pipelines for FPGA targets, complemented by bare-metal C++ firmware for sensor acquisition and closed-loop actuation.",highlights:["Designed and mapped a Multimedia Extension (MMX) SIMD instruction unit onto FPGA hardware in VHDL.","Spans low-level digital logic (16-bit MIPS, hardware calculator) through embedded C++ sensing and robotics."],repoUrl:"https://github.com/razvicosma/Multimedia-Extension-Unit",secondaryLinks:[{label:"16-Bit MIPS",url:"https://github.com/razvicosma/Single-Cycle-16-Bit-MIPS"},{label:"Pocket Calculator",url:"https://github.com/razvicosma/Pocket-Calculator"},{label:"Radar Detector",url:"https://github.com/razvicosma/Radar-Detector"},{label:"Line Follower Robot",url:"https://github.com/razvicosma/Line-Follower-Robot"}],featured:!0},{id:"tropical-grandprix",title:"Tropical GrandPrix Simulation",shortTitle:"Tropical GrandPrix",category:"Systems & Graphics",context:"Real-Time 3D Graphics & Rendering",stack:["C++","OpenGL","GLSL","Blender"],summary:"Interactive 3D racing simulation built from custom OpenGL shaders and Blender assets with dynamic lighting, weather systems, and free camera control.",architecture:"Real-time C++ rendering loop driving Blinn-Phong/dynamic lighting, directional day-night transitions, fog, rain particle passes, and exported Blender meshes.",highlights:["Implements dynamic lighting, rain and fog atmospheric effects, and smooth day-night cycles.","Includes custom Blender 3D track/vehicle modeling and interactive user-controlled camera navigation."],repoUrl:"https://github.com/razvicosma/Tropical-GrandPrix-Simulation",featured:!0},{id:"chat-server-ai",title:"Chat Server App with AI Rooms",shortTitle:"Chat Server · AI Rooms",category:"Backend & Full-Stack",context:"Real-Time Messaging & AI Rooms",stack:["Client-Server Architecture","Real-Time Messaging","AI Rooms"],summary:"Multi-room chat server application enabling real-time user conversations alongside dedicated AI-assisted rooms.",architecture:"Room-oriented server handling concurrent client sessions, channel routing, and automated AI participant responses inside dedicated rooms.",highlights:["Supports concurrent multi-room messaging with seamless switching between human and AI-assisted rooms.","Routes room context cleanly to keep conversational state isolated per channel."]},{id:"apartment-booking-app",title:"Apartment Booking App",shortTitle:"Apartment Booking App",category:"Backend & Full-Stack",context:"Desktop Full-Stack & Relational Data",stack:["Java","JavaFX","PostgreSQL","SQL"],summary:"Desktop property booking platform featuring user accounts, multi-criteria search filters, reservation management, and an administrative dashboard.",architecture:"Layered JavaFX client connected to a normalized PostgreSQL database schema for listings, bookings, and user roles.",highlights:["Supports account authentication, filtered property discovery, and end-to-end reservation workflows.","Includes an administrative dashboard for managing listings and booking records."],repoUrl:"https://github.com/razvicosma/Apartment-booking-app"},{id:"single-cycle-mips",title:"Single-Cycle 16-Bit MIPS Processor",shortTitle:"16-Bit MIPS Processor",category:"Systems & Graphics",context:"Computer Architecture · VHDL",stack:["VHDL","Digital Logic","MIPS Architecture"],summary:"Ground-up hardware implementation of a single-cycle 16-bit MIPS processor architecture.",architecture:"Modular VHDL design integrating instruction memory, register file, control unit, ALU, and data memory within a single-cycle datapath.",highlights:["Implements instruction fetch, decode, execute, memory access, and write-back stages in VHDL."],repoUrl:"https://github.com/razvicosma/Single-Cycle-16-Bit-MIPS"},{id:"pocket-calculator",title:"Hardware Pocket Calculator",shortTitle:"Pocket Calculator (VHDL)",category:"Systems & Graphics",context:"Digital System Design · VHDL",stack:["VHDL","Finite State Machines","Digital Logic"],summary:"Fully functional digital pocket calculator designed and verified entirely at the hardware logic level.",architecture:"Synthesizable VHDL arithmetic unit controlled by a finite-state machine handling operand input, operations, and display output.",highlights:["Built purely at the register-transfer and combinational logic level without software emulation."],repoUrl:"https://github.com/razvicosma/Pocket-Calculator"},{id:"radar-detector",title:"Embedded Radar Detector",shortTitle:"Radar Detector",category:"Systems & Graphics",context:"Embedded Systems · C++",stack:["C++","Embedded Hardware","Signal Acquisition"],summary:"Embedded software project interfacing directly with hardware peripherals to capture and detect radar signals.",architecture:"Low-level C++ firmware sampling sensor inputs and classifying thresholded signal events in real time.",highlights:["Direct hardware-software integration for deterministic radar signal detection."],repoUrl:"https://github.com/razvicosma/Radar-Detector"},{id:"line-follower-robot",title:"Autonomous Line Follower Robot",shortTitle:"Line Follower Robot",category:"Systems & Graphics",context:"Embedded Robotics · C++",stack:["C++","Embedded Control","Sensors"],summary:"Embedded control software enabling an autonomous robot to track and follow curved paths using continuous sensor feedback.",architecture:"Closed-loop C++ motor control translating optical array sensor readings into steering corrections.",highlights:["Real-time path tracking and motor actuation driven by on-board sensor telemetry."],repoUrl:"https://github.com/razvicosma/Line-Follower-Robot"},{id:"polynomial-calculator",title:"Polynomial Calculator",shortTitle:"Polynomial Calculator",category:"Backend & Full-Stack",context:"Desktop Application & Automated Testing",stack:["Java","JavaFX","JUnit"],summary:"Desktop mathematics application for symbolic polynomial operations including arithmetic, differentiation, and integration.",architecture:"Object-oriented polynomial model separated from a JavaFX user interface and backed by an automated JUnit test suite.",highlights:["Supports addition, subtraction, multiplication, division, derivatives, and indefinite integrals.","Validated across edge cases with automated JUnit unit tests."],repoUrl:"https://github.com/razvicosma/Polynomial-calculator"},{id:"public-transit-app",title:"Public Transit App",shortTitle:"Public Transit App",category:"Backend & Full-Stack",context:"Cross-Platform Mobile",stack:["Dart","Flutter"],summary:"Cross-platform mobile application helping commuters inspect public transit schedules and plan routes.",architecture:"Reactive Flutter widget hierarchy in Dart providing schedule browsing and route mapping views.",highlights:["Single-codebase mobile interface built in Dart and Flutter for schedule lookup and route planning."],repoUrl:"https://github.com/razvicosma/Public-Transit-App"},{id:"queue-management-system",title:"Queue Management System",shortTitle:"Queue Management System",category:"Backend & Full-Stack",context:"Concurrent Systems · Java",stack:["Java","Multithreading","Concurrency"],summary:"Multi-threaded Java simulation built to model, dispatch, and optimize real-time customer service queues.",architecture:"Concurrent thread-pool server workers coordinated by a central scheduler logging waiting times and throughput.",highlights:["Simulates concurrent client arrivals and multi-server dispatch strategies using Java threads."],repoUrl:"https://github.com/razvicosma/Queue-Management-System"},{id:"order-management-system",title:"Order Management System",shortTitle:"Order Management System",category:"Backend & Full-Stack",context:"Layered Business Logic · Java",stack:["Java","HTML","SQL"],summary:"Software tool to track, update, and process customer orders, inventory, and billing across their full lifecycle.",architecture:"Modular Java business and data-access layers paired with HTML reporting/views for order processing.",highlights:["Manages client records, inventory stock validation, and end-to-end order lifecycle updates."],repoUrl:"https://github.com/razvicosma/Order-Management-System"}],fc=[{title:"TUM.ai EHL Finale",period:"2026",context:"BMW Group Challenge · Munich",description:"Finalist at the TUM.ai Entrepreneurship Hackathon League for an agentic AI product requirements platform built for the BMW Group challenge."},{title:"AI & Cyber @ TU Sofia — Best Project Award",period:"Nov. 2025",context:"Technical University of Sofia · BIP",description:"Awarded Best Project for building a BERT-based spam detection model in a multicultural engineering team."},{title:"Innovation Labs",period:"Mar. 2024",context:"National Start-Up Accelerator · Romania",description:"Qualified for the national start-up accelerator from a nationwide hackathon, leading product mockups and financial analysis."},{title:"JunctionX Budapest",period:"Nov. 2023",context:"International 48-Hour Hackathon · Budapest",description:"Competed in an international 48-hour engineering hackathon building a rapid software prototype under tight deadlines."},{title:"Cloudflight Coding Contest",period:"38th & 39th Editions",context:"Algorithmic Programming Competition",description:"Competed in the 38th and 39th editions solving timed algorithmic and optimization challenges."},{title:"First Tech Challenge",period:"2018 & 2019 Seasons",context:"Competitive Robotics · National Stage",description:"Reached the national stage across two consecutive seasons in high-school competitive robotics."}],mc=[{organization:"Erasmus Student Network (ESN Cluj-Napoca)",role:"Volunteer",period:"Sept. 2025 – Jul. 2026",description:"Supported incoming international exchange students with academic onboarding, logistics, and community events."},{organization:"NASA Space Apps Challenge Cluj-Napoca",role:"Organizer & Volunteer",period:"Oct. 2025",description:"Co-organized and supported participants during the local Cluj-Napoca edition of the global space and earth-science hackathon."},{organization:"EUT+ Week — TUCN",role:"Event Volunteer",period:"Oct. 2025",description:"Assisted with event coordination and hosting during the European University of Technology alliance week in Cluj-Napoca."}],gc=[{domain:"Languages",items:["Python","Java","C / C++","SQL","VHDL","Dart","TypeScript / JavaScript","HTML / CSS"]},{domain:"ML & Data Science",items:["PyTorch","Transformers (BERT · DINOv3)","ResUNet","XGBoost","Scikit-learn","LIME","LLM Integration (Phi-3)","3D Medical Imaging (OCT)","Jupyter"]},{domain:"Backend & Cloud",items:["Spring Boot","FastAPI","Flask","RabbitMQ","WebSockets","PostgreSQL","REST APIs & Swagger","Vaadin","JavaFX","Flutter","JUnit","Git"]},{domain:"Tools, Hardware & Graphics",items:["OpenGL","Blender","FPGA & Digital Logic","Embedded C++","Docker","Linux","Agile / Scrum","QA & Mainframe Workflows"]}];function vc(e){return jo.find(t=>t.id===e)}const yc=["a[href]","button:not([disabled])","input:not([disabled])","select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(", ");function wo(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function tl(e){try{const t=new URL(e,window.location.origin);return t.protocol==="https:"||t.protocol==="http:"?t.href:null}catch{return null}}function bc(e){if(!e||e.length===0)return"";const t=e.map(s=>{const o=tl(s.url);return o?`<a class="project-modal-secondary-pill" href="${wo(o)}" target="_blank" rel="noopener noreferrer">${wo(s.label)}<span class="sr-only"> (opens in new tab)</span></a>`:""}).filter(Boolean).join("");return t?`
    <div class="project-modal-secondary">
      <span class="project-modal-secondary-label">Linked Hardware &amp; Embedded Repositories</span>
      <div class="project-modal-secondary-list">${t}</div>
    </div>
  `:""}function wc(e){const t=e.repoUrl?tl(e.repoUrl):null,s=t?`<a class="project-modal-repo-btn" href="${wo(t)}" target="_blank" rel="noopener noreferrer"><span>View Repository on GitHub</span><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10L10 4M5 4H10V9" /></svg><span class="sr-only"> (opens in new tab)</span></a>`:'<p class="project-modal-status-note">Private or academic repository — architectural details documented above.</p>',o=bc(e.secondaryLinks);return`
    <section class="project-modal-section project-modal-links" aria-labelledby="modal-links-title">
      <h3 id="modal-links-title" class="project-modal-heading">Verified Links</h3>
      <div class="project-modal-links-body">
        ${s}
        ${o}
      </div>
    </section>
  `}function Sc(e){const t=e.highlights.map(o=>`<li>${wo(o)}</li>`).join(""),s=e.stack.map(o=>`<li class="project-modal-tag">${wo(o)}</li>`).join("");return`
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
          <span class="project-modal-category">${wo(e.category)}</span>
          <span class="project-modal-meta-sep" aria-hidden="true">/</span>
          <span class="project-modal-context">${wo(e.context)}</span>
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

      <h2 id="modal-project-title" class="project-modal-title">${wo(e.title)}</h2>
      <p class="project-modal-summary">${wo(e.summary)}</p>

      <section class="project-modal-section" aria-labelledby="modal-arch-title">
        <h3 id="modal-arch-title" class="project-modal-heading">Architecture &amp; Implementation</h3>
        <p class="project-modal-architecture">${wo(e.architecture)}</p>
      </section>

      <section class="project-modal-section" aria-labelledby="modal-highlights-title">
        <h3 id="modal-highlights-title" class="project-modal-heading">Key Highlights</h3>
        <ul class="project-modal-highlights">${t}</ul>
      </section>

      <section class="project-modal-section" aria-labelledby="modal-stack-title">
        <h3 id="modal-stack-title" class="project-modal-heading">Tech Stack</h3>
        <ul class="project-modal-stack">${s}</ul>
      </section>

      ${wc(e)}
    </div>
  `}function _r(e){return Array.from(e.querySelectorAll(yc)).filter(t=>!t.hasAttribute("disabled")&&t.getAttribute("aria-hidden")!=="true")}function Mc(e){let t=!1,s=null;const o=()=>e.querySelector(".project-modal"),n=()=>{if(!t)return;t=!1,document.removeEventListener("keydown",i),document.removeEventListener("focusin",r),document.body.classList.remove("modal-open"),e.removeAttribute("data-modal-open"),e.innerHTML="";const h=s;s=null,h&&h.isConnected&&h.focus({preventScroll:!0})},i=h=>{if(!t)return;if(h.key==="Escape"){h.preventDefault(),n();return}if(h.key!=="Tab")return;const u=o();if(!u)return;const c=_r(u);if(c.length===0){h.preventDefault(),u.focus({preventScroll:!0});return}const p=c[0],l=c[c.length-1],f=document.activeElement;if(h.shiftKey){(f===p||f===u||!u.contains(f))&&(h.preventDefault(),l.focus({preventScroll:!0}));return}(f===l||!u.contains(f))&&(h.preventDefault(),p.focus({preventScroll:!0}))},r=h=>{if(!t)return;const u=o();u&&h.target instanceof Node&&!u.contains(h.target)&&(_r(u)[0]??u).focus({preventScroll:!0})};return e.addEventListener("click",h=>{if(!t||!(h.target instanceof Element))return;const u=h.target.closest('[data-close-modal="true"]');u&&e.contains(u)&&n()}),{open:h=>{var l;const u=vc(h);if(!u)return;t||(s=document.activeElement instanceof HTMLElement?document.activeElement:null),t=!0,e.innerHTML=Sc(u),e.setAttribute("data-modal-open","true"),document.body.classList.add("modal-open"),document.addEventListener("keydown",i),document.addEventListener("focusin",r);const c=e.querySelector(".modal-close-btn"),p=o();(l=c??p)==null||l.focus({preventScroll:!0})},close:n,isOpen:()=>t}}const Tc=.028,Pc=.026,Dr=.008,Fr=.14,Cc=.014,xc=.035,Lr=.252,Or=.008,bi=.03,Br=.968,Ac=.032;let on=null;function Oe(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function ol(e){return Math.max(0,Math.min(1,e))}function Ho(e){const t=ol(e);return t*t*(3-2*t)}function sl(e){let t=Oe(e.before);t.includes("Răzvan-Claudiu ")&&(t=t.replace("Răzvan-Claudiu ",'<span class="nowrap-phrase">Răzvan-Claudiu</span> '));const s=Oe(e.italic),o=e.after?Oe(e.after):"";return`<span class="reveal-line"><span>${t}<em>${s}</em>${o}</span></span>`}function kc(e){switch(e.id){case"scene-1":return`
        <div class="scroll-cue" aria-hidden="true">
          <span class="scroll-cue-label">Scroll to explore</span>
          <span class="scroll-cue-line"></span>
        </div>
      `;case"scene-2":return`
        <div class="pillar-callouts" aria-label="Core engineering disciplines">
          ${Ka.map(t=>`
              <div class="pillar-callout pillar-callout--${t.side}" data-side="${t.side}">
                <span class="pillar-index">${Oe(t.index)}</span>
                <span class="pillar-title">${Oe(t.title)}</span>
                <span class="pillar-detail">${Oe(t.detail)}</span>
                <span class="pillar-rule" aria-hidden="true"></span>
              </div>
            `).join("")}
        </div>
      `;case"scene-4":return`
        <div class="milestone-callouts" aria-label="Engineering and academic milestones">
          ${Zi.map((t,s)=>`
              <article
                class="milestone-callout milestone-callout--${t.side}"
                data-milestone-index="${s}"
                data-milestone-id="${Oe(t.id)}"
                data-side="${t.side}"
                data-center="${t.progressCenter}"
              >
                <span class="milestone-period">${Oe(t.period)}</span>
                <h3 class="milestone-organization">${Oe(t.organization)}</h3>
                <p class="milestone-role">${Oe(t.role)}</p>
                <p class="milestone-detail">${Oe(t.detail)}</p>
              </article>
            `).join("")}
        </div>
      `;case"scene-6":return`
        <div class="gallery-strip">
          <div class="gallery-strip-list" role="group" aria-label="Selected engineering works">
            ${Ji.map((t,s)=>`
                <button
                  type="button"
                  class="gallery-strip-btn"
                  data-project-id="${Oe(t.projectId)}"
                  data-panel-index="${s}"
                  aria-label="${Oe(`${t.indexLabel} ${t.shortTitle} — ${t.subtitle}. Inspect project`)}"
                >
                  <span class="gallery-tab-index">${Oe(t.indexLabel)}</span>
                  <span class="gallery-strip-title">${Oe(t.shortTitle)}</span>
                </button>
              `).join("")}
          </div>
          <p class="gallery-hint">Select a glass plate or button to inspect architecture</p>
        </div>
      `;case"scene-7":return`
        <div class="recognition-strip" role="list" aria-label="Awards and community recognition">
          ${el.map(t=>`<span class="recognition-item" role="listitem">${Oe(t)}</span>`).join("")}
        </div>
      `;default:return""}}function Ec(){return`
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
  `}function Ic(){return`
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
  `}function Rc(){return`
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
  `}function _c(){return`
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
  `}function Dc(e,t,s){const o=t===0?"h1":"h2",n=t===0,i=e.id==="scene-2"||e.id==="scene-4"||e.id==="scene-6"||e.id==="scene-7",r=`
    <p class="fallback-eyebrow">${Oe(e.chapter)} / ${s} · ${Oe(e.label)}</p>
    <${o} class="fallback-headline">${sl(e.headline)}</${o}>
    <div class="fallback-copy">
      ${e.copy.map(u=>`<p>${Oe(u)}</p>`).join("")}
    </div>
  `;let a="",d="";switch(e.id){case"scene-1":d=`<div class="fallback-visual" aria-hidden="true">${Ec()}</div>`;break;case"scene-2":a=`
        <div class="fallback-pillars" aria-label="Core engineering disciplines">
          ${Ka.map(u=>`
              <div class="fallback-pillar-card">
                <span class="pillar-index">${Oe(u.index)}</span>
                <h3 class="pillar-title">${Oe(u.title)}</h3>
                <p class="pillar-detail">${Oe(u.detail)}</p>
              </div>
            `).join("")}
        </div>
      `;break;case"scene-3":d=`<div class="fallback-visual" aria-hidden="true">${Ic()}</div>`;break;case"scene-4":a=`
        <div class="fallback-milestones" aria-label="Engineering and academic milestones">
          ${Zi.map(u=>`
              <article class="fallback-milestone-card">
                <span class="milestone-period">${Oe(u.period)}</span>
                <h3 class="milestone-organization">${Oe(u.organization)}</h3>
                <p class="milestone-role">${Oe(u.role)}</p>
                <p class="milestone-detail">${Oe(u.detail)}</p>
              </article>
            `).join("")}
        </div>
      `;break;case"scene-5":d=`<div class="fallback-visual" aria-hidden="true">${Rc()}</div>`;break;case"scene-6":a=`
        <div class="fallback-gallery" role="group" aria-label="Selected engineering works">
          ${Ji.map(u=>`
              <button
                type="button"
                class="fallback-project-btn"
                data-project-id="${Oe(u.projectId)}"
                aria-label="${Oe(`${u.indexLabel} ${u.shortTitle} — ${u.subtitle}. Inspect project`)}"
              >
                <span class="fallback-index">${Oe(u.indexLabel)} · ${Oe(u.category)}</span>
                <span class="fallback-project-title">${Oe(u.shortTitle)}</span>
                <span class="fallback-project-subtitle">${Oe(u.subtitle)}</span>
              </button>
            `).join("")}
        </div>
      `;break;case"scene-7":a=`
        <div class="fallback-recognition" role="list" aria-label="Awards and community recognition">
          ${el.map(u=>`<span class="recognition-item" role="listitem">${Oe(u)}</span>`).join("")}
        </div>
        <div class="fallback-visual" aria-hidden="true">${_c()}</div>
      `;break}return`
    <article class="${["fallback-chapter",`fallback-chapter--${Oe(e.id)}`,n?"fallback-chapter--hero":"",i?"fallback-chapter--wide":""].filter(Boolean).join(" ")}" data-scene-index="${t}">
      <div class="fallback-chapter-inner">
        <div class="fallback-meta">
          ${r}
          ${a}
        </div>
        ${d}
      </div>
    </article>
  `}function nl(e){const t=Array.from(e.querySelectorAll(".scene-overlay")),s=t.map(u=>u.querySelector(".scene-copy-anchor")),o=e.querySelector('.scene-overlay--scene-2, [data-scene-id="scene-2"]')??t[1]??null,n=o?Array.from(o.querySelectorAll(".pillar-callout")):[],i=n.map((u,c)=>c),r=n.map((u,c)=>u.classList.contains("pillar-callout--right")||u.dataset.side==="right"||!u.classList.contains("pillar-callout--left")&&c%2===1?12:-12),a=Array.from(e.querySelectorAll(".milestone-callout")),d=a.map((u,c)=>{var l;const p=Number(u.dataset.center);return Number.isFinite(p)?p:((l=Zi[c])==null?void 0:l.progressCenter)??.5}),h=Array.from(e.querySelectorAll(".gallery-strip-btn"));return{hudRoot:e,overlays:t,copyAnchors:s,overlayOpacityStr:new Array(t.length).fill(""),overlayTransformStr:new Array(t.length).fill(""),overlayVisible:new Array(t.length).fill(null),overlayActive:new Array(t.length).fill(null),pillars:n,pillarIndices:i,pillarDirX:r,pillarOpacityStr:new Array(n.length).fill(""),pillarTransformStr:new Array(n.length).fill(""),pillarVisible:new Array(n.length).fill(null),milestones:a,milestoneCenters:d,milestoneOpacityStr:new Array(a.length).fill(""),milestoneVisible:new Array(a.length).fill(null),milestoneTransformStr:new Array(a.length).fill(""),milestoneActive:new Array(a.length).fill(null),galleryBtns:h,chapterIndex:document.getElementById("chapter-index"),chapterName:document.getElementById("chapter-name"),chapterFill:document.getElementById("chapter-fill"),lastProgress:Number.NaN,lastActiveScene:-1,lastIsScene6Active:null,lastChapterFillStr:"",lastPillarsActive:null,lastMilestoneIndex:-1,lastHoveredIndex:-2,lastHudTailOpacity:""}}function Fc(e,t,s,o){const n=String(Ot.length).padStart(2,"0");e.innerHTML=Ot.map((r,a)=>{const d=a===0?"h1":"h2",h=r.eyebrow?Oe(r.eyebrow):`${Oe(r.chapter)} / ${Oe(r.label)}`;return`
      <section
        class="${["scene-overlay",`scene-overlay--${Oe(r.id)}`,a===0?"scene-overlay--hero":"",a===5?"scene-overlay--gallery":"",a===0?"is-active":""].filter(Boolean).join(" ")}"
        data-scene-index="${a}"
        data-scene="${a+1}"
        data-scene-id="${Oe(r.id)}"
        aria-hidden="${a===0?"false":"true"}"
      >
        <div class="scene-copy-anchor">
          <p class="scene-eyebrow">${h}</p>
          <${d} class="scene-headline">${sl(r.headline)}</${d}>
          <div class="scene-copy">
            ${r.copy.map(c=>`<p>${Oe(c)}</p>`).join("")}
          </div>
        </div>
        ${kc(r)}
      </section>
    `}).join(""),t.innerHTML=`
    <div class="fallback-narrative">
      ${Ot.map((r,a)=>Dc(r,a,n)).join("")}
    </div>
  `,on=nl(e),on.galleryBtns.forEach((r,a)=>{var h;const d=r.dataset.projectId??((h=Ji[a])==null?void 0:h.projectId)??"";r.addEventListener("click",()=>{d&&s(d)}),r.addEventListener("mouseenter",()=>{o(a)}),r.addEventListener("focus",()=>{o(a)}),r.addEventListener("mouseleave",()=>{o(-1)}),r.addEventListener("blur",()=>{o(-1)})}),Array.from(t.querySelectorAll(".fallback-project-btn")).forEach(r=>{const a=r.dataset.projectId??"";r.addEventListener("click",()=>{a&&s(a)})}),fs(0,-1)}function fs(e,t=-1){var r,a;if(!on){const d=document.getElementById("film-hud");if(!d)return;on=nl(d)}const s=on,o=Number.isFinite(e)?ol(e):0,n=o!==s.lastProgress,i=t!==s.lastHoveredIndex;if(!(!n&&!i)){if(n){s.lastProgress=o;let d=Ot.length-1;for(let m=0;m<Ot.length;m+=1){const b=Ot[m],v=m===Ot.length-1;if(o>=b.start&&(v?o<=b.end:o<b.end)){d=m;break}}const h=d!==s.lastActiveScene;for(let m=0;m<s.overlays.length;m+=1){const b=s.overlays[m],v=Ot[m];if(!v)continue;const S=m===0,g=m===Ot.length-1,w=S?0:v.start-Dr,P=g?1:v.end+Dr,C=m===d;let M=0,x=0,E=0;o>=w&&o<=P?(M=S?1:Ho((o-w)/Tc),x=g?1:Ho((P-o)/Pc),E=Math.min(M,x)):o<w?(M=0,x=1):(M=1,x=0);const A=E===0?"0":E===1?"1":E.toFixed(3);A!==s.overlayOpacityStr[m]&&(b.style.opacity=A,s.overlayOpacityStr[m]=A);const D=s.overlayVisible[m],_=E>.005;_!==D&&(b.style.visibility=_?"visible":"hidden",s.overlayVisible[m]=_);const B=s.copyAnchors[m];if(B&&(_||D!==!1)){const Q=(1-M)*20,re=(1-x)*-14,ue=Q+re,ne=Math.abs(ue)<.05?0:ue,te=.985+.015*E,ie=`translate3d(0, ${ne.toFixed(1)}px, 0) scale(${te.toFixed(4)})`;ie!==s.overlayTransformStr[m]&&(B.style.transform=ie,s.overlayTransformStr[m]=ie)}C!==s.overlayActive[m]&&(b.classList.toggle("is-active",C),b.setAttribute("aria-hidden",C?"false":"true"),b.style.pointerEvents=C?"":"none",s.overlayActive[m]=C)}if(h){const m=d===5;if(m!==s.lastIsScene6Active){for(let v=0;v<s.galleryBtns.length;v+=1)s.galleryBtns[v].tabIndex=m?0:-1;s.lastIsScene6Active=m}const b=Ot[d];b&&(s.chapterIndex&&(s.chapterIndex.textContent=`${b.chapter} / ${String(Ot.length).padStart(2,"0")}`),s.chapterName&&(s.chapterName.textContent=b.label)),s.lastActiveScene=d}if(s.chapterFill){const m=`scaleX(${o.toFixed(4)})`;m!==s.lastChapterFillStr&&(s.chapterFill.style.transform=m,s.lastChapterFillStr=m)}if(s.pillars.length>0){const m=s.pillarIndices[s.pillarIndices.length-1]??0,b=Fr,v=Lr+m*Or+bi;if(o>=b&&o<=v){for(let g=0;g<s.pillars.length;g+=1){const w=s.pillars[g],P=s.pillarIndices[g],C=s.pillarDirX[g],M=Fr+P*Cc,x=Lr+P*Or+bi;let E=0;if(o>=M&&o<=x){const re=Ho((o-M)/xc),ue=Ho((x-o)/bi);E=Math.min(re,ue)}const A=E===0?"0":E===1?"1":E.toFixed(3);A!==s.pillarOpacityStr[g]&&(w.style.opacity=A,s.pillarOpacityStr[g]=A);const D=E>.005;D!==s.pillarVisible[g]&&(w.style.visibility=D?"visible":"hidden",s.pillarVisible[g]=D);const _=(1-E)*C,B=(1-E)*10,Q=`translate3d(${(Math.abs(_)<.05?0:_).toFixed(1)}px, ${(Math.abs(B)<.05?0:B).toFixed(1)}px, 0)`;Q!==s.pillarTransformStr[g]&&(w.style.transform=Q,s.pillarTransformStr[g]=Q)}s.lastPillarsActive=!0}else if(s.lastPillarsActive!==!1){for(let g=0;g<s.pillars.length;g+=1){const w=s.pillars[g],P=s.pillarDirX[g];s.pillarOpacityStr[g]!=="0"&&(w.style.opacity="0",s.pillarOpacityStr[g]="0"),s.pillarVisible[g]!==!1&&(w.style.visibility="hidden",s.pillarVisible[g]=!1);const C=`translate3d(${P.toFixed(1)}px, 10.0px, 0)`;s.pillarTransformStr[g]!==C&&(w.style.transform=C,s.pillarTransformStr[g]=C)}s.lastPillarsActive=!1}}const u=((r=Ot[3])==null?void 0:r.start)??.46,c=((a=Ot[3])==null?void 0:a.end)??.61,p=o>=u&&o<=c;let l=-1;if(p&&s.milestones.length>0){for(let b=0;b<s.milestones.length;b+=1){const v=s.milestoneCenters[b],S=b>0?s.milestoneCenters[b-1]:u,g=b<s.milestoneCenters.length-1?s.milestoneCenters[b+1]:c,w=b===0?u+.006:(S+v)*.5,P=b===s.milestoneCenters.length-1?c-.006:(v+g)*.5;let C=0;if(o>=w&&o<=P){const _=Ho((o-w)/.012),B=Ho((P-o)/.012);C=Math.min(_,B)}const M=s.milestones[b],x=C>.005;x&&(l=b);const E=C===0?"0":C===1?"1":C.toFixed(3);E!==s.milestoneOpacityStr[b]&&(M.style.opacity=E,s.milestoneOpacityStr[b]=E),x!==s.milestoneVisible[b]&&(M.style.visibility=x?"visible":"hidden",s.milestoneVisible[b]=x);const A=(1-C)*12,D=`translate3d(0, ${(Math.abs(A)<.05?0:A).toFixed(1)}px, 0)`;D!==s.milestoneTransformStr[b]&&(M.style.transform=D,s.milestoneTransformStr[b]=D),x!==s.milestoneActive[b]&&(M.classList.toggle("is-active",x),s.milestoneActive[b]=x)}s.lastMilestoneIndex=l}else if(s.lastMilestoneIndex!==-2){const m="translate3d(0, 12.0px, 0)";for(let b=0;b<s.milestones.length;b+=1){const v=s.milestones[b];s.milestoneOpacityStr[b]!=="0"&&(v.style.opacity="0",s.milestoneOpacityStr[b]="0"),s.milestoneVisible[b]!==!1&&(v.style.visibility="hidden",s.milestoneVisible[b]=!1),s.milestoneTransformStr[b]!==m&&(v.style.transform=m,s.milestoneTransformStr[b]=m),s.milestoneActive[b]!==!1&&(v.classList.remove("is-active"),s.milestoneActive[b]=!1)}s.lastMilestoneIndex=-2}const f=o>Br?(1-Ho((o-Br)/Ac)).toFixed(3):"";f!==s.lastHudTailOpacity&&(s.hudRoot.style.opacity=f,s.lastHudTailOpacity=f)}if(i){for(let d=0;d<s.galleryBtns.length;d+=1)s.galleryBtns[d].classList.toggle("is-hovered",d===t);s.lastHoveredIndex=t}}}const Lc=["ML & AI","Backend & Full-Stack","Systems & Graphics"];function ke(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Go(e){const t=e.trim();if(!t)return null;if(t.startsWith("./")||t.startsWith("/"))return t;try{const s=new URL(t);return s.protocol==="https:"||s.protocol==="http:"||s.protocol==="mailto:"?s.href:null}catch{return null}}function Yn(e){return e.replace(/^https?:\/\//i,"").replace(/\/+$/,"")}function Oc(){const e=ke(Vt.email),t=ke(Go(Vt.githubUrl)??"#"),s=ke(Go(Vt.linkedinUrl)??"#"),o=ke(Go(Vt.siteUrl)??"#"),n=ke(Yn(Vt.githubUrl)),i=ke(Yn(Vt.siteUrl)),r=ke(Yn(Vt.linkedinUrl));return`
    <header class="cv-header">
      <p class="cv-eyebrow">Curriculum Vitae · Engineering &amp; Research</p>
      <h1 class="cv-name">Răzvan-Claudiu <em>Cosma</em></h1>
      <p class="cv-tagline">${ke(Vt.tagline)}</p>
      <p class="cv-location">${ke(Vt.location)}</p>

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
          Download CV
        </button>
      </div>

      <div class="cv-print-meta print-only" aria-label="Direct contact details">
        <a href="mailto:${e}">${e}</a>
        <span class="tabular-nums">${ke(Vt.phonePrintOnly)}</span>
        <a href="${o}">${i}</a>
        <a href="${t}">${n}</a>
        <a href="${s}">${r}</a>
      </div>
    </header>
  `}function Bc(e){const t=ke(e.id),s=ke(e.kind),o=ke(Go(e.logo)??""),n=!!e.expandedByDefault,i=e.kind==="experience"?"Experience":"Education",r=e.highlights.map(a=>`<li>${ke(a)}</li>`).join("");return`
    <article class="timeline-entry" data-kind="${s}" data-timeline-id="${t}">
      <div class="timeline-entry-header">
        <div class="timeline-identity">
          <div class="logo-badge">
            <img
              class="timeline-logo"
              src="${o}"
              alt="${ke(e.logoAlt)}"
              width="32"
              height="32"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div class="timeline-heading-group">
            <div class="timeline-org-row">
              <h3 class="timeline-org">${ke(e.organization)}</h3>
              <span class="timeline-kind-tag">${i}</span>
            </div>
            <p class="timeline-role">${ke(e.roleOrDegree)}</p>
          </div>
        </div>
        <div class="timeline-meta">
          <time class="timeline-period tabular-nums">${ke(e.period)}</time>
          <span class="timeline-location">${ke(e.location)}</span>
        </div>
      </div>

      <p class="timeline-summary">${ke(e.summary)}</p>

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
  `}function Nc(){return`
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
        ${hc.map(Bc).join("")}
      </div>
    </section>
  `}function Gc(e){if(!e||e.length===0)return"";const t=e.map(s=>{const o=Go(s.url);if(!o)return"";const n=ke(o);return`
        <span class="project-secondary-item">
          <a
            class="project-secondary-chip"
            href="${n}"
            target="_blank"
            rel="noopener noreferrer"
          >
            ${ke(s.label)}<span class="sr-only"> (opens in new tab)</span>
          </a>
          <span class="project-url print-only-inline">${n}</span>
        </span>
      `}).filter(Boolean).join("");return t?`<div class="project-secondary-links" aria-label="Related repositories">${t}</div>`:""}function Uc(e){const t=ke(e.id),s=ke(e.category),o=e.repoUrl?Go(e.repoUrl):null,n=e.stack.map(u=>`<li class="stack-tag">${ke(u)}</li>`).join(""),i=e.highlights.map(u=>`<li>${ke(u)}</li>`).join(""),r=o?`
      <a
        class="project-repo-link"
        href="${ke(o)}"
        target="_blank"
        rel="noopener noreferrer"
      >
        GitHub Repository<span class="sr-only"> (opens in new tab)</span>
      </a>
    `:'<span class="repo-private-tag">Private / Local Repository</span>',a=o?`<span class="project-url print-only">${ke(o)}</span>`:"",d=e.featured?`
      <button
        type="button"
        class="project-inspect-btn"
        data-open-project="${t}"
      >
        Inspect Architecture
      </button>
    `:"",h=Gc(e.secondaryLinks);return`
    <article
      class="project-entry${e.featured?" is-featured":""}"
      data-category="${s}"
      data-project-id="${t}"
    >
      <div class="project-entry-header">
        <div class="project-meta">
          <span class="project-category">${s}</span>
          <span class="project-context">${ke(e.context)}</span>
        </div>
        <h3 class="project-title">${ke(e.title)}</h3>
      </div>

      <ul class="project-stack" aria-label="Technology stack">
        ${n}
      </ul>

      <div class="project-spec">
        <div class="project-spec-row">
          <span class="spec-label">Built</span>
          <p class="project-summary spec-value">${ke(e.summary)}</p>
        </div>
        <div class="project-spec-row">
          <span class="spec-label">Architecture</span>
          <p class="project-architecture spec-value">${ke(e.architecture)}</p>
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
        ${h}
      </footer>
    </article>
  `}function zc(){const e=Lc.map(n=>{const i=ke(n);return`
      <button
        type="button"
        class="filter-btn"
        data-project-filter="${i}"
        aria-pressed="false"
      >
        ${i}
      </button>
    `}).join(""),t=jo.map(Uc).join(""),s=jo.filter(n=>n.featured).length,o=jo.length-s;return`
    <section id="cv-projects" class="cv-section" aria-labelledby="cv-projects-heading">
      <div class="cv-section-header">
        <div class="cv-section-heading-group">
          <span class="cv-section-index tabular-nums" aria-hidden="true">02</span>
          <h2 id="cv-projects-heading" class="section-heading">Selected &amp; Complete Projects</h2>
          <span class="projects-count tabular-nums" aria-live="polite">
            Showing ${jo.length} of ${jo.length} projects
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
            All (${jo.length})
          </button>
          ${e}
        </div>
      </div>

      <div class="projects-archive">
        ${t}
      </div>
    </section>
  `}function $c(e){return`
    <article class="award-entry">
      <div class="recognition-entry-header">
        <h4 class="award-title">${ke(e.title)}</h4>
        <span class="award-period tabular-nums">${ke(e.period)}</span>
      </div>
      <p class="award-context">${ke(e.context)}</p>
      <p class="award-description">${ke(e.description)}</p>
    </article>
  `}function Hc(e){return`
    <article class="volunteering-entry">
      <div class="recognition-entry-header">
        <h4 class="volunteering-title">${ke(e.organization)}</h4>
        <span class="volunteering-period tabular-nums">${ke(e.period)}</span>
      </div>
      <p class="volunteering-role">${ke(e.role)}</p>
      <p class="volunteering-description">${ke(e.description)}</p>
    </article>
  `}function Xc(){const e=fc.map($c).join(""),t=mc.map(Hc).join("");return`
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
  `}function Yc(e){const t=e.items.map(s=>`<li class="skill-item">${ke(s)}</li>`).join("");return`
    <article class="skill-group">
      <h3 class="skill-domain">${ke(e.domain)}</h3>
      <ul class="skill-list">
        ${t}
      </ul>
    </article>
  `}function Wc(){return`
    <section id="cv-skills" class="cv-section" aria-labelledby="cv-skills-heading">
      <div class="cv-section-header">
        <div class="cv-section-heading-group">
          <span class="cv-section-index tabular-nums" aria-hidden="true">04</span>
          <h2 id="cv-skills-heading" class="section-heading">Technical Skills</h2>
        </div>
      </div>

      <div class="skills-matrix">
        ${gc.map(Yc).join("")}
      </div>
    </section>
  `}function Vc(){const e=ke(Vt.email),t=ke(Go(Vt.githubUrl)??"#"),s=ke(Go(Vt.linkedinUrl)??"#"),o=ke(Yn(Vt.siteUrl));return`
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
  `}function jc(e){e.innerHTML=`
    <div class="cv-container">
      ${Oc()}
      ${Nc()}
      ${zc()}
      ${Xc()}
      ${Wc()}
      ${Vc()}
    </div>
  `}const il={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Es{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const qc=new fl(-1,1,1,-1,0,1);class Qc extends zo{constructor(){super(),this.setAttribute("position",new jn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new jn([0,2,0,0,2,0],2))}}const Zc=new Qc;class Ki{constructor(t){this._mesh=new pe(Zc,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,qc)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Jc extends Es{constructor(t,s){super(),this.textureID=s!==void 0?s:"tDiffuse",t instanceof xt?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=qn.clone(t.uniforms),this.material=new xt({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Ki(this.material)}render(t,s,o){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=o.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(s),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Nr extends Es{constructor(t,s){super(),this.scene=t,this.camera=s,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,s,o){const n=t.getContext(),i=t.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),i.buffers.stencil.setFunc(n.ALWAYS,r,4294967295),i.buffers.stencil.setClear(a),i.buffers.stencil.setLocked(!0),t.setRenderTarget(o),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(s),this.clear&&t.clear(),t.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(n.EQUAL,1,4294967295),i.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),i.buffers.stencil.setLocked(!0)}}class Kc extends Es{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class e0{constructor(t,s){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),s===void 0){const o=t.getSize(new G);this._width=o.width,this._height=o.height,s=new On(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Bn}),s.texture.name="EffectComposer.rt1"}else this._width=s.width,this._height=s.height;this.renderTarget1=s,this.renderTarget2=s.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Jc(il),this.copyPass.material.blending=ml,this.clock=new gl}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,s){this.passes.splice(s,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const s=this.passes.indexOf(t);s!==-1&&this.passes.splice(s,1)}isLastEnabledPass(t){for(let s=t+1;s<this.passes.length;s++)if(this.passes[s].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const s=this.renderer.getRenderTarget();let o=!1;for(let n=0,i=this.passes.length;n<i;n++){const r=this.passes[n];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,o),r.needsSwap){if(o){const a=this.renderer.getContext(),d=this.renderer.state.buffers.stencil;d.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),d.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Nr!==void 0&&(r instanceof Nr?o=!0:r instanceof Kc&&(o=!1))}}this.renderer.setRenderTarget(s)}reset(t){if(t===void 0){const s=this.renderer.getSize(new G);this._pixelRatio=this.renderer.getPixelRatio(),this._width=s.width,this._height=s.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,s){this._width=t,this._height=s;const o=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(o,n),this.renderTarget2.setSize(o,n);for(let i=0;i<this.passes.length;i++)this.passes[i].setSize(o,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const t0={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class o0 extends Es{constructor(){super();const t=t0;this.uniforms=qn.clone(t.uniforms),this.material=new vl({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Ki(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,s,o){this.uniforms.tDiffuse.value=o.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},wa.getTransfer(this._outputColorSpace)===yl&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===bl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===wl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Sl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Sa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ml?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Tl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Pl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(s),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class s0 extends Es{constructor(t,s,o=null,n=null,i=null){super(),this.scene=t,this.camera=s,this.overrideMaterial=o,this.clearColor=n,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new N}render(t,s,o){const n=t.autoClear;t.autoClear=!1;let i,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(i=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:o),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=n}}const n0={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new N(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ks extends Es{constructor(t,s,o,n){super(),this.strength=s!==void 0?s:1,this.radius=o,this.threshold=n,this.resolution=t!==void 0?new G(t.x,t.y):new G(256,256),this.clearColor=new N(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new On(i,r,{type:Bn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const p=new On(i,r,{type:Bn});p.texture.name="UnrealBloomPass.h"+c,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);const l=new On(i,r,{type:Bn});l.texture.name="UnrealBloomPass.v"+c,l.texture.generateMipmaps=!1,this.renderTargetsVertical.push(l),i=Math.round(i/2),r=Math.round(r/2)}const a=n0;this.highPassUniforms=qn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new xt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const d=[3,5,7,9,11];i=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(d[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new G(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=s,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new ot(1,1,1),new ot(1,1,1),new ot(1,1,1),new ot(1,1,1),new ot(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=il;this.copyUniforms=qn.clone(u.uniforms),this.blendMaterial=new xt({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:So,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new N,this.oldClearAlpha=1,this.basic=new Qn,this.fsQuad=new Ki(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,s){let o=Math.round(t/2),n=Math.round(s/2);this.renderTargetBright.setSize(o,n);for(let i=0;i<this.nMips;i++)this.renderTargetsHorizontal[i].setSize(o,n),this.renderTargetsVertical[i].setSize(o,n),this.separableBlurMaterials[i].uniforms.invSize.value=new G(1/o,1/n),o=Math.round(o/2),n=Math.round(n/2)}render(t,s,o,n,i){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),i&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=o.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=o.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let d=0;d<this.nMips;d++)this.fsQuad.material=this.separableBlurMaterials[d],this.separableBlurMaterials[d].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[d].uniforms.direction.value=ks.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[d]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[d].uniforms.colorTexture.value=this.renderTargetsHorizontal[d].texture,this.separableBlurMaterials[d].uniforms.direction.value=ks.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[d]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[d];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,i&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(o),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeparableBlurMaterial(t){const s=[];for(let o=0;o<t;o++)s.push(.39894*Math.exp(-.5*o*o/(t*t))/t);return new xt({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new G(.5,.5)},direction:{value:new G(.5,.5)},gaussianCoefficients:{value:s}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new xt({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}ks.BlurDirectionX=new G(1,0);ks.BlurDirectionY=new G(0,1);function sn(e){return Math.max(0,Math.min(1,e))}function wi(e,t,s){const o=sn((s-e)/(t-e));return o*o*o*(o*(o*6-15)+10)}function yo(e,t,s){return e+(t-e)*s}function i0(e){const s=sn(e)*3,o=Math.min(2,Math.floor(s)),n=s-o,i=n*n*(3-2*n);return o+yo(n,i,.72)}function r0(e){const t=[],s=[],o=[],n=Y=>(t.push(Y),Y),i=Y=>(s.push(Y),Y),r=Y=>(s.push(Y),o.push(Y),Y),a=new mt;a.name="ChronometerRingAssembly",a.visible=!1;const d=new mt;a.add(d);const h=new mt;d.add(h);const u=new mt;d.add(u);const c=new mt;d.add(c);const p=new mt;c.add(p);const l=new mt;c.add(l);const f=[new G(1.66,-.14),new G(1.74,-.14),new G(1.78,-.1),new G(1.98,-.1),new G(2.02,-.18),new G(2.11,-.18),new G(2.15,-.13),new G(2.15,-.03),new G(2.12,-.015),new G(2.12,.015),new G(2.15,.03),new G(2.15,.13),new G(2.11,.18),new G(2.02,.18),new G(1.98,.09),new G(1.78,.09),new G(1.74,.15),new G(1.66,.15),new G(1.66,-.14)],m=n(new nn(f,56)),b=r(new _e({color:2105396,metalness:.92,roughness:.32,normalMap:e.brushedNormal,normalScale:new G(.12,.12),roughnessMap:e.brushedRoughness,transparent:!0,depthWrite:!0,opacity:1})),v=new pe(m,b);v.rotation.x=Math.PI*.5,u.add(v);const S=n(new Ao(1.72,.012,10,56)),g=r(new _e({color:7231183,emissive:new N("#6E56CF"),emissiveIntensity:.45,metalness:.8,roughness:.22,transparent:!0,depthWrite:!0,opacity:1})),w=new pe(S,g);w.position.z=.155,u.add(w);const P=[new G(1.36,-.075),new G(1.64,-.075),new G(1.67,-.045),new G(1.67,.045),new G(1.64,.085),new G(1.4,.085),new G(1.35,.05),new G(1.35,-.05),new G(1.36,-.075)],C=n(new nn(P,56)),M=i(new Zn({color:2760788,emissive:new N("#6E56CF"),emissiveIntensity:.14,roughness:.12,metalness:.1,clearcoat:1,clearcoatRoughness:.08,ior:1.5,reflectivity:.9,envMapIntensity:1.45,transparent:!0,depthWrite:!1,opacity:.56})),x=new pe(C,M);x.rotation.x=Math.PI*.5,u.add(x);const E=60,A=E-4,D=n(new io(1,1,1)),_=r(new _e({color:16777215,metalness:.86,roughness:.24,transparent:!0,depthWrite:!0,opacity:1})),B=new Qt(D,_,A),Q=new es,re=new N("#ECEAF4"),ue=new N("#34324D"),ne=1.88;let te=0;for(let Y=0;Y<E;Y++){if(Y%15===0)continue;const de=Y/E*Math.PI*2,Me=Y%5===0,We=Me?.135:.075,ce=Me?.022:.011,be=Me?.036:.022,Qe=Math.sin(de),I=Math.cos(de);Q.position.set(Qe*ne,I*ne,.112),Q.rotation.set(0,0,-de),Q.scale.set(ce,We,be),Q.updateMatrix(),B.setMatrixAt(te,Q.matrix),B.setColorAt(te,Me?re:ue),te++}B.instanceMatrix.needsUpdate=!0,B.instanceColor&&(B.instanceColor.needsUpdate=!0),B.matrixAutoUpdate=!1,B.updateMatrix(),u.add(B);const ie=n(new fo(.06,.025,.05,8)),y=n(new fo(.092,.112,.055,12)),me=[],Le=[],F=2.045;for(let Y=0;Y<4;Y++){const de=Y*Math.PI*.5,Me=Math.sin(de)*F,We=Math.cos(de)*F,ce=new pe(y,b);ce.position.set(Me,We,.175),ce.rotation.x=Math.PI*.5,ce.rotation.y=de,u.add(ce);const be=r(new _e({color:new N("#9B87F5"),emissive:new N("#9B87F5"),emissiveIntensity:.35,metalness:.24,roughness:.14,flatShading:!0,transparent:!0,depthWrite:!0,opacity:1}));me.push(be);const Qe=new pe(ie,be);Qe.position.set(Me,We,.205),Qe.rotation.order="ZXY",Qe.rotation.set(-Math.PI*.5,0,-de),Qe.scale.set(.92,1,1.28),u.add(Qe),Le.push(Qe)}const Z=n(new Cl(.032,.21,4)),J=r(new _e({color:15526644,emissive:new N("#C4B5FD"),emissiveIntensity:.55,metalness:.85,roughness:.18,flatShading:!0,transparent:!0,depthWrite:!0,opacity:1})),we=new pe(Z,J);we.position.set(0,2.27,.19),we.rotation.set(0,Math.PI*.25,Math.PI),h.add(we);const j=n(new Ao(1.24,.026,12,56)),Se=r(new _e({color:2499645,metalness:.9,roughness:.28,normalMap:e.brushedNormal,normalScale:new G(.12,.12),transparent:!0,depthWrite:!0,opacity:1})),ve=new pe(j,Se);c.add(ve);const ze=n(new fo(.88,.92,.04,40)),W=r(new _e({color:1184290,metalness:.85,roughness:.38,normalMap:e.brushedNormal,normalScale:new G(.08,.08),transparent:!0,depthWrite:!0,opacity:1})),$=new pe(ze,W);$.rotation.x=Math.PI*.5,$.position.z=-.08,p.add($);const q=n(new Ao(.62,.008,8,40)),he=n(new Ao(.34,.007,8,32)),ye=i(new _e({color:10328757,emissive:new N("#6E56CF"),emissiveIntensity:.24,metalness:.85,roughness:.28,transparent:!0,depthWrite:!1,opacity:.72})),X=new pe(q,ye);X.position.z=-.056,p.add(X);const T=new pe(he,ye);T.position.z=-.038,p.add(T);const O=n(new io(.008,.22,.008));for(let Y=0;Y<4;Y++){const de=Y*Math.PI*.5,Me=new pe(O,ye);Me.position.set(Math.sin(de)*.29,Math.cos(de)*.29,-.047),Me.rotation.z=-de,p.add(Me)}const ge=n(new xl(.115,20,14)),$e=r(new _e({color:2957148,emissive:new N("#6E56CF"),emissiveIntensity:.26,metalness:.82,roughness:.18,transparent:!0,depthWrite:!0,opacity:1})),L=new pe(ge,$e);L.position.z=-.048,L.scale.set(1,1,.42),p.add(L);const De=n(new Ao(.125,.014,10,32)),Ye=new pe(De,b);Ye.position.z=-.048,p.add(Ye);const Xe=n(new Ao(1.04,.015,10,48,Math.PI*1.35)),fe=r(new _e({color:10192885,emissive:new N("#6E56CF"),emissiveIntensity:.55,metalness:.72,roughness:.2,transparent:!0,depthWrite:!0,opacity:1})),Je=new pe(Xe,fe);l.add(Je);const V=n(new fo(.006,.016,.18,6)),xe=new pe(V,Se);xe.rotation.z=Math.PI*.5,xe.position.set(-1.31,0,0),c.add(xe);const Pe=new pe(V,Se);Pe.rotation.z=-Math.PI*.5,Pe.position.set(1.31,0,0),c.add(Pe);const Ce=n(new fo(.003,.014,.24,4)),Fe=new pe(Ce,fe);Fe.position.set(0,1.13,0),Fe.rotation.set(0,Math.PI*.25,Math.PI),c.add(Fe);const le=new pe(Ce,fe);le.position.set(0,-1.13,0),le.rotation.set(0,Math.PI*.25,0),c.add(le);const it=new N("#9B87F5"),Re=new N("#C4B5FD"),Ke=new N;let et=-1,at=null;const ut=[-1,-1,-1,-1];function se(Y,de,Me,We){const ce=Y>=.44&&Y<.648;if(a.visible=ce,!ce)return;const be=wi(.44,.478,Y),Qe=be,I=wi(.588,.648,Y),H=1-wi(.598,.646,Y),K=sn(Qe*H),R=sn((Y-.47)/(.6-.47)),ee=i0(R),z=ee*Math.PI*.5,ae=(1-be)*-.75,Ze=I*.65;u.rotation.z=z+ae+Ze,c.rotation.z=-z*.45-ae*.5,c.rotation.x=Math.sin(R*Math.PI*2+de*.35)*.16*(1-I*.7),c.rotation.y=Math.cos(R*Math.PI*2+de*.28)*.2*(1-I*.7),p.rotation.z=-z*.15-de*.06,l.rotation.z=z*.28+de*.12;const Ee=yo(-.08,-Math.PI*.42,I),Ae=1-I*.65;d.rotation.x=Ee+Me.smoothY*.14*Ae,d.rotation.y=Me.smoothX*.2*Ae,d.rotation.z=-Me.smoothX*.05*Ae;const He=We?.56:.8,je=yo(.62,1,be),tt=yo(1,1.18,I),Ve=He*je*tt;a.scale.setScalar(Ve);const Rt=We?0:yo(0,.42,I),qe=We?yo(.7,.64,I):yo(.08,.18,I),yt=yo(-.35,0,be)+yo(0,-.2,I);a.position.set(Rt,qe,yt);const bt=K>=.995,Ie=bt?1:K,gt=Math.abs(Ie-et)>1e-4;if(bt!==at){for(const wt of o)wt.depthWrite=bt;at=bt}gt&&(b.opacity=Ie,g.opacity=Ie,g.emissiveIntensity=.45*Ie,M.opacity=.56*Ie,M.emissiveIntensity=.14*Ie,_.opacity=Ie,J.opacity=Ie,J.emissiveIntensity=.55*Ie,Se.opacity=Ie,W.opacity=Ie,ye.opacity=.72*Ie,ye.emissiveIntensity=.24*Ie,$e.opacity=Ie,$e.emissiveIntensity=.26*Ie,fe.opacity=Ie,fe.emissiveIntensity=.55*Ie,et=Ie);const vt=.14+.04*Math.sin(de*2.6);for(let wt=0;wt<4;wt++){const mo=Math.abs(ee-wt),ct=sn(1-mo*1.45),st=Math.abs(ct-ut[wt])>1e-4;if(ct===0&&!st&&!gt)continue;const Tt=me[wt],Co=Le[wt];if((st||gt)&&(Ke.copy(it).lerp(Re,ct),Tt.color.copy(Ke),Tt.emissive.copy(Ke),Tt.emissiveIntensity=yo(.35,.95,ct)*Ie,Tt.opacity=Ie,ut[wt]=ct),ct>0||st){const go=1+ct*vt;Co.scale.set(.92*go,1*go,1.28*go)}}}function lt(){for(const Y of t)Y.dispose();for(const Y of s)Y.dispose()}return{group:a,update:se,dispose:lt}}function ms(e,t=!1){const s=e[0].index!==null,o=new Set(Object.keys(e[0].attributes)),n=new Set(Object.keys(e[0].morphAttributes)),i={},r={},a=e[0].morphTargetsRelative,d=new zo;let h=0;for(let u=0;u<e.length;++u){const c=e[u];let p=0;if(s!==(c.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const l in c.attributes){if(!o.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+l+'" attribute exists among all geometries, or in none of them.'),null;i[l]===void 0&&(i[l]=[]),i[l].push(c.attributes[l]),p++}if(p!==o.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==c.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const l in c.morphAttributes){if(!n.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;r[l]===void 0&&(r[l]=[]),r[l].push(c.morphAttributes[l])}if(t){let l;if(s)l=c.index.count;else if(c.attributes.position!==void 0)l=c.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;d.addGroup(h,l,u),h+=l}}if(s){let u=0;const c=[];for(let p=0;p<e.length;++p){const l=e[p].index;for(let f=0;f<l.count;++f)c.push(l.getX(f)+u);u+=e[p].attributes.position.count}d.setIndex(c)}for(const u in i){const c=Gr(i[u]);if(!c)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;d.setAttribute(u,c)}for(const u in r){const c=r[u][0].length;if(c===0)break;d.morphAttributes=d.morphAttributes||{},d.morphAttributes[u]=[];for(let p=0;p<c;++p){const l=[];for(let m=0;m<r[u].length;++m)l.push(r[u][m][p]);const f=Gr(l);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;d.morphAttributes[u].push(f)}}return d}function Gr(e){let t,s,o,n=-1,i=0;for(let h=0;h<e.length;++h){const u=e[h];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(s===void 0&&(s=u.itemSize),s!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(o===void 0&&(o=u.normalized),o!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=u.gpuType),n!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;i+=u.count*s}const r=new t(i),a=new At(r,s,o);let d=0;for(let h=0;h<e.length;++h){const u=e[h];if(u.isInterleavedBufferAttribute){const c=d/s;for(let p=0,l=u.count;p<l;p++)for(let f=0;f<s;f++){const m=u.getComponent(p,f);a.setComponent(p+c,f,m)}}else r.set(u.array,d);d+=u.count*s}return n!==void 0&&(a.gpuType=n),a}const Si=["oct-3d-drusen","energy-management-system","icu-los-predictor","ride-sharing-app","fpga-mmx-embedded","tropical-grandprix"],vo=1.65,as=1.18,Xo=1.82,Ur=.58,a0=.78,l0=.28,Mi=.72,c0=.768,zr=.768,$r=.816,d0=.775,u0=.815,p0=.874,Ti=.935,ls=new N(460557),h0=new N(1381414),Hr=new N(7038863),f0=new N(11973329),m0=new N(10192885),g0=new N(2499899);function ai(e){return e<0?0:e>1?1:e}function pt(e,t,s){return e+(t-e)*s}function Do(e,t,s){const o=ai((s-e)/(t-e));return o*o*(3-2*o)}function Pi(e,t,s){const o=ai((s-e)/(t-e));return o*o*o*(o*(o*6-15)+10)}function Ts(e,t){const s=e.attributes.position;for(let o=0;o<s.count;o++){const n=s.getX(o),i=s.getY(o),r=s.getZ(o),a=n/t,d=t+r;s.setXYZ(o,d*Math.sin(a),i,d*Math.cos(a)-t)}s.needsUpdate=!0,e.computeVertexNormals(),e.computeBoundingBox(),e.computeBoundingSphere()}function Xr(e,t,s,o,n,i,r){const a=new io(e,t,s,12,2,2),d=a.attributes.position,h=t*.5,u=s*.5;for(let c=0;c<d.count;c++){let p=d.getY(c);const l=d.getZ(c);Math.abs(l)>u*.85&&Math.abs(p)>h*.85&&(p-=Math.sign(p)*o),d.setY(c,p+n),d.setZ(c,l+i)}return d.needsUpdate=!0,Ts(a,r),a}function Yr(e,t,s,o,n,i,r){const a=new io(e,t,s,2,1,2),d=a.attributes.position,h=e*.5,u=s*.5;for(let c=0;c<d.count;c++){let p=d.getX(c);const l=d.getZ(c);Math.abs(l)>u*.85&&Math.abs(p)>h*.85&&(p-=Math.sign(p)*o),d.setX(c,p+n),d.setZ(c,l+i)}return d.needsUpdate=!0,Ts(a,r),a}function Wr(e,t,s){const o=new Po,n=.14,i=.018;o.moveTo(-n,-i),o.lineTo(n,-i),o.lineTo(n*.82,i),o.lineTo(-n*.82,i),o.closePath();const r=new It(o,{depth:.048,bevelEnabled:!0,bevelThickness:.006,bevelSize:.006,bevelSegments:2,curveSegments:2});return r.translate(0,e,t-.024),Ts(r,s),r}function v0(){const t=new fo(.72,.75,2.04,96,24,!0),s=t.attributes.position;for(let o=0;o<s.count;o++){const n=s.getX(o),i=s.getY(o),r=s.getZ(o),a=Math.hypot(n,r);if(a<.001)continue;const d=Math.atan2(r,n),h=ai((i+2.04*.5)/2.04),u=Do(0,.09,h)*(1-Do(.91,1,h)),c=.018*Math.sin(h*Math.PI),p=.5+.5*Math.cos(d*24),l=.046*Math.pow(p,1.15)*u,m=(a+c-l)/a;s.setX(o,n*m),s.setZ(o,r*m)}return s.needsUpdate=!0,t.computeVertexNormals(),t}function Vr(e){if(e){const a=[[0,0],[1.3,0],[1.34,.018],[1.34,.052],[1.29,.066],[1.24,.066],[1.24,.133],[1.18,.147],[1.08,.147],[1.08,.217],[1,.2345],[.92,.2345],[.92,.294],[.86,.3115],[0,.3115]].map(([h,u])=>new G(h,1.4865-u)).reverse(),d=new nn(a,48);return d.computeVertexNormals(),d}const s=[[0,0],[1.38,0],[1.38,.075],[1.32,.095],[1.24,.095],[1.24,.19],[1.18,.21],[1.08,.21],[1.08,.31],[1,.335],[.92,.335],[.92,.42],[.86,.445],[0,.445]].map(([n,i])=>new G(n,-1.62+i)),o=new nn(s,48);return o.computeVertexNormals(),o}function y0(e){const t=new mt;t.name="gallery-column-assembly",t.visible=!1;const s=[],o=[],n=L=>(s.push(L),L),i=L=>(o.push(L),L),r=new mt;r.name="gallery-column-core",t.add(r);const a=i(new _e({color:1381414,metalness:.82,roughness:.25,normalMap:e.brushedNormal,normalScale:new G(.42,.42),roughnessMap:e.brushedRoughness,transparent:!1,depthWrite:!0})),d=i(new _e({color:7038863,emissive:3683930,emissiveIntensity:.26,metalness:.82,roughness:.24,normalMap:e.brushedNormal,normalScale:new G(.3,.3),transparent:!1,depthWrite:!0})),h=i(new _e({color:7038863,emissive:3683930,emissiveIntensity:.26,metalness:.82,roughness:.24,normalMap:e.brushedNormal,normalScale:new G(.3,.3),transparent:!1,depthWrite:!0})),u=i(new _e({color:11973329,emissive:5196659,emissiveIntensity:.24,metalness:.88,roughness:.18,normalMap:e.brushedNormal,normalScale:new G(.22,.22),transparent:!1,depthWrite:!0})),c=i(new _e({color:1578028,emissive:7231183,emissiveIntensity:.2,roughness:.09,metalness:.18,envMapIntensity:1.35,transparent:!0,opacity:.38,depthWrite:!1})),p=i(new _e({color:10192885,emissive:7231183,emissiveIntensity:.5,roughness:.2,metalness:.1,transparent:!1,depthWrite:!0})),l=v0(),f=Vr(!1),m=Vr(!0),b=n(ms([l,f,m],!1));l.dispose(),f.dispose(),m.dispose(),b.computeBoundingBox(),b.computeBoundingSphere();const v=new pe(b,a);v.name="column-fluted-obsidian",r.add(v);const S=new Ao(1.242,.013,8,48);S.rotateX(Math.PI*.5);const g=new Ao(.925,.012,8,48);g.rotateX(Math.PI*.5);const w=[S.clone().translate(0,-1.43,0),g.clone().translate(0,-1.2,0),g.clone().translate(0,1.192,0),S.clone().translate(0,1.353,0)];S.dispose(),g.dispose();const P=n(ms(w,!1));for(const L of w)L.dispose();P.computeBoundingBox(),P.computeBoundingSphere();const C=new pe(P,h);C.name="column-trim-rings",r.add(C);const M=n(new Ao(1.322,.0085,8,48));M.rotateX(Math.PI*.5),M.translate(0,1.477,0),M.computeBoundingBox(),M.computeBoundingSphere();const x=new pe(M,u);x.name="column-top-chamfer-ring",r.add(x);const E=n(new fo(.84,.86,2.38,48,1,!0)),A=new pe(E,c);A.name="column-smoked-glass-core",r.add(A);const D=n(new fo(.18,.18,2.48,24,1)),_=new pe(D,p);_.name="column-amethyst-light-rod",r.add(_);const B=new mt;B.name="gallery-panels-group",t.add(B);const Q=n(new Fo(as,Xo,12,1));Q.translate(0,0,.008),Ts(Q,vo);const re=n(new io(as+.04,Xo+.04,.036,12,1,1));re.translate(0,0,-.015),Ts(re,vo);const ue=Xr(as+.088,.038,.064,.008,Xo*.5+.019,-.01,vo),ne=Xr(as+.088,.038,.064,.008,-.929,-.01,vo),te=Yr(.038,Xo,.064,.008,-.615,-.01,vo),ie=Yr(.038,Xo,.064,.008,as*.5+.025,-.01,vo),y=n(ms([ue,ne,te,ie],!1));ue.dispose(),ne.dispose(),te.dispose(),ie.dispose(),y.computeBoundingBox(),y.computeBoundingSphere();const me=Wr(Xo*.5+.034,-.014,vo),Le=Wr(-.9440000000000001,-.014,vo),F=n(ms([me,Le],!1));me.dispose(),Le.dispose(),F.computeBoundingBox(),F.computeBoundingSphere();const Z=new io(as-.06,.008,.012,12,1,1);Z.translate(0,0,.014),Ts(Z,vo);const J=Xo*.5-.002,we=Z.clone().translate(0,J,0),j=Z.clone().translate(0,-J,0);Z.dispose();const Se=n(ms([we,j],!1));we.dispose(),j.dispose(),Se.computeBoundingBox(),Se.computeBoundingSphere();const ve=i(new _e({color:921375,emissive:1578028,emissiveIntensity:.24,roughness:.12,metalness:.2,envMapIntensity:1.3,transparent:!0,opacity:.92,depthWrite:!1})),ze=i(new _e({color:2499899,metalness:.88,roughness:.28,normalMap:e.brushedNormal,normalScale:new G(.35,.35),roughnessMap:e.brushedRoughness,transparent:!1,depthWrite:!0})),W=new Qt(y,ze,Si.length);W.name="gallery-panel-frames",W.instanceMatrix.setUsage(no),W.frustumCulled=!1,B.add(W);const $=new Qt(F,d,Si.length);$.name="gallery-panel-clasps",$.instanceMatrix.setUsage(no),$.frustumCulled=!1,B.add($);const q=Si.map((L,De)=>{const Ye=new mt;Ye.name=`gallery-monolith-${L}`,B.add(Ye);const Xe=e.panelTextures[L]??null,fe=i(new _e({map:Xe,emissiveMap:Xe,emissive:new N(16777215),emissiveIntensity:Ur,roughness:.28,metalness:.08,transparent:!0,opacity:1})),Je=i(new _e({color:10328757,emissive:7231183,emissiveIntensity:.24,metalness:.85,roughness:.22,transparent:!0,opacity:1})),V=new pe(Q,fe);V.name=`gallery-panel-${L}`,V.userData={projectId:L,panelIndex:De},Ye.add(V);const xe=new pe(re,ve);xe.name=`gallery-backing-${L}`,Ye.add(xe);const Pe=new pe(Se,Je);Pe.name=`gallery-fillets-${L}`,Ye.add(Pe);const Ce=(De-2.5)*(Math.PI/3);return{root:Ye,frontMesh:V,frontMat:fe,accentMat:Je,cylAngle:Ce,hoverAmount:0}}),he=q.map(L=>L.frontMesh);let ye=-1,X=null;function T(){return he}function O(L){ye=L}function ge(L,De,Ye,Xe){if(L<Mi||L>Ti){t.visible=!1,X=De;return}t.visible=!0;const fe=X===null?.016:Math.min(Math.max(De-X,.001),.05);X=De;const Je=Pi(Mi,c0,L),V=Pi(Mi,.754,L),xe=Do(zr,$r,L),Pe=1-Do(d0,u0,L),Ce=Do(p0,Ti,L),Fe=1-Pi(.898,Ti,L),le=V*Fe,it=Math.sin(ai((L-.88)/.05)*Math.PI),Re=Do(.79,.825,L)*(1-Do(.874,.902,L)),Ke=pt(-Math.PI*1.15,0,Je),et=pt(-3.6,0,Je),at=Xe?.72:1,ut=pt(1,.24,xe),se=le*ut*Pe,lt=at*pt(1,.76,xe)*pt(.55,1,Pe);r.visible=se>.002,r.position.set(0,et-Ce*1.15,pt(0,-2.55,xe)),r.rotation.y=Ke+De*.08*(1-xe*.5),r.scale.set(lt,lt*pt(1,.08,Ce),lt),a.color.copy(ls).lerp(h0,se),a.envMapIntensity=se;const Y=le*pt(1,.45,xe)*Pe;h.color.copy(ls).lerp(Hr,Y),h.envMapIntensity=Y,h.emissiveIntensity=.26*Y,u.color.copy(ls).lerp(f0,Y),u.envMapIntensity=Y,u.emissiveIntensity=.24*Y,c.opacity=.38*le*pt(1,.35,xe)*Pe,c.emissiveIntensity=(.2+.04*Math.sin(De*1.8))*pt(1,.3,xe)*Pe;const de=le*pt(1,.22,xe)*Pe;p.color.copy(ls).lerp(m0,de),p.envMapIntensity=de,p.emissiveIntensity=(.5+.05*Math.sin(De*2.1))*pt(1,.25,xe)*Pe,d.color.copy(ls).lerp(Hr,le),d.envMapIntensity=le,d.emissiveIntensity=.26*le,ve.opacity=.92*le,ze.color.copy(ls).lerp(g0,le),ze.envMapIntensity=le;const Me=1-Math.exp(-10*fe);for(let ce=0;ce<q.length;ce++){const be=q[ce],I=ce===ye?1:0;be.hoverAmount=pt(be.hoverAmount,I,Me);const H=.005*Math.abs(ce-2.5),K=Do(zr+H,$r+H,L),R=be.cylAngle+Ke,ee=vo*at,z=ee*Math.sin(R),ae=et,Ze=ee*Math.cos(R),Ee=R;let Ae,He,je,tt,Ve;if(Xe){const Zt=ce%2,Gt=Math.floor(ce/2),Wt=Zt===0?-.5:.5;Ae=Wt*1.48,He=Gt===0?1.88:Gt===1?.82:-.24,je=-.18-Math.abs(Wt)*.18,tt=-Wt*.08,Ve=.58}else{const Zt=(ce-2.5)/2.5;Ae=Zt*2.65,He=.58,je=-Math.abs(Zt)*.42,tt=-Zt*.22,Ve=.84}const Rt=Math.sin(K*Math.PI)*(Xe?.35:.65);let qe=pt(z,Ae,K),yt=pt(ae,He,K),bt=pt(Ze,je,K)+Rt;const Ie=pt(Ee,tt,K),gt=Math.sin(De*.95+ce*.85)*.018*K*(1-Ce);yt+=gt;const vt=l0*be.hoverAmount*Re;qe+=Math.sin(Ie)*vt,bt+=Math.cos(Ie)*vt;const wt=Xe?.14:-.1,mo=0,ct=Xe?(ce-2.5)/2.5*1.55:Ae*.92;qe=pt(qe,ct,Ce),yt=pt(yt,wt,Ce),bt=pt(bt,mo,Ce);const st=pt(at,Ve,K),Tt=st*pt(1,1.05,Ce),Co=st*pt(1,.018,Ce),go=st*pt(1,.28,Ce);be.root.position.set(qe,yt,bt),be.root.rotation.set(0,pt(Ie,0,Ce),0),be.root.scale.set(Tt,Co,go),be.root.updateMatrix(),W.setMatrixAt(ce,be.root.matrix),$.setMatrixAt(ce,be.root.matrix),be.frontMat.opacity=le,be.frontMat.depthWrite=le>.45,be.frontMat.emissiveIntensity=pt(Ur,a0,be.hoverAmount*Re)*le,be.accentMat.opacity=le,be.accentMat.emissiveIntensity=pt(.24,.82,be.hoverAmount*Re)*le+it*.95}W.instanceMatrix.needsUpdate=!0,$.instanceMatrix.needsUpdate=!0;const We=(Ye.active?1:.45)*(1-Ce);t.rotation.y=Ye.smoothX*.052*We,t.rotation.x=-Ye.smoothY*.03*We}function $e(){W.dispose(),$.dispose();for(const L of s)L.dispose();for(const L of o)L.dispose()}return{group:t,update:ge,dispose:$e,getInteractiveMeshes:T,setHoveredIndex:O}}const Ds=7,Fs=96,jr=new N("#090912");function ln(e){return Math.max(0,Math.min(1,e))}function Pn(e,t,s){const o=ln((s-e)/(t-e));return o*o*o*(o*(o*6-15)+10)}function qr(e){return e>=1?1:1-Math.pow(2,-10*e)}function b0(){const t=new Po;t.moveTo(-5.65,-.058),t.lineTo(-4.15,.012),t.lineTo(-1.85,.052),t.lineTo(0,.072),t.lineTo(1.85,.052),t.lineTo(4.15,.012),t.lineTo(5.65,-.058),t.lineTo(5.25,-.155),t.lineTo(2.4,-.21),t.lineTo(0,-.24),t.lineTo(-2.4,-.21),t.lineTo(-5.25,-.155),t.closePath();const s=new It(t,{depth:1.16,bevelEnabled:!0,bevelThickness:.065,bevelSize:.055,bevelOffset:0,bevelSegments:2,curveSegments:12});s.translate(0,0,-.58);const o=s.getAttribute("uv");if(o){for(let n=0;n<o.count;n++)o.setXY(n,o.getX(n)*.24,o.getY(n)*.24);o.needsUpdate=!0}return s.computeVertexNormals(),s}function w0(){const e=new Po;e.moveTo(-.134,0),e.lineTo(-.11,.98),e.lineTo(.112,.78),e.lineTo(.134,0),e.closePath();const t=new It(e,{depth:.2,bevelEnabled:!0,bevelThickness:.022,bevelSize:.018,bevelOffset:0,bevelSegments:2});t.translate(0,0,-.1),t.rotateY(-Math.PI/2);const s=t.getAttribute("position");for(let o=0;o<s.count;o++){const n=s.getX(o),i=s.getY(o)+.016,r=s.getZ(o),a=ln((r+.15)/.3),d=ln(i),h=(1-a*.2)*(1-d*.16);s.setXYZ(o,n*h,i,r)}return s.needsUpdate=!0,t.computeVertexNormals(),t}function S0(){const e=new fo(.0095,.011,.74,8,2,!1);e.scale(1,1,.65);const t=e.getAttribute("position");for(let s=0;s<t.count;s++){const o=t.getY(s)+.4,n=ln((o-.03)/.74),i=Nn.lerp(.152,.131,n);t.setY(s,o),t.setZ(s,t.getZ(s)+i)}return t.needsUpdate=!0,e.computeVertexNormals(),e}function M0(e){const t=new mt;t.name="HorizonAssembly",t.visible=!1;const s=new mt;t.add(s);const o=b0(),n=new _e({color:new N(1447208),emissive:new N(591892),emissiveIntensity:.12,metalness:.88,roughness:.19,normalMap:e.brushedNormal,normalScale:new G(.18,.18),roughnessMap:e.brushedRoughness,envMapIntensity:1.55}),i=n.color.clone(),r=n.envMapIntensity,a=new pe(o,n);a.castShadow=!1,a.receiveShadow=!1,s.add(a);const d=new io(7.2,.045,.42),h=new _e({color:new N("#17152c"),metalness:.86,roughness:.34,envMapIntensity:1.05}),u=new pe(d,h);u.position.set(0,-.24,-.02),s.add(u);const c=new Fo(60,40);c.rotateX(-Math.PI/2);const p={uOpacity:{value:.96}},l=new xt({uniforms:p,vertexShader:`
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
    `,transparent:!0,depthWrite:!1}),f=new pe(c,l);f.position.set(0,-.02,.45),f.receiveShadow=!1,s.add(f);const m={uIntensity:{value:0},uTickStep:{value:2.95/3},uTint:{value:new N("#9B87F5")},uDeepTint:{value:new N("#6E56CF")}},b=new Fo(24,10);b.rotateX(-Math.PI/2);const v=new xt({uniforms:m,transparent:!0,depthWrite:!1,blending:So,vertexShader:`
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
    `}),S=new pe(b,v);S.position.set(0,-.017,.92),s.add(S);const g={uIntensity:{value:0},uTickStep:{value:2.95/3},uTopColor:{value:new N("#9B87F5")},uBottomColor:{value:new N("#6E56CF")}},w=new Fo(18,4.2);w.rotateX(-Math.PI/2);const P=new xt({uniforms:g,transparent:!0,depthWrite:!1,blending:So,vertexShader:`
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
    `}),C=new pe(w,P);C.position.set(0,-.014,.88),s.add(C);const M=new Ma([new ot(-5.5,.025,.1),new ot(-4.15,.084,.1),new ot(-1.85,.124,.1),new ot(0,.145,.1),new ot(1.85,.124,.1),new ot(4.15,.084,.1),new ot(5.5,.025,.1)],!1,"catmullrom",.5),x=new ki(M,40,.017,8,!1),E={uIntensity:{value:0},uOpacity:{value:.42},uEdgeColor:{value:new N("#6E56CF")},uMidColor:{value:new N("#9B87F5")},uCoreColor:{value:new N("#C4B5FD")}},A=new xt({uniforms:E,transparent:!0,depthWrite:!1,blending:So,vertexShader:`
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
    `}),D=new pe(x,A);s.add(D);const _=new ki(M,40,.0075,8,!1),B=new _e({color:new N(12891645),emissive:new N(9139445),emissiveIntensity:.78,metalness:.35,roughness:.14}),Q=new pe(_,B);s.add(Q);const re=w0(),ue=new _e({color:new N(1775922),emissive:new N(723224),emissiveIntensity:.14,metalness:.88,roughness:.18,normalMap:e.brushedNormal,normalScale:new G(.18,.18),envMapIntensity:1.65}),ne=ue.color.clone(),te=ue.envMapIntensity,ie=new Qt(re,ue,Ds);ie.instanceMatrix.setUsage(no),ie.castShadow=!1,ie.receiveShadow=!1,s.add(ie);const y=new io(.32,.055,.36),me=new _e({color:new N(2630982),metalness:.88,roughness:.26,envMapIntensity:1.5}),Le=new Qt(y,me,Ds);Le.instanceMatrix.setUsage(no),s.add(Le);const F=S0(),Z=new _e({color:new N(12891645),emissive:new N(10192885),emissiveIntensity:.62,metalness:.25,roughness:.22}),J=new Qt(F,Z,Ds);J.instanceMatrix.setUsage(no),s.add(J);const we=new Fo(.24,1);we.translate(0,.5,0),we.rotateY(Math.PI);const j={uIntensity:{value:0},uColor:{value:new N("#8B74F5")}},Se=new xt({uniforms:j,transparent:!0,depthWrite:!1,blending:So,vertexShader:`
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
    `}),ve=new Qt(we,Se,Ds);ve.instanceMatrix.setUsage(no),s.add(ve);const ze=[-3.6,-2.4,-1.2,0,1.2,2.4,3.6],W=[.72,.86,1.02,1.18,1.02,.86,.72],$=new es,q=new es;q.rotation.order="YXZ";let he=-1,ye=null;const X=new Float32Array(Fs*3),T=new Float32Array(Fs),O=new Float32Array(Fs),ge=new Float32Array(Fs*3),$e=[new N("#9B87F5"),new N("#C4B5FD"),new N("#9D9AB5")],L=V=>{const xe=Math.sin(V*12.9898+78.233)*43758.5453;return xe-Math.floor(xe)};for(let V=0;V<Fs;V++){const xe=L(V*3+1),Pe=L(V*3+2),Ce=L(V*3+3);let Fe=(xe-.5)*11.6;const le=Pe*2.2-.35,it=(Ce-.5)*3.4-.4;Fe<-1.8&&le>.9&&(Fe=Math.abs(Fe)),X[V*3]=Fe,X[V*3+1]=le,X[V*3+2]=it,T[V]=L(V+101)*Math.PI*2,O[V]=.045+L(V+211)*.055;const Re=$e[V%$e.length];ge[V*3]=Re.r,ge[V*3+1]=Re.g,ge[V*3+2]=Re.b}const De=new zo;De.setAttribute("position",new At(X,3)),De.setAttribute("color",new At(ge,3)),De.setAttribute("aPhase",new At(T,1)),De.setAttribute("aSpeed",new At(O,1));const Ye=typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1,Xe={uTime:{value:0},uOpacity:{value:0},uPointScale:{value:38*Ye},uParticleMap:{value:e.particle}},fe=new xt({uniforms:Xe,transparent:!0,depthWrite:!1,blending:So,vertexShader:`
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
    `}),Je=new ni(De,fe);return t.add(Je),{group:t,update(V,xe,Pe,Ce){if(V<.88){t.visible=!1;return}t.visible=!0;const Fe=Pn(.88,.932,V),le=qr(Fe),it=Pn(.935,1,V),Re=1-Pn(.975,1,V)*.25,Ke=Math.sin(ln((V-.88)/.05)*Math.PI),et=Ce?.46:1,at=Ce?.52:1,ut=.94+.06*le;s.scale.setScalar(et*ut);const se=at*Nn.lerp(.42,1,le);a.scale.set(se,1,1),u.scale.set(se,1,1),D.scale.set(se,1,1),Q.scale.set(se,1,1),S.scale.set(se,1,1),C.scale.set(se,1,1);const lt=Ce?.14:-.1-it*.04,Y=Ce?Nn.lerp(.52,.4,le):Nn.lerp(.34,.24,le)-it*.015,de=.035*(1-it*.35),Me=Pe.smoothX*de,We=Y+Pe.smoothY*(de*.55);s.position.set(0,lt,0),s.rotation.set(We,Me,0),n.color.copy(jr).lerp(i,Fe),n.envMapIntensity=r*Fe,n.emissiveIntensity=.12*Fe*Re,ue.color.copy(jr).lerp(ne,Fe),ue.envMapIntensity=te*Fe,p.uOpacity.value=.96*Fe*Re,f.visible=p.uOpacity.value>.002;const ce=.94+Math.sin(xe*1.15)*.06,be=Fe*ce*Re,Qe=be*.78;E.uIntensity.value=be+Ke*.65,E.uOpacity.value=.42*Fe*Re,D.visible=E.uOpacity.value>.002,m.uIntensity.value=Qe,S.visible=Qe>.002,g.uIntensity.value=Qe,C.visible=Qe>.002,j.uIntensity.value=be,ve.visible=be>.002,B.emissiveIntensity=Fe*.78*ce*Re+Ke*.65,Z.emissiveIntensity=Fe*.62*ce*Re,ue.emissiveIntensity=.14*(.65+.35*Fe)*Re;const I=Ce?.92:2.95/3.6,H=1.2*I;m.uTickStep.value=H,g.uTickStep.value=H;const K=Math.min(V,.965);if(Math.abs(K-he)>1e-5||Ce!==ye){he=K,ye=Ce;const ee=.32;for(let z=0;z<Ds;z++){const ae=ze[z]*at*I,Ee=Math.abs(ze[z])/3.6*.35,Ae=Pn(.9+Ee*.022,.952+Ee*.018,V),He=qr(Ae),je=W[z]*Math.max(.001,He);$.position.set(ae,0,-.02),$.rotation.set(0,ee,0),$.scale.set(1,je,1),$.updateMatrix(),ie.setMatrixAt(z,$.matrix),J.setMatrixAt(z,$.matrix),$.position.set(ae,.018,-.02),$.rotation.set(0,ee,0),$.scale.set(1,Math.max(.001,He),1),$.updateMatrix(),Le.setMatrixAt(z,$.matrix),q.position.set(ae,-.012,.56),q.rotation.set(Math.PI/2,ee,0),q.scale.set(1,je*.9,1),q.updateMatrix(),ve.setMatrixAt(z,q.matrix)}ie.instanceMatrix.needsUpdate=!0,Le.instanceMatrix.needsUpdate=!0,J.instanceMatrix.needsUpdate=!0,ve.instanceMatrix.needsUpdate=!0}const R=Fe*.32*Re;Xe.uTime.value=xe,Xe.uOpacity.value=R,Je.visible=R>.002,Je.position.x=Pe.smoothX*.18,Je.position.y=Pe.smoothY*.08},dispose(){o.dispose(),n.dispose(),d.dispose(),h.dispose(),c.dispose(),l.dispose(),b.dispose(),v.dispose(),w.dispose(),P.dispose(),x.dispose(),A.dispose(),_.dispose(),B.dispose(),re.dispose(),ue.dispose(),y.dispose(),me.dispose(),F.dispose(),Z.dispose(),we.dispose(),Se.dispose(),De.dispose(),fe.dispose()}}}const Qr=2400,Kt=18,Zr=[-1.36,-.768,-.059,.65,1.36];function er(e){return e<0?0:e>1?1:e}function Ci(e,t,s){const o=er((s-e)/(t-e));return o*o*(3-2*o)}function Cn(e,t,s){const o=er((s-e)/(t-e));return o*o*o*(o*(o*6-15)+10)}function T0(e){let t=e>>>0;return()=>{t=t+1831565813|0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function tr(e){const t=e.attributes.position,s=e.attributes.uv;if(!(!t||!s)){for(let o=0;o<t.count;o++){const n=t.getX(o),i=t.getY(o),r=t.getZ(o);s.setXY(o,(n+r)*.25,i*.25)}s.needsUpdate=!0}}function P0(e){const t=[[.03,-1.78],[.34,-1.78],[.54,-1.56],[.54,-.96],[.46,-.82],[.46,-.46],[.56,-.32],[.56,.34],[.46,.48],[.46,.84],[.54,.98],[.54,1.54],[.24,1.78],[.03,1.78],[.03,.88],[.18,.72],[.18,-.72],[.03,-.88]],s=e===1?t:t.slice().reverse().map(([n,i])=>[-n,i]),o=new Po;o.moveTo(s[0][0],s[0][1]);for(let n=1;n<s.length;n++)o.lineTo(s[n][0],s[n][1]);return o.closePath(),o}function Jr(e){const t=P0(e),s=new It(t,{depth:.46,bevelEnabled:!0,bevelThickness:.14,bevelSize:.085,bevelSegments:2,curveSegments:8});if(s.translate(0,0,-.23),s.computeBoundingBox(),s.boundingBox){const o=s.boundingBox.max.y-s.boundingBox.min.y;if(o>0){const i=3.8/o;s.scale(1,i,1)}}return tr(s),s}function C0(){const t=new Po;for(let o=0;o<6;o++){const n=o/6*Math.PI*2+Math.PI/6,i=Math.cos(n)*.36,r=Math.sin(n)*.36;o===0?t.moveTo(i,r):t.lineTo(i,r)}t.closePath();const s=new It(t,{depth:2.32,bevelEnabled:!0,bevelThickness:.14,bevelSize:.065,bevelSegments:3,curveSegments:1});return s.translate(0,0,-1.16),s.rotateX(Math.PI/2),s}function Kr(e,t,s,o){const n=e+(t-e)*.55,i=Math.min(.025,s*.32),r=[new G(e+i,-s),new G(n,-s),new G(n,-s*.62),new G(t-i,-s*.62),new G(t,-s*.62+i)],a=t+.014,d=.008;o?r.push(new G(t,-s*.24),new G(t-.032,-s*.15),new G(t-.032,s*.15),new G(t,s*.24)):r.push(new G(t,-s*.22),new G(a,-s*.22+d),new G(a,s*.22-d),new G(t,s*.22)),r.push(new G(t,s*.62-i),new G(t-i,s*.62),new G(n,s*.62),new G(n,s),new G(e+i,s),new G(e,s-i),new G(e,-s+i),new G(e+i,-s));const h=new nn(r,40);return tr(h),h}function x0(){const e=new Po;e.moveTo(-.2,-.075),e.lineTo(.16,-.075),e.lineTo(.23,-.02),e.lineTo(.23,.02),e.lineTo(.16,.075),e.lineTo(-.2,.075),e.lineTo(-.24,.032),e.lineTo(-.24,-.032),e.closePath();const t=new It(e,{depth:.022,bevelEnabled:!0,bevelThickness:.004,bevelSize:.008,bevelSegments:1,curveSegments:1});return t.translate(0,0,-.011),t.rotateX(Math.PI/2),tr(t),t}function A0(e,t){const s=[];let o=0;const n=new ot,i=new ot,r=new ot,a=new ot,d=new ot,h=new ot;for(const g of e){const w=g.geometry.attributes.position;if(!w)continue;const P=g.geometry.index,C=Math.floor(P?P.count/3:w.count/3);for(let M=0;M<C;M++){const x=P?P.getX(M*3):M*3,E=P?P.getX(M*3+1):M*3+1,A=P?P.getX(M*3+2):M*3+2;n.fromBufferAttribute(w,x).applyMatrix4(g.baseMatrix),i.fromBufferAttribute(w,E).applyMatrix4(g.baseMatrix),r.fromBufferAttribute(w,A).applyMatrix4(g.baseMatrix),a.subVectors(i,n),d.subVectors(r,n),h.crossVectors(a,d);const D=h.length()*.5*g.weight;D<=1e-7||(h.normalize(),o+=D,s.push({ax:n.x,ay:n.y,az:n.z,bx:i.x,by:i.y,bz:i.z,cx:r.x,cy:r.y,cz:r.z,nx:h.x,ny:h.y,nz:h.z,ex:g.explodeOffset.x,ey:g.explodeOffset.y,ez:g.explodeOffset.z,cumArea:o}))}}const u=new Float32Array(t*3),c=new Float32Array(t*3),p=new Float32Array(t*3),l=new Float32Array(t*3),f=new Float32Array(t*3),m=T0(10192885),b=new ot,v=new Al(.35,-.46,0,"XYZ");for(let g=0;g<t;g++){const w=m()*o;let P=0,C=s.length-1;for(;P<C;){const j=P+C>>>1;s[j].cumArea<w?P=j+1:C=j}const M=s[P];let x=m(),E=m();x+E>1&&(x=1-x,E=1-E);const A=1-x-E,D=g*3;u[D]=A*M.ax+x*M.bx+E*M.cx,u[D+1]=A*M.ay+x*M.by+E*M.cy,u[D+2]=A*M.az+x*M.bz+E*M.cz,c[D]=M.nx,c[D+1]=M.ny,c[D+2]=M.nz,p[D]=M.ex,p[D+1]=M.ey,p[D+2]=M.ez;const _=Math.floor(m()*Zr.length),B=Zr[_],Q=(m()-.5)*3.9,re=Q/4.2+.5,ue=re-.5,ne=ue*ue,te=.25+.34*ne-.11*Math.exp(-ne/.011)+.025*Math.sin(Q*2.4+B*.7),ie=re-.435,y=re-.515,me=re-.595,Le=.095*Math.exp(-(ie*ie)/.0012)+.135*Math.exp(-(y*y)/.0016)+.075*Math.exp(-(me*me)/.001),F=-.24+.28*ne+Le+.02*Math.cos(Q*2.1-B*.6),Z=m();let J;Z<.42?J=te+(m()+m()-1)*.07:Z<.84?J=F+(m()+m()-1)*.07:J=F-.08+m()*(te-F+.16);const we=Math.max(-.58,Math.min(.58,J));b.set(Q,we,B).applyEuler(v),l[D]=b.x,l[D+1]=b.y,l[D+2]=b.z,f[D]=m(),f[D+1]=m(),f[D+2]=m()}const S=new zo;return S.setAttribute("position",new At(u,3)),S.setAttribute("aNormal",new At(c,3)),S.setAttribute("aExplodeOffset",new At(p,3)),S.setAttribute("aTarget",new At(l,3)),S.setAttribute("aSeed",new At(f,3)),S.computeBoundingSphere(),S}const k0=`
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

    // Tight normal release + compact helical curl along the core axis into Scene 3
    float arc = sin(easeT * 3.14159265);
    float swirlAngle = aSeed.y * 6.2831853 + uTime * 1.1 + easeT * 2.4;
    vec3 curl = vec3(
      cos(swirlAngle) * 0.11,
      sin(swirlAngle * 0.7 + aSeed.z * 3.14) * 0.08,
      sin(swirlAngle) * 0.11
    );

    vec3 releasedPos = facetPos + facetNormal * (0.05 + 0.12 * aSeed.z) * arc + curl * arc;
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
  }
`,E0=`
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
`;function I0(e){const t=new mt;t.name="MonolithAssembly";const s=new mt;s.name="MonolithPivot",t.add(s);const o=new mt;o.name="MonolithSolids",s.add(o);const n=[],i=[],r=Jr(1),a=Jr(-1);n.push(r,a);const d=new _e({color:2499645,emissive:new N("#131126"),emissiveIntensity:.22,metalness:.74,roughness:.28,normalMap:e.brushedNormal,normalScale:new G(.2,.2),roughnessMap:e.brushedRoughness,envMapIntensity:1.6,transparent:!0,opacity:1,depthWrite:!0});i.push(d);const h=new pe(r,d);h.name="MonolithShellRight";const u=new pe(a,d);u.name="MonolithShellLeft",o.add(u,h);const c=C0();n.push(c);const p=new Zn({color:5324704,emissive:new N("#2a1f58"),emissiveIntensity:.32,roughness:.12,metalness:.08,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.9,transparent:!0,opacity:.72,depthWrite:!1});i.push(p);const l=new pe(c,p);l.name="OpticalGlassCore",l.renderOrder=2,o.add(l);const f=new fo(.025,.025,2.75,16);n.push(f);const m=new _e({color:new N("#9B87F5"),emissive:new N("#9B87F5"),emissiveIntensity:.95,roughness:.15,metalness:.1,transparent:!0,opacity:1,depthWrite:!0});i.push(m);const b=new pe(f,m);b.name="OpticalCoreFilament",b.renderOrder=1,l.add(b);const v=Kr(.45,.62,.11,!1),S=Kr(.49,.74,.15,!0);n.push(v,S);const g=new _e({color:new N("#2b2844"),metalness:.86,roughness:.28,normalMap:e.brushedNormal,normalScale:new G(.12,.12),roughnessMap:e.brushedRoughness,envMapIntensity:1.3,transparent:!0,opacity:1,depthWrite:!0});i.push(g);function w(W,$,q){const he=new pe($,g);return he.name=W,he.position.y=q,o.add(he),he}const P=w("CalibrationRingTop",v,.76),C=w("CalibrationRingMid",S,0),M=w("CalibrationRingBottom",v,-.76),x=x0();n.push(x);const E=new Zn({color:2828360,metalness:.85,roughness:.18,emissive:new N("#6E56CF"),emissiveIntensity:.08,clearcoat:1,clearcoatRoughness:.14,normalMap:e.brushedNormal,normalScale:new G(.08,.08),roughnessMap:e.brushedRoughness,envMapIntensity:1.65,transparent:!0,opacity:1,depthWrite:!0});i.push(E);const A=new Qt(x,E,Kt);A.name="SignalLamellae",A.instanceMatrix.setUsage(no),o.add(A);const D=new Float32Array(Kt),_=new Float32Array(Kt),B=new Float32Array(Kt),Q=new Float32Array(Kt),re=new Float32Array(Kt),ue=new Float32Array(Kt),ne=new Float32Array(Kt);for(let W=0;W<Kt;W++){const $=W/(Kt-1)-.5,q=W/Kt*Math.PI*2+.35;D[W]=$,_[W]=Math.cos(q),B[W]=Math.sin(q),Q[W]=$*1.64,re[W]=$*2.42,ue[W]=-q+Math.PI*.5,ne[W]=$*.32}const te=new dn,ie=new dn().makeTranslation(0,.76,0),y=new dn().makeTranslation(0,-.76,0),me=[{geometry:a,baseMatrix:te,explodeOffset:new ot(-1.085,0,.24),weight:1},{geometry:r,baseMatrix:te,explodeOffset:new ot(1.085,0,.24),weight:1},{geometry:c,baseMatrix:te,explodeOffset:new ot(0,.06,-.28),weight:1.25},{geometry:v,baseMatrix:ie,explodeOffset:new ot(0,.58,0),weight:1.15},{geometry:S,baseMatrix:te,explodeOffset:new ot(0,0,0),weight:1.2},{geometry:v,baseMatrix:y,explodeOffset:new ot(0,-.58,0),weight:1.15}];for(let W=0;W<Kt;W+=3){const $=D[W],q=new dn().makeTranslation(0,Q[W],0);me.push({geometry:x,baseMatrix:q,explodeOffset:new ot(_[W]*1.05,$*.78,B[W]*1.05),weight:.85})}const Le=A0(me,Qr);n.push(Le);const F=new xt({uniforms:{uParticleTex:{value:e.particle},uTime:{value:0},uExplode:{value:0},uDissolve:{value:0},uFade:{value:0},uPixelRatio:{value:typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1},uPivotYaw:{value:0},uPivotPitch:{value:0},uPivotY:{value:0},uTargetOffset:{value:new ot},uTargetScale:{value:1}},vertexShader:k0,fragmentShader:E0,transparent:!0,depthWrite:!1,blending:So});i.push(F);const Z=new ni(Le,F);Z.name="MonolithDissolveCloud",Z.frustumCulled=!1,t.add(Z);const J=new es;let we=Number.NaN,j=Number.NaN,Se=null;function ve(W,$,q,he){const ye=er(W);if(ye>.35){t.visible=!1;return}t.visible=!0;const X=Cn(.11,.225,ye);he!==Se&&Le.setDrawRange(0,he?1600:Qr),he?(t.position.set(0,.92+.14*X,0),t.scale.setScalar(.72-.18*X),Se=!0):Se!==!1&&(t.position.set(0,.06,0),t.scale.setScalar(.9),Se=!1);const T=1-Cn(.245,.285,ye),O=Cn(.255,.335,ye),ge=1-Cn(.255,.315,ye),$e=1-.7*O;s.position.y=Math.sin($*.85)*.055*$e;const L=q.active?1:.35,De=1-.55*X,Ye=q.smoothX*.22*L*De,Xe=q.smoothY*.14*L*De,V=(.24+.35*Ci(0,.12,ye))*(1-X)+Math.PI*X;s.rotation.y=V+Ye+Math.sin($*.42)*.04*(1-X),s.rotation.x=Xe+Math.cos($*.38)*.025*(1-X);const xe=ge>.004;if(o.visible=xe,xe){const le=.88+.12*ge;o.scale.setScalar(le);const it=ge>=.995;d.depthWrite=it,g.depthWrite=it,E.depthWrite=it,d.opacity=ge,d.emissiveIntensity=.22*ge,g.opacity=ge,E.opacity=ge,E.emissiveIntensity=.08*ge;const Re=T>.004;l.visible=Re,Re&&(l.scale.setScalar(Math.max(.001,T)),p.opacity=.72*T,p.emissiveIntensity=.32*T,m.depthWrite=T>=.995,m.opacity=T,m.emissiveIntensity=.95*T);const Ke=.015+1.085*X,et=.24*X;if(u.position.set(-Ke,0,et),u.rotation.z=.08*X,h.position.set(Ke,0,et),h.rotation.z=-.08*X,l.position.set(0,.06*X,-.28*X),l.rotation.y=-.45*X+$*.12,P.position.y=.76+.58*X,P.scale.setScalar(1+.14*X),P.rotation.set(.22*X,$*.18,-.14*X),C.position.y=0,C.scale.setScalar(1+.2*X),C.rotation.set(-.18*X,-$*.14,.16*X),M.position.y=-.76-.58*X,M.scale.setScalar(1+.14*X),M.rotation.set(.22*X,$*.16,.14*X),Math.abs($-we)>=1e-5||Math.abs(X-j)>=1e-5){const ut=1.05*X,se=1+.22*X,lt=.014*(1-X*.5),Y=$*1.4,de=$*.7,Me=.1*X,We=.26*X;for(let ce=0;ce<Kt;ce++){const be=_[ce],Qe=B[ce],I=Q[ce],H=Math.sin(Y+ce*.45)*lt;J.position.set(be*ut,I+(re[ce]-I)*X+H,Qe*ut);const K=ne[ce]+Math.sin(de+ce*.25)*.04;J.rotation.set(.18+Me*be,K+(ue[ce]-K)*X,We*Qe),J.scale.set(se,1,se),J.updateMatrix(),A.setMatrixAt(ce,J.matrix)}A.instanceMatrix.needsUpdate=!0,we=$,j=X}}const Pe=Ci(.245,.275,ye),Ce=1-Ci(.315,.345,ye),Fe=Pe*Ce;if(Z.visible=Fe>.004,Z.visible){const le=typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1;F.uniforms.uPixelRatio.value!==le&&(F.uniforms.uPixelRatio.value=le);const it=t.scale.x||1,Re=he?0:.28,Ke=he?.68:.32,et=he?.5:.86;F.uniforms.uTime.value=$,F.uniforms.uExplode.value=X,F.uniforms.uDissolve.value=O,F.uniforms.uFade.value=Fe,F.uniforms.uPivotYaw.value=s.rotation.y,F.uniforms.uPivotPitch.value=s.rotation.x,F.uniforms.uPivotY.value=s.position.y,F.uniforms.uTargetOffset.value.set((Re-t.position.x)/it,(Ke-t.position.y)/it,-t.position.z/it),F.uniforms.uTargetScale.value=et/it}}function ze(){for(const W of n)W.dispose();for(const W of i)W.dispose()}return{group:t,update:ve,dispose:ze}}const ro=24,Yo=5,R0=16,_0=[0,5,11,17,23,2,3,6,8,9,12,14,15,18,20,21,1,4,7,10,13,16,19,22],gs=4.2,Vs=1.52,Wn=2.8,ea=2.72,Ps=.045,Ls=260,ta=[{x:.06,z:.08,amp:.54,sx:.42,sz:.36},{x:-.68,z:-.26,amp:.4,sx:.36,sz:.32},{x:.74,z:-.18,amp:.36,sx:.34,sz:.3},{x:-.28,z:.56,amp:.3,sx:.3,sz:.28},{x:.52,z:.52,amp:.24,sx:.28,sz:.25},{x:-1.18,z:.22,amp:.2,sx:.32,sz:.28},{x:1.24,z:-.52,amp:.17,sx:.28,sz:.24}];function li(e){return Math.max(0,Math.min(1,e))}function xn(e,t,s){const o=li((s-e)/(t-e));return o*o*(3-2*o)}function An(e,t,s){const o=li((s-e)/(t-e));return o*o*o*(o*(o*6-15)+10)}function oa(e){const t=li(e);return 1-(1-t)*(1-t)*(1-t)}function cs(e){const t=Math.sin(e*12.9898+78.233)*43758.5453;return t-Math.floor(t)}function D0(e,t){let s=-.24+.042*Math.cos(e*.85)*Math.cos(t*1.05);for(let o=0;o<ta.length;o++){const n=ta[o],i=e-n.x,r=t-n.z,a=i*i/(2*n.sx*n.sx)+r*r/(2*n.sz*n.sz);s+=n.amp*Math.exp(-a)}return s+=.012*Math.sin(e*4.8+t*3.1)*Math.cos(t*5.2-e*2.1),s}function F0(){const s=new Po;s.moveTo(0,0),s.lineTo(.22,0),s.lineTo(.22,-.015),s.lineTo(.015,-.015),s.lineTo(.015,-.22),s.lineTo(0,-.22),s.lineTo(0,-.018),s.closePath();const o=new It(s,{depth:.015,bevelEnabled:!0,bevelThickness:.0025,bevelSize:.0025,bevelSegments:2});return o.translate(0,0,-.0075),o}function L0(){const e=gs*.5+Ps,t=Vs*.5+Ps,s=Wn*.5+Ps,o=.18,n=[],i=[-1,1];for(const a of i)for(const d of i)for(const h of i){const u=a*e,c=d*t,p=h*s;n.push(u,c,p,u,c,p-h*o),n.push(u,c,p,u-a*(o*.45),c,p),n.push(u,c,p,u,c-d*(o*.45),p)}n.push(-e,-t,-s,-e,-t,s),n.push(e,-t,-s,e,-t,s);const r=new zo;return r.setAttribute("position",new jn(n,3)),r}const O0=`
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
`,B0=`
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
`,N0=`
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
`,G0=`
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
`,U0=`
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

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    gl_PointSize = clamp(aScale * (28.0 / max(-mvPosition.z, 1.0)), 1.0, 4.2);

    float twinkle = 0.65 + 0.35 * sin(uTime * 1.4 + phase * 2.1);
    vAlpha = twinkle;
  }
`,z0=`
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
`;function $0(e){const t=new mt;t.name="OctVolumeAssembly",t.visible=!1;const s=new mt;t.add(s);const o=new Fo(gs,Vs),n=new Float32Array(ro),i=new Float32Array(ro),r=new Float32Array(ro),a=new Float32Array(ro),d=new Float32Array(ro),h=new Float32Array(ro),u=new Float32Array(ro);for(let O=0;O<ro;O++){const ge=_0[O],$e=ge/(ro-1),L=O<Yo;i[O]=$e,r[O]=L?1:0,a[O]=-ea*.5+$e*ea,d[O]=L?.22*Math.sin(ge*1.9):0,h[O]=L?($e-.5)*.75:0,u[O]=L?0:$e*.036}const c=new pi(n,1);c.setUsage(no),o.setAttribute("aSliceAlpha",c),o.setAttribute("aSliceIndex",new pi(i,1)),o.setAttribute("aIsSparse",new pi(r,1));const p=new xt({uniforms:{uOctMap:{value:e.octSlice},uTime:{value:0}},vertexShader:O0,fragmentShader:B0,transparent:!0,blending:ar,depthWrite:!1,side:rr}),l=new Qt(o,p,ro);l.frustumCulled=!1,l.renderOrder=2,l.instanceMatrix.setUsage(no),s.add(l);const f=new io(gs+.02,.014,.018),m=new _e({color:2367549,metalness:.88,roughness:.26,normalMap:e.brushedNormal,roughnessMap:e.brushedRoughness,emissive:new N(7231183),emissiveIntensity:.14,transparent:!0,depthWrite:!1,opacity:0}),b=new Qt(f,m,Yo*2);b.frustumCulled=!1,b.renderOrder=1,b.instanceMatrix.setUsage(no),s.add(b);const v=new Fo(gs,Wn,64,44);v.rotateX(-Math.PI/2);const S=v.attributes.position,g=S.count,w=new Float32Array(g);let P=1/0,C=-1/0;for(let O=0;O<g;O++){const ge=S.getX(O),$e=S.getZ(O),L=D0(ge,$e);S.setY(O,L),w[O]=L,L<P&&(P=L),L>C&&(C=L)}const M=Math.max(C-P,1e-4),x=new Float32Array(g);for(let O=0;O<g;O++)x[O]=li((w[O]-P)/M);v.setAttribute("aElevation",new At(x,1)),v.computeVertexNormals();const E=new xt({uniforms:{uTime:{value:0},uReveal:{value:0},uOpacity:{value:0},uCompress:{value:0}},vertexShader:N0,fragmentShader:G0,transparent:!0,blending:ar,depthWrite:!1,side:rr}),A=new pe(v,E);A.renderOrder=3,s.add(A);const D=F0(),_=new _e({color:2499396,metalness:.9,roughness:.24,normalMap:e.brushedNormal,roughnessMap:e.brushedRoughness,emissive:new N(7231183),emissiveIntensity:.08,transparent:!0,depthWrite:!1,opacity:0}),B=new Qt(D,_,8);B.frustumCulled=!1,B.instanceMatrix.setUsage(no);const Q=L0(),re=new Ta({color:7231183,transparent:!0,opacity:0,depthWrite:!1}),ue=new Pa(Q,re);s.add(B,ue);const ne=[{sx:-1,sy:1,sz:-1,rotZ:0},{sx:-1,sy:1,sz:1,rotZ:0},{sx:1,sy:1,sz:-1,rotZ:-Math.PI/2},{sx:1,sy:1,sz:1,rotZ:-Math.PI/2},{sx:1,sy:-1,sz:-1,rotZ:Math.PI},{sx:1,sy:-1,sz:1,rotZ:Math.PI},{sx:-1,sy:-1,sz:-1,rotZ:Math.PI/2},{sx:-1,sy:-1,sz:1,rotZ:Math.PI/2}],te=new zo,ie=new Float32Array(Ls*3),y=new Float32Array(Ls),me=new Float32Array(Ls),Le=new Float32Array(Ls);for(let O=0;O<Ls;O++){const ge=cs(O*3+1)-.5,$e=cs(O*3+2)-.5,L=cs(O*3+3)-.5;ie[O*3]=ge*(gs*.9),ie[O*3+1]=$e*(Vs*.82),ie[O*3+2]=L*(Wn*.88),y[O]=cs(O*7+11),me[O]=.65+cs(O*11+17)*1.45,Le[O]=cs(O*13+23)}te.setAttribute("position",new At(ie,3)),te.setAttribute("aSeed",new At(y,1)),te.setAttribute("aScale",new At(me,1)),te.setAttribute("aColorMix",new At(Le,1));const F=new xt({uniforms:{uParticleMap:{value:e.particle},uTime:{value:0},uOpacity:{value:0},uDisperse:{value:0},uCompress:{value:0}},vertexShader:U0,fragmentShader:z0,transparent:!0,blending:So,depthWrite:!1}),Z=new ni(te,F);Z.renderOrder=4,s.add(Z);const J=new es,we=Vs*.5+.008,j=gs*.5+Ps,Se=Vs*.5+Ps,ve=Wn*.5+Ps;for(let O=0;O<ro;O++){const ge=a[O];J.position.set(0,0,ge),J.rotation.set(0,0,0),J.scale.set(1,1,1),J.updateMatrix(),l.setMatrixAt(O,J.matrix),O<Yo&&(J.position.set(0,we,ge),J.updateMatrix(),b.setMatrixAt(O,J.matrix),J.position.set(0,-we,ge),J.updateMatrix(),b.setMatrixAt(Yo+O,J.matrix))}l.instanceMatrix.needsUpdate=!0,b.instanceMatrix.needsUpdate=!0;for(let O=0;O<ne.length;O++){const ge=ne[O];J.position.set(ge.sx*j,ge.sy*Se,ge.sz*ve),J.rotation.set(0,0,ge.rotZ),J.scale.set(1,1,1),J.updateMatrix(),B.setMatrixAt(O,J.matrix)}B.instanceMatrix.needsUpdate=!0;const ze=l.instanceMatrix.array,W=b.instanceMatrix.array,$=B.instanceMatrix.array;let q=-1,he=!1,ye=-1;function X(O,ge,$e,L){const De=O>=.278&&O<=.482;if(t.visible=De,!De)return;const Ye=An(.278,.33,O),Xe=1-Ye,fe=An(.415,.482,O),Je=1-An(.428,.48,O),V=Ye*Je;L?(t.position.set(0,.68+.02*fe,0),t.scale.setScalar(.5+.06*fe)):(t.position.set(.28*(1-fe),.32-.24*fe,0),t.scale.setScalar(.86-.06*fe));const xe=xn(.305,.445,O),Pe=Ye*(1-fe),Ce=.35+.045*Math.sin(xe*Math.PI),Fe=-.46+xe*.74+Math.sin(ge*.22)*.028*Pe,le=Ce+(-.08-Ce)*fe,it=Fe+(0-Fe)*fe,Re=fe*.55,Ke=1-fe*.65;s.rotation.set(le+$e.smoothY*-.1*Ke,it+$e.smoothX*.16*Ke,Re+$e.smoothX*-.024*Ke);const et=V>.002,at=xn(.322,.348,O)*Je,ut=An(.292,.34,O)*Je,se=ut>.002;l.visible=et,b.visible=et,A.visible=at>.002,B.visible=se,ue.visible=se,Z.visible=V>.003;const lt=O<.33?Yo:L?R0:ro;if(l.count=lt,et&&(Math.abs(O-q)>=1e-5||L!==he)){q=O,he=L;const Y=1-.98*fe,de=1-.48*fe,Me=oa(V)*de,We=Me>.002?Me:1e-4;for(let ce=0;ce<lt;ce++){const be=ce<Yo;let Qe,I;if(be)Qe=V,I=Xe*d[ce];else{const R=u[ce],ee=xn(.33+R,.374+R,O);Qe=ee*Je,I=(1-oa(ee))*-.42}n[ce]=Qe;const H=(a[ce]+Xe*h[ce])*Y,K=ce*16;if(ze[K]=de,ze[K+5]=de,ze[K+13]=I*de,ze[K+14]=H,be){const R=K;W[R]=We,W[R+5]=de,W[R+13]=(I+we)*de,W[R+14]=H;const ee=(Yo+ce)*16;W[ee]=We,W[ee+5]=de,W[ee+13]=(I-we)*de,W[ee+14]=H}}c.needsUpdate=!0,l.instanceMatrix.needsUpdate=!0,b.instanceMatrix.needsUpdate=!0}if(m.opacity=V*.45,p.uniforms.uTime.value=ge,A.visible&&(E.uniforms.uTime.value=ge,E.uniforms.uReveal.value=xn(.33,.43,O),E.uniforms.uOpacity.value=at,E.uniforms.uCompress.value=fe),se){const Y=1+Xe*.08-fe*.58;if(Math.abs(Y-ye)>=1e-5){ye=Y;for(let de=0;de<ne.length;de++){const Me=ne[de],We=de*16;$[We+12]=Me.sx*j*Y,$[We+13]=Me.sy*Se*Y,$[We+14]=Me.sz*ve*Y}B.instanceMatrix.needsUpdate=!0,ue.scale.setScalar(Y)}_.opacity=ut*.9,re.opacity=ut*.34}Z.visible&&(F.uniforms.uTime.value=ge,F.uniforms.uOpacity.value=V,F.uniforms.uDisperse.value=Xe,F.uniforms.uCompress.value=fe)}function T(){o.dispose(),p.dispose(),f.dispose(),m.dispose(),v.dispose(),E.dispose(),D.dispose(),_.dispose(),Q.dispose(),re.dispose(),te.dispose(),F.dispose()}return{group:t,update:X,dispose:T}}const H0=.595,Os=.608,kn=.656,sa=.706,X0=.768,Y0=.592,W0=.772,V0=new N("#120F24"),j0=new N("#0B0B19"),Cs=64,na=16;function or(e){return e<0?0:e>1?1:e}function Bs(e,t,s){const o=or((s-e)/(t-e));return o*o*(3-2*o)}function xi(e,t,s){const o=or((s-e)/(t-e));return o*o*o*(o*(o*6-15)+10)}function ht(e,t,s){return e+(t-e)*s}function ao(e,t=.36){const s=new Po,o=e*(1-t),n=e;return s.moveTo(-o,-n),s.lineTo(o,-n),s.lineTo(n,-o),s.lineTo(n,o),s.lineTo(o,n),s.lineTo(-o,n),s.lineTo(-n,o),s.lineTo(-n,-o),s.closePath(),s}function po(e,t,s,o,n){const i=new kl,r=Math.min(n,s*.45,o*.45);return i.moveTo(e-s+r,t-o),i.lineTo(e+s-r,t-o),i.lineTo(e+s,t-o+r),i.lineTo(e+s,t+o-r),i.lineTo(e+s-r,t+o),i.lineTo(e-s+r,t+o),i.lineTo(e-s,t+o-r),i.lineTo(e-s,t-o+r),i.closePath(),i}function si(e,t){return Ko(e,t,1.26,.34)?.302:Ko(e,t,2.26,.38)?.21:.095}function Ko(e,t,s,o=.36){const n=Math.abs(e),i=Math.abs(t);if(n>s||i>s)return!1;const r=s*(2-o);return n+i<=r}function q0(e,t){const s=[],o=[0,Math.PI*.25,Math.PI*.5,Math.PI*.75,Math.PI,Math.PI*1.25,Math.PI*1.5,Math.PI*1.75];for(let h=0;h<o.length;h++){const u=o[h],c=[1.38,1.85,2.38,2.82];for(let p=0;p<c.length;p++){const l=c[p],f=((h*7+p*13)%5-2)*.04;s.push({x:Math.cos(u+f)*l,z:Math.sin(u+f)*l})}}const n=[[1,1],[-1,1],[-1,-1],[1,-1]];for(const[h,u]of n)s.push({x:h*1.48,z:u*1.12}),s.push({x:h*1.12,z:u*1.48}),s.push({x:h*1.92,z:u*1.62}),s.push({x:h*1.62,z:u*1.92}),s.push({x:h*2.25,z:u*.68}),s.push({x:h*.68,z:u*2.25});function i(h,u,c,p,l){const f={cx:h,cz:u,half:c,depth:p,points:l,children:null},m=Math.hypot(h,u);if(p<t&&(l.length>1||p<2&&m<2.6)&&Ko(h,u,e*1.08,.34)){const v=c*.5,S=[[-v,-v],[v,-v],[-v,v],[v,v]];f.children=S.map(([g,w])=>{const P=h+g,C=u+w,M=l.filter(x=>x.x>=P-v&&x.x<P+v&&x.z>=C-v&&x.z<C+v);return i(P,C,v,p+1,M)})}return f}const r=i(0,0,e,0,s),a=[];function d(h){if(!h.children){a.push(h);return}for(const u of h.children)d(u)}return d(r),{root:r,leaves:a}}function Q0(e){const t=[];function s(i,r,a,d){if(!Ko(i,r,3.05,.36)||!Ko(a,d,3.05,.36))return;const h=(i+a)*.5,u=(r+d)*.5;if(Math.abs(h)<.88&&Math.abs(u)<.88)return;const c=si(i,r)+.016,p=si(a,d)+.016;t.push(i,c,r,a,p,d)}function o(i){if(i.children){const r=i.half;s(i.cx-r,i.cz,i.cx+r,i.cz),s(i.cx,i.cz-r,i.cx,i.cz+r);for(const a of i.children)o(a)}else if(Ko(i.cx,i.cz,2.95,.36)){const r=i.half;s(i.cx-r,i.cz-r,i.cx+r,i.cz-r),s(i.cx+r,i.cz-r,i.cx+r,i.cz+r)}}o(e);const n=new zo;return n.setAttribute("position",new jn(t,3)),n}function Z0(e){const t=[],s=new Set,o=(n,i,r)=>{if(Math.abs(n)<1.08&&Math.abs(i)<1.08||!Ko(n,i,2.86,.36))return;const a=`${Math.round(n*10)}_${Math.round(i*10)}`;if(s.has(a))return;s.add(a);const h=Math.hypot(n,i)<2.05&&r>.5,c=(Math.atan2(i,n)+Math.PI)/(Math.PI*2),p=Math.round(c*8)*(Math.PI*.25);t.push({x:n,z:i,baseY:si(n,i)-.001,scale:h?1.08:.94,rotationY:p,phase:c,isComputePillar:h})};for(const n of e)n.points.length>0&&o(n.cx,n.cz,1);for(const n of e)o(n.cx,n.cz,.6);for(let n=0;n<3&&t.length<Cs;n++){const i=1.45+n*.58,r=24;for(let a=0;a<r&&t.length<Cs;a++){const d=a/r*Math.PI*2+n*.13;o(Math.cos(d)*i,Math.sin(d)*i,n===0?.8:.4)}}return t.sort((n,i)=>{const r=Math.hypot(n.x,n.z),a=Math.hypot(i.x,i.z);return Math.abs(r-a)>.02?r-a:Math.atan2(n.z,n.x)-Math.atan2(i.z,i.x)}),t.slice(0,Cs)}function J0(){const e=[],s=[-.26,-.1,.1,.26],o=[0,Math.PI*.5,Math.PI,Math.PI*1.5];for(let n=0;n<4;n++){const i=o[n],r=Math.cos(i),a=Math.sin(i),d=(h,u,c)=>{const p=Math.hypot(h,c);let l=h,f=c;if(p>2.72){const m=2.72/p;l*=m,f*=m}return new ot(l*r-f*a,u,l*a+f*r)};for(let h=0;h<s.length;h++){const u=s[h],c=u>=0?1:-1,p=Math.abs(u)>.18,l=p?.88:.62,f=p?2.42:2.44,m=[d(u*.85,.315,.72),d(u*.92,.315,1.06),d(u+c*.12,.232,1.32),d(u+c*l*.58,.222,1.62),d(u+c*l*(p?1:.92),.222,1.96),d(u+c*l*1.04,.12,2.24),d(u+c*l*1.08,.112,f)];e.push(new Ma(m,!1,"centripetal",.2))}}return e}const K0=`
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
`,ed=`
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
`;function td(e){const t=new mt;t.name="SiliconCircuitAssembly",t.visible=!1;const s=[],o=[],n=I=>(s.push(I),I),i=I=>(o.push(I),I),r=new mt,a=new mt,d=new mt,h=new mt,u=new mt,c=new mt;t.add(r,a,d,h,u,c);const p=ao(3.15,.36);p.holes.push(po(0,2.48,.62,.16,.06),po(0,-2.48,.62,.16,.06),po(2.48,0,.16,.62,.06),po(-2.48,0,.16,.62,.06));const l=n(new It(p,{depth:.12,bevelEnabled:!0,bevelThickness:.035,bevelSize:.035,bevelSegments:2,curveSegments:1}));l.rotateX(-Math.PI/2);const f=i(new _e({color:1381670,metalness:.88,roughness:.38,bumpMap:e.circuitBump,bumpScale:.012,emissive:new N(1315112),emissiveIntensity:.25})),m=new pe(l,f);m.position.y=-.06,r.add(m);const b=ao(3.26,.36),v=n(new It(b,{depth:.06,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:2}));v.rotateX(-Math.PI/2);const S=i(new _e({color:460557,metalness:.9,roughness:.36,normalMap:e.brushedNormal,normalScale:new G(.35,.35)})),g=new pe(v,S);g.position.y=-.16,r.add(g);const w=ao(2.24,.38);w.holes.push(po(1.22,1.22,.22,.22,.06),po(-1.22,1.22,.22,.22,.06),po(-1.22,-1.22,.22,.22,.06),po(1.22,-1.22,.22,.22,.06));const P=n(new It(w,{depth:.09,bevelEnabled:!0,bevelThickness:.025,bevelSize:.025,bevelSegments:2}));P.rotateX(-Math.PI/2);const C=new pe(P,f);C.position.y=.095,a.add(C);const M=ao(2.18,.38),x=ao(2.11,.38);M.holes.push(x);const E=n(new It(M,{depth:.02,bevelEnabled:!1}));E.rotateX(-Math.PI/2);const A=i(new _e({color:7231183,metalness:.72,roughness:.42,emissive:new N(7231183),emissiveIntensity:.38,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),D=new pe(E,A);D.position.y=.205,a.add(D);const _=ao(1.24,.34),B=n(new It(_,{depth:.11,bevelEnabled:!0,bevelThickness:.022,bevelSize:.022,bevelSegments:2}));B.rotateX(-Math.PI/2);const Q=i(new _e({color:1118758,metalness:.88,roughness:.42,normalMap:e.brushedNormal,normalScale:new G(.22,.22),bumpMap:e.circuitBump,bumpScale:.01,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})),re=new pe(B,Q);re.position.y=.17,d.add(re);const ue=po(0,0,.27,.27,.06),ne=new Po(ue.getPoints()),te=n(new It(ne,{depth:.085,bevelEnabled:!0,bevelThickness:.014,bevelSize:.014,bevelSegments:2}));te.rotateX(-Math.PI/2);const ie=new Po(po(0,0,.235,.235,.05).getPoints());ie.holes.push(po(0,0,.175,.175,.036));const y=n(new It(ie,{depth:.012,bevelEnabled:!0,bevelThickness:.005,bevelSize:.005,bevelSegments:1}));y.rotateX(-Math.PI/2);const me=i(new _e({color:1907764,metalness:.78,roughness:.22,envMapIntensity:1.65,bumpMap:e.circuitBump,bumpScale:.014,emissive:new N(5390504),emissiveIntensity:.16})),Le=i(new _e({color:10920642,metalness:.92,roughness:.22,normalMap:e.brushedNormal,normalScale:new G(.3,.3),emissive:new N(7231183),emissiveIntensity:.14})),F=[[-.36,-.36],[.36,-.36],[-.36,.36],[.36,.36]];for(const[I,H]of F){const K=new pe(te,me);K.position.set(I,.295,H);const R=new pe(y,Le);R.position.set(I,.396,H),d.add(K,R)}const Z=ao(.24,.35),J=n(new It(Z,{depth:.1,bevelEnabled:!0,bevelThickness:.014,bevelSize:.014,bevelSegments:2}));J.rotateX(-Math.PI/2);const we=ao(.205,.35);we.holes.push(ao(.135,.35));const j=n(new It(we,{depth:.012,bevelEnabled:!0,bevelThickness:.005,bevelSize:.005,bevelSegments:1}));j.rotateX(-Math.PI/2);const Se=i(new _e({color:2368066,metalness:.82,roughness:.24,bumpMap:e.circuitBump,bumpScale:.016,emissive:new N(8219360),emissiveIntensity:.28})),ve=new pe(J,Se);ve.position.y=.295;const ze=new pe(j,Le);ze.position.y=.411,d.add(ve,ze);const W=ao(.935,.35),$=n(new It(W,{depth:.065,bevelEnabled:!0,bevelThickness:.018,bevelSize:.018,bevelSegments:2}));$.rotateX(-Math.PI/2);const q=i(new Zn({color:1840952,metalness:.12,roughness:.09,reflectivity:.92,clearcoat:1,clearcoatRoughness:.06,transparent:!0,opacity:.62,depthWrite:!1})),he=new pe($,q);he.position.y=.455,h.add(he);const ye=ao(1.03,.35);ye.holes.push(ao(.965,.35));const X=n(new It(ye,{depth:.055,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:1}));X.rotateX(-Math.PI/2);const T=i(new _e({color:3880284,metalness:.86,roughness:.42,emissive:new N(7231183),emissiveIntensity:.16,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),O=new pe(X,T);O.position.y=.45,h.add(O);const{root:ge,leaves:$e}=q0(3.05,4),L=n(Q0(ge)),De=i(new Ta({color:7231183,transparent:!0,opacity:.25,depthWrite:!1})),Ye=new Pa(L,De);u.add(Ye);const Xe=Z0($e),fe=n(new io(.072,.026,.044));fe.translate(0,.013,0);const Je=n(new io(.082,.022,.036));Je.translate(0,.011,0);const V=i(new _e({color:16777215,metalness:.26,roughness:.42,emissive:new N(2629962),emissiveIntensity:.16})),xe=i(new _e({color:11841737,metalness:.92,roughness:.24,normalMap:e.brushedNormal,roughnessMap:e.brushedRoughness,emissive:new N(7231183),emissiveIntensity:.1})),Pe=new Qt(fe,V,Cs);Pe.instanceMatrix.setUsage(no);const Ce=new Qt(Je,xe,Cs);Ce.instanceMatrix.setUsage(no);const Fe=new N(1776170),le=new N(2630973),it=new N(3551064),Re=new N;for(let I=0;I<Xe.length;I++)Xe[I].isComputePillar?Re.copy(le).lerp(it,I%5*.2):Re.copy(Fe).lerp(le,I%4*.22),Pe.setColorAt(I,Re);Pe.instanceColor&&(Pe.instanceColor.needsUpdate=!0),a.add(Pe,Ce);const Ke=J0(),et=i(new xt({vertexShader:K0,fragmentShader:ed,uniforms:{uProgress:{value:Os},uTime:{value:0},uOpacity:{value:0},uPulseBoost:{value:1}},transparent:!0,depthWrite:!1})),at=Math.min(na,Ke.length),ut=n(new fo(.036,.036,.012,12));ut.translate(0,.006,0);const se=i(new _e({color:12104910,metalness:.92,roughness:.22,envMapIntensity:1.45,normalMap:e.brushedNormal,normalScale:new G(.25,.25),emissive:new N(7231183),emissiveIntensity:.14})),lt=new Qt(ut,se,at),Y=new es,de=[];for(let I=0;I<at;I++){const K=I%4===1||I%4===2?.022:.015,R=Ke[I],ee=new ki(R,28,K,6,!1),z=ee.getAttribute("position").count,ae=I/na*1.7+I%2*.35,Ze=I%2===0?1:-1,Ee=new Float32Array(z).fill(ae),Ae=new Float32Array(z).fill(Ze);ee.setAttribute("aPhase",new At(Ee,1)),ee.setAttribute("aDirection",new At(Ae,1)),de.push(ee);const He=R.getPoint(1);Y.position.set(He.x,si(He.x,He.z)-.001,He.z),Y.rotation.set(0,0,0),Y.scale.set(1,1,1),Y.updateMatrix(),lt.setMatrixAt(I,Y.matrix)}if(de.length>0){const I=n(ms(de,!1));for(const K of de)K.dispose();const H=new pe(I,et);c.add(H)}lt.instanceMatrix.needsUpdate=!0,r.add(lt);const Me=new es;let We=-1;const ce=[{mat:f,baseEmissive:.25},{mat:S,baseEmissive:0},{mat:A,baseEmissive:.38},{mat:Q,baseEmissive:0},{mat:me,baseEmissive:.16},{mat:Le,baseEmissive:.14},{mat:Se,baseEmissive:.28},{mat:T,baseEmissive:.16},{mat:V,baseEmissive:.16},{mat:xe,baseEmissive:.1},{mat:se,baseEmissive:.14}].map(I=>(I.mat.transparent=!1,I.mat.depthWrite=!0,{...I,baseColor:I.mat.color.clone(),baseEnvMapIntensity:I.mat.envMapIntensity}));function be(I,H,K,R){if(!(I>=Y0&&I<=W0)){t.visible=!1;return}const z=xi(H0,.64,I),ae=Bs(Os,kn,I),Ze=xi(Os,kn,I),Ee=or((I-kn)/(sa-kn)),Ae=xi(sa,X0,I),He=z*(1-Ae),je=He>.002;if(t.visible=je,!je)return;const tt=R?.52:.78,Ve=ht(.62,1,z),Rt=ht(.84,1,Ze),qe=tt*Ve*Rt,yt=qe*ht(1,1.14,Ae),bt=qe*ht(1,.12,Ae),Ie=qe*ht(1,1.14,Ae);t.scale.set(yt,bt,Ie);const gt=R?0:ht(.42,.86,Ze),vt=R?ht(.64,.56,Ze):ht(.18,.42,Ze),wt=ht(-.2,0,z),mo=Math.sin(H*.55)*.035*Ze*(1-Ae),ct=R?-.45:-.65;t.position.set(ht(gt,0,Ae),ht(vt,ct,Ae)+mo,ht(wt,0,Ae));const st=K.active?K.smoothX:K.smoothX*.45,Tt=K.active?K.smoothY:K.smoothY*.45,Co=ht(.08,.4,Ze),go=ht(Co,.1,Ae);t.rotation.x=go+Tt*.09;const Zt=ht(-.34,.44,Ee)+Math.sin(H*.22)*.04;t.rotation.y=Zt+st*.14,t.rotation.z=ht(.04,0,Ze)-st*.03;const Gt=Bs(Os,.642,I),Wt=Bs(Os,.648,I),$o=ae,Jt=ae;if(r.scale.y=ht(.18,1,Gt),a.scale.y=ht(.15,1,Wt),a.position.y=ht(-.06,0,Wt),d.scale.y=ht(.22,1,$o),d.position.y=ht(-.12,0,$o),h.position.y=ht(.24,0,Jt)+Math.sin(H*.9)*.008*Jt,h.scale.setScalar(ht(.88,1,Jt)),u.scale.setScalar(ht(.85,1,Wt)),c.scale.y=ht(.25,1,ae),Math.abs(ae-We)>1e-4){We=ae;for(let _t=0;_t<Xe.length;_t++){const Is=Xe[_t],cl=_t/Cs*.35,dl=Bs(cl,1,ae),ui=Is.scale,ul=ui*Math.max(.05,dl);Me.position.set(Is.x,Is.baseY,Is.z),Me.rotation.set(0,Is.rotationY,0),Me.scale.set(ui,ul,ui),Me.updateMatrix(),Pe.setMatrixAt(_t,Me.matrix),Ce.setMatrixAt(_t,Me.matrix)}Pe.instanceMatrix.needsUpdate=!0,Ce.instanceMatrix.needsUpdate=!0}const sr=He*ae;if(c.visible=sr>.002,c.visible){const _t=ht(.65,1.12,Bs(.62,.665,I))*(1-Ae*.85);et.uniforms.uProgress.value=I,et.uniforms.uTime.value=H,et.uniforms.uOpacity.value=sr,et.uniforms.uPulseBoost.value=_t}const nr=.25*He*Wt;u.visible=nr>.002,u.visible&&(De.opacity=nr);const ir=.62*He*Jt;he.visible=ir>.002,he.visible&&(q.opacity=ir);const ll=He*(.85+.15*Math.sin(H*1.4));for(const _t of ce)_t.mat.color.copy(V0).lerp(_t.baseColor,z),Ae>0&&_t.mat.color.lerp(j0,Ae),_t.mat.envMapIntensity=_t.baseEnvMapIntensity*He,_t.baseEmissive>0&&(_t.mat.emissiveIntensity=_t.baseEmissive*ll)}function Qe(){for(const I of s)I.dispose();for(const I of o)I.dispose();s.length=0,o.length=0}return{group:t,update:be,dispose:Qe}}const Ns=1400,od=800,sd=1.5,nd=.002,ia=[{id:0,pStart:.415,pPeak:.452,pEnd:.49,desktopSrc:{offset:{x:.28,y:.32,z:0},scale:.86},desktopDst:{offset:{x:0,y:.08,z:0},scale:.8},mobileSrc:{offset:{x:0,y:.68,z:0},scale:.5},mobileDst:{offset:{x:0,y:.7,z:0},scale:.56},ringRadiusScale:1.36,ringRotStart:{x:.35,y:-.46,z:0},ringRotEnd:{x:0,y:0,z:.24}},{id:1,pStart:.585,pPeak:.62,pEnd:.655,desktopSrc:{offset:{x:.42,y:.18,z:-.2},scale:.86},desktopDst:{offset:{x:.86,y:.42,z:0},scale:.78},mobileSrc:{offset:{x:0,y:.64,z:-.2},scale:.6},mobileDst:{offset:{x:0,y:.56,z:0},scale:.52},ringRadiusScale:1.42,ringRotStart:{x:-Math.PI*.42,y:0,z:0},ringRotEnd:{x:-Math.PI*.5+.28,y:0,z:.18}},{id:2,pStart:.705,pPeak:.74,pEnd:.775,desktopSrc:{offset:{x:0,y:-.65,z:0},scale:.78},desktopDst:{offset:{x:0,y:0,z:0},scale:1},mobileSrc:{offset:{x:0,y:-.45,z:0},scale:.52},mobileDst:{offset:{x:0,y:0,z:0},scale:.72},ringRadiusScale:1.65,ringRotStart:{x:-Math.PI*.5,y:0,z:0},ringRotEnd:{x:-Math.PI*.44,y:.32,z:0}},{id:3,pStart:.872,pPeak:.905,pEnd:.945,desktopSrc:{offset:{x:0,y:0,z:0},scale:1},desktopDst:{offset:{x:0,y:-.1,z:0},scale:1},mobileSrc:{offset:{x:0,y:0,z:0},scale:.72},mobileDst:{offset:{x:0,y:.14,z:0},scale:.46},ringRadiusScale:1.88,ringRotStart:{x:.16,y:0,z:0},ringRotEnd:{x:-Math.PI*.36,y:0,z:0}}];function Gi(e){return e<0?0:e>1?1:e}function ra(e,t,s){if(e===t)return s>=t?1:0;const o=Gi((s-e)/(t-e));return o*o*(3-2*o)}function En(e,t,s){return e+(t-e)*s}function id(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function aa(){return typeof window>"u"?1:Math.min(window.devicePixelRatio||1,sd)}const rd=`
  #define PI 3.14159265359
  #define TAU 6.28318530718

  attribute vec4 aSeed;

  uniform float uBridgeId;
  uniform float uMorphT;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec3 uSrcOffset;
  uniform vec3 uDstOffset;
  uniform float uSrcScale;
  uniform float uDstScale;

  varying vec3 vColor;
  varying float vSeedAlpha;

  vec3 rotX(vec3 v, float angle) {
    float c = cos(angle);
    float s = sin(angle);
    return vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z);
  }

  vec3 rotY(vec3 v, float angle) {
    float c = cos(angle);
    float s = sin(angle);
    return vec3(c * v.x + s * v.z, v.y, -s * v.x + c * v.z);
  }

  float mixSeed(float a, float b, float k1, float k2) {
    return fract(a * k1 + b * k2);
  }

  void main() {
    float stagger = aSeed.x * 0.18;
    float easeT = smoothstep(stagger, 0.82 + stagger, uMorphT);
    float arc = sin(easeT * PI);

    // Deterministic independent hashes derived from aSeed
    float h0 = mixSeed(aSeed.x, aSeed.y, 17.31, 7.13);
    float h1 = mixSeed(aSeed.y, aSeed.z, 13.79, 11.41);
    float h2 = mixSeed(aSeed.z, aSeed.w, 19.17, 5.83);
    float h3 = mixSeed(aSeed.w, aSeed.x, 23.11, 3.97);
    float h4 = mixSeed(aSeed.x + aSeed.z, aSeed.y + aSeed.w, 9.47, 15.23);

    vec3 srcPos = vec3(0.0);
    vec3 dstPos = vec3(0.0);

    if (uBridgeId < 0.5) {
      // Bridge 0 (3 -> 4): 5 tilted vertical OCT slice planes -> circular Chronometer ring
      float sliceIdx = floor(clamp(h0 * 5.0, 0.0, 4.0));
      float sz = mix(-1.36, 1.36, sliceIdx / 4.0);
      float sx = (h1 * 2.0 - 1.0) * 2.0;
      float sy = (h2 * 2.0 - 1.0) * 0.7;
      srcPos = rotX(rotY(vec3(sx, sy, sz), -0.46), 0.35);

      float ringR = mix(1.18, 1.46, h3);
      float ringAngle = aSeed.y * TAU + easeT * 1.45 + uTime * 0.10;
      float ringZ = (h4 * 2.0 - 1.0) * 0.08;
      dstPos = vec3(cos(ringAngle) * ringR, sin(ringAngle) * ringR, ringZ);
    } else if (uBridgeId < 1.5) {
      // Bridge 1 (4 -> 5): pitched flat Chronometer ring -> horizontal Silicon wafer / conduit grid
      float ringR = mix(1.18, 1.48, h0);
      float ringAngle = aSeed.y * TAU + uTime * 0.08;
      vec3 ring = vec3(cos(ringAngle) * ringR, sin(ringAngle) * ringR, (h1 * 2.0 - 1.0) * 0.05);
      srcPos = rotX(ring, -PI * 0.42);

      // Snap conduits onto orthogonal/radial wafer traces inside x, z in [-1.9, 1.9]
      float railIdx = floor(clamp(h2 * 9.0, 0.0, 8.0));
      float railCoord = mix(-1.9, 1.9, railIdx / 8.0) + (h4 - 0.5) * 0.08;
      float spanCoord = (h3 * 2.0 - 1.0) * 1.9;
      float axisSelect = step(0.5, h0);
      float wx = mix(railCoord, spanCoord, axisSelect);
      float wz = mix(spanCoord, railCoord, axisSelect);
      float wy = mix(-0.08, 0.18, h1);
      dstPos = rotX(vec3(wx, wy, wz), 0.28);
    } else if (uBridgeId < 2.5) {
      // Bridge 2 (5 -> 6): centered flattened Silicon wafer -> vertical ascending Gallery Column helix
      float traceIdx = floor(clamp(h0 * 9.0, 0.0, 8.0));
      float traceCoord = mix(-2.0, 2.0, traceIdx / 8.0) + (h4 - 0.5) * 0.12;
      float freeCoord = (h1 * 2.0 - 1.0) * 2.0;
      float axisPick = step(0.5, h2);
      float sx = mix(traceCoord, freeCoord, axisPick);
      float sz = mix(freeCoord, traceCoord, axisPick);
      srcPos = vec3(sx, (h3 - 0.5) * 0.03, sz);

      float helixR = 1.65 + (h2 - 0.5) * 0.05;
      float helixY = mix(-2.2, 2.0, h3);
      float theta = aSeed.y * TAU + easeT * 3.2;
      dstPos = vec3(cos(theta) * helixR, helixY, sin(theta) * helixR);
    } else {
      // Bridge 3 (6 -> 7): 6 compressed Gallery frieze bars -> Horizon blade crest & 7 monolith fins
      float barIdx = floor(clamp(h0 * 6.0, 0.0, 5.0));
      float barCenterX = mix(-2.35, 2.35, barIdx / 5.0);
      float bx = clamp(barCenterX + (h1 - 0.5) * 0.72, -2.8, 2.8);
      float by = mix(-0.25, 0.65, h2);
      float bz = mix(-0.4, 0.1, h3);
      srcPos = vec3(bx, by, bz);

      float tickIdx = floor(clamp(h4 * 7.0, 0.0, 6.0));
      float tickX = mix(-2.95, 2.95, tickIdx / 6.0);
      float isCrest = step(0.74, h0);
      float hx = mix(tickX + (h1 - 0.5) * 0.12, (h1 * 2.0 - 1.0) * 2.95, isCrest);
      hx = clamp(hx, -2.95, 2.95);
      float hy = mix(aSeed.w * 0.65, aSeed.w * 0.08, isCrest);
      float hz = (h2 - 0.5) * 0.10;
      dstPos = vec3(hx, hy, hz);
    }

    vec3 worldSrc = srcPos * uSrcScale + uSrcOffset;
    vec3 worldDst = dstPos * uDstScale + uDstOffset;
    vec3 morphed = mix(worldSrc, worldDst, easeT);

    // Helical curl arc peaking mid-flight and collapsing cleanly to 0 at endpoints
    float curlAngle = aSeed.y * TAU + uTime * 0.65 + easeT * 2.4;
    float curlScale = mix(uSrcScale, uDstScale, easeT);
    float curlRadius = (0.20 + aSeed.w * 0.28) * arc * curlScale;
    vec3 curlOffset = vec3(
      cos(curlAngle) * curlRadius,
      sin(curlAngle * 0.85 + aSeed.z * PI) * curlRadius * 0.62 + arc * 0.14 * (aSeed.w - 0.35),
      sin(curlAngle) * curlRadius
    );

    vec3 finalPos = morphed + curlOffset;
    vec4 mvPosition = modelViewMatrix * vec4(finalPos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float baseSize = mix(10.5, 19.5, aSeed.w) * (0.86 + 0.38 * arc);
    float distScale = 1.0 / max(-mvPosition.z, 1.0);
    gl_PointSize = clamp(baseSize * distScale * uPixelRatio, 1.5, 20.0);

    // Smoked Amethyst (#6E56CF) -> Electric Iris (#9B87F5) -> Cool Mist Pearl (#ECEAF4)
    vec3 smokedAmethyst = vec3(0.4314, 0.3373, 0.8118);
    vec3 electricIris = vec3(0.6078, 0.5294, 0.9608);
    vec3 coolMistPearl = vec3(0.9255, 0.9176, 0.9569);

    float paletteCoord = clamp(aSeed.z * 0.78 + uMorphT * 0.22, 0.0, 1.0);
    vec3 baseColor = paletteCoord < 0.55
      ? mix(smokedAmethyst, electricIris, paletteCoord / 0.55)
      : mix(electricIris, coolMistPearl, (paletteCoord - 0.55) / 0.45);
    vColor = mix(baseColor, coolMistPearl, arc * 0.24);

    float shimmer = 0.78 + 0.22 * sin(uTime * 2.4 + aSeed.y * TAU);
    vSeedAlpha = shimmer * (0.72 + 0.28 * arc);
  }
`,ad=`
  uniform sampler2D uParticleTex;
  uniform float uAlpha;

  varying vec3 vColor;
  varying float vSeedAlpha;

  void main() {
    vec4 sprite = texture2D(uParticleTex, gl_PointCoord);
    float alpha = sprite.a * uAlpha * vSeedAlpha;
    gl_FragColor = vec4(vColor * sprite.rgb * alpha, alpha);
  }
`,ld=`
  varying vec2 vRingPos;

  void main() {
    vRingPos = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,cd=`
  #define PI 3.14159265359

  uniform float uAlpha;
  uniform float uMorphT;
  uniform float uTime;

  varying vec2 vRingPos;

  void main() {
    float r = length(vRingPos);
    float radial = clamp((r - 0.96) / 0.04, 0.0, 1.0);
    float bandFade = pow(sin(radial * PI), 0.85);

    float theta = atan(vRingPos.y, vRingPos.x);
    float orbitalSweep = 0.74 + 0.26 * sin(theta * 2.0 - uTime * 1.35 + uMorphT * PI * 2.0);

    vec3 smokedAmethyst = vec3(0.4314, 0.3373, 0.8118);
    vec3 electricIris = vec3(0.6078, 0.5294, 0.9608);
    vec3 coolMistPearl = vec3(0.9255, 0.9176, 0.9569);

    vec3 ringColor = mix(smokedAmethyst, electricIris, uMorphT);
    ringColor = mix(ringColor, coolMistPearl, orbitalSweep * 0.35);

    float alpha = uAlpha * sin(uMorphT * PI) * 0.32 * bandFade * orbitalSweep;
    gl_FragColor = vec4(ringColor * alpha, alpha);
  }
`;function dd(e){const t=new mt;t.name="TransitionBridgeAssembly",t.visible=!0;const s=id(1380014678),o=new Float32Array(Ns*3),n=new Float32Array(Ns*4);for(let f=0;f<Ns;f++){const m=s()*Math.PI*2,b=s()*2-1,v=Math.sqrt(Math.max(0,1-b*b)),S=Math.cbrt(s()),g=f*3;o[g]=S*v*Math.cos(m),o[g+1]=S*b,o[g+2]=S*v*Math.sin(m);const w=f*4;n[w]=s(),n[w+1]=s(),n[w+2]=s(),n[w+3]=s()}const i=new zo;i.setAttribute("position",new At(o,3)),i.setAttribute("aSeed",new At(n,4)),i.setDrawRange(0,Ns),i.computeBoundingSphere();const r=new xt({uniforms:{uParticleTex:{value:e.particle},uBridgeId:{value:0},uMorphT:{value:0},uAlpha:{value:0},uTime:{value:0},uPixelRatio:{value:aa()},uSrcOffset:{value:new ot},uDstOffset:{value:new ot},uSrcScale:{value:1},uDstScale:{value:1}},vertexShader:rd,fragmentShader:ad,transparent:!0,depthWrite:!1,blending:So}),a=new ni(i,r);a.name="TransitionBridgeParticles",a.frustumCulled=!1,t.add(a);const d=new El(.96,1,64),h=new xt({uniforms:{uAlpha:{value:0},uMorphT:{value:0},uTime:{value:0}},vertexShader:ld,fragmentShader:cd,transparent:!0,depthWrite:!1,side:Ca,blending:So}),u=new pe(d,h);u.name="TransitionBridgeOrbitalRing",u.frustumCulled=!1,t.add(u);let c=null;function p(f,m,b,v){const S=Gi(Number.isFinite(f)?f:0);let g=null;for(let _=0;_<ia.length;_++){const B=ia[_];if(S>=B.pStart&&S<=B.pEnd){g=B;break}}if(!g){t.visible=!1;return}const w=S<=g.pPeak?ra(g.pStart,g.pPeak,S):ra(g.pEnd,g.pPeak,S);if(w<=nd){t.visible=!1;return}t.visible=!0,c!==v&&(c=v,i.setDrawRange(0,v?od:Ns));const P=Gi((S-g.pStart)/(g.pEnd-g.pStart)),C=v?g.mobileSrc:g.desktopSrc,M=v?g.mobileDst:g.desktopDst,x=r.uniforms;x.uBridgeId.value=g.id,x.uMorphT.value=P,x.uAlpha.value=w,x.uTime.value=m,x.uPixelRatio.value=aa(),x.uSrcOffset.value.set(C.offset.x,C.offset.y,C.offset.z),x.uDstOffset.value.set(M.offset.x,M.offset.y,M.offset.z),x.uSrcScale.value=C.scale,x.uDstScale.value=M.scale;const E=h.uniforms;E.uAlpha.value=w,E.uMorphT.value=P,E.uTime.value=m,u.position.lerpVectors(x.uSrcOffset.value,x.uDstOffset.value,P);const A=En(C.scale,M.scale,P),D=.94+.14*Math.sin(P*Math.PI);u.scale.setScalar(A*g.ringRadiusScale*D),u.rotation.set(En(g.ringRotStart.x,g.ringRotEnd.x,P),En(g.ringRotStart.y,g.ringRotEnd.y,P),En(g.ringRotStart.z,g.ringRotEnd.z,P)),t.rotation.y=b.smoothX*.035,t.rotation.x=-b.smoothY*.02}function l(){i.dispose(),r.dispose(),d.dispose(),h.dispose()}return{group:t,update:p,dispose:l}}const vs=[{progress:0,color:new N("#07070D"),fogDensity:.05},{progress:.35,color:new N("#0E0F1F"),fogDensity:.056},{progress:.65,color:new N("#141026"),fogDensity:.062},{progress:.85,color:new N("#0B0B19"),fogDensity:.046},{progress:1,color:new N("#090912"),fogDensity:.022}],Gs=[{progress:0,color:new N("#6E56CF")},{progress:.35,color:new N("#7F7AE8")},{progress:.62,color:new N("#8C77F2")},{progress:.85,color:new N("#7A63DF")},{progress:1,color:new N("#7A63DF")}],la=[.295,.452,.62,.74,.905],ds=new N,ca=new N;function ud(e){let t=0;for(let s=0;s<la.length;s++){const o=(e-la[s])/.024;t+=Math.exp(-o*o)}return Math.max(0,Math.min(1,t))}function pd(e,t,s,o,n){const i=new Qn({color:new N(o).multiplyScalar(n),side:Ca,toneMapped:!1}),r=new pe(e,i);return r.scale.set(t,s,1),r}function hd(e){const t=new xa;t.background=new N("#07070D");const s=[],o=[],n=new io(24,16,24),i=new Qn({color:460557,side:Rl}),r=new pe(n,i);t.add(r),s.push(n),o.push(i);const a=new io(.45,14,18),d=new Qn({color:723735});s.push(a),o.push(d);const h=new pe(a,d);h.position.set(-11.2,0,0),t.add(h);const u=new pe(a,d);u.position.set(11.2,0,0),t.add(u);const c=new Fo(1,1);s.push(c);const p=(x,E,A,D)=>{const _=pd(c,x,E,A,D);return t.add(_),o.push(_.material),_},l=p(14,3.2,"#ECEAF4",3.2);l.position.set(0,7.2,-1),l.rotation.x=Math.PI/2;const f=p(3.2,10.5,"#6E56CF",2.8);f.position.set(-9.2,1,-1.6),f.rotation.y=Math.PI/2.2;const m=p(2.8,11,"#C4B5FD",3.6);m.position.set(9.2,1.6,-2.4),m.rotation.y=-Math.PI/2.3;const b=p(10.5,11.5,"#3f3a70",2.7);b.position.set(-7.2,.8,8.6),b.lookAt(0,.4,0);const v=p(10.5,11.5,"#4b457d",2.8);v.position.set(7.2,1,8.6),v.lookAt(0,.4,0);const S=p(5,6.5,"#9d9ab5",1.5);S.position.set(4.5,2.2,8.5),S.lookAt(0,0,0);const g=p(7.5,6.2,"#9a96c4",1.95);g.position.set(-3.2,3.2,8.8),g.lookAt(0,0,0);const w=p(8.5,4.2,"#6E56CF",2.1);w.position.set(2.4,-5.8,6.4),w.lookAt(0,0,0);const P=p(16,16,"#18142C",1.35);P.position.set(0,-6.8,0),P.rotation.x=-Math.PI/2;const C=new _l(e),M=C.fromScene(t,.035);for(const x of s)x.dispose();for(const x of o)x.dispose();return C.dispose(),{pmremTarget:M,envMap:M.texture}}function fd(e,t){const s=Math.max(0,Math.min(1,e));for(let n=0;n<vs.length-1;n++){const i=vs[n],r=vs[n+1];if(s<=r.progress){const a=r.progress-i.progress||1,d=Math.max(0,Math.min(1,(s-i.progress)/a)),h=d*d*(3-2*d);return t.lerpColors(i.color,r.color,h),i.fogDensity+(r.fogDensity-i.fogDensity)*h}}const o=vs[vs.length-1];return t.copy(o.color),o.fogDensity}function md(e,t){const s=Math.max(0,Math.min(1,e));for(let o=0;o<Gs.length-1;o++){const n=Gs[o],i=Gs[o+1];if(s<=i.progress){const r=i.progress-n.progress||1,a=Math.max(0,Math.min(1,(s-n.progress)/r)),d=a*a*(3-2*a);t.lerpColors(n.color,i.color,d);return}}t.copy(Gs[Gs.length-1].color)}function gd(e,t){const{pmremTarget:s,envMap:o}=hd(e);t.environment=o,t.environmentIntensity=1.25;const n=new N("#07070D"),i=new lr(460557,vs[0].fogDensity);t.background=n,t.fog=i;const r=new cr(14208767,2.4);r.position.set(5,6,-4),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),r.shadow.camera.near=1,r.shadow.camera.far=20,r.shadow.camera.left=-4,r.shadow.camera.right=4,r.shadow.camera.top=4,r.shadow.camera.bottom=-4,r.shadow.bias=-5e-4,r.shadow.normalBias=.02,r.shadow.camera.updateProjectionMatrix(),t.add(r);const a=new cr(7231183,2.25);a.position.set(-6,2.5,-3.5),t.add(a);const d=new Il(12891645,1.5,14,1.8);d.position.set(1.6,1.1,4.4),t.add(d);let h=Number.NaN,u=Number.NaN;const c=(v,S)=>{const g=Number.isFinite(v)?v:0,w=Number.isFinite(S)?S:0;Math.abs(g-h)<1e-4&&Math.abs(w-u)<1e-4||(h=g,u=w,d.position.set(g*3.5+1.6,w*2.2+1.1,4.4))};let p=Number.NaN,l=-1,f=null;return{envMap:o,keyRim:r,counterRim:a,cursorLight:d,updatePointer:c,updateAtmosphere:(v,S)=>{const g=Number.isFinite(S)?Math.max(0,Math.min(1,S)):0;if(v===f&&Math.abs(g-p)<1e-4)return;v!==f&&(l=-1,f=v),p=g;const w=fd(g,ds),P=ud(g),C=w+P*.012,M=ds.getHex();v.background instanceof N?M!==l&&v.background.copy(ds):(n.copy(ds),v.background=n),v.fog instanceof lr?(M!==l&&v.fog.color.copy(ds),v.fog.density=C):(i.color.copy(ds),i.density=C,v.fog=i),r.intensity=2.4+P*.35,a.intensity=2.25+P*.45,md(g,ca),a.color.copy(ca),l=M},dispose:()=>{t.environment===o&&(t.environment=null);const v=[r,a,d];for(const S of v)t.remove(S),S.dispose();s.dispose()}}}const Dt=640,eo=960,U={backdropTop:"#0B0B17",backdropMid:"#131126",backdropBottom:"#090A14",coolMistPearl:"#ECEAF4",silverLavender:"#9D9AB5",smokedAmethyst:"#6E56CF",electricIris:"#9B87F5",softVioletGlow:"#C4B5FD",frameStroke:"rgba(196, 181, 253, 0.28)",hairlineSoft:"rgba(196, 181, 253, 0.16)",gridLine:"rgba(157, 154, 181, 0.13)"},vd='"Playfair Display", "Cormorant Garamond", Georgia, "Times New Roman", serif',dt='"JetBrains Mono", "SF Mono", "Fira Code", ui-monospace, Menlo, monospace',yd='"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif',k={x:48,y:216,w:544,h:522};function bd(e,t){const s=e.createLinearGradient(0,0,0,eo);s.addColorStop(0,U.backdropTop),s.addColorStop(.48,U.backdropMid),s.addColorStop(1,U.backdropBottom),e.fillStyle=s,e.fillRect(0,0,Dt,eo);const o=e.createRadialGradient(Dt*.5,eo*.46,24,Dt*.5,eo*.46,360);o.addColorStop(0,"rgba(110, 86, 207, 0.15)"),o.addColorStop(.55,"rgba(24, 20, 44, 0.08)"),o.addColorStop(1,"rgba(7, 7, 13, 0)"),e.fillStyle=o,e.fillRect(0,0,Dt,eo);const n=e.createRadialGradient(Dt*.5,eo*.5,Dt*.28,Dt*.5,eo*.5,eo*.64);n.addColorStop(0,"rgba(7, 7, 13, 0)"),n.addColorStop(1,"rgba(7, 7, 13, 0.52)"),e.fillStyle=n,e.fillRect(0,0,Dt,eo);const i=24,r=Dt-i*2,a=eo-i*2;e.strokeStyle=U.frameStroke,e.lineWidth=1,e.strokeRect(i+.5,i+.5,r-1,a-1);const d=12,h=[[i,i,1,1],[Dt-i,i,-1,1],[i,eo-i,1,-1],[Dt-i,eo-i,-1,-1]];e.strokeStyle="rgba(196, 181, 253, 0.68)",e.lineWidth=1.25;for(const[l,f,m,b]of h)e.beginPath(),e.moveTo(l,f+b*d),e.lineTo(l,f),e.lineTo(l+m*d,f),e.stroke(),e.beginPath(),e.moveTo(l-m*6,f),e.lineTo(l-m*2,f),e.moveTo(l,f-b*6),e.lineTo(l,f-b*2),e.stroke();e.save(),e.font=`600 18px ${dt}`,e.fillStyle=U.softVioletGlow,e.textBaseline="middle",e.textAlign="left",e.fillText(t.index,48,68),e.strokeStyle="rgba(155, 135, 245, 0.45)",e.lineWidth=1,e.beginPath(),e.moveTo(84,68),e.lineTo(132,68),e.stroke(),e.font=`500 11px ${dt}`,e.fillStyle=U.silverLavender,e.textAlign="right",e.fillText(`PLATE // ${t.index}`,Dt-48,68),e.font=`700 36px ${vd}`,e.fillStyle=U.coolMistPearl,e.textAlign="left",e.textBaseline="alphabetic",e.fillText(t.title,48,128),e.font=`500 13px ${dt}`,e.fillStyle=U.silverLavender,e.fillText(t.subtitle,49,162),e.strokeStyle=U.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(48,192.5),e.lineTo(Dt-48,192.5),e.stroke(),e.strokeStyle=U.electricIris,e.lineWidth=2,e.beginPath(),e.moveTo(48,192.5),e.lineTo(96,192.5),e.stroke(),e.fillStyle="rgba(7, 7, 13, 0.48)",e.fillRect(k.x,k.y,k.w,k.h),e.strokeStyle="rgba(157, 154, 181, 0.16)",e.lineWidth=1,e.strokeRect(k.x+.5,k.y+.5,k.w-1,k.h-1);const u=7;e.strokeStyle="rgba(196, 181, 253, 0.35)";const c=[[k.x,k.y,1,1],[k.x+k.w,k.y,-1,1],[k.x,k.y+k.h,1,-1],[k.x+k.w,k.y+k.h,-1,-1]];for(const[l,f,m,b]of c)e.beginPath(),e.moveTo(l,f+b*u),e.lineTo(l,f),e.lineTo(l+m*u,f),e.stroke();e.strokeStyle=U.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(48,762.5),e.lineTo(Dt-48,762.5),e.stroke(),e.font=`500 11px ${dt}`,e.fillStyle="rgba(157, 154, 181, 0.72)",e.textAlign="left",e.fillText("SYSTEM SPECIFICATION",48,796),e.fillText("ARCHITECTURE",332,796),e.font=`500 13px ${dt}`,e.fillStyle=U.coolMistPearl,e.fillText(t.metaLeft,48,822),e.fillText(t.metaRight,332,822);const p=890;e.strokeStyle="rgba(157, 154, 181, 0.24)",e.lineWidth=1,e.beginPath(),e.moveTo(48,p),e.lineTo(220,p),e.stroke();for(let l=0;l<=8;l++){const f=48+l*21.5,m=l%4===0?6:3;e.beginPath(),e.moveTo(f,p-m),e.lineTo(f,p+1),e.stroke()}e.font=`500 10px ${dt}`,e.fillStyle="rgba(157, 154, 181, 0.65)",e.textAlign="right",e.fillText(t.id.toUpperCase(),Dt-48,p+3),e.restore()}function wd(e,t,s,o,n,i){const r=Math.min(i,o/2,n/2);e.beginPath(),e.moveTo(t+r,s),e.lineTo(t+o-r,s),e.quadraticCurveTo(t+o,s,t+o,s+r),e.lineTo(t+o,s+n-r),e.quadraticCurveTo(t+o,s+n,t+o-r,s+n),e.lineTo(t+r,s+n),e.quadraticCurveTo(t,s+n,t,s+n-r),e.lineTo(t,s+r),e.quadraticCurveTo(t,s,t+r,s),e.closePath()}function Sd(e){e.save(),e.beginPath(),e.rect(k.x+1,k.y+1,k.w-2,k.h-2),e.clip(),e.strokeStyle=U.gridLine,e.lineWidth=1;for(let c=k.x+48;c<k.x+k.w;c+=48)e.beginPath(),e.moveTo(c+.5,k.y),e.lineTo(c+.5,k.y+k.h),e.stroke();e.font=`500 11px ${dt}`,e.fillStyle=U.silverLavender,e.fillText("VOLUMETRIC B-SCAN STACK // Z = 01..14",k.x+22,k.y+28);const t=14,s=k.x+40,o=k.w-92,n=96;for(let c=0;c<t;c++){const p=c/(t-1),l=(1-p)*24,f=k.y+108+p*168,m=[],b=[];for(let v=0;v<=n;v++){const S=v/n,g=s+l+S*o,w=(S-.41)/.085,P=(S-.62)/.075,C=(S-.27)/.06,M=34*Math.exp(-(w*w)),x=22*Math.exp(-(P*P)),E=12*Math.exp(-(C*C)),A=.35+.65*Math.sin(Math.PI*(.15+.72*p)),D=Math.sin(S*28+c*.9)*1.6,_=f-(M+x+E)*A+D,B=(S-.5)/.14,Q=20*Math.exp(-(B*B)),re=f-34+Q*(.5+.5*p)+Math.cos(S*18+c)*1.1;m.push([g,_]),b.push([g,re])}e.beginPath(),e.moveTo(m[0][0],m[0][1]);for(let v=1;v<m.length;v++)e.lineTo(m[v][0],m[v][1]);if(e.lineTo(m[m.length-1][0],f+26),e.lineTo(m[0][0],f+26),e.closePath(),e.fillStyle="rgba(11, 11, 23, 0.9)",e.fill(),c%2===0||c===t-1){e.beginPath(),e.moveTo(b[0][0],b[0][1]);for(let v=1;v<b.length;v++)e.lineTo(b[v][0],b[v][1]);e.strokeStyle=c===t-1?"rgba(157, 154, 181, 0.55)":"rgba(157, 154, 181, 0.18)",e.lineWidth=1,e.stroke()}e.beginPath(),e.moveTo(m[0][0],m[0][1]);for(let v=1;v<m.length;v++)e.lineTo(m[v][0],m[v][1]);c===t-1?(e.strokeStyle=U.coolMistPearl,e.lineWidth=2.1):c>=t-5?(e.strokeStyle=U.electricIris,e.lineWidth=1.4):(e.strokeStyle=U.smokedAmethyst,e.lineWidth=1.1),e.stroke()}const i=k.y+306;e.strokeStyle=U.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(k.x+20,i),e.lineTo(k.x+k.w-20,i),e.stroke(),e.font=`500 11px ${dt}`,e.fillStyle=U.silverLavender,e.fillText("RPE DRUSEN ELEVATION CONTOUR MAP",k.x+22,i+24),e.textAlign="right",e.fillStyle=U.softVioletGlow,e.fillText("PEAK +142 µM",k.x+k.w-22,i+24),e.textAlign="left";const r=k.x+36,a=i+38,d=k.w-72,h=152;e.fillStyle="rgba(14, 15, 31, 0.72)",e.fillRect(r,a,d,h),e.strokeStyle="rgba(155, 135, 245, 0.25)",e.strokeRect(r+.5,a+.5,d-1,h-1),e.strokeStyle="rgba(157, 154, 181, 0.16)",e.beginPath(),e.moveTo(r+d*.5,a),e.lineTo(r+d*.5,a+h),e.moveTo(r,a+h*.5),e.lineTo(r+d,a+h*.5),e.stroke();const u=[{cx:r+d*.4,cy:a+h*.52,rx:98,ry:56,rings:6,angle:-.18},{cx:r+d*.67,cy:a+h*.46,rx:68,ry:42,rings:5,angle:.22}];for(const c of u){for(let p=c.rings;p>=1;p--){const l=p/c.rings;e.save(),e.translate(c.cx,c.cy),e.rotate(c.angle),e.beginPath();const f=48;for(let m=0;m<=f;m++){const b=m/f*Math.PI*2,v=1+.06*Math.sin(b*3+p)+.04*Math.cos(b*2),S=Math.cos(b)*c.rx*l*v,g=Math.sin(b)*c.ry*l*v;m===0?e.moveTo(S,g):e.lineTo(S,g)}e.closePath(),p===1?(e.fillStyle="rgba(236, 234, 244, 0.16)",e.fill(),e.strokeStyle=U.coolMistPearl,e.lineWidth=1.5):p<=3?(e.strokeStyle=U.electricIris,e.lineWidth=1.2):(e.strokeStyle="rgba(110, 86, 207, 0.68)",e.lineWidth=1),e.stroke(),e.restore()}e.fillStyle=U.coolMistPearl,e.beginPath(),e.arc(c.cx,c.cy,2.5,0,Math.PI*2),e.fill()}e.restore()}function Md(e){e.save(),e.beginPath(),e.rect(k.x+1,k.y+1,k.w-2,k.h-2),e.clip(),e.fillStyle="rgba(157, 154, 181, 0.16)";for(let w=k.x+28;w<k.x+k.w-16;w+=28)for(let P=k.y+28;P<k.y+k.h-16;P+=28)e.fillRect(w,P,1.5,1.5);e.font=`500 11px ${dt}`,e.fillStyle=U.silverLavender,e.fillText("SERVICE MESH TOPOLOGY // AMQP + REST",k.x+22,k.y+28);const t=(w,P,C,M,x,E,A=!1)=>{e.fillStyle=A?"rgba(24, 20, 44, 0.94)":"rgba(14, 15, 31, 0.94)",wd(e,w,P,C,M,4),e.fill(),e.strokeStyle=A?U.electricIris:"rgba(196, 181, 253, 0.36)",e.lineWidth=A?1.5:1,e.stroke(),e.fillStyle=A?U.coolMistPearl:U.electricIris,e.beginPath(),e.arc(w+12,P+14,2.5,0,Math.PI*2),e.fill(),e.font=`600 13px ${yd}`,e.fillStyle=U.coolMistPearl,e.textAlign="center",e.fillText(x,w+C/2,P+M*.48),e.font=`500 10px ${dt}`,e.fillStyle=U.silverLavender,e.fillText(E,w+C/2,P+M*.78),e.textAlign="left"},s=(w,P)=>{e.fillStyle=U.coolMistPearl,e.beginPath(),e.arc(w,P,2.5,0,Math.PI*2),e.fill()},o={x:k.x+172,y:k.y+52,w:200,h:56},n=k.y+188,i=114,r=72,a=16,d=k.x+(k.w-(i*4+a*3))/2,h=[{title:"AUTH",sub:"JWT · RBAC",x:d,accent:!1},{title:"DEVICE",sub:"FASTAPI · IOT",x:d+(i+a),accent:!1},{title:"MONITOR",sub:"WS STREAM",x:d+(i+a)*2,accent:!1},{title:"CHAT",sub:"PHI-3 LLM",x:d+(i+a)*3,accent:!0}],u=k.y+382,c=216,p=68,l={x:k.x+44,y:u,w:c,h:p},f={x:k.x+k.w-44-c,y:u,w:c,h:p},m=k.y+146,b=o.x+o.w/2,v=o.y+o.h;e.strokeStyle="rgba(196, 181, 253, 0.45)",e.lineWidth=1.1,e.beginPath(),e.moveTo(b,v),e.lineTo(b,m),e.moveTo(h[0].x+i/2,m),e.lineTo(h[3].x+i/2,m);for(const w of h){const P=w.x+i/2;e.moveTo(P,m),e.lineTo(P,n)}e.stroke();const S=k.y+314,g=k.y+340;e.strokeStyle="rgba(155, 135, 245, 0.62)",e.lineWidth=1.2,e.beginPath();for(const w of[1,2,3]){const P=h[w].x+i/2-12;e.moveTo(P,n+r),e.lineTo(P,S)}e.moveTo(l.x+l.w*.45,S),e.lineTo(h[3].x+i/2-12,S),e.moveTo(l.x+l.w*.45,S),e.lineTo(l.x+l.w*.45,l.y),e.stroke(),e.strokeStyle="rgba(157, 154, 181, 0.42)",e.lineWidth=1.1,e.setLineDash([4,3]),e.beginPath();for(const w of[0,1,2]){const P=h[w].x+i/2+14;e.moveTo(P,n+r),e.lineTo(P,g)}e.moveTo(h[0].x+i/2+14,g),e.lineTo(f.x+f.w*.55,g),e.moveTo(f.x+f.w*.55,g),e.lineTo(f.x+f.w*.55,f.y),e.stroke(),e.setLineDash([]),e.strokeStyle="rgba(196, 181, 253, 0.4)",e.lineWidth=1.1,e.beginPath(),e.moveTo(l.x+l.w,l.y+l.h/2),e.lineTo(f.x,f.y+f.h/2),e.stroke(),t(o.x,o.y,o.w,o.h,"TRAEFIK","REVERSE PROXY · TLS",!0),s(b,v);for(const w of h)t(w.x,n,i,r,w.title,w.sub,w.accent),s(w.x+i/2,n);t(l.x,l.y,l.w,l.h,"RABBITMQ","AMQP EVENT BROKER",!0),t(f.x,f.y,f.w,f.h,"POSTGRES","RELATIONAL STORE",!1),s(l.x+l.w*.45,l.y),s(f.x+f.w*.55,f.y),e.font=`500 10px ${dt}`,e.fillStyle=U.softVioletGlow,e.fillText("HTTP/2 ROUTE",b+10,k.y+132),e.fillStyle=U.silverLavender,e.fillText("QUEUE",l.x+12,S-7),e.fillText("SQL",f.x+f.w-40,g-7),e.restore()}function Td(e){e.save(),e.beginPath(),e.rect(k.x+1,k.y+1,k.w-2,k.h-2),e.clip();const t=k.x+24,s=k.y+44,o=k.w-48,n=166;e.font=`500 11px ${dt}`,e.fillStyle=U.silverLavender,e.fillText("CARDIAC TELEMETRY // ECG + SPO2",t,k.y+28),e.textAlign="right",e.fillStyle=U.softVioletGlow,e.fillText("HR 78 BPM · LOS 4.2D",t+o,k.y+28),e.textAlign="left",e.fillStyle="rgba(11, 11, 23, 0.72)",e.fillRect(t,s,o,n),e.strokeStyle="rgba(157, 154, 181, 0.22)",e.lineWidth=1,e.strokeRect(t+.5,s+.5,o-1,n-1),e.strokeStyle=U.gridLine;for(let f=t+36;f<t+o;f+=36)e.beginPath(),e.moveTo(f+.5,s),e.lineTo(f+.5,s+n),e.stroke();for(let f=s+33;f<s+n;f+=33)e.beginPath(),e.moveTo(t,f+.5),e.lineTo(t+o,f+.5),e.stroke();const i=s+72;e.beginPath();const r=260;for(let f=0;f<=r;f++){const m=f/r,b=t+8+m*(o-16),v=m*4.4%1;let S=0;if(v>.12&&v<.22)S=-8*Math.sin((v-.12)/.1*Math.PI);else if(v>=.27&&v<.31)S=10*((v-.27)/.04);else if(v>=.31&&v<.35){const w=(v-.31)/.04;S=10-62*(w<.5?w*2:(1-w)*2)}else if(v>=.35&&v<.4){const w=(v-.35)/.05;S=16*Math.sin(w*Math.PI)}else v>=.5&&v<.68&&(S=-14*Math.sin((v-.5)/.18*Math.PI));const g=i+S;f===0?e.moveTo(b,g):e.lineTo(b,g)}e.strokeStyle="rgba(155, 135, 245, 0.36)",e.lineWidth=4,e.stroke(),e.strokeStyle=U.coolMistPearl,e.lineWidth=1.6,e.stroke();const a=s+132;e.beginPath();for(let f=0;f<=r;f++){const m=f/r,b=t+8+m*(o-16),v=(m*4.4+.85)%1,S=(v-.24)/.11,g=(v-.48)/.14,w=Math.exp(-(S*S))*20+Math.exp(-(g*g))*8,P=a-w;f===0?e.moveTo(b,P):e.lineTo(b,P)}e.strokeStyle=U.electricIris,e.lineWidth=1.35,e.stroke();const d=k.y+236;e.strokeStyle=U.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(t,d),e.lineTo(t+o,d),e.stroke(),e.font=`500 11px ${dt}`,e.fillStyle=U.silverLavender,e.fillText("LIME FEATURE ATTRIBUTION // XGBOOST",t,d+26);const h=k.x+336,u=148,c=d+56,p=34;e.strokeStyle="rgba(196, 181, 253, 0.35)",e.beginPath(),e.moveTo(h+.5,d+40),e.lineTo(h+.5,c+p*5+22),e.stroke(),e.font=`500 10px ${dt}`,e.fillStyle="rgba(157, 154, 181, 0.72)",e.textAlign="center",e.fillText("0.00",h,c+p*5+36),e.fillText("-0.5",h-u*.5,c+p*5+36),e.fillText("+0.5",h+u*.5,c+p*5+36),e.textAlign="left",[{label:"SOFA SCORE >= 7",weight:.68},{label:"LACTATE MAX",weight:.49},{label:"AGE / ADMIT TYPE",weight:.34},{label:"CREATININE MEAN",weight:.22},{label:"GCS SCORE >= 13",weight:-.36},{label:"SPO2 STABILITY",weight:-.24}].forEach((f,m)=>{const b=c+m*p;e.strokeStyle="rgba(157, 154, 181, 0.09)",e.beginPath(),e.moveTo(t,b+7),e.lineTo(t+o,b+7),e.stroke(),e.font=`500 11px ${dt}`,e.fillStyle=U.coolMistPearl,e.textAlign="left",e.fillText(f.label,t,b+11);const v=Math.abs(f.weight)*u,S=12,g=f.weight>=0?h:h-v;e.fillStyle=f.weight>=0?"rgba(155, 135, 245, 0.28)":"rgba(110, 86, 207, 0.24)",e.fillRect(g,b+1,v,S),e.strokeStyle=f.weight>=0?U.softVioletGlow:U.smokedAmethyst,e.lineWidth=1.2,e.strokeRect(g+.5,b+1.5,v-1,S-1);const w=`${f.weight>=0?"+":""}${f.weight.toFixed(2)}`;e.font=`500 11px ${dt}`,e.fillStyle=f.weight>=0?U.softVioletGlow:U.silverLavender,f.weight>=0?(e.textAlign="left",e.fillText(w,g+v+8,b+11)):(e.textAlign="right",e.fillText(w,g-8,b+11))}),e.restore()}function Vn(e,t,s){if(e.children!==null){for(const a of e.children)if(t.x>=a.x&&t.x<=a.x+a.w&&t.y>=a.y&&t.y<=a.y+a.h){Vn(a,t,s);return}return}if(e.point===null||e.depth>=s){e.point=t;return}const o=e.w/2,n=e.h/2,i=e.depth+1;e.children=[{x:e.x,y:e.y,w:o,h:n,depth:i,point:null,children:null},{x:e.x+o,y:e.y,w:o,h:n,depth:i,point:null,children:null},{x:e.x,y:e.y+n,w:o,h:n,depth:i,point:null,children:null},{x:e.x+o,y:e.y+n,w:o,h:n,depth:i,point:null,children:null}];const r=e.point;e.point=null,Vn(e,r,s),Vn(e,t,s)}function Pd(e){e.save(),e.beginPath(),e.rect(k.x+1,k.y+1,k.w-2,k.h-2),e.clip(),e.font=`500 11px ${dt}`,e.fillStyle=U.silverLavender,e.fillText("POINT QUADTREE SPATIAL PARTITION",k.x+24,k.y+28),e.textAlign="right",e.fillStyle=U.softVioletGlow,e.fillText("MAX DEPTH 5 · K-NEAREST",k.x+k.w-24,k.y+28),e.textAlign="left";const t=420,s=k.x+(k.w-t)/2,o=k.y+48;e.fillStyle="rgba(11, 11, 23, 0.78)",e.fillRect(s,o,t,t),e.strokeStyle="rgba(196, 181, 253, 0.42)",e.lineWidth=1.2,e.strokeRect(s+.5,o+.5,t-1,t-1);const n=[[.14,.18],[.24,.32],[.39,.21],[.72,.16],[.85,.28],[.64,.34],[.17,.61],[.31,.74],[.19,.84],[.81,.79],[.69,.86],[.88,.62],[.44,.43],[.49,.51],[.54,.47],[.58,.55],[.47,.61],[.61,.46],[.52,.64],[.38,.53],[.66,.59],[.42,.57]],i={x:s,y:o,w:t,h:t,depth:0,point:null,children:null},r=n.map(([l,f])=>({x:s+l*t,y:o+f*t}));for(const l of r)Vn(i,l,5);const a=l=>{if(!l.children)return;const f=l.x+l.w/2,m=l.y+l.h/2,b=Math.max(.14,.48-l.depth*.08);e.strokeStyle=`rgba(196, 181, 253, ${b.toFixed(2)})`,e.lineWidth=l.depth===0?1.2:1,e.beginPath(),e.moveTo(f,l.y),e.lineTo(f,l.y+l.h),e.moveTo(l.x,m),e.lineTo(l.x+l.w,m),e.stroke();for(const v of l.children)a(v)};a(i);const d=s+.51*t,h=o+.53*t,u=.175*t,c=e.createRadialGradient(d,h,6,d,h,u);c.addColorStop(0,"rgba(155, 135, 245, 0.22)"),c.addColorStop(1,"rgba(110, 86, 207, 0.05)"),e.fillStyle=c,e.beginPath(),e.arc(d,h,u,0,Math.PI*2),e.fill(),e.strokeStyle=U.softVioletGlow,e.lineWidth=1.4,e.setLineDash([5,4]),e.beginPath(),e.arc(d,h,u,0,Math.PI*2),e.stroke(),e.setLineDash([]);let p=0;for(const l of r)Math.hypot(l.x-d,l.y-h)<=u?(p++,e.strokeStyle="rgba(236, 234, 244, 0.35)",e.lineWidth=1,e.beginPath(),e.moveTo(d,h),e.lineTo(l.x,l.y),e.stroke(),e.strokeStyle=U.electricIris,e.lineWidth=1.3,e.beginPath(),e.arc(l.x,l.y,6,0,Math.PI*2),e.stroke(),e.fillStyle=U.coolMistPearl,e.beginPath(),e.arc(l.x,l.y,3,0,Math.PI*2),e.fill()):(e.fillStyle="rgba(157, 154, 181, 0.68)",e.beginPath(),e.arc(l.x,l.y,3,0,Math.PI*2),e.fill());e.strokeStyle=U.coolMistPearl,e.lineWidth=1.5,e.beginPath(),e.moveTo(d-7,h),e.lineTo(d+7,h),e.moveTo(d,h-7),e.lineTo(d,h+7),e.stroke(),e.font=`500 11px ${dt}`,e.fillStyle=U.softVioletGlow,e.fillText(`QUERY R = 1.5 KM · MATCHED: ${p} DRIVERS`,s,o+t+28),e.restore()}function Cd(e){e.save(),e.beginPath(),e.rect(k.x+1,k.y+1,k.w-2,k.h-2),e.clip(),e.font=`500 11px ${dt}`,e.fillStyle=U.silverLavender,e.fillText("64-BIT SIMD MMX DATAPATH // 4×16-BIT LANES",k.x+22,k.y+28);const t=4,s=104,o=18,n=t*s+(t-1)*o,i=k.x+(k.w-n)/2,r=k.y+48,a=34;e.fillStyle="rgba(14, 15, 31, 0.9)",e.fillRect(i,r,n,a),e.strokeStyle="rgba(196, 181, 253, 0.45)",e.lineWidth=1.2,e.strokeRect(i+.5,r+.5,n-1,a-1);const d=k.y+102;e.fillRect(i,d,n,a),e.strokeRect(i+.5,d+.5,n-1,a-1);const h=["[63:48]","[47:32]","[31:16]","[15:00]"],u=k.y+172,c=44,p=k.y+248;e.fillStyle="rgba(24, 20, 44, 0.94)",e.fillRect(i,p,n,a),e.strokeStyle=U.electricIris,e.lineWidth=1.4,e.strokeRect(i+.5,p+.5,n-1,a-1);for(let x=0;x<t;x++){const E=i+x*(s+o),A=E+s/2;if(x>0){const D=E-o/2;e.strokeStyle="rgba(157, 154, 181, 0.28)",e.lineWidth=1,e.beginPath(),e.moveTo(D,r),e.lineTo(D,r+a),e.moveTo(D,d),e.lineTo(D,d+a),e.moveTo(D,p),e.lineTo(D,p+a),e.stroke()}e.font=`500 10px ${dt}`,e.fillStyle=U.coolMistPearl,e.textAlign="center",e.fillText(`A${3-x} ${h[x]}`,A,r+21),e.fillText(`B${3-x} ${h[x]}`,A,d+21),e.fillStyle=U.softVioletGlow,e.fillText(`OUT${3-x}`,A,p+21),e.strokeStyle="rgba(196, 181, 253, 0.42)",e.lineWidth=1.1,e.beginPath(),e.moveTo(A-18,r+a),e.lineTo(A-18,u),e.moveTo(A+18,d+a),e.lineTo(A+18,u),e.moveTo(A,u+c),e.lineTo(A,p),e.stroke(),e.fillStyle="rgba(14, 15, 31, 0.96)",e.beginPath(),e.moveTo(E+4,u),e.lineTo(E+s-4,u),e.lineTo(E+s-14,u+c),e.lineTo(E+14,u+c),e.closePath(),e.fill(),e.strokeStyle=U.electricIris,e.lineWidth=1.3,e.stroke(),e.font=`600 11px ${dt}`,e.fillStyle=U.coolMistPearl,e.fillText(`ALU ${3-x}`,A,u+20),e.font=`500 9px ${dt}`,e.fillStyle=U.silverLavender,e.fillText("PADDW",A,u+34)}e.textAlign="left";const l=k.y+312;e.strokeStyle=U.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(k.x+22,l),e.lineTo(k.x+k.w-22,l),e.stroke(),e.font=`500 11px ${dt}`,e.fillStyle=U.silverLavender,e.fillText("SYNCHRONOUS TIMING TRACE // 100 MHZ",k.x+22,l+24);const f=k.x+22,m=k.x+114,b=k.w-138,v=6,S=b/v;e.strokeStyle="rgba(157, 154, 181, 0.16)",e.setLineDash([3,3]);for(let x=0;x<=v;x++){const E=m+x*S;e.beginPath(),e.moveTo(E,l+40),e.lineTo(E,l+190),e.stroke()}e.setLineDash([]);const g=l+58;e.font=`500 11px ${dt}`,e.fillStyle=U.silverLavender,e.fillText("CLK",f,g+4),e.strokeStyle=U.silverLavender,e.lineWidth=1.2,e.beginPath();for(let x=0;x<v;x++){const E=m+x*S,A=E+S*.5,D=E+S;x===0&&e.moveTo(E,g+10),e.lineTo(E,g-10),e.lineTo(A,g-10),e.lineTo(A,g+10),e.lineTo(D,g+10)}e.stroke();const w=l+100;e.fillStyle=U.softVioletGlow,e.fillText("SIMD_EN",f,w+4),e.strokeStyle=U.electricIris,e.lineWidth=1.4,e.beginPath(),e.moveTo(m,w+10),e.lineTo(m+S,w+10),e.lineTo(m+S,w-10),e.lineTo(m+S*5,w-10),e.lineTo(m+S*5,w+10),e.lineTo(m+b,w+10),e.stroke();const P=l+142;e.fillStyle=U.silverLavender,e.fillText("VALID",f,P+4),e.strokeStyle=U.softVioletGlow,e.lineWidth=1.3,e.beginPath(),e.moveTo(m,P+10),e.lineTo(m+S*2,P+10),e.lineTo(m+S*2,P-10),e.lineTo(m+S*5.4,P-10),e.lineTo(m+S*5.4,P+10),e.lineTo(m+b,P+10),e.stroke();const C=l+182;e.fillStyle=U.coolMistPearl,e.fillText("DATA64",f,C+4);const M=["IDLE","0x4A10","0x8F2C","0xC4B5","0xECEA","SYNC"];e.strokeStyle=U.coolMistPearl,e.lineWidth=1.25;for(let x=0;x<v;x++){const E=m+x*S,A=E+S,D=5;e.beginPath(),e.moveTo(E,C),e.lineTo(E+D,C-11),e.lineTo(A-D,C-11),e.lineTo(A,C),e.lineTo(A-D,C+11),e.lineTo(E+D,C+11),e.closePath(),e.fillStyle=x>=1&&x<=4?"rgba(155, 135, 245, 0.14)":"rgba(14, 15, 31, 0.6)",e.fill(),e.stroke(),e.font=`500 9px ${dt}`,e.fillStyle=U.coolMistPearl,e.textAlign="center",e.fillText(M[x],(E+A)/2,C+3)}e.textAlign="left",e.restore()}function xd(e){e.save(),e.beginPath(),e.rect(k.x+1,k.y+1,k.w-2,k.h-2),e.clip(),e.font=`500 11px ${dt}`,e.fillStyle=U.silverLavender,e.fillText("PERSPECTIVE TRACK SPLINE // OPENGL 3D",k.x+22,k.y+28);const t=k.y+56,s=k.x+k.w*.5,o=k.y+286;e.strokeStyle="rgba(157, 154, 181, 0.14)",e.lineWidth=1;for(let g=-6;g<=6;g++)e.beginPath(),e.moveTo(s+g*24,t),e.lineTo(s+g*84,o),e.stroke();for(let g=0;g<=6;g++){const w=Math.pow(g/6,1.7),P=t+w*(o-t);e.beginPath(),e.moveTo(k.x+20,P),e.lineTo(k.x+k.w-20,P),e.stroke()}const n=120,i=[],r=[],a=[];for(let g=0;g<=n;g++){const w=g/n*Math.PI*2,P=1+.24*Math.cos(w*2)-.16*Math.sin(w*3)+.1*Math.cos(w*4+.6),C=Math.cos(w)*P*185,M=Math.sin(w)*P*145,x=Math.sin(w*2+.5)*18,E=.01,A=1+.24*Math.cos((w+E)*2)-.16*Math.sin((w+E)*3)+.1*Math.cos((w+E)*4+.6),D=Math.cos(w+E)*A*185-C,_=Math.sin(w+E)*A*145-M,B=Math.hypot(D,_)||1,Q=-_/B,re=D/B,ue=(te,ie,y)=>{const F=ie*.54-y*.84,J=390/(ie*.84+y*.54+460);return[s+te*J,k.y+178+F*J*.85]},ne=17;a.push(ue(C,x,M)),i.push(ue(C-Q*ne,x,M-re*ne)),r.push(ue(C+Q*ne,x,M+re*ne))}e.strokeStyle="rgba(110, 86, 207, 0.55)",e.lineWidth=1;for(let g=0;g<n;g+=3)e.beginPath(),e.moveTo(i[g][0],i[g][1]),e.lineTo(r[g][0],r[g][1]),e.stroke();const d=(g,w,P,C=!1)=>{e.beginPath(),e.moveTo(g[0][0],g[0][1]);for(let M=1;M<g.length;M++)e.lineTo(g[M][0],g[M][1]);e.strokeStyle=w,e.lineWidth=P,C&&e.setLineDash([4,4]),e.stroke(),e.setLineDash([])};d(r,U.coolMistPearl,1.5),d(i,U.electricIris,1.3),d(a,"rgba(196, 181, 253, 0.45)",1,!0);const h=a[18];e.fillStyle=U.coolMistPearl,e.beginPath(),e.arc(h[0],h[1],3.5,0,Math.PI*2),e.fill(),e.font=`500 10px ${dt}`,e.fillStyle=U.softVioletGlow,e.fillText("T1 APEX",h[0]+8,h[1]-6);const u=k.y+306;e.strokeStyle=U.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(k.x+22,u),e.lineTo(k.x+k.w-22,u),e.stroke(),e.font=`500 11px ${dt}`,e.fillStyle=U.silverLavender,e.fillText("AERODYNAMIC SILHOUETTE PROJECTION GRID",k.x+22,u+24);const c=k.x+30,p=u+38,l=k.w-60,f=152;e.fillStyle="rgba(11, 11, 23, 0.72)",e.fillRect(c,p,l,f),e.strokeStyle="rgba(157, 154, 181, 0.2)",e.strokeRect(c+.5,p+.5,l-1,f-1),e.strokeStyle=U.gridLine;for(let g=c+32;g<c+l;g+=32)e.beginPath(),e.moveTo(g+.5,p),e.lineTo(g+.5,p+f),e.stroke();for(let g=p+25;g<p+f;g+=25)e.beginPath(),e.moveTo(c,g+.5),e.lineTo(c+l,g+.5),e.stroke();const m=p+118,b=c+66;e.strokeStyle=U.coolMistPearl,e.lineWidth=1.6,e.beginPath(),e.moveTo(b+10,m-6),e.lineTo(b+72,m-14),e.lineTo(b+148,m-28),e.lineTo(b+178,m-46),e.lineTo(b+216,m-48),e.lineTo(b+306,m-28),e.lineTo(b+332,m-52),e.lineTo(b+354,m-52),e.lineTo(b+346,m-10),e.lineTo(b+10,m-6),e.stroke();const v=[{cx:b+78,cy:m-18,r:22},{cx:b+294,cy:m-20,r:24}];for(const g of v)e.fillStyle="rgba(11, 11, 23, 0.9)",e.beginPath(),e.arc(g.cx,g.cy,g.r,0,Math.PI*2),e.fill(),e.strokeStyle=U.softVioletGlow,e.lineWidth=1.4,e.stroke(),e.strokeStyle="rgba(157, 154, 181, 0.45)",e.lineWidth=1,e.beginPath(),e.arc(g.cx,g.cy,g.r*.48,0,Math.PI*2),e.stroke();[0,14,28].forEach((g,w)=>{const P=m-34-g;e.strokeStyle=w===0?U.electricIris:"rgba(196, 181, 253, 0.42)",e.lineWidth=w===0?1.3:1,e.beginPath(),e.moveTo(c+14,P+18),e.bezierCurveTo(b+84,P+12,b+178,P-26+g*.25,c+l-14,P-14),e.stroke()}),e.restore()}const Ad=[{id:"oct-3d-drusen",index:"01",title:"OCT 3D DRUSEN",subtitle:"RESUNET · DINOV3 · RPE",metaLeft:"3D VOLUMETRIC SEGMENTATION",metaRight:"MACULAR OCT · RPE LAYER",drawDiagram:Sd},{id:"energy-management-system",index:"02",title:"ENERGY SYSTEM",subtitle:"FASTAPI · RABBITMQ · PHI-3",metaLeft:"DISTRIBUTED MICROSERVICES",metaRight:"TRAEFIK · AMQP · POSTGRES",drawDiagram:Md},{id:"icu-los-predictor",index:"03",title:"ICU PREDICTOR",subtitle:"MIMIC-III · XGBOOST · LIME",metaLeft:"CLINICAL LOS REGRESSION",metaRight:"MIMIC-III · LIME XAI",drawDiagram:Td},{id:"ride-sharing-app",index:"04",title:"RIDE SHARING",subtitle:"QUADTREE · SPRING · VAADIN",metaLeft:"SPATIAL PROXIMITY INDEX",metaRight:"SPRING BOOT · VAADIN UI",drawDiagram:Pd},{id:"fpga-mmx-embedded",index:"05",title:"SILICON & EMBEDDED",subtitle:"VHDL MMX · MIPS · C++",metaLeft:"64-BIT SIMD VHDL CORE",metaRight:"FPGA · MIPS · C++",drawDiagram:Cd},{id:"tropical-grandprix",index:"06",title:"GRAND PRIX 3D",subtitle:"C++ · OPENGL · BLENDER",metaLeft:"REAL-TIME 3D RENDERER",metaRight:"C++ · OPENGL · SHADERS",drawDiagram:xd}],da=512/Dt;function kd(e){if(e.resolutionScale!==void 0&&Number.isFinite(e.resolutionScale))return Math.max(.5,Math.min(1,e.resolutionScale));if(e.isMobile!==void 0)return e.isMobile?da:1;if(typeof window<"u"){const t=window.innerWidth<768,s=typeof navigator<"u"&&navigator.maxTouchPoints>0&&(window.devicePixelRatio||1)<=1.5;if(t||s)return da}return 1}function Ed(e=4){return Number.isFinite(e)?Math.max(1,Math.min(4,Math.floor(e))):4}function Id(e,t={}){const s=kd(t),o=Ed(t.maxAnisotropy),n=document.createElement("canvas");n.width=Math.round(Dt*s),n.height=Math.round(eo*s);const i=n.getContext("2d");if(!i)throw new Error(`Unable to acquire 2D context for gallery plate "${e.id}"`);s!==1&&i.scale(s,s),bd(i,e),e.drawDiagram(i);const r=new Aa(n);r.colorSpace=ii,r.anisotropy=o,r.minFilter=zi,r.magFilter=$i,r.needsUpdate=!0;const a=r.dispose.bind(r);return r.dispose=()=>{a(),n.width=0,n.height=0},r}function Rd(e={}){const t={};for(const s of Ad)t[s.id]=Id(s,e);return t}function _d(e=4){return Number.isFinite(e)?Math.max(1,Math.min(4,Math.floor(e))):4}function rl(e){let t=e>>>0;return()=>{t=t+1831565813|0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function Dd(e,t){const s=document.createElement("canvas");s.width=e,s.height=t;const o=s.getContext("2d");if(!o)throw new Error("Unable to acquire 2D canvas context for procedural PBR texture");return{canvas:s,ctx:o}}function ci(e,t,s,{wrapS:o,wrapT:n,anisotropy:i=4,colorSpace:r=cn}){const a=new Dl(e,t,s,Fl,Ll);return a.wrapS=o,a.wrapT=n,a.anisotropy=i,a.colorSpace=r,a.minFilter=zi,a.magFilter=$i,a.generateMipmaps=!0,a.flipY=!1,a.unpackAlignment=4,a.needsUpdate=!0,a}function Fd(e,{wrapS:t,wrapT:s,anisotropy:o=4,colorSpace:n=cn}){const i=new Aa(e);i.wrapS=t,i.wrapT=s,i.anisotropy=o,i.colorSpace=n,i.minFilter=zi,i.magFilter=$i,i.generateMipmaps=!0,i.needsUpdate=!0;const r=i.dispose.bind(i);return i.dispose=()=>{r(),e.width=0,e.height=0},i}function Io(e){return e<=0?0:e>=255?255:e|0}function xo(e,t,s){const o=Math.max(0,Math.min(1,(s-e)/(t-e)));return o*o*(3-2*o)}function ua(e,t,s,o){const n=t-1,i=s*2+1;let r=new Float32Array(e),a=new Float32Array(t);for(let d=0;d<o;d++){for(let u=0;u<t;u++){let c=0;for(let p=-s;p<=s;p++)c+=r[u+p&n];a[u]=c/i}const h=r;r=a,a=h}return r}function Ld(e){const t=rl(5351169),s=e-1,o=6,n=new Float32Array(o*e),i=new Float32Array(e);for(let p=0;p<o;p++){for(let S=0;S<e;S++)i[S]=t()*2-1;const l=ua(i,e,9,3),f=p*e,m=t()*Math.PI*2,b=t()*Math.PI*2,v=t()*Math.PI*2;for(let S=0;S<e;S++){const g=2*Math.PI*S/e,w=.45*Math.sin(g*1+m)+.32*Math.sin(g*2+b)+.23*Math.sin(g*4+v);n[f+S]=l[S]*1.15+w*.45}}const r=new Float32Array(e);for(let p=0;p<e;p++)r[p]=t()*2-1;const a=ua(r,e,4,3),d=new Float32Array(e),h=[{freq:3,amp:.34,phase:.4},{freq:7,amp:.24,phase:1.9},{freq:13,amp:.16,phase:3.1},{freq:21,amp:.11,phase:.8},{freq:31,amp:.07,phase:2.5}];for(let p=0;p<e;p++){const l=2*Math.PI*p/e;let f=0;for(const m of h)f+=m.amp*Math.sin(l*m.freq+m.phase);d[p]=f*.72+a[p]*.85}const u=new Int32Array(o);for(let p=0;p<o;p++)u[p]=(t()*e|0)&s;const c=new Float32Array(e*e);for(let p=0;p<e;p++){const l=p*e,f=2*Math.PI*p/e,m=d[p],b=.5+.5*Math.sin(f*2+.3),v=.5+.5*Math.cos(f*3+1.4),S=.5+.5*Math.sin(f*5+2.6),g=.5+.5*Math.cos(f*8+.9),w=.5+.5*Math.sin(f*11+4.1),P=.5+.5*Math.cos(f*15+2.2),C=1/(b+v+S+g+w+P),M=u[0],x=u[1],E=u[2],A=u[3],D=u[4],_=u[5];for(let B=0;B<e;B++){const Q=(b*n[0*e+(B+M&s)]+v*n[1*e+(B+x&s)]+S*n[2*e+(B+E&s)]+g*n[3*e+(B+A&s)]+w*n[4*e+(B+D&s)]+P*n[5*e+(B+_&s)])*C;c[l+B]=m*.68+Q*.32}}return c}function Od(e,t,s){const o=new Uint8Array(t*t*4),n=t-1,i=.08,r=.36;for(let a=0;a<t;a++){const d=a*t,h=(a-1&n)*t,u=(a+1&n)*t,c=(t-1-a)*t;for(let p=0;p<t;p++){const l=p-1&n,f=p+1&n,m=(e[d+f]-e[d+l])*i,b=(e[u+p]-e[h+p])*r,v=1/Math.sqrt(m*m+b*b+1),S=-m*v,g=-b*v,w=v,P=(c+p)*4;o[P]=Io(128+S*127),o[P+1]=Io(128+g*127),o[P+2]=Io(128+w*127),o[P+3]=255}}return ci(o,t,t,{wrapS:xs,wrapT:xs,anisotropy:s,colorSpace:cn})}function Bd(e,t,s){const n=new Uint8Array(262144),i=t-1,r=.28,a=.1;for(let d=0;d<256;d++){const h=d*2&i,u=h+1&i,c=h*t,p=u*t,f=(.5+.5*Math.sin(2*Math.PI*2*d/256+.8)-.5)*.2,m=(255-d)*256;for(let b=0;b<256;b++){const v=b*2&i,S=v+1&i,g=(e[c+v]+e[c+S]+e[p+v]+e[p+S])*.25,w=Math.max(0,Math.min(1,.5+g*.35+f)),P=Io((r+w*a)*255),C=(m+b)*4;n[C]=P,n[C+1]=P,n[C+2]=P,n[C+3]=255}}return ci(n,256,256,{wrapS:xs,wrapT:xs,anisotropy:s,colorSpace:cn})}function Nd(e=512,t=4){const{canvas:s,ctx:o}=Dd(e,e),n=rl(12667905);o.fillStyle="rgb(18, 18, 18)",o.fillRect(0,0,e,e),o.strokeStyle="rgb(28, 28, 28)",o.lineWidth=1,o.beginPath();for(let c=0;c<e;c+=32)o.moveTo(c+.5,0),o.lineTo(c+.5,e),o.moveTo(0,c+.5),o.lineTo(e,c+.5);o.stroke();const i=(c,p,l,f,m)=>{for(let b=-e;b<=e;b+=e)if(!(f+b<0||p+b>e))for(let v=-e;v<=e;v+=e)l+v<0||c+v>e||m(v,b)},r=[{x:24,y:24,w:120,h:96,c:16},{x:296,y:40,w:168,h:112,c:20},{x:56,y:280,w:156,h:140,c:18},{x:320,y:312,w:144,h:132,c:16}];o.fillStyle="rgb(38, 38, 38)",o.strokeStyle="rgb(58, 58, 58)",o.lineWidth=1.25;for(const c of r)o.beginPath(),o.moveTo(c.x+c.c,c.y),o.lineTo(c.x+c.w,c.y),o.lineTo(c.x+c.w,c.y+c.h-c.c),o.lineTo(c.x+c.w-c.c,c.y+c.h),o.lineTo(c.x,c.y+c.h),o.lineTo(c.x,c.y+c.c),o.closePath(),o.fill(),o.stroke();const a=(c,p,l,f,m)=>{o.strokeStyle=`rgb(${m}, ${m}, ${m})`,o.lineWidth=f,o.lineJoin="miter",o.lineCap="square";let b=1/0,v=1/0,S=-1/0,g=-1/0;for(let C=0;C<c.length;C++){const[M,x]=c[C];M<b&&(b=M),x<v&&(v=x),M>S&&(S=M),x>g&&(g=x)}const w=(p-1)*l/2,P=(C,M)=>{i(C-4,M-4,C+4,M+4,(x,E)=>{o.fillStyle="rgb(208, 208, 208)",o.beginPath(),o.arc(C+x,M+E,3.6,0,Math.PI*2),o.fill(),o.fillStyle="rgb(10, 10, 10)",o.beginPath(),o.arc(C+x,M+E,1.5,0,Math.PI*2),o.fill()})};for(let C=0;C<p;C++){const M=C*l-w,x=f;i(b+M-x,v+M-x,S+M+x,g+M+x,(B,Q)=>{o.beginPath();for(let re=0;re<c.length;re++){const[ue,ne]=c[re],te=ue+M+B,ie=ne+M+Q;re===0?o.moveTo(te,ie):o.lineTo(te,ie)}o.stroke()});const[E,A]=c[0],[D,_]=c[c.length-1];P(E+M,A+M),P(D+M,_+M)}};a([[48,80],[160,80],[208,128],[208,240],[256,288],[384,288]],5,6,2.1,180),a([[80,448],[80,336],[128,288],[128,192],[176,144],[304,144]],4,5.5,1.8,158),a([[368,48],[368,144],[416,192],[416,368],[368,416],[240,416]],4,5.5,1.75,165),a([[16,208],[96,208],[128,240],[128,256],[288,256],[336,208],[480,208]],3,5,1.5,140),a([[240,-32],[240,48],[272,80],[272,176]],3,5,1.4,136),a([[-32,384],[48,384],[80,352],[192,352],[224,384],[224,480]],3,5,1.4,136);const d=(c,p,l,f)=>{o.fillStyle="rgb(44, 44, 44)",o.fillRect(c-l,p-l,l*2,l*2),o.strokeStyle="rgb(96, 96, 96)",o.lineWidth=1.25,o.strokeRect(c-l,p-l,l*2,l*2);const m=l*.48;o.fillStyle="rgb(165, 165, 165)",o.fillRect(c-m,p-m,m*2,m*2),o.fillStyle="rgb(218, 218, 218)";const b=l*1.44,v=b/Math.max(1,f-1);for(let S=0;S<f;S++){const g=-b/2+S*v;o.fillRect(c+g-2.2,p-l-6,4.4,8),o.fillRect(c+g-2.2,p+l-2,4.4,8),o.fillRect(c-l-6,p+g-2.2,8,4.4),o.fillRect(c+l-2,p+g-2.2,8,4.4)}};d(104,80,26,6),d(384,384,30,7);const h=336,u=96;o.strokeStyle="rgb(74, 74, 74)",o.lineWidth=1,o.strokeRect(h-10,u-10,84,84);for(let c=0;c<6;c++)for(let p=0;p<6;p++){const l=h+p*12.5,f=u+c*12.5;o.fillStyle=(p+c)%3===0?"rgb(212, 212, 212)":"rgb(168, 168, 168)",o.beginPath(),o.arc(l,f,2.4,0,Math.PI*2),o.fill()}for(let c=0;c<42;c++){const p=16+(n()*30|0)*16,l=16+(n()*30|0)*16,f=2.8+n()*1.3;o.fillStyle="rgb(192, 192, 192)",o.beginPath(),o.arc(p,l,f,0,Math.PI*2),o.fill(),o.fillStyle="rgb(12, 12, 12)",o.beginPath(),o.arc(p,l,f*.42,0,Math.PI*2),o.fill()}return Fd(s,{wrapS:xs,wrapT:xs,anisotropy:t,colorSpace:cn})}function Gd(e=512,t=256,s=4){const o=new Uint8Array(e*t*4),n=new Float32Array(e),i=new Float32Array(e),r=new Float32Array(e),a=new Float32Array(e),d=new Float32Array(e),h=new Float32Array(e),u=new Float32Array(e),c=new Float32Array(e),p=new Float32Array(e),l=new Float32Array(t),f=new Float32Array(e),m=new Float32Array(e),b=new Float32Array(e),v=new Float32Array(e),S=1/(e-1);for(let y=0;y<e;y++){const me=y*S,Le=me-.5,F=Le*Le;p[y]=xo(.02,.14,me)*(1-xo(.86,.98,me)),f[y]=Math.sin(y*.14),m[y]=Math.cos(y*.14),b[y]=Math.cos(y*.08),v[y]=Math.sin(y*.08);const Z=12*F,J=16*Math.exp(-F/.011),we=me-.435,j=me-.515,Se=me-.595,ve=15*Math.exp(-(we*we)/.0011),ze=21*Math.exp(-(j*j)/.0015),W=11*Math.exp(-(Se*Se)/9e-4),$=ve+ze+W,q=1.8*Math.sin(me*Math.PI*7+.4)+1.1*Math.sin(me*Math.PI*15+1.3),he=68+Z+J+q*.55;n[y]=he,i[y]=he+18*(1-.68*Math.exp(-F/.009)),r[y]=i[y]+15*(1-.45*Math.exp(-F/.012)),a[y]=r[y]+14-$*.12;const ye=168+Z*.75+q*.35;u[y]=ye,h[y]=ye-2.5-$,d[y]=h[y]-11.5,c[y]=$>1.5?Math.min(1,$/16):0}for(let y=0;y<t;y++)l[y]=xo(14,52,y)*(1-xo(t-54,t-10,y));const g=1/(4.8*4.8),w=11*(4.8*4.8),P=1/(6.2*6.2),C=11*(6.2*6.2),M=1/(4.5*4.5),x=11*(4.5*4.5),E=1/(3.8*3.8),A=11*(3.8*3.8),D=1/(2.6*2.6),_=11*(2.6*2.6),B=1/(3.6*3.6),Q=11*(3.6*3.6),re=1/4,ue=44,ne=1/24;let te=2654435769;const ie=()=>(te^=te<<13,te^=te>>>17,te^=te<<5,(te>>>0&65535)/65535);for(let y=0;y<t;y++){const me=l[y],Le=Math.sin(y*.19),F=Math.cos(y*.19),Z=Math.cos(y*.11),J=Math.sin(y*.11),we=(t-1-y)*e;for(let j=0;j<e;j++){const Se=me*p[j],ve=(we+j)*4;if(Se<=.002){o[ve]=14,o[ve+1]=15,o[ve+2]=31,o[ve+3]=0;continue}const ze=n[j],W=i[j],$=r[j],q=a[j],he=d[j],ye=h[j],X=u[j],T=(y-ze)*(y-ze),O=(y-W)*(y-W),ge=(y-$)*(y-$),$e=(y-q)*(y-q),L=(y-he)*(y-he),De=(y-ye)*(y-ye),Ye=(y-X)*(y-X),Xe=T<w?Math.exp(-T*g):0,fe=O<C?Math.exp(-O*P):0,Je=ge<x?Math.exp(-ge*M):0,V=$e<A?Math.exp(-$e*E):0,xe=L<_?Math.exp(-L*D):0,Pe=De<Q?Math.exp(-De*B):0,Ce=Ye<ue?Math.exp(-Ye*re):0,Fe=c[j],le=Fe>0&&y>ye&&y<X?xo(ye,ye+3,y)*(1-xo(X-2.5,X,y))*Fe:0,it=y>ze-4&&y<ye+4?xo(ze-4,ze+6,y)*(1-xo(he-2,ye+4,y)):0;let Re=0;if(y>X){const ce=Math.exp(-(y-X)*ne),be=f[j]*F+m[j]*Le,Qe=b[j]*Z+v[j]*J,I=.5+.5*be*Qe;Re=ce*(.28+.25*I)}const Ke=.8+.4*(ie()*.65+ie()*.35),et=Math.min(1,(Xe*.82+xe*.78+Pe*1.05+Ce*.42)*Ke),at=Math.min(1,(fe*.52+Je*.38+V*.46+le*.55+it*.16)*Ke),ut=Re*Ke,se=Math.min(1,at*.9+ut*.7),lt=Math.min(1,et*.92),Y=14+se*141+lt*81,de=15+se*120+lt*99,Me=31+se*214+lt*-1,We=Math.min(1,et*.9+at*.56+ut*.34);o[ve]=Io(Y),o[ve+1]=Io(de),o[ve+2]=Io(Me),o[ve+3]=Io(We*Se*255)}}return ci(o,e,t,{wrapS:Jn,wrapT:Jn,anisotropy:s,colorSpace:ii})}function Ud(e=64){const t=new Uint8Array(e*e*4),s=(e-1)/2,o=1/(e*.48),n=o*o;for(let i=0;i<e;i++){const r=i-s,a=r*r,d=i*e;for(let h=0;h<e;h++){const u=h-s,c=(u*u+a)*n;let p=0;if(c<1){const f=Math.sqrt(c),m=Math.exp(-c*18),b=Math.pow(1-f,2.4)*.65,v=1-xo(.84,1,f);p=Math.min(1,(m+b)*v)}const l=(d+h)*4;t[l]=255,t[l+1]=255,t[l+2]=255,t[l+3]=Io(p*255)}}return ci(t,e,e,{wrapS:Jn,wrapT:Jn,anisotropy:1,colorSpace:ii})}function zd(e=4){const t=_d(e),s=512,o=Ld(s);return{brushedNormal:Od(o,s,t),brushedRoughness:Bd(o,s,t),circuitBump:Nd(512,t),octSlice:Gd(512,256,t),particle:Ud(64)}}function $d(e=4){return Number.isFinite(e)?Math.max(1,Math.min(4,Math.floor(e))):4}function Hd(e,t){e.initTexture(t.brushedNormal),e.initTexture(t.brushedRoughness),e.initTexture(t.circuitBump),e.initTexture(t.octSlice),e.initTexture(t.particle);for(const s of Object.values(t.panelTextures))e.initTexture(s)}function Xd(e=4,t={}){const s=$d(e),o=zd(s),n={maxAnisotropy:s,isMobile:t.isMobile,resolutionScale:t.resolutionScale},i=Rd(n),r={...o,panelTextures:i,dispose(){o.brushedNormal.dispose(),o.brushedRoughness.dispose(),o.circuitBump.dispose(),o.octSlice.dispose(),o.particle.dispose();for(const a of Object.values(i))a.dispose()}};return t.renderer&&Hd(t.renderer,r),r}const In=.76,Rn=.91,_n=45,Yd=30,us=.042,Us=[.3,.46,.61,.75,.9,1.01],pa=[.295,.452,.62,.74,.905],Wd=.024;function di(e){return e<0?0:e>1?1:e}function zs(e,t,s){const o=di((s-e)/(t-e));return o*o*(3-2*o)}function Ui(e,t,s){const o=di((s-e)/(t-e));return o*o*o*(o*(o*6-15)+10)}function ha(e){let t=0;for(let s=0;s<pa.length;s++){const o=(e-pa[s])/Wd;t+=Math.exp(-o*o)}return di(t)}function ft(e,t,s){return e+(t-e)*s}function fa(e,t,s,o){o.x=ft(e.x,t.x,s),o.y=ft(e.y,t.y,s),o.z=ft(e.z,t.z,s),o.lookX=ft(e.lookX,t.lookX,s),o.lookY=ft(e.lookY,t.lookY,s),o.lookZ=ft(e.lookZ,t.lookZ,s)}function Dn(e,t,s,o,n){switch(e){case 0:{const i=Ui(.08,.24,t);o?(n.x=0,n.y=ft(.15,.28,i)+Math.sin(s*.45)*.02,n.z=ft(6.4,7.1,i)):(n.x=ft(0,.2,i),n.y=ft(.12,.22,i)+Math.sin(s*.45)*.025,n.z=ft(6.85,7.45,i)),n.lookX=0,n.lookY=o?.08:.04,n.lookZ=0;return}case 1:{const i=zs(.3,.46,t);n.x=ft(-.6,.5,i),n.y=o?ft(.45,.72,i):ft(-.35,.25,i),n.z=o?ft(6.7,6.3,i):ft(6.2,5.85,i),n.lookX=o?0:-.1,n.lookY=o?-.16:.04,n.lookZ=0;return}case 2:{const i=zs(.46,.61,t);n.x=0,n.y=.05,n.z=o?ft(8.4,8.1,i):ft(7.25,7.05,i),n.lookX=0,n.lookY=o?.05:0,n.lookZ=0;return}case 3:{const i=zs(.61,.75,t);n.x=o?ft(.24,-.18,i):0,n.y=o?2.15:2.25,n.z=o?9.5:7.3,n.lookX=o?0:-.58,n.lookY=o?-.42:-.22,n.lookZ=0;return}case 4:{const i=zs(.75,.9,t),r=Math.sin((1-i)*Math.PI*.5)*.45;n.x=r,n.y=ft(-.12,.22,i),n.z=o?ft(8.4,8.8,i):ft(7.1,7.6,i),n.lookX=0,n.lookY=o?-.3:-.26,n.lookZ=0;return}default:{const i=zs(.9,1,t);n.x=0,n.y=o?1.55:ft(1.05,.62,i),n.z=o?7.5:ft(6,5.4,i),n.lookX=0,n.lookY=o?-.35:-.02,n.lookZ=0;return}}}function Fn(){return new Promise(e=>{if(typeof document<"u"&&document.hidden){window.setTimeout(e,0);return}window.requestAnimationFrame(()=>e())})}class ma{constructor(t,s={}){Te(this,"canvas");Te(this,"callbacks");Te(this,"scene",new xa);Te(this,"camera",new Ol(42,1,.1,80));Te(this,"raycaster",new Bl);Te(this,"pointerNdc",new G);Te(this,"hitScratch",[]);Te(this,"pointer",{x:0,y:0,smoothX:0,smoothY:0,active:!1});Te(this,"renderer",null);Te(this,"composer",null);Te(this,"renderPass",null);Te(this,"bloomPass",null);Te(this,"outputPass",null);Te(this,"studioRig",null);Te(this,"textures",null);Te(this,"assemblies",[]);Te(this,"galleryAssembly",null);Te(this,"interactiveMeshes",[]);Te(this,"progress",0);Te(this,"lastAtmosphereProgress",-1);Te(this,"elapsedTime",0);Te(this,"lastTimestamp",0);Te(this,"rafId",0);Te(this,"paused",!1);Te(this,"disposed",!1);Te(this,"initialized",!1);Te(this,"renderNeeded",!0);Te(this,"isMobile",!1);Te(this,"viewportWidth",0);Te(this,"viewportHeight",0);Te(this,"currentDpr",0);Te(this,"canvasRect",null);Te(this,"bloomEnabled",!0);Te(this,"qualityTier",0);Te(this,"currentFps",60);Te(this,"frameDeltaRing",new Float64Array(_n));Te(this,"frameRingIndex",0);Te(this,"frameRingCount",0);Te(this,"frameDeltaSum",0);Te(this,"hoverRaycastPending",!1);Te(this,"pointerHoveredIndex",-1);Te(this,"pointerHoveredProjectId",null);Te(this,"uiHoveredIndex",-1);Te(this,"currentPose",{x:0,y:.12,z:6.85,lookX:0,lookY:.04,lookZ:0});Te(this,"blendPoseScratch",{x:0,y:.12,z:6.85,lookX:0,lookY:.04,lookZ:0});Te(this,"cameraLookCurrent",new ot(0,0,0));Te(this,"handlePointerLeave",()=>{this.hoverRaycastPending=!1,this.clearPointerHover()});Te(this,"handleCanvasClick",t=>{var o,n;if(this.disposed||!this.galleryAssembly||this.progress<In||this.progress>Rn)return;const s=this.pickGalleryPanelAtClient(t.clientX,t.clientY);s&&((n=(o=this.callbacks).onPanelSelect)==null||n.call(o,s.projectId))});this.canvas=t,this.callbacks=s,this.isMobile=typeof window<"u"&&window.innerWidth<768,this.camera.position.set(0,this.isMobile?.15:.16,this.isMobile?6.4:6),this.camera.lookAt(0,0,0)}static isWebGLAvailable(){try{const t=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(t.getContext("webgl2")||t.getContext("webgl")))}catch{return!1}}async init(){var g,w,P,C,M,x,E,A,D,_;if(this.initialized||this.disposed)return;const t=Math.max(1,this.canvas.clientWidth||window.innerWidth),s=Math.max(1,this.canvas.clientHeight||window.innerHeight);this.isMobile=window.innerWidth<768;const o=this.computeTargetDpr();wa.enabled=!0;const n=new Nl({canvas:this.canvas,antialias:!1,powerPreference:"high-performance",alpha:!1});if(n.outputColorSpace=ii,n.toneMapping=Sa,n.toneMappingExposure=1.12,n.setPixelRatio(o),n.setSize(t,s,!1),n.shadowMap.enabled=!0,n.shadowMap.type=Gl,this.renderer=n,(w=(g=this.callbacks).onLoadProgress)==null||w.call(g,15,"Renderer"),await Fn(),this.disposed||(this.studioRig=gd(n,this.scene),(C=(P=this.callbacks).onLoadProgress)==null||C.call(P,40,"Studio PMREM"),await Fn(),this.disposed)||(this.textures=Xd(),(x=(M=this.callbacks).onLoadProgress)==null||x.call(M,65,"Procedural PBR & Gallery Plates"),await Fn(),this.disposed))return;const i=I0(this.textures),r=$0(this.textures),a=r0(this.textures),d=td(this.textures),h=y0(this.textures),u=M0(this.textures),c=dd(this.textures);this.galleryAssembly=h,this.interactiveMeshes=h.getInteractiveMeshes(),this.assemblies=[i,r,a,d,h,u,c];for(let B=0;B<this.assemblies.length;B++)this.scene.add(this.assemblies[B].group);const p=new e0(n),l=new s0(this.scene,this.camera),f=Math.max(1,Math.floor(t*o*.5)),m=Math.max(1,Math.floor(s*o*.5)),b=new ks(new G(f,m),.24,.42,.88),v=b.setSize.bind(b);b.setSize=(B,Q)=>{const re=Math.max(1,Math.floor(B*.5)),ue=Math.max(1,Math.floor(Q*.5));b.resolution.set(re,ue),v(re,ue)};const S=new o0;if(p.addPass(l),p.addPass(b),p.addPass(S),this.composer=p,this.renderPass=l,this.bloomPass=b,this.outputPass=S,this.canvas.addEventListener("pointerleave",this.handlePointerLeave),this.canvas.addEventListener("click",this.handleCanvasClick),(A=(E=this.callbacks).onLoadProgress)==null||A.call(E,85,"3D Assemblies"),await Fn(),!this.disposed){this.resize(),this.prewarmTexturesAndShaders(n),this.updateCamera(this.progress,this.isMobile),this.studioRig.updateAtmosphere(this.scene,this.progress),this.lastAtmosphereProgress=this.progress;for(let B=0;B<this.assemblies.length;B++)this.assemblies[B].update(this.progress,0,this.pointer,this.isMobile);this.renderNeeded=!0,this.renderFrame(),this.initialized=!0,(_=(D=this.callbacks).onLoadProgress)==null||_.call(D,100,"Ready"),this.paused||this.startLoop()}}setProgress(t){const s=di(Number.isFinite(t)?t:0);s!==this.progress&&(this.progress=s,this.renderNeeded=!0),s<In||s>Rn?(this.hoverRaycastPending=!1,this.clearPointerHover()):this.pointer.active&&(this.hoverRaycastPending=!0)}setPointer(t,s,o){const n=Number.isFinite(t)?Math.max(-1,Math.min(1,t)):0,i=Number.isFinite(s)?Math.max(-1,Math.min(1,s)):0,r=n!==this.pointer.x||i!==this.pointer.y||o!==this.pointer.active;if(this.pointer.x=n,this.pointer.y=i,this.pointer.active=o,r&&(this.renderNeeded=!0),!o){this.hoverRaycastPending=!1,this.clearPointerHover();return}r&&this.progress>=In&&this.progress<=Rn&&(this.hoverRaycastPending=!0)}setHoveredPanelFromUI(t){if(this.uiHoveredIndex=t,this.renderNeeded=!0,!this.galleryAssembly)return;const s=t>=0?t:this.pointerHoveredIndex;this.galleryAssembly.setHoveredIndex(s)}resize(){if(this.disposed||!this.renderer)return;const t=Math.max(1,this.canvas.clientWidth||window.innerWidth),s=Math.max(1,this.canvas.clientHeight||window.innerHeight);this.isMobile=window.innerWidth<768;const o=this.computeTargetDpr();this.canvasRect=this.canvas.getBoundingClientRect(),!(t===this.viewportWidth&&s===this.viewportHeight&&o===this.currentDpr)&&(this.viewportWidth=t,this.viewportHeight=s,this.currentDpr=o,this.camera.aspect=t/s,this.camera.fov=this.isMobile?48:42,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(o),this.renderer.setSize(t,s,!1),this.composer&&(this.composer.setPixelRatio(o),this.composer.setSize(t,s)),this.renderNeeded=!0)}setPaused(t){if(this.paused=t,t){this.rafId!==0&&(window.cancelAnimationFrame(this.rafId),this.rafId=0);return}this.initialized&&!this.disposed&&this.rafId===0&&(this.lastTimestamp=performance.now(),this.renderNeeded=!0,this.startLoop())}getFPS(){return this.currentFps}dispose(){var t,s,o,n,i,r,a;if(!this.disposed){this.disposed=!0,this.rafId!==0&&(window.cancelAnimationFrame(this.rafId),this.rafId=0),this.canvas.removeEventListener("pointerleave",this.handlePointerLeave),this.canvas.removeEventListener("click",this.handleCanvasClick),this.canvas.style.cursor="";for(let d=0;d<this.assemblies.length;d++)this.scene.remove(this.assemblies[d].group),this.assemblies[d].dispose();this.assemblies=[],this.interactiveMeshes=[],this.galleryAssembly=null,(t=this.studioRig)==null||t.dispose(),this.studioRig=null,(s=this.textures)==null||s.dispose(),this.textures=null,(o=this.renderPass)==null||o.dispose(),(n=this.bloomPass)==null||n.dispose(),(i=this.outputPass)==null||i.dispose(),(r=this.composer)==null||r.dispose(),this.renderPass=null,this.bloomPass=null,this.outputPass=null,this.composer=null,(a=this.renderer)==null||a.dispose(),this.renderer=null}}computeTargetDpr(){if(this.qualityTier>=2)return 1;const t=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches,s=this.isMobile||t;return Math.min(window.devicePixelRatio||1,s?1.5:2)}prewarmTexturesAndShaders(t){var o;if(this.textures){t.initTexture(this.textures.brushedNormal),t.initTexture(this.textures.brushedRoughness),t.initTexture(this.textures.circuitBump),t.initTexture(this.textures.octSlice),t.initTexture(this.textures.particle);const n=Object.values(this.textures.panelTextures);for(let i=0;i<n.length;i++)t.initTexture(n[i])}const s=[];this.scene.traverse(n=>{s.push({node:n,visible:n.visible}),n.visible=!0});try{this.updateCamera(this.progress,this.isMobile),(o=this.studioRig)==null||o.updateAtmosphere(this.scene,this.progress),t.compile(this.scene,this.camera),this.composer?this.composer.render():t.render(this.scene,this.camera)}finally{for(let n=0;n<s.length;n++)s[n].node.visible=s[n].visible}}startLoop(){this.lastTimestamp=performance.now();const t=s=>{if(this.disposed||this.paused){this.rafId=0;return}if(typeof document<"u"&&document.hidden){this.lastTimestamp=s,this.rafId=window.requestAnimationFrame(t);return}const o=Math.max(1,s-this.lastTimestamp);this.lastTimestamp=s;const n=Math.min(o/1e3,.05);this.elapsedTime+=n,this.recordPerformanceSample(o),this.stepSimulation(n),this.renderFrame(),this.rafId=window.requestAnimationFrame(t)};this.rafId=window.requestAnimationFrame(t)}resetQualityWindow(){this.frameRingIndex=0,this.frameRingCount=0,this.frameDeltaSum=0}recordPerformanceSample(t){if(t>250)return;this.frameRingCount<_n?(this.frameDeltaRing[this.frameRingIndex]=t,this.frameDeltaSum+=t,this.frameRingCount++):(this.frameDeltaSum-=this.frameDeltaRing[this.frameRingIndex],this.frameDeltaRing[this.frameRingIndex]=t,this.frameDeltaSum+=t),this.frameRingIndex=(this.frameRingIndex+1)%_n;const s=this.frameDeltaSum/this.frameRingCount;if(this.currentFps=s>0?Math.min(144,Math.round(1e3/s)):60,this.frameRingCount>=_n&&s>Yd){if(this.qualityTier===0)this.qualityTier=1,this.bloomEnabled=!1,this.bloomPass&&(this.bloomPass.enabled=!1),this.resetQualityWindow();else if(this.qualityTier===1){this.qualityTier=2,this.currentDpr=1;const o=this.viewportWidth||Math.max(1,this.canvas.clientWidth||window.innerWidth),n=this.viewportHeight||Math.max(1,this.canvas.clientHeight||window.innerHeight);this.renderer&&(this.renderer.setPixelRatio(1),this.renderer.setSize(o,n,!1)),this.composer&&(this.composer.setPixelRatio(1),this.composer.setSize(o,n)),this.resetQualityWindow()}}}stepSimulation(t){var i,r;const s=1-Math.exp(-t*8.5),o=this.pointer.active?this.pointer.x:0,n=this.pointer.active?this.pointer.y:0;if(this.pointer.smoothX=ft(this.pointer.smoothX,o,s),this.pointer.smoothY=ft(this.pointer.smoothY,n,s),(i=this.studioRig)==null||i.updatePointer(this.pointer.smoothX,this.pointer.smoothY),this.progress!==this.lastAtmosphereProgress&&(this.lastAtmosphereProgress=this.progress,(r=this.studioRig)==null||r.updateAtmosphere(this.scene,this.progress)),this.updateCamera(this.progress,this.isMobile),this.bloomPass&&this.bloomEnabled){const d=.24+ha(this.progress)*.14;Math.abs(d-this.bloomPass.strength)>.001&&(this.bloomPass.strength=d)}for(let a=0;a<this.assemblies.length;a++)this.assemblies[a].update(this.progress,this.elapsedTime,this.pointer,this.isMobile);this.hoverRaycastPending&&(this.hoverRaycastPending=!1,this.updateHoverFromPointerNdc()),this.renderNeeded=!0}renderFrame(){!this.renderNeeded||!this.renderer||this.disposed||this.paused||this.initialized&&typeof document<"u"&&document.hidden||(this.bloomEnabled&&this.composer?this.composer.render():this.renderer.render(this.scene,this.camera),this.renderNeeded=!1)}evaluateScenePose(t,s){for(let o=0;o<Us.length;o++){const n=Us[o];if(t<=n){if(Dn(o,t,this.elapsedTime,s,this.currentPose),o<Us.length-1&&t>n-us){const i=Ui(n-us,n+us,t);Dn(o+1,t,this.elapsedTime,s,this.blendPoseScratch),fa(this.currentPose,this.blendPoseScratch,i,this.currentPose)}else if(o>0){const i=Us[o-1];if(t<i+us){const r=Ui(i-us,i+us,t);Dn(o-1,t,this.elapsedTime,s,this.blendPoseScratch),fa(this.blendPoseScratch,this.currentPose,r,this.currentPose)}}return}}Dn(Us.length-1,t,this.elapsedTime,s,this.currentPose)}updateCamera(t,s){this.evaluateScenePose(t,s);const o=ha(t),i=(s?48:42)+o*(s?1.4:2.2);Math.abs(i-this.camera.fov)>.005&&(this.camera.fov=i,this.camera.updateProjectionMatrix());const r=this.pointer.smoothX*.16,a=this.pointer.smoothY*.1;this.camera.position.set(this.currentPose.x+r,this.currentPose.y+a,this.currentPose.z),this.cameraLookCurrent.set(this.currentPose.lookX,this.currentPose.lookY,this.currentPose.lookZ),this.camera.lookAt(this.cameraLookCurrent)}pickGalleryPanelFromNdc(t,s){if(!this.galleryAssembly||this.interactiveMeshes.length===0||(this.pointerNdc.set(t,s),this.raycaster.setFromCamera(this.pointerNdc,this.camera),this.hitScratch.length=0,this.raycaster.intersectObjects(this.interactiveMeshes,!1,this.hitScratch),this.hitScratch.length===0))return null;const o=this.hitScratch[0].object.userData;return typeof o.projectId!="string"||typeof o.panelIndex!="number"?null:{projectId:o.projectId,panelIndex:o.panelIndex}}pickGalleryPanelAtClient(t,s){const o=this.canvasRect??(this.canvasRect=this.canvas.getBoundingClientRect());if(o.width<=0||o.height<=0)return null;const n=(t-o.left)/o.width*2-1,i=-((s-o.top)/o.height)*2+1;return this.pickGalleryPanelFromNdc(n,i)}updateHoverFromPointerNdc(){var s,o;if(this.disposed||!this.galleryAssembly||!this.pointer.active)return;if(this.progress<In||this.progress>Rn){this.clearPointerHover();return}const t=this.pickGalleryPanelFromNdc(this.pointer.x,this.pointer.y);if(t){this.canvas.style.cursor!=="pointer"&&(this.canvas.style.cursor="pointer"),(t.panelIndex!==this.pointerHoveredIndex||t.projectId!==this.pointerHoveredProjectId)&&(this.pointerHoveredIndex=t.panelIndex,this.pointerHoveredProjectId=t.projectId,this.galleryAssembly.setHoveredIndex(t.panelIndex),(o=(s=this.callbacks).onPanelHover)==null||o.call(s,t.projectId,t.panelIndex));return}this.clearPointerHover()}clearPointerHover(){var t,s,o;this.canvas.style.cursor!==""&&(this.canvas.style.cursor=""),(this.pointerHoveredIndex!==-1||this.pointerHoveredProjectId!==null)&&(this.pointerHoveredIndex=-1,this.pointerHoveredProjectId=null,(t=this.galleryAssembly)==null||t.setHoveredIndex(this.uiHoveredIndex),(o=(s=this.callbacks).onPanelHover)==null||o.call(s,null,-1))}}ba.registerPlugin(Be);const Vd=2*Math.PI*52;let Ai=null,ga=-1,va="";function al(){return Ai||(Ai={loader:document.getElementById("loader"),percent:document.getElementById("loader-percent"),label:document.getElementById("loader-label"),arc:document.getElementById("loader-arc")}),Ai}function Ln(e,t){const s=Math.max(0,Math.min(100,Math.round(e))),o=al();if(s!==ga&&(ga=s,o.percent&&(o.percent.textContent=String(s).padStart(3,"0")),o.arc)){const n=Vd*(1-s/100);o.arc.setAttribute("stroke-dashoffset",n.toFixed(2))}t!==va&&(va=t,o.label&&(o.label.textContent=t))}function ya(){const{loader:e}=al();e&&e.classList.add("is-loaded")}function jd(e){for(let t=0;t<Ot.length;t++){const s=Ot[t];if(e>=s.start&&(e<s.end||t===Ot.length-1))return t}return 0}async function qd(){var Le;const e=document.documentElement,t=document.getElementById("film-stage"),s=document.getElementById("film-hud"),o=document.getElementById("film-fallback"),n=document.getElementById("webgl-canvas"),i=document.getElementById("cv"),r=document.getElementById("project-modal-root"),a=document.getElementById("cv-modal-root"),d=document.getElementById("site-chrome");if(!t||!s||!o||!i||!r){ya();return}const h=window.matchMedia("(prefers-reduced-motion: reduce)"),u=h.matches,c=ma.isWebGLAvailable(),p=!u&&c&&n!==null;u&&e.classList.add("reduced-motion"),c||e.classList.add("no-webgl");let l=0,f=-1,m=null,b=!1,v=null;const S=Mc(r),g=a?cc(a):null;Fc(s,o,F=>S.open(F),F=>{f=F,v==null||v.setHoveredPanelFromUI(F),fs(l,f)}),jc(i),pc(i,F=>S.open(F),()=>g==null?void 0:g.open());const w=document.getElementById("skip-to-cv"),P=document.getElementById("back-to-film"),C=document.getElementById("print-cv-top"),M=document.getElementById("replay-film-btn"),x=()=>{const F=h.matches?"auto":"smooth",Z=Math.max(0,i.getBoundingClientRect().top+window.scrollY);window.scrollTo({top:Z,behavior:F})},E=()=>{const F=h.matches?"auto":"smooth";window.scrollTo({top:0,behavior:F})},A=async()=>{await Promise.all(Array.from(document.images).map(F=>(F.loading="eager",F.complete?typeof F.decode=="function"?F.decode().catch(()=>{}):Promise.resolve():new Promise(Z=>{F.addEventListener("load",()=>{typeof F.decode=="function"?F.decode().catch(()=>{}).finally(Z):Z()},{once:!0}),F.addEventListener("error",()=>Z(),{once:!0})}))))};w==null||w.addEventListener("click",x),P==null||P.addEventListener("click",E),M==null||M.addEventListener("click",E),C==null||C.addEventListener("click",()=>{g==null||g.open()}),window.addEventListener("beforeprint",()=>{A()});let D=!1,_=-1/0;const B=()=>{const F=performance.now();D||F-_<250||(D=!0,requestAnimationFrame(()=>{D=!1,_=performance.now(),Be.refresh()}))};window.addEventListener("afterprint",B),window.matchMedia("print").addEventListener("change",F=>{F.matches||B()}),Ln(12,"Loading typography…");const Q=((Le=document.fonts)==null?void 0:Le.ready)??Promise.resolve();if(p&&n){v=new ma(n,{onLoadProgress:(F,Z)=>{Ln(Math.max(15,F),Z)},onPanelSelect:F=>{S.open(F)},onPanelHover:(F,Z)=>{m=F,f=Z,fs(l,f)}});try{await Promise.all([v.init(),Q])}catch{v.dispose(),v=null,e.classList.add("no-webgl")}}else await Q,Ln(100,"Ready");if(window.__PORTFOLIO_STATE__=()=>({progress:l,activeScene:jd(l),fps:v?v.getFPS():60,webglActive:v!==null,reducedMotion:u,paused:b,hoveredPanel:m}),fs(0,-1),v){v.setProgress(0);let F=0,Z=0,J=0;const we=()=>{if(F=0,!v||b)return;const ve=Z/Math.max(1,window.innerWidth)*2-1,ze=-(J/Math.max(1,window.innerHeight)*2-1);v.setPointer(ve,ze,!0)},j=ve=>{ve.pointerType==="touch"||!v||b||(Z=ve.clientX,J=ve.clientY,F===0&&(F=requestAnimationFrame(we)))},Se=()=>{F!==0&&(cancelAnimationFrame(F),F=0),v==null||v.setPointer(0,0,!1)};window.addEventListener("pointermove",j,{passive:!0}),e.addEventListener("pointerleave",Se,{passive:!0}),window.addEventListener("blur",Se)}const re={p:0};if(ba.to(re,{p:1,ease:"none",scrollTrigger:{trigger:t,start:"top top",end:"bottom bottom",scrub:u?!0:.72,invalidateOnRefresh:!0,onRefresh:F=>{l=F.progress,re.p=l,v==null||v.setProgress(l),fs(l,f)}},onUpdate:()=>{l=re.p,v==null||v.setProgress(l),fs(l,f)}}),v){let F=!1;const Z=()=>{const j=F||document.hidden||S.isOpen()||!!(g!=null&&g.isOpen());j!==b&&(b=j,v==null||v.setPaused(j))};new IntersectionObserver(j=>{for(const Se of j)F=!Se.isIntersecting;Z()},{threshold:0}).observe(t),document.addEventListener("visibilitychange",Z);const we=new MutationObserver(Z);we.observe(r,{attributes:!0,attributeFilter:["data-modal-open"]}),a&&we.observe(a,{attributes:!0,attributeFilter:["data-modal-open"]}),Z()}const ue=window.matchMedia("(pointer: coarse)");let ne=window.innerWidth,te=window.innerHeight,ie;window.addEventListener("resize",()=>{ie!==void 0&&window.clearTimeout(ie),ie=window.setTimeout(()=>{ie=void 0;const F=window.innerWidth,Z=window.innerHeight,J=ue.matches;Math.abs(F-ne)<2&&Math.abs(Z-te)<110&&J||(ne=F,te=Z,v==null||v.resize(),Be.refresh())},150)});let y=null;new IntersectionObserver(F=>{for(const Z of F){const J=Z.isIntersecting;J!==y&&(y=J,d==null||d.classList.toggle("is-cv-mode",J))}},{rootMargin:"-8% 0px -82% 0px",threshold:0}).observe(i),requestAnimationFrame(()=>{Ln(100,"Ready"),ya(),Be.refresh()})}qd();
