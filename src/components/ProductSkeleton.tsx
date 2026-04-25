import React from 'react';
import { motion } from 'motion/react';

export function ProductSkeleton() {
  return (
    <div className="space-y-4">
      <div className="aspect-[4/5] bg-[#1C1C1C] rounded-2xl overflow-hidden relative">
        <motion.div
          animate={{
            x: ['-100%', '100%'],
          }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
            ease: "linear",
          }}
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
        />
      </div>
      <div className="space-y-2 px-1">
        <div className="h-4 bg-[#1C1C1C] rounded w-3/4 relative overflow-hidden">
          <motion.div
            animate={{
              x: ['-100%', '100%'],
            }}
            transition={{
              repeat: Infinity,
              duration: 1.5,
              ease: "linear",
            }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
          />
        </div>
        <div className="h-3 bg-[#1C1C1C] rounded w-1/4 relative overflow-hidden">
          <motion.div
            animate={{
              x: ['-100%', '100%'],
            }}
            transition={{
              repeat: Infinity,
              duration: 1.5,
              ease: "linear",
            }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
          />
        </div>
      </div>
      <div className="flex gap-2 px-1 pt-2">
        <div className="h-10 border border-[#1C1C1C] rounded-full flex-1" />
        <div className="h-10 w-10 border border-[#1C1C1C] rounded-full" />
      </div>
    </div>
  );
}
