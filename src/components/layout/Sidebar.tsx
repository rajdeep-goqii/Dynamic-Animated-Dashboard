import { useState } from 'react';
import type { ComponentType } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Layers,
  Database,
  Cpu,
  Network,
  Shield,
  Activity,
  Code,
  Box,
} from 'lucide-react';

export interface SidebarProps {
  isOpen?: boolean;
  isCollapsed?: boolean;
  onCollapse?: (collapsed: boolean) => void;
  onClose?: () => void;
  activeItem?: string;
  className?: string;
}

interface SidebarItem {
  label: string;
  icon: ComponentType<{ className?: string }>;
  badge?: string;
  href: string;
  id: string;
}

export const Sidebar = ({
  isOpen = true,
  isCollapsed: controlledCollapsed,
  onCollapse,
  onClose,
  activeItem,
  className = '',
}: SidebarProps) => {
  const [internalCollapsed, setInternalCollapsed] = useState(false);
  const location = useLocation();
  
  const isCollapsed = controlledCollapsed !== undefined ? controlledCollapsed : internalCollapsed;
  
  const handleCollapse = () => {
    const newCollapsed = !isCollapsed;
    if (onCollapse) {
      onCollapse(newCollapsed);
    } else {
      setInternalCollapsed(newCollapsed);
    }
  };

  const sidebarItems: SidebarItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: Layers, href: '/dashboard' },
    { id: 'analytics', label: 'Analytics', icon: Activity, href: '/analytics' },
    { id: 'realtime', label: 'Real-time', icon: Network, badge: 'LIVE', href: '/realtime' },
    { id: '3d', label: '3D Viz', icon: Box, href: '/3d' },
    { id: 'database', label: 'Database', icon: Database, badge: '3', href: '#database' },
    { id: 'processor', label: 'Processor', icon: Cpu, href: '#processor' },
    { id: 'security', label: 'Security', icon: Shield, href: '#security' },
    { id: 'code', label: 'Code', icon: Code, href: '#code' },
  ];

  const hoverSpringConfig = { stiffness: 300, damping: 30 };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`
          fixed lg:sticky top-0 left-0 h-screen z-40
          glass-card border-r border-fire/20
          transition-all duration-300 ease-in-out
          ${isCollapsed ? 'w-20' : 'w-64'}
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          ${className}
        `}
        data-custom-cursor-mount
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-4 border-b border-white/10">
            {!isCollapsed && (
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-fire to-orange-600 flex items-center justify-center">
                  <Layers className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-fire gradient-text">MENU</span>
              </div>
            )}
            
            <motion.button
              onClick={handleCollapse}
              className="p-2 rounded-lg hover:bg-white/10 transition-colors fire-glow ml-auto"
              aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              whileHover={{
                scale: 1.1,
                boxShadow: '0 0 20px rgba(255, 107, 53, 0.5)',
              }}
              transition={hoverSpringConfig}
            >
              {isCollapsed ? (
                <ChevronRight className="w-5 h-5 text-fire" />
              ) : (
                <ChevronLeft className="w-5 h-5 text-fire" />
              )}
            </motion.button>
          </div>

          <nav className="flex-1 overflow-y-auto py-4 px-3">
            <ul className="space-y-2">
              {sidebarItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeItem !== undefined 
                  ? activeItem === item.id 
                  : location.pathname === item.href || (location.pathname === '/' && item.href === '/dashboard');
                const isExternalLink = item.href.startsWith('#');
                
                const content = (
                  <>
                    <Icon className={`
                      w-5 h-5 transition-colors flex-shrink-0
                      ${isActive ? 'text-fire' : 'text-fire/80 group-hover:text-fire'}
                    `} />
                    
                    {!isCollapsed && (
                      <>
                        <span className={`
                          text-sm font-medium flex-1
                          ${isActive ? 'text-fire' : 'group-hover:text-fire'}
                        `}>
                          {item.label}
                        </span>
                        
                        {item.badge && (
                          <span className={`
                            px-2 py-0.5 text-xs font-semibold rounded-full border
                            ${isActive 
                              ? 'bg-fire/30 text-fire border-fire/50' 
                              : 'bg-fire/20 text-fire border-fire/30'
                            }
                          `}>
                            {item.badge}
                          </span>
                        )}
                      </>
                    )}

                    {isCollapsed && item.badge && (
                      <span className="absolute -top-1 -right-1 w-2 h-2 bg-fire rounded-full animate-pulse" />
                    )}
                  </>
                );

                const className = `
                  flex items-center gap-3 px-3 py-3 rounded-lg transition-all glow-effect group relative
                  ${isActive 
                    ? 'bg-fire/10 text-fire border border-fire/30 fire-glow' 
                    : 'text-white/70 hover:text-fire hover:bg-white/5 border border-transparent'
                  }
                `;

                return (
                  <li key={item.label}>
                    {isExternalLink ? (
                      <motion.a
                        href={item.href}
                        className={className}
                        title={isCollapsed ? item.label : undefined}
                        aria-current={isActive ? 'page' : undefined}
                        whileHover={{
                          x: isActive ? 0 : 4,
                          scale: isActive ? 1 : 1.02,
                          boxShadow: '0 0 20px rgba(255, 107, 53, 0.4)',
                        }}
                        transition={hoverSpringConfig}
                      >
                        {content}
                      </motion.a>
                    ) : (
                      <motion.div
                        whileHover={{
                          x: isActive ? 0 : 4,
                          scale: isActive ? 1 : 1.02,
                          boxShadow: '0 0 20px rgba(255, 107, 53, 0.4)',
                        }}
                        transition={hoverSpringConfig}
                      >
                        <Link
                          to={item.href}
                          className={className}
                          title={isCollapsed ? item.label : undefined}
                          aria-current={isActive ? 'page' : undefined}
                          onClick={onClose}
                        >
                          {content}
                        </Link>
                      </motion.div>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="p-4 border-t border-white/10">
            <div
              className={`glass-card p-3 border-fire/30 ${
                isCollapsed ? 'flex justify-center' : ''
              }`}
            >
              {isCollapsed ? (
                <Activity className="w-5 h-5 text-fire animate-pulse" />
              ) : (
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-fire animate-pulse" />
                    <span className="text-xs font-semibold text-fire">System Status</span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-white/60">CPU</span>
                      <span className="text-fire">78%</span>
                    </div>
                    <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-fire to-orange-500 w-[78%] animate-pulse" />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
