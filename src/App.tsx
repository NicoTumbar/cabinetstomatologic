/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { About } from './components/About';
import { Team } from './components/Team';
import { Booking } from './components/Booking';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-brand-gold selection:text-white bg-brand-light">
      <Navbar />
      
      <main>
        <Hero />
        <Services />
        <About />
        <Team />
        <Booking />
      </main>

      <Footer />
    </div>
  );
}
