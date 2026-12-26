"use client";
import { useRef, type MutableRefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, RoundedBox, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

type Progress = MutableRefObject<number>;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeOutBack = (t: number) => { const c1 = 1.5, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const BOX = "#f1ece1", BLUE = "#2250ff", LIME = "#c8ff6b", BONE = "#f3efe7", EMBER = "#ff5a1f", INK = "#101218";

type ItemDef = { kind: "bottle" | "tote" | "cap" | "notebook" | "card"; end: [number, number, number]; start: number; spin: number };
const ITEMS: ItemDef[] = [
  { kind: "bottle", end: [-1.55, 2.0, 0.5], start: 0.22, spin: 0.9 },
  { kind: "tote", end: [1.65, 2.1, 0.2], start: 0.28, spin: -0.7 },
  { kind: "cap", end: [-0.55, 3.15, -0.5], start: 0.34, spin: 0.5 },
  { kind: "notebook", end: [0.75, 2.95, 0.9], start: 0.4, spin: -1.0 },
  { kind: "card", end: [1.9, 0.85, 1.1], start: 0.46, spin: 0.6 },
];

function ItemMesh({ kind }: { kind: ItemDef["kind"] }) {
  switch (kind) {
    case "bottle":
      return (
        <group>
          <mesh><cylinderGeometry args={[0.24, 0.24, 1.15, 40]} /><meshPhysicalMaterial color={BONE} roughness={0.25} metalness={0.2} clearcoat={0.8} /></mesh>
          <mesh position={[0, -0.1, 0]}><cylinderGeometry args={[0.245, 0.245, 0.22, 40]} /><meshStandardMaterial color={LIME} roughness={0.4} /></mesh>
          <mesh position={[0, 0.66, 0]}><cylinderGeometry args={[0.17, 0.2, 0.2, 32]} /><meshStandardMaterial color={INK} roughness={0.3} metalness={0.6} /></mesh>
        </group>
      );
    case "tote":
      return (
        <group>
          <RoundedBox args={[0.95, 1.05, 0.12]} radius={0.03} smoothness={4}><meshStandardMaterial color="#e8dcc4" roughness={0.9} /></RoundedBox>
          <mesh position={[0, 0.62, 0]}><torusGeometry args={[0.24, 0.028, 12, 40]} /><meshStandardMaterial color="#e8dcc4" roughness={0.9} /></mesh>
          <mesh position={[0, -0.05, 0.065]}><circleGeometry args={[0.2, 32]} /><meshStandardMaterial color={BLUE} /></mesh>
        </group>
      );
    case "cap":
      return (
        <group rotation={[0.15, 0, 0]}>
          <mesh><sphereGeometry args={[0.5, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color={INK} roughness={0.7} /></mesh>
          <mesh position={[0, 0, 0.38]} rotation={[0.08, 0, 0]} scale={[1, 1, 0.9]}><cylinderGeometry args={[0.52, 0.52, 0.035, 40, 1, false, -Math.PI / 2, Math.PI]} /><meshStandardMaterial color={INK} roughness={0.7} /></mesh>
        </group>
      );
    case "notebook":
      return (
        <group>
          <RoundedBox args={[0.78, 1.02, 0.14]} radius={0.03} smoothness={4}><meshStandardMaterial color={EMBER} roughness={0.55} /></RoundedBox>
          <mesh position={[0.28, 0, 0.075]}><boxGeometry args={[0.05, 1.03, 0.012]} /><meshStandardMaterial color={LIME} /></mesh>
        </group>
      );
    case "card":
      return <RoundedBox args={[0.95, 0.62, 0.03]} radius={0.015} smoothness={4}><meshStandardMaterial color={LIME} roughness={0.5} /></RoundedBox>;
  }
}

function Scene({ progress }: { progress: Progress }) {
  const sp = useRef(0);
  const rig = useRef<THREE.Group>(null);
  const lid = useRef<THREE.Group>(null);
  const items = useRef<(THREE.Group | null)[]>([]);

  // smooth the scroll progress first (priority -1 runs before the rest)
  useFrame((_, dt) => { sp.current = THREE.MathUtils.damp(sp.current, progress.current, 4.5, dt); }, -1);

  useFrame((state) => {
    const p = sp.current, t = state.clock.elapsedTime;
    const px = state.pointer.x, py = state.pointer.y;

    if (rig.current) {
      rig.current.rotation.y = THREE.MathUtils.lerp(rig.current.rotation.y, -0.55 + p * 1.3 + px * 0.3, 0.06);
      rig.current.rotation.x = THREE.MathUtils.lerp(rig.current.rotation.x, 0.05 - py * 0.12, 0.06);
      rig.current.position.y = Math.sin(t * 0.9) * 0.05;
    }
    const cam = state.camera;
    cam.position.set(0, 2.1 + p * 0.6, 10.2 + p * 1.2);
    cam.lookAt(0, 0.8 + p * 1.15, 0);

    if (lid.current) {
      const l = easeInOut(clamp01(p / 0.34));
      lid.current.position.set(l * 1.25, 0.78 + l * 1.55, 0);
      lid.current.rotation.set(0, 0, -l * 0.55);
    }
    ITEMS.forEach((it, i) => {
      const g = items.current[i]; if (!g) return;
      const k = clamp01((p - it.start) / (1 - it.start - 0.1));
      const e = easeOutBack(k);
      g.visible = k > 0.001;
      g.position.set(it.end[0] * e, 0.2 + (it.end[1] - 0.2) * e + Math.sin(t * 1.1 + i * 1.7) * 0.09 * k, it.end[2] * e);
      g.scale.setScalar(Math.max(0.0001, k * 1.05));
      g.rotation.set(0.25 * k, it.spin * (k * Math.PI * 1.6) + t * 0.25 * it.spin, 0.2 * k * Math.sign(it.spin));
    });
  });

  return (
    <>
      <group ref={rig} position={[0, -0.2, 0]}>
        {/* body */}
        <RoundedBox args={[2, 1.3, 2]} radius={0.06} smoothness={5}>
          <meshPhysicalMaterial color={BOX} roughness={0.5} metalness={0.05} clearcoat={0.35} clearcoatRoughness={0.4} />
        </RoundedBox>
        <mesh><boxGeometry args={[0.34, 1.28, 2.03]} /><meshPhysicalMaterial color={BLUE} roughness={0.28} metalness={0.25} sheen={1} sheenColor="#7d9bff" clearcoat={0.5} /></mesh>
        <mesh><boxGeometry args={[2.03, 1.28, 0.34]} /><meshPhysicalMaterial color={BLUE} roughness={0.28} metalness={0.25} sheen={1} sheenColor="#7d9bff" clearcoat={0.5} /></mesh>

        {/* lid */}
        <group ref={lid} position={[0, 0.78, 0]}>
          <RoundedBox args={[2.2, 0.36, 2.2]} radius={0.05} smoothness={5}>
            <meshPhysicalMaterial color={BOX} roughness={0.5} metalness={0.05} clearcoat={0.35} clearcoatRoughness={0.4} />
          </RoundedBox>
          <mesh><boxGeometry args={[0.36, 0.38, 2.22]} /><meshPhysicalMaterial color={BLUE} roughness={0.28} metalness={0.25} sheen={1} sheenColor="#7d9bff" clearcoat={0.5} /></mesh>
          <mesh><boxGeometry args={[2.22, 0.38, 0.36]} /><meshPhysicalMaterial color={BLUE} roughness={0.28} metalness={0.25} sheen={1} sheenColor="#7d9bff" clearcoat={0.5} /></mesh>
          <mesh position={[0.22, 0.3, 0]} rotation={[0, 0, 0.5]}><torusGeometry args={[0.2, 0.06, 16, 32]} /><meshPhysicalMaterial color={BLUE} roughness={0.28} metalness={0.25} clearcoat={0.5} /></mesh>
          <mesh position={[-0.22, 0.3, 0]} rotation={[0, 0, -0.5]}><torusGeometry args={[0.2, 0.06, 16, 32]} /><meshPhysicalMaterial color={BLUE} roughness={0.28} metalness={0.25} clearcoat={0.5} /></mesh>
        </group>

        {/* gifts */}
        {ITEMS.map((it, i) => (
          <group key={it.kind} ref={(el) => { items.current[i] = el; }} visible={false}><ItemMesh kind={it.kind} /></group>
        ))}
      </group>

      <ContactShadows position={[0, -0.88, 0]} opacity={0.55} scale={11} blur={2.6} far={3} frames={1} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 6, 5]} intensity={1.6} />
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={4} position={[0, 5, -5]} scale={[10, 4, 1]} />
        <Lightformer form="ring" intensity={1.2} color={LIME} position={[-5, 1, 2]} scale={4} />
        <Lightformer intensity={3.2} color="#6f8bff" position={[5, 2, -2]} scale={[3, 8, 1]} />
        <Lightformer intensity={2.4} color="#ffffff" position={[-5, 3, -3]} scale={[2, 9, 1]} />
        <Lightformer intensity={1.6} color="#ffffff" position={[0, 1, 6]} scale={[8, 3, 1]} />
      </Environment>
    </>
  );
}

export default function GiftScene({ progress, active }: { progress: Progress; active: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "never"}
      camera={{ fov: 32, position: [0, 2.1, 10.2], near: 0.1, far: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      aria-hidden
    >
      <Scene progress={progress} />
    </Canvas>
  );
}
