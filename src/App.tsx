import { useState } from 'react';
import { Header, Sidebar, Footer } from './components/layout';
import { ToastContainer } from './components/ui';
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
          <DashboardPage />
        </main>
        
        <Footer />
      </div>

      <ToastContainer />
    </div>
  );
}

export default App;
