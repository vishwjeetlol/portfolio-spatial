/** Startup capability gate. Decides whether the shared Three.js stage may mount. Never forces WebGL. */
export interface CapabilityReport {
  ok: boolean;
  reason: string;     // human readable
  renderer?: string;
  reducedMotion: boolean;
  medianFrameMs?: number;
}

const SOFTWARE_RE = /swiftshader|llvmpipe|softpipe|software|microsoft basic render|mesa offscreen|apple software|angle \(.*(swiftshader|llvmpipe)/i;
export const prefersReducedMotion = () =>
  typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

function probeFrames(gl: WebGLRenderingContext, canvas: HTMLCanvasElement): Promise<number | undefined> {
  return new Promise((resolve) => {
    if (document.hidden) return resolve(undefined); // can't time a hidden tab; don't penalise
    const dts: number[] = [];
    let last = performance.now();
    const t0 = last;
    const tick = (now: number) => {
      gl.clearColor(Math.random(), 0.2, 0.4, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      dts.push(now - last);
      last = now;
      if (dts.length >= 12 || now - t0 > 1500) {
        const s = dts.slice(2).sort((a, b) => a - b); // drop warm-up frames
        return resolve(s.length >= 3 ? s[Math.floor(s.length / 2)] : 999);
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    void canvas;
  });
}

export async function checkCapability(): Promise<CapabilityReport> {
  const reducedMotion = prefersReducedMotion();
  try {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 256;
    // failIfMajorPerformanceCaveat => browsers refuse WebGL when only a software rasteriser exists
    const attrs = { failIfMajorPerformanceCaveat: true, powerPreference: 'high-performance' as const };
    const gl = (canvas.getContext('webgl2', attrs) || canvas.getContext('webgl', attrs)) as WebGLRenderingContext | null;
    if (!gl) {
      const soft = document.createElement('canvas').getContext('webgl');
      return { ok: false, reducedMotion, reason: soft ? 'Hardware acceleration is off or weak (software WebGL only)' : 'WebGL is unavailable' };
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const renderer = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : String(gl.getParameter(gl.RENDERER));
    if (SOFTWARE_RE.test(renderer)) {
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return { ok: false, reducedMotion, renderer, reason: `Software renderer detected (${renderer})` };
    }
    if (reducedMotion) {
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return { ok: false, reducedMotion, renderer, reason: 'Reduced motion requested by your system' };
    }
    const median = await probeFrames(gl, canvas);
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    if (median !== undefined && median > 34) {
      return { ok: false, reducedMotion, renderer, medianFrameMs: median, reason: `Slow frame timing (${median.toFixed(0)} ms/frame)` };
    }
    return { ok: true, reducedMotion, renderer, medianFrameMs: median, reason: `GPU: ${renderer.replace(/^ANGLE \(|\)$/g, '')}` };
  } catch (e) {
    return { ok: false, reducedMotion, reason: 'WebGL check failed' };
  }
}
