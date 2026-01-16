'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, AlertCircle, Loader2, Mail, Phone, Clock, MapPin } from 'lucide-react';

interface FormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
  consent?: string;
}

export default function ContatoClient() {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: '',
  });
  
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [honeypot, setHoneypot] = useState('');
  
  const successId = useRef<string>('');
  
  // Restaurar e-mail do localStorage
  useEffect(() => {
    const savedEmail = localStorage.getItem('wynx_contact_email');
    if (savedEmail) {
      setFormData(prev => ({ ...prev, email: savedEmail }));
    }
  }, []);

  const validateEmail = (email: string): boolean => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Nome é obrigatório';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'E-mail é obrigatório';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Por favor, insira um e-mail válido';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Mensagem é obrigatória';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'A mensagem deve ter pelo menos 10 caracteres';
    }
    
    if (!consent) {
      newErrors.consent = 'Você precisa aceitar os termos';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Limpar erro quando o usuário começar a digitar
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Verificar honeypot
    if (honeypot) {
      return;
    }
    
    if (!validateForm()) {
      return;
    }
    
    setLoading(true);
    setErrors({});
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          honeypot,
        }),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Erro ao enviar mensagem');
      }
      
      // Enviar evento de analytics
      try {
        await fetch('/api/analytics/event', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            event: 'contact_submitted',
            formId: 'contact_page',
            email: formData.email,
            subject: formData.subject || 'Sem assunto',
            timestamp: new Date().toISOString(),
          }),
        });
      } catch (analyticsError) {
        console.warn('Failed to send analytics:', analyticsError);
      }
      
      // Salvar e-mail para futuro uso
      localStorage.setItem('wynx_contact_email', formData.email);
      successId.current = data.id;
      setIsSuccess(true);
      
      // Resetar formulário após sucesso
      setFormData({
        name: '',
        email: formData.email, // Manter e-mail
        phone: '',
        company: '',
        subject: '',
        message: '',
      });
      setConsent(false);
      
      // Scroll para topo para ver mensagem de sucesso
      window.scrollTo({ top: 0, behavior: 'smooth' });
      
    } catch (error) {
      setErrors({
        consent: error instanceof Error ? error.message : 'Erro ao enviar mensagem. Tente novamente.',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: localStorage.getItem('wynx_contact_email') || '',
      phone: '',
      company: '',
      subject: '',
      message: '',
    });
    setConsent(false);
    setErrors({});
    setIsSuccess(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      handleSubmit(e as any);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-accent-1/5 to-accent-2/5" />
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="text-gradient">Entre em Contato</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Tem dúvidas, precisa de suporte ou quer conhecer melhor o Wynx?
              Nossa equipe está pronta para ajudar.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#formulario"
                className="btn-primary px-8 py-3 rounded-lg font-semibold text-white shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                Enviar Mensagem
              </a>
              <Link
                href="/faq"
                className="btn-secondary px-8 py-3 rounded-lg font-semibold border-2 border-gray-200 hover:border-accent-1 transition-colors duration-300"
              >
                Ver FAQ
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 md:py-20">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Contact Information Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-1"
            >
              <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100 sticky top-8">
                <h2 className="text-2xl font-bold mb-6 text-gray-900">
                  Informações de Contato
                </h2>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-accent-1/10 p-3 rounded-lg">
                      <Mail className="w-6 h-6 text-accent-1" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">E-mail</h3>
                      <a
                        href="mailto:heitorsilvalima21@gmail.com"
                        className="text-gradient hover:opacity-80 transition-opacity duration-300 mt-1 block"
                      >
                        heitorsilvalima21@gmail.com
                      </a>
                      <p className="text-sm text-gray-500 mt-2">
                        Respondemos em até 24h
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="bg-accent-2/10 p-3 rounded-lg">
                      <Phone className="w-6 h-6 text-accent-2" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Telefone/WhatsApp</h3>
                      <a
                        href="https://wa.me/5589994386200"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gradient hover:opacity-80 transition-opacity duration-300 mt-1 block"
                      >
                        +55 89 99438-6200
                      </a>
                      <p className="text-sm text-gray-500 mt-2">
                        Atendimento via WhatsApp
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="bg-purple-100 p-3 rounded-lg">
                      <Clock className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Horário de Atendimento</h3>
                      <p className="text-gray-700 mt-1">
                        Segunda a Sexta
                      </p>
                      <p className="text-gray-600">09:00 – 18:00</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <MapPin className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Localização</h3>
                      <p className="text-gray-700 mt-1">
                        Brasil • Remoto
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8 pt-8 border-t border-gray-200">
                  <h3 className="font-semibold text-gray-900 mb-4">Links Rápidos</h3>
                  <div className="space-y-3">
                    <Link
                      href="/faq"
                      className="flex items-center justify-between text-gray-600 hover:text-accent-1 transition-colors duration-300 group"
                    >
                      <span>Perguntas Frequentes</span>
                      <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                    </Link>
                    <Link
                      href="/planos"
                      className="flex items-center justify-between text-gray-600 hover:text-accent-1 transition-colors duration-300 group"
                    >
                      <span>Ver Planos</span>
                      <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                    </Link>
                    <Link
                      href="/suporte"
                      className="flex items-center justify-between text-gray-600 hover:text-accent-1 transition-colors duration-300 group"
                    >
                      <span>Suporte Técnico</span>
                      <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="lg:col-span-2"
              id="formulario"
            >
              <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
                <AnimatePresence>
                  {isSuccess && (
                    <motion.div
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      role="status"
                      aria-live="polite"
                      className="mb-8 p-6 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl"
                    >
                      <div className="flex items-start gap-4">
                        <CheckCircle className="w-8 h-8 text-green-600 flex-shrink-0" />
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold text-green-900 mb-2">
                            Mensagem Enviada com Sucesso!
                          </h3>
                          <p className="text-green-800 mb-4">
                            Obrigado pelo seu contato. Recebemos sua mensagem (ID: {successId.current}) e 
                            entraremos em contato em breve.
                          </p>
                          <div className="flex flex-wrap gap-3">
                            <button
                              onClick={() => router.push('/')}
                              className="btn-primary px-6 py-2 rounded-lg font-semibold"
                            >
                              Voltar à Home
                            </button>
                            <button
                              onClick={() => router.push('/planos')}
                              className="btn-secondary px-6 py-2 rounded-lg font-semibold"
                            >
                              Ver Planos
                            </button>
                            <button
                              onClick={() => setIsSuccess(false)}
                              className="text-gray-600 hover:text-gray-900 font-semibold underline"
                            >
                              Enviar nova mensagem
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <h2 className="text-2xl font-bold mb-2 text-gray-900">
                  Envie sua Mensagem
                </h2>
                <p className="text-gray-600 mb-8">
                  Preencha o formulário abaixo e nossa equipe entrará em contato.
                </p>

                <form ref={formRef} onSubmit={handleSubmit} noValidate>
                  {/* Honeypot Field */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="website">Website</label>
                    <input
                      type="text"
                      id="website"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Nome */}
                    <div className="space-y-2">
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                        Nome Completo *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        aria-required="true"
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? 'name-error' : undefined}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-accent-1 outline-none transition-colors duration-300 ${
                          errors.name ? 'border-red-500' : 'border-gray-300 hover:border-gray-400'
                        }`}
                        placeholder="Seu nome completo"
                        disabled={loading}
                      />
                      {errors.name && (
                        <p id="name-error" className="text-sm text-red-600 flex items-center gap-1">
                          <AlertCircle className="w-4 h-4" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* E-mail */}
                    <div className="space-y-2">
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                        E-mail *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        aria-required="true"
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-accent-1 outline-none transition-colors duration-300 ${
                          errors.email ? 'border-red-500' : 'border-gray-300 hover:border-gray-400'
                        }`}
                        placeholder="seu@email.com"
                        disabled={loading}
                      />
                      {errors.email && (
                        <p id="email-error" className="text-sm text-red-600 flex items-center gap-1">
                          <AlertCircle className="w-4 h-4" />
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Telefone */}
                    <div className="space-y-2">
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                        Telefone
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-1 outline-none transition-colors duration-300 hover:border-gray-400"
                        placeholder="+55 (89) 9XXXX-XXXX"
                        disabled={loading}
                      />
                    </div>

                    {/* Empresa */}
                    <div className="space-y-2">
                      <label htmlFor="company" className="block text-sm font-medium text-gray-700">
                        Empresa
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-1 outline-none transition-colors duration-300 hover:border-gray-400"
                        placeholder="Nome da sua empresa"
                        disabled={loading}
                      />
                    </div>
                  </div>

                  {/* Assunto */}
                  <div className="mt-6 space-y-2">
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700">
                      Assunto
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-1 outline-none transition-colors duration-300 hover:border-gray-400"
                      placeholder="Sobre o que você gostaria de falar?"
                      disabled={loading}
                    />
                  </div>

                  {/* Mensagem */}
                  <div className="mt-6 space-y-2">
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                      Mensagem *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      onKeyDown={handleKeyDown}
                      required
                      aria-required="true"
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? 'message-error' : undefined}
                      rows={6}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-accent-1 outline-none transition-colors duration-300 resize-none ${
                        errors.message ? 'border-red-500' : 'border-gray-300 hover:border-gray-400'
                      }`}
                      placeholder="Descreva sua dúvida, solicitação ou feedback aqui..."
                      disabled={loading}
                    />
                    <div className="flex justify-between items-center">
                      {errors.message ? (
                        <p id="message-error" className="text-sm text-red-600 flex items-center gap-1">
                          <AlertCircle className="w-4 h-4" />
                          {errors.message}
                        </p>
                      ) : (
                        <p className="text-sm text-gray-500">
                          Mínimo 10 caracteres. Pressione Ctrl+Enter para enviar.
                        </p>
                      )}
                      <span className="text-sm text-gray-500">
                        {formData.message.length} caracteres
                      </span>
                    </div>
                  </div>

                  {/* Consentimento */}
                  <div className="mt-6 space-y-2">
                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        id="consent"
                        checked={consent}
                        onChange={(e) => {
                          setConsent(e.target.checked);
                          if (errors.consent) {
                            setErrors(prev => ({ ...prev, consent: undefined }));
                          }
                        }}
                        aria-invalid={!!errors.consent}
                        aria-describedby={errors.consent ? 'consent-error' : undefined}
                        className="mt-1 w-5 h-5 text-accent-1 border-gray-300 rounded focus:ring-accent-1"
                        disabled={loading}
                      />
                      <label htmlFor="consent" className="text-sm text-gray-700">
                        Concordo com os{' '}
                        <Link href="/termos" className="text-accent-1 hover:underline font-semibold">
                          Termos de Serviço
                        </Link>{' '}
                        e a{' '}
                        <Link href="/privacidade" className="text-accent-1 hover:underline font-semibold">
                          Política de Privacidade
                        </Link>
                        . Seus dados serão usados apenas para responder seu contato.
                      </label>
                    </div>
                    {errors.consent && (
                      <p id="consent-error" className="text-sm text-red-600 flex items-center gap-1 ml-8">
                        <AlertCircle className="w-4 h-4" />
                        {errors.consent}
                      </p>
                    )}
                  </div>

                  {/* Botões */}
                  <div className="mt-8 flex flex-wrap gap-4">
                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-primary px-8 py-3 rounded-lg font-semibold text-white shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Enviando...
                        </>
                      ) : (
                        'Enviar Mensagem'
                      )}
                    </button>
                    
                    <button
                      type="button"
                      onClick={handleReset}
                      disabled={loading}
                      className="btn-secondary px-6 py-3 rounded-lg font-semibold border-2 border-gray-200 hover:border-gray-300 transition-colors duration-300 disabled:opacity-50"
                    >
                      Limpar Formulário
                    </button>
                    
                    <a
                      href="tel:+5589994386200"
                      className="ml-auto px-6 py-3 rounded-lg font-semibold border-2 border-accent-2 text-accent-2 hover:bg-accent-2 hover:text-white transition-colors duration-300 flex items-center gap-2"
                    >
                      <Phone className="w-4 h-4" />
                      Ligar Agora
                    </a>
                  </div>
                </form>

                {/* Nota de segurança */}
                <div className="mt-8 pt-6 border-t border-gray-200">
                  <p className="text-xs text-gray-500">
                    <strong>Nota de segurança:</strong> Este site é protegido por medidas anti-spam. 
                    Em produção, recomendamos implementar reCAPTCHA v3 ou hCaptcha para maior segurança.
                  </p>
                </div>
              </div>

              {/* Mapa Placeholder */}
              <div className="mt-8 bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
                <h3 className="text-xl font-bold mb-4 text-gray-900">Onde Estamos</h3>
                <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 font-medium">Atendimento Remoto</p>
                    <p className="text-gray-500 text-sm mt-2">
                      Atendemos clientes em todo o Brasil via canais digitais
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Link */}
      <section className="py-12 bg-gradient-to-r from-gray-50 to-white">
        <div className="container-custom text-center">
          <h2 className="text-2xl font-bold mb-4 text-gray-900">
            Ainda com dúvidas?
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Confira nossa seção de perguntas frequentes para respostas rápidas.
          </p>
          <Link
            href="/faq"
            className="btn-secondary px-8 py-3 rounded-lg font-semibold border-2 border-accent-1 text-accent-1 hover:bg-accent-1 hover:text-white transition-colors duration-300 inline-flex items-center gap-2"
          >
            Ver FAQ Completo
            <span>→</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
