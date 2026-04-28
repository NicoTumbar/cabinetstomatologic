export function Footer() {
  return (
    <footer className="py-20 px-6 md:px-12 border-t border-border bg-brand-light mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <a href="/" className="text-3xl tracking-tighter block mb-6 text-brand-dark">
            <span className="font-serif italic text-brand-gold">Dental</span>Arts.
          </a>
          <p className="text-text-muted max-w-sm mb-8">
            Stabilim un nou standard în stomatologia restaurativă și estetică.
          </p>
          <div className="flex gap-4">
            {/* Social links placeholders */}
            <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:border-brand-gold transition-colors cursor-pointer text-text-muted hover:text-brand-gold">
              In
            </div>
            <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:border-brand-gold transition-colors cursor-pointer text-text-muted hover:text-brand-gold">
              Fb
            </div>
          </div>
        </div>

        <div>
          <h4 className="uppercase tracking-widest text-xs font-semibold mb-6 text-brand-gold">Explorează</h4>
          <ul className="space-y-4 text-text-muted">
            <li><a href="#services" className="hover:text-brand-dark transition-colors">Servicii</a></li>
            <li><a href="#about" className="hover:text-brand-dark transition-colors">Viziunea Noastră</a></li>
            <li><a href="#team" className="hover:text-brand-dark transition-colors">Clinica</a></li>
            <li><a href="#booking" className="hover:text-brand-dark transition-colors">Programare Online</a></li>
          </ul>
        </div>

        <div>
          <h4 className="uppercase tracking-widest text-xs font-semibold mb-6 text-brand-gold">Contact</h4>
          <ul className="space-y-4 text-text-muted">
            <li>Str. Primăverii nr. 10</li>
            <li>București, România</li>
            <li className="mt-6"><a href="tel:+40700000000" className="hover:text-brand-dark transition-colors">+40 700 000 000</a></li>
            <li><a href="mailto:salut@dentalarts.ro" className="hover:text-brand-dark transition-colors">salut@dentalarts.ro</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-border text-center md:text-left flex flex-col md:flex-row justify-between text-xs text-text-muted/60 uppercase tracking-widest">
        <p>&copy; {new Date().getFullYear()} Dental Arts. Toate drepturile rezervate.</p>
        <div className="flex gap-4 mt-4 md:mt-0 justify-center">
          <a href="#" className="hover:text-brand-dark transition-colors">Confidențialitate</a>
          <a href="#" className="hover:text-brand-dark transition-colors">Termeni</a>
        </div>
      </div>
    </footer>
  );
}
