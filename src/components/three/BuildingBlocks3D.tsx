"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, Environment, MeshDistortMaterial } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";

const colors = {
    core: "#ffffff",
    blue: "#3b82f6",
    purple: "#8b5cf6",
    indigo: "#6366f1",
};

// Central unified core - the heart of the system
function UnifiedCore() {
    const coreRef = useRef<THREE.Mesh>(null);
    const pulseRef = useRef<THREE.Mesh>(null);
    const outerRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        const t = state.clock.elapsedTime;

        if (coreRef.current) {
            coreRef.current.rotation.y = t * 0.2;
            coreRef.current.rotation.x = Math.sin(t * 0.3) * 0.1;
        }

        if (pulseRef.current) {
            const pulse = 1 + Math.sin(t * 2) * 0.15;
            pulseRef.current.scale.setScalar(pulse);
        }

        if (outerRef.current) {
            const outer = 1 + Math.sin(t * 1.5) * 0.08;
            outerRef.current.scale.setScalar(outer);
            outerRef.current.rotation.y = -t * 0.1;
        }
    });

    return (
        <group>
            {/* Outer glow sphere */}
            <Sphere ref={outerRef} args={[1.2, 32, 32]}>
                <meshBasicMaterial
                    color={colors.blue}
                    transparent
                    opacity={0.03}
                />
            </Sphere>

            {/* Pulsing mid layer */}
            <Sphere ref={pulseRef} args={[0.85, 32, 32]}>
                <meshBasicMaterial
                    color={colors.indigo}
                    transparent
                    opacity={0.08}
                />
            </Sphere>

            {/* Main distorted core */}
            <Sphere ref={coreRef} args={[0.6, 64, 64]}>
                <MeshDistortMaterial
                    color={colors.core}
                    distort={0.3}
                    speed={2}
                    roughness={0.1}
                    metalness={0.8}
                />
            </Sphere>

            {/* Inner bright core */}
            <Sphere args={[0.25, 32, 32]}>
                <meshBasicMaterial color={colors.core} />
            </Sphere>
        </group>
    );
}

// Stream particle flowing toward center
function StreamParticle({
    startPos,
    delay,
    speed = 1,
    color
}: {
    startPos: [number, number, number];
    delay: number;
    speed?: number;
    color: string;
}) {
    const ref = useRef<THREE.Mesh>(null);
    const trailRef = useRef<THREE.Line>(null);

    useFrame((state) => {
        if (ref.current) {
            const t = ((state.clock.elapsedTime * speed + delay) % 4) / 4;
            const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

            ref.current.position.x = startPos[0] * (1 - eased);
            ref.current.position.y = startPos[1] * (1 - eased);
            ref.current.position.z = startPos[2] * (1 - eased);

            const scale = 0.06 + (1 - eased) * 0.04;
            ref.current.scale.setScalar(scale);

            // Fade as it approaches center
            const material = ref.current.material as THREE.MeshBasicMaterial;
            material.opacity = 0.3 + eased * 0.7;
        }
    });

    return (
        <Sphere ref={ref} args={[1, 12, 12]} position={startPos}>
            <meshBasicMaterial color={color} transparent opacity={0.8} />
        </Sphere>
    );
}


// Converging stream line
function StreamLine({
    startPos,
    color,
    opacity = 0.2
}: {
    startPos: [number, number, number];
    color: string;
    opacity?: number;
}) {
    const line = useMemo(() => {
        const curve = new THREE.QuadraticBezierCurve3(
            new THREE.Vector3(...startPos),
            new THREE.Vector3(
                startPos[0] * 0.4,
                startPos[1] * 0.4 + 0.3,
                startPos[2] * 0.4
            ),
            new THREE.Vector3(0, 0, 0)
        );

        const points = curve.getPoints(40);
        const geometry = new THREE.BufferGeometry().setFromPoints(points);
        const material = new THREE.LineBasicMaterial({
            color,
            transparent: true,
            opacity,
        });

        return new THREE.Line(geometry, material);
    }, [startPos, color, opacity]);

    return <primitive object={line} />;
}

