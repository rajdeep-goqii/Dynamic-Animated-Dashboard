import { useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Header, Sidebar, Footer } from './components/layout';
import { ToastContainer } from './components/ui';
import { PageTransition } from './components/animations';
import LandingPage from './app/page';
import DashboardPage from './app/dashboard/page';
import AnalyticsPage from './app/analytics/page';
import RealtimePage from './app/realtime/page';
import ThreeDPage from './app/3d/page';

function AppContent() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const location = useLocation();

  return (
    <div className="flex min-h-screen bg-shadow-dark">
      <Sidebar
        isOpen={isSidebarOpen}
        isCollapsed={isSidebarCollapsed}
        onCollapse={setIsSidebarCollapsed}
        onClose={() => setIsSidebarOpen(false)}
        activeItem={location.pathname.slice(1) || 'dashboard'}
      />
      
      <div className="flex flex-col flex-1 min-w-0">
        <Header
          onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)}
          isSidebarOpen={isSidebarOpen}
        />
        
        <main className="flex-1">
          <PageTransition
            key={location.pathname}
            duration={0.6}
            stiffness={100}
            damping={20}
            mass={1}
            initialY={20}
            exitY={-20}
          >
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/analytics" element={<AnalyticsPage />} />
              <Route path="/realtime" element={<RealtimePage />} />
              <Route path="/3d" element={<ThreeDPage />} />
            </Routes>
          </PageTransition>
        </main>
        
        <Footer />
      </div>

      <ToastContainer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
