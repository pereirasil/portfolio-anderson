"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { FaArrowRight, FaCheck, FaClipboard, FaExternalLinkAlt } from "react-icons/fa";
import ChatDemo from "./ChatDemo";

const SCHOOL_URL = "https://escola.simplesmente.app/";
const ACADEMY_URL = "https://devacademyglobal.vercel.app/";
const ACADEMY_IMAGE = "https://devacademyglobal.vercel.app/og-image.jpg?v=3";

const academyFeatures = [
  "13 trilhas e 540 exercícios práticos",
  "Certificados verificáveis e desafio diário",
  "Grupos de estudos Premium e competição",
  "XP, sequência, conquistas e entrevista técnica",
];

const academyTechs = ["HTML/CSS/JavaScript", "NestJS", "TypeScript", "PostgreSQL", "Mercado Pago"];

const featuredFeatures = [
  "Gestão de alunos, professores e responsáveis",
  "Controle de turmas, notas e frequência",
  "Financeiro, pagamentos e relatórios",
  "Comunicação em tempo real",
];

const featuredTechs = ["React", "NestJS", "TypeScript", "MySQL", "Socket.IO", "Redis"];

const contestProjects = [
  {
    title: "Preparação Guarda Municipal de Maricá",
    badge: "Produto real · Concursos",
    description: "Plataforma independente de preparação para a Guarda Municipal de Maricá, com questões comentadas, simulados inteligentes, plano de estudos, revisões e acompanhamento de desempenho.",
    features: ["2.050 questões comentadas", "Prova oficial Maricá 2019 + questões autorais estilo Selecon", "Monte seu Simulado nos modos Aprender, Prova e Revisão", "Plano de estudos, revisões, desempenho e central administrativa"],
    techs: ["HTML/CSS/JavaScript", "Node.js", "PostgreSQL", "Mercado Pago", "Vercel"],
    url: "https://guarda-marica.vercel.app/",
    image: "/projetos/guarda-marica.svg",
    alt: "Preparação Guarda Municipal de Maricá",
  },
  {
    title: "Preparação PMERJ — Soldado",
    badge: "Produto real · Concursos",
    description: "Plataforma independente de preparação para Soldado da PMERJ, estruturada pelo último edital, com questões comentadas, provas oficiais, simulados, plano de estudos e desempenho.",
    features: ["3.063 questões comentadas", "3 últimas provas oficiais de Soldado identificadas por banca e ano", "Simulado completo de 50 questões e preparação para redação", "Plano de estudos, revisões, desempenho e central administrativa"],
    techs: ["HTML/CSS/JavaScript", "Node.js", "PostgreSQL", "Mercado Pago", "Vercel"],
    url: "https://preparacao-pmerj.vercel.app/",
    image: "https://preparacao-pmerj.vercel.app/hero-3d.jpg",
    alt: "Preparação PMERJ — Soldado",
  },
];

const demoSites = [
  { title: "Dev Chá Revelação", segment: "Convite Interativo", description: "Convite de Chá Revelação com envelope animado, contagem regressiva, enquete Menino ou Menina e lista de presentes com reserva online sem repetição.", url: "https://dev-cha-revelacao.vercel.app/", image: "/projetos/dev-cha-revelacao-3d.svg" },
  { title: "Dev Burguer", segment: "Hamburgueria Delivery", description: "Cardápio digital com pedidos online: adicionais, sacola, checkout com Pix/cartão/dinheiro e envio do pedido pelo WhatsApp, sem taxa de aplicativo.", url: "https://dev-burguer-lac-iota.vercel.app/", image: "/projetos/dev-burguer-3d.svg" },
  { title: "Dev Esmalteria", segment: "Esmalteria", description: "Site com agendamento online: serviço, profissional, dia e horário dentro do funcionamento da casa, com confirmação pelo WhatsApp.", url: "https://dev-esmalteria.vercel.app/", image: "/projetos/dev-esmalteria-3d.svg" },
  { title: "Site para Salão de Beleza", segment: "Salão de Beleza", description: "Demonstração de site para salão de beleza com apresentação de serviços e agendamento pelo WhatsApp.", url: "https://proposta-salao.vercel.app/", image: "/projetos/salao.svg" },
  { title: "Site para Barbearia", segment: "Barbearia", description: "Demonstração de site para barbearia com serviços, horários e agendamento pelo WhatsApp.", url: "https://proposta-barbearia.vercel.app/", image: "/projetos/barbearia.svg" },
  { title: "Site para Pizzaria", segment: "Pizzaria", description: "Demonstração de site para pizzaria com cardápio, carrinho de compras e pedido pelo WhatsApp.", url: "https://proposta-pizzaria.vercel.app/", image: "/projetos/pizzaria.svg" },
  { title: "Site para Lanchonete", segment: "Lanchonete", description: "Demonstração de site para lanchonete com cardápio, combos, carrinho e pedido pelo WhatsApp.", url: "https://proposta-lanche.vercel.app/", image: "/projetos/lanche.svg" },
  { title: "Site para Studio de Cabelo", segment: "Studio de Cabelo", description: "Demonstração de site para studio de cabelo com serviços e agendamento pelo WhatsApp.", url: "https://proposta-cabelo.vercel.app/", image: "/projetos/cabelo.svg" },
  { title: "Site para Restaurante", segment: "Restaurante", description: "Demonstração de site para restaurante com cardápio, marmitex, carrinho e pedido pelo WhatsApp.", url: "https://proposta-restaurante.vercel.app/", image: "/projetos/restaurante.svg" },
  { title: "Loja de moda masculina", segment: "Moda Masculina", description: "Demonstração de loja virtual de moda masculina com busca, filtros por marca e categoria, compra rápida, carrinho e pedido pelo WhatsApp.", url: "https://proposta-loja-bay.vercel.app/", image: "/projetos/loja.svg" },
];

