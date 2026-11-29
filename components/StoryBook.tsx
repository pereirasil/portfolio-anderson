"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FaArrowLeft, FaArrowRight, FaBookOpen, FaExpand, FaTimes } from "react-icons/fa";

type Certificate = { src: string; alt: string; label: string };
type StoryPage = {
  eyebrow: string;
  title: string;
  year?: string;
  paragraphs: string[];
  details?: { label: string; value: string }[];
  points?: string[];
  certificates?: Certificate[];
};

const pages: StoryPage[] = [
  {
    eyebrow: "Capítulo 01 · Segurança pública",
    title: "Uma base construída com disciplina",
    year: "2017",
    paragraphs: [
      "Em 2017, participei de formações da Secretaria Nacional de Segurança Pública (SENASP), incluindo capacitações vinculadas ao Departamento da Força Nacional de Segurança Pública (DFNSP). Foram experiências que exigiram disciplina, preparo, responsabilidade e trabalho em equipe.",
      "De março a maio, concluí a Instrução de Nivelamento de Conhecimento para Militares da União Temporários, em Brasília, com 284 horas e média final 8,23. O conteúdo reuniu direitos humanos, legislação, técnicas policiais, patrulhamento, atendimento pré-hospitalar, sobrevivência, educação física, controle de distúrbios e abordagem policial.",
    ],
    details: [
      { label: "Instituição", value: "SENASP · Força Nacional" },
      { label: "Local", value: "Brasília — DF" },
      { label: "Carga horária", value: "284 horas" },
      { label: "Resultado", value: "Aprovado · média 8,23" },
    ],
    certificates: [
      { src: "/certificados/certificado3-frente.png", alt: "Certificado SENASP de Instrução de Nivelamento de Conhecimento", label: "Certificado · Instrução de Nivelamento" },
      { src: "/certificados/certificado3-verso.png", alt: "Histórico de disciplinas da Instrução de Nivelamento", label: "Histórico · 284 horas" },
    ],
  },
  {
    eyebrow: "Capítulo 01 · Grandes eventos",
    title: "Preparação para situações desafiadoras",
    year: "2017",
    paragraphs: [
      "Em junho, fui aprovado no Estágio Operacional de Controle de Distúrbios Civis do DFNSP para Grandes Eventos, realizado no Gama, Distrito Federal. A formação de 48 horas abordou técnicas e táticas de controle de distúrbios, direitos humanos, atendimento pré-hospitalar, policiamento de choque, instrumentos de menor potencial ofensivo e tiro de impacto controlado.",
      "Essa etapa ampliou minha capacidade de atuar com atenção, preparo e responsabilidade em contextos que demandam coordenação e respeito a procedimentos.",
    ],
    details: [
      { label: "Instituição", value: "SENASP · DFNSP" },
      { label: "Local", value: "Gama — DF" },
      { label: "Período", value: "19 a 24 de junho de 2017" },
      { label: "Carga horária", value: "48 horas" },
    ],
    certificates: [
      { src: "/certificados/certificado1-frente.png", alt: "Certificado do Estágio Operacional de Controle de Distúrbios Civis para Grandes Eventos", label: "Certificado · Controle de Distúrbios Civis" },
      { src: "/certificados/certificado1-verso.png", alt: "Histórico de disciplinas do estágio de Controle de Distúrbios Civis", label: "Histórico · 48 horas" },
    ],
  },
  {
    eyebrow: "Capítulo 01 · Atuação em fronteiras",
    title: "Aprender a atuar em novos cenários",
    year: "2017",
    paragraphs: [
      "Entre julho e agosto, concluí o Estágio Operacional de Fronteiras do Departamento da Força Nacional de Segurança Pública, no Gama, com 50 horas. O curso incluiu patrulha policial, armamento e tiro, operações simuladas, atendimento pré-hospitalar, natação utilitária, orientação e navegação, legislação especial de fronteiras, direitos humanos, uso diferenciado da força e sobrevivência.",
      "As formações desse período fortaleceram valores que sigo levando comigo: comprometimento, organização, colaboração e dedicação ao aprendizado.",
    ],
    details: [
      { label: "Instituição", value: "Departamento da Força Nacional" },
      { label: "Local", value: "Gama — DF" },
      { label: "Período", value: "31 de julho a 7 de agosto de 2017" },
      { label: "Carga horária", value: "50 horas" },
    ],
    certificates: [
      { src: "/certificados/certificado4-frente.png", alt: "Certificado do Estágio Operacional de Fronteiras da Força Nacional", label: "Certificado · Estágio de Fronteiras" },
      { src: "/certificados/certificado4-verso.png", alt: "Histórico de disciplinas do Estágio Operacional de Fronteiras", label: "Histórico · 50 horas" },
    ],
  },
  {
    eyebrow: "Capítulo 02 · Aperfeiçoamento",
    title: "Experiência que continua evoluindo",
    year: "2019",
    paragraphs: [
      "Em julho de 2019, fui aprovado no Estágio Operacional de Patrulhamento Motorizado do DFNSP, no Gama. Foram 44 horas de formação em patrulhamento motorizado e abordagem policial, instrução tática individual, legislação, direitos humanos, uso diferenciado da força, resposta à agressão armada e atendimento pré-hospitalar.",
      "Essa trajetória me ensinou a manter foco, trabalhar em equipe e assumir responsabilidade — qualidades que também passaram a orientar minha forma de estudar e desenvolver software.",
    ],
    details: [
      { label: "Instituição", value: "SENASP · DFNSP" },
      { label: "Local", value: "Gama — DF" },
      { label: "Período", value: "2 a 9 de julho de 2019" },
      { label: "Carga horária", value: "44 horas" },
    ],
    certificates: [
      { src: "/certificados/certificado2-frente.png", alt: "Certificado do Estágio Operacional de Patrulhamento Motorizado", label: "Certificado · Patrulhamento Motorizado" },
      { src: "/certificados/certificado2-verso.png", alt: "Histórico de disciplinas do Estágio de Patrulhamento Motorizado", label: "Histórico · 44 horas" },
    ],
    points: ["Disciplina e comprometimento", "Responsabilidade profissional", "Trabalho em equipe", "Dedicação ao aprendizado"],
  },
  {
    eyebrow: "Capítulo 03 · Transição para tecnologia",
    title: "Uma nova direção: desenvolvimento de software",
    year: "2023",
    paragraphs: [
      "Com o tempo, direcionei meus estudos para a tecnologia. Comecei a explorar como aplicações são construídas, como sistemas se comunicam e como a programação pode resolver problemas reais.",
      "Em 2023, concluí na Coti Informática o curso de PHP, JavaScript e MySQL, com 32 horas. Também estudei desenvolvimento web pela Udemy, com conteúdos de HTML, JavaScript, React Native e desenvolvimento de APIs com Node.js, conforme registrado no meu currículo.",
    ],
    details: [
      { label: "Instituição", value: "Coti Informática" },
      { label: "Curso", value: "PHP + JavaScript + MySQL" },
      { label: "Carga horária", value: "32 horas" },
      { label: "Ano", value: "2023" },
    ],
    certificates: [
      { src: "/certificados/tecnologia1-frente.png", alt: "Certificado Coti Informática de PHP, JavaScript e MySQL", label: "Certificado · PHP, JavaScript e MySQL" },
    ],
  },
  {
    eyebrow: "Capítulo 04 · Formação acadêmica",
    title: "Conhecimento para construir soluções",
    paragraphs: [
      "Concluí a graduação em Análise e Desenvolvimento de Sistemas pela UniFAVENI. A formação ampliou minha base para compreender e desenvolver sistemas, trabalhar com programação e bancos de dados, analisar requisitos e pensar na estrutura das aplicações.",
      "Sigo aprofundando esses conhecimentos na prática, conectando estudo, colaboração e desenvolvimento de produtos digitais.",
    ],
    details: [
      { label: "Formação", value: "Análise e Desenvolvimento de Sistemas" },
      { label: "Instituição", value: "UniFAVENI" },
      { label: "Situação", value: "Concluída" },
    ],
    points: ["Lógica e programação", "Banco de dados", "Engenharia de software", "Análise de requisitos", "Desenvolvimento de sistemas"],
  },
  {
    eyebrow: "Capítulo 05 · Experiência em software",
    title: "Da aprendizagem à construção de produtos",
    paragraphs: [
      "No meu currículo, registro experiência como Desenvolvedor Full Stack na Markts, trabalhando com React Native, React, Node.js, NestJS, TypeScript e Styled Components, em atividades relacionadas ao desenvolvimento de aplicações e soluções digitais.",
      "Também registro experiência na Idea Queue, com Java, Next.js, React, Node.js, SQL, NoSQL e Docker. Essas vivências me aproximam de diferentes partes do ecossistema de software e seguem ampliando minha prática como desenvolvedor.",
    ],
    details: [
      { label: "Markts", value: "Desenvolvedor Full Stack" },
      { label: "Stack", value: "React Native · React · Node.js · NestJS · TypeScript" },
      { label: "Idea Queue", value: "Desenvolvedor Full Stack" },
      { label: "Stack", value: "Java · Next.js · React · Node.js · SQL · NoSQL · Docker" },
    ],
  },
  {
    eyebrow: "Capítulo 06 · Ferramentas e práticas",
    title: "Tecnologias para transformar ideias em soluções",
    paragraphs: ["Meu repertório reúne ferramentas de interface, back-end, dados, integração e qualidade. Escolho e combino essas tecnologias conforme o contexto e as necessidades de cada produto."],
    points: [
      "Frontend · JavaScript, TypeScript, React, Next.js e React Native",
      "Backend · Node.js, NestJS e PHP",
      "Dados · PostgreSQL, PostGIS, Redis, SQL e NoSQL",
      "Integrações · APIs REST",
      "Ferramentas e qualidade · Git, GitHub, Docker, Jest e Cypress",
    ],
  },
  {
    eyebrow: "Próximo capítulo",
    title: "A história continua sendo escrita",
    paragraphs: [
      "Minha trajetória foi construída etapa por etapa. Cada experiência, desafio e oportunidade de aprendizado contribuiu para minha evolução.",
      "Da segurança pública ao desenvolvimento de software, levo comigo disciplina, responsabilidade, comprometimento e vontade de aprender. Hoje, sigo aprimorando meus conhecimentos e desenvolvendo soluções que possam gerar resultados reais.",
      "Acredito que a evolução profissional nunca termina. Por isso, meu próximo capítulo continua sendo escrito.",
    ],
    details: [
      { label: "Assinatura", value: "Anderson Pereira da Silva" },
      { label: "Atuação", value: "Desenvolvedor de Software · Full Stack Developer" },
    ],
  },
];

