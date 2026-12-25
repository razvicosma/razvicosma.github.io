var li=Object.defineProperty;var ci=(e,t,s)=>t in e?li(e,t,{enumerable:!0,configurable:!0,writable:!0,value:s}):e[t]=s;var U=(e,t,s)=>ci(e,typeof t!="symbol"?t+"":t,s);import{M as F,O as hi,B as ro,F as ls,S as ut,U as xn,V as A,W as rs,H as Cs,N as Sr,C as ui,R as pi,a as Tr,b as di,L as mi,c as fi,d as vi,A as Pr,e as gi,f as Mi,g as yi,h as I,i as z,j as jt,k as Uo,l as Qe,G as Ne,m as no,n as J,o as Ot,I as lt,p as Vo,T as Ho,q as Ar,r as Io,s as Tt,P as ao,t as wi,u as qo,v as us,w as ps,x as Pt,E as qe,y as tn,z as cs,D as $o,J as Qt,K as bi,Q as Cn,X as xr,Y as Cr,Z as Sn,_ as is,$ as In,a0 as Si,a1 as hs,a2 as _n,a3 as Zo,a4 as Ti,a5 as Ir,a6 as Er,a7 as Pi,a8 as Ai,a9 as Rr,aa as Nr,ab as Fo,ac as kr,ad as Rs,ae as ms,af as va,ag as xi,ah as ga,ai as Ma,aj as Ci,ak as Br,al as Ii,am as Ei,an as En,ao as sa,ap as Ri,aq as Ni,ar as ki}from"./vendor-three-CrDmyQbp.js";import{T as Bi,G as an,a as rn,S as kt,O as ya,b as wa}from"./index-CqMOBwdX.js";import"./vendor-gsap-DdEiTQuA.js";const Rn={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Bs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const _i=new hi(-1,1,1,-1,0,1);class Fi extends ro{constructor(){super(),this.setAttribute("position",new ls([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ls([0,2,0,0,2,0],2))}}const Di=new Fi;class Fn{constructor(t){this._mesh=new F(Di,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,_i)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class _r extends Bs{constructor(t,s){super(),this.textureID=s!==void 0?s:"tDiffuse",t instanceof ut?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=xn.clone(t.uniforms),this.material=new ut({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Fn(this.material)}render(t,s,o){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=o.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(s),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class ba extends Bs{constructor(t,s){super(),this.scene=t,this.camera=s,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,s,o){const n=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let i,r;this.inverse?(i=0,r=1):(i=1,r=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),a.buffers.stencil.setFunc(n.ALWAYS,i,4294967295),a.buffers.stencil.setClear(r),a.buffers.stencil.setLocked(!0),t.setRenderTarget(o),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(s),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(n.EQUAL,1,4294967295),a.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),a.buffers.stencil.setLocked(!0)}}class Li extends Bs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Sa{constructor(t,s){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),s===void 0){const o=t.getSize(new A);this._width=o.width,this._height=o.height,s=new rs(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Cs}),s.texture.name="EffectComposer.rt1"}else this._width=s.width,this._height=s.height;this.renderTarget1=s,this.renderTarget2=s.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new _r(Rn),this.copyPass.material.blending=Sr,this.clock=new ui}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,s){this.passes.splice(s,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const s=this.passes.indexOf(t);s!==-1&&this.passes.splice(s,1)}isLastEnabledPass(t){for(let s=t+1;s<this.passes.length;s++)if(this.passes[s].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const s=this.renderer.getRenderTarget();let o=!1;for(let n=0,a=this.passes.length;n<a;n++){const i=this.passes[n];if(i.enabled!==!1){if(i.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),i.render(this.renderer,this.writeBuffer,this.readBuffer,t,o),i.needsSwap){if(o){const r=this.renderer.getContext(),p=this.renderer.state.buffers.stencil;p.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),p.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}ba!==void 0&&(i instanceof ba?o=!0:i instanceof Li&&(o=!1))}}this.renderer.setRenderTarget(s)}reset(t){if(t===void 0){const s=this.renderer.getSize(new A);this._pixelRatio=this.renderer.getPixelRatio(),this._width=s.width,this._height=s.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,s){this._width=t,this._height=s;const o=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(o,n),this.renderTarget2.setSize(o,n);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(o,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Gi={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class zi extends Bs{constructor(){super();const t=Gi;this.uniforms=xn.clone(t.uniforms),this.material=new pi({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Fn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,s,o){this.uniforms.tDiffuse.value=o.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Tr.getTransfer(this._outputColorSpace)===di&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===mi?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===fi?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===vi?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Pr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===gi?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Mi?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===yi&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(s),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Wi={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new I(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ns extends Bs{constructor(t,s,o,n){super(),this.strength=s!==void 0?s:1,this.radius=o,this.threshold=n,this.resolution=t!==void 0?new A(t.x,t.y):new A(256,256),this.clearColor=new I(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);this.renderTargetBright=new rs(a,i,{type:Cs}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const l=new rs(a,i,{type:Cs});l.texture.name="UnrealBloomPass.h"+c,l.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(l);const u=new rs(a,i,{type:Cs});u.texture.name="UnrealBloomPass.v"+c,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),a=Math.round(a/2),i=Math.round(i/2)}const r=Wi;this.highPassUniforms=xn.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ut({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const p=[3,5,7,9,11];a=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(p[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new A(1/a,1/i),a=Math.round(a/2),i=Math.round(i/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=s,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const d=Rn;this.copyUniforms=xn.clone(d.uniforms),this.blendMaterial=new ut({uniforms:this.copyUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader,blending:jt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new I,this.oldClearAlpha=1,this.basic=new Uo,this.fsQuad=new Fn(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,s){let o=Math.round(t/2),n=Math.round(s/2);this.renderTargetBright.setSize(o,n);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(o,n),this.renderTargetsVertical[a].setSize(o,n),this.separableBlurMaterials[a].uniforms.invSize.value=new A(1/o,1/n),o=Math.round(o/2),n=Math.round(n/2)}render(t,s,o,n,a){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const i=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=o.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=o.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let r=this.renderTargetBright;for(let p=0;p<this.nMips;p++)this.fsQuad.material=this.separableBlurMaterials[p],this.separableBlurMaterials[p].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[p].uniforms.direction.value=Ns.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[p]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[p].uniforms.colorTexture.value=this.renderTargetsHorizontal[p].texture,this.separableBlurMaterials[p].uniforms.direction.value=Ns.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[p]),t.clear(),this.fsQuad.render(t),r=this.renderTargetsVertical[p];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(o),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=i}getSeparableBlurMaterial(t){const s=[];for(let o=0;o<t;o++)s.push(.39894*Math.exp(-.5*o*o/(t*t))/t);return new ut({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new A(.5,.5)},direction:{value:new A(.5,.5)},gaussianCoefficients:{value:s}},vertexShader:`varying vec2 vUv;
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
				}`})}}Ns.BlurDirectionX=new A(1,0);Ns.BlurDirectionY=new A(0,1);function so(e,t=!1){const s=e[0].index!==null,o=new Set(Object.keys(e[0].attributes)),n=new Set(Object.keys(e[0].morphAttributes)),a={},i={},r=e[0].morphTargetsRelative,p=new ro;let h=0;for(let d=0;d<e.length;++d){const c=e[d];let l=0;if(s!==(c.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in c.attributes){if(!o.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;a[u]===void 0&&(a[u]=[]),a[u].push(c.attributes[u]),l++}if(l!==o.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(r!==c.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in c.morphAttributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;i[u]===void 0&&(i[u]=[]),i[u].push(c.morphAttributes[u])}if(t){let u;if(s)u=c.index.count;else if(c.attributes.position!==void 0)u=c.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;p.addGroup(h,u,d),h+=u}}if(s){let d=0;const c=[];for(let l=0;l<e.length;++l){const u=e[l].index;for(let m=0;m<u.count;++m)c.push(u.getX(m)+d);d+=e[l].attributes.position.count}p.setIndex(c)}for(const d in a){const c=Ta(a[d]);if(!c)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;p.setAttribute(d,c)}for(const d in i){const c=i[d][0].length;if(c===0)break;p.morphAttributes=p.morphAttributes||{},p.morphAttributes[d]=[];for(let l=0;l<c;++l){const u=[];for(let f=0;f<i[d].length;++f)u.push(i[d][f][l]);const m=Ta(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;p.morphAttributes[d].push(m)}}return p}function Ta(e){let t,s,o,n=-1,a=0;for(let h=0;h<e.length;++h){const d=e[h];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(s===void 0&&(s=d.itemSize),s!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(o===void 0&&(o=d.normalized),o!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=d.gpuType),n!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=d.count*s}const i=new t(a),r=new Qe(i,s,o);let p=0;for(let h=0;h<e.length;++h){const d=e[h];if(d.isInterleavedBufferAttribute){const c=p/s;for(let l=0,u=d.count;l<u;l++)for(let m=0;m<s;m++){const f=d.getComponent(l,m);r.setComponent(l+c,m,f)}}else i.set(d.array,p);p+=d.count*s}return n!==void 0&&(r.gpuType=n),r}const ht=[{id:0,pStart:.205,pPeak:.232,pEnd:.26,srcIndex:0,dstIndex:1,srcP:.207,dstP:.256,modeA:0,modeB:2,torsion:2.15,radialBurst:.3,flowAxis:[0,0,1]},{id:1,pStart:.345,pPeak:.372,pEnd:.4,srcIndex:1,dstIndex:2,srcP:.347,dstP:.396,modeA:1,modeB:2,torsion:1.75,radialBurst:.32,flowAxis:[0,1,0]},{id:2,pStart:.47,pPeak:.497,pEnd:.525,srcIndex:2,dstIndex:3,srcP:.472,dstP:.521,modeA:1,modeB:1,torsion:-1.65,radialBurst:.38,flowAxis:[0,1,0]},{id:3,pStart:.595,pPeak:.622,pEnd:.65,srcIndex:3,dstIndex:4,srcP:.597,dstP:.646,modeA:2,modeB:2,torsion:2.25,radialBurst:.36,flowAxis:[0,1,0]},{id:4,pStart:.73,pPeak:.757,pEnd:.785,srcIndex:4,dstIndex:5,srcP:.732,dstP:.781,modeA:1,modeB:0,torsion:-2.1,radialBurst:.3,flowAxis:[0,1,0]},{id:5,pStart:.865,pPeak:.892,pEnd:.922,srcIndex:5,dstIndex:6,srcP:.867,dstP:.918,modeA:4,modeB:3,torsion:0,radialBurst:.24,flowAxis:[0,0,1]}],sn=`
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
`,Oi=`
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
`;function Se(e){return e<=0?0:e>=1?1:e}function ke(e,t,s){const o=t-e;if(o===0)return s>=t?1:0;const n=Se((s-e)/o);return n*n*(3-2*n)}function Ft(e,t,s){const o=t-e;if(o===0)return s>=t?1:0;const n=Se((s-e)/o);return n*n*n*(n*(n*6-15)+10)}function as(e){return e-Math.floor(e)}function Ko(e,t,s){return e+(t-e)*s}function Go(e,t,s){let o=as(e*.1031),n=as(t*.1031),a=as(s*.1031);const i=o*(n+33.33)+n*(a+33.33)+a*(o+33.33);return o+=i,n+=i,a+=i,as((o+n)*a)}function Ui(e,t,s){const o=Math.floor(e),n=Math.floor(t),a=Math.floor(s),i=as(e),r=as(t),p=as(s),h=i*i*(3-2*i),d=r*r*(3-2*r),c=p*p*(3-2*p),l=Go(o,n,a),u=Go(o+1,n,a),m=Go(o,n+1,a),f=Go(o+1,n+1,a),y=Go(o,n,a+1),M=Go(o+1,n,a+1),w=Go(o,n+1,a+1),g=Go(o+1,n+1,a+1),v=Ko(l,u,h),b=Ko(m,f,h),S=Ko(y,M,h),P=Ko(w,g,h),T=Ko(v,b,d),x=Ko(S,P,d);return Ko(T,x,c)-.5}function Vi(e,t,s,o,n,a,i,r){const p=e-o,h=t-n,d=s-a,c=i>.1?i:.1;return r<.5?Se(h/c*.5+.5):r<1.5?Se(Math.hypot(p,h,d)/c):r<2.5?Se(1-Math.hypot(p,h,d)/c):r<3.5?Se(Math.abs(p)/c):r<4.5?Se(.5-h/c*.5):Se(d/c*.5+.5)}function na(e){const t=Bi;let s=0;for(let o=0;o<ht.length;o++){const n=(e-ht[o].pPeak)/t;s+=Math.exp(-n*n)}return Se(s)}function ha(e){for(let t=0;t<ht.length;t++){const s=ht[t];if(e>=s.pStart&&e<=s.pEnd){const o=Math.max(s.pEnd-s.pStart,1e-6);return{bridge:s,localT:Se((e-s.pStart)/o)}}}return null}function ds(e){let o=1;for(let n=0;n<ht.length;n++){const a=ht[n],i=a.pStart-.008,r=a.pEnd+.008,p=1-Ft(i-.012,i,e),h=Ft(r,r+.012,e),d=e<i?p:e>r?h:0;d<o&&(o=d)}return o}function io(e){return{dissolveA:Ft(0,.72,e),assembleB:Ft(.28,1,e)}}const Hi="morph-dissolve-v2",Fr=`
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
${sn}
`,Xi=`
#include <common>
${Fr}
`,Yi=`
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
`,qi=`
#include <begin_vertex>
if (morphPeelWeight > 0.0001) {
  transformed += morphSafeN * (morphPeelWeight * uMorphPeelAmp * (0.55 + 0.85 * morphCellRand))
    + morphTangentSwirl * (morphPeelWeight * uMorphSwirlAmp * (morphCellRand * 2.0 - 1.0) * uMorphDirection);
}
`,$i=`
#include <common>
${Fr}
`,Zi=`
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
`,ji=`
#include <color_fragment>
if (morphCliffFactor > 0.001) {
  diffuseColor.rgb *= 1.0 - morphCliffFactor * 0.52;
}
`,Qi=`
#include <emissivemap_fragment>
if (morphCliffFactor > 0.001 || morphCrackFactor > 0.001) {
  totalEmissiveRadiance += mix(uMorphEdgeColor, uMorphCoreColor, morphCliffFactor * morphCliffFactor) * (morphCliffFactor * 1.3)
    + uMorphEdgeColor * (morphCrackFactor * 1.15);
}
`;function Do(e){return{uMorphAmount:{value:0},uMorphMode:{value:(e==null?void 0:e.mode)??0},uMorphCenter:{value:new z},uMorphSpan:{value:(e==null?void 0:e.span)??2.4},uMorphNoiseScale:{value:(e==null?void 0:e.noiseScale)??1.65},uMorphEdgeWidth:{value:(e==null?void 0:e.edgeWidth)??.09},uMorphEdgeColor:{value:new I((e==null?void 0:e.edgeColor)??"#9B87F5")},uMorphCoreColor:{value:new I((e==null?void 0:e.coreColor)??"#ECEAF4")},uMorphPeelAmp:{value:(e==null?void 0:e.peelAmp)??.14},uMorphSwirlAmp:{value:(e==null?void 0:e.swirlAmp)??.09},uMorphPeelBand:{value:(e==null?void 0:e.peelBand)??.18},uMorphDirection:{value:(e==null?void 0:e.direction)??1}}}function be(e,t,s="v2"){return e.customProgramCacheKey=()=>Hi,e.onBeforeCompile=o=>{o.uniforms.uMorphAmount=t.uMorphAmount,o.uniforms.uMorphMode=t.uMorphMode,o.uniforms.uMorphCenter=t.uMorphCenter,o.uniforms.uMorphSpan=t.uMorphSpan,o.uniforms.uMorphNoiseScale=t.uMorphNoiseScale,o.uniforms.uMorphEdgeWidth=t.uMorphEdgeWidth,o.uniforms.uMorphEdgeColor=t.uMorphEdgeColor,o.uniforms.uMorphCoreColor=t.uMorphCoreColor,o.uniforms.uMorphPeelAmp=t.uMorphPeelAmp,o.uniforms.uMorphSwirlAmp=t.uMorphSwirlAmp,o.uniforms.uMorphPeelBand=t.uMorphPeelBand,o.uniforms.uMorphDirection=t.uMorphDirection,o.vertexShader=o.vertexShader.replace("#include <common>",Xi).replace("#include <beginnormal_vertex>",Yi).replace("#include <begin_vertex>",qi),o.fragmentShader=o.fragmentShader.replace("#include <common>",$i).replace("#include <clipping_planes_fragment>",Zi).replace("#include <color_fragment>",ji).replace("#include <emissivemap_fragment>",Qi)},e.needsUpdate=!0,e}function Ki(e,t,s="v2"){for(const o of e)be(o,t,s)}function Ts(e){return Math.max(0,Math.min(1,e))}function xo(e,t,s){const o=Ts((s-e)/(t-e));return o*o*(3-2*o)}function qt(e,t,s){return e+(t-e)*s}const eo=[.258,.288,.318,.346];function Ji(e){return e<=eo[0]+.0055?0:e<eo[1]-.0055?xo(eo[0]+.0055,eo[1]-.0055,e):e<=eo[1]+.0055?1:e<eo[2]-.0055?1+xo(eo[1]+.0055,eo[2]-.0055,e):e<=eo[2]+.0055?2:e<eo[3]-.0055?2+xo(eo[2]+.0055,eo[3]-.0055,e):3}function el(e){const t=e.index?e.toNonIndexed():e.clone();if(t.getAttribute("normal")||t.computeVertexNormals(),!t.getAttribute("uv")){const s=t.getAttribute("position").count;t.setAttribute("uv",new Qe(new Float32Array(s*2),2))}for(const s of Object.keys(t.attributes))s!=="position"&&s!=="normal"&&s!=="uv"&&t.deleteAttribute(s);return t}function Dr(e){const t=e.map(el),s=so(t,!1);for(const o of t)o.dispose();for(const o of e)o.dispose();if(!s)throw new Error("ChronometerRingAssembly: failed to merge BufferGeometries");return s}function tl(){const n=460.2828282828283,a=512-n,i=document.createElement("canvas");i.width=1024,i.height=1024;const r=i.getContext("2d"),p=document.createElement("canvas");p.width=1024,p.height=1024;const h=p.getContext("2d");r.fillStyle="#0B0B17",r.fillRect(0,0,1024,1024),h.fillStyle="#808080",h.fillRect(0,0,1024,1024);for(let m=0;m<42;m++){const f=m/41,y=n+f*a,M=12+m%3*3;r.beginPath(),r.arc(512,512,y,0,Math.PI*2),r.strokeStyle=`rgba(${M+6}, ${M+5}, ${M+22}, 0.55)`,r.lineWidth=1.5,r.stroke();const w=120+m%2*14;h.beginPath(),h.arc(512,512,y,0,Math.PI*2),h.strokeStyle=`rgb(${w},${w},${w})`,h.lineWidth=1.2,h.stroke()}const d=[{frac:.94,lw:2.2,aColor:"#6D688B",bColor:"#282828"},{frac:.89,lw:1,aColor:"#3E3A5A",bColor:"#484848"},{frac:.08,lw:1.6,aColor:"#5B5679",bColor:"#343434"},{frac:.03,lw:2,aColor:"#2E2B46",bColor:"#222222"}];for(const m of d){const f=n+m.frac*a;r.beginPath(),r.arc(512,512,f,0,Math.PI*2),r.strokeStyle=m.aColor,r.lineWidth=m.lw,r.stroke(),h.beginPath(),h.arc(512,512,f,0,Math.PI*2),h.strokeStyle=m.bColor,h.lineWidth=m.lw+.8,h.stroke()}for(let m=0;m<120;m++){const f=m/120*Math.PI*2-Math.PI*.5,y=m%10===0,M=m%2===0,w=n+a*(y?.24:M?.42:.62),g=n+a*.92,v=Math.cos(f),b=Math.sin(f);r.beginPath(),r.moveTo(512+v*w,512+b*w),r.lineTo(512+v*g,512+b*g),r.strokeStyle=y?"#C4BFE0":M?"#7D789C":"#413D5B",r.lineWidth=y?2.6:M?1.5:1,r.stroke(),h.beginPath(),h.moveTo(512+v*w,512+b*w),h.lineTo(512+v*g,512+b*g),h.strokeStyle=y?"#181818":M?"#383838":"#565656",h.lineWidth=y?3.2:M?1.9:1.2,h.stroke()}const c=n+a*.165;r.font="600 13px ui-monospace, SFMono-Regular, Menlo, monospace",r.textAlign="center",r.textBaseline="middle",h.font="600 13px ui-monospace, SFMono-Regular, Menlo, monospace",h.textAlign="center",h.textBaseline="middle";for(let m=30;m<360;m+=30){if(m%90===0)continue;const f=m*Math.PI/180-Math.PI*.5,y=512+Math.cos(f)*c,M=512+Math.sin(f)*c,w=m.toString().padStart(3,"0");r.save(),r.translate(y,M),r.rotate(f+Math.PI*.5),r.fillStyle="#9D9AB5",r.fillText(w,0,0),r.restore(),h.save(),h.translate(y,M),h.rotate(f+Math.PI*.5),h.fillStyle="#2B2B2B",h.fillText(w,0,0),h.restore()}const l=new qo(i);l.colorSpace=us,l.anisotropy=4,l.needsUpdate=!0;const u=new qo(p);return u.colorSpace=ps,u.anisotropy=4,u.needsUpdate=!0,{albedo:l,bump:u}}function ol(){const t=document.createElement("canvas");t.width=128,t.height=128;const s=t.getContext("2d"),o=128*.5,n=s.createRadialGradient(o,o,0,o,o,o);n.addColorStop(0,"rgba(236, 234, 244, 0.95)"),n.addColorStop(.18,"rgba(196, 181, 253, 0.72)"),n.addColorStop(.42,"rgba(155, 135, 245, 0.28)"),n.addColorStop(.75,"rgba(110, 86, 207, 0.06)"),n.addColorStop(1,"rgba(110, 86, 207, 0.0)"),s.fillStyle=n,s.fillRect(0,0,128,128),s.save(),s.translate(o,o),s.globalCompositeOperation="lighter";const a=s.createLinearGradient(-o,0,o,0);a.addColorStop(0,"rgba(196,181,253,0)"),a.addColorStop(.42,"rgba(196,181,253,0.18)"),a.addColorStop(.5,"rgba(236,234,244,0.65)"),a.addColorStop(.58,"rgba(196,181,253,0.18)"),a.addColorStop(1,"rgba(196,181,253,0)"),s.fillStyle=a,s.fillRect(-o,-1.5,128,3),s.rotate(Math.PI*.5),s.fillRect(-o,-1.5,128,3),s.restore();const i=new qo(t);return i.colorSpace=us,i.needsUpdate=!0,i}function sl(e,t){e.computeVertexNormals();const s=e.getAttribute("position"),o=e.getAttribute("normal"),n=Math.floor(s.count/(t+1));if(!(n<=0)){for(let a=0;a<n;a++){const i=a,r=t*n+a;if(r>=s.count)continue;const p=o.getX(i)+o.getX(r),h=o.getY(i)+o.getY(r),d=o.getZ(i)+o.getZ(r),c=Math.hypot(p,h,d);if(c>1e-6){const l=1/c;o.setXYZ(i,p*l,h*l,d*l),o.setXYZ(r,p*l,h*l,d*l)}}o.needsUpdate=!0}}function Pa(e,t,s,o,n){const a=[],i=new Pt;i.absarc(0,0,e,0,Math.PI*2,!1);const r=new tn;r.absarc(0,0,e-.088,0,Math.PI*2,!0),i.holes.push(r);const p=new qe(i,{depth:s,bevelEnabled:!0,bevelThickness:o,bevelSize:o,bevelSegments:2,curveSegments:32});p.translate(0,0,-s*.5),a.push(p);const h=new Pt,d=e-.035,c=t;h.moveTo(-.072,d),h.bezierCurveTo(-.088,d+.16,-.076,c-.18,-.048,c-.06),h.lineTo(-.072,c-.015),h.quadraticCurveTo(0,c+.048,.072,c-.015),h.lineTo(.048,c-.06),h.bezierCurveTo(.076,c-.18,.088,d+.16,.072,d),h.closePath();const l=d+.11,u=c-.135,m=new tn;m.moveTo(-.036,l),m.quadraticCurveTo(0,l-.04,.036,l),m.lineTo(.022,u),m.quadraticCurveTo(0,u+.032,-.022,u),m.closePath(),h.holes.push(m);const f=new qe(h,{depth:s,bevelEnabled:!0,bevelThickness:o,bevelSize:o*.85,bevelSegments:2,curveSegments:16});f.translate(0,0,-s*.5);for(let y=0;y<3;y++){const M=y/3*Math.PI*2,w=f.clone();w.rotateZ(M),a.push(w);{const g=new Pt;g.moveTo(-.034,c-.02),g.lineTo(-.026,1.195),g.lineTo(.026,1.195),g.lineTo(.034,c-.02),g.closePath();const v=new qe(g,{depth:s*.88,bevelEnabled:!0,bevelThickness:o*.7,bevelSize:o*.6,bevelSegments:1});v.translate(0,0,-s*.44-.008),v.rotateZ(M),a.push(v)}}return f.dispose(),Dr(a)}function nl(){const o=Math.PI*2/15,n=new Pt;for(let c=0;c<15;c++){const l=c*o,u=l,m=l+o*.34,f=l+o*.48,y=l+o*.6,M=l+o*.82,w=Math.cos(u)*.43,g=Math.sin(u)*.43;c===0?n.moveTo(w,g):n.lineTo(w,g),n.lineTo(Math.cos(m)*.56,Math.sin(m)*.56),n.lineTo(Math.cos(f)*(.56-.012),Math.sin(f)*(.56-.012)),n.lineTo(Math.cos(y)*(.43+.018),Math.sin(y)*(.43+.018)),n.lineTo(Math.cos(M)*.43,Math.sin(M)*.43)}n.closePath();const a=new tn;a.absarc(0,0,.075,0,Math.PI*2,!0),n.holes.push(a);const i=5,r=Math.PI*2/i,p=.145,h=.365;for(let c=0;c<i;c++){const l=c*r,u=.36,m=.48,f=new tn;f.absarc(0,0,p,l-u,l+u,!1),f.absarc(0,0,h,l+m,l-m,!0),f.closePath(),n.holes.push(f)}const d=new qe(n,{depth:.02,bevelEnabled:!0,bevelThickness:.004,bevelSize:.003,bevelSegments:1,curveSegments:12});return d.translate(0,0,-.01),d}function al(){const e=[],t=[new A(.748,-.013),new A(.792,-.013),new A(.798,-.006),new A(.798,.006),new A(.792,.013),new A(.748,.013),new A(.742,.006),new A(.742,-.006),new A(.748,-.013)],s=new no(t,72);s.rotateX(Math.PI*.5),e.push(s);const o=new Ho(.118,.014,8,28);e.push(o);const n=new Tt(.018,.64,.012);for(let r=0;r<3;r++){const p=r/3*Math.PI*2+Math.PI/6,h=n.clone();h.translate(0,.435,0),h.rotateZ(p),e.push(h)}n.dispose();const a=new Ot(.011,.011,.022,8),i=new Ot(.021,.018,.014,8);for(let r=0;r<8;r++){const p=r/8*Math.PI*2,h=Math.sin(p),d=Math.cos(p),c=a.clone();c.rotateZ(-p),c.translate(h*.805,d*.805,0),e.push(c);const l=i.clone();l.rotateZ(-p),l.translate(h*.819,d*.819,0),e.push(l)}return a.dispose(),i.dispose(),Dr(e)}function rl(){const e=[];for(let i=0;i<=140;i++){const r=i/140,p=r*3.5*Math.PI*2,h=qt(.145,.365,r);e.push(new z(Math.cos(p)*h,Math.sin(p)*h,0))}const a=new cs(e);return new $o(a,128,.0042,6,!1)}function Aa(e,t,s,o){const n=[new A(.001,-o),new A(e*.58,-o*.52),new A(e,-.004),new A(e,.005),new A(e*.84,s*.56),new A(t,s),new A(.001,s)],a=new no(n,8),i=a.toNonIndexed();return a.dispose(),i.computeVertexNormals(),i}function il(){const e=new Pt;e.moveTo(-.32,-.5),e.lineTo(.32,-.5),e.lineTo(.5,.5),e.lineTo(-.5,.5),e.closePath();const t=new qe(e,{depth:.72,bevelEnabled:!0,bevelThickness:.14,bevelSize:.08,bevelSegments:2});return t.translate(0,0,-.36),t}function ll(){const e=new Pt;e.moveTo(-.392,-.125),e.lineTo(-.392,.036),e.lineTo(-.332,.102),e.lineTo(.068,.106),e.lineTo(.128,.064),e.lineTo(.128,-.058),e.lineTo(.068,-.058),e.lineTo(.052,-.016),e.lineTo(.02,.016),e.lineTo(-.335,.016),e.lineTo(-.355,-.125),e.closePath();const t=new qe(e,{depth:.18,bevelEnabled:!0,bevelThickness:.012,bevelSize:.008,bevelSegments:2});return t.translate(0,0,-.09),t.rotateY(-Math.PI*.5),t}function cl(e){const t=[],s=[],o=[],n=[],a=Z=>(t.push(Z),Z),i=Z=>(s.push(Z),Z),r=Z=>(s.push(Z),o.push(Z),Z),p=Z=>(n.push(Z),Z),h=tl();p(h.albedo),p(h.bump);const d=p(ol()),c=new Ne;c.name="ChronometerRingAssembly",c.visible=!0;const l=new Ne;c.add(l);const u=new Ne;l.add(u);const m=new Ne;l.add(m);const f=new Ne;l.add(f);const y=new Ne;f.add(y);const M=new Ne;M.position.z=-.028,y.add(M);const w=new Ne;w.position.z=.012,y.add(w);const g=new Ne;f.add(g);const v=[new A(1.66,-.145),new A(1.74,-.145),new A(1.78,-.1),new A(1.98,-.1),new A(2.02,-.182),new A(2.11,-.182),new A(2.15,-.132),new A(2.15,-.04),new A(2.126,-.016),new A(2.126,.016),new A(2.15,.04),new A(2.15,.132),new A(2.11,.182),new A(2.02,.182),new A(1.98,.088),new A(1.78,.088),new A(1.74,.15),new A(1.66,.15),new A(1.66,-.145)],b=96,S=a(new no(v,b)),P=S.getAttribute("position");for(let Z=0;Z<P.count;Z++){const Re=P.getX(Z),ot=P.getY(Z),Ht=P.getZ(Z),It=Math.hypot(Re,Ht);if(It>=2.115&&Math.abs(ot)<=.142){const So=Math.atan2(Ht,Re),Ro=xo(.42,.99,Math.cos(12*So));if(Ro>0){const bt=1-xo(.085,.142,Math.abs(ot)),po=.036*Ro*bt,Lt=(It-po)/It;P.setX(Z,Re*Lt),P.setZ(Z,Ht*Lt)}}}P.needsUpdate=!0,sl(S,b);const T=r(new J({color:4671343,metalness:.93,roughness:.28,normalMap:e.brushedNormal,normalScale:new A(.14,.14),roughnessMap:e.brushedRoughness,envMapIntensity:1.25,transparent:!1,depthWrite:!0,opacity:1})),x=r(new J({color:13683940,metalness:.96,roughness:.17,normalMap:e.brushedNormal,normalScale:new A(.07,.07),envMapIntensity:1.4,transparent:!1,depthWrite:!0,opacity:1})),E=new F(S,T);E.rotation.x=Math.PI*.5,m.add(E);const N=a(new Ot(.022,.022,.095,6)),_=new lt(N,x,12),R=new Vo;for(let Z=0;Z<12;Z++){const Re=Z/12*Math.PI*2;R.position.set(Math.sin(Re)*2.118,Math.cos(Re)*2.118,0),R.rotation.set(Math.PI*.5,0,-Re),R.scale.set(.65,1,1.15),R.updateMatrix(),_.setMatrixAt(Z,R.matrix)}_.instanceMatrix.needsUpdate=!0,_.matrixAutoUpdate=!1,_.updateMatrix(),m.add(_);const Y=a(new Ho(1.715,.011,12,b)),G=r(new J({color:7231183,emissive:new I("#6E56CF"),emissiveIntensity:.48,metalness:.85,roughness:.2,envMapIntensity:1.2,transparent:!1,depthWrite:!0,opacity:1})),ee=new F(Y,G);ee.position.z=.156,m.add(ee);const q=a(new Ar(1.78,1.98,b,1)),ve=r(new J({color:16777215,map:h.albedo,bumpMap:h.bump,bumpScale:.012,metalness:.68,roughness:.36,envMapIntensity:1.1,transparent:!1,depthWrite:!0,opacity:1})),W=new F(q,ve);W.position.z=.095,m.add(W);const Ce=[new A(1.355,-.075),new A(1.645,-.075),new A(1.67,-.045),new A(1.67,.045),new A(1.64,.088),new A(1.395,.088),new A(1.35,.052),new A(1.35,-.052),new A(1.355,-.075)],ce=a(new no(Ce,b)),ge=r(new Io({color:2497614,emissive:new I("#6E56CF"),emissiveIntensity:.14,roughness:.1,metalness:.08,clearcoat:1,clearcoatRoughness:.06,ior:1.52,reflectivity:.92,envMapIntensity:1.55,transparent:!0,depthWrite:!1,opacity:.52})),j=new F(ce,ge);j.rotation.x=Math.PI*.5,m.add(j);const B=60,K=B-4,we=a(il()),Q=i(new J({color:16777215,metalness:.9,roughness:.2,envMapIntensity:1.35,transparent:!1,depthWrite:!0,opacity:1})),D=new lt(we,Q,K),pe=new I("#ECEAF4"),$=new I("#4A4668"),ae=1.88;let V=0;for(let Z=0;Z<B;Z++){if(Z%15===0)continue;const Re=Z/B*Math.PI*2,ot=Z%5===0,Ht=ot?.142:.078,It=ot?.028:.015,So=ot?.036:.022;R.position.set(Math.sin(Re)*ae,Math.cos(Re)*ae,.114),R.rotation.set(0,0,-Re),R.scale.set(It,Ht,So),R.updateMatrix(),D.setMatrixAt(V,R.matrix),D.setColorAt(V,ot?pe:$),V++}D.instanceMatrix.needsUpdate=!0,D.instanceColor&&(D.instanceColor.needsUpdate=!0),D.matrixAutoUpdate=!1,D.updateMatrix(),m.add(D);const X=a(Aa(.068,.041,.03,.036)),te=[new A(.048,-.022),new A(.106,-.022),new A(.098,.012),new A(.084,.024),new A(.068,.024),new A(.062,-.008),new A(.048,-.022)],se=a(new no(te,16)),Te=a(new Tt(.014,.028,.016)),ue=a(new ao(.38,.38)),Ie=[],Ke=[],nt=[],Me=[],oe=2.055,Ae=new I("#6334A8"),_e=new I("#C4B5FD"),Ze=new I;for(let Z=0;Z<4;Z++){const Re=Z*Math.PI*.5,ot=Math.sin(Re)*oe,Ht=Math.cos(Re)*oe,It=new Ne;It.position.set(ot,Ht,.194),It.rotation.z=-Re,m.add(It);const So=new F(se,T);So.rotation.x=Math.PI*.5,It.add(So);for(let jo=0;jo<4;jo++){const mo=jo*Math.PI/2+Math.PI/4,To=new F(Te,x);To.position.set(Math.cos(mo)*.066,Math.sin(mo)*.066,.024),To.rotation.z=mo-Math.PI*.5,To.rotation.x=-.32,It.add(To)}const Ro=r(new Io({color:Ae.clone(),emissive:Ae.clone(),emissiveIntensity:.3,metalness:.12,roughness:.08,clearcoat:1,clearcoatRoughness:.04,ior:1.77,reflectivity:1,envMapIntensity:1.7,flatShading:!0,transparent:!1,depthWrite:!0,opacity:1}));Ie.push(Ro);const bt=new F(X,Ro);bt.position.set(0,0,.02),bt.rotation.x=Math.PI*.5,bt.rotation.y=Math.PI/8,bt.scale.set(.95,1,1.24),It.add(bt),Ke.push(bt);const po=i(new Uo({map:d,color:new I("#C4B5FD"),transparent:!0,opacity:0,blending:jt,depthWrite:!1}));nt.push(po);const Lt=new F(ue,po);Lt.position.set(0,0,.056),Lt.userData.skipMorphSample=!0,Lt.userData.skipSurfaceSample=!0,It.add(Lt),Me.push(Lt)}const de=new Ne;de.position.set(0,2.22,.16),u.add(de);const Ee=a(ll()),je=r(new J({color:1447462,metalness:.92,roughness:.24,normalMap:e.brushedNormal,normalScale:new A(.1,.1),envMapIntensity:1.35,transparent:!1,depthWrite:!0,opacity:1})),Oe=new F(Ee,je);de.add(Oe);const at=a(new Ot(.022,.022,.228,6)),ne=new F(at,x);ne.rotation.z=Math.PI*.5,ne.position.set(0,.048,-.085),de.add(ne);const Mt=a(new wi(.024,.125,4)),he=new F(Mt,x);he.position.set(0,-.078,.098),he.rotation.set(0,Math.PI*.25,Math.PI),de.add(he);const Ue=a(new Tt(.016,.096,.014)),H=r(new J({color:10192885,emissive:new I("#9B87F5"),emissiveIntensity:.95,metalness:.35,roughness:.16,transparent:!1,depthWrite:!0,opacity:1})),xe=new F(Ue,H);xe.position.set(0,.012,.132),de.add(xe);const Je=a(new ao(.11,.22)),Ve=i(new Uo({map:d,color:new I("#C4B5FD"),transparent:!0,opacity:.22,blending:jt,depthWrite:!1})),He=new F(Je,Ve);He.position.set(0,.01,.144),He.userData.skipMorphSample=!0,He.userData.skipSurfaceSample=!0,de.add(He);const At=[new A(1.18,-.068),new A(1.262,-.068),new A(1.282,-.044),new A(1.282,.044),new A(1.26,.072),new A(1.21,.072),new A(1.196,.046),new A(1.18,.038),new A(1.18,-.068)],De=a(new no(At,72)),O=r(new J({color:2499646,metalness:.92,roughness:.24,normalMap:e.brushedNormal,normalScale:new A(.12,.12),envMapIntensity:1.3,transparent:!1,depthWrite:!0,opacity:1})),me=new F(De,O);me.rotation.x=Math.PI*.5,f.add(me);const ye=[new A(.86,-.014),new A(.94,-.014),new A(.94,.014),new A(.86,.014),new A(.86,-.014)],Fe=a(new no(ye,60)),re=r(new J({color:1578539,metalness:.9,roughness:.3,normalMap:e.brushedNormal,normalScale:new A(.09,.09),envMapIntensity:1.15,transparent:!1,depthWrite:!0,opacity:1})),tt=new F(Fe,re);tt.rotation.x=Math.PI*.5,tt.position.z=-.092,y.add(tt);const pt=a(Pa(.21,.92,.018,.004)),st=new F(pt,re);st.position.z=-.092,st.rotation.z=Math.PI/3,y.add(st);const Nt=a(nl()),Le=r(new J({color:9271519,emissive:new I("#5A43B5"),emissiveIntensity:.22,metalness:.92,roughness:.2,envMapIntensity:1.45,transparent:!1,depthWrite:!0,opacity:1})),Pe=new F(Nt,Le);M.add(Pe);const Ge=a(al()),Dt=new F(Ge,x);w.add(Dt);const dt=a(rl()),xt=r(new J({color:10920396,emissive:new I("#6E56CF"),emissiveIntensity:.16,metalness:.94,roughness:.22,envMapIntensity:1.35,transparent:!1,depthWrite:!0,opacity:1})),rt=new F(dt,xt);rt.position.z=.016,w.add(rt);const yt=a(Pa(.22,.94,.02,.005)),Ut=new F(yt,x);Ut.position.z=.048,y.add(Ut);const Jt=a(new Ot(.022,.022,.016,10));for(let Z=0;Z<3;Z++){const Re=Z/3*Math.PI*2,ot=new F(Jt,G);ot.rotation.x=Math.PI*.5,ot.position.set(-Math.sin(Re)*.895,Math.cos(Re)*.895,.062),y.add(ot)}const wt=a(new Ho(.132,.017,12,36)),Bt=new F(wt,x);Bt.position.z=.06,y.add(Bt);const fe=a(new Tt(.02,.046,.028));for(let Z=0;Z<4;Z++){const Re=Z*Math.PI/2+Math.PI/4,ot=new F(fe,x);ot.position.set(Math.cos(Re)*.122,Math.sin(Re)*.122,.072),ot.rotation.z=Re-Math.PI*.5,ot.rotation.x=-.34,y.add(ot)}const mt=a(Aa(.118,.064,.048,.056)),k=r(new Io({color:new I("#5B2E91"),emissive:new I("#9B87F5"),emissiveIntensity:.44,metalness:.12,roughness:.08,clearcoat:1,clearcoatRoughness:.04,ior:1.77,reflectivity:1,envMapIntensity:1.75,flatShading:!0,transparent:!1,depthWrite:!0,opacity:1})),ie=new F(mt,k);ie.position.z=.058,ie.rotation.x=Math.PI*.5,ie.rotation.y=Math.PI/8,y.add(ie);const Be=a(new ao(.46,.46)),We=i(new Uo({map:d,color:new I("#9B87F5"),transparent:!0,opacity:.24,blending:jt,depthWrite:!1})),le=new F(Be,We);le.position.z=.018,le.userData.skipMorphSample=!0,le.userData.skipSurfaceSample=!0,y.add(le);const Xe=a(new Ho(1.045,.014,10,64,Math.PI*1.35)),ft=r(new J({color:10192885,emissive:new I("#6E56CF"),emissiveIntensity:.52,metalness:.78,roughness:.2,envMapIntensity:1.25,transparent:!1,depthWrite:!0,opacity:1})),Vt=new F(Xe,ft);g.add(Vt);const ct=a(new Ot(.008,.02,.16,6)),Ct=new F(ct,O);Ct.rotation.z=Math.PI*.5,Ct.position.set(-1.312,0,0),f.add(Ct);const et=new F(ct,O);et.rotation.z=-Math.PI*.5,et.position.set(1.312,0,0),f.add(et);const lo=a(new Ot(.004,.015,.22,4)),co=new F(lo,ft);co.position.set(0,1.115,0),co.rotation.set(0,Math.PI*.25,Math.PI),f.add(co);const ho=new F(lo,ft);ho.position.set(0,-1.115,0),ho.rotation.set(0,Math.PI*.25,0),f.add(ho);const uo=Do({mode:ht[0].modeB,span:2.6,noiseScale:.95,edgeWidth:.04,peelAmp:.11,swirlAmp:.07,peelBand:.18,direction:-1}),Wt=Do({mode:ht[0].modeB,span:2.6,noiseScale:.95,edgeWidth:.04,peelAmp:.06,swirlAmp:.035,peelBand:.16,direction:-1});for(const Z of o)be(Z,uo,"chronometer-v2");be(Q,Wt,"chronometer-ticks-v2");const nn=[-1,-1,-1,-1],bo=ht[0],Eo=ht[1],Dn=Math.max(bo.pEnd-bo.pStart,1e-6),Ln=Math.max(Eo.pEnd-Eo.pStart,1e-6);function Gn(Z,Re,ot,Ht){const It=Z>=.2&&Z<=.405;if(c.visible=It,!It)return;const So=Ts((Z-bo.pStart)/Dn),Ro=Ts((Z-Eo.pStart)/Ln);let bt=0,po=bo.modeB,Lt=-1;Z<=bo.pEnd?(bt=1-io(So).assembleB,po=bo.modeB,Lt=-1):Z>=Eo.pStart&&(bt=io(Ro).dissolveA,po=Eo.modeA,Lt=1);const jo=Ji(Z),mo=jo*Math.PI*.5,To=xo(bo.pStart,bo.pEnd,Z),ze=xo(Eo.pStart,Eo.pEnd,Z),Et=(1-To)*-.72,No=ze*.62;m.rotation.z=mo+Et+No;const Po=Ts((Z-.244)/(.354-.244));f.rotation.z=-mo*.4-Et*.45,f.rotation.x=Math.sin(Po*Math.PI*2+Re*.34)*.14*(1-ze*.68),f.rotation.y=Math.cos(Po*Math.PI*2+Re*.26)*.17*(1-ze*.68),y.rotation.z=-mo*.16-Re*.08;const fo=Re*4,Qo=fo-Math.floor(fo),Zr=Math.floor(fo)+xo(0,.35,Qo);M.rotation.z=-Zr*(Math.PI*2/15)*.5,w.rotation.z=.28*Math.sin(Re*2.4),g.rotation.z=mo*.28+Re*.12;const Wn=ds(Z),jr=qt(-.08,-Math.PI*.36,ze);l.rotation.x=jr+ot.smoothY*.14*Wn,l.rotation.y=ot.smoothX*.2*Wn,l.rotation.z=-ot.smoothX*.05*Wn;const Qr=Ht?.56:.8,Kr=qt(.84,1,To),Jr=qt(1,1.16,ze);c.scale.setScalar(Qr*Kr*Jr);const ei=Ht?0:qt(0,.32,ze),ti=Ht?qt(.68,.62,ze):qt(.06,.14,ze),oi=qt(-.28,0,To)+qt(0,-.18,ze);c.position.set(ei,ti,oi);const fa=2.6;uo.uMorphAmount.value=bt,uo.uMorphMode.value=po,uo.uMorphDirection.value=Lt,uo.uMorphSpan.value=fa,uo.uMorphCenter.value.copy(c.position),Wt.uMorphAmount.value=bt,Wt.uMorphMode.value=po,Wt.uMorphDirection.value=Lt,Wt.uMorphSpan.value=fa,Wt.uMorphCenter.value.copy(c.position);const On=Ts(1-bt*1.25),si=.12+.035*Math.sin(Re*2.8);let _s=0;for(let ko=0;ko<4;ko++){const ai=Math.abs(jo-ko),Bo=Ts(1-ai*1.55);if(Bo>_s&&(_s=Bo),Math.abs(Bo-nn[ko])>1e-4){Ze.copy(Ae).lerp(_e,Bo);const Vn=Ie[ko];Vn.color.copy(Ze),Vn.emissive.copy(Ze),Vn.emissiveIntensity=qt(.3,1.18,Bo),nn[ko]=Bo}const Un=1+Bo*si;Ke[ko].scale.set(.95*Un,1*Un,1.24*Un);const ri=nt[ko];ri.opacity=Bo*.68*On;const ii=qt(.75,1.22+.08*Math.sin(Re*3.2),Bo);Me[ko].scale.setScalar(ii)}Ze.copy(Ae).lerp(_e,_s),H.color.copy(Ze),H.emissive.copy(Ze),H.emissiveIntensity=qt(.55,1.45,_s),Ve.opacity=qt(.14,.56,_s)*On;const ni=.2+.08*(1-xo(0,.45,Qo));We.opacity=ni*On,k.emissiveIntensity=.4+.14*(1-xo(0,.45,Qo))}function zn(){for(const Z of t)Z.dispose();for(const Z of s)Z.dispose();for(const Z of n)Z.dispose()}return{group:c,update:Gn,dispose:zn}}const ln=["oct-3d-drusen","energy-management-system","icu-los-predictor","ride-sharing-app","fpga-mmx-embedded","tropical-grandprix"],ss=ht[4],Ps=ht[5],hl=ss.pStart-.005,ul=Ps.pEnd+.005,pl=ss.pStart,dl=.775,xa=.765,Ca=.81,ml=.765,fl=.79,vl=.875,gl=.895,Ml=1.65,Xt=2.45,_o=1.18,Ao=1.82,Ia=.58,yl=.78,wl=.18,Ea=.24,bl=.95,Sl=.32,Tl=.35,Pl=.32,Ra=1.15,Hn=.26,Na=.24,ka=.2,Ba=.5,Al=new I("#9B87F5"),xl=new I("#C4B5FD");function Xo(e){return e<0?0:e>1?1:e}function Gt(e,t,s){return e+(t-e)*s}function xs(e,t,s){const o=Xo((s-e)/Math.max(t-e,1e-6));return o*o*(3-2*o)}function Cl(e,t,s){const o=Xo((s-e)/Math.max(t-e,1e-6));return o*o*o*(o*(o*6-15)+10)}function Is(e,t){const s=e.attributes.position;for(let o=0;o<s.count;o++){const n=s.getX(o),a=s.getY(o),i=s.getZ(o),r=n/t,p=t+i;s.setXYZ(o,p*Math.sin(r),a,p*Math.cos(r)-t)}s.needsUpdate=!0,e.computeVertexNormals(),e.computeBoundingBox(),e.computeBoundingSphere()}function cn(e,t,s,o,n,a,i){const r=new Tt(e,t,s,14,2,2),p=r.attributes.position,h=t*.5,d=s*.5;for(let c=0;c<p.count;c++){let l=p.getY(c);const u=p.getZ(c);Math.abs(u)>d*.85&&Math.abs(l)>h*.85&&(l-=Math.sign(l)*o),p.setY(c,l+n),p.setZ(c,u+a)}return p.needsUpdate=!0,Is(r,i),r}function hn(e,t,s,o,n,a,i){const r=new Tt(e,t,s,2,1,2),p=r.attributes.position,h=e*.5,d=s*.5;for(let c=0;c<p.count;c++){let l=p.getX(c);const u=p.getZ(c);Math.abs(u)>d*.85&&Math.abs(l)>h*.85&&(l-=Math.sign(l)*o),p.setX(c,l+n),p.setZ(c,u+a)}return p.needsUpdate=!0,Is(r,i),r}function _a(e,t,s){const o=new Pt,n=.14,a=.018;o.moveTo(-n,-a),o.lineTo(n,-a),o.lineTo(n*.82,a),o.lineTo(-n*.82,a),o.closePath();const i=new qe(o,{depth:.048,bevelEnabled:!0,bevelThickness:.006,bevelSize:.006,bevelSegments:2,curveSegments:2});return i.translate(0,e,t-.024),Is(i,s),i}function Il(){const t=new Ot(.72,.75,2.04,120,24,!0),s=t.attributes.position;for(let o=0;o<s.count;o++){const n=s.getX(o),a=s.getY(o),i=s.getZ(o),r=Math.hypot(n,i);if(r<.001)continue;const p=Math.atan2(i,n),h=Xo((a+2.04*.5)/2.04),d=xs(0,.085,h)*(1-xs(.915,1,h)),c=.018*Math.sin(h*Math.PI),l=Math.abs(Math.sin(p*12)),u=.056*Math.pow(Math.max(l,1e-6),.85)*d,f=(r+c-u)/r;s.setX(o,n*f),s.setZ(o,i*f)}return s.needsUpdate=!0,t.computeVertexNormals(),t}function Fa(e){if(e){const r=[[0,0],[1.3,0],[1.34,.018],[1.34,.052],[1.29,.066],[1.24,.066],[1.24,.133],[1.18,.147],[1.08,.147],[1.08,.217],[1,.2345],[.92,.2345],[.92,.294],[.86,.3115],[0,.3115]].map(([h,d])=>new A(h,1.4865-d)).reverse(),p=new no(r,48);return p.computeVertexNormals(),p}const s=[[0,0],[1.38,0],[1.38,.075],[1.32,.095],[1.24,.095],[1.24,.19],[1.18,.21],[1.08,.21],[1.08,.31],[1,.335],[.92,.335],[.92,.42],[.86,.445],[0,.445]].map(([n,a])=>new A(n,-1.62+a)),o=new no(s,48);return o.computeVertexNormals(),o}function El(){const e=(n,a)=>{const i=new Ho(n,.018,12,96);i.rotateX(Math.PI*.5);const r=i.attributes.position,p=new Float32Array(r.count*3),h=new I;for(let d=0;d<r.count;d++){const c=Math.hypot(r.getX(d),r.getZ(d)),l=r.getY(d),u=Xo((c-(n-.018))/.036),m=1-Xo(Math.abs(l)/.018),f=Xo(u*.55+m*.45);h.copy(Al).lerp(xl,f),p[d*3]=h.r,p[d*3+1]=h.g,p[d*3+2]=h.b}return i.setAttribute("color",new Qe(p,3)),i.translate(0,a,0),i},t=e(.785,1.06),s=e(.805,-1.06),o=so([t,s],!1);return t.dispose(),s.dispose(),o.computeBoundingBox(),o.computeBoundingSphere(),o}function Rl(e){const t=new Ne;t.name="gallery-column-assembly",t.visible=!0;const s=[],o=[],n=he=>(s.push(he),he),a=he=>(o.push(he),he),i=Do({mode:ss.modeB,span:2.65,noiseScale:.95,edgeWidth:.04,direction:-1}),r=new Ne;r.name="gallery-column-core",t.add(r);const p=a(be(new J({color:1381414,metalness:.82,roughness:.25,normalMap:e.brushedNormal,normalScale:new A(.42,.42),roughnessMap:e.brushedRoughness,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),h=a(be(new J({color:7038863,emissive:3683930,emissiveIntensity:Hn,metalness:.82,roughness:.24,normalMap:e.brushedNormal,normalScale:new A(.3,.3),envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),d=a(be(new J({color:7038863,emissive:3683930,emissiveIntensity:Hn,metalness:.82,roughness:.24,normalMap:e.brushedNormal,normalScale:new A(.3,.3),envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),c=a(be(new J({color:11973329,emissive:5196659,emissiveIntensity:Na,metalness:.88,roughness:.18,normalMap:e.brushedNormal,normalScale:new A(.22,.22),envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),l=a(be(new J({color:16777215,vertexColors:!0,emissive:10192885,emissiveIntensity:Ra,metalness:.08,roughness:.22,envMapIntensity:.9,transparent:!1,opacity:1,depthWrite:!0}),i)),u=a(be(new J({color:1578028,emissive:7231183,emissiveIntensity:ka,roughness:.09,metalness:.18,envMapIntensity:1.35,transparent:!0,opacity:.36,depthWrite:!1}),i)),m=a(be(new J({color:10192885,emissive:7231183,emissiveIntensity:Ba,roughness:.2,metalness:.1,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),f=Il(),y=Fa(!1),M=Fa(!0),w=n(so([f,y,M],!1));f.dispose(),y.dispose(),M.dispose(),w.computeBoundingBox(),w.computeBoundingSphere();const g=new F(w,p);g.name="column-fluted-obsidian",r.add(g);const v=n(El()),b=new F(v,l);b.name="column-lighting-coves",r.add(b);const S=new Ho(1.242,.013,8,48);S.rotateX(Math.PI*.5);const P=new Ho(.925,.012,8,48);P.rotateX(Math.PI*.5);const T=[S.clone().translate(0,-1.43,0),P.clone().translate(0,-1.2,0),P.clone().translate(0,1.192,0),S.clone().translate(0,1.353,0)];S.dispose(),P.dispose();const x=n(so(T,!1));for(const he of T)he.dispose();x.computeBoundingBox(),x.computeBoundingSphere();const E=new F(x,d);E.name="column-trim-rings",r.add(E);const N=n(new Ho(1.322,.0085,8,48));N.rotateX(Math.PI*.5),N.translate(0,1.477,0),N.computeBoundingBox(),N.computeBoundingSphere();const _=new F(N,c);_.name="column-top-chamfer-ring",r.add(_);const R=n(new Ot(.84,.86,2.38,48,1,!0)),Y=new F(R,u);Y.name="column-smoked-glass-core",r.add(Y);const G=n(new Ot(.18,.18,2.48,24,1)),ee=new F(G,m);ee.name="column-amethyst-light-rod",r.add(ee);const q=new Ne;q.name="gallery-panels-group",t.add(q);const ve=n(new ao(_o,Ao,14,1));ve.translate(0,0,.008),Is(ve,Xt);const W=n(new Tt(_o+.04,Ao+.04,.036,14,1,1));W.translate(0,0,-.015),Is(W,Xt);const Ce=cn(_o+.088,.038,.064,.008,Ao*.5+.019,-.01,Xt),ce=cn(_o+.088,.038,.064,.008,-.929,-.01,Xt),ge=hn(.038,Ao,.064,.008,-.615,-.01,Xt),j=hn(.038,Ao,.064,.008,_o*.5+.025,-.01,Xt),B=n(so([Ce,ce,ge,j],!1));Ce.dispose(),ce.dispose(),ge.dispose(),j.dispose(),B.computeBoundingBox(),B.computeBoundingSphere();const K=cn(_o+.022,.012,.024,.004,Ao*.5+.004,.008,Xt),we=cn(_o+.022,.012,.024,.004,-.914,.008,Xt),Q=hn(.012,Ao-.004,.024,.004,-.595,.008,Xt),D=hn(.012,Ao-.004,.024,.004,_o*.5+.005,.008,Xt),pe=n(so([K,we,Q,D],!1));K.dispose(),we.dispose(),Q.dispose(),D.dispose(),pe.computeBoundingBox(),pe.computeBoundingSphere();const $=_a(Ao*.5+.034,-.014,Xt),ae=_a(-.9440000000000001,-.014,Xt),V=n(so([$,ae],!1));$.dispose(),ae.dispose(),V.computeBoundingBox(),V.computeBoundingSphere();const X=new Tt(_o-.06,.008,.012,14,1,1);X.translate(0,0,.014),Is(X,Xt);const te=Ao*.5-.002,se=X.clone().translate(0,te,0),Te=X.clone().translate(0,-te,0);X.dispose();const ue=n(so([se,Te],!1));se.dispose(),Te.dispose(),ue.computeBoundingBox(),ue.computeBoundingSphere();const Ie=a(be(new J({color:921375,emissive:1578028,emissiveIntensity:.24,roughness:.12,metalness:.2,envMapIntensity:1.3,transparent:!1,opacity:1,depthWrite:!0}),i)),Ke=a(be(new J({color:2499899,metalness:.88,roughness:.28,normalMap:e.brushedNormal,normalScale:new A(.35,.35),roughnessMap:e.brushedRoughness,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),nt=a(be(new J({color:12104916,metalness:.92,roughness:.18,normalMap:e.brushedNormal,normalScale:new A(.24,.24),roughnessMap:e.brushedRoughness,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),Me=new lt(B,Ke,ln.length);Me.name="gallery-panel-frames",Me.userData={morphSampleWeight:2},Me.instanceMatrix.setUsage(Qt),Me.frustumCulled=!1,q.add(Me);const oe=new lt(pe,nt,ln.length);oe.name="gallery-panel-inner-trim",oe.userData={morphSampleWeight:2},oe.instanceMatrix.setUsage(Qt),oe.frustumCulled=!1,q.add(oe);const Ae=new lt(V,h,ln.length);Ae.name="gallery-panel-clasps",Ae.instanceMatrix.setUsage(Qt),Ae.frustumCulled=!1,q.add(Ae);const _e=ln.map((he,Ue)=>{const H=new Ne;H.name=`gallery-monolith-${he}`,q.add(H);const xe=e.panelTextures[he]??null,Je=a(be(new Io({map:xe,emissiveMap:xe,emissive:new I(16777215),emissiveIntensity:Ia,roughness:.24,metalness:.06,clearcoat:.88,clearcoatRoughness:.14,envMapIntensity:.85,transparent:!1,opacity:1,depthWrite:!0}),i)),Ve=a(be(new J({color:10328757,emissive:7231183,emissiveIntensity:Ea,metalness:.85,roughness:.22,envMapIntensity:1,transparent:!1,opacity:1,depthWrite:!0}),i)),He=new F(ve,Je);He.name=`gallery-panel-${he}`,He.userData={projectId:he,panelIndex:Ue,morphSampleWeight:2},H.add(He);const At=new F(W,Ie);At.name=`gallery-backing-${he}`,H.add(At);const De=new F(ue,Ve);De.name=`gallery-fillets-${he}`,H.add(De);const O=(Ue-2.5)*(Math.PI/3);return{root:H,frontMesh:He,frontMat:Je,accentMat:Ve,cylAngle:O,hoverAmount:0}}),Ze=_e.map(he=>he.frontMesh);let de=-1,Ee=0,je=null;function Oe(){return Ze}function at(he){de=he}function ne(he,Ue,H,xe){if(he<hl||he>ul){t.visible=!1,je=Ue;return}t.visible=!0;const Je=je===null?.016:Math.min(Math.max(Ue-je,.001),.05);je=Ue;const Ve=Cl(pl,dl,he),He=xs(xa,Ca,he),At=xs(ml,fl,he)*(1-xs(vl,gl,he)),De=Gt(-Math.PI*1.1,0,Ve),O=Gt(-2.2,0,Ve),me=xe?.72:1,ye=xe?.55:.22;if(i.uMorphSpan.value=xe?2.85:2.65,he<Ps.pStart){const Le=Math.max(ss.pEnd-ss.pStart,1e-6),Pe=Xo((he-ss.pStart)/Le),{assembleB:Ge}=io(Pe);i.uMorphAmount.value=1-Ge,i.uMorphMode.value=ss.modeB,i.uMorphDirection.value=-1,i.uMorphCenter.value.set(0,Gt(O,ye,Ve),0)}else{const Le=Math.max(Ps.pEnd-Ps.pStart,1e-6),Pe=Xo((he-Ps.pStart)/Le),{dissolveA:Ge}=io(Pe);i.uMorphAmount.value=Ge,i.uMorphMode.value=Ps.modeA,i.uMorphDirection.value=1,i.uMorphCenter.value.set(0,ye,0)}const Fe=Gt(1,Pl,He),re=me*Gt(1,.86,He);r.visible=!0,r.position.set(0,O,Gt(0,-2.85,He)),r.rotation.y=De+Ue*.08*(1-He*.55),r.scale.set(re,re,re),d.emissiveIntensity=Hn*Fe,c.emissiveIntensity=Na*Fe,l.emissiveIntensity=(Ra+.06*Math.sin(Ue*1.65))*Fe,u.emissiveIntensity=(ka+.04*Math.sin(Ue*1.8))*Fe,m.emissiveIntensity=(Ba+.05*Math.sin(Ue*2.1))*Fe;const tt=1-Math.exp(-10*Je),pt=de>=0&&de<_e.length?1:0;Ee=Gt(Ee,pt,tt);for(let Le=0;Le<_e.length;Le++){const Pe=_e[Le],Ge=Le===de?1:0;Pe.hoverAmount=Gt(Pe.hoverAmount,Ge,tt);const Dt=.004*Math.abs(Le-2.5),dt=xs(xa+Dt,Ca+Dt,he),xt=Pe.cylAngle+De,rt=Ml*me,yt=rt*Math.sin(xt),Ut=O,Jt=rt*Math.cos(xt),wt=xt;let Bt,fe,mt,k,ie;if(xe)Bt=(Le%3-1)*1.13,fe=Le<3?1.72:.02,mt=0,k=0,ie=.9;else{const Wt=(Le-2.5)/2.5;Bt=Wt*2.72,fe=.58,mt=Wt*Wt*.36-.22,k=-Wt*.24,ie=.84}const Be=Math.sin(dt*Math.PI),We=Be*(xe?.32:.62),le=Be*(xe?.14:.22);let Xe=Gt(yt,Bt,dt),ft=Gt(Ut,fe,dt)+le,Vt=Gt(Jt,mt,dt)+We;const ct=Gt(wt,k,dt);ft+=Math.sin(Ue*.95+Le*.85)*.018*dt;const Ct=Pe.hoverAmount*At,et=Sl*Ct;Xe+=Math.sin(ct)*et,Vt+=Math.cos(ct)*et;const lo=ct*(1-Tl*Ct),co=Gt(me,ie,dt);Pe.root.position.set(Xe,ft,Vt),Pe.root.rotation.set(0,lo,0),Pe.root.scale.set(co,co,co),Pe.root.updateMatrix(),Me.setMatrixAt(Le,Pe.root.matrix),oe.setMatrixAt(Le,Pe.root.matrix),Ae.setMatrixAt(Le,Pe.root.matrix);const ho=Math.max(0,Ee-Pe.hoverAmount)*At,uo=1-wl*ho;Pe.frontMat.emissiveIntensity=Gt(Ia*uo,yl,Ct),Pe.accentMat.emissiveIntensity=Gt(Ea*uo,bl,Ct)}Me.instanceMatrix.needsUpdate=!0,oe.instanceMatrix.needsUpdate=!0,Ae.instanceMatrix.needsUpdate=!0;const st=ds(he),Nt=(H.active?1:.45)*st;t.rotation.y=H.smoothX*.052*Nt,t.rotation.x=-H.smoothY*.03*Nt}function Mt(){Me.dispose(),oe.dispose(),Ae.dispose();for(const he of s)he.dispose();for(const he of o)he.dispose()}return{group:t,update:ne,dispose:Mt,getInteractiveMeshes:Oe,setHoveredIndex:at}}const Nl=`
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
`,kl=`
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
`,vo=8,Fs=96,yo=1.04,Xn=3.5*yo,ns=ht[5],Bl=Math.max(ns.pEnd-ns.pStart,1e-6),Da=[-3.5*yo,-2.5*yo,-1.5*yo,-.5*yo,.5*yo,1.5*yo,2.5*yo,3.5*yo],Yn=[{place:"Accelerator",name:"Innovation Labs",height:.68},{place:"Paper",name:"IEEE ICASC",height:.82},{place:"Third",name:"START Hack",height:1},{place:"First",name:"HRT Trading",height:1.24},{place:"Second",name:"HRT Algo",height:1.12},{place:"Best project",name:"TU Sofia",height:.92},{place:"Finale",name:"TUM.ai EHL",height:.82},{place:"National",name:"FTC Robotics",height:.68}],_l=.95,Xs=384,aa=128;function Fl(e,t){const s=document.createElement("canvas");s.width=Xs,s.height=aa;const o=new qo(s);o.colorSpace=us;const n=new xr({map:o,transparent:!0,depthTest:!1,depthWrite:!1,fog:!1,sizeAttenuation:!1,opacity:0}),a=new Cr(n);return a.center.set(.5,0),a.renderOrder=20,a.userData.skipMorphSample=!0,a.userData.skipSurfaceSample=!0,{sprite:a,draw(i){const r=s.getContext("2d");r&&(r.clearRect(0,0,Xs,aa),r.textAlign="center",r.fillStyle="#ECEAF4",r.font="500 58px 'Cormorant Garamond', Georgia, serif",r.fillText(e,Xs/2,i?112:62),i||(r.fillStyle="#C4B5FD",r.font="500 34px 'JetBrains Mono', ui-monospace, Menlo, monospace",r.fillText(t,Xs/2,112)),o.needsUpdate=!0)},dispose(){o.dispose(),n.dispose()}}}function La(e){return e>=1?1:1-Math.pow(2,-10*e)}function Dl(){const t=new Pt;t.moveTo(-5.65,-.058),t.lineTo(-4.15,.012),t.lineTo(-1.85,.052),t.lineTo(0,.072),t.lineTo(1.85,.052),t.lineTo(4.15,.012),t.lineTo(5.65,-.058),t.lineTo(5.25,-.155),t.lineTo(2.4,-.21),t.lineTo(0,-.24),t.lineTo(-2.4,-.21),t.lineTo(-5.25,-.155),t.closePath();const s=new qe(t,{depth:1.16,bevelEnabled:!0,bevelThickness:.065,bevelSize:.055,bevelOffset:0,bevelSegments:2,curveSegments:12});s.translate(0,0,-.58);const o=s.getAttribute("uv");if(o){for(let n=0;n<o.count;n++)o.setXY(n,o.getX(n)*.24,o.getY(n)*.24);o.needsUpdate=!0}return s.computeVertexNormals(),s}function Ll(){const e=new Pt;e.moveTo(-.134,0),e.lineTo(-.11,.98),e.lineTo(.112,.78),e.lineTo(.134,0),e.closePath();const t=new qe(e,{depth:.2,bevelEnabled:!0,bevelThickness:.022,bevelSize:.018,bevelOffset:0,bevelSegments:2});t.translate(0,0,-.1),t.rotateY(-Math.PI/2);const s=t.getAttribute("position");for(let o=0;o<s.count;o++){const n=s.getX(o),a=s.getY(o)+.016,i=s.getZ(o),r=Se((i+.15)/.3),p=Se(a),h=(1-r*.2)*(1-p*.16);s.setXYZ(o,n*h,a,i)}return s.needsUpdate=!0,t.computeVertexNormals(),t}function Gl(){const e=new Ot(.0095,.011,.74,8,2,!1);e.scale(1,1,.65);const t=e.getAttribute("position");for(let s=0;s<t.count;s++){const o=t.getY(s)+.4,n=Se((o-.03)/.74),a=Sn.lerp(.152,.131,n);t.setY(s,o),t.setZ(s,t.getZ(s)+a)}return t.needsUpdate=!0,e.computeVertexNormals(),e}function zl(){const e=new Cn(.05,0);return e.scale(.62,1.48,.62),e.computeVertexNormals(),e}function Wl(e){const t=new Ne;t.name="HorizonAssembly",t.visible=!0;const s=new Ne;t.add(s);const o=Do({mode:ns.modeB,span:3.6,noiseScale:.95,edgeWidth:.04,direction:-1}),n=Dl(),a=new J({color:new I(1447208),emissive:new I(591892),emissiveIntensity:.12,metalness:.88,roughness:.19,normalMap:e.brushedNormal,normalScale:new A(.18,.18),roughnessMap:e.brushedRoughness,envMapIntensity:1.55,opacity:1,depthWrite:!0});be(a,o,"horizon-v2");const i=new F(n,a);i.castShadow=!1,i.receiveShadow=!1,s.add(i);const r=new Tt(7.2,.045,.42),p=new J({color:new I("#17152c"),metalness:.86,roughness:.34,envMapIntensity:1.05,opacity:1,depthWrite:!0});be(p,o,"horizon-v2");const h=new F(r,p);h.position.set(0,-.24,-.02),s.add(h);const d=new ao(60,40);d.rotateX(-Math.PI/2);const c={uOpacity:{value:.96}},l=new ut({uniforms:c,vertexShader:`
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
    `,transparent:!0,depthWrite:!1}),u=new F(d,l);u.userData.skipMorphSample=!0,u.userData.skipSurfaceSample=!0,u.position.set(0,-.024,.45),u.receiveShadow=!1,s.add(u);const m={uTime:{value:0},uIntensity:{value:0},uTickStep:{value:yo*(3.25/Xn)},uUnfurl:{value:1},uDeepColor:{value:new I("#6E56CF")},uMidColor:{value:new I("#9B87F5")},uPearlColor:{value:new I("#ECEAF4")}},f=new ao(28,12);f.rotateX(-Math.PI/2);const y=new ut({uniforms:m,transparent:!0,depthWrite:!1,blending:jt,vertexShader:`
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
    `}),M=new F(f,y);M.userData.skipMorphSample=!0,M.userData.skipSurfaceSample=!0,M.position.set(0,-.015,.88),s.add(M);const w={uTime:{value:0},uIntensity:{value:0},uHaloColor:{value:new I("#6E56CF")},uMidColor:{value:new I("#9B87F5")},uCoreColor:{value:new I("#ECEAF4")}},g=new ao(24,4.2),v=new ut({uniforms:w,transparent:!0,depthWrite:!1,blending:jt,vertexShader:`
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
    `}),b=new F(g,v);b.userData.skipMorphSample=!0,b.userData.skipSurfaceSample=!0,b.position.set(0,.72,-1.75),s.add(b);const S=new cs([new z(-5.5,.025,.1),new z(-4.15,.084,.1),new z(-1.85,.124,.1),new z(0,.145,.1),new z(1.85,.124,.1),new z(4.15,.084,.1),new z(5.5,.025,.1)],!1,"catmullrom",.5),P=new $o(S,40,.017,8,!1),T={uIntensity:{value:0},uOpacity:{value:.42},uEdgeColor:{value:new I("#6E56CF")},uMidColor:{value:new I("#9B87F5")},uCoreColor:{value:new I("#C4B5FD")}},x=new ut({uniforms:T,transparent:!0,depthWrite:!1,blending:jt,vertexShader:`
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
    `}),E=new F(P,x);E.userData.skipMorphSample=!0,E.userData.skipSurfaceSample=!0,s.add(E);const N=new $o(S,40,.0075,8,!1),_=new J({color:new I(12891645),emissive:new I(9139445),emissiveIntensity:.78,metalness:.35,roughness:.14,opacity:1,depthWrite:!0});be(_,o,"horizon-v2");const R=new F(N,_);s.add(R);const Y=Ll(),G=new J({color:new I(3881060),emissive:new I(723224),emissiveIntensity:.14,metalness:.88,roughness:.18,normalMap:e.brushedNormal,normalScale:new A(.18,.18),envMapIntensity:1.65,opacity:1,depthWrite:!0});be(G,o,"horizon-v2");const ee=new lt(Y,G,vo);ee.instanceMatrix.setUsage(Qt),ee.castShadow=!1,ee.receiveShadow=!1,s.add(ee);const q=new Tt(.32,.055,.36),ve=new J({color:new I(2630982),metalness:.88,roughness:.26,envMapIntensity:1.5,opacity:1,depthWrite:!0});be(ve,o,"horizon-v2");const W=new lt(q,ve,vo);W.instanceMatrix.setUsage(Qt),s.add(W);const Ce=Gl(),ce=new J({color:new I(12891645),emissive:new I(10192885),emissiveIntensity:.62,metalness:.25,roughness:.22,opacity:1,depthWrite:!0});be(ce,o,"horizon-v2");const ge=new lt(Ce,ce,vo);ge.instanceMatrix.setUsage(Qt),s.add(ge);const j=zl(),B=new Io({color:new I("#C4B5FD"),emissive:new I("#9B87F5"),emissiveIntensity:.92,metalness:.14,roughness:.08,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.65,opacity:1,depthWrite:!0});be(B,o,"horizon-v2");const K=new lt(j,B,vo);K.instanceMatrix.setUsage(Qt),K.castShadow=!1,K.receiveShadow=!1,s.add(K);const we=new ao(.24,1);we.translate(0,.5,0),we.rotateY(Math.PI);const Q={uIntensity:{value:0},uColor:{value:new I("#8B74F5")}},D=new ut({uniforms:Q,transparent:!0,depthWrite:!1,blending:jt,vertexShader:`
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
    `}),pe=new lt(we,D,vo);pe.userData.skipMorphSample=!0,pe.userData.skipSurfaceSample=!0,pe.instanceMatrix.setUsage(Qt),s.add(pe);const $=new Vo,ae=new Vo,V=new Vo;V.rotation.order="YXZ";const X=new Float32Array(vo),te=new Float32Array(vo),se=new Float32Array(vo);let Te=-1,ue=null;const Ie=new Float32Array(Fs*3),Ke=new Float32Array(Fs),nt=new Float32Array(Fs),Me=new Float32Array(Fs*3),oe=[new I("#9B87F5"),new I("#C4B5FD"),new I("#9D9AB5")],Ae=H=>{const xe=Math.sin(H*12.9898+78.233)*43758.5453;return xe-Math.floor(xe)};for(let H=0;H<Fs;H++){const xe=Ae(H*3+1),Je=Ae(H*3+2),Ve=Ae(H*3+3);let He=(xe-.5)*11.6;const At=Je*2.2-.35,De=(Ve-.5)*3.4-.4;He<-1.8&&At>.9&&(He=Math.abs(He)),Ie[H*3]=He,Ie[H*3+1]=At,Ie[H*3+2]=De,Ke[H]=Ae(H+101)*Math.PI*2,nt[H]=.045+Ae(H+211)*.055;const O=oe[H%oe.length];Me[H*3]=O.r,Me[H*3+1]=O.g,Me[H*3+2]=O.b}const _e=new ro;_e.setAttribute("position",new Qe(Ie,3)),_e.setAttribute("color",new Qe(Me,3)),_e.setAttribute("aPhase",new Qe(Ke,1)),_e.setAttribute("aSpeed",new Qe(nt,1));const Ze=typeof window<"u"&&Number.isFinite(window.devicePixelRatio)?window.devicePixelRatio:1,de=Math.min(Math.max(Ze,1),2),Ee={uTime:{value:0},uOpacity:{value:0},uPointScale:{value:38*de},uParticleMap:{value:e.particle}},je=new ut({uniforms:Ee,transparent:!0,depthWrite:!1,blending:jt,vertexShader:`
      ${Nl}
      ${kl}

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
    `}),Oe=new bi(_e,je);Oe.userData.skipMorphSample=!0,Oe.userData.skipSurfaceSample=!0,t.add(Oe);const at=Yn.map(H=>Fl(H.place,H.name));let ne=!1;const Mt=H=>{ne=H;for(const xe of at)xe.draw(H)};for(const H of at)t.add(H.sprite);Mt(!1);let he=!1;document.fonts&&Promise.all([document.fonts.load("500 58px 'Cormorant Garamond'"),document.fonts.load("500 34px 'JetBrains Mono'")]).then(()=>{he||Mt(ne)});let Ue=-1;return{group:t,update(H,xe,Je,Ve){if(H<.86){t.visible=!1;return}t.visible=!0;const He=Se((H-ns.pStart)/Bl),{assembleB:At}=io(He),De=Ft(ns.pStart,.915,H),O=La(De),me=Ft(.915,1,H),ye=1-Ft(.985,1,H)*.12,Fe=Math.sin(Se((H-ns.pStart)/.052)*Math.PI),re=Ve?.66:1,tt=Ve?.41:1,pt=.94+.06*O;s.scale.setScalar(re*pt);const st=tt*Sn.lerp(.46,1,O);i.scale.set(st,1,1),h.scale.set(st,1,1),E.scale.set(st,1,1),R.scale.set(st,1,1);const Nt=Ve?.14:-.1-me*.04,Le=Ve?Sn.lerp(.5,.4,O):Sn.lerp(.32,.24,O)-me*.015,Pe=ds(H),Ge=.035*(1-me*.35)*Pe,Dt=Je.smoothX*Ge,dt=Le+Je.smoothY*(Ge*.55);s.position.set(0,Nt,0),s.rotation.set(dt,Dt,0),o.uMorphMode.value=ns.modeB,o.uMorphDirection.value=-1,o.uMorphAmount.value=1-At,o.uMorphCenter.value.set(0,Ve?.14:-.1,0),a.emissiveIntensity=.12*ye,G.emissiveIntensity=.14*ye,c.uOpacity.value=.96*De*ye,u.visible=c.uOpacity.value>.002;const xt=.94+Math.sin(xe*1.15)*.06,rt=De*xt*ye,yt=rt*.86,Ut=De*(.9+Math.sin(xe*.72)*.08)*ye+Fe*.26;T.uIntensity.value=rt+Fe*.58,T.uOpacity.value=.42*De*ye,E.visible=T.uOpacity.value>.002;const Jt=Ve?.5:Math.min(2.75,1.72*window.innerWidth/window.innerHeight)/Xn,wt=yo*Jt;m.uTime.value=xe,m.uIntensity.value=yt,m.uTickStep.value=wt,m.uUnfurl.value=st,M.visible=yt>.002,w.uTime.value=xe,w.uIntensity.value=Ut,b.visible=Ut>.002,Q.uIntensity.value=rt,pe.visible=rt>.002,_.emissiveIntensity=(.78*xt+Fe*.58)*ye,ce.emissiveIntensity=.62*xt*ye,B.emissiveIntensity=(.92*xt+Fe*.34)*ye;const Bt=.32,fe=Math.min(H,.94);if(Math.abs(fe-Te)>1e-5||Ve!==ue||Jt!==Ue){Ue=Jt,Te=fe,ue=Ve;for(let le=0;le<vo;le++){const Xe=Da[le]*Jt,Vt=Math.abs(Da[le])/Xn*.35,ct=Ft(.878+Vt*.016,.916+Vt*.012,H),Ct=La(ct),et=Yn[le].height*Math.max(.001,Ct);se[le]=Xe,X[le]=et,te[le]=Ct,$.position.set(Xe,0,-.02),$.rotation.set(0,Bt,0),$.scale.set(1,et,1),$.updateMatrix(),ee.setMatrixAt(le,$.matrix),ge.setMatrixAt(le,$.matrix),$.position.set(Xe,.018,-.02),$.rotation.set(0,Bt,0),$.scale.set(1,Math.max(.001,Ct),1),$.updateMatrix(),W.setMatrixAt(le,$.matrix),V.position.set(Xe,-.011,.56),V.rotation.set(Math.PI/2,Bt,0),V.scale.set(1,et*.9,1),V.updateMatrix(),pe.setMatrixAt(le,V.matrix)}ee.instanceMatrix.needsUpdate=!0,W.instanceMatrix.needsUpdate=!0,ge.instanceMatrix.needsUpdate=!0,pe.instanceMatrix.needsUpdate=!0}for(let le=0;le<vo;le++){const Xe=X[le]+.13+.04*Math.sin(xe*.85+le*.9),ft=Math.max(.001,te[le]);ae.position.set(se[le],Xe,-.02),ae.rotation.set(0,Bt+xe*.32+le*.42,0),ae.scale.setScalar(ft),ae.updateMatrix(),K.setMatrixAt(le,ae.matrix)}K.instanceMatrix.needsUpdate=!0;const mt=window.innerHeight<=500,k=Ve||mt;k!==ne&&Mt(k);const ie=Ft(.914,.934,H),Be=(k?34:46)*(k?.89:.768)/window.innerHeight;s.updateMatrix();for(let le=0;le<vo;le++){const{sprite:Xe}=at[le];Xe.visible=ie>.01&&!(Ve&&mt)&&(!k||Yn[le].height>_l),Xe.visible&&(Xe.position.set(se[le],X[le]+(mt?.16:.27),-.02).applyMatrix4(s.matrix),Xe.scale.set(Be*Xs/aa,Be,1),Xe.material.opacity=ie)}const We=De*.34*ye;Ee.uTime.value=xe,Ee.uOpacity.value=We,Oe.visible=We>.002,Oe.position.x=Je.smoothX*.18*Pe,Oe.position.y=Je.smoothY*.08*Pe},dispose(){he=!0;for(const H of at)H.dispose();n.dispose(),a.dispose(),r.dispose(),p.dispose(),d.dispose(),l.dispose(),f.dispose(),y.dispose(),g.dispose(),v.dispose(),P.dispose(),x.dispose(),N.dispose(),_.dispose(),Y.dispose(),G.dispose(),q.dispose(),ve.dispose(),Ce.dispose(),ce.dispose(),j.dispose(),B.dispose(),we.dispose(),D.dispose(),_e.dispose(),je.dispose()}}}const to=18,Ga=12,za=24,Nn=[-.76,0,.76],kn=.035,Ol=.036,Tn=.28,Wa=.065,ra=.46,Lr=.14,Ul=.085,Vl=ra*.5+Lr,Hl=3.8,Xl="monolith-glass-diffraction-v1",ia=[[.03,-1.78],[.34,-1.78],[.54,-1.56],[.54,-.96],[.46,-.82],[.46,-.46],[.56,-.32],[.56,.34],[.46,.48],[.46,.84],[.54,.98],[.54,1.54],[.24,1.78],[.03,1.78]],Bn=[[.03,1.78],[.03,.88],[.18,.72],[.18,-.72],[.03,-.88],[.03,-1.78]];function ua(e,t){const s=so(e,!1);for(const o of e)o.dispose();if(!s)throw new Error(`MonolithAssembly: failed to merge ${t}`);return s}function Gr(e,t){const s=Math.abs(e);let o=0;s<=Tn?o=Wa*Se((s-.03)/(Tn-.03)):o=Wa*Se((.56-s)/(.56-Tn));let n=0;for(let a=0;a<Nn.length;a++){const i=Math.abs(t-Nn[a]);if(i<kn){const r=1-i/kn;r>n&&(n=r)}}return o-n*Ol}function un(e,t,s){const o=e.attributes.position,n=e.attributes.uv,a=Math.floor(o.count/3),i=[],r=[],p=!!n,h=1e-6,d=(l,u,m,f,y)=>{i.push(l,u,m),p&&r.push(f,y)};for(let l=0;l<a;l++){const u=l*3,m=u+1,f=u+2,y=[[o.getX(u),o.getY(u),o.getZ(u),p?n.getX(u):0,p?n.getY(u):0,(t===0?o.getX(u):o.getY(u))-s],[o.getX(m),o.getY(m),o.getZ(m),p?n.getX(m):0,p?n.getY(m):0,(t===0?o.getX(m):o.getY(m))-s],[o.getX(f),o.getY(f),o.getZ(f),p?n.getX(f):0,p?n.getY(f):0,(t===0?o.getX(f):o.getY(f))-s]],M=[],w=[];for(let W=0;W<3;W++)y[W][5]>=h?M.push(W):y[W][5]<=-h&&w.push(W);if(M.length===0||w.length===0){for(let W=0;W<3;W++)d(y[W][0],y[W][1],y[W][2],y[W][3],y[W][4]);continue}let g=-1;if(M.length===1&&w.length===2?g=M[0]:w.length===1&&M.length===2&&(g=w[0]),g===-1){const W=M[0]!==0&&w[0]!==0?0:M[0]!==1&&w[0]!==1?1:2,Ce=(W+1)%3,ce=(W+2)%3,ge=y[W],j=y[Ce],B=y[ce],K=j[5]/(j[5]-B[5]),we=j[0]+(B[0]-j[0])*K,Q=j[1]+(B[1]-j[1])*K,D=j[2]+(B[2]-j[2])*K,pe=j[3]+(B[3]-j[3])*K,$=j[4]+(B[4]-j[4])*K;d(ge[0],ge[1],ge[2],ge[3],ge[4]),d(j[0],j[1],j[2],j[3],j[4]),d(we,Q,D,pe,$),d(ge[0],ge[1],ge[2],ge[3],ge[4]),d(we,Q,D,pe,$),d(B[0],B[1],B[2],B[3],B[4]);continue}const v=y[g],b=y[(g+1)%3],S=y[(g+2)%3],P=v[5]/(v[5]-b[5]),T=v[5]/(v[5]-S[5]),x=v[0]+(b[0]-v[0])*P,E=v[1]+(b[1]-v[1])*P,N=v[2]+(b[2]-v[2])*P,_=v[3]+(b[3]-v[3])*P,R=v[4]+(b[4]-v[4])*P,Y=v[0]+(S[0]-v[0])*T,G=v[1]+(S[1]-v[1])*T,ee=v[2]+(S[2]-v[2])*T,q=v[3]+(S[3]-v[3])*T,ve=v[4]+(S[4]-v[4])*T;d(v[0],v[1],v[2],v[3],v[4]),d(x,E,N,_,R),d(Y,G,ee,q,ve),d(x,E,N,_,R),d(b[0],b[1],b[2],b[3],b[4]),d(S[0],S[1],S[2],S[3],S[4]),d(x,E,N,_,R),d(S[0],S[1],S[2],S[3],S[4]),d(Y,G,ee,q,ve)}const c=new ro;return c.setAttribute("position",new ls(i,3)),p&&c.setAttribute("uv",new ls(r,2)),e.dispose(),c}function Yl(e,t=.91){const s=e.attributes.position,o=s.count,n=Math.floor(o/3),a=new Float32Array(n*3),i=new Float32Array(n),r=new Map;for(let h=0;h<n;h++){const d=h*3,c=d+1,l=d+2,u=s.getX(d),m=s.getY(d),f=s.getZ(d),y=s.getX(c)-u,M=s.getY(c)-m,w=s.getZ(c)-f,g=s.getX(l)-u,v=s.getY(l)-m,b=s.getZ(l)-f,S=M*b-w*v,P=w*g-y*b,T=y*v-M*g,x=Math.hypot(S,P,T),E=h*3;x>1e-8?(a[E]=S/x,a[E+1]=P/x,a[E+2]=T/x,i[h]=x):(a[E]=0,a[E+1]=0,a[E+2]=1,i[h]=0);for(let N=0;N<3;N++){const _=d+N,R=`${Math.round(s.getX(_)*1e3)},${Math.round(s.getY(_)*1e3)},${Math.round(s.getZ(_)*1e3)}`;let Y=r.get(R);Y||(Y=[],r.set(R,Y)),Y.push(h)}}const p=new Float32Array(o*3);for(let h=0;h<n;h++){const d=h*3,c=a[d],l=a[d+1],u=a[d+2];for(let m=0;m<3;m++){const f=h*3+m,y=`${Math.round(s.getX(f)*1e3)},${Math.round(s.getY(f)*1e3)},${Math.round(s.getZ(f)*1e3)}`,M=r.get(y);let w=0,g=0,v=0;if(M)for(let P=0;P<M.length;P++){const T=M[P],x=T*3,E=a[x],N=a[x+1],_=a[x+2];if(c*E+l*N+u*_>=t){const R=i[T];w+=E*R,g+=N*R,v+=_*R}}const b=Math.hypot(w,g,v),S=f*3;b>1e-8?(p[S]=w/b,p[S+1]=g/b,p[S+2]=v/b):(p[S]=c,p[S+1]=l,p[S+2]=u)}}e.setAttribute("normal",new Qe(p,3))}function pa(e,t=.45){const s=e.attributes.position,o=e.attributes.normal;if(!s||!o)return;let n=e.attributes.uv;(!n||n.count!==s.count)&&(n=new Qe(new Float32Array(s.count*2),2),e.setAttribute("uv",n));for(let a=0;a<s.count;a++){const i=s.getX(a),r=s.getY(a),p=s.getZ(a),h=o.getX(a),d=o.getZ(a),c=(Math.abs(h)>Math.abs(d)?p:i)*t,l=r*t;n.setXY(a,c,l)}n.needsUpdate=!0}function ql(e){const t=[...ia,...Bn.slice(1,Bn.length-1)],s=e===1?t:t.slice().reverse().map(([n,a])=>[-n,a]),o=new Pt;o.moveTo(s[0][0],s[0][1]);for(let n=1;n<s.length;n++)o.lineTo(s[n][0],s[n][1]);return o.closePath(),o}function Oa(e){const t=ql(e),s=new qe(t,{depth:ra,bevelEnabled:!0,bevelThickness:Lr,bevelSize:Ul,bevelSegments:3,curveSegments:8});s.translate(0,0,-ra*.5),s.computeBoundingBox();let o=1;if(s.boundingBox){const i=s.boundingBox.max.y-s.boundingBox.min.y;i>0&&(o=Hl/i,s.scale(1,o,1))}let n=s;n=un(n,0,e*Tn);for(let i=0;i<Nn.length;i++){const r=Nn[i];n=un(n,1,r-kn),n=un(n,1,r),n=un(n,1,r+kn)}const a=n.attributes.position;for(let i=0;i<a.count;i++){const r=a.getX(i),p=a.getY(i),h=a.getZ(i),d=ke(.18,.3,Math.abs(h));if(d>0){const c=h>=0?1:-1,l=Gr(r,p)*d;a.setZ(i,h+c*l)}}return a.needsUpdate=!0,Yl(n,.91),pa(n,.45),n.computeBoundingSphere(),{geometry:n,scaleY:o}}function pn(e,t,s,o,n,a,i,r){const p=e.map(([l,u])=>[(l+n)*t,u*s]),h=[],d=.022;for(let l=0;l<p.length;l++){const u=p[l];if(l>0&&l<p.length-1){const m=p[l-1],f=p[l+1],y=Math.hypot(u[0]-m[0],u[1]-m[1]),M=Math.hypot(f[0]-u[0],f[1]-u[1]),w=Math.min(d,y*.28),g=Math.min(d,M*.28);y>1e-4&&h.push([u[0]-(u[0]-m[0])/y*w,u[1]-(u[1]-m[1])/y*w]),M>1e-4&&h.push([u[0]+(f[0]-u[0])/M*g,u[1]+(f[1]-u[1])/M*g])}else h.push(u)}const c=[];for(const l of[1,-1]){const u=h.map(([f,y])=>{const M=l*(Vl+a+Gr(f,y));return new z(f,y,M)}),m=new cs(u,!1,"centripetal",.08);c.push(new $o(m,i,o,r,!1))}return ua(c,"shell contour tube")}function $l(){const t=new Pt;for(let n=0;n<6;n++){const a=n/6*Math.PI*2+Math.PI/6,i=Math.cos(a)*.36,r=Math.sin(a)*.36;n===0?t.moveTo(i,r):t.lineTo(i,r)}t.closePath();const s=new qe(t,{depth:2.32,bevelEnabled:!0,bevelThickness:.14,bevelSize:.065,bevelSegments:3,curveSegments:1});s.translate(0,0,-1.16),s.rotateX(Math.PI/2);const o=s;return o.computeVertexNormals(),o.computeBoundingSphere(),o}function Zl(){const e=[];for(let o=0;o<Ga;o++){const n=o/Ga*Math.PI*2,a=new Tt(.01,2.1,.085);a.translate(0,0,.145),a.rotateY(n),e.push(a)}const s=ua(e,"diffraction ribs");return s.computeBoundingSphere(),s}function Ua(e,t,s,o){const n=e+(t-e)*.55,a=Math.min(.025,s*.32),i=[new A(e+a,-s),new A(n,-s),new A(n,-s*.62),new A(t-a,-s*.62),new A(t,-s*.62+a)],r=t+.014,p=.008;o?i.push(new A(t,-s*.24),new A(t-.032,-s*.15),new A(t-.032,s*.15),new A(t,s*.24)):i.push(new A(t,-s*.22),new A(r,-s*.22+p),new A(r,s*.22-p),new A(t,s*.22)),i.push(new A(t,s*.62-a),new A(t-a,s*.62),new A(n,s*.62),new A(n,s),new A(e+a,s),new A(e,s-a),new A(e,-s+a),new A(e+a,-s));const h=new no(i,56);return h.computeVertexNormals(),pa(h,.45),h}function jl(e){const t=[];for(let o=0;o<za;o++){const n=o%6===0,a=o/za*Math.PI*2,i=n?.068:.042,r=n?.014:.01,p=n?.028:.022,h=new Tt(r,i,p);h.translate(0,0,e-.012),h.rotateY(a),t.push(h)}const s=ua(t,"ringMid notches");return s.computeBoundingSphere(),s}function Ql(){const e=new Pt;e.moveTo(-.2,-.075),e.lineTo(.16,-.075),e.lineTo(.23,-.02),e.lineTo(.23,.02),e.lineTo(.16,.075),e.lineTo(-.2,.075),e.lineTo(-.24,.032),e.lineTo(-.24,-.032),e.closePath();const t=new qe(e,{depth:.022,bevelEnabled:!0,bevelThickness:.004,bevelSize:.008,bevelSegments:1,curveSegments:1});return t.translate(0,0,-.011),t.rotateX(Math.PI/2),t.computeVertexNormals(),pa(t,.65),t}function Kl(e,t,s){be(e,t,"glass");const o=e.onBeforeCompile;e.customProgramCacheKey=()=>Xl,e.onBeforeCompile=(n,a)=>{o.call(e,n,a),n.uniforms.uDiffTime=s,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
`)},e.needsUpdate=!0}function Jl(e){const t=new Ne;t.name="MonolithAssembly";const s=new Ne;s.name="MonolithPivot",t.add(s);const o=new Ne;o.name="MonolithSolids",s.add(o);const n=[],a=[],i=ht[0],r=Do({mode:i.modeA,span:2.6,noiseScale:.95,edgeWidth:.04,peelAmp:.14,swirlAmp:.09,peelBand:.18,direction:1}),p={value:0},h=Oa(1),d=Oa(-1);n.push(h.geometry,d.geometry);const c=new J({color:3749976,emissive:new I("#131126"),emissiveIntensity:.2,metalness:.8,roughness:.3,normalMap:e.brushedNormal,normalScale:new A(.2,.2),roughnessMap:e.brushedRoughness,envMapIntensity:1.55,transparent:!1,opacity:1,depthWrite:!0});a.push(c),be(c,r);const l=new F(h.geometry,c);l.name="MonolithShellRight";const u=new F(d.geometry,c);u.name="MonolithShellLeft",o.add(u,l);const m=pn(Bn,1,h.scaleY,.011,.004,-.006,72,8),f=pn(Bn,-1,d.scaleY,.011,.004,-.006,72,8);n.push(m,f);const y=new J({color:new I("#9B87F5"),emissive:new I("#9B87F5"),emissiveIntensity:.8,roughness:.18,metalness:.22,transparent:!1,opacity:1,depthWrite:!0});a.push(y),be(y,r);const M=new F(m,y);M.name="MonolithInnerWaveguideRight";const w=new F(f,y);w.name="MonolithInnerWaveguideLeft",l.add(M),u.add(w);const g=pn(ia,1,h.scaleY,.0075,.002,-.002,96,8),v=pn(ia,-1,d.scaleY,.0075,.002,-.002,96,8);n.push(g,v);const b=new J({color:new I("#B8B4D4"),metalness:.94,roughness:.18,envMapIntensity:1.65,transparent:!1,opacity:1,depthWrite:!0});a.push(b),be(b,r);const S=new F(g,b);S.name="MonolithChamferRibRight";const P=new F(v,b);P.name="MonolithChamferRibLeft",l.add(S),u.add(P);const T=$l();n.push(T);const x=new Io({color:5324704,emissive:new I("#2a1f58"),emissiveIntensity:.32,roughness:.1,metalness:.08,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:2,transparent:!0,opacity:.74,depthWrite:!1});a.push(x),Kl(x,r,p);const E=new F(T,x);E.name="OpticalGlassCore",E.renderOrder=2,o.add(E);const N=new Ot(.025,.025,2.75,16);n.push(N);const _=new J({color:new I("#9B87F5"),emissive:new I("#9B87F5"),emissiveIntensity:1,roughness:.15,metalness:.1,transparent:!1,opacity:1,depthWrite:!0});a.push(_),be(_,r);const R=new F(N,_);R.name="OpticalCoreFilament",R.renderOrder=1,E.add(R);const Y=Zl();n.push(Y);const G=new J({color:new I("#7C69DB"),emissive:new I("#6E56CF"),emissiveIntensity:.42,metalness:.86,roughness:.2,envMapIntensity:1.5,transparent:!1,opacity:1,depthWrite:!0});a.push(G),be(G,r);const ee=new F(Y,G);ee.name="OpticalDiffractionRibs",ee.renderOrder=1,E.add(ee);const q=Ua(.45,.62,.11,!1),ve=Ua(.49,.74,.15,!0),W=jl(.74);n.push(q,ve,W);const Ce=new J({color:new I("#2b2844"),metalness:.86,roughness:.26,normalMap:e.brushedNormal,normalScale:new A(.12,.12),roughnessMap:e.brushedRoughness,envMapIntensity:1.35,transparent:!1,opacity:1,depthWrite:!0});a.push(Ce),be(Ce,r);function ce(de,Ee,je){const Oe=new F(Ee,Ce);return Oe.name=de,Oe.position.y=je,o.add(Oe),Oe}const ge=ce("CalibrationRingTop",q,.76),j=ce("CalibrationRingMid",ve,0),B=ce("CalibrationRingBottom",q,-.76),K=new F(W,b);K.name="CalibrationRingMidNotches",j.add(K);const we=Ql();n.push(we);const Q=new Io({color:16777215,metalness:.85,roughness:.18,emissive:new I("#6E56CF"),emissiveIntensity:.08,clearcoat:1,clearcoatRoughness:.14,normalMap:e.brushedNormal,normalScale:new A(.08,.08),roughnessMap:e.brushedRoughness,envMapIntensity:1.65,transparent:!1,opacity:1,depthWrite:!0});a.push(Q),be(Q,r);const D=new lt(we,Q,to);D.name="SignalLamellae",D.instanceMatrix.setUsage(Qt),o.add(D);const pe=new Float32Array(to),$=new Float32Array(to),ae=new Float32Array(to),V=new Float32Array(to),X=new Float32Array(to),te=new Float32Array(to),se=new Float32Array(to),Te=new I("#2B2848"),ue=new I("#9B87F5");for(let de=0;de<to;de++){const Ee=de/(to-1)-.5,je=de/to*Math.PI*2+.35;pe[de]=Ee,$[de]=Math.cos(je),ae[de]=Math.sin(je),V[de]=Ee*1.64,X[de]=Ee*2.42,te[de]=-je+Math.PI*.5,se[de]=Ee*.32,D.setColorAt(de,de%2===1?ue:Te)}D.instanceColor&&(D.instanceColor.needsUpdate=!0);const Ie=new Vo,Ke=new z;let nt=Number.NaN,Me=Number.NaN,oe=Number.NaN,Ae=null;function _e(de,Ee,je,Oe){const at=Se(de);if(at>=.265){t.visible=!1;return}t.visible=!0;const ne=Ft(.085,.17,at);Oe?(t.position.set(0,.92+.14*ne,0),t.scale.setScalar(.72-.18*ne),Ae=!0):Ae!==!1&&(t.position.set(0,.06,0),t.scale.setScalar(.9),Ae=!1);const Mt=Se((at-i.pStart)/(i.pEnd-i.pStart)),he=io(Mt).dissolveA;r.uMorphAmount.value=he,r.uMorphMode.value=i.modeA,r.uMorphDirection.value=1,t.parent?(t.updateWorldMatrix(!0,!1),t.getWorldPosition(Ke)):Ke.copy(t.position),r.uMorphCenter.value.copy(Ke),p.value=Ee;const Ue=1-ke(.14,.2,at);s.position.y=Math.sin(Ee*.85)*.055*Ue;const H=ds(at),xe=(je.active?1:.35)*H,Je=1-.55*ne,Ve=je.smoothX*.22*xe*Je,He=je.smoothY*.14*xe*Je,O=(.24+.35*ke(0,.11,at))*(1-ne)+Math.PI*ne;s.rotation.y=O+Ve+Math.sin(Ee*.42)*.04*(1-ne)*Ue,s.rotation.x=He+Math.cos(Ee*.38)*.025*(1-ne)*Ue,y.emissiveIntensity=.8+.55*ne;const me=.015+1.265*ne,ye=-.18*ne;if(u.position.set(-me,0,ye),u.rotation.z=.08*ne,l.position.set(me,0,ye),l.rotation.z=-.08*ne,E.position.set(0,.06*ne,.22*ne),E.rotation.y=-.45*ne+Ee*.12,ge.position.y=.76+.58*ne,ge.scale.setScalar(1+.14*ne),ge.rotation.set(.22*ne,Ee*.18,-.14*ne),j.position.y=0,j.scale.setScalar(1+.2*ne),j.rotation.set(-.18*ne,-Ee*.14,.16*ne),B.position.y=-.76-.58*ne,B.scale.setScalar(1+.14*ne),B.rotation.set(.22*ne,Ee*.16,.14*ne),Math.abs(Ee-nt)>=1e-5||Math.abs(ne-Me)>=1e-5||Math.abs(Ue-oe)>=1e-5){const re=.78*ne,tt=1+.2*ne,pt=.014*(1-ne*.5)*Ue,st=Ee*1.4,Nt=Ee*.7,Le=.1*ne,Pe=.26*ne;for(let Ge=0;Ge<to;Ge++){const Dt=$[Ge],dt=ae[Ge],xt=V[Ge],rt=Math.sin(st+Ge*.45)*pt;Ie.position.set(Dt*re,xt+(X[Ge]-xt)*ne+rt,dt*re);const yt=se[Ge]+Math.sin(Nt+Ge*.25)*.04*Ue;Ie.rotation.set(.18+Le*Dt,yt+(te[Ge]-yt)*ne,Pe*dt),Ie.scale.set(tt,1,tt),Ie.updateMatrix(),D.setMatrixAt(Ge,Ie.matrix)}D.instanceMatrix.needsUpdate=!0,nt=Ee,Me=ne,oe=Ue}}function Ze(){for(const de of n)de.dispose();for(const de of a)de.dispose()}return{group:t,update:_e,dispose:Ze}}const Rt=1.75,vt=1.55,St=240,gt=210,Kt=St+1,Lo=Kt*(gt+1),$s=.78,Zs=-1.12;function zr(e){let t=e;return()=>{t=t+1831565813|0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function dn(e,t){let s=Math.imul(e,374761393)+Math.imul(t,668265263);return s=Math.imul(s^s>>>13,1274126177),((s^s>>>16)>>>0)/4294967296}function mn(e,t){const s=Math.floor(e),o=Math.floor(t);let n=e-s,a=t-o;n=n*n*n*(n*(n*6-15)+10),a=a*a*a*(a*(a*6-15)+10);const i=dn(s,o),r=dn(s+1,o),p=dn(s,o+1),h=dn(s+1,o+1);return(i+(r-i)*n+(p-i)*a+(i-r-p+h)*n*a)*2-1}function on(e,t){let s=e.slice(),o=new Float32Array(Lo);const n=1/(t*2+1);for(let a=0;a<2;a++)for(const[i,r,p,h]of[[gt+1,Kt,1,Kt],[Kt,gt+1,Kt,1]]){const d=r-1;for(let c=0;c<i;c++){const l=c*h;let u=0;for(let m=-t;m<=t;m++)u+=s[l+Math.min(d,Math.max(0,m))*p];for(let m=0;m<r;m++)o[l+m*p]=u*n,u+=s[l+Math.min(d,m+t+1)*p]-s[l+Math.max(0,m-t)*p]}[s,o]=[o,s]}return s}function e0(){const e=zr(20417),t=()=>(e()+e()+e()-1.5)*1.15,s=new Float32Array(Lo),o=3.2,n=(a,i,r,p)=>{const h=p*3,d=e()*Math.PI,c=Math.cos(d),l=Math.sin(d),u=1+e()*.55,m=e()*Math.PI*2,f=.1+e()*.16,y=2.3+e()*.5,M=Math.max(0,Math.ceil((a-h+Rt)/(2*Rt)*St)),w=Math.min(St,Math.floor((a+h+Rt)/(2*Rt)*St)),g=Math.max(0,Math.ceil((i-h+vt)/(2*vt)*gt)),v=Math.min(gt,Math.floor((i+h+vt)/(2*vt)*gt));for(let b=g;b<=v;b++){const S=b/gt*2*vt-vt-i;for(let P=M;P<=w;P++){const T=P/St*2*Rt-Rt-a,x=(T*c+S*l)/u,E=-T*l+S*c,N=Math.atan2(E,x),_=Math.sqrt(x*x+E*E)/p*(1+f*Math.sin(3*N+m)+f*.6*Math.sin(2*N-m));if(_>3)continue;const R=r*Math.max(0,Math.exp(-.62*Math.pow(_,y))-.02);R<=0||(s[b*Kt+P]+=Math.pow(R,o))}}};for(let a=0;a<74;a++){const i=e(),r=.31*(.5+Math.sin(i*Math.PI)*.8),p=Math.pow(e(),1.7);n(-1.12+i*1.95+t()*r*.7,-.02+i*.72+Math.sin(i*5)*.09+t()*r,.035+p*.165,.045+p*.062+e()*.02)}for(let a=0;a<17;a++){const i=Math.pow(e(),1.5);n(-.58+t()*.42,-1.02+t()*.17,.03+i*.12,.05+i*.06)}for(let a=0;a<30;a++)n((e()*2-1)*1.55,(e()*2-1)*1.35,.015+e()*e()*.07,.035+e()*.03);for(let a=0;a<Lo;a++)s[a]=Math.pow(s[a],1/o);return on(s,2)}function t0(e){const t=on(e,3),s=on(e,9),o=new Float32Array(Lo);for(let n=0;n<Lo;n++){const a=Math.max(0,t[n]-e[n])*26+Math.max(0,s[n]-e[n])*11;o[n]=1/(1+a)}return o}function Wr(e){for(;;){const t=e.next();if(t.done)return t.value}}const o0=()=>Wr(Or());function*Or(){const e=e0();yield;const t=on(e,5),s=on(e,11),o=Array.from({length:7},()=>new Float32Array(Lo));for(let a=0;a<=gt;a++){a%8===0&&(yield);const i=a/gt*2*vt-vt;for(let r=0;r<=St;r++){const p=r/St*2*Rt-Rt,h=a*Kt+r,d=p/Rt,c=i/vt,l=mn(p*.9+3.1,i*.9+7.7),u=mn(p*2.1+11.3,i*2.3+1.9),m=mn(p*5.2+5.9,i*6.1+4.2),f=mn(p*13+1.3,i*15+9.4),y=-.2+.1*d*d+.07*c*c+.05*d*Math.max(0,d)*(1-c)+.02*l+.006*u,M=p-.16,w=i+.32,g=M*M+w*w,v=Math.exp(-g/.072),b=Math.exp(-g/.34),S=Math.exp(-Math.pow(Math.sqrt(g)-.62,2)/.09),P=y+.052+.002*f+e[h],T=y+.052+.158+.03*b+.42*t[h]+.006*m+.0025*f,x=P+.05,E=T-x,N=.5*(T+x+Math.sqrt(E*E+9e-4)),R=y+.21+.108*(1-.72*v)+.03*b+.2*s[h]+.008*u+.003*m-N-.03,Y=N+.03+.5*(R+Math.sqrt(R*R+6e-4)),G=Y+.185*(1-.6*b*.35-.8*v)+.03*S+.012*u-.1*s[h],ee=G+(.052+.018*d)*(1-.88*v)+.014*l*(1-v)+.002*m;o[5][h]=y,o[4][h]=P,o[3][h]=N,o[2][h]=Y,o[1][h]=G,o[0][h]=Math.max(ee,G+.008),o[6][h]=y-.36-.05*u-.018*m-.03*l}}const n=[];for(const a of o.slice(0,6))yield,n.push(t0(a));return{surfaces:o,drusen:e,occlusion:n}}const Pn=64,s0=()=>Wr(Ur());function*Ur(){const e=Pn,t=zr(77),s=new Uint8Array(e*e*e*4),o=new Float32Array(e*e*e);for(let v=0;v<o.length;v++)o[v]=t();const n=v=>Float32Array.from({length:v**3},t),a=8,i=16,r=n(a),p=n(i),h=v=>{const b=new Int32Array(e),S=new Int32Array(e),P=new Float32Array(e);for(let T=0;T<e;T++){const x=T/e*v;b[T]=Math.floor(x),S[T]=(b[T]+1)%v;const E=x-b[T];P[T]=E*E*(3-2*E)}return{a:b,b:S,f:P}},d=h(a),c=h(i),l=(v,b,S,P,T,x)=>{const E=S.f[P],N=S.f[T],_=S.f[x],R=(ee,q)=>{const ve=(q*b+ee)*b;return v[ve+S.a[P]]*(1-E)+v[ve+S.b[P]]*E},Y=R(S.a[T],S.a[x])*(1-N)+R(S.b[T],S.a[x])*N,G=R(S.a[T],S.b[x])*(1-N)+R(S.b[T],S.b[x])*N;return Y*(1-_)+G*_},u=6,m=e/u,f=n(u),y=n(u),M=n(u),w=n(u),g=v=>(v+e)%e;for(let v=0,b=0;v<e;v++){yield;const S=Math.floor(v/m);for(let P=0;P<e;P++){const T=Math.floor(P/m);for(let x=0;x<e;x++,b++){const E=Math.floor(x/m);let N=9;for(let R=-1;R<=1;R++){const Y=(S+R+u)%u;for(let G=-1;G<=1;G++){const ee=(T+G+u)%u;for(let q=-1;q<=1;q++){const ve=(E+q+u)%u,W=(Y*u+ee)*u+ve,Ce=(E+q+f[W])*m-x,ce=(T+G+y[W])*m-P,ge=(S+R+M[W])*m-v,j=(Ce*Ce+ce*ce+ge*ge)/(.35+.9*w[W]);j<N*m*m&&(N=j/(m*m))}}}const _=b*4;s[_]=o[b]*255,s[_+1]=(l(r,a,d,x,P,v)*.68+l(p,i,c,x,P,v)*.32)*255,s[_+2]=Math.min(1,Math.sqrt(N))*255,s[_+3]=(o[b]*.4+(o[g(x+1)+(P+v*e)*e]+o[g(x-1)+(P+v*e)*e])*.18+(o[x+(g(P+1)+v*e)*e]+o[x+(g(P-1)+v*e)*e])*.12)*255}}}return s}const go=e=>e.toFixed(5),fn=[{name:"ILM / RNFL",color:"#6E4256"},{name:"GCL + IPL",color:"#3E8290"},{name:"INL / OPL",color:"#6E68A8"},{name:"ONL / IS-OS",color:"#5B1C9E"},{name:"RPE",color:"#453A9C"},{name:"Choroid / BG",color:"#4C5A59"}],Va=e=>`mat3(${e.elements.map(t=>t.toFixed(6)).join(", ")})`,n0=new In().set(.59719,.35458,.04823,.076,.90834,.01566,.0284,.13383,.83777),a0=new In().set(1.60475,-.53108,-.07367,-.10208,1.10813,-.00605,-.00327,-.07276,1.07602),r0=`
  vec3 display(vec3 c) {
    vec3 o = clamp(${Va(a0.clone().invert())} * min(c, 0.92), 0.0, 0.94);
    vec3 a = 1.0 - 0.983729 * o;
    vec3 b = 0.0245786 - 0.432951 * o;
    vec3 v = (-b + sqrt(b * b + 4.0 * a * (0.238081 * o + 0.000090537))) / (2.0 * a);
    return max(${Va(n0.clone().invert())} * v, 0.0) * ${(.6/1.12).toFixed(6)};
  }
`,i0=`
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
`,l0=`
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
  ${sn}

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

  ${r0}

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
      float edge = smoothstep(0.0, 0.05, ${go($s)} - vP.y) * smoothstep(0.0, 0.35, vP.y - ${go(Zs)});
      alpha *= edge * (inside > 0.5 ? 1.0 : uHaze * (1.0 - smoothstep(0.3, 0.6, wash)));

      #ifdef SECTION
        // The moving scan plane: a thin frame, and light where it cuts tissue.
        float ex = ${go(Rt)} - abs(vP.x);
        float ey = min(${go($s)} - vP.y, vP.y - ${go(Zs)});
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
${i0}`,fragmentShader:`uniform float uScan;
${l0}`,transparent:!0,side:is,depthWrite:e==="SLAB"})}const Ls=ht[1],Gs=ht[2],c0=.34,h0=.53,Ha=.392,u0=.478,Xa=25,Jo=4,p0=[0,1.05,.69,.36,0,0],es=[.08,.24],Wo=[.26,.35],Ya=[0,.35,.365,.38,0,0],qa=[Wo[1],.58,.65,.72,9,Wo[1]],d0=.06,m0=.22,f0=[{t:0,yaw:.84,pitch:.18,scale:.84,x:.92,y:.4},{t:.16,yaw:.72,pitch:.24,scale:.84,x:.92,y:.4},{t:.26,yaw:.55,pitch:.31,scale:.84,x:.92,y:.42},{t:.36,yaw:.5,pitch:.32,scale:.82,x:.86,y:.34},{t:.48,yaw:.48,pitch:.31,scale:.82,x:.74,y:.06},{t:.6,yaw:.48,pitch:.32,scale:.82,x:.72,y:.08},{t:.74,yaw:.48,pitch:.35,scale:.88,x:.66,y:.36},{t:.88,yaw:.5,pitch:.36,scale:1,x:.6,y:.56},{t:1,yaw:.52,pitch:.36,scale:1.06,x:.62,y:.64}],v0=[{t:0,yaw:.84,pitch:.18,scale:.5,x:0,y:.76},{t:.16,yaw:.72,pitch:.24,scale:.5,x:0,y:.76},{t:.26,yaw:.55,pitch:.31,scale:.5,x:0,y:.8},{t:.36,yaw:.5,pitch:.33,scale:.47,x:-.08,y:.76},{t:.48,yaw:.48,pitch:.33,scale:.4,x:-.35,y:.52},{t:.6,yaw:.48,pitch:.35,scale:.4,x:-.35,y:.54},{t:.74,yaw:.48,pitch:.38,scale:.45,x:-.32,y:.7},{t:.88,yaw:.5,pitch:.4,scale:.53,x:0,y:.78},{t:1,yaw:.52,pitch:.4,scale:.55,x:0,y:.8}],g0=["yaw","pitch","scale","x","y"];function M0(e,t,s){let o=0;for(;o<e.length-2&&t>e[o+1].t;)o++;const n=e[o],a=e[o+1],i=e[Math.max(0,o-1)],r=e[Math.min(e.length-1,o+2)],p=a.t-n.t,h=Se((t-n.t)/p),d=h*h,c=d*h;for(const l of g0){const u=i===n?0:(a[l]-i[l])/(a.t-i.t)*p,m=r===a?0:(r[l]-n[l])/(r.t-n.t)*p;s[l]=n[l]*(2*c-3*d+1)+u*(c-2*d+h)+a[l]*(3*d-2*c)+m*(c-d)}}class Ys{constructor(){U(this,"position",[]);U(this,"normal",[]);U(this,"index",[])}add(t,s,o,n,a,i){const r=t==="x"?St:gt;let p=-1;for(let h=0;h<=r;h+=n){const d=t==="x"?h:s,c=t==="x"?s:h,l=c*Kt+d,u=d/St*2*Rt-Rt,m=c/gt*2*vt-vt,f=this.position.length/3,y=a(l,u,m);this.position.push(u,y,m,u,Math.max(y,i(l,u,m)),m);for(let M=0;M<2;M++)this.normal.push(t==="x"?0:o,0,t==="x"?o:0);p>=0&&((t==="x"?o>0:o<0)?this.index.push(p,f,p+1,p+1,f,f+1):this.index.push(p,p+1,f,f,p+1,f+1)),p=f}}build(){const t=new ro;return t.setAttribute("position",new ls(this.position,3)),t.setAttribute("normal",new ls(this.normal,3)),t.setIndex(this.index),t}}function y0(e,t,s,o){const n=St/o+1,a=gt/o+1,i=new Ys,r=v=>t[v],p=v=>e[v];i.add("x",gt,1,o,r,p),i.add("x",0,-1,o,r,p),i.add("z",0,-1,o,r,p),i.add("z",St,1,o,r,p);const h=i.position.length/3,d=n*a+h,c=new Float32Array(d*3),l=new Float32Array(d*3),u=new Float32Array(d*3),m=new Uint32Array((n-1)*(a-1)*6+i.index.length),f=2*Rt/St,y=2*vt/gt;let M=0;for(let v=0;v<=gt;v+=o)for(let b=0;b<=St;b+=o,M++){const S=v*Kt+b,P=Math.max(0,b-o),T=Math.min(St,b+o),x=Math.max(0,v-o),E=Math.min(gt,v+o),N=(e[v*Kt+T]-e[v*Kt+P])/((T-P)*f),_=(e[E*Kt+b]-e[x*Kt+b])/((E-x)*y),R=1/Math.hypot(N,1,_);c[M*3]=b*f-Rt,c[M*3+1]=e[S],c[M*3+2]=v*y-vt,l[M*3]=-N*R,l[M*3+1]=R,l[M*3+2]=-_*R,u[M*3]=s[S],u[M*3+1]=1,u[M*3+2]=1}c.set(i.position,M*3),l.set(i.normal,M*3);let w=0;for(let v=0;v<a-1;v++)for(let b=0;b<n-1;b++){const S=v*n+b;m[w++]=S,m[w++]=S+n,m[w++]=S+1,m[w++]=S+1,m[w++]=S+n,m[w++]=S+n+1}for(const v of i.index)m[w++]=v+M;const g=new ro;return g.setAttribute("position",new Qe(c,3)),g.setAttribute("normal",new Qe(l,3)),g.setAttribute("aBake",new Qe(u,3)),g.setIndex(new Qe(m,1)),g}function $a(e){const t=new Uint16Array(Lo*4);for(let o=0;o<4;o++){const n=e[o];for(let a=0;a<Lo;a++)t[a*4+o]=Ti.toHalfFloat(n[a])}const s=new Ir(t,St+1,gt+1,Er,Cs);return s.minFilter=Zo,s.magFilter=Zo,s.needsUpdate=!0,s}function w0(e,t){const s=document.createElement("canvas");s.width=512,s.height=64;const o=new qo(s);o.colorSpace=us;const n=new xr({map:o,transparent:!0,depthTest:!1,depthWrite:!1,opacity:0,fog:!1,sizeAttenuation:!1}),a=new Cr(n);a.center.set(0,.5),a.renderOrder=20,a.userData.skipMorphSample=!0;const i=()=>{const r=s.getContext("2d");r&&(r.clearRect(0,0,512,64),r.strokeStyle=t,r.lineWidth=3,r.beginPath(),r.moveTo(4,32),r.lineTo(56,32),r.stroke(),r.font="500 30px 'JetBrains Mono', ui-monospace, Menlo, monospace",r.textBaseline="middle",r.fillStyle="#D9D5EC",r.fillText(e,74,34),o.needsUpdate=!0)};return i(),{sprite:a,draw:i,dispose:()=>{o.dispose(),n.dispose()}}}function b0(e,t={}){const s=performance.now(),o=t.morph!==!1;let n=t.labels!==!1;const a=window.innerWidth<768||window.matchMedia("(pointer: coarse)").matches,i=t.field??o0(),r=i.surfaces,p=$a([r[0],r[1],r[2],r[3]]),h=$a([r[4],r[5],r[6],i.drusen]),d=new Si(t.noise??s0(),Pn,Pn,Pn);d.wrapS=d.wrapT=d.wrapR=hs,d.minFilter=_n,d.magFilter=Zo,d.generateMipmaps=!0,d.needsUpdate=!0;const c=new Ne;c.name="OctVolumeAssembly";const l=new Ne;l.name="OctVolumeRoot",c.add(l);const u=Do({mode:Ls.modeB,span:2.65,noiseScale:.95,edgeWidth:.04,direction:-1}),m={uH0:{value:p},uH1:{value:h},uNoise:{value:d},uLabel:{value:fn.map(Q=>new I(Q.color))},uScan:{value:vt},uWash:{value:0},uHaze:{value:1},uBeam:{value:1}},f=[],y=[],M=(Q,D,pe,$,ae)=>{const V=new F(D,pe);return V.name=Q,V.renderOrder=$,V.frustumCulled=!1,ae>0?V.userData.morphSampleWeight=ae:V.userData.skipMorphSample=!0,f.push(D),y.push(pe),l.add(V),V},w=fn.map((Q,D)=>{const pe=D===Jo?a?2:1:a?3:2,$=y0(r[D],r[D+1],i.occlusion[D],pe),ae=Ds("SLAB",m,u,{uIndex:{value:D}});return M(`oct_layer_${Q.name}`,$,ae,2+D,D===Jo?3:1)}),g=new Ys,v=new Ys,b=()=>$s,S=()=>Zs,P=Q=>r[0][Q],T=Q=>r[6][Q];g.add("x",0,-1,6,P,b),g.add("z",0,-1,6,P,b),g.add("z",St,1,6,P,b),v.add("z",0,-1,6,S,T),v.add("z",St,1,6,S,T);const x=Ds("WALL",m,u),E=M("oct_vitreous",g.build(),x,1,0),N=M("oct_signal_tail",v.build(),x,9,0),_=new ao(2*Rt,$s-Zs);_.translate(0,($s+Zs)/2,0);const R=Ds("SECTION",m,u),Y=M("oct_scan_plane",_,R,10,0),G=new Ys,ee=new Ys;for(let Q=0;Q<Xa;Q++){const D=Math.round(Q/(Xa-1)*gt);ee.add("x",D,1,4,P,b),ee.add("x",D,1,4,S,T),G.add("x",D,1,4,T,P)}const q=Ds("SLICE",m,u);q.depthWrite=!0;const ve=Ds("SLICE",m,u),W=M("oct_sparse_slices",G.build(),q,11,3),Ce=M("oct_sparse_haze",ee.build(),ve,12,0),ce=w0(fn[Jo].name,fn[Jo].color);c.add(ce.sprite);let ge=!1;document.fonts&&document.fonts.load("500 30px 'JetBrains Mono'").then(()=>{ge||ce.draw()});const j={t:0,yaw:0,pitch:0,scale:1,x:0,y:0},B=new z,K=performance.now()-s;function we(Q,D,pe,$){if(c.visible=Q>=c0&&Q<=h0,!c.visible)return;let ae=0;if(o)if(Q<Gs.pStart){const oe=Se((Q-Ls.pStart)/(Ls.pEnd-Ls.pStart));ae=1-io(oe).assembleB,u.uMorphMode.value=Ls.modeB}else{const oe=Se((Q-Gs.pStart)/(Gs.pEnd-Gs.pStart));ae=io(oe).dissolveA,u.uMorphMode.value=Gs.modeA}u.uMorphAmount.value=ae;const V=ae<.999,X=Se((Q-Ha)/(u0-Ha)),te=Se((X-es[0])/(es[1]-es[0])),se=ke(0,1,te)*.4+te*.6,Te=se>0,ue=se>=1,Ie=-vt+2*vt*se;m.uScan.value=ue?vt+8e-4:Ie,m.uBeam.value=ke(es[0]-.03,es[0],X)*(1-ke(es[1]-.005,es[1]+.02,X));const Ke=Se((X-Wo[0])/(Wo[1]-Wo[0]));if(m.uWash.value=ke(0,1,Ke)*.75+Ke*.25,m.uHaze.value=1-ke(Wo[0]+.01,Wo[1],X),M0($?v0:f0,X,j),!$){const oe=Se((1.6-window.innerWidth/window.innerHeight)/.27);j.scale*=1-.24*oe,j.x-=.16*oe,j.y+=.16*oe}const nt=ds(Q);c.scale.setScalar(j.scale),c.position.set(j.x,j.y,0),l.rotation.set(j.pitch-pe.smoothY*.07*nt,j.yaw+pe.smoothX*.12*nt,0),u.uMorphCenter.value.copy(c.position);for(let oe=0;oe<w.length;oe++){const Ae=oe>=1&&oe<=Jo,_e=oe===Jo||!Ae?0:ke(Ya[oe],Ya[oe]+.12,X),Ze=Ae?Se((X-qa[oe])/d0):0,de=w[oe].material;if(w[oe].visible=V&&Te&&(Ae?Ze<1:X<qa[oe]),w[oe].position.y=p0[oe]*_e+m0*Ze*Ze,w[oe].renderOrder=Ze>0?15:2+oe,de.depthWrite=Ze===0,de.uniforms.uFade.value=1-ke(0,1,Ze),oe!==Jo)continue;const je=n&&V&&Ae?ke(.45,.49,X)*(1-ke(.84,.88,X)):0,{sprite:Oe}=ce;if(Oe.visible=je>.01,Oe.visible){const at=Lo-1;B.set(Rt,(r[oe][at]+r[oe+1][at])*.5+w[oe].position.y,vt),B.applyEuler(l.rotation),Oe.position.copy(B),Oe.material.opacity=je*.9;const ne=$?.19:.2;Oe.scale.set(ne/j.scale,ne/8/j.scale,1)}}const Me=V&&m.uHaze.value>.005;E.visible=Me&&Te,N.visible=Me&&Te,Y.visible=Me&&Te,R.uniforms.uCore.value=X<Wo[0]?1:0,W.visible=V&&!ue,Ce.visible=V&&!ue}return{group:c,update:we,buildMs:K,setLabelsVisible(Q){n=Q},dispose(){ge=!0;for(const Q of f)Q.dispose();for(const Q of new Set(y))Q.dispose();ce.dispose(),p.dispose(),h.dispose(),d.dispose()}}}const Za=[206,261,319,205,233,149,94,192,210,210,204,126,147,217,141,135,186,182,137,68,165,185,203,211,237,257,245,286,362,348,347,346,349,328,382,413,441,485,540,496,464,407,401,352,341,331,260,304,298,247,261,285,217,102,82,107,115,161,123,117,91,72,83,112,83,0,63,111,153,212,208,157,181,129,192,231,266,287,262,280,300,373,273,319,410,542,561,498,494,516,547,465,534,478,470,540,461,432,375,349,325,390,288,395,405,450,523,592,715,597,684,734,726,722,750,653,712,759,739,709,671,673,583,583,591,484,447,507,491,507,479,312,295,237,203,311,344,369,296,308,332,376,422,437,434,479,508,587,632,585,632,694,709,766,918,999,925,895,750,748,726,800,820,819,930,943,772,740,779,742,684,601,697,695,735,754,761,766,775,712,733,776,797,767,851,794,785,672,789,674,624,647,790,726,698,659,670,608,633,709,698,734,854,712,596,675,747,698,669,826,726,767,746,722,726,581,574,596,577,502,536,580,550,547,582,576,605,658,591,616,555,537,632,743,797,851,839,852,866,885,926],Co=Math.PI*2,wo=3,qn=36,$n=18,fs=6,ja=28,Qa=6,Ka=.013,zt=1.32,vn=.68,js=[1.24,1.58,2.2],Vr=[[.42,0,.28],[-.58,1.05,-.34],[.26,-.85,.68]],Ja=[.58,-.41,.29],gn=88,Qs=[0,Co/3,2*Co/3],S0=.34,er=.24,tr=-.14,T0="onlychuds-crystal-fresnel-morph-v1";function P0(e){const t=e.index?e.toNonIndexed():e.clone();t.getAttribute("normal")||t.computeVertexNormals();const s=t.getAttribute("position");t.getAttribute("uv")||t.setAttribute("uv",new Qe(new Float32Array(s.count*2),2));for(const o of Object.keys(t.attributes))o!=="position"&&o!=="normal"&&o!=="uv"&&t.deleteAttribute(o);return e.dispose(),t}function da(e){const t=e.map(o=>P0(o)),s=so(t,!1);for(const o of t)o.dispose();if(!s)throw new Error("OnlyChudsCoreAssembly: mergeGeometries returned null");return s}function A0(e){const t=[new z(e,0,0),new z(-e,0,0),new z(0,e,0),new z(0,-e,0),new z(0,0,e),new z(0,0,-e)],s=[[2,0],[2,1],[2,4],[2,5],[3,0],[3,1],[3,4],[3,5],[0,4],[4,1],[1,5],[5,0]],o=new z(0,1,0),n=new z,a=new z,i=new Rs,r=[];for(let h=0;h<s.length;h++){const[d,c]=s[h],l=t[d],u=t[c];n.subVectors(u,l);const m=n.length();n.normalize(),a.addVectors(l,u).multiplyScalar(.5),i.setFromUnitVectors(o,n);const f=new Ot(.022,.022,m*.94,6,1,!1);f.applyQuaternion(i),f.translate(a.x,a.y,a.z),r.push(f)}const p=[new A(.002,-.022),new A(.068,-.022),new A(.074,-.008),new A(.056,.022),new A(.036,.038),new A(.002,.038)];for(let h=0;h<t.length;h++){const d=t[h];n.copy(d).normalize(),i.setFromUnitVectors(o,n);const c=new no(p,6);c.applyQuaternion(i),c.translate(d.x,d.y,d.z),r.push(c)}return da(r)}function x0(){const e=new Pt;e.moveTo(-.56,.14),e.lineTo(-.34,.19),e.lineTo(-.18,.08),e.lineTo(.18,.08),e.lineTo(.34,.19),e.lineTo(.56,.14),e.lineTo(.5,-.06),e.lineTo(.24,-.18),e.lineTo(0,-.21),e.lineTo(-.24,-.18),e.lineTo(-.5,-.06),e.closePath();const t={depth:.56,bevelEnabled:!0,bevelThickness:.05,bevelSize:.03,bevelSegments:2,curveSegments:1},s=new qe(e,t);return s.center(),s.rotateX(-Math.PI*.5),s.computeVertexNormals(),s}function C0(){const e=[],t=new Pt;t.moveTo(-.075,-.235),t.lineTo(.075,-.235),t.lineTo(.058,.245),t.lineTo(-.058,.245),t.closePath();const s=new qe(t,{depth:.66,bevelEnabled:!0,bevelThickness:.015,bevelSize:.012,bevelSegments:1});s.center(),s.rotateX(-Math.PI*.5),s.translate(0,0,.04),e.push(s);for(const o of[-1,1]){const n=new Tt(.11,.14,.34);n.translate(o*.33,0,.01),e.push(n);const a=new Tt(.24,.045,.24);a.rotateZ(o*-.18),a.translate(o*.21,.31,.03),e.push(a);const i=new Tt(.24,.045,.24);i.rotateZ(o*.18),i.translate(o*.21,-.31,.03),e.push(i)}return da(e)}function I0(){const e=new Cn(.135,0);return e.scale(.88,1.48,.72),e.translate(0,0,-.095),e.computeVertexNormals(),e}function E0(){const e=[new A(1.86,-.038),new A(1.885,-.056),new A(2.035,-.056),new A(2.06,-.034),new A(2.06,-.012),new A(2.035,-.008),new A(2.035,.008),new A(2.06,.012),new A(2.06,.034),new A(2.035,.056),new A(1.885,.056),new A(1.86,.038),new A(1.86,-.038)],t=104*Math.PI/180,s=16*Math.PI/180,o=[];for(let n=0;n<3;n++){const a=n*(Co/3)+s*.5,i=new no(e,28,a,t);o.push(i)}return da(o)}function R0(){const e=new Pt;e.moveTo(-.011,-.058),e.lineTo(.011,-.058),e.lineTo(.016,.035),e.lineTo(0,.068),e.lineTo(-.016,.035),e.closePath();const t=new qe(e,{depth:.044,bevelEnabled:!0,bevelThickness:.006,bevelSize:.004,bevelSegments:1});return t.center(),t.rotateX(-Math.PI*.5),t.computeVertexNormals(),t}function N0(){const e=[];for(let s=0;s<wo;s++){const o=(s+1)%wo,n=Qs[s],a=Qs[o],i=n+Math.PI/3,r=new z(Math.sin(n)*zt,0,Math.cos(n)*zt),p=new z(Math.sin(a)*zt,0,Math.cos(a)*zt),h=s===1?-.34:.34,d=new z(Math.sin(n+.65)*(zt*1.12),h*.72,Math.cos(n+.65)*(zt*1.12)),c=new z(Math.sin(i+.4)*(zt*1.12),h*.72,Math.cos(i+.4)*(zt*1.12)),l=new cs([r,d,c,p]),u=new $o(l,ja,Ka,Qa,!1),m=u.toNonIndexed();u.dispose();const f=m.getAttribute("position").count,y=new Float32Array(f);y.fill(s),m.setAttribute("aArcId",new Qe(y,1)),e.push(m)}for(let s=0;s<wo;s++){const o=Qs[s],n=Math.sin(o),a=Math.cos(o),i=new z(n*zt,0,a*zt),r=new z(n*(zt*.76),.14*(s-1),a*(zt*.76)),p=new z(n*(vn*1.06),.05*(s-1),a*(vn*1.06)),h=new z(n*vn,0,a*vn),d=new cs([i,r,p,h]),c=new $o(d,ja,Ka,Qa,!1),l=c.toNonIndexed();c.dispose();const u=l.getAttribute("position").count,m=new Float32Array(u);m.fill(3+s),l.setAttribute("aArcId",new Qe(m,1)),e.push(l)}const t=so(e,!1);for(const s of e)s.dispose();if(!t)throw new Error("OnlyChudsCoreAssembly: signal arcs mergeGeometries failed");return t}function k0(){const e=js.length*gn*2,t=new Float32Array(e*3),s=new kr,o=new Rs,n=new z,a=new z;let i=0;for(let p=0;p<js.length;p++){const h=js[p],[d,c,l]=Vr[p];s.set(d,c,l,"YXZ"),o.setFromEuler(s);for(let u=0;u<gn;u++){const m=u/gn*Co,f=(u+1)/gn*Co;n.set(Math.cos(m)*h,0,Math.sin(m)*h).applyQuaternion(o),a.set(Math.cos(f)*h,0,Math.sin(f)*h).applyQuaternion(o),t[i++]=n.x,t[i++]=n.y,t[i++]=n.z,t[i++]=a.x,t[i++]=a.y,t[i++]=a.z}}const r=new ro;return r.setAttribute("position",new Qe(t,3)),r}function B0(e,t,s){e.customProgramCacheKey=()=>T0,e.onBeforeCompile=o=>{o.uniforms.uMorphAmount=t.uMorphAmount,o.uniforms.uMorphMode=t.uMorphMode,o.uniforms.uMorphCenter=t.uMorphCenter,o.uniforms.uMorphSpan=t.uMorphSpan,o.uniforms.uMorphNoiseScale=t.uMorphNoiseScale,o.uniforms.uMorphEdgeWidth=t.uMorphEdgeWidth,o.uniforms.uMorphEdgeColor=t.uMorphEdgeColor,o.uniforms.uMorphCoreColor=t.uMorphCoreColor,o.uniforms.uMorphPeelAmp=t.uMorphPeelAmp,o.uniforms.uMorphSwirlAmp=t.uMorphSwirlAmp,o.uniforms.uMorphPeelBand=t.uMorphPeelBand,o.uniforms.uMorphDirection=t.uMorphDirection,o.uniforms.uCrystalPulse=s;const n=`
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
${sn}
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
`)},e.needsUpdate=!0}const or=1.64,_0=.46,F0=Co*.93;function D0(){const e=Za.length,t=new Float32Array(e*6),s=new Float32Array(e*6),o=[];for(let a=0;a<e;a++){const i=a/(e-1),r=i*F0,p=Math.sin(r)*or,h=Math.cos(r)*or,d=.05+Za[a]/999*_0;t.set([p,0,h,p,d,h],a*6),s.set([i,0,d,i,1,d],a*6),a>0&&o.push(a*2-2,a*2,a*2-1,a*2-1,a*2,a*2+1)}const n=new ro;return n.setAttribute("position",new Qe(t,3)),n.setAttribute("aBand",new Qe(s,3)),n.setIndex(o),n}function L0(e){const t=[],s=[],o=O=>(t.push(O),O),n=O=>(s.push(O),O),a=ht[3],i=ht[4],r=Do({mode:a.modeB,span:2.6,noiseScale:.95,edgeWidth:.04,edgeColor:"#9B87F5",coreColor:"#ECEAF4",peelAmp:.13,swirlAmp:.085,peelBand:.18,direction:-1}),p=Do({mode:a.modeB,span:2.6,noiseScale:.95,edgeWidth:.04,edgeColor:"#9B87F5",coreColor:"#ECEAF4",peelAmp:.06,swirlAmp:.04,peelBand:.14,direction:-1}),h={value:0},d=new Ne;d.name="OnlyChudsCoreAssembly",d.visible=!0;const c=new Ne;c.name="OnlyChudsPivot",d.add(c);const l=new Ne;l.name="OnlyChudsTriad",c.add(l);const u=new Ne;u.name="OnlyChudsEquatorialRing",u.rotation.set(er,0,tr),c.add(u);const m=o(new Cn(.7,0));m.computeVertexNormals();const f=n(new Io({color:3812218,emissive:new I("#5B43C4"),emissiveIntensity:.26,roughness:.09,metalness:.14,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:2,opacity:.78,transparent:!0,depthWrite:!1,side:Pi}));B0(f,r,h);const y=new F(m,f);y.name="ConsensusCrystalOctahedron",y.renderOrder=2,y.userData.morphSampleWeight=1.6,c.add(y);const M=o(A0(.745)),w=n(be(new J({color:2104885,metalness:.92,roughness:.28,normalMap:e.brushedNormal,normalScale:new A(.18,.18),roughnessMap:e.brushedRoughness,envMapIntensity:1.75}),r)),g=new F(M,w);g.name="MachinedExoCage",g.userData.morphSampleWeight=2,c.add(g);const v=o(new Ai(.24,0));v.computeVertexNormals();const b=n(be(new J({color:new I("#C4B5FD"),emissive:new I("#9B87F5"),emissiveIntensity:.85,metalness:.28,roughness:.16}),r)),S=new F(v,b);S.name="DecisionSeedCore",S.renderOrder=1,c.add(S);const P=o(x0()),T=n(be(new J({color:3881313,metalness:.9,roughness:.28,normalMap:e.brushedNormal,normalScale:new A(.16,.16),roughnessMap:e.brushedRoughness,envMapIntensity:1.75}),r)),x=new lt(P,T,wo);x.name="TriadPodCowlings",x.userData.morphSampleWeight=2.2,l.add(x);const E=o(C0()),N=n(be(new J({color:11841743,metalness:.94,roughness:.2,normalMap:e.brushedNormal,normalScale:new A(.12,.12),envMapIntensity:1.9}),r)),_=new lt(E,N,wo);_.name="TriadPodClasps",_.userData.morphSampleWeight=1.8,l.add(_);const R=o(I0()),Y=n(be(new J({color:16777215,emissive:new I("#6E56CF"),emissiveIntensity:.85,metalness:.2,roughness:.15}),r)),G=new lt(R,Y,wo);G.name="TriadPodOpticalCores";const ee=o(N0()),q={uTime:{value:0},uPodRadius:{value:1.46},uRefRadius:{value:zt},uNodeWeights:{value:new z(.45,.45,.45)},uConsensusLock:{value:0},uMorphAmount:r.uMorphAmount,uMorphMode:r.uMorphMode,uMorphCenter:r.uMorphCenter,uMorphSpan:r.uMorphSpan,uMorphNoiseScale:r.uMorphNoiseScale,uMorphEdgeColor:r.uMorphEdgeColor,uMorphCoreColor:r.uMorphCoreColor},ve=n(new ut({uniforms:q,transparent:!0,depthWrite:!1,blending:jt,vertexShader:`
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

${sn}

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
`})),W=new F(ee,ve);W.name="ConsensusSignalArcs",W.renderOrder=3,W.userData.skipMorphSample=!0,W.userData.skipSurfaceSample=!0,l.add(W);const Ce=o(E0()),ce=n(be(new J({color:1973556,metalness:.92,roughness:.28,normalMap:e.brushedNormal,normalScale:new A(.16,.16),roughnessMap:e.brushedRoughness,envMapIntensity:1.75}),r)),ge=new F(Ce,ce);ge.name="SplitEquatorialRing",ge.userData.morphSampleWeight=1.8,u.add(ge);const j=o(R0()),B=n(be(new J({color:16777215,metalness:.9,roughness:.24,emissive:new I("#6E56CF"),emissiveIntensity:.32}),p)),K=new lt(j,B,qn);K.name="EquatorialVernierTicks",u.add(K);const we=o(new Cn(.055,0));we.scale(.65,1.85,.65),we.rotateX(Math.PI*.5),we.computeVertexNormals();const Q=n(be(new Io({color:16777215,metalness:.86,roughness:.18,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.9,emissive:new I("#6E56CF"),emissiveIntensity:.24}),r)),D=new lt(we,Q,$n);D.name="AgentMicroSatellites",c.add(D);const pe=o(k0()),$=n(new Rr({color:new I("#6E56CF"),opacity:.16,transparent:!0,depthWrite:!1})),ae=new Nr(pe,$);ae.name="KeplerianOrbitHairlines",ae.userData.skipMorphSample=!0,ae.userData.skipSurfaceSample=!0,c.add(ae);const V={uReveal:{value:0},uOpacity:{value:0}},X=new F(o(D0()),n(new ut({name:"OnlyChudsPriceBand",uniforms:V,vertexShader:`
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
        `,transparent:!0,depthWrite:!1,side:is})));X.name="AluminiumPriceBand",X.userData.skipMorphSample=!0,X.userData.skipSurfaceSample=!0,X.renderOrder=6,u.add(X),l.add(G);const te=new Fo,se=new z,Te=new z,ue=new Rs,Ie=new z(1,1,1),Ke=new I,nt=new kr,Me=new Fo,oe=new z,Ae=new z(0,1,0),_e=Vr.map(([O,me,ye])=>(nt.set(O,me,ye,"YXZ"),new Rs().setFromEuler(nt))),Ze=new I("#3B3166"),de=new I("#9B87F5"),Ee=new I("#C4B5FD"),je=new I("#ECEAF4"),Oe=new I("#4B4670"),at=new I("#8A79D6"),ne=new I("#C4B5FD"),Mt=new I("#342F5C"),he=new I("#9B87F5"),Ue=new I("#ECEAF4"),H=new Float32Array([.35,.35,.35]),xe=new Float32Array([.35,.35,.35]);let Je=-1;for(let O=0;O<wo;O++){const me=Qs[O];se.set(Math.sin(me)*zt,0,Math.cos(me)*zt),Te.set(0,0,0),Me.lookAt(se,Te,Ae),ue.setFromRotationMatrix(Me),Ie.set(1,1,1),te.compose(se,ue,Ie),x.setMatrixAt(O,te),_.setMatrixAt(O,te),G.setMatrixAt(O,te),Ke.copy(de),G.setColorAt(O,Ke)}x.instanceMatrix.needsUpdate=!0,_.instanceMatrix.needsUpdate=!0,G.instanceMatrix.needsUpdate=!0,G.instanceColor&&(G.instanceColor.needsUpdate=!0);for(let O=0;O<qn;O++){const me=O/qn*Co,ye=O===0||O===12||O===24,Fe=O%3===0,re=ye?1.805:1.828;se.set(Math.sin(me)*re,0,Math.cos(me)*re),Te.set(0,0,0),Me.lookAt(se,Te,Ae),ue.setFromRotationMatrix(Me);const tt=ye?1.48:Fe?1.15:.78,pt=ye?1.32:Fe?1:.82;Ie.set(pt,ye?1.25:.92,tt),te.compose(se,ue,Ie),K.setMatrixAt(O,te),K.setColorAt(O,ye?ne:Fe?at:Oe)}K.instanceMatrix.needsUpdate=!0,K.instanceColor&&(K.instanceColor.needsUpdate=!0);for(let O=0;O<$n;O++){const me=Math.floor(O/fs),ye=O%fs,Fe=js[me],re=ye/fs*Co,tt=_e[me];se.set(Math.cos(re)*Fe,0,Math.sin(re)*Fe).applyQuaternion(tt);const pt=Ja[me]>=0?1:-1;oe.set(-Math.sin(re)*pt,0,Math.cos(re)*pt).applyQuaternion(tt).normalize(),Te.copy(se).add(oe),Me.lookAt(Te,se,Ae),ue.setFromRotationMatrix(Me);const st=ye%3===0?1.16:.88;Ie.set(st,st,st),te.compose(se,ue,Ie),D.setMatrixAt(O,te);const Nt=ye===0?Ue:ye%2===0?he:Mt;D.setColorAt(O,Nt)}D.instanceMatrix.needsUpdate=!0,D.instanceColor&&(D.instanceColor.needsUpdate=!0),d.scale.setScalar(.88),d.position.set(1.03,.2,0);function Ve(O,me,ye,Fe,re,tt){r.uMorphAmount.value=O,r.uMorphMode.value=me,r.uMorphDirection.value=ye,r.uMorphCenter.value.set(Fe,re,tt),p.uMorphAmount.value=O,p.uMorphMode.value=me,p.uMorphDirection.value=ye,p.uMorphCenter.value.set(Fe,re,tt)}function He(O){Je=O>=0&&O<wo?O:-1}function At(O,me,ye,Fe){const re=Se(O),tt=re>=.59&&re<=.79;if(d.visible=tt,!tt)return;if(Fe)d.scale.setScalar(.56),d.position.set(0,.62,0);else{const fe=Se((1.6-window.innerWidth/window.innerHeight)/.27);d.scale.setScalar(.88-.06*fe),d.position.set(1.03+.42*fe,.16,0)}let pt=0,st=a.modeB,Nt=-1;if(re<=a.pEnd){const fe=Se((re-a.pStart)/Math.max(a.pEnd-a.pStart,1e-6));pt=1-io(fe).assembleB,st=a.modeB,Nt=-1}else if(re>=i.pStart){const fe=Se((re-i.pStart)/Math.max(i.pEnd-i.pStart,1e-6));pt=io(fe).dissolveA,st=i.modeA,Nt=1}Ve(pt,st,Nt,d.position.x,d.position.y,d.position.z);const Le=ds(re),Pe=ye.active?ye.smoothX:0,Ge=ye.active?ye.smoothY:0;c.rotation.y=Pe*.24*Le,c.rotation.x=.14-Ge*.16*Le;const Dt=Ft(a.pStart,a.pEnd,re),dt=Ft(.648,.718,re),xt=Ft(i.pStart,i.pEnd,re);let rt=2.18+(1.46-2.18)*Dt;rt+=(1.12-1.46)*dt,rt+=(1.72-1.12)*xt;const yt=ke(.706,.728,re)*(1-ke(.742,.77,re));if(Je>=0)for(let fe=0;fe<wo;fe++)xe[fe]=fe===Je?1:.14;else{const fe=ke(.636,.648,re)*(1-ke(.664,.674,re)),mt=ke(.662,.672,re)*(1-ke(.688,.698,re)),k=ke(.686,.696,re)*(1-ke(.712,.722,re)),ie=ke(.706,.726,re);xe[0]=Math.max(.24,Math.max(fe,ie)),xe[1]=Math.max(.24,Math.max(mt,ie)),xe[2]=Math.max(.24,Math.max(k,ie))}for(let fe=0;fe<wo;fe++)H[fe]+=(xe[fe]-H[fe])*.14;const Ut=Je>=0?.25:0;h.value=Se(yt+Ut),y.rotation.y=me*.22+re*2.1,y.rotation.z=Math.sin(me*.45)*.06,g.rotation.y=y.rotation.y,g.rotation.z=y.rotation.z,S.rotation.y=-me*.72-re*3.8,S.rotation.x=me*.48;const Jt=1+yt*.14+Math.sin(me*2.8)*.03;S.scale.setScalar(Jt),b.emissiveIntensity=.85+yt*.6+Math.sin(me*3.2)*.04;const wt=(1-Dt)*-1.45,Bt=xt*.85;l.rotation.y=S0+wt+(re-.65)*2.4+Bt+me*.12,l.rotation.x=Math.sin(me*.38)*.05;for(let fe=0;fe<wo;fe++){const mt=Qs[fe],k=Math.sin(me*1.15+fe*(Co/3))*.055*(1-yt*.45);se.set(Math.sin(mt)*rt,k,Math.cos(mt)*rt),Te.set(0,k*.25,0),Me.lookAt(se,Te,Ae),ue.setFromRotationMatrix(Me);const ie=H[fe],Be=.96+ie*.06;if(Ie.set(Be,Be,Be),te.compose(se,ue,Ie),x.setMatrixAt(fe,te),_.setMatrixAt(fe,te),G.setMatrixAt(fe,te),ie>.65){const We=(ie-.65)/.35;Ke.copy(Ee).lerp(je,We*.55)}else Ke.copy(Ze).lerp(de,Se(ie/.65));G.setColorAt(fe,Ke)}x.instanceMatrix.needsUpdate=!0,_.instanceMatrix.needsUpdate=!0,G.instanceMatrix.needsUpdate=!0,G.instanceColor&&(G.instanceColor.needsUpdate=!0),Y.emissiveIntensity=.85+yt*.32+Ut*.45,q.uTime.value=me,q.uPodRadius.value=rt,q.uNodeWeights.value.set(H[0],H[1],H[2]),q.uConsensusLock.value=yt,u.rotation.x=er+Math.sin(me*.31)*.03,u.rotation.z=tr+Math.cos(me*.27)*.02,u.rotation.y=-me*.16-re*1.4;for(let fe=0;fe<$n;fe++){const mt=Math.floor(fe/fs),k=fe%fs,ie=js[mt],Be=Ja[mt],We=Be>=0?1:-1,le=k/fs*Co+me*Be+re*(2.6*We),Xe=_e[mt];se.set(Math.cos(le)*ie,0,Math.sin(le)*ie).applyQuaternion(Xe),oe.set(-Math.sin(le)*We,0,Math.cos(le)*We).applyQuaternion(Xe).normalize(),Te.copy(se).add(oe),Me.lookAt(Te,se,Ae),ue.setFromRotationMatrix(Me);const ft=(k%3===0?1.16:.88)*(1+yt*.1);Ie.set(ft,ft,ft),te.compose(se,ue,Ie),D.setMatrixAt(fe,te)}D.instanceMatrix.needsUpdate=!0,V.uReveal.value=.02+.98*ke(.64,.7,re),V.uOpacity.value=1-ke(0,.6,pt),X.visible=V.uOpacity.value>.002,$.opacity=.16*(1-ke(0,.85,pt))}function De(){for(const O of t)O.dispose();for(const O of s)O.dispose()}return{group:d,setHoveredNode:He,update:At,dispose:De}}const ts=ht[2],vs=ht[3],zs=.478,sr=.52,nr=.512,G0=.598,z0=.465,W0=.655,Es=64,ar=16,rr=8,Hr=96,qs=32,ir=new I(2630466),O0=new I(10192885),U0=new I(14538494),gs=new I;function it(e,t,s){return e+(t-e)*s}function Yt(e,t=.36){const s=new Pt,o=e*(1-t),n=e;return s.moveTo(-o,-n),s.lineTo(o,-n),s.lineTo(n,-o),s.lineTo(n,o),s.lineTo(o,n),s.lineTo(-o,n),s.lineTo(-n,o),s.lineTo(-n,-o),s.closePath(),s}function Mo(e,t,s,o,n){const a=new tn,i=Math.min(n,s*.45,o*.45);return a.moveTo(e-s+i,t-o),a.lineTo(e+s-i,t-o),a.lineTo(e+s,t-o+i),a.lineTo(e+s,t+o-i),a.lineTo(e+s-i,t+o),a.lineTo(e-s+i,t+o),a.lineTo(e-s,t+o-i),a.lineTo(e-s,t-o+i),a.closePath(),a}function ks(e,t){return Yo(e,t,1.26,.34)?.302:Yo(e,t,2.26,.38)?.21:.095}function Yo(e,t,s,o=.36){const n=Math.abs(e),a=Math.abs(t);if(n>s||a>s)return!1;const i=s*(2-o);return n+a<=i}function V0(){const e=new Pt;e.moveTo(-.028,.03),e.lineTo(.002,.03),e.lineTo(.016,.018),e.lineTo(.03,.002),e.lineTo(.088,0),e.lineTo(.09,.012),e.lineTo(.042,.013),e.lineTo(.026,.03),e.lineTo(.01,.044),e.lineTo(-.028,.044),e.closePath();const t=new qe(e,{depth:.022,bevelEnabled:!0,bevelThickness:.002,bevelSize:.002,bevelSegments:1,curveSegments:1});return t.translate(0,0,-.011),t}function H0(){const e=[],s=[{axisX:1,axisZ:0,normalX:0,normalZ:1,dist:2.34,rotY:-Math.PI*.5},{axisX:1,axisZ:0,normalX:0,normalZ:-1,dist:2.34,rotY:Math.PI*.5},{axisX:0,axisZ:1,normalX:1,normalZ:0,dist:2.34,rotY:0},{axisX:0,axisZ:1,normalX:-1,normalZ:0,dist:2.34,rotY:Math.PI}];for(let n=0;n<s.length;n++){const a=s[n];for(let i=0;i<12;i++){const p=(i/11*2-1)*.48;e.push({x:a.normalX*a.dist+a.axisX*p,y:.095,z:a.normalZ*a.dist+a.axisZ*p,rotationY:a.rotY,scale:1,phase:(n*12+i)/48})}}const o=[{axisX:1,axisZ:0,normalX:0,normalZ:1,dist:1.24,rotY:-Math.PI*.5},{axisX:1,axisZ:0,normalX:0,normalZ:-1,dist:1.24,rotY:Math.PI*.5},{axisX:0,axisZ:1,normalX:1,normalZ:0,dist:1.24,rotY:0},{axisX:0,axisZ:1,normalX:-1,normalZ:0,dist:1.24,rotY:Math.PI}];for(let n=0;n<o.length;n++){const a=o[n];for(let i=0;i<12;i++){const p=(i/11*2-1)*.68;e.push({x:a.normalX*a.dist+a.axisX*p,y:.21,z:a.normalZ*a.dist+a.axisZ*p,rotationY:a.rotY,scale:.78,phase:(n*12+i)/48})}}return e.slice(0,Hr)}function X0(e,t){const s=[],o=[0,Math.PI*.25,Math.PI*.5,Math.PI*.75,Math.PI,Math.PI*1.25,Math.PI*1.5,Math.PI*1.75];for(let h=0;h<o.length;h++){const d=o[h],c=[1.38,1.85,2.38,2.82];for(let l=0;l<c.length;l++){const u=c[l],m=((h*7+l*13)%5-2)*.04;s.push({x:Math.cos(d+m)*u,z:Math.sin(d+m)*u})}}const n=[[1,1],[-1,1],[-1,-1],[1,-1]];for(const[h,d]of n)s.push({x:h*1.48,z:d*1.12}),s.push({x:h*1.12,z:d*1.48}),s.push({x:h*1.92,z:d*1.62}),s.push({x:h*1.62,z:d*1.92}),s.push({x:h*2.25,z:d*.68}),s.push({x:h*.68,z:d*2.25});function a(h,d,c,l,u){const m={cx:h,cz:d,half:c,depth:l,points:u,children:null},f=Math.hypot(h,d);if(l<t&&(u.length>1||l<2&&f<2.6)&&Yo(h,d,e*1.08,.34)){const M=c*.5,w=[[-M,-M],[M,-M],[-M,M],[M,M]];m.children=w.map(([g,v])=>{const b=h+g,S=d+v,P=u.filter(T=>T.x>=b-M&&T.x<b+M&&T.z>=S-M&&T.z<S+M);return a(b,S,M,l+1,P)})}return m}const i=a(0,0,e,0,s),r=[];function p(h){if(!h.children){r.push(h);return}for(const d of h.children)p(d)}return p(i),{root:i,leaves:r}}function Y0(e){const t=[];function s(a,i,r,p){if(!Yo(a,i,3.05,.36)||!Yo(r,p,3.05,.36))return;const h=(a+r)*.5,d=(i+p)*.5;if(Math.abs(h)<.88&&Math.abs(d)<.88)return;const c=ks(a,i)+.016,l=ks(r,p)+.016;t.push(a,c,i,r,l,p)}function o(a){if(a.children){const i=a.half;s(a.cx-i,a.cz,a.cx+i,a.cz),s(a.cx,a.cz-i,a.cx,a.cz+i);for(const r of a.children)o(r)}else if(Yo(a.cx,a.cz,2.95,.36)){const i=a.half;s(a.cx-i,a.cz-i,a.cx+i,a.cz-i),s(a.cx+i,a.cz-i,a.cx+i,a.cz+i)}}o(e);const n=new ro;return n.setAttribute("position",new ls(t,3)),n}function q0(e){const t=[],s=new Set,o=(n,a,i)=>{if(Math.abs(n)<1.08&&Math.abs(a)<1.08||!Yo(n,a,2.86,.36))return;const r=`${Math.round(n*10)}_${Math.round(a*10)}`;if(s.has(r))return;s.add(r);const h=Math.hypot(n,a)<2.05&&i>.5,c=(Math.atan2(a,n)+Math.PI)/(Math.PI*2),l=Math.round(c*8)*(Math.PI*.25);t.push({x:n,z:a,baseY:ks(n,a)-.001,scale:h?1.08:.94,rotationY:l,phase:c,isComputePillar:h})};for(const n of e)n.points.length>0&&o(n.cx,n.cz,1);for(const n of e)o(n.cx,n.cz,.6);for(let n=0;n<3&&t.length<Es;n++){const a=1.45+n*.58,i=24;for(let r=0;r<i&&t.length<Es;r++){const p=r/i*Math.PI*2+n*.13;o(Math.cos(p)*a,Math.sin(p)*a,n===0?.8:.4)}}return t.sort((n,a)=>{const i=Math.hypot(n.x,n.z),r=Math.hypot(a.x,a.z);return Math.abs(i-r)>.02?i-r:Math.atan2(n.z,n.x)-Math.atan2(a.z,a.x)}),t.slice(0,Es)}function $0(e){const t=[],s=new Set,o=(n,a,i)=>{if(Math.abs(n)<1.18&&Math.abs(a)<1.18||!Yo(n,a,2.88,.36)||Math.abs(Math.abs(n)-1.22)<.28&&Math.abs(Math.abs(a)-1.22)<.28)return;const r=`${Math.round(n*6)}_${Math.round(a*6)}`;if(s.has(r))return;s.add(r);const p=Math.hypot(n,a),h=Math.atan2(a,n)+Math.PI;t.push({x:n,y:ks(n,a)+.001,z:a,scale:i,phase:h/(Math.PI*2),radialNorm:Se((p-1.25)/1.7)})};for(const n of e){if(t.length>=qs)break;const a=n.cx+n.half*.52,i=n.cz-n.half*.52;o(a,i,n.depth>=3?.92:1.08)}for(let n=0;n<2&&t.length<qs;n++){const a=n===0?1.72:2.52,i=16;for(let r=0;r<i&&t.length<qs;r++){const p=r/i*Math.PI*2+n*.2+Math.PI/16;o(Math.cos(p)*a,Math.sin(p)*a,n===0?1:.88)}}return t.sort((n,a)=>n.phase-a.phase),t.slice(0,qs)}function Z0(){const e=[],s=[-.26,-.1,.1,.26],o=[0,Math.PI*.5,Math.PI,Math.PI*1.5];for(let n=0;n<4;n++){const a=o[n],i=Math.cos(a),r=Math.sin(a),p=(h,d,c)=>{const l=Math.hypot(h,c);let u=h,m=c;if(l>2.72){const f=2.72/l;u*=f,m*=f}return new z(u*i-m*r,d,u*r+m*i)};for(let h=0;h<s.length;h++){const d=s[h],c=d>=0?1:-1,l=Math.abs(d)>.18,u=l?.88:.62,m=l?2.42:2.44,f=[p(d*.85,.315,.72),p(d*.92,.315,1.06),p(d+c*.12,.232,1.32),p(d+c*u*.58,.222,1.62),p(d+c*u*(l?1:.92),.222,1.96),p(d+c*u*1.04,.12,2.24),p(d+c*u*1.08,.112,m)];e.push(new cs(f,!1,"centripetal",.2))}}return e}function j0(){const e=[],t=[[1,1],[-1,1],[-1,-1],[1,-1]],s=[-.075,.075];for(const[o,n]of t){const a=Math.SQRT1_2,i=-n*a,r=o*a;for(const p of s){const h=i*p,d=r*p,c=[new z(o*.93+h,.34,n*.93+d),new z(o*1.06+h,.405,n*1.06+d),new z(o*1.22+h,.44,n*1.22+d),new z(o*1.38+h,.405,n*1.38+d),new z(o*1.54+h,.34,n*1.54+d)];e.push(new cs(c,!1,"centripetal",.35))}}return e}const Q0=`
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
`,K0=`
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

  ${sn}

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
`;function J0(e){const t=new Ne;t.name="SiliconCircuitAssembly",t.visible=!0;const s=[],o=[],n=k=>(s.push(k),k),a=k=>(o.push(k),k),i=new Ne,r=new Ne,p=new Ne,h=new Ne,d=new Ne;d.userData.skipMorphSample=!0,d.userData.skipSurfaceSample=!0;const c=new Ne;t.add(i,r,p,h,d,c);const l=Do({mode:ts.modeB,span:2.6,noiseScale:.95,edgeWidth:.04,direction:-1}),u=Yt(3.15,.36);u.holes.push(Mo(0,2.48,.62,.16,.06),Mo(0,-2.48,.62,.16,.06),Mo(2.48,0,.16,.62,.06),Mo(-2.48,0,.16,.62,.06));const m=n(new qe(u,{depth:.12,bevelEnabled:!0,bevelThickness:.035,bevelSize:.035,bevelSegments:2,curveSegments:1}));m.rotateX(-Math.PI/2);const f=a(new J({color:1381670,metalness:.88,roughness:.38,bumpMap:e.circuitBump,bumpScale:.012,emissive:new I(1315112),emissiveIntensity:.25})),y=new F(m,f);y.position.y=-.06,i.add(y);const M=Yt(3.26,.36),w=n(new qe(M,{depth:.06,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:2}));w.rotateX(-Math.PI/2);const g=a(new J({color:460557,metalness:.9,roughness:.36,normalMap:e.brushedNormal,normalScale:new A(.35,.35)})),v=new F(w,g);v.position.y=-.16,i.add(v);const b=Yt(2.24,.38);b.holes.push(Mo(1.22,1.22,.22,.22,.06),Mo(-1.22,1.22,.22,.22,.06),Mo(-1.22,-1.22,.22,.22,.06),Mo(1.22,-1.22,.22,.22,.06));const S=n(new qe(b,{depth:.09,bevelEnabled:!0,bevelThickness:.025,bevelSize:.025,bevelSegments:2}));S.rotateX(-Math.PI/2);const P=new F(S,f);P.position.y=.095,r.add(P);const T=Yt(2.18,.38);T.holes.push(Yt(2.11,.38));const x=n(new qe(T,{depth:.02,bevelEnabled:!1}));x.rotateX(-Math.PI/2);const E=a(new J({color:7231183,metalness:.72,roughness:.42,emissive:new I(7231183),emissiveIntensity:.38,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),N=new F(x,E);N.position.y=.205,r.add(N);const _=Yt(1.24,.34),R=n(new qe(_,{depth:.11,bevelEnabled:!0,bevelThickness:.022,bevelSize:.022,bevelSegments:2}));R.rotateX(-Math.PI/2);const Y=a(new J({color:1118758,metalness:.88,roughness:.42,normalMap:e.brushedNormal,normalScale:new A(.22,.22),bumpMap:e.circuitBump,bumpScale:.01,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})),G=new F(R,Y);G.position.y=.17,G.userData.morphSampleWeight=1.8,p.add(G);const ee=new Pt(Mo(0,0,.27,.27,.06).getPoints()),q=n(new qe(ee,{depth:.085,bevelEnabled:!0,bevelThickness:.014,bevelSize:.014,bevelSegments:2}));q.rotateX(-Math.PI/2);const ve=new Pt(Mo(0,0,.235,.235,.05).getPoints());ve.holes.push(Mo(0,0,.175,.175,.036));const W=n(new qe(ve,{depth:.012,bevelEnabled:!0,bevelThickness:.005,bevelSize:.005,bevelSegments:1}));W.rotateX(-Math.PI/2);const Ce=a(new J({color:1907764,metalness:.78,roughness:.22,envMapIntensity:1.65,bumpMap:e.circuitBump,bumpScale:.014,emissive:new I(5390504),emissiveIntensity:.22})),ce=a(new J({color:10920642,metalness:.92,roughness:.22,normalMap:e.brushedNormal,normalScale:new A(.3,.3),emissive:new I(7231183),emissiveIntensity:.18})),ge=[[-.36,-.36],[.36,-.36],[-.36,.36],[.36,.36]];for(const[k,ie]of ge){const Be=new F(q,Ce);Be.position.set(k,.295,ie),Be.userData.morphSampleWeight=1.8;const We=new F(W,ce);We.position.set(k,.396,ie),We.userData.morphSampleWeight=1.8,p.add(Be,We)}const j=Yt(.24,.35),B=n(new qe(j,{depth:.1,bevelEnabled:!0,bevelThickness:.014,bevelSize:.014,bevelSegments:2}));B.rotateX(-Math.PI/2);const K=Yt(.205,.35);K.holes.push(Yt(.135,.35));const we=n(new qe(K,{depth:.012,bevelEnabled:!0,bevelThickness:.005,bevelSize:.005,bevelSegments:1}));we.rotateX(-Math.PI/2);const Q=a(new J({color:2368066,metalness:.82,roughness:.24,bumpMap:e.circuitBump,bumpScale:.016,emissive:new I(8219360),emissiveIntensity:.34})),D=new F(B,Q);D.position.y=.295,D.userData.morphSampleWeight=1.8;const pe=new F(we,ce);pe.position.y=.411,pe.userData.morphSampleWeight=1.8,p.add(D,pe);const $=Yt(.935,.35),ae=n(new qe($,{depth:.056,bevelEnabled:!0,bevelThickness:.024,bevelSize:.024,bevelSegments:3}));ae.rotateX(-Math.PI/2);const V=a(new Io({color:1446699,metalness:.08,roughness:.07,reflectivity:.94,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.65,transparent:!0,opacity:1,depthWrite:!1})),X=new F(ae,V);X.position.y=.455,X.renderOrder=2,h.add(X);const te=Yt(1.03,.35);te.holes.push(Yt(.965,.35));const se=n(new qe(te,{depth:.055,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:1}));se.rotateX(-Math.PI/2);const Te=a(new J({color:3880284,metalness:.86,roughness:.42,emissive:new I(7231183),emissiveIntensity:.16,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),ue=new F(se,Te);ue.position.y=.45,h.add(ue);const Ie=H0(),Ke=n(V0()),nt=a(new J({color:11710155,metalness:.94,roughness:.22,envMapIntensity:1.55,normalMap:e.brushedNormal,normalScale:new A(.24,.24),emissive:new I(4931450),emissiveIntensity:.08})),Me=new lt(Ke,nt,Hr);Me.instanceMatrix.setUsage(Qt),Me.userData.morphSampleWeight=1.8,p.add(Me);const{root:oe,leaves:Ae}=X0(3.05,4),_e=n(Y0(oe)),Ze=a(new Rr({color:7231183,transparent:!0,opacity:.25,depthWrite:!1})),de=new Nr(_e,Ze);de.userData.skipMorphSample=!0,de.userData.skipSurfaceSample=!0,d.add(de);const Ee=q0(Ae),je=n(new Tt(.072,.026,.044));je.translate(0,.013,0);const Oe=n(new Tt(.082,.022,.036));Oe.translate(0,.011,0);const at=a(new J({color:16777215,metalness:.26,roughness:.42,emissive:new I(2629962),emissiveIntensity:.16})),ne=a(new J({color:11841737,metalness:.92,roughness:.24,normalMap:e.brushedNormal,roughnessMap:e.brushedRoughness,emissive:new I(7231183),emissiveIntensity:.1})),Mt=new lt(je,at,Es);Mt.instanceMatrix.setUsage(Qt);const he=new lt(Oe,ne,Es);he.instanceMatrix.setUsage(Qt);const Ue=new I(1776170),H=new I(2630973),xe=new I(3551064);for(let k=0;k<Ee.length;k++)Ee[k].isComputePillar?gs.copy(H).lerp(xe,k%5*.2):gs.copy(Ue).lerp(H,k%4*.22),Mt.setColorAt(k,gs);Mt.instanceColor&&(Mt.instanceColor.needsUpdate=!0),r.add(Mt,he);const Je=$0(Ae),Ve=Yt(.032,.36),He=n(new qe(Ve,{depth:.011,bevelEnabled:!0,bevelThickness:.002,bevelSize:.002,bevelSegments:1}));He.rotateX(-Math.PI/2);const At=a(new J({color:16777215,metalness:.62,roughness:.28,emissive:new I(7231183),emissiveIntensity:.55})),De=new lt(He,At,qs);De.instanceMatrix.setUsage(Qt);const O=new Vo;for(let k=0;k<Je.length;k++){const ie=Je[k];O.position.set(ie.x,ie.y,ie.z),O.rotation.set(0,Math.PI*.25,0),O.scale.setScalar(ie.scale),O.updateMatrix(),De.setMatrixAt(k,O.matrix),De.setColorAt(k,ir)}De.instanceMatrix.needsUpdate=!0,De.instanceColor&&(De.instanceColor.needsUpdate=!0),r.add(De);const me=Z0(),ye=j0(),Fe=a(new ut({vertexShader:Q0,fragmentShader:K0,uniforms:{uProgress:{value:zs},uTime:{value:0},uOpacity:{value:0},uPulseBoost:{value:1},uMorphAmount:l.uMorphAmount,uMorphMode:l.uMorphMode,uMorphCenter:l.uMorphCenter,uMorphSpan:l.uMorphSpan,uMorphNoiseScale:l.uMorphNoiseScale,uMorphEdgeWidth:l.uMorphEdgeWidth,uMorphEdgeColor:l.uMorphEdgeColor,uMorphCoreColor:l.uMorphCoreColor},transparent:!0,depthWrite:!1})),re=Math.min(ar,me.length),tt=Math.min(rr,ye.length),pt=re+tt*2,st=n(new Ot(.036,.036,.014,12));st.translate(0,.007,0);const Nt=a(new J({color:12104910,metalness:.92,roughness:.22,envMapIntensity:1.45,normalMap:e.brushedNormal,normalScale:new A(.25,.25),emissive:new I(7231183),emissiveIntensity:.14})),Le=new lt(st,Nt,pt),Pe=new Vo,Ge=[];let Dt=0;for(let k=0;k<re;k++){const Be=k%4===1||k%4===2?.022:.015,We=me[k],le=new $o(We,28,Be,6,!1),Xe=le.getAttribute("position").count,ft=k/ar*1.7+k%2*.35,Vt=k%2===0?1:-1;le.setAttribute("aPhase",new Qe(new Float32Array(Xe).fill(ft),1)),le.setAttribute("aDirection",new Qe(new Float32Array(Xe).fill(Vt),1)),le.setAttribute("aLayer",new Qe(new Float32Array(Xe).fill(0),1)),Ge.push(le);const ct=We.getPoint(1);Pe.position.set(ct.x,ks(ct.x,ct.z)-.001,ct.z),Pe.rotation.set(0,0,0),Pe.scale.set(1,1,1),Pe.updateMatrix(),Le.setMatrixAt(Dt++,Pe.matrix)}for(let k=0;k<tt;k++){const ie=ye[k],Be=new $o(ie,22,.016,6,!1),We=Be.getAttribute("position").count,le=k/rr*2.1+.18,Xe=k%2===0?1:-1;Be.setAttribute("aPhase",new Qe(new Float32Array(We).fill(le),1)),Be.setAttribute("aDirection",new Qe(new Float32Array(We).fill(Xe),1)),Be.setAttribute("aLayer",new Qe(new Float32Array(We).fill(1),1)),Ge.push(Be);const ft=ie.getPoint(0),Vt=ie.getPoint(1);for(const ct of[ft,Vt]){const Ct=ks(ct.x,ct.z)-.002,et=Math.max(.02,ct.y-Ct);Pe.position.set(ct.x,Ct,ct.z),Pe.rotation.set(0,0,0),Pe.scale.set(.68,et/.014,.68),Pe.updateMatrix(),Le.setMatrixAt(Dt++,Pe.matrix)}}if(Ge.length>0){const k=n(so(Ge,!1));for(const Be of Ge)Be.dispose();const ie=new F(k,Fe);c.add(ie)}Le.instanceMatrix.needsUpdate=!0,i.add(Le);const dt=[{mat:f,baseEmissive:.25},{mat:g,baseEmissive:0},{mat:E,baseEmissive:.38},{mat:Y,baseEmissive:0},{mat:Ce,baseEmissive:.22},{mat:ce,baseEmissive:.18},{mat:Q,baseEmissive:.34},{mat:Te,baseEmissive:.16},{mat:nt,baseEmissive:.08},{mat:at,baseEmissive:.16},{mat:ne,baseEmissive:.1},{mat:At,baseEmissive:.55},{mat:Nt,baseEmissive:.14}];for(const k of dt)k.mat.transparent=!1,k.mat.depthWrite=!0;const xt=dt.map(k=>k.mat).filter(k=>k!==f);Ki(xt,l,"silicon-v2");const rt={uClockTime:{value:0},uClockBoost:{value:.85}};be(f,l,"silicon-wafer");const yt=f.onBeforeCompile;f.customProgramCacheKey=()=>"silicon-wafer-morph-v2",f.onBeforeCompile=(k,ie)=>{yt.call(f,k,ie),k.uniforms.uClockTime=rt.uClockTime,k.uniforms.uClockBoost=rt.uClockBoost,k.fragmentShader=k.fragmentShader.replace("#include <common>",`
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
        `)},f.needsUpdate=!0;const Ut={uCapReveal:{value:1}};be(V,l,"silicon-glass");const Jt=V.onBeforeCompile;V.customProgramCacheKey=()=>"silicon-glass-morph-v2",V.onBeforeCompile=(k,ie)=>{Jt.call(V,k,ie),k.uniforms.uCapReveal=Ut.uCapReveal,k.vertexShader=k.vertexShader.replace("#include <common>",`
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
        `)},V.needsUpdate=!0;const wt=new Vo;let Bt=-1;function fe(k,ie,Be,We){const le=k>=z0&&k<=W0;if(t.visible=le,!le)return;const Xe=Se((k-ts.pStart)/(ts.pEnd-ts.pStart)),ft=io(Xe).assembleB,Vt=Se((k-vs.pStart)/(vs.pEnd-vs.pStart)),ct=io(Vt).dissolveA,Ct=Ft(ts.pStart,ts.pEnd,k),et=ke(zs,sr,k),lo=Ft(zs,sr,k),co=Se((k-nr)/(G0-nr)),ho=Ft(vs.pStart,vs.pEnd,k),uo=Se((1.6-window.innerWidth/window.innerHeight)/.27),Wt=We?.52:.73-.12*uo,nn=it(.92,1,Ct),bo=it(1,.96,ho),Eo=Wt*nn*bo;t.scale.setScalar(Eo);const Dn=We?0:it(.56,.78,lo),Ln=We?it(.62,.56,lo):it(.28,.42,lo),Gn=it(-.14,0,Ct),zn=Math.sin(ie*.55)*.032*lo*(1-ho);t.position.set(it(Dn,0,ho*.35),it(Ln,We?.42:.24,ho*.55)+zn,Gn);const Z=ds(k),Re=(Be.active?1:.45)*Z,ot=Be.smoothX*Re,Ht=Be.smoothY*Re,It=it(.22,.4,lo);t.rotation.x=it(It,.3,ho)+Ht*.09;const So=it(-.34,.44,co)+Math.sin(ie*.22)*.04;t.rotation.y=So+ot*.14,t.rotation.z=it(.03,0,lo)-ot*.03;const Ro=ke(zs,.506,k),bt=ke(zs,.514,k);if(i.scale.y=it(.55,1,Ro),r.scale.y=it(.42,1,bt),r.position.y=it(-.04,0,bt),p.scale.y=it(.46,1,et),p.position.y=it(-.08,0,et),h.position.y=it(.18,0,et)+Math.sin(ie*.9)*.008*et,h.scale.setScalar(it(.92,1,et)),d.scale.setScalar(it(.9,1,bt)),c.scale.y=it(.45,1,et),Math.abs(et-Bt)>1e-4){Bt=et;for(let ze=0;ze<Ee.length;ze++){const Et=Ee[ze],No=ze/Es*.35,Po=ke(No,1,et),fo=Et.scale,Qo=fo*Math.max(.08,Po);wt.position.set(Et.x,Et.baseY,Et.z),wt.rotation.set(0,Et.rotationY,0),wt.scale.set(fo,Qo,fo),wt.updateMatrix(),Mt.setMatrixAt(ze,wt.matrix),he.setMatrixAt(ze,wt.matrix)}Mt.instanceMatrix.needsUpdate=!0,he.instanceMatrix.needsUpdate=!0;for(let ze=0;ze<Ie.length;ze++){const Et=Ie[ze],No=Et.phase*.32,Po=ke(No,1,et),fo=Et.scale,Qo=fo*Math.max(.06,Po);wt.position.set(Et.x,Et.y,Et.z),wt.rotation.set(0,Et.rotationY,0),wt.scale.set(fo,Qo,fo),wt.updateMatrix(),Me.setMatrixAt(ze,wt.matrix)}Me.instanceMatrix.needsUpdate=!0}const po=co*6.283185+ie*1.15;for(let ze=0;ze<Je.length;ze++){const Et=Je[ze],No=Math.sin(po-Et.phase*6.283185-Et.radialNorm*2.6)*.5+.5,Po=No*No*No;gs.copy(ir).lerp(O0,Po*.85),Po>.72&&gs.lerp(U0,(Po-.72)*2.2),De.setColorAt(ze,gs)}De.instanceColor&&(De.instanceColor.needsUpdate=!0),k<.56?(l.uMorphMode.value=ts.modeB,l.uMorphAmount.value=1-ft,l.uMorphDirection.value=-1):(l.uMorphMode.value=vs.modeA,l.uMorphAmount.value=ct,l.uMorphDirection.value=1),l.uMorphCenter.value.copy(t.position),rt.uClockTime.value=ie,rt.uClockBoost.value=.75+.35*Math.sin(co*Math.PI);const Lt=it(.75,1.18,ke(.495,.535,k));Fe.uniforms.uProgress.value=k,Fe.uniforms.uTime.value=ie,Fe.uniforms.uOpacity.value=Se(et*1.1),Fe.uniforms.uPulseBoost.value=Lt,c.visible=et>.002&&l.uMorphAmount.value<.999;const mo=.25*(ft*(1-ct))*bt;d.visible=mo>.002,d.visible&&(Ze.opacity=mo),Ut.uCapReveal.value=it(.55,1,et),X.visible=l.uMorphAmount.value<.999;const To=.9+.14*Math.sin(ie*1.4);for(const ze of dt)ze.baseEmissive>0&&(ze.mat.emissiveIntensity=ze.baseEmissive*To)}function mt(){for(const k of s)k.dispose();for(const k of o)k.dispose();s.length=0,o.length=0}return{group:t,update:fe,dispose:mt}}const os=new z,Ms=new z,ys=new z,lr=new z,cr=new z,Ws=new z,Mn=new z,Os=new z,Zn=new Fo,jn=new Fo,zo=new Fo,Qn=new Fo,hr=1e-6,ec=1e-9,ur=1e-9,tc=1e-6,oc=1e-8,Ks=.5,yn=1024,sc=.6180339887;function nc(e){let t=e>>>0;return()=>{t=t+1831565813|0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function Oo(e){const t=e.elements;for(let s=0;s<16;s++)if(!Number.isFinite(t[s]))return!1;return!0}function Kn(e){return Number.isFinite(e.x)&&Number.isFinite(e.y)&&Number.isFinite(e.z)}function ac(e){return Number.isFinite(e)?e<=0?0:e>=1?1:e:.5}function rc(e,t){let s=Math.abs(e|0),o=Math.abs(t|0);for(;o!==0;){const n=s%o;s=o,o=n}return s}function ic(e){var t,s;return!e.visible||((t=e.userData)==null?void 0:t.skipMorphSample)===!0||((s=e.userData)==null?void 0:s.skipSurfaceSample)===!0}function lc(e){var s;const t=(s=e.userData)==null?void 0:s.morphSampleWeight;return typeof t=="number"&&Number.isFinite(t)?t>0?t:0:1}function cc(e){return{vertices:new Float32Array(yn*9),normals:new Float32Array(yn*3),areas:new Float64Array(yn),count:0,capacity:yn,totalArea:0}}function hc(e){if(e.count<e.capacity)return;const t=e.capacity*2,s=new Float32Array(t*9);if(s.set(e.vertices),e.vertices=s,e.normals.length>0){const n=new Float32Array(t*3);n.set(e.normals),e.normals=n}const o=new Float64Array(t);o.set(e.areas),e.areas=o,e.capacity=t}function pr(e,t,s,o,n){if(o<=0)return;const a=e.attributes.position;if(!a||a.itemSize<3||a.count<3)return;const i=a.count,r=e.index,p=Math.floor(r?r.count/3:i/3);if(p<=0)return;const h=n.normals.length>0,d=s<0;for(let c=0;c<p;c++){const l=c*3,u=r?r.getX(l):l,m=r?r.getX(l+1):l+1,f=r?r.getX(l+2):l+2;if(u<0||u>=i||m<0||m>=i||f<0||f>=i||(os.fromBufferAttribute(a,u).applyMatrix4(t),Ms.fromBufferAttribute(a,m).applyMatrix4(t),ys.fromBufferAttribute(a,f).applyMatrix4(t),!Kn(os)||!Kn(Ms)||!Kn(ys)))continue;lr.subVectors(Ms,os),cr.subVectors(ys,os),Ws.crossVectors(lr,cr);const y=Ws.length(),M=.5*y;if(!Number.isFinite(M)||M<=ur)continue;const w=M*o;if(!Number.isFinite(w)||w<=ur)continue;hc(n);const g=n.count*9;if(n.vertices[g]=os.x,n.vertices[g+1]=os.y,n.vertices[g+2]=os.z,n.vertices[g+3]=Ms.x,n.vertices[g+4]=Ms.y,n.vertices[g+5]=Ms.z,n.vertices[g+6]=ys.x,n.vertices[g+7]=ys.y,n.vertices[g+8]=ys.z,h){const v=n.count*3;if(y>tc){const b=(d?-1:1)/y;n.normals[v]=Ws.x*b,n.normals[v+1]=Ws.y*b,n.normals[v+2]=Ws.z*b}else n.normals[v]=0,n.normals[v+1]=1,n.normals[v+2]=0}n.totalArea+=w,n.areas[n.count]=n.totalArea,n.count+=1}}function Xr(e,t,s){if(ic(e))return;const o=lc(e);if(o>0){const a=e;if(a.isInstancedMesh){const i=a.geometry,r=a.instanceMatrix;if(i&&r&&Oo(a.matrixWorld)){const p=Math.min(a.count,r.count);for(let h=0;h<p;h++){if(a.getMatrixAt(h,Zn),!Oo(Zn)||(jn.multiplyMatrices(a.matrixWorld,Zn),!Oo(jn))||(zo.multiplyMatrices(t,jn),!Oo(zo)))continue;const d=zo.determinant();!Number.isFinite(d)||Math.abs(d)<hr||pr(i,zo,d,o,s)}}}else{const i=e;if(i.isMesh&&i.geometry&&Oo(i.matrixWorld)&&(zo.multiplyMatrices(t,i.matrixWorld),Oo(zo))){const r=zo.determinant();Number.isFinite(r)&&Math.abs(r)>=hr&&pr(i.geometry,zo,r,o,s)}}}const n=e.children;for(let a=0;a<n.length;a++)Xr(n[a],t,s)}function uc(e,t,s,o,n){const a=Number.isFinite(o.x)?o.x:0,i=Number.isFinite(o.y)?o.y:0,r=Number.isFinite(o.z)?o.z:0;for(let p=0;p<s;p++){const h=n()*2-1,d=n()*Math.PI*2,c=Math.sqrt(Math.max(0,1-h*h)),l=c*Math.cos(d),u=h,m=c*Math.sin(d),f=p*3;e[f]=a+Ks*l,e[f+1]=i+Ks*u,e[f+2]=r+Ks*m,t&&(t[f]=l,t[f+1]=u,t[f+2]=m)}}function dr(e,t,s,o,n,a,i=!0){const r=Number.isFinite(t)?Math.max(0,Math.floor(t)):0;if(r===0)return{positions:new Float32Array(0),normals:new Float32Array(0),fields:new Float32Array(0),center:new z,rmsRadius:0};const p=nc(s),h=new Float32Array(r*3),d=new Float32Array(r*3),c=new Float32Array(r);e.updateMatrixWorld(!0),Oo(e.matrixWorld)&&Math.abs(e.matrixWorld.determinant())>=ec?Qn.copy(e.matrixWorld).invert():Qn.identity();const l=cc();Xr(e,Qn,l);const u=new z;let m=Ks;if(l.count===0||l.totalArea<=oc||!Number.isFinite(l.totalArea))uc(h,d,r,u,p);else{const y=l.areas,M=l.vertices,w=l.normals,g=l.count,v=l.totalArea;let b=0,S=0,P=0;for(let N=0;N<r;N++){const _=p()*v;let R=0,Y=g-1;for(;R<Y;){const Q=R+Y>>>1;y[Q]<_?R=Q+1:Y=Q}const G=p(),ee=p(),q=Math.sqrt(G),ve=1-q,W=q*(1-ee),Ce=q*ee,ce=R*9,ge=R*3,j=N*3,B=ve*M[ce]+W*M[ce+3]+Ce*M[ce+6],K=ve*M[ce+1]+W*M[ce+4]+Ce*M[ce+7],we=ve*M[ce+2]+W*M[ce+5]+Ce*M[ce+8];h[j]=B,h[j+1]=K,h[j+2]=we,d[j]=w[ge],d[j+1]=w[ge+1],d[j+2]=w[ge+2],b+=B,S+=K,P+=we}const T=1/r;u.set(b*T,S*T,P*T);let x=0;for(let N=0;N<r;N++){const _=N*3,R=h[_]-u.x,Y=h[_+1]-u.y,G=h[_+2]-u.z;x+=R*R+Y*Y+G*G}const E=Math.sqrt(x*T);m=Number.isFinite(E)&&E>1e-4?E:Ks}const f=i&&Oo(e.matrixWorld);f?Os.copy(u).applyMatrix4(e.matrixWorld):Os.copy(u);for(let y=0;y<r;y++){const M=y*3;let w=h[M],g=h[M+1],v=h[M+2];f&&(Mn.set(w,g,v).applyMatrix4(e.matrixWorld),w=Mn.x,g=Mn.y,v=Mn.z);const b=Vi(w,g,v,Os.x,Os.y,Os.z,n,o),S=Ui(w*a,g*a,v*a)*.24;c[y]=ac(b+S)}return{positions:h,normals:d,fields:c,center:u,rmsRadius:m}}function pc(e,t,s){const o=Math.min(Number.isFinite(s)?Math.max(0,Math.floor(s)):0,Math.floor(e.positions.length/3),Math.floor(t.positions.length/3),e.fields.length,t.fields.length);if(o===0)return{posA:new Float32Array(0),normA:new Float32Array(0),posB:new Float32Array(0),normB:new Float32Array(0),phase:new Float32Array(0)};const n=new Float64Array(o),a=new Float64Array(o),i=new Int32Array(o),r=new Int32Array(o),p=1/(Math.PI*2),h=e.center.x,d=e.center.z,c=t.center.x,l=t.center.z;for(let g=0;g<o;g++){const v=g*3,b=Math.atan2(e.positions[v+2]-d,e.positions[v]-h)*p,S=Math.atan2(t.positions[v+2]-l,t.positions[v]-c)*p;n[g]=4*e.fields[g]+.45*b,a[g]=4*(1-t.fields[g])+.45*S,i[g]=g,r[g]=g}i.sort((g,v)=>n[g]-n[v]),r.sort((g,v)=>a[g]-a[v]);let u=Math.max(1,Math.round(o*sc));if(o>1)for(;rc(u,o)!==1;)u=(u+1)%o,u===0&&(u=1);else u=1;const m=new Float32Array(o*3),f=new Float32Array(o*3),y=new Float32Array(o*3),M=new Float32Array(o*3),w=new Float32Array(o*2);for(let g=0;g<o;g++){const v=g*u%o,b=i[g],S=r[g],P=v*3,T=b*3,x=S*3;m[P]=e.positions[T],m[P+1]=e.positions[T+1],m[P+2]=e.positions[T+2],f[P]=e.normals[T],f[P+1]=e.normals[T+1],f[P+2]=e.normals[T+2],y[P]=t.positions[x],y[P+1]=t.positions[x+1],y[P+2]=t.positions[x+2],M[P]=t.normals[x],M[P+1]=t.normals[x+1],M[P+2]=t.normals[x+2];const E=.22+.25*e.fields[b],N=Math.min(.985,Math.max(.54+.24*(1-t.fields[S]),E+.26)),_=v*2;w[_]=E,w[_+1]=N}return{posA:m,normA:f,posB:y,normB:M,phase:w}}const Zt=1600,dc=1050,mc=720,la=900,fc=550,vc=420,Us=ht.length,Jn=.885,gc=2.6,Mc=3.6,mr={x:0,y:0,smoothX:0,smoothY:0,active:!1},yc=new I("#1A1830"),wc=new I("#3C3A5C"),bc=new I("#6E56CF"),Sc=new I("#B8B4D8");function Tc(e){let t=e>>>0;return()=>{t=t+1831565813|0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function Pc(e,t){return t||e>=2?mc:e>=1?dc:Zt}function Ac(e,t){return t||e>=2?vc:e>=1?fc:la}function fr(e,t,s){if(t.setFromObject(e),t.isEmpty())return 3;t.getSize(s);const o=s.length()*.5;return!Number.isFinite(o)||o<.1?3:Math.min(Mc,Math.max(gc,o))}function xc(){const e=[0,0,.35],t=[.5,0,-.02],s=[0,0,-.35],o=[-.5,0,-.02],n=[0,.155,.12],a=[0,.125,-.14],i=[0,-.085,.11],r=[0,-.068,-.13],p=[[e,t,n],[t,a,n],[t,s,a],[s,o,a],[o,n,a],[o,e,n],[t,e,i],[r,t,i],[s,t,r],[o,s,r],[i,o,r],[e,o,i]],h=new Float32Array(p.length*9),d=new Float32Array(p.length*6),c=new z,l=new z,u=new z,m=new z,f=new z,y=new z,M=new z;for(let g=0;g<p.length;g++){const v=p[g];if(c.set(v[0][0],v[0][1],v[0][2]),l.set(v[1][0],v[1][1],v[1][2]),u.set(v[2][0],v[2][1],v[2][2]),m.subVectors(l,c),f.subVectors(u,c),y.crossVectors(m,f),M.addVectors(c,l).add(u).multiplyScalar(1/3),y.dot(M)<0){const P=l.x,T=l.y,x=l.z;l.copy(u),u.set(P,T,x)}const b=g*9;h[b]=c.x,h[b+1]=c.y,h[b+2]=c.z,h[b+3]=l.x,h[b+4]=l.y,h[b+5]=l.z,h[b+6]=u.x,h[b+7]=u.y,h[b+8]=u.z;const S=g*6;d[S]=c.x+.5,d[S+1]=(c.z+.35)/.7,d[S+2]=l.x+.5,d[S+3]=(l.z+.35)/.7,d[S+4]=u.x+.5,d[S+5]=(u.z+.35)/.7}const w=new ro;return w.setAttribute("position",new Qe(h,3)),w.setAttribute("uv",new Qe(d,2)),w.computeVertexNormals(),w.computeBoundingSphere(),w}const Yr=`
${Oi}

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
`,Cc=`
${Yr}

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
`,Ic=`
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
`,Ec=`
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Rc=`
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
`,Nc=`
varying vec2 vRingPos;

void main() {
  vRingPos = position.xy;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,kc=`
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
`;function Bc(e,t){const s=e.aPosA.array,o=e.aNormA.array,n=e.aPosB.array,a=e.aNormB.array,i=e.aPhase.array,r=e.aSeed.array;for(let p=0;p<Zt;p++){const h=t()*2-1,d=t()*Math.PI*2,c=Math.sqrt(Math.max(0,1-h*h)),l=c*Math.cos(d),u=h,m=c*Math.sin(d),f=p*3;s[f]=l,s[f+1]=u,s[f+2]=m,o[f]=l,o[f+1]=u,o[f+2]=m,n[f]=l,n[f+1]=u,n[f+2]=m,a[f]=l,a[f+1]=u,a[f+2]=m;const y=p*2,M=.02+t()*.45;i[y]=M,i[y+1]=Math.min(.985,M+.36+t()*.14);const w=p*4;r[w]=t(),r[w+1]=t(),r[w+2]=t(),r[w+3]=t()}e.aPosA.needsUpdate=!0,e.aNormA.needsUpdate=!0,e.aPosB.needsUpdate=!0,e.aNormB.needsUpdate=!0,e.aPhase.needsUpdate=!0,e.aSeed.needsUpdate=!0}function _c(e){const t=new Ne;t.name="TransitionBridgeAssembly",t.visible=!0;const s={uSrcMatrix:{value:new Fo},uSrcNormalMat:{value:new In},uDstMatrix:{value:new Fo},uDstNormalMat:{value:new In},uMorphT:{value:0},uBridgeActive:{value:0},uTime:{value:0},uTorsion:{value:0},uRadialBurst:{value:0},uCurlAmp:{value:.45},uPivotCenter:{value:new z},uFlowAxis:{value:new z(0,1,0)},uPointer:{value:new A(0,0)},uShardScale:{value:1}},o=new J({color:16777215,metalness:.86,roughness:.22,envMapIntensity:1.85,normalMap:e.brushedNormal,normalScale:new A(.18,.18),roughnessMap:e.brushedRoughness,transparent:!1,depthWrite:!0,dithering:!0});o.customProgramCacheKey=()=>"morph-pbr-shards-v1",o.onBeforeCompile=B=>{B.uniforms.uSrcMatrix=s.uSrcMatrix,B.uniforms.uSrcNormalMat=s.uSrcNormalMat,B.uniforms.uDstMatrix=s.uDstMatrix,B.uniforms.uDstNormalMat=s.uDstNormalMat,B.uniforms.uMorphT=s.uMorphT,B.uniforms.uBridgeActive=s.uBridgeActive,B.uniforms.uTime=s.uTime,B.uniforms.uTorsion=s.uTorsion,B.uniforms.uRadialBurst=s.uRadialBurst,B.uniforms.uCurlAmp=s.uCurlAmp,B.uniforms.uPivotCenter=s.uPivotCenter,B.uniforms.uFlowAxis=s.uFlowAxis,B.uniforms.uPointer=s.uPointer,B.uniforms.uShardScale=s.uShardScale,B.vertexShader=B.vertexShader.replace("#include <common>",`
#include <common>
${Yr}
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
`),B.fragmentShader=B.fragmentShader.replace("#include <common>",`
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
`)};const n=new ut({uniforms:{...s},vertexShader:Cc,fragmentShader:Ic,transparent:!0,depthWrite:!1,blending:jt,side:is});Object.assign(n.uniforms,s);const a=xc(),i=a.getAttribute("position"),r=a.getAttribute("normal"),p=a.getAttribute("uv"),h=new ao(1,1),d=h.getAttribute("position"),c=h.getAttribute("normal"),l=h.getAttribute("uv"),u=h.getIndex(),m=new Fo().identity(),f=[];for(let B=0;B<Us;B++){const K=Tc(1380014678+B*2654435761),we=new ms(new Float32Array(Zt*3),3),Q=new ms(new Float32Array(Zt*3),3),D=new ms(new Float32Array(Zt*3),3),pe=new ms(new Float32Array(Zt*3),3),$=new ms(new Float32Array(Zt*2),2),ae=new ms(new Float32Array(Zt*4),4),V=new ro;V.setAttribute("position",i),V.setAttribute("normal",r),V.setAttribute("uv",p),V.setAttribute("aPosA",we),V.setAttribute("aNormA",Q),V.setAttribute("aPosB",D),V.setAttribute("aNormB",pe),V.setAttribute("aPhase",$),V.setAttribute("aSeed",ae),V.boundingSphere=new va(new z,100);const X=new ro;X.setAttribute("position",d),X.setAttribute("normal",c),X.setAttribute("uv",l),u&&X.setIndex(u),X.setAttribute("aPosA",we),X.setAttribute("aNormA",Q),X.setAttribute("aPosB",D),X.setAttribute("aNormB",pe),X.setAttribute("aPhase",$),X.setAttribute("aSeed",ae),X.boundingSphere=new va(new z,100);const te=new lt(V,o,Zt);te.name=`TransitionBridgeShards_${B}`,te.frustumCulled=!1,te.castShadow=!1,te.receiveShadow=!1,te.visible=!0;const se=new lt(X,n,la);se.name=`TransitionBridgeStreaks_${B}`,se.frustumCulled=!1,se.castShadow=!1,se.receiveShadow=!1,se.visible=!0;for(let ue=0;ue<Zt;ue++){te.setMatrixAt(ue,m);const Ie=K();Ie<.5?te.setColorAt(ue,yc):Ie<.75?te.setColorAt(ue,wc):Ie<.9?te.setColorAt(ue,bc):te.setColorAt(ue,Sc)}te.instanceMatrix.needsUpdate=!0,te.instanceColor&&(te.instanceColor.needsUpdate=!0);for(let ue=0;ue<la;ue++)se.setMatrixAt(ue,m);se.instanceMatrix.needsUpdate=!0;const Te={shardMesh:te,streakMesh:se,shardGeo:V,streakGeo:X,aPosA:we,aNormA:Q,aPosB:D,aNormB:pe,aPhase:$,aSeed:ae,srcCenterLocal:new z,dstCenterLocal:new z,srcSpan:3,dstSpan:3,captured:!1};Bc(Te,K),f.push(Te),t.add(te),t.add(se)}const y=new ao(14,14),M=new ut({uniforms:{uAlpha:{value:0},uMorphT:{value:0},uTime:{value:0}},vertexShader:Ec,fragmentShader:Rc,transparent:!0,depthWrite:!1,blending:jt,side:is}),w=new F(y,M);w.name="TransitionBridgePedestalCaustic",w.rotation.x=-Math.PI*.5,w.frustumCulled=!1,w.visible=!0,t.add(w);const g=new Ar(.985,1,72),v=new ut({uniforms:{uAlpha:{value:0},uMorphT:{value:0},uTime:{value:0}},vertexShader:Nc,fragmentShader:kc,transparent:!0,depthWrite:!1,blending:jt,side:is}),b=new F(g,v);b.name="TransitionBridgeVernierArc",b.frustumCulled=!1,b.visible=!0,t.add(b);const S=new xi,P=new z,T=new z,x=new z,E=new z,N=new z,_=new z(0,0,1),R=new Rs,Y=new Rs,G=[];let ee=[],q=0;function ve(B){q=Number.isFinite(B)?Math.max(0,Math.floor(B)):0}function W(){for(let B=0;B<Us;B++)f[B].shardMesh.visible=!1,f[B].streakMesh.visible=!1;w.visible=!1,b.visible=!1}function Ce(B,K){const we=ce(B,K);for(;!we.next().done;);}function*ce(B,K,we){var Q;if(ee=B,B.length!==0){G.length=B.length;for(let D=0;D<B.length;D++)G[D]=((Q=B[D])==null?void 0:Q.group.visible)??!1;for(let D=0;D<Us;D++){if(we!==void 0&&D!==we)continue;const pe=ht[D],$=f[D],ae=B[pe.srcIndex],V=B[pe.dstIndex];if(!ae||!V){$.captured=!1;continue}ae.group.visible=!0,ae.update(pe.srcP,0,mr,K),ae.group.updateMatrixWorld(!0);const X=fr(ae.group,S,P),te=dr(ae.group,Zt,2e3+D*2,pe.modeA,X,.95,!0);yield,V.group.visible=!0,V.update(pe.dstP,0,mr,K),V.group.updateMatrixWorld(!0);const se=fr(V.group,S,P),Te=dr(V.group,Zt,2e3+D*2+1,pe.modeB,se,.95,!0),ue=pc(te,Te,Zt);$.aPosA.array.set(ue.posA),$.aNormA.array.set(ue.normA),$.aPosB.array.set(ue.posB),$.aNormB.array.set(ue.normB),$.aPhase.array.set(ue.phase),$.aPosA.needsUpdate=!0,$.aNormA.needsUpdate=!0,$.aPosB.needsUpdate=!0,$.aNormB.needsUpdate=!0,$.aPhase.needsUpdate=!0,$.srcCenterLocal.copy(te.center),$.dstCenterLocal.copy(Te.center),$.srcSpan=X,$.dstSpan=se,$.captured=!0,yield}for(let D=0;D<B.length;D++)B[D]&&(B[D].group.visible=G[D])}}function ge(B,K,we,Q){const D=Se(Number.isFinite(B)?B:0),pe=ha(D);if(!pe){W(),t.visible=!1;return}const{bridge:$,localT:ae}=pe,V=$.id,X=f[V],te=ee[$.srcIndex],se=ee[$.dstIndex];if(!(X!=null&&X.captured)||!te||!se){W(),t.visible=!1;return}const Te=ke(0,.08,ae)*(1-ke(.92,1,ae));if(Te<=.002){W(),t.visible=!1;return}t.visible=!0;const ue=Pc(q,Q),Ie=Ac(q,Q);for(let _e=0;_e<Us;_e++){const Ze=_e===V;f[_e].shardMesh.visible=Ze,f[_e].streakMesh.visible=Ze}X.shardMesh.count=ue,X.streakMesh.count=Ie,te.group.updateWorldMatrix(!0,!1),se.group.updateWorldMatrix(!0,!1);const Ke=te.group.matrixWorld,nt=se.group.matrixWorld;s.uSrcMatrix.value.copy(Ke),s.uSrcNormalMat.value.getNormalMatrix(Ke),s.uDstMatrix.value.copy(nt),s.uDstNormalMat.value.getNormalMatrix(nt),T.copy(X.srcCenterLocal).applyMatrix4(Ke),x.copy(X.dstCenterLocal).applyMatrix4(nt),s.uPivotCenter.value.addVectors(T,x).multiplyScalar(.5),E.lerpVectors(T,x,ae),N.set($.flowAxis[0],$.flowAxis[1],$.flowAxis[2]),N.lengthSq()>1e-6?N.normalize():N.set(0,1,0),s.uFlowAxis.value.copy(N),s.uMorphT.value=ae,s.uBridgeActive.value=Te,s.uTime.value=K,s.uTorsion.value=$.torsion,s.uRadialBurst.value=$.radialBurst,s.uCurlAmp.value=Q?.36:.46,s.uPointer.value.set(we.smoothX,we.smoothY),s.uShardScale.value=Q?1.7:1.6;const Me=D<=Jn;if(w.visible=Me,Me){const _e=1-ke(Jn-.045,Jn,D);w.position.set(E.x,E.y-2.3,E.z),M.uniforms.uAlpha.value=Math.min(.22,Te*_e*.22),M.uniforms.uMorphT.value=ae,M.uniforms.uTime.value=K}b.visible=!0;const oe=.5*(X.srcSpan+X.dstSpan),Ae=Math.max(1.35,Math.min(3.15,oe*(.68+.1*Math.sin(ae*Math.PI))));b.position.copy(E),b.scale.setScalar(Ae),R.setFromUnitVectors(_,N),Y.setFromAxisAngle(_,K*.12+ae*Math.PI*.5),b.quaternion.multiplyQuaternions(R,Y),v.uniforms.uAlpha.value=Math.min(.26,Te*.26),v.uniforms.uMorphT.value=ae,v.uniforms.uTime.value=K}function j(){for(let B=0;B<Us;B++){const K=f[B];K.shardGeo.dispose(),K.streakGeo.dispose(),K.shardMesh.dispose(),K.streakMesh.dispose()}a.dispose(),h.dispose(),o.dispose(),n.dispose(),y.dispose(),M.dispose(),g.dispose(),v.dispose()}return{group:t,captureKeyframes:Ce,captureKeyframeSteps:ce,update:ge,setQualityTier:ve,dispose:j}}const Fc=`
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Dc=`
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
`;function Lc(){const e=new ut({name:"TransitionPostPass",uniforms:{tDiffuse:{value:null},uEnergy:{value:0},uVelocity:{value:0},uTime:{value:0},uAspect:{value:1}},vertexShader:Fc,fragmentShader:Dc,depthTest:!1,depthWrite:!1}),t=new _r(e);return t.enabled=!1,t}class Gc extends Bs{constructor(s,o,n,a){var i;super();U(this,"target");U(this,"copy");U(this,"quad");this.scene=s,this.camera=o,this.needsSwap=!1,this.target=n>0?new rs(1,1,{type:a,samples:n}):null,this.copy=new ut({uniforms:{tDiffuse:{value:((i=this.target)==null?void 0:i.texture)??null},opacity:{value:1}},vertexShader:Rn.vertexShader,fragmentShader:Rn.fragmentShader,blending:Sr,depthTest:!1,depthWrite:!1}),this.quad=new Fn(this.copy)}setSize(s,o){var n;(n=this.target)==null||n.setSize(s,o)}render(s,o,n){const a=s.autoClear;s.autoClear=!1,s.setRenderTarget(this.target??n),s.clear(),s.render(this.scene,this.camera),this.target&&(s.setRenderTarget(n),this.quad.render(s)),s.autoClear=a}dispose(){var s;(s=this.target)==null||s.dispose(),this.copy.dispose(),this.quad.dispose()}}const As=[{progress:0,color:new I("#07070D"),fogDensity:.05},{progress:.23,color:new I("#0B0D1D"),fogDensity:.052},{progress:.37,color:new I("#0D0F23"),fogDensity:.056},{progress:.5,color:new I("#121026"),fogDensity:.06},{progress:.62,color:new I("#0D0D20"),fogDensity:.058},{progress:.755,color:new I("#0D0D20"),fogDensity:.058},{progress:.76,color:new I("#0C0C1A"),fogDensity:.048},{progress:.89,color:new I("#0C0C1A"),fogDensity:.044},{progress:1,color:new I("#090914"),fogDensity:.024}],Vs=[{progress:0,color:new I("#6E56CF")},{progress:.23,color:new I("#746BE0")},{progress:.37,color:new I("#7D78EA")},{progress:.5,color:new I("#7E68DE")},{progress:.62,color:new I("#8874F2")},{progress:.755,color:new I("#8874F2")},{progress:.76,color:new I("#7C67E3")},{progress:.89,color:new I("#7A63DF")},{progress:1,color:new I("#7662DA")}],ws=new I,vr=new I;function gr(e){const t=e<0?0:e>1?1:e;return t*t*(3-2*t)}function zc(e=256,t=256){const s=document.createElement("canvas");s.width=e,s.height=t;const o=s.getContext("2d");if(o){const a=o.createImageData(e,t),i=a.data;for(let r=0;r<t;r++){const h=(r+.5)/t*2-1,d=Math.abs(h),c=r===0||r===t-1,l=Math.exp(-(h*h)/.52),u=gr((1-d)/.18),m=c?0:l*u;for(let f=0;f<e;f++){const y=(r*e+f)*4,M=f===0||f===e-1;let w=0;if(!M&&m>0){const b=(f+.5)/e*2-1,S=Math.abs(b),P=Math.exp(-(b*b)/.24),T=gr((1-S)/.2);w=P*T*m}const g=Math.max(0,Math.min(255,Math.round(w*255)));i[y]=g,i[y+1]=g,i[y+2]=g,i[y+3]=255}}o.putImageData(a,0,0)}const n=new qo(s);return n.name="StudioFeatheredSoftbox",n.colorSpace=ps,n.wrapS=En,n.wrapT=En,n.minFilter=Zo,n.magFilter=Zo,n.generateMipmaps=!1,n.needsUpdate=!0,n}function Wc(e,t,s,o,n,a){const i=new Uo({color:new I(n).multiplyScalar(a),map:t,side:is,toneMapped:!1}),r=new F(e,i);return r.scale.set(s,o,1),r}function Oc(e,t,s){const o=new Uo({color:197382,side:is,toneMapped:!1}),n=new F(e,o);return n.scale.set(t,s,1),n}function Mr(e){const t=new Br;t.background=new I("#07070D");const s=zc(256,256),o=[],n=[],a=new Tt(24,16,24),i=new Uo({color:460557,side:Ii}),r=new F(a,i);t.add(r),o.push(a),n.push(i);const p=new Tt(.45,14,18),h=new Uo({color:592147});o.push(p),n.push(h);const d=new F(p,h);d.position.set(-11.2,0,0),t.add(d);const c=new F(p,h);c.position.set(11.2,0,0),t.add(c);const l=new ao(1,1);o.push(l);const u=(q,ve,W,Ce)=>{const ce=Wc(l,s,q,ve,W,Ce);return t.add(ce),n.push(ce.material),ce},m=(q,ve)=>{const W=Oc(l,q,ve);return t.add(W),n.push(W.material),W},f=u(14,.75,"#ECEAF4",4.4);f.position.set(0,6.2,-7.8),f.lookAt(0,0,0);const y=u(12.5,2.4,"#ECEAF4",2.4);y.position.set(0,7.2,-.6),y.rotation.x=Math.PI/2;const M=u(3,10.5,"#6E56CF",2.75);M.position.set(-9.4,1,-2),M.rotation.y=Math.PI/2.2;const w=u(2.8,11,"#C4B5FD",3.5);w.position.set(9.4,1.6,-2.6),w.rotation.y=-Math.PI/2.3;const g=u(3.6,10.5,"#463F7A",1.8);g.position.set(-8.9,1.1,3.6),g.lookAt(0,.3,0);const v=u(3.6,10.5,"#524B8A",1.95);v.position.set(8.9,1.2,3.6),v.lookAt(0,.3,0);const b=42*Math.PI/180,S=7.4,P=Math.sin(b)*S,T=Math.cos(b)*S,x=m(5.5,11);x.position.set(-P,.2,T),x.lookAt(0,.2,0);const E=m(5.5,11);E.position.set(P,.2,T),E.lookAt(0,.2,0);const N=u(3.6,7.2,"#9D9AB5",1.55);N.position.set(1.6,2.8,9.6),N.lookAt(0,0,0);const _=u(3.8,5.8,"#9A96C4",1.75);_.position.set(-1.9,3.2,9.4),_.lookAt(0,0,0);const R=u(7.6,3,"#6E56CF",1.9);R.position.set(2.2,-5.8,6.4),R.lookAt(0,0,0);const Y=u(16,16,"#18142C",1);Y.position.set(0,-6.8,0),Y.rotation.x=-Math.PI/2;const G=new Ei(e),ee=G.fromScene(t,.035);for(const q of o)q.dispose();for(const q of n)q.dispose();return G.dispose(),{pmremTarget:ee,envMap:ee.texture,softboxTexture:s}}function Uc(e,t){const s=Math.max(0,Math.min(1,e));for(let n=0;n<As.length-1;n++){const a=As[n],i=As[n+1];if(s<=i.progress){const r=i.progress-a.progress||1,p=Math.max(0,Math.min(1,(s-a.progress)/r)),h=p*p*(3-2*p);return t.lerpColors(a.color,i.color,h),a.fogDensity+(i.fogDensity-a.fogDensity)*h}}const o=As[As.length-1];return t.copy(o.color),o.fogDensity}function Vc(e,t){const s=Math.max(0,Math.min(1,e));for(let o=0;o<Vs.length-1;o++){const n=Vs[o],a=Vs[o+1];if(s<=a.progress){const i=a.progress-n.progress||1,r=Math.max(0,Math.min(1,(s-n.progress)/i)),p=r*r*(3-2*r);t.lerpColors(n.color,a.color,p);return}}t.copy(Vs[Vs.length-1].color)}function Hc(e,t){let s=Mr(e);t.environment=s.envMap,t.environmentIntensity=1.25;const o=new I("#07070D"),n=new ga(460557,As[0].fogDensity);t.background=o,t.fog=n;const a=new Ma(14208767,2.4);a.position.set(5,6,-4),a.castShadow=!1,t.add(a);const i=new Ma(7231183,2.25);i.position.set(-6,2.5,-3.5),i.castShadow=!1,t.add(i);const r=new Ci(12891645,1.5,14,1.8);r.position.set(1.6,1.1,4.4),t.add(r);let p=Number.NaN,h=Number.NaN;const d=(w,g)=>{const v=Number.isFinite(w)?w:0,b=Number.isFinite(g)?g:0;Math.abs(v-p)<1e-4&&Math.abs(b-h)<1e-4||(p=v,h=b,r.position.set(v*3.5+1.6,b*2.2+1.1,4.4))};let c=Number.NaN,l=Number.NaN,u=-1,m=null;return{rebuildEnvironment:()=>{s.softboxTexture.dispose(),s.pmremTarget.dispose(),s=Mr(e),t.environment=s.envMap},keyRim:a,counterRim:i,cursorLight:r,updatePointer:d,updateAtmosphere:(w,g,v=0)=>{const b=Number.isFinite(g)?Math.max(0,Math.min(1,g)):0,S=Number.isFinite(v)?v:0;if(w===m&&Math.abs(b-c)<1e-4&&Math.abs(S-l)<.001)return;w!==m&&(u=-1,m=w),c=b,l=S;const P=Uc(b,ws),T=na(b),x=ha(b),E=x?x.localT:0,N=P+T*.012,_=ws.getHex();w.background instanceof I?_!==u&&w.background.copy(ws):(o.copy(ws),w.background=o),w.fog instanceof ga?(_!==u&&w.fog.color.copy(ws),w.fog.density=N):(n.color.copy(ws),n.density=N,w.fog=n),a.intensity=2.4+T*1.2,i.intensity=2.25+T*1.15,w.environmentIntensity=1.25+T*.33,r.intensity=1.5+T*.8,Vc(b,vr),i.color.copy(vr);const R=b*Math.PI*1.4,Y=Math.sin(E*Math.PI*2)*T*1.15,G=Math.sin(S*.65)*.08,ee=5*Math.cos(R*.25)+1.8*Math.sin(R*.5),q=6-Math.sin(R)*.85+G,ve=-4+Math.sin(R*.35)*1.1,W=Math.cos(Y),Ce=Math.sin(Y);a.position.set(ee*W-ve*Ce,q,ee*Ce+ve*W);const ce=-6*Math.cos(R*.22)-1.2*Math.sin(R*.45),ge=2.5+Math.cos(R*.7)*.75-G,j=-3.5-Math.cos(R*.3)*.9,B=Math.cos(-Y),K=Math.sin(-Y);i.position.set(ce*B-j*K,ge,ce*K+j*B),u=_},dispose:()=>{t.environment===s.envMap&&(t.environment=null);const w=[a,i,r];for(const g of w)t.remove(g),g.dispose();s.softboxTexture.dispose(),s.pmremTarget.dispose()}}}const _t=640,$t=960,qr=768,Xc=1152,L={backdropTop:"#0B0B17",backdropMid:"#131126",backdropBottom:"#090A14",coolMistPearl:"#ECEAF4",silverLavender:"#9D9AB5",smokedAmethyst:"#6E56CF",electricIris:"#9B87F5",softVioletGlow:"#C4B5FD",frameStroke:"rgba(196, 181, 253, 0.38)",hairlineSoft:"rgba(196, 181, 253, 0.26)",gridLine:"rgba(157, 154, 181, 0.22)"},Yc='"Playfair Display", "Cormorant Garamond", Georgia, "Times New Roman", serif',$e='"JetBrains Mono", "SF Mono", "Fira Code", ui-monospace, Menlo, monospace',qc='"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif',C={x:48,y:216,w:544,h:522};function $c(e,t){const s=e.createLinearGradient(0,0,0,$t);s.addColorStop(0,L.backdropTop),s.addColorStop(.48,L.backdropMid),s.addColorStop(1,L.backdropBottom),e.fillStyle=s,e.fillRect(0,0,_t,$t);const o=e.createRadialGradient(_t*.5,$t*.46,24,_t*.5,$t*.46,360);o.addColorStop(0,"rgba(110, 86, 207, 0.15)"),o.addColorStop(.55,"rgba(24, 20, 44, 0.08)"),o.addColorStop(1,"rgba(7, 7, 13, 0)"),e.fillStyle=o,e.fillRect(0,0,_t,$t);const n=e.createRadialGradient(_t*.5,$t*.5,_t*.28,_t*.5,$t*.5,$t*.64);n.addColorStop(0,"rgba(7, 7, 13, 0)"),n.addColorStop(1,"rgba(7, 7, 13, 0.52)"),e.fillStyle=n,e.fillRect(0,0,_t,$t);const a=24,i=_t-a*2,r=$t-a*2;e.strokeStyle=L.frameStroke,e.lineWidth=1,e.strokeRect(a+.5,a+.5,i-1,r-1);const p=12,h=[[a,a,1,1],[_t-a,a,-1,1],[a,$t-a,1,-1],[_t-a,$t-a,-1,-1]];e.strokeStyle="rgba(196, 181, 253, 0.78)",e.lineWidth=1.25;for(const[u,m,f,y]of h)e.beginPath(),e.moveTo(u,m+y*p),e.lineTo(u,m),e.lineTo(u+f*p,m),e.stroke(),e.beginPath(),e.moveTo(u-f*6,m),e.lineTo(u-f*2,m),e.moveTo(u,m-y*6),e.lineTo(u,m-y*2),e.stroke();e.save(),e.font=`600 18px ${$e}`,e.fillStyle=L.softVioletGlow,e.textBaseline="middle",e.textAlign="left",e.fillText(t.index,48,68),e.strokeStyle="rgba(155, 135, 245, 0.55)",e.lineWidth=1,e.beginPath(),e.moveTo(84,68),e.lineTo(132,68),e.stroke(),e.font=`500 11px ${$e}`,e.fillStyle=L.silverLavender,e.textAlign="right",e.fillText(`PLATE // ${t.index}`,_t-48,68),e.font=`700 36px ${Yc}`,e.fillStyle=L.coolMistPearl,e.textAlign="left",e.textBaseline="alphabetic",e.fillText(t.title,48,128),e.font=`500 13px ${$e}`,e.fillStyle=L.silverLavender,e.fillText(t.subtitle,49,162),e.strokeStyle=L.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(48,192.5),e.lineTo(_t-48,192.5),e.stroke(),e.strokeStyle=L.electricIris,e.lineWidth=2,e.beginPath(),e.moveTo(48,192.5),e.lineTo(96,192.5),e.stroke(),e.fillStyle="rgba(7, 7, 13, 0.48)",e.fillRect(C.x,C.y,C.w,C.h),e.strokeStyle="rgba(157, 154, 181, 0.26)",e.lineWidth=1,e.strokeRect(C.x+.5,C.y+.5,C.w-1,C.h-1);const d=7;e.strokeStyle="rgba(196, 181, 253, 0.45)";const c=[[C.x,C.y,1,1],[C.x+C.w,C.y,-1,1],[C.x,C.y+C.h,1,-1],[C.x+C.w,C.y+C.h,-1,-1]];for(const[u,m,f,y]of c)e.beginPath(),e.moveTo(u,m+y*d),e.lineTo(u,m),e.lineTo(u+f*d,m),e.stroke();e.strokeStyle=L.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(48,762.5),e.lineTo(_t-48,762.5),e.stroke(),e.font=`500 11px ${$e}`,e.fillStyle="rgba(157, 154, 181, 0.82)",e.textAlign="left",e.fillText("SYSTEM SPECIFICATION",48,796),e.fillText("ARCHITECTURE",332,796),e.font=`500 13px ${$e}`,e.fillStyle=L.coolMistPearl,e.fillText(t.metaLeft,48,822),e.fillText(t.metaRight,332,822);const l=890;e.strokeStyle="rgba(157, 154, 181, 0.34)",e.lineWidth=1,e.beginPath(),e.moveTo(48,l),e.lineTo(220,l),e.stroke();for(let u=0;u<=8;u++){const m=48+u*21.5,f=u%4===0?6:3;e.beginPath(),e.moveTo(m,l-f),e.lineTo(m,l+1),e.stroke()}e.font=`500 10px ${$e}`,e.fillStyle="rgba(157, 154, 181, 0.75)",e.textAlign="right",e.fillText(t.id.toUpperCase(),_t-48,l+3),e.restore()}function Zc(e,t,s,o,n,a){const i=Math.min(a,o/2,n/2);e.beginPath(),e.moveTo(t+i,s),e.lineTo(t+o-i,s),e.quadraticCurveTo(t+o,s,t+o,s+i),e.lineTo(t+o,s+n-i),e.quadraticCurveTo(t+o,s+n,t+o-i,s+n),e.lineTo(t+i,s+n),e.quadraticCurveTo(t,s+n,t,s+n-i),e.lineTo(t,s+i),e.quadraticCurveTo(t,s,t+i,s),e.closePath()}function jc(e){e.save(),e.beginPath(),e.rect(C.x+1,C.y+1,C.w-2,C.h-2),e.clip(),e.strokeStyle=L.gridLine,e.lineWidth=1;for(let c=C.x+48;c<C.x+C.w;c+=48)e.beginPath(),e.moveTo(c+.5,C.y),e.lineTo(c+.5,C.y+C.h),e.stroke();e.font=`500 11px ${$e}`,e.fillStyle=L.silverLavender,e.fillText("VOLUMETRIC B-SCAN STACK // Z = 01..14",C.x+22,C.y+28);const t=14,s=C.x+40,o=C.w-92,n=96;for(let c=0;c<t;c++){const l=c/(t-1),u=(1-l)*24,m=C.y+108+l*168,f=[],y=[];for(let M=0;M<=n;M++){const w=M/n,g=s+u+w*o,v=(w-.41)/.085,b=(w-.62)/.075,S=(w-.27)/.06,P=34*Math.exp(-(v*v)),T=22*Math.exp(-(b*b)),x=12*Math.exp(-(S*S)),E=.35+.65*Math.sin(Math.PI*(.15+.72*l)),N=Math.sin(w*28+c*.9)*1.6,_=m-(P+T+x)*E+N,R=(w-.5)/.14,Y=20*Math.exp(-(R*R)),G=m-34+Y*(.5+.5*l)+Math.cos(w*18+c)*1.1;f.push([g,_]),y.push([g,G])}e.beginPath(),e.moveTo(f[0][0],f[0][1]);for(let M=1;M<f.length;M++)e.lineTo(f[M][0],f[M][1]);if(e.lineTo(f[f.length-1][0],m+26),e.lineTo(f[0][0],m+26),e.closePath(),e.fillStyle="rgba(11, 11, 23, 0.9)",e.fill(),c%2===0||c===t-1){e.beginPath(),e.moveTo(y[0][0],y[0][1]);for(let M=1;M<y.length;M++)e.lineTo(y[M][0],y[M][1]);e.strokeStyle=c===t-1?"rgba(157, 154, 181, 0.66)":"rgba(157, 154, 181, 0.28)",e.lineWidth=1,e.stroke()}e.beginPath(),e.moveTo(f[0][0],f[0][1]);for(let M=1;M<f.length;M++)e.lineTo(f[M][0],f[M][1]);c===t-1?(e.strokeStyle=L.coolMistPearl,e.lineWidth=2.1):c>=t-5?(e.strokeStyle=L.electricIris,e.lineWidth=1.4):(e.strokeStyle=L.smokedAmethyst,e.lineWidth=1.1),e.stroke()}const a=C.y+306;e.strokeStyle=L.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(C.x+20,a),e.lineTo(C.x+C.w-20,a),e.stroke(),e.font=`500 11px ${$e}`,e.fillStyle=L.silverLavender,e.fillText("RPE SURFACE",C.x+22,a+24),e.textAlign="right",e.fillStyle=L.softVioletGlow,e.fillText("ILLUSTRATIVE",C.x+C.w-22,a+24),e.textAlign="left";const i=C.x+36,r=a+38,p=C.w-72,h=152;e.fillStyle="rgba(14, 15, 31, 0.72)",e.fillRect(i,r,p,h),e.strokeStyle="rgba(155, 135, 245, 0.36)",e.strokeRect(i+.5,r+.5,p-1,h-1),e.strokeStyle="rgba(157, 154, 181, 0.26)",e.beginPath(),e.moveTo(i+p*.5,r),e.lineTo(i+p*.5,r+h),e.moveTo(i,r+h*.5),e.lineTo(i+p,r+h*.5),e.stroke();const d=[{cx:i+p*.4,cy:r+h*.52,rx:98,ry:56,rings:6,angle:-.18},{cx:i+p*.67,cy:r+h*.46,rx:68,ry:42,rings:5,angle:.22}];for(const c of d){for(let l=c.rings;l>=1;l--){const u=l/c.rings;e.save(),e.translate(c.cx,c.cy),e.rotate(c.angle),e.beginPath();const m=48;for(let f=0;f<=m;f++){const y=f/m*Math.PI*2,M=1+.06*Math.sin(y*3+l)+.04*Math.cos(y*2),w=Math.cos(y)*c.rx*u*M,g=Math.sin(y)*c.ry*u*M;f===0?e.moveTo(w,g):e.lineTo(w,g)}e.closePath(),l===1?(e.fillStyle="rgba(236, 234, 244, 0.16)",e.fill(),e.strokeStyle=L.coolMistPearl,e.lineWidth=1.5):l<=3?(e.strokeStyle=L.electricIris,e.lineWidth=1.2):(e.strokeStyle="rgba(110, 86, 207, 0.78)",e.lineWidth=1),e.stroke(),e.restore()}e.fillStyle=L.coolMistPearl,e.beginPath(),e.arc(c.cx,c.cy,2.5,0,Math.PI*2),e.fill()}e.restore()}function Qc(e){e.save(),e.beginPath(),e.rect(C.x+1,C.y+1,C.w-2,C.h-2),e.clip(),e.fillStyle="rgba(157, 154, 181, 0.25)";for(let v=C.x+28;v<C.x+C.w-16;v+=28)for(let b=C.y+28;b<C.y+C.h-16;b+=28)e.fillRect(v,b,1.5,1.5);e.font=`500 11px ${$e}`,e.fillStyle=L.silverLavender,e.fillText("SERVICE OVERVIEW // AMQP + REST",C.x+22,C.y+28);const t=(v,b,S,P,T,x,E=!1)=>{e.fillStyle=E?"rgba(24, 20, 44, 0.94)":"rgba(14, 15, 31, 0.94)",Zc(e,v,b,S,P,4),e.fill(),e.strokeStyle=E?L.electricIris:"rgba(196, 181, 253, 0.46)",e.lineWidth=E?1.5:1,e.stroke(),e.fillStyle=E?L.coolMistPearl:L.electricIris,e.beginPath(),e.arc(v+12,b+14,2.5,0,Math.PI*2),e.fill(),e.font=`600 13px ${qc}`,e.fillStyle=L.coolMistPearl,e.textAlign="center",e.fillText(T,v+S/2,b+P*.48),e.font=`500 10px ${$e}`,e.fillStyle=L.silverLavender,e.fillText(x,v+S/2,b+P*.78),e.textAlign="left"},s=(v,b)=>{e.fillStyle=L.coolMistPearl,e.beginPath(),e.arc(v,b,2.5,0,Math.PI*2),e.fill()},o={x:C.x+172,y:C.y+52,w:200,h:56},n=C.y+188,a=114,i=72,r=16,p=C.x+(C.w-(a*4+r*3))/2,h=[{title:"AUTH",sub:"JWT · RBAC",x:p,accent:!1},{title:"DEVICE",sub:"FASTAPI · IOT",x:p+(a+r),accent:!1},{title:"MONITOR",sub:"ALERTS",x:p+(a+r)*2,accent:!1},{title:"CHAT",sub:"PHI-3 LLM",x:p+(a+r)*3,accent:!0}],d=C.y+382,c=216,l=68,u={x:C.x+44,y:d,w:c,h:l},m={x:C.x+C.w-44-c,y:d,w:c,h:l},f=C.y+146,y=o.x+o.w/2,M=o.y+o.h;e.strokeStyle="rgba(196, 181, 253, 0.56)",e.lineWidth=1.1,e.beginPath(),e.moveTo(y,M),e.lineTo(y,f),e.moveTo(h[0].x+a/2,f),e.lineTo(h[3].x+a/2,f);for(const v of h){const b=v.x+a/2;e.moveTo(b,f),e.lineTo(b,n)}e.stroke();const w=C.y+314,g=C.y+340;e.strokeStyle="rgba(155, 135, 245, 0.74)",e.lineWidth=1.2,e.beginPath();for(const v of[0,1,2,3]){const b=h[v].x+a/2-12;e.moveTo(b,n+i),e.lineTo(b,w)}e.moveTo(h[0].x+a/2-12,w),e.lineTo(h[3].x+a/2-12,w),e.moveTo(u.x+u.w*.45,w),e.lineTo(u.x+u.w*.45,u.y),e.stroke(),e.strokeStyle="rgba(157, 154, 181, 0.54)",e.lineWidth=1.1,e.setLineDash([4,3]),e.beginPath();for(const v of[0,1,2]){const b=h[v].x+a/2+14;e.moveTo(b,n+i),e.lineTo(b,g)}e.moveTo(h[0].x+a/2+14,g),e.lineTo(m.x+m.w*.55,g),e.moveTo(m.x+m.w*.55,g),e.lineTo(m.x+m.w*.55,m.y),e.stroke(),e.setLineDash([]),t(o.x,o.y,o.w,o.h,"TRAEFIK","REVERSE PROXY · JWT",!0),s(y,M);for(const v of h)t(v.x,n,a,i,v.title,v.sub,v.accent),s(v.x+a/2,n);t(u.x,u.y,u.w,u.h,"RABBITMQ","AMQP EVENT BROKER",!0),t(m.x,m.y,m.w,m.h,"POSTGRES","RELATIONAL STORE",!1),s(u.x+u.w*.45,u.y),s(m.x+m.w*.55,m.y),e.font=`500 10px ${$e}`,e.fillStyle=L.softVioletGlow,e.fillText("HTTP ROUTE",y+10,C.y+132),e.fillStyle=L.silverLavender,e.fillText("QUEUE",h[3].x+a/2-2,w-7),e.fillText("SQL",m.x+m.w*.55+10,g+14),e.restore()}function Kc(e){e.save(),e.beginPath(),e.rect(C.x+1,C.y+1,C.w-2,C.h-2),e.clip();const t=C.x+24,s=C.y+44,o=C.w-48,n=166;e.font=`500 11px ${$e}`,e.fillStyle=L.silverLavender,e.fillText("CARDIAC TELEMETRY // ECG + SPO2",t,C.y+28),e.textAlign="right",e.fillStyle=L.softVioletGlow,e.fillText("ILLUSTRATIVE",t+o,C.y+28),e.textAlign="left",e.fillStyle="rgba(11, 11, 23, 0.72)",e.fillRect(t,s,o,n),e.strokeStyle="rgba(157, 154, 181, 0.32)",e.lineWidth=1,e.strokeRect(t+.5,s+.5,o-1,n-1),e.strokeStyle=L.gridLine;for(let m=t+36;m<t+o;m+=36)e.beginPath(),e.moveTo(m+.5,s),e.lineTo(m+.5,s+n),e.stroke();for(let m=s+33;m<s+n;m+=33)e.beginPath(),e.moveTo(t,m+.5),e.lineTo(t+o,m+.5),e.stroke();const a=s+72;e.beginPath();const i=260;for(let m=0;m<=i;m++){const f=m/i,y=t+8+f*(o-16),M=f*4.4%1;let w=0;if(M>.12&&M<.22)w=-8*Math.sin((M-.12)/.1*Math.PI);else if(M>=.27&&M<.31)w=10*((M-.27)/.04);else if(M>=.31&&M<.35){const v=(M-.31)/.04;w=10-62*(v<.5?v*2:(1-v)*2)}else if(M>=.35&&M<.4){const v=(M-.35)/.05;w=16*Math.sin(v*Math.PI)}else M>=.5&&M<.68&&(w=-14*Math.sin((M-.5)/.18*Math.PI));const g=a+w;m===0?e.moveTo(y,g):e.lineTo(y,g)}e.strokeStyle="rgba(155, 135, 245, 0.46)",e.lineWidth=4,e.stroke(),e.strokeStyle=L.coolMistPearl,e.lineWidth=1.6,e.stroke();const r=s+132;e.beginPath();for(let m=0;m<=i;m++){const f=m/i,y=t+8+f*(o-16),M=(f*4.4+.85)%1,w=(M-.24)/.11,g=(M-.48)/.14,v=Math.exp(-(w*w))*20+Math.exp(-(g*g))*8,b=r-v;m===0?e.moveTo(y,b):e.lineTo(y,b)}e.strokeStyle=L.electricIris,e.lineWidth=1.35,e.stroke();const p=C.y+236;e.strokeStyle=L.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(t,p),e.lineTo(t+o,p),e.stroke(),e.font=`500 11px ${$e}`,e.fillStyle=L.silverLavender,e.fillText("LIME FEATURE ATTRIBUTION // XGBOOST",t,p+26),e.textAlign="right",e.fillStyle=L.softVioletGlow,e.fillText("ONE TEST CASE",t+o,p+26),e.textAlign="left";const h=C.x+336,d=760,c=p+56,l=34;e.strokeStyle="rgba(196, 181, 253, 0.46)",e.beginPath(),e.moveTo(h+.5,p+40),e.lineTo(h+.5,c+l*5+22),e.stroke(),e.font=`500 10px ${$e}`,e.fillStyle="rgba(157, 154, 181, 0.82)",e.textAlign="center",e.fillText("0.00",h,c+l*5+36),e.fillText("-0.1",h-d*.1,c+l*5+36),e.fillText("+0.1",h+d*.1,c+l*5+36),e.textAlign="left",[{label:"MIN O2 SATURATION",weight:.124},{label:"MAX HEART RATE",weight:-.088},{label:"MEAN TEMPERATURE",weight:-.073},{label:"MEAN HEART RATE",weight:-.0546},{label:"MAX DIASTOLIC BP",weight:.05},{label:"MIN TEMPERATURE",weight:-.043}].forEach((m,f)=>{const y=c+f*l;e.strokeStyle="rgba(157, 154, 181, 0.19)",e.beginPath(),e.moveTo(t,y+7),e.lineTo(t+o,y+7),e.stroke(),e.font=`500 11px ${$e}`,e.fillStyle=L.coolMistPearl,e.textAlign="left",e.fillText(m.label,t,y+11);const M=Math.abs(m.weight)*d,w=12,g=m.weight>=0?h:h-M;e.fillStyle=m.weight>=0?"rgba(155, 135, 245, 0.36)":"rgba(110, 86, 207, 0.32)",e.fillRect(g,y+1,M,w),e.strokeStyle=m.weight>=0?L.softVioletGlow:L.smokedAmethyst,e.lineWidth=1.2,e.strokeRect(g+.5,y+1.5,M-1,w-1);const v=`${m.weight>=0?"+":""}${m.weight.toFixed(2)}`;e.font=`500 11px ${$e}`,e.fillStyle=m.weight>=0?L.softVioletGlow:L.silverLavender,m.weight>=0?(e.textAlign="left",e.fillText(v,g+M+8,y+11)):(e.textAlign="right",e.fillText(v,g-8,y+11))}),e.restore()}function An(e,t,s){if(e.children!==null){for(const r of e.children)if(t.x>=r.x&&t.x<=r.x+r.w&&t.y>=r.y&&t.y<=r.y+r.h){An(r,t,s);return}return}if(e.point===null||e.depth>=s){e.point=t;return}const o=e.w/2,n=e.h/2,a=e.depth+1;e.children=[{x:e.x,y:e.y,w:o,h:n,depth:a,point:null,children:null},{x:e.x+o,y:e.y,w:o,h:n,depth:a,point:null,children:null},{x:e.x,y:e.y+n,w:o,h:n,depth:a,point:null,children:null},{x:e.x+o,y:e.y+n,w:o,h:n,depth:a,point:null,children:null}];const i=e.point;e.point=null,An(e,i,s),An(e,t,s)}function Jc(e){e.save(),e.beginPath(),e.rect(C.x+1,C.y+1,C.w-2,C.h-2),e.clip(),e.font=`500 11px ${$e}`,e.fillStyle=L.silverLavender,e.fillText("POINT QUADTREE SPATIAL PARTITION",C.x+24,C.y+28),e.textAlign="right",e.fillStyle=L.softVioletGlow,e.fillText("RADIUS SEARCH",C.x+C.w-24,C.y+28),e.textAlign="left";const t=420,s=C.x+(C.w-t)/2,o=C.y+48;e.fillStyle="rgba(11, 11, 23, 0.78)",e.fillRect(s,o,t,t),e.strokeStyle="rgba(196, 181, 253, 0.52)",e.lineWidth=1.2,e.strokeRect(s+.5,o+.5,t-1,t-1);const n=[[.14,.18],[.24,.32],[.39,.21],[.72,.16],[.85,.28],[.64,.34],[.17,.61],[.31,.74],[.19,.84],[.81,.79],[.69,.86],[.88,.62],[.44,.43],[.49,.51],[.54,.47],[.58,.55],[.47,.61],[.61,.46],[.52,.64],[.38,.53],[.66,.59],[.42,.57]],a={x:s,y:o,w:t,h:t,depth:0,point:null,children:null},i=n.map(([u,m])=>({x:s+u*t,y:o+m*t}));for(const u of i)An(a,u,5);const r=u=>{if(!u.children)return;const m=u.x+u.w/2,f=u.y+u.h/2,y=Math.max(.24,.58-u.depth*.08);e.strokeStyle=`rgba(196, 181, 253, ${y.toFixed(2)})`,e.lineWidth=u.depth===0?1.2:1,e.beginPath(),e.moveTo(m,u.y),e.lineTo(m,u.y+u.h),e.moveTo(u.x,f),e.lineTo(u.x+u.w,f),e.stroke();for(const M of u.children)r(M)};r(a);const p=s+.51*t,h=o+.53*t,d=.175*t,c=e.createRadialGradient(p,h,6,p,h,d);c.addColorStop(0,"rgba(155, 135, 245, 0.22)"),c.addColorStop(1,"rgba(110, 86, 207, 0.05)"),e.fillStyle=c,e.beginPath(),e.arc(p,h,d,0,Math.PI*2),e.fill(),e.strokeStyle=L.softVioletGlow,e.lineWidth=1.4,e.setLineDash([5,4]),e.beginPath(),e.arc(p,h,d,0,Math.PI*2),e.stroke(),e.setLineDash([]);let l=0;for(const u of i)Math.hypot(u.x-p,u.y-h)<=d?(l++,e.strokeStyle="rgba(236, 234, 244, 0.46)",e.lineWidth=1,e.beginPath(),e.moveTo(p,h),e.lineTo(u.x,u.y),e.stroke(),e.strokeStyle=L.electricIris,e.lineWidth=1.3,e.beginPath(),e.arc(u.x,u.y,6,0,Math.PI*2),e.stroke(),e.fillStyle=L.coolMistPearl,e.beginPath(),e.arc(u.x,u.y,3,0,Math.PI*2),e.fill()):(e.fillStyle="rgba(157, 154, 181, 0.78)",e.beginPath(),e.arc(u.x,u.y,3,0,Math.PI*2),e.fill());e.strokeStyle=L.coolMistPearl,e.lineWidth=1.5,e.beginPath(),e.moveTo(p-7,h),e.lineTo(p+7,h),e.moveTo(p,h-7),e.lineTo(p,h+7),e.stroke(),e.font=`500 11px ${$e}`,e.fillStyle=L.softVioletGlow,e.fillText(`POINTS IN RADIUS: ${l}`,s,o+t+28),e.restore()}function eh(e){e.save(),e.beginPath(),e.rect(C.x+1,C.y+1,C.w-2,C.h-2),e.clip(),e.font=`500 11px ${$e}`,e.fillStyle=L.silverLavender,e.fillText("64-BIT SIMD MMX DATAPATH // 4×16-BIT LANES",C.x+22,C.y+28);const t=4,s=104,o=18,n=t*s+(t-1)*o,a=C.x+(C.w-n)/2,i=C.y+48,r=34;e.fillStyle="rgba(14, 15, 31, 0.9)",e.fillRect(a,i,n,r),e.strokeStyle="rgba(196, 181, 253, 0.56)",e.lineWidth=1.2,e.strokeRect(a+.5,i+.5,n-1,r-1);const p=C.y+102;e.fillRect(a,p,n,r),e.strokeRect(a+.5,p+.5,n-1,r-1);const h=["[63:48]","[47:32]","[31:16]","[15:00]"],d=C.y+172,c=44,l=C.y+248;e.fillStyle="rgba(24, 20, 44, 0.94)",e.fillRect(a,l,n,r),e.strokeStyle=L.electricIris,e.lineWidth=1.4,e.strokeRect(a+.5,l+.5,n-1,r-1);for(let T=0;T<t;T++){const x=a+T*(s+o),E=x+s/2;if(T>0){const N=x-o/2;e.strokeStyle="rgba(157, 154, 181, 0.38)",e.lineWidth=1,e.beginPath(),e.moveTo(N,i),e.lineTo(N,i+r),e.moveTo(N,p),e.lineTo(N,p+r),e.moveTo(N,l),e.lineTo(N,l+r),e.stroke()}e.font=`500 10px ${$e}`,e.fillStyle=L.coolMistPearl,e.textAlign="center",e.fillText(`A${3-T} ${h[T]}`,E,i+21),e.fillText(`B${3-T} ${h[T]}`,E,p+21),e.fillStyle=L.softVioletGlow,e.fillText(`OUT${3-T}`,E,l+21),e.strokeStyle="rgba(196, 181, 253, 0.54)",e.lineWidth=1.1,e.beginPath(),e.moveTo(E-18,i+r),e.lineTo(E-18,d),e.moveTo(E+18,p+r),e.lineTo(E+18,d),e.moveTo(E,d+c),e.lineTo(E,l),e.stroke(),e.fillStyle="rgba(14, 15, 31, 0.96)",e.beginPath(),e.moveTo(x+4,d),e.lineTo(x+s-4,d),e.lineTo(x+s-14,d+c),e.lineTo(x+14,d+c),e.closePath(),e.fill(),e.strokeStyle=L.electricIris,e.lineWidth=1.3,e.stroke(),e.font=`600 11px ${$e}`,e.fillStyle=L.coolMistPearl,e.fillText(`ALU ${3-T}`,E,d+20),e.font=`500 9px ${$e}`,e.fillStyle=L.silverLavender,e.fillText("PADDW",E,d+34)}e.textAlign="left";const u=C.y+312;e.strokeStyle=L.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(C.x+22,u),e.lineTo(C.x+C.w-22,u),e.stroke(),e.font=`500 11px ${$e}`,e.fillStyle=L.silverLavender,e.fillText("TIMING AT 100 MHZ // ILLUSTRATIVE",C.x+22,u+24);const m=C.x+22,f=C.x+114,y=C.w-138,M=6,w=y/M;e.strokeStyle="rgba(157, 154, 181, 0.26)",e.setLineDash([3,3]);for(let T=0;T<=M;T++){const x=f+T*w;e.beginPath(),e.moveTo(x,u+40),e.lineTo(x,u+190),e.stroke()}e.setLineDash([]);const g=u+58;e.font=`500 11px ${$e}`,e.fillStyle=L.silverLavender,e.fillText("CLK",m,g+4),e.strokeStyle=L.silverLavender,e.lineWidth=1.2,e.beginPath();for(let T=0;T<M;T++){const x=f+T*w,E=x+w*.5,N=x+w;T===0&&e.moveTo(x,g+10),e.lineTo(x,g-10),e.lineTo(E,g-10),e.lineTo(E,g+10),e.lineTo(N,g+10)}e.stroke();const v=u+100;e.fillStyle=L.softVioletGlow,e.fillText("SIMD_EN",m,v+4),e.strokeStyle=L.electricIris,e.lineWidth=1.4,e.beginPath(),e.moveTo(f,v+10),e.lineTo(f+w,v+10),e.lineTo(f+w,v-10),e.lineTo(f+w*5,v-10),e.lineTo(f+w*5,v+10),e.lineTo(f+y,v+10),e.stroke();const b=u+142;e.fillStyle=L.silverLavender,e.fillText("VALID",m,b+4),e.strokeStyle=L.softVioletGlow,e.lineWidth=1.3,e.beginPath(),e.moveTo(f,b+10),e.lineTo(f+w*2,b+10),e.lineTo(f+w*2,b-10),e.lineTo(f+w*5.4,b-10),e.lineTo(f+w*5.4,b+10),e.lineTo(f+y,b+10),e.stroke();const S=u+182;e.fillStyle=L.coolMistPearl,e.fillText("DATA64",m,S+4);const P=["IDLE","0x4A10","0x8F2C","0xC4B5","0xECEA","SYNC"];e.strokeStyle=L.coolMistPearl,e.lineWidth=1.25;for(let T=0;T<M;T++){const x=f+T*w,E=x+w,N=5;e.beginPath(),e.moveTo(x,S),e.lineTo(x+N,S-11),e.lineTo(E-N,S-11),e.lineTo(E,S),e.lineTo(E-N,S+11),e.lineTo(x+N,S+11),e.closePath(),e.fillStyle=T>=1&&T<=4?"rgba(155, 135, 245, 0.14)":"rgba(14, 15, 31, 0.6)",e.fill(),e.stroke(),e.font=`500 9px ${$e}`,e.fillStyle=L.coolMistPearl,e.textAlign="center",e.fillText(P[T],(x+E)/2,S+3)}e.textAlign="left",e.restore()}function th(e){e.save(),e.beginPath(),e.rect(C.x+1,C.y+1,C.w-2,C.h-2),e.clip(),e.font=`500 11px ${$e}`,e.fillStyle=L.silverLavender,e.fillText("RACE TRACK // ILLUSTRATIVE",C.x+22,C.y+28);const t=C.y+56,s=C.x+C.w*.5,o=C.y+286;e.strokeStyle="rgba(157, 154, 181, 0.24)",e.lineWidth=1;for(let g=-6;g<=6;g++)e.beginPath(),e.moveTo(s+g*24,t),e.lineTo(s+g*84,o),e.stroke();for(let g=0;g<=6;g++){const v=Math.pow(g/6,1.7),b=t+v*(o-t);e.beginPath(),e.moveTo(C.x+20,b),e.lineTo(C.x+C.w-20,b),e.stroke()}const n=120,a=[],i=[],r=[];for(let g=0;g<=n;g++){const v=g/n*Math.PI*2,b=1+.24*Math.cos(v*2)-.16*Math.sin(v*3)+.1*Math.cos(v*4+.6),S=Math.cos(v)*b*185,P=Math.sin(v)*b*145,T=Math.sin(v*2+.5)*18,x=.01,E=1+.24*Math.cos((v+x)*2)-.16*Math.sin((v+x)*3)+.1*Math.cos((v+x)*4+.6),N=Math.cos(v+x)*E*185-S,_=Math.sin(v+x)*E*145-P,R=Math.hypot(N,_)||1,Y=-_/R,G=N/R,ee=(ve,W,Ce)=>{const j=W*.54-Ce*.84,K=390/(W*.84+Ce*.54+460);return[s+ve*K,C.y+178+j*K*.85]},q=17;r.push(ee(S,T,P)),a.push(ee(S-Y*q,T,P-G*q)),i.push(ee(S+Y*q,T,P+G*q))}e.strokeStyle="rgba(110, 86, 207, 0.66)",e.lineWidth=1;for(let g=0;g<n;g+=3)e.beginPath(),e.moveTo(a[g][0],a[g][1]),e.lineTo(i[g][0],i[g][1]),e.stroke();const p=(g,v,b,S=!1)=>{e.beginPath(),e.moveTo(g[0][0],g[0][1]);for(let P=1;P<g.length;P++)e.lineTo(g[P][0],g[P][1]);e.strokeStyle=v,e.lineWidth=b,S&&e.setLineDash([4,4]),e.stroke(),e.setLineDash([])};p(i,L.coolMistPearl,1.5),p(a,L.electricIris,1.3),p(r,"rgba(196, 181, 253, 0.56)",1,!0);const h=r[18];e.fillStyle=L.coolMistPearl,e.beginPath(),e.arc(h[0],h[1],3.5,0,Math.PI*2),e.fill(),e.font=`500 10px ${$e}`,e.fillStyle=L.softVioletGlow;const d=C.y+306;e.strokeStyle=L.hairlineSoft,e.lineWidth=1,e.beginPath(),e.moveTo(C.x+22,d),e.lineTo(C.x+C.w-22,d),e.stroke(),e.font=`500 11px ${$e}`,e.fillStyle=L.silverLavender,e.fillText("CAR // ILLUSTRATIVE",C.x+22,d+24);const c=C.x+30,l=d+38,u=C.w-60,m=152;e.fillStyle="rgba(11, 11, 23, 0.72)",e.fillRect(c,l,u,m),e.strokeStyle="rgba(157, 154, 181, 0.30)",e.strokeRect(c+.5,l+.5,u-1,m-1),e.strokeStyle=L.gridLine;for(let g=c+32;g<c+u;g+=32)e.beginPath(),e.moveTo(g+.5,l),e.lineTo(g+.5,l+m),e.stroke();for(let g=l+25;g<l+m;g+=25)e.beginPath(),e.moveTo(c,g+.5),e.lineTo(c+u,g+.5),e.stroke();const f=l+118,y=c+66;e.strokeStyle=L.coolMistPearl,e.lineWidth=1.6,e.beginPath(),e.moveTo(y+10,f-6),e.lineTo(y+72,f-14),e.lineTo(y+148,f-28),e.lineTo(y+178,f-46),e.lineTo(y+216,f-48),e.lineTo(y+306,f-28),e.lineTo(y+332,f-52),e.lineTo(y+354,f-52),e.lineTo(y+346,f-10),e.lineTo(y+10,f-6),e.stroke();const M=[{cx:y+78,cy:f-18,r:22},{cx:y+294,cy:f-20,r:24}];for(const g of M)e.fillStyle="rgba(11, 11, 23, 0.9)",e.beginPath(),e.arc(g.cx,g.cy,g.r,0,Math.PI*2),e.fill(),e.strokeStyle=L.softVioletGlow,e.lineWidth=1.4,e.stroke(),e.strokeStyle="rgba(157, 154, 181, 0.56)",e.lineWidth=1,e.beginPath(),e.arc(g.cx,g.cy,g.r*.48,0,Math.PI*2),e.stroke();[0,14,28].forEach((g,v)=>{const b=f-34-g;e.strokeStyle=v===0?L.electricIris:"rgba(196, 181, 253, 0.54)",e.lineWidth=v===0?1.3:1,e.beginPath(),e.moveTo(c+14,b+18),e.bezierCurveTo(y+84,b+12,y+178,b-26+g*.25,c+u-14,b-14),e.stroke()}),e.restore()}const oh=[{id:"oct-3d-drusen",index:"01",title:"OCT 3D DRUSEN",subtitle:"RESUNET · DINOV3 · RPE",metaLeft:"3D VOLUMETRIC SEGMENTATION",metaRight:"MACULAR OCT · RPE LAYER",drawDiagram:jc},{id:"energy-management-system",index:"02",title:"ENERGY SYSTEM",subtitle:"FASTAPI · RABBITMQ · PHI-3",metaLeft:"DISTRIBUTED MICROSERVICES",metaRight:"TRAEFIK · AMQP · POSTGRES",drawDiagram:Qc},{id:"icu-los-predictor",index:"03",title:"ICU PREDICTOR",subtitle:"MIMIC-III · XGBOOST · LIME",metaLeft:"CLINICAL LOS REGRESSION",metaRight:"MIMIC-III · LIME XAI",drawDiagram:Kc},{id:"ride-sharing-app",index:"04",title:"RIDE SHARING",subtitle:"QUADTREE · SPRING · VAADIN",metaLeft:"SPATIAL PROXIMITY INDEX",metaRight:"SPRING BOOT · VAADIN UI",drawDiagram:Jc},{id:"fpga-mmx-embedded",index:"05",title:"SILICON & EMBEDDED",subtitle:"VHDL MMX · MIPS · C++",metaLeft:"64-BIT SIMD VHDL CORE",metaRight:"FPGA · MIPS · C++",drawDiagram:eh},{id:"tropical-grandprix",index:"06",title:"GRAND PRIX 3D",subtitle:"C++ · OPENGL · BLENDER",metaLeft:"REAL-TIME 3D RENDERER",metaRight:"C++ · OPENGL · SHADERS",drawDiagram:th}],yr=512/qr;function sh(e){if(e.resolutionScale!==void 0&&Number.isFinite(e.resolutionScale))return Math.max(.5,Math.min(1,e.resolutionScale));if(e.isMobile!==void 0)return e.isMobile?yr:1;if(typeof window<"u"){const t=window.innerWidth<768,s=typeof navigator<"u"&&navigator.maxTouchPoints>0&&(window.devicePixelRatio||1)<=1.5;if(t||s)return yr}return 1}function nh(e=4){return Number.isFinite(e)?Math.max(1,Math.min(4,Math.floor(e))):4}function ah(e,t={}){const s=sh(t),o=nh(t.maxAnisotropy),n=document.createElement("canvas");n.width=Math.round(qr*s),n.height=Math.round(Xc*s);const a=n.getContext("2d");if(!a)throw new Error(`Unable to acquire 2D context for gallery plate "${e.id}"`);const i=n.width/_t,r=n.height/$t;a.scale(i,r),$c(a,e),e.drawDiagram(a);const p=new qo(n);p.colorSpace=us,p.anisotropy=o,p.minFilter=_n,p.magFilter=Zo,p.needsUpdate=!0;const h=p.dispose.bind(p);return p.dispose=()=>{h(),n.width=0,n.height=0},p}function rh(e={}){const t={};for(const s of oh)t[s.id]=ah(s,e);return t}function ih(e=4){return Number.isFinite(e)?Math.max(1,Math.min(4,Math.floor(e))):4}function $r(e){let t=e>>>0;return()=>{t=t+1831565813|0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function lh(e,t){const s=document.createElement("canvas");s.width=e,s.height=t;const o=s.getContext("2d");if(!o)throw new Error("Unable to acquire 2D canvas context for procedural PBR texture");return{canvas:s,ctx:o}}function ma(e,t,s,{wrapS:o,wrapT:n,anisotropy:a=4,colorSpace:i=ps}){const r=new Ir(e,t,s,Er,sa);return r.wrapS=o,r.wrapT=n,r.anisotropy=a,r.colorSpace=i,r.minFilter=_n,r.magFilter=Zo,r.generateMipmaps=!0,r.flipY=!1,r.unpackAlignment=4,r.needsUpdate=!0,r}function ch(e,{wrapS:t,wrapT:s,anisotropy:o=4,colorSpace:n=ps}){const a=new qo(e);a.wrapS=t,a.wrapT=s,a.anisotropy=o,a.colorSpace=n,a.minFilter=_n,a.magFilter=Zo,a.generateMipmaps=!0,a.needsUpdate=!0;const i=a.dispose.bind(a);return a.dispose=()=>{i(),e.width=0,e.height=0},a}function Js(e){return e<=0?0:e>=255?255:e|0}function hh(e,t,s){const o=Math.max(0,Math.min(1,(s-e)/(t-e)));return o*o*(3-2*o)}function wr(e,t,s,o){const n=t-1,a=s*2+1;let i=new Float32Array(e),r=new Float32Array(t);for(let p=0;p<o;p++){for(let d=0;d<t;d++){let c=0;for(let l=-s;l<=s;l++)c+=i[d+l&n];r[d]=c/a}const h=i;i=r,r=h}return i}function uh(e){const t=$r(5351169),s=e-1,o=6,n=new Float32Array(o*e),a=new Float32Array(e);for(let l=0;l<o;l++){for(let w=0;w<e;w++)a[w]=t()*2-1;const u=wr(a,e,9,3),m=l*e,f=t()*Math.PI*2,y=t()*Math.PI*2,M=t()*Math.PI*2;for(let w=0;w<e;w++){const g=2*Math.PI*w/e,v=.45*Math.sin(g*1+f)+.32*Math.sin(g*2+y)+.23*Math.sin(g*4+M);n[m+w]=u[w]*1.15+v*.45}}const i=new Float32Array(e);for(let l=0;l<e;l++)i[l]=t()*2-1;const r=wr(i,e,4,3),p=new Float32Array(e),h=[{freq:3,amp:.34,phase:.4},{freq:7,amp:.24,phase:1.9},{freq:13,amp:.16,phase:3.1},{freq:21,amp:.11,phase:.8},{freq:31,amp:.07,phase:2.5}];for(let l=0;l<e;l++){const u=2*Math.PI*l/e;let m=0;for(const f of h)m+=f.amp*Math.sin(u*f.freq+f.phase);p[l]=m*.72+r[l]*.85}const d=new Int32Array(o);for(let l=0;l<o;l++)d[l]=(t()*e|0)&s;const c=new Float32Array(e*e);for(let l=0;l<e;l++){const u=l*e,m=2*Math.PI*l/e,f=p[l],y=.5+.5*Math.sin(m*2+.3),M=.5+.5*Math.cos(m*3+1.4),w=.5+.5*Math.sin(m*5+2.6),g=.5+.5*Math.cos(m*8+.9),v=.5+.5*Math.sin(m*11+4.1),b=.5+.5*Math.cos(m*15+2.2),S=1/(y+M+w+g+v+b),P=d[0],T=d[1],x=d[2],E=d[3],N=d[4],_=d[5];for(let R=0;R<e;R++){const Y=(y*n[0*e+(R+P&s)]+M*n[1*e+(R+T&s)]+w*n[2*e+(R+x&s)]+g*n[3*e+(R+E&s)]+v*n[4*e+(R+N&s)]+b*n[5*e+(R+_&s)])*S;c[u+R]=f*.68+Y*.32}}return c}function ph(e,t,s){const o=new Uint8Array(t*t*4),n=t-1,a=.08,i=.36;for(let r=0;r<t;r++){const p=r*t,h=(r-1&n)*t,d=(r+1&n)*t,c=(t-1-r)*t;for(let l=0;l<t;l++){const u=l-1&n,m=l+1&n,f=(e[p+m]-e[p+u])*a,y=(e[d+l]-e[h+l])*i,M=1/Math.sqrt(f*f+y*y+1),w=-f*M,g=-y*M,v=M,b=(c+l)*4;o[b]=Js(128+w*127),o[b+1]=Js(128+g*127),o[b+2]=Js(128+v*127),o[b+3]=255}}return ma(o,t,t,{wrapS:hs,wrapT:hs,anisotropy:s,colorSpace:ps})}function dh(e,t,s){const n=new Uint8Array(262144),a=t-1,i=.68,r=.32;for(let p=0;p<256;p++){const h=p*2&a,d=h+1&a,c=h*t,l=d*t,m=(.5+.5*Math.sin(2*Math.PI*2*p/256+.8)-.5)*.2,f=(255-p)*256;for(let y=0;y<256;y++){const M=y*2&a,w=M+1&a,g=(e[c+M]+e[c+w]+e[l+M]+e[l+w])*.25,v=Math.max(0,Math.min(1,.5+g*.35+m)),b=Js((i+v*r)*255),S=(f+y)*4;n[S]=b,n[S+1]=b,n[S+2]=b,n[S+3]=255}}return ma(n,256,256,{wrapS:hs,wrapT:hs,anisotropy:s,colorSpace:ps})}function mh(e=512,t=4){const{canvas:s,ctx:o}=lh(e,e),n=$r(12667905);o.fillStyle="rgb(10, 10, 10)",o.fillRect(0,0,e,e),o.strokeStyle="rgb(22, 22, 22)",o.lineWidth=1,o.beginPath();for(let c=0;c<e;c+=32)o.moveTo(c+.5,0),o.lineTo(c+.5,e),o.moveTo(0,c+.5),o.lineTo(e,c+.5);o.stroke();const a=(c,l,u,m,f)=>{for(let y=-e;y<=e;y+=e)if(!(m+y<0||l+y>e))for(let M=-e;M<=e;M+=e)u+M<0||c+M>e||f(M,y)},i=[{x:24,y:24,w:120,h:96,c:16},{x:296,y:40,w:168,h:112,c:20},{x:56,y:280,w:156,h:140,c:18},{x:320,y:312,w:144,h:132,c:16}];o.fillStyle="rgb(30, 30, 30)",o.strokeStyle="rgb(76, 76, 76)",o.lineWidth=1.35;for(const c of i)o.beginPath(),o.moveTo(c.x+c.c,c.y),o.lineTo(c.x+c.w,c.y),o.lineTo(c.x+c.w,c.y+c.h-c.c),o.lineTo(c.x+c.w-c.c,c.y+c.h),o.lineTo(c.x,c.y+c.h),o.lineTo(c.x,c.y+c.c),o.closePath(),o.fill(),o.stroke();const r=(c,l,u,m,f)=>{o.strokeStyle=`rgb(${f}, ${f}, ${f})`,o.lineWidth=m,o.lineJoin="miter",o.lineCap="square";let y=1/0,M=1/0,w=-1/0,g=-1/0;for(let S=0;S<c.length;S++){const[P,T]=c[S];P<y&&(y=P),T<M&&(M=T),P>w&&(w=P),T>g&&(g=T)}const v=(l-1)*u/2,b=(S,P)=>{a(S-4,P-4,S+4,P+4,(T,x)=>{o.fillStyle="rgb(236, 236, 236)",o.beginPath(),o.arc(S+T,P+x,3.6,0,Math.PI*2),o.fill(),o.fillStyle="rgb(6, 6, 6)",o.beginPath(),o.arc(S+T,P+x,1.5,0,Math.PI*2),o.fill()})};for(let S=0;S<l;S++){const P=S*u-v,T=m;a(y+P-T,M+P-T,w+P+T,g+P+T,(R,Y)=>{o.beginPath();for(let G=0;G<c.length;G++){const[ee,q]=c[G],ve=ee+P+R,W=q+P+Y;G===0?o.moveTo(ve,W):o.lineTo(ve,W)}o.stroke()});const[x,E]=c[0],[N,_]=c[c.length-1];b(x+P,E+P),b(N+P,_+P)}};r([[48,80],[160,80],[208,128],[208,240],[256,288],[384,288]],5,6,2.1,224),r([[80,448],[80,336],[128,288],[128,192],[176,144],[304,144]],4,5.5,1.8,198),r([[368,48],[368,144],[416,192],[416,368],[368,416],[240,416]],4,5.5,1.75,206),r([[16,208],[96,208],[128,240],[128,256],[288,256],[336,208],[480,208]],3,5,1.5,178),r([[240,-32],[240,48],[272,80],[272,176]],3,5,1.4,172),r([[-32,384],[48,384],[80,352],[192,352],[224,384],[224,480]],3,5,1.4,172);const p=(c,l,u,m)=>{o.fillStyle="rgb(36, 36, 36)",o.fillRect(c-u,l-u,u*2,u*2),o.strokeStyle="rgb(118, 118, 118)",o.lineWidth=1.3,o.strokeRect(c-u,l-u,u*2,u*2);const f=u*.48;o.fillStyle="rgb(190, 190, 190)",o.fillRect(c-f,l-f,f*2,f*2),o.fillStyle="rgb(242, 242, 242)";const y=u*1.44,M=y/Math.max(1,m-1);for(let w=0;w<m;w++){const g=-y/2+w*M;o.fillRect(c+g-2.2,l-u-6,4.4,8),o.fillRect(c+g-2.2,l+u-2,4.4,8),o.fillRect(c-u-6,l+g-2.2,8,4.4),o.fillRect(c+u-2,l+g-2.2,8,4.4)}};p(104,80,26,6),p(384,384,30,7);const h=336,d=96;o.strokeStyle="rgb(94, 94, 94)",o.lineWidth=1.1,o.strokeRect(h-10,d-10,84,84);for(let c=0;c<6;c++)for(let l=0;l<6;l++){const u=h+l*12.5,m=d+c*12.5;o.fillStyle=(l+c)%3===0?"rgb(236, 236, 236)":"rgb(190, 190, 190)",o.beginPath(),o.arc(u,m,2.4,0,Math.PI*2),o.fill()}for(let c=0;c<42;c++){const l=16+(n()*30|0)*16,u=16+(n()*30|0)*16,m=2.8+n()*1.3;o.fillStyle="rgb(220, 220, 220)",o.beginPath(),o.arc(l,u,m,0,Math.PI*2),o.fill(),o.fillStyle="rgb(6, 6, 6)",o.beginPath(),o.arc(l,u,m*.42,0,Math.PI*2),o.fill()}return ch(s,{wrapS:hs,wrapT:hs,anisotropy:t,colorSpace:ps})}function fh(e=64){const t=new Uint8Array(e*e*4),s=(e-1)/2,o=1/(e*.48),n=o*o;for(let a=0;a<e;a++){const i=a-s,r=i*i,p=a*e;for(let h=0;h<e;h++){const d=h-s,c=(d*d+r)*n;let l=0;if(c<1){const m=Math.sqrt(c),f=Math.exp(-c*18),y=Math.pow(1-m,2.4)*.65,M=1-hh(.84,1,m);l=Math.min(1,(f+y)*M)}const u=(p+h)*4;t[u]=255,t[u+1]=255,t[u+2]=255,t[u+3]=Js(l*255)}}return ma(t,e,e,{wrapS:En,wrapT:En,anisotropy:1,colorSpace:us})}function vh(e=4){const t=ih(e),s=512,o=uh(s);return{brushedNormal:ph(o,s,t),brushedRoughness:dh(o,s,t),circuitBump:mh(512,t),particle:fh(64)}}function gh(e=4){return Number.isFinite(e)?Math.max(1,Math.min(4,Math.floor(e))):4}function Mh(e=4,t={}){const s=gh(e),o=vh(s),n={maxAnisotropy:s,isMobile:t.isMobile,resolutionScale:t.resolutionScale},a=rh(n);return{...o,panelTextures:a,dispose(){o.brushedNormal.dispose(),o.brushedRoughness.dispose(),o.circuitBump.dispose(),o.particle.dispose();for(const r of Object.values(a))r.dispose()}}}const wn=45,yh=38,bs=.032,Hs=7,ea=5,ta=22;function en(e){return e<0?0:e>1?1:e}function Ss(e,t,s){const o=t-e;if(o===0)return s>=t?1:0;const n=en((s-e)/o);return n*n*(3-2*n)}function ca(e,t,s){const o=t-e;if(o===0)return s>=t?1:0;const n=en((s-e)/o);return n*n*n*(n*(n*6-15)+10)}function Ye(e,t,s){return e+(t-e)*s}function br(e,t,s,o){o.x=Ye(e.x,t.x,s),o.y=Ye(e.y,t.y,s),o.z=Ye(e.z,t.z,s),o.lookX=Ye(e.lookX,t.lookX,s),o.lookY=Ye(e.lookY,t.lookY,s),o.lookZ=Ye(e.lookZ,t.lookZ,s)}function bn(e,t,s,o,n){switch(e){case 0:{const a=ca(.06,.21,t);o?(n.x=0,n.y=Ye(.15,.28,a)+Math.sin(s*.45)*.02,n.z=Ye(6.4,7.1,a)):(n.x=Ye(0,.2,a),n.y=Ye(.12,.22,a)+Math.sin(s*.45)*.025,n.z=Ye(6.85,7.45,a)),n.lookX=0,n.lookY=o?.08:.04,n.lookZ=0;return}case 1:{const a=Ss(kt[0],kt[1],t);n.x=0,n.y=.05,n.z=o?Ye(8.4,8.1,a):Ye(7.25,7.05,a),n.lookX=0,n.lookY=o?.05:0,n.lookZ=0;return}case 2:{const a=Ss(kt[1],kt[2],t);n.x=o?Ye(-.18,.18,a):Ye(-.42,.42,a),n.y=o?Ye(1.22,1.8,a):Ye(.92,1.68,a),n.z=o?Ye(6.8,6.3,a):Ye(5.95,5.45,a),n.lookX=o?0:.12,n.lookY=o?-.1:.06,n.lookZ=0;return}case 3:{const a=Ss(kt[2],kt[3],t);n.x=o?Ye(.24,-.18,a):0,n.y=o?2.1:2.18,n.z=o?9.5:7.35,n.lookX=o?0:-.52,n.lookY=o?-.4:-.2,n.lookZ=0;return}case 4:{const a=Ss(kt[3],kt[4],t);n.x=0,n.y=o?2.4:2.3,n.z=o?7.2:Ye(6.5,6.2,a),n.lookX=o?0:.14,n.lookY=o?.12:.02,n.lookZ=0;return}case 5:{const a=Ss(kt[4],kt[5],t),i=Math.sin((1-a)*Math.PI*.5)*.45;n.x=i,n.y=Ye(-.12,.22,a),n.z=o?Ye(8.4,8.8,a):Ye(7.1,7.6,a),n.lookX=0,n.lookY=o?-.3:-.26,n.lookZ=0;return}default:{const a=Ss(kt[5],1,t);n.x=0,n.y=o?1.55:Ye(1.05,.62,a),n.z=o?7.5:Ye(6,5.4,a),n.lookX=0,n.lookY=o?-.35:-.02,n.lookZ=0;return}}}async function oa(e,t=24){let s=performance.now();for(;;){const o=e.next();if(o.done)return o.value;performance.now()-s>t&&(await oo(),s=performance.now())}}function oo(){return new Promise(e=>{if(typeof document<"u"&&document.hidden){window.setTimeout(e,0);return}window.requestAnimationFrame(()=>e())})}class Ah{constructor(t,s={}){U(this,"canvas");U(this,"callbacks");U(this,"scene",new Br);U(this,"camera",new Ri(42,1,.1,80));U(this,"raycaster",new Ni);U(this,"pointerNdc",new A);U(this,"hitScratch",[]);U(this,"pointer",{x:0,y:0,smoothX:0,smoothY:0,active:!1});U(this,"renderer",null);U(this,"renderTarget",null);U(this,"composer",null);U(this,"renderPass",null);U(this,"bloomPass",null);U(this,"transitionPostPass",null);U(this,"outputPass",null);U(this,"studioRig",null);U(this,"textures",null);U(this,"assemblies",[]);U(this,"sceneAssemblies",[]);U(this,"building",!0);U(this,"sceneShown",!1);U(this,"warmTarget",null);U(this,"bridgeAssembly",null);U(this,"onlyChudsAssembly",null);U(this,"galleryAssembly",null);U(this,"capturedIsMobile",null);U(this,"interactiveMeshes",[]);U(this,"progress",0);U(this,"targetProgress",0);U(this,"progressVelocity",0);U(this,"scrollVelocity",0);U(this,"lastReportedProgress",-1);U(this,"lastReportedVelocity",-1);U(this,"elapsedTime",0);U(this,"lastTimestamp",0);U(this,"rafId",0);U(this,"paused",!1);U(this,"disposed",!1);U(this,"initialized",!1);U(this,"renderNeeded",!0);U(this,"isMobile",!1);U(this,"viewportWidth",0);U(this,"viewportHeight",0);U(this,"currentDpr",0);U(this,"bloomEnabled",!0);U(this,"qualityTier",0);U(this,"currentFps",60);U(this,"frameDeltaRing",new Float64Array(wn));U(this,"frameRingIndex",0);U(this,"frameRingCount",0);U(this,"frameDeltaSum",0);U(this,"hoverRaycastPending",!1);U(this,"pointerHoveredIndex",-1);U(this,"pointerHoveredProjectId",null);U(this,"uiHoveredIndex",-1);U(this,"onlyChudsHoveredIndex",-1);U(this,"currentPose",{x:0,y:.12,z:6.85,lookX:0,lookY:.04,lookZ:0});U(this,"blendPoseScratch",{x:0,y:.12,z:6.85,lookX:0,lookY:.04,lookZ:0});U(this,"cameraLookCurrent",new z(0,0,0));U(this,"handlePointerLeave",()=>{this.hoverRaycastPending=!1,this.clearPointerHover()});U(this,"handleCanvasClick",t=>{var o,n;if(this.disposed||!this.galleryAssembly||this.progress<an||this.progress>rn)return;const s=this.pickGalleryPanelAtClient(t.clientX,t.clientY);s&&((n=(o=this.callbacks).onPanelSelect)==null||n.call(o,s.projectId))});U(this,"handleContextRestored",()=>{var t;(t=this.studioRig)==null||t.rebuildEnvironment(),this.renderNeeded=!0});this.canvas=t,this.callbacks=s,this.isMobile=typeof window<"u"&&window.innerWidth<768,this.camera.position.set(0,this.isMobile?.15:.12,this.isMobile?6.4:6.85),this.camera.lookAt(0,0,0)}async init(){var w,g,v,b,S,P,T,x,E,N;if(this.initialized||this.disposed)return;const t=Math.max(1,this.canvas.clientWidth||window.innerWidth),s=Math.max(1,this.canvas.clientHeight||window.innerHeight);this.isMobile=window.innerWidth<768;const o=this.computeTargetDpr();Tr.enabled=!0;const n=new ki({canvas:this.canvas,antialias:!1,powerPreference:"high-performance",alpha:!1});if(n.debug.checkShaderErrors=!1,n.outputColorSpace=us,n.toneMapping=Pr,n.toneMappingExposure=1.12,n.setPixelRatio(o),n.setSize(t,s,!1),n.shadowMap.enabled=!1,this.renderer=n,(g=(w=this.callbacks).onLoadProgress)==null||g.call(w,15,"Renderer"),await oo(),this.disposed||(this.studioRig=Hc(n,this.scene),(b=(v=this.callbacks).onLoadProgress)==null||b.call(v,40,"Studio PMREM"),await oo(),this.disposed)||(this.textures=Mh(),(P=(S=this.callbacks).onLoadProgress)==null||P.call(S,65,"Procedural PBR & Gallery Plates"),await oo(),this.disposed))return;const a=Jl(this.textures);if(this.sceneAssemblies=new Array(Hs),this.sceneAssemblies[0]=a,this.assemblies=[a],this.scene.add(a.group),await oo(),this.disposed)return;const i=Math.max(1,Math.floor(t*o)),r=Math.max(1,Math.floor(s*o));let p,h=0,d=sa;try{const _=n.getContext(),R=n.capabilities.isWebGL2?n.extensions.has("EXT_color_buffer_float"):n.extensions.has("EXT_color_buffer_half_float"),Y=n.capabilities.isWebGL2&&Number(_.getParameter(_.MAX_SAMPLES))||0,G=R?Cs:sa,ee=n.capabilities.isWebGL2&&!this.isMobile&&R?Math.min(o>=1.5?2:4,Y):0,q=new rs(i,r,{type:G,depthBuffer:ee===0});p=new Sa(n,q),this.renderTarget=q,h=ee,d=G}catch{this.renderTarget=null,p=new Sa(n)}const c=new Gc(this.scene,this.camera,h,d),l=Math.max(1,Math.floor(i*.5)),u=Math.max(1,Math.floor(r*.5)),m=new Ns(new A(l,u),.24,.42,.88),f=m.setSize.bind(m);m.setSize=(_,R)=>{const Y=Math.max(1,Math.floor(_*.5)),G=Math.max(1,Math.floor(R*.5));m.resolution.set(Y,G),f(Y,G)};const y=Lc(),M=new zi;if(p.addPass(c),p.addPass(m),p.addPass(y),p.addPass(M),this.composer=p,this.renderPass=c,this.bloomPass=m,this.transitionPostPass=y,this.outputPass=M,this.canvas.addEventListener("pointerleave",this.handlePointerLeave),this.canvas.addEventListener("click",this.handleCanvasClick),this.canvas.addEventListener("webglcontextrestored",this.handleContextRestored),(x=(T=this.callbacks).onLoadProgress)==null||x.call(T,85,"3D Assemblies"),await oo(),!this.disposed&&(this.resize(),this.warmTarget=new rs(16,16,{type:d}),this.updateCamera(this.progress,this.isMobile),this.studioRig.updateAtmosphere(this.scene,this.progress,0),await this.warmUp(n,a.group),!this.disposed)){this.updateCamera(this.progress,this.isMobile),this.studioRig.updateAtmosphere(this.scene,this.progress,this.elapsedTime);for(let _=0;_<this.assemblies.length;_++)this.assemblies[_].update(this.progress,0,this.pointer,this.isMobile);this.renderNeeded=!0,this.renderFrame(),this.initialized=!0,(N=(E=this.callbacks).onLoadProgress)==null||N.call(E,100,"Ready"),this.paused||this.startLoop(),this.buildRest(n,this.textures)}}sceneAt(t){const s=kt.findIndex(o=>t<o);return s<0?Hs-1:s}async buildRest(t,s){var n,a;const o=[()=>this.sceneAssemblies[0],()=>cl(s),async()=>{const i=await oa(Or(),ea),r=await oa(Ur(),ea);return b0(s,{field:i,noise:r})},()=>J0(s),()=>L0(s),()=>Rl(s),()=>Wl(s)];try{const i=[s.brushedNormal,s.brushedRoughness,s.circuitBump,s.particle,...Object.values(s.panelTextures)],r=_c(s);await oo();for(let p=Hs-1;p>0;p--){let d=this.sceneAt(this.targetProgress);for(let l=0;l<Hs&&this.sceneAssemblies[d];l++)d=(d+1)%Hs;if(this.disposed)return r.dispose();const c=await o[d]();if(await oo(),this.disposed)return c.dispose(),r.dispose();for(;i.length>(d===5?0:Math.max(0,i.length-1));){const l=i.shift();l&&t.initTexture(l),await oo()}if(await this.warmUp(t,c.group),this.disposed)return c.dispose(),r.dispose();this.sceneAssemblies[d]=c,this.assemblies=this.sceneAssemblies.filter(Boolean),this.bridgeAssembly&&this.assemblies.push(r),this.renderNeeded=!0,d===4&&(this.onlyChudsAssembly=c,this.onlyChudsAssembly.setHoveredNode(this.onlyChudsHoveredIndex)),d===5&&(this.galleryAssembly=c,this.interactiveMeshes=this.galleryAssembly.getInteractiveMeshes(),this.uiHoveredIndex>=0&&this.galleryAssembly.setHoveredIndex(this.uiHoveredIndex));for(const l of[d-1,d])this.sceneAssemblies[l]&&this.sceneAssemblies[l+1]&&await oa(r.captureKeyframeSteps(this.sceneAssemblies,this.isMobile,l),ea);if(this.disposed)return r.dispose();if(!this.bridgeAssembly){if(await this.warmUp(t,r.group),this.disposed)return r.dispose();this.capturedIsMobile=this.isMobile,r.setQualityTier(this.qualityTier),this.bridgeAssembly=r,this.assemblies.push(r)}await oo()}}catch{}this.disposed||(this.building=!1,this.resetQualityWindow(),this.bridgeAssembly&&this.capturedIsMobile!==this.isMobile&&(this.bridgeAssembly.captureKeyframes(this.sceneAssemblies,this.isMobile),this.capturedIsMobile=this.isMobile),(a=(n=this.callbacks).onAllScenesReady)==null||a.call(n))}async warmUp(t,s){var i;const o=[];s.traverse(r=>{o.push([r,r.visible]),r.visible=!0}),t.setRenderTarget(((i=this.composer)==null?void 0:i.readBuffer)??null);const n=t.compileAsync(s,this.camera,this.scene);if(t.setRenderTarget(null),await n,await oo(),this.disposed)return;const a=this.assemblies.map(({group:r})=>[r,r.visible]);for(const[r]of a)r.visible=!1;s.visible=!0,this.scene.add(s),t.setRenderTarget(this.warmTarget),t.render(this.scene,this.camera),t.setRenderTarget(null);for(const[r,p]of a)r.visible=p;for(const[r,p]of o)r.visible=p;this.assemblies.some(r=>r.group===s)||(s.visible=!1),await oo()}syncSceneShown(){const t=!!this.sceneAssemblies[this.sceneAt(this.progress)];t!==this.sceneShown&&(this.sceneShown=t,this.canvas.style.transition=`opacity ${t?500:200}ms ease-out`,this.canvas.style.opacity=t?"1":"0")}setProgress(t){this.setTargetProgress(t,!0)}setTargetProgress(t,s=!1){var n,a;const o=en(Number.isFinite(t)?t:0);if(this.targetProgress=o,s){const i=this.progress;this.progress=o,this.progressVelocity=0,this.scrollVelocity=0,this.renderNeeded=!0,this.syncHoverWindows(i,o),this.lastReportedProgress=this.progress,this.lastReportedVelocity=0,(a=(n=this.callbacks).onProgressUpdate)==null||a.call(n,this.progress,0);return}(Math.abs(o-this.progress)>1e-5||Math.abs(this.progressVelocity)>1e-4)&&(this.renderNeeded=!0)}setPointer(t,s,o){const n=Number.isFinite(t)?Math.max(-1,Math.min(1,t)):0,a=Number.isFinite(s)?Math.max(-1,Math.min(1,s)):0,i=n!==this.pointer.x||a!==this.pointer.y||o!==this.pointer.active;if(this.pointer.x=n,this.pointer.y=a,this.pointer.active=o,i&&(this.renderNeeded=!0),!o){this.hoverRaycastPending=!1,this.clearPointerHover();return}i&&this.progress>=an&&this.progress<=rn&&(this.hoverRaycastPending=!0)}setHoveredPanelFromUI(t){if(this.uiHoveredIndex=t,this.renderNeeded=!0,!this.galleryAssembly)return;const s=t>=0?t:this.pointerHoveredIndex;this.galleryAssembly.setHoveredIndex(s)}setHoveredOnlyChudsNode(t){this.onlyChudsHoveredIndex=t,this.renderNeeded=!0,this.onlyChudsAssembly&&this.onlyChudsAssembly.setHoveredNode(t)}resize(){if(this.disposed||!this.renderer)return;const t=Math.max(1,this.canvas.clientWidth||window.innerWidth),s=Math.max(1,this.canvas.clientHeight||window.innerHeight);this.isMobile=window.innerWidth<768;const o=this.computeTargetDpr();if(!(t===this.viewportWidth&&s===this.viewportHeight&&o===this.currentDpr)){if(this.viewportWidth=t,this.viewportHeight=s,this.currentDpr=o,this.camera.aspect=t/s,this.camera.fov=this.isMobile?48:42,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(o),this.renderer.setSize(t,s,!1),this.composer&&(this.composer.setPixelRatio(o),this.composer.setSize(t,s)),!this.building&&this.bridgeAssembly&&this.capturedIsMobile!==this.isMobile){this.bridgeAssembly.captureKeyframes(this.sceneAssemblies,this.isMobile);for(let n=0;n<this.assemblies.length;n++)this.assemblies[n].update(this.progress,this.elapsedTime,this.pointer,this.isMobile);this.capturedIsMobile=this.isMobile}this.renderNeeded=!0}}setPaused(t){var s,o;if(this.paused=t,t){this.rafId!==0&&(window.cancelAnimationFrame(this.rafId),this.rafId=0);const n=this.progress,a=this.progress!==this.targetProgress||this.progressVelocity!==0||this.scrollVelocity!==0;this.progress=this.targetProgress,this.progressVelocity=0,this.scrollVelocity=0,a&&(this.syncHoverWindows(n,this.progress),this.renderNeeded=!0,(Math.abs(this.progress-this.lastReportedProgress)>1e-6||Math.abs(this.scrollVelocity-this.lastReportedVelocity)>1e-4)&&(this.lastReportedProgress=this.progress,this.lastReportedVelocity=0,(o=(s=this.callbacks).onProgressUpdate)==null||o.call(s,this.progress,0)));return}this.initialized&&!this.disposed&&this.rafId===0&&(this.lastTimestamp=performance.now(),this.renderNeeded=!0,this.startLoop())}getFPS(){return this.currentFps}dispose(){var t,s,o,n,a,i,r,p,h,d;if(!this.disposed){this.disposed=!0,this.rafId!==0&&(window.cancelAnimationFrame(this.rafId),this.rafId=0),this.canvas.removeEventListener("pointerleave",this.handlePointerLeave),this.canvas.removeEventListener("click",this.handleCanvasClick),this.canvas.removeEventListener("webglcontextrestored",this.handleContextRestored),this.canvas.style.cursor="";for(let c=0;c<this.assemblies.length;c++)this.scene.remove(this.assemblies[c].group),this.assemblies[c].dispose();this.assemblies=[],this.sceneAssemblies=[],this.bridgeAssembly=null,this.canvas.style.opacity="",this.onlyChudsAssembly=null,this.galleryAssembly=null,this.capturedIsMobile=null,this.interactiveMeshes=[],(t=this.studioRig)==null||t.dispose(),this.studioRig=null,(s=this.textures)==null||s.dispose(),this.textures=null,(o=this.renderPass)==null||o.dispose(),(n=this.bloomPass)==null||n.dispose(),(a=this.transitionPostPass)==null||a.dispose(),(i=this.outputPass)==null||i.dispose(),(r=this.renderTarget)==null||r.dispose(),(p=this.warmTarget)==null||p.dispose(),(h=this.composer)==null||h.dispose(),this.renderPass=null,this.bloomPass=null,this.transitionPostPass=null,this.outputPass=null,this.renderTarget=null,this.composer=null,(d=this.renderer)==null||d.dispose(),this.renderer=null}}syncHoverWindows(t,s){var i;s>=an&&s<=rn?this.pointer.active&&t!==s&&(this.hoverRaycastPending=!0):(this.hoverRaycastPending=!1,this.clearPointerHover());const n=t>=ya&&t<=wa,a=s>=ya&&s<=wa;n&&!a&&this.onlyChudsHoveredIndex!==-1&&(this.onlyChudsHoveredIndex=-1,(i=this.onlyChudsAssembly)==null||i.setHoveredNode(-1))}computeTargetDpr(){if(this.qualityTier>=1)return 1;const t=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches,s=this.isMobile||t;return Math.min(window.devicePixelRatio||1,s?1.5:2)}startLoop(){this.lastTimestamp=performance.now();const t=s=>{if(this.disposed||this.paused){this.rafId=0;return}if(typeof document<"u"&&document.hidden){this.lastTimestamp=s,this.rafId=window.requestAnimationFrame(t);return}const o=Math.max(1,s-this.lastTimestamp);this.lastTimestamp=s;const n=Math.min(o/1e3,.05);this.elapsedTime+=n,this.recordPerformanceSample(o),this.stepSimulation(n),this.renderFrame(),this.rafId=window.requestAnimationFrame(t)};this.rafId=window.requestAnimationFrame(t)}resetQualityWindow(){this.frameRingIndex=0,this.frameRingCount=0,this.frameDeltaSum=0}recordPerformanceSample(t){var o;if(t>250||this.building)return;this.frameRingCount<wn?(this.frameDeltaRing[this.frameRingIndex]=t,this.frameDeltaSum+=t,this.frameRingCount++):(this.frameDeltaSum-=this.frameDeltaRing[this.frameRingIndex],this.frameDeltaRing[this.frameRingIndex]=t,this.frameDeltaSum+=t),this.frameRingIndex=(this.frameRingIndex+1)%wn;const s=this.frameDeltaSum/this.frameRingCount;if(this.currentFps=s>0?Math.min(144,Math.round(1e3/s)):60,this.frameRingCount>=wn&&s>yh)if(this.qualityTier===0){this.qualityTier=1,this.currentDpr=1;const n=this.viewportWidth||Math.max(1,this.canvas.clientWidth||window.innerWidth),a=this.viewportHeight||Math.max(1,this.canvas.clientHeight||window.innerHeight);this.renderer&&(this.renderer.setPixelRatio(1),this.renderer.setSize(n,a,!1)),this.composer&&(this.composer.setPixelRatio(1),this.composer.setSize(n,a)),this.resetQualityWindow()}else this.qualityTier===1&&(this.qualityTier=2,this.bloomEnabled=!1,this.bloomPass&&(this.bloomPass.enabled=!1),this.transitionPostPass&&(this.transitionPostPass.enabled=!1),(o=this.bridgeAssembly)==null||o.setQualityTier(this.qualityTier),this.resetQualityWindow())}stepSimulation(t){var p,h,d,c;(this.building||!this.sceneShown)&&this.syncSceneShown();const s=this.progress,o=this.progress-this.targetProgress;if(Math.abs(o)<1e-5&&Math.abs(this.progressVelocity)<1e-4)this.progress=this.targetProgress,this.progressVelocity=0;else{const l=Math.exp(-ta*t),u=(this.progressVelocity+ta*o)*t;this.progressVelocity=(this.progressVelocity-ta*u)*l,this.progress=en(this.targetProgress+(o+u)*l)}this.scrollVelocity=Math.abs(this.progress-s)/Math.max(t,.001),this.progress!==s&&this.syncHoverWindows(s,this.progress),(Math.abs(this.progress-this.lastReportedProgress)>1e-6||Math.abs(this.scrollVelocity-this.lastReportedVelocity)>1e-4)&&(this.lastReportedProgress=this.progress,this.lastReportedVelocity=this.scrollVelocity,(h=(p=this.callbacks).onProgressUpdate)==null||h.call(p,this.progress,this.scrollVelocity));const n=1-Math.exp(-t*8.5),a=this.pointer.active?this.pointer.x:0,i=this.pointer.active?this.pointer.y:0;this.pointer.smoothX=Ye(this.pointer.smoothX,a,n),this.pointer.smoothY=Ye(this.pointer.smoothY,i,n),(d=this.studioRig)==null||d.updatePointer(this.pointer.smoothX,this.pointer.smoothY),(c=this.studioRig)==null||c.updateAtmosphere(this.scene,this.progress,this.elapsedTime),this.updateCamera(this.progress,this.isMobile);const r=na(this.progress);if(this.bloomPass&&this.bloomEnabled){const l=.24+r*.24;Math.abs(l-this.bloomPass.strength)>.001&&(this.bloomPass.strength=l)}if(this.transitionPostPass){const l=r>.002&&!this.paused&&this.bloomEnabled;this.transitionPostPass.enabled=l,l&&(this.transitionPostPass.uniforms.uEnergy.value=r,this.transitionPostPass.uniforms.uVelocity.value=this.scrollVelocity,this.transitionPostPass.uniforms.uTime.value=this.elapsedTime,this.transitionPostPass.uniforms.uAspect.value=this.camera.aspect)}for(let l=0;l<this.assemblies.length;l++)this.assemblies[l].update(this.progress,this.elapsedTime,this.pointer,this.isMobile);this.hoverRaycastPending&&(this.hoverRaycastPending=!1,this.updateHoverFromPointerNdc()),this.renderNeeded=!0}renderFrame(){!this.renderNeeded||!this.renderer||this.disposed||this.paused||this.initialized&&typeof document<"u"&&document.hidden||(this.composer?this.composer.render():this.renderer.render(this.scene,this.camera),this.renderNeeded=!1)}evaluateScenePose(t,s){for(let o=0;o<kt.length;o++){const n=kt[o];if(t<=n){if(bn(o,t,this.elapsedTime,s,this.currentPose),o<kt.length-1&&t>n-bs){const a=ca(n-bs,n+bs,t);bn(o+1,t,this.elapsedTime,s,this.blendPoseScratch),br(this.currentPose,this.blendPoseScratch,a,this.currentPose)}else if(o>0){const a=kt[o-1];if(t<a+bs){const i=ca(a-bs,a+bs,t);bn(o-1,t,this.elapsedTime,s,this.blendPoseScratch),br(this.blendPoseScratch,this.currentPose,i,this.currentPose)}}return}}bn(kt.length-1,t,this.elapsedTime,s,this.currentPose)}updateCamera(t,s){this.evaluateScenePose(t,s);const o=na(t),a=(s?48:42)+o*(s?1.6:2.8);Math.abs(a-this.camera.fov)>1e-4&&(this.camera.fov=a,this.camera.updateProjectionMatrix());const i=1-o*.68,r=this.pointer.smoothX*.16*i,p=this.pointer.smoothY*.1*i,h=o*(s?.28:.42);this.camera.position.set(this.currentPose.x+r,this.currentPose.y+p,this.currentPose.z+h),this.cameraLookCurrent.set(this.currentPose.lookX,this.currentPose.lookY,this.currentPose.lookZ);const d=ha(t),c=en(this.scrollVelocity*14),l=d?Math.sign(d.bridge.torsion)*Math.sin(d.localT*Math.PI)*.02*c:0;this.camera.up.set(Math.sin(l),Math.cos(l),0),this.camera.lookAt(this.cameraLookCurrent)}pickGalleryPanelFromNdc(t,s){if(!this.galleryAssembly||this.interactiveMeshes.length===0||(this.pointerNdc.set(t,s),this.raycaster.setFromCamera(this.pointerNdc,this.camera),this.hitScratch.length=0,this.raycaster.intersectObjects(this.interactiveMeshes,!1,this.hitScratch),this.hitScratch.length===0))return null;const o=this.hitScratch[0].object.userData;return typeof o.projectId!="string"||typeof o.panelIndex!="number"?null:{projectId:o.projectId,panelIndex:o.panelIndex}}pickGalleryPanelAtClient(t,s){const o=this.canvas.getBoundingClientRect();if(o.width<=0||o.height<=0)return null;const n=(t-o.left)/o.width*2-1,a=-((s-o.top)/o.height)*2+1;return this.pickGalleryPanelFromNdc(n,a)}updateHoverFromPointerNdc(){var s,o;if(this.disposed||!this.galleryAssembly||!this.pointer.active)return;if(this.progress<an||this.progress>rn){this.clearPointerHover();return}const t=this.pickGalleryPanelFromNdc(this.pointer.x,this.pointer.y);if(t){this.canvas.style.cursor!=="pointer"&&(this.canvas.style.cursor="pointer"),(t.panelIndex!==this.pointerHoveredIndex||t.projectId!==this.pointerHoveredProjectId)&&(this.pointerHoveredIndex=t.panelIndex,this.pointerHoveredProjectId=t.projectId,this.galleryAssembly.setHoveredIndex(t.panelIndex),(o=(s=this.callbacks).onPanelHover)==null||o.call(s,t.projectId,t.panelIndex));return}this.clearPointerHover()}clearPointerHover(){var t,s,o;this.canvas.style.cursor!==""&&(this.canvas.style.cursor=""),(this.pointerHoveredIndex!==-1||this.pointerHoveredProjectId!==null)&&(this.pointerHoveredIndex=-1,this.pointerHoveredProjectId=null,(t=this.galleryAssembly)==null||t.setHoveredIndex(this.uiHoveredIndex),(o=(s=this.callbacks).onPanelHover)==null||o.call(s,null,-1))}}export{Ah as FilmEngine};
