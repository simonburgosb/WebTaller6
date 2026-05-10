import { Outlet, Link, useLocation } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft } from "lucide-react";

export default function Root() {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <div className="size-full bg-[#FAF7F0] overflow-x-hidden">
      {!isHome && (
        <motion.nav
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5 bg-[#FAF7F0]/90 backdrop-blur-sm border-b border-[#2C2416]/10"
        >
          <Link
            to="/"
            className="flex items-center gap-2 text-[#1F4D3B] hover:text-[#D67855] transition-colors text-sm tracking-widest uppercase font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Memoria Viva
          </Link>
          <nav className="flex gap-8 text-sm tracking-widest uppercase text-[#6B5E4F]">
            <Link to="/experiencias/maxilibro" className="hover:text-[#1F4D3B] transition-colors">Maxilibro</Link>
            <Link to="/experiencias/mapa-de-memorias" className="hover:text-[#1F4D3B] transition-colors">Mapa</Link>
            <Link to="/experiencias/chismografo" className="hover:text-[#1F4D3B] transition-colors">Chismógrafo</Link>
          </nav>
        </motion.nav>
      )}
      <Outlet />
    </div>
  );
}
