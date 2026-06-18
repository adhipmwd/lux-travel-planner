import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useRef, useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { OrbitControls } from '@react-three/drei';
import { useStore } from '../store/useStore';
import { animated } from '@react-spring/three';

/**
 * Simple custom shader for night city emission + atmosphere
 * This is a simplified but high-performance shader producing a cinematic result.
 */

function EarthMesh({ targetCoords }: { targetCoords: { lat: number; lon: number } | null }) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const { camera } = useThree();
  const rot = useRef({ x: 0 });

  // Pre-generate a noise texture for city lights to simulate emission clusters
  const cityNoise = useMemo(() => {
    const size = 512;
    const data = new Uint8Array(size * size * 3);
    for (let i = 0; i < size * size; i++) {
      const v = Math.random() > 0.985 ? 255 : Math.floor(Math.random() * 40);
      data[i * 3] = v;
      data[i * 3 + 1] = v;
      data[i * 3 + 2] = v;
    }
    const tex = new THREE.DataTexture(data, size, size, THREE.RGBFormat);
    tex.needsUpdate = true;
    return tex;
  }, []);

  // ShaderMaterial
  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
        cityTexture: { value: cityNoise },
        globeColor: { value: new THREE.Color('#07172b') },
        nightColor: { value: new THREE.Color('#001b2e') },
        emissiveColor: { value: new THREE.Color('#00ffe0') },
        rimColor: { value: new THREE.Color('#00bcd4') }
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vPosition;
        void main() {
          vNormal = normal;
          vPosition = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D cityTexture;
        uniform vec3 globeColor;
        uniform vec3 nightColor;
        uniform vec3 emissiveColor;
        varying vec3 vNormal;
        varying vec3 vPosition;
        void main(){
          vec3 n = normalize(vNormal);
          float dayFactor = dot(n, normalize(vec3(0.4,0.5,0.2)));
          vec3 color = mix(nightColor, globeColor, smoothstep(0.0, 0.6, dayFactor));

          // City lights: sample noise by spherical coordinates
          vec2 uv = vec2(atan(vPosition.z, vPosition.x)/(6.28318)+0.5, asin(vPosition.y/length(vPosition))/3.1415+0.5);
          vec3 city = texture2D(cityTexture, uv * 1.2).rgb;
          float nightMask = smoothstep(0.0, 0.45, 1.0 - dayFactor);
          vec3 emissive = emissiveColor * city.r * nightMask * 1.8;

          // Rim atmospheric glow
          float rim = pow(1.0 - max(0.0, dot(n, normalize(vec3(0.0, 0.5, 1.0)))), 3.0);
          vec3 rimColor = vec3(0.0,0.06,0.12) * rim;

          gl_FragColor = vec4(color + emissive + rimColor, 1.0);
        }
      `
    });
  }, [cityNoise]);

  useFrame((state, dt) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y += dt * 0.02; // soft spin
    material.uniforms.time.value += dt;
  });

  // Animate camera to target coords when provided
  useEffect(() => {
    if (!targetCoords) return;
    // Convert lat/lon to spherical coords and move camera
    const { lat, lon } = targetCoords;
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lon + 180) * (Math.PI / 180);
    const x = 6 * Math.sin(phi) * Math.cos(theta);
    const y = 6 * Math.cos(phi);
    const z = 6 * Math.sin(phi) * Math.sin(theta);

    // Smooth animate camera position
    new THREE.Vector3().copy(camera.position);
    const from = camera.position.clone();
    const to = new THREE.Vector3(x, y, z);
    const start = performance.now();
    const dur = 900;
    function animate() {
      const now = performance.now();
      const t = Math.min(1, (now - start) / dur);
      camera.position.lerpVectors(from, to, t);
      camera.lookAt(0, 0, 0);
      if (t < 1) requestAnimationFrame(animate);
    }
    animate();
  }, [targetCoords, camera]);

  return (
    <mesh ref={meshRef} material={material}>
      <sphereGeometry args={[3.0, 64, 64]} />
    </mesh>
  );
}

export default function GlobeCanvas() {
  const target = useStore((s) => s.teleportTarget);
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 35 }}>
      <ambientLight intensity={0.3} />
      <directionalLight position={[10, 10, 10]} intensity={0.3} />
      <EarthMesh targetCoords={target} />
      <OrbitControls enablePan={false} enableZoom={false} enableRotate={true} rotateSpeed={0.3} />
    </Canvas>
  );
}
