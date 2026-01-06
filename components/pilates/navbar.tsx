'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MessageCircle } from 'lucide-react';

export function Navbar() {
  return (
    <div className="fixed top-8 left-0 right-0 z-50 flex justify-center px-4">
      <nav className="flex items-center justify-between w-full max-w-5xl bg-white/70 backdrop-blur-md border border-neutral-200/50 rounded-full px-6 py-3 shadow-sm">
        <Link href="/" className="text-sm md:text-base font-serif tracking-widest uppercase text-neutral-900 font-medium">
          Pilates Studio
        </Link>
        
        <div className="hidden md:flex items-center gap-8 text-[10px] uppercase tracking-[0.2em] text-neutral-600">
          <Link href="#filosofi" className="hover:text-neutral-900 transition-colors">Filosofi</Link>
          <Link href="#layanan" className="hover:text-neutral-900 transition-colors">Layanan</Link>
          <Link href="#mengapa-kami" className="hover:text-neutral-900 transition-colors">Mengapa Kami</Link>
        </div>

        <Button 
          variant="ghost" 
          className="rounded-full text-neutral-900 hover:bg-neutral-100 transition-all duration-300 text-[10px] uppercase tracking-widest px-4 md:px-6 h-9 md:h-10"
          onClick={() => window.open('https://wa.me/6285211888790', '_blank')}
        >
          <MessageCircle className="w-3 h-3 md:w-4 md:h-4 mr-2" />
          Hubungi Kami
        </Button>
      </nav>
    </div>
  );
}
