"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * WebGL text tunnel, ported from Framer's TextTunnel component
 * (framer.com/m/TextTunnel-9LXjHa).
 *
 * The statement is drawn to a 2D canvas and tiled vertically as a texture.
 * An orthographic tunnel shader stretches the rows toward the top and bottom
 * edges, with chromatic dispersion and bloom at the distortion band. Font
 * size, weight, family and text-transform are read from the container's
 * computed style, so Tailwind classes stay in charge of the type.
 *
 * Deviations from the original: three is the project's installed copy rather
 * than a CDN import, the scene boots lazily when the section nears the
 * viewport, and reduced-motion users get the static statement.
 */

const GAP = 90;
const SCROLL_SPEED = 16;
const STRETCH_Y = 55;
const STRETCH_X = 30;
const FALLOFF = 55;
const BLOOM = 30;
const CHROMATIC = 20;

const VERTEX = `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position, 1.0); }
`;

const FRAGMENT = `
precision highp float;
uniform sampler2D uTexture;
uniform sampler2D uGlowTexture;
uniform float uTime, uStretchY, uStretchX, uChroma, uFalloff, uBloom, uRepeatY, uAspect;
varying vec2 vUv;

void main() {
    vec2 uv = vUv;
    float relY = uv.y - 0.5;

    // Falloff mask: how fast the distortion kicks in from edge to centre.
    float centerPower = mix(1.2, 12.0, uFalloff / 100.0);
    float mask = clamp(pow(abs(relY) * 2.0, centerPower), 0.0, 1.0);

    // Horizontal expansion at the edges.
    float xExpansion = 1.0 + mask * (uStretchX / 100.0) * 10.0;
    float warpedX = ((uv.x - 0.5) / xExpansion) + 0.5;

    // Vertical tunnel depth.
    float depth = mask * (uStretchY / 100.0) * 15.0;
    float warpedY = relY / (1.0 + depth);
    float texY = mod(warpedY * uRepeatY + uTime + 0.5, 1.0);

    // Smooth spectral dispersion across 8 samples.
    float chroma = (uChroma / 100.0) * 0.05 * mask;
    vec3 chromaCol = vec3(0.0);
    float chromaWeightSum = 0.0;
    const float CSTEPS = 8.0;
    for (float ci = 0.0; ci < CSTEPS; ci++) {
        float t = ci / (CSTEPS - 1.0);
        float offset = (t - 0.5) * chroma * 2.0;
        float sY = mod((warpedY + offset) * uRepeatY + uTime + 0.5, 1.0);
        vec3 sCol = texture2D(uTexture, vec2(warpedX, sY)).rgb;
        float rW = smoothstep(0.5, 0.0, t);
        float gW = 1.0 - abs(t - 0.5) * 2.0;
        float bW = smoothstep(0.5, 1.0, t);
        chromaCol += sCol * vec3(rW, gW, bW);
        chromaWeightSum += (rW + gW + bW);
    }
    vec3 finalCol = chromaCol / max(chromaWeightSum / 3.0, 0.001);

    // Additive bloom on top of the distortion.
    float rawBloom = uBloom / 100.0;
    float bloomIntensity = rawBloom * rawBloom * 0.25;
    vec3 result = finalCol;

    if (bloomIntensity > 0.0) {
        vec2 baseTC = vec2(warpedX, texY);
        float noise = fract(sin(dot(baseTC, vec2(12.9898, 78.233))) * 43758.5453);
        vec2 jitter = (vec2(noise) - 0.5) * 0.002 * bloomIntensity;
        vec3 blurredCol = texture2D(uGlowTexture, baseTC + jitter).rgb;
        float lum = dot(finalCol, vec3(0.299, 0.587, 0.114));
        float centerBias = mix(0.4, 1.0, 1.0 - mask);
        vec3 highlights = finalCol * pow(max(lum, 0.0), 1.1) * bloomIntensity * 22.0 * centerBias;
        vec3 aura = blurredCol * bloomIntensity * 12.0 * centerBias;
        result = finalCol + highlights + aura;
    }

    gl_FragColor = vec4(result, 1.0);
}
`;

