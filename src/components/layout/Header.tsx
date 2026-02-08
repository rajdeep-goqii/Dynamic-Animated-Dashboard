import { Menu, X, Zap, Search, User, Bell, Settings } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export interface HeaderProps {
  title?: string;
  showSearch?: boolean;
  showUserMenu?: boolean;
  onMenuToggle?: () => void;
  isSidebarOpen?: boolean;
  className?: string;
}

export const Header = ({
  title = 'CYBERPUNK',
  showSearch = true,
  showUserMenu = true,
  onMenuToggle,
  isSidebarOpen = false,
  className = '',
}: HeaderProps) => {
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const pathname = usePathname();

  const userMenuItems = [
    { label: 'Profile', icon: User, href: '/profile' },
    { label: 'Settings', icon: Settings, href: '/settings' },
  ];

  const hoverSpringConfig = { stiffness: 300, damping: 30 };

  return (
    <header
      className={`glass-card sticky top-0 z-50 border-b border-fire/20 ${className}`}
      data-custom-cursor-mount
    >
      <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          {onMenuToggle && (
            <motion.button
              onClick={onMenuToggle}
              className="p-2 rounded-lg hover:bg-white/10 transition-colors fire-glow lg:hidden"
              aria-label={isSidebarOpen ? 'Close menu' : 'Open menu'}
              whileHover={{
                scale: 1.1,
                boxShadow: '0 0 20px rgba(255, 107, 53, 0.5)',
              }}
              transition={hoverSpringConfig}
            >
              {isSidebarOpen ? (
                <X className="w-6 h-6 text-fire" />
              ) : (
                <Menu className="w-6 h-6 text-fire" />
              )}
            </motion.button>
          )}
          
          <div className="flex items-center gap-2">
            <Zap className="w-7 h-7 text-fire animate-glow-pulse" />
            <h1 className="text-xl md:text-2xl font-bold gradient-text tracking-wider">
              {title}
            </h1>
          </div>
        </div>

        {showSearch && (
          <div className="hidden md:flex flex-1 max-w-md mx-4">
            <div
              className={`flex items-center gap-2 w-full px-4 py-2 rounded-lg glass-card border transition-all ${
                isSearchFocused
                  ? 'border-fire/50 fire-glow'
                  : 'border-white/10 hover:border-fire/30'
              }`}
            >
              <Search className={`w-4 h-4 transition-colors ${
                isSearchFocused ? 'text-fire' : 'text-white/60'
              }`} />
              <input
                type="text"
                placeholder="Search..."
                className="flex-1 bg-transparent text-sm text-white placeholder:text-white/40 outline-none"
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
              />
              <kbd className="hidden lg:inline-flex items-center gap-1 px-2 py-1 text-xs text-white/60 bg-white/5 rounded border border-white/10">
                <span>⌘</span>K
              </kbd>
            </div>
          </div>
        )}

        <div className="flex items-center gap-3">
          <motion.button
            className="p-2 rounded-lg text-white/60 hover:text-fire hover:bg-white/5 transition-all fire-glow relative"
            aria-label="Notifications"
            whileHover={{
              scale: 1.1,
              boxShadow: '0 0 20px rgba(255, 107, 53, 0.4)',
            }}
            transition={hoverSpringConfig}
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-fire rounded-full animate-pulse" />
          </motion.button>

          {showUserMenu && (
            <div className="relative">
              <motion.button
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center gap-2 p-2 rounded-lg text-white/60 hover:text-fire hover:bg-white/5 transition-all fire-glow"
                aria-label="User menu"
                aria-expanded={isUserMenuOpen}
                whileHover={{
                  scale: 1.05,
                  boxShadow: '0 0 20px rgba(255, 107, 53, 0.4)',
                }}
                transition={hoverSpringConfig}
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-fire to-orange-600 flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
              </motion.button>

              {isUserMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setIsUserMenuOpen(false)}
                    aria-hidden="true"
                  />
                  <div className="absolute right-0 mt-2 w-48 glass-card border border-fire/20 rounded-lg shadow-lg z-50">
                    <div className="p-3 border-b border-white/10">
                      <p className="text-sm font-semibold text-fire">User Name</p>
                      <p className="text-xs text-white/60">user@example.com</p>
                    </div>
                    <nav className="p-2">
                      <ul className="space-y-1">
                        {userMenuItems.map((item) => {
                          const Icon = item.icon;
                          const isActive = pathname === item.href;
                          return (
                            <li key={item.label}>
                              <Link href={item.href} legacyBehavior passHref>
                                <motion.a
                                  className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all glow-effect ${
                                    isActive
                                      ? 'text-fire bg-white/5'
                                      : 'text-white/70 hover:text-fire hover:bg-white/5'
                                  }`}
                                  onClick={() => setIsUserMenuOpen(false)}
                                  whileHover={{
                                    x: 4,
                                    boxShadow: '0 0 15px rgba(255, 107, 53, 0.3)',
                                  }}
                                  transition={hoverSpringConfig}
                                >
                                  <Icon className="w-4 h-4" />
                                  <span>{item.label}</span>
                                </motion.a>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </nav>
                    <div className="p-2 border-t border-white/10">
                      <motion.button 
                        className="w-full px-3 py-2 text-sm text-fire hover:bg-white/5 rounded-lg transition-all text-left"
                        whileHover={{
                          x: 4,
                          boxShadow: '0 0 15px rgba(255, 107, 53, 0.3)',
                        }}
                        transition={hoverSpringConfig}
                      >
                        Sign Out
                      </motion.button>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
