'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MessageCircle } from 'lucide-react';

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="text-2xl font-semibold tracking-tight text-primary">
          CoreStudio.
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <Link href="#about" className="hover:text-foreground transition-colors">Tentang Kami</Link>
          <Link href="#services" className="hover:text-foreground transition-colors">Layanan</Link>
          <Link href="#why-us" className="hover:text-foreground transition-colors">Keunggulan</Link>
        </nav>
        <Button asChild className="rounded-full px-6 bg-primary hover:bg-primary/90 text-primary-foreground">
          <a href="https://wa.me/6285211888790" target="_blank" rel="noopener noreferrer">
            <MessageCircle className="mr-2 h-4 w-4" />
            Tanya Jadwal
          </a>
        </Button>
      </div>
    </header>
  );
}
