"use client";

import Navbar from "../../components/Navbar";
import { motion } from "framer-motion";
import { FaDownload, FaGithub, FaLinkedin } from "react-icons/fa";

const LINKEDIN_URL = "https://www.linkedin.com/in/anderson-pereira-06a372429/";
const GITHUB_URL = "https://github.com/pereirasil";
const PORTFOLIO_URL = "https://portfolio-pereira.vercel.app/";

const skills = [
  "React", "React Native", "Next.js", "JavaScript", "TypeScript", "Node.js", "NestJS", "Java", "PHP",
  "SQL", "NoSQL", "PostgreSQL", "Docker", "APIs REST", "Git", "GitHub", "Jest", "Cypress",
];

const education = [
  { title: "Análise e Desenvolvimento de Sistemas", institution: "UniFAVENI", detail: "Ensino superior · Concluído" },
];

const courses = [
  { title: "PHP + JavaScript + MySQL", institution: "Coti Informática", detail: "32 horas · 2023" },
  { title: "Desenvolvimento Web", institution: "Udemy", detail: "HTML, JavaScript, React Native e desenvolvimento de APIs com Node.js" },
];

const publicSafetyTraining = [
  {
    title: "Instrução de Nivelamento de Conhecimento para Militares da União Temporários",
    institution: "SENASP · Força Nacional",
    detail: "284 horas · Brasília — DF · 2017 · Aprovado, média 8,23",
  },
  {
    title: "Estágio Operacional de Controle de Distúrbios Civis do DFNSP para Grandes Eventos",
    institution: "SENASP · DFNSP",
    detail: "48 horas · Gama — DF · 19 a 24 de junho de 2017 · Aprovado",
  },
  {
    title: "Estágio Operacional de Fronteiras",
    institution: "Departamento da Força Nacional de Segurança Pública",
    detail: "50 horas · Gama — DF · 31 de julho a 7 de agosto de 2017 · Aprovado",
  },
  {
    title: "Estágio Operacional de Patrulhamento Motorizado do DFNSP",
    institution: "SENASP · DFNSP",
    detail: "44 horas · Gama — DF · 2 a 9 de julho de 2019 · Aprovado",
  },
];