export default function ProjectDemo() {
  return (
    <section id="projetos" className="bg-white px-4 py-14 text-slate-950 sm:px-6 sm:py-20 lg:py-24 scroll-mt-16">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          className="mb-10 max-w-3xl"
        >
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-primary">Projetos</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-normal text-slate-950 sm:text-4xl">
            Produtos digitais com foco em uso real
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            Projetos criados para resolver problemas de operação, organizar informações e entregar uma experiência clara
            para usuários finais.
          </p>
        </motion.div>


        <motion.article
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          className="mb-8 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-xl shadow-slate-200/70"
        >
          <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
            <div className="p-4 sm:p-8 lg:p-10">
              <span className="mb-4 inline-flex rounded-full bg-green-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-green-800">Projeto em destaque</span>
              <div className="mb-4 flex flex-wrap gap-1.5 sm:mb-5 sm:gap-2">
                {academyTechs.map((tech) => (
                  <span key={tech} className="rounded-full border border-green-100 bg-green-50 px-2.5 py-1 text-[11px] font-semibold text-green-800 sm:px-3 sm:text-xs">{tech}</span>
                ))}
              </div>
              <h3 className="text-xl font-extrabold text-slate-950 sm:text-3xl">Dev Academy Global</h3>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                Plataforma gratuita para aprender programação na prática, com trilhas gamificadas, exercícios, projetos e comunidade para desenvolvedores iniciantes.
              </p>
              <div className="mt-5 grid gap-2.5 sm:mt-7 sm:grid-cols-2 sm:gap-3">
                {academyFeatures.map((feature) => (
                  <div key={feature} className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-3 sm:p-4">
                    <span className="mt-0.5 inline-flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-green-50 text-green-700"><FaCheck size={11} /></span>
                    <span className="text-sm font-medium leading-6 text-slate-700">{feature}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a href={ACADEMY_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-green-600 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-green-700">
                  Ver projeto <FaExternalLinkAlt size={13} />
                </a>
              </div>
            </div>
            <div className="flex items-center justify-center border-t border-slate-200 bg-green-50 p-4 lg:min-h-full lg:border-l lg:border-t-0 lg:p-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={ACADEMY_IMAGE} alt="Dev Academy Global — Aprenda programação na prática" className="w-full rounded-xl border border-green-100 shadow-lg" loading="lazy" />
            </div>
          </div>
        </motion.article>


        <div className="mb-6 mt-12 max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-primary">Concursos</span>
          <h3 className="mt-2 text-2xl font-extrabold text-slate-950 sm:text-3xl">Plataformas de preparação</h3>
          <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
            Produtos reais publicados, com cadastro, pagamento, banco de questões, simulados e acompanhamento de desempenho.
          </p>
        </div>
        <div className="mb-8 grid gap-5 lg:grid-cols-2">
          {contestProjects.map((project) => (
            <motion.article
              key={project.url}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-xl shadow-slate-200/70"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={project.image} alt={project.alt} className="aspect-[1200/630] w-full object-cover" loading="lazy" />
              <div className="flex flex-1 flex-col p-5 sm:p-8">
                <span className="mb-4 inline-flex w-fit rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-amber-800">{project.badge}</span>
                <h3 className="text-xl font-extrabold text-slate-950 sm:text-2xl">{project.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">{project.description}</p>
                <div className="mt-5 grid gap-2.5">
                  {project.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-3">
                      <span className="mt-0.5 inline-flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-700"><FaCheck size={11} /></span>
                      <span className="text-sm font-medium leading-6 text-slate-700">{feature}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.techs.map((tech) => (
                    <span key={tech} className="rounded-full border border-amber-100 bg-white px-2.5 py-1 text-[11px] font-semibold text-amber-800">{tech}</span>
                  ))}
                </div>
                <a href={project.url} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-slate-950 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-primary">
                  Ver projeto <FaExternalLinkAlt size={13} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.article
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-xl shadow-slate-200/70"
        >
          <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
            <div className="p-4 sm:p-8 lg:p-10">
              <div className="mb-4 flex flex-wrap gap-1.5 sm:mb-5 sm:gap-2">
                {featuredTechs.map((tech) => (
                  <span key={tech} className="rounded-full border border-blue-100 bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-700 sm:px-3 sm:text-xs">
                    {tech}
                  </span>
                ))}
              </div>

              <h3 className="text-xl font-extrabold text-slate-950 sm:text-3xl">
                Sistema de Gestão Escolar
              </h3>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                Plataforma completa para gerenciar alunos, professores, turmas, pagamentos, arquivos e comunicação entre
                escola, professores e alunos.
              </p>

              <div className="mt-5 grid gap-2.5 sm:mt-7 sm:grid-cols-2 sm:gap-3">
                {featuredFeatures.map((feature) => (
                  <div key={feature} className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-3 sm:p-4">
                    <span className="mt-0.5 inline-flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-blue-50 text-brand-primary">
                      <FaCheck size={11} />
                    </span>
                    <span className="text-sm font-medium leading-6 text-slate-700">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="hidden lg:block">
                <ProjectActions />
                <CredentialsBox />
              </div>
            </div>

            <div className="flex items-center justify-center border-t border-slate-200 bg-slate-950 p-4 text-white lg:min-h-full lg:border-l lg:border-t-0 lg:p-5">
              <div id="sistema-gestao-chat" className="flex w-full items-stretch">
                <ChatDemo />
              </div>
            </div>

            <div className="p-4 pt-0 sm:p-8 sm:pt-0 lg:hidden">
              <ProjectActions />
              <CredentialsBox />
            </div>
          </div>
        </motion.article>

        <div className="mb-6 mt-12 max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-primary">Demonstrações</span>
          <h3 className="mt-2 text-2xl font-extrabold text-slate-950 sm:text-3xl">Sites para comércios</h3>
          <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
            Demonstrações responsivas para salões, barbearias, alimentação e moda, com agendamento ou pedido pelo WhatsApp.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {demoSites.map((site) => (
            <article key={site.url} className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={site.image} alt={site.title} className="aspect-[1200/630] w-full object-cover" loading="lazy" />
              <div className="flex flex-1 flex-col p-5">
              <span className="mb-3 inline-flex w-fit rounded-full bg-blue-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-blue-700">{site.segment}</span>
              <h4 className="text-lg font-extrabold text-slate-950">{site.title}</h4>
              <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{site.description}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {["HTML5", "CSS3", "JavaScript"].map((tech) => (
                  <span key={tech} className="rounded-full border border-blue-100 bg-white px-2.5 py-1 text-[11px] font-semibold text-blue-700">{tech}</span>
                ))}
              </div>
              <a href={site.url} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-slate-950 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-primary">
                Ver demonstração <FaExternalLinkAlt size={12} aria-hidden="true" />
              </a>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-6 text-center">
          <Link href="/projetos" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-bold text-slate-800 transition hover:border-brand-primary hover:text-brand-primary">
            Ver todos os projetos <FaArrowRight size={13} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function ProjectActions() {
  return (
    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <a
        href={SCHOOL_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-brand-primary px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-primary-hover"
      >
        Ver projeto
        <FaExternalLinkAlt size={13} />
      </a>
      <a
        href="#sistema-gestao-chat"
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 transition-colors hover:border-brand-primary hover:text-brand-primary"
      >
        Detalhes
        <FaArrowRight size={13} />
      </a>
    </div>
  );
}

function CredentialsBox() {
  const [copied, setCopied] = useState<string | null>(null);

  const creds = [
    { title: "Escola", email: "ceag@gmail.com", password: "12345678" },
    { title: "Professor", email: "11223344590", password: "12345678" },
    { title: "Aluno", email: "14544349702", password: "12345678" },
  ];

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(text);
      setTimeout(() => setCopied(null), 1500);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="mt-8 rounded-xl border border-slate-200 bg-white p-4">
      <div className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-950">
        <FaClipboard size={14} className="text-brand-primary" />
        Credenciais para teste
      </div>
      <div className="grid gap-3">
        {creds.map((cred) => (
          <div
            key={cred.title}
            className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <div className="text-sm font-bold text-slate-800">{cred.title}</div>
              <div className="mt-1 text-xs text-slate-500">
                Login: {cred.email} | Senha: {cred.password}
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => copy(cred.email)}
                className="min-h-11 rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:border-brand-primary hover:text-brand-primary"
              >
                Login
              </button>
              <button
                onClick={() => copy(cred.password)}
                className="min-h-11 rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:border-brand-primary hover:text-brand-primary"
              >
                Senha
              </button>
            </div>
          </div>
        ))}
      </div>
      {copied && <div className="mt-3 text-sm font-medium text-brand-primary">Copiado: {copied}</div>}
    </div>
  );
}
