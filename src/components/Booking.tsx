import { motion } from "motion/react";
import { useState } from "react";
import { format } from "date-fns";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { CalendarIcon, Clock } from "lucide-react";
import { ro } from "date-fns/locale";

export function Booking() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const timeSlots = ["09:00", "10:30", "13:00", "14:30", "16:00"];

  return (
    <section id="booking" className="py-32 px-6 md:px-12 bg-brand-light-alt text-brand-dark rounded-t-[3rem] md:rounded-t-[5rem]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 justify-between">
        
        {/* Left Side: Copy */}
        <div className="flex-1 md:pr-12 md:border-r border-border">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-serif font-light mb-6 leading-tight">
              Programează o <br/><span className="italic text-brand-gold">Consultație</span>
            </h2>
            <p className="text-text-muted mb-12 max-w-md leading-relaxed text-lg">
              Alege momentul potrivit pentru evaluarea inițială. Alocăm timp generos pentru a înțelege obiectivele tale și pentru a crea un plan de tratament personalizat.
            </p>

            <div className="space-y-8 text-sm">
              <div className="flex items-start gap-4">
                <div className="p-3 border border-border rounded-full bg-brand-light">
                  <CalendarIcon className="w-5 h-5 text-brand-gold" />
                </div>
                <div>
                  <h4 className="uppercase tracking-widest font-semibold mb-1">Programare Flexibilă</h4>
                  <p className="text-text-muted">Rezervări online disponibile 24/7.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 border border-border rounded-full bg-brand-light">
                  <Clock className="w-5 h-5 text-brand-gold" />
                </div>
                <div>
                  <h4 className="uppercase tracking-widest font-semibold mb-1">Atenție Prioritară</h4>
                  <p className="text-text-muted">Fără așteptare inutilă. Timpul tău este respectat.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Calendar form */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex-1 md:pl-8 flex flex-col items-center"
        >
          <style>{`
            .rdp {
              --rdp-cell-size: 40px;
              --rdp-accent-color: var(--color-brand-gold);
              --rdp-background-color: var(--color-brand-light);
              margin: 0;
            }
            .rdp-day_selected, .rdp-day_selected:focus-visible, .rdp-day_selected:hover {
              color: white;
              background-color: var(--color-brand-gold);
            }
          `}</style>
          
          <div className="w-full max-w-md p-8 border border-border rounded-3xl shadow-sm bg-brand-light">
            <DayPicker
              mode="single"
              locale={ro}
              selected={selectedDate}
              onSelect={(d) => { setSelectedDate(d); setSelectedTime(null); }}
              disabled={{ before: new Date() }}
              className="mb-8 flex justify-center !w-full"
            />

            {selectedDate && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h4 className="text-center font-serif text-xl mb-4 italic text-brand-gold capitalize">
                  {format(selectedDate, "EEEE, d MMMM", { locale: ro })}
                </h4>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-2 mb-8">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`py-2 text-sm border rounded-lg transition-all ${selectedTime === time ? 'bg-brand-dark text-white border-brand-dark' : 'border-border text-text-muted hover:border-brand-gold hover:text-brand-dark'}`}
                    >
                      {time}
                    </button>
                  ))}
                </div>

                <div className="flex justify-center">
                  <button 
                    disabled={!selectedTime}
                    className="w-full bg-brand-dark text-white px-8 py-4 rounded-full uppercase tracking-widest text-sm hover:bg-brand-gold transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                  >
                    Confirmă Programarea
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
