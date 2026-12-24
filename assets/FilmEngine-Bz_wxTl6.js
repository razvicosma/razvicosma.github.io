var $r=Object.defineProperty;var Zr=(e,t,s)=>t in e?$r(e,t,{enumerable:!0,configurable:!0,writable:!0,value:s}):e[t]=s;var te=(e,t,s)=>Zr(e,typeof t!="symbol"?t+"":t,s);import{M as z,O as jr,B as Eo,F as hs,S as Ct,U as _n,V as C,W as tn,H as Rs,N as Qr,C as Kr,R as Jr,a as wr,b as ei,L as ti,c as oi,d as si,A as br,e as ni,f as ai,g as ri,h as E,i as Y,j as lo,k as $o,l as ct,G as ze,m as yo,n as ie,o as Kt,I as yt,p as Zo,T as jo,q as Sr,r as Fo,s as Et,P as wo,t as ii,u as us,v as ms,w as fs,x as Rt,E as et,y as cn,z as ps,D as Jo,J as co,K as li,Q as Dn,X as Nn,Y as Ns,Z as Ln,_ as ci,$ as ds,a0 as Wn,a1 as es,a2 as hi,a3 as Tr,a4 as Pr,a5 as ui,a6 as pi,a7 as di,a8 as mi,a9 as xr,aa as Ar,ab as Oo,ac as Cr,ad as Bs,ae as gs,af as ga,ag as fi,ah as Ma,ai as ya,aj as vi,ak as Ir,al as gi,am as Mi,an as _s,ao as Er,ap as yi,aq as wi,ar as bi}from"./vendor-three-00JrHwIp.js";import{T as Si,G as vn,a as gn,S as Vt,O as wa,b as ba}from"./index-Bmm1Qppg.js";import"./vendor-gsap-DdEiTQuA.js";const Rr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Gs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Ti=new jr(-1,1,1,-1,0,1);class Pi extends Eo{constructor(){super(),this.setAttribute("position",new hs([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new hs([0,2,0,0,2,0],2))}}const xi=new Pi;class ua{constructor(t){this._mesh=new z(xi,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Ti)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Nr extends Gs{constructor(t,s){super(),this.textureID=s!==void 0?s:"tDiffuse",t instanceof Ct?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=_n.clone(t.uniforms),this.material=new Ct({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new ua(this.material)}render(t,s,o){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=o.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(s),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Sa extends Gs{constructor(t,s){super(),this.scene=t,this.camera=s,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,s,o){const n=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let i,r;this.inverse?(i=0,r=1):(i=1,r=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),a.buffers.stencil.setFunc(n.ALWAYS,i,4294967295),a.buffers.stencil.setClear(r),a.buffers.stencil.setLocked(!0),t.setRenderTarget(o),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(s),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(n.EQUAL,1,4294967295),a.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),a.buffers.stencil.setLocked(!0)}}class Ai extends Gs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Ta{constructor(t,s){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),s===void 0){const o=t.getSize(new C);this._width=o.width,this._height=o.height,s=new tn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Rs}),s.texture.name="EffectComposer.rt1"}else this._width=s.width,this._height=s.height;this.renderTarget1=s,this.renderTarget2=s.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Nr(Rr),this.copyPass.material.blending=Qr,this.clock=new Kr}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,s){this.passes.splice(s,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const s=this.passes.indexOf(t);s!==-1&&this.passes.splice(s,1)}isLastEnabledPass(t){for(let s=t+1;s<this.passes.length;s++)if(this.passes[s].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const s=this.renderer.getRenderTarget();let o=!1;for(let n=0,a=this.passes.length;n<a;n++){const i=this.passes[n];if(i.enabled!==!1){if(i.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),i.render(this.renderer,this.writeBuffer,this.readBuffer,t,o),i.needsSwap){if(o){const r=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}Sa!==void 0&&(i instanceof Sa?o=!0:i instanceof Ai&&(o=!1))}}this.renderer.setRenderTarget(s)}reset(t){if(t===void 0){const s=this.renderer.getSize(new C);this._pixelRatio=this.renderer.getPixelRatio(),this._width=s.width,this._height=s.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,s){this._width=t,this._height=s;const o=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(o,n),this.renderTarget2.setSize(o,n);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(o,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Ci={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Ii extends Gs{constructor(){super();const t=Ci;this.uniforms=_n.clone(t.uniforms),this.material=new Jr({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new ua(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,s,o){this.uniforms.tDiffuse.value=o.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},wr.getTransfer(this._outputColorSpace)===ei&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ti?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===oi?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===si?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===br?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ni?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ai?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ri&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(s),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Ei extends Gs{constructor(t,s,o=null,n=null,a=null){super(),this.scene=t,this.camera=s,this.overrideMaterial=o,this.clearColor=n,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new E}render(t,s,o){const n=t.autoClear;t.autoClear=!1;let a,i;this.overrideMaterial!==null&&(i=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:o),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=i),t.autoClear=n}}const Ri={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new E(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ds extends Gs{constructor(t,s,o,n){super(),this.strength=s!==void 0?s:1,this.radius=o,this.threshold=n,this.resolution=t!==void 0?new C(t.x,t.y):new C(256,256),this.clearColor=new E(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);this.renderTargetBright=new tn(a,i,{type:Rs}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const l=new tn(a,i,{type:Rs});l.texture.name="UnrealBloomPass.h"+u,l.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(l);const p=new tn(a,i,{type:Rs});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),a=Math.round(a/2),i=Math.round(i/2)}const r=Ri;this.highPassUniforms=_n.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ct({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];a=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new C(1/a,1/i),a=Math.round(a/2),i=Math.round(i/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=s,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const d=Rr;this.copyUniforms=_n.clone(d.uniforms),this.blendMaterial=new Ct({uniforms:this.copyUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader,blending:lo,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new E,this.oldClearAlpha=1,this.basic=new $o,this.fsQuad=new ua(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,s){let o=Math.round(t/2),n=Math.round(s/2);this.renderTargetBright.setSize(o,n);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(o,n),this.renderTargetsVertical[a].setSize(o,n),this.separableBlurMaterials[a].uniforms.invSize.value=new C(1/o,1/n),o=Math.round(o/2),n=Math.round(n/2)}render(t,s,o,n,a){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const i=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=o.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=o.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let r=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[c].uniforms.direction.value=Ds.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Ds.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),r=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(o),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=i}getSeparableBlurMaterial(t){const s=[];for(let o=0;o<t;o++)s.push(.39894*Math.exp(-.5*o*o/(t*t))/t);return new Ct({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new C(.5,.5)},direction:{value:new C(.5,.5)},gaussianCoefficients:{value:s}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Ct({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Ds.BlurDirectionX=new C(1,0);Ds.BlurDirectionY=new C(0,1);function Mo(e,t=!1){const s=e[0].index!==null,o=new Set(Object.keys(e[0].attributes)),n=new Set(Object.keys(e[0].morphAttributes)),a={},i={},r=e[0].morphTargetsRelative,c=new Eo;let h=0;for(let d=0;d<e.length;++d){const u=e[d];let l=0;if(s!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!o.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.attributes[p]),l++}if(l!==o.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(r!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;i[p]===void 0&&(i[p]=[]),i[p].push(u.morphAttributes[p])}if(t){let p;if(s)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,p,d),h+=p}}if(s){let d=0;const u=[];for(let l=0;l<e.length;++l){const p=e[l].index;for(let m=0;m<p.count;++m)u.push(p.getX(m)+d);d+=e[l].attributes.position.count}c.setIndex(u)}for(const d in a){const u=Pa(a[d]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,u)}for(const d in i){const u=i[d][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let l=0;l<u;++l){const p=[];for(let f=0;f<i[d].length;++f)p.push(i[d][f][l]);const m=Pa(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(m)}}return c}function Pa(e){let t,s,o,n=-1,a=0;for(let h=0;h<e.length;++h){const d=e[h];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(s===void 0&&(s=d.itemSize),s!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(o===void 0&&(o=d.normalized),o!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=d.gpuType),n!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=d.count*s}const i=new t(a),r=new ct(i,s,o);let c=0;for(let h=0;h<e.length;++h){const d=e[h];if(d.isInterleavedBufferAttribute){const u=c/s;for(let l=0,p=d.count;l<p;l++)for(let m=0;m<s;m++){const f=d.getComponent(l,m);r.setComponent(l+u,m,f)}}else i.set(d.array,c);c+=d.count*s}return n!==void 0&&(r.gpuType=n),r}const wt=[{id:0,pStart:.205,pPeak:.232,pEnd:.26,srcIndex:0,dstIndex:1,srcP:.207,dstP:.256,modeA:0,modeB:2,torsion:2.15,radialBurst:.3,flowAxis:[0,0,1]},{id:1,pStart:.345,pPeak:.372,pEnd:.4,srcIndex:1,dstIndex:2,srcP:.347,dstP:.396,modeA:1,modeB:2,torsion:1.75,radialBurst:.32,flowAxis:[0,1,0]},{id:2,pStart:.47,pPeak:.497,pEnd:.525,srcIndex:2,dstIndex:3,srcP:.472,dstP:.521,modeA:1,modeB:1,torsion:-1.65,radialBurst:.38,flowAxis:[0,1,0]},{id:3,pStart:.595,pPeak:.622,pEnd:.65,srcIndex:3,dstIndex:4,srcP:.597,dstP:.646,modeA:2,modeB:2,torsion:2.25,radialBurst:.36,flowAxis:[0,1,0]},{id:4,pStart:.73,pPeak:.757,pEnd:.785,srcIndex:4,dstIndex:5,srcP:.732,dstP:.781,modeA:1,modeB:0,torsion:-2.1,radialBurst:.3,flowAxis:[0,1,0]},{id:5,pStart:.865,pPeak:.892,pEnd:.922,srcIndex:5,dstIndex:6,srcP:.867,dstP:.918,modeA:4,modeB:3,torsion:0,radialBurst:.24,flowAxis:[0,0,1]}],un=`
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
`,Ni=`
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
`;function ke(e){return e<=0?0:e>=1?1:e}function He(e,t,s){const o=t-e;if(o===0)return s>=t?1:0;const n=ke((s-e)/o);return n*n*(3-2*n)}function qt(e,t,s){const o=t-e;if(o===0)return s>=t?1:0;const n=ke((s-e)/o);return n*n*n*(n*(n*6-15)+10)}function cs(e){return e-Math.floor(e)}function ss(e,t,s){return e+(t-e)*s}function Ho(e,t,s){let o=cs(e*.1031),n=cs(t*.1031),a=cs(s*.1031);const i=o*(n+33.33)+n*(a+33.33)+a*(o+33.33);return o+=i,n+=i,a+=i,cs((o+n)*a)}function ki(e,t,s){const o=Math.floor(e),n=Math.floor(t),a=Math.floor(s),i=cs(e),r=cs(t),c=cs(s),h=i*i*(3-2*i),d=r*r*(3-2*r),u=c*c*(3-2*c),l=Ho(o,n,a),p=Ho(o+1,n,a),m=Ho(o,n+1,a),f=Ho(o+1,n+1,a),y=Ho(o,n,a+1),M=Ho(o+1,n,a+1),b=Ho(o,n+1,a+1),v=Ho(o+1,n+1,a+1),g=ss(l,p,h),w=ss(m,f,h),S=ss(y,M,h),T=ss(b,v,h),P=ss(g,w,d),x=ss(S,T,d);return ss(P,x,u)-.5}function Fi(e,t,s,o,n,a,i,r){const c=e-o,h=t-n,d=s-a,u=i>.1?i:.1;return r<.5?ke(h/u*.5+.5):r<1.5?ke(Math.hypot(c,h,d)/u):r<2.5?ke(1-Math.hypot(c,h,d)/u):r<3.5?ke(Math.abs(c)/u):r<4.5?ke(.5-h/u*.5):ke(d/u*.5+.5)}function ra(e){const t=Si;let s=0;for(let o=0;o<wt.length;o++){const n=(e-wt[o].pPeak)/t;s+=Math.exp(-n*n)}return ke(s)}function pa(e){for(let t=0;t<wt.length;t++){const s=wt[t];if(e>=s.pStart&&e<=s.pEnd){const o=Math.max(s.pEnd-s.pStart,1e-6);return{bridge:s,localT:ke((e-s.pStart)/o)}}}return null}function vs(e){let o=1;for(let n=0;n<wt.length;n++){const a=wt[n],i=a.pStart-.008,r=a.pEnd+.008,c=1-qt(i-.012,i,e),h=qt(r,r+.012,e),d=e<i?c:e>r?h:0;d<o&&(o=d)}return o}function bo(e){return{dissolveA:qt(0,.72,e),assembleB:qt(.28,1,e)}}const Bi="morph-dissolve-v2",kr=`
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
${un}
`,_i=`
#include <common>
${kr}
`,Di=`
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
`,Li=`
#include <begin_vertex>
if (morphPeelWeight > 0.0001) {
  transformed += morphSafeN * (morphPeelWeight * uMorphPeelAmp * (0.55 + 0.85 * morphCellRand))
    + morphTangentSwirl * (morphPeelWeight * uMorphSwirlAmp * (morphCellRand * 2.0 - 1.0) * uMorphDirection);
}
`,Gi=`
#include <common>
${kr}
`,zi=`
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
`,Oi=`
#include <color_fragment>
if (morphCliffFactor > 0.001) {
  diffuseColor.rgb *= 1.0 - morphCliffFactor * 0.52;
}
`,Wi=`
#include <emissivemap_fragment>
if (morphCliffFactor > 0.001 || morphCrackFactor > 0.001) {
  totalEmissiveRadiance += mix(uMorphEdgeColor, uMorphCoreColor, morphCliffFactor * morphCliffFactor) * (morphCliffFactor * 1.3)
    + uMorphEdgeColor * (morphCrackFactor * 1.15);
}
`;function Wo(e){return{uMorphAmount:{value:0},uMorphMode:{value:(e==null?void 0:e.mode)??0},uMorphCenter:{value:new Y},uMorphSpan:{value:(e==null?void 0:e.span)??2.4},uMorphNoiseScale:{value:(e==null?void 0:e.noiseScale)??1.65},uMorphEdgeWidth:{value:(e==null?void 0:e.edgeWidth)??.09},uMorphEdgeColor:{value:new E((e==null?void 0:e.edgeColor)??"#9B87F5")},uMorphCoreColor:{value:new E((e==null?void 0:e.coreColor)??"#ECEAF4")},uMorphPeelAmp:{value:(e==null?void 0:e.peelAmp)??.14},uMorphSwirlAmp:{value:(e==null?void 0:e.swirlAmp)??.09},uMorphPeelBand:{value:(e==null?void 0:e.peelBand)??.18},uMorphDirection:{value:(e==null?void 0:e.direction)??1}}}function Ce(e,t,s="v2"){return e.customProgramCacheKey=()=>Bi,e.onBeforeCompile=o=>{o.uniforms.uMorphAmount=t.uMorphAmount,o.uniforms.uMorphMode=t.uMorphMode,o.uniforms.uMorphCenter=t.uMorphCenter,o.uniforms.uMorphSpan=t.uMorphSpan,o.uniforms.uMorphNoiseScale=t.uMorphNoiseScale,o.uniforms.uMorphEdgeWidth=t.uMorphEdgeWidth,o.uniforms.uMorphEdgeColor=t.uMorphEdgeColor,o.uniforms.uMorphCoreColor=t.uMorphCoreColor,o.uniforms.uMorphPeelAmp=t.uMorphPeelAmp,o.uniforms.uMorphSwirlAmp=t.uMorphSwirlAmp,o.uniforms.uMorphPeelBand=t.uMorphPeelBand,o.uniforms.uMorphDirection=t.uMorphDirection,o.vertexShader=o.vertexShader.replace("#include <common>",_i).replace("#include <beginnormal_vertex>",Di).replace("#include <begin_vertex>",Li),o.fragmentShader=o.fragmentShader.replace("#include <common>",Gi).replace("#include <clipping_planes_fragment>",zi).replace("#include <color_fragment>",Oi).replace("#include <emissivemap_fragment>",Wi)},e.needsUpdate=!0,e}function Ui(e,t,s="v2"){for(const o of e)Ce(o,t,s)}function As(e){return Math.max(0,Math.min(1,e))}function ko(e,t,s){const o=As((s-e)/(t-e));return o*o*(3-2*o)}function no(e,t,s){return e+(t-e)*s}const vo=[.258,.288,.318,.346];function Vi(e){return e<=vo[0]+.0055?0:e<vo[1]-.0055?ko(vo[0]+.0055,vo[1]-.0055,e):e<=vo[1]+.0055?1:e<vo[2]-.0055?1+ko(vo[1]+.0055,vo[2]-.0055,e):e<=vo[2]+.0055?2:e<vo[3]-.0055?2+ko(vo[2]+.0055,vo[3]-.0055,e):3}function Hi(e){const t=e.index?e.toNonIndexed():e.clone();if(t.getAttribute("normal")||t.computeVertexNormals(),!t.getAttribute("uv")){const s=t.getAttribute("position").count;t.setAttribute("uv",new ct(new Float32Array(s*2),2))}for(const s of Object.keys(t.attributes))s!=="position"&&s!=="normal"&&s!=="uv"&&t.deleteAttribute(s);return t}function Fr(e){const t=e.map(Hi),s=Mo(t,!1);for(const o of t)o.dispose();for(const o of e)o.dispose();if(!s)throw new Error("ChronometerRingAssembly: failed to merge BufferGeometries");return s}function Yi(){const n=460.2828282828283,a=512-n,i=document.createElement("canvas");i.width=1024,i.height=1024;const r=i.getContext("2d"),c=document.createElement("canvas");c.width=1024,c.height=1024;const h=c.getContext("2d");r.fillStyle="#0B0B17",r.fillRect(0,0,1024,1024),h.fillStyle="#808080",h.fillRect(0,0,1024,1024);for(let m=0;m<42;m++){const f=m/41,y=n+f*a,M=12+m%3*3;r.beginPath(),r.arc(512,512,y,0,Math.PI*2),r.strokeStyle=`rgba(${M+6}, ${M+5}, ${M+22}, 0.55)`,r.lineWidth=1.5,r.stroke();const b=120+m%2*14;h.beginPath(),h.arc(512,512,y,0,Math.PI*2),h.strokeStyle=`rgb(${b},${b},${b})`,h.lineWidth=1.2,h.stroke()}const d=[{frac:.94,lw:2.2,aColor:"#6D688B",bColor:"#282828"},{frac:.89,lw:1,aColor:"#3E3A5A",bColor:"#484848"},{frac:.08,lw:1.6,aColor:"#5B5679",bColor:"#343434"},{frac:.03,lw:2,aColor:"#2E2B46",bColor:"#222222"}];for(const m of d){const f=n+m.frac*a;r.beginPath(),r.arc(512,512,f,0,Math.PI*2),r.strokeStyle=m.aColor,r.lineWidth=m.lw,r.stroke(),h.beginPath(),h.arc(512,512,f,0,Math.PI*2),h.strokeStyle=m.bColor,h.lineWidth=m.lw+.8,h.stroke()}for(let m=0;m<120;m++){const f=m/120*Math.PI*2-Math.PI*.5,y=m%10===0,M=m%2===0,b=n+a*(y?.24:M?.42:.62),v=n+a*.92,g=Math.cos(f),w=Math.sin(f);r.beginPath(),r.moveTo(512+g*b,512+w*b),r.lineTo(512+g*v,512+w*v),r.strokeStyle=y?"#C4BFE0":M?"#7D789C":"#413D5B",r.lineWidth=y?2.6:M?1.5:1,r.stroke(),h.beginPath(),h.moveTo(512+g*b,512+w*b),h.lineTo(512+g*v,512+w*v),h.strokeStyle=y?"#181818":M?"#383838":"#565656",h.lineWidth=y?3.2:M?1.9:1.2,h.stroke()}const u=n+a*.165;r.font="600 13px ui-monospace, SFMono-Regular, Menlo, monospace",r.textAlign="center",r.textBaseline="middle",h.font="600 13px ui-monospace, SFMono-Regular, Menlo, monospace",h.textAlign="center",h.textBaseline="middle";for(let m=30;m<360;m+=30){if(m%90===0)continue;const f=m*Math.PI/180-Math.PI*.5,y=512+Math.cos(f)*u,M=512+Math.sin(f)*u,b=m.toString().padStart(3,"0");r.save(),r.translate(y,M),r.rotate(f+Math.PI*.5),r.fillStyle="#9D9AB5",r.fillText(b,0,0),r.restore(),h.save(),h.translate(y,M),h.rotate(f+Math.PI*.5),h.fillStyle="#2B2B2B",h.fillText(b,0,0),h.restore()}const l=new us(i);l.colorSpace=ms,l.anisotropy=4,l.needsUpdate=!0;const p=new us(c);return p.colorSpace=fs,p.anisotropy=4,p.needsUpdate=!0,{albedo:l,bump:p}}function Xi(){const t=document.createElement("canvas");t.width=128,t.height=128;const s=t.getContext("2d"),o=128*.5,n=s.createRadialGradient(o,o,0,o,o,o);n.addColorStop(0,"rgba(236, 234, 244, 0.95)"),n.addColorStop(.18,"rgba(196, 181, 253, 0.72)"),n.addColorStop(.42,"rgba(155, 135, 245, 0.28)"),n.addColorStop(.75,"rgba(110, 86, 207, 0.06)"),n.addColorStop(1,"rgba(110, 86, 207, 0.0)"),s.fillStyle=n,s.fillRect(0,0,128,128),s.save(),s.translate(o,o),s.globalCompositeOperation="lighter";const a=s.createLinearGradient(-o,0,o,0);a.addColorStop(0,"rgba(196,181,253,0)"),a.addColorStop(.42,"rgba(196,181,253,0.18)"),a.addColorStop(.5,"rgba(236,234,244,0.65)"),a.addColorStop(.58,"rgba(196,181,253,0.18)"),a.addColorStop(1,"rgba(196,181,253,0)"),s.fillStyle=a,s.fillRect(-o,-1.5,128,3),s.rotate(Math.PI*.5),s.fillRect(-o,-1.5,128,3),s.restore();const i=new us(t);return i.colorSpace=ms,i.needsUpdate=!0,i}function qi(e,t){e.computeVertexNormals();const s=e.getAttribute("position"),o=e.getAttribute("normal"),n=Math.floor(s.count/(t+1));if(!(n<=0)){for(let a=0;a<n;a++){const i=a,r=t*n+a;if(r>=s.count)continue;const c=o.getX(i)+o.getX(r),h=o.getY(i)+o.getY(r),d=o.getZ(i)+o.getZ(r),u=Math.hypot(c,h,d);if(u>1e-6){const l=1/u;o.setXYZ(i,c*l,h*l,d*l),o.setXYZ(r,c*l,h*l,d*l)}}o.needsUpdate=!0}}function xa(e,t,s,o,n){const a=[],i=new Rt;i.absarc(0,0,e,0,Math.PI*2,!1);const r=new cn;r.absarc(0,0,e-.088,0,Math.PI*2,!0),i.holes.push(r);const c=new et(i,{depth:s,bevelEnabled:!0,bevelThickness:o,bevelSize:o,bevelSegments:2,curveSegments:32});c.translate(0,0,-s*.5),a.push(c);const h=new Rt,d=e-.035,u=t;h.moveTo(-.072,d),h.bezierCurveTo(-.088,d+.16,-.076,u-.18,-.048,u-.06),h.lineTo(-.072,u-.015),h.quadraticCurveTo(0,u+.048,.072,u-.015),h.lineTo(.048,u-.06),h.bezierCurveTo(.076,u-.18,.088,d+.16,.072,d),h.closePath();const l=d+.11,p=u-.135,m=new cn;m.moveTo(-.036,l),m.quadraticCurveTo(0,l-.04,.036,l),m.lineTo(.022,p),m.quadraticCurveTo(0,p+.032,-.022,p),m.closePath(),h.holes.push(m);const f=new et(h,{depth:s,bevelEnabled:!0,bevelThickness:o,bevelSize:o*.85,bevelSegments:2,curveSegments:16});f.translate(0,0,-s*.5);for(let y=0;y<3;y++){const M=y/3*Math.PI*2,b=f.clone();b.rotateZ(M),a.push(b);{const v=new Rt;v.moveTo(-.034,u-.02),v.lineTo(-.026,1.195),v.lineTo(.026,1.195),v.lineTo(.034,u-.02),v.closePath();const g=new et(v,{depth:s*.88,bevelEnabled:!0,bevelThickness:o*.7,bevelSize:o*.6,bevelSegments:1});g.translate(0,0,-s*.44-.008),g.rotateZ(M),a.push(g)}}return f.dispose(),Fr(a)}function $i(){const o=Math.PI*2/15,n=new Rt;for(let u=0;u<15;u++){const l=u*o,p=l,m=l+o*.34,f=l+o*.48,y=l+o*.6,M=l+o*.82,b=Math.cos(p)*.43,v=Math.sin(p)*.43;u===0?n.moveTo(b,v):n.lineTo(b,v),n.lineTo(Math.cos(m)*.56,Math.sin(m)*.56),n.lineTo(Math.cos(f)*(.56-.012),Math.sin(f)*(.56-.012)),n.lineTo(Math.cos(y)*(.43+.018),Math.sin(y)*(.43+.018)),n.lineTo(Math.cos(M)*.43,Math.sin(M)*.43)}n.closePath();const a=new cn;a.absarc(0,0,.075,0,Math.PI*2,!0),n.holes.push(a);const i=5,r=Math.PI*2/i,c=.145,h=.365;for(let u=0;u<i;u++){const l=u*r,p=.36,m=.48,f=new cn;f.absarc(0,0,c,l-p,l+p,!1),f.absarc(0,0,h,l+m,l-m,!0),f.closePath(),n.holes.push(f)}const d=new et(n,{depth:.02,bevelEnabled:!0,bevelThickness:.004,bevelSize:.003,bevelSegments:1,curveSegments:12});return d.translate(0,0,-.01),d}function Zi(){const e=[],t=[new C(.748,-.013),new C(.792,-.013),new C(.798,-.006),new C(.798,.006),new C(.792,.013),new C(.748,.013),new C(.742,.006),new C(.742,-.006),new C(.748,-.013)],s=new yo(t,72);s.rotateX(Math.PI*.5),e.push(s);const o=new jo(.118,.014,8,28);e.push(o);const n=new Et(.018,.64,.012);for(let r=0;r<3;r++){const c=r/3*Math.PI*2+Math.PI/6,h=n.clone();h.translate(0,.435,0),h.rotateZ(c),e.push(h)}n.dispose();const a=new Kt(.011,.011,.022,8),i=new Kt(.021,.018,.014,8);for(let r=0;r<8;r++){const c=r/8*Math.PI*2,h=Math.sin(c),d=Math.cos(c),u=a.clone();u.rotateZ(-c),u.translate(h*.805,d*.805,0),e.push(u);const l=i.clone();l.rotateZ(-c),l.translate(h*.819,d*.819,0),e.push(l)}return a.dispose(),i.dispose(),Fr(e)}function ji(){const e=[];for(let i=0;i<=140;i++){const r=i/140,c=r*3.5*Math.PI*2,h=no(.145,.365,r);e.push(new Y(Math.cos(c)*h,Math.sin(c)*h,0))}const a=new ps(e);return new Jo(a,128,.0042,6,!1)}function Aa(e,t,s,o){const n=[new C(.001,-o),new C(e*.58,-o*.52),new C(e,-.004),new C(e,.005),new C(e*.84,s*.56),new C(t,s),new C(.001,s)],a=new yo(n,8),i=a.toNonIndexed();return a.dispose(),i.computeVertexNormals(),i}function Qi(){const e=new Rt;e.moveTo(-.32,-.5),e.lineTo(.32,-.5),e.lineTo(.5,.5),e.lineTo(-.5,.5),e.closePath();const t=new et(e,{depth:.72,bevelEnabled:!0,bevelThickness:.14,bevelSize:.08,bevelSegments:2});return t.translate(0,0,-.36),t}function Ki(){const e=new Rt;e.moveTo(-.392,-.125),e.lineTo(-.392,.036),e.lineTo(-.332,.102),e.lineTo(.068,.106),e.lineTo(.128,.064),e.lineTo(.128,-.058),e.lineTo(.068,-.058),e.lineTo(.052,-.016),e.lineTo(.02,.016),e.lineTo(-.335,.016),e.lineTo(-.355,-.125),e.closePath();const t=new et(e,{depth:.18,bevelEnabled:!0,bevelThickness:.012,bevelSize:.008,bevelSegments:2});return t.translate(0,0,-.09),t.rotateY(-Math.PI*.5),t}function Ji(e){const t=[],s=[],o=[],n=[],a=j=>(t.push(j),j),i=j=>(s.push(j),j),r=j=>(s.push(j),o.push(j),j),c=j=>(n.push(j),j),h=Yi();c(h.albedo),c(h.bump);const d=c(Xi()),u=new ze;u.name="ChronometerRingAssembly",u.visible=!0;const l=new ze;u.add(l);const p=new ze;l.add(p);const m=new ze;l.add(m);const f=new ze;l.add(f);const y=new ze;f.add(y);const M=new ze;M.position.z=-.028,y.add(M);const b=new ze;b.position.z=.012,y.add(b);const v=new ze;f.add(v);const g=[new C(1.66,-.145),new C(1.74,-.145),new C(1.78,-.1),new C(1.98,-.1),new C(2.02,-.182),new C(2.11,-.182),new C(2.15,-.132),new C(2.15,-.04),new C(2.126,-.016),new C(2.126,.016),new C(2.15,.04),new C(2.15,.132),new C(2.11,.182),new C(2.02,.182),new C(1.98,.088),new C(1.78,.088),new C(1.74,.15),new C(1.66,.15),new C(1.66,-.145)],w=96,S=a(new yo(g,w)),T=S.getAttribute("position");for(let j=0;j<T.count;j++){const _e=T.getX(j),rt=T.getY(j),Wt=T.getZ(j),gt=Math.hypot(_e,Wt);if(gt>=2.115&&Math.abs(rt)<=.142){const Jt=Math.atan2(Wt,_e),Ft=ko(.42,.99,Math.cos(12*Jt));if(Ft>0){const it=1-ko(.085,.142,Math.abs(rt)),St=.036*Ft*it,ut=(gt-St)/gt;T.setX(j,_e*ut),T.setZ(j,Wt*ut)}}}T.needsUpdate=!0,qi(S,w);const P=r(new ie({color:4671343,metalness:.93,roughness:.28,normalMap:e.brushedNormal,normalScale:new C(.14,.14),roughnessMap:e.brushedRoughness,envMapIntensity:1.25,transparent:!1,depthWrite:!0,opacity:1})),x=r(new ie({color:13683940,metalness:.96,roughness:.17,normalMap:e.brushedNormal,normalScale:new C(.07,.07),envMapIntensity:1.4,transparent:!1,depthWrite:!0,opacity:1})),R=new z(S,P);R.rotation.x=Math.PI*.5,m.add(R);const B=a(new Kt(.022,.022,.095,6)),D=new yt(B,x,12),k=new Zo;for(let j=0;j<12;j++){const _e=j/12*Math.PI*2;k.position.set(Math.sin(_e)*2.118,Math.cos(_e)*2.118,0),k.rotation.set(Math.PI*.5,0,-_e),k.scale.set(.65,1,1.15),k.updateMatrix(),D.setMatrixAt(j,k.matrix)}D.instanceMatrix.needsUpdate=!0,D.matrixAutoUpdate=!1,D.updateMatrix(),m.add(D);const Z=a(new jo(1.715,.011,12,w)),G=r(new ie({color:7231183,emissive:new E("#6E56CF"),emissiveIntensity:.48,metalness:.85,roughness:.2,envMapIntensity:1.2,transparent:!1,depthWrite:!0,opacity:1})),ae=new z(Z,G);ae.position.z=.156,m.add(ae);const H=a(new Sr(1.78,1.98,w,1)),de=r(new ie({color:16777215,map:h.albedo,bumpMap:h.bump,bumpScale:.012,metalness:.68,roughness:.36,envMapIntensity:1.1,transparent:!1,depthWrite:!0,opacity:1})),V=new z(H,de);V.position.z=.095,m.add(V);const Se=[new C(1.355,-.075),new C(1.645,-.075),new C(1.67,-.045),new C(1.67,.045),new C(1.64,.088),new C(1.395,.088),new C(1.35,.052),new C(1.35,-.052),new C(1.355,-.075)],ce=a(new yo(Se,w)),me=r(new Fo({color:2497614,emissive:new E("#6E56CF"),emissiveIntensity:.14,roughness:.1,metalness:.08,clearcoat:1,clearcoatRoughness:.06,ior:1.52,reflectivity:.92,envMapIntensity:1.55,transparent:!0,depthWrite:!1,opacity:.52})),N=new z(ce,me);N.rotation.x=Math.PI*.5,m.add(N);const ee=60,Q=ee-4,ge=a(Qi()),L=i(new ie({color:16777215,metalness:.9,roughness:.2,envMapIntensity:1.35,transparent:!1,depthWrite:!0,opacity:1})),$=new yt(ge,L,Q),he=new E("#ECEAF4"),ue=new E("#4A4668"),pe=1.88;let W=0;for(let j=0;j<ee;j++){if(j%15===0)continue;const _e=j/ee*Math.PI*2,rt=j%5===0,Wt=rt?.142:.078,gt=rt?.028:.015,Jt=rt?.036:.022;k.position.set(Math.sin(_e)*pe,Math.cos(_e)*pe,.114),k.rotation.set(0,0,-_e),k.scale.set(gt,Wt,Jt),k.updateMatrix(),$.setMatrixAt(W,k.matrix),$.setColorAt(W,rt?he:ue),W++}$.instanceMatrix.needsUpdate=!0,$.instanceColor&&($.instanceColor.needsUpdate=!0),$.matrixAutoUpdate=!1,$.updateMatrix(),m.add($);const q=a(Aa(.068,.041,.03,.036)),Me=[new C(.048,-.022),new C(.106,-.022),new C(.098,.012),new C(.084,.024),new C(.068,.024),new C(.062,-.008),new C(.048,-.022)],Re=a(new yo(Me,16)),Te=a(new Et(.014,.028,.016)),Ye=a(new wo(.38,.38)),qe=[],Oe=[],nt=[],Ie=[],le=2.055,xe=new E("#6334A8"),Ze=new E("#C4B5FD"),ot=new E;for(let j=0;j<4;j++){const _e=j*Math.PI*.5,rt=Math.sin(_e)*le,Wt=Math.cos(_e)*le,gt=new ze;gt.position.set(rt,Wt,.194),gt.rotation.z=-_e,m.add(gt);const Jt=new z(Re,P);Jt.rotation.x=Math.PI*.5,gt.add(Jt);for(let Lt=0;Lt<4;Lt++){const po=Lt*Math.PI/2+Math.PI/4,re=new z(Te,x);re.position.set(Math.cos(po)*.066,Math.sin(po)*.066,.024),re.rotation.z=po-Math.PI*.5,re.rotation.x=-.32,gt.add(re)}const Ft=r(new Fo({color:xe.clone(),emissive:xe.clone(),emissiveIntensity:.3,metalness:.12,roughness:.08,clearcoat:1,clearcoatRoughness:.04,ior:1.77,reflectivity:1,envMapIntensity:1.7,flatShading:!0,transparent:!1,depthWrite:!0,opacity:1}));qe.push(Ft);const it=new z(q,Ft);it.position.set(0,0,.02),it.rotation.x=Math.PI*.5,it.rotation.y=Math.PI/8,it.scale.set(.95,1,1.24),gt.add(it),Oe.push(it);const St=i(new $o({map:d,color:new E("#C4B5FD"),transparent:!0,opacity:0,blending:lo,depthWrite:!1}));nt.push(St);const ut=new z(Ye,St);ut.position.set(0,0,.056),ut.userData.skipMorphSample=!0,ut.userData.skipSurfaceSample=!0,gt.add(ut),Ie.push(ut)}const A=new ze;A.position.set(0,2.22,.16),p.add(A);const K=a(Ki()),Ne=r(new ie({color:1447462,metalness:.92,roughness:.24,normalMap:e.brushedNormal,normalScale:new C(.1,.1),envMapIntensity:1.35,transparent:!1,depthWrite:!0,opacity:1})),Ee=new z(K,Ne);A.add(Ee);const oe=a(new Kt(.022,.022,.228,6)),O=new z(oe,x);O.rotation.z=Math.PI*.5,O.position.set(0,.048,-.085),A.add(O);const We=a(new ii(.024,.125,4)),F=new z(We,x);F.position.set(0,-.078,.098),F.rotation.set(0,Math.PI*.25,Math.PI),A.add(F);const fe=a(new Et(.016,.096,.014)),ve=r(new ie({color:10192885,emissive:new E("#9B87F5"),emissiveIntensity:.95,metalness:.35,roughness:.16,transparent:!1,depthWrite:!0,opacity:1})),Pe=new z(fe,ve);Pe.position.set(0,.012,.132),A.add(Pe);const Ue=a(new wo(.11,.22)),st=i(new $o({map:d,color:new E("#C4B5FD"),transparent:!0,opacity:.22,blending:lo,depthWrite:!1})),Ae=new z(Ue,st);Ae.position.set(0,.01,.144),Ae.userData.skipMorphSample=!0,Ae.userData.skipSurfaceSample=!0,A.add(Ae);const X=[new C(1.18,-.068),new C(1.262,-.068),new C(1.282,-.044),new C(1.282,.044),new C(1.26,.072),new C(1.21,.072),new C(1.196,.046),new C(1.18,.038),new C(1.18,-.068)],se=a(new yo(X,72)),ye=r(new ie({color:2499646,metalness:.92,roughness:.24,normalMap:e.brushedNormal,normalScale:new C(.12,.12),envMapIntensity:1.3,transparent:!1,depthWrite:!0,opacity:1})),De=new z(se,ye);De.rotation.x=Math.PI*.5,f.add(De);const J=[new C(.86,-.014),new C(.94,-.014),new C(.94,.014),new C(.86,.014),new C(.86,-.014)],Fe=a(new yo(J,60)),Xe=r(new ie({color:1578539,metalness:.9,roughness:.3,normalMap:e.brushedNormal,normalScale:new C(.09,.09),envMapIntensity:1.15,transparent:!1,depthWrite:!0,opacity:1})),Ge=new z(Fe,Xe);Ge.rotation.x=Math.PI*.5,Ge.position.z=-.092,y.add(Ge);const bt=a(xa(.21,.92,.018,.004)),Tt=new z(bt,Xe);Tt.position.z=-.092,Tt.rotation.z=Math.PI/3,y.add(Tt);const Nt=a($i()),Be=r(new ie({color:9271519,emissive:new E("#5A43B5"),emissiveIntensity:.22,metalness:.92,roughness:.2,envMapIntensity:1.45,transparent:!1,depthWrite:!0,opacity:1})),be=new z(Nt,Be);M.add(be);const Le=a(Zi()),pt=new z(Le,x);b.add(pt);const je=a(ji()),dt=r(new ie({color:10920396,emissive:new E("#6E56CF"),emissiveIntensity:.16,metalness:.94,roughness:.22,envMapIntensity:1.35,transparent:!1,depthWrite:!0,opacity:1})),mt=new z(je,dt);mt.position.z=.016,b.add(mt);const Gt=a(xa(.22,.94,.02,.005)),Ht=new z(Gt,x);Ht.position.z=.048,y.add(Ht);const Ve=a(new Kt(.022,.022,.016,10));for(let j=0;j<3;j++){const _e=j/3*Math.PI*2,rt=new z(Ve,G);rt.rotation.x=Math.PI*.5,rt.position.set(-Math.sin(_e)*.895,Math.cos(_e)*.895,.062),y.add(rt)}const ne=a(new jo(.132,.017,12,36)),ht=new z(ne,x);ht.position.z=.06,y.add(ht);const Pt=a(new Et(.02,.046,.028));for(let j=0;j<4;j++){const _e=j*Math.PI/2+Math.PI/4,rt=new z(Pt,x);rt.position.set(Math.cos(_e)*.122,Math.sin(_e)*.122,.072),rt.rotation.z=_e-Math.PI*.5,rt.rotation.x=-.34,y.add(rt)}const ft=a(Aa(.118,.064,.048,.056)),_=r(new Fo({color:new E("#5B2E91"),emissive:new E("#9B87F5"),emissiveIntensity:.44,metalness:.12,roughness:.08,clearcoat:1,clearcoatRoughness:.04,ior:1.77,reflectivity:1,envMapIntensity:1.75,flatShading:!0,transparent:!1,depthWrite:!0,opacity:1})),we=new z(ft,_);we.position.z=.058,we.rotation.x=Math.PI*.5,we.rotation.y=Math.PI/8,y.add(we);const $e=a(new wo(.46,.46)),lt=i(new $o({map:d,color:new E("#9B87F5"),transparent:!0,opacity:.24,blending:lo,depthWrite:!1})),vt=new z($e,lt);vt.position.z=.018,vt.userData.skipMorphSample=!0,vt.userData.skipSurfaceSample=!0,y.add(vt);const $t=a(new jo(1.045,.014,10,64,Math.PI*1.35)),zt=r(new ie({color:10192885,emissive:new E("#6E56CF"),emissiveIntensity:.52,metalness:.78,roughness:.2,envMapIntensity:1.25,transparent:!1,depthWrite:!0,opacity:1})),uo=new z($t,zt);v.add(uo);const Qe=a(new Kt(.008,.02,.16,6)),_t=new z(Qe,ye);_t.rotation.z=Math.PI*.5,_t.position.set(-1.312,0,0),f.add(_t);const at=new z(Qe,ye);at.rotation.z=-Math.PI*.5,at.position.set(1.312,0,0),f.add(at);const Zt=a(new Kt(.004,.015,.22,4)),jt=new z(Zt,zt);jt.position.set(0,1.115,0),jt.rotation.set(0,Math.PI*.25,Math.PI),f.add(jt);const Ot=new z(Zt,zt);Ot.position.set(0,-1.115,0),Ot.rotation.set(0,Math.PI*.25,0),f.add(Ot);const Qt=Wo({mode:wt[0].modeB,span:2.6,noiseScale:.95,edgeWidth:.04,peelAmp:.11,swirlAmp:.07,peelBand:.18,direction:-1}),kt=Wo({mode:wt[0].modeB,span:2.6,noiseScale:.95,edgeWidth:.04,peelAmp:.06,swirlAmp:.035,peelBand:.16,direction:-1});for(const j of o)Ce(j,Qt,"chronometer-v2");Ce(L,kt,"chronometer-ticks-v2");const So=[-1,-1,-1,-1],Dt=wt[0],To=wt[1],zs=Math.max(Dt.pEnd-Dt.pStart,1e-6),Vo=Math.max(To.pEnd-To.pStart,1e-6);function ts(j,_e,rt,Wt){const gt=j>=.2&&j<=.405;if(u.visible=gt,!gt)return;const Jt=As((j-Dt.pStart)/zs),Ft=As((j-To.pStart)/Vo);let it=0,St=Dt.modeB,ut=-1;j<=Dt.pEnd?(it=1-bo(Jt).assembleB,St=Dt.modeB,ut=-1):j>=To.pStart&&(it=bo(Ft).dissolveA,St=To.modeA,ut=1);const Lt=Vi(j),po=Lt*Math.PI*.5,re=ko(Dt.pStart,Dt.pEnd,j),Ke=ko(To.pStart,To.pEnd,j),eo=(1-re)*-.72,Po=Ke*.62;m.rotation.z=po+eo+Po;const mo=As((j-.244)/(.354-.244));f.rotation.z=-po*.4-eo*.45,f.rotation.x=Math.sin(mo*Math.PI*2+_e*.34)*.14*(1-Ke*.68),f.rotation.y=Math.cos(mo*Math.PI*2+_e*.26)*.17*(1-Ke*.68),y.rotation.z=-po*.16-_e*.08;const fo=_e*4,Ws=fo-Math.floor(fo),Vn=Math.floor(fo)+ko(0,.35,Ws);M.rotation.z=-Vn*(Math.PI*2/15)*.5,b.rotation.z=.28*Math.sin(_e*2.4),v.rotation.z=po*.28+_e*.12;const os=vs(j),Bo=no(-.08,-Math.PI*.36,Ke);l.rotation.x=Bo+rt.smoothY*.14*os,l.rotation.y=rt.smoothX*.2*os,l.rotation.z=-rt.smoothX*.05*os;const pn=Wt?.56:.8,dn=no(.84,1,re),mn=no(1,1.16,Ke);u.scale.setScalar(pn*dn*mn);const Hn=Wt?0:no(0,.32,Ke),Yn=Wt?no(.68,.62,Ke):no(.06,.14,Ke),fn=no(-.28,0,re)+no(0,-.18,Ke);u.position.set(Hn,Yn,fn);const va=2.6;Qt.uMorphAmount.value=it,Qt.uMorphMode.value=St,Qt.uMorphDirection.value=ut,Qt.uMorphSpan.value=va,Qt.uMorphCenter.value.copy(u.position),kt.uMorphAmount.value=it,kt.uMorphMode.value=St,kt.uMorphDirection.value=ut,kt.uMorphSpan.value=va,kt.uMorphCenter.value.copy(u.position);const Xn=As(1-it*1.25),Vr=.12+.035*Math.sin(_e*2.8);let Us=0;for(let _o=0;_o<4;_o++){const Yr=Math.abs(Lt-_o),Do=As(1-Yr*1.55);if(Do>Us&&(Us=Do),Math.abs(Do-So[_o])>1e-4){ot.copy(xe).lerp(Ze,Do);const $n=qe[_o];$n.color.copy(ot),$n.emissive.copy(ot),$n.emissiveIntensity=no(.3,1.18,Do),So[_o]=Do}const qn=1+Do*Vr;Oe[_o].scale.set(.95*qn,1*qn,1.24*qn);const Xr=nt[_o];Xr.opacity=Do*.68*Xn;const qr=no(.75,1.22+.08*Math.sin(_e*3.2),Do);Ie[_o].scale.setScalar(qr)}ot.copy(xe).lerp(Ze,Us),ve.color.copy(ot),ve.emissive.copy(ot),ve.emissiveIntensity=no(.55,1.45,Us),st.opacity=no(.14,.56,Us)*Xn;const Hr=.2+.08*(1-ko(0,.45,Ws));lt.opacity=Hr*Xn,_.emissiveIntensity=.4+.14*(1-ko(0,.45,Ws))}function Os(){for(const j of t)j.dispose();for(const j of s)j.dispose();for(const j of n)j.dispose()}return{group:u,update:ts,dispose:Os}}const Mn=["oct-3d-drusen","energy-management-system","icu-los-predictor","ride-sharing-app","fpga-mmx-embedded","tropical-grandprix"],is=wt[4],Cs=wt[5],el=is.pStart-.005,tl=Cs.pEnd+.005,ol=is.pStart,sl=.775,Ca=.765,Ia=.81,nl=.765,al=.79,rl=.875,il=.895,ll=1.65,to=2.45,Lo=1.18,Ro=1.82,Ea=.58,cl=.78,hl=.18,Ra=.24,ul=.95,pl=.32,dl=.35,ml=.32,Na=1.15,Zn=.26,ka=.24,Fa=.2,Ba=.5,fl=new E("#9B87F5"),vl=new E("#C4B5FD");function Qo(e){return e<0?0:e>1?1:e}function Yt(e,t,s){return e+(t-e)*s}function Es(e,t,s){const o=Qo((s-e)/Math.max(t-e,1e-6));return o*o*(3-2*o)}function gl(e,t,s){const o=Qo((s-e)/Math.max(t-e,1e-6));return o*o*o*(o*(o*6-15)+10)}function ks(e,t){const s=e.attributes.position;for(let o=0;o<s.count;o++){const n=s.getX(o),a=s.getY(o),i=s.getZ(o),r=n/t,c=t+i;s.setXYZ(o,c*Math.sin(r),a,c*Math.cos(r)-t)}s.needsUpdate=!0,e.computeVertexNormals(),e.computeBoundingBox(),e.computeBoundingSphere()}function yn(e,t,s,o,n,a,i){const r=new Et(e,t,s,14,2,2),c=r.attributes.position,h=t*.5,d=s*.5;for(let u=0;u<c.count;u++){let l=c.getY(u);const p=c.getZ(u);Math.abs(p)>d*.85&&Math.abs(l)>h*.85&&(l-=Math.sign(l)*o),c.setY(u,l+n),c.setZ(u,p+a)}return c.needsUpdate=!0,ks(r,i),r}function wn(e,t,s,o,n,a,i){const r=new Et(e,t,s,2,1,2),c=r.attributes.position,h=e*.5,d=s*.5;for(let u=0;u<c.count;u++){let l=c.getX(u);const p=c.getZ(u);Math.abs(p)>d*.85&&Math.abs(l)>h*.85&&(l-=Math.sign(l)*o),c.setX(u,l+n),c.setZ(u,p+a)}return c.needsUpdate=!0,ks(r,i),r}function _a(e,t,s){const o=new Rt,n=.14,a=.018;o.moveTo(-n,-a),o.lineTo(n,-a),o.lineTo(n*.82,a),o.lineTo(-n*.82,a),o.closePath();const i=new et(o,{depth:.048,bevelEnabled:!0,bevelThickness:.006,bevelSize:.006,bevelSegments:2,curveSegments:2});return i.translate(0,e,t-.024),ks(i,s),i}function Ml(){const t=new Kt(.72,.75,2.04,120,24,!0),s=t.attributes.position;for(let o=0;o<s.count;o++){const n=s.getX(o),a=s.getY(o),i=s.getZ(o),r=Math.hypot(n,i);if(r<.001)continue;const c=Math.atan2(i,n),h=Qo((a+2.04*.5)/2.04),d=Es(0,.085,h)*(1-Es(.915,1,h)),u=.018*Math.sin(h*Math.PI),l=Math.abs(Math.sin(c*12)),p=.056*Math.pow(Math.max(l,1e-6),.85)*d,f=(r+u-p)/r;s.setX(o,n*f),s.setZ(o,i*f)}return s.needsUpdate=!0,t.computeVertexNormals(),t}function Da(e){if(e){const r=[[0,0],[1.3,0],[1.34,.018],[1.34,.052],[1.29,.066],[1.24,.066],[1.24,.133],[1.18,.147],[1.08,.147],[1.08,.217],[1,.2345],[.92,.2345],[.92,.294],[.86,.3115],[0,.3115]].map(([h,d])=>new C(h,1.4865-d)).reverse(),c=new yo(r,48);return c.computeVertexNormals(),c}const s=[[0,0],[1.38,0],[1.38,.075],[1.32,.095],[1.24,.095],[1.24,.19],[1.18,.21],[1.08,.21],[1.08,.31],[1,.335],[.92,.335],[.92,.42],[.86,.445],[0,.445]].map(([n,a])=>new C(n,-1.62+a)),o=new yo(s,48);return o.computeVertexNormals(),o}function yl(){const e=(n,a)=>{const i=new jo(n,.018,12,96);i.rotateX(Math.PI*.5);const r=i.attributes.position,c=new Float32Array(r.count*3),h=new E;for(let d=0;d<r.count;d++){const u=Math.hypot(r.getX(d),r.getZ(d)),l=r.getY(d),p=Qo((u-(n-.018))/.036),m=1-Qo(Math.abs(l)/.018),f=Qo(p*.55+m*.45);h.copy(fl).lerp(vl,f),c[d*3]=h.r,c[d*3+1]=h.g,c[d*3+2]=h.b}return i.setAttribute("color",new ct(c,3)),i.translate(0,a,0),i},t=e(.785,1.06),s=e(.805,-1.06),o=Mo([t,s],!1);return t.dispose(),s.dispose(),o.computeBoundingBox(),o.computeBoundingSphere(),o}function wl(e){const t=new ze;t.name="gallery-column-assembly",t.visible=!0;const s=[],o=[],n=F=>(s.push(F),F),a=F=>(o.push(F),F),i=Wo({mode:is.modeB,span:2.65,noiseScale:.95,edgeWidth:.04,direction:-1}),r=new ze;r.name="gallery-column-core",t.add(r);const c=a(Ce(new ie({color:1381414,metalness:.82,roughness:.25,normalMap:e.brushedNormal,normalScale:new C(.42,.42),roughnessMap:e.brushedRoughness,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),h=a(Ce(new ie({color:7038863,emissive:3683930,emissiveIntensity:Zn,metalness:.82,roughness:.24,normalMap:e.brushedNormal,normalScale:new C(.3,.3),envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),d=a(Ce(new ie({color:7038863,emissive:3683930,emissiveIntensity:Zn,metalness:.82,roughness:.24,normalMap:e.brushedNormal,normalScale:new C(.3,.3),envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),u=a(Ce(new ie({color:11973329,emissive:5196659,emissiveIntensity:ka,metalness:.88,roughness:.18,normalMap:e.brushedNormal,normalScale:new C(.22,.22),envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),l=a(Ce(new ie({color:16777215,vertexColors:!0,emissive:10192885,emissiveIntensity:Na,metalness:.08,roughness:.22,envMapIntensity:.9,transparent:!1,opacity:1,depthWrite:!0}),i)),p=a(Ce(new ie({color:1578028,emissive:7231183,emissiveIntensity:Fa,roughness:.09,metalness:.18,envMapIntensity:1.35,transparent:!0,opacity:.36,depthWrite:!1}),i)),m=a(Ce(new ie({color:10192885,emissive:7231183,emissiveIntensity:Ba,roughness:.2,metalness:.1,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),f=Ml(),y=Da(!1),M=Da(!0),b=n(Mo([f,y,M],!1));f.dispose(),y.dispose(),M.dispose(),b.computeBoundingBox(),b.computeBoundingSphere();const v=new z(b,c);v.name="column-fluted-obsidian",r.add(v);const g=n(yl()),w=new z(g,l);w.name="column-lighting-coves",r.add(w);const S=new jo(1.242,.013,8,48);S.rotateX(Math.PI*.5);const T=new jo(.925,.012,8,48);T.rotateX(Math.PI*.5);const P=[S.clone().translate(0,-1.43,0),T.clone().translate(0,-1.2,0),T.clone().translate(0,1.192,0),S.clone().translate(0,1.353,0)];S.dispose(),T.dispose();const x=n(Mo(P,!1));for(const F of P)F.dispose();x.computeBoundingBox(),x.computeBoundingSphere();const R=new z(x,d);R.name="column-trim-rings",r.add(R);const B=n(new jo(1.322,.0085,8,48));B.rotateX(Math.PI*.5),B.translate(0,1.477,0),B.computeBoundingBox(),B.computeBoundingSphere();const D=new z(B,u);D.name="column-top-chamfer-ring",r.add(D);const k=n(new Kt(.84,.86,2.38,48,1,!0)),Z=new z(k,p);Z.name="column-smoked-glass-core",r.add(Z);const G=n(new Kt(.18,.18,2.48,24,1)),ae=new z(G,m);ae.name="column-amethyst-light-rod",r.add(ae);const H=new ze;H.name="gallery-panels-group",t.add(H);const de=n(new wo(Lo,Ro,14,1));de.translate(0,0,.008),ks(de,to);const V=n(new Et(Lo+.04,Ro+.04,.036,14,1,1));V.translate(0,0,-.015),ks(V,to);const Se=yn(Lo+.088,.038,.064,.008,Ro*.5+.019,-.01,to),ce=yn(Lo+.088,.038,.064,.008,-.929,-.01,to),me=wn(.038,Ro,.064,.008,-.615,-.01,to),N=wn(.038,Ro,.064,.008,Lo*.5+.025,-.01,to),ee=n(Mo([Se,ce,me,N],!1));Se.dispose(),ce.dispose(),me.dispose(),N.dispose(),ee.computeBoundingBox(),ee.computeBoundingSphere();const Q=yn(Lo+.022,.012,.024,.004,Ro*.5+.004,.008,to),ge=yn(Lo+.022,.012,.024,.004,-.914,.008,to),L=wn(.012,Ro-.004,.024,.004,-.595,.008,to),$=wn(.012,Ro-.004,.024,.004,Lo*.5+.005,.008,to),he=n(Mo([Q,ge,L,$],!1));Q.dispose(),ge.dispose(),L.dispose(),$.dispose(),he.computeBoundingBox(),he.computeBoundingSphere();const ue=_a(Ro*.5+.034,-.014,to),pe=_a(-.9440000000000001,-.014,to),W=n(Mo([ue,pe],!1));ue.dispose(),pe.dispose(),W.computeBoundingBox(),W.computeBoundingSphere();const q=new Et(Lo-.06,.008,.012,14,1,1);q.translate(0,0,.014),ks(q,to);const Me=Ro*.5-.002,Re=q.clone().translate(0,Me,0),Te=q.clone().translate(0,-Me,0);q.dispose();const Ye=n(Mo([Re,Te],!1));Re.dispose(),Te.dispose(),Ye.computeBoundingBox(),Ye.computeBoundingSphere();const qe=a(Ce(new ie({color:921375,emissive:1578028,emissiveIntensity:.24,roughness:.12,metalness:.2,envMapIntensity:1.3,transparent:!1,opacity:1,depthWrite:!0}),i)),Oe=a(Ce(new ie({color:2499899,metalness:.88,roughness:.28,normalMap:e.brushedNormal,normalScale:new C(.35,.35),roughnessMap:e.brushedRoughness,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),nt=a(Ce(new ie({color:12104916,metalness:.92,roughness:.18,normalMap:e.brushedNormal,normalScale:new C(.24,.24),roughnessMap:e.brushedRoughness,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),Ie=new yt(ee,Oe,Mn.length);Ie.name="gallery-panel-frames",Ie.userData={morphSampleWeight:2},Ie.instanceMatrix.setUsage(co),Ie.frustumCulled=!1,H.add(Ie);const le=new yt(he,nt,Mn.length);le.name="gallery-panel-inner-trim",le.userData={morphSampleWeight:2},le.instanceMatrix.setUsage(co),le.frustumCulled=!1,H.add(le);const xe=new yt(W,h,Mn.length);xe.name="gallery-panel-clasps",xe.instanceMatrix.setUsage(co),xe.frustumCulled=!1,H.add(xe);const Ze=Mn.map((F,fe)=>{const ve=new ze;ve.name=`gallery-monolith-${F}`,H.add(ve);const Pe=e.panelTextures[F]??null,Ue=a(Ce(new Fo({map:Pe,emissiveMap:Pe,emissive:new E(16777215),emissiveIntensity:Ea,roughness:.24,metalness:.06,clearcoat:.88,clearcoatRoughness:.14,envMapIntensity:.85,transparent:!1,opacity:1,depthWrite:!0}),i)),st=a(Ce(new ie({color:10328757,emissive:7231183,emissiveIntensity:Ra,metalness:.85,roughness:.22,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),Ae=new z(de,Ue);Ae.name=`gallery-panel-${F}`,Ae.userData={projectId:F,panelIndex:fe,morphSampleWeight:2},ve.add(Ae);const X=new z(V,qe);X.name=`gallery-backing-${F}`,ve.add(X);const se=new z(Ye,st);se.name=`gallery-fillets-${F}`,ve.add(se);const ye=(fe-2.5)*(Math.PI/3);return{root:ve,frontMesh:Ae,frontMat:Ue,accentMat:st,cylAngle:ye,hoverAmount:0}}),ot=Ze.map(F=>F.frontMesh);let A=-1,K=0,Ne=null;function Ee(){return ot}function oe(F){A=F}function O(F,fe,ve,Pe){if(F<el||F>tl){t.visible=!1,Ne=fe;return}t.visible=!0;const Ue=Ne===null?.016:Math.min(Math.max(fe-Ne,.001),.05);Ne=fe;const st=gl(ol,sl,F),Ae=Es(Ca,Ia,F),X=Es(nl,al,F)*(1-Es(rl,il,F)),se=Yt(-Math.PI*1.1,0,st),ye=Yt(-2.2,0,st),De=Pe?.72:1,J=Pe?.55:.22;if(i.uMorphSpan.value=Pe?2.85:2.65,F<Cs.pStart){const Be=Math.max(is.pEnd-is.pStart,1e-6),be=Qo((F-is.pStart)/Be),{assembleB:Le}=bo(be);i.uMorphAmount.value=1-Le,i.uMorphMode.value=is.modeB,i.uMorphDirection.value=-1,i.uMorphCenter.value.set(0,Yt(ye,J,st),0)}else{const Be=Math.max(Cs.pEnd-Cs.pStart,1e-6),be=Qo((F-Cs.pStart)/Be),{dissolveA:Le}=bo(be);i.uMorphAmount.value=Le,i.uMorphMode.value=Cs.modeA,i.uMorphDirection.value=1,i.uMorphCenter.value.set(0,J,0)}const Fe=Yt(1,ml,Ae),Xe=De*Yt(1,.86,Ae);r.visible=!0,r.position.set(0,ye,Yt(0,-2.85,Ae)),r.rotation.y=se+fe*.08*(1-Ae*.55),r.scale.set(Xe,Xe,Xe),d.emissiveIntensity=Zn*Fe,u.emissiveIntensity=ka*Fe,l.emissiveIntensity=(Na+.06*Math.sin(fe*1.65))*Fe,p.emissiveIntensity=(Fa+.04*Math.sin(fe*1.8))*Fe,m.emissiveIntensity=(Ba+.05*Math.sin(fe*2.1))*Fe;const Ge=1-Math.exp(-10*Ue),bt=A>=0&&A<Ze.length?1:0;K=Yt(K,bt,Ge);for(let Be=0;Be<Ze.length;Be++){const be=Ze[Be],Le=Be===A?1:0;be.hoverAmount=Yt(be.hoverAmount,Le,Ge);const pt=.004*Math.abs(Be-2.5),je=Es(Ca+pt,Ia+pt,F),dt=be.cylAngle+se,mt=ll*De,Gt=mt*Math.sin(dt),Ht=ye,Ve=mt*Math.cos(dt),ne=dt;let ht,Pt,ft,_,we;if(Pe){const kt=Be%2,So=Math.floor(Be/2),Dt=kt===0?-.5:.5;ht=Dt*1.48,Pt=So===0?1.88:So===1?.82:-.24,ft=Dt*Dt*.22-.18,_=-Dt*.12,we=.58}else{const kt=(Be-2.5)/2.5;ht=kt*2.72,Pt=.58,ft=kt*kt*.36-.22,_=-kt*.24,we=.84}const $e=Math.sin(je*Math.PI),lt=$e*(Pe?.32:.62),vt=$e*(Pe?.14:.22);let $t=Yt(Gt,ht,je),zt=Yt(Ht,Pt,je)+vt,uo=Yt(Ve,ft,je)+lt;const Qe=Yt(ne,_,je);zt+=Math.sin(fe*.95+Be*.85)*.018*je;const _t=be.hoverAmount*X,at=pl*_t;$t+=Math.sin(Qe)*at,uo+=Math.cos(Qe)*at;const Zt=Qe*(1-dl*_t),jt=Yt(De,we,je);be.root.position.set($t,zt,uo),be.root.rotation.set(0,Zt,0),be.root.scale.set(jt,jt,jt),be.root.updateMatrix(),Ie.setMatrixAt(Be,be.root.matrix),le.setMatrixAt(Be,be.root.matrix),xe.setMatrixAt(Be,be.root.matrix);const Ot=Math.max(0,K-be.hoverAmount)*X,Qt=1-hl*Ot;be.frontMat.emissiveIntensity=Yt(Ea*Qt,cl,_t),be.accentMat.emissiveIntensity=Yt(Ra*Qt,ul,_t)}Ie.instanceMatrix.needsUpdate=!0,le.instanceMatrix.needsUpdate=!0,xe.instanceMatrix.needsUpdate=!0;const Tt=vs(F),Nt=(ve.active?1:.45)*Tt;t.rotation.y=ve.smoothX*.052*Nt,t.rotation.x=-ve.smoothY*.03*Nt}function We(){Ie.dispose(),le.dispose(),xe.dispose();for(const F of s)F.dispose();for(const F of o)F.dispose()}return{group:t,update:O,dispose:We,getInteractiveMeshes:Ee,setHoveredIndex:oe}}const bl=`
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
`,Sl=`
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
`,No=8,Vs=96,Co=1.04,jn=3.5*Co,ls=wt[5],Tl=Math.max(ls.pEnd-ls.pStart,1e-6),La=[-3.5*Co,-2.5*Co,-1.5*Co,-.5*Co,.5*Co,1.5*Co,2.5*Co,3.5*Co],Pl=[.68,.84,1,1.16,1.16,1,.84,.68];function Ga(e){return e>=1?1:1-Math.pow(2,-10*e)}function xl(){const t=new Rt;t.moveTo(-5.65,-.058),t.lineTo(-4.15,.012),t.lineTo(-1.85,.052),t.lineTo(0,.072),t.lineTo(1.85,.052),t.lineTo(4.15,.012),t.lineTo(5.65,-.058),t.lineTo(5.25,-.155),t.lineTo(2.4,-.21),t.lineTo(0,-.24),t.lineTo(-2.4,-.21),t.lineTo(-5.25,-.155),t.closePath();const s=new et(t,{depth:1.16,bevelEnabled:!0,bevelThickness:.065,bevelSize:.055,bevelOffset:0,bevelSegments:2,curveSegments:12});s.translate(0,0,-.58);const o=s.getAttribute("uv");if(o){for(let n=0;n<o.count;n++)o.setXY(n,o.getX(n)*.24,o.getY(n)*.24);o.needsUpdate=!0}return s.computeVertexNormals(),s}function Al(){const e=new Rt;e.moveTo(-.134,0),e.lineTo(-.11,.98),e.lineTo(.112,.78),e.lineTo(.134,0),e.closePath();const t=new et(e,{depth:.2,bevelEnabled:!0,bevelThickness:.022,bevelSize:.018,bevelOffset:0,bevelSegments:2});t.translate(0,0,-.1),t.rotateY(-Math.PI/2);const s=t.getAttribute("position");for(let o=0;o<s.count;o++){const n=s.getX(o),a=s.getY(o)+.016,i=s.getZ(o),r=ke((i+.15)/.3),c=ke(a),h=(1-r*.2)*(1-c*.16);s.setXYZ(o,n*h,a,i)}return s.needsUpdate=!0,t.computeVertexNormals(),t}function Cl(){const e=new Kt(.0095,.011,.74,8,2,!1);e.scale(1,1,.65);const t=e.getAttribute("position");for(let s=0;s<t.count;s++){const o=t.getY(s)+.4,n=ke((o-.03)/.74),a=Nn.lerp(.152,.131,n);t.setY(s,o),t.setZ(s,t.getZ(s)+a)}return t.needsUpdate=!0,e.computeVertexNormals(),e}function Il(){const e=new Dn(.05,0);return e.scale(.62,1.48,.62),e.computeVertexNormals(),e}function El(e){const t=new ze;t.name="HorizonAssembly",t.visible=!0;const s=new ze;t.add(s);const o=Wo({mode:ls.modeB,span:3.6,noiseScale:.95,edgeWidth:.04,direction:-1}),n=xl(),a=new ie({color:new E(1447208),emissive:new E(591892),emissiveIntensity:.12,metalness:.88,roughness:.19,normalMap:e.brushedNormal,normalScale:new C(.18,.18),roughnessMap:e.brushedRoughness,envMapIntensity:1.55,opacity:1,depthWrite:!0});Ce(a,o,"horizon-v2");const i=new z(n,a);i.castShadow=!1,i.receiveShadow=!1,s.add(i);const r=new Et(7.2,.045,.42),c=new ie({color:new E("#17152c"),metalness:.86,roughness:.34,envMapIntensity:1.05,opacity:1,depthWrite:!0});Ce(c,o,"horizon-v2");const h=new z(r,c);h.position.set(0,-.24,-.02),s.add(h);const d=new wo(60,40);d.rotateX(-Math.PI/2);const u={uOpacity:{value:.96}},l=new Ct({uniforms:u,vertexShader:`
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
    `,transparent:!0,depthWrite:!1}),p=new z(d,l);p.userData.skipMorphSample=!0,p.userData.skipSurfaceSample=!0,p.position.set(0,-.024,.45),p.receiveShadow=!1,s.add(p);const m={uTime:{value:0},uIntensity:{value:0},uTickStep:{value:Co*(3.25/jn)},uUnfurl:{value:1},uDeepColor:{value:new E("#6E56CF")},uMidColor:{value:new E("#9B87F5")},uPearlColor:{value:new E("#ECEAF4")}},f=new wo(28,12);f.rotateX(-Math.PI/2);const y=new Ct({uniforms:m,transparent:!0,depthWrite:!1,blending:lo,vertexShader:`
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
    `}),M=new z(f,y);M.userData.skipMorphSample=!0,M.userData.skipSurfaceSample=!0,M.position.set(0,-.015,.88),s.add(M);const b={uTime:{value:0},uIntensity:{value:0},uHaloColor:{value:new E("#6E56CF")},uMidColor:{value:new E("#9B87F5")},uCoreColor:{value:new E("#ECEAF4")}},v=new wo(24,4.2),g=new Ct({uniforms:b,transparent:!0,depthWrite:!1,blending:lo,vertexShader:`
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
    `}),w=new z(v,g);w.userData.skipMorphSample=!0,w.userData.skipSurfaceSample=!0,w.position.set(0,.72,-1.75),s.add(w);const S=new ps([new Y(-5.5,.025,.1),new Y(-4.15,.084,.1),new Y(-1.85,.124,.1),new Y(0,.145,.1),new Y(1.85,.124,.1),new Y(4.15,.084,.1),new Y(5.5,.025,.1)],!1,"catmullrom",.5),T=new Jo(S,40,.017,8,!1),P={uIntensity:{value:0},uOpacity:{value:.42},uEdgeColor:{value:new E("#6E56CF")},uMidColor:{value:new E("#9B87F5")},uCoreColor:{value:new E("#C4B5FD")}},x=new Ct({uniforms:P,transparent:!0,depthWrite:!1,blending:lo,vertexShader:`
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
    `}),R=new z(T,x);R.userData.skipMorphSample=!0,R.userData.skipSurfaceSample=!0,s.add(R);const B=new Jo(S,40,.0075,8,!1),D=new ie({color:new E(12891645),emissive:new E(9139445),emissiveIntensity:.78,metalness:.35,roughness:.14,opacity:1,depthWrite:!0});Ce(D,o,"horizon-v2");const k=new z(B,D);s.add(k);const Z=Al(),G=new ie({color:new E(3881060),emissive:new E(723224),emissiveIntensity:.14,metalness:.88,roughness:.18,normalMap:e.brushedNormal,normalScale:new C(.18,.18),envMapIntensity:1.65,opacity:1,depthWrite:!0});Ce(G,o,"horizon-v2");const ae=new yt(Z,G,No);ae.instanceMatrix.setUsage(co),ae.castShadow=!1,ae.receiveShadow=!1,s.add(ae);const H=new Et(.32,.055,.36),de=new ie({color:new E(2630982),metalness:.88,roughness:.26,envMapIntensity:1.5,opacity:1,depthWrite:!0});Ce(de,o,"horizon-v2");const V=new yt(H,de,No);V.instanceMatrix.setUsage(co),s.add(V);const Se=Cl(),ce=new ie({color:new E(12891645),emissive:new E(10192885),emissiveIntensity:.62,metalness:.25,roughness:.22,opacity:1,depthWrite:!0});Ce(ce,o,"horizon-v2");const me=new yt(Se,ce,No);me.instanceMatrix.setUsage(co),s.add(me);const N=Il(),ee=new Fo({color:new E("#C4B5FD"),emissive:new E("#9B87F5"),emissiveIntensity:.92,metalness:.14,roughness:.08,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.65,opacity:1,depthWrite:!0});Ce(ee,o,"horizon-v2");const Q=new yt(N,ee,No);Q.instanceMatrix.setUsage(co),Q.castShadow=!1,Q.receiveShadow=!1,s.add(Q);const ge=new wo(.24,1);ge.translate(0,.5,0),ge.rotateY(Math.PI);const L={uIntensity:{value:0},uColor:{value:new E("#8B74F5")}},$=new Ct({uniforms:L,transparent:!0,depthWrite:!1,blending:lo,vertexShader:`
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
    `}),he=new yt(ge,$,No);he.userData.skipMorphSample=!0,he.userData.skipSurfaceSample=!0,he.instanceMatrix.setUsage(co),s.add(he);const ue=new Zo,pe=new Zo,W=new Zo;W.rotation.order="YXZ";const q=new Float32Array(No),Me=new Float32Array(No),Re=new Float32Array(No);let Te=-1,Ye=null;const qe=new Float32Array(Vs*3),Oe=new Float32Array(Vs),nt=new Float32Array(Vs),Ie=new Float32Array(Vs*3),le=[new E("#9B87F5"),new E("#C4B5FD"),new E("#9D9AB5")],xe=oe=>{const O=Math.sin(oe*12.9898+78.233)*43758.5453;return O-Math.floor(O)};for(let oe=0;oe<Vs;oe++){const O=xe(oe*3+1),We=xe(oe*3+2),F=xe(oe*3+3);let fe=(O-.5)*11.6;const ve=We*2.2-.35,Pe=(F-.5)*3.4-.4;fe<-1.8&&ve>.9&&(fe=Math.abs(fe)),qe[oe*3]=fe,qe[oe*3+1]=ve,qe[oe*3+2]=Pe,Oe[oe]=xe(oe+101)*Math.PI*2,nt[oe]=.045+xe(oe+211)*.055;const Ue=le[oe%le.length];Ie[oe*3]=Ue.r,Ie[oe*3+1]=Ue.g,Ie[oe*3+2]=Ue.b}const Ze=new Eo;Ze.setAttribute("position",new ct(qe,3)),Ze.setAttribute("color",new ct(Ie,3)),Ze.setAttribute("aPhase",new ct(Oe,1)),Ze.setAttribute("aSpeed",new ct(nt,1));const ot=typeof window<"u"&&Number.isFinite(window.devicePixelRatio)?window.devicePixelRatio:1,A=Math.min(Math.max(ot,1),2),K={uTime:{value:0},uOpacity:{value:0},uPointScale:{value:38*A},uParticleMap:{value:e.particle}},Ne=new Ct({uniforms:K,transparent:!0,depthWrite:!1,blending:lo,vertexShader:`
      ${bl}
      ${Sl}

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
    `}),Ee=new li(Ze,Ne);return Ee.userData.skipMorphSample=!0,Ee.userData.skipSurfaceSample=!0,t.add(Ee),{group:t,update(oe,O,We,F){if(oe<.86){t.visible=!1;return}t.visible=!0;const fe=ke((oe-ls.pStart)/Tl),{assembleB:ve}=bo(fe),Pe=qt(ls.pStart,.915,oe),Ue=Ga(Pe),st=qt(.915,1,oe),Ae=1-qt(.985,1,oe)*.12,X=Math.sin(ke((oe-ls.pStart)/.052)*Math.PI),se=F?.46:1,ye=F?.56:1,De=.94+.06*Ue;s.scale.setScalar(se*De);const J=ye*Nn.lerp(.46,1,Ue);i.scale.set(J,1,1),h.scale.set(J,1,1),R.scale.set(J,1,1),k.scale.set(J,1,1);const Fe=F?.14:-.1-st*.04,Xe=F?Nn.lerp(.5,.4,Ue):Nn.lerp(.32,.24,Ue)-st*.015,Ge=vs(oe),bt=.035*(1-st*.35)*Ge,Tt=We.smoothX*bt,Nt=Xe+We.smoothY*(bt*.55);s.position.set(0,Fe,0),s.rotation.set(Nt,Tt,0),o.uMorphMode.value=ls.modeB,o.uMorphDirection.value=-1,o.uMorphAmount.value=1-ve,o.uMorphCenter.value.set(0,F?.14:-.1,0),a.emissiveIntensity=.12*Ae,G.emissiveIntensity=.14*Ae,u.uOpacity.value=.96*Pe*Ae,p.visible=u.uOpacity.value>.002;const Be=.94+Math.sin(O*1.15)*.06,be=Pe*Be*Ae,Le=be*.86,pt=Pe*(.9+Math.sin(O*.72)*.08)*Ae+X*.26;P.uIntensity.value=be+X*.58,P.uOpacity.value=.42*Pe*Ae,R.visible=P.uOpacity.value>.002;const je=F?.94:3.25/jn,dt=Co*ye*je;m.uTime.value=O,m.uIntensity.value=Le,m.uTickStep.value=dt,m.uUnfurl.value=J,M.visible=Le>.002,b.uTime.value=O,b.uIntensity.value=pt,w.visible=pt>.002,L.uIntensity.value=be,he.visible=be>.002,D.emissiveIntensity=(.78*Be+X*.58)*Ae,ce.emissiveIntensity=.62*Be*Ae,ee.emissiveIntensity=(.92*Be+X*.34)*Ae;const mt=.32,Gt=Math.min(oe,.94);if(Math.abs(Gt-Te)>1e-5||F!==Ye){Te=Gt,Ye=F;for(let Ve=0;Ve<No;Ve++){const ne=La[Ve]*ye*je,Pt=Math.abs(La[Ve])/jn*.35,ft=qt(.878+Pt*.016,.916+Pt*.012,oe),_=Ga(ft),we=Pl[Ve]*Math.max(.001,_);Re[Ve]=ne,q[Ve]=we,Me[Ve]=_,ue.position.set(ne,0,-.02),ue.rotation.set(0,mt,0),ue.scale.set(1,we,1),ue.updateMatrix(),ae.setMatrixAt(Ve,ue.matrix),me.setMatrixAt(Ve,ue.matrix),ue.position.set(ne,.018,-.02),ue.rotation.set(0,mt,0),ue.scale.set(1,Math.max(.001,_),1),ue.updateMatrix(),V.setMatrixAt(Ve,ue.matrix),W.position.set(ne,-.011,.56),W.rotation.set(Math.PI/2,mt,0),W.scale.set(1,we*.9,1),W.updateMatrix(),he.setMatrixAt(Ve,W.matrix)}ae.instanceMatrix.needsUpdate=!0,V.instanceMatrix.needsUpdate=!0,me.instanceMatrix.needsUpdate=!0,he.instanceMatrix.needsUpdate=!0}for(let Ve=0;Ve<No;Ve++){const ne=q[Ve]+.13+.04*Math.sin(O*.85+Ve*.9),ht=Math.max(.001,Me[Ve]);pe.position.set(Re[Ve],ne,-.02),pe.rotation.set(0,mt+O*.32+Ve*.42,0),pe.scale.setScalar(ht),pe.updateMatrix(),Q.setMatrixAt(Ve,pe.matrix)}Q.instanceMatrix.needsUpdate=!0;const Ht=Pe*.34*Ae;K.uTime.value=O,K.uOpacity.value=Ht,Ee.visible=Ht>.002,Ee.position.x=We.smoothX*.18*Ge,Ee.position.y=We.smoothY*.08*Ge},dispose(){n.dispose(),a.dispose(),r.dispose(),c.dispose(),d.dispose(),l.dispose(),f.dispose(),y.dispose(),v.dispose(),g.dispose(),T.dispose(),x.dispose(),B.dispose(),D.dispose(),Z.dispose(),G.dispose(),H.dispose(),de.dispose(),Se.dispose(),ce.dispose(),N.dispose(),ee.dispose(),ge.dispose(),$.dispose(),Ze.dispose(),Ne.dispose()}}}const go=18,za=12,Oa=24,Gn=[-.76,0,.76],zn=.035,Rl=.036,kn=.28,Wa=.065,ia=.46,Br=.14,Nl=.085,kl=ia*.5+Br,Fl=3.8,Bl="monolith-glass-diffraction-v1",la=[[.03,-1.78],[.34,-1.78],[.54,-1.56],[.54,-.96],[.46,-.82],[.46,-.46],[.56,-.32],[.56,.34],[.46,.48],[.46,.84],[.54,.98],[.54,1.54],[.24,1.78],[.03,1.78]],On=[[.03,1.78],[.03,.88],[.18,.72],[.18,-.72],[.03,-.88],[.03,-1.78]];function da(e,t){const s=Mo(e,!1);for(const o of e)o.dispose();if(!s)throw new Error(`MonolithAssembly: failed to merge ${t}`);return s}function _r(e,t){const s=Math.abs(e);let o=0;s<=kn?o=Wa*ke((s-.03)/(kn-.03)):o=Wa*ke((.56-s)/(.56-kn));let n=0;for(let a=0;a<Gn.length;a++){const i=Math.abs(t-Gn[a]);if(i<zn){const r=1-i/zn;r>n&&(n=r)}}return o-n*Rl}function bn(e,t,s){const o=e.attributes.position,n=e.attributes.uv,a=Math.floor(o.count/3),i=[],r=[],c=!!n,h=1e-6,d=(l,p,m,f,y)=>{i.push(l,p,m),c&&r.push(f,y)};for(let l=0;l<a;l++){const p=l*3,m=p+1,f=p+2,y=[[o.getX(p),o.getY(p),o.getZ(p),c?n.getX(p):0,c?n.getY(p):0,(t===0?o.getX(p):o.getY(p))-s],[o.getX(m),o.getY(m),o.getZ(m),c?n.getX(m):0,c?n.getY(m):0,(t===0?o.getX(m):o.getY(m))-s],[o.getX(f),o.getY(f),o.getZ(f),c?n.getX(f):0,c?n.getY(f):0,(t===0?o.getX(f):o.getY(f))-s]],M=[],b=[];for(let V=0;V<3;V++)y[V][5]>=h?M.push(V):y[V][5]<=-h&&b.push(V);if(M.length===0||b.length===0){for(let V=0;V<3;V++)d(y[V][0],y[V][1],y[V][2],y[V][3],y[V][4]);continue}let v=-1;if(M.length===1&&b.length===2?v=M[0]:b.length===1&&M.length===2&&(v=b[0]),v===-1){const V=M[0]!==0&&b[0]!==0?0:M[0]!==1&&b[0]!==1?1:2,Se=(V+1)%3,ce=(V+2)%3,me=y[V],N=y[Se],ee=y[ce],Q=N[5]/(N[5]-ee[5]),ge=N[0]+(ee[0]-N[0])*Q,L=N[1]+(ee[1]-N[1])*Q,$=N[2]+(ee[2]-N[2])*Q,he=N[3]+(ee[3]-N[3])*Q,ue=N[4]+(ee[4]-N[4])*Q;d(me[0],me[1],me[2],me[3],me[4]),d(N[0],N[1],N[2],N[3],N[4]),d(ge,L,$,he,ue),d(me[0],me[1],me[2],me[3],me[4]),d(ge,L,$,he,ue),d(ee[0],ee[1],ee[2],ee[3],ee[4]);continue}const g=y[v],w=y[(v+1)%3],S=y[(v+2)%3],T=g[5]/(g[5]-w[5]),P=g[5]/(g[5]-S[5]),x=g[0]+(w[0]-g[0])*T,R=g[1]+(w[1]-g[1])*T,B=g[2]+(w[2]-g[2])*T,D=g[3]+(w[3]-g[3])*T,k=g[4]+(w[4]-g[4])*T,Z=g[0]+(S[0]-g[0])*P,G=g[1]+(S[1]-g[1])*P,ae=g[2]+(S[2]-g[2])*P,H=g[3]+(S[3]-g[3])*P,de=g[4]+(S[4]-g[4])*P;d(g[0],g[1],g[2],g[3],g[4]),d(x,R,B,D,k),d(Z,G,ae,H,de),d(x,R,B,D,k),d(w[0],w[1],w[2],w[3],w[4]),d(S[0],S[1],S[2],S[3],S[4]),d(x,R,B,D,k),d(S[0],S[1],S[2],S[3],S[4]),d(Z,G,ae,H,de)}const u=new Eo;return u.setAttribute("position",new hs(i,3)),c&&u.setAttribute("uv",new hs(r,2)),e.dispose(),u}function _l(e,t=.91){const s=e.attributes.position,o=s.count,n=Math.floor(o/3),a=new Float32Array(n*3),i=new Float32Array(n),r=new Map;for(let h=0;h<n;h++){const d=h*3,u=d+1,l=d+2,p=s.getX(d),m=s.getY(d),f=s.getZ(d),y=s.getX(u)-p,M=s.getY(u)-m,b=s.getZ(u)-f,v=s.getX(l)-p,g=s.getY(l)-m,w=s.getZ(l)-f,S=M*w-b*g,T=b*v-y*w,P=y*g-M*v,x=Math.hypot(S,T,P),R=h*3;x>1e-8?(a[R]=S/x,a[R+1]=T/x,a[R+2]=P/x,i[h]=x):(a[R]=0,a[R+1]=0,a[R+2]=1,i[h]=0);for(let B=0;B<3;B++){const D=d+B,k=`${Math.round(s.getX(D)*1e3)},${Math.round(s.getY(D)*1e3)},${Math.round(s.getZ(D)*1e3)}`;let Z=r.get(k);Z||(Z=[],r.set(k,Z)),Z.push(h)}}const c=new Float32Array(o*3);for(let h=0;h<n;h++){const d=h*3,u=a[d],l=a[d+1],p=a[d+2];for(let m=0;m<3;m++){const f=h*3+m,y=`${Math.round(s.getX(f)*1e3)},${Math.round(s.getY(f)*1e3)},${Math.round(s.getZ(f)*1e3)}`,M=r.get(y);let b=0,v=0,g=0;if(M)for(let T=0;T<M.length;T++){const P=M[T],x=P*3,R=a[x],B=a[x+1],D=a[x+2];if(u*R+l*B+p*D>=t){const k=i[P];b+=R*k,v+=B*k,g+=D*k}}const w=Math.hypot(b,v,g),S=f*3;w>1e-8?(c[S]=b/w,c[S+1]=v/w,c[S+2]=g/w):(c[S]=u,c[S+1]=l,c[S+2]=p)}}e.setAttribute("normal",new ct(c,3))}function ma(e,t=.45){const s=e.attributes.position,o=e.attributes.normal;if(!s||!o)return;let n=e.attributes.uv;(!n||n.count!==s.count)&&(n=new ct(new Float32Array(s.count*2),2),e.setAttribute("uv",n));for(let a=0;a<s.count;a++){const i=s.getX(a),r=s.getY(a),c=s.getZ(a),h=o.getX(a),d=o.getZ(a),u=(Math.abs(h)>Math.abs(d)?c:i)*t,l=r*t;n.setXY(a,u,l)}n.needsUpdate=!0}function Dl(e){const t=[...la,...On.slice(1,On.length-1)],s=e===1?t:t.slice().reverse().map(([n,a])=>[-n,a]),o=new Rt;o.moveTo(s[0][0],s[0][1]);for(let n=1;n<s.length;n++)o.lineTo(s[n][0],s[n][1]);return o.closePath(),o}function Ua(e){const t=Dl(e),s=new et(t,{depth:ia,bevelEnabled:!0,bevelThickness:Br,bevelSize:Nl,bevelSegments:3,curveSegments:8});s.translate(0,0,-ia*.5),s.computeBoundingBox();let o=1;if(s.boundingBox){const i=s.boundingBox.max.y-s.boundingBox.min.y;i>0&&(o=Fl/i,s.scale(1,o,1))}let n=s;n=bn(n,0,e*kn);for(let i=0;i<Gn.length;i++){const r=Gn[i];n=bn(n,1,r-zn),n=bn(n,1,r),n=bn(n,1,r+zn)}const a=n.attributes.position;for(let i=0;i<a.count;i++){const r=a.getX(i),c=a.getY(i),h=a.getZ(i),d=He(.18,.3,Math.abs(h));if(d>0){const u=h>=0?1:-1,l=_r(r,c)*d;a.setZ(i,h+u*l)}}return a.needsUpdate=!0,_l(n,.91),ma(n,.45),n.computeBoundingSphere(),{geometry:n,scaleY:o}}function Sn(e,t,s,o,n,a,i,r){const c=e.map(([l,p])=>[(l+n)*t,p*s]),h=[],d=.022;for(let l=0;l<c.length;l++){const p=c[l];if(l>0&&l<c.length-1){const m=c[l-1],f=c[l+1],y=Math.hypot(p[0]-m[0],p[1]-m[1]),M=Math.hypot(f[0]-p[0],f[1]-p[1]),b=Math.min(d,y*.28),v=Math.min(d,M*.28);y>1e-4&&h.push([p[0]-(p[0]-m[0])/y*b,p[1]-(p[1]-m[1])/y*b]),M>1e-4&&h.push([p[0]+(f[0]-p[0])/M*v,p[1]+(f[1]-p[1])/M*v])}else h.push(p)}const u=[];for(const l of[1,-1]){const p=h.map(([f,y])=>{const M=l*(kl+a+_r(f,y));return new Y(f,y,M)}),m=new ps(p,!1,"centripetal",.08);u.push(new Jo(m,i,o,r,!1))}return da(u,"shell contour tube")}function Ll(){const t=new Rt;for(let n=0;n<6;n++){const a=n/6*Math.PI*2+Math.PI/6,i=Math.cos(a)*.36,r=Math.sin(a)*.36;n===0?t.moveTo(i,r):t.lineTo(i,r)}t.closePath();const s=new et(t,{depth:2.32,bevelEnabled:!0,bevelThickness:.14,bevelSize:.065,bevelSegments:3,curveSegments:1});s.translate(0,0,-1.16),s.rotateX(Math.PI/2);const o=s;return o.computeVertexNormals(),o.computeBoundingSphere(),o}function Gl(){const e=[];for(let o=0;o<za;o++){const n=o/za*Math.PI*2,a=new Et(.01,2.1,.085);a.translate(0,0,.145),a.rotateY(n),e.push(a)}const s=da(e,"diffraction ribs");return s.computeBoundingSphere(),s}function Va(e,t,s,o){const n=e+(t-e)*.55,a=Math.min(.025,s*.32),i=[new C(e+a,-s),new C(n,-s),new C(n,-s*.62),new C(t-a,-s*.62),new C(t,-s*.62+a)],r=t+.014,c=.008;o?i.push(new C(t,-s*.24),new C(t-.032,-s*.15),new C(t-.032,s*.15),new C(t,s*.24)):i.push(new C(t,-s*.22),new C(r,-s*.22+c),new C(r,s*.22-c),new C(t,s*.22)),i.push(new C(t,s*.62-a),new C(t-a,s*.62),new C(n,s*.62),new C(n,s),new C(e+a,s),new C(e,s-a),new C(e,-s+a),new C(e+a,-s));const h=new yo(i,56);return h.computeVertexNormals(),ma(h,.45),h}function zl(e){const t=[];for(let o=0;o<Oa;o++){const n=o%6===0,a=o/Oa*Math.PI*2,i=n?.068:.042,r=n?.014:.01,c=n?.028:.022,h=new Et(r,i,c);h.translate(0,0,e-.012),h.rotateY(a),t.push(h)}const s=da(t,"ringMid notches");return s.computeBoundingSphere(),s}function Ol(){const e=new Rt;e.moveTo(-.2,-.075),e.lineTo(.16,-.075),e.lineTo(.23,-.02),e.lineTo(.23,.02),e.lineTo(.16,.075),e.lineTo(-.2,.075),e.lineTo(-.24,.032),e.lineTo(-.24,-.032),e.closePath();const t=new et(e,{depth:.022,bevelEnabled:!0,bevelThickness:.004,bevelSize:.008,bevelSegments:1,curveSegments:1});return t.translate(0,0,-.011),t.rotateX(Math.PI/2),t.computeVertexNormals(),ma(t,.65),t}function Wl(e,t,s){Ce(e,t,"glass");const o=e.onBeforeCompile;e.customProgramCacheKey=()=>Bl,e.onBeforeCompile=(n,a)=>{o.call(e,n,a),n.uniforms.uDiffTime=s,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
`)},e.needsUpdate=!0}function Ul(e){const t=new ze;t.name="MonolithAssembly";const s=new ze;s.name="MonolithPivot",t.add(s);const o=new ze;o.name="MonolithSolids",s.add(o);const n=[],a=[],i=wt[0],r=Wo({mode:i.modeA,span:2.6,noiseScale:.95,edgeWidth:.04,peelAmp:.14,swirlAmp:.09,peelBand:.18,direction:1}),c={value:0},h=Ua(1),d=Ua(-1);n.push(h.geometry,d.geometry);const u=new ie({color:3749976,emissive:new E("#131126"),emissiveIntensity:.2,metalness:.8,roughness:.3,normalMap:e.brushedNormal,normalScale:new C(.2,.2),roughnessMap:e.brushedRoughness,envMapIntensity:1.55,transparent:!1,opacity:1,depthWrite:!0});a.push(u),Ce(u,r);const l=new z(h.geometry,u);l.name="MonolithShellRight";const p=new z(d.geometry,u);p.name="MonolithShellLeft",o.add(p,l);const m=Sn(On,1,h.scaleY,.011,.004,-.006,72,8),f=Sn(On,-1,d.scaleY,.011,.004,-.006,72,8);n.push(m,f);const y=new ie({color:new E("#9B87F5"),emissive:new E("#9B87F5"),emissiveIntensity:.8,roughness:.18,metalness:.22,transparent:!1,opacity:1,depthWrite:!0});a.push(y),Ce(y,r);const M=new z(m,y);M.name="MonolithInnerWaveguideRight";const b=new z(f,y);b.name="MonolithInnerWaveguideLeft",l.add(M),p.add(b);const v=Sn(la,1,h.scaleY,.0075,.002,-.002,96,8),g=Sn(la,-1,d.scaleY,.0075,.002,-.002,96,8);n.push(v,g);const w=new ie({color:new E("#B8B4D4"),metalness:.94,roughness:.18,envMapIntensity:1.65,transparent:!1,opacity:1,depthWrite:!0});a.push(w),Ce(w,r);const S=new z(v,w);S.name="MonolithChamferRibRight";const T=new z(g,w);T.name="MonolithChamferRibLeft",l.add(S),p.add(T);const P=Ll();n.push(P);const x=new Fo({color:5324704,emissive:new E("#2a1f58"),emissiveIntensity:.32,roughness:.1,metalness:.08,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:2,transparent:!0,opacity:.74,depthWrite:!1});a.push(x),Wl(x,r,c);const R=new z(P,x);R.name="OpticalGlassCore",R.renderOrder=2,o.add(R);const B=new Kt(.025,.025,2.75,16);n.push(B);const D=new ie({color:new E("#9B87F5"),emissive:new E("#9B87F5"),emissiveIntensity:1,roughness:.15,metalness:.1,transparent:!1,opacity:1,depthWrite:!0});a.push(D),Ce(D,r);const k=new z(B,D);k.name="OpticalCoreFilament",k.renderOrder=1,R.add(k);const Z=Gl();n.push(Z);const G=new ie({color:new E("#7C69DB"),emissive:new E("#6E56CF"),emissiveIntensity:.42,metalness:.86,roughness:.2,envMapIntensity:1.5,transparent:!1,opacity:1,depthWrite:!0});a.push(G),Ce(G,r);const ae=new z(Z,G);ae.name="OpticalDiffractionRibs",ae.renderOrder=1,R.add(ae);const H=Va(.45,.62,.11,!1),de=Va(.49,.74,.15,!0),V=zl(.74);n.push(H,de,V);const Se=new ie({color:new E("#2b2844"),metalness:.86,roughness:.26,normalMap:e.brushedNormal,normalScale:new C(.12,.12),roughnessMap:e.brushedRoughness,envMapIntensity:1.35,transparent:!1,opacity:1,depthWrite:!0});a.push(Se),Ce(Se,r);function ce(A,K,Ne){const Ee=new z(K,Se);return Ee.name=A,Ee.position.y=Ne,o.add(Ee),Ee}const me=ce("CalibrationRingTop",H,.76),N=ce("CalibrationRingMid",de,0),ee=ce("CalibrationRingBottom",H,-.76),Q=new z(V,w);Q.name="CalibrationRingMidNotches",N.add(Q);const ge=Ol();n.push(ge);const L=new Fo({color:16777215,metalness:.85,roughness:.18,emissive:new E("#6E56CF"),emissiveIntensity:.08,clearcoat:1,clearcoatRoughness:.14,normalMap:e.brushedNormal,normalScale:new C(.08,.08),roughnessMap:e.brushedRoughness,envMapIntensity:1.65,transparent:!1,opacity:1,depthWrite:!0});a.push(L),Ce(L,r);const $=new yt(ge,L,go);$.name="SignalLamellae",$.instanceMatrix.setUsage(co),o.add($);const he=new Float32Array(go),ue=new Float32Array(go),pe=new Float32Array(go),W=new Float32Array(go),q=new Float32Array(go),Me=new Float32Array(go),Re=new Float32Array(go),Te=new E("#2B2848"),Ye=new E("#9B87F5");for(let A=0;A<go;A++){const K=A/(go-1)-.5,Ne=A/go*Math.PI*2+.35;he[A]=K,ue[A]=Math.cos(Ne),pe[A]=Math.sin(Ne),W[A]=K*1.64,q[A]=K*2.42,Me[A]=-Ne+Math.PI*.5,Re[A]=K*.32,$.setColorAt(A,A%2===1?Ye:Te)}$.instanceColor&&($.instanceColor.needsUpdate=!0);const qe=new Zo,Oe=new Y;let nt=Number.NaN,Ie=Number.NaN,le=Number.NaN,xe=null;function Ze(A,K,Ne,Ee){const oe=ke(A);if(oe>=.265){t.visible=!1;return}t.visible=!0;const O=qt(.085,.17,oe);Ee?(t.position.set(0,.92+.14*O,0),t.scale.setScalar(.72-.18*O),xe=!0):xe!==!1&&(t.position.set(0,.06,0),t.scale.setScalar(.9),xe=!1);const We=ke((oe-i.pStart)/(i.pEnd-i.pStart)),F=bo(We).dissolveA;r.uMorphAmount.value=F,r.uMorphMode.value=i.modeA,r.uMorphDirection.value=1,t.parent?(t.updateWorldMatrix(!0,!1),t.getWorldPosition(Oe)):Oe.copy(t.position),r.uMorphCenter.value.copy(Oe),c.value=K;const fe=1-He(.14,.2,oe);s.position.y=Math.sin(K*.85)*.055*fe;const ve=vs(oe),Pe=(Ne.active?1:.35)*ve,Ue=1-.55*O,st=Ne.smoothX*.22*Pe*Ue,Ae=Ne.smoothY*.14*Pe*Ue,ye=(.24+.35*He(0,.11,oe))*(1-O)+Math.PI*O;s.rotation.y=ye+st+Math.sin(K*.42)*.04*(1-O)*fe,s.rotation.x=Ae+Math.cos(K*.38)*.025*(1-O)*fe,y.emissiveIntensity=.8+.55*O;const De=.015+1.265*O,J=-.18*O;if(p.position.set(-De,0,J),p.rotation.z=.08*O,l.position.set(De,0,J),l.rotation.z=-.08*O,R.position.set(0,.06*O,.22*O),R.rotation.y=-.45*O+K*.12,me.position.y=.76+.58*O,me.scale.setScalar(1+.14*O),me.rotation.set(.22*O,K*.18,-.14*O),N.position.y=0,N.scale.setScalar(1+.2*O),N.rotation.set(-.18*O,-K*.14,.16*O),ee.position.y=-.76-.58*O,ee.scale.setScalar(1+.14*O),ee.rotation.set(.22*O,K*.16,.14*O),Math.abs(K-nt)>=1e-5||Math.abs(O-Ie)>=1e-5||Math.abs(fe-le)>=1e-5){const Xe=.78*O,Ge=1+.2*O,bt=.014*(1-O*.5)*fe,Tt=K*1.4,Nt=K*.7,Be=.1*O,be=.26*O;for(let Le=0;Le<go;Le++){const pt=ue[Le],je=pe[Le],dt=W[Le],mt=Math.sin(Tt+Le*.45)*bt;qe.position.set(pt*Xe,dt+(q[Le]-dt)*O+mt,je*Xe);const Gt=Re[Le]+Math.sin(Nt+Le*.25)*.04*fe;qe.rotation.set(.18+Be*pt,Gt+(Me[Le]-Gt)*O,be*je),qe.scale.set(Ge,1,Ge),qe.updateMatrix(),$.setMatrixAt(Le,qe.matrix)}$.instanceMatrix.needsUpdate=!0,nt=K,Ie=O,le=fe}}function ot(){for(const A of n)A.dispose();for(const A of a)A.dispose()}return{group:t,update:Ze,dispose:ot}}const Bt=1.75,xt=1.55,It=240,At=210,ho=It+1,Uo=ho*(At+1),on=.78,sn=-1.12;function Dr(e){let t=e;return()=>{t=t+1831565813|0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function Tn(e,t){let s=Math.imul(e,374761393)+Math.imul(t,668265263);return s=Math.imul(s^s>>>13,1274126177),((s^s>>>16)>>>0)/4294967296}function Pn(e,t){const s=Math.floor(e),o=Math.floor(t);let n=e-s,a=t-o;n=n*n*n*(n*(n*6-15)+10),a=a*a*a*(a*(a*6-15)+10);const i=Tn(s,o),r=Tn(s+1,o),c=Tn(s,o+1),h=Tn(s+1,o+1);return(i+(r-i)*n+(c-i)*a+(i-r-c+h)*n*a)*2-1}function hn(e,t){let s=e.slice(),o=new Float32Array(Uo);const n=1/(t*2+1);for(let a=0;a<2;a++)for(const[i,r,c,h]of[[At+1,ho,1,ho],[ho,At+1,ho,1]]){const d=r-1;for(let u=0;u<i;u++){const l=u*h;let p=0;for(let m=-t;m<=t;m++)p+=s[l+Math.min(d,Math.max(0,m))*c];for(let m=0;m<r;m++)o[l+m*c]=p*n,p+=s[l+Math.min(d,m+t+1)*c]-s[l+Math.max(0,m-t)*c]}[s,o]=[o,s]}return s}function Vl(){const e=Dr(20417),t=()=>(e()+e()+e()-1.5)*1.15,s=new Float32Array(Uo),o=3.2,n=(a,i,r,c)=>{const h=c*3,d=e()*Math.PI,u=Math.cos(d),l=Math.sin(d),p=1+e()*.55,m=e()*Math.PI*2,f=.1+e()*.16,y=2.3+e()*.5,M=Math.max(0,Math.ceil((a-h+Bt)/(2*Bt)*It)),b=Math.min(It,Math.floor((a+h+Bt)/(2*Bt)*It)),v=Math.max(0,Math.ceil((i-h+xt)/(2*xt)*At)),g=Math.min(At,Math.floor((i+h+xt)/(2*xt)*At));for(let w=v;w<=g;w++){const S=w/At*2*xt-xt-i;for(let T=M;T<=b;T++){const P=T/It*2*Bt-Bt-a,x=(P*u+S*l)/p,R=-P*l+S*u,B=Math.atan2(R,x),D=Math.sqrt(x*x+R*R)/c*(1+f*Math.sin(3*B+m)+f*.6*Math.sin(2*B-m));if(D>3)continue;const k=r*Math.max(0,Math.exp(-.62*Math.pow(D,y))-.02);k<=0||(s[w*ho+T]+=Math.pow(k,o))}}};for(let a=0;a<74;a++){const i=e(),r=.31*(.5+Math.sin(i*Math.PI)*.8),c=Math.pow(e(),1.7);n(-1.12+i*1.95+t()*r*.7,-.02+i*.72+Math.sin(i*5)*.09+t()*r,.035+c*.165,.045+c*.062+e()*.02)}for(let a=0;a<17;a++){const i=Math.pow(e(),1.5);n(-.58+t()*.42,-1.02+t()*.17,.03+i*.12,.05+i*.06)}for(let a=0;a<30;a++)n((e()*2-1)*1.55,(e()*2-1)*1.35,.015+e()*e()*.07,.035+e()*.03);for(let a=0;a<Uo;a++)s[a]=Math.pow(s[a],1/o);return hn(s,2)}function Hl(e){const t=hn(e,3),s=hn(e,9),o=new Float32Array(Uo);for(let n=0;n<Uo;n++){const a=Math.max(0,t[n]-e[n])*26+Math.max(0,s[n]-e[n])*11;o[n]=1/(1+a)}return o}function Yl(){const e=Vl(),t=hn(e,5),s=hn(e,11),o=Array.from({length:7},()=>new Float32Array(Uo));for(let n=0;n<=At;n++){const a=n/At*2*xt-xt;for(let i=0;i<=It;i++){const r=i/It*2*Bt-Bt,c=n*ho+i,h=r/Bt,d=a/xt,u=Pn(r*.9+3.1,a*.9+7.7),l=Pn(r*2.1+11.3,a*2.3+1.9),p=Pn(r*5.2+5.9,a*6.1+4.2),m=Pn(r*13+1.3,a*15+9.4),f=-.2+.1*h*h+.07*d*d+.05*h*Math.max(0,h)*(1-d)+.02*u+.006*l,y=r-.16,M=a+.32,b=y*y+M*M,v=Math.exp(-b/.072),g=Math.exp(-b/.34),w=Math.exp(-Math.pow(Math.sqrt(b)-.62,2)/.09),S=f+.052+.002*m+e[c],T=f+.052+.158+.03*g+.42*t[c]+.006*p+.0025*m,P=S+.05,x=T-P,R=.5*(T+P+Math.sqrt(x*x+9e-4)),D=f+.21+.108*(1-.72*v)+.03*g+.2*s[c]+.008*l+.003*p-R-.03,k=R+.03+.5*(D+Math.sqrt(D*D+6e-4)),Z=k+.185*(1-.6*g*.35-.8*v)+.03*w+.012*l-.1*s[c],G=Z+(.052+.018*h)*(1-.88*v)+.014*u*(1-v)+.002*p;o[5][c]=f,o[4][c]=S,o[3][c]=R,o[2][c]=k,o[1][c]=Z,o[0][c]=Math.max(G,Z+.008),o[6][c]=f-.36-.05*l-.018*p-.03*u}}return{surfaces:o,drusen:e,occlusion:o.slice(0,6).map(Hl)}}const Fn=64;function Xl(){const e=Fn,t=Dr(77),s=new Uint8Array(e*e*e*4),o=new Float32Array(e*e*e);for(let g=0;g<o.length;g++)o[g]=t();const n=g=>Float32Array.from({length:g**3},t),a=8,i=16,r=n(a),c=n(i),h=g=>{const w=new Int32Array(e),S=new Int32Array(e),T=new Float32Array(e);for(let P=0;P<e;P++){const x=P/e*g;w[P]=Math.floor(x),S[P]=(w[P]+1)%g;const R=x-w[P];T[P]=R*R*(3-2*R)}return{a:w,b:S,f:T}},d=h(a),u=h(i),l=(g,w,S,T,P,x)=>{const R=S.f[T],B=S.f[P],D=S.f[x],k=(ae,H)=>{const de=(H*w+ae)*w;return g[de+S.a[T]]*(1-R)+g[de+S.b[T]]*R},Z=k(S.a[P],S.a[x])*(1-B)+k(S.b[P],S.a[x])*B,G=k(S.a[P],S.b[x])*(1-B)+k(S.b[P],S.b[x])*B;return Z*(1-D)+G*D},p=6,m=e/p,f=n(p),y=n(p),M=n(p),b=n(p),v=g=>(g+e)%e;for(let g=0,w=0;g<e;g++){const S=Math.floor(g/m);for(let T=0;T<e;T++){const P=Math.floor(T/m);for(let x=0;x<e;x++,w++){const R=Math.floor(x/m);let B=9;for(let k=-1;k<=1;k++){const Z=(S+k+p)%p;for(let G=-1;G<=1;G++){const ae=(P+G+p)%p;for(let H=-1;H<=1;H++){const de=(R+H+p)%p,V=(Z*p+ae)*p+de,Se=(R+H+f[V])*m-x,ce=(P+G+y[V])*m-T,me=(S+k+M[V])*m-g,N=(Se*Se+ce*ce+me*me)/(.35+.9*b[V]);N<B*m*m&&(B=N/(m*m))}}}const D=w*4;s[D]=o[w]*255,s[D+1]=(l(r,a,d,x,T,g)*.68+l(c,i,u,x,T,g)*.32)*255,s[D+2]=Math.min(1,Math.sqrt(B))*255,s[D+3]=(o[w]*.4+(o[v(x+1)+(T+g*e)*e]+o[v(x-1)+(T+g*e)*e])*.18+(o[x+(v(T+1)+g*e)*e]+o[x+(v(T-1)+g*e)*e])*.12)*255}}}return s}const xo=e=>e.toFixed(5),Qn=[{name:"ILM / RNFL",color:"#6E4256"},{name:"GCL + IPL",color:"#3E8290"},{name:"INL / OPL",color:"#6E68A8"},{name:"ONL / IS-OS",color:"#5B1C9E"},{name:"RPE",color:"#453A9C"},{name:"Choroid / BG",color:"#4C5A59"}],Ha=e=>`mat3(${e.elements.map(t=>t.toFixed(6)).join(", ")})`,ql=new Ln().set(.59719,.35458,.04823,.076,.90834,.01566,.0284,.13383,.83777),$l=new Ln().set(1.60475,-.53108,-.07367,-.10208,1.10813,-.00605,-.00327,-.07276,1.07602),Zl=`
  vec3 display(vec3 c) {
    vec3 o = clamp(${Ha($l.clone().invert())} * min(c, 0.92), 0.0, 0.94);
    vec3 a = 1.0 - 0.983729 * o;
    vec3 b = 0.0245786 - 0.432951 * o;
    vec3 v = (-b + sqrt(b * b + 4.0 * a * (0.238081 * o + 0.000090537))) / (2.0 * a);
    return max(${Ha(ql.clone().invert())} * v, 0.0) * ${(.6/1.12).toFixed(6)};
  }
`,jl=`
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
`,Ql=`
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
  ${un}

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

  ${Zl}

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

    vec2 uv = (vec2((vP.x + ${xo(Bt)}) * ${xo(It/(2*Bt))}, (vP.z + ${xo(xt)}) * ${xo(At/(2*xt))}) + 0.5) / vec2(${xo(It+1)}, ${xo(At+1)});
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
      float edge = smoothstep(0.0, 0.05, ${xo(on)} - vP.y) * smoothstep(0.0, 0.35, vP.y - ${xo(sn)});
      alpha *= edge * (inside > 0.5 ? 1.0 : uHaze * (1.0 - smoothstep(0.3, 0.6, wash)));

      #ifdef SECTION
        // The moving scan plane: a thin frame, and light where it cuts tissue.
        float ex = ${xo(Bt)} - abs(vP.x);
        float ey = min(${xo(on)} - vP.y, vP.y - ${xo(sn)});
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
`;function Hs(e,t,s,o={}){return new Ct({name:`Retina_${e}`,defines:{[e]:1},uniforms:{...s,...t,uIndex:{value:0},uFade:{value:1},uCore:{value:1},...o},vertexShader:`uniform float uScan;
${jl}`,fragmentShader:`uniform float uScan;
${Ql}`,transparent:!0,side:Ns,depthWrite:e==="SLAB"})}const Ys=wt[1],Xs=wt[2],Kl=.34,Jl=.53,Ya=.392,e0=.478,Xa=25,qs=4,t0=[0,1.05,.69,.36,0,0],ns=[.08,.24],Xo=[.26,.35],qa=[0,.35,.365,.38,0,0],$a=[Xo[1],.58,.65,.72,9,Xo[1]],o0=.06,s0=.22,n0=[{t:0,yaw:.84,pitch:.18,scale:.84,x:.92,y:.4},{t:.16,yaw:.72,pitch:.24,scale:.84,x:.92,y:.4},{t:.26,yaw:.55,pitch:.31,scale:.84,x:.92,y:.42},{t:.36,yaw:.5,pitch:.32,scale:.82,x:.86,y:.34},{t:.48,yaw:.48,pitch:.31,scale:.82,x:.74,y:.06},{t:.6,yaw:.48,pitch:.32,scale:.82,x:.72,y:.08},{t:.74,yaw:.48,pitch:.35,scale:.88,x:.66,y:.36},{t:.88,yaw:.5,pitch:.36,scale:1,x:.6,y:.56},{t:1,yaw:.52,pitch:.36,scale:1.06,x:.62,y:.64}],a0=[{t:0,yaw:.84,pitch:.18,scale:.5,x:0,y:.76},{t:.16,yaw:.72,pitch:.24,scale:.5,x:0,y:.76},{t:.26,yaw:.55,pitch:.31,scale:.5,x:0,y:.8},{t:.36,yaw:.5,pitch:.33,scale:.47,x:-.08,y:.76},{t:.48,yaw:.48,pitch:.33,scale:.4,x:-.35,y:.52},{t:.6,yaw:.48,pitch:.35,scale:.4,x:-.35,y:.54},{t:.74,yaw:.48,pitch:.38,scale:.45,x:-.32,y:.7},{t:.88,yaw:.5,pitch:.4,scale:.53,x:0,y:.78},{t:1,yaw:.52,pitch:.4,scale:.55,x:0,y:.8}],r0=["yaw","pitch","scale","x","y"];function i0(e,t,s){let o=0;for(;o<e.length-2&&t>e[o+1].t;)o++;const n=e[o],a=e[o+1],i=e[Math.max(0,o-1)],r=e[Math.min(e.length-1,o+2)],c=a.t-n.t,h=ke((t-n.t)/c),d=h*h,u=d*h;for(const l of r0){const p=i===n?0:(a[l]-i[l])/(a.t-i.t)*c,m=r===a?0:(r[l]-n[l])/(r.t-n.t)*c;s[l]=n[l]*(2*u-3*d+1)+p*(u-2*d+h)+a[l]*(3*d-2*u)+m*(u-d)}}class Js{constructor(){te(this,"position",[]);te(this,"normal",[]);te(this,"index",[])}add(t,s,o,n,a,i){const r=t==="x"?It:At;let c=-1;for(let h=0;h<=r;h+=n){const d=t==="x"?h:s,u=t==="x"?s:h,l=u*ho+d,p=d/It*2*Bt-Bt,m=u/At*2*xt-xt,f=this.position.length/3,y=a(l,p,m);this.position.push(p,y,m,p,Math.max(y,i(l,p,m)),m);for(let M=0;M<2;M++)this.normal.push(t==="x"?0:o,0,t==="x"?o:0);c>=0&&((t==="x"?o>0:o<0)?this.index.push(c,f,c+1,c+1,f,f+1):this.index.push(c,c+1,f,f,c+1,f+1)),c=f}}build(){const t=new Eo;return t.setAttribute("position",new hs(this.position,3)),t.setAttribute("normal",new hs(this.normal,3)),t.setIndex(this.index),t}}function l0(e,t,s,o){const n=It/o+1,a=At/o+1,i=new Js,r=g=>t[g],c=g=>e[g];i.add("x",At,1,o,r,c),i.add("x",0,-1,o,r,c),i.add("z",0,-1,o,r,c),i.add("z",It,1,o,r,c);const h=i.position.length/3,d=n*a+h,u=new Float32Array(d*3),l=new Float32Array(d*3),p=new Float32Array(d*3),m=new Uint32Array((n-1)*(a-1)*6+i.index.length),f=2*Bt/It,y=2*xt/At;let M=0;for(let g=0;g<=At;g+=o)for(let w=0;w<=It;w+=o,M++){const S=g*ho+w,T=Math.max(0,w-o),P=Math.min(It,w+o),x=Math.max(0,g-o),R=Math.min(At,g+o),B=(e[g*ho+P]-e[g*ho+T])/((P-T)*f),D=(e[R*ho+w]-e[x*ho+w])/((R-x)*y),k=1/Math.hypot(B,1,D);u[M*3]=w*f-Bt,u[M*3+1]=e[S],u[M*3+2]=g*y-xt,l[M*3]=-B*k,l[M*3+1]=k,l[M*3+2]=-D*k,p[M*3]=s[S],p[M*3+1]=1,p[M*3+2]=1}u.set(i.position,M*3),l.set(i.normal,M*3);let b=0;for(let g=0;g<a-1;g++)for(let w=0;w<n-1;w++){const S=g*n+w;m[b++]=S,m[b++]=S+n,m[b++]=S+1,m[b++]=S+1,m[b++]=S+n,m[b++]=S+n+1}for(const g of i.index)m[b++]=g+M;const v=new Eo;return v.setAttribute("position",new ct(u,3)),v.setAttribute("normal",new ct(l,3)),v.setAttribute("aBake",new ct(p,3)),v.setIndex(new ct(m,1)),v}function Za(e){const t=new Uint16Array(Uo*4);for(let o=0;o<4;o++){const n=e[o];for(let a=0;a<Uo;a++)t[a*4+o]=hi.toHalfFloat(n[a])}const s=new Tr(t,It+1,At+1,Pr,Rs);return s.minFilter=es,s.magFilter=es,s.needsUpdate=!0,s}function c0(e,t){const s=document.createElement("canvas");s.width=512,s.height=64;const o=new us(s);o.colorSpace=ms;const n=new ui({map:o,transparent:!0,depthTest:!1,depthWrite:!1,opacity:0,fog:!1,sizeAttenuation:!1}),a=new pi(n);a.center.set(0,.5),a.renderOrder=20,a.userData.skipMorphSample=!0;const i=()=>{const r=s.getContext("2d");r&&(r.clearRect(0,0,512,64),r.strokeStyle=t,r.lineWidth=3,r.beginPath(),r.moveTo(4,32),r.lineTo(56,32),r.stroke(),r.font="500 30px 'JetBrains Mono', ui-monospace, Menlo, monospace",r.textBaseline="middle",r.fillStyle="#D9D5EC",r.fillText(e,74,34),o.needsUpdate=!0)};return i(),{sprite:a,draw:i,dispose:()=>{o.dispose(),n.dispose()}}}function h0(e,t={}){const s=performance.now(),o=t.morph!==!1;let n=t.labels!==!1;const a=window.innerWidth<768||window.matchMedia("(pointer: coarse)").matches,i=Yl(),r=i.surfaces,c=Za([r[0],r[1],r[2],r[3]]),h=Za([r[4],r[5],r[6],i.drusen]),d=new ci(Xl(),Fn,Fn,Fn);d.wrapS=d.wrapT=d.wrapR=ds,d.minFilter=Wn,d.magFilter=es,d.generateMipmaps=!0,d.needsUpdate=!0;const u=new ze;u.name="OctVolumeAssembly";const l=new ze;l.name="OctVolumeRoot",u.add(l);const p=Wo({mode:Ys.modeB,span:2.65,noiseScale:.95,edgeWidth:.04,direction:-1}),m={uH0:{value:c},uH1:{value:h},uNoise:{value:d},uLabel:{value:Qn.map(L=>new E(L.color))},uScan:{value:xt},uWash:{value:0},uHaze:{value:1},uBeam:{value:1}},f=[],y=[],M=(L,$,he,ue,pe)=>{const W=new z($,he);return W.name=L,W.renderOrder=ue,W.frustumCulled=!1,pe>0?W.userData.morphSampleWeight=pe:W.userData.skipMorphSample=!0,f.push($),y.push(he),l.add(W),W},b=Qn.map((L,$)=>{const he=$===qs?a?2:1:a?3:2,ue=l0(r[$],r[$+1],i.occlusion[$],he),pe=Hs("SLAB",m,p,{uIndex:{value:$}});return M(`oct_layer_${L.name}`,ue,pe,2+$,$===qs?3:1)}),v=new Js,g=new Js,w=()=>on,S=()=>sn,T=L=>r[0][L],P=L=>r[6][L];v.add("x",0,-1,6,T,w),v.add("z",0,-1,6,T,w),v.add("z",It,1,6,T,w),g.add("z",0,-1,6,S,P),g.add("z",It,1,6,S,P);const x=Hs("WALL",m,p),R=M("oct_vitreous",v.build(),x,1,0),B=M("oct_signal_tail",g.build(),x,9,0),D=new wo(2*Bt,on-sn);D.translate(0,(on+sn)/2,0);const k=Hs("SECTION",m,p),Z=M("oct_scan_plane",D,k,10,0),G=new Js,ae=new Js;for(let L=0;L<Xa;L++){const $=Math.round(L/(Xa-1)*At);ae.add("x",$,1,4,T,w),ae.add("x",$,1,4,S,P),G.add("x",$,1,4,P,T)}const H=Hs("SLICE",m,p);H.depthWrite=!0;const de=Hs("SLICE",m,p),V=M("oct_sparse_slices",G.build(),H,11,3),Se=M("oct_sparse_haze",ae.build(),de,12,0),ce=Qn.map(L=>c0(L.name,L.color));for(const L of ce)u.add(L.sprite);let me=!1;document.fonts&&document.fonts.load("500 30px 'JetBrains Mono'").then(()=>{if(!me)for(const L of ce)L.draw()});const N={t:0,yaw:0,pitch:0,scale:1,x:0,y:0},ee=new Y,Q=performance.now()-s;function ge(L,$,he,ue){if(u.visible=L>=Kl&&L<=Jl,!u.visible)return;let pe=0;if(o)if(L<Xs.pStart){const le=ke((L-Ys.pStart)/(Ys.pEnd-Ys.pStart));pe=1-bo(le).assembleB,p.uMorphMode.value=Ys.modeB}else{const le=ke((L-Xs.pStart)/(Xs.pEnd-Xs.pStart));pe=bo(le).dissolveA,p.uMorphMode.value=Xs.modeA}p.uMorphAmount.value=pe;const W=pe<.999,q=ke((L-Ya)/(e0-Ya)),Me=ke((q-ns[0])/(ns[1]-ns[0])),Re=He(0,1,Me)*.4+Me*.6,Te=Re>0,Ye=Re>=1,qe=-xt+2*xt*Re;m.uScan.value=Ye?xt+8e-4:qe,m.uBeam.value=He(ns[0]-.03,ns[0],q)*(1-He(ns[1]-.005,ns[1]+.02,q));const Oe=ke((q-Xo[0])/(Xo[1]-Xo[0]));if(m.uWash.value=He(0,1,Oe)*.75+Oe*.25,m.uHaze.value=1-He(Xo[0]+.01,Xo[1],q),i0(ue?a0:n0,q,N),!ue){const le=ke((1.6-window.innerWidth/window.innerHeight)/.27);N.scale*=1-.24*le,N.x-=.16*le,N.y+=.16*le}const nt=vs(L);u.scale.setScalar(N.scale),u.position.set(N.x,N.y,0),l.rotation.set(N.pitch-he.smoothY*.07*nt,N.yaw+he.smoothX*.12*nt,0),p.uMorphCenter.value.copy(u.position);for(let le=0;le<b.length;le++){const xe=le>=1&&le<=qs,Ze=le===qs||!xe?0:He(qa[le],qa[le]+.12,q),ot=xe?ke((q-$a[le])/o0):0,A=b[le].material;b[le].visible=W&&Te&&(xe?ot<1:q<$a[le]),b[le].position.y=t0[le]*Ze+s0*ot*ot,b[le].renderOrder=ot>0?15:2+le,A.depthWrite=ot===0,A.uniforms.uFade.value=1-He(0,1,ot);const Ne=n&&W&&xe?He(.45,.49,q)*(le===qs?1-He(.84,.88,q):1-He(0,.5,ot)):0,{sprite:Ee}=ce[le];if(Ee.visible=Ne>.01,Ee.visible){const oe=Uo-1;ee.set(Bt,(r[le][oe]+r[le+1][oe])*.5+b[le].position.y,xt),ee.applyEuler(l.rotation),Ee.position.copy(ee),Ee.material.opacity=Ne*.9;const O=ue?.19:.2;Ee.scale.set(O/N.scale,O/8/N.scale,1)}}const Ie=W&&m.uHaze.value>.005;R.visible=Ie&&Te,B.visible=Ie&&Te,Z.visible=Ie&&Te,k.uniforms.uCore.value=q<Xo[0]?1:0,V.visible=W&&!Ye,Se.visible=W&&!Ye}return{group:u,update:ge,buildMs:Q,setLabelsVisible(L){n=L},dispose(){me=!0;for(const L of f)L.dispose();for(const L of new Set(y))L.dispose();for(const L of ce)L.dispose();c.dispose(),h.dispose(),d.dispose()}}}const Go=Math.PI*2,Io=3,Kn=36,Jn=18,Ms=6,ja=28,Qa=6,Ka=.013,Xt=1.32,xn=.68,nn=[1.24,1.58,2.2],Lr=[[.42,0,.28],[-.58,1.05,-.34],[.26,-.85,.68]],Ja=[.58,-.41,.29],An=88,an=[0,Go/3,2*Go/3],u0=.34,er=.24,tr=-.14,p0="onlychuds-crystal-fresnel-morph-v1";function d0(e){const t=e.index?e.toNonIndexed():e.clone();t.getAttribute("normal")||t.computeVertexNormals();const s=t.getAttribute("position");t.getAttribute("uv")||t.setAttribute("uv",new ct(new Float32Array(s.count*2),2));for(const o of Object.keys(t.attributes))o!=="position"&&o!=="normal"&&o!=="uv"&&t.deleteAttribute(o);return e.dispose(),t}function fa(e){const t=e.map(o=>d0(o)),s=Mo(t,!1);for(const o of t)o.dispose();if(!s)throw new Error("OnlyChudsCoreAssembly: mergeGeometries returned null");return s}function m0(e){const t=[new Y(e,0,0),new Y(-e,0,0),new Y(0,e,0),new Y(0,-e,0),new Y(0,0,e),new Y(0,0,-e)],s=[[2,0],[2,1],[2,4],[2,5],[3,0],[3,1],[3,4],[3,5],[0,4],[4,1],[1,5],[5,0]],o=new Y(0,1,0),n=new Y,a=new Y,i=new Bs,r=[];for(let h=0;h<s.length;h++){const[d,u]=s[h],l=t[d],p=t[u];n.subVectors(p,l);const m=n.length();n.normalize(),a.addVectors(l,p).multiplyScalar(.5),i.setFromUnitVectors(o,n);const f=new Kt(.022,.022,m*.94,6,1,!1);f.applyQuaternion(i),f.translate(a.x,a.y,a.z),r.push(f)}const c=[new C(.002,-.022),new C(.068,-.022),new C(.074,-.008),new C(.056,.022),new C(.036,.038),new C(.002,.038)];for(let h=0;h<t.length;h++){const d=t[h];n.copy(d).normalize(),i.setFromUnitVectors(o,n);const u=new yo(c,6);u.applyQuaternion(i),u.translate(d.x,d.y,d.z),r.push(u)}return fa(r)}function f0(){const e=new Rt;e.moveTo(-.56,.14),e.lineTo(-.34,.19),e.lineTo(-.18,.08),e.lineTo(.18,.08),e.lineTo(.34,.19),e.lineTo(.56,.14),e.lineTo(.5,-.06),e.lineTo(.24,-.18),e.lineTo(0,-.21),e.lineTo(-.24,-.18),e.lineTo(-.5,-.06),e.closePath();const t={depth:.56,bevelEnabled:!0,bevelThickness:.05,bevelSize:.03,bevelSegments:2,curveSegments:1},s=new et(e,t);return s.center(),s.rotateX(-Math.PI*.5),s.computeVertexNormals(),s}function v0(){const e=[],t=new Rt;t.moveTo(-.075,-.235),t.lineTo(.075,-.235),t.lineTo(.058,.245),t.lineTo(-.058,.245),t.closePath();const s=new et(t,{depth:.66,bevelEnabled:!0,bevelThickness:.015,bevelSize:.012,bevelSegments:1});s.center(),s.rotateX(-Math.PI*.5),s.translate(0,0,.04),e.push(s);for(const o of[-1,1]){const n=new Et(.11,.14,.34);n.translate(o*.33,0,.01),e.push(n);const a=new Et(.24,.045,.24);a.rotateZ(o*-.18),a.translate(o*.21,.31,.03),e.push(a);const i=new Et(.24,.045,.24);i.rotateZ(o*.18),i.translate(o*.21,-.31,.03),e.push(i)}return fa(e)}function g0(){const e=new Dn(.135,0);return e.scale(.88,1.48,.72),e.translate(0,0,-.095),e.computeVertexNormals(),e}function M0(){const e=[new C(1.86,-.038),new C(1.885,-.056),new C(2.035,-.056),new C(2.06,-.034),new C(2.06,-.012),new C(2.035,-.008),new C(2.035,.008),new C(2.06,.012),new C(2.06,.034),new C(2.035,.056),new C(1.885,.056),new C(1.86,.038),new C(1.86,-.038)],t=104*Math.PI/180,s=16*Math.PI/180,o=[];for(let n=0;n<3;n++){const a=n*(Go/3)+s*.5,i=new yo(e,28,a,t);o.push(i)}return fa(o)}function y0(){const e=new Rt;e.moveTo(-.011,-.058),e.lineTo(.011,-.058),e.lineTo(.016,.035),e.lineTo(0,.068),e.lineTo(-.016,.035),e.closePath();const t=new et(e,{depth:.044,bevelEnabled:!0,bevelThickness:.006,bevelSize:.004,bevelSegments:1});return t.center(),t.rotateX(-Math.PI*.5),t.computeVertexNormals(),t}function w0(){const e=[];for(let s=0;s<Io;s++){const o=(s+1)%Io,n=an[s],a=an[o],i=n+Math.PI/3,r=new Y(Math.sin(n)*Xt,0,Math.cos(n)*Xt),c=new Y(Math.sin(a)*Xt,0,Math.cos(a)*Xt),h=s===1?-.34:.34,d=new Y(Math.sin(n+.65)*(Xt*1.12),h*.72,Math.cos(n+.65)*(Xt*1.12)),u=new Y(Math.sin(i+.4)*(Xt*1.12),h*.72,Math.cos(i+.4)*(Xt*1.12)),l=new ps([r,d,u,c]),p=new Jo(l,ja,Ka,Qa,!1),m=p.toNonIndexed();p.dispose();const f=m.getAttribute("position").count,y=new Float32Array(f);y.fill(s),m.setAttribute("aArcId",new ct(y,1)),e.push(m)}for(let s=0;s<Io;s++){const o=an[s],n=Math.sin(o),a=Math.cos(o),i=new Y(n*Xt,0,a*Xt),r=new Y(n*(Xt*.76),.14*(s-1),a*(Xt*.76)),c=new Y(n*(xn*1.06),.05*(s-1),a*(xn*1.06)),h=new Y(n*xn,0,a*xn),d=new ps([i,r,c,h]),u=new Jo(d,ja,Ka,Qa,!1),l=u.toNonIndexed();u.dispose();const p=l.getAttribute("position").count,m=new Float32Array(p);m.fill(3+s),l.setAttribute("aArcId",new ct(m,1)),e.push(l)}const t=Mo(e,!1);for(const s of e)s.dispose();if(!t)throw new Error("OnlyChudsCoreAssembly: signal arcs mergeGeometries failed");return t}function b0(){const e=nn.length*An*2,t=new Float32Array(e*3),s=new Cr,o=new Bs,n=new Y,a=new Y;let i=0;for(let c=0;c<nn.length;c++){const h=nn[c],[d,u,l]=Lr[c];s.set(d,u,l,"YXZ"),o.setFromEuler(s);for(let p=0;p<An;p++){const m=p/An*Go,f=(p+1)/An*Go;n.set(Math.cos(m)*h,0,Math.sin(m)*h).applyQuaternion(o),a.set(Math.cos(f)*h,0,Math.sin(f)*h).applyQuaternion(o),t[i++]=n.x,t[i++]=n.y,t[i++]=n.z,t[i++]=a.x,t[i++]=a.y,t[i++]=a.z}}const r=new Eo;return r.setAttribute("position",new ct(t,3)),r}function S0(e,t,s){e.customProgramCacheKey=()=>p0,e.onBeforeCompile=o=>{o.uniforms.uMorphAmount=t.uMorphAmount,o.uniforms.uMorphMode=t.uMorphMode,o.uniforms.uMorphCenter=t.uMorphCenter,o.uniforms.uMorphSpan=t.uMorphSpan,o.uniforms.uMorphNoiseScale=t.uMorphNoiseScale,o.uniforms.uMorphEdgeWidth=t.uMorphEdgeWidth,o.uniforms.uMorphEdgeColor=t.uMorphEdgeColor,o.uniforms.uMorphCoreColor=t.uMorphCoreColor,o.uniforms.uMorphPeelAmp=t.uMorphPeelAmp,o.uniforms.uMorphSwirlAmp=t.uMorphSwirlAmp,o.uniforms.uMorphPeelBand=t.uMorphPeelBand,o.uniforms.uMorphDirection=t.uMorphDirection,o.uniforms.uCrystalPulse=s;const n=`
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
${un}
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
`)},e.needsUpdate=!0}function T0(e){const t=[],s=[],o=X=>(t.push(X),X),n=X=>(s.push(X),X),a=wt[3],i=wt[4],r=Wo({mode:a.modeB,span:2.6,noiseScale:.95,edgeWidth:.04,edgeColor:"#9B87F5",coreColor:"#ECEAF4",peelAmp:.13,swirlAmp:.085,peelBand:.18,direction:-1}),c=Wo({mode:a.modeB,span:2.6,noiseScale:.95,edgeWidth:.04,edgeColor:"#9B87F5",coreColor:"#ECEAF4",peelAmp:.06,swirlAmp:.04,peelBand:.14,direction:-1}),h={value:0},d=new ze;d.name="OnlyChudsCoreAssembly",d.visible=!0;const u=new ze;u.name="OnlyChudsPivot",d.add(u);const l=new ze;l.name="OnlyChudsTriad",u.add(l);const p=new ze;p.name="OnlyChudsEquatorialRing",p.rotation.set(er,0,tr),u.add(p);const m=o(new Dn(.7,0));m.computeVertexNormals();const f=n(new Fo({color:3812218,emissive:new E("#5B43C4"),emissiveIntensity:.26,roughness:.09,metalness:.14,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:2,opacity:.78,transparent:!0,depthWrite:!1,side:di}));S0(f,r,h);const y=new z(m,f);y.name="ConsensusCrystalOctahedron",y.renderOrder=2,y.userData.morphSampleWeight=1.6,u.add(y);const M=o(m0(.745)),b=n(Ce(new ie({color:2104885,metalness:.92,roughness:.28,normalMap:e.brushedNormal,normalScale:new C(.18,.18),roughnessMap:e.brushedRoughness,envMapIntensity:1.75}),r)),v=new z(M,b);v.name="MachinedExoCage",v.userData.morphSampleWeight=2,u.add(v);const g=o(new mi(.24,0));g.computeVertexNormals();const w=n(Ce(new ie({color:new E("#C4B5FD"),emissive:new E("#9B87F5"),emissiveIntensity:.85,metalness:.28,roughness:.16}),r)),S=new z(g,w);S.name="DecisionSeedCore",S.renderOrder=1,u.add(S);const T=o(f0()),P=n(Ce(new ie({color:3881313,metalness:.9,roughness:.28,normalMap:e.brushedNormal,normalScale:new C(.16,.16),roughnessMap:e.brushedRoughness,envMapIntensity:1.75}),r)),x=new yt(T,P,Io);x.name="TriadPodCowlings",x.userData.morphSampleWeight=2.2,l.add(x);const R=o(v0()),B=n(Ce(new ie({color:11841743,metalness:.94,roughness:.2,normalMap:e.brushedNormal,normalScale:new C(.12,.12),envMapIntensity:1.9}),r)),D=new yt(R,B,Io);D.name="TriadPodClasps",D.userData.morphSampleWeight=1.8,l.add(D);const k=o(g0()),Z=n(Ce(new ie({color:16777215,emissive:new E("#6E56CF"),emissiveIntensity:.85,metalness:.2,roughness:.15}),r)),G=new yt(k,Z,Io);G.name="TriadPodOpticalCores";const ae=o(w0()),H={uTime:{value:0},uPodRadius:{value:1.46},uRefRadius:{value:Xt},uNodeWeights:{value:new Y(.45,.45,.45)},uConsensusLock:{value:0},uMorphAmount:r.uMorphAmount,uMorphMode:r.uMorphMode,uMorphCenter:r.uMorphCenter,uMorphSpan:r.uMorphSpan,uMorphNoiseScale:r.uMorphNoiseScale,uMorphEdgeColor:r.uMorphEdgeColor,uMorphCoreColor:r.uMorphCoreColor},de=n(new Ct({uniforms:H,transparent:!0,depthWrite:!1,blending:lo,vertexShader:`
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

${un}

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
`})),V=new z(ae,de);V.name="ConsensusSignalArcs",V.renderOrder=3,V.userData.skipMorphSample=!0,V.userData.skipSurfaceSample=!0,l.add(V);const Se=o(M0()),ce=n(Ce(new ie({color:1973556,metalness:.92,roughness:.28,normalMap:e.brushedNormal,normalScale:new C(.16,.16),roughnessMap:e.brushedRoughness,envMapIntensity:1.75}),r)),me=new z(Se,ce);me.name="SplitEquatorialRing",me.userData.morphSampleWeight=1.8,p.add(me);const N=o(y0()),ee=n(Ce(new ie({color:16777215,metalness:.9,roughness:.24,emissive:new E("#6E56CF"),emissiveIntensity:.32}),c)),Q=new yt(N,ee,Kn);Q.name="EquatorialVernierTicks",p.add(Q);const ge=o(new Dn(.055,0));ge.scale(.65,1.85,.65),ge.rotateX(Math.PI*.5),ge.computeVertexNormals();const L=n(Ce(new Fo({color:16777215,metalness:.86,roughness:.18,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.9,emissive:new E("#6E56CF"),emissiveIntensity:.24}),r)),$=new yt(ge,L,Jn);$.name="AgentMicroSatellites",u.add($);const he=o(b0()),ue=n(new xr({color:new E("#6E56CF"),opacity:.16,transparent:!0,depthWrite:!1})),pe=new Ar(he,ue);pe.name="KeplerianOrbitHairlines",pe.userData.skipMorphSample=!0,pe.userData.skipSurfaceSample=!0,u.add(pe),l.add(G);const W=new Oo,q=new Y,Me=new Y,Re=new Bs,Te=new Y(1,1,1),Ye=new E,qe=new Cr,Oe=new Oo,nt=new Y,Ie=new Y(0,1,0),le=Lr.map(([X,se,ye])=>(qe.set(X,se,ye,"YXZ"),new Bs().setFromEuler(qe))),xe=new E("#3B3166"),Ze=new E("#9B87F5"),ot=new E("#C4B5FD"),A=new E("#ECEAF4"),K=new E("#4B4670"),Ne=new E("#8A79D6"),Ee=new E("#C4B5FD"),oe=new E("#342F5C"),O=new E("#9B87F5"),We=new E("#ECEAF4"),F=new Float32Array([.35,.35,.35]),fe=new Float32Array([.35,.35,.35]);let ve=-1;for(let X=0;X<Io;X++){const se=an[X];q.set(Math.sin(se)*Xt,0,Math.cos(se)*Xt),Me.set(0,0,0),Oe.lookAt(q,Me,Ie),Re.setFromRotationMatrix(Oe),Te.set(1,1,1),W.compose(q,Re,Te),x.setMatrixAt(X,W),D.setMatrixAt(X,W),G.setMatrixAt(X,W),Ye.copy(Ze),G.setColorAt(X,Ye)}x.instanceMatrix.needsUpdate=!0,D.instanceMatrix.needsUpdate=!0,G.instanceMatrix.needsUpdate=!0,G.instanceColor&&(G.instanceColor.needsUpdate=!0);for(let X=0;X<Kn;X++){const se=X/Kn*Go,ye=X===0||X===12||X===24,De=X%3===0,J=ye?1.805:1.828;q.set(Math.sin(se)*J,0,Math.cos(se)*J),Me.set(0,0,0),Oe.lookAt(q,Me,Ie),Re.setFromRotationMatrix(Oe);const Fe=ye?1.48:De?1.15:.78,Xe=ye?1.32:De?1:.82;Te.set(Xe,ye?1.25:.92,Fe),W.compose(q,Re,Te),Q.setMatrixAt(X,W),Q.setColorAt(X,ye?Ee:De?Ne:K)}Q.instanceMatrix.needsUpdate=!0,Q.instanceColor&&(Q.instanceColor.needsUpdate=!0);for(let X=0;X<Jn;X++){const se=Math.floor(X/Ms),ye=X%Ms,De=nn[se],J=ye/Ms*Go,Fe=le[se];q.set(Math.cos(J)*De,0,Math.sin(J)*De).applyQuaternion(Fe);const Xe=Ja[se]>=0?1:-1;nt.set(-Math.sin(J)*Xe,0,Math.cos(J)*Xe).applyQuaternion(Fe).normalize(),Me.copy(q).add(nt),Oe.lookAt(Me,q,Ie),Re.setFromRotationMatrix(Oe);const Ge=ye%3===0?1.16:.88;Te.set(Ge,Ge,Ge),W.compose(q,Re,Te),$.setMatrixAt(X,W);const bt=ye===0?We:ye%2===0?O:oe;$.setColorAt(X,bt)}$.instanceMatrix.needsUpdate=!0,$.instanceColor&&($.instanceColor.needsUpdate=!0),d.scale.setScalar(.88),d.position.set(1.62,.2,0);function Pe(X,se,ye,De,J,Fe){r.uMorphAmount.value=X,r.uMorphMode.value=se,r.uMorphDirection.value=ye,r.uMorphCenter.value.set(De,J,Fe),c.uMorphAmount.value=X,c.uMorphMode.value=se,c.uMorphDirection.value=ye,c.uMorphCenter.value.set(De,J,Fe)}function Ue(X){ve=X>=0&&X<Io?X:-1}function st(X,se,ye,De){const J=ke(X),Fe=J>=.59&&J<=.79;if(d.visible=Fe,!Fe)return;De?(d.scale.setScalar(.56),d.position.set(0,.62,0)):(d.scale.setScalar(.88),d.position.set(.48,.08,0));let Xe=0,Ge=a.modeB,bt=-1;if(J<=a.pEnd){const ne=ke((J-a.pStart)/Math.max(a.pEnd-a.pStart,1e-6));Xe=1-bo(ne).assembleB,Ge=a.modeB,bt=-1}else if(J>=i.pStart){const ne=ke((J-i.pStart)/Math.max(i.pEnd-i.pStart,1e-6));Xe=bo(ne).dissolveA,Ge=i.modeA,bt=1}Pe(Xe,Ge,bt,d.position.x,d.position.y,d.position.z);const Tt=vs(J),Nt=ye.active?ye.smoothX:0,Be=ye.active?ye.smoothY:0;u.rotation.y=Nt*.24*Tt,u.rotation.x=.14-Be*.16*Tt;const be=qt(a.pStart,a.pEnd,J),Le=qt(.648,.718,J),pt=qt(i.pStart,i.pEnd,J);let je=2.18+(1.46-2.18)*be;je+=(1.12-1.46)*Le,je+=(1.72-1.12)*pt;const dt=He(.706,.728,J)*(1-He(.742,.77,J));if(ve>=0)for(let ne=0;ne<Io;ne++)fe[ne]=ne===ve?1:.14;else{const ne=He(.636,.648,J)*(1-He(.664,.674,J)),ht=He(.662,.672,J)*(1-He(.688,.698,J)),Pt=He(.686,.696,J)*(1-He(.712,.722,J)),ft=He(.706,.726,J);fe[0]=Math.max(.24,Math.max(ne,ft)),fe[1]=Math.max(.24,Math.max(ht,ft)),fe[2]=Math.max(.24,Math.max(Pt,ft))}for(let ne=0;ne<Io;ne++)F[ne]+=(fe[ne]-F[ne])*.14;const mt=ve>=0?.25:0;h.value=ke(dt+mt),y.rotation.y=se*.22+J*2.1,y.rotation.z=Math.sin(se*.45)*.06,v.rotation.y=y.rotation.y,v.rotation.z=y.rotation.z,S.rotation.y=-se*.72-J*3.8,S.rotation.x=se*.48;const Gt=1+dt*.14+Math.sin(se*2.8)*.03;S.scale.setScalar(Gt),w.emissiveIntensity=.85+dt*.6+Math.sin(se*3.2)*.04;const Ht=(1-be)*-1.45,Ve=pt*.85;l.rotation.y=u0+Ht+(J-.65)*2.4+Ve+se*.12,l.rotation.x=Math.sin(se*.38)*.05;for(let ne=0;ne<Io;ne++){const ht=an[ne],Pt=Math.sin(se*1.15+ne*(Go/3))*.055*(1-dt*.45);q.set(Math.sin(ht)*je,Pt,Math.cos(ht)*je),Me.set(0,Pt*.25,0),Oe.lookAt(q,Me,Ie),Re.setFromRotationMatrix(Oe);const ft=F[ne],_=.96+ft*.06;if(Te.set(_,_,_),W.compose(q,Re,Te),x.setMatrixAt(ne,W),D.setMatrixAt(ne,W),G.setMatrixAt(ne,W),ft>.65){const we=(ft-.65)/.35;Ye.copy(ot).lerp(A,we*.55)}else Ye.copy(xe).lerp(Ze,ke(ft/.65));G.setColorAt(ne,Ye)}x.instanceMatrix.needsUpdate=!0,D.instanceMatrix.needsUpdate=!0,G.instanceMatrix.needsUpdate=!0,G.instanceColor&&(G.instanceColor.needsUpdate=!0),Z.emissiveIntensity=.85+dt*.32+mt*.45,H.uTime.value=se,H.uPodRadius.value=je,H.uNodeWeights.value.set(F[0],F[1],F[2]),H.uConsensusLock.value=dt,p.rotation.x=er+Math.sin(se*.31)*.03,p.rotation.z=tr+Math.cos(se*.27)*.02,p.rotation.y=-se*.16-J*1.4;for(let ne=0;ne<Jn;ne++){const ht=Math.floor(ne/Ms),Pt=ne%Ms,ft=nn[ht],_=Ja[ht],we=_>=0?1:-1,$e=Pt/Ms*Go+se*_+J*(2.6*we),lt=le[ht];q.set(Math.cos($e)*ft,0,Math.sin($e)*ft).applyQuaternion(lt),nt.set(-Math.sin($e)*we,0,Math.cos($e)*we).applyQuaternion(lt).normalize(),Me.copy(q).add(nt),Oe.lookAt(Me,q,Ie),Re.setFromRotationMatrix(Oe);const vt=(Pt%3===0?1.16:.88)*(1+dt*.1);Te.set(vt,vt,vt),W.compose(q,Re,Te),$.setMatrixAt(ne,W)}$.instanceMatrix.needsUpdate=!0,ue.opacity=.16*(1-He(0,.85,Xe))}function Ae(){for(const X of t)X.dispose();for(const X of s)X.dispose()}return{group:d,setHoveredNode:Ue,update:st,dispose:Ae}}const as=wt[2],ys=wt[3],$s=.478,or=.52,sr=.512,P0=.598,x0=.465,A0=.655,Fs=64,nr=16,ar=8,Gr=96,en=32,rr=new E(2630466),C0=new E(10192885),I0=new E(14538494),ws=new E;function Mt(e,t,s){return e+(t-e)*s}function oo(e,t=.36){const s=new Rt,o=e*(1-t),n=e;return s.moveTo(-o,-n),s.lineTo(o,-n),s.lineTo(n,-o),s.lineTo(n,o),s.lineTo(o,n),s.lineTo(-o,n),s.lineTo(-n,o),s.lineTo(-n,-o),s.closePath(),s}function Ao(e,t,s,o,n){const a=new cn,i=Math.min(n,s*.45,o*.45);return a.moveTo(e-s+i,t-o),a.lineTo(e+s-i,t-o),a.lineTo(e+s,t-o+i),a.lineTo(e+s,t+o-i),a.lineTo(e+s-i,t+o),a.lineTo(e-s+i,t+o),a.lineTo(e-s,t+o-i),a.lineTo(e-s,t-o+i),a.closePath(),a}function Ls(e,t){return Ko(e,t,1.26,.34)?.302:Ko(e,t,2.26,.38)?.21:.095}function Ko(e,t,s,o=.36){const n=Math.abs(e),a=Math.abs(t);if(n>s||a>s)return!1;const i=s*(2-o);return n+a<=i}function E0(){const e=new Rt;e.moveTo(-.028,.03),e.lineTo(.002,.03),e.lineTo(.016,.018),e.lineTo(.03,.002),e.lineTo(.088,0),e.lineTo(.09,.012),e.lineTo(.042,.013),e.lineTo(.026,.03),e.lineTo(.01,.044),e.lineTo(-.028,.044),e.closePath();const t=new et(e,{depth:.022,bevelEnabled:!0,bevelThickness:.002,bevelSize:.002,bevelSegments:1,curveSegments:1});return t.translate(0,0,-.011),t}function R0(){const e=[],s=[{axisX:1,axisZ:0,normalX:0,normalZ:1,dist:2.34,rotY:-Math.PI*.5},{axisX:1,axisZ:0,normalX:0,normalZ:-1,dist:2.34,rotY:Math.PI*.5},{axisX:0,axisZ:1,normalX:1,normalZ:0,dist:2.34,rotY:0},{axisX:0,axisZ:1,normalX:-1,normalZ:0,dist:2.34,rotY:Math.PI}];for(let n=0;n<s.length;n++){const a=s[n];for(let i=0;i<12;i++){const c=(i/11*2-1)*.48;e.push({x:a.normalX*a.dist+a.axisX*c,y:.095,z:a.normalZ*a.dist+a.axisZ*c,rotationY:a.rotY,scale:1,phase:(n*12+i)/48})}}const o=[{axisX:1,axisZ:0,normalX:0,normalZ:1,dist:1.24,rotY:-Math.PI*.5},{axisX:1,axisZ:0,normalX:0,normalZ:-1,dist:1.24,rotY:Math.PI*.5},{axisX:0,axisZ:1,normalX:1,normalZ:0,dist:1.24,rotY:0},{axisX:0,axisZ:1,normalX:-1,normalZ:0,dist:1.24,rotY:Math.PI}];for(let n=0;n<o.length;n++){const a=o[n];for(let i=0;i<12;i++){const c=(i/11*2-1)*.68;e.push({x:a.normalX*a.dist+a.axisX*c,y:.21,z:a.normalZ*a.dist+a.axisZ*c,rotationY:a.rotY,scale:.78,phase:(n*12+i)/48})}}return e.slice(0,Gr)}function N0(e,t){const s=[],o=[0,Math.PI*.25,Math.PI*.5,Math.PI*.75,Math.PI,Math.PI*1.25,Math.PI*1.5,Math.PI*1.75];for(let h=0;h<o.length;h++){const d=o[h],u=[1.38,1.85,2.38,2.82];for(let l=0;l<u.length;l++){const p=u[l],m=((h*7+l*13)%5-2)*.04;s.push({x:Math.cos(d+m)*p,z:Math.sin(d+m)*p})}}const n=[[1,1],[-1,1],[-1,-1],[1,-1]];for(const[h,d]of n)s.push({x:h*1.48,z:d*1.12}),s.push({x:h*1.12,z:d*1.48}),s.push({x:h*1.92,z:d*1.62}),s.push({x:h*1.62,z:d*1.92}),s.push({x:h*2.25,z:d*.68}),s.push({x:h*.68,z:d*2.25});function a(h,d,u,l,p){const m={cx:h,cz:d,half:u,depth:l,points:p,children:null},f=Math.hypot(h,d);if(l<t&&(p.length>1||l<2&&f<2.6)&&Ko(h,d,e*1.08,.34)){const M=u*.5,b=[[-M,-M],[M,-M],[-M,M],[M,M]];m.children=b.map(([v,g])=>{const w=h+v,S=d+g,T=p.filter(P=>P.x>=w-M&&P.x<w+M&&P.z>=S-M&&P.z<S+M);return a(w,S,M,l+1,T)})}return m}const i=a(0,0,e,0,s),r=[];function c(h){if(!h.children){r.push(h);return}for(const d of h.children)c(d)}return c(i),{root:i,leaves:r}}function k0(e){const t=[];function s(a,i,r,c){if(!Ko(a,i,3.05,.36)||!Ko(r,c,3.05,.36))return;const h=(a+r)*.5,d=(i+c)*.5;if(Math.abs(h)<.88&&Math.abs(d)<.88)return;const u=Ls(a,i)+.016,l=Ls(r,c)+.016;t.push(a,u,i,r,l,c)}function o(a){if(a.children){const i=a.half;s(a.cx-i,a.cz,a.cx+i,a.cz),s(a.cx,a.cz-i,a.cx,a.cz+i);for(const r of a.children)o(r)}else if(Ko(a.cx,a.cz,2.95,.36)){const i=a.half;s(a.cx-i,a.cz-i,a.cx+i,a.cz-i),s(a.cx+i,a.cz-i,a.cx+i,a.cz+i)}}o(e);const n=new Eo;return n.setAttribute("position",new hs(t,3)),n}function F0(e){const t=[],s=new Set,o=(n,a,i)=>{if(Math.abs(n)<1.08&&Math.abs(a)<1.08||!Ko(n,a,2.86,.36))return;const r=`${Math.round(n*10)}_${Math.round(a*10)}`;if(s.has(r))return;s.add(r);const h=Math.hypot(n,a)<2.05&&i>.5,u=(Math.atan2(a,n)+Math.PI)/(Math.PI*2),l=Math.round(u*8)*(Math.PI*.25);t.push({x:n,z:a,baseY:Ls(n,a)-.001,scale:h?1.08:.94,rotationY:l,phase:u,isComputePillar:h})};for(const n of e)n.points.length>0&&o(n.cx,n.cz,1);for(const n of e)o(n.cx,n.cz,.6);for(let n=0;n<3&&t.length<Fs;n++){const a=1.45+n*.58,i=24;for(let r=0;r<i&&t.length<Fs;r++){const c=r/i*Math.PI*2+n*.13;o(Math.cos(c)*a,Math.sin(c)*a,n===0?.8:.4)}}return t.sort((n,a)=>{const i=Math.hypot(n.x,n.z),r=Math.hypot(a.x,a.z);return Math.abs(i-r)>.02?i-r:Math.atan2(n.z,n.x)-Math.atan2(a.z,a.x)}),t.slice(0,Fs)}function B0(e){const t=[],s=new Set,o=(n,a,i)=>{if(Math.abs(n)<1.18&&Math.abs(a)<1.18||!Ko(n,a,2.88,.36)||Math.abs(Math.abs(n)-1.22)<.28&&Math.abs(Math.abs(a)-1.22)<.28)return;const r=`${Math.round(n*6)}_${Math.round(a*6)}`;if(s.has(r))return;s.add(r);const c=Math.hypot(n,a),h=Math.atan2(a,n)+Math.PI;t.push({x:n,y:Ls(n,a)+.001,z:a,scale:i,phase:h/(Math.PI*2),radialNorm:ke((c-1.25)/1.7)})};for(const n of e){if(t.length>=en)break;const a=n.cx+n.half*.52,i=n.cz-n.half*.52;o(a,i,n.depth>=3?.92:1.08)}for(let n=0;n<2&&t.length<en;n++){const a=n===0?1.72:2.52,i=16;for(let r=0;r<i&&t.length<en;r++){const c=r/i*Math.PI*2+n*.2+Math.PI/16;o(Math.cos(c)*a,Math.sin(c)*a,n===0?1:.88)}}return t.sort((n,a)=>n.phase-a.phase),t.slice(0,en)}function _0(){const e=[],s=[-.26,-.1,.1,.26],o=[0,Math.PI*.5,Math.PI,Math.PI*1.5];for(let n=0;n<4;n++){const a=o[n],i=Math.cos(a),r=Math.sin(a),c=(h,d,u)=>{const l=Math.hypot(h,u);let p=h,m=u;if(l>2.72){const f=2.72/l;p*=f,m*=f}return new Y(p*i-m*r,d,p*r+m*i)};for(let h=0;h<s.length;h++){const d=s[h],u=d>=0?1:-1,l=Math.abs(d)>.18,p=l?.88:.62,m=l?2.42:2.44,f=[c(d*.85,.315,.72),c(d*.92,.315,1.06),c(d+u*.12,.232,1.32),c(d+u*p*.58,.222,1.62),c(d+u*p*(l?1:.92),.222,1.96),c(d+u*p*1.04,.12,2.24),c(d+u*p*1.08,.112,m)];e.push(new ps(f,!1,"centripetal",.2))}}return e}function D0(){const e=[],t=[[1,1],[-1,1],[-1,-1],[1,-1]],s=[-.075,.075];for(const[o,n]of t){const a=Math.SQRT1_2,i=-n*a,r=o*a;for(const c of s){const h=i*c,d=r*c,u=[new Y(o*.93+h,.34,n*.93+d),new Y(o*1.06+h,.405,n*1.06+d),new Y(o*1.22+h,.44,n*1.22+d),new Y(o*1.38+h,.405,n*1.38+d),new Y(o*1.54+h,.34,n*1.54+d)];e.push(new ps(u,!1,"centripetal",.35))}}return e}const L0=`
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
`,G0=`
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

  ${un}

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
`;function z0(e){const t=new ze;t.name="SiliconCircuitAssembly",t.visible=!0;const s=[],o=[],n=_=>(s.push(_),_),a=_=>(o.push(_),_),i=new ze,r=new ze,c=new ze,h=new ze,d=new ze;d.userData.skipMorphSample=!0,d.userData.skipSurfaceSample=!0;const u=new ze;t.add(i,r,c,h,d,u);const l=Wo({mode:as.modeB,span:2.6,noiseScale:.95,edgeWidth:.04,direction:-1}),p=oo(3.15,.36);p.holes.push(Ao(0,2.48,.62,.16,.06),Ao(0,-2.48,.62,.16,.06),Ao(2.48,0,.16,.62,.06),Ao(-2.48,0,.16,.62,.06));const m=n(new et(p,{depth:.12,bevelEnabled:!0,bevelThickness:.035,bevelSize:.035,bevelSegments:2,curveSegments:1}));m.rotateX(-Math.PI/2);const f=a(new ie({color:1381670,metalness:.88,roughness:.38,bumpMap:e.circuitBump,bumpScale:.012,emissive:new E(1315112),emissiveIntensity:.25})),y=new z(m,f);y.position.y=-.06,i.add(y);const M=oo(3.26,.36),b=n(new et(M,{depth:.06,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:2}));b.rotateX(-Math.PI/2);const v=a(new ie({color:460557,metalness:.9,roughness:.36,normalMap:e.brushedNormal,normalScale:new C(.35,.35)})),g=new z(b,v);g.position.y=-.16,i.add(g);const w=oo(2.24,.38);w.holes.push(Ao(1.22,1.22,.22,.22,.06),Ao(-1.22,1.22,.22,.22,.06),Ao(-1.22,-1.22,.22,.22,.06),Ao(1.22,-1.22,.22,.22,.06));const S=n(new et(w,{depth:.09,bevelEnabled:!0,bevelThickness:.025,bevelSize:.025,bevelSegments:2}));S.rotateX(-Math.PI/2);const T=new z(S,f);T.position.y=.095,r.add(T);const P=oo(2.18,.38);P.holes.push(oo(2.11,.38));const x=n(new et(P,{depth:.02,bevelEnabled:!1}));x.rotateX(-Math.PI/2);const R=a(new ie({color:7231183,metalness:.72,roughness:.42,emissive:new E(7231183),emissiveIntensity:.38,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),B=new z(x,R);B.position.y=.205,r.add(B);const D=oo(1.24,.34),k=n(new et(D,{depth:.11,bevelEnabled:!0,bevelThickness:.022,bevelSize:.022,bevelSegments:2}));k.rotateX(-Math.PI/2);const Z=a(new ie({color:1118758,metalness:.88,roughness:.42,normalMap:e.brushedNormal,normalScale:new C(.22,.22),bumpMap:e.circuitBump,bumpScale:.01,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})),G=new z(k,Z);G.position.y=.17,G.userData.morphSampleWeight=1.8,c.add(G);const ae=new Rt(Ao(0,0,.27,.27,.06).getPoints()),H=n(new et(ae,{depth:.085,bevelEnabled:!0,bevelThickness:.014,bevelSize:.014,bevelSegments:2}));H.rotateX(-Math.PI/2);const de=new Rt(Ao(0,0,.235,.235,.05).getPoints());de.holes.push(Ao(0,0,.175,.175,.036));const V=n(new et(de,{depth:.012,bevelEnabled:!0,bevelThickness:.005,bevelSize:.005,bevelSegments:1}));V.rotateX(-Math.PI/2);const Se=a(new ie({color:1907764,metalness:.78,roughness:.22,envMapIntensity:1.65,bumpMap:e.circuitBump,bumpScale:.014,emissive:new E(5390504),emissiveIntensity:.22})),ce=a(new ie({color:10920642,metalness:.92,roughness:.22,normalMap:e.brushedNormal,normalScale:new C(.3,.3),emissive:new E(7231183),emissiveIntensity:.18})),me=[[-.36,-.36],[.36,-.36],[-.36,.36],[.36,.36]];for(const[_,we]of me){const $e=new z(H,Se);$e.position.set(_,.295,we),$e.userData.morphSampleWeight=1.8;const lt=new z(V,ce);lt.position.set(_,.396,we),lt.userData.morphSampleWeight=1.8,c.add($e,lt)}const N=oo(.24,.35),ee=n(new et(N,{depth:.1,bevelEnabled:!0,bevelThickness:.014,bevelSize:.014,bevelSegments:2}));ee.rotateX(-Math.PI/2);const Q=oo(.205,.35);Q.holes.push(oo(.135,.35));const ge=n(new et(Q,{depth:.012,bevelEnabled:!0,bevelThickness:.005,bevelSize:.005,bevelSegments:1}));ge.rotateX(-Math.PI/2);const L=a(new ie({color:2368066,metalness:.82,roughness:.24,bumpMap:e.circuitBump,bumpScale:.016,emissive:new E(8219360),emissiveIntensity:.34})),$=new z(ee,L);$.position.y=.295,$.userData.morphSampleWeight=1.8;const he=new z(ge,ce);he.position.y=.411,he.userData.morphSampleWeight=1.8,c.add($,he);const ue=oo(.935,.35),pe=n(new et(ue,{depth:.056,bevelEnabled:!0,bevelThickness:.024,bevelSize:.024,bevelSegments:3}));pe.rotateX(-Math.PI/2);const W=a(new Fo({color:1446699,metalness:.08,roughness:.07,reflectivity:.94,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.65,transparent:!0,opacity:1,depthWrite:!1})),q=new z(pe,W);q.position.y=.455,q.renderOrder=2,h.add(q);const Me=oo(1.03,.35);Me.holes.push(oo(.965,.35));const Re=n(new et(Me,{depth:.055,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:1}));Re.rotateX(-Math.PI/2);const Te=a(new ie({color:3880284,metalness:.86,roughness:.42,emissive:new E(7231183),emissiveIntensity:.16,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),Ye=new z(Re,Te);Ye.position.y=.45,h.add(Ye);const qe=R0(),Oe=n(E0()),nt=a(new ie({color:11710155,metalness:.94,roughness:.22,envMapIntensity:1.55,normalMap:e.brushedNormal,normalScale:new C(.24,.24),emissive:new E(4931450),emissiveIntensity:.08})),Ie=new yt(Oe,nt,Gr);Ie.instanceMatrix.setUsage(co),Ie.userData.morphSampleWeight=1.8,c.add(Ie);const{root:le,leaves:xe}=N0(3.05,4),Ze=n(k0(le)),ot=a(new xr({color:7231183,transparent:!0,opacity:.25,depthWrite:!1})),A=new Ar(Ze,ot);A.userData.skipMorphSample=!0,A.userData.skipSurfaceSample=!0,d.add(A);const K=F0(xe),Ne=n(new Et(.072,.026,.044));Ne.translate(0,.013,0);const Ee=n(new Et(.082,.022,.036));Ee.translate(0,.011,0);const oe=a(new ie({color:16777215,metalness:.26,roughness:.42,emissive:new E(2629962),emissiveIntensity:.16})),O=a(new ie({color:11841737,metalness:.92,roughness:.24,normalMap:e.brushedNormal,roughnessMap:e.brushedRoughness,emissive:new E(7231183),emissiveIntensity:.1})),We=new yt(Ne,oe,Fs);We.instanceMatrix.setUsage(co);const F=new yt(Ee,O,Fs);F.instanceMatrix.setUsage(co);const fe=new E(1776170),ve=new E(2630973),Pe=new E(3551064);for(let _=0;_<K.length;_++)K[_].isComputePillar?ws.copy(ve).lerp(Pe,_%5*.2):ws.copy(fe).lerp(ve,_%4*.22),We.setColorAt(_,ws);We.instanceColor&&(We.instanceColor.needsUpdate=!0),r.add(We,F);const Ue=B0(xe),st=oo(.032,.36),Ae=n(new et(st,{depth:.011,bevelEnabled:!0,bevelThickness:.002,bevelSize:.002,bevelSegments:1}));Ae.rotateX(-Math.PI/2);const X=a(new ie({color:16777215,metalness:.62,roughness:.28,emissive:new E(7231183),emissiveIntensity:.55})),se=new yt(Ae,X,en);se.instanceMatrix.setUsage(co);const ye=new Zo;for(let _=0;_<Ue.length;_++){const we=Ue[_];ye.position.set(we.x,we.y,we.z),ye.rotation.set(0,Math.PI*.25,0),ye.scale.setScalar(we.scale),ye.updateMatrix(),se.setMatrixAt(_,ye.matrix),se.setColorAt(_,rr)}se.instanceMatrix.needsUpdate=!0,se.instanceColor&&(se.instanceColor.needsUpdate=!0),r.add(se);const De=_0(),J=D0(),Fe=a(new Ct({vertexShader:L0,fragmentShader:G0,uniforms:{uProgress:{value:$s},uTime:{value:0},uOpacity:{value:0},uPulseBoost:{value:1},uMorphAmount:l.uMorphAmount,uMorphMode:l.uMorphMode,uMorphCenter:l.uMorphCenter,uMorphSpan:l.uMorphSpan,uMorphNoiseScale:l.uMorphNoiseScale,uMorphEdgeWidth:l.uMorphEdgeWidth,uMorphEdgeColor:l.uMorphEdgeColor,uMorphCoreColor:l.uMorphCoreColor},transparent:!0,depthWrite:!1})),Xe=Math.min(nr,De.length),Ge=Math.min(ar,J.length),bt=Xe+Ge*2,Tt=n(new Kt(.036,.036,.014,12));Tt.translate(0,.007,0);const Nt=a(new ie({color:12104910,metalness:.92,roughness:.22,envMapIntensity:1.45,normalMap:e.brushedNormal,normalScale:new C(.25,.25),emissive:new E(7231183),emissiveIntensity:.14})),Be=new yt(Tt,Nt,bt),be=new Zo,Le=[];let pt=0;for(let _=0;_<Xe;_++){const $e=_%4===1||_%4===2?.022:.015,lt=De[_],vt=new Jo(lt,28,$e,6,!1),$t=vt.getAttribute("position").count,zt=_/nr*1.7+_%2*.35,uo=_%2===0?1:-1;vt.setAttribute("aPhase",new ct(new Float32Array($t).fill(zt),1)),vt.setAttribute("aDirection",new ct(new Float32Array($t).fill(uo),1)),vt.setAttribute("aLayer",new ct(new Float32Array($t).fill(0),1)),Le.push(vt);const Qe=lt.getPoint(1);be.position.set(Qe.x,Ls(Qe.x,Qe.z)-.001,Qe.z),be.rotation.set(0,0,0),be.scale.set(1,1,1),be.updateMatrix(),Be.setMatrixAt(pt++,be.matrix)}for(let _=0;_<Ge;_++){const we=J[_],$e=new Jo(we,22,.016,6,!1),lt=$e.getAttribute("position").count,vt=_/ar*2.1+.18,$t=_%2===0?1:-1;$e.setAttribute("aPhase",new ct(new Float32Array(lt).fill(vt),1)),$e.setAttribute("aDirection",new ct(new Float32Array(lt).fill($t),1)),$e.setAttribute("aLayer",new ct(new Float32Array(lt).fill(1),1)),Le.push($e);const zt=we.getPoint(0),uo=we.getPoint(1);for(const Qe of[zt,uo]){const _t=Ls(Qe.x,Qe.z)-.002,at=Math.max(.02,Qe.y-_t);be.position.set(Qe.x,_t,Qe.z),be.rotation.set(0,0,0),be.scale.set(.68,at/.014,.68),be.updateMatrix(),Be.setMatrixAt(pt++,be.matrix)}}if(Le.length>0){const _=n(Mo(Le,!1));for(const $e of Le)$e.dispose();const we=new z(_,Fe);u.add(we)}Be.instanceMatrix.needsUpdate=!0,i.add(Be);const je=[{mat:f,baseEmissive:.25},{mat:v,baseEmissive:0},{mat:R,baseEmissive:.38},{mat:Z,baseEmissive:0},{mat:Se,baseEmissive:.22},{mat:ce,baseEmissive:.18},{mat:L,baseEmissive:.34},{mat:Te,baseEmissive:.16},{mat:nt,baseEmissive:.08},{mat:oe,baseEmissive:.16},{mat:O,baseEmissive:.1},{mat:X,baseEmissive:.55},{mat:Nt,baseEmissive:.14}];for(const _ of je)_.mat.transparent=!1,_.mat.depthWrite=!0;const dt=je.map(_=>_.mat).filter(_=>_!==f);Ui(dt,l,"silicon-v2");const mt={uClockTime:{value:0},uClockBoost:{value:.85}};Ce(f,l,"silicon-wafer");const Gt=f.onBeforeCompile;f.customProgramCacheKey=()=>"silicon-wafer-morph-v2",f.onBeforeCompile=(_,we)=>{Gt.call(f,_,we),_.uniforms.uClockTime=mt.uClockTime,_.uniforms.uClockBoost=mt.uClockBoost,_.fragmentShader=_.fragmentShader.replace("#include <common>",`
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
        `)},f.needsUpdate=!0;const Ht={uCapReveal:{value:1}};Ce(W,l,"silicon-glass");const Ve=W.onBeforeCompile;W.customProgramCacheKey=()=>"silicon-glass-morph-v2",W.onBeforeCompile=(_,we)=>{Ve.call(W,_,we),_.uniforms.uCapReveal=Ht.uCapReveal,_.vertexShader=_.vertexShader.replace("#include <common>",`
        #include <common>
        varying vec3 vCapLocalPos;
        `).replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vCapLocalPos = position;
        `),_.fragmentShader=_.fragmentShader.replace("#include <common>",`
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
        `)},W.needsUpdate=!0;const ne=new Zo;let ht=-1;function Pt(_,we,$e,lt){const vt=_>=x0&&_<=A0;if(t.visible=vt,!vt)return;const $t=ke((_-as.pStart)/(as.pEnd-as.pStart)),zt=bo($t).assembleB,uo=ke((_-ys.pStart)/(ys.pEnd-ys.pStart)),Qe=bo(uo).dissolveA,_t=qt(as.pStart,as.pEnd,_),at=He($s,or,_),Zt=qt($s,or,_),jt=ke((_-sr)/(P0-sr)),Ot=qt(ys.pStart,ys.pEnd,_),Qt=lt?.52:.78,kt=Mt(.92,1,_t),So=Mt(1,.96,Ot),Dt=Qt*kt*So;t.scale.setScalar(Dt);const To=lt?0:Mt(.62,.86,Zt),zs=lt?Mt(.62,.56,Zt):Mt(.28,.42,Zt),Vo=Mt(-.14,0,_t),ts=Math.sin(we*.55)*.032*Zt*(1-Ot);t.position.set(Mt(To,0,Ot*.35),Mt(zs,lt?.42:.24,Ot*.55)+ts,Vo);const Os=vs(_),j=($e.active?1:.45)*Os,_e=$e.smoothX*j,rt=$e.smoothY*j,Wt=Mt(.22,.4,Zt);t.rotation.x=Mt(Wt,.3,Ot)+rt*.09;const gt=Mt(-.34,.44,jt)+Math.sin(we*.22)*.04;t.rotation.y=gt+_e*.14,t.rotation.z=Mt(.03,0,Zt)-_e*.03;const Jt=He($s,.506,_),Ft=He($s,.514,_);if(i.scale.y=Mt(.55,1,Jt),r.scale.y=Mt(.42,1,Ft),r.position.y=Mt(-.04,0,Ft),c.scale.y=Mt(.46,1,at),c.position.y=Mt(-.08,0,at),h.position.y=Mt(.18,0,at)+Math.sin(we*.9)*.008*at,h.scale.setScalar(Mt(.92,1,at)),d.scale.setScalar(Mt(.9,1,Ft)),u.scale.y=Mt(.45,1,at),Math.abs(at-ht)>1e-4){ht=at;for(let re=0;re<K.length;re++){const Ke=K[re],eo=re/Fs*.35,Po=He(eo,1,at),mo=Ke.scale,fo=mo*Math.max(.08,Po);ne.position.set(Ke.x,Ke.baseY,Ke.z),ne.rotation.set(0,Ke.rotationY,0),ne.scale.set(mo,fo,mo),ne.updateMatrix(),We.setMatrixAt(re,ne.matrix),F.setMatrixAt(re,ne.matrix)}We.instanceMatrix.needsUpdate=!0,F.instanceMatrix.needsUpdate=!0;for(let re=0;re<qe.length;re++){const Ke=qe[re],eo=Ke.phase*.32,Po=He(eo,1,at),mo=Ke.scale,fo=mo*Math.max(.06,Po);ne.position.set(Ke.x,Ke.y,Ke.z),ne.rotation.set(0,Ke.rotationY,0),ne.scale.set(mo,fo,mo),ne.updateMatrix(),Ie.setMatrixAt(re,ne.matrix)}Ie.instanceMatrix.needsUpdate=!0}const it=jt*6.283185+we*1.15;for(let re=0;re<Ue.length;re++){const Ke=Ue[re],eo=Math.sin(it-Ke.phase*6.283185-Ke.radialNorm*2.6)*.5+.5,Po=eo*eo*eo;ws.copy(rr).lerp(C0,Po*.85),Po>.72&&ws.lerp(I0,(Po-.72)*2.2),se.setColorAt(re,ws)}se.instanceColor&&(se.instanceColor.needsUpdate=!0),_<.56?(l.uMorphMode.value=as.modeB,l.uMorphAmount.value=1-zt,l.uMorphDirection.value=-1):(l.uMorphMode.value=ys.modeA,l.uMorphAmount.value=Qe,l.uMorphDirection.value=1),l.uMorphCenter.value.copy(t.position),mt.uClockTime.value=we,mt.uClockBoost.value=.75+.35*Math.sin(jt*Math.PI);const St=Mt(.75,1.18,He(.495,.535,_));Fe.uniforms.uProgress.value=_,Fe.uniforms.uTime.value=we,Fe.uniforms.uOpacity.value=ke(at*1.1),Fe.uniforms.uPulseBoost.value=St,u.visible=at>.002&&l.uMorphAmount.value<.999;const Lt=.25*(zt*(1-Qe))*Ft;d.visible=Lt>.002,d.visible&&(ot.opacity=Lt),Ht.uCapReveal.value=Mt(.55,1,at),q.visible=l.uMorphAmount.value<.999;const po=.9+.14*Math.sin(we*1.4);for(const re of je)re.baseEmissive>0&&(re.mat.emissiveIntensity=re.baseEmissive*po)}function ft(){for(const _ of s)_.dispose();for(const _ of o)_.dispose();s.length=0,o.length=0}return{group:t,update:Pt,dispose:ft}}const rs=new Y,bs=new Y,Ss=new Y,ir=new Y,lr=new Y,Zs=new Y,Cn=new Y,js=new Y,ea=new Oo,ta=new Oo,Yo=new Oo,oa=new Oo,cr=1e-6,O0=1e-9,hr=1e-9,W0=1e-6,U0=1e-8,rn=.5,In=1024,V0=.6180339887;function H0(e){let t=e>>>0;return()=>{t=t+1831565813|0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function qo(e){const t=e.elements;for(let s=0;s<16;s++)if(!Number.isFinite(t[s]))return!1;return!0}function sa(e){return Number.isFinite(e.x)&&Number.isFinite(e.y)&&Number.isFinite(e.z)}function Y0(e){return Number.isFinite(e)?e<=0?0:e>=1?1:e:.5}function X0(e,t){let s=Math.abs(e|0),o=Math.abs(t|0);for(;o!==0;){const n=s%o;s=o,o=n}return s}function q0(e){var t,s;return!e.visible||((t=e.userData)==null?void 0:t.skipMorphSample)===!0||((s=e.userData)==null?void 0:s.skipSurfaceSample)===!0}function $0(e){var s;const t=(s=e.userData)==null?void 0:s.morphSampleWeight;return typeof t=="number"&&Number.isFinite(t)?t>0?t:0:1}function Z0(e){return{vertices:new Float32Array(In*9),normals:new Float32Array(In*3),areas:new Float64Array(In),count:0,capacity:In,totalArea:0}}function j0(e){if(e.count<e.capacity)return;const t=e.capacity*2,s=new Float32Array(t*9);if(s.set(e.vertices),e.vertices=s,e.normals.length>0){const n=new Float32Array(t*3);n.set(e.normals),e.normals=n}const o=new Float64Array(t);o.set(e.areas),e.areas=o,e.capacity=t}function ur(e,t,s,o,n){if(o<=0)return;const a=e.attributes.position;if(!a||a.itemSize<3||a.count<3)return;const i=a.count,r=e.index,c=Math.floor(r?r.count/3:i/3);if(c<=0)return;const h=n.normals.length>0,d=s<0;for(let u=0;u<c;u++){const l=u*3,p=r?r.getX(l):l,m=r?r.getX(l+1):l+1,f=r?r.getX(l+2):l+2;if(p<0||p>=i||m<0||m>=i||f<0||f>=i||(rs.fromBufferAttribute(a,p).applyMatrix4(t),bs.fromBufferAttribute(a,m).applyMatrix4(t),Ss.fromBufferAttribute(a,f).applyMatrix4(t),!sa(rs)||!sa(bs)||!sa(Ss)))continue;ir.subVectors(bs,rs),lr.subVectors(Ss,rs),Zs.crossVectors(ir,lr);const y=Zs.length(),M=.5*y;if(!Number.isFinite(M)||M<=hr)continue;const b=M*o;if(!Number.isFinite(b)||b<=hr)continue;j0(n);const v=n.count*9;if(n.vertices[v]=rs.x,n.vertices[v+1]=rs.y,n.vertices[v+2]=rs.z,n.vertices[v+3]=bs.x,n.vertices[v+4]=bs.y,n.vertices[v+5]=bs.z,n.vertices[v+6]=Ss.x,n.vertices[v+7]=Ss.y,n.vertices[v+8]=Ss.z,h){const g=n.count*3;if(y>W0){const w=(d?-1:1)/y;n.normals[g]=Zs.x*w,n.normals[g+1]=Zs.y*w,n.normals[g+2]=Zs.z*w}else n.normals[g]=0,n.normals[g+1]=1,n.normals[g+2]=0}n.totalArea+=b,n.areas[n.count]=n.totalArea,n.count+=1}}function zr(e,t,s){if(q0(e))return;const o=$0(e);if(o>0){const a=e;if(a.isInstancedMesh){const i=a.geometry,r=a.instanceMatrix;if(i&&r&&qo(a.matrixWorld)){const c=Math.min(a.count,r.count);for(let h=0;h<c;h++){if(a.getMatrixAt(h,ea),!qo(ea)||(ta.multiplyMatrices(a.matrixWorld,ea),!qo(ta))||(Yo.multiplyMatrices(t,ta),!qo(Yo)))continue;const d=Yo.determinant();!Number.isFinite(d)||Math.abs(d)<cr||ur(i,Yo,d,o,s)}}}else{const i=e;if(i.isMesh&&i.geometry&&qo(i.matrixWorld)&&(Yo.multiplyMatrices(t,i.matrixWorld),qo(Yo))){const r=Yo.determinant();Number.isFinite(r)&&Math.abs(r)>=cr&&ur(i.geometry,Yo,r,o,s)}}}const n=e.children;for(let a=0;a<n.length;a++)zr(n[a],t,s)}function Q0(e,t,s,o,n){const a=Number.isFinite(o.x)?o.x:0,i=Number.isFinite(o.y)?o.y:0,r=Number.isFinite(o.z)?o.z:0;for(let c=0;c<s;c++){const h=n()*2-1,d=n()*Math.PI*2,u=Math.sqrt(Math.max(0,1-h*h)),l=u*Math.cos(d),p=h,m=u*Math.sin(d),f=c*3;e[f]=a+rn*l,e[f+1]=i+rn*p,e[f+2]=r+rn*m,t&&(t[f]=l,t[f+1]=p,t[f+2]=m)}}function pr(e,t,s,o,n,a,i=!0){const r=Number.isFinite(t)?Math.max(0,Math.floor(t)):0;if(r===0)return{positions:new Float32Array(0),normals:new Float32Array(0),fields:new Float32Array(0),center:new Y,rmsRadius:0};const c=H0(s),h=new Float32Array(r*3),d=new Float32Array(r*3),u=new Float32Array(r);e.updateMatrixWorld(!0),qo(e.matrixWorld)&&Math.abs(e.matrixWorld.determinant())>=O0?oa.copy(e.matrixWorld).invert():oa.identity();const l=Z0();zr(e,oa,l);const p=new Y;let m=rn;if(l.count===0||l.totalArea<=U0||!Number.isFinite(l.totalArea))Q0(h,d,r,p,c);else{const y=l.areas,M=l.vertices,b=l.normals,v=l.count,g=l.totalArea;let w=0,S=0,T=0;for(let B=0;B<r;B++){const D=c()*g;let k=0,Z=v-1;for(;k<Z;){const L=k+Z>>>1;y[L]<D?k=L+1:Z=L}const G=c(),ae=c(),H=Math.sqrt(G),de=1-H,V=H*(1-ae),Se=H*ae,ce=k*9,me=k*3,N=B*3,ee=de*M[ce]+V*M[ce+3]+Se*M[ce+6],Q=de*M[ce+1]+V*M[ce+4]+Se*M[ce+7],ge=de*M[ce+2]+V*M[ce+5]+Se*M[ce+8];h[N]=ee,h[N+1]=Q,h[N+2]=ge,d[N]=b[me],d[N+1]=b[me+1],d[N+2]=b[me+2],w+=ee,S+=Q,T+=ge}const P=1/r;p.set(w*P,S*P,T*P);let x=0;for(let B=0;B<r;B++){const D=B*3,k=h[D]-p.x,Z=h[D+1]-p.y,G=h[D+2]-p.z;x+=k*k+Z*Z+G*G}const R=Math.sqrt(x*P);m=Number.isFinite(R)&&R>1e-4?R:rn}const f=i&&qo(e.matrixWorld);f?js.copy(p).applyMatrix4(e.matrixWorld):js.copy(p);for(let y=0;y<r;y++){const M=y*3;let b=h[M],v=h[M+1],g=h[M+2];f&&(Cn.set(b,v,g).applyMatrix4(e.matrixWorld),b=Cn.x,v=Cn.y,g=Cn.z);const w=Fi(b,v,g,js.x,js.y,js.z,n,o),S=ki(b*a,v*a,g*a)*.24;u[y]=Y0(w+S)}return{positions:h,normals:d,fields:u,center:p,rmsRadius:m}}function K0(e,t,s){const o=Math.min(Number.isFinite(s)?Math.max(0,Math.floor(s)):0,Math.floor(e.positions.length/3),Math.floor(t.positions.length/3),e.fields.length,t.fields.length);if(o===0)return{posA:new Float32Array(0),normA:new Float32Array(0),posB:new Float32Array(0),normB:new Float32Array(0),phase:new Float32Array(0)};const n=new Float64Array(o),a=new Float64Array(o),i=new Int32Array(o),r=new Int32Array(o),c=1/(Math.PI*2),h=e.center.x,d=e.center.z,u=t.center.x,l=t.center.z;for(let v=0;v<o;v++){const g=v*3,w=Math.atan2(e.positions[g+2]-d,e.positions[g]-h)*c,S=Math.atan2(t.positions[g+2]-l,t.positions[g]-u)*c;n[v]=4*e.fields[v]+.45*w,a[v]=4*(1-t.fields[v])+.45*S,i[v]=v,r[v]=v}i.sort((v,g)=>n[v]-n[g]),r.sort((v,g)=>a[v]-a[g]);let p=Math.max(1,Math.round(o*V0));if(o>1)for(;X0(p,o)!==1;)p=(p+1)%o,p===0&&(p=1);else p=1;const m=new Float32Array(o*3),f=new Float32Array(o*3),y=new Float32Array(o*3),M=new Float32Array(o*3),b=new Float32Array(o*2);for(let v=0;v<o;v++){const g=v*p%o,w=i[v],S=r[v],T=g*3,P=w*3,x=S*3;m[T]=e.positions[P],m[T+1]=e.positions[P+1],m[T+2]=e.positions[P+2],f[T]=e.normals[P],f[T+1]=e.normals[P+1],f[T+2]=e.normals[P+2],y[T]=t.positions[x],y[T+1]=t.positions[x+1],y[T+2]=t.positions[x+2],M[T]=t.normals[x],M[T+1]=t.normals[x+1],M[T+2]=t.normals[x+2];const R=.22+.25*e.fields[w],B=Math.min(.985,Math.max(.54+.24*(1-t.fields[S]),R+.26)),D=g*2;b[D]=R,b[D+1]=B}return{posA:m,normA:f,posB:y,normB:M,phase:b}}const io=1600,J0=1050,ec=720,ca=900,tc=550,oc=420,Qs=wt.length,na=.885,sc=2.6,nc=3.6,dr={x:0,y:0,smoothX:0,smoothY:0,active:!1},ac=new E("#1A1830"),rc=new E("#3C3A5C"),ic=new E("#6E56CF"),lc=new E("#B8B4D8");function cc(e){let t=e>>>0;return()=>{t=t+1831565813|0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function hc(e,t){return t||e>=2?ec:e>=1?J0:io}function uc(e,t){return t||e>=2?oc:e>=1?tc:ca}function mr(e,t,s){if(t.setFromObject(e),t.isEmpty())return 3;t.getSize(s);const o=s.length()*.5;return!Number.isFinite(o)||o<.1?3:Math.min(nc,Math.max(sc,o))}function pc(){const e=[0,0,.35],t=[.5,0,-.02],s=[0,0,-.35],o=[-.5,0,-.02],n=[0,.155,.12],a=[0,.125,-.14],i=[0,-.085,.11],r=[0,-.068,-.13],c=[[e,t,n],[t,a,n],[t,s,a],[s,o,a],[o,n,a],[o,e,n],[t,e,i],[r,t,i],[s,t,r],[o,s,r],[i,o,r],[e,o,i]],h=new Float32Array(c.length*9),d=new Float32Array(c.length*6),u=new Y,l=new Y,p=new Y,m=new Y,f=new Y,y=new Y,M=new Y;for(let v=0;v<c.length;v++){const g=c[v];if(u.set(g[0][0],g[0][1],g[0][2]),l.set(g[1][0],g[1][1],g[1][2]),p.set(g[2][0],g[2][1],g[2][2]),m.subVectors(l,u),f.subVectors(p,u),y.crossVectors(m,f),M.addVectors(u,l).add(p).multiplyScalar(1/3),y.dot(M)<0){const T=l.x,P=l.y,x=l.z;l.copy(p),p.set(T,P,x)}const w=v*9;h[w]=u.x,h[w+1]=u.y,h[w+2]=u.z,h[w+3]=l.x,h[w+4]=l.y,h[w+5]=l.z,h[w+6]=p.x,h[w+7]=p.y,h[w+8]=p.z;const S=v*6;d[S]=u.x+.5,d[S+1]=(u.z+.35)/.7,d[S+2]=l.x+.5,d[S+3]=(l.z+.35)/.7,d[S+4]=p.x+.5,d[S+5]=(p.z+.35)/.7}const b=new Eo;return b.setAttribute("position",new ct(h,3)),b.setAttribute("uv",new ct(d,2)),b.computeVertexNormals(),b.computeBoundingSphere(),b}const Or=`
${Ni}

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
`,dc=`
${Or}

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
`,mc=`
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
`,fc=`
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,vc=`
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
`,gc=`
varying vec2 vRingPos;

void main() {
  vRingPos = position.xy;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Mc=`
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
`;function yc(e,t){const s=e.aPosA.array,o=e.aNormA.array,n=e.aPosB.array,a=e.aNormB.array,i=e.aPhase.array,r=e.aSeed.array;for(let c=0;c<io;c++){const h=t()*2-1,d=t()*Math.PI*2,u=Math.sqrt(Math.max(0,1-h*h)),l=u*Math.cos(d),p=h,m=u*Math.sin(d),f=c*3;s[f]=l,s[f+1]=p,s[f+2]=m,o[f]=l,o[f+1]=p,o[f+2]=m,n[f]=l,n[f+1]=p,n[f+2]=m,a[f]=l,a[f+1]=p,a[f+2]=m;const y=c*2,M=.02+t()*.45;i[y]=M,i[y+1]=Math.min(.985,M+.36+t()*.14);const b=c*4;r[b]=t(),r[b+1]=t(),r[b+2]=t(),r[b+3]=t()}e.aPosA.needsUpdate=!0,e.aNormA.needsUpdate=!0,e.aPosB.needsUpdate=!0,e.aNormB.needsUpdate=!0,e.aPhase.needsUpdate=!0,e.aSeed.needsUpdate=!0}function wc(e){const t=new ze;t.name="TransitionBridgeAssembly",t.visible=!0;const s={uSrcMatrix:{value:new Oo},uSrcNormalMat:{value:new Ln},uDstMatrix:{value:new Oo},uDstNormalMat:{value:new Ln},uMorphT:{value:0},uBridgeActive:{value:0},uTime:{value:0},uTorsion:{value:0},uRadialBurst:{value:0},uCurlAmp:{value:.45},uPivotCenter:{value:new Y},uFlowAxis:{value:new Y(0,1,0)},uPointer:{value:new C(0,0)},uShardScale:{value:1}},o=new ie({color:16777215,metalness:.86,roughness:.22,envMapIntensity:1.85,normalMap:e.brushedNormal,normalScale:new C(.18,.18),roughnessMap:e.brushedRoughness,transparent:!1,depthWrite:!0,dithering:!0});o.customProgramCacheKey=()=>"morph-pbr-shards-v1",o.onBeforeCompile=N=>{N.uniforms.uSrcMatrix=s.uSrcMatrix,N.uniforms.uSrcNormalMat=s.uSrcNormalMat,N.uniforms.uDstMatrix=s.uDstMatrix,N.uniforms.uDstNormalMat=s.uDstNormalMat,N.uniforms.uMorphT=s.uMorphT,N.uniforms.uBridgeActive=s.uBridgeActive,N.uniforms.uTime=s.uTime,N.uniforms.uTorsion=s.uTorsion,N.uniforms.uRadialBurst=s.uRadialBurst,N.uniforms.uCurlAmp=s.uCurlAmp,N.uniforms.uPivotCenter=s.uPivotCenter,N.uniforms.uFlowAxis=s.uFlowAxis,N.uniforms.uPointer=s.uPointer,N.uniforms.uShardScale=s.uShardScale,N.vertexShader=N.vertexShader.replace("#include <common>",`
#include <common>
${Or}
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
`)};const n=new Ct({uniforms:{...s},vertexShader:dc,fragmentShader:mc,transparent:!0,depthWrite:!1,blending:lo,side:Ns});Object.assign(n.uniforms,s);const a=pc(),i=a.getAttribute("position"),r=a.getAttribute("normal"),c=a.getAttribute("uv"),h=new wo(1,1),d=h.getAttribute("position"),u=h.getAttribute("normal"),l=h.getAttribute("uv"),p=h.getIndex(),m=new Oo().identity(),f=[];for(let N=0;N<Qs;N++){const ee=cc(1380014678+N*2654435761),Q=new gs(new Float32Array(io*3),3),ge=new gs(new Float32Array(io*3),3),L=new gs(new Float32Array(io*3),3),$=new gs(new Float32Array(io*3),3),he=new gs(new Float32Array(io*2),2),ue=new gs(new Float32Array(io*4),4),pe=new Eo;pe.setAttribute("position",i),pe.setAttribute("normal",r),pe.setAttribute("uv",c),pe.setAttribute("aPosA",Q),pe.setAttribute("aNormA",ge),pe.setAttribute("aPosB",L),pe.setAttribute("aNormB",$),pe.setAttribute("aPhase",he),pe.setAttribute("aSeed",ue),pe.boundingSphere=new ga(new Y,100);const W=new Eo;W.setAttribute("position",d),W.setAttribute("normal",u),W.setAttribute("uv",l),p&&W.setIndex(p),W.setAttribute("aPosA",Q),W.setAttribute("aNormA",ge),W.setAttribute("aPosB",L),W.setAttribute("aNormB",$),W.setAttribute("aPhase",he),W.setAttribute("aSeed",ue),W.boundingSphere=new ga(new Y,100);const q=new yt(pe,o,io);q.name=`TransitionBridgeShards_${N}`,q.frustumCulled=!1,q.castShadow=!1,q.receiveShadow=!1,q.visible=!0;const Me=new yt(W,n,ca);Me.name=`TransitionBridgeStreaks_${N}`,Me.frustumCulled=!1,Me.castShadow=!1,Me.receiveShadow=!1,Me.visible=!0;for(let Te=0;Te<io;Te++){q.setMatrixAt(Te,m);const Ye=ee();Ye<.5?q.setColorAt(Te,ac):Ye<.75?q.setColorAt(Te,rc):Ye<.9?q.setColorAt(Te,ic):q.setColorAt(Te,lc)}q.instanceMatrix.needsUpdate=!0,q.instanceColor&&(q.instanceColor.needsUpdate=!0);for(let Te=0;Te<ca;Te++)Me.setMatrixAt(Te,m);Me.instanceMatrix.needsUpdate=!0;const Re={shardMesh:q,streakMesh:Me,shardGeo:pe,streakGeo:W,aPosA:Q,aNormA:ge,aPosB:L,aNormB:$,aPhase:he,aSeed:ue,srcCenterLocal:new Y,dstCenterLocal:new Y,srcSpan:3,dstSpan:3,captured:!1};yc(Re,ee),f.push(Re),t.add(q),t.add(Me)}const y=new wo(14,14),M=new Ct({uniforms:{uAlpha:{value:0},uMorphT:{value:0},uTime:{value:0}},vertexShader:fc,fragmentShader:vc,transparent:!0,depthWrite:!1,blending:lo,side:Ns}),b=new z(y,M);b.name="TransitionBridgePedestalCaustic",b.rotation.x=-Math.PI*.5,b.frustumCulled=!1,b.visible=!0,t.add(b);const v=new Sr(.985,1,72),g=new Ct({uniforms:{uAlpha:{value:0},uMorphT:{value:0},uTime:{value:0}},vertexShader:gc,fragmentShader:Mc,transparent:!0,depthWrite:!1,blending:lo,side:Ns}),w=new z(v,g);w.name="TransitionBridgeVernierArc",w.frustumCulled=!1,w.visible=!0,t.add(w);const S=new fi,T=new Y,P=new Y,x=new Y,R=new Y,B=new Y,D=new Y(0,0,1),k=new Bs,Z=new Bs,G=[];let ae=[],H=0;function de(N){H=Number.isFinite(N)?Math.max(0,Math.floor(N)):0}function V(){for(let N=0;N<Qs;N++)f[N].shardMesh.visible=!1,f[N].streakMesh.visible=!1;b.visible=!1,w.visible=!1}function Se(N,ee){if(ae=N,N.length!==0){G.length=N.length;for(let Q=0;Q<N.length;Q++)G[Q]=N[Q].group.visible;for(let Q=0;Q<Qs;Q++){const ge=wt[Q],L=f[Q],$=N[ge.srcIndex],he=N[ge.dstIndex];if(!$||!he){L.captured=!1;continue}$.group.visible=!0,$.update(ge.srcP,0,dr,ee),$.group.updateMatrixWorld(!0);const ue=mr($.group,S,T),pe=pr($.group,io,2e3+Q*2,ge.modeA,ue,.95,!0);he.group.visible=!0,he.update(ge.dstP,0,dr,ee),he.group.updateMatrixWorld(!0);const W=mr(he.group,S,T),q=pr(he.group,io,2e3+Q*2+1,ge.modeB,W,.95,!0),Me=K0(pe,q,io);L.aPosA.array.set(Me.posA),L.aNormA.array.set(Me.normA),L.aPosB.array.set(Me.posB),L.aNormB.array.set(Me.normB),L.aPhase.array.set(Me.phase),L.aPosA.needsUpdate=!0,L.aNormA.needsUpdate=!0,L.aPosB.needsUpdate=!0,L.aNormB.needsUpdate=!0,L.aPhase.needsUpdate=!0,L.srcCenterLocal.copy(pe.center),L.dstCenterLocal.copy(q.center),L.srcSpan=ue,L.dstSpan=W,L.captured=!0}for(let Q=0;Q<N.length;Q++)N[Q].group.visible=G[Q]}}function ce(N,ee,Q,ge){const L=ke(Number.isFinite(N)?N:0),$=pa(L);if(!$){V(),t.visible=!1;return}const{bridge:he,localT:ue}=$,pe=he.id,W=f[pe],q=ae[he.srcIndex],Me=ae[he.dstIndex];if(!W||!q||!Me){V(),t.visible=!1;return}const Re=He(0,.08,ue)*(1-He(.92,1,ue));if(Re<=.002){V(),t.visible=!1;return}t.visible=!0;const Te=hc(H,ge),Ye=uc(H,ge);for(let xe=0;xe<Qs;xe++){const Ze=xe===pe;f[xe].shardMesh.visible=Ze,f[xe].streakMesh.visible=Ze}W.shardMesh.count=Te,W.streakMesh.count=Ye,q.group.updateWorldMatrix(!0,!1),Me.group.updateWorldMatrix(!0,!1);const qe=q.group.matrixWorld,Oe=Me.group.matrixWorld;s.uSrcMatrix.value.copy(qe),s.uSrcNormalMat.value.getNormalMatrix(qe),s.uDstMatrix.value.copy(Oe),s.uDstNormalMat.value.getNormalMatrix(Oe),P.copy(W.srcCenterLocal).applyMatrix4(qe),x.copy(W.dstCenterLocal).applyMatrix4(Oe),s.uPivotCenter.value.addVectors(P,x).multiplyScalar(.5),R.lerpVectors(P,x,ue),B.set(he.flowAxis[0],he.flowAxis[1],he.flowAxis[2]),B.lengthSq()>1e-6?B.normalize():B.set(0,1,0),s.uFlowAxis.value.copy(B),s.uMorphT.value=ue,s.uBridgeActive.value=Re,s.uTime.value=ee,s.uTorsion.value=he.torsion,s.uRadialBurst.value=he.radialBurst,s.uCurlAmp.value=ge?.36:.46,s.uPointer.value.set(Q.smoothX,Q.smoothY),s.uShardScale.value=ge?1.7:1.6;const nt=L<=na;if(b.visible=nt,nt){const xe=1-He(na-.045,na,L);b.position.set(R.x,R.y-2.3,R.z),M.uniforms.uAlpha.value=Math.min(.22,Re*xe*.22),M.uniforms.uMorphT.value=ue,M.uniforms.uTime.value=ee}w.visible=!0;const Ie=.5*(W.srcSpan+W.dstSpan),le=Math.max(1.35,Math.min(3.15,Ie*(.68+.1*Math.sin(ue*Math.PI))));w.position.copy(R),w.scale.setScalar(le),k.setFromUnitVectors(D,B),Z.setFromAxisAngle(D,ee*.12+ue*Math.PI*.5),w.quaternion.multiplyQuaternions(k,Z),g.uniforms.uAlpha.value=Math.min(.26,Re*.26),g.uniforms.uMorphT.value=ue,g.uniforms.uTime.value=ee}function me(){for(let N=0;N<Qs;N++){const ee=f[N];ee.shardGeo.dispose(),ee.streakGeo.dispose(),ee.shardMesh.dispose(),ee.streakMesh.dispose()}a.dispose(),h.dispose(),o.dispose(),n.dispose(),y.dispose(),M.dispose(),v.dispose(),g.dispose()}return{group:t,captureKeyframes:Se,update:ce,setQualityTier:de,dispose:me}}const bc=`
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Sc=`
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
`;function Tc(){const e=new Ct({name:"TransitionPostPass",uniforms:{tDiffuse:{value:null},uEnergy:{value:0},uVelocity:{value:0},uTime:{value:0},uAspect:{value:1}},vertexShader:bc,fragmentShader:Sc,depthTest:!1,depthWrite:!1}),t=new Nr(e);return t.enabled=!1,t}const Is=[{progress:0,color:new E("#07070D"),fogDensity:.05},{progress:.23,color:new E("#0B0D1D"),fogDensity:.052},{progress:.37,color:new E("#0D0F23"),fogDensity:.056},{progress:.5,color:new E("#121026"),fogDensity:.06},{progress:.62,color:new E("#0D0D20"),fogDensity:.058},{progress:.755,color:new E("#0D0D20"),fogDensity:.058},{progress:.76,color:new E("#0C0C1A"),fogDensity:.048},{progress:.89,color:new E("#0C0C1A"),fogDensity:.044},{progress:1,color:new E("#090914"),fogDensity:.024}],Ks=[{progress:0,color:new E("#6E56CF")},{progress:.23,color:new E("#746BE0")},{progress:.37,color:new E("#7D78EA")},{progress:.5,color:new E("#7E68DE")},{progress:.62,color:new E("#8874F2")},{progress:.755,color:new E("#8874F2")},{progress:.76,color:new E("#7C67E3")},{progress:.89,color:new E("#7A63DF")},{progress:1,color:new E("#7662DA")}],Ts=new E,fr=new E;function vr(e){const t=e<0?0:e>1?1:e;return t*t*(3-2*t)}function Pc(e=256,t=256){const s=document.createElement("canvas");s.width=e,s.height=t;const o=s.getContext("2d");if(o){const a=o.createImageData(e,t),i=a.data;for(let r=0;r<t;r++){const h=(r+.5)/t*2-1,d=Math.abs(h),u=r===0||r===t-1,l=Math.exp(-(h*h)/.52),p=vr((1-d)/.18),m=u?0:l*p;for(let f=0;f<e;f++){const y=(r*e+f)*4,M=f===0||f===e-1;let b=0;if(!M&&m>0){const w=(f+.5)/e*2-1,S=Math.abs(w),T=Math.exp(-(w*w)/.24),P=vr((1-S)/.2);b=T*P*m}const v=Math.max(0,Math.min(255,Math.round(b*255)));i[y]=v,i[y+1]=v,i[y+2]=v,i[y+3]=255}}o.putImageData(a,0,0)}const n=new us(s);return n.name="StudioFeatheredSoftbox",n.colorSpace=fs,n.wrapS=_s,n.wrapT=_s,n.minFilter=es,n.magFilter=es,n.generateMipmaps=!1,n.needsUpdate=!0,n}function xc(e,t,s,o,n,a){const i=new $o({color:new E(n).multiplyScalar(a),map:t,side:Ns,toneMapped:!1}),r=new z(e,i);return r.scale.set(s,o,1),r}function Ac(e,t,s){const o=new $o({color:197382,side:Ns,toneMapped:!1}),n=new z(e,o);return n.scale.set(t,s,1),n}function Cc(e){const t=new Ir;t.background=new E("#07070D");const s=Pc(256,256),o=[],n=[],a=new Et(24,16,24),i=new $o({color:460557,side:gi}),r=new z(a,i);t.add(r),o.push(a),n.push(i);const c=new Et(.45,14,18),h=new $o({color:592147});o.push(c),n.push(h);const d=new z(c,h);d.position.set(-11.2,0,0),t.add(d);const u=new z(c,h);u.position.set(11.2,0,0),t.add(u);const l=new wo(1,1);o.push(l);const p=(H,de,V,Se)=>{const ce=xc(l,s,H,de,V,Se);return t.add(ce),n.push(ce.material),ce},m=(H,de)=>{const V=Ac(l,H,de);return t.add(V),n.push(V.material),V},f=p(14,.75,"#ECEAF4",4.4);f.position.set(0,6.2,-7.8),f.lookAt(0,0,0);const y=p(12.5,2.4,"#ECEAF4",2.4);y.position.set(0,7.2,-.6),y.rotation.x=Math.PI/2;const M=p(3,10.5,"#6E56CF",2.75);M.position.set(-9.4,1,-2),M.rotation.y=Math.PI/2.2;const b=p(2.8,11,"#C4B5FD",3.5);b.position.set(9.4,1.6,-2.6),b.rotation.y=-Math.PI/2.3;const v=p(3.6,10.5,"#463F7A",1.8);v.position.set(-8.9,1.1,3.6),v.lookAt(0,.3,0);const g=p(3.6,10.5,"#524B8A",1.95);g.position.set(8.9,1.2,3.6),g.lookAt(0,.3,0);const w=42*Math.PI/180,S=7.4,T=Math.sin(w)*S,P=Math.cos(w)*S,x=m(5.5,11);x.position.set(-T,.2,P),x.lookAt(0,.2,0);const R=m(5.5,11);R.position.set(T,.2,P),R.lookAt(0,.2,0);const B=p(3.6,7.2,"#9D9AB5",1.55);B.position.set(1.6,2.8,9.6),B.lookAt(0,0,0);const D=p(3.8,5.8,"#9A96C4",1.75);D.position.set(-1.9,3.2,9.4),D.lookAt(0,0,0);const k=p(7.6,3,"#6E56CF",1.9);k.position.set(2.2,-5.8,6.4),k.lookAt(0,0,0);const Z=p(16,16,"#18142C",1);Z.position.set(0,-6.8,0),Z.rotation.x=-Math.PI/2;const G=new Mi(e),ae=G.fromScene(t,.035);for(const H of o)H.dispose();for(const H of n)H.dispose();return G.dispose(),{pmremTarget:ae,envMap:ae.texture,softboxTexture:s}}function Ic(e,t){const s=Math.max(0,Math.min(1,e));for(let n=0;n<Is.length-1;n++){const a=Is[n],i=Is[n+1];if(s<=i.progress){const r=i.progress-a.progress||1,c=Math.max(0,Math.min(1,(s-a.progress)/r)),h=c*c*(3-2*c);return t.lerpColors(a.color,i.color,h),a.fogDensity+(i.fogDensity-a.fogDensity)*h}}const o=Is[Is.length-1];return t.copy(o.color),o.fogDensity}function Ec(e,t){const s=Math.max(0,Math.min(1,e));for(let o=0;o<Ks.length-1;o++){const n=Ks[o],a=Ks[o+1];if(s<=a.progress){const i=a.progress-n.progress||1,r=Math.max(0,Math.min(1,(s-n.progress)/i)),c=r*r*(3-2*r);t.lerpColors(n.color,a.color,c);return}}t.copy(Ks[Ks.length-1].color)}function Rc(e,t){const{pmremTarget:s,envMap:o,softboxTexture:n}=Cc(e);t.environment=o,t.environmentIntensity=1.25;const a=new E("#07070D"),i=new Ma(460557,Is[0].fogDensity);t.background=a,t.fog=i;const r=new ya(14208767,2.4);r.position.set(5,6,-4),r.castShadow=!1,t.add(r);const c=new ya(7231183,2.25);c.position.set(-6,2.5,-3.5),c.castShadow=!1,t.add(c);const h=new vi(12891645,1.5,14,1.8);h.position.set(1.6,1.1,4.4),t.add(h);let d=Number.NaN,u=Number.NaN;const l=(v,g)=>{const w=Number.isFinite(v)?v:0,S=Number.isFinite(g)?g:0;Math.abs(w-d)<1e-4&&Math.abs(S-u)<1e-4||(d=w,u=S,h.position.set(w*3.5+1.6,S*2.2+1.1,4.4))};let p=Number.NaN,m=Number.NaN,f=-1,y=null;return{envMap:o,keyRim:r,counterRim:c,cursorLight:h,updatePointer:l,updateAtmosphere:(v,g,w=0)=>{const S=Number.isFinite(g)?Math.max(0,Math.min(1,g)):0,T=Number.isFinite(w)?w:0;if(v===y&&Math.abs(S-p)<1e-4&&Math.abs(T-m)<.001)return;v!==y&&(f=-1,y=v),p=S,m=T;const P=Ic(S,Ts),x=ra(S),R=pa(S),B=R?R.localT:0,D=P+x*.012,k=Ts.getHex();v.background instanceof E?k!==f&&v.background.copy(Ts):(a.copy(Ts),v.background=a),v.fog instanceof Ma?(k!==f&&v.fog.color.copy(Ts),v.fog.density=D):(i.color.copy(Ts),i.density=D,v.fog=i),r.intensity=2.4+x*1.2,c.intensity=2.25+x*1.15,v.environmentIntensity=1.25+x*.33,h.intensity=1.5+x*.8,Ec(S,fr),c.color.copy(fr);const Z=S*Math.PI*1.4,G=Math.sin(B*Math.PI*2)*x*1.15,ae=Math.sin(T*.65)*.08,H=5*Math.cos(Z*.25)+1.8*Math.sin(Z*.5),de=6-Math.sin(Z)*.85+ae,V=-4+Math.sin(Z*.35)*1.1,Se=Math.cos(G),ce=Math.sin(G);r.position.set(H*Se-V*ce,de,H*ce+V*Se);const me=-6*Math.cos(Z*.22)-1.2*Math.sin(Z*.45),N=2.5+Math.cos(Z*.7)*.75-ae,ee=-3.5-Math.cos(Z*.3)*.9,Q=Math.cos(-G),ge=Math.sin(-G);c.position.set(me*Q-ee*ge,N,me*ge+ee*Q),f=k},dispose:()=>{t.environment===o&&(t.environment=null);const v=[r,c,h];for(const g of v)t.remove(g),g.dispose();n.dispose(),s.dispose()}}}const Ut=640,ao=960,Wr=768,Nc=1152,U={backdropTop:"#0B0B17",backdropMid:"#131126",backdropBottom:"#090A14",coolMistPearl:"#ECEAF4",silverLavender:"#9D9AB5",smokedAmethyst:"#6E56CF",electricIris:"#9B87F5",softVioletGlow:"#C4B5FD",frameStroke:"rgba(196, 181, 253, 0.38)",hairlineSoft:"rgba(196, 181, 253, 0.26)",gridLine:"rgba(157, 154, 181, 0.22)"},kc='"Playfair Display", "Cormorant Garamond", Georgia, "Times New Roman", serif',tt='"JetBrains Mono", "SF Mono", "Fira Code", ui-monospace, Menlo, monospace',Fc='"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif',I={x:48,y:216,w:544,h:522};function Bc(e,t){const s=e.createLinearGradient(0,0,0,ao);s.addColorStop(0,U.backdropTop),s.addColorStop(.48,U.backdropMid),s.addColorStop(1,U.backdropBottom),e.fillStyle=s,e.fillRect(0,0,Ut,ao);const o=e.createRadialGradient(Ut*.5,ao*.46,24,Ut*.5,ao*.46,360);o.addColorStop(0,"rgba(110, 86, 207, 0.15)"),o.addColorStop(.55,"rgba(24, 20, 44, 0.08)"),o.addColorStop(1,"rgba(7, 7, 13, 0)"),e.fillStyle=o,e.fillRect(0,0,Ut,ao);const n=e.createRadialGradient(Ut*.5,ao*.5,Ut*.28,Ut*.5,ao*.5,ao*.64);n.addColorStop(0,"rgba(7, 7, 13, 0)"),n.addColorStop(1,"rgba(7, 7, 13, 0.52)"),e.fillStyle=n,e.fillRect(0,0,Ut,ao);const a=24,i=Ut-a*2,r=ao-a*2;e.strokeStyle=U.frameStroke,e.lineWidth=1,e.strokeRect(a+.5,a+.5,i-1,r-1);const c=12,h=[[a,a,1,1],[Ut-a,a,-1,1],[a,ao-a,1,-1],[Ut-a,ao-a,-1,-1]];e.strokeStyle="rgba(196, 181, 253, 0.78)",e.lineWidth=1.25;for(const[p,m,f,y]of h)e.beginPath(),e.moveTo(p,m+y*c),e.lineTo(p,m),e.lineTo(p+f*c,m),e.stroke(),e.beginPath(),e.moveTo(p-f*6,m),e.lineTo(p-f*2,m),e.moveTo(p,m-y*6),e.lineTo(p,m-y*2),e.stroke();e.save(),e.font=`600 18px ${tt}`,e.fillStyle=U.softVioletGlow,e.textBaseline="middle",e.textAlign="left",e.fillText(t.index,48,68),e.strokeStyle="rgba(155, 135, 245, 0.55)",e.lineWidth=1,e.beginPath(),e.moveTo(84,68),e.lineTo(132,68),e.stroke(),e.font=`500 11px ${tt}`,e.fillStyle=U.silverLavender,e.textAlign="right",e.fillText(`PLATE // ${t.index}`,Ut-48,68),e.font=`700 36px ${kc}`,e.fillStyle=U.coolMistPearl,e.textAlign="left",e.textBaseline="alphabetic",e.fillText(t.title,48,128),e.font=`500 13px ${tt}`,e.fillStyle=U.silverLavender,e.fillText(t.subtitle,49,162),e.strokeStyle=U.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(48,192.5),e.lineTo(Ut-48,192.5),e.stroke(),e.strokeStyle=U.electricIris,e.lineWidth=2,e.beginPath(),e.moveTo(48,192.5),e.lineTo(96,192.5),e.stroke(),e.fillStyle="rgba(7, 7, 13, 0.48)",e.fillRect(I.x,I.y,I.w,I.h),e.strokeStyle="rgba(157, 154, 181, 0.26)",e.lineWidth=1,e.strokeRect(I.x+.5,I.y+.5,I.w-1,I.h-1);const d=7;e.strokeStyle="rgba(196, 181, 253, 0.45)";const u=[[I.x,I.y,1,1],[I.x+I.w,I.y,-1,1],[I.x,I.y+I.h,1,-1],[I.x+I.w,I.y+I.h,-1,-1]];for(const[p,m,f,y]of u)e.beginPath(),e.moveTo(p,m+y*d),e.lineTo(p,m),e.lineTo(p+f*d,m),e.stroke();e.strokeStyle=U.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(48,762.5),e.lineTo(Ut-48,762.5),e.stroke(),e.font=`500 11px ${tt}`,e.fillStyle="rgba(157, 154, 181, 0.82)",e.textAlign="left",e.fillText("SYSTEM SPECIFICATION",48,796),e.fillText("ARCHITECTURE",332,796),e.font=`500 13px ${tt}`,e.fillStyle=U.coolMistPearl,e.fillText(t.metaLeft,48,822),e.fillText(t.metaRight,332,822);const l=890;e.strokeStyle="rgba(157, 154, 181, 0.34)",e.lineWidth=1,e.beginPath(),e.moveTo(48,l),e.lineTo(220,l),e.stroke();for(let p=0;p<=8;p++){const m=48+p*21.5,f=p%4===0?6:3;e.beginPath(),e.moveTo(m,l-f),e.lineTo(m,l+1),e.stroke()}e.font=`500 10px ${tt}`,e.fillStyle="rgba(157, 154, 181, 0.75)",e.textAlign="right",e.fillText(t.id.toUpperCase(),Ut-48,l+3),e.restore()}function _c(e,t,s,o,n,a){const i=Math.min(a,o/2,n/2);e.beginPath(),e.moveTo(t+i,s),e.lineTo(t+o-i,s),e.quadraticCurveTo(t+o,s,t+o,s+i),e.lineTo(t+o,s+n-i),e.quadraticCurveTo(t+o,s+n,t+o-i,s+n),e.lineTo(t+i,s+n),e.quadraticCurveTo(t,s+n,t,s+n-i),e.lineTo(t,s+i),e.quadraticCurveTo(t,s,t+i,s),e.closePath()}function Dc(e){e.save(),e.beginPath(),e.rect(I.x+1,I.y+1,I.w-2,I.h-2),e.clip(),e.strokeStyle=U.gridLine,e.lineWidth=1;for(let u=I.x+48;u<I.x+I.w;u+=48)e.beginPath(),e.moveTo(u+.5,I.y),e.lineTo(u+.5,I.y+I.h),e.stroke();e.font=`500 11px ${tt}`,e.fillStyle=U.silverLavender,e.fillText("VOLUMETRIC B-SCAN STACK // Z = 01..14",I.x+22,I.y+28);const t=14,s=I.x+40,o=I.w-92,n=96;for(let u=0;u<t;u++){const l=u/(t-1),p=(1-l)*24,m=I.y+108+l*168,f=[],y=[];for(let M=0;M<=n;M++){const b=M/n,v=s+p+b*o,g=(b-.41)/.085,w=(b-.62)/.075,S=(b-.27)/.06,T=34*Math.exp(-(g*g)),P=22*Math.exp(-(w*w)),x=12*Math.exp(-(S*S)),R=.35+.65*Math.sin(Math.PI*(.15+.72*l)),B=Math.sin(b*28+u*.9)*1.6,D=m-(T+P+x)*R+B,k=(b-.5)/.14,Z=20*Math.exp(-(k*k)),G=m-34+Z*(.5+.5*l)+Math.cos(b*18+u)*1.1;f.push([v,D]),y.push([v,G])}e.beginPath(),e.moveTo(f[0][0],f[0][1]);for(let M=1;M<f.length;M++)e.lineTo(f[M][0],f[M][1]);if(e.lineTo(f[f.length-1][0],m+26),e.lineTo(f[0][0],m+26),e.closePath(),e.fillStyle="rgba(11, 11, 23, 0.9)",e.fill(),u%2===0||u===t-1){e.beginPath(),e.moveTo(y[0][0],y[0][1]);for(let M=1;M<y.length;M++)e.lineTo(y[M][0],y[M][1]);e.strokeStyle=u===t-1?"rgba(157, 154, 181, 0.66)":"rgba(157, 154, 181, 0.28)",e.lineWidth=1,e.stroke()}e.beginPath(),e.moveTo(f[0][0],f[0][1]);for(let M=1;M<f.length;M++)e.lineTo(f[M][0],f[M][1]);u===t-1?(e.strokeStyle=U.coolMistPearl,e.lineWidth=2.1):u>=t-5?(e.strokeStyle=U.electricIris,e.lineWidth=1.4):(e.strokeStyle=U.smokedAmethyst,e.lineWidth=1.1),e.stroke()}const a=I.y+306;e.strokeStyle=U.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(I.x+20,a),e.lineTo(I.x+I.w-20,a),e.stroke(),e.font=`500 11px ${tt}`,e.fillStyle=U.silverLavender,e.fillText("RPE SURFACE",I.x+22,a+24),e.textAlign="right",e.fillStyle=U.softVioletGlow,e.fillText("ILLUSTRATIVE",I.x+I.w-22,a+24),e.textAlign="left";const i=I.x+36,r=a+38,c=I.w-72,h=152;e.fillStyle="rgba(14, 15, 31, 0.72)",e.fillRect(i,r,c,h),e.strokeStyle="rgba(155, 135, 245, 0.36)",e.strokeRect(i+.5,r+.5,c-1,h-1),e.strokeStyle="rgba(157, 154, 181, 0.26)",e.beginPath(),e.moveTo(i+c*.5,r),e.lineTo(i+c*.5,r+h),e.moveTo(i,r+h*.5),e.lineTo(i+c,r+h*.5),e.stroke();const d=[{cx:i+c*.4,cy:r+h*.52,rx:98,ry:56,rings:6,angle:-.18},{cx:i+c*.67,cy:r+h*.46,rx:68,ry:42,rings:5,angle:.22}];for(const u of d){for(let l=u.rings;l>=1;l--){const p=l/u.rings;e.save(),e.translate(u.cx,u.cy),e.rotate(u.angle),e.beginPath();const m=48;for(let f=0;f<=m;f++){const y=f/m*Math.PI*2,M=1+.06*Math.sin(y*3+l)+.04*Math.cos(y*2),b=Math.cos(y)*u.rx*p*M,v=Math.sin(y)*u.ry*p*M;f===0?e.moveTo(b,v):e.lineTo(b,v)}e.closePath(),l===1?(e.fillStyle="rgba(236, 234, 244, 0.16)",e.fill(),e.strokeStyle=U.coolMistPearl,e.lineWidth=1.5):l<=3?(e.strokeStyle=U.electricIris,e.lineWidth=1.2):(e.strokeStyle="rgba(110, 86, 207, 0.78)",e.lineWidth=1),e.stroke(),e.restore()}e.fillStyle=U.coolMistPearl,e.beginPath(),e.arc(u.cx,u.cy,2.5,0,Math.PI*2),e.fill()}e.restore()}function Lc(e){e.save(),e.beginPath(),e.rect(I.x+1,I.y+1,I.w-2,I.h-2),e.clip(),e.fillStyle="rgba(157, 154, 181, 0.25)";for(let g=I.x+28;g<I.x+I.w-16;g+=28)for(let w=I.y+28;w<I.y+I.h-16;w+=28)e.fillRect(g,w,1.5,1.5);e.font=`500 11px ${tt}`,e.fillStyle=U.silverLavender,e.fillText("SERVICE OVERVIEW // AMQP + REST",I.x+22,I.y+28);const t=(g,w,S,T,P,x,R=!1)=>{e.fillStyle=R?"rgba(24, 20, 44, 0.94)":"rgba(14, 15, 31, 0.94)",_c(e,g,w,S,T,4),e.fill(),e.strokeStyle=R?U.electricIris:"rgba(196, 181, 253, 0.46)",e.lineWidth=R?1.5:1,e.stroke(),e.fillStyle=R?U.coolMistPearl:U.electricIris,e.beginPath(),e.arc(g+12,w+14,2.5,0,Math.PI*2),e.fill(),e.font=`600 13px ${Fc}`,e.fillStyle=U.coolMistPearl,e.textAlign="center",e.fillText(P,g+S/2,w+T*.48),e.font=`500 10px ${tt}`,e.fillStyle=U.silverLavender,e.fillText(x,g+S/2,w+T*.78),e.textAlign="left"},s=(g,w)=>{e.fillStyle=U.coolMistPearl,e.beginPath(),e.arc(g,w,2.5,0,Math.PI*2),e.fill()},o={x:I.x+172,y:I.y+52,w:200,h:56},n=I.y+188,a=114,i=72,r=16,c=I.x+(I.w-(a*4+r*3))/2,h=[{title:"AUTH",sub:"JWT · RBAC",x:c,accent:!1},{title:"DEVICE",sub:"FASTAPI · IOT",x:c+(a+r),accent:!1},{title:"MONITOR",sub:"ALERTS",x:c+(a+r)*2,accent:!1},{title:"CHAT",sub:"PHI-3 LLM",x:c+(a+r)*3,accent:!0}],d=I.y+382,u=216,l=68,p={x:I.x+44,y:d,w:u,h:l},m={x:I.x+I.w-44-u,y:d,w:u,h:l},f=I.y+146,y=o.x+o.w/2,M=o.y+o.h;e.strokeStyle="rgba(196, 181, 253, 0.56)",e.lineWidth=1.1,e.beginPath(),e.moveTo(y,M),e.lineTo(y,f),e.moveTo(h[0].x+a/2,f),e.lineTo(h[3].x+a/2,f);for(const g of h){const w=g.x+a/2;e.moveTo(w,f),e.lineTo(w,n)}e.stroke();const b=I.y+314,v=I.y+340;e.strokeStyle="rgba(155, 135, 245, 0.74)",e.lineWidth=1.2,e.beginPath();for(const g of[0,1,2,3]){const w=h[g].x+a/2-12;e.moveTo(w,n+i),e.lineTo(w,b)}e.moveTo(h[0].x+a/2-12,b),e.lineTo(h[3].x+a/2-12,b),e.moveTo(p.x+p.w*.45,b),e.lineTo(p.x+p.w*.45,p.y),e.stroke(),e.strokeStyle="rgba(157, 154, 181, 0.54)",e.lineWidth=1.1,e.setLineDash([4,3]),e.beginPath();for(const g of[0,1,2]){const w=h[g].x+a/2+14;e.moveTo(w,n+i),e.lineTo(w,v)}e.moveTo(h[0].x+a/2+14,v),e.lineTo(m.x+m.w*.55,v),e.moveTo(m.x+m.w*.55,v),e.lineTo(m.x+m.w*.55,m.y),e.stroke(),e.setLineDash([]),t(o.x,o.y,o.w,o.h,"TRAEFIK","REVERSE PROXY · JWT",!0),s(y,M);for(const g of h)t(g.x,n,a,i,g.title,g.sub,g.accent),s(g.x+a/2,n);t(p.x,p.y,p.w,p.h,"RABBITMQ","AMQP EVENT BROKER",!0),t(m.x,m.y,m.w,m.h,"POSTGRES","RELATIONAL STORE",!1),s(p.x+p.w*.45,p.y),s(m.x+m.w*.55,m.y),e.font=`500 10px ${tt}`,e.fillStyle=U.softVioletGlow,e.fillText("HTTP ROUTE",y+10,I.y+132),e.fillStyle=U.silverLavender,e.fillText("QUEUE",h[3].x+a/2-2,b-7),e.fillText("SQL",m.x+m.w*.55+10,v+14),e.restore()}function Gc(e){e.save(),e.beginPath(),e.rect(I.x+1,I.y+1,I.w-2,I.h-2),e.clip();const t=I.x+24,s=I.y+44,o=I.w-48,n=166;e.font=`500 11px ${tt}`,e.fillStyle=U.silverLavender,e.fillText("CARDIAC TELEMETRY // ECG + SPO2",t,I.y+28),e.textAlign="right",e.fillStyle=U.softVioletGlow,e.fillText("ILLUSTRATIVE",t+o,I.y+28),e.textAlign="left",e.fillStyle="rgba(11, 11, 23, 0.72)",e.fillRect(t,s,o,n),e.strokeStyle="rgba(157, 154, 181, 0.32)",e.lineWidth=1,e.strokeRect(t+.5,s+.5,o-1,n-1),e.strokeStyle=U.gridLine;for(let m=t+36;m<t+o;m+=36)e.beginPath(),e.moveTo(m+.5,s),e.lineTo(m+.5,s+n),e.stroke();for(let m=s+33;m<s+n;m+=33)e.beginPath(),e.moveTo(t,m+.5),e.lineTo(t+o,m+.5),e.stroke();const a=s+72;e.beginPath();const i=260;for(let m=0;m<=i;m++){const f=m/i,y=t+8+f*(o-16),M=f*4.4%1;let b=0;if(M>.12&&M<.22)b=-8*Math.sin((M-.12)/.1*Math.PI);else if(M>=.27&&M<.31)b=10*((M-.27)/.04);else if(M>=.31&&M<.35){const g=(M-.31)/.04;b=10-62*(g<.5?g*2:(1-g)*2)}else if(M>=.35&&M<.4){const g=(M-.35)/.05;b=16*Math.sin(g*Math.PI)}else M>=.5&&M<.68&&(b=-14*Math.sin((M-.5)/.18*Math.PI));const v=a+b;m===0?e.moveTo(y,v):e.lineTo(y,v)}e.strokeStyle="rgba(155, 135, 245, 0.46)",e.lineWidth=4,e.stroke(),e.strokeStyle=U.coolMistPearl,e.lineWidth=1.6,e.stroke();const r=s+132;e.beginPath();for(let m=0;m<=i;m++){const f=m/i,y=t+8+f*(o-16),M=(f*4.4+.85)%1,b=(M-.24)/.11,v=(M-.48)/.14,g=Math.exp(-(b*b))*20+Math.exp(-(v*v))*8,w=r-g;m===0?e.moveTo(y,w):e.lineTo(y,w)}e.strokeStyle=U.electricIris,e.lineWidth=1.35,e.stroke();const c=I.y+236;e.strokeStyle=U.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(t,c),e.lineTo(t+o,c),e.stroke(),e.font=`500 11px ${tt}`,e.fillStyle=U.silverLavender,e.fillText("LIME FEATURE ATTRIBUTION // XGBOOST",t,c+26),e.textAlign="right",e.fillStyle=U.softVioletGlow,e.fillText("ONE TEST CASE",t+o,c+26),e.textAlign="left";const h=I.x+336,d=760,u=c+56,l=34;e.strokeStyle="rgba(196, 181, 253, 0.46)",e.beginPath(),e.moveTo(h+.5,c+40),e.lineTo(h+.5,u+l*5+22),e.stroke(),e.font=`500 10px ${tt}`,e.fillStyle="rgba(157, 154, 181, 0.82)",e.textAlign="center",e.fillText("0.00",h,u+l*5+36),e.fillText("-0.1",h-d*.1,u+l*5+36),e.fillText("+0.1",h+d*.1,u+l*5+36),e.textAlign="left",[{label:"MIN O2 SATURATION",weight:.124},{label:"MAX HEART RATE",weight:-.088},{label:"MEAN TEMPERATURE",weight:-.073},{label:"MEAN HEART RATE",weight:-.0546},{label:"MAX DIASTOLIC BP",weight:.05},{label:"MIN TEMPERATURE",weight:-.043}].forEach((m,f)=>{const y=u+f*l;e.strokeStyle="rgba(157, 154, 181, 0.19)",e.beginPath(),e.moveTo(t,y+7),e.lineTo(t+o,y+7),e.stroke(),e.font=`500 11px ${tt}`,e.fillStyle=U.coolMistPearl,e.textAlign="left",e.fillText(m.label,t,y+11);const M=Math.abs(m.weight)*d,b=12,v=m.weight>=0?h:h-M;e.fillStyle=m.weight>=0?"rgba(155, 135, 245, 0.36)":"rgba(110, 86, 207, 0.32)",e.fillRect(v,y+1,M,b),e.strokeStyle=m.weight>=0?U.softVioletGlow:U.smokedAmethyst,e.lineWidth=1.2,e.strokeRect(v+.5,y+1.5,M-1,b-1);const g=`${m.weight>=0?"+":""}${m.weight.toFixed(2)}`;e.font=`500 11px ${tt}`,e.fillStyle=m.weight>=0?U.softVioletGlow:U.silverLavender,m.weight>=0?(e.textAlign="left",e.fillText(g,v+M+8,y+11)):(e.textAlign="right",e.fillText(g,v-8,y+11))}),e.restore()}function Bn(e,t,s){if(e.children!==null){for(const r of e.children)if(t.x>=r.x&&t.x<=r.x+r.w&&t.y>=r.y&&t.y<=r.y+r.h){Bn(r,t,s);return}return}if(e.point===null||e.depth>=s){e.point=t;return}const o=e.w/2,n=e.h/2,a=e.depth+1;e.children=[{x:e.x,y:e.y,w:o,h:n,depth:a,point:null,children:null},{x:e.x+o,y:e.y,w:o,h:n,depth:a,point:null,children:null},{x:e.x,y:e.y+n,w:o,h:n,depth:a,point:null,children:null},{x:e.x+o,y:e.y+n,w:o,h:n,depth:a,point:null,children:null}];const i=e.point;e.point=null,Bn(e,i,s),Bn(e,t,s)}function zc(e){e.save(),e.beginPath(),e.rect(I.x+1,I.y+1,I.w-2,I.h-2),e.clip(),e.font=`500 11px ${tt}`,e.fillStyle=U.silverLavender,e.fillText("POINT QUADTREE SPATIAL PARTITION",I.x+24,I.y+28),e.textAlign="right",e.fillStyle=U.softVioletGlow,e.fillText("RADIUS SEARCH",I.x+I.w-24,I.y+28),e.textAlign="left";const t=420,s=I.x+(I.w-t)/2,o=I.y+48;e.fillStyle="rgba(11, 11, 23, 0.78)",e.fillRect(s,o,t,t),e.strokeStyle="rgba(196, 181, 253, 0.52)",e.lineWidth=1.2,e.strokeRect(s+.5,o+.5,t-1,t-1);const n=[[.14,.18],[.24,.32],[.39,.21],[.72,.16],[.85,.28],[.64,.34],[.17,.61],[.31,.74],[.19,.84],[.81,.79],[.69,.86],[.88,.62],[.44,.43],[.49,.51],[.54,.47],[.58,.55],[.47,.61],[.61,.46],[.52,.64],[.38,.53],[.66,.59],[.42,.57]],a={x:s,y:o,w:t,h:t,depth:0,point:null,children:null},i=n.map(([p,m])=>({x:s+p*t,y:o+m*t}));for(const p of i)Bn(a,p,5);const r=p=>{if(!p.children)return;const m=p.x+p.w/2,f=p.y+p.h/2,y=Math.max(.24,.58-p.depth*.08);e.strokeStyle=`rgba(196, 181, 253, ${y.toFixed(2)})`,e.lineWidth=p.depth===0?1.2:1,e.beginPath(),e.moveTo(m,p.y),e.lineTo(m,p.y+p.h),e.moveTo(p.x,f),e.lineTo(p.x+p.w,f),e.stroke();for(const M of p.children)r(M)};r(a);const c=s+.51*t,h=o+.53*t,d=.175*t,u=e.createRadialGradient(c,h,6,c,h,d);u.addColorStop(0,"rgba(155, 135, 245, 0.22)"),u.addColorStop(1,"rgba(110, 86, 207, 0.05)"),e.fillStyle=u,e.beginPath(),e.arc(c,h,d,0,Math.PI*2),e.fill(),e.strokeStyle=U.softVioletGlow,e.lineWidth=1.4,e.setLineDash([5,4]),e.beginPath(),e.arc(c,h,d,0,Math.PI*2),e.stroke(),e.setLineDash([]);let l=0;for(const p of i)Math.hypot(p.x-c,p.y-h)<=d?(l++,e.strokeStyle="rgba(236, 234, 244, 0.46)",e.lineWidth=1,e.beginPath(),e.moveTo(c,h),e.lineTo(p.x,p.y),e.stroke(),e.strokeStyle=U.electricIris,e.lineWidth=1.3,e.beginPath(),e.arc(p.x,p.y,6,0,Math.PI*2),e.stroke(),e.fillStyle=U.coolMistPearl,e.beginPath(),e.arc(p.x,p.y,3,0,Math.PI*2),e.fill()):(e.fillStyle="rgba(157, 154, 181, 0.78)",e.beginPath(),e.arc(p.x,p.y,3,0,Math.PI*2),e.fill());e.strokeStyle=U.coolMistPearl,e.lineWidth=1.5,e.beginPath(),e.moveTo(c-7,h),e.lineTo(c+7,h),e.moveTo(c,h-7),e.lineTo(c,h+7),e.stroke(),e.font=`500 11px ${tt}`,e.fillStyle=U.softVioletGlow,e.fillText(`POINTS IN RADIUS: ${l}`,s,o+t+28),e.restore()}function Oc(e){e.save(),e.beginPath(),e.rect(I.x+1,I.y+1,I.w-2,I.h-2),e.clip(),e.font=`500 11px ${tt}`,e.fillStyle=U.silverLavender,e.fillText("64-BIT SIMD MMX DATAPATH // 4×16-BIT LANES",I.x+22,I.y+28);const t=4,s=104,o=18,n=t*s+(t-1)*o,a=I.x+(I.w-n)/2,i=I.y+48,r=34;e.fillStyle="rgba(14, 15, 31, 0.9)",e.fillRect(a,i,n,r),e.strokeStyle="rgba(196, 181, 253, 0.56)",e.lineWidth=1.2,e.strokeRect(a+.5,i+.5,n-1,r-1);const c=I.y+102;e.fillRect(a,c,n,r),e.strokeRect(a+.5,c+.5,n-1,r-1);const h=["[63:48]","[47:32]","[31:16]","[15:00]"],d=I.y+172,u=44,l=I.y+248;e.fillStyle="rgba(24, 20, 44, 0.94)",e.fillRect(a,l,n,r),e.strokeStyle=U.electricIris,e.lineWidth=1.4,e.strokeRect(a+.5,l+.5,n-1,r-1);for(let P=0;P<t;P++){const x=a+P*(s+o),R=x+s/2;if(P>0){const B=x-o/2;e.strokeStyle="rgba(157, 154, 181, 0.38)",e.lineWidth=1,e.beginPath(),e.moveTo(B,i),e.lineTo(B,i+r),e.moveTo(B,c),e.lineTo(B,c+r),e.moveTo(B,l),e.lineTo(B,l+r),e.stroke()}e.font=`500 10px ${tt}`,e.fillStyle=U.coolMistPearl,e.textAlign="center",e.fillText(`A${3-P} ${h[P]}`,R,i+21),e.fillText(`B${3-P} ${h[P]}`,R,c+21),e.fillStyle=U.softVioletGlow,e.fillText(`OUT${3-P}`,R,l+21),e.strokeStyle="rgba(196, 181, 253, 0.54)",e.lineWidth=1.1,e.beginPath(),e.moveTo(R-18,i+r),e.lineTo(R-18,d),e.moveTo(R+18,c+r),e.lineTo(R+18,d),e.moveTo(R,d+u),e.lineTo(R,l),e.stroke(),e.fillStyle="rgba(14, 15, 31, 0.96)",e.beginPath(),e.moveTo(x+4,d),e.lineTo(x+s-4,d),e.lineTo(x+s-14,d+u),e.lineTo(x+14,d+u),e.closePath(),e.fill(),e.strokeStyle=U.electricIris,e.lineWidth=1.3,e.stroke(),e.font=`600 11px ${tt}`,e.fillStyle=U.coolMistPearl,e.fillText(`ALU ${3-P}`,R,d+20),e.font=`500 9px ${tt}`,e.fillStyle=U.silverLavender,e.fillText("PADDW",R,d+34)}e.textAlign="left";const p=I.y+312;e.strokeStyle=U.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(I.x+22,p),e.lineTo(I.x+I.w-22,p),e.stroke(),e.font=`500 11px ${tt}`,e.fillStyle=U.silverLavender,e.fillText("TIMING AT 100 MHZ // ILLUSTRATIVE",I.x+22,p+24);const m=I.x+22,f=I.x+114,y=I.w-138,M=6,b=y/M;e.strokeStyle="rgba(157, 154, 181, 0.26)",e.setLineDash([3,3]);for(let P=0;P<=M;P++){const x=f+P*b;e.beginPath(),e.moveTo(x,p+40),e.lineTo(x,p+190),e.stroke()}e.setLineDash([]);const v=p+58;e.font=`500 11px ${tt}`,e.fillStyle=U.silverLavender,e.fillText("CLK",m,v+4),e.strokeStyle=U.silverLavender,e.lineWidth=1.2,e.beginPath();for(let P=0;P<M;P++){const x=f+P*b,R=x+b*.5,B=x+b;P===0&&e.moveTo(x,v+10),e.lineTo(x,v-10),e.lineTo(R,v-10),e.lineTo(R,v+10),e.lineTo(B,v+10)}e.stroke();const g=p+100;e.fillStyle=U.softVioletGlow,e.fillText("SIMD_EN",m,g+4),e.strokeStyle=U.electricIris,e.lineWidth=1.4,e.beginPath(),e.moveTo(f,g+10),e.lineTo(f+b,g+10),e.lineTo(f+b,g-10),e.lineTo(f+b*5,g-10),e.lineTo(f+b*5,g+10),e.lineTo(f+y,g+10),e.stroke();const w=p+142;e.fillStyle=U.silverLavender,e.fillText("VALID",m,w+4),e.strokeStyle=U.softVioletGlow,e.lineWidth=1.3,e.beginPath(),e.moveTo(f,w+10),e.lineTo(f+b*2,w+10),e.lineTo(f+b*2,w-10),e.lineTo(f+b*5.4,w-10),e.lineTo(f+b*5.4,w+10),e.lineTo(f+y,w+10),e.stroke();const S=p+182;e.fillStyle=U.coolMistPearl,e.fillText("DATA64",m,S+4);const T=["IDLE","0x4A10","0x8F2C","0xC4B5","0xECEA","SYNC"];e.strokeStyle=U.coolMistPearl,e.lineWidth=1.25;for(let P=0;P<M;P++){const x=f+P*b,R=x+b,B=5;e.beginPath(),e.moveTo(x,S),e.lineTo(x+B,S-11),e.lineTo(R-B,S-11),e.lineTo(R,S),e.lineTo(R-B,S+11),e.lineTo(x+B,S+11),e.closePath(),e.fillStyle=P>=1&&P<=4?"rgba(155, 135, 245, 0.14)":"rgba(14, 15, 31, 0.6)",e.fill(),e.stroke(),e.font=`500 9px ${tt}`,e.fillStyle=U.coolMistPearl,e.textAlign="center",e.fillText(T[P],(x+R)/2,S+3)}e.textAlign="left",e.restore()}function Wc(e){e.save(),e.beginPath(),e.rect(I.x+1,I.y+1,I.w-2,I.h-2),e.clip(),e.font=`500 11px ${tt}`,e.fillStyle=U.silverLavender,e.fillText("RACE TRACK // ILLUSTRATIVE",I.x+22,I.y+28);const t=I.y+56,s=I.x+I.w*.5,o=I.y+286;e.strokeStyle="rgba(157, 154, 181, 0.24)",e.lineWidth=1;for(let v=-6;v<=6;v++)e.beginPath(),e.moveTo(s+v*24,t),e.lineTo(s+v*84,o),e.stroke();for(let v=0;v<=6;v++){const g=Math.pow(v/6,1.7),w=t+g*(o-t);e.beginPath(),e.moveTo(I.x+20,w),e.lineTo(I.x+I.w-20,w),e.stroke()}const n=120,a=[],i=[],r=[];for(let v=0;v<=n;v++){const g=v/n*Math.PI*2,w=1+.24*Math.cos(g*2)-.16*Math.sin(g*3)+.1*Math.cos(g*4+.6),S=Math.cos(g)*w*185,T=Math.sin(g)*w*145,P=Math.sin(g*2+.5)*18,x=.01,R=1+.24*Math.cos((g+x)*2)-.16*Math.sin((g+x)*3)+.1*Math.cos((g+x)*4+.6),B=Math.cos(g+x)*R*185-S,D=Math.sin(g+x)*R*145-T,k=Math.hypot(B,D)||1,Z=-D/k,G=B/k,ae=(de,V,Se)=>{const N=V*.54-Se*.84,Q=390/(V*.84+Se*.54+460);return[s+de*Q,I.y+178+N*Q*.85]},H=17;r.push(ae(S,P,T)),a.push(ae(S-Z*H,P,T-G*H)),i.push(ae(S+Z*H,P,T+G*H))}e.strokeStyle="rgba(110, 86, 207, 0.66)",e.lineWidth=1;for(let v=0;v<n;v+=3)e.beginPath(),e.moveTo(a[v][0],a[v][1]),e.lineTo(i[v][0],i[v][1]),e.stroke();const c=(v,g,w,S=!1)=>{e.beginPath(),e.moveTo(v[0][0],v[0][1]);for(let T=1;T<v.length;T++)e.lineTo(v[T][0],v[T][1]);e.strokeStyle=g,e.lineWidth=w,S&&e.setLineDash([4,4]),e.stroke(),e.setLineDash([])};c(i,U.coolMistPearl,1.5),c(a,U.electricIris,1.3),c(r,"rgba(196, 181, 253, 0.56)",1,!0);const h=r[18];e.fillStyle=U.coolMistPearl,e.beginPath(),e.arc(h[0],h[1],3.5,0,Math.PI*2),e.fill(),e.font=`500 10px ${tt}`,e.fillStyle=U.softVioletGlow;const d=I.y+306;e.strokeStyle=U.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(I.x+22,d),e.lineTo(I.x+I.w-22,d),e.stroke(),e.font=`500 11px ${tt}`,e.fillStyle=U.silverLavender,e.fillText("CAR // ILLUSTRATIVE",I.x+22,d+24);const u=I.x+30,l=d+38,p=I.w-60,m=152;e.fillStyle="rgba(11, 11, 23, 0.72)",e.fillRect(u,l,p,m),e.strokeStyle="rgba(157, 154, 181, 0.30)",e.strokeRect(u+.5,l+.5,p-1,m-1),e.strokeStyle=U.gridLine;for(let v=u+32;v<u+p;v+=32)e.beginPath(),e.moveTo(v+.5,l),e.lineTo(v+.5,l+m),e.stroke();for(let v=l+25;v<l+m;v+=25)e.beginPath(),e.moveTo(u,v+.5),e.lineTo(u+p,v+.5),e.stroke();const f=l+118,y=u+66;e.strokeStyle=U.coolMistPearl,e.lineWidth=1.6,e.beginPath(),e.moveTo(y+10,f-6),e.lineTo(y+72,f-14),e.lineTo(y+148,f-28),e.lineTo(y+178,f-46),e.lineTo(y+216,f-48),e.lineTo(y+306,f-28),e.lineTo(y+332,f-52),e.lineTo(y+354,f-52),e.lineTo(y+346,f-10),e.lineTo(y+10,f-6),e.stroke();const M=[{cx:y+78,cy:f-18,r:22},{cx:y+294,cy:f-20,r:24}];for(const v of M)e.fillStyle="rgba(11, 11, 23, 0.9)",e.beginPath(),e.arc(v.cx,v.cy,v.r,0,Math.PI*2),e.fill(),e.strokeStyle=U.softVioletGlow,e.lineWidth=1.4,e.stroke(),e.strokeStyle="rgba(157, 154, 181, 0.56)",e.lineWidth=1,e.beginPath(),e.arc(v.cx,v.cy,v.r*.48,0,Math.PI*2),e.stroke();[0,14,28].forEach((v,g)=>{const w=f-34-v;e.strokeStyle=g===0?U.electricIris:"rgba(196, 181, 253, 0.54)",e.lineWidth=g===0?1.3:1,e.beginPath(),e.moveTo(u+14,w+18),e.bezierCurveTo(y+84,w+12,y+178,w-26+v*.25,u+p-14,w-14),e.stroke()}),e.restore()}const Uc=[{id:"oct-3d-drusen",index:"01",title:"OCT 3D DRUSEN",subtitle:"RESUNET · DINOV3 · RPE",metaLeft:"3D VOLUMETRIC SEGMENTATION",metaRight:"MACULAR OCT · RPE LAYER",drawDiagram:Dc},{id:"energy-management-system",index:"02",title:"ENERGY SYSTEM",subtitle:"FASTAPI · RABBITMQ · PHI-3",metaLeft:"DISTRIBUTED MICROSERVICES",metaRight:"TRAEFIK · AMQP · POSTGRES",drawDiagram:Lc},{id:"icu-los-predictor",index:"03",title:"ICU PREDICTOR",subtitle:"MIMIC-III · XGBOOST · LIME",metaLeft:"CLINICAL LOS REGRESSION",metaRight:"MIMIC-III · LIME XAI",drawDiagram:Gc},{id:"ride-sharing-app",index:"04",title:"RIDE SHARING",subtitle:"QUADTREE · SPRING · VAADIN",metaLeft:"SPATIAL PROXIMITY INDEX",metaRight:"SPRING BOOT · VAADIN UI",drawDiagram:zc},{id:"fpga-mmx-embedded",index:"05",title:"SILICON & EMBEDDED",subtitle:"VHDL MMX · MIPS · C++",metaLeft:"64-BIT SIMD VHDL CORE",metaRight:"FPGA · MIPS · C++",drawDiagram:Oc},{id:"tropical-grandprix",index:"06",title:"GRAND PRIX 3D",subtitle:"C++ · OPENGL · BLENDER",metaLeft:"REAL-TIME 3D RENDERER",metaRight:"C++ · OPENGL · SHADERS",drawDiagram:Wc}],gr=512/Wr;function Vc(e){if(e.resolutionScale!==void 0&&Number.isFinite(e.resolutionScale))return Math.max(.5,Math.min(1,e.resolutionScale));if(e.isMobile!==void 0)return e.isMobile?gr:1;if(typeof window<"u"){const t=window.innerWidth<768,s=typeof navigator<"u"&&navigator.maxTouchPoints>0&&(window.devicePixelRatio||1)<=1.5;if(t||s)return gr}return 1}function Hc(e=4){return Number.isFinite(e)?Math.max(1,Math.min(4,Math.floor(e))):4}function Yc(e,t={}){const s=Vc(t),o=Hc(t.maxAnisotropy),n=document.createElement("canvas");n.width=Math.round(Wr*s),n.height=Math.round(Nc*s);const a=n.getContext("2d");if(!a)throw new Error(`Unable to acquire 2D context for gallery plate "${e.id}"`);const i=n.width/Ut,r=n.height/ao;a.scale(i,r),Bc(a,e),e.drawDiagram(a);const c=new us(n);c.colorSpace=ms,c.anisotropy=o,c.minFilter=Wn,c.magFilter=es,c.needsUpdate=!0;const h=c.dispose.bind(c);return c.dispose=()=>{h(),n.width=0,n.height=0},c}function Xc(e={}){const t={};for(const s of Uc)t[s.id]=Yc(s,e);return t}function qc(e=4){return Number.isFinite(e)?Math.max(1,Math.min(4,Math.floor(e))):4}function Ur(e){let t=e>>>0;return()=>{t=t+1831565813|0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function $c(e,t){const s=document.createElement("canvas");s.width=e,s.height=t;const o=s.getContext("2d");if(!o)throw new Error("Unable to acquire 2D canvas context for procedural PBR texture");return{canvas:s,ctx:o}}function Un(e,t,s,{wrapS:o,wrapT:n,anisotropy:a=4,colorSpace:i=fs}){const r=new Tr(e,t,s,Pr,Er);return r.wrapS=o,r.wrapT=n,r.anisotropy=a,r.colorSpace=i,r.minFilter=Wn,r.magFilter=es,r.generateMipmaps=!0,r.flipY=!1,r.unpackAlignment=4,r.needsUpdate=!0,r}function Zc(e,{wrapS:t,wrapT:s,anisotropy:o=4,colorSpace:n=fs}){const a=new us(e);a.wrapS=t,a.wrapT=s,a.anisotropy=o,a.colorSpace=n,a.minFilter=Wn,a.magFilter=es,a.generateMipmaps=!0,a.needsUpdate=!0;const i=a.dispose.bind(a);return a.dispose=()=>{i(),e.width=0,e.height=0},a}function zo(e){return e<=0?0:e>=255?255:e|0}function ro(e,t,s){const o=Math.max(0,Math.min(1,(s-e)/(t-e)));return o*o*(3-2*o)}function Mr(e,t,s,o){const n=t-1,a=s*2+1;let i=new Float32Array(e),r=new Float32Array(t);for(let c=0;c<o;c++){for(let d=0;d<t;d++){let u=0;for(let l=-s;l<=s;l++)u+=i[d+l&n];r[d]=u/a}const h=i;i=r,r=h}return i}function jc(e){const t=Ur(5351169),s=e-1,o=6,n=new Float32Array(o*e),a=new Float32Array(e);for(let l=0;l<o;l++){for(let b=0;b<e;b++)a[b]=t()*2-1;const p=Mr(a,e,9,3),m=l*e,f=t()*Math.PI*2,y=t()*Math.PI*2,M=t()*Math.PI*2;for(let b=0;b<e;b++){const v=2*Math.PI*b/e,g=.45*Math.sin(v*1+f)+.32*Math.sin(v*2+y)+.23*Math.sin(v*4+M);n[m+b]=p[b]*1.15+g*.45}}const i=new Float32Array(e);for(let l=0;l<e;l++)i[l]=t()*2-1;const r=Mr(i,e,4,3),c=new Float32Array(e),h=[{freq:3,amp:.34,phase:.4},{freq:7,amp:.24,phase:1.9},{freq:13,amp:.16,phase:3.1},{freq:21,amp:.11,phase:.8},{freq:31,amp:.07,phase:2.5}];for(let l=0;l<e;l++){const p=2*Math.PI*l/e;let m=0;for(const f of h)m+=f.amp*Math.sin(p*f.freq+f.phase);c[l]=m*.72+r[l]*.85}const d=new Int32Array(o);for(let l=0;l<o;l++)d[l]=(t()*e|0)&s;const u=new Float32Array(e*e);for(let l=0;l<e;l++){const p=l*e,m=2*Math.PI*l/e,f=c[l],y=.5+.5*Math.sin(m*2+.3),M=.5+.5*Math.cos(m*3+1.4),b=.5+.5*Math.sin(m*5+2.6),v=.5+.5*Math.cos(m*8+.9),g=.5+.5*Math.sin(m*11+4.1),w=.5+.5*Math.cos(m*15+2.2),S=1/(y+M+b+v+g+w),T=d[0],P=d[1],x=d[2],R=d[3],B=d[4],D=d[5];for(let k=0;k<e;k++){const Z=(y*n[0*e+(k+T&s)]+M*n[1*e+(k+P&s)]+b*n[2*e+(k+x&s)]+v*n[3*e+(k+R&s)]+g*n[4*e+(k+B&s)]+w*n[5*e+(k+D&s)])*S;u[p+k]=f*.68+Z*.32}}return u}function Qc(e,t,s){const o=new Uint8Array(t*t*4),n=t-1,a=.08,i=.36;for(let r=0;r<t;r++){const c=r*t,h=(r-1&n)*t,d=(r+1&n)*t,u=(t-1-r)*t;for(let l=0;l<t;l++){const p=l-1&n,m=l+1&n,f=(e[c+m]-e[c+p])*a,y=(e[d+l]-e[h+l])*i,M=1/Math.sqrt(f*f+y*y+1),b=-f*M,v=-y*M,g=M,w=(u+l)*4;o[w]=zo(128+b*127),o[w+1]=zo(128+v*127),o[w+2]=zo(128+g*127),o[w+3]=255}}return Un(o,t,t,{wrapS:ds,wrapT:ds,anisotropy:s,colorSpace:fs})}function Kc(e,t,s){const n=new Uint8Array(262144),a=t-1,i=.68,r=.32;for(let c=0;c<256;c++){const h=c*2&a,d=h+1&a,u=h*t,l=d*t,m=(.5+.5*Math.sin(2*Math.PI*2*c/256+.8)-.5)*.2,f=(255-c)*256;for(let y=0;y<256;y++){const M=y*2&a,b=M+1&a,v=(e[u+M]+e[u+b]+e[l+M]+e[l+b])*.25,g=Math.max(0,Math.min(1,.5+v*.35+m)),w=zo((i+g*r)*255),S=(f+y)*4;n[S]=w,n[S+1]=w,n[S+2]=w,n[S+3]=255}}return Un(n,256,256,{wrapS:ds,wrapT:ds,anisotropy:s,colorSpace:fs})}function Jc(e=512,t=4){const{canvas:s,ctx:o}=$c(e,e),n=Ur(12667905);o.fillStyle="rgb(10, 10, 10)",o.fillRect(0,0,e,e),o.strokeStyle="rgb(22, 22, 22)",o.lineWidth=1,o.beginPath();for(let u=0;u<e;u+=32)o.moveTo(u+.5,0),o.lineTo(u+.5,e),o.moveTo(0,u+.5),o.lineTo(e,u+.5);o.stroke();const a=(u,l,p,m,f)=>{for(let y=-e;y<=e;y+=e)if(!(m+y<0||l+y>e))for(let M=-e;M<=e;M+=e)p+M<0||u+M>e||f(M,y)},i=[{x:24,y:24,w:120,h:96,c:16},{x:296,y:40,w:168,h:112,c:20},{x:56,y:280,w:156,h:140,c:18},{x:320,y:312,w:144,h:132,c:16}];o.fillStyle="rgb(30, 30, 30)",o.strokeStyle="rgb(76, 76, 76)",o.lineWidth=1.35;for(const u of i)o.beginPath(),o.moveTo(u.x+u.c,u.y),o.lineTo(u.x+u.w,u.y),o.lineTo(u.x+u.w,u.y+u.h-u.c),o.lineTo(u.x+u.w-u.c,u.y+u.h),o.lineTo(u.x,u.y+u.h),o.lineTo(u.x,u.y+u.c),o.closePath(),o.fill(),o.stroke();const r=(u,l,p,m,f)=>{o.strokeStyle=`rgb(${f}, ${f}, ${f})`,o.lineWidth=m,o.lineJoin="miter",o.lineCap="square";let y=1/0,M=1/0,b=-1/0,v=-1/0;for(let S=0;S<u.length;S++){const[T,P]=u[S];T<y&&(y=T),P<M&&(M=P),T>b&&(b=T),P>v&&(v=P)}const g=(l-1)*p/2,w=(S,T)=>{a(S-4,T-4,S+4,T+4,(P,x)=>{o.fillStyle="rgb(236, 236, 236)",o.beginPath(),o.arc(S+P,T+x,3.6,0,Math.PI*2),o.fill(),o.fillStyle="rgb(6, 6, 6)",o.beginPath(),o.arc(S+P,T+x,1.5,0,Math.PI*2),o.fill()})};for(let S=0;S<l;S++){const T=S*p-g,P=m;a(y+T-P,M+T-P,b+T+P,v+T+P,(k,Z)=>{o.beginPath();for(let G=0;G<u.length;G++){const[ae,H]=u[G],de=ae+T+k,V=H+T+Z;G===0?o.moveTo(de,V):o.lineTo(de,V)}o.stroke()});const[x,R]=u[0],[B,D]=u[u.length-1];w(x+T,R+T),w(B+T,D+T)}};r([[48,80],[160,80],[208,128],[208,240],[256,288],[384,288]],5,6,2.1,224),r([[80,448],[80,336],[128,288],[128,192],[176,144],[304,144]],4,5.5,1.8,198),r([[368,48],[368,144],[416,192],[416,368],[368,416],[240,416]],4,5.5,1.75,206),r([[16,208],[96,208],[128,240],[128,256],[288,256],[336,208],[480,208]],3,5,1.5,178),r([[240,-32],[240,48],[272,80],[272,176]],3,5,1.4,172),r([[-32,384],[48,384],[80,352],[192,352],[224,384],[224,480]],3,5,1.4,172);const c=(u,l,p,m)=>{o.fillStyle="rgb(36, 36, 36)",o.fillRect(u-p,l-p,p*2,p*2),o.strokeStyle="rgb(118, 118, 118)",o.lineWidth=1.3,o.strokeRect(u-p,l-p,p*2,p*2);const f=p*.48;o.fillStyle="rgb(190, 190, 190)",o.fillRect(u-f,l-f,f*2,f*2),o.fillStyle="rgb(242, 242, 242)";const y=p*1.44,M=y/Math.max(1,m-1);for(let b=0;b<m;b++){const v=-y/2+b*M;o.fillRect(u+v-2.2,l-p-6,4.4,8),o.fillRect(u+v-2.2,l+p-2,4.4,8),o.fillRect(u-p-6,l+v-2.2,8,4.4),o.fillRect(u+p-2,l+v-2.2,8,4.4)}};c(104,80,26,6),c(384,384,30,7);const h=336,d=96;o.strokeStyle="rgb(94, 94, 94)",o.lineWidth=1.1,o.strokeRect(h-10,d-10,84,84);for(let u=0;u<6;u++)for(let l=0;l<6;l++){const p=h+l*12.5,m=d+u*12.5;o.fillStyle=(l+u)%3===0?"rgb(236, 236, 236)":"rgb(190, 190, 190)",o.beginPath(),o.arc(p,m,2.4,0,Math.PI*2),o.fill()}for(let u=0;u<42;u++){const l=16+(n()*30|0)*16,p=16+(n()*30|0)*16,m=2.8+n()*1.3;o.fillStyle="rgb(220, 220, 220)",o.beginPath(),o.arc(l,p,m,0,Math.PI*2),o.fill(),o.fillStyle="rgb(6, 6, 6)",o.beginPath(),o.arc(l,p,m*.42,0,Math.PI*2),o.fill()}return Zc(s,{wrapS:ds,wrapT:ds,anisotropy:t,colorSpace:fs})}function eh(e=512,t=256,s=4){const o=new Uint8Array(e*t*4);let n=2654435769;const a=()=>(n^=n<<13,n^=n>>>17,n^=n<<5,(n>>>0&65535)/65535),i=64,r=32,c=new Float32Array(i*r);for(let A=0;A<c.length;A++)c[A]=a();const h=(A,K)=>{const Ne=(A%i+i)%i,Ee=(K%r+r)%r,oe=Ne|0,O=Ee|0,We=(oe+1)%i,F=(O+1)%r,fe=Ne-oe,ve=Ee-O,Pe=fe*fe*(3-2*fe),Ue=ve*ve*(3-2*ve),st=O*i,Ae=F*i,X=c[st+oe],se=c[st+We],ye=c[Ae+oe],De=c[Ae+We],J=X+(se-X)*Pe,Fe=ye+(De-ye)*Pe;return J+(Fe-J)*Ue},d=(A,K)=>h(A*.055,K*.085)*.52+h(A*.13+17.3,K*.19+9.1)*.3+h(A*.29+41.7,K*.39+23.4)*.18,u=new Float32Array(e),l=new Float32Array(e),p=new Float32Array(e),m=new Float32Array(e),f=new Float32Array(e),y=new Float32Array(e),M=new Float32Array(e),b=new Float32Array(e),v=new Float32Array(e),g=new Float32Array(e),w=new Float32Array(e),S=new Float32Array(e),T=new Float32Array(e),P=new Float32Array(e),x=new Float32Array(e),R=new Float32Array(t);let B=1;for(let A=0;A<e;A++){const K=.9+.2*a();B=B*.55+K*.45,P[A]=B}const D=1/(e-1);for(let A=0;A<e;A++){const K=A*D,Ne=K-.5,Ee=Ne*Ne;x[A]=ro(.015,.11,K)*(1-ro(.89,.985,K));const oe=-64*Ee,O=Math.exp(-Ee/.0085),We=22*O,F=Math.abs(Ne)-.16,fe=Math.exp(-(F*F)/.016),ve=1.6*Math.sin(K*Math.PI*5+.5)+.9*Math.sin(K*Math.PI*11+1.9)+(h(A*.09,2.4)-.5)*2.1,Pe=K-.355,Ue=K-.445,st=K-.518,Ae=K-.625,X=K-.265,se=9.5*Math.exp(-(Pe*Pe)/85e-5),ye=16.5*Math.exp(-(Ue*Ue)/.0022),De=20.5*Math.exp(-(st*st)/.0014),J=12*Math.exp(-(Ae*Ae)/.0013),Fe=4*Math.exp(-(X*X)/75e-5),Xe=(h(A*.08+5.1,14.2)-.5)*1.9,Ge=Math.min(28,se+ye+De+J+Fe),bt=72+oe+We+ve,Tt=(10.5+4*Math.exp(-((K-.13)*(K-.13))/.055))*(1-.78*O),Nt=(14.5+4.5*fe)*(1-.74*O),Be=(11.5+2.5*fe)*(1-.68*O),be=(9.5+1.5*fe)*(1-.6*O),Le=6.5*(1-.35*O);u[A]=bt,l[A]=u[A]+Tt,p[A]=l[A]+Nt*.82,m[A]=p[A]+Be*.85,f[A]=m[A]+be+Le*.45-Ge*.16,g[A]=Math.max(.2,1-.76*O),w[A]=Math.max(.24,1-.66*O);const pt=174-10*Ee+.85*Math.sin(K*Math.PI*4+.3)+(h(A*.06,22.8)-.5)*1.4;v[A]=pt,b[A]=pt-2.6-Ge+Xe*(.45+.55*Math.min(1,Ge/10)),M[A]=b[A]-(8.8-1.5*Math.min(1,Ge/24))+Xe*.25,y[A]=M[A]-5.2,S[A]=Ge>1.2?Math.min(1,Ge/14):0}for(let A=1;A<e-1;A++)T[A]=Math.min(1,Math.abs(b[A+1]-b[A-1])*.42);for(let A=0;A<t;A++)R[A]=ro(8,30,A)*(1-ro(t-30,t-4,A));const k=18,Z=16,G=k+Z,ae=new Float32Array(G),H=new Float32Array(G),de=new Float32Array(G),V=new Float32Array(G),Se=new Float32Array(G),ce=new Float32Array(G),me=new Float32Array(G),N=new Float32Array(G),ee=new Float32Array(G);for(let A=0;A<G;A++){const K=A>=k,Ne=K?A-k:A,Ee=K?Z:k,oe=(a()-.5)*.65,O=28+(Ne+.5+oe)/Ee*(e-56),We=Math.max(0,Math.min(e-1,Math.round(O))),F=v[We],fe=K?13+a()*14:6.5+a()*6.5,ve=K?6.5+a()*6:3.4+a()*3,Pe=K?F+26+a()*20:F+9.5+a()*11;ae[A]=O,H[A]=Pe,de[A]=1/(fe*fe),V[A]=1/(ve*ve),me[A]=O-fe*1.25,N[A]=O+fe*1.25,Se[A]=Pe-ve*1.25,ce[A]=Pe+ve*1.25,ee[A]=K?.85+a()*.14:.72+a()*.2}const Q=1/(1.8*1.8),ge=11*(1.8*1.8),L=1/(5.2*5.2),$=11*(5.2*5.2),he=1/(5.8*5.8),ue=11*(5.8*5.8),pe=1/(4.8*4.8),W=11*(4.8*4.8),q=1/(3.8*3.8),Me=11*(3.8*3.8),Re=1/(2.8*2.8),Te=11*(2.8*2.8),Ye=1/(1.45*1.45),qe=11*(1.45*1.45),Oe=1/(1.65*1.65),nt=11*(1.65*1.65),Ie=1/9,le=99,xe=1/(1.5*1.5),Ze=11*(1.5*1.5),ot=1/42;for(let A=0;A<t;A++){const K=R[A],Ne=.92+.08*Math.sin(A*1.65+.4),Ee=(t-1-A)*e,oe=[];for(let F=0;F<G;F++)A>=Se[F]&&A<=ce[F]&&oe.push(F);const O=oe.length;let We=1;for(let F=0;F<e;F++){const fe=K*x[F],ve=(Ee+F)*4;if(fe<=.002){o[ve]=14,o[ve+1]=16,o[ve+2]=24,o[ve+3]=0;continue}const Pe=u[F],Ue=l[F],st=p[F],Ae=m[F],X=f[F],se=y[F],ye=M[F],De=b[F],J=v[F],Fe=A-Pe,Xe=A-Ue,Ge=A-st,bt=A-Ae,Tt=A-X,Nt=A-se,Be=A-ye,be=A-De,Le=A-J,pt=Fe*Fe,je=Xe*Xe,dt=Ge*Ge,mt=bt*bt,Gt=Tt*Tt,Ht=Nt*Nt,Ve=Be*Be,ne=be*be,ht=Le*Le,Pt=pt<ge?Math.exp(-pt*Q):0,ft=pt<$?Math.exp(-((Fe-2.4)*(Fe-2.4))*L)*g[F]:0,_=je<ue?Math.exp(-je*he)*w[F]:0,we=dt<W?Math.exp(-dt*pe):0,$e=mt<Me?Math.exp(-mt*q):0,lt=Gt<Te?Math.exp(-Gt*Re):0,vt=Ht<qe?Math.exp(-Ht*Ye):0,$t=Ve<nt?Math.exp(-Ve*Oe):0,zt=ne<le?Math.exp(-ne*Ie):0,uo=ht<Ze?Math.exp(-ht*xe):0;let Qe=.5;A>Pe-3&&A<246&&(Qe=d(F,A));const _t=.74+.26*(Math.sin(Fe*1.85+Qe*2.2)*Ne),at=S[F];let Zt=0;at>0&&A>De&&A<J&&(Zt=ro(De+.5,De+4,A)*(1-ro(J-2,J+.2,A))*at*(.28+.42*Qe));let jt=0;A>Pe-2&&A<X+4&&(jt=ro(Pe-1,Pe+4,A)*(1-ro(X-.5,X+4,A)));let Ot=0;A>X-1&&A<se+2&&(Ot=ro(X,X+5,A)*(1-ro(se-3.5,se+1.5,A)));const Qt=1-.44*$e;let kt=0,So=0;if(A>J-.5){const re=A-J,Ke=Math.exp(-re*ot),eo=1-ro(208,248,A),Po=Math.exp(-re*.22)*.35,mo=.22+.92*Qe;let fo=0;for(let os=0;os<O;os++){const Bo=oe[os];if(F<me[Bo]||F>N[Bo])continue;const pn=F-ae[Bo],dn=A-H[Bo],mn=pn*pn*de[Bo]+dn*dn*V[Bo];if(mn<1.38){const Hn=(Qe-.5)*.36,Yn=Math.sqrt(Math.max(0,mn))+Hn,fn=(1-ro(.24,.96,Yn))*ee[Bo];fn>fo&&(fo=fn)}}const Ws=1-.28*at-.22*T[F],Vn=1-fo*.88;kt=Ke*eo*(Po+mo*.62)*Vn*Ws,So=Ke*eo*fo}const Dt=a(),To=a(),zs=a(),Vo=.58+.86*(Dt*To*.42+zs*.58),ts=(We*.3+Vo*.7)*P[F];We=Vo;const Os=Pt*.92+$t*1.18+zt*1.12+vt*.4+uo*.5,j=Math.min(1,Os*ts),_e=(ft*.78*_t+_*.36*Qt+we*.58*_t+lt*.62+jt*(.28+.16*Qe)*Qt)*(1-Ot*.88),rt=Ot*(.048+.042*Qe)*Vo,Wt=Math.min(1,(_e+rt)*ts),gt=Math.min(1,Zt*ts),Jt=Math.min(1,kt*(.78+.44*Vo)),Ft=Math.min(1,Math.max(j*.98,Wt*.8+Jt*.64+gt*.38));let it=14,St=16,ut=24;if(Ft<.36){const re=Ft/.36;it=14+re*76,St=16+re*79,ut=24+re*90}else if(Ft<.72){const re=(Ft-.36)/.36;it=90+re*94,St=95+re*91,ut=114+re*86}else{const re=(Ft-.72)/.28;it=184+re*52,St=186+re*48,ut=200+re*44}const Lt=Math.min(.18,zt*.16);if(Lt>.002&&(it=it*(1-Lt)+128*Lt,St=St*(1-Lt)+98*Lt,ut=ut*(1-Lt)+216*Lt),gt>.01){const re=Math.min(.55,gt*.75);it=it*(1-re)+46*re,St=St*(1-re)+37*re,ut=ut*(1-re)+74*re}if(So>.02){const re=1-Math.min(.9,So*.9);it*=re,St*=re,ut*=re}const po=Math.min(1,j*.96+Wt*.74+Jt*.68+gt*.54+Ot*.16);o[ve]=zo(it),o[ve+1]=zo(St),o[ve+2]=zo(ut),o[ve+3]=zo(po*fe*255)}}return Un(o,e,t,{wrapS:_s,wrapT:_s,anisotropy:s,colorSpace:ms})}function th(e=64){const t=new Uint8Array(e*e*4),s=(e-1)/2,o=1/(e*.48),n=o*o;for(let a=0;a<e;a++){const i=a-s,r=i*i,c=a*e;for(let h=0;h<e;h++){const d=h-s,u=(d*d+r)*n;let l=0;if(u<1){const m=Math.sqrt(u),f=Math.exp(-u*18),y=Math.pow(1-m,2.4)*.65,M=1-ro(.84,1,m);l=Math.min(1,(f+y)*M)}const p=(c+h)*4;t[p]=255,t[p+1]=255,t[p+2]=255,t[p+3]=zo(l*255)}}return Un(t,e,e,{wrapS:_s,wrapT:_s,anisotropy:1,colorSpace:ms})}function oh(e=4){const t=qc(e),s=512,o=jc(s);return{brushedNormal:Qc(o,s,t),brushedRoughness:Kc(o,s,t),circuitBump:Jc(512,t),octSlice:eh(512,256,t),particle:th(64)}}function sh(e=4){return Number.isFinite(e)?Math.max(1,Math.min(4,Math.floor(e))):4}function nh(e,t){e.initTexture(t.brushedNormal),e.initTexture(t.brushedRoughness),e.initTexture(t.circuitBump),e.initTexture(t.octSlice),e.initTexture(t.particle);for(const s of Object.values(t.panelTextures))e.initTexture(s)}function ah(e=4,t={}){const s=sh(e),o=oh(s),n={maxAnisotropy:s,isMobile:t.isMobile,resolutionScale:t.resolutionScale},a=Xc(n),i={...o,panelTextures:a,dispose(){o.brushedNormal.dispose(),o.brushedRoughness.dispose(),o.circuitBump.dispose(),o.octSlice.dispose(),o.particle.dispose();for(const r of Object.values(a))r.dispose()}};return t.renderer&&nh(t.renderer,i),i}const En=45,rh=38,Ps=.032,aa=22;function ln(e){return e<0?0:e>1?1:e}function xs(e,t,s){const o=t-e;if(o===0)return s>=t?1:0;const n=ln((s-e)/o);return n*n*(3-2*n)}function ha(e,t,s){const o=t-e;if(o===0)return s>=t?1:0;const n=ln((s-e)/o);return n*n*n*(n*(n*6-15)+10)}function Je(e,t,s){return e+(t-e)*s}function yr(e,t,s,o){o.x=Je(e.x,t.x,s),o.y=Je(e.y,t.y,s),o.z=Je(e.z,t.z,s),o.lookX=Je(e.lookX,t.lookX,s),o.lookY=Je(e.lookY,t.lookY,s),o.lookZ=Je(e.lookZ,t.lookZ,s)}function Rn(e,t,s,o,n){switch(e){case 0:{const a=ha(.06,.21,t);o?(n.x=0,n.y=Je(.15,.28,a)+Math.sin(s*.45)*.02,n.z=Je(6.4,7.1,a)):(n.x=Je(0,.2,a),n.y=Je(.12,.22,a)+Math.sin(s*.45)*.025,n.z=Je(6.85,7.45,a)),n.lookX=0,n.lookY=o?.08:.04,n.lookZ=0;return}case 1:{const a=xs(Vt[0],Vt[1],t);n.x=0,n.y=.05,n.z=o?Je(8.4,8.1,a):Je(7.25,7.05,a),n.lookX=0,n.lookY=o?.05:0,n.lookZ=0;return}case 2:{const a=xs(Vt[1],Vt[2],t);n.x=o?Je(-.18,.18,a):Je(-.42,.42,a),n.y=o?Je(1.22,1.8,a):Je(.92,1.68,a),n.z=o?Je(6.8,6.3,a):Je(5.95,5.45,a),n.lookX=o?0:.12,n.lookY=o?-.1:.06,n.lookZ=0;return}case 3:{const a=xs(Vt[2],Vt[3],t);n.x=o?Je(.24,-.18,a):0,n.y=o?2.1:2.18,n.z=o?9.5:7.35,n.lookX=o?0:-.52,n.lookY=o?-.4:-.2,n.lookZ=0;return}case 4:{const a=xs(Vt[3],Vt[4],t);n.x=0,n.y=o?2.4:2.3,n.z=o?7.2:Je(6.5,6.2,a),n.lookX=o?0:.14,n.lookY=o?.12:.02,n.lookZ=0;return}case 5:{const a=xs(Vt[4],Vt[5],t),i=Math.sin((1-a)*Math.PI*.5)*.45;n.x=i,n.y=Je(-.12,.22,a),n.z=o?Je(8.4,8.8,a):Je(7.1,7.6,a),n.lookX=0,n.lookY=o?-.3:-.26,n.lookZ=0;return}default:{const a=xs(Vt[5],1,t);n.x=0,n.y=o?1.55:Je(1.05,.62,a),n.z=o?7.5:Je(6,5.4,a),n.lookX=0,n.lookY=o?-.35:-.02,n.lookZ=0;return}}}function so(){return new Promise(e=>{if(typeof document<"u"&&document.hidden){window.setTimeout(e,0);return}window.requestAnimationFrame(()=>e())})}class ph{constructor(t,s={}){te(this,"canvas");te(this,"callbacks");te(this,"scene",new Ir);te(this,"camera",new yi(42,1,.1,80));te(this,"raycaster",new wi);te(this,"pointerNdc",new C);te(this,"hitScratch",[]);te(this,"pointer",{x:0,y:0,smoothX:0,smoothY:0,active:!1});te(this,"renderer",null);te(this,"renderTarget",null);te(this,"composer",null);te(this,"renderPass",null);te(this,"bloomPass",null);te(this,"transitionPostPass",null);te(this,"outputPass",null);te(this,"studioRig",null);te(this,"textures",null);te(this,"assemblies",[]);te(this,"sceneAssemblies",[]);te(this,"bridgeAssembly",null);te(this,"onlyChudsAssembly",null);te(this,"galleryAssembly",null);te(this,"capturedIsMobile",null);te(this,"interactiveMeshes",[]);te(this,"progress",0);te(this,"targetProgress",0);te(this,"progressVelocity",0);te(this,"scrollVelocity",0);te(this,"lastReportedProgress",-1);te(this,"lastReportedVelocity",-1);te(this,"elapsedTime",0);te(this,"lastTimestamp",0);te(this,"rafId",0);te(this,"paused",!1);te(this,"disposed",!1);te(this,"initialized",!1);te(this,"renderNeeded",!0);te(this,"isMobile",!1);te(this,"viewportWidth",0);te(this,"viewportHeight",0);te(this,"currentDpr",0);te(this,"canvasRect",null);te(this,"bloomEnabled",!0);te(this,"qualityTier",0);te(this,"currentFps",60);te(this,"frameDeltaRing",new Float64Array(En));te(this,"frameRingIndex",0);te(this,"frameRingCount",0);te(this,"frameDeltaSum",0);te(this,"hoverRaycastPending",!1);te(this,"pointerHoveredIndex",-1);te(this,"pointerHoveredProjectId",null);te(this,"uiHoveredIndex",-1);te(this,"onlyChudsHoveredIndex",-1);te(this,"currentPose",{x:0,y:.12,z:6.85,lookX:0,lookY:.04,lookZ:0});te(this,"blendPoseScratch",{x:0,y:.12,z:6.85,lookX:0,lookY:.04,lookZ:0});te(this,"cameraLookCurrent",new Y(0,0,0));te(this,"handlePointerLeave",()=>{this.hoverRaycastPending=!1,this.clearPointerHover()});te(this,"handleCanvasClick",t=>{var o,n;if(this.disposed||!this.galleryAssembly||this.progress<vn||this.progress>gn)return;const s=this.pickGalleryPanelAtClient(t.clientX,t.clientY);s&&((n=(o=this.callbacks).onPanelSelect)==null||n.call(o,s.projectId))});this.canvas=t,this.callbacks=s,this.isMobile=typeof window<"u"&&window.innerWidth<768,this.camera.position.set(0,this.isMobile?.15:.12,this.isMobile?6.4:6.85),this.camera.lookAt(0,0,0)}async init(){var T,P,x,R,B,D,k,Z,G,ae;if(this.initialized||this.disposed)return;const t=Math.max(1,this.canvas.clientWidth||window.innerWidth),s=Math.max(1,this.canvas.clientHeight||window.innerHeight);this.isMobile=window.innerWidth<768;const o=this.computeTargetDpr();wr.enabled=!0;const n=new bi({canvas:this.canvas,antialias:!1,powerPreference:"high-performance",alpha:!1});if(n.debug.checkShaderErrors=!1,n.outputColorSpace=ms,n.toneMapping=br,n.toneMappingExposure=1.12,n.setPixelRatio(o),n.setSize(t,s,!1),n.shadowMap.enabled=!1,this.renderer=n,(P=(T=this.callbacks).onLoadProgress)==null||P.call(T,15,"Renderer"),await so(),this.disposed||(this.studioRig=Rc(n,this.scene),(R=(x=this.callbacks).onLoadProgress)==null||R.call(x,40,"Studio PMREM"),await so(),this.disposed)||(this.textures=ah(),(D=(B=this.callbacks).onLoadProgress)==null||D.call(B,65,"Procedural PBR & Gallery Plates"),await so(),this.disposed))return;const a=Ul(this.textures);if(await so(),this.disposed)return;const i=Ji(this.textures);if(await so(),this.disposed)return;const r=h0(this.textures);if(await so(),this.disposed)return;const c=z0(this.textures);if(await so(),this.disposed)return;const h=T0(this.textures);if(await so(),this.disposed)return;const d=wl(this.textures);if(await so(),this.disposed)return;const u=El(this.textures);if(await so(),this.disposed)return;const l=wc(this.textures);this.onlyChudsAssembly=h,this.galleryAssembly=d,this.interactiveMeshes=d.getInteractiveMeshes(),this.sceneAssemblies=[a,i,r,c,h,d,u],this.bridgeAssembly=l,this.assemblies=[a,i,r,c,h,d,u,l];for(let H=0;H<this.assemblies.length;H++)this.scene.add(this.assemblies[H].group);const p=Math.max(1,Math.floor(t*o)),m=Math.max(1,Math.floor(s*o));let f;try{const H=n.getContext(),de=n.capabilities.isWebGL2?n.extensions.has("EXT_color_buffer_float"):n.extensions.has("EXT_color_buffer_half_float"),V=n.capabilities.isWebGL2&&Number(H.getParameter(H.MAX_SAMPLES))||0,Se=de?Rs:Er,ce=n.capabilities.isWebGL2&&!this.isMobile&&de?Math.min(o>=1.5?2:4,V):0,me=new tn(p,m,{type:Se,samples:ce});f=new Ta(n,me),this.renderTarget=me}catch{this.renderTarget=null,f=new Ta(n)}const y=new Ei(this.scene,this.camera),M=Math.max(1,Math.floor(p*.5)),b=Math.max(1,Math.floor(m*.5)),v=new Ds(new C(M,b),.24,.42,.88),g=v.setSize.bind(v);v.setSize=(H,de)=>{const V=Math.max(1,Math.floor(H*.5)),Se=Math.max(1,Math.floor(de*.5));v.resolution.set(V,Se),g(V,Se)};const w=Tc(),S=new Ii;if(f.addPass(y),f.addPass(v),f.addPass(w),f.addPass(S),this.composer=f,this.renderPass=y,this.bloomPass=v,this.transitionPostPass=w,this.outputPass=S,this.canvas.addEventListener("pointerleave",this.handlePointerLeave),this.canvas.addEventListener("click",this.handleCanvasClick),(Z=(k=this.callbacks).onLoadProgress)==null||Z.call(k,85,"3D Assemblies"),await so(),!this.disposed&&(this.resize(),l.captureKeyframes(this.sceneAssemblies,this.isMobile),this.capturedIsMobile=this.isMobile,await this.prewarmTexturesAndShaders(n),!this.disposed)){this.updateCamera(this.progress,this.isMobile),this.studioRig.updateAtmosphere(this.scene,this.progress,this.elapsedTime);for(let H=0;H<this.assemblies.length;H++)this.assemblies[H].update(this.progress,0,this.pointer,this.isMobile);this.renderNeeded=!0,this.renderFrame(),this.initialized=!0,(ae=(G=this.callbacks).onLoadProgress)==null||ae.call(G,100,"Ready"),this.paused||this.startLoop()}}setProgress(t){this.setTargetProgress(t,!0)}setTargetProgress(t,s=!1){var n,a;const o=ln(Number.isFinite(t)?t:0);if(this.targetProgress=o,s){const i=this.progress;this.progress=o,this.progressVelocity=0,this.scrollVelocity=0,this.renderNeeded=!0,this.syncHoverWindows(i,o),this.lastReportedProgress=this.progress,this.lastReportedVelocity=0,(a=(n=this.callbacks).onProgressUpdate)==null||a.call(n,this.progress,0);return}(Math.abs(o-this.progress)>1e-5||Math.abs(this.progressVelocity)>1e-4)&&(this.renderNeeded=!0)}setPointer(t,s,o){const n=Number.isFinite(t)?Math.max(-1,Math.min(1,t)):0,a=Number.isFinite(s)?Math.max(-1,Math.min(1,s)):0,i=n!==this.pointer.x||a!==this.pointer.y||o!==this.pointer.active;if(this.pointer.x=n,this.pointer.y=a,this.pointer.active=o,i&&(this.renderNeeded=!0),!o){this.hoverRaycastPending=!1,this.clearPointerHover();return}i&&this.progress>=vn&&this.progress<=gn&&(this.hoverRaycastPending=!0)}setHoveredPanelFromUI(t){if(this.uiHoveredIndex=t,this.renderNeeded=!0,!this.galleryAssembly)return;const s=t>=0?t:this.pointerHoveredIndex;this.galleryAssembly.setHoveredIndex(s)}setHoveredOnlyChudsNode(t){this.onlyChudsHoveredIndex=t,this.renderNeeded=!0,this.onlyChudsAssembly&&this.onlyChudsAssembly.setHoveredNode(t)}resize(){if(this.disposed||!this.renderer)return;const t=Math.max(1,this.canvas.clientWidth||window.innerWidth),s=Math.max(1,this.canvas.clientHeight||window.innerHeight);this.isMobile=window.innerWidth<768;const o=this.computeTargetDpr();if(this.canvasRect=this.canvas.getBoundingClientRect(),!(t===this.viewportWidth&&s===this.viewportHeight&&o===this.currentDpr)){if(this.viewportWidth=t,this.viewportHeight=s,this.currentDpr=o,this.camera.aspect=t/s,this.camera.fov=this.isMobile?48:42,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(o),this.renderer.setSize(t,s,!1),this.composer&&(this.composer.setPixelRatio(o),this.composer.setSize(t,s)),this.initialized&&this.bridgeAssembly&&this.capturedIsMobile!==this.isMobile){this.bridgeAssembly.captureKeyframes(this.sceneAssemblies,this.isMobile);for(let n=0;n<this.assemblies.length;n++)this.assemblies[n].update(this.progress,this.elapsedTime,this.pointer,this.isMobile);this.capturedIsMobile=this.isMobile}this.renderNeeded=!0}}setPaused(t){var s,o;if(this.paused=t,t){this.rafId!==0&&(window.cancelAnimationFrame(this.rafId),this.rafId=0);const n=this.progress,a=this.progress!==this.targetProgress||this.progressVelocity!==0||this.scrollVelocity!==0;this.progress=this.targetProgress,this.progressVelocity=0,this.scrollVelocity=0,a&&(this.syncHoverWindows(n,this.progress),this.renderNeeded=!0,(Math.abs(this.progress-this.lastReportedProgress)>1e-6||Math.abs(this.scrollVelocity-this.lastReportedVelocity)>1e-4)&&(this.lastReportedProgress=this.progress,this.lastReportedVelocity=0,(o=(s=this.callbacks).onProgressUpdate)==null||o.call(s,this.progress,0)));return}this.initialized&&!this.disposed&&this.rafId===0&&(this.lastTimestamp=performance.now(),this.renderNeeded=!0,this.startLoop())}getFPS(){return this.currentFps}dispose(){var t,s,o,n,a,i,r,c,h;if(!this.disposed){this.disposed=!0,this.rafId!==0&&(window.cancelAnimationFrame(this.rafId),this.rafId=0),this.canvas.removeEventListener("pointerleave",this.handlePointerLeave),this.canvas.removeEventListener("click",this.handleCanvasClick),this.canvas.style.cursor="";for(let d=0;d<this.assemblies.length;d++)this.scene.remove(this.assemblies[d].group),this.assemblies[d].dispose();this.assemblies=[],this.sceneAssemblies=[],this.bridgeAssembly=null,this.onlyChudsAssembly=null,this.galleryAssembly=null,this.capturedIsMobile=null,this.interactiveMeshes=[],(t=this.studioRig)==null||t.dispose(),this.studioRig=null,(s=this.textures)==null||s.dispose(),this.textures=null,(o=this.renderPass)==null||o.dispose(),(n=this.bloomPass)==null||n.dispose(),(a=this.transitionPostPass)==null||a.dispose(),(i=this.outputPass)==null||i.dispose(),(r=this.renderTarget)==null||r.dispose(),(c=this.composer)==null||c.dispose(),this.renderPass=null,this.bloomPass=null,this.transitionPostPass=null,this.outputPass=null,this.renderTarget=null,this.composer=null,(h=this.renderer)==null||h.dispose(),this.renderer=null}}syncHoverWindows(t,s){var i;s>=vn&&s<=gn?this.pointer.active&&t!==s&&(this.hoverRaycastPending=!0):(this.hoverRaycastPending=!1,this.clearPointerHover());const n=t>=wa&&t<=ba,a=s>=wa&&s<=ba;n&&!a&&this.onlyChudsHoveredIndex!==-1&&(this.onlyChudsHoveredIndex=-1,(i=this.onlyChudsAssembly)==null||i.setHoveredNode(-1))}computeTargetDpr(){if(this.qualityTier>=1)return 1;const t=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches,s=this.isMobile||t;return Math.min(window.devicePixelRatio||1,s?1.5:2)}async prewarmTexturesAndShaders(t){var o,n,a,i;if(this.textures){t.initTexture(this.textures.brushedNormal),t.initTexture(this.textures.brushedRoughness),t.initTexture(this.textures.circuitBump),t.initTexture(this.textures.octSlice),t.initTexture(this.textures.particle);const r=Object.values(this.textures.panelTextures);for(let c=0;c<r.length;c++)t.initTexture(r[c])}const s=[];this.scene.traverse(r=>{s.push({node:r,visible:r.visible}),r.visible=!0});try{this.updateCamera(this.progress,this.isMobile),(o=this.studioRig)==null||o.updateAtmosphere(this.scene,this.progress,0);for(const{group:r}of this.assemblies)r.visible=!1;for(let r=0;r<this.assemblies.length;r++){const{group:c}=this.assemblies[r];c.visible=!0,t.setRenderTarget(((n=this.composer)==null?void 0:n.readBuffer)??null);const h=t.compileAsync(c,this.camera,this.scene);if(t.setRenderTarget(null),await h,await so(),this.disposed||(this.transitionPostPass&&(this.transitionPostPass.enabled=r===this.assemblies.length-1),this.composer?this.composer.render():t.render(this.scene,this.camera),c.visible=!1,(i=(a=this.callbacks).onLoadProgress)==null||i.call(a,85+Math.round(14*(r+1)/this.assemblies.length),"Preparing scenes"),await so(),this.disposed))return}}finally{this.transitionPostPass&&(this.transitionPostPass.enabled=!1);for(let r=0;r<s.length;r++)s[r].node.visible=s[r].visible;if(!this.disposed)for(let r=0;r<this.assemblies.length;r++)this.assemblies[r].update(this.progress,0,this.pointer,this.isMobile)}}startLoop(){this.lastTimestamp=performance.now();const t=s=>{if(this.disposed||this.paused){this.rafId=0;return}if(typeof document<"u"&&document.hidden){this.lastTimestamp=s,this.rafId=window.requestAnimationFrame(t);return}const o=Math.max(1,s-this.lastTimestamp);this.lastTimestamp=s;const n=Math.min(o/1e3,.05);this.elapsedTime+=n,this.recordPerformanceSample(o),this.stepSimulation(n),this.renderFrame(),this.rafId=window.requestAnimationFrame(t)};this.rafId=window.requestAnimationFrame(t)}resetQualityWindow(){this.frameRingIndex=0,this.frameRingCount=0,this.frameDeltaSum=0}recordPerformanceSample(t){var o;if(t>250)return;this.frameRingCount<En?(this.frameDeltaRing[this.frameRingIndex]=t,this.frameDeltaSum+=t,this.frameRingCount++):(this.frameDeltaSum-=this.frameDeltaRing[this.frameRingIndex],this.frameDeltaRing[this.frameRingIndex]=t,this.frameDeltaSum+=t),this.frameRingIndex=(this.frameRingIndex+1)%En;const s=this.frameDeltaSum/this.frameRingCount;if(this.currentFps=s>0?Math.min(144,Math.round(1e3/s)):60,this.frameRingCount>=En&&s>rh)if(this.qualityTier===0){this.qualityTier=1,this.currentDpr=1;const n=this.viewportWidth||Math.max(1,this.canvas.clientWidth||window.innerWidth),a=this.viewportHeight||Math.max(1,this.canvas.clientHeight||window.innerHeight);this.renderer&&(this.renderer.setPixelRatio(1),this.renderer.setSize(n,a,!1)),this.composer&&(this.composer.setPixelRatio(1),this.composer.setSize(n,a)),this.resetQualityWindow()}else this.qualityTier===1&&(this.qualityTier=2,this.bloomEnabled=!1,this.bloomPass&&(this.bloomPass.enabled=!1),this.transitionPostPass&&(this.transitionPostPass.enabled=!1),(o=this.bridgeAssembly)==null||o.setQualityTier(this.qualityTier),this.resetQualityWindow())}stepSimulation(t){var c,h,d,u;const s=this.progress,o=this.progress-this.targetProgress;if(Math.abs(o)<1e-5&&Math.abs(this.progressVelocity)<1e-4)this.progress=this.targetProgress,this.progressVelocity=0;else{const l=Math.exp(-aa*t),p=(this.progressVelocity+aa*o)*t;this.progressVelocity=(this.progressVelocity-aa*p)*l,this.progress=ln(this.targetProgress+(o+p)*l)}this.scrollVelocity=Math.abs(this.progress-s)/Math.max(t,.001),this.progress!==s&&this.syncHoverWindows(s,this.progress),(Math.abs(this.progress-this.lastReportedProgress)>1e-6||Math.abs(this.scrollVelocity-this.lastReportedVelocity)>1e-4)&&(this.lastReportedProgress=this.progress,this.lastReportedVelocity=this.scrollVelocity,(h=(c=this.callbacks).onProgressUpdate)==null||h.call(c,this.progress,this.scrollVelocity));const n=1-Math.exp(-t*8.5),a=this.pointer.active?this.pointer.x:0,i=this.pointer.active?this.pointer.y:0;this.pointer.smoothX=Je(this.pointer.smoothX,a,n),this.pointer.smoothY=Je(this.pointer.smoothY,i,n),(d=this.studioRig)==null||d.updatePointer(this.pointer.smoothX,this.pointer.smoothY),(u=this.studioRig)==null||u.updateAtmosphere(this.scene,this.progress,this.elapsedTime),this.updateCamera(this.progress,this.isMobile);const r=ra(this.progress);if(this.bloomPass&&this.bloomEnabled){const l=.24+r*.24;Math.abs(l-this.bloomPass.strength)>.001&&(this.bloomPass.strength=l)}if(this.transitionPostPass){const l=r>.002&&!this.paused&&this.bloomEnabled;this.transitionPostPass.enabled=l,l&&(this.transitionPostPass.uniforms.uEnergy.value=r,this.transitionPostPass.uniforms.uVelocity.value=this.scrollVelocity,this.transitionPostPass.uniforms.uTime.value=this.elapsedTime,this.transitionPostPass.uniforms.uAspect.value=this.camera.aspect)}for(let l=0;l<this.assemblies.length;l++)this.assemblies[l].update(this.progress,this.elapsedTime,this.pointer,this.isMobile);this.hoverRaycastPending&&(this.hoverRaycastPending=!1,this.updateHoverFromPointerNdc()),this.renderNeeded=!0}renderFrame(){!this.renderNeeded||!this.renderer||this.disposed||this.paused||this.initialized&&typeof document<"u"&&document.hidden||(this.composer?this.composer.render():this.renderer.render(this.scene,this.camera),this.renderNeeded=!1)}evaluateScenePose(t,s){for(let o=0;o<Vt.length;o++){const n=Vt[o];if(t<=n){if(Rn(o,t,this.elapsedTime,s,this.currentPose),o<Vt.length-1&&t>n-Ps){const a=ha(n-Ps,n+Ps,t);Rn(o+1,t,this.elapsedTime,s,this.blendPoseScratch),yr(this.currentPose,this.blendPoseScratch,a,this.currentPose)}else if(o>0){const a=Vt[o-1];if(t<a+Ps){const i=ha(a-Ps,a+Ps,t);Rn(o-1,t,this.elapsedTime,s,this.blendPoseScratch),yr(this.blendPoseScratch,this.currentPose,i,this.currentPose)}}return}}Rn(Vt.length-1,t,this.elapsedTime,s,this.currentPose)}updateCamera(t,s){this.evaluateScenePose(t,s);const o=ra(t),a=(s?48:42)+o*(s?1.6:2.8);Math.abs(a-this.camera.fov)>1e-4&&(this.camera.fov=a,this.camera.updateProjectionMatrix());const i=1-o*.68,r=this.pointer.smoothX*.16*i,c=this.pointer.smoothY*.1*i,h=o*(s?.28:.42);this.camera.position.set(this.currentPose.x+r,this.currentPose.y+c,this.currentPose.z+h),this.cameraLookCurrent.set(this.currentPose.lookX,this.currentPose.lookY,this.currentPose.lookZ);const d=pa(t),u=ln(this.scrollVelocity*14),l=d?Math.sign(d.bridge.torsion)*Math.sin(d.localT*Math.PI)*.02*u:0;this.camera.up.set(Math.sin(l),Math.cos(l),0),this.camera.lookAt(this.cameraLookCurrent)}pickGalleryPanelFromNdc(t,s){if(!this.galleryAssembly||this.interactiveMeshes.length===0||(this.pointerNdc.set(t,s),this.raycaster.setFromCamera(this.pointerNdc,this.camera),this.hitScratch.length=0,this.raycaster.intersectObjects(this.interactiveMeshes,!1,this.hitScratch),this.hitScratch.length===0))return null;const o=this.hitScratch[0].object.userData;return typeof o.projectId!="string"||typeof o.panelIndex!="number"?null:{projectId:o.projectId,panelIndex:o.panelIndex}}pickGalleryPanelAtClient(t,s){const o=this.canvasRect??(this.canvasRect=this.canvas.getBoundingClientRect());if(o.width<=0||o.height<=0)return null;const n=(t-o.left)/o.width*2-1,a=-((s-o.top)/o.height)*2+1;return this.pickGalleryPanelFromNdc(n,a)}updateHoverFromPointerNdc(){var s,o;if(this.disposed||!this.galleryAssembly||!this.pointer.active)return;if(this.progress<vn||this.progress>gn){this.clearPointerHover();return}const t=this.pickGalleryPanelFromNdc(this.pointer.x,this.pointer.y);if(t){this.canvas.style.cursor!=="pointer"&&(this.canvas.style.cursor="pointer"),(t.panelIndex!==this.pointerHoveredIndex||t.projectId!==this.pointerHoveredProjectId)&&(this.pointerHoveredIndex=t.panelIndex,this.pointerHoveredProjectId=t.projectId,this.galleryAssembly.setHoveredIndex(t.panelIndex),(o=(s=this.callbacks).onPanelHover)==null||o.call(s,t.projectId,t.panelIndex));return}this.clearPointerHover()}clearPointerHover(){var t,s,o;this.canvas.style.cursor!==""&&(this.canvas.style.cursor=""),(this.pointerHoveredIndex!==-1||this.pointerHoveredProjectId!==null)&&(this.pointerHoveredIndex=-1,this.pointerHoveredProjectId=null,(t=this.galleryAssembly)==null||t.setHoveredIndex(this.uiHoveredIndex),(o=(s=this.callbacks).onPanelHover)==null||o.call(s,null,-1))}}export{ph as FilmEngine};
