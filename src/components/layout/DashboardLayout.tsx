import { ReactNode, useState } from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { Footer } from './Footer';
import MouseFollower from '../animations/MouseFollower';

export interface DashboardLayoutProps {
  children: ReactNode;
  title?: string;
  showSearch?: boolean;
  showUserMenu?: boolean;
  showSocials?: boolean;
  brandText?: string;
  defaultSidebarOpen?: boolean;
  defaultSidebarCollapsed?: boolean;
  activeItem?: string;
  className?: string;
  headerClassName?: string;
  sidebarClassName?: string;
  footerClassName?: string;
  contentClassName?: string;
}

export const DashboardLayout = ({
  children,
  title,
  showSearch = true,
  showUserMenu = true,
  showSocials = true,
  brandText,
  defaultSidebarOpen = false,
  defaultSidebarCollapsed = false,
  activeItem,
  className = '',
  headerClassName = '',
  sidebarClassName = '',
  footerClassName = '',
  contentClassName = '',
}: DashboardLayoutProps) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(defaultSidebarOpen);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(defaultSidebarCollapsed);

  const handleMenuToggle = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleSidebarClose = () => {
    setIsSidebarOpen(false);
  };

  const handleSidebarCollapse = (collapsed: boolean) => {
    setIsSidebarCollapsed(collapsed);
  };

  return (
    <div className={`min-h-screen bg-black text-white ${className}`} data-custom-cursor-mount>
      <MouseFollower />
      
      <div className="flex h-screen overflow-hidden">
        <Sidebar
          isOpen={isSidebarOpen}
          isCollapsed={isSidebarCollapsed}
          onCollapse={handleSidebarCollapse}
          onClose={handleSidebarClose}
          activeItem={activeItem}
          className={sidebarClassName}
        />

        <div className="flex flex-col flex-1 overflow-hidden">
          <Header
            title={title}
            showSearch={showSearch}
            showUserMenu={showUserMenu}
            onMenuToggle={handleMenuToggle}
            isSidebarOpen={isSidebarOpen}
            className={headerClassName}
          />

          <main className={`flex-1 overflow-y-auto relative z-10 ${contentClassName}`}>
            <div className="relative z-10">
              {children}
            </div>
          </main>

          <Footer
            showSocials={showSocials}
            brandText={brandText}
            className={footerClassName}
          />
        </div>
      </div>
    </div>
  );
};
