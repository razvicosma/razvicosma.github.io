import * as THREE from 'three';
import { FullScreenQuad, Pass } from 'three/examples/jsm/postprocessing/Pass.js';
import { CopyShader } from 'three/examples/jsm/shaders/CopyShader.js';

/**
 * Draws the scene into its own antialiased buffer, then copies the result to the composer.
 * The composer's full-size buffers can then stay plain, which saves a lot of GPU memory and work.
 */
export class ScenePass extends Pass {
  private readonly target: THREE.WebGLRenderTarget | null;
  private readonly copy: THREE.ShaderMaterial;
  private readonly quad: FullScreenQuad;

  constructor(
    private readonly scene: THREE.Scene,
    private readonly camera: THREE.Camera,
    samples: number,
    type: THREE.TextureDataType
  ) {
    super();
    this.needsSwap = false;
    this.target = samples > 0 ? new THREE.WebGLRenderTarget(1, 1, { type, samples }) : null;
    this.copy = new THREE.ShaderMaterial({
      uniforms: { tDiffuse: { value: this.target?.texture ?? null }, opacity: { value: 1 } },
      vertexShader: CopyShader.vertexShader,
      fragmentShader: CopyShader.fragmentShader,
      blending: THREE.NoBlending,
      depthTest: false,
      depthWrite: false,
    });
    this.quad = new FullScreenQuad(this.copy);
  }

  override setSize(width: number, height: number): void {
    this.target?.setSize(width, height);
  }

  override render(
    renderer: THREE.WebGLRenderer,
    _writeBuffer: THREE.WebGLRenderTarget,
    readBuffer: THREE.WebGLRenderTarget
  ): void {
    const autoClear = renderer.autoClear;
    renderer.autoClear = false;
    renderer.setRenderTarget(this.target ?? readBuffer);
    renderer.clear();
    renderer.render(this.scene, this.camera);
    if (this.target) {
      renderer.setRenderTarget(readBuffer);
      this.quad.render(renderer);
    }
    renderer.autoClear = autoClear;
  }

  override dispose(): void {
    this.target?.dispose();
    this.copy.dispose();
    this.quad.dispose();
  }
}
