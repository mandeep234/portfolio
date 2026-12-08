import { useEffect, useRef, useMemo, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  Float,
  Html,
  Line,
  MeshDistortMaterial,
  OrbitControls,
  Sparkles,
  Torus,
  Icosahedron,
  Octahedron,
} from '@react-three/drei';
import { useInView } from 'react-intersection-observer';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Expand, Minimize2, Pause, Play, Sparkles as SparklesIcon } from 'lucide-react';
import * as THREE from 'three';
import { useColorMode } from '../../context/color-mode';

const PALETTE = {
  alabaster: '#cfdbd5',
  linen: '#e8eddf',
  tuscan: '#f5cb5c',
  tuscanDeep: '#9b6c07',
  carbon: '#242423',
  graphite: '#333533',
};

type CoreMode = 'sculpted' | 'liquid' | 'wireframe';

export interface ResumePillar {
  id: string;
  label: string;
  shortLabel: string;
  metric: string;
  roleFocus: string;
  tech: string[];
  projects: string;
  targetSection: string;
  baseAngle: number;
  tiltY: number;
}

const RESUME_PILLARS: ResumePillar[] = [
  {
    id: 'frontend',
    label: 'Frontend Architecture',
    shortLabel: 'Frontend',
    metric: '10.10+ yrs',
    roleFocus: 'Enterprise micro-frontends, design systems & Core Web Vitals',
    tech: ['Angular 8–20', 'React 19', 'TypeScript', 'NgRx / Redux'],
    projects: 'Takeda • AlphaTrak • StudyCast',
    targetSection: '#frontend-expertise',
    baseAngle: 0,
    tiltY: 0.45,
  },
  {
    id: 'ai',
    label: 'AI & RAG Systems',
    shortLabel: 'AI & RAG',
    metric: '3+ Platforms',
    roleFocus: 'Conversational LLMs, Chainlit assistants & enterprise RAG flows',
    tech: ['Chainlit', 'RAG', 'LLM APIs', 'Python'],
    projects: 'Matchmaker AI • Optimize Site Data',
    targetSection: '#ai-expertise',
    baseAngle: (Math.PI * 2) / 5,
    tiltY: -0.35,
  },
  {
    id: 'fullstack',
    label: 'Full-Stack & APIs',
    shortLabel: 'Full-Stack',
    metric: 'End-to-End',
    roleFocus: 'Scalable REST services, role workflows & relational/NoSQL stores',
    tech: ['Node.js', 'Express.js', 'PostgreSQL', 'MongoDB'],
    projects: 'IGetHappy • Event Management',
    targetSection: '#architecture',
    baseAngle: (Math.PI * 4) / 5,
    tiltY: 0.55,
  },
  {
    id: 'security',
    label: 'Security & Cloud',
    shortLabel: 'Auth & Cloud',
    metric: '100% Secure',
    roleFocus: 'Enterprise SSO, encrypted payloads, RBAC & CI/CD pipelines',
    tech: ['OAuth2 / SSO', 'JWT', 'RSA', 'AWS & Azure'],
    projects: 'Incyte Event • Palotus',
    targetSection: '#projects',
    baseAngle: (Math.PI * 6) / 5,
    tiltY: -0.5,
  },
  {
    id: 'dataviz',
    label: 'Data Visualization',
    shortLabel: 'Data Viz',
    metric: 'Real-Time UI',
    roleFocus: 'Forecasting dashboards, telemetry graphs & molecular rendering',
    tech: ['Highcharts', 'Recharts', 'D3.js', 'RDKit'],
    projects: 'AlphaTrak • StudyCast • Takeda',
    targetSection: '#skills',
    baseAngle: (Math.PI * 8) / 5,
    tiltY: 0.2,
  },
];

function Starfield({ mouse, isDark }: { mouse: { x: number; y: number }; isDark: boolean }) {
  const count = 220;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 18;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
    }
    return pos;
  }, []);

  const ref = useRef<THREE.Points>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.rotation.y = THREE.MathUtils.lerp(ref.current.rotation.y, mouse.x * 0.12 + t * 0.015, 0.04);
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, -mouse.y * 0.08, 0.04);
  });

  return (
    <group>
      <points ref={ref}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.032}
          color={isDark ? PALETTE.alabaster : PALETTE.graphite}
          transparent
          opacity={isDark ? 0.55 : 0.35}
          sizeAttenuation
        />
      </points>
      <Sparkles
        count={34}
        scale={[14, 9, 6]}
        size={2.2}
        speed={0.22}
        color={isDark ? PALETTE.tuscan : PALETTE.tuscanDeep}
        opacity={isDark ? 0.55 : 0.45}
      />
    </group>
  );
}

