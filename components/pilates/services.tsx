'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { MessageCircle } from 'lucide-react';

const services = [
  {
    title: "Sesi Privat",
    subtitle: "Untuk Perhatian Penuh",
    description: "Ideal bagi Anda yang menginginkan bimbingan eksklusif. Kami fokus pada kebutuhan spesifik tubuh Anda, mengatasi area yang kaku dengan presisi.",
    outcome: "Perasaan didengar dan gerakan yang benar-benar personal.",
    image: "https://images.unsplash.com/photo-1581557521869-e3ffa367232f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
  },
  {
    title: "Kelas Grup Kecil",
    subtitle: "Energi yang Tenang",
    description: "Berlatih bersama maksimal 4 orang. Menjaga kualitas perhatian instruktur sambil berbagi energi positif dalam komunitas yang mendukung.",
    outcome: "Koneksi sosial yang sehat tanpa rasa terintimidasi.",
    image: "https://images.unsplash.com/photo-1608857924365-4d5ffdf5657e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
  },
  {
    title: "Program Pemula",
    subtitle: "Fondasi yang Kuat",
    description: "Dirancang khusus bagi Anda yang belum pernah menyentuh alat Pilates. Kami membimbing Anda selangkah demi selangkah dengan sabar.",
    outcome: "Percaya diri untuk mulai bergerak kembali.",
    image: "https://images.unsplash.com/photo-1758599878772-fca5a727a9e0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
  }
];

export function Services() {
  return (
    <section id="layanan" className="py-24 md:py-48 px-6 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div className="space-y-6">
            <h2 className="text-sm uppercase tracking-[0.3em] text-neutral-400">Layanan Kami</h2>
            <h3 className="text-4xl md:text-6xl font-serif">Pilih cara Anda <span className="italic">bertransformasi.</span></h3>
          </div>
          <p className="text-neutral-500 max-w-sm font-light leading-relaxed">
            Tidak ada tekanan, tidak ada persaingan. Hanya Anda dan gerakan yang berarti.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {services.map((service, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="overflow-hidden mb-8 aspect-[4/5]">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover grayscale group-hover:scale-105 transition-transform duration-1000"
                />
              </div>
              <div className="space-y-4">
                <span className="text-[10px] uppercase tracking-widest text-neutral-400">{service.subtitle}</span>
                <h4 className="text-2xl font-serif italic">{service.title}</h4>
                <p className="text-sm text-neutral-500 leading-relaxed font-light">
                  {service.description}
                </p>
                <p className="text-xs text-black font-medium italic">
                  Hasil: {service.outcome}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 text-center">
          <Button 
            variant="outline"
            size="lg"
            className="rounded-full border-black hover:bg-black hover:text-white h-16 px-12 text-xs uppercase tracking-widest transition-all duration-500"
            onClick={() => window.open('https://wa.me/6285211888790', '_blank')}
          >
            <MessageCircle className="w-4 h-4 mr-2" />
            Tanya Jadwal Kelas
          </Button>
        </div>
      </div>
    </section>
  );
}
