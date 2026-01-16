'use client'

import { motion } from 'framer-motion'
import { useAppContext } from './Providers'

interface AnimatedLogoProps {
  className?: string
}

export default function AnimatedLogo({ className = 'w-24 h-24' }: AnimatedLogoProps) {
  const { reduceMotion } = useAppContext()

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? {} : { scale: 0.8, opacity: 0 }}
      animate={reduceMotion ? {} : { scale: 1, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <svg
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        {/* Background glow */}
        <motion.circle
          cx="100"
          cy="100"
          r="95"
          fill="url(#glow-gradient)"
          initial={reduceMotion ? {} : { scale: 0, opacity: 0 }}
          animate={reduceMotion ? {} : { scale: 1, opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        />
        
        {/* Main circle */}
        <motion.circle
          cx="100"
          cy="100"
          r="85"
          fill="url(#main-gradient)"
          stroke="url(#stroke-gradient)"
          strokeWidth="4"
          initial={reduceMotion ? {} : { scale: 0 }}
          animate={reduceMotion ? {} : { scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        />
        
        {/* W letter with morphing animation */}
        <motion.path
          d="M50 70 L60 130 L80 90 L100 130 L110 70"
          stroke="#0B0B0E"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          initial={reduceMotion ? {} : { pathLength: 0, opacity: 0 }}
          animate={reduceMotion ? {} : { pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.5, ease: 'easeInOut' }}
        />
        
        {/* X letter with morphing animation */}
        <motion.g>
          <motion.path
            d="M120 90 L150 130"
            stroke="#0B0B0E"
            strokeWidth="8"
            strokeLinecap="round"
            initial={reduceMotion ? {} : { pathLength: 0, opacity: 0 }}
            animate={reduceMotion ? {} : { pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          />
          <motion.path
            d="M150 90 L120 130"
            stroke="#0B0B0E"
            strokeWidth="8"
            strokeLinecap="round"
            initial={reduceMotion ? {} : { pathLength: 0, opacity: 0 }}
            animate={reduceMotion ? {} : { pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          />
        </motion.g>
        
        {/* Accent dots with pulse */}
        <motion.circle
          cx="100"
          cy="155"
          r="6"
          fill="#FFB84D"
          initial={reduceMotion ? {} : { scale: 0 }}
          animate={reduceMotion ? {} : { scale: [0, 1.2, 1] }}
          transition={{ duration: 0.5, delay: 1.2 }}
        />
        
        {/* Decorative particles */}
        {[...Array(8)].map((_, i) => {
          const angle = (i * 360) / 8
          const x = 100 + Math.cos((angle * Math.PI) / 180) * 70
          const y = 100 + Math.sin((angle * Math.PI) / 180) * 70
          
          return (
            <motion.circle
              key={i}
              cx={x}
              cy={y}
              r="3"
              fill="#6AD1FF"
              initial={reduceMotion ? {} : { scale: 0, opacity: 0 }}
              animate={reduceMotion ? {} : { 
                scale: [0, 1, 0.8], 
                opacity: [0, 0.8, 0.6] 
              }}
              transition={{
                duration: 1,
                delay: 1 + i * 0.1,
                repeat: Infinity,
                repeatDelay: 2,
              }}
            />
          )
        })}
        
        <defs>
          <radialGradient id="glow-gradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFB84D" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#FFB84D" stopOpacity="0" />
          </radialGradient>
          
          <linearGradient id="main-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFD9E8" />
            <stop offset="50%" stopColor="#EBD6FF" />
            <stop offset="100%" stopColor="#6AD1FF" />
          </linearGradient>
          
          <linearGradient id="stroke-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFB84D" />
            <stop offset="100%" stopColor="#6AD1FF" />
          </linearGradient>
        </defs>
      </svg>
    </motion.div>
  )
}
