// Preset: Devfolio — a web developer's personal portfolio (Leo Luciano). Dark,
// modern, technical with a mint accent and a clean grotesk display. This is the
// "use it for my own portfolio" skin. Images live under /public/fotos/dev.

import {
  pooled,
  p,
  work,
  photo,
  city,
  type Lang,
  type Theme,
  type PresetMeta,
  type BrandFacts,
} from "@/lib/content-types";
import type { Content } from "./types";

// A handful of real coding/workspace photos (Pexels), reused across every slot.
const POOL = [1, 2, 3, 4, 5, 6].map((n) => `/fotos/dev/0${n}.jpg`);
const D = (n: string) => pooled(POOL, n);

export const meta: PresetMeta = {
  title: "Leo Luciano — Web Developer & Designer",
  description:
    "Leo Luciano is a web developer and designer building fast, distinctive websites and web apps — Next.js, React and TypeScript. Where code becomes product.",
};

export const theme: Theme = {
  base: "#0e0f12",
  ink: "#eef0f3",
  muted: "#828892",
  line: "#23262c",
  accent: "#4ee1a0", // mint
  accent2: "#ffb86b", // amber (next)
  feature: "#08090b",
  featureInk: "#eef0f3",
  fontSans: "var(--font-manrope)",
  fontDisplay: "var(--font-space)",
  underline: "cursor",
};

export const brand: BrandFacts = {
  name: "LEO LUCIANO",
  instagram: "@leoluciano",
  instagramUrl: "https://instagram.com/",
  whatsapp: "leoluciano.com.br",
  whatsappUrl: "https://leoluciano.com.br/",
  email: "hello@leoluciano.com.br",
};

const heroSlideMeta = [
  { name: "NEXT.JS", tone: "#12241c", img: D("01") },
  { name: "REACT", tone: "#102530", img: D("02") },
  { name: "TYPESCRIPT", tone: "#10202e", img: D("03") },
  { name: "TAILWIND", tone: "#12303a", img: D("04") },
  { name: "MOTION", tone: "#1c1430", img: D("05") },
  { name: "NODE", tone: "#14241a", img: D("06") },
];

const bookingSlideMeta = [
  { name: "SHIP", tone: "#12241c", img: D("07") },
  { name: "BUILD", tone: "#102530", img: D("08") },
  { name: "DESIGN", tone: "#1c1430", img: D("09") },
  { name: "DEPLOY", tone: "#10202e", img: D("10") },
  { name: "TEST", tone: "#14241a", img: D("11") },
  { name: "SCALE", tone: "#12303a", img: D("12") },
];

const studioImages = {
  portrait: D("me-01"),
  portraitTone: "#12241c",
  altPortraits: [
    { tone: "#08090b", img: D("me-02") },
    { tone: "#102530", img: D("me-03") },
    { tone: "#1c1430", img: D("me-04") },
  ],
};