export default function Curriculo() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-surface to-slate-100 text-slate-900">
      <Navbar />
      <main
        className="mx-auto max-w-4xl px-3 py-5 pt-20 sm:px-4 sm:py-8 sm:pt-20 print:max-w-none print:px-0 print:py-0"
      >
        <article className="rounded-2xl border border-brand-border bg-brand-surface-elevated p-4 shadow-xl sm:p-8 print:rounded-none print:border-0 print:p-0 print:shadow-none">
          <header className="border-b-2 border-brand-border pb-6 text-center print:border-slate-300">
            <h1 className="text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">Anderson Pereira da Silva</h1>
            <p className="mt-2 text-lg font-semibold text-brand-primary">Desenvolvedor Full Stack</p>
            <div className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm text-slate-600">
              <span>Mesquita, RJ</span><span>anderson.informata@gmail.com</span><span>(21) 98141-3688</span>
            </div>
            <div className="mt-3 flex flex-wrap justify-center gap-4 text-sm">
              <a href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer" className="break-all text-brand-primary hover:text-brand-primary-hover print:text-slate-700">portfolio-pereira.vercel.app</a>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="break-all text-brand-primary hover:text-brand-primary-hover print:text-slate-700">linkedin.com/in/anderson-pereira-06a372429</a>
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="text-brand-primary hover:text-brand-primary-hover print:text-slate-700">github.com/pereirasil</a>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-brand-primary px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-primary-hover print:hidden"
            >
              <FaDownload aria-hidden="true" /> Baixar currículo em PDF
            </button>
          </header>

          <section className="resume-section mt-7">
            <SectionTitle>Resumo profissional</SectionTitle>
            <p className="text-sm leading-7 text-slate-700">
              Sou desenvolvedor Full Stack e atuei na Markts e na Idea Queue no desenvolvimento de aplicações e soluções digitais. Trabalho com tecnologias de frontend e backend, incluindo React, React Native, Next.js, Node.js, NestJS, TypeScript e Java. Concluí a graduação em Análise e Desenvolvimento de Sistemas pela UniFAVENI e também tenho formação complementar em desenvolvimento web e cursos técnicos. Minha trajetória inclui formações da SENASP e da Força Nacional, experiências que fortaleceram minha disciplina, responsabilidade e capacidade de colaboração.
            </p>
          </section>

          <section className="resume-section mt-7">
            <SectionTitle>Experiência profissional</SectionTitle>
            <div className="space-y-4">
              <Experience
                company="Markts"
                role="Desenvolvedor Full Stack"
                period="Fevereiro de 2024 · Agosto de 2025"
                description="Atuei no desenvolvimento de aplicações e soluções digitais, trabalhando em componentes mobile e web e em serviços de backend."
                technologies={["React Native", "React", "Node.js", "NestJS", "TypeScript", "Styled Components"]}
              />
              <Experience
                company="Força Nacional de Segurança Pública"
                role="Atuação Operacional e Administrativa"
                period="Fevereiro de 2017 · Dezembro de 2021"
                description="Participei de missões de segurança pública e atuei em operações ostensivas voltadas à prevenção e ao combate ao tráfico de drogas, em apoio e atuação conjunta com forças policiais estaduais. Também participei de ações de fiscalização e proteção ambiental com o ICMBio, de operações em regiões de fronteira internacional e de atividades de segurança pública em diferentes cenários operacionais. Na área administrativa, contribuí para a organização, o controle e o suporte às atividades institucionais."
                technologies={["Segurança pública", "Policiamento ostensivo", "Prevenção e combate ao tráfico de drogas", "Apoio às forças policiais", "Fiscalização e proteção ambiental", "Operações de fronteira", "Atividades administrativas", "Trabalho em equipe"]}
              />
              <Experience
                company="Empresa Gestão de Pessoas e Serviços"
                role="Cronoanalista"
                period="Junho de 2016 · Janeiro de 2017"
                description="Analisei e acompanhei processos operacionais, realizei estudos de tempos e movimentos, monitorei atividades e identifiquei oportunidades para melhorar a produtividade e a eficiência dos processos."
                technologies={[]}
              />
              <Experience
                company="Exército Brasileiro"
                role="Atuação Administrativa e Operacional"
                period="Março de 2010 · Março de 2016"
                description="Atuei nas áreas administrativa e operacional, incluindo operações de segurança pública em comunidades do Rio de Janeiro."
                technologies={["Segurança pública", "Operações", "Atividades administrativas", "Trabalho em equipe"]}
              />
              <Experience
                company="Idea Queue"
                role="Desenvolvedor Full Stack"
                description="Desenvolvi soluções com tecnologias dos ecossistemas JavaScript e Java, incluindo interfaces web, serviços, bancos de dados e ferramentas de containerização."
                technologies={["Java", "Next.js", "React", "Node.js", "SQL", "NoSQL", "Docker"]}
              />
            </div>
          </section>

          <section className="resume-section mt-7">
            <SectionTitle>Formação acadêmica</SectionTitle>
            <div className="rounded-lg border border-brand-border bg-brand-surface p-4">
              <h3 className="font-bold text-slate-800">{education[0].title}</h3>
              <p className="mt-1 text-sm text-slate-600">{education[0].institution} · {education[0].detail}</p>
            </div>
          </section>

          <section className="resume-section mt-7">
            <SectionTitle>Cursos e formação complementar</SectionTitle>
            <div className="grid gap-3 sm:grid-cols-2">
              {courses.map((course) => <Credential key={course.title} {...course} />)}
            </div>
          </section>

          <section className="resume-section mt-7">
            <SectionTitle>Formações em segurança pública</SectionTitle>
            <div className="space-y-3">
              {publicSafetyTraining.map((training) => <Credential key={training.title} {...training} />)}
            </div>
          </section>

          <section className="resume-section mt-7">
            <SectionTitle>Competências técnicas</SectionTitle>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => <span key={skill} className="rounded-full border border-brand-border bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700">{skill}</span>)}
            </div>
          </section>
        </article>
      </main>
      <style jsx global>{`
        @media print {
          @page { size: A4; margin: 14mm; }
          body { background: #fff !important; color: #0f172a !important; }
          header.fixed, nav, button { display: none !important; }
          main { padding-top: 0 !important; }
          .resume-section { display: block !important; break-inside: auto; page-break-inside: auto; margin-top: 14px !important; }
          .resume-section > h2 { break-after: avoid-page; page-break-after: avoid; }
          .resume-item { display: block !important; break-inside: auto; page-break-inside: auto; margin-top: 8px !important; padding: 9px !important; }
          .resume-item p { margin-top: 5px !important; font-size: 9pt !important; line-height: 1.4 !important; }
          main { transform: none !important; opacity: 1 !important; animation: none !important; }
          a { color: #334155 !important; text-decoration: none !important; }
        }
      `}</style>
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-3 border-b border-brand-border pb-2 text-xl font-bold text-slate-800">{children}</h2>;
}

function Experience({ company, role, period, description, technologies }: { company: string; role: string; period?: string; description: string; technologies: string[] }) {
  return (
    <div className="resume-item rounded-lg border border-brand-border bg-brand-surface p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h3 className="text-lg font-bold text-slate-800">{company}</h3>
        {role && <p className="text-sm font-semibold text-brand-primary">{role}</p>}
      </div>
      {period && <p className="mt-1 text-xs font-medium text-slate-500">{period}</p>}
      <p className="mt-2 text-sm leading-6 text-slate-700">{description}</p>
      {technologies.length > 0 && <p className="mt-2 text-xs leading-5 text-slate-500"><span className="font-semibold text-slate-600">Tecnologias:</span> {technologies.join(" · ")}</p>}
    </div>
  );
}

function Credential({ title, institution, detail }: { title: string; institution: string; detail: string }) {
  return (
    <div className="resume-item rounded-lg border border-brand-border bg-brand-surface p-4">
      <h3 className="text-sm font-bold leading-5 text-slate-800">{title}</h3>
      <p className="mt-1 text-sm text-slate-600">{institution}</p>
      <p className="mt-1 text-xs leading-5 text-slate-500">{detail}</p>
    </div>
  );
}
