'use client';

import { motion } from 'framer-motion';
import { Mail, MapPin, Calendar, Briefcase, Link as LinkIcon, Edit2, Camera } from 'lucide-react';
import { Card, Button, Badge } from '@/components/ui';
import { ParallaxSection } from '@/components/animations/ParallaxSection';
import { Scene3D, ParticleSystem } from '@/components/three';
import { useUIStore } from '@/store/uiStore';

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

export default function ProfilePage() {
  const particlesEnabled = useUIStore((state) => state.particlesEnabled);

  const userInfo = {
    name: 'Alex Morgan',
    username: '@alexmorgan',
    email: 'alex.morgan@cyberpunk.io',
    location: 'Neo Tokyo, Sector 7',
    joinDate: 'January 2024',
    bio: 'Full-stack developer passionate about cyberpunk aesthetics and cutting-edge technology. Building the future, one line of code at a time.',
    role: 'Senior Developer',
    company: 'CyberCorp Industries',
    website: 'alexmorgan.dev',
    avatar: 'https://ui-avatars.com/api/?name=Alex+Morgan&size=200&background=FF6B35&color=000000',
  };

  const stats = [
    { label: 'Projects', value: '42' },
    { label: 'Followers', value: '1.2K' },
    { label: 'Following', value: '387' },
    { label: 'Achievements', value: '28' },
  ];

  const skills = [
    'React', 'TypeScript', 'Node.js', 'Three.js', 'WebGL', 'Framer Motion',
    'Tailwind CSS', 'Next.js', 'GraphQL', 'PostgreSQL', 'Docker', 'Kubernetes'
  ];

  const achievements = [
    { id: 1, title: 'Early Adopter', description: 'Joined in the first month', icon: '🚀' },
    { id: 2, title: 'Code Master', description: 'Completed 100+ projects', icon: '💻' },
    { id: 3, title: 'Community Hero', description: 'Helped 1000+ users', icon: '⭐' },
    { id: 4, title: 'Bug Hunter', description: 'Reported 50+ critical bugs', icon: '🐛' },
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
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <ParallaxSection speed={30}>
          <motion.section
            initial="hidden"
            animate="show"
            variants={fadeInUp}
            className="mb-12"
          >
            <motion.h1
              className="text-5xl md:text-6xl font-bold gradient-text mb-4"
            >
              Profile
            </motion.h1>
            <motion.p
              className="text-xl text-white/60"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Manage your digital identity
            </motion.p>
          </motion.section>
        </ParallaxSection>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {/* Profile Card */}
          <motion.div variants={item} className="lg:col-span-1">
            <Card padding="lg" className="text-center">
              <div className="relative inline-block mb-6">
                <motion.div
                  className="w-32 h-32 rounded-full overflow-hidden border-4 border-fire/50 fire-glow"
                  whileHover={{ scale: 1.05, rotate: 5 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  <img
                    src={userInfo.avatar}
                    alt={userInfo.name}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                <motion.button
                  className="absolute bottom-0 right-0 p-2 bg-fire rounded-full fire-glow"
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.95 }}
                  data-custom-cursor-mount
                >
                  <Camera className="w-4 h-4 text-white" />
                </motion.button>
              </div>
              
              <h2 className="text-2xl font-bold text-white mb-1">{userInfo.name}</h2>
              <p className="text-fire mb-4">{userInfo.username}</p>
              
              <div className="flex justify-center gap-2 mb-6">
                <Badge variant="default">{userInfo.role}</Badge>
                <Badge variant="success">Active</Badge>
              </div>

              <p className="text-white/70 text-sm mb-6">{userInfo.bio}</p>

              <Button variant="primary" className="w-full mb-3" cyber magnetic>
                <Edit2 className="w-4 h-4 mr-2" />
                Edit Profile
              </Button>
              <Button variant="secondary" className="w-full">
                Share Profile
              </Button>

              <div className="mt-8 pt-8 border-t border-white/10">
                <div className="space-y-4 text-left">
                  <div className="flex items-center gap-3 text-white/70">
                    <Mail className="w-5 h-5 text-fire" />
                    <span className="text-sm">{userInfo.email}</span>
                  </div>
                  <div className="flex items-center gap-3 text-white/70">
                    <MapPin className="w-5 h-5 text-fire" />
                    <span className="text-sm">{userInfo.location}</span>
                  </div>
                  <div className="flex items-center gap-3 text-white/70">
                    <Briefcase className="w-5 h-5 text-fire" />
                    <span className="text-sm">{userInfo.company}</span>
                  </div>
                  <div className="flex items-center gap-3 text-white/70">
                    <LinkIcon className="w-5 h-5 text-fire" />
                    <a href="#" className="text-sm hover:text-fire transition-colors">
                      {userInfo.website}
                    </a>
                  </div>
                  <div className="flex items-center gap-3 text-white/70">
                    <Calendar className="w-5 h-5 text-fire" />
                    <span className="text-sm">Joined {userInfo.joinDate}</span>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Main Content */}
          <motion.div variants={item} className="lg:col-span-2 space-y-8">
            {/* Stats Grid */}
            <Card padding="lg">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    className="text-center"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 * index }}
                  >
                    <p className="text-3xl font-bold text-fire mb-1">{stat.value}</p>
                    <p className="text-white/60 text-sm">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </Card>

            {/* Skills */}
            <Card padding="lg">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <span className="w-1 h-6 bg-fire rounded-full" />
                Skills & Technologies
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.05 * index }}
                  >
                    <Badge variant="default" size="md">
                      {skill}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </Card>

            {/* Achievements */}
            <Card padding="lg">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <span className="w-1 h-6 bg-fire rounded-full" />
                Achievements
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={achievement.id}
                    className="glass-card p-4 fire-glow"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index }}
                    whileHover={{ scale: 1.02, y: -2 }}
                    data-custom-cursor-mount
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-3xl">{achievement.icon}</span>
                      <div>
                        <h4 className="text-white font-semibold mb-1">
                          {achievement.title}
                        </h4>
                        <p className="text-white/60 text-sm">
                          {achievement.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>

            {/* Activity */}
            <Card padding="lg">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <span className="w-1 h-6 bg-fire rounded-full" />
                Recent Activity
              </h3>
              <div className="space-y-4">
                {[
                  { action: 'Completed project', name: 'Cyberpunk Dashboard', time: '2 hours ago' },
                  { action: 'Earned achievement', name: 'Code Master', time: '1 day ago' },
                  { action: 'Updated profile', name: 'Added new skills', time: '3 days ago' },
                  { action: 'Joined team', name: 'Frontend Collective', time: '1 week ago' },
                ].map((activity, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center justify-between p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index }}
                    data-custom-cursor-mount
                  >
                    <div>
                      <p className="text-white font-medium">{activity.action}</p>
                      <p className="text-fire text-sm">{activity.name}</p>
                    </div>
                    <p className="text-white/40 text-sm">{activity.time}</p>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
