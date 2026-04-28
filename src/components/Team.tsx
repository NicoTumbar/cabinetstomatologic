import { motion } from "motion/react";

const team = [
  {
    name: "Dr. Elena Popescu",
    role: "Medic Primar Prostodont",
    img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=600"
  },
  {
    name: "Dr. Andrei Ionescu",
    role: "Specialist Estetică Dentară",
    img: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=600"
  },
  {
    name: "Maria Radu",
    role: "Igienist Dentar",
    img: "https://images.unsplash.com/photo-1594824436922-2f168f0ebec2?auto=format&fit=crop&q=80&w=600"
  }
];

export function Team() {
  return (
    <section id="team" className="py-32 px-6 md:px-12 max-w-7xl mx-auto relative border-t border-border bg-brand-light">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div>
          <span className="uppercase tracking-[0.2em] text-brand-gold text-xs font-semibold mb-6 block">Experții Noștri</span>
          <h2 className="text-4xl md:text-5xl font-serif font-light text-brand-dark">
            Cunoaște <span className="italic text-gradient-gold">Echipa</span>
          </h2>
        </div>
        <p className="max-w-md text-text-muted text-sm md:text-base leading-relaxed hidden md:block">
          Echipa noastră de profesioniști dedicați aduce zeci de ani de experiență combinată în stomatologia avansată, asigurându-ne că fiecare pacient primește îngrijire la cele mai înalte standarde, într-un mediu relaxant.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {team.map((member, idx) => (
          <motion.div
            key={member.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.15 }}
            className="group cursor-pointer"
          >
            <div className="relative aspect-[3/4] mb-6 overflow-hidden rounded-2xl bg-brand-light-alt transition-all duration-700 ease-in-out">
              <img 
                src={member.img} 
                alt={member.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-in-out"
              />
            </div>
            <h3 className="text-2xl font-serif mb-1 text-brand-dark group-hover:text-brand-gold transition-colors">{member.name}</h3>
            <p className="uppercase tracking-widest text-xs text-text-muted">{member.role}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
