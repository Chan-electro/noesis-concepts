// @ts-nocheck
'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame, extend, useThree } from '@react-three/fiber';
import { shaderMaterial, Float, PerspectiveCamera, Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ShimmerButton } from './shimmer-button';
import { cn } from '../../lib/utils';

// ===================== SHADER (BACKGROUND) =====================
const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  #ifdef GL_ES
    precision lowp float;
  #endif
  uniform float iTime;
  uniform vec2 iResolution;
  uniform vec2 iMouse;
  varying vec2 vUv;
  
  float hash(float n) { return fract(sin(n) * 1e4); }
  float noise(vec2 x) {
      vec2 i = floor(x);
      vec2 f = fract(x);
      float a = hash(i.x + i.y * 57.0);
      float b = hash(i.x + 1.0 + i.y * 57.0);
      float c = hash(i.x + i.y * 57.0 + 57.0);
      float d = hash(i.x + 1.0 + i.y * 57.0 + 57.0);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
  }

  void main() {
    vec2 uv = vUv * 2.0 - 1.0; 
    uv.x *= iResolution.x / iResolution.y;

    vec2 mouse = iMouse * 2.0 - 1.0;
    mouse.x *= iResolution.x / iResolution.y;
    
    float dist = length(uv - mouse);
    float interaction = smoothstep(0.8, 0.0, dist) * 0.3;

    float t = iTime * 0.15;
    vec2 p = uv;
    p += interaction * 0.5; 

    float n = noise(p * 2.0 + t);
    
    float line1 = 0.02 / abs(sin(p.y * 3.0 + p.x * 2.0 + n * 5.0 + t) + 0.5);
    float line2 = 0.02 / abs(cos(p.x * 3.0 - p.y * 2.0 - n * 3.0 - t) + 0.5);
    
    vec3 color = vec3(0.0);
    color += vec3(0.0, 0.05, 0.2) * line1; 
    color += vec3(0.0, 0.2, 0.8) * line2; 

    float vignette = 1.0 - length(vUv - 0.5);
    color *= vignette;

    gl_FragColor = vec4(color, 1.0);
  }