export function content(lang: Lang): Content {
  return {
    lang,
    langToggleLabel: lang === "pt" ? "EN" : "PT",

    brand: {
      ...brand,
      role: p(lang, "Web Developer & Designer", "Web Developer & Designer"),
      location: p(lang, "Remoto · Brasil", "Remote · Brazil"),
    },

    nav: [
      { label: p(lang, "Início", "Home"), href: "/" },
      { label: p(lang, "Sobre", "About"), href: "/sobre" },
      { label: p(lang, "Cases", "Work"), href: "/trabalhos" },
      { label: p(lang, "Contato", "Contact"), href: "#booking" },
    ],

    hero: {
      intro: p(
        lang,
        "Desenvolvedor e designer web. Construo sites e aplicações rápidos e marcantes com Next.js, React e TypeScript — do conceito ao deploy.",
        "Web developer and designer. I build fast, distinctive websites and apps with Next.js, React and TypeScript — concept to deploy.",
      ),
      top: lang === "pt" ? ["Onde", "o Código"] : ["Where", "Code"],
      bottom: lang === "pt" ? ["Vira", "Produto"] : ["Becomes", "Product"],
      scroll: p(lang, "Rolar", "Scroll"),
    },

    slideView: p(lang, "Abrir", "Open"),
    heroSlides: heroSlideMeta,
    bookingSlides: bookingSlideMeta,

    styles: {
      eyebrow: p(lang, "O que eu faço", "What I do"),
      items: [
        { no: "/01", title: p(lang, "Web Apps", "Web Apps"), tag: p(lang, "Serviço", "Service"), href: "#work", tone: "#12241c", img: D("01") },
        { no: "/02", title: p(lang, "Landing Pages", "Landing Pages"), tag: p(lang, "Serviço", "Service"), href: "#work", tone: "#102530", img: D("02") },
        { no: "/03", title: "E-commerce", tag: p(lang, "Serviço", "Service"), href: "#work", tone: "#10202e", img: D("03") },
        { no: "/04", title: "Design Systems", tag: p(lang, "Serviço", "Service"), href: "#work", tone: "#1c1430", img: D("05") },
        { no: "/05", title: p(lang, "SEO & Performance", "SEO & Performance"), tag: p(lang, "Serviço", "Service"), href: "#work", tone: "#12303a", img: D("04") },
        { no: "/06", title: "Next.js / React", tag: "Stack", href: "#lens", tone: "#14241a", img: D("06") },
        { no: "/07", title: "TypeScript", tag: "Stack", href: "#lens", tone: "#10202e", img: D("03") },
        { no: "/08", title: "Tailwind / Motion", tag: "Stack", href: "#lens", tone: "#12303a", img: D("04") },
      ],
    },

    work: {
      pageTitle: p(lang, "Cases", "Work"),
      title: p(lang, "Projetos Selecionados", "Selected Work"),
      desc: p(
        lang,
        "Alguns projetos que construí — de landing pages a aplicações completas. Toque em qualquer um para ver o case.",
        "A few projects I've built — from landing pages to full applications. Tap any to open the case.",
      ),
      seeAll: p(lang, "Ver todos os cases", "See all work"),
      selected: [
        null,
        work(lang, "Larissa Wand", "Larissa Wand", "Portfólio · Next.js", "Portfolio · Next.js", "#12241c", "#102530", D("01"), D("07")),
        work(lang, "Fogo", "Fogo", "Restaurante · Next.js", "Restaurant · Next.js", "#3a1409", "#1c140d", D("02"), D("08")),
        work(lang, "Pulse", "Pulse", "Música · React", "Music · React", "#1c1430", "#10202e", D("05"), D("09")),
        work(lang, "Atelier", "Atelier", "Arquitetura · Next.js", "Architecture · Next.js", "#102530", "#12241c", D("03"), D("10")),
        null,
        work(lang, "Painel SaaS", "SaaS Dashboard", "App · React · TS", "App · React · TS", "#10202e", "#14241a", D("04"), D("02")),
        work(lang, "Loja Headless", "Headless Store", "E-commerce · Next.js", "E-commerce · Next.js", "#12303a", "#1c1430", D("06"), D("03")),
        work(lang, "Design System", "Design System", "Biblioteca · React", "Library · React", "#14241a", "#12241c", D("08"), D("05")),
        work(lang, "Landing API", "API Landing", "Landing · Next.js", "Landing · Next.js", "#102530", "#10202e", D("09"), D("01")),
        null,
        null,
      ] as (ReturnType<typeof work> | null)[],
      all: [
        work(lang, "Larissa Wand", "Larissa Wand", "Portfólio · Next.js", "Portfolio · Next.js", "#12241c", "#102530", D("01"), D("07")),
        work(lang, "Fogo", "Fogo", "Restaurante · Next.js", "Restaurant · Next.js", "#3a1409", "#1c140d", D("02"), D("08")),
        work(lang, "Pulse", "Pulse", "Música · React", "Music · React", "#1c1430", "#10202e", D("05"), D("09")),
        work(lang, "Atelier", "Atelier", "Arquitetura · Next.js", "Architecture · Next.js", "#102530", "#12241c", D("03"), D("10")),
        work(lang, "Painel SaaS", "SaaS Dashboard", "App · React · TS", "App · React · TS", "#10202e", "#14241a", D("04"), D("02")),
        work(lang, "Loja Headless", "Headless Store", "E-commerce · Next.js", "E-commerce · Next.js", "#12303a", "#1c1430", D("06"), D("03")),
        work(lang, "Design System", "Design System", "Biblioteca · React", "Library · React", "#14241a", "#12241c", D("08"), D("05")),
        work(lang, "Landing API", "API Landing", "Landing · Next.js", "Landing · Next.js", "#102530", "#10202e", D("09"), D("01")),
        work(lang, "Blog MDX", "MDX Blog", "Conteúdo · Next.js", "Content · Next.js", "#12241c", "#12303a", D("11"), D("06")),
        work(lang, "App Tempo Real", "Realtime App", "App · WebSockets", "App · WebSockets", "#10202e", "#1c1430", D("12"), D("04")),
      ],
    },

    lens: {
      eyebrow: p(lang, "De Perto", "Up Close"),
      title: lang === "pt" ? ["Telas", "& Detalhes"] : ["Screens", "& Details"],
      marquee: p(lang, "WEB — APP — INTERFACE — MARCA", "WEB — APP — INTERFACE — BRAND"),
      categories: [
        p(lang, "Web", "Web"),
        p(lang, "App", "App"),
        p(lang, "Marca", "Brand"),
      ],
      photos: [
        photo(lang, "Hero Animado", "Animated Hero", "Larissa Wand", "Larissa Wand", p(lang, "Web", "Web"), "#12241c", D("s1")),
        photo(lang, "Dashboard", "Dashboard", "SaaS", "SaaS", p(lang, "App", "App"), "#10202e", D("s2")),
        photo(lang, "Checkout", "Checkout", "Headless Store", "Headless Store", p(lang, "Web", "Web"), "#12303a", D("s3")),
        photo(lang, "Componentes", "Components", "Design System", "Design System", p(lang, "Marca", "Brand"), "#1c1430", D("s4")),
        photo(lang, "Mobile", "Mobile", "Realtime App", "Realtime App", p(lang, "App", "App"), "#14241a", D("s5")),
        photo(lang, "Tipografia", "Typography", "Brand Kit", "Brand Kit", p(lang, "Marca", "Brand"), "#102530", D("s6")),
        photo(lang, "Gráficos", "Charts", "SaaS", "SaaS", p(lang, "App", "App"), "#10202e", D("s7")),
        photo(lang, "Landing", "Landing", "API Landing", "API Landing", p(lang, "Web", "Web"), "#12303a", D("s8")),
      ],
    },

    studio: {
      pageTitle: p(lang, "Sobre", "About"),
      title: p(lang, "Sobre mim", "About me"),
      cta: p(lang, "Saber mais sobre mim", "More about me"),
      images: studioImages,
      summary:
        lang === "pt"
          ? [
              "SOU O LEO — DESENVOLVEDOR E DESIGNER WEB. CONSTRUO SITES E APLICAÇÕES QUE SÃO RÁPIDOS, ACESSÍVEIS E COM UMA IDENTIDADE FORTE. NEXT.JS, REACT E TYPESCRIPT SÃO MINHA BASE — MAS O QUE ME MOVE É RESOLVER O PROBLEMA CERTO.",
            ]
          : [
              "I'M LEO — A WEB DEVELOPER AND DESIGNER. I BUILD WEBSITES AND APPS THAT ARE FAST, ACCESSIBLE AND HAVE A STRONG IDENTITY. NEXT.JS, REACT AND TYPESCRIPT ARE MY FOUNDATION — BUT WHAT DRIVES ME IS SOLVING THE RIGHT PROBLEM.",
            ],
      paragraphs:
        lang === "pt"
          ? [
              "SOU O LEO LUCIANO, DESENVOLVEDOR E DESIGNER WEB. TRABALHO NO CRUZAMENTO ENTRE CÓDIGO E DESIGN — ONDE A ENGENHARIA ENCONTRA O DETALHE VISUAL.",
              "MEU FOCO É PERFORMANCE E IDENTIDADE: INTERFACES QUE CARREGAM RÁPIDO, FUNCIONAM EM QUALQUER TELA E NÃO PARECEM IGUAIS A TODAS AS OUTRAS.",
              "TRABALHO COM NEXT.JS, REACT, TYPESCRIPT, TAILWIND E MOTION. DO PROTÓTIPO AO DEPLOY, CUIDO DO PRODUTO INTEIRO — INCLUSIVE DO QUE NINGUÉM VÊ.",
              "ESTOU ABERTO A PROJETOS E PARCERIAS. SE VOCÊ TEM UMA IDEIA OU UM PRODUTO PARA TIRAR DO PAPEL, VAMOS CONVERSAR.",
            ]
          : [
              "I'M LEO LUCIANO, A WEB DEVELOPER AND DESIGNER. I WORK AT THE INTERSECTION OF CODE AND DESIGN — WHERE ENGINEERING MEETS VISUAL DETAIL.",
              "MY FOCUS IS PERFORMANCE AND IDENTITY: INTERFACES THAT LOAD FAST, WORK ON ANY SCREEN AND DON'T LOOK LIKE EVERYONE ELSE'S.",
              "I WORK WITH NEXT.JS, REACT, TYPESCRIPT, TAILWIND AND MOTION. FROM PROTOTYPE TO DEPLOY, I OWN THE WHOLE PRODUCT — INCLUDING THE PARTS NO ONE SEES.",
              "I'M OPEN TO PROJECTS AND PARTNERSHIPS. IF YOU HAVE AN IDEA OR A PRODUCT TO BUILD, LET'S TALK.",
            ],
    },

    travels: {
      eyebrow: p(lang, "Trajetória", "Timeline"),
      title: lang === "pt" ? ["Onde já passei", "e o que vem a seguir"] : ["Where I've been", "and what's next"],
      intro: p(
        lang,
        "Marcos da minha carreira — empresas, projetos e aprendizados — e o que estou construindo agora.",
        "Milestones in my career — companies, projects and lessons — and what I'm building now.",
      ),
      filters: {
        all: p(lang, "Tudo", "All"),
        past: p(lang, "Feito", "Done"),
        future: p(lang, "A seguir", "Next"),
      },
      pastTag: p(lang, "Feito", "Done"),
      futureTag: p(lang, "Agora", "Now"),
      cities: [
        city(lang, "past", "Primeiro Freela", "First Freelance", "Início", "The start", "2019", D("01"), "#12241c",
          "O PRIMEIRO SITE QUE COBREI PARA FAZER. APRENDI MAIS NESSE PROJETO DO QUE EM QUALQUER CURSO.",
          "THE FIRST SITE I CHARGED TO BUILD. I LEARNED MORE ON THAT PROJECT THAN IN ANY COURSE."),
        city(lang, "past", "Agência", "Agency", "Front-end", "Front-end", "2021", D("02"), "#102530",
          "DOIS ANOS ENTREGANDO INTERFACES EM RITMO DE AGÊNCIA. VELOCIDADE E DISCIPLINA.",
          "TWO YEARS SHIPPING INTERFACES AT AGENCY PACE. SPEED AND DISCIPLINE."),
        city(lang, "past", "Produto SaaS", "SaaS Product", "Full-stack", "Full-stack", "2023", D("04"), "#10202e",
          "ENTREI NUM PRODUTO DO ZERO E VI ELE CRESCER DE MIL PARA DEZENAS DE MILHARES DE USUÁRIOS.",
          "JOINED A PRODUCT FROM SCRATCH AND WATCHED IT GROW FROM A THOUSAND TO TENS OF THOUSANDS OF USERS."),
        city(lang, "past", "Freelancer", "Freelancer", "Independente", "Independent", "2024", D("05"), "#1c1430",
          "VOLTEI A TRABALHAR POR CONTA PRÓPRIA, ESCOLHENDO OS PROJETOS QUE QUERO CONSTRUIR.",
          "WENT INDEPENDENT AGAIN, CHOOSING THE PROJECTS I ACTUALLY WANT TO BUILD."),
        city(lang, "future", "Disponível", "Available", "Novos projetos", "New projects", "2025", D("06"), "#14241a",
          "AGENDA ABERTA PARA NOVOS PROJETOS E PARCERIAS DE LONGO PRAZO.",
          "OPEN CALENDAR FOR NEW PROJECTS AND LONG-TERM PARTNERSHIPS."),
        city(lang, "future", "Produto Próprio", "Own Product", "Em construção", "In progress", "2025", D("12"), "#12303a",
          "CONSTRUINDO UM PRODUTO PRÓPRIO NAS HORAS VAGAS. EM BREVE.",
          "BUILDING A PRODUCT OF MY OWN ON THE SIDE. SOON."),
      ],
    },

    process: {
      title: p(lang, "Como Trabalho", "How I Work"),
      desc: p(
        lang,
        "Do primeiro brief ao deploy — um processo claro, com você por dentro em cada etapa.",
        "From the first brief to deploy — a clear process, with you in the loop at every step.",
      ),
      steps:
        lang === "pt"
          ? [
              { no: "01", title: "Descoberta", desc: "Entendo o objetivo, o público e o escopo. Saio com um plano claro e um orçamento honesto." },
              { no: "02", title: "Design", desc: "Protótipo navegável e identidade visual. Você aprova antes de uma linha de código." },
              { no: "03", title: "Build", desc: "Desenvolvo em Next.js/React com commits frequentes e um preview sempre online." },
              { no: "04", title: "Lançamento", desc: "Deploy, performance, SEO e analytics. Entrego o código e um guia para você seguir sozinho." },
            ]
          : [
              { no: "01", title: "Discovery", desc: "I learn the goal, the audience and the scope. I leave with a clear plan and an honest quote." },
              { no: "02", title: "Design", desc: "A clickable prototype and visual identity. You approve before a single line of code." },
              { no: "03", title: "Build", desc: "I develop in Next.js/React with frequent commits and an always-on preview link." },
              { no: "04", title: "Launch", desc: "Deploy, performance, SEO and analytics. I hand over the code and a guide to run it yourself." },
            ],
    },

    booking: {
      eyebrow: p(lang, "Disponível para projetos — 2025", "Available for projects — 2025"),
      title: lang === "pt" ? ["Vamos construir", "algo juntos"] : ["Let's build", "something together"],
      cta: p(lang, "Vamos conversar", "Let's talk"),
      marquee: p(lang, "ONDE O CÓDIGO VIRA PRODUTO", "WHERE CODE BECOMES PRODUCT"),
    },

    footer: {
      policies: [
        p(lang, "GitHub", "GitHub"),
        p(lang, "CV", "Résumé"),
      ],
      rights: p(lang, "Todos os direitos reservados", "All rights reserved"),
      credit: p(lang, "Criado por", "Created by"),
    },
  };
}