// Outer source node
function SourceNode({
    position,
    size = 0.12,
    color
}: {
    position: [number, number, number];
    size?: number;
    color: string;
}) {
    const ref = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (ref.current) {
            const t = state.clock.elapsedTime;
            ref.current.position.y = position[1] + Math.sin(t * 0.8 + position[0]) * 0.1;
        }
    });

    return (
        <group>
            {/* Glow */}
            <Sphere args={[size * 2, 16, 16]} position={position}>
                <meshBasicMaterial color={color} transparent opacity={0.1} />
            </Sphere>
            {/* Core */}
            <Sphere ref={ref} args={[size, 16, 16]} position={position}>
                <meshStandardMaterial
                    color={color}
                    emissive={color}
                    emissiveIntensity={0.3}
                    metalness={0.5}
                    roughness={0.3}
                />
            </Sphere>
        </group>
    );
}

// Ambient dust particles
function DustParticles() {
    const ref = useRef<THREE.Points>(null);

    const particles = useMemo(() => {
        const count = 60;
        const positions = new Float32Array(count * 3);

        for (let i = 0; i < count; i++) {
            const r = 1.5 + Math.random() * 3;
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);

            positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
            positions[i * 3 + 1] = (r * Math.sin(phi) * Math.sin(theta)) * 0.5;
            positions[i * 3 + 2] = r * Math.cos(phi);
        }

        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

        const material = new THREE.PointsMaterial({
            color: colors.indigo,
            size: 0.02,
            transparent: true,
            opacity: 0.4,
            sizeAttenuation: true,
        });

        return new THREE.Points(geometry, material);
    }, []);

    useFrame((state) => {
        if (ref.current) {
            ref.current.rotation.y = state.clock.elapsedTime * 0.02;
        }
    });

    return <primitive object={particles} ref={ref} />;
}

function Scene() {
    const groupRef = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.y = state.clock.elapsedTime * 0.05;
        }
    });

    // Source positions - arranged in a sphere around center
    const sources: { pos: [number, number, number]; color: string }[] = [
        { pos: [-3, 0.5, 1], color: colors.blue },
        { pos: [3, 0.3, 0.8], color: colors.purple },
        { pos: [-2.5, -0.5, -1.5], color: colors.indigo },
        { pos: [2.8, -0.3, -1], color: colors.blue },
        { pos: [0, 1.5, 2], color: colors.purple },
        { pos: [0, -1.2, -2], color: colors.indigo },
        { pos: [-2, 1, -1], color: colors.blue },
        { pos: [2, 0.8, 1.5], color: colors.purple },
    ];

    return (
        <group ref={groupRef} position={[0.3, 0, 0]}>
            {/* Central unified core */}
            <UnifiedCore />

            {/* Source nodes */}
            {sources.map((s, i) => (
                <SourceNode key={i} position={s.pos} color={s.color} size={0.1} />
            ))}

            {/* Stream lines converging to center */}
            {sources.map((s, i) => (
                <StreamLine key={`line-${i}`} startPos={s.pos} color={s.color} opacity={0.15} />
            ))}

            {/* Flowing particles toward center */}
            {sources.map((s, i) => (
                <StreamParticle
                    key={`particle-${i}`}
                    startPos={s.pos}
                    delay={i * 0.5}
                    speed={0.8}
                    color={s.color}
                />
            ))}

            {/* Second wave of particles */}
            {sources.slice(0, 4).map((s, i) => (
                <StreamParticle
                    key={`particle2-${i}`}
                    startPos={s.pos}
                    delay={i * 0.5 + 2}
                    speed={0.6}
                    color={s.color}
                />
            ))}

            {/* Ambient particles */}
            <DustParticles />
        </group>
    );
}

export function BuildingBlocks3D() {
    return (
        <div className="w-full h-full">
            <Canvas
                camera={{ position: [0, 1, 6], fov: 45 }}
                gl={{ antialias: true, alpha: true }}
                dpr={[1, 2]}
            >
                <color attach="background" args={["#09090b"]} />
                <fog attach="fog" args={["#09090b", 4, 12]} />

                <ambientLight intensity={0.15} />
                <pointLight position={[0, 0, 0]} intensity={1.5} color={colors.core} />
                <pointLight position={[3, 2, 2]} intensity={0.4} color={colors.blue} />
                <pointLight position={[-3, -1, -2]} intensity={0.3} color={colors.purple} />

                <Scene />

                <Environment preset="night" />
            </Canvas>
        </div>
    );
}
