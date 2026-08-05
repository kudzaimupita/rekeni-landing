"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  PresentationControls,
  useGLTF,
} from "@react-three/drei";
import { Suspense, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";

/** Real Ferrari GLB (three.js example) with Rekeni studio materials. */
function Car() {
  const { scene } = useGLTF("/models/car.glb");
  const root = useMemo(() => scene.clone(true), [scene]);
  const group = useRef<THREE.Group>(null);

  useLayoutEffect(() => {
    const body = new THREE.MeshPhysicalMaterial({
      color: "#f4f4f5",
      metalness: 0.55,
      roughness: 0.18,
      clearcoat: 1,
      clearcoatRoughness: 0.04,
      envMapIntensity: 1.35,
    });
    const accent = new THREE.MeshPhysicalMaterial({
      color: "#10b981",
      metalness: 0.8,
      roughness: 0.3,
      clearcoat: 0.85,
      clearcoatRoughness: 0.12,
      envMapIntensity: 1.15,
    });
    const chrome = new THREE.MeshStandardMaterial({
      color: "#d4d4d8",
      metalness: 1,
      roughness: 0.18,
    });
    const glass = new THREE.MeshPhysicalMaterial({
      color: "#c4c4cc",
      metalness: 0.15,
      roughness: 0.04,
      transmission: 0.95,
      thickness: 0.55,
      transparent: true,
      opacity: 1,
      envMapIntensity: 2,
    });
    const rubber = new THREE.MeshStandardMaterial({
      color: "#0a0a0b",
      metalness: 0.05,
      roughness: 0.92,
    });
    const plastic = new THREE.MeshStandardMaterial({
      color: "#18181b",
      metalness: 0.25,
      roughness: 0.55,
    });
    const carbon = new THREE.MeshStandardMaterial({
      color: "#09090b",
      metalness: 0.7,
      roughness: 0.4,
    });
    const leather = new THREE.MeshStandardMaterial({
      color: "#1c1917",
      metalness: 0.05,
      roughness: 0.75,
    });
    const lightRed = new THREE.MeshStandardMaterial({
      color: "#ef4444",
      emissive: "#dc2626",
      emissiveIntensity: 0.55,
      toneMapped: false,
    });
    const lightWhite = new THREE.MeshStandardMaterial({
      color: "#f8fafc",
      emissive: "#e2e8f0",
      emissiveIntensity: 0.35,
      toneMapped: false,
    });

    root.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (!mesh.isMesh) return;
      mesh.castShadow = true;
      mesh.receiveShadow = true;

      const name = (mesh.name || "").toLowerCase();

      if (name === "body" || name === "blue" || name === "main") mesh.material = body;
      else if (name.includes("glass")) mesh.material = glass;
      else if (name.includes("tire")) mesh.material = rubber;
      else if (name.includes("rim") || name === "chrome" || name === "nuts" || name === "metal")
        mesh.material = chrome;
      else if (name.includes("brake")) mesh.material = accent;
      else if (name.includes("carbon") || name === "grills") mesh.material = carbon;
      else if (name.includes("leather") || name.includes("steering") || name === "carpet")
        mesh.material = leather;
      else if (name.includes("lights_red") || name.includes("red_lights"))
        mesh.material = lightRed;
      else if (name === "lights" || name === "leds" || name === "interior_light")
        mesh.material = lightWhite;
      else if (name.includes("plastic") || name === "trim" || name === "yellow_trim" || name === "wipers")
        mesh.material = plastic;
      else if (name.includes("interior")) mesh.material = leather;
      else mesh.material = plastic;
    });
  }, [root]);

  useFrame(({ clock }) => {
    if (!group.current) return;
    group.current.position.y = -0.55 + Math.sin(clock.elapsedTime * 0.9) * 0.03;
  });

  return (
    <group ref={group} position={[0, -0.45, 0]} rotation={[0.08, Math.PI * 0.78, 0]} scale={0.82}>
      <primitive object={root} />
    </group>
  );
}

function HubMini({ position }: { position: [number, number, number] }) {
  const led = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!led.current) return;
    (led.current.material as THREE.MeshStandardMaterial).emissiveIntensity =
      0.7 + Math.sin(clock.elapsedTime * 2.4) * 0.4;
  });

  return (
    <Float speed={1.4} floatIntensity={0.35} rotationIntensity={0.2}>
      <group position={position} scale={0.38}>
        <mesh castShadow>
          <boxGeometry args={[1.2, 0.35, 1.2]} />
          <meshStandardMaterial
            color="#18181b"
            metalness={0.75}
            roughness={0.28}
          />
        </mesh>
        <mesh ref={led} position={[0, 0.22, 0.35]}>
          <capsuleGeometry args={[0.04, 0.35, 6, 12]} />
          <meshStandardMaterial
            color="#10b981"
            emissive="#10b981"
            emissiveIntensity={1}
            toneMapped={false}
          />
        </mesh>
      </group>
    </Float>
  );
}

function Scene() {
  return (
    <>
      <Environment resolution={256}>
        <Lightformer
          form="ring"
          intensity={2.2}
          position={[0, 3.4, 0]}
          scale={5}
          color="#f4f4f5"
        />
        <Lightformer
          form="rect"
          intensity={1.1}
          position={[-4, 1.2, -2]}
          scale={[3, 6, 1]}
          color="#6ee7b7"
        />
        <Lightformer
          form="rect"
          intensity={1.8}
          position={[4.2, 2.2, 3]}
          scale={[2.2, 5, 1]}
          color="#ffffff"
        />
        <Lightformer
          form="ring"
          intensity={0.35}
          position={[0, -2.2, 0]}
          scale={7}
          color="#052e1c"
        />
      </Environment>

      <ambientLight intensity={0.35} />
      <spotLight
        position={[3.2, 4.5, 2.4]}
        angle={0.4}
        penumbra={0.85}
        intensity={2.6}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <spotLight
        position={[-2.8, 2.8, -1.2]}
        angle={0.5}
        penumbra={1}
        intensity={0.75}
        color="#6ee7b7"
      />

      <PresentationControls
        global
        cursor
        snap
        speed={1.05}
        zoom={0.8}
        polar={[-0.05, 0.35]}
        azimuth={[-0.9, 0.9]}
      >
        <Suspense fallback={null}>
          <Car />
        </Suspense>
        <HubMini position={[-1.55, 0.05, 0.45]} />
        <HubMini position={[1.6, 0.12, -0.25]} />
      </PresentationControls>

      <ContactShadows
        position={[0, -0.62, 0]}
        opacity={0.35}
        scale={10}
        blur={2.8}
        far={4.5}
        color="#000000"
      />
    </>
  );
}

useGLTF.preload("/models/car.glb");

export function HardwareModule3D() {
  return (
    <div className="relative h-full w-full bg-transparent">
      <Canvas
        shadows
        camera={{ position: [0, 1.15, 5.6], fov: 28, near: 0.1, far: 50 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ width: "100%", height: "100%", background: "transparent" }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.05;
        }}
      >
        <Scene />
      </Canvas>
      <p className="pointer-events-none absolute bottom-4 left-0 right-0 text-center text-[11px] text-muted-foreground/60 tracking-wide">
        Drag to inspect
      </p>
    </div>
  );
}

export default HardwareModule3D;
