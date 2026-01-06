'use client';

import { Button } from '@/components/ui/button';
import { MessageCircle } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <h1 className="text-5xl lg:text-7xl font-semibold leading-tight tracking-tight text-foreground mb-6">
            Bergerak dengan Kendali. <br />
            <span className="text-primary italic font-serif">Temukan Ketenangan</span> <br />
            dalam Tubuh Anda.
          </h1>
          <p className="text-xl text-muted-foreground mb-10 leading-relaxed max-w-xl">
            Pilates yang dirancang untuk tubuh asli, bukan kesempurnaan. Kami membantu Anda merasa lebih ringan, kuat, dan seimbang setiap hari.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" asChild className="rounded-full px-8 h-14 text-lg">
              <a href="https://wa.me/6285211888790" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-5 w-5" />
                Hubungi via WhatsApp
              </a>
            </Button>
            <p className="flex items-center text-sm text-muted-foreground sm:ml-4 py-4 sm:py-0">
              Mulai perjalanan Anda hari ini. Sesi pemula tersedia.
            </p>
          </div>
        </div>
      </div>
      
      {/* Visual Element */}
      <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:block">
        <div className="relative w-full h-full">
          <div className="absolute inset-0 bg-gradient-to-l from-transparent to-background z-10" />
          <img 
            src="https://images.unsplash.com/photo-1522844123782-9547a63eb28b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
            alt="Pilates Studio"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
