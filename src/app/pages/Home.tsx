import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router";
import { ChevronDown, BookOpen, Map, MessageCircle, Users, ArrowRight, X } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useState } from "react";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
  viewport: { once: true, margin: "-100px" }
};

const experiences = [
  {
    title: "Maxilibro",
    slug: "maxilibro",
    description: "Un libro de gran formato que crece con cada historia compartida. Su contenido cambia con cada visitante que se atreve a contar.",
    icon: BookOpen,
    image: "https://images.unsplash.com/photo-1627745534341-2e9d6260a970?w=800&h=600&fit=crop&auto=format",
  },
  {
    title: "Mapa de memorias",
    slug: "mapa-de-memorias",
    description: "Una instalación física donde colocar una ficha sobre el mapa activa la voz de una matrona que narra las memorias de ese lugar.",
    icon: Map,
    image: "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&h=600&fit=crop&auto=format",
  },
  {
    title: "Chismógrafo",
    slug: "chismografo",
    description: "Una cabina aislada donde los visitantes pueden grabar su historia de forma anónima para que quede en el archivo del territorio.",
    icon: MessageCircle,
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&h=600&fit=crop&auto=format",
  },
];

const teamMembers = [
  { name: "Simón Burgos", role: "Dirección general" },
  { name: "Sebastián González", role: "Dirección de producto y UX" },
  { name: "Luis Parra", role: "Investigación social" },
  { name: "Ana Sofía Misas", role: "Arte conceptual y UI/UX" },
  { name: "Santiago Velasco", role: "Dirección técnica" },
  { name: "Felipe González", role: "Diseño mecánico y 3D" },
];

const journey = ["Descubrir el libro", "Explorar el mapa", "Escuchar historias", "Contar la propia"];

const processPhases = [
  {
    number: "01",
    name: "Investigación",
    description:
      "Trabajo de campo en Santa Fe de Antioquia: entrevistas con matronas, habitantes y conocedores del territorio. Recopilación de relatos orales, documentación fotográfica y estudio histórico de la región.",
  },
  {
    number: "02",
    name: "Diseño",
    description:
      "Conceptualización del sistema de experiencias y la identidad visual del proyecto. Diseño editorial del Maxilibro, ilustración cartográfica del mapa urbano y diseño industrial de los dispositivos físicos.",
  },
  {
    number: "03",
    name: "Prototipo",
    description:
      "Construcción de los primeros modelos funcionales del Maxilibro, la mesa del Mapa de Memorias y la cabina del Chismógrafo. Integración de tecnología de reconocimiento de gestos, NFC e inteligencia artificial.",
  },
  {
    number: "04",
    name: "Pruebas",
    description:
      "Validación con usuarios reales en entornos museográficos. Ajustes de usabilidad, revisión de la experiencia narrativa y refinamiento técnico de cada dispositivo antes del montaje final.",
  },
];

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1627745534341-2e9d6260a970?w=1200&h=900&fit=crop&auto=format",
    thumb: "https://images.unsplash.com/photo-1627745534341-2e9d6260a970?w=800&h=640&fit=crop&auto=format",
    alt: "Cuaderno de campo y registros de investigación",
  },
  {
    src: "https://images.unsplash.com/photo-1774005376989-8913324b8e4c?w=1200&h=900&fit=crop&auto=format",
    thumb: "https://images.unsplash.com/photo-1774005376989-8913324b8e4c?w=800&h=640&fit=crop&auto=format",
    alt: "Plantas y saberes herbarios tradicionales",
  },
  {
    src: "https://images.unsplash.com/photo-1729866293555-d86cc3e8ab25?w=1200&h=900&fit=crop&auto=format",
    thumb: "https://images.unsplash.com/photo-1729866293555-d86cc3e8ab25?w=800&h=640&fit=crop&auto=format",
    alt: "Arquitectura colonial de Santa Fe de Antioquia",
  },
  {
    src: "https://images.unsplash.com/photo-1753756510738-33a176dd3b0a?w=1200&h=900&fit=crop&auto=format",
    thumb: "https://images.unsplash.com/photo-1753756510738-33a176dd3b0a?w=800&h=640&fit=crop&auto=format",
    alt: "Páginas de archivo y documentación histórica",
  },
  {
    src: "https://images.unsplash.com/photo-1771980589898-0bf5cab95a30?w=1200&h=900&fit=crop&auto=format",
    thumb: "https://images.unsplash.com/photo-1771980589898-0bf5cab95a30?w=800&h=640&fit=crop&auto=format",
    alt: "Vida y mercado tradicional del municipio",
  },
  {
    src: "https://images.unsplash.com/photo-1748715712939-6b278c478663?w=1200&h=900&fit=crop&auto=format",
    thumb: "https://images.unsplash.com/photo-1748715712939-6b278c478663?w=800&h=640&fit=crop&auto=format",
    alt: "Botánica y conocimiento herbario ancestral",
  },
];

