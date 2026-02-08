import { useState } from 'react';
import { Header, Sidebar, Footer } from './components/layout';
import { ToastContainer } from './components/ui';
import { PageTransition } from './components/animations';
import DashboardPage from './app/page';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen bg-shadow-dark">
      <Sidebar
        isOpen={isSidebarOpen}
        isCollapsed={isSidebarCollapsed}
        onCollapse={setIsSidebarCollapsed}
        onClose={() => setIsSidebarOpen(false)}
      />
      
      <div className="flex flex-col flex-1 min-w-0">
        <Header
          onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)}
          isSidebarOpen={isSidebarOpen}
        />
        
        <main className="flex-1">
          <PageTransition
            duration={0.6}
            stiffness={100}
            damping={20}
            mass={1}
            initialY={20}
            exitY={-20}
          >
            <DashboardPage />
          </PageTransition>
        </main>
        
        <Footer />
      </div>

      <ToastContainer />
    </div>
  );
}

export default App;