function AmbientWireframes({ mouse, isDark }: { mouse: { x: number; y: number }; isDark: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  useFrame(() => {
    if (!groupRef.current) return;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, mouse.y * 0.08, 0.05);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, mouse.x * 0.08, 0.05);
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.5}>
        <Octahedron args={[0.45, 0]} position={[-4.8, 2.2, -3.5]}>
          <meshStandardMaterial color={isDark ? PALETTE.tuscan : PALETTE.tuscanDeep} wireframe transparent opacity={0.28} />
        </Octahedron>
      </Float>
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
        <Icosahedron args={[0.55, 0]} position={[-4.2, -2.1, -4]}>
          <meshStandardMaterial color={isDark ? PALETTE.alabaster : PALETTE.graphite} wireframe transparent opacity={0.22} />
        </Icosahedron>
      </Float>
    </group>
  );
}

export function HeroBackground3D({ mouse }: { mouse: { x: number; y: number } }) {
  const { isDark } = useColorMode();

  return (
    <div className="absolute inset-0 pointer-events-none z-0">
      <Canvas camera={{ position: [0, 0, 6.5], fov: 50 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={isDark ? 0.4 : 0.7} />
        <pointLight position={[8, 8, 8]} intensity={1} color={PALETTE.tuscan} />
        <pointLight position={[-8, -6, 6]} intensity={0.6} color={isDark ? PALETTE.alabaster : PALETTE.graphite} />
        <Starfield mouse={mouse} isDark={isDark} />
        <AmbientWireframes mouse={mouse} isDark={isDark} />
      </Canvas>
    </div>
  );
}

function ResumeOrbitNode({
  pillar,
  isSelected,
  expanded,
  autoOrbit,
  onSelect,
  isDark,
}: {
  pillar: ResumePillar;
  isSelected: boolean;
  expanded: boolean;
  autoOrbit: boolean;
  onSelect: (id: string) => void;
  isDark: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const angleRef = useRef(pillar.baseAngle);
  const radiusRef = useRef(expanded ? 2.28 : 1.78);

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    if (autoOrbit) {
      angleRef.current += delta * 0.22;
    }
    const targetRadius = expanded ? 2.28 : 1.78;
    radiusRef.current = THREE.MathUtils.lerp(radiusRef.current, targetRadius, 0.08);

    const x = Math.cos(angleRef.current) * radiusRef.current;
    const z = Math.sin(angleRef.current) * radiusRef.current;
    const y = Math.sin(angleRef.current * 2 + pillar.baseAngle) * pillar.tiltY + Math.sin(t + pillar.baseAngle) * 0.08;

    if (groupRef.current) {
      groupRef.current.position.set(x, y, z);
    }
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * (isSelected ? 1.8 : 0.7);
      meshRef.current.rotation.x += delta * 0.45;
      const targetScale = isSelected ? 1.38 : hovered ? 1.22 : 1;
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.14);
    }
  });

  const activeColor = isDark ? PALETTE.tuscan : PALETTE.tuscanDeep;
  const idleColor = isDark ? PALETTE.alabaster : PALETTE.graphite;

  return (
    <group ref={groupRef}>
      <mesh
        ref={meshRef}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(pillar.id);
        }}
      >
        <octahedronGeometry args={[0.16, 0]} />
        <meshStandardMaterial
          color={isSelected || hovered ? activeColor : idleColor}
          emissive={isSelected || hovered ? PALETTE.tuscan : idleColor}
          emissiveIntensity={isSelected ? 1.3 : hovered ? 0.9 : 0.35}
          metalness={0.85}
          roughness={0.2}
        />
      </mesh>

      <Html center distanceFactor={6.8} zIndexRange={[15, 0]} position={[0, 0.28, 0]}>
        <button
          type="button"
          onClick={() => onSelect(pillar.id)}
          className={`px-2.5 py-1 rounded-full text-[11px] font-mono whitespace-nowrap transition-all duration-200 cursor-pointer border backdrop-blur-md shadow-md ${
            isSelected
              ? 'bg-tuscan text-carbon border-tuscan font-bold scale-105'
              : isDark
                ? 'bg-carbon/85 text-linen border-alabaster/25 hover:border-tuscan hover:text-tuscan'
                : 'bg-linen/90 text-carbon border-carbon/20 hover:border-tuscanDeep hover:text-accent-ink'
          }`}
        >
          {pillar.shortLabel}
        </button>
      </Html>
    </group>
  );
}

