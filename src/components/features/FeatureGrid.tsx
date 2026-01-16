// src/components/features/FeatureGrid.tsx
"use client";

import React from "react";
import { motion } from "framer-motion";
import FeatureCard from "./FeatureCard";
import { Feature } from "@/types/feature";

interface FeatureGridProps {
  features: Feature[];
  onFeatureClick: (feature: Feature) => void;
}

export default function FeatureGrid({ features, onFeatureClick }: FeatureGridProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      {features.map((feature) => (
        <motion.div
          key={feature.id}
          variants={itemVariants}
          transition={{ duration: 0.3 }}
        >
          <FeatureCard
            feature={feature}
            onClick={onFeatureClick}
          />
        </motion.div>
      ))}
    </motion.div>
  );
}
