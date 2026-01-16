import Link from 'next/link'
import Logo from '@/components/Logo'

const footerLinks = {
  product: [
    { name: 'Funcionalidades', href: '/funcionalidades' },
    { name: 'Como Funciona', href: '/como-funciona' },
    { name: 'Demo', href: '/demo' },
    { name: 'Preços', href: '/precos' },
  ],
  company: [
    { name: 'Sobre', href: '/sobre' },
    { name: 'Contato', href: '/contato' },
    { name: 'Blog', href: '/blog' },
  ],
  resources: [
    { name: 'Documentação', href: '/docs' },
    { name: 'API', href: '/docs/api' },
    { name: 'Suporte', href: '/contato' },
  ],
  legal: [
    { name: 'Privacidade', href: '/privacidade' },
    { name: 'Termos', href: '/termos' },
    { name: 'Cookies', href: '/cookies' },
  ],
}

const socialLinks = [
  { name: 'Twitter', href: 'https://twitter.com/wynxapp', icon: '𝕏' },
  { name: 'LinkedIn', href: 'https://linkedin.com/company/wynx', icon: 'in' },
  { name: 'GitHub', href: 'https://github.com/wynx', icon: 'gh' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gradient-to-br from-pink-100 via-purple-100 to-white border-t border-purple-200">
      <div className="container-custom px-4 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 mb-12">
          {/* Logo & Tagline */}
          <div className="col-span-2">
            <Link href="/" className="inline-flex items-center gap-2 mb-4">
              <Logo className="w-10 h-10" />
              <span className="text-2xl font-display font-bold text-black">WYNX</span>
            </Link>
            <p className="text-sm text-black/70 mb-4">
              Estoque que vende.
            </p>
            <p className="text-xs text-black/60">
              Controle em tempo real. Descrições que convertem.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="font-semibold text-black mb-3">Produto</h3>
            <ul className="space-y-2">
              {footerLinks.product.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-black/70 hover:text-accent-1 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-black mb-3">Empresa</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-black/70 hover:text-accent-1 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold text-black mb-3">Recursos</h3>
            <ul className="space-y-2">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-black/70 hover:text-accent-1 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold text-black mb-3">Legal</h3>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-black/70 hover:text-accent-1 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-purple-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-black/60">
            © {currentYear} WYNX. Todos os direitos reservados.
          </p>
          
          <div className="flex items-center gap-6">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-black/70 hover:text-accent-1 transition-colors font-mono text-sm"
                aria-label={link.name}
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