function ArchitecturalSculpture({
  mode,
  pulseTrigger,
  selectedId,
  expanded,
  autoOrbit,
  onSelectPillar,
  onCoreClick,
  isDark,
  stageScale,
}: {
  mode: CoreMode;
  pulseTrigger: number;
  selectedId: string;
  expanded: boolean;
  autoOrbit: boolean;
  onSelectPillar: (id: string) => void;
  onCoreClick: () => void;
  isDark: boolean;
  stageScale: number;
}) {
  const coreRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const pulseRingRef = useRef<THREE.Mesh>(null);

  const [hovered, setHovered] = useState(false);
  const pulseRef = useRef(0);
  const lastTriggerRef = useRef(pulseTrigger);

  if (pulseTrigger !== lastTriggerRef.current) {
    lastTriggerRef.current = pulseTrigger;
    pulseRef.current = 1;
  }

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    if (pulseRef.current > 0) {
      pulseRef.current = Math.max(0, pulseRef.current - delta * 1.4);
    }

    const boost = 1 + pulseRef.current * 2.4 + (hovered ? 0.35 : 0);

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.4 * boost;
      coreRef.current.rotation.x = Math.sin(t * 0.55) * 0.2;
      const targetScale = hovered ? 1.09 : 1 + pulseRef.current * 0.14;
      coreRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.12);
    }

    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.72 * boost;
      innerRef.current.rotation.z += delta * 0.32;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.32;
      ring1Ref.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.4) * 0.14;
      const targetR = expanded ? 1.15 : 1;
      ring1Ref.current.scale.lerp(new THREE.Vector3(targetR, targetR, targetR), 0.08);
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.25;
      ring2Ref.current.rotation.y = Math.PI / 4 + Math.cos(t * 0.35) * 0.16;
      const targetR = expanded ? 1.18 : 1;
      ring2Ref.current.scale.lerp(new THREE.Vector3(targetR, targetR, targetR), 0.08);
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = -Math.PI / 5;
      ring3Ref.current.rotation.y = t * 0.36;
    }

    if (pulseRingRef.current) {
      const progress = 1 - pulseRef.current;
      const visible = pulseRef.current > 0.02;
      pulseRingRef.current.visible = visible;
      if (visible) {
        const s = 1 + progress * 2.5;
        pulseRingRef.current.scale.set(s, s, s);
        const mat = pulseRingRef.current.material as THREE.MeshBasicMaterial;
        mat.opacity = pulseRef.current * 0.75;
      }
    }
  });

  // Subtle architectural lattice lines connecting inner vertices
  const latticePoints = useMemo(
    () => [
      [-1.4, 0, 0] as [number, number, number],
      [1.4, 0, 0] as [number, number, number],
    ],
    []
  );

  return (
    <group position={[0, 0.24, 0]} scale={stageScale}>
      <Float speed={1.4} rotationIntensity={0.18} floatIntensity={0.3}>
        {/* Interactive Central Resume Core */}
        <mesh
          ref={coreRef}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            setHovered(false);
            document.body.style.cursor = 'auto';
          }}
          onClick={(e) => {
            e.stopPropagation();
            onCoreClick();
          }}
        >
          <icosahedronGeometry args={[0.92, mode === 'wireframe' ? 1 : 3]} />
          {mode === 'wireframe' ? (
            <meshStandardMaterial
              color={isDark ? PALETTE.tuscan : PALETTE.tuscanDeep}
              emissive={PALETTE.tuscan}
              emissiveIntensity={hovered ? 1 : 0.55}
              wireframe
            />
          ) : mode === 'liquid' ? (
            <MeshDistortMaterial
              color={PALETTE.tuscan}
              emissive="#a67c19"
              emissiveIntensity={hovered ? 0.55 : 0.3}
              distort={0.38}
              speed={3}
              metalness={0.85}
              roughness={0.14}
            />
          ) : (
            <meshPhysicalMaterial
              color={isDark ? PALETTE.graphite : '#434643'}
              emissive={PALETTE.tuscan}
              emissiveIntensity={hovered ? 0.35 : 0.18}
              metalness={0.82}
              roughness={0.16}
              clearcoat={1}
              clearcoatRoughness={0.1}
              flatShading
            />
          )}
        </mesh>

        {/* Inner Monogram Nucleus */}
        <mesh ref={innerRef}>
          <octahedronGeometry args={[0.46, 0]} />
          <meshStandardMaterial
            color={isDark ? PALETTE.linen : PALETTE.carbon}
            emissive={PALETTE.tuscan}
            emissiveIntensity={1.1 + pulseRef.current}
            wireframe={mode !== 'wireframe'}
            transparent
            opacity={0.9}
          />
        </mesh>

        {/* Pulse Shockwave Ring */}
        <mesh ref={pulseRingRef} visible={false} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.92, 1.02, 64]} />
          <meshBasicMaterial color={isDark ? PALETTE.tuscan : PALETTE.tuscanDeep} transparent opacity={0.75} side={THREE.DoubleSide} />
        </mesh>

        {/* Gyroscopic Architectural Rings */}
        <Torus ref={ring1Ref} args={[1.55, 0.018, 16, 96]}>
          <meshStandardMaterial color={PALETTE.tuscan} emissive={PALETTE.tuscan} emissiveIntensity={0.55} metalness={0.9} roughness={0.15} />
        </Torus>

        <Torus ref={ring2Ref} args={[1.88, 0.013, 16, 96]}>
          <meshStandardMaterial
            color={isDark ? PALETTE.alabaster : PALETTE.graphite}
            emissive={isDark ? PALETTE.linen : PALETTE.carbon}
            emissiveIntensity={0.25}
            metalness={0.85}
            roughness={0.2}
          />
        </Torus>

        <Torus ref={ring3Ref} args={[2.16, 0.01, 12, 96]}>
          <meshStandardMaterial color={isDark ? PALETTE.tuscan : PALETTE.tuscanDeep} emissive={PALETTE.tuscan} emissiveIntensity={0.35} transparent opacity={0.55} />
        </Torus>

        <Line points={latticePoints} color={PALETTE.tuscan} transparent opacity={0.18} lineWidth={1} />

        {/* 5 Orbiting Interactive Resume Pillar Nodes */}
        {RESUME_PILLARS.map(pillar => (
          <ResumeOrbitNode
            key={pillar.id}
            pillar={pillar}
            isSelected={selectedId === pillar.id}
            expanded={expanded}
            autoOrbit={autoOrbit}
            onSelect={onSelectPillar}
            isDark={isDark}
          />
        ))}
      </Float>

      <Sparkles count={32} scale={5.4} size={2.2} speed={0.3} color={isDark ? PALETTE.tuscan : PALETTE.tuscanDeep} opacity={0.6} />
    </group>
  );
}

