import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SAMPLE_IMAGES = [
  'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop', // Abstract Fluid
  'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=600&auto=format&fit=crop', // Cyberpunk City
  'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=600&auto=format&fit=crop', // Tech Chip
  'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=600&auto=format&fit=crop', // Matrix Code
  'https://images.unsplash.com/photo-1535378437327-b7149b379c2e?q=80&w=600&auto=format&fit=crop', // AI Face
  'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=600&auto=format&fit=crop', // AI Brain
  'https://images.unsplash.com/photo-1531297461136-82lw9z1w9g1?q=80&w=600&auto=format&fit=crop', // Workspace
  'https://images.unsplash.com/photo-1614728263952-84ea256f9679?q=80&w=600&auto=format&fit=crop', // Space
  'https://images.unsplash.com/photo-1614332287897-cdc485fa562d?q=80&w=600&auto=format&fit=crop', // Geometry
];

export const ShowcaseTunnel: React.FC = () => {
  const triggerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!canvasRef.current || !triggerRef.current) return;

    // Clean any existing canvas
    while (canvasRef.current.firstChild) {
        canvasRef.current.removeChild(canvasRef.current.firstChild);
    }

    // --- 1. SETUP SCENE ---
    const scene = new THREE.Scene();
    const fogColor = 0x000000;
    scene.background = new THREE.Color(fogColor);
    // Increase fog density slightly for a moody fade-out
    scene.fog = new THREE.FogExp2(fogColor, 0.025); 

    const camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 0, 5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    canvasRef.current.appendChild(renderer.domElement);

    // --- 2. GENERATE TUNNEL CONTENT (HELIX PATTERN) ---
    const textureLoader = new THREE.TextureLoader();
    const geometry = new THREE.PlaneGeometry(16/3, 9/3); // Aspect ratio preserved, scale tweaked
    const galleryGroup = new THREE.Group();
    scene.add(galleryGroup);

    // Configuration for the helix
    const numImages = 40;        // More images for "Infinite" feel
    const radius = 5.5;          // Distance from center
    const zStep = 6;             // Distance between images along Z
    const angleStep = 0.7;       // Rotation angle per image (radians)

    const loadedTextures: THREE.Texture[] = [];
    
    // Preload textures roughly or just let them load async
    // We will reuse materials to avoid creating 40 separate textures if possible, 
    // but here we cycle through the sample list.
    
    for (let i = 0; i < numImages; i++) {
        const url = SAMPLE_IMAGES[i % SAMPLE_IMAGES.length];
        const texture = textureLoader.load(url);
        loadedTextures.push(texture);

        const material = new THREE.MeshBasicMaterial({ 
            map: texture,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.85
        });
        
        const mesh = new THREE.Mesh(geometry, material);
        
        // Calculate Helix Position
        const theta = i * angleStep;
        const x = radius * Math.cos(theta);
        const y = radius * Math.sin(theta);
        const z = -i * zStep;

        mesh.position.set(x, y, z);

        // Orientation: Look at the center-ish path, but slightly offset for style
        // We want them to face the camera as it passes by
        mesh.lookAt(0, 0, z + 10); 
        
        // Add slight random tilt for organic feel
        mesh.rotation.z += (Math.random() - 0.5) * 0.2;

        galleryGroup.add(mesh);
    }

    // --- 3. HYPERSPACE PARTICLES ---
    const particlesGeo = new THREE.BufferGeometry();
    const particleCount = 3000;
    const posArray = new Float32Array(particleCount * 3);
    const tunnelLength = numImages * zStep;
    
    for(let i = 0; i < particleCount * 3; i+=3) {
        // Fill the entire tunnel length with particles
        posArray[i] = (Math.random() - 0.5) * 30;   
        posArray[i+1] = (Math.random() - 0.5) * 30; 
        posArray[i+2] = 10 - Math.random() * (tunnelLength + 50); // Start slightly behind camera, go deep
    }
    
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particlesMat = new THREE.PointsMaterial({
        size: 0.08,
        color: 0x4ade80, // Matrix green/blue mix
        transparent: true,
        opacity: 0.4,
        blending: THREE.AdditiveBlending
    });
    const particleSystem = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particleSystem);

    // --- 4. ANIMATION LOOP ---
    let animationFrameId: number;
    const animate = () => {
        animationFrameId = requestAnimationFrame(animate);
        // Subtle rotation of the entire gallery for disorientation/space feel
        galleryGroup.rotation.z += 0.0005;
        particleSystem.rotation.z -= 0.0002;
        
        renderer.render(scene, camera);
    };
    animate();

    // --- 5. SCROLL FLIGHT ---
    const flightPathLength = tunnelLength - 10; // Stop just before the end

    const st = ScrollTrigger.create({
        trigger: triggerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.5, // Increased scrub for weightier feel
        pin: canvasRef.current,
        onUpdate: (self) => {
            // 1. Move Forward
            const targetZ = 5 - (self.progress * flightPathLength);
            camera.position.z = targetZ;

            // 2. Bank/Roll the camera (corkscrew effect)
            // As we move forward, rotate camera on Z axis to match the helix flow slightly
            camera.rotation.z = -self.progress * Math.PI * 2; 
        }
    });

    // --- 6. RESIZE & CLEANUP ---
    const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
        cancelAnimationFrame(animationFrameId);
        window.removeEventListener('resize', handleResize);
        st.kill();
        
        // Robust Cleanup
        if (renderer) {
            renderer.dispose();
            renderer.forceContextLoss();
            if (canvasRef.current && renderer.domElement && canvasRef.current.contains(renderer.domElement)) {
                canvasRef.current.removeChild(renderer.domElement);
            }
        }

        // Texture Cleanup
        loadedTextures.forEach(t => t.dispose());
        
        // Scene Cleanup
        scene.traverse((obj) => {
            if (obj instanceof THREE.Mesh) {
                obj.geometry.dispose();
                if (obj.material instanceof THREE.Material) {
                    obj.material.dispose();
                } else if (Array.isArray(obj.material)) {
                    obj.material.forEach((m: THREE.Material) => m.dispose());
                }
            }
        });
        scene.clear();
    };
  }, []);

  return (
    <div ref={triggerRef} className="relative h-[500vh] w-full bg-black">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
            <div ref={canvasRef} className="absolute inset-0 z-0" />
            
            {/* Overlay UI */}
            <div className="absolute top-10 left-10 z-10 mix-blend-difference text-white">
                <div className="text-xs font-bold border border-white/30 px-2 py-1 inline-block mb-2 rounded">PROJECT ARCHIVE</div>
                <div className="text-4xl font-bold tracking-tighter">CLASSROOM <br/> HIGHLIGHTS</div>
            </div>

            <div className="absolute bottom-10 right-10 z-10 text-right mix-blend-difference text-white">
                <div className="text-[10px] font-mono opacity-50">Z-AXIS POSITION</div>
                <div className="text-2xl font-mono">FLY_MODE: ON</div>
            </div>
            
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black via-transparent to-transparent opacity-20"></div>
        </div>
    </div>
  );
};