`;

const InteractiveShaderMaterial = shaderMaterial(
  { iTime: 0, iResolution: new THREE.Vector2(1, 1), iMouse: new THREE.Vector2(0, 0) },
  vertexShader,
  fragmentShader
);

extend({ InteractiveShaderMaterial });

declare global {
  namespace JSX {
    interface IntrinsicElements {
      [key: string]: any;
    }
  }
}

function ShaderPlane() {
  const meshRef = useRef<THREE.Mesh>(null!);
  const materialRef = useRef<THREE.ShaderMaterial & { iTime: number; iResolution: THREE.Vector2; iMouse: THREE.Vector2 }>(null!);
  const { viewport, pointer, size } = useThree();

  useFrame((state) => {
    if (!materialRef.current) return;
    materialRef.current.iTime = state.clock.elapsedTime;
    materialRef.current.iResolution.set(size.width, size.height);
    materialRef.current.iMouse.lerp(new THREE.Vector2(pointer.x, pointer.y), 0.05);
  });

  return (
    <mesh ref={meshRef} scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1]} />
      <interactiveShaderMaterial ref={materialRef} transparent />
    </mesh>
  );
}

function BackgroundCanvas() {
  return (
    <div className="absolute inset-0 -z-10 w-full h-full bg-white dark:bg-noesis-black transition-colors duration-300">
      <div className="hidden dark:block w-full h-full opacity-60">
        <Canvas gl={{ antialias: false }} dpr={[1, 2]}>
          <ShaderPlane />
        </Canvas>
      </div>
      <div className="dark:hidden absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gray-100" />
    </div>
  );
}

// ===================== RIGHT SIDE ANIMATION (Neural Core) =====================

function NeuralCore() {
  const groupRef = useRef<THREE.Group>(null);
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.1;
      groupRef.current.rotation.z = Math.sin(t * 0.1) * 0.1;
    }
    if (outerRef.current) {
      outerRef.current.rotation.x = t * 0.2;
      outerRef.current.rotation.y = t * 0.15;
    }
    if (innerRef.current) {
      innerRef.current.rotation.x = -t * 0.3;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
        {/* Outer Ring Structure */}
        <mesh ref={outerRef}>
          <torusGeometry args={[2.2, 0.02, 16, 100]} />
          <meshStandardMaterial color="#0033FF" emissive="#0033FF" emissiveIntensity={0.5} toneMapped={false} />
        </mesh>

        {/* Main Geometric Brain */}
        <mesh ref={innerRef}>
          <icosahedronGeometry args={[1.5, 1]} />
          <meshStandardMaterial
            color="#ffffff"
            wireframe
            transparent
            opacity={0.3}
            roughness={0}
            metalness={1}
          />
        </mesh>

        {/* Core Nucleus */}
        <mesh>
          <sphereGeometry args={[0.8, 32, 32]} />
          <meshPhysicalMaterial
            color="#0033FF"
            roughness={0.2}
            metalness={1}
            transmission={0.5}
            thickness={2}
            emissive="#001144"
          />
        </mesh>

        {/* Orbiting Data Points */}
        {[...Array(6)].map((_, i) => (
          <mesh key={i} position={[Math.sin(i) * 2.5, Math.cos(i) * 2.5, 0]} rotation={[Math.random(), Math.random(), Math.random()]}>
            <boxGeometry args={[0.1, 0.1, 0.1]} />
            <meshStandardMaterial color="#0033FF" emissive="#ffffff" emissiveIntensity={1} />
          </mesh>
        ))}
      </Float>
      <ContactShadows position={[0, -3.5, 0]} opacity={0.4} scale={10} blur={2.5} far={4} color="#000000" />
    </group>
  )
}

function Hero3DScene() {
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 45 }} className="w-full h-full">
      <PerspectiveCamera makeDefault position={[0, 0, 8]} />
      <ambientLight intensity={1.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#ffffff" />
      <pointLight position={[-10, -10, -10]} intensity={1} color="#0033FF" />
      <Environment preset="city" />
      <NeuralCore />
    </Canvas>
  )
}


// ===================== HERO COMPONENT =====================
interface HeroProps {
  title: string;
  description: string;
  badgeText?: string;
  badgeLabel?: string;
  ctaButtons?: Array<{ text: string; href: string; primary?: boolean }>;
  microDetails?: Array<string>;
}

export default function NeuralNetworkHero({
  title,
  description,
  badgeText = "Generative Surfaces",
  badgeLabel = "New",
  ctaButtons = [],
  microDetails = []
}: HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);
  const visualRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      if (textRef.current) {
        gsap.fromTo(textRef.current.children,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.1, duration: 1, ease: 'power3.out', delay: 0.2 }
        );
      }
      if (visualRef.current) {
        gsap.fromTo(visualRef.current,
          { scale: 0.9, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1.5, ease: 'power3.out', delay: 0.4 }
        );
      }
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} className="relative min-h-[100dvh] w-full overflow-hidden flex flex-col justify-center dark:bg-noesis-black bg-white transition-colors duration-300">

      {/* Background Layer */}
      <BackgroundCanvas />

      {/* Main Grid Layout */}
      <div className="relative z-10 container mx-auto px-4 md:px-6 lg:px-12 h-full flex flex-col lg:flex-row items-center pt-24 pb-12 md:pt-32 lg:pb-0">

        {/* LEFT COLUMN: Text Content */}
        <div ref={textRef} className="w-full lg:w-1/2 flex flex-col items-start gap-6 md:gap-8 order-2 lg:order-1 relative z-20">
          <div className="inline-flex items-center gap-3 border-l-2 border-noesis-blue dark:bg-white/5 bg-gray-50 pl-4 pr-6 py-2 backdrop-blur-sm transition-colors rounded-r-md">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-noesis-blue">{badgeLabel}</span>
            <span className="text-xs font-light tracking-widest dark:text-white/80 text-gray-600 uppercase">{badgeText}</span>
          </div>

          <h1 className="text-left text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] xl:text-[5.5rem] leading-[0.9] tracking-tighter font-black text-transparent bg-clip-text bg-gradient-to-b from-noesis-black to-noesis-black/60 dark:from-white dark:to-white/50 drop-shadow-sm dark:drop-shadow-[0_0_15px_rgba(255,255,255,0.1)] break-words max-w-full transition-all duration-300">
            {title}
          </h1>

          <p className="max-w-xl text-left text-base md:text-lg lg:text-xl font-light leading-relaxed tracking-wide dark:text-gray-300 text-gray-600 transition-colors duration-300">
            {description}
          </p>

          <div className="flex flex-wrap gap-4 mt-2 w-full sm:w-auto">
            {ctaButtons.map((btn, idx) => (
              <Link key={idx} to={btn.href} className="w-full sm:w-auto block">
                <ShimmerButton
                  className={cn(
                    "font-bold uppercase tracking-[0.2em] text-xs py-4 px-8 w-full sm:w-auto justify-center",
                    !btn.primary && "bg-transparent border dark:border-white/30 border-gray-900/20 hover:bg-gray-100 dark:hover:bg-white/10 text-noesis-black dark:text-white"
                  )}
                  shimmerColor={btn.primary ? "#ffffff" : "transparent"}
                  background={btn.primary ? "#0033FF" : "transparent"}
                  borderRadius="0px"
                >
                  <span className={cn(
                    btn.primary ? "text-white" : "dark:text-white text-noesis-black"
                  )}>
                    {btn.text}
                  </span>
                </ShimmerButton>
              </Link>
            ))}
          </div>

          <ul className="mt-4 md:mt-8 flex flex-wrap gap-x-6 gap-y-3 dark:border-white/10 border-gray-200 border-t pt-6 md:pt-8 w-full transition-colors duration-300">
            {microDetails.map((detail, index) => (
              <li key={index} className="flex items-center gap-3 text-[10px] md:text-xs font-bold uppercase tracking-[0.15em] dark:text-white/60 text-gray-500">
                <span className="h-1.5 w-1.5 bg-noesis-blue" />
                {detail}
              </li>
            ))}
          </ul>
        </div>

        {/* RIGHT COLUMN: 3D Visualization */}
        <div ref={visualRef} className="w-full lg:w-1/2 h-[40vh] md:h-[50vh] lg:h-[80vh] relative order-1 lg:order-2 mb-8 lg:mb-0">
          <div className="absolute inset-0 w-full h-full pointer-events-auto">
            <Hero3DScene />
          </div>
          {/* Decorative Overlay */}
          <div className="absolute bottom-4 right-4 text-right pointer-events-none hidden lg:block z-10">
            <p className="text-[10px] font-mono dark:text-gray-600 text-gray-400 uppercase tracking-widest">
              System: Active<br />
              Core: Stable
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}