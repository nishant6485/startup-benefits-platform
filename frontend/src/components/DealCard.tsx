'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Deal } from '@/types';

interface DealCardProps {
  deal: Deal;
  index: number;
}

export default function DealCard({ deal, index }: DealCardProps) {
  const categoryColors: { [key: string]: string } = {
    cloud: 'from-blue-500 to-cyan-500',
    marketing: 'from-pink-500 to-rose-500',
    analytics: 'from-purple-500 to-indigo-500',
    productivity: 'from-green-500 to-emerald-500',
    design: 'from-orange-500 to-amber-500',
    development: 'from-red-500 to-pink-500',
    other: 'from-gray-500 to-slate-500',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      <Link href={`/deals/${deal._id}`}>
        <div className="relative group h-full glass-effect rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 cursor-pointer overflow-hidden">
          {deal.isLocked && (
            <div className="absolute top-4 right-4 z-10">
              <div className="bg-amber-500/20 backdrop-blur-sm border border-amber-500/30 rounded-full px-3 py-1 flex items-center space-x-1">
                <svg className="w-3 h-3 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                </svg>
                <span className="text-xs text-amber-400 font-medium">Locked</span>
              </div>
            </div>
          )}

          <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${categoryColors[deal.category]} opacity-10 blur-3xl group-hover:opacity-20 transition-opacity`} />

          <div className="relative z-10">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                {deal.partner.logo && (
                  <div className="w-12 h-12 rounded-lg bg-white/5 p-2 flex items-center justify-center overflow-hidden">
                    <Image
                      src={deal.partner.logo}
                      alt={deal.partner.name}
                      width={48}
                      height={48}
                      className="object-contain"
                    />
                  </div>
                )}
                <div>
                  <h3 className="text-lg font-semibold text-white group-hover:text-amber-400 transition-colors">
                    {deal.title}
                  </h3>
                  <p className="text-sm text-neutral-400">{deal.partner.name}</p>
                </div>
              </div>
            </div>

            <p className="text-neutral-300 text-sm mb-4 line-clamp-2">{deal.description}</p>

            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-xs text-neutral-500 uppercase tracking-wide">Discount</span>
                <span className="text-amber-400 font-semibold">{deal.discount}</span>
              </div>

              {deal.value && (
                <div className="flex flex-col items-end">
                  <span className="text-xs text-neutral-500 uppercase tracking-wide">Value</span>
                  <span className="text-neutral-300 font-semibold">{deal.value}</span>
                </div>
              )}
            </div>

            <div className="mt-4 pt-4 border-t border-white/10">
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${categoryColors[deal.category]} text-white`}>
                {deal.category.charAt(0).toUpperCase() + deal.category.slice(1)}
              </span>
            </div>
          </div>

          <motion.div
            className="absolute inset-0 border-2 border-amber-400/0 group-hover:border-amber-400/30 rounded-2xl transition-all duration-300"
            initial={false}
          />
        </div>
      </Link>
    </motion.div>
  );
}