export function TextTunnel({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const host = canvasRef.current;
    if (!container || !host) return;
    setReady(false);
    if (reduced) return;

    let cancelled = false;
    let stop: (() => void) | undefined;

    const init = async () => {
      const THREE = await import("three");
      if (cancelled) return;

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      const uniforms = {
        uTexture: { value: null as import("three").Texture | null },
        uGlowTexture: { value: null as import("three").Texture | null },
        uTime: { value: 0 },
        uStretchY: { value: STRETCH_Y },
        uStretchX: { value: STRETCH_X },
        uChroma: { value: CHROMATIC },
        uCurvature: { value: 0 },
        uFalloff: { value: FALLOFF },
        uBloom: { value: BLOOM },
        uRepeatY: { value: 1 },
        uAspect: { value: 1 },
      };
      const material = new THREE.ShaderMaterial({
        uniforms,
        vertexShader: VERTEX,
        fragmentShader: FRAGMENT,
      });
      const geometry = new THREE.PlaneGeometry(2, 2);
      scene.add(new THREE.Mesh(geometry, material));

      const buildTexture = () => {
        const w = container.clientWidth;
        const h = container.clientHeight;
        if (!w || !h) return;

        const style = getComputedStyle(container);
        const fontSize = parseFloat(style.fontSize) || 48;
        const lineHeight = parseFloat(style.lineHeight) || fontSize * 1.1;
        const letterSpacing = parseFloat(style.letterSpacing);
        const source =
          style.textTransform === "uppercase" ? text.toUpperCase() : text;
        const lines = source.split("\n");
        const scale = Math.min(window.devicePixelRatio || 1, 2);
        const unitH = lineHeight * lines.length + GAP;
        const cw = Math.max(Math.round(w * scale), 1);
        const ch = Math.max(Math.round(unitH * scale), 1);

        const canvas = document.createElement("canvas");
        canvas.width = cw;
        canvas.height = ch;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        ctx.fillStyle = "#000000";
        ctx.fillRect(0, 0, cw, ch);
        ctx.font = `${style.fontWeight} ${fontSize * scale}px ${style.fontFamily}`;
        if ("letterSpacing" in ctx && Number.isFinite(letterSpacing)) {
          (
            ctx as CanvasRenderingContext2D & { letterSpacing: string }
          ).letterSpacing = `${letterSpacing * scale}px`;
        }
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "#ffffff";
        const blockTop = (ch - lineHeight * scale * lines.length) / 2;
        lines.forEach((line, i) => {
          ctx.fillText(
            line,
            cw / 2,
            blockTop + lineHeight * scale * (i + 0.5),
          );
        });

        // Bloom source: the same text blurred at three radii.
        const glow = document.createElement("canvas");
        glow.width = cw;
        glow.height = ch;
        const glowCtx = glow.getContext("2d");
        if (glowCtx) {
          for (const [blur, alpha] of [
            [6, 1],
            [16, 0.7],
            [40, 0.4],
          ] as const) {
            glowCtx.filter = `blur(${blur * scale}px)`;
            glowCtx.globalAlpha = alpha;
            glowCtx.drawImage(canvas, 0, 0);
          }
        }

        const texture = new THREE.CanvasTexture(canvas);
        texture.minFilter = texture.magFilter = THREE.LinearFilter;
        texture.wrapS = THREE.ClampToEdgeWrapping;
        texture.wrapT = THREE.RepeatWrapping;
        const glowTexture = new THREE.CanvasTexture(glow);
        glowTexture.minFilter = glowTexture.magFilter = THREE.LinearFilter;
        glowTexture.wrapS = THREE.ClampToEdgeWrapping;
        glowTexture.wrapT = THREE.RepeatWrapping;

        uniforms.uTexture.value?.dispose();
        uniforms.uGlowTexture.value?.dispose();
        uniforms.uTexture.value = texture;
        uniforms.uGlowTexture.value = glowTexture;
        uniforms.uRepeatY.value = h / unitH;
        uniforms.uAspect.value = w / h;

        renderer.setSize(w, h, false);
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
      };

      const clock = new THREE.Clock();
      let frame = 0;
      const tick = () => {
        uniforms.uTime.value +=
          Math.min(clock.getDelta(), 0.05) * (SCROLL_SPEED / 100);
        renderer.render(scene, camera);
        frame = requestAnimationFrame(tick);
      };
      const start = () => {
        if (frame) return;
        clock.getDelta();
        frame = requestAnimationFrame(tick);
      };
      const stopLoop = () => {
        cancelAnimationFrame(frame);
        frame = 0;
      };

      const resizeObserver = new ResizeObserver(buildTexture);
      resizeObserver.observe(container);
      buildTexture();
      start();
      setReady(true);

      // Only spend GPU frames while the tunnel is on screen.
      const visibility = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) start();
        else stopLoop();
      });
      visibility.observe(container);

      // next/font can still be swapping in when the first texture is drawn.
      document.fonts.ready.then(() => {
        if (!cancelled) buildTexture();
      });

      stop = () => {
        stopLoop();
        visibility.disconnect();
        resizeObserver.disconnect();
        uniforms.uTexture.value?.dispose();
        uniforms.uGlowTexture.value?.dispose();
        geometry.dispose();
        material.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        observer.disconnect();
        void init();
      },
      { rootMargin: "300px" },
    );
    observer.observe(container);

    return () => {
      cancelled = true;
      observer.disconnect();
      stop?.();
    };
  }, [reduced, text]);

  return (
    <>
      <div
        ref={containerRef}
        aria-hidden
        className={`relative overflow-hidden ${className}`}
      >
        <div ref={canvasRef} className="absolute inset-0" />
        {(!ready || reduced) && (
          <p className="absolute inset-0 flex items-center justify-center whitespace-pre-line text-center">
            {text}
          </p>
        )}
      </div>
      <p className="sr-only">{text}</p>
    </>
  );
}
