'use client';

import { ArrowRight } from 'lucide-react';

const transformationItems = [
  {
    before: "Tubuh terasa kaku & tegang",
    after: "Gerakan terasa ringan & luwes",
  },
  {
    before: "Nyeri punggung akibat duduk lama",
    after: "Postur tubuh tegak & lebih kuat",
  },
  {
    before: "Mudah merasa lelah & stres",
    after: "Energi stabil & pikiran tenang",
  },
];

export function Transformation() {
  return (
    <section id="about" className="py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-semibold mb-4">Kembalikan Hubungan dengan Tubuh Anda</h2>
            <p className="text-muted-foreground text-lg italic font-serif">Transformasi yang melampaui fisik.</p>
          </div>
          
          <div className="grid gap-8">
            {transformationItems.map((item, index) => (
              <div 
                key={index}
                className="group flex flex-col md:flex-row items-center justify-between p-8 rounded-3xl bg-background border border-border/50 hover:border-primary/30 transition-all duration-500"
              >
                <div className="flex-1 text-center md:text-left mb-6 md:mb-0">
                  <span className="text-xs uppercase tracking-widest text-muted-foreground mb-2 block">Sebelum</span>
                  <p className="text-xl text-foreground/70">{item.before}</p>
                </div>
                
                <div className="px-8 hidden md:block">
                  <ArrowRight className="h-6 w-6 text-primary animate-pulse" />
                </div>
                
                <div className="flex-1 text-center md:text-right">
                  <span className="text-xs uppercase tracking-widest text-primary mb-2 block">Sesudah</span>
                  <p className="text-2xl font-medium text-foreground">{item.after}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
