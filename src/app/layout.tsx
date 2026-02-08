import { ReactNode } from 'react';
import { DashboardLayout } from '@/components/layout';
import { ToastContainer } from '@/components/ui';
import { MouseFollower, PageTransition } from '@/components/animations';

export interface LayoutProps {
  children: ReactNode;
  useDashboardLayout?: boolean;
  route?: string;
  className?: string;
}

export const Layout = ({ 
  children, 
  useDashboardLayout = true,
  route = '/',
  className = '' 
}: LayoutProps) => {
  const shouldUseDashboardLayout = useDashboardLayout && !isExcludedRoute(route);

  const content = (
    <PageTransition
      duration={0.6}
      stiffness={100}
      damping={20}
      mass={1}
      initialY={20}
      exitY={-20}
    >
      {shouldUseDashboardLayout ? (
        <DashboardLayout className={className}>
          {children}
        </DashboardLayout>
      ) : (
        <div className={`min-h-screen bg-shadow-dark ${className}`}>
          {children}
        </div>
      )}
    </PageTransition>
  );

  return (
    <>
      <MouseFollower />
      {content}
      <ToastContainer />
    </>
  );
};

function isExcludedRoute(route: string): boolean {
  const excludedRoutes = ['/login', '/register', '/404', '/error'];
  return excludedRoutes.some(excluded => route.startsWith(excluded));
}

export default Layout;
