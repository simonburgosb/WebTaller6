import { Link } from "react-router";
import { motion } from "motion/react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-8 bg-[#FAF7F0]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-8 max-w-xl"
      >
        <p className="text-8xl text-[#E8DCC8]" style={{ fontFamily: "Georgia, serif" }}>404</p>
        <h1 className="text-3xl text-[#2C2416]" style={{ fontFamily: "Georgia, serif" }}>
          Esta memoria no existe
        </h1>
        <p className="text-[#6B5E4F]">
          La página que buscas no se encuentra en el archivo. Quizás fue borrada por el tiempo.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-[#1F4D3B] text-white px-8 py-4 rounded-full text-sm tracking-widest uppercase hover:bg-[#2C5A47] transition-colors"
        >
          Volver al inicio
        </Link>
      </motion.div>
    </div>
  );
}
