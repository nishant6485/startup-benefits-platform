'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { api } from '@/lib/api';
import { Claim } from '@/types';

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [claims, setClaims] = useState<Claim[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    } else if (user) {
      fetchClaims();
    }
  }, [user, authLoading, router]);

  const fetchClaims = async () => {
    try {
      const response = await api.getMyClaims();
      if (response.success) {
        setClaims(response.data);
      }
    } catch (error) {
      console.error('Error fetching claims:', error);
    } finally {
      setLoading(false);
    }
  };

  if (authLoading || !user) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-neutral-950 to-neutral-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-400" />
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'pending':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'rejected':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      default:
        return 'bg-neutral-500/20 text-neutral-400 border-neutral-500/30';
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
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-5xl font-display font-bold text-white mb-2">
                Welcome, <span className="text-gradient">{user.name}</span>
              </h1>
              <p className="text-xl text-neutral-400">Manage your claimed deals</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-effect rounded-2xl p-6">
              <div className="text-sm text-neutral-500 uppercase tracking-wide mb-2">Email</div>
              <div className="text-white font-medium">{user.email}</div>
            </div>

            {user.company && (
              <div className="glass-effect rounded-2xl p-6">
                <div className="text-sm text-neutral-500 uppercase tracking-wide mb-2">Company</div>
                <div className="text-white font-medium">{user.company}</div>
              </div>
            )}

            <div className="glass-effect rounded-2xl p-6">
              <div className="text-sm text-neutral-500 uppercase tracking-wide mb-2">Account Status</div>
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${user.isVerified ? 'bg-green-400' : 'bg-yellow-400'}`} />
                <span className="text-white font-medium">{user.isVerified ? 'Verified' : 'Unverified'}</span>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-display font-bold text-white">
              My Claimed Deals
            </h2>
            <Link
              href="/deals"
              className="px-6 py-3 bg-gradient-to-r from-amber-400 to-orange-600 text-white font-semibold rounded-lg hover:shadow-2xl hover:shadow-amber-500/50 transition-all duration-300"
            >
              Browse More Deals
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="glass-effect rounded-2xl p-6 animate-pulse">
                  <div className="h-12 w-12 bg-white/5 rounded-lg mb-4" />
                  <div className="h-6 bg-white/5 rounded mb-2" />
                  <div className="h-4 bg-white/5 rounded mb-4" />
                  <div className="h-8 bg-white/5 rounded" />
                </div>
              ))}
            </div>
          ) : claims.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {claims.map((claim, index) => (
                <motion.div
                  key={claim._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="glass-effect rounded-2xl p-6 hover:bg-white/10 transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      {claim.deal.partner.logo && (
                        <div className="w-12 h-12 rounded-lg bg-white/5 p-2 flex items-center justify-center overflow-hidden flex-shrink-0">
                          <Image
                            src={claim.deal.partner.logo}
                            alt={claim.deal.partner.name}
                            width={48}
                            height={48}
                            className="object-contain"
                          />
                        </div>
                      )}
                      <div>
                        <h3 className="text-lg font-semibold text-white">{claim.deal.title}</h3>
                        <p className="text-sm text-neutral-400">{claim.deal.partner.name}</p>
                      </div>
                    </div>

                    <div className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(claim.status)}`}>
                      {claim.status.charAt(0).toUpperCase() + claim.status.slice(1)}
                    </div>
                  </div>

                  <p className="text-neutral-300 text-sm mb-4 line-clamp-2">{claim.deal.description}</p>

                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <div>
                      <div className="text-xs text-neutral-500 uppercase tracking-wide mb-1">Discount</div>
                      <div className="text-amber-400 font-semibold">{claim.deal.discount}</div>
                    </div>

                    <div className="text-right">
                      <div className="text-xs text-neutral-500 uppercase tracking-wide mb-1">Claimed</div>
                      <div className="text-neutral-300 text-sm">
                        {new Date(claim.claimedAt).toLocaleDateString()}
                      </div>
                    </div>
                  </div>

                  {claim.status === 'pending' && (
                    <div className="mt-4 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                      <p className="text-xs text-yellow-400">
                        Your claim is being reviewed. You will be notified once approved.
                      </p>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="text-center py-20 glass-effect rounded-2xl"
            >
              <div className="text-6xl mb-4">🎁</div>
              <h3 className="text-2xl font-display font-semibold text-white mb-2">No deals claimed yet</h3>
              <p className="text-neutral-400 mb-6">Start exploring exclusive deals for your startup</p>
              <Link
                href="/deals"
                className="inline-block px-8 py-3 bg-gradient-to-r from-amber-400 to-orange-600 text-white font-semibold rounded-lg hover:shadow-2xl hover:shadow-amber-500/50 transition-all duration-300"
              >
                Browse Deals
              </Link>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
