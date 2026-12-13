/** Zero-dependency WebGL probe — mirrors the NEXORA approach. */
export function hasWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas')
    const gl2 = canvas.getContext('webgl2') as WebGLRenderingContext | null
    const gl =
      gl2 ??
      (canvas.getContext('webgl') as WebGLRenderingContext | null) ??
      (canvas.getContext('experimental-webgl') as WebGLRenderingContext | null)
    if (!gl) return false
    const ext = gl.getExtension('WEBGL_debug_renderer_info')
    if (ext) {
      const renderer = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL))
      if (/swiftshader|llvmpipe|software|mesa classic/i.test(renderer)) return false
    }
    return true
  } catch {
    return false
  }
}
