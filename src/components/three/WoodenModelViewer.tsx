"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, OrbitControls, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { Box, RotateCcw } from "lucide-react";

type Silhouette = "door" | "panel" | "mirror";

interface FinishSpec {
  id: string;
  label: string;
  baseHex: string;
  grainHex: string;
  roughness: number;
  metalness: number;
  note: string;
}

const FINISHES: FinishSpec[] = [
  {
    id: "indian-teak",
    label: "Indian Teak (Sagwan)",
    baseHex: "#9A673B",
    grainHex: "#694122",
    roughness: 0.48,
    metalness: 0.04,
    note: "Warm golden-honey grain inspired by PU-polished Sagwan.",
  },
  {
    id: "dark-walnut",
    label: "Natural Walnut",
    baseHex: "#5C3D2B",
    grainHex: "#362116",
    roughness: 0.44,
    metalness: 0.05,
    note: "Deep architectural walnut suited for grand entrances.",
  },
  {
    id: "warm-beige",
    label: "Limed Warm Oak",
    baseHex: "#C7B296",
    grainHex: "#9E8769",
    roughness: 0.58,
    metalness: 0.02,
    note: "Calm ivory-beige tone for minimalist contemporary rooms.",
  },
  {
    id: "ebonised",
    label: "Ebonised Charcoal",
    baseHex: "#2C2926",
    grainHex: "#191715",
    roughness: 0.42,
    metalness: 0.08,
    note: "Architectural matte-satin charcoal finish.",
  },
  {
    id: "raw-edhmr",
    label: "Raw Green EDHMR",
    baseHex: "#5A8A76",
    grainHex: "#426B5A",
    roughness: 0.78,
    metalness: 0.0,
    note: "Unfinished 850 kg/m³ moisture-resistant CNC board ready for primer/paint.",
  },
];

function createWoodTexture(baseHex: string, grainHex: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = grainHex;
    for (let i = 0; i < 160; i++) {
      ctx.globalAlpha = 0.08 + (i % 5) * 0.035;
      ctx.lineWidth = 0.8 + (i % 3) * 0.7;
      ctx.beginPath();
      const xBase = (i / 160) * 512;
      for (let y = 0; y <= 512; y += 24) {
        const wave = Math.sin(y * 0.018 + i * 0.45) * 8 + Math.cos(y * 0.008 - i * 0.2) * 4;
        if (y === 0) ctx.moveTo(xBase + wave, y);
        else ctx.lineTo(xBase + wave, y);
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(1.5, 2.2);
  return texture;
}

function WoodMaterial({ finish }: { finish: FinishSpec }) {
  const texture = useMemo(() => createWoodTexture(finish.baseHex, finish.grainHex), [finish.baseHex, finish.grainHex]);
  useEffect(() => () => texture.dispose(), [texture]);
  return (
    <meshStandardMaterial
      map={texture}
      roughness={finish.roughness}
      metalness={finish.metalness}
    />
  );
}

function ParametricDoubleDoor({ finish }: { finish: FinishSpec }) {
  const groupRef = useRef<THREE.Group | null>(null);
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.28) * 0.08;
    }
  });

  const brassMat = <meshStandardMaterial color="#A9855A" roughness={0.3} metalness={0.82} />;

  return (
    <group ref={groupRef} position={[0, 0.05, 0]}>
      {/* Outer door frame */}
      <mesh position={[-1.08, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.16, 3.04, 0.24]} />
        <WoodMaterial finish={finish} />
      </mesh>
      <mesh position={[1.08, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.16, 3.04, 0.24]} />
        <WoodMaterial finish={finish} />
      </mesh>
      <mesh position={[0, 1.48, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.32, 0.16, 0.26]} />
        <WoodMaterial finish={finish} />
      </mesh>
      {/* Left & right leaves */}
      {[-0.49, 0.49].map((leafX, idx) => (
        <group key={leafX} position={[leafX, -0.02, 0]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.96, 2.86, 0.11]} />
            <WoodMaterial finish={finish} />
          </mesh>
          {/* Upper & lower carved stepped panels */}
          {[0.58, -0.62].map((panelY) => (
            <group key={panelY} position={[0, panelY, 0.068]}>
              <mesh castShadow>
                <boxGeometry args={[0.68, 0.92, 0.032]} />
                <WoodMaterial finish={finish} />
              </mesh>
              <mesh position={[0, 0, 0.024]} castShadow>
                <boxGeometry args={[0.52, 0.74, 0.028]} />
                <WoodMaterial finish={finish} />
              </mesh>
              {/* Central lotus medallion */}
              <mesh position={[0, 0, 0.048]} rotation={[Math.PI / 2, 0, 0]} castShadow>
                <cylinderGeometry args={[0.13, 0.16, 0.025, 16]} />
                <WoodMaterial finish={finish} />
              </mesh>
              <mesh position={[0, 0, 0.062]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.045, 0.045, 0.018, 12]} />
                {brassMat}
              </mesh>
            </group>
          ))}
          {/* Slim antique bronze pull handle */}
          <mesh position={[idx === 0 ? 0.34 : -0.34, -0.02, 0.13]} castShadow>
            <cylinderGeometry args={[0.022, 0.022, 0.88, 16]} />
            {brassMat}
          </mesh>
          {[0.32, -0.36].map((mountY) => (
            <mesh
              key={mountY}
              position={[idx === 0 ? 0.34 : -0.34, mountY, 0.095]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <cylinderGeometry args={[0.014, 0.014, 0.08, 10]} />
              {brassMat}
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

function ParametricReliefPanel({ finish }: { finish: FinishSpec }) {
  const groupRef = useRef<THREE.Group | null>(null);
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.25) * 0.08;
    }
  });

  const slats = Array.from({ length: 17 }, (_, i) => i - 8);

  return (
    <group ref={groupRef} position={[0, 0.1, 0]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.5, 2.5, 0.08]} />
        <WoodMaterial finish={finish} />
      </mesh>
      {slats.map((idx) => {
        const wave = Math.cos(idx * 0.36) * 0.08 + 0.11;
        return (
          <mesh key={idx} position={[idx * 0.135, 0, 0.04 + wave / 2]} castShadow receiveShadow>
            <boxGeometry args={[0.088, 2.24, wave]} />
            <WoodMaterial finish={finish} />
          </mesh>
        );
      })}
      {/* Recessed central sacred ring */}
      <mesh position={[0, 0, 0.17]} castShadow>
        <torusGeometry args={[0.56, 0.045, 16, 48]} />
        <WoodMaterial finish={finish} />
      </mesh>
      <mesh position={[0, 0, 0.19]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.16, 0.22, 0.04, 24]} />
        <meshStandardMaterial color="#A9855A" roughness={0.34} metalness={0.78} />
      </mesh>
    </group>
  );
}

