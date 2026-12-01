import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { projectData } from '../data/storyContent';
import { ChevronDown, Compass, Sparkles, Play, Pause } from 'lucide-react';

interface TrainJourney3DProps {
  onExplore: () => void;
}

export function TrainJourney3D({ onExplore }: TrainJourney3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [webglSupported, setWebglSupported] = useState(true);
  const animFrameId = useRef<number | null>(null);
  const scrollProgressRef = useRef(0);
  const targetScrollRef = useRef(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) {
        setWebglSupported(false);
        return;
      }
    } catch {
      setWebglSupported(false);
      return;
    }

    // Scene Setup - Warm Storybook Light Theme (#FAF6EE)
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#FAF6EE');

    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 16, 32);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    // Clean, lightweight lighting with Sage & Deep Pink warm tones
    const ambientLight = new THREE.AmbientLight(0xfff5ea, 1.3);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xf43f5e, 1.2); // Deep pink accent light
    sunLight.position.set(30, 40, 30);
    scene.add(sunLight);

    const skyFill = new THREE.DirectionalLight(0x5b664b, 0.6); // Sage green fill light
    skyFill.position.set(-30, 20, -30);
    scene.add(skyFill);

    // Main World Group
    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // Clean Terrain Plane
    const terrainGeo = new THREE.PlaneGeometry(100, 100, 24, 24);
    const pos = terrainGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vy = pos.getY(i);
      const elevation = Math.sin(vx * 0.08) * Math.cos(vy * 0.08) * 1.2;
      pos.setZ(i, elevation);
    }
    terrainGeo.computeVertexNormals();

    const terrainMat = new THREE.MeshStandardMaterial({
      color: 0xf3efe6,
      roughness: 0.9,
      flatShading: true
    });
    const terrain = new THREE.Mesh(terrainGeo, terrainMat);
    terrain.rotation.x = -Math.PI / 2;
    terrain.position.y = -1.2;
    worldGroup.add(terrain);

    // Winding Railway Curve
    const curvePoints = [
      new THREE.Vector3(-16, 0, -10),
      new THREE.Vector3(-8, 0.3, -12),
      new THREE.Vector3(0, 0, -10),
      new THREE.Vector3(10, 0.5, -4),
      new THREE.Vector3(14, 0.3, 6),
      new THREE.Vector3(6, 0, 12),
      new THREE.Vector3(-6, 0.3, 14),
      new THREE.Vector3(-14, 0.5, 6),
      new THREE.Vector3(-16, 0, -10)
    ];
    const railwayCurve = new THREE.CatmullRomCurve3(curvePoints, true, 'catmullrom', 0.5);

    // Draw Railway Track
    const trackPoints = railwayCurve.getPoints(200);
    const trackGeo = new THREE.BufferGeometry().setFromPoints(trackPoints);
    const trackMat = new THREE.LineBasicMaterial({ color: 0x292524, linewidth: 2 });
    const trackLine = new THREE.Line(trackGeo, trackMat);
    worldGroup.add(trackLine);

    // Optimized Environment Elements (Sage & Deep Pink thematic touches)
    const houseGeo = new THREE.BoxGeometry(1.4, 1.6, 1.3);
    const roofGeo = new THREE.ConeGeometry(1.1, 1, 4);
    const treeTrunkGeo = new THREE.CylinderGeometry(0.15, 0.2, 1.2, 5);
    const treeTopGeo = new THREE.SphereGeometry(0.9, 6, 6);

    const houseColors = [0xBE185D, 0x5B664B, 0xD97706, 0x0284C7, 0x0D9488];

    for (let t = 0.05; t < 1; t += 0.08) {
      const p = railwayCurve.getPointAt(t);
      const tangent = railwayCurve.getTangentAt(t);
      const normal = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();

      const side = t % 0.16 === 0 ? 1 : -1;
      const hx = p.x + normal.x * side * 5;
      const hz = p.z + normal.z * side * 5;

      const hGroup = new THREE.Group();
      const mat = new THREE.MeshStandardMaterial({ color: 0xFFFFFF, roughness: 0.8 });
      const house = new THREE.Mesh(houseGeo, mat);
      house.position.y = 0.8;
      hGroup.add(house);

      const roofMat = new THREE.MeshStandardMaterial({ color: houseColors[Math.floor(t * 10) % houseColors.length], roughness: 0.6 });
      const roof = new THREE.Mesh(roofGeo, roofMat);
      roof.position.y = 1.9;
      roof.rotation.y = Math.PI / 4;
      hGroup.add(roof);

      // Glowing warm window
      const winGeo = new THREE.BoxGeometry(0.35, 0.4, 0.1);
      const winMat = new THREE.MeshBasicMaterial({ color: 0xFFEE99 });
      const win = new THREE.Mesh(winGeo, winMat);
      win.position.set(0, 0.5, 0.66);
      hGroup.add(win);

      hGroup.position.set(hx, p.y, hz);
      hGroup.lookAt(p.x, p.y, p.z);
      worldGroup.add(hGroup);

      // Sage Green Tree
      const tx = p.x - normal.x * side * 3;
      const tz = p.z - normal.z * side * 3;
      const tGroup = new THREE.Group();
      const trunk = new THREE.Mesh(treeTrunkGeo, new THREE.MeshStandardMaterial({ color: 0x78350f }));
      trunk.position.y = 0.6;
      tGroup.add(trunk);

      const treeTop = new THREE.Mesh(treeTopGeo, new THREE.MeshStandardMaterial({ color: 0x5B664B, roughness: 0.8 }));
      treeTop.position.y = 1.5;
      tGroup.add(treeTop);

      tGroup.position.set(tx, p.y, tz);
      worldGroup.add(tGroup);
    }

    // Prominent 3D Train Construction with Deep Pink Engine
    const trainGroup = new THREE.Group();
    worldGroup.add(trainGroup);

    const boilerGeo = new THREE.CylinderGeometry(0.6, 0.6, 2.6, 12);
    boilerGeo.rotateZ(Math.PI / 2);
    const boilerMat = new THREE.MeshStandardMaterial({ color: 0xBE185D, roughness: 0.3 }); // Deep Pink Accent
    const boiler = new THREE.Mesh(boilerGeo, boilerMat);
    boiler.position.y = 0.8;
    trainGroup.add(boiler);

    const cabGeo = new THREE.BoxGeometry(1.1, 1.3, 1.1);
    const cabMat = new THREE.MeshStandardMaterial({ color: 0x9D174D, roughness: 0.4 });
    const cab = new THREE.Mesh(cabGeo, cabMat);
    cab.position.set(-0.75, 0.95, 0);
    trainGroup.add(cab);

    const stackGeo = new THREE.CylinderGeometry(0.15, 0.22, 0.8, 8);
    const stackMat = new THREE.MeshStandardMaterial({ color: 0x1A1816 });
    const stack = new THREE.Mesh(stackGeo, stackMat);
    stack.position.set(0.8, 1.25, 0);
    trainGroup.add(stack);

    const wheelGeo = new THREE.CylinderGeometry(0.35, 0.35, 0.16, 12);
    wheelGeo.rotateX(Math.PI / 2);
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x1A1816 });
    
    const wheels = [
      new THREE.Mesh(wheelGeo, wheelMat),
      new THREE.Mesh(wheelGeo, wheelMat),
      new THREE.Mesh(wheelGeo, wheelMat),
      new THREE.Mesh(wheelGeo, wheelMat)
    ];
    wheels[0].position.set(0.7, 0.35, 0.65);
    wheels[1].position.set(-0.3, 0.35, 0.65);
    wheels[2].position.set(0.7, 0.35, -0.65);
    wheels[3].position.set(-0.3, 0.35, -0.65);
    wheels.forEach(w => trainGroup.add(w));

    // Sage and Ochre Carriages
    const carriageGeo = new THREE.BoxGeometry(1.1, 0.9, 2.0);
    const c1 = new THREE.Mesh(carriageGeo, new THREE.MeshStandardMaterial({ color: 0x5B664B }));
    c1.position.set(-2.2, 0.8, 0);
    trainGroup.add(c1);

    const c2 = new THREE.Mesh(carriageGeo, new THREE.MeshStandardMaterial({ color: 0xD97706 }));
    c2.position.set(-4.5, 0.8, 0);
    trainGroup.add(c2);

    // Scroll listener
    const handleScroll = () => {
      if (!isAutoPlay) {
        const scrollTop = window.scrollY;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const progress = Math.min(Math.max(scrollTop / Math.max(maxScroll, 1), 0), 1);
        targetScrollRef.current = progress;
      }
    };

    window.addEventListener('scroll', handleScroll);

    let clock = new THREE.Clock();
    let trainProgress = 0;

    const animate = () => {
      animFrameId.current = requestAnimationFrame(animate);

      if (isAutoPlay) {
        targetScrollRef.current += clock.getDelta() * 0.03;
        if (targetScrollRef.current > 1) targetScrollRef.current = 0;
      }

      scrollProgressRef.current += (targetScrollRef.current - scrollProgressRef.current) * 0.08;
      trainProgress = scrollProgressRef.current % 1;

      const pos = railwayCurve.getPointAt(trainProgress);
      const tangent = railwayCurve.getTangentAt(trainProgress);

      trainGroup.position.copy(pos);
      const lookAtPos = pos.clone().add(tangent);
      trainGroup.lookAt(lookAtPos);

      wheels.forEach(w => w.rotation.z += 0.12);

      const camOffset = new THREE.Vector3(-tangent.z * 10, 5, tangent.x * 10);
      const targetCamPos = pos.clone().add(camOffset);
      camera.position.lerp(targetCamPos, 0.08);
      camera.lookAt(pos.x, pos.y + 0.8, pos.z);

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current);
      if (renderer.domElement && renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
    };
  }, [isAutoPlay]);

  return (
    <section id="header" className="relative min-h-[92vh] flex flex-col justify-between bg-[#FAF6EE] overflow-hidden pt-24 pb-12 border-b border-[#E6E0D4]">
      
      {/* Top Navigation Bar */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[#5B664B] bg-white px-4 py-1.5 rounded-full border border-[#E6E0D4] shadow-2xs mb-3 font-medium">
            <Compass className="w-3.5 h-3.5 text-[#BE185D]" />
            <span>Artisanal Storybook Journey</span>
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#1A1816] tracking-tight font-normal">
            {projectData.title}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsAutoPlay(!isAutoPlay)}
            className="px-5 py-2.5 bg-white hover:bg-[#F0EBE1] border border-[#E6E0D4] rounded-full text-xs uppercase tracking-widest text-[#1A1816] flex items-center gap-2 shadow-xs cursor-pointer transition-colors"
          >
            {isAutoPlay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isAutoPlay ? 'Pause 3D' : 'Auto Play'}</span>
          </button>
        </div>
      </div>

      {/* 3D Canvas Showcase */}
      <div className="relative grow w-full h-[48vh] sm:h-[56vh] md:h-[62vh] my-4 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto">
        {webglSupported ? (
          <div ref={containerRef} className="absolute inset-x-4 sm:inset-x-6 md:inset-x-12 inset-y-0 w-auto h-full rounded-2xl overflow-hidden border border-[#E6E0D4] bg-[#F3EFE6] shadow-md cursor-grab active:cursor-grabbing" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-[#F0EBE1] text-[#6B655E] text-sm rounded-2xl">
            3D WebGL rendering is not available on this device.
          </div>
        )}

        {/* Floating Art Exhibition Subtitle Card */}
        <div className="absolute bottom-6 left-8 sm:left-10 md:left-20 max-w-sm sm:max-w-md bg-white/95 backdrop-blur-md p-5 sm:p-6 rounded-2xl border border-[#E6E0D4] shadow-xl pointer-events-none">
          <div className="flex items-center gap-2 text-[#BE185D] text-xs uppercase tracking-widest mb-2 font-medium">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Discovering the Overlooked</span>
          </div>
          <p className="font-serif text-base sm:text-lg text-[#1A1816] mb-2 italic">
            &ldquo;{projectData.subtitle}&rdquo;
          </p>
          <p className="text-xs text-[#6B655E] font-light leading-relaxed">
            {projectData.introduction}
          </p>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="relative z-10 pt-2 pb-4 text-center">
        <button
          onClick={onExplore}
          className="group inline-flex flex-col items-center gap-1.5 text-xs uppercase tracking-[0.25em] text-[#6B655E] hover:text-[#1A1816] transition-colors cursor-pointer"
        >
          <span>Scroll to Enter Exhibition</span>
          <ChevronDown className="w-4 h-4 animate-bounce text-[#BE185D]" />
        </button>
      </div>

    </section>
  );
}
