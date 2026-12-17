"use client";

import { useEffect } from "react";
import * as THREE from "three";

// Three.js >=0.163 removed legacy shader chunks that @shadergradient/react still includes
if (typeof THREE !== "undefined" && THREE.ShaderChunk) {
  const chunks = THREE.ShaderChunk as Record<string, string>;
  chunks.cube_uv_reflection_fragment ??= "";
  chunks.uv2_pars_vertex ??= "";
  chunks.uv2_vertex ??= "";
  chunks.uv2_pars_fragment ??= "";
  chunks.encodings_fragment ??= "";
}

import { ShaderGradient, ShaderGradientCanvas } from "@shadergradient/react";

/**
 * Hero background — animated 3D gradient (ShaderGradient).
 * Lives behind the ILHAM wordmark; lazy-loaded by Hero, which paints the
 * void black underneath while the chunk loads, then shows the gradient
 * directly (no still-image flash).
 *
 * Colors follow the DESIGN-2.md palette: black-void base with the red
 * flare accent (#B52A22 / #E04435). The third color is a deep ink so
 * the gradient stays monochrome-dominant with a controlled red glow.
 */
export default function HeroScene({ onReady }: { onReady?: () => void }) {
  // ShaderGradientCanvas exposes no "first frame" event, so two frames after
  // mount is the closest reliable signal that the shader has painted.
  useEffect(() => {
    if (!onReady) return;
    let inner = 0;
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => onReady());
    });
    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
    };
  }, [onReady]);

  return (
    <div className="absolute inset-0" aria-hidden>
      <ShaderGradientCanvas
        style={{ position: "absolute", inset: 0 }}
        pixelDensity={1}
        fov={45}
        pointerEvents="none"
        /* Keep the WebGL canvas mounted when the hero leaves the viewport.
           The default (true) unmounts it, so scrolling back up flashes the
           static fallback until a fresh context renders its first frame. */
        lazyLoad={false}
      >
        <ShaderGradient
          animate="on"
          brightness={1.0}
          cAzimuthAngle={270}
          cDistance={0.5}
          cPolarAngle={180}
          cameraZoom={15.1}
          color1="#0a0a0a"
          color2="#b52a22"
          color3="#111111"
          grain="on"
          /* "3d" lights the sphere with an ambient light instead of an HDR
             env map. @shadergradient/react fetches all three env maps eagerly
             (city/dawn/lobby, ~1.5 MB each, ~4.5 MB total) from a third-party
             origin whenever lightType is "env". Don't switch back without
             self-hosting them. */
          lightType="3d"
          positionX={-0.1}
          positionY={0}
          positionZ={0}
          range="disabled"
          rangeEnd={40}
          rangeStart={0}
          rotationX={0}
          rotationY={130}
          rotationZ={70}
          shader="defaults"
          type="sphere"
          uAmplitude={3.2}
          uDensity={0.8}
          uFrequency={5.5}
          uSpeed={0.3}
          uStrength={0.3}
          uTime={0}
          wireframe={false}
        />
      </ShaderGradientCanvas>
    </div>
  );
}
