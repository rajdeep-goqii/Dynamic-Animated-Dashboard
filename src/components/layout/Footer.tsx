import { Zap, Github, Twitter, Linkedin } from 'lucide-react';

export interface FooterProps {
  showSocials?: boolean;
  brandText?: string;
  className?: string;
}

export const Footer = ({
  showSocials = true,
  brandText = 'CYBERPUNK',
  className = '',
}: FooterProps) => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, href: '#github', label: 'GitHub' },
    { icon: Twitter, href: '#twitter', label: 'Twitter' },
    { icon: Linkedin, href: '#linkedin', label: 'LinkedIn' },
  ];

  return (
    <footer
      className={`glass-card border-t border-fire/20 mt-auto ${className}`}
      data-custom-cursor-mount
    >
      <div className="px-4 py-6 md:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-fire animate-glow-pulse" />
            <span className="text-sm font-semibold gradient-text">
              {brandText}
            </span>
            <span className="text-xs text-white/40 ml-2">
              © {currentYear}
            </span>
          </div>

          {showSocials && (
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    className="p-2 rounded-lg text-white/60 hover:text-fire hover:bg-white/5 transition-all fire-glow"
                    aria-label={social.label}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          )}

          <div className="text-xs text-white/40">
            Built with <span className="text-fire">⚡</span> and shadows
          </div>
        </div>
      </div>
    </footer>
  );
};
