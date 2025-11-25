import React, { useState, useEffect, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, Stars } from '@react-three/drei';
import { HashRouter } from 'react-router-dom';
import { 
  Box, 
  Triangle, 
  Hexagon, 
  Circle, 
  Aperture, 
  Menu,
  X,
  Sparkles,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Infinity,
  Sigma,
  Dna,
  Flower,
  Layers
} from 'lucide-react';

import { ShapeType, GeometryConfig } from './types';
import { SHAPES } from './constants';
import { ModelContainer } from './components/SceneComponents';
import Controls from './components/Controls';
import { fetchShapeInsights } from './services/geminiService';

// UI Components
const SidebarItem = ({ 
  shape, 
  active, 
  onClick,
  icon: Icon
}: { 
  shape: ShapeType, 
  active: boolean, 
  onClick: () => void,
  icon: any
}) => {
  const definition = SHAPES[shape];
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 p-3 rounded-lg text-sm font-medium transition-all duration-200 group
        ${active 
          ? 'bg-brand-50 text-brand-700 shadow-sm border border-brand-100' 
          : 'text-charcoal-800 hover:bg-gray-100 hover:text-brand-600'
        }`}
    >
      <div className={`p-2 rounded-md ${active ? 'bg-white text-brand-600' : 'bg-gray-100 text-gray-500 group-hover:bg-white group-hover:text-brand-500'}`}>
        <Icon size={18} />
      </div>
      <div className="text-left flex-1">
        <span className="block">{definition.name}</span>
        <span className="text-[10px] text-gray-400 font-normal uppercase tracking-wide">{definition.element}</span>
      </div>
      {active && <ChevronRight size={14} className="text-brand-400" />}
    </button>
  );
};

const InfoPanel = ({ shape, insight, loading }: { shape: ShapeType, insight: string, loading: boolean }) => {
  const data = SHAPES[shape];
  const [isExpanded, setIsExpanded] = useState(true);

  // Auto expand when shape changes
  useEffect(() => {
    setIsExpanded(true);
  }, [shape]);
  
  return (
    <div className="absolute top-20 right-6 w-80 z-10 pointer-events-none">
      <div className="bg-white/95 backdrop-blur-xl border border-gray-200 rounded-xl shadow-xl overflow-hidden pointer-events-auto transition-all animate-fade-in-up">
        {/* Header - Always Visible */}
        <div 
            className="p-5 border-b border-gray-100 bg-gray-50/50 cursor-pointer flex justify-between items-start"
            onClick={() => setIsExpanded(!isExpanded)}
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-1 bg-brand-100 text-brand-700 text-[10px] font-bold uppercase tracking-wider rounded-full">
                {data.element}
                </span>
                {data.vertices && (
                <span className="text-[10px] text-gray-400 font-mono">
                    V:{data.vertices} / F:{data.faces}
                </span>
                )}
            </div>
            <h2 className="text-xl font-bold text-charcoal-900 leading-none">{data.name}</h2>
          </div>
          <button className="text-gray-400 hover:text-brand-600 transition-colors mt-1">
            {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </button>
        </div>
        
        {/* Collapsible Content */}
        <div className={`transition-all duration-300 ease-in-out overflow-hidden ${isExpanded ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
            <div className="p-5 space-y-4">
            <div className="text-sm text-gray-600 leading-relaxed">
                {data.description}
            </div>
            
            <div className="bg-brand-50 rounded-lg p-4 border border-brand-100">
                <div className="flex items-center gap-2 mb-2 text-brand-700">
                <Sparkles size={14} />
                <h3 className="text-xs font-bold uppercase tracking-wide">Gemini Insight</h3>
                </div>
                {loading ? (
                <div className="space-y-2 animate-pulse">
                    <div className="h-2 bg-brand-200 rounded w-3/4"></div>
                    <div className="h-2 bg-brand-200 rounded w-full"></div>
                    <div className="h-2 bg-brand-200 rounded w-5/6"></div>
                </div>
                ) : (
                <p className="text-xs text-brand-800 leading-relaxed opacity-90">
                    {insight}
                </p>
                )}
            </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [activeShape, setActiveShape] = useState<ShapeType>(ShapeType.DODECAHEDRON);
  const [config, setConfig] = useState<GeometryConfig>({
    showWireframe: true,
    autoRotate: true,
    color: '#3182ce',
    glassMaterial: true
  });
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [insight, setInsight] = useState<string>("");
  const [loadingInsight, setLoadingInsight] = useState(false);

  useEffect(() => {
    // Fetch AI insight when shape changes
    let isMounted = true;
    const loadInsight = async () => {
      setLoadingInsight(true);
      const text = await fetchShapeInsights(activeShape);
      if (isMounted) {
        setInsight(text);
        setLoadingInsight(false);
      }
    };
    loadInsight();
    return () => { isMounted = false; };
  }, [activeShape]);

  return (
    <HashRouter>
      <div className="flex h-screen w-full bg-gray-50 text-charcoal-900 font-sans overflow-hidden">
        
        {/* Sidebar */}
        <aside 
          className={`bg-white border-r border-gray-200 flex-shrink-0 flex flex-col transition-all duration-300 z-20 absolute md:relative h-full
          ${sidebarOpen ? 'w-72 translate-x-0' : 'w-0 -translate-x-full md:w-0 md:translate-x-0 overflow-hidden opacity-0 md:opacity-100'}`}
        >
          <div className="h-16 flex items-center px-6 border-b border-gray-100">
            <div className="flex items-center gap-2 text-brand-600">
              <Hexagon className="fill-current" size={24} />
              <span className="font-bold text-lg tracking-tight text-charcoal-900">ATOMOS</span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-1">
            <div className="px-2 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Platonic Solids</div>
            <SidebarItem shape={ShapeType.TETRAHEDRON} active={activeShape === ShapeType.TETRAHEDRON} onClick={() => setActiveShape(ShapeType.TETRAHEDRON)} icon={Triangle} />
            <SidebarItem shape={ShapeType.CUBE} active={activeShape === ShapeType.CUBE} onClick={() => setActiveShape(ShapeType.CUBE)} icon={Box} />
            <SidebarItem shape={ShapeType.OCTAHEDRON} active={activeShape === ShapeType.OCTAHEDRON} onClick={() => setActiveShape(ShapeType.OCTAHEDRON)} icon={Hexagon} />
            <SidebarItem shape={ShapeType.DODECAHEDRON} active={activeShape === ShapeType.DODECAHEDRON} onClick={() => setActiveShape(ShapeType.DODECAHEDRON)} icon={Circle} />
            <SidebarItem shape={ShapeType.ICOSAHEDRON} active={activeShape === ShapeType.ICOSAHEDRON} onClick={() => setActiveShape(ShapeType.ICOSAHEDRON)} icon={Aperture} />
            
            <div className="px-2 py-2 mt-6 text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Sacred Geometry</div>
            <SidebarItem shape={ShapeType.MERKABA} active={activeShape === ShapeType.MERKABA} onClick={() => setActiveShape(ShapeType.MERKABA)} icon={Sparkles} />
            <SidebarItem shape={ShapeType.VESICA_PISCIS} active={activeShape === ShapeType.VESICA_PISCIS} onClick={() => setActiveShape(ShapeType.VESICA_PISCIS)} icon={Circle} />
            <SidebarItem shape={ShapeType.TORUS} active={activeShape === ShapeType.TORUS} onClick={() => setActiveShape(ShapeType.TORUS)} icon={Circle} />
            
            <div className="px-2 py-2 mt-6 text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Foundations of Life</div>
            <SidebarItem shape={ShapeType.PI} active={activeShape === ShapeType.PI} onClick={() => setActiveShape(ShapeType.PI)} icon={Sigma} />
            <SidebarItem shape={ShapeType.GOLDEN_RATIO} active={activeShape === ShapeType.GOLDEN_RATIO} onClick={() => setActiveShape(ShapeType.GOLDEN_RATIO)} icon={Infinity} />
            <SidebarItem shape={ShapeType.DNA_HELIX} active={activeShape === ShapeType.DNA_HELIX} onClick={() => setActiveShape(ShapeType.DNA_HELIX)} icon={Dna} />

            <div className="px-2 py-2 mt-6 text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Complex Forms</div>
            <SidebarItem shape={ShapeType.FLOWER_OF_LIFE} active={activeShape === ShapeType.FLOWER_OF_LIFE} onClick={() => setActiveShape(ShapeType.FLOWER_OF_LIFE)} icon={Flower} />
            <SidebarItem shape={ShapeType.PLATONIC_NEST} active={activeShape === ShapeType.PLATONIC_NEST} onClick={() => setActiveShape(ShapeType.PLATONIC_NEST)} icon={Layers} />

          </div>

          <div className="p-4 border-t border-gray-100">
             <div className="flex items-center gap-3 p-2 rounded-lg bg-gray-50 border border-gray-100">
                <div className="w-8 h-8 rounded-full bg-brand-600 flex items-center justify-center text-white text-xs font-bold">JD</div>
                <div className="text-xs">
                  <div className="font-bold text-charcoal-900">Jane Doe</div>
                  <div className="text-gray-500">Premium Plan</div>
                </div>
             </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 relative flex flex-col h-full overflow-hidden">
          
          {/* Header */}
          <header className="absolute top-0 left-0 right-0 z-10 p-4 flex justify-between items-center pointer-events-none">
            <div className="pointer-events-auto">
              <button 
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 bg-white rounded-lg shadow-sm border border-gray-200 text-gray-600 hover:text-brand-600 transition-colors"
              >
                {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
            
            <div className="pointer-events-auto flex items-center gap-3 bg-white/80 backdrop-blur rounded-full px-4 py-1.5 shadow-sm border border-gray-200">
              <span className="text-xs font-medium text-gray-500">Visualizer Active</span>
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            </div>
          </header>

          {/* 3D Canvas */}
          <div className="w-full h-full bg-gradient-to-br from-gray-50 to-gray-200">
             <Canvas shadows camera={{ position: [0, 0, 8], fov: 45 }}>
                <Suspense fallback={null}>
                  <Environment preset="city" />
                  <ambientLight intensity={0.5} />
                  <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} shadow-mapSize={2048} castShadow />
                  <Stars radius={100} depth={50} count={1000} factor={4} saturation={0} fade speed={1} />
                  
                  <ModelContainer shape={activeShape} config={config} />
                  
                  <ContactShadows position={[0, -3.5, 0]} opacity={0.4} scale={10} blur={2.5} far={4} />
                  <OrbitControls 
                    enablePan={false} 
                    minDistance={3} 
                    maxDistance={12} 
                    autoRotate={config.autoRotate}
                    autoRotateSpeed={1}
                  />
                </Suspense>
             </Canvas>
          </div>

          {/* Floating Controls */}
          <Controls config={config} setConfig={setConfig} />

          {/* Info Panel Overlay */}
          <InfoPanel shape={activeShape} insight={insight} loading={loadingInsight} />

        </main>
      </div>
    </HashRouter>
  );
}