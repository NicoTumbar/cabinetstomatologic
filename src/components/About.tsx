import { motion } from "motion/react";

export function About() {
  return (
    <section id="about" className="py-32 px-6 md:px-12 max-w-7xl mx-auto bg-brand-light">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative aspect-[3/4] rounded-t-full overflow-hidden border border-border bg-brand-light-alt"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-brand-light/40 via-transparent to-transparent z-10" />
          <img 
            src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800" 
            alt="Interior Clinică Dentară"
            className="w-full h-full object-cover"
          />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="uppercase tracking-[0.2em] text-brand-gold text-xs font-semibold mb-6 block">Viziunea Noastră</span>
          <h2 className="text-4xl md:text-5xl font-serif font-light leading-tight mb-8 text-brand-dark">
            Arta întâlnește <br/><span className="text-gradient-gold italic">Precizia Științifică.</span>
          </h2>
          
          <div className="space-y-6 text-text-muted text-lg font-light leading-relaxed">
            <p>
              Credem că zâmbetul este semnătura ta finală. Clinica noastră este construită pe filozofia conform căreia îngrijirea dentară ar trebui să fie o experiență de lux rafinat, nu doar o procedură clinică.
            </p>
            <p>
              Folosind instrumente avansate de diagnostic și tehnici minim invazive, creăm zâmbete personalizate care îți îmbunătățesc estetica facială naturală. Fiecare detaliu este luat în considerare, fiecare cură este planificată cu atenție.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-8 border-t border-border pt-12">
            <div>
              <p className="text-4xl font-serif text-brand-gold mb-2">15+</p>
              <p className="text-xs uppercase tracking-widest text-text-muted">Ani de Experiență</p>
            </div>
            <div>
              <p className="text-4xl font-serif text-brand-gold mb-2">5k+</p>
              <p className="text-xs uppercase tracking-widest text-text-muted">Zâmbete Transformate</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
