"use client";

import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { Star, Zap, Sparkles, CheckCircle2 } from 'lucide-react';

interface Floating3DCardProps {
  position?: 'left' | 'right' | 'top';
  className?: string;
}

export default function Floating3DCard({ position = 'right', className = '' }: Floating3DCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const shouldReduceMotion = useReducedMotion();

  // Motion values for smooth 60fps animations
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  // Spring values for smooth interpolation
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), {
    stiffness: 150,
    damping: 20
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), {
    stiffness: 150,
    damping: 20
  });

  // Scale spring for hover effect
  const scale = useSpring(1, {
    stiffness: 200,
    damping: 15
  });

  // Floating animation
  const floatingY = useSpring(0, {
    stiffness: 100,
    damping: 20
  });

  // Glow intensity
  const glowIntensity = useSpring(0, {
    stiffness: 200,
    damping: 20
  });

  useEffect(() => {
    // Set initial dimensions
    if (cardRef.current) {
      const { width, height } = cardRef.current.getBoundingClientRect();
      setDimensions({ width, height });
    }

    // Floating animation
    const interval = setInterval(() => {
      if (!isHovering && !shouldReduceMotion) {
        floatingY.set(Math.sin(Date.now() / 2000) * 15);
      }
    }, 16);

    return () => clearInterval(interval);
  }, [isHovering, shouldReduceMotion, floatingY]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || shouldReduceMotion) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    setMousePosition({ x, y });
    mouseX.set(x - 0.5);
    mouseY.set(y - 0.5);
  };

  const handleMouseEnter = () => {
    if (shouldReduceMotion) return;
    setIsHovering(true);
    scale.set(1.03);
    glowIntensity.set(1);
    floatingY.set(0);
  };

  const handleMouseLeave = () => {
    if (shouldReduceMotion) return;
    setIsHovering(false);
    scale.set(1);
    glowIntensity.set(0);
    
    // Smooth reset
    mouseX.set(0);
    mouseY.set(0);
  };

  const positionClasses = {
    left: 'md:left-0 md:top-1/2 md:-translate-y-1/2',
    right: 'md:right-0 md:top-1/2 md:-translate-y-1/2',
    top: 'md:top-0 md:left-1/2 md:-translate-x-1/2'
  };

  return (
    <div 
      className={`relative w-full md:w-auto ${positionClasses[position]} ${className}`}
      aria-hidden="true"
    >
      {/* Ambient glow effect */}
      <motion.div
        className="absolute -inset-6 rounded-3xl bg-gradient-to-r from-accent-1/20 to-accent-2/20 blur-2xl"
        animate={{
          opacity: shouldReduceMotion ? 0 : glowIntensity.get() * 0.3
        }}
        transition={{ duration: 0.3 }}
      />
      
      {/* Floating badge */}
      <motion.div
        className="absolute -top-3 -right-3 z-20"
        animate={{ y: shouldReduceMotion ? 0 : floatingY.get() * 0.5 }}
        transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
      >
        <div className="bg-gradient-to-r from-accent-1 to-accent-2 text-black text-xs font-bold px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
          <Sparkles className="w-3 h-3" />
          POPULAR
        </div>
      </motion.div>

      {/* Main 3D Card */}
      <motion.div
        ref={cardRef}
        className="relative w-80 h-96 cursor-pointer perspective-1200"
        style={{
          rotateX,
          rotateY,
          scale,
          y: floatingY
        }}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        {/* Card background with gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-3xl shadow-2xl overflow-hidden">
          {/* Animated gradient overlay */}
          <motion.div
            className="absolute inset-0 opacity-30"
            animate={{
              background: [
                'radial-gradient(circle at 20% 50%, rgba(255, 184, 77, 0.2) 0%, transparent 50%)',
                'radial-gradient(circle at 80% 50%, rgba(106, 209, 255, 0.2) 0%, transparent 50%)',
                'radial-gradient(circle at 20% 50%, rgba(255, 184, 77, 0.2) 0%, transparent 50%)',
              ]
            }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          
          {/* Shimmer effect */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              style={{ opacity: shouldReduceMotion ? 0 : 0.3 }}
            />
          </div>

          {/* Subtle grid pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
              backgroundSize: '40px 40px'
            }} />
          </div>

          {/* Card content */}
          <div className="relative z-10 p-8 h-full flex flex-col justify-between">
            {/* Header */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-accent-1 to-accent-2 flex items-center justify-center">
                    <Zap className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-display font-bold text-white">Wynx Pro</h3>
                    <p className="text-gray-400 text-sm">Plano Premium</p>
                  </div>
                </div>
                <motion.div
                  animate={{ rotate: shouldReduceMotion ? 0 : 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <Sparkles className="w-6 h-6 text-accent-1" />
                </motion.div>
              </div>

              {/* Price highlight */}
              <div className="mb-8">
                <div className="text-5xl font-bold text-white mb-2">
                  <span className="bg-gradient-to-r from-accent-1 to-accent-2 bg-clip-text text-transparent">
                    R$ 499
                  </span>
                </div>
                <p className="text-gray-400">/mês no plano anual</p>
                <div className="mt-2 text-sm text-green-400 font-medium">
                  Economize 20% • 2 meses grátis
                </div>
              </div>
            </div>

            {/* Features list */}
            <div className="space-y-4">
              {[
                "Dashboard inteligente premium",
                "Auditorias em tempo real",
                "Relatórios preditivos",
                "Suporte 24/7 dedicado",
                "Integrações ilimitadas"
              ].map((feature, index) => (
                <motion.div
                  key={feature}
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <CheckCircle2 className="w-5 h-5 text-accent-1 flex-shrink-0" />
                  <span className="text-gray-300 text-sm">{feature}</span>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.div
              className="mt-8"
              whileHover={{ scale: shouldReduceMotion ? 1 : 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <button className="w-full py-3 bg-gradient-to-r from-accent-1 to-accent-2 text-black font-bold rounded-xl shadow-lg hover:shadow-accent-1/30 transition-all">
                Escolher Plano
              </button>
            </motion.div>
          </div>

          {/* Edge glow */}
          <div className="absolute inset-0 rounded-3xl border border-white/10 pointer-events-none" />
          <motion.div
            className="absolute inset-0 rounded-3xl border-2 pointer-events-none"
            style={{
              borderImage: 'linear-gradient(45deg, var(--accent-1), var(--accent-2)) 1',
              opacity: shouldReduceMotion ? 0.3 : glowIntensity.get()
            }}
          />
        </div>

        {/* Subtle shadow that follows mouse */}
        <motion.div
          className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-accent-1/10 to-accent-2/10 blur-xl"
          style={{
            x: mouseX.get() * 20,
            y: mouseY.get() * 20,
            opacity: shouldReduceMotion ? 0 : glowIntensity.get() * 0.5
          }}
        />
      </motion.div>
    </div>
  );
}