function ParametricMirrorFrame({ finish }: { finish: FinishSpec }) {
  const groupRef = useRef<THREE.Group | null>(null);
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.28) * 0.08;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.08, 0]}>
      {/* Mirror reflective glass */}
      <mesh position={[0, 0, 0.02]}>
        <planeGeometry args={[1.42, 2.38]} />
        <meshStandardMaterial color="#D9D5CE" roughness={0.08} metalness={0.92} />
      </mesh>
      {/* Frame rails */}
      <mesh position={[-0.82, 0, 0.05]} castShadow>
        <boxGeometry args={[0.24, 2.86, 0.14]} />
        <WoodMaterial finish={finish} />
      </mesh>
      <mesh position={[0.82, 0, 0.05]} castShadow>
        <boxGeometry args={[0.24, 2.86, 0.14]} />
        <WoodMaterial finish={finish} />
      </mesh>
      <mesh position={[0, 1.31, 0.05]} castShadow>
        <boxGeometry args={[1.88, 0.24, 0.14]} />
        <WoodMaterial finish={finish} />
      </mesh>
      <mesh position={[0, -1.31, 0.05]} castShadow>
        <boxGeometry args={[1.88, 0.24, 0.14]} />
        <WoodMaterial finish={finish} />
      </mesh>
      {/* Corner moulding rosettes */}
      {[
        [-0.82, 1.31],
        [0.82, 1.31],
        [-0.82, -1.31],
        [0.82, -1.31],
      ].map(([cx, cy]) => (
        <mesh key={`${cx}-${cy}`} position={[cx, cy, 0.14]} castShadow>
          <boxGeometry args={[0.28, 0.28, 0.05]} />
          <WoodMaterial finish={finish} />
        </mesh>
      ))}
    </group>
  );
}

function ExternalGlbModel({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} />;
}

interface WoodenModelViewerProps {
  modelUrl?: string;
}

