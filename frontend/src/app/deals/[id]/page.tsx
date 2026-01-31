'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { api } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import { Deal } from '@/types';

export default function DealDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const [deal, setDeal] = useState<Deal | null>(null);
  const [loading, setLoading] = useState(true);
  const [claiming, setClaiming] = useState(false);
  const [claimSuccess, setClaimSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (params.id) {
      fetchDeal(params.id as string);
    }
  }, [params.id]);

  const fetchDeal = async (id: string) => {
    try {
      const response = await api.getDealById(id);
      if (response.success) {
        setDeal(response.data);
      }
    } catch (error) {
      console.error('Error fetching deal:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleClaim = async () => {
    if (!user) {
      router.push('/login');
      return;
    }

    if (!deal) return;

    setClaiming(true);
    setError('');

    try {
      const response = await api.claimDeal(deal._id);
      
      if (response.success) {
        setClaimSuccess(true);
        setTimeout(() => {
          router.push('/dashboard');
        }, 2000);
      } else {
        setError(response.message || 'Failed to claim deal');
      }
    } catch (error) {
      setError('An error occurred while claiming the deal');
    } finally {
      setClaiming(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-neutral-950 to-neutral-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-400" />
      </div>
    );
  }

  if (!deal) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-neutral-950 to-neutral-900 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-display font-bold text-white mb-4">Deal not found</h2>
          <Link href="/deals" className="text-amber-400 hover:text-amber-300">
            Back to deals
          </Link>
        </div>
      </div>
    );
  }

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
    <div className="min-h-screen bg-gradient-to-b from-neutral-950 via-neutral-900 to-neutral-950 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/deals" className="inline-flex items-center text-amber-400 hover:text-amber-300 mb-8 transition-colors">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to deals
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="glass-effect rounded-3xl overflow-hidden"
        >
          <div className="relative p-8 sm:p-12">
            <div className={`absolute top-0 right-0 w-96 h-96 bg-gradient-to-br ${categoryColors[deal.category]} opacity-10 blur-3xl`} />

            {deal.isLocked && (
              <div className="mb-6">
                <div className="inline-flex items-center space-x-2 bg-amber-500/20 backdrop-blur-sm border border-amber-500/30 rounded-full px-4 py-2">
                  <svg className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-amber-400 font-medium">Verification Required</span>
                </div>
              </div>
            )}

            <div className="relative z-10">
              <div className="flex items-start space-x-6 mb-8">
                {deal.partner.logo && (
                  <div className="w-20 h-20 rounded-2xl bg-white/5 p-3 flex items-center justify-center flex-shrink-0">
                    <Image
                      src={deal.partner.logo}
                      alt={deal.partner.name}
                      width={80}
                      height={80}
                      className="object-contain"
                    />
                  </div>
                )}
                <div className="flex-1">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${categoryColors[deal.category]} text-white mb-3`}>
                    {deal.category.charAt(0).toUpperCase() + deal.category.slice(1)}
                  </span>
                  <h1 className="text-4xl sm:text-5xl font-display font-bold text-white mb-2">
                    {deal.title}
                  </h1>
                  <p className="text-xl text-neutral-400">{deal.partner.name}</p>
                  {deal.partner.website && (
                    <a
                      href={deal.partner.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-amber-400 hover:text-amber-300 mt-2 transition-colors"
                    >
                      Visit website
                      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                <div className="glass-effect rounded-xl p-6">
                  <div className="text-sm text-neutral-500 uppercase tracking-wide mb-2">Discount</div>
                  <div className="text-2xl font-bold text-amber-400">{deal.discount}</div>
                </div>
                {deal.value && (
                  <div className="glass-effect rounded-xl p-6">
                    <div className="text-sm text-neutral-500 uppercase tracking-wide mb-2">Total Value</div>
                    <div className="text-2xl font-bold text-white">{deal.value}</div>
                  </div>
                )}
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-display font-semibold text-white mb-4">Description</h2>
                <p className="text-neutral-300 text-lg leading-relaxed">{deal.description}</p>
              </div>

              {deal.isLocked && deal.eligibilityCriteria && (
                <div className="mb-8 p-6 bg-amber-500/10 border border-amber-500/20 rounded-xl">
                  <h3 className="text-xl font-display font-semibold text-amber-400 mb-3">Eligibility Requirements</h3>
                  <p className="text-neutral-300">{deal.eligibilityCriteria}</p>
                </div>
              )}

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400"
                >
                  {error}
                </motion.div>
              )}

              {claimSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 bg-green-500/10 border border-green-500/20 rounded-lg text-green-400"
                >
                  Deal claimed successfully! Redirecting to dashboard...
                </motion.div>
              )}

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleClaim}
                  disabled={claiming || claimSuccess}
                  className="flex-1 px-8 py-4 bg-gradient-to-r from-amber-400 to-orange-600 text-white font-semibold rounded-lg hover:shadow-2xl hover:shadow-amber-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {claiming ? 'Claiming...' : claimSuccess ? 'Claimed!' : user ? 'Claim This Deal' : 'Login to Claim'}
                </button>
              </div>

              {!user && (
                <p className="mt-4 text-sm text-neutral-500 text-center">
                  You need to be logged in to claim this deal
                </p>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
