// ServicesSection: de drie pakketten met prijzen.
// De inhoud komt uit data/services.ts. Eén pakket = één ServiceCard.
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import ServiceCard from './ServiceCard';
import { servicePackages } from '../data/services';

type ServicesSectionProps = {
  onKiesPakket: (id: string) => void;
};

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.1,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.9,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

function ServicesSection({ onKiesPakket }: ServicesSectionProps) {
  return (
    <section
      id="diensten"
      className="relative w-full bg-black text-[#E8DFD8] font-sans selection:bg-[#cbb59d] selection:text-black pt-8 pb-24 px-6 sm:px-12 lg:px-20 overflow-hidden"
    >
      {/* Zachte gouden gloed op de achtergrond */}
      <div className="absolute top-1/4 right-1/4 w-[34rem] h-[34rem] bg-[#D4AF37]/5 rounded-full blur-[170px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/4 w-[28rem] h-[28rem] bg-[#8C6D4F]/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Kleine regel boven de titel */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center space-x-4 mb-7"
        >
          <span
            className="text-[11px] font-medium tracking-[0.35em] uppercase text-[#D4AF37]"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            03 / DIENSTEN & PAKKETTEN
          </span>
          <div className="w-20 h-[1px] bg-gradient-to-r from-[#D4AF37]/80 via-[#8C6D4F]/40 to-transparent" />
        </motion.div>

        {/* Titel */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12"
        >
          <h2
            className="text-[clamp(2.4rem,12vw,4.5rem)] lg:text-[5.5rem] tracking-tight uppercase leading-[0.85] select-none"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#D5CBC0] to-[#605448] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
              HOE IK JOUW MERK
            </span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#F7E7C4] via-[#C99E5D] to-[#543B1A] drop-shadow-[0_8px_25px_rgba(201,158,93,0.35)]">
              HELP GROEIEN.
            </span>
          </h2>
        </motion.div>

        {/* De drie kaarten: onder elkaar op gsm, naast elkaar vanaf 1024 px */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch"
        >
          {servicePackages.map((pakket) => (
            <motion.div key={pakket.id} variants={cardVariants} whileHover={{ y: -5, transition: { duration: 0.25 } }}>
              <ServiceCard pakket={pakket} onKiesPakket={onKiesPakket} />
            </motion.div>
          ))}
        </motion.div>

        {/* Kleine noot onder de kaarten */}
        <p
          className="mt-8 text-[11px] font-light text-[#A98C6E] leading-relaxed"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          * Alle vermelde prijzen zijn exclusief btw. Officiële zakelijke facturatie mogelijk (o.a. via Smart.be).
        </p>
      </div>
    </section>
  );
}

export default ServicesSection;
