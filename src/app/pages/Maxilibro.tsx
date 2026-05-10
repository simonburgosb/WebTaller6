import { motion } from "motion/react";
import { BookOpen, Hand, Sparkles, ChevronRight } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
  viewport: { once: true, margin: "-80px" },
};

const howItWorks = [
  {
    icon: Hand,
    title: "Lectura de gestos",
    description:
      "El Maxilibro reconoce los gestos de las manos del lector mediante sensores de visión. Señalar, acercar o pasar la mano sobre una página activa el contenido correspondiente sin necesidad de tocar ningún dispositivo.",
  },
  {
    icon: Sparkles,
    title: "Historias vivas",
    description:
      "Cada historia que llega del Chismógrafo —revisada y titulada por inteligencia artificial— se convierte en una nueva página del libro. El Maxilibro crece con cada visita al museo.",
  },
  {
    icon: BookOpen,
    title: "Audio original",
    description:
      "Junto al texto y el título generado, el lector puede acceder al audio original grabado por la persona que compartió su historia en el Chismógrafo.",
  },
];

const timeline = [
  { step: "Investigación de campo", desc: "Recopilación de relatos orales, oficios y memorias con habitantes y matronas de Santa Fe de Antioquia." },
  { step: "Diseño editorial", desc: "Creación del lenguaje gráfico inspirado en archivos históricos, cuadernos de campo y herbarios del territorio." },
  { step: "Integración tecnológica", desc: "Desarrollo del sistema de reconocimiento de gestos con las manos que activa el contenido digital de cada página." },
  { step: "Conexión con el Chismógrafo", desc: "Cada nueva historia aceptada por la IA del Chismógrafo se escribe automáticamente como una nueva página del libro." },
];

