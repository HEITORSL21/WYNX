'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { useAppContext } from '@/components/Providers'
import Logo from '@/components/Logo'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Funcionalidades', href: '/funcionalidades' },
  { name: 'Como Funciona', href: '/como-funciona' },
  { name: 'Demo', href: '/demo' },
  { name: 'Preços', href: '/precos' },
  { name: 'Sobre', href: '/sobre' },
  { name: 'Docs', href: '/docs' },
  { name: 'Contato', href: '/contato' },
]

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { reduceMotion, toggleReduceMotion } = useAppContext()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/90 backdrop-blur-md shadow-md' : 'bg-transparent'
      }`}
    >
      <nav className="container-custom px-4 md:px-8 py-4" aria-label="Navegação principal">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <Logo className="w-10 h-10 transition-transform group-hover:scale-110" />
            <span className="text-2xl font-display font-bold text-black">WYNX</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-black hover:text-accent-1 transition-colors relative group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent-1 transition-all group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* CTA & Motion Toggle */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={toggleReduceMotion}
              className="text-xs text-black/60 hover:text-black transition-colors"
              aria-label={reduceMotion ? 'Ativar animações' : 'Reduzir animações'}
              title={reduceMotion ? 'Ativar animações' : 'Reduzir animações'}
            >
              {reduceMotion ? '🎬 Ativar' : '⏸️ Reduzir'}
            </button>
            <Link
              href="/demo"
              className="btn-primary"
            >
              Testar grátis
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-black"
            aria-label="Menu"
            aria-expanded={isMobileMenuOpen}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMobileMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden overflow-hidden"
            >
              <div className="pt-4 pb-3 space-y-3">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="block px-3 py-2 text-base font-medium text-black hover:text-accent-1 hover:bg-pink-100/50 rounded-md transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="pt-3 border-t border-pink-100">
                  <button
                    onClick={toggleReduceMotion}
                    className="w-full text-left px-3 py-2 text-sm text-black/60 hover:text-black"
                  >
                    {reduceMotion ? '🎬 Ativar animações' : '⏸️ Reduzir animações'}
                  </button>
                  <Link
                    href="/demo"
                    className="block mt-2 btn-primary text-center"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Testar grátis
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}
