import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles } from 'lucide-react';

interface SplashScreenProps {
  onComplete?: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Add class to body to prevent scrolling and flashing
    document.body.classList.add('splash-active');
    
    // Auto hide after 3 seconds
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(() => {
        document.body.classList.remove('splash-active');
        onComplete?.();
      }, 800); // Wait for fade out animation
    }, 3000);

    return () => {
      clearTimeout(timer);
      document.body.classList.remove('splash-active');
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #134252 0%, #218089 50%, #134252 100%)',
            backgroundSize: '400% 400%',
          }}
        >
          {/* Animated Background Gradient */}
          <motion.div
            className="absolute inset-0"
            animate={{
              background: [
                'linear-gradient(135deg, #134252 0%, #218089 50%, #134252 100%)',
                'linear-gradient(135deg, #218089 0%, #ff5459 50%, #218089 100%)',
                'linear-gradient(135deg, #134252 0%, #218089 50%, #134252 100%)',
              ],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              backgroundSize: '400% 400%',
            }}
          />

          {/* Floating Particles */}
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-white/30 rounded-full"
              initial={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                scale: Math.random() * 0.5 + 0.5,
              }}
              animate={{
                y: [null, Math.random() * window.innerHeight],
                x: [null, Math.random() * window.innerWidth],
                opacity: [0.3, 0.6, 0.3],
                scale: [null, Math.random() * 1.5 + 0.5],
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}

          {/* Central Content */}
          <div className="relative z-10 flex flex-col items-center">
            {/* Outer Ring - Rotating */}
            <motion.div
              className="absolute"
              animate={{
                rotate: 360,
                scale: [1, 1.1, 1],
              }}
              transition={{
                rotate: {
                  duration: 3,
                  repeat: Infinity,
                  ease: 'linear',
                },
                scale: {
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                },
              }}
            >
              <div className="w-40 h-40 rounded-full border-4 border-white/20 border-t-white/60 border-r-cyan-400/60" />
            </motion.div>

            {/* Middle Ring - Counter Rotating */}
            <motion.div
              className="absolute"
              animate={{
                rotate: -360,
                scale: [1, 0.95, 1],
              }}
              transition={{
                rotate: {
                  duration: 4,
                  repeat: Infinity,
                  ease: 'linear',
                },
                scale: {
                  duration: 2.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                },
              }}
            >
              <div className="w-32 h-32 rounded-full border-4 border-cyan-400/30 border-b-white/60 border-l-teal-300/60" />
            </motion.div>

            {/* Inner Glow Circle */}
            <motion.div
              className="absolute w-24 h-24 rounded-full bg-white/10"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />

            {/* Icon Container with Pulse */}
            <motion.div
              className="relative w-20 h-20 flex items-center justify-center"
              animate={{
                scale: [1, 1.15, 1],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                scale: {
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                },
                rotate: {
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                },
              }}
            >
              {/* Sparkles Icon with Gradient */}
              <motion.div
                animate={{
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              >
                <Sparkles className="w-12 h-12 text-white drop-shadow-2xl" strokeWidth={2.5} />
              </motion.div>

              {/* Accent Dot */}
              <motion.div
                className="absolute top-0 right-0 w-3 h-3 bg-gradient-to-br from-pink-400 to-red-500 rounded-full"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [1, 0.7, 1],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            </motion.div>

            {/* Brand Text */}
            <motion.div
              className="mt-32"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">
                LandingPage<span className="text-cyan-300">.ec</span>
              </h1>
              <motion.p
                className="text-white/80 text-sm text-center"
                animate={{
                  opacity: [0.6, 1, 0.6],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                Creando tu experiencia...
              </motion.p>
            </motion.div>

            {/* Loading Bar */}
            <motion.div
              className="mt-8 w-64 h-1 bg-white/20 rounded-full overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <motion.div
                className="h-full bg-gradient-to-r from-cyan-400 via-white to-teal-400 rounded-full"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 2.5, ease: 'easeInOut' }}
              />
            </motion.div>
          </div>

          {/* Corner Accents */}
          <motion.div
            className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-cyan-400/20 to-transparent rounded-bl-full"
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <motion.div
            className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-teal-400/20 to-transparent rounded-tr-full"
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 1.5,
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}