import React, { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Edges, Line, Sphere, Html } from '@react-three/drei';
import * as THREE from 'three';
import { ShapeType, GeometryConfig } from '../types';
import { Eye, EyeOff } from 'lucide-react';

interface ShapeProps {
  config: GeometryConfig;
}

const Material: React.FC<{ config: GeometryConfig, overrideColor?: string, forceGlass?: boolean }> = ({ config, overrideColor, forceGlass }) => {
  const isGlass = config.glassMaterial || forceGlass;
  return (
    <>
      <meshPhysicalMaterial
        color={overrideColor || config.color}
        roughness={isGlass ? 0.1 : 0.5}
        metalness={isGlass ? 0.1 : 0.1}
        transmission={isGlass ? 0.6 : 0}
        thickness={isGlass ? 2 : 0}
        transparent={true}
        opacity={isGlass ? 0.5 : 1}
        side={THREE.DoubleSide}
        clearcoat={isGlass ? 1 : 0}
        clearcoatRoughness={0}
        ior={1.5}
        depthWrite={!isGlass} 
      />
      {config.showWireframe && <Edges color="white" threshold={15} opacity={0.3} transparent />}
    </>
  );
};

export const Tetrahedron: React.FC<ShapeProps & { size?: number, color?: string }> = ({ config, size = 2, color }) => (
  <mesh>
    <tetrahedronGeometry args={[size]} />
    <Material config={config} overrideColor={color} />
  </mesh>
);

export const Cube: React.FC<ShapeProps & { size?: number, color?: string }> = ({ config, size = 2.5, color }) => (
  <mesh>
    <boxGeometry args={[size, size, size]} />
    <Material config={config} overrideColor={color} />
  </mesh>
);

export const Octahedron: React.FC<ShapeProps & { size?: number, color?: string }> = ({ config, size = 2, color }) => (
  <mesh>
    <octahedronGeometry args={[size]} />
    <Material config={config} overrideColor={color} />
  </mesh>
);

export const Dodecahedron: React.FC<ShapeProps & { size?: number, color?: string }> = ({ config, size = 2, color }) => (
  <mesh>
    <dodecahedronGeometry args={[size]} />
    <Material config={config} overrideColor={color} />
  </mesh>
);

export const Icosahedron: React.FC<ShapeProps & { size?: number, color?: string }> = ({ config, size = 2, color }) => (
  <mesh>
    <icosahedronGeometry args={[size]} />
    <Material config={config} overrideColor={color} />
  </mesh>
);

export const Torus: React.FC<ShapeProps> = ({ config }) => (
  <mesh>
    <torusGeometry args={[1.5, 0.6, 32, 100]} />
    <Material config={config} />
  </mesh>
);

export const Merkaba: React.FC<ShapeProps> = ({ config }) => {
  return (
    <group>
      {/* Tetrahedron 1 (Spirit / Male) */}
      <mesh rotation={[0, 0, 0]}>
        <tetrahedronGeometry args={[2.5]} />
        <Material config={config} overrideColor={config.glassMaterial ? undefined : '#4299e1'} />
      </mesh>
      
      {/* Tetrahedron 2 (Earth / Female) - Rotated 90deg on X to interlock */}
      <mesh rotation={[Math.PI / 2, 0, 0]}> 
         <tetrahedronGeometry args={[2.5]} />
         <Material config={config} overrideColor={config.glassMaterial ? undefined : '#ecc94b'} />
      </mesh>
    </group>
  );
};

