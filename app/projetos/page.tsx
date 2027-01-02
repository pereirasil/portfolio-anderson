import Link from "next/link";
import Navbar from "../../components/Navbar";
import { FaArrowLeft, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "Dev Academy Global",
    problem: "Plataforma gratuita para aprender programação na prática, com trilhas gamificadas, exercícios, projetos e comunidade para desenvolvedores iniciantes.",
    features: ["13 trilhas e 540 exercícios práticos", "Certificados verificáveis e desafio diário", "Grupos de estudos Premium e competição", "XP, sequência, conquistas e entrevista técnica"],
    technologies: ["HTML/CSS/JavaScript", "NestJS", "TypeScript", "PostgreSQL", "Mercado Pago"],
    demo: "https://devacademyglobal.vercel.app/",
    visual: "academy",
    image: "https://devacademyglobal.vercel.app/og-image.jpg?v=3",
  },
  {
    title: "Preparação Guarda Municipal de Maricá",
    problem: "Plataforma independente de preparação para a Guarda Municipal de Maricá, com questões comentadas, simulados inteligentes, plano de estudos, revisões e acompanhamento de desempenho.",
    features: ["2.050 questões comentadas", "Prova oficial Maricá 2019 + questões autorais estilo Selecon", "Monte seu Simulado nos modos Aprender, Prova e Revisão", "Plano de estudos, revisões, desempenho e central administrativa"],
    technologies: ["HTML/CSS/JavaScript", "Node.js", "PostgreSQL", "Mercado Pago", "Vercel"],
    demo: "https://guarda-marica.vercel.app/",
    visual: "contest",
    image: "/projetos/guarda-marica.svg",
  },
  {
    title: "Preparação PMERJ — Soldado",
    problem: "Plataforma independente de preparação para Soldado da PMERJ, estruturada pelo último edital, com questões comentadas, provas oficiais, simulados, plano de estudos e desempenho.",
    features: ["3.063 questões comentadas", "3 últimas provas oficiais de Soldado identificadas por banca e ano", "Simulado completo de 50 questões e preparação para redação", "Plano de estudos, revisões, desempenho e central administrativa"],
    technologies: ["HTML/CSS/JavaScript", "Node.js", "PostgreSQL", "Mercado Pago", "Vercel"],
    demo: "https://preparacao-pmerj.vercel.app/",
    visual: "contest",
    image: "https://preparacao-pmerj.vercel.app/hero-3d.jpg",
  },
  {
    title: "Sistema de Gestão Escolar",
    problem: "Organizar em um só lugar rotinas escolares, informações acadêmicas, pagamentos e comunicação entre os participantes da comunidade escolar.",
    features: ["Gestão de alunos, professores e responsáveis", "Turmas, notas e frequência", "Financeiro, pagamentos e relatórios", "Comunicação em tempo real"],
    technologies: ["React", "NestJS", "TypeScript", "MySQL", "Socket.IO", "Redis"],
    demo: "https://escola.simplesmente.app/",
    visual: "school",
  },
  {
    title: "Dev Chá Revelação",
    problem: "Convite interativo de Chá Revelação: o convidado abre o envelope animado, confirma presença pelo WhatsApp, vota na enquete Menino ou Menina e reserva um presente da lista sem repetir o presente de outro convidado.",
    features: ["Envelope com selo dourado e animação de abertura com confete e balões", "Contagem regressiva ao vivo e confirmação de presença pelo WhatsApp", "Enquete Menino ou Menina com placar em porcentagem", "Lista de presentes com busca, filtros e reserva com trava anti-duplicidade", "Painel dos pais para ver reservas e palpites"],
    technologies: ["HTML5", "CSS3", "JavaScript", "Node.js", "PostgreSQL", "Vercel"],
    demo: "https://dev-cha-revelacao.vercel.app/",
    github: "https://github.com/pereirasil/dev-cha-revelacao",
    visual: "demo",
    image: "/projetos/dev-cha-revelacao-3d.svg",
  },
  {
    title: "Dev Burguer",
    problem: "Cardápio digital com pedidos online para hamburgueria delivery: o cliente monta o pedido, escolhe adicionais e forma de pagamento, e o pedido chega organizado no WhatsApp da loja, sem taxa de aplicativo.",
    features: ["Cardápio por categorias com adicionais e observações", "Sacola com taxa de entrega e frete grátis acima de R$ 60", "Checkout com entrega/retirada e Pix, cartão ou dinheiro com troco", "Envio do pedido pelo WhatsApp e acompanhamento do status"],
    technologies: ["HTML5", "CSS3", "JavaScript", "Vercel"],
    demo: "https://dev-burguer-lac-iota.vercel.app/",
    github: "https://github.com/pereirasil/dev-burguer",
    visual: "demo",
    image: "/projetos/dev-burguer-3d.svg",
  },
  {
    title: "Dev Esmalteria",
    problem: "Site com agendamento online para esmalteria: a cliente escolhe serviço, profissional, dia e horário dentro do funcionamento da casa e confirma pelo WhatsApp, sem trocar mensagens para marcar.",
    features: ["Serviços com preços e duração", "Agendamento online com horários livres e ocupados", "Promoções da semana e galeria de inspirações", "Confirmação com protocolo e botão para o WhatsApp"],
    technologies: ["HTML5", "CSS3", "JavaScript", "Vercel"],
    demo: "https://dev-esmalteria.vercel.app/",
    github: "https://github.com/pereirasil/dev-Esmalteria",
    visual: "demo",
    image: "/projetos/dev-esmalteria-3d.svg",
  },
  {
    title: "Site para Salão de Beleza",
    problem: "Demonstração de site para salão de beleza com apresentação de serviços e agendamento pelo WhatsApp.",
    features: ["Serviços e agendamento online", "Fluxo simples no celular", "Contato pelo WhatsApp"],
    technologies: ["HTML5", "CSS3", "JavaScript"],
    demo: "https://proposta-salao.vercel.app/",
    visual: "demo",
    image: "/projetos/salao.svg",
  },
  {
    title: "Site para Barbearia",
    problem: "Demonstração de site para barbearia com serviços, horários e agendamento pelo WhatsApp.",
    features: ["Serviços e horários", "Agendamento online", "Contato pelo WhatsApp"],
    technologies: ["HTML5", "CSS3", "JavaScript"],
    demo: "https://proposta-barbearia.vercel.app/",
    visual: "demo",
    image: "/projetos/barbearia.svg",
  },
  {
    title: "Site para Pizzaria",
    problem: "Demonstração de site para pizzaria com cardápio, carrinho de compras e pedido pelo WhatsApp.",
    features: ["Cardápio digital", "Carrinho de compras", "Pedido pelo WhatsApp"],
    technologies: ["HTML5", "CSS3", "JavaScript"],
    demo: "https://proposta-pizzaria.vercel.app/",
    visual: "demo",
    image: "/projetos/pizzaria.svg",
  },
  {
    title: "Site para Lanchonete",
    problem: "Demonstração de site para lanchonete com cardápio, combos, carrinho e pedido pelo WhatsApp.",
    features: ["Cardápio e combos", "Carrinho de compras", "Pedido pelo WhatsApp"],
    technologies: ["HTML5", "CSS3", "JavaScript"],
    demo: "https://proposta-lanche.vercel.app/",
    visual: "demo",
    image: "/projetos/lanche.svg",
  },
  {
    title: "Site para Studio de Cabelo",
    problem: "Demonstração de site para studio de cabelo com serviços e agendamento pelo WhatsApp.",
    features: ["Serviços de cabelo", "Agendamento online", "Contato pelo WhatsApp"],
    technologies: ["HTML5", "CSS3", "JavaScript"],
    demo: "https://proposta-cabelo.vercel.app/",
    visual: "demo",
    image: "/projetos/cabelo.svg",
  },
  {
    title: "Site para Restaurante",
    problem: "Demonstração de site para restaurante com cardápio, marmitex, carrinho e pedido pelo WhatsApp.",
    features: ["Cardápio digital", "Carrinho de compras", "Pedido pelo WhatsApp"],
    technologies: ["HTML5", "CSS3", "JavaScript"],
    demo: "https://proposta-restaurante.vercel.app/",
    visual: "demo",
    image: "/projetos/restaurante.svg",
  },
  {
    title: "Loja de moda masculina",
    problem: "Demonstração de loja virtual de moda masculina com busca, filtros por marca e categoria, compra rápida, carrinho e pedido pelo WhatsApp.",
    features: ["Busca e filtros por marca e categoria", "Compra rápida com cor e tamanho", "Carrinho e pedido pelo WhatsApp"],
    technologies: ["HTML5", "CSS3", "JavaScript"],
    demo: "https://proposta-loja-bay.vercel.app/",
    visual: "demo",
    image: "/projetos/loja.svg",
  },
];

