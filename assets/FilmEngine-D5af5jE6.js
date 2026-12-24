var fi=Object.defineProperty;var vi=(e,t,s)=>t in e?fi(e,t,{enumerable:!0,configurable:!0,writable:!0,value:s}):e[t]=s;var le=(e,t,s)=>vi(e,typeof t!="symbol"?t+"":t,s);import{M as H,O as gi,B as kt,F as is,S as lt,U as Dn,V as C,W as en,H as tn,N as Mi,C as yi,R as wi,a as _r,b as Si,L as bi,c as Ti,d as Ai,A as Dr,e as xi,f as Pi,g as Ci,h as R,i as J,j as $t,k as zo,l as he,G as Be,m as Mo,n as fe,o as jt,I as pt,p as Ro,T as Go,q as kr,r as Fo,s as Et,P as to,t as Ei,u as Fs,v as Ls,w as cs,x as Ct,E as qe,y as rn,z as ls,D as jo,J as Ut,K as Br,Q as kn,X as Xt,Y as yo,Z as ln,_ as ba,$ as da,a0 as Ii,a1 as Ri,a2 as Oo,a3 as Lr,a4 as Ns,a5 as Ta,a6 as ms,a7 as Aa,a8 as Fi,a9 as xa,aa as Pa,ab as Ni,ac as zr,ad as _i,ae as Di,af as _s,ag as cn,ah as ma,ai as ki,aj as Bi,ak as Gr,al as Ds,am as Li,an as zi,ao as Gi}from"./vendor-three-CONZNVFQ.js";import{T as Oi,G as vn,a as gn,S as Wt,O as Ca,b as Ea}from"./index-CFv4Vq53.js";import"./vendor-gsap-DdEiTQuA.js";const Or={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class zs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Wi=new gi(-1,1,1,-1,0,1);class Ui extends kt{constructor(){super(),this.setAttribute("position",new is([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new is([0,2,0,0,2,0],2))}}const Hi=new Ui;class fa{constructor(t){this._mesh=new H(Hi,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Wi)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Wr extends zs{constructor(t,s){super(),this.textureID=s!==void 0?s:"tDiffuse",t instanceof lt?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Dn.clone(t.uniforms),this.material=new lt({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new fa(this.material)}render(t,s,o){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=o.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(s),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Ia extends zs{constructor(t,s){super(),this.scene=t,this.camera=s,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,s,o){const n=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,i;this.inverse?(r=0,i=1):(r=1,i=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),a.buffers.stencil.setFunc(n.ALWAYS,r,4294967295),a.buffers.stencil.setClear(i),a.buffers.stencil.setLocked(!0),t.setRenderTarget(o),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(s),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(n.EQUAL,1,4294967295),a.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),a.buffers.stencil.setLocked(!0)}}class Vi extends zs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Ra{constructor(t,s){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),s===void 0){const o=t.getSize(new C);this._width=o.width,this._height=o.height,s=new en(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:tn}),s.texture.name="EffectComposer.rt1"}else this._width=s.width,this._height=s.height;this.renderTarget1=s,this.renderTarget2=s.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Wr(Or),this.copyPass.material.blending=Mi,this.clock=new yi}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,s){this.passes.splice(s,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const s=this.passes.indexOf(t);s!==-1&&this.passes.splice(s,1)}isLastEnabledPass(t){for(let s=t+1;s<this.passes.length;s++)if(this.passes[s].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const s=this.renderer.getRenderTarget();let o=!1;for(let n=0,a=this.passes.length;n<a;n++){const r=this.passes[n];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,o),r.needsSwap){if(o){const i=this.renderer.getContext(),u=this.renderer.state.buffers.stencil;u.setFunc(i.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),u.setFunc(i.EQUAL,1,4294967295)}this.swapBuffers()}Ia!==void 0&&(r instanceof Ia?o=!0:r instanceof Vi&&(o=!1))}}this.renderer.setRenderTarget(s)}reset(t){if(t===void 0){const s=this.renderer.getSize(new C);this._pixelRatio=this.renderer.getPixelRatio(),this._width=s.width,this._height=s.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,s){this._width=t,this._height=s;const o=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(o,n),this.renderTarget2.setSize(o,n);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(o,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Yi={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Xi extends zs{constructor(){super();const t=Yi;this.uniforms=Dn.clone(t.uniforms),this.material=new wi({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new fa(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,s,o){this.uniforms.tDiffuse.value=o.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},_r.getTransfer(this._outputColorSpace)===Si&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===bi?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ti?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ai?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Dr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===xi?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Pi?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ci&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(s),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Zi extends zs{constructor(t,s,o=null,n=null,a=null){super(),this.scene=t,this.camera=s,this.overrideMaterial=o,this.clearColor=n,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new R}render(t,s,o){const n=t.autoClear;t.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:o),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=n}}const $i={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new R(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ks extends zs{constructor(t,s,o,n){super(),this.strength=s!==void 0?s:1,this.radius=o,this.threshold=n,this.resolution=t!==void 0?new C(t.x,t.y):new C(256,256),this.clearColor=new R(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new en(a,r,{type:tn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const p=new en(a,r,{type:tn});p.texture.name="UnrealBloomPass.h"+c,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);const h=new en(a,r,{type:tn});h.texture.name="UnrealBloomPass.v"+c,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),a=Math.round(a/2),r=Math.round(r/2)}const i=$i;this.highPassUniforms=Dn.clone(i.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new lt({uniforms:this.highPassUniforms,vertexShader:i.vertexShader,fragmentShader:i.fragmentShader}),this.separableBlurMaterials=[];const u=[3,5,7,9,11];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(u[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new C(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=s,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const d=Or;this.copyUniforms=Dn.clone(d.uniforms),this.blendMaterial=new lt({uniforms:this.copyUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader,blending:$t,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new R,this.oldClearAlpha=1,this.basic=new zo,this.fsQuad=new fa(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,s){let o=Math.round(t/2),n=Math.round(s/2);this.renderTargetBright.setSize(o,n);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(o,n),this.renderTargetsVertical[a].setSize(o,n),this.separableBlurMaterials[a].uniforms.invSize.value=new C(1/o,1/n),o=Math.round(o/2),n=Math.round(n/2)}render(t,s,o,n,a){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=o.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=o.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let i=this.renderTargetBright;for(let u=0;u<this.nMips;u++)this.fsQuad.material=this.separableBlurMaterials[u],this.separableBlurMaterials[u].uniforms.colorTexture.value=i.texture,this.separableBlurMaterials[u].uniforms.direction.value=ks.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[u]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[u].uniforms.colorTexture.value=this.renderTargetsHorizontal[u].texture,this.separableBlurMaterials[u].uniforms.direction.value=ks.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[u]),t.clear(),this.fsQuad.render(t),i=this.renderTargetsVertical[u];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(o),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeparableBlurMaterial(t){const s=[];for(let o=0;o<t;o++)s.push(.39894*Math.exp(-.5*o*o/(t*t))/t);return new lt({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new C(.5,.5)},direction:{value:new C(.5,.5)},gaussianCoefficients:{value:s}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new lt({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}ks.BlurDirectionX=new C(1,0);ks.BlurDirectionY=new C(0,1);function Zt(e,t=!1){const s=e[0].index!==null,o=new Set(Object.keys(e[0].attributes)),n=new Set(Object.keys(e[0].morphAttributes)),a={},r={},i=e[0].morphTargetsRelative,u=new kt;let l=0;for(let d=0;d<e.length;++d){const c=e[d];let p=0;if(s!==(c.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const h in c.attributes){if(!o.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;a[h]===void 0&&(a[h]=[]),a[h].push(c.attributes[h]),p++}if(p!==o.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(i!==c.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const h in c.morphAttributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;r[h]===void 0&&(r[h]=[]),r[h].push(c.morphAttributes[h])}if(t){let h;if(s)h=c.index.count;else if(c.attributes.position!==void 0)h=c.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;u.addGroup(l,h,d),l+=h}}if(s){let d=0;const c=[];for(let p=0;p<e.length;++p){const h=e[p].index;for(let m=0;m<h.count;++m)c.push(h.getX(m)+d);d+=e[p].attributes.position.count}u.setIndex(c)}for(const d in a){const c=Fa(a[d]);if(!c)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;u.setAttribute(d,c)}for(const d in r){const c=r[d][0].length;if(c===0)break;u.morphAttributes=u.morphAttributes||{},u.morphAttributes[d]=[];for(let p=0;p<c;++p){const h=[];for(let f=0;f<r[d].length;++f)h.push(r[d][f][p]);const m=Fa(h);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;u.morphAttributes[d].push(m)}}return u}function Fa(e){let t,s,o,n=-1,a=0;for(let l=0;l<e.length;++l){const d=e[l];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(s===void 0&&(s=d.itemSize),s!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(o===void 0&&(o=d.normalized),o!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=d.gpuType),n!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=d.count*s}const r=new t(a),i=new he(r,s,o);let u=0;for(let l=0;l<e.length;++l){const d=e[l];if(d.isInterleavedBufferAttribute){const c=u/s;for(let p=0,h=d.count;p<h;p++)for(let m=0;m<s;m++){const f=d.getComponent(p,m);i.setComponent(p+c,m,f)}}else r.set(d.array,u);u+=d.count*s}return n!==void 0&&(i.gpuType=n),i}const bt=[{id:0,pStart:.205,pPeak:.232,pEnd:.26,srcIndex:0,dstIndex:1,srcP:.207,dstP:.256,modeA:0,modeB:2,torsion:2.15,radialBurst:.3,flowAxis:[0,0,1]},{id:1,pStart:.345,pPeak:.372,pEnd:.4,srcIndex:1,dstIndex:2,srcP:.347,dstP:.396,modeA:1,modeB:2,torsion:1.75,radialBurst:.32,flowAxis:[0,1,0]},{id:2,pStart:.47,pPeak:.497,pEnd:.525,srcIndex:2,dstIndex:3,srcP:.472,dstP:.521,modeA:1,modeB:1,torsion:-1.65,radialBurst:.38,flowAxis:[0,1,0]},{id:3,pStart:.595,pPeak:.622,pEnd:.65,srcIndex:3,dstIndex:4,srcP:.597,dstP:.646,modeA:2,modeB:2,torsion:2.25,radialBurst:.36,flowAxis:[0,1,0]},{id:4,pStart:.73,pPeak:.757,pEnd:.785,srcIndex:4,dstIndex:5,srcP:.732,dstP:.781,modeA:1,modeB:0,torsion:-2.1,radialBurst:.3,flowAxis:[0,1,0]},{id:5,pStart:.865,pPeak:.892,pEnd:.922,srcIndex:5,dstIndex:6,srcP:.867,dstP:.918,modeA:4,modeB:3,torsion:0,radialBurst:.24,flowAxis:[0,0,1]}],un=`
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
`,ji=`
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
`;function He(e){return e<=0?0:e>=1?1:e}function tt(e,t,s){const o=t-e;if(o===0)return s>=t?1:0;const n=He((s-e)/o);return n*n*(3-2*n)}function qt(e,t,s){const o=t-e;if(o===0)return s>=t?1:0;const n=He((s-e)/o);return n*n*n*(n*(n*6-15)+10)}function rs(e){return e-Math.floor(e)}function Jo(e,t,s){return e+(t-e)*s}function Vo(e,t,s){let o=rs(e*.1031),n=rs(t*.1031),a=rs(s*.1031);const r=o*(n+33.33)+n*(a+33.33)+a*(o+33.33);return o+=r,n+=r,a+=r,rs((o+n)*a)}function qi(e,t,s){const o=Math.floor(e),n=Math.floor(t),a=Math.floor(s),r=rs(e),i=rs(t),u=rs(s),l=r*r*(3-2*r),d=i*i*(3-2*i),c=u*u*(3-2*u),p=Vo(o,n,a),h=Vo(o+1,n,a),m=Vo(o,n+1,a),f=Vo(o+1,n+1,a),g=Vo(o,n,a+1),M=Vo(o+1,n,a+1),w=Vo(o,n+1,a+1),v=Vo(o+1,n+1,a+1),y=Jo(p,h,l),S=Jo(m,f,l),b=Jo(g,M,l),P=Jo(w,v,l),A=Jo(y,S,d),T=Jo(b,P,d);return Jo(A,T,c)-.5}function Qi(e,t,s,o,n,a,r,i){const u=e-o,l=t-n,d=s-a,c=r>.1?r:.1;return i<.5?He(l/c*.5+.5):i<1.5?He(Math.hypot(u,l,d)/c):i<2.5?He(1-Math.hypot(u,l,d)/c):i<3.5?He(Math.abs(u)/c):i<4.5?He(.5-l/c*.5):He(d/c*.5+.5)}function ra(e){const t=Oi;let s=0;for(let o=0;o<bt.length;o++){const n=(e-bt[o].pPeak)/t;s+=Math.exp(-n*n)}return He(s)}function va(e){for(let t=0;t<bt.length;t++){const s=bt[t];if(e>=s.pStart&&e<=s.pEnd){const o=Math.max(s.pEnd-s.pStart,1e-6);return{bridge:s,localT:He((e-s.pStart)/o)}}}return null}function ps(e){let o=1;for(let n=0;n<bt.length;n++){const a=bt[n],r=a.pStart-.008,i=a.pEnd+.008,u=1-qt(r-.012,r,e),l=qt(i,i+.012,e),d=e<r?u:e>i?l:0;d<o&&(o=d)}return o}function wo(e){return{dissolveA:qt(0,.72,e),assembleB:qt(.28,1,e)}}const Ki="morph-dissolve-v2",Ur=`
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
`,Ji=`
#include <common>
${Ur}
`,el=`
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
`,tl=`
#include <begin_vertex>
if (morphPeelWeight > 0.0001) {
  transformed += morphSafeN * (morphPeelWeight * uMorphPeelAmp * (0.55 + 0.85 * morphCellRand))
    + morphTangentSwirl * (morphPeelWeight * uMorphSwirlAmp * (morphCellRand * 2.0 - 1.0) * uMorphDirection);
}
`,ol=`
#include <common>
${Ur}
`,sl=`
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
`,nl=`
#include <color_fragment>
if (morphCliffFactor > 0.001) {
  diffuseColor.rgb *= 1.0 - morphCliffFactor * 0.52;
}
`,al=`
#include <emissivemap_fragment>
if (morphCliffFactor > 0.001 || morphCrackFactor > 0.001) {
  totalEmissiveRadiance += mix(uMorphEdgeColor, uMorphCoreColor, morphCliffFactor * morphCliffFactor) * (morphCliffFactor * 1.3)
    + uMorphEdgeColor * (morphCrackFactor * 1.15);
}
`;function Wo(e){return{uMorphAmount:{value:0},uMorphMode:{value:(e==null?void 0:e.mode)??0},uMorphCenter:{value:new J},uMorphSpan:{value:(e==null?void 0:e.span)??2.4},uMorphNoiseScale:{value:(e==null?void 0:e.noiseScale)??1.65},uMorphEdgeWidth:{value:(e==null?void 0:e.edgeWidth)??.09},uMorphEdgeColor:{value:new R((e==null?void 0:e.edgeColor)??"#9B87F5")},uMorphCoreColor:{value:new R((e==null?void 0:e.coreColor)??"#ECEAF4")},uMorphPeelAmp:{value:(e==null?void 0:e.peelAmp)??.14},uMorphSwirlAmp:{value:(e==null?void 0:e.swirlAmp)??.09},uMorphPeelBand:{value:(e==null?void 0:e.peelBand)??.18},uMorphDirection:{value:(e==null?void 0:e.direction)??1}}}function Ee(e,t,s="v2"){return e.customProgramCacheKey=()=>Ki,e.onBeforeCompile=o=>{o.uniforms.uMorphAmount=t.uMorphAmount,o.uniforms.uMorphMode=t.uMorphMode,o.uniforms.uMorphCenter=t.uMorphCenter,o.uniforms.uMorphSpan=t.uMorphSpan,o.uniforms.uMorphNoiseScale=t.uMorphNoiseScale,o.uniforms.uMorphEdgeWidth=t.uMorphEdgeWidth,o.uniforms.uMorphEdgeColor=t.uMorphEdgeColor,o.uniforms.uMorphCoreColor=t.uMorphCoreColor,o.uniforms.uMorphPeelAmp=t.uMorphPeelAmp,o.uniforms.uMorphSwirlAmp=t.uMorphSwirlAmp,o.uniforms.uMorphPeelBand=t.uMorphPeelBand,o.uniforms.uMorphDirection=t.uMorphDirection,o.vertexShader=o.vertexShader.replace("#include <common>",Ji).replace("#include <beginnormal_vertex>",el).replace("#include <begin_vertex>",tl),o.fragmentShader=o.fragmentShader.replace("#include <common>",ol).replace("#include <clipping_planes_fragment>",sl).replace("#include <color_fragment>",nl).replace("#include <emissivemap_fragment>",al)},e.needsUpdate=!0,e}function rl(e,t,s="v2"){for(const o of e)Ee(o,t,s)}function As(e){return Math.max(0,Math.min(1,e))}function Io(e,t,s){const o=As((s-e)/(t-e));return o*o*(3-2*o)}function io(e,t,s){return e+(t-e)*s}const vo=[.258,.288,.318,.346];function il(e){return e<=vo[0]+.0055?0:e<vo[1]-.0055?Io(vo[0]+.0055,vo[1]-.0055,e):e<=vo[1]+.0055?1:e<vo[2]-.0055?1+Io(vo[1]+.0055,vo[2]-.0055,e):e<=vo[2]+.0055?2:e<vo[3]-.0055?2+Io(vo[2]+.0055,vo[3]-.0055,e):3}function ll(e){const t=e.index?e.toNonIndexed():e.clone();if(t.getAttribute("normal")||t.computeVertexNormals(),!t.getAttribute("uv")){const s=t.getAttribute("position").count;t.setAttribute("uv",new he(new Float32Array(s*2),2))}for(const s of Object.keys(t.attributes))s!=="position"&&s!=="normal"&&s!=="uv"&&t.deleteAttribute(s);return t}function Hr(e){const t=e.map(ll),s=Zt(t,!1);for(const o of t)o.dispose();for(const o of e)o.dispose();if(!s)throw new Error("ChronometerRingAssembly: failed to merge BufferGeometries");return s}function cl(){const n=460.2828282828283,a=512-n,r=document.createElement("canvas");r.width=1024,r.height=1024;const i=r.getContext("2d"),u=document.createElement("canvas");u.width=1024,u.height=1024;const l=u.getContext("2d");i.fillStyle="#0B0B17",i.fillRect(0,0,1024,1024),l.fillStyle="#808080",l.fillRect(0,0,1024,1024);for(let m=0;m<42;m++){const f=m/41,g=n+f*a,M=12+m%3*3;i.beginPath(),i.arc(512,512,g,0,Math.PI*2),i.strokeStyle=`rgba(${M+6}, ${M+5}, ${M+22}, 0.55)`,i.lineWidth=1.5,i.stroke();const w=120+m%2*14;l.beginPath(),l.arc(512,512,g,0,Math.PI*2),l.strokeStyle=`rgb(${w},${w},${w})`,l.lineWidth=1.2,l.stroke()}const d=[{frac:.94,lw:2.2,aColor:"#6D688B",bColor:"#282828"},{frac:.89,lw:1,aColor:"#3E3A5A",bColor:"#484848"},{frac:.08,lw:1.6,aColor:"#5B5679",bColor:"#343434"},{frac:.03,lw:2,aColor:"#2E2B46",bColor:"#222222"}];for(const m of d){const f=n+m.frac*a;i.beginPath(),i.arc(512,512,f,0,Math.PI*2),i.strokeStyle=m.aColor,i.lineWidth=m.lw,i.stroke(),l.beginPath(),l.arc(512,512,f,0,Math.PI*2),l.strokeStyle=m.bColor,l.lineWidth=m.lw+.8,l.stroke()}for(let m=0;m<120;m++){const f=m/120*Math.PI*2-Math.PI*.5,g=m%10===0,M=m%2===0,w=n+a*(g?.24:M?.42:.62),v=n+a*.92,y=Math.cos(f),S=Math.sin(f);i.beginPath(),i.moveTo(512+y*w,512+S*w),i.lineTo(512+y*v,512+S*v),i.strokeStyle=g?"#C4BFE0":M?"#7D789C":"#413D5B",i.lineWidth=g?2.6:M?1.5:1,i.stroke(),l.beginPath(),l.moveTo(512+y*w,512+S*w),l.lineTo(512+y*v,512+S*v),l.strokeStyle=g?"#181818":M?"#383838":"#565656",l.lineWidth=g?3.2:M?1.9:1.2,l.stroke()}const c=n+a*.165;i.font="600 13px ui-monospace, SFMono-Regular, Menlo, monospace",i.textAlign="center",i.textBaseline="middle",l.font="600 13px ui-monospace, SFMono-Regular, Menlo, monospace",l.textAlign="center",l.textBaseline="middle";for(let m=30;m<360;m+=30){if(m%90===0)continue;const f=m*Math.PI/180-Math.PI*.5,g=512+Math.cos(f)*c,M=512+Math.sin(f)*c,w=m.toString().padStart(3,"0");i.save(),i.translate(g,M),i.rotate(f+Math.PI*.5),i.fillStyle="#9D9AB5",i.fillText(w,0,0),i.restore(),l.save(),l.translate(g,M),l.rotate(f+Math.PI*.5),l.fillStyle="#2B2B2B",l.fillText(w,0,0),l.restore()}const p=new Fs(r);p.colorSpace=Ls,p.anisotropy=4,p.needsUpdate=!0;const h=new Fs(u);return h.colorSpace=cs,h.anisotropy=4,h.needsUpdate=!0,{albedo:p,bump:h}}function pl(){const t=document.createElement("canvas");t.width=128,t.height=128;const s=t.getContext("2d"),o=128*.5,n=s.createRadialGradient(o,o,0,o,o,o);n.addColorStop(0,"rgba(236, 234, 244, 0.95)"),n.addColorStop(.18,"rgba(196, 181, 253, 0.72)"),n.addColorStop(.42,"rgba(155, 135, 245, 0.28)"),n.addColorStop(.75,"rgba(110, 86, 207, 0.06)"),n.addColorStop(1,"rgba(110, 86, 207, 0.0)"),s.fillStyle=n,s.fillRect(0,0,128,128),s.save(),s.translate(o,o),s.globalCompositeOperation="lighter";const a=s.createLinearGradient(-o,0,o,0);a.addColorStop(0,"rgba(196,181,253,0)"),a.addColorStop(.42,"rgba(196,181,253,0.18)"),a.addColorStop(.5,"rgba(236,234,244,0.65)"),a.addColorStop(.58,"rgba(196,181,253,0.18)"),a.addColorStop(1,"rgba(196,181,253,0)"),s.fillStyle=a,s.fillRect(-o,-1.5,128,3),s.rotate(Math.PI*.5),s.fillRect(-o,-1.5,128,3),s.restore();const r=new Fs(t);return r.colorSpace=Ls,r.needsUpdate=!0,r}function ul(e,t){e.computeVertexNormals();const s=e.getAttribute("position"),o=e.getAttribute("normal"),n=Math.floor(s.count/(t+1));if(!(n<=0)){for(let a=0;a<n;a++){const r=a,i=t*n+a;if(i>=s.count)continue;const u=o.getX(r)+o.getX(i),l=o.getY(r)+o.getY(i),d=o.getZ(r)+o.getZ(i),c=Math.hypot(u,l,d);if(c>1e-6){const p=1/c;o.setXYZ(r,u*p,l*p,d*p),o.setXYZ(i,u*p,l*p,d*p)}}o.needsUpdate=!0}}function Na(e,t,s,o,n){const a=[],r=new Ct;r.absarc(0,0,e,0,Math.PI*2,!1);const i=new rn;i.absarc(0,0,e-.088,0,Math.PI*2,!0),r.holes.push(i);const u=new qe(r,{depth:s,bevelEnabled:!0,bevelThickness:o,bevelSize:o,bevelSegments:2,curveSegments:32});u.translate(0,0,-s*.5),a.push(u);const l=new Ct,d=e-.035,c=t;l.moveTo(-.072,d),l.bezierCurveTo(-.088,d+.16,-.076,c-.18,-.048,c-.06),l.lineTo(-.072,c-.015),l.quadraticCurveTo(0,c+.048,.072,c-.015),l.lineTo(.048,c-.06),l.bezierCurveTo(.076,c-.18,.088,d+.16,.072,d),l.closePath();const p=d+.11,h=c-.135,m=new rn;m.moveTo(-.036,p),m.quadraticCurveTo(0,p-.04,.036,p),m.lineTo(.022,h),m.quadraticCurveTo(0,h+.032,-.022,h),m.closePath(),l.holes.push(m);const f=new qe(l,{depth:s,bevelEnabled:!0,bevelThickness:o,bevelSize:o*.85,bevelSegments:2,curveSegments:16});f.translate(0,0,-s*.5);for(let g=0;g<3;g++){const M=g/3*Math.PI*2,w=f.clone();w.rotateZ(M),a.push(w);{const v=new Ct;v.moveTo(-.034,c-.02),v.lineTo(-.026,1.195),v.lineTo(.026,1.195),v.lineTo(.034,c-.02),v.closePath();const y=new qe(v,{depth:s*.88,bevelEnabled:!0,bevelThickness:o*.7,bevelSize:o*.6,bevelSegments:1});y.translate(0,0,-s*.44-.008),y.rotateZ(M),a.push(y)}}return f.dispose(),Hr(a)}function hl(){const o=Math.PI*2/15,n=new Ct;for(let c=0;c<15;c++){const p=c*o,h=p,m=p+o*.34,f=p+o*.48,g=p+o*.6,M=p+o*.82,w=Math.cos(h)*.43,v=Math.sin(h)*.43;c===0?n.moveTo(w,v):n.lineTo(w,v),n.lineTo(Math.cos(m)*.56,Math.sin(m)*.56),n.lineTo(Math.cos(f)*(.56-.012),Math.sin(f)*(.56-.012)),n.lineTo(Math.cos(g)*(.43+.018),Math.sin(g)*(.43+.018)),n.lineTo(Math.cos(M)*.43,Math.sin(M)*.43)}n.closePath();const a=new rn;a.absarc(0,0,.075,0,Math.PI*2,!0),n.holes.push(a);const r=5,i=Math.PI*2/r,u=.145,l=.365;for(let c=0;c<r;c++){const p=c*i,h=.36,m=.48,f=new rn;f.absarc(0,0,u,p-h,p+h,!1),f.absarc(0,0,l,p+m,p-m,!0),f.closePath(),n.holes.push(f)}const d=new qe(n,{depth:.02,bevelEnabled:!0,bevelThickness:.004,bevelSize:.003,bevelSegments:1,curveSegments:12});return d.translate(0,0,-.01),d}function dl(){const e=[],t=[new C(.748,-.013),new C(.792,-.013),new C(.798,-.006),new C(.798,.006),new C(.792,.013),new C(.748,.013),new C(.742,.006),new C(.742,-.006),new C(.748,-.013)],s=new Mo(t,72);s.rotateX(Math.PI*.5),e.push(s);const o=new Go(.118,.014,8,28);e.push(o);const n=new Et(.018,.64,.012);for(let i=0;i<3;i++){const u=i/3*Math.PI*2+Math.PI/6,l=n.clone();l.translate(0,.435,0),l.rotateZ(u),e.push(l)}n.dispose();const a=new jt(.011,.011,.022,8),r=new jt(.021,.018,.014,8);for(let i=0;i<8;i++){const u=i/8*Math.PI*2,l=Math.sin(u),d=Math.cos(u),c=a.clone();c.rotateZ(-u),c.translate(l*.805,d*.805,0),e.push(c);const p=r.clone();p.rotateZ(-u),p.translate(l*.819,d*.819,0),e.push(p)}return a.dispose(),r.dispose(),Hr(e)}function ml(){const e=[];for(let r=0;r<=140;r++){const i=r/140,u=i*3.5*Math.PI*2,l=io(.145,.365,i);e.push(new J(Math.cos(u)*l,Math.sin(u)*l,0))}const a=new ls(e);return new jo(a,128,.0042,6,!1)}function _a(e,t,s,o){const n=[new C(.001,-o),new C(e*.58,-o*.52),new C(e,-.004),new C(e,.005),new C(e*.84,s*.56),new C(t,s),new C(.001,s)],a=new Mo(n,8),r=a.toNonIndexed();return a.dispose(),r.computeVertexNormals(),r}function fl(){const e=new Ct;e.moveTo(-.32,-.5),e.lineTo(.32,-.5),e.lineTo(.5,.5),e.lineTo(-.5,.5),e.closePath();const t=new qe(e,{depth:.72,bevelEnabled:!0,bevelThickness:.14,bevelSize:.08,bevelSegments:2});return t.translate(0,0,-.36),t}function vl(){const e=new Ct;e.moveTo(-.392,-.125),e.lineTo(-.392,.036),e.lineTo(-.332,.102),e.lineTo(.068,.106),e.lineTo(.128,.064),e.lineTo(.128,-.058),e.lineTo(.068,-.058),e.lineTo(.052,-.016),e.lineTo(.02,.016),e.lineTo(-.335,.016),e.lineTo(-.355,-.125),e.closePath();const t=new qe(e,{depth:.18,bevelEnabled:!0,bevelThickness:.012,bevelSize:.008,bevelSegments:2});return t.translate(0,0,-.09),t.rotateY(-Math.PI*.5),t}function gl(e){const t=[],s=[],o=[],n=[],a=ne=>(t.push(ne),ne),r=ne=>(s.push(ne),ne),i=ne=>(s.push(ne),o.push(ne),ne),u=ne=>(n.push(ne),ne),l=cl();u(l.albedo),u(l.bump);const d=u(pl()),c=new Be;c.name="ChronometerRingAssembly",c.visible=!0;const p=new Be;c.add(p);const h=new Be;p.add(h);const m=new Be;p.add(m);const f=new Be;p.add(f);const g=new Be;f.add(g);const M=new Be;M.position.z=-.028,g.add(M);const w=new Be;w.position.z=.012,g.add(w);const v=new Be;f.add(v);const y=[new C(1.66,-.145),new C(1.74,-.145),new C(1.78,-.1),new C(1.98,-.1),new C(2.02,-.182),new C(2.11,-.182),new C(2.15,-.132),new C(2.15,-.04),new C(2.126,-.016),new C(2.126,.016),new C(2.15,.04),new C(2.15,.132),new C(2.11,.182),new C(2.02,.182),new C(1.98,.088),new C(1.78,.088),new C(1.74,.15),new C(1.66,.15),new C(1.66,-.145)],S=96,b=a(new Mo(y,S)),P=b.getAttribute("position");for(let ne=0;ne<P.count;ne++){const _e=P.getX(ne),rt=P.getY(ne),Gt=P.getZ(ne),yt=Math.hypot(_e,Gt);if(yt>=2.115&&Math.abs(rt)<=.142){const oo=Math.atan2(Gt,_e),Ft=Io(.42,.99,Math.cos(12*oo));if(Ft>0){const it=1-Io(.085,.142,Math.abs(rt)),At=.036*Ft*it,ht=(yt-At)/yt;P.setX(ne,_e*ht),P.setZ(ne,Gt*ht)}}}P.needsUpdate=!0,ul(b,S);const A=i(new fe({color:4671343,metalness:.93,roughness:.28,normalMap:e.brushedNormal,normalScale:new C(.14,.14),roughnessMap:e.brushedRoughness,envMapIntensity:1.25,transparent:!1,depthWrite:!0,opacity:1})),T=i(new fe({color:13683940,metalness:.96,roughness:.17,normalMap:e.brushedNormal,normalScale:new C(.07,.07),envMapIntensity:1.4,transparent:!1,depthWrite:!0,opacity:1})),E=new H(b,A);E.rotation.x=Math.PI*.5,m.add(E);const _=a(new jt(.022,.022,.095,6)),D=new pt(_,T,12),F=new Ro;for(let ne=0;ne<12;ne++){const _e=ne/12*Math.PI*2;F.position.set(Math.sin(_e)*2.118,Math.cos(_e)*2.118,0),F.rotation.set(Math.PI*.5,0,-_e),F.scale.set(.65,1,1.15),F.updateMatrix(),D.setMatrixAt(ne,F.matrix)}D.instanceMatrix.needsUpdate=!0,D.matrixAutoUpdate=!1,D.updateMatrix(),m.add(D);const O=a(new Go(1.715,.011,12,S)),k=i(new fe({color:7231183,emissive:new R("#6E56CF"),emissiveIntensity:.48,metalness:.85,roughness:.2,envMapIntensity:1.2,transparent:!1,depthWrite:!0,opacity:1})),Z=new H(O,k);Z.position.z=.156,m.add(Z);const G=a(new kr(1.78,1.98,S,1)),re=i(new fe({color:16777215,map:l.albedo,bumpMap:l.bump,bumpScale:.012,metalness:.68,roughness:.36,envMapIntensity:1.1,transparent:!1,depthWrite:!0,opacity:1})),U=new H(G,re);U.position.z=.095,m.add(U);const ge=[new C(1.355,-.075),new C(1.645,-.075),new C(1.67,-.045),new C(1.67,.045),new C(1.64,.088),new C(1.395,.088),new C(1.35,.052),new C(1.35,-.052),new C(1.355,-.075)],de=a(new Mo(ge,S)),$=i(new Fo({color:2497614,emissive:new R("#6E56CF"),emissiveIntensity:.14,roughness:.1,metalness:.08,clearcoat:1,clearcoatRoughness:.06,ior:1.52,reflectivity:.92,envMapIntensity:1.55,transparent:!0,depthWrite:!1,opacity:.52})),N=new H(de,$);N.rotation.x=Math.PI*.5,m.add(N);const V=60,W=V-4,z=a(fl()),Y=r(new fe({color:16777215,metalness:.9,roughness:.2,envMapIntensity:1.35,transparent:!1,depthWrite:!0,opacity:1})),Q=new pt(z,Y,W),oe=new R("#ECEAF4"),ce=new R("#4A4668"),te=1.88;let X=0;for(let ne=0;ne<V;ne++){if(ne%15===0)continue;const _e=ne/V*Math.PI*2,rt=ne%5===0,Gt=rt?.142:.078,yt=rt?.028:.015,oo=rt?.036:.022;F.position.set(Math.sin(_e)*te,Math.cos(_e)*te,.114),F.rotation.set(0,0,-_e),F.scale.set(yt,Gt,oo),F.updateMatrix(),Q.setMatrixAt(X,F.matrix),Q.setColorAt(X,rt?oe:ce),X++}Q.instanceMatrix.needsUpdate=!0,Q.instanceColor&&(Q.instanceColor.needsUpdate=!0),Q.matrixAutoUpdate=!1,Q.updateMatrix(),m.add(Q);const j=a(_a(.068,.041,.03,.036)),pe=[new C(.048,-.022),new C(.106,-.022),new C(.098,.012),new C(.084,.024),new C(.068,.024),new C(.062,-.008),new C(.048,-.022)],Pe=a(new Mo(pe,16)),xe=a(new Et(.014,.028,.016)),Ye=a(new to(.38,.38)),Xe=[],Ge=[],st=[],Ce=[],Ze=2.055,Te=new R("#6334A8"),$e=new R("#C4B5FD"),St=new R;for(let ne=0;ne<4;ne++){const _e=ne*Math.PI*.5,rt=Math.sin(_e)*Ze,Gt=Math.cos(_e)*Ze,yt=new Be;yt.position.set(rt,Gt,.194),yt.rotation.z=-_e,m.add(yt);const oo=new H(Pe,A);oo.rotation.x=Math.PI*.5,yt.add(oo);for(let Dt=0;Dt<4;Dt++){const ho=Dt*Math.PI/2+Math.PI/4,ve=new H(xe,T);ve.position.set(Math.cos(ho)*.066,Math.sin(ho)*.066,.024),ve.rotation.z=ho-Math.PI*.5,ve.rotation.x=-.32,yt.add(ve)}const Ft=i(new Fo({color:Te.clone(),emissive:Te.clone(),emissiveIntensity:.3,metalness:.12,roughness:.08,clearcoat:1,clearcoatRoughness:.04,ior:1.77,reflectivity:1,envMapIntensity:1.7,flatShading:!0,transparent:!1,depthWrite:!0,opacity:1}));Xe.push(Ft);const it=new H(j,Ft);it.position.set(0,0,.02),it.rotation.x=Math.PI*.5,it.rotation.y=Math.PI/8,it.scale.set(.95,1,1.24),yt.add(it),Ge.push(it);const At=r(new zo({map:d,color:new R("#C4B5FD"),transparent:!0,opacity:0,blending:$t,depthWrite:!1}));st.push(At);const ht=new H(Ye,At);ht.position.set(0,0,.056),ht.userData.skipMorphSample=!0,ht.userData.skipSurfaceSample=!0,yt.add(ht),Ce.push(ht)}const x=new Be;x.position.set(0,2.22,.16),h.add(x);const se=a(vl()),Re=i(new fe({color:1447462,metalness:.92,roughness:.24,normalMap:e.brushedNormal,normalScale:new C(.1,.1),envMapIntensity:1.35,transparent:!1,depthWrite:!0,opacity:1})),ze=new H(se,Re);x.add(ze);const me=a(new jt(.022,.022,.228,6)),K=new H(me,T);K.rotation.z=Math.PI*.5,K.position.set(0,.048,-.085),x.add(K);const Oe=a(new Ei(.024,.125,4)),B=new H(Oe,T);B.position.set(0,-.078,.098),B.rotation.set(0,Math.PI*.25,Math.PI),x.add(B);const Me=a(new Et(.016,.096,.014)),ye=i(new fe({color:10192885,emissive:new R("#9B87F5"),emissiveIntensity:.95,metalness:.35,roughness:.16,transparent:!1,depthWrite:!0,opacity:1})),Ae=new H(Me,ye);Ae.position.set(0,.012,.132),x.add(Ae);const We=a(new to(.11,.22)),nt=r(new zo({map:d,color:new R("#C4B5FD"),transparent:!0,opacity:.22,blending:$t,depthWrite:!1})),Ie=new H(We,nt);Ie.position.set(0,.01,.144),Ie.userData.skipMorphSample=!0,Ie.userData.skipSurfaceSample=!0,x.add(Ie);const ee=[new C(1.18,-.068),new C(1.262,-.068),new C(1.282,-.044),new C(1.282,.044),new C(1.26,.072),new C(1.21,.072),new C(1.196,.046),new C(1.18,.038),new C(1.18,-.068)],ie=a(new Mo(ee,72)),we=i(new fe({color:2499646,metalness:.92,roughness:.24,normalMap:e.brushedNormal,normalScale:new C(.12,.12),envMapIntensity:1.3,transparent:!1,depthWrite:!0,opacity:1})),De=new H(ie,we);De.rotation.x=Math.PI*.5,f.add(De);const ae=[new C(.86,-.014),new C(.94,-.014),new C(.94,.014),new C(.86,.014),new C(.86,-.014)],Fe=a(new Mo(ae,60)),Ve=i(new fe({color:1578539,metalness:.9,roughness:.3,normalMap:e.brushedNormal,normalScale:new C(.09,.09),envMapIntensity:1.15,transparent:!1,depthWrite:!0,opacity:1})),Le=new H(Fe,Ve);Le.rotation.x=Math.PI*.5,Le.position.z=-.092,g.add(Le);const Tt=a(Na(.21,.92,.018,.004)),xt=new H(Tt,Ve);xt.position.z=-.092,xt.rotation.z=Math.PI/3,g.add(xt);const It=a(hl()),Ne=i(new fe({color:9271519,emissive:new R("#5A43B5"),emissiveIntensity:.22,metalness:.92,roughness:.2,envMapIntensity:1.45,transparent:!1,depthWrite:!0,opacity:1})),be=new H(It,Ne);M.add(be);const ke=a(dl()),mt=new H(ke,T);w.add(mt);const Qe=a(ml()),ft=i(new fe({color:10920396,emissive:new R("#6E56CF"),emissiveIntensity:.16,metalness:.94,roughness:.22,envMapIntensity:1.35,transparent:!1,depthWrite:!0,opacity:1})),vt=new H(Qe,ft);vt.position.z=.016,w.add(vt);const Bt=a(Na(.22,.94,.02,.005)),Ht=new H(Bt,T);Ht.position.z=.048,g.add(Ht);const Ue=a(new jt(.022,.022,.016,10));for(let ne=0;ne<3;ne++){const _e=ne/3*Math.PI*2,rt=new H(Ue,k);rt.rotation.x=Math.PI*.5,rt.position.set(-Math.sin(_e)*.895,Math.cos(_e)*.895,.062),g.add(rt)}const ue=a(new Go(.132,.017,12,36)),ut=new H(ue,T);ut.position.z=.06,g.add(ut);const Pt=a(new Et(.02,.046,.028));for(let ne=0;ne<4;ne++){const _e=ne*Math.PI/2+Math.PI/4,rt=new H(Pt,T);rt.position.set(Math.cos(_e)*.122,Math.sin(_e)*.122,.072),rt.rotation.z=_e-Math.PI*.5,rt.rotation.x=-.34,g.add(rt)}const gt=a(_a(.118,.064,.048,.056)),L=i(new Fo({color:new R("#5B2E91"),emissive:new R("#9B87F5"),emissiveIntensity:.44,metalness:.12,roughness:.08,clearcoat:1,clearcoatRoughness:.04,ior:1.77,reflectivity:1,envMapIntensity:1.75,flatShading:!0,transparent:!1,depthWrite:!0,opacity:1})),Se=new H(gt,L);Se.position.z=.058,Se.rotation.x=Math.PI*.5,Se.rotation.y=Math.PI/8,g.add(Se);const je=a(new to(.46,.46)),ct=r(new zo({map:d,color:new R("#9B87F5"),transparent:!0,opacity:.24,blending:$t,depthWrite:!1})),Mt=new H(je,ct);Mt.position.z=.018,Mt.userData.skipMorphSample=!0,Mt.userData.skipSurfaceSample=!0,g.add(Mt);const Qt=a(new Go(1.045,.014,10,64,Math.PI*1.35)),Lt=i(new fe({color:10192885,emissive:new R("#6E56CF"),emissiveIntensity:.52,metalness:.78,roughness:.2,envMapIntensity:1.25,transparent:!1,depthWrite:!0,opacity:1})),uo=new H(Qt,Lt);v.add(uo);const Ke=a(new jt(.008,.02,.16,6)),Nt=new H(Ke,we);Nt.rotation.z=Math.PI*.5,Nt.position.set(-1.312,0,0),f.add(Nt);const at=new H(Ke,we);at.rotation.z=-Math.PI*.5,at.position.set(1.312,0,0),f.add(at);const Kt=a(new jt(.004,.015,.22,4)),Jt=new H(Kt,Lt);Jt.position.set(0,1.115,0),Jt.rotation.set(0,Math.PI*.25,Math.PI),f.add(Jt);const zt=new H(Kt,Lt);zt.position.set(0,-1.115,0),zt.rotation.set(0,Math.PI*.25,0),f.add(zt);const eo=Wo({mode:bt[0].modeB,span:2.6,noiseScale:.95,edgeWidth:.04,peelAmp:.11,swirlAmp:.07,peelBand:.18,direction:-1}),Rt=Wo({mode:bt[0].modeB,span:2.6,noiseScale:.95,edgeWidth:.04,peelAmp:.06,swirlAmp:.035,peelBand:.16,direction:-1});for(const ne of o)Ee(ne,eo,"chronometer-v2");Ee(Y,Rt,"chronometer-ticks-v2");const So=[-1,-1,-1,-1],_t=bt[0],bo=bt[1],Gs=Math.max(_t.pEnd-_t.pStart,1e-6),Ho=Math.max(bo.pEnd-bo.pStart,1e-6);function Qo(ne,_e,rt,Gt){const yt=ne>=.2&&ne<=.405;if(c.visible=yt,!yt)return;const oo=As((ne-_t.pStart)/Gs),Ft=As((ne-bo.pStart)/Ho);let it=0,At=_t.modeB,ht=-1;ne<=_t.pEnd?(it=1-wo(oo).assembleB,At=_t.modeB,ht=-1):ne>=bo.pStart&&(it=wo(Ft).dissolveA,At=bo.modeA,ht=1);const Dt=il(ne),ho=Dt*Math.PI*.5,ve=Io(_t.pStart,_t.pEnd,ne),Je=Io(bo.pStart,bo.pEnd,ne),so=(1-ve)*-.72,To=Je*.62;m.rotation.z=ho+so+To;const mo=As((ne-.244)/(.354-.244));f.rotation.z=-ho*.4-so*.45,f.rotation.x=Math.sin(mo*Math.PI*2+_e*.34)*.14*(1-Je*.68),f.rotation.y=Math.cos(mo*Math.PI*2+_e*.26)*.17*(1-Je*.68),g.rotation.z=-ho*.16-_e*.08;const fo=_e*4,Ws=fo-Math.floor(fo),Un=Math.floor(fo)+Io(0,.35,Ws);M.rotation.z=-Un*(Math.PI*2/15)*.5,w.rotation.z=.28*Math.sin(_e*2.4),v.rotation.z=ho*.28+_e*.12;const Ko=ps(ne),No=io(-.08,-Math.PI*.36,Je);p.rotation.x=No+rt.smoothY*.14*Ko,p.rotation.y=rt.smoothX*.2*Ko,p.rotation.z=-rt.smoothX*.05*Ko;const hn=Gt?.56:.8,dn=io(.84,1,ve),mn=io(1,1.16,Je);c.scale.setScalar(hn*dn*mn);const Hn=Gt?0:io(0,.32,Je),Vn=Gt?io(.68,.62,Je):io(.06,.14,Je),fn=io(-.28,0,ve)+io(0,-.18,Je);c.position.set(Hn,Vn,fn);const Sa=2.6;eo.uMorphAmount.value=it,eo.uMorphMode.value=At,eo.uMorphDirection.value=ht,eo.uMorphSpan.value=Sa,eo.uMorphCenter.value.copy(c.position),Rt.uMorphAmount.value=it,Rt.uMorphMode.value=At,Rt.uMorphDirection.value=ht,Rt.uMorphSpan.value=Sa,Rt.uMorphCenter.value.copy(c.position);const Yn=As(1-it*1.25),pi=.12+.035*Math.sin(_e*2.8);let Us=0;for(let _o=0;_o<4;_o++){const hi=Math.abs(Dt-_o),Do=As(1-hi*1.55);if(Do>Us&&(Us=Do),Math.abs(Do-So[_o])>1e-4){St.copy(Te).lerp($e,Do);const Zn=Xe[_o];Zn.color.copy(St),Zn.emissive.copy(St),Zn.emissiveIntensity=io(.3,1.18,Do),So[_o]=Do}const Xn=1+Do*pi;Ge[_o].scale.set(.95*Xn,1*Xn,1.24*Xn);const di=st[_o];di.opacity=Do*.68*Yn;const mi=io(.75,1.22+.08*Math.sin(_e*3.2),Do);Ce[_o].scale.setScalar(mi)}St.copy(Te).lerp($e,Us),ye.color.copy(St),ye.emissive.copy(St),ye.emissiveIntensity=io(.55,1.45,Us),nt.opacity=io(.14,.56,Us)*Yn;const ui=.2+.08*(1-Io(0,.45,Ws));ct.opacity=ui*Yn,L.emissiveIntensity=.4+.14*(1-Io(0,.45,Ws))}function Os(){for(const ne of t)ne.dispose();for(const ne of s)ne.dispose();for(const ne of n)ne.dispose()}return{group:c,update:Qo,dispose:Os}}const Mn=["oct-3d-drusen","energy-management-system","icu-los-predictor","ride-sharing-app","fpga-mmx-embedded","tropical-grandprix"],ns=bt[4],xs=bt[5],Ml=ns.pStart-.005,yl=xs.pEnd+.005,wl=ns.pStart,Sl=.775,Da=.765,ka=.81,bl=.765,Tl=.79,Al=.875,xl=.895,Pl=1.65,no=2.45,ko=1.18,Co=1.82,Ba=.58,Cl=.78,El=.18,La=.24,Il=.95,Rl=.32,Fl=.35,Nl=.32,za=1.15,$n=.26,Ga=.24,Oa=.2,Wa=.5,_l=new R("#9B87F5"),Dl=new R("#C4B5FD");function Zo(e){return e<0?0:e>1?1:e}function Vt(e,t,s){return e+(t-e)*s}function Es(e,t,s){const o=Zo((s-e)/Math.max(t-e,1e-6));return o*o*(3-2*o)}function kl(e,t,s){const o=Zo((s-e)/Math.max(t-e,1e-6));return o*o*o*(o*(o*6-15)+10)}function Is(e,t){const s=e.attributes.position;for(let o=0;o<s.count;o++){const n=s.getX(o),a=s.getY(o),r=s.getZ(o),i=n/t,u=t+r;s.setXYZ(o,u*Math.sin(i),a,u*Math.cos(i)-t)}s.needsUpdate=!0,e.computeVertexNormals(),e.computeBoundingBox(),e.computeBoundingSphere()}function yn(e,t,s,o,n,a,r){const i=new Et(e,t,s,14,2,2),u=i.attributes.position,l=t*.5,d=s*.5;for(let c=0;c<u.count;c++){let p=u.getY(c);const h=u.getZ(c);Math.abs(h)>d*.85&&Math.abs(p)>l*.85&&(p-=Math.sign(p)*o),u.setY(c,p+n),u.setZ(c,h+a)}return u.needsUpdate=!0,Is(i,r),i}function wn(e,t,s,o,n,a,r){const i=new Et(e,t,s,2,1,2),u=i.attributes.position,l=e*.5,d=s*.5;for(let c=0;c<u.count;c++){let p=u.getX(c);const h=u.getZ(c);Math.abs(h)>d*.85&&Math.abs(p)>l*.85&&(p-=Math.sign(p)*o),u.setX(c,p+n),u.setZ(c,h+a)}return u.needsUpdate=!0,Is(i,r),i}function Ua(e,t,s){const o=new Ct,n=.14,a=.018;o.moveTo(-n,-a),o.lineTo(n,-a),o.lineTo(n*.82,a),o.lineTo(-n*.82,a),o.closePath();const r=new qe(o,{depth:.048,bevelEnabled:!0,bevelThickness:.006,bevelSize:.006,bevelSegments:2,curveSegments:2});return r.translate(0,e,t-.024),Is(r,s),r}function Bl(){const t=new jt(.72,.75,2.04,120,24,!0),s=t.attributes.position;for(let o=0;o<s.count;o++){const n=s.getX(o),a=s.getY(o),r=s.getZ(o),i=Math.hypot(n,r);if(i<.001)continue;const u=Math.atan2(r,n),l=Zo((a+2.04*.5)/2.04),d=Es(0,.085,l)*(1-Es(.915,1,l)),c=.018*Math.sin(l*Math.PI),p=Math.abs(Math.sin(u*12)),h=.056*Math.pow(Math.max(p,1e-6),.85)*d,f=(i+c-h)/i;s.setX(o,n*f),s.setZ(o,r*f)}return s.needsUpdate=!0,t.computeVertexNormals(),t}function Ha(e){if(e){const i=[[0,0],[1.3,0],[1.34,.018],[1.34,.052],[1.29,.066],[1.24,.066],[1.24,.133],[1.18,.147],[1.08,.147],[1.08,.217],[1,.2345],[.92,.2345],[.92,.294],[.86,.3115],[0,.3115]].map(([l,d])=>new C(l,1.4865-d)).reverse(),u=new Mo(i,48);return u.computeVertexNormals(),u}const s=[[0,0],[1.38,0],[1.38,.075],[1.32,.095],[1.24,.095],[1.24,.19],[1.18,.21],[1.08,.21],[1.08,.31],[1,.335],[.92,.335],[.92,.42],[.86,.445],[0,.445]].map(([n,a])=>new C(n,-1.62+a)),o=new Mo(s,48);return o.computeVertexNormals(),o}function Ll(){const e=(n,a)=>{const r=new Go(n,.018,12,96);r.rotateX(Math.PI*.5);const i=r.attributes.position,u=new Float32Array(i.count*3),l=new R;for(let d=0;d<i.count;d++){const c=Math.hypot(i.getX(d),i.getZ(d)),p=i.getY(d),h=Zo((c-(n-.018))/.036),m=1-Zo(Math.abs(p)/.018),f=Zo(h*.55+m*.45);l.copy(_l).lerp(Dl,f),u[d*3]=l.r,u[d*3+1]=l.g,u[d*3+2]=l.b}return r.setAttribute("color",new he(u,3)),r.translate(0,a,0),r},t=e(.785,1.06),s=e(.805,-1.06),o=Zt([t,s],!1);return t.dispose(),s.dispose(),o.computeBoundingBox(),o.computeBoundingSphere(),o}function zl(e){const t=new Be;t.name="gallery-column-assembly",t.visible=!0;const s=[],o=[],n=B=>(s.push(B),B),a=B=>(o.push(B),B),r=Wo({mode:ns.modeB,span:2.65,noiseScale:.95,edgeWidth:.04,direction:-1}),i=new Be;i.name="gallery-column-core",t.add(i);const u=a(Ee(new fe({color:1381414,metalness:.82,roughness:.25,normalMap:e.brushedNormal,normalScale:new C(.42,.42),roughnessMap:e.brushedRoughness,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),r)),l=a(Ee(new fe({color:7038863,emissive:3683930,emissiveIntensity:$n,metalness:.82,roughness:.24,normalMap:e.brushedNormal,normalScale:new C(.3,.3),envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),r)),d=a(Ee(new fe({color:7038863,emissive:3683930,emissiveIntensity:$n,metalness:.82,roughness:.24,normalMap:e.brushedNormal,normalScale:new C(.3,.3),envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),r)),c=a(Ee(new fe({color:11973329,emissive:5196659,emissiveIntensity:Ga,metalness:.88,roughness:.18,normalMap:e.brushedNormal,normalScale:new C(.22,.22),envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),r)),p=a(Ee(new fe({color:16777215,vertexColors:!0,emissive:10192885,emissiveIntensity:za,metalness:.08,roughness:.22,envMapIntensity:.9,transparent:!1,opacity:1,depthWrite:!0}),r)),h=a(Ee(new fe({color:1578028,emissive:7231183,emissiveIntensity:Oa,roughness:.09,metalness:.18,envMapIntensity:1.35,transparent:!0,opacity:.36,depthWrite:!1}),r)),m=a(Ee(new fe({color:10192885,emissive:7231183,emissiveIntensity:Wa,roughness:.2,metalness:.1,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),r)),f=Bl(),g=Ha(!1),M=Ha(!0),w=n(Zt([f,g,M],!1));f.dispose(),g.dispose(),M.dispose(),w.computeBoundingBox(),w.computeBoundingSphere();const v=new H(w,u);v.name="column-fluted-obsidian",i.add(v);const y=n(Ll()),S=new H(y,p);S.name="column-lighting-coves",i.add(S);const b=new Go(1.242,.013,8,48);b.rotateX(Math.PI*.5);const P=new Go(.925,.012,8,48);P.rotateX(Math.PI*.5);const A=[b.clone().translate(0,-1.43,0),P.clone().translate(0,-1.2,0),P.clone().translate(0,1.192,0),b.clone().translate(0,1.353,0)];b.dispose(),P.dispose();const T=n(Zt(A,!1));for(const B of A)B.dispose();T.computeBoundingBox(),T.computeBoundingSphere();const E=new H(T,d);E.name="column-trim-rings",i.add(E);const _=n(new Go(1.322,.0085,8,48));_.rotateX(Math.PI*.5),_.translate(0,1.477,0),_.computeBoundingBox(),_.computeBoundingSphere();const D=new H(_,c);D.name="column-top-chamfer-ring",i.add(D);const F=n(new jt(.84,.86,2.38,48,1,!0)),O=new H(F,h);O.name="column-smoked-glass-core",i.add(O);const k=n(new jt(.18,.18,2.48,24,1)),Z=new H(k,m);Z.name="column-amethyst-light-rod",i.add(Z);const G=new Be;G.name="gallery-panels-group",t.add(G);const re=n(new to(ko,Co,14,1));re.translate(0,0,.008),Is(re,no);const U=n(new Et(ko+.04,Co+.04,.036,14,1,1));U.translate(0,0,-.015),Is(U,no);const ge=yn(ko+.088,.038,.064,.008,Co*.5+.019,-.01,no),de=yn(ko+.088,.038,.064,.008,-.929,-.01,no),$=wn(.038,Co,.064,.008,-.615,-.01,no),N=wn(.038,Co,.064,.008,ko*.5+.025,-.01,no),V=n(Zt([ge,de,$,N],!1));ge.dispose(),de.dispose(),$.dispose(),N.dispose(),V.computeBoundingBox(),V.computeBoundingSphere();const W=yn(ko+.022,.012,.024,.004,Co*.5+.004,.008,no),z=yn(ko+.022,.012,.024,.004,-.914,.008,no),Y=wn(.012,Co-.004,.024,.004,-.595,.008,no),Q=wn(.012,Co-.004,.024,.004,ko*.5+.005,.008,no),oe=n(Zt([W,z,Y,Q],!1));W.dispose(),z.dispose(),Y.dispose(),Q.dispose(),oe.computeBoundingBox(),oe.computeBoundingSphere();const ce=Ua(Co*.5+.034,-.014,no),te=Ua(-.9440000000000001,-.014,no),X=n(Zt([ce,te],!1));ce.dispose(),te.dispose(),X.computeBoundingBox(),X.computeBoundingSphere();const j=new Et(ko-.06,.008,.012,14,1,1);j.translate(0,0,.014),Is(j,no);const pe=Co*.5-.002,Pe=j.clone().translate(0,pe,0),xe=j.clone().translate(0,-pe,0);j.dispose();const Ye=n(Zt([Pe,xe],!1));Pe.dispose(),xe.dispose(),Ye.computeBoundingBox(),Ye.computeBoundingSphere();const Xe=a(Ee(new fe({color:921375,emissive:1578028,emissiveIntensity:.24,roughness:.12,metalness:.2,envMapIntensity:1.3,transparent:!1,opacity:1,depthWrite:!0}),r)),Ge=a(Ee(new fe({color:2499899,metalness:.88,roughness:.28,normalMap:e.brushedNormal,normalScale:new C(.35,.35),roughnessMap:e.brushedRoughness,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),r)),st=a(Ee(new fe({color:12104916,metalness:.92,roughness:.18,normalMap:e.brushedNormal,normalScale:new C(.24,.24),roughnessMap:e.brushedRoughness,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),r)),Ce=new pt(V,Ge,Mn.length);Ce.name="gallery-panel-frames",Ce.userData={morphSampleWeight:2},Ce.instanceMatrix.setUsage(Ut),Ce.frustumCulled=!1,G.add(Ce);const Ze=new pt(oe,st,Mn.length);Ze.name="gallery-panel-inner-trim",Ze.userData={morphSampleWeight:2},Ze.instanceMatrix.setUsage(Ut),Ze.frustumCulled=!1,G.add(Ze);const Te=new pt(X,l,Mn.length);Te.name="gallery-panel-clasps",Te.instanceMatrix.setUsage(Ut),Te.frustumCulled=!1,G.add(Te);const $e=Mn.map((B,Me)=>{const ye=new Be;ye.name=`gallery-monolith-${B}`,G.add(ye);const Ae=e.panelTextures[B]??null,We=a(Ee(new Fo({map:Ae,emissiveMap:Ae,emissive:new R(16777215),emissiveIntensity:Ba,roughness:.24,metalness:.06,clearcoat:.88,clearcoatRoughness:.14,envMapIntensity:.85,transparent:!1,opacity:1,depthWrite:!0}),r)),nt=a(Ee(new fe({color:10328757,emissive:7231183,emissiveIntensity:La,metalness:.85,roughness:.22,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),r)),Ie=new H(re,We);Ie.name=`gallery-panel-${B}`,Ie.userData={projectId:B,panelIndex:Me,morphSampleWeight:2},ye.add(Ie);const ee=new H(U,Xe);ee.name=`gallery-backing-${B}`,ye.add(ee);const ie=new H(Ye,nt);ie.name=`gallery-fillets-${B}`,ye.add(ie);const we=(Me-2.5)*(Math.PI/3);return{root:ye,frontMesh:Ie,frontMat:We,accentMat:nt,cylAngle:we,hoverAmount:0}}),St=$e.map(B=>B.frontMesh);let x=-1,se=0,Re=null;function ze(){return St}function me(B){x=B}function K(B,Me,ye,Ae){if(B<Ml||B>yl){t.visible=!1,Re=Me;return}t.visible=!0;const We=Re===null?.016:Math.min(Math.max(Me-Re,.001),.05);Re=Me;const nt=kl(wl,Sl,B),Ie=Es(Da,ka,B),ee=Es(bl,Tl,B)*(1-Es(Al,xl,B)),ie=Vt(-Math.PI*1.1,0,nt),we=Vt(-2.2,0,nt),De=Ae?.72:1,ae=Ae?.55:.22;if(r.uMorphSpan.value=Ae?2.85:2.65,B<xs.pStart){const Ne=Math.max(ns.pEnd-ns.pStart,1e-6),be=Zo((B-ns.pStart)/Ne),{assembleB:ke}=wo(be);r.uMorphAmount.value=1-ke,r.uMorphMode.value=ns.modeB,r.uMorphDirection.value=-1,r.uMorphCenter.value.set(0,Vt(we,ae,nt),0)}else{const Ne=Math.max(xs.pEnd-xs.pStart,1e-6),be=Zo((B-xs.pStart)/Ne),{dissolveA:ke}=wo(be);r.uMorphAmount.value=ke,r.uMorphMode.value=xs.modeA,r.uMorphDirection.value=1,r.uMorphCenter.value.set(0,ae,0)}const Fe=Vt(1,Nl,Ie),Ve=De*Vt(1,.86,Ie);i.visible=!0,i.position.set(0,we,Vt(0,-2.85,Ie)),i.rotation.y=ie+Me*.08*(1-Ie*.55),i.scale.set(Ve,Ve,Ve),d.emissiveIntensity=$n*Fe,c.emissiveIntensity=Ga*Fe,p.emissiveIntensity=(za+.06*Math.sin(Me*1.65))*Fe,h.emissiveIntensity=(Oa+.04*Math.sin(Me*1.8))*Fe,m.emissiveIntensity=(Wa+.05*Math.sin(Me*2.1))*Fe;const Le=1-Math.exp(-10*We),Tt=x>=0&&x<$e.length?1:0;se=Vt(se,Tt,Le);for(let Ne=0;Ne<$e.length;Ne++){const be=$e[Ne],ke=Ne===x?1:0;be.hoverAmount=Vt(be.hoverAmount,ke,Le);const mt=.004*Math.abs(Ne-2.5),Qe=Es(Da+mt,ka+mt,B),ft=be.cylAngle+ie,vt=Pl*De,Bt=vt*Math.sin(ft),Ht=we,Ue=vt*Math.cos(ft),ue=ft;let ut,Pt,gt,L,Se;if(Ae){const Rt=Ne%2,So=Math.floor(Ne/2),_t=Rt===0?-.5:.5;ut=_t*1.48,Pt=So===0?1.88:So===1?.82:-.24,gt=_t*_t*.22-.18,L=-_t*.12,Se=.58}else{const Rt=(Ne-2.5)/2.5;ut=Rt*2.72,Pt=.58,gt=Rt*Rt*.36-.22,L=-Rt*.24,Se=.84}const je=Math.sin(Qe*Math.PI),ct=je*(Ae?.32:.62),Mt=je*(Ae?.14:.22);let Qt=Vt(Bt,ut,Qe),Lt=Vt(Ht,Pt,Qe)+Mt,uo=Vt(Ue,gt,Qe)+ct;const Ke=Vt(ue,L,Qe);Lt+=Math.sin(Me*.95+Ne*.85)*.018*Qe;const Nt=be.hoverAmount*ee,at=Rl*Nt;Qt+=Math.sin(Ke)*at,uo+=Math.cos(Ke)*at;const Kt=Ke*(1-Fl*Nt),Jt=Vt(De,Se,Qe);be.root.position.set(Qt,Lt,uo),be.root.rotation.set(0,Kt,0),be.root.scale.set(Jt,Jt,Jt),be.root.updateMatrix(),Ce.setMatrixAt(Ne,be.root.matrix),Ze.setMatrixAt(Ne,be.root.matrix),Te.setMatrixAt(Ne,be.root.matrix);const zt=Math.max(0,se-be.hoverAmount)*ee,eo=1-El*zt;be.frontMat.emissiveIntensity=Vt(Ba*eo,Cl,Nt),be.accentMat.emissiveIntensity=Vt(La*eo,Il,Nt)}Ce.instanceMatrix.needsUpdate=!0,Ze.instanceMatrix.needsUpdate=!0,Te.instanceMatrix.needsUpdate=!0;const xt=ps(B),It=(ye.active?1:.45)*xt;t.rotation.y=ye.smoothX*.052*It,t.rotation.x=-ye.smoothY*.03*It}function Oe(){Ce.dispose(),Ze.dispose(),Te.dispose();for(const B of s)B.dispose();for(const B of o)B.dispose()}return{group:t,update:K,dispose:Oe,getInteractiveMeshes:ze,setHoveredIndex:me}}const Vr=`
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
`,Yr=`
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
`,Eo=8,Hs=96,xo=1.04,jn=3.5*xo,as=bt[5],Gl=Math.max(as.pEnd-as.pStart,1e-6),Va=[-3.5*xo,-2.5*xo,-1.5*xo,-.5*xo,.5*xo,1.5*xo,2.5*xo,3.5*xo],Ol=[.68,.84,1,1.16,1.16,1,.84,.68];function Ya(e){return e>=1?1:1-Math.pow(2,-10*e)}function Wl(){const t=new Ct;t.moveTo(-5.65,-.058),t.lineTo(-4.15,.012),t.lineTo(-1.85,.052),t.lineTo(0,.072),t.lineTo(1.85,.052),t.lineTo(4.15,.012),t.lineTo(5.65,-.058),t.lineTo(5.25,-.155),t.lineTo(2.4,-.21),t.lineTo(0,-.24),t.lineTo(-2.4,-.21),t.lineTo(-5.25,-.155),t.closePath();const s=new qe(t,{depth:1.16,bevelEnabled:!0,bevelThickness:.065,bevelSize:.055,bevelOffset:0,bevelSegments:2,curveSegments:12});s.translate(0,0,-.58);const o=s.getAttribute("uv");if(o){for(let n=0;n<o.count;n++)o.setXY(n,o.getX(n)*.24,o.getY(n)*.24);o.needsUpdate=!0}return s.computeVertexNormals(),s}function Ul(){const e=new Ct;e.moveTo(-.134,0),e.lineTo(-.11,.98),e.lineTo(.112,.78),e.lineTo(.134,0),e.closePath();const t=new qe(e,{depth:.2,bevelEnabled:!0,bevelThickness:.022,bevelSize:.018,bevelOffset:0,bevelSegments:2});t.translate(0,0,-.1),t.rotateY(-Math.PI/2);const s=t.getAttribute("position");for(let o=0;o<s.count;o++){const n=s.getX(o),a=s.getY(o)+.016,r=s.getZ(o),i=He((r+.15)/.3),u=He(a),l=(1-i*.2)*(1-u*.16);s.setXYZ(o,n*l,a,r)}return s.needsUpdate=!0,t.computeVertexNormals(),t}function Hl(){const e=new jt(.0095,.011,.74,8,2,!1);e.scale(1,1,.65);const t=e.getAttribute("position");for(let s=0;s<t.count;s++){const o=t.getY(s)+.4,n=He((o-.03)/.74),a=Xt.lerp(.152,.131,n);t.setY(s,o),t.setZ(s,t.getZ(s)+a)}return t.needsUpdate=!0,e.computeVertexNormals(),e}function Vl(){const e=new kn(.05,0);return e.scale(.62,1.48,.62),e.computeVertexNormals(),e}function Yl(e){const t=new Be;t.name="HorizonAssembly",t.visible=!0;const s=new Be;t.add(s);const o=Wo({mode:as.modeB,span:3.6,noiseScale:.95,edgeWidth:.04,direction:-1}),n=Wl(),a=new fe({color:new R(1447208),emissive:new R(591892),emissiveIntensity:.12,metalness:.88,roughness:.19,normalMap:e.brushedNormal,normalScale:new C(.18,.18),roughnessMap:e.brushedRoughness,envMapIntensity:1.55,opacity:1,depthWrite:!0});Ee(a,o,"horizon-v2");const r=new H(n,a);r.castShadow=!1,r.receiveShadow=!1,s.add(r);const i=new Et(7.2,.045,.42),u=new fe({color:new R("#17152c"),metalness:.86,roughness:.34,envMapIntensity:1.05,opacity:1,depthWrite:!0});Ee(u,o,"horizon-v2");const l=new H(i,u);l.position.set(0,-.24,-.02),s.add(l);const d=new to(60,40);d.rotateX(-Math.PI/2);const c={uOpacity:{value:.96}},p=new lt({uniforms:c,vertexShader:`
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
    `,transparent:!0,depthWrite:!1}),h=new H(d,p);h.userData.skipMorphSample=!0,h.userData.skipSurfaceSample=!0,h.position.set(0,-.024,.45),h.receiveShadow=!1,s.add(h);const m={uTime:{value:0},uIntensity:{value:0},uTickStep:{value:xo*(3.25/jn)},uUnfurl:{value:1},uDeepColor:{value:new R("#6E56CF")},uMidColor:{value:new R("#9B87F5")},uPearlColor:{value:new R("#ECEAF4")}},f=new to(28,12);f.rotateX(-Math.PI/2);const g=new lt({uniforms:m,transparent:!0,depthWrite:!1,blending:$t,vertexShader:`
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
    `}),M=new H(f,g);M.userData.skipMorphSample=!0,M.userData.skipSurfaceSample=!0,M.position.set(0,-.015,.88),s.add(M);const w={uTime:{value:0},uIntensity:{value:0},uHaloColor:{value:new R("#6E56CF")},uMidColor:{value:new R("#9B87F5")},uCoreColor:{value:new R("#ECEAF4")}},v=new to(24,4.2),y=new lt({uniforms:w,transparent:!0,depthWrite:!1,blending:$t,vertexShader:`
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
    `}),S=new H(v,y);S.userData.skipMorphSample=!0,S.userData.skipSurfaceSample=!0,S.position.set(0,.72,-1.75),s.add(S);const b=new ls([new J(-5.5,.025,.1),new J(-4.15,.084,.1),new J(-1.85,.124,.1),new J(0,.145,.1),new J(1.85,.124,.1),new J(4.15,.084,.1),new J(5.5,.025,.1)],!1,"catmullrom",.5),P=new jo(b,40,.017,8,!1),A={uIntensity:{value:0},uOpacity:{value:.42},uEdgeColor:{value:new R("#6E56CF")},uMidColor:{value:new R("#9B87F5")},uCoreColor:{value:new R("#C4B5FD")}},T=new lt({uniforms:A,transparent:!0,depthWrite:!1,blending:$t,vertexShader:`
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
    `}),E=new H(P,T);E.userData.skipMorphSample=!0,E.userData.skipSurfaceSample=!0,s.add(E);const _=new jo(b,40,.0075,8,!1),D=new fe({color:new R(12891645),emissive:new R(9139445),emissiveIntensity:.78,metalness:.35,roughness:.14,opacity:1,depthWrite:!0});Ee(D,o,"horizon-v2");const F=new H(_,D);s.add(F);const O=Ul(),k=new fe({color:new R(3881060),emissive:new R(723224),emissiveIntensity:.14,metalness:.88,roughness:.18,normalMap:e.brushedNormal,normalScale:new C(.18,.18),envMapIntensity:1.65,opacity:1,depthWrite:!0});Ee(k,o,"horizon-v2");const Z=new pt(O,k,Eo);Z.instanceMatrix.setUsage(Ut),Z.castShadow=!1,Z.receiveShadow=!1,s.add(Z);const G=new Et(.32,.055,.36),re=new fe({color:new R(2630982),metalness:.88,roughness:.26,envMapIntensity:1.5,opacity:1,depthWrite:!0});Ee(re,o,"horizon-v2");const U=new pt(G,re,Eo);U.instanceMatrix.setUsage(Ut),s.add(U);const ge=Hl(),de=new fe({color:new R(12891645),emissive:new R(10192885),emissiveIntensity:.62,metalness:.25,roughness:.22,opacity:1,depthWrite:!0});Ee(de,o,"horizon-v2");const $=new pt(ge,de,Eo);$.instanceMatrix.setUsage(Ut),s.add($);const N=Vl(),V=new Fo({color:new R("#C4B5FD"),emissive:new R("#9B87F5"),emissiveIntensity:.92,metalness:.14,roughness:.08,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.65,opacity:1,depthWrite:!0});Ee(V,o,"horizon-v2");const W=new pt(N,V,Eo);W.instanceMatrix.setUsage(Ut),W.castShadow=!1,W.receiveShadow=!1,s.add(W);const z=new to(.24,1);z.translate(0,.5,0),z.rotateY(Math.PI);const Y={uIntensity:{value:0},uColor:{value:new R("#8B74F5")}},Q=new lt({uniforms:Y,transparent:!0,depthWrite:!1,blending:$t,vertexShader:`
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
    `}),oe=new pt(z,Q,Eo);oe.userData.skipMorphSample=!0,oe.userData.skipSurfaceSample=!0,oe.instanceMatrix.setUsage(Ut),s.add(oe);const ce=new Ro,te=new Ro,X=new Ro;X.rotation.order="YXZ";const j=new Float32Array(Eo),pe=new Float32Array(Eo),Pe=new Float32Array(Eo);let xe=-1,Ye=null;const Xe=new Float32Array(Hs*3),Ge=new Float32Array(Hs),st=new Float32Array(Hs),Ce=new Float32Array(Hs*3),Ze=[new R("#9B87F5"),new R("#C4B5FD"),new R("#9D9AB5")],Te=me=>{const K=Math.sin(me*12.9898+78.233)*43758.5453;return K-Math.floor(K)};for(let me=0;me<Hs;me++){const K=Te(me*3+1),Oe=Te(me*3+2),B=Te(me*3+3);let Me=(K-.5)*11.6;const ye=Oe*2.2-.35,Ae=(B-.5)*3.4-.4;Me<-1.8&&ye>.9&&(Me=Math.abs(Me)),Xe[me*3]=Me,Xe[me*3+1]=ye,Xe[me*3+2]=Ae,Ge[me]=Te(me+101)*Math.PI*2,st[me]=.045+Te(me+211)*.055;const We=Ze[me%Ze.length];Ce[me*3]=We.r,Ce[me*3+1]=We.g,Ce[me*3+2]=We.b}const $e=new kt;$e.setAttribute("position",new he(Xe,3)),$e.setAttribute("color",new he(Ce,3)),$e.setAttribute("aPhase",new he(Ge,1)),$e.setAttribute("aSpeed",new he(st,1));const St=typeof window<"u"&&Number.isFinite(window.devicePixelRatio)?window.devicePixelRatio:1,x=Math.min(Math.max(St,1),2),se={uTime:{value:0},uOpacity:{value:0},uPointScale:{value:38*x},uParticleMap:{value:e.particle}},Re=new lt({uniforms:se,transparent:!0,depthWrite:!1,blending:$t,vertexShader:`
      ${Vr}
      ${Yr}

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
    `}),ze=new Br($e,Re);return ze.userData.skipMorphSample=!0,ze.userData.skipSurfaceSample=!0,t.add(ze),{group:t,update(me,K,Oe,B){if(me<.86){t.visible=!1;return}t.visible=!0;const Me=He((me-as.pStart)/Gl),{assembleB:ye}=wo(Me),Ae=qt(as.pStart,.915,me),We=Ya(Ae),nt=qt(.915,1,me),Ie=1-qt(.985,1,me)*.12,ee=Math.sin(He((me-as.pStart)/.052)*Math.PI),ie=B?.46:1,we=B?.56:1,De=.94+.06*We;s.scale.setScalar(ie*De);const ae=we*Xt.lerp(.46,1,We);r.scale.set(ae,1,1),l.scale.set(ae,1,1),E.scale.set(ae,1,1),F.scale.set(ae,1,1);const Fe=B?.14:-.1-nt*.04,Ve=B?Xt.lerp(.5,.4,We):Xt.lerp(.32,.24,We)-nt*.015,Le=ps(me),Tt=.035*(1-nt*.35)*Le,xt=Oe.smoothX*Tt,It=Ve+Oe.smoothY*(Tt*.55);s.position.set(0,Fe,0),s.rotation.set(It,xt,0),o.uMorphMode.value=as.modeB,o.uMorphDirection.value=-1,o.uMorphAmount.value=1-ye,o.uMorphCenter.value.set(0,B?.14:-.1,0),a.emissiveIntensity=.12*Ie,k.emissiveIntensity=.14*Ie,c.uOpacity.value=.96*Ae*Ie,h.visible=c.uOpacity.value>.002;const Ne=.94+Math.sin(K*1.15)*.06,be=Ae*Ne*Ie,ke=be*.86,mt=Ae*(.9+Math.sin(K*.72)*.08)*Ie+ee*.26;A.uIntensity.value=be+ee*.58,A.uOpacity.value=.42*Ae*Ie,E.visible=A.uOpacity.value>.002;const Qe=B?.94:3.25/jn,ft=xo*we*Qe;m.uTime.value=K,m.uIntensity.value=ke,m.uTickStep.value=ft,m.uUnfurl.value=ae,M.visible=ke>.002,w.uTime.value=K,w.uIntensity.value=mt,S.visible=mt>.002,Y.uIntensity.value=be,oe.visible=be>.002,D.emissiveIntensity=(.78*Ne+ee*.58)*Ie,de.emissiveIntensity=.62*Ne*Ie,V.emissiveIntensity=(.92*Ne+ee*.34)*Ie;const vt=.32,Bt=Math.min(me,.94);if(Math.abs(Bt-xe)>1e-5||B!==Ye){xe=Bt,Ye=B;for(let Ue=0;Ue<Eo;Ue++){const ue=Va[Ue]*we*Qe,Pt=Math.abs(Va[Ue])/jn*.35,gt=qt(.878+Pt*.016,.916+Pt*.012,me),L=Ya(gt),Se=Ol[Ue]*Math.max(.001,L);Pe[Ue]=ue,j[Ue]=Se,pe[Ue]=L,ce.position.set(ue,0,-.02),ce.rotation.set(0,vt,0),ce.scale.set(1,Se,1),ce.updateMatrix(),Z.setMatrixAt(Ue,ce.matrix),$.setMatrixAt(Ue,ce.matrix),ce.position.set(ue,.018,-.02),ce.rotation.set(0,vt,0),ce.scale.set(1,Math.max(.001,L),1),ce.updateMatrix(),U.setMatrixAt(Ue,ce.matrix),X.position.set(ue,-.011,.56),X.rotation.set(Math.PI/2,vt,0),X.scale.set(1,Se*.9,1),X.updateMatrix(),oe.setMatrixAt(Ue,X.matrix)}Z.instanceMatrix.needsUpdate=!0,U.instanceMatrix.needsUpdate=!0,$.instanceMatrix.needsUpdate=!0,oe.instanceMatrix.needsUpdate=!0}for(let Ue=0;Ue<Eo;Ue++){const ue=j[Ue]+.13+.04*Math.sin(K*.85+Ue*.9),ut=Math.max(.001,pe[Ue]);te.position.set(Pe[Ue],ue,-.02),te.rotation.set(0,vt+K*.32+Ue*.42,0),te.scale.setScalar(ut),te.updateMatrix(),W.setMatrixAt(Ue,te.matrix)}W.instanceMatrix.needsUpdate=!0;const Ht=Ae*.34*Ie;se.uTime.value=K,se.uOpacity.value=Ht,ze.visible=Ht>.002,ze.position.x=Oe.smoothX*.18*Le,ze.position.y=Oe.smoothY*.08*Le},dispose(){n.dispose(),a.dispose(),i.dispose(),u.dispose(),d.dispose(),p.dispose(),f.dispose(),g.dispose(),v.dispose(),y.dispose(),P.dispose(),T.dispose(),_.dispose(),D.dispose(),O.dispose(),k.dispose(),G.dispose(),re.dispose(),ge.dispose(),de.dispose(),N.dispose(),V.dispose(),z.dispose(),Q.dispose(),$e.dispose(),Re.dispose()}}}const go=18,Xa=12,Za=24,Bn=[-.76,0,.76],Ln=.035,Xl=.036,Nn=.28,$a=.065,ia=.46,Xr=.14,Zl=.085,$l=ia*.5+Xr,jl=3.8,ql="monolith-glass-diffraction-v1",la=[[.03,-1.78],[.34,-1.78],[.54,-1.56],[.54,-.96],[.46,-.82],[.46,-.46],[.56,-.32],[.56,.34],[.46,.48],[.46,.84],[.54,.98],[.54,1.54],[.24,1.78],[.03,1.78]],zn=[[.03,1.78],[.03,.88],[.18,.72],[.18,-.72],[.03,-.88],[.03,-1.78]];function ga(e,t){const s=Zt(e,!1);for(const o of e)o.dispose();if(!s)throw new Error(`MonolithAssembly: failed to merge ${t}`);return s}function Zr(e,t){const s=Math.abs(e);let o=0;s<=Nn?o=$a*He((s-.03)/(Nn-.03)):o=$a*He((.56-s)/(.56-Nn));let n=0;for(let a=0;a<Bn.length;a++){const r=Math.abs(t-Bn[a]);if(r<Ln){const i=1-r/Ln;i>n&&(n=i)}}return o-n*Xl}function Sn(e,t,s){const o=e.attributes.position,n=e.attributes.uv,a=Math.floor(o.count/3),r=[],i=[],u=!!n,l=1e-6,d=(p,h,m,f,g)=>{r.push(p,h,m),u&&i.push(f,g)};for(let p=0;p<a;p++){const h=p*3,m=h+1,f=h+2,g=[[o.getX(h),o.getY(h),o.getZ(h),u?n.getX(h):0,u?n.getY(h):0,(t===0?o.getX(h):o.getY(h))-s],[o.getX(m),o.getY(m),o.getZ(m),u?n.getX(m):0,u?n.getY(m):0,(t===0?o.getX(m):o.getY(m))-s],[o.getX(f),o.getY(f),o.getZ(f),u?n.getX(f):0,u?n.getY(f):0,(t===0?o.getX(f):o.getY(f))-s]],M=[],w=[];for(let U=0;U<3;U++)g[U][5]>=l?M.push(U):g[U][5]<=-l&&w.push(U);if(M.length===0||w.length===0){for(let U=0;U<3;U++)d(g[U][0],g[U][1],g[U][2],g[U][3],g[U][4]);continue}let v=-1;if(M.length===1&&w.length===2?v=M[0]:w.length===1&&M.length===2&&(v=w[0]),v===-1){const U=M[0]!==0&&w[0]!==0?0:M[0]!==1&&w[0]!==1?1:2,ge=(U+1)%3,de=(U+2)%3,$=g[U],N=g[ge],V=g[de],W=N[5]/(N[5]-V[5]),z=N[0]+(V[0]-N[0])*W,Y=N[1]+(V[1]-N[1])*W,Q=N[2]+(V[2]-N[2])*W,oe=N[3]+(V[3]-N[3])*W,ce=N[4]+(V[4]-N[4])*W;d($[0],$[1],$[2],$[3],$[4]),d(N[0],N[1],N[2],N[3],N[4]),d(z,Y,Q,oe,ce),d($[0],$[1],$[2],$[3],$[4]),d(z,Y,Q,oe,ce),d(V[0],V[1],V[2],V[3],V[4]);continue}const y=g[v],S=g[(v+1)%3],b=g[(v+2)%3],P=y[5]/(y[5]-S[5]),A=y[5]/(y[5]-b[5]),T=y[0]+(S[0]-y[0])*P,E=y[1]+(S[1]-y[1])*P,_=y[2]+(S[2]-y[2])*P,D=y[3]+(S[3]-y[3])*P,F=y[4]+(S[4]-y[4])*P,O=y[0]+(b[0]-y[0])*A,k=y[1]+(b[1]-y[1])*A,Z=y[2]+(b[2]-y[2])*A,G=y[3]+(b[3]-y[3])*A,re=y[4]+(b[4]-y[4])*A;d(y[0],y[1],y[2],y[3],y[4]),d(T,E,_,D,F),d(O,k,Z,G,re),d(T,E,_,D,F),d(S[0],S[1],S[2],S[3],S[4]),d(b[0],b[1],b[2],b[3],b[4]),d(T,E,_,D,F),d(b[0],b[1],b[2],b[3],b[4]),d(O,k,Z,G,re)}const c=new kt;return c.setAttribute("position",new is(r,3)),u&&c.setAttribute("uv",new is(i,2)),e.dispose(),c}function Ql(e,t=.91){const s=e.attributes.position,o=s.count,n=Math.floor(o/3),a=new Float32Array(n*3),r=new Float32Array(n),i=new Map;for(let l=0;l<n;l++){const d=l*3,c=d+1,p=d+2,h=s.getX(d),m=s.getY(d),f=s.getZ(d),g=s.getX(c)-h,M=s.getY(c)-m,w=s.getZ(c)-f,v=s.getX(p)-h,y=s.getY(p)-m,S=s.getZ(p)-f,b=M*S-w*y,P=w*v-g*S,A=g*y-M*v,T=Math.hypot(b,P,A),E=l*3;T>1e-8?(a[E]=b/T,a[E+1]=P/T,a[E+2]=A/T,r[l]=T):(a[E]=0,a[E+1]=0,a[E+2]=1,r[l]=0);for(let _=0;_<3;_++){const D=d+_,F=`${Math.round(s.getX(D)*1e3)},${Math.round(s.getY(D)*1e3)},${Math.round(s.getZ(D)*1e3)}`;let O=i.get(F);O||(O=[],i.set(F,O)),O.push(l)}}const u=new Float32Array(o*3);for(let l=0;l<n;l++){const d=l*3,c=a[d],p=a[d+1],h=a[d+2];for(let m=0;m<3;m++){const f=l*3+m,g=`${Math.round(s.getX(f)*1e3)},${Math.round(s.getY(f)*1e3)},${Math.round(s.getZ(f)*1e3)}`,M=i.get(g);let w=0,v=0,y=0;if(M)for(let P=0;P<M.length;P++){const A=M[P],T=A*3,E=a[T],_=a[T+1],D=a[T+2];if(c*E+p*_+h*D>=t){const F=r[A];w+=E*F,v+=_*F,y+=D*F}}const S=Math.hypot(w,v,y),b=f*3;S>1e-8?(u[b]=w/S,u[b+1]=v/S,u[b+2]=y/S):(u[b]=c,u[b+1]=p,u[b+2]=h)}}e.setAttribute("normal",new he(u,3))}function Ma(e,t=.45){const s=e.attributes.position,o=e.attributes.normal;if(!s||!o)return;let n=e.attributes.uv;(!n||n.count!==s.count)&&(n=new he(new Float32Array(s.count*2),2),e.setAttribute("uv",n));for(let a=0;a<s.count;a++){const r=s.getX(a),i=s.getY(a),u=s.getZ(a),l=o.getX(a),d=o.getZ(a),c=(Math.abs(l)>Math.abs(d)?u:r)*t,p=i*t;n.setXY(a,c,p)}n.needsUpdate=!0}function Kl(e){const t=[...la,...zn.slice(1,zn.length-1)],s=e===1?t:t.slice().reverse().map(([n,a])=>[-n,a]),o=new Ct;o.moveTo(s[0][0],s[0][1]);for(let n=1;n<s.length;n++)o.lineTo(s[n][0],s[n][1]);return o.closePath(),o}function ja(e){const t=Kl(e),s=new qe(t,{depth:ia,bevelEnabled:!0,bevelThickness:Xr,bevelSize:Zl,bevelSegments:3,curveSegments:8});s.translate(0,0,-ia*.5),s.computeBoundingBox();let o=1;if(s.boundingBox){const r=s.boundingBox.max.y-s.boundingBox.min.y;r>0&&(o=jl/r,s.scale(1,o,1))}let n=s;n=Sn(n,0,e*Nn);for(let r=0;r<Bn.length;r++){const i=Bn[r];n=Sn(n,1,i-Ln),n=Sn(n,1,i),n=Sn(n,1,i+Ln)}const a=n.attributes.position;for(let r=0;r<a.count;r++){const i=a.getX(r),u=a.getY(r),l=a.getZ(r),d=tt(.18,.3,Math.abs(l));if(d>0){const c=l>=0?1:-1,p=Zr(i,u)*d;a.setZ(r,l+c*p)}}return a.needsUpdate=!0,Ql(n,.91),Ma(n,.45),n.computeBoundingSphere(),{geometry:n,scaleY:o}}function bn(e,t,s,o,n,a,r,i){const u=e.map(([p,h])=>[(p+n)*t,h*s]),l=[],d=.022;for(let p=0;p<u.length;p++){const h=u[p];if(p>0&&p<u.length-1){const m=u[p-1],f=u[p+1],g=Math.hypot(h[0]-m[0],h[1]-m[1]),M=Math.hypot(f[0]-h[0],f[1]-h[1]),w=Math.min(d,g*.28),v=Math.min(d,M*.28);g>1e-4&&l.push([h[0]-(h[0]-m[0])/g*w,h[1]-(h[1]-m[1])/g*w]),M>1e-4&&l.push([h[0]+(f[0]-h[0])/M*v,h[1]+(f[1]-h[1])/M*v])}else l.push(h)}const c=[];for(const p of[1,-1]){const h=l.map(([f,g])=>{const M=p*($l+a+Zr(f,g));return new J(f,g,M)}),m=new ls(h,!1,"centripetal",.08);c.push(new jo(m,r,o,i,!1))}return ga(c,"shell contour tube")}function Jl(){const t=new Ct;for(let n=0;n<6;n++){const a=n/6*Math.PI*2+Math.PI/6,r=Math.cos(a)*.36,i=Math.sin(a)*.36;n===0?t.moveTo(r,i):t.lineTo(r,i)}t.closePath();const s=new qe(t,{depth:2.32,bevelEnabled:!0,bevelThickness:.14,bevelSize:.065,bevelSegments:3,curveSegments:1});s.translate(0,0,-1.16),s.rotateX(Math.PI/2);const o=s;return o.computeVertexNormals(),o.computeBoundingSphere(),o}function e0(){const e=[];for(let o=0;o<Xa;o++){const n=o/Xa*Math.PI*2,a=new Et(.01,2.1,.085);a.translate(0,0,.145),a.rotateY(n),e.push(a)}const s=ga(e,"diffraction ribs");return s.computeBoundingSphere(),s}function qa(e,t,s,o){const n=e+(t-e)*.55,a=Math.min(.025,s*.32),r=[new C(e+a,-s),new C(n,-s),new C(n,-s*.62),new C(t-a,-s*.62),new C(t,-s*.62+a)],i=t+.014,u=.008;o?r.push(new C(t,-s*.24),new C(t-.032,-s*.15),new C(t-.032,s*.15),new C(t,s*.24)):r.push(new C(t,-s*.22),new C(i,-s*.22+u),new C(i,s*.22-u),new C(t,s*.22)),r.push(new C(t,s*.62-a),new C(t-a,s*.62),new C(n,s*.62),new C(n,s),new C(e+a,s),new C(e,s-a),new C(e,-s+a),new C(e+a,-s));const l=new Mo(r,56);return l.computeVertexNormals(),Ma(l,.45),l}function t0(e){const t=[];for(let o=0;o<Za;o++){const n=o%6===0,a=o/Za*Math.PI*2,r=n?.068:.042,i=n?.014:.01,u=n?.028:.022,l=new Et(i,r,u);l.translate(0,0,e-.012),l.rotateY(a),t.push(l)}const s=ga(t,"ringMid notches");return s.computeBoundingSphere(),s}function o0(){const e=new Ct;e.moveTo(-.2,-.075),e.lineTo(.16,-.075),e.lineTo(.23,-.02),e.lineTo(.23,.02),e.lineTo(.16,.075),e.lineTo(-.2,.075),e.lineTo(-.24,.032),e.lineTo(-.24,-.032),e.closePath();const t=new qe(e,{depth:.022,bevelEnabled:!0,bevelThickness:.004,bevelSize:.008,bevelSegments:1,curveSegments:1});return t.translate(0,0,-.011),t.rotateX(Math.PI/2),t.computeVertexNormals(),Ma(t,.65),t}function s0(e,t,s){Ee(e,t,"glass");const o=e.onBeforeCompile;e.customProgramCacheKey=()=>ql,e.onBeforeCompile=(n,a)=>{o.call(e,n,a),n.uniforms.uDiffTime=s,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
`)},e.needsUpdate=!0}function n0(e){const t=new Be;t.name="MonolithAssembly";const s=new Be;s.name="MonolithPivot",t.add(s);const o=new Be;o.name="MonolithSolids",s.add(o);const n=[],a=[],r=bt[0],i=Wo({mode:r.modeA,span:2.6,noiseScale:.95,edgeWidth:.04,peelAmp:.14,swirlAmp:.09,peelBand:.18,direction:1}),u={value:0},l=ja(1),d=ja(-1);n.push(l.geometry,d.geometry);const c=new fe({color:3749976,emissive:new R("#131126"),emissiveIntensity:.2,metalness:.8,roughness:.3,normalMap:e.brushedNormal,normalScale:new C(.2,.2),roughnessMap:e.brushedRoughness,envMapIntensity:1.55,transparent:!1,opacity:1,depthWrite:!0});a.push(c),Ee(c,i);const p=new H(l.geometry,c);p.name="MonolithShellRight";const h=new H(d.geometry,c);h.name="MonolithShellLeft",o.add(h,p);const m=bn(zn,1,l.scaleY,.011,.004,-.006,72,8),f=bn(zn,-1,d.scaleY,.011,.004,-.006,72,8);n.push(m,f);const g=new fe({color:new R("#9B87F5"),emissive:new R("#9B87F5"),emissiveIntensity:.8,roughness:.18,metalness:.22,transparent:!1,opacity:1,depthWrite:!0});a.push(g),Ee(g,i);const M=new H(m,g);M.name="MonolithInnerWaveguideRight";const w=new H(f,g);w.name="MonolithInnerWaveguideLeft",p.add(M),h.add(w);const v=bn(la,1,l.scaleY,.0075,.002,-.002,96,8),y=bn(la,-1,d.scaleY,.0075,.002,-.002,96,8);n.push(v,y);const S=new fe({color:new R("#B8B4D4"),metalness:.94,roughness:.18,envMapIntensity:1.65,transparent:!1,opacity:1,depthWrite:!0});a.push(S),Ee(S,i);const b=new H(v,S);b.name="MonolithChamferRibRight";const P=new H(y,S);P.name="MonolithChamferRibLeft",p.add(b),h.add(P);const A=Jl();n.push(A);const T=new Fo({color:5324704,emissive:new R("#2a1f58"),emissiveIntensity:.32,roughness:.1,metalness:.08,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:2,transparent:!0,opacity:.74,depthWrite:!1});a.push(T),s0(T,i,u);const E=new H(A,T);E.name="OpticalGlassCore",E.renderOrder=2,o.add(E);const _=new jt(.025,.025,2.75,16);n.push(_);const D=new fe({color:new R("#9B87F5"),emissive:new R("#9B87F5"),emissiveIntensity:1,roughness:.15,metalness:.1,transparent:!1,opacity:1,depthWrite:!0});a.push(D),Ee(D,i);const F=new H(_,D);F.name="OpticalCoreFilament",F.renderOrder=1,E.add(F);const O=e0();n.push(O);const k=new fe({color:new R("#7C69DB"),emissive:new R("#6E56CF"),emissiveIntensity:.42,metalness:.86,roughness:.2,envMapIntensity:1.5,transparent:!1,opacity:1,depthWrite:!0});a.push(k),Ee(k,i);const Z=new H(O,k);Z.name="OpticalDiffractionRibs",Z.renderOrder=1,E.add(Z);const G=qa(.45,.62,.11,!1),re=qa(.49,.74,.15,!0),U=t0(.74);n.push(G,re,U);const ge=new fe({color:new R("#2b2844"),metalness:.86,roughness:.26,normalMap:e.brushedNormal,normalScale:new C(.12,.12),roughnessMap:e.brushedRoughness,envMapIntensity:1.35,transparent:!1,opacity:1,depthWrite:!0});a.push(ge),Ee(ge,i);function de(x,se,Re){const ze=new H(se,ge);return ze.name=x,ze.position.y=Re,o.add(ze),ze}const $=de("CalibrationRingTop",G,.76),N=de("CalibrationRingMid",re,0),V=de("CalibrationRingBottom",G,-.76),W=new H(U,S);W.name="CalibrationRingMidNotches",N.add(W);const z=o0();n.push(z);const Y=new Fo({color:16777215,metalness:.85,roughness:.18,emissive:new R("#6E56CF"),emissiveIntensity:.08,clearcoat:1,clearcoatRoughness:.14,normalMap:e.brushedNormal,normalScale:new C(.08,.08),roughnessMap:e.brushedRoughness,envMapIntensity:1.65,transparent:!1,opacity:1,depthWrite:!0});a.push(Y),Ee(Y,i);const Q=new pt(z,Y,go);Q.name="SignalLamellae",Q.instanceMatrix.setUsage(Ut),o.add(Q);const oe=new Float32Array(go),ce=new Float32Array(go),te=new Float32Array(go),X=new Float32Array(go),j=new Float32Array(go),pe=new Float32Array(go),Pe=new Float32Array(go),xe=new R("#2B2848"),Ye=new R("#9B87F5");for(let x=0;x<go;x++){const se=x/(go-1)-.5,Re=x/go*Math.PI*2+.35;oe[x]=se,ce[x]=Math.cos(Re),te[x]=Math.sin(Re),X[x]=se*1.64,j[x]=se*2.42,pe[x]=-Re+Math.PI*.5,Pe[x]=se*.32,Q.setColorAt(x,x%2===1?Ye:xe)}Q.instanceColor&&(Q.instanceColor.needsUpdate=!0);const Xe=new Ro,Ge=new J;let st=Number.NaN,Ce=Number.NaN,Ze=Number.NaN,Te=null;function $e(x,se,Re,ze){const me=He(x);if(me>=.265){t.visible=!1;return}t.visible=!0;const K=qt(.085,.17,me);ze?(t.position.set(0,.92+.14*K,0),t.scale.setScalar(.72-.18*K),Te=!0):Te!==!1&&(t.position.set(0,.06,0),t.scale.setScalar(.9),Te=!1);const Oe=He((me-r.pStart)/(r.pEnd-r.pStart)),B=wo(Oe).dissolveA;i.uMorphAmount.value=B,i.uMorphMode.value=r.modeA,i.uMorphDirection.value=1,t.parent?(t.updateWorldMatrix(!0,!1),t.getWorldPosition(Ge)):Ge.copy(t.position),i.uMorphCenter.value.copy(Ge),u.value=se;const Me=1-tt(.14,.2,me);s.position.y=Math.sin(se*.85)*.055*Me;const ye=ps(me),Ae=(Re.active?1:.35)*ye,We=1-.55*K,nt=Re.smoothX*.22*Ae*We,Ie=Re.smoothY*.14*Ae*We,we=(.24+.35*tt(0,.11,me))*(1-K)+Math.PI*K;s.rotation.y=we+nt+Math.sin(se*.42)*.04*(1-K)*Me,s.rotation.x=Ie+Math.cos(se*.38)*.025*(1-K)*Me,g.emissiveIntensity=.8+.55*K;const De=.015+1.265*K,ae=-.18*K;if(h.position.set(-De,0,ae),h.rotation.z=.08*K,p.position.set(De,0,ae),p.rotation.z=-.08*K,E.position.set(0,.06*K,.22*K),E.rotation.y=-.45*K+se*.12,$.position.y=.76+.58*K,$.scale.setScalar(1+.14*K),$.rotation.set(.22*K,se*.18,-.14*K),N.position.y=0,N.scale.setScalar(1+.2*K),N.rotation.set(-.18*K,-se*.14,.16*K),V.position.y=-.76-.58*K,V.scale.setScalar(1+.14*K),V.rotation.set(.22*K,se*.16,.14*K),Math.abs(se-st)>=1e-5||Math.abs(K-Ce)>=1e-5||Math.abs(Me-Ze)>=1e-5){const Ve=.78*K,Le=1+.2*K,Tt=.014*(1-K*.5)*Me,xt=se*1.4,It=se*.7,Ne=.1*K,be=.26*K;for(let ke=0;ke<go;ke++){const mt=ce[ke],Qe=te[ke],ft=X[ke],vt=Math.sin(xt+ke*.45)*Tt;Xe.position.set(mt*Ve,ft+(j[ke]-ft)*K+vt,Qe*Ve);const Bt=Pe[ke]+Math.sin(It+ke*.25)*.04*Me;Xe.rotation.set(.18+Ne*mt,Bt+(pe[ke]-Bt)*K,be*Qe),Xe.scale.set(Le,1,Le),Xe.updateMatrix(),Q.setMatrixAt(ke,Xe.matrix)}Q.instanceMatrix.needsUpdate=!0,st=se,Ce=K,Ze=Me}}function St(){for(const x of n)x.dispose();for(const x of a)x.dispose()}return{group:t,update:$e,dispose:St}}const dt={WIDTH:4.4,DEPTH:2.75,HALF_WIDTH:2.2,HALF_DEPTH:1.375,RPE_THICKNESS:.075},Gn=1/dt.HALF_WIDTH,On=1/dt.HALF_DEPTH,a0=.055,r0=.18,i0=.085,l0=.24,pn=[{x:-.22,z:.14,amp:.28,sx:.13,sz:.12,sharpness:1.48},{x:.16,z:.08,amp:.26,sx:.12,sz:.13,sharpness:1.52},{x:-.04,z:-.28,amp:.31,sx:.14,sz:.13,sharpness:1.6},{x:.44,z:.28,amp:.27,sx:.15,sz:.13,sharpness:1.38},{x:-.52,z:-.1,amp:.25,sx:.14,sz:.15,sharpness:1.32},{x:.28,z:-.44,amp:.22,sx:.13,sz:.12,sharpness:1.55},{x:-.38,z:.48,amp:.21,sx:.15,sz:.13,sharpness:1.28},{x:.02,z:.56,amp:.17,sx:.16,sz:.14,sharpness:1.22},{x:-1.04,z:.44,amp:.22,sx:.22,sz:.18,sharpness:1.18},{x:-.76,z:.24,amp:.24,sx:.21,sz:.17,sharpness:1.22},{x:-.58,z:.56,amp:.19,sx:.2,sz:.16,sharpness:1.25},{x:.68,z:-.26,amp:.29,sx:.19,sz:.16,sharpness:1.35},{x:.96,z:-.44,amp:.23,sx:.21,sz:.17,sharpness:1.2},{x:.84,z:.46,amp:.2,sx:.16,sz:.14,sharpness:1.36},{x:-.88,z:-.46,amp:.23,sx:.17,sz:.15,sharpness:1.4},{x:-1.26,z:-.14,amp:.16,sx:.19,sz:.17,sharpness:1.18},{x:1.24,z:.16,amp:.18,sx:.17,sz:.15,sharpness:1.3},{x:.54,z:.82,amp:.14,sx:.2,sz:.22,sharpness:1.16},{x:-1.58,z:.26,amp:.09,sx:.16,sz:.15,sharpness:1.24},{x:-1.48,z:-.68,amp:.08,sx:.18,sz:.16,sharpness:1.18},{x:-.42,z:-.86,amp:.11,sx:.17,sz:.14,sharpness:1.26},{x:1.44,z:-.64,amp:.1,sx:.17,sz:.15,sharpness:1.22},{x:1.62,z:.52,amp:.07,sx:.16,sz:.15,sharpness:1.15},{x:-.94,z:.9,amp:.1,sx:.22,sz:.24,sharpness:1.17}],c0=pn.length;function Qa(e){return e<-1.25?-1.25:e>1.25?1.25:e}function Ps(e,t){const s=e*Gn,o=t*On,n=s*s,a=o*o,r=-.11*Math.exp(-(n/.14+a/.22)),i=.011*Math.sin(e*3.1+t*1.6)*Math.cos(t*2.4-e*.9)+.007*Math.sin(e*6.3-t*3.8);return .26+.56*n+.16*s+.08*a+r+i}function p0(e,t){const s=e*Gn,o=t*On;return-.7+.12*s*s+.02*o*o+.02*s}function u0(e,t){const s=e*Gn,o=t*On;return-.38+.16*s*s+.03*o*o+.035*s}function h0(e,t){let s=0;for(let d=0;d<c0;d++){const c=pn[d],p=(e-c.x)/c.sx,h=(t-c.z)/c.sz,m=p*p+h*h;if(m<14){const f=Math.pow(Math.max(m,0),c.sharpness);f<20&&(s+=c.amp*Math.exp(-f))}}const o=Math.sin(e*5.2+t*3.7)*Math.cos(t*4.9-e*2.1),n=Math.sin(e*9.8-t*7.4)*.5+.5,a=.009*(o*.5+.5)+.007*n,r=Qa(e*Gn),i=Qa(t*On),u=Math.max(.45,1-.35*r*r*i*i),l=s+a*u;return l>0?l:0}function Uo(e,t,s){const o=Ps(e,t),n=p0(e,t),a=u0(e,t),r=a+a0,i=o-r0,u=r+h0(e,t),l=u<i?u:i;return s.bottomY=n,s.bruchY=a,s.rpeY=l,s.ezY=Math.min(l+i0,o-.08),s.onlY=Math.min(l+l0,o-.04),s.topY=o,s.drusenAmp=l-r,s}const $r=1/.28,Vs=.01,d0=.05;function ya(e){return e<=0?0:e>=1?1:e}function m0(e,t,s){const o=ya((s-e)/(t-e));return o*o*(3-2*o)}function jr(e,t){return e>65535?new Uint32Array(t):new Uint16Array(t)}function qr(){return{bottomY:0,bruchY:0,rpeY:0,ezY:0,onlY:0,topY:0,drusenAmp:0}}function f0(e=112,t=72){const s=Math.max(1,Math.floor(e)),o=Math.max(1,Math.floor(t)),n=s+1,a=o+1,r=n*a,i=s*o*6,u=new Float32Array(r*3),l=new Float32Array(r*3),d=new Float32Array(r*2),c=new Float32Array(r),p=new Float32Array(r),h=jr(r,i),{HALF_WIDTH:m,HALF_DEPTH:f,WIDTH:g,DEPTH:M}=dt,w=1/m,v=1/f,y=1/(2*Vs),S=qr();let b=0;for(let T=0;T<=o;T++){const E=T/o,_=-f+E*M,F=_*v/.86,O=F*F;for(let k=0;k<=s;k++){const Z=k/s,G=-m+Z*g,U=G*w/.88;Uo(G,_,S);const ge=Ps(G,_),de=(Ps(G+Vs,_)-Ps(G-Vs,_))*y,$=(Ps(G,_+Vs)-Ps(G,_-Vs))*y,V=1/Math.hypot(de,1,$),W=b*3;u[W]=G,u[W+1]=ge,u[W+2]=_,l[W]=-de*V,l[W+1]=V,l[W+2]=-$*V;const z=b*2;d[z]=Z,d[z+1]=E;const Y=Math.sqrt(U*U+O);c[b]=1-m0(.38,.96,Y),p[b]=ya(S.drusenAmp*$r),b++}}let P=0;for(let T=0;T<o;T++){const E=T*n,_=E+n;for(let D=0;D<s;D++){const F=E+D,O=F+1,k=_+D,Z=k+1;h[P++]=F,h[P++]=k,h[P++]=O,h[P++]=O,h[P++]=k,h[P++]=Z}}const A=new kt;return A.setAttribute("position",new he(u,3)),A.setAttribute("normal",new he(l,3)),A.setAttribute("uv",new he(d,2)),A.setAttribute("aFoveaMask",new he(c,1)),A.setAttribute("aDrusenUnder",new he(p,1)),A.setIndex(new he(h,1)),A.computeBoundingBox(),A.computeBoundingSphere(),A}function v0(e,t,s){const o=e.segments,n=o+1,a=t+1,r=n*a,i=o*t*6,u=new Float32Array(r*3),l=new Float32Array(r*3),d=new Float32Array(r*2),c=new Float32Array(r),p=new Float32Array(r),h=new Float32Array(r),m=new Float32Array(r),f=new Float32Array(r),g=new Float32Array(r),M=new Float32Array(r),w=jr(r,i),v=e.endX-e.startX,y=e.endZ-e.startZ,{normalX:S,normalZ:b,faceId:P}=e;for(let E=0;E<=o;E++){const _=E/o,D=e.startX+v*_,F=e.startZ+y*_;Uo(D,F,s);const{bottomY:O,topY:k,rpeY:Z,bruchY:G,ezY:re,onlY:U,drusenAmp:ge}=s,de=k-O,N=1/Math.max(d0,de),V=(Z-O)*N,W=(G-O)*N,z=(re-O)*N,Y=(U-O)*N,Q=ya(ge*$r);for(let oe=0;oe<=t;oe++){const ce=oe/t,te=oe*n+E,X=te*3,j=te*2;u[X]=D,u[X+1]=O+de*ce,u[X+2]=F,l[X]=S,l[X+1]=0,l[X+2]=b,d[j]=_,d[j+1]=ce,c[te]=ce,p[te]=V,h[te]=W,m[te]=z,f[te]=Y,g[te]=Q,M[te]=P}}let A=0;for(let E=0;E<t;E++){const _=E*n,D=_+n;for(let F=0;F<o;F++){const O=_+F,k=O+1,Z=D+F,G=Z+1;w[A++]=O,w[A++]=k,w[A++]=Z,w[A++]=k,w[A++]=G,w[A++]=Z}}const T=new kt;return T.setAttribute("position",new he(u,3)),T.setAttribute("normal",new he(l,3)),T.setAttribute("uv",new he(d,2)),T.setAttribute("aStratT",new he(c,1)),T.setAttribute("aRpeT",new he(p,1)),T.setAttribute("aBruchT",new he(h,1)),T.setAttribute("aEzT",new he(m,1)),T.setAttribute("aOnlT",new he(f,1)),T.setAttribute("aDrusenAmp",new he(g,1)),T.setAttribute("aWallFace",new he(M,1)),T.setIndex(new he(w,1)),T}function g0(e=112,t=72,s=28){const o=Math.max(1,Math.floor(e)),n=Math.max(1,Math.floor(t)),a=Math.max(1,Math.floor(s)),{HALF_WIDTH:r,HALF_DEPTH:i}=dt,u=[{faceId:0,segments:o,startX:-r,endX:r,startZ:i,endZ:i,normalX:0,normalZ:1},{faceId:1,segments:o,startX:r,endX:-r,startZ:-i,endZ:-i,normalX:0,normalZ:-1},{faceId:2,segments:n,startX:-r,endX:-r,startZ:-i,endZ:i,normalX:-1,normalZ:0},{faceId:3,segments:n,startX:r,endX:r,startZ:i,endZ:-i,normalX:1,normalZ:0}],l=qr(),d=[];try{for(let p=0;p<u.length;p++)d.push(v0(u[p],a,l));const c=Zt(d,!1);if(!c)throw new Error("Failed to merge retinal cutaway wall geometries.");return c.computeBoundingBox(),c.computeBoundingSphere(),c}finally{for(let c=0;c<d.length;c++)d[c].dispose()}}const Tn=.006,Ka=.006,M0=.28;function y0(e){return e<=0?0:e>=1?1:e}function Qr(){return{bottomY:0,bruchY:0,rpeY:0,ezY:0,onlY:0,topY:0,drusenAmp:0}}function Kr(e,t){return e>65535?new Uint32Array(t):new Uint16Array(t)}function w0(e=128,t=88){const s=Math.max(1,Math.floor(e)),o=Math.max(1,Math.floor(t)),n=s+1,a=n*(o+1),r=s*o*6,i=-2.2+Tn,u=dt.HALF_WIDTH-Tn,l=-1.375+Tn,d=dt.HALF_DEPTH-Tn,c=u-i,p=d-l,h=new Float32Array(a*3),m=new Float32Array(a*2),f=new Float32Array(a),g=new Float32Array(a),M=Kr(a,r),w=Qr(),v=1/s,y=1/o,S=1/M0;let b=0;for(let T=0;T<=o;T++){const E=T*y,_=l+E*p;for(let D=0;D<=s;D++){const F=D*v,O=i+F*c;Uo(O,_,w);const k=b*3;h[k]=O,h[k+1]=w.rpeY,h[k+2]=_;const Z=b*2;m[Z]=F,m[Z+1]=E,f[b]=y0(w.drusenAmp*S),g[b]=w.rpeY-w.bruchY,b++}}let P=0;for(let T=0;T<o;T++){const E=T*n,_=E+n;for(let D=0;D<s;D++){const F=E+D,O=_+D,k=_+D+1,Z=E+D+1;M[P++]=F,M[P++]=O,M[P++]=k,M[P++]=F,M[P++]=k,M[P++]=Z}}const A=new kt;return A.setAttribute("position",new he(h,3)),A.setAttribute("uv",new he(m,2)),A.setAttribute("aDrusenHeight",new he(f,1)),A.setAttribute("aTerraceStep",new he(g,1)),A.setIndex(new he(M,1)),A.computeVertexNormals(),A.computeBoundingBox(),A.computeBoundingSphere(),A}function An(e){const{segments:t,xStart:s,zStart:o,xEnd:n,zEnd:a,normalX:r,normalZ:i,lipFace:u}=e,l=(t+1)*2,d=t*6,c=new Float32Array(l*3),p=new Float32Array(l*3),h=new Float32Array(l*2),m=new Float32Array(l),f=new Float32Array(l),g=Kr(l,d),M=Qr(),w=1/t,v=n-s,y=a-o,S=dt.RPE_THICKNESS;for(let A=0;A<=t;A++){const T=A*w,E=s+v*T,_=o+y*T;Uo(E,_,M);const D=M.rpeY,F=D-S,O=A*2,k=O+1,Z=O*3;c[Z]=E,c[Z+1]=F,c[Z+2]=_,p[Z]=r,p[Z+1]=0,p[Z+2]=i;const G=O*2;h[G]=T,h[G+1]=0,m[O]=u,f[O]=0;const re=k*3;c[re]=E,c[re+1]=D,c[re+2]=_,p[re]=r,p[re+1]=0,p[re+2]=i;const U=k*2;h[U]=T,h[U+1]=1,m[k]=u,f[k]=1}let b=0;for(let A=0;A<t;A++){const T=A*2,E=T+1,_=T+2,D=T+3;g[b++]=T,g[b++]=_,g[b++]=D,g[b++]=T,g[b++]=D,g[b++]=E}const P=new kt;return P.setAttribute("position",new he(c,3)),P.setAttribute("normal",new he(p,3)),P.setAttribute("uv",new he(h,2)),P.setAttribute("aLipFace",new he(m,1)),P.setAttribute("aLipDepth",new he(f,1)),P.setIndex(new he(g,1)),P}function S0(e=128,t=88){const s=Math.max(1,Math.floor(e)),o=Math.max(1,Math.floor(t)),n=dt.HALF_WIDTH-Ka,a=dt.HALF_DEPTH-Ka,r=An({segments:s,xStart:-n,zStart:a,xEnd:n,zEnd:a,normalX:0,normalZ:1,lipFace:0}),i=An({segments:s,xStart:n,zStart:-a,xEnd:-n,zEnd:-a,normalX:0,normalZ:-1,lipFace:1}),u=An({segments:o,xStart:-n,zStart:-a,xEnd:-n,zEnd:a,normalX:-1,normalZ:0,lipFace:2}),l=An({segments:o,xStart:n,zStart:a,xEnd:n,zEnd:-a,normalX:1,normalZ:0,lipFace:3}),d=[r,i,u,l];let c=null;try{c=Zt(d,!1)}finally{for(let p=0;p<d.length;p++)d[p].dispose()}if(!c)throw new Error("Failed to merge segmented RPE perimeter skirt geometries.");return c.computeBoundingBox(),c.computeBoundingSphere(),c}const us=`
  uniform float uMorphAmount;
  uniform float uMorphMode;
  uniform vec3 uMorphCenter;
  uniform float uMorphSpan;
  uniform float uMorphNoiseScale;
  uniform float uMorphEdgeWidth;
  uniform vec3 uMorphEdgeColor;
  uniform vec3 uMorphCoreColor;
  ${un}
`,hs=`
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
`,qo=`
  vec3 safeNormalize(vec3 v) {
    float len = length(v);
    return len > 0.0001 ? v / len : vec3(0.0, 1.0, 0.0);
  }
`,Jr=`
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
`;function ds(e){return{uMorphAmount:e.uMorphAmount,uMorphMode:e.uMorphMode,uMorphCenter:e.uMorphCenter,uMorphSpan:e.uMorphSpan,uMorphNoiseScale:e.uMorphNoiseScale,uMorphEdgeWidth:e.uMorphEdgeWidth,uMorphEdgeColor:e.uMorphEdgeColor,uMorphCoreColor:e.uMorphCoreColor,uMorphPeelAmp:e.uMorphPeelAmp,uMorphSwirlAmp:e.uMorphSwirlAmp,uMorphPeelBand:e.uMorphPeelBand,uMorphDirection:e.uMorphDirection}}const b0=`
  varying vec2 vUv;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  varying float vFoveaMask;
  varying float vDrusenUnder;
  varying vec3 vMorphWorldPos;

  ${qo}

  void main() {
    vUv = uv;

    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vMorphWorldPos = worldPos.xyz;

    vec3 worldN = mat3(modelMatrix) * normal;
    vNormalWorld = safeNormalize(worldN);
    vViewDir = safeNormalize(cameraPosition - worldPos.xyz);

    // Normalized macular footprint matched to RETINA_DIMS
    vec2 nPos = position.xz / vec2(${dt.HALF_WIDTH.toFixed(3)}, ${dt.HALF_DEPTH.toFixed(3)});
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
`,T0=`
  uniform float uTime;
  uniform float uScanZ;
  uniform float uRpeReveal;
  uniform float uOpacity;
  ${us}

  varying vec2 vUv;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  varying float vFoveaMask;
  varying float vDrusenUnder;
  varying vec3 vMorphWorldPos;

  ${qo}
  ${Jr}

  void main() {
    ${hs}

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
`;function A0(e){return new lt({uniforms:{...ds(e),uTime:{value:0},uScanZ:{value:0},uRpeReveal:{value:0},uOpacity:{value:1}},vertexShader:b0,fragmentShader:T0,transparent:!0,depthWrite:!1,side:yo})}const x0=`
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
`,P0=`
  uniform float uTime;
  uniform float uScanZ;
  uniform float uRpeReveal;
  uniform float uOpacity;
  ${us}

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

  ${Jr}

  float gaussBand(float x, float center, float width) {
    float d = (x - center) / max(width, 0.002);
    return exp(-(d * d));
  }

  void main() {
    ${hs}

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
`;function C0(e){return new lt({uniforms:{...ds(e),uTime:{value:0},uScanZ:{value:0},uRpeReveal:{value:0},uOpacity:{value:1}},vertexShader:x0,fragmentShader:P0,transparent:!0,depthWrite:!1,side:yo})}const E0=`
  attribute float aDrusenHeight;
  attribute float aTerraceStep;

  varying vec2 vUv;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  varying float vDrusenHeight;
  varying float vTerraceStep;
  varying vec3 vMorphWorldPos;

  ${qo}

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
`,I0=`
  uniform float uTime;
  uniform float uScanZ;
  uniform float uHighlightBoost;
  ${us}

  varying vec2 vUv;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  varying float vDrusenHeight;
  varying float vTerraceStep;
  varying vec3 vMorphWorldPos;

  ${qo}

  void main() {
    // Compute screen-space derivatives BEFORE any non-uniform discard (Metal / ANGLE NaN safety)
    float tCoord = vTerraceStep * 28.0;
    float tFw = clamp(fwidth(tCoord), 0.0005, 10.0);
    float tMajor = vTerraceStep * 7.0;
    float tMajorFw = clamp(fwidth(tMajor), 0.0005, 10.0);

    ${hs}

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
      color += mix(uMorphEdgeColor, uMorphCoreColor, morphCliffFactor * morphCliffFactor) * (morphCliffFactor * 1.3)
        + uMorphEdgeColor * (morphCrackFactor * 1.15);
    }

    gl_FragColor = vec4(color, 1.0);
  }
`;function R0(e){return new lt({uniforms:{...ds(e),uTime:{value:0},uScanZ:{value:0},uHighlightBoost:{value:0}},vertexShader:E0,fragmentShader:I0,transparent:!1,depthWrite:!0,side:yo})}const F0=`
  attribute float aLipFace;
  attribute float aLipDepth;

  varying vec2 vUv;
  varying float vLipFace;
  varying float vLipDepth;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  varying vec3 vMorphWorldPos;

  ${qo}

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
`,N0=`
  uniform float uTime;
  uniform float uScanZ;
  uniform float uHighlightBoost;
  ${us}

  varying vec2 vUv;
  varying float vLipFace;
  varying float vLipDepth;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  varying vec3 vMorphWorldPos;

  ${qo}

  void main() {
    ${hs}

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
`;function _0(e){return new lt({uniforms:{...ds(e),uTime:{value:0},uScanZ:{value:0},uHighlightBoost:{value:0}},vertexShader:F0,fragmentShader:N0,transparent:!1,depthWrite:!0,side:yo})}const D0=`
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

  ${qo}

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
`,k0=`
  uniform sampler2D uOctMap;
  uniform float uTime;
  uniform float uScanZ;
  uniform float uGlobalOpacity;
  ${us}

  varying vec2 vUv;
  varying float vSliceAlpha;
  varying float vSliceZ;
  varying float vIsSparse;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  varying vec3 vMorphWorldPos;

  ${qo}

  void main() {
    float baseAlpha = vSliceAlpha * uGlobalOpacity;
    if (baseAlpha <= 0.003) discard;
    ${hs}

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
`;function B0(e,t){return new lt({uniforms:{...ds(t),uOctMap:{value:e},uTime:{value:0},uScanZ:{value:0},uGlobalOpacity:{value:1}},vertexShader:D0,fragmentShader:k0,transparent:!0,depthWrite:!1,side:yo})}const L0=`
  varying vec2 vUv;
  varying vec3 vMorphWorldPos;

  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vMorphWorldPos = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,z0=`
  uniform float uTime;
  uniform float uOpacity;
  ${us}

  varying vec2 vUv;
  varying vec3 vMorphWorldPos;

  void main() {
    if (uOpacity <= 0.002) discard;
    ${hs}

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
`;function G0(e){return new lt({uniforms:{...ds(e),uTime:{value:0},uOpacity:{value:1}},vertexShader:L0,fragmentShader:z0,transparent:!0,depthWrite:!1,blending:$t,side:yo})}const O0=`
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
`,W0=`
  uniform float uTime;
  uniform float uScanZ;
  uniform float uOpacity;
  ${us}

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

    ${hs}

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
`;function U0(e){return new lt({uniforms:{...ds(e),uTime:{value:0},uScanZ:{value:0},uOpacity:{value:1}},vertexShader:O0,fragmentShader:W0,transparent:!0,depthWrite:!1,side:yo})}const Ys=24,Xs=16,H0=48,V0=1,ei=.08,Y0=-1.375+ei,X0=dt.HALF_DEPTH-ei,Ja=dt.HALF_WIDTH-.015,er=.004,Zs=56,Z0=1,tr=dt.HALF_WIDTH-.01,or=.03,$0=.018,j0=.008,q0=.85,Q0=.58,K0=.92,J0=.78,sr=-.775,nr=dt.HALF_WIDTH+.12,qn=32,ec=[0,5,11,17,23,2,3,6,8,9,12,14,15,18,20,21,1,4,7,10,13,16,19,22],Qn=5;function ca(e){return e<=0?0:e>=1?1:e}function ar(e,t,s){const o=ca((s-e)/(t-e));return o*o*(3-2*o)}function tc(e,t,s,o){const n=new to(1,1,H0,V0),a=n.getAttribute("position"),r=n.getAttribute("uv"),i=a.count,u=new Float32Array(i),l=new Float32Array(i),d=new Float32Array(i),c=new Float32Array(i),p=s?1:0;for(let m=0;m<i;m++){const f=r.getX(m),g=r.getY(m),M=Xt.lerp(-Ja,Ja,f);Uo(M,e,o);const w=o.bottomY+er,v=Math.max(w+.02,o.topY-er),y=g>.5?v:w;a.setXYZ(m,M,y,0),u[m]=e,l[m]=t,d[m]=p,c[m]=0}a.needsUpdate=!0,n.setAttribute("aSliceZ",new he(u,1)),n.setAttribute("aSliceIndex",new he(l,1)),n.setAttribute("aIsSparse",new he(d,1));const h=new he(c,1);return h.setUsage(Ut),n.setAttribute("aSliceAlpha",h),n.computeBoundingBox(),n.computeBoundingSphere(),{geometry:n,alphaArray:c,alphaAttr:h}}function oc(e,t){if(t<=0)return 0;if(e.isSparse){const o=Math.abs(e.normZ-.5)*.14;return ar(o,o+.24,t)}const s=.2+e.fillRank*.48;return ar(s,s+.26,t)}function sc(e,t){const s=new Be;s.name="oct_internal_slices_group";const o={bottomY:0,bruchY:0,rpeY:0,ezY:0,onlY:0,topY:0,drusenAmp:0},n=B0(e,t),a=[],r=[];for(let $=0;$<Ys;$++){const N=ec[$],V=N/(Ys-1),W=Xt.lerp(Y0,X0,V),z=$<Qn;let Y=0;z||($<Xs?Y=($-Qn)/(Xs-Qn-1):Y=($-Xs)/(Ys-Xs-1));const{geometry:Q,alphaArray:oe,alphaAttr:ce}=tc(W,V,z,o),te=new H(Q,n);te.name=`oct_internal_slice_${N}`,te.position.z=W,te.renderOrder=2,te.frustumCulled=!1,te.visible=!1,te.userData.skipMorphSample=!0,te.userData.skipSurfaceSample=!0,s.add(te),r.push(te),a.push({mesh:te,geometry:Q,alphaArray:oe,alphaAttr:ce,isSparse:z,normZ:V,fillRank:Y,slotIndex:$})}const i=new to(1,1,Zs,Z0),u=i.getAttribute("position");u.setUsage(Ut);const l=i.getAttribute("uv"),d=u.count,c=Zs+1,p=new Float32Array(c),h=new Int16Array(c).fill(-1),m=new Int16Array(c).fill(-1);for(let $=0;$<d;$++){const N=l.getX($),V=l.getY($),W=Math.min(Zs,Math.max(0,Math.round(N*Zs))),z=Xt.lerp(-tr,tr,W/Zs);p[W]=z,u.setXYZ($,z,0,0),V>.5?h[W]=$:m[W]=$}const f=G0(t),g=new H(i,f);g.name="oct_curved_laser_sheet",g.renderOrder=5,g.frustumCulled=!1,g.userData.skipMorphSample=!0,g.userData.skipSurfaceSample=!0;function M($){const N=u.array;for(let V=0;V<c;V++){const W=p[V];Uo(W,$,o);const z=o.bottomY-j0,Y=Math.max(z+.04,o.topY+$0),Q=h[V],oe=m[V];Q>=0&&(N[Q*3+1]=Y),oe>=0&&(N[oe*3+1]=z)}u.needsUpdate=!0,g.position.z=$}M(0),i.computeBoundingBox(),i.computeBoundingSphere(),s.add(g);const w=new kt;w.setAttribute("position",new is([-nr,sr,0,nr,sr,0],3));const v=new ln({color:12891645,transparent:!0,opacity:.72,depthWrite:!1}),y=new ba(w,v);y.name="oct_moving_z_cursor",y.renderOrder=5,y.frustumCulled=!1,y.userData.skipMorphSample=!0,y.userData.skipSurfaceSample=!0,s.add(y);const S=new Float32Array((qn+1)*3),b=new kt,P=new he(S,3);P.setUsage(Ut),b.setAttribute("position",P);const A=new ln({color:10192885,transparent:!0,opacity:.56,depthWrite:!1}),T=new ba(b,A);T.name="oct_moving_x_cross_scan",T.renderOrder=5,T.frustumCulled=!1,T.userData.skipMorphSample=!0,T.userData.skipSurfaceSample=!0,s.add(T);function E($){const N=P.array;for(let V=0;V<=qn;V++){const W=V/qn,z=Xt.lerp(-1.375,dt.HALF_DEPTH,W);Uo($,z,o),N[V*3]=$,N[V*3+1]=o.topY+.024,N[V*3+2]=z}P.needsUpdate=!0}E(0);let _=-1,D=null,F=0,O=0;const k=new Float32Array(Ys).fill(-1),Z=n.uniforms,G=f.uniforms,re=-1.375+or,U=dt.HALF_DEPTH-or;function ge($,N,V,W,z){const Y=ca($),Q=ca(N),oe=Xt.clamp(V,re,U),ce=Xt.lerp(q0,Q0,Q);if(Z.uGlobalOpacity&&(Z.uGlobalOpacity.value=ce),Z.uTime&&(Z.uTime.value=W),Z.uScanZ&&(Z.uScanZ.value=oe),G.uTime&&(G.uTime.value=W),G.uOpacity&&(G.uOpacity.value=Xt.lerp(K0,J0,Q)),Math.abs(Y-_)>1e-4||z!==D){_=Y,D=z;for(let X=0;X<Ys;X++){const j=a[X],pe=!z||j.slotIndex<Xs,Pe=pe?oc(j,Y):0;j.mesh.visible=pe&&Pe>.002,Math.abs(Pe-k[X])>1e-4&&(k[X]=Pe,j.alphaArray.fill(Pe),j.alphaAttr.needsUpdate=!0)}}Math.abs(oe-F)>1e-4&&(F=oe,M(oe),y.position.z=oe);const te=Math.sin(W*.31+.9)*(dt.HALF_WIDTH*.84);Math.abs(te-O)>.002&&(O=te,E(te)),v.opacity=Xt.lerp(.75,.56,Q)*Math.max(.25,Y),A.opacity=Xt.lerp(.58,.44,Q)*Math.max(.25,Y)}function de(){for(let $=0;$<a.length;$++)a[$].geometry.dispose();n.dispose(),i.dispose(),f.dispose(),w.dispose(),v.dispose(),b.dispose(),A.dispose()}return{group:s,sliceMeshes:r,laserMesh:g,update:ge,dispose:de}}const es=bt[1],ts=bt[2],rr=.34,ir=.53,nc=.372,ac=.412,rc=.37,ic=.406,lc=.395,cc=.435,pc=.52,uc=1.24,ti=dt.HALF_WIDTH+.1,oi=dt.HALF_DEPTH+.1,pa=-.78,si=1.12,lr=.48,hc=8,fs=160;function xn(e){const t=Math.sin(e*12.9898+78.233)*43758.5453;return t-Math.floor(t)}function dc(){const s=new Ct;s.moveTo(0,0),s.lineTo(.22,0),s.lineTo(.22,-.016),s.lineTo(.016,-.016),s.lineTo(.016,-.22),s.lineTo(0,-.22),s.lineTo(0,-.018),s.closePath();const o=new qe(s,{depth:.016,bevelEnabled:!0,bevelThickness:.0025,bevelSize:.0025,bevelSegments:2});return o.translate(0,0,-.008),o}function mc(){const e=ti,t=oi,s=pa,o=si,n=.065,a=.22,r=[];r.push(-e,s,t,e,s,t),r.push(-e,s,-t,e,s,-t),r.push(-e,s,-t,-e,s,t),r.push(e,s,-t,e,s,t),r.push(-e,s,-t,-e,o,-t),r.push(e,s,t,e,o,t);for(let l=-2;l<=2.001;l+=.4){const d=Math.abs(l)<.01||Math.abs(Math.abs(l)-2)<.01?n*1.45:n;r.push(l,s,t,l,s+d,t),r.push(l,s,t,l,s,t+d*.65),r.push(l,s,-t,l,s+d*.8,-t)}for(let l=-1.2;l<=1.201;l+=.4){const d=Math.abs(l)<.01?n*1.4:n;r.push(-e,s,l,-e,s+d,l),r.push(-e,s,l,-e-d*.65,s,l),r.push(e,s,l,e,s+d,l)}for(let l=s+.3;l<=o+.001;l+=.3)r.push(-e,l,-t,-e+n,l,-t),r.push(-e,l,-t,-e,l,-t+n),r.push(e,l,t,e-n,l,t),r.push(e,l,t,e,l,t-n);const i=[-1,1];for(const l of i)for(const d of i){const c=l*e,p=d*t;r.push(c,o,p,c-l*a,o,p),r.push(c,o,p,c,o,p-d*a),r.push(c,o,p,c,o-a*.85,p)}const u=new kt;return u.setAttribute("position",new is(r,3)),u.computeBoundingBox(),u.computeBoundingSphere(),u}function fc(){const e=new jt(.0055,.0055,1,6,1);e.translate(0,.5,0);const t=e.index?e.toNonIndexed():e.clone();e.dispose();const s=new Go(.042,.0085,4,8);s.rotateX(-Math.PI/2),s.translate(0,1,0);const o=s.index?s.toNonIndexed():s.clone();s.dispose();const n=Zt([t,o],!1);if(t.dispose(),o.dispose(),!n)throw new Error("OctVolumeAssembly: failed to merge apex stem geometry");return n}const vc=`
  ${Vr}
  ${Yr}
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
`,gc=`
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
`;function Mc(){const e=new Float32Array(fs*3),t=new Float32Array(fs),s=new Float32Array(fs),o=new Float32Array(fs),n={bottomY:0,bruchY:0,rpeY:0,ezY:0,onlY:0,topY:0,drusenAmp:0},a=pn.length;for(let i=0;i<fs;i++){const u=xn(i*4.13+1.7),l=xn(i*7.31+2.9),d=xn(i*11.47+5.3),c=xn(i*13.89+8.1);let p,h;if(i<fs*.5&&a>0){const g=pn[i%a];p=g.x+(u-.5)*.95,h=g.z+(l-.5)*.78}else p=(u-.5)*(dt.WIDTH*1.12),h=(l-.5)*(dt.DEPTH*1.18);Uo(p,h,n);const m=n.topY+.14+d*1.05,f=i*3;e[f]=p,e[f+1]=m,e[f+2]=h,t[i]=u*.63+d*.37,s[i]=.75+c*1.35,o[i]=l*.55+c*.45}const r=new kt;return r.setAttribute("position",new he(e,3)),r.setAttribute("aSeed",new he(t,1)),r.setAttribute("aScale",new he(s,1)),r.setAttribute("aColorMix",new he(o,1)),r.computeBoundingBox(),r.computeBoundingSphere(),r}function yc(e){const t=new Be;t.name="OctVolumeAssembly",t.visible=!0;const s=new Be;s.name="OctVolumeRoot",t.add(s);const o=Wo({mode:es.modeB,span:2.65,noiseScale:.95,edgeWidth:.04,direction:-1}),n=w0(128,88),a=R0(o),r=new H(n,a);r.name="oct_rpe_top_surface",r.renderOrder=1,r.userData.morphSampleWeight=3.8,s.add(r);const i=S0(128,88),u=_0(o),l=new H(i,u);l.name="oct_rpe_thickness_skirt",l.renderOrder=1,l.userData.morphSampleWeight=2.4,s.add(l);const d=sc(e.octSlice,o);s.add(d.group);const c=g0(112,72,28),p=C0(o),h=new H(c,p);h.name="oct_retina_cutaway_walls",h.renderOrder=3,h.userData.morphSampleWeight=1.8,s.add(h);const m=f0(112,72),f=A0(o),g=new H(m,f);g.name="oct_retina_top_ilm",g.renderOrder=4,g.userData.morphSampleWeight=2,s.add(g);const M=new to(dt.WIDTH+.36,dt.DEPTH+.36,1,1),w=U0(o),v=new H(M,w);v.name="oct_coordinate_floor_grid",v.rotation.x=-Math.PI/2,v.position.y=pa,v.renderOrder=0,v.userData.skipMorphSample=!0,v.userData.skipSurfaceSample=!0,s.add(v);const y=dc(),S=new fe({color:3025480,metalness:.9,roughness:.28,envMapIntensity:1.5});Ee(S,o);const b=new pt(y,S,8);b.name="oct_coord_corner_brackets",b.renderOrder=1,b.userData.morphSampleWeight=1.6;{const z=new Ro,Y=[-1,1];let Q=0;for(const oe of Y)for(const ce of Y)for(const te of Y)z.position.set(oe*ti,ce<0?pa:si,te*oi),z.scale.set(-oe,-ce,1),z.rotation.set(0,te>0?0:Math.PI,0),z.updateMatrix(),b.setMatrixAt(Q++,z.matrix);b.instanceMatrix.needsUpdate=!0}s.add(b);const P=mc(),A=new ln({color:8811243,opacity:lr,transparent:!0,depthWrite:!1}),T=new da(P,A);T.name="oct_coordinate_axes",T.renderOrder=2,T.userData.skipMorphSample=!0,T.userData.skipSurfaceSample=!0,s.add(T);const E=[...pn].sort((z,Y)=>Y.amp-z.amp).slice(0,hc),_=fc(),D=new zo({color:16777215,transparent:!0,opacity:.85,depthWrite:!1}),F=new pt(_,D,E.length);F.name="oct_drusen_apex_stems",F.renderOrder=2,F.userData.skipMorphSample=!0,F.userData.skipSurfaceSample=!0;const O=new R("#7447DA"),k=new R("#ECEAF4"),Z=new R,G={bottomY:0,bruchY:0,rpeY:0,ezY:0,onlY:0,topY:0,drusenAmp:0};{const z=new Ro;for(let Y=0;Y<E.length;Y++){const Q=E[Y];Uo(Q.x,Q.z,G);const oe=Math.max(.08,G.rpeY+.09-G.bruchY);z.position.set(Q.x,G.bruchY,Q.z),z.scale.set(1,oe,1),z.rotation.set(0,0,0),z.updateMatrix(),F.setMatrixAt(Y,z.matrix),F.setColorAt(Y,O)}F.instanceMatrix.needsUpdate=!0,F.instanceColor&&(F.instanceColor.needsUpdate=!0)}s.add(F);const re=Mc(),U=new lt({uniforms:{uParticleMap:{value:e.particle},uTime:{value:0},uOpacity:{value:0},uDisperse:{value:0},uExitSpread:{value:0}},vertexShader:vc,fragmentShader:gc,transparent:!0,depthWrite:!1,blending:$t}),ge=new Br(re,U);ge.name="oct_vitreous_motes",ge.renderOrder=6,ge.userData.skipMorphSample=!0,ge.userData.skipSurfaceSample=!0,s.add(ge);const de=new J,$=Math.max(es.pEnd-es.pStart,1e-6),N=Math.max(ts.pEnd-ts.pStart,1e-6);function V(z,Y,Q,oe){const ce=z>=rr&&z<=ir;if(t.visible=ce,!ce)return;const te=He((z-es.pStart)/$),X=He((z-ts.pStart)/N);let j;z<ts.pStart?(j=1-wo(te).assembleB,o.uMorphMode.value=es.modeB,o.uMorphDirection.value=-1):(j=wo(X).dissolveA,o.uMorphMode.value=ts.modeA,o.uMorphDirection.value=1),o.uMorphAmount.value=j;const pe=j<.999;oe?(t.scale.setScalar(.48),t.position.set(0,.34,0)):(t.scale.setScalar(.84),t.position.set(.42,.24,0));const Pe=tt(es.pEnd-.01,ts.pStart+.01,z),xe=ps(z),Ye=oe?.22:.12,Xe=oe?Xt.lerp(-.18,.18,Pe):Xt.lerp(-.22,.24,Pe);s.rotation.set(Ye-Q.smoothY*.1*xe,Xe+Q.smoothX*.16*xe,0),j>5e-4&&j<.9995?(t.updateWorldMatrix(!0,!1),t.getWorldPosition(de),o.uMorphCenter.value.copy(de)):o.uMorphCenter.value.copy(t.position);const Ge=tt(nc,ac,z),st=tt(rc,ic,z),Ce=tt(lc,cc,z),Ze=.85+.45*Ce,Te=Math.sin(Y*pc)*uc;r.visible=pe,l.visible=pe,d.group.visible=pe;const $e=pe&&st>.002;if(h.visible=$e,g.visible=$e,v.visible=pe,b.visible=pe,T.visible=pe,F.visible=pe,a.uniforms.uTime.value=Y,a.uniforms.uScanZ.value=Te,a.uniforms.uHighlightBoost.value=Ze,u.uniforms.uTime.value=Y,u.uniforms.uScanZ.value=Te,u.uniforms.uHighlightBoost.value=Ze,p.uniforms.uTime.value=Y,p.uniforms.uScanZ.value=Te,p.uniforms.uRpeReveal.value=Ce,p.uniforms.uOpacity.value=st,f.uniforms.uTime.value=Y,f.uniforms.uScanZ.value=Te,f.uniforms.uRpeReveal.value=Ce,f.uniforms.uOpacity.value=st,d.update(Ge,Ce,Te,Y,oe),v.visible&&(w.uniforms.uTime.value=Y,w.uniforms.uScanZ.value=Te,w.uniforms.uOpacity.value=(1-j*.85)*.92),T.visible&&(A.opacity=(1-j)*lr),F.visible){D.opacity=(1-j)*(.45+.4*Ce);for(let x=0;x<E.length;x++){const se=Math.abs(E[x].z-Te),Re=Math.max(0,1-se/.28);Z.copy(O).lerp(k,Re*Re),F.setColorAt(x,Z)}F.instanceColor&&(F.instanceColor.needsUpdate=!0)}const St=(1-j*.85)*tt(rr,es.pStart+.03,z)*(1-tt(ts.pEnd-.025,ir,z));ge.visible=St>.003,ge.visible&&(U.uniforms.uTime.value=Y,U.uniforms.uOpacity.value=St,U.uniforms.uDisperse.value=1-te,U.uniforms.uExitSpread.value=X)}function W(){d.dispose(),n.dispose(),a.dispose(),i.dispose(),u.dispose(),c.dispose(),p.dispose(),m.dispose(),f.dispose(),M.dispose(),w.dispose(),y.dispose(),S.dispose(),P.dispose(),A.dispose(),_.dispose(),D.dispose(),re.dispose(),U.dispose()}return{group:t,update:V,dispose:W}}const Bo=Math.PI*2,Po=3,Kn=36,Jn=18,vs=6,cr=28,pr=6,ur=.013,Yt=1.32,Pn=.68,on=[1.24,1.58,2.2],ni=[[.42,0,.28],[-.58,1.05,-.34],[.26,-.85,.68]],hr=[.58,-.41,.29],Cn=88,sn=[0,Bo/3,2*Bo/3],wc=.34,dr=.24,mr=-.14,Sc="onlychuds-crystal-fresnel-morph-v1";function bc(e){const t=e.index?e.toNonIndexed():e.clone();t.getAttribute("normal")||t.computeVertexNormals();const s=t.getAttribute("position");t.getAttribute("uv")||t.setAttribute("uv",new he(new Float32Array(s.count*2),2));for(const o of Object.keys(t.attributes))o!=="position"&&o!=="normal"&&o!=="uv"&&t.deleteAttribute(o);return e.dispose(),t}function wa(e){const t=e.map(o=>bc(o)),s=Zt(t,!1);for(const o of t)o.dispose();if(!s)throw new Error("OnlyChudsCoreAssembly: mergeGeometries returned null");return s}function Tc(e){const t=[new J(e,0,0),new J(-e,0,0),new J(0,e,0),new J(0,-e,0),new J(0,0,e),new J(0,0,-e)],s=[[2,0],[2,1],[2,4],[2,5],[3,0],[3,1],[3,4],[3,5],[0,4],[4,1],[1,5],[5,0]],o=new J(0,1,0),n=new J,a=new J,r=new Ns,i=[];for(let l=0;l<s.length;l++){const[d,c]=s[l],p=t[d],h=t[c];n.subVectors(h,p);const m=n.length();n.normalize(),a.addVectors(p,h).multiplyScalar(.5),r.setFromUnitVectors(o,n);const f=new jt(.022,.022,m*.94,6,1,!1);f.applyQuaternion(r),f.translate(a.x,a.y,a.z),i.push(f)}const u=[new C(.002,-.022),new C(.068,-.022),new C(.074,-.008),new C(.056,.022),new C(.036,.038),new C(.002,.038)];for(let l=0;l<t.length;l++){const d=t[l];n.copy(d).normalize(),r.setFromUnitVectors(o,n);const c=new Mo(u,6);c.applyQuaternion(r),c.translate(d.x,d.y,d.z),i.push(c)}return wa(i)}function Ac(){const e=new Ct;e.moveTo(-.56,.14),e.lineTo(-.34,.19),e.lineTo(-.18,.08),e.lineTo(.18,.08),e.lineTo(.34,.19),e.lineTo(.56,.14),e.lineTo(.5,-.06),e.lineTo(.24,-.18),e.lineTo(0,-.21),e.lineTo(-.24,-.18),e.lineTo(-.5,-.06),e.closePath();const t={depth:.56,bevelEnabled:!0,bevelThickness:.05,bevelSize:.03,bevelSegments:2,curveSegments:1},s=new qe(e,t);return s.center(),s.rotateX(-Math.PI*.5),s.computeVertexNormals(),s}function xc(){const e=[],t=new Ct;t.moveTo(-.075,-.235),t.lineTo(.075,-.235),t.lineTo(.058,.245),t.lineTo(-.058,.245),t.closePath();const s=new qe(t,{depth:.66,bevelEnabled:!0,bevelThickness:.015,bevelSize:.012,bevelSegments:1});s.center(),s.rotateX(-Math.PI*.5),s.translate(0,0,.04),e.push(s);for(const o of[-1,1]){const n=new Et(.11,.14,.34);n.translate(o*.33,0,.01),e.push(n);const a=new Et(.24,.045,.24);a.rotateZ(o*-.18),a.translate(o*.21,.31,.03),e.push(a);const r=new Et(.24,.045,.24);r.rotateZ(o*.18),r.translate(o*.21,-.31,.03),e.push(r)}return wa(e)}function Pc(){const e=new kn(.135,0);return e.scale(.88,1.48,.72),e.translate(0,0,-.095),e.computeVertexNormals(),e}function Cc(){const e=[new C(1.86,-.038),new C(1.885,-.056),new C(2.035,-.056),new C(2.06,-.034),new C(2.06,-.012),new C(2.035,-.008),new C(2.035,.008),new C(2.06,.012),new C(2.06,.034),new C(2.035,.056),new C(1.885,.056),new C(1.86,.038),new C(1.86,-.038)],t=104*Math.PI/180,s=16*Math.PI/180,o=[];for(let n=0;n<3;n++){const a=n*(Bo/3)+s*.5,r=new Mo(e,28,a,t);o.push(r)}return wa(o)}function Ec(){const e=new Ct;e.moveTo(-.011,-.058),e.lineTo(.011,-.058),e.lineTo(.016,.035),e.lineTo(0,.068),e.lineTo(-.016,.035),e.closePath();const t=new qe(e,{depth:.044,bevelEnabled:!0,bevelThickness:.006,bevelSize:.004,bevelSegments:1});return t.center(),t.rotateX(-Math.PI*.5),t.computeVertexNormals(),t}function Ic(){const e=[];for(let s=0;s<Po;s++){const o=(s+1)%Po,n=sn[s],a=sn[o],r=n+Math.PI/3,i=new J(Math.sin(n)*Yt,0,Math.cos(n)*Yt),u=new J(Math.sin(a)*Yt,0,Math.cos(a)*Yt),l=s===1?-.34:.34,d=new J(Math.sin(n+.65)*(Yt*1.12),l*.72,Math.cos(n+.65)*(Yt*1.12)),c=new J(Math.sin(r+.4)*(Yt*1.12),l*.72,Math.cos(r+.4)*(Yt*1.12)),p=new ls([i,d,c,u]),h=new jo(p,cr,ur,pr,!1),m=h.toNonIndexed();h.dispose();const f=m.getAttribute("position").count,g=new Float32Array(f);g.fill(s),m.setAttribute("aArcId",new he(g,1)),e.push(m)}for(let s=0;s<Po;s++){const o=sn[s],n=Math.sin(o),a=Math.cos(o),r=new J(n*Yt,0,a*Yt),i=new J(n*(Yt*.76),.14*(s-1),a*(Yt*.76)),u=new J(n*(Pn*1.06),.05*(s-1),a*(Pn*1.06)),l=new J(n*Pn,0,a*Pn),d=new ls([r,i,u,l]),c=new jo(d,cr,ur,pr,!1),p=c.toNonIndexed();c.dispose();const h=p.getAttribute("position").count,m=new Float32Array(h);m.fill(3+s),p.setAttribute("aArcId",new he(m,1)),e.push(p)}const t=Zt(e,!1);for(const s of e)s.dispose();if(!t)throw new Error("OnlyChudsCoreAssembly: signal arcs mergeGeometries failed");return t}function Rc(){const e=on.length*Cn*2,t=new Float32Array(e*3),s=new Lr,o=new Ns,n=new J,a=new J;let r=0;for(let u=0;u<on.length;u++){const l=on[u],[d,c,p]=ni[u];s.set(d,c,p,"YXZ"),o.setFromEuler(s);for(let h=0;h<Cn;h++){const m=h/Cn*Bo,f=(h+1)/Cn*Bo;n.set(Math.cos(m)*l,0,Math.sin(m)*l).applyQuaternion(o),a.set(Math.cos(f)*l,0,Math.sin(f)*l).applyQuaternion(o),t[r++]=n.x,t[r++]=n.y,t[r++]=n.z,t[r++]=a.x,t[r++]=a.y,t[r++]=a.z}}const i=new kt;return i.setAttribute("position",new he(t,3)),i}function Fc(e,t,s){e.customProgramCacheKey=()=>Sc,e.onBeforeCompile=o=>{o.uniforms.uMorphAmount=t.uMorphAmount,o.uniforms.uMorphMode=t.uMorphMode,o.uniforms.uMorphCenter=t.uMorphCenter,o.uniforms.uMorphSpan=t.uMorphSpan,o.uniforms.uMorphNoiseScale=t.uMorphNoiseScale,o.uniforms.uMorphEdgeWidth=t.uMorphEdgeWidth,o.uniforms.uMorphEdgeColor=t.uMorphEdgeColor,o.uniforms.uMorphCoreColor=t.uMorphCoreColor,o.uniforms.uMorphPeelAmp=t.uMorphPeelAmp,o.uniforms.uMorphSwirlAmp=t.uMorphSwirlAmp,o.uniforms.uMorphPeelBand=t.uMorphPeelBand,o.uniforms.uMorphDirection=t.uMorphDirection,o.uniforms.uCrystalPulse=s;const n=`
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
`)},e.needsUpdate=!0}function Nc(e){const t=[],s=[],o=ee=>(t.push(ee),ee),n=ee=>(s.push(ee),ee),a=bt[3],r=bt[4],i=Wo({mode:a.modeB,span:2.6,noiseScale:.95,edgeWidth:.04,edgeColor:"#9B87F5",coreColor:"#ECEAF4",peelAmp:.13,swirlAmp:.085,peelBand:.18,direction:-1}),u=Wo({mode:a.modeB,span:2.6,noiseScale:.95,edgeWidth:.04,edgeColor:"#9B87F5",coreColor:"#ECEAF4",peelAmp:.06,swirlAmp:.04,peelBand:.14,direction:-1}),l={value:0},d=new Be;d.name="OnlyChudsCoreAssembly",d.visible=!0;const c=new Be;c.name="OnlyChudsPivot",d.add(c);const p=new Be;p.name="OnlyChudsTriad",c.add(p);const h=new Be;h.name="OnlyChudsEquatorialRing",h.rotation.set(dr,0,mr),c.add(h);const m=o(new kn(.7,0));m.computeVertexNormals();const f=n(new Fo({color:3812218,emissive:new R("#5B43C4"),emissiveIntensity:.26,roughness:.09,metalness:.14,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:2,opacity:.78,transparent:!0,depthWrite:!1,side:Ii}));Fc(f,i,l);const g=new H(m,f);g.name="ConsensusCrystalOctahedron",g.renderOrder=2,g.userData.morphSampleWeight=1.6,c.add(g);const M=o(Tc(.745)),w=n(Ee(new fe({color:2104885,metalness:.92,roughness:.28,normalMap:e.brushedNormal,normalScale:new C(.18,.18),roughnessMap:e.brushedRoughness,envMapIntensity:1.75}),i)),v=new H(M,w);v.name="MachinedExoCage",v.userData.morphSampleWeight=2,c.add(v);const y=o(new Ri(.24,0));y.computeVertexNormals();const S=n(Ee(new fe({color:new R("#C4B5FD"),emissive:new R("#9B87F5"),emissiveIntensity:.85,metalness:.28,roughness:.16}),i)),b=new H(y,S);b.name="DecisionSeedCore",b.renderOrder=1,c.add(b);const P=o(Ac()),A=n(Ee(new fe({color:3881313,metalness:.9,roughness:.28,normalMap:e.brushedNormal,normalScale:new C(.16,.16),roughnessMap:e.brushedRoughness,envMapIntensity:1.75}),i)),T=new pt(P,A,Po);T.name="TriadPodCowlings",T.userData.morphSampleWeight=2.2,p.add(T);const E=o(xc()),_=n(Ee(new fe({color:11841743,metalness:.94,roughness:.2,normalMap:e.brushedNormal,normalScale:new C(.12,.12),envMapIntensity:1.9}),i)),D=new pt(E,_,Po);D.name="TriadPodClasps",D.userData.morphSampleWeight=1.8,p.add(D);const F=o(Pc()),O=n(Ee(new fe({color:16777215,emissive:new R("#6E56CF"),emissiveIntensity:.85,metalness:.2,roughness:.15}),i)),k=new pt(F,O,Po);k.name="TriadPodOpticalCores";const Z=o(Ic()),G={uTime:{value:0},uPodRadius:{value:1.46},uRefRadius:{value:Yt},uNodeWeights:{value:new J(.45,.45,.45)},uConsensusLock:{value:0},uMorphAmount:i.uMorphAmount,uMorphMode:i.uMorphMode,uMorphCenter:i.uMorphCenter,uMorphSpan:i.uMorphSpan,uMorphNoiseScale:i.uMorphNoiseScale,uMorphEdgeColor:i.uMorphEdgeColor,uMorphCoreColor:i.uMorphCoreColor},re=n(new lt({uniforms:G,transparent:!0,depthWrite:!1,blending:$t,vertexShader:`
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
`})),U=new H(Z,re);U.name="ConsensusSignalArcs",U.renderOrder=3,U.userData.skipMorphSample=!0,U.userData.skipSurfaceSample=!0,p.add(U);const ge=o(Cc()),de=n(Ee(new fe({color:1973556,metalness:.92,roughness:.28,normalMap:e.brushedNormal,normalScale:new C(.16,.16),roughnessMap:e.brushedRoughness,envMapIntensity:1.75}),i)),$=new H(ge,de);$.name="SplitEquatorialRing",$.userData.morphSampleWeight=1.8,h.add($);const N=o(Ec()),V=n(Ee(new fe({color:16777215,metalness:.9,roughness:.24,emissive:new R("#6E56CF"),emissiveIntensity:.32}),u)),W=new pt(N,V,Kn);W.name="EquatorialVernierTicks",h.add(W);const z=o(new kn(.055,0));z.scale(.65,1.85,.65),z.rotateX(Math.PI*.5),z.computeVertexNormals();const Y=n(Ee(new Fo({color:16777215,metalness:.86,roughness:.18,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.9,emissive:new R("#6E56CF"),emissiveIntensity:.24}),i)),Q=new pt(z,Y,Jn);Q.name="AgentMicroSatellites",c.add(Q);const oe=o(Rc()),ce=n(new ln({color:new R("#6E56CF"),opacity:.16,transparent:!0,depthWrite:!1})),te=new da(oe,ce);te.name="KeplerianOrbitHairlines",te.userData.skipMorphSample=!0,te.userData.skipSurfaceSample=!0,c.add(te),p.add(k);const X=new Oo,j=new J,pe=new J,Pe=new Ns,xe=new J(1,1,1),Ye=new R,Xe=new Lr,Ge=new Oo,st=new J,Ce=new J(0,1,0),Ze=ni.map(([ee,ie,we])=>(Xe.set(ee,ie,we,"YXZ"),new Ns().setFromEuler(Xe))),Te=new R("#3B3166"),$e=new R("#9B87F5"),St=new R("#C4B5FD"),x=new R("#ECEAF4"),se=new R("#4B4670"),Re=new R("#8A79D6"),ze=new R("#C4B5FD"),me=new R("#342F5C"),K=new R("#9B87F5"),Oe=new R("#ECEAF4"),B=new Float32Array([.35,.35,.35]),Me=new Float32Array([.35,.35,.35]);let ye=-1;for(let ee=0;ee<Po;ee++){const ie=sn[ee];j.set(Math.sin(ie)*Yt,0,Math.cos(ie)*Yt),pe.set(0,0,0),Ge.lookAt(j,pe,Ce),Pe.setFromRotationMatrix(Ge),xe.set(1,1,1),X.compose(j,Pe,xe),T.setMatrixAt(ee,X),D.setMatrixAt(ee,X),k.setMatrixAt(ee,X),Ye.copy($e),k.setColorAt(ee,Ye)}T.instanceMatrix.needsUpdate=!0,D.instanceMatrix.needsUpdate=!0,k.instanceMatrix.needsUpdate=!0,k.instanceColor&&(k.instanceColor.needsUpdate=!0);for(let ee=0;ee<Kn;ee++){const ie=ee/Kn*Bo,we=ee===0||ee===12||ee===24,De=ee%3===0,ae=we?1.805:1.828;j.set(Math.sin(ie)*ae,0,Math.cos(ie)*ae),pe.set(0,0,0),Ge.lookAt(j,pe,Ce),Pe.setFromRotationMatrix(Ge);const Fe=we?1.48:De?1.15:.78,Ve=we?1.32:De?1:.82;xe.set(Ve,we?1.25:.92,Fe),X.compose(j,Pe,xe),W.setMatrixAt(ee,X),W.setColorAt(ee,we?ze:De?Re:se)}W.instanceMatrix.needsUpdate=!0,W.instanceColor&&(W.instanceColor.needsUpdate=!0);for(let ee=0;ee<Jn;ee++){const ie=Math.floor(ee/vs),we=ee%vs,De=on[ie],ae=we/vs*Bo,Fe=Ze[ie];j.set(Math.cos(ae)*De,0,Math.sin(ae)*De).applyQuaternion(Fe);const Ve=hr[ie]>=0?1:-1;st.set(-Math.sin(ae)*Ve,0,Math.cos(ae)*Ve).applyQuaternion(Fe).normalize(),pe.copy(j).add(st),Ge.lookAt(pe,j,Ce),Pe.setFromRotationMatrix(Ge);const Le=we%3===0?1.16:.88;xe.set(Le,Le,Le),X.compose(j,Pe,xe),Q.setMatrixAt(ee,X);const Tt=we===0?Oe:we%2===0?K:me;Q.setColorAt(ee,Tt)}Q.instanceMatrix.needsUpdate=!0,Q.instanceColor&&(Q.instanceColor.needsUpdate=!0),d.scale.setScalar(.88),d.position.set(1.02,.08,0);function Ae(ee,ie,we,De,ae,Fe){i.uMorphAmount.value=ee,i.uMorphMode.value=ie,i.uMorphDirection.value=we,i.uMorphCenter.value.set(De,ae,Fe),u.uMorphAmount.value=ee,u.uMorphMode.value=ie,u.uMorphDirection.value=we,u.uMorphCenter.value.set(De,ae,Fe)}function We(ee){ye=ee>=0&&ee<Po?ee:-1}function nt(ee,ie,we,De){const ae=He(ee),Fe=ae>=.59&&ae<=.79;if(d.visible=Fe,!Fe)return;De?(d.scale.setScalar(.56),d.position.set(0,.62,0)):(d.scale.setScalar(.88),d.position.set(.48,.08,0));let Ve=0,Le=a.modeB,Tt=-1;if(ae<=a.pEnd){const ue=He((ae-a.pStart)/Math.max(a.pEnd-a.pStart,1e-6));Ve=1-wo(ue).assembleB,Le=a.modeB,Tt=-1}else if(ae>=r.pStart){const ue=He((ae-r.pStart)/Math.max(r.pEnd-r.pStart,1e-6));Ve=wo(ue).dissolveA,Le=r.modeA,Tt=1}Ae(Ve,Le,Tt,d.position.x,d.position.y,d.position.z);const xt=ps(ae),It=we.active?we.smoothX:0,Ne=we.active?we.smoothY:0;c.rotation.y=It*.24*xt,c.rotation.x=.14-Ne*.16*xt;const be=qt(a.pStart,a.pEnd,ae),ke=qt(.648,.718,ae),mt=qt(r.pStart,r.pEnd,ae);let Qe=2.18+(1.46-2.18)*be;Qe+=(1.12-1.46)*ke,Qe+=(1.72-1.12)*mt;const ft=tt(.706,.728,ae)*(1-tt(.742,.77,ae));if(ye>=0)for(let ue=0;ue<Po;ue++)Me[ue]=ue===ye?1:.14;else{const ue=tt(.636,.648,ae)*(1-tt(.664,.674,ae)),ut=tt(.662,.672,ae)*(1-tt(.688,.698,ae)),Pt=tt(.686,.696,ae)*(1-tt(.712,.722,ae)),gt=tt(.706,.726,ae);Me[0]=Math.max(.24,Math.max(ue,gt)),Me[1]=Math.max(.24,Math.max(ut,gt)),Me[2]=Math.max(.24,Math.max(Pt,gt))}for(let ue=0;ue<Po;ue++)B[ue]+=(Me[ue]-B[ue])*.14;const vt=ye>=0?.25:0;l.value=He(ft+vt),g.rotation.y=ie*.22+ae*2.1,g.rotation.z=Math.sin(ie*.45)*.06,v.rotation.y=g.rotation.y,v.rotation.z=g.rotation.z,b.rotation.y=-ie*.72-ae*3.8,b.rotation.x=ie*.48;const Bt=1+ft*.14+Math.sin(ie*2.8)*.03;b.scale.setScalar(Bt),S.emissiveIntensity=.85+ft*.6+Math.sin(ie*3.2)*.04;const Ht=(1-be)*-1.45,Ue=mt*.85;p.rotation.y=wc+Ht+(ae-.65)*2.4+Ue+ie*.12,p.rotation.x=Math.sin(ie*.38)*.05;for(let ue=0;ue<Po;ue++){const ut=sn[ue],Pt=Math.sin(ie*1.15+ue*(Bo/3))*.055*(1-ft*.45);j.set(Math.sin(ut)*Qe,Pt,Math.cos(ut)*Qe),pe.set(0,Pt*.25,0),Ge.lookAt(j,pe,Ce),Pe.setFromRotationMatrix(Ge);const gt=B[ue],L=.96+gt*.06;if(xe.set(L,L,L),X.compose(j,Pe,xe),T.setMatrixAt(ue,X),D.setMatrixAt(ue,X),k.setMatrixAt(ue,X),gt>.65){const Se=(gt-.65)/.35;Ye.copy(St).lerp(x,Se*.55)}else Ye.copy(Te).lerp($e,He(gt/.65));k.setColorAt(ue,Ye)}T.instanceMatrix.needsUpdate=!0,D.instanceMatrix.needsUpdate=!0,k.instanceMatrix.needsUpdate=!0,k.instanceColor&&(k.instanceColor.needsUpdate=!0),O.emissiveIntensity=.85+ft*.32+vt*.45,G.uTime.value=ie,G.uPodRadius.value=Qe,G.uNodeWeights.value.set(B[0],B[1],B[2]),G.uConsensusLock.value=ft,h.rotation.x=dr+Math.sin(ie*.31)*.03,h.rotation.z=mr+Math.cos(ie*.27)*.02,h.rotation.y=-ie*.16-ae*1.4;for(let ue=0;ue<Jn;ue++){const ut=Math.floor(ue/vs),Pt=ue%vs,gt=on[ut],L=hr[ut],Se=L>=0?1:-1,je=Pt/vs*Bo+ie*L+ae*(2.6*Se),ct=Ze[ut];j.set(Math.cos(je)*gt,0,Math.sin(je)*gt).applyQuaternion(ct),st.set(-Math.sin(je)*Se,0,Math.cos(je)*Se).applyQuaternion(ct).normalize(),pe.copy(j).add(st),Ge.lookAt(pe,j,Ce),Pe.setFromRotationMatrix(Ge);const Mt=(Pt%3===0?1.16:.88)*(1+ft*.1);xe.set(Mt,Mt,Mt),X.compose(j,Pe,xe),Q.setMatrixAt(ue,X)}Q.instanceMatrix.needsUpdate=!0,ce.opacity=.16*(1-tt(0,.85,Ve))}function Ie(){for(const ee of t)ee.dispose();for(const ee of s)ee.dispose()}return{group:d,setHoveredNode:We,update:nt,dispose:Ie}}const os=bt[2],gs=bt[3],$s=.478,fr=.52,vr=.512,_c=.598,Dc=.465,kc=.655,Rs=64,gr=16,Mr=8,ai=96,Js=32,yr=new R(2630466),Bc=new R(10192885),Lc=new R(14538494),Ms=new R;function wt(e,t,s){return e+(t-e)*s}function ao(e,t=.36){const s=new Ct,o=e*(1-t),n=e;return s.moveTo(-o,-n),s.lineTo(o,-n),s.lineTo(n,-o),s.lineTo(n,o),s.lineTo(o,n),s.lineTo(-o,n),s.lineTo(-n,o),s.lineTo(-n,-o),s.closePath(),s}function Ao(e,t,s,o,n){const a=new rn,r=Math.min(n,s*.45,o*.45);return a.moveTo(e-s+r,t-o),a.lineTo(e+s-r,t-o),a.lineTo(e+s,t-o+r),a.lineTo(e+s,t+o-r),a.lineTo(e+s-r,t+o),a.lineTo(e-s+r,t+o),a.lineTo(e-s,t+o-r),a.lineTo(e-s,t-o+r),a.closePath(),a}function Bs(e,t){return $o(e,t,1.26,.34)?.302:$o(e,t,2.26,.38)?.21:.095}function $o(e,t,s,o=.36){const n=Math.abs(e),a=Math.abs(t);if(n>s||a>s)return!1;const r=s*(2-o);return n+a<=r}function zc(){const e=new Ct;e.moveTo(-.028,.03),e.lineTo(.002,.03),e.lineTo(.016,.018),e.lineTo(.03,.002),e.lineTo(.088,0),e.lineTo(.09,.012),e.lineTo(.042,.013),e.lineTo(.026,.03),e.lineTo(.01,.044),e.lineTo(-.028,.044),e.closePath();const t=new qe(e,{depth:.022,bevelEnabled:!0,bevelThickness:.002,bevelSize:.002,bevelSegments:1,curveSegments:1});return t.translate(0,0,-.011),t}function Gc(){const e=[],s=[{axisX:1,axisZ:0,normalX:0,normalZ:1,dist:2.34,rotY:-Math.PI*.5},{axisX:1,axisZ:0,normalX:0,normalZ:-1,dist:2.34,rotY:Math.PI*.5},{axisX:0,axisZ:1,normalX:1,normalZ:0,dist:2.34,rotY:0},{axisX:0,axisZ:1,normalX:-1,normalZ:0,dist:2.34,rotY:Math.PI}];for(let n=0;n<s.length;n++){const a=s[n];for(let r=0;r<12;r++){const u=(r/11*2-1)*.48;e.push({x:a.normalX*a.dist+a.axisX*u,y:.095,z:a.normalZ*a.dist+a.axisZ*u,rotationY:a.rotY,scale:1,phase:(n*12+r)/48})}}const o=[{axisX:1,axisZ:0,normalX:0,normalZ:1,dist:1.24,rotY:-Math.PI*.5},{axisX:1,axisZ:0,normalX:0,normalZ:-1,dist:1.24,rotY:Math.PI*.5},{axisX:0,axisZ:1,normalX:1,normalZ:0,dist:1.24,rotY:0},{axisX:0,axisZ:1,normalX:-1,normalZ:0,dist:1.24,rotY:Math.PI}];for(let n=0;n<o.length;n++){const a=o[n];for(let r=0;r<12;r++){const u=(r/11*2-1)*.68;e.push({x:a.normalX*a.dist+a.axisX*u,y:.21,z:a.normalZ*a.dist+a.axisZ*u,rotationY:a.rotY,scale:.78,phase:(n*12+r)/48})}}return e.slice(0,ai)}function Oc(e,t){const s=[],o=[0,Math.PI*.25,Math.PI*.5,Math.PI*.75,Math.PI,Math.PI*1.25,Math.PI*1.5,Math.PI*1.75];for(let l=0;l<o.length;l++){const d=o[l],c=[1.38,1.85,2.38,2.82];for(let p=0;p<c.length;p++){const h=c[p],m=((l*7+p*13)%5-2)*.04;s.push({x:Math.cos(d+m)*h,z:Math.sin(d+m)*h})}}const n=[[1,1],[-1,1],[-1,-1],[1,-1]];for(const[l,d]of n)s.push({x:l*1.48,z:d*1.12}),s.push({x:l*1.12,z:d*1.48}),s.push({x:l*1.92,z:d*1.62}),s.push({x:l*1.62,z:d*1.92}),s.push({x:l*2.25,z:d*.68}),s.push({x:l*.68,z:d*2.25});function a(l,d,c,p,h){const m={cx:l,cz:d,half:c,depth:p,points:h,children:null},f=Math.hypot(l,d);if(p<t&&(h.length>1||p<2&&f<2.6)&&$o(l,d,e*1.08,.34)){const M=c*.5,w=[[-M,-M],[M,-M],[-M,M],[M,M]];m.children=w.map(([v,y])=>{const S=l+v,b=d+y,P=h.filter(A=>A.x>=S-M&&A.x<S+M&&A.z>=b-M&&A.z<b+M);return a(S,b,M,p+1,P)})}return m}const r=a(0,0,e,0,s),i=[];function u(l){if(!l.children){i.push(l);return}for(const d of l.children)u(d)}return u(r),{root:r,leaves:i}}function Wc(e){const t=[];function s(a,r,i,u){if(!$o(a,r,3.05,.36)||!$o(i,u,3.05,.36))return;const l=(a+i)*.5,d=(r+u)*.5;if(Math.abs(l)<.88&&Math.abs(d)<.88)return;const c=Bs(a,r)+.016,p=Bs(i,u)+.016;t.push(a,c,r,i,p,u)}function o(a){if(a.children){const r=a.half;s(a.cx-r,a.cz,a.cx+r,a.cz),s(a.cx,a.cz-r,a.cx,a.cz+r);for(const i of a.children)o(i)}else if($o(a.cx,a.cz,2.95,.36)){const r=a.half;s(a.cx-r,a.cz-r,a.cx+r,a.cz-r),s(a.cx+r,a.cz-r,a.cx+r,a.cz+r)}}o(e);const n=new kt;return n.setAttribute("position",new is(t,3)),n}function Uc(e){const t=[],s=new Set,o=(n,a,r)=>{if(Math.abs(n)<1.08&&Math.abs(a)<1.08||!$o(n,a,2.86,.36))return;const i=`${Math.round(n*10)}_${Math.round(a*10)}`;if(s.has(i))return;s.add(i);const l=Math.hypot(n,a)<2.05&&r>.5,c=(Math.atan2(a,n)+Math.PI)/(Math.PI*2),p=Math.round(c*8)*(Math.PI*.25);t.push({x:n,z:a,baseY:Bs(n,a)-.001,scale:l?1.08:.94,rotationY:p,phase:c,isComputePillar:l})};for(const n of e)n.points.length>0&&o(n.cx,n.cz,1);for(const n of e)o(n.cx,n.cz,.6);for(let n=0;n<3&&t.length<Rs;n++){const a=1.45+n*.58,r=24;for(let i=0;i<r&&t.length<Rs;i++){const u=i/r*Math.PI*2+n*.13;o(Math.cos(u)*a,Math.sin(u)*a,n===0?.8:.4)}}return t.sort((n,a)=>{const r=Math.hypot(n.x,n.z),i=Math.hypot(a.x,a.z);return Math.abs(r-i)>.02?r-i:Math.atan2(n.z,n.x)-Math.atan2(a.z,a.x)}),t.slice(0,Rs)}function Hc(e){const t=[],s=new Set,o=(n,a,r)=>{if(Math.abs(n)<1.18&&Math.abs(a)<1.18||!$o(n,a,2.88,.36)||Math.abs(Math.abs(n)-1.22)<.28&&Math.abs(Math.abs(a)-1.22)<.28)return;const i=`${Math.round(n*6)}_${Math.round(a*6)}`;if(s.has(i))return;s.add(i);const u=Math.hypot(n,a),l=Math.atan2(a,n)+Math.PI;t.push({x:n,y:Bs(n,a)+.001,z:a,scale:r,phase:l/(Math.PI*2),radialNorm:He((u-1.25)/1.7)})};for(const n of e){if(t.length>=Js)break;const a=n.cx+n.half*.52,r=n.cz-n.half*.52;o(a,r,n.depth>=3?.92:1.08)}for(let n=0;n<2&&t.length<Js;n++){const a=n===0?1.72:2.52,r=16;for(let i=0;i<r&&t.length<Js;i++){const u=i/r*Math.PI*2+n*.2+Math.PI/16;o(Math.cos(u)*a,Math.sin(u)*a,n===0?1:.88)}}return t.sort((n,a)=>n.phase-a.phase),t.slice(0,Js)}function Vc(){const e=[],s=[-.26,-.1,.1,.26],o=[0,Math.PI*.5,Math.PI,Math.PI*1.5];for(let n=0;n<4;n++){const a=o[n],r=Math.cos(a),i=Math.sin(a),u=(l,d,c)=>{const p=Math.hypot(l,c);let h=l,m=c;if(p>2.72){const f=2.72/p;h*=f,m*=f}return new J(h*r-m*i,d,h*i+m*r)};for(let l=0;l<s.length;l++){const d=s[l],c=d>=0?1:-1,p=Math.abs(d)>.18,h=p?.88:.62,m=p?2.42:2.44,f=[u(d*.85,.315,.72),u(d*.92,.315,1.06),u(d+c*.12,.232,1.32),u(d+c*h*.58,.222,1.62),u(d+c*h*(p?1:.92),.222,1.96),u(d+c*h*1.04,.12,2.24),u(d+c*h*1.08,.112,m)];e.push(new ls(f,!1,"centripetal",.2))}}return e}function Yc(){const e=[],t=[[1,1],[-1,1],[-1,-1],[1,-1]],s=[-.075,.075];for(const[o,n]of t){const a=Math.SQRT1_2,r=-n*a,i=o*a;for(const u of s){const l=r*u,d=i*u,c=[new J(o*.93+l,.34,n*.93+d),new J(o*1.06+l,.405,n*1.06+d),new J(o*1.22+l,.44,n*1.22+d),new J(o*1.38+l,.405,n*1.38+d),new J(o*1.54+l,.34,n*1.54+d)];e.push(new ls(c,!1,"centripetal",.35))}}return e}const Xc=`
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
`,Zc=`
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
`;function $c(e){const t=new Be;t.name="SiliconCircuitAssembly",t.visible=!0;const s=[],o=[],n=L=>(s.push(L),L),a=L=>(o.push(L),L),r=new Be,i=new Be,u=new Be,l=new Be,d=new Be;d.userData.skipMorphSample=!0,d.userData.skipSurfaceSample=!0;const c=new Be;t.add(r,i,u,l,d,c);const p=Wo({mode:os.modeB,span:2.6,noiseScale:.95,edgeWidth:.04,direction:-1}),h=ao(3.15,.36);h.holes.push(Ao(0,2.48,.62,.16,.06),Ao(0,-2.48,.62,.16,.06),Ao(2.48,0,.16,.62,.06),Ao(-2.48,0,.16,.62,.06));const m=n(new qe(h,{depth:.12,bevelEnabled:!0,bevelThickness:.035,bevelSize:.035,bevelSegments:2,curveSegments:1}));m.rotateX(-Math.PI/2);const f=a(new fe({color:1381670,metalness:.88,roughness:.38,bumpMap:e.circuitBump,bumpScale:.012,emissive:new R(1315112),emissiveIntensity:.25})),g=new H(m,f);g.position.y=-.06,r.add(g);const M=ao(3.26,.36),w=n(new qe(M,{depth:.06,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:2}));w.rotateX(-Math.PI/2);const v=a(new fe({color:460557,metalness:.9,roughness:.36,normalMap:e.brushedNormal,normalScale:new C(.35,.35)})),y=new H(w,v);y.position.y=-.16,r.add(y);const S=ao(2.24,.38);S.holes.push(Ao(1.22,1.22,.22,.22,.06),Ao(-1.22,1.22,.22,.22,.06),Ao(-1.22,-1.22,.22,.22,.06),Ao(1.22,-1.22,.22,.22,.06));const b=n(new qe(S,{depth:.09,bevelEnabled:!0,bevelThickness:.025,bevelSize:.025,bevelSegments:2}));b.rotateX(-Math.PI/2);const P=new H(b,f);P.position.y=.095,i.add(P);const A=ao(2.18,.38);A.holes.push(ao(2.11,.38));const T=n(new qe(A,{depth:.02,bevelEnabled:!1}));T.rotateX(-Math.PI/2);const E=a(new fe({color:7231183,metalness:.72,roughness:.42,emissive:new R(7231183),emissiveIntensity:.38,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),_=new H(T,E);_.position.y=.205,i.add(_);const D=ao(1.24,.34),F=n(new qe(D,{depth:.11,bevelEnabled:!0,bevelThickness:.022,bevelSize:.022,bevelSegments:2}));F.rotateX(-Math.PI/2);const O=a(new fe({color:1118758,metalness:.88,roughness:.42,normalMap:e.brushedNormal,normalScale:new C(.22,.22),bumpMap:e.circuitBump,bumpScale:.01,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})),k=new H(F,O);k.position.y=.17,k.userData.morphSampleWeight=1.8,u.add(k);const Z=new Ct(Ao(0,0,.27,.27,.06).getPoints()),G=n(new qe(Z,{depth:.085,bevelEnabled:!0,bevelThickness:.014,bevelSize:.014,bevelSegments:2}));G.rotateX(-Math.PI/2);const re=new Ct(Ao(0,0,.235,.235,.05).getPoints());re.holes.push(Ao(0,0,.175,.175,.036));const U=n(new qe(re,{depth:.012,bevelEnabled:!0,bevelThickness:.005,bevelSize:.005,bevelSegments:1}));U.rotateX(-Math.PI/2);const ge=a(new fe({color:1907764,metalness:.78,roughness:.22,envMapIntensity:1.65,bumpMap:e.circuitBump,bumpScale:.014,emissive:new R(5390504),emissiveIntensity:.22})),de=a(new fe({color:10920642,metalness:.92,roughness:.22,normalMap:e.brushedNormal,normalScale:new C(.3,.3),emissive:new R(7231183),emissiveIntensity:.18})),$=[[-.36,-.36],[.36,-.36],[-.36,.36],[.36,.36]];for(const[L,Se]of $){const je=new H(G,ge);je.position.set(L,.295,Se),je.userData.morphSampleWeight=1.8;const ct=new H(U,de);ct.position.set(L,.396,Se),ct.userData.morphSampleWeight=1.8,u.add(je,ct)}const N=ao(.24,.35),V=n(new qe(N,{depth:.1,bevelEnabled:!0,bevelThickness:.014,bevelSize:.014,bevelSegments:2}));V.rotateX(-Math.PI/2);const W=ao(.205,.35);W.holes.push(ao(.135,.35));const z=n(new qe(W,{depth:.012,bevelEnabled:!0,bevelThickness:.005,bevelSize:.005,bevelSegments:1}));z.rotateX(-Math.PI/2);const Y=a(new fe({color:2368066,metalness:.82,roughness:.24,bumpMap:e.circuitBump,bumpScale:.016,emissive:new R(8219360),emissiveIntensity:.34})),Q=new H(V,Y);Q.position.y=.295,Q.userData.morphSampleWeight=1.8;const oe=new H(z,de);oe.position.y=.411,oe.userData.morphSampleWeight=1.8,u.add(Q,oe);const ce=ao(.935,.35),te=n(new qe(ce,{depth:.056,bevelEnabled:!0,bevelThickness:.024,bevelSize:.024,bevelSegments:3}));te.rotateX(-Math.PI/2);const X=a(new Fo({color:1446699,metalness:.08,roughness:.07,reflectivity:.94,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.65,transparent:!0,opacity:1,depthWrite:!1})),j=new H(te,X);j.position.y=.455,j.renderOrder=2,l.add(j);const pe=ao(1.03,.35);pe.holes.push(ao(.965,.35));const Pe=n(new qe(pe,{depth:.055,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:1}));Pe.rotateX(-Math.PI/2);const xe=a(new fe({color:3880284,metalness:.86,roughness:.42,emissive:new R(7231183),emissiveIntensity:.16,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),Ye=new H(Pe,xe);Ye.position.y=.45,l.add(Ye);const Xe=Gc(),Ge=n(zc()),st=a(new fe({color:11710155,metalness:.94,roughness:.22,envMapIntensity:1.55,normalMap:e.brushedNormal,normalScale:new C(.24,.24),emissive:new R(4931450),emissiveIntensity:.08})),Ce=new pt(Ge,st,ai);Ce.instanceMatrix.setUsage(Ut),Ce.userData.morphSampleWeight=1.8,u.add(Ce);const{root:Ze,leaves:Te}=Oc(3.05,4),$e=n(Wc(Ze)),St=a(new ln({color:7231183,transparent:!0,opacity:.25,depthWrite:!1})),x=new da($e,St);x.userData.skipMorphSample=!0,x.userData.skipSurfaceSample=!0,d.add(x);const se=Uc(Te),Re=n(new Et(.072,.026,.044));Re.translate(0,.013,0);const ze=n(new Et(.082,.022,.036));ze.translate(0,.011,0);const me=a(new fe({color:16777215,metalness:.26,roughness:.42,emissive:new R(2629962),emissiveIntensity:.16})),K=a(new fe({color:11841737,metalness:.92,roughness:.24,normalMap:e.brushedNormal,roughnessMap:e.brushedRoughness,emissive:new R(7231183),emissiveIntensity:.1})),Oe=new pt(Re,me,Rs);Oe.instanceMatrix.setUsage(Ut);const B=new pt(ze,K,Rs);B.instanceMatrix.setUsage(Ut);const Me=new R(1776170),ye=new R(2630973),Ae=new R(3551064);for(let L=0;L<se.length;L++)se[L].isComputePillar?Ms.copy(ye).lerp(Ae,L%5*.2):Ms.copy(Me).lerp(ye,L%4*.22),Oe.setColorAt(L,Ms);Oe.instanceColor&&(Oe.instanceColor.needsUpdate=!0),i.add(Oe,B);const We=Hc(Te),nt=ao(.032,.36),Ie=n(new qe(nt,{depth:.011,bevelEnabled:!0,bevelThickness:.002,bevelSize:.002,bevelSegments:1}));Ie.rotateX(-Math.PI/2);const ee=a(new fe({color:16777215,metalness:.62,roughness:.28,emissive:new R(7231183),emissiveIntensity:.55})),ie=new pt(Ie,ee,Js);ie.instanceMatrix.setUsage(Ut);const we=new Ro;for(let L=0;L<We.length;L++){const Se=We[L];we.position.set(Se.x,Se.y,Se.z),we.rotation.set(0,Math.PI*.25,0),we.scale.setScalar(Se.scale),we.updateMatrix(),ie.setMatrixAt(L,we.matrix),ie.setColorAt(L,yr)}ie.instanceMatrix.needsUpdate=!0,ie.instanceColor&&(ie.instanceColor.needsUpdate=!0),i.add(ie);const De=Vc(),ae=Yc(),Fe=a(new lt({vertexShader:Xc,fragmentShader:Zc,uniforms:{uProgress:{value:$s},uTime:{value:0},uOpacity:{value:0},uPulseBoost:{value:1},uMorphAmount:p.uMorphAmount,uMorphMode:p.uMorphMode,uMorphCenter:p.uMorphCenter,uMorphSpan:p.uMorphSpan,uMorphNoiseScale:p.uMorphNoiseScale,uMorphEdgeWidth:p.uMorphEdgeWidth,uMorphEdgeColor:p.uMorphEdgeColor,uMorphCoreColor:p.uMorphCoreColor},transparent:!0,depthWrite:!1})),Ve=Math.min(gr,De.length),Le=Math.min(Mr,ae.length),Tt=Ve+Le*2,xt=n(new jt(.036,.036,.014,12));xt.translate(0,.007,0);const It=a(new fe({color:12104910,metalness:.92,roughness:.22,envMapIntensity:1.45,normalMap:e.brushedNormal,normalScale:new C(.25,.25),emissive:new R(7231183),emissiveIntensity:.14})),Ne=new pt(xt,It,Tt),be=new Ro,ke=[];let mt=0;for(let L=0;L<Ve;L++){const je=L%4===1||L%4===2?.022:.015,ct=De[L],Mt=new jo(ct,28,je,6,!1),Qt=Mt.getAttribute("position").count,Lt=L/gr*1.7+L%2*.35,uo=L%2===0?1:-1;Mt.setAttribute("aPhase",new he(new Float32Array(Qt).fill(Lt),1)),Mt.setAttribute("aDirection",new he(new Float32Array(Qt).fill(uo),1)),Mt.setAttribute("aLayer",new he(new Float32Array(Qt).fill(0),1)),ke.push(Mt);const Ke=ct.getPoint(1);be.position.set(Ke.x,Bs(Ke.x,Ke.z)-.001,Ke.z),be.rotation.set(0,0,0),be.scale.set(1,1,1),be.updateMatrix(),Ne.setMatrixAt(mt++,be.matrix)}for(let L=0;L<Le;L++){const Se=ae[L],je=new jo(Se,22,.016,6,!1),ct=je.getAttribute("position").count,Mt=L/Mr*2.1+.18,Qt=L%2===0?1:-1;je.setAttribute("aPhase",new he(new Float32Array(ct).fill(Mt),1)),je.setAttribute("aDirection",new he(new Float32Array(ct).fill(Qt),1)),je.setAttribute("aLayer",new he(new Float32Array(ct).fill(1),1)),ke.push(je);const Lt=Se.getPoint(0),uo=Se.getPoint(1);for(const Ke of[Lt,uo]){const Nt=Bs(Ke.x,Ke.z)-.002,at=Math.max(.02,Ke.y-Nt);be.position.set(Ke.x,Nt,Ke.z),be.rotation.set(0,0,0),be.scale.set(.68,at/.014,.68),be.updateMatrix(),Ne.setMatrixAt(mt++,be.matrix)}}if(ke.length>0){const L=n(Zt(ke,!1));for(const je of ke)je.dispose();const Se=new H(L,Fe);c.add(Se)}Ne.instanceMatrix.needsUpdate=!0,r.add(Ne);const Qe=[{mat:f,baseEmissive:.25},{mat:v,baseEmissive:0},{mat:E,baseEmissive:.38},{mat:O,baseEmissive:0},{mat:ge,baseEmissive:.22},{mat:de,baseEmissive:.18},{mat:Y,baseEmissive:.34},{mat:xe,baseEmissive:.16},{mat:st,baseEmissive:.08},{mat:me,baseEmissive:.16},{mat:K,baseEmissive:.1},{mat:ee,baseEmissive:.55},{mat:It,baseEmissive:.14}];for(const L of Qe)L.mat.transparent=!1,L.mat.depthWrite=!0;const ft=Qe.map(L=>L.mat).filter(L=>L!==f);rl(ft,p,"silicon-v2");const vt={uClockTime:{value:0},uClockBoost:{value:.85}};Ee(f,p,"silicon-wafer");const Bt=f.onBeforeCompile;f.customProgramCacheKey=()=>"silicon-wafer-morph-v2",f.onBeforeCompile=(L,Se)=>{Bt.call(f,L,Se),L.uniforms.uClockTime=vt.uClockTime,L.uniforms.uClockBoost=vt.uClockBoost,L.fragmentShader=L.fragmentShader.replace("#include <common>",`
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
        `)},f.needsUpdate=!0;const Ht={uCapReveal:{value:1}};Ee(X,p,"silicon-glass");const Ue=X.onBeforeCompile;X.customProgramCacheKey=()=>"silicon-glass-morph-v2",X.onBeforeCompile=(L,Se)=>{Ue.call(X,L,Se),L.uniforms.uCapReveal=Ht.uCapReveal,L.vertexShader=L.vertexShader.replace("#include <common>",`
        #include <common>
        varying vec3 vCapLocalPos;
        `).replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vCapLocalPos = position;
        `),L.fragmentShader=L.fragmentShader.replace("#include <common>",`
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
        `)},X.needsUpdate=!0;const ue=new Ro;let ut=-1;function Pt(L,Se,je,ct){const Mt=L>=Dc&&L<=kc;if(t.visible=Mt,!Mt)return;const Qt=He((L-os.pStart)/(os.pEnd-os.pStart)),Lt=wo(Qt).assembleB,uo=He((L-gs.pStart)/(gs.pEnd-gs.pStart)),Ke=wo(uo).dissolveA,Nt=qt(os.pStart,os.pEnd,L),at=tt($s,fr,L),Kt=qt($s,fr,L),Jt=He((L-vr)/(_c-vr)),zt=qt(gs.pStart,gs.pEnd,L),eo=ct?.52:.78,Rt=wt(.92,1,Nt),So=wt(1,.96,zt),_t=eo*Rt*So;t.scale.setScalar(_t);const bo=ct?0:wt(.62,.86,Kt),Gs=ct?wt(.62,.56,Kt):wt(.28,.42,Kt),Ho=wt(-.14,0,Nt),Qo=Math.sin(Se*.55)*.032*Kt*(1-zt);t.position.set(wt(bo,0,zt*.35),wt(Gs,ct?.42:.24,zt*.55)+Qo,Ho);const Os=ps(L),ne=(je.active?1:.45)*Os,_e=je.smoothX*ne,rt=je.smoothY*ne,Gt=wt(.22,.4,Kt);t.rotation.x=wt(Gt,.3,zt)+rt*.09;const yt=wt(-.34,.44,Jt)+Math.sin(Se*.22)*.04;t.rotation.y=yt+_e*.14,t.rotation.z=wt(.03,0,Kt)-_e*.03;const oo=tt($s,.506,L),Ft=tt($s,.514,L);if(r.scale.y=wt(.55,1,oo),i.scale.y=wt(.42,1,Ft),i.position.y=wt(-.04,0,Ft),u.scale.y=wt(.46,1,at),u.position.y=wt(-.08,0,at),l.position.y=wt(.18,0,at)+Math.sin(Se*.9)*.008*at,l.scale.setScalar(wt(.92,1,at)),d.scale.setScalar(wt(.9,1,Ft)),c.scale.y=wt(.45,1,at),Math.abs(at-ut)>1e-4){ut=at;for(let ve=0;ve<se.length;ve++){const Je=se[ve],so=ve/Rs*.35,To=tt(so,1,at),mo=Je.scale,fo=mo*Math.max(.08,To);ue.position.set(Je.x,Je.baseY,Je.z),ue.rotation.set(0,Je.rotationY,0),ue.scale.set(mo,fo,mo),ue.updateMatrix(),Oe.setMatrixAt(ve,ue.matrix),B.setMatrixAt(ve,ue.matrix)}Oe.instanceMatrix.needsUpdate=!0,B.instanceMatrix.needsUpdate=!0;for(let ve=0;ve<Xe.length;ve++){const Je=Xe[ve],so=Je.phase*.32,To=tt(so,1,at),mo=Je.scale,fo=mo*Math.max(.06,To);ue.position.set(Je.x,Je.y,Je.z),ue.rotation.set(0,Je.rotationY,0),ue.scale.set(mo,fo,mo),ue.updateMatrix(),Ce.setMatrixAt(ve,ue.matrix)}Ce.instanceMatrix.needsUpdate=!0}const it=Jt*6.283185+Se*1.15;for(let ve=0;ve<We.length;ve++){const Je=We[ve],so=Math.sin(it-Je.phase*6.283185-Je.radialNorm*2.6)*.5+.5,To=so*so*so;Ms.copy(yr).lerp(Bc,To*.85),To>.72&&Ms.lerp(Lc,(To-.72)*2.2),ie.setColorAt(ve,Ms)}ie.instanceColor&&(ie.instanceColor.needsUpdate=!0),L<.56?(p.uMorphMode.value=os.modeB,p.uMorphAmount.value=1-Lt,p.uMorphDirection.value=-1):(p.uMorphMode.value=gs.modeA,p.uMorphAmount.value=Ke,p.uMorphDirection.value=1),p.uMorphCenter.value.copy(t.position),vt.uClockTime.value=Se,vt.uClockBoost.value=.75+.35*Math.sin(Jt*Math.PI);const At=wt(.75,1.18,tt(.495,.535,L));Fe.uniforms.uProgress.value=L,Fe.uniforms.uTime.value=Se,Fe.uniforms.uOpacity.value=He(at*1.1),Fe.uniforms.uPulseBoost.value=At,c.visible=at>.002&&p.uMorphAmount.value<.999;const Dt=.25*(Lt*(1-Ke))*Ft;d.visible=Dt>.002,d.visible&&(St.opacity=Dt),Ht.uCapReveal.value=wt(.55,1,at),j.visible=p.uMorphAmount.value<.999;const ho=.9+.14*Math.sin(Se*1.4);for(const ve of Qe)ve.baseEmissive>0&&(ve.mat.emissiveIntensity=ve.baseEmissive*ho)}function gt(){for(const L of s)L.dispose();for(const L of o)L.dispose();s.length=0,o.length=0}return{group:t,update:Pt,dispose:gt}}const ss=new J,ys=new J,ws=new J,wr=new J,Sr=new J,js=new J,En=new J,qs=new J,ea=new Oo,ta=new Oo,Yo=new Oo,oa=new Oo,br=1e-6,jc=1e-9,Tr=1e-9,qc=1e-6,Qc=1e-8,nn=.5,In=1024,Kc=.6180339887;function Jc(e){let t=e>>>0;return()=>{t=t+1831565813|0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function Xo(e){const t=e.elements;for(let s=0;s<16;s++)if(!Number.isFinite(t[s]))return!1;return!0}function sa(e){return Number.isFinite(e.x)&&Number.isFinite(e.y)&&Number.isFinite(e.z)}function ep(e){return Number.isFinite(e)?e<=0?0:e>=1?1:e:.5}function tp(e,t){let s=Math.abs(e|0),o=Math.abs(t|0);for(;o!==0;){const n=s%o;s=o,o=n}return s}function op(e){var t,s;return!e.visible||((t=e.userData)==null?void 0:t.skipMorphSample)===!0||((s=e.userData)==null?void 0:s.skipSurfaceSample)===!0}function sp(e){var s;const t=(s=e.userData)==null?void 0:s.morphSampleWeight;return typeof t=="number"&&Number.isFinite(t)?t>0?t:0:1}function np(e){return{vertices:new Float32Array(In*9),normals:new Float32Array(In*3),areas:new Float64Array(In),count:0,capacity:In,totalArea:0}}function ap(e){if(e.count<e.capacity)return;const t=e.capacity*2,s=new Float32Array(t*9);if(s.set(e.vertices),e.vertices=s,e.normals.length>0){const n=new Float32Array(t*3);n.set(e.normals),e.normals=n}const o=new Float64Array(t);o.set(e.areas),e.areas=o,e.capacity=t}function Ar(e,t,s,o,n){if(o<=0)return;const a=e.attributes.position;if(!a||a.itemSize<3||a.count<3)return;const r=a.count,i=e.index,u=Math.floor(i?i.count/3:r/3);if(u<=0)return;const l=n.normals.length>0,d=s<0;for(let c=0;c<u;c++){const p=c*3,h=i?i.getX(p):p,m=i?i.getX(p+1):p+1,f=i?i.getX(p+2):p+2;if(h<0||h>=r||m<0||m>=r||f<0||f>=r||(ss.fromBufferAttribute(a,h).applyMatrix4(t),ys.fromBufferAttribute(a,m).applyMatrix4(t),ws.fromBufferAttribute(a,f).applyMatrix4(t),!sa(ss)||!sa(ys)||!sa(ws)))continue;wr.subVectors(ys,ss),Sr.subVectors(ws,ss),js.crossVectors(wr,Sr);const g=js.length(),M=.5*g;if(!Number.isFinite(M)||M<=Tr)continue;const w=M*o;if(!Number.isFinite(w)||w<=Tr)continue;ap(n);const v=n.count*9;if(n.vertices[v]=ss.x,n.vertices[v+1]=ss.y,n.vertices[v+2]=ss.z,n.vertices[v+3]=ys.x,n.vertices[v+4]=ys.y,n.vertices[v+5]=ys.z,n.vertices[v+6]=ws.x,n.vertices[v+7]=ws.y,n.vertices[v+8]=ws.z,l){const y=n.count*3;if(g>qc){const S=(d?-1:1)/g;n.normals[y]=js.x*S,n.normals[y+1]=js.y*S,n.normals[y+2]=js.z*S}else n.normals[y]=0,n.normals[y+1]=1,n.normals[y+2]=0}n.totalArea+=w,n.areas[n.count]=n.totalArea,n.count+=1}}function ri(e,t,s){if(op(e))return;const o=sp(e);if(o>0){const a=e;if(a.isInstancedMesh){const r=a.geometry,i=a.instanceMatrix;if(r&&i&&Xo(a.matrixWorld)){const u=Math.min(a.count,i.count);for(let l=0;l<u;l++){if(a.getMatrixAt(l,ea),!Xo(ea)||(ta.multiplyMatrices(a.matrixWorld,ea),!Xo(ta))||(Yo.multiplyMatrices(t,ta),!Xo(Yo)))continue;const d=Yo.determinant();!Number.isFinite(d)||Math.abs(d)<br||Ar(r,Yo,d,o,s)}}}else{const r=e;if(r.isMesh&&r.geometry&&Xo(r.matrixWorld)&&(Yo.multiplyMatrices(t,r.matrixWorld),Xo(Yo))){const i=Yo.determinant();Number.isFinite(i)&&Math.abs(i)>=br&&Ar(r.geometry,Yo,i,o,s)}}}const n=e.children;for(let a=0;a<n.length;a++)ri(n[a],t,s)}function rp(e,t,s,o,n){const a=Number.isFinite(o.x)?o.x:0,r=Number.isFinite(o.y)?o.y:0,i=Number.isFinite(o.z)?o.z:0;for(let u=0;u<s;u++){const l=n()*2-1,d=n()*Math.PI*2,c=Math.sqrt(Math.max(0,1-l*l)),p=c*Math.cos(d),h=l,m=c*Math.sin(d),f=u*3;e[f]=a+nn*p,e[f+1]=r+nn*h,e[f+2]=i+nn*m,t&&(t[f]=p,t[f+1]=h,t[f+2]=m)}}function xr(e,t,s,o,n,a,r=!0){const i=Number.isFinite(t)?Math.max(0,Math.floor(t)):0;if(i===0)return{positions:new Float32Array(0),normals:new Float32Array(0),fields:new Float32Array(0),center:new J,rmsRadius:0};const u=Jc(s),l=new Float32Array(i*3),d=new Float32Array(i*3),c=new Float32Array(i);e.updateMatrixWorld(!0),Xo(e.matrixWorld)&&Math.abs(e.matrixWorld.determinant())>=jc?oa.copy(e.matrixWorld).invert():oa.identity();const p=np();ri(e,oa,p);const h=new J;let m=nn;if(p.count===0||p.totalArea<=Qc||!Number.isFinite(p.totalArea))rp(l,d,i,h,u);else{const g=p.areas,M=p.vertices,w=p.normals,v=p.count,y=p.totalArea;let S=0,b=0,P=0;for(let _=0;_<i;_++){const D=u()*y;let F=0,O=v-1;for(;F<O;){const Y=F+O>>>1;g[Y]<D?F=Y+1:O=Y}const k=u(),Z=u(),G=Math.sqrt(k),re=1-G,U=G*(1-Z),ge=G*Z,de=F*9,$=F*3,N=_*3,V=re*M[de]+U*M[de+3]+ge*M[de+6],W=re*M[de+1]+U*M[de+4]+ge*M[de+7],z=re*M[de+2]+U*M[de+5]+ge*M[de+8];l[N]=V,l[N+1]=W,l[N+2]=z,d[N]=w[$],d[N+1]=w[$+1],d[N+2]=w[$+2],S+=V,b+=W,P+=z}const A=1/i;h.set(S*A,b*A,P*A);let T=0;for(let _=0;_<i;_++){const D=_*3,F=l[D]-h.x,O=l[D+1]-h.y,k=l[D+2]-h.z;T+=F*F+O*O+k*k}const E=Math.sqrt(T*A);m=Number.isFinite(E)&&E>1e-4?E:nn}const f=r&&Xo(e.matrixWorld);f?qs.copy(h).applyMatrix4(e.matrixWorld):qs.copy(h);for(let g=0;g<i;g++){const M=g*3;let w=l[M],v=l[M+1],y=l[M+2];f&&(En.set(w,v,y).applyMatrix4(e.matrixWorld),w=En.x,v=En.y,y=En.z);const S=Qi(w,v,y,qs.x,qs.y,qs.z,n,o),b=qi(w*a,v*a,y*a)*.24;c[g]=ep(S+b)}return{positions:l,normals:d,fields:c,center:h,rmsRadius:m}}function ip(e,t,s){const o=Math.min(Number.isFinite(s)?Math.max(0,Math.floor(s)):0,Math.floor(e.positions.length/3),Math.floor(t.positions.length/3),e.fields.length,t.fields.length);if(o===0)return{posA:new Float32Array(0),normA:new Float32Array(0),posB:new Float32Array(0),normB:new Float32Array(0),phase:new Float32Array(0)};const n=new Float64Array(o),a=new Float64Array(o),r=new Int32Array(o),i=new Int32Array(o),u=1/(Math.PI*2),l=e.center.x,d=e.center.z,c=t.center.x,p=t.center.z;for(let v=0;v<o;v++){const y=v*3,S=Math.atan2(e.positions[y+2]-d,e.positions[y]-l)*u,b=Math.atan2(t.positions[y+2]-p,t.positions[y]-c)*u;n[v]=4*e.fields[v]+.45*S,a[v]=4*(1-t.fields[v])+.45*b,r[v]=v,i[v]=v}r.sort((v,y)=>n[v]-n[y]),i.sort((v,y)=>a[v]-a[y]);let h=Math.max(1,Math.round(o*Kc));if(o>1)for(;tp(h,o)!==1;)h=(h+1)%o,h===0&&(h=1);else h=1;const m=new Float32Array(o*3),f=new Float32Array(o*3),g=new Float32Array(o*3),M=new Float32Array(o*3),w=new Float32Array(o*2);for(let v=0;v<o;v++){const y=v*h%o,S=r[v],b=i[v],P=y*3,A=S*3,T=b*3;m[P]=e.positions[A],m[P+1]=e.positions[A+1],m[P+2]=e.positions[A+2],f[P]=e.normals[A],f[P+1]=e.normals[A+1],f[P+2]=e.normals[A+2],g[P]=t.positions[T],g[P+1]=t.positions[T+1],g[P+2]=t.positions[T+2],M[P]=t.normals[T],M[P+1]=t.normals[T+1],M[P+2]=t.normals[T+2];const E=.22+.25*e.fields[S],_=Math.min(.985,Math.max(.54+.24*(1-t.fields[b]),E+.26)),D=y*2;w[D]=E,w[D+1]=_}return{posA:m,normA:f,posB:g,normB:M,phase:w}}const po=1600,lp=1050,cp=720,ua=900,pp=550,up=420,Qs=bt.length,na=.885,hp=2.6,dp=3.6,Pr={x:0,y:0,smoothX:0,smoothY:0,active:!1},mp=new R("#1A1830"),fp=new R("#3C3A5C"),vp=new R("#6E56CF"),gp=new R("#B8B4D8");function Mp(e){let t=e>>>0;return()=>{t=t+1831565813|0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function yp(e,t){return t||e>=2?cp:e>=1?lp:po}function wp(e,t){return t||e>=2?up:e>=1?pp:ua}function Cr(e,t,s){if(t.setFromObject(e),t.isEmpty())return 3;t.getSize(s);const o=s.length()*.5;return!Number.isFinite(o)||o<.1?3:Math.min(dp,Math.max(hp,o))}function Sp(){const e=[0,0,.35],t=[.5,0,-.02],s=[0,0,-.35],o=[-.5,0,-.02],n=[0,.155,.12],a=[0,.125,-.14],r=[0,-.085,.11],i=[0,-.068,-.13],u=[[e,t,n],[t,a,n],[t,s,a],[s,o,a],[o,n,a],[o,e,n],[t,e,r],[i,t,r],[s,t,i],[o,s,i],[r,o,i],[e,o,r]],l=new Float32Array(u.length*9),d=new Float32Array(u.length*6),c=new J,p=new J,h=new J,m=new J,f=new J,g=new J,M=new J;for(let v=0;v<u.length;v++){const y=u[v];if(c.set(y[0][0],y[0][1],y[0][2]),p.set(y[1][0],y[1][1],y[1][2]),h.set(y[2][0],y[2][1],y[2][2]),m.subVectors(p,c),f.subVectors(h,c),g.crossVectors(m,f),M.addVectors(c,p).add(h).multiplyScalar(1/3),g.dot(M)<0){const P=p.x,A=p.y,T=p.z;p.copy(h),h.set(P,A,T)}const S=v*9;l[S]=c.x,l[S+1]=c.y,l[S+2]=c.z,l[S+3]=p.x,l[S+4]=p.y,l[S+5]=p.z,l[S+6]=h.x,l[S+7]=h.y,l[S+8]=h.z;const b=v*6;d[b]=c.x+.5,d[b+1]=(c.z+.35)/.7,d[b+2]=p.x+.5,d[b+3]=(p.z+.35)/.7,d[b+4]=h.x+.5,d[b+5]=(h.z+.35)/.7}const w=new kt;return w.setAttribute("position",new he(l,3)),w.setAttribute("uv",new he(d,2)),w.computeVertexNormals(),w.computeBoundingSphere(),w}const ii=`
${ji}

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
`,bp=`
${ii}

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
`,Tp=`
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
`,Ap=`
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,xp=`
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
`,Pp=`
varying vec2 vRingPos;

void main() {
  vRingPos = position.xy;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Cp=`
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
`;function Ep(e,t){const s=e.aPosA.array,o=e.aNormA.array,n=e.aPosB.array,a=e.aNormB.array,r=e.aPhase.array,i=e.aSeed.array;for(let u=0;u<po;u++){const l=t()*2-1,d=t()*Math.PI*2,c=Math.sqrt(Math.max(0,1-l*l)),p=c*Math.cos(d),h=l,m=c*Math.sin(d),f=u*3;s[f]=p,s[f+1]=h,s[f+2]=m,o[f]=p,o[f+1]=h,o[f+2]=m,n[f]=p,n[f+1]=h,n[f+2]=m,a[f]=p,a[f+1]=h,a[f+2]=m;const g=u*2,M=.02+t()*.45;r[g]=M,r[g+1]=Math.min(.985,M+.36+t()*.14);const w=u*4;i[w]=t(),i[w+1]=t(),i[w+2]=t(),i[w+3]=t()}e.aPosA.needsUpdate=!0,e.aNormA.needsUpdate=!0,e.aPosB.needsUpdate=!0,e.aNormB.needsUpdate=!0,e.aPhase.needsUpdate=!0,e.aSeed.needsUpdate=!0}function Ip(e){const t=new Be;t.name="TransitionBridgeAssembly",t.visible=!0;const s={uSrcMatrix:{value:new Oo},uSrcNormalMat:{value:new Ta},uDstMatrix:{value:new Oo},uDstNormalMat:{value:new Ta},uMorphT:{value:0},uBridgeActive:{value:0},uTime:{value:0},uTorsion:{value:0},uRadialBurst:{value:0},uCurlAmp:{value:.45},uPivotCenter:{value:new J},uFlowAxis:{value:new J(0,1,0)},uPointer:{value:new C(0,0)},uShardScale:{value:1}},o=new fe({color:16777215,metalness:.86,roughness:.22,envMapIntensity:1.85,normalMap:e.brushedNormal,normalScale:new C(.18,.18),roughnessMap:e.brushedRoughness,transparent:!1,depthWrite:!0,dithering:!0});o.customProgramCacheKey=()=>"morph-pbr-shards-v1",o.onBeforeCompile=N=>{N.uniforms.uSrcMatrix=s.uSrcMatrix,N.uniforms.uSrcNormalMat=s.uSrcNormalMat,N.uniforms.uDstMatrix=s.uDstMatrix,N.uniforms.uDstNormalMat=s.uDstNormalMat,N.uniforms.uMorphT=s.uMorphT,N.uniforms.uBridgeActive=s.uBridgeActive,N.uniforms.uTime=s.uTime,N.uniforms.uTorsion=s.uTorsion,N.uniforms.uRadialBurst=s.uRadialBurst,N.uniforms.uCurlAmp=s.uCurlAmp,N.uniforms.uPivotCenter=s.uPivotCenter,N.uniforms.uFlowAxis=s.uFlowAxis,N.uniforms.uPointer=s.uPointer,N.uniforms.uShardScale=s.uShardScale,N.vertexShader=N.vertexShader.replace("#include <common>",`
#include <common>
${ii}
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
`)};const n=new lt({uniforms:{...s},vertexShader:bp,fragmentShader:Tp,transparent:!0,depthWrite:!1,blending:$t,side:yo});Object.assign(n.uniforms,s);const a=Sp(),r=a.getAttribute("position"),i=a.getAttribute("normal"),u=a.getAttribute("uv"),l=new to(1,1),d=l.getAttribute("position"),c=l.getAttribute("normal"),p=l.getAttribute("uv"),h=l.getIndex(),m=new Oo().identity(),f=[];for(let N=0;N<Qs;N++){const V=Mp(1380014678+N*2654435761),W=new ms(new Float32Array(po*3),3),z=new ms(new Float32Array(po*3),3),Y=new ms(new Float32Array(po*3),3),Q=new ms(new Float32Array(po*3),3),oe=new ms(new Float32Array(po*2),2),ce=new ms(new Float32Array(po*4),4),te=new kt;te.setAttribute("position",r),te.setAttribute("normal",i),te.setAttribute("uv",u),te.setAttribute("aPosA",W),te.setAttribute("aNormA",z),te.setAttribute("aPosB",Y),te.setAttribute("aNormB",Q),te.setAttribute("aPhase",oe),te.setAttribute("aSeed",ce),te.boundingSphere=new Aa(new J,100);const X=new kt;X.setAttribute("position",d),X.setAttribute("normal",c),X.setAttribute("uv",p),h&&X.setIndex(h),X.setAttribute("aPosA",W),X.setAttribute("aNormA",z),X.setAttribute("aPosB",Y),X.setAttribute("aNormB",Q),X.setAttribute("aPhase",oe),X.setAttribute("aSeed",ce),X.boundingSphere=new Aa(new J,100);const j=new pt(te,o,po);j.name=`TransitionBridgeShards_${N}`,j.frustumCulled=!1,j.castShadow=!1,j.receiveShadow=!1,j.visible=!0;const pe=new pt(X,n,ua);pe.name=`TransitionBridgeStreaks_${N}`,pe.frustumCulled=!1,pe.castShadow=!1,pe.receiveShadow=!1,pe.visible=!0;for(let xe=0;xe<po;xe++){j.setMatrixAt(xe,m);const Ye=V();Ye<.5?j.setColorAt(xe,mp):Ye<.75?j.setColorAt(xe,fp):Ye<.9?j.setColorAt(xe,vp):j.setColorAt(xe,gp)}j.instanceMatrix.needsUpdate=!0,j.instanceColor&&(j.instanceColor.needsUpdate=!0);for(let xe=0;xe<ua;xe++)pe.setMatrixAt(xe,m);pe.instanceMatrix.needsUpdate=!0;const Pe={shardMesh:j,streakMesh:pe,shardGeo:te,streakGeo:X,aPosA:W,aNormA:z,aPosB:Y,aNormB:Q,aPhase:oe,aSeed:ce,srcCenterLocal:new J,dstCenterLocal:new J,srcSpan:3,dstSpan:3,captured:!1};Ep(Pe,V),f.push(Pe),t.add(j),t.add(pe)}const g=new to(14,14),M=new lt({uniforms:{uAlpha:{value:0},uMorphT:{value:0},uTime:{value:0}},vertexShader:Ap,fragmentShader:xp,transparent:!0,depthWrite:!1,blending:$t,side:yo}),w=new H(g,M);w.name="TransitionBridgePedestalCaustic",w.rotation.x=-Math.PI*.5,w.frustumCulled=!1,w.visible=!0,t.add(w);const v=new kr(.985,1,72),y=new lt({uniforms:{uAlpha:{value:0},uMorphT:{value:0},uTime:{value:0}},vertexShader:Pp,fragmentShader:Cp,transparent:!0,depthWrite:!1,blending:$t,side:yo}),S=new H(v,y);S.name="TransitionBridgeVernierArc",S.frustumCulled=!1,S.visible=!0,t.add(S);const b=new Fi,P=new J,A=new J,T=new J,E=new J,_=new J,D=new J(0,0,1),F=new Ns,O=new Ns,k=[];let Z=[],G=0;function re(N){G=Number.isFinite(N)?Math.max(0,Math.floor(N)):0}function U(){for(let N=0;N<Qs;N++)f[N].shardMesh.visible=!1,f[N].streakMesh.visible=!1;w.visible=!1,S.visible=!1}function ge(N,V){if(Z=N,N.length!==0){k.length=N.length;for(let W=0;W<N.length;W++)k[W]=N[W].group.visible;for(let W=0;W<Qs;W++){const z=bt[W],Y=f[W],Q=N[z.srcIndex],oe=N[z.dstIndex];if(!Q||!oe){Y.captured=!1;continue}Q.group.visible=!0,Q.update(z.srcP,0,Pr,V),Q.group.updateMatrixWorld(!0);const ce=Cr(Q.group,b,P),te=xr(Q.group,po,2e3+W*2,z.modeA,ce,.95,!0);oe.group.visible=!0,oe.update(z.dstP,0,Pr,V),oe.group.updateMatrixWorld(!0);const X=Cr(oe.group,b,P),j=xr(oe.group,po,2e3+W*2+1,z.modeB,X,.95,!0),pe=ip(te,j,po);Y.aPosA.array.set(pe.posA),Y.aNormA.array.set(pe.normA),Y.aPosB.array.set(pe.posB),Y.aNormB.array.set(pe.normB),Y.aPhase.array.set(pe.phase),Y.aPosA.needsUpdate=!0,Y.aNormA.needsUpdate=!0,Y.aPosB.needsUpdate=!0,Y.aNormB.needsUpdate=!0,Y.aPhase.needsUpdate=!0,Y.srcCenterLocal.copy(te.center),Y.dstCenterLocal.copy(j.center),Y.srcSpan=ce,Y.dstSpan=X,Y.captured=!0}for(let W=0;W<N.length;W++)N[W].group.visible=k[W]}}function de(N,V,W,z){const Y=He(Number.isFinite(N)?N:0),Q=va(Y);if(!Q){U(),t.visible=!1;return}const{bridge:oe,localT:ce}=Q,te=oe.id,X=f[te],j=Z[oe.srcIndex],pe=Z[oe.dstIndex];if(!X||!j||!pe){U(),t.visible=!1;return}const Pe=tt(0,.08,ce)*(1-tt(.92,1,ce));if(Pe<=.002){U(),t.visible=!1;return}t.visible=!0;const xe=yp(G,z),Ye=wp(G,z);for(let Te=0;Te<Qs;Te++){const $e=Te===te;f[Te].shardMesh.visible=$e,f[Te].streakMesh.visible=$e}X.shardMesh.count=xe,X.streakMesh.count=Ye,j.group.updateWorldMatrix(!0,!1),pe.group.updateWorldMatrix(!0,!1);const Xe=j.group.matrixWorld,Ge=pe.group.matrixWorld;s.uSrcMatrix.value.copy(Xe),s.uSrcNormalMat.value.getNormalMatrix(Xe),s.uDstMatrix.value.copy(Ge),s.uDstNormalMat.value.getNormalMatrix(Ge),A.copy(X.srcCenterLocal).applyMatrix4(Xe),T.copy(X.dstCenterLocal).applyMatrix4(Ge),s.uPivotCenter.value.addVectors(A,T).multiplyScalar(.5),E.lerpVectors(A,T,ce),_.set(oe.flowAxis[0],oe.flowAxis[1],oe.flowAxis[2]),_.lengthSq()>1e-6?_.normalize():_.set(0,1,0),s.uFlowAxis.value.copy(_),s.uMorphT.value=ce,s.uBridgeActive.value=Pe,s.uTime.value=V,s.uTorsion.value=oe.torsion,s.uRadialBurst.value=oe.radialBurst,s.uCurlAmp.value=z?.36:.46,s.uPointer.value.set(W.smoothX,W.smoothY),s.uShardScale.value=z?1.7:1.6;const st=Y<=na;if(w.visible=st,st){const Te=1-tt(na-.045,na,Y);w.position.set(E.x,E.y-2.3,E.z),M.uniforms.uAlpha.value=Math.min(.22,Pe*Te*.22),M.uniforms.uMorphT.value=ce,M.uniforms.uTime.value=V}S.visible=!0;const Ce=.5*(X.srcSpan+X.dstSpan),Ze=Math.max(1.35,Math.min(3.15,Ce*(.68+.1*Math.sin(ce*Math.PI))));S.position.copy(E),S.scale.setScalar(Ze),F.setFromUnitVectors(D,_),O.setFromAxisAngle(D,V*.12+ce*Math.PI*.5),S.quaternion.multiplyQuaternions(F,O),y.uniforms.uAlpha.value=Math.min(.26,Pe*.26),y.uniforms.uMorphT.value=ce,y.uniforms.uTime.value=V}function $(){for(let N=0;N<Qs;N++){const V=f[N];V.shardGeo.dispose(),V.streakGeo.dispose(),V.shardMesh.dispose(),V.streakMesh.dispose()}a.dispose(),l.dispose(),o.dispose(),n.dispose(),g.dispose(),M.dispose(),v.dispose(),y.dispose()}return{group:t,captureKeyframes:ge,update:de,setQualityTier:re,dispose:$}}const Rp=`
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Fp=`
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
`;function Np(){const e=new lt({name:"TransitionPostPass",uniforms:{tDiffuse:{value:null},uEnergy:{value:0},uVelocity:{value:0},uTime:{value:0},uAspect:{value:1}},vertexShader:Rp,fragmentShader:Fp,depthTest:!1,depthWrite:!1}),t=new Wr(e);return t.enabled=!1,t}const Cs=[{progress:0,color:new R("#07070D"),fogDensity:.05},{progress:.23,color:new R("#0B0D1D"),fogDensity:.052},{progress:.37,color:new R("#0D0F23"),fogDensity:.056},{progress:.5,color:new R("#121026"),fogDensity:.06},{progress:.62,color:new R("#0D0D20"),fogDensity:.058},{progress:.755,color:new R("#0D0D20"),fogDensity:.058},{progress:.76,color:new R("#0C0C1A"),fogDensity:.048},{progress:.89,color:new R("#0C0C1A"),fogDensity:.044},{progress:1,color:new R("#090914"),fogDensity:.024}],Ks=[{progress:0,color:new R("#6E56CF")},{progress:.23,color:new R("#746BE0")},{progress:.37,color:new R("#7D78EA")},{progress:.5,color:new R("#7E68DE")},{progress:.62,color:new R("#8874F2")},{progress:.755,color:new R("#8874F2")},{progress:.76,color:new R("#7C67E3")},{progress:.89,color:new R("#7A63DF")},{progress:1,color:new R("#7662DA")}],Ss=new R,Er=new R;function Ir(e){const t=e<0?0:e>1?1:e;return t*t*(3-2*t)}function _p(e=256,t=256){const s=document.createElement("canvas");s.width=e,s.height=t;const o=s.getContext("2d");if(o){const a=o.createImageData(e,t),r=a.data;for(let i=0;i<t;i++){const l=(i+.5)/t*2-1,d=Math.abs(l),c=i===0||i===t-1,p=Math.exp(-(l*l)/.52),h=Ir((1-d)/.18),m=c?0:p*h;for(let f=0;f<e;f++){const g=(i*e+f)*4,M=f===0||f===e-1;let w=0;if(!M&&m>0){const S=(f+.5)/e*2-1,b=Math.abs(S),P=Math.exp(-(S*S)/.24),A=Ir((1-b)/.2);w=P*A*m}const v=Math.max(0,Math.min(255,Math.round(w*255)));r[g]=v,r[g+1]=v,r[g+2]=v,r[g+3]=255}}o.putImageData(a,0,0)}const n=new Fs(s);return n.name="StudioFeatheredSoftbox",n.colorSpace=cs,n.wrapS=_s,n.wrapT=_s,n.minFilter=cn,n.magFilter=cn,n.generateMipmaps=!1,n.needsUpdate=!0,n}function Dp(e,t,s,o,n,a){const r=new zo({color:new R(n).multiplyScalar(a),map:t,side:yo,toneMapped:!1}),i=new H(e,r);return i.scale.set(s,o,1),i}function kp(e,t,s){const o=new zo({color:197382,side:yo,toneMapped:!1}),n=new H(e,o);return n.scale.set(t,s,1),n}function Bp(e){const t=new zr;t.background=new R("#07070D");const s=_p(256,256),o=[],n=[],a=new Et(24,16,24),r=new zo({color:460557,side:_i}),i=new H(a,r);t.add(i),o.push(a),n.push(r);const u=new Et(.45,14,18),l=new zo({color:592147});o.push(u),n.push(l);const d=new H(u,l);d.position.set(-11.2,0,0),t.add(d);const c=new H(u,l);c.position.set(11.2,0,0),t.add(c);const p=new to(1,1);o.push(p);const h=(G,re,U,ge)=>{const de=Dp(p,s,G,re,U,ge);return t.add(de),n.push(de.material),de},m=(G,re)=>{const U=kp(p,G,re);return t.add(U),n.push(U.material),U},f=h(14,.75,"#ECEAF4",4.4);f.position.set(0,6.2,-7.8),f.lookAt(0,0,0);const g=h(12.5,2.4,"#ECEAF4",2.4);g.position.set(0,7.2,-.6),g.rotation.x=Math.PI/2;const M=h(3,10.5,"#6E56CF",2.75);M.position.set(-9.4,1,-2),M.rotation.y=Math.PI/2.2;const w=h(2.8,11,"#C4B5FD",3.5);w.position.set(9.4,1.6,-2.6),w.rotation.y=-Math.PI/2.3;const v=h(3.6,10.5,"#463F7A",1.8);v.position.set(-8.9,1.1,3.6),v.lookAt(0,.3,0);const y=h(3.6,10.5,"#524B8A",1.95);y.position.set(8.9,1.2,3.6),y.lookAt(0,.3,0);const S=42*Math.PI/180,b=7.4,P=Math.sin(S)*b,A=Math.cos(S)*b,T=m(5.5,11);T.position.set(-P,.2,A),T.lookAt(0,.2,0);const E=m(5.5,11);E.position.set(P,.2,A),E.lookAt(0,.2,0);const _=h(3.6,7.2,"#9D9AB5",1.55);_.position.set(1.6,2.8,9.6),_.lookAt(0,0,0);const D=h(3.8,5.8,"#9A96C4",1.75);D.position.set(-1.9,3.2,9.4),D.lookAt(0,0,0);const F=h(7.6,3,"#6E56CF",1.9);F.position.set(2.2,-5.8,6.4),F.lookAt(0,0,0);const O=h(16,16,"#18142C",1);O.position.set(0,-6.8,0),O.rotation.x=-Math.PI/2;const k=new Di(e),Z=k.fromScene(t,.035);for(const G of o)G.dispose();for(const G of n)G.dispose();return k.dispose(),{pmremTarget:Z,envMap:Z.texture,softboxTexture:s}}function Lp(e,t){const s=Math.max(0,Math.min(1,e));for(let n=0;n<Cs.length-1;n++){const a=Cs[n],r=Cs[n+1];if(s<=r.progress){const i=r.progress-a.progress||1,u=Math.max(0,Math.min(1,(s-a.progress)/i)),l=u*u*(3-2*u);return t.lerpColors(a.color,r.color,l),a.fogDensity+(r.fogDensity-a.fogDensity)*l}}const o=Cs[Cs.length-1];return t.copy(o.color),o.fogDensity}function zp(e,t){const s=Math.max(0,Math.min(1,e));for(let o=0;o<Ks.length-1;o++){const n=Ks[o],a=Ks[o+1];if(s<=a.progress){const r=a.progress-n.progress||1,i=Math.max(0,Math.min(1,(s-n.progress)/r)),u=i*i*(3-2*i);t.lerpColors(n.color,a.color,u);return}}t.copy(Ks[Ks.length-1].color)}function Gp(e,t){const{pmremTarget:s,envMap:o,softboxTexture:n}=Bp(e);t.environment=o,t.environmentIntensity=1.25;const a=new R("#07070D"),r=new xa(460557,Cs[0].fogDensity);t.background=a,t.fog=r;const i=new Pa(14208767,2.4);i.position.set(5,6,-4),i.castShadow=!1,t.add(i);const u=new Pa(7231183,2.25);u.position.set(-6,2.5,-3.5),u.castShadow=!1,t.add(u);const l=new Ni(12891645,1.5,14,1.8);l.position.set(1.6,1.1,4.4),t.add(l);let d=Number.NaN,c=Number.NaN;const p=(v,y)=>{const S=Number.isFinite(v)?v:0,b=Number.isFinite(y)?y:0;Math.abs(S-d)<1e-4&&Math.abs(b-c)<1e-4||(d=S,c=b,l.position.set(S*3.5+1.6,b*2.2+1.1,4.4))};let h=Number.NaN,m=Number.NaN,f=-1,g=null;return{envMap:o,keyRim:i,counterRim:u,cursorLight:l,updatePointer:p,updateAtmosphere:(v,y,S=0)=>{const b=Number.isFinite(y)?Math.max(0,Math.min(1,y)):0,P=Number.isFinite(S)?S:0;if(v===g&&Math.abs(b-h)<1e-4&&Math.abs(P-m)<.001)return;v!==g&&(f=-1,g=v),h=b,m=P;const A=Lp(b,Ss),T=ra(b),E=va(b),_=E?E.localT:0,D=A+T*.012,F=Ss.getHex();v.background instanceof R?F!==f&&v.background.copy(Ss):(a.copy(Ss),v.background=a),v.fog instanceof xa?(F!==f&&v.fog.color.copy(Ss),v.fog.density=D):(r.color.copy(Ss),r.density=D,v.fog=r),i.intensity=2.4+T*1.2,u.intensity=2.25+T*1.15,v.environmentIntensity=1.25+T*.33,l.intensity=1.5+T*.8,zp(b,Er),u.color.copy(Er);const O=b*Math.PI*1.4,k=Math.sin(_*Math.PI*2)*T*1.15,Z=Math.sin(P*.65)*.08,G=5*Math.cos(O*.25)+1.8*Math.sin(O*.5),re=6-Math.sin(O)*.85+Z,U=-4+Math.sin(O*.35)*1.1,ge=Math.cos(k),de=Math.sin(k);i.position.set(G*ge-U*de,re,G*de+U*ge);const $=-6*Math.cos(O*.22)-1.2*Math.sin(O*.45),N=2.5+Math.cos(O*.7)*.75-Z,V=-3.5-Math.cos(O*.3)*.9,W=Math.cos(-k),z=Math.sin(-k);u.position.set($*W-V*z,N,$*z+V*W),f=F},dispose:()=>{t.environment===o&&(t.environment=null);const v=[i,u,l];for(const y of v)t.remove(y),y.dispose();n.dispose(),s.dispose()}}}const Ot=640,lo=960,li=768,Op=1152,q={backdropTop:"#0B0B17",backdropMid:"#131126",backdropBottom:"#090A14",coolMistPearl:"#ECEAF4",silverLavender:"#9D9AB5",smokedAmethyst:"#6E56CF",electricIris:"#9B87F5",softVioletGlow:"#C4B5FD",frameStroke:"rgba(196, 181, 253, 0.38)",hairlineSoft:"rgba(196, 181, 253, 0.26)",gridLine:"rgba(157, 154, 181, 0.22)"},Wp='"Playfair Display", "Cormorant Garamond", Georgia, "Times New Roman", serif',ot='"JetBrains Mono", "SF Mono", "Fira Code", ui-monospace, Menlo, monospace',Up='"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif',I={x:48,y:216,w:544,h:522};function Hp(e,t){const s=e.createLinearGradient(0,0,0,lo);s.addColorStop(0,q.backdropTop),s.addColorStop(.48,q.backdropMid),s.addColorStop(1,q.backdropBottom),e.fillStyle=s,e.fillRect(0,0,Ot,lo);const o=e.createRadialGradient(Ot*.5,lo*.46,24,Ot*.5,lo*.46,360);o.addColorStop(0,"rgba(110, 86, 207, 0.15)"),o.addColorStop(.55,"rgba(24, 20, 44, 0.08)"),o.addColorStop(1,"rgba(7, 7, 13, 0)"),e.fillStyle=o,e.fillRect(0,0,Ot,lo);const n=e.createRadialGradient(Ot*.5,lo*.5,Ot*.28,Ot*.5,lo*.5,lo*.64);n.addColorStop(0,"rgba(7, 7, 13, 0)"),n.addColorStop(1,"rgba(7, 7, 13, 0.52)"),e.fillStyle=n,e.fillRect(0,0,Ot,lo);const a=24,r=Ot-a*2,i=lo-a*2;e.strokeStyle=q.frameStroke,e.lineWidth=1,e.strokeRect(a+.5,a+.5,r-1,i-1);const u=12,l=[[a,a,1,1],[Ot-a,a,-1,1],[a,lo-a,1,-1],[Ot-a,lo-a,-1,-1]];e.strokeStyle="rgba(196, 181, 253, 0.78)",e.lineWidth=1.25;for(const[h,m,f,g]of l)e.beginPath(),e.moveTo(h,m+g*u),e.lineTo(h,m),e.lineTo(h+f*u,m),e.stroke(),e.beginPath(),e.moveTo(h-f*6,m),e.lineTo(h-f*2,m),e.moveTo(h,m-g*6),e.lineTo(h,m-g*2),e.stroke();e.save(),e.font=`600 18px ${ot}`,e.fillStyle=q.softVioletGlow,e.textBaseline="middle",e.textAlign="left",e.fillText(t.index,48,68),e.strokeStyle="rgba(155, 135, 245, 0.55)",e.lineWidth=1,e.beginPath(),e.moveTo(84,68),e.lineTo(132,68),e.stroke(),e.font=`500 11px ${ot}`,e.fillStyle=q.silverLavender,e.textAlign="right",e.fillText(`PLATE // ${t.index}`,Ot-48,68),e.font=`700 36px ${Wp}`,e.fillStyle=q.coolMistPearl,e.textAlign="left",e.textBaseline="alphabetic",e.fillText(t.title,48,128),e.font=`500 13px ${ot}`,e.fillStyle=q.silverLavender,e.fillText(t.subtitle,49,162),e.strokeStyle=q.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(48,192.5),e.lineTo(Ot-48,192.5),e.stroke(),e.strokeStyle=q.electricIris,e.lineWidth=2,e.beginPath(),e.moveTo(48,192.5),e.lineTo(96,192.5),e.stroke(),e.fillStyle="rgba(7, 7, 13, 0.48)",e.fillRect(I.x,I.y,I.w,I.h),e.strokeStyle="rgba(157, 154, 181, 0.26)",e.lineWidth=1,e.strokeRect(I.x+.5,I.y+.5,I.w-1,I.h-1);const d=7;e.strokeStyle="rgba(196, 181, 253, 0.45)";const c=[[I.x,I.y,1,1],[I.x+I.w,I.y,-1,1],[I.x,I.y+I.h,1,-1],[I.x+I.w,I.y+I.h,-1,-1]];for(const[h,m,f,g]of c)e.beginPath(),e.moveTo(h,m+g*d),e.lineTo(h,m),e.lineTo(h+f*d,m),e.stroke();e.strokeStyle=q.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(48,762.5),e.lineTo(Ot-48,762.5),e.stroke(),e.font=`500 11px ${ot}`,e.fillStyle="rgba(157, 154, 181, 0.82)",e.textAlign="left",e.fillText("SYSTEM SPECIFICATION",48,796),e.fillText("ARCHITECTURE",332,796),e.font=`500 13px ${ot}`,e.fillStyle=q.coolMistPearl,e.fillText(t.metaLeft,48,822),e.fillText(t.metaRight,332,822);const p=890;e.strokeStyle="rgba(157, 154, 181, 0.34)",e.lineWidth=1,e.beginPath(),e.moveTo(48,p),e.lineTo(220,p),e.stroke();for(let h=0;h<=8;h++){const m=48+h*21.5,f=h%4===0?6:3;e.beginPath(),e.moveTo(m,p-f),e.lineTo(m,p+1),e.stroke()}e.font=`500 10px ${ot}`,e.fillStyle="rgba(157, 154, 181, 0.75)",e.textAlign="right",e.fillText(t.id.toUpperCase(),Ot-48,p+3),e.restore()}function Vp(e,t,s,o,n,a){const r=Math.min(a,o/2,n/2);e.beginPath(),e.moveTo(t+r,s),e.lineTo(t+o-r,s),e.quadraticCurveTo(t+o,s,t+o,s+r),e.lineTo(t+o,s+n-r),e.quadraticCurveTo(t+o,s+n,t+o-r,s+n),e.lineTo(t+r,s+n),e.quadraticCurveTo(t,s+n,t,s+n-r),e.lineTo(t,s+r),e.quadraticCurveTo(t,s,t+r,s),e.closePath()}function Yp(e){e.save(),e.beginPath(),e.rect(I.x+1,I.y+1,I.w-2,I.h-2),e.clip(),e.strokeStyle=q.gridLine,e.lineWidth=1;for(let c=I.x+48;c<I.x+I.w;c+=48)e.beginPath(),e.moveTo(c+.5,I.y),e.lineTo(c+.5,I.y+I.h),e.stroke();e.font=`500 11px ${ot}`,e.fillStyle=q.silverLavender,e.fillText("VOLUMETRIC B-SCAN STACK // Z = 01..14",I.x+22,I.y+28);const t=14,s=I.x+40,o=I.w-92,n=96;for(let c=0;c<t;c++){const p=c/(t-1),h=(1-p)*24,m=I.y+108+p*168,f=[],g=[];for(let M=0;M<=n;M++){const w=M/n,v=s+h+w*o,y=(w-.41)/.085,S=(w-.62)/.075,b=(w-.27)/.06,P=34*Math.exp(-(y*y)),A=22*Math.exp(-(S*S)),T=12*Math.exp(-(b*b)),E=.35+.65*Math.sin(Math.PI*(.15+.72*p)),_=Math.sin(w*28+c*.9)*1.6,D=m-(P+A+T)*E+_,F=(w-.5)/.14,O=20*Math.exp(-(F*F)),k=m-34+O*(.5+.5*p)+Math.cos(w*18+c)*1.1;f.push([v,D]),g.push([v,k])}e.beginPath(),e.moveTo(f[0][0],f[0][1]);for(let M=1;M<f.length;M++)e.lineTo(f[M][0],f[M][1]);if(e.lineTo(f[f.length-1][0],m+26),e.lineTo(f[0][0],m+26),e.closePath(),e.fillStyle="rgba(11, 11, 23, 0.9)",e.fill(),c%2===0||c===t-1){e.beginPath(),e.moveTo(g[0][0],g[0][1]);for(let M=1;M<g.length;M++)e.lineTo(g[M][0],g[M][1]);e.strokeStyle=c===t-1?"rgba(157, 154, 181, 0.66)":"rgba(157, 154, 181, 0.28)",e.lineWidth=1,e.stroke()}e.beginPath(),e.moveTo(f[0][0],f[0][1]);for(let M=1;M<f.length;M++)e.lineTo(f[M][0],f[M][1]);c===t-1?(e.strokeStyle=q.coolMistPearl,e.lineWidth=2.1):c>=t-5?(e.strokeStyle=q.electricIris,e.lineWidth=1.4):(e.strokeStyle=q.smokedAmethyst,e.lineWidth=1.1),e.stroke()}const a=I.y+306;e.strokeStyle=q.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(I.x+20,a),e.lineTo(I.x+I.w-20,a),e.stroke(),e.font=`500 11px ${ot}`,e.fillStyle=q.silverLavender,e.fillText("RPE SURFACE",I.x+22,a+24),e.textAlign="right",e.fillStyle=q.softVioletGlow,e.fillText("ILLUSTRATIVE",I.x+I.w-22,a+24),e.textAlign="left";const r=I.x+36,i=a+38,u=I.w-72,l=152;e.fillStyle="rgba(14, 15, 31, 0.72)",e.fillRect(r,i,u,l),e.strokeStyle="rgba(155, 135, 245, 0.36)",e.strokeRect(r+.5,i+.5,u-1,l-1),e.strokeStyle="rgba(157, 154, 181, 0.26)",e.beginPath(),e.moveTo(r+u*.5,i),e.lineTo(r+u*.5,i+l),e.moveTo(r,i+l*.5),e.lineTo(r+u,i+l*.5),e.stroke();const d=[{cx:r+u*.4,cy:i+l*.52,rx:98,ry:56,rings:6,angle:-.18},{cx:r+u*.67,cy:i+l*.46,rx:68,ry:42,rings:5,angle:.22}];for(const c of d){for(let p=c.rings;p>=1;p--){const h=p/c.rings;e.save(),e.translate(c.cx,c.cy),e.rotate(c.angle),e.beginPath();const m=48;for(let f=0;f<=m;f++){const g=f/m*Math.PI*2,M=1+.06*Math.sin(g*3+p)+.04*Math.cos(g*2),w=Math.cos(g)*c.rx*h*M,v=Math.sin(g)*c.ry*h*M;f===0?e.moveTo(w,v):e.lineTo(w,v)}e.closePath(),p===1?(e.fillStyle="rgba(236, 234, 244, 0.16)",e.fill(),e.strokeStyle=q.coolMistPearl,e.lineWidth=1.5):p<=3?(e.strokeStyle=q.electricIris,e.lineWidth=1.2):(e.strokeStyle="rgba(110, 86, 207, 0.78)",e.lineWidth=1),e.stroke(),e.restore()}e.fillStyle=q.coolMistPearl,e.beginPath(),e.arc(c.cx,c.cy,2.5,0,Math.PI*2),e.fill()}e.restore()}function Xp(e){e.save(),e.beginPath(),e.rect(I.x+1,I.y+1,I.w-2,I.h-2),e.clip(),e.fillStyle="rgba(157, 154, 181, 0.25)";for(let y=I.x+28;y<I.x+I.w-16;y+=28)for(let S=I.y+28;S<I.y+I.h-16;S+=28)e.fillRect(y,S,1.5,1.5);e.font=`500 11px ${ot}`,e.fillStyle=q.silverLavender,e.fillText("SERVICE MESH TOPOLOGY // AMQP + REST",I.x+22,I.y+28);const t=(y,S,b,P,A,T,E=!1)=>{e.fillStyle=E?"rgba(24, 20, 44, 0.94)":"rgba(14, 15, 31, 0.94)",Vp(e,y,S,b,P,4),e.fill(),e.strokeStyle=E?q.electricIris:"rgba(196, 181, 253, 0.46)",e.lineWidth=E?1.5:1,e.stroke(),e.fillStyle=E?q.coolMistPearl:q.electricIris,e.beginPath(),e.arc(y+12,S+14,2.5,0,Math.PI*2),e.fill(),e.font=`600 13px ${Up}`,e.fillStyle=q.coolMistPearl,e.textAlign="center",e.fillText(A,y+b/2,S+P*.48),e.font=`500 10px ${ot}`,e.fillStyle=q.silverLavender,e.fillText(T,y+b/2,S+P*.78),e.textAlign="left"},s=(y,S)=>{e.fillStyle=q.coolMistPearl,e.beginPath(),e.arc(y,S,2.5,0,Math.PI*2),e.fill()},o={x:I.x+172,y:I.y+52,w:200,h:56},n=I.y+188,a=114,r=72,i=16,u=I.x+(I.w-(a*4+i*3))/2,l=[{title:"AUTH",sub:"JWT · RBAC",x:u,accent:!1},{title:"DEVICE",sub:"FASTAPI · IOT",x:u+(a+i),accent:!1},{title:"MONITOR",sub:"ALERTS",x:u+(a+i)*2,accent:!1},{title:"CHAT",sub:"PHI-3 LLM",x:u+(a+i)*3,accent:!0}],d=I.y+382,c=216,p=68,h={x:I.x+44,y:d,w:c,h:p},m={x:I.x+I.w-44-c,y:d,w:c,h:p},f=I.y+146,g=o.x+o.w/2,M=o.y+o.h;e.strokeStyle="rgba(196, 181, 253, 0.56)",e.lineWidth=1.1,e.beginPath(),e.moveTo(g,M),e.lineTo(g,f),e.moveTo(l[0].x+a/2,f),e.lineTo(l[3].x+a/2,f);for(const y of l){const S=y.x+a/2;e.moveTo(S,f),e.lineTo(S,n)}e.stroke();const w=I.y+314,v=I.y+340;e.strokeStyle="rgba(155, 135, 245, 0.74)",e.lineWidth=1.2,e.beginPath();for(const y of[1,2,3]){const S=l[y].x+a/2-12;e.moveTo(S,n+r),e.lineTo(S,w)}e.moveTo(h.x+h.w*.45,w),e.lineTo(l[3].x+a/2-12,w),e.moveTo(h.x+h.w*.45,w),e.lineTo(h.x+h.w*.45,h.y),e.stroke(),e.strokeStyle="rgba(157, 154, 181, 0.54)",e.lineWidth=1.1,e.setLineDash([4,3]),e.beginPath();for(const y of[0,1,2]){const S=l[y].x+a/2+14;e.moveTo(S,n+r),e.lineTo(S,v)}e.moveTo(l[0].x+a/2+14,v),e.lineTo(m.x+m.w*.55,v),e.moveTo(m.x+m.w*.55,v),e.lineTo(m.x+m.w*.55,m.y),e.stroke(),e.setLineDash([]),e.strokeStyle="rgba(196, 181, 253, 0.52)",e.lineWidth=1.1,e.beginPath(),e.moveTo(h.x+h.w,h.y+h.h/2),e.lineTo(m.x,m.y+m.h/2),e.stroke(),t(o.x,o.y,o.w,o.h,"TRAEFIK","REVERSE PROXY · JWT",!0),s(g,M);for(const y of l)t(y.x,n,a,r,y.title,y.sub,y.accent),s(y.x+a/2,n);t(h.x,h.y,h.w,h.h,"RABBITMQ","AMQP EVENT BROKER",!0),t(m.x,m.y,m.w,m.h,"POSTGRES","RELATIONAL STORE",!1),s(h.x+h.w*.45,h.y),s(m.x+m.w*.55,m.y),e.font=`500 10px ${ot}`,e.fillStyle=q.softVioletGlow,e.fillText("HTTP ROUTE",g+10,I.y+132),e.fillStyle=q.silverLavender,e.fillText("QUEUE",h.x+12,w-7),e.fillText("SQL",m.x+m.w-40,v-7),e.restore()}function Zp(e){e.save(),e.beginPath(),e.rect(I.x+1,I.y+1,I.w-2,I.h-2),e.clip();const t=I.x+24,s=I.y+44,o=I.w-48,n=166;e.font=`500 11px ${ot}`,e.fillStyle=q.silverLavender,e.fillText("CARDIAC TELEMETRY // ECG + SPO2",t,I.y+28),e.textAlign="right",e.fillStyle=q.softVioletGlow,e.fillText("ILLUSTRATIVE",t+o,I.y+28),e.textAlign="left",e.fillStyle="rgba(11, 11, 23, 0.72)",e.fillRect(t,s,o,n),e.strokeStyle="rgba(157, 154, 181, 0.32)",e.lineWidth=1,e.strokeRect(t+.5,s+.5,o-1,n-1),e.strokeStyle=q.gridLine;for(let m=t+36;m<t+o;m+=36)e.beginPath(),e.moveTo(m+.5,s),e.lineTo(m+.5,s+n),e.stroke();for(let m=s+33;m<s+n;m+=33)e.beginPath(),e.moveTo(t,m+.5),e.lineTo(t+o,m+.5),e.stroke();const a=s+72;e.beginPath();const r=260;for(let m=0;m<=r;m++){const f=m/r,g=t+8+f*(o-16),M=f*4.4%1;let w=0;if(M>.12&&M<.22)w=-8*Math.sin((M-.12)/.1*Math.PI);else if(M>=.27&&M<.31)w=10*((M-.27)/.04);else if(M>=.31&&M<.35){const y=(M-.31)/.04;w=10-62*(y<.5?y*2:(1-y)*2)}else if(M>=.35&&M<.4){const y=(M-.35)/.05;w=16*Math.sin(y*Math.PI)}else M>=.5&&M<.68&&(w=-14*Math.sin((M-.5)/.18*Math.PI));const v=a+w;m===0?e.moveTo(g,v):e.lineTo(g,v)}e.strokeStyle="rgba(155, 135, 245, 0.46)",e.lineWidth=4,e.stroke(),e.strokeStyle=q.coolMistPearl,e.lineWidth=1.6,e.stroke();const i=s+132;e.beginPath();for(let m=0;m<=r;m++){const f=m/r,g=t+8+f*(o-16),M=(f*4.4+.85)%1,w=(M-.24)/.11,v=(M-.48)/.14,y=Math.exp(-(w*w))*20+Math.exp(-(v*v))*8,S=i-y;m===0?e.moveTo(g,S):e.lineTo(g,S)}e.strokeStyle=q.electricIris,e.lineWidth=1.35,e.stroke();const u=I.y+236;e.strokeStyle=q.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(t,u),e.lineTo(t+o,u),e.stroke(),e.font=`500 11px ${ot}`,e.fillStyle=q.silverLavender,e.fillText("LIME FEATURE ATTRIBUTION // XGBOOST",t,u+26),e.textAlign="right",e.fillStyle=q.softVioletGlow,e.fillText("ILLUSTRATIVE",t+o,u+26),e.textAlign="left";const l=I.x+336,d=148,c=u+56,p=34;e.strokeStyle="rgba(196, 181, 253, 0.46)",e.beginPath(),e.moveTo(l+.5,u+40),e.lineTo(l+.5,c+p*5+22),e.stroke(),e.font=`500 10px ${ot}`,e.fillStyle="rgba(157, 154, 181, 0.82)",e.textAlign="center",e.fillText("0.00",l,c+p*5+36),e.fillText("-0.5",l-d*.5,c+p*5+36),e.fillText("+0.5",l+d*.5,c+p*5+36),e.textAlign="left",[{label:"MIN O2 SATURATION",weight:.68},{label:"AGE",weight:.34},{label:"RESP. RATE SLOPE",weight:.35},{label:"MAX HEART RATE",weight:-.48},{label:"MEAN TEMPERATURE",weight:-.4},{label:"MEAN SYSTOLIC BP",weight:-.24}].forEach((m,f)=>{const g=c+f*p;e.strokeStyle="rgba(157, 154, 181, 0.19)",e.beginPath(),e.moveTo(t,g+7),e.lineTo(t+o,g+7),e.stroke(),e.font=`500 11px ${ot}`,e.fillStyle=q.coolMistPearl,e.textAlign="left",e.fillText(m.label,t,g+11);const M=Math.abs(m.weight)*d,w=12,v=m.weight>=0?l:l-M;e.fillStyle=m.weight>=0?"rgba(155, 135, 245, 0.36)":"rgba(110, 86, 207, 0.32)",e.fillRect(v,g+1,M,w),e.strokeStyle=m.weight>=0?q.softVioletGlow:q.smokedAmethyst,e.lineWidth=1.2,e.strokeRect(v+.5,g+1.5,M-1,w-1);const y=`${m.weight>=0?"+":""}${m.weight.toFixed(2)}`;e.font=`500 11px ${ot}`,e.fillStyle=m.weight>=0?q.softVioletGlow:q.silverLavender,m.weight>=0?(e.textAlign="left",e.fillText(y,v+M+8,g+11)):(e.textAlign="right",e.fillText(y,v-8,g+11))}),e.restore()}function _n(e,t,s){if(e.children!==null){for(const i of e.children)if(t.x>=i.x&&t.x<=i.x+i.w&&t.y>=i.y&&t.y<=i.y+i.h){_n(i,t,s);return}return}if(e.point===null||e.depth>=s){e.point=t;return}const o=e.w/2,n=e.h/2,a=e.depth+1;e.children=[{x:e.x,y:e.y,w:o,h:n,depth:a,point:null,children:null},{x:e.x+o,y:e.y,w:o,h:n,depth:a,point:null,children:null},{x:e.x,y:e.y+n,w:o,h:n,depth:a,point:null,children:null},{x:e.x+o,y:e.y+n,w:o,h:n,depth:a,point:null,children:null}];const r=e.point;e.point=null,_n(e,r,s),_n(e,t,s)}function $p(e){e.save(),e.beginPath(),e.rect(I.x+1,I.y+1,I.w-2,I.h-2),e.clip(),e.font=`500 11px ${ot}`,e.fillStyle=q.silverLavender,e.fillText("POINT QUADTREE SPATIAL PARTITION",I.x+24,I.y+28),e.textAlign="right",e.fillStyle=q.softVioletGlow,e.fillText("RADIUS SEARCH",I.x+I.w-24,I.y+28),e.textAlign="left";const t=420,s=I.x+(I.w-t)/2,o=I.y+48;e.fillStyle="rgba(11, 11, 23, 0.78)",e.fillRect(s,o,t,t),e.strokeStyle="rgba(196, 181, 253, 0.52)",e.lineWidth=1.2,e.strokeRect(s+.5,o+.5,t-1,t-1);const n=[[.14,.18],[.24,.32],[.39,.21],[.72,.16],[.85,.28],[.64,.34],[.17,.61],[.31,.74],[.19,.84],[.81,.79],[.69,.86],[.88,.62],[.44,.43],[.49,.51],[.54,.47],[.58,.55],[.47,.61],[.61,.46],[.52,.64],[.38,.53],[.66,.59],[.42,.57]],a={x:s,y:o,w:t,h:t,depth:0,point:null,children:null},r=n.map(([h,m])=>({x:s+h*t,y:o+m*t}));for(const h of r)_n(a,h,5);const i=h=>{if(!h.children)return;const m=h.x+h.w/2,f=h.y+h.h/2,g=Math.max(.24,.58-h.depth*.08);e.strokeStyle=`rgba(196, 181, 253, ${g.toFixed(2)})`,e.lineWidth=h.depth===0?1.2:1,e.beginPath(),e.moveTo(m,h.y),e.lineTo(m,h.y+h.h),e.moveTo(h.x,f),e.lineTo(h.x+h.w,f),e.stroke();for(const M of h.children)i(M)};i(a);const u=s+.51*t,l=o+.53*t,d=.175*t,c=e.createRadialGradient(u,l,6,u,l,d);c.addColorStop(0,"rgba(155, 135, 245, 0.22)"),c.addColorStop(1,"rgba(110, 86, 207, 0.05)"),e.fillStyle=c,e.beginPath(),e.arc(u,l,d,0,Math.PI*2),e.fill(),e.strokeStyle=q.softVioletGlow,e.lineWidth=1.4,e.setLineDash([5,4]),e.beginPath(),e.arc(u,l,d,0,Math.PI*2),e.stroke(),e.setLineDash([]);let p=0;for(const h of r)Math.hypot(h.x-u,h.y-l)<=d?(p++,e.strokeStyle="rgba(236, 234, 244, 0.46)",e.lineWidth=1,e.beginPath(),e.moveTo(u,l),e.lineTo(h.x,h.y),e.stroke(),e.strokeStyle=q.electricIris,e.lineWidth=1.3,e.beginPath(),e.arc(h.x,h.y,6,0,Math.PI*2),e.stroke(),e.fillStyle=q.coolMistPearl,e.beginPath(),e.arc(h.x,h.y,3,0,Math.PI*2),e.fill()):(e.fillStyle="rgba(157, 154, 181, 0.78)",e.beginPath(),e.arc(h.x,h.y,3,0,Math.PI*2),e.fill());e.strokeStyle=q.coolMistPearl,e.lineWidth=1.5,e.beginPath(),e.moveTo(u-7,l),e.lineTo(u+7,l),e.moveTo(u,l-7),e.lineTo(u,l+7),e.stroke(),e.font=`500 11px ${ot}`,e.fillStyle=q.softVioletGlow,e.fillText(`POINTS IN RADIUS: ${p}`,s,o+t+28),e.restore()}function jp(e){e.save(),e.beginPath(),e.rect(I.x+1,I.y+1,I.w-2,I.h-2),e.clip(),e.font=`500 11px ${ot}`,e.fillStyle=q.silverLavender,e.fillText("64-BIT SIMD MMX DATAPATH // 4×16-BIT LANES",I.x+22,I.y+28);const t=4,s=104,o=18,n=t*s+(t-1)*o,a=I.x+(I.w-n)/2,r=I.y+48,i=34;e.fillStyle="rgba(14, 15, 31, 0.9)",e.fillRect(a,r,n,i),e.strokeStyle="rgba(196, 181, 253, 0.56)",e.lineWidth=1.2,e.strokeRect(a+.5,r+.5,n-1,i-1);const u=I.y+102;e.fillRect(a,u,n,i),e.strokeRect(a+.5,u+.5,n-1,i-1);const l=["[63:48]","[47:32]","[31:16]","[15:00]"],d=I.y+172,c=44,p=I.y+248;e.fillStyle="rgba(24, 20, 44, 0.94)",e.fillRect(a,p,n,i),e.strokeStyle=q.electricIris,e.lineWidth=1.4,e.strokeRect(a+.5,p+.5,n-1,i-1);for(let A=0;A<t;A++){const T=a+A*(s+o),E=T+s/2;if(A>0){const _=T-o/2;e.strokeStyle="rgba(157, 154, 181, 0.38)",e.lineWidth=1,e.beginPath(),e.moveTo(_,r),e.lineTo(_,r+i),e.moveTo(_,u),e.lineTo(_,u+i),e.moveTo(_,p),e.lineTo(_,p+i),e.stroke()}e.font=`500 10px ${ot}`,e.fillStyle=q.coolMistPearl,e.textAlign="center",e.fillText(`A${3-A} ${l[A]}`,E,r+21),e.fillText(`B${3-A} ${l[A]}`,E,u+21),e.fillStyle=q.softVioletGlow,e.fillText(`OUT${3-A}`,E,p+21),e.strokeStyle="rgba(196, 181, 253, 0.54)",e.lineWidth=1.1,e.beginPath(),e.moveTo(E-18,r+i),e.lineTo(E-18,d),e.moveTo(E+18,u+i),e.lineTo(E+18,d),e.moveTo(E,d+c),e.lineTo(E,p),e.stroke(),e.fillStyle="rgba(14, 15, 31, 0.96)",e.beginPath(),e.moveTo(T+4,d),e.lineTo(T+s-4,d),e.lineTo(T+s-14,d+c),e.lineTo(T+14,d+c),e.closePath(),e.fill(),e.strokeStyle=q.electricIris,e.lineWidth=1.3,e.stroke(),e.font=`600 11px ${ot}`,e.fillStyle=q.coolMistPearl,e.fillText(`ALU ${3-A}`,E,d+20),e.font=`500 9px ${ot}`,e.fillStyle=q.silverLavender,e.fillText("PADDW",E,d+34)}e.textAlign="left";const h=I.y+312;e.strokeStyle=q.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(I.x+22,h),e.lineTo(I.x+I.w-22,h),e.stroke(),e.font=`500 11px ${ot}`,e.fillStyle=q.silverLavender,e.fillText("SYNCHRONOUS TIMING TRACE // 100 MHZ",I.x+22,h+24);const m=I.x+22,f=I.x+114,g=I.w-138,M=6,w=g/M;e.strokeStyle="rgba(157, 154, 181, 0.26)",e.setLineDash([3,3]);for(let A=0;A<=M;A++){const T=f+A*w;e.beginPath(),e.moveTo(T,h+40),e.lineTo(T,h+190),e.stroke()}e.setLineDash([]);const v=h+58;e.font=`500 11px ${ot}`,e.fillStyle=q.silverLavender,e.fillText("CLK",m,v+4),e.strokeStyle=q.silverLavender,e.lineWidth=1.2,e.beginPath();for(let A=0;A<M;A++){const T=f+A*w,E=T+w*.5,_=T+w;A===0&&e.moveTo(T,v+10),e.lineTo(T,v-10),e.lineTo(E,v-10),e.lineTo(E,v+10),e.lineTo(_,v+10)}e.stroke();const y=h+100;e.fillStyle=q.softVioletGlow,e.fillText("SIMD_EN",m,y+4),e.strokeStyle=q.electricIris,e.lineWidth=1.4,e.beginPath(),e.moveTo(f,y+10),e.lineTo(f+w,y+10),e.lineTo(f+w,y-10),e.lineTo(f+w*5,y-10),e.lineTo(f+w*5,y+10),e.lineTo(f+g,y+10),e.stroke();const S=h+142;e.fillStyle=q.silverLavender,e.fillText("VALID",m,S+4),e.strokeStyle=q.softVioletGlow,e.lineWidth=1.3,e.beginPath(),e.moveTo(f,S+10),e.lineTo(f+w*2,S+10),e.lineTo(f+w*2,S-10),e.lineTo(f+w*5.4,S-10),e.lineTo(f+w*5.4,S+10),e.lineTo(f+g,S+10),e.stroke();const b=h+182;e.fillStyle=q.coolMistPearl,e.fillText("DATA64",m,b+4);const P=["IDLE","0x4A10","0x8F2C","0xC4B5","0xECEA","SYNC"];e.strokeStyle=q.coolMistPearl,e.lineWidth=1.25;for(let A=0;A<M;A++){const T=f+A*w,E=T+w,_=5;e.beginPath(),e.moveTo(T,b),e.lineTo(T+_,b-11),e.lineTo(E-_,b-11),e.lineTo(E,b),e.lineTo(E-_,b+11),e.lineTo(T+_,b+11),e.closePath(),e.fillStyle=A>=1&&A<=4?"rgba(155, 135, 245, 0.14)":"rgba(14, 15, 31, 0.6)",e.fill(),e.stroke(),e.font=`500 9px ${ot}`,e.fillStyle=q.coolMistPearl,e.textAlign="center",e.fillText(P[A],(T+E)/2,b+3)}e.textAlign="left",e.restore()}function qp(e){e.save(),e.beginPath(),e.rect(I.x+1,I.y+1,I.w-2,I.h-2),e.clip(),e.font=`500 11px ${ot}`,e.fillStyle=q.silverLavender,e.fillText("PERSPECTIVE TRACK SPLINE // OPENGL 3D",I.x+22,I.y+28);const t=I.y+56,s=I.x+I.w*.5,o=I.y+286;e.strokeStyle="rgba(157, 154, 181, 0.24)",e.lineWidth=1;for(let v=-6;v<=6;v++)e.beginPath(),e.moveTo(s+v*24,t),e.lineTo(s+v*84,o),e.stroke();for(let v=0;v<=6;v++){const y=Math.pow(v/6,1.7),S=t+y*(o-t);e.beginPath(),e.moveTo(I.x+20,S),e.lineTo(I.x+I.w-20,S),e.stroke()}const n=120,a=[],r=[],i=[];for(let v=0;v<=n;v++){const y=v/n*Math.PI*2,S=1+.24*Math.cos(y*2)-.16*Math.sin(y*3)+.1*Math.cos(y*4+.6),b=Math.cos(y)*S*185,P=Math.sin(y)*S*145,A=Math.sin(y*2+.5)*18,T=.01,E=1+.24*Math.cos((y+T)*2)-.16*Math.sin((y+T)*3)+.1*Math.cos((y+T)*4+.6),_=Math.cos(y+T)*E*185-b,D=Math.sin(y+T)*E*145-P,F=Math.hypot(_,D)||1,O=-D/F,k=_/F,Z=(re,U,ge)=>{const N=U*.54-ge*.84,W=390/(U*.84+ge*.54+460);return[s+re*W,I.y+178+N*W*.85]},G=17;i.push(Z(b,A,P)),a.push(Z(b-O*G,A,P-k*G)),r.push(Z(b+O*G,A,P+k*G))}e.strokeStyle="rgba(110, 86, 207, 0.66)",e.lineWidth=1;for(let v=0;v<n;v+=3)e.beginPath(),e.moveTo(a[v][0],a[v][1]),e.lineTo(r[v][0],r[v][1]),e.stroke();const u=(v,y,S,b=!1)=>{e.beginPath(),e.moveTo(v[0][0],v[0][1]);for(let P=1;P<v.length;P++)e.lineTo(v[P][0],v[P][1]);e.strokeStyle=y,e.lineWidth=S,b&&e.setLineDash([4,4]),e.stroke(),e.setLineDash([])};u(r,q.coolMistPearl,1.5),u(a,q.electricIris,1.3),u(i,"rgba(196, 181, 253, 0.56)",1,!0);const l=i[18];e.fillStyle=q.coolMistPearl,e.beginPath(),e.arc(l[0],l[1],3.5,0,Math.PI*2),e.fill(),e.font=`500 10px ${ot}`,e.fillStyle=q.softVioletGlow,e.fillText("T1 APEX",l[0]+8,l[1]-6);const d=I.y+306;e.strokeStyle=q.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(I.x+22,d),e.lineTo(I.x+I.w-22,d),e.stroke(),e.font=`500 11px ${ot}`,e.fillStyle=q.silverLavender,e.fillText("AERODYNAMIC SILHOUETTE PROJECTION GRID",I.x+22,d+24);const c=I.x+30,p=d+38,h=I.w-60,m=152;e.fillStyle="rgba(11, 11, 23, 0.72)",e.fillRect(c,p,h,m),e.strokeStyle="rgba(157, 154, 181, 0.30)",e.strokeRect(c+.5,p+.5,h-1,m-1),e.strokeStyle=q.gridLine;for(let v=c+32;v<c+h;v+=32)e.beginPath(),e.moveTo(v+.5,p),e.lineTo(v+.5,p+m),e.stroke();for(let v=p+25;v<p+m;v+=25)e.beginPath(),e.moveTo(c,v+.5),e.lineTo(c+h,v+.5),e.stroke();const f=p+118,g=c+66;e.strokeStyle=q.coolMistPearl,e.lineWidth=1.6,e.beginPath(),e.moveTo(g+10,f-6),e.lineTo(g+72,f-14),e.lineTo(g+148,f-28),e.lineTo(g+178,f-46),e.lineTo(g+216,f-48),e.lineTo(g+306,f-28),e.lineTo(g+332,f-52),e.lineTo(g+354,f-52),e.lineTo(g+346,f-10),e.lineTo(g+10,f-6),e.stroke();const M=[{cx:g+78,cy:f-18,r:22},{cx:g+294,cy:f-20,r:24}];for(const v of M)e.fillStyle="rgba(11, 11, 23, 0.9)",e.beginPath(),e.arc(v.cx,v.cy,v.r,0,Math.PI*2),e.fill(),e.strokeStyle=q.softVioletGlow,e.lineWidth=1.4,e.stroke(),e.strokeStyle="rgba(157, 154, 181, 0.56)",e.lineWidth=1,e.beginPath(),e.arc(v.cx,v.cy,v.r*.48,0,Math.PI*2),e.stroke();[0,14,28].forEach((v,y)=>{const S=f-34-v;e.strokeStyle=y===0?q.electricIris:"rgba(196, 181, 253, 0.54)",e.lineWidth=y===0?1.3:1,e.beginPath(),e.moveTo(c+14,S+18),e.bezierCurveTo(g+84,S+12,g+178,S-26+v*.25,c+h-14,S-14),e.stroke()}),e.restore()}const Qp=[{id:"oct-3d-drusen",index:"01",title:"OCT 3D DRUSEN",subtitle:"RESUNET · DINOV3 · RPE",metaLeft:"3D VOLUMETRIC SEGMENTATION",metaRight:"MACULAR OCT · RPE LAYER",drawDiagram:Yp},{id:"energy-management-system",index:"02",title:"ENERGY SYSTEM",subtitle:"FASTAPI · RABBITMQ · PHI-3",metaLeft:"DISTRIBUTED MICROSERVICES",metaRight:"TRAEFIK · AMQP · POSTGRES",drawDiagram:Xp},{id:"icu-los-predictor",index:"03",title:"ICU PREDICTOR",subtitle:"MIMIC-III · XGBOOST · LIME",metaLeft:"CLINICAL LOS REGRESSION",metaRight:"MIMIC-III · LIME XAI",drawDiagram:Zp},{id:"ride-sharing-app",index:"04",title:"RIDE SHARING",subtitle:"QUADTREE · SPRING · VAADIN",metaLeft:"SPATIAL PROXIMITY INDEX",metaRight:"SPRING BOOT · VAADIN UI",drawDiagram:$p},{id:"fpga-mmx-embedded",index:"05",title:"SILICON & EMBEDDED",subtitle:"VHDL MMX · MIPS · C++",metaLeft:"64-BIT SIMD VHDL CORE",metaRight:"FPGA · MIPS · C++",drawDiagram:jp},{id:"tropical-grandprix",index:"06",title:"GRAND PRIX 3D",subtitle:"C++ · OPENGL · BLENDER",metaLeft:"REAL-TIME 3D RENDERER",metaRight:"C++ · OPENGL · SHADERS",drawDiagram:qp}],Rr=512/li;function Kp(e){if(e.resolutionScale!==void 0&&Number.isFinite(e.resolutionScale))return Math.max(.5,Math.min(1,e.resolutionScale));if(e.isMobile!==void 0)return e.isMobile?Rr:1;if(typeof window<"u"){const t=window.innerWidth<768,s=typeof navigator<"u"&&navigator.maxTouchPoints>0&&(window.devicePixelRatio||1)<=1.5;if(t||s)return Rr}return 1}function Jp(e=4){return Number.isFinite(e)?Math.max(1,Math.min(4,Math.floor(e))):4}function eu(e,t={}){const s=Kp(t),o=Jp(t.maxAnisotropy),n=document.createElement("canvas");n.width=Math.round(li*s),n.height=Math.round(Op*s);const a=n.getContext("2d");if(!a)throw new Error(`Unable to acquire 2D context for gallery plate "${e.id}"`);const r=n.width/Ot,i=n.height/lo;a.scale(r,i),Hp(a,e),e.drawDiagram(a);const u=new Fs(n);u.colorSpace=Ls,u.anisotropy=o,u.minFilter=ma,u.magFilter=cn,u.needsUpdate=!0;const l=u.dispose.bind(u);return u.dispose=()=>{l(),n.width=0,n.height=0},u}function tu(e={}){const t={};for(const s of Qp)t[s.id]=eu(s,e);return t}function ou(e=4){return Number.isFinite(e)?Math.max(1,Math.min(4,Math.floor(e))):4}function ci(e){let t=e>>>0;return()=>{t=t+1831565813|0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function su(e,t){const s=document.createElement("canvas");s.width=e,s.height=t;const o=s.getContext("2d");if(!o)throw new Error("Unable to acquire 2D canvas context for procedural PBR texture");return{canvas:s,ctx:o}}function Wn(e,t,s,{wrapS:o,wrapT:n,anisotropy:a=4,colorSpace:r=cs}){const i=new ki(e,t,s,Bi,Gr);return i.wrapS=o,i.wrapT=n,i.anisotropy=a,i.colorSpace=r,i.minFilter=ma,i.magFilter=cn,i.generateMipmaps=!0,i.flipY=!1,i.unpackAlignment=4,i.needsUpdate=!0,i}function nu(e,{wrapS:t,wrapT:s,anisotropy:o=4,colorSpace:n=cs}){const a=new Fs(e);a.wrapS=t,a.wrapT=s,a.anisotropy=o,a.colorSpace=n,a.minFilter=ma,a.magFilter=cn,a.generateMipmaps=!0,a.needsUpdate=!0;const r=a.dispose.bind(a);return a.dispose=()=>{r(),e.width=0,e.height=0},a}function Lo(e){return e<=0?0:e>=255?255:e|0}function co(e,t,s){const o=Math.max(0,Math.min(1,(s-e)/(t-e)));return o*o*(3-2*o)}function Fr(e,t,s,o){const n=t-1,a=s*2+1;let r=new Float32Array(e),i=new Float32Array(t);for(let u=0;u<o;u++){for(let d=0;d<t;d++){let c=0;for(let p=-s;p<=s;p++)c+=r[d+p&n];i[d]=c/a}const l=r;r=i,i=l}return r}function au(e){const t=ci(5351169),s=e-1,o=6,n=new Float32Array(o*e),a=new Float32Array(e);for(let p=0;p<o;p++){for(let w=0;w<e;w++)a[w]=t()*2-1;const h=Fr(a,e,9,3),m=p*e,f=t()*Math.PI*2,g=t()*Math.PI*2,M=t()*Math.PI*2;for(let w=0;w<e;w++){const v=2*Math.PI*w/e,y=.45*Math.sin(v*1+f)+.32*Math.sin(v*2+g)+.23*Math.sin(v*4+M);n[m+w]=h[w]*1.15+y*.45}}const r=new Float32Array(e);for(let p=0;p<e;p++)r[p]=t()*2-1;const i=Fr(r,e,4,3),u=new Float32Array(e),l=[{freq:3,amp:.34,phase:.4},{freq:7,amp:.24,phase:1.9},{freq:13,amp:.16,phase:3.1},{freq:21,amp:.11,phase:.8},{freq:31,amp:.07,phase:2.5}];for(let p=0;p<e;p++){const h=2*Math.PI*p/e;let m=0;for(const f of l)m+=f.amp*Math.sin(h*f.freq+f.phase);u[p]=m*.72+i[p]*.85}const d=new Int32Array(o);for(let p=0;p<o;p++)d[p]=(t()*e|0)&s;const c=new Float32Array(e*e);for(let p=0;p<e;p++){const h=p*e,m=2*Math.PI*p/e,f=u[p],g=.5+.5*Math.sin(m*2+.3),M=.5+.5*Math.cos(m*3+1.4),w=.5+.5*Math.sin(m*5+2.6),v=.5+.5*Math.cos(m*8+.9),y=.5+.5*Math.sin(m*11+4.1),S=.5+.5*Math.cos(m*15+2.2),b=1/(g+M+w+v+y+S),P=d[0],A=d[1],T=d[2],E=d[3],_=d[4],D=d[5];for(let F=0;F<e;F++){const O=(g*n[0*e+(F+P&s)]+M*n[1*e+(F+A&s)]+w*n[2*e+(F+T&s)]+v*n[3*e+(F+E&s)]+y*n[4*e+(F+_&s)]+S*n[5*e+(F+D&s)])*b;c[h+F]=f*.68+O*.32}}return c}function ru(e,t,s){const o=new Uint8Array(t*t*4),n=t-1,a=.08,r=.36;for(let i=0;i<t;i++){const u=i*t,l=(i-1&n)*t,d=(i+1&n)*t,c=(t-1-i)*t;for(let p=0;p<t;p++){const h=p-1&n,m=p+1&n,f=(e[u+m]-e[u+h])*a,g=(e[d+p]-e[l+p])*r,M=1/Math.sqrt(f*f+g*g+1),w=-f*M,v=-g*M,y=M,S=(c+p)*4;o[S]=Lo(128+w*127),o[S+1]=Lo(128+v*127),o[S+2]=Lo(128+y*127),o[S+3]=255}}return Wn(o,t,t,{wrapS:Ds,wrapT:Ds,anisotropy:s,colorSpace:cs})}function iu(e,t,s){const n=new Uint8Array(262144),a=t-1,r=.68,i=.32;for(let u=0;u<256;u++){const l=u*2&a,d=l+1&a,c=l*t,p=d*t,m=(.5+.5*Math.sin(2*Math.PI*2*u/256+.8)-.5)*.2,f=(255-u)*256;for(let g=0;g<256;g++){const M=g*2&a,w=M+1&a,v=(e[c+M]+e[c+w]+e[p+M]+e[p+w])*.25,y=Math.max(0,Math.min(1,.5+v*.35+m)),S=Lo((r+y*i)*255),b=(f+g)*4;n[b]=S,n[b+1]=S,n[b+2]=S,n[b+3]=255}}return Wn(n,256,256,{wrapS:Ds,wrapT:Ds,anisotropy:s,colorSpace:cs})}function lu(e=512,t=4){const{canvas:s,ctx:o}=su(e,e),n=ci(12667905);o.fillStyle="rgb(10, 10, 10)",o.fillRect(0,0,e,e),o.strokeStyle="rgb(22, 22, 22)",o.lineWidth=1,o.beginPath();for(let c=0;c<e;c+=32)o.moveTo(c+.5,0),o.lineTo(c+.5,e),o.moveTo(0,c+.5),o.lineTo(e,c+.5);o.stroke();const a=(c,p,h,m,f)=>{for(let g=-e;g<=e;g+=e)if(!(m+g<0||p+g>e))for(let M=-e;M<=e;M+=e)h+M<0||c+M>e||f(M,g)},r=[{x:24,y:24,w:120,h:96,c:16},{x:296,y:40,w:168,h:112,c:20},{x:56,y:280,w:156,h:140,c:18},{x:320,y:312,w:144,h:132,c:16}];o.fillStyle="rgb(30, 30, 30)",o.strokeStyle="rgb(76, 76, 76)",o.lineWidth=1.35;for(const c of r)o.beginPath(),o.moveTo(c.x+c.c,c.y),o.lineTo(c.x+c.w,c.y),o.lineTo(c.x+c.w,c.y+c.h-c.c),o.lineTo(c.x+c.w-c.c,c.y+c.h),o.lineTo(c.x,c.y+c.h),o.lineTo(c.x,c.y+c.c),o.closePath(),o.fill(),o.stroke();const i=(c,p,h,m,f)=>{o.strokeStyle=`rgb(${f}, ${f}, ${f})`,o.lineWidth=m,o.lineJoin="miter",o.lineCap="square";let g=1/0,M=1/0,w=-1/0,v=-1/0;for(let b=0;b<c.length;b++){const[P,A]=c[b];P<g&&(g=P),A<M&&(M=A),P>w&&(w=P),A>v&&(v=A)}const y=(p-1)*h/2,S=(b,P)=>{a(b-4,P-4,b+4,P+4,(A,T)=>{o.fillStyle="rgb(236, 236, 236)",o.beginPath(),o.arc(b+A,P+T,3.6,0,Math.PI*2),o.fill(),o.fillStyle="rgb(6, 6, 6)",o.beginPath(),o.arc(b+A,P+T,1.5,0,Math.PI*2),o.fill()})};for(let b=0;b<p;b++){const P=b*h-y,A=m;a(g+P-A,M+P-A,w+P+A,v+P+A,(F,O)=>{o.beginPath();for(let k=0;k<c.length;k++){const[Z,G]=c[k],re=Z+P+F,U=G+P+O;k===0?o.moveTo(re,U):o.lineTo(re,U)}o.stroke()});const[T,E]=c[0],[_,D]=c[c.length-1];S(T+P,E+P),S(_+P,D+P)}};i([[48,80],[160,80],[208,128],[208,240],[256,288],[384,288]],5,6,2.1,224),i([[80,448],[80,336],[128,288],[128,192],[176,144],[304,144]],4,5.5,1.8,198),i([[368,48],[368,144],[416,192],[416,368],[368,416],[240,416]],4,5.5,1.75,206),i([[16,208],[96,208],[128,240],[128,256],[288,256],[336,208],[480,208]],3,5,1.5,178),i([[240,-32],[240,48],[272,80],[272,176]],3,5,1.4,172),i([[-32,384],[48,384],[80,352],[192,352],[224,384],[224,480]],3,5,1.4,172);const u=(c,p,h,m)=>{o.fillStyle="rgb(36, 36, 36)",o.fillRect(c-h,p-h,h*2,h*2),o.strokeStyle="rgb(118, 118, 118)",o.lineWidth=1.3,o.strokeRect(c-h,p-h,h*2,h*2);const f=h*.48;o.fillStyle="rgb(190, 190, 190)",o.fillRect(c-f,p-f,f*2,f*2),o.fillStyle="rgb(242, 242, 242)";const g=h*1.44,M=g/Math.max(1,m-1);for(let w=0;w<m;w++){const v=-g/2+w*M;o.fillRect(c+v-2.2,p-h-6,4.4,8),o.fillRect(c+v-2.2,p+h-2,4.4,8),o.fillRect(c-h-6,p+v-2.2,8,4.4),o.fillRect(c+h-2,p+v-2.2,8,4.4)}};u(104,80,26,6),u(384,384,30,7);const l=336,d=96;o.strokeStyle="rgb(94, 94, 94)",o.lineWidth=1.1,o.strokeRect(l-10,d-10,84,84);for(let c=0;c<6;c++)for(let p=0;p<6;p++){const h=l+p*12.5,m=d+c*12.5;o.fillStyle=(p+c)%3===0?"rgb(236, 236, 236)":"rgb(190, 190, 190)",o.beginPath(),o.arc(h,m,2.4,0,Math.PI*2),o.fill()}for(let c=0;c<42;c++){const p=16+(n()*30|0)*16,h=16+(n()*30|0)*16,m=2.8+n()*1.3;o.fillStyle="rgb(220, 220, 220)",o.beginPath(),o.arc(p,h,m,0,Math.PI*2),o.fill(),o.fillStyle="rgb(6, 6, 6)",o.beginPath(),o.arc(p,h,m*.42,0,Math.PI*2),o.fill()}return nu(s,{wrapS:Ds,wrapT:Ds,anisotropy:t,colorSpace:cs})}function cu(e=512,t=256,s=4){const o=new Uint8Array(e*t*4);let n=2654435769;const a=()=>(n^=n<<13,n^=n>>>17,n^=n<<5,(n>>>0&65535)/65535),r=64,i=32,u=new Float32Array(r*i);for(let x=0;x<u.length;x++)u[x]=a();const l=(x,se)=>{const Re=(x%r+r)%r,ze=(se%i+i)%i,me=Re|0,K=ze|0,Oe=(me+1)%r,B=(K+1)%i,Me=Re-me,ye=ze-K,Ae=Me*Me*(3-2*Me),We=ye*ye*(3-2*ye),nt=K*r,Ie=B*r,ee=u[nt+me],ie=u[nt+Oe],we=u[Ie+me],De=u[Ie+Oe],ae=ee+(ie-ee)*Ae,Fe=we+(De-we)*Ae;return ae+(Fe-ae)*We},d=(x,se)=>l(x*.055,se*.085)*.52+l(x*.13+17.3,se*.19+9.1)*.3+l(x*.29+41.7,se*.39+23.4)*.18,c=new Float32Array(e),p=new Float32Array(e),h=new Float32Array(e),m=new Float32Array(e),f=new Float32Array(e),g=new Float32Array(e),M=new Float32Array(e),w=new Float32Array(e),v=new Float32Array(e),y=new Float32Array(e),S=new Float32Array(e),b=new Float32Array(e),P=new Float32Array(e),A=new Float32Array(e),T=new Float32Array(e),E=new Float32Array(t);let _=1;for(let x=0;x<e;x++){const se=.9+.2*a();_=_*.55+se*.45,A[x]=_}const D=1/(e-1);for(let x=0;x<e;x++){const se=x*D,Re=se-.5,ze=Re*Re;T[x]=co(.015,.11,se)*(1-co(.89,.985,se));const me=-64*ze,K=Math.exp(-ze/.0085),Oe=22*K,B=Math.abs(Re)-.16,Me=Math.exp(-(B*B)/.016),ye=1.6*Math.sin(se*Math.PI*5+.5)+.9*Math.sin(se*Math.PI*11+1.9)+(l(x*.09,2.4)-.5)*2.1,Ae=se-.355,We=se-.445,nt=se-.518,Ie=se-.625,ee=se-.265,ie=9.5*Math.exp(-(Ae*Ae)/85e-5),we=16.5*Math.exp(-(We*We)/.0022),De=20.5*Math.exp(-(nt*nt)/.0014),ae=12*Math.exp(-(Ie*Ie)/.0013),Fe=4*Math.exp(-(ee*ee)/75e-5),Ve=(l(x*.08+5.1,14.2)-.5)*1.9,Le=Math.min(28,ie+we+De+ae+Fe),Tt=72+me+Oe+ye,xt=(10.5+4*Math.exp(-((se-.13)*(se-.13))/.055))*(1-.78*K),It=(14.5+4.5*Me)*(1-.74*K),Ne=(11.5+2.5*Me)*(1-.68*K),be=(9.5+1.5*Me)*(1-.6*K),ke=6.5*(1-.35*K);c[x]=Tt,p[x]=c[x]+xt,h[x]=p[x]+It*.82,m[x]=h[x]+Ne*.85,f[x]=m[x]+be+ke*.45-Le*.16,y[x]=Math.max(.2,1-.76*K),S[x]=Math.max(.24,1-.66*K);const mt=174-10*ze+.85*Math.sin(se*Math.PI*4+.3)+(l(x*.06,22.8)-.5)*1.4;v[x]=mt,w[x]=mt-2.6-Le+Ve*(.45+.55*Math.min(1,Le/10)),M[x]=w[x]-(8.8-1.5*Math.min(1,Le/24))+Ve*.25,g[x]=M[x]-5.2,b[x]=Le>1.2?Math.min(1,Le/14):0}for(let x=1;x<e-1;x++)P[x]=Math.min(1,Math.abs(w[x+1]-w[x-1])*.42);for(let x=0;x<t;x++)E[x]=co(8,30,x)*(1-co(t-30,t-4,x));const F=18,O=16,k=F+O,Z=new Float32Array(k),G=new Float32Array(k),re=new Float32Array(k),U=new Float32Array(k),ge=new Float32Array(k),de=new Float32Array(k),$=new Float32Array(k),N=new Float32Array(k),V=new Float32Array(k);for(let x=0;x<k;x++){const se=x>=F,Re=se?x-F:x,ze=se?O:F,me=(a()-.5)*.65,K=28+(Re+.5+me)/ze*(e-56),Oe=Math.max(0,Math.min(e-1,Math.round(K))),B=v[Oe],Me=se?13+a()*14:6.5+a()*6.5,ye=se?6.5+a()*6:3.4+a()*3,Ae=se?B+26+a()*20:B+9.5+a()*11;Z[x]=K,G[x]=Ae,re[x]=1/(Me*Me),U[x]=1/(ye*ye),$[x]=K-Me*1.25,N[x]=K+Me*1.25,ge[x]=Ae-ye*1.25,de[x]=Ae+ye*1.25,V[x]=se?.85+a()*.14:.72+a()*.2}const W=1/(1.8*1.8),z=11*(1.8*1.8),Y=1/(5.2*5.2),Q=11*(5.2*5.2),oe=1/(5.8*5.8),ce=11*(5.8*5.8),te=1/(4.8*4.8),X=11*(4.8*4.8),j=1/(3.8*3.8),pe=11*(3.8*3.8),Pe=1/(2.8*2.8),xe=11*(2.8*2.8),Ye=1/(1.45*1.45),Xe=11*(1.45*1.45),Ge=1/(1.65*1.65),st=11*(1.65*1.65),Ce=1/9,Ze=99,Te=1/(1.5*1.5),$e=11*(1.5*1.5),St=1/42;for(let x=0;x<t;x++){const se=E[x],Re=.92+.08*Math.sin(x*1.65+.4),ze=(t-1-x)*e,me=[];for(let B=0;B<k;B++)x>=ge[B]&&x<=de[B]&&me.push(B);const K=me.length;let Oe=1;for(let B=0;B<e;B++){const Me=se*T[B],ye=(ze+B)*4;if(Me<=.002){o[ye]=14,o[ye+1]=16,o[ye+2]=24,o[ye+3]=0;continue}const Ae=c[B],We=p[B],nt=h[B],Ie=m[B],ee=f[B],ie=g[B],we=M[B],De=w[B],ae=v[B],Fe=x-Ae,Ve=x-We,Le=x-nt,Tt=x-Ie,xt=x-ee,It=x-ie,Ne=x-we,be=x-De,ke=x-ae,mt=Fe*Fe,Qe=Ve*Ve,ft=Le*Le,vt=Tt*Tt,Bt=xt*xt,Ht=It*It,Ue=Ne*Ne,ue=be*be,ut=ke*ke,Pt=mt<z?Math.exp(-mt*W):0,gt=mt<Q?Math.exp(-((Fe-2.4)*(Fe-2.4))*Y)*y[B]:0,L=Qe<ce?Math.exp(-Qe*oe)*S[B]:0,Se=ft<X?Math.exp(-ft*te):0,je=vt<pe?Math.exp(-vt*j):0,ct=Bt<xe?Math.exp(-Bt*Pe):0,Mt=Ht<Xe?Math.exp(-Ht*Ye):0,Qt=Ue<st?Math.exp(-Ue*Ge):0,Lt=ue<Ze?Math.exp(-ue*Ce):0,uo=ut<$e?Math.exp(-ut*Te):0;let Ke=.5;x>Ae-3&&x<246&&(Ke=d(B,x));const Nt=.74+.26*(Math.sin(Fe*1.85+Ke*2.2)*Re),at=b[B];let Kt=0;at>0&&x>De&&x<ae&&(Kt=co(De+.5,De+4,x)*(1-co(ae-2,ae+.2,x))*at*(.28+.42*Ke));let Jt=0;x>Ae-2&&x<ee+4&&(Jt=co(Ae-1,Ae+4,x)*(1-co(ee-.5,ee+4,x)));let zt=0;x>ee-1&&x<ie+2&&(zt=co(ee,ee+5,x)*(1-co(ie-3.5,ie+1.5,x)));const eo=1-.44*je;let Rt=0,So=0;if(x>ae-.5){const ve=x-ae,Je=Math.exp(-ve*St),so=1-co(208,248,x),To=Math.exp(-ve*.22)*.35,mo=.22+.92*Ke;let fo=0;for(let Ko=0;Ko<K;Ko++){const No=me[Ko];if(B<$[No]||B>N[No])continue;const hn=B-Z[No],dn=x-G[No],mn=hn*hn*re[No]+dn*dn*U[No];if(mn<1.38){const Hn=(Ke-.5)*.36,Vn=Math.sqrt(Math.max(0,mn))+Hn,fn=(1-co(.24,.96,Vn))*V[No];fn>fo&&(fo=fn)}}const Ws=1-.28*at-.22*P[B],Un=1-fo*.88;Rt=Je*so*(To+mo*.62)*Un*Ws,So=Je*so*fo}const _t=a(),bo=a(),Gs=a(),Ho=.58+.86*(_t*bo*.42+Gs*.58),Qo=(Oe*.3+Ho*.7)*A[B];Oe=Ho;const Os=Pt*.92+Qt*1.18+Lt*1.12+Mt*.4+uo*.5,ne=Math.min(1,Os*Qo),_e=(gt*.78*Nt+L*.36*eo+Se*.58*Nt+ct*.62+Jt*(.28+.16*Ke)*eo)*(1-zt*.88),rt=zt*(.048+.042*Ke)*Ho,Gt=Math.min(1,(_e+rt)*Qo),yt=Math.min(1,Kt*Qo),oo=Math.min(1,Rt*(.78+.44*Ho)),Ft=Math.min(1,Math.max(ne*.98,Gt*.8+oo*.64+yt*.38));let it=14,At=16,ht=24;if(Ft<.36){const ve=Ft/.36;it=14+ve*76,At=16+ve*79,ht=24+ve*90}else if(Ft<.72){const ve=(Ft-.36)/.36;it=90+ve*94,At=95+ve*91,ht=114+ve*86}else{const ve=(Ft-.72)/.28;it=184+ve*52,At=186+ve*48,ht=200+ve*44}const Dt=Math.min(.18,Lt*.16);if(Dt>.002&&(it=it*(1-Dt)+128*Dt,At=At*(1-Dt)+98*Dt,ht=ht*(1-Dt)+216*Dt),yt>.01){const ve=Math.min(.55,yt*.75);it=it*(1-ve)+46*ve,At=At*(1-ve)+37*ve,ht=ht*(1-ve)+74*ve}if(So>.02){const ve=1-Math.min(.9,So*.9);it*=ve,At*=ve,ht*=ve}const ho=Math.min(1,ne*.96+Gt*.74+oo*.68+yt*.54+zt*.16);o[ye]=Lo(it),o[ye+1]=Lo(At),o[ye+2]=Lo(ht),o[ye+3]=Lo(ho*Me*255)}}return Wn(o,e,t,{wrapS:_s,wrapT:_s,anisotropy:s,colorSpace:Ls})}function pu(e=64){const t=new Uint8Array(e*e*4),s=(e-1)/2,o=1/(e*.48),n=o*o;for(let a=0;a<e;a++){const r=a-s,i=r*r,u=a*e;for(let l=0;l<e;l++){const d=l-s,c=(d*d+i)*n;let p=0;if(c<1){const m=Math.sqrt(c),f=Math.exp(-c*18),g=Math.pow(1-m,2.4)*.65,M=1-co(.84,1,m);p=Math.min(1,(f+g)*M)}const h=(u+l)*4;t[h]=255,t[h+1]=255,t[h+2]=255,t[h+3]=Lo(p*255)}}return Wn(t,e,e,{wrapS:_s,wrapT:_s,anisotropy:1,colorSpace:Ls})}function uu(e=4){const t=ou(e),s=512,o=au(s);return{brushedNormal:ru(o,s,t),brushedRoughness:iu(o,s,t),circuitBump:lu(512,t),octSlice:cu(512,256,t),particle:pu(64)}}function hu(e=4){return Number.isFinite(e)?Math.max(1,Math.min(4,Math.floor(e))):4}function du(e,t){e.initTexture(t.brushedNormal),e.initTexture(t.brushedRoughness),e.initTexture(t.circuitBump),e.initTexture(t.octSlice),e.initTexture(t.particle);for(const s of Object.values(t.panelTextures))e.initTexture(s)}function mu(e=4,t={}){const s=hu(e),o=uu(s),n={maxAnisotropy:s,isMobile:t.isMobile,resolutionScale:t.resolutionScale},a=tu(n),r={...o,panelTextures:a,dispose(){o.brushedNormal.dispose(),o.brushedRoughness.dispose(),o.circuitBump.dispose(),o.octSlice.dispose(),o.particle.dispose();for(const i of Object.values(a))i.dispose()}};return t.renderer&&du(t.renderer,r),r}const Rn=45,fu=38,bs=.032,aa=22;function an(e){return e<0?0:e>1?1:e}function Ts(e,t,s){const o=t-e;if(o===0)return s>=t?1:0;const n=an((s-e)/o);return n*n*(3-2*n)}function ha(e,t,s){const o=t-e;if(o===0)return s>=t?1:0;const n=an((s-e)/o);return n*n*n*(n*(n*6-15)+10)}function et(e,t,s){return e+(t-e)*s}function Nr(e,t,s,o){o.x=et(e.x,t.x,s),o.y=et(e.y,t.y,s),o.z=et(e.z,t.z,s),o.lookX=et(e.lookX,t.lookX,s),o.lookY=et(e.lookY,t.lookY,s),o.lookZ=et(e.lookZ,t.lookZ,s)}function Fn(e,t,s,o,n){switch(e){case 0:{const a=ha(.06,.21,t);o?(n.x=0,n.y=et(.15,.28,a)+Math.sin(s*.45)*.02,n.z=et(6.4,7.1,a)):(n.x=et(0,.2,a),n.y=et(.12,.22,a)+Math.sin(s*.45)*.025,n.z=et(6.85,7.45,a)),n.lookX=0,n.lookY=o?.08:.04,n.lookZ=0;return}case 1:{const a=Ts(Wt[0],Wt[1],t);n.x=0,n.y=.05,n.z=o?et(8.4,8.1,a):et(7.25,7.05,a),n.lookX=0,n.lookY=o?.05:0,n.lookZ=0;return}case 2:{const a=Ts(Wt[1],Wt[2],t);n.x=o?et(-.18,.18,a):et(-.42,.42,a),n.y=o?et(1.22,1.8,a):et(.92,1.68,a),n.z=o?et(6.8,6.3,a):et(5.95,5.45,a),n.lookX=o?0:.12,n.lookY=o?-.1:.06,n.lookZ=0;return}case 3:{const a=Ts(Wt[2],Wt[3],t);n.x=o?et(.24,-.18,a):0,n.y=o?2.1:2.18,n.z=o?9.5:7.35,n.lookX=o?0:-.52,n.lookY=o?-.4:-.2,n.lookZ=0;return}case 4:{const a=Ts(Wt[3],Wt[4],t);n.x=0,n.y=o?2.4:2.3,n.z=o?7.2:et(6.5,6.2,a),n.lookX=o?0:.14,n.lookY=o?.12:.02,n.lookZ=0;return}case 5:{const a=Ts(Wt[4],Wt[5],t),r=Math.sin((1-a)*Math.PI*.5)*.45;n.x=r,n.y=et(-.12,.22,a),n.z=o?et(8.4,8.8,a):et(7.1,7.6,a),n.lookX=0,n.lookY=o?-.3:-.26,n.lookZ=0;return}default:{const a=Ts(Wt[5],1,t);n.x=0,n.y=o?1.55:et(1.05,.62,a),n.z=o?7.5:et(6,5.4,a),n.lookX=0,n.lookY=o?-.35:-.02,n.lookZ=0;return}}}function ro(){return new Promise(e=>{if(typeof document<"u"&&document.hidden){window.setTimeout(e,0);return}window.requestAnimationFrame(()=>e())})}class Su{constructor(t,s={}){le(this,"canvas");le(this,"callbacks");le(this,"scene",new zr);le(this,"camera",new Li(42,1,.1,80));le(this,"raycaster",new zi);le(this,"pointerNdc",new C);le(this,"hitScratch",[]);le(this,"pointer",{x:0,y:0,smoothX:0,smoothY:0,active:!1});le(this,"renderer",null);le(this,"renderTarget",null);le(this,"composer",null);le(this,"renderPass",null);le(this,"bloomPass",null);le(this,"transitionPostPass",null);le(this,"outputPass",null);le(this,"studioRig",null);le(this,"textures",null);le(this,"assemblies",[]);le(this,"sceneAssemblies",[]);le(this,"bridgeAssembly",null);le(this,"onlyChudsAssembly",null);le(this,"galleryAssembly",null);le(this,"capturedIsMobile",null);le(this,"interactiveMeshes",[]);le(this,"progress",0);le(this,"targetProgress",0);le(this,"progressVelocity",0);le(this,"scrollVelocity",0);le(this,"lastReportedProgress",-1);le(this,"lastReportedVelocity",-1);le(this,"elapsedTime",0);le(this,"lastTimestamp",0);le(this,"rafId",0);le(this,"paused",!1);le(this,"disposed",!1);le(this,"initialized",!1);le(this,"renderNeeded",!0);le(this,"isMobile",!1);le(this,"viewportWidth",0);le(this,"viewportHeight",0);le(this,"currentDpr",0);le(this,"canvasRect",null);le(this,"bloomEnabled",!0);le(this,"qualityTier",0);le(this,"currentFps",60);le(this,"frameDeltaRing",new Float64Array(Rn));le(this,"frameRingIndex",0);le(this,"frameRingCount",0);le(this,"frameDeltaSum",0);le(this,"hoverRaycastPending",!1);le(this,"pointerHoveredIndex",-1);le(this,"pointerHoveredProjectId",null);le(this,"uiHoveredIndex",-1);le(this,"onlyChudsHoveredIndex",-1);le(this,"currentPose",{x:0,y:.12,z:6.85,lookX:0,lookY:.04,lookZ:0});le(this,"blendPoseScratch",{x:0,y:.12,z:6.85,lookX:0,lookY:.04,lookZ:0});le(this,"cameraLookCurrent",new J(0,0,0));le(this,"handlePointerLeave",()=>{this.hoverRaycastPending=!1,this.clearPointerHover()});le(this,"handleCanvasClick",t=>{var o,n;if(this.disposed||!this.galleryAssembly||this.progress<vn||this.progress>gn)return;const s=this.pickGalleryPanelAtClient(t.clientX,t.clientY);s&&((n=(o=this.callbacks).onPanelSelect)==null||n.call(o,s.projectId))});this.canvas=t,this.callbacks=s,this.isMobile=typeof window<"u"&&window.innerWidth<768,this.camera.position.set(0,this.isMobile?.15:.12,this.isMobile?6.4:6.85),this.camera.lookAt(0,0,0)}async init(){var P,A,T,E,_,D,F,O,k,Z;if(this.initialized||this.disposed)return;const t=Math.max(1,this.canvas.clientWidth||window.innerWidth),s=Math.max(1,this.canvas.clientHeight||window.innerHeight);this.isMobile=window.innerWidth<768;const o=this.computeTargetDpr();_r.enabled=!0;const n=new Gi({canvas:this.canvas,antialias:!1,powerPreference:"high-performance",alpha:!1});if(n.debug.checkShaderErrors=!1,n.outputColorSpace=Ls,n.toneMapping=Dr,n.toneMappingExposure=1.12,n.setPixelRatio(o),n.setSize(t,s,!1),n.shadowMap.enabled=!1,this.renderer=n,(A=(P=this.callbacks).onLoadProgress)==null||A.call(P,15,"Renderer"),await ro(),this.disposed||(this.studioRig=Gp(n,this.scene),(E=(T=this.callbacks).onLoadProgress)==null||E.call(T,40,"Studio PMREM"),await ro(),this.disposed)||(this.textures=mu(),(D=(_=this.callbacks).onLoadProgress)==null||D.call(_,65,"Procedural PBR & Gallery Plates"),await ro(),this.disposed))return;const a=n0(this.textures);if(await ro(),this.disposed)return;const r=gl(this.textures);if(await ro(),this.disposed)return;const i=yc(this.textures);if(await ro(),this.disposed)return;const u=$c(this.textures);if(await ro(),this.disposed)return;const l=Nc(this.textures);if(await ro(),this.disposed)return;const d=zl(this.textures);if(await ro(),this.disposed)return;const c=Yl(this.textures);if(await ro(),this.disposed)return;const p=Ip(this.textures);this.onlyChudsAssembly=l,this.galleryAssembly=d,this.interactiveMeshes=d.getInteractiveMeshes(),this.sceneAssemblies=[a,r,i,u,l,d,c],this.bridgeAssembly=p,this.assemblies=[a,r,i,u,l,d,c,p];for(let G=0;G<this.assemblies.length;G++)this.scene.add(this.assemblies[G].group);const h=Math.max(1,Math.floor(t*o)),m=Math.max(1,Math.floor(s*o));let f;try{const G=n.getContext(),re=n.capabilities.isWebGL2?n.extensions.has("EXT_color_buffer_float"):n.extensions.has("EXT_color_buffer_half_float"),U=n.capabilities.isWebGL2&&Number(G.getParameter(G.MAX_SAMPLES))||0,ge=re?tn:Gr,de=n.capabilities.isWebGL2&&!this.isMobile&&re?Math.min(o>=1.5?2:4,U):0,$=new en(h,m,{type:ge,samples:de});f=new Ra(n,$),this.renderTarget=$}catch{this.renderTarget=null,f=new Ra(n)}const g=new Zi(this.scene,this.camera),M=Math.max(1,Math.floor(h*.5)),w=Math.max(1,Math.floor(m*.5)),v=new ks(new C(M,w),.24,.42,.88),y=v.setSize.bind(v);v.setSize=(G,re)=>{const U=Math.max(1,Math.floor(G*.5)),ge=Math.max(1,Math.floor(re*.5));v.resolution.set(U,ge),y(U,ge)};const S=Np(),b=new Xi;if(f.addPass(g),f.addPass(v),f.addPass(S),f.addPass(b),this.composer=f,this.renderPass=g,this.bloomPass=v,this.transitionPostPass=S,this.outputPass=b,this.canvas.addEventListener("pointerleave",this.handlePointerLeave),this.canvas.addEventListener("click",this.handleCanvasClick),(O=(F=this.callbacks).onLoadProgress)==null||O.call(F,85,"3D Assemblies"),await ro(),!this.disposed&&(this.resize(),p.captureKeyframes(this.sceneAssemblies,this.isMobile),this.capturedIsMobile=this.isMobile,await this.prewarmTexturesAndShaders(n),!this.disposed)){this.updateCamera(this.progress,this.isMobile),this.studioRig.updateAtmosphere(this.scene,this.progress,this.elapsedTime);for(let G=0;G<this.assemblies.length;G++)this.assemblies[G].update(this.progress,0,this.pointer,this.isMobile);this.renderNeeded=!0,this.renderFrame(),this.initialized=!0,(Z=(k=this.callbacks).onLoadProgress)==null||Z.call(k,100,"Ready"),this.paused||this.startLoop()}}setProgress(t){this.setTargetProgress(t,!0)}setTargetProgress(t,s=!1){var n,a;const o=an(Number.isFinite(t)?t:0);if(this.targetProgress=o,s){const r=this.progress;this.progress=o,this.progressVelocity=0,this.scrollVelocity=0,this.renderNeeded=!0,this.syncHoverWindows(r,o),this.lastReportedProgress=this.progress,this.lastReportedVelocity=0,(a=(n=this.callbacks).onProgressUpdate)==null||a.call(n,this.progress,0);return}(Math.abs(o-this.progress)>1e-5||Math.abs(this.progressVelocity)>1e-4)&&(this.renderNeeded=!0)}setPointer(t,s,o){const n=Number.isFinite(t)?Math.max(-1,Math.min(1,t)):0,a=Number.isFinite(s)?Math.max(-1,Math.min(1,s)):0,r=n!==this.pointer.x||a!==this.pointer.y||o!==this.pointer.active;if(this.pointer.x=n,this.pointer.y=a,this.pointer.active=o,r&&(this.renderNeeded=!0),!o){this.hoverRaycastPending=!1,this.clearPointerHover();return}r&&this.progress>=vn&&this.progress<=gn&&(this.hoverRaycastPending=!0)}setHoveredPanelFromUI(t){if(this.uiHoveredIndex=t,this.renderNeeded=!0,!this.galleryAssembly)return;const s=t>=0?t:this.pointerHoveredIndex;this.galleryAssembly.setHoveredIndex(s)}setHoveredOnlyChudsNode(t){this.onlyChudsHoveredIndex=t,this.renderNeeded=!0,this.onlyChudsAssembly&&this.onlyChudsAssembly.setHoveredNode(t)}resize(){if(this.disposed||!this.renderer)return;const t=Math.max(1,this.canvas.clientWidth||window.innerWidth),s=Math.max(1,this.canvas.clientHeight||window.innerHeight);this.isMobile=window.innerWidth<768;const o=this.computeTargetDpr();if(this.canvasRect=this.canvas.getBoundingClientRect(),!(t===this.viewportWidth&&s===this.viewportHeight&&o===this.currentDpr)){if(this.viewportWidth=t,this.viewportHeight=s,this.currentDpr=o,this.camera.aspect=t/s,this.camera.fov=this.isMobile?48:42,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(o),this.renderer.setSize(t,s,!1),this.composer&&(this.composer.setPixelRatio(o),this.composer.setSize(t,s)),this.initialized&&this.bridgeAssembly&&this.capturedIsMobile!==this.isMobile){this.bridgeAssembly.captureKeyframes(this.sceneAssemblies,this.isMobile);for(let n=0;n<this.assemblies.length;n++)this.assemblies[n].update(this.progress,this.elapsedTime,this.pointer,this.isMobile);this.capturedIsMobile=this.isMobile}this.renderNeeded=!0}}setPaused(t){var s,o;if(this.paused=t,t){this.rafId!==0&&(window.cancelAnimationFrame(this.rafId),this.rafId=0);const n=this.progress,a=this.progress!==this.targetProgress||this.progressVelocity!==0||this.scrollVelocity!==0;this.progress=this.targetProgress,this.progressVelocity=0,this.scrollVelocity=0,a&&(this.syncHoverWindows(n,this.progress),this.renderNeeded=!0,(Math.abs(this.progress-this.lastReportedProgress)>1e-6||Math.abs(this.scrollVelocity-this.lastReportedVelocity)>1e-4)&&(this.lastReportedProgress=this.progress,this.lastReportedVelocity=0,(o=(s=this.callbacks).onProgressUpdate)==null||o.call(s,this.progress,0)));return}this.initialized&&!this.disposed&&this.rafId===0&&(this.lastTimestamp=performance.now(),this.renderNeeded=!0,this.startLoop())}getFPS(){return this.currentFps}dispose(){var t,s,o,n,a,r,i,u,l;if(!this.disposed){this.disposed=!0,this.rafId!==0&&(window.cancelAnimationFrame(this.rafId),this.rafId=0),this.canvas.removeEventListener("pointerleave",this.handlePointerLeave),this.canvas.removeEventListener("click",this.handleCanvasClick),this.canvas.style.cursor="";for(let d=0;d<this.assemblies.length;d++)this.scene.remove(this.assemblies[d].group),this.assemblies[d].dispose();this.assemblies=[],this.sceneAssemblies=[],this.bridgeAssembly=null,this.onlyChudsAssembly=null,this.galleryAssembly=null,this.capturedIsMobile=null,this.interactiveMeshes=[],(t=this.studioRig)==null||t.dispose(),this.studioRig=null,(s=this.textures)==null||s.dispose(),this.textures=null,(o=this.renderPass)==null||o.dispose(),(n=this.bloomPass)==null||n.dispose(),(a=this.transitionPostPass)==null||a.dispose(),(r=this.outputPass)==null||r.dispose(),(i=this.renderTarget)==null||i.dispose(),(u=this.composer)==null||u.dispose(),this.renderPass=null,this.bloomPass=null,this.transitionPostPass=null,this.outputPass=null,this.renderTarget=null,this.composer=null,(l=this.renderer)==null||l.dispose(),this.renderer=null}}syncHoverWindows(t,s){var r;s>=vn&&s<=gn?this.pointer.active&&t!==s&&(this.hoverRaycastPending=!0):(this.hoverRaycastPending=!1,this.clearPointerHover());const n=t>=Ca&&t<=Ea,a=s>=Ca&&s<=Ea;n&&!a&&this.onlyChudsHoveredIndex!==-1&&(this.onlyChudsHoveredIndex=-1,(r=this.onlyChudsAssembly)==null||r.setHoveredNode(-1))}computeTargetDpr(){if(this.qualityTier>=1)return 1;const t=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches,s=this.isMobile||t;return Math.min(window.devicePixelRatio||1,s?1.5:2)}async prewarmTexturesAndShaders(t){var o,n,a,r;if(this.textures){t.initTexture(this.textures.brushedNormal),t.initTexture(this.textures.brushedRoughness),t.initTexture(this.textures.circuitBump),t.initTexture(this.textures.octSlice),t.initTexture(this.textures.particle);const i=Object.values(this.textures.panelTextures);for(let u=0;u<i.length;u++)t.initTexture(i[u])}const s=[];this.scene.traverse(i=>{s.push({node:i,visible:i.visible}),i.visible=!0});try{this.updateCamera(this.progress,this.isMobile),(o=this.studioRig)==null||o.updateAtmosphere(this.scene,this.progress,0);for(const{group:i}of this.assemblies)i.visible=!1;for(let i=0;i<this.assemblies.length;i++){const{group:u}=this.assemblies[i];u.visible=!0,t.setRenderTarget(((n=this.composer)==null?void 0:n.readBuffer)??null);const l=t.compileAsync(u,this.camera,this.scene);if(t.setRenderTarget(null),await l,await ro(),this.disposed||(this.transitionPostPass&&(this.transitionPostPass.enabled=i===this.assemblies.length-1),this.composer?this.composer.render():t.render(this.scene,this.camera),u.visible=!1,(r=(a=this.callbacks).onLoadProgress)==null||r.call(a,85+Math.round(14*(i+1)/this.assemblies.length),"Preparing scenes"),await ro(),this.disposed))return}}finally{this.transitionPostPass&&(this.transitionPostPass.enabled=!1);for(let i=0;i<s.length;i++)s[i].node.visible=s[i].visible;if(!this.disposed)for(let i=0;i<this.assemblies.length;i++)this.assemblies[i].update(this.progress,0,this.pointer,this.isMobile)}}startLoop(){this.lastTimestamp=performance.now();const t=s=>{if(this.disposed||this.paused){this.rafId=0;return}if(typeof document<"u"&&document.hidden){this.lastTimestamp=s,this.rafId=window.requestAnimationFrame(t);return}const o=Math.max(1,s-this.lastTimestamp);this.lastTimestamp=s;const n=Math.min(o/1e3,.05);this.elapsedTime+=n,this.recordPerformanceSample(o),this.stepSimulation(n),this.renderFrame(),this.rafId=window.requestAnimationFrame(t)};this.rafId=window.requestAnimationFrame(t)}resetQualityWindow(){this.frameRingIndex=0,this.frameRingCount=0,this.frameDeltaSum=0}recordPerformanceSample(t){var o;if(t>250)return;this.frameRingCount<Rn?(this.frameDeltaRing[this.frameRingIndex]=t,this.frameDeltaSum+=t,this.frameRingCount++):(this.frameDeltaSum-=this.frameDeltaRing[this.frameRingIndex],this.frameDeltaRing[this.frameRingIndex]=t,this.frameDeltaSum+=t),this.frameRingIndex=(this.frameRingIndex+1)%Rn;const s=this.frameDeltaSum/this.frameRingCount;if(this.currentFps=s>0?Math.min(144,Math.round(1e3/s)):60,this.frameRingCount>=Rn&&s>fu)if(this.qualityTier===0){this.qualityTier=1,this.currentDpr=1;const n=this.viewportWidth||Math.max(1,this.canvas.clientWidth||window.innerWidth),a=this.viewportHeight||Math.max(1,this.canvas.clientHeight||window.innerHeight);this.renderer&&(this.renderer.setPixelRatio(1),this.renderer.setSize(n,a,!1)),this.composer&&(this.composer.setPixelRatio(1),this.composer.setSize(n,a)),this.resetQualityWindow()}else this.qualityTier===1&&(this.qualityTier=2,this.bloomEnabled=!1,this.bloomPass&&(this.bloomPass.enabled=!1),this.transitionPostPass&&(this.transitionPostPass.enabled=!1),(o=this.bridgeAssembly)==null||o.setQualityTier(this.qualityTier),this.resetQualityWindow())}stepSimulation(t){var u,l,d,c;const s=this.progress,o=this.progress-this.targetProgress;if(Math.abs(o)<1e-5&&Math.abs(this.progressVelocity)<1e-4)this.progress=this.targetProgress,this.progressVelocity=0;else{const p=Math.exp(-aa*t),h=(this.progressVelocity+aa*o)*t;this.progressVelocity=(this.progressVelocity-aa*h)*p,this.progress=an(this.targetProgress+(o+h)*p)}this.scrollVelocity=Math.abs(this.progress-s)/Math.max(t,.001),this.progress!==s&&this.syncHoverWindows(s,this.progress),(Math.abs(this.progress-this.lastReportedProgress)>1e-6||Math.abs(this.scrollVelocity-this.lastReportedVelocity)>1e-4)&&(this.lastReportedProgress=this.progress,this.lastReportedVelocity=this.scrollVelocity,(l=(u=this.callbacks).onProgressUpdate)==null||l.call(u,this.progress,this.scrollVelocity));const n=1-Math.exp(-t*8.5),a=this.pointer.active?this.pointer.x:0,r=this.pointer.active?this.pointer.y:0;this.pointer.smoothX=et(this.pointer.smoothX,a,n),this.pointer.smoothY=et(this.pointer.smoothY,r,n),(d=this.studioRig)==null||d.updatePointer(this.pointer.smoothX,this.pointer.smoothY),(c=this.studioRig)==null||c.updateAtmosphere(this.scene,this.progress,this.elapsedTime),this.updateCamera(this.progress,this.isMobile);const i=ra(this.progress);if(this.bloomPass&&this.bloomEnabled){const p=.24+i*.24;Math.abs(p-this.bloomPass.strength)>.001&&(this.bloomPass.strength=p)}if(this.transitionPostPass){const p=i>.002&&!this.paused&&this.bloomEnabled;this.transitionPostPass.enabled=p,p&&(this.transitionPostPass.uniforms.uEnergy.value=i,this.transitionPostPass.uniforms.uVelocity.value=this.scrollVelocity,this.transitionPostPass.uniforms.uTime.value=this.elapsedTime,this.transitionPostPass.uniforms.uAspect.value=this.camera.aspect)}for(let p=0;p<this.assemblies.length;p++)this.assemblies[p].update(this.progress,this.elapsedTime,this.pointer,this.isMobile);this.hoverRaycastPending&&(this.hoverRaycastPending=!1,this.updateHoverFromPointerNdc()),this.renderNeeded=!0}renderFrame(){!this.renderNeeded||!this.renderer||this.disposed||this.paused||this.initialized&&typeof document<"u"&&document.hidden||(this.composer?this.composer.render():this.renderer.render(this.scene,this.camera),this.renderNeeded=!1)}evaluateScenePose(t,s){for(let o=0;o<Wt.length;o++){const n=Wt[o];if(t<=n){if(Fn(o,t,this.elapsedTime,s,this.currentPose),o<Wt.length-1&&t>n-bs){const a=ha(n-bs,n+bs,t);Fn(o+1,t,this.elapsedTime,s,this.blendPoseScratch),Nr(this.currentPose,this.blendPoseScratch,a,this.currentPose)}else if(o>0){const a=Wt[o-1];if(t<a+bs){const r=ha(a-bs,a+bs,t);Fn(o-1,t,this.elapsedTime,s,this.blendPoseScratch),Nr(this.blendPoseScratch,this.currentPose,r,this.currentPose)}}return}}Fn(Wt.length-1,t,this.elapsedTime,s,this.currentPose)}updateCamera(t,s){this.evaluateScenePose(t,s);const o=ra(t),a=(s?48:42)+o*(s?1.6:2.8);Math.abs(a-this.camera.fov)>1e-4&&(this.camera.fov=a,this.camera.updateProjectionMatrix());const r=1-o*.68,i=this.pointer.smoothX*.16*r,u=this.pointer.smoothY*.1*r,l=o*(s?.28:.42);this.camera.position.set(this.currentPose.x+i,this.currentPose.y+u,this.currentPose.z+l),this.cameraLookCurrent.set(this.currentPose.lookX,this.currentPose.lookY,this.currentPose.lookZ);const d=va(t),c=an(this.scrollVelocity*14),p=d?Math.sign(d.bridge.torsion)*Math.sin(d.localT*Math.PI)*.02*c:0;this.camera.up.set(Math.sin(p),Math.cos(p),0),this.camera.lookAt(this.cameraLookCurrent)}pickGalleryPanelFromNdc(t,s){if(!this.galleryAssembly||this.interactiveMeshes.length===0||(this.pointerNdc.set(t,s),this.raycaster.setFromCamera(this.pointerNdc,this.camera),this.hitScratch.length=0,this.raycaster.intersectObjects(this.interactiveMeshes,!1,this.hitScratch),this.hitScratch.length===0))return null;const o=this.hitScratch[0].object.userData;return typeof o.projectId!="string"||typeof o.panelIndex!="number"?null:{projectId:o.projectId,panelIndex:o.panelIndex}}pickGalleryPanelAtClient(t,s){const o=this.canvasRect??(this.canvasRect=this.canvas.getBoundingClientRect());if(o.width<=0||o.height<=0)return null;const n=(t-o.left)/o.width*2-1,a=-((s-o.top)/o.height)*2+1;return this.pickGalleryPanelFromNdc(n,a)}updateHoverFromPointerNdc(){var s,o;if(this.disposed||!this.galleryAssembly||!this.pointer.active)return;if(this.progress<vn||this.progress>gn){this.clearPointerHover();return}const t=this.pickGalleryPanelFromNdc(this.pointer.x,this.pointer.y);if(t){this.canvas.style.cursor!=="pointer"&&(this.canvas.style.cursor="pointer"),(t.panelIndex!==this.pointerHoveredIndex||t.projectId!==this.pointerHoveredProjectId)&&(this.pointerHoveredIndex=t.panelIndex,this.pointerHoveredProjectId=t.projectId,this.galleryAssembly.setHoveredIndex(t.panelIndex),(o=(s=this.callbacks).onPanelHover)==null||o.call(s,t.projectId,t.panelIndex));return}this.clearPointerHover()}clearPointerHover(){var t,s,o;this.canvas.style.cursor!==""&&(this.canvas.style.cursor=""),(this.pointerHoveredIndex!==-1||this.pointerHoveredProjectId!==null)&&(this.pointerHoveredIndex=-1,this.pointerHoveredProjectId=null,(t=this.galleryAssembly)==null||t.setHoveredIndex(this.uiHoveredIndex),(o=(s=this.callbacks).onPanelHover)==null||o.call(s,null,-1))}}export{Su as FilmEngine};
