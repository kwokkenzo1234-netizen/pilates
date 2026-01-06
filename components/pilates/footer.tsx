'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { MessageCircle, Instagram } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-white py-24 px-6 md:px-12 border-t border-neutral-100">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center space-y-16">
        <div className="space-y-6 max-w-2xl">
          <h2 className="text-4xl md:text-6xl font-serif">Siap untuk <span className="italic">merasa lebih baik?</span></h2>
          <p className="text-neutral-500 font-light leading-relaxed">
            Tidak ada tekanan. Tanyakan apa saja tentang kelas kami, atau sekadar konsultasi singkat mengenai kondisi tubuh Anda. Pemula sangat disambut.
          </p>
        </div>

        <Button 
          size="lg"
          className="rounded-full bg-black text-white hover:bg-neutral-800 h-20 px-16 text-sm uppercase tracking-[0.2em] transition-all duration-500"
          onClick={() => window.open('https://wa.me/6285211888790', '_blank')}
        >
          <MessageCircle className="w-5 h-5 mr-3" />
          Chat Kami di WhatsApp
        </Button>

        <div className="w-full flex flex-col md:flex-row justify-between items-center pt-24 gap-8 border-t border-neutral-50 mt-24">
          <span className="text-sm font-serif tracking-widest uppercase">Pilates Studio</span>
          
          <div className="flex gap-8 text-[10px] uppercase tracking-widest text-neutral-400">
            <a href="#" className="hover:text-black transition-colors">Instagram</a>
            <a href="#" className="hover:text-black transition-colors">Facebook</a>
            <a href="#" className="hover:text-black transition-colors">Privacy Policy</a>
          </div>

          <p className="text-[10px] uppercase tracking-widest text-neutral-300">
            © 2024 Pilates Studio. Dibuat dengan cinta.
          </p>
        </div>
      </div>
    </footer>
  );
}
