'use client'

import { motion } from 'framer-motion'
import { useAppContext } from './Providers'

interface LogoProps {
  className?: string
}

export default function Logo({ className = 'w-12 h-12' }: LogoProps) {
  const { reduceMotion } = useAppContext()

  return (
    <motion.svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      initial={reduceMotion ? {} : { opacity: 0, scale: 0.8 }}
      animate={reduceMotion ? {} : { opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {/* Background circle */}
      <motion.circle
        cx="50"
        cy="50"
        r="48"
        fill="url(#logo-gradient)"
        initial={reduceMotion ? {} : { scale: 0 }}
        animate={reduceMotion ? {} : { scale: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      />
      
      {/* W letter stylized */}
      <motion.path
        d="M25 30 L32 60 L40 40 L48 60 L55 30"
        stroke="#0B0B0E"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        initial={reduceMotion ? {} : { pathLength: 0 }}
        animate={reduceMotion ? {} : { pathLength: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      />
      
      {/* X letter stylized */}
      <motion.path
        d="M60 45 L75 60 M75 45 L60 60"
        stroke="#0B0B0E"
        strokeWidth="4"
        strokeLinecap="round"
        initial={reduceMotion ? {} : { pathLength: 0 }}
        animate={reduceMotion ? {} : { pathLength: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
      />
      
      {/* Accent dot */}
      <motion.circle
        cx="50"
        cy="75"
        r="4"
        fill="#FFB84D"
        initial={reduceMotion ? {} : { scale: 0 }}
        animate={reduceMotion ? {} : { scale: 1 }}
        transition={{ duration: 0.3, delay: 0.7 }}
      />
      
      <defs>
        <linearGradient id="logo-gradient" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFD9E8" />
          <stop offset="100%" stopColor="#EBD6FF" />
        </linearGradient>
      </defs>
    </motion.svg>
  )
}
