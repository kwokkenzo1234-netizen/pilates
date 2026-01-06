'use client';

import { CheckCircle2, Heart, Shield, Users } from 'lucide-react';

const reasons = [
  {
    icon: Users,
    title: "Perhatian Personal",
    description: "Kami membimbing Anda, bukan sekadar memberikan instruksi di depan kelas.",
  },
  {
    icon: Shield,
    title: "Lingkungan Aman",
    description: "Prioritas kami adalah keamanan tubuh Anda. Bergerak sesuai ritme pribadi tanpa tekanan.",
  },
  {
    icon: Heart,
    title: "Tanpa Penghakiman",
    description: "Setiap tubuh diterima dengan hangat di sini. Fokus pada kemajuan, bukan perbandingan.",
  },
  {
    icon: CheckCircle2,
    title: "Instruktur Berpengalaman",
    description: "Ahli dalam anatomi dan kontrol gerak untuk memastikan teknik yang tepat.",
  },
];

export function WhyUs() {
  return (
    <section id="why-us" className="py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
            <h2 className="text-3xl lg:text-5xl font-semibold mb-8 leading-tight">
              Lebih dari Sekadar Olahraga, Ini adalah Ruang untuk Bertumbuh.
            </h2>
            <p className="text-xl opacity-80 mb-12 leading-relaxed">
              Kami percaya bahwa gerakan yang sadar adalah kunci menuju hidup yang lebih berkualitas. Di CoreStudio, Anda bukan hanya angka, Anda adalah cerita yang kami hargai.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-8">
              {reasons.map((reason, index) => (
                <div key={index} className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary-foreground/10 flex items-center justify-center">
                    <reason.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-medium">{reason.title}</h3>
                  <p className="opacity-70 leading-relaxed">{reason.description}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="lg:w-1/2 relative">
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden relative shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1608857924365-4d5ffdf5657e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                alt="Instructor guiding student"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-primary/20" />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-accent rounded-full -z-10 blur-3xl opacity-50" />
          </div>
        </div>
      </div>
    </section>
  );
}
