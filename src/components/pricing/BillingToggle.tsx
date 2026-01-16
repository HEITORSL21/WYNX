"use client";

import React from "react";
import { motion } from "framer-motion";

interface BillingToggleProps {
  billing: "monthly" | "annual";
  onChange: (billing: "monthly" | "annual") => void;
}

export default function BillingToggle({ billing, onChange }: BillingToggleProps) {
  return (
    <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-1 bg-white rounded-2xl shadow-lg">
      <div className="flex items-center gap-2">
        <button
          onClick={() => onChange("monthly")}
          className={`px-6 py-3 rounded-xl font-semibold transition-all ${
            billing === "monthly"
              ? "bg-gradient-to-r from-gray-900 to-black text-white shadow-lg"
              : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
          }`}
          aria-pressed={billing === "monthly"}
        >
          Mensal
        </button>
        <span className="text-gray-400">|</span>
        <button
          onClick={() => onChange("annual")}
          className={`px-6 py-3 rounded-xl font-semibold transition-all relative ${
            billing === "annual"
              ? "bg-gradient-to-r from-accent-1 to-accent-2 text-black shadow-lg"
              : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
          }`}
          aria-pressed={billing === "annual"}
        >
          Anual
          <span className="absolute -top-2 -right-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
            -20%
          </span>
        </button>
      </div>
      <div className="text-center sm:text-left">
        <div className="text-sm font-semibold text-green-600">
          Economize 20% com plano anual
        </div>
        <div className="text-xs text-gray-500">
          + 2 meses grátis no plano Business e Enterprise
        </div>
      </div>
    </div>
  );
}