function StoryContent({ page, onCertificate }: { page: StoryPage; onCertificate: (certificate: Certificate) => void }) {
  return (
    <div className="story-paper relative flex h-full flex-col overflow-y-auto p-6 sm:p-9 lg:p-11">
      <div className="mb-6 flex items-center justify-between gap-4 border-b border-amber-900/10 pb-4">
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-800 sm:text-xs">{page.eyebrow}</span>
        {page.year && <span className="font-serif text-lg text-amber-700">{page.year}</span>}
      </div>
      <h3 className="max-w-2xl font-serif text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl">{page.title}</h3>
      <div className="mt-5 space-y-4 text-sm leading-7 text-slate-700 sm:text-base sm:leading-8">
        {page.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
      {page.details && <dl className="mt-6 grid gap-2 sm:grid-cols-2">{page.details.map((item) => <div key={item.label + item.value} className="rounded-lg border border-amber-900/10 bg-white/55 px-3 py-2"><dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">{item.label}</dt><dd className="mt-1 text-xs font-semibold leading-5 text-slate-800 sm:text-sm">{item.value}</dd></div>)}</dl>}
      {page.points && <ul className="mt-6 space-y-2">{page.points.map((point) => <li key={point} className="flex gap-3 rounded-lg bg-blue-950/[0.04] px-4 py-3 text-sm leading-6 text-slate-700"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700" />{point}</li>)}</ul>}
      {page.certificates && <div className="mt-auto grid gap-3 pt-6 sm:grid-cols-2">{page.certificates.map((certificate) => <button key={certificate.src} type="button" onClick={() => onCertificate(certificate)} className="group overflow-hidden rounded-lg border border-amber-950/15 bg-white p-2 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700"><img src={certificate.src} alt={certificate.alt} loading="lazy" className="h-28 w-full object-cover object-center sm:h-32"/><span className="flex items-center justify-between gap-2 px-1 pt-2 text-[11px] font-semibold text-slate-600"><span>{certificate.label}</span><FaExpand aria-hidden="true" className="shrink-0 text-blue-700" /></span></button>)}</div>}
      <span className="mt-6 border-t border-amber-900/10 pt-3 font-serif text-xs italic text-amber-800/70">Anderson Pereira da Silva · Minha história</span>
    </div>
  );
}

export default function StoryBook() {
  const [current, setCurrent] = useState(-1);
  const [flipDirection, setFlipDirection] = useState<1 | -1>(1);
  const [certificate, setCertificate] = useState<Certificate | null>(null);
  const reduceMotion = useReducedMotion();
  const pageCount = pages.length;
  const next = useCallback(() => {
    setFlipDirection(1);
    setCurrent((value) => Math.min(pageCount - 1, value + 1));
  }, [pageCount]);
  const previous = useCallback(() => {
    setFlipDirection(-1);
    setCurrent((value) => Math.max(-1, value - 1));
  }, []);
  const goToPage = (index: number) => {
    setFlipDirection(index >= current ? 1 : -1);
    setCurrent(index);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && certificate) setCertificate(null);
      if (certificate) return;
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") previous();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [certificate, next, previous]);

  return (
    <section id="minha-historia" aria-labelledby="story-heading" className="relative overflow-hidden bg-slate-950 px-4 py-14 text-white sm:px-6 sm:py-24">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_15%,rgba(37,99,235,0.17),transparent_55%)]" />
      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">Uma trajetória de evolução</span>
          <h2 id="story-heading" className="mt-3 text-3xl font-extrabold sm:text-4xl">Minha história</h2>
          <p className="mt-4 text-sm leading-7 text-slate-400 sm:text-base">Abra o livro e acompanhe minha jornada da segurança pública ao desenvolvimento de software.</p>
        </div>

        <div className="story-stage mx-auto max-w-5xl" aria-live="polite">
          {current < 0 ? (
            <motion.div key="cover" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="story-cover mx-auto flex min-h-[500px] max-w-3xl flex-col justify-between rounded-r-2xl p-5 sm:min-h-[560px] sm:p-14">
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.22em] text-cyan-200/80"><span>Memórias & caminhos</span><FaBookOpen size={17} /></div>
              <div className="py-10">
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-300">Minha história profissional</span>
                <h3 className="mt-5 font-serif text-3xl font-semibold leading-tight text-white sm:text-6xl">ANDERSON<br/>PEREIRA DA SILVA</h3>
                <p className="mt-4 max-w-lg font-serif text-base italic leading-7 text-slate-300 sm:mt-5 sm:text-lg sm:leading-8">Uma trajetória de disciplina, aprendizado, evolução e tecnologia.</p>
                <p className="mt-5 max-w-xl text-sm leading-6 text-slate-400 sm:mt-8 sm:leading-7">Cada etapa da minha vida contribuiu para construir o profissional que sou hoje. Minha trajetória começou com experiências que exigiram disciplina, responsabilidade e comprometimento. Com o tempo, encontrei na tecnologia uma nova oportunidade de crescimento, transformação e desenvolvimento. Este livro representa um pouco dessa jornada.</p>
              </div>
              <div className="flex flex-wrap items-end justify-between gap-5 border-t border-white/10 pt-5">
                <span className="font-serif text-sm italic text-slate-400">Uma história em constante evolução</span>
                <button onClick={next} className="inline-flex min-h-12 items-center gap-3 rounded-lg bg-cyan-300 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">Começar minha história <FaArrowRight aria-hidden="true" /></button>
              </div>
            </motion.div>
          ) : (
            <div className="story-book mx-auto grid min-h-[560px] max-w-5xl overflow-hidden rounded-xl md:grid-cols-2" key="book">
              <div className="story-left hidden flex-col justify-between p-8 md:flex lg:p-10">
                <div><span className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300">Anderson Pereira da Silva</span><div className="mt-7 h-px bg-white/10" /></div>
                <div className="max-w-sm"><span className="font-serif text-5xl text-white/10">{String(current + 1).padStart(2, "0")}</span><p className="mt-4 font-serif text-2xl leading-snug text-white/90">{pages[current].title}</p><p className="mt-4 text-sm leading-7 text-slate-400">Disciplina, responsabilidade e curiosidade para seguir aprendendo e construir novos caminhos.</p></div>
                <span className="text-xs text-slate-500">Minha trajetória · {pages[current].year ?? "presente"}</span>
              </div>
              <div className="story-page-wrap relative h-[min(78svh,700px)] min-h-[560px] overflow-hidden md:h-[680px]">
                <AnimatePresence initial={false} custom={flipDirection} mode="sync">
                  <motion.div
                    key={current}
                    custom={flipDirection}
                    variants={{
                      enter: (direction: 1 | -1) => reduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0.88, rotateY: direction > 0 ? -8 : 8, x: direction > 0 ? 16 : -16 },
                      center: (direction: 1 | -1) => ({
                        opacity: 1,
                        rotateY: 0,
                        x: 0,
                        zIndex: 1,
                        transformOrigin: direction > 0 ? "left center" : "right center",
                        transition: { duration: reduceMotion ? 0.16 : 0.62, ease: [0.22, 1, 0.36, 1] },
                      }),
                      exit: (direction: 1 | -1) => reduceMotion
                        ? { opacity: 0, transition: { duration: 0.16 } }
                        : {
                            opacity: 1,
                            rotateY: direction > 0 ? 178 : -178,
                            transformOrigin: direction > 0 ? "left center" : "right center",
                            x: direction > 0 ? -12 : 12,
                            zIndex: 2,
                            boxShadow: "0 16px 42px rgba(15, 23, 42, 0.32)",
                            transition: { duration: 0.72, ease: [0.65, 0, 0.35, 1] },
                          },
                    }}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    style={{ transformStyle: "preserve-3d", backfaceVisibility: "hidden" }}
                    className="story-flip-page absolute inset-0 min-h-full"
                  >
                    <StoryContent page={pages[current]} onCertificate={setCertificate} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          )}
        </div>

        <div className="mx-auto mt-7 max-w-3xl">
          <div className="mb-4 flex items-center justify-between text-xs font-medium text-slate-400"><span>{current < 0 ? "Capa" : `Página ${current + 1} de ${pageCount}`}</span><span>{current < 0 ? "Pronto para começar" : `${Math.round(((current + 1) / pageCount) * 100)}% lido`}</span></div>
          <div className="h-1 overflow-hidden rounded-full bg-white/10"><motion.div className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-300" animate={{ width: `${current < 0 ? 0 : ((current + 1) / pageCount) * 100}%` }} transition={{ duration: reduceMotion ? 0 : 0.35 }} /></div>
          <div className="mt-5 flex items-center justify-between gap-2 sm:gap-3">
            <button onClick={previous} disabled={current < 0} aria-label="Voltar uma página" className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-white/10 px-3 text-xs font-semibold text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35 sm:gap-2 sm:px-4 sm:text-sm"><FaArrowLeft aria-hidden="true" /> Voltar</button>
            <div className="hidden gap-1.5 sm:flex" aria-label="Navegação por páginas">{pages.map((page, index) => <button key={page.eyebrow} onClick={() => goToPage(index)} aria-label={`Ir para página ${index + 1}: ${page.title}`} aria-current={current === index ? "page" : undefined} className={`h-2.5 w-2.5 rounded-full transition ${current === index ? "bg-cyan-300 ring-4 ring-cyan-300/15" : "bg-white/25 hover:bg-white/50"}`} />)}</div>
            <button onClick={next} disabled={current >= pageCount - 1} aria-label={current < 0 ? "Começar minha história" : "Avançar uma página"} className="inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-white px-3 text-xs font-semibold text-slate-950 transition hover:bg-cyan-100 disabled:cursor-not-allowed disabled:opacity-35 sm:gap-2 sm:px-4 sm:text-sm">{current < 0 ? "Começar" : "Avançar"} <FaArrowRight aria-hidden="true" /></button>
          </div>
          <p className="mt-3 text-center text-[11px] text-slate-500">Use as setas do teclado ou os controles para navegar.</p>
        </div>
      </div>

      <AnimatePresence>
        {certificate && <motion.div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setCertificate(null)} role="dialog" aria-modal="true" aria-label={certificate.label}>
          <button onClick={() => setCertificate(null)} aria-label="Fechar certificado" className="absolute right-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-slate-900 text-white hover:bg-slate-800"><FaTimes /></button>
          <motion.div initial={{ scale: 0.96, y: 12 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96 }} transition={{ duration: 0.2 }} onClick={(event) => event.stopPropagation()} className="max-h-[90vh] max-w-6xl overflow-auto rounded-xl bg-white p-2 shadow-2xl sm:p-4">
            <img src={certificate.src} alt={certificate.alt} className="max-h-[82vh] w-auto object-contain" />
            <p className="px-2 pt-2 text-sm font-semibold text-slate-600">{certificate.label}</p>
          </motion.div>
        </motion.div>}
      </AnimatePresence>
    </section>
  );
}
