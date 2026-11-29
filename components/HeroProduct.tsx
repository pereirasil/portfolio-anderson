"use client";

import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

export default function HeroProduct() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[auto] items-center overflow-hidden px-4 pb-12 pt-24 text-white scroll-mt-16 sm:min-h-[88vh] sm:px-6 sm:pb-16 sm:pt-28"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/40 to-transparent" />
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-[1fr_340px] lg:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <div className="mb-6 flex items-center gap-4 sm:mb-6 lg:hidden">
            <img src="/certificados/imagem-perfil.jpeg" alt="" className="h-[76px] w-[76px] shrink-0 rounded-2xl border border-white/15 object-cover object-center shadow-lg sm:h-16 sm:w-16 sm:rounded-full" />
            <div>
              <p className="text-sm font-semibold leading-5 tracking-wide text-white sm:text-base">Anderson Pereira da Silva</p>
              <p className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-cyan-300 sm:text-xs">Desenvolvedor Full Stack</p>
            </div>
          </div>
          <p className="hidden text-sm font-semibold tracking-wide text-cyan-100/80 lg:block">Anderson Pereira da Silva</p>
          <h1 className="max-w-3xl text-3xl font-extrabold leading-tight text-white sm:text-5xl lg:mt-2 lg:text-6xl">
            Desenvolvedor Full Stack
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:mt-6 sm:text-lg sm:leading-8">
            <span className="sm:hidden">Desenvolvo aplicações web, mobile e APIs que transformam ideias em soluções funcionais. Estou sempre em busca de novos desafios e aprendizado.</span>
            <span className="hidden sm:inline">Sou desenvolvedor de software e tenho experiência na construção de aplicações web, mobile e soluções backend. Trabalho com diferentes tecnologias para transformar ideias em aplicações funcionais, escaláveis e eficientes. Estou sempre em busca de novos desafios e oportunidades para evoluir profissionalmente.</span>
          </p>

          <div className="mt-6 grid grid-cols-3 gap-2 sm:mt-8 sm:flex sm:flex-row sm:flex-wrap sm:gap-3">
            <a
              href="#projetos"
              className="inline-flex min-h-10 items-center justify-center gap-1 rounded-xl bg-brand-primary px-2 py-2 text-[11px] font-bold text-white shadow-lg shadow-blue-600/20 transition-colors hover:bg-brand-primary-hover sm:min-h-12 sm:gap-2 sm:rounded-lg sm:px-5 sm:py-3 sm:text-sm"
            >
              <span className="sm:hidden">Projetos</span><span className="hidden sm:inline">Conheça meus projetos</span>
              <FaArrowRight size={12} />
            </a>
            <a
              href="/curriculo"
              className="inline-flex min-h-10 items-center justify-center rounded-xl border border-white/[0.14] px-1.5 py-2 text-[11px] font-bold text-white transition-colors hover:bg-white/10 sm:min-h-12 sm:rounded-lg sm:px-5 sm:py-3 sm:text-sm"
            >
              <span className="sm:hidden">Currículo</span><span className="hidden sm:inline">Visualize meu currículo</span>
            </a>
            <a href="#contato" className="inline-flex min-h-10 items-center justify-center rounded-xl border border-white/[0.14] px-1.5 py-2 text-[11px] font-bold text-white transition-colors hover:bg-white/10 sm:min-h-12 sm:rounded-lg sm:px-5 sm:py-3 sm:text-sm"><span className="sm:hidden">Contato</span><span className="hidden sm:inline">Entre em contato</span></a>
          </div>

          <div className="mt-5 text-center text-xs font-medium leading-6 text-slate-400 sm:mt-8 sm:text-left sm:text-sm">
            TypeScript <span className="text-cyan-300">•</span> React <span className="text-cyan-300">•</span> Next.js{" "}
            <span className="text-cyan-300">•</span> Node.js <span className="text-cyan-300">•</span> PostgreSQL
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto hidden w-full max-w-[260px] sm:max-w-[300px] lg:block lg:max-w-none"
        >
          <div className="relative">
            <div className="absolute -inset-3 rounded-[28px] bg-blue-500/[0.16] blur-2xl" />
            <div className="relative rounded-2xl border border-white/[0.12] bg-white/[0.08] p-3 shadow-2xl shadow-black/30">
              <img
                src="/certificados/imagem-perfil.jpeg"
                alt="Anderson Pereira"
                className="aspect-[4/5] w-full rounded-xl object-cover"
              />
              <div className="mt-3 rounded-lg border border-white/10 bg-slate-950/70 p-4">
                <div className="text-sm font-bold text-white">Anderson Pereira</div>
                <div className="mt-1 text-xs text-slate-400">Web Full Stack Developer</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
