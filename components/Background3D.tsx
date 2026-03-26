import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type ShapeType = 'sphere' | 'cube' | 'mobius' | 'lorenz' | 'menger' | 'spiral' | 'heart' | 'penrose' | 'stars';

const SHAPES: { label: string, value: ShapeType }[] = [
  { label: 'Cosmic Sphere', value: 'sphere' },
  { label: 'Quantum Cube', value: 'cube' },
  { label: 'Mobius Strip', value: 'mobius' },
  { label: 'Lorenz Attractor', value: 'lorenz' },
  { label: 'Menger Sponge', value: 'menger' },
  { label: 'Galaxy Spiral', value: 'spiral' },
  { label: 'Descartes Heart', value: 'heart' },
  { label: 'Penrose Triangle', value: 'penrose' },
];

// --- Math Helpers for Shapes ---
function getShapePositions(type: ShapeType, count: number): Float32Array {
  const positions = new Float32Array(count * 3);
  
  for (let i = 0; i < count; i++) {
    let x = 0, y = 0, z = 0;
    const i3 = i * 3;
    const t = i / count; // Normalized index 0..1

    switch (type) {
      case 'stars': {
        const range = 2000;
        x = (Math.random() - 0.5) * range * 2;
        y = (Math.random() - 0.5) * range * 2;
        // Keep stars generally in front of camera (z < 0) to avoid large particles on face
        // Camera at z=0 or 1000, so let's put stars from -2000 to 0
        z = (Math.random()) * -2500; 
        
        // Avoid camera path tunnel if needed, but for "stars" we want full field
        // Just ensure no star is TOO close to z=0
        if (z > -100) z -= 1000;
        break;
      }
      case 'sphere': {
        const r = 800 * Math.cbrt(Math.random());
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        x = r * Math.sin(phi) * Math.cos(theta);
        y = r * Math.sin(phi) * Math.sin(theta);
        z = r * Math.cos(phi);
        break;
      }
      case 'cube': {
        const size = 1000;
        x = (Math.random() - 0.5) * size;
        y = (Math.random() - 0.5) * size;
        z = (Math.random() - 0.5) * size;
        break;
      }
      case 'mobius': {
        // u in [0, 2PI], v in [-1, 1]
        const u = t * Math.PI * 2 * 4; // Loop multiple times to fill
        const v = (Math.random() - 0.5) * 2;
        const R = 400;
        x = R * (1 + v/2 * Math.cos(u/2)) * Math.cos(u);
        y = R * (1 + v/2 * Math.cos(u/2)) * Math.sin(u);
        z = R * (v/2 * Math.sin(u/2));
        break;
      }
      case 'lorenz': {
        // Integrate Lorenz
        // Just scatter along the path
        let dt = 0.01;
        let lx = 0.1, ly = 0, lz = 0;
        const sigma = 10, rho = 28, beta = 8/3;
        // Jump ahead random amount to distribute points
        const steps = Math.floor(Math.random() * 10000);
        for(let s=0; s<steps; s++) {
            let dx = sigma * (ly - lx) * dt;
            let dy = (lx * (rho - lz) - ly) * dt;
            let dz = (lx * ly - beta * lz) * dt;
            lx += dx; ly += dy; lz += dz;
        }
        const scale = 15;
        x = lx * scale;
        y = ly * scale;
        z = (lz - 25) * scale; // Center it vertically
        break;
      }
      case 'menger': {
        // Probabilistic approximation or just a fractal box
        // Let's do a simple Sierpinski tetrahedron/sponge approximation
        let size = 800;
        x = (Math.random() - 0.5) * size;
        y = (Math.random() - 0.5) * size;
        z = (Math.random() - 0.5) * size;
        // This is hard to do perfectly with random points without recursion logic
        // Fallback: Scattered clusters
        if (Math.random() > 0.5) x += (Math.random() > 0.5 ? 400 : -400);
        if (Math.random() > 0.5) y += (Math.random() > 0.5 ? 400 : -400);
        if (Math.random() > 0.5) z += (Math.random() > 0.5 ? 400 : -400);
        break;
      }
      case 'spiral': {
        const angle = t * Math.PI * 2 * 5; // 5 turns
        const r = t * 600;
        // Galaxy arms
        const armOffset = (i % 3) * (Math.PI * 2 / 3);
        const randomOffset = (Math.random() - 0.5) * 100;
        x = (r + randomOffset) * Math.cos(angle + armOffset);
        y = (Math.random() - 0.5) * 100; // Flat disk
        z = (r + randomOffset) * Math.sin(angle + armOffset);
        break;
      }
      case 'heart': {
         // Heart curve rotated or 3D heart
         // (x^2 + 9/4y^2 + z^2 - 1)^3 - x^2z^3 - 9/80y^2z^3 = 0 is complex
         // Simple 2D extruded
         const phi = Math.random() * Math.PI * 2;
         // Cardioid polar: r = 1 - sin(theta)
         const theta = t * Math.PI * 2;
         const r = 300 * (1 - Math.sin(theta));
         x = r * Math.cos(theta);
         y = r * Math.sin(theta);
         z = (Math.random() - 0.5) * 200; // thickness
         
         // Rotate to face camera upright
         const tempY = y;
         y = z;
         z = tempY;
         break;
      }
      case 'penrose': {
        // 3 segments in 3D that look like a triangle from one angle
        const len = 800;
        const section = i % 3;
        const partT = Math.random();
        if (section === 0) {
             // Bottom
             x = (partT - 0.5) * len;
             y = -len/4;
             z = 0;
        } else if (section === 1) {
             // Right diagonal (in screen space projected)
             // In 3D, we can make them disjoint but align from Z
             x = len/2;
             y = -len/4 + partT * len * 0.866; // sin(60)
             z = partT * len * 0.5; // depth change
        } else {
             // Left diagonal
             x = len/2 - partT * len * 0.5;
             y = len/2 * 0.866 - len/4 - partT * len * 0.866;
             z = len/2 - partT * len * 0.5; // Connect back roughly
        }
        // Just a rough approximation of structure
        break;
      }
    }
    
    positions[i3] = x;
    positions[i3 + 1] = y;
    positions[i3 + 2] = z;
  }
  return positions;
}

