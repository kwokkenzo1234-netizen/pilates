'use client';

import React from 'react';

export function Philosophy() {
  return (
    <section id="filosofi" className="py-24 md:py-48 px-6 md:px-12 bg-[#F8F7F4]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
        <div className="space-y-12">
          <h2 className="text-sm uppercase tracking-[0.3em] text-neutral-400">Filosofi Kami</h2>
          <div className="space-y-8">
            <h3 className="text-4xl md:text-6xl font-serif leading-tight">
              Tubuh Anda adalah rumah, <br />
              <span className="italic">bukan proyek perbaikan.</span>
            </h3>
            <p className="text-xl text-neutral-600 font-light leading-relaxed">
              Kami percaya bahwa gerakan seharusnya terasa membebaskan, bukan membebani. 
              Di sini, kami tidak mengejar estetika yang kaku, melainkan kesadaran akan 
              setiap tarikan napas dan kontrol otot yang presisi.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-12 pt-24">
            <div className="space-y-4">
              <span className="text-2xl font-serif italic">Sebelum</span>
              <p className="text-sm text-neutral-500 leading-relaxed">
                Tubuh terasa kaku, punggung yang sering nyeri, dan rasa lelah yang menetap meski sudah beristirahat.
              </p>
            </div>
            <img 
              src="https://images.unsplash.com/photo-1697274862995-6995dd2285e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600" 
              alt="Pilates session" 
              className="w-full aspect-[3/4] object-cover grayscale"
            />
          </div>
          <div className="space-y-12">
            <img 
              src="https://images.unsplash.com/photo-1654613412232-10aaf36df8a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600" 
              alt="Pilates studio" 
              className="w-full aspect-[3/4] object-cover grayscale"
            />
            <div className="space-y-4">
              <span className="text-2xl font-serif italic">Sesudah</span>
              <p className="text-sm text-neutral-500 leading-relaxed">
                Langkah yang lebih ringan, postur yang tegak secara alami, dan ketenangan pikiran yang terbawa hingga ke luar studio.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
