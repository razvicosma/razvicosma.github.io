/** Kept separate from FilmEngine so the check does not pull in three.js. */
export function isWebGLAvailable(): boolean {
  try {
    const scratch = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext && (scratch.getContext('webgl2') || scratch.getContext('webgl')),
    );
  } catch {
    return false;
  }
}
