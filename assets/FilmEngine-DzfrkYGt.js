var ni=Object.defineProperty;var ai=(e,t,s)=>t in e?ni(e,t,{enumerable:!0,configurable:!0,writable:!0,value:s}):e[t]=s;var j=(e,t,s)=>ai(e,typeof t!="symbol"?t+"":t,s);import{M as D,O as ri,B as ro,F as is,S as mt,U as xn,V as A,W as Ys,H as As,N as ii,C as li,R as ci,a as gr,b as hi,L as ui,c as pi,d as di,A as Mr,e as mi,f as fi,g as vi,h as I,i as z,j as Qt,k as Uo,l as Qe,G as Ne,m as no,n as ee,o as Ut,I as lt,p as Vo,T as Ho,q as yr,r as Io,s as Tt,P as ao,t as gi,u as qo,v as hs,w as us,x as Pt,E as Ye,y as en,z as ls,D as $o,J as Kt,K as Mi,Q as An,X as wr,Y as br,Z as bn,_ as rs,$ as Cn,a0 as yi,a1 as cs,a2 as kn,a3 as Zo,a4 as wi,a5 as Sr,a6 as Tr,a7 as bi,a8 as Si,a9 as Pr,aa as xr,ab as Fo,ac as Ar,ad as Es,ae as ds,af as pa,ag as Ti,ah as da,ai as ma,aj as Pi,ak as Cr,al as xi,am as Ai,an as In,ao as Ir,ap as Ci,aq as Ii,ar as Ei}from"./vendor-three-CrDmyQbp.js";import{T as Ri,G as nn,a as an,S as Ft,O as fa,b as va}from"./index-cNDLOhsQ.js";import"./vendor-gsap-DdEiTQuA.js";const Er={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ks{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Ni=new ri(-1,1,1,-1,0,1);class ki extends ro{constructor(){super(),this.setAttribute("position",new is([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new is([0,2,0,0,2,0],2))}}const Bi=new ki;class aa{constructor(t){this._mesh=new D(Bi,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Ni)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Rr extends ks{constructor(t,s){super(),this.textureID=s!==void 0?s:"tDiffuse",t instanceof mt?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=xn.clone(t.uniforms),this.material=new mt({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new aa(this.material)}render(t,s,o){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=o.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(s),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class ga extends ks{constructor(t,s){super(),this.scene=t,this.camera=s,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,s,o){const n=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let i,r;this.inverse?(i=0,r=1):(i=1,r=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),a.buffers.stencil.setFunc(n.ALWAYS,i,4294967295),a.buffers.stencil.setClear(r),a.buffers.stencil.setLocked(!0),t.setRenderTarget(o),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(s),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(n.EQUAL,1,4294967295),a.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),a.buffers.stencil.setLocked(!0)}}class _i extends ks{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Ma{constructor(t,s){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),s===void 0){const o=t.getSize(new A);this._width=o.width,this._height=o.height,s=new Ys(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:As}),s.texture.name="EffectComposer.rt1"}else this._width=s.width,this._height=s.height;this.renderTarget1=s,this.renderTarget2=s.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Rr(Er),this.copyPass.material.blending=ii,this.clock=new li}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,s){this.passes.splice(s,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const s=this.passes.indexOf(t);s!==-1&&this.passes.splice(s,1)}isLastEnabledPass(t){for(let s=t+1;s<this.passes.length;s++)if(this.passes[s].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const s=this.renderer.getRenderTarget();let o=!1;for(let n=0,a=this.passes.length;n<a;n++){const i=this.passes[n];if(i.enabled!==!1){if(i.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),i.render(this.renderer,this.writeBuffer,this.readBuffer,t,o),i.needsSwap){if(o){const r=this.renderer.getContext(),p=this.renderer.state.buffers.stencil;p.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),p.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}ga!==void 0&&(i instanceof ga?o=!0:i instanceof _i&&(o=!1))}}this.renderer.setRenderTarget(s)}reset(t){if(t===void 0){const s=this.renderer.getSize(new A);this._pixelRatio=this.renderer.getPixelRatio(),this._width=s.width,this._height=s.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,s){this._width=t,this._height=s;const o=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(o,n),this.renderTarget2.setSize(o,n);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(o,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Fi={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Di extends ks{constructor(){super();const t=Fi;this.uniforms=xn.clone(t.uniforms),this.material=new ci({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new aa(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,s,o){this.uniforms.tDiffuse.value=o.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},gr.getTransfer(this._outputColorSpace)===hi&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ui?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===pi?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===di?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Mr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===mi?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===fi?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===vi&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(s),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Li extends ks{constructor(t,s,o=null,n=null,a=null){super(),this.scene=t,this.camera=s,this.overrideMaterial=o,this.clearColor=n,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new I}render(t,s,o){const n=t.autoClear;t.autoClear=!1;let a,i;this.overrideMaterial!==null&&(i=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:o),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=i),t.autoClear=n}}const Gi={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new I(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Rs extends ks{constructor(t,s,o,n){super(),this.strength=s!==void 0?s:1,this.radius=o,this.threshold=n,this.resolution=t!==void 0?new A(t.x,t.y):new A(256,256),this.clearColor=new I(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);this.renderTargetBright=new Ys(a,i,{type:As}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const c=new Ys(a,i,{type:As});c.texture.name="UnrealBloomPass.h"+h,c.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(c);const u=new Ys(a,i,{type:As});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),a=Math.round(a/2),i=Math.round(i/2)}const r=Gi;this.highPassUniforms=xn.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new mt({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const p=[3,5,7,9,11];a=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(p[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new A(1/a,1/i),a=Math.round(a/2),i=Math.round(i/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=s,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const d=Er;this.copyUniforms=xn.clone(d.uniforms),this.blendMaterial=new mt({uniforms:this.copyUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader,blending:Qt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new I,this.oldClearAlpha=1,this.basic=new Uo,this.fsQuad=new aa(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,s){let o=Math.round(t/2),n=Math.round(s/2);this.renderTargetBright.setSize(o,n);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(o,n),this.renderTargetsVertical[a].setSize(o,n),this.separableBlurMaterials[a].uniforms.invSize.value=new A(1/o,1/n),o=Math.round(o/2),n=Math.round(n/2)}render(t,s,o,n,a){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const i=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=o.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=o.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let r=this.renderTargetBright;for(let p=0;p<this.nMips;p++)this.fsQuad.material=this.separableBlurMaterials[p],this.separableBlurMaterials[p].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[p].uniforms.direction.value=Rs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[p]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[p].uniforms.colorTexture.value=this.renderTargetsHorizontal[p].texture,this.separableBlurMaterials[p].uniforms.direction.value=Rs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[p]),t.clear(),this.fsQuad.render(t),r=this.renderTargetsVertical[p];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(o),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=i}getSeparableBlurMaterial(t){const s=[];for(let o=0;o<t;o++)s.push(.39894*Math.exp(-.5*o*o/(t*t))/t);return new mt({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new A(.5,.5)},direction:{value:new A(.5,.5)},gaussianCoefficients:{value:s}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new mt({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Rs.BlurDirectionX=new A(1,0);Rs.BlurDirectionY=new A(0,1);function so(e,t=!1){const s=e[0].index!==null,o=new Set(Object.keys(e[0].attributes)),n=new Set(Object.keys(e[0].morphAttributes)),a={},i={},r=e[0].morphTargetsRelative,p=new ro;let l=0;for(let d=0;d<e.length;++d){const h=e[d];let c=0;if(s!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in h.attributes){if(!o.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;a[u]===void 0&&(a[u]=[]),a[u].push(h.attributes[u]),c++}if(c!==o.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(r!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in h.morphAttributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;i[u]===void 0&&(i[u]=[]),i[u].push(h.morphAttributes[u])}if(t){let u;if(s)u=h.index.count;else if(h.attributes.position!==void 0)u=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;p.addGroup(l,u,d),l+=u}}if(s){let d=0;const h=[];for(let c=0;c<e.length;++c){const u=e[c].index;for(let m=0;m<u.count;++m)h.push(u.getX(m)+d);d+=e[c].attributes.position.count}p.setIndex(h)}for(const d in a){const h=ya(a[d]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;p.setAttribute(d,h)}for(const d in i){const h=i[d][0].length;if(h===0)break;p.morphAttributes=p.morphAttributes||{},p.morphAttributes[d]=[];for(let c=0;c<h;++c){const u=[];for(let f=0;f<i[d].length;++f)u.push(i[d][f][c]);const m=ya(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;p.morphAttributes[d].push(m)}}return p}function ya(e){let t,s,o,n=-1,a=0;for(let l=0;l<e.length;++l){const d=e[l];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(s===void 0&&(s=d.itemSize),s!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(o===void 0&&(o=d.normalized),o!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=d.gpuType),n!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=d.count*s}const i=new t(a),r=new Qe(i,s,o);let p=0;for(let l=0;l<e.length;++l){const d=e[l];if(d.isInterleavedBufferAttribute){const h=p/s;for(let c=0,u=d.count;c<u;c++)for(let m=0;m<s;m++){const f=d.getComponent(c,m);r.setComponent(c+h,m,f)}}else i.set(d.array,p);p+=d.count*s}return n!==void 0&&(r.gpuType=n),r}const ht=[{id:0,pStart:.205,pPeak:.232,pEnd:.26,srcIndex:0,dstIndex:1,srcP:.207,dstP:.256,modeA:0,modeB:2,torsion:2.15,radialBurst:.3,flowAxis:[0,0,1]},{id:1,pStart:.345,pPeak:.372,pEnd:.4,srcIndex:1,dstIndex:2,srcP:.347,dstP:.396,modeA:1,modeB:2,torsion:1.75,radialBurst:.32,flowAxis:[0,1,0]},{id:2,pStart:.47,pPeak:.497,pEnd:.525,srcIndex:2,dstIndex:3,srcP:.472,dstP:.521,modeA:1,modeB:1,torsion:-1.65,radialBurst:.38,flowAxis:[0,1,0]},{id:3,pStart:.595,pPeak:.622,pEnd:.65,srcIndex:3,dstIndex:4,srcP:.597,dstP:.646,modeA:2,modeB:2,torsion:2.25,radialBurst:.36,flowAxis:[0,1,0]},{id:4,pStart:.73,pPeak:.757,pEnd:.785,srcIndex:4,dstIndex:5,srcP:.732,dstP:.781,modeA:1,modeB:0,torsion:-2.1,radialBurst:.3,flowAxis:[0,1,0]},{id:5,pStart:.865,pPeak:.892,pEnd:.922,srcIndex:5,dstIndex:6,srcP:.867,dstP:.918,modeA:4,modeB:3,torsion:0,radialBurst:.24,flowAxis:[0,0,1]}],on=`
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
`;function Te(e){return e<=0?0:e>=1?1:e}function ke(e,t,s){const o=t-e;if(o===0)return s>=t?1:0;const n=Te((s-e)/o);return n*n*(3-2*n)}function Dt(e,t,s){const o=t-e;if(o===0)return s>=t?1:0;const n=Te((s-e)/o);return n*n*n*(n*(n*6-15)+10)}function as(e){return e-Math.floor(e)}function Ko(e,t,s){return e+(t-e)*s}function Go(e,t,s){let o=as(e*.1031),n=as(t*.1031),a=as(s*.1031);const i=o*(n+33.33)+n*(a+33.33)+a*(o+33.33);return o+=i,n+=i,a+=i,as((o+n)*a)}function Oi(e,t,s){const o=Math.floor(e),n=Math.floor(t),a=Math.floor(s),i=as(e),r=as(t),p=as(s),l=i*i*(3-2*i),d=r*r*(3-2*r),h=p*p*(3-2*p),c=Go(o,n,a),u=Go(o+1,n,a),m=Go(o,n+1,a),f=Go(o+1,n+1,a),y=Go(o,n,a+1),M=Go(o+1,n,a+1),b=Go(o,n+1,a+1),g=Go(o+1,n+1,a+1),v=Ko(c,u,l),w=Ko(m,f,l),S=Ko(y,M,l),T=Ko(b,g,l),P=Ko(v,w,d),x=Ko(S,T,d);return Ko(P,x,h)-.5}function Wi(e,t,s,o,n,a,i,r){const p=e-o,l=t-n,d=s-a,h=i>.1?i:.1;return r<.5?Te(l/h*.5+.5):r<1.5?Te(Math.hypot(p,l,d)/h):r<2.5?Te(1-Math.hypot(p,l,d)/h):r<3.5?Te(Math.abs(p)/h):r<4.5?Te(.5-l/h*.5):Te(d/h*.5+.5)}function Jn(e){const t=Ri;let s=0;for(let o=0;o<ht.length;o++){const n=(e-ht[o].pPeak)/t;s+=Math.exp(-n*n)}return Te(s)}function ra(e){for(let t=0;t<ht.length;t++){const s=ht[t];if(e>=s.pStart&&e<=s.pEnd){const o=Math.max(s.pEnd-s.pStart,1e-6);return{bridge:s,localT:Te((e-s.pStart)/o)}}}return null}function ps(e){let o=1;for(let n=0;n<ht.length;n++){const a=ht[n],i=a.pStart-.008,r=a.pEnd+.008,p=1-Dt(i-.012,i,e),l=Dt(r,r+.012,e),d=e<i?p:e>r?l:0;d<o&&(o=d)}return o}function io(e){return{dissolveA:Dt(0,.72,e),assembleB:Dt(.28,1,e)}}const Ui="morph-dissolve-v2",Nr=`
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
${Nr}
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
${Nr}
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
`;function Do(e){return{uMorphAmount:{value:0},uMorphMode:{value:(e==null?void 0:e.mode)??0},uMorphCenter:{value:new z},uMorphSpan:{value:(e==null?void 0:e.span)??2.4},uMorphNoiseScale:{value:(e==null?void 0:e.noiseScale)??1.65},uMorphEdgeWidth:{value:(e==null?void 0:e.edgeWidth)??.09},uMorphEdgeColor:{value:new I((e==null?void 0:e.edgeColor)??"#9B87F5")},uMorphCoreColor:{value:new I((e==null?void 0:e.coreColor)??"#ECEAF4")},uMorphPeelAmp:{value:(e==null?void 0:e.peelAmp)??.14},uMorphSwirlAmp:{value:(e==null?void 0:e.swirlAmp)??.09},uMorphPeelBand:{value:(e==null?void 0:e.peelBand)??.18},uMorphDirection:{value:(e==null?void 0:e.direction)??1}}}function Se(e,t,s="v2"){return e.customProgramCacheKey=()=>Ui,e.onBeforeCompile=o=>{o.uniforms.uMorphAmount=t.uMorphAmount,o.uniforms.uMorphMode=t.uMorphMode,o.uniforms.uMorphCenter=t.uMorphCenter,o.uniforms.uMorphSpan=t.uMorphSpan,o.uniforms.uMorphNoiseScale=t.uMorphNoiseScale,o.uniforms.uMorphEdgeWidth=t.uMorphEdgeWidth,o.uniforms.uMorphEdgeColor=t.uMorphEdgeColor,o.uniforms.uMorphCoreColor=t.uMorphCoreColor,o.uniforms.uMorphPeelAmp=t.uMorphPeelAmp,o.uniforms.uMorphSwirlAmp=t.uMorphSwirlAmp,o.uniforms.uMorphPeelBand=t.uMorphPeelBand,o.uniforms.uMorphDirection=t.uMorphDirection,o.vertexShader=o.vertexShader.replace("#include <common>",Vi).replace("#include <beginnormal_vertex>",Hi).replace("#include <begin_vertex>",Xi),o.fragmentShader=o.fragmentShader.replace("#include <common>",Yi).replace("#include <clipping_planes_fragment>",qi).replace("#include <color_fragment>",$i).replace("#include <emissivemap_fragment>",Zi)},e.needsUpdate=!0,e}function ji(e,t,s="v2"){for(const o of e)Se(o,t,s)}function Ss(e){return Math.max(0,Math.min(1,e))}function Ao(e,t,s){const o=Ss((s-e)/(t-e));return o*o*(3-2*o)}function $t(e,t,s){return e+(t-e)*s}const to=[.258,.288,.318,.346];function Qi(e){return e<=to[0]+.0055?0:e<to[1]-.0055?Ao(to[0]+.0055,to[1]-.0055,e):e<=to[1]+.0055?1:e<to[2]-.0055?1+Ao(to[1]+.0055,to[2]-.0055,e):e<=to[2]+.0055?2:e<to[3]-.0055?2+Ao(to[2]+.0055,to[3]-.0055,e):3}function Ki(e){const t=e.index?e.toNonIndexed():e.clone();if(t.getAttribute("normal")||t.computeVertexNormals(),!t.getAttribute("uv")){const s=t.getAttribute("position").count;t.setAttribute("uv",new Qe(new Float32Array(s*2),2))}for(const s of Object.keys(t.attributes))s!=="position"&&s!=="normal"&&s!=="uv"&&t.deleteAttribute(s);return t}function kr(e){const t=e.map(Ki),s=so(t,!1);for(const o of t)o.dispose();for(const o of e)o.dispose();if(!s)throw new Error("ChronometerRingAssembly: failed to merge BufferGeometries");return s}function Ji(){const n=460.2828282828283,a=512-n,i=document.createElement("canvas");i.width=1024,i.height=1024;const r=i.getContext("2d"),p=document.createElement("canvas");p.width=1024,p.height=1024;const l=p.getContext("2d");r.fillStyle="#0B0B17",r.fillRect(0,0,1024,1024),l.fillStyle="#808080",l.fillRect(0,0,1024,1024);for(let m=0;m<42;m++){const f=m/41,y=n+f*a,M=12+m%3*3;r.beginPath(),r.arc(512,512,y,0,Math.PI*2),r.strokeStyle=`rgba(${M+6}, ${M+5}, ${M+22}, 0.55)`,r.lineWidth=1.5,r.stroke();const b=120+m%2*14;l.beginPath(),l.arc(512,512,y,0,Math.PI*2),l.strokeStyle=`rgb(${b},${b},${b})`,l.lineWidth=1.2,l.stroke()}const d=[{frac:.94,lw:2.2,aColor:"#6D688B",bColor:"#282828"},{frac:.89,lw:1,aColor:"#3E3A5A",bColor:"#484848"},{frac:.08,lw:1.6,aColor:"#5B5679",bColor:"#343434"},{frac:.03,lw:2,aColor:"#2E2B46",bColor:"#222222"}];for(const m of d){const f=n+m.frac*a;r.beginPath(),r.arc(512,512,f,0,Math.PI*2),r.strokeStyle=m.aColor,r.lineWidth=m.lw,r.stroke(),l.beginPath(),l.arc(512,512,f,0,Math.PI*2),l.strokeStyle=m.bColor,l.lineWidth=m.lw+.8,l.stroke()}for(let m=0;m<120;m++){const f=m/120*Math.PI*2-Math.PI*.5,y=m%10===0,M=m%2===0,b=n+a*(y?.24:M?.42:.62),g=n+a*.92,v=Math.cos(f),w=Math.sin(f);r.beginPath(),r.moveTo(512+v*b,512+w*b),r.lineTo(512+v*g,512+w*g),r.strokeStyle=y?"#C4BFE0":M?"#7D789C":"#413D5B",r.lineWidth=y?2.6:M?1.5:1,r.stroke(),l.beginPath(),l.moveTo(512+v*b,512+w*b),l.lineTo(512+v*g,512+w*g),l.strokeStyle=y?"#181818":M?"#383838":"#565656",l.lineWidth=y?3.2:M?1.9:1.2,l.stroke()}const h=n+a*.165;r.font="600 13px ui-monospace, SFMono-Regular, Menlo, monospace",r.textAlign="center",r.textBaseline="middle",l.font="600 13px ui-monospace, SFMono-Regular, Menlo, monospace",l.textAlign="center",l.textBaseline="middle";for(let m=30;m<360;m+=30){if(m%90===0)continue;const f=m*Math.PI/180-Math.PI*.5,y=512+Math.cos(f)*h,M=512+Math.sin(f)*h,b=m.toString().padStart(3,"0");r.save(),r.translate(y,M),r.rotate(f+Math.PI*.5),r.fillStyle="#9D9AB5",r.fillText(b,0,0),r.restore(),l.save(),l.translate(y,M),l.rotate(f+Math.PI*.5),l.fillStyle="#2B2B2B",l.fillText(b,0,0),l.restore()}const c=new qo(i);c.colorSpace=hs,c.anisotropy=4,c.needsUpdate=!0;const u=new qo(p);return u.colorSpace=us,u.anisotropy=4,u.needsUpdate=!0,{albedo:c,bump:u}}function el(){const t=document.createElement("canvas");t.width=128,t.height=128;const s=t.getContext("2d"),o=128*.5,n=s.createRadialGradient(o,o,0,o,o,o);n.addColorStop(0,"rgba(236, 234, 244, 0.95)"),n.addColorStop(.18,"rgba(196, 181, 253, 0.72)"),n.addColorStop(.42,"rgba(155, 135, 245, 0.28)"),n.addColorStop(.75,"rgba(110, 86, 207, 0.06)"),n.addColorStop(1,"rgba(110, 86, 207, 0.0)"),s.fillStyle=n,s.fillRect(0,0,128,128),s.save(),s.translate(o,o),s.globalCompositeOperation="lighter";const a=s.createLinearGradient(-o,0,o,0);a.addColorStop(0,"rgba(196,181,253,0)"),a.addColorStop(.42,"rgba(196,181,253,0.18)"),a.addColorStop(.5,"rgba(236,234,244,0.65)"),a.addColorStop(.58,"rgba(196,181,253,0.18)"),a.addColorStop(1,"rgba(196,181,253,0)"),s.fillStyle=a,s.fillRect(-o,-1.5,128,3),s.rotate(Math.PI*.5),s.fillRect(-o,-1.5,128,3),s.restore();const i=new qo(t);return i.colorSpace=hs,i.needsUpdate=!0,i}function tl(e,t){e.computeVertexNormals();const s=e.getAttribute("position"),o=e.getAttribute("normal"),n=Math.floor(s.count/(t+1));if(!(n<=0)){for(let a=0;a<n;a++){const i=a,r=t*n+a;if(r>=s.count)continue;const p=o.getX(i)+o.getX(r),l=o.getY(i)+o.getY(r),d=o.getZ(i)+o.getZ(r),h=Math.hypot(p,l,d);if(h>1e-6){const c=1/h;o.setXYZ(i,p*c,l*c,d*c),o.setXYZ(r,p*c,l*c,d*c)}}o.needsUpdate=!0}}function wa(e,t,s,o,n){const a=[],i=new Pt;i.absarc(0,0,e,0,Math.PI*2,!1);const r=new en;r.absarc(0,0,e-.088,0,Math.PI*2,!0),i.holes.push(r);const p=new Ye(i,{depth:s,bevelEnabled:!0,bevelThickness:o,bevelSize:o,bevelSegments:2,curveSegments:32});p.translate(0,0,-s*.5),a.push(p);const l=new Pt,d=e-.035,h=t;l.moveTo(-.072,d),l.bezierCurveTo(-.088,d+.16,-.076,h-.18,-.048,h-.06),l.lineTo(-.072,h-.015),l.quadraticCurveTo(0,h+.048,.072,h-.015),l.lineTo(.048,h-.06),l.bezierCurveTo(.076,h-.18,.088,d+.16,.072,d),l.closePath();const c=d+.11,u=h-.135,m=new en;m.moveTo(-.036,c),m.quadraticCurveTo(0,c-.04,.036,c),m.lineTo(.022,u),m.quadraticCurveTo(0,u+.032,-.022,u),m.closePath(),l.holes.push(m);const f=new Ye(l,{depth:s,bevelEnabled:!0,bevelThickness:o,bevelSize:o*.85,bevelSegments:2,curveSegments:16});f.translate(0,0,-s*.5);for(let y=0;y<3;y++){const M=y/3*Math.PI*2,b=f.clone();b.rotateZ(M),a.push(b);{const g=new Pt;g.moveTo(-.034,h-.02),g.lineTo(-.026,1.195),g.lineTo(.026,1.195),g.lineTo(.034,h-.02),g.closePath();const v=new Ye(g,{depth:s*.88,bevelEnabled:!0,bevelThickness:o*.7,bevelSize:o*.6,bevelSegments:1});v.translate(0,0,-s*.44-.008),v.rotateZ(M),a.push(v)}}return f.dispose(),kr(a)}function ol(){const o=Math.PI*2/15,n=new Pt;for(let h=0;h<15;h++){const c=h*o,u=c,m=c+o*.34,f=c+o*.48,y=c+o*.6,M=c+o*.82,b=Math.cos(u)*.43,g=Math.sin(u)*.43;h===0?n.moveTo(b,g):n.lineTo(b,g),n.lineTo(Math.cos(m)*.56,Math.sin(m)*.56),n.lineTo(Math.cos(f)*(.56-.012),Math.sin(f)*(.56-.012)),n.lineTo(Math.cos(y)*(.43+.018),Math.sin(y)*(.43+.018)),n.lineTo(Math.cos(M)*.43,Math.sin(M)*.43)}n.closePath();const a=new en;a.absarc(0,0,.075,0,Math.PI*2,!0),n.holes.push(a);const i=5,r=Math.PI*2/i,p=.145,l=.365;for(let h=0;h<i;h++){const c=h*r,u=.36,m=.48,f=new en;f.absarc(0,0,p,c-u,c+u,!1),f.absarc(0,0,l,c+m,c-m,!0),f.closePath(),n.holes.push(f)}const d=new Ye(n,{depth:.02,bevelEnabled:!0,bevelThickness:.004,bevelSize:.003,bevelSegments:1,curveSegments:12});return d.translate(0,0,-.01),d}function sl(){const e=[],t=[new A(.748,-.013),new A(.792,-.013),new A(.798,-.006),new A(.798,.006),new A(.792,.013),new A(.748,.013),new A(.742,.006),new A(.742,-.006),new A(.748,-.013)],s=new no(t,72);s.rotateX(Math.PI*.5),e.push(s);const o=new Ho(.118,.014,8,28);e.push(o);const n=new Tt(.018,.64,.012);for(let r=0;r<3;r++){const p=r/3*Math.PI*2+Math.PI/6,l=n.clone();l.translate(0,.435,0),l.rotateZ(p),e.push(l)}n.dispose();const a=new Ut(.011,.011,.022,8),i=new Ut(.021,.018,.014,8);for(let r=0;r<8;r++){const p=r/8*Math.PI*2,l=Math.sin(p),d=Math.cos(p),h=a.clone();h.rotateZ(-p),h.translate(l*.805,d*.805,0),e.push(h);const c=i.clone();c.rotateZ(-p),c.translate(l*.819,d*.819,0),e.push(c)}return a.dispose(),i.dispose(),kr(e)}function nl(){const e=[];for(let i=0;i<=140;i++){const r=i/140,p=r*3.5*Math.PI*2,l=$t(.145,.365,r);e.push(new z(Math.cos(p)*l,Math.sin(p)*l,0))}const a=new ls(e);return new $o(a,128,.0042,6,!1)}function ba(e,t,s,o){const n=[new A(.001,-o),new A(e*.58,-o*.52),new A(e,-.004),new A(e,.005),new A(e*.84,s*.56),new A(t,s),new A(.001,s)],a=new no(n,8),i=a.toNonIndexed();return a.dispose(),i.computeVertexNormals(),i}function al(){const e=new Pt;e.moveTo(-.32,-.5),e.lineTo(.32,-.5),e.lineTo(.5,.5),e.lineTo(-.5,.5),e.closePath();const t=new Ye(e,{depth:.72,bevelEnabled:!0,bevelThickness:.14,bevelSize:.08,bevelSegments:2});return t.translate(0,0,-.36),t}function rl(){const e=new Pt;e.moveTo(-.392,-.125),e.lineTo(-.392,.036),e.lineTo(-.332,.102),e.lineTo(.068,.106),e.lineTo(.128,.064),e.lineTo(.128,-.058),e.lineTo(.068,-.058),e.lineTo(.052,-.016),e.lineTo(.02,.016),e.lineTo(-.335,.016),e.lineTo(-.355,-.125),e.closePath();const t=new Ye(e,{depth:.18,bevelEnabled:!0,bevelThickness:.012,bevelSize:.008,bevelSegments:2});return t.translate(0,0,-.09),t.rotateY(-Math.PI*.5),t}function il(e){const t=[],s=[],o=[],n=[],a=q=>(t.push(q),q),i=q=>(s.push(q),q),r=q=>(s.push(q),o.push(q),q),p=q=>(n.push(q),q),l=Ji();p(l.albedo),p(l.bump);const d=p(el()),h=new Ne;h.name="ChronometerRingAssembly",h.visible=!0;const c=new Ne;h.add(c);const u=new Ne;c.add(u);const m=new Ne;c.add(m);const f=new Ne;c.add(f);const y=new Ne;f.add(y);const M=new Ne;M.position.z=-.028,y.add(M);const b=new Ne;b.position.z=.012,y.add(b);const g=new Ne;f.add(g);const v=[new A(1.66,-.145),new A(1.74,-.145),new A(1.78,-.1),new A(1.98,-.1),new A(2.02,-.182),new A(2.11,-.182),new A(2.15,-.132),new A(2.15,-.04),new A(2.126,-.016),new A(2.126,.016),new A(2.15,.04),new A(2.15,.132),new A(2.11,.182),new A(2.02,.182),new A(1.98,.088),new A(1.78,.088),new A(1.74,.15),new A(1.66,.15),new A(1.66,-.145)],w=96,S=a(new no(v,w)),T=S.getAttribute("position");for(let q=0;q<T.count;q++){const Re=T.getX(q),ot=T.getY(q),Xt=T.getZ(q),It=Math.hypot(Re,Xt);if(It>=2.115&&Math.abs(ot)<=.142){const So=Math.atan2(Xt,Re),Ro=Ao(.42,.99,Math.cos(12*So));if(Ro>0){const bt=1-Ao(.085,.142,Math.abs(ot)),po=.036*Ro*bt,Gt=(It-po)/It;T.setX(q,Re*Gt),T.setZ(q,Xt*Gt)}}}T.needsUpdate=!0,tl(S,w);const P=r(new ee({color:4671343,metalness:.93,roughness:.28,normalMap:e.brushedNormal,normalScale:new A(.14,.14),roughnessMap:e.brushedRoughness,envMapIntensity:1.25,transparent:!1,depthWrite:!0,opacity:1})),x=r(new ee({color:13683940,metalness:.96,roughness:.17,normalMap:e.brushedNormal,normalScale:new A(.07,.07),envMapIntensity:1.4,transparent:!1,depthWrite:!0,opacity:1})),E=new D(S,P);E.rotation.x=Math.PI*.5,m.add(E);const B=a(new Ut(.022,.022,.095,6)),_=new lt(B,x,12),R=new Vo;for(let q=0;q<12;q++){const Re=q/12*Math.PI*2;R.position.set(Math.sin(Re)*2.118,Math.cos(Re)*2.118,0),R.rotation.set(Math.PI*.5,0,-Re),R.scale.set(.65,1,1.15),R.updateMatrix(),_.setMatrixAt(q,R.matrix)}_.instanceMatrix.needsUpdate=!0,_.matrixAutoUpdate=!1,_.updateMatrix(),m.add(_);const V=a(new Ho(1.715,.011,12,w)),O=r(new ee({color:7231183,emissive:new I("#6E56CF"),emissiveIntensity:.48,metalness:.85,roughness:.2,envMapIntensity:1.2,transparent:!1,depthWrite:!0,opacity:1})),te=new D(V,O);te.position.z=.156,m.add(te);const X=a(new yr(1.78,1.98,w,1)),de=r(new ee({color:16777215,map:l.albedo,bumpMap:l.bump,bumpScale:.012,metalness:.68,roughness:.36,envMapIntensity:1.1,transparent:!1,depthWrite:!0,opacity:1})),F=new D(X,de);F.position.z=.095,m.add(F);const ye=[new A(1.355,-.075),new A(1.645,-.075),new A(1.67,-.045),new A(1.67,.045),new A(1.64,.088),new A(1.395,.088),new A(1.35,.052),new A(1.35,-.052),new A(1.355,-.075)],oe=a(new no(ye,w)),ie=r(new Io({color:2497614,emissive:new I("#6E56CF"),emissiveIntensity:.14,roughness:.1,metalness:.08,clearcoat:1,clearcoatRoughness:.06,ior:1.52,reflectivity:.92,envMapIntensity:1.55,transparent:!0,depthWrite:!1,opacity:.52})),Y=new D(oe,ie);Y.rotation.x=Math.PI*.5,m.add(Y);const N=60,Q=N-4,K=a(al()),U=i(new ee({color:16777215,metalness:.9,roughness:.2,envMapIntensity:1.35,transparent:!1,depthWrite:!0,opacity:1})),L=new lt(K,U,Q),me=new I("#ECEAF4"),se=new I("#4A4668"),pe=1.88;let Z=0;for(let q=0;q<N;q++){if(q%15===0)continue;const Re=q/N*Math.PI*2,ot=q%5===0,Xt=ot?.142:.078,It=ot?.028:.015,So=ot?.036:.022;R.position.set(Math.sin(Re)*pe,Math.cos(Re)*pe,.114),R.rotation.set(0,0,-Re),R.scale.set(It,Xt,So),R.updateMatrix(),L.setMatrixAt(Z,R.matrix),L.setColorAt(Z,ot?me:se),Z++}L.instanceMatrix.needsUpdate=!0,L.instanceColor&&(L.instanceColor.needsUpdate=!0),L.matrixAutoUpdate=!1,L.updateMatrix(),m.add(L);const $=a(ba(.068,.041,.03,.036)),ne=[new A(.048,-.022),new A(.106,-.022),new A(.098,.012),new A(.084,.024),new A(.068,.024),new A(.062,-.008),new A(.048,-.022)],J=a(new no(ne,16)),Ee=a(new Tt(.014,.028,.016)),we=a(new ao(.38,.38)),Ce=[],Ke=[],nt=[],Me=[],ae=2.055,xe=new I("#6334A8"),_e=new I("#C4B5FD"),$e=new I;for(let q=0;q<4;q++){const Re=q*Math.PI*.5,ot=Math.sin(Re)*ae,Xt=Math.cos(Re)*ae,It=new Ne;It.position.set(ot,Xt,.194),It.rotation.z=-Re,m.add(It);const So=new D(J,P);So.rotation.x=Math.PI*.5,It.add(So);for(let jo=0;jo<4;jo++){const mo=jo*Math.PI/2+Math.PI/4,To=new D(Ee,x);To.position.set(Math.cos(mo)*.066,Math.sin(mo)*.066,.024),To.rotation.z=mo-Math.PI*.5,To.rotation.x=-.32,It.add(To)}const Ro=r(new Io({color:xe.clone(),emissive:xe.clone(),emissiveIntensity:.3,metalness:.12,roughness:.08,clearcoat:1,clearcoatRoughness:.04,ior:1.77,reflectivity:1,envMapIntensity:1.7,flatShading:!0,transparent:!1,depthWrite:!0,opacity:1}));Ce.push(Ro);const bt=new D($,Ro);bt.position.set(0,0,.02),bt.rotation.x=Math.PI*.5,bt.rotation.y=Math.PI/8,bt.scale.set(.95,1,1.24),It.add(bt),Ke.push(bt);const po=i(new Uo({map:d,color:new I("#C4B5FD"),transparent:!0,opacity:0,blending:Qt,depthWrite:!1}));nt.push(po);const Gt=new D(we,po);Gt.position.set(0,0,.056),Gt.userData.skipMorphSample=!0,Gt.userData.skipSurfaceSample=!0,It.add(Gt),Me.push(Gt)}const fe=new Ne;fe.position.set(0,2.22,.16),u.add(fe);const Ie=a(rl()),Ze=r(new ee({color:1447462,metalness:.92,roughness:.24,normalMap:e.brushedNormal,normalScale:new A(.1,.1),envMapIntensity:1.35,transparent:!1,depthWrite:!0,opacity:1})),We=new D(Ie,Ze);fe.add(We);const at=a(new Ut(.022,.022,.228,6)),re=new D(at,x);re.rotation.z=Math.PI*.5,re.position.set(0,.048,-.085),fe.add(re);const gt=a(new gi(.024,.125,4)),ue=new D(gt,x);ue.position.set(0,-.078,.098),ue.rotation.set(0,Math.PI*.25,Math.PI),fe.add(ue);const Ue=a(new Tt(.016,.096,.014)),H=r(new ee({color:10192885,emissive:new I("#9B87F5"),emissiveIntensity:.95,metalness:.35,roughness:.16,transparent:!1,depthWrite:!0,opacity:1})),Ae=new D(Ue,H);Ae.position.set(0,.012,.132),fe.add(Ae);const Je=a(new ao(.11,.22)),je=i(new Uo({map:d,color:new I("#C4B5FD"),transparent:!0,opacity:.22,blending:Qt,depthWrite:!1})),Ve=new D(Je,je);Ve.position.set(0,.01,.144),Ve.userData.skipMorphSample=!0,Ve.userData.skipSurfaceSample=!0,fe.add(Ve);const xt=[new A(1.18,-.068),new A(1.262,-.068),new A(1.282,-.044),new A(1.282,.044),new A(1.26,.072),new A(1.21,.072),new A(1.196,.046),new A(1.18,.038),new A(1.18,-.068)],De=a(new no(xt,72)),W=r(new ee({color:2499646,metalness:.92,roughness:.24,normalMap:e.brushedNormal,normalScale:new A(.12,.12),envMapIntensity:1.3,transparent:!1,depthWrite:!0,opacity:1})),ve=new D(De,W);ve.rotation.x=Math.PI*.5,f.add(ve);const be=[new A(.86,-.014),new A(.94,-.014),new A(.94,.014),new A(.86,.014),new A(.86,-.014)],Fe=a(new no(be,60)),le=r(new ee({color:1578539,metalness:.9,roughness:.3,normalMap:e.brushedNormal,normalScale:new A(.09,.09),envMapIntensity:1.15,transparent:!1,depthWrite:!0,opacity:1})),tt=new D(Fe,le);tt.rotation.x=Math.PI*.5,tt.position.z=-.092,y.add(tt);const ut=a(wa(.21,.92,.018,.004)),st=new D(ut,le);st.position.z=-.092,st.rotation.z=Math.PI/3,y.add(st);const Nt=a(ol()),Le=r(new ee({color:9271519,emissive:new I("#5A43B5"),emissiveIntensity:.22,metalness:.92,roughness:.2,envMapIntensity:1.45,transparent:!1,depthWrite:!0,opacity:1})),Pe=new D(Nt,Le);M.add(Pe);const Ge=a(sl()),Lt=new D(Ge,x);b.add(Lt);const pt=a(nl()),At=r(new ee({color:10920396,emissive:new I("#6E56CF"),emissiveIntensity:.16,metalness:.94,roughness:.22,envMapIntensity:1.35,transparent:!1,depthWrite:!0,opacity:1})),rt=new D(pt,At);rt.position.z=.016,b.add(rt);const Mt=a(wa(.22,.94,.02,.005)),Vt=new D(Mt,x);Vt.position.z=.048,y.add(Vt);const eo=a(new Ut(.022,.022,.016,10));for(let q=0;q<3;q++){const Re=q/3*Math.PI*2,ot=new D(eo,O);ot.rotation.x=Math.PI*.5,ot.position.set(-Math.sin(Re)*.895,Math.cos(Re)*.895,.062),y.add(ot)}const yt=a(new Ho(.132,.017,12,36)),Bt=new D(yt,x);Bt.position.z=.06,y.add(Bt);const ge=a(new Tt(.02,.046,.028));for(let q=0;q<4;q++){const Re=q*Math.PI/2+Math.PI/4,ot=new D(ge,x);ot.position.set(Math.cos(Re)*.122,Math.sin(Re)*.122,.072),ot.rotation.z=Re-Math.PI*.5,ot.rotation.x=-.34,y.add(ot)}const wt=a(ba(.118,.064,.048,.056)),k=r(new Io({color:new I("#5B2E91"),emissive:new I("#9B87F5"),emissiveIntensity:.44,metalness:.12,roughness:.08,clearcoat:1,clearcoatRoughness:.04,ior:1.77,reflectivity:1,envMapIntensity:1.75,flatShading:!0,transparent:!1,depthWrite:!0,opacity:1})),ce=new D(wt,k);ce.position.z=.058,ce.rotation.x=Math.PI*.5,ce.rotation.y=Math.PI/8,y.add(ce);const Be=a(new ao(.46,.46)),Oe=i(new Uo({map:d,color:new I("#9B87F5"),transparent:!0,opacity:.24,blending:Qt,depthWrite:!1})),he=new D(Be,Oe);he.position.z=.018,he.userData.skipMorphSample=!0,he.userData.skipSurfaceSample=!0,y.add(he);const He=a(new Ho(1.045,.014,10,64,Math.PI*1.35)),dt=r(new ee({color:10192885,emissive:new I("#6E56CF"),emissiveIntensity:.52,metalness:.78,roughness:.2,envMapIntensity:1.25,transparent:!1,depthWrite:!0,opacity:1})),Ht=new D(He,dt);g.add(Ht);const ct=a(new Ut(.008,.02,.16,6)),Ct=new D(ct,W);Ct.rotation.z=Math.PI*.5,Ct.position.set(-1.312,0,0),f.add(Ct);const et=new D(ct,W);et.rotation.z=-Math.PI*.5,et.position.set(1.312,0,0),f.add(et);const lo=a(new Ut(.004,.015,.22,4)),co=new D(lo,dt);co.position.set(0,1.115,0),co.rotation.set(0,Math.PI*.25,Math.PI),f.add(co);const ho=new D(lo,dt);ho.position.set(0,-1.115,0),ho.rotation.set(0,Math.PI*.25,0),f.add(ho);const uo=Do({mode:ht[0].modeB,span:2.6,noiseScale:.95,edgeWidth:.04,peelAmp:.11,swirlAmp:.07,peelBand:.18,direction:-1}),Wt=Do({mode:ht[0].modeB,span:2.6,noiseScale:.95,edgeWidth:.04,peelAmp:.06,swirlAmp:.035,peelBand:.16,direction:-1});for(const q of o)Se(q,uo,"chronometer-v2");Se(U,Wt,"chronometer-ticks-v2");const sn=[-1,-1,-1,-1],bo=ht[0],Eo=ht[1],Bn=Math.max(bo.pEnd-bo.pStart,1e-6),_n=Math.max(Eo.pEnd-Eo.pStart,1e-6);function Fn(q,Re,ot,Xt){const It=q>=.2&&q<=.405;if(h.visible=It,!It)return;const So=Ss((q-bo.pStart)/Bn),Ro=Ss((q-Eo.pStart)/_n);let bt=0,po=bo.modeB,Gt=-1;q<=bo.pEnd?(bt=1-io(So).assembleB,po=bo.modeB,Gt=-1):q>=Eo.pStart&&(bt=io(Ro).dissolveA,po=Eo.modeA,Gt=1);const jo=Qi(q),mo=jo*Math.PI*.5,To=Ao(bo.pStart,bo.pEnd,q),ze=Ao(Eo.pStart,Eo.pEnd,q),Et=(1-To)*-.72,No=ze*.62;m.rotation.z=mo+Et+No;const Po=Ss((q-.244)/(.354-.244));f.rotation.z=-mo*.4-Et*.45,f.rotation.x=Math.sin(Po*Math.PI*2+Re*.34)*.14*(1-ze*.68),f.rotation.y=Math.cos(Po*Math.PI*2+Re*.26)*.17*(1-ze*.68),y.rotation.z=-mo*.16-Re*.08;const fo=Re*4,Qo=fo-Math.floor(fo),Xr=Math.floor(fo)+Ao(0,.35,Qo);M.rotation.z=-Xr*(Math.PI*2/15)*.5,b.rotation.z=.28*Math.sin(Re*2.4),g.rotation.z=mo*.28+Re*.12;const Ln=ps(q),Yr=$t(-.08,-Math.PI*.36,ze);c.rotation.x=Yr+ot.smoothY*.14*Ln,c.rotation.y=ot.smoothX*.2*Ln,c.rotation.z=-ot.smoothX*.05*Ln;const qr=Xt?.56:.8,$r=$t(.84,1,To),Zr=$t(1,1.16,ze);h.scale.setScalar(qr*$r*Zr);const jr=Xt?0:$t(0,.32,ze),Qr=Xt?$t(.68,.62,ze):$t(.06,.14,ze),Kr=$t(-.28,0,To)+$t(0,-.18,ze);h.position.set(jr,Qr,Kr);const ua=2.6;uo.uMorphAmount.value=bt,uo.uMorphMode.value=po,uo.uMorphDirection.value=Gt,uo.uMorphSpan.value=ua,uo.uMorphCenter.value.copy(h.position),Wt.uMorphAmount.value=bt,Wt.uMorphMode.value=po,Wt.uMorphDirection.value=Gt,Wt.uMorphSpan.value=ua,Wt.uMorphCenter.value.copy(h.position);const Gn=Ss(1-bt*1.25),Jr=.12+.035*Math.sin(Re*2.8);let Bs=0;for(let ko=0;ko<4;ko++){const ti=Math.abs(jo-ko),Bo=Ss(1-ti*1.55);if(Bo>Bs&&(Bs=Bo),Math.abs(Bo-sn[ko])>1e-4){$e.copy(xe).lerp(_e,Bo);const On=Ce[ko];On.color.copy($e),On.emissive.copy($e),On.emissiveIntensity=$t(.3,1.18,Bo),sn[ko]=Bo}const zn=1+Bo*Jr;Ke[ko].scale.set(.95*zn,1*zn,1.24*zn);const oi=nt[ko];oi.opacity=Bo*.68*Gn;const si=$t(.75,1.22+.08*Math.sin(Re*3.2),Bo);Me[ko].scale.setScalar(si)}$e.copy(xe).lerp(_e,Bs),H.color.copy($e),H.emissive.copy($e),H.emissiveIntensity=$t(.55,1.45,Bs),je.opacity=$t(.14,.56,Bs)*Gn;const ei=.2+.08*(1-Ao(0,.45,Qo));Oe.opacity=ei*Gn,k.emissiveIntensity=.4+.14*(1-Ao(0,.45,Qo))}function Dn(){for(const q of t)q.dispose();for(const q of s)q.dispose();for(const q of n)q.dispose()}return{group:h,update:Fn,dispose:Dn}}const rn=["oct-3d-drusen","energy-management-system","icu-los-predictor","ride-sharing-app","fpga-mmx-embedded","tropical-grandprix"],ss=ht[4],Ts=ht[5],ll=ss.pStart-.005,cl=Ts.pEnd+.005,hl=ss.pStart,ul=.775,Sa=.765,Ta=.81,pl=.765,dl=.79,ml=.875,fl=.895,vl=1.65,Yt=2.45,_o=1.18,xo=1.82,Pa=.58,gl=.78,Ml=.18,xa=.24,yl=.95,wl=.32,bl=.35,Sl=.32,Aa=1.15,Wn=.26,Ca=.24,Ia=.2,Ea=.5,Tl=new I("#9B87F5"),Pl=new I("#C4B5FD");function Xo(e){return e<0?0:e>1?1:e}function zt(e,t,s){return e+(t-e)*s}function xs(e,t,s){const o=Xo((s-e)/Math.max(t-e,1e-6));return o*o*(3-2*o)}function xl(e,t,s){const o=Xo((s-e)/Math.max(t-e,1e-6));return o*o*o*(o*(o*6-15)+10)}function Cs(e,t){const s=e.attributes.position;for(let o=0;o<s.count;o++){const n=s.getX(o),a=s.getY(o),i=s.getZ(o),r=n/t,p=t+i;s.setXYZ(o,p*Math.sin(r),a,p*Math.cos(r)-t)}s.needsUpdate=!0,e.computeVertexNormals(),e.computeBoundingBox(),e.computeBoundingSphere()}function ln(e,t,s,o,n,a,i){const r=new Tt(e,t,s,14,2,2),p=r.attributes.position,l=t*.5,d=s*.5;for(let h=0;h<p.count;h++){let c=p.getY(h);const u=p.getZ(h);Math.abs(u)>d*.85&&Math.abs(c)>l*.85&&(c-=Math.sign(c)*o),p.setY(h,c+n),p.setZ(h,u+a)}return p.needsUpdate=!0,Cs(r,i),r}function cn(e,t,s,o,n,a,i){const r=new Tt(e,t,s,2,1,2),p=r.attributes.position,l=e*.5,d=s*.5;for(let h=0;h<p.count;h++){let c=p.getX(h);const u=p.getZ(h);Math.abs(u)>d*.85&&Math.abs(c)>l*.85&&(c-=Math.sign(c)*o),p.setX(h,c+n),p.setZ(h,u+a)}return p.needsUpdate=!0,Cs(r,i),r}function Ra(e,t,s){const o=new Pt,n=.14,a=.018;o.moveTo(-n,-a),o.lineTo(n,-a),o.lineTo(n*.82,a),o.lineTo(-n*.82,a),o.closePath();const i=new Ye(o,{depth:.048,bevelEnabled:!0,bevelThickness:.006,bevelSize:.006,bevelSegments:2,curveSegments:2});return i.translate(0,e,t-.024),Cs(i,s),i}function Al(){const t=new Ut(.72,.75,2.04,120,24,!0),s=t.attributes.position;for(let o=0;o<s.count;o++){const n=s.getX(o),a=s.getY(o),i=s.getZ(o),r=Math.hypot(n,i);if(r<.001)continue;const p=Math.atan2(i,n),l=Xo((a+2.04*.5)/2.04),d=xs(0,.085,l)*(1-xs(.915,1,l)),h=.018*Math.sin(l*Math.PI),c=Math.abs(Math.sin(p*12)),u=.056*Math.pow(Math.max(c,1e-6),.85)*d,f=(r+h-u)/r;s.setX(o,n*f),s.setZ(o,i*f)}return s.needsUpdate=!0,t.computeVertexNormals(),t}function Na(e){if(e){const r=[[0,0],[1.3,0],[1.34,.018],[1.34,.052],[1.29,.066],[1.24,.066],[1.24,.133],[1.18,.147],[1.08,.147],[1.08,.217],[1,.2345],[.92,.2345],[.92,.294],[.86,.3115],[0,.3115]].map(([l,d])=>new A(l,1.4865-d)).reverse(),p=new no(r,48);return p.computeVertexNormals(),p}const s=[[0,0],[1.38,0],[1.38,.075],[1.32,.095],[1.24,.095],[1.24,.19],[1.18,.21],[1.08,.21],[1.08,.31],[1,.335],[.92,.335],[.92,.42],[.86,.445],[0,.445]].map(([n,a])=>new A(n,-1.62+a)),o=new no(s,48);return o.computeVertexNormals(),o}function Cl(){const e=(n,a)=>{const i=new Ho(n,.018,12,96);i.rotateX(Math.PI*.5);const r=i.attributes.position,p=new Float32Array(r.count*3),l=new I;for(let d=0;d<r.count;d++){const h=Math.hypot(r.getX(d),r.getZ(d)),c=r.getY(d),u=Xo((h-(n-.018))/.036),m=1-Xo(Math.abs(c)/.018),f=Xo(u*.55+m*.45);l.copy(Tl).lerp(Pl,f),p[d*3]=l.r,p[d*3+1]=l.g,p[d*3+2]=l.b}return i.setAttribute("color",new Qe(p,3)),i.translate(0,a,0),i},t=e(.785,1.06),s=e(.805,-1.06),o=so([t,s],!1);return t.dispose(),s.dispose(),o.computeBoundingBox(),o.computeBoundingSphere(),o}function Il(e){const t=new Ne;t.name="gallery-column-assembly",t.visible=!0;const s=[],o=[],n=ue=>(s.push(ue),ue),a=ue=>(o.push(ue),ue),i=Do({mode:ss.modeB,span:2.65,noiseScale:.95,edgeWidth:.04,direction:-1}),r=new Ne;r.name="gallery-column-core",t.add(r);const p=a(Se(new ee({color:1381414,metalness:.82,roughness:.25,normalMap:e.brushedNormal,normalScale:new A(.42,.42),roughnessMap:e.brushedRoughness,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),l=a(Se(new ee({color:7038863,emissive:3683930,emissiveIntensity:Wn,metalness:.82,roughness:.24,normalMap:e.brushedNormal,normalScale:new A(.3,.3),envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),d=a(Se(new ee({color:7038863,emissive:3683930,emissiveIntensity:Wn,metalness:.82,roughness:.24,normalMap:e.brushedNormal,normalScale:new A(.3,.3),envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),h=a(Se(new ee({color:11973329,emissive:5196659,emissiveIntensity:Ca,metalness:.88,roughness:.18,normalMap:e.brushedNormal,normalScale:new A(.22,.22),envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),c=a(Se(new ee({color:16777215,vertexColors:!0,emissive:10192885,emissiveIntensity:Aa,metalness:.08,roughness:.22,envMapIntensity:.9,transparent:!1,opacity:1,depthWrite:!0}),i)),u=a(Se(new ee({color:1578028,emissive:7231183,emissiveIntensity:Ia,roughness:.09,metalness:.18,envMapIntensity:1.35,transparent:!0,opacity:.36,depthWrite:!1}),i)),m=a(Se(new ee({color:10192885,emissive:7231183,emissiveIntensity:Ea,roughness:.2,metalness:.1,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),f=Al(),y=Na(!1),M=Na(!0),b=n(so([f,y,M],!1));f.dispose(),y.dispose(),M.dispose(),b.computeBoundingBox(),b.computeBoundingSphere();const g=new D(b,p);g.name="column-fluted-obsidian",r.add(g);const v=n(Cl()),w=new D(v,c);w.name="column-lighting-coves",r.add(w);const S=new Ho(1.242,.013,8,48);S.rotateX(Math.PI*.5);const T=new Ho(.925,.012,8,48);T.rotateX(Math.PI*.5);const P=[S.clone().translate(0,-1.43,0),T.clone().translate(0,-1.2,0),T.clone().translate(0,1.192,0),S.clone().translate(0,1.353,0)];S.dispose(),T.dispose();const x=n(so(P,!1));for(const ue of P)ue.dispose();x.computeBoundingBox(),x.computeBoundingSphere();const E=new D(x,d);E.name="column-trim-rings",r.add(E);const B=n(new Ho(1.322,.0085,8,48));B.rotateX(Math.PI*.5),B.translate(0,1.477,0),B.computeBoundingBox(),B.computeBoundingSphere();const _=new D(B,h);_.name="column-top-chamfer-ring",r.add(_);const R=n(new Ut(.84,.86,2.38,48,1,!0)),V=new D(R,u);V.name="column-smoked-glass-core",r.add(V);const O=n(new Ut(.18,.18,2.48,24,1)),te=new D(O,m);te.name="column-amethyst-light-rod",r.add(te);const X=new Ne;X.name="gallery-panels-group",t.add(X);const de=n(new ao(_o,xo,14,1));de.translate(0,0,.008),Cs(de,Yt);const F=n(new Tt(_o+.04,xo+.04,.036,14,1,1));F.translate(0,0,-.015),Cs(F,Yt);const ye=ln(_o+.088,.038,.064,.008,xo*.5+.019,-.01,Yt),oe=ln(_o+.088,.038,.064,.008,-.929,-.01,Yt),ie=cn(.038,xo,.064,.008,-.615,-.01,Yt),Y=cn(.038,xo,.064,.008,_o*.5+.025,-.01,Yt),N=n(so([ye,oe,ie,Y],!1));ye.dispose(),oe.dispose(),ie.dispose(),Y.dispose(),N.computeBoundingBox(),N.computeBoundingSphere();const Q=ln(_o+.022,.012,.024,.004,xo*.5+.004,.008,Yt),K=ln(_o+.022,.012,.024,.004,-.914,.008,Yt),U=cn(.012,xo-.004,.024,.004,-.595,.008,Yt),L=cn(.012,xo-.004,.024,.004,_o*.5+.005,.008,Yt),me=n(so([Q,K,U,L],!1));Q.dispose(),K.dispose(),U.dispose(),L.dispose(),me.computeBoundingBox(),me.computeBoundingSphere();const se=Ra(xo*.5+.034,-.014,Yt),pe=Ra(-.9440000000000001,-.014,Yt),Z=n(so([se,pe],!1));se.dispose(),pe.dispose(),Z.computeBoundingBox(),Z.computeBoundingSphere();const $=new Tt(_o-.06,.008,.012,14,1,1);$.translate(0,0,.014),Cs($,Yt);const ne=xo*.5-.002,J=$.clone().translate(0,ne,0),Ee=$.clone().translate(0,-ne,0);$.dispose();const we=n(so([J,Ee],!1));J.dispose(),Ee.dispose(),we.computeBoundingBox(),we.computeBoundingSphere();const Ce=a(Se(new ee({color:921375,emissive:1578028,emissiveIntensity:.24,roughness:.12,metalness:.2,envMapIntensity:1.3,transparent:!1,opacity:1,depthWrite:!0}),i)),Ke=a(Se(new ee({color:2499899,metalness:.88,roughness:.28,normalMap:e.brushedNormal,normalScale:new A(.35,.35),roughnessMap:e.brushedRoughness,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),nt=a(Se(new ee({color:12104916,metalness:.92,roughness:.18,normalMap:e.brushedNormal,normalScale:new A(.24,.24),roughnessMap:e.brushedRoughness,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),Me=new lt(N,Ke,rn.length);Me.name="gallery-panel-frames",Me.userData={morphSampleWeight:2},Me.instanceMatrix.setUsage(Kt),Me.frustumCulled=!1,X.add(Me);const ae=new lt(me,nt,rn.length);ae.name="gallery-panel-inner-trim",ae.userData={morphSampleWeight:2},ae.instanceMatrix.setUsage(Kt),ae.frustumCulled=!1,X.add(ae);const xe=new lt(Z,l,rn.length);xe.name="gallery-panel-clasps",xe.instanceMatrix.setUsage(Kt),xe.frustumCulled=!1,X.add(xe);const _e=rn.map((ue,Ue)=>{const H=new Ne;H.name=`gallery-monolith-${ue}`,X.add(H);const Ae=e.panelTextures[ue]??null,Je=a(Se(new Io({map:Ae,emissiveMap:Ae,emissive:new I(16777215),emissiveIntensity:Pa,roughness:.24,metalness:.06,clearcoat:.88,clearcoatRoughness:.14,envMapIntensity:.85,transparent:!1,opacity:1,depthWrite:!0}),i)),je=a(Se(new ee({color:10328757,emissive:7231183,emissiveIntensity:xa,metalness:.85,roughness:.22,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),Ve=new D(de,Je);Ve.name=`gallery-panel-${ue}`,Ve.userData={projectId:ue,panelIndex:Ue,morphSampleWeight:2},H.add(Ve);const xt=new D(F,Ce);xt.name=`gallery-backing-${ue}`,H.add(xt);const De=new D(we,je);De.name=`gallery-fillets-${ue}`,H.add(De);const W=(Ue-2.5)*(Math.PI/3);return{root:H,frontMesh:Ve,frontMat:Je,accentMat:je,cylAngle:W,hoverAmount:0}}),$e=_e.map(ue=>ue.frontMesh);let fe=-1,Ie=0,Ze=null;function We(){return $e}function at(ue){fe=ue}function re(ue,Ue,H,Ae){if(ue<ll||ue>cl){t.visible=!1,Ze=Ue;return}t.visible=!0;const Je=Ze===null?.016:Math.min(Math.max(Ue-Ze,.001),.05);Ze=Ue;const je=xl(hl,ul,ue),Ve=xs(Sa,Ta,ue),xt=xs(pl,dl,ue)*(1-xs(ml,fl,ue)),De=zt(-Math.PI*1.1,0,je),W=zt(-2.2,0,je),ve=Ae?.72:1,be=Ae?.55:.22;if(i.uMorphSpan.value=Ae?2.85:2.65,ue<Ts.pStart){const Le=Math.max(ss.pEnd-ss.pStart,1e-6),Pe=Xo((ue-ss.pStart)/Le),{assembleB:Ge}=io(Pe);i.uMorphAmount.value=1-Ge,i.uMorphMode.value=ss.modeB,i.uMorphDirection.value=-1,i.uMorphCenter.value.set(0,zt(W,be,je),0)}else{const Le=Math.max(Ts.pEnd-Ts.pStart,1e-6),Pe=Xo((ue-Ts.pStart)/Le),{dissolveA:Ge}=io(Pe);i.uMorphAmount.value=Ge,i.uMorphMode.value=Ts.modeA,i.uMorphDirection.value=1,i.uMorphCenter.value.set(0,be,0)}const Fe=zt(1,Sl,Ve),le=ve*zt(1,.86,Ve);r.visible=!0,r.position.set(0,W,zt(0,-2.85,Ve)),r.rotation.y=De+Ue*.08*(1-Ve*.55),r.scale.set(le,le,le),d.emissiveIntensity=Wn*Fe,h.emissiveIntensity=Ca*Fe,c.emissiveIntensity=(Aa+.06*Math.sin(Ue*1.65))*Fe,u.emissiveIntensity=(Ia+.04*Math.sin(Ue*1.8))*Fe,m.emissiveIntensity=(Ea+.05*Math.sin(Ue*2.1))*Fe;const tt=1-Math.exp(-10*Je),ut=fe>=0&&fe<_e.length?1:0;Ie=zt(Ie,ut,tt);for(let Le=0;Le<_e.length;Le++){const Pe=_e[Le],Ge=Le===fe?1:0;Pe.hoverAmount=zt(Pe.hoverAmount,Ge,tt);const Lt=.004*Math.abs(Le-2.5),pt=xs(Sa+Lt,Ta+Lt,ue),At=Pe.cylAngle+De,rt=vl*ve,Mt=rt*Math.sin(At),Vt=W,eo=rt*Math.cos(At),yt=At;let Bt,ge,wt,k,ce;if(Ae)Bt=(Le%3-1)*1.13,ge=Le<3?1.72:.02,wt=0,k=0,ce=.9;else{const Wt=(Le-2.5)/2.5;Bt=Wt*2.72,ge=.58,wt=Wt*Wt*.36-.22,k=-Wt*.24,ce=.84}const Be=Math.sin(pt*Math.PI),Oe=Be*(Ae?.32:.62),he=Be*(Ae?.14:.22);let He=zt(Mt,Bt,pt),dt=zt(Vt,ge,pt)+he,Ht=zt(eo,wt,pt)+Oe;const ct=zt(yt,k,pt);dt+=Math.sin(Ue*.95+Le*.85)*.018*pt;const Ct=Pe.hoverAmount*xt,et=wl*Ct;He+=Math.sin(ct)*et,Ht+=Math.cos(ct)*et;const lo=ct*(1-bl*Ct),co=zt(ve,ce,pt);Pe.root.position.set(He,dt,Ht),Pe.root.rotation.set(0,lo,0),Pe.root.scale.set(co,co,co),Pe.root.updateMatrix(),Me.setMatrixAt(Le,Pe.root.matrix),ae.setMatrixAt(Le,Pe.root.matrix),xe.setMatrixAt(Le,Pe.root.matrix);const ho=Math.max(0,Ie-Pe.hoverAmount)*xt,uo=1-Ml*ho;Pe.frontMat.emissiveIntensity=zt(Pa*uo,gl,Ct),Pe.accentMat.emissiveIntensity=zt(xa*uo,yl,Ct)}Me.instanceMatrix.needsUpdate=!0,ae.instanceMatrix.needsUpdate=!0,xe.instanceMatrix.needsUpdate=!0;const st=ps(ue),Nt=(H.active?1:.45)*st;t.rotation.y=H.smoothX*.052*Nt,t.rotation.x=-H.smoothY*.03*Nt}function gt(){Me.dispose(),ae.dispose(),xe.dispose();for(const ue of s)ue.dispose();for(const ue of o)ue.dispose()}return{group:t,update:re,dispose:gt,getInteractiveMeshes:We,setHoveredIndex:at}}const El=`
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
`,vo=8,_s=96,yo=1.04,Un=3.5*yo,ns=ht[5],Nl=Math.max(ns.pEnd-ns.pStart,1e-6),ka=[-3.5*yo,-2.5*yo,-1.5*yo,-.5*yo,.5*yo,1.5*yo,2.5*yo,3.5*yo],Vn=[{place:"Accelerator",name:"Innovation Labs",height:.68},{place:"Paper",name:"IEEE ICASC",height:.82},{place:"Third",name:"START Hack",height:1},{place:"First",name:"HRT Trading",height:1.24},{place:"Second",name:"HRT Algo",height:1.12},{place:"Best project",name:"TU Sofia",height:.92},{place:"Finale",name:"TUM.ai EHL",height:.82},{place:"National",name:"FTC Robotics",height:.68}],kl=.95,Vs=384,ea=128;function Bl(e,t){const s=document.createElement("canvas");s.width=Vs,s.height=ea;const o=new qo(s);o.colorSpace=hs;const n=new wr({map:o,transparent:!0,depthTest:!1,depthWrite:!1,fog:!1,sizeAttenuation:!1,opacity:0}),a=new br(n);return a.center.set(.5,0),a.renderOrder=20,a.userData.skipMorphSample=!0,a.userData.skipSurfaceSample=!0,{sprite:a,draw(i){const r=s.getContext("2d");r&&(r.clearRect(0,0,Vs,ea),r.textAlign="center",r.fillStyle="#ECEAF4",r.font="500 58px 'Cormorant Garamond', Georgia, serif",r.fillText(e,Vs/2,i?112:62),i||(r.fillStyle="#C4B5FD",r.font="500 34px 'JetBrains Mono', ui-monospace, Menlo, monospace",r.fillText(t,Vs/2,112)),o.needsUpdate=!0)},dispose(){o.dispose(),n.dispose()}}}function Ba(e){return e>=1?1:1-Math.pow(2,-10*e)}function _l(){const t=new Pt;t.moveTo(-5.65,-.058),t.lineTo(-4.15,.012),t.lineTo(-1.85,.052),t.lineTo(0,.072),t.lineTo(1.85,.052),t.lineTo(4.15,.012),t.lineTo(5.65,-.058),t.lineTo(5.25,-.155),t.lineTo(2.4,-.21),t.lineTo(0,-.24),t.lineTo(-2.4,-.21),t.lineTo(-5.25,-.155),t.closePath();const s=new Ye(t,{depth:1.16,bevelEnabled:!0,bevelThickness:.065,bevelSize:.055,bevelOffset:0,bevelSegments:2,curveSegments:12});s.translate(0,0,-.58);const o=s.getAttribute("uv");if(o){for(let n=0;n<o.count;n++)o.setXY(n,o.getX(n)*.24,o.getY(n)*.24);o.needsUpdate=!0}return s.computeVertexNormals(),s}function Fl(){const e=new Pt;e.moveTo(-.134,0),e.lineTo(-.11,.98),e.lineTo(.112,.78),e.lineTo(.134,0),e.closePath();const t=new Ye(e,{depth:.2,bevelEnabled:!0,bevelThickness:.022,bevelSize:.018,bevelOffset:0,bevelSegments:2});t.translate(0,0,-.1),t.rotateY(-Math.PI/2);const s=t.getAttribute("position");for(let o=0;o<s.count;o++){const n=s.getX(o),a=s.getY(o)+.016,i=s.getZ(o),r=Te((i+.15)/.3),p=Te(a),l=(1-r*.2)*(1-p*.16);s.setXYZ(o,n*l,a,i)}return s.needsUpdate=!0,t.computeVertexNormals(),t}function Dl(){const e=new Ut(.0095,.011,.74,8,2,!1);e.scale(1,1,.65);const t=e.getAttribute("position");for(let s=0;s<t.count;s++){const o=t.getY(s)+.4,n=Te((o-.03)/.74),a=bn.lerp(.152,.131,n);t.setY(s,o),t.setZ(s,t.getZ(s)+a)}return t.needsUpdate=!0,e.computeVertexNormals(),e}function Ll(){const e=new An(.05,0);return e.scale(.62,1.48,.62),e.computeVertexNormals(),e}function Gl(e){const t=new Ne;t.name="HorizonAssembly",t.visible=!0;const s=new Ne;t.add(s);const o=Do({mode:ns.modeB,span:3.6,noiseScale:.95,edgeWidth:.04,direction:-1}),n=_l(),a=new ee({color:new I(1447208),emissive:new I(591892),emissiveIntensity:.12,metalness:.88,roughness:.19,normalMap:e.brushedNormal,normalScale:new A(.18,.18),roughnessMap:e.brushedRoughness,envMapIntensity:1.55,opacity:1,depthWrite:!0});Se(a,o,"horizon-v2");const i=new D(n,a);i.castShadow=!1,i.receiveShadow=!1,s.add(i);const r=new Tt(7.2,.045,.42),p=new ee({color:new I("#17152c"),metalness:.86,roughness:.34,envMapIntensity:1.05,opacity:1,depthWrite:!0});Se(p,o,"horizon-v2");const l=new D(r,p);l.position.set(0,-.24,-.02),s.add(l);const d=new ao(60,40);d.rotateX(-Math.PI/2);const h={uOpacity:{value:.96}},c=new mt({uniforms:h,vertexShader:`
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
    `,transparent:!0,depthWrite:!1}),u=new D(d,c);u.userData.skipMorphSample=!0,u.userData.skipSurfaceSample=!0,u.position.set(0,-.024,.45),u.receiveShadow=!1,s.add(u);const m={uTime:{value:0},uIntensity:{value:0},uTickStep:{value:yo*(3.25/Un)},uUnfurl:{value:1},uDeepColor:{value:new I("#6E56CF")},uMidColor:{value:new I("#9B87F5")},uPearlColor:{value:new I("#ECEAF4")}},f=new ao(28,12);f.rotateX(-Math.PI/2);const y=new mt({uniforms:m,transparent:!0,depthWrite:!1,blending:Qt,vertexShader:`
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
    `}),M=new D(f,y);M.userData.skipMorphSample=!0,M.userData.skipSurfaceSample=!0,M.position.set(0,-.015,.88),s.add(M);const b={uTime:{value:0},uIntensity:{value:0},uHaloColor:{value:new I("#6E56CF")},uMidColor:{value:new I("#9B87F5")},uCoreColor:{value:new I("#ECEAF4")}},g=new ao(24,4.2),v=new mt({uniforms:b,transparent:!0,depthWrite:!1,blending:Qt,vertexShader:`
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
    `}),w=new D(g,v);w.userData.skipMorphSample=!0,w.userData.skipSurfaceSample=!0,w.position.set(0,.72,-1.75),s.add(w);const S=new ls([new z(-5.5,.025,.1),new z(-4.15,.084,.1),new z(-1.85,.124,.1),new z(0,.145,.1),new z(1.85,.124,.1),new z(4.15,.084,.1),new z(5.5,.025,.1)],!1,"catmullrom",.5),T=new $o(S,40,.017,8,!1),P={uIntensity:{value:0},uOpacity:{value:.42},uEdgeColor:{value:new I("#6E56CF")},uMidColor:{value:new I("#9B87F5")},uCoreColor:{value:new I("#C4B5FD")}},x=new mt({uniforms:P,transparent:!0,depthWrite:!1,blending:Qt,vertexShader:`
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
    `}),E=new D(T,x);E.userData.skipMorphSample=!0,E.userData.skipSurfaceSample=!0,s.add(E);const B=new $o(S,40,.0075,8,!1),_=new ee({color:new I(12891645),emissive:new I(9139445),emissiveIntensity:.78,metalness:.35,roughness:.14,opacity:1,depthWrite:!0});Se(_,o,"horizon-v2");const R=new D(B,_);s.add(R);const V=Fl(),O=new ee({color:new I(3881060),emissive:new I(723224),emissiveIntensity:.14,metalness:.88,roughness:.18,normalMap:e.brushedNormal,normalScale:new A(.18,.18),envMapIntensity:1.65,opacity:1,depthWrite:!0});Se(O,o,"horizon-v2");const te=new lt(V,O,vo);te.instanceMatrix.setUsage(Kt),te.castShadow=!1,te.receiveShadow=!1,s.add(te);const X=new Tt(.32,.055,.36),de=new ee({color:new I(2630982),metalness:.88,roughness:.26,envMapIntensity:1.5,opacity:1,depthWrite:!0});Se(de,o,"horizon-v2");const F=new lt(X,de,vo);F.instanceMatrix.setUsage(Kt),s.add(F);const ye=Dl(),oe=new ee({color:new I(12891645),emissive:new I(10192885),emissiveIntensity:.62,metalness:.25,roughness:.22,opacity:1,depthWrite:!0});Se(oe,o,"horizon-v2");const ie=new lt(ye,oe,vo);ie.instanceMatrix.setUsage(Kt),s.add(ie);const Y=Ll(),N=new Io({color:new I("#C4B5FD"),emissive:new I("#9B87F5"),emissiveIntensity:.92,metalness:.14,roughness:.08,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.65,opacity:1,depthWrite:!0});Se(N,o,"horizon-v2");const Q=new lt(Y,N,vo);Q.instanceMatrix.setUsage(Kt),Q.castShadow=!1,Q.receiveShadow=!1,s.add(Q);const K=new ao(.24,1);K.translate(0,.5,0),K.rotateY(Math.PI);const U={uIntensity:{value:0},uColor:{value:new I("#8B74F5")}},L=new mt({uniforms:U,transparent:!0,depthWrite:!1,blending:Qt,vertexShader:`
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
    `}),me=new lt(K,L,vo);me.userData.skipMorphSample=!0,me.userData.skipSurfaceSample=!0,me.instanceMatrix.setUsage(Kt),s.add(me);const se=new Vo,pe=new Vo,Z=new Vo;Z.rotation.order="YXZ";const $=new Float32Array(vo),ne=new Float32Array(vo),J=new Float32Array(vo);let Ee=-1,we=null;const Ce=new Float32Array(_s*3),Ke=new Float32Array(_s),nt=new Float32Array(_s),Me=new Float32Array(_s*3),ae=[new I("#9B87F5"),new I("#C4B5FD"),new I("#9D9AB5")],xe=H=>{const Ae=Math.sin(H*12.9898+78.233)*43758.5453;return Ae-Math.floor(Ae)};for(let H=0;H<_s;H++){const Ae=xe(H*3+1),Je=xe(H*3+2),je=xe(H*3+3);let Ve=(Ae-.5)*11.6;const xt=Je*2.2-.35,De=(je-.5)*3.4-.4;Ve<-1.8&&xt>.9&&(Ve=Math.abs(Ve)),Ce[H*3]=Ve,Ce[H*3+1]=xt,Ce[H*3+2]=De,Ke[H]=xe(H+101)*Math.PI*2,nt[H]=.045+xe(H+211)*.055;const W=ae[H%ae.length];Me[H*3]=W.r,Me[H*3+1]=W.g,Me[H*3+2]=W.b}const _e=new ro;_e.setAttribute("position",new Qe(Ce,3)),_e.setAttribute("color",new Qe(Me,3)),_e.setAttribute("aPhase",new Qe(Ke,1)),_e.setAttribute("aSpeed",new Qe(nt,1));const $e=typeof window<"u"&&Number.isFinite(window.devicePixelRatio)?window.devicePixelRatio:1,fe=Math.min(Math.max($e,1),2),Ie={uTime:{value:0},uOpacity:{value:0},uPointScale:{value:38*fe},uParticleMap:{value:e.particle}},Ze=new mt({uniforms:Ie,transparent:!0,depthWrite:!1,blending:Qt,vertexShader:`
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
    `}),We=new Mi(_e,Ze);We.userData.skipMorphSample=!0,We.userData.skipSurfaceSample=!0,t.add(We);const at=Vn.map(H=>Bl(H.place,H.name));let re=!1;const gt=H=>{re=H;for(const Ae of at)Ae.draw(H)};for(const H of at)t.add(H.sprite);gt(!1);let ue=!1;document.fonts&&Promise.all([document.fonts.load("500 58px 'Cormorant Garamond'"),document.fonts.load("500 34px 'JetBrains Mono'")]).then(()=>{ue||gt(re)});let Ue=-1;return{group:t,update(H,Ae,Je,je){if(H<.86){t.visible=!1;return}t.visible=!0;const Ve=Te((H-ns.pStart)/Nl),{assembleB:xt}=io(Ve),De=Dt(ns.pStart,.915,H),W=Ba(De),ve=Dt(.915,1,H),be=1-Dt(.985,1,H)*.12,Fe=Math.sin(Te((H-ns.pStart)/.052)*Math.PI),le=je?.66:1,tt=je?.41:1,ut=.94+.06*W;s.scale.setScalar(le*ut);const st=tt*bn.lerp(.46,1,W);i.scale.set(st,1,1),l.scale.set(st,1,1),E.scale.set(st,1,1),R.scale.set(st,1,1);const Nt=je?.14:-.1-ve*.04,Le=je?bn.lerp(.5,.4,W):bn.lerp(.32,.24,W)-ve*.015,Pe=ps(H),Ge=.035*(1-ve*.35)*Pe,Lt=Je.smoothX*Ge,pt=Le+Je.smoothY*(Ge*.55);s.position.set(0,Nt,0),s.rotation.set(pt,Lt,0),o.uMorphMode.value=ns.modeB,o.uMorphDirection.value=-1,o.uMorphAmount.value=1-xt,o.uMorphCenter.value.set(0,je?.14:-.1,0),a.emissiveIntensity=.12*be,O.emissiveIntensity=.14*be,h.uOpacity.value=.96*De*be,u.visible=h.uOpacity.value>.002;const At=.94+Math.sin(Ae*1.15)*.06,rt=De*At*be,Mt=rt*.86,Vt=De*(.9+Math.sin(Ae*.72)*.08)*be+Fe*.26;P.uIntensity.value=rt+Fe*.58,P.uOpacity.value=.42*De*be,E.visible=P.uOpacity.value>.002;const eo=je?.5:Math.min(2.75,1.72*window.innerWidth/window.innerHeight)/Un,yt=yo*eo;m.uTime.value=Ae,m.uIntensity.value=Mt,m.uTickStep.value=yt,m.uUnfurl.value=st,M.visible=Mt>.002,b.uTime.value=Ae,b.uIntensity.value=Vt,w.visible=Vt>.002,U.uIntensity.value=rt,me.visible=rt>.002,_.emissiveIntensity=(.78*At+Fe*.58)*be,oe.emissiveIntensity=.62*At*be,N.emissiveIntensity=(.92*At+Fe*.34)*be;const Bt=.32,ge=Math.min(H,.94);if(Math.abs(ge-Ee)>1e-5||je!==we||eo!==Ue){Ue=eo,Ee=ge,we=je;for(let he=0;he<vo;he++){const He=ka[he]*eo,Ht=Math.abs(ka[he])/Un*.35,ct=Dt(.878+Ht*.016,.916+Ht*.012,H),Ct=Ba(ct),et=Vn[he].height*Math.max(.001,Ct);J[he]=He,$[he]=et,ne[he]=Ct,se.position.set(He,0,-.02),se.rotation.set(0,Bt,0),se.scale.set(1,et,1),se.updateMatrix(),te.setMatrixAt(he,se.matrix),ie.setMatrixAt(he,se.matrix),se.position.set(He,.018,-.02),se.rotation.set(0,Bt,0),se.scale.set(1,Math.max(.001,Ct),1),se.updateMatrix(),F.setMatrixAt(he,se.matrix),Z.position.set(He,-.011,.56),Z.rotation.set(Math.PI/2,Bt,0),Z.scale.set(1,et*.9,1),Z.updateMatrix(),me.setMatrixAt(he,Z.matrix)}te.instanceMatrix.needsUpdate=!0,F.instanceMatrix.needsUpdate=!0,ie.instanceMatrix.needsUpdate=!0,me.instanceMatrix.needsUpdate=!0}for(let he=0;he<vo;he++){const He=$[he]+.13+.04*Math.sin(Ae*.85+he*.9),dt=Math.max(.001,ne[he]);pe.position.set(J[he],He,-.02),pe.rotation.set(0,Bt+Ae*.32+he*.42,0),pe.scale.setScalar(dt),pe.updateMatrix(),Q.setMatrixAt(he,pe.matrix)}Q.instanceMatrix.needsUpdate=!0;const wt=window.innerHeight<=500,k=je||wt;k!==re&&gt(k);const ce=Dt(.914,.934,H),Be=(k?34:46)*(k?.89:.768)/window.innerHeight;s.updateMatrix();for(let he=0;he<vo;he++){const{sprite:He}=at[he];He.visible=ce>.01&&(!k||Vn[he].height>kl),He.visible&&(He.position.set(J[he],$[he]+(wt?.16:.27),-.02).applyMatrix4(s.matrix),He.scale.set(Be*Vs/ea,Be,1),He.material.opacity=ce)}const Oe=De*.34*be;Ie.uTime.value=Ae,Ie.uOpacity.value=Oe,We.visible=Oe>.002,We.position.x=Je.smoothX*.18*Pe,We.position.y=Je.smoothY*.08*Pe},dispose(){ue=!0;for(const H of at)H.dispose();n.dispose(),a.dispose(),r.dispose(),p.dispose(),d.dispose(),c.dispose(),f.dispose(),y.dispose(),g.dispose(),v.dispose(),T.dispose(),x.dispose(),B.dispose(),_.dispose(),V.dispose(),O.dispose(),X.dispose(),de.dispose(),ye.dispose(),oe.dispose(),Y.dispose(),N.dispose(),K.dispose(),L.dispose(),_e.dispose(),Ze.dispose()}}}const oo=18,_a=12,Fa=24,En=[-.76,0,.76],Rn=.035,zl=.036,Sn=.28,Da=.065,ta=.46,Br=.14,Ol=.085,Wl=ta*.5+Br,Ul=3.8,Vl="monolith-glass-diffraction-v1",oa=[[.03,-1.78],[.34,-1.78],[.54,-1.56],[.54,-.96],[.46,-.82],[.46,-.46],[.56,-.32],[.56,.34],[.46,.48],[.46,.84],[.54,.98],[.54,1.54],[.24,1.78],[.03,1.78]],Nn=[[.03,1.78],[.03,.88],[.18,.72],[.18,-.72],[.03,-.88],[.03,-1.78]];function ia(e,t){const s=so(e,!1);for(const o of e)o.dispose();if(!s)throw new Error(`MonolithAssembly: failed to merge ${t}`);return s}function _r(e,t){const s=Math.abs(e);let o=0;s<=Sn?o=Da*Te((s-.03)/(Sn-.03)):o=Da*Te((.56-s)/(.56-Sn));let n=0;for(let a=0;a<En.length;a++){const i=Math.abs(t-En[a]);if(i<Rn){const r=1-i/Rn;r>n&&(n=r)}}return o-n*zl}function hn(e,t,s){const o=e.attributes.position,n=e.attributes.uv,a=Math.floor(o.count/3),i=[],r=[],p=!!n,l=1e-6,d=(c,u,m,f,y)=>{i.push(c,u,m),p&&r.push(f,y)};for(let c=0;c<a;c++){const u=c*3,m=u+1,f=u+2,y=[[o.getX(u),o.getY(u),o.getZ(u),p?n.getX(u):0,p?n.getY(u):0,(t===0?o.getX(u):o.getY(u))-s],[o.getX(m),o.getY(m),o.getZ(m),p?n.getX(m):0,p?n.getY(m):0,(t===0?o.getX(m):o.getY(m))-s],[o.getX(f),o.getY(f),o.getZ(f),p?n.getX(f):0,p?n.getY(f):0,(t===0?o.getX(f):o.getY(f))-s]],M=[],b=[];for(let F=0;F<3;F++)y[F][5]>=l?M.push(F):y[F][5]<=-l&&b.push(F);if(M.length===0||b.length===0){for(let F=0;F<3;F++)d(y[F][0],y[F][1],y[F][2],y[F][3],y[F][4]);continue}let g=-1;if(M.length===1&&b.length===2?g=M[0]:b.length===1&&M.length===2&&(g=b[0]),g===-1){const F=M[0]!==0&&b[0]!==0?0:M[0]!==1&&b[0]!==1?1:2,ye=(F+1)%3,oe=(F+2)%3,ie=y[F],Y=y[ye],N=y[oe],Q=Y[5]/(Y[5]-N[5]),K=Y[0]+(N[0]-Y[0])*Q,U=Y[1]+(N[1]-Y[1])*Q,L=Y[2]+(N[2]-Y[2])*Q,me=Y[3]+(N[3]-Y[3])*Q,se=Y[4]+(N[4]-Y[4])*Q;d(ie[0],ie[1],ie[2],ie[3],ie[4]),d(Y[0],Y[1],Y[2],Y[3],Y[4]),d(K,U,L,me,se),d(ie[0],ie[1],ie[2],ie[3],ie[4]),d(K,U,L,me,se),d(N[0],N[1],N[2],N[3],N[4]);continue}const v=y[g],w=y[(g+1)%3],S=y[(g+2)%3],T=v[5]/(v[5]-w[5]),P=v[5]/(v[5]-S[5]),x=v[0]+(w[0]-v[0])*T,E=v[1]+(w[1]-v[1])*T,B=v[2]+(w[2]-v[2])*T,_=v[3]+(w[3]-v[3])*T,R=v[4]+(w[4]-v[4])*T,V=v[0]+(S[0]-v[0])*P,O=v[1]+(S[1]-v[1])*P,te=v[2]+(S[2]-v[2])*P,X=v[3]+(S[3]-v[3])*P,de=v[4]+(S[4]-v[4])*P;d(v[0],v[1],v[2],v[3],v[4]),d(x,E,B,_,R),d(V,O,te,X,de),d(x,E,B,_,R),d(w[0],w[1],w[2],w[3],w[4]),d(S[0],S[1],S[2],S[3],S[4]),d(x,E,B,_,R),d(S[0],S[1],S[2],S[3],S[4]),d(V,O,te,X,de)}const h=new ro;return h.setAttribute("position",new is(i,3)),p&&h.setAttribute("uv",new is(r,2)),e.dispose(),h}function Hl(e,t=.91){const s=e.attributes.position,o=s.count,n=Math.floor(o/3),a=new Float32Array(n*3),i=new Float32Array(n),r=new Map;for(let l=0;l<n;l++){const d=l*3,h=d+1,c=d+2,u=s.getX(d),m=s.getY(d),f=s.getZ(d),y=s.getX(h)-u,M=s.getY(h)-m,b=s.getZ(h)-f,g=s.getX(c)-u,v=s.getY(c)-m,w=s.getZ(c)-f,S=M*w-b*v,T=b*g-y*w,P=y*v-M*g,x=Math.hypot(S,T,P),E=l*3;x>1e-8?(a[E]=S/x,a[E+1]=T/x,a[E+2]=P/x,i[l]=x):(a[E]=0,a[E+1]=0,a[E+2]=1,i[l]=0);for(let B=0;B<3;B++){const _=d+B,R=`${Math.round(s.getX(_)*1e3)},${Math.round(s.getY(_)*1e3)},${Math.round(s.getZ(_)*1e3)}`;let V=r.get(R);V||(V=[],r.set(R,V)),V.push(l)}}const p=new Float32Array(o*3);for(let l=0;l<n;l++){const d=l*3,h=a[d],c=a[d+1],u=a[d+2];for(let m=0;m<3;m++){const f=l*3+m,y=`${Math.round(s.getX(f)*1e3)},${Math.round(s.getY(f)*1e3)},${Math.round(s.getZ(f)*1e3)}`,M=r.get(y);let b=0,g=0,v=0;if(M)for(let T=0;T<M.length;T++){const P=M[T],x=P*3,E=a[x],B=a[x+1],_=a[x+2];if(h*E+c*B+u*_>=t){const R=i[P];b+=E*R,g+=B*R,v+=_*R}}const w=Math.hypot(b,g,v),S=f*3;w>1e-8?(p[S]=b/w,p[S+1]=g/w,p[S+2]=v/w):(p[S]=h,p[S+1]=c,p[S+2]=u)}}e.setAttribute("normal",new Qe(p,3))}function la(e,t=.45){const s=e.attributes.position,o=e.attributes.normal;if(!s||!o)return;let n=e.attributes.uv;(!n||n.count!==s.count)&&(n=new Qe(new Float32Array(s.count*2),2),e.setAttribute("uv",n));for(let a=0;a<s.count;a++){const i=s.getX(a),r=s.getY(a),p=s.getZ(a),l=o.getX(a),d=o.getZ(a),h=(Math.abs(l)>Math.abs(d)?p:i)*t,c=r*t;n.setXY(a,h,c)}n.needsUpdate=!0}function Xl(e){const t=[...oa,...Nn.slice(1,Nn.length-1)],s=e===1?t:t.slice().reverse().map(([n,a])=>[-n,a]),o=new Pt;o.moveTo(s[0][0],s[0][1]);for(let n=1;n<s.length;n++)o.lineTo(s[n][0],s[n][1]);return o.closePath(),o}function La(e){const t=Xl(e),s=new Ye(t,{depth:ta,bevelEnabled:!0,bevelThickness:Br,bevelSize:Ol,bevelSegments:3,curveSegments:8});s.translate(0,0,-ta*.5),s.computeBoundingBox();let o=1;if(s.boundingBox){const i=s.boundingBox.max.y-s.boundingBox.min.y;i>0&&(o=Ul/i,s.scale(1,o,1))}let n=s;n=hn(n,0,e*Sn);for(let i=0;i<En.length;i++){const r=En[i];n=hn(n,1,r-Rn),n=hn(n,1,r),n=hn(n,1,r+Rn)}const a=n.attributes.position;for(let i=0;i<a.count;i++){const r=a.getX(i),p=a.getY(i),l=a.getZ(i),d=ke(.18,.3,Math.abs(l));if(d>0){const h=l>=0?1:-1,c=_r(r,p)*d;a.setZ(i,l+h*c)}}return a.needsUpdate=!0,Hl(n,.91),la(n,.45),n.computeBoundingSphere(),{geometry:n,scaleY:o}}function un(e,t,s,o,n,a,i,r){const p=e.map(([c,u])=>[(c+n)*t,u*s]),l=[],d=.022;for(let c=0;c<p.length;c++){const u=p[c];if(c>0&&c<p.length-1){const m=p[c-1],f=p[c+1],y=Math.hypot(u[0]-m[0],u[1]-m[1]),M=Math.hypot(f[0]-u[0],f[1]-u[1]),b=Math.min(d,y*.28),g=Math.min(d,M*.28);y>1e-4&&l.push([u[0]-(u[0]-m[0])/y*b,u[1]-(u[1]-m[1])/y*b]),M>1e-4&&l.push([u[0]+(f[0]-u[0])/M*g,u[1]+(f[1]-u[1])/M*g])}else l.push(u)}const h=[];for(const c of[1,-1]){const u=l.map(([f,y])=>{const M=c*(Wl+a+_r(f,y));return new z(f,y,M)}),m=new ls(u,!1,"centripetal",.08);h.push(new $o(m,i,o,r,!1))}return ia(h,"shell contour tube")}function Yl(){const t=new Pt;for(let n=0;n<6;n++){const a=n/6*Math.PI*2+Math.PI/6,i=Math.cos(a)*.36,r=Math.sin(a)*.36;n===0?t.moveTo(i,r):t.lineTo(i,r)}t.closePath();const s=new Ye(t,{depth:2.32,bevelEnabled:!0,bevelThickness:.14,bevelSize:.065,bevelSegments:3,curveSegments:1});s.translate(0,0,-1.16),s.rotateX(Math.PI/2);const o=s;return o.computeVertexNormals(),o.computeBoundingSphere(),o}function ql(){const e=[];for(let o=0;o<_a;o++){const n=o/_a*Math.PI*2,a=new Tt(.01,2.1,.085);a.translate(0,0,.145),a.rotateY(n),e.push(a)}const s=ia(e,"diffraction ribs");return s.computeBoundingSphere(),s}function Ga(e,t,s,o){const n=e+(t-e)*.55,a=Math.min(.025,s*.32),i=[new A(e+a,-s),new A(n,-s),new A(n,-s*.62),new A(t-a,-s*.62),new A(t,-s*.62+a)],r=t+.014,p=.008;o?i.push(new A(t,-s*.24),new A(t-.032,-s*.15),new A(t-.032,s*.15),new A(t,s*.24)):i.push(new A(t,-s*.22),new A(r,-s*.22+p),new A(r,s*.22-p),new A(t,s*.22)),i.push(new A(t,s*.62-a),new A(t-a,s*.62),new A(n,s*.62),new A(n,s),new A(e+a,s),new A(e,s-a),new A(e,-s+a),new A(e+a,-s));const l=new no(i,56);return l.computeVertexNormals(),la(l,.45),l}function $l(e){const t=[];for(let o=0;o<Fa;o++){const n=o%6===0,a=o/Fa*Math.PI*2,i=n?.068:.042,r=n?.014:.01,p=n?.028:.022,l=new Tt(r,i,p);l.translate(0,0,e-.012),l.rotateY(a),t.push(l)}const s=ia(t,"ringMid notches");return s.computeBoundingSphere(),s}function Zl(){const e=new Pt;e.moveTo(-.2,-.075),e.lineTo(.16,-.075),e.lineTo(.23,-.02),e.lineTo(.23,.02),e.lineTo(.16,.075),e.lineTo(-.2,.075),e.lineTo(-.24,.032),e.lineTo(-.24,-.032),e.closePath();const t=new Ye(e,{depth:.022,bevelEnabled:!0,bevelThickness:.004,bevelSize:.008,bevelSegments:1,curveSegments:1});return t.translate(0,0,-.011),t.rotateX(Math.PI/2),t.computeVertexNormals(),la(t,.65),t}function jl(e,t,s){Se(e,t,"glass");const o=e.onBeforeCompile;e.customProgramCacheKey=()=>Vl,e.onBeforeCompile=(n,a)=>{o.call(e,n,a),n.uniforms.uDiffTime=s,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
`)},e.needsUpdate=!0}function Ql(e){const t=new Ne;t.name="MonolithAssembly";const s=new Ne;s.name="MonolithPivot",t.add(s);const o=new Ne;o.name="MonolithSolids",s.add(o);const n=[],a=[],i=ht[0],r=Do({mode:i.modeA,span:2.6,noiseScale:.95,edgeWidth:.04,peelAmp:.14,swirlAmp:.09,peelBand:.18,direction:1}),p={value:0},l=La(1),d=La(-1);n.push(l.geometry,d.geometry);const h=new ee({color:3749976,emissive:new I("#131126"),emissiveIntensity:.2,metalness:.8,roughness:.3,normalMap:e.brushedNormal,normalScale:new A(.2,.2),roughnessMap:e.brushedRoughness,envMapIntensity:1.55,transparent:!1,opacity:1,depthWrite:!0});a.push(h),Se(h,r);const c=new D(l.geometry,h);c.name="MonolithShellRight";const u=new D(d.geometry,h);u.name="MonolithShellLeft",o.add(u,c);const m=un(Nn,1,l.scaleY,.011,.004,-.006,72,8),f=un(Nn,-1,d.scaleY,.011,.004,-.006,72,8);n.push(m,f);const y=new ee({color:new I("#9B87F5"),emissive:new I("#9B87F5"),emissiveIntensity:.8,roughness:.18,metalness:.22,transparent:!1,opacity:1,depthWrite:!0});a.push(y),Se(y,r);const M=new D(m,y);M.name="MonolithInnerWaveguideRight";const b=new D(f,y);b.name="MonolithInnerWaveguideLeft",c.add(M),u.add(b);const g=un(oa,1,l.scaleY,.0075,.002,-.002,96,8),v=un(oa,-1,d.scaleY,.0075,.002,-.002,96,8);n.push(g,v);const w=new ee({color:new I("#B8B4D4"),metalness:.94,roughness:.18,envMapIntensity:1.65,transparent:!1,opacity:1,depthWrite:!0});a.push(w),Se(w,r);const S=new D(g,w);S.name="MonolithChamferRibRight";const T=new D(v,w);T.name="MonolithChamferRibLeft",c.add(S),u.add(T);const P=Yl();n.push(P);const x=new Io({color:5324704,emissive:new I("#2a1f58"),emissiveIntensity:.32,roughness:.1,metalness:.08,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:2,transparent:!0,opacity:.74,depthWrite:!1});a.push(x),jl(x,r,p);const E=new D(P,x);E.name="OpticalGlassCore",E.renderOrder=2,o.add(E);const B=new Ut(.025,.025,2.75,16);n.push(B);const _=new ee({color:new I("#9B87F5"),emissive:new I("#9B87F5"),emissiveIntensity:1,roughness:.15,metalness:.1,transparent:!1,opacity:1,depthWrite:!0});a.push(_),Se(_,r);const R=new D(B,_);R.name="OpticalCoreFilament",R.renderOrder=1,E.add(R);const V=ql();n.push(V);const O=new ee({color:new I("#7C69DB"),emissive:new I("#6E56CF"),emissiveIntensity:.42,metalness:.86,roughness:.2,envMapIntensity:1.5,transparent:!1,opacity:1,depthWrite:!0});a.push(O),Se(O,r);const te=new D(V,O);te.name="OpticalDiffractionRibs",te.renderOrder=1,E.add(te);const X=Ga(.45,.62,.11,!1),de=Ga(.49,.74,.15,!0),F=$l(.74);n.push(X,de,F);const ye=new ee({color:new I("#2b2844"),metalness:.86,roughness:.26,normalMap:e.brushedNormal,normalScale:new A(.12,.12),roughnessMap:e.brushedRoughness,envMapIntensity:1.35,transparent:!1,opacity:1,depthWrite:!0});a.push(ye),Se(ye,r);function oe(fe,Ie,Ze){const We=new D(Ie,ye);return We.name=fe,We.position.y=Ze,o.add(We),We}const ie=oe("CalibrationRingTop",X,.76),Y=oe("CalibrationRingMid",de,0),N=oe("CalibrationRingBottom",X,-.76),Q=new D(F,w);Q.name="CalibrationRingMidNotches",Y.add(Q);const K=Zl();n.push(K);const U=new Io({color:16777215,metalness:.85,roughness:.18,emissive:new I("#6E56CF"),emissiveIntensity:.08,clearcoat:1,clearcoatRoughness:.14,normalMap:e.brushedNormal,normalScale:new A(.08,.08),roughnessMap:e.brushedRoughness,envMapIntensity:1.65,transparent:!1,opacity:1,depthWrite:!0});a.push(U),Se(U,r);const L=new lt(K,U,oo);L.name="SignalLamellae",L.instanceMatrix.setUsage(Kt),o.add(L);const me=new Float32Array(oo),se=new Float32Array(oo),pe=new Float32Array(oo),Z=new Float32Array(oo),$=new Float32Array(oo),ne=new Float32Array(oo),J=new Float32Array(oo),Ee=new I("#2B2848"),we=new I("#9B87F5");for(let fe=0;fe<oo;fe++){const Ie=fe/(oo-1)-.5,Ze=fe/oo*Math.PI*2+.35;me[fe]=Ie,se[fe]=Math.cos(Ze),pe[fe]=Math.sin(Ze),Z[fe]=Ie*1.64,$[fe]=Ie*2.42,ne[fe]=-Ze+Math.PI*.5,J[fe]=Ie*.32,L.setColorAt(fe,fe%2===1?we:Ee)}L.instanceColor&&(L.instanceColor.needsUpdate=!0);const Ce=new Vo,Ke=new z;let nt=Number.NaN,Me=Number.NaN,ae=Number.NaN,xe=null;function _e(fe,Ie,Ze,We){const at=Te(fe);if(at>=.265){t.visible=!1;return}t.visible=!0;const re=Dt(.085,.17,at);We?(t.position.set(0,.92+.14*re,0),t.scale.setScalar(.72-.18*re),xe=!0):xe!==!1&&(t.position.set(0,.06,0),t.scale.setScalar(.9),xe=!1);const gt=Te((at-i.pStart)/(i.pEnd-i.pStart)),ue=io(gt).dissolveA;r.uMorphAmount.value=ue,r.uMorphMode.value=i.modeA,r.uMorphDirection.value=1,t.parent?(t.updateWorldMatrix(!0,!1),t.getWorldPosition(Ke)):Ke.copy(t.position),r.uMorphCenter.value.copy(Ke),p.value=Ie;const Ue=1-ke(.14,.2,at);s.position.y=Math.sin(Ie*.85)*.055*Ue;const H=ps(at),Ae=(Ze.active?1:.35)*H,Je=1-.55*re,je=Ze.smoothX*.22*Ae*Je,Ve=Ze.smoothY*.14*Ae*Je,W=(.24+.35*ke(0,.11,at))*(1-re)+Math.PI*re;s.rotation.y=W+je+Math.sin(Ie*.42)*.04*(1-re)*Ue,s.rotation.x=Ve+Math.cos(Ie*.38)*.025*(1-re)*Ue,y.emissiveIntensity=.8+.55*re;const ve=.015+1.265*re,be=-.18*re;if(u.position.set(-ve,0,be),u.rotation.z=.08*re,c.position.set(ve,0,be),c.rotation.z=-.08*re,E.position.set(0,.06*re,.22*re),E.rotation.y=-.45*re+Ie*.12,ie.position.y=.76+.58*re,ie.scale.setScalar(1+.14*re),ie.rotation.set(.22*re,Ie*.18,-.14*re),Y.position.y=0,Y.scale.setScalar(1+.2*re),Y.rotation.set(-.18*re,-Ie*.14,.16*re),N.position.y=-.76-.58*re,N.scale.setScalar(1+.14*re),N.rotation.set(.22*re,Ie*.16,.14*re),Math.abs(Ie-nt)>=1e-5||Math.abs(re-Me)>=1e-5||Math.abs(Ue-ae)>=1e-5){const le=.78*re,tt=1+.2*re,ut=.014*(1-re*.5)*Ue,st=Ie*1.4,Nt=Ie*.7,Le=.1*re,Pe=.26*re;for(let Ge=0;Ge<oo;Ge++){const Lt=se[Ge],pt=pe[Ge],At=Z[Ge],rt=Math.sin(st+Ge*.45)*ut;Ce.position.set(Lt*le,At+($[Ge]-At)*re+rt,pt*le);const Mt=J[Ge]+Math.sin(Nt+Ge*.25)*.04*Ue;Ce.rotation.set(.18+Le*Lt,Mt+(ne[Ge]-Mt)*re,Pe*pt),Ce.scale.set(tt,1,tt),Ce.updateMatrix(),L.setMatrixAt(Ge,Ce.matrix)}L.instanceMatrix.needsUpdate=!0,nt=Ie,Me=re,ae=Ue}}function $e(){for(const fe of n)fe.dispose();for(const fe of a)fe.dispose()}return{group:t,update:_e,dispose:$e}}const Rt=1.75,ft=1.55,St=240,vt=210,Jt=St+1,Lo=Jt*(vt+1),qs=.78,$s=-1.12;function Fr(e){let t=e;return()=>{t=t+1831565813|0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function pn(e,t){let s=Math.imul(e,374761393)+Math.imul(t,668265263);return s=Math.imul(s^s>>>13,1274126177),((s^s>>>16)>>>0)/4294967296}function dn(e,t){const s=Math.floor(e),o=Math.floor(t);let n=e-s,a=t-o;n=n*n*n*(n*(n*6-15)+10),a=a*a*a*(a*(a*6-15)+10);const i=pn(s,o),r=pn(s+1,o),p=pn(s,o+1),l=pn(s+1,o+1);return(i+(r-i)*n+(p-i)*a+(i-r-p+l)*n*a)*2-1}function tn(e,t){let s=e.slice(),o=new Float32Array(Lo);const n=1/(t*2+1);for(let a=0;a<2;a++)for(const[i,r,p,l]of[[vt+1,Jt,1,Jt],[Jt,vt+1,Jt,1]]){const d=r-1;for(let h=0;h<i;h++){const c=h*l;let u=0;for(let m=-t;m<=t;m++)u+=s[c+Math.min(d,Math.max(0,m))*p];for(let m=0;m<r;m++)o[c+m*p]=u*n,u+=s[c+Math.min(d,m+t+1)*p]-s[c+Math.max(0,m-t)*p]}[s,o]=[o,s]}return s}function Kl(){const e=Fr(20417),t=()=>(e()+e()+e()-1.5)*1.15,s=new Float32Array(Lo),o=3.2,n=(a,i,r,p)=>{const l=p*3,d=e()*Math.PI,h=Math.cos(d),c=Math.sin(d),u=1+e()*.55,m=e()*Math.PI*2,f=.1+e()*.16,y=2.3+e()*.5,M=Math.max(0,Math.ceil((a-l+Rt)/(2*Rt)*St)),b=Math.min(St,Math.floor((a+l+Rt)/(2*Rt)*St)),g=Math.max(0,Math.ceil((i-l+ft)/(2*ft)*vt)),v=Math.min(vt,Math.floor((i+l+ft)/(2*ft)*vt));for(let w=g;w<=v;w++){const S=w/vt*2*ft-ft-i;for(let T=M;T<=b;T++){const P=T/St*2*Rt-Rt-a,x=(P*h+S*c)/u,E=-P*c+S*h,B=Math.atan2(E,x),_=Math.sqrt(x*x+E*E)/p*(1+f*Math.sin(3*B+m)+f*.6*Math.sin(2*B-m));if(_>3)continue;const R=r*Math.max(0,Math.exp(-.62*Math.pow(_,y))-.02);R<=0||(s[w*Jt+T]+=Math.pow(R,o))}}};for(let a=0;a<74;a++){const i=e(),r=.31*(.5+Math.sin(i*Math.PI)*.8),p=Math.pow(e(),1.7);n(-1.12+i*1.95+t()*r*.7,-.02+i*.72+Math.sin(i*5)*.09+t()*r,.035+p*.165,.045+p*.062+e()*.02)}for(let a=0;a<17;a++){const i=Math.pow(e(),1.5);n(-.58+t()*.42,-1.02+t()*.17,.03+i*.12,.05+i*.06)}for(let a=0;a<30;a++)n((e()*2-1)*1.55,(e()*2-1)*1.35,.015+e()*e()*.07,.035+e()*.03);for(let a=0;a<Lo;a++)s[a]=Math.pow(s[a],1/o);return tn(s,2)}function Jl(e){const t=tn(e,3),s=tn(e,9),o=new Float32Array(Lo);for(let n=0;n<Lo;n++){const a=Math.max(0,t[n]-e[n])*26+Math.max(0,s[n]-e[n])*11;o[n]=1/(1+a)}return o}function Dr(e){for(;;){const t=e.next();if(t.done)return t.value}}const e0=()=>Dr(Lr());function*Lr(){const e=Kl();yield;const t=tn(e,5),s=tn(e,11),o=Array.from({length:7},()=>new Float32Array(Lo));for(let a=0;a<=vt;a++){a%8===0&&(yield);const i=a/vt*2*ft-ft;for(let r=0;r<=St;r++){const p=r/St*2*Rt-Rt,l=a*Jt+r,d=p/Rt,h=i/ft,c=dn(p*.9+3.1,i*.9+7.7),u=dn(p*2.1+11.3,i*2.3+1.9),m=dn(p*5.2+5.9,i*6.1+4.2),f=dn(p*13+1.3,i*15+9.4),y=-.2+.1*d*d+.07*h*h+.05*d*Math.max(0,d)*(1-h)+.02*c+.006*u,M=p-.16,b=i+.32,g=M*M+b*b,v=Math.exp(-g/.072),w=Math.exp(-g/.34),S=Math.exp(-Math.pow(Math.sqrt(g)-.62,2)/.09),T=y+.052+.002*f+e[l],P=y+.052+.158+.03*w+.42*t[l]+.006*m+.0025*f,x=T+.05,E=P-x,B=.5*(P+x+Math.sqrt(E*E+9e-4)),R=y+.21+.108*(1-.72*v)+.03*w+.2*s[l]+.008*u+.003*m-B-.03,V=B+.03+.5*(R+Math.sqrt(R*R+6e-4)),O=V+.185*(1-.6*w*.35-.8*v)+.03*S+.012*u-.1*s[l],te=O+(.052+.018*d)*(1-.88*v)+.014*c*(1-v)+.002*m;o[5][l]=y,o[4][l]=T,o[3][l]=B,o[2][l]=V,o[1][l]=O,o[0][l]=Math.max(te,O+.008),o[6][l]=y-.36-.05*u-.018*m-.03*c}}const n=[];for(const a of o.slice(0,6))yield,n.push(Jl(a));return{surfaces:o,drusen:e,occlusion:n}}const Tn=64,t0=()=>Dr(Gr());function*Gr(){const e=Tn,t=Fr(77),s=new Uint8Array(e*e*e*4),o=new Float32Array(e*e*e);for(let v=0;v<o.length;v++)o[v]=t();const n=v=>Float32Array.from({length:v**3},t),a=8,i=16,r=n(a),p=n(i),l=v=>{const w=new Int32Array(e),S=new Int32Array(e),T=new Float32Array(e);for(let P=0;P<e;P++){const x=P/e*v;w[P]=Math.floor(x),S[P]=(w[P]+1)%v;const E=x-w[P];T[P]=E*E*(3-2*E)}return{a:w,b:S,f:T}},d=l(a),h=l(i),c=(v,w,S,T,P,x)=>{const E=S.f[T],B=S.f[P],_=S.f[x],R=(te,X)=>{const de=(X*w+te)*w;return v[de+S.a[T]]*(1-E)+v[de+S.b[T]]*E},V=R(S.a[P],S.a[x])*(1-B)+R(S.b[P],S.a[x])*B,O=R(S.a[P],S.b[x])*(1-B)+R(S.b[P],S.b[x])*B;return V*(1-_)+O*_},u=6,m=e/u,f=n(u),y=n(u),M=n(u),b=n(u),g=v=>(v+e)%e;for(let v=0,w=0;v<e;v++){yield;const S=Math.floor(v/m);for(let T=0;T<e;T++){const P=Math.floor(T/m);for(let x=0;x<e;x++,w++){const E=Math.floor(x/m);let B=9;for(let R=-1;R<=1;R++){const V=(S+R+u)%u;for(let O=-1;O<=1;O++){const te=(P+O+u)%u;for(let X=-1;X<=1;X++){const de=(E+X+u)%u,F=(V*u+te)*u+de,ye=(E+X+f[F])*m-x,oe=(P+O+y[F])*m-T,ie=(S+R+M[F])*m-v,Y=(ye*ye+oe*oe+ie*ie)/(.35+.9*b[F]);Y<B*m*m&&(B=Y/(m*m))}}}const _=w*4;s[_]=o[w]*255,s[_+1]=(c(r,a,d,x,T,v)*.68+c(p,i,h,x,T,v)*.32)*255,s[_+2]=Math.min(1,Math.sqrt(B))*255,s[_+3]=(o[w]*.4+(o[g(x+1)+(T+v*e)*e]+o[g(x-1)+(T+v*e)*e])*.18+(o[x+(g(T+1)+v*e)*e]+o[x+(g(T-1)+v*e)*e])*.12)*255}}}return s}const go=e=>e.toFixed(5),mn=[{name:"ILM / RNFL",color:"#6E4256"},{name:"GCL + IPL",color:"#3E8290"},{name:"INL / OPL",color:"#6E68A8"},{name:"ONL / IS-OS",color:"#5B1C9E"},{name:"RPE",color:"#453A9C"},{name:"Choroid / BG",color:"#4C5A59"}],za=e=>`mat3(${e.elements.map(t=>t.toFixed(6)).join(", ")})`,o0=new Cn().set(.59719,.35458,.04823,.076,.90834,.01566,.0284,.13383,.83777),s0=new Cn().set(1.60475,-.53108,-.07367,-.10208,1.10813,-.00605,-.00327,-.07276,1.07602),n0=`
  vec3 display(vec3 c) {
    vec3 o = clamp(${za(s0.clone().invert())} * min(c, 0.92), 0.0, 0.94);
    vec3 a = 1.0 - 0.983729 * o;
    vec3 b = 0.0245786 - 0.432951 * o;
    vec3 v = (-b + sqrt(b * b + 4.0 * a * (0.238081 * o + 0.000090537))) / (2.0 * a);
    return max(${za(o0.clone().invert())} * v, 0.0) * ${(.6/1.12).toFixed(6)};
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

    vec2 uv = (vec2((vP.x + ${go(Rt)}) * ${go(St/(2*Rt))}, (vP.z + ${go(ft)}) * ${go(vt/(2*ft))}) + 0.5) / vec2(${go(St+1)}, ${go(vt+1)});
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
`;function Fs(e,t,s,o={}){return new mt({name:`Retina_${e}`,defines:{[e]:1},uniforms:{...s,...t,uIndex:{value:0},uFade:{value:1},uCore:{value:1},...o},vertexShader:`uniform float uScan;
${a0}`,fragmentShader:`uniform float uScan;
${r0}`,transparent:!0,side:rs,depthWrite:e==="SLAB"})}const Ds=ht[1],Ls=ht[2],i0=.34,l0=.53,Oa=.392,c0=.478,Wa=25,Jo=4,h0=[0,1.05,.69,.36,0,0],es=[.08,.24],Oo=[.26,.35],Ua=[0,.35,.365,.38,0,0],Va=[Oo[1],.58,.65,.72,9,Oo[1]],u0=.06,p0=.22,d0=[{t:0,yaw:.84,pitch:.18,scale:.84,x:.92,y:.4},{t:.16,yaw:.72,pitch:.24,scale:.84,x:.92,y:.4},{t:.26,yaw:.55,pitch:.31,scale:.84,x:.92,y:.42},{t:.36,yaw:.5,pitch:.32,scale:.82,x:.86,y:.34},{t:.48,yaw:.48,pitch:.31,scale:.82,x:.74,y:.06},{t:.6,yaw:.48,pitch:.32,scale:.82,x:.72,y:.08},{t:.74,yaw:.48,pitch:.35,scale:.88,x:.66,y:.36},{t:.88,yaw:.5,pitch:.36,scale:1,x:.6,y:.56},{t:1,yaw:.52,pitch:.36,scale:1.06,x:.62,y:.64}],m0=[{t:0,yaw:.84,pitch:.18,scale:.5,x:0,y:.76},{t:.16,yaw:.72,pitch:.24,scale:.5,x:0,y:.76},{t:.26,yaw:.55,pitch:.31,scale:.5,x:0,y:.8},{t:.36,yaw:.5,pitch:.33,scale:.47,x:-.08,y:.76},{t:.48,yaw:.48,pitch:.33,scale:.4,x:-.35,y:.52},{t:.6,yaw:.48,pitch:.35,scale:.4,x:-.35,y:.54},{t:.74,yaw:.48,pitch:.38,scale:.45,x:-.32,y:.7},{t:.88,yaw:.5,pitch:.4,scale:.53,x:0,y:.78},{t:1,yaw:.52,pitch:.4,scale:.55,x:0,y:.8}],f0=["yaw","pitch","scale","x","y"];function v0(e,t,s){let o=0;for(;o<e.length-2&&t>e[o+1].t;)o++;const n=e[o],a=e[o+1],i=e[Math.max(0,o-1)],r=e[Math.min(e.length-1,o+2)],p=a.t-n.t,l=Te((t-n.t)/p),d=l*l,h=d*l;for(const c of f0){const u=i===n?0:(a[c]-i[c])/(a.t-i.t)*p,m=r===a?0:(r[c]-n[c])/(r.t-n.t)*p;s[c]=n[c]*(2*h-3*d+1)+u*(h-2*d+l)+a[c]*(3*d-2*h)+m*(h-d)}}class Hs{constructor(){j(this,"position",[]);j(this,"normal",[]);j(this,"index",[])}add(t,s,o,n,a,i){const r=t==="x"?St:vt;let p=-1;for(let l=0;l<=r;l+=n){const d=t==="x"?l:s,h=t==="x"?s:l,c=h*Jt+d,u=d/St*2*Rt-Rt,m=h/vt*2*ft-ft,f=this.position.length/3,y=a(c,u,m);this.position.push(u,y,m,u,Math.max(y,i(c,u,m)),m);for(let M=0;M<2;M++)this.normal.push(t==="x"?0:o,0,t==="x"?o:0);p>=0&&((t==="x"?o>0:o<0)?this.index.push(p,f,p+1,p+1,f,f+1):this.index.push(p,p+1,f,f,p+1,f+1)),p=f}}build(){const t=new ro;return t.setAttribute("position",new is(this.position,3)),t.setAttribute("normal",new is(this.normal,3)),t.setIndex(this.index),t}}function g0(e,t,s,o){const n=St/o+1,a=vt/o+1,i=new Hs,r=v=>t[v],p=v=>e[v];i.add("x",vt,1,o,r,p),i.add("x",0,-1,o,r,p),i.add("z",0,-1,o,r,p),i.add("z",St,1,o,r,p);const l=i.position.length/3,d=n*a+l,h=new Float32Array(d*3),c=new Float32Array(d*3),u=new Float32Array(d*3),m=new Uint32Array((n-1)*(a-1)*6+i.index.length),f=2*Rt/St,y=2*ft/vt;let M=0;for(let v=0;v<=vt;v+=o)for(let w=0;w<=St;w+=o,M++){const S=v*Jt+w,T=Math.max(0,w-o),P=Math.min(St,w+o),x=Math.max(0,v-o),E=Math.min(vt,v+o),B=(e[v*Jt+P]-e[v*Jt+T])/((P-T)*f),_=(e[E*Jt+w]-e[x*Jt+w])/((E-x)*y),R=1/Math.hypot(B,1,_);h[M*3]=w*f-Rt,h[M*3+1]=e[S],h[M*3+2]=v*y-ft,c[M*3]=-B*R,c[M*3+1]=R,c[M*3+2]=-_*R,u[M*3]=s[S],u[M*3+1]=1,u[M*3+2]=1}h.set(i.position,M*3),c.set(i.normal,M*3);let b=0;for(let v=0;v<a-1;v++)for(let w=0;w<n-1;w++){const S=v*n+w;m[b++]=S,m[b++]=S+n,m[b++]=S+1,m[b++]=S+1,m[b++]=S+n,m[b++]=S+n+1}for(const v of i.index)m[b++]=v+M;const g=new ro;return g.setAttribute("position",new Qe(h,3)),g.setAttribute("normal",new Qe(c,3)),g.setAttribute("aBake",new Qe(u,3)),g.setIndex(new Qe(m,1)),g}function Ha(e){const t=new Uint16Array(Lo*4);for(let o=0;o<4;o++){const n=e[o];for(let a=0;a<Lo;a++)t[a*4+o]=wi.toHalfFloat(n[a])}const s=new Sr(t,St+1,vt+1,Tr,As);return s.minFilter=Zo,s.magFilter=Zo,s.needsUpdate=!0,s}function M0(e,t){const s=document.createElement("canvas");s.width=512,s.height=64;const o=new qo(s);o.colorSpace=hs;const n=new wr({map:o,transparent:!0,depthTest:!1,depthWrite:!1,opacity:0,fog:!1,sizeAttenuation:!1}),a=new br(n);a.center.set(0,.5),a.renderOrder=20,a.userData.skipMorphSample=!0;const i=()=>{const r=s.getContext("2d");r&&(r.clearRect(0,0,512,64),r.strokeStyle=t,r.lineWidth=3,r.beginPath(),r.moveTo(4,32),r.lineTo(56,32),r.stroke(),r.font="500 30px 'JetBrains Mono', ui-monospace, Menlo, monospace",r.textBaseline="middle",r.fillStyle="#D9D5EC",r.fillText(e,74,34),o.needsUpdate=!0)};return i(),{sprite:a,draw:i,dispose:()=>{o.dispose(),n.dispose()}}}function y0(e,t={}){const s=performance.now(),o=t.morph!==!1;let n=t.labels!==!1;const a=window.innerWidth<768||window.matchMedia("(pointer: coarse)").matches,i=t.field??e0(),r=i.surfaces,p=Ha([r[0],r[1],r[2],r[3]]),l=Ha([r[4],r[5],r[6],i.drusen]),d=new yi(t.noise??t0(),Tn,Tn,Tn);d.wrapS=d.wrapT=d.wrapR=cs,d.minFilter=kn,d.magFilter=Zo,d.generateMipmaps=!0,d.needsUpdate=!0;const h=new Ne;h.name="OctVolumeAssembly";const c=new Ne;c.name="OctVolumeRoot",h.add(c);const u=Do({mode:Ds.modeB,span:2.65,noiseScale:.95,edgeWidth:.04,direction:-1}),m={uH0:{value:p},uH1:{value:l},uNoise:{value:d},uLabel:{value:mn.map(U=>new I(U.color))},uScan:{value:ft},uWash:{value:0},uHaze:{value:1},uBeam:{value:1}},f=[],y=[],M=(U,L,me,se,pe)=>{const Z=new D(L,me);return Z.name=U,Z.renderOrder=se,Z.frustumCulled=!1,pe>0?Z.userData.morphSampleWeight=pe:Z.userData.skipMorphSample=!0,f.push(L),y.push(me),c.add(Z),Z},b=mn.map((U,L)=>{const me=L===Jo?a?2:1:a?3:2,se=g0(r[L],r[L+1],i.occlusion[L],me),pe=Fs("SLAB",m,u,{uIndex:{value:L}});return M(`oct_layer_${U.name}`,se,pe,2+L,L===Jo?3:1)}),g=new Hs,v=new Hs,w=()=>qs,S=()=>$s,T=U=>r[0][U],P=U=>r[6][U];g.add("x",0,-1,6,T,w),g.add("z",0,-1,6,T,w),g.add("z",St,1,6,T,w),v.add("z",0,-1,6,S,P),v.add("z",St,1,6,S,P);const x=Fs("WALL",m,u),E=M("oct_vitreous",g.build(),x,1,0),B=M("oct_signal_tail",v.build(),x,9,0),_=new ao(2*Rt,qs-$s);_.translate(0,(qs+$s)/2,0);const R=Fs("SECTION",m,u),V=M("oct_scan_plane",_,R,10,0),O=new Hs,te=new Hs;for(let U=0;U<Wa;U++){const L=Math.round(U/(Wa-1)*vt);te.add("x",L,1,4,T,w),te.add("x",L,1,4,S,P),O.add("x",L,1,4,P,T)}const X=Fs("SLICE",m,u);X.depthWrite=!0;const de=Fs("SLICE",m,u),F=M("oct_sparse_slices",O.build(),X,11,3),ye=M("oct_sparse_haze",te.build(),de,12,0),oe=M0(mn[Jo].name,mn[Jo].color);h.add(oe.sprite);let ie=!1;document.fonts&&document.fonts.load("500 30px 'JetBrains Mono'").then(()=>{ie||oe.draw()});const Y={t:0,yaw:0,pitch:0,scale:1,x:0,y:0},N=new z,Q=performance.now()-s;function K(U,L,me,se){if(h.visible=U>=i0&&U<=l0,!h.visible)return;let pe=0;if(o)if(U<Ls.pStart){const ae=Te((U-Ds.pStart)/(Ds.pEnd-Ds.pStart));pe=1-io(ae).assembleB,u.uMorphMode.value=Ds.modeB}else{const ae=Te((U-Ls.pStart)/(Ls.pEnd-Ls.pStart));pe=io(ae).dissolveA,u.uMorphMode.value=Ls.modeA}u.uMorphAmount.value=pe;const Z=pe<.999,$=Te((U-Oa)/(c0-Oa)),ne=Te(($-es[0])/(es[1]-es[0])),J=ke(0,1,ne)*.4+ne*.6,Ee=J>0,we=J>=1,Ce=-ft+2*ft*J;m.uScan.value=we?ft+8e-4:Ce,m.uBeam.value=ke(es[0]-.03,es[0],$)*(1-ke(es[1]-.005,es[1]+.02,$));const Ke=Te(($-Oo[0])/(Oo[1]-Oo[0]));if(m.uWash.value=ke(0,1,Ke)*.75+Ke*.25,m.uHaze.value=1-ke(Oo[0]+.01,Oo[1],$),v0(se?m0:d0,$,Y),!se){const ae=Te((1.6-window.innerWidth/window.innerHeight)/.27);Y.scale*=1-.24*ae,Y.x-=.16*ae,Y.y+=.16*ae}const nt=ps(U);h.scale.setScalar(Y.scale),h.position.set(Y.x,Y.y,0),c.rotation.set(Y.pitch-me.smoothY*.07*nt,Y.yaw+me.smoothX*.12*nt,0),u.uMorphCenter.value.copy(h.position);for(let ae=0;ae<b.length;ae++){const xe=ae>=1&&ae<=Jo,_e=ae===Jo||!xe?0:ke(Ua[ae],Ua[ae]+.12,$),$e=xe?Te(($-Va[ae])/u0):0,fe=b[ae].material;if(b[ae].visible=Z&&Ee&&(xe?$e<1:$<Va[ae]),b[ae].position.y=h0[ae]*_e+p0*$e*$e,b[ae].renderOrder=$e>0?15:2+ae,fe.depthWrite=$e===0,fe.uniforms.uFade.value=1-ke(0,1,$e),ae!==Jo)continue;const Ze=n&&Z&&xe?ke(.45,.49,$)*(1-ke(.84,.88,$)):0,{sprite:We}=oe;if(We.visible=Ze>.01,We.visible){const at=Lo-1;N.set(Rt,(r[ae][at]+r[ae+1][at])*.5+b[ae].position.y,ft),N.applyEuler(c.rotation),We.position.copy(N),We.material.opacity=Ze*.9;const re=se?.19:.2;We.scale.set(re/Y.scale,re/8/Y.scale,1)}}const Me=Z&&m.uHaze.value>.005;E.visible=Me&&Ee,B.visible=Me&&Ee,V.visible=Me&&Ee,R.uniforms.uCore.value=$<Oo[0]?1:0,F.visible=Z&&!we,ye.visible=Z&&!we}return{group:h,update:K,buildMs:Q,setLabelsVisible(U){n=U},dispose(){ie=!0;for(const U of f)U.dispose();for(const U of new Set(y))U.dispose();oe.dispose(),p.dispose(),l.dispose(),d.dispose()}}}const Xa=[206,261,319,205,233,149,94,192,210,210,204,126,147,217,141,135,186,182,137,68,165,185,203,211,237,257,245,286,362,348,347,346,349,328,382,413,441,485,540,496,464,407,401,352,341,331,260,304,298,247,261,285,217,102,82,107,115,161,123,117,91,72,83,112,83,0,63,111,153,212,208,157,181,129,192,231,266,287,262,280,300,373,273,319,410,542,561,498,494,516,547,465,534,478,470,540,461,432,375,349,325,390,288,395,405,450,523,592,715,597,684,734,726,722,750,653,712,759,739,709,671,673,583,583,591,484,447,507,491,507,479,312,295,237,203,311,344,369,296,308,332,376,422,437,434,479,508,587,632,585,632,694,709,766,918,999,925,895,750,748,726,800,820,819,930,943,772,740,779,742,684,601,697,695,735,754,761,766,775,712,733,776,797,767,851,794,785,672,789,674,624,647,790,726,698,659,670,608,633,709,698,734,854,712,596,675,747,698,669,826,726,767,746,722,726,581,574,596,577,502,536,580,550,547,582,576,605,658,591,616,555,537,632,743,797,851,839,852,866,885,926],Co=Math.PI*2,wo=3,Hn=36,Xn=18,ms=6,Ya=28,qa=6,$a=.013,Ot=1.32,fn=.68,Zs=[1.24,1.58,2.2],zr=[[.42,0,.28],[-.58,1.05,-.34],[.26,-.85,.68]],Za=[.58,-.41,.29],vn=88,js=[0,Co/3,2*Co/3],w0=.34,ja=.24,Qa=-.14,b0="onlychuds-crystal-fresnel-morph-v1";function S0(e){const t=e.index?e.toNonIndexed():e.clone();t.getAttribute("normal")||t.computeVertexNormals();const s=t.getAttribute("position");t.getAttribute("uv")||t.setAttribute("uv",new Qe(new Float32Array(s.count*2),2));for(const o of Object.keys(t.attributes))o!=="position"&&o!=="normal"&&o!=="uv"&&t.deleteAttribute(o);return e.dispose(),t}function ca(e){const t=e.map(o=>S0(o)),s=so(t,!1);for(const o of t)o.dispose();if(!s)throw new Error("OnlyChudsCoreAssembly: mergeGeometries returned null");return s}function T0(e){const t=[new z(e,0,0),new z(-e,0,0),new z(0,e,0),new z(0,-e,0),new z(0,0,e),new z(0,0,-e)],s=[[2,0],[2,1],[2,4],[2,5],[3,0],[3,1],[3,4],[3,5],[0,4],[4,1],[1,5],[5,0]],o=new z(0,1,0),n=new z,a=new z,i=new Es,r=[];for(let l=0;l<s.length;l++){const[d,h]=s[l],c=t[d],u=t[h];n.subVectors(u,c);const m=n.length();n.normalize(),a.addVectors(c,u).multiplyScalar(.5),i.setFromUnitVectors(o,n);const f=new Ut(.022,.022,m*.94,6,1,!1);f.applyQuaternion(i),f.translate(a.x,a.y,a.z),r.push(f)}const p=[new A(.002,-.022),new A(.068,-.022),new A(.074,-.008),new A(.056,.022),new A(.036,.038),new A(.002,.038)];for(let l=0;l<t.length;l++){const d=t[l];n.copy(d).normalize(),i.setFromUnitVectors(o,n);const h=new no(p,6);h.applyQuaternion(i),h.translate(d.x,d.y,d.z),r.push(h)}return ca(r)}function P0(){const e=new Pt;e.moveTo(-.56,.14),e.lineTo(-.34,.19),e.lineTo(-.18,.08),e.lineTo(.18,.08),e.lineTo(.34,.19),e.lineTo(.56,.14),e.lineTo(.5,-.06),e.lineTo(.24,-.18),e.lineTo(0,-.21),e.lineTo(-.24,-.18),e.lineTo(-.5,-.06),e.closePath();const t={depth:.56,bevelEnabled:!0,bevelThickness:.05,bevelSize:.03,bevelSegments:2,curveSegments:1},s=new Ye(e,t);return s.center(),s.rotateX(-Math.PI*.5),s.computeVertexNormals(),s}function x0(){const e=[],t=new Pt;t.moveTo(-.075,-.235),t.lineTo(.075,-.235),t.lineTo(.058,.245),t.lineTo(-.058,.245),t.closePath();const s=new Ye(t,{depth:.66,bevelEnabled:!0,bevelThickness:.015,bevelSize:.012,bevelSegments:1});s.center(),s.rotateX(-Math.PI*.5),s.translate(0,0,.04),e.push(s);for(const o of[-1,1]){const n=new Tt(.11,.14,.34);n.translate(o*.33,0,.01),e.push(n);const a=new Tt(.24,.045,.24);a.rotateZ(o*-.18),a.translate(o*.21,.31,.03),e.push(a);const i=new Tt(.24,.045,.24);i.rotateZ(o*.18),i.translate(o*.21,-.31,.03),e.push(i)}return ca(e)}function A0(){const e=new An(.135,0);return e.scale(.88,1.48,.72),e.translate(0,0,-.095),e.computeVertexNormals(),e}function C0(){const e=[new A(1.86,-.038),new A(1.885,-.056),new A(2.035,-.056),new A(2.06,-.034),new A(2.06,-.012),new A(2.035,-.008),new A(2.035,.008),new A(2.06,.012),new A(2.06,.034),new A(2.035,.056),new A(1.885,.056),new A(1.86,.038),new A(1.86,-.038)],t=104*Math.PI/180,s=16*Math.PI/180,o=[];for(let n=0;n<3;n++){const a=n*(Co/3)+s*.5,i=new no(e,28,a,t);o.push(i)}return ca(o)}function I0(){const e=new Pt;e.moveTo(-.011,-.058),e.lineTo(.011,-.058),e.lineTo(.016,.035),e.lineTo(0,.068),e.lineTo(-.016,.035),e.closePath();const t=new Ye(e,{depth:.044,bevelEnabled:!0,bevelThickness:.006,bevelSize:.004,bevelSegments:1});return t.center(),t.rotateX(-Math.PI*.5),t.computeVertexNormals(),t}function E0(){const e=[];for(let s=0;s<wo;s++){const o=(s+1)%wo,n=js[s],a=js[o],i=n+Math.PI/3,r=new z(Math.sin(n)*Ot,0,Math.cos(n)*Ot),p=new z(Math.sin(a)*Ot,0,Math.cos(a)*Ot),l=s===1?-.34:.34,d=new z(Math.sin(n+.65)*(Ot*1.12),l*.72,Math.cos(n+.65)*(Ot*1.12)),h=new z(Math.sin(i+.4)*(Ot*1.12),l*.72,Math.cos(i+.4)*(Ot*1.12)),c=new ls([r,d,h,p]),u=new $o(c,Ya,$a,qa,!1),m=u.toNonIndexed();u.dispose();const f=m.getAttribute("position").count,y=new Float32Array(f);y.fill(s),m.setAttribute("aArcId",new Qe(y,1)),e.push(m)}for(let s=0;s<wo;s++){const o=js[s],n=Math.sin(o),a=Math.cos(o),i=new z(n*Ot,0,a*Ot),r=new z(n*(Ot*.76),.14*(s-1),a*(Ot*.76)),p=new z(n*(fn*1.06),.05*(s-1),a*(fn*1.06)),l=new z(n*fn,0,a*fn),d=new ls([i,r,p,l]),h=new $o(d,Ya,$a,qa,!1),c=h.toNonIndexed();h.dispose();const u=c.getAttribute("position").count,m=new Float32Array(u);m.fill(3+s),c.setAttribute("aArcId",new Qe(m,1)),e.push(c)}const t=so(e,!1);for(const s of e)s.dispose();if(!t)throw new Error("OnlyChudsCoreAssembly: signal arcs mergeGeometries failed");return t}function R0(){const e=Zs.length*vn*2,t=new Float32Array(e*3),s=new Ar,o=new Es,n=new z,a=new z;let i=0;for(let p=0;p<Zs.length;p++){const l=Zs[p],[d,h,c]=zr[p];s.set(d,h,c,"YXZ"),o.setFromEuler(s);for(let u=0;u<vn;u++){const m=u/vn*Co,f=(u+1)/vn*Co;n.set(Math.cos(m)*l,0,Math.sin(m)*l).applyQuaternion(o),a.set(Math.cos(f)*l,0,Math.sin(f)*l).applyQuaternion(o),t[i++]=n.x,t[i++]=n.y,t[i++]=n.z,t[i++]=a.x,t[i++]=a.y,t[i++]=a.z}}const r=new ro;return r.setAttribute("position",new Qe(t,3)),r}function N0(e,t,s){e.customProgramCacheKey=()=>b0,e.onBeforeCompile=o=>{o.uniforms.uMorphAmount=t.uMorphAmount,o.uniforms.uMorphMode=t.uMorphMode,o.uniforms.uMorphCenter=t.uMorphCenter,o.uniforms.uMorphSpan=t.uMorphSpan,o.uniforms.uMorphNoiseScale=t.uMorphNoiseScale,o.uniforms.uMorphEdgeWidth=t.uMorphEdgeWidth,o.uniforms.uMorphEdgeColor=t.uMorphEdgeColor,o.uniforms.uMorphCoreColor=t.uMorphCoreColor,o.uniforms.uMorphPeelAmp=t.uMorphPeelAmp,o.uniforms.uMorphSwirlAmp=t.uMorphSwirlAmp,o.uniforms.uMorphPeelBand=t.uMorphPeelBand,o.uniforms.uMorphDirection=t.uMorphDirection,o.uniforms.uCrystalPulse=s;const n=`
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
`)},e.needsUpdate=!0}const Ka=1.64,k0=.46,B0=Co*.93;function _0(){const e=Xa.length,t=new Float32Array(e*6),s=new Float32Array(e*6),o=[];for(let a=0;a<e;a++){const i=a/(e-1),r=i*B0,p=Math.sin(r)*Ka,l=Math.cos(r)*Ka,d=.05+Xa[a]/999*k0;t.set([p,0,l,p,d,l],a*6),s.set([i,0,d,i,1,d],a*6),a>0&&o.push(a*2-2,a*2,a*2-1,a*2-1,a*2,a*2+1)}const n=new ro;return n.setAttribute("position",new Qe(t,3)),n.setAttribute("aBand",new Qe(s,3)),n.setIndex(o),n}function F0(e){const t=[],s=[],o=W=>(t.push(W),W),n=W=>(s.push(W),W),a=ht[3],i=ht[4],r=Do({mode:a.modeB,span:2.6,noiseScale:.95,edgeWidth:.04,edgeColor:"#9B87F5",coreColor:"#ECEAF4",peelAmp:.13,swirlAmp:.085,peelBand:.18,direction:-1}),p=Do({mode:a.modeB,span:2.6,noiseScale:.95,edgeWidth:.04,edgeColor:"#9B87F5",coreColor:"#ECEAF4",peelAmp:.06,swirlAmp:.04,peelBand:.14,direction:-1}),l={value:0},d=new Ne;d.name="OnlyChudsCoreAssembly",d.visible=!0;const h=new Ne;h.name="OnlyChudsPivot",d.add(h);const c=new Ne;c.name="OnlyChudsTriad",h.add(c);const u=new Ne;u.name="OnlyChudsEquatorialRing",u.rotation.set(ja,0,Qa),h.add(u);const m=o(new An(.7,0));m.computeVertexNormals();const f=n(new Io({color:3812218,emissive:new I("#5B43C4"),emissiveIntensity:.26,roughness:.09,metalness:.14,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:2,opacity:.78,transparent:!0,depthWrite:!1,side:bi}));N0(f,r,l);const y=new D(m,f);y.name="ConsensusCrystalOctahedron",y.renderOrder=2,y.userData.morphSampleWeight=1.6,h.add(y);const M=o(T0(.745)),b=n(Se(new ee({color:2104885,metalness:.92,roughness:.28,normalMap:e.brushedNormal,normalScale:new A(.18,.18),roughnessMap:e.brushedRoughness,envMapIntensity:1.75}),r)),g=new D(M,b);g.name="MachinedExoCage",g.userData.morphSampleWeight=2,h.add(g);const v=o(new Si(.24,0));v.computeVertexNormals();const w=n(Se(new ee({color:new I("#C4B5FD"),emissive:new I("#9B87F5"),emissiveIntensity:.85,metalness:.28,roughness:.16}),r)),S=new D(v,w);S.name="DecisionSeedCore",S.renderOrder=1,h.add(S);const T=o(P0()),P=n(Se(new ee({color:3881313,metalness:.9,roughness:.28,normalMap:e.brushedNormal,normalScale:new A(.16,.16),roughnessMap:e.brushedRoughness,envMapIntensity:1.75}),r)),x=new lt(T,P,wo);x.name="TriadPodCowlings",x.userData.morphSampleWeight=2.2,c.add(x);const E=o(x0()),B=n(Se(new ee({color:11841743,metalness:.94,roughness:.2,normalMap:e.brushedNormal,normalScale:new A(.12,.12),envMapIntensity:1.9}),r)),_=new lt(E,B,wo);_.name="TriadPodClasps",_.userData.morphSampleWeight=1.8,c.add(_);const R=o(A0()),V=n(Se(new ee({color:16777215,emissive:new I("#6E56CF"),emissiveIntensity:.85,metalness:.2,roughness:.15}),r)),O=new lt(R,V,wo);O.name="TriadPodOpticalCores";const te=o(E0()),X={uTime:{value:0},uPodRadius:{value:1.46},uRefRadius:{value:Ot},uNodeWeights:{value:new z(.45,.45,.45)},uConsensusLock:{value:0},uMorphAmount:r.uMorphAmount,uMorphMode:r.uMorphMode,uMorphCenter:r.uMorphCenter,uMorphSpan:r.uMorphSpan,uMorphNoiseScale:r.uMorphNoiseScale,uMorphEdgeColor:r.uMorphEdgeColor,uMorphCoreColor:r.uMorphCoreColor},de=n(new mt({uniforms:X,transparent:!0,depthWrite:!1,blending:Qt,vertexShader:`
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
`})),F=new D(te,de);F.name="ConsensusSignalArcs",F.renderOrder=3,F.userData.skipMorphSample=!0,F.userData.skipSurfaceSample=!0,c.add(F);const ye=o(C0()),oe=n(Se(new ee({color:1973556,metalness:.92,roughness:.28,normalMap:e.brushedNormal,normalScale:new A(.16,.16),roughnessMap:e.brushedRoughness,envMapIntensity:1.75}),r)),ie=new D(ye,oe);ie.name="SplitEquatorialRing",ie.userData.morphSampleWeight=1.8,u.add(ie);const Y=o(I0()),N=n(Se(new ee({color:16777215,metalness:.9,roughness:.24,emissive:new I("#6E56CF"),emissiveIntensity:.32}),p)),Q=new lt(Y,N,Hn);Q.name="EquatorialVernierTicks",u.add(Q);const K=o(new An(.055,0));K.scale(.65,1.85,.65),K.rotateX(Math.PI*.5),K.computeVertexNormals();const U=n(Se(new Io({color:16777215,metalness:.86,roughness:.18,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.9,emissive:new I("#6E56CF"),emissiveIntensity:.24}),r)),L=new lt(K,U,Xn);L.name="AgentMicroSatellites",h.add(L);const me=o(R0()),se=n(new Pr({color:new I("#6E56CF"),opacity:.16,transparent:!0,depthWrite:!1})),pe=new xr(me,se);pe.name="KeplerianOrbitHairlines",pe.userData.skipMorphSample=!0,pe.userData.skipSurfaceSample=!0,h.add(pe);const Z={uReveal:{value:0},uOpacity:{value:0}},$=new D(o(_0()),n(new mt({name:"OnlyChudsPriceBand",uniforms:Z,vertexShader:`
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
        `,transparent:!0,depthWrite:!1,side:rs})));$.name="AluminiumPriceBand",$.userData.skipMorphSample=!0,$.userData.skipSurfaceSample=!0,$.renderOrder=6,u.add($),c.add(O);const ne=new Fo,J=new z,Ee=new z,we=new Es,Ce=new z(1,1,1),Ke=new I,nt=new Ar,Me=new Fo,ae=new z,xe=new z(0,1,0),_e=zr.map(([W,ve,be])=>(nt.set(W,ve,be,"YXZ"),new Es().setFromEuler(nt))),$e=new I("#3B3166"),fe=new I("#9B87F5"),Ie=new I("#C4B5FD"),Ze=new I("#ECEAF4"),We=new I("#4B4670"),at=new I("#8A79D6"),re=new I("#C4B5FD"),gt=new I("#342F5C"),ue=new I("#9B87F5"),Ue=new I("#ECEAF4"),H=new Float32Array([.35,.35,.35]),Ae=new Float32Array([.35,.35,.35]);let Je=-1;for(let W=0;W<wo;W++){const ve=js[W];J.set(Math.sin(ve)*Ot,0,Math.cos(ve)*Ot),Ee.set(0,0,0),Me.lookAt(J,Ee,xe),we.setFromRotationMatrix(Me),Ce.set(1,1,1),ne.compose(J,we,Ce),x.setMatrixAt(W,ne),_.setMatrixAt(W,ne),O.setMatrixAt(W,ne),Ke.copy(fe),O.setColorAt(W,Ke)}x.instanceMatrix.needsUpdate=!0,_.instanceMatrix.needsUpdate=!0,O.instanceMatrix.needsUpdate=!0,O.instanceColor&&(O.instanceColor.needsUpdate=!0);for(let W=0;W<Hn;W++){const ve=W/Hn*Co,be=W===0||W===12||W===24,Fe=W%3===0,le=be?1.805:1.828;J.set(Math.sin(ve)*le,0,Math.cos(ve)*le),Ee.set(0,0,0),Me.lookAt(J,Ee,xe),we.setFromRotationMatrix(Me);const tt=be?1.48:Fe?1.15:.78,ut=be?1.32:Fe?1:.82;Ce.set(ut,be?1.25:.92,tt),ne.compose(J,we,Ce),Q.setMatrixAt(W,ne),Q.setColorAt(W,be?re:Fe?at:We)}Q.instanceMatrix.needsUpdate=!0,Q.instanceColor&&(Q.instanceColor.needsUpdate=!0);for(let W=0;W<Xn;W++){const ve=Math.floor(W/ms),be=W%ms,Fe=Zs[ve],le=be/ms*Co,tt=_e[ve];J.set(Math.cos(le)*Fe,0,Math.sin(le)*Fe).applyQuaternion(tt);const ut=Za[ve]>=0?1:-1;ae.set(-Math.sin(le)*ut,0,Math.cos(le)*ut).applyQuaternion(tt).normalize(),Ee.copy(J).add(ae),Me.lookAt(Ee,J,xe),we.setFromRotationMatrix(Me);const st=be%3===0?1.16:.88;Ce.set(st,st,st),ne.compose(J,we,Ce),L.setMatrixAt(W,ne);const Nt=be===0?Ue:be%2===0?ue:gt;L.setColorAt(W,Nt)}L.instanceMatrix.needsUpdate=!0,L.instanceColor&&(L.instanceColor.needsUpdate=!0),d.scale.setScalar(.88),d.position.set(1.03,.2,0);function je(W,ve,be,Fe,le,tt){r.uMorphAmount.value=W,r.uMorphMode.value=ve,r.uMorphDirection.value=be,r.uMorphCenter.value.set(Fe,le,tt),p.uMorphAmount.value=W,p.uMorphMode.value=ve,p.uMorphDirection.value=be,p.uMorphCenter.value.set(Fe,le,tt)}function Ve(W){Je=W>=0&&W<wo?W:-1}function xt(W,ve,be,Fe){const le=Te(W),tt=le>=.59&&le<=.79;if(d.visible=tt,!tt)return;if(Fe)d.scale.setScalar(.56),d.position.set(0,.62,0);else{const ge=Te((1.6-window.innerWidth/window.innerHeight)/.27);d.scale.setScalar(.88-.06*ge),d.position.set(1.03+.42*ge,.16,0)}let ut=0,st=a.modeB,Nt=-1;if(le<=a.pEnd){const ge=Te((le-a.pStart)/Math.max(a.pEnd-a.pStart,1e-6));ut=1-io(ge).assembleB,st=a.modeB,Nt=-1}else if(le>=i.pStart){const ge=Te((le-i.pStart)/Math.max(i.pEnd-i.pStart,1e-6));ut=io(ge).dissolveA,st=i.modeA,Nt=1}je(ut,st,Nt,d.position.x,d.position.y,d.position.z);const Le=ps(le),Pe=be.active?be.smoothX:0,Ge=be.active?be.smoothY:0;h.rotation.y=Pe*.24*Le,h.rotation.x=.14-Ge*.16*Le;const Lt=Dt(a.pStart,a.pEnd,le),pt=Dt(.648,.718,le),At=Dt(i.pStart,i.pEnd,le);let rt=2.18+(1.46-2.18)*Lt;rt+=(1.12-1.46)*pt,rt+=(1.72-1.12)*At;const Mt=ke(.706,.728,le)*(1-ke(.742,.77,le));if(Je>=0)for(let ge=0;ge<wo;ge++)Ae[ge]=ge===Je?1:.14;else{const ge=ke(.636,.648,le)*(1-ke(.664,.674,le)),wt=ke(.662,.672,le)*(1-ke(.688,.698,le)),k=ke(.686,.696,le)*(1-ke(.712,.722,le)),ce=ke(.706,.726,le);Ae[0]=Math.max(.24,Math.max(ge,ce)),Ae[1]=Math.max(.24,Math.max(wt,ce)),Ae[2]=Math.max(.24,Math.max(k,ce))}for(let ge=0;ge<wo;ge++)H[ge]+=(Ae[ge]-H[ge])*.14;const Vt=Je>=0?.25:0;l.value=Te(Mt+Vt),y.rotation.y=ve*.22+le*2.1,y.rotation.z=Math.sin(ve*.45)*.06,g.rotation.y=y.rotation.y,g.rotation.z=y.rotation.z,S.rotation.y=-ve*.72-le*3.8,S.rotation.x=ve*.48;const eo=1+Mt*.14+Math.sin(ve*2.8)*.03;S.scale.setScalar(eo),w.emissiveIntensity=.85+Mt*.6+Math.sin(ve*3.2)*.04;const yt=(1-Lt)*-1.45,Bt=At*.85;c.rotation.y=w0+yt+(le-.65)*2.4+Bt+ve*.12,c.rotation.x=Math.sin(ve*.38)*.05;for(let ge=0;ge<wo;ge++){const wt=js[ge],k=Math.sin(ve*1.15+ge*(Co/3))*.055*(1-Mt*.45);J.set(Math.sin(wt)*rt,k,Math.cos(wt)*rt),Ee.set(0,k*.25,0),Me.lookAt(J,Ee,xe),we.setFromRotationMatrix(Me);const ce=H[ge],Be=.96+ce*.06;if(Ce.set(Be,Be,Be),ne.compose(J,we,Ce),x.setMatrixAt(ge,ne),_.setMatrixAt(ge,ne),O.setMatrixAt(ge,ne),ce>.65){const Oe=(ce-.65)/.35;Ke.copy(Ie).lerp(Ze,Oe*.55)}else Ke.copy($e).lerp(fe,Te(ce/.65));O.setColorAt(ge,Ke)}x.instanceMatrix.needsUpdate=!0,_.instanceMatrix.needsUpdate=!0,O.instanceMatrix.needsUpdate=!0,O.instanceColor&&(O.instanceColor.needsUpdate=!0),V.emissiveIntensity=.85+Mt*.32+Vt*.45,X.uTime.value=ve,X.uPodRadius.value=rt,X.uNodeWeights.value.set(H[0],H[1],H[2]),X.uConsensusLock.value=Mt,u.rotation.x=ja+Math.sin(ve*.31)*.03,u.rotation.z=Qa+Math.cos(ve*.27)*.02,u.rotation.y=-ve*.16-le*1.4;for(let ge=0;ge<Xn;ge++){const wt=Math.floor(ge/ms),k=ge%ms,ce=Zs[wt],Be=Za[wt],Oe=Be>=0?1:-1,he=k/ms*Co+ve*Be+le*(2.6*Oe),He=_e[wt];J.set(Math.cos(he)*ce,0,Math.sin(he)*ce).applyQuaternion(He),ae.set(-Math.sin(he)*Oe,0,Math.cos(he)*Oe).applyQuaternion(He).normalize(),Ee.copy(J).add(ae),Me.lookAt(Ee,J,xe),we.setFromRotationMatrix(Me);const dt=(k%3===0?1.16:.88)*(1+Mt*.1);Ce.set(dt,dt,dt),ne.compose(J,we,Ce),L.setMatrixAt(ge,ne)}L.instanceMatrix.needsUpdate=!0,Z.uReveal.value=.02+.98*ke(.64,.7,le),Z.uOpacity.value=1-ke(0,.6,ut),$.visible=Z.uOpacity.value>.002,se.opacity=.16*(1-ke(0,.85,ut))}function De(){for(const W of t)W.dispose();for(const W of s)W.dispose()}return{group:d,setHoveredNode:Ve,update:xt,dispose:De}}const ts=ht[2],fs=ht[3],Gs=.478,Ja=.52,er=.512,D0=.598,L0=.465,G0=.655,Is=64,tr=16,or=8,Or=96,Xs=32,sr=new I(2630466),z0=new I(10192885),O0=new I(14538494),vs=new I;function it(e,t,s){return e+(t-e)*s}function qt(e,t=.36){const s=new Pt,o=e*(1-t),n=e;return s.moveTo(-o,-n),s.lineTo(o,-n),s.lineTo(n,-o),s.lineTo(n,o),s.lineTo(o,n),s.lineTo(-o,n),s.lineTo(-n,o),s.lineTo(-n,-o),s.closePath(),s}function Mo(e,t,s,o,n){const a=new en,i=Math.min(n,s*.45,o*.45);return a.moveTo(e-s+i,t-o),a.lineTo(e+s-i,t-o),a.lineTo(e+s,t-o+i),a.lineTo(e+s,t+o-i),a.lineTo(e+s-i,t+o),a.lineTo(e-s+i,t+o),a.lineTo(e-s,t+o-i),a.lineTo(e-s,t-o+i),a.closePath(),a}function Ns(e,t){return Yo(e,t,1.26,.34)?.302:Yo(e,t,2.26,.38)?.21:.095}function Yo(e,t,s,o=.36){const n=Math.abs(e),a=Math.abs(t);if(n>s||a>s)return!1;const i=s*(2-o);return n+a<=i}function W0(){const e=new Pt;e.moveTo(-.028,.03),e.lineTo(.002,.03),e.lineTo(.016,.018),e.lineTo(.03,.002),e.lineTo(.088,0),e.lineTo(.09,.012),e.lineTo(.042,.013),e.lineTo(.026,.03),e.lineTo(.01,.044),e.lineTo(-.028,.044),e.closePath();const t=new Ye(e,{depth:.022,bevelEnabled:!0,bevelThickness:.002,bevelSize:.002,bevelSegments:1,curveSegments:1});return t.translate(0,0,-.011),t}function U0(){const e=[],s=[{axisX:1,axisZ:0,normalX:0,normalZ:1,dist:2.34,rotY:-Math.PI*.5},{axisX:1,axisZ:0,normalX:0,normalZ:-1,dist:2.34,rotY:Math.PI*.5},{axisX:0,axisZ:1,normalX:1,normalZ:0,dist:2.34,rotY:0},{axisX:0,axisZ:1,normalX:-1,normalZ:0,dist:2.34,rotY:Math.PI}];for(let n=0;n<s.length;n++){const a=s[n];for(let i=0;i<12;i++){const p=(i/11*2-1)*.48;e.push({x:a.normalX*a.dist+a.axisX*p,y:.095,z:a.normalZ*a.dist+a.axisZ*p,rotationY:a.rotY,scale:1,phase:(n*12+i)/48})}}const o=[{axisX:1,axisZ:0,normalX:0,normalZ:1,dist:1.24,rotY:-Math.PI*.5},{axisX:1,axisZ:0,normalX:0,normalZ:-1,dist:1.24,rotY:Math.PI*.5},{axisX:0,axisZ:1,normalX:1,normalZ:0,dist:1.24,rotY:0},{axisX:0,axisZ:1,normalX:-1,normalZ:0,dist:1.24,rotY:Math.PI}];for(let n=0;n<o.length;n++){const a=o[n];for(let i=0;i<12;i++){const p=(i/11*2-1)*.68;e.push({x:a.normalX*a.dist+a.axisX*p,y:.21,z:a.normalZ*a.dist+a.axisZ*p,rotationY:a.rotY,scale:.78,phase:(n*12+i)/48})}}return e.slice(0,Or)}function V0(e,t){const s=[],o=[0,Math.PI*.25,Math.PI*.5,Math.PI*.75,Math.PI,Math.PI*1.25,Math.PI*1.5,Math.PI*1.75];for(let l=0;l<o.length;l++){const d=o[l],h=[1.38,1.85,2.38,2.82];for(let c=0;c<h.length;c++){const u=h[c],m=((l*7+c*13)%5-2)*.04;s.push({x:Math.cos(d+m)*u,z:Math.sin(d+m)*u})}}const n=[[1,1],[-1,1],[-1,-1],[1,-1]];for(const[l,d]of n)s.push({x:l*1.48,z:d*1.12}),s.push({x:l*1.12,z:d*1.48}),s.push({x:l*1.92,z:d*1.62}),s.push({x:l*1.62,z:d*1.92}),s.push({x:l*2.25,z:d*.68}),s.push({x:l*.68,z:d*2.25});function a(l,d,h,c,u){const m={cx:l,cz:d,half:h,depth:c,points:u,children:null},f=Math.hypot(l,d);if(c<t&&(u.length>1||c<2&&f<2.6)&&Yo(l,d,e*1.08,.34)){const M=h*.5,b=[[-M,-M],[M,-M],[-M,M],[M,M]];m.children=b.map(([g,v])=>{const w=l+g,S=d+v,T=u.filter(P=>P.x>=w-M&&P.x<w+M&&P.z>=S-M&&P.z<S+M);return a(w,S,M,c+1,T)})}return m}const i=a(0,0,e,0,s),r=[];function p(l){if(!l.children){r.push(l);return}for(const d of l.children)p(d)}return p(i),{root:i,leaves:r}}function H0(e){const t=[];function s(a,i,r,p){if(!Yo(a,i,3.05,.36)||!Yo(r,p,3.05,.36))return;const l=(a+r)*.5,d=(i+p)*.5;if(Math.abs(l)<.88&&Math.abs(d)<.88)return;const h=Ns(a,i)+.016,c=Ns(r,p)+.016;t.push(a,h,i,r,c,p)}function o(a){if(a.children){const i=a.half;s(a.cx-i,a.cz,a.cx+i,a.cz),s(a.cx,a.cz-i,a.cx,a.cz+i);for(const r of a.children)o(r)}else if(Yo(a.cx,a.cz,2.95,.36)){const i=a.half;s(a.cx-i,a.cz-i,a.cx+i,a.cz-i),s(a.cx+i,a.cz-i,a.cx+i,a.cz+i)}}o(e);const n=new ro;return n.setAttribute("position",new is(t,3)),n}function X0(e){const t=[],s=new Set,o=(n,a,i)=>{if(Math.abs(n)<1.08&&Math.abs(a)<1.08||!Yo(n,a,2.86,.36))return;const r=`${Math.round(n*10)}_${Math.round(a*10)}`;if(s.has(r))return;s.add(r);const l=Math.hypot(n,a)<2.05&&i>.5,h=(Math.atan2(a,n)+Math.PI)/(Math.PI*2),c=Math.round(h*8)*(Math.PI*.25);t.push({x:n,z:a,baseY:Ns(n,a)-.001,scale:l?1.08:.94,rotationY:c,phase:h,isComputePillar:l})};for(const n of e)n.points.length>0&&o(n.cx,n.cz,1);for(const n of e)o(n.cx,n.cz,.6);for(let n=0;n<3&&t.length<Is;n++){const a=1.45+n*.58,i=24;for(let r=0;r<i&&t.length<Is;r++){const p=r/i*Math.PI*2+n*.13;o(Math.cos(p)*a,Math.sin(p)*a,n===0?.8:.4)}}return t.sort((n,a)=>{const i=Math.hypot(n.x,n.z),r=Math.hypot(a.x,a.z);return Math.abs(i-r)>.02?i-r:Math.atan2(n.z,n.x)-Math.atan2(a.z,a.x)}),t.slice(0,Is)}function Y0(e){const t=[],s=new Set,o=(n,a,i)=>{if(Math.abs(n)<1.18&&Math.abs(a)<1.18||!Yo(n,a,2.88,.36)||Math.abs(Math.abs(n)-1.22)<.28&&Math.abs(Math.abs(a)-1.22)<.28)return;const r=`${Math.round(n*6)}_${Math.round(a*6)}`;if(s.has(r))return;s.add(r);const p=Math.hypot(n,a),l=Math.atan2(a,n)+Math.PI;t.push({x:n,y:Ns(n,a)+.001,z:a,scale:i,phase:l/(Math.PI*2),radialNorm:Te((p-1.25)/1.7)})};for(const n of e){if(t.length>=Xs)break;const a=n.cx+n.half*.52,i=n.cz-n.half*.52;o(a,i,n.depth>=3?.92:1.08)}for(let n=0;n<2&&t.length<Xs;n++){const a=n===0?1.72:2.52,i=16;for(let r=0;r<i&&t.length<Xs;r++){const p=r/i*Math.PI*2+n*.2+Math.PI/16;o(Math.cos(p)*a,Math.sin(p)*a,n===0?1:.88)}}return t.sort((n,a)=>n.phase-a.phase),t.slice(0,Xs)}function q0(){const e=[],s=[-.26,-.1,.1,.26],o=[0,Math.PI*.5,Math.PI,Math.PI*1.5];for(let n=0;n<4;n++){const a=o[n],i=Math.cos(a),r=Math.sin(a),p=(l,d,h)=>{const c=Math.hypot(l,h);let u=l,m=h;if(c>2.72){const f=2.72/c;u*=f,m*=f}return new z(u*i-m*r,d,u*r+m*i)};for(let l=0;l<s.length;l++){const d=s[l],h=d>=0?1:-1,c=Math.abs(d)>.18,u=c?.88:.62,m=c?2.42:2.44,f=[p(d*.85,.315,.72),p(d*.92,.315,1.06),p(d+h*.12,.232,1.32),p(d+h*u*.58,.222,1.62),p(d+h*u*(c?1:.92),.222,1.96),p(d+h*u*1.04,.12,2.24),p(d+h*u*1.08,.112,m)];e.push(new ls(f,!1,"centripetal",.2))}}return e}function $0(){const e=[],t=[[1,1],[-1,1],[-1,-1],[1,-1]],s=[-.075,.075];for(const[o,n]of t){const a=Math.SQRT1_2,i=-n*a,r=o*a;for(const p of s){const l=i*p,d=r*p,h=[new z(o*.93+l,.34,n*.93+d),new z(o*1.06+l,.405,n*1.06+d),new z(o*1.22+l,.44,n*1.22+d),new z(o*1.38+l,.405,n*1.38+d),new z(o*1.54+l,.34,n*1.54+d)];e.push(new ls(h,!1,"centripetal",.35))}}return e}const Z0=`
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
`;function Q0(e){const t=new Ne;t.name="SiliconCircuitAssembly",t.visible=!0;const s=[],o=[],n=k=>(s.push(k),k),a=k=>(o.push(k),k),i=new Ne,r=new Ne,p=new Ne,l=new Ne,d=new Ne;d.userData.skipMorphSample=!0,d.userData.skipSurfaceSample=!0;const h=new Ne;t.add(i,r,p,l,d,h);const c=Do({mode:ts.modeB,span:2.6,noiseScale:.95,edgeWidth:.04,direction:-1}),u=qt(3.15,.36);u.holes.push(Mo(0,2.48,.62,.16,.06),Mo(0,-2.48,.62,.16,.06),Mo(2.48,0,.16,.62,.06),Mo(-2.48,0,.16,.62,.06));const m=n(new Ye(u,{depth:.12,bevelEnabled:!0,bevelThickness:.035,bevelSize:.035,bevelSegments:2,curveSegments:1}));m.rotateX(-Math.PI/2);const f=a(new ee({color:1381670,metalness:.88,roughness:.38,bumpMap:e.circuitBump,bumpScale:.012,emissive:new I(1315112),emissiveIntensity:.25})),y=new D(m,f);y.position.y=-.06,i.add(y);const M=qt(3.26,.36),b=n(new Ye(M,{depth:.06,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:2}));b.rotateX(-Math.PI/2);const g=a(new ee({color:460557,metalness:.9,roughness:.36,normalMap:e.brushedNormal,normalScale:new A(.35,.35)})),v=new D(b,g);v.position.y=-.16,i.add(v);const w=qt(2.24,.38);w.holes.push(Mo(1.22,1.22,.22,.22,.06),Mo(-1.22,1.22,.22,.22,.06),Mo(-1.22,-1.22,.22,.22,.06),Mo(1.22,-1.22,.22,.22,.06));const S=n(new Ye(w,{depth:.09,bevelEnabled:!0,bevelThickness:.025,bevelSize:.025,bevelSegments:2}));S.rotateX(-Math.PI/2);const T=new D(S,f);T.position.y=.095,r.add(T);const P=qt(2.18,.38);P.holes.push(qt(2.11,.38));const x=n(new Ye(P,{depth:.02,bevelEnabled:!1}));x.rotateX(-Math.PI/2);const E=a(new ee({color:7231183,metalness:.72,roughness:.42,emissive:new I(7231183),emissiveIntensity:.38,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),B=new D(x,E);B.position.y=.205,r.add(B);const _=qt(1.24,.34),R=n(new Ye(_,{depth:.11,bevelEnabled:!0,bevelThickness:.022,bevelSize:.022,bevelSegments:2}));R.rotateX(-Math.PI/2);const V=a(new ee({color:1118758,metalness:.88,roughness:.42,normalMap:e.brushedNormal,normalScale:new A(.22,.22),bumpMap:e.circuitBump,bumpScale:.01,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})),O=new D(R,V);O.position.y=.17,O.userData.morphSampleWeight=1.8,p.add(O);const te=new Pt(Mo(0,0,.27,.27,.06).getPoints()),X=n(new Ye(te,{depth:.085,bevelEnabled:!0,bevelThickness:.014,bevelSize:.014,bevelSegments:2}));X.rotateX(-Math.PI/2);const de=new Pt(Mo(0,0,.235,.235,.05).getPoints());de.holes.push(Mo(0,0,.175,.175,.036));const F=n(new Ye(de,{depth:.012,bevelEnabled:!0,bevelThickness:.005,bevelSize:.005,bevelSegments:1}));F.rotateX(-Math.PI/2);const ye=a(new ee({color:1907764,metalness:.78,roughness:.22,envMapIntensity:1.65,bumpMap:e.circuitBump,bumpScale:.014,emissive:new I(5390504),emissiveIntensity:.22})),oe=a(new ee({color:10920642,metalness:.92,roughness:.22,normalMap:e.brushedNormal,normalScale:new A(.3,.3),emissive:new I(7231183),emissiveIntensity:.18})),ie=[[-.36,-.36],[.36,-.36],[-.36,.36],[.36,.36]];for(const[k,ce]of ie){const Be=new D(X,ye);Be.position.set(k,.295,ce),Be.userData.morphSampleWeight=1.8;const Oe=new D(F,oe);Oe.position.set(k,.396,ce),Oe.userData.morphSampleWeight=1.8,p.add(Be,Oe)}const Y=qt(.24,.35),N=n(new Ye(Y,{depth:.1,bevelEnabled:!0,bevelThickness:.014,bevelSize:.014,bevelSegments:2}));N.rotateX(-Math.PI/2);const Q=qt(.205,.35);Q.holes.push(qt(.135,.35));const K=n(new Ye(Q,{depth:.012,bevelEnabled:!0,bevelThickness:.005,bevelSize:.005,bevelSegments:1}));K.rotateX(-Math.PI/2);const U=a(new ee({color:2368066,metalness:.82,roughness:.24,bumpMap:e.circuitBump,bumpScale:.016,emissive:new I(8219360),emissiveIntensity:.34})),L=new D(N,U);L.position.y=.295,L.userData.morphSampleWeight=1.8;const me=new D(K,oe);me.position.y=.411,me.userData.morphSampleWeight=1.8,p.add(L,me);const se=qt(.935,.35),pe=n(new Ye(se,{depth:.056,bevelEnabled:!0,bevelThickness:.024,bevelSize:.024,bevelSegments:3}));pe.rotateX(-Math.PI/2);const Z=a(new Io({color:1446699,metalness:.08,roughness:.07,reflectivity:.94,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.65,transparent:!0,opacity:1,depthWrite:!1})),$=new D(pe,Z);$.position.y=.455,$.renderOrder=2,l.add($);const ne=qt(1.03,.35);ne.holes.push(qt(.965,.35));const J=n(new Ye(ne,{depth:.055,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:1}));J.rotateX(-Math.PI/2);const Ee=a(new ee({color:3880284,metalness:.86,roughness:.42,emissive:new I(7231183),emissiveIntensity:.16,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),we=new D(J,Ee);we.position.y=.45,l.add(we);const Ce=U0(),Ke=n(W0()),nt=a(new ee({color:11710155,metalness:.94,roughness:.22,envMapIntensity:1.55,normalMap:e.brushedNormal,normalScale:new A(.24,.24),emissive:new I(4931450),emissiveIntensity:.08})),Me=new lt(Ke,nt,Or);Me.instanceMatrix.setUsage(Kt),Me.userData.morphSampleWeight=1.8,p.add(Me);const{root:ae,leaves:xe}=V0(3.05,4),_e=n(H0(ae)),$e=a(new Pr({color:7231183,transparent:!0,opacity:.25,depthWrite:!1})),fe=new xr(_e,$e);fe.userData.skipMorphSample=!0,fe.userData.skipSurfaceSample=!0,d.add(fe);const Ie=X0(xe),Ze=n(new Tt(.072,.026,.044));Ze.translate(0,.013,0);const We=n(new Tt(.082,.022,.036));We.translate(0,.011,0);const at=a(new ee({color:16777215,metalness:.26,roughness:.42,emissive:new I(2629962),emissiveIntensity:.16})),re=a(new ee({color:11841737,metalness:.92,roughness:.24,normalMap:e.brushedNormal,roughnessMap:e.brushedRoughness,emissive:new I(7231183),emissiveIntensity:.1})),gt=new lt(Ze,at,Is);gt.instanceMatrix.setUsage(Kt);const ue=new lt(We,re,Is);ue.instanceMatrix.setUsage(Kt);const Ue=new I(1776170),H=new I(2630973),Ae=new I(3551064);for(let k=0;k<Ie.length;k++)Ie[k].isComputePillar?vs.copy(H).lerp(Ae,k%5*.2):vs.copy(Ue).lerp(H,k%4*.22),gt.setColorAt(k,vs);gt.instanceColor&&(gt.instanceColor.needsUpdate=!0),r.add(gt,ue);const Je=Y0(xe),je=qt(.032,.36),Ve=n(new Ye(je,{depth:.011,bevelEnabled:!0,bevelThickness:.002,bevelSize:.002,bevelSegments:1}));Ve.rotateX(-Math.PI/2);const xt=a(new ee({color:16777215,metalness:.62,roughness:.28,emissive:new I(7231183),emissiveIntensity:.55})),De=new lt(Ve,xt,Xs);De.instanceMatrix.setUsage(Kt);const W=new Vo;for(let k=0;k<Je.length;k++){const ce=Je[k];W.position.set(ce.x,ce.y,ce.z),W.rotation.set(0,Math.PI*.25,0),W.scale.setScalar(ce.scale),W.updateMatrix(),De.setMatrixAt(k,W.matrix),De.setColorAt(k,sr)}De.instanceMatrix.needsUpdate=!0,De.instanceColor&&(De.instanceColor.needsUpdate=!0),r.add(De);const ve=q0(),be=$0(),Fe=a(new mt({vertexShader:Z0,fragmentShader:j0,uniforms:{uProgress:{value:Gs},uTime:{value:0},uOpacity:{value:0},uPulseBoost:{value:1},uMorphAmount:c.uMorphAmount,uMorphMode:c.uMorphMode,uMorphCenter:c.uMorphCenter,uMorphSpan:c.uMorphSpan,uMorphNoiseScale:c.uMorphNoiseScale,uMorphEdgeWidth:c.uMorphEdgeWidth,uMorphEdgeColor:c.uMorphEdgeColor,uMorphCoreColor:c.uMorphCoreColor},transparent:!0,depthWrite:!1})),le=Math.min(tr,ve.length),tt=Math.min(or,be.length),ut=le+tt*2,st=n(new Ut(.036,.036,.014,12));st.translate(0,.007,0);const Nt=a(new ee({color:12104910,metalness:.92,roughness:.22,envMapIntensity:1.45,normalMap:e.brushedNormal,normalScale:new A(.25,.25),emissive:new I(7231183),emissiveIntensity:.14})),Le=new lt(st,Nt,ut),Pe=new Vo,Ge=[];let Lt=0;for(let k=0;k<le;k++){const Be=k%4===1||k%4===2?.022:.015,Oe=ve[k],he=new $o(Oe,28,Be,6,!1),He=he.getAttribute("position").count,dt=k/tr*1.7+k%2*.35,Ht=k%2===0?1:-1;he.setAttribute("aPhase",new Qe(new Float32Array(He).fill(dt),1)),he.setAttribute("aDirection",new Qe(new Float32Array(He).fill(Ht),1)),he.setAttribute("aLayer",new Qe(new Float32Array(He).fill(0),1)),Ge.push(he);const ct=Oe.getPoint(1);Pe.position.set(ct.x,Ns(ct.x,ct.z)-.001,ct.z),Pe.rotation.set(0,0,0),Pe.scale.set(1,1,1),Pe.updateMatrix(),Le.setMatrixAt(Lt++,Pe.matrix)}for(let k=0;k<tt;k++){const ce=be[k],Be=new $o(ce,22,.016,6,!1),Oe=Be.getAttribute("position").count,he=k/or*2.1+.18,He=k%2===0?1:-1;Be.setAttribute("aPhase",new Qe(new Float32Array(Oe).fill(he),1)),Be.setAttribute("aDirection",new Qe(new Float32Array(Oe).fill(He),1)),Be.setAttribute("aLayer",new Qe(new Float32Array(Oe).fill(1),1)),Ge.push(Be);const dt=ce.getPoint(0),Ht=ce.getPoint(1);for(const ct of[dt,Ht]){const Ct=Ns(ct.x,ct.z)-.002,et=Math.max(.02,ct.y-Ct);Pe.position.set(ct.x,Ct,ct.z),Pe.rotation.set(0,0,0),Pe.scale.set(.68,et/.014,.68),Pe.updateMatrix(),Le.setMatrixAt(Lt++,Pe.matrix)}}if(Ge.length>0){const k=n(so(Ge,!1));for(const Be of Ge)Be.dispose();const ce=new D(k,Fe);h.add(ce)}Le.instanceMatrix.needsUpdate=!0,i.add(Le);const pt=[{mat:f,baseEmissive:.25},{mat:g,baseEmissive:0},{mat:E,baseEmissive:.38},{mat:V,baseEmissive:0},{mat:ye,baseEmissive:.22},{mat:oe,baseEmissive:.18},{mat:U,baseEmissive:.34},{mat:Ee,baseEmissive:.16},{mat:nt,baseEmissive:.08},{mat:at,baseEmissive:.16},{mat:re,baseEmissive:.1},{mat:xt,baseEmissive:.55},{mat:Nt,baseEmissive:.14}];for(const k of pt)k.mat.transparent=!1,k.mat.depthWrite=!0;const At=pt.map(k=>k.mat).filter(k=>k!==f);ji(At,c,"silicon-v2");const rt={uClockTime:{value:0},uClockBoost:{value:.85}};Se(f,c,"silicon-wafer");const Mt=f.onBeforeCompile;f.customProgramCacheKey=()=>"silicon-wafer-morph-v2",f.onBeforeCompile=(k,ce)=>{Mt.call(f,k,ce),k.uniforms.uClockTime=rt.uClockTime,k.uniforms.uClockBoost=rt.uClockBoost,k.fragmentShader=k.fragmentShader.replace("#include <common>",`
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
        `)},f.needsUpdate=!0;const Vt={uCapReveal:{value:1}};Se(Z,c,"silicon-glass");const eo=Z.onBeforeCompile;Z.customProgramCacheKey=()=>"silicon-glass-morph-v2",Z.onBeforeCompile=(k,ce)=>{eo.call(Z,k,ce),k.uniforms.uCapReveal=Vt.uCapReveal,k.vertexShader=k.vertexShader.replace("#include <common>",`
        #include <common>
        varying vec3 vCapLocalPos;
        `).replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vCapLocalPos = position;
        `),k.fragmentShader=k.fragmentShader.replace("#include <common>",`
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
        `)},Z.needsUpdate=!0;const yt=new Vo;let Bt=-1;function ge(k,ce,Be,Oe){const he=k>=L0&&k<=G0;if(t.visible=he,!he)return;const He=Te((k-ts.pStart)/(ts.pEnd-ts.pStart)),dt=io(He).assembleB,Ht=Te((k-fs.pStart)/(fs.pEnd-fs.pStart)),ct=io(Ht).dissolveA,Ct=Dt(ts.pStart,ts.pEnd,k),et=ke(Gs,Ja,k),lo=Dt(Gs,Ja,k),co=Te((k-er)/(D0-er)),ho=Dt(fs.pStart,fs.pEnd,k),uo=Te((1.6-window.innerWidth/window.innerHeight)/.27),Wt=Oe?.52:.73-.12*uo,sn=it(.92,1,Ct),bo=it(1,.96,ho),Eo=Wt*sn*bo;t.scale.setScalar(Eo);const Bn=Oe?0:it(.56,.78,lo),_n=Oe?it(.62,.56,lo):it(.28,.42,lo),Fn=it(-.14,0,Ct),Dn=Math.sin(ce*.55)*.032*lo*(1-ho);t.position.set(it(Bn,0,ho*.35),it(_n,Oe?.42:.24,ho*.55)+Dn,Fn);const q=ps(k),Re=(Be.active?1:.45)*q,ot=Be.smoothX*Re,Xt=Be.smoothY*Re,It=it(.22,.4,lo);t.rotation.x=it(It,.3,ho)+Xt*.09;const So=it(-.34,.44,co)+Math.sin(ce*.22)*.04;t.rotation.y=So+ot*.14,t.rotation.z=it(.03,0,lo)-ot*.03;const Ro=ke(Gs,.506,k),bt=ke(Gs,.514,k);if(i.scale.y=it(.55,1,Ro),r.scale.y=it(.42,1,bt),r.position.y=it(-.04,0,bt),p.scale.y=it(.46,1,et),p.position.y=it(-.08,0,et),l.position.y=it(.18,0,et)+Math.sin(ce*.9)*.008*et,l.scale.setScalar(it(.92,1,et)),d.scale.setScalar(it(.9,1,bt)),h.scale.y=it(.45,1,et),Math.abs(et-Bt)>1e-4){Bt=et;for(let ze=0;ze<Ie.length;ze++){const Et=Ie[ze],No=ze/Is*.35,Po=ke(No,1,et),fo=Et.scale,Qo=fo*Math.max(.08,Po);yt.position.set(Et.x,Et.baseY,Et.z),yt.rotation.set(0,Et.rotationY,0),yt.scale.set(fo,Qo,fo),yt.updateMatrix(),gt.setMatrixAt(ze,yt.matrix),ue.setMatrixAt(ze,yt.matrix)}gt.instanceMatrix.needsUpdate=!0,ue.instanceMatrix.needsUpdate=!0;for(let ze=0;ze<Ce.length;ze++){const Et=Ce[ze],No=Et.phase*.32,Po=ke(No,1,et),fo=Et.scale,Qo=fo*Math.max(.06,Po);yt.position.set(Et.x,Et.y,Et.z),yt.rotation.set(0,Et.rotationY,0),yt.scale.set(fo,Qo,fo),yt.updateMatrix(),Me.setMatrixAt(ze,yt.matrix)}Me.instanceMatrix.needsUpdate=!0}const po=co*6.283185+ce*1.15;for(let ze=0;ze<Je.length;ze++){const Et=Je[ze],No=Math.sin(po-Et.phase*6.283185-Et.radialNorm*2.6)*.5+.5,Po=No*No*No;vs.copy(sr).lerp(z0,Po*.85),Po>.72&&vs.lerp(O0,(Po-.72)*2.2),De.setColorAt(ze,vs)}De.instanceColor&&(De.instanceColor.needsUpdate=!0),k<.56?(c.uMorphMode.value=ts.modeB,c.uMorphAmount.value=1-dt,c.uMorphDirection.value=-1):(c.uMorphMode.value=fs.modeA,c.uMorphAmount.value=ct,c.uMorphDirection.value=1),c.uMorphCenter.value.copy(t.position),rt.uClockTime.value=ce,rt.uClockBoost.value=.75+.35*Math.sin(co*Math.PI);const Gt=it(.75,1.18,ke(.495,.535,k));Fe.uniforms.uProgress.value=k,Fe.uniforms.uTime.value=ce,Fe.uniforms.uOpacity.value=Te(et*1.1),Fe.uniforms.uPulseBoost.value=Gt,h.visible=et>.002&&c.uMorphAmount.value<.999;const mo=.25*(dt*(1-ct))*bt;d.visible=mo>.002,d.visible&&($e.opacity=mo),Vt.uCapReveal.value=it(.55,1,et),$.visible=c.uMorphAmount.value<.999;const To=.9+.14*Math.sin(ce*1.4);for(const ze of pt)ze.baseEmissive>0&&(ze.mat.emissiveIntensity=ze.baseEmissive*To)}function wt(){for(const k of s)k.dispose();for(const k of o)k.dispose();s.length=0,o.length=0}return{group:t,update:ge,dispose:wt}}const os=new z,gs=new z,Ms=new z,nr=new z,ar=new z,zs=new z,gn=new z,Os=new z,Yn=new Fo,qn=new Fo,zo=new Fo,$n=new Fo,rr=1e-6,K0=1e-9,ir=1e-9,J0=1e-6,ec=1e-8,Qs=.5,Mn=1024,tc=.6180339887;function oc(e){let t=e>>>0;return()=>{t=t+1831565813|0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function Wo(e){const t=e.elements;for(let s=0;s<16;s++)if(!Number.isFinite(t[s]))return!1;return!0}function Zn(e){return Number.isFinite(e.x)&&Number.isFinite(e.y)&&Number.isFinite(e.z)}function sc(e){return Number.isFinite(e)?e<=0?0:e>=1?1:e:.5}function nc(e,t){let s=Math.abs(e|0),o=Math.abs(t|0);for(;o!==0;){const n=s%o;s=o,o=n}return s}function ac(e){var t,s;return!e.visible||((t=e.userData)==null?void 0:t.skipMorphSample)===!0||((s=e.userData)==null?void 0:s.skipSurfaceSample)===!0}function rc(e){var s;const t=(s=e.userData)==null?void 0:s.morphSampleWeight;return typeof t=="number"&&Number.isFinite(t)?t>0?t:0:1}function ic(e){return{vertices:new Float32Array(Mn*9),normals:new Float32Array(Mn*3),areas:new Float64Array(Mn),count:0,capacity:Mn,totalArea:0}}function lc(e){if(e.count<e.capacity)return;const t=e.capacity*2,s=new Float32Array(t*9);if(s.set(e.vertices),e.vertices=s,e.normals.length>0){const n=new Float32Array(t*3);n.set(e.normals),e.normals=n}const o=new Float64Array(t);o.set(e.areas),e.areas=o,e.capacity=t}function lr(e,t,s,o,n){if(o<=0)return;const a=e.attributes.position;if(!a||a.itemSize<3||a.count<3)return;const i=a.count,r=e.index,p=Math.floor(r?r.count/3:i/3);if(p<=0)return;const l=n.normals.length>0,d=s<0;for(let h=0;h<p;h++){const c=h*3,u=r?r.getX(c):c,m=r?r.getX(c+1):c+1,f=r?r.getX(c+2):c+2;if(u<0||u>=i||m<0||m>=i||f<0||f>=i||(os.fromBufferAttribute(a,u).applyMatrix4(t),gs.fromBufferAttribute(a,m).applyMatrix4(t),Ms.fromBufferAttribute(a,f).applyMatrix4(t),!Zn(os)||!Zn(gs)||!Zn(Ms)))continue;nr.subVectors(gs,os),ar.subVectors(Ms,os),zs.crossVectors(nr,ar);const y=zs.length(),M=.5*y;if(!Number.isFinite(M)||M<=ir)continue;const b=M*o;if(!Number.isFinite(b)||b<=ir)continue;lc(n);const g=n.count*9;if(n.vertices[g]=os.x,n.vertices[g+1]=os.y,n.vertices[g+2]=os.z,n.vertices[g+3]=gs.x,n.vertices[g+4]=gs.y,n.vertices[g+5]=gs.z,n.vertices[g+6]=Ms.x,n.vertices[g+7]=Ms.y,n.vertices[g+8]=Ms.z,l){const v=n.count*3;if(y>J0){const w=(d?-1:1)/y;n.normals[v]=zs.x*w,n.normals[v+1]=zs.y*w,n.normals[v+2]=zs.z*w}else n.normals[v]=0,n.normals[v+1]=1,n.normals[v+2]=0}n.totalArea+=b,n.areas[n.count]=n.totalArea,n.count+=1}}function Wr(e,t,s){if(ac(e))return;const o=rc(e);if(o>0){const a=e;if(a.isInstancedMesh){const i=a.geometry,r=a.instanceMatrix;if(i&&r&&Wo(a.matrixWorld)){const p=Math.min(a.count,r.count);for(let l=0;l<p;l++){if(a.getMatrixAt(l,Yn),!Wo(Yn)||(qn.multiplyMatrices(a.matrixWorld,Yn),!Wo(qn))||(zo.multiplyMatrices(t,qn),!Wo(zo)))continue;const d=zo.determinant();!Number.isFinite(d)||Math.abs(d)<rr||lr(i,zo,d,o,s)}}}else{const i=e;if(i.isMesh&&i.geometry&&Wo(i.matrixWorld)&&(zo.multiplyMatrices(t,i.matrixWorld),Wo(zo))){const r=zo.determinant();Number.isFinite(r)&&Math.abs(r)>=rr&&lr(i.geometry,zo,r,o,s)}}}const n=e.children;for(let a=0;a<n.length;a++)Wr(n[a],t,s)}function cc(e,t,s,o,n){const a=Number.isFinite(o.x)?o.x:0,i=Number.isFinite(o.y)?o.y:0,r=Number.isFinite(o.z)?o.z:0;for(let p=0;p<s;p++){const l=n()*2-1,d=n()*Math.PI*2,h=Math.sqrt(Math.max(0,1-l*l)),c=h*Math.cos(d),u=l,m=h*Math.sin(d),f=p*3;e[f]=a+Qs*c,e[f+1]=i+Qs*u,e[f+2]=r+Qs*m,t&&(t[f]=c,t[f+1]=u,t[f+2]=m)}}function cr(e,t,s,o,n,a,i=!0){const r=Number.isFinite(t)?Math.max(0,Math.floor(t)):0;if(r===0)return{positions:new Float32Array(0),normals:new Float32Array(0),fields:new Float32Array(0),center:new z,rmsRadius:0};const p=oc(s),l=new Float32Array(r*3),d=new Float32Array(r*3),h=new Float32Array(r);e.updateMatrixWorld(!0),Wo(e.matrixWorld)&&Math.abs(e.matrixWorld.determinant())>=K0?$n.copy(e.matrixWorld).invert():$n.identity();const c=ic();Wr(e,$n,c);const u=new z;let m=Qs;if(c.count===0||c.totalArea<=ec||!Number.isFinite(c.totalArea))cc(l,d,r,u,p);else{const y=c.areas,M=c.vertices,b=c.normals,g=c.count,v=c.totalArea;let w=0,S=0,T=0;for(let B=0;B<r;B++){const _=p()*v;let R=0,V=g-1;for(;R<V;){const U=R+V>>>1;y[U]<_?R=U+1:V=U}const O=p(),te=p(),X=Math.sqrt(O),de=1-X,F=X*(1-te),ye=X*te,oe=R*9,ie=R*3,Y=B*3,N=de*M[oe]+F*M[oe+3]+ye*M[oe+6],Q=de*M[oe+1]+F*M[oe+4]+ye*M[oe+7],K=de*M[oe+2]+F*M[oe+5]+ye*M[oe+8];l[Y]=N,l[Y+1]=Q,l[Y+2]=K,d[Y]=b[ie],d[Y+1]=b[ie+1],d[Y+2]=b[ie+2],w+=N,S+=Q,T+=K}const P=1/r;u.set(w*P,S*P,T*P);let x=0;for(let B=0;B<r;B++){const _=B*3,R=l[_]-u.x,V=l[_+1]-u.y,O=l[_+2]-u.z;x+=R*R+V*V+O*O}const E=Math.sqrt(x*P);m=Number.isFinite(E)&&E>1e-4?E:Qs}const f=i&&Wo(e.matrixWorld);f?Os.copy(u).applyMatrix4(e.matrixWorld):Os.copy(u);for(let y=0;y<r;y++){const M=y*3;let b=l[M],g=l[M+1],v=l[M+2];f&&(gn.set(b,g,v).applyMatrix4(e.matrixWorld),b=gn.x,g=gn.y,v=gn.z);const w=Wi(b,g,v,Os.x,Os.y,Os.z,n,o),S=Oi(b*a,g*a,v*a)*.24;h[y]=sc(w+S)}return{positions:l,normals:d,fields:h,center:u,rmsRadius:m}}function hc(e,t,s){const o=Math.min(Number.isFinite(s)?Math.max(0,Math.floor(s)):0,Math.floor(e.positions.length/3),Math.floor(t.positions.length/3),e.fields.length,t.fields.length);if(o===0)return{posA:new Float32Array(0),normA:new Float32Array(0),posB:new Float32Array(0),normB:new Float32Array(0),phase:new Float32Array(0)};const n=new Float64Array(o),a=new Float64Array(o),i=new Int32Array(o),r=new Int32Array(o),p=1/(Math.PI*2),l=e.center.x,d=e.center.z,h=t.center.x,c=t.center.z;for(let g=0;g<o;g++){const v=g*3,w=Math.atan2(e.positions[v+2]-d,e.positions[v]-l)*p,S=Math.atan2(t.positions[v+2]-c,t.positions[v]-h)*p;n[g]=4*e.fields[g]+.45*w,a[g]=4*(1-t.fields[g])+.45*S,i[g]=g,r[g]=g}i.sort((g,v)=>n[g]-n[v]),r.sort((g,v)=>a[g]-a[v]);let u=Math.max(1,Math.round(o*tc));if(o>1)for(;nc(u,o)!==1;)u=(u+1)%o,u===0&&(u=1);else u=1;const m=new Float32Array(o*3),f=new Float32Array(o*3),y=new Float32Array(o*3),M=new Float32Array(o*3),b=new Float32Array(o*2);for(let g=0;g<o;g++){const v=g*u%o,w=i[g],S=r[g],T=v*3,P=w*3,x=S*3;m[T]=e.positions[P],m[T+1]=e.positions[P+1],m[T+2]=e.positions[P+2],f[T]=e.normals[P],f[T+1]=e.normals[P+1],f[T+2]=e.normals[P+2],y[T]=t.positions[x],y[T+1]=t.positions[x+1],y[T+2]=t.positions[x+2],M[T]=t.normals[x],M[T+1]=t.normals[x+1],M[T+2]=t.normals[x+2];const E=.22+.25*e.fields[w],B=Math.min(.985,Math.max(.54+.24*(1-t.fields[S]),E+.26)),_=v*2;b[_]=E,b[_+1]=B}return{posA:m,normA:f,posB:y,normB:M,phase:b}}const jt=1600,uc=1050,pc=720,sa=900,dc=550,mc=420,Ws=ht.length,jn=.885,fc=2.6,vc=3.6,hr={x:0,y:0,smoothX:0,smoothY:0,active:!1},gc=new I("#1A1830"),Mc=new I("#3C3A5C"),yc=new I("#6E56CF"),wc=new I("#B8B4D8");function bc(e){let t=e>>>0;return()=>{t=t+1831565813|0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function Sc(e,t){return t||e>=2?pc:e>=1?uc:jt}function Tc(e,t){return t||e>=2?mc:e>=1?dc:sa}function ur(e,t,s){if(t.setFromObject(e),t.isEmpty())return 3;t.getSize(s);const o=s.length()*.5;return!Number.isFinite(o)||o<.1?3:Math.min(vc,Math.max(fc,o))}function Pc(){const e=[0,0,.35],t=[.5,0,-.02],s=[0,0,-.35],o=[-.5,0,-.02],n=[0,.155,.12],a=[0,.125,-.14],i=[0,-.085,.11],r=[0,-.068,-.13],p=[[e,t,n],[t,a,n],[t,s,a],[s,o,a],[o,n,a],[o,e,n],[t,e,i],[r,t,i],[s,t,r],[o,s,r],[i,o,r],[e,o,i]],l=new Float32Array(p.length*9),d=new Float32Array(p.length*6),h=new z,c=new z,u=new z,m=new z,f=new z,y=new z,M=new z;for(let g=0;g<p.length;g++){const v=p[g];if(h.set(v[0][0],v[0][1],v[0][2]),c.set(v[1][0],v[1][1],v[1][2]),u.set(v[2][0],v[2][1],v[2][2]),m.subVectors(c,h),f.subVectors(u,h),y.crossVectors(m,f),M.addVectors(h,c).add(u).multiplyScalar(1/3),y.dot(M)<0){const T=c.x,P=c.y,x=c.z;c.copy(u),u.set(T,P,x)}const w=g*9;l[w]=h.x,l[w+1]=h.y,l[w+2]=h.z,l[w+3]=c.x,l[w+4]=c.y,l[w+5]=c.z,l[w+6]=u.x,l[w+7]=u.y,l[w+8]=u.z;const S=g*6;d[S]=h.x+.5,d[S+1]=(h.z+.35)/.7,d[S+2]=c.x+.5,d[S+3]=(c.z+.35)/.7,d[S+4]=u.x+.5,d[S+5]=(u.z+.35)/.7}const b=new ro;return b.setAttribute("position",new Qe(l,3)),b.setAttribute("uv",new Qe(d,2)),b.computeVertexNormals(),b.computeBoundingSphere(),b}const Ur=`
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
${Ur}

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
`;function Nc(e,t){const s=e.aPosA.array,o=e.aNormA.array,n=e.aPosB.array,a=e.aNormB.array,i=e.aPhase.array,r=e.aSeed.array;for(let p=0;p<jt;p++){const l=t()*2-1,d=t()*Math.PI*2,h=Math.sqrt(Math.max(0,1-l*l)),c=h*Math.cos(d),u=l,m=h*Math.sin(d),f=p*3;s[f]=c,s[f+1]=u,s[f+2]=m,o[f]=c,o[f+1]=u,o[f+2]=m,n[f]=c,n[f+1]=u,n[f+2]=m,a[f]=c,a[f+1]=u,a[f+2]=m;const y=p*2,M=.02+t()*.45;i[y]=M,i[y+1]=Math.min(.985,M+.36+t()*.14);const b=p*4;r[b]=t(),r[b+1]=t(),r[b+2]=t(),r[b+3]=t()}e.aPosA.needsUpdate=!0,e.aNormA.needsUpdate=!0,e.aPosB.needsUpdate=!0,e.aNormB.needsUpdate=!0,e.aPhase.needsUpdate=!0,e.aSeed.needsUpdate=!0}function kc(e){const t=new Ne;t.name="TransitionBridgeAssembly",t.visible=!0;const s={uSrcMatrix:{value:new Fo},uSrcNormalMat:{value:new Cn},uDstMatrix:{value:new Fo},uDstNormalMat:{value:new Cn},uMorphT:{value:0},uBridgeActive:{value:0},uTime:{value:0},uTorsion:{value:0},uRadialBurst:{value:0},uCurlAmp:{value:.45},uPivotCenter:{value:new z},uFlowAxis:{value:new z(0,1,0)},uPointer:{value:new A(0,0)},uShardScale:{value:1}},o=new ee({color:16777215,metalness:.86,roughness:.22,envMapIntensity:1.85,normalMap:e.brushedNormal,normalScale:new A(.18,.18),roughnessMap:e.brushedRoughness,transparent:!1,depthWrite:!0,dithering:!0});o.customProgramCacheKey=()=>"morph-pbr-shards-v1",o.onBeforeCompile=N=>{N.uniforms.uSrcMatrix=s.uSrcMatrix,N.uniforms.uSrcNormalMat=s.uSrcNormalMat,N.uniforms.uDstMatrix=s.uDstMatrix,N.uniforms.uDstNormalMat=s.uDstNormalMat,N.uniforms.uMorphT=s.uMorphT,N.uniforms.uBridgeActive=s.uBridgeActive,N.uniforms.uTime=s.uTime,N.uniforms.uTorsion=s.uTorsion,N.uniforms.uRadialBurst=s.uRadialBurst,N.uniforms.uCurlAmp=s.uCurlAmp,N.uniforms.uPivotCenter=s.uPivotCenter,N.uniforms.uFlowAxis=s.uFlowAxis,N.uniforms.uPointer=s.uPointer,N.uniforms.uShardScale=s.uShardScale,N.vertexShader=N.vertexShader.replace("#include <common>",`
#include <common>
${Ur}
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
`)};const n=new mt({uniforms:{...s},vertexShader:xc,fragmentShader:Ac,transparent:!0,depthWrite:!1,blending:Qt,side:rs});Object.assign(n.uniforms,s);const a=Pc(),i=a.getAttribute("position"),r=a.getAttribute("normal"),p=a.getAttribute("uv"),l=new ao(1,1),d=l.getAttribute("position"),h=l.getAttribute("normal"),c=l.getAttribute("uv"),u=l.getIndex(),m=new Fo().identity(),f=[];for(let N=0;N<Ws;N++){const Q=bc(1380014678+N*2654435761),K=new ds(new Float32Array(jt*3),3),U=new ds(new Float32Array(jt*3),3),L=new ds(new Float32Array(jt*3),3),me=new ds(new Float32Array(jt*3),3),se=new ds(new Float32Array(jt*2),2),pe=new ds(new Float32Array(jt*4),4),Z=new ro;Z.setAttribute("position",i),Z.setAttribute("normal",r),Z.setAttribute("uv",p),Z.setAttribute("aPosA",K),Z.setAttribute("aNormA",U),Z.setAttribute("aPosB",L),Z.setAttribute("aNormB",me),Z.setAttribute("aPhase",se),Z.setAttribute("aSeed",pe),Z.boundingSphere=new pa(new z,100);const $=new ro;$.setAttribute("position",d),$.setAttribute("normal",h),$.setAttribute("uv",c),u&&$.setIndex(u),$.setAttribute("aPosA",K),$.setAttribute("aNormA",U),$.setAttribute("aPosB",L),$.setAttribute("aNormB",me),$.setAttribute("aPhase",se),$.setAttribute("aSeed",pe),$.boundingSphere=new pa(new z,100);const ne=new lt(Z,o,jt);ne.name=`TransitionBridgeShards_${N}`,ne.frustumCulled=!1,ne.castShadow=!1,ne.receiveShadow=!1,ne.visible=!0;const J=new lt($,n,sa);J.name=`TransitionBridgeStreaks_${N}`,J.frustumCulled=!1,J.castShadow=!1,J.receiveShadow=!1,J.visible=!0;for(let we=0;we<jt;we++){ne.setMatrixAt(we,m);const Ce=Q();Ce<.5?ne.setColorAt(we,gc):Ce<.75?ne.setColorAt(we,Mc):Ce<.9?ne.setColorAt(we,yc):ne.setColorAt(we,wc)}ne.instanceMatrix.needsUpdate=!0,ne.instanceColor&&(ne.instanceColor.needsUpdate=!0);for(let we=0;we<sa;we++)J.setMatrixAt(we,m);J.instanceMatrix.needsUpdate=!0;const Ee={shardMesh:ne,streakMesh:J,shardGeo:Z,streakGeo:$,aPosA:K,aNormA:U,aPosB:L,aNormB:me,aPhase:se,aSeed:pe,srcCenterLocal:new z,dstCenterLocal:new z,srcSpan:3,dstSpan:3,captured:!1};Nc(Ee,Q),f.push(Ee),t.add(ne),t.add(J)}const y=new ao(14,14),M=new mt({uniforms:{uAlpha:{value:0},uMorphT:{value:0},uTime:{value:0}},vertexShader:Cc,fragmentShader:Ic,transparent:!0,depthWrite:!1,blending:Qt,side:rs}),b=new D(y,M);b.name="TransitionBridgePedestalCaustic",b.rotation.x=-Math.PI*.5,b.frustumCulled=!1,b.visible=!0,t.add(b);const g=new yr(.985,1,72),v=new mt({uniforms:{uAlpha:{value:0},uMorphT:{value:0},uTime:{value:0}},vertexShader:Ec,fragmentShader:Rc,transparent:!0,depthWrite:!1,blending:Qt,side:rs}),w=new D(g,v);w.name="TransitionBridgeVernierArc",w.frustumCulled=!1,w.visible=!0,t.add(w);const S=new Ti,T=new z,P=new z,x=new z,E=new z,B=new z,_=new z(0,0,1),R=new Es,V=new Es,O=[];let te=[],X=0;function de(N){X=Number.isFinite(N)?Math.max(0,Math.floor(N)):0}function F(){for(let N=0;N<Ws;N++)f[N].shardMesh.visible=!1,f[N].streakMesh.visible=!1;b.visible=!1,w.visible=!1}function ye(N,Q){const K=oe(N,Q);for(;!K.next().done;);}function*oe(N,Q){if(te=N,N.length!==0){O.length=N.length;for(let K=0;K<N.length;K++)O[K]=N[K].group.visible;for(let K=0;K<Ws;K++){const U=ht[K],L=f[K],me=N[U.srcIndex],se=N[U.dstIndex];if(!me||!se){L.captured=!1;continue}me.group.visible=!0,me.update(U.srcP,0,hr,Q),me.group.updateMatrixWorld(!0);const pe=ur(me.group,S,T),Z=cr(me.group,jt,2e3+K*2,U.modeA,pe,.95,!0);yield,se.group.visible=!0,se.update(U.dstP,0,hr,Q),se.group.updateMatrixWorld(!0);const $=ur(se.group,S,T),ne=cr(se.group,jt,2e3+K*2+1,U.modeB,$,.95,!0),J=hc(Z,ne,jt);L.aPosA.array.set(J.posA),L.aNormA.array.set(J.normA),L.aPosB.array.set(J.posB),L.aNormB.array.set(J.normB),L.aPhase.array.set(J.phase),L.aPosA.needsUpdate=!0,L.aNormA.needsUpdate=!0,L.aPosB.needsUpdate=!0,L.aNormB.needsUpdate=!0,L.aPhase.needsUpdate=!0,L.srcCenterLocal.copy(Z.center),L.dstCenterLocal.copy(ne.center),L.srcSpan=pe,L.dstSpan=$,L.captured=!0,yield}for(let K=0;K<N.length;K++)N[K].group.visible=O[K]}}function ie(N,Q,K,U){const L=Te(Number.isFinite(N)?N:0),me=ra(L);if(!me){F(),t.visible=!1;return}const{bridge:se,localT:pe}=me,Z=se.id,$=f[Z],ne=te[se.srcIndex],J=te[se.dstIndex];if(!$||!ne||!J){F(),t.visible=!1;return}const Ee=ke(0,.08,pe)*(1-ke(.92,1,pe));if(Ee<=.002){F(),t.visible=!1;return}t.visible=!0;const we=Sc(X,U),Ce=Tc(X,U);for(let _e=0;_e<Ws;_e++){const $e=_e===Z;f[_e].shardMesh.visible=$e,f[_e].streakMesh.visible=$e}$.shardMesh.count=we,$.streakMesh.count=Ce,ne.group.updateWorldMatrix(!0,!1),J.group.updateWorldMatrix(!0,!1);const Ke=ne.group.matrixWorld,nt=J.group.matrixWorld;s.uSrcMatrix.value.copy(Ke),s.uSrcNormalMat.value.getNormalMatrix(Ke),s.uDstMatrix.value.copy(nt),s.uDstNormalMat.value.getNormalMatrix(nt),P.copy($.srcCenterLocal).applyMatrix4(Ke),x.copy($.dstCenterLocal).applyMatrix4(nt),s.uPivotCenter.value.addVectors(P,x).multiplyScalar(.5),E.lerpVectors(P,x,pe),B.set(se.flowAxis[0],se.flowAxis[1],se.flowAxis[2]),B.lengthSq()>1e-6?B.normalize():B.set(0,1,0),s.uFlowAxis.value.copy(B),s.uMorphT.value=pe,s.uBridgeActive.value=Ee,s.uTime.value=Q,s.uTorsion.value=se.torsion,s.uRadialBurst.value=se.radialBurst,s.uCurlAmp.value=U?.36:.46,s.uPointer.value.set(K.smoothX,K.smoothY),s.uShardScale.value=U?1.7:1.6;const Me=L<=jn;if(b.visible=Me,Me){const _e=1-ke(jn-.045,jn,L);b.position.set(E.x,E.y-2.3,E.z),M.uniforms.uAlpha.value=Math.min(.22,Ee*_e*.22),M.uniforms.uMorphT.value=pe,M.uniforms.uTime.value=Q}w.visible=!0;const ae=.5*($.srcSpan+$.dstSpan),xe=Math.max(1.35,Math.min(3.15,ae*(.68+.1*Math.sin(pe*Math.PI))));w.position.copy(E),w.scale.setScalar(xe),R.setFromUnitVectors(_,B),V.setFromAxisAngle(_,Q*.12+pe*Math.PI*.5),w.quaternion.multiplyQuaternions(R,V),v.uniforms.uAlpha.value=Math.min(.26,Ee*.26),v.uniforms.uMorphT.value=pe,v.uniforms.uTime.value=Q}function Y(){for(let N=0;N<Ws;N++){const Q=f[N];Q.shardGeo.dispose(),Q.streakGeo.dispose(),Q.shardMesh.dispose(),Q.streakMesh.dispose()}a.dispose(),l.dispose(),o.dispose(),n.dispose(),y.dispose(),M.dispose(),g.dispose(),v.dispose()}return{group:t,captureKeyframes:ye,captureKeyframeSteps:oe,update:ie,setQualityTier:de,dispose:Y}}const Bc=`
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
`;function Fc(){const e=new mt({name:"TransitionPostPass",uniforms:{tDiffuse:{value:null},uEnergy:{value:0},uVelocity:{value:0},uTime:{value:0},uAspect:{value:1}},vertexShader:Bc,fragmentShader:_c,depthTest:!1,depthWrite:!1}),t=new Rr(e);return t.enabled=!1,t}const Ps=[{progress:0,color:new I("#07070D"),fogDensity:.05},{progress:.23,color:new I("#0B0D1D"),fogDensity:.052},{progress:.37,color:new I("#0D0F23"),fogDensity:.056},{progress:.5,color:new I("#121026"),fogDensity:.06},{progress:.62,color:new I("#0D0D20"),fogDensity:.058},{progress:.755,color:new I("#0D0D20"),fogDensity:.058},{progress:.76,color:new I("#0C0C1A"),fogDensity:.048},{progress:.89,color:new I("#0C0C1A"),fogDensity:.044},{progress:1,color:new I("#090914"),fogDensity:.024}],Us=[{progress:0,color:new I("#6E56CF")},{progress:.23,color:new I("#746BE0")},{progress:.37,color:new I("#7D78EA")},{progress:.5,color:new I("#7E68DE")},{progress:.62,color:new I("#8874F2")},{progress:.755,color:new I("#8874F2")},{progress:.76,color:new I("#7C67E3")},{progress:.89,color:new I("#7A63DF")},{progress:1,color:new I("#7662DA")}],ys=new I,pr=new I;function dr(e){const t=e<0?0:e>1?1:e;return t*t*(3-2*t)}function Dc(e=256,t=256){const s=document.createElement("canvas");s.width=e,s.height=t;const o=s.getContext("2d");if(o){const a=o.createImageData(e,t),i=a.data;for(let r=0;r<t;r++){const l=(r+.5)/t*2-1,d=Math.abs(l),h=r===0||r===t-1,c=Math.exp(-(l*l)/.52),u=dr((1-d)/.18),m=h?0:c*u;for(let f=0;f<e;f++){const y=(r*e+f)*4,M=f===0||f===e-1;let b=0;if(!M&&m>0){const w=(f+.5)/e*2-1,S=Math.abs(w),T=Math.exp(-(w*w)/.24),P=dr((1-S)/.2);b=T*P*m}const g=Math.max(0,Math.min(255,Math.round(b*255)));i[y]=g,i[y+1]=g,i[y+2]=g,i[y+3]=255}}o.putImageData(a,0,0)}const n=new qo(s);return n.name="StudioFeatheredSoftbox",n.colorSpace=us,n.wrapS=In,n.wrapT=In,n.minFilter=Zo,n.magFilter=Zo,n.generateMipmaps=!1,n.needsUpdate=!0,n}function Lc(e,t,s,o,n,a){const i=new Uo({color:new I(n).multiplyScalar(a),map:t,side:rs,toneMapped:!1}),r=new D(e,i);return r.scale.set(s,o,1),r}function Gc(e,t,s){const o=new Uo({color:197382,side:rs,toneMapped:!1}),n=new D(e,o);return n.scale.set(t,s,1),n}function zc(e){const t=new Cr;t.background=new I("#07070D");const s=Dc(256,256),o=[],n=[],a=new Tt(24,16,24),i=new Uo({color:460557,side:xi}),r=new D(a,i);t.add(r),o.push(a),n.push(i);const p=new Tt(.45,14,18),l=new Uo({color:592147});o.push(p),n.push(l);const d=new D(p,l);d.position.set(-11.2,0,0),t.add(d);const h=new D(p,l);h.position.set(11.2,0,0),t.add(h);const c=new ao(1,1);o.push(c);const u=(X,de,F,ye)=>{const oe=Lc(c,s,X,de,F,ye);return t.add(oe),n.push(oe.material),oe},m=(X,de)=>{const F=Gc(c,X,de);return t.add(F),n.push(F.material),F},f=u(14,.75,"#ECEAF4",4.4);f.position.set(0,6.2,-7.8),f.lookAt(0,0,0);const y=u(12.5,2.4,"#ECEAF4",2.4);y.position.set(0,7.2,-.6),y.rotation.x=Math.PI/2;const M=u(3,10.5,"#6E56CF",2.75);M.position.set(-9.4,1,-2),M.rotation.y=Math.PI/2.2;const b=u(2.8,11,"#C4B5FD",3.5);b.position.set(9.4,1.6,-2.6),b.rotation.y=-Math.PI/2.3;const g=u(3.6,10.5,"#463F7A",1.8);g.position.set(-8.9,1.1,3.6),g.lookAt(0,.3,0);const v=u(3.6,10.5,"#524B8A",1.95);v.position.set(8.9,1.2,3.6),v.lookAt(0,.3,0);const w=42*Math.PI/180,S=7.4,T=Math.sin(w)*S,P=Math.cos(w)*S,x=m(5.5,11);x.position.set(-T,.2,P),x.lookAt(0,.2,0);const E=m(5.5,11);E.position.set(T,.2,P),E.lookAt(0,.2,0);const B=u(3.6,7.2,"#9D9AB5",1.55);B.position.set(1.6,2.8,9.6),B.lookAt(0,0,0);const _=u(3.8,5.8,"#9A96C4",1.75);_.position.set(-1.9,3.2,9.4),_.lookAt(0,0,0);const R=u(7.6,3,"#6E56CF",1.9);R.position.set(2.2,-5.8,6.4),R.lookAt(0,0,0);const V=u(16,16,"#18142C",1);V.position.set(0,-6.8,0),V.rotation.x=-Math.PI/2;const O=new Ai(e),te=O.fromScene(t,.035);for(const X of o)X.dispose();for(const X of n)X.dispose();return O.dispose(),{pmremTarget:te,envMap:te.texture,softboxTexture:s}}function Oc(e,t){const s=Math.max(0,Math.min(1,e));for(let n=0;n<Ps.length-1;n++){const a=Ps[n],i=Ps[n+1];if(s<=i.progress){const r=i.progress-a.progress||1,p=Math.max(0,Math.min(1,(s-a.progress)/r)),l=p*p*(3-2*p);return t.lerpColors(a.color,i.color,l),a.fogDensity+(i.fogDensity-a.fogDensity)*l}}const o=Ps[Ps.length-1];return t.copy(o.color),o.fogDensity}function Wc(e,t){const s=Math.max(0,Math.min(1,e));for(let o=0;o<Us.length-1;o++){const n=Us[o],a=Us[o+1];if(s<=a.progress){const i=a.progress-n.progress||1,r=Math.max(0,Math.min(1,(s-n.progress)/i)),p=r*r*(3-2*r);t.lerpColors(n.color,a.color,p);return}}t.copy(Us[Us.length-1].color)}function Uc(e,t){const{pmremTarget:s,envMap:o,softboxTexture:n}=zc(e);t.environment=o,t.environmentIntensity=1.25;const a=new I("#07070D"),i=new da(460557,Ps[0].fogDensity);t.background=a,t.fog=i;const r=new ma(14208767,2.4);r.position.set(5,6,-4),r.castShadow=!1,t.add(r);const p=new ma(7231183,2.25);p.position.set(-6,2.5,-3.5),p.castShadow=!1,t.add(p);const l=new Pi(12891645,1.5,14,1.8);l.position.set(1.6,1.1,4.4),t.add(l);let d=Number.NaN,h=Number.NaN;const c=(g,v)=>{const w=Number.isFinite(g)?g:0,S=Number.isFinite(v)?v:0;Math.abs(w-d)<1e-4&&Math.abs(S-h)<1e-4||(d=w,h=S,l.position.set(w*3.5+1.6,S*2.2+1.1,4.4))};let u=Number.NaN,m=Number.NaN,f=-1,y=null;return{envMap:o,keyRim:r,counterRim:p,cursorLight:l,updatePointer:c,updateAtmosphere:(g,v,w=0)=>{const S=Number.isFinite(v)?Math.max(0,Math.min(1,v)):0,T=Number.isFinite(w)?w:0;if(g===y&&Math.abs(S-u)<1e-4&&Math.abs(T-m)<.001)return;g!==y&&(f=-1,y=g),u=S,m=T;const P=Oc(S,ys),x=Jn(S),E=ra(S),B=E?E.localT:0,_=P+x*.012,R=ys.getHex();g.background instanceof I?R!==f&&g.background.copy(ys):(a.copy(ys),g.background=a),g.fog instanceof da?(R!==f&&g.fog.color.copy(ys),g.fog.density=_):(i.color.copy(ys),i.density=_,g.fog=i),r.intensity=2.4+x*1.2,p.intensity=2.25+x*1.15,g.environmentIntensity=1.25+x*.33,l.intensity=1.5+x*.8,Wc(S,pr),p.color.copy(pr);const V=S*Math.PI*1.4,O=Math.sin(B*Math.PI*2)*x*1.15,te=Math.sin(T*.65)*.08,X=5*Math.cos(V*.25)+1.8*Math.sin(V*.5),de=6-Math.sin(V)*.85+te,F=-4+Math.sin(V*.35)*1.1,ye=Math.cos(O),oe=Math.sin(O);r.position.set(X*ye-F*oe,de,X*oe+F*ye);const ie=-6*Math.cos(V*.22)-1.2*Math.sin(V*.45),Y=2.5+Math.cos(V*.7)*.75-te,N=-3.5-Math.cos(V*.3)*.9,Q=Math.cos(-O),K=Math.sin(-O);p.position.set(ie*Q-N*K,Y,ie*K+N*Q),f=R},dispose:()=>{t.environment===o&&(t.environment=null);const g=[r,p,l];for(const v of g)t.remove(v),v.dispose();n.dispose(),s.dispose()}}}const _t=640,Zt=960,Vr=768,Vc=1152,G={backdropTop:"#0B0B17",backdropMid:"#131126",backdropBottom:"#090A14",coolMistPearl:"#ECEAF4",silverLavender:"#9D9AB5",smokedAmethyst:"#6E56CF",electricIris:"#9B87F5",softVioletGlow:"#C4B5FD",frameStroke:"rgba(196, 181, 253, 0.38)",hairlineSoft:"rgba(196, 181, 253, 0.26)",gridLine:"rgba(157, 154, 181, 0.22)"},Hc='"Playfair Display", "Cormorant Garamond", Georgia, "Times New Roman", serif',qe='"JetBrains Mono", "SF Mono", "Fira Code", ui-monospace, Menlo, monospace',Xc='"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif',C={x:48,y:216,w:544,h:522};function Yc(e,t){const s=e.createLinearGradient(0,0,0,Zt);s.addColorStop(0,G.backdropTop),s.addColorStop(.48,G.backdropMid),s.addColorStop(1,G.backdropBottom),e.fillStyle=s,e.fillRect(0,0,_t,Zt);const o=e.createRadialGradient(_t*.5,Zt*.46,24,_t*.5,Zt*.46,360);o.addColorStop(0,"rgba(110, 86, 207, 0.15)"),o.addColorStop(.55,"rgba(24, 20, 44, 0.08)"),o.addColorStop(1,"rgba(7, 7, 13, 0)"),e.fillStyle=o,e.fillRect(0,0,_t,Zt);const n=e.createRadialGradient(_t*.5,Zt*.5,_t*.28,_t*.5,Zt*.5,Zt*.64);n.addColorStop(0,"rgba(7, 7, 13, 0)"),n.addColorStop(1,"rgba(7, 7, 13, 0.52)"),e.fillStyle=n,e.fillRect(0,0,_t,Zt);const a=24,i=_t-a*2,r=Zt-a*2;e.strokeStyle=G.frameStroke,e.lineWidth=1,e.strokeRect(a+.5,a+.5,i-1,r-1);const p=12,l=[[a,a,1,1],[_t-a,a,-1,1],[a,Zt-a,1,-1],[_t-a,Zt-a,-1,-1]];e.strokeStyle="rgba(196, 181, 253, 0.78)",e.lineWidth=1.25;for(const[u,m,f,y]of l)e.beginPath(),e.moveTo(u,m+y*p),e.lineTo(u,m),e.lineTo(u+f*p,m),e.stroke(),e.beginPath(),e.moveTo(u-f*6,m),e.lineTo(u-f*2,m),e.moveTo(u,m-y*6),e.lineTo(u,m-y*2),e.stroke();e.save(),e.font=`600 18px ${qe}`,e.fillStyle=G.softVioletGlow,e.textBaseline="middle",e.textAlign="left",e.fillText(t.index,48,68),e.strokeStyle="rgba(155, 135, 245, 0.55)",e.lineWidth=1,e.beginPath(),e.moveTo(84,68),e.lineTo(132,68),e.stroke(),e.font=`500 11px ${qe}`,e.fillStyle=G.silverLavender,e.textAlign="right",e.fillText(`PLATE // ${t.index}`,_t-48,68),e.font=`700 36px ${Hc}`,e.fillStyle=G.coolMistPearl,e.textAlign="left",e.textBaseline="alphabetic",e.fillText(t.title,48,128),e.font=`500 13px ${qe}`,e.fillStyle=G.silverLavender,e.fillText(t.subtitle,49,162),e.strokeStyle=G.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(48,192.5),e.lineTo(_t-48,192.5),e.stroke(),e.strokeStyle=G.electricIris,e.lineWidth=2,e.beginPath(),e.moveTo(48,192.5),e.lineTo(96,192.5),e.stroke(),e.fillStyle="rgba(7, 7, 13, 0.48)",e.fillRect(C.x,C.y,C.w,C.h),e.strokeStyle="rgba(157, 154, 181, 0.26)",e.lineWidth=1,e.strokeRect(C.x+.5,C.y+.5,C.w-1,C.h-1);const d=7;e.strokeStyle="rgba(196, 181, 253, 0.45)";const h=[[C.x,C.y,1,1],[C.x+C.w,C.y,-1,1],[C.x,C.y+C.h,1,-1],[C.x+C.w,C.y+C.h,-1,-1]];for(const[u,m,f,y]of h)e.beginPath(),e.moveTo(u,m+y*d),e.lineTo(u,m),e.lineTo(u+f*d,m),e.stroke();e.strokeStyle=G.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(48,762.5),e.lineTo(_t-48,762.5),e.stroke(),e.font=`500 11px ${qe}`,e.fillStyle="rgba(157, 154, 181, 0.82)",e.textAlign="left",e.fillText("SYSTEM SPECIFICATION",48,796),e.fillText("ARCHITECTURE",332,796),e.font=`500 13px ${qe}`,e.fillStyle=G.coolMistPearl,e.fillText(t.metaLeft,48,822),e.fillText(t.metaRight,332,822);const c=890;e.strokeStyle="rgba(157, 154, 181, 0.34)",e.lineWidth=1,e.beginPath(),e.moveTo(48,c),e.lineTo(220,c),e.stroke();for(let u=0;u<=8;u++){const m=48+u*21.5,f=u%4===0?6:3;e.beginPath(),e.moveTo(m,c-f),e.lineTo(m,c+1),e.stroke()}e.font=`500 10px ${qe}`,e.fillStyle="rgba(157, 154, 181, 0.75)",e.textAlign="right",e.fillText(t.id.toUpperCase(),_t-48,c+3),e.restore()}function qc(e,t,s,o,n,a){const i=Math.min(a,o/2,n/2);e.beginPath(),e.moveTo(t+i,s),e.lineTo(t+o-i,s),e.quadraticCurveTo(t+o,s,t+o,s+i),e.lineTo(t+o,s+n-i),e.quadraticCurveTo(t+o,s+n,t+o-i,s+n),e.lineTo(t+i,s+n),e.quadraticCurveTo(t,s+n,t,s+n-i),e.lineTo(t,s+i),e.quadraticCurveTo(t,s,t+i,s),e.closePath()}function $c(e){e.save(),e.beginPath(),e.rect(C.x+1,C.y+1,C.w-2,C.h-2),e.clip(),e.strokeStyle=G.gridLine,e.lineWidth=1;for(let h=C.x+48;h<C.x+C.w;h+=48)e.beginPath(),e.moveTo(h+.5,C.y),e.lineTo(h+.5,C.y+C.h),e.stroke();e.font=`500 11px ${qe}`,e.fillStyle=G.silverLavender,e.fillText("VOLUMETRIC B-SCAN STACK // Z = 01..14",C.x+22,C.y+28);const t=14,s=C.x+40,o=C.w-92,n=96;for(let h=0;h<t;h++){const c=h/(t-1),u=(1-c)*24,m=C.y+108+c*168,f=[],y=[];for(let M=0;M<=n;M++){const b=M/n,g=s+u+b*o,v=(b-.41)/.085,w=(b-.62)/.075,S=(b-.27)/.06,T=34*Math.exp(-(v*v)),P=22*Math.exp(-(w*w)),x=12*Math.exp(-(S*S)),E=.35+.65*Math.sin(Math.PI*(.15+.72*c)),B=Math.sin(b*28+h*.9)*1.6,_=m-(T+P+x)*E+B,R=(b-.5)/.14,V=20*Math.exp(-(R*R)),O=m-34+V*(.5+.5*c)+Math.cos(b*18+h)*1.1;f.push([g,_]),y.push([g,O])}e.beginPath(),e.moveTo(f[0][0],f[0][1]);for(let M=1;M<f.length;M++)e.lineTo(f[M][0],f[M][1]);if(e.lineTo(f[f.length-1][0],m+26),e.lineTo(f[0][0],m+26),e.closePath(),e.fillStyle="rgba(11, 11, 23, 0.9)",e.fill(),h%2===0||h===t-1){e.beginPath(),e.moveTo(y[0][0],y[0][1]);for(let M=1;M<y.length;M++)e.lineTo(y[M][0],y[M][1]);e.strokeStyle=h===t-1?"rgba(157, 154, 181, 0.66)":"rgba(157, 154, 181, 0.28)",e.lineWidth=1,e.stroke()}e.beginPath(),e.moveTo(f[0][0],f[0][1]);for(let M=1;M<f.length;M++)e.lineTo(f[M][0],f[M][1]);h===t-1?(e.strokeStyle=G.coolMistPearl,e.lineWidth=2.1):h>=t-5?(e.strokeStyle=G.electricIris,e.lineWidth=1.4):(e.strokeStyle=G.smokedAmethyst,e.lineWidth=1.1),e.stroke()}const a=C.y+306;e.strokeStyle=G.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(C.x+20,a),e.lineTo(C.x+C.w-20,a),e.stroke(),e.font=`500 11px ${qe}`,e.fillStyle=G.silverLavender,e.fillText("RPE SURFACE",C.x+22,a+24),e.textAlign="right",e.fillStyle=G.softVioletGlow,e.fillText("ILLUSTRATIVE",C.x+C.w-22,a+24),e.textAlign="left";const i=C.x+36,r=a+38,p=C.w-72,l=152;e.fillStyle="rgba(14, 15, 31, 0.72)",e.fillRect(i,r,p,l),e.strokeStyle="rgba(155, 135, 245, 0.36)",e.strokeRect(i+.5,r+.5,p-1,l-1),e.strokeStyle="rgba(157, 154, 181, 0.26)",e.beginPath(),e.moveTo(i+p*.5,r),e.lineTo(i+p*.5,r+l),e.moveTo(i,r+l*.5),e.lineTo(i+p,r+l*.5),e.stroke();const d=[{cx:i+p*.4,cy:r+l*.52,rx:98,ry:56,rings:6,angle:-.18},{cx:i+p*.67,cy:r+l*.46,rx:68,ry:42,rings:5,angle:.22}];for(const h of d){for(let c=h.rings;c>=1;c--){const u=c/h.rings;e.save(),e.translate(h.cx,h.cy),e.rotate(h.angle),e.beginPath();const m=48;for(let f=0;f<=m;f++){const y=f/m*Math.PI*2,M=1+.06*Math.sin(y*3+c)+.04*Math.cos(y*2),b=Math.cos(y)*h.rx*u*M,g=Math.sin(y)*h.ry*u*M;f===0?e.moveTo(b,g):e.lineTo(b,g)}e.closePath(),c===1?(e.fillStyle="rgba(236, 234, 244, 0.16)",e.fill(),e.strokeStyle=G.coolMistPearl,e.lineWidth=1.5):c<=3?(e.strokeStyle=G.electricIris,e.lineWidth=1.2):(e.strokeStyle="rgba(110, 86, 207, 0.78)",e.lineWidth=1),e.stroke(),e.restore()}e.fillStyle=G.coolMistPearl,e.beginPath(),e.arc(h.cx,h.cy,2.5,0,Math.PI*2),e.fill()}e.restore()}function Zc(e){e.save(),e.beginPath(),e.rect(C.x+1,C.y+1,C.w-2,C.h-2),e.clip(),e.fillStyle="rgba(157, 154, 181, 0.25)";for(let v=C.x+28;v<C.x+C.w-16;v+=28)for(let w=C.y+28;w<C.y+C.h-16;w+=28)e.fillRect(v,w,1.5,1.5);e.font=`500 11px ${qe}`,e.fillStyle=G.silverLavender,e.fillText("SERVICE OVERVIEW // AMQP + REST",C.x+22,C.y+28);const t=(v,w,S,T,P,x,E=!1)=>{e.fillStyle=E?"rgba(24, 20, 44, 0.94)":"rgba(14, 15, 31, 0.94)",qc(e,v,w,S,T,4),e.fill(),e.strokeStyle=E?G.electricIris:"rgba(196, 181, 253, 0.46)",e.lineWidth=E?1.5:1,e.stroke(),e.fillStyle=E?G.coolMistPearl:G.electricIris,e.beginPath(),e.arc(v+12,w+14,2.5,0,Math.PI*2),e.fill(),e.font=`600 13px ${Xc}`,e.fillStyle=G.coolMistPearl,e.textAlign="center",e.fillText(P,v+S/2,w+T*.48),e.font=`500 10px ${qe}`,e.fillStyle=G.silverLavender,e.fillText(x,v+S/2,w+T*.78),e.textAlign="left"},s=(v,w)=>{e.fillStyle=G.coolMistPearl,e.beginPath(),e.arc(v,w,2.5,0,Math.PI*2),e.fill()},o={x:C.x+172,y:C.y+52,w:200,h:56},n=C.y+188,a=114,i=72,r=16,p=C.x+(C.w-(a*4+r*3))/2,l=[{title:"AUTH",sub:"JWT · RBAC",x:p,accent:!1},{title:"DEVICE",sub:"FASTAPI · IOT",x:p+(a+r),accent:!1},{title:"MONITOR",sub:"ALERTS",x:p+(a+r)*2,accent:!1},{title:"CHAT",sub:"PHI-3 LLM",x:p+(a+r)*3,accent:!0}],d=C.y+382,h=216,c=68,u={x:C.x+44,y:d,w:h,h:c},m={x:C.x+C.w-44-h,y:d,w:h,h:c},f=C.y+146,y=o.x+o.w/2,M=o.y+o.h;e.strokeStyle="rgba(196, 181, 253, 0.56)",e.lineWidth=1.1,e.beginPath(),e.moveTo(y,M),e.lineTo(y,f),e.moveTo(l[0].x+a/2,f),e.lineTo(l[3].x+a/2,f);for(const v of l){const w=v.x+a/2;e.moveTo(w,f),e.lineTo(w,n)}e.stroke();const b=C.y+314,g=C.y+340;e.strokeStyle="rgba(155, 135, 245, 0.74)",e.lineWidth=1.2,e.beginPath();for(const v of[0,1,2,3]){const w=l[v].x+a/2-12;e.moveTo(w,n+i),e.lineTo(w,b)}e.moveTo(l[0].x+a/2-12,b),e.lineTo(l[3].x+a/2-12,b),e.moveTo(u.x+u.w*.45,b),e.lineTo(u.x+u.w*.45,u.y),e.stroke(),e.strokeStyle="rgba(157, 154, 181, 0.54)",e.lineWidth=1.1,e.setLineDash([4,3]),e.beginPath();for(const v of[0,1,2]){const w=l[v].x+a/2+14;e.moveTo(w,n+i),e.lineTo(w,g)}e.moveTo(l[0].x+a/2+14,g),e.lineTo(m.x+m.w*.55,g),e.moveTo(m.x+m.w*.55,g),e.lineTo(m.x+m.w*.55,m.y),e.stroke(),e.setLineDash([]),t(o.x,o.y,o.w,o.h,"TRAEFIK","REVERSE PROXY · JWT",!0),s(y,M);for(const v of l)t(v.x,n,a,i,v.title,v.sub,v.accent),s(v.x+a/2,n);t(u.x,u.y,u.w,u.h,"RABBITMQ","AMQP EVENT BROKER",!0),t(m.x,m.y,m.w,m.h,"POSTGRES","RELATIONAL STORE",!1),s(u.x+u.w*.45,u.y),s(m.x+m.w*.55,m.y),e.font=`500 10px ${qe}`,e.fillStyle=G.softVioletGlow,e.fillText("HTTP ROUTE",y+10,C.y+132),e.fillStyle=G.silverLavender,e.fillText("QUEUE",l[3].x+a/2-2,b-7),e.fillText("SQL",m.x+m.w*.55+10,g+14),e.restore()}function jc(e){e.save(),e.beginPath(),e.rect(C.x+1,C.y+1,C.w-2,C.h-2),e.clip();const t=C.x+24,s=C.y+44,o=C.w-48,n=166;e.font=`500 11px ${qe}`,e.fillStyle=G.silverLavender,e.fillText("CARDIAC TELEMETRY // ECG + SPO2",t,C.y+28),e.textAlign="right",e.fillStyle=G.softVioletGlow,e.fillText("ILLUSTRATIVE",t+o,C.y+28),e.textAlign="left",e.fillStyle="rgba(11, 11, 23, 0.72)",e.fillRect(t,s,o,n),e.strokeStyle="rgba(157, 154, 181, 0.32)",e.lineWidth=1,e.strokeRect(t+.5,s+.5,o-1,n-1),e.strokeStyle=G.gridLine;for(let m=t+36;m<t+o;m+=36)e.beginPath(),e.moveTo(m+.5,s),e.lineTo(m+.5,s+n),e.stroke();for(let m=s+33;m<s+n;m+=33)e.beginPath(),e.moveTo(t,m+.5),e.lineTo(t+o,m+.5),e.stroke();const a=s+72;e.beginPath();const i=260;for(let m=0;m<=i;m++){const f=m/i,y=t+8+f*(o-16),M=f*4.4%1;let b=0;if(M>.12&&M<.22)b=-8*Math.sin((M-.12)/.1*Math.PI);else if(M>=.27&&M<.31)b=10*((M-.27)/.04);else if(M>=.31&&M<.35){const v=(M-.31)/.04;b=10-62*(v<.5?v*2:(1-v)*2)}else if(M>=.35&&M<.4){const v=(M-.35)/.05;b=16*Math.sin(v*Math.PI)}else M>=.5&&M<.68&&(b=-14*Math.sin((M-.5)/.18*Math.PI));const g=a+b;m===0?e.moveTo(y,g):e.lineTo(y,g)}e.strokeStyle="rgba(155, 135, 245, 0.46)",e.lineWidth=4,e.stroke(),e.strokeStyle=G.coolMistPearl,e.lineWidth=1.6,e.stroke();const r=s+132;e.beginPath();for(let m=0;m<=i;m++){const f=m/i,y=t+8+f*(o-16),M=(f*4.4+.85)%1,b=(M-.24)/.11,g=(M-.48)/.14,v=Math.exp(-(b*b))*20+Math.exp(-(g*g))*8,w=r-v;m===0?e.moveTo(y,w):e.lineTo(y,w)}e.strokeStyle=G.electricIris,e.lineWidth=1.35,e.stroke();const p=C.y+236;e.strokeStyle=G.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(t,p),e.lineTo(t+o,p),e.stroke(),e.font=`500 11px ${qe}`,e.fillStyle=G.silverLavender,e.fillText("LIME FEATURE ATTRIBUTION // XGBOOST",t,p+26),e.textAlign="right",e.fillStyle=G.softVioletGlow,e.fillText("ONE TEST CASE",t+o,p+26),e.textAlign="left";const l=C.x+336,d=760,h=p+56,c=34;e.strokeStyle="rgba(196, 181, 253, 0.46)",e.beginPath(),e.moveTo(l+.5,p+40),e.lineTo(l+.5,h+c*5+22),e.stroke(),e.font=`500 10px ${qe}`,e.fillStyle="rgba(157, 154, 181, 0.82)",e.textAlign="center",e.fillText("0.00",l,h+c*5+36),e.fillText("-0.1",l-d*.1,h+c*5+36),e.fillText("+0.1",l+d*.1,h+c*5+36),e.textAlign="left",[{label:"MIN O2 SATURATION",weight:.124},{label:"MAX HEART RATE",weight:-.088},{label:"MEAN TEMPERATURE",weight:-.073},{label:"MEAN HEART RATE",weight:-.0546},{label:"MAX DIASTOLIC BP",weight:.05},{label:"MIN TEMPERATURE",weight:-.043}].forEach((m,f)=>{const y=h+f*c;e.strokeStyle="rgba(157, 154, 181, 0.19)",e.beginPath(),e.moveTo(t,y+7),e.lineTo(t+o,y+7),e.stroke(),e.font=`500 11px ${qe}`,e.fillStyle=G.coolMistPearl,e.textAlign="left",e.fillText(m.label,t,y+11);const M=Math.abs(m.weight)*d,b=12,g=m.weight>=0?l:l-M;e.fillStyle=m.weight>=0?"rgba(155, 135, 245, 0.36)":"rgba(110, 86, 207, 0.32)",e.fillRect(g,y+1,M,b),e.strokeStyle=m.weight>=0?G.softVioletGlow:G.smokedAmethyst,e.lineWidth=1.2,e.strokeRect(g+.5,y+1.5,M-1,b-1);const v=`${m.weight>=0?"+":""}${m.weight.toFixed(2)}`;e.font=`500 11px ${qe}`,e.fillStyle=m.weight>=0?G.softVioletGlow:G.silverLavender,m.weight>=0?(e.textAlign="left",e.fillText(v,g+M+8,y+11)):(e.textAlign="right",e.fillText(v,g-8,y+11))}),e.restore()}function Pn(e,t,s){if(e.children!==null){for(const r of e.children)if(t.x>=r.x&&t.x<=r.x+r.w&&t.y>=r.y&&t.y<=r.y+r.h){Pn(r,t,s);return}return}if(e.point===null||e.depth>=s){e.point=t;return}const o=e.w/2,n=e.h/2,a=e.depth+1;e.children=[{x:e.x,y:e.y,w:o,h:n,depth:a,point:null,children:null},{x:e.x+o,y:e.y,w:o,h:n,depth:a,point:null,children:null},{x:e.x,y:e.y+n,w:o,h:n,depth:a,point:null,children:null},{x:e.x+o,y:e.y+n,w:o,h:n,depth:a,point:null,children:null}];const i=e.point;e.point=null,Pn(e,i,s),Pn(e,t,s)}function Qc(e){e.save(),e.beginPath(),e.rect(C.x+1,C.y+1,C.w-2,C.h-2),e.clip(),e.font=`500 11px ${qe}`,e.fillStyle=G.silverLavender,e.fillText("POINT QUADTREE SPATIAL PARTITION",C.x+24,C.y+28),e.textAlign="right",e.fillStyle=G.softVioletGlow,e.fillText("RADIUS SEARCH",C.x+C.w-24,C.y+28),e.textAlign="left";const t=420,s=C.x+(C.w-t)/2,o=C.y+48;e.fillStyle="rgba(11, 11, 23, 0.78)",e.fillRect(s,o,t,t),e.strokeStyle="rgba(196, 181, 253, 0.52)",e.lineWidth=1.2,e.strokeRect(s+.5,o+.5,t-1,t-1);const n=[[.14,.18],[.24,.32],[.39,.21],[.72,.16],[.85,.28],[.64,.34],[.17,.61],[.31,.74],[.19,.84],[.81,.79],[.69,.86],[.88,.62],[.44,.43],[.49,.51],[.54,.47],[.58,.55],[.47,.61],[.61,.46],[.52,.64],[.38,.53],[.66,.59],[.42,.57]],a={x:s,y:o,w:t,h:t,depth:0,point:null,children:null},i=n.map(([u,m])=>({x:s+u*t,y:o+m*t}));for(const u of i)Pn(a,u,5);const r=u=>{if(!u.children)return;const m=u.x+u.w/2,f=u.y+u.h/2,y=Math.max(.24,.58-u.depth*.08);e.strokeStyle=`rgba(196, 181, 253, ${y.toFixed(2)})`,e.lineWidth=u.depth===0?1.2:1,e.beginPath(),e.moveTo(m,u.y),e.lineTo(m,u.y+u.h),e.moveTo(u.x,f),e.lineTo(u.x+u.w,f),e.stroke();for(const M of u.children)r(M)};r(a);const p=s+.51*t,l=o+.53*t,d=.175*t,h=e.createRadialGradient(p,l,6,p,l,d);h.addColorStop(0,"rgba(155, 135, 245, 0.22)"),h.addColorStop(1,"rgba(110, 86, 207, 0.05)"),e.fillStyle=h,e.beginPath(),e.arc(p,l,d,0,Math.PI*2),e.fill(),e.strokeStyle=G.softVioletGlow,e.lineWidth=1.4,e.setLineDash([5,4]),e.beginPath(),e.arc(p,l,d,0,Math.PI*2),e.stroke(),e.setLineDash([]);let c=0;for(const u of i)Math.hypot(u.x-p,u.y-l)<=d?(c++,e.strokeStyle="rgba(236, 234, 244, 0.46)",e.lineWidth=1,e.beginPath(),e.moveTo(p,l),e.lineTo(u.x,u.y),e.stroke(),e.strokeStyle=G.electricIris,e.lineWidth=1.3,e.beginPath(),e.arc(u.x,u.y,6,0,Math.PI*2),e.stroke(),e.fillStyle=G.coolMistPearl,e.beginPath(),e.arc(u.x,u.y,3,0,Math.PI*2),e.fill()):(e.fillStyle="rgba(157, 154, 181, 0.78)",e.beginPath(),e.arc(u.x,u.y,3,0,Math.PI*2),e.fill());e.strokeStyle=G.coolMistPearl,e.lineWidth=1.5,e.beginPath(),e.moveTo(p-7,l),e.lineTo(p+7,l),e.moveTo(p,l-7),e.lineTo(p,l+7),e.stroke(),e.font=`500 11px ${qe}`,e.fillStyle=G.softVioletGlow,e.fillText(`POINTS IN RADIUS: ${c}`,s,o+t+28),e.restore()}function Kc(e){e.save(),e.beginPath(),e.rect(C.x+1,C.y+1,C.w-2,C.h-2),e.clip(),e.font=`500 11px ${qe}`,e.fillStyle=G.silverLavender,e.fillText("64-BIT SIMD MMX DATAPATH // 4×16-BIT LANES",C.x+22,C.y+28);const t=4,s=104,o=18,n=t*s+(t-1)*o,a=C.x+(C.w-n)/2,i=C.y+48,r=34;e.fillStyle="rgba(14, 15, 31, 0.9)",e.fillRect(a,i,n,r),e.strokeStyle="rgba(196, 181, 253, 0.56)",e.lineWidth=1.2,e.strokeRect(a+.5,i+.5,n-1,r-1);const p=C.y+102;e.fillRect(a,p,n,r),e.strokeRect(a+.5,p+.5,n-1,r-1);const l=["[63:48]","[47:32]","[31:16]","[15:00]"],d=C.y+172,h=44,c=C.y+248;e.fillStyle="rgba(24, 20, 44, 0.94)",e.fillRect(a,c,n,r),e.strokeStyle=G.electricIris,e.lineWidth=1.4,e.strokeRect(a+.5,c+.5,n-1,r-1);for(let P=0;P<t;P++){const x=a+P*(s+o),E=x+s/2;if(P>0){const B=x-o/2;e.strokeStyle="rgba(157, 154, 181, 0.38)",e.lineWidth=1,e.beginPath(),e.moveTo(B,i),e.lineTo(B,i+r),e.moveTo(B,p),e.lineTo(B,p+r),e.moveTo(B,c),e.lineTo(B,c+r),e.stroke()}e.font=`500 10px ${qe}`,e.fillStyle=G.coolMistPearl,e.textAlign="center",e.fillText(`A${3-P} ${l[P]}`,E,i+21),e.fillText(`B${3-P} ${l[P]}`,E,p+21),e.fillStyle=G.softVioletGlow,e.fillText(`OUT${3-P}`,E,c+21),e.strokeStyle="rgba(196, 181, 253, 0.54)",e.lineWidth=1.1,e.beginPath(),e.moveTo(E-18,i+r),e.lineTo(E-18,d),e.moveTo(E+18,p+r),e.lineTo(E+18,d),e.moveTo(E,d+h),e.lineTo(E,c),e.stroke(),e.fillStyle="rgba(14, 15, 31, 0.96)",e.beginPath(),e.moveTo(x+4,d),e.lineTo(x+s-4,d),e.lineTo(x+s-14,d+h),e.lineTo(x+14,d+h),e.closePath(),e.fill(),e.strokeStyle=G.electricIris,e.lineWidth=1.3,e.stroke(),e.font=`600 11px ${qe}`,e.fillStyle=G.coolMistPearl,e.fillText(`ALU ${3-P}`,E,d+20),e.font=`500 9px ${qe}`,e.fillStyle=G.silverLavender,e.fillText("PADDW",E,d+34)}e.textAlign="left";const u=C.y+312;e.strokeStyle=G.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(C.x+22,u),e.lineTo(C.x+C.w-22,u),e.stroke(),e.font=`500 11px ${qe}`,e.fillStyle=G.silverLavender,e.fillText("TIMING AT 100 MHZ // ILLUSTRATIVE",C.x+22,u+24);const m=C.x+22,f=C.x+114,y=C.w-138,M=6,b=y/M;e.strokeStyle="rgba(157, 154, 181, 0.26)",e.setLineDash([3,3]);for(let P=0;P<=M;P++){const x=f+P*b;e.beginPath(),e.moveTo(x,u+40),e.lineTo(x,u+190),e.stroke()}e.setLineDash([]);const g=u+58;e.font=`500 11px ${qe}`,e.fillStyle=G.silverLavender,e.fillText("CLK",m,g+4),e.strokeStyle=G.silverLavender,e.lineWidth=1.2,e.beginPath();for(let P=0;P<M;P++){const x=f+P*b,E=x+b*.5,B=x+b;P===0&&e.moveTo(x,g+10),e.lineTo(x,g-10),e.lineTo(E,g-10),e.lineTo(E,g+10),e.lineTo(B,g+10)}e.stroke();const v=u+100;e.fillStyle=G.softVioletGlow,e.fillText("SIMD_EN",m,v+4),e.strokeStyle=G.electricIris,e.lineWidth=1.4,e.beginPath(),e.moveTo(f,v+10),e.lineTo(f+b,v+10),e.lineTo(f+b,v-10),e.lineTo(f+b*5,v-10),e.lineTo(f+b*5,v+10),e.lineTo(f+y,v+10),e.stroke();const w=u+142;e.fillStyle=G.silverLavender,e.fillText("VALID",m,w+4),e.strokeStyle=G.softVioletGlow,e.lineWidth=1.3,e.beginPath(),e.moveTo(f,w+10),e.lineTo(f+b*2,w+10),e.lineTo(f+b*2,w-10),e.lineTo(f+b*5.4,w-10),e.lineTo(f+b*5.4,w+10),e.lineTo(f+y,w+10),e.stroke();const S=u+182;e.fillStyle=G.coolMistPearl,e.fillText("DATA64",m,S+4);const T=["IDLE","0x4A10","0x8F2C","0xC4B5","0xECEA","SYNC"];e.strokeStyle=G.coolMistPearl,e.lineWidth=1.25;for(let P=0;P<M;P++){const x=f+P*b,E=x+b,B=5;e.beginPath(),e.moveTo(x,S),e.lineTo(x+B,S-11),e.lineTo(E-B,S-11),e.lineTo(E,S),e.lineTo(E-B,S+11),e.lineTo(x+B,S+11),e.closePath(),e.fillStyle=P>=1&&P<=4?"rgba(155, 135, 245, 0.14)":"rgba(14, 15, 31, 0.6)",e.fill(),e.stroke(),e.font=`500 9px ${qe}`,e.fillStyle=G.coolMistPearl,e.textAlign="center",e.fillText(T[P],(x+E)/2,S+3)}e.textAlign="left",e.restore()}function Jc(e){e.save(),e.beginPath(),e.rect(C.x+1,C.y+1,C.w-2,C.h-2),e.clip(),e.font=`500 11px ${qe}`,e.fillStyle=G.silverLavender,e.fillText("RACE TRACK // ILLUSTRATIVE",C.x+22,C.y+28);const t=C.y+56,s=C.x+C.w*.5,o=C.y+286;e.strokeStyle="rgba(157, 154, 181, 0.24)",e.lineWidth=1;for(let g=-6;g<=6;g++)e.beginPath(),e.moveTo(s+g*24,t),e.lineTo(s+g*84,o),e.stroke();for(let g=0;g<=6;g++){const v=Math.pow(g/6,1.7),w=t+v*(o-t);e.beginPath(),e.moveTo(C.x+20,w),e.lineTo(C.x+C.w-20,w),e.stroke()}const n=120,a=[],i=[],r=[];for(let g=0;g<=n;g++){const v=g/n*Math.PI*2,w=1+.24*Math.cos(v*2)-.16*Math.sin(v*3)+.1*Math.cos(v*4+.6),S=Math.cos(v)*w*185,T=Math.sin(v)*w*145,P=Math.sin(v*2+.5)*18,x=.01,E=1+.24*Math.cos((v+x)*2)-.16*Math.sin((v+x)*3)+.1*Math.cos((v+x)*4+.6),B=Math.cos(v+x)*E*185-S,_=Math.sin(v+x)*E*145-T,R=Math.hypot(B,_)||1,V=-_/R,O=B/R,te=(de,F,ye)=>{const Y=F*.54-ye*.84,Q=390/(F*.84+ye*.54+460);return[s+de*Q,C.y+178+Y*Q*.85]},X=17;r.push(te(S,P,T)),a.push(te(S-V*X,P,T-O*X)),i.push(te(S+V*X,P,T+O*X))}e.strokeStyle="rgba(110, 86, 207, 0.66)",e.lineWidth=1;for(let g=0;g<n;g+=3)e.beginPath(),e.moveTo(a[g][0],a[g][1]),e.lineTo(i[g][0],i[g][1]),e.stroke();const p=(g,v,w,S=!1)=>{e.beginPath(),e.moveTo(g[0][0],g[0][1]);for(let T=1;T<g.length;T++)e.lineTo(g[T][0],g[T][1]);e.strokeStyle=v,e.lineWidth=w,S&&e.setLineDash([4,4]),e.stroke(),e.setLineDash([])};p(i,G.coolMistPearl,1.5),p(a,G.electricIris,1.3),p(r,"rgba(196, 181, 253, 0.56)",1,!0);const l=r[18];e.fillStyle=G.coolMistPearl,e.beginPath(),e.arc(l[0],l[1],3.5,0,Math.PI*2),e.fill(),e.font=`500 10px ${qe}`,e.fillStyle=G.softVioletGlow;const d=C.y+306;e.strokeStyle=G.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(C.x+22,d),e.lineTo(C.x+C.w-22,d),e.stroke(),e.font=`500 11px ${qe}`,e.fillStyle=G.silverLavender,e.fillText("CAR // ILLUSTRATIVE",C.x+22,d+24);const h=C.x+30,c=d+38,u=C.w-60,m=152;e.fillStyle="rgba(11, 11, 23, 0.72)",e.fillRect(h,c,u,m),e.strokeStyle="rgba(157, 154, 181, 0.30)",e.strokeRect(h+.5,c+.5,u-1,m-1),e.strokeStyle=G.gridLine;for(let g=h+32;g<h+u;g+=32)e.beginPath(),e.moveTo(g+.5,c),e.lineTo(g+.5,c+m),e.stroke();for(let g=c+25;g<c+m;g+=25)e.beginPath(),e.moveTo(h,g+.5),e.lineTo(h+u,g+.5),e.stroke();const f=c+118,y=h+66;e.strokeStyle=G.coolMistPearl,e.lineWidth=1.6,e.beginPath(),e.moveTo(y+10,f-6),e.lineTo(y+72,f-14),e.lineTo(y+148,f-28),e.lineTo(y+178,f-46),e.lineTo(y+216,f-48),e.lineTo(y+306,f-28),e.lineTo(y+332,f-52),e.lineTo(y+354,f-52),e.lineTo(y+346,f-10),e.lineTo(y+10,f-6),e.stroke();const M=[{cx:y+78,cy:f-18,r:22},{cx:y+294,cy:f-20,r:24}];for(const g of M)e.fillStyle="rgba(11, 11, 23, 0.9)",e.beginPath(),e.arc(g.cx,g.cy,g.r,0,Math.PI*2),e.fill(),e.strokeStyle=G.softVioletGlow,e.lineWidth=1.4,e.stroke(),e.strokeStyle="rgba(157, 154, 181, 0.56)",e.lineWidth=1,e.beginPath(),e.arc(g.cx,g.cy,g.r*.48,0,Math.PI*2),e.stroke();[0,14,28].forEach((g,v)=>{const w=f-34-g;e.strokeStyle=v===0?G.electricIris:"rgba(196, 181, 253, 0.54)",e.lineWidth=v===0?1.3:1,e.beginPath(),e.moveTo(h+14,w+18),e.bezierCurveTo(y+84,w+12,y+178,w-26+g*.25,h+u-14,w-14),e.stroke()}),e.restore()}const eh=[{id:"oct-3d-drusen",index:"01",title:"OCT 3D DRUSEN",subtitle:"RESUNET · DINOV3 · RPE",metaLeft:"3D VOLUMETRIC SEGMENTATION",metaRight:"MACULAR OCT · RPE LAYER",drawDiagram:$c},{id:"energy-management-system",index:"02",title:"ENERGY SYSTEM",subtitle:"FASTAPI · RABBITMQ · PHI-3",metaLeft:"DISTRIBUTED MICROSERVICES",metaRight:"TRAEFIK · AMQP · POSTGRES",drawDiagram:Zc},{id:"icu-los-predictor",index:"03",title:"ICU PREDICTOR",subtitle:"MIMIC-III · XGBOOST · LIME",metaLeft:"CLINICAL LOS REGRESSION",metaRight:"MIMIC-III · LIME XAI",drawDiagram:jc},{id:"ride-sharing-app",index:"04",title:"RIDE SHARING",subtitle:"QUADTREE · SPRING · VAADIN",metaLeft:"SPATIAL PROXIMITY INDEX",metaRight:"SPRING BOOT · VAADIN UI",drawDiagram:Qc},{id:"fpga-mmx-embedded",index:"05",title:"SILICON & EMBEDDED",subtitle:"VHDL MMX · MIPS · C++",metaLeft:"64-BIT SIMD VHDL CORE",metaRight:"FPGA · MIPS · C++",drawDiagram:Kc},{id:"tropical-grandprix",index:"06",title:"GRAND PRIX 3D",subtitle:"C++ · OPENGL · BLENDER",metaLeft:"REAL-TIME 3D RENDERER",metaRight:"C++ · OPENGL · SHADERS",drawDiagram:Jc}],mr=512/Vr;function th(e){if(e.resolutionScale!==void 0&&Number.isFinite(e.resolutionScale))return Math.max(.5,Math.min(1,e.resolutionScale));if(e.isMobile!==void 0)return e.isMobile?mr:1;if(typeof window<"u"){const t=window.innerWidth<768,s=typeof navigator<"u"&&navigator.maxTouchPoints>0&&(window.devicePixelRatio||1)<=1.5;if(t||s)return mr}return 1}function oh(e=4){return Number.isFinite(e)?Math.max(1,Math.min(4,Math.floor(e))):4}function sh(e,t={}){const s=th(t),o=oh(t.maxAnisotropy),n=document.createElement("canvas");n.width=Math.round(Vr*s),n.height=Math.round(Vc*s);const a=n.getContext("2d");if(!a)throw new Error(`Unable to acquire 2D context for gallery plate "${e.id}"`);const i=n.width/_t,r=n.height/Zt;a.scale(i,r),Yc(a,e),e.drawDiagram(a);const p=new qo(n);p.colorSpace=hs,p.anisotropy=o,p.minFilter=kn,p.magFilter=Zo,p.needsUpdate=!0;const l=p.dispose.bind(p);return p.dispose=()=>{l(),n.width=0,n.height=0},p}function nh(e={}){const t={};for(const s of eh)t[s.id]=sh(s,e);return t}function ah(e=4){return Number.isFinite(e)?Math.max(1,Math.min(4,Math.floor(e))):4}function Hr(e){let t=e>>>0;return()=>{t=t+1831565813|0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function rh(e,t){const s=document.createElement("canvas");s.width=e,s.height=t;const o=s.getContext("2d");if(!o)throw new Error("Unable to acquire 2D canvas context for procedural PBR texture");return{canvas:s,ctx:o}}function ha(e,t,s,{wrapS:o,wrapT:n,anisotropy:a=4,colorSpace:i=us}){const r=new Sr(e,t,s,Tr,Ir);return r.wrapS=o,r.wrapT=n,r.anisotropy=a,r.colorSpace=i,r.minFilter=kn,r.magFilter=Zo,r.generateMipmaps=!0,r.flipY=!1,r.unpackAlignment=4,r.needsUpdate=!0,r}function ih(e,{wrapS:t,wrapT:s,anisotropy:o=4,colorSpace:n=us}){const a=new qo(e);a.wrapS=t,a.wrapT=s,a.anisotropy=o,a.colorSpace=n,a.minFilter=kn,a.magFilter=Zo,a.generateMipmaps=!0,a.needsUpdate=!0;const i=a.dispose.bind(a);return a.dispose=()=>{i(),e.width=0,e.height=0},a}function Ks(e){return e<=0?0:e>=255?255:e|0}function lh(e,t,s){const o=Math.max(0,Math.min(1,(s-e)/(t-e)));return o*o*(3-2*o)}function fr(e,t,s,o){const n=t-1,a=s*2+1;let i=new Float32Array(e),r=new Float32Array(t);for(let p=0;p<o;p++){for(let d=0;d<t;d++){let h=0;for(let c=-s;c<=s;c++)h+=i[d+c&n];r[d]=h/a}const l=i;i=r,r=l}return i}function ch(e){const t=Hr(5351169),s=e-1,o=6,n=new Float32Array(o*e),a=new Float32Array(e);for(let c=0;c<o;c++){for(let b=0;b<e;b++)a[b]=t()*2-1;const u=fr(a,e,9,3),m=c*e,f=t()*Math.PI*2,y=t()*Math.PI*2,M=t()*Math.PI*2;for(let b=0;b<e;b++){const g=2*Math.PI*b/e,v=.45*Math.sin(g*1+f)+.32*Math.sin(g*2+y)+.23*Math.sin(g*4+M);n[m+b]=u[b]*1.15+v*.45}}const i=new Float32Array(e);for(let c=0;c<e;c++)i[c]=t()*2-1;const r=fr(i,e,4,3),p=new Float32Array(e),l=[{freq:3,amp:.34,phase:.4},{freq:7,amp:.24,phase:1.9},{freq:13,amp:.16,phase:3.1},{freq:21,amp:.11,phase:.8},{freq:31,amp:.07,phase:2.5}];for(let c=0;c<e;c++){const u=2*Math.PI*c/e;let m=0;for(const f of l)m+=f.amp*Math.sin(u*f.freq+f.phase);p[c]=m*.72+r[c]*.85}const d=new Int32Array(o);for(let c=0;c<o;c++)d[c]=(t()*e|0)&s;const h=new Float32Array(e*e);for(let c=0;c<e;c++){const u=c*e,m=2*Math.PI*c/e,f=p[c],y=.5+.5*Math.sin(m*2+.3),M=.5+.5*Math.cos(m*3+1.4),b=.5+.5*Math.sin(m*5+2.6),g=.5+.5*Math.cos(m*8+.9),v=.5+.5*Math.sin(m*11+4.1),w=.5+.5*Math.cos(m*15+2.2),S=1/(y+M+b+g+v+w),T=d[0],P=d[1],x=d[2],E=d[3],B=d[4],_=d[5];for(let R=0;R<e;R++){const V=(y*n[0*e+(R+T&s)]+M*n[1*e+(R+P&s)]+b*n[2*e+(R+x&s)]+g*n[3*e+(R+E&s)]+v*n[4*e+(R+B&s)]+w*n[5*e+(R+_&s)])*S;h[u+R]=f*.68+V*.32}}return h}function hh(e,t,s){const o=new Uint8Array(t*t*4),n=t-1,a=.08,i=.36;for(let r=0;r<t;r++){const p=r*t,l=(r-1&n)*t,d=(r+1&n)*t,h=(t-1-r)*t;for(let c=0;c<t;c++){const u=c-1&n,m=c+1&n,f=(e[p+m]-e[p+u])*a,y=(e[d+c]-e[l+c])*i,M=1/Math.sqrt(f*f+y*y+1),b=-f*M,g=-y*M,v=M,w=(h+c)*4;o[w]=Ks(128+b*127),o[w+1]=Ks(128+g*127),o[w+2]=Ks(128+v*127),o[w+3]=255}}return ha(o,t,t,{wrapS:cs,wrapT:cs,anisotropy:s,colorSpace:us})}function uh(e,t,s){const n=new Uint8Array(262144),a=t-1,i=.68,r=.32;for(let p=0;p<256;p++){const l=p*2&a,d=l+1&a,h=l*t,c=d*t,m=(.5+.5*Math.sin(2*Math.PI*2*p/256+.8)-.5)*.2,f=(255-p)*256;for(let y=0;y<256;y++){const M=y*2&a,b=M+1&a,g=(e[h+M]+e[h+b]+e[c+M]+e[c+b])*.25,v=Math.max(0,Math.min(1,.5+g*.35+m)),w=Ks((i+v*r)*255),S=(f+y)*4;n[S]=w,n[S+1]=w,n[S+2]=w,n[S+3]=255}}return ha(n,256,256,{wrapS:cs,wrapT:cs,anisotropy:s,colorSpace:us})}function ph(e=512,t=4){const{canvas:s,ctx:o}=rh(e,e),n=Hr(12667905);o.fillStyle="rgb(10, 10, 10)",o.fillRect(0,0,e,e),o.strokeStyle="rgb(22, 22, 22)",o.lineWidth=1,o.beginPath();for(let h=0;h<e;h+=32)o.moveTo(h+.5,0),o.lineTo(h+.5,e),o.moveTo(0,h+.5),o.lineTo(e,h+.5);o.stroke();const a=(h,c,u,m,f)=>{for(let y=-e;y<=e;y+=e)if(!(m+y<0||c+y>e))for(let M=-e;M<=e;M+=e)u+M<0||h+M>e||f(M,y)},i=[{x:24,y:24,w:120,h:96,c:16},{x:296,y:40,w:168,h:112,c:20},{x:56,y:280,w:156,h:140,c:18},{x:320,y:312,w:144,h:132,c:16}];o.fillStyle="rgb(30, 30, 30)",o.strokeStyle="rgb(76, 76, 76)",o.lineWidth=1.35;for(const h of i)o.beginPath(),o.moveTo(h.x+h.c,h.y),o.lineTo(h.x+h.w,h.y),o.lineTo(h.x+h.w,h.y+h.h-h.c),o.lineTo(h.x+h.w-h.c,h.y+h.h),o.lineTo(h.x,h.y+h.h),o.lineTo(h.x,h.y+h.c),o.closePath(),o.fill(),o.stroke();const r=(h,c,u,m,f)=>{o.strokeStyle=`rgb(${f}, ${f}, ${f})`,o.lineWidth=m,o.lineJoin="miter",o.lineCap="square";let y=1/0,M=1/0,b=-1/0,g=-1/0;for(let S=0;S<h.length;S++){const[T,P]=h[S];T<y&&(y=T),P<M&&(M=P),T>b&&(b=T),P>g&&(g=P)}const v=(c-1)*u/2,w=(S,T)=>{a(S-4,T-4,S+4,T+4,(P,x)=>{o.fillStyle="rgb(236, 236, 236)",o.beginPath(),o.arc(S+P,T+x,3.6,0,Math.PI*2),o.fill(),o.fillStyle="rgb(6, 6, 6)",o.beginPath(),o.arc(S+P,T+x,1.5,0,Math.PI*2),o.fill()})};for(let S=0;S<c;S++){const T=S*u-v,P=m;a(y+T-P,M+T-P,b+T+P,g+T+P,(R,V)=>{o.beginPath();for(let O=0;O<h.length;O++){const[te,X]=h[O],de=te+T+R,F=X+T+V;O===0?o.moveTo(de,F):o.lineTo(de,F)}o.stroke()});const[x,E]=h[0],[B,_]=h[h.length-1];w(x+T,E+T),w(B+T,_+T)}};r([[48,80],[160,80],[208,128],[208,240],[256,288],[384,288]],5,6,2.1,224),r([[80,448],[80,336],[128,288],[128,192],[176,144],[304,144]],4,5.5,1.8,198),r([[368,48],[368,144],[416,192],[416,368],[368,416],[240,416]],4,5.5,1.75,206),r([[16,208],[96,208],[128,240],[128,256],[288,256],[336,208],[480,208]],3,5,1.5,178),r([[240,-32],[240,48],[272,80],[272,176]],3,5,1.4,172),r([[-32,384],[48,384],[80,352],[192,352],[224,384],[224,480]],3,5,1.4,172);const p=(h,c,u,m)=>{o.fillStyle="rgb(36, 36, 36)",o.fillRect(h-u,c-u,u*2,u*2),o.strokeStyle="rgb(118, 118, 118)",o.lineWidth=1.3,o.strokeRect(h-u,c-u,u*2,u*2);const f=u*.48;o.fillStyle="rgb(190, 190, 190)",o.fillRect(h-f,c-f,f*2,f*2),o.fillStyle="rgb(242, 242, 242)";const y=u*1.44,M=y/Math.max(1,m-1);for(let b=0;b<m;b++){const g=-y/2+b*M;o.fillRect(h+g-2.2,c-u-6,4.4,8),o.fillRect(h+g-2.2,c+u-2,4.4,8),o.fillRect(h-u-6,c+g-2.2,8,4.4),o.fillRect(h+u-2,c+g-2.2,8,4.4)}};p(104,80,26,6),p(384,384,30,7);const l=336,d=96;o.strokeStyle="rgb(94, 94, 94)",o.lineWidth=1.1,o.strokeRect(l-10,d-10,84,84);for(let h=0;h<6;h++)for(let c=0;c<6;c++){const u=l+c*12.5,m=d+h*12.5;o.fillStyle=(c+h)%3===0?"rgb(236, 236, 236)":"rgb(190, 190, 190)",o.beginPath(),o.arc(u,m,2.4,0,Math.PI*2),o.fill()}for(let h=0;h<42;h++){const c=16+(n()*30|0)*16,u=16+(n()*30|0)*16,m=2.8+n()*1.3;o.fillStyle="rgb(220, 220, 220)",o.beginPath(),o.arc(c,u,m,0,Math.PI*2),o.fill(),o.fillStyle="rgb(6, 6, 6)",o.beginPath(),o.arc(c,u,m*.42,0,Math.PI*2),o.fill()}return ih(s,{wrapS:cs,wrapT:cs,anisotropy:t,colorSpace:us})}function dh(e=64){const t=new Uint8Array(e*e*4),s=(e-1)/2,o=1/(e*.48),n=o*o;for(let a=0;a<e;a++){const i=a-s,r=i*i,p=a*e;for(let l=0;l<e;l++){const d=l-s,h=(d*d+r)*n;let c=0;if(h<1){const m=Math.sqrt(h),f=Math.exp(-h*18),y=Math.pow(1-m,2.4)*.65,M=1-lh(.84,1,m);c=Math.min(1,(f+y)*M)}const u=(p+l)*4;t[u]=255,t[u+1]=255,t[u+2]=255,t[u+3]=Ks(c*255)}}return ha(t,e,e,{wrapS:In,wrapT:In,anisotropy:1,colorSpace:hs})}function mh(e=4){const t=ah(e),s=512,o=ch(s);return{brushedNormal:hh(o,s,t),brushedRoughness:uh(o,s,t),circuitBump:ph(512,t),particle:dh(64)}}function fh(e=4){return Number.isFinite(e)?Math.max(1,Math.min(4,Math.floor(e))):4}function vh(e,t){e.initTexture(t.brushedNormal),e.initTexture(t.brushedRoughness),e.initTexture(t.circuitBump),e.initTexture(t.particle);for(const s of Object.values(t.panelTextures))e.initTexture(s)}function gh(e=4,t={}){const s=fh(e),o=mh(s),n={maxAnisotropy:s,isMobile:t.isMobile,resolutionScale:t.resolutionScale},a=nh(n),i={...o,panelTextures:a,dispose(){o.brushedNormal.dispose(),o.brushedRoughness.dispose(),o.circuitBump.dispose(),o.particle.dispose();for(const r of Object.values(a))r.dispose()}};return t.renderer&&vh(t.renderer,i),i}const yn=45,Mh=38,ws=.032,Qn=22;function Js(e){return e<0?0:e>1?1:e}function bs(e,t,s){const o=t-e;if(o===0)return s>=t?1:0;const n=Js((s-e)/o);return n*n*(3-2*n)}function na(e,t,s){const o=t-e;if(o===0)return s>=t?1:0;const n=Js((s-e)/o);return n*n*n*(n*(n*6-15)+10)}function Xe(e,t,s){return e+(t-e)*s}function vr(e,t,s,o){o.x=Xe(e.x,t.x,s),o.y=Xe(e.y,t.y,s),o.z=Xe(e.z,t.z,s),o.lookX=Xe(e.lookX,t.lookX,s),o.lookY=Xe(e.lookY,t.lookY,s),o.lookZ=Xe(e.lookZ,t.lookZ,s)}function wn(e,t,s,o,n){switch(e){case 0:{const a=na(.06,.21,t);o?(n.x=0,n.y=Xe(.15,.28,a)+Math.sin(s*.45)*.02,n.z=Xe(6.4,7.1,a)):(n.x=Xe(0,.2,a),n.y=Xe(.12,.22,a)+Math.sin(s*.45)*.025,n.z=Xe(6.85,7.45,a)),n.lookX=0,n.lookY=o?.08:.04,n.lookZ=0;return}case 1:{const a=bs(Ft[0],Ft[1],t);n.x=0,n.y=.05,n.z=o?Xe(8.4,8.1,a):Xe(7.25,7.05,a),n.lookX=0,n.lookY=o?.05:0,n.lookZ=0;return}case 2:{const a=bs(Ft[1],Ft[2],t);n.x=o?Xe(-.18,.18,a):Xe(-.42,.42,a),n.y=o?Xe(1.22,1.8,a):Xe(.92,1.68,a),n.z=o?Xe(6.8,6.3,a):Xe(5.95,5.45,a),n.lookX=o?0:.12,n.lookY=o?-.1:.06,n.lookZ=0;return}case 3:{const a=bs(Ft[2],Ft[3],t);n.x=o?Xe(.24,-.18,a):0,n.y=o?2.1:2.18,n.z=o?9.5:7.35,n.lookX=o?0:-.52,n.lookY=o?-.4:-.2,n.lookZ=0;return}case 4:{const a=bs(Ft[3],Ft[4],t);n.x=0,n.y=o?2.4:2.3,n.z=o?7.2:Xe(6.5,6.2,a),n.lookX=o?0:.14,n.lookY=o?.12:.02,n.lookZ=0;return}case 5:{const a=bs(Ft[4],Ft[5],t),i=Math.sin((1-a)*Math.PI*.5)*.45;n.x=i,n.y=Xe(-.12,.22,a),n.z=o?Xe(8.4,8.8,a):Xe(7.1,7.6,a),n.lookX=0,n.lookY=o?-.3:-.26,n.lookZ=0;return}default:{const a=bs(Ft[5],1,t);n.x=0,n.y=o?1.55:Xe(1.05,.62,a),n.z=o?7.5:Xe(6,5.4,a),n.lookX=0,n.lookY=o?-.35:-.02,n.lookZ=0;return}}}async function Kn(e){let t=performance.now();for(;;){const s=e.next();if(s.done)return s.value;performance.now()-t>24&&(await kt(),t=performance.now())}}function kt(){return new Promise(e=>{if(typeof document<"u"&&document.hidden){window.setTimeout(e,0);return}window.requestAnimationFrame(()=>e())})}class Ph{constructor(t,s={}){j(this,"canvas");j(this,"callbacks");j(this,"scene",new Cr);j(this,"camera",new Ci(42,1,.1,80));j(this,"raycaster",new Ii);j(this,"pointerNdc",new A);j(this,"hitScratch",[]);j(this,"pointer",{x:0,y:0,smoothX:0,smoothY:0,active:!1});j(this,"renderer",null);j(this,"renderTarget",null);j(this,"composer",null);j(this,"renderPass",null);j(this,"bloomPass",null);j(this,"transitionPostPass",null);j(this,"outputPass",null);j(this,"studioRig",null);j(this,"textures",null);j(this,"assemblies",[]);j(this,"sceneAssemblies",[]);j(this,"bridgeAssembly",null);j(this,"onlyChudsAssembly",null);j(this,"galleryAssembly",null);j(this,"capturedIsMobile",null);j(this,"interactiveMeshes",[]);j(this,"progress",0);j(this,"targetProgress",0);j(this,"progressVelocity",0);j(this,"scrollVelocity",0);j(this,"lastReportedProgress",-1);j(this,"lastReportedVelocity",-1);j(this,"elapsedTime",0);j(this,"lastTimestamp",0);j(this,"rafId",0);j(this,"paused",!1);j(this,"disposed",!1);j(this,"initialized",!1);j(this,"renderNeeded",!0);j(this,"isMobile",!1);j(this,"viewportWidth",0);j(this,"viewportHeight",0);j(this,"currentDpr",0);j(this,"canvasRect",null);j(this,"bloomEnabled",!0);j(this,"qualityTier",0);j(this,"currentFps",60);j(this,"frameDeltaRing",new Float64Array(yn));j(this,"frameRingIndex",0);j(this,"frameRingCount",0);j(this,"frameDeltaSum",0);j(this,"hoverRaycastPending",!1);j(this,"pointerHoveredIndex",-1);j(this,"pointerHoveredProjectId",null);j(this,"uiHoveredIndex",-1);j(this,"onlyChudsHoveredIndex",-1);j(this,"currentPose",{x:0,y:.12,z:6.85,lookX:0,lookY:.04,lookZ:0});j(this,"blendPoseScratch",{x:0,y:.12,z:6.85,lookX:0,lookY:.04,lookZ:0});j(this,"cameraLookCurrent",new z(0,0,0));j(this,"handlePointerLeave",()=>{this.hoverRaycastPending=!1,this.clearPointerHover()});j(this,"handleCanvasClick",t=>{var o,n;if(this.disposed||!this.galleryAssembly||this.progress<nn||this.progress>an)return;const s=this.pickGalleryPanelAtClient(t.clientX,t.clientY);s&&((n=(o=this.callbacks).onPanelSelect)==null||n.call(o,s.projectId))});this.canvas=t,this.callbacks=s,this.isMobile=typeof window<"u"&&window.innerWidth<768,this.camera.position.set(0,this.isMobile?.15:.12,this.isMobile?6.4:6.85),this.camera.lookAt(0,0,0)}async init(){var x,E,B,_,R,V,O,te,X,de;if(this.initialized||this.disposed)return;const t=Math.max(1,this.canvas.clientWidth||window.innerWidth),s=Math.max(1,this.canvas.clientHeight||window.innerHeight);this.isMobile=window.innerWidth<768;const o=this.computeTargetDpr();gr.enabled=!0;const n=new Ei({canvas:this.canvas,antialias:!1,powerPreference:"high-performance",alpha:!1});if(n.debug.checkShaderErrors=!1,n.outputColorSpace=hs,n.toneMapping=Mr,n.toneMappingExposure=1.12,n.setPixelRatio(o),n.setSize(t,s,!1),n.shadowMap.enabled=!1,this.renderer=n,(E=(x=this.callbacks).onLoadProgress)==null||E.call(x,15,"Renderer"),await kt(),this.disposed||(this.studioRig=Uc(n,this.scene),(_=(B=this.callbacks).onLoadProgress)==null||_.call(B,40,"Studio PMREM"),await kt(),this.disposed)||(this.textures=gh(),(V=(R=this.callbacks).onLoadProgress)==null||V.call(R,65,"Procedural PBR & Gallery Plates"),await kt(),this.disposed))return;const a=Ql(this.textures);if(await kt(),this.disposed)return;const i=il(this.textures);if(await kt(),this.disposed)return;const r=await Kn(Lr());await kt();const p=await Kn(Gr());if(await kt(),this.disposed)return;const l=y0(this.textures,{field:r,noise:p});if(await kt(),this.disposed)return;const d=Q0(this.textures);if(await kt(),this.disposed)return;const h=F0(this.textures);if(await kt(),this.disposed)return;const c=Il(this.textures);if(await kt(),this.disposed)return;const u=Gl(this.textures);if(await kt(),this.disposed)return;const m=kc(this.textures);this.onlyChudsAssembly=h,this.galleryAssembly=c,this.interactiveMeshes=c.getInteractiveMeshes(),this.sceneAssemblies=[a,i,l,d,h,c,u],this.bridgeAssembly=m,this.assemblies=[a,i,l,d,h,c,u,m];for(let F=0;F<this.assemblies.length;F++)this.scene.add(this.assemblies[F].group);const f=Math.max(1,Math.floor(t*o)),y=Math.max(1,Math.floor(s*o));let M;try{const F=n.getContext(),ye=n.capabilities.isWebGL2?n.extensions.has("EXT_color_buffer_float"):n.extensions.has("EXT_color_buffer_half_float"),oe=n.capabilities.isWebGL2&&Number(F.getParameter(F.MAX_SAMPLES))||0,ie=ye?As:Ir,Y=n.capabilities.isWebGL2&&!this.isMobile&&ye?Math.min(o>=1.5?2:4,oe):0,N=new Ys(f,y,{type:ie,samples:Y});M=new Ma(n,N),this.renderTarget=N}catch{this.renderTarget=null,M=new Ma(n)}const b=new Li(this.scene,this.camera),g=Math.max(1,Math.floor(f*.5)),v=Math.max(1,Math.floor(y*.5)),w=new Rs(new A(g,v),.24,.42,.88),S=w.setSize.bind(w);w.setSize=(F,ye)=>{const oe=Math.max(1,Math.floor(F*.5)),ie=Math.max(1,Math.floor(ye*.5));w.resolution.set(oe,ie),S(oe,ie)};const T=Fc(),P=new Di;if(M.addPass(b),M.addPass(w),M.addPass(T),M.addPass(P),this.composer=M,this.renderPass=b,this.bloomPass=w,this.transitionPostPass=T,this.outputPass=P,this.canvas.addEventListener("pointerleave",this.handlePointerLeave),this.canvas.addEventListener("click",this.handleCanvasClick),(te=(O=this.callbacks).onLoadProgress)==null||te.call(O,85,"3D Assemblies"),await kt(),!this.disposed&&(this.resize(),await Kn(m.captureKeyframeSteps(this.sceneAssemblies,this.isMobile)),await kt(),!this.disposed&&(this.capturedIsMobile=this.isMobile,await this.prewarmTexturesAndShaders(n),!this.disposed))){this.updateCamera(this.progress,this.isMobile),this.studioRig.updateAtmosphere(this.scene,this.progress,this.elapsedTime);for(let F=0;F<this.assemblies.length;F++)this.assemblies[F].update(this.progress,0,this.pointer,this.isMobile);this.renderNeeded=!0,this.renderFrame(),this.initialized=!0,(de=(X=this.callbacks).onLoadProgress)==null||de.call(X,100,"Ready"),this.paused||this.startLoop()}}setProgress(t){this.setTargetProgress(t,!0)}setTargetProgress(t,s=!1){var n,a;const o=Js(Number.isFinite(t)?t:0);if(this.targetProgress=o,s){const i=this.progress;this.progress=o,this.progressVelocity=0,this.scrollVelocity=0,this.renderNeeded=!0,this.syncHoverWindows(i,o),this.lastReportedProgress=this.progress,this.lastReportedVelocity=0,(a=(n=this.callbacks).onProgressUpdate)==null||a.call(n,this.progress,0);return}(Math.abs(o-this.progress)>1e-5||Math.abs(this.progressVelocity)>1e-4)&&(this.renderNeeded=!0)}setPointer(t,s,o){const n=Number.isFinite(t)?Math.max(-1,Math.min(1,t)):0,a=Number.isFinite(s)?Math.max(-1,Math.min(1,s)):0,i=n!==this.pointer.x||a!==this.pointer.y||o!==this.pointer.active;if(this.pointer.x=n,this.pointer.y=a,this.pointer.active=o,i&&(this.renderNeeded=!0),!o){this.hoverRaycastPending=!1,this.clearPointerHover();return}i&&this.progress>=nn&&this.progress<=an&&(this.hoverRaycastPending=!0)}setHoveredPanelFromUI(t){if(this.uiHoveredIndex=t,this.renderNeeded=!0,!this.galleryAssembly)return;const s=t>=0?t:this.pointerHoveredIndex;this.galleryAssembly.setHoveredIndex(s)}setHoveredOnlyChudsNode(t){this.onlyChudsHoveredIndex=t,this.renderNeeded=!0,this.onlyChudsAssembly&&this.onlyChudsAssembly.setHoveredNode(t)}resize(){if(this.disposed||!this.renderer)return;const t=Math.max(1,this.canvas.clientWidth||window.innerWidth),s=Math.max(1,this.canvas.clientHeight||window.innerHeight);this.isMobile=window.innerWidth<768;const o=this.computeTargetDpr();if(this.canvasRect=this.canvas.getBoundingClientRect(),!(t===this.viewportWidth&&s===this.viewportHeight&&o===this.currentDpr)){if(this.viewportWidth=t,this.viewportHeight=s,this.currentDpr=o,this.camera.aspect=t/s,this.camera.fov=this.isMobile?48:42,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(o),this.renderer.setSize(t,s,!1),this.composer&&(this.composer.setPixelRatio(o),this.composer.setSize(t,s)),this.initialized&&this.bridgeAssembly&&this.capturedIsMobile!==this.isMobile){this.bridgeAssembly.captureKeyframes(this.sceneAssemblies,this.isMobile);for(let n=0;n<this.assemblies.length;n++)this.assemblies[n].update(this.progress,this.elapsedTime,this.pointer,this.isMobile);this.capturedIsMobile=this.isMobile}this.renderNeeded=!0}}setPaused(t){var s,o;if(this.paused=t,t){this.rafId!==0&&(window.cancelAnimationFrame(this.rafId),this.rafId=0);const n=this.progress,a=this.progress!==this.targetProgress||this.progressVelocity!==0||this.scrollVelocity!==0;this.progress=this.targetProgress,this.progressVelocity=0,this.scrollVelocity=0,a&&(this.syncHoverWindows(n,this.progress),this.renderNeeded=!0,(Math.abs(this.progress-this.lastReportedProgress)>1e-6||Math.abs(this.scrollVelocity-this.lastReportedVelocity)>1e-4)&&(this.lastReportedProgress=this.progress,this.lastReportedVelocity=0,(o=(s=this.callbacks).onProgressUpdate)==null||o.call(s,this.progress,0)));return}this.initialized&&!this.disposed&&this.rafId===0&&(this.lastTimestamp=performance.now(),this.renderNeeded=!0,this.startLoop())}getFPS(){return this.currentFps}dispose(){var t,s,o,n,a,i,r,p,l;if(!this.disposed){this.disposed=!0,this.rafId!==0&&(window.cancelAnimationFrame(this.rafId),this.rafId=0),this.canvas.removeEventListener("pointerleave",this.handlePointerLeave),this.canvas.removeEventListener("click",this.handleCanvasClick),this.canvas.style.cursor="";for(let d=0;d<this.assemblies.length;d++)this.scene.remove(this.assemblies[d].group),this.assemblies[d].dispose();this.assemblies=[],this.sceneAssemblies=[],this.bridgeAssembly=null,this.onlyChudsAssembly=null,this.galleryAssembly=null,this.capturedIsMobile=null,this.interactiveMeshes=[],(t=this.studioRig)==null||t.dispose(),this.studioRig=null,(s=this.textures)==null||s.dispose(),this.textures=null,(o=this.renderPass)==null||o.dispose(),(n=this.bloomPass)==null||n.dispose(),(a=this.transitionPostPass)==null||a.dispose(),(i=this.outputPass)==null||i.dispose(),(r=this.renderTarget)==null||r.dispose(),(p=this.composer)==null||p.dispose(),this.renderPass=null,this.bloomPass=null,this.transitionPostPass=null,this.outputPass=null,this.renderTarget=null,this.composer=null,(l=this.renderer)==null||l.dispose(),this.renderer=null}}syncHoverWindows(t,s){var i;s>=nn&&s<=an?this.pointer.active&&t!==s&&(this.hoverRaycastPending=!0):(this.hoverRaycastPending=!1,this.clearPointerHover());const n=t>=fa&&t<=va,a=s>=fa&&s<=va;n&&!a&&this.onlyChudsHoveredIndex!==-1&&(this.onlyChudsHoveredIndex=-1,(i=this.onlyChudsAssembly)==null||i.setHoveredNode(-1))}computeTargetDpr(){if(this.qualityTier>=1)return 1;const t=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches,s=this.isMobile||t;return Math.min(window.devicePixelRatio||1,s?1.5:2)}async prewarmTexturesAndShaders(t){var o,n,a,i;if(this.textures){t.initTexture(this.textures.brushedNormal),t.initTexture(this.textures.brushedRoughness),t.initTexture(this.textures.circuitBump),t.initTexture(this.textures.particle);const r=Object.values(this.textures.panelTextures);for(let p=0;p<r.length;p++)t.initTexture(r[p])}const s=[];this.scene.traverse(r=>{s.push({node:r,visible:r.visible}),r.visible=!0});try{this.updateCamera(this.progress,this.isMobile),(o=this.studioRig)==null||o.updateAtmosphere(this.scene,this.progress,0);for(const{group:r}of this.assemblies)r.visible=!1;for(let r=0;r<this.assemblies.length;r++){const{group:p}=this.assemblies[r];p.visible=!0,t.setRenderTarget(((n=this.composer)==null?void 0:n.readBuffer)??null);const l=t.compileAsync(p,this.camera,this.scene);if(t.setRenderTarget(null),await l,await kt(),this.disposed||(this.transitionPostPass&&(this.transitionPostPass.enabled=r===this.assemblies.length-1),this.composer?this.composer.render():t.render(this.scene,this.camera),p.visible=!1,(i=(a=this.callbacks).onLoadProgress)==null||i.call(a,85+Math.round(14*(r+1)/this.assemblies.length),"Preparing scenes"),await kt(),this.disposed))return}}finally{this.transitionPostPass&&(this.transitionPostPass.enabled=!1);for(let r=0;r<s.length;r++)s[r].node.visible=s[r].visible;if(!this.disposed)for(let r=0;r<this.assemblies.length;r++)this.assemblies[r].update(this.progress,0,this.pointer,this.isMobile)}}startLoop(){this.lastTimestamp=performance.now();const t=s=>{if(this.disposed||this.paused){this.rafId=0;return}if(typeof document<"u"&&document.hidden){this.lastTimestamp=s,this.rafId=window.requestAnimationFrame(t);return}const o=Math.max(1,s-this.lastTimestamp);this.lastTimestamp=s;const n=Math.min(o/1e3,.05);this.elapsedTime+=n,this.recordPerformanceSample(o),this.stepSimulation(n),this.renderFrame(),this.rafId=window.requestAnimationFrame(t)};this.rafId=window.requestAnimationFrame(t)}resetQualityWindow(){this.frameRingIndex=0,this.frameRingCount=0,this.frameDeltaSum=0}recordPerformanceSample(t){var o;if(t>250)return;this.frameRingCount<yn?(this.frameDeltaRing[this.frameRingIndex]=t,this.frameDeltaSum+=t,this.frameRingCount++):(this.frameDeltaSum-=this.frameDeltaRing[this.frameRingIndex],this.frameDeltaRing[this.frameRingIndex]=t,this.frameDeltaSum+=t),this.frameRingIndex=(this.frameRingIndex+1)%yn;const s=this.frameDeltaSum/this.frameRingCount;if(this.currentFps=s>0?Math.min(144,Math.round(1e3/s)):60,this.frameRingCount>=yn&&s>Mh)if(this.qualityTier===0){this.qualityTier=1,this.currentDpr=1;const n=this.viewportWidth||Math.max(1,this.canvas.clientWidth||window.innerWidth),a=this.viewportHeight||Math.max(1,this.canvas.clientHeight||window.innerHeight);this.renderer&&(this.renderer.setPixelRatio(1),this.renderer.setSize(n,a,!1)),this.composer&&(this.composer.setPixelRatio(1),this.composer.setSize(n,a)),this.resetQualityWindow()}else this.qualityTier===1&&(this.qualityTier=2,this.bloomEnabled=!1,this.bloomPass&&(this.bloomPass.enabled=!1),this.transitionPostPass&&(this.transitionPostPass.enabled=!1),(o=this.bridgeAssembly)==null||o.setQualityTier(this.qualityTier),this.resetQualityWindow())}stepSimulation(t){var p,l,d,h;const s=this.progress,o=this.progress-this.targetProgress;if(Math.abs(o)<1e-5&&Math.abs(this.progressVelocity)<1e-4)this.progress=this.targetProgress,this.progressVelocity=0;else{const c=Math.exp(-Qn*t),u=(this.progressVelocity+Qn*o)*t;this.progressVelocity=(this.progressVelocity-Qn*u)*c,this.progress=Js(this.targetProgress+(o+u)*c)}this.scrollVelocity=Math.abs(this.progress-s)/Math.max(t,.001),this.progress!==s&&this.syncHoverWindows(s,this.progress),(Math.abs(this.progress-this.lastReportedProgress)>1e-6||Math.abs(this.scrollVelocity-this.lastReportedVelocity)>1e-4)&&(this.lastReportedProgress=this.progress,this.lastReportedVelocity=this.scrollVelocity,(l=(p=this.callbacks).onProgressUpdate)==null||l.call(p,this.progress,this.scrollVelocity));const n=1-Math.exp(-t*8.5),a=this.pointer.active?this.pointer.x:0,i=this.pointer.active?this.pointer.y:0;this.pointer.smoothX=Xe(this.pointer.smoothX,a,n),this.pointer.smoothY=Xe(this.pointer.smoothY,i,n),(d=this.studioRig)==null||d.updatePointer(this.pointer.smoothX,this.pointer.smoothY),(h=this.studioRig)==null||h.updateAtmosphere(this.scene,this.progress,this.elapsedTime),this.updateCamera(this.progress,this.isMobile);const r=Jn(this.progress);if(this.bloomPass&&this.bloomEnabled){const c=.24+r*.24;Math.abs(c-this.bloomPass.strength)>.001&&(this.bloomPass.strength=c)}if(this.transitionPostPass){const c=r>.002&&!this.paused&&this.bloomEnabled;this.transitionPostPass.enabled=c,c&&(this.transitionPostPass.uniforms.uEnergy.value=r,this.transitionPostPass.uniforms.uVelocity.value=this.scrollVelocity,this.transitionPostPass.uniforms.uTime.value=this.elapsedTime,this.transitionPostPass.uniforms.uAspect.value=this.camera.aspect)}for(let c=0;c<this.assemblies.length;c++)this.assemblies[c].update(this.progress,this.elapsedTime,this.pointer,this.isMobile);this.hoverRaycastPending&&(this.hoverRaycastPending=!1,this.updateHoverFromPointerNdc()),this.renderNeeded=!0}renderFrame(){!this.renderNeeded||!this.renderer||this.disposed||this.paused||this.initialized&&typeof document<"u"&&document.hidden||(this.composer?this.composer.render():this.renderer.render(this.scene,this.camera),this.renderNeeded=!1)}evaluateScenePose(t,s){for(let o=0;o<Ft.length;o++){const n=Ft[o];if(t<=n){if(wn(o,t,this.elapsedTime,s,this.currentPose),o<Ft.length-1&&t>n-ws){const a=na(n-ws,n+ws,t);wn(o+1,t,this.elapsedTime,s,this.blendPoseScratch),vr(this.currentPose,this.blendPoseScratch,a,this.currentPose)}else if(o>0){const a=Ft[o-1];if(t<a+ws){const i=na(a-ws,a+ws,t);wn(o-1,t,this.elapsedTime,s,this.blendPoseScratch),vr(this.blendPoseScratch,this.currentPose,i,this.currentPose)}}return}}wn(Ft.length-1,t,this.elapsedTime,s,this.currentPose)}updateCamera(t,s){this.evaluateScenePose(t,s);const o=Jn(t),a=(s?48:42)+o*(s?1.6:2.8);Math.abs(a-this.camera.fov)>1e-4&&(this.camera.fov=a,this.camera.updateProjectionMatrix());const i=1-o*.68,r=this.pointer.smoothX*.16*i,p=this.pointer.smoothY*.1*i,l=o*(s?.28:.42);this.camera.position.set(this.currentPose.x+r,this.currentPose.y+p,this.currentPose.z+l),this.cameraLookCurrent.set(this.currentPose.lookX,this.currentPose.lookY,this.currentPose.lookZ);const d=ra(t),h=Js(this.scrollVelocity*14),c=d?Math.sign(d.bridge.torsion)*Math.sin(d.localT*Math.PI)*.02*h:0;this.camera.up.set(Math.sin(c),Math.cos(c),0),this.camera.lookAt(this.cameraLookCurrent)}pickGalleryPanelFromNdc(t,s){if(!this.galleryAssembly||this.interactiveMeshes.length===0||(this.pointerNdc.set(t,s),this.raycaster.setFromCamera(this.pointerNdc,this.camera),this.hitScratch.length=0,this.raycaster.intersectObjects(this.interactiveMeshes,!1,this.hitScratch),this.hitScratch.length===0))return null;const o=this.hitScratch[0].object.userData;return typeof o.projectId!="string"||typeof o.panelIndex!="number"?null:{projectId:o.projectId,panelIndex:o.panelIndex}}pickGalleryPanelAtClient(t,s){const o=this.canvasRect??(this.canvasRect=this.canvas.getBoundingClientRect());if(o.width<=0||o.height<=0)return null;const n=(t-o.left)/o.width*2-1,a=-((s-o.top)/o.height)*2+1;return this.pickGalleryPanelFromNdc(n,a)}updateHoverFromPointerNdc(){var s,o;if(this.disposed||!this.galleryAssembly||!this.pointer.active)return;if(this.progress<nn||this.progress>an){this.clearPointerHover();return}const t=this.pickGalleryPanelFromNdc(this.pointer.x,this.pointer.y);if(t){this.canvas.style.cursor!=="pointer"&&(this.canvas.style.cursor="pointer"),(t.panelIndex!==this.pointerHoveredIndex||t.projectId!==this.pointerHoveredProjectId)&&(this.pointerHoveredIndex=t.panelIndex,this.pointerHoveredProjectId=t.projectId,this.galleryAssembly.setHoveredIndex(t.panelIndex),(o=(s=this.callbacks).onPanelHover)==null||o.call(s,t.projectId,t.panelIndex));return}this.clearPointerHover()}clearPointerHover(){var t,s,o;this.canvas.style.cursor!==""&&(this.canvas.style.cursor=""),(this.pointerHoveredIndex!==-1||this.pointerHoveredProjectId!==null)&&(this.pointerHoveredIndex=-1,this.pointerHoveredProjectId=null,(t=this.galleryAssembly)==null||t.setHoveredIndex(this.uiHoveredIndex),(o=(s=this.callbacks).onPanelHover)==null||o.call(s,null,-1))}}export{Ph as FilmEngine};