export default function Home() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <div className="overflow-x-hidden">

      {/* ── HERO ────────────────────────────────────── */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1680552507798-d046e6180ead?w=1920&h=1080&fit=crop&auto=format"
            alt="Santa Fe de Antioquia"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/55" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40" />
        </div>

        <motion.div
          className="relative z-10 text-center px-4 max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1 }}
        >
          <motion.p
            className="text-xs tracking-[0.35em] uppercase text-[#E8DCC8]/70 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Lumen Studio · Proyecto cultural interactivo
          </motion.p>
          <h1 className="text-7xl md:text-9xl text-white mb-6 leading-none" style={{ fontFamily: "Georgia, serif" }}>
            Memoria Viva
          </h1>
          <p className="text-2xl md:text-3xl text-[#E8DCC8] mb-10" style={{ fontFamily: "Georgia, serif" }}>
            Un vistazo a Santa Fe de Antioquia
          </p>
          <p className="text-lg text-white/80 max-w-2xl mx-auto leading-relaxed">
            Un sistema de experiencias interactivas que rescata, activa y hace crecer las memorias del territorio a través de tecnología, diseño y comunidad.
          </p>
        </motion.div>

        <motion.div
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="w-8 h-8 text-white/50" />
        </motion.div>
      </section>

      {/* ── INTRO ───────────────────────────────────── */}
      <section className="py-40 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-12 gap-12 items-center">
            <motion.div {...fadeInUp} className="col-span-12 md:col-span-5 space-y-3">
              <p className="text-xs tracking-[0.3em] uppercase text-[#D67855]">El proyecto</p>
              <h2 className="text-5xl md:text-6xl text-[#2C2416] leading-tight" style={{ fontFamily: "Georgia, serif" }}>
                La identidad de un lugar vive en quienes lo habitan
              </h2>
            </motion.div>
            <motion.div {...fadeInUp} className="col-span-12 md:col-span-6 md:col-start-7 space-y-6">
              <p className="text-xl leading-relaxed text-[#2C2416]">
                Santa Fe de Antioquia guarda siglos de historia en sus calles, en sus plazas y —sobre todo— en la memoria de sus habitantes. Matronas, pescadores, cocineras, artesanos: cada persona es un archivo vivo de saberes, relatos y oficios que no aparecen en ningún libro.
              </p>
              <p className="text-xl leading-relaxed text-[#6B5E4F]">
                <strong className="text-[#2C2416] font-medium">Memoria Viva</strong> es un proyecto que conecta esas historias orales con el visitante del museo a través de tres experiencias físico-digitales diseñadas para descubrir, recorrer y construir el patrimonio del territorio colectivamente.
              </p>
              <p className="text-lg leading-relaxed text-[#6B5E4F]">
                No es un archivo pasivo. Es un sistema que crece: cada historia que alguien se atreve a contar se convierte en parte permanente del proyecto.
              </p>
            </motion.div>
          </div>

          <motion.div {...fadeInUp} className="mt-24 grid grid-cols-12 gap-4">
            <div className="col-span-12 md:col-span-8 bg-[#E8DCC8] rounded-xl overflow-hidden h-[480px]">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1627745534341-2e9d6260a970?w=1200&h=700&fit=crop&auto=format"
                alt="Cuadernos de investigación de campo en Santa Fe de Antioquia"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="col-span-12 md:col-span-4 flex flex-col gap-4">
              <div className="bg-[#1F4D3B] rounded-xl flex-1 flex flex-col items-start justify-end p-8">
                <p className="text-5xl text-white mb-2" style={{ fontFamily: "Georgia, serif" }}>3</p>
                <p className="text-[#E8DCC8] text-sm tracking-widest uppercase">Experiencias interactivas</p>
              </div>
              <div className="bg-[#D67855] rounded-xl flex-1 flex flex-col items-start justify-end p-8">
                <p className="text-5xl text-white mb-2" style={{ fontFamily: "Georgia, serif" }}>∞</p>
                <p className="text-white/80 text-sm tracking-widest uppercase">Historias por descubrir</p>
              </div>
              <div className="bg-[#E8DCC8] rounded-xl flex-1 flex flex-col items-start justify-end p-8">
                <p className="text-5xl text-[#2C2416] mb-2" style={{ fontFamily: "Georgia, serif" }}>5</p>
                <p className="text-[#6B5E4F] text-sm tracking-widest uppercase">Voces de matronas</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── PROBLEM ─────────────────────────────────── */}
      <section className="py-32 px-8 bg-[#E8DCC8]/30">
        <div className="max-w-5xl mx-auto">
          <motion.h2 {...fadeInUp} className="text-5xl mb-12 text-[#2C2416]" style={{ fontFamily: "Georgia, serif" }}>
            Tenemos un problema
          </motion.h2>
          <motion.div {...fadeInUp} className="space-y-6 mb-16">
            {[
              "Desconexión entre las historias de la comunidad y su representación en el museo",
              "Muchos relatos existen únicamente de forma oral y están en riesgo de desaparecer",
              "Las experiencias culturales suelen ser poco interactivas y excluyen al visitante como participante",
            ].map((problem) => (
              <div key={problem} className="flex items-start gap-4">
                <div className="w-2 h-2 bg-[#D67855] rounded-full mt-3 flex-shrink-0" />
                <p className="text-xl text-[#2C2416]">{problem}</p>
              </div>
            ))}
          </motion.div>
          <motion.div {...fadeInUp}>
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1761788457305-7ad0e2fed4ec?w=1200&h=500&fit=crop&auto=format"
              alt="Calles del casco histórico de Santa Fe de Antioquia"
              className="w-full h-96 object-cover rounded-xl shadow-lg"
            />
          </motion.div>
        </div>
      </section>

      {/* ── CONCEPT ─────────────────────────────────── */}
      <section className="py-32 px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-12 gap-12 items-center">
          <motion.div {...fadeInUp} className="col-span-12 md:col-span-6">
            <iframe width="560" height="315" src="https://www.youtube.com/embed/lU2QNYkr05g?si=5yfBxMrZC2rmzMOD" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
          </motion.div>
          <motion.div {...fadeInUp} className="col-span-12 md:col-span-6 space-y-6">
            <h2 className="text-5xl text-[#2C2416] mb-6" style={{ fontFamily: "Georgia, serif" }}>
              ¿Por qué hablar de memoria viva?
            </h2>
            <p className="text-xl leading-relaxed text-[#2C2416]">
              Gran parte de la identidad de un territorio vive en la memoria de sus habitantes: en sus relatos, oficios y experiencias cotidianas.
            </p>
            <p className="text-xl leading-relaxed text-[#6B5E4F]">
              Memoria Viva busca preservar y activar estas historias mediante una experiencia interactiva que conecta comunidad, cultura y tecnología, haciendo del propio visitante un protagonista del archivo.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── SYSTEM ──────────────────────────────────── */}
      <section className="py-32 px-8 bg-[#1F4D3B] text-white">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeInUp} className="text-center mb-20">
            <p className="text-xs tracking-[0.3em] uppercase text-[#E8DCC8]/60 mb-4">El sistema</p>
            <h2 className="text-5xl" style={{ fontFamily: "Georgia, serif" }}>
              El corazón del proyecto
            </h2>
          </motion.div>

          {/* Maxilibro — central */}
          <motion.div {...fadeInUp} className="flex flex-col items-center mb-16">
            <div className="w-40 h-40 rounded-full bg-[#D67855] flex flex-col items-center justify-center mb-6 shadow-2xl">
              <BookOpen className="w-14 h-14 mb-1" />
            </div>
            <h3 className="text-2xl mb-3" style={{ fontFamily: "Georgia, serif" }}>Maxilibro</h3>
            <p className="text-[#E8DCC8]/80 text-center max-w-xs">
              El archivo central del sistema. Recibe las historias del Chismógrafo y las pone a disposición del lector mediante gestos.
            </p>
          </motion.div>

          {/* Divider visual */}
          <motion.div {...fadeInUp} className="flex items-center justify-center gap-4 mb-16">
            <div className="h-px flex-1 bg-white/15" />
            <div className="w-2 h-2 rounded-full bg-white/30" />
            <div className="h-px flex-1 bg-white/15" />
          </motion.div>

          {/* Mapa + Chismógrafo */}
          <motion.div {...fadeInUp} className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-3xl mx-auto">
            {[
              {
                Icon: Map,
                title: "Mapa de memorias",
                desc: "Instalación física donde colocar una ficha sobre el mapa activa la voz de una matrona narrando las memorias de ese lugar.",
                bg: "bg-[#E8DCC8]",
                text: "text-[#2C2416]",
              },
              {
                Icon: MessageCircle,
                title: "Chismógrafo",
                desc: "Cabina aislada donde el visitante graba su historia de forma anónima. Una IA la revisa y, si la acepta, nace una nueva página en el Maxilibro.",
                bg: "bg-white/10",
                text: "text-white",
              },
            ].map(({ Icon, title, desc, bg, text }) => (
              <div key={title} className="flex flex-col items-center text-center">
                <div className={`w-28 h-28 rounded-full ${bg} ${text} flex items-center justify-center mb-5`}>
                  <Icon className="w-10 h-10" />
                </div>
                <h3 className="text-xl mb-3" style={{ fontFamily: "Georgia, serif" }}>{title}</h3>
                <p className="text-[#E8DCC8]/70 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </motion.div>

          <motion.p {...fadeInUp} className="text-center text-lg text-white/70 mt-20 max-w-2xl mx-auto">
            Un sistema donde las historias se descubren, se recorren y se construyen colectivamente.
          </motion.p>
        </div>
      </section>

      {/* ── EXPERIENCES ─────────────────────────────── */}
      <section className="py-32 px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeInUp} className="mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-[#D67855] mb-3">Las experiencias</p>
            <h2 className="text-5xl text-[#2C2416]" style={{ fontFamily: "Georgia, serif" }}>
              Tres formas de entrar al territorio
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {experiences.map((exp, idx) => (
              <motion.div
                key={exp.title}
                {...fadeInUp}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                <Link
                  to={`/experiencias/${exp.slug}`}
                  className="group block bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow"
                >
                  <div className="overflow-hidden h-56 bg-[#E8DCC8]">
                    <ImageWithFallback
                      src={exp.image}
                      alt={exp.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-8">
                    <exp.icon className="w-9 h-9 text-[#1F4D3B] mb-4" />
                    <h3 className="text-2xl mb-3 text-[#2C2416]" style={{ fontFamily: "Georgia, serif" }}>
                      {exp.title}
                    </h3>
                    <p className="text-[#6B5E4F] leading-relaxed mb-6 text-sm">{exp.description}</p>
                    <span className="inline-flex items-center gap-2 text-xs text-[#1F4D3B] font-medium tracking-widest uppercase group-hover:gap-3 transition-all">
                      Explorar <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── USER JOURNEY ────────────────────────────── */}
      <section className="py-32 px-8 bg-[#E8DCC8]/30">
        <div className="max-w-6xl mx-auto">
          <motion.h2 {...fadeInUp} className="text-5xl mb-20 text-center text-[#2C2416]" style={{ fontFamily: "Georgia, serif" }}>
            El recorrido
          </motion.h2>
          <div className="relative">
            <div className="absolute top-8 left-0 right-0 h-px bg-[#1F4D3B]/15 hidden md:block" />
            <motion.div {...fadeInUp} className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
              {journey.map((step, idx) => (
                <div key={step} className="text-center">
                  <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-[#1F4D3B] text-white flex items-center justify-center text-xl relative z-10 shadow-md">
                    {idx + 1}
                  </div>
                  <p className="text-lg text-[#2C2416]">{step}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── PROCESS ─────────────────────────────────── */}
      <section className="py-32 px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeInUp} className="mb-20">
            <p className="text-xs tracking-[0.3em] uppercase text-[#D67855] mb-3">Metodología</p>
            <h2 className="text-5xl text-[#2C2416]" style={{ fontFamily: "Georgia, serif" }}>
              Proceso de desarrollo
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {processPhases.map((phase, idx) => (
              <motion.div
                key={phase.number}
                {...fadeInUp}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white rounded-xl p-10 border border-[#2C2416]/8 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <span className="text-5xl text-[#E8DCC8] font-medium" style={{ fontFamily: "Georgia, serif" }}>
                      {phase.number}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-2xl text-[#2C2416] mb-4" style={{ fontFamily: "Georgia, serif" }}>
                      {phase.name}
                    </h3>
                    <p className="text-[#6B5E4F] leading-relaxed">{phase.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VALUE PROPOSITION ───────────────────────── */}
      <section className="py-32 px-8 bg-[#E8DCC8]/30">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div {...fadeInUp} className="space-y-6">
            <p className="text-5xl md:text-6xl text-[#2C2416] leading-tight" style={{ fontFamily: "Georgia, serif" }}>
              De archivo a experiencia viva
            </p>
            <p className="text-5xl md:text-6xl text-[#D67855] leading-tight" style={{ fontFamily: "Georgia, serif" }}>
              De espectador a participante
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── GALLERY ─────────────────────────────────── */}
      <section className="py-32 px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeInUp} className="mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-[#D67855] mb-3">Imágenes</p>
            <h2 className="text-5xl text-[#2C2416]" style={{ fontFamily: "Georgia, serif" }}>
              Galería
            </h2>
          </motion.div>
          <motion.div {...fadeInUp} className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {galleryImages.map((img, idx) => (
              <motion.button
                key={idx}
                onClick={() => setLightboxIndex(idx)}
                {...fadeInUp}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
                className="overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-shadow group cursor-zoom-in bg-[#E8DCC8] text-left w-full"
              >
                <ImageWithFallback
                  src={img.thumb}
                  alt={img.alt}
                  className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── LIGHTBOX ────────────────────────────────── */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm px-4"
            onClick={() => setLightboxIndex(null)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative max-w-5xl w-full max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute -top-12 right-0 text-white/70 hover:text-white transition-colors flex items-center gap-2 text-sm tracking-widest uppercase"
              >
                <X className="w-5 h-5" />
                Cerrar
              </button>
              <ImageWithFallback
                src={galleryImages[lightboxIndex].src}
                alt={galleryImages[lightboxIndex].alt}
                className="w-full max-h-[80vh] object-contain rounded-xl shadow-2xl"
              />
              <p className="text-center text-white/50 text-sm mt-4">
                {galleryImages[lightboxIndex].alt}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── TEAM ────────────────────────────────────── */}
      <section className="py-32 px-8 bg-[#E8DCC8]/30">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeInUp} className="mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-[#D67855] mb-3">Quiénes somos</p>
            <h2 className="text-5xl text-[#2C2416]" style={{ fontFamily: "Georgia, serif" }}>
              Equipo
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {teamMembers.map((member, idx) => (
              <motion.div
                key={member.name}
                {...fadeInUp}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="text-center"
              >
                <div className="w-40 h-40 mx-auto mb-6 rounded-full bg-[#E8DCC8] border border-[#2C2416]/10 flex items-center justify-center">
                  <Users className="w-16 h-16 text-[#1F4D3B]" />
                </div>
                <h3 className="text-xl mb-1 text-[#2C2416]">{member.name}</h3>
                <p className="text-[#6B5E4F] text-sm">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────── */}
      <footer className="py-24 px-8 bg-[#2C2416] text-white">
        <div className="max-w-6xl mx-auto">
          <motion.blockquote
            {...fadeInUp}
            className="text-3xl md:text-4xl text-center mb-16 italic text-[#E8DCC8]"
            style={{ fontFamily: "Georgia, serif" }}
          >
            "Una ciudad no está hecha de murallas ni de barcos, sino de las personas que viven en ella."
          </motion.blockquote>
          <motion.div {...fadeInUp} className="text-center space-y-4">
            <p className="text-lg"><span className="text-[#E8DCC8]">Email:</span> lumen.studio@gmail.com</p>
            <p className="text-lg"><span className="text-[#E8DCC8]">Teléfono:</span> 333 294 7443</p>
            <p className="text-lg"><span className="text-[#E8DCC8]">Instagram:</span> @Lumen_Studio</p>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}
