import { MouseFollower, MagneticButton } from '../animations';
import { Button, Card, InteractiveCard } from '../ui';
import { Sparkles, Zap, Rocket } from 'lucide-react';

export default function MicroInteractionsDemo() {
  return (
    <div className="min-h-screen bg-black p-8 space-y-12">
      <MouseFollower />
      
      <section className="space-y-4">
        <h2 className="text-3xl font-bold gradient-text">Custom Cursor Follower</h2>
        <p className="text-gray-400">Move your mouse to see the glowing orange cursor with spring physics</p>
      </section>

      <section className="space-y-4">
        <h2 className="text-3xl font-bold gradient-text">Magnetic Buttons</h2>
        <p className="text-gray-400">Hover near buttons to see them attracted to your cursor</p>
        <div className="flex flex-wrap gap-4">
          <Button magnetic variant="primary" cyber>
            <Sparkles className="w-4 h-4 mr-2" />
            Magnetic Primary
          </Button>
          <Button magnetic variant="secondary">
            <Zap className="w-4 h-4 mr-2" />
            Magnetic Secondary
          </Button>
          <MagneticButton
            className="px-4 py-2 bg-fire text-white rounded-lg font-medium"
            strength={0.4}
            maxDistance={120}
          >
            <Rocket className="w-4 h-4 inline mr-2" />
            Custom Magnetic
          </MagneticButton>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-3xl font-bold gradient-text">Click Ripple Effects</h2>
        <p className="text-gray-400">Click on buttons and cards to see ripple animations</p>
        <div className="flex flex-wrap gap-4">
          <Button variant="primary">
            Click for Ripple
          </Button>
          <Button variant="secondary" magnetic>
            Magnetic + Ripple
          </Button>
          <Button variant="ghost" cyber>
            Cyber Ripple
          </Button>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-3xl font-bold gradient-text">3D Card Tilt Effects</h2>
        <p className="text-gray-400">Move your mouse over cards to see 3D tilt animations</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card tilt>
            <h3 className="text-xl font-bold text-fire mb-2">Basic Tilt</h3>
            <p className="text-gray-300">Hover over this card to see the 3D tilt effect based on your mouse position.</p>
          </Card>
          
          <Card tilt hover>
            <h3 className="text-xl font-bold text-fire mb-2">Tilt + Glow</h3>
            <p className="text-gray-300">This card combines tilt with a glowing hover effect.</p>
          </Card>
          
          <InteractiveCard>
            <h3 className="text-xl font-bold text-fire mb-2">Full Interactive</h3>
            <p className="text-gray-300">Click for ripples, hover for tilt, and see the spotlight effect!</p>
          </InteractiveCard>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-3xl font-bold gradient-text">Combined Effects</h2>
        <p className="text-gray-400">Experience multiple micro-interactions working together</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InteractiveCard maxRotation={20} scale={1.05}>
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-fire/20 rounded-full flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-fire" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-fire">Enhanced Card</h3>
                <p className="text-gray-300">3D tilt + spotlight + ripples</p>
              </div>
            </div>
            <Button magnetic variant="primary" className="mt-4 w-full" cyber>
              Magnetic Button Inside
            </Button>
          </InteractiveCard>

          <InteractiveCard maxRotation={10} scale={1.03} rippleColor="bg-fire/30">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-fire/20 rounded-full flex items-center justify-center">
                <Rocket className="w-8 h-8 text-fire" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-fire">Smooth Interactions</h3>
                <p className="text-gray-300">Optimized with GPU acceleration</p>
              </div>
            </div>
            <Button magnetic variant="secondary" className="mt-4 w-full">
              Try Me!
            </Button>
          </InteractiveCard>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-3xl font-bold gradient-text">Performance Notes</h2>
        <Card padding="lg">
          <ul className="space-y-2 text-gray-300">
            <li className="flex items-start">
              <Zap className="w-5 h-5 text-fire mr-2 mt-1 flex-shrink-0" />
              <span>All animations use <code className="text-fire">transform</code> and <code className="text-fire">opacity</code> properties for GPU acceleration</span>
            </li>
            <li className="flex items-start">
              <Zap className="w-5 h-5 text-fire mr-2 mt-1 flex-shrink-0" />
              <span>Framer Motion's <code className="text-fire">useMotionValue</code> and <code className="text-fire">useSpring</code> provide smooth physics-based animations</span>
            </li>
            <li className="flex items-start">
              <Zap className="w-5 h-5 text-fire mr-2 mt-1 flex-shrink-0" />
              <span>Custom cursor follower uses spring physics with configurable damping and stiffness</span>
            </li>
            <li className="flex items-start">
              <Zap className="w-5 h-5 text-fire mr-2 mt-1 flex-shrink-0" />
              <span>Ripple effects are automatically cleaned up after animation completes</span>
            </li>
            <li className="flex items-start">
              <Zap className="w-5 h-5 text-fire mr-2 mt-1 flex-shrink-0" />
              <span>3D tilt effects use <code className="text-fire">transform-style: preserve-3d</code> for realistic depth</span>
            </li>
          </ul>
        </Card>
      </section>
    </div>
  );
}