export const VesicaPiscis: React.FC<ShapeProps> = ({ config }) => {
  return (
    <group>
      <mesh position={[-1, 0, 0]}>
        <sphereGeometry args={[2, 64, 64]} />
        <meshPhysicalMaterial 
             color={config.color} 
             transparent 
             opacity={0.3} 
             transmission={0.6} 
             roughness={0}
             depthWrite={false}
             thickness={2}
             side={THREE.DoubleSide}
        />
        {config.showWireframe && <Edges color="white" />}
      </mesh>
      <mesh position={[1, 0, 0]}>
        <sphereGeometry args={[2, 64, 64]} />
        <meshPhysicalMaterial 
             color={config.color} 
             transparent 
             opacity={0.3} 
             transmission={0.6} 
             roughness={0}
             depthWrite={false}
             thickness={2}
             side={THREE.DoubleSide}
        />
        {config.showWireframe && <Edges color="white" />}
      </mesh>
    </group>
  );
};

export const PiSymbol: React.FC<ShapeProps> = ({ config }) => {
  return (
    <mesh>
      <sphereGeometry args={[2, 64, 64]} />
      <Material config={config} />
    </mesh>
  );
};

export const GoldenSpiral: React.FC<ShapeProps> = ({ config }) => {
  // Phyllotaxis (Sunflower Pattern) Visualization
  const count = 400;
  const items = useMemo(() => {
    const shapes = [];
    const goldenAngle = 137.5 * (Math.PI / 180);
    
    for(let i = 0; i < count; i++) {
        const r = 0.18 * Math.sqrt(i);
        const theta = i * goldenAngle;
        
        const x = r * Math.cos(theta);
        const z = r * Math.sin(theta);
        const y = -i * 0.005;
        const scale = 0.1 + (i * 0.0005);

        shapes.push(
            <mesh key={i} position={[x, y, z]} rotation={[0, -theta, 0]}>
                <sphereGeometry args={[scale, 16, 16]} />
                <meshStandardMaterial 
                    color={config.color}
                    emissive={config.color}
                    emissiveIntensity={0.2}
                    roughness={0.3}
                    metalness={0.8}
                />
            </mesh>
        );
    }
    return shapes;
  }, [config.color, count]);

  return (
    <group rotation={[Math.PI / 3, 0, 0]}>
       {items}
    </group>
  );
};

export const DnaHelix: React.FC<ShapeProps> = ({ config }) => {
    const strandCount = 40;
    const radius = 1;
    const height = 6;
    const turns = 2;
    
    const items = useMemo(() => {
        const shapes = [];
        for(let i=0; i <= strandCount; i++) {
            const t = i / strandCount;
            const angle = t * Math.PI * 2 * turns;
            const y = (t - 0.5) * height;
            
            const x1 = Math.cos(angle) * radius;
            const z1 = Math.sin(angle) * radius;
            
            const x2 = Math.cos(angle + Math.PI) * radius;
            const z2 = Math.sin(angle + Math.PI) * radius;
            
            shapes.push(
                <mesh key={`s1-${i}`} position={[x1, y, z1]}>
                    <sphereGeometry args={[0.15, 16, 16]} />
                    <Material config={config} />
                </mesh>
            );
            shapes.push(
                <mesh key={`s2-${i}`} position={[x2, y, z2]}>
                    <sphereGeometry args={[0.15, 16, 16]} />
                     <meshPhysicalMaterial 
                        color={config.glassMaterial ? config.color : '#e53e3e'} 
                        roughness={0.2}
                        metalness={0.1}
                        transmission={config.glassMaterial ? 0.8 : 0}
                        transparent
                        opacity={0.9}
                     />
                </mesh>
            );
            
            const midX = (x1 + x2) / 2;
            const midZ = (z1 + z2) / 2;
            const dist = Math.sqrt(Math.pow(x2-x1, 2) + Math.pow(z2-z1, 2));
            
            shapes.push(
                <mesh key={`rung-${i}`} position={[midX, y, midZ]} rotation={[0, -angle, 0]}>
                    <cylinderGeometry args={[0.05, 0.05, dist, 8]} rotation={[0,0,Math.PI/2]} />
                    <meshStandardMaterial color="#cbd5e0" />
                </mesh>
            );
        }
        return shapes;
    }, [config, height, radius, strandCount, turns]);

    return (
        <group>
            {items}
        </group>
    );
};

