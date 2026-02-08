# Cyberpunk Layout Components

A collection of React layout components with a cyberpunk aesthetic featuring glass morphism effects and the Fire & Shadow color scheme.

## Components

### Header
Navigation header with:
- Fire & Shadow color scheme (#FF6B35 on #000000/#0F0F0F)
- Glow effects on hover
- Responsive navigation menu
- Mobile menu toggle
- Lucide React icons

### Sidebar
Collapsible sidebar with:
- Glass morphism effects
- Expandable/collapsible state
- Status indicators with badges
- System status widget
- Mobile overlay
- Smooth transitions

### Footer
Minimal footer with:
- Brand identity
- Social media links
- Copyright information
- Consistent styling

### Container
Content wrapper with:
- Configurable max-width constraints (sm, md, lg, xl, 2xl, full)
- Flexible padding options (none, sm, md, lg)
- Responsive design
- Centered content

## Features

- ✨ Full TypeScript support with proper prop types
- 🎨 Cyberpunk aesthetic with glass morphism
- 🔥 Fire & Shadow color scheme
- ✨ Glow effects on interactive elements
- 📱 Fully responsive design with Tailwind CSS v4
- 🎯 Custom cursor mount points via `data-custom-cursor-mount` attributes
- ⚡ Lucide React icons throughout

## CSS Classes

### gradient-text
Creates an animated gradient text effect in fire colors:
```tsx
<h1 className="gradient-text">Title</h1>
```

### glass-card
Applies glass morphism effect with backdrop blur:
```tsx
<div className="glass-card">Content</div>
```

### glow-effect
Adds hover glow animations:
```tsx
<button className="glow-effect">Button</button>
```

### fire-glow
Box shadow glow effect in fire color:
```tsx
<div className="fire-glow">Content</div>
```

## Custom Cursor Integration

All components include `data-custom-cursor-mount` attributes on their root elements, preparing them for future custom cursor animations.

## Usage

```tsx
import { Header, Sidebar, Footer, Container } from './components/layout';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  return (
    <div className="flex min-h-screen">
      <Sidebar 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      <div className="flex flex-col flex-1">
        <Header onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)} />
        <main className="flex-1">
          <Container maxWidth="xl" padding="lg">
            {/* Your content */}
          </Container>
        </main>
        <Footer />
      </div>
    </div>
  );
}
```

## Development

```bash
npm install
npm run dev
```

## Tech Stack

- React 18
- TypeScript
- Tailwind CSS v4
- Vite
- Lucide React Icons
