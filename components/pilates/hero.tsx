'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-start justify-center bg-neutral-100 text-left px-6 md:px-12 lg:px-20 pt-20">
      {/* Blank Gray Background - Explicitly Styled */}
      <div className="absolute inset-0 bg-neutral-100 z-0" />

      <div className="relative z-10 flex flex-col items-start gap-8 max-w-4xl mt-12 md:mt-24">
        <h1 className="text-5xl md:text-7xl font-serif text-neutral-900 leading-tight">
          Gerak dengan Kesadaran.<br />
          <span className="italic">Pulih dalam Ketenangan.</span>
        </h1>
        
        <p className="text-neutral-600 text-lg md:text-xl max-w-xl font-light leading-relaxed">
          Pilates yang dirancang untuk tubuh nyata, bukan kesempurnaan. 
          Temukan ruang aman untuk kembali mengenal kekuatan tubuh Anda sendiri.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Button 
            size="lg"
            className="rounded-full bg-neutral-900 text-white hover:bg-neutral-800 transition-all duration-300 h-14 px-8 text-sm uppercase tracking-widest"
            onClick={() => window.open('https://wa.me/6285211888790', '_blank')}
          >
            Mulai Perjalanan Anda
          </Button>
          <Button 
            variant="outline"
            size="lg"
            className="rounded-full text-neutral-900 border-neutral-300 hover:bg-neutral-50 h-14 px-8 text-sm uppercase tracking-widest bg-transparent"
            onClick={() => document.getElementById('filosofi')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Pelajari Lebih Lanjut
          </Button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-neutral-400 text-xs uppercase tracking-[0.3em] animate-bounce">
        <span className="rotate-0">Scroll</span>
        <ChevronDown className="w-4 h-4" />
      </div>
    </section>
  );
}