export const FlowerOfLife: React.FC<ShapeProps> = ({ config }) => {
  // 3D Flower of Life using Intersecting Spheres
  // Standard pattern involves 19 circles/spheres.
  // The radius of intersection for the pattern is 'r'.
  
  const spheres = useMemo(() => {
    const radius = 1.0; 
    const points = [];
    
    // Center
    points.push([0, 0, 0]);
    
    // Ring 1 (6 spheres)
    for (let i = 0; i < 6; i++) {
      const angle = (i * 60) * (Math.PI / 180);
      points.push([Math.cos(angle) * radius, Math.sin(angle) * radius, 0]);
    }
    
    // Ring 2 (12 spheres)
    for (let i = 0; i < 6; i++) {
        const angle = (i * 60) * (Math.PI / 180);
        // Points on the axes (2r distance)
        points.push([Math.cos(angle) * radius * 2, Math.sin(angle) * radius * 2, 0]);
        
        // Midpoints between axes for the second ring (coordinates derived from hexagonal grid)
        const nextAngle = ((i + 1) * 60) * (Math.PI / 180);
        const x = Math.cos(angle) * radius + Math.cos(nextAngle) * radius;
        const y = Math.sin(angle) * radius + Math.sin(nextAngle) * radius;
        points.push([x, y, 0]);
    }

    return points.map((pos, idx) => (
      <mesh key={idx} position={[pos[0], pos[1], pos[2]]}>
        <sphereGeometry args={[radius, 32, 32]} />
        <meshPhysicalMaterial
            color={config.color}
            roughness={0.1}
            metalness={0.1}
            transmission={0.65} // High transmission for that overlapping "bubble" look
            thickness={1.5}
            transparent={true}
            opacity={0.6}
            side={THREE.DoubleSide}
            ior={1.4}
            depthWrite={false} // Disable depth write to avoid z-fighting on overlaps
        />
        {config.showWireframe && <Edges color="white" threshold={20} opacity={0.15} transparent />}
      </mesh>
    ));
  }, [config]);

  return <group>{spheres}</group>;
};

