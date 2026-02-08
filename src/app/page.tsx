'use client';

import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, BarChart3, Activity, Box, ArrowRight } from 'lucide-react';
import { ParallaxSection } from '../components/animations/ParallaxSection';
import { Scene3D, ParticleSystem } from '../components/three';
import { useUIStore } from '../store/uiStore';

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

interface RouteCardProps {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  color: string;
}

function RouteCard({ title, description, icon: Icon, href, color }: RouteCardProps) {
  const navigate = useNavigate();

  return (
    <motion.button
      variants={item}
      onClick={() => navigate(href)}
      className="glass-card p-8 text-left fire-glow group hover:border-fire/50 transition-all duration-300"
      data-custom-cursor-mount
      whileHover={{ scale: 1.02, y: -5 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className={`p-4 rounded-lg ${color} w-fit mb-4`}>
        <Icon className="w-8 h-8 text-fire" />
      </div>
      <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-fire transition-colors">
        {title}
      </h3>
      <p className="text-white/60 mb-4">{description}</p>
      <div className="flex items-center gap-2 text-fire font-semibold group-hover:gap-3 transition-all">
        <span>Explore</span>
        <ArrowRight className="w-5 h-5" />
      </div>
    </motion.button>
  );
}

export default function LandingPage() {
  const particlesEnabled = useUIStore((state) => state.particlesEnabled);

  const routes = [
    {
      title: 'Dashboard',
      description: 'View comprehensive business metrics, charts, and key performance indicators',
      icon: LayoutDashboard,
      href: '/dashboard',
      color: 'bg-fire/10 border border-fire/20',
    },
    {
      title: 'Analytics',
      description: 'Deep dive into advanced analytics with detailed insights and trends',
      icon: BarChart3,
      href: '/analytics',
      color: 'bg-fire/10 border border-fire/20',
    },
    {
      title: 'Real-time',
      description: 'Monitor live system metrics and performance data with real-time updates',
      icon: Activity,
      href: '/realtime',
      color: 'bg-fire/10 border border-fire/20',
    },
    {
      title: '3D Visualizations',
      description: 'Explore interactive Three.js powered 3D data visualizations',
      icon: Box,
      href: '/3d',
      color: 'bg-fire/10 border border-fire/20',
    },
  ];

  return (
    <div className="min-h-screen bg-shadow-dark relative">
      {particlesEnabled && (
        <div className="fixed inset-0 z-0 pointer-events-none">
          <Scene3D camera={{ position: [0, 0, 10], fov: 75 }}>
            <ParticleSystem />
          </Scene3D>
        </div>
      )}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <ParallaxSection speed={30}>
          <motion.section
            initial="hidden"
            animate="show"
            variants={fadeInUp}
            className="mb-20 text-center"
          >
            <motion.h1
              className="text-6xl md:text-7xl lg:text-8xl font-bold gradient-text mb-8"
              animate={float}
            >
              Cyberpunk Dashboard
            </motion.h1>
            <motion.p
              className="text-2xl text-white/70 max-w-3xl mx-auto mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              A futuristic data visualization platform with advanced analytics,
              real-time monitoring, and stunning 3D visualizations
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap items-center justify-center gap-4 text-white/50 text-sm"
            >
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-fire rounded-full animate-pulse" />
                React 18
              </span>
              <span>•</span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-fire rounded-full animate-pulse" />
                TypeScript
              </span>
              <span>•</span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-fire rounded-full animate-pulse" />
                Three.js
              </span>
              <span>•</span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-fire rounded-full animate-pulse" />
                Tailwind CSS
              </span>
            </motion.div>
          </motion.section>
        </ParallaxSection>

        <ParallaxSection speed={50}>
          <motion.section
            variants={container}
            initial="hidden"
            animate="show"
          >
            <motion.h2
              variants={item}
              className="text-3xl font-bold text-white mb-8 text-center"
            >
              Choose Your Experience
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {routes.map((route) => (
                <RouteCard key={route.href} {...route} />
              ))}
            </div>
          </motion.section>
        </ParallaxSection>

        <ParallaxSection speed={80}>
          <motion.section
            variants={container}
            initial="hidden"
            animate="show"
            className="mt-20"
          >
            <motion.div
              variants={item}
              className="glass-card p-12 text-center"
              data-custom-cursor-mount
            >
              <h3 className="text-3xl font-bold gradient-text mb-4">
                Built for Performance
              </h3>
              <p className="text-white/60 text-lg max-w-2xl mx-auto">
                Experience smooth 60fps animations, GPU-accelerated interactions,
                and optimized rendering for the best possible user experience
              </p>
            </motion.div>
          </motion.section>
        </ParallaxSection>
      </div>
    </div>
  );
}
