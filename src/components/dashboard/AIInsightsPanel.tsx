import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Sparkles, AlertCircle, Zap, Shield, TrendingUp } from 'lucide-react';
import { useState } from 'react';
import { useUIStore } from '@/store/uiStore';
import { useTypewriter } from '@/hooks/useTypewriter';
import type { AIInsight } from '@/store/uiStore';

const categoryIcons = {
  performance: TrendingUp,
  security: Shield,
  optimization: Zap,
  recommendation: AlertCircle,
};

const priorityColors = {
  low: 'text-blue-400 border-blue-400/30',
  medium: 'text-yellow-400 border-yellow-400/30',
  high: 'text-orange-400 border-orange-400/30',
  critical: 'text-fire border-fire/30',
};

const InsightCard = ({ insight, isActive }: { insight: AIInsight; isActive: boolean }) => {
  const Icon = categoryIcons[insight.category];

  return <InsightCardContent insight={insight} isActive={isActive} Icon={Icon} />;
};

const InsightCardContent = ({ insight, isActive, Icon }: { insight: AIInsight; isActive: boolean; Icon: typeof TrendingUp }) => {
  const { displayedText } = useTypewriter({
    text: isActive ? insight.content : '',
    speed: 30,
    delay: 200,
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="glass-card p-6 border border-fire/20"
      data-custom-cursor-mount
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-fire/10 border border-fire/20">
            <Icon className="w-5 h-5 text-fire" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">{insight.title}</h3>
            <p className="text-xs text-white/60 mt-1">
              {new Date(insight.timestamp).toLocaleString()}
            </p>
          </div>
        </div>
        <span
          className={`px-3 py-1 text-xs font-semibold rounded-full border uppercase ${
            priorityColors[insight.priority]
          }`}
        >
          {insight.priority}
        </span>
      </div>
      
      <div className="text-white/80 leading-relaxed min-h-[120px]">
        {displayedText}
        {!displayedText && <span className="animate-pulse">Loading insight...</span>}
        {displayedText && displayedText.length < insight.content.length && (
          <motion.span
            className="inline-block w-2 h-4 bg-fire ml-1"
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.5, repeat: Infinity }}
          />
        )}
      </div>
      
      <div className="mt-4 pt-4 border-t border-white/10">
        <span className="text-xs text-white/40 uppercase tracking-wider">
          {insight.category}
        </span>
      </div>
    </motion.div>
  );
};

const RippleButton = ({ onClick, children, className = '' }: { onClick: () => void; children: React.ReactNode; className?: string }) => {
  const [ripples, setRipples] = useState<Array<{ x: number; y: number; id: number }>>([]);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();
    
    setRipples((prev) => [...prev, { x, y, id }]);
    
    setTimeout(() => {
      setRipples((prev) => prev.filter((ripple) => ripple.id !== id));
    }, 600);
    
    onClick();
  };

  return (
    <button
      onClick={handleClick}
      className={`relative overflow-hidden ${className}`}
    >
      {children}
      {ripples.map((ripple) => (
        <motion.span
          key={ripple.id}
          className="absolute rounded-full bg-white/30"
          style={{
            left: ripple.x - 100,
            top: ripple.y - 100,
          }}
          initial={{ width: 0, height: 0, opacity: 1 }}
          animate={{ width: 200, height: 200, opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      ))}
    </button>
  );
};

export const AIInsightsPanel = () => {
  const { isAIInsightsPanelOpen, closeAIInsightsPanel, aiInsights } = useUIStore();
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % aiInsights.length);
  };

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + aiInsights.length) % aiInsights.length);
  };

  const handleClose = () => {
    closeAIInsightsPanel();
    setTimeout(() => setCurrentIndex(0), 300);
  };

  return (
    <AnimatePresence>
      {isAIInsightsPanelOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            onClick={handleClose}
            data-custom-cursor-mount
          />
          
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full md:w-[480px] lg:w-[560px] bg-shadow-dark border-l border-fire/20 shadow-2xl z-50 flex flex-col"
            data-custom-cursor-mount
          >
            <div className="glass-card border-b border-fire/20 p-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  className="p-2 rounded-lg bg-fire/10 border border-fire/20"
                >
                  <Sparkles className="w-6 h-6 text-fire" />
                </motion.div>
                <div>
                  <h2 className="text-xl font-bold gradient-text">AI Insights</h2>
                  <p className="text-xs text-white/60 mt-1">
                    Intelligent analysis & recommendations
                  </p>
                </div>
              </div>
              
              <RippleButton
                onClick={handleClose}
                className="p-2 rounded-lg text-white/60 hover:text-fire hover:bg-white/5 transition-all fire-glow"
              >
                <X className="w-6 h-6" />
              </RippleButton>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              <AnimatePresence mode="wait">
                <div key={aiInsights[currentIndex].id}>
                  <InsightCard
                    insight={aiInsights[currentIndex]}
                    isActive={true}
                  />
                </div>
              </AnimatePresence>
            </div>

            <div className="glass-card border-t border-fire/20 p-6">
              <div className="flex items-center justify-between">
                <button
                  onClick={handlePrevious}
                  disabled={aiInsights.length <= 1}
                  className="p-3 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-all fire-glow group"
                >
                  <ChevronLeft className="w-5 h-5 text-white/60 group-hover:text-fire transition-colors" />
                </button>

                <div className="flex items-center gap-2">
                  {aiInsights.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentIndex(index)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        index === currentIndex
                          ? 'bg-fire w-8'
                          : 'bg-white/20 hover:bg-white/40'
                      }`}
                      aria-label={`Go to insight ${index + 1}`}
                    />
                  ))}
                </div>

                <button
                  onClick={handleNext}
                  disabled={aiInsights.length <= 1}
                  className="p-3 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-all fire-glow group"
                >
                  <ChevronRight className="w-5 h-5 text-white/60 group-hover:text-fire transition-colors" />
                </button>
              </div>

              <div className="mt-4 text-center">
                <span className="text-sm text-white/60">
                  {currentIndex + 1} of {aiInsights.length}
                </span>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export const AIInsightsFAB = () => {
  const { toggleAIInsightsPanel } = useUIStore();

  return (
    <motion.button
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleAIInsightsPanel}
      className="fixed bottom-8 right-8 p-4 rounded-full bg-gradient-to-br from-fire to-orange-600 shadow-2xl z-30 fire-glow group"
      data-custom-cursor-mount
    >
      <motion.div
        animate={{ rotate: [0, 10, -10, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
      >
        <Sparkles className="w-6 h-6 text-white" />
      </motion.div>
      
      <motion.div
        className="absolute inset-0 rounded-full bg-fire"
        initial={{ scale: 1, opacity: 0.5 }}
        animate={{ scale: 1.5, opacity: 0 }}
        transition={{ duration: 1.5, repeat: Infinity }}
      />
    </motion.button>
  );
};
