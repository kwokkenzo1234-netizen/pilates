'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MessageCircle } from 'lucide-react';

const services = [
  {
    title: "Sesi Privat Pilates",
    description: "Untuk Anda yang menginginkan perhatian penuh. Program disesuaikan 100% dengan kebutuhan dan kondisi fisik unik Anda.",
    problem: "Solusi untuk rehabilitasi cidera atau target spesifik.",
    outcome: "Hasil maksimal dengan bimbingan personal.",
  },
  {
    title: "Sesi Grup Kecil",
    description: "Kapasitas terbatas untuk menjaga kualitas. Tetap fokus pada teknik sambil menikmati energi kebersamaan yang positif.",
    problem: "Ideal untuk latihan rutin dengan biaya terjangkau.",
    outcome: "Koneksi sosial dan tubuh yang lebih sehat.",
  },
  {
    title: "Program Pemula",
    description: "Langkah awal yang aman. Kami mengajarkan prinsip dasar pernapasan dan kontrol tubuh tanpa tekanan.",
    problem: "Menghilangkan rasa takut atau malu memulai hal baru.",
    outcome: "Percaya diri dalam bergerak di setiap kelas.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mb-16">
          <h2 className="text-3xl lg:text-5xl font-semibold mb-6">Layanan Kami</h2>
          <p className="text-muted-foreground text-lg">Pilih jalur yang paling nyaman untuk tubuh Anda saat ini.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="rounded-[2.5rem] border-none bg-secondary overflow-hidden hover:bg-secondary/80 transition-colors">
              <CardContent className="p-10 flex flex-col h-full">
                <h3 className="text-2xl font-semibold mb-6">{service.title}</h3>
                <p className="text-muted-foreground mb-8 leading-relaxed">
                  {service.description}
                </p>
                <div className="mt-auto space-y-4">
                  <div className="pt-6 border-t border-border/50">
                    <p className="text-sm font-medium mb-1">Kenapa ini?</p>
                    <p className="text-sm text-muted-foreground italic">{service.problem}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium mb-1">Hasil</p>
                    <p className="text-sm text-primary font-medium">{service.outcome}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <Button variant="outline" size="lg" asChild className="rounded-full px-10 h-14">
            <a href="https://wa.me/6285211888790" target="_blank" rel="noopener noreferrer">
              Konsultasi Layanan
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
