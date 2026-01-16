// src/components/features/FeatureDetailModal.tsx
"use client";

import React, { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, Zap, PlayCircle, CheckCircle2, ExternalLink, 
  ArrowRight, Share2, Download, Maximize2, ChevronLeft, ChevronRight
} from "lucide-react";
import { Feature } from "@/types/feature";

interface FeatureDetailModalProps {
  feature: Feature;
  onClose: () => void;
}

export default function FeatureDetailModal({ feature, onClose }: FeatureDetailModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);

  // Mock images for the feature (in production, these would come from the feature data)
  const featureImages = [
    "/screenshots/feature-1.png",
    "/screenshots/feature-2.png",
    "/screenshots/feature-3.png"
  ];

  // Close modal on ESC key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  // Focus management
  useEffect(() => {
    if (modalRef.current) {
      modalRef.current.focus();
    }
  }, []);

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  const handleStartTrial = () => {
    onClose();
    router.push(`/trial?feature=${feature.id}`);
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % featureImages.length);
  };

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + featureImages.length) % featureImages.length);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          onClick={onClose}
          aria-hidden="true"
        />

        {/* Modal */}
        <motion.div
          ref={modalRef}
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative w-full max-w-6xl max-h-[90vh] overflow-hidden bg-white rounded-3xl shadow-2xl"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          aria-describedby="modal-description"
          tabIndex={-1}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors"
            aria-label="Fechar modal"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="overflow-y-auto max-h-[90vh]">
            {/* Header with Gradient */}
            <div className="bg-gradient-to-r from-accent-1/10 via-accent-2/10 to-purple-100/10 p-8">
              <div className="flex items-start gap-6">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-accent-1 to-accent-2 flex items-center justify-center flex-shrink-0">
                  <Zap className="w-10 h-10 text-white" />
                </div>
                <div className="flex-1">
                  <h2
                    id="modal-title"
                    className="text-3xl font-display font-bold text-gray-900 mb-2"
                  >
                    {feature.title}
                  </h2>
                  <p className="text-gray-600 text-lg">{feature.short}</p>
                  
                  <div className="flex flex-wrap gap-2 mt-4">
                    {feature.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-block px-3 py-1 bg-white/80 backdrop-blur-sm text-gray-700 text-sm font-medium rounded-full border border-white/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-8">
              <div className="grid lg:grid-cols-2 gap-8 mb-8">
                {/* Description and Benefits */}
                <div>
                  <h3 className="text-xl font-display font-bold text-gray-900 mb-4">
                    Descrição detalhada
                  </h3>
                  <p id="modal-description" className="text-gray-700 leading-relaxed mb-6">
                    {feature.long}
                  </p>

                  {/* Benefits */}
                  {feature.benefits && (
                    <div className="mb-6">
                      <h4 className="text-lg font-display font-bold text-gray-900 mb-3">
                        Principais benefícios
                      </h4>
                      <ul className="space-y-2">
                        {feature.benefits.map((benefit, index) => (
                          <li key={index} className="flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                            <span className="text-gray-700">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Use Cases */}
                  {feature.useCases && (
                    <div>
                      <h4 className="text-lg font-display font-bold text-gray-900 mb-3">
                        Casos de uso comuns
                      </h4>
                      <ul className="space-y-2">
                        {feature.useCases.map((useCase, index) => (
                          <li key={index} className="flex items-start gap-3">
                            <div className="w-2 h-2 rounded-full bg-accent-1 mt-2 flex-shrink-0" />
                            <span className="text-gray-700">{useCase}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Visualizations */}
                <div>
                  <h3 className="text-xl font-display font-bold text-gray-900 mb-4">
                    Visualização da funcionalidade
                  </h3>
                  
                  {/* Image Gallery */}
                  <div className="relative bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 min-h-[400px] flex flex-col items-center justify-center">
                    <div className="relative w-full h-64 mb-4">
                      {/* Mock image */}
                      <div className="w-full h-full bg-gradient-to-r from-accent-1/20 to-accent-2/20 rounded-xl border-2 border-dashed border-gray-300 flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-gray-400 mb-2">Preview de {feature.title}</div>
                          <div className="text-4xl">📊</div>
                        </div>
                      </div>
                      
                      {/* Navigation arrows */}
                      <button
                        onClick={handlePrevImage}
                        className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white/80 backdrop-blur-sm p-2 rounded-full shadow-lg hover:bg-white"
                        aria-label="Imagem anterior"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        onClick={handleNextImage}
                        className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white/80 backdrop-blur-sm p-2 rounded-full shadow-lg hover:bg-white"
                        aria-label="Próxima imagem"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                    
                    {/* Image indicators */}
                    <div className="flex gap-2 mb-6">
                      {featureImages.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentImageIndex(index)}
                          className={`w-2 h-2 rounded-full transition-all ${
                            index === currentImageIndex
                              ? "bg-accent-1 w-8"
                              : "bg-gray-300 hover:bg-gray-400"
                          }`}
                          aria-label={`Ver imagem ${index + 1}`}
                        />
                      ))}
                    </div>

                    {/* Video Demo Button */}
                    <button className="w-full py-3 bg-gradient-to-r from-gray-900 to-black text-white rounded-xl font-medium flex items-center justify-center gap-2 hover:shadow-lg transition-shadow">
                      <PlayCircle className="w-5 h-5" />
                      Ver demonstração em vídeo
                    </button>
                  </div>

                  {/* Quick Stats */}
                  <div className="mt-6 grid grid-cols-2 gap-4">
                    <div className="bg-gradient-to-r from-accent-1/10 to-accent-2/10 rounded-xl p-4 text-center">
                      <div className="text-2xl font-display font-bold text-accent-1 mb-1">
                        95%
                      </div>
                      <div className="text-sm text-gray-600">Precisão</div>
                    </div>
                    <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl p-4 text-center">
                      <div className="text-2xl font-display font-bold text-purple-600 mb-1">
                        24h
                      </div>
                      <div className="text-sm text-gray-600">Para implementar</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA Section */}
              <div className="pt-8 border-t border-gray-200">
                <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
                  <div className="flex-1">
                    <h4 className="font-display font-bold text-xl text-gray-900 mb-2">
                      Pronto para experimentar?
                    </h4>
                    <p className="text-gray-600">
                      Teste esta funcionalidade e todas as outras no trial gratuito de 14 dias.
                    </p>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={onClose}
                      className="px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-colors"
                    >
                      Voltar para lista
                    </button>
                    <button
                      onClick={handleStartTrial}
                      className="btn-primary px-6 py-3 font-semibold group"
                    >
                      <Zap className="inline mr-2 w-5 h-5 group-hover:scale-110 transition-transform" />
                      Testar Funcionalidade
                      <ArrowRight className="inline ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