export function WoodenModelViewer({ modelUrl }: WoodenModelViewerProps) {
  const [silhouette, setSilhouette] = useState<Silhouette>("door");
  const [finishId, setFinishId] = useState<string>("indian-teak");
  const [webglReady, setWebglReady] = useState<boolean>(true);
  const [resetKey, setResetKey] = useState(0);

  const finish = FINISHES.find((f) => f.id === finishId) ?? FINISHES[0];

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
      if (!gl) setWebglReady(false);
    } catch {
      setWebglReady(false);
    }
  }, []);

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
      {/* 3D Canvas Area */}
      <div className="relative min-h-[420px] overflow-hidden border border-charcoal/12 bg-stone sm:min-h-[500px] lg:col-span-8">
        {webglReady ? (
          <Canvas
            key={resetKey}
            shadows
            dpr={[1, 1.75]}
            camera={{ position: [2.6, 0.9, 4.4], fov: 36 }}
          >
            <color attach="background" args={["#E8E2D8"]} />
            <ambientLight intensity={0.65} />
            <directionalLight
              position={[5, 6, 4]}
              intensity={1.7}
              castShadow
              shadow-mapSize={[1024, 1024]}
            />
            <directionalLight position={[-4, 2, -2]} intensity={0.45} color="#D9C8B1" />
            <Suspense fallback={null}>
              {modelUrl ? (
                <ExternalGlbModel url={modelUrl} />
              ) : silhouette === "door" ? (
                <ParametricDoubleDoor finish={finish} />
              ) : silhouette === "panel" ? (
                <ParametricReliefPanel finish={finish} />
              ) : (
                <ParametricMirrorFrame finish={finish} />
              )}
              <ContactShadows
                position={[0, -1.55, 0]}
                opacity={0.35}
                scale={8}
                blur={2.2}
                far={4}
              />
            </Suspense>
            <OrbitControls
              enablePan={false}
              minDistance={2.8}
              maxDistance={7}
              maxPolarAngle={Math.PI * 0.62}
            />
          </Canvas>
        ) : (
          <div className="flex h-full flex-col items-center justify-center p-8 text-center">
            <img
              src={
                silhouette === "door"
                  ? "/images/collection-doors.jpg"
                  : silhouette === "panel"
                  ? "/images/collection-wall-art.jpg"
                  : "/images/collection-mirror-frames.jpg"
              }
              alt={`${silhouette} architectural wood finish preview`}
              className="max-h-80 w-auto object-contain shadow-xl"
            />
            <p className="mt-4 text-xs text-charcoal/65">
              2D studio fallback active (WebGL unavailable on this device).
            </p>
          </div>
        )}

        <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 bg-ivory/90 px-3 py-1.5 text-[10px] font-medium tracking-[0.22em] uppercase text-charcoal backdrop-blur-xs">
          <Box className="h-3.5 w-3.5 text-walnut" />
          <span>{modelUrl ? "GLB Model Viewer" : "Parametric 3D Finish Preview"}</span>
        </div>

        {webglReady && (
          <button
            type="button"
            onClick={() => setResetKey((k) => k + 1)}
            aria-label="Reset 3D camera"
            className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 border border-charcoal/20 bg-ivory/90 px-3 py-2 text-[10px] tracking-[0.2em] uppercase text-charcoal backdrop-blur-xs transition hover:bg-charcoal hover:text-ivory"
          >
            <RotateCcw className="h-3 w-3" />
            Reset View
          </button>
        )}
      </div>

      {/* Material & Form Controls */}
      <div className="flex flex-col justify-between border border-charcoal/12 bg-ivory p-6 sm:p-8 lg:col-span-4">
        <div>
          <p className="text-[10px] font-medium tracking-[0.28em] uppercase text-walnut">
            Interactive Studio
          </p>
          <h3 className="mt-2 font-serif text-3xl font-light text-charcoal">
            Material &amp; Silhouette Study
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-charcoal/65">
            Drag to rotate 360° and scroll to inspect depth. This procedural study previews
            wood-tone and EDHMR finish directions — supply your own dimensions or CAD file for
            production-ready manufacturing drawings.
          </p>

          <div className="mt-7">
            <p className="text-[10px] font-medium tracking-[0.24em] uppercase text-charcoal/60">
              Architectural Form
            </p>
            <div className="mt-2.5 grid grid-cols-3 gap-2">
              {(
                [
                  { id: "door", label: "Double Door" },
                  { id: "panel", label: "3D Panel" },
                  { id: "mirror", label: "Mirror Frame" },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSilhouette(item.id)}
                  className={`border px-2.5 py-2.5 text-[10px] font-medium tracking-[0.12em] uppercase transition ${
                    silhouette === item.id
                      ? "border-charcoal bg-charcoal text-ivory"
                      : "border-charcoal/18 bg-transparent text-charcoal hover:border-walnut"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7">
            <p className="text-[10px] font-medium tracking-[0.24em] uppercase text-charcoal/60">
              Wood &amp; Substrate Finish
            </p>
            <div className="mt-2.5 space-y-2">
              {FINISHES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFinishId(item.id)}
                  className={`flex w-full items-center gap-3 border px-3 py-2.5 text-left transition ${
                    finishId === item.id
                      ? "border-walnut bg-stone/80"
                      : "border-charcoal/12 hover:border-charcoal/35"
                  }`}
                >
                  <span
                    className="h-6 w-6 shrink-0 border border-charcoal/20"
                    style={{ backgroundColor: item.baseHex }}
                  />
                  <span className="text-xs font-medium text-charcoal">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 border-t border-charcoal/12 pt-4">
          <p className="text-xs font-medium text-walnut">{finish.label}</p>
          <p className="mt-1 text-xs leading-relaxed text-charcoal/65">{finish.note}</p>
        </div>
      </div>
    </div>
  );
}
