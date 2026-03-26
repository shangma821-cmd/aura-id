import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const BlackHole: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;
    camera.position.y = 1;
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(containerRef.current.clientWidth, 600);
    containerRef.current.appendChild(renderer.domElement);

    // Black Hole Core
    const coreGeometry = new THREE.SphereGeometry(0.75, 64, 64);
    const coreMaterial = new THREE.MeshBasicMaterial({ color: 0x000000 });
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    scene.add(core);

    // Accretion Disk (Glowing Ring)
    const diskGeometry = new THREE.RingGeometry(0.8, 4, 64, 8);
    // Rotate to be flat
    diskGeometry.rotateX(-Math.PI / 2);
    
    // Vertex Shader: creating a swirling effect
    const vertexShader = `
      varying vec2 vUv;
      varying vec3 vPos;
      void main() {
        vUv = uv;
        vPos = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `;

    // Fragment Shader: glow and motion
    const fragmentShader = `
      uniform float time;
      varying vec2 vUv;
      varying vec3 vPos;

      void main() {
        // Distance from center
        float dist = length(vPos.xz);
        
        // Create a swirling texture effect
        float angle = atan(vPos.z, vPos.x);
        float spiral = sin(angle * 8.0 + time * 4.0 - dist * 4.0);
        
        // Intensity fades out towards edge
        float intensity = (1.0 - smoothstep(0.8, 4.0, dist)) * 0.8;
        
        // Add spiral detail
        intensity += spiral * 0.2 * intensity;

        // Color gradient: Blue/White near core -> Orange/Red edge
        vec3 colorCore = vec3(0.6, 0.8, 1.0);
        vec3 colorEdge = vec3(1.0, 0.4, 0.1);
        
        vec3 finalColor = mix(colorCore, colorEdge, smoothstep(0.8, 3.5, dist));

        gl_FragColor = vec4(finalColor, intensity * 1.5); // Boost alpha
      }
    `;

    const diskMaterial = new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 }
      },
      vertexShader,
      fragmentShader,
      side: THREE.DoubleSide,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });

    const disk = new THREE.Mesh(diskGeometry, diskMaterial);
    scene.add(disk);

    // Particles / Starfield sucked in
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 800;
    const posArray = new Float32Array(particlesCount * 3);
    
    for(let i = 0; i < particlesCount * 3; i+=3) {
      // Spread particles around
      const r = 1.5 + Math.random() * 6;
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 1.5; 

      posArray[i] = r * Math.cos(theta);
      posArray[i+1] = y;
      posArray[i+2] = r * Math.sin(theta);
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    
    // Enhanced Particle Shader for light trails
    const particleVertexShader = `
      attribute float size;
      varying float vDist;
      void main() {
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vDist = length(position.xz);
        gl_PointSize = (10.0 / -mvPosition.z) * (1.0 + (5.0 - vDist)); // Larger near center
        gl_Position = projectionMatrix * mvPosition;
      }
    `;

    const particleFragmentShader = `
      varying float vDist;
      void main() {
        // Circular particle
        vec2 xy = gl_PointCoord.xy - vec2(0.5);
        float ll = length(xy);
        if(ll > 0.5) discard;

        // Color shift based on distance (Redshift/Blueshift idea)
        vec3 color = mix(vec3(1.0, 0.8, 0.4), vec3(0.4, 0.8, 1.0), smoothstep(0.8, 4.0, vDist));
        
        // Glow alpha
        float alpha = (1.0 - smoothstep(0.0, 0.5, ll)) * 0.8;
        gl_FragColor = vec4(color, alpha);
      }
    `;

    const particlesMaterial = new THREE.ShaderMaterial({
      vertexShader: particleVertexShader,
      fragmentShader: particleFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    
    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);


    // Gravitational Lensing (Simplified - refract background sphere)
    const glowGeometry = new THREE.SphereGeometry(0.8, 64, 64);
    const glowMaterial = new THREE.ShaderMaterial({
        uniforms: {
            c: { value: 0.5 },
            p: { value: 4.0 },
            glowColor: { value: new THREE.Color(0x66ccff) },
            viewVector: { value: camera.position }
        },
        vertexShader: `
            uniform vec3 viewVector;
            uniform float c;
            uniform float p;
            varying float intensity;
            void main() {
                vec3 vNormal = normalize(normalMatrix * normal);
                vec3 vNormel = normalize(normalMatrix * viewVector);
                intensity = pow(c - dot(vNormal, vNormel), p);
                gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
        `,
        fragmentShader: `
            uniform vec3 glowColor;
            varying float intensity;
            void main() {
                gl_FragColor = vec4(glowColor, intensity);
            }
        `,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        transparent: true
    });
    const glowSphere = new THREE.Mesh(glowGeometry, glowMaterial);
    scene.add(glowSphere);


    // Animation
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      // Rotate Disk (Reduced speed to ~15%)
      diskMaterial.uniforms.time.value = elapsedTime * 0.15; 
      disk.rotation.y = elapsedTime * 0.075;

      // Animate Particles (Spiral in with trails effect visual - reduced speed)
      const positions = particles.geometry.attributes.position.array as Float32Array;
      for(let i = 0; i < particlesCount; i++) {
         const i3 = i * 3;
         let x = positions[i3];
         let z = positions[i3+2];

         // Current radius
         let r = Math.sqrt(x*x + z*z);
         
         // Current angle
         let theta = Math.atan2(z, x);

         // Suck in faster (Reduced to ~15%)
         r -= 0.0045; 
         // Spin faster (Reduced to ~15%)
         theta += 0.012 / (r * 0.5);

         // Reset if too close
         if (r < 0.8) {
             r = 7 + Math.random() * 2;
         }

         positions[i3] = r * Math.cos(theta);
         positions[i3+2] = r * Math.sin(theta);
      }
      particles.geometry.attributes.position.needsUpdate = true;
      particles.rotation.y = elapsedTime * 0.03;

      // Camera float (Reduced to ~15%)
      camera.position.y = 1 + Math.sin(elapsedTime * 0.075) * 0.5;
      camera.lookAt(0, 0, 0);
      glowSphere.material.uniforms.viewVector.value = new THREE.Vector3().subVectors(camera.position, glowSphere.position);

      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };

    animate();

    // Handle Resize
    const handleResize = () => {
        if (!containerRef.current) return;
        const width = containerRef.current.clientWidth;
        renderer.setSize(width, 600);
        camera.aspect = width / 600;
        camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-[600px] overflow-hidden bg-black flex items-center justify-center">
        {/* Title overlay */}
        <div className="absolute top-10 text-center z-10 mix-blend-difference">
            <h3 className="text-white text-sm tracking-[0.5em] uppercase opacity-50 font-bold">Singularity</h3>
        </div>
        <div ref={containerRef} className="w-full h-full" />
        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#030305] to-transparent"></div>
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#030305] to-transparent"></div>
    </div>
  );
};

