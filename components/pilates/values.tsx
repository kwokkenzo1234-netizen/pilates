'use client';

import React from 'react';

const values = [
  {
    title: "Bimbingan yang Sabar",
    description: "Kami membimbing Anda, tidak memburu Anda. Setiap repetisi dilakukan dengan perhatian penuh pada keamanan tubuh."
  },
  {
    title: "Tanpa Penghakiman",
    description: "Ruang kami terbuka untuk segala bentuk tubuh dan tingkat kebugaran. Datanglah apa adanya."
  },
  {
    title: "Perhatian Personal",
    description: "Dengan kelas yang kecil, instruktur kami mengenal setiap batasan dan potensi tubuh Anda secara mendalam."
  }
];

export function Values() {
  return (
    <section id="mengapa-kami" className="py-24 md:py-48 px-6 md:px-12 bg-[#F8F7F4]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-24">
        <div className="space-y-12">
          <h2 className="text-sm uppercase tracking-[0.3em] text-neutral-400">Mengapa Studio Kami</h2>
          <h3 className="text-4xl md:text-6xl font-serif leading-tight">
            Bergerak sesuai <br />
            <span className="italic">kecepatan tubuh Anda.</span>
          </h3>
        </div>

        <div className="space-y-16">
          {values.map((val, i) => (
            <div key={i} className="space-y-4 border-b border-neutral-200 pb-12">
              <h4 className="text-xl font-serif italic">{val.title}</h4>
              <p className="text-neutral-500 font-light leading-relaxed">
                {val.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-48 max-w-4xl mx-auto text-center space-y-12">
        <h2 className="text-sm uppercase tracking-[0.3em] text-neutral-400">Suara Mereka</h2>
        <div className="space-y-8">
          <p className="text-3xl md:text-5xl font-serif italic leading-tight text-neutral-800">
            "Akhirnya saya menemukan tempat di mana saya merasa nyaman bergerak lagi tanpa rasa takut akan cedera."
          </p>
          <p className="text-sm uppercase tracking-widest text-neutral-400">— Sarah, Member Sejak 2023</p>
        </div>
      </div>
    </section>
  );
}
