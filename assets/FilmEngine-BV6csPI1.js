var si=Object.defineProperty;var ni=(e,t,s)=>t in e?si(e,t,{enumerable:!0,configurable:!0,writable:!0,value:s}):e[t]=s;var j=(e,t,s)=>ni(e,typeof t!="symbol"?t+"":t,s);import{M as D,O as ai,B as ro,F as is,S as pt,U as xn,V as A,W as Ys,H as As,N as ri,C as ii,R as li,a as gr,b as ci,L as hi,c as ui,d as pi,A as Mr,e as di,f as mi,g as fi,h as I,i as z,j as Qt,k as Uo,l as Ze,G as ke,m as no,n as te,o as Vt,I as it,p as Vo,T as Ho,q as yr,r as Io,s as St,P as ao,t as vi,u as qo,v as hs,w as us,x as Tt,E as Xe,y as en,z as ls,D as $o,J as Kt,K as gi,Q as An,X as wr,Y as br,Z as bn,_ as rs,$ as Cn,a0 as Mi,a1 as cs,a2 as kn,a3 as Zo,a4 as yi,a5 as Sr,a6 as Tr,a7 as wi,a8 as bi,a9 as Pr,aa as xr,ab as Fo,ac as Ar,ad as Es,ae as ds,af as ua,ag as Si,ah as pa,ai as da,aj as Ti,ak as Cr,al as Pi,am as xi,an as In,ao as Ir,ap as Ai,aq as Ci,ar as Ii}from"./vendor-three-CrDmyQbp.js";import{T as Ei,G as nn,a as an,S as _t,O as ma,b as fa}from"./index-D_uoHwx4.js";import"./vendor-gsap-DdEiTQuA.js";const Er={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ks{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Ri=new ai(-1,1,1,-1,0,1);class Ni extends ro{constructor(){super(),this.setAttribute("position",new is([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new is([0,2,0,0,2,0],2))}}const ki=new Ni;class na{constructor(t){this._mesh=new D(ki,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Ri)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Rr extends ks{constructor(t,s){super(),this.textureID=s!==void 0?s:"tDiffuse",t instanceof pt?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=xn.clone(t.uniforms),this.material=new pt({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new na(this.material)}render(t,s,o){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=o.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(s),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class va extends ks{constructor(t,s){super(),this.scene=t,this.camera=s,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,s,o){const n=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let i,r;this.inverse?(i=0,r=1):(i=1,r=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),a.buffers.stencil.setFunc(n.ALWAYS,i,4294967295),a.buffers.stencil.setClear(r),a.buffers.stencil.setLocked(!0),t.setRenderTarget(o),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(s),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(n.EQUAL,1,4294967295),a.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),a.buffers.stencil.setLocked(!0)}}class Bi extends ks{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class ga{constructor(t,s){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),s===void 0){const o=t.getSize(new A);this._width=o.width,this._height=o.height,s=new Ys(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:As}),s.texture.name="EffectComposer.rt1"}else this._width=s.width,this._height=s.height;this.renderTarget1=s,this.renderTarget2=s.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Rr(Er),this.copyPass.material.blending=ri,this.clock=new ii}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,s){this.passes.splice(s,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const s=this.passes.indexOf(t);s!==-1&&this.passes.splice(s,1)}isLastEnabledPass(t){for(let s=t+1;s<this.passes.length;s++)if(this.passes[s].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const s=this.renderer.getRenderTarget();let o=!1;for(let n=0,a=this.passes.length;n<a;n++){const i=this.passes[n];if(i.enabled!==!1){if(i.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),i.render(this.renderer,this.writeBuffer,this.readBuffer,t,o),i.needsSwap){if(o){const r=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}va!==void 0&&(i instanceof va?o=!0:i instanceof Bi&&(o=!1))}}this.renderer.setRenderTarget(s)}reset(t){if(t===void 0){const s=this.renderer.getSize(new A);this._pixelRatio=this.renderer.getPixelRatio(),this._width=s.width,this._height=s.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,s){this._width=t,this._height=s;const o=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(o,n),this.renderTarget2.setSize(o,n);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(o,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const _i={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Fi extends ks{constructor(){super();const t=_i;this.uniforms=xn.clone(t.uniforms),this.material=new li({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new na(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,s,o){this.uniforms.tDiffuse.value=o.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},gr.getTransfer(this._outputColorSpace)===ci&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===hi?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ui?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===pi?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Mr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===di?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===mi?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===fi&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(s),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Di extends ks{constructor(t,s,o=null,n=null,a=null){super(),this.scene=t,this.camera=s,this.overrideMaterial=o,this.clearColor=n,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new I}render(t,s,o){const n=t.autoClear;t.autoClear=!1;let a,i;this.overrideMaterial!==null&&(i=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:o),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=i),t.autoClear=n}}const Li={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new I(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Rs extends ks{constructor(t,s,o,n){super(),this.strength=s!==void 0?s:1,this.radius=o,this.threshold=n,this.resolution=t!==void 0?new A(t.x,t.y):new A(256,256),this.clearColor=new I(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);this.renderTargetBright=new Ys(a,i,{type:As}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const l=new Ys(a,i,{type:As});l.texture.name="UnrealBloomPass.h"+u,l.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(l);const p=new Ys(a,i,{type:As});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),a=Math.round(a/2),i=Math.round(i/2)}const r=Li;this.highPassUniforms=xn.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new pt({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];a=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new A(1/a,1/i),a=Math.round(a/2),i=Math.round(i/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=s,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const d=Er;this.copyUniforms=xn.clone(d.uniforms),this.blendMaterial=new pt({uniforms:this.copyUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader,blending:Qt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new I,this.oldClearAlpha=1,this.basic=new Uo,this.fsQuad=new na(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,s){let o=Math.round(t/2),n=Math.round(s/2);this.renderTargetBright.setSize(o,n);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(o,n),this.renderTargetsVertical[a].setSize(o,n),this.separableBlurMaterials[a].uniforms.invSize.value=new A(1/o,1/n),o=Math.round(o/2),n=Math.round(n/2)}render(t,s,o,n,a){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const i=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=o.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=o.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let r=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[c].uniforms.direction.value=Rs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Rs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),r=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(o),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=i}getSeparableBlurMaterial(t){const s=[];for(let o=0;o<t;o++)s.push(.39894*Math.exp(-.5*o*o/(t*t))/t);return new pt({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new A(.5,.5)},direction:{value:new A(.5,.5)},gaussianCoefficients:{value:s}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new pt({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Rs.BlurDirectionX=new A(1,0);Rs.BlurDirectionY=new A(0,1);function so(e,t=!1){const s=e[0].index!==null,o=new Set(Object.keys(e[0].attributes)),n=new Set(Object.keys(e[0].morphAttributes)),a={},i={},r=e[0].morphTargetsRelative,c=new ro;let h=0;for(let d=0;d<e.length;++d){const u=e[d];let l=0;if(s!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!o.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.attributes[p]),l++}if(l!==o.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(r!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;i[p]===void 0&&(i[p]=[]),i[p].push(u.morphAttributes[p])}if(t){let p;if(s)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,p,d),h+=p}}if(s){let d=0;const u=[];for(let l=0;l<e.length;++l){const p=e[l].index;for(let m=0;m<p.count;++m)u.push(p.getX(m)+d);d+=e[l].attributes.position.count}c.setIndex(u)}for(const d in a){const u=Ma(a[d]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,u)}for(const d in i){const u=i[d][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let l=0;l<u;++l){const p=[];for(let f=0;f<i[d].length;++f)p.push(i[d][f][l]);const m=Ma(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(m)}}return c}function Ma(e){let t,s,o,n=-1,a=0;for(let h=0;h<e.length;++h){const d=e[h];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(s===void 0&&(s=d.itemSize),s!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(o===void 0&&(o=d.normalized),o!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=d.gpuType),n!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=d.count*s}const i=new t(a),r=new Ze(i,s,o);let c=0;for(let h=0;h<e.length;++h){const d=e[h];if(d.isInterleavedBufferAttribute){const u=c/s;for(let l=0,p=d.count;l<p;l++)for(let m=0;m<s;m++){const f=d.getComponent(l,m);r.setComponent(l+u,m,f)}}else i.set(d.array,c);c+=d.count*s}return n!==void 0&&(r.gpuType=n),r}const ct=[{id:0,pStart:.205,pPeak:.232,pEnd:.26,srcIndex:0,dstIndex:1,srcP:.207,dstP:.256,modeA:0,modeB:2,torsion:2.15,radialBurst:.3,flowAxis:[0,0,1]},{id:1,pStart:.345,pPeak:.372,pEnd:.4,srcIndex:1,dstIndex:2,srcP:.347,dstP:.396,modeA:1,modeB:2,torsion:1.75,radialBurst:.32,flowAxis:[0,1,0]},{id:2,pStart:.47,pPeak:.497,pEnd:.525,srcIndex:2,dstIndex:3,srcP:.472,dstP:.521,modeA:1,modeB:1,torsion:-1.65,radialBurst:.38,flowAxis:[0,1,0]},{id:3,pStart:.595,pPeak:.622,pEnd:.65,srcIndex:3,dstIndex:4,srcP:.597,dstP:.646,modeA:2,modeB:2,torsion:2.25,radialBurst:.36,flowAxis:[0,1,0]},{id:4,pStart:.73,pPeak:.757,pEnd:.785,srcIndex:4,dstIndex:5,srcP:.732,dstP:.781,modeA:1,modeB:0,torsion:-2.1,radialBurst:.3,flowAxis:[0,1,0]},{id:5,pStart:.865,pPeak:.892,pEnd:.922,srcIndex:5,dstIndex:6,srcP:.867,dstP:.918,modeA:4,modeB:3,torsion:0,radialBurst:.24,flowAxis:[0,0,1]}],on=`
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
`,Gi=`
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
`;function Te(e){return e<=0?0:e>=1?1:e}function Be(e,t,s){const o=t-e;if(o===0)return s>=t?1:0;const n=Te((s-e)/o);return n*n*(3-2*n)}function Ft(e,t,s){const o=t-e;if(o===0)return s>=t?1:0;const n=Te((s-e)/o);return n*n*n*(n*(n*6-15)+10)}function as(e){return e-Math.floor(e)}function Ko(e,t,s){return e+(t-e)*s}function Go(e,t,s){let o=as(e*.1031),n=as(t*.1031),a=as(s*.1031);const i=o*(n+33.33)+n*(a+33.33)+a*(o+33.33);return o+=i,n+=i,a+=i,as((o+n)*a)}function zi(e,t,s){const o=Math.floor(e),n=Math.floor(t),a=Math.floor(s),i=as(e),r=as(t),c=as(s),h=i*i*(3-2*i),d=r*r*(3-2*r),u=c*c*(3-2*c),l=Go(o,n,a),p=Go(o+1,n,a),m=Go(o,n+1,a),f=Go(o+1,n+1,a),y=Go(o,n,a+1),M=Go(o+1,n,a+1),b=Go(o,n+1,a+1),g=Go(o+1,n+1,a+1),v=Ko(l,p,h),w=Ko(m,f,h),S=Ko(y,M,h),T=Ko(b,g,h),P=Ko(v,w,d),x=Ko(S,T,d);return Ko(P,x,u)-.5}function Oi(e,t,s,o,n,a,i,r){const c=e-o,h=t-n,d=s-a,u=i>.1?i:.1;return r<.5?Te(h/u*.5+.5):r<1.5?Te(Math.hypot(c,h,d)/u):r<2.5?Te(1-Math.hypot(c,h,d)/u):r<3.5?Te(Math.abs(c)/u):r<4.5?Te(.5-h/u*.5):Te(d/u*.5+.5)}function Kn(e){const t=Ei;let s=0;for(let o=0;o<ct.length;o++){const n=(e-ct[o].pPeak)/t;s+=Math.exp(-n*n)}return Te(s)}function aa(e){for(let t=0;t<ct.length;t++){const s=ct[t];if(e>=s.pStart&&e<=s.pEnd){const o=Math.max(s.pEnd-s.pStart,1e-6);return{bridge:s,localT:Te((e-s.pStart)/o)}}}return null}function ps(e){let o=1;for(let n=0;n<ct.length;n++){const a=ct[n],i=a.pStart-.008,r=a.pEnd+.008,c=1-Ft(i-.012,i,e),h=Ft(r,r+.012,e),d=e<i?c:e>r?h:0;d<o&&(o=d)}return o}function io(e){return{dissolveA:Ft(0,.72,e),assembleB:Ft(.28,1,e)}}const Wi="morph-dissolve-v2",Nr=`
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
`,Ui=`
#include <common>
${Nr}
`,Vi=`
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
`,Hi=`
#include <begin_vertex>
if (morphPeelWeight > 0.0001) {
  transformed += morphSafeN * (morphPeelWeight * uMorphPeelAmp * (0.55 + 0.85 * morphCellRand))
    + morphTangentSwirl * (morphPeelWeight * uMorphSwirlAmp * (morphCellRand * 2.0 - 1.0) * uMorphDirection);
}
`,Xi=`
#include <common>
${Nr}
`,Yi=`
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
`,qi=`
#include <color_fragment>
if (morphCliffFactor > 0.001) {
  diffuseColor.rgb *= 1.0 - morphCliffFactor * 0.52;
}
`,$i=`
#include <emissivemap_fragment>
if (morphCliffFactor > 0.001 || morphCrackFactor > 0.001) {
  totalEmissiveRadiance += mix(uMorphEdgeColor, uMorphCoreColor, morphCliffFactor * morphCliffFactor) * (morphCliffFactor * 1.3)
    + uMorphEdgeColor * (morphCrackFactor * 1.15);
}
`;function Do(e){return{uMorphAmount:{value:0},uMorphMode:{value:(e==null?void 0:e.mode)??0},uMorphCenter:{value:new z},uMorphSpan:{value:(e==null?void 0:e.span)??2.4},uMorphNoiseScale:{value:(e==null?void 0:e.noiseScale)??1.65},uMorphEdgeWidth:{value:(e==null?void 0:e.edgeWidth)??.09},uMorphEdgeColor:{value:new I((e==null?void 0:e.edgeColor)??"#9B87F5")},uMorphCoreColor:{value:new I((e==null?void 0:e.coreColor)??"#ECEAF4")},uMorphPeelAmp:{value:(e==null?void 0:e.peelAmp)??.14},uMorphSwirlAmp:{value:(e==null?void 0:e.swirlAmp)??.09},uMorphPeelBand:{value:(e==null?void 0:e.peelBand)??.18},uMorphDirection:{value:(e==null?void 0:e.direction)??1}}}function Se(e,t,s="v2"){return e.customProgramCacheKey=()=>Wi,e.onBeforeCompile=o=>{o.uniforms.uMorphAmount=t.uMorphAmount,o.uniforms.uMorphMode=t.uMorphMode,o.uniforms.uMorphCenter=t.uMorphCenter,o.uniforms.uMorphSpan=t.uMorphSpan,o.uniforms.uMorphNoiseScale=t.uMorphNoiseScale,o.uniforms.uMorphEdgeWidth=t.uMorphEdgeWidth,o.uniforms.uMorphEdgeColor=t.uMorphEdgeColor,o.uniforms.uMorphCoreColor=t.uMorphCoreColor,o.uniforms.uMorphPeelAmp=t.uMorphPeelAmp,o.uniforms.uMorphSwirlAmp=t.uMorphSwirlAmp,o.uniforms.uMorphPeelBand=t.uMorphPeelBand,o.uniforms.uMorphDirection=t.uMorphDirection,o.vertexShader=o.vertexShader.replace("#include <common>",Ui).replace("#include <beginnormal_vertex>",Vi).replace("#include <begin_vertex>",Hi),o.fragmentShader=o.fragmentShader.replace("#include <common>",Xi).replace("#include <clipping_planes_fragment>",Yi).replace("#include <color_fragment>",qi).replace("#include <emissivemap_fragment>",$i)},e.needsUpdate=!0,e}function Zi(e,t,s="v2"){for(const o of e)Se(o,t,s)}function Ss(e){return Math.max(0,Math.min(1,e))}function Ao(e,t,s){const o=Ss((s-e)/(t-e));return o*o*(3-2*o)}function $t(e,t,s){return e+(t-e)*s}const to=[.258,.288,.318,.346];function ji(e){return e<=to[0]+.0055?0:e<to[1]-.0055?Ao(to[0]+.0055,to[1]-.0055,e):e<=to[1]+.0055?1:e<to[2]-.0055?1+Ao(to[1]+.0055,to[2]-.0055,e):e<=to[2]+.0055?2:e<to[3]-.0055?2+Ao(to[2]+.0055,to[3]-.0055,e):3}function Qi(e){const t=e.index?e.toNonIndexed():e.clone();if(t.getAttribute("normal")||t.computeVertexNormals(),!t.getAttribute("uv")){const s=t.getAttribute("position").count;t.setAttribute("uv",new Ze(new Float32Array(s*2),2))}for(const s of Object.keys(t.attributes))s!=="position"&&s!=="normal"&&s!=="uv"&&t.deleteAttribute(s);return t}function kr(e){const t=e.map(Qi),s=so(t,!1);for(const o of t)o.dispose();for(const o of e)o.dispose();if(!s)throw new Error("ChronometerRingAssembly: failed to merge BufferGeometries");return s}function Ki(){const n=460.2828282828283,a=512-n,i=document.createElement("canvas");i.width=1024,i.height=1024;const r=i.getContext("2d"),c=document.createElement("canvas");c.width=1024,c.height=1024;const h=c.getContext("2d");r.fillStyle="#0B0B17",r.fillRect(0,0,1024,1024),h.fillStyle="#808080",h.fillRect(0,0,1024,1024);for(let m=0;m<42;m++){const f=m/41,y=n+f*a,M=12+m%3*3;r.beginPath(),r.arc(512,512,y,0,Math.PI*2),r.strokeStyle=`rgba(${M+6}, ${M+5}, ${M+22}, 0.55)`,r.lineWidth=1.5,r.stroke();const b=120+m%2*14;h.beginPath(),h.arc(512,512,y,0,Math.PI*2),h.strokeStyle=`rgb(${b},${b},${b})`,h.lineWidth=1.2,h.stroke()}const d=[{frac:.94,lw:2.2,aColor:"#6D688B",bColor:"#282828"},{frac:.89,lw:1,aColor:"#3E3A5A",bColor:"#484848"},{frac:.08,lw:1.6,aColor:"#5B5679",bColor:"#343434"},{frac:.03,lw:2,aColor:"#2E2B46",bColor:"#222222"}];for(const m of d){const f=n+m.frac*a;r.beginPath(),r.arc(512,512,f,0,Math.PI*2),r.strokeStyle=m.aColor,r.lineWidth=m.lw,r.stroke(),h.beginPath(),h.arc(512,512,f,0,Math.PI*2),h.strokeStyle=m.bColor,h.lineWidth=m.lw+.8,h.stroke()}for(let m=0;m<120;m++){const f=m/120*Math.PI*2-Math.PI*.5,y=m%10===0,M=m%2===0,b=n+a*(y?.24:M?.42:.62),g=n+a*.92,v=Math.cos(f),w=Math.sin(f);r.beginPath(),r.moveTo(512+v*b,512+w*b),r.lineTo(512+v*g,512+w*g),r.strokeStyle=y?"#C4BFE0":M?"#7D789C":"#413D5B",r.lineWidth=y?2.6:M?1.5:1,r.stroke(),h.beginPath(),h.moveTo(512+v*b,512+w*b),h.lineTo(512+v*g,512+w*g),h.strokeStyle=y?"#181818":M?"#383838":"#565656",h.lineWidth=y?3.2:M?1.9:1.2,h.stroke()}const u=n+a*.165;r.font="600 13px ui-monospace, SFMono-Regular, Menlo, monospace",r.textAlign="center",r.textBaseline="middle",h.font="600 13px ui-monospace, SFMono-Regular, Menlo, monospace",h.textAlign="center",h.textBaseline="middle";for(let m=30;m<360;m+=30){if(m%90===0)continue;const f=m*Math.PI/180-Math.PI*.5,y=512+Math.cos(f)*u,M=512+Math.sin(f)*u,b=m.toString().padStart(3,"0");r.save(),r.translate(y,M),r.rotate(f+Math.PI*.5),r.fillStyle="#9D9AB5",r.fillText(b,0,0),r.restore(),h.save(),h.translate(y,M),h.rotate(f+Math.PI*.5),h.fillStyle="#2B2B2B",h.fillText(b,0,0),h.restore()}const l=new qo(i);l.colorSpace=hs,l.anisotropy=4,l.needsUpdate=!0;const p=new qo(c);return p.colorSpace=us,p.anisotropy=4,p.needsUpdate=!0,{albedo:l,bump:p}}function Ji(){const t=document.createElement("canvas");t.width=128,t.height=128;const s=t.getContext("2d"),o=128*.5,n=s.createRadialGradient(o,o,0,o,o,o);n.addColorStop(0,"rgba(236, 234, 244, 0.95)"),n.addColorStop(.18,"rgba(196, 181, 253, 0.72)"),n.addColorStop(.42,"rgba(155, 135, 245, 0.28)"),n.addColorStop(.75,"rgba(110, 86, 207, 0.06)"),n.addColorStop(1,"rgba(110, 86, 207, 0.0)"),s.fillStyle=n,s.fillRect(0,0,128,128),s.save(),s.translate(o,o),s.globalCompositeOperation="lighter";const a=s.createLinearGradient(-o,0,o,0);a.addColorStop(0,"rgba(196,181,253,0)"),a.addColorStop(.42,"rgba(196,181,253,0.18)"),a.addColorStop(.5,"rgba(236,234,244,0.65)"),a.addColorStop(.58,"rgba(196,181,253,0.18)"),a.addColorStop(1,"rgba(196,181,253,0)"),s.fillStyle=a,s.fillRect(-o,-1.5,128,3),s.rotate(Math.PI*.5),s.fillRect(-o,-1.5,128,3),s.restore();const i=new qo(t);return i.colorSpace=hs,i.needsUpdate=!0,i}function el(e,t){e.computeVertexNormals();const s=e.getAttribute("position"),o=e.getAttribute("normal"),n=Math.floor(s.count/(t+1));if(!(n<=0)){for(let a=0;a<n;a++){const i=a,r=t*n+a;if(r>=s.count)continue;const c=o.getX(i)+o.getX(r),h=o.getY(i)+o.getY(r),d=o.getZ(i)+o.getZ(r),u=Math.hypot(c,h,d);if(u>1e-6){const l=1/u;o.setXYZ(i,c*l,h*l,d*l),o.setXYZ(r,c*l,h*l,d*l)}}o.needsUpdate=!0}}function ya(e,t,s,o,n){const a=[],i=new Tt;i.absarc(0,0,e,0,Math.PI*2,!1);const r=new en;r.absarc(0,0,e-.088,0,Math.PI*2,!0),i.holes.push(r);const c=new Xe(i,{depth:s,bevelEnabled:!0,bevelThickness:o,bevelSize:o,bevelSegments:2,curveSegments:32});c.translate(0,0,-s*.5),a.push(c);const h=new Tt,d=e-.035,u=t;h.moveTo(-.072,d),h.bezierCurveTo(-.088,d+.16,-.076,u-.18,-.048,u-.06),h.lineTo(-.072,u-.015),h.quadraticCurveTo(0,u+.048,.072,u-.015),h.lineTo(.048,u-.06),h.bezierCurveTo(.076,u-.18,.088,d+.16,.072,d),h.closePath();const l=d+.11,p=u-.135,m=new en;m.moveTo(-.036,l),m.quadraticCurveTo(0,l-.04,.036,l),m.lineTo(.022,p),m.quadraticCurveTo(0,p+.032,-.022,p),m.closePath(),h.holes.push(m);const f=new Xe(h,{depth:s,bevelEnabled:!0,bevelThickness:o,bevelSize:o*.85,bevelSegments:2,curveSegments:16});f.translate(0,0,-s*.5);for(let y=0;y<3;y++){const M=y/3*Math.PI*2,b=f.clone();b.rotateZ(M),a.push(b);{const g=new Tt;g.moveTo(-.034,u-.02),g.lineTo(-.026,1.195),g.lineTo(.026,1.195),g.lineTo(.034,u-.02),g.closePath();const v=new Xe(g,{depth:s*.88,bevelEnabled:!0,bevelThickness:o*.7,bevelSize:o*.6,bevelSegments:1});v.translate(0,0,-s*.44-.008),v.rotateZ(M),a.push(v)}}return f.dispose(),kr(a)}function tl(){const o=Math.PI*2/15,n=new Tt;for(let u=0;u<15;u++){const l=u*o,p=l,m=l+o*.34,f=l+o*.48,y=l+o*.6,M=l+o*.82,b=Math.cos(p)*.43,g=Math.sin(p)*.43;u===0?n.moveTo(b,g):n.lineTo(b,g),n.lineTo(Math.cos(m)*.56,Math.sin(m)*.56),n.lineTo(Math.cos(f)*(.56-.012),Math.sin(f)*(.56-.012)),n.lineTo(Math.cos(y)*(.43+.018),Math.sin(y)*(.43+.018)),n.lineTo(Math.cos(M)*.43,Math.sin(M)*.43)}n.closePath();const a=new en;a.absarc(0,0,.075,0,Math.PI*2,!0),n.holes.push(a);const i=5,r=Math.PI*2/i,c=.145,h=.365;for(let u=0;u<i;u++){const l=u*r,p=.36,m=.48,f=new en;f.absarc(0,0,c,l-p,l+p,!1),f.absarc(0,0,h,l+m,l-m,!0),f.closePath(),n.holes.push(f)}const d=new Xe(n,{depth:.02,bevelEnabled:!0,bevelThickness:.004,bevelSize:.003,bevelSegments:1,curveSegments:12});return d.translate(0,0,-.01),d}function ol(){const e=[],t=[new A(.748,-.013),new A(.792,-.013),new A(.798,-.006),new A(.798,.006),new A(.792,.013),new A(.748,.013),new A(.742,.006),new A(.742,-.006),new A(.748,-.013)],s=new no(t,72);s.rotateX(Math.PI*.5),e.push(s);const o=new Ho(.118,.014,8,28);e.push(o);const n=new St(.018,.64,.012);for(let r=0;r<3;r++){const c=r/3*Math.PI*2+Math.PI/6,h=n.clone();h.translate(0,.435,0),h.rotateZ(c),e.push(h)}n.dispose();const a=new Vt(.011,.011,.022,8),i=new Vt(.021,.018,.014,8);for(let r=0;r<8;r++){const c=r/8*Math.PI*2,h=Math.sin(c),d=Math.cos(c),u=a.clone();u.rotateZ(-c),u.translate(h*.805,d*.805,0),e.push(u);const l=i.clone();l.rotateZ(-c),l.translate(h*.819,d*.819,0),e.push(l)}return a.dispose(),i.dispose(),kr(e)}function sl(){const e=[];for(let i=0;i<=140;i++){const r=i/140,c=r*3.5*Math.PI*2,h=$t(.145,.365,r);e.push(new z(Math.cos(c)*h,Math.sin(c)*h,0))}const a=new ls(e);return new $o(a,128,.0042,6,!1)}function wa(e,t,s,o){const n=[new A(.001,-o),new A(e*.58,-o*.52),new A(e,-.004),new A(e,.005),new A(e*.84,s*.56),new A(t,s),new A(.001,s)],a=new no(n,8),i=a.toNonIndexed();return a.dispose(),i.computeVertexNormals(),i}function nl(){const e=new Tt;e.moveTo(-.32,-.5),e.lineTo(.32,-.5),e.lineTo(.5,.5),e.lineTo(-.5,.5),e.closePath();const t=new Xe(e,{depth:.72,bevelEnabled:!0,bevelThickness:.14,bevelSize:.08,bevelSegments:2});return t.translate(0,0,-.36),t}function al(){const e=new Tt;e.moveTo(-.392,-.125),e.lineTo(-.392,.036),e.lineTo(-.332,.102),e.lineTo(.068,.106),e.lineTo(.128,.064),e.lineTo(.128,-.058),e.lineTo(.068,-.058),e.lineTo(.052,-.016),e.lineTo(.02,.016),e.lineTo(-.335,.016),e.lineTo(-.355,-.125),e.closePath();const t=new Xe(e,{depth:.18,bevelEnabled:!0,bevelThickness:.012,bevelSize:.008,bevelSegments:2});return t.translate(0,0,-.09),t.rotateY(-Math.PI*.5),t}function rl(e){const t=[],s=[],o=[],n=[],a=q=>(t.push(q),q),i=q=>(s.push(q),q),r=q=>(s.push(q),o.push(q),q),c=q=>(n.push(q),q),h=Ki();c(h.albedo),c(h.bump);const d=c(Ji()),u=new ke;u.name="ChronometerRingAssembly",u.visible=!0;const l=new ke;u.add(l);const p=new ke;l.add(p);const m=new ke;l.add(m);const f=new ke;l.add(f);const y=new ke;f.add(y);const M=new ke;M.position.z=-.028,y.add(M);const b=new ke;b.position.z=.012,y.add(b);const g=new ke;f.add(g);const v=[new A(1.66,-.145),new A(1.74,-.145),new A(1.78,-.1),new A(1.98,-.1),new A(2.02,-.182),new A(2.11,-.182),new A(2.15,-.132),new A(2.15,-.04),new A(2.126,-.016),new A(2.126,.016),new A(2.15,.04),new A(2.15,.132),new A(2.11,.182),new A(2.02,.182),new A(1.98,.088),new A(1.78,.088),new A(1.74,.15),new A(1.66,.15),new A(1.66,-.145)],w=96,S=a(new no(v,w)),T=S.getAttribute("position");for(let q=0;q<T.count;q++){const Ne=T.getX(q),et=T.getY(q),Xt=T.getZ(q),Ct=Math.hypot(Ne,Xt);if(Ct>=2.115&&Math.abs(et)<=.142){const So=Math.atan2(Xt,Ne),Ro=Ao(.42,.99,Math.cos(12*So));if(Ro>0){const wt=1-Ao(.085,.142,Math.abs(et)),po=.036*Ro*wt,Lt=(Ct-po)/Ct;T.setX(q,Ne*Lt),T.setZ(q,Xt*Lt)}}}T.needsUpdate=!0,el(S,w);const P=r(new te({color:4671343,metalness:.93,roughness:.28,normalMap:e.brushedNormal,normalScale:new A(.14,.14),roughnessMap:e.brushedRoughness,envMapIntensity:1.25,transparent:!1,depthWrite:!0,opacity:1})),x=r(new te({color:13683940,metalness:.96,roughness:.17,normalMap:e.brushedNormal,normalScale:new A(.07,.07),envMapIntensity:1.4,transparent:!1,depthWrite:!0,opacity:1})),E=new D(S,P);E.rotation.x=Math.PI*.5,m.add(E);const B=a(new Vt(.022,.022,.095,6)),_=new it(B,x,12),N=new Vo;for(let q=0;q<12;q++){const Ne=q/12*Math.PI*2;N.position.set(Math.sin(Ne)*2.118,Math.cos(Ne)*2.118,0),N.rotation.set(Math.PI*.5,0,-Ne),N.scale.set(.65,1,1.15),N.updateMatrix(),_.setMatrixAt(q,N.matrix)}_.instanceMatrix.needsUpdate=!0,_.matrixAutoUpdate=!1,_.updateMatrix(),m.add(_);const U=a(new Ho(1.715,.011,12,w)),O=r(new te({color:7231183,emissive:new I("#6E56CF"),emissiveIntensity:.48,metalness:.85,roughness:.2,envMapIntensity:1.2,transparent:!1,depthWrite:!0,opacity:1})),re=new D(U,O);re.position.z=.156,m.add(re);const X=a(new yr(1.78,1.98,w,1)),de=r(new te({color:16777215,map:h.albedo,bumpMap:h.bump,bumpScale:.012,metalness:.68,roughness:.36,envMapIntensity:1.1,transparent:!1,depthWrite:!0,opacity:1})),F=new D(X,de);F.position.z=.095,m.add(F);const ye=[new A(1.355,-.075),new A(1.645,-.075),new A(1.67,-.045),new A(1.67,.045),new A(1.64,.088),new A(1.395,.088),new A(1.35,.052),new A(1.35,-.052),new A(1.355,-.075)],oe=a(new no(ye,w)),le=r(new Io({color:2497614,emissive:new I("#6E56CF"),emissiveIntensity:.14,roughness:.1,metalness:.08,clearcoat:1,clearcoatRoughness:.06,ior:1.52,reflectivity:.92,envMapIntensity:1.55,transparent:!0,depthWrite:!1,opacity:.52})),Y=new D(oe,le);Y.rotation.x=Math.PI*.5,m.add(Y);const R=60,Q=R-4,J=a(nl()),V=i(new te({color:16777215,metalness:.9,roughness:.2,envMapIntensity:1.35,transparent:!1,depthWrite:!0,opacity:1})),L=new it(J,V,Q),me=new I("#ECEAF4"),se=new I("#4A4668"),pe=1.88;let Z=0;for(let q=0;q<R;q++){if(q%15===0)continue;const Ne=q/R*Math.PI*2,et=q%5===0,Xt=et?.142:.078,Ct=et?.028:.015,So=et?.036:.022;N.position.set(Math.sin(Ne)*pe,Math.cos(Ne)*pe,.114),N.rotation.set(0,0,-Ne),N.scale.set(Ct,Xt,So),N.updateMatrix(),L.setMatrixAt(Z,N.matrix),L.setColorAt(Z,et?me:se),Z++}L.instanceMatrix.needsUpdate=!0,L.instanceColor&&(L.instanceColor.needsUpdate=!0),L.matrixAutoUpdate=!1,L.updateMatrix(),m.add(L);const $=a(wa(.068,.041,.03,.036)),ne=[new A(.048,-.022),new A(.106,-.022),new A(.098,.012),new A(.084,.024),new A(.068,.024),new A(.062,-.008),new A(.048,-.022)],ee=a(new no(ne,16)),Re=a(new St(.014,.028,.016)),we=a(new ao(.38,.38)),Ie=[],je=[],st=[],Me=[],ae=2.055,Ae=new I("#6334A8"),_e=new I("#C4B5FD"),qe=new I;for(let q=0;q<4;q++){const Ne=q*Math.PI*.5,et=Math.sin(Ne)*ae,Xt=Math.cos(Ne)*ae,Ct=new ke;Ct.position.set(et,Xt,.194),Ct.rotation.z=-Ne,m.add(Ct);const So=new D(ee,P);So.rotation.x=Math.PI*.5,Ct.add(So);for(let jo=0;jo<4;jo++){const mo=jo*Math.PI/2+Math.PI/4,To=new D(Re,x);To.position.set(Math.cos(mo)*.066,Math.sin(mo)*.066,.024),To.rotation.z=mo-Math.PI*.5,To.rotation.x=-.32,Ct.add(To)}const Ro=r(new Io({color:Ae.clone(),emissive:Ae.clone(),emissiveIntensity:.3,metalness:.12,roughness:.08,clearcoat:1,clearcoatRoughness:.04,ior:1.77,reflectivity:1,envMapIntensity:1.7,flatShading:!0,transparent:!1,depthWrite:!0,opacity:1}));Ie.push(Ro);const wt=new D($,Ro);wt.position.set(0,0,.02),wt.rotation.x=Math.PI*.5,wt.rotation.y=Math.PI/8,wt.scale.set(.95,1,1.24),Ct.add(wt),je.push(wt);const po=i(new Uo({map:d,color:new I("#C4B5FD"),transparent:!0,opacity:0,blending:Qt,depthWrite:!1}));st.push(po);const Lt=new D(we,po);Lt.position.set(0,0,.056),Lt.userData.skipMorphSample=!0,Lt.userData.skipSurfaceSample=!0,Ct.add(Lt),Me.push(Lt)}const fe=new ke;fe.position.set(0,2.22,.16),p.add(fe);const Ee=a(al()),$e=r(new te({color:1447462,metalness:.92,roughness:.24,normalMap:e.brushedNormal,normalScale:new A(.1,.1),envMapIntensity:1.35,transparent:!1,depthWrite:!0,opacity:1})),We=new D(Ee,$e);fe.add(We);const nt=a(new Vt(.022,.022,.228,6)),ie=new D(nt,x);ie.rotation.z=Math.PI*.5,ie.position.set(0,.048,-.085),fe.add(ie);const ft=a(new vi(.024,.125,4)),ue=new D(ft,x);ue.position.set(0,-.078,.098),ue.rotation.set(0,Math.PI*.25,Math.PI),fe.add(ue);const Ue=a(new St(.016,.096,.014)),H=r(new te({color:10192885,emissive:new I("#9B87F5"),emissiveIntensity:.95,metalness:.35,roughness:.16,transparent:!1,depthWrite:!0,opacity:1})),Ce=new D(Ue,H);Ce.position.set(0,.012,.132),fe.add(Ce);const Qe=a(new ao(.11,.22)),Fe=i(new Uo({map:d,color:new I("#C4B5FD"),transparent:!0,opacity:.22,blending:Qt,depthWrite:!1})),Ve=new D(Qe,Fe);Ve.position.set(0,.01,.144),Ve.userData.skipMorphSample=!0,Ve.userData.skipSurfaceSample=!0,fe.add(Ve);const Pt=[new A(1.18,-.068),new A(1.262,-.068),new A(1.282,-.044),new A(1.282,.044),new A(1.26,.072),new A(1.21,.072),new A(1.196,.046),new A(1.18,.038),new A(1.18,-.068)],Le=a(new no(Pt,72)),W=r(new te({color:2499646,metalness:.92,roughness:.24,normalMap:e.brushedNormal,normalScale:new A(.12,.12),envMapIntensity:1.3,transparent:!1,depthWrite:!0,opacity:1})),ve=new D(Le,W);ve.rotation.x=Math.PI*.5,f.add(ve);const be=[new A(.86,-.014),new A(.94,-.014),new A(.94,.014),new A(.86,.014),new A(.86,-.014)],De=a(new no(be,60)),ce=r(new te({color:1578539,metalness:.9,roughness:.3,normalMap:e.brushedNormal,normalScale:new A(.09,.09),envMapIntensity:1.15,transparent:!1,depthWrite:!0,opacity:1})),Ke=new D(De,ce);Ke.rotation.x=Math.PI*.5,Ke.position.z=-.092,y.add(Ke);const ht=a(ya(.21,.92,.018,.004)),tt=new D(ht,ce);tt.position.z=-.092,tt.rotation.z=Math.PI/3,y.add(tt);const Rt=a(tl()),Ge=r(new te({color:9271519,emissive:new I("#5A43B5"),emissiveIntensity:.22,metalness:.92,roughness:.2,envMapIntensity:1.45,transparent:!1,depthWrite:!0,opacity:1})),Pe=new D(Rt,Ge);M.add(Pe);const ze=a(ol()),Dt=new D(ze,x);b.add(Dt);const ut=a(sl()),xt=r(new te({color:10920396,emissive:new I("#6E56CF"),emissiveIntensity:.16,metalness:.94,roughness:.22,envMapIntensity:1.35,transparent:!1,depthWrite:!0,opacity:1})),at=new D(ut,xt);at.position.z=.016,b.add(at);const vt=a(ya(.22,.94,.02,.005)),Ht=new D(vt,x);Ht.position.z=.048,y.add(Ht);const eo=a(new Vt(.022,.022,.016,10));for(let q=0;q<3;q++){const Ne=q/3*Math.PI*2,et=new D(eo,O);et.rotation.x=Math.PI*.5,et.position.set(-Math.sin(Ne)*.895,Math.cos(Ne)*.895,.062),y.add(et)}const gt=a(new Ho(.132,.017,12,36)),kt=new D(gt,x);kt.position.z=.06,y.add(kt);const ge=a(new St(.02,.046,.028));for(let q=0;q<4;q++){const Ne=q*Math.PI/2+Math.PI/4,et=new D(ge,x);et.position.set(Math.cos(Ne)*.122,Math.sin(Ne)*.122,.072),et.rotation.z=Ne-Math.PI*.5,et.rotation.x=-.34,y.add(et)}const Mt=a(wa(.118,.064,.048,.056)),k=r(new Io({color:new I("#5B2E91"),emissive:new I("#9B87F5"),emissiveIntensity:.44,metalness:.12,roughness:.08,clearcoat:1,clearcoatRoughness:.04,ior:1.77,reflectivity:1,envMapIntensity:1.75,flatShading:!0,transparent:!1,depthWrite:!0,opacity:1})),he=new D(Mt,k);he.position.z=.058,he.rotation.x=Math.PI*.5,he.rotation.y=Math.PI/8,y.add(he);const K=a(new ao(.46,.46)),xe=i(new Uo({map:d,color:new I("#9B87F5"),transparent:!0,opacity:.24,blending:Qt,depthWrite:!1})),Je=new D(K,xe);Je.position.z=.018,Je.userData.skipMorphSample=!0,Je.userData.skipSurfaceSample=!0,y.add(Je);const At=a(new Ho(1.045,.014,10,64,Math.PI*1.35)),yt=r(new te({color:10192885,emissive:new I("#6E56CF"),emissiveIntensity:.52,metalness:.78,roughness:.2,envMapIntensity:1.25,transparent:!1,depthWrite:!0,opacity:1})),Ot=new D(At,yt);g.add(Ot);const ot=a(new Vt(.008,.02,.16,6)),Wt=new D(ot,W);Wt.rotation.z=Math.PI*.5,Wt.position.set(-1.312,0,0),f.add(Wt);const lt=new D(ot,W);lt.rotation.z=-Math.PI*.5,lt.position.set(1.312,0,0),f.add(lt);const lo=a(new Vt(.004,.015,.22,4)),co=new D(lo,yt);co.position.set(0,1.115,0),co.rotation.set(0,Math.PI*.25,Math.PI),f.add(co);const ho=new D(lo,yt);ho.position.set(0,-1.115,0),ho.rotation.set(0,Math.PI*.25,0),f.add(ho);const uo=Do({mode:ct[0].modeB,span:2.6,noiseScale:.95,edgeWidth:.04,peelAmp:.11,swirlAmp:.07,peelBand:.18,direction:-1}),Ut=Do({mode:ct[0].modeB,span:2.6,noiseScale:.95,edgeWidth:.04,peelAmp:.06,swirlAmp:.035,peelBand:.16,direction:-1});for(const q of o)Se(q,uo,"chronometer-v2");Se(V,Ut,"chronometer-ticks-v2");const sn=[-1,-1,-1,-1],bo=ct[0],Eo=ct[1],Bn=Math.max(bo.pEnd-bo.pStart,1e-6),_n=Math.max(Eo.pEnd-Eo.pStart,1e-6);function Fn(q,Ne,et,Xt){const Ct=q>=.2&&q<=.405;if(u.visible=Ct,!Ct)return;const So=Ss((q-bo.pStart)/Bn),Ro=Ss((q-Eo.pStart)/_n);let wt=0,po=bo.modeB,Lt=-1;q<=bo.pEnd?(wt=1-io(So).assembleB,po=bo.modeB,Lt=-1):q>=Eo.pStart&&(wt=io(Ro).dissolveA,po=Eo.modeA,Lt=1);const jo=ji(q),mo=jo*Math.PI*.5,To=Ao(bo.pStart,bo.pEnd,q),Oe=Ao(Eo.pStart,Eo.pEnd,q),It=(1-To)*-.72,No=Oe*.62;m.rotation.z=mo+It+No;const Po=Ss((q-.244)/(.354-.244));f.rotation.z=-mo*.4-It*.45,f.rotation.x=Math.sin(Po*Math.PI*2+Ne*.34)*.14*(1-Oe*.68),f.rotation.y=Math.cos(Po*Math.PI*2+Ne*.26)*.17*(1-Oe*.68),y.rotation.z=-mo*.16-Ne*.08;const fo=Ne*4,Qo=fo-Math.floor(fo),Hr=Math.floor(fo)+Ao(0,.35,Qo);M.rotation.z=-Hr*(Math.PI*2/15)*.5,b.rotation.z=.28*Math.sin(Ne*2.4),g.rotation.z=mo*.28+Ne*.12;const Ln=ps(q),Xr=$t(-.08,-Math.PI*.36,Oe);l.rotation.x=Xr+et.smoothY*.14*Ln,l.rotation.y=et.smoothX*.2*Ln,l.rotation.z=-et.smoothX*.05*Ln;const Yr=Xt?.56:.8,qr=$t(.84,1,To),$r=$t(1,1.16,Oe);u.scale.setScalar(Yr*qr*$r);const Zr=Xt?0:$t(0,.32,Oe),jr=Xt?$t(.68,.62,Oe):$t(.06,.14,Oe),Qr=$t(-.28,0,To)+$t(0,-.18,Oe);u.position.set(Zr,jr,Qr);const ha=2.6;uo.uMorphAmount.value=wt,uo.uMorphMode.value=po,uo.uMorphDirection.value=Lt,uo.uMorphSpan.value=ha,uo.uMorphCenter.value.copy(u.position),Ut.uMorphAmount.value=wt,Ut.uMorphMode.value=po,Ut.uMorphDirection.value=Lt,Ut.uMorphSpan.value=ha,Ut.uMorphCenter.value.copy(u.position);const Gn=Ss(1-wt*1.25),Kr=.12+.035*Math.sin(Ne*2.8);let Bs=0;for(let ko=0;ko<4;ko++){const ei=Math.abs(jo-ko),Bo=Ss(1-ei*1.55);if(Bo>Bs&&(Bs=Bo),Math.abs(Bo-sn[ko])>1e-4){qe.copy(Ae).lerp(_e,Bo);const On=Ie[ko];On.color.copy(qe),On.emissive.copy(qe),On.emissiveIntensity=$t(.3,1.18,Bo),sn[ko]=Bo}const zn=1+Bo*Kr;je[ko].scale.set(.95*zn,1*zn,1.24*zn);const ti=st[ko];ti.opacity=Bo*.68*Gn;const oi=$t(.75,1.22+.08*Math.sin(Ne*3.2),Bo);Me[ko].scale.setScalar(oi)}qe.copy(Ae).lerp(_e,Bs),H.color.copy(qe),H.emissive.copy(qe),H.emissiveIntensity=$t(.55,1.45,Bs),Fe.opacity=$t(.14,.56,Bs)*Gn;const Jr=.2+.08*(1-Ao(0,.45,Qo));xe.opacity=Jr*Gn,k.emissiveIntensity=.4+.14*(1-Ao(0,.45,Qo))}function Dn(){for(const q of t)q.dispose();for(const q of s)q.dispose();for(const q of n)q.dispose()}return{group:u,update:Fn,dispose:Dn}}const rn=["oct-3d-drusen","energy-management-system","icu-los-predictor","ride-sharing-app","fpga-mmx-embedded","tropical-grandprix"],ss=ct[4],Ts=ct[5],il=ss.pStart-.005,ll=Ts.pEnd+.005,cl=ss.pStart,hl=.775,ba=.765,Sa=.81,ul=.765,pl=.79,dl=.875,ml=.895,fl=1.65,Yt=2.45,_o=1.18,xo=1.82,Ta=.58,vl=.78,gl=.18,Pa=.24,Ml=.95,yl=.32,wl=.35,bl=.32,xa=1.15,Wn=.26,Aa=.24,Ca=.2,Ia=.5,Sl=new I("#9B87F5"),Tl=new I("#C4B5FD");function Xo(e){return e<0?0:e>1?1:e}function Gt(e,t,s){return e+(t-e)*s}function xs(e,t,s){const o=Xo((s-e)/Math.max(t-e,1e-6));return o*o*(3-2*o)}function Pl(e,t,s){const o=Xo((s-e)/Math.max(t-e,1e-6));return o*o*o*(o*(o*6-15)+10)}function Cs(e,t){const s=e.attributes.position;for(let o=0;o<s.count;o++){const n=s.getX(o),a=s.getY(o),i=s.getZ(o),r=n/t,c=t+i;s.setXYZ(o,c*Math.sin(r),a,c*Math.cos(r)-t)}s.needsUpdate=!0,e.computeVertexNormals(),e.computeBoundingBox(),e.computeBoundingSphere()}function ln(e,t,s,o,n,a,i){const r=new St(e,t,s,14,2,2),c=r.attributes.position,h=t*.5,d=s*.5;for(let u=0;u<c.count;u++){let l=c.getY(u);const p=c.getZ(u);Math.abs(p)>d*.85&&Math.abs(l)>h*.85&&(l-=Math.sign(l)*o),c.setY(u,l+n),c.setZ(u,p+a)}return c.needsUpdate=!0,Cs(r,i),r}function cn(e,t,s,o,n,a,i){const r=new St(e,t,s,2,1,2),c=r.attributes.position,h=e*.5,d=s*.5;for(let u=0;u<c.count;u++){let l=c.getX(u);const p=c.getZ(u);Math.abs(p)>d*.85&&Math.abs(l)>h*.85&&(l-=Math.sign(l)*o),c.setX(u,l+n),c.setZ(u,p+a)}return c.needsUpdate=!0,Cs(r,i),r}function Ea(e,t,s){const o=new Tt,n=.14,a=.018;o.moveTo(-n,-a),o.lineTo(n,-a),o.lineTo(n*.82,a),o.lineTo(-n*.82,a),o.closePath();const i=new Xe(o,{depth:.048,bevelEnabled:!0,bevelThickness:.006,bevelSize:.006,bevelSegments:2,curveSegments:2});return i.translate(0,e,t-.024),Cs(i,s),i}function xl(){const t=new Vt(.72,.75,2.04,120,24,!0),s=t.attributes.position;for(let o=0;o<s.count;o++){const n=s.getX(o),a=s.getY(o),i=s.getZ(o),r=Math.hypot(n,i);if(r<.001)continue;const c=Math.atan2(i,n),h=Xo((a+2.04*.5)/2.04),d=xs(0,.085,h)*(1-xs(.915,1,h)),u=.018*Math.sin(h*Math.PI),l=Math.abs(Math.sin(c*12)),p=.056*Math.pow(Math.max(l,1e-6),.85)*d,f=(r+u-p)/r;s.setX(o,n*f),s.setZ(o,i*f)}return s.needsUpdate=!0,t.computeVertexNormals(),t}function Ra(e){if(e){const r=[[0,0],[1.3,0],[1.34,.018],[1.34,.052],[1.29,.066],[1.24,.066],[1.24,.133],[1.18,.147],[1.08,.147],[1.08,.217],[1,.2345],[.92,.2345],[.92,.294],[.86,.3115],[0,.3115]].map(([h,d])=>new A(h,1.4865-d)).reverse(),c=new no(r,48);return c.computeVertexNormals(),c}const s=[[0,0],[1.38,0],[1.38,.075],[1.32,.095],[1.24,.095],[1.24,.19],[1.18,.21],[1.08,.21],[1.08,.31],[1,.335],[.92,.335],[.92,.42],[.86,.445],[0,.445]].map(([n,a])=>new A(n,-1.62+a)),o=new no(s,48);return o.computeVertexNormals(),o}function Al(){const e=(n,a)=>{const i=new Ho(n,.018,12,96);i.rotateX(Math.PI*.5);const r=i.attributes.position,c=new Float32Array(r.count*3),h=new I;for(let d=0;d<r.count;d++){const u=Math.hypot(r.getX(d),r.getZ(d)),l=r.getY(d),p=Xo((u-(n-.018))/.036),m=1-Xo(Math.abs(l)/.018),f=Xo(p*.55+m*.45);h.copy(Sl).lerp(Tl,f),c[d*3]=h.r,c[d*3+1]=h.g,c[d*3+2]=h.b}return i.setAttribute("color",new Ze(c,3)),i.translate(0,a,0),i},t=e(.785,1.06),s=e(.805,-1.06),o=so([t,s],!1);return t.dispose(),s.dispose(),o.computeBoundingBox(),o.computeBoundingSphere(),o}function Cl(e){const t=new ke;t.name="gallery-column-assembly",t.visible=!0;const s=[],o=[],n=ue=>(s.push(ue),ue),a=ue=>(o.push(ue),ue),i=Do({mode:ss.modeB,span:2.65,noiseScale:.95,edgeWidth:.04,direction:-1}),r=new ke;r.name="gallery-column-core",t.add(r);const c=a(Se(new te({color:1381414,metalness:.82,roughness:.25,normalMap:e.brushedNormal,normalScale:new A(.42,.42),roughnessMap:e.brushedRoughness,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),h=a(Se(new te({color:7038863,emissive:3683930,emissiveIntensity:Wn,metalness:.82,roughness:.24,normalMap:e.brushedNormal,normalScale:new A(.3,.3),envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),d=a(Se(new te({color:7038863,emissive:3683930,emissiveIntensity:Wn,metalness:.82,roughness:.24,normalMap:e.brushedNormal,normalScale:new A(.3,.3),envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),u=a(Se(new te({color:11973329,emissive:5196659,emissiveIntensity:Aa,metalness:.88,roughness:.18,normalMap:e.brushedNormal,normalScale:new A(.22,.22),envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),l=a(Se(new te({color:16777215,vertexColors:!0,emissive:10192885,emissiveIntensity:xa,metalness:.08,roughness:.22,envMapIntensity:.9,transparent:!1,opacity:1,depthWrite:!0}),i)),p=a(Se(new te({color:1578028,emissive:7231183,emissiveIntensity:Ca,roughness:.09,metalness:.18,envMapIntensity:1.35,transparent:!0,opacity:.36,depthWrite:!1}),i)),m=a(Se(new te({color:10192885,emissive:7231183,emissiveIntensity:Ia,roughness:.2,metalness:.1,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),f=xl(),y=Ra(!1),M=Ra(!0),b=n(so([f,y,M],!1));f.dispose(),y.dispose(),M.dispose(),b.computeBoundingBox(),b.computeBoundingSphere();const g=new D(b,c);g.name="column-fluted-obsidian",r.add(g);const v=n(Al()),w=new D(v,l);w.name="column-lighting-coves",r.add(w);const S=new Ho(1.242,.013,8,48);S.rotateX(Math.PI*.5);const T=new Ho(.925,.012,8,48);T.rotateX(Math.PI*.5);const P=[S.clone().translate(0,-1.43,0),T.clone().translate(0,-1.2,0),T.clone().translate(0,1.192,0),S.clone().translate(0,1.353,0)];S.dispose(),T.dispose();const x=n(so(P,!1));for(const ue of P)ue.dispose();x.computeBoundingBox(),x.computeBoundingSphere();const E=new D(x,d);E.name="column-trim-rings",r.add(E);const B=n(new Ho(1.322,.0085,8,48));B.rotateX(Math.PI*.5),B.translate(0,1.477,0),B.computeBoundingBox(),B.computeBoundingSphere();const _=new D(B,u);_.name="column-top-chamfer-ring",r.add(_);const N=n(new Vt(.84,.86,2.38,48,1,!0)),U=new D(N,p);U.name="column-smoked-glass-core",r.add(U);const O=n(new Vt(.18,.18,2.48,24,1)),re=new D(O,m);re.name="column-amethyst-light-rod",r.add(re);const X=new ke;X.name="gallery-panels-group",t.add(X);const de=n(new ao(_o,xo,14,1));de.translate(0,0,.008),Cs(de,Yt);const F=n(new St(_o+.04,xo+.04,.036,14,1,1));F.translate(0,0,-.015),Cs(F,Yt);const ye=ln(_o+.088,.038,.064,.008,xo*.5+.019,-.01,Yt),oe=ln(_o+.088,.038,.064,.008,-.929,-.01,Yt),le=cn(.038,xo,.064,.008,-.615,-.01,Yt),Y=cn(.038,xo,.064,.008,_o*.5+.025,-.01,Yt),R=n(so([ye,oe,le,Y],!1));ye.dispose(),oe.dispose(),le.dispose(),Y.dispose(),R.computeBoundingBox(),R.computeBoundingSphere();const Q=ln(_o+.022,.012,.024,.004,xo*.5+.004,.008,Yt),J=ln(_o+.022,.012,.024,.004,-.914,.008,Yt),V=cn(.012,xo-.004,.024,.004,-.595,.008,Yt),L=cn(.012,xo-.004,.024,.004,_o*.5+.005,.008,Yt),me=n(so([Q,J,V,L],!1));Q.dispose(),J.dispose(),V.dispose(),L.dispose(),me.computeBoundingBox(),me.computeBoundingSphere();const se=Ea(xo*.5+.034,-.014,Yt),pe=Ea(-.9440000000000001,-.014,Yt),Z=n(so([se,pe],!1));se.dispose(),pe.dispose(),Z.computeBoundingBox(),Z.computeBoundingSphere();const $=new St(_o-.06,.008,.012,14,1,1);$.translate(0,0,.014),Cs($,Yt);const ne=xo*.5-.002,ee=$.clone().translate(0,ne,0),Re=$.clone().translate(0,-ne,0);$.dispose();const we=n(so([ee,Re],!1));ee.dispose(),Re.dispose(),we.computeBoundingBox(),we.computeBoundingSphere();const Ie=a(Se(new te({color:921375,emissive:1578028,emissiveIntensity:.24,roughness:.12,metalness:.2,envMapIntensity:1.3,transparent:!1,opacity:1,depthWrite:!0}),i)),je=a(Se(new te({color:2499899,metalness:.88,roughness:.28,normalMap:e.brushedNormal,normalScale:new A(.35,.35),roughnessMap:e.brushedRoughness,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),st=a(Se(new te({color:12104916,metalness:.92,roughness:.18,normalMap:e.brushedNormal,normalScale:new A(.24,.24),roughnessMap:e.brushedRoughness,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),Me=new it(R,je,rn.length);Me.name="gallery-panel-frames",Me.userData={morphSampleWeight:2},Me.instanceMatrix.setUsage(Kt),Me.frustumCulled=!1,X.add(Me);const ae=new it(me,st,rn.length);ae.name="gallery-panel-inner-trim",ae.userData={morphSampleWeight:2},ae.instanceMatrix.setUsage(Kt),ae.frustumCulled=!1,X.add(ae);const Ae=new it(Z,h,rn.length);Ae.name="gallery-panel-clasps",Ae.instanceMatrix.setUsage(Kt),Ae.frustumCulled=!1,X.add(Ae);const _e=rn.map((ue,Ue)=>{const H=new ke;H.name=`gallery-monolith-${ue}`,X.add(H);const Ce=e.panelTextures[ue]??null,Qe=a(Se(new Io({map:Ce,emissiveMap:Ce,emissive:new I(16777215),emissiveIntensity:Ta,roughness:.24,metalness:.06,clearcoat:.88,clearcoatRoughness:.14,envMapIntensity:.85,transparent:!1,opacity:1,depthWrite:!0}),i)),Fe=a(Se(new te({color:10328757,emissive:7231183,emissiveIntensity:Pa,metalness:.85,roughness:.22,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),Ve=new D(de,Qe);Ve.name=`gallery-panel-${ue}`,Ve.userData={projectId:ue,panelIndex:Ue,morphSampleWeight:2},H.add(Ve);const Pt=new D(F,Ie);Pt.name=`gallery-backing-${ue}`,H.add(Pt);const Le=new D(we,Fe);Le.name=`gallery-fillets-${ue}`,H.add(Le);const W=(Ue-2.5)*(Math.PI/3);return{root:H,frontMesh:Ve,frontMat:Qe,accentMat:Fe,cylAngle:W,hoverAmount:0}}),qe=_e.map(ue=>ue.frontMesh);let fe=-1,Ee=0,$e=null;function We(){return qe}function nt(ue){fe=ue}function ie(ue,Ue,H,Ce){if(ue<il||ue>ll){t.visible=!1,$e=Ue;return}t.visible=!0;const Qe=$e===null?.016:Math.min(Math.max(Ue-$e,.001),.05);$e=Ue;const Fe=Pl(cl,hl,ue),Ve=xs(ba,Sa,ue),Pt=xs(ul,pl,ue)*(1-xs(dl,ml,ue)),Le=Gt(-Math.PI*1.1,0,Fe),W=Gt(-2.2,0,Fe),ve=Ce?.72:1,be=Ce?.55:.22;if(i.uMorphSpan.value=Ce?2.85:2.65,ue<Ts.pStart){const Ge=Math.max(ss.pEnd-ss.pStart,1e-6),Pe=Xo((ue-ss.pStart)/Ge),{assembleB:ze}=io(Pe);i.uMorphAmount.value=1-ze,i.uMorphMode.value=ss.modeB,i.uMorphDirection.value=-1,i.uMorphCenter.value.set(0,Gt(W,be,Fe),0)}else{const Ge=Math.max(Ts.pEnd-Ts.pStart,1e-6),Pe=Xo((ue-Ts.pStart)/Ge),{dissolveA:ze}=io(Pe);i.uMorphAmount.value=ze,i.uMorphMode.value=Ts.modeA,i.uMorphDirection.value=1,i.uMorphCenter.value.set(0,be,0)}const De=Gt(1,bl,Ve),ce=ve*Gt(1,.86,Ve);r.visible=!0,r.position.set(0,W,Gt(0,-2.85,Ve)),r.rotation.y=Le+Ue*.08*(1-Ve*.55),r.scale.set(ce,ce,ce),d.emissiveIntensity=Wn*De,u.emissiveIntensity=Aa*De,l.emissiveIntensity=(xa+.06*Math.sin(Ue*1.65))*De,p.emissiveIntensity=(Ca+.04*Math.sin(Ue*1.8))*De,m.emissiveIntensity=(Ia+.05*Math.sin(Ue*2.1))*De;const Ke=1-Math.exp(-10*Qe),ht=fe>=0&&fe<_e.length?1:0;Ee=Gt(Ee,ht,Ke);for(let Ge=0;Ge<_e.length;Ge++){const Pe=_e[Ge],ze=Ge===fe?1:0;Pe.hoverAmount=Gt(Pe.hoverAmount,ze,Ke);const Dt=.004*Math.abs(Ge-2.5),ut=xs(ba+Dt,Sa+Dt,ue),xt=Pe.cylAngle+Le,at=fl*ve,vt=at*Math.sin(xt),Ht=W,eo=at*Math.cos(xt),gt=xt;let kt,ge,Mt,k,he;if(Ce)kt=(Ge%3-1)*1.13,ge=Ge<3?1.72:.02,Mt=0,k=0,he=.9;else{const Ut=(Ge-2.5)/2.5;kt=Ut*2.72,ge=.58,Mt=Ut*Ut*.36-.22,k=-Ut*.24,he=.84}const K=Math.sin(ut*Math.PI),xe=K*(Ce?.32:.62),Je=K*(Ce?.14:.22);let At=Gt(vt,kt,ut),yt=Gt(Ht,ge,ut)+Je,Ot=Gt(eo,Mt,ut)+xe;const ot=Gt(gt,k,ut);yt+=Math.sin(Ue*.95+Ge*.85)*.018*ut;const Wt=Pe.hoverAmount*Pt,lt=yl*Wt;At+=Math.sin(ot)*lt,Ot+=Math.cos(ot)*lt;const lo=ot*(1-wl*Wt),co=Gt(ve,he,ut);Pe.root.position.set(At,yt,Ot),Pe.root.rotation.set(0,lo,0),Pe.root.scale.set(co,co,co),Pe.root.updateMatrix(),Me.setMatrixAt(Ge,Pe.root.matrix),ae.setMatrixAt(Ge,Pe.root.matrix),Ae.setMatrixAt(Ge,Pe.root.matrix);const ho=Math.max(0,Ee-Pe.hoverAmount)*Pt,uo=1-gl*ho;Pe.frontMat.emissiveIntensity=Gt(Ta*uo,vl,Wt),Pe.accentMat.emissiveIntensity=Gt(Pa*uo,Ml,Wt)}Me.instanceMatrix.needsUpdate=!0,ae.instanceMatrix.needsUpdate=!0,Ae.instanceMatrix.needsUpdate=!0;const tt=ps(ue),Rt=(H.active?1:.45)*tt;t.rotation.y=H.smoothX*.052*Rt,t.rotation.x=-H.smoothY*.03*Rt}function ft(){Me.dispose(),ae.dispose(),Ae.dispose();for(const ue of s)ue.dispose();for(const ue of o)ue.dispose()}return{group:t,update:ie,dispose:ft,getInteractiveMeshes:We,setHoveredIndex:nt}}const Il=`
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
`,El=`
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
`,vo=8,_s=96,yo=1.04,Un=3.5*yo,ns=ct[5],Rl=Math.max(ns.pEnd-ns.pStart,1e-6),Na=[-3.5*yo,-2.5*yo,-1.5*yo,-.5*yo,.5*yo,1.5*yo,2.5*yo,3.5*yo],Vn=[{place:"Accelerator",name:"Innovation Labs",height:.68},{place:"Paper",name:"IEEE ICASC",height:.82},{place:"Third",name:"START Hack",height:1},{place:"First",name:"HRT Trading",height:1.24},{place:"Second",name:"HRT Algo",height:1.12},{place:"Best project",name:"TU Sofia",height:.92},{place:"Finale",name:"TUM.ai EHL",height:.82},{place:"National",name:"FTC Robotics",height:.68}],Nl=.95,Vs=384,Jn=128;function kl(e,t){const s=document.createElement("canvas");s.width=Vs,s.height=Jn;const o=new qo(s);o.colorSpace=hs;const n=new wr({map:o,transparent:!0,depthTest:!1,depthWrite:!1,fog:!1,sizeAttenuation:!1,opacity:0}),a=new br(n);return a.center.set(.5,0),a.renderOrder=20,a.userData.skipMorphSample=!0,a.userData.skipSurfaceSample=!0,{sprite:a,draw(i){const r=s.getContext("2d");r&&(r.clearRect(0,0,Vs,Jn),r.textAlign="center",r.fillStyle="#ECEAF4",r.font="500 58px 'Cormorant Garamond', Georgia, serif",r.fillText(e,Vs/2,i?112:62),i||(r.fillStyle="#C4B5FD",r.font="500 34px 'JetBrains Mono', ui-monospace, Menlo, monospace",r.fillText(t,Vs/2,112)),o.needsUpdate=!0)},dispose(){o.dispose(),n.dispose()}}}function ka(e){return e>=1?1:1-Math.pow(2,-10*e)}function Bl(){const t=new Tt;t.moveTo(-5.65,-.058),t.lineTo(-4.15,.012),t.lineTo(-1.85,.052),t.lineTo(0,.072),t.lineTo(1.85,.052),t.lineTo(4.15,.012),t.lineTo(5.65,-.058),t.lineTo(5.25,-.155),t.lineTo(2.4,-.21),t.lineTo(0,-.24),t.lineTo(-2.4,-.21),t.lineTo(-5.25,-.155),t.closePath();const s=new Xe(t,{depth:1.16,bevelEnabled:!0,bevelThickness:.065,bevelSize:.055,bevelOffset:0,bevelSegments:2,curveSegments:12});s.translate(0,0,-.58);const o=s.getAttribute("uv");if(o){for(let n=0;n<o.count;n++)o.setXY(n,o.getX(n)*.24,o.getY(n)*.24);o.needsUpdate=!0}return s.computeVertexNormals(),s}function _l(){const e=new Tt;e.moveTo(-.134,0),e.lineTo(-.11,.98),e.lineTo(.112,.78),e.lineTo(.134,0),e.closePath();const t=new Xe(e,{depth:.2,bevelEnabled:!0,bevelThickness:.022,bevelSize:.018,bevelOffset:0,bevelSegments:2});t.translate(0,0,-.1),t.rotateY(-Math.PI/2);const s=t.getAttribute("position");for(let o=0;o<s.count;o++){const n=s.getX(o),a=s.getY(o)+.016,i=s.getZ(o),r=Te((i+.15)/.3),c=Te(a),h=(1-r*.2)*(1-c*.16);s.setXYZ(o,n*h,a,i)}return s.needsUpdate=!0,t.computeVertexNormals(),t}function Fl(){const e=new Vt(.0095,.011,.74,8,2,!1);e.scale(1,1,.65);const t=e.getAttribute("position");for(let s=0;s<t.count;s++){const o=t.getY(s)+.4,n=Te((o-.03)/.74),a=bn.lerp(.152,.131,n);t.setY(s,o),t.setZ(s,t.getZ(s)+a)}return t.needsUpdate=!0,e.computeVertexNormals(),e}function Dl(){const e=new An(.05,0);return e.scale(.62,1.48,.62),e.computeVertexNormals(),e}function Ll(e){const t=new ke;t.name="HorizonAssembly",t.visible=!0;const s=new ke;t.add(s);const o=Do({mode:ns.modeB,span:3.6,noiseScale:.95,edgeWidth:.04,direction:-1}),n=Bl(),a=new te({color:new I(1447208),emissive:new I(591892),emissiveIntensity:.12,metalness:.88,roughness:.19,normalMap:e.brushedNormal,normalScale:new A(.18,.18),roughnessMap:e.brushedRoughness,envMapIntensity:1.55,opacity:1,depthWrite:!0});Se(a,o,"horizon-v2");const i=new D(n,a);i.castShadow=!1,i.receiveShadow=!1,s.add(i);const r=new St(7.2,.045,.42),c=new te({color:new I("#17152c"),metalness:.86,roughness:.34,envMapIntensity:1.05,opacity:1,depthWrite:!0});Se(c,o,"horizon-v2");const h=new D(r,c);h.position.set(0,-.24,-.02),s.add(h);const d=new ao(60,40);d.rotateX(-Math.PI/2);const u={uOpacity:{value:.96}},l=new pt({uniforms:u,vertexShader:`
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
    `,transparent:!0,depthWrite:!1}),p=new D(d,l);p.userData.skipMorphSample=!0,p.userData.skipSurfaceSample=!0,p.position.set(0,-.024,.45),p.receiveShadow=!1,s.add(p);const m={uTime:{value:0},uIntensity:{value:0},uTickStep:{value:yo*(3.25/Un)},uUnfurl:{value:1},uDeepColor:{value:new I("#6E56CF")},uMidColor:{value:new I("#9B87F5")},uPearlColor:{value:new I("#ECEAF4")}},f=new ao(28,12);f.rotateX(-Math.PI/2);const y=new pt({uniforms:m,transparent:!0,depthWrite:!1,blending:Qt,vertexShader:`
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
    `}),M=new D(f,y);M.userData.skipMorphSample=!0,M.userData.skipSurfaceSample=!0,M.position.set(0,-.015,.88),s.add(M);const b={uTime:{value:0},uIntensity:{value:0},uHaloColor:{value:new I("#6E56CF")},uMidColor:{value:new I("#9B87F5")},uCoreColor:{value:new I("#ECEAF4")}},g=new ao(24,4.2),v=new pt({uniforms:b,transparent:!0,depthWrite:!1,blending:Qt,vertexShader:`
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
    `}),w=new D(g,v);w.userData.skipMorphSample=!0,w.userData.skipSurfaceSample=!0,w.position.set(0,.72,-1.75),s.add(w);const S=new ls([new z(-5.5,.025,.1),new z(-4.15,.084,.1),new z(-1.85,.124,.1),new z(0,.145,.1),new z(1.85,.124,.1),new z(4.15,.084,.1),new z(5.5,.025,.1)],!1,"catmullrom",.5),T=new $o(S,40,.017,8,!1),P={uIntensity:{value:0},uOpacity:{value:.42},uEdgeColor:{value:new I("#6E56CF")},uMidColor:{value:new I("#9B87F5")},uCoreColor:{value:new I("#C4B5FD")}},x=new pt({uniforms:P,transparent:!0,depthWrite:!1,blending:Qt,vertexShader:`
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
    `}),E=new D(T,x);E.userData.skipMorphSample=!0,E.userData.skipSurfaceSample=!0,s.add(E);const B=new $o(S,40,.0075,8,!1),_=new te({color:new I(12891645),emissive:new I(9139445),emissiveIntensity:.78,metalness:.35,roughness:.14,opacity:1,depthWrite:!0});Se(_,o,"horizon-v2");const N=new D(B,_);s.add(N);const U=_l(),O=new te({color:new I(3881060),emissive:new I(723224),emissiveIntensity:.14,metalness:.88,roughness:.18,normalMap:e.brushedNormal,normalScale:new A(.18,.18),envMapIntensity:1.65,opacity:1,depthWrite:!0});Se(O,o,"horizon-v2");const re=new it(U,O,vo);re.instanceMatrix.setUsage(Kt),re.castShadow=!1,re.receiveShadow=!1,s.add(re);const X=new St(.32,.055,.36),de=new te({color:new I(2630982),metalness:.88,roughness:.26,envMapIntensity:1.5,opacity:1,depthWrite:!0});Se(de,o,"horizon-v2");const F=new it(X,de,vo);F.instanceMatrix.setUsage(Kt),s.add(F);const ye=Fl(),oe=new te({color:new I(12891645),emissive:new I(10192885),emissiveIntensity:.62,metalness:.25,roughness:.22,opacity:1,depthWrite:!0});Se(oe,o,"horizon-v2");const le=new it(ye,oe,vo);le.instanceMatrix.setUsage(Kt),s.add(le);const Y=Dl(),R=new Io({color:new I("#C4B5FD"),emissive:new I("#9B87F5"),emissiveIntensity:.92,metalness:.14,roughness:.08,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.65,opacity:1,depthWrite:!0});Se(R,o,"horizon-v2");const Q=new it(Y,R,vo);Q.instanceMatrix.setUsage(Kt),Q.castShadow=!1,Q.receiveShadow=!1,s.add(Q);const J=new ao(.24,1);J.translate(0,.5,0),J.rotateY(Math.PI);const V={uIntensity:{value:0},uColor:{value:new I("#8B74F5")}},L=new pt({uniforms:V,transparent:!0,depthWrite:!1,blending:Qt,vertexShader:`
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
    `}),me=new it(J,L,vo);me.userData.skipMorphSample=!0,me.userData.skipSurfaceSample=!0,me.instanceMatrix.setUsage(Kt),s.add(me);const se=new Vo,pe=new Vo,Z=new Vo;Z.rotation.order="YXZ";const $=new Float32Array(vo),ne=new Float32Array(vo),ee=new Float32Array(vo);let Re=-1,we=null;const Ie=new Float32Array(_s*3),je=new Float32Array(_s),st=new Float32Array(_s),Me=new Float32Array(_s*3),ae=[new I("#9B87F5"),new I("#C4B5FD"),new I("#9D9AB5")],Ae=H=>{const Ce=Math.sin(H*12.9898+78.233)*43758.5453;return Ce-Math.floor(Ce)};for(let H=0;H<_s;H++){const Ce=Ae(H*3+1),Qe=Ae(H*3+2),Fe=Ae(H*3+3);let Ve=(Ce-.5)*11.6;const Pt=Qe*2.2-.35,Le=(Fe-.5)*3.4-.4;Ve<-1.8&&Pt>.9&&(Ve=Math.abs(Ve)),Ie[H*3]=Ve,Ie[H*3+1]=Pt,Ie[H*3+2]=Le,je[H]=Ae(H+101)*Math.PI*2,st[H]=.045+Ae(H+211)*.055;const W=ae[H%ae.length];Me[H*3]=W.r,Me[H*3+1]=W.g,Me[H*3+2]=W.b}const _e=new ro;_e.setAttribute("position",new Ze(Ie,3)),_e.setAttribute("color",new Ze(Me,3)),_e.setAttribute("aPhase",new Ze(je,1)),_e.setAttribute("aSpeed",new Ze(st,1));const qe=typeof window<"u"&&Number.isFinite(window.devicePixelRatio)?window.devicePixelRatio:1,fe=Math.min(Math.max(qe,1),2),Ee={uTime:{value:0},uOpacity:{value:0},uPointScale:{value:38*fe},uParticleMap:{value:e.particle}},$e=new pt({uniforms:Ee,transparent:!0,depthWrite:!1,blending:Qt,vertexShader:`
      ${Il}
      ${El}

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
    `}),We=new gi(_e,$e);We.userData.skipMorphSample=!0,We.userData.skipSurfaceSample=!0,t.add(We);const nt=Vn.map(H=>kl(H.place,H.name));let ie=!1;const ft=H=>{ie=H;for(const Ce of nt)Ce.draw(H)};for(const H of nt)t.add(H.sprite);ft(!1);let ue=!1;document.fonts&&Promise.all([document.fonts.load("500 58px 'Cormorant Garamond'"),document.fonts.load("500 34px 'JetBrains Mono'")]).then(()=>{ue||ft(ie)});let Ue=-1;return{group:t,update(H,Ce,Qe,Fe){if(H<.86){t.visible=!1;return}t.visible=!0;const Ve=Te((H-ns.pStart)/Rl),{assembleB:Pt}=io(Ve),Le=Ft(ns.pStart,.915,H),W=ka(Le),ve=Ft(.915,1,H),be=1-Ft(.985,1,H)*.12,De=Math.sin(Te((H-ns.pStart)/.052)*Math.PI),ce=Fe?.66:1,Ke=Fe?.41:1,ht=.94+.06*W;s.scale.setScalar(ce*ht);const tt=Ke*bn.lerp(.46,1,W);i.scale.set(tt,1,1),h.scale.set(tt,1,1),E.scale.set(tt,1,1),N.scale.set(tt,1,1);const Rt=Fe?.14:-.1-ve*.04,Ge=Fe?bn.lerp(.5,.4,W):bn.lerp(.32,.24,W)-ve*.015,Pe=ps(H),ze=.035*(1-ve*.35)*Pe,Dt=Qe.smoothX*ze,ut=Ge+Qe.smoothY*(ze*.55);s.position.set(0,Rt,0),s.rotation.set(ut,Dt,0),o.uMorphMode.value=ns.modeB,o.uMorphDirection.value=-1,o.uMorphAmount.value=1-Pt,o.uMorphCenter.value.set(0,Fe?.14:-.1,0),a.emissiveIntensity=.12*be,O.emissiveIntensity=.14*be,u.uOpacity.value=.96*Le*be,p.visible=u.uOpacity.value>.002;const xt=.94+Math.sin(Ce*1.15)*.06,at=Le*xt*be,vt=at*.86,Ht=Le*(.9+Math.sin(Ce*.72)*.08)*be+De*.26;P.uIntensity.value=at+De*.58,P.uOpacity.value=.42*Le*be,E.visible=P.uOpacity.value>.002;const eo=Fe?.5:Math.min(2.75,1.72*window.innerWidth/window.innerHeight)/Un,gt=yo*eo;m.uTime.value=Ce,m.uIntensity.value=vt,m.uTickStep.value=gt,m.uUnfurl.value=tt,M.visible=vt>.002,b.uTime.value=Ce,b.uIntensity.value=Ht,w.visible=Ht>.002,V.uIntensity.value=at,me.visible=at>.002,_.emissiveIntensity=(.78*xt+De*.58)*be,oe.emissiveIntensity=.62*xt*be,R.emissiveIntensity=(.92*xt+De*.34)*be;const kt=.32,ge=Math.min(H,.94);if(Math.abs(ge-Re)>1e-5||Fe!==we||eo!==Ue){Ue=eo,Re=ge,we=Fe;for(let K=0;K<vo;K++){const xe=Na[K]*eo,At=Math.abs(Na[K])/Un*.35,yt=Ft(.878+At*.016,.916+At*.012,H),Ot=ka(yt),ot=Vn[K].height*Math.max(.001,Ot);ee[K]=xe,$[K]=ot,ne[K]=Ot,se.position.set(xe,0,-.02),se.rotation.set(0,kt,0),se.scale.set(1,ot,1),se.updateMatrix(),re.setMatrixAt(K,se.matrix),le.setMatrixAt(K,se.matrix),se.position.set(xe,.018,-.02),se.rotation.set(0,kt,0),se.scale.set(1,Math.max(.001,Ot),1),se.updateMatrix(),F.setMatrixAt(K,se.matrix),Z.position.set(xe,-.011,.56),Z.rotation.set(Math.PI/2,kt,0),Z.scale.set(1,ot*.9,1),Z.updateMatrix(),me.setMatrixAt(K,Z.matrix)}re.instanceMatrix.needsUpdate=!0,F.instanceMatrix.needsUpdate=!0,le.instanceMatrix.needsUpdate=!0,me.instanceMatrix.needsUpdate=!0}for(let K=0;K<vo;K++){const xe=$[K]+.13+.04*Math.sin(Ce*.85+K*.9),Je=Math.max(.001,ne[K]);pe.position.set(ee[K],xe,-.02),pe.rotation.set(0,kt+Ce*.32+K*.42,0),pe.scale.setScalar(Je),pe.updateMatrix(),Q.setMatrixAt(K,pe.matrix)}Q.instanceMatrix.needsUpdate=!0,Fe!==ie&&ft(Fe);const Mt=Ft(.914,.934,H),k=(Fe?34:46)*(Fe?.89:.768)/window.innerHeight;s.updateMatrix();for(let K=0;K<vo;K++){const{sprite:xe}=nt[K];xe.visible=Mt>.01&&(!Fe||Vn[K].height>Nl),xe.visible&&(xe.position.set(ee[K],$[K]+.27,-.02).applyMatrix4(s.matrix),xe.scale.set(k*Vs/Jn,k,1),xe.material.opacity=Mt)}const he=Le*.34*be;Ee.uTime.value=Ce,Ee.uOpacity.value=he,We.visible=he>.002,We.position.x=Qe.smoothX*.18*Pe,We.position.y=Qe.smoothY*.08*Pe},dispose(){ue=!0;for(const H of nt)H.dispose();n.dispose(),a.dispose(),r.dispose(),c.dispose(),d.dispose(),l.dispose(),f.dispose(),y.dispose(),g.dispose(),v.dispose(),T.dispose(),x.dispose(),B.dispose(),_.dispose(),U.dispose(),O.dispose(),X.dispose(),de.dispose(),ye.dispose(),oe.dispose(),Y.dispose(),R.dispose(),J.dispose(),L.dispose(),_e.dispose(),$e.dispose()}}}const oo=18,Ba=12,_a=24,En=[-.76,0,.76],Rn=.035,Gl=.036,Sn=.28,Fa=.065,ea=.46,Br=.14,zl=.085,Ol=ea*.5+Br,Wl=3.8,Ul="monolith-glass-diffraction-v1",ta=[[.03,-1.78],[.34,-1.78],[.54,-1.56],[.54,-.96],[.46,-.82],[.46,-.46],[.56,-.32],[.56,.34],[.46,.48],[.46,.84],[.54,.98],[.54,1.54],[.24,1.78],[.03,1.78]],Nn=[[.03,1.78],[.03,.88],[.18,.72],[.18,-.72],[.03,-.88],[.03,-1.78]];function ra(e,t){const s=so(e,!1);for(const o of e)o.dispose();if(!s)throw new Error(`MonolithAssembly: failed to merge ${t}`);return s}function _r(e,t){const s=Math.abs(e);let o=0;s<=Sn?o=Fa*Te((s-.03)/(Sn-.03)):o=Fa*Te((.56-s)/(.56-Sn));let n=0;for(let a=0;a<En.length;a++){const i=Math.abs(t-En[a]);if(i<Rn){const r=1-i/Rn;r>n&&(n=r)}}return o-n*Gl}function hn(e,t,s){const o=e.attributes.position,n=e.attributes.uv,a=Math.floor(o.count/3),i=[],r=[],c=!!n,h=1e-6,d=(l,p,m,f,y)=>{i.push(l,p,m),c&&r.push(f,y)};for(let l=0;l<a;l++){const p=l*3,m=p+1,f=p+2,y=[[o.getX(p),o.getY(p),o.getZ(p),c?n.getX(p):0,c?n.getY(p):0,(t===0?o.getX(p):o.getY(p))-s],[o.getX(m),o.getY(m),o.getZ(m),c?n.getX(m):0,c?n.getY(m):0,(t===0?o.getX(m):o.getY(m))-s],[o.getX(f),o.getY(f),o.getZ(f),c?n.getX(f):0,c?n.getY(f):0,(t===0?o.getX(f):o.getY(f))-s]],M=[],b=[];for(let F=0;F<3;F++)y[F][5]>=h?M.push(F):y[F][5]<=-h&&b.push(F);if(M.length===0||b.length===0){for(let F=0;F<3;F++)d(y[F][0],y[F][1],y[F][2],y[F][3],y[F][4]);continue}let g=-1;if(M.length===1&&b.length===2?g=M[0]:b.length===1&&M.length===2&&(g=b[0]),g===-1){const F=M[0]!==0&&b[0]!==0?0:M[0]!==1&&b[0]!==1?1:2,ye=(F+1)%3,oe=(F+2)%3,le=y[F],Y=y[ye],R=y[oe],Q=Y[5]/(Y[5]-R[5]),J=Y[0]+(R[0]-Y[0])*Q,V=Y[1]+(R[1]-Y[1])*Q,L=Y[2]+(R[2]-Y[2])*Q,me=Y[3]+(R[3]-Y[3])*Q,se=Y[4]+(R[4]-Y[4])*Q;d(le[0],le[1],le[2],le[3],le[4]),d(Y[0],Y[1],Y[2],Y[3],Y[4]),d(J,V,L,me,se),d(le[0],le[1],le[2],le[3],le[4]),d(J,V,L,me,se),d(R[0],R[1],R[2],R[3],R[4]);continue}const v=y[g],w=y[(g+1)%3],S=y[(g+2)%3],T=v[5]/(v[5]-w[5]),P=v[5]/(v[5]-S[5]),x=v[0]+(w[0]-v[0])*T,E=v[1]+(w[1]-v[1])*T,B=v[2]+(w[2]-v[2])*T,_=v[3]+(w[3]-v[3])*T,N=v[4]+(w[4]-v[4])*T,U=v[0]+(S[0]-v[0])*P,O=v[1]+(S[1]-v[1])*P,re=v[2]+(S[2]-v[2])*P,X=v[3]+(S[3]-v[3])*P,de=v[4]+(S[4]-v[4])*P;d(v[0],v[1],v[2],v[3],v[4]),d(x,E,B,_,N),d(U,O,re,X,de),d(x,E,B,_,N),d(w[0],w[1],w[2],w[3],w[4]),d(S[0],S[1],S[2],S[3],S[4]),d(x,E,B,_,N),d(S[0],S[1],S[2],S[3],S[4]),d(U,O,re,X,de)}const u=new ro;return u.setAttribute("position",new is(i,3)),c&&u.setAttribute("uv",new is(r,2)),e.dispose(),u}function Vl(e,t=.91){const s=e.attributes.position,o=s.count,n=Math.floor(o/3),a=new Float32Array(n*3),i=new Float32Array(n),r=new Map;for(let h=0;h<n;h++){const d=h*3,u=d+1,l=d+2,p=s.getX(d),m=s.getY(d),f=s.getZ(d),y=s.getX(u)-p,M=s.getY(u)-m,b=s.getZ(u)-f,g=s.getX(l)-p,v=s.getY(l)-m,w=s.getZ(l)-f,S=M*w-b*v,T=b*g-y*w,P=y*v-M*g,x=Math.hypot(S,T,P),E=h*3;x>1e-8?(a[E]=S/x,a[E+1]=T/x,a[E+2]=P/x,i[h]=x):(a[E]=0,a[E+1]=0,a[E+2]=1,i[h]=0);for(let B=0;B<3;B++){const _=d+B,N=`${Math.round(s.getX(_)*1e3)},${Math.round(s.getY(_)*1e3)},${Math.round(s.getZ(_)*1e3)}`;let U=r.get(N);U||(U=[],r.set(N,U)),U.push(h)}}const c=new Float32Array(o*3);for(let h=0;h<n;h++){const d=h*3,u=a[d],l=a[d+1],p=a[d+2];for(let m=0;m<3;m++){const f=h*3+m,y=`${Math.round(s.getX(f)*1e3)},${Math.round(s.getY(f)*1e3)},${Math.round(s.getZ(f)*1e3)}`,M=r.get(y);let b=0,g=0,v=0;if(M)for(let T=0;T<M.length;T++){const P=M[T],x=P*3,E=a[x],B=a[x+1],_=a[x+2];if(u*E+l*B+p*_>=t){const N=i[P];b+=E*N,g+=B*N,v+=_*N}}const w=Math.hypot(b,g,v),S=f*3;w>1e-8?(c[S]=b/w,c[S+1]=g/w,c[S+2]=v/w):(c[S]=u,c[S+1]=l,c[S+2]=p)}}e.setAttribute("normal",new Ze(c,3))}function ia(e,t=.45){const s=e.attributes.position,o=e.attributes.normal;if(!s||!o)return;let n=e.attributes.uv;(!n||n.count!==s.count)&&(n=new Ze(new Float32Array(s.count*2),2),e.setAttribute("uv",n));for(let a=0;a<s.count;a++){const i=s.getX(a),r=s.getY(a),c=s.getZ(a),h=o.getX(a),d=o.getZ(a),u=(Math.abs(h)>Math.abs(d)?c:i)*t,l=r*t;n.setXY(a,u,l)}n.needsUpdate=!0}function Hl(e){const t=[...ta,...Nn.slice(1,Nn.length-1)],s=e===1?t:t.slice().reverse().map(([n,a])=>[-n,a]),o=new Tt;o.moveTo(s[0][0],s[0][1]);for(let n=1;n<s.length;n++)o.lineTo(s[n][0],s[n][1]);return o.closePath(),o}function Da(e){const t=Hl(e),s=new Xe(t,{depth:ea,bevelEnabled:!0,bevelThickness:Br,bevelSize:zl,bevelSegments:3,curveSegments:8});s.translate(0,0,-ea*.5),s.computeBoundingBox();let o=1;if(s.boundingBox){const i=s.boundingBox.max.y-s.boundingBox.min.y;i>0&&(o=Wl/i,s.scale(1,o,1))}let n=s;n=hn(n,0,e*Sn);for(let i=0;i<En.length;i++){const r=En[i];n=hn(n,1,r-Rn),n=hn(n,1,r),n=hn(n,1,r+Rn)}const a=n.attributes.position;for(let i=0;i<a.count;i++){const r=a.getX(i),c=a.getY(i),h=a.getZ(i),d=Be(.18,.3,Math.abs(h));if(d>0){const u=h>=0?1:-1,l=_r(r,c)*d;a.setZ(i,h+u*l)}}return a.needsUpdate=!0,Vl(n,.91),ia(n,.45),n.computeBoundingSphere(),{geometry:n,scaleY:o}}function un(e,t,s,o,n,a,i,r){const c=e.map(([l,p])=>[(l+n)*t,p*s]),h=[],d=.022;for(let l=0;l<c.length;l++){const p=c[l];if(l>0&&l<c.length-1){const m=c[l-1],f=c[l+1],y=Math.hypot(p[0]-m[0],p[1]-m[1]),M=Math.hypot(f[0]-p[0],f[1]-p[1]),b=Math.min(d,y*.28),g=Math.min(d,M*.28);y>1e-4&&h.push([p[0]-(p[0]-m[0])/y*b,p[1]-(p[1]-m[1])/y*b]),M>1e-4&&h.push([p[0]+(f[0]-p[0])/M*g,p[1]+(f[1]-p[1])/M*g])}else h.push(p)}const u=[];for(const l of[1,-1]){const p=h.map(([f,y])=>{const M=l*(Ol+a+_r(f,y));return new z(f,y,M)}),m=new ls(p,!1,"centripetal",.08);u.push(new $o(m,i,o,r,!1))}return ra(u,"shell contour tube")}function Xl(){const t=new Tt;for(let n=0;n<6;n++){const a=n/6*Math.PI*2+Math.PI/6,i=Math.cos(a)*.36,r=Math.sin(a)*.36;n===0?t.moveTo(i,r):t.lineTo(i,r)}t.closePath();const s=new Xe(t,{depth:2.32,bevelEnabled:!0,bevelThickness:.14,bevelSize:.065,bevelSegments:3,curveSegments:1});s.translate(0,0,-1.16),s.rotateX(Math.PI/2);const o=s;return o.computeVertexNormals(),o.computeBoundingSphere(),o}function Yl(){const e=[];for(let o=0;o<Ba;o++){const n=o/Ba*Math.PI*2,a=new St(.01,2.1,.085);a.translate(0,0,.145),a.rotateY(n),e.push(a)}const s=ra(e,"diffraction ribs");return s.computeBoundingSphere(),s}function La(e,t,s,o){const n=e+(t-e)*.55,a=Math.min(.025,s*.32),i=[new A(e+a,-s),new A(n,-s),new A(n,-s*.62),new A(t-a,-s*.62),new A(t,-s*.62+a)],r=t+.014,c=.008;o?i.push(new A(t,-s*.24),new A(t-.032,-s*.15),new A(t-.032,s*.15),new A(t,s*.24)):i.push(new A(t,-s*.22),new A(r,-s*.22+c),new A(r,s*.22-c),new A(t,s*.22)),i.push(new A(t,s*.62-a),new A(t-a,s*.62),new A(n,s*.62),new A(n,s),new A(e+a,s),new A(e,s-a),new A(e,-s+a),new A(e+a,-s));const h=new no(i,56);return h.computeVertexNormals(),ia(h,.45),h}function ql(e){const t=[];for(let o=0;o<_a;o++){const n=o%6===0,a=o/_a*Math.PI*2,i=n?.068:.042,r=n?.014:.01,c=n?.028:.022,h=new St(r,i,c);h.translate(0,0,e-.012),h.rotateY(a),t.push(h)}const s=ra(t,"ringMid notches");return s.computeBoundingSphere(),s}function $l(){const e=new Tt;e.moveTo(-.2,-.075),e.lineTo(.16,-.075),e.lineTo(.23,-.02),e.lineTo(.23,.02),e.lineTo(.16,.075),e.lineTo(-.2,.075),e.lineTo(-.24,.032),e.lineTo(-.24,-.032),e.closePath();const t=new Xe(e,{depth:.022,bevelEnabled:!0,bevelThickness:.004,bevelSize:.008,bevelSegments:1,curveSegments:1});return t.translate(0,0,-.011),t.rotateX(Math.PI/2),t.computeVertexNormals(),ia(t,.65),t}function Zl(e,t,s){Se(e,t,"glass");const o=e.onBeforeCompile;e.customProgramCacheKey=()=>Ul,e.onBeforeCompile=(n,a)=>{o.call(e,n,a),n.uniforms.uDiffTime=s,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
`)},e.needsUpdate=!0}function jl(e){const t=new ke;t.name="MonolithAssembly";const s=new ke;s.name="MonolithPivot",t.add(s);const o=new ke;o.name="MonolithSolids",s.add(o);const n=[],a=[],i=ct[0],r=Do({mode:i.modeA,span:2.6,noiseScale:.95,edgeWidth:.04,peelAmp:.14,swirlAmp:.09,peelBand:.18,direction:1}),c={value:0},h=Da(1),d=Da(-1);n.push(h.geometry,d.geometry);const u=new te({color:3749976,emissive:new I("#131126"),emissiveIntensity:.2,metalness:.8,roughness:.3,normalMap:e.brushedNormal,normalScale:new A(.2,.2),roughnessMap:e.brushedRoughness,envMapIntensity:1.55,transparent:!1,opacity:1,depthWrite:!0});a.push(u),Se(u,r);const l=new D(h.geometry,u);l.name="MonolithShellRight";const p=new D(d.geometry,u);p.name="MonolithShellLeft",o.add(p,l);const m=un(Nn,1,h.scaleY,.011,.004,-.006,72,8),f=un(Nn,-1,d.scaleY,.011,.004,-.006,72,8);n.push(m,f);const y=new te({color:new I("#9B87F5"),emissive:new I("#9B87F5"),emissiveIntensity:.8,roughness:.18,metalness:.22,transparent:!1,opacity:1,depthWrite:!0});a.push(y),Se(y,r);const M=new D(m,y);M.name="MonolithInnerWaveguideRight";const b=new D(f,y);b.name="MonolithInnerWaveguideLeft",l.add(M),p.add(b);const g=un(ta,1,h.scaleY,.0075,.002,-.002,96,8),v=un(ta,-1,d.scaleY,.0075,.002,-.002,96,8);n.push(g,v);const w=new te({color:new I("#B8B4D4"),metalness:.94,roughness:.18,envMapIntensity:1.65,transparent:!1,opacity:1,depthWrite:!0});a.push(w),Se(w,r);const S=new D(g,w);S.name="MonolithChamferRibRight";const T=new D(v,w);T.name="MonolithChamferRibLeft",l.add(S),p.add(T);const P=Xl();n.push(P);const x=new Io({color:5324704,emissive:new I("#2a1f58"),emissiveIntensity:.32,roughness:.1,metalness:.08,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:2,transparent:!0,opacity:.74,depthWrite:!1});a.push(x),Zl(x,r,c);const E=new D(P,x);E.name="OpticalGlassCore",E.renderOrder=2,o.add(E);const B=new Vt(.025,.025,2.75,16);n.push(B);const _=new te({color:new I("#9B87F5"),emissive:new I("#9B87F5"),emissiveIntensity:1,roughness:.15,metalness:.1,transparent:!1,opacity:1,depthWrite:!0});a.push(_),Se(_,r);const N=new D(B,_);N.name="OpticalCoreFilament",N.renderOrder=1,E.add(N);const U=Yl();n.push(U);const O=new te({color:new I("#7C69DB"),emissive:new I("#6E56CF"),emissiveIntensity:.42,metalness:.86,roughness:.2,envMapIntensity:1.5,transparent:!1,opacity:1,depthWrite:!0});a.push(O),Se(O,r);const re=new D(U,O);re.name="OpticalDiffractionRibs",re.renderOrder=1,E.add(re);const X=La(.45,.62,.11,!1),de=La(.49,.74,.15,!0),F=ql(.74);n.push(X,de,F);const ye=new te({color:new I("#2b2844"),metalness:.86,roughness:.26,normalMap:e.brushedNormal,normalScale:new A(.12,.12),roughnessMap:e.brushedRoughness,envMapIntensity:1.35,transparent:!1,opacity:1,depthWrite:!0});a.push(ye),Se(ye,r);function oe(fe,Ee,$e){const We=new D(Ee,ye);return We.name=fe,We.position.y=$e,o.add(We),We}const le=oe("CalibrationRingTop",X,.76),Y=oe("CalibrationRingMid",de,0),R=oe("CalibrationRingBottom",X,-.76),Q=new D(F,w);Q.name="CalibrationRingMidNotches",Y.add(Q);const J=$l();n.push(J);const V=new Io({color:16777215,metalness:.85,roughness:.18,emissive:new I("#6E56CF"),emissiveIntensity:.08,clearcoat:1,clearcoatRoughness:.14,normalMap:e.brushedNormal,normalScale:new A(.08,.08),roughnessMap:e.brushedRoughness,envMapIntensity:1.65,transparent:!1,opacity:1,depthWrite:!0});a.push(V),Se(V,r);const L=new it(J,V,oo);L.name="SignalLamellae",L.instanceMatrix.setUsage(Kt),o.add(L);const me=new Float32Array(oo),se=new Float32Array(oo),pe=new Float32Array(oo),Z=new Float32Array(oo),$=new Float32Array(oo),ne=new Float32Array(oo),ee=new Float32Array(oo),Re=new I("#2B2848"),we=new I("#9B87F5");for(let fe=0;fe<oo;fe++){const Ee=fe/(oo-1)-.5,$e=fe/oo*Math.PI*2+.35;me[fe]=Ee,se[fe]=Math.cos($e),pe[fe]=Math.sin($e),Z[fe]=Ee*1.64,$[fe]=Ee*2.42,ne[fe]=-$e+Math.PI*.5,ee[fe]=Ee*.32,L.setColorAt(fe,fe%2===1?we:Re)}L.instanceColor&&(L.instanceColor.needsUpdate=!0);const Ie=new Vo,je=new z;let st=Number.NaN,Me=Number.NaN,ae=Number.NaN,Ae=null;function _e(fe,Ee,$e,We){const nt=Te(fe);if(nt>=.265){t.visible=!1;return}t.visible=!0;const ie=Ft(.085,.17,nt);We?(t.position.set(0,.92+.14*ie,0),t.scale.setScalar(.72-.18*ie),Ae=!0):Ae!==!1&&(t.position.set(0,.06,0),t.scale.setScalar(.9),Ae=!1);const ft=Te((nt-i.pStart)/(i.pEnd-i.pStart)),ue=io(ft).dissolveA;r.uMorphAmount.value=ue,r.uMorphMode.value=i.modeA,r.uMorphDirection.value=1,t.parent?(t.updateWorldMatrix(!0,!1),t.getWorldPosition(je)):je.copy(t.position),r.uMorphCenter.value.copy(je),c.value=Ee;const Ue=1-Be(.14,.2,nt);s.position.y=Math.sin(Ee*.85)*.055*Ue;const H=ps(nt),Ce=($e.active?1:.35)*H,Qe=1-.55*ie,Fe=$e.smoothX*.22*Ce*Qe,Ve=$e.smoothY*.14*Ce*Qe,W=(.24+.35*Be(0,.11,nt))*(1-ie)+Math.PI*ie;s.rotation.y=W+Fe+Math.sin(Ee*.42)*.04*(1-ie)*Ue,s.rotation.x=Ve+Math.cos(Ee*.38)*.025*(1-ie)*Ue,y.emissiveIntensity=.8+.55*ie;const ve=.015+1.265*ie,be=-.18*ie;if(p.position.set(-ve,0,be),p.rotation.z=.08*ie,l.position.set(ve,0,be),l.rotation.z=-.08*ie,E.position.set(0,.06*ie,.22*ie),E.rotation.y=-.45*ie+Ee*.12,le.position.y=.76+.58*ie,le.scale.setScalar(1+.14*ie),le.rotation.set(.22*ie,Ee*.18,-.14*ie),Y.position.y=0,Y.scale.setScalar(1+.2*ie),Y.rotation.set(-.18*ie,-Ee*.14,.16*ie),R.position.y=-.76-.58*ie,R.scale.setScalar(1+.14*ie),R.rotation.set(.22*ie,Ee*.16,.14*ie),Math.abs(Ee-st)>=1e-5||Math.abs(ie-Me)>=1e-5||Math.abs(Ue-ae)>=1e-5){const ce=.78*ie,Ke=1+.2*ie,ht=.014*(1-ie*.5)*Ue,tt=Ee*1.4,Rt=Ee*.7,Ge=.1*ie,Pe=.26*ie;for(let ze=0;ze<oo;ze++){const Dt=se[ze],ut=pe[ze],xt=Z[ze],at=Math.sin(tt+ze*.45)*ht;Ie.position.set(Dt*ce,xt+($[ze]-xt)*ie+at,ut*ce);const vt=ee[ze]+Math.sin(Rt+ze*.25)*.04*Ue;Ie.rotation.set(.18+Ge*Dt,vt+(ne[ze]-vt)*ie,Pe*ut),Ie.scale.set(Ke,1,Ke),Ie.updateMatrix(),L.setMatrixAt(ze,Ie.matrix)}L.instanceMatrix.needsUpdate=!0,st=Ee,Me=ie,ae=Ue}}function qe(){for(const fe of n)fe.dispose();for(const fe of a)fe.dispose()}return{group:t,update:_e,dispose:qe}}const Et=1.75,dt=1.55,bt=240,mt=210,Jt=bt+1,Lo=Jt*(mt+1),qs=.78,$s=-1.12;function Fr(e){let t=e;return()=>{t=t+1831565813|0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function pn(e,t){let s=Math.imul(e,374761393)+Math.imul(t,668265263);return s=Math.imul(s^s>>>13,1274126177),((s^s>>>16)>>>0)/4294967296}function dn(e,t){const s=Math.floor(e),o=Math.floor(t);let n=e-s,a=t-o;n=n*n*n*(n*(n*6-15)+10),a=a*a*a*(a*(a*6-15)+10);const i=pn(s,o),r=pn(s+1,o),c=pn(s,o+1),h=pn(s+1,o+1);return(i+(r-i)*n+(c-i)*a+(i-r-c+h)*n*a)*2-1}function tn(e,t){let s=e.slice(),o=new Float32Array(Lo);const n=1/(t*2+1);for(let a=0;a<2;a++)for(const[i,r,c,h]of[[mt+1,Jt,1,Jt],[Jt,mt+1,Jt,1]]){const d=r-1;for(let u=0;u<i;u++){const l=u*h;let p=0;for(let m=-t;m<=t;m++)p+=s[l+Math.min(d,Math.max(0,m))*c];for(let m=0;m<r;m++)o[l+m*c]=p*n,p+=s[l+Math.min(d,m+t+1)*c]-s[l+Math.max(0,m-t)*c]}[s,o]=[o,s]}return s}function Ql(){const e=Fr(20417),t=()=>(e()+e()+e()-1.5)*1.15,s=new Float32Array(Lo),o=3.2,n=(a,i,r,c)=>{const h=c*3,d=e()*Math.PI,u=Math.cos(d),l=Math.sin(d),p=1+e()*.55,m=e()*Math.PI*2,f=.1+e()*.16,y=2.3+e()*.5,M=Math.max(0,Math.ceil((a-h+Et)/(2*Et)*bt)),b=Math.min(bt,Math.floor((a+h+Et)/(2*Et)*bt)),g=Math.max(0,Math.ceil((i-h+dt)/(2*dt)*mt)),v=Math.min(mt,Math.floor((i+h+dt)/(2*dt)*mt));for(let w=g;w<=v;w++){const S=w/mt*2*dt-dt-i;for(let T=M;T<=b;T++){const P=T/bt*2*Et-Et-a,x=(P*u+S*l)/p,E=-P*l+S*u,B=Math.atan2(E,x),_=Math.sqrt(x*x+E*E)/c*(1+f*Math.sin(3*B+m)+f*.6*Math.sin(2*B-m));if(_>3)continue;const N=r*Math.max(0,Math.exp(-.62*Math.pow(_,y))-.02);N<=0||(s[w*Jt+T]+=Math.pow(N,o))}}};for(let a=0;a<74;a++){const i=e(),r=.31*(.5+Math.sin(i*Math.PI)*.8),c=Math.pow(e(),1.7);n(-1.12+i*1.95+t()*r*.7,-.02+i*.72+Math.sin(i*5)*.09+t()*r,.035+c*.165,.045+c*.062+e()*.02)}for(let a=0;a<17;a++){const i=Math.pow(e(),1.5);n(-.58+t()*.42,-1.02+t()*.17,.03+i*.12,.05+i*.06)}for(let a=0;a<30;a++)n((e()*2-1)*1.55,(e()*2-1)*1.35,.015+e()*e()*.07,.035+e()*.03);for(let a=0;a<Lo;a++)s[a]=Math.pow(s[a],1/o);return tn(s,2)}function Kl(e){const t=tn(e,3),s=tn(e,9),o=new Float32Array(Lo);for(let n=0;n<Lo;n++){const a=Math.max(0,t[n]-e[n])*26+Math.max(0,s[n]-e[n])*11;o[n]=1/(1+a)}return o}function Dr(){const e=Ql(),t=tn(e,5),s=tn(e,11),o=Array.from({length:7},()=>new Float32Array(Lo));for(let n=0;n<=mt;n++){const a=n/mt*2*dt-dt;for(let i=0;i<=bt;i++){const r=i/bt*2*Et-Et,c=n*Jt+i,h=r/Et,d=a/dt,u=dn(r*.9+3.1,a*.9+7.7),l=dn(r*2.1+11.3,a*2.3+1.9),p=dn(r*5.2+5.9,a*6.1+4.2),m=dn(r*13+1.3,a*15+9.4),f=-.2+.1*h*h+.07*d*d+.05*h*Math.max(0,h)*(1-d)+.02*u+.006*l,y=r-.16,M=a+.32,b=y*y+M*M,g=Math.exp(-b/.072),v=Math.exp(-b/.34),w=Math.exp(-Math.pow(Math.sqrt(b)-.62,2)/.09),S=f+.052+.002*m+e[c],T=f+.052+.158+.03*v+.42*t[c]+.006*p+.0025*m,P=S+.05,x=T-P,E=.5*(T+P+Math.sqrt(x*x+9e-4)),_=f+.21+.108*(1-.72*g)+.03*v+.2*s[c]+.008*l+.003*p-E-.03,N=E+.03+.5*(_+Math.sqrt(_*_+6e-4)),U=N+.185*(1-.6*v*.35-.8*g)+.03*w+.012*l-.1*s[c],O=U+(.052+.018*h)*(1-.88*g)+.014*u*(1-g)+.002*p;o[5][c]=f,o[4][c]=S,o[3][c]=E,o[2][c]=N,o[1][c]=U,o[0][c]=Math.max(O,U+.008),o[6][c]=f-.36-.05*l-.018*p-.03*u}}return{surfaces:o,drusen:e,occlusion:o.slice(0,6).map(Kl)}}const Tn=64;function Jl(){const e=Lr();for(;;){const t=e.next();if(t.done)return t.value}}function*Lr(){const e=Tn,t=Fr(77),s=new Uint8Array(e*e*e*4),o=new Float32Array(e*e*e);for(let v=0;v<o.length;v++)o[v]=t();const n=v=>Float32Array.from({length:v**3},t),a=8,i=16,r=n(a),c=n(i),h=v=>{const w=new Int32Array(e),S=new Int32Array(e),T=new Float32Array(e);for(let P=0;P<e;P++){const x=P/e*v;w[P]=Math.floor(x),S[P]=(w[P]+1)%v;const E=x-w[P];T[P]=E*E*(3-2*E)}return{a:w,b:S,f:T}},d=h(a),u=h(i),l=(v,w,S,T,P,x)=>{const E=S.f[T],B=S.f[P],_=S.f[x],N=(re,X)=>{const de=(X*w+re)*w;return v[de+S.a[T]]*(1-E)+v[de+S.b[T]]*E},U=N(S.a[P],S.a[x])*(1-B)+N(S.b[P],S.a[x])*B,O=N(S.a[P],S.b[x])*(1-B)+N(S.b[P],S.b[x])*B;return U*(1-_)+O*_},p=6,m=e/p,f=n(p),y=n(p),M=n(p),b=n(p),g=v=>(v+e)%e;for(let v=0,w=0;v<e;v++){yield;const S=Math.floor(v/m);for(let T=0;T<e;T++){const P=Math.floor(T/m);for(let x=0;x<e;x++,w++){const E=Math.floor(x/m);let B=9;for(let N=-1;N<=1;N++){const U=(S+N+p)%p;for(let O=-1;O<=1;O++){const re=(P+O+p)%p;for(let X=-1;X<=1;X++){const de=(E+X+p)%p,F=(U*p+re)*p+de,ye=(E+X+f[F])*m-x,oe=(P+O+y[F])*m-T,le=(S+N+M[F])*m-v,Y=(ye*ye+oe*oe+le*le)/(.35+.9*b[F]);Y<B*m*m&&(B=Y/(m*m))}}}const _=w*4;s[_]=o[w]*255,s[_+1]=(l(r,a,d,x,T,v)*.68+l(c,i,u,x,T,v)*.32)*255,s[_+2]=Math.min(1,Math.sqrt(B))*255,s[_+3]=(o[w]*.4+(o[g(x+1)+(T+v*e)*e]+o[g(x-1)+(T+v*e)*e])*.18+(o[x+(g(T+1)+v*e)*e]+o[x+(g(T-1)+v*e)*e])*.12)*255}}}return s}const go=e=>e.toFixed(5),mn=[{name:"ILM / RNFL",color:"#6E4256"},{name:"GCL + IPL",color:"#3E8290"},{name:"INL / OPL",color:"#6E68A8"},{name:"ONL / IS-OS",color:"#5B1C9E"},{name:"RPE",color:"#453A9C"},{name:"Choroid / BG",color:"#4C5A59"}],Ga=e=>`mat3(${e.elements.map(t=>t.toFixed(6)).join(", ")})`,e0=new Cn().set(.59719,.35458,.04823,.076,.90834,.01566,.0284,.13383,.83777),t0=new Cn().set(1.60475,-.53108,-.07367,-.10208,1.10813,-.00605,-.00327,-.07276,1.07602),o0=`
  vec3 display(vec3 c) {
    vec3 o = clamp(${Ga(t0.clone().invert())} * min(c, 0.92), 0.0, 0.94);
    vec3 a = 1.0 - 0.983729 * o;
    vec3 b = 0.0245786 - 0.432951 * o;
    vec3 v = (-b + sqrt(b * b + 4.0 * a * (0.238081 * o + 0.000090537))) / (2.0 * a);
    return max(${Ga(e0.clone().invert())} * v, 0.0) * ${(.6/1.12).toFixed(6)};
  }
`,s0=`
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
`,n0=`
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

  ${o0}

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

    vec2 uv = (vec2((vP.x + ${go(Et)}) * ${go(bt/(2*Et))}, (vP.z + ${go(dt)}) * ${go(mt/(2*dt))}) + 0.5) / vec2(${go(bt+1)}, ${go(mt+1)});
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
        float ex = ${go(Et)} - abs(vP.x);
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
`;function Fs(e,t,s,o={}){return new pt({name:`Retina_${e}`,defines:{[e]:1},uniforms:{...s,...t,uIndex:{value:0},uFade:{value:1},uCore:{value:1},...o},vertexShader:`uniform float uScan;
${s0}`,fragmentShader:`uniform float uScan;
${n0}`,transparent:!0,side:rs,depthWrite:e==="SLAB"})}const Ds=ct[1],Ls=ct[2],a0=.34,r0=.53,za=.392,i0=.478,Oa=25,Jo=4,l0=[0,1.05,.69,.36,0,0],es=[.08,.24],Oo=[.26,.35],Wa=[0,.35,.365,.38,0,0],Ua=[Oo[1],.58,.65,.72,9,Oo[1]],c0=.06,h0=.22,u0=[{t:0,yaw:.84,pitch:.18,scale:.84,x:.92,y:.4},{t:.16,yaw:.72,pitch:.24,scale:.84,x:.92,y:.4},{t:.26,yaw:.55,pitch:.31,scale:.84,x:.92,y:.42},{t:.36,yaw:.5,pitch:.32,scale:.82,x:.86,y:.34},{t:.48,yaw:.48,pitch:.31,scale:.82,x:.74,y:.06},{t:.6,yaw:.48,pitch:.32,scale:.82,x:.72,y:.08},{t:.74,yaw:.48,pitch:.35,scale:.88,x:.66,y:.36},{t:.88,yaw:.5,pitch:.36,scale:1,x:.6,y:.56},{t:1,yaw:.52,pitch:.36,scale:1.06,x:.62,y:.64}],p0=[{t:0,yaw:.84,pitch:.18,scale:.5,x:0,y:.76},{t:.16,yaw:.72,pitch:.24,scale:.5,x:0,y:.76},{t:.26,yaw:.55,pitch:.31,scale:.5,x:0,y:.8},{t:.36,yaw:.5,pitch:.33,scale:.47,x:-.08,y:.76},{t:.48,yaw:.48,pitch:.33,scale:.4,x:-.35,y:.52},{t:.6,yaw:.48,pitch:.35,scale:.4,x:-.35,y:.54},{t:.74,yaw:.48,pitch:.38,scale:.45,x:-.32,y:.7},{t:.88,yaw:.5,pitch:.4,scale:.53,x:0,y:.78},{t:1,yaw:.52,pitch:.4,scale:.55,x:0,y:.8}],d0=["yaw","pitch","scale","x","y"];function m0(e,t,s){let o=0;for(;o<e.length-2&&t>e[o+1].t;)o++;const n=e[o],a=e[o+1],i=e[Math.max(0,o-1)],r=e[Math.min(e.length-1,o+2)],c=a.t-n.t,h=Te((t-n.t)/c),d=h*h,u=d*h;for(const l of d0){const p=i===n?0:(a[l]-i[l])/(a.t-i.t)*c,m=r===a?0:(r[l]-n[l])/(r.t-n.t)*c;s[l]=n[l]*(2*u-3*d+1)+p*(u-2*d+h)+a[l]*(3*d-2*u)+m*(u-d)}}class Hs{constructor(){j(this,"position",[]);j(this,"normal",[]);j(this,"index",[])}add(t,s,o,n,a,i){const r=t==="x"?bt:mt;let c=-1;for(let h=0;h<=r;h+=n){const d=t==="x"?h:s,u=t==="x"?s:h,l=u*Jt+d,p=d/bt*2*Et-Et,m=u/mt*2*dt-dt,f=this.position.length/3,y=a(l,p,m);this.position.push(p,y,m,p,Math.max(y,i(l,p,m)),m);for(let M=0;M<2;M++)this.normal.push(t==="x"?0:o,0,t==="x"?o:0);c>=0&&((t==="x"?o>0:o<0)?this.index.push(c,f,c+1,c+1,f,f+1):this.index.push(c,c+1,f,f,c+1,f+1)),c=f}}build(){const t=new ro;return t.setAttribute("position",new is(this.position,3)),t.setAttribute("normal",new is(this.normal,3)),t.setIndex(this.index),t}}function f0(e,t,s,o){const n=bt/o+1,a=mt/o+1,i=new Hs,r=v=>t[v],c=v=>e[v];i.add("x",mt,1,o,r,c),i.add("x",0,-1,o,r,c),i.add("z",0,-1,o,r,c),i.add("z",bt,1,o,r,c);const h=i.position.length/3,d=n*a+h,u=new Float32Array(d*3),l=new Float32Array(d*3),p=new Float32Array(d*3),m=new Uint32Array((n-1)*(a-1)*6+i.index.length),f=2*Et/bt,y=2*dt/mt;let M=0;for(let v=0;v<=mt;v+=o)for(let w=0;w<=bt;w+=o,M++){const S=v*Jt+w,T=Math.max(0,w-o),P=Math.min(bt,w+o),x=Math.max(0,v-o),E=Math.min(mt,v+o),B=(e[v*Jt+P]-e[v*Jt+T])/((P-T)*f),_=(e[E*Jt+w]-e[x*Jt+w])/((E-x)*y),N=1/Math.hypot(B,1,_);u[M*3]=w*f-Et,u[M*3+1]=e[S],u[M*3+2]=v*y-dt,l[M*3]=-B*N,l[M*3+1]=N,l[M*3+2]=-_*N,p[M*3]=s[S],p[M*3+1]=1,p[M*3+2]=1}u.set(i.position,M*3),l.set(i.normal,M*3);let b=0;for(let v=0;v<a-1;v++)for(let w=0;w<n-1;w++){const S=v*n+w;m[b++]=S,m[b++]=S+n,m[b++]=S+1,m[b++]=S+1,m[b++]=S+n,m[b++]=S+n+1}for(const v of i.index)m[b++]=v+M;const g=new ro;return g.setAttribute("position",new Ze(u,3)),g.setAttribute("normal",new Ze(l,3)),g.setAttribute("aBake",new Ze(p,3)),g.setIndex(new Ze(m,1)),g}function Va(e){const t=new Uint16Array(Lo*4);for(let o=0;o<4;o++){const n=e[o];for(let a=0;a<Lo;a++)t[a*4+o]=yi.toHalfFloat(n[a])}const s=new Sr(t,bt+1,mt+1,Tr,As);return s.minFilter=Zo,s.magFilter=Zo,s.needsUpdate=!0,s}function v0(e,t){const s=document.createElement("canvas");s.width=512,s.height=64;const o=new qo(s);o.colorSpace=hs;const n=new wr({map:o,transparent:!0,depthTest:!1,depthWrite:!1,opacity:0,fog:!1,sizeAttenuation:!1}),a=new br(n);a.center.set(0,.5),a.renderOrder=20,a.userData.skipMorphSample=!0;const i=()=>{const r=s.getContext("2d");r&&(r.clearRect(0,0,512,64),r.strokeStyle=t,r.lineWidth=3,r.beginPath(),r.moveTo(4,32),r.lineTo(56,32),r.stroke(),r.font="500 30px 'JetBrains Mono', ui-monospace, Menlo, monospace",r.textBaseline="middle",r.fillStyle="#D9D5EC",r.fillText(e,74,34),o.needsUpdate=!0)};return i(),{sprite:a,draw:i,dispose:()=>{o.dispose(),n.dispose()}}}function g0(e,t={}){const s=performance.now(),o=t.morph!==!1;let n=t.labels!==!1;const a=window.innerWidth<768||window.matchMedia("(pointer: coarse)").matches,i=t.field??Dr(),r=i.surfaces,c=Va([r[0],r[1],r[2],r[3]]),h=Va([r[4],r[5],r[6],i.drusen]),d=new Mi(t.noise??Jl(),Tn,Tn,Tn);d.wrapS=d.wrapT=d.wrapR=cs,d.minFilter=kn,d.magFilter=Zo,d.generateMipmaps=!0,d.needsUpdate=!0;const u=new ke;u.name="OctVolumeAssembly";const l=new ke;l.name="OctVolumeRoot",u.add(l);const p=Do({mode:Ds.modeB,span:2.65,noiseScale:.95,edgeWidth:.04,direction:-1}),m={uH0:{value:c},uH1:{value:h},uNoise:{value:d},uLabel:{value:mn.map(V=>new I(V.color))},uScan:{value:dt},uWash:{value:0},uHaze:{value:1},uBeam:{value:1}},f=[],y=[],M=(V,L,me,se,pe)=>{const Z=new D(L,me);return Z.name=V,Z.renderOrder=se,Z.frustumCulled=!1,pe>0?Z.userData.morphSampleWeight=pe:Z.userData.skipMorphSample=!0,f.push(L),y.push(me),l.add(Z),Z},b=mn.map((V,L)=>{const me=L===Jo?a?2:1:a?3:2,se=f0(r[L],r[L+1],i.occlusion[L],me),pe=Fs("SLAB",m,p,{uIndex:{value:L}});return M(`oct_layer_${V.name}`,se,pe,2+L,L===Jo?3:1)}),g=new Hs,v=new Hs,w=()=>qs,S=()=>$s,T=V=>r[0][V],P=V=>r[6][V];g.add("x",0,-1,6,T,w),g.add("z",0,-1,6,T,w),g.add("z",bt,1,6,T,w),v.add("z",0,-1,6,S,P),v.add("z",bt,1,6,S,P);const x=Fs("WALL",m,p),E=M("oct_vitreous",g.build(),x,1,0),B=M("oct_signal_tail",v.build(),x,9,0),_=new ao(2*Et,qs-$s);_.translate(0,(qs+$s)/2,0);const N=Fs("SECTION",m,p),U=M("oct_scan_plane",_,N,10,0),O=new Hs,re=new Hs;for(let V=0;V<Oa;V++){const L=Math.round(V/(Oa-1)*mt);re.add("x",L,1,4,T,w),re.add("x",L,1,4,S,P),O.add("x",L,1,4,P,T)}const X=Fs("SLICE",m,p);X.depthWrite=!0;const de=Fs("SLICE",m,p),F=M("oct_sparse_slices",O.build(),X,11,3),ye=M("oct_sparse_haze",re.build(),de,12,0),oe=v0(mn[Jo].name,mn[Jo].color);u.add(oe.sprite);let le=!1;document.fonts&&document.fonts.load("500 30px 'JetBrains Mono'").then(()=>{le||oe.draw()});const Y={t:0,yaw:0,pitch:0,scale:1,x:0,y:0},R=new z,Q=performance.now()-s;function J(V,L,me,se){if(u.visible=V>=a0&&V<=r0,!u.visible)return;let pe=0;if(o)if(V<Ls.pStart){const ae=Te((V-Ds.pStart)/(Ds.pEnd-Ds.pStart));pe=1-io(ae).assembleB,p.uMorphMode.value=Ds.modeB}else{const ae=Te((V-Ls.pStart)/(Ls.pEnd-Ls.pStart));pe=io(ae).dissolveA,p.uMorphMode.value=Ls.modeA}p.uMorphAmount.value=pe;const Z=pe<.999,$=Te((V-za)/(i0-za)),ne=Te(($-es[0])/(es[1]-es[0])),ee=Be(0,1,ne)*.4+ne*.6,Re=ee>0,we=ee>=1,Ie=-dt+2*dt*ee;m.uScan.value=we?dt+8e-4:Ie,m.uBeam.value=Be(es[0]-.03,es[0],$)*(1-Be(es[1]-.005,es[1]+.02,$));const je=Te(($-Oo[0])/(Oo[1]-Oo[0]));if(m.uWash.value=Be(0,1,je)*.75+je*.25,m.uHaze.value=1-Be(Oo[0]+.01,Oo[1],$),m0(se?p0:u0,$,Y),!se){const ae=Te((1.6-window.innerWidth/window.innerHeight)/.27);Y.scale*=1-.24*ae,Y.x-=.16*ae,Y.y+=.16*ae}const st=ps(V);u.scale.setScalar(Y.scale),u.position.set(Y.x,Y.y,0),l.rotation.set(Y.pitch-me.smoothY*.07*st,Y.yaw+me.smoothX*.12*st,0),p.uMorphCenter.value.copy(u.position);for(let ae=0;ae<b.length;ae++){const Ae=ae>=1&&ae<=Jo,_e=ae===Jo||!Ae?0:Be(Wa[ae],Wa[ae]+.12,$),qe=Ae?Te(($-Ua[ae])/c0):0,fe=b[ae].material;if(b[ae].visible=Z&&Re&&(Ae?qe<1:$<Ua[ae]),b[ae].position.y=l0[ae]*_e+h0*qe*qe,b[ae].renderOrder=qe>0?15:2+ae,fe.depthWrite=qe===0,fe.uniforms.uFade.value=1-Be(0,1,qe),ae!==Jo)continue;const $e=n&&Z&&Ae?Be(.45,.49,$)*(1-Be(.84,.88,$)):0,{sprite:We}=oe;if(We.visible=$e>.01,We.visible){const nt=Lo-1;R.set(Et,(r[ae][nt]+r[ae+1][nt])*.5+b[ae].position.y,dt),R.applyEuler(l.rotation),We.position.copy(R),We.material.opacity=$e*.9;const ie=se?.19:.2;We.scale.set(ie/Y.scale,ie/8/Y.scale,1)}}const Me=Z&&m.uHaze.value>.005;E.visible=Me&&Re,B.visible=Me&&Re,U.visible=Me&&Re,N.uniforms.uCore.value=$<Oo[0]?1:0,F.visible=Z&&!we,ye.visible=Z&&!we}return{group:u,update:J,buildMs:Q,setLabelsVisible(V){n=V},dispose(){le=!0;for(const V of f)V.dispose();for(const V of new Set(y))V.dispose();oe.dispose(),c.dispose(),h.dispose(),d.dispose()}}}const Ha=[206,261,319,205,233,149,94,192,210,210,204,126,147,217,141,135,186,182,137,68,165,185,203,211,237,257,245,286,362,348,347,346,349,328,382,413,441,485,540,496,464,407,401,352,341,331,260,304,298,247,261,285,217,102,82,107,115,161,123,117,91,72,83,112,83,0,63,111,153,212,208,157,181,129,192,231,266,287,262,280,300,373,273,319,410,542,561,498,494,516,547,465,534,478,470,540,461,432,375,349,325,390,288,395,405,450,523,592,715,597,684,734,726,722,750,653,712,759,739,709,671,673,583,583,591,484,447,507,491,507,479,312,295,237,203,311,344,369,296,308,332,376,422,437,434,479,508,587,632,585,632,694,709,766,918,999,925,895,750,748,726,800,820,819,930,943,772,740,779,742,684,601,697,695,735,754,761,766,775,712,733,776,797,767,851,794,785,672,789,674,624,647,790,726,698,659,670,608,633,709,698,734,854,712,596,675,747,698,669,826,726,767,746,722,726,581,574,596,577,502,536,580,550,547,582,576,605,658,591,616,555,537,632,743,797,851,839,852,866,885,926],Co=Math.PI*2,wo=3,Hn=36,Xn=18,ms=6,Xa=28,Ya=6,qa=.013,zt=1.32,fn=.68,Zs=[1.24,1.58,2.2],Gr=[[.42,0,.28],[-.58,1.05,-.34],[.26,-.85,.68]],$a=[.58,-.41,.29],vn=88,js=[0,Co/3,2*Co/3],M0=.34,Za=.24,ja=-.14,y0="onlychuds-crystal-fresnel-morph-v1";function w0(e){const t=e.index?e.toNonIndexed():e.clone();t.getAttribute("normal")||t.computeVertexNormals();const s=t.getAttribute("position");t.getAttribute("uv")||t.setAttribute("uv",new Ze(new Float32Array(s.count*2),2));for(const o of Object.keys(t.attributes))o!=="position"&&o!=="normal"&&o!=="uv"&&t.deleteAttribute(o);return e.dispose(),t}function la(e){const t=e.map(o=>w0(o)),s=so(t,!1);for(const o of t)o.dispose();if(!s)throw new Error("OnlyChudsCoreAssembly: mergeGeometries returned null");return s}function b0(e){const t=[new z(e,0,0),new z(-e,0,0),new z(0,e,0),new z(0,-e,0),new z(0,0,e),new z(0,0,-e)],s=[[2,0],[2,1],[2,4],[2,5],[3,0],[3,1],[3,4],[3,5],[0,4],[4,1],[1,5],[5,0]],o=new z(0,1,0),n=new z,a=new z,i=new Es,r=[];for(let h=0;h<s.length;h++){const[d,u]=s[h],l=t[d],p=t[u];n.subVectors(p,l);const m=n.length();n.normalize(),a.addVectors(l,p).multiplyScalar(.5),i.setFromUnitVectors(o,n);const f=new Vt(.022,.022,m*.94,6,1,!1);f.applyQuaternion(i),f.translate(a.x,a.y,a.z),r.push(f)}const c=[new A(.002,-.022),new A(.068,-.022),new A(.074,-.008),new A(.056,.022),new A(.036,.038),new A(.002,.038)];for(let h=0;h<t.length;h++){const d=t[h];n.copy(d).normalize(),i.setFromUnitVectors(o,n);const u=new no(c,6);u.applyQuaternion(i),u.translate(d.x,d.y,d.z),r.push(u)}return la(r)}function S0(){const e=new Tt;e.moveTo(-.56,.14),e.lineTo(-.34,.19),e.lineTo(-.18,.08),e.lineTo(.18,.08),e.lineTo(.34,.19),e.lineTo(.56,.14),e.lineTo(.5,-.06),e.lineTo(.24,-.18),e.lineTo(0,-.21),e.lineTo(-.24,-.18),e.lineTo(-.5,-.06),e.closePath();const t={depth:.56,bevelEnabled:!0,bevelThickness:.05,bevelSize:.03,bevelSegments:2,curveSegments:1},s=new Xe(e,t);return s.center(),s.rotateX(-Math.PI*.5),s.computeVertexNormals(),s}function T0(){const e=[],t=new Tt;t.moveTo(-.075,-.235),t.lineTo(.075,-.235),t.lineTo(.058,.245),t.lineTo(-.058,.245),t.closePath();const s=new Xe(t,{depth:.66,bevelEnabled:!0,bevelThickness:.015,bevelSize:.012,bevelSegments:1});s.center(),s.rotateX(-Math.PI*.5),s.translate(0,0,.04),e.push(s);for(const o of[-1,1]){const n=new St(.11,.14,.34);n.translate(o*.33,0,.01),e.push(n);const a=new St(.24,.045,.24);a.rotateZ(o*-.18),a.translate(o*.21,.31,.03),e.push(a);const i=new St(.24,.045,.24);i.rotateZ(o*.18),i.translate(o*.21,-.31,.03),e.push(i)}return la(e)}function P0(){const e=new An(.135,0);return e.scale(.88,1.48,.72),e.translate(0,0,-.095),e.computeVertexNormals(),e}function x0(){const e=[new A(1.86,-.038),new A(1.885,-.056),new A(2.035,-.056),new A(2.06,-.034),new A(2.06,-.012),new A(2.035,-.008),new A(2.035,.008),new A(2.06,.012),new A(2.06,.034),new A(2.035,.056),new A(1.885,.056),new A(1.86,.038),new A(1.86,-.038)],t=104*Math.PI/180,s=16*Math.PI/180,o=[];for(let n=0;n<3;n++){const a=n*(Co/3)+s*.5,i=new no(e,28,a,t);o.push(i)}return la(o)}function A0(){const e=new Tt;e.moveTo(-.011,-.058),e.lineTo(.011,-.058),e.lineTo(.016,.035),e.lineTo(0,.068),e.lineTo(-.016,.035),e.closePath();const t=new Xe(e,{depth:.044,bevelEnabled:!0,bevelThickness:.006,bevelSize:.004,bevelSegments:1});return t.center(),t.rotateX(-Math.PI*.5),t.computeVertexNormals(),t}function C0(){const e=[];for(let s=0;s<wo;s++){const o=(s+1)%wo,n=js[s],a=js[o],i=n+Math.PI/3,r=new z(Math.sin(n)*zt,0,Math.cos(n)*zt),c=new z(Math.sin(a)*zt,0,Math.cos(a)*zt),h=s===1?-.34:.34,d=new z(Math.sin(n+.65)*(zt*1.12),h*.72,Math.cos(n+.65)*(zt*1.12)),u=new z(Math.sin(i+.4)*(zt*1.12),h*.72,Math.cos(i+.4)*(zt*1.12)),l=new ls([r,d,u,c]),p=new $o(l,Xa,qa,Ya,!1),m=p.toNonIndexed();p.dispose();const f=m.getAttribute("position").count,y=new Float32Array(f);y.fill(s),m.setAttribute("aArcId",new Ze(y,1)),e.push(m)}for(let s=0;s<wo;s++){const o=js[s],n=Math.sin(o),a=Math.cos(o),i=new z(n*zt,0,a*zt),r=new z(n*(zt*.76),.14*(s-1),a*(zt*.76)),c=new z(n*(fn*1.06),.05*(s-1),a*(fn*1.06)),h=new z(n*fn,0,a*fn),d=new ls([i,r,c,h]),u=new $o(d,Xa,qa,Ya,!1),l=u.toNonIndexed();u.dispose();const p=l.getAttribute("position").count,m=new Float32Array(p);m.fill(3+s),l.setAttribute("aArcId",new Ze(m,1)),e.push(l)}const t=so(e,!1);for(const s of e)s.dispose();if(!t)throw new Error("OnlyChudsCoreAssembly: signal arcs mergeGeometries failed");return t}function I0(){const e=Zs.length*vn*2,t=new Float32Array(e*3),s=new Ar,o=new Es,n=new z,a=new z;let i=0;for(let c=0;c<Zs.length;c++){const h=Zs[c],[d,u,l]=Gr[c];s.set(d,u,l,"YXZ"),o.setFromEuler(s);for(let p=0;p<vn;p++){const m=p/vn*Co,f=(p+1)/vn*Co;n.set(Math.cos(m)*h,0,Math.sin(m)*h).applyQuaternion(o),a.set(Math.cos(f)*h,0,Math.sin(f)*h).applyQuaternion(o),t[i++]=n.x,t[i++]=n.y,t[i++]=n.z,t[i++]=a.x,t[i++]=a.y,t[i++]=a.z}}const r=new ro;return r.setAttribute("position",new Ze(t,3)),r}function E0(e,t,s){e.customProgramCacheKey=()=>y0,e.onBeforeCompile=o=>{o.uniforms.uMorphAmount=t.uMorphAmount,o.uniforms.uMorphMode=t.uMorphMode,o.uniforms.uMorphCenter=t.uMorphCenter,o.uniforms.uMorphSpan=t.uMorphSpan,o.uniforms.uMorphNoiseScale=t.uMorphNoiseScale,o.uniforms.uMorphEdgeWidth=t.uMorphEdgeWidth,o.uniforms.uMorphEdgeColor=t.uMorphEdgeColor,o.uniforms.uMorphCoreColor=t.uMorphCoreColor,o.uniforms.uMorphPeelAmp=t.uMorphPeelAmp,o.uniforms.uMorphSwirlAmp=t.uMorphSwirlAmp,o.uniforms.uMorphPeelBand=t.uMorphPeelBand,o.uniforms.uMorphDirection=t.uMorphDirection,o.uniforms.uCrystalPulse=s;const n=`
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
`)},e.needsUpdate=!0}const Qa=1.64,R0=.46,N0=Co*.93;function k0(){const e=Ha.length,t=new Float32Array(e*6),s=new Float32Array(e*6),o=[];for(let a=0;a<e;a++){const i=a/(e-1),r=i*N0,c=Math.sin(r)*Qa,h=Math.cos(r)*Qa,d=.05+Ha[a]/999*R0;t.set([c,0,h,c,d,h],a*6),s.set([i,0,d,i,1,d],a*6),a>0&&o.push(a*2-2,a*2,a*2-1,a*2-1,a*2,a*2+1)}const n=new ro;return n.setAttribute("position",new Ze(t,3)),n.setAttribute("aBand",new Ze(s,3)),n.setIndex(o),n}function B0(e){const t=[],s=[],o=W=>(t.push(W),W),n=W=>(s.push(W),W),a=ct[3],i=ct[4],r=Do({mode:a.modeB,span:2.6,noiseScale:.95,edgeWidth:.04,edgeColor:"#9B87F5",coreColor:"#ECEAF4",peelAmp:.13,swirlAmp:.085,peelBand:.18,direction:-1}),c=Do({mode:a.modeB,span:2.6,noiseScale:.95,edgeWidth:.04,edgeColor:"#9B87F5",coreColor:"#ECEAF4",peelAmp:.06,swirlAmp:.04,peelBand:.14,direction:-1}),h={value:0},d=new ke;d.name="OnlyChudsCoreAssembly",d.visible=!0;const u=new ke;u.name="OnlyChudsPivot",d.add(u);const l=new ke;l.name="OnlyChudsTriad",u.add(l);const p=new ke;p.name="OnlyChudsEquatorialRing",p.rotation.set(Za,0,ja),u.add(p);const m=o(new An(.7,0));m.computeVertexNormals();const f=n(new Io({color:3812218,emissive:new I("#5B43C4"),emissiveIntensity:.26,roughness:.09,metalness:.14,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:2,opacity:.78,transparent:!0,depthWrite:!1,side:wi}));E0(f,r,h);const y=new D(m,f);y.name="ConsensusCrystalOctahedron",y.renderOrder=2,y.userData.morphSampleWeight=1.6,u.add(y);const M=o(b0(.745)),b=n(Se(new te({color:2104885,metalness:.92,roughness:.28,normalMap:e.brushedNormal,normalScale:new A(.18,.18),roughnessMap:e.brushedRoughness,envMapIntensity:1.75}),r)),g=new D(M,b);g.name="MachinedExoCage",g.userData.morphSampleWeight=2,u.add(g);const v=o(new bi(.24,0));v.computeVertexNormals();const w=n(Se(new te({color:new I("#C4B5FD"),emissive:new I("#9B87F5"),emissiveIntensity:.85,metalness:.28,roughness:.16}),r)),S=new D(v,w);S.name="DecisionSeedCore",S.renderOrder=1,u.add(S);const T=o(S0()),P=n(Se(new te({color:3881313,metalness:.9,roughness:.28,normalMap:e.brushedNormal,normalScale:new A(.16,.16),roughnessMap:e.brushedRoughness,envMapIntensity:1.75}),r)),x=new it(T,P,wo);x.name="TriadPodCowlings",x.userData.morphSampleWeight=2.2,l.add(x);const E=o(T0()),B=n(Se(new te({color:11841743,metalness:.94,roughness:.2,normalMap:e.brushedNormal,normalScale:new A(.12,.12),envMapIntensity:1.9}),r)),_=new it(E,B,wo);_.name="TriadPodClasps",_.userData.morphSampleWeight=1.8,l.add(_);const N=o(P0()),U=n(Se(new te({color:16777215,emissive:new I("#6E56CF"),emissiveIntensity:.85,metalness:.2,roughness:.15}),r)),O=new it(N,U,wo);O.name="TriadPodOpticalCores";const re=o(C0()),X={uTime:{value:0},uPodRadius:{value:1.46},uRefRadius:{value:zt},uNodeWeights:{value:new z(.45,.45,.45)},uConsensusLock:{value:0},uMorphAmount:r.uMorphAmount,uMorphMode:r.uMorphMode,uMorphCenter:r.uMorphCenter,uMorphSpan:r.uMorphSpan,uMorphNoiseScale:r.uMorphNoiseScale,uMorphEdgeColor:r.uMorphEdgeColor,uMorphCoreColor:r.uMorphCoreColor},de=n(new pt({uniforms:X,transparent:!0,depthWrite:!1,blending:Qt,vertexShader:`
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
`})),F=new D(re,de);F.name="ConsensusSignalArcs",F.renderOrder=3,F.userData.skipMorphSample=!0,F.userData.skipSurfaceSample=!0,l.add(F);const ye=o(x0()),oe=n(Se(new te({color:1973556,metalness:.92,roughness:.28,normalMap:e.brushedNormal,normalScale:new A(.16,.16),roughnessMap:e.brushedRoughness,envMapIntensity:1.75}),r)),le=new D(ye,oe);le.name="SplitEquatorialRing",le.userData.morphSampleWeight=1.8,p.add(le);const Y=o(A0()),R=n(Se(new te({color:16777215,metalness:.9,roughness:.24,emissive:new I("#6E56CF"),emissiveIntensity:.32}),c)),Q=new it(Y,R,Hn);Q.name="EquatorialVernierTicks",p.add(Q);const J=o(new An(.055,0));J.scale(.65,1.85,.65),J.rotateX(Math.PI*.5),J.computeVertexNormals();const V=n(Se(new Io({color:16777215,metalness:.86,roughness:.18,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.9,emissive:new I("#6E56CF"),emissiveIntensity:.24}),r)),L=new it(J,V,Xn);L.name="AgentMicroSatellites",u.add(L);const me=o(I0()),se=n(new Pr({color:new I("#6E56CF"),opacity:.16,transparent:!0,depthWrite:!1})),pe=new xr(me,se);pe.name="KeplerianOrbitHairlines",pe.userData.skipMorphSample=!0,pe.userData.skipSurfaceSample=!0,u.add(pe);const Z={uReveal:{value:0},uOpacity:{value:0}},$=new D(o(k0()),n(new pt({name:"OnlyChudsPriceBand",uniforms:Z,vertexShader:`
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
        `,transparent:!0,depthWrite:!1,side:rs})));$.name="AluminiumPriceBand",$.userData.skipMorphSample=!0,$.userData.skipSurfaceSample=!0,$.renderOrder=6,p.add($),l.add(O);const ne=new Fo,ee=new z,Re=new z,we=new Es,Ie=new z(1,1,1),je=new I,st=new Ar,Me=new Fo,ae=new z,Ae=new z(0,1,0),_e=Gr.map(([W,ve,be])=>(st.set(W,ve,be,"YXZ"),new Es().setFromEuler(st))),qe=new I("#3B3166"),fe=new I("#9B87F5"),Ee=new I("#C4B5FD"),$e=new I("#ECEAF4"),We=new I("#4B4670"),nt=new I("#8A79D6"),ie=new I("#C4B5FD"),ft=new I("#342F5C"),ue=new I("#9B87F5"),Ue=new I("#ECEAF4"),H=new Float32Array([.35,.35,.35]),Ce=new Float32Array([.35,.35,.35]);let Qe=-1;for(let W=0;W<wo;W++){const ve=js[W];ee.set(Math.sin(ve)*zt,0,Math.cos(ve)*zt),Re.set(0,0,0),Me.lookAt(ee,Re,Ae),we.setFromRotationMatrix(Me),Ie.set(1,1,1),ne.compose(ee,we,Ie),x.setMatrixAt(W,ne),_.setMatrixAt(W,ne),O.setMatrixAt(W,ne),je.copy(fe),O.setColorAt(W,je)}x.instanceMatrix.needsUpdate=!0,_.instanceMatrix.needsUpdate=!0,O.instanceMatrix.needsUpdate=!0,O.instanceColor&&(O.instanceColor.needsUpdate=!0);for(let W=0;W<Hn;W++){const ve=W/Hn*Co,be=W===0||W===12||W===24,De=W%3===0,ce=be?1.805:1.828;ee.set(Math.sin(ve)*ce,0,Math.cos(ve)*ce),Re.set(0,0,0),Me.lookAt(ee,Re,Ae),we.setFromRotationMatrix(Me);const Ke=be?1.48:De?1.15:.78,ht=be?1.32:De?1:.82;Ie.set(ht,be?1.25:.92,Ke),ne.compose(ee,we,Ie),Q.setMatrixAt(W,ne),Q.setColorAt(W,be?ie:De?nt:We)}Q.instanceMatrix.needsUpdate=!0,Q.instanceColor&&(Q.instanceColor.needsUpdate=!0);for(let W=0;W<Xn;W++){const ve=Math.floor(W/ms),be=W%ms,De=Zs[ve],ce=be/ms*Co,Ke=_e[ve];ee.set(Math.cos(ce)*De,0,Math.sin(ce)*De).applyQuaternion(Ke);const ht=$a[ve]>=0?1:-1;ae.set(-Math.sin(ce)*ht,0,Math.cos(ce)*ht).applyQuaternion(Ke).normalize(),Re.copy(ee).add(ae),Me.lookAt(Re,ee,Ae),we.setFromRotationMatrix(Me);const tt=be%3===0?1.16:.88;Ie.set(tt,tt,tt),ne.compose(ee,we,Ie),L.setMatrixAt(W,ne);const Rt=be===0?Ue:be%2===0?ue:ft;L.setColorAt(W,Rt)}L.instanceMatrix.needsUpdate=!0,L.instanceColor&&(L.instanceColor.needsUpdate=!0),d.scale.setScalar(.88),d.position.set(1.03,.2,0);function Fe(W,ve,be,De,ce,Ke){r.uMorphAmount.value=W,r.uMorphMode.value=ve,r.uMorphDirection.value=be,r.uMorphCenter.value.set(De,ce,Ke),c.uMorphAmount.value=W,c.uMorphMode.value=ve,c.uMorphDirection.value=be,c.uMorphCenter.value.set(De,ce,Ke)}function Ve(W){Qe=W>=0&&W<wo?W:-1}function Pt(W,ve,be,De){const ce=Te(W),Ke=ce>=.59&&ce<=.79;if(d.visible=Ke,!Ke)return;if(De)d.scale.setScalar(.56),d.position.set(0,.62,0);else{const ge=Te((1.6-window.innerWidth/window.innerHeight)/.27);d.scale.setScalar(.88-.06*ge),d.position.set(1.03+.42*ge,.16,0)}let ht=0,tt=a.modeB,Rt=-1;if(ce<=a.pEnd){const ge=Te((ce-a.pStart)/Math.max(a.pEnd-a.pStart,1e-6));ht=1-io(ge).assembleB,tt=a.modeB,Rt=-1}else if(ce>=i.pStart){const ge=Te((ce-i.pStart)/Math.max(i.pEnd-i.pStart,1e-6));ht=io(ge).dissolveA,tt=i.modeA,Rt=1}Fe(ht,tt,Rt,d.position.x,d.position.y,d.position.z);const Ge=ps(ce),Pe=be.active?be.smoothX:0,ze=be.active?be.smoothY:0;u.rotation.y=Pe*.24*Ge,u.rotation.x=.14-ze*.16*Ge;const Dt=Ft(a.pStart,a.pEnd,ce),ut=Ft(.648,.718,ce),xt=Ft(i.pStart,i.pEnd,ce);let at=2.18+(1.46-2.18)*Dt;at+=(1.12-1.46)*ut,at+=(1.72-1.12)*xt;const vt=Be(.706,.728,ce)*(1-Be(.742,.77,ce));if(Qe>=0)for(let ge=0;ge<wo;ge++)Ce[ge]=ge===Qe?1:.14;else{const ge=Be(.636,.648,ce)*(1-Be(.664,.674,ce)),Mt=Be(.662,.672,ce)*(1-Be(.688,.698,ce)),k=Be(.686,.696,ce)*(1-Be(.712,.722,ce)),he=Be(.706,.726,ce);Ce[0]=Math.max(.24,Math.max(ge,he)),Ce[1]=Math.max(.24,Math.max(Mt,he)),Ce[2]=Math.max(.24,Math.max(k,he))}for(let ge=0;ge<wo;ge++)H[ge]+=(Ce[ge]-H[ge])*.14;const Ht=Qe>=0?.25:0;h.value=Te(vt+Ht),y.rotation.y=ve*.22+ce*2.1,y.rotation.z=Math.sin(ve*.45)*.06,g.rotation.y=y.rotation.y,g.rotation.z=y.rotation.z,S.rotation.y=-ve*.72-ce*3.8,S.rotation.x=ve*.48;const eo=1+vt*.14+Math.sin(ve*2.8)*.03;S.scale.setScalar(eo),w.emissiveIntensity=.85+vt*.6+Math.sin(ve*3.2)*.04;const gt=(1-Dt)*-1.45,kt=xt*.85;l.rotation.y=M0+gt+(ce-.65)*2.4+kt+ve*.12,l.rotation.x=Math.sin(ve*.38)*.05;for(let ge=0;ge<wo;ge++){const Mt=js[ge],k=Math.sin(ve*1.15+ge*(Co/3))*.055*(1-vt*.45);ee.set(Math.sin(Mt)*at,k,Math.cos(Mt)*at),Re.set(0,k*.25,0),Me.lookAt(ee,Re,Ae),we.setFromRotationMatrix(Me);const he=H[ge],K=.96+he*.06;if(Ie.set(K,K,K),ne.compose(ee,we,Ie),x.setMatrixAt(ge,ne),_.setMatrixAt(ge,ne),O.setMatrixAt(ge,ne),he>.65){const xe=(he-.65)/.35;je.copy(Ee).lerp($e,xe*.55)}else je.copy(qe).lerp(fe,Te(he/.65));O.setColorAt(ge,je)}x.instanceMatrix.needsUpdate=!0,_.instanceMatrix.needsUpdate=!0,O.instanceMatrix.needsUpdate=!0,O.instanceColor&&(O.instanceColor.needsUpdate=!0),U.emissiveIntensity=.85+vt*.32+Ht*.45,X.uTime.value=ve,X.uPodRadius.value=at,X.uNodeWeights.value.set(H[0],H[1],H[2]),X.uConsensusLock.value=vt,p.rotation.x=Za+Math.sin(ve*.31)*.03,p.rotation.z=ja+Math.cos(ve*.27)*.02,p.rotation.y=-ve*.16-ce*1.4;for(let ge=0;ge<Xn;ge++){const Mt=Math.floor(ge/ms),k=ge%ms,he=Zs[Mt],K=$a[Mt],xe=K>=0?1:-1,Je=k/ms*Co+ve*K+ce*(2.6*xe),At=_e[Mt];ee.set(Math.cos(Je)*he,0,Math.sin(Je)*he).applyQuaternion(At),ae.set(-Math.sin(Je)*xe,0,Math.cos(Je)*xe).applyQuaternion(At).normalize(),Re.copy(ee).add(ae),Me.lookAt(Re,ee,Ae),we.setFromRotationMatrix(Me);const yt=(k%3===0?1.16:.88)*(1+vt*.1);Ie.set(yt,yt,yt),ne.compose(ee,we,Ie),L.setMatrixAt(ge,ne)}L.instanceMatrix.needsUpdate=!0,Z.uReveal.value=.02+.98*Be(.64,.7,ce),Z.uOpacity.value=1-Be(0,.6,ht),$.visible=Z.uOpacity.value>.002,se.opacity=.16*(1-Be(0,.85,ht))}function Le(){for(const W of t)W.dispose();for(const W of s)W.dispose()}return{group:d,setHoveredNode:Ve,update:Pt,dispose:Le}}const ts=ct[2],fs=ct[3],Gs=.478,Ka=.52,Ja=.512,_0=.598,F0=.465,D0=.655,Is=64,er=16,tr=8,zr=96,Xs=32,or=new I(2630466),L0=new I(10192885),G0=new I(14538494),vs=new I;function rt(e,t,s){return e+(t-e)*s}function qt(e,t=.36){const s=new Tt,o=e*(1-t),n=e;return s.moveTo(-o,-n),s.lineTo(o,-n),s.lineTo(n,-o),s.lineTo(n,o),s.lineTo(o,n),s.lineTo(-o,n),s.lineTo(-n,o),s.lineTo(-n,-o),s.closePath(),s}function Mo(e,t,s,o,n){const a=new en,i=Math.min(n,s*.45,o*.45);return a.moveTo(e-s+i,t-o),a.lineTo(e+s-i,t-o),a.lineTo(e+s,t-o+i),a.lineTo(e+s,t+o-i),a.lineTo(e+s-i,t+o),a.lineTo(e-s+i,t+o),a.lineTo(e-s,t+o-i),a.lineTo(e-s,t-o+i),a.closePath(),a}function Ns(e,t){return Yo(e,t,1.26,.34)?.302:Yo(e,t,2.26,.38)?.21:.095}function Yo(e,t,s,o=.36){const n=Math.abs(e),a=Math.abs(t);if(n>s||a>s)return!1;const i=s*(2-o);return n+a<=i}function z0(){const e=new Tt;e.moveTo(-.028,.03),e.lineTo(.002,.03),e.lineTo(.016,.018),e.lineTo(.03,.002),e.lineTo(.088,0),e.lineTo(.09,.012),e.lineTo(.042,.013),e.lineTo(.026,.03),e.lineTo(.01,.044),e.lineTo(-.028,.044),e.closePath();const t=new Xe(e,{depth:.022,bevelEnabled:!0,bevelThickness:.002,bevelSize:.002,bevelSegments:1,curveSegments:1});return t.translate(0,0,-.011),t}function O0(){const e=[],s=[{axisX:1,axisZ:0,normalX:0,normalZ:1,dist:2.34,rotY:-Math.PI*.5},{axisX:1,axisZ:0,normalX:0,normalZ:-1,dist:2.34,rotY:Math.PI*.5},{axisX:0,axisZ:1,normalX:1,normalZ:0,dist:2.34,rotY:0},{axisX:0,axisZ:1,normalX:-1,normalZ:0,dist:2.34,rotY:Math.PI}];for(let n=0;n<s.length;n++){const a=s[n];for(let i=0;i<12;i++){const c=(i/11*2-1)*.48;e.push({x:a.normalX*a.dist+a.axisX*c,y:.095,z:a.normalZ*a.dist+a.axisZ*c,rotationY:a.rotY,scale:1,phase:(n*12+i)/48})}}const o=[{axisX:1,axisZ:0,normalX:0,normalZ:1,dist:1.24,rotY:-Math.PI*.5},{axisX:1,axisZ:0,normalX:0,normalZ:-1,dist:1.24,rotY:Math.PI*.5},{axisX:0,axisZ:1,normalX:1,normalZ:0,dist:1.24,rotY:0},{axisX:0,axisZ:1,normalX:-1,normalZ:0,dist:1.24,rotY:Math.PI}];for(let n=0;n<o.length;n++){const a=o[n];for(let i=0;i<12;i++){const c=(i/11*2-1)*.68;e.push({x:a.normalX*a.dist+a.axisX*c,y:.21,z:a.normalZ*a.dist+a.axisZ*c,rotationY:a.rotY,scale:.78,phase:(n*12+i)/48})}}return e.slice(0,zr)}function W0(e,t){const s=[],o=[0,Math.PI*.25,Math.PI*.5,Math.PI*.75,Math.PI,Math.PI*1.25,Math.PI*1.5,Math.PI*1.75];for(let h=0;h<o.length;h++){const d=o[h],u=[1.38,1.85,2.38,2.82];for(let l=0;l<u.length;l++){const p=u[l],m=((h*7+l*13)%5-2)*.04;s.push({x:Math.cos(d+m)*p,z:Math.sin(d+m)*p})}}const n=[[1,1],[-1,1],[-1,-1],[1,-1]];for(const[h,d]of n)s.push({x:h*1.48,z:d*1.12}),s.push({x:h*1.12,z:d*1.48}),s.push({x:h*1.92,z:d*1.62}),s.push({x:h*1.62,z:d*1.92}),s.push({x:h*2.25,z:d*.68}),s.push({x:h*.68,z:d*2.25});function a(h,d,u,l,p){const m={cx:h,cz:d,half:u,depth:l,points:p,children:null},f=Math.hypot(h,d);if(l<t&&(p.length>1||l<2&&f<2.6)&&Yo(h,d,e*1.08,.34)){const M=u*.5,b=[[-M,-M],[M,-M],[-M,M],[M,M]];m.children=b.map(([g,v])=>{const w=h+g,S=d+v,T=p.filter(P=>P.x>=w-M&&P.x<w+M&&P.z>=S-M&&P.z<S+M);return a(w,S,M,l+1,T)})}return m}const i=a(0,0,e,0,s),r=[];function c(h){if(!h.children){r.push(h);return}for(const d of h.children)c(d)}return c(i),{root:i,leaves:r}}function U0(e){const t=[];function s(a,i,r,c){if(!Yo(a,i,3.05,.36)||!Yo(r,c,3.05,.36))return;const h=(a+r)*.5,d=(i+c)*.5;if(Math.abs(h)<.88&&Math.abs(d)<.88)return;const u=Ns(a,i)+.016,l=Ns(r,c)+.016;t.push(a,u,i,r,l,c)}function o(a){if(a.children){const i=a.half;s(a.cx-i,a.cz,a.cx+i,a.cz),s(a.cx,a.cz-i,a.cx,a.cz+i);for(const r of a.children)o(r)}else if(Yo(a.cx,a.cz,2.95,.36)){const i=a.half;s(a.cx-i,a.cz-i,a.cx+i,a.cz-i),s(a.cx+i,a.cz-i,a.cx+i,a.cz+i)}}o(e);const n=new ro;return n.setAttribute("position",new is(t,3)),n}function V0(e){const t=[],s=new Set,o=(n,a,i)=>{if(Math.abs(n)<1.08&&Math.abs(a)<1.08||!Yo(n,a,2.86,.36))return;const r=`${Math.round(n*10)}_${Math.round(a*10)}`;if(s.has(r))return;s.add(r);const h=Math.hypot(n,a)<2.05&&i>.5,u=(Math.atan2(a,n)+Math.PI)/(Math.PI*2),l=Math.round(u*8)*(Math.PI*.25);t.push({x:n,z:a,baseY:Ns(n,a)-.001,scale:h?1.08:.94,rotationY:l,phase:u,isComputePillar:h})};for(const n of e)n.points.length>0&&o(n.cx,n.cz,1);for(const n of e)o(n.cx,n.cz,.6);for(let n=0;n<3&&t.length<Is;n++){const a=1.45+n*.58,i=24;for(let r=0;r<i&&t.length<Is;r++){const c=r/i*Math.PI*2+n*.13;o(Math.cos(c)*a,Math.sin(c)*a,n===0?.8:.4)}}return t.sort((n,a)=>{const i=Math.hypot(n.x,n.z),r=Math.hypot(a.x,a.z);return Math.abs(i-r)>.02?i-r:Math.atan2(n.z,n.x)-Math.atan2(a.z,a.x)}),t.slice(0,Is)}function H0(e){const t=[],s=new Set,o=(n,a,i)=>{if(Math.abs(n)<1.18&&Math.abs(a)<1.18||!Yo(n,a,2.88,.36)||Math.abs(Math.abs(n)-1.22)<.28&&Math.abs(Math.abs(a)-1.22)<.28)return;const r=`${Math.round(n*6)}_${Math.round(a*6)}`;if(s.has(r))return;s.add(r);const c=Math.hypot(n,a),h=Math.atan2(a,n)+Math.PI;t.push({x:n,y:Ns(n,a)+.001,z:a,scale:i,phase:h/(Math.PI*2),radialNorm:Te((c-1.25)/1.7)})};for(const n of e){if(t.length>=Xs)break;const a=n.cx+n.half*.52,i=n.cz-n.half*.52;o(a,i,n.depth>=3?.92:1.08)}for(let n=0;n<2&&t.length<Xs;n++){const a=n===0?1.72:2.52,i=16;for(let r=0;r<i&&t.length<Xs;r++){const c=r/i*Math.PI*2+n*.2+Math.PI/16;o(Math.cos(c)*a,Math.sin(c)*a,n===0?1:.88)}}return t.sort((n,a)=>n.phase-a.phase),t.slice(0,Xs)}function X0(){const e=[],s=[-.26,-.1,.1,.26],o=[0,Math.PI*.5,Math.PI,Math.PI*1.5];for(let n=0;n<4;n++){const a=o[n],i=Math.cos(a),r=Math.sin(a),c=(h,d,u)=>{const l=Math.hypot(h,u);let p=h,m=u;if(l>2.72){const f=2.72/l;p*=f,m*=f}return new z(p*i-m*r,d,p*r+m*i)};for(let h=0;h<s.length;h++){const d=s[h],u=d>=0?1:-1,l=Math.abs(d)>.18,p=l?.88:.62,m=l?2.42:2.44,f=[c(d*.85,.315,.72),c(d*.92,.315,1.06),c(d+u*.12,.232,1.32),c(d+u*p*.58,.222,1.62),c(d+u*p*(l?1:.92),.222,1.96),c(d+u*p*1.04,.12,2.24),c(d+u*p*1.08,.112,m)];e.push(new ls(f,!1,"centripetal",.2))}}return e}function Y0(){const e=[],t=[[1,1],[-1,1],[-1,-1],[1,-1]],s=[-.075,.075];for(const[o,n]of t){const a=Math.SQRT1_2,i=-n*a,r=o*a;for(const c of s){const h=i*c,d=r*c,u=[new z(o*.93+h,.34,n*.93+d),new z(o*1.06+h,.405,n*1.06+d),new z(o*1.22+h,.44,n*1.22+d),new z(o*1.38+h,.405,n*1.38+d),new z(o*1.54+h,.34,n*1.54+d)];e.push(new ls(u,!1,"centripetal",.35))}}return e}const q0=`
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
`,$0=`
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
`;function Z0(e){const t=new ke;t.name="SiliconCircuitAssembly",t.visible=!0;const s=[],o=[],n=k=>(s.push(k),k),a=k=>(o.push(k),k),i=new ke,r=new ke,c=new ke,h=new ke,d=new ke;d.userData.skipMorphSample=!0,d.userData.skipSurfaceSample=!0;const u=new ke;t.add(i,r,c,h,d,u);const l=Do({mode:ts.modeB,span:2.6,noiseScale:.95,edgeWidth:.04,direction:-1}),p=qt(3.15,.36);p.holes.push(Mo(0,2.48,.62,.16,.06),Mo(0,-2.48,.62,.16,.06),Mo(2.48,0,.16,.62,.06),Mo(-2.48,0,.16,.62,.06));const m=n(new Xe(p,{depth:.12,bevelEnabled:!0,bevelThickness:.035,bevelSize:.035,bevelSegments:2,curveSegments:1}));m.rotateX(-Math.PI/2);const f=a(new te({color:1381670,metalness:.88,roughness:.38,bumpMap:e.circuitBump,bumpScale:.012,emissive:new I(1315112),emissiveIntensity:.25})),y=new D(m,f);y.position.y=-.06,i.add(y);const M=qt(3.26,.36),b=n(new Xe(M,{depth:.06,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:2}));b.rotateX(-Math.PI/2);const g=a(new te({color:460557,metalness:.9,roughness:.36,normalMap:e.brushedNormal,normalScale:new A(.35,.35)})),v=new D(b,g);v.position.y=-.16,i.add(v);const w=qt(2.24,.38);w.holes.push(Mo(1.22,1.22,.22,.22,.06),Mo(-1.22,1.22,.22,.22,.06),Mo(-1.22,-1.22,.22,.22,.06),Mo(1.22,-1.22,.22,.22,.06));const S=n(new Xe(w,{depth:.09,bevelEnabled:!0,bevelThickness:.025,bevelSize:.025,bevelSegments:2}));S.rotateX(-Math.PI/2);const T=new D(S,f);T.position.y=.095,r.add(T);const P=qt(2.18,.38);P.holes.push(qt(2.11,.38));const x=n(new Xe(P,{depth:.02,bevelEnabled:!1}));x.rotateX(-Math.PI/2);const E=a(new te({color:7231183,metalness:.72,roughness:.42,emissive:new I(7231183),emissiveIntensity:.38,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),B=new D(x,E);B.position.y=.205,r.add(B);const _=qt(1.24,.34),N=n(new Xe(_,{depth:.11,bevelEnabled:!0,bevelThickness:.022,bevelSize:.022,bevelSegments:2}));N.rotateX(-Math.PI/2);const U=a(new te({color:1118758,metalness:.88,roughness:.42,normalMap:e.brushedNormal,normalScale:new A(.22,.22),bumpMap:e.circuitBump,bumpScale:.01,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})),O=new D(N,U);O.position.y=.17,O.userData.morphSampleWeight=1.8,c.add(O);const re=new Tt(Mo(0,0,.27,.27,.06).getPoints()),X=n(new Xe(re,{depth:.085,bevelEnabled:!0,bevelThickness:.014,bevelSize:.014,bevelSegments:2}));X.rotateX(-Math.PI/2);const de=new Tt(Mo(0,0,.235,.235,.05).getPoints());de.holes.push(Mo(0,0,.175,.175,.036));const F=n(new Xe(de,{depth:.012,bevelEnabled:!0,bevelThickness:.005,bevelSize:.005,bevelSegments:1}));F.rotateX(-Math.PI/2);const ye=a(new te({color:1907764,metalness:.78,roughness:.22,envMapIntensity:1.65,bumpMap:e.circuitBump,bumpScale:.014,emissive:new I(5390504),emissiveIntensity:.22})),oe=a(new te({color:10920642,metalness:.92,roughness:.22,normalMap:e.brushedNormal,normalScale:new A(.3,.3),emissive:new I(7231183),emissiveIntensity:.18})),le=[[-.36,-.36],[.36,-.36],[-.36,.36],[.36,.36]];for(const[k,he]of le){const K=new D(X,ye);K.position.set(k,.295,he),K.userData.morphSampleWeight=1.8;const xe=new D(F,oe);xe.position.set(k,.396,he),xe.userData.morphSampleWeight=1.8,c.add(K,xe)}const Y=qt(.24,.35),R=n(new Xe(Y,{depth:.1,bevelEnabled:!0,bevelThickness:.014,bevelSize:.014,bevelSegments:2}));R.rotateX(-Math.PI/2);const Q=qt(.205,.35);Q.holes.push(qt(.135,.35));const J=n(new Xe(Q,{depth:.012,bevelEnabled:!0,bevelThickness:.005,bevelSize:.005,bevelSegments:1}));J.rotateX(-Math.PI/2);const V=a(new te({color:2368066,metalness:.82,roughness:.24,bumpMap:e.circuitBump,bumpScale:.016,emissive:new I(8219360),emissiveIntensity:.34})),L=new D(R,V);L.position.y=.295,L.userData.morphSampleWeight=1.8;const me=new D(J,oe);me.position.y=.411,me.userData.morphSampleWeight=1.8,c.add(L,me);const se=qt(.935,.35),pe=n(new Xe(se,{depth:.056,bevelEnabled:!0,bevelThickness:.024,bevelSize:.024,bevelSegments:3}));pe.rotateX(-Math.PI/2);const Z=a(new Io({color:1446699,metalness:.08,roughness:.07,reflectivity:.94,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.65,transparent:!0,opacity:1,depthWrite:!1})),$=new D(pe,Z);$.position.y=.455,$.renderOrder=2,h.add($);const ne=qt(1.03,.35);ne.holes.push(qt(.965,.35));const ee=n(new Xe(ne,{depth:.055,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:1}));ee.rotateX(-Math.PI/2);const Re=a(new te({color:3880284,metalness:.86,roughness:.42,emissive:new I(7231183),emissiveIntensity:.16,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),we=new D(ee,Re);we.position.y=.45,h.add(we);const Ie=O0(),je=n(z0()),st=a(new te({color:11710155,metalness:.94,roughness:.22,envMapIntensity:1.55,normalMap:e.brushedNormal,normalScale:new A(.24,.24),emissive:new I(4931450),emissiveIntensity:.08})),Me=new it(je,st,zr);Me.instanceMatrix.setUsage(Kt),Me.userData.morphSampleWeight=1.8,c.add(Me);const{root:ae,leaves:Ae}=W0(3.05,4),_e=n(U0(ae)),qe=a(new Pr({color:7231183,transparent:!0,opacity:.25,depthWrite:!1})),fe=new xr(_e,qe);fe.userData.skipMorphSample=!0,fe.userData.skipSurfaceSample=!0,d.add(fe);const Ee=V0(Ae),$e=n(new St(.072,.026,.044));$e.translate(0,.013,0);const We=n(new St(.082,.022,.036));We.translate(0,.011,0);const nt=a(new te({color:16777215,metalness:.26,roughness:.42,emissive:new I(2629962),emissiveIntensity:.16})),ie=a(new te({color:11841737,metalness:.92,roughness:.24,normalMap:e.brushedNormal,roughnessMap:e.brushedRoughness,emissive:new I(7231183),emissiveIntensity:.1})),ft=new it($e,nt,Is);ft.instanceMatrix.setUsage(Kt);const ue=new it(We,ie,Is);ue.instanceMatrix.setUsage(Kt);const Ue=new I(1776170),H=new I(2630973),Ce=new I(3551064);for(let k=0;k<Ee.length;k++)Ee[k].isComputePillar?vs.copy(H).lerp(Ce,k%5*.2):vs.copy(Ue).lerp(H,k%4*.22),ft.setColorAt(k,vs);ft.instanceColor&&(ft.instanceColor.needsUpdate=!0),r.add(ft,ue);const Qe=H0(Ae),Fe=qt(.032,.36),Ve=n(new Xe(Fe,{depth:.011,bevelEnabled:!0,bevelThickness:.002,bevelSize:.002,bevelSegments:1}));Ve.rotateX(-Math.PI/2);const Pt=a(new te({color:16777215,metalness:.62,roughness:.28,emissive:new I(7231183),emissiveIntensity:.55})),Le=new it(Ve,Pt,Xs);Le.instanceMatrix.setUsage(Kt);const W=new Vo;for(let k=0;k<Qe.length;k++){const he=Qe[k];W.position.set(he.x,he.y,he.z),W.rotation.set(0,Math.PI*.25,0),W.scale.setScalar(he.scale),W.updateMatrix(),Le.setMatrixAt(k,W.matrix),Le.setColorAt(k,or)}Le.instanceMatrix.needsUpdate=!0,Le.instanceColor&&(Le.instanceColor.needsUpdate=!0),r.add(Le);const ve=X0(),be=Y0(),De=a(new pt({vertexShader:q0,fragmentShader:$0,uniforms:{uProgress:{value:Gs},uTime:{value:0},uOpacity:{value:0},uPulseBoost:{value:1},uMorphAmount:l.uMorphAmount,uMorphMode:l.uMorphMode,uMorphCenter:l.uMorphCenter,uMorphSpan:l.uMorphSpan,uMorphNoiseScale:l.uMorphNoiseScale,uMorphEdgeWidth:l.uMorphEdgeWidth,uMorphEdgeColor:l.uMorphEdgeColor,uMorphCoreColor:l.uMorphCoreColor},transparent:!0,depthWrite:!1})),ce=Math.min(er,ve.length),Ke=Math.min(tr,be.length),ht=ce+Ke*2,tt=n(new Vt(.036,.036,.014,12));tt.translate(0,.007,0);const Rt=a(new te({color:12104910,metalness:.92,roughness:.22,envMapIntensity:1.45,normalMap:e.brushedNormal,normalScale:new A(.25,.25),emissive:new I(7231183),emissiveIntensity:.14})),Ge=new it(tt,Rt,ht),Pe=new Vo,ze=[];let Dt=0;for(let k=0;k<ce;k++){const K=k%4===1||k%4===2?.022:.015,xe=ve[k],Je=new $o(xe,28,K,6,!1),At=Je.getAttribute("position").count,yt=k/er*1.7+k%2*.35,Ot=k%2===0?1:-1;Je.setAttribute("aPhase",new Ze(new Float32Array(At).fill(yt),1)),Je.setAttribute("aDirection",new Ze(new Float32Array(At).fill(Ot),1)),Je.setAttribute("aLayer",new Ze(new Float32Array(At).fill(0),1)),ze.push(Je);const ot=xe.getPoint(1);Pe.position.set(ot.x,Ns(ot.x,ot.z)-.001,ot.z),Pe.rotation.set(0,0,0),Pe.scale.set(1,1,1),Pe.updateMatrix(),Ge.setMatrixAt(Dt++,Pe.matrix)}for(let k=0;k<Ke;k++){const he=be[k],K=new $o(he,22,.016,6,!1),xe=K.getAttribute("position").count,Je=k/tr*2.1+.18,At=k%2===0?1:-1;K.setAttribute("aPhase",new Ze(new Float32Array(xe).fill(Je),1)),K.setAttribute("aDirection",new Ze(new Float32Array(xe).fill(At),1)),K.setAttribute("aLayer",new Ze(new Float32Array(xe).fill(1),1)),ze.push(K);const yt=he.getPoint(0),Ot=he.getPoint(1);for(const ot of[yt,Ot]){const Wt=Ns(ot.x,ot.z)-.002,lt=Math.max(.02,ot.y-Wt);Pe.position.set(ot.x,Wt,ot.z),Pe.rotation.set(0,0,0),Pe.scale.set(.68,lt/.014,.68),Pe.updateMatrix(),Ge.setMatrixAt(Dt++,Pe.matrix)}}if(ze.length>0){const k=n(so(ze,!1));for(const K of ze)K.dispose();const he=new D(k,De);u.add(he)}Ge.instanceMatrix.needsUpdate=!0,i.add(Ge);const ut=[{mat:f,baseEmissive:.25},{mat:g,baseEmissive:0},{mat:E,baseEmissive:.38},{mat:U,baseEmissive:0},{mat:ye,baseEmissive:.22},{mat:oe,baseEmissive:.18},{mat:V,baseEmissive:.34},{mat:Re,baseEmissive:.16},{mat:st,baseEmissive:.08},{mat:nt,baseEmissive:.16},{mat:ie,baseEmissive:.1},{mat:Pt,baseEmissive:.55},{mat:Rt,baseEmissive:.14}];for(const k of ut)k.mat.transparent=!1,k.mat.depthWrite=!0;const xt=ut.map(k=>k.mat).filter(k=>k!==f);Zi(xt,l,"silicon-v2");const at={uClockTime:{value:0},uClockBoost:{value:.85}};Se(f,l,"silicon-wafer");const vt=f.onBeforeCompile;f.customProgramCacheKey=()=>"silicon-wafer-morph-v2",f.onBeforeCompile=(k,he)=>{vt.call(f,k,he),k.uniforms.uClockTime=at.uClockTime,k.uniforms.uClockBoost=at.uClockBoost,k.fragmentShader=k.fragmentShader.replace("#include <common>",`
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
        `)},f.needsUpdate=!0;const Ht={uCapReveal:{value:1}};Se(Z,l,"silicon-glass");const eo=Z.onBeforeCompile;Z.customProgramCacheKey=()=>"silicon-glass-morph-v2",Z.onBeforeCompile=(k,he)=>{eo.call(Z,k,he),k.uniforms.uCapReveal=Ht.uCapReveal,k.vertexShader=k.vertexShader.replace("#include <common>",`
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
        `)},Z.needsUpdate=!0;const gt=new Vo;let kt=-1;function ge(k,he,K,xe){const Je=k>=F0&&k<=D0;if(t.visible=Je,!Je)return;const At=Te((k-ts.pStart)/(ts.pEnd-ts.pStart)),yt=io(At).assembleB,Ot=Te((k-fs.pStart)/(fs.pEnd-fs.pStart)),ot=io(Ot).dissolveA,Wt=Ft(ts.pStart,ts.pEnd,k),lt=Be(Gs,Ka,k),lo=Ft(Gs,Ka,k),co=Te((k-Ja)/(_0-Ja)),ho=Ft(fs.pStart,fs.pEnd,k),uo=Te((1.6-window.innerWidth/window.innerHeight)/.27),Ut=xe?.52:.73-.12*uo,sn=rt(.92,1,Wt),bo=rt(1,.96,ho),Eo=Ut*sn*bo;t.scale.setScalar(Eo);const Bn=xe?0:rt(.56,.78,lo),_n=xe?rt(.62,.56,lo):rt(.28,.42,lo),Fn=rt(-.14,0,Wt),Dn=Math.sin(he*.55)*.032*lo*(1-ho);t.position.set(rt(Bn,0,ho*.35),rt(_n,xe?.42:.24,ho*.55)+Dn,Fn);const q=ps(k),Ne=(K.active?1:.45)*q,et=K.smoothX*Ne,Xt=K.smoothY*Ne,Ct=rt(.22,.4,lo);t.rotation.x=rt(Ct,.3,ho)+Xt*.09;const So=rt(-.34,.44,co)+Math.sin(he*.22)*.04;t.rotation.y=So+et*.14,t.rotation.z=rt(.03,0,lo)-et*.03;const Ro=Be(Gs,.506,k),wt=Be(Gs,.514,k);if(i.scale.y=rt(.55,1,Ro),r.scale.y=rt(.42,1,wt),r.position.y=rt(-.04,0,wt),c.scale.y=rt(.46,1,lt),c.position.y=rt(-.08,0,lt),h.position.y=rt(.18,0,lt)+Math.sin(he*.9)*.008*lt,h.scale.setScalar(rt(.92,1,lt)),d.scale.setScalar(rt(.9,1,wt)),u.scale.y=rt(.45,1,lt),Math.abs(lt-kt)>1e-4){kt=lt;for(let Oe=0;Oe<Ee.length;Oe++){const It=Ee[Oe],No=Oe/Is*.35,Po=Be(No,1,lt),fo=It.scale,Qo=fo*Math.max(.08,Po);gt.position.set(It.x,It.baseY,It.z),gt.rotation.set(0,It.rotationY,0),gt.scale.set(fo,Qo,fo),gt.updateMatrix(),ft.setMatrixAt(Oe,gt.matrix),ue.setMatrixAt(Oe,gt.matrix)}ft.instanceMatrix.needsUpdate=!0,ue.instanceMatrix.needsUpdate=!0;for(let Oe=0;Oe<Ie.length;Oe++){const It=Ie[Oe],No=It.phase*.32,Po=Be(No,1,lt),fo=It.scale,Qo=fo*Math.max(.06,Po);gt.position.set(It.x,It.y,It.z),gt.rotation.set(0,It.rotationY,0),gt.scale.set(fo,Qo,fo),gt.updateMatrix(),Me.setMatrixAt(Oe,gt.matrix)}Me.instanceMatrix.needsUpdate=!0}const po=co*6.283185+he*1.15;for(let Oe=0;Oe<Qe.length;Oe++){const It=Qe[Oe],No=Math.sin(po-It.phase*6.283185-It.radialNorm*2.6)*.5+.5,Po=No*No*No;vs.copy(or).lerp(L0,Po*.85),Po>.72&&vs.lerp(G0,(Po-.72)*2.2),Le.setColorAt(Oe,vs)}Le.instanceColor&&(Le.instanceColor.needsUpdate=!0),k<.56?(l.uMorphMode.value=ts.modeB,l.uMorphAmount.value=1-yt,l.uMorphDirection.value=-1):(l.uMorphMode.value=fs.modeA,l.uMorphAmount.value=ot,l.uMorphDirection.value=1),l.uMorphCenter.value.copy(t.position),at.uClockTime.value=he,at.uClockBoost.value=.75+.35*Math.sin(co*Math.PI);const Lt=rt(.75,1.18,Be(.495,.535,k));De.uniforms.uProgress.value=k,De.uniforms.uTime.value=he,De.uniforms.uOpacity.value=Te(lt*1.1),De.uniforms.uPulseBoost.value=Lt,u.visible=lt>.002&&l.uMorphAmount.value<.999;const mo=.25*(yt*(1-ot))*wt;d.visible=mo>.002,d.visible&&(qe.opacity=mo),Ht.uCapReveal.value=rt(.55,1,lt),$.visible=l.uMorphAmount.value<.999;const To=.9+.14*Math.sin(he*1.4);for(const Oe of ut)Oe.baseEmissive>0&&(Oe.mat.emissiveIntensity=Oe.baseEmissive*To)}function Mt(){for(const k of s)k.dispose();for(const k of o)k.dispose();s.length=0,o.length=0}return{group:t,update:ge,dispose:Mt}}const os=new z,gs=new z,Ms=new z,sr=new z,nr=new z,zs=new z,gn=new z,Os=new z,Yn=new Fo,qn=new Fo,zo=new Fo,$n=new Fo,ar=1e-6,j0=1e-9,rr=1e-9,Q0=1e-6,K0=1e-8,Qs=.5,Mn=1024,J0=.6180339887;function ec(e){let t=e>>>0;return()=>{t=t+1831565813|0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function Wo(e){const t=e.elements;for(let s=0;s<16;s++)if(!Number.isFinite(t[s]))return!1;return!0}function Zn(e){return Number.isFinite(e.x)&&Number.isFinite(e.y)&&Number.isFinite(e.z)}function tc(e){return Number.isFinite(e)?e<=0?0:e>=1?1:e:.5}function oc(e,t){let s=Math.abs(e|0),o=Math.abs(t|0);for(;o!==0;){const n=s%o;s=o,o=n}return s}function sc(e){var t,s;return!e.visible||((t=e.userData)==null?void 0:t.skipMorphSample)===!0||((s=e.userData)==null?void 0:s.skipSurfaceSample)===!0}function nc(e){var s;const t=(s=e.userData)==null?void 0:s.morphSampleWeight;return typeof t=="number"&&Number.isFinite(t)?t>0?t:0:1}function ac(e){return{vertices:new Float32Array(Mn*9),normals:new Float32Array(Mn*3),areas:new Float64Array(Mn),count:0,capacity:Mn,totalArea:0}}function rc(e){if(e.count<e.capacity)return;const t=e.capacity*2,s=new Float32Array(t*9);if(s.set(e.vertices),e.vertices=s,e.normals.length>0){const n=new Float32Array(t*3);n.set(e.normals),e.normals=n}const o=new Float64Array(t);o.set(e.areas),e.areas=o,e.capacity=t}function ir(e,t,s,o,n){if(o<=0)return;const a=e.attributes.position;if(!a||a.itemSize<3||a.count<3)return;const i=a.count,r=e.index,c=Math.floor(r?r.count/3:i/3);if(c<=0)return;const h=n.normals.length>0,d=s<0;for(let u=0;u<c;u++){const l=u*3,p=r?r.getX(l):l,m=r?r.getX(l+1):l+1,f=r?r.getX(l+2):l+2;if(p<0||p>=i||m<0||m>=i||f<0||f>=i||(os.fromBufferAttribute(a,p).applyMatrix4(t),gs.fromBufferAttribute(a,m).applyMatrix4(t),Ms.fromBufferAttribute(a,f).applyMatrix4(t),!Zn(os)||!Zn(gs)||!Zn(Ms)))continue;sr.subVectors(gs,os),nr.subVectors(Ms,os),zs.crossVectors(sr,nr);const y=zs.length(),M=.5*y;if(!Number.isFinite(M)||M<=rr)continue;const b=M*o;if(!Number.isFinite(b)||b<=rr)continue;rc(n);const g=n.count*9;if(n.vertices[g]=os.x,n.vertices[g+1]=os.y,n.vertices[g+2]=os.z,n.vertices[g+3]=gs.x,n.vertices[g+4]=gs.y,n.vertices[g+5]=gs.z,n.vertices[g+6]=Ms.x,n.vertices[g+7]=Ms.y,n.vertices[g+8]=Ms.z,h){const v=n.count*3;if(y>Q0){const w=(d?-1:1)/y;n.normals[v]=zs.x*w,n.normals[v+1]=zs.y*w,n.normals[v+2]=zs.z*w}else n.normals[v]=0,n.normals[v+1]=1,n.normals[v+2]=0}n.totalArea+=b,n.areas[n.count]=n.totalArea,n.count+=1}}function Or(e,t,s){if(sc(e))return;const o=nc(e);if(o>0){const a=e;if(a.isInstancedMesh){const i=a.geometry,r=a.instanceMatrix;if(i&&r&&Wo(a.matrixWorld)){const c=Math.min(a.count,r.count);for(let h=0;h<c;h++){if(a.getMatrixAt(h,Yn),!Wo(Yn)||(qn.multiplyMatrices(a.matrixWorld,Yn),!Wo(qn))||(zo.multiplyMatrices(t,qn),!Wo(zo)))continue;const d=zo.determinant();!Number.isFinite(d)||Math.abs(d)<ar||ir(i,zo,d,o,s)}}}else{const i=e;if(i.isMesh&&i.geometry&&Wo(i.matrixWorld)&&(zo.multiplyMatrices(t,i.matrixWorld),Wo(zo))){const r=zo.determinant();Number.isFinite(r)&&Math.abs(r)>=ar&&ir(i.geometry,zo,r,o,s)}}}const n=e.children;for(let a=0;a<n.length;a++)Or(n[a],t,s)}function ic(e,t,s,o,n){const a=Number.isFinite(o.x)?o.x:0,i=Number.isFinite(o.y)?o.y:0,r=Number.isFinite(o.z)?o.z:0;for(let c=0;c<s;c++){const h=n()*2-1,d=n()*Math.PI*2,u=Math.sqrt(Math.max(0,1-h*h)),l=u*Math.cos(d),p=h,m=u*Math.sin(d),f=c*3;e[f]=a+Qs*l,e[f+1]=i+Qs*p,e[f+2]=r+Qs*m,t&&(t[f]=l,t[f+1]=p,t[f+2]=m)}}function lr(e,t,s,o,n,a,i=!0){const r=Number.isFinite(t)?Math.max(0,Math.floor(t)):0;if(r===0)return{positions:new Float32Array(0),normals:new Float32Array(0),fields:new Float32Array(0),center:new z,rmsRadius:0};const c=ec(s),h=new Float32Array(r*3),d=new Float32Array(r*3),u=new Float32Array(r);e.updateMatrixWorld(!0),Wo(e.matrixWorld)&&Math.abs(e.matrixWorld.determinant())>=j0?$n.copy(e.matrixWorld).invert():$n.identity();const l=ac();Or(e,$n,l);const p=new z;let m=Qs;if(l.count===0||l.totalArea<=K0||!Number.isFinite(l.totalArea))ic(h,d,r,p,c);else{const y=l.areas,M=l.vertices,b=l.normals,g=l.count,v=l.totalArea;let w=0,S=0,T=0;for(let B=0;B<r;B++){const _=c()*v;let N=0,U=g-1;for(;N<U;){const V=N+U>>>1;y[V]<_?N=V+1:U=V}const O=c(),re=c(),X=Math.sqrt(O),de=1-X,F=X*(1-re),ye=X*re,oe=N*9,le=N*3,Y=B*3,R=de*M[oe]+F*M[oe+3]+ye*M[oe+6],Q=de*M[oe+1]+F*M[oe+4]+ye*M[oe+7],J=de*M[oe+2]+F*M[oe+5]+ye*M[oe+8];h[Y]=R,h[Y+1]=Q,h[Y+2]=J,d[Y]=b[le],d[Y+1]=b[le+1],d[Y+2]=b[le+2],w+=R,S+=Q,T+=J}const P=1/r;p.set(w*P,S*P,T*P);let x=0;for(let B=0;B<r;B++){const _=B*3,N=h[_]-p.x,U=h[_+1]-p.y,O=h[_+2]-p.z;x+=N*N+U*U+O*O}const E=Math.sqrt(x*P);m=Number.isFinite(E)&&E>1e-4?E:Qs}const f=i&&Wo(e.matrixWorld);f?Os.copy(p).applyMatrix4(e.matrixWorld):Os.copy(p);for(let y=0;y<r;y++){const M=y*3;let b=h[M],g=h[M+1],v=h[M+2];f&&(gn.set(b,g,v).applyMatrix4(e.matrixWorld),b=gn.x,g=gn.y,v=gn.z);const w=Oi(b,g,v,Os.x,Os.y,Os.z,n,o),S=zi(b*a,g*a,v*a)*.24;u[y]=tc(w+S)}return{positions:h,normals:d,fields:u,center:p,rmsRadius:m}}function lc(e,t,s){const o=Math.min(Number.isFinite(s)?Math.max(0,Math.floor(s)):0,Math.floor(e.positions.length/3),Math.floor(t.positions.length/3),e.fields.length,t.fields.length);if(o===0)return{posA:new Float32Array(0),normA:new Float32Array(0),posB:new Float32Array(0),normB:new Float32Array(0),phase:new Float32Array(0)};const n=new Float64Array(o),a=new Float64Array(o),i=new Int32Array(o),r=new Int32Array(o),c=1/(Math.PI*2),h=e.center.x,d=e.center.z,u=t.center.x,l=t.center.z;for(let g=0;g<o;g++){const v=g*3,w=Math.atan2(e.positions[v+2]-d,e.positions[v]-h)*c,S=Math.atan2(t.positions[v+2]-l,t.positions[v]-u)*c;n[g]=4*e.fields[g]+.45*w,a[g]=4*(1-t.fields[g])+.45*S,i[g]=g,r[g]=g}i.sort((g,v)=>n[g]-n[v]),r.sort((g,v)=>a[g]-a[v]);let p=Math.max(1,Math.round(o*J0));if(o>1)for(;oc(p,o)!==1;)p=(p+1)%o,p===0&&(p=1);else p=1;const m=new Float32Array(o*3),f=new Float32Array(o*3),y=new Float32Array(o*3),M=new Float32Array(o*3),b=new Float32Array(o*2);for(let g=0;g<o;g++){const v=g*p%o,w=i[g],S=r[g],T=v*3,P=w*3,x=S*3;m[T]=e.positions[P],m[T+1]=e.positions[P+1],m[T+2]=e.positions[P+2],f[T]=e.normals[P],f[T+1]=e.normals[P+1],f[T+2]=e.normals[P+2],y[T]=t.positions[x],y[T+1]=t.positions[x+1],y[T+2]=t.positions[x+2],M[T]=t.normals[x],M[T+1]=t.normals[x+1],M[T+2]=t.normals[x+2];const E=.22+.25*e.fields[w],B=Math.min(.985,Math.max(.54+.24*(1-t.fields[S]),E+.26)),_=v*2;b[_]=E,b[_+1]=B}return{posA:m,normA:f,posB:y,normB:M,phase:b}}const jt=1600,cc=1050,hc=720,oa=900,uc=550,pc=420,Ws=ct.length,jn=.885,dc=2.6,mc=3.6,cr={x:0,y:0,smoothX:0,smoothY:0,active:!1},fc=new I("#1A1830"),vc=new I("#3C3A5C"),gc=new I("#6E56CF"),Mc=new I("#B8B4D8");function yc(e){let t=e>>>0;return()=>{t=t+1831565813|0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function wc(e,t){return t||e>=2?hc:e>=1?cc:jt}function bc(e,t){return t||e>=2?pc:e>=1?uc:oa}function hr(e,t,s){if(t.setFromObject(e),t.isEmpty())return 3;t.getSize(s);const o=s.length()*.5;return!Number.isFinite(o)||o<.1?3:Math.min(mc,Math.max(dc,o))}function Sc(){const e=[0,0,.35],t=[.5,0,-.02],s=[0,0,-.35],o=[-.5,0,-.02],n=[0,.155,.12],a=[0,.125,-.14],i=[0,-.085,.11],r=[0,-.068,-.13],c=[[e,t,n],[t,a,n],[t,s,a],[s,o,a],[o,n,a],[o,e,n],[t,e,i],[r,t,i],[s,t,r],[o,s,r],[i,o,r],[e,o,i]],h=new Float32Array(c.length*9),d=new Float32Array(c.length*6),u=new z,l=new z,p=new z,m=new z,f=new z,y=new z,M=new z;for(let g=0;g<c.length;g++){const v=c[g];if(u.set(v[0][0],v[0][1],v[0][2]),l.set(v[1][0],v[1][1],v[1][2]),p.set(v[2][0],v[2][1],v[2][2]),m.subVectors(l,u),f.subVectors(p,u),y.crossVectors(m,f),M.addVectors(u,l).add(p).multiplyScalar(1/3),y.dot(M)<0){const T=l.x,P=l.y,x=l.z;l.copy(p),p.set(T,P,x)}const w=g*9;h[w]=u.x,h[w+1]=u.y,h[w+2]=u.z,h[w+3]=l.x,h[w+4]=l.y,h[w+5]=l.z,h[w+6]=p.x,h[w+7]=p.y,h[w+8]=p.z;const S=g*6;d[S]=u.x+.5,d[S+1]=(u.z+.35)/.7,d[S+2]=l.x+.5,d[S+3]=(l.z+.35)/.7,d[S+4]=p.x+.5,d[S+5]=(p.z+.35)/.7}const b=new ro;return b.setAttribute("position",new Ze(h,3)),b.setAttribute("uv",new Ze(d,2)),b.computeVertexNormals(),b.computeBoundingSphere(),b}const Wr=`
${Gi}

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
`,Tc=`
${Wr}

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
`,Pc=`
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
`,xc=`
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Ac=`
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
`,Cc=`
varying vec2 vRingPos;

void main() {
  vRingPos = position.xy;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Ic=`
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
`;function Ec(e,t){const s=e.aPosA.array,o=e.aNormA.array,n=e.aPosB.array,a=e.aNormB.array,i=e.aPhase.array,r=e.aSeed.array;for(let c=0;c<jt;c++){const h=t()*2-1,d=t()*Math.PI*2,u=Math.sqrt(Math.max(0,1-h*h)),l=u*Math.cos(d),p=h,m=u*Math.sin(d),f=c*3;s[f]=l,s[f+1]=p,s[f+2]=m,o[f]=l,o[f+1]=p,o[f+2]=m,n[f]=l,n[f+1]=p,n[f+2]=m,a[f]=l,a[f+1]=p,a[f+2]=m;const y=c*2,M=.02+t()*.45;i[y]=M,i[y+1]=Math.min(.985,M+.36+t()*.14);const b=c*4;r[b]=t(),r[b+1]=t(),r[b+2]=t(),r[b+3]=t()}e.aPosA.needsUpdate=!0,e.aNormA.needsUpdate=!0,e.aPosB.needsUpdate=!0,e.aNormB.needsUpdate=!0,e.aPhase.needsUpdate=!0,e.aSeed.needsUpdate=!0}function Rc(e){const t=new ke;t.name="TransitionBridgeAssembly",t.visible=!0;const s={uSrcMatrix:{value:new Fo},uSrcNormalMat:{value:new Cn},uDstMatrix:{value:new Fo},uDstNormalMat:{value:new Cn},uMorphT:{value:0},uBridgeActive:{value:0},uTime:{value:0},uTorsion:{value:0},uRadialBurst:{value:0},uCurlAmp:{value:.45},uPivotCenter:{value:new z},uFlowAxis:{value:new z(0,1,0)},uPointer:{value:new A(0,0)},uShardScale:{value:1}},o=new te({color:16777215,metalness:.86,roughness:.22,envMapIntensity:1.85,normalMap:e.brushedNormal,normalScale:new A(.18,.18),roughnessMap:e.brushedRoughness,transparent:!1,depthWrite:!0,dithering:!0});o.customProgramCacheKey=()=>"morph-pbr-shards-v1",o.onBeforeCompile=R=>{R.uniforms.uSrcMatrix=s.uSrcMatrix,R.uniforms.uSrcNormalMat=s.uSrcNormalMat,R.uniforms.uDstMatrix=s.uDstMatrix,R.uniforms.uDstNormalMat=s.uDstNormalMat,R.uniforms.uMorphT=s.uMorphT,R.uniforms.uBridgeActive=s.uBridgeActive,R.uniforms.uTime=s.uTime,R.uniforms.uTorsion=s.uTorsion,R.uniforms.uRadialBurst=s.uRadialBurst,R.uniforms.uCurlAmp=s.uCurlAmp,R.uniforms.uPivotCenter=s.uPivotCenter,R.uniforms.uFlowAxis=s.uFlowAxis,R.uniforms.uPointer=s.uPointer,R.uniforms.uShardScale=s.uShardScale,R.vertexShader=R.vertexShader.replace("#include <common>",`
#include <common>
${Wr}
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
`),R.fragmentShader=R.fragmentShader.replace("#include <common>",`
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
`)};const n=new pt({uniforms:{...s},vertexShader:Tc,fragmentShader:Pc,transparent:!0,depthWrite:!1,blending:Qt,side:rs});Object.assign(n.uniforms,s);const a=Sc(),i=a.getAttribute("position"),r=a.getAttribute("normal"),c=a.getAttribute("uv"),h=new ao(1,1),d=h.getAttribute("position"),u=h.getAttribute("normal"),l=h.getAttribute("uv"),p=h.getIndex(),m=new Fo().identity(),f=[];for(let R=0;R<Ws;R++){const Q=yc(1380014678+R*2654435761),J=new ds(new Float32Array(jt*3),3),V=new ds(new Float32Array(jt*3),3),L=new ds(new Float32Array(jt*3),3),me=new ds(new Float32Array(jt*3),3),se=new ds(new Float32Array(jt*2),2),pe=new ds(new Float32Array(jt*4),4),Z=new ro;Z.setAttribute("position",i),Z.setAttribute("normal",r),Z.setAttribute("uv",c),Z.setAttribute("aPosA",J),Z.setAttribute("aNormA",V),Z.setAttribute("aPosB",L),Z.setAttribute("aNormB",me),Z.setAttribute("aPhase",se),Z.setAttribute("aSeed",pe),Z.boundingSphere=new ua(new z,100);const $=new ro;$.setAttribute("position",d),$.setAttribute("normal",u),$.setAttribute("uv",l),p&&$.setIndex(p),$.setAttribute("aPosA",J),$.setAttribute("aNormA",V),$.setAttribute("aPosB",L),$.setAttribute("aNormB",me),$.setAttribute("aPhase",se),$.setAttribute("aSeed",pe),$.boundingSphere=new ua(new z,100);const ne=new it(Z,o,jt);ne.name=`TransitionBridgeShards_${R}`,ne.frustumCulled=!1,ne.castShadow=!1,ne.receiveShadow=!1,ne.visible=!0;const ee=new it($,n,oa);ee.name=`TransitionBridgeStreaks_${R}`,ee.frustumCulled=!1,ee.castShadow=!1,ee.receiveShadow=!1,ee.visible=!0;for(let we=0;we<jt;we++){ne.setMatrixAt(we,m);const Ie=Q();Ie<.5?ne.setColorAt(we,fc):Ie<.75?ne.setColorAt(we,vc):Ie<.9?ne.setColorAt(we,gc):ne.setColorAt(we,Mc)}ne.instanceMatrix.needsUpdate=!0,ne.instanceColor&&(ne.instanceColor.needsUpdate=!0);for(let we=0;we<oa;we++)ee.setMatrixAt(we,m);ee.instanceMatrix.needsUpdate=!0;const Re={shardMesh:ne,streakMesh:ee,shardGeo:Z,streakGeo:$,aPosA:J,aNormA:V,aPosB:L,aNormB:me,aPhase:se,aSeed:pe,srcCenterLocal:new z,dstCenterLocal:new z,srcSpan:3,dstSpan:3,captured:!1};Ec(Re,Q),f.push(Re),t.add(ne),t.add(ee)}const y=new ao(14,14),M=new pt({uniforms:{uAlpha:{value:0},uMorphT:{value:0},uTime:{value:0}},vertexShader:xc,fragmentShader:Ac,transparent:!0,depthWrite:!1,blending:Qt,side:rs}),b=new D(y,M);b.name="TransitionBridgePedestalCaustic",b.rotation.x=-Math.PI*.5,b.frustumCulled=!1,b.visible=!0,t.add(b);const g=new yr(.985,1,72),v=new pt({uniforms:{uAlpha:{value:0},uMorphT:{value:0},uTime:{value:0}},vertexShader:Cc,fragmentShader:Ic,transparent:!0,depthWrite:!1,blending:Qt,side:rs}),w=new D(g,v);w.name="TransitionBridgeVernierArc",w.frustumCulled=!1,w.visible=!0,t.add(w);const S=new Si,T=new z,P=new z,x=new z,E=new z,B=new z,_=new z(0,0,1),N=new Es,U=new Es,O=[];let re=[],X=0;function de(R){X=Number.isFinite(R)?Math.max(0,Math.floor(R)):0}function F(){for(let R=0;R<Ws;R++)f[R].shardMesh.visible=!1,f[R].streakMesh.visible=!1;b.visible=!1,w.visible=!1}function ye(R,Q){const J=oe(R,Q);for(;!J.next().done;);}function*oe(R,Q){if(re=R,R.length!==0){O.length=R.length;for(let J=0;J<R.length;J++)O[J]=R[J].group.visible;for(let J=0;J<Ws;J++){const V=ct[J],L=f[J],me=R[V.srcIndex],se=R[V.dstIndex];if(!me||!se){L.captured=!1;continue}me.group.visible=!0,me.update(V.srcP,0,cr,Q),me.group.updateMatrixWorld(!0);const pe=hr(me.group,S,T),Z=lr(me.group,jt,2e3+J*2,V.modeA,pe,.95,!0);yield,se.group.visible=!0,se.update(V.dstP,0,cr,Q),se.group.updateMatrixWorld(!0);const $=hr(se.group,S,T),ne=lr(se.group,jt,2e3+J*2+1,V.modeB,$,.95,!0),ee=lc(Z,ne,jt);L.aPosA.array.set(ee.posA),L.aNormA.array.set(ee.normA),L.aPosB.array.set(ee.posB),L.aNormB.array.set(ee.normB),L.aPhase.array.set(ee.phase),L.aPosA.needsUpdate=!0,L.aNormA.needsUpdate=!0,L.aPosB.needsUpdate=!0,L.aNormB.needsUpdate=!0,L.aPhase.needsUpdate=!0,L.srcCenterLocal.copy(Z.center),L.dstCenterLocal.copy(ne.center),L.srcSpan=pe,L.dstSpan=$,L.captured=!0,yield}for(let J=0;J<R.length;J++)R[J].group.visible=O[J]}}function le(R,Q,J,V){const L=Te(Number.isFinite(R)?R:0),me=aa(L);if(!me){F(),t.visible=!1;return}const{bridge:se,localT:pe}=me,Z=se.id,$=f[Z],ne=re[se.srcIndex],ee=re[se.dstIndex];if(!$||!ne||!ee){F(),t.visible=!1;return}const Re=Be(0,.08,pe)*(1-Be(.92,1,pe));if(Re<=.002){F(),t.visible=!1;return}t.visible=!0;const we=wc(X,V),Ie=bc(X,V);for(let _e=0;_e<Ws;_e++){const qe=_e===Z;f[_e].shardMesh.visible=qe,f[_e].streakMesh.visible=qe}$.shardMesh.count=we,$.streakMesh.count=Ie,ne.group.updateWorldMatrix(!0,!1),ee.group.updateWorldMatrix(!0,!1);const je=ne.group.matrixWorld,st=ee.group.matrixWorld;s.uSrcMatrix.value.copy(je),s.uSrcNormalMat.value.getNormalMatrix(je),s.uDstMatrix.value.copy(st),s.uDstNormalMat.value.getNormalMatrix(st),P.copy($.srcCenterLocal).applyMatrix4(je),x.copy($.dstCenterLocal).applyMatrix4(st),s.uPivotCenter.value.addVectors(P,x).multiplyScalar(.5),E.lerpVectors(P,x,pe),B.set(se.flowAxis[0],se.flowAxis[1],se.flowAxis[2]),B.lengthSq()>1e-6?B.normalize():B.set(0,1,0),s.uFlowAxis.value.copy(B),s.uMorphT.value=pe,s.uBridgeActive.value=Re,s.uTime.value=Q,s.uTorsion.value=se.torsion,s.uRadialBurst.value=se.radialBurst,s.uCurlAmp.value=V?.36:.46,s.uPointer.value.set(J.smoothX,J.smoothY),s.uShardScale.value=V?1.7:1.6;const Me=L<=jn;if(b.visible=Me,Me){const _e=1-Be(jn-.045,jn,L);b.position.set(E.x,E.y-2.3,E.z),M.uniforms.uAlpha.value=Math.min(.22,Re*_e*.22),M.uniforms.uMorphT.value=pe,M.uniforms.uTime.value=Q}w.visible=!0;const ae=.5*($.srcSpan+$.dstSpan),Ae=Math.max(1.35,Math.min(3.15,ae*(.68+.1*Math.sin(pe*Math.PI))));w.position.copy(E),w.scale.setScalar(Ae),N.setFromUnitVectors(_,B),U.setFromAxisAngle(_,Q*.12+pe*Math.PI*.5),w.quaternion.multiplyQuaternions(N,U),v.uniforms.uAlpha.value=Math.min(.26,Re*.26),v.uniforms.uMorphT.value=pe,v.uniforms.uTime.value=Q}function Y(){for(let R=0;R<Ws;R++){const Q=f[R];Q.shardGeo.dispose(),Q.streakGeo.dispose(),Q.shardMesh.dispose(),Q.streakMesh.dispose()}a.dispose(),h.dispose(),o.dispose(),n.dispose(),y.dispose(),M.dispose(),g.dispose(),v.dispose()}return{group:t,captureKeyframes:ye,captureKeyframeSteps:oe,update:le,setQualityTier:de,dispose:Y}}const Nc=`
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,kc=`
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
`;function Bc(){const e=new pt({name:"TransitionPostPass",uniforms:{tDiffuse:{value:null},uEnergy:{value:0},uVelocity:{value:0},uTime:{value:0},uAspect:{value:1}},vertexShader:Nc,fragmentShader:kc,depthTest:!1,depthWrite:!1}),t=new Rr(e);return t.enabled=!1,t}const Ps=[{progress:0,color:new I("#07070D"),fogDensity:.05},{progress:.23,color:new I("#0B0D1D"),fogDensity:.052},{progress:.37,color:new I("#0D0F23"),fogDensity:.056},{progress:.5,color:new I("#121026"),fogDensity:.06},{progress:.62,color:new I("#0D0D20"),fogDensity:.058},{progress:.755,color:new I("#0D0D20"),fogDensity:.058},{progress:.76,color:new I("#0C0C1A"),fogDensity:.048},{progress:.89,color:new I("#0C0C1A"),fogDensity:.044},{progress:1,color:new I("#090914"),fogDensity:.024}],Us=[{progress:0,color:new I("#6E56CF")},{progress:.23,color:new I("#746BE0")},{progress:.37,color:new I("#7D78EA")},{progress:.5,color:new I("#7E68DE")},{progress:.62,color:new I("#8874F2")},{progress:.755,color:new I("#8874F2")},{progress:.76,color:new I("#7C67E3")},{progress:.89,color:new I("#7A63DF")},{progress:1,color:new I("#7662DA")}],ys=new I,ur=new I;function pr(e){const t=e<0?0:e>1?1:e;return t*t*(3-2*t)}function _c(e=256,t=256){const s=document.createElement("canvas");s.width=e,s.height=t;const o=s.getContext("2d");if(o){const a=o.createImageData(e,t),i=a.data;for(let r=0;r<t;r++){const h=(r+.5)/t*2-1,d=Math.abs(h),u=r===0||r===t-1,l=Math.exp(-(h*h)/.52),p=pr((1-d)/.18),m=u?0:l*p;for(let f=0;f<e;f++){const y=(r*e+f)*4,M=f===0||f===e-1;let b=0;if(!M&&m>0){const w=(f+.5)/e*2-1,S=Math.abs(w),T=Math.exp(-(w*w)/.24),P=pr((1-S)/.2);b=T*P*m}const g=Math.max(0,Math.min(255,Math.round(b*255)));i[y]=g,i[y+1]=g,i[y+2]=g,i[y+3]=255}}o.putImageData(a,0,0)}const n=new qo(s);return n.name="StudioFeatheredSoftbox",n.colorSpace=us,n.wrapS=In,n.wrapT=In,n.minFilter=Zo,n.magFilter=Zo,n.generateMipmaps=!1,n.needsUpdate=!0,n}function Fc(e,t,s,o,n,a){const i=new Uo({color:new I(n).multiplyScalar(a),map:t,side:rs,toneMapped:!1}),r=new D(e,i);return r.scale.set(s,o,1),r}function Dc(e,t,s){const o=new Uo({color:197382,side:rs,toneMapped:!1}),n=new D(e,o);return n.scale.set(t,s,1),n}function Lc(e){const t=new Cr;t.background=new I("#07070D");const s=_c(256,256),o=[],n=[],a=new St(24,16,24),i=new Uo({color:460557,side:Pi}),r=new D(a,i);t.add(r),o.push(a),n.push(i);const c=new St(.45,14,18),h=new Uo({color:592147});o.push(c),n.push(h);const d=new D(c,h);d.position.set(-11.2,0,0),t.add(d);const u=new D(c,h);u.position.set(11.2,0,0),t.add(u);const l=new ao(1,1);o.push(l);const p=(X,de,F,ye)=>{const oe=Fc(l,s,X,de,F,ye);return t.add(oe),n.push(oe.material),oe},m=(X,de)=>{const F=Dc(l,X,de);return t.add(F),n.push(F.material),F},f=p(14,.75,"#ECEAF4",4.4);f.position.set(0,6.2,-7.8),f.lookAt(0,0,0);const y=p(12.5,2.4,"#ECEAF4",2.4);y.position.set(0,7.2,-.6),y.rotation.x=Math.PI/2;const M=p(3,10.5,"#6E56CF",2.75);M.position.set(-9.4,1,-2),M.rotation.y=Math.PI/2.2;const b=p(2.8,11,"#C4B5FD",3.5);b.position.set(9.4,1.6,-2.6),b.rotation.y=-Math.PI/2.3;const g=p(3.6,10.5,"#463F7A",1.8);g.position.set(-8.9,1.1,3.6),g.lookAt(0,.3,0);const v=p(3.6,10.5,"#524B8A",1.95);v.position.set(8.9,1.2,3.6),v.lookAt(0,.3,0);const w=42*Math.PI/180,S=7.4,T=Math.sin(w)*S,P=Math.cos(w)*S,x=m(5.5,11);x.position.set(-T,.2,P),x.lookAt(0,.2,0);const E=m(5.5,11);E.position.set(T,.2,P),E.lookAt(0,.2,0);const B=p(3.6,7.2,"#9D9AB5",1.55);B.position.set(1.6,2.8,9.6),B.lookAt(0,0,0);const _=p(3.8,5.8,"#9A96C4",1.75);_.position.set(-1.9,3.2,9.4),_.lookAt(0,0,0);const N=p(7.6,3,"#6E56CF",1.9);N.position.set(2.2,-5.8,6.4),N.lookAt(0,0,0);const U=p(16,16,"#18142C",1);U.position.set(0,-6.8,0),U.rotation.x=-Math.PI/2;const O=new xi(e),re=O.fromScene(t,.035);for(const X of o)X.dispose();for(const X of n)X.dispose();return O.dispose(),{pmremTarget:re,envMap:re.texture,softboxTexture:s}}function Gc(e,t){const s=Math.max(0,Math.min(1,e));for(let n=0;n<Ps.length-1;n++){const a=Ps[n],i=Ps[n+1];if(s<=i.progress){const r=i.progress-a.progress||1,c=Math.max(0,Math.min(1,(s-a.progress)/r)),h=c*c*(3-2*c);return t.lerpColors(a.color,i.color,h),a.fogDensity+(i.fogDensity-a.fogDensity)*h}}const o=Ps[Ps.length-1];return t.copy(o.color),o.fogDensity}function zc(e,t){const s=Math.max(0,Math.min(1,e));for(let o=0;o<Us.length-1;o++){const n=Us[o],a=Us[o+1];if(s<=a.progress){const i=a.progress-n.progress||1,r=Math.max(0,Math.min(1,(s-n.progress)/i)),c=r*r*(3-2*r);t.lerpColors(n.color,a.color,c);return}}t.copy(Us[Us.length-1].color)}function Oc(e,t){const{pmremTarget:s,envMap:o,softboxTexture:n}=Lc(e);t.environment=o,t.environmentIntensity=1.25;const a=new I("#07070D"),i=new pa(460557,Ps[0].fogDensity);t.background=a,t.fog=i;const r=new da(14208767,2.4);r.position.set(5,6,-4),r.castShadow=!1,t.add(r);const c=new da(7231183,2.25);c.position.set(-6,2.5,-3.5),c.castShadow=!1,t.add(c);const h=new Ti(12891645,1.5,14,1.8);h.position.set(1.6,1.1,4.4),t.add(h);let d=Number.NaN,u=Number.NaN;const l=(g,v)=>{const w=Number.isFinite(g)?g:0,S=Number.isFinite(v)?v:0;Math.abs(w-d)<1e-4&&Math.abs(S-u)<1e-4||(d=w,u=S,h.position.set(w*3.5+1.6,S*2.2+1.1,4.4))};let p=Number.NaN,m=Number.NaN,f=-1,y=null;return{envMap:o,keyRim:r,counterRim:c,cursorLight:h,updatePointer:l,updateAtmosphere:(g,v,w=0)=>{const S=Number.isFinite(v)?Math.max(0,Math.min(1,v)):0,T=Number.isFinite(w)?w:0;if(g===y&&Math.abs(S-p)<1e-4&&Math.abs(T-m)<.001)return;g!==y&&(f=-1,y=g),p=S,m=T;const P=Gc(S,ys),x=Kn(S),E=aa(S),B=E?E.localT:0,_=P+x*.012,N=ys.getHex();g.background instanceof I?N!==f&&g.background.copy(ys):(a.copy(ys),g.background=a),g.fog instanceof pa?(N!==f&&g.fog.color.copy(ys),g.fog.density=_):(i.color.copy(ys),i.density=_,g.fog=i),r.intensity=2.4+x*1.2,c.intensity=2.25+x*1.15,g.environmentIntensity=1.25+x*.33,h.intensity=1.5+x*.8,zc(S,ur),c.color.copy(ur);const U=S*Math.PI*1.4,O=Math.sin(B*Math.PI*2)*x*1.15,re=Math.sin(T*.65)*.08,X=5*Math.cos(U*.25)+1.8*Math.sin(U*.5),de=6-Math.sin(U)*.85+re,F=-4+Math.sin(U*.35)*1.1,ye=Math.cos(O),oe=Math.sin(O);r.position.set(X*ye-F*oe,de,X*oe+F*ye);const le=-6*Math.cos(U*.22)-1.2*Math.sin(U*.45),Y=2.5+Math.cos(U*.7)*.75-re,R=-3.5-Math.cos(U*.3)*.9,Q=Math.cos(-O),J=Math.sin(-O);c.position.set(le*Q-R*J,Y,le*J+R*Q),f=N},dispose:()=>{t.environment===o&&(t.environment=null);const g=[r,c,h];for(const v of g)t.remove(v),v.dispose();n.dispose(),s.dispose()}}}const Bt=640,Zt=960,Ur=768,Wc=1152,G={backdropTop:"#0B0B17",backdropMid:"#131126",backdropBottom:"#090A14",coolMistPearl:"#ECEAF4",silverLavender:"#9D9AB5",smokedAmethyst:"#6E56CF",electricIris:"#9B87F5",softVioletGlow:"#C4B5FD",frameStroke:"rgba(196, 181, 253, 0.38)",hairlineSoft:"rgba(196, 181, 253, 0.26)",gridLine:"rgba(157, 154, 181, 0.22)"},Uc='"Playfair Display", "Cormorant Garamond", Georgia, "Times New Roman", serif',Ye='"JetBrains Mono", "SF Mono", "Fira Code", ui-monospace, Menlo, monospace',Vc='"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif',C={x:48,y:216,w:544,h:522};function Hc(e,t){const s=e.createLinearGradient(0,0,0,Zt);s.addColorStop(0,G.backdropTop),s.addColorStop(.48,G.backdropMid),s.addColorStop(1,G.backdropBottom),e.fillStyle=s,e.fillRect(0,0,Bt,Zt);const o=e.createRadialGradient(Bt*.5,Zt*.46,24,Bt*.5,Zt*.46,360);o.addColorStop(0,"rgba(110, 86, 207, 0.15)"),o.addColorStop(.55,"rgba(24, 20, 44, 0.08)"),o.addColorStop(1,"rgba(7, 7, 13, 0)"),e.fillStyle=o,e.fillRect(0,0,Bt,Zt);const n=e.createRadialGradient(Bt*.5,Zt*.5,Bt*.28,Bt*.5,Zt*.5,Zt*.64);n.addColorStop(0,"rgba(7, 7, 13, 0)"),n.addColorStop(1,"rgba(7, 7, 13, 0.52)"),e.fillStyle=n,e.fillRect(0,0,Bt,Zt);const a=24,i=Bt-a*2,r=Zt-a*2;e.strokeStyle=G.frameStroke,e.lineWidth=1,e.strokeRect(a+.5,a+.5,i-1,r-1);const c=12,h=[[a,a,1,1],[Bt-a,a,-1,1],[a,Zt-a,1,-1],[Bt-a,Zt-a,-1,-1]];e.strokeStyle="rgba(196, 181, 253, 0.78)",e.lineWidth=1.25;for(const[p,m,f,y]of h)e.beginPath(),e.moveTo(p,m+y*c),e.lineTo(p,m),e.lineTo(p+f*c,m),e.stroke(),e.beginPath(),e.moveTo(p-f*6,m),e.lineTo(p-f*2,m),e.moveTo(p,m-y*6),e.lineTo(p,m-y*2),e.stroke();e.save(),e.font=`600 18px ${Ye}`,e.fillStyle=G.softVioletGlow,e.textBaseline="middle",e.textAlign="left",e.fillText(t.index,48,68),e.strokeStyle="rgba(155, 135, 245, 0.55)",e.lineWidth=1,e.beginPath(),e.moveTo(84,68),e.lineTo(132,68),e.stroke(),e.font=`500 11px ${Ye}`,e.fillStyle=G.silverLavender,e.textAlign="right",e.fillText(`PLATE // ${t.index}`,Bt-48,68),e.font=`700 36px ${Uc}`,e.fillStyle=G.coolMistPearl,e.textAlign="left",e.textBaseline="alphabetic",e.fillText(t.title,48,128),e.font=`500 13px ${Ye}`,e.fillStyle=G.silverLavender,e.fillText(t.subtitle,49,162),e.strokeStyle=G.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(48,192.5),e.lineTo(Bt-48,192.5),e.stroke(),e.strokeStyle=G.electricIris,e.lineWidth=2,e.beginPath(),e.moveTo(48,192.5),e.lineTo(96,192.5),e.stroke(),e.fillStyle="rgba(7, 7, 13, 0.48)",e.fillRect(C.x,C.y,C.w,C.h),e.strokeStyle="rgba(157, 154, 181, 0.26)",e.lineWidth=1,e.strokeRect(C.x+.5,C.y+.5,C.w-1,C.h-1);const d=7;e.strokeStyle="rgba(196, 181, 253, 0.45)";const u=[[C.x,C.y,1,1],[C.x+C.w,C.y,-1,1],[C.x,C.y+C.h,1,-1],[C.x+C.w,C.y+C.h,-1,-1]];for(const[p,m,f,y]of u)e.beginPath(),e.moveTo(p,m+y*d),e.lineTo(p,m),e.lineTo(p+f*d,m),e.stroke();e.strokeStyle=G.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(48,762.5),e.lineTo(Bt-48,762.5),e.stroke(),e.font=`500 11px ${Ye}`,e.fillStyle="rgba(157, 154, 181, 0.82)",e.textAlign="left",e.fillText("SYSTEM SPECIFICATION",48,796),e.fillText("ARCHITECTURE",332,796),e.font=`500 13px ${Ye}`,e.fillStyle=G.coolMistPearl,e.fillText(t.metaLeft,48,822),e.fillText(t.metaRight,332,822);const l=890;e.strokeStyle="rgba(157, 154, 181, 0.34)",e.lineWidth=1,e.beginPath(),e.moveTo(48,l),e.lineTo(220,l),e.stroke();for(let p=0;p<=8;p++){const m=48+p*21.5,f=p%4===0?6:3;e.beginPath(),e.moveTo(m,l-f),e.lineTo(m,l+1),e.stroke()}e.font=`500 10px ${Ye}`,e.fillStyle="rgba(157, 154, 181, 0.75)",e.textAlign="right",e.fillText(t.id.toUpperCase(),Bt-48,l+3),e.restore()}function Xc(e,t,s,o,n,a){const i=Math.min(a,o/2,n/2);e.beginPath(),e.moveTo(t+i,s),e.lineTo(t+o-i,s),e.quadraticCurveTo(t+o,s,t+o,s+i),e.lineTo(t+o,s+n-i),e.quadraticCurveTo(t+o,s+n,t+o-i,s+n),e.lineTo(t+i,s+n),e.quadraticCurveTo(t,s+n,t,s+n-i),e.lineTo(t,s+i),e.quadraticCurveTo(t,s,t+i,s),e.closePath()}function Yc(e){e.save(),e.beginPath(),e.rect(C.x+1,C.y+1,C.w-2,C.h-2),e.clip(),e.strokeStyle=G.gridLine,e.lineWidth=1;for(let u=C.x+48;u<C.x+C.w;u+=48)e.beginPath(),e.moveTo(u+.5,C.y),e.lineTo(u+.5,C.y+C.h),e.stroke();e.font=`500 11px ${Ye}`,e.fillStyle=G.silverLavender,e.fillText("VOLUMETRIC B-SCAN STACK // Z = 01..14",C.x+22,C.y+28);const t=14,s=C.x+40,o=C.w-92,n=96;for(let u=0;u<t;u++){const l=u/(t-1),p=(1-l)*24,m=C.y+108+l*168,f=[],y=[];for(let M=0;M<=n;M++){const b=M/n,g=s+p+b*o,v=(b-.41)/.085,w=(b-.62)/.075,S=(b-.27)/.06,T=34*Math.exp(-(v*v)),P=22*Math.exp(-(w*w)),x=12*Math.exp(-(S*S)),E=.35+.65*Math.sin(Math.PI*(.15+.72*l)),B=Math.sin(b*28+u*.9)*1.6,_=m-(T+P+x)*E+B,N=(b-.5)/.14,U=20*Math.exp(-(N*N)),O=m-34+U*(.5+.5*l)+Math.cos(b*18+u)*1.1;f.push([g,_]),y.push([g,O])}e.beginPath(),e.moveTo(f[0][0],f[0][1]);for(let M=1;M<f.length;M++)e.lineTo(f[M][0],f[M][1]);if(e.lineTo(f[f.length-1][0],m+26),e.lineTo(f[0][0],m+26),e.closePath(),e.fillStyle="rgba(11, 11, 23, 0.9)",e.fill(),u%2===0||u===t-1){e.beginPath(),e.moveTo(y[0][0],y[0][1]);for(let M=1;M<y.length;M++)e.lineTo(y[M][0],y[M][1]);e.strokeStyle=u===t-1?"rgba(157, 154, 181, 0.66)":"rgba(157, 154, 181, 0.28)",e.lineWidth=1,e.stroke()}e.beginPath(),e.moveTo(f[0][0],f[0][1]);for(let M=1;M<f.length;M++)e.lineTo(f[M][0],f[M][1]);u===t-1?(e.strokeStyle=G.coolMistPearl,e.lineWidth=2.1):u>=t-5?(e.strokeStyle=G.electricIris,e.lineWidth=1.4):(e.strokeStyle=G.smokedAmethyst,e.lineWidth=1.1),e.stroke()}const a=C.y+306;e.strokeStyle=G.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(C.x+20,a),e.lineTo(C.x+C.w-20,a),e.stroke(),e.font=`500 11px ${Ye}`,e.fillStyle=G.silverLavender,e.fillText("RPE SURFACE",C.x+22,a+24),e.textAlign="right",e.fillStyle=G.softVioletGlow,e.fillText("ILLUSTRATIVE",C.x+C.w-22,a+24),e.textAlign="left";const i=C.x+36,r=a+38,c=C.w-72,h=152;e.fillStyle="rgba(14, 15, 31, 0.72)",e.fillRect(i,r,c,h),e.strokeStyle="rgba(155, 135, 245, 0.36)",e.strokeRect(i+.5,r+.5,c-1,h-1),e.strokeStyle="rgba(157, 154, 181, 0.26)",e.beginPath(),e.moveTo(i+c*.5,r),e.lineTo(i+c*.5,r+h),e.moveTo(i,r+h*.5),e.lineTo(i+c,r+h*.5),e.stroke();const d=[{cx:i+c*.4,cy:r+h*.52,rx:98,ry:56,rings:6,angle:-.18},{cx:i+c*.67,cy:r+h*.46,rx:68,ry:42,rings:5,angle:.22}];for(const u of d){for(let l=u.rings;l>=1;l--){const p=l/u.rings;e.save(),e.translate(u.cx,u.cy),e.rotate(u.angle),e.beginPath();const m=48;for(let f=0;f<=m;f++){const y=f/m*Math.PI*2,M=1+.06*Math.sin(y*3+l)+.04*Math.cos(y*2),b=Math.cos(y)*u.rx*p*M,g=Math.sin(y)*u.ry*p*M;f===0?e.moveTo(b,g):e.lineTo(b,g)}e.closePath(),l===1?(e.fillStyle="rgba(236, 234, 244, 0.16)",e.fill(),e.strokeStyle=G.coolMistPearl,e.lineWidth=1.5):l<=3?(e.strokeStyle=G.electricIris,e.lineWidth=1.2):(e.strokeStyle="rgba(110, 86, 207, 0.78)",e.lineWidth=1),e.stroke(),e.restore()}e.fillStyle=G.coolMistPearl,e.beginPath(),e.arc(u.cx,u.cy,2.5,0,Math.PI*2),e.fill()}e.restore()}function qc(e){e.save(),e.beginPath(),e.rect(C.x+1,C.y+1,C.w-2,C.h-2),e.clip(),e.fillStyle="rgba(157, 154, 181, 0.25)";for(let v=C.x+28;v<C.x+C.w-16;v+=28)for(let w=C.y+28;w<C.y+C.h-16;w+=28)e.fillRect(v,w,1.5,1.5);e.font=`500 11px ${Ye}`,e.fillStyle=G.silverLavender,e.fillText("SERVICE OVERVIEW // AMQP + REST",C.x+22,C.y+28);const t=(v,w,S,T,P,x,E=!1)=>{e.fillStyle=E?"rgba(24, 20, 44, 0.94)":"rgba(14, 15, 31, 0.94)",Xc(e,v,w,S,T,4),e.fill(),e.strokeStyle=E?G.electricIris:"rgba(196, 181, 253, 0.46)",e.lineWidth=E?1.5:1,e.stroke(),e.fillStyle=E?G.coolMistPearl:G.electricIris,e.beginPath(),e.arc(v+12,w+14,2.5,0,Math.PI*2),e.fill(),e.font=`600 13px ${Vc}`,e.fillStyle=G.coolMistPearl,e.textAlign="center",e.fillText(P,v+S/2,w+T*.48),e.font=`500 10px ${Ye}`,e.fillStyle=G.silverLavender,e.fillText(x,v+S/2,w+T*.78),e.textAlign="left"},s=(v,w)=>{e.fillStyle=G.coolMistPearl,e.beginPath(),e.arc(v,w,2.5,0,Math.PI*2),e.fill()},o={x:C.x+172,y:C.y+52,w:200,h:56},n=C.y+188,a=114,i=72,r=16,c=C.x+(C.w-(a*4+r*3))/2,h=[{title:"AUTH",sub:"JWT · RBAC",x:c,accent:!1},{title:"DEVICE",sub:"FASTAPI · IOT",x:c+(a+r),accent:!1},{title:"MONITOR",sub:"ALERTS",x:c+(a+r)*2,accent:!1},{title:"CHAT",sub:"PHI-3 LLM",x:c+(a+r)*3,accent:!0}],d=C.y+382,u=216,l=68,p={x:C.x+44,y:d,w:u,h:l},m={x:C.x+C.w-44-u,y:d,w:u,h:l},f=C.y+146,y=o.x+o.w/2,M=o.y+o.h;e.strokeStyle="rgba(196, 181, 253, 0.56)",e.lineWidth=1.1,e.beginPath(),e.moveTo(y,M),e.lineTo(y,f),e.moveTo(h[0].x+a/2,f),e.lineTo(h[3].x+a/2,f);for(const v of h){const w=v.x+a/2;e.moveTo(w,f),e.lineTo(w,n)}e.stroke();const b=C.y+314,g=C.y+340;e.strokeStyle="rgba(155, 135, 245, 0.74)",e.lineWidth=1.2,e.beginPath();for(const v of[0,1,2,3]){const w=h[v].x+a/2-12;e.moveTo(w,n+i),e.lineTo(w,b)}e.moveTo(h[0].x+a/2-12,b),e.lineTo(h[3].x+a/2-12,b),e.moveTo(p.x+p.w*.45,b),e.lineTo(p.x+p.w*.45,p.y),e.stroke(),e.strokeStyle="rgba(157, 154, 181, 0.54)",e.lineWidth=1.1,e.setLineDash([4,3]),e.beginPath();for(const v of[0,1,2]){const w=h[v].x+a/2+14;e.moveTo(w,n+i),e.lineTo(w,g)}e.moveTo(h[0].x+a/2+14,g),e.lineTo(m.x+m.w*.55,g),e.moveTo(m.x+m.w*.55,g),e.lineTo(m.x+m.w*.55,m.y),e.stroke(),e.setLineDash([]),t(o.x,o.y,o.w,o.h,"TRAEFIK","REVERSE PROXY · JWT",!0),s(y,M);for(const v of h)t(v.x,n,a,i,v.title,v.sub,v.accent),s(v.x+a/2,n);t(p.x,p.y,p.w,p.h,"RABBITMQ","AMQP EVENT BROKER",!0),t(m.x,m.y,m.w,m.h,"POSTGRES","RELATIONAL STORE",!1),s(p.x+p.w*.45,p.y),s(m.x+m.w*.55,m.y),e.font=`500 10px ${Ye}`,e.fillStyle=G.softVioletGlow,e.fillText("HTTP ROUTE",y+10,C.y+132),e.fillStyle=G.silverLavender,e.fillText("QUEUE",h[3].x+a/2-2,b-7),e.fillText("SQL",m.x+m.w*.55+10,g+14),e.restore()}function $c(e){e.save(),e.beginPath(),e.rect(C.x+1,C.y+1,C.w-2,C.h-2),e.clip();const t=C.x+24,s=C.y+44,o=C.w-48,n=166;e.font=`500 11px ${Ye}`,e.fillStyle=G.silverLavender,e.fillText("CARDIAC TELEMETRY // ECG + SPO2",t,C.y+28),e.textAlign="right",e.fillStyle=G.softVioletGlow,e.fillText("ILLUSTRATIVE",t+o,C.y+28),e.textAlign="left",e.fillStyle="rgba(11, 11, 23, 0.72)",e.fillRect(t,s,o,n),e.strokeStyle="rgba(157, 154, 181, 0.32)",e.lineWidth=1,e.strokeRect(t+.5,s+.5,o-1,n-1),e.strokeStyle=G.gridLine;for(let m=t+36;m<t+o;m+=36)e.beginPath(),e.moveTo(m+.5,s),e.lineTo(m+.5,s+n),e.stroke();for(let m=s+33;m<s+n;m+=33)e.beginPath(),e.moveTo(t,m+.5),e.lineTo(t+o,m+.5),e.stroke();const a=s+72;e.beginPath();const i=260;for(let m=0;m<=i;m++){const f=m/i,y=t+8+f*(o-16),M=f*4.4%1;let b=0;if(M>.12&&M<.22)b=-8*Math.sin((M-.12)/.1*Math.PI);else if(M>=.27&&M<.31)b=10*((M-.27)/.04);else if(M>=.31&&M<.35){const v=(M-.31)/.04;b=10-62*(v<.5?v*2:(1-v)*2)}else if(M>=.35&&M<.4){const v=(M-.35)/.05;b=16*Math.sin(v*Math.PI)}else M>=.5&&M<.68&&(b=-14*Math.sin((M-.5)/.18*Math.PI));const g=a+b;m===0?e.moveTo(y,g):e.lineTo(y,g)}e.strokeStyle="rgba(155, 135, 245, 0.46)",e.lineWidth=4,e.stroke(),e.strokeStyle=G.coolMistPearl,e.lineWidth=1.6,e.stroke();const r=s+132;e.beginPath();for(let m=0;m<=i;m++){const f=m/i,y=t+8+f*(o-16),M=(f*4.4+.85)%1,b=(M-.24)/.11,g=(M-.48)/.14,v=Math.exp(-(b*b))*20+Math.exp(-(g*g))*8,w=r-v;m===0?e.moveTo(y,w):e.lineTo(y,w)}e.strokeStyle=G.electricIris,e.lineWidth=1.35,e.stroke();const c=C.y+236;e.strokeStyle=G.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(t,c),e.lineTo(t+o,c),e.stroke(),e.font=`500 11px ${Ye}`,e.fillStyle=G.silverLavender,e.fillText("LIME FEATURE ATTRIBUTION // XGBOOST",t,c+26),e.textAlign="right",e.fillStyle=G.softVioletGlow,e.fillText("ONE TEST CASE",t+o,c+26),e.textAlign="left";const h=C.x+336,d=760,u=c+56,l=34;e.strokeStyle="rgba(196, 181, 253, 0.46)",e.beginPath(),e.moveTo(h+.5,c+40),e.lineTo(h+.5,u+l*5+22),e.stroke(),e.font=`500 10px ${Ye}`,e.fillStyle="rgba(157, 154, 181, 0.82)",e.textAlign="center",e.fillText("0.00",h,u+l*5+36),e.fillText("-0.1",h-d*.1,u+l*5+36),e.fillText("+0.1",h+d*.1,u+l*5+36),e.textAlign="left",[{label:"MIN O2 SATURATION",weight:.124},{label:"MAX HEART RATE",weight:-.088},{label:"MEAN TEMPERATURE",weight:-.073},{label:"MEAN HEART RATE",weight:-.0546},{label:"MAX DIASTOLIC BP",weight:.05},{label:"MIN TEMPERATURE",weight:-.043}].forEach((m,f)=>{const y=u+f*l;e.strokeStyle="rgba(157, 154, 181, 0.19)",e.beginPath(),e.moveTo(t,y+7),e.lineTo(t+o,y+7),e.stroke(),e.font=`500 11px ${Ye}`,e.fillStyle=G.coolMistPearl,e.textAlign="left",e.fillText(m.label,t,y+11);const M=Math.abs(m.weight)*d,b=12,g=m.weight>=0?h:h-M;e.fillStyle=m.weight>=0?"rgba(155, 135, 245, 0.36)":"rgba(110, 86, 207, 0.32)",e.fillRect(g,y+1,M,b),e.strokeStyle=m.weight>=0?G.softVioletGlow:G.smokedAmethyst,e.lineWidth=1.2,e.strokeRect(g+.5,y+1.5,M-1,b-1);const v=`${m.weight>=0?"+":""}${m.weight.toFixed(2)}`;e.font=`500 11px ${Ye}`,e.fillStyle=m.weight>=0?G.softVioletGlow:G.silverLavender,m.weight>=0?(e.textAlign="left",e.fillText(v,g+M+8,y+11)):(e.textAlign="right",e.fillText(v,g-8,y+11))}),e.restore()}function Pn(e,t,s){if(e.children!==null){for(const r of e.children)if(t.x>=r.x&&t.x<=r.x+r.w&&t.y>=r.y&&t.y<=r.y+r.h){Pn(r,t,s);return}return}if(e.point===null||e.depth>=s){e.point=t;return}const o=e.w/2,n=e.h/2,a=e.depth+1;e.children=[{x:e.x,y:e.y,w:o,h:n,depth:a,point:null,children:null},{x:e.x+o,y:e.y,w:o,h:n,depth:a,point:null,children:null},{x:e.x,y:e.y+n,w:o,h:n,depth:a,point:null,children:null},{x:e.x+o,y:e.y+n,w:o,h:n,depth:a,point:null,children:null}];const i=e.point;e.point=null,Pn(e,i,s),Pn(e,t,s)}function Zc(e){e.save(),e.beginPath(),e.rect(C.x+1,C.y+1,C.w-2,C.h-2),e.clip(),e.font=`500 11px ${Ye}`,e.fillStyle=G.silverLavender,e.fillText("POINT QUADTREE SPATIAL PARTITION",C.x+24,C.y+28),e.textAlign="right",e.fillStyle=G.softVioletGlow,e.fillText("RADIUS SEARCH",C.x+C.w-24,C.y+28),e.textAlign="left";const t=420,s=C.x+(C.w-t)/2,o=C.y+48;e.fillStyle="rgba(11, 11, 23, 0.78)",e.fillRect(s,o,t,t),e.strokeStyle="rgba(196, 181, 253, 0.52)",e.lineWidth=1.2,e.strokeRect(s+.5,o+.5,t-1,t-1);const n=[[.14,.18],[.24,.32],[.39,.21],[.72,.16],[.85,.28],[.64,.34],[.17,.61],[.31,.74],[.19,.84],[.81,.79],[.69,.86],[.88,.62],[.44,.43],[.49,.51],[.54,.47],[.58,.55],[.47,.61],[.61,.46],[.52,.64],[.38,.53],[.66,.59],[.42,.57]],a={x:s,y:o,w:t,h:t,depth:0,point:null,children:null},i=n.map(([p,m])=>({x:s+p*t,y:o+m*t}));for(const p of i)Pn(a,p,5);const r=p=>{if(!p.children)return;const m=p.x+p.w/2,f=p.y+p.h/2,y=Math.max(.24,.58-p.depth*.08);e.strokeStyle=`rgba(196, 181, 253, ${y.toFixed(2)})`,e.lineWidth=p.depth===0?1.2:1,e.beginPath(),e.moveTo(m,p.y),e.lineTo(m,p.y+p.h),e.moveTo(p.x,f),e.lineTo(p.x+p.w,f),e.stroke();for(const M of p.children)r(M)};r(a);const c=s+.51*t,h=o+.53*t,d=.175*t,u=e.createRadialGradient(c,h,6,c,h,d);u.addColorStop(0,"rgba(155, 135, 245, 0.22)"),u.addColorStop(1,"rgba(110, 86, 207, 0.05)"),e.fillStyle=u,e.beginPath(),e.arc(c,h,d,0,Math.PI*2),e.fill(),e.strokeStyle=G.softVioletGlow,e.lineWidth=1.4,e.setLineDash([5,4]),e.beginPath(),e.arc(c,h,d,0,Math.PI*2),e.stroke(),e.setLineDash([]);let l=0;for(const p of i)Math.hypot(p.x-c,p.y-h)<=d?(l++,e.strokeStyle="rgba(236, 234, 244, 0.46)",e.lineWidth=1,e.beginPath(),e.moveTo(c,h),e.lineTo(p.x,p.y),e.stroke(),e.strokeStyle=G.electricIris,e.lineWidth=1.3,e.beginPath(),e.arc(p.x,p.y,6,0,Math.PI*2),e.stroke(),e.fillStyle=G.coolMistPearl,e.beginPath(),e.arc(p.x,p.y,3,0,Math.PI*2),e.fill()):(e.fillStyle="rgba(157, 154, 181, 0.78)",e.beginPath(),e.arc(p.x,p.y,3,0,Math.PI*2),e.fill());e.strokeStyle=G.coolMistPearl,e.lineWidth=1.5,e.beginPath(),e.moveTo(c-7,h),e.lineTo(c+7,h),e.moveTo(c,h-7),e.lineTo(c,h+7),e.stroke(),e.font=`500 11px ${Ye}`,e.fillStyle=G.softVioletGlow,e.fillText(`POINTS IN RADIUS: ${l}`,s,o+t+28),e.restore()}function jc(e){e.save(),e.beginPath(),e.rect(C.x+1,C.y+1,C.w-2,C.h-2),e.clip(),e.font=`500 11px ${Ye}`,e.fillStyle=G.silverLavender,e.fillText("64-BIT SIMD MMX DATAPATH // 4×16-BIT LANES",C.x+22,C.y+28);const t=4,s=104,o=18,n=t*s+(t-1)*o,a=C.x+(C.w-n)/2,i=C.y+48,r=34;e.fillStyle="rgba(14, 15, 31, 0.9)",e.fillRect(a,i,n,r),e.strokeStyle="rgba(196, 181, 253, 0.56)",e.lineWidth=1.2,e.strokeRect(a+.5,i+.5,n-1,r-1);const c=C.y+102;e.fillRect(a,c,n,r),e.strokeRect(a+.5,c+.5,n-1,r-1);const h=["[63:48]","[47:32]","[31:16]","[15:00]"],d=C.y+172,u=44,l=C.y+248;e.fillStyle="rgba(24, 20, 44, 0.94)",e.fillRect(a,l,n,r),e.strokeStyle=G.electricIris,e.lineWidth=1.4,e.strokeRect(a+.5,l+.5,n-1,r-1);for(let P=0;P<t;P++){const x=a+P*(s+o),E=x+s/2;if(P>0){const B=x-o/2;e.strokeStyle="rgba(157, 154, 181, 0.38)",e.lineWidth=1,e.beginPath(),e.moveTo(B,i),e.lineTo(B,i+r),e.moveTo(B,c),e.lineTo(B,c+r),e.moveTo(B,l),e.lineTo(B,l+r),e.stroke()}e.font=`500 10px ${Ye}`,e.fillStyle=G.coolMistPearl,e.textAlign="center",e.fillText(`A${3-P} ${h[P]}`,E,i+21),e.fillText(`B${3-P} ${h[P]}`,E,c+21),e.fillStyle=G.softVioletGlow,e.fillText(`OUT${3-P}`,E,l+21),e.strokeStyle="rgba(196, 181, 253, 0.54)",e.lineWidth=1.1,e.beginPath(),e.moveTo(E-18,i+r),e.lineTo(E-18,d),e.moveTo(E+18,c+r),e.lineTo(E+18,d),e.moveTo(E,d+u),e.lineTo(E,l),e.stroke(),e.fillStyle="rgba(14, 15, 31, 0.96)",e.beginPath(),e.moveTo(x+4,d),e.lineTo(x+s-4,d),e.lineTo(x+s-14,d+u),e.lineTo(x+14,d+u),e.closePath(),e.fill(),e.strokeStyle=G.electricIris,e.lineWidth=1.3,e.stroke(),e.font=`600 11px ${Ye}`,e.fillStyle=G.coolMistPearl,e.fillText(`ALU ${3-P}`,E,d+20),e.font=`500 9px ${Ye}`,e.fillStyle=G.silverLavender,e.fillText("PADDW",E,d+34)}e.textAlign="left";const p=C.y+312;e.strokeStyle=G.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(C.x+22,p),e.lineTo(C.x+C.w-22,p),e.stroke(),e.font=`500 11px ${Ye}`,e.fillStyle=G.silverLavender,e.fillText("TIMING AT 100 MHZ // ILLUSTRATIVE",C.x+22,p+24);const m=C.x+22,f=C.x+114,y=C.w-138,M=6,b=y/M;e.strokeStyle="rgba(157, 154, 181, 0.26)",e.setLineDash([3,3]);for(let P=0;P<=M;P++){const x=f+P*b;e.beginPath(),e.moveTo(x,p+40),e.lineTo(x,p+190),e.stroke()}e.setLineDash([]);const g=p+58;e.font=`500 11px ${Ye}`,e.fillStyle=G.silverLavender,e.fillText("CLK",m,g+4),e.strokeStyle=G.silverLavender,e.lineWidth=1.2,e.beginPath();for(let P=0;P<M;P++){const x=f+P*b,E=x+b*.5,B=x+b;P===0&&e.moveTo(x,g+10),e.lineTo(x,g-10),e.lineTo(E,g-10),e.lineTo(E,g+10),e.lineTo(B,g+10)}e.stroke();const v=p+100;e.fillStyle=G.softVioletGlow,e.fillText("SIMD_EN",m,v+4),e.strokeStyle=G.electricIris,e.lineWidth=1.4,e.beginPath(),e.moveTo(f,v+10),e.lineTo(f+b,v+10),e.lineTo(f+b,v-10),e.lineTo(f+b*5,v-10),e.lineTo(f+b*5,v+10),e.lineTo(f+y,v+10),e.stroke();const w=p+142;e.fillStyle=G.silverLavender,e.fillText("VALID",m,w+4),e.strokeStyle=G.softVioletGlow,e.lineWidth=1.3,e.beginPath(),e.moveTo(f,w+10),e.lineTo(f+b*2,w+10),e.lineTo(f+b*2,w-10),e.lineTo(f+b*5.4,w-10),e.lineTo(f+b*5.4,w+10),e.lineTo(f+y,w+10),e.stroke();const S=p+182;e.fillStyle=G.coolMistPearl,e.fillText("DATA64",m,S+4);const T=["IDLE","0x4A10","0x8F2C","0xC4B5","0xECEA","SYNC"];e.strokeStyle=G.coolMistPearl,e.lineWidth=1.25;for(let P=0;P<M;P++){const x=f+P*b,E=x+b,B=5;e.beginPath(),e.moveTo(x,S),e.lineTo(x+B,S-11),e.lineTo(E-B,S-11),e.lineTo(E,S),e.lineTo(E-B,S+11),e.lineTo(x+B,S+11),e.closePath(),e.fillStyle=P>=1&&P<=4?"rgba(155, 135, 245, 0.14)":"rgba(14, 15, 31, 0.6)",e.fill(),e.stroke(),e.font=`500 9px ${Ye}`,e.fillStyle=G.coolMistPearl,e.textAlign="center",e.fillText(T[P],(x+E)/2,S+3)}e.textAlign="left",e.restore()}function Qc(e){e.save(),e.beginPath(),e.rect(C.x+1,C.y+1,C.w-2,C.h-2),e.clip(),e.font=`500 11px ${Ye}`,e.fillStyle=G.silverLavender,e.fillText("RACE TRACK // ILLUSTRATIVE",C.x+22,C.y+28);const t=C.y+56,s=C.x+C.w*.5,o=C.y+286;e.strokeStyle="rgba(157, 154, 181, 0.24)",e.lineWidth=1;for(let g=-6;g<=6;g++)e.beginPath(),e.moveTo(s+g*24,t),e.lineTo(s+g*84,o),e.stroke();for(let g=0;g<=6;g++){const v=Math.pow(g/6,1.7),w=t+v*(o-t);e.beginPath(),e.moveTo(C.x+20,w),e.lineTo(C.x+C.w-20,w),e.stroke()}const n=120,a=[],i=[],r=[];for(let g=0;g<=n;g++){const v=g/n*Math.PI*2,w=1+.24*Math.cos(v*2)-.16*Math.sin(v*3)+.1*Math.cos(v*4+.6),S=Math.cos(v)*w*185,T=Math.sin(v)*w*145,P=Math.sin(v*2+.5)*18,x=.01,E=1+.24*Math.cos((v+x)*2)-.16*Math.sin((v+x)*3)+.1*Math.cos((v+x)*4+.6),B=Math.cos(v+x)*E*185-S,_=Math.sin(v+x)*E*145-T,N=Math.hypot(B,_)||1,U=-_/N,O=B/N,re=(de,F,ye)=>{const Y=F*.54-ye*.84,Q=390/(F*.84+ye*.54+460);return[s+de*Q,C.y+178+Y*Q*.85]},X=17;r.push(re(S,P,T)),a.push(re(S-U*X,P,T-O*X)),i.push(re(S+U*X,P,T+O*X))}e.strokeStyle="rgba(110, 86, 207, 0.66)",e.lineWidth=1;for(let g=0;g<n;g+=3)e.beginPath(),e.moveTo(a[g][0],a[g][1]),e.lineTo(i[g][0],i[g][1]),e.stroke();const c=(g,v,w,S=!1)=>{e.beginPath(),e.moveTo(g[0][0],g[0][1]);for(let T=1;T<g.length;T++)e.lineTo(g[T][0],g[T][1]);e.strokeStyle=v,e.lineWidth=w,S&&e.setLineDash([4,4]),e.stroke(),e.setLineDash([])};c(i,G.coolMistPearl,1.5),c(a,G.electricIris,1.3),c(r,"rgba(196, 181, 253, 0.56)",1,!0);const h=r[18];e.fillStyle=G.coolMistPearl,e.beginPath(),e.arc(h[0],h[1],3.5,0,Math.PI*2),e.fill(),e.font=`500 10px ${Ye}`,e.fillStyle=G.softVioletGlow;const d=C.y+306;e.strokeStyle=G.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(C.x+22,d),e.lineTo(C.x+C.w-22,d),e.stroke(),e.font=`500 11px ${Ye}`,e.fillStyle=G.silverLavender,e.fillText("CAR // ILLUSTRATIVE",C.x+22,d+24);const u=C.x+30,l=d+38,p=C.w-60,m=152;e.fillStyle="rgba(11, 11, 23, 0.72)",e.fillRect(u,l,p,m),e.strokeStyle="rgba(157, 154, 181, 0.30)",e.strokeRect(u+.5,l+.5,p-1,m-1),e.strokeStyle=G.gridLine;for(let g=u+32;g<u+p;g+=32)e.beginPath(),e.moveTo(g+.5,l),e.lineTo(g+.5,l+m),e.stroke();for(let g=l+25;g<l+m;g+=25)e.beginPath(),e.moveTo(u,g+.5),e.lineTo(u+p,g+.5),e.stroke();const f=l+118,y=u+66;e.strokeStyle=G.coolMistPearl,e.lineWidth=1.6,e.beginPath(),e.moveTo(y+10,f-6),e.lineTo(y+72,f-14),e.lineTo(y+148,f-28),e.lineTo(y+178,f-46),e.lineTo(y+216,f-48),e.lineTo(y+306,f-28),e.lineTo(y+332,f-52),e.lineTo(y+354,f-52),e.lineTo(y+346,f-10),e.lineTo(y+10,f-6),e.stroke();const M=[{cx:y+78,cy:f-18,r:22},{cx:y+294,cy:f-20,r:24}];for(const g of M)e.fillStyle="rgba(11, 11, 23, 0.9)",e.beginPath(),e.arc(g.cx,g.cy,g.r,0,Math.PI*2),e.fill(),e.strokeStyle=G.softVioletGlow,e.lineWidth=1.4,e.stroke(),e.strokeStyle="rgba(157, 154, 181, 0.56)",e.lineWidth=1,e.beginPath(),e.arc(g.cx,g.cy,g.r*.48,0,Math.PI*2),e.stroke();[0,14,28].forEach((g,v)=>{const w=f-34-g;e.strokeStyle=v===0?G.electricIris:"rgba(196, 181, 253, 0.54)",e.lineWidth=v===0?1.3:1,e.beginPath(),e.moveTo(u+14,w+18),e.bezierCurveTo(y+84,w+12,y+178,w-26+g*.25,u+p-14,w-14),e.stroke()}),e.restore()}const Kc=[{id:"oct-3d-drusen",index:"01",title:"OCT 3D DRUSEN",subtitle:"RESUNET · DINOV3 · RPE",metaLeft:"3D VOLUMETRIC SEGMENTATION",metaRight:"MACULAR OCT · RPE LAYER",drawDiagram:Yc},{id:"energy-management-system",index:"02",title:"ENERGY SYSTEM",subtitle:"FASTAPI · RABBITMQ · PHI-3",metaLeft:"DISTRIBUTED MICROSERVICES",metaRight:"TRAEFIK · AMQP · POSTGRES",drawDiagram:qc},{id:"icu-los-predictor",index:"03",title:"ICU PREDICTOR",subtitle:"MIMIC-III · XGBOOST · LIME",metaLeft:"CLINICAL LOS REGRESSION",metaRight:"MIMIC-III · LIME XAI",drawDiagram:$c},{id:"ride-sharing-app",index:"04",title:"RIDE SHARING",subtitle:"QUADTREE · SPRING · VAADIN",metaLeft:"SPATIAL PROXIMITY INDEX",metaRight:"SPRING BOOT · VAADIN UI",drawDiagram:Zc},{id:"fpga-mmx-embedded",index:"05",title:"SILICON & EMBEDDED",subtitle:"VHDL MMX · MIPS · C++",metaLeft:"64-BIT SIMD VHDL CORE",metaRight:"FPGA · MIPS · C++",drawDiagram:jc},{id:"tropical-grandprix",index:"06",title:"GRAND PRIX 3D",subtitle:"C++ · OPENGL · BLENDER",metaLeft:"REAL-TIME 3D RENDERER",metaRight:"C++ · OPENGL · SHADERS",drawDiagram:Qc}],dr=512/Ur;function Jc(e){if(e.resolutionScale!==void 0&&Number.isFinite(e.resolutionScale))return Math.max(.5,Math.min(1,e.resolutionScale));if(e.isMobile!==void 0)return e.isMobile?dr:1;if(typeof window<"u"){const t=window.innerWidth<768,s=typeof navigator<"u"&&navigator.maxTouchPoints>0&&(window.devicePixelRatio||1)<=1.5;if(t||s)return dr}return 1}function eh(e=4){return Number.isFinite(e)?Math.max(1,Math.min(4,Math.floor(e))):4}function th(e,t={}){const s=Jc(t),o=eh(t.maxAnisotropy),n=document.createElement("canvas");n.width=Math.round(Ur*s),n.height=Math.round(Wc*s);const a=n.getContext("2d");if(!a)throw new Error(`Unable to acquire 2D context for gallery plate "${e.id}"`);const i=n.width/Bt,r=n.height/Zt;a.scale(i,r),Hc(a,e),e.drawDiagram(a);const c=new qo(n);c.colorSpace=hs,c.anisotropy=o,c.minFilter=kn,c.magFilter=Zo,c.needsUpdate=!0;const h=c.dispose.bind(c);return c.dispose=()=>{h(),n.width=0,n.height=0},c}function oh(e={}){const t={};for(const s of Kc)t[s.id]=th(s,e);return t}function sh(e=4){return Number.isFinite(e)?Math.max(1,Math.min(4,Math.floor(e))):4}function Vr(e){let t=e>>>0;return()=>{t=t+1831565813|0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function nh(e,t){const s=document.createElement("canvas");s.width=e,s.height=t;const o=s.getContext("2d");if(!o)throw new Error("Unable to acquire 2D canvas context for procedural PBR texture");return{canvas:s,ctx:o}}function ca(e,t,s,{wrapS:o,wrapT:n,anisotropy:a=4,colorSpace:i=us}){const r=new Sr(e,t,s,Tr,Ir);return r.wrapS=o,r.wrapT=n,r.anisotropy=a,r.colorSpace=i,r.minFilter=kn,r.magFilter=Zo,r.generateMipmaps=!0,r.flipY=!1,r.unpackAlignment=4,r.needsUpdate=!0,r}function ah(e,{wrapS:t,wrapT:s,anisotropy:o=4,colorSpace:n=us}){const a=new qo(e);a.wrapS=t,a.wrapT=s,a.anisotropy=o,a.colorSpace=n,a.minFilter=kn,a.magFilter=Zo,a.generateMipmaps=!0,a.needsUpdate=!0;const i=a.dispose.bind(a);return a.dispose=()=>{i(),e.width=0,e.height=0},a}function Ks(e){return e<=0?0:e>=255?255:e|0}function rh(e,t,s){const o=Math.max(0,Math.min(1,(s-e)/(t-e)));return o*o*(3-2*o)}function mr(e,t,s,o){const n=t-1,a=s*2+1;let i=new Float32Array(e),r=new Float32Array(t);for(let c=0;c<o;c++){for(let d=0;d<t;d++){let u=0;for(let l=-s;l<=s;l++)u+=i[d+l&n];r[d]=u/a}const h=i;i=r,r=h}return i}function ih(e){const t=Vr(5351169),s=e-1,o=6,n=new Float32Array(o*e),a=new Float32Array(e);for(let l=0;l<o;l++){for(let b=0;b<e;b++)a[b]=t()*2-1;const p=mr(a,e,9,3),m=l*e,f=t()*Math.PI*2,y=t()*Math.PI*2,M=t()*Math.PI*2;for(let b=0;b<e;b++){const g=2*Math.PI*b/e,v=.45*Math.sin(g*1+f)+.32*Math.sin(g*2+y)+.23*Math.sin(g*4+M);n[m+b]=p[b]*1.15+v*.45}}const i=new Float32Array(e);for(let l=0;l<e;l++)i[l]=t()*2-1;const r=mr(i,e,4,3),c=new Float32Array(e),h=[{freq:3,amp:.34,phase:.4},{freq:7,amp:.24,phase:1.9},{freq:13,amp:.16,phase:3.1},{freq:21,amp:.11,phase:.8},{freq:31,amp:.07,phase:2.5}];for(let l=0;l<e;l++){const p=2*Math.PI*l/e;let m=0;for(const f of h)m+=f.amp*Math.sin(p*f.freq+f.phase);c[l]=m*.72+r[l]*.85}const d=new Int32Array(o);for(let l=0;l<o;l++)d[l]=(t()*e|0)&s;const u=new Float32Array(e*e);for(let l=0;l<e;l++){const p=l*e,m=2*Math.PI*l/e,f=c[l],y=.5+.5*Math.sin(m*2+.3),M=.5+.5*Math.cos(m*3+1.4),b=.5+.5*Math.sin(m*5+2.6),g=.5+.5*Math.cos(m*8+.9),v=.5+.5*Math.sin(m*11+4.1),w=.5+.5*Math.cos(m*15+2.2),S=1/(y+M+b+g+v+w),T=d[0],P=d[1],x=d[2],E=d[3],B=d[4],_=d[5];for(let N=0;N<e;N++){const U=(y*n[0*e+(N+T&s)]+M*n[1*e+(N+P&s)]+b*n[2*e+(N+x&s)]+g*n[3*e+(N+E&s)]+v*n[4*e+(N+B&s)]+w*n[5*e+(N+_&s)])*S;u[p+N]=f*.68+U*.32}}return u}function lh(e,t,s){const o=new Uint8Array(t*t*4),n=t-1,a=.08,i=.36;for(let r=0;r<t;r++){const c=r*t,h=(r-1&n)*t,d=(r+1&n)*t,u=(t-1-r)*t;for(let l=0;l<t;l++){const p=l-1&n,m=l+1&n,f=(e[c+m]-e[c+p])*a,y=(e[d+l]-e[h+l])*i,M=1/Math.sqrt(f*f+y*y+1),b=-f*M,g=-y*M,v=M,w=(u+l)*4;o[w]=Ks(128+b*127),o[w+1]=Ks(128+g*127),o[w+2]=Ks(128+v*127),o[w+3]=255}}return ca(o,t,t,{wrapS:cs,wrapT:cs,anisotropy:s,colorSpace:us})}function ch(e,t,s){const n=new Uint8Array(262144),a=t-1,i=.68,r=.32;for(let c=0;c<256;c++){const h=c*2&a,d=h+1&a,u=h*t,l=d*t,m=(.5+.5*Math.sin(2*Math.PI*2*c/256+.8)-.5)*.2,f=(255-c)*256;for(let y=0;y<256;y++){const M=y*2&a,b=M+1&a,g=(e[u+M]+e[u+b]+e[l+M]+e[l+b])*.25,v=Math.max(0,Math.min(1,.5+g*.35+m)),w=Ks((i+v*r)*255),S=(f+y)*4;n[S]=w,n[S+1]=w,n[S+2]=w,n[S+3]=255}}return ca(n,256,256,{wrapS:cs,wrapT:cs,anisotropy:s,colorSpace:us})}function hh(e=512,t=4){const{canvas:s,ctx:o}=nh(e,e),n=Vr(12667905);o.fillStyle="rgb(10, 10, 10)",o.fillRect(0,0,e,e),o.strokeStyle="rgb(22, 22, 22)",o.lineWidth=1,o.beginPath();for(let u=0;u<e;u+=32)o.moveTo(u+.5,0),o.lineTo(u+.5,e),o.moveTo(0,u+.5),o.lineTo(e,u+.5);o.stroke();const a=(u,l,p,m,f)=>{for(let y=-e;y<=e;y+=e)if(!(m+y<0||l+y>e))for(let M=-e;M<=e;M+=e)p+M<0||u+M>e||f(M,y)},i=[{x:24,y:24,w:120,h:96,c:16},{x:296,y:40,w:168,h:112,c:20},{x:56,y:280,w:156,h:140,c:18},{x:320,y:312,w:144,h:132,c:16}];o.fillStyle="rgb(30, 30, 30)",o.strokeStyle="rgb(76, 76, 76)",o.lineWidth=1.35;for(const u of i)o.beginPath(),o.moveTo(u.x+u.c,u.y),o.lineTo(u.x+u.w,u.y),o.lineTo(u.x+u.w,u.y+u.h-u.c),o.lineTo(u.x+u.w-u.c,u.y+u.h),o.lineTo(u.x,u.y+u.h),o.lineTo(u.x,u.y+u.c),o.closePath(),o.fill(),o.stroke();const r=(u,l,p,m,f)=>{o.strokeStyle=`rgb(${f}, ${f}, ${f})`,o.lineWidth=m,o.lineJoin="miter",o.lineCap="square";let y=1/0,M=1/0,b=-1/0,g=-1/0;for(let S=0;S<u.length;S++){const[T,P]=u[S];T<y&&(y=T),P<M&&(M=P),T>b&&(b=T),P>g&&(g=P)}const v=(l-1)*p/2,w=(S,T)=>{a(S-4,T-4,S+4,T+4,(P,x)=>{o.fillStyle="rgb(236, 236, 236)",o.beginPath(),o.arc(S+P,T+x,3.6,0,Math.PI*2),o.fill(),o.fillStyle="rgb(6, 6, 6)",o.beginPath(),o.arc(S+P,T+x,1.5,0,Math.PI*2),o.fill()})};for(let S=0;S<l;S++){const T=S*p-v,P=m;a(y+T-P,M+T-P,b+T+P,g+T+P,(N,U)=>{o.beginPath();for(let O=0;O<u.length;O++){const[re,X]=u[O],de=re+T+N,F=X+T+U;O===0?o.moveTo(de,F):o.lineTo(de,F)}o.stroke()});const[x,E]=u[0],[B,_]=u[u.length-1];w(x+T,E+T),w(B+T,_+T)}};r([[48,80],[160,80],[208,128],[208,240],[256,288],[384,288]],5,6,2.1,224),r([[80,448],[80,336],[128,288],[128,192],[176,144],[304,144]],4,5.5,1.8,198),r([[368,48],[368,144],[416,192],[416,368],[368,416],[240,416]],4,5.5,1.75,206),r([[16,208],[96,208],[128,240],[128,256],[288,256],[336,208],[480,208]],3,5,1.5,178),r([[240,-32],[240,48],[272,80],[272,176]],3,5,1.4,172),r([[-32,384],[48,384],[80,352],[192,352],[224,384],[224,480]],3,5,1.4,172);const c=(u,l,p,m)=>{o.fillStyle="rgb(36, 36, 36)",o.fillRect(u-p,l-p,p*2,p*2),o.strokeStyle="rgb(118, 118, 118)",o.lineWidth=1.3,o.strokeRect(u-p,l-p,p*2,p*2);const f=p*.48;o.fillStyle="rgb(190, 190, 190)",o.fillRect(u-f,l-f,f*2,f*2),o.fillStyle="rgb(242, 242, 242)";const y=p*1.44,M=y/Math.max(1,m-1);for(let b=0;b<m;b++){const g=-y/2+b*M;o.fillRect(u+g-2.2,l-p-6,4.4,8),o.fillRect(u+g-2.2,l+p-2,4.4,8),o.fillRect(u-p-6,l+g-2.2,8,4.4),o.fillRect(u+p-2,l+g-2.2,8,4.4)}};c(104,80,26,6),c(384,384,30,7);const h=336,d=96;o.strokeStyle="rgb(94, 94, 94)",o.lineWidth=1.1,o.strokeRect(h-10,d-10,84,84);for(let u=0;u<6;u++)for(let l=0;l<6;l++){const p=h+l*12.5,m=d+u*12.5;o.fillStyle=(l+u)%3===0?"rgb(236, 236, 236)":"rgb(190, 190, 190)",o.beginPath(),o.arc(p,m,2.4,0,Math.PI*2),o.fill()}for(let u=0;u<42;u++){const l=16+(n()*30|0)*16,p=16+(n()*30|0)*16,m=2.8+n()*1.3;o.fillStyle="rgb(220, 220, 220)",o.beginPath(),o.arc(l,p,m,0,Math.PI*2),o.fill(),o.fillStyle="rgb(6, 6, 6)",o.beginPath(),o.arc(l,p,m*.42,0,Math.PI*2),o.fill()}return ah(s,{wrapS:cs,wrapT:cs,anisotropy:t,colorSpace:us})}function uh(e=64){const t=new Uint8Array(e*e*4),s=(e-1)/2,o=1/(e*.48),n=o*o;for(let a=0;a<e;a++){const i=a-s,r=i*i,c=a*e;for(let h=0;h<e;h++){const d=h-s,u=(d*d+r)*n;let l=0;if(u<1){const m=Math.sqrt(u),f=Math.exp(-u*18),y=Math.pow(1-m,2.4)*.65,M=1-rh(.84,1,m);l=Math.min(1,(f+y)*M)}const p=(c+h)*4;t[p]=255,t[p+1]=255,t[p+2]=255,t[p+3]=Ks(l*255)}}return ca(t,e,e,{wrapS:In,wrapT:In,anisotropy:1,colorSpace:hs})}function ph(e=4){const t=sh(e),s=512,o=ih(s);return{brushedNormal:lh(o,s,t),brushedRoughness:ch(o,s,t),circuitBump:hh(512,t),particle:uh(64)}}function dh(e=4){return Number.isFinite(e)?Math.max(1,Math.min(4,Math.floor(e))):4}function mh(e,t){e.initTexture(t.brushedNormal),e.initTexture(t.brushedRoughness),e.initTexture(t.circuitBump),e.initTexture(t.particle);for(const s of Object.values(t.panelTextures))e.initTexture(s)}function fh(e=4,t={}){const s=dh(e),o=ph(s),n={maxAnisotropy:s,isMobile:t.isMobile,resolutionScale:t.resolutionScale},a=oh(n),i={...o,panelTextures:a,dispose(){o.brushedNormal.dispose(),o.brushedRoughness.dispose(),o.circuitBump.dispose(),o.particle.dispose();for(const r of Object.values(a))r.dispose()}};return t.renderer&&mh(t.renderer,i),i}const yn=45,vh=38,ws=.032,Qn=22;function Js(e){return e<0?0:e>1?1:e}function bs(e,t,s){const o=t-e;if(o===0)return s>=t?1:0;const n=Js((s-e)/o);return n*n*(3-2*n)}function sa(e,t,s){const o=t-e;if(o===0)return s>=t?1:0;const n=Js((s-e)/o);return n*n*n*(n*(n*6-15)+10)}function He(e,t,s){return e+(t-e)*s}function fr(e,t,s,o){o.x=He(e.x,t.x,s),o.y=He(e.y,t.y,s),o.z=He(e.z,t.z,s),o.lookX=He(e.lookX,t.lookX,s),o.lookY=He(e.lookY,t.lookY,s),o.lookZ=He(e.lookZ,t.lookZ,s)}function wn(e,t,s,o,n){switch(e){case 0:{const a=sa(.06,.21,t);o?(n.x=0,n.y=He(.15,.28,a)+Math.sin(s*.45)*.02,n.z=He(6.4,7.1,a)):(n.x=He(0,.2,a),n.y=He(.12,.22,a)+Math.sin(s*.45)*.025,n.z=He(6.85,7.45,a)),n.lookX=0,n.lookY=o?.08:.04,n.lookZ=0;return}case 1:{const a=bs(_t[0],_t[1],t);n.x=0,n.y=.05,n.z=o?He(8.4,8.1,a):He(7.25,7.05,a),n.lookX=0,n.lookY=o?.05:0,n.lookZ=0;return}case 2:{const a=bs(_t[1],_t[2],t);n.x=o?He(-.18,.18,a):He(-.42,.42,a),n.y=o?He(1.22,1.8,a):He(.92,1.68,a),n.z=o?He(6.8,6.3,a):He(5.95,5.45,a),n.lookX=o?0:.12,n.lookY=o?-.1:.06,n.lookZ=0;return}case 3:{const a=bs(_t[2],_t[3],t);n.x=o?He(.24,-.18,a):0,n.y=o?2.1:2.18,n.z=o?9.5:7.35,n.lookX=o?0:-.52,n.lookY=o?-.4:-.2,n.lookZ=0;return}case 4:{const a=bs(_t[3],_t[4],t);n.x=0,n.y=o?2.4:2.3,n.z=o?7.2:He(6.5,6.2,a),n.lookX=o?0:.14,n.lookY=o?.12:.02,n.lookZ=0;return}case 5:{const a=bs(_t[4],_t[5],t),i=Math.sin((1-a)*Math.PI*.5)*.45;n.x=i,n.y=He(-.12,.22,a),n.z=o?He(8.4,8.8,a):He(7.1,7.6,a),n.lookX=0,n.lookY=o?-.3:-.26,n.lookZ=0;return}default:{const a=bs(_t[5],1,t);n.x=0,n.y=o?1.55:He(1.05,.62,a),n.z=o?7.5:He(6,5.4,a),n.lookX=0,n.lookY=o?-.35:-.02,n.lookZ=0;return}}}async function vr(e){let t=performance.now();for(;;){const s=e.next();if(s.done)return s.value;performance.now()-t>24&&(await Nt(),t=performance.now())}}function Nt(){return new Promise(e=>{if(typeof document<"u"&&document.hidden){window.setTimeout(e,0);return}window.requestAnimationFrame(()=>e())})}class Sh{constructor(t,s={}){j(this,"canvas");j(this,"callbacks");j(this,"scene",new Cr);j(this,"camera",new Ai(42,1,.1,80));j(this,"raycaster",new Ci);j(this,"pointerNdc",new A);j(this,"hitScratch",[]);j(this,"pointer",{x:0,y:0,smoothX:0,smoothY:0,active:!1});j(this,"renderer",null);j(this,"renderTarget",null);j(this,"composer",null);j(this,"renderPass",null);j(this,"bloomPass",null);j(this,"transitionPostPass",null);j(this,"outputPass",null);j(this,"studioRig",null);j(this,"textures",null);j(this,"assemblies",[]);j(this,"sceneAssemblies",[]);j(this,"bridgeAssembly",null);j(this,"onlyChudsAssembly",null);j(this,"galleryAssembly",null);j(this,"capturedIsMobile",null);j(this,"interactiveMeshes",[]);j(this,"progress",0);j(this,"targetProgress",0);j(this,"progressVelocity",0);j(this,"scrollVelocity",0);j(this,"lastReportedProgress",-1);j(this,"lastReportedVelocity",-1);j(this,"elapsedTime",0);j(this,"lastTimestamp",0);j(this,"rafId",0);j(this,"paused",!1);j(this,"disposed",!1);j(this,"initialized",!1);j(this,"renderNeeded",!0);j(this,"isMobile",!1);j(this,"viewportWidth",0);j(this,"viewportHeight",0);j(this,"currentDpr",0);j(this,"canvasRect",null);j(this,"bloomEnabled",!0);j(this,"qualityTier",0);j(this,"currentFps",60);j(this,"frameDeltaRing",new Float64Array(yn));j(this,"frameRingIndex",0);j(this,"frameRingCount",0);j(this,"frameDeltaSum",0);j(this,"hoverRaycastPending",!1);j(this,"pointerHoveredIndex",-1);j(this,"pointerHoveredProjectId",null);j(this,"uiHoveredIndex",-1);j(this,"onlyChudsHoveredIndex",-1);j(this,"currentPose",{x:0,y:.12,z:6.85,lookX:0,lookY:.04,lookZ:0});j(this,"blendPoseScratch",{x:0,y:.12,z:6.85,lookX:0,lookY:.04,lookZ:0});j(this,"cameraLookCurrent",new z(0,0,0));j(this,"handlePointerLeave",()=>{this.hoverRaycastPending=!1,this.clearPointerHover()});j(this,"handleCanvasClick",t=>{var o,n;if(this.disposed||!this.galleryAssembly||this.progress<nn||this.progress>an)return;const s=this.pickGalleryPanelAtClient(t.clientX,t.clientY);s&&((n=(o=this.callbacks).onPanelSelect)==null||n.call(o,s.projectId))});this.canvas=t,this.callbacks=s,this.isMobile=typeof window<"u"&&window.innerWidth<768,this.camera.position.set(0,this.isMobile?.15:.12,this.isMobile?6.4:6.85),this.camera.lookAt(0,0,0)}async init(){var x,E,B,_,N,U,O,re,X,de;if(this.initialized||this.disposed)return;const t=Math.max(1,this.canvas.clientWidth||window.innerWidth),s=Math.max(1,this.canvas.clientHeight||window.innerHeight);this.isMobile=window.innerWidth<768;const o=this.computeTargetDpr();gr.enabled=!0;const n=new Ii({canvas:this.canvas,antialias:!1,powerPreference:"high-performance",alpha:!1});if(n.debug.checkShaderErrors=!1,n.outputColorSpace=hs,n.toneMapping=Mr,n.toneMappingExposure=1.12,n.setPixelRatio(o),n.setSize(t,s,!1),n.shadowMap.enabled=!1,this.renderer=n,(E=(x=this.callbacks).onLoadProgress)==null||E.call(x,15,"Renderer"),await Nt(),this.disposed||(this.studioRig=Oc(n,this.scene),(_=(B=this.callbacks).onLoadProgress)==null||_.call(B,40,"Studio PMREM"),await Nt(),this.disposed)||(this.textures=fh(),(U=(N=this.callbacks).onLoadProgress)==null||U.call(N,65,"Procedural PBR & Gallery Plates"),await Nt(),this.disposed))return;const a=jl(this.textures);if(await Nt(),this.disposed)return;const i=rl(this.textures);if(await Nt(),this.disposed)return;const r=Dr();await Nt();const c=await vr(Lr());if(await Nt(),this.disposed)return;const h=g0(this.textures,{field:r,noise:c});if(await Nt(),this.disposed)return;const d=Z0(this.textures);if(await Nt(),this.disposed)return;const u=B0(this.textures);if(await Nt(),this.disposed)return;const l=Cl(this.textures);if(await Nt(),this.disposed)return;const p=Ll(this.textures);if(await Nt(),this.disposed)return;const m=Rc(this.textures);this.onlyChudsAssembly=u,this.galleryAssembly=l,this.interactiveMeshes=l.getInteractiveMeshes(),this.sceneAssemblies=[a,i,h,d,u,l,p],this.bridgeAssembly=m,this.assemblies=[a,i,h,d,u,l,p,m];for(let F=0;F<this.assemblies.length;F++)this.scene.add(this.assemblies[F].group);const f=Math.max(1,Math.floor(t*o)),y=Math.max(1,Math.floor(s*o));let M;try{const F=n.getContext(),ye=n.capabilities.isWebGL2?n.extensions.has("EXT_color_buffer_float"):n.extensions.has("EXT_color_buffer_half_float"),oe=n.capabilities.isWebGL2&&Number(F.getParameter(F.MAX_SAMPLES))||0,le=ye?As:Ir,Y=n.capabilities.isWebGL2&&!this.isMobile&&ye?Math.min(o>=1.5?2:4,oe):0,R=new Ys(f,y,{type:le,samples:Y});M=new ga(n,R),this.renderTarget=R}catch{this.renderTarget=null,M=new ga(n)}const b=new Di(this.scene,this.camera),g=Math.max(1,Math.floor(f*.5)),v=Math.max(1,Math.floor(y*.5)),w=new Rs(new A(g,v),.24,.42,.88),S=w.setSize.bind(w);w.setSize=(F,ye)=>{const oe=Math.max(1,Math.floor(F*.5)),le=Math.max(1,Math.floor(ye*.5));w.resolution.set(oe,le),S(oe,le)};const T=Bc(),P=new Fi;if(M.addPass(b),M.addPass(w),M.addPass(T),M.addPass(P),this.composer=M,this.renderPass=b,this.bloomPass=w,this.transitionPostPass=T,this.outputPass=P,this.canvas.addEventListener("pointerleave",this.handlePointerLeave),this.canvas.addEventListener("click",this.handleCanvasClick),(re=(O=this.callbacks).onLoadProgress)==null||re.call(O,85,"3D Assemblies"),await Nt(),!this.disposed&&(this.resize(),await vr(m.captureKeyframeSteps(this.sceneAssemblies,this.isMobile)),await Nt(),!this.disposed&&(this.capturedIsMobile=this.isMobile,await this.prewarmTexturesAndShaders(n),!this.disposed))){this.updateCamera(this.progress,this.isMobile),this.studioRig.updateAtmosphere(this.scene,this.progress,this.elapsedTime);for(let F=0;F<this.assemblies.length;F++)this.assemblies[F].update(this.progress,0,this.pointer,this.isMobile);this.renderNeeded=!0,this.renderFrame(),this.initialized=!0,(de=(X=this.callbacks).onLoadProgress)==null||de.call(X,100,"Ready"),this.paused||this.startLoop()}}setProgress(t){this.setTargetProgress(t,!0)}setTargetProgress(t,s=!1){var n,a;const o=Js(Number.isFinite(t)?t:0);if(this.targetProgress=o,s){const i=this.progress;this.progress=o,this.progressVelocity=0,this.scrollVelocity=0,this.renderNeeded=!0,this.syncHoverWindows(i,o),this.lastReportedProgress=this.progress,this.lastReportedVelocity=0,(a=(n=this.callbacks).onProgressUpdate)==null||a.call(n,this.progress,0);return}(Math.abs(o-this.progress)>1e-5||Math.abs(this.progressVelocity)>1e-4)&&(this.renderNeeded=!0)}setPointer(t,s,o){const n=Number.isFinite(t)?Math.max(-1,Math.min(1,t)):0,a=Number.isFinite(s)?Math.max(-1,Math.min(1,s)):0,i=n!==this.pointer.x||a!==this.pointer.y||o!==this.pointer.active;if(this.pointer.x=n,this.pointer.y=a,this.pointer.active=o,i&&(this.renderNeeded=!0),!o){this.hoverRaycastPending=!1,this.clearPointerHover();return}i&&this.progress>=nn&&this.progress<=an&&(this.hoverRaycastPending=!0)}setHoveredPanelFromUI(t){if(this.uiHoveredIndex=t,this.renderNeeded=!0,!this.galleryAssembly)return;const s=t>=0?t:this.pointerHoveredIndex;this.galleryAssembly.setHoveredIndex(s)}setHoveredOnlyChudsNode(t){this.onlyChudsHoveredIndex=t,this.renderNeeded=!0,this.onlyChudsAssembly&&this.onlyChudsAssembly.setHoveredNode(t)}resize(){if(this.disposed||!this.renderer)return;const t=Math.max(1,this.canvas.clientWidth||window.innerWidth),s=Math.max(1,this.canvas.clientHeight||window.innerHeight);this.isMobile=window.innerWidth<768;const o=this.computeTargetDpr();if(this.canvasRect=this.canvas.getBoundingClientRect(),!(t===this.viewportWidth&&s===this.viewportHeight&&o===this.currentDpr)){if(this.viewportWidth=t,this.viewportHeight=s,this.currentDpr=o,this.camera.aspect=t/s,this.camera.fov=this.isMobile?48:42,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(o),this.renderer.setSize(t,s,!1),this.composer&&(this.composer.setPixelRatio(o),this.composer.setSize(t,s)),this.initialized&&this.bridgeAssembly&&this.capturedIsMobile!==this.isMobile){this.bridgeAssembly.captureKeyframes(this.sceneAssemblies,this.isMobile);for(let n=0;n<this.assemblies.length;n++)this.assemblies[n].update(this.progress,this.elapsedTime,this.pointer,this.isMobile);this.capturedIsMobile=this.isMobile}this.renderNeeded=!0}}setPaused(t){var s,o;if(this.paused=t,t){this.rafId!==0&&(window.cancelAnimationFrame(this.rafId),this.rafId=0);const n=this.progress,a=this.progress!==this.targetProgress||this.progressVelocity!==0||this.scrollVelocity!==0;this.progress=this.targetProgress,this.progressVelocity=0,this.scrollVelocity=0,a&&(this.syncHoverWindows(n,this.progress),this.renderNeeded=!0,(Math.abs(this.progress-this.lastReportedProgress)>1e-6||Math.abs(this.scrollVelocity-this.lastReportedVelocity)>1e-4)&&(this.lastReportedProgress=this.progress,this.lastReportedVelocity=0,(o=(s=this.callbacks).onProgressUpdate)==null||o.call(s,this.progress,0)));return}this.initialized&&!this.disposed&&this.rafId===0&&(this.lastTimestamp=performance.now(),this.renderNeeded=!0,this.startLoop())}getFPS(){return this.currentFps}dispose(){var t,s,o,n,a,i,r,c,h;if(!this.disposed){this.disposed=!0,this.rafId!==0&&(window.cancelAnimationFrame(this.rafId),this.rafId=0),this.canvas.removeEventListener("pointerleave",this.handlePointerLeave),this.canvas.removeEventListener("click",this.handleCanvasClick),this.canvas.style.cursor="";for(let d=0;d<this.assemblies.length;d++)this.scene.remove(this.assemblies[d].group),this.assemblies[d].dispose();this.assemblies=[],this.sceneAssemblies=[],this.bridgeAssembly=null,this.onlyChudsAssembly=null,this.galleryAssembly=null,this.capturedIsMobile=null,this.interactiveMeshes=[],(t=this.studioRig)==null||t.dispose(),this.studioRig=null,(s=this.textures)==null||s.dispose(),this.textures=null,(o=this.renderPass)==null||o.dispose(),(n=this.bloomPass)==null||n.dispose(),(a=this.transitionPostPass)==null||a.dispose(),(i=this.outputPass)==null||i.dispose(),(r=this.renderTarget)==null||r.dispose(),(c=this.composer)==null||c.dispose(),this.renderPass=null,this.bloomPass=null,this.transitionPostPass=null,this.outputPass=null,this.renderTarget=null,this.composer=null,(h=this.renderer)==null||h.dispose(),this.renderer=null}}syncHoverWindows(t,s){var i;s>=nn&&s<=an?this.pointer.active&&t!==s&&(this.hoverRaycastPending=!0):(this.hoverRaycastPending=!1,this.clearPointerHover());const n=t>=ma&&t<=fa,a=s>=ma&&s<=fa;n&&!a&&this.onlyChudsHoveredIndex!==-1&&(this.onlyChudsHoveredIndex=-1,(i=this.onlyChudsAssembly)==null||i.setHoveredNode(-1))}computeTargetDpr(){if(this.qualityTier>=1)return 1;const t=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches,s=this.isMobile||t;return Math.min(window.devicePixelRatio||1,s?1.5:2)}async prewarmTexturesAndShaders(t){var o,n,a,i;if(this.textures){t.initTexture(this.textures.brushedNormal),t.initTexture(this.textures.brushedRoughness),t.initTexture(this.textures.circuitBump),t.initTexture(this.textures.particle);const r=Object.values(this.textures.panelTextures);for(let c=0;c<r.length;c++)t.initTexture(r[c])}const s=[];this.scene.traverse(r=>{s.push({node:r,visible:r.visible}),r.visible=!0});try{this.updateCamera(this.progress,this.isMobile),(o=this.studioRig)==null||o.updateAtmosphere(this.scene,this.progress,0);for(const{group:r}of this.assemblies)r.visible=!1;for(let r=0;r<this.assemblies.length;r++){const{group:c}=this.assemblies[r];c.visible=!0,t.setRenderTarget(((n=this.composer)==null?void 0:n.readBuffer)??null);const h=t.compileAsync(c,this.camera,this.scene);if(t.setRenderTarget(null),await h,await Nt(),this.disposed||(this.transitionPostPass&&(this.transitionPostPass.enabled=r===this.assemblies.length-1),this.composer?this.composer.render():t.render(this.scene,this.camera),c.visible=!1,(i=(a=this.callbacks).onLoadProgress)==null||i.call(a,85+Math.round(14*(r+1)/this.assemblies.length),"Preparing scenes"),await Nt(),this.disposed))return}}finally{this.transitionPostPass&&(this.transitionPostPass.enabled=!1);for(let r=0;r<s.length;r++)s[r].node.visible=s[r].visible;if(!this.disposed)for(let r=0;r<this.assemblies.length;r++)this.assemblies[r].update(this.progress,0,this.pointer,this.isMobile)}}startLoop(){this.lastTimestamp=performance.now();const t=s=>{if(this.disposed||this.paused){this.rafId=0;return}if(typeof document<"u"&&document.hidden){this.lastTimestamp=s,this.rafId=window.requestAnimationFrame(t);return}const o=Math.max(1,s-this.lastTimestamp);this.lastTimestamp=s;const n=Math.min(o/1e3,.05);this.elapsedTime+=n,this.recordPerformanceSample(o),this.stepSimulation(n),this.renderFrame(),this.rafId=window.requestAnimationFrame(t)};this.rafId=window.requestAnimationFrame(t)}resetQualityWindow(){this.frameRingIndex=0,this.frameRingCount=0,this.frameDeltaSum=0}recordPerformanceSample(t){var o;if(t>250)return;this.frameRingCount<yn?(this.frameDeltaRing[this.frameRingIndex]=t,this.frameDeltaSum+=t,this.frameRingCount++):(this.frameDeltaSum-=this.frameDeltaRing[this.frameRingIndex],this.frameDeltaRing[this.frameRingIndex]=t,this.frameDeltaSum+=t),this.frameRingIndex=(this.frameRingIndex+1)%yn;const s=this.frameDeltaSum/this.frameRingCount;if(this.currentFps=s>0?Math.min(144,Math.round(1e3/s)):60,this.frameRingCount>=yn&&s>vh)if(this.qualityTier===0){this.qualityTier=1,this.currentDpr=1;const n=this.viewportWidth||Math.max(1,this.canvas.clientWidth||window.innerWidth),a=this.viewportHeight||Math.max(1,this.canvas.clientHeight||window.innerHeight);this.renderer&&(this.renderer.setPixelRatio(1),this.renderer.setSize(n,a,!1)),this.composer&&(this.composer.setPixelRatio(1),this.composer.setSize(n,a)),this.resetQualityWindow()}else this.qualityTier===1&&(this.qualityTier=2,this.bloomEnabled=!1,this.bloomPass&&(this.bloomPass.enabled=!1),this.transitionPostPass&&(this.transitionPostPass.enabled=!1),(o=this.bridgeAssembly)==null||o.setQualityTier(this.qualityTier),this.resetQualityWindow())}stepSimulation(t){var c,h,d,u;const s=this.progress,o=this.progress-this.targetProgress;if(Math.abs(o)<1e-5&&Math.abs(this.progressVelocity)<1e-4)this.progress=this.targetProgress,this.progressVelocity=0;else{const l=Math.exp(-Qn*t),p=(this.progressVelocity+Qn*o)*t;this.progressVelocity=(this.progressVelocity-Qn*p)*l,this.progress=Js(this.targetProgress+(o+p)*l)}this.scrollVelocity=Math.abs(this.progress-s)/Math.max(t,.001),this.progress!==s&&this.syncHoverWindows(s,this.progress),(Math.abs(this.progress-this.lastReportedProgress)>1e-6||Math.abs(this.scrollVelocity-this.lastReportedVelocity)>1e-4)&&(this.lastReportedProgress=this.progress,this.lastReportedVelocity=this.scrollVelocity,(h=(c=this.callbacks).onProgressUpdate)==null||h.call(c,this.progress,this.scrollVelocity));const n=1-Math.exp(-t*8.5),a=this.pointer.active?this.pointer.x:0,i=this.pointer.active?this.pointer.y:0;this.pointer.smoothX=He(this.pointer.smoothX,a,n),this.pointer.smoothY=He(this.pointer.smoothY,i,n),(d=this.studioRig)==null||d.updatePointer(this.pointer.smoothX,this.pointer.smoothY),(u=this.studioRig)==null||u.updateAtmosphere(this.scene,this.progress,this.elapsedTime),this.updateCamera(this.progress,this.isMobile);const r=Kn(this.progress);if(this.bloomPass&&this.bloomEnabled){const l=.24+r*.24;Math.abs(l-this.bloomPass.strength)>.001&&(this.bloomPass.strength=l)}if(this.transitionPostPass){const l=r>.002&&!this.paused&&this.bloomEnabled;this.transitionPostPass.enabled=l,l&&(this.transitionPostPass.uniforms.uEnergy.value=r,this.transitionPostPass.uniforms.uVelocity.value=this.scrollVelocity,this.transitionPostPass.uniforms.uTime.value=this.elapsedTime,this.transitionPostPass.uniforms.uAspect.value=this.camera.aspect)}for(let l=0;l<this.assemblies.length;l++)this.assemblies[l].update(this.progress,this.elapsedTime,this.pointer,this.isMobile);this.hoverRaycastPending&&(this.hoverRaycastPending=!1,this.updateHoverFromPointerNdc()),this.renderNeeded=!0}renderFrame(){!this.renderNeeded||!this.renderer||this.disposed||this.paused||this.initialized&&typeof document<"u"&&document.hidden||(this.composer?this.composer.render():this.renderer.render(this.scene,this.camera),this.renderNeeded=!1)}evaluateScenePose(t,s){for(let o=0;o<_t.length;o++){const n=_t[o];if(t<=n){if(wn(o,t,this.elapsedTime,s,this.currentPose),o<_t.length-1&&t>n-ws){const a=sa(n-ws,n+ws,t);wn(o+1,t,this.elapsedTime,s,this.blendPoseScratch),fr(this.currentPose,this.blendPoseScratch,a,this.currentPose)}else if(o>0){const a=_t[o-1];if(t<a+ws){const i=sa(a-ws,a+ws,t);wn(o-1,t,this.elapsedTime,s,this.blendPoseScratch),fr(this.blendPoseScratch,this.currentPose,i,this.currentPose)}}return}}wn(_t.length-1,t,this.elapsedTime,s,this.currentPose)}updateCamera(t,s){this.evaluateScenePose(t,s);const o=Kn(t),a=(s?48:42)+o*(s?1.6:2.8);Math.abs(a-this.camera.fov)>1e-4&&(this.camera.fov=a,this.camera.updateProjectionMatrix());const i=1-o*.68,r=this.pointer.smoothX*.16*i,c=this.pointer.smoothY*.1*i,h=o*(s?.28:.42);this.camera.position.set(this.currentPose.x+r,this.currentPose.y+c,this.currentPose.z+h),this.cameraLookCurrent.set(this.currentPose.lookX,this.currentPose.lookY,this.currentPose.lookZ);const d=aa(t),u=Js(this.scrollVelocity*14),l=d?Math.sign(d.bridge.torsion)*Math.sin(d.localT*Math.PI)*.02*u:0;this.camera.up.set(Math.sin(l),Math.cos(l),0),this.camera.lookAt(this.cameraLookCurrent)}pickGalleryPanelFromNdc(t,s){if(!this.galleryAssembly||this.interactiveMeshes.length===0||(this.pointerNdc.set(t,s),this.raycaster.setFromCamera(this.pointerNdc,this.camera),this.hitScratch.length=0,this.raycaster.intersectObjects(this.interactiveMeshes,!1,this.hitScratch),this.hitScratch.length===0))return null;const o=this.hitScratch[0].object.userData;return typeof o.projectId!="string"||typeof o.panelIndex!="number"?null:{projectId:o.projectId,panelIndex:o.panelIndex}}pickGalleryPanelAtClient(t,s){const o=this.canvasRect??(this.canvasRect=this.canvas.getBoundingClientRect());if(o.width<=0||o.height<=0)return null;const n=(t-o.left)/o.width*2-1,a=-((s-o.top)/o.height)*2+1;return this.pickGalleryPanelFromNdc(n,a)}updateHoverFromPointerNdc(){var s,o;if(this.disposed||!this.galleryAssembly||!this.pointer.active)return;if(this.progress<nn||this.progress>an){this.clearPointerHover();return}const t=this.pickGalleryPanelFromNdc(this.pointer.x,this.pointer.y);if(t){this.canvas.style.cursor!=="pointer"&&(this.canvas.style.cursor="pointer"),(t.panelIndex!==this.pointerHoveredIndex||t.projectId!==this.pointerHoveredProjectId)&&(this.pointerHoveredIndex=t.panelIndex,this.pointerHoveredProjectId=t.projectId,this.galleryAssembly.setHoveredIndex(t.panelIndex),(o=(s=this.callbacks).onPanelHover)==null||o.call(s,t.projectId,t.panelIndex));return}this.clearPointerHover()}clearPointerHover(){var t,s,o;this.canvas.style.cursor!==""&&(this.canvas.style.cursor=""),(this.pointerHoveredIndex!==-1||this.pointerHoveredProjectId!==null)&&(this.pointerHoveredIndex=-1,this.pointerHoveredProjectId=null,(t=this.galleryAssembly)==null||t.setHoveredIndex(this.uiHoveredIndex),(o=(s=this.callbacks).onPanelHover)==null||o.call(s,null,-1))}}export{Sh as FilmEngine};
