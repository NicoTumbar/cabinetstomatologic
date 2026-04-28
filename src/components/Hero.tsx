import { motion } from "motion/react";

export function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex flex-col justify-center px-6 md:px-12 pt-20 overflow-hidden bg-brand-light">
      {/* Background Decorative Graphic */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top,_var(--color-brand-light-alt),_transparent_80%)] opacity-80"></div>
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-brand-gold/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto w-full mt-12 md:mt-0">
        <div className="flex flex-col md:flex-row gap-12 items-end justify-between">
          <div className="flex-1">
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-brand-gold uppercase tracking-[0.2em] text-xs md:text-sm mb-6 font-medium"
            >
              Estetică & Restaurare Avansată
            </motion.p>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="text-6xl md:text-8xl lg:text-[10vw] leading-[0.9] font-serif font-light tracking-tight text-brand-dark"
            >
              Estetică<br />
              <span className="italic text-gradient-gold">Dentară</span><br />
              Premium.
            </motion.h1>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="w-full md:w-1/3 mb-4 md:mb-12"
          >
            <p className="text-text-muted text-sm md:text-base leading-relaxed max-w-md">
              Tratamente stomatologice de top, folosind tehnologie modernă și grijă expertă. Redefinim zâmbetul tău cu precizie și artă.
            </p>
            <div className="mt-8">
              <a href="#booking" className="inline-flex items-center justify-center w-32 h-32 rounded-full border border-border hover:border-brand-gold hover:text-brand-gold text-brand-dark transition-colors duration-500 text-sm uppercase tracking-widest relative group">
                <span className="absolute inset-0 rounded-full scale-0 group-hover:scale-100 bg-brand-gold/5 transition-transform duration-500 ease-out"></span>
                Explorează
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
