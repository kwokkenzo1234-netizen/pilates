'use client';

const testimonials = [
  {
    quote: "Akhirnya saya menemukan tempat di mana saya tidak merasa dihakimi karena tubuh yang kaku. Instrukturnya sangat sabar.",
    author: "Santi, 34",
  },
  {
    quote: "Nyeri punggung saya jauh berkurang setelah rutin ikut kelas grup kecil di sini. Suasana studionya sangat menenangkan.",
    author: "Maya, 42",
  },
  {
    quote: "Awalnya saya ragu karena belum pernah pilates, tapi program pemulanya sangat mudah diikuti dan nyaman.",
    author: "Rina, 28",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 overflow-hidden">
      <div className="container mx-auto px-4">
        <h2 className="text-center text-3xl font-semibold mb-16 italic font-serif text-muted-foreground">Kesan dari Mereka yang Telah Memulai</h2>
        
        <div className="grid md:grid-cols-3 gap-12">
          {testimonials.map((t, index) => (
            <div key={index} className="flex flex-col items-center text-center max-w-sm mx-auto">
              <div className="text-4xl text-primary/20 font-serif mb-4">“</div>
              <p className="text-lg text-foreground/80 leading-relaxed mb-6 italic">
                {t.quote}
              </p>
              <div className="w-10 h-px bg-border mb-4" />
              <p className="font-medium text-sm tracking-widest uppercase">{t.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
