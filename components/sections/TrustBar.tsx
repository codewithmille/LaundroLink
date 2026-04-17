"use client";

import React from 'react';
import { Star, ShieldCheck, Users, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const TrustBar = () => {
  const stats = [
    { 
      label: 'Rating', 
      val: '4.9/5', 
      icon: <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />,
      desc: 'from 1k+ Suki'
    },
    { 
      label: 'Delivered', 
      val: '15,000+', 
      icon: <Users className="h-4 w-4 text-blue-500" />,
      desc: 'Orders Cleaned'
    },
    { 
      label: 'Speed', 
      val: '24 Hours', 
      icon: <Zap className="h-4 w-4 text-orange-500" />,
      desc: 'Turnaround Time'
    },
    { 
      label: 'Security', 
      val: '100% Safe', 
      icon: <ShieldCheck className="h-4 w-4 text-emerald-500" />,
      desc: 'Handling Guarantee'
    }
  ];

  return (
    <div className="bg-white/60 backdrop-blur-xl border-y border-gray-100 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-x-0 md:divide-x divide-gray-100">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center space-x-4 md:justify-center px-4"
            >
              <div className="hidden sm:flex w-10 h-10 rounded-full bg-gray-50 items-center justify-center">
                {stat.icon}
              </div>
              <div className="flex flex-col">
                <div className="flex items-center space-x-2 sm:hidden">
                   {stat.icon}
                   <span className="text-xl font-black text-gray-900 leading-none">{stat.val}</span>
                </div>
                <span className="hidden sm:block text-xl font-black text-gray-900 leading-none">{stat.val}</span>
                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mt-1">{stat.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrustBar;
