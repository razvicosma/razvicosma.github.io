var ri=Object.defineProperty;var ii=(e,t,s)=>t in e?ri(e,t,{enumerable:!0,configurable:!0,writable:!0,value:s}):e[t]=s;var X=(e,t,s)=>ii(e,typeof t!="symbol"?t+"":t,s);import{M as F,O as li,B as ro,F as is,S as ut,U as xn,V as x,W as As,H as Cs,N as wr,C as ci,R as hi,a as br,b as ui,L as pi,c as di,d as mi,A as Sr,e as fi,f as vi,g as gi,h as I,i as G,j as Qt,k as Uo,l as Qe,G as Ne,m as no,n as te,o as Ut,I as lt,p as Vo,T as Ho,q as Tr,r as Io,s as Tt,P as ao,t as Mi,u as qo,v as hs,w as us,x as Pt,E as qe,y as en,z as ls,D as $o,J as Kt,K as yi,Q as An,X as Pr,Y as xr,Z as bn,_ as rs,$ as Cn,a0 as wi,a1 as cs,a2 as Bn,a3 as Zo,a4 as bi,a5 as Ar,a6 as Cr,a7 as Si,a8 as Ti,a9 as Ir,aa as Er,ab as Fo,ac as Rr,ad as Rs,ae as ds,af as ma,ag as Pi,ah as fa,ai as va,aj as xi,ak as Nr,al as Ai,am as Ci,an as In,ao as ta,ap as Ii,aq as Ei,ar as Ri}from"./vendor-three-CrDmyQbp.js";import{T as Ni,G as nn,a as an,S as Ft,O as ga,b as Ma}from"./index-CLm09LcI.js";import"./vendor-gsap-DdEiTQuA.js";const En={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Bs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ki=new li(-1,1,1,-1,0,1);class Bi extends ro{constructor(){super(),this.setAttribute("position",new is([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new is([0,2,0,0,2,0],2))}}const _i=new Bi;class _n{constructor(t){this._mesh=new F(_i,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,ki)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class kr extends Bs{constructor(t,s){super(),this.textureID=s!==void 0?s:"tDiffuse",t instanceof ut?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=xn.clone(t.uniforms),this.material=new ut({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new _n(this.material)}render(t,s,o){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=o.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(s),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class ya extends Bs{constructor(t,s){super(),this.scene=t,this.camera=s,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,s,o){const n=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let i,r;this.inverse?(i=0,r=1):(i=1,r=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),a.buffers.stencil.setFunc(n.ALWAYS,i,4294967295),a.buffers.stencil.setClear(r),a.buffers.stencil.setLocked(!0),t.setRenderTarget(o),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(s),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(n.EQUAL,1,4294967295),a.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),a.buffers.stencil.setLocked(!0)}}class Fi extends Bs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class wa{constructor(t,s){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),s===void 0){const o=t.getSize(new x);this._width=o.width,this._height=o.height,s=new As(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Cs}),s.texture.name="EffectComposer.rt1"}else this._width=s.width,this._height=s.height;this.renderTarget1=s,this.renderTarget2=s.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new kr(En),this.copyPass.material.blending=wr,this.clock=new ci}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,s){this.passes.splice(s,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const s=this.passes.indexOf(t);s!==-1&&this.passes.splice(s,1)}isLastEnabledPass(t){for(let s=t+1;s<this.passes.length;s++)if(this.passes[s].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const s=this.renderer.getRenderTarget();let o=!1;for(let n=0,a=this.passes.length;n<a;n++){const i=this.passes[n];if(i.enabled!==!1){if(i.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),i.render(this.renderer,this.writeBuffer,this.readBuffer,t,o),i.needsSwap){if(o){const r=this.renderer.getContext(),p=this.renderer.state.buffers.stencil;p.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),p.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}ya!==void 0&&(i instanceof ya?o=!0:i instanceof Fi&&(o=!1))}}this.renderer.setRenderTarget(s)}reset(t){if(t===void 0){const s=this.renderer.getSize(new x);this._pixelRatio=this.renderer.getPixelRatio(),this._width=s.width,this._height=s.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,s){this._width=t,this._height=s;const o=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(o,n),this.renderTarget2.setSize(o,n);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(o,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Di={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Li extends Bs{constructor(){super();const t=Di;this.uniforms=xn.clone(t.uniforms),this.material=new hi({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new _n(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,s,o){this.uniforms.tDiffuse.value=o.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},br.getTransfer(this._outputColorSpace)===ui&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===pi?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===di?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===mi?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Sr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===fi?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===vi?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===gi&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(s),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Gi={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new I(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ns extends Bs{constructor(t,s,o,n){super(),this.strength=s!==void 0?s:1,this.radius=o,this.threshold=n,this.resolution=t!==void 0?new x(t.x,t.y):new x(256,256),this.clearColor=new I(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);this.renderTargetBright=new As(a,i,{type:Cs}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const l=new As(a,i,{type:Cs});l.texture.name="UnrealBloomPass.h"+u,l.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(l);const h=new As(a,i,{type:Cs});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),a=Math.round(a/2),i=Math.round(i/2)}const r=Gi;this.highPassUniforms=xn.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ut({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const p=[3,5,7,9,11];a=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(p[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new x(1/a,1/i),a=Math.round(a/2),i=Math.round(i/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=s,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const d=En;this.copyUniforms=xn.clone(d.uniforms),this.blendMaterial=new ut({uniforms:this.copyUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader,blending:Qt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new I,this.oldClearAlpha=1,this.basic=new Uo,this.fsQuad=new _n(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,s){let o=Math.round(t/2),n=Math.round(s/2);this.renderTargetBright.setSize(o,n);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(o,n),this.renderTargetsVertical[a].setSize(o,n),this.separableBlurMaterials[a].uniforms.invSize.value=new x(1/o,1/n),o=Math.round(o/2),n=Math.round(n/2)}render(t,s,o,n,a){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const i=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=o.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=o.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let r=this.renderTargetBright;for(let p=0;p<this.nMips;p++)this.fsQuad.material=this.separableBlurMaterials[p],this.separableBlurMaterials[p].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[p].uniforms.direction.value=Ns.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[p]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[p].uniforms.colorTexture.value=this.renderTargetsHorizontal[p].texture,this.separableBlurMaterials[p].uniforms.direction.value=Ns.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[p]),t.clear(),this.fsQuad.render(t),r=this.renderTargetsVertical[p];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(o),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=i}getSeparableBlurMaterial(t){const s=[];for(let o=0;o<t;o++)s.push(.39894*Math.exp(-.5*o*o/(t*t))/t);return new ut({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new x(.5,.5)},direction:{value:new x(.5,.5)},gaussianCoefficients:{value:s}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new ut({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Ns.BlurDirectionX=new x(1,0);Ns.BlurDirectionY=new x(0,1);function so(e,t=!1){const s=e[0].index!==null,o=new Set(Object.keys(e[0].attributes)),n=new Set(Object.keys(e[0].morphAttributes)),a={},i={},r=e[0].morphTargetsRelative,p=new ro;let c=0;for(let d=0;d<e.length;++d){const u=e[d];let l=0;if(s!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const h in u.attributes){if(!o.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;a[h]===void 0&&(a[h]=[]),a[h].push(u.attributes[h]),l++}if(l!==o.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(r!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const h in u.morphAttributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;i[h]===void 0&&(i[h]=[]),i[h].push(u.morphAttributes[h])}if(t){let h;if(s)h=u.index.count;else if(u.attributes.position!==void 0)h=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;p.addGroup(c,h,d),c+=h}}if(s){let d=0;const u=[];for(let l=0;l<e.length;++l){const h=e[l].index;for(let m=0;m<h.count;++m)u.push(h.getX(m)+d);d+=e[l].attributes.position.count}p.setIndex(u)}for(const d in a){const u=ba(a[d]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;p.setAttribute(d,u)}for(const d in i){const u=i[d][0].length;if(u===0)break;p.morphAttributes=p.morphAttributes||{},p.morphAttributes[d]=[];for(let l=0;l<u;++l){const h=[];for(let f=0;f<i[d].length;++f)h.push(i[d][f][l]);const m=ba(h);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;p.morphAttributes[d].push(m)}}return p}function ba(e){let t,s,o,n=-1,a=0;for(let c=0;c<e.length;++c){const d=e[c];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(s===void 0&&(s=d.itemSize),s!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(o===void 0&&(o=d.normalized),o!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=d.gpuType),n!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=d.count*s}const i=new t(a),r=new Qe(i,s,o);let p=0;for(let c=0;c<e.length;++c){const d=e[c];if(d.isInterleavedBufferAttribute){const u=p/s;for(let l=0,h=d.count;l<h;l++)for(let m=0;m<s;m++){const f=d.getComponent(l,m);r.setComponent(l+u,m,f)}}else i.set(d.array,p);p+=d.count*s}return n!==void 0&&(r.gpuType=n),r}const ht=[{id:0,pStart:.205,pPeak:.232,pEnd:.26,srcIndex:0,dstIndex:1,srcP:.207,dstP:.256,modeA:0,modeB:2,torsion:2.15,radialBurst:.3,flowAxis:[0,0,1]},{id:1,pStart:.345,pPeak:.372,pEnd:.4,srcIndex:1,dstIndex:2,srcP:.347,dstP:.396,modeA:1,modeB:2,torsion:1.75,radialBurst:.32,flowAxis:[0,1,0]},{id:2,pStart:.47,pPeak:.497,pEnd:.525,srcIndex:2,dstIndex:3,srcP:.472,dstP:.521,modeA:1,modeB:1,torsion:-1.65,radialBurst:.38,flowAxis:[0,1,0]},{id:3,pStart:.595,pPeak:.622,pEnd:.65,srcIndex:3,dstIndex:4,srcP:.597,dstP:.646,modeA:2,modeB:2,torsion:2.25,radialBurst:.36,flowAxis:[0,1,0]},{id:4,pStart:.73,pPeak:.757,pEnd:.785,srcIndex:4,dstIndex:5,srcP:.732,dstP:.781,modeA:1,modeB:0,torsion:-2.1,radialBurst:.3,flowAxis:[0,1,0]},{id:5,pStart:.865,pPeak:.892,pEnd:.922,srcIndex:5,dstIndex:6,srcP:.867,dstP:.918,modeA:4,modeB:3,torsion:0,radialBurst:.24,flowAxis:[0,0,1]}],on=`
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
`,zi=`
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
`;function Te(e){return e<=0?0:e>=1?1:e}function ke(e,t,s){const o=t-e;if(o===0)return s>=t?1:0;const n=Te((s-e)/o);return n*n*(3-2*n)}function Dt(e,t,s){const o=t-e;if(o===0)return s>=t?1:0;const n=Te((s-e)/o);return n*n*n*(n*(n*6-15)+10)}function as(e){return e-Math.floor(e)}function Ko(e,t,s){return e+(t-e)*s}function Go(e,t,s){let o=as(e*.1031),n=as(t*.1031),a=as(s*.1031);const i=o*(n+33.33)+n*(a+33.33)+a*(o+33.33);return o+=i,n+=i,a+=i,as((o+n)*a)}function Wi(e,t,s){const o=Math.floor(e),n=Math.floor(t),a=Math.floor(s),i=as(e),r=as(t),p=as(s),c=i*i*(3-2*i),d=r*r*(3-2*r),u=p*p*(3-2*p),l=Go(o,n,a),h=Go(o+1,n,a),m=Go(o,n+1,a),f=Go(o+1,n+1,a),y=Go(o,n,a+1),g=Go(o+1,n,a+1),w=Go(o,n+1,a+1),M=Go(o+1,n+1,a+1),v=Ko(l,h,c),b=Ko(m,f,c),S=Ko(y,g,c),T=Ko(w,M,c),P=Ko(v,b,d),A=Ko(S,T,d);return Ko(P,A,u)-.5}function Oi(e,t,s,o,n,a,i,r){const p=e-o,c=t-n,d=s-a,u=i>.1?i:.1;return r<.5?Te(c/u*.5+.5):r<1.5?Te(Math.hypot(p,c,d)/u):r<2.5?Te(1-Math.hypot(p,c,d)/u):r<3.5?Te(Math.abs(p)/u):r<4.5?Te(.5-c/u*.5):Te(d/u*.5+.5)}function oa(e){const t=Ni;let s=0;for(let o=0;o<ht.length;o++){const n=(e-ht[o].pPeak)/t;s+=Math.exp(-n*n)}return Te(s)}function la(e){for(let t=0;t<ht.length;t++){const s=ht[t];if(e>=s.pStart&&e<=s.pEnd){const o=Math.max(s.pEnd-s.pStart,1e-6);return{bridge:s,localT:Te((e-s.pStart)/o)}}}return null}function ps(e){let o=1;for(let n=0;n<ht.length;n++){const a=ht[n],i=a.pStart-.008,r=a.pEnd+.008,p=1-Dt(i-.012,i,e),c=Dt(r,r+.012,e),d=e<i?p:e>r?c:0;d<o&&(o=d)}return o}function io(e){return{dissolveA:Dt(0,.72,e),assembleB:Dt(.28,1,e)}}const Ui="morph-dissolve-v2",Br=`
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
${on}
`,Vi=`
#include <common>
${Br}
`,Hi=`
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
`,Xi=`
#include <begin_vertex>
if (morphPeelWeight > 0.0001) {
  transformed += morphSafeN * (morphPeelWeight * uMorphPeelAmp * (0.55 + 0.85 * morphCellRand))
    + morphTangentSwirl * (morphPeelWeight * uMorphSwirlAmp * (morphCellRand * 2.0 - 1.0) * uMorphDirection);
}
`,Yi=`
#include <common>
${Br}
`,qi=`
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
`,$i=`
#include <color_fragment>
if (morphCliffFactor > 0.001) {
  diffuseColor.rgb *= 1.0 - morphCliffFactor * 0.52;
}
`,Zi=`
#include <emissivemap_fragment>
if (morphCliffFactor > 0.001 || morphCrackFactor > 0.001) {
  totalEmissiveRadiance += mix(uMorphEdgeColor, uMorphCoreColor, morphCliffFactor * morphCliffFactor) * (morphCliffFactor * 1.3)
    + uMorphEdgeColor * (morphCrackFactor * 1.15);
}
`;function Do(e){return{uMorphAmount:{value:0},uMorphMode:{value:(e==null?void 0:e.mode)??0},uMorphCenter:{value:new G},uMorphSpan:{value:(e==null?void 0:e.span)??2.4},uMorphNoiseScale:{value:(e==null?void 0:e.noiseScale)??1.65},uMorphEdgeWidth:{value:(e==null?void 0:e.edgeWidth)??.09},uMorphEdgeColor:{value:new I((e==null?void 0:e.edgeColor)??"#9B87F5")},uMorphCoreColor:{value:new I((e==null?void 0:e.coreColor)??"#ECEAF4")},uMorphPeelAmp:{value:(e==null?void 0:e.peelAmp)??.14},uMorphSwirlAmp:{value:(e==null?void 0:e.swirlAmp)??.09},uMorphPeelBand:{value:(e==null?void 0:e.peelBand)??.18},uMorphDirection:{value:(e==null?void 0:e.direction)??1}}}function Se(e,t,s="v2"){return e.customProgramCacheKey=()=>Ui,e.onBeforeCompile=o=>{o.uniforms.uMorphAmount=t.uMorphAmount,o.uniforms.uMorphMode=t.uMorphMode,o.uniforms.uMorphCenter=t.uMorphCenter,o.uniforms.uMorphSpan=t.uMorphSpan,o.uniforms.uMorphNoiseScale=t.uMorphNoiseScale,o.uniforms.uMorphEdgeWidth=t.uMorphEdgeWidth,o.uniforms.uMorphEdgeColor=t.uMorphEdgeColor,o.uniforms.uMorphCoreColor=t.uMorphCoreColor,o.uniforms.uMorphPeelAmp=t.uMorphPeelAmp,o.uniforms.uMorphSwirlAmp=t.uMorphSwirlAmp,o.uniforms.uMorphPeelBand=t.uMorphPeelBand,o.uniforms.uMorphDirection=t.uMorphDirection,o.vertexShader=o.vertexShader.replace("#include <common>",Vi).replace("#include <beginnormal_vertex>",Hi).replace("#include <begin_vertex>",Xi),o.fragmentShader=o.fragmentShader.replace("#include <common>",Yi).replace("#include <clipping_planes_fragment>",qi).replace("#include <color_fragment>",$i).replace("#include <emissivemap_fragment>",Zi)},e.needsUpdate=!0,e}function ji(e,t,s="v2"){for(const o of e)Se(o,t,s)}function Ss(e){return Math.max(0,Math.min(1,e))}function Ao(e,t,s){const o=Ss((s-e)/(t-e));return o*o*(3-2*o)}function $t(e,t,s){return e+(t-e)*s}const to=[.258,.288,.318,.346];function Qi(e){return e<=to[0]+.0055?0:e<to[1]-.0055?Ao(to[0]+.0055,to[1]-.0055,e):e<=to[1]+.0055?1:e<to[2]-.0055?1+Ao(to[1]+.0055,to[2]-.0055,e):e<=to[2]+.0055?2:e<to[3]-.0055?2+Ao(to[2]+.0055,to[3]-.0055,e):3}function Ki(e){const t=e.index?e.toNonIndexed():e.clone();if(t.getAttribute("normal")||t.computeVertexNormals(),!t.getAttribute("uv")){const s=t.getAttribute("position").count;t.setAttribute("uv",new Qe(new Float32Array(s*2),2))}for(const s of Object.keys(t.attributes))s!=="position"&&s!=="normal"&&s!=="uv"&&t.deleteAttribute(s);return t}function _r(e){const t=e.map(Ki),s=so(t,!1);for(const o of t)o.dispose();for(const o of e)o.dispose();if(!s)throw new Error("ChronometerRingAssembly: failed to merge BufferGeometries");return s}function Ji(){const n=460.2828282828283,a=512-n,i=document.createElement("canvas");i.width=1024,i.height=1024;const r=i.getContext("2d"),p=document.createElement("canvas");p.width=1024,p.height=1024;const c=p.getContext("2d");r.fillStyle="#0B0B17",r.fillRect(0,0,1024,1024),c.fillStyle="#808080",c.fillRect(0,0,1024,1024);for(let m=0;m<42;m++){const f=m/41,y=n+f*a,g=12+m%3*3;r.beginPath(),r.arc(512,512,y,0,Math.PI*2),r.strokeStyle=`rgba(${g+6}, ${g+5}, ${g+22}, 0.55)`,r.lineWidth=1.5,r.stroke();const w=120+m%2*14;c.beginPath(),c.arc(512,512,y,0,Math.PI*2),c.strokeStyle=`rgb(${w},${w},${w})`,c.lineWidth=1.2,c.stroke()}const d=[{frac:.94,lw:2.2,aColor:"#6D688B",bColor:"#282828"},{frac:.89,lw:1,aColor:"#3E3A5A",bColor:"#484848"},{frac:.08,lw:1.6,aColor:"#5B5679",bColor:"#343434"},{frac:.03,lw:2,aColor:"#2E2B46",bColor:"#222222"}];for(const m of d){const f=n+m.frac*a;r.beginPath(),r.arc(512,512,f,0,Math.PI*2),r.strokeStyle=m.aColor,r.lineWidth=m.lw,r.stroke(),c.beginPath(),c.arc(512,512,f,0,Math.PI*2),c.strokeStyle=m.bColor,c.lineWidth=m.lw+.8,c.stroke()}for(let m=0;m<120;m++){const f=m/120*Math.PI*2-Math.PI*.5,y=m%10===0,g=m%2===0,w=n+a*(y?.24:g?.42:.62),M=n+a*.92,v=Math.cos(f),b=Math.sin(f);r.beginPath(),r.moveTo(512+v*w,512+b*w),r.lineTo(512+v*M,512+b*M),r.strokeStyle=y?"#C4BFE0":g?"#7D789C":"#413D5B",r.lineWidth=y?2.6:g?1.5:1,r.stroke(),c.beginPath(),c.moveTo(512+v*w,512+b*w),c.lineTo(512+v*M,512+b*M),c.strokeStyle=y?"#181818":g?"#383838":"#565656",c.lineWidth=y?3.2:g?1.9:1.2,c.stroke()}const u=n+a*.165;r.font="600 13px ui-monospace, SFMono-Regular, Menlo, monospace",r.textAlign="center",r.textBaseline="middle",c.font="600 13px ui-monospace, SFMono-Regular, Menlo, monospace",c.textAlign="center",c.textBaseline="middle";for(let m=30;m<360;m+=30){if(m%90===0)continue;const f=m*Math.PI/180-Math.PI*.5,y=512+Math.cos(f)*u,g=512+Math.sin(f)*u,w=m.toString().padStart(3,"0");r.save(),r.translate(y,g),r.rotate(f+Math.PI*.5),r.fillStyle="#9D9AB5",r.fillText(w,0,0),r.restore(),c.save(),c.translate(y,g),c.rotate(f+Math.PI*.5),c.fillStyle="#2B2B2B",c.fillText(w,0,0),c.restore()}const l=new qo(i);l.colorSpace=hs,l.anisotropy=4,l.needsUpdate=!0;const h=new qo(p);return h.colorSpace=us,h.anisotropy=4,h.needsUpdate=!0,{albedo:l,bump:h}}function el(){const t=document.createElement("canvas");t.width=128,t.height=128;const s=t.getContext("2d"),o=128*.5,n=s.createRadialGradient(o,o,0,o,o,o);n.addColorStop(0,"rgba(236, 234, 244, 0.95)"),n.addColorStop(.18,"rgba(196, 181, 253, 0.72)"),n.addColorStop(.42,"rgba(155, 135, 245, 0.28)"),n.addColorStop(.75,"rgba(110, 86, 207, 0.06)"),n.addColorStop(1,"rgba(110, 86, 207, 0.0)"),s.fillStyle=n,s.fillRect(0,0,128,128),s.save(),s.translate(o,o),s.globalCompositeOperation="lighter";const a=s.createLinearGradient(-o,0,o,0);a.addColorStop(0,"rgba(196,181,253,0)"),a.addColorStop(.42,"rgba(196,181,253,0.18)"),a.addColorStop(.5,"rgba(236,234,244,0.65)"),a.addColorStop(.58,"rgba(196,181,253,0.18)"),a.addColorStop(1,"rgba(196,181,253,0)"),s.fillStyle=a,s.fillRect(-o,-1.5,128,3),s.rotate(Math.PI*.5),s.fillRect(-o,-1.5,128,3),s.restore();const i=new qo(t);return i.colorSpace=hs,i.needsUpdate=!0,i}function tl(e,t){e.computeVertexNormals();const s=e.getAttribute("position"),o=e.getAttribute("normal"),n=Math.floor(s.count/(t+1));if(!(n<=0)){for(let a=0;a<n;a++){const i=a,r=t*n+a;if(r>=s.count)continue;const p=o.getX(i)+o.getX(r),c=o.getY(i)+o.getY(r),d=o.getZ(i)+o.getZ(r),u=Math.hypot(p,c,d);if(u>1e-6){const l=1/u;o.setXYZ(i,p*l,c*l,d*l),o.setXYZ(r,p*l,c*l,d*l)}}o.needsUpdate=!0}}function Sa(e,t,s,o,n){const a=[],i=new Pt;i.absarc(0,0,e,0,Math.PI*2,!1);const r=new en;r.absarc(0,0,e-.088,0,Math.PI*2,!0),i.holes.push(r);const p=new qe(i,{depth:s,bevelEnabled:!0,bevelThickness:o,bevelSize:o,bevelSegments:2,curveSegments:32});p.translate(0,0,-s*.5),a.push(p);const c=new Pt,d=e-.035,u=t;c.moveTo(-.072,d),c.bezierCurveTo(-.088,d+.16,-.076,u-.18,-.048,u-.06),c.lineTo(-.072,u-.015),c.quadraticCurveTo(0,u+.048,.072,u-.015),c.lineTo(.048,u-.06),c.bezierCurveTo(.076,u-.18,.088,d+.16,.072,d),c.closePath();const l=d+.11,h=u-.135,m=new en;m.moveTo(-.036,l),m.quadraticCurveTo(0,l-.04,.036,l),m.lineTo(.022,h),m.quadraticCurveTo(0,h+.032,-.022,h),m.closePath(),c.holes.push(m);const f=new qe(c,{depth:s,bevelEnabled:!0,bevelThickness:o,bevelSize:o*.85,bevelSegments:2,curveSegments:16});f.translate(0,0,-s*.5);for(let y=0;y<3;y++){const g=y/3*Math.PI*2,w=f.clone();w.rotateZ(g),a.push(w);{const M=new Pt;M.moveTo(-.034,u-.02),M.lineTo(-.026,1.195),M.lineTo(.026,1.195),M.lineTo(.034,u-.02),M.closePath();const v=new qe(M,{depth:s*.88,bevelEnabled:!0,bevelThickness:o*.7,bevelSize:o*.6,bevelSegments:1});v.translate(0,0,-s*.44-.008),v.rotateZ(g),a.push(v)}}return f.dispose(),_r(a)}function ol(){const o=Math.PI*2/15,n=new Pt;for(let u=0;u<15;u++){const l=u*o,h=l,m=l+o*.34,f=l+o*.48,y=l+o*.6,g=l+o*.82,w=Math.cos(h)*.43,M=Math.sin(h)*.43;u===0?n.moveTo(w,M):n.lineTo(w,M),n.lineTo(Math.cos(m)*.56,Math.sin(m)*.56),n.lineTo(Math.cos(f)*(.56-.012),Math.sin(f)*(.56-.012)),n.lineTo(Math.cos(y)*(.43+.018),Math.sin(y)*(.43+.018)),n.lineTo(Math.cos(g)*.43,Math.sin(g)*.43)}n.closePath();const a=new en;a.absarc(0,0,.075,0,Math.PI*2,!0),n.holes.push(a);const i=5,r=Math.PI*2/i,p=.145,c=.365;for(let u=0;u<i;u++){const l=u*r,h=.36,m=.48,f=new en;f.absarc(0,0,p,l-h,l+h,!1),f.absarc(0,0,c,l+m,l-m,!0),f.closePath(),n.holes.push(f)}const d=new qe(n,{depth:.02,bevelEnabled:!0,bevelThickness:.004,bevelSize:.003,bevelSegments:1,curveSegments:12});return d.translate(0,0,-.01),d}function sl(){const e=[],t=[new x(.748,-.013),new x(.792,-.013),new x(.798,-.006),new x(.798,.006),new x(.792,.013),new x(.748,.013),new x(.742,.006),new x(.742,-.006),new x(.748,-.013)],s=new no(t,72);s.rotateX(Math.PI*.5),e.push(s);const o=new Ho(.118,.014,8,28);e.push(o);const n=new Tt(.018,.64,.012);for(let r=0;r<3;r++){const p=r/3*Math.PI*2+Math.PI/6,c=n.clone();c.translate(0,.435,0),c.rotateZ(p),e.push(c)}n.dispose();const a=new Ut(.011,.011,.022,8),i=new Ut(.021,.018,.014,8);for(let r=0;r<8;r++){const p=r/8*Math.PI*2,c=Math.sin(p),d=Math.cos(p),u=a.clone();u.rotateZ(-p),u.translate(c*.805,d*.805,0),e.push(u);const l=i.clone();l.rotateZ(-p),l.translate(c*.819,d*.819,0),e.push(l)}return a.dispose(),i.dispose(),_r(e)}function nl(){const e=[];for(let i=0;i<=140;i++){const r=i/140,p=r*3.5*Math.PI*2,c=$t(.145,.365,r);e.push(new G(Math.cos(p)*c,Math.sin(p)*c,0))}const a=new ls(e);return new $o(a,128,.0042,6,!1)}function Ta(e,t,s,o){const n=[new x(.001,-o),new x(e*.58,-o*.52),new x(e,-.004),new x(e,.005),new x(e*.84,s*.56),new x(t,s),new x(.001,s)],a=new no(n,8),i=a.toNonIndexed();return a.dispose(),i.computeVertexNormals(),i}function al(){const e=new Pt;e.moveTo(-.32,-.5),e.lineTo(.32,-.5),e.lineTo(.5,.5),e.lineTo(-.5,.5),e.closePath();const t=new qe(e,{depth:.72,bevelEnabled:!0,bevelThickness:.14,bevelSize:.08,bevelSegments:2});return t.translate(0,0,-.36),t}function rl(){const e=new Pt;e.moveTo(-.392,-.125),e.lineTo(-.392,.036),e.lineTo(-.332,.102),e.lineTo(.068,.106),e.lineTo(.128,.064),e.lineTo(.128,-.058),e.lineTo(.068,-.058),e.lineTo(.052,-.016),e.lineTo(.02,.016),e.lineTo(-.335,.016),e.lineTo(-.355,-.125),e.closePath();const t=new qe(e,{depth:.18,bevelEnabled:!0,bevelThickness:.012,bevelSize:.008,bevelSegments:2});return t.translate(0,0,-.09),t.rotateY(-Math.PI*.5),t}function il(e){const t=[],s=[],o=[],n=[],a=q=>(t.push(q),q),i=q=>(s.push(q),q),r=q=>(s.push(q),o.push(q),q),p=q=>(n.push(q),q),c=Ji();p(c.albedo),p(c.bump);const d=p(el()),u=new Ne;u.name="ChronometerRingAssembly",u.visible=!0;const l=new Ne;u.add(l);const h=new Ne;l.add(h);const m=new Ne;l.add(m);const f=new Ne;l.add(f);const y=new Ne;f.add(y);const g=new Ne;g.position.z=-.028,y.add(g);const w=new Ne;w.position.z=.012,y.add(w);const M=new Ne;f.add(M);const v=[new x(1.66,-.145),new x(1.74,-.145),new x(1.78,-.1),new x(1.98,-.1),new x(2.02,-.182),new x(2.11,-.182),new x(2.15,-.132),new x(2.15,-.04),new x(2.126,-.016),new x(2.126,.016),new x(2.15,.04),new x(2.15,.132),new x(2.11,.182),new x(2.02,.182),new x(1.98,.088),new x(1.78,.088),new x(1.74,.15),new x(1.66,.15),new x(1.66,-.145)],b=96,S=a(new no(v,b)),T=S.getAttribute("position");for(let q=0;q<T.count;q++){const Re=T.getX(q),ot=T.getY(q),Xt=T.getZ(q),It=Math.hypot(Re,Xt);if(It>=2.115&&Math.abs(ot)<=.142){const So=Math.atan2(Xt,Re),Ro=Ao(.42,.99,Math.cos(12*So));if(Ro>0){const bt=1-Ao(.085,.142,Math.abs(ot)),po=.036*Ro*bt,Gt=(It-po)/It;T.setX(q,Re*Gt),T.setZ(q,Xt*Gt)}}}T.needsUpdate=!0,tl(S,b);const P=r(new te({color:4671343,metalness:.93,roughness:.28,normalMap:e.brushedNormal,normalScale:new x(.14,.14),roughnessMap:e.brushedRoughness,envMapIntensity:1.25,transparent:!1,depthWrite:!0,opacity:1})),A=r(new te({color:13683940,metalness:.96,roughness:.17,normalMap:e.brushedNormal,normalScale:new x(.07,.07),envMapIntensity:1.4,transparent:!1,depthWrite:!0,opacity:1})),E=new F(S,P);E.rotation.x=Math.PI*.5,m.add(E);const k=a(new Ut(.022,.022,.095,6)),_=new lt(k,A,12),R=new Vo;for(let q=0;q<12;q++){const Re=q/12*Math.PI*2;R.position.set(Math.sin(Re)*2.118,Math.cos(Re)*2.118,0),R.rotation.set(Math.PI*.5,0,-Re),R.scale.set(.65,1,1.15),R.updateMatrix(),_.setMatrixAt(q,R.matrix)}_.instanceMatrix.needsUpdate=!0,_.matrixAutoUpdate=!1,_.updateMatrix(),m.add(_);const Z=a(new Ho(1.715,.011,12,b)),z=r(new te({color:7231183,emissive:new I("#6E56CF"),emissiveIntensity:.48,metalness:.85,roughness:.2,envMapIntensity:1.2,transparent:!1,depthWrite:!0,opacity:1})),oe=new F(Z,z);oe.position.z=.156,m.add(oe);const Y=a(new Tr(1.78,1.98,b,1)),pe=r(new te({color:16777215,map:c.albedo,bumpMap:c.bump,bumpScale:.012,metalness:.68,roughness:.36,envMapIntensity:1.1,transparent:!1,depthWrite:!0,opacity:1})),W=new F(Y,pe);W.position.z=.095,m.add(W);const be=[new x(1.355,-.075),new x(1.645,-.075),new x(1.67,-.045),new x(1.67,.045),new x(1.64,.088),new x(1.395,.088),new x(1.35,.052),new x(1.35,-.052),new x(1.355,-.075)],j=a(new no(be,b)),he=r(new Io({color:2497614,emissive:new I("#6E56CF"),emissiveIntensity:.14,roughness:.1,metalness:.08,clearcoat:1,clearcoatRoughness:.06,ior:1.52,reflectivity:.92,envMapIntensity:1.55,transparent:!0,depthWrite:!1,opacity:.52})),U=new F(j,he);U.rotation.x=Math.PI*.5,m.add(U);const N=60,Q=N-4,J=a(al()),V=i(new te({color:16777215,metalness:.9,roughness:.2,envMapIntensity:1.35,transparent:!1,depthWrite:!0,opacity:1})),D=new lt(J,V,Q),me=new I("#ECEAF4"),se=new I("#4A4668"),de=1.88;let K=0;for(let q=0;q<N;q++){if(q%15===0)continue;const Re=q/N*Math.PI*2,ot=q%5===0,Xt=ot?.142:.078,It=ot?.028:.015,So=ot?.036:.022;R.position.set(Math.sin(Re)*de,Math.cos(Re)*de,.114),R.rotation.set(0,0,-Re),R.scale.set(It,Xt,So),R.updateMatrix(),D.setMatrixAt(K,R.matrix),D.setColorAt(K,ot?me:se),K++}D.instanceMatrix.needsUpdate=!0,D.instanceColor&&(D.instanceColor.needsUpdate=!0),D.matrixAutoUpdate=!1,D.updateMatrix(),m.add(D);const $=a(Ta(.068,.041,.03,.036)),ne=[new x(.048,-.022),new x(.106,-.022),new x(.098,.012),new x(.084,.024),new x(.068,.024),new x(.062,-.008),new x(.048,-.022)],ee=a(new no(ne,16)),Ee=a(new Tt(.014,.028,.016)),ye=a(new ao(.38,.38)),Ce=[],Ke=[],nt=[],Me=[],ae=2.055,xe=new I("#6334A8"),_e=new I("#C4B5FD"),Ze=new I;for(let q=0;q<4;q++){const Re=q*Math.PI*.5,ot=Math.sin(Re)*ae,Xt=Math.cos(Re)*ae,It=new Ne;It.position.set(ot,Xt,.194),It.rotation.z=-Re,m.add(It);const So=new F(ee,P);So.rotation.x=Math.PI*.5,It.add(So);for(let jo=0;jo<4;jo++){const mo=jo*Math.PI/2+Math.PI/4,To=new F(Ee,A);To.position.set(Math.cos(mo)*.066,Math.sin(mo)*.066,.024),To.rotation.z=mo-Math.PI*.5,To.rotation.x=-.32,It.add(To)}const Ro=r(new Io({color:xe.clone(),emissive:xe.clone(),emissiveIntensity:.3,metalness:.12,roughness:.08,clearcoat:1,clearcoatRoughness:.04,ior:1.77,reflectivity:1,envMapIntensity:1.7,flatShading:!0,transparent:!1,depthWrite:!0,opacity:1}));Ce.push(Ro);const bt=new F($,Ro);bt.position.set(0,0,.02),bt.rotation.x=Math.PI*.5,bt.rotation.y=Math.PI/8,bt.scale.set(.95,1,1.24),It.add(bt),Ke.push(bt);const po=i(new Uo({map:d,color:new I("#C4B5FD"),transparent:!0,opacity:0,blending:Qt,depthWrite:!1}));nt.push(po);const Gt=new F(ye,po);Gt.position.set(0,0,.056),Gt.userData.skipMorphSample=!0,Gt.userData.skipSurfaceSample=!0,It.add(Gt),Me.push(Gt)}const fe=new Ne;fe.position.set(0,2.22,.16),h.add(fe);const Ie=a(rl()),je=r(new te({color:1447462,metalness:.92,roughness:.24,normalMap:e.brushedNormal,normalScale:new x(.1,.1),envMapIntensity:1.35,transparent:!1,depthWrite:!0,opacity:1})),Oe=new F(Ie,je);fe.add(Oe);const at=a(new Ut(.022,.022,.228,6)),re=new F(at,A);re.rotation.z=Math.PI*.5,re.position.set(0,.048,-.085),fe.add(re);const Mt=a(new Mi(.024,.125,4)),ue=new F(Mt,A);ue.position.set(0,-.078,.098),ue.rotation.set(0,Math.PI*.25,Math.PI),fe.add(ue);const Ue=a(new Tt(.016,.096,.014)),H=r(new te({color:10192885,emissive:new I("#9B87F5"),emissiveIntensity:.95,metalness:.35,roughness:.16,transparent:!1,depthWrite:!0,opacity:1})),Ae=new F(Ue,H);Ae.position.set(0,.012,.132),fe.add(Ae);const Je=a(new ao(.11,.22)),Ve=i(new Uo({map:d,color:new I("#C4B5FD"),transparent:!0,opacity:.22,blending:Qt,depthWrite:!1})),He=new F(Je,Ve);He.position.set(0,.01,.144),He.userData.skipMorphSample=!0,He.userData.skipSurfaceSample=!0,fe.add(He);const xt=[new x(1.18,-.068),new x(1.262,-.068),new x(1.282,-.044),new x(1.282,.044),new x(1.26,.072),new x(1.21,.072),new x(1.196,.046),new x(1.18,.038),new x(1.18,-.068)],De=a(new no(xt,72)),O=r(new te({color:2499646,metalness:.92,roughness:.24,normalMap:e.brushedNormal,normalScale:new x(.12,.12),envMapIntensity:1.3,transparent:!1,depthWrite:!0,opacity:1})),ve=new F(De,O);ve.rotation.x=Math.PI*.5,f.add(ve);const we=[new x(.86,-.014),new x(.94,-.014),new x(.94,.014),new x(.86,.014),new x(.86,-.014)],Fe=a(new no(we,60)),ie=r(new te({color:1578539,metalness:.9,roughness:.3,normalMap:e.brushedNormal,normalScale:new x(.09,.09),envMapIntensity:1.15,transparent:!1,depthWrite:!0,opacity:1})),tt=new F(Fe,ie);tt.rotation.x=Math.PI*.5,tt.position.z=-.092,y.add(tt);const pt=a(Sa(.21,.92,.018,.004)),st=new F(pt,ie);st.position.z=-.092,st.rotation.z=Math.PI/3,y.add(st);const Nt=a(ol()),Le=r(new te({color:9271519,emissive:new I("#5A43B5"),emissiveIntensity:.22,metalness:.92,roughness:.2,envMapIntensity:1.45,transparent:!1,depthWrite:!0,opacity:1})),Pe=new F(Nt,Le);g.add(Pe);const Ge=a(sl()),Lt=new F(Ge,A);w.add(Lt);const dt=a(nl()),At=r(new te({color:10920396,emissive:new I("#6E56CF"),emissiveIntensity:.16,metalness:.94,roughness:.22,envMapIntensity:1.35,transparent:!1,depthWrite:!0,opacity:1})),rt=new F(dt,At);rt.position.z=.016,w.add(rt);const yt=a(Sa(.22,.94,.02,.005)),Vt=new F(yt,A);Vt.position.z=.048,y.add(Vt);const eo=a(new Ut(.022,.022,.016,10));for(let q=0;q<3;q++){const Re=q/3*Math.PI*2,ot=new F(eo,z);ot.rotation.x=Math.PI*.5,ot.position.set(-Math.sin(Re)*.895,Math.cos(Re)*.895,.062),y.add(ot)}const wt=a(new Ho(.132,.017,12,36)),Bt=new F(wt,A);Bt.position.z=.06,y.add(Bt);const ge=a(new Tt(.02,.046,.028));for(let q=0;q<4;q++){const Re=q*Math.PI/2+Math.PI/4,ot=new F(ge,A);ot.position.set(Math.cos(Re)*.122,Math.sin(Re)*.122,.072),ot.rotation.z=Re-Math.PI*.5,ot.rotation.x=-.34,y.add(ot)}const mt=a(Ta(.118,.064,.048,.056)),B=r(new Io({color:new I("#5B2E91"),emissive:new I("#9B87F5"),emissiveIntensity:.44,metalness:.12,roughness:.08,clearcoat:1,clearcoatRoughness:.04,ior:1.77,reflectivity:1,envMapIntensity:1.75,flatShading:!0,transparent:!1,depthWrite:!0,opacity:1})),le=new F(mt,B);le.position.z=.058,le.rotation.x=Math.PI*.5,le.rotation.y=Math.PI/8,y.add(le);const Be=a(new ao(.46,.46)),We=i(new Uo({map:d,color:new I("#9B87F5"),transparent:!0,opacity:.24,blending:Qt,depthWrite:!1})),ce=new F(Be,We);ce.position.z=.018,ce.userData.skipMorphSample=!0,ce.userData.skipSurfaceSample=!0,y.add(ce);const Xe=a(new Ho(1.045,.014,10,64,Math.PI*1.35)),ft=r(new te({color:10192885,emissive:new I("#6E56CF"),emissiveIntensity:.52,metalness:.78,roughness:.2,envMapIntensity:1.25,transparent:!1,depthWrite:!0,opacity:1})),Ht=new F(Xe,ft);M.add(Ht);const ct=a(new Ut(.008,.02,.16,6)),Ct=new F(ct,O);Ct.rotation.z=Math.PI*.5,Ct.position.set(-1.312,0,0),f.add(Ct);const et=new F(ct,O);et.rotation.z=-Math.PI*.5,et.position.set(1.312,0,0),f.add(et);const lo=a(new Ut(.004,.015,.22,4)),co=new F(lo,ft);co.position.set(0,1.115,0),co.rotation.set(0,Math.PI*.25,Math.PI),f.add(co);const ho=new F(lo,ft);ho.position.set(0,-1.115,0),ho.rotation.set(0,Math.PI*.25,0),f.add(ho);const uo=Do({mode:ht[0].modeB,span:2.6,noiseScale:.95,edgeWidth:.04,peelAmp:.11,swirlAmp:.07,peelBand:.18,direction:-1}),Ot=Do({mode:ht[0].modeB,span:2.6,noiseScale:.95,edgeWidth:.04,peelAmp:.06,swirlAmp:.035,peelBand:.16,direction:-1});for(const q of o)Se(q,uo,"chronometer-v2");Se(V,Ot,"chronometer-ticks-v2");const sn=[-1,-1,-1,-1],bo=ht[0],Eo=ht[1],Fn=Math.max(bo.pEnd-bo.pStart,1e-6),Dn=Math.max(Eo.pEnd-Eo.pStart,1e-6);function Ln(q,Re,ot,Xt){const It=q>=.2&&q<=.405;if(u.visible=It,!It)return;const So=Ss((q-bo.pStart)/Fn),Ro=Ss((q-Eo.pStart)/Dn);let bt=0,po=bo.modeB,Gt=-1;q<=bo.pEnd?(bt=1-io(So).assembleB,po=bo.modeB,Gt=-1):q>=Eo.pStart&&(bt=io(Ro).dissolveA,po=Eo.modeA,Gt=1);const jo=Qi(q),mo=jo*Math.PI*.5,To=Ao(bo.pStart,bo.pEnd,q),ze=Ao(Eo.pStart,Eo.pEnd,q),Et=(1-To)*-.72,No=ze*.62;m.rotation.z=mo+Et+No;const Po=Ss((q-.244)/(.354-.244));f.rotation.z=-mo*.4-Et*.45,f.rotation.x=Math.sin(Po*Math.PI*2+Re*.34)*.14*(1-ze*.68),f.rotation.y=Math.cos(Po*Math.PI*2+Re*.26)*.17*(1-ze*.68),y.rotation.z=-mo*.16-Re*.08;const fo=Re*4,Qo=fo-Math.floor(fo),qr=Math.floor(fo)+Ao(0,.35,Qo);g.rotation.z=-qr*(Math.PI*2/15)*.5,w.rotation.z=.28*Math.sin(Re*2.4),M.rotation.z=mo*.28+Re*.12;const zn=ps(q),$r=$t(-.08,-Math.PI*.36,ze);l.rotation.x=$r+ot.smoothY*.14*zn,l.rotation.y=ot.smoothX*.2*zn,l.rotation.z=-ot.smoothX*.05*zn;const Zr=Xt?.56:.8,jr=$t(.84,1,To),Qr=$t(1,1.16,ze);u.scale.setScalar(Zr*jr*Qr);const Kr=Xt?0:$t(0,.32,ze),Jr=Xt?$t(.68,.62,ze):$t(.06,.14,ze),ei=$t(-.28,0,To)+$t(0,-.18,ze);u.position.set(Kr,Jr,ei);const da=2.6;uo.uMorphAmount.value=bt,uo.uMorphMode.value=po,uo.uMorphDirection.value=Gt,uo.uMorphSpan.value=da,uo.uMorphCenter.value.copy(u.position),Ot.uMorphAmount.value=bt,Ot.uMorphMode.value=po,Ot.uMorphDirection.value=Gt,Ot.uMorphSpan.value=da,Ot.uMorphCenter.value.copy(u.position);const Wn=Ss(1-bt*1.25),ti=.12+.035*Math.sin(Re*2.8);let _s=0;for(let ko=0;ko<4;ko++){const si=Math.abs(jo-ko),Bo=Ss(1-si*1.55);if(Bo>_s&&(_s=Bo),Math.abs(Bo-sn[ko])>1e-4){Ze.copy(xe).lerp(_e,Bo);const Un=Ce[ko];Un.color.copy(Ze),Un.emissive.copy(Ze),Un.emissiveIntensity=$t(.3,1.18,Bo),sn[ko]=Bo}const On=1+Bo*ti;Ke[ko].scale.set(.95*On,1*On,1.24*On);const ni=nt[ko];ni.opacity=Bo*.68*Wn;const ai=$t(.75,1.22+.08*Math.sin(Re*3.2),Bo);Me[ko].scale.setScalar(ai)}Ze.copy(xe).lerp(_e,_s),H.color.copy(Ze),H.emissive.copy(Ze),H.emissiveIntensity=$t(.55,1.45,_s),Ve.opacity=$t(.14,.56,_s)*Wn;const oi=.2+.08*(1-Ao(0,.45,Qo));We.opacity=oi*Wn,B.emissiveIntensity=.4+.14*(1-Ao(0,.45,Qo))}function Gn(){for(const q of t)q.dispose();for(const q of s)q.dispose();for(const q of n)q.dispose()}return{group:u,update:Ln,dispose:Gn}}const rn=["oct-3d-drusen","energy-management-system","icu-los-predictor","ride-sharing-app","fpga-mmx-embedded","tropical-grandprix"],ss=ht[4],Ts=ht[5],ll=ss.pStart-.005,cl=Ts.pEnd+.005,hl=ss.pStart,ul=.775,Pa=.765,xa=.81,pl=.765,dl=.79,ml=.875,fl=.895,vl=1.65,Yt=2.45,_o=1.18,xo=1.82,Aa=.58,gl=.78,Ml=.18,Ca=.24,yl=.95,wl=.32,bl=.35,Sl=.32,Ia=1.15,Vn=.26,Ea=.24,Ra=.2,Na=.5,Tl=new I("#9B87F5"),Pl=new I("#C4B5FD");function Xo(e){return e<0?0:e>1?1:e}function zt(e,t,s){return e+(t-e)*s}function xs(e,t,s){const o=Xo((s-e)/Math.max(t-e,1e-6));return o*o*(3-2*o)}function xl(e,t,s){const o=Xo((s-e)/Math.max(t-e,1e-6));return o*o*o*(o*(o*6-15)+10)}function Is(e,t){const s=e.attributes.position;for(let o=0;o<s.count;o++){const n=s.getX(o),a=s.getY(o),i=s.getZ(o),r=n/t,p=t+i;s.setXYZ(o,p*Math.sin(r),a,p*Math.cos(r)-t)}s.needsUpdate=!0,e.computeVertexNormals(),e.computeBoundingBox(),e.computeBoundingSphere()}function ln(e,t,s,o,n,a,i){const r=new Tt(e,t,s,14,2,2),p=r.attributes.position,c=t*.5,d=s*.5;for(let u=0;u<p.count;u++){let l=p.getY(u);const h=p.getZ(u);Math.abs(h)>d*.85&&Math.abs(l)>c*.85&&(l-=Math.sign(l)*o),p.setY(u,l+n),p.setZ(u,h+a)}return p.needsUpdate=!0,Is(r,i),r}function cn(e,t,s,o,n,a,i){const r=new Tt(e,t,s,2,1,2),p=r.attributes.position,c=e*.5,d=s*.5;for(let u=0;u<p.count;u++){let l=p.getX(u);const h=p.getZ(u);Math.abs(h)>d*.85&&Math.abs(l)>c*.85&&(l-=Math.sign(l)*o),p.setX(u,l+n),p.setZ(u,h+a)}return p.needsUpdate=!0,Is(r,i),r}function ka(e,t,s){const o=new Pt,n=.14,a=.018;o.moveTo(-n,-a),o.lineTo(n,-a),o.lineTo(n*.82,a),o.lineTo(-n*.82,a),o.closePath();const i=new qe(o,{depth:.048,bevelEnabled:!0,bevelThickness:.006,bevelSize:.006,bevelSegments:2,curveSegments:2});return i.translate(0,e,t-.024),Is(i,s),i}function Al(){const t=new Ut(.72,.75,2.04,120,24,!0),s=t.attributes.position;for(let o=0;o<s.count;o++){const n=s.getX(o),a=s.getY(o),i=s.getZ(o),r=Math.hypot(n,i);if(r<.001)continue;const p=Math.atan2(i,n),c=Xo((a+2.04*.5)/2.04),d=xs(0,.085,c)*(1-xs(.915,1,c)),u=.018*Math.sin(c*Math.PI),l=Math.abs(Math.sin(p*12)),h=.056*Math.pow(Math.max(l,1e-6),.85)*d,f=(r+u-h)/r;s.setX(o,n*f),s.setZ(o,i*f)}return s.needsUpdate=!0,t.computeVertexNormals(),t}function Ba(e){if(e){const r=[[0,0],[1.3,0],[1.34,.018],[1.34,.052],[1.29,.066],[1.24,.066],[1.24,.133],[1.18,.147],[1.08,.147],[1.08,.217],[1,.2345],[.92,.2345],[.92,.294],[.86,.3115],[0,.3115]].map(([c,d])=>new x(c,1.4865-d)).reverse(),p=new no(r,48);return p.computeVertexNormals(),p}const s=[[0,0],[1.38,0],[1.38,.075],[1.32,.095],[1.24,.095],[1.24,.19],[1.18,.21],[1.08,.21],[1.08,.31],[1,.335],[.92,.335],[.92,.42],[.86,.445],[0,.445]].map(([n,a])=>new x(n,-1.62+a)),o=new no(s,48);return o.computeVertexNormals(),o}function Cl(){const e=(n,a)=>{const i=new Ho(n,.018,12,96);i.rotateX(Math.PI*.5);const r=i.attributes.position,p=new Float32Array(r.count*3),c=new I;for(let d=0;d<r.count;d++){const u=Math.hypot(r.getX(d),r.getZ(d)),l=r.getY(d),h=Xo((u-(n-.018))/.036),m=1-Xo(Math.abs(l)/.018),f=Xo(h*.55+m*.45);c.copy(Tl).lerp(Pl,f),p[d*3]=c.r,p[d*3+1]=c.g,p[d*3+2]=c.b}return i.setAttribute("color",new Qe(p,3)),i.translate(0,a,0),i},t=e(.785,1.06),s=e(.805,-1.06),o=so([t,s],!1);return t.dispose(),s.dispose(),o.computeBoundingBox(),o.computeBoundingSphere(),o}function Il(e){const t=new Ne;t.name="gallery-column-assembly",t.visible=!0;const s=[],o=[],n=ue=>(s.push(ue),ue),a=ue=>(o.push(ue),ue),i=Do({mode:ss.modeB,span:2.65,noiseScale:.95,edgeWidth:.04,direction:-1}),r=new Ne;r.name="gallery-column-core",t.add(r);const p=a(Se(new te({color:1381414,metalness:.82,roughness:.25,normalMap:e.brushedNormal,normalScale:new x(.42,.42),roughnessMap:e.brushedRoughness,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),c=a(Se(new te({color:7038863,emissive:3683930,emissiveIntensity:Vn,metalness:.82,roughness:.24,normalMap:e.brushedNormal,normalScale:new x(.3,.3),envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),d=a(Se(new te({color:7038863,emissive:3683930,emissiveIntensity:Vn,metalness:.82,roughness:.24,normalMap:e.brushedNormal,normalScale:new x(.3,.3),envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),u=a(Se(new te({color:11973329,emissive:5196659,emissiveIntensity:Ea,metalness:.88,roughness:.18,normalMap:e.brushedNormal,normalScale:new x(.22,.22),envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),l=a(Se(new te({color:16777215,vertexColors:!0,emissive:10192885,emissiveIntensity:Ia,metalness:.08,roughness:.22,envMapIntensity:.9,transparent:!1,opacity:1,depthWrite:!0}),i)),h=a(Se(new te({color:1578028,emissive:7231183,emissiveIntensity:Ra,roughness:.09,metalness:.18,envMapIntensity:1.35,transparent:!0,opacity:.36,depthWrite:!1}),i)),m=a(Se(new te({color:10192885,emissive:7231183,emissiveIntensity:Na,roughness:.2,metalness:.1,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),f=Al(),y=Ba(!1),g=Ba(!0),w=n(so([f,y,g],!1));f.dispose(),y.dispose(),g.dispose(),w.computeBoundingBox(),w.computeBoundingSphere();const M=new F(w,p);M.name="column-fluted-obsidian",r.add(M);const v=n(Cl()),b=new F(v,l);b.name="column-lighting-coves",r.add(b);const S=new Ho(1.242,.013,8,48);S.rotateX(Math.PI*.5);const T=new Ho(.925,.012,8,48);T.rotateX(Math.PI*.5);const P=[S.clone().translate(0,-1.43,0),T.clone().translate(0,-1.2,0),T.clone().translate(0,1.192,0),S.clone().translate(0,1.353,0)];S.dispose(),T.dispose();const A=n(so(P,!1));for(const ue of P)ue.dispose();A.computeBoundingBox(),A.computeBoundingSphere();const E=new F(A,d);E.name="column-trim-rings",r.add(E);const k=n(new Ho(1.322,.0085,8,48));k.rotateX(Math.PI*.5),k.translate(0,1.477,0),k.computeBoundingBox(),k.computeBoundingSphere();const _=new F(k,u);_.name="column-top-chamfer-ring",r.add(_);const R=n(new Ut(.84,.86,2.38,48,1,!0)),Z=new F(R,h);Z.name="column-smoked-glass-core",r.add(Z);const z=n(new Ut(.18,.18,2.48,24,1)),oe=new F(z,m);oe.name="column-amethyst-light-rod",r.add(oe);const Y=new Ne;Y.name="gallery-panels-group",t.add(Y);const pe=n(new ao(_o,xo,14,1));pe.translate(0,0,.008),Is(pe,Yt);const W=n(new Tt(_o+.04,xo+.04,.036,14,1,1));W.translate(0,0,-.015),Is(W,Yt);const be=ln(_o+.088,.038,.064,.008,xo*.5+.019,-.01,Yt),j=ln(_o+.088,.038,.064,.008,-.929,-.01,Yt),he=cn(.038,xo,.064,.008,-.615,-.01,Yt),U=cn(.038,xo,.064,.008,_o*.5+.025,-.01,Yt),N=n(so([be,j,he,U],!1));be.dispose(),j.dispose(),he.dispose(),U.dispose(),N.computeBoundingBox(),N.computeBoundingSphere();const Q=ln(_o+.022,.012,.024,.004,xo*.5+.004,.008,Yt),J=ln(_o+.022,.012,.024,.004,-.914,.008,Yt),V=cn(.012,xo-.004,.024,.004,-.595,.008,Yt),D=cn(.012,xo-.004,.024,.004,_o*.5+.005,.008,Yt),me=n(so([Q,J,V,D],!1));Q.dispose(),J.dispose(),V.dispose(),D.dispose(),me.computeBoundingBox(),me.computeBoundingSphere();const se=ka(xo*.5+.034,-.014,Yt),de=ka(-.9440000000000001,-.014,Yt),K=n(so([se,de],!1));se.dispose(),de.dispose(),K.computeBoundingBox(),K.computeBoundingSphere();const $=new Tt(_o-.06,.008,.012,14,1,1);$.translate(0,0,.014),Is($,Yt);const ne=xo*.5-.002,ee=$.clone().translate(0,ne,0),Ee=$.clone().translate(0,-ne,0);$.dispose();const ye=n(so([ee,Ee],!1));ee.dispose(),Ee.dispose(),ye.computeBoundingBox(),ye.computeBoundingSphere();const Ce=a(Se(new te({color:921375,emissive:1578028,emissiveIntensity:.24,roughness:.12,metalness:.2,envMapIntensity:1.3,transparent:!1,opacity:1,depthWrite:!0}),i)),Ke=a(Se(new te({color:2499899,metalness:.88,roughness:.28,normalMap:e.brushedNormal,normalScale:new x(.35,.35),roughnessMap:e.brushedRoughness,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),nt=a(Se(new te({color:12104916,metalness:.92,roughness:.18,normalMap:e.brushedNormal,normalScale:new x(.24,.24),roughnessMap:e.brushedRoughness,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),Me=new lt(N,Ke,rn.length);Me.name="gallery-panel-frames",Me.userData={morphSampleWeight:2},Me.instanceMatrix.setUsage(Kt),Me.frustumCulled=!1,Y.add(Me);const ae=new lt(me,nt,rn.length);ae.name="gallery-panel-inner-trim",ae.userData={morphSampleWeight:2},ae.instanceMatrix.setUsage(Kt),ae.frustumCulled=!1,Y.add(ae);const xe=new lt(K,c,rn.length);xe.name="gallery-panel-clasps",xe.instanceMatrix.setUsage(Kt),xe.frustumCulled=!1,Y.add(xe);const _e=rn.map((ue,Ue)=>{const H=new Ne;H.name=`gallery-monolith-${ue}`,Y.add(H);const Ae=e.panelTextures[ue]??null,Je=a(Se(new Io({map:Ae,emissiveMap:Ae,emissive:new I(16777215),emissiveIntensity:Aa,roughness:.24,metalness:.06,clearcoat:.88,clearcoatRoughness:.14,envMapIntensity:.85,transparent:!1,opacity:1,depthWrite:!0}),i)),Ve=a(Se(new te({color:10328757,emissive:7231183,emissiveIntensity:Ca,metalness:.85,roughness:.22,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),He=new F(pe,Je);He.name=`gallery-panel-${ue}`,He.userData={projectId:ue,panelIndex:Ue,morphSampleWeight:2},H.add(He);const xt=new F(W,Ce);xt.name=`gallery-backing-${ue}`,H.add(xt);const De=new F(ye,Ve);De.name=`gallery-fillets-${ue}`,H.add(De);const O=(Ue-2.5)*(Math.PI/3);return{root:H,frontMesh:He,frontMat:Je,accentMat:Ve,cylAngle:O,hoverAmount:0}}),Ze=_e.map(ue=>ue.frontMesh);let fe=-1,Ie=0,je=null;function Oe(){return Ze}function at(ue){fe=ue}function re(ue,Ue,H,Ae){if(ue<ll||ue>cl){t.visible=!1,je=Ue;return}t.visible=!0;const Je=je===null?.016:Math.min(Math.max(Ue-je,.001),.05);je=Ue;const Ve=xl(hl,ul,ue),He=xs(Pa,xa,ue),xt=xs(pl,dl,ue)*(1-xs(ml,fl,ue)),De=zt(-Math.PI*1.1,0,Ve),O=zt(-2.2,0,Ve),ve=Ae?.72:1,we=Ae?.55:.22;if(i.uMorphSpan.value=Ae?2.85:2.65,ue<Ts.pStart){const Le=Math.max(ss.pEnd-ss.pStart,1e-6),Pe=Xo((ue-ss.pStart)/Le),{assembleB:Ge}=io(Pe);i.uMorphAmount.value=1-Ge,i.uMorphMode.value=ss.modeB,i.uMorphDirection.value=-1,i.uMorphCenter.value.set(0,zt(O,we,Ve),0)}else{const Le=Math.max(Ts.pEnd-Ts.pStart,1e-6),Pe=Xo((ue-Ts.pStart)/Le),{dissolveA:Ge}=io(Pe);i.uMorphAmount.value=Ge,i.uMorphMode.value=Ts.modeA,i.uMorphDirection.value=1,i.uMorphCenter.value.set(0,we,0)}const Fe=zt(1,Sl,He),ie=ve*zt(1,.86,He);r.visible=!0,r.position.set(0,O,zt(0,-2.85,He)),r.rotation.y=De+Ue*.08*(1-He*.55),r.scale.set(ie,ie,ie),d.emissiveIntensity=Vn*Fe,u.emissiveIntensity=Ea*Fe,l.emissiveIntensity=(Ia+.06*Math.sin(Ue*1.65))*Fe,h.emissiveIntensity=(Ra+.04*Math.sin(Ue*1.8))*Fe,m.emissiveIntensity=(Na+.05*Math.sin(Ue*2.1))*Fe;const tt=1-Math.exp(-10*Je),pt=fe>=0&&fe<_e.length?1:0;Ie=zt(Ie,pt,tt);for(let Le=0;Le<_e.length;Le++){const Pe=_e[Le],Ge=Le===fe?1:0;Pe.hoverAmount=zt(Pe.hoverAmount,Ge,tt);const Lt=.004*Math.abs(Le-2.5),dt=xs(Pa+Lt,xa+Lt,ue),At=Pe.cylAngle+De,rt=vl*ve,yt=rt*Math.sin(At),Vt=O,eo=rt*Math.cos(At),wt=At;let Bt,ge,mt,B,le;if(Ae)Bt=(Le%3-1)*1.13,ge=Le<3?1.72:.02,mt=0,B=0,le=.9;else{const Ot=(Le-2.5)/2.5;Bt=Ot*2.72,ge=.58,mt=Ot*Ot*.36-.22,B=-Ot*.24,le=.84}const Be=Math.sin(dt*Math.PI),We=Be*(Ae?.32:.62),ce=Be*(Ae?.14:.22);let Xe=zt(yt,Bt,dt),ft=zt(Vt,ge,dt)+ce,Ht=zt(eo,mt,dt)+We;const ct=zt(wt,B,dt);ft+=Math.sin(Ue*.95+Le*.85)*.018*dt;const Ct=Pe.hoverAmount*xt,et=wl*Ct;Xe+=Math.sin(ct)*et,Ht+=Math.cos(ct)*et;const lo=ct*(1-bl*Ct),co=zt(ve,le,dt);Pe.root.position.set(Xe,ft,Ht),Pe.root.rotation.set(0,lo,0),Pe.root.scale.set(co,co,co),Pe.root.updateMatrix(),Me.setMatrixAt(Le,Pe.root.matrix),ae.setMatrixAt(Le,Pe.root.matrix),xe.setMatrixAt(Le,Pe.root.matrix);const ho=Math.max(0,Ie-Pe.hoverAmount)*xt,uo=1-Ml*ho;Pe.frontMat.emissiveIntensity=zt(Aa*uo,gl,Ct),Pe.accentMat.emissiveIntensity=zt(Ca*uo,yl,Ct)}Me.instanceMatrix.needsUpdate=!0,ae.instanceMatrix.needsUpdate=!0,xe.instanceMatrix.needsUpdate=!0;const st=ps(ue),Nt=(H.active?1:.45)*st;t.rotation.y=H.smoothX*.052*Nt,t.rotation.x=-H.smoothY*.03*Nt}function Mt(){Me.dispose(),ae.dispose(),xe.dispose();for(const ue of s)ue.dispose();for(const ue of o)ue.dispose()}return{group:t,update:re,dispose:Mt,getInteractiveMeshes:Oe,setHoveredIndex:at}}const El=`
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
`,Rl=`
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
`,vo=8,Fs=96,yo=1.04,Hn=3.5*yo,ns=ht[5],Nl=Math.max(ns.pEnd-ns.pStart,1e-6),_a=[-3.5*yo,-2.5*yo,-1.5*yo,-.5*yo,.5*yo,1.5*yo,2.5*yo,3.5*yo],Xn=[{place:"Accelerator",name:"Innovation Labs",height:.68},{place:"Paper",name:"IEEE ICASC",height:.82},{place:"Third",name:"START Hack",height:1},{place:"First",name:"HRT Trading",height:1.24},{place:"Second",name:"HRT Algo",height:1.12},{place:"Best project",name:"TU Sofia",height:.92},{place:"Finale",name:"TUM.ai EHL",height:.82},{place:"National",name:"FTC Robotics",height:.68}],kl=.95,Hs=384,sa=128;function Bl(e,t){const s=document.createElement("canvas");s.width=Hs,s.height=sa;const o=new qo(s);o.colorSpace=hs;const n=new Pr({map:o,transparent:!0,depthTest:!1,depthWrite:!1,fog:!1,sizeAttenuation:!1,opacity:0}),a=new xr(n);return a.center.set(.5,0),a.renderOrder=20,a.userData.skipMorphSample=!0,a.userData.skipSurfaceSample=!0,{sprite:a,draw(i){const r=s.getContext("2d");r&&(r.clearRect(0,0,Hs,sa),r.textAlign="center",r.fillStyle="#ECEAF4",r.font="500 58px 'Cormorant Garamond', Georgia, serif",r.fillText(e,Hs/2,i?112:62),i||(r.fillStyle="#C4B5FD",r.font="500 34px 'JetBrains Mono', ui-monospace, Menlo, monospace",r.fillText(t,Hs/2,112)),o.needsUpdate=!0)},dispose(){o.dispose(),n.dispose()}}}function Fa(e){return e>=1?1:1-Math.pow(2,-10*e)}function _l(){const t=new Pt;t.moveTo(-5.65,-.058),t.lineTo(-4.15,.012),t.lineTo(-1.85,.052),t.lineTo(0,.072),t.lineTo(1.85,.052),t.lineTo(4.15,.012),t.lineTo(5.65,-.058),t.lineTo(5.25,-.155),t.lineTo(2.4,-.21),t.lineTo(0,-.24),t.lineTo(-2.4,-.21),t.lineTo(-5.25,-.155),t.closePath();const s=new qe(t,{depth:1.16,bevelEnabled:!0,bevelThickness:.065,bevelSize:.055,bevelOffset:0,bevelSegments:2,curveSegments:12});s.translate(0,0,-.58);const o=s.getAttribute("uv");if(o){for(let n=0;n<o.count;n++)o.setXY(n,o.getX(n)*.24,o.getY(n)*.24);o.needsUpdate=!0}return s.computeVertexNormals(),s}function Fl(){const e=new Pt;e.moveTo(-.134,0),e.lineTo(-.11,.98),e.lineTo(.112,.78),e.lineTo(.134,0),e.closePath();const t=new qe(e,{depth:.2,bevelEnabled:!0,bevelThickness:.022,bevelSize:.018,bevelOffset:0,bevelSegments:2});t.translate(0,0,-.1),t.rotateY(-Math.PI/2);const s=t.getAttribute("position");for(let o=0;o<s.count;o++){const n=s.getX(o),a=s.getY(o)+.016,i=s.getZ(o),r=Te((i+.15)/.3),p=Te(a),c=(1-r*.2)*(1-p*.16);s.setXYZ(o,n*c,a,i)}return s.needsUpdate=!0,t.computeVertexNormals(),t}function Dl(){const e=new Ut(.0095,.011,.74,8,2,!1);e.scale(1,1,.65);const t=e.getAttribute("position");for(let s=0;s<t.count;s++){const o=t.getY(s)+.4,n=Te((o-.03)/.74),a=bn.lerp(.152,.131,n);t.setY(s,o),t.setZ(s,t.getZ(s)+a)}return t.needsUpdate=!0,e.computeVertexNormals(),e}function Ll(){const e=new An(.05,0);return e.scale(.62,1.48,.62),e.computeVertexNormals(),e}function Gl(e){const t=new Ne;t.name="HorizonAssembly",t.visible=!0;const s=new Ne;t.add(s);const o=Do({mode:ns.modeB,span:3.6,noiseScale:.95,edgeWidth:.04,direction:-1}),n=_l(),a=new te({color:new I(1447208),emissive:new I(591892),emissiveIntensity:.12,metalness:.88,roughness:.19,normalMap:e.brushedNormal,normalScale:new x(.18,.18),roughnessMap:e.brushedRoughness,envMapIntensity:1.55,opacity:1,depthWrite:!0});Se(a,o,"horizon-v2");const i=new F(n,a);i.castShadow=!1,i.receiveShadow=!1,s.add(i);const r=new Tt(7.2,.045,.42),p=new te({color:new I("#17152c"),metalness:.86,roughness:.34,envMapIntensity:1.05,opacity:1,depthWrite:!0});Se(p,o,"horizon-v2");const c=new F(r,p);c.position.set(0,-.24,-.02),s.add(c);const d=new ao(60,40);d.rotateX(-Math.PI/2);const u={uOpacity:{value:.96}},l=new ut({uniforms:u,vertexShader:`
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
    `,transparent:!0,depthWrite:!1}),h=new F(d,l);h.userData.skipMorphSample=!0,h.userData.skipSurfaceSample=!0,h.position.set(0,-.024,.45),h.receiveShadow=!1,s.add(h);const m={uTime:{value:0},uIntensity:{value:0},uTickStep:{value:yo*(3.25/Hn)},uUnfurl:{value:1},uDeepColor:{value:new I("#6E56CF")},uMidColor:{value:new I("#9B87F5")},uPearlColor:{value:new I("#ECEAF4")}},f=new ao(28,12);f.rotateX(-Math.PI/2);const y=new ut({uniforms:m,transparent:!0,depthWrite:!1,blending:Qt,vertexShader:`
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
    `}),g=new F(f,y);g.userData.skipMorphSample=!0,g.userData.skipSurfaceSample=!0,g.position.set(0,-.015,.88),s.add(g);const w={uTime:{value:0},uIntensity:{value:0},uHaloColor:{value:new I("#6E56CF")},uMidColor:{value:new I("#9B87F5")},uCoreColor:{value:new I("#ECEAF4")}},M=new ao(24,4.2),v=new ut({uniforms:w,transparent:!0,depthWrite:!1,blending:Qt,vertexShader:`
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
    `}),b=new F(M,v);b.userData.skipMorphSample=!0,b.userData.skipSurfaceSample=!0,b.position.set(0,.72,-1.75),s.add(b);const S=new ls([new G(-5.5,.025,.1),new G(-4.15,.084,.1),new G(-1.85,.124,.1),new G(0,.145,.1),new G(1.85,.124,.1),new G(4.15,.084,.1),new G(5.5,.025,.1)],!1,"catmullrom",.5),T=new $o(S,40,.017,8,!1),P={uIntensity:{value:0},uOpacity:{value:.42},uEdgeColor:{value:new I("#6E56CF")},uMidColor:{value:new I("#9B87F5")},uCoreColor:{value:new I("#C4B5FD")}},A=new ut({uniforms:P,transparent:!0,depthWrite:!1,blending:Qt,vertexShader:`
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
    `}),E=new F(T,A);E.userData.skipMorphSample=!0,E.userData.skipSurfaceSample=!0,s.add(E);const k=new $o(S,40,.0075,8,!1),_=new te({color:new I(12891645),emissive:new I(9139445),emissiveIntensity:.78,metalness:.35,roughness:.14,opacity:1,depthWrite:!0});Se(_,o,"horizon-v2");const R=new F(k,_);s.add(R);const Z=Fl(),z=new te({color:new I(3881060),emissive:new I(723224),emissiveIntensity:.14,metalness:.88,roughness:.18,normalMap:e.brushedNormal,normalScale:new x(.18,.18),envMapIntensity:1.65,opacity:1,depthWrite:!0});Se(z,o,"horizon-v2");const oe=new lt(Z,z,vo);oe.instanceMatrix.setUsage(Kt),oe.castShadow=!1,oe.receiveShadow=!1,s.add(oe);const Y=new Tt(.32,.055,.36),pe=new te({color:new I(2630982),metalness:.88,roughness:.26,envMapIntensity:1.5,opacity:1,depthWrite:!0});Se(pe,o,"horizon-v2");const W=new lt(Y,pe,vo);W.instanceMatrix.setUsage(Kt),s.add(W);const be=Dl(),j=new te({color:new I(12891645),emissive:new I(10192885),emissiveIntensity:.62,metalness:.25,roughness:.22,opacity:1,depthWrite:!0});Se(j,o,"horizon-v2");const he=new lt(be,j,vo);he.instanceMatrix.setUsage(Kt),s.add(he);const U=Ll(),N=new Io({color:new I("#C4B5FD"),emissive:new I("#9B87F5"),emissiveIntensity:.92,metalness:.14,roughness:.08,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.65,opacity:1,depthWrite:!0});Se(N,o,"horizon-v2");const Q=new lt(U,N,vo);Q.instanceMatrix.setUsage(Kt),Q.castShadow=!1,Q.receiveShadow=!1,s.add(Q);const J=new ao(.24,1);J.translate(0,.5,0),J.rotateY(Math.PI);const V={uIntensity:{value:0},uColor:{value:new I("#8B74F5")}},D=new ut({uniforms:V,transparent:!0,depthWrite:!1,blending:Qt,vertexShader:`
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
    `}),me=new lt(J,D,vo);me.userData.skipMorphSample=!0,me.userData.skipSurfaceSample=!0,me.instanceMatrix.setUsage(Kt),s.add(me);const se=new Vo,de=new Vo,K=new Vo;K.rotation.order="YXZ";const $=new Float32Array(vo),ne=new Float32Array(vo),ee=new Float32Array(vo);let Ee=-1,ye=null;const Ce=new Float32Array(Fs*3),Ke=new Float32Array(Fs),nt=new Float32Array(Fs),Me=new Float32Array(Fs*3),ae=[new I("#9B87F5"),new I("#C4B5FD"),new I("#9D9AB5")],xe=H=>{const Ae=Math.sin(H*12.9898+78.233)*43758.5453;return Ae-Math.floor(Ae)};for(let H=0;H<Fs;H++){const Ae=xe(H*3+1),Je=xe(H*3+2),Ve=xe(H*3+3);let He=(Ae-.5)*11.6;const xt=Je*2.2-.35,De=(Ve-.5)*3.4-.4;He<-1.8&&xt>.9&&(He=Math.abs(He)),Ce[H*3]=He,Ce[H*3+1]=xt,Ce[H*3+2]=De,Ke[H]=xe(H+101)*Math.PI*2,nt[H]=.045+xe(H+211)*.055;const O=ae[H%ae.length];Me[H*3]=O.r,Me[H*3+1]=O.g,Me[H*3+2]=O.b}const _e=new ro;_e.setAttribute("position",new Qe(Ce,3)),_e.setAttribute("color",new Qe(Me,3)),_e.setAttribute("aPhase",new Qe(Ke,1)),_e.setAttribute("aSpeed",new Qe(nt,1));const Ze=typeof window<"u"&&Number.isFinite(window.devicePixelRatio)?window.devicePixelRatio:1,fe=Math.min(Math.max(Ze,1),2),Ie={uTime:{value:0},uOpacity:{value:0},uPointScale:{value:38*fe},uParticleMap:{value:e.particle}},je=new ut({uniforms:Ie,transparent:!0,depthWrite:!1,blending:Qt,vertexShader:`
      ${El}
      ${Rl}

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
    `}),Oe=new yi(_e,je);Oe.userData.skipMorphSample=!0,Oe.userData.skipSurfaceSample=!0,t.add(Oe);const at=Xn.map(H=>Bl(H.place,H.name));let re=!1;const Mt=H=>{re=H;for(const Ae of at)Ae.draw(H)};for(const H of at)t.add(H.sprite);Mt(!1);let ue=!1;document.fonts&&Promise.all([document.fonts.load("500 58px 'Cormorant Garamond'"),document.fonts.load("500 34px 'JetBrains Mono'")]).then(()=>{ue||Mt(re)});let Ue=-1;return{group:t,update(H,Ae,Je,Ve){if(H<.86){t.visible=!1;return}t.visible=!0;const He=Te((H-ns.pStart)/Nl),{assembleB:xt}=io(He),De=Dt(ns.pStart,.915,H),O=Fa(De),ve=Dt(.915,1,H),we=1-Dt(.985,1,H)*.12,Fe=Math.sin(Te((H-ns.pStart)/.052)*Math.PI),ie=Ve?.66:1,tt=Ve?.41:1,pt=.94+.06*O;s.scale.setScalar(ie*pt);const st=tt*bn.lerp(.46,1,O);i.scale.set(st,1,1),c.scale.set(st,1,1),E.scale.set(st,1,1),R.scale.set(st,1,1);const Nt=Ve?.14:-.1-ve*.04,Le=Ve?bn.lerp(.5,.4,O):bn.lerp(.32,.24,O)-ve*.015,Pe=ps(H),Ge=.035*(1-ve*.35)*Pe,Lt=Je.smoothX*Ge,dt=Le+Je.smoothY*(Ge*.55);s.position.set(0,Nt,0),s.rotation.set(dt,Lt,0),o.uMorphMode.value=ns.modeB,o.uMorphDirection.value=-1,o.uMorphAmount.value=1-xt,o.uMorphCenter.value.set(0,Ve?.14:-.1,0),a.emissiveIntensity=.12*we,z.emissiveIntensity=.14*we,u.uOpacity.value=.96*De*we,h.visible=u.uOpacity.value>.002;const At=.94+Math.sin(Ae*1.15)*.06,rt=De*At*we,yt=rt*.86,Vt=De*(.9+Math.sin(Ae*.72)*.08)*we+Fe*.26;P.uIntensity.value=rt+Fe*.58,P.uOpacity.value=.42*De*we,E.visible=P.uOpacity.value>.002;const eo=Ve?.5:Math.min(2.75,1.72*window.innerWidth/window.innerHeight)/Hn,wt=yo*eo;m.uTime.value=Ae,m.uIntensity.value=yt,m.uTickStep.value=wt,m.uUnfurl.value=st,g.visible=yt>.002,w.uTime.value=Ae,w.uIntensity.value=Vt,b.visible=Vt>.002,V.uIntensity.value=rt,me.visible=rt>.002,_.emissiveIntensity=(.78*At+Fe*.58)*we,j.emissiveIntensity=.62*At*we,N.emissiveIntensity=(.92*At+Fe*.34)*we;const Bt=.32,ge=Math.min(H,.94);if(Math.abs(ge-Ee)>1e-5||Ve!==ye||eo!==Ue){Ue=eo,Ee=ge,ye=Ve;for(let ce=0;ce<vo;ce++){const Xe=_a[ce]*eo,Ht=Math.abs(_a[ce])/Hn*.35,ct=Dt(.878+Ht*.016,.916+Ht*.012,H),Ct=Fa(ct),et=Xn[ce].height*Math.max(.001,Ct);ee[ce]=Xe,$[ce]=et,ne[ce]=Ct,se.position.set(Xe,0,-.02),se.rotation.set(0,Bt,0),se.scale.set(1,et,1),se.updateMatrix(),oe.setMatrixAt(ce,se.matrix),he.setMatrixAt(ce,se.matrix),se.position.set(Xe,.018,-.02),se.rotation.set(0,Bt,0),se.scale.set(1,Math.max(.001,Ct),1),se.updateMatrix(),W.setMatrixAt(ce,se.matrix),K.position.set(Xe,-.011,.56),K.rotation.set(Math.PI/2,Bt,0),K.scale.set(1,et*.9,1),K.updateMatrix(),me.setMatrixAt(ce,K.matrix)}oe.instanceMatrix.needsUpdate=!0,W.instanceMatrix.needsUpdate=!0,he.instanceMatrix.needsUpdate=!0,me.instanceMatrix.needsUpdate=!0}for(let ce=0;ce<vo;ce++){const Xe=$[ce]+.13+.04*Math.sin(Ae*.85+ce*.9),ft=Math.max(.001,ne[ce]);de.position.set(ee[ce],Xe,-.02),de.rotation.set(0,Bt+Ae*.32+ce*.42,0),de.scale.setScalar(ft),de.updateMatrix(),Q.setMatrixAt(ce,de.matrix)}Q.instanceMatrix.needsUpdate=!0;const mt=window.innerHeight<=500,B=Ve||mt;B!==re&&Mt(B);const le=Dt(.914,.934,H),Be=(B?34:46)*(B?.89:.768)/window.innerHeight;s.updateMatrix();for(let ce=0;ce<vo;ce++){const{sprite:Xe}=at[ce];Xe.visible=le>.01&&!(Ve&&mt)&&(!B||Xn[ce].height>kl),Xe.visible&&(Xe.position.set(ee[ce],$[ce]+(mt?.16:.27),-.02).applyMatrix4(s.matrix),Xe.scale.set(Be*Hs/sa,Be,1),Xe.material.opacity=le)}const We=De*.34*we;Ie.uTime.value=Ae,Ie.uOpacity.value=We,Oe.visible=We>.002,Oe.position.x=Je.smoothX*.18*Pe,Oe.position.y=Je.smoothY*.08*Pe},dispose(){ue=!0;for(const H of at)H.dispose();n.dispose(),a.dispose(),r.dispose(),p.dispose(),d.dispose(),l.dispose(),f.dispose(),y.dispose(),M.dispose(),v.dispose(),T.dispose(),A.dispose(),k.dispose(),_.dispose(),Z.dispose(),z.dispose(),Y.dispose(),pe.dispose(),be.dispose(),j.dispose(),U.dispose(),N.dispose(),J.dispose(),D.dispose(),_e.dispose(),je.dispose()}}}const oo=18,Da=12,La=24,Rn=[-.76,0,.76],Nn=.035,zl=.036,Sn=.28,Ga=.065,na=.46,Fr=.14,Wl=.085,Ol=na*.5+Fr,Ul=3.8,Vl="monolith-glass-diffraction-v1",aa=[[.03,-1.78],[.34,-1.78],[.54,-1.56],[.54,-.96],[.46,-.82],[.46,-.46],[.56,-.32],[.56,.34],[.46,.48],[.46,.84],[.54,.98],[.54,1.54],[.24,1.78],[.03,1.78]],kn=[[.03,1.78],[.03,.88],[.18,.72],[.18,-.72],[.03,-.88],[.03,-1.78]];function ca(e,t){const s=so(e,!1);for(const o of e)o.dispose();if(!s)throw new Error(`MonolithAssembly: failed to merge ${t}`);return s}function Dr(e,t){const s=Math.abs(e);let o=0;s<=Sn?o=Ga*Te((s-.03)/(Sn-.03)):o=Ga*Te((.56-s)/(.56-Sn));let n=0;for(let a=0;a<Rn.length;a++){const i=Math.abs(t-Rn[a]);if(i<Nn){const r=1-i/Nn;r>n&&(n=r)}}return o-n*zl}function hn(e,t,s){const o=e.attributes.position,n=e.attributes.uv,a=Math.floor(o.count/3),i=[],r=[],p=!!n,c=1e-6,d=(l,h,m,f,y)=>{i.push(l,h,m),p&&r.push(f,y)};for(let l=0;l<a;l++){const h=l*3,m=h+1,f=h+2,y=[[o.getX(h),o.getY(h),o.getZ(h),p?n.getX(h):0,p?n.getY(h):0,(t===0?o.getX(h):o.getY(h))-s],[o.getX(m),o.getY(m),o.getZ(m),p?n.getX(m):0,p?n.getY(m):0,(t===0?o.getX(m):o.getY(m))-s],[o.getX(f),o.getY(f),o.getZ(f),p?n.getX(f):0,p?n.getY(f):0,(t===0?o.getX(f):o.getY(f))-s]],g=[],w=[];for(let W=0;W<3;W++)y[W][5]>=c?g.push(W):y[W][5]<=-c&&w.push(W);if(g.length===0||w.length===0){for(let W=0;W<3;W++)d(y[W][0],y[W][1],y[W][2],y[W][3],y[W][4]);continue}let M=-1;if(g.length===1&&w.length===2?M=g[0]:w.length===1&&g.length===2&&(M=w[0]),M===-1){const W=g[0]!==0&&w[0]!==0?0:g[0]!==1&&w[0]!==1?1:2,be=(W+1)%3,j=(W+2)%3,he=y[W],U=y[be],N=y[j],Q=U[5]/(U[5]-N[5]),J=U[0]+(N[0]-U[0])*Q,V=U[1]+(N[1]-U[1])*Q,D=U[2]+(N[2]-U[2])*Q,me=U[3]+(N[3]-U[3])*Q,se=U[4]+(N[4]-U[4])*Q;d(he[0],he[1],he[2],he[3],he[4]),d(U[0],U[1],U[2],U[3],U[4]),d(J,V,D,me,se),d(he[0],he[1],he[2],he[3],he[4]),d(J,V,D,me,se),d(N[0],N[1],N[2],N[3],N[4]);continue}const v=y[M],b=y[(M+1)%3],S=y[(M+2)%3],T=v[5]/(v[5]-b[5]),P=v[5]/(v[5]-S[5]),A=v[0]+(b[0]-v[0])*T,E=v[1]+(b[1]-v[1])*T,k=v[2]+(b[2]-v[2])*T,_=v[3]+(b[3]-v[3])*T,R=v[4]+(b[4]-v[4])*T,Z=v[0]+(S[0]-v[0])*P,z=v[1]+(S[1]-v[1])*P,oe=v[2]+(S[2]-v[2])*P,Y=v[3]+(S[3]-v[3])*P,pe=v[4]+(S[4]-v[4])*P;d(v[0],v[1],v[2],v[3],v[4]),d(A,E,k,_,R),d(Z,z,oe,Y,pe),d(A,E,k,_,R),d(b[0],b[1],b[2],b[3],b[4]),d(S[0],S[1],S[2],S[3],S[4]),d(A,E,k,_,R),d(S[0],S[1],S[2],S[3],S[4]),d(Z,z,oe,Y,pe)}const u=new ro;return u.setAttribute("position",new is(i,3)),p&&u.setAttribute("uv",new is(r,2)),e.dispose(),u}function Hl(e,t=.91){const s=e.attributes.position,o=s.count,n=Math.floor(o/3),a=new Float32Array(n*3),i=new Float32Array(n),r=new Map;for(let c=0;c<n;c++){const d=c*3,u=d+1,l=d+2,h=s.getX(d),m=s.getY(d),f=s.getZ(d),y=s.getX(u)-h,g=s.getY(u)-m,w=s.getZ(u)-f,M=s.getX(l)-h,v=s.getY(l)-m,b=s.getZ(l)-f,S=g*b-w*v,T=w*M-y*b,P=y*v-g*M,A=Math.hypot(S,T,P),E=c*3;A>1e-8?(a[E]=S/A,a[E+1]=T/A,a[E+2]=P/A,i[c]=A):(a[E]=0,a[E+1]=0,a[E+2]=1,i[c]=0);for(let k=0;k<3;k++){const _=d+k,R=`${Math.round(s.getX(_)*1e3)},${Math.round(s.getY(_)*1e3)},${Math.round(s.getZ(_)*1e3)}`;let Z=r.get(R);Z||(Z=[],r.set(R,Z)),Z.push(c)}}const p=new Float32Array(o*3);for(let c=0;c<n;c++){const d=c*3,u=a[d],l=a[d+1],h=a[d+2];for(let m=0;m<3;m++){const f=c*3+m,y=`${Math.round(s.getX(f)*1e3)},${Math.round(s.getY(f)*1e3)},${Math.round(s.getZ(f)*1e3)}`,g=r.get(y);let w=0,M=0,v=0;if(g)for(let T=0;T<g.length;T++){const P=g[T],A=P*3,E=a[A],k=a[A+1],_=a[A+2];if(u*E+l*k+h*_>=t){const R=i[P];w+=E*R,M+=k*R,v+=_*R}}const b=Math.hypot(w,M,v),S=f*3;b>1e-8?(p[S]=w/b,p[S+1]=M/b,p[S+2]=v/b):(p[S]=u,p[S+1]=l,p[S+2]=h)}}e.setAttribute("normal",new Qe(p,3))}function ha(e,t=.45){const s=e.attributes.position,o=e.attributes.normal;if(!s||!o)return;let n=e.attributes.uv;(!n||n.count!==s.count)&&(n=new Qe(new Float32Array(s.count*2),2),e.setAttribute("uv",n));for(let a=0;a<s.count;a++){const i=s.getX(a),r=s.getY(a),p=s.getZ(a),c=o.getX(a),d=o.getZ(a),u=(Math.abs(c)>Math.abs(d)?p:i)*t,l=r*t;n.setXY(a,u,l)}n.needsUpdate=!0}function Xl(e){const t=[...aa,...kn.slice(1,kn.length-1)],s=e===1?t:t.slice().reverse().map(([n,a])=>[-n,a]),o=new Pt;o.moveTo(s[0][0],s[0][1]);for(let n=1;n<s.length;n++)o.lineTo(s[n][0],s[n][1]);return o.closePath(),o}function za(e){const t=Xl(e),s=new qe(t,{depth:na,bevelEnabled:!0,bevelThickness:Fr,bevelSize:Wl,bevelSegments:3,curveSegments:8});s.translate(0,0,-na*.5),s.computeBoundingBox();let o=1;if(s.boundingBox){const i=s.boundingBox.max.y-s.boundingBox.min.y;i>0&&(o=Ul/i,s.scale(1,o,1))}let n=s;n=hn(n,0,e*Sn);for(let i=0;i<Rn.length;i++){const r=Rn[i];n=hn(n,1,r-Nn),n=hn(n,1,r),n=hn(n,1,r+Nn)}const a=n.attributes.position;for(let i=0;i<a.count;i++){const r=a.getX(i),p=a.getY(i),c=a.getZ(i),d=ke(.18,.3,Math.abs(c));if(d>0){const u=c>=0?1:-1,l=Dr(r,p)*d;a.setZ(i,c+u*l)}}return a.needsUpdate=!0,Hl(n,.91),ha(n,.45),n.computeBoundingSphere(),{geometry:n,scaleY:o}}function un(e,t,s,o,n,a,i,r){const p=e.map(([l,h])=>[(l+n)*t,h*s]),c=[],d=.022;for(let l=0;l<p.length;l++){const h=p[l];if(l>0&&l<p.length-1){const m=p[l-1],f=p[l+1],y=Math.hypot(h[0]-m[0],h[1]-m[1]),g=Math.hypot(f[0]-h[0],f[1]-h[1]),w=Math.min(d,y*.28),M=Math.min(d,g*.28);y>1e-4&&c.push([h[0]-(h[0]-m[0])/y*w,h[1]-(h[1]-m[1])/y*w]),g>1e-4&&c.push([h[0]+(f[0]-h[0])/g*M,h[1]+(f[1]-h[1])/g*M])}else c.push(h)}const u=[];for(const l of[1,-1]){const h=c.map(([f,y])=>{const g=l*(Ol+a+Dr(f,y));return new G(f,y,g)}),m=new ls(h,!1,"centripetal",.08);u.push(new $o(m,i,o,r,!1))}return ca(u,"shell contour tube")}function Yl(){const t=new Pt;for(let n=0;n<6;n++){const a=n/6*Math.PI*2+Math.PI/6,i=Math.cos(a)*.36,r=Math.sin(a)*.36;n===0?t.moveTo(i,r):t.lineTo(i,r)}t.closePath();const s=new qe(t,{depth:2.32,bevelEnabled:!0,bevelThickness:.14,bevelSize:.065,bevelSegments:3,curveSegments:1});s.translate(0,0,-1.16),s.rotateX(Math.PI/2);const o=s;return o.computeVertexNormals(),o.computeBoundingSphere(),o}function ql(){const e=[];for(let o=0;o<Da;o++){const n=o/Da*Math.PI*2,a=new Tt(.01,2.1,.085);a.translate(0,0,.145),a.rotateY(n),e.push(a)}const s=ca(e,"diffraction ribs");return s.computeBoundingSphere(),s}function Wa(e,t,s,o){const n=e+(t-e)*.55,a=Math.min(.025,s*.32),i=[new x(e+a,-s),new x(n,-s),new x(n,-s*.62),new x(t-a,-s*.62),new x(t,-s*.62+a)],r=t+.014,p=.008;o?i.push(new x(t,-s*.24),new x(t-.032,-s*.15),new x(t-.032,s*.15),new x(t,s*.24)):i.push(new x(t,-s*.22),new x(r,-s*.22+p),new x(r,s*.22-p),new x(t,s*.22)),i.push(new x(t,s*.62-a),new x(t-a,s*.62),new x(n,s*.62),new x(n,s),new x(e+a,s),new x(e,s-a),new x(e,-s+a),new x(e+a,-s));const c=new no(i,56);return c.computeVertexNormals(),ha(c,.45),c}function $l(e){const t=[];for(let o=0;o<La;o++){const n=o%6===0,a=o/La*Math.PI*2,i=n?.068:.042,r=n?.014:.01,p=n?.028:.022,c=new Tt(r,i,p);c.translate(0,0,e-.012),c.rotateY(a),t.push(c)}const s=ca(t,"ringMid notches");return s.computeBoundingSphere(),s}function Zl(){const e=new Pt;e.moveTo(-.2,-.075),e.lineTo(.16,-.075),e.lineTo(.23,-.02),e.lineTo(.23,.02),e.lineTo(.16,.075),e.lineTo(-.2,.075),e.lineTo(-.24,.032),e.lineTo(-.24,-.032),e.closePath();const t=new qe(e,{depth:.022,bevelEnabled:!0,bevelThickness:.004,bevelSize:.008,bevelSegments:1,curveSegments:1});return t.translate(0,0,-.011),t.rotateX(Math.PI/2),t.computeVertexNormals(),ha(t,.65),t}function jl(e,t,s){Se(e,t,"glass");const o=e.onBeforeCompile;e.customProgramCacheKey=()=>Vl,e.onBeforeCompile=(n,a)=>{o.call(e,n,a),n.uniforms.uDiffTime=s,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying float vGlassLocalY;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGlassLocalY = position.y;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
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
`)},e.needsUpdate=!0}function Ql(e){const t=new Ne;t.name="MonolithAssembly";const s=new Ne;s.name="MonolithPivot",t.add(s);const o=new Ne;o.name="MonolithSolids",s.add(o);const n=[],a=[],i=ht[0],r=Do({mode:i.modeA,span:2.6,noiseScale:.95,edgeWidth:.04,peelAmp:.14,swirlAmp:.09,peelBand:.18,direction:1}),p={value:0},c=za(1),d=za(-1);n.push(c.geometry,d.geometry);const u=new te({color:3749976,emissive:new I("#131126"),emissiveIntensity:.2,metalness:.8,roughness:.3,normalMap:e.brushedNormal,normalScale:new x(.2,.2),roughnessMap:e.brushedRoughness,envMapIntensity:1.55,transparent:!1,opacity:1,depthWrite:!0});a.push(u),Se(u,r);const l=new F(c.geometry,u);l.name="MonolithShellRight";const h=new F(d.geometry,u);h.name="MonolithShellLeft",o.add(h,l);const m=un(kn,1,c.scaleY,.011,.004,-.006,72,8),f=un(kn,-1,d.scaleY,.011,.004,-.006,72,8);n.push(m,f);const y=new te({color:new I("#9B87F5"),emissive:new I("#9B87F5"),emissiveIntensity:.8,roughness:.18,metalness:.22,transparent:!1,opacity:1,depthWrite:!0});a.push(y),Se(y,r);const g=new F(m,y);g.name="MonolithInnerWaveguideRight";const w=new F(f,y);w.name="MonolithInnerWaveguideLeft",l.add(g),h.add(w);const M=un(aa,1,c.scaleY,.0075,.002,-.002,96,8),v=un(aa,-1,d.scaleY,.0075,.002,-.002,96,8);n.push(M,v);const b=new te({color:new I("#B8B4D4"),metalness:.94,roughness:.18,envMapIntensity:1.65,transparent:!1,opacity:1,depthWrite:!0});a.push(b),Se(b,r);const S=new F(M,b);S.name="MonolithChamferRibRight";const T=new F(v,b);T.name="MonolithChamferRibLeft",l.add(S),h.add(T);const P=Yl();n.push(P);const A=new Io({color:5324704,emissive:new I("#2a1f58"),emissiveIntensity:.32,roughness:.1,metalness:.08,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:2,transparent:!0,opacity:.74,depthWrite:!1});a.push(A),jl(A,r,p);const E=new F(P,A);E.name="OpticalGlassCore",E.renderOrder=2,o.add(E);const k=new Ut(.025,.025,2.75,16);n.push(k);const _=new te({color:new I("#9B87F5"),emissive:new I("#9B87F5"),emissiveIntensity:1,roughness:.15,metalness:.1,transparent:!1,opacity:1,depthWrite:!0});a.push(_),Se(_,r);const R=new F(k,_);R.name="OpticalCoreFilament",R.renderOrder=1,E.add(R);const Z=ql();n.push(Z);const z=new te({color:new I("#7C69DB"),emissive:new I("#6E56CF"),emissiveIntensity:.42,metalness:.86,roughness:.2,envMapIntensity:1.5,transparent:!1,opacity:1,depthWrite:!0});a.push(z),Se(z,r);const oe=new F(Z,z);oe.name="OpticalDiffractionRibs",oe.renderOrder=1,E.add(oe);const Y=Wa(.45,.62,.11,!1),pe=Wa(.49,.74,.15,!0),W=$l(.74);n.push(Y,pe,W);const be=new te({color:new I("#2b2844"),metalness:.86,roughness:.26,normalMap:e.brushedNormal,normalScale:new x(.12,.12),roughnessMap:e.brushedRoughness,envMapIntensity:1.35,transparent:!1,opacity:1,depthWrite:!0});a.push(be),Se(be,r);function j(fe,Ie,je){const Oe=new F(Ie,be);return Oe.name=fe,Oe.position.y=je,o.add(Oe),Oe}const he=j("CalibrationRingTop",Y,.76),U=j("CalibrationRingMid",pe,0),N=j("CalibrationRingBottom",Y,-.76),Q=new F(W,b);Q.name="CalibrationRingMidNotches",U.add(Q);const J=Zl();n.push(J);const V=new Io({color:16777215,metalness:.85,roughness:.18,emissive:new I("#6E56CF"),emissiveIntensity:.08,clearcoat:1,clearcoatRoughness:.14,normalMap:e.brushedNormal,normalScale:new x(.08,.08),roughnessMap:e.brushedRoughness,envMapIntensity:1.65,transparent:!1,opacity:1,depthWrite:!0});a.push(V),Se(V,r);const D=new lt(J,V,oo);D.name="SignalLamellae",D.instanceMatrix.setUsage(Kt),o.add(D);const me=new Float32Array(oo),se=new Float32Array(oo),de=new Float32Array(oo),K=new Float32Array(oo),$=new Float32Array(oo),ne=new Float32Array(oo),ee=new Float32Array(oo),Ee=new I("#2B2848"),ye=new I("#9B87F5");for(let fe=0;fe<oo;fe++){const Ie=fe/(oo-1)-.5,je=fe/oo*Math.PI*2+.35;me[fe]=Ie,se[fe]=Math.cos(je),de[fe]=Math.sin(je),K[fe]=Ie*1.64,$[fe]=Ie*2.42,ne[fe]=-je+Math.PI*.5,ee[fe]=Ie*.32,D.setColorAt(fe,fe%2===1?ye:Ee)}D.instanceColor&&(D.instanceColor.needsUpdate=!0);const Ce=new Vo,Ke=new G;let nt=Number.NaN,Me=Number.NaN,ae=Number.NaN,xe=null;function _e(fe,Ie,je,Oe){const at=Te(fe);if(at>=.265){t.visible=!1;return}t.visible=!0;const re=Dt(.085,.17,at);Oe?(t.position.set(0,.92+.14*re,0),t.scale.setScalar(.72-.18*re),xe=!0):xe!==!1&&(t.position.set(0,.06,0),t.scale.setScalar(.9),xe=!1);const Mt=Te((at-i.pStart)/(i.pEnd-i.pStart)),ue=io(Mt).dissolveA;r.uMorphAmount.value=ue,r.uMorphMode.value=i.modeA,r.uMorphDirection.value=1,t.parent?(t.updateWorldMatrix(!0,!1),t.getWorldPosition(Ke)):Ke.copy(t.position),r.uMorphCenter.value.copy(Ke),p.value=Ie;const Ue=1-ke(.14,.2,at);s.position.y=Math.sin(Ie*.85)*.055*Ue;const H=ps(at),Ae=(je.active?1:.35)*H,Je=1-.55*re,Ve=je.smoothX*.22*Ae*Je,He=je.smoothY*.14*Ae*Je,O=(.24+.35*ke(0,.11,at))*(1-re)+Math.PI*re;s.rotation.y=O+Ve+Math.sin(Ie*.42)*.04*(1-re)*Ue,s.rotation.x=He+Math.cos(Ie*.38)*.025*(1-re)*Ue,y.emissiveIntensity=.8+.55*re;const ve=.015+1.265*re,we=-.18*re;if(h.position.set(-ve,0,we),h.rotation.z=.08*re,l.position.set(ve,0,we),l.rotation.z=-.08*re,E.position.set(0,.06*re,.22*re),E.rotation.y=-.45*re+Ie*.12,he.position.y=.76+.58*re,he.scale.setScalar(1+.14*re),he.rotation.set(.22*re,Ie*.18,-.14*re),U.position.y=0,U.scale.setScalar(1+.2*re),U.rotation.set(-.18*re,-Ie*.14,.16*re),N.position.y=-.76-.58*re,N.scale.setScalar(1+.14*re),N.rotation.set(.22*re,Ie*.16,.14*re),Math.abs(Ie-nt)>=1e-5||Math.abs(re-Me)>=1e-5||Math.abs(Ue-ae)>=1e-5){const ie=.78*re,tt=1+.2*re,pt=.014*(1-re*.5)*Ue,st=Ie*1.4,Nt=Ie*.7,Le=.1*re,Pe=.26*re;for(let Ge=0;Ge<oo;Ge++){const Lt=se[Ge],dt=de[Ge],At=K[Ge],rt=Math.sin(st+Ge*.45)*pt;Ce.position.set(Lt*ie,At+($[Ge]-At)*re+rt,dt*ie);const yt=ee[Ge]+Math.sin(Nt+Ge*.25)*.04*Ue;Ce.rotation.set(.18+Le*Lt,yt+(ne[Ge]-yt)*re,Pe*dt),Ce.scale.set(tt,1,tt),Ce.updateMatrix(),D.setMatrixAt(Ge,Ce.matrix)}D.instanceMatrix.needsUpdate=!0,nt=Ie,Me=re,ae=Ue}}function Ze(){for(const fe of n)fe.dispose();for(const fe of a)fe.dispose()}return{group:t,update:_e,dispose:Ze}}const Rt=1.75,vt=1.55,St=240,gt=210,Jt=St+1,Lo=Jt*(gt+1),qs=.78,$s=-1.12;function Lr(e){let t=e;return()=>{t=t+1831565813|0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function pn(e,t){let s=Math.imul(e,374761393)+Math.imul(t,668265263);return s=Math.imul(s^s>>>13,1274126177),((s^s>>>16)>>>0)/4294967296}function dn(e,t){const s=Math.floor(e),o=Math.floor(t);let n=e-s,a=t-o;n=n*n*n*(n*(n*6-15)+10),a=a*a*a*(a*(a*6-15)+10);const i=pn(s,o),r=pn(s+1,o),p=pn(s,o+1),c=pn(s+1,o+1);return(i+(r-i)*n+(p-i)*a+(i-r-p+c)*n*a)*2-1}function tn(e,t){let s=e.slice(),o=new Float32Array(Lo);const n=1/(t*2+1);for(let a=0;a<2;a++)for(const[i,r,p,c]of[[gt+1,Jt,1,Jt],[Jt,gt+1,Jt,1]]){const d=r-1;for(let u=0;u<i;u++){const l=u*c;let h=0;for(let m=-t;m<=t;m++)h+=s[l+Math.min(d,Math.max(0,m))*p];for(let m=0;m<r;m++)o[l+m*p]=h*n,h+=s[l+Math.min(d,m+t+1)*p]-s[l+Math.max(0,m-t)*p]}[s,o]=[o,s]}return s}function Kl(){const e=Lr(20417),t=()=>(e()+e()+e()-1.5)*1.15,s=new Float32Array(Lo),o=3.2,n=(a,i,r,p)=>{const c=p*3,d=e()*Math.PI,u=Math.cos(d),l=Math.sin(d),h=1+e()*.55,m=e()*Math.PI*2,f=.1+e()*.16,y=2.3+e()*.5,g=Math.max(0,Math.ceil((a-c+Rt)/(2*Rt)*St)),w=Math.min(St,Math.floor((a+c+Rt)/(2*Rt)*St)),M=Math.max(0,Math.ceil((i-c+vt)/(2*vt)*gt)),v=Math.min(gt,Math.floor((i+c+vt)/(2*vt)*gt));for(let b=M;b<=v;b++){const S=b/gt*2*vt-vt-i;for(let T=g;T<=w;T++){const P=T/St*2*Rt-Rt-a,A=(P*u+S*l)/h,E=-P*l+S*u,k=Math.atan2(E,A),_=Math.sqrt(A*A+E*E)/p*(1+f*Math.sin(3*k+m)+f*.6*Math.sin(2*k-m));if(_>3)continue;const R=r*Math.max(0,Math.exp(-.62*Math.pow(_,y))-.02);R<=0||(s[b*Jt+T]+=Math.pow(R,o))}}};for(let a=0;a<74;a++){const i=e(),r=.31*(.5+Math.sin(i*Math.PI)*.8),p=Math.pow(e(),1.7);n(-1.12+i*1.95+t()*r*.7,-.02+i*.72+Math.sin(i*5)*.09+t()*r,.035+p*.165,.045+p*.062+e()*.02)}for(let a=0;a<17;a++){const i=Math.pow(e(),1.5);n(-.58+t()*.42,-1.02+t()*.17,.03+i*.12,.05+i*.06)}for(let a=0;a<30;a++)n((e()*2-1)*1.55,(e()*2-1)*1.35,.015+e()*e()*.07,.035+e()*.03);for(let a=0;a<Lo;a++)s[a]=Math.pow(s[a],1/o);return tn(s,2)}function Jl(e){const t=tn(e,3),s=tn(e,9),o=new Float32Array(Lo);for(let n=0;n<Lo;n++){const a=Math.max(0,t[n]-e[n])*26+Math.max(0,s[n]-e[n])*11;o[n]=1/(1+a)}return o}function Gr(e){for(;;){const t=e.next();if(t.done)return t.value}}const e0=()=>Gr(zr());function*zr(){const e=Kl();yield;const t=tn(e,5),s=tn(e,11),o=Array.from({length:7},()=>new Float32Array(Lo));for(let a=0;a<=gt;a++){a%8===0&&(yield);const i=a/gt*2*vt-vt;for(let r=0;r<=St;r++){const p=r/St*2*Rt-Rt,c=a*Jt+r,d=p/Rt,u=i/vt,l=dn(p*.9+3.1,i*.9+7.7),h=dn(p*2.1+11.3,i*2.3+1.9),m=dn(p*5.2+5.9,i*6.1+4.2),f=dn(p*13+1.3,i*15+9.4),y=-.2+.1*d*d+.07*u*u+.05*d*Math.max(0,d)*(1-u)+.02*l+.006*h,g=p-.16,w=i+.32,M=g*g+w*w,v=Math.exp(-M/.072),b=Math.exp(-M/.34),S=Math.exp(-Math.pow(Math.sqrt(M)-.62,2)/.09),T=y+.052+.002*f+e[c],P=y+.052+.158+.03*b+.42*t[c]+.006*m+.0025*f,A=T+.05,E=P-A,k=.5*(P+A+Math.sqrt(E*E+9e-4)),R=y+.21+.108*(1-.72*v)+.03*b+.2*s[c]+.008*h+.003*m-k-.03,Z=k+.03+.5*(R+Math.sqrt(R*R+6e-4)),z=Z+.185*(1-.6*b*.35-.8*v)+.03*S+.012*h-.1*s[c],oe=z+(.052+.018*d)*(1-.88*v)+.014*l*(1-v)+.002*m;o[5][c]=y,o[4][c]=T,o[3][c]=k,o[2][c]=Z,o[1][c]=z,o[0][c]=Math.max(oe,z+.008),o[6][c]=y-.36-.05*h-.018*m-.03*l}}const n=[];for(const a of o.slice(0,6))yield,n.push(Jl(a));return{surfaces:o,drusen:e,occlusion:n}}const Tn=64,t0=()=>Gr(Wr());function*Wr(){const e=Tn,t=Lr(77),s=new Uint8Array(e*e*e*4),o=new Float32Array(e*e*e);for(let v=0;v<o.length;v++)o[v]=t();const n=v=>Float32Array.from({length:v**3},t),a=8,i=16,r=n(a),p=n(i),c=v=>{const b=new Int32Array(e),S=new Int32Array(e),T=new Float32Array(e);for(let P=0;P<e;P++){const A=P/e*v;b[P]=Math.floor(A),S[P]=(b[P]+1)%v;const E=A-b[P];T[P]=E*E*(3-2*E)}return{a:b,b:S,f:T}},d=c(a),u=c(i),l=(v,b,S,T,P,A)=>{const E=S.f[T],k=S.f[P],_=S.f[A],R=(oe,Y)=>{const pe=(Y*b+oe)*b;return v[pe+S.a[T]]*(1-E)+v[pe+S.b[T]]*E},Z=R(S.a[P],S.a[A])*(1-k)+R(S.b[P],S.a[A])*k,z=R(S.a[P],S.b[A])*(1-k)+R(S.b[P],S.b[A])*k;return Z*(1-_)+z*_},h=6,m=e/h,f=n(h),y=n(h),g=n(h),w=n(h),M=v=>(v+e)%e;for(let v=0,b=0;v<e;v++){yield;const S=Math.floor(v/m);for(let T=0;T<e;T++){const P=Math.floor(T/m);for(let A=0;A<e;A++,b++){const E=Math.floor(A/m);let k=9;for(let R=-1;R<=1;R++){const Z=(S+R+h)%h;for(let z=-1;z<=1;z++){const oe=(P+z+h)%h;for(let Y=-1;Y<=1;Y++){const pe=(E+Y+h)%h,W=(Z*h+oe)*h+pe,be=(E+Y+f[W])*m-A,j=(P+z+y[W])*m-T,he=(S+R+g[W])*m-v,U=(be*be+j*j+he*he)/(.35+.9*w[W]);U<k*m*m&&(k=U/(m*m))}}}const _=b*4;s[_]=o[b]*255,s[_+1]=(l(r,a,d,A,T,v)*.68+l(p,i,u,A,T,v)*.32)*255,s[_+2]=Math.min(1,Math.sqrt(k))*255,s[_+3]=(o[b]*.4+(o[M(A+1)+(T+v*e)*e]+o[M(A-1)+(T+v*e)*e])*.18+(o[A+(M(T+1)+v*e)*e]+o[A+(M(T-1)+v*e)*e])*.12)*255}}}return s}const go=e=>e.toFixed(5),mn=[{name:"ILM / RNFL",color:"#6E4256"},{name:"GCL + IPL",color:"#3E8290"},{name:"INL / OPL",color:"#6E68A8"},{name:"ONL / IS-OS",color:"#5B1C9E"},{name:"RPE",color:"#453A9C"},{name:"Choroid / BG",color:"#4C5A59"}],Oa=e=>`mat3(${e.elements.map(t=>t.toFixed(6)).join(", ")})`,o0=new Cn().set(.59719,.35458,.04823,.076,.90834,.01566,.0284,.13383,.83777),s0=new Cn().set(1.60475,-.53108,-.07367,-.10208,1.10813,-.00605,-.00327,-.07276,1.07602),n0=`
  vec3 display(vec3 c) {
    vec3 o = clamp(${Oa(s0.clone().invert())} * min(c, 0.92), 0.0, 0.94);
    vec3 a = 1.0 - 0.983729 * o;
    vec3 b = 0.0245786 - 0.432951 * o;
    vec3 v = (-b + sqrt(b * b + 4.0 * a * (0.238081 * o + 0.000090537))) / (2.0 * a);
    return max(${Oa(o0.clone().invert())} * v, 0.0) * ${(.6/1.12).toFixed(6)};
  }
`,a0=`
  #ifdef SLAB
    attribute vec3 aBake; // occlusion, unused, 1 = top surface
    varying vec3 vBake;
    varying vec3 vN;
    varying vec3 vVN;
  #endif
  varying vec3 vP;
  varying vec3 vMorphWorldPos;
  varying vec3 vView;
  void main() {
    vP = position;
    #ifdef SECTION
      vP.z = uScan;
      vec4 world = modelMatrix * vec4(position.xy, uScan, 1.0);
    #else
      vec4 world = modelMatrix * vec4(position, 1.0);
    #endif
    vMorphWorldPos = world.xyz;
    #ifdef SLAB
      vBake = aBake;
      vN = normal;
      vVN = normalMatrix * normal;
    #endif
    vec4 mv = viewMatrix * world;
    vView = -mv.xyz;
    gl_Position = projectionMatrix * mv;
  }
`,r0=`
  uniform sampler2D uH0;
  uniform sampler2D uH1;
  uniform sampler3D uNoise;
  uniform vec3 uLabel[6];
  uniform float uWash;
  uniform float uHaze;
  uniform float uBeam;
  uniform float uIndex;
  uniform float uCore;
  uniform float uFade;

  uniform float uMorphAmount;
  uniform float uMorphMode;
  uniform vec3 uMorphCenter;
  uniform float uMorphSpan;
  uniform float uMorphNoiseScale;
  uniform float uMorphEdgeWidth;
  uniform vec3 uMorphEdgeColor;
  uniform vec3 uMorphCoreColor;
  ${on}

  varying vec3 vP;
  varying vec3 vMorphWorldPos;
  varying vec3 vView;
  #ifdef SLAB
    varying vec3 vBake;
    varying vec3 vN;
    varying vec3 vVN;
  #endif

  #ifdef SECTION
    #define VITREOUS 0.30
  #elif defined(SLICE)
    #define VITREOUS 0.45
  #else
    #define VITREOUS 0.80
  #endif
  const vec3 VIOLET = vec3(0.33, 0.24, 0.91);
  const vec3 PEARL = vec3(0.84, 0.82, 0.90);

  float band(float y, float c, float w) {
    float d = (y - c) / w;
    return exp(-d * d);
  }

  ${n0}

  /** Reflectivity of a B-scan at p, a = ILM..ONL top, b = RPE top, Bruch, choroid base, drusen. */
  float oct(vec3 p, vec4 a, vec4 b) {
    float soft = texture(uNoise, vec3(p.x * 2.6, p.y * 3.4, p.z * 2.6)).a;
    float fine = texture(uNoise, vec3(p.x * 4.1 + 0.31, p.y * 5.3, p.z * 4.1)).r;
    float mid = texture(uNoise, vec3(p.x * 0.9, p.y * 1.4, p.z * 0.9)).g - 0.5;
    float col = texture(uNoise, vec3(p.x * 1.55, 0.37, p.z * 1.55)).a - 0.5;
    float wideCol = texture(uNoise, vec3(p.x * 0.7, 0.71, p.z * 0.7)).g - 0.5;
    float y = p.y + mid * 0.012 + (soft - 0.5) * 0.010;

    float ragged = (texture(uNoise, vec3(p.x * 3.3, p.y * 0.9, p.z * 3.3)).a - 0.5) * 0.034;

    float vit = 0.135;
    float rnfl = 0.47 + 0.15 * smoothstep(a.x - 0.016, a.x - 0.004, y);
    float qg = clamp((y - a.z) / max(a.y - a.z, 0.004), 0.0, 1.0);
    float gcl = mix(0.465, 0.41, smoothstep(0.45, 0.75, qg)) + 0.025 * sin(qg * 15.0 + mid * 5.0);
    float qi = clamp((y - a.w) / max(a.z - a.w, 0.004), 0.0, 1.0);
    float inl = mix(0.45, 0.315, smoothstep(0.30, 0.60, qi));

    float up = y + ragged - b.x;
    float calm = 1.0 - smoothstep(0.03, 0.12, b.w) * 0.55;
    float onl = 0.27 + 0.05 * band(up, 0.070, 0.008) * calm;
    onl += 0.36 * band(up, 0.036, 0.012) * calm;
    onl = mix(onl, 0.56, 1.0 - smoothstep(-0.002, 0.018, up));

    float in4 = b.x - y - ragged * 0.7;
    float body = mix(0.90, 0.40 + mid * 0.30, smoothstep(0.038, 0.070, in4));
    float rpe = max(body, 0.52 * band(y, b.y, 0.012));

    float deep = max(b.y - y - ragged * 0.6, 0.0);
    vec3 vq = p + (vec3(mid, texture(uNoise, p.zxy * 0.8).g - 0.5, mid)) * vec3(0.22, 0.16, 0.2);
    float cell = texture(uNoise, vec3(vq.x * 0.50 + 0.2, vq.y * 0.72 + 0.1, vq.z * 0.24)).b;
    float small = texture(uNoise, vec3(vq.x * 1.10, vq.y * 1.50, vq.z * 0.50)).b;
    float vessel = smoothstep(0.22, 0.62, cell + (soft - 0.5) * 0.12);
    float capillary = smoothstep(0.14, 0.50, small + (soft - 0.5) * 0.2);
    float zone = smoothstep(0.03, 0.10, deep) * (1.0 - smoothstep(0.30, 0.44, deep));
    float fall = exp(-max(deep - 0.16, 0.0) * 2.3);
    float cho = 0.43 * fall * mix(1.0, mix(0.50, 1.10, vessel), zone) * mix(1.0, mix(0.80, 1.08, capillary), smoothstep(0.02, 0.06, deep) * (1.0 - smoothstep(0.2, 0.4, deep)));
    cho *= 1.0 + (col * 0.55 + wideCol * 0.7) * smoothstep(0.15, 0.7, deep);
    cho = mix(cho, 0.80, 1.0 - smoothstep(0.0, 0.022, deep));

    float s = 0.0035;
    float v = vit;
    v = mix(v, rnfl, 1.0 - smoothstep(a.x - s, a.x + s, y));
    v = mix(v, gcl, 1.0 - smoothstep(a.y - s * 2.0, a.y + s * 2.0, y));
    v = mix(v, inl, 1.0 - smoothstep(a.z - s * 2.0, a.z + s * 2.0, y));
    v = mix(v, onl, 1.0 - smoothstep(a.w - s * 2.0, a.w + s * 2.0, y));
    v = mix(v, rpe, 1.0 - smoothstep(b.x - s, b.x + s, y));
    v = mix(v, cho, 1.0 - smoothstep(b.y - s * 2.0, b.y + s * 2.0, y));

    v *= 1.0 + col * 0.30 + wideCol * 0.20;
    v *= 0.52 + 0.66 * soft + 0.30 * fine;
    return clamp(v, 0.0, 1.1);
  }

  vec3 tone(float v) {
    return vec3(0.91, 0.90, 1.0) * pow(max(v, 0.0), 2.2);
  }

  void main() {
    float cliff = 0.0;
    if (uMorphAmount > 0.001) {
      if (uMorphAmount >= 0.999) discard;
      float mField = evalMorphField(vMorphWorldPos, uMorphCenter, uMorphSpan, uMorphMode);
      float mDiff = mField + morphNoise3(vMorphWorldPos * uMorphNoiseScale) * 0.24 - mix(-0.26, 1.26, uMorphAmount);
      if (mDiff < 0.0) discard;
      cliff = 1.0 - smoothstep(0.0, max(uMorphEdgeWidth, 0.001), mDiff);
    }

    vec2 uv = (vec2((vP.x + ${go(Rt)}) * ${go(St/(2*Rt))}, (vP.z + ${go(vt)}) * ${go(gt/(2*vt))}) + 0.5) / vec2(${go(St+1)}, ${go(gt+1)});
    vec4 a = texture(uH0, uv);
    vec4 b = texture(uH1, uv);
    #ifdef SLAB
      float v = vBake.z > 0.5 ? 0.45 : oct(vP, a, b); // tops never show the B-scan
    #else
      float v = oct(vP, a, b);
    #endif
    vec3 color = tone(v);
    float alpha = 1.0;

    // Colours sweep diagonally through the volume.
    float front = (vP.x * 0.55 + vP.z * 0.35 - vP.y * 0.5) / 1.9;
    float wash = smoothstep(0.0, 0.28, uWash * 2.6 - 1.3 - front);

    #ifdef SLAB
      #ifndef SECTION
        if (vP.z > uScan + 0.0005) discard;
      #endif
      // Not segmented classes clear away under the colour front.
      if ((uIndex < 0.5 || uIndex > 4.5) && wash > 0.5) discard;

      float top = step(0.5, vBake.z);
      bool back = !gl_FrontFacing;
      if (back && uMorphAmount < 0.001) discard;

      vec3 N = normalize(vN);
      vec3 VN = normalize(vVN);
      vec3 V = normalize(vView);
      if (back) { N = -N; VN = -VN; }

      // Headlight like the app's viewer, slightly high and left.
      vec3 HL = normalize(vec3(-0.32, 0.62, 0.72));
      float diff = max(dot(VN, HL), 0.0);

      // Grey: the cut faces are the B-scan itself; the top is its en-face skin.
      vec3 grey = color;
      if (top > 0.5) {
        float en = texture(uNoise, vec3(vP.x * 0.55, 0.13, vP.z * 3.2)).a - 0.5;
        float en2 = texture(uNoise, vec3(vP.x * 2.3, 0.53, vP.z * 2.3)).a - 0.5;
        float line = smoothstep(0.80, 0.98, abs(sin(vP.z * 41.0 + en * 2.0))) ;
        float g = 0.50 + en * 0.16 + en2 * 0.20 - line * 0.02;
        grey = tone(g * (0.52 + 0.58 * diff) * mix(0.72, 1.0, vBake.x));
      }

      vec3 label = uLabel[int(uIndex + 0.5)];
      vec3 seg;
      if (top > 0.5) {
        float light = 0.14 + 1.0 * diff * diff;
        float ao = mix(1.0, vBake.x, 0.85);
        // Voxel terraces, as the label volume shows them.
        float jitter = texture(uNoise, vec3(vP.x * 1.1, 0.4, vP.z * 1.1)).a - 0.5;
        float q = (vP.y + jitter * 0.0042) / 0.0088;
        float fw = fwidth(q);
        float d = 0.5 - abs(fract(q) - 0.5);
        float ln = (1.0 - smoothstep(0.35, 1.25, d / max(fw, 0.0001))) * (1.0 - smoothstep(0.22, 0.60, fw));
        float slope = length(N.xz);
        vec3 lightObj = normalize(vec3(-0.25, 0.0, 1.0));
        float facing = dot(N.xz / max(slope, 0.001), lightObj.xz);
        float strength = smoothstep(0.004, 0.05, slope);
        seg = label * light * ao;
        seg *= 1.0 + ln * strength * (facing > 0.0 ? 0.55 * facing + 0.12 : 0.50 * facing - 0.10);
      } else {
        float face = 0.42 + 0.72 * max(dot(VN, normalize(vec3(-0.05, 0.25, 1.0))), 0.0);
        float terr = 1.0 + 0.10 * (texture(uNoise, vec3(vP.x * 0.35, vP.y * 5.0, vP.z * 0.35)).a - 0.5);
        seg = label * face * terr * (0.80 + 0.75 * v);
      }
      color = uIndex < 0.5 || uIndex > 4.5 ? grey : mix(grey, seg, wash);
      if (back) color *= 0.25;

      // The deep choroid is only signal fading out, so it stays see-through while grey.
      if (uIndex > 4.5) alpha = mix(smoothstep(0.03, 0.20, v), 1.0, wash);
      alpha *= uFade;

      // Freshly reconstructed tissue still carries the light of the scan plane.
      float fresh = exp(-(uScan - vP.z) * 9.0) * uBeam;
      color += VIOLET * fresh * (0.10 + 0.35 * v);
    #else
      float inside = step(b.z, vP.y) * step(vP.y, a.x);
      #ifdef SECTION
        if (inside > 0.5 && uCore < 0.5) discard;
      #endif
      #ifdef SLICE
        if (vP.z < uScan + 0.002) discard;
      #endif
      #ifdef WALL
        if (vP.z > uScan) discard;
      #endif
      if (vP.y < b.z && !gl_FrontFacing) discard;

      alpha = vP.y > a.x ? VITREOUS * smoothstep(0.07, 0.17, v) : smoothstep(0.03, 0.20, v);
      float edge = smoothstep(0.0, 0.05, ${go(qs)} - vP.y) * smoothstep(0.0, 0.35, vP.y - ${go($s)});
      alpha *= edge * (inside > 0.5 ? 1.0 : uHaze * (1.0 - smoothstep(0.3, 0.6, wash)));

      #ifdef SECTION
        // The moving scan plane: a thin frame, and light where it cuts tissue.
        float ex = ${go(Rt)} - abs(vP.x);
        float ey = min(${go(qs)} - vP.y, vP.y - ${go($s)});
        float px = fwidth(vP.x) + fwidth(vP.y);
        float frame = 1.0 - smoothstep(0.6, 1.8, min(ex, ey) / px);
        float glow = exp(-min(ex, ey) * 26.0) * 0.16;
        float cut = band(vP.y, a.x, 0.010) + 0.6 * band(vP.y, b.x, 0.012);
        vec3 beam = mix(VIOLET, PEARL, 0.55) * (frame * 0.9 + cut * 0.55) + VIOLET * (glow + 0.035);
        color = color * alpha + beam * uBeam;
        alpha = clamp(alpha + (frame + glow + 0.05 + cut * 0.4) * uBeam, 0.0, 1.0);
        color /= max(alpha, 0.001);
      #endif
      if (alpha < 0.004) discard;
    #endif

    color = display(color);
    color += mix(uMorphEdgeColor, uMorphCoreColor, cliff * cliff) * cliff * 1.3;
    gl_FragColor = vec4(color, alpha);
  }
`;function Ds(e,t,s,o={}){return new ut({name:`Retina_${e}`,defines:{[e]:1},uniforms:{...s,...t,uIndex:{value:0},uFade:{value:1},uCore:{value:1},...o},vertexShader:`uniform float uScan;
${a0}`,fragmentShader:`uniform float uScan;
${r0}`,transparent:!0,side:rs,depthWrite:e==="SLAB"})}const Ls=ht[1],Gs=ht[2],i0=.34,l0=.53,Ua=.392,c0=.478,Va=25,Jo=4,h0=[0,1.05,.69,.36,0,0],es=[.08,.24],Wo=[.26,.35],Ha=[0,.35,.365,.38,0,0],Xa=[Wo[1],.58,.65,.72,9,Wo[1]],u0=.06,p0=.22,d0=[{t:0,yaw:.84,pitch:.18,scale:.84,x:.92,y:.4},{t:.16,yaw:.72,pitch:.24,scale:.84,x:.92,y:.4},{t:.26,yaw:.55,pitch:.31,scale:.84,x:.92,y:.42},{t:.36,yaw:.5,pitch:.32,scale:.82,x:.86,y:.34},{t:.48,yaw:.48,pitch:.31,scale:.82,x:.74,y:.06},{t:.6,yaw:.48,pitch:.32,scale:.82,x:.72,y:.08},{t:.74,yaw:.48,pitch:.35,scale:.88,x:.66,y:.36},{t:.88,yaw:.5,pitch:.36,scale:1,x:.6,y:.56},{t:1,yaw:.52,pitch:.36,scale:1.06,x:.62,y:.64}],m0=[{t:0,yaw:.84,pitch:.18,scale:.5,x:0,y:.76},{t:.16,yaw:.72,pitch:.24,scale:.5,x:0,y:.76},{t:.26,yaw:.55,pitch:.31,scale:.5,x:0,y:.8},{t:.36,yaw:.5,pitch:.33,scale:.47,x:-.08,y:.76},{t:.48,yaw:.48,pitch:.33,scale:.4,x:-.35,y:.52},{t:.6,yaw:.48,pitch:.35,scale:.4,x:-.35,y:.54},{t:.74,yaw:.48,pitch:.38,scale:.45,x:-.32,y:.7},{t:.88,yaw:.5,pitch:.4,scale:.53,x:0,y:.78},{t:1,yaw:.52,pitch:.4,scale:.55,x:0,y:.8}],f0=["yaw","pitch","scale","x","y"];function v0(e,t,s){let o=0;for(;o<e.length-2&&t>e[o+1].t;)o++;const n=e[o],a=e[o+1],i=e[Math.max(0,o-1)],r=e[Math.min(e.length-1,o+2)],p=a.t-n.t,c=Te((t-n.t)/p),d=c*c,u=d*c;for(const l of f0){const h=i===n?0:(a[l]-i[l])/(a.t-i.t)*p,m=r===a?0:(r[l]-n[l])/(r.t-n.t)*p;s[l]=n[l]*(2*u-3*d+1)+h*(u-2*d+c)+a[l]*(3*d-2*u)+m*(u-d)}}class Xs{constructor(){X(this,"position",[]);X(this,"normal",[]);X(this,"index",[])}add(t,s,o,n,a,i){const r=t==="x"?St:gt;let p=-1;for(let c=0;c<=r;c+=n){const d=t==="x"?c:s,u=t==="x"?s:c,l=u*Jt+d,h=d/St*2*Rt-Rt,m=u/gt*2*vt-vt,f=this.position.length/3,y=a(l,h,m);this.position.push(h,y,m,h,Math.max(y,i(l,h,m)),m);for(let g=0;g<2;g++)this.normal.push(t==="x"?0:o,0,t==="x"?o:0);p>=0&&((t==="x"?o>0:o<0)?this.index.push(p,f,p+1,p+1,f,f+1):this.index.push(p,p+1,f,f,p+1,f+1)),p=f}}build(){const t=new ro;return t.setAttribute("position",new is(this.position,3)),t.setAttribute("normal",new is(this.normal,3)),t.setIndex(this.index),t}}function g0(e,t,s,o){const n=St/o+1,a=gt/o+1,i=new Xs,r=v=>t[v],p=v=>e[v];i.add("x",gt,1,o,r,p),i.add("x",0,-1,o,r,p),i.add("z",0,-1,o,r,p),i.add("z",St,1,o,r,p);const c=i.position.length/3,d=n*a+c,u=new Float32Array(d*3),l=new Float32Array(d*3),h=new Float32Array(d*3),m=new Uint32Array((n-1)*(a-1)*6+i.index.length),f=2*Rt/St,y=2*vt/gt;let g=0;for(let v=0;v<=gt;v+=o)for(let b=0;b<=St;b+=o,g++){const S=v*Jt+b,T=Math.max(0,b-o),P=Math.min(St,b+o),A=Math.max(0,v-o),E=Math.min(gt,v+o),k=(e[v*Jt+P]-e[v*Jt+T])/((P-T)*f),_=(e[E*Jt+b]-e[A*Jt+b])/((E-A)*y),R=1/Math.hypot(k,1,_);u[g*3]=b*f-Rt,u[g*3+1]=e[S],u[g*3+2]=v*y-vt,l[g*3]=-k*R,l[g*3+1]=R,l[g*3+2]=-_*R,h[g*3]=s[S],h[g*3+1]=1,h[g*3+2]=1}u.set(i.position,g*3),l.set(i.normal,g*3);let w=0;for(let v=0;v<a-1;v++)for(let b=0;b<n-1;b++){const S=v*n+b;m[w++]=S,m[w++]=S+n,m[w++]=S+1,m[w++]=S+1,m[w++]=S+n,m[w++]=S+n+1}for(const v of i.index)m[w++]=v+g;const M=new ro;return M.setAttribute("position",new Qe(u,3)),M.setAttribute("normal",new Qe(l,3)),M.setAttribute("aBake",new Qe(h,3)),M.setIndex(new Qe(m,1)),M}function Ya(e){const t=new Uint16Array(Lo*4);for(let o=0;o<4;o++){const n=e[o];for(let a=0;a<Lo;a++)t[a*4+o]=bi.toHalfFloat(n[a])}const s=new Ar(t,St+1,gt+1,Cr,Cs);return s.minFilter=Zo,s.magFilter=Zo,s.needsUpdate=!0,s}function M0(e,t){const s=document.createElement("canvas");s.width=512,s.height=64;const o=new qo(s);o.colorSpace=hs;const n=new Pr({map:o,transparent:!0,depthTest:!1,depthWrite:!1,opacity:0,fog:!1,sizeAttenuation:!1}),a=new xr(n);a.center.set(0,.5),a.renderOrder=20,a.userData.skipMorphSample=!0;const i=()=>{const r=s.getContext("2d");r&&(r.clearRect(0,0,512,64),r.strokeStyle=t,r.lineWidth=3,r.beginPath(),r.moveTo(4,32),r.lineTo(56,32),r.stroke(),r.font="500 30px 'JetBrains Mono', ui-monospace, Menlo, monospace",r.textBaseline="middle",r.fillStyle="#D9D5EC",r.fillText(e,74,34),o.needsUpdate=!0)};return i(),{sprite:a,draw:i,dispose:()=>{o.dispose(),n.dispose()}}}function y0(e,t={}){const s=performance.now(),o=t.morph!==!1;let n=t.labels!==!1;const a=window.innerWidth<768||window.matchMedia("(pointer: coarse)").matches,i=t.field??e0(),r=i.surfaces,p=Ya([r[0],r[1],r[2],r[3]]),c=Ya([r[4],r[5],r[6],i.drusen]),d=new wi(t.noise??t0(),Tn,Tn,Tn);d.wrapS=d.wrapT=d.wrapR=cs,d.minFilter=Bn,d.magFilter=Zo,d.generateMipmaps=!0,d.needsUpdate=!0;const u=new Ne;u.name="OctVolumeAssembly";const l=new Ne;l.name="OctVolumeRoot",u.add(l);const h=Do({mode:Ls.modeB,span:2.65,noiseScale:.95,edgeWidth:.04,direction:-1}),m={uH0:{value:p},uH1:{value:c},uNoise:{value:d},uLabel:{value:mn.map(V=>new I(V.color))},uScan:{value:vt},uWash:{value:0},uHaze:{value:1},uBeam:{value:1}},f=[],y=[],g=(V,D,me,se,de)=>{const K=new F(D,me);return K.name=V,K.renderOrder=se,K.frustumCulled=!1,de>0?K.userData.morphSampleWeight=de:K.userData.skipMorphSample=!0,f.push(D),y.push(me),l.add(K),K},w=mn.map((V,D)=>{const me=D===Jo?a?2:1:a?3:2,se=g0(r[D],r[D+1],i.occlusion[D],me),de=Ds("SLAB",m,h,{uIndex:{value:D}});return g(`oct_layer_${V.name}`,se,de,2+D,D===Jo?3:1)}),M=new Xs,v=new Xs,b=()=>qs,S=()=>$s,T=V=>r[0][V],P=V=>r[6][V];M.add("x",0,-1,6,T,b),M.add("z",0,-1,6,T,b),M.add("z",St,1,6,T,b),v.add("z",0,-1,6,S,P),v.add("z",St,1,6,S,P);const A=Ds("WALL",m,h),E=g("oct_vitreous",M.build(),A,1,0),k=g("oct_signal_tail",v.build(),A,9,0),_=new ao(2*Rt,qs-$s);_.translate(0,(qs+$s)/2,0);const R=Ds("SECTION",m,h),Z=g("oct_scan_plane",_,R,10,0),z=new Xs,oe=new Xs;for(let V=0;V<Va;V++){const D=Math.round(V/(Va-1)*gt);oe.add("x",D,1,4,T,b),oe.add("x",D,1,4,S,P),z.add("x",D,1,4,P,T)}const Y=Ds("SLICE",m,h);Y.depthWrite=!0;const pe=Ds("SLICE",m,h),W=g("oct_sparse_slices",z.build(),Y,11,3),be=g("oct_sparse_haze",oe.build(),pe,12,0),j=M0(mn[Jo].name,mn[Jo].color);u.add(j.sprite);let he=!1;document.fonts&&document.fonts.load("500 30px 'JetBrains Mono'").then(()=>{he||j.draw()});const U={t:0,yaw:0,pitch:0,scale:1,x:0,y:0},N=new G,Q=performance.now()-s;function J(V,D,me,se){if(u.visible=V>=i0&&V<=l0,!u.visible)return;let de=0;if(o)if(V<Gs.pStart){const ae=Te((V-Ls.pStart)/(Ls.pEnd-Ls.pStart));de=1-io(ae).assembleB,h.uMorphMode.value=Ls.modeB}else{const ae=Te((V-Gs.pStart)/(Gs.pEnd-Gs.pStart));de=io(ae).dissolveA,h.uMorphMode.value=Gs.modeA}h.uMorphAmount.value=de;const K=de<.999,$=Te((V-Ua)/(c0-Ua)),ne=Te(($-es[0])/(es[1]-es[0])),ee=ke(0,1,ne)*.4+ne*.6,Ee=ee>0,ye=ee>=1,Ce=-vt+2*vt*ee;m.uScan.value=ye?vt+8e-4:Ce,m.uBeam.value=ke(es[0]-.03,es[0],$)*(1-ke(es[1]-.005,es[1]+.02,$));const Ke=Te(($-Wo[0])/(Wo[1]-Wo[0]));if(m.uWash.value=ke(0,1,Ke)*.75+Ke*.25,m.uHaze.value=1-ke(Wo[0]+.01,Wo[1],$),v0(se?m0:d0,$,U),!se){const ae=Te((1.6-window.innerWidth/window.innerHeight)/.27);U.scale*=1-.24*ae,U.x-=.16*ae,U.y+=.16*ae}const nt=ps(V);u.scale.setScalar(U.scale),u.position.set(U.x,U.y,0),l.rotation.set(U.pitch-me.smoothY*.07*nt,U.yaw+me.smoothX*.12*nt,0),h.uMorphCenter.value.copy(u.position);for(let ae=0;ae<w.length;ae++){const xe=ae>=1&&ae<=Jo,_e=ae===Jo||!xe?0:ke(Ha[ae],Ha[ae]+.12,$),Ze=xe?Te(($-Xa[ae])/u0):0,fe=w[ae].material;if(w[ae].visible=K&&Ee&&(xe?Ze<1:$<Xa[ae]),w[ae].position.y=h0[ae]*_e+p0*Ze*Ze,w[ae].renderOrder=Ze>0?15:2+ae,fe.depthWrite=Ze===0,fe.uniforms.uFade.value=1-ke(0,1,Ze),ae!==Jo)continue;const je=n&&K&&xe?ke(.45,.49,$)*(1-ke(.84,.88,$)):0,{sprite:Oe}=j;if(Oe.visible=je>.01,Oe.visible){const at=Lo-1;N.set(Rt,(r[ae][at]+r[ae+1][at])*.5+w[ae].position.y,vt),N.applyEuler(l.rotation),Oe.position.copy(N),Oe.material.opacity=je*.9;const re=se?.19:.2;Oe.scale.set(re/U.scale,re/8/U.scale,1)}}const Me=K&&m.uHaze.value>.005;E.visible=Me&&Ee,k.visible=Me&&Ee,Z.visible=Me&&Ee,R.uniforms.uCore.value=$<Wo[0]?1:0,W.visible=K&&!ye,be.visible=K&&!ye}return{group:u,update:J,buildMs:Q,setLabelsVisible(V){n=V},dispose(){he=!0;for(const V of f)V.dispose();for(const V of new Set(y))V.dispose();j.dispose(),p.dispose(),c.dispose(),d.dispose()}}}const qa=[206,261,319,205,233,149,94,192,210,210,204,126,147,217,141,135,186,182,137,68,165,185,203,211,237,257,245,286,362,348,347,346,349,328,382,413,441,485,540,496,464,407,401,352,341,331,260,304,298,247,261,285,217,102,82,107,115,161,123,117,91,72,83,112,83,0,63,111,153,212,208,157,181,129,192,231,266,287,262,280,300,373,273,319,410,542,561,498,494,516,547,465,534,478,470,540,461,432,375,349,325,390,288,395,405,450,523,592,715,597,684,734,726,722,750,653,712,759,739,709,671,673,583,583,591,484,447,507,491,507,479,312,295,237,203,311,344,369,296,308,332,376,422,437,434,479,508,587,632,585,632,694,709,766,918,999,925,895,750,748,726,800,820,819,930,943,772,740,779,742,684,601,697,695,735,754,761,766,775,712,733,776,797,767,851,794,785,672,789,674,624,647,790,726,698,659,670,608,633,709,698,734,854,712,596,675,747,698,669,826,726,767,746,722,726,581,574,596,577,502,536,580,550,547,582,576,605,658,591,616,555,537,632,743,797,851,839,852,866,885,926],Co=Math.PI*2,wo=3,Yn=36,qn=18,ms=6,$a=28,Za=6,ja=.013,Wt=1.32,fn=.68,Zs=[1.24,1.58,2.2],Or=[[.42,0,.28],[-.58,1.05,-.34],[.26,-.85,.68]],Qa=[.58,-.41,.29],vn=88,js=[0,Co/3,2*Co/3],w0=.34,Ka=.24,Ja=-.14,b0="onlychuds-crystal-fresnel-morph-v1";function S0(e){const t=e.index?e.toNonIndexed():e.clone();t.getAttribute("normal")||t.computeVertexNormals();const s=t.getAttribute("position");t.getAttribute("uv")||t.setAttribute("uv",new Qe(new Float32Array(s.count*2),2));for(const o of Object.keys(t.attributes))o!=="position"&&o!=="normal"&&o!=="uv"&&t.deleteAttribute(o);return e.dispose(),t}function ua(e){const t=e.map(o=>S0(o)),s=so(t,!1);for(const o of t)o.dispose();if(!s)throw new Error("OnlyChudsCoreAssembly: mergeGeometries returned null");return s}function T0(e){const t=[new G(e,0,0),new G(-e,0,0),new G(0,e,0),new G(0,-e,0),new G(0,0,e),new G(0,0,-e)],s=[[2,0],[2,1],[2,4],[2,5],[3,0],[3,1],[3,4],[3,5],[0,4],[4,1],[1,5],[5,0]],o=new G(0,1,0),n=new G,a=new G,i=new Rs,r=[];for(let c=0;c<s.length;c++){const[d,u]=s[c],l=t[d],h=t[u];n.subVectors(h,l);const m=n.length();n.normalize(),a.addVectors(l,h).multiplyScalar(.5),i.setFromUnitVectors(o,n);const f=new Ut(.022,.022,m*.94,6,1,!1);f.applyQuaternion(i),f.translate(a.x,a.y,a.z),r.push(f)}const p=[new x(.002,-.022),new x(.068,-.022),new x(.074,-.008),new x(.056,.022),new x(.036,.038),new x(.002,.038)];for(let c=0;c<t.length;c++){const d=t[c];n.copy(d).normalize(),i.setFromUnitVectors(o,n);const u=new no(p,6);u.applyQuaternion(i),u.translate(d.x,d.y,d.z),r.push(u)}return ua(r)}function P0(){const e=new Pt;e.moveTo(-.56,.14),e.lineTo(-.34,.19),e.lineTo(-.18,.08),e.lineTo(.18,.08),e.lineTo(.34,.19),e.lineTo(.56,.14),e.lineTo(.5,-.06),e.lineTo(.24,-.18),e.lineTo(0,-.21),e.lineTo(-.24,-.18),e.lineTo(-.5,-.06),e.closePath();const t={depth:.56,bevelEnabled:!0,bevelThickness:.05,bevelSize:.03,bevelSegments:2,curveSegments:1},s=new qe(e,t);return s.center(),s.rotateX(-Math.PI*.5),s.computeVertexNormals(),s}function x0(){const e=[],t=new Pt;t.moveTo(-.075,-.235),t.lineTo(.075,-.235),t.lineTo(.058,.245),t.lineTo(-.058,.245),t.closePath();const s=new qe(t,{depth:.66,bevelEnabled:!0,bevelThickness:.015,bevelSize:.012,bevelSegments:1});s.center(),s.rotateX(-Math.PI*.5),s.translate(0,0,.04),e.push(s);for(const o of[-1,1]){const n=new Tt(.11,.14,.34);n.translate(o*.33,0,.01),e.push(n);const a=new Tt(.24,.045,.24);a.rotateZ(o*-.18),a.translate(o*.21,.31,.03),e.push(a);const i=new Tt(.24,.045,.24);i.rotateZ(o*.18),i.translate(o*.21,-.31,.03),e.push(i)}return ua(e)}function A0(){const e=new An(.135,0);return e.scale(.88,1.48,.72),e.translate(0,0,-.095),e.computeVertexNormals(),e}function C0(){const e=[new x(1.86,-.038),new x(1.885,-.056),new x(2.035,-.056),new x(2.06,-.034),new x(2.06,-.012),new x(2.035,-.008),new x(2.035,.008),new x(2.06,.012),new x(2.06,.034),new x(2.035,.056),new x(1.885,.056),new x(1.86,.038),new x(1.86,-.038)],t=104*Math.PI/180,s=16*Math.PI/180,o=[];for(let n=0;n<3;n++){const a=n*(Co/3)+s*.5,i=new no(e,28,a,t);o.push(i)}return ua(o)}function I0(){const e=new Pt;e.moveTo(-.011,-.058),e.lineTo(.011,-.058),e.lineTo(.016,.035),e.lineTo(0,.068),e.lineTo(-.016,.035),e.closePath();const t=new qe(e,{depth:.044,bevelEnabled:!0,bevelThickness:.006,bevelSize:.004,bevelSegments:1});return t.center(),t.rotateX(-Math.PI*.5),t.computeVertexNormals(),t}function E0(){const e=[];for(let s=0;s<wo;s++){const o=(s+1)%wo,n=js[s],a=js[o],i=n+Math.PI/3,r=new G(Math.sin(n)*Wt,0,Math.cos(n)*Wt),p=new G(Math.sin(a)*Wt,0,Math.cos(a)*Wt),c=s===1?-.34:.34,d=new G(Math.sin(n+.65)*(Wt*1.12),c*.72,Math.cos(n+.65)*(Wt*1.12)),u=new G(Math.sin(i+.4)*(Wt*1.12),c*.72,Math.cos(i+.4)*(Wt*1.12)),l=new ls([r,d,u,p]),h=new $o(l,$a,ja,Za,!1),m=h.toNonIndexed();h.dispose();const f=m.getAttribute("position").count,y=new Float32Array(f);y.fill(s),m.setAttribute("aArcId",new Qe(y,1)),e.push(m)}for(let s=0;s<wo;s++){const o=js[s],n=Math.sin(o),a=Math.cos(o),i=new G(n*Wt,0,a*Wt),r=new G(n*(Wt*.76),.14*(s-1),a*(Wt*.76)),p=new G(n*(fn*1.06),.05*(s-1),a*(fn*1.06)),c=new G(n*fn,0,a*fn),d=new ls([i,r,p,c]),u=new $o(d,$a,ja,Za,!1),l=u.toNonIndexed();u.dispose();const h=l.getAttribute("position").count,m=new Float32Array(h);m.fill(3+s),l.setAttribute("aArcId",new Qe(m,1)),e.push(l)}const t=so(e,!1);for(const s of e)s.dispose();if(!t)throw new Error("OnlyChudsCoreAssembly: signal arcs mergeGeometries failed");return t}function R0(){const e=Zs.length*vn*2,t=new Float32Array(e*3),s=new Rr,o=new Rs,n=new G,a=new G;let i=0;for(let p=0;p<Zs.length;p++){const c=Zs[p],[d,u,l]=Or[p];s.set(d,u,l,"YXZ"),o.setFromEuler(s);for(let h=0;h<vn;h++){const m=h/vn*Co,f=(h+1)/vn*Co;n.set(Math.cos(m)*c,0,Math.sin(m)*c).applyQuaternion(o),a.set(Math.cos(f)*c,0,Math.sin(f)*c).applyQuaternion(o),t[i++]=n.x,t[i++]=n.y,t[i++]=n.z,t[i++]=a.x,t[i++]=a.y,t[i++]=a.z}}const r=new ro;return r.setAttribute("position",new Qe(t,3)),r}function N0(e,t,s){e.customProgramCacheKey=()=>b0,e.onBeforeCompile=o=>{o.uniforms.uMorphAmount=t.uMorphAmount,o.uniforms.uMorphMode=t.uMorphMode,o.uniforms.uMorphCenter=t.uMorphCenter,o.uniforms.uMorphSpan=t.uMorphSpan,o.uniforms.uMorphNoiseScale=t.uMorphNoiseScale,o.uniforms.uMorphEdgeWidth=t.uMorphEdgeWidth,o.uniforms.uMorphEdgeColor=t.uMorphEdgeColor,o.uniforms.uMorphCoreColor=t.uMorphCoreColor,o.uniforms.uMorphPeelAmp=t.uMorphPeelAmp,o.uniforms.uMorphSwirlAmp=t.uMorphSwirlAmp,o.uniforms.uMorphPeelBand=t.uMorphPeelBand,o.uniforms.uMorphDirection=t.uMorphDirection,o.uniforms.uCrystalPulse=s;const n=`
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
${on}
`;o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
${n}`).replace("#include <beginnormal_vertex>",`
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
${n}`).replace("#include <clipping_planes_fragment>",`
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
`)},e.needsUpdate=!0}const er=1.64,k0=.46,B0=Co*.93;function _0(){const e=qa.length,t=new Float32Array(e*6),s=new Float32Array(e*6),o=[];for(let a=0;a<e;a++){const i=a/(e-1),r=i*B0,p=Math.sin(r)*er,c=Math.cos(r)*er,d=.05+qa[a]/999*k0;t.set([p,0,c,p,d,c],a*6),s.set([i,0,d,i,1,d],a*6),a>0&&o.push(a*2-2,a*2,a*2-1,a*2-1,a*2,a*2+1)}const n=new ro;return n.setAttribute("position",new Qe(t,3)),n.setAttribute("aBand",new Qe(s,3)),n.setIndex(o),n}function F0(e){const t=[],s=[],o=O=>(t.push(O),O),n=O=>(s.push(O),O),a=ht[3],i=ht[4],r=Do({mode:a.modeB,span:2.6,noiseScale:.95,edgeWidth:.04,edgeColor:"#9B87F5",coreColor:"#ECEAF4",peelAmp:.13,swirlAmp:.085,peelBand:.18,direction:-1}),p=Do({mode:a.modeB,span:2.6,noiseScale:.95,edgeWidth:.04,edgeColor:"#9B87F5",coreColor:"#ECEAF4",peelAmp:.06,swirlAmp:.04,peelBand:.14,direction:-1}),c={value:0},d=new Ne;d.name="OnlyChudsCoreAssembly",d.visible=!0;const u=new Ne;u.name="OnlyChudsPivot",d.add(u);const l=new Ne;l.name="OnlyChudsTriad",u.add(l);const h=new Ne;h.name="OnlyChudsEquatorialRing",h.rotation.set(Ka,0,Ja),u.add(h);const m=o(new An(.7,0));m.computeVertexNormals();const f=n(new Io({color:3812218,emissive:new I("#5B43C4"),emissiveIntensity:.26,roughness:.09,metalness:.14,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:2,opacity:.78,transparent:!0,depthWrite:!1,side:Si}));N0(f,r,c);const y=new F(m,f);y.name="ConsensusCrystalOctahedron",y.renderOrder=2,y.userData.morphSampleWeight=1.6,u.add(y);const g=o(T0(.745)),w=n(Se(new te({color:2104885,metalness:.92,roughness:.28,normalMap:e.brushedNormal,normalScale:new x(.18,.18),roughnessMap:e.brushedRoughness,envMapIntensity:1.75}),r)),M=new F(g,w);M.name="MachinedExoCage",M.userData.morphSampleWeight=2,u.add(M);const v=o(new Ti(.24,0));v.computeVertexNormals();const b=n(Se(new te({color:new I("#C4B5FD"),emissive:new I("#9B87F5"),emissiveIntensity:.85,metalness:.28,roughness:.16}),r)),S=new F(v,b);S.name="DecisionSeedCore",S.renderOrder=1,u.add(S);const T=o(P0()),P=n(Se(new te({color:3881313,metalness:.9,roughness:.28,normalMap:e.brushedNormal,normalScale:new x(.16,.16),roughnessMap:e.brushedRoughness,envMapIntensity:1.75}),r)),A=new lt(T,P,wo);A.name="TriadPodCowlings",A.userData.morphSampleWeight=2.2,l.add(A);const E=o(x0()),k=n(Se(new te({color:11841743,metalness:.94,roughness:.2,normalMap:e.brushedNormal,normalScale:new x(.12,.12),envMapIntensity:1.9}),r)),_=new lt(E,k,wo);_.name="TriadPodClasps",_.userData.morphSampleWeight=1.8,l.add(_);const R=o(A0()),Z=n(Se(new te({color:16777215,emissive:new I("#6E56CF"),emissiveIntensity:.85,metalness:.2,roughness:.15}),r)),z=new lt(R,Z,wo);z.name="TriadPodOpticalCores";const oe=o(E0()),Y={uTime:{value:0},uPodRadius:{value:1.46},uRefRadius:{value:Wt},uNodeWeights:{value:new G(.45,.45,.45)},uConsensusLock:{value:0},uMorphAmount:r.uMorphAmount,uMorphMode:r.uMorphMode,uMorphCenter:r.uMorphCenter,uMorphSpan:r.uMorphSpan,uMorphNoiseScale:r.uMorphNoiseScale,uMorphEdgeColor:r.uMorphEdgeColor,uMorphCoreColor:r.uMorphCoreColor},pe=n(new ut({uniforms:Y,transparent:!0,depthWrite:!1,blending:Qt,vertexShader:`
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

${on}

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
`})),W=new F(oe,pe);W.name="ConsensusSignalArcs",W.renderOrder=3,W.userData.skipMorphSample=!0,W.userData.skipSurfaceSample=!0,l.add(W);const be=o(C0()),j=n(Se(new te({color:1973556,metalness:.92,roughness:.28,normalMap:e.brushedNormal,normalScale:new x(.16,.16),roughnessMap:e.brushedRoughness,envMapIntensity:1.75}),r)),he=new F(be,j);he.name="SplitEquatorialRing",he.userData.morphSampleWeight=1.8,h.add(he);const U=o(I0()),N=n(Se(new te({color:16777215,metalness:.9,roughness:.24,emissive:new I("#6E56CF"),emissiveIntensity:.32}),p)),Q=new lt(U,N,Yn);Q.name="EquatorialVernierTicks",h.add(Q);const J=o(new An(.055,0));J.scale(.65,1.85,.65),J.rotateX(Math.PI*.5),J.computeVertexNormals();const V=n(Se(new Io({color:16777215,metalness:.86,roughness:.18,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.9,emissive:new I("#6E56CF"),emissiveIntensity:.24}),r)),D=new lt(J,V,qn);D.name="AgentMicroSatellites",u.add(D);const me=o(R0()),se=n(new Ir({color:new I("#6E56CF"),opacity:.16,transparent:!0,depthWrite:!1})),de=new Er(me,se);de.name="KeplerianOrbitHairlines",de.userData.skipMorphSample=!0,de.userData.skipSurfaceSample=!0,u.add(de);const K={uReveal:{value:0},uOpacity:{value:0}},$=new F(o(_0()),n(new ut({name:"OnlyChudsPriceBand",uniforms:K,vertexShader:`
          attribute vec3 aBand;
          varying vec3 vBand;
          void main() {
            vBand = aBand;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,fragmentShader:`
          uniform float uReveal;
          uniform float uOpacity;
          varying vec3 vBand;
          void main() {
            if (vBand.x > uReveal) discard;
            float below = (1.0 - vBand.y) * vBand.z;
            float px = max(fwidth(below), 0.0001);
            float line = 1.0 - smoothstep(0.012, 0.012 + px * 1.5, below);
            float head = exp(-(uReveal - vBand.x) * 60.0) * step(uReveal, 0.999);
            float fill = 0.05 + 0.24 * vBand.y * vBand.y;
            vec3 color = mix(vec3(0.27, 0.19, 0.72), vec3(0.80, 0.74, 1.0), line);
            gl_FragColor = vec4(color * (1.0 + head * 0.5), (max(line * 0.95, fill) + head * 0.25) * uOpacity);
          }
        `,transparent:!0,depthWrite:!1,side:rs})));$.name="AluminiumPriceBand",$.userData.skipMorphSample=!0,$.userData.skipSurfaceSample=!0,$.renderOrder=6,h.add($),l.add(z);const ne=new Fo,ee=new G,Ee=new G,ye=new Rs,Ce=new G(1,1,1),Ke=new I,nt=new Rr,Me=new Fo,ae=new G,xe=new G(0,1,0),_e=Or.map(([O,ve,we])=>(nt.set(O,ve,we,"YXZ"),new Rs().setFromEuler(nt))),Ze=new I("#3B3166"),fe=new I("#9B87F5"),Ie=new I("#C4B5FD"),je=new I("#ECEAF4"),Oe=new I("#4B4670"),at=new I("#8A79D6"),re=new I("#C4B5FD"),Mt=new I("#342F5C"),ue=new I("#9B87F5"),Ue=new I("#ECEAF4"),H=new Float32Array([.35,.35,.35]),Ae=new Float32Array([.35,.35,.35]);let Je=-1;for(let O=0;O<wo;O++){const ve=js[O];ee.set(Math.sin(ve)*Wt,0,Math.cos(ve)*Wt),Ee.set(0,0,0),Me.lookAt(ee,Ee,xe),ye.setFromRotationMatrix(Me),Ce.set(1,1,1),ne.compose(ee,ye,Ce),A.setMatrixAt(O,ne),_.setMatrixAt(O,ne),z.setMatrixAt(O,ne),Ke.copy(fe),z.setColorAt(O,Ke)}A.instanceMatrix.needsUpdate=!0,_.instanceMatrix.needsUpdate=!0,z.instanceMatrix.needsUpdate=!0,z.instanceColor&&(z.instanceColor.needsUpdate=!0);for(let O=0;O<Yn;O++){const ve=O/Yn*Co,we=O===0||O===12||O===24,Fe=O%3===0,ie=we?1.805:1.828;ee.set(Math.sin(ve)*ie,0,Math.cos(ve)*ie),Ee.set(0,0,0),Me.lookAt(ee,Ee,xe),ye.setFromRotationMatrix(Me);const tt=we?1.48:Fe?1.15:.78,pt=we?1.32:Fe?1:.82;Ce.set(pt,we?1.25:.92,tt),ne.compose(ee,ye,Ce),Q.setMatrixAt(O,ne),Q.setColorAt(O,we?re:Fe?at:Oe)}Q.instanceMatrix.needsUpdate=!0,Q.instanceColor&&(Q.instanceColor.needsUpdate=!0);for(let O=0;O<qn;O++){const ve=Math.floor(O/ms),we=O%ms,Fe=Zs[ve],ie=we/ms*Co,tt=_e[ve];ee.set(Math.cos(ie)*Fe,0,Math.sin(ie)*Fe).applyQuaternion(tt);const pt=Qa[ve]>=0?1:-1;ae.set(-Math.sin(ie)*pt,0,Math.cos(ie)*pt).applyQuaternion(tt).normalize(),Ee.copy(ee).add(ae),Me.lookAt(Ee,ee,xe),ye.setFromRotationMatrix(Me);const st=we%3===0?1.16:.88;Ce.set(st,st,st),ne.compose(ee,ye,Ce),D.setMatrixAt(O,ne);const Nt=we===0?Ue:we%2===0?ue:Mt;D.setColorAt(O,Nt)}D.instanceMatrix.needsUpdate=!0,D.instanceColor&&(D.instanceColor.needsUpdate=!0),d.scale.setScalar(.88),d.position.set(1.03,.2,0);function Ve(O,ve,we,Fe,ie,tt){r.uMorphAmount.value=O,r.uMorphMode.value=ve,r.uMorphDirection.value=we,r.uMorphCenter.value.set(Fe,ie,tt),p.uMorphAmount.value=O,p.uMorphMode.value=ve,p.uMorphDirection.value=we,p.uMorphCenter.value.set(Fe,ie,tt)}function He(O){Je=O>=0&&O<wo?O:-1}function xt(O,ve,we,Fe){const ie=Te(O),tt=ie>=.59&&ie<=.79;if(d.visible=tt,!tt)return;if(Fe)d.scale.setScalar(.56),d.position.set(0,.62,0);else{const ge=Te((1.6-window.innerWidth/window.innerHeight)/.27);d.scale.setScalar(.88-.06*ge),d.position.set(1.03+.42*ge,.16,0)}let pt=0,st=a.modeB,Nt=-1;if(ie<=a.pEnd){const ge=Te((ie-a.pStart)/Math.max(a.pEnd-a.pStart,1e-6));pt=1-io(ge).assembleB,st=a.modeB,Nt=-1}else if(ie>=i.pStart){const ge=Te((ie-i.pStart)/Math.max(i.pEnd-i.pStart,1e-6));pt=io(ge).dissolveA,st=i.modeA,Nt=1}Ve(pt,st,Nt,d.position.x,d.position.y,d.position.z);const Le=ps(ie),Pe=we.active?we.smoothX:0,Ge=we.active?we.smoothY:0;u.rotation.y=Pe*.24*Le,u.rotation.x=.14-Ge*.16*Le;const Lt=Dt(a.pStart,a.pEnd,ie),dt=Dt(.648,.718,ie),At=Dt(i.pStart,i.pEnd,ie);let rt=2.18+(1.46-2.18)*Lt;rt+=(1.12-1.46)*dt,rt+=(1.72-1.12)*At;const yt=ke(.706,.728,ie)*(1-ke(.742,.77,ie));if(Je>=0)for(let ge=0;ge<wo;ge++)Ae[ge]=ge===Je?1:.14;else{const ge=ke(.636,.648,ie)*(1-ke(.664,.674,ie)),mt=ke(.662,.672,ie)*(1-ke(.688,.698,ie)),B=ke(.686,.696,ie)*(1-ke(.712,.722,ie)),le=ke(.706,.726,ie);Ae[0]=Math.max(.24,Math.max(ge,le)),Ae[1]=Math.max(.24,Math.max(mt,le)),Ae[2]=Math.max(.24,Math.max(B,le))}for(let ge=0;ge<wo;ge++)H[ge]+=(Ae[ge]-H[ge])*.14;const Vt=Je>=0?.25:0;c.value=Te(yt+Vt),y.rotation.y=ve*.22+ie*2.1,y.rotation.z=Math.sin(ve*.45)*.06,M.rotation.y=y.rotation.y,M.rotation.z=y.rotation.z,S.rotation.y=-ve*.72-ie*3.8,S.rotation.x=ve*.48;const eo=1+yt*.14+Math.sin(ve*2.8)*.03;S.scale.setScalar(eo),b.emissiveIntensity=.85+yt*.6+Math.sin(ve*3.2)*.04;const wt=(1-Lt)*-1.45,Bt=At*.85;l.rotation.y=w0+wt+(ie-.65)*2.4+Bt+ve*.12,l.rotation.x=Math.sin(ve*.38)*.05;for(let ge=0;ge<wo;ge++){const mt=js[ge],B=Math.sin(ve*1.15+ge*(Co/3))*.055*(1-yt*.45);ee.set(Math.sin(mt)*rt,B,Math.cos(mt)*rt),Ee.set(0,B*.25,0),Me.lookAt(ee,Ee,xe),ye.setFromRotationMatrix(Me);const le=H[ge],Be=.96+le*.06;if(Ce.set(Be,Be,Be),ne.compose(ee,ye,Ce),A.setMatrixAt(ge,ne),_.setMatrixAt(ge,ne),z.setMatrixAt(ge,ne),le>.65){const We=(le-.65)/.35;Ke.copy(Ie).lerp(je,We*.55)}else Ke.copy(Ze).lerp(fe,Te(le/.65));z.setColorAt(ge,Ke)}A.instanceMatrix.needsUpdate=!0,_.instanceMatrix.needsUpdate=!0,z.instanceMatrix.needsUpdate=!0,z.instanceColor&&(z.instanceColor.needsUpdate=!0),Z.emissiveIntensity=.85+yt*.32+Vt*.45,Y.uTime.value=ve,Y.uPodRadius.value=rt,Y.uNodeWeights.value.set(H[0],H[1],H[2]),Y.uConsensusLock.value=yt,h.rotation.x=Ka+Math.sin(ve*.31)*.03,h.rotation.z=Ja+Math.cos(ve*.27)*.02,h.rotation.y=-ve*.16-ie*1.4;for(let ge=0;ge<qn;ge++){const mt=Math.floor(ge/ms),B=ge%ms,le=Zs[mt],Be=Qa[mt],We=Be>=0?1:-1,ce=B/ms*Co+ve*Be+ie*(2.6*We),Xe=_e[mt];ee.set(Math.cos(ce)*le,0,Math.sin(ce)*le).applyQuaternion(Xe),ae.set(-Math.sin(ce)*We,0,Math.cos(ce)*We).applyQuaternion(Xe).normalize(),Ee.copy(ee).add(ae),Me.lookAt(Ee,ee,xe),ye.setFromRotationMatrix(Me);const ft=(B%3===0?1.16:.88)*(1+yt*.1);Ce.set(ft,ft,ft),ne.compose(ee,ye,Ce),D.setMatrixAt(ge,ne)}D.instanceMatrix.needsUpdate=!0,K.uReveal.value=.02+.98*ke(.64,.7,ie),K.uOpacity.value=1-ke(0,.6,pt),$.visible=K.uOpacity.value>.002,se.opacity=.16*(1-ke(0,.85,pt))}function De(){for(const O of t)O.dispose();for(const O of s)O.dispose()}return{group:d,setHoveredNode:He,update:xt,dispose:De}}const ts=ht[2],fs=ht[3],zs=.478,tr=.52,or=.512,D0=.598,L0=.465,G0=.655,Es=64,sr=16,nr=8,Ur=96,Ys=32,ar=new I(2630466),z0=new I(10192885),W0=new I(14538494),vs=new I;function it(e,t,s){return e+(t-e)*s}function qt(e,t=.36){const s=new Pt,o=e*(1-t),n=e;return s.moveTo(-o,-n),s.lineTo(o,-n),s.lineTo(n,-o),s.lineTo(n,o),s.lineTo(o,n),s.lineTo(-o,n),s.lineTo(-n,o),s.lineTo(-n,-o),s.closePath(),s}function Mo(e,t,s,o,n){const a=new en,i=Math.min(n,s*.45,o*.45);return a.moveTo(e-s+i,t-o),a.lineTo(e+s-i,t-o),a.lineTo(e+s,t-o+i),a.lineTo(e+s,t+o-i),a.lineTo(e+s-i,t+o),a.lineTo(e-s+i,t+o),a.lineTo(e-s,t+o-i),a.lineTo(e-s,t-o+i),a.closePath(),a}function ks(e,t){return Yo(e,t,1.26,.34)?.302:Yo(e,t,2.26,.38)?.21:.095}function Yo(e,t,s,o=.36){const n=Math.abs(e),a=Math.abs(t);if(n>s||a>s)return!1;const i=s*(2-o);return n+a<=i}function O0(){const e=new Pt;e.moveTo(-.028,.03),e.lineTo(.002,.03),e.lineTo(.016,.018),e.lineTo(.03,.002),e.lineTo(.088,0),e.lineTo(.09,.012),e.lineTo(.042,.013),e.lineTo(.026,.03),e.lineTo(.01,.044),e.lineTo(-.028,.044),e.closePath();const t=new qe(e,{depth:.022,bevelEnabled:!0,bevelThickness:.002,bevelSize:.002,bevelSegments:1,curveSegments:1});return t.translate(0,0,-.011),t}function U0(){const e=[],s=[{axisX:1,axisZ:0,normalX:0,normalZ:1,dist:2.34,rotY:-Math.PI*.5},{axisX:1,axisZ:0,normalX:0,normalZ:-1,dist:2.34,rotY:Math.PI*.5},{axisX:0,axisZ:1,normalX:1,normalZ:0,dist:2.34,rotY:0},{axisX:0,axisZ:1,normalX:-1,normalZ:0,dist:2.34,rotY:Math.PI}];for(let n=0;n<s.length;n++){const a=s[n];for(let i=0;i<12;i++){const p=(i/11*2-1)*.48;e.push({x:a.normalX*a.dist+a.axisX*p,y:.095,z:a.normalZ*a.dist+a.axisZ*p,rotationY:a.rotY,scale:1,phase:(n*12+i)/48})}}const o=[{axisX:1,axisZ:0,normalX:0,normalZ:1,dist:1.24,rotY:-Math.PI*.5},{axisX:1,axisZ:0,normalX:0,normalZ:-1,dist:1.24,rotY:Math.PI*.5},{axisX:0,axisZ:1,normalX:1,normalZ:0,dist:1.24,rotY:0},{axisX:0,axisZ:1,normalX:-1,normalZ:0,dist:1.24,rotY:Math.PI}];for(let n=0;n<o.length;n++){const a=o[n];for(let i=0;i<12;i++){const p=(i/11*2-1)*.68;e.push({x:a.normalX*a.dist+a.axisX*p,y:.21,z:a.normalZ*a.dist+a.axisZ*p,rotationY:a.rotY,scale:.78,phase:(n*12+i)/48})}}return e.slice(0,Ur)}function V0(e,t){const s=[],o=[0,Math.PI*.25,Math.PI*.5,Math.PI*.75,Math.PI,Math.PI*1.25,Math.PI*1.5,Math.PI*1.75];for(let c=0;c<o.length;c++){const d=o[c],u=[1.38,1.85,2.38,2.82];for(let l=0;l<u.length;l++){const h=u[l],m=((c*7+l*13)%5-2)*.04;s.push({x:Math.cos(d+m)*h,z:Math.sin(d+m)*h})}}const n=[[1,1],[-1,1],[-1,-1],[1,-1]];for(const[c,d]of n)s.push({x:c*1.48,z:d*1.12}),s.push({x:c*1.12,z:d*1.48}),s.push({x:c*1.92,z:d*1.62}),s.push({x:c*1.62,z:d*1.92}),s.push({x:c*2.25,z:d*.68}),s.push({x:c*.68,z:d*2.25});function a(c,d,u,l,h){const m={cx:c,cz:d,half:u,depth:l,points:h,children:null},f=Math.hypot(c,d);if(l<t&&(h.length>1||l<2&&f<2.6)&&Yo(c,d,e*1.08,.34)){const g=u*.5,w=[[-g,-g],[g,-g],[-g,g],[g,g]];m.children=w.map(([M,v])=>{const b=c+M,S=d+v,T=h.filter(P=>P.x>=b-g&&P.x<b+g&&P.z>=S-g&&P.z<S+g);return a(b,S,g,l+1,T)})}return m}const i=a(0,0,e,0,s),r=[];function p(c){if(!c.children){r.push(c);return}for(const d of c.children)p(d)}return p(i),{root:i,leaves:r}}function H0(e){const t=[];function s(a,i,r,p){if(!Yo(a,i,3.05,.36)||!Yo(r,p,3.05,.36))return;const c=(a+r)*.5,d=(i+p)*.5;if(Math.abs(c)<.88&&Math.abs(d)<.88)return;const u=ks(a,i)+.016,l=ks(r,p)+.016;t.push(a,u,i,r,l,p)}function o(a){if(a.children){const i=a.half;s(a.cx-i,a.cz,a.cx+i,a.cz),s(a.cx,a.cz-i,a.cx,a.cz+i);for(const r of a.children)o(r)}else if(Yo(a.cx,a.cz,2.95,.36)){const i=a.half;s(a.cx-i,a.cz-i,a.cx+i,a.cz-i),s(a.cx+i,a.cz-i,a.cx+i,a.cz+i)}}o(e);const n=new ro;return n.setAttribute("position",new is(t,3)),n}function X0(e){const t=[],s=new Set,o=(n,a,i)=>{if(Math.abs(n)<1.08&&Math.abs(a)<1.08||!Yo(n,a,2.86,.36))return;const r=`${Math.round(n*10)}_${Math.round(a*10)}`;if(s.has(r))return;s.add(r);const c=Math.hypot(n,a)<2.05&&i>.5,u=(Math.atan2(a,n)+Math.PI)/(Math.PI*2),l=Math.round(u*8)*(Math.PI*.25);t.push({x:n,z:a,baseY:ks(n,a)-.001,scale:c?1.08:.94,rotationY:l,phase:u,isComputePillar:c})};for(const n of e)n.points.length>0&&o(n.cx,n.cz,1);for(const n of e)o(n.cx,n.cz,.6);for(let n=0;n<3&&t.length<Es;n++){const a=1.45+n*.58,i=24;for(let r=0;r<i&&t.length<Es;r++){const p=r/i*Math.PI*2+n*.13;o(Math.cos(p)*a,Math.sin(p)*a,n===0?.8:.4)}}return t.sort((n,a)=>{const i=Math.hypot(n.x,n.z),r=Math.hypot(a.x,a.z);return Math.abs(i-r)>.02?i-r:Math.atan2(n.z,n.x)-Math.atan2(a.z,a.x)}),t.slice(0,Es)}function Y0(e){const t=[],s=new Set,o=(n,a,i)=>{if(Math.abs(n)<1.18&&Math.abs(a)<1.18||!Yo(n,a,2.88,.36)||Math.abs(Math.abs(n)-1.22)<.28&&Math.abs(Math.abs(a)-1.22)<.28)return;const r=`${Math.round(n*6)}_${Math.round(a*6)}`;if(s.has(r))return;s.add(r);const p=Math.hypot(n,a),c=Math.atan2(a,n)+Math.PI;t.push({x:n,y:ks(n,a)+.001,z:a,scale:i,phase:c/(Math.PI*2),radialNorm:Te((p-1.25)/1.7)})};for(const n of e){if(t.length>=Ys)break;const a=n.cx+n.half*.52,i=n.cz-n.half*.52;o(a,i,n.depth>=3?.92:1.08)}for(let n=0;n<2&&t.length<Ys;n++){const a=n===0?1.72:2.52,i=16;for(let r=0;r<i&&t.length<Ys;r++){const p=r/i*Math.PI*2+n*.2+Math.PI/16;o(Math.cos(p)*a,Math.sin(p)*a,n===0?1:.88)}}return t.sort((n,a)=>n.phase-a.phase),t.slice(0,Ys)}function q0(){const e=[],s=[-.26,-.1,.1,.26],o=[0,Math.PI*.5,Math.PI,Math.PI*1.5];for(let n=0;n<4;n++){const a=o[n],i=Math.cos(a),r=Math.sin(a),p=(c,d,u)=>{const l=Math.hypot(c,u);let h=c,m=u;if(l>2.72){const f=2.72/l;h*=f,m*=f}return new G(h*i-m*r,d,h*r+m*i)};for(let c=0;c<s.length;c++){const d=s[c],u=d>=0?1:-1,l=Math.abs(d)>.18,h=l?.88:.62,m=l?2.42:2.44,f=[p(d*.85,.315,.72),p(d*.92,.315,1.06),p(d+u*.12,.232,1.32),p(d+u*h*.58,.222,1.62),p(d+u*h*(l?1:.92),.222,1.96),p(d+u*h*1.04,.12,2.24),p(d+u*h*1.08,.112,m)];e.push(new ls(f,!1,"centripetal",.2))}}return e}function $0(){const e=[],t=[[1,1],[-1,1],[-1,-1],[1,-1]],s=[-.075,.075];for(const[o,n]of t){const a=Math.SQRT1_2,i=-n*a,r=o*a;for(const p of s){const c=i*p,d=r*p,u=[new G(o*.93+c,.34,n*.93+d),new G(o*1.06+c,.405,n*1.06+d),new G(o*1.22+c,.44,n*1.22+d),new G(o*1.38+c,.405,n*1.38+d),new G(o*1.54+c,.34,n*1.54+d)];e.push(new ls(u,!1,"centripetal",.35))}}return e}const Z0=`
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
`,j0=`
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

  ${on}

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
`;function Q0(e){const t=new Ne;t.name="SiliconCircuitAssembly",t.visible=!0;const s=[],o=[],n=B=>(s.push(B),B),a=B=>(o.push(B),B),i=new Ne,r=new Ne,p=new Ne,c=new Ne,d=new Ne;d.userData.skipMorphSample=!0,d.userData.skipSurfaceSample=!0;const u=new Ne;t.add(i,r,p,c,d,u);const l=Do({mode:ts.modeB,span:2.6,noiseScale:.95,edgeWidth:.04,direction:-1}),h=qt(3.15,.36);h.holes.push(Mo(0,2.48,.62,.16,.06),Mo(0,-2.48,.62,.16,.06),Mo(2.48,0,.16,.62,.06),Mo(-2.48,0,.16,.62,.06));const m=n(new qe(h,{depth:.12,bevelEnabled:!0,bevelThickness:.035,bevelSize:.035,bevelSegments:2,curveSegments:1}));m.rotateX(-Math.PI/2);const f=a(new te({color:1381670,metalness:.88,roughness:.38,bumpMap:e.circuitBump,bumpScale:.012,emissive:new I(1315112),emissiveIntensity:.25})),y=new F(m,f);y.position.y=-.06,i.add(y);const g=qt(3.26,.36),w=n(new qe(g,{depth:.06,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:2}));w.rotateX(-Math.PI/2);const M=a(new te({color:460557,metalness:.9,roughness:.36,normalMap:e.brushedNormal,normalScale:new x(.35,.35)})),v=new F(w,M);v.position.y=-.16,i.add(v);const b=qt(2.24,.38);b.holes.push(Mo(1.22,1.22,.22,.22,.06),Mo(-1.22,1.22,.22,.22,.06),Mo(-1.22,-1.22,.22,.22,.06),Mo(1.22,-1.22,.22,.22,.06));const S=n(new qe(b,{depth:.09,bevelEnabled:!0,bevelThickness:.025,bevelSize:.025,bevelSegments:2}));S.rotateX(-Math.PI/2);const T=new F(S,f);T.position.y=.095,r.add(T);const P=qt(2.18,.38);P.holes.push(qt(2.11,.38));const A=n(new qe(P,{depth:.02,bevelEnabled:!1}));A.rotateX(-Math.PI/2);const E=a(new te({color:7231183,metalness:.72,roughness:.42,emissive:new I(7231183),emissiveIntensity:.38,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),k=new F(A,E);k.position.y=.205,r.add(k);const _=qt(1.24,.34),R=n(new qe(_,{depth:.11,bevelEnabled:!0,bevelThickness:.022,bevelSize:.022,bevelSegments:2}));R.rotateX(-Math.PI/2);const Z=a(new te({color:1118758,metalness:.88,roughness:.42,normalMap:e.brushedNormal,normalScale:new x(.22,.22),bumpMap:e.circuitBump,bumpScale:.01,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})),z=new F(R,Z);z.position.y=.17,z.userData.morphSampleWeight=1.8,p.add(z);const oe=new Pt(Mo(0,0,.27,.27,.06).getPoints()),Y=n(new qe(oe,{depth:.085,bevelEnabled:!0,bevelThickness:.014,bevelSize:.014,bevelSegments:2}));Y.rotateX(-Math.PI/2);const pe=new Pt(Mo(0,0,.235,.235,.05).getPoints());pe.holes.push(Mo(0,0,.175,.175,.036));const W=n(new qe(pe,{depth:.012,bevelEnabled:!0,bevelThickness:.005,bevelSize:.005,bevelSegments:1}));W.rotateX(-Math.PI/2);const be=a(new te({color:1907764,metalness:.78,roughness:.22,envMapIntensity:1.65,bumpMap:e.circuitBump,bumpScale:.014,emissive:new I(5390504),emissiveIntensity:.22})),j=a(new te({color:10920642,metalness:.92,roughness:.22,normalMap:e.brushedNormal,normalScale:new x(.3,.3),emissive:new I(7231183),emissiveIntensity:.18})),he=[[-.36,-.36],[.36,-.36],[-.36,.36],[.36,.36]];for(const[B,le]of he){const Be=new F(Y,be);Be.position.set(B,.295,le),Be.userData.morphSampleWeight=1.8;const We=new F(W,j);We.position.set(B,.396,le),We.userData.morphSampleWeight=1.8,p.add(Be,We)}const U=qt(.24,.35),N=n(new qe(U,{depth:.1,bevelEnabled:!0,bevelThickness:.014,bevelSize:.014,bevelSegments:2}));N.rotateX(-Math.PI/2);const Q=qt(.205,.35);Q.holes.push(qt(.135,.35));const J=n(new qe(Q,{depth:.012,bevelEnabled:!0,bevelThickness:.005,bevelSize:.005,bevelSegments:1}));J.rotateX(-Math.PI/2);const V=a(new te({color:2368066,metalness:.82,roughness:.24,bumpMap:e.circuitBump,bumpScale:.016,emissive:new I(8219360),emissiveIntensity:.34})),D=new F(N,V);D.position.y=.295,D.userData.morphSampleWeight=1.8;const me=new F(J,j);me.position.y=.411,me.userData.morphSampleWeight=1.8,p.add(D,me);const se=qt(.935,.35),de=n(new qe(se,{depth:.056,bevelEnabled:!0,bevelThickness:.024,bevelSize:.024,bevelSegments:3}));de.rotateX(-Math.PI/2);const K=a(new Io({color:1446699,metalness:.08,roughness:.07,reflectivity:.94,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.65,transparent:!0,opacity:1,depthWrite:!1})),$=new F(de,K);$.position.y=.455,$.renderOrder=2,c.add($);const ne=qt(1.03,.35);ne.holes.push(qt(.965,.35));const ee=n(new qe(ne,{depth:.055,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:1}));ee.rotateX(-Math.PI/2);const Ee=a(new te({color:3880284,metalness:.86,roughness:.42,emissive:new I(7231183),emissiveIntensity:.16,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),ye=new F(ee,Ee);ye.position.y=.45,c.add(ye);const Ce=U0(),Ke=n(O0()),nt=a(new te({color:11710155,metalness:.94,roughness:.22,envMapIntensity:1.55,normalMap:e.brushedNormal,normalScale:new x(.24,.24),emissive:new I(4931450),emissiveIntensity:.08})),Me=new lt(Ke,nt,Ur);Me.instanceMatrix.setUsage(Kt),Me.userData.morphSampleWeight=1.8,p.add(Me);const{root:ae,leaves:xe}=V0(3.05,4),_e=n(H0(ae)),Ze=a(new Ir({color:7231183,transparent:!0,opacity:.25,depthWrite:!1})),fe=new Er(_e,Ze);fe.userData.skipMorphSample=!0,fe.userData.skipSurfaceSample=!0,d.add(fe);const Ie=X0(xe),je=n(new Tt(.072,.026,.044));je.translate(0,.013,0);const Oe=n(new Tt(.082,.022,.036));Oe.translate(0,.011,0);const at=a(new te({color:16777215,metalness:.26,roughness:.42,emissive:new I(2629962),emissiveIntensity:.16})),re=a(new te({color:11841737,metalness:.92,roughness:.24,normalMap:e.brushedNormal,roughnessMap:e.brushedRoughness,emissive:new I(7231183),emissiveIntensity:.1})),Mt=new lt(je,at,Es);Mt.instanceMatrix.setUsage(Kt);const ue=new lt(Oe,re,Es);ue.instanceMatrix.setUsage(Kt);const Ue=new I(1776170),H=new I(2630973),Ae=new I(3551064);for(let B=0;B<Ie.length;B++)Ie[B].isComputePillar?vs.copy(H).lerp(Ae,B%5*.2):vs.copy(Ue).lerp(H,B%4*.22),Mt.setColorAt(B,vs);Mt.instanceColor&&(Mt.instanceColor.needsUpdate=!0),r.add(Mt,ue);const Je=Y0(xe),Ve=qt(.032,.36),He=n(new qe(Ve,{depth:.011,bevelEnabled:!0,bevelThickness:.002,bevelSize:.002,bevelSegments:1}));He.rotateX(-Math.PI/2);const xt=a(new te({color:16777215,metalness:.62,roughness:.28,emissive:new I(7231183),emissiveIntensity:.55})),De=new lt(He,xt,Ys);De.instanceMatrix.setUsage(Kt);const O=new Vo;for(let B=0;B<Je.length;B++){const le=Je[B];O.position.set(le.x,le.y,le.z),O.rotation.set(0,Math.PI*.25,0),O.scale.setScalar(le.scale),O.updateMatrix(),De.setMatrixAt(B,O.matrix),De.setColorAt(B,ar)}De.instanceMatrix.needsUpdate=!0,De.instanceColor&&(De.instanceColor.needsUpdate=!0),r.add(De);const ve=q0(),we=$0(),Fe=a(new ut({vertexShader:Z0,fragmentShader:j0,uniforms:{uProgress:{value:zs},uTime:{value:0},uOpacity:{value:0},uPulseBoost:{value:1},uMorphAmount:l.uMorphAmount,uMorphMode:l.uMorphMode,uMorphCenter:l.uMorphCenter,uMorphSpan:l.uMorphSpan,uMorphNoiseScale:l.uMorphNoiseScale,uMorphEdgeWidth:l.uMorphEdgeWidth,uMorphEdgeColor:l.uMorphEdgeColor,uMorphCoreColor:l.uMorphCoreColor},transparent:!0,depthWrite:!1})),ie=Math.min(sr,ve.length),tt=Math.min(nr,we.length),pt=ie+tt*2,st=n(new Ut(.036,.036,.014,12));st.translate(0,.007,0);const Nt=a(new te({color:12104910,metalness:.92,roughness:.22,envMapIntensity:1.45,normalMap:e.brushedNormal,normalScale:new x(.25,.25),emissive:new I(7231183),emissiveIntensity:.14})),Le=new lt(st,Nt,pt),Pe=new Vo,Ge=[];let Lt=0;for(let B=0;B<ie;B++){const Be=B%4===1||B%4===2?.022:.015,We=ve[B],ce=new $o(We,28,Be,6,!1),Xe=ce.getAttribute("position").count,ft=B/sr*1.7+B%2*.35,Ht=B%2===0?1:-1;ce.setAttribute("aPhase",new Qe(new Float32Array(Xe).fill(ft),1)),ce.setAttribute("aDirection",new Qe(new Float32Array(Xe).fill(Ht),1)),ce.setAttribute("aLayer",new Qe(new Float32Array(Xe).fill(0),1)),Ge.push(ce);const ct=We.getPoint(1);Pe.position.set(ct.x,ks(ct.x,ct.z)-.001,ct.z),Pe.rotation.set(0,0,0),Pe.scale.set(1,1,1),Pe.updateMatrix(),Le.setMatrixAt(Lt++,Pe.matrix)}for(let B=0;B<tt;B++){const le=we[B],Be=new $o(le,22,.016,6,!1),We=Be.getAttribute("position").count,ce=B/nr*2.1+.18,Xe=B%2===0?1:-1;Be.setAttribute("aPhase",new Qe(new Float32Array(We).fill(ce),1)),Be.setAttribute("aDirection",new Qe(new Float32Array(We).fill(Xe),1)),Be.setAttribute("aLayer",new Qe(new Float32Array(We).fill(1),1)),Ge.push(Be);const ft=le.getPoint(0),Ht=le.getPoint(1);for(const ct of[ft,Ht]){const Ct=ks(ct.x,ct.z)-.002,et=Math.max(.02,ct.y-Ct);Pe.position.set(ct.x,Ct,ct.z),Pe.rotation.set(0,0,0),Pe.scale.set(.68,et/.014,.68),Pe.updateMatrix(),Le.setMatrixAt(Lt++,Pe.matrix)}}if(Ge.length>0){const B=n(so(Ge,!1));for(const Be of Ge)Be.dispose();const le=new F(B,Fe);u.add(le)}Le.instanceMatrix.needsUpdate=!0,i.add(Le);const dt=[{mat:f,baseEmissive:.25},{mat:M,baseEmissive:0},{mat:E,baseEmissive:.38},{mat:Z,baseEmissive:0},{mat:be,baseEmissive:.22},{mat:j,baseEmissive:.18},{mat:V,baseEmissive:.34},{mat:Ee,baseEmissive:.16},{mat:nt,baseEmissive:.08},{mat:at,baseEmissive:.16},{mat:re,baseEmissive:.1},{mat:xt,baseEmissive:.55},{mat:Nt,baseEmissive:.14}];for(const B of dt)B.mat.transparent=!1,B.mat.depthWrite=!0;const At=dt.map(B=>B.mat).filter(B=>B!==f);ji(At,l,"silicon-v2");const rt={uClockTime:{value:0},uClockBoost:{value:.85}};Se(f,l,"silicon-wafer");const yt=f.onBeforeCompile;f.customProgramCacheKey=()=>"silicon-wafer-morph-v2",f.onBeforeCompile=(B,le)=>{yt.call(f,B,le),B.uniforms.uClockTime=rt.uClockTime,B.uniforms.uClockBoost=rt.uClockBoost,B.fragmentShader=B.fragmentShader.replace("#include <common>",`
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
        `)},f.needsUpdate=!0;const Vt={uCapReveal:{value:1}};Se(K,l,"silicon-glass");const eo=K.onBeforeCompile;K.customProgramCacheKey=()=>"silicon-glass-morph-v2",K.onBeforeCompile=(B,le)=>{eo.call(K,B,le),B.uniforms.uCapReveal=Vt.uCapReveal,B.vertexShader=B.vertexShader.replace("#include <common>",`
        #include <common>
        varying vec3 vCapLocalPos;
        `).replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vCapLocalPos = position;
        `),B.fragmentShader=B.fragmentShader.replace("#include <common>",`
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
        `)},K.needsUpdate=!0;const wt=new Vo;let Bt=-1;function ge(B,le,Be,We){const ce=B>=L0&&B<=G0;if(t.visible=ce,!ce)return;const Xe=Te((B-ts.pStart)/(ts.pEnd-ts.pStart)),ft=io(Xe).assembleB,Ht=Te((B-fs.pStart)/(fs.pEnd-fs.pStart)),ct=io(Ht).dissolveA,Ct=Dt(ts.pStart,ts.pEnd,B),et=ke(zs,tr,B),lo=Dt(zs,tr,B),co=Te((B-or)/(D0-or)),ho=Dt(fs.pStart,fs.pEnd,B),uo=Te((1.6-window.innerWidth/window.innerHeight)/.27),Ot=We?.52:.73-.12*uo,sn=it(.92,1,Ct),bo=it(1,.96,ho),Eo=Ot*sn*bo;t.scale.setScalar(Eo);const Fn=We?0:it(.56,.78,lo),Dn=We?it(.62,.56,lo):it(.28,.42,lo),Ln=it(-.14,0,Ct),Gn=Math.sin(le*.55)*.032*lo*(1-ho);t.position.set(it(Fn,0,ho*.35),it(Dn,We?.42:.24,ho*.55)+Gn,Ln);const q=ps(B),Re=(Be.active?1:.45)*q,ot=Be.smoothX*Re,Xt=Be.smoothY*Re,It=it(.22,.4,lo);t.rotation.x=it(It,.3,ho)+Xt*.09;const So=it(-.34,.44,co)+Math.sin(le*.22)*.04;t.rotation.y=So+ot*.14,t.rotation.z=it(.03,0,lo)-ot*.03;const Ro=ke(zs,.506,B),bt=ke(zs,.514,B);if(i.scale.y=it(.55,1,Ro),r.scale.y=it(.42,1,bt),r.position.y=it(-.04,0,bt),p.scale.y=it(.46,1,et),p.position.y=it(-.08,0,et),c.position.y=it(.18,0,et)+Math.sin(le*.9)*.008*et,c.scale.setScalar(it(.92,1,et)),d.scale.setScalar(it(.9,1,bt)),u.scale.y=it(.45,1,et),Math.abs(et-Bt)>1e-4){Bt=et;for(let ze=0;ze<Ie.length;ze++){const Et=Ie[ze],No=ze/Es*.35,Po=ke(No,1,et),fo=Et.scale,Qo=fo*Math.max(.08,Po);wt.position.set(Et.x,Et.baseY,Et.z),wt.rotation.set(0,Et.rotationY,0),wt.scale.set(fo,Qo,fo),wt.updateMatrix(),Mt.setMatrixAt(ze,wt.matrix),ue.setMatrixAt(ze,wt.matrix)}Mt.instanceMatrix.needsUpdate=!0,ue.instanceMatrix.needsUpdate=!0;for(let ze=0;ze<Ce.length;ze++){const Et=Ce[ze],No=Et.phase*.32,Po=ke(No,1,et),fo=Et.scale,Qo=fo*Math.max(.06,Po);wt.position.set(Et.x,Et.y,Et.z),wt.rotation.set(0,Et.rotationY,0),wt.scale.set(fo,Qo,fo),wt.updateMatrix(),Me.setMatrixAt(ze,wt.matrix)}Me.instanceMatrix.needsUpdate=!0}const po=co*6.283185+le*1.15;for(let ze=0;ze<Je.length;ze++){const Et=Je[ze],No=Math.sin(po-Et.phase*6.283185-Et.radialNorm*2.6)*.5+.5,Po=No*No*No;vs.copy(ar).lerp(z0,Po*.85),Po>.72&&vs.lerp(W0,(Po-.72)*2.2),De.setColorAt(ze,vs)}De.instanceColor&&(De.instanceColor.needsUpdate=!0),B<.56?(l.uMorphMode.value=ts.modeB,l.uMorphAmount.value=1-ft,l.uMorphDirection.value=-1):(l.uMorphMode.value=fs.modeA,l.uMorphAmount.value=ct,l.uMorphDirection.value=1),l.uMorphCenter.value.copy(t.position),rt.uClockTime.value=le,rt.uClockBoost.value=.75+.35*Math.sin(co*Math.PI);const Gt=it(.75,1.18,ke(.495,.535,B));Fe.uniforms.uProgress.value=B,Fe.uniforms.uTime.value=le,Fe.uniforms.uOpacity.value=Te(et*1.1),Fe.uniforms.uPulseBoost.value=Gt,u.visible=et>.002&&l.uMorphAmount.value<.999;const mo=.25*(ft*(1-ct))*bt;d.visible=mo>.002,d.visible&&(Ze.opacity=mo),Vt.uCapReveal.value=it(.55,1,et),$.visible=l.uMorphAmount.value<.999;const To=.9+.14*Math.sin(le*1.4);for(const ze of dt)ze.baseEmissive>0&&(ze.mat.emissiveIntensity=ze.baseEmissive*To)}function mt(){for(const B of s)B.dispose();for(const B of o)B.dispose();s.length=0,o.length=0}return{group:t,update:ge,dispose:mt}}const os=new G,gs=new G,Ms=new G,rr=new G,ir=new G,Ws=new G,gn=new G,Os=new G,$n=new Fo,Zn=new Fo,zo=new Fo,jn=new Fo,lr=1e-6,K0=1e-9,cr=1e-9,J0=1e-6,ec=1e-8,Qs=.5,Mn=1024,tc=.6180339887;function oc(e){let t=e>>>0;return()=>{t=t+1831565813|0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function Oo(e){const t=e.elements;for(let s=0;s<16;s++)if(!Number.isFinite(t[s]))return!1;return!0}function Qn(e){return Number.isFinite(e.x)&&Number.isFinite(e.y)&&Number.isFinite(e.z)}function sc(e){return Number.isFinite(e)?e<=0?0:e>=1?1:e:.5}function nc(e,t){let s=Math.abs(e|0),o=Math.abs(t|0);for(;o!==0;){const n=s%o;s=o,o=n}return s}function ac(e){var t,s;return!e.visible||((t=e.userData)==null?void 0:t.skipMorphSample)===!0||((s=e.userData)==null?void 0:s.skipSurfaceSample)===!0}function rc(e){var s;const t=(s=e.userData)==null?void 0:s.morphSampleWeight;return typeof t=="number"&&Number.isFinite(t)?t>0?t:0:1}function ic(e){return{vertices:new Float32Array(Mn*9),normals:new Float32Array(Mn*3),areas:new Float64Array(Mn),count:0,capacity:Mn,totalArea:0}}function lc(e){if(e.count<e.capacity)return;const t=e.capacity*2,s=new Float32Array(t*9);if(s.set(e.vertices),e.vertices=s,e.normals.length>0){const n=new Float32Array(t*3);n.set(e.normals),e.normals=n}const o=new Float64Array(t);o.set(e.areas),e.areas=o,e.capacity=t}function hr(e,t,s,o,n){if(o<=0)return;const a=e.attributes.position;if(!a||a.itemSize<3||a.count<3)return;const i=a.count,r=e.index,p=Math.floor(r?r.count/3:i/3);if(p<=0)return;const c=n.normals.length>0,d=s<0;for(let u=0;u<p;u++){const l=u*3,h=r?r.getX(l):l,m=r?r.getX(l+1):l+1,f=r?r.getX(l+2):l+2;if(h<0||h>=i||m<0||m>=i||f<0||f>=i||(os.fromBufferAttribute(a,h).applyMatrix4(t),gs.fromBufferAttribute(a,m).applyMatrix4(t),Ms.fromBufferAttribute(a,f).applyMatrix4(t),!Qn(os)||!Qn(gs)||!Qn(Ms)))continue;rr.subVectors(gs,os),ir.subVectors(Ms,os),Ws.crossVectors(rr,ir);const y=Ws.length(),g=.5*y;if(!Number.isFinite(g)||g<=cr)continue;const w=g*o;if(!Number.isFinite(w)||w<=cr)continue;lc(n);const M=n.count*9;if(n.vertices[M]=os.x,n.vertices[M+1]=os.y,n.vertices[M+2]=os.z,n.vertices[M+3]=gs.x,n.vertices[M+4]=gs.y,n.vertices[M+5]=gs.z,n.vertices[M+6]=Ms.x,n.vertices[M+7]=Ms.y,n.vertices[M+8]=Ms.z,c){const v=n.count*3;if(y>J0){const b=(d?-1:1)/y;n.normals[v]=Ws.x*b,n.normals[v+1]=Ws.y*b,n.normals[v+2]=Ws.z*b}else n.normals[v]=0,n.normals[v+1]=1,n.normals[v+2]=0}n.totalArea+=w,n.areas[n.count]=n.totalArea,n.count+=1}}function Vr(e,t,s){if(ac(e))return;const o=rc(e);if(o>0){const a=e;if(a.isInstancedMesh){const i=a.geometry,r=a.instanceMatrix;if(i&&r&&Oo(a.matrixWorld)){const p=Math.min(a.count,r.count);for(let c=0;c<p;c++){if(a.getMatrixAt(c,$n),!Oo($n)||(Zn.multiplyMatrices(a.matrixWorld,$n),!Oo(Zn))||(zo.multiplyMatrices(t,Zn),!Oo(zo)))continue;const d=zo.determinant();!Number.isFinite(d)||Math.abs(d)<lr||hr(i,zo,d,o,s)}}}else{const i=e;if(i.isMesh&&i.geometry&&Oo(i.matrixWorld)&&(zo.multiplyMatrices(t,i.matrixWorld),Oo(zo))){const r=zo.determinant();Number.isFinite(r)&&Math.abs(r)>=lr&&hr(i.geometry,zo,r,o,s)}}}const n=e.children;for(let a=0;a<n.length;a++)Vr(n[a],t,s)}function cc(e,t,s,o,n){const a=Number.isFinite(o.x)?o.x:0,i=Number.isFinite(o.y)?o.y:0,r=Number.isFinite(o.z)?o.z:0;for(let p=0;p<s;p++){const c=n()*2-1,d=n()*Math.PI*2,u=Math.sqrt(Math.max(0,1-c*c)),l=u*Math.cos(d),h=c,m=u*Math.sin(d),f=p*3;e[f]=a+Qs*l,e[f+1]=i+Qs*h,e[f+2]=r+Qs*m,t&&(t[f]=l,t[f+1]=h,t[f+2]=m)}}function ur(e,t,s,o,n,a,i=!0){const r=Number.isFinite(t)?Math.max(0,Math.floor(t)):0;if(r===0)return{positions:new Float32Array(0),normals:new Float32Array(0),fields:new Float32Array(0),center:new G,rmsRadius:0};const p=oc(s),c=new Float32Array(r*3),d=new Float32Array(r*3),u=new Float32Array(r);e.updateMatrixWorld(!0),Oo(e.matrixWorld)&&Math.abs(e.matrixWorld.determinant())>=K0?jn.copy(e.matrixWorld).invert():jn.identity();const l=ic();Vr(e,jn,l);const h=new G;let m=Qs;if(l.count===0||l.totalArea<=ec||!Number.isFinite(l.totalArea))cc(c,d,r,h,p);else{const y=l.areas,g=l.vertices,w=l.normals,M=l.count,v=l.totalArea;let b=0,S=0,T=0;for(let k=0;k<r;k++){const _=p()*v;let R=0,Z=M-1;for(;R<Z;){const V=R+Z>>>1;y[V]<_?R=V+1:Z=V}const z=p(),oe=p(),Y=Math.sqrt(z),pe=1-Y,W=Y*(1-oe),be=Y*oe,j=R*9,he=R*3,U=k*3,N=pe*g[j]+W*g[j+3]+be*g[j+6],Q=pe*g[j+1]+W*g[j+4]+be*g[j+7],J=pe*g[j+2]+W*g[j+5]+be*g[j+8];c[U]=N,c[U+1]=Q,c[U+2]=J,d[U]=w[he],d[U+1]=w[he+1],d[U+2]=w[he+2],b+=N,S+=Q,T+=J}const P=1/r;h.set(b*P,S*P,T*P);let A=0;for(let k=0;k<r;k++){const _=k*3,R=c[_]-h.x,Z=c[_+1]-h.y,z=c[_+2]-h.z;A+=R*R+Z*Z+z*z}const E=Math.sqrt(A*P);m=Number.isFinite(E)&&E>1e-4?E:Qs}const f=i&&Oo(e.matrixWorld);f?Os.copy(h).applyMatrix4(e.matrixWorld):Os.copy(h);for(let y=0;y<r;y++){const g=y*3;let w=c[g],M=c[g+1],v=c[g+2];f&&(gn.set(w,M,v).applyMatrix4(e.matrixWorld),w=gn.x,M=gn.y,v=gn.z);const b=Oi(w,M,v,Os.x,Os.y,Os.z,n,o),S=Wi(w*a,M*a,v*a)*.24;u[y]=sc(b+S)}return{positions:c,normals:d,fields:u,center:h,rmsRadius:m}}function hc(e,t,s){const o=Math.min(Number.isFinite(s)?Math.max(0,Math.floor(s)):0,Math.floor(e.positions.length/3),Math.floor(t.positions.length/3),e.fields.length,t.fields.length);if(o===0)return{posA:new Float32Array(0),normA:new Float32Array(0),posB:new Float32Array(0),normB:new Float32Array(0),phase:new Float32Array(0)};const n=new Float64Array(o),a=new Float64Array(o),i=new Int32Array(o),r=new Int32Array(o),p=1/(Math.PI*2),c=e.center.x,d=e.center.z,u=t.center.x,l=t.center.z;for(let M=0;M<o;M++){const v=M*3,b=Math.atan2(e.positions[v+2]-d,e.positions[v]-c)*p,S=Math.atan2(t.positions[v+2]-l,t.positions[v]-u)*p;n[M]=4*e.fields[M]+.45*b,a[M]=4*(1-t.fields[M])+.45*S,i[M]=M,r[M]=M}i.sort((M,v)=>n[M]-n[v]),r.sort((M,v)=>a[M]-a[v]);let h=Math.max(1,Math.round(o*tc));if(o>1)for(;nc(h,o)!==1;)h=(h+1)%o,h===0&&(h=1);else h=1;const m=new Float32Array(o*3),f=new Float32Array(o*3),y=new Float32Array(o*3),g=new Float32Array(o*3),w=new Float32Array(o*2);for(let M=0;M<o;M++){const v=M*h%o,b=i[M],S=r[M],T=v*3,P=b*3,A=S*3;m[T]=e.positions[P],m[T+1]=e.positions[P+1],m[T+2]=e.positions[P+2],f[T]=e.normals[P],f[T+1]=e.normals[P+1],f[T+2]=e.normals[P+2],y[T]=t.positions[A],y[T+1]=t.positions[A+1],y[T+2]=t.positions[A+2],g[T]=t.normals[A],g[T+1]=t.normals[A+1],g[T+2]=t.normals[A+2];const E=.22+.25*e.fields[b],k=Math.min(.985,Math.max(.54+.24*(1-t.fields[S]),E+.26)),_=v*2;w[_]=E,w[_+1]=k}return{posA:m,normA:f,posB:y,normB:g,phase:w}}const jt=1600,uc=1050,pc=720,ra=900,dc=550,mc=420,Us=ht.length,Kn=.885,fc=2.6,vc=3.6,pr={x:0,y:0,smoothX:0,smoothY:0,active:!1},gc=new I("#1A1830"),Mc=new I("#3C3A5C"),yc=new I("#6E56CF"),wc=new I("#B8B4D8");function bc(e){let t=e>>>0;return()=>{t=t+1831565813|0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function Sc(e,t){return t||e>=2?pc:e>=1?uc:jt}function Tc(e,t){return t||e>=2?mc:e>=1?dc:ra}function dr(e,t,s){if(t.setFromObject(e),t.isEmpty())return 3;t.getSize(s);const o=s.length()*.5;return!Number.isFinite(o)||o<.1?3:Math.min(vc,Math.max(fc,o))}function Pc(){const e=[0,0,.35],t=[.5,0,-.02],s=[0,0,-.35],o=[-.5,0,-.02],n=[0,.155,.12],a=[0,.125,-.14],i=[0,-.085,.11],r=[0,-.068,-.13],p=[[e,t,n],[t,a,n],[t,s,a],[s,o,a],[o,n,a],[o,e,n],[t,e,i],[r,t,i],[s,t,r],[o,s,r],[i,o,r],[e,o,i]],c=new Float32Array(p.length*9),d=new Float32Array(p.length*6),u=new G,l=new G,h=new G,m=new G,f=new G,y=new G,g=new G;for(let M=0;M<p.length;M++){const v=p[M];if(u.set(v[0][0],v[0][1],v[0][2]),l.set(v[1][0],v[1][1],v[1][2]),h.set(v[2][0],v[2][1],v[2][2]),m.subVectors(l,u),f.subVectors(h,u),y.crossVectors(m,f),g.addVectors(u,l).add(h).multiplyScalar(1/3),y.dot(g)<0){const T=l.x,P=l.y,A=l.z;l.copy(h),h.set(T,P,A)}const b=M*9;c[b]=u.x,c[b+1]=u.y,c[b+2]=u.z,c[b+3]=l.x,c[b+4]=l.y,c[b+5]=l.z,c[b+6]=h.x,c[b+7]=h.y,c[b+8]=h.z;const S=M*6;d[S]=u.x+.5,d[S+1]=(u.z+.35)/.7,d[S+2]=l.x+.5,d[S+3]=(l.z+.35)/.7,d[S+4]=h.x+.5,d[S+5]=(h.z+.35)/.7}const w=new ro;return w.setAttribute("position",new Qe(c,3)),w.setAttribute("uv",new Qe(d,2)),w.computeVertexNormals(),w.computeBoundingSphere(),w}const Hr=`
${zi}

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
`,xc=`
${Hr}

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
`,Ac=`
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
`,Cc=`
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Ic=`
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
`,Ec=`
varying vec2 vRingPos;

void main() {
  vRingPos = position.xy;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Rc=`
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
`;function Nc(e,t){const s=e.aPosA.array,o=e.aNormA.array,n=e.aPosB.array,a=e.aNormB.array,i=e.aPhase.array,r=e.aSeed.array;for(let p=0;p<jt;p++){const c=t()*2-1,d=t()*Math.PI*2,u=Math.sqrt(Math.max(0,1-c*c)),l=u*Math.cos(d),h=c,m=u*Math.sin(d),f=p*3;s[f]=l,s[f+1]=h,s[f+2]=m,o[f]=l,o[f+1]=h,o[f+2]=m,n[f]=l,n[f+1]=h,n[f+2]=m,a[f]=l,a[f+1]=h,a[f+2]=m;const y=p*2,g=.02+t()*.45;i[y]=g,i[y+1]=Math.min(.985,g+.36+t()*.14);const w=p*4;r[w]=t(),r[w+1]=t(),r[w+2]=t(),r[w+3]=t()}e.aPosA.needsUpdate=!0,e.aNormA.needsUpdate=!0,e.aPosB.needsUpdate=!0,e.aNormB.needsUpdate=!0,e.aPhase.needsUpdate=!0,e.aSeed.needsUpdate=!0}function kc(e){const t=new Ne;t.name="TransitionBridgeAssembly",t.visible=!0;const s={uSrcMatrix:{value:new Fo},uSrcNormalMat:{value:new Cn},uDstMatrix:{value:new Fo},uDstNormalMat:{value:new Cn},uMorphT:{value:0},uBridgeActive:{value:0},uTime:{value:0},uTorsion:{value:0},uRadialBurst:{value:0},uCurlAmp:{value:.45},uPivotCenter:{value:new G},uFlowAxis:{value:new G(0,1,0)},uPointer:{value:new x(0,0)},uShardScale:{value:1}},o=new te({color:16777215,metalness:.86,roughness:.22,envMapIntensity:1.85,normalMap:e.brushedNormal,normalScale:new x(.18,.18),roughnessMap:e.brushedRoughness,transparent:!1,depthWrite:!0,dithering:!0});o.customProgramCacheKey=()=>"morph-pbr-shards-v1",o.onBeforeCompile=N=>{N.uniforms.uSrcMatrix=s.uSrcMatrix,N.uniforms.uSrcNormalMat=s.uSrcNormalMat,N.uniforms.uDstMatrix=s.uDstMatrix,N.uniforms.uDstNormalMat=s.uDstNormalMat,N.uniforms.uMorphT=s.uMorphT,N.uniforms.uBridgeActive=s.uBridgeActive,N.uniforms.uTime=s.uTime,N.uniforms.uTorsion=s.uTorsion,N.uniforms.uRadialBurst=s.uRadialBurst,N.uniforms.uCurlAmp=s.uCurlAmp,N.uniforms.uPivotCenter=s.uPivotCenter,N.uniforms.uFlowAxis=s.uFlowAxis,N.uniforms.uPointer=s.uPointer,N.uniforms.uShardScale=s.uShardScale,N.vertexShader=N.vertexShader.replace("#include <common>",`
#include <common>
${Hr}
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
`),N.fragmentShader=N.fragmentShader.replace("#include <common>",`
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
`)};const n=new ut({uniforms:{...s},vertexShader:xc,fragmentShader:Ac,transparent:!0,depthWrite:!1,blending:Qt,side:rs});Object.assign(n.uniforms,s);const a=Pc(),i=a.getAttribute("position"),r=a.getAttribute("normal"),p=a.getAttribute("uv"),c=new ao(1,1),d=c.getAttribute("position"),u=c.getAttribute("normal"),l=c.getAttribute("uv"),h=c.getIndex(),m=new Fo().identity(),f=[];for(let N=0;N<Us;N++){const Q=bc(1380014678+N*2654435761),J=new ds(new Float32Array(jt*3),3),V=new ds(new Float32Array(jt*3),3),D=new ds(new Float32Array(jt*3),3),me=new ds(new Float32Array(jt*3),3),se=new ds(new Float32Array(jt*2),2),de=new ds(new Float32Array(jt*4),4),K=new ro;K.setAttribute("position",i),K.setAttribute("normal",r),K.setAttribute("uv",p),K.setAttribute("aPosA",J),K.setAttribute("aNormA",V),K.setAttribute("aPosB",D),K.setAttribute("aNormB",me),K.setAttribute("aPhase",se),K.setAttribute("aSeed",de),K.boundingSphere=new ma(new G,100);const $=new ro;$.setAttribute("position",d),$.setAttribute("normal",u),$.setAttribute("uv",l),h&&$.setIndex(h),$.setAttribute("aPosA",J),$.setAttribute("aNormA",V),$.setAttribute("aPosB",D),$.setAttribute("aNormB",me),$.setAttribute("aPhase",se),$.setAttribute("aSeed",de),$.boundingSphere=new ma(new G,100);const ne=new lt(K,o,jt);ne.name=`TransitionBridgeShards_${N}`,ne.frustumCulled=!1,ne.castShadow=!1,ne.receiveShadow=!1,ne.visible=!0;const ee=new lt($,n,ra);ee.name=`TransitionBridgeStreaks_${N}`,ee.frustumCulled=!1,ee.castShadow=!1,ee.receiveShadow=!1,ee.visible=!0;for(let ye=0;ye<jt;ye++){ne.setMatrixAt(ye,m);const Ce=Q();Ce<.5?ne.setColorAt(ye,gc):Ce<.75?ne.setColorAt(ye,Mc):Ce<.9?ne.setColorAt(ye,yc):ne.setColorAt(ye,wc)}ne.instanceMatrix.needsUpdate=!0,ne.instanceColor&&(ne.instanceColor.needsUpdate=!0);for(let ye=0;ye<ra;ye++)ee.setMatrixAt(ye,m);ee.instanceMatrix.needsUpdate=!0;const Ee={shardMesh:ne,streakMesh:ee,shardGeo:K,streakGeo:$,aPosA:J,aNormA:V,aPosB:D,aNormB:me,aPhase:se,aSeed:de,srcCenterLocal:new G,dstCenterLocal:new G,srcSpan:3,dstSpan:3,captured:!1};Nc(Ee,Q),f.push(Ee),t.add(ne),t.add(ee)}const y=new ao(14,14),g=new ut({uniforms:{uAlpha:{value:0},uMorphT:{value:0},uTime:{value:0}},vertexShader:Cc,fragmentShader:Ic,transparent:!0,depthWrite:!1,blending:Qt,side:rs}),w=new F(y,g);w.name="TransitionBridgePedestalCaustic",w.rotation.x=-Math.PI*.5,w.frustumCulled=!1,w.visible=!0,t.add(w);const M=new Tr(.985,1,72),v=new ut({uniforms:{uAlpha:{value:0},uMorphT:{value:0},uTime:{value:0}},vertexShader:Ec,fragmentShader:Rc,transparent:!0,depthWrite:!1,blending:Qt,side:rs}),b=new F(M,v);b.name="TransitionBridgeVernierArc",b.frustumCulled=!1,b.visible=!0,t.add(b);const S=new Pi,T=new G,P=new G,A=new G,E=new G,k=new G,_=new G(0,0,1),R=new Rs,Z=new Rs,z=[];let oe=[],Y=0;function pe(N){Y=Number.isFinite(N)?Math.max(0,Math.floor(N)):0}function W(){for(let N=0;N<Us;N++)f[N].shardMesh.visible=!1,f[N].streakMesh.visible=!1;w.visible=!1,b.visible=!1}function be(N,Q){const J=j(N,Q);for(;!J.next().done;);}function*j(N,Q){if(oe=N,N.length!==0){z.length=N.length;for(let J=0;J<N.length;J++)z[J]=N[J].group.visible;for(let J=0;J<Us;J++){const V=ht[J],D=f[J],me=N[V.srcIndex],se=N[V.dstIndex];if(!me||!se){D.captured=!1;continue}me.group.visible=!0,me.update(V.srcP,0,pr,Q),me.group.updateMatrixWorld(!0);const de=dr(me.group,S,T),K=ur(me.group,jt,2e3+J*2,V.modeA,de,.95,!0);yield,se.group.visible=!0,se.update(V.dstP,0,pr,Q),se.group.updateMatrixWorld(!0);const $=dr(se.group,S,T),ne=ur(se.group,jt,2e3+J*2+1,V.modeB,$,.95,!0),ee=hc(K,ne,jt);D.aPosA.array.set(ee.posA),D.aNormA.array.set(ee.normA),D.aPosB.array.set(ee.posB),D.aNormB.array.set(ee.normB),D.aPhase.array.set(ee.phase),D.aPosA.needsUpdate=!0,D.aNormA.needsUpdate=!0,D.aPosB.needsUpdate=!0,D.aNormB.needsUpdate=!0,D.aPhase.needsUpdate=!0,D.srcCenterLocal.copy(K.center),D.dstCenterLocal.copy(ne.center),D.srcSpan=de,D.dstSpan=$,D.captured=!0,yield}for(let J=0;J<N.length;J++)N[J].group.visible=z[J]}}function he(N,Q,J,V){const D=Te(Number.isFinite(N)?N:0),me=la(D);if(!me){W(),t.visible=!1;return}const{bridge:se,localT:de}=me,K=se.id,$=f[K],ne=oe[se.srcIndex],ee=oe[se.dstIndex];if(!$||!ne||!ee){W(),t.visible=!1;return}const Ee=ke(0,.08,de)*(1-ke(.92,1,de));if(Ee<=.002){W(),t.visible=!1;return}t.visible=!0;const ye=Sc(Y,V),Ce=Tc(Y,V);for(let _e=0;_e<Us;_e++){const Ze=_e===K;f[_e].shardMesh.visible=Ze,f[_e].streakMesh.visible=Ze}$.shardMesh.count=ye,$.streakMesh.count=Ce,ne.group.updateWorldMatrix(!0,!1),ee.group.updateWorldMatrix(!0,!1);const Ke=ne.group.matrixWorld,nt=ee.group.matrixWorld;s.uSrcMatrix.value.copy(Ke),s.uSrcNormalMat.value.getNormalMatrix(Ke),s.uDstMatrix.value.copy(nt),s.uDstNormalMat.value.getNormalMatrix(nt),P.copy($.srcCenterLocal).applyMatrix4(Ke),A.copy($.dstCenterLocal).applyMatrix4(nt),s.uPivotCenter.value.addVectors(P,A).multiplyScalar(.5),E.lerpVectors(P,A,de),k.set(se.flowAxis[0],se.flowAxis[1],se.flowAxis[2]),k.lengthSq()>1e-6?k.normalize():k.set(0,1,0),s.uFlowAxis.value.copy(k),s.uMorphT.value=de,s.uBridgeActive.value=Ee,s.uTime.value=Q,s.uTorsion.value=se.torsion,s.uRadialBurst.value=se.radialBurst,s.uCurlAmp.value=V?.36:.46,s.uPointer.value.set(J.smoothX,J.smoothY),s.uShardScale.value=V?1.7:1.6;const Me=D<=Kn;if(w.visible=Me,Me){const _e=1-ke(Kn-.045,Kn,D);w.position.set(E.x,E.y-2.3,E.z),g.uniforms.uAlpha.value=Math.min(.22,Ee*_e*.22),g.uniforms.uMorphT.value=de,g.uniforms.uTime.value=Q}b.visible=!0;const ae=.5*($.srcSpan+$.dstSpan),xe=Math.max(1.35,Math.min(3.15,ae*(.68+.1*Math.sin(de*Math.PI))));b.position.copy(E),b.scale.setScalar(xe),R.setFromUnitVectors(_,k),Z.setFromAxisAngle(_,Q*.12+de*Math.PI*.5),b.quaternion.multiplyQuaternions(R,Z),v.uniforms.uAlpha.value=Math.min(.26,Ee*.26),v.uniforms.uMorphT.value=de,v.uniforms.uTime.value=Q}function U(){for(let N=0;N<Us;N++){const Q=f[N];Q.shardGeo.dispose(),Q.streakGeo.dispose(),Q.shardMesh.dispose(),Q.streakMesh.dispose()}a.dispose(),c.dispose(),o.dispose(),n.dispose(),y.dispose(),g.dispose(),M.dispose(),v.dispose()}return{group:t,captureKeyframes:be,captureKeyframeSteps:j,update:he,setQualityTier:pe,dispose:U}}const Bc=`
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,_c=`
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
`;function Fc(){const e=new ut({name:"TransitionPostPass",uniforms:{tDiffuse:{value:null},uEnergy:{value:0},uVelocity:{value:0},uTime:{value:0},uAspect:{value:1}},vertexShader:Bc,fragmentShader:_c,depthTest:!1,depthWrite:!1}),t=new kr(e);return t.enabled=!1,t}class Dc extends Bs{constructor(s,o,n,a){var i;super();X(this,"target");X(this,"copy");X(this,"quad");this.scene=s,this.camera=o,this.needsSwap=!1,this.target=n>0?new As(1,1,{type:a,samples:n}):null,this.copy=new ut({uniforms:{tDiffuse:{value:((i=this.target)==null?void 0:i.texture)??null},opacity:{value:1}},vertexShader:En.vertexShader,fragmentShader:En.fragmentShader,blending:wr,depthTest:!1,depthWrite:!1}),this.quad=new _n(this.copy)}setSize(s,o){var n;(n=this.target)==null||n.setSize(s,o)}render(s,o,n){const a=s.autoClear;s.autoClear=!1,s.setRenderTarget(this.target??n),s.clear(),s.render(this.scene,this.camera),this.target&&(s.setRenderTarget(n),this.quad.render(s)),s.autoClear=a}dispose(){var s;(s=this.target)==null||s.dispose(),this.copy.dispose(),this.quad.dispose()}}const Ps=[{progress:0,color:new I("#07070D"),fogDensity:.05},{progress:.23,color:new I("#0B0D1D"),fogDensity:.052},{progress:.37,color:new I("#0D0F23"),fogDensity:.056},{progress:.5,color:new I("#121026"),fogDensity:.06},{progress:.62,color:new I("#0D0D20"),fogDensity:.058},{progress:.755,color:new I("#0D0D20"),fogDensity:.058},{progress:.76,color:new I("#0C0C1A"),fogDensity:.048},{progress:.89,color:new I("#0C0C1A"),fogDensity:.044},{progress:1,color:new I("#090914"),fogDensity:.024}],Vs=[{progress:0,color:new I("#6E56CF")},{progress:.23,color:new I("#746BE0")},{progress:.37,color:new I("#7D78EA")},{progress:.5,color:new I("#7E68DE")},{progress:.62,color:new I("#8874F2")},{progress:.755,color:new I("#8874F2")},{progress:.76,color:new I("#7C67E3")},{progress:.89,color:new I("#7A63DF")},{progress:1,color:new I("#7662DA")}],ys=new I,mr=new I;function fr(e){const t=e<0?0:e>1?1:e;return t*t*(3-2*t)}function Lc(e=256,t=256){const s=document.createElement("canvas");s.width=e,s.height=t;const o=s.getContext("2d");if(o){const a=o.createImageData(e,t),i=a.data;for(let r=0;r<t;r++){const c=(r+.5)/t*2-1,d=Math.abs(c),u=r===0||r===t-1,l=Math.exp(-(c*c)/.52),h=fr((1-d)/.18),m=u?0:l*h;for(let f=0;f<e;f++){const y=(r*e+f)*4,g=f===0||f===e-1;let w=0;if(!g&&m>0){const b=(f+.5)/e*2-1,S=Math.abs(b),T=Math.exp(-(b*b)/.24),P=fr((1-S)/.2);w=T*P*m}const M=Math.max(0,Math.min(255,Math.round(w*255)));i[y]=M,i[y+1]=M,i[y+2]=M,i[y+3]=255}}o.putImageData(a,0,0)}const n=new qo(s);return n.name="StudioFeatheredSoftbox",n.colorSpace=us,n.wrapS=In,n.wrapT=In,n.minFilter=Zo,n.magFilter=Zo,n.generateMipmaps=!1,n.needsUpdate=!0,n}function Gc(e,t,s,o,n,a){const i=new Uo({color:new I(n).multiplyScalar(a),map:t,side:rs,toneMapped:!1}),r=new F(e,i);return r.scale.set(s,o,1),r}function zc(e,t,s){const o=new Uo({color:197382,side:rs,toneMapped:!1}),n=new F(e,o);return n.scale.set(t,s,1),n}function vr(e){const t=new Nr;t.background=new I("#07070D");const s=Lc(256,256),o=[],n=[],a=new Tt(24,16,24),i=new Uo({color:460557,side:Ai}),r=new F(a,i);t.add(r),o.push(a),n.push(i);const p=new Tt(.45,14,18),c=new Uo({color:592147});o.push(p),n.push(c);const d=new F(p,c);d.position.set(-11.2,0,0),t.add(d);const u=new F(p,c);u.position.set(11.2,0,0),t.add(u);const l=new ao(1,1);o.push(l);const h=(Y,pe,W,be)=>{const j=Gc(l,s,Y,pe,W,be);return t.add(j),n.push(j.material),j},m=(Y,pe)=>{const W=zc(l,Y,pe);return t.add(W),n.push(W.material),W},f=h(14,.75,"#ECEAF4",4.4);f.position.set(0,6.2,-7.8),f.lookAt(0,0,0);const y=h(12.5,2.4,"#ECEAF4",2.4);y.position.set(0,7.2,-.6),y.rotation.x=Math.PI/2;const g=h(3,10.5,"#6E56CF",2.75);g.position.set(-9.4,1,-2),g.rotation.y=Math.PI/2.2;const w=h(2.8,11,"#C4B5FD",3.5);w.position.set(9.4,1.6,-2.6),w.rotation.y=-Math.PI/2.3;const M=h(3.6,10.5,"#463F7A",1.8);M.position.set(-8.9,1.1,3.6),M.lookAt(0,.3,0);const v=h(3.6,10.5,"#524B8A",1.95);v.position.set(8.9,1.2,3.6),v.lookAt(0,.3,0);const b=42*Math.PI/180,S=7.4,T=Math.sin(b)*S,P=Math.cos(b)*S,A=m(5.5,11);A.position.set(-T,.2,P),A.lookAt(0,.2,0);const E=m(5.5,11);E.position.set(T,.2,P),E.lookAt(0,.2,0);const k=h(3.6,7.2,"#9D9AB5",1.55);k.position.set(1.6,2.8,9.6),k.lookAt(0,0,0);const _=h(3.8,5.8,"#9A96C4",1.75);_.position.set(-1.9,3.2,9.4),_.lookAt(0,0,0);const R=h(7.6,3,"#6E56CF",1.9);R.position.set(2.2,-5.8,6.4),R.lookAt(0,0,0);const Z=h(16,16,"#18142C",1);Z.position.set(0,-6.8,0),Z.rotation.x=-Math.PI/2;const z=new Ci(e),oe=z.fromScene(t,.035);for(const Y of o)Y.dispose();for(const Y of n)Y.dispose();return z.dispose(),{pmremTarget:oe,envMap:oe.texture,softboxTexture:s}}function Wc(e,t){const s=Math.max(0,Math.min(1,e));for(let n=0;n<Ps.length-1;n++){const a=Ps[n],i=Ps[n+1];if(s<=i.progress){const r=i.progress-a.progress||1,p=Math.max(0,Math.min(1,(s-a.progress)/r)),c=p*p*(3-2*p);return t.lerpColors(a.color,i.color,c),a.fogDensity+(i.fogDensity-a.fogDensity)*c}}const o=Ps[Ps.length-1];return t.copy(o.color),o.fogDensity}function Oc(e,t){const s=Math.max(0,Math.min(1,e));for(let o=0;o<Vs.length-1;o++){const n=Vs[o],a=Vs[o+1];if(s<=a.progress){const i=a.progress-n.progress||1,r=Math.max(0,Math.min(1,(s-n.progress)/i)),p=r*r*(3-2*r);t.lerpColors(n.color,a.color,p);return}}t.copy(Vs[Vs.length-1].color)}function Uc(e,t){let s=vr(e);t.environment=s.envMap,t.environmentIntensity=1.25;const o=new I("#07070D"),n=new fa(460557,Ps[0].fogDensity);t.background=o,t.fog=n;const a=new va(14208767,2.4);a.position.set(5,6,-4),a.castShadow=!1,t.add(a);const i=new va(7231183,2.25);i.position.set(-6,2.5,-3.5),i.castShadow=!1,t.add(i);const r=new xi(12891645,1.5,14,1.8);r.position.set(1.6,1.1,4.4),t.add(r);let p=Number.NaN,c=Number.NaN;const d=(w,M)=>{const v=Number.isFinite(w)?w:0,b=Number.isFinite(M)?M:0;Math.abs(v-p)<1e-4&&Math.abs(b-c)<1e-4||(p=v,c=b,r.position.set(v*3.5+1.6,b*2.2+1.1,4.4))};let u=Number.NaN,l=Number.NaN,h=-1,m=null;return{rebuildEnvironment:()=>{s.softboxTexture.dispose(),s.pmremTarget.dispose(),s=vr(e),t.environment=s.envMap},keyRim:a,counterRim:i,cursorLight:r,updatePointer:d,updateAtmosphere:(w,M,v=0)=>{const b=Number.isFinite(M)?Math.max(0,Math.min(1,M)):0,S=Number.isFinite(v)?v:0;if(w===m&&Math.abs(b-u)<1e-4&&Math.abs(S-l)<.001)return;w!==m&&(h=-1,m=w),u=b,l=S;const T=Wc(b,ys),P=oa(b),A=la(b),E=A?A.localT:0,k=T+P*.012,_=ys.getHex();w.background instanceof I?_!==h&&w.background.copy(ys):(o.copy(ys),w.background=o),w.fog instanceof fa?(_!==h&&w.fog.color.copy(ys),w.fog.density=k):(n.color.copy(ys),n.density=k,w.fog=n),a.intensity=2.4+P*1.2,i.intensity=2.25+P*1.15,w.environmentIntensity=1.25+P*.33,r.intensity=1.5+P*.8,Oc(b,mr),i.color.copy(mr);const R=b*Math.PI*1.4,Z=Math.sin(E*Math.PI*2)*P*1.15,z=Math.sin(S*.65)*.08,oe=5*Math.cos(R*.25)+1.8*Math.sin(R*.5),Y=6-Math.sin(R)*.85+z,pe=-4+Math.sin(R*.35)*1.1,W=Math.cos(Z),be=Math.sin(Z);a.position.set(oe*W-pe*be,Y,oe*be+pe*W);const j=-6*Math.cos(R*.22)-1.2*Math.sin(R*.45),he=2.5+Math.cos(R*.7)*.75-z,U=-3.5-Math.cos(R*.3)*.9,N=Math.cos(-Z),Q=Math.sin(-Z);i.position.set(j*N-U*Q,he,j*Q+U*N),h=_},dispose:()=>{t.environment===s.envMap&&(t.environment=null);const w=[a,i,r];for(const M of w)t.remove(M),M.dispose();s.softboxTexture.dispose(),s.pmremTarget.dispose()}}}const _t=640,Zt=960,Xr=768,Vc=1152,L={backdropTop:"#0B0B17",backdropMid:"#131126",backdropBottom:"#090A14",coolMistPearl:"#ECEAF4",silverLavender:"#9D9AB5",smokedAmethyst:"#6E56CF",electricIris:"#9B87F5",softVioletGlow:"#C4B5FD",frameStroke:"rgba(196, 181, 253, 0.38)",hairlineSoft:"rgba(196, 181, 253, 0.26)",gridLine:"rgba(157, 154, 181, 0.22)"},Hc='"Playfair Display", "Cormorant Garamond", Georgia, "Times New Roman", serif',$e='"JetBrains Mono", "SF Mono", "Fira Code", ui-monospace, Menlo, monospace',Xc='"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif',C={x:48,y:216,w:544,h:522};function Yc(e,t){const s=e.createLinearGradient(0,0,0,Zt);s.addColorStop(0,L.backdropTop),s.addColorStop(.48,L.backdropMid),s.addColorStop(1,L.backdropBottom),e.fillStyle=s,e.fillRect(0,0,_t,Zt);const o=e.createRadialGradient(_t*.5,Zt*.46,24,_t*.5,Zt*.46,360);o.addColorStop(0,"rgba(110, 86, 207, 0.15)"),o.addColorStop(.55,"rgba(24, 20, 44, 0.08)"),o.addColorStop(1,"rgba(7, 7, 13, 0)"),e.fillStyle=o,e.fillRect(0,0,_t,Zt);const n=e.createRadialGradient(_t*.5,Zt*.5,_t*.28,_t*.5,Zt*.5,Zt*.64);n.addColorStop(0,"rgba(7, 7, 13, 0)"),n.addColorStop(1,"rgba(7, 7, 13, 0.52)"),e.fillStyle=n,e.fillRect(0,0,_t,Zt);const a=24,i=_t-a*2,r=Zt-a*2;e.strokeStyle=L.frameStroke,e.lineWidth=1,e.strokeRect(a+.5,a+.5,i-1,r-1);const p=12,c=[[a,a,1,1],[_t-a,a,-1,1],[a,Zt-a,1,-1],[_t-a,Zt-a,-1,-1]];e.strokeStyle="rgba(196, 181, 253, 0.78)",e.lineWidth=1.25;for(const[h,m,f,y]of c)e.beginPath(),e.moveTo(h,m+y*p),e.lineTo(h,m),e.lineTo(h+f*p,m),e.stroke(),e.beginPath(),e.moveTo(h-f*6,m),e.lineTo(h-f*2,m),e.moveTo(h,m-y*6),e.lineTo(h,m-y*2),e.stroke();e.save(),e.font=`600 18px ${$e}`,e.fillStyle=L.softVioletGlow,e.textBaseline="middle",e.textAlign="left",e.fillText(t.index,48,68),e.strokeStyle="rgba(155, 135, 245, 0.55)",e.lineWidth=1,e.beginPath(),e.moveTo(84,68),e.lineTo(132,68),e.stroke(),e.font=`500 11px ${$e}`,e.fillStyle=L.silverLavender,e.textAlign="right",e.fillText(`PLATE // ${t.index}`,_t-48,68),e.font=`700 36px ${Hc}`,e.fillStyle=L.coolMistPearl,e.textAlign="left",e.textBaseline="alphabetic",e.fillText(t.title,48,128),e.font=`500 13px ${$e}`,e.fillStyle=L.silverLavender,e.fillText(t.subtitle,49,162),e.strokeStyle=L.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(48,192.5),e.lineTo(_t-48,192.5),e.stroke(),e.strokeStyle=L.electricIris,e.lineWidth=2,e.beginPath(),e.moveTo(48,192.5),e.lineTo(96,192.5),e.stroke(),e.fillStyle="rgba(7, 7, 13, 0.48)",e.fillRect(C.x,C.y,C.w,C.h),e.strokeStyle="rgba(157, 154, 181, 0.26)",e.lineWidth=1,e.strokeRect(C.x+.5,C.y+.5,C.w-1,C.h-1);const d=7;e.strokeStyle="rgba(196, 181, 253, 0.45)";const u=[[C.x,C.y,1,1],[C.x+C.w,C.y,-1,1],[C.x,C.y+C.h,1,-1],[C.x+C.w,C.y+C.h,-1,-1]];for(const[h,m,f,y]of u)e.beginPath(),e.moveTo(h,m+y*d),e.lineTo(h,m),e.lineTo(h+f*d,m),e.stroke();e.strokeStyle=L.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(48,762.5),e.lineTo(_t-48,762.5),e.stroke(),e.font=`500 11px ${$e}`,e.fillStyle="rgba(157, 154, 181, 0.82)",e.textAlign="left",e.fillText("SYSTEM SPECIFICATION",48,796),e.fillText("ARCHITECTURE",332,796),e.font=`500 13px ${$e}`,e.fillStyle=L.coolMistPearl,e.fillText(t.metaLeft,48,822),e.fillText(t.metaRight,332,822);const l=890;e.strokeStyle="rgba(157, 154, 181, 0.34)",e.lineWidth=1,e.beginPath(),e.moveTo(48,l),e.lineTo(220,l),e.stroke();for(let h=0;h<=8;h++){const m=48+h*21.5,f=h%4===0?6:3;e.beginPath(),e.moveTo(m,l-f),e.lineTo(m,l+1),e.stroke()}e.font=`500 10px ${$e}`,e.fillStyle="rgba(157, 154, 181, 0.75)",e.textAlign="right",e.fillText(t.id.toUpperCase(),_t-48,l+3),e.restore()}function qc(e,t,s,o,n,a){const i=Math.min(a,o/2,n/2);e.beginPath(),e.moveTo(t+i,s),e.lineTo(t+o-i,s),e.quadraticCurveTo(t+o,s,t+o,s+i),e.lineTo(t+o,s+n-i),e.quadraticCurveTo(t+o,s+n,t+o-i,s+n),e.lineTo(t+i,s+n),e.quadraticCurveTo(t,s+n,t,s+n-i),e.lineTo(t,s+i),e.quadraticCurveTo(t,s,t+i,s),e.closePath()}function $c(e){e.save(),e.beginPath(),e.rect(C.x+1,C.y+1,C.w-2,C.h-2),e.clip(),e.strokeStyle=L.gridLine,e.lineWidth=1;for(let u=C.x+48;u<C.x+C.w;u+=48)e.beginPath(),e.moveTo(u+.5,C.y),e.lineTo(u+.5,C.y+C.h),e.stroke();e.font=`500 11px ${$e}`,e.fillStyle=L.silverLavender,e.fillText("VOLUMETRIC B-SCAN STACK // Z = 01..14",C.x+22,C.y+28);const t=14,s=C.x+40,o=C.w-92,n=96;for(let u=0;u<t;u++){const l=u/(t-1),h=(1-l)*24,m=C.y+108+l*168,f=[],y=[];for(let g=0;g<=n;g++){const w=g/n,M=s+h+w*o,v=(w-.41)/.085,b=(w-.62)/.075,S=(w-.27)/.06,T=34*Math.exp(-(v*v)),P=22*Math.exp(-(b*b)),A=12*Math.exp(-(S*S)),E=.35+.65*Math.sin(Math.PI*(.15+.72*l)),k=Math.sin(w*28+u*.9)*1.6,_=m-(T+P+A)*E+k,R=(w-.5)/.14,Z=20*Math.exp(-(R*R)),z=m-34+Z*(.5+.5*l)+Math.cos(w*18+u)*1.1;f.push([M,_]),y.push([M,z])}e.beginPath(),e.moveTo(f[0][0],f[0][1]);for(let g=1;g<f.length;g++)e.lineTo(f[g][0],f[g][1]);if(e.lineTo(f[f.length-1][0],m+26),e.lineTo(f[0][0],m+26),e.closePath(),e.fillStyle="rgba(11, 11, 23, 0.9)",e.fill(),u%2===0||u===t-1){e.beginPath(),e.moveTo(y[0][0],y[0][1]);for(let g=1;g<y.length;g++)e.lineTo(y[g][0],y[g][1]);e.strokeStyle=u===t-1?"rgba(157, 154, 181, 0.66)":"rgba(157, 154, 181, 0.28)",e.lineWidth=1,e.stroke()}e.beginPath(),e.moveTo(f[0][0],f[0][1]);for(let g=1;g<f.length;g++)e.lineTo(f[g][0],f[g][1]);u===t-1?(e.strokeStyle=L.coolMistPearl,e.lineWidth=2.1):u>=t-5?(e.strokeStyle=L.electricIris,e.lineWidth=1.4):(e.strokeStyle=L.smokedAmethyst,e.lineWidth=1.1),e.stroke()}const a=C.y+306;e.strokeStyle=L.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(C.x+20,a),e.lineTo(C.x+C.w-20,a),e.stroke(),e.font=`500 11px ${$e}`,e.fillStyle=L.silverLavender,e.fillText("RPE SURFACE",C.x+22,a+24),e.textAlign="right",e.fillStyle=L.softVioletGlow,e.fillText("ILLUSTRATIVE",C.x+C.w-22,a+24),e.textAlign="left";const i=C.x+36,r=a+38,p=C.w-72,c=152;e.fillStyle="rgba(14, 15, 31, 0.72)",e.fillRect(i,r,p,c),e.strokeStyle="rgba(155, 135, 245, 0.36)",e.strokeRect(i+.5,r+.5,p-1,c-1),e.strokeStyle="rgba(157, 154, 181, 0.26)",e.beginPath(),e.moveTo(i+p*.5,r),e.lineTo(i+p*.5,r+c),e.moveTo(i,r+c*.5),e.lineTo(i+p,r+c*.5),e.stroke();const d=[{cx:i+p*.4,cy:r+c*.52,rx:98,ry:56,rings:6,angle:-.18},{cx:i+p*.67,cy:r+c*.46,rx:68,ry:42,rings:5,angle:.22}];for(const u of d){for(let l=u.rings;l>=1;l--){const h=l/u.rings;e.save(),e.translate(u.cx,u.cy),e.rotate(u.angle),e.beginPath();const m=48;for(let f=0;f<=m;f++){const y=f/m*Math.PI*2,g=1+.06*Math.sin(y*3+l)+.04*Math.cos(y*2),w=Math.cos(y)*u.rx*h*g,M=Math.sin(y)*u.ry*h*g;f===0?e.moveTo(w,M):e.lineTo(w,M)}e.closePath(),l===1?(e.fillStyle="rgba(236, 234, 244, 0.16)",e.fill(),e.strokeStyle=L.coolMistPearl,e.lineWidth=1.5):l<=3?(e.strokeStyle=L.electricIris,e.lineWidth=1.2):(e.strokeStyle="rgba(110, 86, 207, 0.78)",e.lineWidth=1),e.stroke(),e.restore()}e.fillStyle=L.coolMistPearl,e.beginPath(),e.arc(u.cx,u.cy,2.5,0,Math.PI*2),e.fill()}e.restore()}function Zc(e){e.save(),e.beginPath(),e.rect(C.x+1,C.y+1,C.w-2,C.h-2),e.clip(),e.fillStyle="rgba(157, 154, 181, 0.25)";for(let v=C.x+28;v<C.x+C.w-16;v+=28)for(let b=C.y+28;b<C.y+C.h-16;b+=28)e.fillRect(v,b,1.5,1.5);e.font=`500 11px ${$e}`,e.fillStyle=L.silverLavender,e.fillText("SERVICE OVERVIEW // AMQP + REST",C.x+22,C.y+28);const t=(v,b,S,T,P,A,E=!1)=>{e.fillStyle=E?"rgba(24, 20, 44, 0.94)":"rgba(14, 15, 31, 0.94)",qc(e,v,b,S,T,4),e.fill(),e.strokeStyle=E?L.electricIris:"rgba(196, 181, 253, 0.46)",e.lineWidth=E?1.5:1,e.stroke(),e.fillStyle=E?L.coolMistPearl:L.electricIris,e.beginPath(),e.arc(v+12,b+14,2.5,0,Math.PI*2),e.fill(),e.font=`600 13px ${Xc}`,e.fillStyle=L.coolMistPearl,e.textAlign="center",e.fillText(P,v+S/2,b+T*.48),e.font=`500 10px ${$e}`,e.fillStyle=L.silverLavender,e.fillText(A,v+S/2,b+T*.78),e.textAlign="left"},s=(v,b)=>{e.fillStyle=L.coolMistPearl,e.beginPath(),e.arc(v,b,2.5,0,Math.PI*2),e.fill()},o={x:C.x+172,y:C.y+52,w:200,h:56},n=C.y+188,a=114,i=72,r=16,p=C.x+(C.w-(a*4+r*3))/2,c=[{title:"AUTH",sub:"JWT · RBAC",x:p,accent:!1},{title:"DEVICE",sub:"FASTAPI · IOT",x:p+(a+r),accent:!1},{title:"MONITOR",sub:"ALERTS",x:p+(a+r)*2,accent:!1},{title:"CHAT",sub:"PHI-3 LLM",x:p+(a+r)*3,accent:!0}],d=C.y+382,u=216,l=68,h={x:C.x+44,y:d,w:u,h:l},m={x:C.x+C.w-44-u,y:d,w:u,h:l},f=C.y+146,y=o.x+o.w/2,g=o.y+o.h;e.strokeStyle="rgba(196, 181, 253, 0.56)",e.lineWidth=1.1,e.beginPath(),e.moveTo(y,g),e.lineTo(y,f),e.moveTo(c[0].x+a/2,f),e.lineTo(c[3].x+a/2,f);for(const v of c){const b=v.x+a/2;e.moveTo(b,f),e.lineTo(b,n)}e.stroke();const w=C.y+314,M=C.y+340;e.strokeStyle="rgba(155, 135, 245, 0.74)",e.lineWidth=1.2,e.beginPath();for(const v of[0,1,2,3]){const b=c[v].x+a/2-12;e.moveTo(b,n+i),e.lineTo(b,w)}e.moveTo(c[0].x+a/2-12,w),e.lineTo(c[3].x+a/2-12,w),e.moveTo(h.x+h.w*.45,w),e.lineTo(h.x+h.w*.45,h.y),e.stroke(),e.strokeStyle="rgba(157, 154, 181, 0.54)",e.lineWidth=1.1,e.setLineDash([4,3]),e.beginPath();for(const v of[0,1,2]){const b=c[v].x+a/2+14;e.moveTo(b,n+i),e.lineTo(b,M)}e.moveTo(c[0].x+a/2+14,M),e.lineTo(m.x+m.w*.55,M),e.moveTo(m.x+m.w*.55,M),e.lineTo(m.x+m.w*.55,m.y),e.stroke(),e.setLineDash([]),t(o.x,o.y,o.w,o.h,"TRAEFIK","REVERSE PROXY · JWT",!0),s(y,g);for(const v of c)t(v.x,n,a,i,v.title,v.sub,v.accent),s(v.x+a/2,n);t(h.x,h.y,h.w,h.h,"RABBITMQ","AMQP EVENT BROKER",!0),t(m.x,m.y,m.w,m.h,"POSTGRES","RELATIONAL STORE",!1),s(h.x+h.w*.45,h.y),s(m.x+m.w*.55,m.y),e.font=`500 10px ${$e}`,e.fillStyle=L.softVioletGlow,e.fillText("HTTP ROUTE",y+10,C.y+132),e.fillStyle=L.silverLavender,e.fillText("QUEUE",c[3].x+a/2-2,w-7),e.fillText("SQL",m.x+m.w*.55+10,M+14),e.restore()}function jc(e){e.save(),e.beginPath(),e.rect(C.x+1,C.y+1,C.w-2,C.h-2),e.clip();const t=C.x+24,s=C.y+44,o=C.w-48,n=166;e.font=`500 11px ${$e}`,e.fillStyle=L.silverLavender,e.fillText("CARDIAC TELEMETRY // ECG + SPO2",t,C.y+28),e.textAlign="right",e.fillStyle=L.softVioletGlow,e.fillText("ILLUSTRATIVE",t+o,C.y+28),e.textAlign="left",e.fillStyle="rgba(11, 11, 23, 0.72)",e.fillRect(t,s,o,n),e.strokeStyle="rgba(157, 154, 181, 0.32)",e.lineWidth=1,e.strokeRect(t+.5,s+.5,o-1,n-1),e.strokeStyle=L.gridLine;for(let m=t+36;m<t+o;m+=36)e.beginPath(),e.moveTo(m+.5,s),e.lineTo(m+.5,s+n),e.stroke();for(let m=s+33;m<s+n;m+=33)e.beginPath(),e.moveTo(t,m+.5),e.lineTo(t+o,m+.5),e.stroke();const a=s+72;e.beginPath();const i=260;for(let m=0;m<=i;m++){const f=m/i,y=t+8+f*(o-16),g=f*4.4%1;let w=0;if(g>.12&&g<.22)w=-8*Math.sin((g-.12)/.1*Math.PI);else if(g>=.27&&g<.31)w=10*((g-.27)/.04);else if(g>=.31&&g<.35){const v=(g-.31)/.04;w=10-62*(v<.5?v*2:(1-v)*2)}else if(g>=.35&&g<.4){const v=(g-.35)/.05;w=16*Math.sin(v*Math.PI)}else g>=.5&&g<.68&&(w=-14*Math.sin((g-.5)/.18*Math.PI));const M=a+w;m===0?e.moveTo(y,M):e.lineTo(y,M)}e.strokeStyle="rgba(155, 135, 245, 0.46)",e.lineWidth=4,e.stroke(),e.strokeStyle=L.coolMistPearl,e.lineWidth=1.6,e.stroke();const r=s+132;e.beginPath();for(let m=0;m<=i;m++){const f=m/i,y=t+8+f*(o-16),g=(f*4.4+.85)%1,w=(g-.24)/.11,M=(g-.48)/.14,v=Math.exp(-(w*w))*20+Math.exp(-(M*M))*8,b=r-v;m===0?e.moveTo(y,b):e.lineTo(y,b)}e.strokeStyle=L.electricIris,e.lineWidth=1.35,e.stroke();const p=C.y+236;e.strokeStyle=L.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(t,p),e.lineTo(t+o,p),e.stroke(),e.font=`500 11px ${$e}`,e.fillStyle=L.silverLavender,e.fillText("LIME FEATURE ATTRIBUTION // XGBOOST",t,p+26),e.textAlign="right",e.fillStyle=L.softVioletGlow,e.fillText("ONE TEST CASE",t+o,p+26),e.textAlign="left";const c=C.x+336,d=760,u=p+56,l=34;e.strokeStyle="rgba(196, 181, 253, 0.46)",e.beginPath(),e.moveTo(c+.5,p+40),e.lineTo(c+.5,u+l*5+22),e.stroke(),e.font=`500 10px ${$e}`,e.fillStyle="rgba(157, 154, 181, 0.82)",e.textAlign="center",e.fillText("0.00",c,u+l*5+36),e.fillText("-0.1",c-d*.1,u+l*5+36),e.fillText("+0.1",c+d*.1,u+l*5+36),e.textAlign="left",[{label:"MIN O2 SATURATION",weight:.124},{label:"MAX HEART RATE",weight:-.088},{label:"MEAN TEMPERATURE",weight:-.073},{label:"MEAN HEART RATE",weight:-.0546},{label:"MAX DIASTOLIC BP",weight:.05},{label:"MIN TEMPERATURE",weight:-.043}].forEach((m,f)=>{const y=u+f*l;e.strokeStyle="rgba(157, 154, 181, 0.19)",e.beginPath(),e.moveTo(t,y+7),e.lineTo(t+o,y+7),e.stroke(),e.font=`500 11px ${$e}`,e.fillStyle=L.coolMistPearl,e.textAlign="left",e.fillText(m.label,t,y+11);const g=Math.abs(m.weight)*d,w=12,M=m.weight>=0?c:c-g;e.fillStyle=m.weight>=0?"rgba(155, 135, 245, 0.36)":"rgba(110, 86, 207, 0.32)",e.fillRect(M,y+1,g,w),e.strokeStyle=m.weight>=0?L.softVioletGlow:L.smokedAmethyst,e.lineWidth=1.2,e.strokeRect(M+.5,y+1.5,g-1,w-1);const v=`${m.weight>=0?"+":""}${m.weight.toFixed(2)}`;e.font=`500 11px ${$e}`,e.fillStyle=m.weight>=0?L.softVioletGlow:L.silverLavender,m.weight>=0?(e.textAlign="left",e.fillText(v,M+g+8,y+11)):(e.textAlign="right",e.fillText(v,M-8,y+11))}),e.restore()}function Pn(e,t,s){if(e.children!==null){for(const r of e.children)if(t.x>=r.x&&t.x<=r.x+r.w&&t.y>=r.y&&t.y<=r.y+r.h){Pn(r,t,s);return}return}if(e.point===null||e.depth>=s){e.point=t;return}const o=e.w/2,n=e.h/2,a=e.depth+1;e.children=[{x:e.x,y:e.y,w:o,h:n,depth:a,point:null,children:null},{x:e.x+o,y:e.y,w:o,h:n,depth:a,point:null,children:null},{x:e.x,y:e.y+n,w:o,h:n,depth:a,point:null,children:null},{x:e.x+o,y:e.y+n,w:o,h:n,depth:a,point:null,children:null}];const i=e.point;e.point=null,Pn(e,i,s),Pn(e,t,s)}function Qc(e){e.save(),e.beginPath(),e.rect(C.x+1,C.y+1,C.w-2,C.h-2),e.clip(),e.font=`500 11px ${$e}`,e.fillStyle=L.silverLavender,e.fillText("POINT QUADTREE SPATIAL PARTITION",C.x+24,C.y+28),e.textAlign="right",e.fillStyle=L.softVioletGlow,e.fillText("RADIUS SEARCH",C.x+C.w-24,C.y+28),e.textAlign="left";const t=420,s=C.x+(C.w-t)/2,o=C.y+48;e.fillStyle="rgba(11, 11, 23, 0.78)",e.fillRect(s,o,t,t),e.strokeStyle="rgba(196, 181, 253, 0.52)",e.lineWidth=1.2,e.strokeRect(s+.5,o+.5,t-1,t-1);const n=[[.14,.18],[.24,.32],[.39,.21],[.72,.16],[.85,.28],[.64,.34],[.17,.61],[.31,.74],[.19,.84],[.81,.79],[.69,.86],[.88,.62],[.44,.43],[.49,.51],[.54,.47],[.58,.55],[.47,.61],[.61,.46],[.52,.64],[.38,.53],[.66,.59],[.42,.57]],a={x:s,y:o,w:t,h:t,depth:0,point:null,children:null},i=n.map(([h,m])=>({x:s+h*t,y:o+m*t}));for(const h of i)Pn(a,h,5);const r=h=>{if(!h.children)return;const m=h.x+h.w/2,f=h.y+h.h/2,y=Math.max(.24,.58-h.depth*.08);e.strokeStyle=`rgba(196, 181, 253, ${y.toFixed(2)})`,e.lineWidth=h.depth===0?1.2:1,e.beginPath(),e.moveTo(m,h.y),e.lineTo(m,h.y+h.h),e.moveTo(h.x,f),e.lineTo(h.x+h.w,f),e.stroke();for(const g of h.children)r(g)};r(a);const p=s+.51*t,c=o+.53*t,d=.175*t,u=e.createRadialGradient(p,c,6,p,c,d);u.addColorStop(0,"rgba(155, 135, 245, 0.22)"),u.addColorStop(1,"rgba(110, 86, 207, 0.05)"),e.fillStyle=u,e.beginPath(),e.arc(p,c,d,0,Math.PI*2),e.fill(),e.strokeStyle=L.softVioletGlow,e.lineWidth=1.4,e.setLineDash([5,4]),e.beginPath(),e.arc(p,c,d,0,Math.PI*2),e.stroke(),e.setLineDash([]);let l=0;for(const h of i)Math.hypot(h.x-p,h.y-c)<=d?(l++,e.strokeStyle="rgba(236, 234, 244, 0.46)",e.lineWidth=1,e.beginPath(),e.moveTo(p,c),e.lineTo(h.x,h.y),e.stroke(),e.strokeStyle=L.electricIris,e.lineWidth=1.3,e.beginPath(),e.arc(h.x,h.y,6,0,Math.PI*2),e.stroke(),e.fillStyle=L.coolMistPearl,e.beginPath(),e.arc(h.x,h.y,3,0,Math.PI*2),e.fill()):(e.fillStyle="rgba(157, 154, 181, 0.78)",e.beginPath(),e.arc(h.x,h.y,3,0,Math.PI*2),e.fill());e.strokeStyle=L.coolMistPearl,e.lineWidth=1.5,e.beginPath(),e.moveTo(p-7,c),e.lineTo(p+7,c),e.moveTo(p,c-7),e.lineTo(p,c+7),e.stroke(),e.font=`500 11px ${$e}`,e.fillStyle=L.softVioletGlow,e.fillText(`POINTS IN RADIUS: ${l}`,s,o+t+28),e.restore()}function Kc(e){e.save(),e.beginPath(),e.rect(C.x+1,C.y+1,C.w-2,C.h-2),e.clip(),e.font=`500 11px ${$e}`,e.fillStyle=L.silverLavender,e.fillText("64-BIT SIMD MMX DATAPATH // 4×16-BIT LANES",C.x+22,C.y+28);const t=4,s=104,o=18,n=t*s+(t-1)*o,a=C.x+(C.w-n)/2,i=C.y+48,r=34;e.fillStyle="rgba(14, 15, 31, 0.9)",e.fillRect(a,i,n,r),e.strokeStyle="rgba(196, 181, 253, 0.56)",e.lineWidth=1.2,e.strokeRect(a+.5,i+.5,n-1,r-1);const p=C.y+102;e.fillRect(a,p,n,r),e.strokeRect(a+.5,p+.5,n-1,r-1);const c=["[63:48]","[47:32]","[31:16]","[15:00]"],d=C.y+172,u=44,l=C.y+248;e.fillStyle="rgba(24, 20, 44, 0.94)",e.fillRect(a,l,n,r),e.strokeStyle=L.electricIris,e.lineWidth=1.4,e.strokeRect(a+.5,l+.5,n-1,r-1);for(let P=0;P<t;P++){const A=a+P*(s+o),E=A+s/2;if(P>0){const k=A-o/2;e.strokeStyle="rgba(157, 154, 181, 0.38)",e.lineWidth=1,e.beginPath(),e.moveTo(k,i),e.lineTo(k,i+r),e.moveTo(k,p),e.lineTo(k,p+r),e.moveTo(k,l),e.lineTo(k,l+r),e.stroke()}e.font=`500 10px ${$e}`,e.fillStyle=L.coolMistPearl,e.textAlign="center",e.fillText(`A${3-P} ${c[P]}`,E,i+21),e.fillText(`B${3-P} ${c[P]}`,E,p+21),e.fillStyle=L.softVioletGlow,e.fillText(`OUT${3-P}`,E,l+21),e.strokeStyle="rgba(196, 181, 253, 0.54)",e.lineWidth=1.1,e.beginPath(),e.moveTo(E-18,i+r),e.lineTo(E-18,d),e.moveTo(E+18,p+r),e.lineTo(E+18,d),e.moveTo(E,d+u),e.lineTo(E,l),e.stroke(),e.fillStyle="rgba(14, 15, 31, 0.96)",e.beginPath(),e.moveTo(A+4,d),e.lineTo(A+s-4,d),e.lineTo(A+s-14,d+u),e.lineTo(A+14,d+u),e.closePath(),e.fill(),e.strokeStyle=L.electricIris,e.lineWidth=1.3,e.stroke(),e.font=`600 11px ${$e}`,e.fillStyle=L.coolMistPearl,e.fillText(`ALU ${3-P}`,E,d+20),e.font=`500 9px ${$e}`,e.fillStyle=L.silverLavender,e.fillText("PADDW",E,d+34)}e.textAlign="left";const h=C.y+312;e.strokeStyle=L.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(C.x+22,h),e.lineTo(C.x+C.w-22,h),e.stroke(),e.font=`500 11px ${$e}`,e.fillStyle=L.silverLavender,e.fillText("TIMING AT 100 MHZ // ILLUSTRATIVE",C.x+22,h+24);const m=C.x+22,f=C.x+114,y=C.w-138,g=6,w=y/g;e.strokeStyle="rgba(157, 154, 181, 0.26)",e.setLineDash([3,3]);for(let P=0;P<=g;P++){const A=f+P*w;e.beginPath(),e.moveTo(A,h+40),e.lineTo(A,h+190),e.stroke()}e.setLineDash([]);const M=h+58;e.font=`500 11px ${$e}`,e.fillStyle=L.silverLavender,e.fillText("CLK",m,M+4),e.strokeStyle=L.silverLavender,e.lineWidth=1.2,e.beginPath();for(let P=0;P<g;P++){const A=f+P*w,E=A+w*.5,k=A+w;P===0&&e.moveTo(A,M+10),e.lineTo(A,M-10),e.lineTo(E,M-10),e.lineTo(E,M+10),e.lineTo(k,M+10)}e.stroke();const v=h+100;e.fillStyle=L.softVioletGlow,e.fillText("SIMD_EN",m,v+4),e.strokeStyle=L.electricIris,e.lineWidth=1.4,e.beginPath(),e.moveTo(f,v+10),e.lineTo(f+w,v+10),e.lineTo(f+w,v-10),e.lineTo(f+w*5,v-10),e.lineTo(f+w*5,v+10),e.lineTo(f+y,v+10),e.stroke();const b=h+142;e.fillStyle=L.silverLavender,e.fillText("VALID",m,b+4),e.strokeStyle=L.softVioletGlow,e.lineWidth=1.3,e.beginPath(),e.moveTo(f,b+10),e.lineTo(f+w*2,b+10),e.lineTo(f+w*2,b-10),e.lineTo(f+w*5.4,b-10),e.lineTo(f+w*5.4,b+10),e.lineTo(f+y,b+10),e.stroke();const S=h+182;e.fillStyle=L.coolMistPearl,e.fillText("DATA64",m,S+4);const T=["IDLE","0x4A10","0x8F2C","0xC4B5","0xECEA","SYNC"];e.strokeStyle=L.coolMistPearl,e.lineWidth=1.25;for(let P=0;P<g;P++){const A=f+P*w,E=A+w,k=5;e.beginPath(),e.moveTo(A,S),e.lineTo(A+k,S-11),e.lineTo(E-k,S-11),e.lineTo(E,S),e.lineTo(E-k,S+11),e.lineTo(A+k,S+11),e.closePath(),e.fillStyle=P>=1&&P<=4?"rgba(155, 135, 245, 0.14)":"rgba(14, 15, 31, 0.6)",e.fill(),e.stroke(),e.font=`500 9px ${$e}`,e.fillStyle=L.coolMistPearl,e.textAlign="center",e.fillText(T[P],(A+E)/2,S+3)}e.textAlign="left",e.restore()}function Jc(e){e.save(),e.beginPath(),e.rect(C.x+1,C.y+1,C.w-2,C.h-2),e.clip(),e.font=`500 11px ${$e}`,e.fillStyle=L.silverLavender,e.fillText("RACE TRACK // ILLUSTRATIVE",C.x+22,C.y+28);const t=C.y+56,s=C.x+C.w*.5,o=C.y+286;e.strokeStyle="rgba(157, 154, 181, 0.24)",e.lineWidth=1;for(let M=-6;M<=6;M++)e.beginPath(),e.moveTo(s+M*24,t),e.lineTo(s+M*84,o),e.stroke();for(let M=0;M<=6;M++){const v=Math.pow(M/6,1.7),b=t+v*(o-t);e.beginPath(),e.moveTo(C.x+20,b),e.lineTo(C.x+C.w-20,b),e.stroke()}const n=120,a=[],i=[],r=[];for(let M=0;M<=n;M++){const v=M/n*Math.PI*2,b=1+.24*Math.cos(v*2)-.16*Math.sin(v*3)+.1*Math.cos(v*4+.6),S=Math.cos(v)*b*185,T=Math.sin(v)*b*145,P=Math.sin(v*2+.5)*18,A=.01,E=1+.24*Math.cos((v+A)*2)-.16*Math.sin((v+A)*3)+.1*Math.cos((v+A)*4+.6),k=Math.cos(v+A)*E*185-S,_=Math.sin(v+A)*E*145-T,R=Math.hypot(k,_)||1,Z=-_/R,z=k/R,oe=(pe,W,be)=>{const U=W*.54-be*.84,Q=390/(W*.84+be*.54+460);return[s+pe*Q,C.y+178+U*Q*.85]},Y=17;r.push(oe(S,P,T)),a.push(oe(S-Z*Y,P,T-z*Y)),i.push(oe(S+Z*Y,P,T+z*Y))}e.strokeStyle="rgba(110, 86, 207, 0.66)",e.lineWidth=1;for(let M=0;M<n;M+=3)e.beginPath(),e.moveTo(a[M][0],a[M][1]),e.lineTo(i[M][0],i[M][1]),e.stroke();const p=(M,v,b,S=!1)=>{e.beginPath(),e.moveTo(M[0][0],M[0][1]);for(let T=1;T<M.length;T++)e.lineTo(M[T][0],M[T][1]);e.strokeStyle=v,e.lineWidth=b,S&&e.setLineDash([4,4]),e.stroke(),e.setLineDash([])};p(i,L.coolMistPearl,1.5),p(a,L.electricIris,1.3),p(r,"rgba(196, 181, 253, 0.56)",1,!0);const c=r[18];e.fillStyle=L.coolMistPearl,e.beginPath(),e.arc(c[0],c[1],3.5,0,Math.PI*2),e.fill(),e.font=`500 10px ${$e}`,e.fillStyle=L.softVioletGlow;const d=C.y+306;e.strokeStyle=L.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(C.x+22,d),e.lineTo(C.x+C.w-22,d),e.stroke(),e.font=`500 11px ${$e}`,e.fillStyle=L.silverLavender,e.fillText("CAR // ILLUSTRATIVE",C.x+22,d+24);const u=C.x+30,l=d+38,h=C.w-60,m=152;e.fillStyle="rgba(11, 11, 23, 0.72)",e.fillRect(u,l,h,m),e.strokeStyle="rgba(157, 154, 181, 0.30)",e.strokeRect(u+.5,l+.5,h-1,m-1),e.strokeStyle=L.gridLine;for(let M=u+32;M<u+h;M+=32)e.beginPath(),e.moveTo(M+.5,l),e.lineTo(M+.5,l+m),e.stroke();for(let M=l+25;M<l+m;M+=25)e.beginPath(),e.moveTo(u,M+.5),e.lineTo(u+h,M+.5),e.stroke();const f=l+118,y=u+66;e.strokeStyle=L.coolMistPearl,e.lineWidth=1.6,e.beginPath(),e.moveTo(y+10,f-6),e.lineTo(y+72,f-14),e.lineTo(y+148,f-28),e.lineTo(y+178,f-46),e.lineTo(y+216,f-48),e.lineTo(y+306,f-28),e.lineTo(y+332,f-52),e.lineTo(y+354,f-52),e.lineTo(y+346,f-10),e.lineTo(y+10,f-6),e.stroke();const g=[{cx:y+78,cy:f-18,r:22},{cx:y+294,cy:f-20,r:24}];for(const M of g)e.fillStyle="rgba(11, 11, 23, 0.9)",e.beginPath(),e.arc(M.cx,M.cy,M.r,0,Math.PI*2),e.fill(),e.strokeStyle=L.softVioletGlow,e.lineWidth=1.4,e.stroke(),e.strokeStyle="rgba(157, 154, 181, 0.56)",e.lineWidth=1,e.beginPath(),e.arc(M.cx,M.cy,M.r*.48,0,Math.PI*2),e.stroke();[0,14,28].forEach((M,v)=>{const b=f-34-M;e.strokeStyle=v===0?L.electricIris:"rgba(196, 181, 253, 0.54)",e.lineWidth=v===0?1.3:1,e.beginPath(),e.moveTo(u+14,b+18),e.bezierCurveTo(y+84,b+12,y+178,b-26+M*.25,u+h-14,b-14),e.stroke()}),e.restore()}const eh=[{id:"oct-3d-drusen",index:"01",title:"OCT 3D DRUSEN",subtitle:"RESUNET · DINOV3 · RPE",metaLeft:"3D VOLUMETRIC SEGMENTATION",metaRight:"MACULAR OCT · RPE LAYER",drawDiagram:$c},{id:"energy-management-system",index:"02",title:"ENERGY SYSTEM",subtitle:"FASTAPI · RABBITMQ · PHI-3",metaLeft:"DISTRIBUTED MICROSERVICES",metaRight:"TRAEFIK · AMQP · POSTGRES",drawDiagram:Zc},{id:"icu-los-predictor",index:"03",title:"ICU PREDICTOR",subtitle:"MIMIC-III · XGBOOST · LIME",metaLeft:"CLINICAL LOS REGRESSION",metaRight:"MIMIC-III · LIME XAI",drawDiagram:jc},{id:"ride-sharing-app",index:"04",title:"RIDE SHARING",subtitle:"QUADTREE · SPRING · VAADIN",metaLeft:"SPATIAL PROXIMITY INDEX",metaRight:"SPRING BOOT · VAADIN UI",drawDiagram:Qc},{id:"fpga-mmx-embedded",index:"05",title:"SILICON & EMBEDDED",subtitle:"VHDL MMX · MIPS · C++",metaLeft:"64-BIT SIMD VHDL CORE",metaRight:"FPGA · MIPS · C++",drawDiagram:Kc},{id:"tropical-grandprix",index:"06",title:"GRAND PRIX 3D",subtitle:"C++ · OPENGL · BLENDER",metaLeft:"REAL-TIME 3D RENDERER",metaRight:"C++ · OPENGL · SHADERS",drawDiagram:Jc}],gr=512/Xr;function th(e){if(e.resolutionScale!==void 0&&Number.isFinite(e.resolutionScale))return Math.max(.5,Math.min(1,e.resolutionScale));if(e.isMobile!==void 0)return e.isMobile?gr:1;if(typeof window<"u"){const t=window.innerWidth<768,s=typeof navigator<"u"&&navigator.maxTouchPoints>0&&(window.devicePixelRatio||1)<=1.5;if(t||s)return gr}return 1}function oh(e=4){return Number.isFinite(e)?Math.max(1,Math.min(4,Math.floor(e))):4}function sh(e,t={}){const s=th(t),o=oh(t.maxAnisotropy),n=document.createElement("canvas");n.width=Math.round(Xr*s),n.height=Math.round(Vc*s);const a=n.getContext("2d");if(!a)throw new Error(`Unable to acquire 2D context for gallery plate "${e.id}"`);const i=n.width/_t,r=n.height/Zt;a.scale(i,r),Yc(a,e),e.drawDiagram(a);const p=new qo(n);p.colorSpace=hs,p.anisotropy=o,p.minFilter=Bn,p.magFilter=Zo,p.needsUpdate=!0;const c=p.dispose.bind(p);return p.dispose=()=>{c(),n.width=0,n.height=0},p}function nh(e={}){const t={};for(const s of eh)t[s.id]=sh(s,e);return t}function ah(e=4){return Number.isFinite(e)?Math.max(1,Math.min(4,Math.floor(e))):4}function Yr(e){let t=e>>>0;return()=>{t=t+1831565813|0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function rh(e,t){const s=document.createElement("canvas");s.width=e,s.height=t;const o=s.getContext("2d");if(!o)throw new Error("Unable to acquire 2D canvas context for procedural PBR texture");return{canvas:s,ctx:o}}function pa(e,t,s,{wrapS:o,wrapT:n,anisotropy:a=4,colorSpace:i=us}){const r=new Ar(e,t,s,Cr,ta);return r.wrapS=o,r.wrapT=n,r.anisotropy=a,r.colorSpace=i,r.minFilter=Bn,r.magFilter=Zo,r.generateMipmaps=!0,r.flipY=!1,r.unpackAlignment=4,r.needsUpdate=!0,r}function ih(e,{wrapS:t,wrapT:s,anisotropy:o=4,colorSpace:n=us}){const a=new qo(e);a.wrapS=t,a.wrapT=s,a.anisotropy=o,a.colorSpace=n,a.minFilter=Bn,a.magFilter=Zo,a.generateMipmaps=!0,a.needsUpdate=!0;const i=a.dispose.bind(a);return a.dispose=()=>{i(),e.width=0,e.height=0},a}function Ks(e){return e<=0?0:e>=255?255:e|0}function lh(e,t,s){const o=Math.max(0,Math.min(1,(s-e)/(t-e)));return o*o*(3-2*o)}function Mr(e,t,s,o){const n=t-1,a=s*2+1;let i=new Float32Array(e),r=new Float32Array(t);for(let p=0;p<o;p++){for(let d=0;d<t;d++){let u=0;for(let l=-s;l<=s;l++)u+=i[d+l&n];r[d]=u/a}const c=i;i=r,r=c}return i}function ch(e){const t=Yr(5351169),s=e-1,o=6,n=new Float32Array(o*e),a=new Float32Array(e);for(let l=0;l<o;l++){for(let w=0;w<e;w++)a[w]=t()*2-1;const h=Mr(a,e,9,3),m=l*e,f=t()*Math.PI*2,y=t()*Math.PI*2,g=t()*Math.PI*2;for(let w=0;w<e;w++){const M=2*Math.PI*w/e,v=.45*Math.sin(M*1+f)+.32*Math.sin(M*2+y)+.23*Math.sin(M*4+g);n[m+w]=h[w]*1.15+v*.45}}const i=new Float32Array(e);for(let l=0;l<e;l++)i[l]=t()*2-1;const r=Mr(i,e,4,3),p=new Float32Array(e),c=[{freq:3,amp:.34,phase:.4},{freq:7,amp:.24,phase:1.9},{freq:13,amp:.16,phase:3.1},{freq:21,amp:.11,phase:.8},{freq:31,amp:.07,phase:2.5}];for(let l=0;l<e;l++){const h=2*Math.PI*l/e;let m=0;for(const f of c)m+=f.amp*Math.sin(h*f.freq+f.phase);p[l]=m*.72+r[l]*.85}const d=new Int32Array(o);for(let l=0;l<o;l++)d[l]=(t()*e|0)&s;const u=new Float32Array(e*e);for(let l=0;l<e;l++){const h=l*e,m=2*Math.PI*l/e,f=p[l],y=.5+.5*Math.sin(m*2+.3),g=.5+.5*Math.cos(m*3+1.4),w=.5+.5*Math.sin(m*5+2.6),M=.5+.5*Math.cos(m*8+.9),v=.5+.5*Math.sin(m*11+4.1),b=.5+.5*Math.cos(m*15+2.2),S=1/(y+g+w+M+v+b),T=d[0],P=d[1],A=d[2],E=d[3],k=d[4],_=d[5];for(let R=0;R<e;R++){const Z=(y*n[0*e+(R+T&s)]+g*n[1*e+(R+P&s)]+w*n[2*e+(R+A&s)]+M*n[3*e+(R+E&s)]+v*n[4*e+(R+k&s)]+b*n[5*e+(R+_&s)])*S;u[h+R]=f*.68+Z*.32}}return u}function hh(e,t,s){const o=new Uint8Array(t*t*4),n=t-1,a=.08,i=.36;for(let r=0;r<t;r++){const p=r*t,c=(r-1&n)*t,d=(r+1&n)*t,u=(t-1-r)*t;for(let l=0;l<t;l++){const h=l-1&n,m=l+1&n,f=(e[p+m]-e[p+h])*a,y=(e[d+l]-e[c+l])*i,g=1/Math.sqrt(f*f+y*y+1),w=-f*g,M=-y*g,v=g,b=(u+l)*4;o[b]=Ks(128+w*127),o[b+1]=Ks(128+M*127),o[b+2]=Ks(128+v*127),o[b+3]=255}}return pa(o,t,t,{wrapS:cs,wrapT:cs,anisotropy:s,colorSpace:us})}function uh(e,t,s){const n=new Uint8Array(262144),a=t-1,i=.68,r=.32;for(let p=0;p<256;p++){const c=p*2&a,d=c+1&a,u=c*t,l=d*t,m=(.5+.5*Math.sin(2*Math.PI*2*p/256+.8)-.5)*.2,f=(255-p)*256;for(let y=0;y<256;y++){const g=y*2&a,w=g+1&a,M=(e[u+g]+e[u+w]+e[l+g]+e[l+w])*.25,v=Math.max(0,Math.min(1,.5+M*.35+m)),b=Ks((i+v*r)*255),S=(f+y)*4;n[S]=b,n[S+1]=b,n[S+2]=b,n[S+3]=255}}return pa(n,256,256,{wrapS:cs,wrapT:cs,anisotropy:s,colorSpace:us})}function ph(e=512,t=4){const{canvas:s,ctx:o}=rh(e,e),n=Yr(12667905);o.fillStyle="rgb(10, 10, 10)",o.fillRect(0,0,e,e),o.strokeStyle="rgb(22, 22, 22)",o.lineWidth=1,o.beginPath();for(let u=0;u<e;u+=32)o.moveTo(u+.5,0),o.lineTo(u+.5,e),o.moveTo(0,u+.5),o.lineTo(e,u+.5);o.stroke();const a=(u,l,h,m,f)=>{for(let y=-e;y<=e;y+=e)if(!(m+y<0||l+y>e))for(let g=-e;g<=e;g+=e)h+g<0||u+g>e||f(g,y)},i=[{x:24,y:24,w:120,h:96,c:16},{x:296,y:40,w:168,h:112,c:20},{x:56,y:280,w:156,h:140,c:18},{x:320,y:312,w:144,h:132,c:16}];o.fillStyle="rgb(30, 30, 30)",o.strokeStyle="rgb(76, 76, 76)",o.lineWidth=1.35;for(const u of i)o.beginPath(),o.moveTo(u.x+u.c,u.y),o.lineTo(u.x+u.w,u.y),o.lineTo(u.x+u.w,u.y+u.h-u.c),o.lineTo(u.x+u.w-u.c,u.y+u.h),o.lineTo(u.x,u.y+u.h),o.lineTo(u.x,u.y+u.c),o.closePath(),o.fill(),o.stroke();const r=(u,l,h,m,f)=>{o.strokeStyle=`rgb(${f}, ${f}, ${f})`,o.lineWidth=m,o.lineJoin="miter",o.lineCap="square";let y=1/0,g=1/0,w=-1/0,M=-1/0;for(let S=0;S<u.length;S++){const[T,P]=u[S];T<y&&(y=T),P<g&&(g=P),T>w&&(w=T),P>M&&(M=P)}const v=(l-1)*h/2,b=(S,T)=>{a(S-4,T-4,S+4,T+4,(P,A)=>{o.fillStyle="rgb(236, 236, 236)",o.beginPath(),o.arc(S+P,T+A,3.6,0,Math.PI*2),o.fill(),o.fillStyle="rgb(6, 6, 6)",o.beginPath(),o.arc(S+P,T+A,1.5,0,Math.PI*2),o.fill()})};for(let S=0;S<l;S++){const T=S*h-v,P=m;a(y+T-P,g+T-P,w+T+P,M+T+P,(R,Z)=>{o.beginPath();for(let z=0;z<u.length;z++){const[oe,Y]=u[z],pe=oe+T+R,W=Y+T+Z;z===0?o.moveTo(pe,W):o.lineTo(pe,W)}o.stroke()});const[A,E]=u[0],[k,_]=u[u.length-1];b(A+T,E+T),b(k+T,_+T)}};r([[48,80],[160,80],[208,128],[208,240],[256,288],[384,288]],5,6,2.1,224),r([[80,448],[80,336],[128,288],[128,192],[176,144],[304,144]],4,5.5,1.8,198),r([[368,48],[368,144],[416,192],[416,368],[368,416],[240,416]],4,5.5,1.75,206),r([[16,208],[96,208],[128,240],[128,256],[288,256],[336,208],[480,208]],3,5,1.5,178),r([[240,-32],[240,48],[272,80],[272,176]],3,5,1.4,172),r([[-32,384],[48,384],[80,352],[192,352],[224,384],[224,480]],3,5,1.4,172);const p=(u,l,h,m)=>{o.fillStyle="rgb(36, 36, 36)",o.fillRect(u-h,l-h,h*2,h*2),o.strokeStyle="rgb(118, 118, 118)",o.lineWidth=1.3,o.strokeRect(u-h,l-h,h*2,h*2);const f=h*.48;o.fillStyle="rgb(190, 190, 190)",o.fillRect(u-f,l-f,f*2,f*2),o.fillStyle="rgb(242, 242, 242)";const y=h*1.44,g=y/Math.max(1,m-1);for(let w=0;w<m;w++){const M=-y/2+w*g;o.fillRect(u+M-2.2,l-h-6,4.4,8),o.fillRect(u+M-2.2,l+h-2,4.4,8),o.fillRect(u-h-6,l+M-2.2,8,4.4),o.fillRect(u+h-2,l+M-2.2,8,4.4)}};p(104,80,26,6),p(384,384,30,7);const c=336,d=96;o.strokeStyle="rgb(94, 94, 94)",o.lineWidth=1.1,o.strokeRect(c-10,d-10,84,84);for(let u=0;u<6;u++)for(let l=0;l<6;l++){const h=c+l*12.5,m=d+u*12.5;o.fillStyle=(l+u)%3===0?"rgb(236, 236, 236)":"rgb(190, 190, 190)",o.beginPath(),o.arc(h,m,2.4,0,Math.PI*2),o.fill()}for(let u=0;u<42;u++){const l=16+(n()*30|0)*16,h=16+(n()*30|0)*16,m=2.8+n()*1.3;o.fillStyle="rgb(220, 220, 220)",o.beginPath(),o.arc(l,h,m,0,Math.PI*2),o.fill(),o.fillStyle="rgb(6, 6, 6)",o.beginPath(),o.arc(l,h,m*.42,0,Math.PI*2),o.fill()}return ih(s,{wrapS:cs,wrapT:cs,anisotropy:t,colorSpace:us})}function dh(e=64){const t=new Uint8Array(e*e*4),s=(e-1)/2,o=1/(e*.48),n=o*o;for(let a=0;a<e;a++){const i=a-s,r=i*i,p=a*e;for(let c=0;c<e;c++){const d=c-s,u=(d*d+r)*n;let l=0;if(u<1){const m=Math.sqrt(u),f=Math.exp(-u*18),y=Math.pow(1-m,2.4)*.65,g=1-lh(.84,1,m);l=Math.min(1,(f+y)*g)}const h=(p+c)*4;t[h]=255,t[h+1]=255,t[h+2]=255,t[h+3]=Ks(l*255)}}return pa(t,e,e,{wrapS:In,wrapT:In,anisotropy:1,colorSpace:hs})}function mh(e=4){const t=ah(e),s=512,o=ch(s);return{brushedNormal:hh(o,s,t),brushedRoughness:uh(o,s,t),circuitBump:ph(512,t),particle:dh(64)}}function fh(e=4){return Number.isFinite(e)?Math.max(1,Math.min(4,Math.floor(e))):4}function vh(e=4,t={}){const s=fh(e),o=mh(s),n={maxAnisotropy:s,isMobile:t.isMobile,resolutionScale:t.resolutionScale},a=nh(n);return{...o,panelTextures:a,dispose(){o.brushedNormal.dispose(),o.brushedRoughness.dispose(),o.circuitBump.dispose(),o.particle.dispose();for(const r of Object.values(a))r.dispose()}}}const yn=45,gh=38,ws=.032,Jn=22;function Js(e){return e<0?0:e>1?1:e}function bs(e,t,s){const o=t-e;if(o===0)return s>=t?1:0;const n=Js((s-e)/o);return n*n*(3-2*n)}function ia(e,t,s){const o=t-e;if(o===0)return s>=t?1:0;const n=Js((s-e)/o);return n*n*n*(n*(n*6-15)+10)}function Ye(e,t,s){return e+(t-e)*s}function yr(e,t,s,o){o.x=Ye(e.x,t.x,s),o.y=Ye(e.y,t.y,s),o.z=Ye(e.z,t.z,s),o.lookX=Ye(e.lookX,t.lookX,s),o.lookY=Ye(e.lookY,t.lookY,s),o.lookZ=Ye(e.lookZ,t.lookZ,s)}function wn(e,t,s,o,n){switch(e){case 0:{const a=ia(.06,.21,t);o?(n.x=0,n.y=Ye(.15,.28,a)+Math.sin(s*.45)*.02,n.z=Ye(6.4,7.1,a)):(n.x=Ye(0,.2,a),n.y=Ye(.12,.22,a)+Math.sin(s*.45)*.025,n.z=Ye(6.85,7.45,a)),n.lookX=0,n.lookY=o?.08:.04,n.lookZ=0;return}case 1:{const a=bs(Ft[0],Ft[1],t);n.x=0,n.y=.05,n.z=o?Ye(8.4,8.1,a):Ye(7.25,7.05,a),n.lookX=0,n.lookY=o?.05:0,n.lookZ=0;return}case 2:{const a=bs(Ft[1],Ft[2],t);n.x=o?Ye(-.18,.18,a):Ye(-.42,.42,a),n.y=o?Ye(1.22,1.8,a):Ye(.92,1.68,a),n.z=o?Ye(6.8,6.3,a):Ye(5.95,5.45,a),n.lookX=o?0:.12,n.lookY=o?-.1:.06,n.lookZ=0;return}case 3:{const a=bs(Ft[2],Ft[3],t);n.x=o?Ye(.24,-.18,a):0,n.y=o?2.1:2.18,n.z=o?9.5:7.35,n.lookX=o?0:-.52,n.lookY=o?-.4:-.2,n.lookZ=0;return}case 4:{const a=bs(Ft[3],Ft[4],t);n.x=0,n.y=o?2.4:2.3,n.z=o?7.2:Ye(6.5,6.2,a),n.lookX=o?0:.14,n.lookY=o?.12:.02,n.lookZ=0;return}case 5:{const a=bs(Ft[4],Ft[5],t),i=Math.sin((1-a)*Math.PI*.5)*.45;n.x=i,n.y=Ye(-.12,.22,a),n.z=o?Ye(8.4,8.8,a):Ye(7.1,7.6,a),n.lookX=0,n.lookY=o?-.3:-.26,n.lookZ=0;return}default:{const a=bs(Ft[5],1,t);n.x=0,n.y=o?1.55:Ye(1.05,.62,a),n.z=o?7.5:Ye(6,5.4,a),n.lookX=0,n.lookY=o?-.35:-.02,n.lookZ=0;return}}}async function ea(e){let t=performance.now();for(;;){const s=e.next();if(s.done)return s.value;performance.now()-t>24&&(await kt(),t=performance.now())}}function kt(){return new Promise(e=>{if(typeof document<"u"&&document.hidden){window.setTimeout(e,0);return}window.requestAnimationFrame(()=>e())})}class Th{constructor(t,s={}){X(this,"canvas");X(this,"callbacks");X(this,"scene",new Nr);X(this,"camera",new Ii(42,1,.1,80));X(this,"raycaster",new Ei);X(this,"pointerNdc",new x);X(this,"hitScratch",[]);X(this,"pointer",{x:0,y:0,smoothX:0,smoothY:0,active:!1});X(this,"renderer",null);X(this,"renderTarget",null);X(this,"composer",null);X(this,"renderPass",null);X(this,"bloomPass",null);X(this,"transitionPostPass",null);X(this,"outputPass",null);X(this,"studioRig",null);X(this,"textures",null);X(this,"assemblies",[]);X(this,"sceneAssemblies",[]);X(this,"bridgeAssembly",null);X(this,"onlyChudsAssembly",null);X(this,"galleryAssembly",null);X(this,"capturedIsMobile",null);X(this,"interactiveMeshes",[]);X(this,"progress",0);X(this,"targetProgress",0);X(this,"progressVelocity",0);X(this,"scrollVelocity",0);X(this,"lastReportedProgress",-1);X(this,"lastReportedVelocity",-1);X(this,"elapsedTime",0);X(this,"lastTimestamp",0);X(this,"rafId",0);X(this,"paused",!1);X(this,"disposed",!1);X(this,"initialized",!1);X(this,"renderNeeded",!0);X(this,"isMobile",!1);X(this,"viewportWidth",0);X(this,"viewportHeight",0);X(this,"currentDpr",0);X(this,"bloomEnabled",!0);X(this,"qualityTier",0);X(this,"currentFps",60);X(this,"frameDeltaRing",new Float64Array(yn));X(this,"frameRingIndex",0);X(this,"frameRingCount",0);X(this,"frameDeltaSum",0);X(this,"hoverRaycastPending",!1);X(this,"pointerHoveredIndex",-1);X(this,"pointerHoveredProjectId",null);X(this,"uiHoveredIndex",-1);X(this,"onlyChudsHoveredIndex",-1);X(this,"currentPose",{x:0,y:.12,z:6.85,lookX:0,lookY:.04,lookZ:0});X(this,"blendPoseScratch",{x:0,y:.12,z:6.85,lookX:0,lookY:.04,lookZ:0});X(this,"cameraLookCurrent",new G(0,0,0));X(this,"handlePointerLeave",()=>{this.hoverRaycastPending=!1,this.clearPointerHover()});X(this,"handleCanvasClick",t=>{var o,n;if(this.disposed||!this.galleryAssembly||this.progress<nn||this.progress>an)return;const s=this.pickGalleryPanelAtClient(t.clientX,t.clientY);s&&((n=(o=this.callbacks).onPanelSelect)==null||n.call(o,s.projectId))});X(this,"handleContextRestored",()=>{var t;(t=this.studioRig)==null||t.rebuildEnvironment(),this.renderNeeded=!0});this.canvas=t,this.callbacks=s,this.isMobile=typeof window<"u"&&window.innerWidth<768,this.camera.position.set(0,this.isMobile?.15:.12,this.isMobile?6.4:6.85),this.camera.lookAt(0,0,0)}async init(){var k,_,R,Z,z,oe,Y,pe,W,be;if(this.initialized||this.disposed)return;const t=Math.max(1,this.canvas.clientWidth||window.innerWidth),s=Math.max(1,this.canvas.clientHeight||window.innerHeight);this.isMobile=window.innerWidth<768;const o=this.computeTargetDpr();br.enabled=!0;const n=new Ri({canvas:this.canvas,antialias:!1,powerPreference:"high-performance",alpha:!1});if(n.debug.checkShaderErrors=!1,n.outputColorSpace=hs,n.toneMapping=Sr,n.toneMappingExposure=1.12,n.setPixelRatio(o),n.setSize(t,s,!1),n.shadowMap.enabled=!1,this.renderer=n,(_=(k=this.callbacks).onLoadProgress)==null||_.call(k,15,"Renderer"),await kt(),this.disposed||(this.studioRig=Uc(n,this.scene),(Z=(R=this.callbacks).onLoadProgress)==null||Z.call(R,40,"Studio PMREM"),await kt(),this.disposed)||(this.textures=vh(),(oe=(z=this.callbacks).onLoadProgress)==null||oe.call(z,65,"Procedural PBR & Gallery Plates"),await kt(),this.disposed))return;const a=Ql(this.textures);if(await kt(),this.disposed)return;const i=il(this.textures);if(await kt(),this.disposed)return;const r=await ea(zr());await kt();const p=await ea(Wr());if(await kt(),this.disposed)return;const c=y0(this.textures,{field:r,noise:p});if(await kt(),this.disposed)return;const d=Q0(this.textures);if(await kt(),this.disposed)return;const u=F0(this.textures);if(await kt(),this.disposed)return;const l=Il(this.textures);if(await kt(),this.disposed)return;const h=Gl(this.textures);if(await kt(),this.disposed)return;const m=kc(this.textures);this.onlyChudsAssembly=u,this.galleryAssembly=l,this.interactiveMeshes=l.getInteractiveMeshes(),this.sceneAssemblies=[a,i,c,d,u,l,h],this.bridgeAssembly=m,this.assemblies=[a,i,c,d,u,l,h,m];for(let j=0;j<this.assemblies.length;j++)this.scene.add(this.assemblies[j].group);const f=Math.max(1,Math.floor(t*o)),y=Math.max(1,Math.floor(s*o));let g,w=0,M=ta;try{const j=n.getContext(),he=n.capabilities.isWebGL2?n.extensions.has("EXT_color_buffer_float"):n.extensions.has("EXT_color_buffer_half_float"),U=n.capabilities.isWebGL2&&Number(j.getParameter(j.MAX_SAMPLES))||0,N=he?Cs:ta,Q=n.capabilities.isWebGL2&&!this.isMobile&&he?Math.min(o>=1.5?2:4,U):0,J=new As(f,y,{type:N,depthBuffer:Q===0});g=new wa(n,J),this.renderTarget=J,w=Q,M=N}catch{this.renderTarget=null,g=new wa(n)}const v=new Dc(this.scene,this.camera,w,M),b=Math.max(1,Math.floor(f*.5)),S=Math.max(1,Math.floor(y*.5)),T=new Ns(new x(b,S),.24,.42,.88),P=T.setSize.bind(T);T.setSize=(j,he)=>{const U=Math.max(1,Math.floor(j*.5)),N=Math.max(1,Math.floor(he*.5));T.resolution.set(U,N),P(U,N)};const A=Fc(),E=new Li;if(g.addPass(v),g.addPass(T),g.addPass(A),g.addPass(E),this.composer=g,this.renderPass=v,this.bloomPass=T,this.transitionPostPass=A,this.outputPass=E,this.canvas.addEventListener("pointerleave",this.handlePointerLeave),this.canvas.addEventListener("click",this.handleCanvasClick),this.canvas.addEventListener("webglcontextrestored",this.handleContextRestored),(pe=(Y=this.callbacks).onLoadProgress)==null||pe.call(Y,85,"3D Assemblies"),await kt(),!this.disposed&&(this.resize(),await ea(m.captureKeyframeSteps(this.sceneAssemblies,this.isMobile)),await kt(),!this.disposed&&(this.capturedIsMobile=this.isMobile,await this.prewarmTexturesAndShaders(n),!this.disposed))){this.updateCamera(this.progress,this.isMobile),this.studioRig.updateAtmosphere(this.scene,this.progress,this.elapsedTime);for(let j=0;j<this.assemblies.length;j++)this.assemblies[j].update(this.progress,0,this.pointer,this.isMobile);this.renderNeeded=!0,this.renderFrame(),this.initialized=!0,(be=(W=this.callbacks).onLoadProgress)==null||be.call(W,100,"Ready"),this.paused||this.startLoop()}}setProgress(t){this.setTargetProgress(t,!0)}setTargetProgress(t,s=!1){var n,a;const o=Js(Number.isFinite(t)?t:0);if(this.targetProgress=o,s){const i=this.progress;this.progress=o,this.progressVelocity=0,this.scrollVelocity=0,this.renderNeeded=!0,this.syncHoverWindows(i,o),this.lastReportedProgress=this.progress,this.lastReportedVelocity=0,(a=(n=this.callbacks).onProgressUpdate)==null||a.call(n,this.progress,0);return}(Math.abs(o-this.progress)>1e-5||Math.abs(this.progressVelocity)>1e-4)&&(this.renderNeeded=!0)}setPointer(t,s,o){const n=Number.isFinite(t)?Math.max(-1,Math.min(1,t)):0,a=Number.isFinite(s)?Math.max(-1,Math.min(1,s)):0,i=n!==this.pointer.x||a!==this.pointer.y||o!==this.pointer.active;if(this.pointer.x=n,this.pointer.y=a,this.pointer.active=o,i&&(this.renderNeeded=!0),!o){this.hoverRaycastPending=!1,this.clearPointerHover();return}i&&this.progress>=nn&&this.progress<=an&&(this.hoverRaycastPending=!0)}setHoveredPanelFromUI(t){if(this.uiHoveredIndex=t,this.renderNeeded=!0,!this.galleryAssembly)return;const s=t>=0?t:this.pointerHoveredIndex;this.galleryAssembly.setHoveredIndex(s)}setHoveredOnlyChudsNode(t){this.onlyChudsHoveredIndex=t,this.renderNeeded=!0,this.onlyChudsAssembly&&this.onlyChudsAssembly.setHoveredNode(t)}resize(){if(this.disposed||!this.renderer)return;const t=Math.max(1,this.canvas.clientWidth||window.innerWidth),s=Math.max(1,this.canvas.clientHeight||window.innerHeight);this.isMobile=window.innerWidth<768;const o=this.computeTargetDpr();if(!(t===this.viewportWidth&&s===this.viewportHeight&&o===this.currentDpr)){if(this.viewportWidth=t,this.viewportHeight=s,this.currentDpr=o,this.camera.aspect=t/s,this.camera.fov=this.isMobile?48:42,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(o),this.renderer.setSize(t,s,!1),this.composer&&(this.composer.setPixelRatio(o),this.composer.setSize(t,s)),this.initialized&&this.bridgeAssembly&&this.capturedIsMobile!==this.isMobile){this.bridgeAssembly.captureKeyframes(this.sceneAssemblies,this.isMobile);for(let n=0;n<this.assemblies.length;n++)this.assemblies[n].update(this.progress,this.elapsedTime,this.pointer,this.isMobile);this.capturedIsMobile=this.isMobile}this.renderNeeded=!0}}setPaused(t){var s,o;if(this.paused=t,t){this.rafId!==0&&(window.cancelAnimationFrame(this.rafId),this.rafId=0);const n=this.progress,a=this.progress!==this.targetProgress||this.progressVelocity!==0||this.scrollVelocity!==0;this.progress=this.targetProgress,this.progressVelocity=0,this.scrollVelocity=0,a&&(this.syncHoverWindows(n,this.progress),this.renderNeeded=!0,(Math.abs(this.progress-this.lastReportedProgress)>1e-6||Math.abs(this.scrollVelocity-this.lastReportedVelocity)>1e-4)&&(this.lastReportedProgress=this.progress,this.lastReportedVelocity=0,(o=(s=this.callbacks).onProgressUpdate)==null||o.call(s,this.progress,0)));return}this.initialized&&!this.disposed&&this.rafId===0&&(this.lastTimestamp=performance.now(),this.renderNeeded=!0,this.startLoop())}getFPS(){return this.currentFps}dispose(){var t,s,o,n,a,i,r,p,c;if(!this.disposed){this.disposed=!0,this.rafId!==0&&(window.cancelAnimationFrame(this.rafId),this.rafId=0),this.canvas.removeEventListener("pointerleave",this.handlePointerLeave),this.canvas.removeEventListener("click",this.handleCanvasClick),this.canvas.removeEventListener("webglcontextrestored",this.handleContextRestored),this.canvas.style.cursor="";for(let d=0;d<this.assemblies.length;d++)this.scene.remove(this.assemblies[d].group),this.assemblies[d].dispose();this.assemblies=[],this.sceneAssemblies=[],this.bridgeAssembly=null,this.onlyChudsAssembly=null,this.galleryAssembly=null,this.capturedIsMobile=null,this.interactiveMeshes=[],(t=this.studioRig)==null||t.dispose(),this.studioRig=null,(s=this.textures)==null||s.dispose(),this.textures=null,(o=this.renderPass)==null||o.dispose(),(n=this.bloomPass)==null||n.dispose(),(a=this.transitionPostPass)==null||a.dispose(),(i=this.outputPass)==null||i.dispose(),(r=this.renderTarget)==null||r.dispose(),(p=this.composer)==null||p.dispose(),this.renderPass=null,this.bloomPass=null,this.transitionPostPass=null,this.outputPass=null,this.renderTarget=null,this.composer=null,(c=this.renderer)==null||c.dispose(),this.renderer=null}}syncHoverWindows(t,s){var i;s>=nn&&s<=an?this.pointer.active&&t!==s&&(this.hoverRaycastPending=!0):(this.hoverRaycastPending=!1,this.clearPointerHover());const n=t>=ga&&t<=Ma,a=s>=ga&&s<=Ma;n&&!a&&this.onlyChudsHoveredIndex!==-1&&(this.onlyChudsHoveredIndex=-1,(i=this.onlyChudsAssembly)==null||i.setHoveredNode(-1))}computeTargetDpr(){if(this.qualityTier>=1)return 1;const t=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches,s=this.isMobile||t;return Math.min(window.devicePixelRatio||1,s?1.5:2)}async prewarmTexturesAndShaders(t){var o,n,a,i;if(this.textures){t.initTexture(this.textures.brushedNormal),t.initTexture(this.textures.brushedRoughness),t.initTexture(this.textures.circuitBump),t.initTexture(this.textures.particle);const r=Object.values(this.textures.panelTextures);for(let p=0;p<r.length;p++)t.initTexture(r[p])}const s=[];this.scene.traverse(r=>{s.push({node:r,visible:r.visible}),r.visible=!0});try{this.updateCamera(this.progress,this.isMobile),(o=this.studioRig)==null||o.updateAtmosphere(this.scene,this.progress,0);for(const{group:r}of this.assemblies)r.visible=!1;for(let r=0;r<this.assemblies.length;r++){const{group:p}=this.assemblies[r];p.visible=!0,t.setRenderTarget(((n=this.composer)==null?void 0:n.readBuffer)??null);const c=t.compileAsync(p,this.camera,this.scene);if(t.setRenderTarget(null),await c,await kt(),this.disposed||(this.transitionPostPass&&(this.transitionPostPass.enabled=r===this.assemblies.length-1),this.composer?this.composer.render():t.render(this.scene,this.camera),p.visible=!1,(i=(a=this.callbacks).onLoadProgress)==null||i.call(a,85+Math.round(14*(r+1)/this.assemblies.length),"Preparing scenes"),await kt(),this.disposed))return}}finally{this.transitionPostPass&&(this.transitionPostPass.enabled=!1);for(let r=0;r<s.length;r++)s[r].node.visible=s[r].visible;if(!this.disposed)for(let r=0;r<this.assemblies.length;r++)this.assemblies[r].update(this.progress,0,this.pointer,this.isMobile)}}startLoop(){this.lastTimestamp=performance.now();const t=s=>{if(this.disposed||this.paused){this.rafId=0;return}if(typeof document<"u"&&document.hidden){this.lastTimestamp=s,this.rafId=window.requestAnimationFrame(t);return}const o=Math.max(1,s-this.lastTimestamp);this.lastTimestamp=s;const n=Math.min(o/1e3,.05);this.elapsedTime+=n,this.recordPerformanceSample(o),this.stepSimulation(n),this.renderFrame(),this.rafId=window.requestAnimationFrame(t)};this.rafId=window.requestAnimationFrame(t)}resetQualityWindow(){this.frameRingIndex=0,this.frameRingCount=0,this.frameDeltaSum=0}recordPerformanceSample(t){var o;if(t>250)return;this.frameRingCount<yn?(this.frameDeltaRing[this.frameRingIndex]=t,this.frameDeltaSum+=t,this.frameRingCount++):(this.frameDeltaSum-=this.frameDeltaRing[this.frameRingIndex],this.frameDeltaRing[this.frameRingIndex]=t,this.frameDeltaSum+=t),this.frameRingIndex=(this.frameRingIndex+1)%yn;const s=this.frameDeltaSum/this.frameRingCount;if(this.currentFps=s>0?Math.min(144,Math.round(1e3/s)):60,this.frameRingCount>=yn&&s>gh)if(this.qualityTier===0){this.qualityTier=1,this.currentDpr=1;const n=this.viewportWidth||Math.max(1,this.canvas.clientWidth||window.innerWidth),a=this.viewportHeight||Math.max(1,this.canvas.clientHeight||window.innerHeight);this.renderer&&(this.renderer.setPixelRatio(1),this.renderer.setSize(n,a,!1)),this.composer&&(this.composer.setPixelRatio(1),this.composer.setSize(n,a)),this.resetQualityWindow()}else this.qualityTier===1&&(this.qualityTier=2,this.bloomEnabled=!1,this.bloomPass&&(this.bloomPass.enabled=!1),this.transitionPostPass&&(this.transitionPostPass.enabled=!1),(o=this.bridgeAssembly)==null||o.setQualityTier(this.qualityTier),this.resetQualityWindow())}stepSimulation(t){var p,c,d,u;const s=this.progress,o=this.progress-this.targetProgress;if(Math.abs(o)<1e-5&&Math.abs(this.progressVelocity)<1e-4)this.progress=this.targetProgress,this.progressVelocity=0;else{const l=Math.exp(-Jn*t),h=(this.progressVelocity+Jn*o)*t;this.progressVelocity=(this.progressVelocity-Jn*h)*l,this.progress=Js(this.targetProgress+(o+h)*l)}this.scrollVelocity=Math.abs(this.progress-s)/Math.max(t,.001),this.progress!==s&&this.syncHoverWindows(s,this.progress),(Math.abs(this.progress-this.lastReportedProgress)>1e-6||Math.abs(this.scrollVelocity-this.lastReportedVelocity)>1e-4)&&(this.lastReportedProgress=this.progress,this.lastReportedVelocity=this.scrollVelocity,(c=(p=this.callbacks).onProgressUpdate)==null||c.call(p,this.progress,this.scrollVelocity));const n=1-Math.exp(-t*8.5),a=this.pointer.active?this.pointer.x:0,i=this.pointer.active?this.pointer.y:0;this.pointer.smoothX=Ye(this.pointer.smoothX,a,n),this.pointer.smoothY=Ye(this.pointer.smoothY,i,n),(d=this.studioRig)==null||d.updatePointer(this.pointer.smoothX,this.pointer.smoothY),(u=this.studioRig)==null||u.updateAtmosphere(this.scene,this.progress,this.elapsedTime),this.updateCamera(this.progress,this.isMobile);const r=oa(this.progress);if(this.bloomPass&&this.bloomEnabled){const l=.24+r*.24;Math.abs(l-this.bloomPass.strength)>.001&&(this.bloomPass.strength=l)}if(this.transitionPostPass){const l=r>.002&&!this.paused&&this.bloomEnabled;this.transitionPostPass.enabled=l,l&&(this.transitionPostPass.uniforms.uEnergy.value=r,this.transitionPostPass.uniforms.uVelocity.value=this.scrollVelocity,this.transitionPostPass.uniforms.uTime.value=this.elapsedTime,this.transitionPostPass.uniforms.uAspect.value=this.camera.aspect)}for(let l=0;l<this.assemblies.length;l++)this.assemblies[l].update(this.progress,this.elapsedTime,this.pointer,this.isMobile);this.hoverRaycastPending&&(this.hoverRaycastPending=!1,this.updateHoverFromPointerNdc()),this.renderNeeded=!0}renderFrame(){!this.renderNeeded||!this.renderer||this.disposed||this.paused||this.initialized&&typeof document<"u"&&document.hidden||(this.composer?this.composer.render():this.renderer.render(this.scene,this.camera),this.renderNeeded=!1)}evaluateScenePose(t,s){for(let o=0;o<Ft.length;o++){const n=Ft[o];if(t<=n){if(wn(o,t,this.elapsedTime,s,this.currentPose),o<Ft.length-1&&t>n-ws){const a=ia(n-ws,n+ws,t);wn(o+1,t,this.elapsedTime,s,this.blendPoseScratch),yr(this.currentPose,this.blendPoseScratch,a,this.currentPose)}else if(o>0){const a=Ft[o-1];if(t<a+ws){const i=ia(a-ws,a+ws,t);wn(o-1,t,this.elapsedTime,s,this.blendPoseScratch),yr(this.blendPoseScratch,this.currentPose,i,this.currentPose)}}return}}wn(Ft.length-1,t,this.elapsedTime,s,this.currentPose)}updateCamera(t,s){this.evaluateScenePose(t,s);const o=oa(t),a=(s?48:42)+o*(s?1.6:2.8);Math.abs(a-this.camera.fov)>1e-4&&(this.camera.fov=a,this.camera.updateProjectionMatrix());const i=1-o*.68,r=this.pointer.smoothX*.16*i,p=this.pointer.smoothY*.1*i,c=o*(s?.28:.42);this.camera.position.set(this.currentPose.x+r,this.currentPose.y+p,this.currentPose.z+c),this.cameraLookCurrent.set(this.currentPose.lookX,this.currentPose.lookY,this.currentPose.lookZ);const d=la(t),u=Js(this.scrollVelocity*14),l=d?Math.sign(d.bridge.torsion)*Math.sin(d.localT*Math.PI)*.02*u:0;this.camera.up.set(Math.sin(l),Math.cos(l),0),this.camera.lookAt(this.cameraLookCurrent)}pickGalleryPanelFromNdc(t,s){if(!this.galleryAssembly||this.interactiveMeshes.length===0||(this.pointerNdc.set(t,s),this.raycaster.setFromCamera(this.pointerNdc,this.camera),this.hitScratch.length=0,this.raycaster.intersectObjects(this.interactiveMeshes,!1,this.hitScratch),this.hitScratch.length===0))return null;const o=this.hitScratch[0].object.userData;return typeof o.projectId!="string"||typeof o.panelIndex!="number"?null:{projectId:o.projectId,panelIndex:o.panelIndex}}pickGalleryPanelAtClient(t,s){const o=this.canvas.getBoundingClientRect();if(o.width<=0||o.height<=0)return null;const n=(t-o.left)/o.width*2-1,a=-((s-o.top)/o.height)*2+1;return this.pickGalleryPanelFromNdc(n,a)}updateHoverFromPointerNdc(){var s,o;if(this.disposed||!this.galleryAssembly||!this.pointer.active)return;if(this.progress<nn||this.progress>an){this.clearPointerHover();return}const t=this.pickGalleryPanelFromNdc(this.pointer.x,this.pointer.y);if(t){this.canvas.style.cursor!=="pointer"&&(this.canvas.style.cursor="pointer"),(t.panelIndex!==this.pointerHoveredIndex||t.projectId!==this.pointerHoveredProjectId)&&(this.pointerHoveredIndex=t.panelIndex,this.pointerHoveredProjectId=t.projectId,this.galleryAssembly.setHoveredIndex(t.panelIndex),(o=(s=this.callbacks).onPanelHover)==null||o.call(s,t.projectId,t.panelIndex));return}this.clearPointerHover()}clearPointerHover(){var t,s,o;this.canvas.style.cursor!==""&&(this.canvas.style.cursor=""),(this.pointerHoveredIndex!==-1||this.pointerHoveredProjectId!==null)&&(this.pointerHoveredIndex=-1,this.pointerHoveredProjectId=null,(t=this.galleryAssembly)==null||t.setHoveredIndex(this.uiHoveredIndex),(o=(s=this.callbacks).onPanelHover)==null||o.call(s,null,-1))}}export{Th as FilmEngine};