export function HeroCore3D() {
  const { isDark } = useColorMode();
  const [mode, setMode] = useState<CoreMode>('sculpted');
  const [selectedId, setSelectedId] = useState<string>(RESUME_PILLARS[0].id);
  const [expanded, setExpanded] = useState<boolean>(false);
  const [autoOrbit, setAutoOrbit] = useState<boolean>(true);
  const [pulseTrigger, setPulseTrigger] = useState(0);
  const [isCompactStage, setIsCompactStage] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 460 : false
  );
  const { ref, inView } = useInView({ triggerOnce: true, rootMargin: '200px' });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onResize = () => setIsCompactStage(window.innerWidth < 460);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const selectedPillar = RESUME_PILLARS.find(p => p.id === selectedId) ?? RESUME_PILLARS[0];

  const handleSelectPillar = (id: string) => {
    setSelectedId(id);
    setPulseTrigger(c => c + 1);
  };

  const handleCoreClick = () => {
    const currentIndex = RESUME_PILLARS.findIndex(p => p.id === selectedId);
    const next = RESUME_PILLARS[(currentIndex + 1) % RESUME_PILLARS.length];
    setSelectedId(next.id);
    setPulseTrigger(c => c + 1);
  };

  return (
    <div ref={ref} className="relative w-full max-w-full min-w-0 h-[480px] sm:h-[540px] lg:h-[580px] rounded-2xl sm:rounded-3xl glass-elevated overflow-hidden flex flex-col">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: 'radial-gradient(circle at 50% 40%, rgba(245, 203, 92, 0.18), rgba(207, 219, 213, 0.06) 45%, transparent 72%)',
        }}
      />

      {/* Top Interactive Bar */}
      <div className="relative z-20 p-3 sm:p-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full glass text-[10px] sm:text-[11px] font-mono text-ink">
          <span className="w-2 h-2 rounded-full bg-tuscan animate-pulse" />
          <span className="sm:hidden">RESUME CORE</span>
          <span className="hidden sm:inline">INTERACTIVE RESUME CORE</span>
        </div>

        <div className="flex items-center gap-1 sm:gap-1.5">
          <div className="flex items-center gap-0.5 p-0.5 sm:p-1 rounded-xl glass">
            {(['sculpted', 'liquid', 'wireframe'] as CoreMode[]).map(m => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`px-2 sm:px-2.5 py-1 rounded-lg text-[10px] sm:text-[11px] font-medium capitalize transition-all cursor-pointer ${
                  mode === m ? 'bg-tuscan text-carbon font-semibold' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setExpanded(e => !e)}
            title={expanded ? 'Compact orbit' : 'Expand orbit'}
            aria-label={expanded ? 'Compact orbit' : 'Expand orbit'}
            className="p-1.5 sm:p-2 rounded-xl glass glass-hover text-ink-muted hover:text-accent-ink cursor-pointer"
          >
            {expanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Expand className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => setAutoOrbit(a => !a)}
            title={autoOrbit ? 'Pause rotation' : 'Resume rotation'}
            aria-label={autoOrbit ? 'Pause rotation' : 'Resume rotation'}
            className="p-1.5 sm:p-2 rounded-xl glass glass-hover text-ink-muted hover:text-accent-ink cursor-pointer"
          >
            {autoOrbit ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Interactive 3D Stage */}
      <div className="relative flex-1 min-h-0 w-full overflow-hidden">
        {inView && (
          <Canvas camera={{ position: [0, 0.35, isCompactStage ? 6.8 : 6.2], fov: 44 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
            <ambientLight intensity={isDark ? 0.55 : 0.85} />
            <directionalLight position={[5, 6, 5]} intensity={1.4} color={PALETTE.linen} />
            <pointLight position={[4, 3, 4]} intensity={2.2} color={PALETTE.tuscan} />
            <pointLight position={[-4, -3, 3]} intensity={1.4} color={isDark ? PALETTE.alabaster : PALETTE.graphite} />
            <ArchitecturalSculpture
              mode={mode}
              pulseTrigger={pulseTrigger}
              selectedId={selectedId}
              expanded={expanded}
              autoOrbit={autoOrbit}
              onSelectPillar={handleSelectPillar}
              onCoreClick={handleCoreClick}
              isDark={isDark}
              stageScale={isCompactStage ? 0.82 : 1}
            />
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              minPolarAngle={Math.PI * 0.25}
              maxPolarAngle={Math.PI * 0.72}
              autoRotate={autoOrbit}
              autoRotateSpeed={0.45}
              dampingFactor={0.07}
              enableDamping
            />
          </Canvas>
        )}
      </div>

      {/* Bottom Resume Telemetry Panel */}
      <div className="relative z-20 p-3 sm:p-4 pt-0 min-w-0 w-full">
        {/* Pillar Quick Pills */}
        <div className="flex flex-wrap items-center gap-1.5 pb-2 mb-1">
          {RESUME_PILLARS.map(pillar => {
            const active = pillar.id === selectedId;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => handleSelectPillar(pillar.id)}
                className={`px-2.5 py-1 rounded-lg text-[10px] sm:text-[11px] font-mono whitespace-nowrap transition-all cursor-pointer ${
                  active
                    ? 'bg-tuscan text-carbon font-semibold shadow-sm'
                    : 'glass text-ink-muted hover:text-ink'
                }`}
              >
                {pillar.shortLabel}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedPillar.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="rounded-2xl glass p-3.5 border border-hairline"
          >
            <div className="flex items-start justify-between gap-2 mb-1.5">
              <div>
                <div className="flex items-center gap-2">
                  <SparklesIcon className="w-3.5 h-3.5 text-accent-ink shrink-0" />
                  <h3 className="text-sm font-bold text-ink">{selectedPillar.label}</h3>
                </div>
                <p className="text-xs text-ink-muted mt-0.5">{selectedPillar.roleFocus}</p>
              </div>
              <span className="px-2 py-0.5 rounded-md bg-tuscan/20 text-accent-ink text-[11px] font-mono font-semibold shrink-0">
                {selectedPillar.metric}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 mt-2.5 pt-2 border-t border-hairline">
              <div className="flex flex-wrap gap-1">
                {selectedPillar.tech.map(t => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded-md bg-chip border border-hairline text-[10px] font-mono text-ink"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <a
                href={selectedPillar.targetSection}
                className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-accent-ink hover:underline shrink-0"
              >
                <span>{selectedPillar.projects.split(' • ')[0]}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
