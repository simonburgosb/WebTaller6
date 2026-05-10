import { motion } from "motion/react";
import { MessageCircle, Mic, ChevronLeft } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
  viewport: { once: true, margin: "-80px" },
};

const sampleStories = [
  {
    title: "El dulce que nadie más sabe hacer",
    summary:
      "Un secreto culinario que pasó de mano en mano durante tres generaciones, guardado como si fuera un tesoro del barrio.",
  },
  {
    title: "La noche que el río subió",
    summary:
      "Un recuerdo colectivo de cuando las aguas del Tonusco llegaron más allá de donde nadie esperaba, y lo que la comunidad hizo para ayudarse.",
  },
  {
    title: "El oficio que casi se perdió",
    summary:
      "La historia de un saber tradicional que estuvo a punto de desaparecer con su último practicante, hasta que alguien decidió aprenderlo.",
  },
];

export default function Chismografo() {
  return (
    <div className="pt-20">
      {/* HERO */}
      <section className="relative h-[70vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 bg-[#2C2416]">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1920&h=900&fit=crop&auto=format"
            alt="Chismógrafo — cabina de grabación de historias"
            className="w-full h-full object-cover opacity-35 mix-blend-multiply"
          />
        </div>
        <motion.div
          className="relative z-10 max-w-5xl mx-auto px-8 pb-20 w-full"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <div className="flex items-center gap-3 mb-6 text-[#E8DCC8]/70 text-xs tracking-widest uppercase">
            <MessageCircle className="w-4 h-4" />
            Experiencia 03
          </div>
          <h1 className="text-7xl md:text-8xl text-white mb-6" style={{ fontFamily: "Georgia, serif" }}>
            Chismógrafo
          </h1>
          <p className="text-2xl text-[#E8DCC8] max-w-2xl leading-relaxed">
            Un espacio íntimo para contar lo que uno sabe. Un dispositivo que convierte el rumor cotidiano en patrimonio colectivo.
          </p>
        </motion.div>
      </section>

      {/* DESCRIPTION */}
      <section className="py-32 px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-12 gap-16 items-start">
          <motion.div {...fadeInUp} className="col-span-12 md:col-span-7 space-y-8">
            <p className="text-2xl leading-relaxed text-[#2C2416]" style={{ fontFamily: "Georgia, serif" }}>
              El Chismógrafo recupera la tradición oral del "chisme" —ese intercambio íntimo y cotidiano de historias— y lo convierte en un acto de archivo cultural.
            </p>
            <p className="text-lg leading-relaxed text-[#6B5E4F]">
              Una cabina física, aislada del ruido exterior, invita al visitante a compartir una historia de forma libre y espontánea: un recuerdo, una anécdota, una leyenda, un secreto del territorio. Sin guion, sin nombre, sin procedencia. El anonimato es total.
            </p>
            <p className="text-lg leading-relaxed text-[#6B5E4F]">
              Una vez grabada, la historia es analizada automáticamente por inteligencia artificial, que verifica que el contenido sea apto y adecuado. Si es aceptada, la IA le asigna un título llamativo y un resumen que captura su esencia —y la historia queda escrita como una nueva página del Maxilibro. Desde allí, cualquier lector puede acceder también al audio original grabado por la persona.
            </p>
          </motion.div>
          <motion.div {...fadeInUp} className="col-span-12 md:col-span-5">
            <div className="bg-[#E8DCC8]/40 rounded-xl p-8 border border-[#2C2416]/10">
              <h3 className="text-xs tracking-widest uppercase text-[#6B5E4F] mb-6">Ficha técnica</h3>
              <dl className="space-y-4">
                {[
                  ["Formato", "Cabina física con aislamiento acústico"],
                  ["Duración máxima", "Sin límite definido"],
                  ["Anonimato", "Total — sin nombres ni procedencias"],
                  ["Moderación", "IA automática de contenido"],
                  ["Al ser aceptada", "Título + resumen generados por IA"],
                  ["Destino", "Nueva página en el Maxilibro"],
                  ["Acceso al audio", "Desde el Maxilibro"],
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

      {/* FLOW DIAGRAM */}
      <section className="py-32 px-8 bg-[#E8DCC8]/30">
        <div className="max-w-5xl mx-auto">
          <motion.h2 {...fadeInUp} className="text-4xl mb-16 text-[#2C2416]" style={{ fontFamily: "Georgia, serif" }}>
            El recorrido de una historia
          </motion.h2>
          <div className="relative">
            <div className="absolute left-5 top-0 bottom-0 w-px bg-[#2C2416]/10 hidden md:block" />
            {[
              {
                icon: Mic,
                step: "La persona entra a la cabina",
                desc: "Aislada del ruido exterior, la cabina crea un ambiente íntimo donde el visitante puede hablar con libertad y sin presiones.",
              },
              {
                icon: MessageCircle,
                step: "Graba su historia",
                desc: "Sin nombre, sin procedencia. Solo la voz y lo que tiene para contar: un recuerdo, una leyenda, un secreto del territorio.",
              },
              {
                icon: MessageCircle,
                step: "La IA revisa el contenido",
                desc: "Un sistema de inteligencia artificial analiza automáticamente la grabación para verificar que sea un contenido apto y adecuado.",
              },
              {
                icon: MessageCircle,
                step: "Se genera título y resumen",
                desc: "Si la historia es aceptada, la IA le asigna un título llamativo y un resumen que captura su esencia de forma atractiva.",
              },
              {
                icon: MessageCircle,
                step: "Nace una nueva página en el Maxilibro",
                desc: "La historia queda plasmada como una nueva entrada del libro. Desde allí, los lectores pueden acceder también al audio original.",
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                {...fadeInUp}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="flex gap-8 pb-10 relative"
              >
                <div className="w-10 h-10 rounded-full bg-[#1F4D3B] text-white flex items-center justify-center flex-shrink-0 relative z-10">
                  <span className="text-xs font-medium">{String(idx + 1).padStart(2, "0")}</span>
                </div>
                <div className="pt-1 pb-2">
                  <h4 className="text-xl text-[#2C2416] mb-2" style={{ fontFamily: "Georgia, serif" }}>
                    {item.step}
                  </h4>
                  <p className="text-[#6B5E4F] leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SAMPLE STORIES */}
      <section className="py-32 px-8">
        <div className="max-w-5xl mx-auto">
          <motion.h2 {...fadeInUp} className="text-4xl mb-4 text-[#2C2416]" style={{ fontFamily: "Georgia, serif" }}>
            Historias del archivo
          </motion.h2>
          <motion.p {...fadeInUp} className="text-[#6B5E4F] mb-16 text-lg">
            Una muestra de los títulos y resúmenes generados a partir de las grabaciones del Chismógrafo. Los autores permanecen en el anonimato.
          </motion.p>
          <div className="space-y-6">
            {sampleStories.map((s, idx) => (
              <motion.div
                key={idx}
                {...fadeInUp}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white rounded-xl p-8 shadow-sm border border-[#2C2416]/5"
              >
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#D67855]/15 flex items-center justify-center flex-shrink-0 mt-1">
                    <Mic className="w-3.5 h-3.5 text-[#D67855]" />
                  </div>
                  <div>
                    <h4 className="text-xl text-[#2C2416] mb-3" style={{ fontFamily: "Georgia, serif" }}>
                      {s.title}
                    </h4>
                    <p className="text-[#6B5E4F] leading-relaxed italic">"{s.summary}"</p>
                    <p className="text-xs text-[#6B5E4F]/60 mt-4 tracking-widest uppercase">Anónimo · Archivo del Chismógrafo</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PHOTOS */}
      <section className="py-32 px-8 bg-[#E8DCC8]/30">
        <div className="max-w-7xl mx-auto">
          <motion.h2 {...fadeInUp} className="text-4xl mb-16 text-[#2C2416]" style={{ fontFamily: "Georgia, serif" }}>
            La cabina en imágenes
          </motion.h2>
          <div className="grid grid-cols-12 gap-4">
            <motion.div {...fadeInUp} className="col-span-12 md:col-span-5 bg-[#E8DCC8] rounded-xl overflow-hidden h-96">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1455390582262-044cdead277a?w=700&h=700&fit=crop&auto=format"
                alt="Proceso de escritura y registro de historias"
                className="w-full h-full object-cover"
              />
            </motion.div>
            <motion.div {...fadeInUp} className="col-span-12 md:col-span-7 flex flex-col gap-4">
              <div className="bg-[#E8DCC8] rounded-xl overflow-hidden h-[calc(50%-8px)]">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1771980589898-0bf5cab95a30?w=1000&h=300&fit=crop&auto=format"
                  alt="Espacio comunitario de Santa Fe de Antioquia"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-[#E8DCC8] rounded-xl overflow-hidden h-[calc(50%-8px)]">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1748715712939-6b278c478663?w=1000&h=300&fit=crop&auto=format"
                  alt="Plantas y saberes del territorio"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="py-24 px-8 bg-[#D67855] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div {...fadeInUp} className="space-y-6">
            <p className="text-4xl" style={{ fontFamily: "Georgia, serif" }}>
              Tu historia también es patrimonio.
            </p>
            <div className="flex justify-center gap-8 mt-8 text-sm tracking-widest uppercase text-white/70">
              <a href="/experiencias/maxilibro" className="flex items-center gap-2 hover:text-white transition-colors">
                <ChevronLeft className="w-4 h-4" /> Volver al Maxilibro
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
