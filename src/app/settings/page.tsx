'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Settings as SettingsIcon, 
  User, 
  Bell, 
  Lock, 
  Palette, 
  Monitor,
  Sparkles,
  Zap,
  Save,
  RotateCcw,
  Eye,
  Shield,
  Globe,
  Mail,
  Smartphone
} from 'lucide-react';
import { Card, Button, Input, Badge } from '@/components/ui';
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

interface ToggleSwitchProps {
  enabled: boolean;
  onChange: (enabled: boolean) => void;
  label: string;
  description?: string;
  icon?: React.ComponentType<{ className?: string }>;
}

function ToggleSwitch({ enabled, onChange, label, description, icon: Icon }: ToggleSwitchProps) {
  return (
    <div className="flex items-center justify-between p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
      <div className="flex items-start gap-3 flex-1">
        {Icon && <Icon className="w-5 h-5 text-fire mt-0.5" />}
        <div>
          <p className="text-white font-medium mb-1">{label}</p>
          {description && <p className="text-white/60 text-sm">{description}</p>}
        </div>
      </div>
      <motion.button
        className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${
          enabled ? 'bg-fire' : 'bg-white/20'
        }`}
        onClick={() => onChange(!enabled)}
        whileTap={{ scale: 0.95 }}
        data-custom-cursor-mount
      >
        <motion.div
          className="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-lg"
          animate={{
            x: enabled ? 24 : 0,
          }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        />
      </motion.button>
    </div>
  );
}

interface ColorPickerProps {
  color: string;
  onChange: (color: string) => void;
  label: string;
}

function ColorPicker({ color, onChange, label }: ColorPickerProps) {
  const colors = [
    { name: 'Fire', value: '#FF6B35' },
    { name: 'Cyan', value: '#00D9FF' },
    { name: 'Purple', value: '#9D4EDD' },
    { name: 'Green', value: '#06FFA5' },
    { name: 'Yellow', value: '#FFD60A' },
    { name: 'Pink', value: '#FF006E' },
  ];

  return (
    <div className="space-y-3">
      <label className="text-white font-medium">{label}</label>
      <div className="flex flex-wrap gap-3">
        {colors.map((c) => (
          <motion.button
            key={c.value}
            className={`w-12 h-12 rounded-lg border-2 ${
              color === c.value ? 'border-white' : 'border-white/20'
            }`}
            style={{ backgroundColor: c.value }}
            onClick={() => onChange(c.value)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            data-custom-cursor-mount
          >
            {color === c.value && (
              <motion.div
                className="w-full h-full flex items-center justify-center"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
              >
                <div className="w-2 h-2 bg-white rounded-full" />
              </motion.div>
            )}
          </motion.button>
        ))}
      </div>
    </div>
  );
}

export default function SettingsPage() {
  const particlesEnabled = useUIStore((state) => state.particlesEnabled);
  const setParticlesEnabled = useUIStore((state) => state.setParticlesEnabled);
  const showToast = useUIStore((state) => state.showToast);

  const [settings, setSettings] = useState({
    animations: true,
    particles: particlesEnabled,
    reducedMotion: false,
    autoSave: true,
    notifications: true,
    emailNotifications: true,
    pushNotifications: false,
    soundEffects: true,
    darkMode: true,
    compactMode: false,
    showTips: true,
    analytics: true,
    twoFactor: false,
    accentColor: '#FF6B35',
    language: 'en',
  });

  const handleToggle = (key: keyof typeof settings) => {
    setSettings((prev) => {
      const newValue = !prev[key];
      
      if (key === 'particles') {
        setParticlesEnabled(newValue as boolean);
      }
      
      return {
        ...prev,
        [key]: newValue,
      };
    });
  };

  const handleColorChange = (color: string) => {
    setSettings((prev) => ({ ...prev, accentColor: color }));
  };

  const handleSave = () => {
    showToast('success', 'Settings saved successfully!');
  };

  const handleReset = () => {
    setSettings({
      animations: true,
      particles: true,
      reducedMotion: false,
      autoSave: true,
      notifications: true,
      emailNotifications: true,
      pushNotifications: false,
      soundEffects: true,
      darkMode: true,
      compactMode: false,
      showTips: true,
      analytics: true,
      twoFactor: false,
      accentColor: '#FF6B35',
      language: 'en',
    });
    setParticlesEnabled(true);
    showToast('info', 'Settings reset to defaults');
  };

  return (
    <div className="min-h-screen bg-shadow-dark relative">
      {settings.particles && (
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
              Settings
            </motion.h1>
            <motion.p
              className="text-xl text-white/60"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Customize your experience
            </motion.p>
          </motion.section>
        </ParallaxSection>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {/* Settings Navigation */}
          <motion.div variants={item} className="lg:col-span-1">
            <Card padding="lg">
              <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <SettingsIcon className="w-5 h-5 text-fire" />
                Categories
              </h3>
              <nav className="space-y-2">
                {[
                  { icon: Monitor, label: 'Appearance', badge: 'New' },
                  { icon: Bell, label: 'Notifications' },
                  { icon: Lock, label: 'Privacy & Security' },
                  { icon: User, label: 'Account' },
                  { icon: Globe, label: 'Language & Region' },
                  { icon: Zap, label: 'Performance' },
                ].map((nav, index) => (
                  <motion.button
                    key={nav.label}
                    className="w-full flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-fire/10 hover:border-fire/30 border border-transparent transition-all text-left"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * index }}
                    whileHover={{ x: 4 }}
                    data-custom-cursor-mount
                  >
                    <div className="flex items-center gap-3">
                      <nav.icon className="w-5 h-5 text-fire" />
                      <span className="text-white font-medium">{nav.label}</span>
                    </div>
                    {nav.badge && (
                      <Badge variant="default" size="sm">
                        {nav.badge}
                      </Badge>
                    )}
                  </motion.button>
                ))}
              </nav>
            </Card>
          </motion.div>

          {/* Settings Content */}
          <motion.div variants={item} className="lg:col-span-2 space-y-6">
            {/* Appearance Settings */}
            <Card padding="lg">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <span className="w-1 h-6 bg-fire rounded-full" />
                Appearance & Theme
              </h3>
              <div className="space-y-4 mb-6">
                <ToggleSwitch
                  enabled={settings.darkMode}
                  onChange={() => handleToggle('darkMode')}
                  label="Dark Mode"
                  description="Use dark theme across the interface"
                  icon={Palette}
                />
                <ToggleSwitch
                  enabled={settings.compactMode}
                  onChange={() => handleToggle('compactMode')}
                  label="Compact Mode"
                  description="Reduce spacing for a denser layout"
                  icon={Monitor}
                />
              </div>
              <div className="p-4 rounded-lg bg-white/5">
                <ColorPicker
                  color={settings.accentColor}
                  onChange={handleColorChange}
                  label="Accent Color"
                />
              </div>
            </Card>

            {/* Animations & Effects */}
            <Card padding="lg">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <span className="w-1 h-6 bg-fire rounded-full" />
                Animations & Effects
              </h3>
              <div className="space-y-4">
                <ToggleSwitch
                  enabled={settings.animations}
                  onChange={() => handleToggle('animations')}
                  label="Enable Animations"
                  description="Show smooth transitions and micro-interactions"
                  icon={Sparkles}
                />
                <ToggleSwitch
                  enabled={settings.particles}
                  onChange={() => handleToggle('particles')}
                  label="Particle Effects"
                  description="Display 3D particle background (may impact performance)"
                  icon={Zap}
                />
                <ToggleSwitch
                  enabled={settings.reducedMotion}
                  onChange={() => handleToggle('reducedMotion')}
                  label="Reduce Motion"
                  description="Minimize animations for accessibility"
                  icon={Eye}
                />
                <ToggleSwitch
                  enabled={settings.soundEffects}
                  onChange={() => handleToggle('soundEffects')}
                  label="Sound Effects"
                  description="Play audio feedback for interactions"
                  icon={Smartphone}
                />
              </div>
            </Card>

            {/* Notifications */}
            <Card padding="lg">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <span className="w-1 h-6 bg-fire rounded-full" />
                Notifications
              </h3>
              <div className="space-y-4">
                <ToggleSwitch
                  enabled={settings.notifications}
                  onChange={() => handleToggle('notifications')}
                  label="Enable Notifications"
                  description="Receive alerts about important updates"
                  icon={Bell}
                />
                <ToggleSwitch
                  enabled={settings.emailNotifications}
                  onChange={() => handleToggle('emailNotifications')}
                  label="Email Notifications"
                  description="Get updates via email"
                  icon={Mail}
                />
                <ToggleSwitch
                  enabled={settings.pushNotifications}
                  onChange={() => handleToggle('pushNotifications')}
                  label="Push Notifications"
                  description="Receive browser push notifications"
                  icon={Smartphone}
                />
              </div>
            </Card>

            {/* Privacy & Security */}
            <Card padding="lg">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <span className="w-1 h-6 bg-fire rounded-full" />
                Privacy & Security
              </h3>
              <div className="space-y-4 mb-6">
                <ToggleSwitch
                  enabled={settings.twoFactor}
                  onChange={() => handleToggle('twoFactor')}
                  label="Two-Factor Authentication"
                  description="Add an extra layer of security to your account"
                  icon={Shield}
                />
                <ToggleSwitch
                  enabled={settings.analytics}
                  onChange={() => handleToggle('analytics')}
                  label="Usage Analytics"
                  description="Help us improve by sharing anonymous usage data"
                  icon={Globe}
                />
                <ToggleSwitch
                  enabled={settings.showTips}
                  onChange={() => handleToggle('showTips')}
                  label="Show Tips"
                  description="Display helpful tips and tutorials"
                  icon={Eye}
                />
              </div>
              <div className="space-y-4">
                <Input
                  type="password"
                  placeholder="Current Password"
                  leftIcon={<Lock className="w-4 h-4" />}
                />
                <Input
                  type="password"
                  placeholder="New Password"
                  leftIcon={<Lock className="w-4 h-4" />}
                />
                <Input
                  type="password"
                  placeholder="Confirm New Password"
                  leftIcon={<Lock className="w-4 h-4" />}
                />
                <Button variant="secondary" className="w-full">
                  <Lock className="w-4 h-4 mr-2" />
                  Change Password
                </Button>
              </div>
            </Card>

            {/* Account Settings */}
            <Card padding="lg">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <span className="w-1 h-6 bg-fire rounded-full" />
                Account Information
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="text-white/70 text-sm mb-2 block">Display Name</label>
                  <Input
                    type="text"
                    placeholder="Alex Morgan"
                    leftIcon={<User className="w-4 h-4" />}
                  />
                </div>
                <div>
                  <label className="text-white/70 text-sm mb-2 block">Email Address</label>
                  <Input
                    type="email"
                    placeholder="alex.morgan@cyberpunk.io"
                    leftIcon={<Mail className="w-4 h-4" />}
                  />
                </div>
                <div>
                  <label className="text-white/70 text-sm mb-2 block">Username</label>
                  <Input
                    type="text"
                    placeholder="@alexmorgan"
                    leftIcon={<User className="w-4 h-4" />}
                  />
                </div>
                <ToggleSwitch
                  enabled={settings.autoSave}
                  onChange={() => handleToggle('autoSave')}
                  label="Auto-save Changes"
                  description="Automatically save your settings"
                  icon={Save}
                />
              </div>
            </Card>

            {/* Action Buttons */}
            <Card padding="lg">
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  variant="primary"
                  className="flex-1"
                  cyber
                  magnetic
                  onClick={handleSave}
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </Button>
                <Button
                  variant="secondary"
                  className="flex-1"
                  onClick={handleReset}
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Reset to Defaults
                </Button>
              </div>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
