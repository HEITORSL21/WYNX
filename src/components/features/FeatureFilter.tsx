// src/components/features/FeatureFilter.tsx
"use client";

import React, { useState } from "react";
import { Search, Filter, X, ChevronDown, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface FeatureFilterProps {
  query: string;
  onQueryChange: (query: string) => void;
  selectedTags: string[];
  onTagToggle: (tag: string) => void;
  availableTags: string[];
  sortBy: "relevance" | "alphabetical";
  onSortChange: (sort: "relevance" | "alphabetical") => void;
  onClearFilters: () => void;
}

export default function FeatureFilter({
  query,
  onQueryChange,
  selectedTags,
  onTagToggle,
  availableTags,
  sortBy,
  onSortChange,
  onClearFilters
}: FeatureFilterProps) {
  const [showTagFilter, setShowTagFilter] = useState(false);

  const hasActiveFilters = query || selectedTags.length > 0;

  return (
    <div className="space-y-6">
      {/* Search and Sort Row */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
        {/* Search Input */}
        <div className="relative flex-1 max-w-2xl">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="Buscar funcionalidades..."
              className="w-full pl-12 pr-12 py-3 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-accent-1 focus:border-transparent outline-none transition-all text-lg"
              aria-label="Buscar funcionalidades"
            />
            {query && (
              <button
                onClick={() => onQueryChange("")}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Limpar busca"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Sort Dropdown */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as "relevance" | "alphabetical")}
              className="appearance-none bg-white border border-gray-300 rounded-xl pl-4 pr-10 py-3 focus:ring-2 focus:ring-accent-1 focus:border-transparent outline-none transition-all"
              aria-label="Ordenar funcionalidades"
            >
              <option value="relevance">Relevância</option>
              <option value="alphabetical">Ordem alfabética</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
          </div>

          {/* Filter Toggle Button */}
          <button
            onClick={() => setShowTagFilter(!showTagFilter)}
            className={`px-4 py-3 rounded-xl font-medium flex items-center gap-2 transition-all ${
              showTagFilter || selectedTags.length > 0
                ? 'bg-gradient-to-r from-accent-1 to-accent-2 text-black'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
            aria-expanded={showTagFilter}
            aria-label={showTagFilter ? "Ocultar filtros" : "Mostrar filtros"}
          >
            <Filter className="w-4 h-4" />
            Filtros
            {selectedTags.length > 0 && (
              <span className="bg-black text-white text-xs px-2 py-1 rounded-full">
                {selectedTags.length}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Active Filters Display */}
      {hasActiveFilters && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap items-center gap-3 p-4 bg-gradient-to-r from-accent-1/5 to-accent-2/5 rounded-2xl"
        >
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-accent-1" />
            <span className="text-sm font-medium text-gray-700">Filtros ativos:</span>
          </div>
          
          {query && (
            <div className="inline-flex items-center gap-2 bg-white px-3 py-1 rounded-full border border-accent-1/20">
              <span className="text-sm">Busca: "{query}"</span>
              <button
                onClick={() => onQueryChange("")}
                className="text-gray-400 hover:text-gray-600"
                aria-label="Remover busca"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          )}
          
          {selectedTags.map((tag) => (
            <div
              key={tag}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-accent-1 to-accent-2 text-black px-3 py-1 rounded-full"
            >
              <span className="text-sm font-medium">{tag}</span>
              <button
                onClick={() => onTagToggle(tag)}
                className="hover:opacity-75"
                aria-label={`Remover filtro ${tag}`}
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
          
          <button
            onClick={onClearFilters}
            className="ml-auto text-sm text-gray-600 hover:text-gray-900 font-medium"
          >
            Limpar todos
          </button>
        </motion.div>
      )}

      {/* Tags Filter Panel */}
      <AnimatePresence>
        {showTagFilter && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-bold text-lg text-gray-900">
                  Filtrar por categoria
                </h3>
                <span className="text-sm text-gray-500">
                  {selectedTags.length} selecionadas
                </span>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {availableTags.map((tag) => {
                  const isSelected = selectedTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      onClick={() => onTagToggle(tag)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                        isSelected
                          ? "bg-gradient-to-r from-accent-1 to-accent-2 text-black shadow-lg"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                      aria-label={`${isSelected ? "Remover" : "Adicionar"} filtro ${tag}`}
                      aria-pressed={isSelected}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
              
              {selectedTags.length > 0 && (
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <button
                    onClick={() => selectedTags.forEach(tag => onTagToggle(tag))}
                    className="text-sm text-gray-600 hover:text-gray-900 font-medium flex items-center gap-2"
                  >
                    <X className="w-4 h-4" />
                    Desmarcar todas as categorias
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
