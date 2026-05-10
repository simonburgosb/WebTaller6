import { motion } from "motion/react";
import { Map, ChevronRight } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import mapaImg from "@/imports/Mapa_Final_Santa_Fe_de_Antioquia.png";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
  viewport: { once: true, margin: "-80px" },
};

const zones = [
  {
    number: "01",
    label: "Zona Norte",
    desc: "Una matrona narra los oficios y saberes que se transmitían en los barrios del norte del casco urbano.",
  },
  {
    number: "02",
    label: "Zona Centro",
    desc: "El corazón histórico del municipio: relatos sobre la plaza, la iglesia y el intercambio cotidiano de la vida colonial.",
  },
  {
    number: "03",
    label: "Zona del Río",
    desc: "Memorias en torno al Río Tonusco y la tradición pesquera del bagre rayado, especie emblema de Santa Fe de Antioquia.",
  },
  {
    number: "04",
    label: "Zona Sur",
    desc: "Historias sobre cocina tradicional, plantas medicinales y rituales familiares propios del sur del municipio.",
  },
  {
    number: "05",
    label: "Zona Periférica",
    desc: "Relatos de los caminos, veredas y conexiones con el territorio rural que rodea el casco urbano.",
  },
];

export default function MapaDeMemorias() {
  return (
    <div className="pt-20">
      {/* HERO */}
      <section className="relative h-[70vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 bg-[#2C2416]">
          <ImageWithFallback
            src={mapaImg}
            alt="Mapa ilustrado del casco urbano de Santa Fe de Antioquia"
            className="w-full h-full object-cover opacity-40"
          />
        </div>
        <motion.div
          className="relative z-10 max-w-5xl mx-auto px-8 pb-20 w-full"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <div className="flex items-center gap-3 mb-6 text-[#E8DCC8]/70 text-xs tracking-widest uppercase">
            <Map className="w-4 h-4" />
            Experiencia 02
          </div>
          <h1 className="text-7xl md:text-8xl text-white mb-6" style={{ fontFamily: "Georgia, serif" }}>
            Mapa de memorias
          </h1>
          <p className="text-2xl text-[#E8DCC8] max-w-2xl leading-relaxed">
            Una cartografía viva donde el territorio de Santa Fe se convierte en el soporte de sus propias historias, narradas por las voces que lo conocen.
          </p>
        </motion.div>
      </section>

      {/* DESCRIPTION */}
      <section className="py-32 px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-12 gap-16 items-start">
          <motion.div {...fadeInUp} className="col-span-12 md:col-span-7 space-y-8">
            <p className="text-2xl leading-relaxed text-[#2C2416]" style={{ fontFamily: "Georgia, serif" }}>
              El Mapa de Memorias es una instalación física que transforma la cartografía del casco urbano de Santa Fe de Antioquia en un sistema de narración auditiva activado por el propio visitante.
            </p>
            <p className="text-lg leading-relaxed text-[#6B5E4F]">
              Sobre una mesa de aproximadamente 30 × 30 cm reposa la ilustración del mapa urbano. El visitante recibe fichas que puede colocar sobre zonas específicas del mapa: al hacerlo, la tecnología NFC detecta la ubicación exacta y activa una narración de audio de una de nuestras matronas seleccionadas, que comparte sus memorias sobre ese lugar del territorio.
            </p>
            <p className="text-lg leading-relaxed text-[#6B5E4F]">
              Son cinco zonas en total, cinco voces, cinco relatos distintos que se activan según el recorrido que el visitante decida hacer por el mapa.
            </p>
          </motion.div>
          <motion.div {...fadeInUp} className="col-span-12 md:col-span-5">
            <div className="bg-[#E8DCC8]/40 rounded-xl p-8 border border-[#2C2416]/10">
              <h3 className="text-xs tracking-widest uppercase text-[#6B5E4F] mb-6">Ficha técnica</h3>
              <dl className="space-y-4">
                {[
                  ["Dimensiones", "~30 × 30 cm"],
                  ["Formato", "Instalación física con mesa"],
                  ["Tecnología", "NFC — fichas sobre el mapa"],
                  ["Zonas activas", "5 zonas con narración única"],
                  ["Narradoras", "Matronas seleccionadas de Santa Fe"],
                  ["Contenido por zona", "Relato de audio original"],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between items-baseline border-b border-[#2C2416]/10 pb-3">
                    <dt className="text-sm text-[#6B5E4F]">{label}</dt>
                    <dd className="text-sm text-[#2C2416] font-medium text-right max-w-[55%]">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>
        </div>
      </section>

      {/* MAP ILLUSTRATION */}
      <section className="pb-20 px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div {...fadeInUp} className="space-y-6">
            <h2 className="text-4xl text-[#2C2416]" style={{ fontFamily: "Georgia, serif" }}>
              La ilustración del territorio
            </h2>
            <p className="text-lg text-[#6B5E4F] max-w-3xl leading-relaxed">
              La cartografía que da vida a esta instalación no es un mapa convencional. A partir de una investigación sobre la tradición pesquera de Santa Fe de Antioquia —donde el bagre rayado es la especie más emblemática del Río Tonusco— el equipo descubrió que el casco urbano del municipio tiene una forma sorprendentemente similar a la de un pez. Esta coincidencia inspiró la ilustración: un mapa que es al mismo tiempo documento histórico y metáfora visual del territorio y sus habitantes.
            </p>
          </motion.div>
          <motion.div {...fadeInUp} className="mt-12 rounded-2xl overflow-hidden shadow-2xl bg-[#E8DCC8]">
            <ImageWithFallback
              src={mapaImg}
              alt="Mapa ilustrado del casco urbano de Santa Fe de Antioquia con forma de bagre rayado"
              className="w-full object-contain"
            />
          </motion.div>
        </div>
      </section>

      {/* ZONES */}
      <section className="py-32 px-8 bg-[#E8DCC8]/30">
        <div className="max-w-5xl mx-auto">
          <motion.h2 {...fadeInUp} className="text-4xl mb-4 text-[#2C2416]" style={{ fontFamily: "Georgia, serif" }}>
            Las cinco zonas
          </motion.h2>
          <motion.p {...fadeInUp} className="text-[#6B5E4F] mb-16 text-lg">
            Cada zona activa la voz de una matrona diferente, cuya selección y el relato que comparte están fundamentados en la investigación de campo del equipo.
          </motion.p>
          <div className="space-y-0">
            {zones.map((zone, idx) => (
              <motion.div
                key={zone.number}
                {...fadeInUp}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="flex gap-8 pb-10 relative"
              >
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-[#1F4D3B] text-white flex items-center justify-center text-xs font-medium flex-shrink-0">
                    {zone.number}
                  </div>
                  {idx < zones.length - 1 && (
                    <div className="w-px flex-1 bg-[#1F4D3B]/15 mt-2" />
                  )}
                </div>
                <div className="pb-2 pt-1">
                  <h4 className="text-xl text-[#2C2416] mb-2" style={{ fontFamily: "Georgia, serif" }}>
                    {zone.label}
                  </h4>
                  <p className="text-[#6B5E4F] leading-relaxed">{zone.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PHOTOS */}
      <section className="py-32 px-8">
        <div className="max-w-7xl mx-auto">
          <motion.h2 {...fadeInUp} className="text-4xl mb-16 text-[#2C2416]" style={{ fontFamily: "Georgia, serif" }}>
            El territorio en imágenes
          </motion.h2>
          <div className="grid grid-cols-12 gap-4">
            <motion.div {...fadeInUp} className="col-span-12 md:col-span-8 bg-[#E8DCC8] rounded-xl overflow-hidden h-80">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1729866293555-d86cc3e8ab25?w=1200&h=500&fit=crop&auto=format"
                alt="Arquitectura colonial de Santa Fe de Antioquia"
                className="w-full h-full object-cover"
              />
            </motion.div>
            <motion.div {...fadeInUp} className="col-span-12 md:col-span-4 bg-[#E8DCC8] rounded-xl overflow-hidden h-80">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1771980589898-0bf5cab95a30?w=600&h=500&fit=crop&auto=format"
                alt="Vida cotidiana en Santa Fe de Antioquia"
                className="w-full h-full object-cover"
              />
            </motion.div>
            <motion.div {...fadeInUp} className="col-span-12 md:col-span-4 bg-[#E8DCC8] rounded-xl overflow-hidden h-64">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=600&h=400&fit=crop&auto=format"
                alt="Vista aérea del territorio"
                className="w-full h-full object-cover"
              />
            </motion.div>
            <motion.div {...fadeInUp} className="col-span-12 md:col-span-8 bg-[#E8DCC8] rounded-xl overflow-hidden h-64">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1627745534341-2e9d6260a970?w=1000&h=400&fit=crop&auto=format"
                alt="Cuadernos de investigación de campo"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="py-24 px-8 bg-[#2C2416] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div {...fadeInUp} className="space-y-6">
            <p className="text-4xl" style={{ fontFamily: "Georgia, serif" }}>
              El mapa no es el territorio. Es su memoria.
            </p>
            <div className="flex justify-center gap-8 mt-8 text-sm tracking-widest uppercase text-[#E8DCC8]/70">
              <a href="/experiencias/chismografo" className="flex items-center gap-2 hover:text-white transition-colors">
                Siguiente: Chismógrafo <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