export default function Maxilibro() {
  return (
    <div className="pt-20">
      {/* HERO */}
      <section className="relative h-[70vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 bg-[#1F4D3B]">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1627745534341-2e9d6260a970?w=1920&h=900&fit=crop&auto=format"
            alt="Maxilibro — libro interactivo de memorias"
            className="w-full h-full object-cover opacity-40 mix-blend-multiply"
          />
        </div>
        <motion.div
          className="relative z-10 max-w-5xl mx-auto px-8 pb-20 w-full"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <div className="flex items-center gap-3 mb-6 text-[#E8DCC8]/70 text-xs tracking-widest uppercase">
            <BookOpen className="w-4 h-4" />
            Experiencia 01
          </div>
          <h1 className="text-7xl md:text-8xl text-white mb-6" style={{ fontFamily: "Georgia, serif" }}>
            Maxilibro
          </h1>
          <p className="text-2xl text-[#E8DCC8] max-w-2xl leading-relaxed">
            Un libro de gran formato que crece con cada historia compartida. Su contenido cambia con cada visitante que se atreve a contar.
          </p>
        </motion.div>
      </section>

      {/* DESCRIPTION */}
      <section className="py-32 px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-12 gap-16 items-start">
          <motion.div {...fadeInUp} className="col-span-12 md:col-span-7 space-y-8">
            <p className="text-2xl leading-relaxed text-[#2C2416]" style={{ fontFamily: "Georgia, serif" }}>
              El Maxilibro es un artefacto físico de grandes dimensiones —pensado para ser explorado en comunidad— que almacena y activa memorias del territorio de Santa Fe de Antioquia.
            </p>
            <p className="text-lg leading-relaxed text-[#6B5E4F]">
              A diferencia de un libro convencional, no se pasa ninguna hoja con los dedos: el sistema reconoce los gestos de las manos del lector y activa el contenido de cada página de forma gestual e intuitiva. Señalar, acercar la mano, detenerla sobre una ilustración —cada gesto abre una capa distinta de la historia.
            </p>
            <p className="text-lg leading-relaxed text-[#6B5E4F]">
              Lo más singular del Maxilibro es que <em>no tiene un número fijo de páginas</em>. Cada historia que alguien graba en el Chismógrafo y es validada por inteligencia artificial se convierte automáticamente en una nueva entrada del libro: con su título, su resumen y su audio original. El libro crece con el museo.
            </p>
            <p className="text-lg leading-relaxed text-[#6B5E4F]">
              El diseño editorial está inspirado en cuadernos de campo, herbarios y mapas históricos del territorio, haciendo del objeto mismo una pieza estética coherente con el patrimonio que preserva.
            </p>
          </motion.div>
          <motion.div {...fadeInUp} className="col-span-12 md:col-span-5 space-y-6">
            <div className="bg-[#E8DCC8]/40 rounded-xl p-8 border border-[#2C2416]/10">
              <h3 className="text-xs tracking-widest uppercase text-[#6B5E4F] mb-6">Ficha técnica</h3>
              <dl className="space-y-4">
                {[
                  ["Formato", "Gran formato físico"],
                  ["Interacción", "Reconocimiento de gestos con las manos"],
                  ["Páginas", "Variable — crece con cada historia"],
                  ["Contenido por página", "Texto, título y audio original"],
                  ["Fuente de historias", "Chismógrafo + investigación de campo"],
                  ["Idioma", "Español"],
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

      {/* GALLERY */}
      <section className="pb-32 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-12 gap-4">
            <motion.div {...fadeInUp} className="col-span-12 md:col-span-8 bg-[#E8DCC8] rounded-xl overflow-hidden h-96">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1753756510738-33a176dd3b0a?w=1200&h=700&fit=crop&auto=format"
                alt="Páginas del Maxilibro abiertas"
                className="w-full h-full object-cover"
              />
            </motion.div>
            <motion.div {...fadeInUp} className="col-span-12 md:col-span-4 bg-[#E8DCC8] rounded-xl overflow-hidden h-96">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1773064525085-304ec4787e5a?w=600&h=700&fit=crop&auto=format"
                alt="Detalle tipográfico del Maxilibro"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-32 px-8 bg-[#E8DCC8]/30">
        <div className="max-w-6xl mx-auto">
          <motion.h2 {...fadeInUp} className="text-4xl mb-16 text-[#2C2416]" style={{ fontFamily: "Georgia, serif" }}>
            Cómo funciona
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {howItWorks.map((f, idx) => (
              <motion.div
                key={f.title}
                {...fadeInUp}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="space-y-4"
              >
                <div className="w-12 h-12 rounded-full bg-[#1F4D3B] flex items-center justify-center">
                  <f.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl text-[#2C2416]" style={{ fontFamily: "Georgia, serif" }}>
                  {f.title}
                </h3>
                <p className="text-[#6B5E4F] leading-relaxed">{f.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="py-32 px-8">
        <div className="max-w-4xl mx-auto">
          <motion.h2 {...fadeInUp} className="text-4xl mb-16 text-[#2C2416]" style={{ fontFamily: "Georgia, serif" }}>
            Proceso de creación
          </motion.h2>
          <div className="space-y-0">
            {timeline.map((item, idx) => (
              <motion.div
                key={item.step}
                {...fadeInUp}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex gap-8 pb-12 relative"
              >
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-[#D67855] flex-shrink-0 mt-1.5" />
                  {idx < timeline.length - 1 && (
                    <div className="w-px flex-1 bg-[#2C2416]/10 mt-2" />
                  )}
                </div>
                <div className="pb-4">
                  <h4 className="text-lg font-medium text-[#2C2416] mb-2">{item.step}</h4>
                  <p className="text-[#6B5E4F]">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="py-24 px-8 bg-[#1F4D3B] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div {...fadeInUp} className="space-y-6">
            <p className="text-4xl" style={{ fontFamily: "Georgia, serif" }}>
              Cada página, una voz. Cada voz, un territorio.
            </p>
            <div className="flex justify-center gap-8 mt-8 text-sm tracking-widest uppercase text-[#E8DCC8]/70">
              <a href="/experiencias/mapa-de-memorias" className="flex items-center gap-2 hover:text-white transition-colors">
                Siguiente: Mapa de memorias <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
