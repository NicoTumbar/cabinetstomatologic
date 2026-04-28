import { motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4 md:px-12 md:py-6 text-brand-dark bg-brand-light/80 backdrop-blur-md border-b border-border">
      <nav className="flex items-center justify-between">
        <a href="/" className="text-2xl tracking-tighter">
          <span className="font-serif">Dental</span>Arts.
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 text-sm uppercase tracking-widest font-medium">
          <a href="#services" className="hover:text-brand-gold transition-colors">Servicii</a>
          <a href="#about" className="hover:text-brand-gold transition-colors">Despre Noi</a>
          <a href="#team" className="hover:text-brand-gold transition-colors">Echipa</a>
          <a href="#booking" className="border border-border rounded-full px-6 py-2 hover:bg-brand-dark hover:text-white hover:border-brand-dark transition-all duration-300">
            Programează-te
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden z-50 text-brand-dark" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed inset-0 bg-brand-light z-40 flex flex-col items-center justify-center gap-8 text-2xl font-serif text-brand-dark"
        >
          <a href="#services" onClick={() => setIsOpen(false)}>Servicii</a>
          <a href="#about" onClick={() => setIsOpen(false)}>Despre Noi</a>
          <a href="#team" onClick={() => setIsOpen(false)}>Echipa</a>
          <a href="#booking" className="text-brand-gold" onClick={() => setIsOpen(false)}>Programează-te</a>
        </motion.div>
      )}
    </header>
  );
}
