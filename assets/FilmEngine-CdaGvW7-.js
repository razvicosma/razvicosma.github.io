var ti=Object.defineProperty;var oi=(e,t,s)=>t in e?ti(e,t,{enumerable:!0,configurable:!0,writable:!0,value:s}):e[t]=s;var te=(e,t,s)=>oi(e,typeof t!="symbol"?t+"":t,s);import{M as z,O as si,B as bo,F as fs,S as It,U as Ln,V as C,W as on,H as Fs,N as ni,C as ai,R as ri,a as xr,b as ii,L as li,c as ci,d as hi,A as Ar,e as ui,f as pi,g as di,h as E,i as Y,j as ho,k as Zo,l as rt,G as He,m as yo,n as re,o as eo,I as vt,p as jo,T as Qo,q as Cr,r as Fo,s as Ft,P as wo,t as mi,u as es,v as ss,w as Ms,x as Bt,E as ot,y as hn,z as vs,D as ts,J as uo,K as fi,Q as Gn,X as Ir,Y as Er,Z as Fn,_ as ms,$ as zn,a0 as vi,a1 as gs,a2 as Vn,a3 as os,a4 as gi,a5 as Rr,a6 as Nr,a7 as Mi,a8 as yi,a9 as kr,aa as Fr,ab as Oo,ac as Br,ad as Ds,ae as ws,af as wa,ag as wi,ah as ba,ai as Sa,aj as bi,ak as _r,al as Si,am as Ti,an as Ls,ao as Dr,ap as Pi,aq as xi,ar as Ai}from"./vendor-three-CrDmyQbp.js";import{T as Ci,G as gn,a as Mn,S as Ht,O as Ta,b as Pa}from"./index-BAEu5elB.js";import"./vendor-gsap-DdEiTQuA.js";const Lr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Os{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Ii=new si(-1,1,1,-1,0,1);class Ei extends bo{constructor(){super(),this.setAttribute("position",new fs([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new fs([0,2,0,0,2,0],2))}}const Ri=new Ei;class ma{constructor(t){this._mesh=new z(Ri,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Ii)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Gr extends Os{constructor(t,s){super(),this.textureID=s!==void 0?s:"tDiffuse",t instanceof It?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ln.clone(t.uniforms),this.material=new It({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new ma(this.material)}render(t,s,o){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=o.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(s),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class xa extends Os{constructor(t,s){super(),this.scene=t,this.camera=s,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,s,o){const n=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let i,r;this.inverse?(i=0,r=1):(i=1,r=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),a.buffers.stencil.setFunc(n.ALWAYS,i,4294967295),a.buffers.stencil.setClear(r),a.buffers.stencil.setLocked(!0),t.setRenderTarget(o),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(s),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(n.EQUAL,1,4294967295),a.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),a.buffers.stencil.setLocked(!0)}}class Ni extends Os{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Aa{constructor(t,s){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),s===void 0){const o=t.getSize(new C);this._width=o.width,this._height=o.height,s=new on(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Fs}),s.texture.name="EffectComposer.rt1"}else this._width=s.width,this._height=s.height;this.renderTarget1=s,this.renderTarget2=s.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Gr(Lr),this.copyPass.material.blending=ni,this.clock=new ai}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,s){this.passes.splice(s,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const s=this.passes.indexOf(t);s!==-1&&this.passes.splice(s,1)}isLastEnabledPass(t){for(let s=t+1;s<this.passes.length;s++)if(this.passes[s].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const s=this.renderer.getRenderTarget();let o=!1;for(let n=0,a=this.passes.length;n<a;n++){const i=this.passes[n];if(i.enabled!==!1){if(i.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),i.render(this.renderer,this.writeBuffer,this.readBuffer,t,o),i.needsSwap){if(o){const r=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}xa!==void 0&&(i instanceof xa?o=!0:i instanceof Ni&&(o=!1))}}this.renderer.setRenderTarget(s)}reset(t){if(t===void 0){const s=this.renderer.getSize(new C);this._pixelRatio=this.renderer.getPixelRatio(),this._width=s.width,this._height=s.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,s){this._width=t,this._height=s;const o=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(o,n),this.renderTarget2.setSize(o,n);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(o,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const ki={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Fi extends Os{constructor(){super();const t=ki;this.uniforms=Ln.clone(t.uniforms),this.material=new ri({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new ma(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,s,o){this.uniforms.tDiffuse.value=o.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},xr.getTransfer(this._outputColorSpace)===ii&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===li?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ci?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===hi?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ar?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ui?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===pi?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===di&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(s),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Bi extends Os{constructor(t,s,o=null,n=null,a=null){super(),this.scene=t,this.camera=s,this.overrideMaterial=o,this.clearColor=n,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new E}render(t,s,o){const n=t.autoClear;t.autoClear=!1;let a,i;this.overrideMaterial!==null&&(i=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:o),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=i),t.autoClear=n}}const _i={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new E(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Gs extends Os{constructor(t,s,o,n){super(),this.strength=s!==void 0?s:1,this.radius=o,this.threshold=n,this.resolution=t!==void 0?new C(t.x,t.y):new C(256,256),this.clearColor=new E(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);this.renderTargetBright=new on(a,i,{type:Fs}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let p=0;p<this.nMips;p++){const l=new on(a,i,{type:Fs});l.texture.name="UnrealBloomPass.h"+p,l.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(l);const u=new on(a,i,{type:Fs});u.texture.name="UnrealBloomPass.v"+p,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),a=Math.round(a/2),i=Math.round(i/2)}const r=_i;this.highPassUniforms=Ln.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new It({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];a=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);for(let p=0;p<this.nMips;p++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(c[p])),this.separableBlurMaterials[p].uniforms.invSize.value=new C(1/a,1/i),a=Math.round(a/2),i=Math.round(i/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=s,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const d=Lr;this.copyUniforms=Ln.clone(d.uniforms),this.blendMaterial=new It({uniforms:this.copyUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader,blending:ho,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new E,this.oldClearAlpha=1,this.basic=new Zo,this.fsQuad=new ma(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,s){let o=Math.round(t/2),n=Math.round(s/2);this.renderTargetBright.setSize(o,n);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(o,n),this.renderTargetsVertical[a].setSize(o,n),this.separableBlurMaterials[a].uniforms.invSize.value=new C(1/o,1/n),o=Math.round(o/2),n=Math.round(n/2)}render(t,s,o,n,a){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const i=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=o.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=o.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let r=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[c].uniforms.direction.value=Gs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Gs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),r=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(o),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=i}getSeparableBlurMaterial(t){const s=[];for(let o=0;o<t;o++)s.push(.39894*Math.exp(-.5*o*o/(t*t))/t);return new It({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new C(.5,.5)},direction:{value:new C(.5,.5)},gaussianCoefficients:{value:s}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new It({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Gs.BlurDirectionX=new C(1,0);Gs.BlurDirectionY=new C(0,1);function Mo(e,t=!1){const s=e[0].index!==null,o=new Set(Object.keys(e[0].attributes)),n=new Set(Object.keys(e[0].morphAttributes)),a={},i={},r=e[0].morphTargetsRelative,c=new bo;let h=0;for(let d=0;d<e.length;++d){const p=e[d];let l=0;if(s!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in p.attributes){if(!o.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;a[u]===void 0&&(a[u]=[]),a[u].push(p.attributes[u]),l++}if(l!==o.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(r!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in p.morphAttributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;i[u]===void 0&&(i[u]=[]),i[u].push(p.morphAttributes[u])}if(t){let u;if(s)u=p.index.count;else if(p.attributes.position!==void 0)u=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,u,d),h+=u}}if(s){let d=0;const p=[];for(let l=0;l<e.length;++l){const u=e[l].index;for(let m=0;m<u.count;++m)p.push(u.getX(m)+d);d+=e[l].attributes.position.count}c.setIndex(p)}for(const d in a){const p=Ca(a[d]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,p)}for(const d in i){const p=i[d][0].length;if(p===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let l=0;l<p;++l){const u=[];for(let f=0;f<i[d].length;++f)u.push(i[d][f][l]);const m=Ca(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(m)}}return c}function Ca(e){let t,s,o,n=-1,a=0;for(let h=0;h<e.length;++h){const d=e[h];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(s===void 0&&(s=d.itemSize),s!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(o===void 0&&(o=d.normalized),o!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=d.gpuType),n!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=d.count*s}const i=new t(a),r=new rt(i,s,o);let c=0;for(let h=0;h<e.length;++h){const d=e[h];if(d.isInterleavedBufferAttribute){const p=c/s;for(let l=0,u=d.count;l<u;l++)for(let m=0;m<s;m++){const f=d.getComponent(l,m);r.setComponent(l+p,m,f)}}else i.set(d.array,c);c+=d.count*s}return n!==void 0&&(r.gpuType=n),r}const St=[{id:0,pStart:.205,pPeak:.232,pEnd:.26,srcIndex:0,dstIndex:1,srcP:.207,dstP:.256,modeA:0,modeB:2,torsion:2.15,radialBurst:.3,flowAxis:[0,0,1]},{id:1,pStart:.345,pPeak:.372,pEnd:.4,srcIndex:1,dstIndex:2,srcP:.347,dstP:.396,modeA:1,modeB:2,torsion:1.75,radialBurst:.32,flowAxis:[0,1,0]},{id:2,pStart:.47,pPeak:.497,pEnd:.525,srcIndex:2,dstIndex:3,srcP:.472,dstP:.521,modeA:1,modeB:1,torsion:-1.65,radialBurst:.38,flowAxis:[0,1,0]},{id:3,pStart:.595,pPeak:.622,pEnd:.65,srcIndex:3,dstIndex:4,srcP:.597,dstP:.646,modeA:2,modeB:2,torsion:2.25,radialBurst:.36,flowAxis:[0,1,0]},{id:4,pStart:.73,pPeak:.757,pEnd:.785,srcIndex:4,dstIndex:5,srcP:.732,dstP:.781,modeA:1,modeB:0,torsion:-2.1,radialBurst:.3,flowAxis:[0,1,0]},{id:5,pStart:.865,pPeak:.892,pEnd:.922,srcIndex:5,dstIndex:6,srcP:.867,dstP:.918,modeA:4,modeB:3,torsion:0,radialBurst:.24,flowAxis:[0,0,1]}],pn=`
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
`,Di=`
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
`;function Re(e){return e<=0?0:e>=1?1:e}function qe(e,t,s){const o=t-e;if(o===0)return s>=t?1:0;const n=Re((s-e)/o);return n*n*(3-2*n)}function Yt(e,t,s){const o=t-e;if(o===0)return s>=t?1:0;const n=Re((s-e)/o);return n*n*n*(n*(n*6-15)+10)}function ds(e){return e-Math.floor(e)}function rs(e,t,s){return e+(t-e)*s}function Yo(e,t,s){let o=ds(e*.1031),n=ds(t*.1031),a=ds(s*.1031);const i=o*(n+33.33)+n*(a+33.33)+a*(o+33.33);return o+=i,n+=i,a+=i,ds((o+n)*a)}function Li(e,t,s){const o=Math.floor(e),n=Math.floor(t),a=Math.floor(s),i=ds(e),r=ds(t),c=ds(s),h=i*i*(3-2*i),d=r*r*(3-2*r),p=c*c*(3-2*c),l=Yo(o,n,a),u=Yo(o+1,n,a),m=Yo(o,n+1,a),f=Yo(o+1,n+1,a),y=Yo(o,n,a+1),M=Yo(o+1,n,a+1),b=Yo(o,n+1,a+1),v=Yo(o+1,n+1,a+1),g=rs(l,u,h),w=rs(m,f,h),S=rs(y,M,h),T=rs(b,v,h),P=rs(g,w,d),x=rs(S,T,d);return rs(P,x,p)-.5}function Gi(e,t,s,o,n,a,i,r){const c=e-o,h=t-n,d=s-a,p=i>.1?i:.1;return r<.5?Re(h/p*.5+.5):r<1.5?Re(Math.hypot(c,h,d)/p):r<2.5?Re(1-Math.hypot(c,h,d)/p):r<3.5?Re(Math.abs(c)/p):r<4.5?Re(.5-h/p*.5):Re(d/p*.5+.5)}function la(e){const t=Ci;let s=0;for(let o=0;o<St.length;o++){const n=(e-St[o].pPeak)/t;s+=Math.exp(-n*n)}return Re(s)}function fa(e){for(let t=0;t<St.length;t++){const s=St[t];if(e>=s.pStart&&e<=s.pEnd){const o=Math.max(s.pEnd-s.pStart,1e-6);return{bridge:s,localT:Re((e-s.pStart)/o)}}}return null}function ys(e){let o=1;for(let n=0;n<St.length;n++){const a=St[n],i=a.pStart-.008,r=a.pEnd+.008,c=1-Yt(i-.012,i,e),h=Yt(r,r+.012,e),d=e<i?c:e>r?h:0;d<o&&(o=d)}return o}function So(e){return{dissolveA:Yt(0,.72,e),assembleB:Yt(.28,1,e)}}const zi="morph-dissolve-v2",zr=`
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
${pn}
`,Oi=`
#include <common>
${zr}
`,Wi=`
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
`,Ui=`
#include <begin_vertex>
if (morphPeelWeight > 0.0001) {
  transformed += morphSafeN * (morphPeelWeight * uMorphPeelAmp * (0.55 + 0.85 * morphCellRand))
    + morphTangentSwirl * (morphPeelWeight * uMorphSwirlAmp * (morphCellRand * 2.0 - 1.0) * uMorphDirection);
}
`,Vi=`
#include <common>
${zr}
`,Hi=`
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
`,Yi=`
#include <color_fragment>
if (morphCliffFactor > 0.001) {
  diffuseColor.rgb *= 1.0 - morphCliffFactor * 0.52;
}
`,Xi=`
#include <emissivemap_fragment>
if (morphCliffFactor > 0.001 || morphCrackFactor > 0.001) {
  totalEmissiveRadiance += mix(uMorphEdgeColor, uMorphCoreColor, morphCliffFactor * morphCliffFactor) * (morphCliffFactor * 1.3)
    + uMorphEdgeColor * (morphCrackFactor * 1.15);
}
`;function Wo(e){return{uMorphAmount:{value:0},uMorphMode:{value:(e==null?void 0:e.mode)??0},uMorphCenter:{value:new Y},uMorphSpan:{value:(e==null?void 0:e.span)??2.4},uMorphNoiseScale:{value:(e==null?void 0:e.noiseScale)??1.65},uMorphEdgeWidth:{value:(e==null?void 0:e.edgeWidth)??.09},uMorphEdgeColor:{value:new E((e==null?void 0:e.edgeColor)??"#9B87F5")},uMorphCoreColor:{value:new E((e==null?void 0:e.coreColor)??"#ECEAF4")},uMorphPeelAmp:{value:(e==null?void 0:e.peelAmp)??.14},uMorphSwirlAmp:{value:(e==null?void 0:e.swirlAmp)??.09},uMorphPeelBand:{value:(e==null?void 0:e.peelBand)??.18},uMorphDirection:{value:(e==null?void 0:e.direction)??1}}}function Ee(e,t,s="v2"){return e.customProgramCacheKey=()=>zi,e.onBeforeCompile=o=>{o.uniforms.uMorphAmount=t.uMorphAmount,o.uniforms.uMorphMode=t.uMorphMode,o.uniforms.uMorphCenter=t.uMorphCenter,o.uniforms.uMorphSpan=t.uMorphSpan,o.uniforms.uMorphNoiseScale=t.uMorphNoiseScale,o.uniforms.uMorphEdgeWidth=t.uMorphEdgeWidth,o.uniforms.uMorphEdgeColor=t.uMorphEdgeColor,o.uniforms.uMorphCoreColor=t.uMorphCoreColor,o.uniforms.uMorphPeelAmp=t.uMorphPeelAmp,o.uniforms.uMorphSwirlAmp=t.uMorphSwirlAmp,o.uniforms.uMorphPeelBand=t.uMorphPeelBand,o.uniforms.uMorphDirection=t.uMorphDirection,o.vertexShader=o.vertexShader.replace("#include <common>",Oi).replace("#include <beginnormal_vertex>",Wi).replace("#include <begin_vertex>",Ui),o.fragmentShader=o.fragmentShader.replace("#include <common>",Vi).replace("#include <clipping_planes_fragment>",Hi).replace("#include <color_fragment>",Yi).replace("#include <emissivemap_fragment>",Xi)},e.needsUpdate=!0,e}function qi(e,t,s="v2"){for(const o of e)Ee(o,t,s)}function Es(e){return Math.max(0,Math.min(1,e))}function No(e,t,s){const o=Es((s-e)/(t-e));return o*o*(3-2*o)}function ro(e,t,s){return e+(t-e)*s}const vo=[.258,.288,.318,.346];function $i(e){return e<=vo[0]+.0055?0:e<vo[1]-.0055?No(vo[0]+.0055,vo[1]-.0055,e):e<=vo[1]+.0055?1:e<vo[2]-.0055?1+No(vo[1]+.0055,vo[2]-.0055,e):e<=vo[2]+.0055?2:e<vo[3]-.0055?2+No(vo[2]+.0055,vo[3]-.0055,e):3}function Zi(e){const t=e.index?e.toNonIndexed():e.clone();if(t.getAttribute("normal")||t.computeVertexNormals(),!t.getAttribute("uv")){const s=t.getAttribute("position").count;t.setAttribute("uv",new rt(new Float32Array(s*2),2))}for(const s of Object.keys(t.attributes))s!=="position"&&s!=="normal"&&s!=="uv"&&t.deleteAttribute(s);return t}function Or(e){const t=e.map(Zi),s=Mo(t,!1);for(const o of t)o.dispose();for(const o of e)o.dispose();if(!s)throw new Error("ChronometerRingAssembly: failed to merge BufferGeometries");return s}function ji(){const n=460.2828282828283,a=512-n,i=document.createElement("canvas");i.width=1024,i.height=1024;const r=i.getContext("2d"),c=document.createElement("canvas");c.width=1024,c.height=1024;const h=c.getContext("2d");r.fillStyle="#0B0B17",r.fillRect(0,0,1024,1024),h.fillStyle="#808080",h.fillRect(0,0,1024,1024);for(let m=0;m<42;m++){const f=m/41,y=n+f*a,M=12+m%3*3;r.beginPath(),r.arc(512,512,y,0,Math.PI*2),r.strokeStyle=`rgba(${M+6}, ${M+5}, ${M+22}, 0.55)`,r.lineWidth=1.5,r.stroke();const b=120+m%2*14;h.beginPath(),h.arc(512,512,y,0,Math.PI*2),h.strokeStyle=`rgb(${b},${b},${b})`,h.lineWidth=1.2,h.stroke()}const d=[{frac:.94,lw:2.2,aColor:"#6D688B",bColor:"#282828"},{frac:.89,lw:1,aColor:"#3E3A5A",bColor:"#484848"},{frac:.08,lw:1.6,aColor:"#5B5679",bColor:"#343434"},{frac:.03,lw:2,aColor:"#2E2B46",bColor:"#222222"}];for(const m of d){const f=n+m.frac*a;r.beginPath(),r.arc(512,512,f,0,Math.PI*2),r.strokeStyle=m.aColor,r.lineWidth=m.lw,r.stroke(),h.beginPath(),h.arc(512,512,f,0,Math.PI*2),h.strokeStyle=m.bColor,h.lineWidth=m.lw+.8,h.stroke()}for(let m=0;m<120;m++){const f=m/120*Math.PI*2-Math.PI*.5,y=m%10===0,M=m%2===0,b=n+a*(y?.24:M?.42:.62),v=n+a*.92,g=Math.cos(f),w=Math.sin(f);r.beginPath(),r.moveTo(512+g*b,512+w*b),r.lineTo(512+g*v,512+w*v),r.strokeStyle=y?"#C4BFE0":M?"#7D789C":"#413D5B",r.lineWidth=y?2.6:M?1.5:1,r.stroke(),h.beginPath(),h.moveTo(512+g*b,512+w*b),h.lineTo(512+g*v,512+w*v),h.strokeStyle=y?"#181818":M?"#383838":"#565656",h.lineWidth=y?3.2:M?1.9:1.2,h.stroke()}const p=n+a*.165;r.font="600 13px ui-monospace, SFMono-Regular, Menlo, monospace",r.textAlign="center",r.textBaseline="middle",h.font="600 13px ui-monospace, SFMono-Regular, Menlo, monospace",h.textAlign="center",h.textBaseline="middle";for(let m=30;m<360;m+=30){if(m%90===0)continue;const f=m*Math.PI/180-Math.PI*.5,y=512+Math.cos(f)*p,M=512+Math.sin(f)*p,b=m.toString().padStart(3,"0");r.save(),r.translate(y,M),r.rotate(f+Math.PI*.5),r.fillStyle="#9D9AB5",r.fillText(b,0,0),r.restore(),h.save(),h.translate(y,M),h.rotate(f+Math.PI*.5),h.fillStyle="#2B2B2B",h.fillText(b,0,0),h.restore()}const l=new es(i);l.colorSpace=ss,l.anisotropy=4,l.needsUpdate=!0;const u=new es(c);return u.colorSpace=Ms,u.anisotropy=4,u.needsUpdate=!0,{albedo:l,bump:u}}function Qi(){const t=document.createElement("canvas");t.width=128,t.height=128;const s=t.getContext("2d"),o=128*.5,n=s.createRadialGradient(o,o,0,o,o,o);n.addColorStop(0,"rgba(236, 234, 244, 0.95)"),n.addColorStop(.18,"rgba(196, 181, 253, 0.72)"),n.addColorStop(.42,"rgba(155, 135, 245, 0.28)"),n.addColorStop(.75,"rgba(110, 86, 207, 0.06)"),n.addColorStop(1,"rgba(110, 86, 207, 0.0)"),s.fillStyle=n,s.fillRect(0,0,128,128),s.save(),s.translate(o,o),s.globalCompositeOperation="lighter";const a=s.createLinearGradient(-o,0,o,0);a.addColorStop(0,"rgba(196,181,253,0)"),a.addColorStop(.42,"rgba(196,181,253,0.18)"),a.addColorStop(.5,"rgba(236,234,244,0.65)"),a.addColorStop(.58,"rgba(196,181,253,0.18)"),a.addColorStop(1,"rgba(196,181,253,0)"),s.fillStyle=a,s.fillRect(-o,-1.5,128,3),s.rotate(Math.PI*.5),s.fillRect(-o,-1.5,128,3),s.restore();const i=new es(t);return i.colorSpace=ss,i.needsUpdate=!0,i}function Ki(e,t){e.computeVertexNormals();const s=e.getAttribute("position"),o=e.getAttribute("normal"),n=Math.floor(s.count/(t+1));if(!(n<=0)){for(let a=0;a<n;a++){const i=a,r=t*n+a;if(r>=s.count)continue;const c=o.getX(i)+o.getX(r),h=o.getY(i)+o.getY(r),d=o.getZ(i)+o.getZ(r),p=Math.hypot(c,h,d);if(p>1e-6){const l=1/p;o.setXYZ(i,c*l,h*l,d*l),o.setXYZ(r,c*l,h*l,d*l)}}o.needsUpdate=!0}}function Ia(e,t,s,o,n){const a=[],i=new Bt;i.absarc(0,0,e,0,Math.PI*2,!1);const r=new hn;r.absarc(0,0,e-.088,0,Math.PI*2,!0),i.holes.push(r);const c=new ot(i,{depth:s,bevelEnabled:!0,bevelThickness:o,bevelSize:o,bevelSegments:2,curveSegments:32});c.translate(0,0,-s*.5),a.push(c);const h=new Bt,d=e-.035,p=t;h.moveTo(-.072,d),h.bezierCurveTo(-.088,d+.16,-.076,p-.18,-.048,p-.06),h.lineTo(-.072,p-.015),h.quadraticCurveTo(0,p+.048,.072,p-.015),h.lineTo(.048,p-.06),h.bezierCurveTo(.076,p-.18,.088,d+.16,.072,d),h.closePath();const l=d+.11,u=p-.135,m=new hn;m.moveTo(-.036,l),m.quadraticCurveTo(0,l-.04,.036,l),m.lineTo(.022,u),m.quadraticCurveTo(0,u+.032,-.022,u),m.closePath(),h.holes.push(m);const f=new ot(h,{depth:s,bevelEnabled:!0,bevelThickness:o,bevelSize:o*.85,bevelSegments:2,curveSegments:16});f.translate(0,0,-s*.5);for(let y=0;y<3;y++){const M=y/3*Math.PI*2,b=f.clone();b.rotateZ(M),a.push(b);{const v=new Bt;v.moveTo(-.034,p-.02),v.lineTo(-.026,1.195),v.lineTo(.026,1.195),v.lineTo(.034,p-.02),v.closePath();const g=new ot(v,{depth:s*.88,bevelEnabled:!0,bevelThickness:o*.7,bevelSize:o*.6,bevelSegments:1});g.translate(0,0,-s*.44-.008),g.rotateZ(M),a.push(g)}}return f.dispose(),Or(a)}function Ji(){const o=Math.PI*2/15,n=new Bt;for(let p=0;p<15;p++){const l=p*o,u=l,m=l+o*.34,f=l+o*.48,y=l+o*.6,M=l+o*.82,b=Math.cos(u)*.43,v=Math.sin(u)*.43;p===0?n.moveTo(b,v):n.lineTo(b,v),n.lineTo(Math.cos(m)*.56,Math.sin(m)*.56),n.lineTo(Math.cos(f)*(.56-.012),Math.sin(f)*(.56-.012)),n.lineTo(Math.cos(y)*(.43+.018),Math.sin(y)*(.43+.018)),n.lineTo(Math.cos(M)*.43,Math.sin(M)*.43)}n.closePath();const a=new hn;a.absarc(0,0,.075,0,Math.PI*2,!0),n.holes.push(a);const i=5,r=Math.PI*2/i,c=.145,h=.365;for(let p=0;p<i;p++){const l=p*r,u=.36,m=.48,f=new hn;f.absarc(0,0,c,l-u,l+u,!1),f.absarc(0,0,h,l+m,l-m,!0),f.closePath(),n.holes.push(f)}const d=new ot(n,{depth:.02,bevelEnabled:!0,bevelThickness:.004,bevelSize:.003,bevelSegments:1,curveSegments:12});return d.translate(0,0,-.01),d}function el(){const e=[],t=[new C(.748,-.013),new C(.792,-.013),new C(.798,-.006),new C(.798,.006),new C(.792,.013),new C(.748,.013),new C(.742,.006),new C(.742,-.006),new C(.748,-.013)],s=new yo(t,72);s.rotateX(Math.PI*.5),e.push(s);const o=new Qo(.118,.014,8,28);e.push(o);const n=new Ft(.018,.64,.012);for(let r=0;r<3;r++){const c=r/3*Math.PI*2+Math.PI/6,h=n.clone();h.translate(0,.435,0),h.rotateZ(c),e.push(h)}n.dispose();const a=new eo(.011,.011,.022,8),i=new eo(.021,.018,.014,8);for(let r=0;r<8;r++){const c=r/8*Math.PI*2,h=Math.sin(c),d=Math.cos(c),p=a.clone();p.rotateZ(-c),p.translate(h*.805,d*.805,0),e.push(p);const l=i.clone();l.rotateZ(-c),l.translate(h*.819,d*.819,0),e.push(l)}return a.dispose(),i.dispose(),Or(e)}function tl(){const e=[];for(let i=0;i<=140;i++){const r=i/140,c=r*3.5*Math.PI*2,h=ro(.145,.365,r);e.push(new Y(Math.cos(c)*h,Math.sin(c)*h,0))}const a=new vs(e);return new ts(a,128,.0042,6,!1)}function Ea(e,t,s,o){const n=[new C(.001,-o),new C(e*.58,-o*.52),new C(e,-.004),new C(e,.005),new C(e*.84,s*.56),new C(t,s),new C(.001,s)],a=new yo(n,8),i=a.toNonIndexed();return a.dispose(),i.computeVertexNormals(),i}function ol(){const e=new Bt;e.moveTo(-.32,-.5),e.lineTo(.32,-.5),e.lineTo(.5,.5),e.lineTo(-.5,.5),e.closePath();const t=new ot(e,{depth:.72,bevelEnabled:!0,bevelThickness:.14,bevelSize:.08,bevelSegments:2});return t.translate(0,0,-.36),t}function sl(){const e=new Bt;e.moveTo(-.392,-.125),e.lineTo(-.392,.036),e.lineTo(-.332,.102),e.lineTo(.068,.106),e.lineTo(.128,.064),e.lineTo(.128,-.058),e.lineTo(.068,-.058),e.lineTo(.052,-.016),e.lineTo(.02,.016),e.lineTo(-.335,.016),e.lineTo(-.355,-.125),e.closePath();const t=new ot(e,{depth:.18,bevelEnabled:!0,bevelThickness:.012,bevelSize:.008,bevelSegments:2});return t.translate(0,0,-.09),t.rotateY(-Math.PI*.5),t}function nl(e){const t=[],s=[],o=[],n=[],a=K=>(t.push(K),K),i=K=>(s.push(K),K),r=K=>(s.push(K),o.push(K),K),c=K=>(n.push(K),K),h=ji();c(h.albedo),c(h.bump);const d=c(Qi()),p=new He;p.name="ChronometerRingAssembly",p.visible=!0;const l=new He;p.add(l);const u=new He;l.add(u);const m=new He;l.add(m);const f=new He;l.add(f);const y=new He;f.add(y);const M=new He;M.position.z=-.028,y.add(M);const b=new He;b.position.z=.012,y.add(b);const v=new He;f.add(v);const g=[new C(1.66,-.145),new C(1.74,-.145),new C(1.78,-.1),new C(1.98,-.1),new C(2.02,-.182),new C(2.11,-.182),new C(2.15,-.132),new C(2.15,-.04),new C(2.126,-.016),new C(2.126,.016),new C(2.15,.04),new C(2.15,.132),new C(2.11,.182),new C(2.02,.182),new C(1.98,.088),new C(1.78,.088),new C(1.74,.15),new C(1.66,.15),new C(1.66,-.145)],w=96,S=a(new yo(g,w)),T=S.getAttribute("position");for(let K=0;K<T.count;K++){const Oe=T.getX(K),at=T.getY(K),Wt=T.getZ(K),mt=Math.hypot(Oe,Wt);if(mt>=2.115&&Math.abs(at)<=.142){const to=Math.atan2(Wt,Oe),qt=No(.42,.99,Math.cos(12*to));if(qt>0){const Ke=1-No(.085,.142,Math.abs(at)),xt=.036*qt*Ke,ut=(mt-xt)/mt;T.setX(K,Oe*ut),T.setZ(K,Wt*ut)}}}T.needsUpdate=!0,Ki(S,w);const P=r(new re({color:4671343,metalness:.93,roughness:.28,normalMap:e.brushedNormal,normalScale:new C(.14,.14),roughnessMap:e.brushedRoughness,envMapIntensity:1.25,transparent:!1,depthWrite:!0,opacity:1})),x=r(new re({color:13683940,metalness:.96,roughness:.17,normalMap:e.brushedNormal,normalScale:new C(.07,.07),envMapIntensity:1.4,transparent:!1,depthWrite:!0,opacity:1})),R=new z(S,P);R.rotation.x=Math.PI*.5,m.add(R);const F=a(new eo(.022,.022,.095,6)),_=new vt(F,x,12),k=new jo;for(let K=0;K<12;K++){const Oe=K/12*Math.PI*2;k.position.set(Math.sin(Oe)*2.118,Math.cos(Oe)*2.118,0),k.rotation.set(Math.PI*.5,0,-Oe),k.scale.set(.65,1,1.15),k.updateMatrix(),_.setMatrixAt(K,k.matrix)}_.instanceMatrix.needsUpdate=!0,_.matrixAutoUpdate=!1,_.updateMatrix(),m.add(_);const $=a(new Qo(1.715,.011,12,w)),D=r(new re({color:7231183,emissive:new E("#6E56CF"),emissiveIntensity:.48,metalness:.85,roughness:.2,envMapIntensity:1.2,transparent:!1,depthWrite:!0,opacity:1})),ne=new z($,D);ne.position.z=.156,m.add(ne);const U=a(new Cr(1.78,1.98,w,1)),ve=r(new re({color:16777215,map:h.albedo,bumpMap:h.bump,bumpScale:.012,metalness:.68,roughness:.36,envMapIntensity:1.1,transparent:!1,depthWrite:!0,opacity:1})),W=new z(U,ve);W.position.z=.095,m.add(W);const Se=[new C(1.355,-.075),new C(1.645,-.075),new C(1.67,-.045),new C(1.67,.045),new C(1.64,.088),new C(1.395,.088),new C(1.35,.052),new C(1.35,-.052),new C(1.355,-.075)],le=a(new yo(Se,w)),ge=r(new Fo({color:2497614,emissive:new E("#6E56CF"),emissiveIntensity:.14,roughness:.1,metalness:.08,clearcoat:1,clearcoatRoughness:.06,ior:1.52,reflectivity:.92,envMapIntensity:1.55,transparent:!0,depthWrite:!1,opacity:.52})),N=new z(le,ge);N.rotation.x=Math.PI*.5,m.add(N);const ee=60,j=ee-4,Me=a(ol()),V=i(new re({color:16777215,metalness:.9,roughness:.2,envMapIntensity:1.35,transparent:!1,depthWrite:!0,opacity:1})),q=new vt(Me,V,j),ce=new E("#ECEAF4"),pe=new E("#4A4668"),de=1.88;let Z=0;for(let K=0;K<ee;K++){if(K%15===0)continue;const Oe=K/ee*Math.PI*2,at=K%5===0,Wt=at?.142:.078,mt=at?.028:.015,to=at?.036:.022;k.position.set(Math.sin(Oe)*de,Math.cos(Oe)*de,.114),k.rotation.set(0,0,-Oe),k.scale.set(mt,Wt,to),k.updateMatrix(),q.setMatrixAt(Z,k.matrix),q.setColorAt(Z,at?ce:pe),Z++}q.instanceMatrix.needsUpdate=!0,q.instanceColor&&(q.instanceColor.needsUpdate=!0),q.matrixAutoUpdate=!1,q.updateMatrix(),m.add(q);const J=a(Ea(.068,.041,.03,.036)),me=[new C(.048,-.022),new C(.106,-.022),new C(.098,.012),new C(.084,.024),new C(.068,.024),new C(.062,-.008),new C(.048,-.022)],we=a(new yo(me,16)),Te=a(new Ft(.014,.028,.016)),Le=a(new wo(.38,.38)),_e=[],Je=[],pt=[],Pe=[],ae=2.055,be=new E("#6334A8"),et=new E("#C4B5FD"),it=new E;for(let K=0;K<4;K++){const Oe=K*Math.PI*.5,at=Math.sin(Oe)*ae,Wt=Math.cos(Oe)*ae,mt=new He;mt.position.set(at,Wt,.194),mt.rotation.z=-Oe,m.add(mt);const to=new z(we,P);to.rotation.x=Math.PI*.5,mt.add(to);for(let $t=0;$t<4;$t++){const oo=$t*Math.PI/2+Math.PI/4,De=new z(Te,x);De.position.set(Math.cos(oo)*.066,Math.sin(oo)*.066,.024),De.rotation.z=oo-Math.PI*.5,De.rotation.x=-.32,mt.add(De)}const qt=r(new Fo({color:be.clone(),emissive:be.clone(),emissiveIntensity:.3,metalness:.12,roughness:.08,clearcoat:1,clearcoatRoughness:.04,ior:1.77,reflectivity:1,envMapIntensity:1.7,flatShading:!0,transparent:!1,depthWrite:!0,opacity:1}));_e.push(qt);const Ke=new z(J,qt);Ke.position.set(0,0,.02),Ke.rotation.x=Math.PI*.5,Ke.rotation.y=Math.PI/8,Ke.scale.set(.95,1,1.24),mt.add(Ke),Je.push(Ke);const xt=i(new Zo({map:d,color:new E("#C4B5FD"),transparent:!0,opacity:0,blending:ho,depthWrite:!1}));pt.push(xt);const ut=new z(Le,xt);ut.position.set(0,0,.056),ut.userData.skipMorphSample=!0,ut.userData.skipSurfaceSample=!0,mt.add(ut),Pe.push(ut)}const A=new He;A.position.set(0,2.22,.16),u.add(A);const Q=a(sl()),Be=r(new re({color:1447462,metalness:.92,roughness:.24,normalMap:e.brushedNormal,normalScale:new C(.1,.1),envMapIntensity:1.35,transparent:!1,depthWrite:!0,opacity:1})),Ne=new z(Q,Be);A.add(Ne);const Ge=a(new eo(.022,.022,.228,6)),X=new z(Ge,x);X.rotation.z=Math.PI*.5,X.position.set(0,.048,-.085),A.add(X);const je=a(new mi(.024,.125,4)),L=new z(je,x);L.position.set(0,-.078,.098),L.rotation.set(0,Math.PI*.25,Math.PI),A.add(L);const xe=a(new Ft(.016,.096,.014)),G=r(new re({color:10192885,emissive:new E("#9B87F5"),emissiveIntensity:.95,metalness:.35,roughness:.16,transparent:!1,depthWrite:!0,opacity:1})),he=new z(xe,G);he.position.set(0,.012,.132),A.add(he);const Ye=a(new wo(.11,.22)),ke=i(new Zo({map:d,color:new E("#C4B5FD"),transparent:!0,opacity:.22,blending:ho,depthWrite:!1})),ze=new z(Ye,ke);ze.position.set(0,.01,.144),ze.userData.skipMorphSample=!0,ze.userData.skipSurfaceSample=!0,A.add(ze);const $e=[new C(1.18,-.068),new C(1.262,-.068),new C(1.282,-.044),new C(1.282,.044),new C(1.26,.072),new C(1.21,.072),new C(1.196,.046),new C(1.18,.038),new C(1.18,-.068)],Fe=a(new yo($e,72)),H=r(new re({color:2499646,metalness:.92,roughness:.24,normalMap:e.brushedNormal,normalScale:new C(.12,.12),envMapIntensity:1.3,transparent:!1,depthWrite:!0,opacity:1})),ie=new z(Fe,H);ie.rotation.x=Math.PI*.5,f.add(ie);const ue=[new C(.86,-.014),new C(.94,-.014),new C(.94,.014),new C(.86,.014),new C(.86,-.014)],Ce=a(new yo(ue,60)),se=r(new re({color:1578539,metalness:.9,roughness:.3,normalMap:e.brushedNormal,normalScale:new C(.09,.09),envMapIntensity:1.15,transparent:!1,depthWrite:!0,opacity:1})),We=new z(Ce,se);We.rotation.x=Math.PI*.5,We.position.z=-.092,y.add(We);const ht=a(Ia(.21,.92,.018,.004)),Qe=new z(ht,se);Qe.position.z=-.092,Qe.rotation.z=Math.PI/3,y.add(Qe);const gt=a(Ji()),Ue=r(new re({color:9271519,emissive:new E("#5A43B5"),emissiveIntensity:.22,metalness:.92,roughness:.2,envMapIntensity:1.45,transparent:!1,depthWrite:!0,opacity:1})),Ae=new z(gt,Ue);M.add(Ae);const Ve=a(el()),Mt=new z(Ve,x);b.add(Mt);const dt=a(tl()),Tt=r(new re({color:10920396,emissive:new E("#6E56CF"),emissiveIntensity:.16,metalness:.94,roughness:.22,envMapIntensity:1.35,transparent:!1,depthWrite:!0,opacity:1})),lt=new z(dt,Tt);lt.position.z=.016,b.add(lt);const yt=a(Ia(.22,.94,.02,.005)),Gt=new z(yt,x);Gt.position.z=.048,y.add(Gt);const Xt=a(new eo(.022,.022,.016,10));for(let K=0;K<3;K++){const Oe=K/3*Math.PI*2,at=new z(Xt,D);at.rotation.x=Math.PI*.5,at.position.set(-Math.sin(Oe)*.895,Math.cos(Oe)*.895,.062),y.add(at)}const wt=a(new Qo(.132,.017,12,36)),Nt=new z(wt,x);Nt.position.z=.06,y.add(Nt);const ye=a(new Ft(.02,.046,.028));for(let K=0;K<4;K++){const Oe=K*Math.PI/2+Math.PI/4,at=new z(ye,x);at.position.set(Math.cos(Oe)*.122,Math.sin(Oe)*.122,.072),at.rotation.z=Oe-Math.PI*.5,at.rotation.x=-.34,y.add(at)}const Pt=a(Ea(.118,.064,.048,.056)),B=r(new Fo({color:new E("#5B2E91"),emissive:new E("#9B87F5"),emissiveIntensity:.44,metalness:.12,roughness:.08,clearcoat:1,clearcoatRoughness:.04,ior:1.77,reflectivity:1,envMapIntensity:1.75,flatShading:!0,transparent:!1,depthWrite:!0,opacity:1})),fe=new z(Pt,B);fe.position.z=.058,fe.rotation.x=Math.PI*.5,fe.rotation.y=Math.PI/8,y.add(fe);const oe=a(new wo(.46,.46)),Ie=i(new Zo({map:d,color:new E("#9B87F5"),transparent:!0,opacity:.24,blending:ho,depthWrite:!1})),nt=new z(oe,Ie);nt.position.z=.018,nt.userData.skipMorphSample=!0,nt.userData.skipSurfaceSample=!0,y.add(nt);const Ct=a(new Qo(1.045,.014,10,64,Math.PI*1.35)),bt=r(new re({color:10192885,emissive:new E("#6E56CF"),emissiveIntensity:.52,metalness:.78,roughness:.2,envMapIntensity:1.25,transparent:!1,depthWrite:!0,opacity:1})),zt=new z(Ct,bt);v.add(zt);const Ze=a(new eo(.008,.02,.16,6)),Dt=new z(Ze,H);Dt.rotation.z=Math.PI*.5,Dt.position.set(-1.312,0,0),f.add(Dt);const ct=new z(Ze,H);ct.rotation.z=-Math.PI*.5,ct.position.set(1.312,0,0),f.add(ct);const Qt=a(new eo(.004,.015,.22,4)),Kt=new z(Qt,bt);Kt.position.set(0,1.115,0),Kt.rotation.set(0,Math.PI*.25,Math.PI),f.add(Kt);const Ot=new z(Qt,bt);Ot.position.set(0,-1.115,0),Ot.rotation.set(0,Math.PI*.25,0),f.add(Ot);const Jt=Wo({mode:St[0].modeB,span:2.6,noiseScale:.95,edgeWidth:.04,peelAmp:.11,swirlAmp:.07,peelBand:.18,direction:-1}),Lt=Wo({mode:St[0].modeB,span:2.6,noiseScale:.95,edgeWidth:.04,peelAmp:.06,swirlAmp:.035,peelBand:.16,direction:-1});for(const K of o)Ee(K,Jt,"chronometer-v2");Ee(V,Lt,"chronometer-ticks-v2");const Vo=[-1,-1,-1,-1],mo=St[0],To=St[1],Ws=Math.max(mo.pEnd-mo.pStart,1e-6),Ho=Math.max(To.pEnd-To.pStart,1e-6);function ns(K,Oe,at,Wt){const mt=K>=.2&&K<=.405;if(p.visible=mt,!mt)return;const to=Es((K-mo.pStart)/Ws),qt=Es((K-To.pStart)/Ho);let Ke=0,xt=mo.modeB,ut=-1;K<=mo.pEnd?(Ke=1-So(to).assembleB,xt=mo.modeB,ut=-1):K>=To.pStart&&(Ke=So(qt).dissolveA,xt=To.modeA,ut=1);const $t=$i(K),oo=$t*Math.PI*.5,De=No(mo.pStart,mo.pEnd,K),Xe=No(To.pStart,To.pEnd,K),At=(1-De)*-.72,Po=Xe*.62;m.rotation.z=oo+At+Po;const fo=Es((K-.244)/(.354-.244));f.rotation.z=-oo*.4-At*.45,f.rotation.x=Math.sin(fo*Math.PI*2+Oe*.34)*.14*(1-Xe*.68),f.rotation.y=Math.cos(fo*Math.PI*2+Oe*.26)*.17*(1-Xe*.68),y.rotation.z=-oo*.16-Oe*.08;const Ut=Oe*4,Bo=Ut-Math.floor(Ut),Yn=Math.floor(Ut)+No(0,.35,Bo);M.rotation.z=-Yn*(Math.PI*2/15)*.5,b.rotation.z=.28*Math.sin(Oe*2.4),v.rotation.z=oo*.28+Oe*.12;const as=ys(K),_o=ro(-.08,-Math.PI*.36,Xe);l.rotation.x=_o+at.smoothY*.14*as,l.rotation.y=at.smoothX*.2*as,l.rotation.z=-at.smoothX*.05*as;const dn=Wt?.56:.8,mn=ro(.84,1,De),fn=ro(1,1.16,Xe);p.scale.setScalar(dn*mn*fn);const Xn=Wt?0:ro(0,.32,Xe),qn=Wt?ro(.68,.62,Xe):ro(.06,.14,Xe),vn=ro(-.28,0,De)+ro(0,-.18,Xe);p.position.set(Xn,qn,vn);const ya=2.6;Jt.uMorphAmount.value=Ke,Jt.uMorphMode.value=xt,Jt.uMorphDirection.value=ut,Jt.uMorphSpan.value=ya,Jt.uMorphCenter.value.copy(p.position),Lt.uMorphAmount.value=Ke,Lt.uMorphMode.value=xt,Lt.uMorphDirection.value=ut,Lt.uMorphSpan.value=ya,Lt.uMorphCenter.value.copy(p.position);const $n=Es(1-Ke*1.25),jr=.12+.035*Math.sin(Oe*2.8);let Vs=0;for(let Do=0;Do<4;Do++){const Kr=Math.abs($t-Do),Lo=Es(1-Kr*1.55);if(Lo>Vs&&(Vs=Lo),Math.abs(Lo-Vo[Do])>1e-4){it.copy(be).lerp(et,Lo);const jn=_e[Do];jn.color.copy(it),jn.emissive.copy(it),jn.emissiveIntensity=ro(.3,1.18,Lo),Vo[Do]=Lo}const Zn=1+Lo*jr;Je[Do].scale.set(.95*Zn,1*Zn,1.24*Zn);const Jr=pt[Do];Jr.opacity=Lo*.68*$n;const ei=ro(.75,1.22+.08*Math.sin(Oe*3.2),Lo);Pe[Do].scale.setScalar(ei)}it.copy(be).lerp(et,Vs),G.color.copy(it),G.emissive.copy(it),G.emissiveIntensity=ro(.55,1.45,Vs),ke.opacity=ro(.14,.56,Vs)*$n;const Qr=.2+.08*(1-No(0,.45,Bo));Ie.opacity=Qr*$n,B.emissiveIntensity=.4+.14*(1-No(0,.45,Bo))}function Us(){for(const K of t)K.dispose();for(const K of s)K.dispose();for(const K of n)K.dispose()}return{group:p,update:ns,dispose:Us}}const yn=["oct-3d-drusen","energy-management-system","icu-los-predictor","ride-sharing-app","fpga-mmx-embedded","tropical-grandprix"],us=St[4],Rs=St[5],al=us.pStart-.005,rl=Rs.pEnd+.005,il=us.pStart,ll=.775,Ra=.765,Na=.81,cl=.765,hl=.79,ul=.875,pl=.895,dl=1.65,so=2.45,Go=1.18,Ro=1.82,ka=.58,ml=.78,fl=.18,Fa=.24,vl=.95,gl=.32,Ml=.35,yl=.32,Ba=1.15,Qn=.26,_a=.24,Da=.2,La=.5,wl=new E("#9B87F5"),bl=new E("#C4B5FD");function Ko(e){return e<0?0:e>1?1:e}function Zt(e,t,s){return e+(t-e)*s}function ks(e,t,s){const o=Ko((s-e)/Math.max(t-e,1e-6));return o*o*(3-2*o)}function Sl(e,t,s){const o=Ko((s-e)/Math.max(t-e,1e-6));return o*o*o*(o*(o*6-15)+10)}function Bs(e,t){const s=e.attributes.position;for(let o=0;o<s.count;o++){const n=s.getX(o),a=s.getY(o),i=s.getZ(o),r=n/t,c=t+i;s.setXYZ(o,c*Math.sin(r),a,c*Math.cos(r)-t)}s.needsUpdate=!0,e.computeVertexNormals(),e.computeBoundingBox(),e.computeBoundingSphere()}function wn(e,t,s,o,n,a,i){const r=new Ft(e,t,s,14,2,2),c=r.attributes.position,h=t*.5,d=s*.5;for(let p=0;p<c.count;p++){let l=c.getY(p);const u=c.getZ(p);Math.abs(u)>d*.85&&Math.abs(l)>h*.85&&(l-=Math.sign(l)*o),c.setY(p,l+n),c.setZ(p,u+a)}return c.needsUpdate=!0,Bs(r,i),r}function bn(e,t,s,o,n,a,i){const r=new Ft(e,t,s,2,1,2),c=r.attributes.position,h=e*.5,d=s*.5;for(let p=0;p<c.count;p++){let l=c.getX(p);const u=c.getZ(p);Math.abs(u)>d*.85&&Math.abs(l)>h*.85&&(l-=Math.sign(l)*o),c.setX(p,l+n),c.setZ(p,u+a)}return c.needsUpdate=!0,Bs(r,i),r}function Ga(e,t,s){const o=new Bt,n=.14,a=.018;o.moveTo(-n,-a),o.lineTo(n,-a),o.lineTo(n*.82,a),o.lineTo(-n*.82,a),o.closePath();const i=new ot(o,{depth:.048,bevelEnabled:!0,bevelThickness:.006,bevelSize:.006,bevelSegments:2,curveSegments:2});return i.translate(0,e,t-.024),Bs(i,s),i}function Tl(){const t=new eo(.72,.75,2.04,120,24,!0),s=t.attributes.position;for(let o=0;o<s.count;o++){const n=s.getX(o),a=s.getY(o),i=s.getZ(o),r=Math.hypot(n,i);if(r<.001)continue;const c=Math.atan2(i,n),h=Ko((a+2.04*.5)/2.04),d=ks(0,.085,h)*(1-ks(.915,1,h)),p=.018*Math.sin(h*Math.PI),l=Math.abs(Math.sin(c*12)),u=.056*Math.pow(Math.max(l,1e-6),.85)*d,f=(r+p-u)/r;s.setX(o,n*f),s.setZ(o,i*f)}return s.needsUpdate=!0,t.computeVertexNormals(),t}function za(e){if(e){const r=[[0,0],[1.3,0],[1.34,.018],[1.34,.052],[1.29,.066],[1.24,.066],[1.24,.133],[1.18,.147],[1.08,.147],[1.08,.217],[1,.2345],[.92,.2345],[.92,.294],[.86,.3115],[0,.3115]].map(([h,d])=>new C(h,1.4865-d)).reverse(),c=new yo(r,48);return c.computeVertexNormals(),c}const s=[[0,0],[1.38,0],[1.38,.075],[1.32,.095],[1.24,.095],[1.24,.19],[1.18,.21],[1.08,.21],[1.08,.31],[1,.335],[.92,.335],[.92,.42],[.86,.445],[0,.445]].map(([n,a])=>new C(n,-1.62+a)),o=new yo(s,48);return o.computeVertexNormals(),o}function Pl(){const e=(n,a)=>{const i=new Qo(n,.018,12,96);i.rotateX(Math.PI*.5);const r=i.attributes.position,c=new Float32Array(r.count*3),h=new E;for(let d=0;d<r.count;d++){const p=Math.hypot(r.getX(d),r.getZ(d)),l=r.getY(d),u=Ko((p-(n-.018))/.036),m=1-Ko(Math.abs(l)/.018),f=Ko(u*.55+m*.45);h.copy(wl).lerp(bl,f),c[d*3]=h.r,c[d*3+1]=h.g,c[d*3+2]=h.b}return i.setAttribute("color",new rt(c,3)),i.translate(0,a,0),i},t=e(.785,1.06),s=e(.805,-1.06),o=Mo([t,s],!1);return t.dispose(),s.dispose(),o.computeBoundingBox(),o.computeBoundingSphere(),o}function xl(e){const t=new He;t.name="gallery-column-assembly",t.visible=!0;const s=[],o=[],n=L=>(s.push(L),L),a=L=>(o.push(L),L),i=Wo({mode:us.modeB,span:2.65,noiseScale:.95,edgeWidth:.04,direction:-1}),r=new He;r.name="gallery-column-core",t.add(r);const c=a(Ee(new re({color:1381414,metalness:.82,roughness:.25,normalMap:e.brushedNormal,normalScale:new C(.42,.42),roughnessMap:e.brushedRoughness,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),h=a(Ee(new re({color:7038863,emissive:3683930,emissiveIntensity:Qn,metalness:.82,roughness:.24,normalMap:e.brushedNormal,normalScale:new C(.3,.3),envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),d=a(Ee(new re({color:7038863,emissive:3683930,emissiveIntensity:Qn,metalness:.82,roughness:.24,normalMap:e.brushedNormal,normalScale:new C(.3,.3),envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),p=a(Ee(new re({color:11973329,emissive:5196659,emissiveIntensity:_a,metalness:.88,roughness:.18,normalMap:e.brushedNormal,normalScale:new C(.22,.22),envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),l=a(Ee(new re({color:16777215,vertexColors:!0,emissive:10192885,emissiveIntensity:Ba,metalness:.08,roughness:.22,envMapIntensity:.9,transparent:!1,opacity:1,depthWrite:!0}),i)),u=a(Ee(new re({color:1578028,emissive:7231183,emissiveIntensity:Da,roughness:.09,metalness:.18,envMapIntensity:1.35,transparent:!0,opacity:.36,depthWrite:!1}),i)),m=a(Ee(new re({color:10192885,emissive:7231183,emissiveIntensity:La,roughness:.2,metalness:.1,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),f=Tl(),y=za(!1),M=za(!0),b=n(Mo([f,y,M],!1));f.dispose(),y.dispose(),M.dispose(),b.computeBoundingBox(),b.computeBoundingSphere();const v=new z(b,c);v.name="column-fluted-obsidian",r.add(v);const g=n(Pl()),w=new z(g,l);w.name="column-lighting-coves",r.add(w);const S=new Qo(1.242,.013,8,48);S.rotateX(Math.PI*.5);const T=new Qo(.925,.012,8,48);T.rotateX(Math.PI*.5);const P=[S.clone().translate(0,-1.43,0),T.clone().translate(0,-1.2,0),T.clone().translate(0,1.192,0),S.clone().translate(0,1.353,0)];S.dispose(),T.dispose();const x=n(Mo(P,!1));for(const L of P)L.dispose();x.computeBoundingBox(),x.computeBoundingSphere();const R=new z(x,d);R.name="column-trim-rings",r.add(R);const F=n(new Qo(1.322,.0085,8,48));F.rotateX(Math.PI*.5),F.translate(0,1.477,0),F.computeBoundingBox(),F.computeBoundingSphere();const _=new z(F,p);_.name="column-top-chamfer-ring",r.add(_);const k=n(new eo(.84,.86,2.38,48,1,!0)),$=new z(k,u);$.name="column-smoked-glass-core",r.add($);const D=n(new eo(.18,.18,2.48,24,1)),ne=new z(D,m);ne.name="column-amethyst-light-rod",r.add(ne);const U=new He;U.name="gallery-panels-group",t.add(U);const ve=n(new wo(Go,Ro,14,1));ve.translate(0,0,.008),Bs(ve,so);const W=n(new Ft(Go+.04,Ro+.04,.036,14,1,1));W.translate(0,0,-.015),Bs(W,so);const Se=wn(Go+.088,.038,.064,.008,Ro*.5+.019,-.01,so),le=wn(Go+.088,.038,.064,.008,-.929,-.01,so),ge=bn(.038,Ro,.064,.008,-.615,-.01,so),N=bn(.038,Ro,.064,.008,Go*.5+.025,-.01,so),ee=n(Mo([Se,le,ge,N],!1));Se.dispose(),le.dispose(),ge.dispose(),N.dispose(),ee.computeBoundingBox(),ee.computeBoundingSphere();const j=wn(Go+.022,.012,.024,.004,Ro*.5+.004,.008,so),Me=wn(Go+.022,.012,.024,.004,-.914,.008,so),V=bn(.012,Ro-.004,.024,.004,-.595,.008,so),q=bn(.012,Ro-.004,.024,.004,Go*.5+.005,.008,so),ce=n(Mo([j,Me,V,q],!1));j.dispose(),Me.dispose(),V.dispose(),q.dispose(),ce.computeBoundingBox(),ce.computeBoundingSphere();const pe=Ga(Ro*.5+.034,-.014,so),de=Ga(-.9440000000000001,-.014,so),Z=n(Mo([pe,de],!1));pe.dispose(),de.dispose(),Z.computeBoundingBox(),Z.computeBoundingSphere();const J=new Ft(Go-.06,.008,.012,14,1,1);J.translate(0,0,.014),Bs(J,so);const me=Ro*.5-.002,we=J.clone().translate(0,me,0),Te=J.clone().translate(0,-me,0);J.dispose();const Le=n(Mo([we,Te],!1));we.dispose(),Te.dispose(),Le.computeBoundingBox(),Le.computeBoundingSphere();const _e=a(Ee(new re({color:921375,emissive:1578028,emissiveIntensity:.24,roughness:.12,metalness:.2,envMapIntensity:1.3,transparent:!1,opacity:1,depthWrite:!0}),i)),Je=a(Ee(new re({color:2499899,metalness:.88,roughness:.28,normalMap:e.brushedNormal,normalScale:new C(.35,.35),roughnessMap:e.brushedRoughness,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),pt=a(Ee(new re({color:12104916,metalness:.92,roughness:.18,normalMap:e.brushedNormal,normalScale:new C(.24,.24),roughnessMap:e.brushedRoughness,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),Pe=new vt(ee,Je,yn.length);Pe.name="gallery-panel-frames",Pe.userData={morphSampleWeight:2},Pe.instanceMatrix.setUsage(uo),Pe.frustumCulled=!1,U.add(Pe);const ae=new vt(ce,pt,yn.length);ae.name="gallery-panel-inner-trim",ae.userData={morphSampleWeight:2},ae.instanceMatrix.setUsage(uo),ae.frustumCulled=!1,U.add(ae);const be=new vt(Z,h,yn.length);be.name="gallery-panel-clasps",be.instanceMatrix.setUsage(uo),be.frustumCulled=!1,U.add(be);const et=yn.map((L,xe)=>{const G=new He;G.name=`gallery-monolith-${L}`,U.add(G);const he=e.panelTextures[L]??null,Ye=a(Ee(new Fo({map:he,emissiveMap:he,emissive:new E(16777215),emissiveIntensity:ka,roughness:.24,metalness:.06,clearcoat:.88,clearcoatRoughness:.14,envMapIntensity:.85,transparent:!1,opacity:1,depthWrite:!0}),i)),ke=a(Ee(new re({color:10328757,emissive:7231183,emissiveIntensity:Fa,metalness:.85,roughness:.22,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),ze=new z(ve,Ye);ze.name=`gallery-panel-${L}`,ze.userData={projectId:L,panelIndex:xe,morphSampleWeight:2},G.add(ze);const $e=new z(W,_e);$e.name=`gallery-backing-${L}`,G.add($e);const Fe=new z(Le,ke);Fe.name=`gallery-fillets-${L}`,G.add(Fe);const H=(xe-2.5)*(Math.PI/3);return{root:G,frontMesh:ze,frontMat:Ye,accentMat:ke,cylAngle:H,hoverAmount:0}}),it=et.map(L=>L.frontMesh);let A=-1,Q=0,Be=null;function Ne(){return it}function Ge(L){A=L}function X(L,xe,G,he){if(L<al||L>rl){t.visible=!1,Be=xe;return}t.visible=!0;const Ye=Be===null?.016:Math.min(Math.max(xe-Be,.001),.05);Be=xe;const ke=Sl(il,ll,L),ze=ks(Ra,Na,L),$e=ks(cl,hl,L)*(1-ks(ul,pl,L)),Fe=Zt(-Math.PI*1.1,0,ke),H=Zt(-2.2,0,ke),ie=he?.72:1,ue=he?.55:.22;if(i.uMorphSpan.value=he?2.85:2.65,L<Rs.pStart){const Ue=Math.max(us.pEnd-us.pStart,1e-6),Ae=Ko((L-us.pStart)/Ue),{assembleB:Ve}=So(Ae);i.uMorphAmount.value=1-Ve,i.uMorphMode.value=us.modeB,i.uMorphDirection.value=-1,i.uMorphCenter.value.set(0,Zt(H,ue,ke),0)}else{const Ue=Math.max(Rs.pEnd-Rs.pStart,1e-6),Ae=Ko((L-Rs.pStart)/Ue),{dissolveA:Ve}=So(Ae);i.uMorphAmount.value=Ve,i.uMorphMode.value=Rs.modeA,i.uMorphDirection.value=1,i.uMorphCenter.value.set(0,ue,0)}const Ce=Zt(1,yl,ze),se=ie*Zt(1,.86,ze);r.visible=!0,r.position.set(0,H,Zt(0,-2.85,ze)),r.rotation.y=Fe+xe*.08*(1-ze*.55),r.scale.set(se,se,se),d.emissiveIntensity=Qn*Ce,p.emissiveIntensity=_a*Ce,l.emissiveIntensity=(Ba+.06*Math.sin(xe*1.65))*Ce,u.emissiveIntensity=(Da+.04*Math.sin(xe*1.8))*Ce,m.emissiveIntensity=(La+.05*Math.sin(xe*2.1))*Ce;const We=1-Math.exp(-10*Ye),ht=A>=0&&A<et.length?1:0;Q=Zt(Q,ht,We);for(let Ue=0;Ue<et.length;Ue++){const Ae=et[Ue],Ve=Ue===A?1:0;Ae.hoverAmount=Zt(Ae.hoverAmount,Ve,We);const Mt=.004*Math.abs(Ue-2.5),dt=ks(Ra+Mt,Na+Mt,L),Tt=Ae.cylAngle+Fe,lt=dl*ie,yt=lt*Math.sin(Tt),Gt=H,Xt=lt*Math.cos(Tt),wt=Tt;let Nt,ye,Pt,B,fe;if(he)Nt=(Ue%3-1)*1.13,ye=Ue<3?1.72:.02,Pt=0,B=0,fe=.9;else{const Lt=(Ue-2.5)/2.5;Nt=Lt*2.72,ye=.58,Pt=Lt*Lt*.36-.22,B=-Lt*.24,fe=.84}const oe=Math.sin(dt*Math.PI),Ie=oe*(he?.32:.62),nt=oe*(he?.14:.22);let Ct=Zt(yt,Nt,dt),bt=Zt(Gt,ye,dt)+nt,zt=Zt(Xt,Pt,dt)+Ie;const Ze=Zt(wt,B,dt);bt+=Math.sin(xe*.95+Ue*.85)*.018*dt;const Dt=Ae.hoverAmount*$e,ct=gl*Dt;Ct+=Math.sin(Ze)*ct,zt+=Math.cos(Ze)*ct;const Qt=Ze*(1-Ml*Dt),Kt=Zt(ie,fe,dt);Ae.root.position.set(Ct,bt,zt),Ae.root.rotation.set(0,Qt,0),Ae.root.scale.set(Kt,Kt,Kt),Ae.root.updateMatrix(),Pe.setMatrixAt(Ue,Ae.root.matrix),ae.setMatrixAt(Ue,Ae.root.matrix),be.setMatrixAt(Ue,Ae.root.matrix);const Ot=Math.max(0,Q-Ae.hoverAmount)*$e,Jt=1-fl*Ot;Ae.frontMat.emissiveIntensity=Zt(ka*Jt,ml,Dt),Ae.accentMat.emissiveIntensity=Zt(Fa*Jt,vl,Dt)}Pe.instanceMatrix.needsUpdate=!0,ae.instanceMatrix.needsUpdate=!0,be.instanceMatrix.needsUpdate=!0;const Qe=ys(L),gt=(G.active?1:.45)*Qe;t.rotation.y=G.smoothX*.052*gt,t.rotation.x=-G.smoothY*.03*gt}function je(){Pe.dispose(),ae.dispose(),be.dispose();for(const L of s)L.dispose();for(const L of o)L.dispose()}return{group:t,update:X,dispose:je,getInteractiveMeshes:Ne,setHoveredIndex:Ge}}const Al=`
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
`,Cl=`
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
`,xo=8,Hs=96,Io=1.04,Kn=3.5*Io,ps=St[5],Il=Math.max(ps.pEnd-ps.pStart,1e-6),Oa=[-3.5*Io,-2.5*Io,-1.5*Io,-.5*Io,.5*Io,1.5*Io,2.5*Io,3.5*Io],Jn=[{place:"Accelerator",name:"Innovation Labs",height:.68},{place:"Paper",name:"IEEE ICASC",height:.82},{place:"Third",name:"START Hack",height:1},{place:"First",name:"HRT Trading",height:1.24},{place:"Second",name:"HRT Algo",height:1.12},{place:"Best project",name:"TU Sofia",height:.92},{place:"Finale",name:"TUM.ai EHL",height:.82},{place:"National",name:"FTC Robotics",height:.68}],El=.95,Js=384,ca=128;function Rl(e,t){const s=document.createElement("canvas");s.width=Js,s.height=ca;const o=new es(s);o.colorSpace=ss;const n=new Ir({map:o,transparent:!0,depthTest:!1,depthWrite:!1,fog:!1,sizeAttenuation:!1,opacity:0}),a=new Er(n);return a.center.set(.5,0),a.renderOrder=20,a.userData.skipMorphSample=!0,a.userData.skipSurfaceSample=!0,{sprite:a,draw(i){const r=s.getContext("2d");r&&(r.clearRect(0,0,Js,ca),r.textAlign="center",r.fillStyle="#ECEAF4",r.font="500 58px 'Cormorant Garamond', Georgia, serif",r.fillText(e,Js/2,i?112:62),i||(r.fillStyle="#C4B5FD",r.font="500 34px 'JetBrains Mono', ui-monospace, Menlo, monospace",r.fillText(t,Js/2,112)),o.needsUpdate=!0)},dispose(){o.dispose(),n.dispose()}}}function Wa(e){return e>=1?1:1-Math.pow(2,-10*e)}function Nl(){const t=new Bt;t.moveTo(-5.65,-.058),t.lineTo(-4.15,.012),t.lineTo(-1.85,.052),t.lineTo(0,.072),t.lineTo(1.85,.052),t.lineTo(4.15,.012),t.lineTo(5.65,-.058),t.lineTo(5.25,-.155),t.lineTo(2.4,-.21),t.lineTo(0,-.24),t.lineTo(-2.4,-.21),t.lineTo(-5.25,-.155),t.closePath();const s=new ot(t,{depth:1.16,bevelEnabled:!0,bevelThickness:.065,bevelSize:.055,bevelOffset:0,bevelSegments:2,curveSegments:12});s.translate(0,0,-.58);const o=s.getAttribute("uv");if(o){for(let n=0;n<o.count;n++)o.setXY(n,o.getX(n)*.24,o.getY(n)*.24);o.needsUpdate=!0}return s.computeVertexNormals(),s}function kl(){const e=new Bt;e.moveTo(-.134,0),e.lineTo(-.11,.98),e.lineTo(.112,.78),e.lineTo(.134,0),e.closePath();const t=new ot(e,{depth:.2,bevelEnabled:!0,bevelThickness:.022,bevelSize:.018,bevelOffset:0,bevelSegments:2});t.translate(0,0,-.1),t.rotateY(-Math.PI/2);const s=t.getAttribute("position");for(let o=0;o<s.count;o++){const n=s.getX(o),a=s.getY(o)+.016,i=s.getZ(o),r=Re((i+.15)/.3),c=Re(a),h=(1-r*.2)*(1-c*.16);s.setXYZ(o,n*h,a,i)}return s.needsUpdate=!0,t.computeVertexNormals(),t}function Fl(){const e=new eo(.0095,.011,.74,8,2,!1);e.scale(1,1,.65);const t=e.getAttribute("position");for(let s=0;s<t.count;s++){const o=t.getY(s)+.4,n=Re((o-.03)/.74),a=Fn.lerp(.152,.131,n);t.setY(s,o),t.setZ(s,t.getZ(s)+a)}return t.needsUpdate=!0,e.computeVertexNormals(),e}function Bl(){const e=new Gn(.05,0);return e.scale(.62,1.48,.62),e.computeVertexNormals(),e}function _l(e){const t=new He;t.name="HorizonAssembly",t.visible=!0;const s=new He;t.add(s);const o=Wo({mode:ps.modeB,span:3.6,noiseScale:.95,edgeWidth:.04,direction:-1}),n=Nl(),a=new re({color:new E(1447208),emissive:new E(591892),emissiveIntensity:.12,metalness:.88,roughness:.19,normalMap:e.brushedNormal,normalScale:new C(.18,.18),roughnessMap:e.brushedRoughness,envMapIntensity:1.55,opacity:1,depthWrite:!0});Ee(a,o,"horizon-v2");const i=new z(n,a);i.castShadow=!1,i.receiveShadow=!1,s.add(i);const r=new Ft(7.2,.045,.42),c=new re({color:new E("#17152c"),metalness:.86,roughness:.34,envMapIntensity:1.05,opacity:1,depthWrite:!0});Ee(c,o,"horizon-v2");const h=new z(r,c);h.position.set(0,-.24,-.02),s.add(h);const d=new wo(60,40);d.rotateX(-Math.PI/2);const p={uOpacity:{value:.96}},l=new It({uniforms:p,vertexShader:`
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
    `,transparent:!0,depthWrite:!1}),u=new z(d,l);u.userData.skipMorphSample=!0,u.userData.skipSurfaceSample=!0,u.position.set(0,-.024,.45),u.receiveShadow=!1,s.add(u);const m={uTime:{value:0},uIntensity:{value:0},uTickStep:{value:Io*(3.25/Kn)},uUnfurl:{value:1},uDeepColor:{value:new E("#6E56CF")},uMidColor:{value:new E("#9B87F5")},uPearlColor:{value:new E("#ECEAF4")}},f=new wo(28,12);f.rotateX(-Math.PI/2);const y=new It({uniforms:m,transparent:!0,depthWrite:!1,blending:ho,vertexShader:`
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
    `}),M=new z(f,y);M.userData.skipMorphSample=!0,M.userData.skipSurfaceSample=!0,M.position.set(0,-.015,.88),s.add(M);const b={uTime:{value:0},uIntensity:{value:0},uHaloColor:{value:new E("#6E56CF")},uMidColor:{value:new E("#9B87F5")},uCoreColor:{value:new E("#ECEAF4")}},v=new wo(24,4.2),g=new It({uniforms:b,transparent:!0,depthWrite:!1,blending:ho,vertexShader:`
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
    `}),w=new z(v,g);w.userData.skipMorphSample=!0,w.userData.skipSurfaceSample=!0,w.position.set(0,.72,-1.75),s.add(w);const S=new vs([new Y(-5.5,.025,.1),new Y(-4.15,.084,.1),new Y(-1.85,.124,.1),new Y(0,.145,.1),new Y(1.85,.124,.1),new Y(4.15,.084,.1),new Y(5.5,.025,.1)],!1,"catmullrom",.5),T=new ts(S,40,.017,8,!1),P={uIntensity:{value:0},uOpacity:{value:.42},uEdgeColor:{value:new E("#6E56CF")},uMidColor:{value:new E("#9B87F5")},uCoreColor:{value:new E("#C4B5FD")}},x=new It({uniforms:P,transparent:!0,depthWrite:!1,blending:ho,vertexShader:`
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
    `}),R=new z(T,x);R.userData.skipMorphSample=!0,R.userData.skipSurfaceSample=!0,s.add(R);const F=new ts(S,40,.0075,8,!1),_=new re({color:new E(12891645),emissive:new E(9139445),emissiveIntensity:.78,metalness:.35,roughness:.14,opacity:1,depthWrite:!0});Ee(_,o,"horizon-v2");const k=new z(F,_);s.add(k);const $=kl(),D=new re({color:new E(3881060),emissive:new E(723224),emissiveIntensity:.14,metalness:.88,roughness:.18,normalMap:e.brushedNormal,normalScale:new C(.18,.18),envMapIntensity:1.65,opacity:1,depthWrite:!0});Ee(D,o,"horizon-v2");const ne=new vt($,D,xo);ne.instanceMatrix.setUsage(uo),ne.castShadow=!1,ne.receiveShadow=!1,s.add(ne);const U=new Ft(.32,.055,.36),ve=new re({color:new E(2630982),metalness:.88,roughness:.26,envMapIntensity:1.5,opacity:1,depthWrite:!0});Ee(ve,o,"horizon-v2");const W=new vt(U,ve,xo);W.instanceMatrix.setUsage(uo),s.add(W);const Se=Fl(),le=new re({color:new E(12891645),emissive:new E(10192885),emissiveIntensity:.62,metalness:.25,roughness:.22,opacity:1,depthWrite:!0});Ee(le,o,"horizon-v2");const ge=new vt(Se,le,xo);ge.instanceMatrix.setUsage(uo),s.add(ge);const N=Bl(),ee=new Fo({color:new E("#C4B5FD"),emissive:new E("#9B87F5"),emissiveIntensity:.92,metalness:.14,roughness:.08,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.65,opacity:1,depthWrite:!0});Ee(ee,o,"horizon-v2");const j=new vt(N,ee,xo);j.instanceMatrix.setUsage(uo),j.castShadow=!1,j.receiveShadow=!1,s.add(j);const Me=new wo(.24,1);Me.translate(0,.5,0),Me.rotateY(Math.PI);const V={uIntensity:{value:0},uColor:{value:new E("#8B74F5")}},q=new It({uniforms:V,transparent:!0,depthWrite:!1,blending:ho,vertexShader:`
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
    `}),ce=new vt(Me,q,xo);ce.userData.skipMorphSample=!0,ce.userData.skipSurfaceSample=!0,ce.instanceMatrix.setUsage(uo),s.add(ce);const pe=new jo,de=new jo,Z=new jo;Z.rotation.order="YXZ";const J=new Float32Array(xo),me=new Float32Array(xo),we=new Float32Array(xo);let Te=-1,Le=null;const _e=new Float32Array(Hs*3),Je=new Float32Array(Hs),pt=new Float32Array(Hs),Pe=new Float32Array(Hs*3),ae=[new E("#9B87F5"),new E("#C4B5FD"),new E("#9D9AB5")],be=G=>{const he=Math.sin(G*12.9898+78.233)*43758.5453;return he-Math.floor(he)};for(let G=0;G<Hs;G++){const he=be(G*3+1),Ye=be(G*3+2),ke=be(G*3+3);let ze=(he-.5)*11.6;const $e=Ye*2.2-.35,Fe=(ke-.5)*3.4-.4;ze<-1.8&&$e>.9&&(ze=Math.abs(ze)),_e[G*3]=ze,_e[G*3+1]=$e,_e[G*3+2]=Fe,Je[G]=be(G+101)*Math.PI*2,pt[G]=.045+be(G+211)*.055;const H=ae[G%ae.length];Pe[G*3]=H.r,Pe[G*3+1]=H.g,Pe[G*3+2]=H.b}const et=new bo;et.setAttribute("position",new rt(_e,3)),et.setAttribute("color",new rt(Pe,3)),et.setAttribute("aPhase",new rt(Je,1)),et.setAttribute("aSpeed",new rt(pt,1));const it=typeof window<"u"&&Number.isFinite(window.devicePixelRatio)?window.devicePixelRatio:1,A=Math.min(Math.max(it,1),2),Q={uTime:{value:0},uOpacity:{value:0},uPointScale:{value:38*A},uParticleMap:{value:e.particle}},Be=new It({uniforms:Q,transparent:!0,depthWrite:!1,blending:ho,vertexShader:`
      ${Al}
      ${Cl}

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
    `}),Ne=new fi(et,Be);Ne.userData.skipMorphSample=!0,Ne.userData.skipSurfaceSample=!0,t.add(Ne);const Ge=Jn.map(G=>Rl(G.place,G.name));let X=!1;const je=G=>{X=G;for(const he of Ge)he.draw(G)};for(const G of Ge)t.add(G.sprite);je(!1);let L=!1;document.fonts&&Promise.all([document.fonts.load("500 58px 'Cormorant Garamond'"),document.fonts.load("500 34px 'JetBrains Mono'")]).then(()=>{L||je(X)});let xe=-1;return{group:t,update(G,he,Ye,ke){if(G<.86){t.visible=!1;return}t.visible=!0;const ze=Re((G-ps.pStart)/Il),{assembleB:$e}=So(ze),Fe=Yt(ps.pStart,.915,G),H=Wa(Fe),ie=Yt(.915,1,G),ue=1-Yt(.985,1,G)*.12,Ce=Math.sin(Re((G-ps.pStart)/.052)*Math.PI),se=ke?.66:1,We=ke?.41:1,ht=.94+.06*H;s.scale.setScalar(se*ht);const Qe=We*Fn.lerp(.46,1,H);i.scale.set(Qe,1,1),h.scale.set(Qe,1,1),R.scale.set(Qe,1,1),k.scale.set(Qe,1,1);const gt=ke?.14:-.1-ie*.04,Ue=ke?Fn.lerp(.5,.4,H):Fn.lerp(.32,.24,H)-ie*.015,Ae=ys(G),Ve=.035*(1-ie*.35)*Ae,Mt=Ye.smoothX*Ve,dt=Ue+Ye.smoothY*(Ve*.55);s.position.set(0,gt,0),s.rotation.set(dt,Mt,0),o.uMorphMode.value=ps.modeB,o.uMorphDirection.value=-1,o.uMorphAmount.value=1-$e,o.uMorphCenter.value.set(0,ke?.14:-.1,0),a.emissiveIntensity=.12*ue,D.emissiveIntensity=.14*ue,p.uOpacity.value=.96*Fe*ue,u.visible=p.uOpacity.value>.002;const Tt=.94+Math.sin(he*1.15)*.06,lt=Fe*Tt*ue,yt=lt*.86,Gt=Fe*(.9+Math.sin(he*.72)*.08)*ue+Ce*.26;P.uIntensity.value=lt+Ce*.58,P.uOpacity.value=.42*Fe*ue,R.visible=P.uOpacity.value>.002;const Xt=ke?.5:Math.min(2.75,1.72*window.innerWidth/window.innerHeight)/Kn,wt=Io*Xt;m.uTime.value=he,m.uIntensity.value=yt,m.uTickStep.value=wt,m.uUnfurl.value=Qe,M.visible=yt>.002,b.uTime.value=he,b.uIntensity.value=Gt,w.visible=Gt>.002,V.uIntensity.value=lt,ce.visible=lt>.002,_.emissiveIntensity=(.78*Tt+Ce*.58)*ue,le.emissiveIntensity=.62*Tt*ue,ee.emissiveIntensity=(.92*Tt+Ce*.34)*ue;const Nt=.32,ye=Math.min(G,.94);if(Math.abs(ye-Te)>1e-5||ke!==Le||Xt!==xe){xe=Xt,Te=ye,Le=ke;for(let oe=0;oe<xo;oe++){const Ie=Oa[oe]*Xt,Ct=Math.abs(Oa[oe])/Kn*.35,bt=Yt(.878+Ct*.016,.916+Ct*.012,G),zt=Wa(bt),Ze=Jn[oe].height*Math.max(.001,zt);we[oe]=Ie,J[oe]=Ze,me[oe]=zt,pe.position.set(Ie,0,-.02),pe.rotation.set(0,Nt,0),pe.scale.set(1,Ze,1),pe.updateMatrix(),ne.setMatrixAt(oe,pe.matrix),ge.setMatrixAt(oe,pe.matrix),pe.position.set(Ie,.018,-.02),pe.rotation.set(0,Nt,0),pe.scale.set(1,Math.max(.001,zt),1),pe.updateMatrix(),W.setMatrixAt(oe,pe.matrix),Z.position.set(Ie,-.011,.56),Z.rotation.set(Math.PI/2,Nt,0),Z.scale.set(1,Ze*.9,1),Z.updateMatrix(),ce.setMatrixAt(oe,Z.matrix)}ne.instanceMatrix.needsUpdate=!0,W.instanceMatrix.needsUpdate=!0,ge.instanceMatrix.needsUpdate=!0,ce.instanceMatrix.needsUpdate=!0}for(let oe=0;oe<xo;oe++){const Ie=J[oe]+.13+.04*Math.sin(he*.85+oe*.9),nt=Math.max(.001,me[oe]);de.position.set(we[oe],Ie,-.02),de.rotation.set(0,Nt+he*.32+oe*.42,0),de.scale.setScalar(nt),de.updateMatrix(),j.setMatrixAt(oe,de.matrix)}j.instanceMatrix.needsUpdate=!0,ke!==X&&je(ke);const Pt=Yt(.914,.934,G),B=(ke?34:46)*(ke?.89:.768)/window.innerHeight;s.updateMatrix();for(let oe=0;oe<xo;oe++){const{sprite:Ie}=Ge[oe];Ie.visible=Pt>.01&&(!ke||Jn[oe].height>El),Ie.visible&&(Ie.position.set(we[oe],J[oe]+.27,-.02).applyMatrix4(s.matrix),Ie.scale.set(B*Js/ca,B,1),Ie.material.opacity=Pt)}const fe=Fe*.34*ue;Q.uTime.value=he,Q.uOpacity.value=fe,Ne.visible=fe>.002,Ne.position.x=Ye.smoothX*.18*Ae,Ne.position.y=Ye.smoothY*.08*Ae},dispose(){L=!0;for(const G of Ge)G.dispose();n.dispose(),a.dispose(),r.dispose(),c.dispose(),d.dispose(),l.dispose(),f.dispose(),y.dispose(),v.dispose(),g.dispose(),T.dispose(),x.dispose(),F.dispose(),_.dispose(),$.dispose(),D.dispose(),U.dispose(),ve.dispose(),Se.dispose(),le.dispose(),N.dispose(),ee.dispose(),Me.dispose(),q.dispose(),et.dispose(),Be.dispose()}}}const go=18,Ua=12,Va=24,On=[-.76,0,.76],Wn=.035,Dl=.036,Bn=.28,Ha=.065,ha=.46,Wr=.14,Ll=.085,Gl=ha*.5+Wr,zl=3.8,Ol="monolith-glass-diffraction-v1",ua=[[.03,-1.78],[.34,-1.78],[.54,-1.56],[.54,-.96],[.46,-.82],[.46,-.46],[.56,-.32],[.56,.34],[.46,.48],[.46,.84],[.54,.98],[.54,1.54],[.24,1.78],[.03,1.78]],Un=[[.03,1.78],[.03,.88],[.18,.72],[.18,-.72],[.03,-.88],[.03,-1.78]];function va(e,t){const s=Mo(e,!1);for(const o of e)o.dispose();if(!s)throw new Error(`MonolithAssembly: failed to merge ${t}`);return s}function Ur(e,t){const s=Math.abs(e);let o=0;s<=Bn?o=Ha*Re((s-.03)/(Bn-.03)):o=Ha*Re((.56-s)/(.56-Bn));let n=0;for(let a=0;a<On.length;a++){const i=Math.abs(t-On[a]);if(i<Wn){const r=1-i/Wn;r>n&&(n=r)}}return o-n*Dl}function Sn(e,t,s){const o=e.attributes.position,n=e.attributes.uv,a=Math.floor(o.count/3),i=[],r=[],c=!!n,h=1e-6,d=(l,u,m,f,y)=>{i.push(l,u,m),c&&r.push(f,y)};for(let l=0;l<a;l++){const u=l*3,m=u+1,f=u+2,y=[[o.getX(u),o.getY(u),o.getZ(u),c?n.getX(u):0,c?n.getY(u):0,(t===0?o.getX(u):o.getY(u))-s],[o.getX(m),o.getY(m),o.getZ(m),c?n.getX(m):0,c?n.getY(m):0,(t===0?o.getX(m):o.getY(m))-s],[o.getX(f),o.getY(f),o.getZ(f),c?n.getX(f):0,c?n.getY(f):0,(t===0?o.getX(f):o.getY(f))-s]],M=[],b=[];for(let W=0;W<3;W++)y[W][5]>=h?M.push(W):y[W][5]<=-h&&b.push(W);if(M.length===0||b.length===0){for(let W=0;W<3;W++)d(y[W][0],y[W][1],y[W][2],y[W][3],y[W][4]);continue}let v=-1;if(M.length===1&&b.length===2?v=M[0]:b.length===1&&M.length===2&&(v=b[0]),v===-1){const W=M[0]!==0&&b[0]!==0?0:M[0]!==1&&b[0]!==1?1:2,Se=(W+1)%3,le=(W+2)%3,ge=y[W],N=y[Se],ee=y[le],j=N[5]/(N[5]-ee[5]),Me=N[0]+(ee[0]-N[0])*j,V=N[1]+(ee[1]-N[1])*j,q=N[2]+(ee[2]-N[2])*j,ce=N[3]+(ee[3]-N[3])*j,pe=N[4]+(ee[4]-N[4])*j;d(ge[0],ge[1],ge[2],ge[3],ge[4]),d(N[0],N[1],N[2],N[3],N[4]),d(Me,V,q,ce,pe),d(ge[0],ge[1],ge[2],ge[3],ge[4]),d(Me,V,q,ce,pe),d(ee[0],ee[1],ee[2],ee[3],ee[4]);continue}const g=y[v],w=y[(v+1)%3],S=y[(v+2)%3],T=g[5]/(g[5]-w[5]),P=g[5]/(g[5]-S[5]),x=g[0]+(w[0]-g[0])*T,R=g[1]+(w[1]-g[1])*T,F=g[2]+(w[2]-g[2])*T,_=g[3]+(w[3]-g[3])*T,k=g[4]+(w[4]-g[4])*T,$=g[0]+(S[0]-g[0])*P,D=g[1]+(S[1]-g[1])*P,ne=g[2]+(S[2]-g[2])*P,U=g[3]+(S[3]-g[3])*P,ve=g[4]+(S[4]-g[4])*P;d(g[0],g[1],g[2],g[3],g[4]),d(x,R,F,_,k),d($,D,ne,U,ve),d(x,R,F,_,k),d(w[0],w[1],w[2],w[3],w[4]),d(S[0],S[1],S[2],S[3],S[4]),d(x,R,F,_,k),d(S[0],S[1],S[2],S[3],S[4]),d($,D,ne,U,ve)}const p=new bo;return p.setAttribute("position",new fs(i,3)),c&&p.setAttribute("uv",new fs(r,2)),e.dispose(),p}function Wl(e,t=.91){const s=e.attributes.position,o=s.count,n=Math.floor(o/3),a=new Float32Array(n*3),i=new Float32Array(n),r=new Map;for(let h=0;h<n;h++){const d=h*3,p=d+1,l=d+2,u=s.getX(d),m=s.getY(d),f=s.getZ(d),y=s.getX(p)-u,M=s.getY(p)-m,b=s.getZ(p)-f,v=s.getX(l)-u,g=s.getY(l)-m,w=s.getZ(l)-f,S=M*w-b*g,T=b*v-y*w,P=y*g-M*v,x=Math.hypot(S,T,P),R=h*3;x>1e-8?(a[R]=S/x,a[R+1]=T/x,a[R+2]=P/x,i[h]=x):(a[R]=0,a[R+1]=0,a[R+2]=1,i[h]=0);for(let F=0;F<3;F++){const _=d+F,k=`${Math.round(s.getX(_)*1e3)},${Math.round(s.getY(_)*1e3)},${Math.round(s.getZ(_)*1e3)}`;let $=r.get(k);$||($=[],r.set(k,$)),$.push(h)}}const c=new Float32Array(o*3);for(let h=0;h<n;h++){const d=h*3,p=a[d],l=a[d+1],u=a[d+2];for(let m=0;m<3;m++){const f=h*3+m,y=`${Math.round(s.getX(f)*1e3)},${Math.round(s.getY(f)*1e3)},${Math.round(s.getZ(f)*1e3)}`,M=r.get(y);let b=0,v=0,g=0;if(M)for(let T=0;T<M.length;T++){const P=M[T],x=P*3,R=a[x],F=a[x+1],_=a[x+2];if(p*R+l*F+u*_>=t){const k=i[P];b+=R*k,v+=F*k,g+=_*k}}const w=Math.hypot(b,v,g),S=f*3;w>1e-8?(c[S]=b/w,c[S+1]=v/w,c[S+2]=g/w):(c[S]=p,c[S+1]=l,c[S+2]=u)}}e.setAttribute("normal",new rt(c,3))}function ga(e,t=.45){const s=e.attributes.position,o=e.attributes.normal;if(!s||!o)return;let n=e.attributes.uv;(!n||n.count!==s.count)&&(n=new rt(new Float32Array(s.count*2),2),e.setAttribute("uv",n));for(let a=0;a<s.count;a++){const i=s.getX(a),r=s.getY(a),c=s.getZ(a),h=o.getX(a),d=o.getZ(a),p=(Math.abs(h)>Math.abs(d)?c:i)*t,l=r*t;n.setXY(a,p,l)}n.needsUpdate=!0}function Ul(e){const t=[...ua,...Un.slice(1,Un.length-1)],s=e===1?t:t.slice().reverse().map(([n,a])=>[-n,a]),o=new Bt;o.moveTo(s[0][0],s[0][1]);for(let n=1;n<s.length;n++)o.lineTo(s[n][0],s[n][1]);return o.closePath(),o}function Ya(e){const t=Ul(e),s=new ot(t,{depth:ha,bevelEnabled:!0,bevelThickness:Wr,bevelSize:Ll,bevelSegments:3,curveSegments:8});s.translate(0,0,-ha*.5),s.computeBoundingBox();let o=1;if(s.boundingBox){const i=s.boundingBox.max.y-s.boundingBox.min.y;i>0&&(o=zl/i,s.scale(1,o,1))}let n=s;n=Sn(n,0,e*Bn);for(let i=0;i<On.length;i++){const r=On[i];n=Sn(n,1,r-Wn),n=Sn(n,1,r),n=Sn(n,1,r+Wn)}const a=n.attributes.position;for(let i=0;i<a.count;i++){const r=a.getX(i),c=a.getY(i),h=a.getZ(i),d=qe(.18,.3,Math.abs(h));if(d>0){const p=h>=0?1:-1,l=Ur(r,c)*d;a.setZ(i,h+p*l)}}return a.needsUpdate=!0,Wl(n,.91),ga(n,.45),n.computeBoundingSphere(),{geometry:n,scaleY:o}}function Tn(e,t,s,o,n,a,i,r){const c=e.map(([l,u])=>[(l+n)*t,u*s]),h=[],d=.022;for(let l=0;l<c.length;l++){const u=c[l];if(l>0&&l<c.length-1){const m=c[l-1],f=c[l+1],y=Math.hypot(u[0]-m[0],u[1]-m[1]),M=Math.hypot(f[0]-u[0],f[1]-u[1]),b=Math.min(d,y*.28),v=Math.min(d,M*.28);y>1e-4&&h.push([u[0]-(u[0]-m[0])/y*b,u[1]-(u[1]-m[1])/y*b]),M>1e-4&&h.push([u[0]+(f[0]-u[0])/M*v,u[1]+(f[1]-u[1])/M*v])}else h.push(u)}const p=[];for(const l of[1,-1]){const u=h.map(([f,y])=>{const M=l*(Gl+a+Ur(f,y));return new Y(f,y,M)}),m=new vs(u,!1,"centripetal",.08);p.push(new ts(m,i,o,r,!1))}return va(p,"shell contour tube")}function Vl(){const t=new Bt;for(let n=0;n<6;n++){const a=n/6*Math.PI*2+Math.PI/6,i=Math.cos(a)*.36,r=Math.sin(a)*.36;n===0?t.moveTo(i,r):t.lineTo(i,r)}t.closePath();const s=new ot(t,{depth:2.32,bevelEnabled:!0,bevelThickness:.14,bevelSize:.065,bevelSegments:3,curveSegments:1});s.translate(0,0,-1.16),s.rotateX(Math.PI/2);const o=s;return o.computeVertexNormals(),o.computeBoundingSphere(),o}function Hl(){const e=[];for(let o=0;o<Ua;o++){const n=o/Ua*Math.PI*2,a=new Ft(.01,2.1,.085);a.translate(0,0,.145),a.rotateY(n),e.push(a)}const s=va(e,"diffraction ribs");return s.computeBoundingSphere(),s}function Xa(e,t,s,o){const n=e+(t-e)*.55,a=Math.min(.025,s*.32),i=[new C(e+a,-s),new C(n,-s),new C(n,-s*.62),new C(t-a,-s*.62),new C(t,-s*.62+a)],r=t+.014,c=.008;o?i.push(new C(t,-s*.24),new C(t-.032,-s*.15),new C(t-.032,s*.15),new C(t,s*.24)):i.push(new C(t,-s*.22),new C(r,-s*.22+c),new C(r,s*.22-c),new C(t,s*.22)),i.push(new C(t,s*.62-a),new C(t-a,s*.62),new C(n,s*.62),new C(n,s),new C(e+a,s),new C(e,s-a),new C(e,-s+a),new C(e+a,-s));const h=new yo(i,56);return h.computeVertexNormals(),ga(h,.45),h}function Yl(e){const t=[];for(let o=0;o<Va;o++){const n=o%6===0,a=o/Va*Math.PI*2,i=n?.068:.042,r=n?.014:.01,c=n?.028:.022,h=new Ft(r,i,c);h.translate(0,0,e-.012),h.rotateY(a),t.push(h)}const s=va(t,"ringMid notches");return s.computeBoundingSphere(),s}function Xl(){const e=new Bt;e.moveTo(-.2,-.075),e.lineTo(.16,-.075),e.lineTo(.23,-.02),e.lineTo(.23,.02),e.lineTo(.16,.075),e.lineTo(-.2,.075),e.lineTo(-.24,.032),e.lineTo(-.24,-.032),e.closePath();const t=new ot(e,{depth:.022,bevelEnabled:!0,bevelThickness:.004,bevelSize:.008,bevelSegments:1,curveSegments:1});return t.translate(0,0,-.011),t.rotateX(Math.PI/2),t.computeVertexNormals(),ga(t,.65),t}function ql(e,t,s){Ee(e,t,"glass");const o=e.onBeforeCompile;e.customProgramCacheKey=()=>Ol,e.onBeforeCompile=(n,a)=>{o.call(e,n,a),n.uniforms.uDiffTime=s,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
`)},e.needsUpdate=!0}function $l(e){const t=new He;t.name="MonolithAssembly";const s=new He;s.name="MonolithPivot",t.add(s);const o=new He;o.name="MonolithSolids",s.add(o);const n=[],a=[],i=St[0],r=Wo({mode:i.modeA,span:2.6,noiseScale:.95,edgeWidth:.04,peelAmp:.14,swirlAmp:.09,peelBand:.18,direction:1}),c={value:0},h=Ya(1),d=Ya(-1);n.push(h.geometry,d.geometry);const p=new re({color:3749976,emissive:new E("#131126"),emissiveIntensity:.2,metalness:.8,roughness:.3,normalMap:e.brushedNormal,normalScale:new C(.2,.2),roughnessMap:e.brushedRoughness,envMapIntensity:1.55,transparent:!1,opacity:1,depthWrite:!0});a.push(p),Ee(p,r);const l=new z(h.geometry,p);l.name="MonolithShellRight";const u=new z(d.geometry,p);u.name="MonolithShellLeft",o.add(u,l);const m=Tn(Un,1,h.scaleY,.011,.004,-.006,72,8),f=Tn(Un,-1,d.scaleY,.011,.004,-.006,72,8);n.push(m,f);const y=new re({color:new E("#9B87F5"),emissive:new E("#9B87F5"),emissiveIntensity:.8,roughness:.18,metalness:.22,transparent:!1,opacity:1,depthWrite:!0});a.push(y),Ee(y,r);const M=new z(m,y);M.name="MonolithInnerWaveguideRight";const b=new z(f,y);b.name="MonolithInnerWaveguideLeft",l.add(M),u.add(b);const v=Tn(ua,1,h.scaleY,.0075,.002,-.002,96,8),g=Tn(ua,-1,d.scaleY,.0075,.002,-.002,96,8);n.push(v,g);const w=new re({color:new E("#B8B4D4"),metalness:.94,roughness:.18,envMapIntensity:1.65,transparent:!1,opacity:1,depthWrite:!0});a.push(w),Ee(w,r);const S=new z(v,w);S.name="MonolithChamferRibRight";const T=new z(g,w);T.name="MonolithChamferRibLeft",l.add(S),u.add(T);const P=Vl();n.push(P);const x=new Fo({color:5324704,emissive:new E("#2a1f58"),emissiveIntensity:.32,roughness:.1,metalness:.08,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:2,transparent:!0,opacity:.74,depthWrite:!1});a.push(x),ql(x,r,c);const R=new z(P,x);R.name="OpticalGlassCore",R.renderOrder=2,o.add(R);const F=new eo(.025,.025,2.75,16);n.push(F);const _=new re({color:new E("#9B87F5"),emissive:new E("#9B87F5"),emissiveIntensity:1,roughness:.15,metalness:.1,transparent:!1,opacity:1,depthWrite:!0});a.push(_),Ee(_,r);const k=new z(F,_);k.name="OpticalCoreFilament",k.renderOrder=1,R.add(k);const $=Hl();n.push($);const D=new re({color:new E("#7C69DB"),emissive:new E("#6E56CF"),emissiveIntensity:.42,metalness:.86,roughness:.2,envMapIntensity:1.5,transparent:!1,opacity:1,depthWrite:!0});a.push(D),Ee(D,r);const ne=new z($,D);ne.name="OpticalDiffractionRibs",ne.renderOrder=1,R.add(ne);const U=Xa(.45,.62,.11,!1),ve=Xa(.49,.74,.15,!0),W=Yl(.74);n.push(U,ve,W);const Se=new re({color:new E("#2b2844"),metalness:.86,roughness:.26,normalMap:e.brushedNormal,normalScale:new C(.12,.12),roughnessMap:e.brushedRoughness,envMapIntensity:1.35,transparent:!1,opacity:1,depthWrite:!0});a.push(Se),Ee(Se,r);function le(A,Q,Be){const Ne=new z(Q,Se);return Ne.name=A,Ne.position.y=Be,o.add(Ne),Ne}const ge=le("CalibrationRingTop",U,.76),N=le("CalibrationRingMid",ve,0),ee=le("CalibrationRingBottom",U,-.76),j=new z(W,w);j.name="CalibrationRingMidNotches",N.add(j);const Me=Xl();n.push(Me);const V=new Fo({color:16777215,metalness:.85,roughness:.18,emissive:new E("#6E56CF"),emissiveIntensity:.08,clearcoat:1,clearcoatRoughness:.14,normalMap:e.brushedNormal,normalScale:new C(.08,.08),roughnessMap:e.brushedRoughness,envMapIntensity:1.65,transparent:!1,opacity:1,depthWrite:!0});a.push(V),Ee(V,r);const q=new vt(Me,V,go);q.name="SignalLamellae",q.instanceMatrix.setUsage(uo),o.add(q);const ce=new Float32Array(go),pe=new Float32Array(go),de=new Float32Array(go),Z=new Float32Array(go),J=new Float32Array(go),me=new Float32Array(go),we=new Float32Array(go),Te=new E("#2B2848"),Le=new E("#9B87F5");for(let A=0;A<go;A++){const Q=A/(go-1)-.5,Be=A/go*Math.PI*2+.35;ce[A]=Q,pe[A]=Math.cos(Be),de[A]=Math.sin(Be),Z[A]=Q*1.64,J[A]=Q*2.42,me[A]=-Be+Math.PI*.5,we[A]=Q*.32,q.setColorAt(A,A%2===1?Le:Te)}q.instanceColor&&(q.instanceColor.needsUpdate=!0);const _e=new jo,Je=new Y;let pt=Number.NaN,Pe=Number.NaN,ae=Number.NaN,be=null;function et(A,Q,Be,Ne){const Ge=Re(A);if(Ge>=.265){t.visible=!1;return}t.visible=!0;const X=Yt(.085,.17,Ge);Ne?(t.position.set(0,.92+.14*X,0),t.scale.setScalar(.72-.18*X),be=!0):be!==!1&&(t.position.set(0,.06,0),t.scale.setScalar(.9),be=!1);const je=Re((Ge-i.pStart)/(i.pEnd-i.pStart)),L=So(je).dissolveA;r.uMorphAmount.value=L,r.uMorphMode.value=i.modeA,r.uMorphDirection.value=1,t.parent?(t.updateWorldMatrix(!0,!1),t.getWorldPosition(Je)):Je.copy(t.position),r.uMorphCenter.value.copy(Je),c.value=Q;const xe=1-qe(.14,.2,Ge);s.position.y=Math.sin(Q*.85)*.055*xe;const G=ys(Ge),he=(Be.active?1:.35)*G,Ye=1-.55*X,ke=Be.smoothX*.22*he*Ye,ze=Be.smoothY*.14*he*Ye,H=(.24+.35*qe(0,.11,Ge))*(1-X)+Math.PI*X;s.rotation.y=H+ke+Math.sin(Q*.42)*.04*(1-X)*xe,s.rotation.x=ze+Math.cos(Q*.38)*.025*(1-X)*xe,y.emissiveIntensity=.8+.55*X;const ie=.015+1.265*X,ue=-.18*X;if(u.position.set(-ie,0,ue),u.rotation.z=.08*X,l.position.set(ie,0,ue),l.rotation.z=-.08*X,R.position.set(0,.06*X,.22*X),R.rotation.y=-.45*X+Q*.12,ge.position.y=.76+.58*X,ge.scale.setScalar(1+.14*X),ge.rotation.set(.22*X,Q*.18,-.14*X),N.position.y=0,N.scale.setScalar(1+.2*X),N.rotation.set(-.18*X,-Q*.14,.16*X),ee.position.y=-.76-.58*X,ee.scale.setScalar(1+.14*X),ee.rotation.set(.22*X,Q*.16,.14*X),Math.abs(Q-pt)>=1e-5||Math.abs(X-Pe)>=1e-5||Math.abs(xe-ae)>=1e-5){const se=.78*X,We=1+.2*X,ht=.014*(1-X*.5)*xe,Qe=Q*1.4,gt=Q*.7,Ue=.1*X,Ae=.26*X;for(let Ve=0;Ve<go;Ve++){const Mt=pe[Ve],dt=de[Ve],Tt=Z[Ve],lt=Math.sin(Qe+Ve*.45)*ht;_e.position.set(Mt*se,Tt+(J[Ve]-Tt)*X+lt,dt*se);const yt=we[Ve]+Math.sin(gt+Ve*.25)*.04*xe;_e.rotation.set(.18+Ue*Mt,yt+(me[Ve]-yt)*X,Ae*dt),_e.scale.set(We,1,We),_e.updateMatrix(),q.setMatrixAt(Ve,_e.matrix)}q.instanceMatrix.needsUpdate=!0,pt=Q,Pe=X,ae=xe}}function it(){for(const A of n)A.dispose();for(const A of a)A.dispose()}return{group:t,update:et,dispose:it}}const _t=1.75,Et=1.55,kt=240,Rt=210,po=kt+1,Uo=po*(Rt+1),sn=.78,nn=-1.12;function Vr(e){let t=e;return()=>{t=t+1831565813|0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function Pn(e,t){let s=Math.imul(e,374761393)+Math.imul(t,668265263);return s=Math.imul(s^s>>>13,1274126177),((s^s>>>16)>>>0)/4294967296}function xn(e,t){const s=Math.floor(e),o=Math.floor(t);let n=e-s,a=t-o;n=n*n*n*(n*(n*6-15)+10),a=a*a*a*(a*(a*6-15)+10);const i=Pn(s,o),r=Pn(s+1,o),c=Pn(s,o+1),h=Pn(s+1,o+1);return(i+(r-i)*n+(c-i)*a+(i-r-c+h)*n*a)*2-1}function un(e,t){let s=e.slice(),o=new Float32Array(Uo);const n=1/(t*2+1);for(let a=0;a<2;a++)for(const[i,r,c,h]of[[Rt+1,po,1,po],[po,Rt+1,po,1]]){const d=r-1;for(let p=0;p<i;p++){const l=p*h;let u=0;for(let m=-t;m<=t;m++)u+=s[l+Math.min(d,Math.max(0,m))*c];for(let m=0;m<r;m++)o[l+m*c]=u*n,u+=s[l+Math.min(d,m+t+1)*c]-s[l+Math.max(0,m-t)*c]}[s,o]=[o,s]}return s}function Zl(){const e=Vr(20417),t=()=>(e()+e()+e()-1.5)*1.15,s=new Float32Array(Uo),o=3.2,n=(a,i,r,c)=>{const h=c*3,d=e()*Math.PI,p=Math.cos(d),l=Math.sin(d),u=1+e()*.55,m=e()*Math.PI*2,f=.1+e()*.16,y=2.3+e()*.5,M=Math.max(0,Math.ceil((a-h+_t)/(2*_t)*kt)),b=Math.min(kt,Math.floor((a+h+_t)/(2*_t)*kt)),v=Math.max(0,Math.ceil((i-h+Et)/(2*Et)*Rt)),g=Math.min(Rt,Math.floor((i+h+Et)/(2*Et)*Rt));for(let w=v;w<=g;w++){const S=w/Rt*2*Et-Et-i;for(let T=M;T<=b;T++){const P=T/kt*2*_t-_t-a,x=(P*p+S*l)/u,R=-P*l+S*p,F=Math.atan2(R,x),_=Math.sqrt(x*x+R*R)/c*(1+f*Math.sin(3*F+m)+f*.6*Math.sin(2*F-m));if(_>3)continue;const k=r*Math.max(0,Math.exp(-.62*Math.pow(_,y))-.02);k<=0||(s[w*po+T]+=Math.pow(k,o))}}};for(let a=0;a<74;a++){const i=e(),r=.31*(.5+Math.sin(i*Math.PI)*.8),c=Math.pow(e(),1.7);n(-1.12+i*1.95+t()*r*.7,-.02+i*.72+Math.sin(i*5)*.09+t()*r,.035+c*.165,.045+c*.062+e()*.02)}for(let a=0;a<17;a++){const i=Math.pow(e(),1.5);n(-.58+t()*.42,-1.02+t()*.17,.03+i*.12,.05+i*.06)}for(let a=0;a<30;a++)n((e()*2-1)*1.55,(e()*2-1)*1.35,.015+e()*e()*.07,.035+e()*.03);for(let a=0;a<Uo;a++)s[a]=Math.pow(s[a],1/o);return un(s,2)}function jl(e){const t=un(e,3),s=un(e,9),o=new Float32Array(Uo);for(let n=0;n<Uo;n++){const a=Math.max(0,t[n]-e[n])*26+Math.max(0,s[n]-e[n])*11;o[n]=1/(1+a)}return o}function Ql(){const e=Zl(),t=un(e,5),s=un(e,11),o=Array.from({length:7},()=>new Float32Array(Uo));for(let n=0;n<=Rt;n++){const a=n/Rt*2*Et-Et;for(let i=0;i<=kt;i++){const r=i/kt*2*_t-_t,c=n*po+i,h=r/_t,d=a/Et,p=xn(r*.9+3.1,a*.9+7.7),l=xn(r*2.1+11.3,a*2.3+1.9),u=xn(r*5.2+5.9,a*6.1+4.2),m=xn(r*13+1.3,a*15+9.4),f=-.2+.1*h*h+.07*d*d+.05*h*Math.max(0,h)*(1-d)+.02*p+.006*l,y=r-.16,M=a+.32,b=y*y+M*M,v=Math.exp(-b/.072),g=Math.exp(-b/.34),w=Math.exp(-Math.pow(Math.sqrt(b)-.62,2)/.09),S=f+.052+.002*m+e[c],T=f+.052+.158+.03*g+.42*t[c]+.006*u+.0025*m,P=S+.05,x=T-P,R=.5*(T+P+Math.sqrt(x*x+9e-4)),_=f+.21+.108*(1-.72*v)+.03*g+.2*s[c]+.008*l+.003*u-R-.03,k=R+.03+.5*(_+Math.sqrt(_*_+6e-4)),$=k+.185*(1-.6*g*.35-.8*v)+.03*w+.012*l-.1*s[c],D=$+(.052+.018*h)*(1-.88*v)+.014*p*(1-v)+.002*u;o[5][c]=f,o[4][c]=S,o[3][c]=R,o[2][c]=k,o[1][c]=$,o[0][c]=Math.max(D,$+.008),o[6][c]=f-.36-.05*l-.018*u-.03*p}}return{surfaces:o,drusen:e,occlusion:o.slice(0,6).map(jl)}}const _n=64;function Kl(){const e=_n,t=Vr(77),s=new Uint8Array(e*e*e*4),o=new Float32Array(e*e*e);for(let g=0;g<o.length;g++)o[g]=t();const n=g=>Float32Array.from({length:g**3},t),a=8,i=16,r=n(a),c=n(i),h=g=>{const w=new Int32Array(e),S=new Int32Array(e),T=new Float32Array(e);for(let P=0;P<e;P++){const x=P/e*g;w[P]=Math.floor(x),S[P]=(w[P]+1)%g;const R=x-w[P];T[P]=R*R*(3-2*R)}return{a:w,b:S,f:T}},d=h(a),p=h(i),l=(g,w,S,T,P,x)=>{const R=S.f[T],F=S.f[P],_=S.f[x],k=(ne,U)=>{const ve=(U*w+ne)*w;return g[ve+S.a[T]]*(1-R)+g[ve+S.b[T]]*R},$=k(S.a[P],S.a[x])*(1-F)+k(S.b[P],S.a[x])*F,D=k(S.a[P],S.b[x])*(1-F)+k(S.b[P],S.b[x])*F;return $*(1-_)+D*_},u=6,m=e/u,f=n(u),y=n(u),M=n(u),b=n(u),v=g=>(g+e)%e;for(let g=0,w=0;g<e;g++){const S=Math.floor(g/m);for(let T=0;T<e;T++){const P=Math.floor(T/m);for(let x=0;x<e;x++,w++){const R=Math.floor(x/m);let F=9;for(let k=-1;k<=1;k++){const $=(S+k+u)%u;for(let D=-1;D<=1;D++){const ne=(P+D+u)%u;for(let U=-1;U<=1;U++){const ve=(R+U+u)%u,W=($*u+ne)*u+ve,Se=(R+U+f[W])*m-x,le=(P+D+y[W])*m-T,ge=(S+k+M[W])*m-g,N=(Se*Se+le*le+ge*ge)/(.35+.9*b[W]);N<F*m*m&&(F=N/(m*m))}}}const _=w*4;s[_]=o[w]*255,s[_+1]=(l(r,a,d,x,T,g)*.68+l(c,i,p,x,T,g)*.32)*255,s[_+2]=Math.min(1,Math.sqrt(F))*255,s[_+3]=(o[w]*.4+(o[v(x+1)+(T+g*e)*e]+o[v(x-1)+(T+g*e)*e])*.18+(o[x+(v(T+1)+g*e)*e]+o[x+(v(T-1)+g*e)*e])*.12)*255}}}return s}const Ao=e=>e.toFixed(5),An=[{name:"ILM / RNFL",color:"#6E4256"},{name:"GCL + IPL",color:"#3E8290"},{name:"INL / OPL",color:"#6E68A8"},{name:"ONL / IS-OS",color:"#5B1C9E"},{name:"RPE",color:"#453A9C"},{name:"Choroid / BG",color:"#4C5A59"}],qa=e=>`mat3(${e.elements.map(t=>t.toFixed(6)).join(", ")})`,Jl=new zn().set(.59719,.35458,.04823,.076,.90834,.01566,.0284,.13383,.83777),e0=new zn().set(1.60475,-.53108,-.07367,-.10208,1.10813,-.00605,-.00327,-.07276,1.07602),t0=`
  vec3 display(vec3 c) {
    vec3 o = clamp(${qa(e0.clone().invert())} * min(c, 0.92), 0.0, 0.94);
    vec3 a = 1.0 - 0.983729 * o;
    vec3 b = 0.0245786 - 0.432951 * o;
    vec3 v = (-b + sqrt(b * b + 4.0 * a * (0.238081 * o + 0.000090537))) / (2.0 * a);
    return max(${qa(Jl.clone().invert())} * v, 0.0) * ${(.6/1.12).toFixed(6)};
  }
`,o0=`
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
`,s0=`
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
  ${pn}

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

  ${t0}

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

    vec2 uv = (vec2((vP.x + ${Ao(_t)}) * ${Ao(kt/(2*_t))}, (vP.z + ${Ao(Et)}) * ${Ao(Rt/(2*Et))}) + 0.5) / vec2(${Ao(kt+1)}, ${Ao(Rt+1)});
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
      float edge = smoothstep(0.0, 0.05, ${Ao(sn)} - vP.y) * smoothstep(0.0, 0.35, vP.y - ${Ao(nn)});
      alpha *= edge * (inside > 0.5 ? 1.0 : uHaze * (1.0 - smoothstep(0.3, 0.6, wash)));

      #ifdef SECTION
        // The moving scan plane: a thin frame, and light where it cuts tissue.
        float ex = ${Ao(_t)} - abs(vP.x);
        float ey = min(${Ao(sn)} - vP.y, vP.y - ${Ao(nn)});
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
`;function Ys(e,t,s,o={}){return new It({name:`Retina_${e}`,defines:{[e]:1},uniforms:{...s,...t,uIndex:{value:0},uFade:{value:1},uCore:{value:1},...o},vertexShader:`uniform float uScan;
${o0}`,fragmentShader:`uniform float uScan;
${s0}`,transparent:!0,side:ms,depthWrite:e==="SLAB"})}const Xs=St[1],qs=St[2],n0=.34,a0=.53,$a=.392,r0=.478,Za=25,is=4,i0=[0,1.05,.69,.36,0,0],ls=[.08,.24],qo=[.26,.35],ja=[0,.35,.365,.38,0,0],Qa=[qo[1],.58,.65,.72,9,qo[1]],l0=.06,c0=.22,h0=[{t:0,yaw:.84,pitch:.18,scale:.84,x:.92,y:.4},{t:.16,yaw:.72,pitch:.24,scale:.84,x:.92,y:.4},{t:.26,yaw:.55,pitch:.31,scale:.84,x:.92,y:.42},{t:.36,yaw:.5,pitch:.32,scale:.82,x:.86,y:.34},{t:.48,yaw:.48,pitch:.31,scale:.82,x:.74,y:.06},{t:.6,yaw:.48,pitch:.32,scale:.82,x:.72,y:.08},{t:.74,yaw:.48,pitch:.35,scale:.88,x:.66,y:.36},{t:.88,yaw:.5,pitch:.36,scale:1,x:.6,y:.56},{t:1,yaw:.52,pitch:.36,scale:1.06,x:.62,y:.64}],u0=[{t:0,yaw:.84,pitch:.18,scale:.5,x:0,y:.76},{t:.16,yaw:.72,pitch:.24,scale:.5,x:0,y:.76},{t:.26,yaw:.55,pitch:.31,scale:.5,x:0,y:.8},{t:.36,yaw:.5,pitch:.33,scale:.47,x:-.08,y:.76},{t:.48,yaw:.48,pitch:.33,scale:.4,x:-.35,y:.52},{t:.6,yaw:.48,pitch:.35,scale:.4,x:-.35,y:.54},{t:.74,yaw:.48,pitch:.38,scale:.45,x:-.32,y:.7},{t:.88,yaw:.5,pitch:.4,scale:.53,x:0,y:.78},{t:1,yaw:.52,pitch:.4,scale:.55,x:0,y:.8}],p0=["yaw","pitch","scale","x","y"];function d0(e,t,s){let o=0;for(;o<e.length-2&&t>e[o+1].t;)o++;const n=e[o],a=e[o+1],i=e[Math.max(0,o-1)],r=e[Math.min(e.length-1,o+2)],c=a.t-n.t,h=Re((t-n.t)/c),d=h*h,p=d*h;for(const l of p0){const u=i===n?0:(a[l]-i[l])/(a.t-i.t)*c,m=r===a?0:(r[l]-n[l])/(r.t-n.t)*c;s[l]=n[l]*(2*p-3*d+1)+u*(p-2*d+h)+a[l]*(3*d-2*p)+m*(p-d)}}class en{constructor(){te(this,"position",[]);te(this,"normal",[]);te(this,"index",[])}add(t,s,o,n,a,i){const r=t==="x"?kt:Rt;let c=-1;for(let h=0;h<=r;h+=n){const d=t==="x"?h:s,p=t==="x"?s:h,l=p*po+d,u=d/kt*2*_t-_t,m=p/Rt*2*Et-Et,f=this.position.length/3,y=a(l,u,m);this.position.push(u,y,m,u,Math.max(y,i(l,u,m)),m);for(let M=0;M<2;M++)this.normal.push(t==="x"?0:o,0,t==="x"?o:0);c>=0&&((t==="x"?o>0:o<0)?this.index.push(c,f,c+1,c+1,f,f+1):this.index.push(c,c+1,f,f,c+1,f+1)),c=f}}build(){const t=new bo;return t.setAttribute("position",new fs(this.position,3)),t.setAttribute("normal",new fs(this.normal,3)),t.setIndex(this.index),t}}function m0(e,t,s,o){const n=kt/o+1,a=Rt/o+1,i=new en,r=g=>t[g],c=g=>e[g];i.add("x",Rt,1,o,r,c),i.add("x",0,-1,o,r,c),i.add("z",0,-1,o,r,c),i.add("z",kt,1,o,r,c);const h=i.position.length/3,d=n*a+h,p=new Float32Array(d*3),l=new Float32Array(d*3),u=new Float32Array(d*3),m=new Uint32Array((n-1)*(a-1)*6+i.index.length),f=2*_t/kt,y=2*Et/Rt;let M=0;for(let g=0;g<=Rt;g+=o)for(let w=0;w<=kt;w+=o,M++){const S=g*po+w,T=Math.max(0,w-o),P=Math.min(kt,w+o),x=Math.max(0,g-o),R=Math.min(Rt,g+o),F=(e[g*po+P]-e[g*po+T])/((P-T)*f),_=(e[R*po+w]-e[x*po+w])/((R-x)*y),k=1/Math.hypot(F,1,_);p[M*3]=w*f-_t,p[M*3+1]=e[S],p[M*3+2]=g*y-Et,l[M*3]=-F*k,l[M*3+1]=k,l[M*3+2]=-_*k,u[M*3]=s[S],u[M*3+1]=1,u[M*3+2]=1}p.set(i.position,M*3),l.set(i.normal,M*3);let b=0;for(let g=0;g<a-1;g++)for(let w=0;w<n-1;w++){const S=g*n+w;m[b++]=S,m[b++]=S+n,m[b++]=S+1,m[b++]=S+1,m[b++]=S+n,m[b++]=S+n+1}for(const g of i.index)m[b++]=g+M;const v=new bo;return v.setAttribute("position",new rt(p,3)),v.setAttribute("normal",new rt(l,3)),v.setAttribute("aBake",new rt(u,3)),v.setIndex(new rt(m,1)),v}function Ka(e){const t=new Uint16Array(Uo*4);for(let o=0;o<4;o++){const n=e[o];for(let a=0;a<Uo;a++)t[a*4+o]=gi.toHalfFloat(n[a])}const s=new Rr(t,kt+1,Rt+1,Nr,Fs);return s.minFilter=os,s.magFilter=os,s.needsUpdate=!0,s}function f0(e,t){const s=document.createElement("canvas");s.width=512,s.height=64;const o=new es(s);o.colorSpace=ss;const n=new Ir({map:o,transparent:!0,depthTest:!1,depthWrite:!1,opacity:0,fog:!1,sizeAttenuation:!1}),a=new Er(n);a.center.set(0,.5),a.renderOrder=20,a.userData.skipMorphSample=!0;const i=()=>{const r=s.getContext("2d");r&&(r.clearRect(0,0,512,64),r.strokeStyle=t,r.lineWidth=3,r.beginPath(),r.moveTo(4,32),r.lineTo(56,32),r.stroke(),r.font="500 30px 'JetBrains Mono', ui-monospace, Menlo, monospace",r.textBaseline="middle",r.fillStyle="#D9D5EC",r.fillText(e,74,34),o.needsUpdate=!0)};return i(),{sprite:a,draw:i,dispose:()=>{o.dispose(),n.dispose()}}}function v0(e,t={}){const s=performance.now(),o=t.morph!==!1;let n=t.labels!==!1;const a=window.innerWidth<768||window.matchMedia("(pointer: coarse)").matches,i=Ql(),r=i.surfaces,c=Ka([r[0],r[1],r[2],r[3]]),h=Ka([r[4],r[5],r[6],i.drusen]),d=new vi(Kl(),_n,_n,_n);d.wrapS=d.wrapT=d.wrapR=gs,d.minFilter=Vn,d.magFilter=os,d.generateMipmaps=!0,d.needsUpdate=!0;const p=new He;p.name="OctVolumeAssembly";const l=new He;l.name="OctVolumeRoot",p.add(l);const u=Wo({mode:Xs.modeB,span:2.65,noiseScale:.95,edgeWidth:.04,direction:-1}),m={uH0:{value:c},uH1:{value:h},uNoise:{value:d},uLabel:{value:An.map(V=>new E(V.color))},uScan:{value:Et},uWash:{value:0},uHaze:{value:1},uBeam:{value:1}},f=[],y=[],M=(V,q,ce,pe,de)=>{const Z=new z(q,ce);return Z.name=V,Z.renderOrder=pe,Z.frustumCulled=!1,de>0?Z.userData.morphSampleWeight=de:Z.userData.skipMorphSample=!0,f.push(q),y.push(ce),l.add(Z),Z},b=An.map((V,q)=>{const ce=q===is?a?2:1:a?3:2,pe=m0(r[q],r[q+1],i.occlusion[q],ce),de=Ys("SLAB",m,u,{uIndex:{value:q}});return M(`oct_layer_${V.name}`,pe,de,2+q,q===is?3:1)}),v=new en,g=new en,w=()=>sn,S=()=>nn,T=V=>r[0][V],P=V=>r[6][V];v.add("x",0,-1,6,T,w),v.add("z",0,-1,6,T,w),v.add("z",kt,1,6,T,w),g.add("z",0,-1,6,S,P),g.add("z",kt,1,6,S,P);const x=Ys("WALL",m,u),R=M("oct_vitreous",v.build(),x,1,0),F=M("oct_signal_tail",g.build(),x,9,0),_=new wo(2*_t,sn-nn);_.translate(0,(sn+nn)/2,0);const k=Ys("SECTION",m,u),$=M("oct_scan_plane",_,k,10,0),D=new en,ne=new en;for(let V=0;V<Za;V++){const q=Math.round(V/(Za-1)*Rt);ne.add("x",q,1,4,T,w),ne.add("x",q,1,4,S,P),D.add("x",q,1,4,P,T)}const U=Ys("SLICE",m,u);U.depthWrite=!0;const ve=Ys("SLICE",m,u),W=M("oct_sparse_slices",D.build(),U,11,3),Se=M("oct_sparse_haze",ne.build(),ve,12,0),le=f0(An[is].name,An[is].color);p.add(le.sprite);let ge=!1;document.fonts&&document.fonts.load("500 30px 'JetBrains Mono'").then(()=>{ge||le.draw()});const N={t:0,yaw:0,pitch:0,scale:1,x:0,y:0},ee=new Y,j=performance.now()-s;function Me(V,q,ce,pe){if(p.visible=V>=n0&&V<=a0,!p.visible)return;let de=0;if(o)if(V<qs.pStart){const ae=Re((V-Xs.pStart)/(Xs.pEnd-Xs.pStart));de=1-So(ae).assembleB,u.uMorphMode.value=Xs.modeB}else{const ae=Re((V-qs.pStart)/(qs.pEnd-qs.pStart));de=So(ae).dissolveA,u.uMorphMode.value=qs.modeA}u.uMorphAmount.value=de;const Z=de<.999,J=Re((V-$a)/(r0-$a)),me=Re((J-ls[0])/(ls[1]-ls[0])),we=qe(0,1,me)*.4+me*.6,Te=we>0,Le=we>=1,_e=-Et+2*Et*we;m.uScan.value=Le?Et+8e-4:_e,m.uBeam.value=qe(ls[0]-.03,ls[0],J)*(1-qe(ls[1]-.005,ls[1]+.02,J));const Je=Re((J-qo[0])/(qo[1]-qo[0]));if(m.uWash.value=qe(0,1,Je)*.75+Je*.25,m.uHaze.value=1-qe(qo[0]+.01,qo[1],J),d0(pe?u0:h0,J,N),!pe){const ae=Re((1.6-window.innerWidth/window.innerHeight)/.27);N.scale*=1-.24*ae,N.x-=.16*ae,N.y+=.16*ae}const pt=ys(V);p.scale.setScalar(N.scale),p.position.set(N.x,N.y,0),l.rotation.set(N.pitch-ce.smoothY*.07*pt,N.yaw+ce.smoothX*.12*pt,0),u.uMorphCenter.value.copy(p.position);for(let ae=0;ae<b.length;ae++){const be=ae>=1&&ae<=is,et=ae===is||!be?0:qe(ja[ae],ja[ae]+.12,J),it=be?Re((J-Qa[ae])/l0):0,A=b[ae].material;if(b[ae].visible=Z&&Te&&(be?it<1:J<Qa[ae]),b[ae].position.y=i0[ae]*et+c0*it*it,b[ae].renderOrder=it>0?15:2+ae,A.depthWrite=it===0,A.uniforms.uFade.value=1-qe(0,1,it),ae!==is)continue;const Be=n&&Z&&be?qe(.45,.49,J)*(1-qe(.84,.88,J)):0,{sprite:Ne}=le;if(Ne.visible=Be>.01,Ne.visible){const Ge=Uo-1;ee.set(_t,(r[ae][Ge]+r[ae+1][Ge])*.5+b[ae].position.y,Et),ee.applyEuler(l.rotation),Ne.position.copy(ee),Ne.material.opacity=Be*.9;const X=pe?.19:.2;Ne.scale.set(X/N.scale,X/8/N.scale,1)}}const Pe=Z&&m.uHaze.value>.005;R.visible=Pe&&Te,F.visible=Pe&&Te,$.visible=Pe&&Te,k.uniforms.uCore.value=J<qo[0]?1:0,W.visible=Z&&!Le,Se.visible=Z&&!Le}return{group:p,update:Me,buildMs:j,setLabelsVisible(V){n=V},dispose(){ge=!0;for(const V of f)V.dispose();for(const V of new Set(y))V.dispose();le.dispose(),c.dispose(),h.dispose(),d.dispose()}}}const Ja=[206,261,319,205,233,149,94,192,210,210,204,126,147,217,141,135,186,182,137,68,165,185,203,211,237,257,245,286,362,348,347,346,349,328,382,413,441,485,540,496,464,407,401,352,341,331,260,304,298,247,261,285,217,102,82,107,115,161,123,117,91,72,83,112,83,0,63,111,153,212,208,157,181,129,192,231,266,287,262,280,300,373,273,319,410,542,561,498,494,516,547,465,534,478,470,540,461,432,375,349,325,390,288,395,405,450,523,592,715,597,684,734,726,722,750,653,712,759,739,709,671,673,583,583,591,484,447,507,491,507,479,312,295,237,203,311,344,369,296,308,332,376,422,437,434,479,508,587,632,585,632,694,709,766,918,999,925,895,750,748,726,800,820,819,930,943,772,740,779,742,684,601,697,695,735,754,761,766,775,712,733,776,797,767,851,794,785,672,789,674,624,647,790,726,698,659,670,608,633,709,698,734,854,712,596,675,747,698,669,826,726,767,746,722,726,581,574,596,577,502,536,580,550,547,582,576,605,658,591,616,555,537,632,743,797,851,839,852,866,885,926],ko=Math.PI*2,Eo=3,ea=36,ta=18,bs=6,er=28,tr=6,or=.013,jt=1.32,Cn=.68,an=[1.24,1.58,2.2],Hr=[[.42,0,.28],[-.58,1.05,-.34],[.26,-.85,.68]],sr=[.58,-.41,.29],In=88,rn=[0,ko/3,2*ko/3],g0=.34,nr=.24,ar=-.14,M0="onlychuds-crystal-fresnel-morph-v1";function y0(e){const t=e.index?e.toNonIndexed():e.clone();t.getAttribute("normal")||t.computeVertexNormals();const s=t.getAttribute("position");t.getAttribute("uv")||t.setAttribute("uv",new rt(new Float32Array(s.count*2),2));for(const o of Object.keys(t.attributes))o!=="position"&&o!=="normal"&&o!=="uv"&&t.deleteAttribute(o);return e.dispose(),t}function Ma(e){const t=e.map(o=>y0(o)),s=Mo(t,!1);for(const o of t)o.dispose();if(!s)throw new Error("OnlyChudsCoreAssembly: mergeGeometries returned null");return s}function w0(e){const t=[new Y(e,0,0),new Y(-e,0,0),new Y(0,e,0),new Y(0,-e,0),new Y(0,0,e),new Y(0,0,-e)],s=[[2,0],[2,1],[2,4],[2,5],[3,0],[3,1],[3,4],[3,5],[0,4],[4,1],[1,5],[5,0]],o=new Y(0,1,0),n=new Y,a=new Y,i=new Ds,r=[];for(let h=0;h<s.length;h++){const[d,p]=s[h],l=t[d],u=t[p];n.subVectors(u,l);const m=n.length();n.normalize(),a.addVectors(l,u).multiplyScalar(.5),i.setFromUnitVectors(o,n);const f=new eo(.022,.022,m*.94,6,1,!1);f.applyQuaternion(i),f.translate(a.x,a.y,a.z),r.push(f)}const c=[new C(.002,-.022),new C(.068,-.022),new C(.074,-.008),new C(.056,.022),new C(.036,.038),new C(.002,.038)];for(let h=0;h<t.length;h++){const d=t[h];n.copy(d).normalize(),i.setFromUnitVectors(o,n);const p=new yo(c,6);p.applyQuaternion(i),p.translate(d.x,d.y,d.z),r.push(p)}return Ma(r)}function b0(){const e=new Bt;e.moveTo(-.56,.14),e.lineTo(-.34,.19),e.lineTo(-.18,.08),e.lineTo(.18,.08),e.lineTo(.34,.19),e.lineTo(.56,.14),e.lineTo(.5,-.06),e.lineTo(.24,-.18),e.lineTo(0,-.21),e.lineTo(-.24,-.18),e.lineTo(-.5,-.06),e.closePath();const t={depth:.56,bevelEnabled:!0,bevelThickness:.05,bevelSize:.03,bevelSegments:2,curveSegments:1},s=new ot(e,t);return s.center(),s.rotateX(-Math.PI*.5),s.computeVertexNormals(),s}function S0(){const e=[],t=new Bt;t.moveTo(-.075,-.235),t.lineTo(.075,-.235),t.lineTo(.058,.245),t.lineTo(-.058,.245),t.closePath();const s=new ot(t,{depth:.66,bevelEnabled:!0,bevelThickness:.015,bevelSize:.012,bevelSegments:1});s.center(),s.rotateX(-Math.PI*.5),s.translate(0,0,.04),e.push(s);for(const o of[-1,1]){const n=new Ft(.11,.14,.34);n.translate(o*.33,0,.01),e.push(n);const a=new Ft(.24,.045,.24);a.rotateZ(o*-.18),a.translate(o*.21,.31,.03),e.push(a);const i=new Ft(.24,.045,.24);i.rotateZ(o*.18),i.translate(o*.21,-.31,.03),e.push(i)}return Ma(e)}function T0(){const e=new Gn(.135,0);return e.scale(.88,1.48,.72),e.translate(0,0,-.095),e.computeVertexNormals(),e}function P0(){const e=[new C(1.86,-.038),new C(1.885,-.056),new C(2.035,-.056),new C(2.06,-.034),new C(2.06,-.012),new C(2.035,-.008),new C(2.035,.008),new C(2.06,.012),new C(2.06,.034),new C(2.035,.056),new C(1.885,.056),new C(1.86,.038),new C(1.86,-.038)],t=104*Math.PI/180,s=16*Math.PI/180,o=[];for(let n=0;n<3;n++){const a=n*(ko/3)+s*.5,i=new yo(e,28,a,t);o.push(i)}return Ma(o)}function x0(){const e=new Bt;e.moveTo(-.011,-.058),e.lineTo(.011,-.058),e.lineTo(.016,.035),e.lineTo(0,.068),e.lineTo(-.016,.035),e.closePath();const t=new ot(e,{depth:.044,bevelEnabled:!0,bevelThickness:.006,bevelSize:.004,bevelSegments:1});return t.center(),t.rotateX(-Math.PI*.5),t.computeVertexNormals(),t}function A0(){const e=[];for(let s=0;s<Eo;s++){const o=(s+1)%Eo,n=rn[s],a=rn[o],i=n+Math.PI/3,r=new Y(Math.sin(n)*jt,0,Math.cos(n)*jt),c=new Y(Math.sin(a)*jt,0,Math.cos(a)*jt),h=s===1?-.34:.34,d=new Y(Math.sin(n+.65)*(jt*1.12),h*.72,Math.cos(n+.65)*(jt*1.12)),p=new Y(Math.sin(i+.4)*(jt*1.12),h*.72,Math.cos(i+.4)*(jt*1.12)),l=new vs([r,d,p,c]),u=new ts(l,er,or,tr,!1),m=u.toNonIndexed();u.dispose();const f=m.getAttribute("position").count,y=new Float32Array(f);y.fill(s),m.setAttribute("aArcId",new rt(y,1)),e.push(m)}for(let s=0;s<Eo;s++){const o=rn[s],n=Math.sin(o),a=Math.cos(o),i=new Y(n*jt,0,a*jt),r=new Y(n*(jt*.76),.14*(s-1),a*(jt*.76)),c=new Y(n*(Cn*1.06),.05*(s-1),a*(Cn*1.06)),h=new Y(n*Cn,0,a*Cn),d=new vs([i,r,c,h]),p=new ts(d,er,or,tr,!1),l=p.toNonIndexed();p.dispose();const u=l.getAttribute("position").count,m=new Float32Array(u);m.fill(3+s),l.setAttribute("aArcId",new rt(m,1)),e.push(l)}const t=Mo(e,!1);for(const s of e)s.dispose();if(!t)throw new Error("OnlyChudsCoreAssembly: signal arcs mergeGeometries failed");return t}function C0(){const e=an.length*In*2,t=new Float32Array(e*3),s=new Br,o=new Ds,n=new Y,a=new Y;let i=0;for(let c=0;c<an.length;c++){const h=an[c],[d,p,l]=Hr[c];s.set(d,p,l,"YXZ"),o.setFromEuler(s);for(let u=0;u<In;u++){const m=u/In*ko,f=(u+1)/In*ko;n.set(Math.cos(m)*h,0,Math.sin(m)*h).applyQuaternion(o),a.set(Math.cos(f)*h,0,Math.sin(f)*h).applyQuaternion(o),t[i++]=n.x,t[i++]=n.y,t[i++]=n.z,t[i++]=a.x,t[i++]=a.y,t[i++]=a.z}}const r=new bo;return r.setAttribute("position",new rt(t,3)),r}function I0(e,t,s){e.customProgramCacheKey=()=>M0,e.onBeforeCompile=o=>{o.uniforms.uMorphAmount=t.uMorphAmount,o.uniforms.uMorphMode=t.uMorphMode,o.uniforms.uMorphCenter=t.uMorphCenter,o.uniforms.uMorphSpan=t.uMorphSpan,o.uniforms.uMorphNoiseScale=t.uMorphNoiseScale,o.uniforms.uMorphEdgeWidth=t.uMorphEdgeWidth,o.uniforms.uMorphEdgeColor=t.uMorphEdgeColor,o.uniforms.uMorphCoreColor=t.uMorphCoreColor,o.uniforms.uMorphPeelAmp=t.uMorphPeelAmp,o.uniforms.uMorphSwirlAmp=t.uMorphSwirlAmp,o.uniforms.uMorphPeelBand=t.uMorphPeelBand,o.uniforms.uMorphDirection=t.uMorphDirection,o.uniforms.uCrystalPulse=s;const n=`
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
${pn}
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
`)},e.needsUpdate=!0}const rr=1.64,E0=.46,R0=ko*.93;function N0(){const e=Ja.length,t=new Float32Array(e*6),s=new Float32Array(e*6),o=[];for(let a=0;a<e;a++){const i=a/(e-1),r=i*R0,c=Math.sin(r)*rr,h=Math.cos(r)*rr,d=.05+Ja[a]/999*E0;t.set([c,0,h,c,d,h],a*6),s.set([i,0,d,i,1,d],a*6),a>0&&o.push(a*2-2,a*2,a*2-1,a*2-1,a*2,a*2+1)}const n=new bo;return n.setAttribute("position",new rt(t,3)),n.setAttribute("aBand",new rt(s,3)),n.setIndex(o),n}function k0(e){const t=[],s=[],o=H=>(t.push(H),H),n=H=>(s.push(H),H),a=St[3],i=St[4],r=Wo({mode:a.modeB,span:2.6,noiseScale:.95,edgeWidth:.04,edgeColor:"#9B87F5",coreColor:"#ECEAF4",peelAmp:.13,swirlAmp:.085,peelBand:.18,direction:-1}),c=Wo({mode:a.modeB,span:2.6,noiseScale:.95,edgeWidth:.04,edgeColor:"#9B87F5",coreColor:"#ECEAF4",peelAmp:.06,swirlAmp:.04,peelBand:.14,direction:-1}),h={value:0},d=new He;d.name="OnlyChudsCoreAssembly",d.visible=!0;const p=new He;p.name="OnlyChudsPivot",d.add(p);const l=new He;l.name="OnlyChudsTriad",p.add(l);const u=new He;u.name="OnlyChudsEquatorialRing",u.rotation.set(nr,0,ar),p.add(u);const m=o(new Gn(.7,0));m.computeVertexNormals();const f=n(new Fo({color:3812218,emissive:new E("#5B43C4"),emissiveIntensity:.26,roughness:.09,metalness:.14,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:2,opacity:.78,transparent:!0,depthWrite:!1,side:Mi}));I0(f,r,h);const y=new z(m,f);y.name="ConsensusCrystalOctahedron",y.renderOrder=2,y.userData.morphSampleWeight=1.6,p.add(y);const M=o(w0(.745)),b=n(Ee(new re({color:2104885,metalness:.92,roughness:.28,normalMap:e.brushedNormal,normalScale:new C(.18,.18),roughnessMap:e.brushedRoughness,envMapIntensity:1.75}),r)),v=new z(M,b);v.name="MachinedExoCage",v.userData.morphSampleWeight=2,p.add(v);const g=o(new yi(.24,0));g.computeVertexNormals();const w=n(Ee(new re({color:new E("#C4B5FD"),emissive:new E("#9B87F5"),emissiveIntensity:.85,metalness:.28,roughness:.16}),r)),S=new z(g,w);S.name="DecisionSeedCore",S.renderOrder=1,p.add(S);const T=o(b0()),P=n(Ee(new re({color:3881313,metalness:.9,roughness:.28,normalMap:e.brushedNormal,normalScale:new C(.16,.16),roughnessMap:e.brushedRoughness,envMapIntensity:1.75}),r)),x=new vt(T,P,Eo);x.name="TriadPodCowlings",x.userData.morphSampleWeight=2.2,l.add(x);const R=o(S0()),F=n(Ee(new re({color:11841743,metalness:.94,roughness:.2,normalMap:e.brushedNormal,normalScale:new C(.12,.12),envMapIntensity:1.9}),r)),_=new vt(R,F,Eo);_.name="TriadPodClasps",_.userData.morphSampleWeight=1.8,l.add(_);const k=o(T0()),$=n(Ee(new re({color:16777215,emissive:new E("#6E56CF"),emissiveIntensity:.85,metalness:.2,roughness:.15}),r)),D=new vt(k,$,Eo);D.name="TriadPodOpticalCores";const ne=o(A0()),U={uTime:{value:0},uPodRadius:{value:1.46},uRefRadius:{value:jt},uNodeWeights:{value:new Y(.45,.45,.45)},uConsensusLock:{value:0},uMorphAmount:r.uMorphAmount,uMorphMode:r.uMorphMode,uMorphCenter:r.uMorphCenter,uMorphSpan:r.uMorphSpan,uMorphNoiseScale:r.uMorphNoiseScale,uMorphEdgeColor:r.uMorphEdgeColor,uMorphCoreColor:r.uMorphCoreColor},ve=n(new It({uniforms:U,transparent:!0,depthWrite:!1,blending:ho,vertexShader:`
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

${pn}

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
`})),W=new z(ne,ve);W.name="ConsensusSignalArcs",W.renderOrder=3,W.userData.skipMorphSample=!0,W.userData.skipSurfaceSample=!0,l.add(W);const Se=o(P0()),le=n(Ee(new re({color:1973556,metalness:.92,roughness:.28,normalMap:e.brushedNormal,normalScale:new C(.16,.16),roughnessMap:e.brushedRoughness,envMapIntensity:1.75}),r)),ge=new z(Se,le);ge.name="SplitEquatorialRing",ge.userData.morphSampleWeight=1.8,u.add(ge);const N=o(x0()),ee=n(Ee(new re({color:16777215,metalness:.9,roughness:.24,emissive:new E("#6E56CF"),emissiveIntensity:.32}),c)),j=new vt(N,ee,ea);j.name="EquatorialVernierTicks",u.add(j);const Me=o(new Gn(.055,0));Me.scale(.65,1.85,.65),Me.rotateX(Math.PI*.5),Me.computeVertexNormals();const V=n(Ee(new Fo({color:16777215,metalness:.86,roughness:.18,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.9,emissive:new E("#6E56CF"),emissiveIntensity:.24}),r)),q=new vt(Me,V,ta);q.name="AgentMicroSatellites",p.add(q);const ce=o(C0()),pe=n(new kr({color:new E("#6E56CF"),opacity:.16,transparent:!0,depthWrite:!1})),de=new Fr(ce,pe);de.name="KeplerianOrbitHairlines",de.userData.skipMorphSample=!0,de.userData.skipSurfaceSample=!0,p.add(de);const Z={uReveal:{value:0},uOpacity:{value:0}},J=new z(o(N0()),n(new It({name:"OnlyChudsPriceBand",uniforms:Z,vertexShader:`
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
        `,transparent:!0,depthWrite:!1,side:ms})));J.name="AluminiumPriceBand",J.userData.skipMorphSample=!0,J.userData.skipSurfaceSample=!0,J.renderOrder=6,u.add(J),l.add(D);const me=new Oo,we=new Y,Te=new Y,Le=new Ds,_e=new Y(1,1,1),Je=new E,pt=new Br,Pe=new Oo,ae=new Y,be=new Y(0,1,0),et=Hr.map(([H,ie,ue])=>(pt.set(H,ie,ue,"YXZ"),new Ds().setFromEuler(pt))),it=new E("#3B3166"),A=new E("#9B87F5"),Q=new E("#C4B5FD"),Be=new E("#ECEAF4"),Ne=new E("#4B4670"),Ge=new E("#8A79D6"),X=new E("#C4B5FD"),je=new E("#342F5C"),L=new E("#9B87F5"),xe=new E("#ECEAF4"),G=new Float32Array([.35,.35,.35]),he=new Float32Array([.35,.35,.35]);let Ye=-1;for(let H=0;H<Eo;H++){const ie=rn[H];we.set(Math.sin(ie)*jt,0,Math.cos(ie)*jt),Te.set(0,0,0),Pe.lookAt(we,Te,be),Le.setFromRotationMatrix(Pe),_e.set(1,1,1),me.compose(we,Le,_e),x.setMatrixAt(H,me),_.setMatrixAt(H,me),D.setMatrixAt(H,me),Je.copy(A),D.setColorAt(H,Je)}x.instanceMatrix.needsUpdate=!0,_.instanceMatrix.needsUpdate=!0,D.instanceMatrix.needsUpdate=!0,D.instanceColor&&(D.instanceColor.needsUpdate=!0);for(let H=0;H<ea;H++){const ie=H/ea*ko,ue=H===0||H===12||H===24,Ce=H%3===0,se=ue?1.805:1.828;we.set(Math.sin(ie)*se,0,Math.cos(ie)*se),Te.set(0,0,0),Pe.lookAt(we,Te,be),Le.setFromRotationMatrix(Pe);const We=ue?1.48:Ce?1.15:.78,ht=ue?1.32:Ce?1:.82;_e.set(ht,ue?1.25:.92,We),me.compose(we,Le,_e),j.setMatrixAt(H,me),j.setColorAt(H,ue?X:Ce?Ge:Ne)}j.instanceMatrix.needsUpdate=!0,j.instanceColor&&(j.instanceColor.needsUpdate=!0);for(let H=0;H<ta;H++){const ie=Math.floor(H/bs),ue=H%bs,Ce=an[ie],se=ue/bs*ko,We=et[ie];we.set(Math.cos(se)*Ce,0,Math.sin(se)*Ce).applyQuaternion(We);const ht=sr[ie]>=0?1:-1;ae.set(-Math.sin(se)*ht,0,Math.cos(se)*ht).applyQuaternion(We).normalize(),Te.copy(we).add(ae),Pe.lookAt(Te,we,be),Le.setFromRotationMatrix(Pe);const Qe=ue%3===0?1.16:.88;_e.set(Qe,Qe,Qe),me.compose(we,Le,_e),q.setMatrixAt(H,me);const gt=ue===0?xe:ue%2===0?L:je;q.setColorAt(H,gt)}q.instanceMatrix.needsUpdate=!0,q.instanceColor&&(q.instanceColor.needsUpdate=!0),d.scale.setScalar(.88),d.position.set(1.03,.2,0);function ke(H,ie,ue,Ce,se,We){r.uMorphAmount.value=H,r.uMorphMode.value=ie,r.uMorphDirection.value=ue,r.uMorphCenter.value.set(Ce,se,We),c.uMorphAmount.value=H,c.uMorphMode.value=ie,c.uMorphDirection.value=ue,c.uMorphCenter.value.set(Ce,se,We)}function ze(H){Ye=H>=0&&H<Eo?H:-1}function $e(H,ie,ue,Ce){const se=Re(H),We=se>=.59&&se<=.79;if(d.visible=We,!We)return;if(Ce)d.scale.setScalar(.56),d.position.set(0,.62,0);else{const ye=Re((1.6-window.innerWidth/window.innerHeight)/.27);d.scale.setScalar(.88-.06*ye),d.position.set(1.03+.42*ye,.16,0)}let ht=0,Qe=a.modeB,gt=-1;if(se<=a.pEnd){const ye=Re((se-a.pStart)/Math.max(a.pEnd-a.pStart,1e-6));ht=1-So(ye).assembleB,Qe=a.modeB,gt=-1}else if(se>=i.pStart){const ye=Re((se-i.pStart)/Math.max(i.pEnd-i.pStart,1e-6));ht=So(ye).dissolveA,Qe=i.modeA,gt=1}ke(ht,Qe,gt,d.position.x,d.position.y,d.position.z);const Ue=ys(se),Ae=ue.active?ue.smoothX:0,Ve=ue.active?ue.smoothY:0;p.rotation.y=Ae*.24*Ue,p.rotation.x=.14-Ve*.16*Ue;const Mt=Yt(a.pStart,a.pEnd,se),dt=Yt(.648,.718,se),Tt=Yt(i.pStart,i.pEnd,se);let lt=2.18+(1.46-2.18)*Mt;lt+=(1.12-1.46)*dt,lt+=(1.72-1.12)*Tt;const yt=qe(.706,.728,se)*(1-qe(.742,.77,se));if(Ye>=0)for(let ye=0;ye<Eo;ye++)he[ye]=ye===Ye?1:.14;else{const ye=qe(.636,.648,se)*(1-qe(.664,.674,se)),Pt=qe(.662,.672,se)*(1-qe(.688,.698,se)),B=qe(.686,.696,se)*(1-qe(.712,.722,se)),fe=qe(.706,.726,se);he[0]=Math.max(.24,Math.max(ye,fe)),he[1]=Math.max(.24,Math.max(Pt,fe)),he[2]=Math.max(.24,Math.max(B,fe))}for(let ye=0;ye<Eo;ye++)G[ye]+=(he[ye]-G[ye])*.14;const Gt=Ye>=0?.25:0;h.value=Re(yt+Gt),y.rotation.y=ie*.22+se*2.1,y.rotation.z=Math.sin(ie*.45)*.06,v.rotation.y=y.rotation.y,v.rotation.z=y.rotation.z,S.rotation.y=-ie*.72-se*3.8,S.rotation.x=ie*.48;const Xt=1+yt*.14+Math.sin(ie*2.8)*.03;S.scale.setScalar(Xt),w.emissiveIntensity=.85+yt*.6+Math.sin(ie*3.2)*.04;const wt=(1-Mt)*-1.45,Nt=Tt*.85;l.rotation.y=g0+wt+(se-.65)*2.4+Nt+ie*.12,l.rotation.x=Math.sin(ie*.38)*.05;for(let ye=0;ye<Eo;ye++){const Pt=rn[ye],B=Math.sin(ie*1.15+ye*(ko/3))*.055*(1-yt*.45);we.set(Math.sin(Pt)*lt,B,Math.cos(Pt)*lt),Te.set(0,B*.25,0),Pe.lookAt(we,Te,be),Le.setFromRotationMatrix(Pe);const fe=G[ye],oe=.96+fe*.06;if(_e.set(oe,oe,oe),me.compose(we,Le,_e),x.setMatrixAt(ye,me),_.setMatrixAt(ye,me),D.setMatrixAt(ye,me),fe>.65){const Ie=(fe-.65)/.35;Je.copy(Q).lerp(Be,Ie*.55)}else Je.copy(it).lerp(A,Re(fe/.65));D.setColorAt(ye,Je)}x.instanceMatrix.needsUpdate=!0,_.instanceMatrix.needsUpdate=!0,D.instanceMatrix.needsUpdate=!0,D.instanceColor&&(D.instanceColor.needsUpdate=!0),$.emissiveIntensity=.85+yt*.32+Gt*.45,U.uTime.value=ie,U.uPodRadius.value=lt,U.uNodeWeights.value.set(G[0],G[1],G[2]),U.uConsensusLock.value=yt,u.rotation.x=nr+Math.sin(ie*.31)*.03,u.rotation.z=ar+Math.cos(ie*.27)*.02,u.rotation.y=-ie*.16-se*1.4;for(let ye=0;ye<ta;ye++){const Pt=Math.floor(ye/bs),B=ye%bs,fe=an[Pt],oe=sr[Pt],Ie=oe>=0?1:-1,nt=B/bs*ko+ie*oe+se*(2.6*Ie),Ct=et[Pt];we.set(Math.cos(nt)*fe,0,Math.sin(nt)*fe).applyQuaternion(Ct),ae.set(-Math.sin(nt)*Ie,0,Math.cos(nt)*Ie).applyQuaternion(Ct).normalize(),Te.copy(we).add(ae),Pe.lookAt(Te,we,be),Le.setFromRotationMatrix(Pe);const bt=(B%3===0?1.16:.88)*(1+yt*.1);_e.set(bt,bt,bt),me.compose(we,Le,_e),q.setMatrixAt(ye,me)}q.instanceMatrix.needsUpdate=!0,Z.uReveal.value=.02+.98*qe(.64,.7,se),Z.uOpacity.value=1-qe(0,.6,ht),J.visible=Z.uOpacity.value>.002,pe.opacity=.16*(1-qe(0,.85,ht))}function Fe(){for(const H of t)H.dispose();for(const H of s)H.dispose()}return{group:d,setHoveredNode:ze,update:$e,dispose:Fe}}const cs=St[2],Ss=St[3],$s=.478,ir=.52,lr=.512,F0=.598,B0=.465,_0=.655,_s=64,cr=16,hr=8,Yr=96,tn=32,ur=new E(2630466),D0=new E(10192885),L0=new E(14538494),Ts=new E;function ft(e,t,s){return e+(t-e)*s}function no(e,t=.36){const s=new Bt,o=e*(1-t),n=e;return s.moveTo(-o,-n),s.lineTo(o,-n),s.lineTo(n,-o),s.lineTo(n,o),s.lineTo(o,n),s.lineTo(-o,n),s.lineTo(-n,o),s.lineTo(-n,-o),s.closePath(),s}function Co(e,t,s,o,n){const a=new hn,i=Math.min(n,s*.45,o*.45);return a.moveTo(e-s+i,t-o),a.lineTo(e+s-i,t-o),a.lineTo(e+s,t-o+i),a.lineTo(e+s,t+o-i),a.lineTo(e+s-i,t+o),a.lineTo(e-s+i,t+o),a.lineTo(e-s,t+o-i),a.lineTo(e-s,t-o+i),a.closePath(),a}function zs(e,t){return Jo(e,t,1.26,.34)?.302:Jo(e,t,2.26,.38)?.21:.095}function Jo(e,t,s,o=.36){const n=Math.abs(e),a=Math.abs(t);if(n>s||a>s)return!1;const i=s*(2-o);return n+a<=i}function G0(){const e=new Bt;e.moveTo(-.028,.03),e.lineTo(.002,.03),e.lineTo(.016,.018),e.lineTo(.03,.002),e.lineTo(.088,0),e.lineTo(.09,.012),e.lineTo(.042,.013),e.lineTo(.026,.03),e.lineTo(.01,.044),e.lineTo(-.028,.044),e.closePath();const t=new ot(e,{depth:.022,bevelEnabled:!0,bevelThickness:.002,bevelSize:.002,bevelSegments:1,curveSegments:1});return t.translate(0,0,-.011),t}function z0(){const e=[],s=[{axisX:1,axisZ:0,normalX:0,normalZ:1,dist:2.34,rotY:-Math.PI*.5},{axisX:1,axisZ:0,normalX:0,normalZ:-1,dist:2.34,rotY:Math.PI*.5},{axisX:0,axisZ:1,normalX:1,normalZ:0,dist:2.34,rotY:0},{axisX:0,axisZ:1,normalX:-1,normalZ:0,dist:2.34,rotY:Math.PI}];for(let n=0;n<s.length;n++){const a=s[n];for(let i=0;i<12;i++){const c=(i/11*2-1)*.48;e.push({x:a.normalX*a.dist+a.axisX*c,y:.095,z:a.normalZ*a.dist+a.axisZ*c,rotationY:a.rotY,scale:1,phase:(n*12+i)/48})}}const o=[{axisX:1,axisZ:0,normalX:0,normalZ:1,dist:1.24,rotY:-Math.PI*.5},{axisX:1,axisZ:0,normalX:0,normalZ:-1,dist:1.24,rotY:Math.PI*.5},{axisX:0,axisZ:1,normalX:1,normalZ:0,dist:1.24,rotY:0},{axisX:0,axisZ:1,normalX:-1,normalZ:0,dist:1.24,rotY:Math.PI}];for(let n=0;n<o.length;n++){const a=o[n];for(let i=0;i<12;i++){const c=(i/11*2-1)*.68;e.push({x:a.normalX*a.dist+a.axisX*c,y:.21,z:a.normalZ*a.dist+a.axisZ*c,rotationY:a.rotY,scale:.78,phase:(n*12+i)/48})}}return e.slice(0,Yr)}function O0(e,t){const s=[],o=[0,Math.PI*.25,Math.PI*.5,Math.PI*.75,Math.PI,Math.PI*1.25,Math.PI*1.5,Math.PI*1.75];for(let h=0;h<o.length;h++){const d=o[h],p=[1.38,1.85,2.38,2.82];for(let l=0;l<p.length;l++){const u=p[l],m=((h*7+l*13)%5-2)*.04;s.push({x:Math.cos(d+m)*u,z:Math.sin(d+m)*u})}}const n=[[1,1],[-1,1],[-1,-1],[1,-1]];for(const[h,d]of n)s.push({x:h*1.48,z:d*1.12}),s.push({x:h*1.12,z:d*1.48}),s.push({x:h*1.92,z:d*1.62}),s.push({x:h*1.62,z:d*1.92}),s.push({x:h*2.25,z:d*.68}),s.push({x:h*.68,z:d*2.25});function a(h,d,p,l,u){const m={cx:h,cz:d,half:p,depth:l,points:u,children:null},f=Math.hypot(h,d);if(l<t&&(u.length>1||l<2&&f<2.6)&&Jo(h,d,e*1.08,.34)){const M=p*.5,b=[[-M,-M],[M,-M],[-M,M],[M,M]];m.children=b.map(([v,g])=>{const w=h+v,S=d+g,T=u.filter(P=>P.x>=w-M&&P.x<w+M&&P.z>=S-M&&P.z<S+M);return a(w,S,M,l+1,T)})}return m}const i=a(0,0,e,0,s),r=[];function c(h){if(!h.children){r.push(h);return}for(const d of h.children)c(d)}return c(i),{root:i,leaves:r}}function W0(e){const t=[];function s(a,i,r,c){if(!Jo(a,i,3.05,.36)||!Jo(r,c,3.05,.36))return;const h=(a+r)*.5,d=(i+c)*.5;if(Math.abs(h)<.88&&Math.abs(d)<.88)return;const p=zs(a,i)+.016,l=zs(r,c)+.016;t.push(a,p,i,r,l,c)}function o(a){if(a.children){const i=a.half;s(a.cx-i,a.cz,a.cx+i,a.cz),s(a.cx,a.cz-i,a.cx,a.cz+i);for(const r of a.children)o(r)}else if(Jo(a.cx,a.cz,2.95,.36)){const i=a.half;s(a.cx-i,a.cz-i,a.cx+i,a.cz-i),s(a.cx+i,a.cz-i,a.cx+i,a.cz+i)}}o(e);const n=new bo;return n.setAttribute("position",new fs(t,3)),n}function U0(e){const t=[],s=new Set,o=(n,a,i)=>{if(Math.abs(n)<1.08&&Math.abs(a)<1.08||!Jo(n,a,2.86,.36))return;const r=`${Math.round(n*10)}_${Math.round(a*10)}`;if(s.has(r))return;s.add(r);const h=Math.hypot(n,a)<2.05&&i>.5,p=(Math.atan2(a,n)+Math.PI)/(Math.PI*2),l=Math.round(p*8)*(Math.PI*.25);t.push({x:n,z:a,baseY:zs(n,a)-.001,scale:h?1.08:.94,rotationY:l,phase:p,isComputePillar:h})};for(const n of e)n.points.length>0&&o(n.cx,n.cz,1);for(const n of e)o(n.cx,n.cz,.6);for(let n=0;n<3&&t.length<_s;n++){const a=1.45+n*.58,i=24;for(let r=0;r<i&&t.length<_s;r++){const c=r/i*Math.PI*2+n*.13;o(Math.cos(c)*a,Math.sin(c)*a,n===0?.8:.4)}}return t.sort((n,a)=>{const i=Math.hypot(n.x,n.z),r=Math.hypot(a.x,a.z);return Math.abs(i-r)>.02?i-r:Math.atan2(n.z,n.x)-Math.atan2(a.z,a.x)}),t.slice(0,_s)}function V0(e){const t=[],s=new Set,o=(n,a,i)=>{if(Math.abs(n)<1.18&&Math.abs(a)<1.18||!Jo(n,a,2.88,.36)||Math.abs(Math.abs(n)-1.22)<.28&&Math.abs(Math.abs(a)-1.22)<.28)return;const r=`${Math.round(n*6)}_${Math.round(a*6)}`;if(s.has(r))return;s.add(r);const c=Math.hypot(n,a),h=Math.atan2(a,n)+Math.PI;t.push({x:n,y:zs(n,a)+.001,z:a,scale:i,phase:h/(Math.PI*2),radialNorm:Re((c-1.25)/1.7)})};for(const n of e){if(t.length>=tn)break;const a=n.cx+n.half*.52,i=n.cz-n.half*.52;o(a,i,n.depth>=3?.92:1.08)}for(let n=0;n<2&&t.length<tn;n++){const a=n===0?1.72:2.52,i=16;for(let r=0;r<i&&t.length<tn;r++){const c=r/i*Math.PI*2+n*.2+Math.PI/16;o(Math.cos(c)*a,Math.sin(c)*a,n===0?1:.88)}}return t.sort((n,a)=>n.phase-a.phase),t.slice(0,tn)}function H0(){const e=[],s=[-.26,-.1,.1,.26],o=[0,Math.PI*.5,Math.PI,Math.PI*1.5];for(let n=0;n<4;n++){const a=o[n],i=Math.cos(a),r=Math.sin(a),c=(h,d,p)=>{const l=Math.hypot(h,p);let u=h,m=p;if(l>2.72){const f=2.72/l;u*=f,m*=f}return new Y(u*i-m*r,d,u*r+m*i)};for(let h=0;h<s.length;h++){const d=s[h],p=d>=0?1:-1,l=Math.abs(d)>.18,u=l?.88:.62,m=l?2.42:2.44,f=[c(d*.85,.315,.72),c(d*.92,.315,1.06),c(d+p*.12,.232,1.32),c(d+p*u*.58,.222,1.62),c(d+p*u*(l?1:.92),.222,1.96),c(d+p*u*1.04,.12,2.24),c(d+p*u*1.08,.112,m)];e.push(new vs(f,!1,"centripetal",.2))}}return e}function Y0(){const e=[],t=[[1,1],[-1,1],[-1,-1],[1,-1]],s=[-.075,.075];for(const[o,n]of t){const a=Math.SQRT1_2,i=-n*a,r=o*a;for(const c of s){const h=i*c,d=r*c,p=[new Y(o*.93+h,.34,n*.93+d),new Y(o*1.06+h,.405,n*1.06+d),new Y(o*1.22+h,.44,n*1.22+d),new Y(o*1.38+h,.405,n*1.38+d),new Y(o*1.54+h,.34,n*1.54+d)];e.push(new vs(p,!1,"centripetal",.35))}}return e}const X0=`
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
`,q0=`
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

  ${pn}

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
`;function $0(e){const t=new He;t.name="SiliconCircuitAssembly",t.visible=!0;const s=[],o=[],n=B=>(s.push(B),B),a=B=>(o.push(B),B),i=new He,r=new He,c=new He,h=new He,d=new He;d.userData.skipMorphSample=!0,d.userData.skipSurfaceSample=!0;const p=new He;t.add(i,r,c,h,d,p);const l=Wo({mode:cs.modeB,span:2.6,noiseScale:.95,edgeWidth:.04,direction:-1}),u=no(3.15,.36);u.holes.push(Co(0,2.48,.62,.16,.06),Co(0,-2.48,.62,.16,.06),Co(2.48,0,.16,.62,.06),Co(-2.48,0,.16,.62,.06));const m=n(new ot(u,{depth:.12,bevelEnabled:!0,bevelThickness:.035,bevelSize:.035,bevelSegments:2,curveSegments:1}));m.rotateX(-Math.PI/2);const f=a(new re({color:1381670,metalness:.88,roughness:.38,bumpMap:e.circuitBump,bumpScale:.012,emissive:new E(1315112),emissiveIntensity:.25})),y=new z(m,f);y.position.y=-.06,i.add(y);const M=no(3.26,.36),b=n(new ot(M,{depth:.06,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:2}));b.rotateX(-Math.PI/2);const v=a(new re({color:460557,metalness:.9,roughness:.36,normalMap:e.brushedNormal,normalScale:new C(.35,.35)})),g=new z(b,v);g.position.y=-.16,i.add(g);const w=no(2.24,.38);w.holes.push(Co(1.22,1.22,.22,.22,.06),Co(-1.22,1.22,.22,.22,.06),Co(-1.22,-1.22,.22,.22,.06),Co(1.22,-1.22,.22,.22,.06));const S=n(new ot(w,{depth:.09,bevelEnabled:!0,bevelThickness:.025,bevelSize:.025,bevelSegments:2}));S.rotateX(-Math.PI/2);const T=new z(S,f);T.position.y=.095,r.add(T);const P=no(2.18,.38);P.holes.push(no(2.11,.38));const x=n(new ot(P,{depth:.02,bevelEnabled:!1}));x.rotateX(-Math.PI/2);const R=a(new re({color:7231183,metalness:.72,roughness:.42,emissive:new E(7231183),emissiveIntensity:.38,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),F=new z(x,R);F.position.y=.205,r.add(F);const _=no(1.24,.34),k=n(new ot(_,{depth:.11,bevelEnabled:!0,bevelThickness:.022,bevelSize:.022,bevelSegments:2}));k.rotateX(-Math.PI/2);const $=a(new re({color:1118758,metalness:.88,roughness:.42,normalMap:e.brushedNormal,normalScale:new C(.22,.22),bumpMap:e.circuitBump,bumpScale:.01,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})),D=new z(k,$);D.position.y=.17,D.userData.morphSampleWeight=1.8,c.add(D);const ne=new Bt(Co(0,0,.27,.27,.06).getPoints()),U=n(new ot(ne,{depth:.085,bevelEnabled:!0,bevelThickness:.014,bevelSize:.014,bevelSegments:2}));U.rotateX(-Math.PI/2);const ve=new Bt(Co(0,0,.235,.235,.05).getPoints());ve.holes.push(Co(0,0,.175,.175,.036));const W=n(new ot(ve,{depth:.012,bevelEnabled:!0,bevelThickness:.005,bevelSize:.005,bevelSegments:1}));W.rotateX(-Math.PI/2);const Se=a(new re({color:1907764,metalness:.78,roughness:.22,envMapIntensity:1.65,bumpMap:e.circuitBump,bumpScale:.014,emissive:new E(5390504),emissiveIntensity:.22})),le=a(new re({color:10920642,metalness:.92,roughness:.22,normalMap:e.brushedNormal,normalScale:new C(.3,.3),emissive:new E(7231183),emissiveIntensity:.18})),ge=[[-.36,-.36],[.36,-.36],[-.36,.36],[.36,.36]];for(const[B,fe]of ge){const oe=new z(U,Se);oe.position.set(B,.295,fe),oe.userData.morphSampleWeight=1.8;const Ie=new z(W,le);Ie.position.set(B,.396,fe),Ie.userData.morphSampleWeight=1.8,c.add(oe,Ie)}const N=no(.24,.35),ee=n(new ot(N,{depth:.1,bevelEnabled:!0,bevelThickness:.014,bevelSize:.014,bevelSegments:2}));ee.rotateX(-Math.PI/2);const j=no(.205,.35);j.holes.push(no(.135,.35));const Me=n(new ot(j,{depth:.012,bevelEnabled:!0,bevelThickness:.005,bevelSize:.005,bevelSegments:1}));Me.rotateX(-Math.PI/2);const V=a(new re({color:2368066,metalness:.82,roughness:.24,bumpMap:e.circuitBump,bumpScale:.016,emissive:new E(8219360),emissiveIntensity:.34})),q=new z(ee,V);q.position.y=.295,q.userData.morphSampleWeight=1.8;const ce=new z(Me,le);ce.position.y=.411,ce.userData.morphSampleWeight=1.8,c.add(q,ce);const pe=no(.935,.35),de=n(new ot(pe,{depth:.056,bevelEnabled:!0,bevelThickness:.024,bevelSize:.024,bevelSegments:3}));de.rotateX(-Math.PI/2);const Z=a(new Fo({color:1446699,metalness:.08,roughness:.07,reflectivity:.94,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.65,transparent:!0,opacity:1,depthWrite:!1})),J=new z(de,Z);J.position.y=.455,J.renderOrder=2,h.add(J);const me=no(1.03,.35);me.holes.push(no(.965,.35));const we=n(new ot(me,{depth:.055,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:1}));we.rotateX(-Math.PI/2);const Te=a(new re({color:3880284,metalness:.86,roughness:.42,emissive:new E(7231183),emissiveIntensity:.16,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),Le=new z(we,Te);Le.position.y=.45,h.add(Le);const _e=z0(),Je=n(G0()),pt=a(new re({color:11710155,metalness:.94,roughness:.22,envMapIntensity:1.55,normalMap:e.brushedNormal,normalScale:new C(.24,.24),emissive:new E(4931450),emissiveIntensity:.08})),Pe=new vt(Je,pt,Yr);Pe.instanceMatrix.setUsage(uo),Pe.userData.morphSampleWeight=1.8,c.add(Pe);const{root:ae,leaves:be}=O0(3.05,4),et=n(W0(ae)),it=a(new kr({color:7231183,transparent:!0,opacity:.25,depthWrite:!1})),A=new Fr(et,it);A.userData.skipMorphSample=!0,A.userData.skipSurfaceSample=!0,d.add(A);const Q=U0(be),Be=n(new Ft(.072,.026,.044));Be.translate(0,.013,0);const Ne=n(new Ft(.082,.022,.036));Ne.translate(0,.011,0);const Ge=a(new re({color:16777215,metalness:.26,roughness:.42,emissive:new E(2629962),emissiveIntensity:.16})),X=a(new re({color:11841737,metalness:.92,roughness:.24,normalMap:e.brushedNormal,roughnessMap:e.brushedRoughness,emissive:new E(7231183),emissiveIntensity:.1})),je=new vt(Be,Ge,_s);je.instanceMatrix.setUsage(uo);const L=new vt(Ne,X,_s);L.instanceMatrix.setUsage(uo);const xe=new E(1776170),G=new E(2630973),he=new E(3551064);for(let B=0;B<Q.length;B++)Q[B].isComputePillar?Ts.copy(G).lerp(he,B%5*.2):Ts.copy(xe).lerp(G,B%4*.22),je.setColorAt(B,Ts);je.instanceColor&&(je.instanceColor.needsUpdate=!0),r.add(je,L);const Ye=V0(be),ke=no(.032,.36),ze=n(new ot(ke,{depth:.011,bevelEnabled:!0,bevelThickness:.002,bevelSize:.002,bevelSegments:1}));ze.rotateX(-Math.PI/2);const $e=a(new re({color:16777215,metalness:.62,roughness:.28,emissive:new E(7231183),emissiveIntensity:.55})),Fe=new vt(ze,$e,tn);Fe.instanceMatrix.setUsage(uo);const H=new jo;for(let B=0;B<Ye.length;B++){const fe=Ye[B];H.position.set(fe.x,fe.y,fe.z),H.rotation.set(0,Math.PI*.25,0),H.scale.setScalar(fe.scale),H.updateMatrix(),Fe.setMatrixAt(B,H.matrix),Fe.setColorAt(B,ur)}Fe.instanceMatrix.needsUpdate=!0,Fe.instanceColor&&(Fe.instanceColor.needsUpdate=!0),r.add(Fe);const ie=H0(),ue=Y0(),Ce=a(new It({vertexShader:X0,fragmentShader:q0,uniforms:{uProgress:{value:$s},uTime:{value:0},uOpacity:{value:0},uPulseBoost:{value:1},uMorphAmount:l.uMorphAmount,uMorphMode:l.uMorphMode,uMorphCenter:l.uMorphCenter,uMorphSpan:l.uMorphSpan,uMorphNoiseScale:l.uMorphNoiseScale,uMorphEdgeWidth:l.uMorphEdgeWidth,uMorphEdgeColor:l.uMorphEdgeColor,uMorphCoreColor:l.uMorphCoreColor},transparent:!0,depthWrite:!1})),se=Math.min(cr,ie.length),We=Math.min(hr,ue.length),ht=se+We*2,Qe=n(new eo(.036,.036,.014,12));Qe.translate(0,.007,0);const gt=a(new re({color:12104910,metalness:.92,roughness:.22,envMapIntensity:1.45,normalMap:e.brushedNormal,normalScale:new C(.25,.25),emissive:new E(7231183),emissiveIntensity:.14})),Ue=new vt(Qe,gt,ht),Ae=new jo,Ve=[];let Mt=0;for(let B=0;B<se;B++){const oe=B%4===1||B%4===2?.022:.015,Ie=ie[B],nt=new ts(Ie,28,oe,6,!1),Ct=nt.getAttribute("position").count,bt=B/cr*1.7+B%2*.35,zt=B%2===0?1:-1;nt.setAttribute("aPhase",new rt(new Float32Array(Ct).fill(bt),1)),nt.setAttribute("aDirection",new rt(new Float32Array(Ct).fill(zt),1)),nt.setAttribute("aLayer",new rt(new Float32Array(Ct).fill(0),1)),Ve.push(nt);const Ze=Ie.getPoint(1);Ae.position.set(Ze.x,zs(Ze.x,Ze.z)-.001,Ze.z),Ae.rotation.set(0,0,0),Ae.scale.set(1,1,1),Ae.updateMatrix(),Ue.setMatrixAt(Mt++,Ae.matrix)}for(let B=0;B<We;B++){const fe=ue[B],oe=new ts(fe,22,.016,6,!1),Ie=oe.getAttribute("position").count,nt=B/hr*2.1+.18,Ct=B%2===0?1:-1;oe.setAttribute("aPhase",new rt(new Float32Array(Ie).fill(nt),1)),oe.setAttribute("aDirection",new rt(new Float32Array(Ie).fill(Ct),1)),oe.setAttribute("aLayer",new rt(new Float32Array(Ie).fill(1),1)),Ve.push(oe);const bt=fe.getPoint(0),zt=fe.getPoint(1);for(const Ze of[bt,zt]){const Dt=zs(Ze.x,Ze.z)-.002,ct=Math.max(.02,Ze.y-Dt);Ae.position.set(Ze.x,Dt,Ze.z),Ae.rotation.set(0,0,0),Ae.scale.set(.68,ct/.014,.68),Ae.updateMatrix(),Ue.setMatrixAt(Mt++,Ae.matrix)}}if(Ve.length>0){const B=n(Mo(Ve,!1));for(const oe of Ve)oe.dispose();const fe=new z(B,Ce);p.add(fe)}Ue.instanceMatrix.needsUpdate=!0,i.add(Ue);const dt=[{mat:f,baseEmissive:.25},{mat:v,baseEmissive:0},{mat:R,baseEmissive:.38},{mat:$,baseEmissive:0},{mat:Se,baseEmissive:.22},{mat:le,baseEmissive:.18},{mat:V,baseEmissive:.34},{mat:Te,baseEmissive:.16},{mat:pt,baseEmissive:.08},{mat:Ge,baseEmissive:.16},{mat:X,baseEmissive:.1},{mat:$e,baseEmissive:.55},{mat:gt,baseEmissive:.14}];for(const B of dt)B.mat.transparent=!1,B.mat.depthWrite=!0;const Tt=dt.map(B=>B.mat).filter(B=>B!==f);qi(Tt,l,"silicon-v2");const lt={uClockTime:{value:0},uClockBoost:{value:.85}};Ee(f,l,"silicon-wafer");const yt=f.onBeforeCompile;f.customProgramCacheKey=()=>"silicon-wafer-morph-v2",f.onBeforeCompile=(B,fe)=>{yt.call(f,B,fe),B.uniforms.uClockTime=lt.uClockTime,B.uniforms.uClockBoost=lt.uClockBoost,B.fragmentShader=B.fragmentShader.replace("#include <common>",`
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
        `)},f.needsUpdate=!0;const Gt={uCapReveal:{value:1}};Ee(Z,l,"silicon-glass");const Xt=Z.onBeforeCompile;Z.customProgramCacheKey=()=>"silicon-glass-morph-v2",Z.onBeforeCompile=(B,fe)=>{Xt.call(Z,B,fe),B.uniforms.uCapReveal=Gt.uCapReveal,B.vertexShader=B.vertexShader.replace("#include <common>",`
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
        `)},Z.needsUpdate=!0;const wt=new jo;let Nt=-1;function ye(B,fe,oe,Ie){const nt=B>=B0&&B<=_0;if(t.visible=nt,!nt)return;const Ct=Re((B-cs.pStart)/(cs.pEnd-cs.pStart)),bt=So(Ct).assembleB,zt=Re((B-Ss.pStart)/(Ss.pEnd-Ss.pStart)),Ze=So(zt).dissolveA,Dt=Yt(cs.pStart,cs.pEnd,B),ct=qe($s,ir,B),Qt=Yt($s,ir,B),Kt=Re((B-lr)/(F0-lr)),Ot=Yt(Ss.pStart,Ss.pEnd,B),Jt=Re((1.6-window.innerWidth/window.innerHeight)/.27),Lt=Ie?.52:.73-.12*Jt,Vo=ft(.92,1,Dt),mo=ft(1,.96,Ot),To=Lt*Vo*mo;t.scale.setScalar(To);const Ws=Ie?0:ft(.56,.78,Qt),Ho=Ie?ft(.62,.56,Qt):ft(.28,.42,Qt),ns=ft(-.14,0,Dt),Us=Math.sin(fe*.55)*.032*Qt*(1-Ot);t.position.set(ft(Ws,0,Ot*.35),ft(Ho,Ie?.42:.24,Ot*.55)+Us,ns);const K=ys(B),Oe=(oe.active?1:.45)*K,at=oe.smoothX*Oe,Wt=oe.smoothY*Oe,mt=ft(.22,.4,Qt);t.rotation.x=ft(mt,.3,Ot)+Wt*.09;const to=ft(-.34,.44,Kt)+Math.sin(fe*.22)*.04;t.rotation.y=to+at*.14,t.rotation.z=ft(.03,0,Qt)-at*.03;const qt=qe($s,.506,B),Ke=qe($s,.514,B);if(i.scale.y=ft(.55,1,qt),r.scale.y=ft(.42,1,Ke),r.position.y=ft(-.04,0,Ke),c.scale.y=ft(.46,1,ct),c.position.y=ft(-.08,0,ct),h.position.y=ft(.18,0,ct)+Math.sin(fe*.9)*.008*ct,h.scale.setScalar(ft(.92,1,ct)),d.scale.setScalar(ft(.9,1,Ke)),p.scale.y=ft(.45,1,ct),Math.abs(ct-Nt)>1e-4){Nt=ct;for(let Xe=0;Xe<Q.length;Xe++){const At=Q[Xe],Po=Xe/_s*.35,fo=qe(Po,1,ct),Ut=At.scale,Bo=Ut*Math.max(.08,fo);wt.position.set(At.x,At.baseY,At.z),wt.rotation.set(0,At.rotationY,0),wt.scale.set(Ut,Bo,Ut),wt.updateMatrix(),je.setMatrixAt(Xe,wt.matrix),L.setMatrixAt(Xe,wt.matrix)}je.instanceMatrix.needsUpdate=!0,L.instanceMatrix.needsUpdate=!0;for(let Xe=0;Xe<_e.length;Xe++){const At=_e[Xe],Po=At.phase*.32,fo=qe(Po,1,ct),Ut=At.scale,Bo=Ut*Math.max(.06,fo);wt.position.set(At.x,At.y,At.z),wt.rotation.set(0,At.rotationY,0),wt.scale.set(Ut,Bo,Ut),wt.updateMatrix(),Pe.setMatrixAt(Xe,wt.matrix)}Pe.instanceMatrix.needsUpdate=!0}const xt=Kt*6.283185+fe*1.15;for(let Xe=0;Xe<Ye.length;Xe++){const At=Ye[Xe],Po=Math.sin(xt-At.phase*6.283185-At.radialNorm*2.6)*.5+.5,fo=Po*Po*Po;Ts.copy(ur).lerp(D0,fo*.85),fo>.72&&Ts.lerp(L0,(fo-.72)*2.2),Fe.setColorAt(Xe,Ts)}Fe.instanceColor&&(Fe.instanceColor.needsUpdate=!0),B<.56?(l.uMorphMode.value=cs.modeB,l.uMorphAmount.value=1-bt,l.uMorphDirection.value=-1):(l.uMorphMode.value=Ss.modeA,l.uMorphAmount.value=Ze,l.uMorphDirection.value=1),l.uMorphCenter.value.copy(t.position),lt.uClockTime.value=fe,lt.uClockBoost.value=.75+.35*Math.sin(Kt*Math.PI);const ut=ft(.75,1.18,qe(.495,.535,B));Ce.uniforms.uProgress.value=B,Ce.uniforms.uTime.value=fe,Ce.uniforms.uOpacity.value=Re(ct*1.1),Ce.uniforms.uPulseBoost.value=ut,p.visible=ct>.002&&l.uMorphAmount.value<.999;const oo=.25*(bt*(1-Ze))*Ke;d.visible=oo>.002,d.visible&&(it.opacity=oo),Gt.uCapReveal.value=ft(.55,1,ct),J.visible=l.uMorphAmount.value<.999;const De=.9+.14*Math.sin(fe*1.4);for(const Xe of dt)Xe.baseEmissive>0&&(Xe.mat.emissiveIntensity=Xe.baseEmissive*De)}function Pt(){for(const B of s)B.dispose();for(const B of o)B.dispose();s.length=0,o.length=0}return{group:t,update:ye,dispose:Pt}}const hs=new Y,Ps=new Y,xs=new Y,pr=new Y,dr=new Y,Zs=new Y,En=new Y,js=new Y,oa=new Oo,sa=new Oo,Xo=new Oo,na=new Oo,mr=1e-6,Z0=1e-9,fr=1e-9,j0=1e-6,Q0=1e-8,ln=.5,Rn=1024,K0=.6180339887;function J0(e){let t=e>>>0;return()=>{t=t+1831565813|0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function $o(e){const t=e.elements;for(let s=0;s<16;s++)if(!Number.isFinite(t[s]))return!1;return!0}function aa(e){return Number.isFinite(e.x)&&Number.isFinite(e.y)&&Number.isFinite(e.z)}function ec(e){return Number.isFinite(e)?e<=0?0:e>=1?1:e:.5}function tc(e,t){let s=Math.abs(e|0),o=Math.abs(t|0);for(;o!==0;){const n=s%o;s=o,o=n}return s}function oc(e){var t,s;return!e.visible||((t=e.userData)==null?void 0:t.skipMorphSample)===!0||((s=e.userData)==null?void 0:s.skipSurfaceSample)===!0}function sc(e){var s;const t=(s=e.userData)==null?void 0:s.morphSampleWeight;return typeof t=="number"&&Number.isFinite(t)?t>0?t:0:1}function nc(e){return{vertices:new Float32Array(Rn*9),normals:new Float32Array(Rn*3),areas:new Float64Array(Rn),count:0,capacity:Rn,totalArea:0}}function ac(e){if(e.count<e.capacity)return;const t=e.capacity*2,s=new Float32Array(t*9);if(s.set(e.vertices),e.vertices=s,e.normals.length>0){const n=new Float32Array(t*3);n.set(e.normals),e.normals=n}const o=new Float64Array(t);o.set(e.areas),e.areas=o,e.capacity=t}function vr(e,t,s,o,n){if(o<=0)return;const a=e.attributes.position;if(!a||a.itemSize<3||a.count<3)return;const i=a.count,r=e.index,c=Math.floor(r?r.count/3:i/3);if(c<=0)return;const h=n.normals.length>0,d=s<0;for(let p=0;p<c;p++){const l=p*3,u=r?r.getX(l):l,m=r?r.getX(l+1):l+1,f=r?r.getX(l+2):l+2;if(u<0||u>=i||m<0||m>=i||f<0||f>=i||(hs.fromBufferAttribute(a,u).applyMatrix4(t),Ps.fromBufferAttribute(a,m).applyMatrix4(t),xs.fromBufferAttribute(a,f).applyMatrix4(t),!aa(hs)||!aa(Ps)||!aa(xs)))continue;pr.subVectors(Ps,hs),dr.subVectors(xs,hs),Zs.crossVectors(pr,dr);const y=Zs.length(),M=.5*y;if(!Number.isFinite(M)||M<=fr)continue;const b=M*o;if(!Number.isFinite(b)||b<=fr)continue;ac(n);const v=n.count*9;if(n.vertices[v]=hs.x,n.vertices[v+1]=hs.y,n.vertices[v+2]=hs.z,n.vertices[v+3]=Ps.x,n.vertices[v+4]=Ps.y,n.vertices[v+5]=Ps.z,n.vertices[v+6]=xs.x,n.vertices[v+7]=xs.y,n.vertices[v+8]=xs.z,h){const g=n.count*3;if(y>j0){const w=(d?-1:1)/y;n.normals[g]=Zs.x*w,n.normals[g+1]=Zs.y*w,n.normals[g+2]=Zs.z*w}else n.normals[g]=0,n.normals[g+1]=1,n.normals[g+2]=0}n.totalArea+=b,n.areas[n.count]=n.totalArea,n.count+=1}}function Xr(e,t,s){if(oc(e))return;const o=sc(e);if(o>0){const a=e;if(a.isInstancedMesh){const i=a.geometry,r=a.instanceMatrix;if(i&&r&&$o(a.matrixWorld)){const c=Math.min(a.count,r.count);for(let h=0;h<c;h++){if(a.getMatrixAt(h,oa),!$o(oa)||(sa.multiplyMatrices(a.matrixWorld,oa),!$o(sa))||(Xo.multiplyMatrices(t,sa),!$o(Xo)))continue;const d=Xo.determinant();!Number.isFinite(d)||Math.abs(d)<mr||vr(i,Xo,d,o,s)}}}else{const i=e;if(i.isMesh&&i.geometry&&$o(i.matrixWorld)&&(Xo.multiplyMatrices(t,i.matrixWorld),$o(Xo))){const r=Xo.determinant();Number.isFinite(r)&&Math.abs(r)>=mr&&vr(i.geometry,Xo,r,o,s)}}}const n=e.children;for(let a=0;a<n.length;a++)Xr(n[a],t,s)}function rc(e,t,s,o,n){const a=Number.isFinite(o.x)?o.x:0,i=Number.isFinite(o.y)?o.y:0,r=Number.isFinite(o.z)?o.z:0;for(let c=0;c<s;c++){const h=n()*2-1,d=n()*Math.PI*2,p=Math.sqrt(Math.max(0,1-h*h)),l=p*Math.cos(d),u=h,m=p*Math.sin(d),f=c*3;e[f]=a+ln*l,e[f+1]=i+ln*u,e[f+2]=r+ln*m,t&&(t[f]=l,t[f+1]=u,t[f+2]=m)}}function gr(e,t,s,o,n,a,i=!0){const r=Number.isFinite(t)?Math.max(0,Math.floor(t)):0;if(r===0)return{positions:new Float32Array(0),normals:new Float32Array(0),fields:new Float32Array(0),center:new Y,rmsRadius:0};const c=J0(s),h=new Float32Array(r*3),d=new Float32Array(r*3),p=new Float32Array(r);e.updateMatrixWorld(!0),$o(e.matrixWorld)&&Math.abs(e.matrixWorld.determinant())>=Z0?na.copy(e.matrixWorld).invert():na.identity();const l=nc();Xr(e,na,l);const u=new Y;let m=ln;if(l.count===0||l.totalArea<=Q0||!Number.isFinite(l.totalArea))rc(h,d,r,u,c);else{const y=l.areas,M=l.vertices,b=l.normals,v=l.count,g=l.totalArea;let w=0,S=0,T=0;for(let F=0;F<r;F++){const _=c()*g;let k=0,$=v-1;for(;k<$;){const V=k+$>>>1;y[V]<_?k=V+1:$=V}const D=c(),ne=c(),U=Math.sqrt(D),ve=1-U,W=U*(1-ne),Se=U*ne,le=k*9,ge=k*3,N=F*3,ee=ve*M[le]+W*M[le+3]+Se*M[le+6],j=ve*M[le+1]+W*M[le+4]+Se*M[le+7],Me=ve*M[le+2]+W*M[le+5]+Se*M[le+8];h[N]=ee,h[N+1]=j,h[N+2]=Me,d[N]=b[ge],d[N+1]=b[ge+1],d[N+2]=b[ge+2],w+=ee,S+=j,T+=Me}const P=1/r;u.set(w*P,S*P,T*P);let x=0;for(let F=0;F<r;F++){const _=F*3,k=h[_]-u.x,$=h[_+1]-u.y,D=h[_+2]-u.z;x+=k*k+$*$+D*D}const R=Math.sqrt(x*P);m=Number.isFinite(R)&&R>1e-4?R:ln}const f=i&&$o(e.matrixWorld);f?js.copy(u).applyMatrix4(e.matrixWorld):js.copy(u);for(let y=0;y<r;y++){const M=y*3;let b=h[M],v=h[M+1],g=h[M+2];f&&(En.set(b,v,g).applyMatrix4(e.matrixWorld),b=En.x,v=En.y,g=En.z);const w=Gi(b,v,g,js.x,js.y,js.z,n,o),S=Li(b*a,v*a,g*a)*.24;p[y]=ec(w+S)}return{positions:h,normals:d,fields:p,center:u,rmsRadius:m}}function ic(e,t,s){const o=Math.min(Number.isFinite(s)?Math.max(0,Math.floor(s)):0,Math.floor(e.positions.length/3),Math.floor(t.positions.length/3),e.fields.length,t.fields.length);if(o===0)return{posA:new Float32Array(0),normA:new Float32Array(0),posB:new Float32Array(0),normB:new Float32Array(0),phase:new Float32Array(0)};const n=new Float64Array(o),a=new Float64Array(o),i=new Int32Array(o),r=new Int32Array(o),c=1/(Math.PI*2),h=e.center.x,d=e.center.z,p=t.center.x,l=t.center.z;for(let v=0;v<o;v++){const g=v*3,w=Math.atan2(e.positions[g+2]-d,e.positions[g]-h)*c,S=Math.atan2(t.positions[g+2]-l,t.positions[g]-p)*c;n[v]=4*e.fields[v]+.45*w,a[v]=4*(1-t.fields[v])+.45*S,i[v]=v,r[v]=v}i.sort((v,g)=>n[v]-n[g]),r.sort((v,g)=>a[v]-a[g]);let u=Math.max(1,Math.round(o*K0));if(o>1)for(;tc(u,o)!==1;)u=(u+1)%o,u===0&&(u=1);else u=1;const m=new Float32Array(o*3),f=new Float32Array(o*3),y=new Float32Array(o*3),M=new Float32Array(o*3),b=new Float32Array(o*2);for(let v=0;v<o;v++){const g=v*u%o,w=i[v],S=r[v],T=g*3,P=w*3,x=S*3;m[T]=e.positions[P],m[T+1]=e.positions[P+1],m[T+2]=e.positions[P+2],f[T]=e.normals[P],f[T+1]=e.normals[P+1],f[T+2]=e.normals[P+2],y[T]=t.positions[x],y[T+1]=t.positions[x+1],y[T+2]=t.positions[x+2],M[T]=t.normals[x],M[T+1]=t.normals[x+1],M[T+2]=t.normals[x+2];const R=.22+.25*e.fields[w],F=Math.min(.985,Math.max(.54+.24*(1-t.fields[S]),R+.26)),_=g*2;b[_]=R,b[_+1]=F}return{posA:m,normA:f,posB:y,normB:M,phase:b}}const co=1600,lc=1050,cc=720,pa=900,hc=550,uc=420,Qs=St.length,ra=.885,pc=2.6,dc=3.6,Mr={x:0,y:0,smoothX:0,smoothY:0,active:!1},mc=new E("#1A1830"),fc=new E("#3C3A5C"),vc=new E("#6E56CF"),gc=new E("#B8B4D8");function Mc(e){let t=e>>>0;return()=>{t=t+1831565813|0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function yc(e,t){return t||e>=2?cc:e>=1?lc:co}function wc(e,t){return t||e>=2?uc:e>=1?hc:pa}function yr(e,t,s){if(t.setFromObject(e),t.isEmpty())return 3;t.getSize(s);const o=s.length()*.5;return!Number.isFinite(o)||o<.1?3:Math.min(dc,Math.max(pc,o))}function bc(){const e=[0,0,.35],t=[.5,0,-.02],s=[0,0,-.35],o=[-.5,0,-.02],n=[0,.155,.12],a=[0,.125,-.14],i=[0,-.085,.11],r=[0,-.068,-.13],c=[[e,t,n],[t,a,n],[t,s,a],[s,o,a],[o,n,a],[o,e,n],[t,e,i],[r,t,i],[s,t,r],[o,s,r],[i,o,r],[e,o,i]],h=new Float32Array(c.length*9),d=new Float32Array(c.length*6),p=new Y,l=new Y,u=new Y,m=new Y,f=new Y,y=new Y,M=new Y;for(let v=0;v<c.length;v++){const g=c[v];if(p.set(g[0][0],g[0][1],g[0][2]),l.set(g[1][0],g[1][1],g[1][2]),u.set(g[2][0],g[2][1],g[2][2]),m.subVectors(l,p),f.subVectors(u,p),y.crossVectors(m,f),M.addVectors(p,l).add(u).multiplyScalar(1/3),y.dot(M)<0){const T=l.x,P=l.y,x=l.z;l.copy(u),u.set(T,P,x)}const w=v*9;h[w]=p.x,h[w+1]=p.y,h[w+2]=p.z,h[w+3]=l.x,h[w+4]=l.y,h[w+5]=l.z,h[w+6]=u.x,h[w+7]=u.y,h[w+8]=u.z;const S=v*6;d[S]=p.x+.5,d[S+1]=(p.z+.35)/.7,d[S+2]=l.x+.5,d[S+3]=(l.z+.35)/.7,d[S+4]=u.x+.5,d[S+5]=(u.z+.35)/.7}const b=new bo;return b.setAttribute("position",new rt(h,3)),b.setAttribute("uv",new rt(d,2)),b.computeVertexNormals(),b.computeBoundingSphere(),b}const qr=`
${Di}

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
`,Sc=`
${qr}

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
`,Tc=`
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
`,Pc=`
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,xc=`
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
`,Ac=`
varying vec2 vRingPos;

void main() {
  vRingPos = position.xy;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Cc=`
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
`;function Ic(e,t){const s=e.aPosA.array,o=e.aNormA.array,n=e.aPosB.array,a=e.aNormB.array,i=e.aPhase.array,r=e.aSeed.array;for(let c=0;c<co;c++){const h=t()*2-1,d=t()*Math.PI*2,p=Math.sqrt(Math.max(0,1-h*h)),l=p*Math.cos(d),u=h,m=p*Math.sin(d),f=c*3;s[f]=l,s[f+1]=u,s[f+2]=m,o[f]=l,o[f+1]=u,o[f+2]=m,n[f]=l,n[f+1]=u,n[f+2]=m,a[f]=l,a[f+1]=u,a[f+2]=m;const y=c*2,M=.02+t()*.45;i[y]=M,i[y+1]=Math.min(.985,M+.36+t()*.14);const b=c*4;r[b]=t(),r[b+1]=t(),r[b+2]=t(),r[b+3]=t()}e.aPosA.needsUpdate=!0,e.aNormA.needsUpdate=!0,e.aPosB.needsUpdate=!0,e.aNormB.needsUpdate=!0,e.aPhase.needsUpdate=!0,e.aSeed.needsUpdate=!0}function Ec(e){const t=new He;t.name="TransitionBridgeAssembly",t.visible=!0;const s={uSrcMatrix:{value:new Oo},uSrcNormalMat:{value:new zn},uDstMatrix:{value:new Oo},uDstNormalMat:{value:new zn},uMorphT:{value:0},uBridgeActive:{value:0},uTime:{value:0},uTorsion:{value:0},uRadialBurst:{value:0},uCurlAmp:{value:.45},uPivotCenter:{value:new Y},uFlowAxis:{value:new Y(0,1,0)},uPointer:{value:new C(0,0)},uShardScale:{value:1}},o=new re({color:16777215,metalness:.86,roughness:.22,envMapIntensity:1.85,normalMap:e.brushedNormal,normalScale:new C(.18,.18),roughnessMap:e.brushedRoughness,transparent:!1,depthWrite:!0,dithering:!0});o.customProgramCacheKey=()=>"morph-pbr-shards-v1",o.onBeforeCompile=N=>{N.uniforms.uSrcMatrix=s.uSrcMatrix,N.uniforms.uSrcNormalMat=s.uSrcNormalMat,N.uniforms.uDstMatrix=s.uDstMatrix,N.uniforms.uDstNormalMat=s.uDstNormalMat,N.uniforms.uMorphT=s.uMorphT,N.uniforms.uBridgeActive=s.uBridgeActive,N.uniforms.uTime=s.uTime,N.uniforms.uTorsion=s.uTorsion,N.uniforms.uRadialBurst=s.uRadialBurst,N.uniforms.uCurlAmp=s.uCurlAmp,N.uniforms.uPivotCenter=s.uPivotCenter,N.uniforms.uFlowAxis=s.uFlowAxis,N.uniforms.uPointer=s.uPointer,N.uniforms.uShardScale=s.uShardScale,N.vertexShader=N.vertexShader.replace("#include <common>",`
#include <common>
${qr}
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
`)};const n=new It({uniforms:{...s},vertexShader:Sc,fragmentShader:Tc,transparent:!0,depthWrite:!1,blending:ho,side:ms});Object.assign(n.uniforms,s);const a=bc(),i=a.getAttribute("position"),r=a.getAttribute("normal"),c=a.getAttribute("uv"),h=new wo(1,1),d=h.getAttribute("position"),p=h.getAttribute("normal"),l=h.getAttribute("uv"),u=h.getIndex(),m=new Oo().identity(),f=[];for(let N=0;N<Qs;N++){const ee=Mc(1380014678+N*2654435761),j=new ws(new Float32Array(co*3),3),Me=new ws(new Float32Array(co*3),3),V=new ws(new Float32Array(co*3),3),q=new ws(new Float32Array(co*3),3),ce=new ws(new Float32Array(co*2),2),pe=new ws(new Float32Array(co*4),4),de=new bo;de.setAttribute("position",i),de.setAttribute("normal",r),de.setAttribute("uv",c),de.setAttribute("aPosA",j),de.setAttribute("aNormA",Me),de.setAttribute("aPosB",V),de.setAttribute("aNormB",q),de.setAttribute("aPhase",ce),de.setAttribute("aSeed",pe),de.boundingSphere=new wa(new Y,100);const Z=new bo;Z.setAttribute("position",d),Z.setAttribute("normal",p),Z.setAttribute("uv",l),u&&Z.setIndex(u),Z.setAttribute("aPosA",j),Z.setAttribute("aNormA",Me),Z.setAttribute("aPosB",V),Z.setAttribute("aNormB",q),Z.setAttribute("aPhase",ce),Z.setAttribute("aSeed",pe),Z.boundingSphere=new wa(new Y,100);const J=new vt(de,o,co);J.name=`TransitionBridgeShards_${N}`,J.frustumCulled=!1,J.castShadow=!1,J.receiveShadow=!1,J.visible=!0;const me=new vt(Z,n,pa);me.name=`TransitionBridgeStreaks_${N}`,me.frustumCulled=!1,me.castShadow=!1,me.receiveShadow=!1,me.visible=!0;for(let Te=0;Te<co;Te++){J.setMatrixAt(Te,m);const Le=ee();Le<.5?J.setColorAt(Te,mc):Le<.75?J.setColorAt(Te,fc):Le<.9?J.setColorAt(Te,vc):J.setColorAt(Te,gc)}J.instanceMatrix.needsUpdate=!0,J.instanceColor&&(J.instanceColor.needsUpdate=!0);for(let Te=0;Te<pa;Te++)me.setMatrixAt(Te,m);me.instanceMatrix.needsUpdate=!0;const we={shardMesh:J,streakMesh:me,shardGeo:de,streakGeo:Z,aPosA:j,aNormA:Me,aPosB:V,aNormB:q,aPhase:ce,aSeed:pe,srcCenterLocal:new Y,dstCenterLocal:new Y,srcSpan:3,dstSpan:3,captured:!1};Ic(we,ee),f.push(we),t.add(J),t.add(me)}const y=new wo(14,14),M=new It({uniforms:{uAlpha:{value:0},uMorphT:{value:0},uTime:{value:0}},vertexShader:Pc,fragmentShader:xc,transparent:!0,depthWrite:!1,blending:ho,side:ms}),b=new z(y,M);b.name="TransitionBridgePedestalCaustic",b.rotation.x=-Math.PI*.5,b.frustumCulled=!1,b.visible=!0,t.add(b);const v=new Cr(.985,1,72),g=new It({uniforms:{uAlpha:{value:0},uMorphT:{value:0},uTime:{value:0}},vertexShader:Ac,fragmentShader:Cc,transparent:!0,depthWrite:!1,blending:ho,side:ms}),w=new z(v,g);w.name="TransitionBridgeVernierArc",w.frustumCulled=!1,w.visible=!0,t.add(w);const S=new wi,T=new Y,P=new Y,x=new Y,R=new Y,F=new Y,_=new Y(0,0,1),k=new Ds,$=new Ds,D=[];let ne=[],U=0;function ve(N){U=Number.isFinite(N)?Math.max(0,Math.floor(N)):0}function W(){for(let N=0;N<Qs;N++)f[N].shardMesh.visible=!1,f[N].streakMesh.visible=!1;b.visible=!1,w.visible=!1}function Se(N,ee){if(ne=N,N.length!==0){D.length=N.length;for(let j=0;j<N.length;j++)D[j]=N[j].group.visible;for(let j=0;j<Qs;j++){const Me=St[j],V=f[j],q=N[Me.srcIndex],ce=N[Me.dstIndex];if(!q||!ce){V.captured=!1;continue}q.group.visible=!0,q.update(Me.srcP,0,Mr,ee),q.group.updateMatrixWorld(!0);const pe=yr(q.group,S,T),de=gr(q.group,co,2e3+j*2,Me.modeA,pe,.95,!0);ce.group.visible=!0,ce.update(Me.dstP,0,Mr,ee),ce.group.updateMatrixWorld(!0);const Z=yr(ce.group,S,T),J=gr(ce.group,co,2e3+j*2+1,Me.modeB,Z,.95,!0),me=ic(de,J,co);V.aPosA.array.set(me.posA),V.aNormA.array.set(me.normA),V.aPosB.array.set(me.posB),V.aNormB.array.set(me.normB),V.aPhase.array.set(me.phase),V.aPosA.needsUpdate=!0,V.aNormA.needsUpdate=!0,V.aPosB.needsUpdate=!0,V.aNormB.needsUpdate=!0,V.aPhase.needsUpdate=!0,V.srcCenterLocal.copy(de.center),V.dstCenterLocal.copy(J.center),V.srcSpan=pe,V.dstSpan=Z,V.captured=!0}for(let j=0;j<N.length;j++)N[j].group.visible=D[j]}}function le(N,ee,j,Me){const V=Re(Number.isFinite(N)?N:0),q=fa(V);if(!q){W(),t.visible=!1;return}const{bridge:ce,localT:pe}=q,de=ce.id,Z=f[de],J=ne[ce.srcIndex],me=ne[ce.dstIndex];if(!Z||!J||!me){W(),t.visible=!1;return}const we=qe(0,.08,pe)*(1-qe(.92,1,pe));if(we<=.002){W(),t.visible=!1;return}t.visible=!0;const Te=yc(U,Me),Le=wc(U,Me);for(let be=0;be<Qs;be++){const et=be===de;f[be].shardMesh.visible=et,f[be].streakMesh.visible=et}Z.shardMesh.count=Te,Z.streakMesh.count=Le,J.group.updateWorldMatrix(!0,!1),me.group.updateWorldMatrix(!0,!1);const _e=J.group.matrixWorld,Je=me.group.matrixWorld;s.uSrcMatrix.value.copy(_e),s.uSrcNormalMat.value.getNormalMatrix(_e),s.uDstMatrix.value.copy(Je),s.uDstNormalMat.value.getNormalMatrix(Je),P.copy(Z.srcCenterLocal).applyMatrix4(_e),x.copy(Z.dstCenterLocal).applyMatrix4(Je),s.uPivotCenter.value.addVectors(P,x).multiplyScalar(.5),R.lerpVectors(P,x,pe),F.set(ce.flowAxis[0],ce.flowAxis[1],ce.flowAxis[2]),F.lengthSq()>1e-6?F.normalize():F.set(0,1,0),s.uFlowAxis.value.copy(F),s.uMorphT.value=pe,s.uBridgeActive.value=we,s.uTime.value=ee,s.uTorsion.value=ce.torsion,s.uRadialBurst.value=ce.radialBurst,s.uCurlAmp.value=Me?.36:.46,s.uPointer.value.set(j.smoothX,j.smoothY),s.uShardScale.value=Me?1.7:1.6;const pt=V<=ra;if(b.visible=pt,pt){const be=1-qe(ra-.045,ra,V);b.position.set(R.x,R.y-2.3,R.z),M.uniforms.uAlpha.value=Math.min(.22,we*be*.22),M.uniforms.uMorphT.value=pe,M.uniforms.uTime.value=ee}w.visible=!0;const Pe=.5*(Z.srcSpan+Z.dstSpan),ae=Math.max(1.35,Math.min(3.15,Pe*(.68+.1*Math.sin(pe*Math.PI))));w.position.copy(R),w.scale.setScalar(ae),k.setFromUnitVectors(_,F),$.setFromAxisAngle(_,ee*.12+pe*Math.PI*.5),w.quaternion.multiplyQuaternions(k,$),g.uniforms.uAlpha.value=Math.min(.26,we*.26),g.uniforms.uMorphT.value=pe,g.uniforms.uTime.value=ee}function ge(){for(let N=0;N<Qs;N++){const ee=f[N];ee.shardGeo.dispose(),ee.streakGeo.dispose(),ee.shardMesh.dispose(),ee.streakMesh.dispose()}a.dispose(),h.dispose(),o.dispose(),n.dispose(),y.dispose(),M.dispose(),v.dispose(),g.dispose()}return{group:t,captureKeyframes:Se,update:le,setQualityTier:ve,dispose:ge}}const Rc=`
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Nc=`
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
`;function kc(){const e=new It({name:"TransitionPostPass",uniforms:{tDiffuse:{value:null},uEnergy:{value:0},uVelocity:{value:0},uTime:{value:0},uAspect:{value:1}},vertexShader:Rc,fragmentShader:Nc,depthTest:!1,depthWrite:!1}),t=new Gr(e);return t.enabled=!1,t}const Ns=[{progress:0,color:new E("#07070D"),fogDensity:.05},{progress:.23,color:new E("#0B0D1D"),fogDensity:.052},{progress:.37,color:new E("#0D0F23"),fogDensity:.056},{progress:.5,color:new E("#121026"),fogDensity:.06},{progress:.62,color:new E("#0D0D20"),fogDensity:.058},{progress:.755,color:new E("#0D0D20"),fogDensity:.058},{progress:.76,color:new E("#0C0C1A"),fogDensity:.048},{progress:.89,color:new E("#0C0C1A"),fogDensity:.044},{progress:1,color:new E("#090914"),fogDensity:.024}],Ks=[{progress:0,color:new E("#6E56CF")},{progress:.23,color:new E("#746BE0")},{progress:.37,color:new E("#7D78EA")},{progress:.5,color:new E("#7E68DE")},{progress:.62,color:new E("#8874F2")},{progress:.755,color:new E("#8874F2")},{progress:.76,color:new E("#7C67E3")},{progress:.89,color:new E("#7A63DF")},{progress:1,color:new E("#7662DA")}],As=new E,wr=new E;function br(e){const t=e<0?0:e>1?1:e;return t*t*(3-2*t)}function Fc(e=256,t=256){const s=document.createElement("canvas");s.width=e,s.height=t;const o=s.getContext("2d");if(o){const a=o.createImageData(e,t),i=a.data;for(let r=0;r<t;r++){const h=(r+.5)/t*2-1,d=Math.abs(h),p=r===0||r===t-1,l=Math.exp(-(h*h)/.52),u=br((1-d)/.18),m=p?0:l*u;for(let f=0;f<e;f++){const y=(r*e+f)*4,M=f===0||f===e-1;let b=0;if(!M&&m>0){const w=(f+.5)/e*2-1,S=Math.abs(w),T=Math.exp(-(w*w)/.24),P=br((1-S)/.2);b=T*P*m}const v=Math.max(0,Math.min(255,Math.round(b*255)));i[y]=v,i[y+1]=v,i[y+2]=v,i[y+3]=255}}o.putImageData(a,0,0)}const n=new es(s);return n.name="StudioFeatheredSoftbox",n.colorSpace=Ms,n.wrapS=Ls,n.wrapT=Ls,n.minFilter=os,n.magFilter=os,n.generateMipmaps=!1,n.needsUpdate=!0,n}function Bc(e,t,s,o,n,a){const i=new Zo({color:new E(n).multiplyScalar(a),map:t,side:ms,toneMapped:!1}),r=new z(e,i);return r.scale.set(s,o,1),r}function _c(e,t,s){const o=new Zo({color:197382,side:ms,toneMapped:!1}),n=new z(e,o);return n.scale.set(t,s,1),n}function Dc(e){const t=new _r;t.background=new E("#07070D");const s=Fc(256,256),o=[],n=[],a=new Ft(24,16,24),i=new Zo({color:460557,side:Si}),r=new z(a,i);t.add(r),o.push(a),n.push(i);const c=new Ft(.45,14,18),h=new Zo({color:592147});o.push(c),n.push(h);const d=new z(c,h);d.position.set(-11.2,0,0),t.add(d);const p=new z(c,h);p.position.set(11.2,0,0),t.add(p);const l=new wo(1,1);o.push(l);const u=(U,ve,W,Se)=>{const le=Bc(l,s,U,ve,W,Se);return t.add(le),n.push(le.material),le},m=(U,ve)=>{const W=_c(l,U,ve);return t.add(W),n.push(W.material),W},f=u(14,.75,"#ECEAF4",4.4);f.position.set(0,6.2,-7.8),f.lookAt(0,0,0);const y=u(12.5,2.4,"#ECEAF4",2.4);y.position.set(0,7.2,-.6),y.rotation.x=Math.PI/2;const M=u(3,10.5,"#6E56CF",2.75);M.position.set(-9.4,1,-2),M.rotation.y=Math.PI/2.2;const b=u(2.8,11,"#C4B5FD",3.5);b.position.set(9.4,1.6,-2.6),b.rotation.y=-Math.PI/2.3;const v=u(3.6,10.5,"#463F7A",1.8);v.position.set(-8.9,1.1,3.6),v.lookAt(0,.3,0);const g=u(3.6,10.5,"#524B8A",1.95);g.position.set(8.9,1.2,3.6),g.lookAt(0,.3,0);const w=42*Math.PI/180,S=7.4,T=Math.sin(w)*S,P=Math.cos(w)*S,x=m(5.5,11);x.position.set(-T,.2,P),x.lookAt(0,.2,0);const R=m(5.5,11);R.position.set(T,.2,P),R.lookAt(0,.2,0);const F=u(3.6,7.2,"#9D9AB5",1.55);F.position.set(1.6,2.8,9.6),F.lookAt(0,0,0);const _=u(3.8,5.8,"#9A96C4",1.75);_.position.set(-1.9,3.2,9.4),_.lookAt(0,0,0);const k=u(7.6,3,"#6E56CF",1.9);k.position.set(2.2,-5.8,6.4),k.lookAt(0,0,0);const $=u(16,16,"#18142C",1);$.position.set(0,-6.8,0),$.rotation.x=-Math.PI/2;const D=new Ti(e),ne=D.fromScene(t,.035);for(const U of o)U.dispose();for(const U of n)U.dispose();return D.dispose(),{pmremTarget:ne,envMap:ne.texture,softboxTexture:s}}function Lc(e,t){const s=Math.max(0,Math.min(1,e));for(let n=0;n<Ns.length-1;n++){const a=Ns[n],i=Ns[n+1];if(s<=i.progress){const r=i.progress-a.progress||1,c=Math.max(0,Math.min(1,(s-a.progress)/r)),h=c*c*(3-2*c);return t.lerpColors(a.color,i.color,h),a.fogDensity+(i.fogDensity-a.fogDensity)*h}}const o=Ns[Ns.length-1];return t.copy(o.color),o.fogDensity}function Gc(e,t){const s=Math.max(0,Math.min(1,e));for(let o=0;o<Ks.length-1;o++){const n=Ks[o],a=Ks[o+1];if(s<=a.progress){const i=a.progress-n.progress||1,r=Math.max(0,Math.min(1,(s-n.progress)/i)),c=r*r*(3-2*r);t.lerpColors(n.color,a.color,c);return}}t.copy(Ks[Ks.length-1].color)}function zc(e,t){const{pmremTarget:s,envMap:o,softboxTexture:n}=Dc(e);t.environment=o,t.environmentIntensity=1.25;const a=new E("#07070D"),i=new ba(460557,Ns[0].fogDensity);t.background=a,t.fog=i;const r=new Sa(14208767,2.4);r.position.set(5,6,-4),r.castShadow=!1,t.add(r);const c=new Sa(7231183,2.25);c.position.set(-6,2.5,-3.5),c.castShadow=!1,t.add(c);const h=new bi(12891645,1.5,14,1.8);h.position.set(1.6,1.1,4.4),t.add(h);let d=Number.NaN,p=Number.NaN;const l=(v,g)=>{const w=Number.isFinite(v)?v:0,S=Number.isFinite(g)?g:0;Math.abs(w-d)<1e-4&&Math.abs(S-p)<1e-4||(d=w,p=S,h.position.set(w*3.5+1.6,S*2.2+1.1,4.4))};let u=Number.NaN,m=Number.NaN,f=-1,y=null;return{envMap:o,keyRim:r,counterRim:c,cursorLight:h,updatePointer:l,updateAtmosphere:(v,g,w=0)=>{const S=Number.isFinite(g)?Math.max(0,Math.min(1,g)):0,T=Number.isFinite(w)?w:0;if(v===y&&Math.abs(S-u)<1e-4&&Math.abs(T-m)<.001)return;v!==y&&(f=-1,y=v),u=S,m=T;const P=Lc(S,As),x=la(S),R=fa(S),F=R?R.localT:0,_=P+x*.012,k=As.getHex();v.background instanceof E?k!==f&&v.background.copy(As):(a.copy(As),v.background=a),v.fog instanceof ba?(k!==f&&v.fog.color.copy(As),v.fog.density=_):(i.color.copy(As),i.density=_,v.fog=i),r.intensity=2.4+x*1.2,c.intensity=2.25+x*1.15,v.environmentIntensity=1.25+x*.33,h.intensity=1.5+x*.8,Gc(S,wr),c.color.copy(wr);const $=S*Math.PI*1.4,D=Math.sin(F*Math.PI*2)*x*1.15,ne=Math.sin(T*.65)*.08,U=5*Math.cos($*.25)+1.8*Math.sin($*.5),ve=6-Math.sin($)*.85+ne,W=-4+Math.sin($*.35)*1.1,Se=Math.cos(D),le=Math.sin(D);r.position.set(U*Se-W*le,ve,U*le+W*Se);const ge=-6*Math.cos($*.22)-1.2*Math.sin($*.45),N=2.5+Math.cos($*.7)*.75-ne,ee=-3.5-Math.cos($*.3)*.9,j=Math.cos(-D),Me=Math.sin(-D);c.position.set(ge*j-ee*Me,N,ge*Me+ee*j),f=k},dispose:()=>{t.environment===o&&(t.environment=null);const v=[r,c,h];for(const g of v)t.remove(g),g.dispose();n.dispose(),s.dispose()}}}const Vt=640,io=960,$r=768,Oc=1152,O={backdropTop:"#0B0B17",backdropMid:"#131126",backdropBottom:"#090A14",coolMistPearl:"#ECEAF4",silverLavender:"#9D9AB5",smokedAmethyst:"#6E56CF",electricIris:"#9B87F5",softVioletGlow:"#C4B5FD",frameStroke:"rgba(196, 181, 253, 0.38)",hairlineSoft:"rgba(196, 181, 253, 0.26)",gridLine:"rgba(157, 154, 181, 0.22)"},Wc='"Playfair Display", "Cormorant Garamond", Georgia, "Times New Roman", serif',st='"JetBrains Mono", "SF Mono", "Fira Code", ui-monospace, Menlo, monospace',Uc='"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif',I={x:48,y:216,w:544,h:522};function Vc(e,t){const s=e.createLinearGradient(0,0,0,io);s.addColorStop(0,O.backdropTop),s.addColorStop(.48,O.backdropMid),s.addColorStop(1,O.backdropBottom),e.fillStyle=s,e.fillRect(0,0,Vt,io);const o=e.createRadialGradient(Vt*.5,io*.46,24,Vt*.5,io*.46,360);o.addColorStop(0,"rgba(110, 86, 207, 0.15)"),o.addColorStop(.55,"rgba(24, 20, 44, 0.08)"),o.addColorStop(1,"rgba(7, 7, 13, 0)"),e.fillStyle=o,e.fillRect(0,0,Vt,io);const n=e.createRadialGradient(Vt*.5,io*.5,Vt*.28,Vt*.5,io*.5,io*.64);n.addColorStop(0,"rgba(7, 7, 13, 0)"),n.addColorStop(1,"rgba(7, 7, 13, 0.52)"),e.fillStyle=n,e.fillRect(0,0,Vt,io);const a=24,i=Vt-a*2,r=io-a*2;e.strokeStyle=O.frameStroke,e.lineWidth=1,e.strokeRect(a+.5,a+.5,i-1,r-1);const c=12,h=[[a,a,1,1],[Vt-a,a,-1,1],[a,io-a,1,-1],[Vt-a,io-a,-1,-1]];e.strokeStyle="rgba(196, 181, 253, 0.78)",e.lineWidth=1.25;for(const[u,m,f,y]of h)e.beginPath(),e.moveTo(u,m+y*c),e.lineTo(u,m),e.lineTo(u+f*c,m),e.stroke(),e.beginPath(),e.moveTo(u-f*6,m),e.lineTo(u-f*2,m),e.moveTo(u,m-y*6),e.lineTo(u,m-y*2),e.stroke();e.save(),e.font=`600 18px ${st}`,e.fillStyle=O.softVioletGlow,e.textBaseline="middle",e.textAlign="left",e.fillText(t.index,48,68),e.strokeStyle="rgba(155, 135, 245, 0.55)",e.lineWidth=1,e.beginPath(),e.moveTo(84,68),e.lineTo(132,68),e.stroke(),e.font=`500 11px ${st}`,e.fillStyle=O.silverLavender,e.textAlign="right",e.fillText(`PLATE // ${t.index}`,Vt-48,68),e.font=`700 36px ${Wc}`,e.fillStyle=O.coolMistPearl,e.textAlign="left",e.textBaseline="alphabetic",e.fillText(t.title,48,128),e.font=`500 13px ${st}`,e.fillStyle=O.silverLavender,e.fillText(t.subtitle,49,162),e.strokeStyle=O.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(48,192.5),e.lineTo(Vt-48,192.5),e.stroke(),e.strokeStyle=O.electricIris,e.lineWidth=2,e.beginPath(),e.moveTo(48,192.5),e.lineTo(96,192.5),e.stroke(),e.fillStyle="rgba(7, 7, 13, 0.48)",e.fillRect(I.x,I.y,I.w,I.h),e.strokeStyle="rgba(157, 154, 181, 0.26)",e.lineWidth=1,e.strokeRect(I.x+.5,I.y+.5,I.w-1,I.h-1);const d=7;e.strokeStyle="rgba(196, 181, 253, 0.45)";const p=[[I.x,I.y,1,1],[I.x+I.w,I.y,-1,1],[I.x,I.y+I.h,1,-1],[I.x+I.w,I.y+I.h,-1,-1]];for(const[u,m,f,y]of p)e.beginPath(),e.moveTo(u,m+y*d),e.lineTo(u,m),e.lineTo(u+f*d,m),e.stroke();e.strokeStyle=O.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(48,762.5),e.lineTo(Vt-48,762.5),e.stroke(),e.font=`500 11px ${st}`,e.fillStyle="rgba(157, 154, 181, 0.82)",e.textAlign="left",e.fillText("SYSTEM SPECIFICATION",48,796),e.fillText("ARCHITECTURE",332,796),e.font=`500 13px ${st}`,e.fillStyle=O.coolMistPearl,e.fillText(t.metaLeft,48,822),e.fillText(t.metaRight,332,822);const l=890;e.strokeStyle="rgba(157, 154, 181, 0.34)",e.lineWidth=1,e.beginPath(),e.moveTo(48,l),e.lineTo(220,l),e.stroke();for(let u=0;u<=8;u++){const m=48+u*21.5,f=u%4===0?6:3;e.beginPath(),e.moveTo(m,l-f),e.lineTo(m,l+1),e.stroke()}e.font=`500 10px ${st}`,e.fillStyle="rgba(157, 154, 181, 0.75)",e.textAlign="right",e.fillText(t.id.toUpperCase(),Vt-48,l+3),e.restore()}function Hc(e,t,s,o,n,a){const i=Math.min(a,o/2,n/2);e.beginPath(),e.moveTo(t+i,s),e.lineTo(t+o-i,s),e.quadraticCurveTo(t+o,s,t+o,s+i),e.lineTo(t+o,s+n-i),e.quadraticCurveTo(t+o,s+n,t+o-i,s+n),e.lineTo(t+i,s+n),e.quadraticCurveTo(t,s+n,t,s+n-i),e.lineTo(t,s+i),e.quadraticCurveTo(t,s,t+i,s),e.closePath()}function Yc(e){e.save(),e.beginPath(),e.rect(I.x+1,I.y+1,I.w-2,I.h-2),e.clip(),e.strokeStyle=O.gridLine,e.lineWidth=1;for(let p=I.x+48;p<I.x+I.w;p+=48)e.beginPath(),e.moveTo(p+.5,I.y),e.lineTo(p+.5,I.y+I.h),e.stroke();e.font=`500 11px ${st}`,e.fillStyle=O.silverLavender,e.fillText("VOLUMETRIC B-SCAN STACK // Z = 01..14",I.x+22,I.y+28);const t=14,s=I.x+40,o=I.w-92,n=96;for(let p=0;p<t;p++){const l=p/(t-1),u=(1-l)*24,m=I.y+108+l*168,f=[],y=[];for(let M=0;M<=n;M++){const b=M/n,v=s+u+b*o,g=(b-.41)/.085,w=(b-.62)/.075,S=(b-.27)/.06,T=34*Math.exp(-(g*g)),P=22*Math.exp(-(w*w)),x=12*Math.exp(-(S*S)),R=.35+.65*Math.sin(Math.PI*(.15+.72*l)),F=Math.sin(b*28+p*.9)*1.6,_=m-(T+P+x)*R+F,k=(b-.5)/.14,$=20*Math.exp(-(k*k)),D=m-34+$*(.5+.5*l)+Math.cos(b*18+p)*1.1;f.push([v,_]),y.push([v,D])}e.beginPath(),e.moveTo(f[0][0],f[0][1]);for(let M=1;M<f.length;M++)e.lineTo(f[M][0],f[M][1]);if(e.lineTo(f[f.length-1][0],m+26),e.lineTo(f[0][0],m+26),e.closePath(),e.fillStyle="rgba(11, 11, 23, 0.9)",e.fill(),p%2===0||p===t-1){e.beginPath(),e.moveTo(y[0][0],y[0][1]);for(let M=1;M<y.length;M++)e.lineTo(y[M][0],y[M][1]);e.strokeStyle=p===t-1?"rgba(157, 154, 181, 0.66)":"rgba(157, 154, 181, 0.28)",e.lineWidth=1,e.stroke()}e.beginPath(),e.moveTo(f[0][0],f[0][1]);for(let M=1;M<f.length;M++)e.lineTo(f[M][0],f[M][1]);p===t-1?(e.strokeStyle=O.coolMistPearl,e.lineWidth=2.1):p>=t-5?(e.strokeStyle=O.electricIris,e.lineWidth=1.4):(e.strokeStyle=O.smokedAmethyst,e.lineWidth=1.1),e.stroke()}const a=I.y+306;e.strokeStyle=O.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(I.x+20,a),e.lineTo(I.x+I.w-20,a),e.stroke(),e.font=`500 11px ${st}`,e.fillStyle=O.silverLavender,e.fillText("RPE SURFACE",I.x+22,a+24),e.textAlign="right",e.fillStyle=O.softVioletGlow,e.fillText("ILLUSTRATIVE",I.x+I.w-22,a+24),e.textAlign="left";const i=I.x+36,r=a+38,c=I.w-72,h=152;e.fillStyle="rgba(14, 15, 31, 0.72)",e.fillRect(i,r,c,h),e.strokeStyle="rgba(155, 135, 245, 0.36)",e.strokeRect(i+.5,r+.5,c-1,h-1),e.strokeStyle="rgba(157, 154, 181, 0.26)",e.beginPath(),e.moveTo(i+c*.5,r),e.lineTo(i+c*.5,r+h),e.moveTo(i,r+h*.5),e.lineTo(i+c,r+h*.5),e.stroke();const d=[{cx:i+c*.4,cy:r+h*.52,rx:98,ry:56,rings:6,angle:-.18},{cx:i+c*.67,cy:r+h*.46,rx:68,ry:42,rings:5,angle:.22}];for(const p of d){for(let l=p.rings;l>=1;l--){const u=l/p.rings;e.save(),e.translate(p.cx,p.cy),e.rotate(p.angle),e.beginPath();const m=48;for(let f=0;f<=m;f++){const y=f/m*Math.PI*2,M=1+.06*Math.sin(y*3+l)+.04*Math.cos(y*2),b=Math.cos(y)*p.rx*u*M,v=Math.sin(y)*p.ry*u*M;f===0?e.moveTo(b,v):e.lineTo(b,v)}e.closePath(),l===1?(e.fillStyle="rgba(236, 234, 244, 0.16)",e.fill(),e.strokeStyle=O.coolMistPearl,e.lineWidth=1.5):l<=3?(e.strokeStyle=O.electricIris,e.lineWidth=1.2):(e.strokeStyle="rgba(110, 86, 207, 0.78)",e.lineWidth=1),e.stroke(),e.restore()}e.fillStyle=O.coolMistPearl,e.beginPath(),e.arc(p.cx,p.cy,2.5,0,Math.PI*2),e.fill()}e.restore()}function Xc(e){e.save(),e.beginPath(),e.rect(I.x+1,I.y+1,I.w-2,I.h-2),e.clip(),e.fillStyle="rgba(157, 154, 181, 0.25)";for(let g=I.x+28;g<I.x+I.w-16;g+=28)for(let w=I.y+28;w<I.y+I.h-16;w+=28)e.fillRect(g,w,1.5,1.5);e.font=`500 11px ${st}`,e.fillStyle=O.silverLavender,e.fillText("SERVICE OVERVIEW // AMQP + REST",I.x+22,I.y+28);const t=(g,w,S,T,P,x,R=!1)=>{e.fillStyle=R?"rgba(24, 20, 44, 0.94)":"rgba(14, 15, 31, 0.94)",Hc(e,g,w,S,T,4),e.fill(),e.strokeStyle=R?O.electricIris:"rgba(196, 181, 253, 0.46)",e.lineWidth=R?1.5:1,e.stroke(),e.fillStyle=R?O.coolMistPearl:O.electricIris,e.beginPath(),e.arc(g+12,w+14,2.5,0,Math.PI*2),e.fill(),e.font=`600 13px ${Uc}`,e.fillStyle=O.coolMistPearl,e.textAlign="center",e.fillText(P,g+S/2,w+T*.48),e.font=`500 10px ${st}`,e.fillStyle=O.silverLavender,e.fillText(x,g+S/2,w+T*.78),e.textAlign="left"},s=(g,w)=>{e.fillStyle=O.coolMistPearl,e.beginPath(),e.arc(g,w,2.5,0,Math.PI*2),e.fill()},o={x:I.x+172,y:I.y+52,w:200,h:56},n=I.y+188,a=114,i=72,r=16,c=I.x+(I.w-(a*4+r*3))/2,h=[{title:"AUTH",sub:"JWT · RBAC",x:c,accent:!1},{title:"DEVICE",sub:"FASTAPI · IOT",x:c+(a+r),accent:!1},{title:"MONITOR",sub:"ALERTS",x:c+(a+r)*2,accent:!1},{title:"CHAT",sub:"PHI-3 LLM",x:c+(a+r)*3,accent:!0}],d=I.y+382,p=216,l=68,u={x:I.x+44,y:d,w:p,h:l},m={x:I.x+I.w-44-p,y:d,w:p,h:l},f=I.y+146,y=o.x+o.w/2,M=o.y+o.h;e.strokeStyle="rgba(196, 181, 253, 0.56)",e.lineWidth=1.1,e.beginPath(),e.moveTo(y,M),e.lineTo(y,f),e.moveTo(h[0].x+a/2,f),e.lineTo(h[3].x+a/2,f);for(const g of h){const w=g.x+a/2;e.moveTo(w,f),e.lineTo(w,n)}e.stroke();const b=I.y+314,v=I.y+340;e.strokeStyle="rgba(155, 135, 245, 0.74)",e.lineWidth=1.2,e.beginPath();for(const g of[0,1,2,3]){const w=h[g].x+a/2-12;e.moveTo(w,n+i),e.lineTo(w,b)}e.moveTo(h[0].x+a/2-12,b),e.lineTo(h[3].x+a/2-12,b),e.moveTo(u.x+u.w*.45,b),e.lineTo(u.x+u.w*.45,u.y),e.stroke(),e.strokeStyle="rgba(157, 154, 181, 0.54)",e.lineWidth=1.1,e.setLineDash([4,3]),e.beginPath();for(const g of[0,1,2]){const w=h[g].x+a/2+14;e.moveTo(w,n+i),e.lineTo(w,v)}e.moveTo(h[0].x+a/2+14,v),e.lineTo(m.x+m.w*.55,v),e.moveTo(m.x+m.w*.55,v),e.lineTo(m.x+m.w*.55,m.y),e.stroke(),e.setLineDash([]),t(o.x,o.y,o.w,o.h,"TRAEFIK","REVERSE PROXY · JWT",!0),s(y,M);for(const g of h)t(g.x,n,a,i,g.title,g.sub,g.accent),s(g.x+a/2,n);t(u.x,u.y,u.w,u.h,"RABBITMQ","AMQP EVENT BROKER",!0),t(m.x,m.y,m.w,m.h,"POSTGRES","RELATIONAL STORE",!1),s(u.x+u.w*.45,u.y),s(m.x+m.w*.55,m.y),e.font=`500 10px ${st}`,e.fillStyle=O.softVioletGlow,e.fillText("HTTP ROUTE",y+10,I.y+132),e.fillStyle=O.silverLavender,e.fillText("QUEUE",h[3].x+a/2-2,b-7),e.fillText("SQL",m.x+m.w*.55+10,v+14),e.restore()}function qc(e){e.save(),e.beginPath(),e.rect(I.x+1,I.y+1,I.w-2,I.h-2),e.clip();const t=I.x+24,s=I.y+44,o=I.w-48,n=166;e.font=`500 11px ${st}`,e.fillStyle=O.silverLavender,e.fillText("CARDIAC TELEMETRY // ECG + SPO2",t,I.y+28),e.textAlign="right",e.fillStyle=O.softVioletGlow,e.fillText("ILLUSTRATIVE",t+o,I.y+28),e.textAlign="left",e.fillStyle="rgba(11, 11, 23, 0.72)",e.fillRect(t,s,o,n),e.strokeStyle="rgba(157, 154, 181, 0.32)",e.lineWidth=1,e.strokeRect(t+.5,s+.5,o-1,n-1),e.strokeStyle=O.gridLine;for(let m=t+36;m<t+o;m+=36)e.beginPath(),e.moveTo(m+.5,s),e.lineTo(m+.5,s+n),e.stroke();for(let m=s+33;m<s+n;m+=33)e.beginPath(),e.moveTo(t,m+.5),e.lineTo(t+o,m+.5),e.stroke();const a=s+72;e.beginPath();const i=260;for(let m=0;m<=i;m++){const f=m/i,y=t+8+f*(o-16),M=f*4.4%1;let b=0;if(M>.12&&M<.22)b=-8*Math.sin((M-.12)/.1*Math.PI);else if(M>=.27&&M<.31)b=10*((M-.27)/.04);else if(M>=.31&&M<.35){const g=(M-.31)/.04;b=10-62*(g<.5?g*2:(1-g)*2)}else if(M>=.35&&M<.4){const g=(M-.35)/.05;b=16*Math.sin(g*Math.PI)}else M>=.5&&M<.68&&(b=-14*Math.sin((M-.5)/.18*Math.PI));const v=a+b;m===0?e.moveTo(y,v):e.lineTo(y,v)}e.strokeStyle="rgba(155, 135, 245, 0.46)",e.lineWidth=4,e.stroke(),e.strokeStyle=O.coolMistPearl,e.lineWidth=1.6,e.stroke();const r=s+132;e.beginPath();for(let m=0;m<=i;m++){const f=m/i,y=t+8+f*(o-16),M=(f*4.4+.85)%1,b=(M-.24)/.11,v=(M-.48)/.14,g=Math.exp(-(b*b))*20+Math.exp(-(v*v))*8,w=r-g;m===0?e.moveTo(y,w):e.lineTo(y,w)}e.strokeStyle=O.electricIris,e.lineWidth=1.35,e.stroke();const c=I.y+236;e.strokeStyle=O.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(t,c),e.lineTo(t+o,c),e.stroke(),e.font=`500 11px ${st}`,e.fillStyle=O.silverLavender,e.fillText("LIME FEATURE ATTRIBUTION // XGBOOST",t,c+26),e.textAlign="right",e.fillStyle=O.softVioletGlow,e.fillText("ONE TEST CASE",t+o,c+26),e.textAlign="left";const h=I.x+336,d=760,p=c+56,l=34;e.strokeStyle="rgba(196, 181, 253, 0.46)",e.beginPath(),e.moveTo(h+.5,c+40),e.lineTo(h+.5,p+l*5+22),e.stroke(),e.font=`500 10px ${st}`,e.fillStyle="rgba(157, 154, 181, 0.82)",e.textAlign="center",e.fillText("0.00",h,p+l*5+36),e.fillText("-0.1",h-d*.1,p+l*5+36),e.fillText("+0.1",h+d*.1,p+l*5+36),e.textAlign="left",[{label:"MIN O2 SATURATION",weight:.124},{label:"MAX HEART RATE",weight:-.088},{label:"MEAN TEMPERATURE",weight:-.073},{label:"MEAN HEART RATE",weight:-.0546},{label:"MAX DIASTOLIC BP",weight:.05},{label:"MIN TEMPERATURE",weight:-.043}].forEach((m,f)=>{const y=p+f*l;e.strokeStyle="rgba(157, 154, 181, 0.19)",e.beginPath(),e.moveTo(t,y+7),e.lineTo(t+o,y+7),e.stroke(),e.font=`500 11px ${st}`,e.fillStyle=O.coolMistPearl,e.textAlign="left",e.fillText(m.label,t,y+11);const M=Math.abs(m.weight)*d,b=12,v=m.weight>=0?h:h-M;e.fillStyle=m.weight>=0?"rgba(155, 135, 245, 0.36)":"rgba(110, 86, 207, 0.32)",e.fillRect(v,y+1,M,b),e.strokeStyle=m.weight>=0?O.softVioletGlow:O.smokedAmethyst,e.lineWidth=1.2,e.strokeRect(v+.5,y+1.5,M-1,b-1);const g=`${m.weight>=0?"+":""}${m.weight.toFixed(2)}`;e.font=`500 11px ${st}`,e.fillStyle=m.weight>=0?O.softVioletGlow:O.silverLavender,m.weight>=0?(e.textAlign="left",e.fillText(g,v+M+8,y+11)):(e.textAlign="right",e.fillText(g,v-8,y+11))}),e.restore()}function Dn(e,t,s){if(e.children!==null){for(const r of e.children)if(t.x>=r.x&&t.x<=r.x+r.w&&t.y>=r.y&&t.y<=r.y+r.h){Dn(r,t,s);return}return}if(e.point===null||e.depth>=s){e.point=t;return}const o=e.w/2,n=e.h/2,a=e.depth+1;e.children=[{x:e.x,y:e.y,w:o,h:n,depth:a,point:null,children:null},{x:e.x+o,y:e.y,w:o,h:n,depth:a,point:null,children:null},{x:e.x,y:e.y+n,w:o,h:n,depth:a,point:null,children:null},{x:e.x+o,y:e.y+n,w:o,h:n,depth:a,point:null,children:null}];const i=e.point;e.point=null,Dn(e,i,s),Dn(e,t,s)}function $c(e){e.save(),e.beginPath(),e.rect(I.x+1,I.y+1,I.w-2,I.h-2),e.clip(),e.font=`500 11px ${st}`,e.fillStyle=O.silverLavender,e.fillText("POINT QUADTREE SPATIAL PARTITION",I.x+24,I.y+28),e.textAlign="right",e.fillStyle=O.softVioletGlow,e.fillText("RADIUS SEARCH",I.x+I.w-24,I.y+28),e.textAlign="left";const t=420,s=I.x+(I.w-t)/2,o=I.y+48;e.fillStyle="rgba(11, 11, 23, 0.78)",e.fillRect(s,o,t,t),e.strokeStyle="rgba(196, 181, 253, 0.52)",e.lineWidth=1.2,e.strokeRect(s+.5,o+.5,t-1,t-1);const n=[[.14,.18],[.24,.32],[.39,.21],[.72,.16],[.85,.28],[.64,.34],[.17,.61],[.31,.74],[.19,.84],[.81,.79],[.69,.86],[.88,.62],[.44,.43],[.49,.51],[.54,.47],[.58,.55],[.47,.61],[.61,.46],[.52,.64],[.38,.53],[.66,.59],[.42,.57]],a={x:s,y:o,w:t,h:t,depth:0,point:null,children:null},i=n.map(([u,m])=>({x:s+u*t,y:o+m*t}));for(const u of i)Dn(a,u,5);const r=u=>{if(!u.children)return;const m=u.x+u.w/2,f=u.y+u.h/2,y=Math.max(.24,.58-u.depth*.08);e.strokeStyle=`rgba(196, 181, 253, ${y.toFixed(2)})`,e.lineWidth=u.depth===0?1.2:1,e.beginPath(),e.moveTo(m,u.y),e.lineTo(m,u.y+u.h),e.moveTo(u.x,f),e.lineTo(u.x+u.w,f),e.stroke();for(const M of u.children)r(M)};r(a);const c=s+.51*t,h=o+.53*t,d=.175*t,p=e.createRadialGradient(c,h,6,c,h,d);p.addColorStop(0,"rgba(155, 135, 245, 0.22)"),p.addColorStop(1,"rgba(110, 86, 207, 0.05)"),e.fillStyle=p,e.beginPath(),e.arc(c,h,d,0,Math.PI*2),e.fill(),e.strokeStyle=O.softVioletGlow,e.lineWidth=1.4,e.setLineDash([5,4]),e.beginPath(),e.arc(c,h,d,0,Math.PI*2),e.stroke(),e.setLineDash([]);let l=0;for(const u of i)Math.hypot(u.x-c,u.y-h)<=d?(l++,e.strokeStyle="rgba(236, 234, 244, 0.46)",e.lineWidth=1,e.beginPath(),e.moveTo(c,h),e.lineTo(u.x,u.y),e.stroke(),e.strokeStyle=O.electricIris,e.lineWidth=1.3,e.beginPath(),e.arc(u.x,u.y,6,0,Math.PI*2),e.stroke(),e.fillStyle=O.coolMistPearl,e.beginPath(),e.arc(u.x,u.y,3,0,Math.PI*2),e.fill()):(e.fillStyle="rgba(157, 154, 181, 0.78)",e.beginPath(),e.arc(u.x,u.y,3,0,Math.PI*2),e.fill());e.strokeStyle=O.coolMistPearl,e.lineWidth=1.5,e.beginPath(),e.moveTo(c-7,h),e.lineTo(c+7,h),e.moveTo(c,h-7),e.lineTo(c,h+7),e.stroke(),e.font=`500 11px ${st}`,e.fillStyle=O.softVioletGlow,e.fillText(`POINTS IN RADIUS: ${l}`,s,o+t+28),e.restore()}function Zc(e){e.save(),e.beginPath(),e.rect(I.x+1,I.y+1,I.w-2,I.h-2),e.clip(),e.font=`500 11px ${st}`,e.fillStyle=O.silverLavender,e.fillText("64-BIT SIMD MMX DATAPATH // 4×16-BIT LANES",I.x+22,I.y+28);const t=4,s=104,o=18,n=t*s+(t-1)*o,a=I.x+(I.w-n)/2,i=I.y+48,r=34;e.fillStyle="rgba(14, 15, 31, 0.9)",e.fillRect(a,i,n,r),e.strokeStyle="rgba(196, 181, 253, 0.56)",e.lineWidth=1.2,e.strokeRect(a+.5,i+.5,n-1,r-1);const c=I.y+102;e.fillRect(a,c,n,r),e.strokeRect(a+.5,c+.5,n-1,r-1);const h=["[63:48]","[47:32]","[31:16]","[15:00]"],d=I.y+172,p=44,l=I.y+248;e.fillStyle="rgba(24, 20, 44, 0.94)",e.fillRect(a,l,n,r),e.strokeStyle=O.electricIris,e.lineWidth=1.4,e.strokeRect(a+.5,l+.5,n-1,r-1);for(let P=0;P<t;P++){const x=a+P*(s+o),R=x+s/2;if(P>0){const F=x-o/2;e.strokeStyle="rgba(157, 154, 181, 0.38)",e.lineWidth=1,e.beginPath(),e.moveTo(F,i),e.lineTo(F,i+r),e.moveTo(F,c),e.lineTo(F,c+r),e.moveTo(F,l),e.lineTo(F,l+r),e.stroke()}e.font=`500 10px ${st}`,e.fillStyle=O.coolMistPearl,e.textAlign="center",e.fillText(`A${3-P} ${h[P]}`,R,i+21),e.fillText(`B${3-P} ${h[P]}`,R,c+21),e.fillStyle=O.softVioletGlow,e.fillText(`OUT${3-P}`,R,l+21),e.strokeStyle="rgba(196, 181, 253, 0.54)",e.lineWidth=1.1,e.beginPath(),e.moveTo(R-18,i+r),e.lineTo(R-18,d),e.moveTo(R+18,c+r),e.lineTo(R+18,d),e.moveTo(R,d+p),e.lineTo(R,l),e.stroke(),e.fillStyle="rgba(14, 15, 31, 0.96)",e.beginPath(),e.moveTo(x+4,d),e.lineTo(x+s-4,d),e.lineTo(x+s-14,d+p),e.lineTo(x+14,d+p),e.closePath(),e.fill(),e.strokeStyle=O.electricIris,e.lineWidth=1.3,e.stroke(),e.font=`600 11px ${st}`,e.fillStyle=O.coolMistPearl,e.fillText(`ALU ${3-P}`,R,d+20),e.font=`500 9px ${st}`,e.fillStyle=O.silverLavender,e.fillText("PADDW",R,d+34)}e.textAlign="left";const u=I.y+312;e.strokeStyle=O.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(I.x+22,u),e.lineTo(I.x+I.w-22,u),e.stroke(),e.font=`500 11px ${st}`,e.fillStyle=O.silverLavender,e.fillText("TIMING AT 100 MHZ // ILLUSTRATIVE",I.x+22,u+24);const m=I.x+22,f=I.x+114,y=I.w-138,M=6,b=y/M;e.strokeStyle="rgba(157, 154, 181, 0.26)",e.setLineDash([3,3]);for(let P=0;P<=M;P++){const x=f+P*b;e.beginPath(),e.moveTo(x,u+40),e.lineTo(x,u+190),e.stroke()}e.setLineDash([]);const v=u+58;e.font=`500 11px ${st}`,e.fillStyle=O.silverLavender,e.fillText("CLK",m,v+4),e.strokeStyle=O.silverLavender,e.lineWidth=1.2,e.beginPath();for(let P=0;P<M;P++){const x=f+P*b,R=x+b*.5,F=x+b;P===0&&e.moveTo(x,v+10),e.lineTo(x,v-10),e.lineTo(R,v-10),e.lineTo(R,v+10),e.lineTo(F,v+10)}e.stroke();const g=u+100;e.fillStyle=O.softVioletGlow,e.fillText("SIMD_EN",m,g+4),e.strokeStyle=O.electricIris,e.lineWidth=1.4,e.beginPath(),e.moveTo(f,g+10),e.lineTo(f+b,g+10),e.lineTo(f+b,g-10),e.lineTo(f+b*5,g-10),e.lineTo(f+b*5,g+10),e.lineTo(f+y,g+10),e.stroke();const w=u+142;e.fillStyle=O.silverLavender,e.fillText("VALID",m,w+4),e.strokeStyle=O.softVioletGlow,e.lineWidth=1.3,e.beginPath(),e.moveTo(f,w+10),e.lineTo(f+b*2,w+10),e.lineTo(f+b*2,w-10),e.lineTo(f+b*5.4,w-10),e.lineTo(f+b*5.4,w+10),e.lineTo(f+y,w+10),e.stroke();const S=u+182;e.fillStyle=O.coolMistPearl,e.fillText("DATA64",m,S+4);const T=["IDLE","0x4A10","0x8F2C","0xC4B5","0xECEA","SYNC"];e.strokeStyle=O.coolMistPearl,e.lineWidth=1.25;for(let P=0;P<M;P++){const x=f+P*b,R=x+b,F=5;e.beginPath(),e.moveTo(x,S),e.lineTo(x+F,S-11),e.lineTo(R-F,S-11),e.lineTo(R,S),e.lineTo(R-F,S+11),e.lineTo(x+F,S+11),e.closePath(),e.fillStyle=P>=1&&P<=4?"rgba(155, 135, 245, 0.14)":"rgba(14, 15, 31, 0.6)",e.fill(),e.stroke(),e.font=`500 9px ${st}`,e.fillStyle=O.coolMistPearl,e.textAlign="center",e.fillText(T[P],(x+R)/2,S+3)}e.textAlign="left",e.restore()}function jc(e){e.save(),e.beginPath(),e.rect(I.x+1,I.y+1,I.w-2,I.h-2),e.clip(),e.font=`500 11px ${st}`,e.fillStyle=O.silverLavender,e.fillText("RACE TRACK // ILLUSTRATIVE",I.x+22,I.y+28);const t=I.y+56,s=I.x+I.w*.5,o=I.y+286;e.strokeStyle="rgba(157, 154, 181, 0.24)",e.lineWidth=1;for(let v=-6;v<=6;v++)e.beginPath(),e.moveTo(s+v*24,t),e.lineTo(s+v*84,o),e.stroke();for(let v=0;v<=6;v++){const g=Math.pow(v/6,1.7),w=t+g*(o-t);e.beginPath(),e.moveTo(I.x+20,w),e.lineTo(I.x+I.w-20,w),e.stroke()}const n=120,a=[],i=[],r=[];for(let v=0;v<=n;v++){const g=v/n*Math.PI*2,w=1+.24*Math.cos(g*2)-.16*Math.sin(g*3)+.1*Math.cos(g*4+.6),S=Math.cos(g)*w*185,T=Math.sin(g)*w*145,P=Math.sin(g*2+.5)*18,x=.01,R=1+.24*Math.cos((g+x)*2)-.16*Math.sin((g+x)*3)+.1*Math.cos((g+x)*4+.6),F=Math.cos(g+x)*R*185-S,_=Math.sin(g+x)*R*145-T,k=Math.hypot(F,_)||1,$=-_/k,D=F/k,ne=(ve,W,Se)=>{const N=W*.54-Se*.84,j=390/(W*.84+Se*.54+460);return[s+ve*j,I.y+178+N*j*.85]},U=17;r.push(ne(S,P,T)),a.push(ne(S-$*U,P,T-D*U)),i.push(ne(S+$*U,P,T+D*U))}e.strokeStyle="rgba(110, 86, 207, 0.66)",e.lineWidth=1;for(let v=0;v<n;v+=3)e.beginPath(),e.moveTo(a[v][0],a[v][1]),e.lineTo(i[v][0],i[v][1]),e.stroke();const c=(v,g,w,S=!1)=>{e.beginPath(),e.moveTo(v[0][0],v[0][1]);for(let T=1;T<v.length;T++)e.lineTo(v[T][0],v[T][1]);e.strokeStyle=g,e.lineWidth=w,S&&e.setLineDash([4,4]),e.stroke(),e.setLineDash([])};c(i,O.coolMistPearl,1.5),c(a,O.electricIris,1.3),c(r,"rgba(196, 181, 253, 0.56)",1,!0);const h=r[18];e.fillStyle=O.coolMistPearl,e.beginPath(),e.arc(h[0],h[1],3.5,0,Math.PI*2),e.fill(),e.font=`500 10px ${st}`,e.fillStyle=O.softVioletGlow;const d=I.y+306;e.strokeStyle=O.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(I.x+22,d),e.lineTo(I.x+I.w-22,d),e.stroke(),e.font=`500 11px ${st}`,e.fillStyle=O.silverLavender,e.fillText("CAR // ILLUSTRATIVE",I.x+22,d+24);const p=I.x+30,l=d+38,u=I.w-60,m=152;e.fillStyle="rgba(11, 11, 23, 0.72)",e.fillRect(p,l,u,m),e.strokeStyle="rgba(157, 154, 181, 0.30)",e.strokeRect(p+.5,l+.5,u-1,m-1),e.strokeStyle=O.gridLine;for(let v=p+32;v<p+u;v+=32)e.beginPath(),e.moveTo(v+.5,l),e.lineTo(v+.5,l+m),e.stroke();for(let v=l+25;v<l+m;v+=25)e.beginPath(),e.moveTo(p,v+.5),e.lineTo(p+u,v+.5),e.stroke();const f=l+118,y=p+66;e.strokeStyle=O.coolMistPearl,e.lineWidth=1.6,e.beginPath(),e.moveTo(y+10,f-6),e.lineTo(y+72,f-14),e.lineTo(y+148,f-28),e.lineTo(y+178,f-46),e.lineTo(y+216,f-48),e.lineTo(y+306,f-28),e.lineTo(y+332,f-52),e.lineTo(y+354,f-52),e.lineTo(y+346,f-10),e.lineTo(y+10,f-6),e.stroke();const M=[{cx:y+78,cy:f-18,r:22},{cx:y+294,cy:f-20,r:24}];for(const v of M)e.fillStyle="rgba(11, 11, 23, 0.9)",e.beginPath(),e.arc(v.cx,v.cy,v.r,0,Math.PI*2),e.fill(),e.strokeStyle=O.softVioletGlow,e.lineWidth=1.4,e.stroke(),e.strokeStyle="rgba(157, 154, 181, 0.56)",e.lineWidth=1,e.beginPath(),e.arc(v.cx,v.cy,v.r*.48,0,Math.PI*2),e.stroke();[0,14,28].forEach((v,g)=>{const w=f-34-v;e.strokeStyle=g===0?O.electricIris:"rgba(196, 181, 253, 0.54)",e.lineWidth=g===0?1.3:1,e.beginPath(),e.moveTo(p+14,w+18),e.bezierCurveTo(y+84,w+12,y+178,w-26+v*.25,p+u-14,w-14),e.stroke()}),e.restore()}const Qc=[{id:"oct-3d-drusen",index:"01",title:"OCT 3D DRUSEN",subtitle:"RESUNET · DINOV3 · RPE",metaLeft:"3D VOLUMETRIC SEGMENTATION",metaRight:"MACULAR OCT · RPE LAYER",drawDiagram:Yc},{id:"energy-management-system",index:"02",title:"ENERGY SYSTEM",subtitle:"FASTAPI · RABBITMQ · PHI-3",metaLeft:"DISTRIBUTED MICROSERVICES",metaRight:"TRAEFIK · AMQP · POSTGRES",drawDiagram:Xc},{id:"icu-los-predictor",index:"03",title:"ICU PREDICTOR",subtitle:"MIMIC-III · XGBOOST · LIME",metaLeft:"CLINICAL LOS REGRESSION",metaRight:"MIMIC-III · LIME XAI",drawDiagram:qc},{id:"ride-sharing-app",index:"04",title:"RIDE SHARING",subtitle:"QUADTREE · SPRING · VAADIN",metaLeft:"SPATIAL PROXIMITY INDEX",metaRight:"SPRING BOOT · VAADIN UI",drawDiagram:$c},{id:"fpga-mmx-embedded",index:"05",title:"SILICON & EMBEDDED",subtitle:"VHDL MMX · MIPS · C++",metaLeft:"64-BIT SIMD VHDL CORE",metaRight:"FPGA · MIPS · C++",drawDiagram:Zc},{id:"tropical-grandprix",index:"06",title:"GRAND PRIX 3D",subtitle:"C++ · OPENGL · BLENDER",metaLeft:"REAL-TIME 3D RENDERER",metaRight:"C++ · OPENGL · SHADERS",drawDiagram:jc}],Sr=512/$r;function Kc(e){if(e.resolutionScale!==void 0&&Number.isFinite(e.resolutionScale))return Math.max(.5,Math.min(1,e.resolutionScale));if(e.isMobile!==void 0)return e.isMobile?Sr:1;if(typeof window<"u"){const t=window.innerWidth<768,s=typeof navigator<"u"&&navigator.maxTouchPoints>0&&(window.devicePixelRatio||1)<=1.5;if(t||s)return Sr}return 1}function Jc(e=4){return Number.isFinite(e)?Math.max(1,Math.min(4,Math.floor(e))):4}function eh(e,t={}){const s=Kc(t),o=Jc(t.maxAnisotropy),n=document.createElement("canvas");n.width=Math.round($r*s),n.height=Math.round(Oc*s);const a=n.getContext("2d");if(!a)throw new Error(`Unable to acquire 2D context for gallery plate "${e.id}"`);const i=n.width/Vt,r=n.height/io;a.scale(i,r),Vc(a,e),e.drawDiagram(a);const c=new es(n);c.colorSpace=ss,c.anisotropy=o,c.minFilter=Vn,c.magFilter=os,c.needsUpdate=!0;const h=c.dispose.bind(c);return c.dispose=()=>{h(),n.width=0,n.height=0},c}function th(e={}){const t={};for(const s of Qc)t[s.id]=eh(s,e);return t}function oh(e=4){return Number.isFinite(e)?Math.max(1,Math.min(4,Math.floor(e))):4}function Zr(e){let t=e>>>0;return()=>{t=t+1831565813|0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function sh(e,t){const s=document.createElement("canvas");s.width=e,s.height=t;const o=s.getContext("2d");if(!o)throw new Error("Unable to acquire 2D canvas context for procedural PBR texture");return{canvas:s,ctx:o}}function Hn(e,t,s,{wrapS:o,wrapT:n,anisotropy:a=4,colorSpace:i=Ms}){const r=new Rr(e,t,s,Nr,Dr);return r.wrapS=o,r.wrapT=n,r.anisotropy=a,r.colorSpace=i,r.minFilter=Vn,r.magFilter=os,r.generateMipmaps=!0,r.flipY=!1,r.unpackAlignment=4,r.needsUpdate=!0,r}function nh(e,{wrapS:t,wrapT:s,anisotropy:o=4,colorSpace:n=Ms}){const a=new es(e);a.wrapS=t,a.wrapT=s,a.anisotropy=o,a.colorSpace=n,a.minFilter=Vn,a.magFilter=os,a.generateMipmaps=!0,a.needsUpdate=!0;const i=a.dispose.bind(a);return a.dispose=()=>{i(),e.width=0,e.height=0},a}function zo(e){return e<=0?0:e>=255?255:e|0}function lo(e,t,s){const o=Math.max(0,Math.min(1,(s-e)/(t-e)));return o*o*(3-2*o)}function Tr(e,t,s,o){const n=t-1,a=s*2+1;let i=new Float32Array(e),r=new Float32Array(t);for(let c=0;c<o;c++){for(let d=0;d<t;d++){let p=0;for(let l=-s;l<=s;l++)p+=i[d+l&n];r[d]=p/a}const h=i;i=r,r=h}return i}function ah(e){const t=Zr(5351169),s=e-1,o=6,n=new Float32Array(o*e),a=new Float32Array(e);for(let l=0;l<o;l++){for(let b=0;b<e;b++)a[b]=t()*2-1;const u=Tr(a,e,9,3),m=l*e,f=t()*Math.PI*2,y=t()*Math.PI*2,M=t()*Math.PI*2;for(let b=0;b<e;b++){const v=2*Math.PI*b/e,g=.45*Math.sin(v*1+f)+.32*Math.sin(v*2+y)+.23*Math.sin(v*4+M);n[m+b]=u[b]*1.15+g*.45}}const i=new Float32Array(e);for(let l=0;l<e;l++)i[l]=t()*2-1;const r=Tr(i,e,4,3),c=new Float32Array(e),h=[{freq:3,amp:.34,phase:.4},{freq:7,amp:.24,phase:1.9},{freq:13,amp:.16,phase:3.1},{freq:21,amp:.11,phase:.8},{freq:31,amp:.07,phase:2.5}];for(let l=0;l<e;l++){const u=2*Math.PI*l/e;let m=0;for(const f of h)m+=f.amp*Math.sin(u*f.freq+f.phase);c[l]=m*.72+r[l]*.85}const d=new Int32Array(o);for(let l=0;l<o;l++)d[l]=(t()*e|0)&s;const p=new Float32Array(e*e);for(let l=0;l<e;l++){const u=l*e,m=2*Math.PI*l/e,f=c[l],y=.5+.5*Math.sin(m*2+.3),M=.5+.5*Math.cos(m*3+1.4),b=.5+.5*Math.sin(m*5+2.6),v=.5+.5*Math.cos(m*8+.9),g=.5+.5*Math.sin(m*11+4.1),w=.5+.5*Math.cos(m*15+2.2),S=1/(y+M+b+v+g+w),T=d[0],P=d[1],x=d[2],R=d[3],F=d[4],_=d[5];for(let k=0;k<e;k++){const $=(y*n[0*e+(k+T&s)]+M*n[1*e+(k+P&s)]+b*n[2*e+(k+x&s)]+v*n[3*e+(k+R&s)]+g*n[4*e+(k+F&s)]+w*n[5*e+(k+_&s)])*S;p[u+k]=f*.68+$*.32}}return p}function rh(e,t,s){const o=new Uint8Array(t*t*4),n=t-1,a=.08,i=.36;for(let r=0;r<t;r++){const c=r*t,h=(r-1&n)*t,d=(r+1&n)*t,p=(t-1-r)*t;for(let l=0;l<t;l++){const u=l-1&n,m=l+1&n,f=(e[c+m]-e[c+u])*a,y=(e[d+l]-e[h+l])*i,M=1/Math.sqrt(f*f+y*y+1),b=-f*M,v=-y*M,g=M,w=(p+l)*4;o[w]=zo(128+b*127),o[w+1]=zo(128+v*127),o[w+2]=zo(128+g*127),o[w+3]=255}}return Hn(o,t,t,{wrapS:gs,wrapT:gs,anisotropy:s,colorSpace:Ms})}function ih(e,t,s){const n=new Uint8Array(262144),a=t-1,i=.68,r=.32;for(let c=0;c<256;c++){const h=c*2&a,d=h+1&a,p=h*t,l=d*t,m=(.5+.5*Math.sin(2*Math.PI*2*c/256+.8)-.5)*.2,f=(255-c)*256;for(let y=0;y<256;y++){const M=y*2&a,b=M+1&a,v=(e[p+M]+e[p+b]+e[l+M]+e[l+b])*.25,g=Math.max(0,Math.min(1,.5+v*.35+m)),w=zo((i+g*r)*255),S=(f+y)*4;n[S]=w,n[S+1]=w,n[S+2]=w,n[S+3]=255}}return Hn(n,256,256,{wrapS:gs,wrapT:gs,anisotropy:s,colorSpace:Ms})}function lh(e=512,t=4){const{canvas:s,ctx:o}=sh(e,e),n=Zr(12667905);o.fillStyle="rgb(10, 10, 10)",o.fillRect(0,0,e,e),o.strokeStyle="rgb(22, 22, 22)",o.lineWidth=1,o.beginPath();for(let p=0;p<e;p+=32)o.moveTo(p+.5,0),o.lineTo(p+.5,e),o.moveTo(0,p+.5),o.lineTo(e,p+.5);o.stroke();const a=(p,l,u,m,f)=>{for(let y=-e;y<=e;y+=e)if(!(m+y<0||l+y>e))for(let M=-e;M<=e;M+=e)u+M<0||p+M>e||f(M,y)},i=[{x:24,y:24,w:120,h:96,c:16},{x:296,y:40,w:168,h:112,c:20},{x:56,y:280,w:156,h:140,c:18},{x:320,y:312,w:144,h:132,c:16}];o.fillStyle="rgb(30, 30, 30)",o.strokeStyle="rgb(76, 76, 76)",o.lineWidth=1.35;for(const p of i)o.beginPath(),o.moveTo(p.x+p.c,p.y),o.lineTo(p.x+p.w,p.y),o.lineTo(p.x+p.w,p.y+p.h-p.c),o.lineTo(p.x+p.w-p.c,p.y+p.h),o.lineTo(p.x,p.y+p.h),o.lineTo(p.x,p.y+p.c),o.closePath(),o.fill(),o.stroke();const r=(p,l,u,m,f)=>{o.strokeStyle=`rgb(${f}, ${f}, ${f})`,o.lineWidth=m,o.lineJoin="miter",o.lineCap="square";let y=1/0,M=1/0,b=-1/0,v=-1/0;for(let S=0;S<p.length;S++){const[T,P]=p[S];T<y&&(y=T),P<M&&(M=P),T>b&&(b=T),P>v&&(v=P)}const g=(l-1)*u/2,w=(S,T)=>{a(S-4,T-4,S+4,T+4,(P,x)=>{o.fillStyle="rgb(236, 236, 236)",o.beginPath(),o.arc(S+P,T+x,3.6,0,Math.PI*2),o.fill(),o.fillStyle="rgb(6, 6, 6)",o.beginPath(),o.arc(S+P,T+x,1.5,0,Math.PI*2),o.fill()})};for(let S=0;S<l;S++){const T=S*u-g,P=m;a(y+T-P,M+T-P,b+T+P,v+T+P,(k,$)=>{o.beginPath();for(let D=0;D<p.length;D++){const[ne,U]=p[D],ve=ne+T+k,W=U+T+$;D===0?o.moveTo(ve,W):o.lineTo(ve,W)}o.stroke()});const[x,R]=p[0],[F,_]=p[p.length-1];w(x+T,R+T),w(F+T,_+T)}};r([[48,80],[160,80],[208,128],[208,240],[256,288],[384,288]],5,6,2.1,224),r([[80,448],[80,336],[128,288],[128,192],[176,144],[304,144]],4,5.5,1.8,198),r([[368,48],[368,144],[416,192],[416,368],[368,416],[240,416]],4,5.5,1.75,206),r([[16,208],[96,208],[128,240],[128,256],[288,256],[336,208],[480,208]],3,5,1.5,178),r([[240,-32],[240,48],[272,80],[272,176]],3,5,1.4,172),r([[-32,384],[48,384],[80,352],[192,352],[224,384],[224,480]],3,5,1.4,172);const c=(p,l,u,m)=>{o.fillStyle="rgb(36, 36, 36)",o.fillRect(p-u,l-u,u*2,u*2),o.strokeStyle="rgb(118, 118, 118)",o.lineWidth=1.3,o.strokeRect(p-u,l-u,u*2,u*2);const f=u*.48;o.fillStyle="rgb(190, 190, 190)",o.fillRect(p-f,l-f,f*2,f*2),o.fillStyle="rgb(242, 242, 242)";const y=u*1.44,M=y/Math.max(1,m-1);for(let b=0;b<m;b++){const v=-y/2+b*M;o.fillRect(p+v-2.2,l-u-6,4.4,8),o.fillRect(p+v-2.2,l+u-2,4.4,8),o.fillRect(p-u-6,l+v-2.2,8,4.4),o.fillRect(p+u-2,l+v-2.2,8,4.4)}};c(104,80,26,6),c(384,384,30,7);const h=336,d=96;o.strokeStyle="rgb(94, 94, 94)",o.lineWidth=1.1,o.strokeRect(h-10,d-10,84,84);for(let p=0;p<6;p++)for(let l=0;l<6;l++){const u=h+l*12.5,m=d+p*12.5;o.fillStyle=(l+p)%3===0?"rgb(236, 236, 236)":"rgb(190, 190, 190)",o.beginPath(),o.arc(u,m,2.4,0,Math.PI*2),o.fill()}for(let p=0;p<42;p++){const l=16+(n()*30|0)*16,u=16+(n()*30|0)*16,m=2.8+n()*1.3;o.fillStyle="rgb(220, 220, 220)",o.beginPath(),o.arc(l,u,m,0,Math.PI*2),o.fill(),o.fillStyle="rgb(6, 6, 6)",o.beginPath(),o.arc(l,u,m*.42,0,Math.PI*2),o.fill()}return nh(s,{wrapS:gs,wrapT:gs,anisotropy:t,colorSpace:Ms})}function ch(e=512,t=256,s=4){const o=new Uint8Array(e*t*4);let n=2654435769;const a=()=>(n^=n<<13,n^=n>>>17,n^=n<<5,(n>>>0&65535)/65535),i=64,r=32,c=new Float32Array(i*r);for(let A=0;A<c.length;A++)c[A]=a();const h=(A,Q)=>{const Be=(A%i+i)%i,Ne=(Q%r+r)%r,Ge=Be|0,X=Ne|0,je=(Ge+1)%i,L=(X+1)%r,xe=Be-Ge,G=Ne-X,he=xe*xe*(3-2*xe),Ye=G*G*(3-2*G),ke=X*i,ze=L*i,$e=c[ke+Ge],Fe=c[ke+je],H=c[ze+Ge],ie=c[ze+je],ue=$e+(Fe-$e)*he,Ce=H+(ie-H)*he;return ue+(Ce-ue)*Ye},d=(A,Q)=>h(A*.055,Q*.085)*.52+h(A*.13+17.3,Q*.19+9.1)*.3+h(A*.29+41.7,Q*.39+23.4)*.18,p=new Float32Array(e),l=new Float32Array(e),u=new Float32Array(e),m=new Float32Array(e),f=new Float32Array(e),y=new Float32Array(e),M=new Float32Array(e),b=new Float32Array(e),v=new Float32Array(e),g=new Float32Array(e),w=new Float32Array(e),S=new Float32Array(e),T=new Float32Array(e),P=new Float32Array(e),x=new Float32Array(e),R=new Float32Array(t);let F=1;for(let A=0;A<e;A++){const Q=.9+.2*a();F=F*.55+Q*.45,P[A]=F}const _=1/(e-1);for(let A=0;A<e;A++){const Q=A*_,Be=Q-.5,Ne=Be*Be;x[A]=lo(.015,.11,Q)*(1-lo(.89,.985,Q));const Ge=-64*Ne,X=Math.exp(-Ne/.0085),je=22*X,L=Math.abs(Be)-.16,xe=Math.exp(-(L*L)/.016),G=1.6*Math.sin(Q*Math.PI*5+.5)+.9*Math.sin(Q*Math.PI*11+1.9)+(h(A*.09,2.4)-.5)*2.1,he=Q-.355,Ye=Q-.445,ke=Q-.518,ze=Q-.625,$e=Q-.265,Fe=9.5*Math.exp(-(he*he)/85e-5),H=16.5*Math.exp(-(Ye*Ye)/.0022),ie=20.5*Math.exp(-(ke*ke)/.0014),ue=12*Math.exp(-(ze*ze)/.0013),Ce=4*Math.exp(-($e*$e)/75e-5),se=(h(A*.08+5.1,14.2)-.5)*1.9,We=Math.min(28,Fe+H+ie+ue+Ce),ht=72+Ge+je+G,Qe=(10.5+4*Math.exp(-((Q-.13)*(Q-.13))/.055))*(1-.78*X),gt=(14.5+4.5*xe)*(1-.74*X),Ue=(11.5+2.5*xe)*(1-.68*X),Ae=(9.5+1.5*xe)*(1-.6*X),Ve=6.5*(1-.35*X);p[A]=ht,l[A]=p[A]+Qe,u[A]=l[A]+gt*.82,m[A]=u[A]+Ue*.85,f[A]=m[A]+Ae+Ve*.45-We*.16,g[A]=Math.max(.2,1-.76*X),w[A]=Math.max(.24,1-.66*X);const Mt=174-10*Ne+.85*Math.sin(Q*Math.PI*4+.3)+(h(A*.06,22.8)-.5)*1.4;v[A]=Mt,b[A]=Mt-2.6-We+se*(.45+.55*Math.min(1,We/10)),M[A]=b[A]-(8.8-1.5*Math.min(1,We/24))+se*.25,y[A]=M[A]-5.2,S[A]=We>1.2?Math.min(1,We/14):0}for(let A=1;A<e-1;A++)T[A]=Math.min(1,Math.abs(b[A+1]-b[A-1])*.42);for(let A=0;A<t;A++)R[A]=lo(8,30,A)*(1-lo(t-30,t-4,A));const k=18,$=16,D=k+$,ne=new Float32Array(D),U=new Float32Array(D),ve=new Float32Array(D),W=new Float32Array(D),Se=new Float32Array(D),le=new Float32Array(D),ge=new Float32Array(D),N=new Float32Array(D),ee=new Float32Array(D);for(let A=0;A<D;A++){const Q=A>=k,Be=Q?A-k:A,Ne=Q?$:k,Ge=(a()-.5)*.65,X=28+(Be+.5+Ge)/Ne*(e-56),je=Math.max(0,Math.min(e-1,Math.round(X))),L=v[je],xe=Q?13+a()*14:6.5+a()*6.5,G=Q?6.5+a()*6:3.4+a()*3,he=Q?L+26+a()*20:L+9.5+a()*11;ne[A]=X,U[A]=he,ve[A]=1/(xe*xe),W[A]=1/(G*G),ge[A]=X-xe*1.25,N[A]=X+xe*1.25,Se[A]=he-G*1.25,le[A]=he+G*1.25,ee[A]=Q?.85+a()*.14:.72+a()*.2}const j=1/(1.8*1.8),Me=11*(1.8*1.8),V=1/(5.2*5.2),q=11*(5.2*5.2),ce=1/(5.8*5.8),pe=11*(5.8*5.8),de=1/(4.8*4.8),Z=11*(4.8*4.8),J=1/(3.8*3.8),me=11*(3.8*3.8),we=1/(2.8*2.8),Te=11*(2.8*2.8),Le=1/(1.45*1.45),_e=11*(1.45*1.45),Je=1/(1.65*1.65),pt=11*(1.65*1.65),Pe=1/9,ae=99,be=1/(1.5*1.5),et=11*(1.5*1.5),it=1/42;for(let A=0;A<t;A++){const Q=R[A],Be=.92+.08*Math.sin(A*1.65+.4),Ne=(t-1-A)*e,Ge=[];for(let L=0;L<D;L++)A>=Se[L]&&A<=le[L]&&Ge.push(L);const X=Ge.length;let je=1;for(let L=0;L<e;L++){const xe=Q*x[L],G=(Ne+L)*4;if(xe<=.002){o[G]=14,o[G+1]=16,o[G+2]=24,o[G+3]=0;continue}const he=p[L],Ye=l[L],ke=u[L],ze=m[L],$e=f[L],Fe=y[L],H=M[L],ie=b[L],ue=v[L],Ce=A-he,se=A-Ye,We=A-ke,ht=A-ze,Qe=A-$e,gt=A-Fe,Ue=A-H,Ae=A-ie,Ve=A-ue,Mt=Ce*Ce,dt=se*se,Tt=We*We,lt=ht*ht,yt=Qe*Qe,Gt=gt*gt,Xt=Ue*Ue,wt=Ae*Ae,Nt=Ve*Ve,ye=Mt<Me?Math.exp(-Mt*j):0,Pt=Mt<q?Math.exp(-((Ce-2.4)*(Ce-2.4))*V)*g[L]:0,B=dt<pe?Math.exp(-dt*ce)*w[L]:0,fe=Tt<Z?Math.exp(-Tt*de):0,oe=lt<me?Math.exp(-lt*J):0,Ie=yt<Te?Math.exp(-yt*we):0,nt=Gt<_e?Math.exp(-Gt*Le):0,Ct=Xt<pt?Math.exp(-Xt*Je):0,bt=wt<ae?Math.exp(-wt*Pe):0,zt=Nt<et?Math.exp(-Nt*be):0;let Ze=.5;A>he-3&&A<246&&(Ze=d(L,A));const Dt=.74+.26*(Math.sin(Ce*1.85+Ze*2.2)*Be),ct=S[L];let Qt=0;ct>0&&A>ie&&A<ue&&(Qt=lo(ie+.5,ie+4,A)*(1-lo(ue-2,ue+.2,A))*ct*(.28+.42*Ze));let Kt=0;A>he-2&&A<$e+4&&(Kt=lo(he-1,he+4,A)*(1-lo($e-.5,$e+4,A)));let Ot=0;A>$e-1&&A<Fe+2&&(Ot=lo($e,$e+5,A)*(1-lo(Fe-3.5,Fe+1.5,A)));const Jt=1-.44*oe;let Lt=0,Vo=0;if(A>ue-.5){const De=A-ue,Xe=Math.exp(-De*it),At=1-lo(208,248,A),Po=Math.exp(-De*.22)*.35,fo=.22+.92*Ze;let Ut=0;for(let as=0;as<X;as++){const _o=Ge[as];if(L<ge[_o]||L>N[_o])continue;const dn=L-ne[_o],mn=A-U[_o],fn=dn*dn*ve[_o]+mn*mn*W[_o];if(fn<1.38){const Xn=(Ze-.5)*.36,qn=Math.sqrt(Math.max(0,fn))+Xn,vn=(1-lo(.24,.96,qn))*ee[_o];vn>Ut&&(Ut=vn)}}const Bo=1-.28*ct-.22*T[L],Yn=1-Ut*.88;Lt=Xe*At*(Po+fo*.62)*Yn*Bo,Vo=Xe*At*Ut}const mo=a(),To=a(),Ws=a(),Ho=.58+.86*(mo*To*.42+Ws*.58),ns=(je*.3+Ho*.7)*P[L];je=Ho;const Us=ye*.92+Ct*1.18+bt*1.12+nt*.4+zt*.5,K=Math.min(1,Us*ns),Oe=(Pt*.78*Dt+B*.36*Jt+fe*.58*Dt+Ie*.62+Kt*(.28+.16*Ze)*Jt)*(1-Ot*.88),at=Ot*(.048+.042*Ze)*Ho,Wt=Math.min(1,(Oe+at)*ns),mt=Math.min(1,Qt*ns),to=Math.min(1,Lt*(.78+.44*Ho)),qt=Math.min(1,Math.max(K*.98,Wt*.8+to*.64+mt*.38));let Ke=14,xt=16,ut=24;if(qt<.36){const De=qt/.36;Ke=14+De*76,xt=16+De*79,ut=24+De*90}else if(qt<.72){const De=(qt-.36)/.36;Ke=90+De*94,xt=95+De*91,ut=114+De*86}else{const De=(qt-.72)/.28;Ke=184+De*52,xt=186+De*48,ut=200+De*44}const $t=Math.min(.18,bt*.16);if($t>.002&&(Ke=Ke*(1-$t)+128*$t,xt=xt*(1-$t)+98*$t,ut=ut*(1-$t)+216*$t),mt>.01){const De=Math.min(.55,mt*.75);Ke=Ke*(1-De)+46*De,xt=xt*(1-De)+37*De,ut=ut*(1-De)+74*De}if(Vo>.02){const De=1-Math.min(.9,Vo*.9);Ke*=De,xt*=De,ut*=De}const oo=Math.min(1,K*.96+Wt*.74+to*.68+mt*.54+Ot*.16);o[G]=zo(Ke),o[G+1]=zo(xt),o[G+2]=zo(ut),o[G+3]=zo(oo*xe*255)}}return Hn(o,e,t,{wrapS:Ls,wrapT:Ls,anisotropy:s,colorSpace:ss})}function hh(e=64){const t=new Uint8Array(e*e*4),s=(e-1)/2,o=1/(e*.48),n=o*o;for(let a=0;a<e;a++){const i=a-s,r=i*i,c=a*e;for(let h=0;h<e;h++){const d=h-s,p=(d*d+r)*n;let l=0;if(p<1){const m=Math.sqrt(p),f=Math.exp(-p*18),y=Math.pow(1-m,2.4)*.65,M=1-lo(.84,1,m);l=Math.min(1,(f+y)*M)}const u=(c+h)*4;t[u]=255,t[u+1]=255,t[u+2]=255,t[u+3]=zo(l*255)}}return Hn(t,e,e,{wrapS:Ls,wrapT:Ls,anisotropy:1,colorSpace:ss})}function uh(e=4){const t=oh(e),s=512,o=ah(s);return{brushedNormal:rh(o,s,t),brushedRoughness:ih(o,s,t),circuitBump:lh(512,t),octSlice:ch(512,256,t),particle:hh(64)}}function ph(e=4){return Number.isFinite(e)?Math.max(1,Math.min(4,Math.floor(e))):4}function dh(e,t){e.initTexture(t.brushedNormal),e.initTexture(t.brushedRoughness),e.initTexture(t.circuitBump),e.initTexture(t.octSlice),e.initTexture(t.particle);for(const s of Object.values(t.panelTextures))e.initTexture(s)}function mh(e=4,t={}){const s=ph(e),o=uh(s),n={maxAnisotropy:s,isMobile:t.isMobile,resolutionScale:t.resolutionScale},a=th(n),i={...o,panelTextures:a,dispose(){o.brushedNormal.dispose(),o.brushedRoughness.dispose(),o.circuitBump.dispose(),o.octSlice.dispose(),o.particle.dispose();for(const r of Object.values(a))r.dispose()}};return t.renderer&&dh(t.renderer,i),i}const Nn=45,fh=38,Cs=.032,ia=22;function cn(e){return e<0?0:e>1?1:e}function Is(e,t,s){const o=t-e;if(o===0)return s>=t?1:0;const n=cn((s-e)/o);return n*n*(3-2*n)}function da(e,t,s){const o=t-e;if(o===0)return s>=t?1:0;const n=cn((s-e)/o);return n*n*n*(n*(n*6-15)+10)}function tt(e,t,s){return e+(t-e)*s}function Pr(e,t,s,o){o.x=tt(e.x,t.x,s),o.y=tt(e.y,t.y,s),o.z=tt(e.z,t.z,s),o.lookX=tt(e.lookX,t.lookX,s),o.lookY=tt(e.lookY,t.lookY,s),o.lookZ=tt(e.lookZ,t.lookZ,s)}function kn(e,t,s,o,n){switch(e){case 0:{const a=da(.06,.21,t);o?(n.x=0,n.y=tt(.15,.28,a)+Math.sin(s*.45)*.02,n.z=tt(6.4,7.1,a)):(n.x=tt(0,.2,a),n.y=tt(.12,.22,a)+Math.sin(s*.45)*.025,n.z=tt(6.85,7.45,a)),n.lookX=0,n.lookY=o?.08:.04,n.lookZ=0;return}case 1:{const a=Is(Ht[0],Ht[1],t);n.x=0,n.y=.05,n.z=o?tt(8.4,8.1,a):tt(7.25,7.05,a),n.lookX=0,n.lookY=o?.05:0,n.lookZ=0;return}case 2:{const a=Is(Ht[1],Ht[2],t);n.x=o?tt(-.18,.18,a):tt(-.42,.42,a),n.y=o?tt(1.22,1.8,a):tt(.92,1.68,a),n.z=o?tt(6.8,6.3,a):tt(5.95,5.45,a),n.lookX=o?0:.12,n.lookY=o?-.1:.06,n.lookZ=0;return}case 3:{const a=Is(Ht[2],Ht[3],t);n.x=o?tt(.24,-.18,a):0,n.y=o?2.1:2.18,n.z=o?9.5:7.35,n.lookX=o?0:-.52,n.lookY=o?-.4:-.2,n.lookZ=0;return}case 4:{const a=Is(Ht[3],Ht[4],t);n.x=0,n.y=o?2.4:2.3,n.z=o?7.2:tt(6.5,6.2,a),n.lookX=o?0:.14,n.lookY=o?.12:.02,n.lookZ=0;return}case 5:{const a=Is(Ht[4],Ht[5],t),i=Math.sin((1-a)*Math.PI*.5)*.45;n.x=i,n.y=tt(-.12,.22,a),n.z=o?tt(8.4,8.8,a):tt(7.1,7.6,a),n.lookX=0,n.lookY=o?-.3:-.26,n.lookZ=0;return}default:{const a=Is(Ht[5],1,t);n.x=0,n.y=o?1.55:tt(1.05,.62,a),n.z=o?7.5:tt(6,5.4,a),n.lookX=0,n.lookY=o?-.35:-.02,n.lookZ=0;return}}}function ao(){return new Promise(e=>{if(typeof document<"u"&&document.hidden){window.setTimeout(e,0);return}window.requestAnimationFrame(()=>e())})}class bh{constructor(t,s={}){te(this,"canvas");te(this,"callbacks");te(this,"scene",new _r);te(this,"camera",new Pi(42,1,.1,80));te(this,"raycaster",new xi);te(this,"pointerNdc",new C);te(this,"hitScratch",[]);te(this,"pointer",{x:0,y:0,smoothX:0,smoothY:0,active:!1});te(this,"renderer",null);te(this,"renderTarget",null);te(this,"composer",null);te(this,"renderPass",null);te(this,"bloomPass",null);te(this,"transitionPostPass",null);te(this,"outputPass",null);te(this,"studioRig",null);te(this,"textures",null);te(this,"assemblies",[]);te(this,"sceneAssemblies",[]);te(this,"bridgeAssembly",null);te(this,"onlyChudsAssembly",null);te(this,"galleryAssembly",null);te(this,"capturedIsMobile",null);te(this,"interactiveMeshes",[]);te(this,"progress",0);te(this,"targetProgress",0);te(this,"progressVelocity",0);te(this,"scrollVelocity",0);te(this,"lastReportedProgress",-1);te(this,"lastReportedVelocity",-1);te(this,"elapsedTime",0);te(this,"lastTimestamp",0);te(this,"rafId",0);te(this,"paused",!1);te(this,"disposed",!1);te(this,"initialized",!1);te(this,"renderNeeded",!0);te(this,"isMobile",!1);te(this,"viewportWidth",0);te(this,"viewportHeight",0);te(this,"currentDpr",0);te(this,"canvasRect",null);te(this,"bloomEnabled",!0);te(this,"qualityTier",0);te(this,"currentFps",60);te(this,"frameDeltaRing",new Float64Array(Nn));te(this,"frameRingIndex",0);te(this,"frameRingCount",0);te(this,"frameDeltaSum",0);te(this,"hoverRaycastPending",!1);te(this,"pointerHoveredIndex",-1);te(this,"pointerHoveredProjectId",null);te(this,"uiHoveredIndex",-1);te(this,"onlyChudsHoveredIndex",-1);te(this,"currentPose",{x:0,y:.12,z:6.85,lookX:0,lookY:.04,lookZ:0});te(this,"blendPoseScratch",{x:0,y:.12,z:6.85,lookX:0,lookY:.04,lookZ:0});te(this,"cameraLookCurrent",new Y(0,0,0));te(this,"handlePointerLeave",()=>{this.hoverRaycastPending=!1,this.clearPointerHover()});te(this,"handleCanvasClick",t=>{var o,n;if(this.disposed||!this.galleryAssembly||this.progress<gn||this.progress>Mn)return;const s=this.pickGalleryPanelAtClient(t.clientX,t.clientY);s&&((n=(o=this.callbacks).onPanelSelect)==null||n.call(o,s.projectId))});this.canvas=t,this.callbacks=s,this.isMobile=typeof window<"u"&&window.innerWidth<768,this.camera.position.set(0,this.isMobile?.15:.12,this.isMobile?6.4:6.85),this.camera.lookAt(0,0,0)}async init(){var T,P,x,R,F,_,k,$,D,ne;if(this.initialized||this.disposed)return;const t=Math.max(1,this.canvas.clientWidth||window.innerWidth),s=Math.max(1,this.canvas.clientHeight||window.innerHeight);this.isMobile=window.innerWidth<768;const o=this.computeTargetDpr();xr.enabled=!0;const n=new Ai({canvas:this.canvas,antialias:!1,powerPreference:"high-performance",alpha:!1});if(n.debug.checkShaderErrors=!1,n.outputColorSpace=ss,n.toneMapping=Ar,n.toneMappingExposure=1.12,n.setPixelRatio(o),n.setSize(t,s,!1),n.shadowMap.enabled=!1,this.renderer=n,(P=(T=this.callbacks).onLoadProgress)==null||P.call(T,15,"Renderer"),await ao(),this.disposed||(this.studioRig=zc(n,this.scene),(R=(x=this.callbacks).onLoadProgress)==null||R.call(x,40,"Studio PMREM"),await ao(),this.disposed)||(this.textures=mh(),(_=(F=this.callbacks).onLoadProgress)==null||_.call(F,65,"Procedural PBR & Gallery Plates"),await ao(),this.disposed))return;const a=$l(this.textures);if(await ao(),this.disposed)return;const i=nl(this.textures);if(await ao(),this.disposed)return;const r=v0(this.textures);if(await ao(),this.disposed)return;const c=$0(this.textures);if(await ao(),this.disposed)return;const h=k0(this.textures);if(await ao(),this.disposed)return;const d=xl(this.textures);if(await ao(),this.disposed)return;const p=_l(this.textures);if(await ao(),this.disposed)return;const l=Ec(this.textures);this.onlyChudsAssembly=h,this.galleryAssembly=d,this.interactiveMeshes=d.getInteractiveMeshes(),this.sceneAssemblies=[a,i,r,c,h,d,p],this.bridgeAssembly=l,this.assemblies=[a,i,r,c,h,d,p,l];for(let U=0;U<this.assemblies.length;U++)this.scene.add(this.assemblies[U].group);const u=Math.max(1,Math.floor(t*o)),m=Math.max(1,Math.floor(s*o));let f;try{const U=n.getContext(),ve=n.capabilities.isWebGL2?n.extensions.has("EXT_color_buffer_float"):n.extensions.has("EXT_color_buffer_half_float"),W=n.capabilities.isWebGL2&&Number(U.getParameter(U.MAX_SAMPLES))||0,Se=ve?Fs:Dr,le=n.capabilities.isWebGL2&&!this.isMobile&&ve?Math.min(o>=1.5?2:4,W):0,ge=new on(u,m,{type:Se,samples:le});f=new Aa(n,ge),this.renderTarget=ge}catch{this.renderTarget=null,f=new Aa(n)}const y=new Bi(this.scene,this.camera),M=Math.max(1,Math.floor(u*.5)),b=Math.max(1,Math.floor(m*.5)),v=new Gs(new C(M,b),.24,.42,.88),g=v.setSize.bind(v);v.setSize=(U,ve)=>{const W=Math.max(1,Math.floor(U*.5)),Se=Math.max(1,Math.floor(ve*.5));v.resolution.set(W,Se),g(W,Se)};const w=kc(),S=new Fi;if(f.addPass(y),f.addPass(v),f.addPass(w),f.addPass(S),this.composer=f,this.renderPass=y,this.bloomPass=v,this.transitionPostPass=w,this.outputPass=S,this.canvas.addEventListener("pointerleave",this.handlePointerLeave),this.canvas.addEventListener("click",this.handleCanvasClick),($=(k=this.callbacks).onLoadProgress)==null||$.call(k,85,"3D Assemblies"),await ao(),!this.disposed&&(this.resize(),l.captureKeyframes(this.sceneAssemblies,this.isMobile),this.capturedIsMobile=this.isMobile,await this.prewarmTexturesAndShaders(n),!this.disposed)){this.updateCamera(this.progress,this.isMobile),this.studioRig.updateAtmosphere(this.scene,this.progress,this.elapsedTime);for(let U=0;U<this.assemblies.length;U++)this.assemblies[U].update(this.progress,0,this.pointer,this.isMobile);this.renderNeeded=!0,this.renderFrame(),this.initialized=!0,(ne=(D=this.callbacks).onLoadProgress)==null||ne.call(D,100,"Ready"),this.paused||this.startLoop()}}setProgress(t){this.setTargetProgress(t,!0)}setTargetProgress(t,s=!1){var n,a;const o=cn(Number.isFinite(t)?t:0);if(this.targetProgress=o,s){const i=this.progress;this.progress=o,this.progressVelocity=0,this.scrollVelocity=0,this.renderNeeded=!0,this.syncHoverWindows(i,o),this.lastReportedProgress=this.progress,this.lastReportedVelocity=0,(a=(n=this.callbacks).onProgressUpdate)==null||a.call(n,this.progress,0);return}(Math.abs(o-this.progress)>1e-5||Math.abs(this.progressVelocity)>1e-4)&&(this.renderNeeded=!0)}setPointer(t,s,o){const n=Number.isFinite(t)?Math.max(-1,Math.min(1,t)):0,a=Number.isFinite(s)?Math.max(-1,Math.min(1,s)):0,i=n!==this.pointer.x||a!==this.pointer.y||o!==this.pointer.active;if(this.pointer.x=n,this.pointer.y=a,this.pointer.active=o,i&&(this.renderNeeded=!0),!o){this.hoverRaycastPending=!1,this.clearPointerHover();return}i&&this.progress>=gn&&this.progress<=Mn&&(this.hoverRaycastPending=!0)}setHoveredPanelFromUI(t){if(this.uiHoveredIndex=t,this.renderNeeded=!0,!this.galleryAssembly)return;const s=t>=0?t:this.pointerHoveredIndex;this.galleryAssembly.setHoveredIndex(s)}setHoveredOnlyChudsNode(t){this.onlyChudsHoveredIndex=t,this.renderNeeded=!0,this.onlyChudsAssembly&&this.onlyChudsAssembly.setHoveredNode(t)}resize(){if(this.disposed||!this.renderer)return;const t=Math.max(1,this.canvas.clientWidth||window.innerWidth),s=Math.max(1,this.canvas.clientHeight||window.innerHeight);this.isMobile=window.innerWidth<768;const o=this.computeTargetDpr();if(this.canvasRect=this.canvas.getBoundingClientRect(),!(t===this.viewportWidth&&s===this.viewportHeight&&o===this.currentDpr)){if(this.viewportWidth=t,this.viewportHeight=s,this.currentDpr=o,this.camera.aspect=t/s,this.camera.fov=this.isMobile?48:42,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(o),this.renderer.setSize(t,s,!1),this.composer&&(this.composer.setPixelRatio(o),this.composer.setSize(t,s)),this.initialized&&this.bridgeAssembly&&this.capturedIsMobile!==this.isMobile){this.bridgeAssembly.captureKeyframes(this.sceneAssemblies,this.isMobile);for(let n=0;n<this.assemblies.length;n++)this.assemblies[n].update(this.progress,this.elapsedTime,this.pointer,this.isMobile);this.capturedIsMobile=this.isMobile}this.renderNeeded=!0}}setPaused(t){var s,o;if(this.paused=t,t){this.rafId!==0&&(window.cancelAnimationFrame(this.rafId),this.rafId=0);const n=this.progress,a=this.progress!==this.targetProgress||this.progressVelocity!==0||this.scrollVelocity!==0;this.progress=this.targetProgress,this.progressVelocity=0,this.scrollVelocity=0,a&&(this.syncHoverWindows(n,this.progress),this.renderNeeded=!0,(Math.abs(this.progress-this.lastReportedProgress)>1e-6||Math.abs(this.scrollVelocity-this.lastReportedVelocity)>1e-4)&&(this.lastReportedProgress=this.progress,this.lastReportedVelocity=0,(o=(s=this.callbacks).onProgressUpdate)==null||o.call(s,this.progress,0)));return}this.initialized&&!this.disposed&&this.rafId===0&&(this.lastTimestamp=performance.now(),this.renderNeeded=!0,this.startLoop())}getFPS(){return this.currentFps}dispose(){var t,s,o,n,a,i,r,c,h;if(!this.disposed){this.disposed=!0,this.rafId!==0&&(window.cancelAnimationFrame(this.rafId),this.rafId=0),this.canvas.removeEventListener("pointerleave",this.handlePointerLeave),this.canvas.removeEventListener("click",this.handleCanvasClick),this.canvas.style.cursor="";for(let d=0;d<this.assemblies.length;d++)this.scene.remove(this.assemblies[d].group),this.assemblies[d].dispose();this.assemblies=[],this.sceneAssemblies=[],this.bridgeAssembly=null,this.onlyChudsAssembly=null,this.galleryAssembly=null,this.capturedIsMobile=null,this.interactiveMeshes=[],(t=this.studioRig)==null||t.dispose(),this.studioRig=null,(s=this.textures)==null||s.dispose(),this.textures=null,(o=this.renderPass)==null||o.dispose(),(n=this.bloomPass)==null||n.dispose(),(a=this.transitionPostPass)==null||a.dispose(),(i=this.outputPass)==null||i.dispose(),(r=this.renderTarget)==null||r.dispose(),(c=this.composer)==null||c.dispose(),this.renderPass=null,this.bloomPass=null,this.transitionPostPass=null,this.outputPass=null,this.renderTarget=null,this.composer=null,(h=this.renderer)==null||h.dispose(),this.renderer=null}}syncHoverWindows(t,s){var i;s>=gn&&s<=Mn?this.pointer.active&&t!==s&&(this.hoverRaycastPending=!0):(this.hoverRaycastPending=!1,this.clearPointerHover());const n=t>=Ta&&t<=Pa,a=s>=Ta&&s<=Pa;n&&!a&&this.onlyChudsHoveredIndex!==-1&&(this.onlyChudsHoveredIndex=-1,(i=this.onlyChudsAssembly)==null||i.setHoveredNode(-1))}computeTargetDpr(){if(this.qualityTier>=1)return 1;const t=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches,s=this.isMobile||t;return Math.min(window.devicePixelRatio||1,s?1.5:2)}async prewarmTexturesAndShaders(t){var o,n,a,i;if(this.textures){t.initTexture(this.textures.brushedNormal),t.initTexture(this.textures.brushedRoughness),t.initTexture(this.textures.circuitBump),t.initTexture(this.textures.octSlice),t.initTexture(this.textures.particle);const r=Object.values(this.textures.panelTextures);for(let c=0;c<r.length;c++)t.initTexture(r[c])}const s=[];this.scene.traverse(r=>{s.push({node:r,visible:r.visible}),r.visible=!0});try{this.updateCamera(this.progress,this.isMobile),(o=this.studioRig)==null||o.updateAtmosphere(this.scene,this.progress,0);for(const{group:r}of this.assemblies)r.visible=!1;for(let r=0;r<this.assemblies.length;r++){const{group:c}=this.assemblies[r];c.visible=!0,t.setRenderTarget(((n=this.composer)==null?void 0:n.readBuffer)??null);const h=t.compileAsync(c,this.camera,this.scene);if(t.setRenderTarget(null),await h,await ao(),this.disposed||(this.transitionPostPass&&(this.transitionPostPass.enabled=r===this.assemblies.length-1),this.composer?this.composer.render():t.render(this.scene,this.camera),c.visible=!1,(i=(a=this.callbacks).onLoadProgress)==null||i.call(a,85+Math.round(14*(r+1)/this.assemblies.length),"Preparing scenes"),await ao(),this.disposed))return}}finally{this.transitionPostPass&&(this.transitionPostPass.enabled=!1);for(let r=0;r<s.length;r++)s[r].node.visible=s[r].visible;if(!this.disposed)for(let r=0;r<this.assemblies.length;r++)this.assemblies[r].update(this.progress,0,this.pointer,this.isMobile)}}startLoop(){this.lastTimestamp=performance.now();const t=s=>{if(this.disposed||this.paused){this.rafId=0;return}if(typeof document<"u"&&document.hidden){this.lastTimestamp=s,this.rafId=window.requestAnimationFrame(t);return}const o=Math.max(1,s-this.lastTimestamp);this.lastTimestamp=s;const n=Math.min(o/1e3,.05);this.elapsedTime+=n,this.recordPerformanceSample(o),this.stepSimulation(n),this.renderFrame(),this.rafId=window.requestAnimationFrame(t)};this.rafId=window.requestAnimationFrame(t)}resetQualityWindow(){this.frameRingIndex=0,this.frameRingCount=0,this.frameDeltaSum=0}recordPerformanceSample(t){var o;if(t>250)return;this.frameRingCount<Nn?(this.frameDeltaRing[this.frameRingIndex]=t,this.frameDeltaSum+=t,this.frameRingCount++):(this.frameDeltaSum-=this.frameDeltaRing[this.frameRingIndex],this.frameDeltaRing[this.frameRingIndex]=t,this.frameDeltaSum+=t),this.frameRingIndex=(this.frameRingIndex+1)%Nn;const s=this.frameDeltaSum/this.frameRingCount;if(this.currentFps=s>0?Math.min(144,Math.round(1e3/s)):60,this.frameRingCount>=Nn&&s>fh)if(this.qualityTier===0){this.qualityTier=1,this.currentDpr=1;const n=this.viewportWidth||Math.max(1,this.canvas.clientWidth||window.innerWidth),a=this.viewportHeight||Math.max(1,this.canvas.clientHeight||window.innerHeight);this.renderer&&(this.renderer.setPixelRatio(1),this.renderer.setSize(n,a,!1)),this.composer&&(this.composer.setPixelRatio(1),this.composer.setSize(n,a)),this.resetQualityWindow()}else this.qualityTier===1&&(this.qualityTier=2,this.bloomEnabled=!1,this.bloomPass&&(this.bloomPass.enabled=!1),this.transitionPostPass&&(this.transitionPostPass.enabled=!1),(o=this.bridgeAssembly)==null||o.setQualityTier(this.qualityTier),this.resetQualityWindow())}stepSimulation(t){var c,h,d,p;const s=this.progress,o=this.progress-this.targetProgress;if(Math.abs(o)<1e-5&&Math.abs(this.progressVelocity)<1e-4)this.progress=this.targetProgress,this.progressVelocity=0;else{const l=Math.exp(-ia*t),u=(this.progressVelocity+ia*o)*t;this.progressVelocity=(this.progressVelocity-ia*u)*l,this.progress=cn(this.targetProgress+(o+u)*l)}this.scrollVelocity=Math.abs(this.progress-s)/Math.max(t,.001),this.progress!==s&&this.syncHoverWindows(s,this.progress),(Math.abs(this.progress-this.lastReportedProgress)>1e-6||Math.abs(this.scrollVelocity-this.lastReportedVelocity)>1e-4)&&(this.lastReportedProgress=this.progress,this.lastReportedVelocity=this.scrollVelocity,(h=(c=this.callbacks).onProgressUpdate)==null||h.call(c,this.progress,this.scrollVelocity));const n=1-Math.exp(-t*8.5),a=this.pointer.active?this.pointer.x:0,i=this.pointer.active?this.pointer.y:0;this.pointer.smoothX=tt(this.pointer.smoothX,a,n),this.pointer.smoothY=tt(this.pointer.smoothY,i,n),(d=this.studioRig)==null||d.updatePointer(this.pointer.smoothX,this.pointer.smoothY),(p=this.studioRig)==null||p.updateAtmosphere(this.scene,this.progress,this.elapsedTime),this.updateCamera(this.progress,this.isMobile);const r=la(this.progress);if(this.bloomPass&&this.bloomEnabled){const l=.24+r*.24;Math.abs(l-this.bloomPass.strength)>.001&&(this.bloomPass.strength=l)}if(this.transitionPostPass){const l=r>.002&&!this.paused&&this.bloomEnabled;this.transitionPostPass.enabled=l,l&&(this.transitionPostPass.uniforms.uEnergy.value=r,this.transitionPostPass.uniforms.uVelocity.value=this.scrollVelocity,this.transitionPostPass.uniforms.uTime.value=this.elapsedTime,this.transitionPostPass.uniforms.uAspect.value=this.camera.aspect)}for(let l=0;l<this.assemblies.length;l++)this.assemblies[l].update(this.progress,this.elapsedTime,this.pointer,this.isMobile);this.hoverRaycastPending&&(this.hoverRaycastPending=!1,this.updateHoverFromPointerNdc()),this.renderNeeded=!0}renderFrame(){!this.renderNeeded||!this.renderer||this.disposed||this.paused||this.initialized&&typeof document<"u"&&document.hidden||(this.composer?this.composer.render():this.renderer.render(this.scene,this.camera),this.renderNeeded=!1)}evaluateScenePose(t,s){for(let o=0;o<Ht.length;o++){const n=Ht[o];if(t<=n){if(kn(o,t,this.elapsedTime,s,this.currentPose),o<Ht.length-1&&t>n-Cs){const a=da(n-Cs,n+Cs,t);kn(o+1,t,this.elapsedTime,s,this.blendPoseScratch),Pr(this.currentPose,this.blendPoseScratch,a,this.currentPose)}else if(o>0){const a=Ht[o-1];if(t<a+Cs){const i=da(a-Cs,a+Cs,t);kn(o-1,t,this.elapsedTime,s,this.blendPoseScratch),Pr(this.blendPoseScratch,this.currentPose,i,this.currentPose)}}return}}kn(Ht.length-1,t,this.elapsedTime,s,this.currentPose)}updateCamera(t,s){this.evaluateScenePose(t,s);const o=la(t),a=(s?48:42)+o*(s?1.6:2.8);Math.abs(a-this.camera.fov)>1e-4&&(this.camera.fov=a,this.camera.updateProjectionMatrix());const i=1-o*.68,r=this.pointer.smoothX*.16*i,c=this.pointer.smoothY*.1*i,h=o*(s?.28:.42);this.camera.position.set(this.currentPose.x+r,this.currentPose.y+c,this.currentPose.z+h),this.cameraLookCurrent.set(this.currentPose.lookX,this.currentPose.lookY,this.currentPose.lookZ);const d=fa(t),p=cn(this.scrollVelocity*14),l=d?Math.sign(d.bridge.torsion)*Math.sin(d.localT*Math.PI)*.02*p:0;this.camera.up.set(Math.sin(l),Math.cos(l),0),this.camera.lookAt(this.cameraLookCurrent)}pickGalleryPanelFromNdc(t,s){if(!this.galleryAssembly||this.interactiveMeshes.length===0||(this.pointerNdc.set(t,s),this.raycaster.setFromCamera(this.pointerNdc,this.camera),this.hitScratch.length=0,this.raycaster.intersectObjects(this.interactiveMeshes,!1,this.hitScratch),this.hitScratch.length===0))return null;const o=this.hitScratch[0].object.userData;return typeof o.projectId!="string"||typeof o.panelIndex!="number"?null:{projectId:o.projectId,panelIndex:o.panelIndex}}pickGalleryPanelAtClient(t,s){const o=this.canvasRect??(this.canvasRect=this.canvas.getBoundingClientRect());if(o.width<=0||o.height<=0)return null;const n=(t-o.left)/o.width*2-1,a=-((s-o.top)/o.height)*2+1;return this.pickGalleryPanelFromNdc(n,a)}updateHoverFromPointerNdc(){var s,o;if(this.disposed||!this.galleryAssembly||!this.pointer.active)return;if(this.progress<gn||this.progress>Mn){this.clearPointerHover();return}const t=this.pickGalleryPanelFromNdc(this.pointer.x,this.pointer.y);if(t){this.canvas.style.cursor!=="pointer"&&(this.canvas.style.cursor="pointer"),(t.panelIndex!==this.pointerHoveredIndex||t.projectId!==this.pointerHoveredProjectId)&&(this.pointerHoveredIndex=t.panelIndex,this.pointerHoveredProjectId=t.projectId,this.galleryAssembly.setHoveredIndex(t.panelIndex),(o=(s=this.callbacks).onPanelHover)==null||o.call(s,t.projectId,t.panelIndex));return}this.clearPointerHover()}clearPointerHover(){var t,s,o;this.canvas.style.cursor!==""&&(this.canvas.style.cursor=""),(this.pointerHoveredIndex!==-1||this.pointerHoveredProjectId!==null)&&(this.pointerHoveredIndex=-1,this.pointerHoveredProjectId=null,(t=this.galleryAssembly)==null||t.setHoveredIndex(this.uiHoveredIndex),(o=(s=this.callbacks).onPanelHover)==null||o.call(s,null,-1))}}export{bh as FilmEngine};
