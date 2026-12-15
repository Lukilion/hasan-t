"use client";

import React, { useEffect, useRef, useState } from "react";

interface CubeFaceConfig {
  id: number;
  className: string;
  label: string;
  letter?: string;
  isPortrait?: boolean;
  targetRx: number;
  targetRy: number;
}

const FACES: CubeFaceConfig[] = [
  { id: 0, className: "cube__face--front", letter: "H", label: "H · HASAN", targetRx: -12, targetRy: 0 },
  { id: 1, className: "cube__face--right", letter: "A", label: "A · ARCHITECT", targetRx: -12, targetRy: -90 },
  { id: 2, className: "cube__face--back", letter: "S", label: "S · SYSTEMS", targetRx: -12, targetRy: -180 },
  { id: 3, className: "cube__face--left", letter: "A", label: "A · AUTOMATION", targetRx: -12, targetRy: -270 },
  { id: 4, className: "cube__face--top", letter: "N", label: "N · NEXT-GEN", targetRx: -90, targetRy: 0 },
  { id: 5, className: "cube__face--bottom", isPortrait: true, label: "CEO · RELIABLZ", targetRx: 90, targetRy: 0 },
];

export function HeroCube() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [rotation, setRotation] = useState({ rx: -14, ry: 22 });
  const dragging = useRef(false);
  const lastPos = useRef({ x: 0, y: 0 });
  const manualOverrideUntil = useRef(0);

  useEffect(() => {
    const cycle = setInterval(() => {
      if (Date.now() < manualOverrideUntil.current || dragging.current) return;
      setActiveIndex((prev) => {
        const next = (prev + 1) % FACES.length;
        const face = FACES[next];
        setRotation({ rx: face.targetRx, ry: face.targetRy });
        return next;
      });
    }, 2600);
    return () => clearInterval(cycle);
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    dragging.current = true;
    lastPos.current = { x: e.clientX, y: e.clientY };
    manualOverrideUntil.current = Date.now() + 6000;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    const dx = e.clientX - lastPos.current.x;
    const dy = e.clientY - lastPos.current.y;
    lastPos.current = { x: e.clientX, y: e.clientY };
    setRotation((prev) => ({
      rx: Math.max(-95, Math.min(95, prev.rx - dy * 0.55)),
      ry: prev.ry + dx * 0.65,
    }));
  };

  const handlePointerUp = () => {
    dragging.current = false;
  };

  const activeFace = FACES[activeIndex];

  return (
    <div className="cube-scene-wrapper py-6">
      <div
        className={`cube-ambient-glow ${
          activeFace.isPortrait ? "glow-img" : "glow-letter"
        }`}
      />
      <div
        className="cube-scene cursor-grab active:cursor-grabbing"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        title="Drag to rotate 3D cube"
      >
        <div
          className="cube"
          style={{
            transform: `rotateX(${rotation.rx}deg) rotateY(${rotation.ry}deg)`,
            transition: dragging.current
              ? "none"
              : "transform 1.15s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {FACES.map((face) => {
            const isActive = face.id === activeIndex;
            return (
              <div
                key={face.id}
                className={`cube__face ${face.className} ${
                  isActive ? "face-active" : ""
                }`}
              >
                {face.isPortrait ? (
                  <div
                    className={`img-face-inner ${isActive ? "img-zoomed" : ""}`}
                  >
                    <img
                      src="/images/hasan.jpg"
                      alt="Hasan T. — Full-Stack Developer & CEO of Reliablz"
                      className={`cube-portrait ${
                        isActive ? "portrait-active" : ""
                      }`}
                    />
                    <span className="img-scan-line" />
                    <span className="img-corner tl" />
                    <span className="img-corner tr" />
                    <span className="img-corner bl" />
                    <span className="img-corner br" />
                  </div>
                ) : (
                  <>
                    {isActive && <span className="letter-ring" />}
                    <span
                      className={`cube-letter ${
                        isActive ? "letter-active" : ""
                      }`}
                    >
                      {face.letter}
                    </span>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Face Pills */}
      <div className="flex flex-col items-center gap-3 z-10">
        <div className="face-label">{activeFace.label}</div>
        <div className="flex items-center gap-2">
          {FACES.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => {
                manualOverrideUntil.current = Date.now() + 5000;
                setActiveIndex(f.id);
                setRotation({ rx: f.targetRx, ry: f.targetRy });
              }}
              aria-label={`Rotate to ${f.label}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                activeIndex === f.id
                  ? "w-6 bg-[#FFA012] shadow-[0_0_10px_#FFA012]"
                  : "w-2 bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
