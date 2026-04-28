import { motion } from "motion/react";

const services = [
  { id: "01", title: "Implantologie", desc: "Implanturi permanente dentare, rezistente și cu un aspect natural." },
  { id: "02", title: "Fațete Dentare", desc: "Fațete personalizate din porțelan pentru un zâmbet estetic impecabil." },
  { id: "03", title: "Tratamente de Restaurare", desc: "Soluții avansate pentru dinții deteriorați pentru a vă reda funcționalitatea." },
  { id: "04", title: "Ortodonție", desc: "Aparate dentare invizibile și soluții moderne pentru o aliniere perfectă a dinților." },
];

export function Services() {
  return (
    <section id="services" className="py-32 px-6 md:px-12 max-w-7xl mx-auto relative border-t border-border bg-brand-light">
      <div className="flex flex-col md:flex-row gap-16 justify-between items-start mb-20">
        <h2 className="text-4xl md:text-6xl font-serif font-light text-brand-dark">
          Serviciile<br/>Noastre
        </h2>
        <p className="max-w-md text-text-muted leading-relaxed">
          Combinăm tehnologia dentară de ultimă generație cu o viziune artistică inegalabilă pentru a oferi tratamente perfecte atât funcțional, cât și vizual.
        </p>
      </div>

      <div className="grid grid-cols-1 divide-y divide-border border-y border-border">
        {services.map((service, idx) => (
          <motion.div 
            key={service.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className="group py-8 md:py-12 flex flex-col md:flex-row items-baseline gap-4 md:gap-12 hover:bg-brand-light-alt/50 px-4 -mx-4 transition-colors cursor-pointer"
          >
            <span className="font-serif italic text-xl md:text-2xl text-text-muted/40 group-hover:text-brand-gold transition-colors">
              {service.id}
            </span>
            <div className="flex-1">
              <h3 className="text-2xl md:text-4xl font-light mb-2 text-brand-dark">{service.title}</h3>
              <p className="text-text-muted text-sm md:text-base max-w-lg">{service.desc}</p>
            </div>
            <div className="w-12 h-12 rounded-full border border-border flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
               <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-brand-gold"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
