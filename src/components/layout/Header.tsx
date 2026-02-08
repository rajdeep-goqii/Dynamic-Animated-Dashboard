import { Menu, X, Zap, Home, User, Settings, Terminal } from 'lucide-react';

export interface HeaderProps {
  title?: string;
  showNav?: boolean;
  onMenuToggle?: () => void;
  isSidebarOpen?: boolean;
  className?: string;
}

export const Header = ({
  title = 'CYBERPUNK',
  showNav = true,
  onMenuToggle,
  isSidebarOpen = false,
  className = '',
}: HeaderProps) => {
  const navItems = [
    { label: 'Home', icon: Home, href: '#home' },
    { label: 'Profile', icon: User, href: '#profile' },
    { label: 'Terminal', icon: Terminal, href: '#terminal' },
    { label: 'Settings', icon: Settings, href: '#settings' },
  ];

  return (
    <header
      className={`glass-card sticky top-0 z-50 border-b border-fire/20 ${className}`}
      data-custom-cursor-mount
    >
      <div className="flex items-center justify-between px-4 py-3 md:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          {onMenuToggle && (
            <button
              onClick={onMenuToggle}
              className="p-2 rounded-lg hover:bg-white/10 transition-colors fire-glow lg:hidden"
              aria-label={isSidebarOpen ? 'Close menu' : 'Open menu'}
            >
              {isSidebarOpen ? (
                <X className="w-6 h-6 text-fire" />
              ) : (
                <Menu className="w-6 h-6 text-fire" />
              )}
            </button>
          )}
          
          <div className="flex items-center gap-2">
            <Zap className="w-7 h-7 text-fire animate-glow-pulse" />
            <h1 className="text-xl md:text-2xl font-bold gradient-text tracking-wider">
              {title}
            </h1>
          </div>
        </div>

        {showNav && (
          <nav className="hidden md:block">
            <ul className="flex items-center gap-6">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-white/70 hover:text-fire hover:bg-white/5 transition-all glow-effect group"
                    >
                      <Icon className="w-4 h-4 group-hover:text-fire transition-colors" />
                      <span className="group-hover:text-fire">{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}

        <div className="flex items-center gap-3">
          <button
            className="hidden md:flex items-center gap-2 px-4 py-2 bg-fire/10 hover:bg-fire/20 text-fire rounded-lg border border-fire/30 fire-glow transition-all"
            aria-label="Action button"
          >
            <Zap className="w-4 h-4" />
            <span className="text-sm font-semibold">Connect</span>
          </button>
        </div>
      </div>
    </header>
  );
};
