"use client";

import { useEffect, useRef, useState } from 'react';
import { useTheme } from 'next-themes';
import * as THREE from 'three';

interface HeroScene3DProps {
  className?: string;
}

/**
 * Interactive WebGL 3D motion-graphics backdrop synced to the active theme,
 * cursor position, and scroll depth. Gracefully skips rendering if WebGL is
 * unavailable or the user prefers reduced motion.
 */
export function HeroScene3D({ className = '' }: HeroScene3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { resolvedTheme } = useTheme();
  const [supported, setSupported] = useState(true);
  const themeRef = useRef<'light' | 'dark'>('dark');
  const materialsRef = useRef<{
    coreMat?: THREE.MeshPhysicalMaterial;
    wireMat?: THREE.MeshBasicMaterial;
    ringMatA?: THREE.MeshBasicMaterial;
    ringMatB?: THREE.MeshBasicMaterial;
    ringMatC?: THREE.MeshBasicMaterial;
    shapeMats: THREE.MeshStandardMaterial[];
    particleMat?: THREE.PointsMaterial;
    keyLight?: THREE.PointLight;
    rimLight?: THREE.PointLight;
    fillLight?: THREE.PointLight;
    ambientLight?: THREE.AmbientLight;
  }>({ shapeMats: [] });

  useEffect(() => {
    const mode = resolvedTheme === 'light' ? 'light' : 'dark';
    themeRef.current = mode;
    const m = materialsRef.current;

    if (mode === 'dark') {
      m.coreMat?.color.set(0x7c3aed);
      m.coreMat?.emissive.set(0xec4899);
      if (m.coreMat) m.coreMat.emissiveIntensity = 0.25;
      m.wireMat?.color.set(0xf472b6);
      if (m.wireMat) m.wireMat.opacity = 0.35;
      m.ringMatA?.color.set(0xa855f7);
      m.ringMatB?.color.set(0xec4899);
      m.ringMatC?.color.set(0xf97316);
      m.particleMat?.color.set(0xf5d0fe);
      if (m.particleMat) m.particleMat.opacity = 0.65;
      m.keyLight?.color.set(0xec4899);
      m.rimLight?.color.set(0x8b5cf6);
      m.fillLight?.color.set(0xf97316);
      if (m.ambientLight) m.ambientLight.intensity = 0.6;
      const darkPalette = [0xa855f7, 0xec4899, 0xf97316, 0x6366f1];
      m.shapeMats.forEach((mat, idx) => {
        mat.color.set(darkPalette[idx % darkPalette.length]);
        mat.emissive.set(darkPalette[idx % darkPalette.length]);
        mat.emissiveIntensity = 0.18;
      });
    } else {
      m.coreMat?.color.set(0xc98a63);
      m.coreMat?.emissive.set(0xa76545);
      if (m.coreMat) m.coreMat.emissiveIntensity = 0.12;
      m.wireMat?.color.set(0x8d5235);
      if (m.wireMat) m.wireMat.opacity = 0.24;
      m.ringMatA?.color.set(0xa76545);
      m.ringMatB?.color.set(0xc98a63);
      m.ringMatC?.color.set(0x6e4736);
      m.particleMat?.color.set(0xa76545);
      if (m.particleMat) m.particleMat.opacity = 0.45;
      m.keyLight?.color.set(0xd99b72);
      m.rimLight?.color.set(0xa76545);
      m.fillLight?.color.set(0xe9c9b1);
      if (m.ambientLight) m.ambientLight.intensity = 1.0;
      const lightPalette = [0xa76545, 0xc98a63, 0x7c503c, 0xd4a373];
      m.shapeMats.forEach((mat, idx) => {
        mat.color.set(lightPalette[idx % lightPalette.length]);
        mat.emissive.set(lightPalette[idx % lightPalette.length]);
        mat.emissiveIntensity = 0.08;
      });
    }
  }, [resolvedTheme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setSupported(false);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setSupported(false);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const isMobileInit = width < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobileInit ? 1.5 : 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 11);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.65);
    scene.add(ambientLight);

    const keyLight = new THREE.PointLight(0xec4899, 18, 30);
    keyLight.position.set(5, 4, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x8b5cf6, 16, 30);
    rimLight.position.set(-6, -3, 5);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0xf97316, 12, 25);
    fillLight.position.set(2, -5, 4);
    scene.add(fillLight);

    // Master parallax group
    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // Central kinetic sculpture positioned slightly right on desktop for balance
    const sculptureGroup = new THREE.Group();
    const updateSculptureOffset = (w: number) => {
      if (w >= 1024) {
        sculptureGroup.position.set(3.2, 0.1, -1.2);
        sculptureGroup.scale.setScalar(1.0);
      } else if (w >= 768) {
        sculptureGroup.position.set(2.4, 0.2, -2.0);
        sculptureGroup.scale.setScalar(0.85);
      } else {
        sculptureGroup.position.set(0, 1.5, -2.8);
        sculptureGroup.scale.setScalar(0.75);
      }
    };
    updateSculptureOffset(width);
    worldGroup.add(sculptureGroup);

    // Translucent faceted icosahedron core
    const coreGeo = new THREE.IcosahedronGeometry(1.65, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x7c3aed,
      emissive: 0xec4899,
      emissiveIntensity: 0.22,
      roughness: 0.18,
      metalness: 0.35,
      transparent: true,
      opacity: 0.22,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    sculptureGroup.add(coreMesh);

    // Wireframe outer shell
    const wireGeo = new THREE.IcosahedronGeometry(2.05, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xf472b6,
      wireframe: true,
      transparent: true,
      opacity: 0.32,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    sculptureGroup.add(wireMesh);

    // Three counter-rotating gyroscope rings
    const ringGeoA = new THREE.TorusGeometry(2.85, 0.025, 16, 120);
    const ringMatA = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      transparent: true,
      opacity: 0.45,
    });
    const ringA = new THREE.Mesh(ringGeoA, ringMatA);
    ringA.rotation.set(Math.PI * 0.35, Math.PI * 0.15, 0);
    sculptureGroup.add(ringA);

    const ringGeoB = new THREE.TorusGeometry(3.3, 0.018, 16, 120);
    const ringMatB = new THREE.MeshBasicMaterial({
      color: 0xec4899,
      transparent: true,
      opacity: 0.35,
    });
    const ringB = new THREE.Mesh(ringGeoB, ringMatB);
    ringB.rotation.set(-Math.PI * 0.25, Math.PI * 0.4, 0.3);
    sculptureGroup.add(ringB);

    const ringGeoC = new THREE.TorusGeometry(3.85, 0.014, 16, 120);
    const ringMatC = new THREE.MeshBasicMaterial({
      color: 0xf97316,
      transparent: true,
      opacity: 0.28,
    });
    const ringC = new THREE.Mesh(ringGeoC, ringMatC);
    ringC.rotation.set(Math.PI * 0.52, -Math.PI * 0.18, 0.2);
    sculptureGroup.add(ringC);

    // Floating geometric motion-graphics shards across depth planes
    const shapeGeos = [
      new THREE.OctahedronGeometry(0.32, 0),
      new THREE.TetrahedronGeometry(0.28, 0),
      new THREE.BoxGeometry(0.32, 0.32, 0.32),
      new THREE.TorusGeometry(0.22, 0.07, 10, 24),
    ];

    const shapeData: Array<{
      mesh: THREE.Mesh;
      basePos: THREE.Vector3;
      rotSpeed: THREE.Vector3;
      floatSpeed: number;
      floatAmp: number;
      phase: number;
    }> = [];
    const shapeMats: THREE.MeshStandardMaterial[] = [];

    const positions: Array<[number, number, number]> = [
      [-6.2, 2.7, -2.5],
      [-5.1, -2.4, -1.8],
      [-3.4, 3.1, -3.5],
      [-2.1, -2.9, -3.0],
      [6.4, 2.6, -2.2],
      [5.8, -2.5, -2.8],
      [0.6, 3.3, -4.0],
      [1.2, -3.0, -2.5],
      [-7.0, 0.2, -3.2],
      [7.2, 0.4, -3.6],
      [-4.2, 1.2, -4.5],
      [4.5, 1.9, -4.2],
    ];

    const initialDarkPalette = [0xa855f7, 0xec4899, 0xf97316, 0x6366f1];
    positions.forEach(([x, y, z], i) => {
      const geo = shapeGeos[i % shapeGeos.length];
      const mat = new THREE.MeshStandardMaterial({
        color: initialDarkPalette[i % initialDarkPalette.length],
        emissive: initialDarkPalette[i % initialDarkPalette.length],
        emissiveIntensity: 0.18,
        roughness: 0.28,
        metalness: 0.65,
        transparent: true,
        opacity: 0.72,
      });
      shapeMats.push(mat);

      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y, z);
      worldGroup.add(mesh);

      shapeData.push({
        mesh,
        basePos: new THREE.Vector3(x, y, z),
        rotSpeed: new THREE.Vector3(
          (i % 2 === 0 ? 1 : -1) * (0.004 + (i % 4) * 0.0018),
          (i % 3 === 0 ? 1 : -1) * (0.005 + (i % 3) * 0.002),
          0.003
        ),
        floatSpeed: 0.55 + (i % 5) * 0.18,
        floatAmp: 0.22 + (i % 3) * 0.12,
        phase: i * 1.15,
      });
    });

    // Depth particle constellation field (lighter on mobile for smooth 60fps)
    const particleCount = width < 768 ? 90 : 280;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 20;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xf5d0fe,
      size: 0.055,
      transparent: true,
      opacity: 0.6,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    worldGroup.add(particles);

    materialsRef.current = {
      coreMat,
      wireMat,
      ringMatA,
      ringMatB,
      ringMatC,
      shapeMats,
      particleMat,
      keyLight,
      rimLight,
      fillLight,
      ambientLight,
    };

    // Sync initial theme colors immediately
    if (themeRef.current === 'light') {
      coreMat.color.set(0xc98a63);
      coreMat.emissive.set(0xa76545);
      coreMat.emissiveIntensity = 0.12;
      wireMat.color.set(0x8d5235);
      wireMat.opacity = 0.24;
      ringMatA.color.set(0xa76545);
      ringMatB.color.set(0xc98a63);
      ringMatC.color.set(0x6e4736);
      particleMat.color.set(0xa76545);
      particleMat.opacity = 0.45;
      keyLight.color.set(0xd99b72);
      rimLight.color.set(0xa76545);
      fillLight.color.set(0xe9c9b1);
      ambientLight.intensity = 1.0;
      const lightPalette = [0xa76545, 0xc98a63, 0x7c503c, 0xd4a373];
      shapeMats.forEach((mat, idx) => {
        mat.color.set(lightPalette[idx % lightPalette.length]);
        mat.emissive.set(lightPalette[idx % lightPalette.length]);
        mat.emissiveIntensity = 0.08;
      });
    }

    // Interaction state
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let scrollProgress = 0;
    let isVisible = true;

    const handlePointerMove = (e: PointerEvent) => {
      pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.targetY = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const handleScroll = () => {
      const heroHeight = container.offsetHeight || window.innerHeight;
      scrollProgress = Math.min(Math.max(window.scrollY / heroHeight, 0), 1.5);
    };

    let baseSculptureY = width < 768 ? 1.3 : 0.1;
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, w < 768 ? 1.5 : 2));
      renderer.setSize(w, h);
      updateSculptureOffset(w);
      baseSculptureY = w < 768 ? 1.3 : 0.1;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.01 }
    );
    observer.observe(container);

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    // Animation loop
    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = window.requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();

      // Smooth pointer damping
      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;

      // Global parallax & scroll camera drift
      worldGroup.rotation.y = pointer.x * 0.16;
      worldGroup.rotation.x = -pointer.y * 0.1;
      camera.position.y = -scrollProgress * 1.4;
      camera.position.z = 11 + scrollProgress * 1.6;

      // Kinetic sculpture rotation
      coreMesh.rotation.x = t * 0.18;
      coreMesh.rotation.y = t * 0.25;
      wireMesh.rotation.x = -t * 0.12;
      wireMesh.rotation.y = -t * 0.19;

      ringA.rotation.z = t * 0.28;
      ringB.rotation.z = -t * 0.22;
      ringB.rotation.x = -Math.PI * 0.25 + Math.sin(t * 0.35) * 0.15;
      ringC.rotation.z = t * 0.16;
      ringC.rotation.y = -Math.PI * 0.18 + Math.cos(t * 0.28) * 0.18;

      sculptureGroup.position.y = Math.sin(t * 0.7) * 0.18 + baseSculptureY;

      // Floating shards
      shapeData.forEach((item) => {
        item.mesh.rotation.x += item.rotSpeed.x;
        item.mesh.rotation.y += item.rotSpeed.y;
        item.mesh.rotation.z += item.rotSpeed.z;
        item.mesh.position.y =
          item.basePos.y + Math.sin(t * item.floatSpeed + item.phase) * item.floatAmp;
      });

      // Gentle particle drift
      particles.rotation.y = t * 0.025 + pointer.x * 0.05;
      particles.rotation.x = pointer.y * 0.04;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(frameId);
      observer.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);

      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ringGeoA.dispose();
      ringMatA.dispose();
      ringGeoB.dispose();
      ringMatB.dispose();
      ringGeoC.dispose();
      ringMatC.dispose();
      shapeGeos.forEach((g) => g.dispose());
      shapeMats.forEach((m) => m.dispose());
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (!supported) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${className}`}
    />
  );
}
