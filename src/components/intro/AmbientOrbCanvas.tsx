"use client";

import React, { useEffect, useRef, useState } from "react";
import { IntroSceneId } from "@/utils/introTimeline";

interface AmbientOrbCanvasProps {
  sceneId: IntroSceneId;
  sceneProgress: number;
  elapsedTime: number;
}

function drawRadialGlow(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  rInner: number,
  rOuter: number,
  stops: Array<[number, string]>
) {
  const grad = ctx.createRadialGradient(x, y, rInner, x, y, Math.max(1, rOuter));
  for (const [offset, color] of stops) {
    grad.addColorStop(offset, color);
  }
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(x, y, Math.max(1, rOuter), 0, Math.PI * 2);
  ctx.fill();
}

export function AmbientOrbCanvas({
  sceneId,
  sceneProgress,
  elapsedTime,
}: AmbientOrbCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [sizeTick, setSizeTick] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => {
      setSizeTick((v) => v + 1);
    });
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth || window.innerWidth;
    const height = canvas.clientHeight || window.innerHeight;
    const targetW = Math.floor(width * dpr);
    const targetH = Math.floor(height * dpr);

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    ctx.save();
    ctx.scale(dpr, dpr);

    const cx = width * 0.5;
    const cy = height * 0.5;
    const minDim = Math.min(width, height);
    const maxDim = Math.max(width, height);
    const p = Math.max(0, Math.min(1, sceneProgress));
    const t = elapsedTime;

    // 1. Base atmospheric canvas fill tailored to each scene
    if (sceneId === "services-deck") {
      // Video 00:25-00:32: luminous cerulean blue fading into warm sand/apricot horizon
      const sky = ctx.createLinearGradient(0, 0, 0, height);
      sky.addColorStop(0, "#245599");
      sky.addColorStop(0.54, "#4A78B5");
      sky.addColorStop(0.84, "#8E939D");
      sky.addColorStop(1, "#C3A886");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, width, height);

      // Subtle atmospheric soft warmth behind cards
      drawRadialGlow(ctx, cx * 0.72, cy * 0.6, 0, maxDim * 0.55, [
        [0, "rgba(232, 108, 76, 0.22)"],
        [0.55, "rgba(66, 114, 181, 0.08)"],
        [1, "rgba(0, 0, 0, 0)"],
      ]);
    } else if (sceneId === "finale") {
      // Video 00:36-00:44: luminous cobalt & coral sky shifting to deep eclipse aura
      const bgGrad = ctx.createLinearGradient(0, 0, width, height);
      bgGrad.addColorStop(0, "#1D3C70");
      bgGrad.addColorStop(0.52, "#40689E");
      bgGrad.addColorStop(1, "#121C30");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Ambient warm coral bloom
      drawRadialGlow(
        ctx,
        cx + Math.cos(t * 0.8) * width * 0.14,
        cy - height * 0.06,
        0,
        maxDim * 0.6,
        [
          [0, "rgba(232, 104, 78, 0.55)"],
          [0.45, "rgba(182, 88, 76, 0.24)"],
          [1, "rgba(18, 28, 48, 0)"],
        ]
      );

      // 3D-tilted concentric orbital rings (00:38 - 00:41)
      const ringReveal =
        p < 0.24
          ? p / 0.24
          : p < 0.78
          ? 1
          : Math.max(0.22, 1 - (p - 0.78) / 0.22);

      ctx.save();
      ctx.translate(cx, cy);
      const tiltAngle = -0.35 + p * 0.85;
      ctx.rotate(tiltAngle);

      const ringCount = 4;
      for (let i = 0; i < ringCount; i++) {
        const radiusX = minDim * (0.24 + i * 0.155) * (0.75 + p * 0.55);
        const radiusY = radiusX * (0.34 + 0.12 * Math.sin(t + i));
        const ringGrad = ctx.createLinearGradient(-radiusX, 0, radiusX, 0);
        ringGrad.addColorStop(0, `rgba(225, 102, 74, ${0.58 * ringReveal})`);
        ringGrad.addColorStop(0.42, `rgba(11, 18, 34, ${0.72 * ringReveal})`);
        ringGrad.addColorStop(0.75, `rgba(74, 128, 198, ${0.62 * ringReveal})`);
        ringGrad.addColorStop(1, `rgba(232, 118, 86, ${0.52 * ringReveal})`);

        ctx.strokeStyle = ringGrad;
        ctx.lineWidth = Math.max(12, minDim * (0.042 - i * 0.005));
        ctx.beginPath();
        ctx.ellipse(0, 0, radiusX, radiusY, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();

      // Central glowing sun-to-eclipse sphere
      const orbRadius = minDim * (p < 0.56 ? 0.1 : 0.13);
      drawRadialGlow(ctx, cx, cy, 0, orbRadius * 3.1, [
        [0, "rgba(255, 206, 115, 0.85)"],
        [0.32, "rgba(232, 104, 78, 0.58)"],
        [0.65, "rgba(74, 122, 192, 0.35)"],
        [1, "rgba(0, 0, 0, 0)"],
      ]);

      // Dark eclipse core emerges softly on final beat
      if (p > 0.58) {
        const coreAlpha = Math.min(0.88, (p - 0.58) * 3.2);
        ctx.fillStyle = `rgba(10, 14, 22, ${coreAlpha})`;
        ctx.beginPath();
        ctx.arc(cx, cy, orbRadius * 0.72, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      // Deep nocturnal cobalt-ink backdrop shared by scenes 1, 2, 3, 4, 5, 7
      const baseGrad = ctx.createRadialGradient(
        cx,
        cy,
        minDim * 0.05,
        cx,
        cy,
        maxDim * 0.85
      );
      baseGrad.addColorStop(0, "#17253D");
      baseGrad.addColorStop(0.55, "#0D1524");
      baseGrad.addColorStop(1, "#060910");
      ctx.fillStyle = baseGrad;
      ctx.fillRect(0, 0, width, height);
    }

    // 2. Scene-specific signature kinetic motion forms
    if (sceneId === "profile-scroll") {
      // 00:00-00:02: Soft coral-cobalt radial orbs morphing into glowing vertical flame beam
      const beamBlend = Math.min(1, p * 2.1);
      const orbAlpha = Math.max(0, 1 - p * 1.8);

      // Wide cobalt-coral ambient halo
      drawRadialGlow(ctx, cx, cy, 0, minDim * 0.72, [
        [0, "rgba(229, 103, 76, 0.62)"],
        [0.42, "rgba(86, 134, 198, 0.42)"],
        [0.78, "rgba(24, 48, 84, 0.25)"],
        [1, "rgba(6, 9, 16, 0)"],
      ]);

      // Opening 3 stacked floating glowing spheres (frame 00:00)
      if (orbAlpha > 0.01) {
        const spheres = [
          { y: cy - minDim * 0.28, r: minDim * 0.036 },
          { y: cy - minDim * 0.16, r: minDim * 0.062 },
          { y: cy + minDim * 0.03, r: minDim * 0.14 },
        ];
        for (const s of spheres) {
          drawRadialGlow(ctx, cx, s.y - p * 30, 0, s.r * 1.45, [
            [0, `rgba(174, 192, 224, ${0.72 * orbAlpha})`],
            [0.55, `rgba(228, 102, 74, ${0.65 * orbAlpha})`],
            [1, "rgba(228, 102, 74, 0)"],
          ]);
        }
      }

      // Vertical luminous coral-cobalt pillar behind scrolling text (frames 00:01-00:02)
      if (beamBlend > 0.01) {
        const pillarW = minDim * 0.42;
        const pillarGrad = ctx.createLinearGradient(
          cx - pillarW,
          0,
          cx + pillarW,
          0
        );
        pillarGrad.addColorStop(0, "rgba(10, 14, 24, 0)");
        pillarGrad.addColorStop(0.28, `rgba(68, 118, 184, ${0.42 * beamBlend})`);
        pillarGrad.addColorStop(0.5, `rgba(229, 104, 78, ${0.74 * beamBlend})`);
        pillarGrad.addColorStop(0.72, `rgba(68, 118, 184, ${0.42 * beamBlend})`);
        pillarGrad.addColorStop(1, "rgba(10, 14, 24, 0)");

        ctx.fillStyle = pillarGrad;
        ctx.fillRect(cx - pillarW, 0, pillarW * 2, height);
      }
    } else if (sceneId === "identity" || sceneId === "skills-intro") {
      // 00:03-00:07: Glowing vertical coral core flanked by deep luminous cobalt wings
      const driftX = Math.sin(t * 0.9) * width * 0.03;
      const spread = sceneId === "skills-intro" ? minDim * 0.68 : minDim * 0.46;

      const beamGrad = ctx.createLinearGradient(
        cx + driftX - spread,
        0,
        cx + driftX + spread,
        0
      );
      beamGrad.addColorStop(0, "rgba(12, 20, 36, 0)");
      beamGrad.addColorStop(0.22, "rgba(64, 110, 174, 0.56)");
      beamGrad.addColorStop(0.5, "rgba(228, 102, 76, 0.72)");
      beamGrad.addColorStop(0.78, "rgba(64, 110, 174, 0.56)");
      beamGrad.addColorStop(1, "rgba(12, 20, 36, 0)");

      ctx.fillStyle = beamGrad;
      ctx.fillRect(cx + driftX - spread, 0, spread * 2, height);

      if (sceneId === "skills-intro") {
        // Warm horizontal sweep halo behind "I've got the skills!"
        drawRadialGlow(ctx, cx, cy, 0, maxDim * 0.58, [
          [0, "rgba(232, 118, 86, 0.45)"],
          [0.45, "rgba(88, 134, 196, 0.34)"],
          [1, "rgba(10, 14, 24, 0)"],
        ]);
      }
    } else if (sceneId === "skills-funnel") {
      // 00:08-00:11: ICONIC parabolic split dark hemispheres + glowing coral-gold funnel + descending orb bead
      // Upper luminous coral-gold-cobalt wash
      const topWash = ctx.createLinearGradient(0, 0, 0, height);
      topWash.addColorStop(0, "#E3684E");
      topWash.addColorStop(0.32, "#B85F5A");
      topWash.addColorStop(0.62, "#2A5694");
      topWash.addColorStop(1, "#090D16");
      ctx.fillStyle = topWash;
      ctx.fillRect(0, 0, width, height);

      // Left & right dark curved parabolic lobes framing the glowing vertical hourglass channel
      const gap = minDim * (0.045 + 0.032 * Math.sin(p * Math.PI * 2));
      const lobeRadius = maxDim * 0.52;
      const lobeY = cy + height * 0.16;

      // Left dark lobe with luminous cobalt rim
      const leftCenterX = cx - gap - lobeRadius * 0.94;
      const leftGrad = ctx.createRadialGradient(
        leftCenterX + lobeRadius * 0.6,
        lobeY - lobeRadius * 0.3,
        lobeRadius * 0.1,
        leftCenterX,
        lobeY,
        lobeRadius * 1.04
      );
      leftGrad.addColorStop(0, "#0A0D14");
      leftGrad.addColorStop(0.76, "#101929");
      leftGrad.addColorStop(0.94, "#3A64A0");
      leftGrad.addColorStop(1, "rgba(227, 104, 78, 0.45)");
      ctx.fillStyle = leftGrad;
      ctx.beginPath();
      ctx.arc(leftCenterX, lobeY, lobeRadius, 0, Math.PI * 2);
      ctx.fill();

      // Right dark lobe with luminous cobalt rim
      const rightCenterX = cx + gap + lobeRadius * 0.94;
      const rightGrad = ctx.createRadialGradient(
        rightCenterX - lobeRadius * 0.6,
        lobeY - lobeRadius * 0.3,
        lobeRadius * 0.1,
        rightCenterX,
        lobeY,
        lobeRadius * 1.04
      );
      rightGrad.addColorStop(0, "#0A0D14");
      rightGrad.addColorStop(0.76, "#101929");
      rightGrad.addColorStop(0.94, "#3A64A0");
      rightGrad.addColorStop(1, "rgba(227, 104, 78, 0.45)");
      ctx.fillStyle = rightGrad;
      ctx.beginPath();
      ctx.arc(rightCenterX, lobeY, lobeRadius, 0, Math.PI * 2);
      ctx.fill();

      // Glowing central luminous bead gliding through the funnel channel
      const beadY = height * (0.28 + ((p * 2.4) % 1) * 0.48);
      drawRadialGlow(ctx, cx, beadY, 0, minDim * 0.12, [
        [0, "rgba(255, 224, 130, 0.96)"],
        [0.36, "rgba(236, 114, 78, 0.8)"],
        [0.72, "rgba(80, 134, 206, 0.35)"],
        [1, "rgba(0, 0, 0, 0)"],
      ]);
    } else if (sceneId === "reviews-showcase") {
      // 00:12-00:24: Bullseye glowing coral-yellow-cobalt orb -> layered concentric coral/cobalt backdrop rings
      if (p < 0.24) {
        // Intro bullseye orb behind "And rave client reviews!"
        const pulse = 0.85 + Math.sin(p * Math.PI * 4) * 0.12;
        drawRadialGlow(ctx, cx, cy, 0, minDim * 0.68 * pulse, [
          [0, "rgba(250, 202, 104, 0.92)"],
          [0.28, "rgba(229, 104, 76, 0.84)"],
          [0.58, "rgba(66, 116, 184, 0.68)"],
          [1, "rgba(10, 16, 28, 0)"],
        ]);
      } else {
        // Layered coral & cobalt atmospheric wings behind the concentric review pill ribbons
        drawRadialGlow(ctx, cx - width * 0.24, cy, 0, minDim * 0.68, [
          [0, "rgba(229, 104, 78, 0.62)"],
          [0.55, "rgba(64, 110, 174, 0.32)"],
          [1, "rgba(8, 12, 22, 0)"],
        ]);
        drawRadialGlow(ctx, cx + width * 0.24, cy, 0, minDim * 0.68, [
          [0, "rgba(74, 124, 194, 0.62)"],
          [0.55, "rgba(229, 104, 78, 0.28)"],
          [1, "rgba(8, 12, 22, 0)"],
        ]);

        // Subtle animated concentric stadium rings echoing frames 00:18-00:24
        const ringScale = 0.92 + Math.sin(t * 1.2) * 0.04;
        const sizes = [
          { w: width * 0.84 * ringScale, h: height * 0.72 * ringScale, a: 0.22 },
          { w: width * 0.7 * ringScale, h: height * 0.56 * ringScale, a: 0.34 },
          { w: width * 0.56 * ringScale, h: height * 0.42 * ringScale, a: 0.45 },
        ];
        for (const ring of sizes) {
          const rx = cx - ring.w / 2;
          const ry = cy - ring.h / 2;
          const rad = Math.min(ring.h / 2, 160);
          const strokeGrad = ctx.createLinearGradient(rx, cy, rx + ring.w, cy);
          strokeGrad.addColorStop(0, `rgba(232, 106, 78, ${ring.a})`);
          strokeGrad.addColorStop(0.5, `rgba(74, 126, 198, ${ring.a * 1.15})`);
          strokeGrad.addColorStop(1, `rgba(232, 106, 78, ${ring.a})`);

          ctx.strokeStyle = strokeGrad;
          ctx.lineWidth = Math.max(10, minDim * 0.024);
          ctx.beginPath();
          ctx.roundRect(rx, ry, ring.w, ring.h, rad);
          ctx.stroke();
        }
      }
    } else if (sceneId === "packages") {
      // 00:33-00:35: Deep cobalt-slate atmosphere with warm coral glow bottom-right & cobalt top-left
      drawRadialGlow(ctx, width * 0.22, height * 0.28, 0, maxDim * 0.58, [
        [0, "rgba(68, 118, 186, 0.58)"],
        [0.6, "rgba(24, 48, 86, 0.25)"],
        [1, "rgba(6, 10, 18, 0)"],
      ]);
      drawRadialGlow(ctx, width * 0.82, height * 0.74, 0, maxDim * 0.55, [
        [0, "rgba(226, 106, 78, 0.52)"],
        [0.52, "rgba(182, 110, 74, 0.22)"],
        [1, "rgba(6, 10, 18, 0)"],
      ]);
    }

    ctx.restore();
  }, [sceneId, sceneProgress, elapsedTime, sizeTick]);

  return (
    <canvas
      ref={canvasRef}
      data-testid="intro-ambient-canvas"
      aria-hidden="true"
      className="absolute inset-0 w-full h-full block pointer-events-none"
      style={{
        backgroundImage:
          "radial-gradient(52% 48% at 50% 50%, rgba(229, 103, 76, 0.52) 0%, rgba(72, 118, 184, 0.36) 44%, rgba(8, 12, 21, 0.98) 84%)",
      }}
    />
  );
}
