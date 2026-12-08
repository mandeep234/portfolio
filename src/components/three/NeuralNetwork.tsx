import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Sparkles } from '@react-three/drei';
import { useInView } from 'react-intersection-observer';
import * as THREE from 'three';
import { useColorMode } from '../../context/color-mode';

function NeuralField({ mouse, isDark }: { mouse: { x: number; y: number }; isDark: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const pulseRef = useRef<THREE.Points>(null);

  const { nodePositions, linePositions, connections } = useMemo(() => {
    const count = 65;
    const nodes: THREE.Vector3[] = [];
    for (let i = 0; i < count; i++) {
      nodes.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 6.5,
          (Math.random() - 0.5) * 4.5
        )
      );
    }

    const lineArr: number[] = [];
    const conns: Array<{ start: THREE.Vector3; end: THREE.Vector3; speed: number; offset: number }> = [];

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < Math.min(i + 10, nodes.length); j++) {
        const dist = nodes[i].distanceTo(nodes[j]);
        if (dist < 2.6) {
          lineArr.push(
            nodes[i].x,
            nodes[i].y,
            nodes[i].z,
            nodes[j].x,
            nodes[j].y,
            nodes[j].z
          );
          conns.push({
            start: nodes[i],
            end: nodes[j],
            speed: 0.25 + Math.random() * 0.45,
            offset: Math.random(),
          });
        }
      }
    }

    const nodeArr = new Float32Array(nodes.length * 3);
    nodes.forEach((n, idx) => {
      nodeArr[idx * 3] = n.x;
      nodeArr[idx * 3 + 1] = n.y;
      nodeArr[idx * 3 + 2] = n.z;
    });

    return {
      nodePositions: nodeArr,
      linePositions: new Float32Array(lineArr),
      connections: conns,
    };
  }, []);

  const pulsePositions = useMemo(() => new Float32Array(connections.length * 3), [connections.length]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        mouse.x * 0.22 + Math.sin(t * 0.15) * 0.12,
        0.04
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -mouse.y * 0.14,
        0.04
      );
    }

    if (pulseRef.current && connections.length > 0) {
      const attr = pulseRef.current.geometry.attributes.position as THREE.BufferAttribute;
      const arr = attr.array as Float32Array;
      for (let i = 0; i < connections.length; i++) {
        const c = connections[i];
        const progress = (t * c.speed + c.offset) % 1;
        arr[i * 3] = THREE.MathUtils.lerp(c.start.x, c.end.x, progress);
        arr[i * 3 + 1] = THREE.MathUtils.lerp(c.start.y, c.end.y, progress);
        arr[i * 3 + 2] = THREE.MathUtils.lerp(c.start.z, c.end.z, progress);
      }
      attr.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nodePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.075} color={isDark ? '#e8eddf' : '#333533'} transparent opacity={isDark ? 0.75 : 0.45} sizeAttenuation />
      </points>

      {connections.length > 0 && (
        <points ref={pulseRef}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[pulsePositions, 3]} />
          </bufferGeometry>
          <pointsMaterial size={0.08} color={isDark ? '#f5cb5c' : '#9b6c07'} transparent opacity={0.95} sizeAttenuation />
        </points>
      )}

      {linePositions.length > 0 && (
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
          </bufferGeometry>
          <lineBasicMaterial color={isDark ? '#cfdbd5' : '#333533'} transparent opacity={isDark ? 0.2 : 0.18} />
        </lineSegments>
      )}

      <Sparkles count={24} scale={[10, 6, 4]} size={1.8} speed={0.2} color={isDark ? '#f5cb5c' : '#9b6c07'} opacity={0.4} />
    </group>
  );
}

function AnimatedCore({ isDark }: { isDark: boolean }) {
  const ref = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (ref.current) {
      ref.current.rotation.x = t * 0.25;
      ref.current.rotation.y = t * 0.35;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = -t * 0.3;
      ringRef.current.rotation.x = Math.PI / 3;
    }
  });

  return (
    <group>
      <mesh ref={ref}>
        <icosahedronGeometry args={[0.7, 2]} />
        <MeshDistortMaterial
          color={isDark ? '#333533' : '#cfdbd5'}
          emissive="#f5cb5c"
          emissiveIntensity={isDark ? 0.35 : 0.22}
          speed={2.8}
          distort={0.32}
          metalness={0.85}
          roughness={0.18}
          transparent
          opacity={0.78}
        />
      </mesh>
      <mesh ref={ringRef}>
        <torusGeometry args={[1.25, 0.015, 12, 80]} />
        <meshStandardMaterial color={isDark ? '#f5cb5c' : '#9b6c07'} emissive="#f5cb5c" emissiveIntensity={0.6} transparent opacity={0.55} />
      </mesh>
    </group>
  );
}

export function NeuralNetwork({ mouse = { x: 0, y: 0 } }: { mouse?: { x: number; y: number } }) {
  const { isDark } = useColorMode();
  const { ref, inView } = useInView({ triggerOnce: true, rootMargin: '250px' });

  return (
    <div ref={ref} className="absolute inset-0 pointer-events-none opacity-80">
      {inView && (
        <Canvas camera={{ position: [0, 0, 6.2], fov: 46 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}>
          <ambientLight intensity={isDark ? 0.45 : 0.75} />
          <pointLight position={[5, 5, 5]} intensity={1.4} color="#f5cb5c" />
          <pointLight position={[-5, -5, 4]} intensity={1} color={isDark ? '#cfdbd5' : '#333533'} />
          <AnimatedCore isDark={isDark} />
          <NeuralField mouse={mouse} isDark={isDark} />
        </Canvas>
      )}
    </div>
  );
}
