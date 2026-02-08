import { useState } from 'react';
import { Header, Sidebar, Footer, Container } from './components/layout';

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
          <Container maxWidth="xl" padding="lg">
            <div className="glass-card p-8 space-y-6">
              <h2 className="text-3xl font-bold gradient-text">
                Welcome to the Cyberpunk Layout
              </h2>
              
              <p className="text-white/70 text-lg">
                This is a demo of the layout components with glass morphism effects
                and the Fire & Shadow color scheme.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="glass-card p-6 border-fire/20 fire-glow">
                  <h3 className="text-xl font-semibold text-fire mb-2">
                    Component Features
                  </h3>
                  <ul className="text-white/60 text-sm space-y-2">
                    <li>✓ Responsive design with Tailwind CSS</li>
                    <li>✓ Glass morphism effects</li>
                    <li>✓ Collapsible sidebar</li>
                    <li>✓ Glow effects on hover</li>
                    <li>✓ TypeScript with proper types</li>
                    <li>✓ Custom cursor mount points</li>
                  </ul>
                </div>
                
                <div className="glass-card p-6 border-fire/20 fire-glow">
                  <h3 className="text-xl font-semibold text-fire mb-2">
                    Color Scheme
                  </h3>
                  <ul className="text-white/60 text-sm space-y-2">
                    <li>✓ Fire accent: #FF6B35</li>
                    <li>✓ Shadow backgrounds: #000000/#0F0F0F</li>
                    <li>✓ Gradient text effects</li>
                    <li>✓ Lucide React icons</li>
                  </ul>
                </div>
              </div>
            </div>
          </Container>
        </main>
        
        <Footer />
      </div>
    </div>
  );
}

export default App;
