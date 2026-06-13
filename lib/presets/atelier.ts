// Preset: Atelier — an architecture & interiors studio. Light, neutral, editorial
// with a single moss accent. Demonstrates the template as a calm, gridded studio
// site. Images live under /public/fotos/arquitetura (toned blocks until added).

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

// A handful of real architecture photos (Pexels), reused across every slot.
const POOL = [1, 2, 3, 4, 5, 6].map((n) => `/fotos/arquitetura/0${n}.jpg`);
const A = (n: string) => pooled(POOL, n);

export const meta: PresetMeta = {
  title: "Atelier — Architecture & Interiors Studio",
  description:
    "Atelier is a Lisbon-based architecture and interiors studio designing calm, light-filled spaces — residential, commercial and adaptive reuse. Where space meets light.",
};

export const theme: Theme = {
  base: "#eeeae3",
  ink: "#1b1b18",
  muted: "#8a857c",
  line: "#d6d0c5",
  accent: "#4a5a43", // moss
  accent2: "#b6743f", // clay (upcoming)
  feature: "#1c1d19",
  featureInk: "#f2f0ea",
  fontSans: "var(--font-manrope)",
  fontDisplay: "var(--font-cormorant)",
  underline: "serif",
};

export const brand: BrandFacts = {
  name: "ATELIER",
  instagram: "@atelier.studio",
  instagramUrl: "https://instagram.com/",
  whatsapp: "Studio · Lisbon",
  whatsappUrl: "https://maps.google.com/?q=Lisbon",
  email: "hello@atelier.studio",
};

const heroSlideMeta = [
  { name: "CONCRETE", tone: "#b6b0a4", img: A("01") },
  { name: "LIGHT", tone: "#d8d2c6", img: A("02") },
  { name: "TIMBER", tone: "#9a8568", img: A("03") },
  { name: "VOID", tone: "#3a3a34", img: A("04") },
  { name: "STONE", tone: "#8f8a80", img: A("05") },
  { name: "GLASS", tone: "#aeb6b3", img: A("06") },
];

const bookingSlideMeta = [
  { name: "PLAN", tone: "#c7c1b6", img: A("07") },
  { name: "SECTION", tone: "#9a9388", img: A("08") },
  { name: "FACADE", tone: "#6f6a61", img: A("09") },
  { name: "PATIO", tone: "#7f8a6f", img: A("10") },
  { name: "ATRIUM", tone: "#b3a98f", img: A("11") },
  { name: "STAIR", tone: "#4f4b44", img: A("12") },
];

const studioImages = {
  portrait: A("studio-01"),
  portraitTone: "#bcb6aa",
  altPortraits: [
    { tone: "#2c2a26", img: A("studio-02") },
    { tone: "#6f6a61", img: A("studio-03") },
    { tone: "#9a9388", img: A("studio-04") },
  ],
};

