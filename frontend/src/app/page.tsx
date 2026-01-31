'use client';

import React, { Suspense } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';

const Hero3D = dynamic(() => import('@/components/Hero3D'), {
  ssr: false,
  loading: () => <div className="w-full h-full absolute inset-0 bg-gradient-to-br from-amber-500/10 to-orange-500/10" />,
});

export default function Home() {
  return (
    <div className="relative">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <Suspense fallback={null}>
          <Hero3D />
        </Suspense>

        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neutral-950/50 to-neutral-950" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-display font-bold mb-6">
              <span className="text-gradient">Premium SaaS Tools</span>
              <br />
              <span className="text-white">For Ambitious Startups</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl sm:text-2xl text-neutral-300 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Access exclusive deals worth over <span className="text-amber-400 font-semibold">$500,000</span> in credits
            and discounts on cloud services, marketing tools, analytics platforms, and more.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/deals"
              className="group relative px-8 py-4 bg-gradient-to-r from-amber-400 to-orange-600 text-white font-semibold rounded-lg overflow-hidden hover:shadow-2xl hover:shadow-amber-500/50 transition-all duration-300"
            >
              <span className="relative z-10">Explore Deals</span>
              <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Link>

            <Link
              href="/register"
              className="px-8 py-4 glass-effect text-white font-semibold rounded-lg hover:bg-white/20 transition-all duration-300"
            >
              Get Started Free
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-16 text-neutral-500 text-sm"
          >
            Trusted by 1,000+ startups worldwide
          </motion.div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-neutral-950 to-neutral-900">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-display font-bold text-white mb-4">
              Why <span className="text-gradient">StartupPerks?</span>
            </h2>
            <p className="text-xl text-neutral-400 max-w-2xl mx-auto">
              We partner with leading SaaS companies to bring you unbeatable deals
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Exclusive Access',
                description: 'Get deals unavailable anywhere else, specially negotiated for startups',
                icon: '🎯',
              },
              {
                title: 'Verified Benefits',
                description: 'All deals are verified and come with clear eligibility criteria',
                icon: '✓',
              },
              {
                title: 'Easy Claims',
                description: 'Simple one-click claiming process with instant confirmation',
                icon: '⚡',
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="glass-effect rounded-2xl p-8 hover:bg-white/10 transition-all duration-300"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-display font-semibold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-neutral-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-neutral-900 to-neutral-950">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center glass-effect rounded-3xl p-12"
        >
          <h2 className="text-4xl sm:text-5xl font-display font-bold text-white mb-6">
            Ready to <span className="text-gradient">Save Thousands?</span>
          </h2>
          <p className="text-xl text-neutral-400 mb-8">
            Join thousands of startups already saving with our exclusive deals
          </p>
          <Link
            href="/register"
            className="inline-block px-10 py-4 bg-gradient-to-r from-amber-400 to-orange-600 text-white font-semibold rounded-lg hover:shadow-2xl hover:shadow-amber-500/50 transition-all duration-300"
          >
            Start Saving Today
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
