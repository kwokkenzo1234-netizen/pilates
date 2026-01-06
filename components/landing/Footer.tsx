'use client';

import { Button } from '@/components/ui/button';
import { MessageCircle, Instagram, Mail, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-secondary pt-24 pb-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-24">
          <h2 className="text-4xl lg:text-6xl font-semibold mb-8">Siap Memulai Langkah Pertama Anda?</h2>
          <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
            Tidak perlu tekanan, tanyakan apa saja. Kami di sini untuk mendengarkan dan membantu Anda memilih sesi yang tepat.
          </p>
          <Button size="lg" asChild className="rounded-full px-10 h-16 text-xl shadow-xl hover:scale-105 transition-transform">
            <a href="https://wa.me/6285211888790" target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-3 h-6 w-6" />
              Chat via WhatsApp
            </a>
          </Button>
        </div>
        
        <div className="grid md:grid-cols-4 gap-12 border-t border-border/50 pt-16">
          <div className="col-span-2">
            <h3 className="text-2xl font-semibold text-primary mb-6">CoreStudio.</h3>
            <p className="text-muted-foreground max-w-sm leading-relaxed">
              Ruang aman untuk tubuh Anda bergerak, bernapas, dan bertumbuh. Pilates dengan hati untuk hasil yang seimbang.
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-semibold uppercase tracking-widest text-xs">Hubungi Kami</h4>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-primary" />
                Jakarta Selatan, Indonesia
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-primary" />
                hello@corestudio.id
              </li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-semibold uppercase tracking-widest text-xs">Ikuti Kami</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-background flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="mt-20 text-center text-sm text-muted-foreground opacity-50">
          <p>© {new Date().getFullYear()} CoreStudio Pilates. Dibuat dengan cinta untuk tubuh Anda.</p>
        </div>
      </div>
    </footer>
  );
}