export default function Projetos() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <main className="px-4 pb-20 pt-28 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <Link href="/#projetos" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-400 transition hover:text-white"><FaArrowLeft aria-hidden="true" /> Voltar ao portfólio</Link>
          <div className="mb-10 mt-7 max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">Projetos</span>
            <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">Soluções digitais em destaque</h1>
            <p className="mt-4 text-base leading-7 text-slate-400">Projetos com demonstração disponível e informações registradas no portfólio.</p>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {projects.map((project) => (
              <article key={project.title} className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] shadow-xl">
                {"image" in project && project.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={project.image} alt={project.title} className="aspect-[1200/630] w-full border-b border-white/10 object-cover" loading="lazy" />
                ) : (
                <div className={`flex min-h-52 flex-col items-center justify-center gap-3 border-b border-white/10 ${project.visual === "school" ? "bg-gradient-to-br from-blue-950 via-slate-900 to-cyan-950" : "bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-800"}`}>
                  <FaExternalLinkAlt size={32} className="text-cyan-200" aria-hidden="true" />
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-300">Demonstração online</span>
                </div>
                )}
                <div className="p-6 sm:p-8">
                  <h2 className="text-2xl font-extrabold">{project.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{project.problem}</p>
                  {project.features.length > 0 && <><h3 className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-slate-400">Funcionalidades</h3><ul className="mt-3 grid gap-2 sm:grid-cols-2">{project.features.map((feature)=><li key={feature} className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-slate-300">{feature}</li>)}</ul></>}
                  {project.technologies.length > 0 && <div className="mt-5 flex flex-wrap gap-2">{project.technologies.map((tech)=><span key={tech} className="rounded-full border border-cyan-200/15 bg-cyan-200/[0.06] px-3 py-1 text-xs font-semibold text-cyan-100">{tech}</span>)}</div>}
                  <div className="mt-6 flex flex-wrap gap-3"><a href={project.demo} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-cyan-100">Ver demonstração <FaExternalLinkAlt size={12} aria-hidden="true" /></a>{"github" in project && project.github ? <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/20 px-4 py-2.5 text-sm font-bold text-white transition hover:border-cyan-200/50 hover:text-cyan-100">Ver no GitHub <FaExternalLinkAlt size={12} aria-hidden="true" /></a> : null}</div>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-8 text-center text-xs text-slate-500">Projetos com repositório público incluem também o link para o GitHub.</p>
        </div>
      </main>
    </div>
  );
}