export const PlatonicNest: React.FC<ShapeProps> = ({ config }) => {
  // Order: Ether (Dodecahedron) > Fire (Tetrahedron) > Water (Icosahedron) > Air (Octahedron) > Earth (Cube)
  
  const [visible, setVisible] = useState({
    ether: true,
    fire: true,
    water: true,
    air: true,
    earth: true
  });

  const toggle = (key: keyof typeof visible) => {
    setVisible(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <group>
        {/* In-Scene Controls */}
        <Html position={[3.5, 2, 0]} className="pointer-events-auto" zIndexRange={[100, 0]}>
            <div className="bg-white/90 backdrop-blur-md p-3 rounded-xl shadow-xl border border-gray-200 w-40 flex flex-col gap-2">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1 border-b pb-1">Layers</h3>
                
                <button 
                    onClick={() => toggle('ether')}
                    className={`flex items-center justify-between text-xs font-medium p-1.5 rounded transition-colors ${visible.ether ? 'text-purple-600 bg-purple-50' : 'text-gray-400 hover:bg-gray-50'}`}
                >
                    <span>Ether (Dodec)</span>
                    {visible.ether ? <Eye size={14} /> : <EyeOff size={14} />}
                </button>
                
                <button 
                    onClick={() => toggle('fire')}
                    className={`flex items-center justify-between text-xs font-medium p-1.5 rounded transition-colors ${visible.fire ? 'text-red-600 bg-red-50' : 'text-gray-400 hover:bg-gray-50'}`}
                >
                    <span>Fire (Tetra)</span>
                    {visible.fire ? <Eye size={14} /> : <EyeOff size={14} />}
                </button>

                 <button 
                    onClick={() => toggle('water')}
                    className={`flex items-center justify-between text-xs font-medium p-1.5 rounded transition-colors ${visible.water ? 'text-blue-600 bg-blue-50' : 'text-gray-400 hover:bg-gray-50'}`}
                >
                    <span>Water (Icosa)</span>
                    {visible.water ? <Eye size={14} /> : <EyeOff size={14} />}
                </button>

                 <button 
                    onClick={() => toggle('air')}
                    className={`flex items-center justify-between text-xs font-medium p-1.5 rounded transition-colors ${visible.air ? 'text-yellow-600 bg-yellow-50' : 'text-gray-400 hover:bg-gray-50'}`}
                >
                    <span>Air (Octa)</span>
                    {visible.air ? <Eye size={14} /> : <EyeOff size={14} />}
                </button>

                <button 
                    onClick={() => toggle('earth')}
                    className={`flex items-center justify-between text-xs font-medium p-1.5 rounded transition-colors ${visible.earth ? 'text-green-600 bg-green-50' : 'text-gray-400 hover:bg-gray-50'}`}
                >
                    <span>Earth (Cube)</span>
                    {visible.earth ? <Eye size={14} /> : <EyeOff size={14} />}
                </button>
            </div>
        </Html>

      {/* Ether - Dodecahedron - Purple */}
      {visible.ether && (
        <group>
            <Dodecahedron config={config} size={4.5} color="#805ad5" />
        </group>
      )}

      {/* Fire - Tetrahedron - Red */}
      {visible.fire && (
        <group>
            <Tetrahedron config={config} size={3.8} color="#e53e3e" />
        </group>
      )}

      {/* Water - Icosahedron - Blue */}
      {visible.water && (
        <group>
            <Icosahedron config={config} size={3.0} color="#3182ce" />
        </group>
      )}

      {/* Air - Octahedron - Yellow */}
      {visible.air && (
        <group>
            <Octahedron config={config} size={2.2} color="#d69e2e" />
        </group>
      )}

      {/* Earth - Cube - Green */}
      {visible.earth && (
        <group>
            <Cube config={config} size={1.4} color="#38a169" />
        </group>
      )}
    </group>
  );
};

export const ModelContainer: React.FC<{ shape: ShapeType; config: GeometryConfig }> = ({ shape, config }) => {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      if (config.autoRotate) {
        meshRef.current.rotation.y += delta * 0.2;
        if (shape !== ShapeType.DNA_HELIX && shape !== ShapeType.GOLDEN_RATIO && shape !== ShapeType.FLOWER_OF_LIFE) {
            meshRef.current.rotation.x += delta * 0.05;
        }
        if (shape === ShapeType.GOLDEN_RATIO) {
             meshRef.current.rotation.z += delta * 0.05;
        }
      }
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  const getShape = () => {
    switch (shape) {
      case ShapeType.TETRAHEDRON: return <Tetrahedron config={config} />;
      case ShapeType.CUBE: return <Cube config={config} />;
      case ShapeType.OCTAHEDRON: return <Octahedron config={config} />;
      case ShapeType.DODECAHEDRON: return <Dodecahedron config={config} />;
      case ShapeType.ICOSAHEDRON: return <Icosahedron config={config} />;
      case ShapeType.MERKABA: return <Merkaba config={config} />;
      case ShapeType.VESICA_PISCIS: return <VesicaPiscis config={config} />;
      case ShapeType.TORUS: return <Torus config={config} />;
      case ShapeType.PI: return <PiSymbol config={config} />;
      case ShapeType.GOLDEN_RATIO: return <GoldenSpiral config={config} />;
      case ShapeType.DNA_HELIX: return <DnaHelix config={config} />;
      case ShapeType.FLOWER_OF_LIFE: return <FlowerOfLife config={config} />;
      case ShapeType.PLATONIC_NEST: return <PlatonicNest config={config} />;
      default: return <Cube config={config} />;
    }
  };

  return (
    <group ref={meshRef}>
      {getShape()}
    </group>
  );
};