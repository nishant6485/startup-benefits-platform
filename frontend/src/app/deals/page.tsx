'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { api } from '@/lib/api';
import { Deal } from '@/types';
import DealCard from '@/components/DealCard';

export default function DealsPage() {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedAccess, setSelectedAccess] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['all', 'cloud', 'marketing', 'analytics', 'productivity', 'design', 'development', 'other'];

  useEffect(() => {
    fetchDeals();
  }, [selectedCategory, selectedAccess, searchQuery]);

  const fetchDeals = async () => {
    setLoading(true);
    try {
      const params: any = {};
      
      if (selectedCategory !== 'all') {
        params.category = selectedCategory;
      }
      
      if (selectedAccess !== 'all') {
        params.isLocked = selectedAccess === 'locked' ? 'true' : 'false';
      }
      
      if (searchQuery) {
        params.search = searchQuery;
      }

      const response = await api.getDeals(params);
      if (response.success) {
        setDeals(response.data);
      }
    } catch (error) {
      console.error('Error fetching deals:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-950 via-neutral-900 to-neutral-950 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h1 className="text-5xl font-display font-bold text-white mb-4">
            Explore <span className="text-gradient">Exclusive Deals</span>
          </h1>
          <p className="text-xl text-neutral-400">
            Discover premium SaaS tools at unbeatable prices
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-effect rounded-2xl p-6 mb-8"
        >
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Search deals..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-amber-400 transition-colors"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-amber-400 transition-colors cursor-pointer"
              >
                {categories.map((category) => (
                  <option key={category} value={category} className="bg-neutral-900">
                    {category === 'all' ? 'All Categories' : category.charAt(0).toUpperCase() + category.slice(1)}
                  </option>
                ))}
              </select>

              <select
                value={selectedAccess}
                onChange={(e) => setSelectedAccess(e.target.value)}
                className="px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-amber-400 transition-colors cursor-pointer"
              >
                <option value="all" className="bg-neutral-900">All Deals</option>
                <option value="unlocked" className="bg-neutral-900">Unlocked</option>
                <option value="locked" className="bg-neutral-900">Locked</option>
              </select>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between text-sm text-neutral-400">
            <span>{deals.length} {deals.length === 1 ? 'deal' : 'deals'} found</span>
            {(selectedCategory !== 'all' || selectedAccess !== 'all' || searchQuery) && (
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSelectedAccess('all');
                  setSearchQuery('');
                }}
                className="text-amber-400 hover:text-amber-300 transition-colors"
              >
                Clear filters
              </button>
            )}
          </div>
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="glass-effect rounded-2xl p-6 animate-pulse">
                <div className="h-12 w-12 bg-white/5 rounded-lg mb-4" />
                <div className="h-6 bg-white/5 rounded mb-2" />
                <div className="h-4 bg-white/5 rounded mb-4" />
                <div className="h-16 bg-white/5 rounded" />
              </div>
            ))}
          </div>
        ) : deals.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {deals.map((deal, index) => (
              <DealCard key={deal._id} deal={deal} index={index} />
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="text-center py-20"
          >
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-display font-semibold text-white mb-2">No deals found</h3>
            <p className="text-neutral-400">Try adjusting your filters or search query</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
