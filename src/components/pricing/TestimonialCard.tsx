"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar: string;
  rating?: number;
}

export default function TestimonialCard({
  name,
  role,
  company,
  quote,
  avatar,
  rating = 5
}: TestimonialCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="bg-white p-8 rounded-3xl shadow-xl h-full flex flex-col"
    >
      {/* Rating */}
      <div className="flex items-center gap-1 mb-6">
        {[...Array(rating)].map((_, i) => (
          <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
        ))}
        <span className="text-gray-400 text-sm ml-2">{rating}.0</span>
      </div>

      {/* Quote */}
      <div className="relative mb-8 flex-grow">
        <Quote className="absolute -top-2 -left-2 w-10 h-10 text-pink-100" />
        <p className="text-gray-700 text-lg italic relative z-10">"{quote}"</p>
      </div>

      {/* Author */}
      <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
        <div className="w-14 h-14 rounded-full bg-gradient-to-r from-pink-300 to-purple-300 flex items-center justify-center text-white font-bold text-xl">
          {name.charAt(0)}
        </div>
        <div>
          <h4 className="font-bold text-gray-900">{name}</h4>
          <p className="text-gray-600 text-sm">{role}</p>
          <p className="text-gray-500 text-sm">{company}</p>
        </div>
      </div>
    </motion.div>
  );
}
