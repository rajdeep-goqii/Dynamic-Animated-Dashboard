'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Box, Globe, Network, Waves, Sparkles, Zap, Hexagon } from 'lucide-react';
import { 
  Scene3D, 
  DataBars3D, 
  ParticleField, 
  DataGlobe, 
  NetworkGraph3D, 
  WaveTerrain, 
  CyberpunkLogo,
  DataHelix,
  type DataBar,
  type GlobeDataPoint,
  type GraphNode,
  type GraphLink
} from '../../components/three';
import { ParallaxSection } from '../../components/animations/ParallaxSection';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
};

const float = {
  y: [0, -10, 0],
  transition: {
    duration: 3,
    repeat: Infinity,
  },
};

type VisualizationType = 
  | 'bars' 
  | 'globe' 
  | 'network' 
  | 'wave' 
  | 'particles' 
  | 'logo'
  | 'helix';

interface VisualizationOption {
  id: VisualizationType;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const visualizations: VisualizationOption[] = [
  { id: 'bars', label: '3D Bar Chart', icon: Box },
  { id: 'globe', label: 'Data Globe', icon: Globe },
  { id: 'network', label: 'Network Graph', icon: Network },
  { id: 'wave', label: 'Wave Terrain', icon: Waves },
  { id: 'particles', label: 'Particle Field', icon: Sparkles },
  { id: 'logo', label: 'Cyberpunk Logo', icon: Zap },
  { id: 'helix', label: 'Data Helix', icon: Hexagon },
];

const barData: DataBar[] = [
  { label: 'Jan', value: 45, color: '#FF6B35' },
  { label: 'Feb', value: 52, color: '#FF8C42' },
  { label: 'Mar', value: 61, color: '#EF4444' },
  { label: 'Apr', value: 55, color: '#F97316' },
  { label: 'May', value: 70, color: '#FB923C' },
  { label: 'Jun', value: 68, color: '#FF6B35' },
];

const globeData: GlobeDataPoint[] = [
  { lat: 40.7128, lng: -74.0060, value: 85, label: 'New York' },
  { lat: 51.5074, lng: -0.1278, value: 72, label: 'London' },
  { lat: 35.6762, lng: 139.6503, value: 95, label: 'Tokyo' },
  { lat: -33.8688, lng: 151.2093, value: 68, label: 'Sydney' },
  { lat: 48.8566, lng: 2.3522, value: 78, label: 'Paris' },
  { lat: 37.7749, lng: -122.4194, value: 88, label: 'San Francisco' },
  { lat: -23.5505, lng: -46.6333, value: 64, label: 'São Paulo' },
  { lat: 55.7558, lng: 37.6173, value: 71, label: 'Moscow' },
  { lat: 1.3521, lng: 103.8198, value: 82, label: 'Singapore' },
  { lat: 19.4326, lng: -99.1332, value: 59, label: 'Mexico City' },
];

const graphNodes: GraphNode[] = [
  { id: '1', label: 'Core', group: 0, value: 100 },
  { id: '2', label: 'API', group: 1, value: 85 },
  { id: '3', label: 'Database', group: 1, value: 90 },
  { id: '4', label: 'Cache', group: 1, value: 75 },
  { id: '5', label: 'Auth', group: 2, value: 80 },
  { id: '6', label: 'Storage', group: 2, value: 70 },
  { id: '7', label: 'Queue', group: 2, value: 65 },
  { id: '8', label: 'Analytics', group: 3, value: 60 },
];

const graphLinks: GraphLink[] = [
  { source: '1', target: '2', value: 10 },
  { source: '1', target: '3', value: 8 },
  { source: '1', target: '4', value: 6 },
  { source: '2', target: '5', value: 7 },
  { source: '2', target: '6', value: 5 },
  { source: '3', target: '4', value: 9 },
  { source: '3', target: '7', value: 4 },
  { source: '4', target: '8', value: 6 },
  { source: '5', target: '8', value: 5 },
  { source: '6', target: '7', value: 3 },
];

export default function ThreeDPage() {
  const [activeViz, setActiveViz] = useState<VisualizationType>('bars');

  return (
    <div className="min-h-screen bg-shadow-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <ParallaxSection speed={30}>
          <motion.section
            initial="hidden"
            animate="show"
            variants={fadeInUp}
            className="mb-16 text-center"
          >
            <motion.h1
              className="text-5xl md:text-6xl lg:text-7xl font-bold gradient-text mb-6"
              animate={float}
            >
              3D Visualizations
            </motion.h1>
            <motion.p
              className="text-xl text-white/60 max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Interactive Three.js powered data visualizations with cyberpunk aesthetics
            </motion.p>
          </motion.section>
        </ParallaxSection>

        <ParallaxSection speed={50}>
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="mb-8"
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
              {visualizations.map((viz) => {
                const Icon = viz.icon;
                const isActive = activeViz === viz.id;
                
                return (
                  <motion.button
                    key={viz.id}
                    variants={item}
                    onClick={() => setActiveViz(viz.id)}
                    className={`glass-card p-4 transition-all duration-300 ${
                      isActive 
                        ? 'border-fire border-2 fire-glow' 
                        : 'border-white/10 border hover:border-fire/50'
                    }`}
                    data-custom-cursor-mount
                  >
                    <Icon className={`w-8 h-8 mx-auto mb-2 ${
                      isActive ? 'text-fire' : 'text-white/60'
                    }`} />
                    <p className={`text-xs font-medium ${
                      isActive ? 'text-fire' : 'text-white/80'
                    }`}>
                      {viz.label}
                    </p>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </ParallaxSection>

        <ParallaxSection speed={80}>
          <motion.div
            variants={item}
            initial="hidden"
            animate="show"
            className="glass-card p-6 mb-12"
            data-custom-cursor-mount
          >
            <div className="h-[600px] rounded-lg overflow-hidden bg-black/20">
              <Scene3D>
                {activeViz === 'bars' && <DataBars3D data={barData} />}
                {activeViz === 'globe' && <DataGlobe data={globeData} />}
                {activeViz === 'network' && (
                  <NetworkGraph3D nodes={graphNodes} links={graphLinks} />
                )}
                {activeViz === 'wave' && <WaveTerrain />}
                {activeViz === 'particles' && <ParticleField />}
                {activeViz === 'logo' && <CyberpunkLogo />}
                {activeViz === 'helix' && <DataHelix />}
              </Scene3D>
            </div>
          </motion.div>
        </ParallaxSection>

        <ParallaxSection speed={100}>
          <motion.section
            variants={container}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <motion.div variants={item} className="glass-card p-6" data-custom-cursor-mount>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-lg bg-fire/10 border border-fire/20">
                  <Box className="w-6 h-6 text-fire" />
                </div>
                <h3 className="text-xl font-bold text-white">Interactive Controls</h3>
              </div>
              <p className="text-white/60">
                All visualizations support orbit controls. Click and drag to rotate, scroll to zoom,
                and right-click drag to pan.
              </p>
            </motion.div>

            <motion.div variants={item} className="glass-card p-6" data-custom-cursor-mount>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-lg bg-fire/10 border border-fire/20">
                  <Sparkles className="w-6 h-6 text-fire" />
                </div>
                <h3 className="text-xl font-bold text-white">Real-time Animations</h3>
              </div>
              <p className="text-white/60">
                Each visualization features smooth animations and real-time updates powered by 
                React Three Fiber and Three.js.
              </p>
            </motion.div>

            <motion.div variants={item} className="glass-card p-6" data-custom-cursor-mount>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-lg bg-fire/10 border border-fire/20">
                  <Zap className="w-6 h-6 text-fire" />
                </div>
                <h3 className="text-xl font-bold text-white">Optimized Performance</h3>
              </div>
              <p className="text-white/60">
                Built with performance in mind using efficient geometries, materials, and 
                rendering techniques for smooth 60fps experiences.
              </p>
            </motion.div>
          </motion.section>
        </ParallaxSection>
      </div>
    </div>
  );
}
