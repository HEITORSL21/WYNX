'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'

export default function CookieConsent() {
  const [showConsent, setShowConsent] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('wynx-cookie-consent')
    if (!consent) {
      setTimeout(() => setShowConsent(true), 1000)
    }
  }, [])

  const acceptCookies = () => {
    localStorage.setItem('wynx-cookie-consent', 'accepted')
    setShowConsent(false)
    // Aqui você pode ativar analytics/tracking
  }

  const declineCookies = () => {
    localStorage.setItem('wynx-cookie-consent', 'declined')
    setShowConsent(false)
  }

  return (
    <AnimatePresence>
      {showConsent && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6"
        >
          <div className="container-custom max-w-4xl mx-auto">
            <div className="glass rounded-2xl p-6 shadow-lg">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex-1">
                  <h3 className="font-semibold text-black mb-2">
                    🍪 Cookies e Privacidade
                  </h3>
                  <p className="text-sm text-black/70">
                    Usamos cookies para melhorar sua experiência. Analytics está desativado por padrão.{' '}
                    <Link href="/privacidade" className="text-accent-1 hover:underline">
                      Saiba mais
                    </Link>
                  </p>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={declineCookies}
                    className="px-4 py-2 text-sm font-medium text-black hover:text-accent-1 transition-colors"
                  >
                    Recusar
                  </button>
                  <button
                    onClick={acceptCookies}
                    className="btn-primary"
                  >
                    Aceitar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