export const Background3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeShape, setActiveShape] = useState<ShapeType>('sphere');
  const [isShapeMode, setIsShapeMode] = useState(false);

  // Refs for loop access
  const isShapeModeRef = useRef(false);
  const activeShapeRef = useRef<ShapeType>('sphere');
  const targetPositionsRef = useRef<Float32Array | null>(null);
  // Store "stars" positions permanently so we don't re-generate them randomly every frame
  const starPositionsRef = useRef<Float32Array | null>(null);
  
  const autoSwitchTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-switch shapes when in shape mode
  useEffect(() => {
    if (isShapeMode) {
        if (autoSwitchTimerRef.current) clearInterval(autoSwitchTimerRef.current);
        autoSwitchTimerRef.current = setInterval(() => {
            setActiveShape(prev => {
                const currentIndex = SHAPES.findIndex(s => s.value === prev);
                const nextIndex = (currentIndex + 1) % SHAPES.length;
                return SHAPES[nextIndex].value;
            });
        }, 5000); // Switch every 5 seconds
    } else {
        if (autoSwitchTimerRef.current) clearInterval(autoSwitchTimerRef.current);
    }
    return () => {
        if (autoSwitchTimerRef.current) clearInterval(autoSwitchTimerRef.current);
    }
  }, [isShapeMode]);

  useEffect(() => {
    isShapeModeRef.current = isShapeMode;
  }, [isShapeMode]);

  useEffect(() => {
    activeShapeRef.current = activeShape;
    // Only regen targets if in shape mode, otherwise we rely on logic to switch target
    // We'll handle target update in the animate loop for smoothness
  }, [activeShape]);

  useEffect(() => {
    if (!containerRef.current) return;
    // Clean existing
    while (containerRef.current.firstChild) {
      containerRef.current.removeChild(containerRef.current.firstChild);
    }

    // Scene
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 5000); // Far clip increased
    camera.position.z = 1000;

    const renderer = new THREE.WebGLRenderer({ 
      alpha: true, 
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);

    // Starfield
    const starCount = 4000;
    const starGeo = new THREE.BufferGeometry();
    const currentPos = new Float32Array(starCount * 3);
    
    // Init Positions (Start with 'stars' distribution)
    const initialStars = getShapePositions('stars', starCount);
    starPositionsRef.current = initialStars; // Save for reuse
    targetPositionsRef.current = initialStars; // Start target is stars
    
    // Copy to current
    for(let i=0; i<starCount*3; i++) {
        currentPos[i] = initialStars[i];
    }
    
    starGeo.setAttribute('position', new THREE.BufferAttribute(currentPos, 3));
    
    // Colors
    const colors = new Float32Array(starCount * 3);
    for(let i=0; i<starCount*3; i++) colors[i] = 1;
    starGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const starMat = new THREE.PointsMaterial({
        size: 2, 
        vertexColors: true,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true
    });
    const starMesh = new THREE.Points(starGeo, starMat);
    scene.add(starMesh);

    // Tunnel
    const tunnelGroup = new THREE.Group();
    const geometry = new THREE.TorusGeometry(10, 3, 16, 100);
    const material = new THREE.MeshBasicMaterial({ color: 0x3b82f6, wireframe: true, transparent: true, opacity: 0.05 });
    const rings: THREE.Mesh[] = [];
    for (let i = 0; i < 30; i++) {
        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.z = -i * 50;
        mesh.rotation.z = Math.random() * Math.PI;
        const scale = 1 + Math.random() * 2;
        mesh.scale.set(scale, scale, scale);
        tunnelGroup.add(mesh);
        rings.push(mesh);
    }
    scene.add(tunnelGroup);

    const light = new THREE.PointLight(0x3b82f6, 2, 1000);
    scene.add(light);

    // Cache shape targets to avoid re-calc
    const shapeCache: Record<string, Float32Array> = {};

    // Animation Loop
    let animationFrameId: number;
    let time = 0;
    let currentShape: ShapeType = 'stars'; // Track logical current shape

    const animate = () => {
        animationFrameId = requestAnimationFrame(animate);
        time += 0.01;

        const scrollY = window.scrollY;
        const shouldBeShapeMode = scrollY > 600;
        
        if (shouldBeShapeMode !== isShapeModeRef.current) {
            setIsShapeMode(shouldBeShapeMode);
        }

        // Logic for Target Selection
        let targetShapeType: ShapeType = shouldBeShapeMode ? activeShapeRef.current : 'stars';
        
        // Optimization: Only regen if shape type changed or cache empty
        if (currentShape !== targetShapeType) {
             currentShape = targetShapeType;
             if (targetShapeType === 'stars') {
                 // Reuse stable stars to avoid flickering
                 targetPositionsRef.current = starPositionsRef.current;
             } else {
                 if (!shapeCache[targetShapeType]) {
                     shapeCache[targetShapeType] = getShapePositions(targetShapeType, starCount);
                 }
                 targetPositionsRef.current = shapeCache[targetShapeType];
             }
        }

        const positions = starMesh.geometry.attributes.position.array as Float32Array;
        const colors = starMesh.geometry.attributes.color.array as Float32Array;

        // Common Update: Lerp particles to target
        const targets = targetPositionsRef.current;
        if (targets) {
             for(let i=0; i<starCount; i++) {
                const i3 = i*3;
                let tx = targets[i3];
                let ty = targets[i3+1];
                let tz = targets[i3+2];

                // Add floating/breathing effect to all shapes including stars
                // Random phase for each particle to make it organic
                const floatSpeed = 0.5;
                const floatAmp = 20; // Amplitude of float
                const phase = i * 0.1;
                
                tx += Math.sin(time * floatSpeed + phase) * floatAmp;
                ty += Math.cos(time * floatSpeed * 0.8 + phase) * floatAmp;
                tz += Math.sin(time * floatSpeed * 0.5 + phase) * floatAmp;

                // Audio logic removed, just reset/maintain default colors
                colors[i3] += (1 - colors[i3]) * 0.1;
                colors[i3+1] += (1 - colors[i3+1]) * 0.1;
                colors[i3+2] += (1 - colors[i3+2]) * 0.1;

                // Lerp
                // Use a faster lerp factor for transitions
                positions[i3] += (tx - positions[i3]) * 0.03;
                positions[i3+1] += (ty - positions[i3+1]) * 0.03;
                positions[i3+2] += (tz - positions[i3+2]) * 0.03;
             }
        }

        // Camera & Group Logic
        if (!shouldBeShapeMode) {
            // --- FLY MODE (HERO) ---
            // Show Tunnel, move camera slightly for parallax
            tunnelGroup.visible = true;
            // Make tunnel fade out based on scroll? Or keep it
            tunnelGroup.rotation.z = scrollY * 0.0005;
            
            // Tunnel Ring Logic (Keep original infinite loop for tunnel only)
            const camZ = -scrollY * 0.5; 
            camera.position.z += (camZ - camera.position.z) * 0.05;
            camera.position.x += (0 - camera.position.x) * 0.05;
            camera.position.y += (0 - camera.position.y) * 0.05;
            camera.lookAt(0, 0, camZ - 1000);
            
            rings.forEach((ring) => {
                 // Recycle rings
                 let ringZ = ring.position.z;
                 // Relative to camera
                 if (ringZ > camZ + 100) ring.position.z -= 1500;
                 if (ringZ < camZ - 1400) ring.position.z += 1500;
            });

            // Slow rotation for the whole sky
            starMesh.rotation.y += (time * 0.02 - starMesh.rotation.y) * 0.05;
            starMesh.rotation.z += (time * 0.01 - starMesh.rotation.z) * 0.05;

        } else {
            // --- SHAPE MODE ---
            tunnelGroup.visible = false;
            
            // Camera Orbit
            const camRadius = 1200;
            const camX = Math.sin(time * 0.2) * camRadius;
            const camZ = Math.cos(time * 0.2) * camRadius;
            
            camera.position.x += (camX - camera.position.x) * 0.05;
            camera.position.z += (camZ - camera.position.z) * 0.05;
            camera.position.y += (0 - camera.position.y) * 0.05;
            camera.lookAt(0, 0, 0);
            
            starMesh.rotation.y = time * 0.1;
            starMesh.rotation.z = time * 0.05;
        }

        starMesh.geometry.attributes.position.needsUpdate = true;
        starMesh.geometry.attributes.color.needsUpdate = true;
        renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
        cancelAnimationFrame(animationFrameId);
        window.removeEventListener('resize', handleResize);
        if (renderer) {
            renderer.dispose();
            if (containerRef.current && renderer.domElement) {
                containerRef.current.removeChild(renderer.domElement);
            }
        }
        scene.traverse((object) => {
             // @ts-ignore
            if (object.geometry) object.geometry.dispose();
             // @ts-ignore
            if (object.material) object.material.dispose();
        });
        
        // No audio context to close
    };
  }, []); 

  return (
    <>
    <div 
      id="webgl-container" 
      ref={containerRef} 
      className="fixed top-0 left-0 w-full h-screen z-0 pointer-events-none"
    />
    </>
  );
};