export function content(lang: Lang): Content {
  return {
    lang,
    langToggleLabel: lang === "pt" ? "EN" : "PT",

    brand: {
      ...brand,
      role: p(lang, "Arquitetura & Interiores", "Architecture & Interiors"),
      location: p(lang, "Lisboa, Portugal", "Lisbon, Portugal"),
    },

    nav: [
      { label: p(lang, "Início", "Home"), href: "/" },
      { label: p(lang, "Escritório", "Studio"), href: "/sobre" },
      { label: p(lang, "Projetos", "Projects"), href: "/trabalhos" },
      { label: p(lang, "Contato", "Contact"), href: "#booking" },
    ],

    hero: {
      intro: p(
        lang,
        "Escritório de arquitetura e interiores em Lisboa. Projetamos espaços calmos e cheios de luz — do residencial ao reuso adaptativo.",
        "Architecture and interiors studio in Lisbon. We design calm, light-filled spaces — from homes to adaptive reuse.",
      ),
      top: lang === "pt" ? ["Onde", "o Espaço"] : ["Where", "Space"],
      bottom: lang === "pt" ? ["Encontra", "a Luz"] : ["Meets", "Light"],
      scroll: p(lang, "Rolar", "Scroll"),
    },

    slideView: p(lang, "Ver", "View"),
    heroSlides: heroSlideMeta,
    bookingSlides: bookingSlideMeta,

    styles: {
      eyebrow: p(lang, "O que fazemos", "What we do"),
      items: [
        { no: "/01", title: p(lang, "Residencial", "Residential"), tag: p(lang, "Serviço", "Service"), href: "#work", tone: "#b6b0a4", img: A("01") },
        { no: "/02", title: p(lang, "Comercial", "Commercial"), tag: p(lang, "Serviço", "Service"), href: "#work", tone: "#9a9388", img: A("05") },
        { no: "/03", title: p(lang, "Interiores", "Interiors"), tag: p(lang, "Serviço", "Service"), href: "#work", tone: "#d8d2c6", img: A("02") },
        { no: "/04", title: p(lang, "Reuso Adaptativo", "Adaptive Reuse"), tag: p(lang, "Serviço", "Service"), href: "#work", tone: "#6f6a61", img: A("09") },
        { no: "/05", title: p(lang, "Paisagismo", "Landscape"), tag: p(lang, "Serviço", "Service"), href: "#work", tone: "#7f8a6f", img: A("10") },
        { no: "/06", title: p(lang, "Materiais", "Materials"), tag: p(lang, "Detalhe", "Detail"), href: "#lens", tone: "#9a8568", img: A("03") },
        { no: "/07", title: p(lang, "Luz Natural", "Natural Light"), tag: p(lang, "Detalhe", "Detail"), href: "#lens", tone: "#aeb6b3", img: A("06") },
        { no: "/08", title: p(lang, "Detalhamento", "Detailing"), tag: p(lang, "Detalhe", "Detail"), href: "#lens", tone: "#4f4b44", img: A("12") },
      ],
    },

    work: {
      pageTitle: p(lang, "Projetos", "Projects"),
      title: p(lang, "Projetos Selecionados", "Selected Projects"),
      desc: p(
        lang,
        "Uma seleção de obras entregues e em curso — casas, lojas e reconversões. Toque em qualquer uma para ver em tamanho real.",
        "A selection of delivered and ongoing work — homes, shops and conversions. Tap any to view full size.",
      ),
      seeAll: p(lang, "Ver todos os projetos", "See all projects"),
      selected: [
        null,
        work(lang, "Casa Pátio", "Patio House", "Residencial · Cascais", "Residential · Cascais", "#b6b0a4", "#6f6a61", A("01"), A("07")),
        work(lang, "Loja Concreto", "Concrete Store", "Comercial · Lisboa", "Commercial · Lisbon", "#9a9388", "#4f4b44", A("05"), A("09")),
        work(lang, "Sótão Luz", "Light Loft", "Interiores · Porto", "Interiors · Porto", "#d8d2c6", "#9a8568", A("02"), A("03")),
        work(lang, "Armazém", "The Warehouse", "Reuso · Marvila", "Reuse · Marvila", "#6f6a61", "#2c2a26", A("09"), A("04")),
        null,
        work(lang, "Pátio Verde", "Green Court", "Paisagismo · Sintra", "Landscape · Sintra", "#7f8a6f", "#4a5a43", A("10"), A("06")),
        work(lang, "Apartamento Cal", "Lime Flat", "Interiores · Lisboa", "Interiors · Lisbon", "#bcb6aa", "#8a857c", A("11"), A("02")),
        work(lang, "Escada Vazada", "Open Stair", "Detalhe · Lisboa", "Detail · Lisbon", "#4f4b44", "#1c1d19", A("12"), A("05")),
        work(lang, "Fachada Sul", "South Facade", "Residencial · Évora", "Residential · Évora", "#aeb6b3", "#6f6a61", A("06"), A("01")),
        null,
        null,
      ] as (ReturnType<typeof work> | null)[],
      all: [
        work(lang, "Casa Pátio", "Patio House", "Residencial · Cascais", "Residential · Cascais", "#b6b0a4", "#6f6a61", A("01"), A("07")),
        work(lang, "Loja Concreto", "Concrete Store", "Comercial · Lisboa", "Commercial · Lisbon", "#9a9388", "#4f4b44", A("05"), A("09")),
        work(lang, "Sótão Luz", "Light Loft", "Interiores · Porto", "Interiors · Porto", "#d8d2c6", "#9a8568", A("02"), A("03")),
        work(lang, "Armazém", "The Warehouse", "Reuso · Marvila", "Reuse · Marvila", "#6f6a61", "#2c2a26", A("09"), A("04")),
        work(lang, "Pátio Verde", "Green Court", "Paisagismo · Sintra", "Landscape · Sintra", "#7f8a6f", "#4a5a43", A("10"), A("06")),
        work(lang, "Apartamento Cal", "Lime Flat", "Interiores · Lisboa", "Interiors · Lisbon", "#bcb6aa", "#8a857c", A("11"), A("02")),
        work(lang, "Escada Vazada", "Open Stair", "Detalhe · Lisboa", "Detail · Lisbon", "#4f4b44", "#1c1d19", A("12"), A("05")),
        work(lang, "Fachada Sul", "South Facade", "Residencial · Évora", "Residential · Évora", "#aeb6b3", "#6f6a61", A("06"), A("01")),
        work(lang, "Átrio", "The Atrium", "Comercial · Braga", "Commercial · Braga", "#b3a98f", "#7f8a6f", A("08"), A("10")),
        work(lang, "Cobertura", "Rooftop", "Residencial · Lisboa", "Residential · Lisbon", "#8f8a80", "#3a3a34", A("04"), A("12")),
      ],
    },

    lens: {
      eyebrow: p(lang, "Olhar de Perto", "A Closer Look"),
      title: lang === "pt" ? ["Matéria", "& Luz"] : ["Matter", "& Light"],
      marquee: p(lang, "CONCRETO — MADEIRA — PEDRA — VIDRO", "CONCRETE — TIMBER — STONE — GLASS"),
      categories: [
        p(lang, "Materiais", "Materials"),
        p(lang, "Luz", "Light"),
        p(lang, "Detalhe", "Detail"),
      ],
      photos: [
        photo(lang, "Concreto Aparente", "Raw Concrete", "Lisboa", "Lisbon", p(lang, "Materiais", "Materials"), "#9a9388", A("d1")),
        photo(lang, "Luz das 17h", "5pm Light", "Porto", "Porto", p(lang, "Luz", "Light"), "#d8c9ad", A("d2")),
        photo(lang, "Junta de Madeira", "Timber Joint", "Cascais", "Cascais", p(lang, "Detalhe", "Detail"), "#9a8568", A("d3")),
        photo(lang, "Vão de Escada", "Stairwell", "Lisboa", "Lisbon", p(lang, "Luz", "Light"), "#bcb6aa", A("d4")),
        photo(lang, "Pedra Lioz", "Lioz Stone", "Sintra", "Sintra", p(lang, "Materiais", "Materials"), "#c7c1b6", A("d5")),
        photo(lang, "Sombra Longa", "Long Shadow", "Évora", "Évora", p(lang, "Luz", "Light"), "#6f6a61", A("d6")),
        photo(lang, "Caixilho", "Window Frame", "Braga", "Braga", p(lang, "Detalhe", "Detail"), "#aeb6b3", A("d7")),
        photo(lang, "Reflexo", "Reflection", "Lisboa", "Lisbon", p(lang, "Materiais", "Materials"), "#8f8a80", A("d8")),
      ],
    },

    studio: {
      pageTitle: p(lang, "Escritório", "Studio"),
      title: p(lang, "Sobre o Escritório", "About the Studio"),
      cta: p(lang, "Conhecer o escritório", "Meet the studio"),
      images: studioImages,
      summary:
        lang === "pt"
          ? [
              "SOMOS UM ESCRITÓRIO DE ARQUITETURA E INTERIORES EM LISBOA. PROJETAMOS ESPAÇOS CALMOS, HONESTOS NA MATÉRIA E GENEROSOS COM A LUZ. CADA PROJETO COMEÇA POR OUVIR — E TERMINA EM ALGO FEITO PARA DURAR.",
            ]
          : [
              "WE ARE AN ARCHITECTURE AND INTERIORS STUDIO IN LISBON. WE DESIGN CALM SPACES, HONEST IN THEIR MATERIALS AND GENEROUS WITH LIGHT. EVERY PROJECT BEGINS BY LISTENING — AND ENDS IN SOMETHING MADE TO LAST.",
            ],
      paragraphs:
        lang === "pt"
          ? [
              "FUNDADO EM 2014, O ATELIER TRABALHA NO CRUZAMENTO ENTRE ARQUITETURA, INTERIORES E PAISAGEM. ACREDITAMOS EM POUCOS MATERIAIS, BEM USADOS, E EM LUZ NATURAL COMO PROJETO.",
              "CADA ENCOMENDA COMEÇA POR ENTENDER O LUGAR E QUEM O VAI HABITAR. DESENHAMOS DO TERRITÓRIO AO PUXADOR DA PORTA, COM A MESMA ATENÇÃO.",
              "TRABALHAMOS COM RESIDÊNCIAS, ESPAÇOS COMERCIAIS E REUSO DE EDIFÍCIOS EXISTENTES — DANDO NOVA VIDA AO QUE JÁ EXISTE SEMPRE QUE POSSÍVEL.",
              "A NOSSA SEDE É EM LISBOA, MAS PROJETAMOS POR TODO O PAÍS. FALE CONNOSCO PARA COMEÇAR UM PROJETO.",
            ]
          : [
              "FOUNDED IN 2014, ATELIER WORKS AT THE INTERSECTION OF ARCHITECTURE, INTERIORS AND LANDSCAPE. WE BELIEVE IN FEW MATERIALS, WELL USED, AND IN NATURAL LIGHT AS DESIGN.",
              "EVERY COMMISSION STARTS BY UNDERSTANDING THE PLACE AND THE PEOPLE WHO WILL LIVE IN IT. WE DESIGN FROM THE SITE TO THE DOOR HANDLE WITH THE SAME CARE.",
              "WE WORK ON HOMES, COMMERCIAL SPACES AND THE REUSE OF EXISTING BUILDINGS — GIVING NEW LIFE TO WHAT IS ALREADY THERE WHENEVER WE CAN.",
              "WE ARE BASED IN LISBON BUT DESIGN ACROSS THE COUNTRY. GET IN TOUCH TO START A PROJECT.",
            ],
    },

    travels: {
      eyebrow: p(lang, "No Mapa", "On the Map"),
      title: lang === "pt" ? ["Onde construímos", "e o que vem a seguir"] : ["Where we've built", "and what comes next"],
      intro: p(
        lang,
        "Obras entregues e projetos em curso, do litoral ao interior — e os próximos canteiros que estamos ansiosos por abrir.",
        "Delivered work and projects under way, from coast to countryside — and the next sites we can't wait to break ground on.",
      ),
      filters: {
        all: p(lang, "Tudo", "All"),
        past: p(lang, "Entregue", "Delivered"),
        future: p(lang, "Em curso", "Ongoing"),
      },
      pastTag: p(lang, "Entregue", "Delivered"),
      futureTag: p(lang, "Em curso", "Ongoing"),
      cities: [
        city(lang, "past", "Cascais", "Cascais", "Portugal", "Portugal", "2021", A("01"), "#b6b0a4",
          "CASA PÁTIO — UM VOLUME BRANCO ABERTO A UM JARDIM INTERIOR, ONDE A LUZ ENTRA O DIA TODO.",
          "PATIO HOUSE — A WHITE VOLUME OPENING ONTO AN INNER GARDEN WHERE LIGHT POURS IN ALL DAY."),
        city(lang, "past", "Porto", "Porto", "Portugal", "Portugal", "2022", A("02"), "#9a8568",
          "SÓTÃO LUZ — REABILITAÇÃO DE UM ÚLTIMO PISO EM MADEIRA E CLARABOIAS.",
          "LIGHT LOFT — THE REFIT OF A TOP FLOOR IN TIMBER AND SKYLIGHTS."),
        city(lang, "past", "Lisboa", "Lisbon", "Portugal", "Portugal", "2023", A("05"), "#6f6a61",
          "LOJA CONCRETO — UM ESPAÇO COMERCIAL CRU, REDUZIDO AO ESSENCIAL.",
          "CONCRETE STORE — A RAW RETAIL SPACE PARED BACK TO THE ESSENTIALS."),
        city(lang, "past", "Évora", "Évora", "Portugal", "Portugal", "2024", A("06"), "#aeb6b3",
          "FACHADA SUL — UMA CASA DE PEDRA QUE SE DEFENDE DO CALOR E ABRAÇA A SOMBRA.",
          "SOUTH FACADE — A STONE HOUSE THAT FENDS OFF THE HEAT AND EMBRACES SHADE."),
        city(lang, "future", "Marvila", "Marvila", "Portugal", "Portugal", "2025", A("09"), "#4f4b44",
          "ARMAZÉM — REUSO DE UM EDIFÍCIO INDUSTRIAL EM ATELIÊS E HABITAÇÃO.",
          "THE WAREHOUSE — REUSE OF AN INDUSTRIAL BUILDING INTO STUDIOS AND HOMES."),
        city(lang, "future", "Sintra", "Sintra", "Portugal", "Portugal", "2026", A("10"), "#7f8a6f",
          "PÁTIO VERDE — UM PROJETO DE PAISAGEM ENTRE A SERRA E A CASA.",
          "GREEN COURT — A LANDSCAPE PROJECT BETWEEN THE HILLS AND THE HOUSE."),
      ],
    },

    process: {
      title: p(lang, "Como Trabalhamos", "How We Work"),
      desc: p(
        lang,
        "Do primeiro café ao último detalhe de obra — um método claro, sem surpresas.",
        "From the first coffee to the last site detail — a clear method, no surprises.",
      ),
      steps:
        lang === "pt"
          ? [
              { no: "01", title: "Briefing & Lugar", desc: "Ouvimos o programa, visitamos o lugar e estudamos a luz, o clima e as vistas antes de desenhar uma linha." },
              { no: "02", title: "Conceito", desc: "Apresentamos uma ideia forte e clara — plantas, cortes e referências de materiais para decidirmos juntos." },
              { no: "03", title: "Projeto", desc: "Desenvolvemos o projeto executivo e a coordenação com engenharias, até ao detalhe construtivo." },
              { no: "04", title: "Obra", desc: "Acompanhamos a obra de perto, semana a semana, para que o construído seja fiel ao desenhado." },
            ]
          : [
              { no: "01", title: "Brief & Site", desc: "We listen to the program, visit the site and study light, climate and views before drawing a single line." },
              { no: "02", title: "Concept", desc: "We present one strong, clear idea — plans, sections and material references to decide together." },
              { no: "03", title: "Design", desc: "We develop the technical design and engineering coordination, down to the construction detail." },
              { no: "04", title: "Construction", desc: "We follow the build closely, week by week, so what's built stays true to what was drawn." },
            ],
    },

    booking: {
      eyebrow: p(lang, "Aceitando projetos — 2026", "Taking on projects — 2026"),
      title: lang === "pt" ? ["Vamos desenhar", "o seu espaço"] : ["Let's design", "your space"],
      cta: p(lang, "Iniciar um projeto", "Start a project"),
      marquee: p(lang, "ONDE O ESPAÇO ENCONTRA A LUZ", "WHERE SPACE MEETS LIGHT"),
    },

    footer: {
      policies: [
        p(lang, "Estúdio", "Studio"),
        p(lang, "Imprensa", "Press"),
      ],
      rights: p(lang, "Todos os direitos reservados", "All rights reserved"),
      credit: p(lang, "Criado por", "Created by"),
    },
  };
}
