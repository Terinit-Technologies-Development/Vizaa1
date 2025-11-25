import React from 'react';
import { GeometryConfig } from '../types';
import { Layers, RotateCw, Box, Droplet } from 'lucide-react';

interface ControlsProps {
  config: GeometryConfig;
  setConfig: React.Dispatch<React.SetStateAction<GeometryConfig>>;
}

const Controls: React.FC<ControlsProps> = ({ config, setConfig }) => {
  const toggleWireframe = () => setConfig(prev => ({ ...prev, showWireframe: !prev.showWireframe }));
  const toggleRotate = () => setConfig(prev => ({ ...prev, autoRotate: !prev.autoRotate }));
  const toggleMaterial = () => setConfig(prev => ({ ...prev, glassMaterial: !prev.glassMaterial }));
  
  const colors = ['#3182ce', '#e53e3e', '#38a169', '#d69e2e', '#805ad5', '#d53f8c'];

  return (
    <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-lg border border-gray-200 flex gap-6 items-center z-10 transition-all hover:shadow-xl">
      <div className="flex gap-2">
        <button
          onClick={toggleRotate}
          className={`p-3 rounded-lg transition-colors flex flex-col items-center gap-1 ${config.autoRotate ? 'bg-brand-50 text-brand-600' : 'text-gray-500 hover:bg-gray-100'}`}
          title="Auto Rotate"
        >
          <RotateCw size={20} />
          <span className="text-[10px] font-medium uppercase tracking-wider">Rotate</span>
        </button>
        <button
          onClick={toggleWireframe}
          className={`p-3 rounded-lg transition-colors flex flex-col items-center gap-1 ${config.showWireframe ? 'bg-brand-50 text-brand-600' : 'text-gray-500 hover:bg-gray-100'}`}
          title="Show Edges"
        >
          <Layers size={20} />
          <span className="text-[10px] font-medium uppercase tracking-wider">Edges</span>
        </button>
        <button
          onClick={toggleMaterial}
          className={`p-3 rounded-lg transition-colors flex flex-col items-center gap-1 ${config.glassMaterial ? 'bg-brand-50 text-brand-600' : 'text-gray-500 hover:bg-gray-100'}`}
          title="Glass Mode"
        >
          <Droplet size={20} />
          <span className="text-[10px] font-medium uppercase tracking-wider">Glass</span>
        </button>
      </div>

      <div className="h-8 w-px bg-gray-200 mx-2"></div>

      <div className="flex gap-2">
        {colors.map(c => (
          <button
            key={c}
            onClick={() => setConfig(prev => ({ ...prev, color: c }))}
            className={`w-6 h-6 rounded-full border-2 transition-transform hover:scale-110 ${config.color === c ? 'border-gray-900 scale-110' : 'border-transparent'}`}
            style={{ backgroundColor: c }}
            aria-label={`Set color to ${c}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Controls;
