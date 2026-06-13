// Preset: Pulse — a DJ / electronic music artist. Dark, electric, club-poster
// energy with a tall condensed display face. Demonstrates the template fully
// inverted to a dark base. Images live under /public/fotos/musica.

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

// A handful of real DJ/club photos (Pexels), reused across every slot.
const POOL = [1, 2, 3, 4, 5, 6].map((n) => `/fotos/musica/0${n}.jpg`);
const M = (n: string) => pooled(POOL, n);

export const meta: PresetMeta = {
  title: "Pulse — DJ & Producer",
  description:
    "Pulse is a São Paulo-based DJ and producer playing house, techno and everything in between — clubs, festivals and late-night B2Bs. Where sound moves you.",
};

export const theme: Theme = {
  base: "#0c0a12",
  ink: "#f3f0fa",
  muted: "#8b85a0",
  line: "#272235",
  accent: "#ff2d6f", // hot pink
  accent2: "#19e3ff", // cyan (upcoming)
  feature: "#07060c",
  featureInk: "#f3f0fa",
  fontSans: "var(--font-manrope)",
  fontDisplay: "var(--font-bebas)",
  underline: "bar",
};

export const brand: BrandFacts = {
  name: "PULSE",
  instagram: "@pulse.dj",
  instagramUrl: "https://instagram.com/",
  whatsapp: "Booking · SoundCloud",
  whatsappUrl: "https://soundcloud.com/",
  email: "booking@pulse.fm",
};

const heroSlideMeta = [
  { name: "STROBE", tone: "#2a1430", img: M("01") },
  { name: "BASS", tone: "#3a0f2a", img: M("02") },
  { name: "SMOKE", tone: "#181426", img: M("03") },
  { name: "NEON", tone: "#0f2a3a", img: M("04") },
  { name: "CROWD", tone: "#2a1020", img: M("05") },
  { name: "PEAK", tone: "#3a1a10", img: M("06") },
];

const bookingSlideMeta = [
  { name: "DROP", tone: "#3a0f2a", img: M("07") },
  { name: "GROOVE", tone: "#181426", img: M("08") },
  { name: "ACID", tone: "#0f2a3a", img: M("09") },
  { name: "RAVE", tone: "#2a1430", img: M("10") },
  { name: "DUB", tone: "#10202a", img: M("11") },
  { name: "FADE", tone: "#2a1020", img: M("12") },
];

const studioImages = {
  portrait: M("artist-01"),
  portraitTone: "#2a1430",
  altPortraits: [
    { tone: "#07060c", img: M("artist-02") },
    { tone: "#3a0f2a", img: M("artist-03") },
    { tone: "#0f2a3a", img: M("artist-04") },
  ],
};

export function content(lang: Lang): Content {
  return {
    lang,
    langToggleLabel: lang === "pt" ? "EN" : "PT",

    brand: {
      ...brand,
      role: p(lang, "DJ & Produtor", "DJ & Producer"),
      location: p(lang, "São Paulo, Brasil", "São Paulo, Brazil"),
    },

    nav: [
      { label: p(lang, "Início", "Home"), href: "/" },
      { label: p(lang, "Bio", "Bio"), href: "/sobre" },
      { label: p(lang, "Sets", "Sets"), href: "/trabalhos" },
      { label: p(lang, "Contratar", "Booking"), href: "#booking" },
    ],

    hero: {
      intro: p(
        lang,
        "DJ e produtor de São Paulo. House, techno e tudo que cabe entre eles — clubes, festivais e B2Bs de madrugada.",
        "DJ and producer from São Paulo. House, techno and everything in between — clubs, festivals and late-night B2Bs.",
      ),
      top: lang === "pt" ? ["Onde", "o Som"] : ["Where", "Sound"],
      bottom: lang === "pt" ? ["Move", "o Corpo"] : ["Moves", "You"],
      scroll: p(lang, "Rolar", "Scroll"),
    },

    slideView: p(lang, "Ouvir", "Listen"),
    heroSlides: heroSlideMeta,
    bookingSlides: bookingSlideMeta,

    styles: {
      eyebrow: p(lang, "O Som", "The Sound"),
      items: [
        { no: "/01", title: "House", tag: p(lang, "Set", "Set"), href: "#work", tone: "#2a1430", img: M("01") },
        { no: "/02", title: "Techno", tag: p(lang, "Set", "Set"), href: "#work", tone: "#3a0f2a", img: M("02") },
        { no: "/03", title: "Afro House", tag: p(lang, "Set", "Set"), href: "#work", tone: "#3a1a10", img: M("06") },
        { no: "/04", title: "Disco", tag: p(lang, "Set", "Set"), href: "#work", tone: "#2a1020", img: M("05") },
        { no: "/05", title: "Melodic", tag: p(lang, "Set", "Set"), href: "#work", tone: "#0f2a3a", img: M("04") },
        { no: "/06", title: p(lang, "Ao Vivo", "Live"), tag: p(lang, "Clube", "Club"), href: "#lens", tone: "#181426", img: M("03") },
        { no: "/07", title: "Festival", tag: p(lang, "Palco", "Stage"), href: "#lens", tone: "#10202a", img: M("11") },
        { no: "/08", title: "B2B", tag: p(lang, "Cabine", "Booth"), href: "#lens", tone: "#3a0f2a", img: M("07") },
      ],
    },

    work: {
      pageTitle: p(lang, "Sets & Releases", "Sets & Releases"),
      title: p(lang, "Lançamentos", "Releases"),
      desc: p(
        lang,
        "EPs, singles e mixes gravados. Toque em qualquer um para abrir a capa em tamanho real — e cola o link do streaming aqui.",
        "EPs, singles and recorded mixes. Tap any to open the cover full size — drop your streaming link here.",
      ),
      seeAll: p(lang, "Ver tudo", "See all"),
      selected: [
        null,
        work(lang, "Midnight Drive", "Midnight Drive", "Single · 2024", "Single · 2024", "#2a1430", "#3a0f2a", M("01"), M("07")),
        work(lang, "Static", "Static", "EP · 2024", "EP · 2024", "#3a0f2a", "#181426", M("02"), M("08")),
        work(lang, "Afterglow", "Afterglow", "Single · 2023", "Single · 2023", "#0f2a3a", "#10202a", M("04"), M("09")),
        work(lang, "Pressure", "Pressure", "EP · 2023", "EP · 2023", "#3a1a10", "#2a1020", M("06"), M("10")),
        null,
        work(lang, "Live at Mirante", "Live at Mirante", "Mix · 2024", "Mix · 2024", "#181426", "#07060c", M("03"), M("01")),
        work(lang, "Lowlight", "Lowlight", "Single · 2022", "Single · 2022", "#2a1020", "#3a1a10", M("05"), M("06")),
        work(lang, "Vapor", "Vapor", "EP · 2022", "EP · 2022", "#10202a", "#0f2a3a", M("11"), M("04")),
        work(lang, "Echoes", "Echoes", "Mix · 2021", "Mix · 2021", "#3a0f2a", "#2a1430", M("12"), M("02")),
        null,
        null,
      ] as (ReturnType<typeof work> | null)[],
      all: [
        work(lang, "Midnight Drive", "Midnight Drive", "Single · 2024", "Single · 2024", "#2a1430", "#3a0f2a", M("01"), M("07")),
        work(lang, "Static", "Static", "EP · 2024", "EP · 2024", "#3a0f2a", "#181426", M("02"), M("08")),
        work(lang, "Afterglow", "Afterglow", "Single · 2023", "Single · 2023", "#0f2a3a", "#10202a", M("04"), M("09")),
        work(lang, "Pressure", "Pressure", "EP · 2023", "EP · 2023", "#3a1a10", "#2a1020", M("06"), M("10")),
        work(lang, "Live at Mirante", "Live at Mirante", "Mix · 2024", "Mix · 2024", "#181426", "#07060c", M("03"), M("01")),
        work(lang, "Lowlight", "Lowlight", "Single · 2022", "Single · 2022", "#2a1020", "#3a1a10", M("05"), M("06")),
        work(lang, "Vapor", "Vapor", "EP · 2022", "EP · 2022", "#10202a", "#0f2a3a", M("11"), M("04")),
        work(lang, "Echoes", "Echoes", "Mix · 2021", "Mix · 2021", "#3a0f2a", "#2a1430", M("12"), M("02")),
        work(lang, "Glass", "Glass", "Single · 2021", "Single · 2021", "#0f2a3a", "#181426", M("09"), M("03")),
        work(lang, "Night Shift", "Night Shift", "Mix · 2020", "Mix · 2020", "#2a1430", "#10202a", M("10"), M("05")),
      ],
    },

    lens: {
      eyebrow: p(lang, "Ao Vivo", "Live"),
      title: lang === "pt" ? ["Na", "Pista"] : ["On the", "Floor"],
      marquee: p(lang, "CLUBE — FESTIVAL — B2B — AFTER", "CLUB — FESTIVAL — B2B — AFTER"),
      categories: [
        p(lang, "Clube", "Club"),
        p(lang, "Festival", "Festival"),
        p(lang, "B2B", "B2B"),
      ],
      photos: [
        photo(lang, "Peak Time", "Peak Time", "São Paulo", "São Paulo", p(lang, "Clube", "Club"), "#2a1430", M("l1")),
        photo(lang, "Mainstage", "Mainstage", "Lisboa", "Lisbon", p(lang, "Festival", "Festival"), "#3a0f2a", M("l2")),
        photo(lang, "Booth", "Booth", "Berlim", "Berlin", p(lang, "B2B", "B2B"), "#0f2a3a", M("l3")),
        photo(lang, "Sunrise Set", "Sunrise Set", "Tulum", "Tulum", p(lang, "Festival", "Festival"), "#3a1a10", M("l4")),
        photo(lang, "Fog & Lasers", "Fog & Lasers", "São Paulo", "São Paulo", p(lang, "Clube", "Club"), "#181426", M("l5")),
        photo(lang, "Hands Up", "Hands Up", "Amsterdã", "Amsterdam", p(lang, "Festival", "Festival"), "#2a1020", M("l6")),
        photo(lang, "Back to Back", "Back to Back", "Londres", "London", p(lang, "B2B", "B2B"), "#10202a", M("l7")),
        photo(lang, "Closing", "Closing", "Rio", "Rio", p(lang, "Clube", "Club"), "#3a0f2a", M("l8")),
      ],
    },

    studio: {
      pageTitle: p(lang, "Bio", "Bio"),
      title: p(lang, "Quem está na cabine", "Who's in the booth"),
      cta: p(lang, "Ler a bio completa", "Read the full bio"),
      images: studioImages,
      summary:
        lang === "pt"
          ? [
              "PULSE TOCA HÁ DEZ ANOS — DO PORÃO DE UM CLUBE EM SÃO PAULO AOS GRANDES PALCOS. SETS QUE COMEÇAM HIPNÓTICOS E TERMINAM EM EUFORIA. HOUSE, TECHNO E TUDO QUE FAZ A PISTA NÃO PARAR.",
            ]
          : [
              "PULSE HAS BEEN PLAYING FOR TEN YEARS — FROM A BASEMENT CLUB IN SÃO PAULO TO MAIN STAGES. SETS THAT START HYPNOTIC AND END IN EUPHORIA. HOUSE, TECHNO AND EVERYTHING THAT KEEPS A FLOOR MOVING.",
            ],
      paragraphs:
        lang === "pt"
          ? [
              "COMEÇOU EM 2014, MIXANDO DISCOS EMPRESTADOS NUMA FESTA DE GARAGEM. HOJE PULSE É RESIDENTE EM DUAS CASAS E RODA O MUNDO COM SETS QUE ATRAVESSAM HOUSE, TECHNO E AFRO.",
              "A MARCA É A ENERGIA: TRANSIÇÕES LONGAS, GRAVE QUE SE SENTE NO PEITO E UMA LEITURA OBSESSIVA DA PISTA. NUNCA O MESMO SET DUAS VEZES.",
              "ALÉM DE TOCAR, PRODUZ — JÁ LANÇOU EPS E SINGLES EM SELOS INDEPENDENTES E REMIXOU ARTISTAS QUE ADMIRA.",
              "PARA CONTRATAR PARA O SEU CLUBE, FESTIVAL OU EVENTO PRIVADO, MANDE UMA MENSAGEM. RESPONDEMOS RÁPIDO.",
            ]
          : [
              "IT STARTED IN 2014, MIXING BORROWED RECORDS AT A GARAGE PARTY. TODAY PULSE IS A RESIDENT AT TWO VENUES AND TOURS THE WORLD WITH SETS THAT CROSS HOUSE, TECHNO AND AFRO.",
              "THE SIGNATURE IS ENERGY: LONG TRANSITIONS, BASS YOU FEEL IN YOUR CHEST AND AN OBSESSIVE READ OF THE ROOM. NEVER THE SAME SET TWICE.",
              "BEYOND PLAYING, PULSE PRODUCES — RELEASING EPS AND SINGLES ON INDEPENDENT LABELS AND REMIXING ADMIRED ARTISTS.",
              "TO BOOK FOR YOUR CLUB, FESTIVAL OR PRIVATE EVENT, SEND A MESSAGE. WE REPLY FAST.",
            ],
    },

    travels: {
      eyebrow: p(lang, "Tour", "Tour"),
      title: lang === "pt" ? ["Onde já toquei", "e o que vem a seguir"] : ["Where I've played", "and what's next"],
      intro: p(
        lang,
        "As cidades que ficaram acordadas comigo — e as próximas datas confirmadas na agenda.",
        "The cities that stayed up with me — and the next confirmed dates on the calendar.",
      ),
      filters: {
        all: p(lang, "Tudo", "All"),
        past: p(lang, "Já toquei", "Played"),
        future: p(lang, "Próximas", "Upcoming"),
      },
      pastTag: p(lang, "Toquei", "Played"),
      futureTag: p(lang, "Em breve", "Upcoming"),
      cities: [
        city(lang, "past", "São Paulo", "São Paulo", "Brasil", "Brazil", "2024", M("l1"), "#2a1430",
          "RESIDÊNCIA NA CASA QUE ME VIU CRESCER. NOITE QUE NÃO ACABA.",
          "RESIDENCY AT THE VENUE THAT RAISED ME. A NIGHT THAT NEVER ENDS."),
        city(lang, "past", "Berlim", "Berlin", "Alemanha", "Germany", "2024", M("l3"), "#0f2a3a",
          "PORÃO, CONCRETO E TECHNO ATÉ O SOL NASCER. ESCOLA.",
          "BASEMENT, CONCRETE AND TECHNO UNTIL SUNRISE. A MASTERCLASS."),
        city(lang, "past", "Tulum", "Tulum", "México", "Mexico", "2023", M("l4"), "#3a1a10",
          "SET DE NASCER DO SOL NA SELVA. UM DOS MEUS FAVORITOS.",
          "A SUNRISE SET IN THE JUNGLE. ONE OF MY FAVOURITES."),
        city(lang, "past", "Lisboa", "Lisbon", "Portugal", "Portugal", "2023", M("l2"), "#3a0f2a",
          "PALCO PRINCIPAL, MULTIDÃO CANTANDO. ARREPIO.",
          "MAIN STAGE, A CROWD SINGING ALONG. CHILLS."),
        city(lang, "future", "Amsterdã", "Amsterdam", "Holanda", "Netherlands", "2025", M("l6"), "#2a1020",
          "DATA CONFIRMADA NA SEMANA MAIS ELÉTRICA DO ANO.",
          "CONFIRMED DURING THE MOST ELECTRIC WEEK OF THE YEAR."),
        city(lang, "future", "Londres", "London", "Reino Unido", "United Kingdom", "2025", M("l7"), "#10202a",
          "PRIMEIRO B2B NA CIDADE QUE INVENTOU METADE DESSE SOM.",
          "FIRST B2B IN THE CITY THAT INVENTED HALF OF THIS SOUND."),
      ],
    },

    process: {
      title: p(lang, "Como Contratar", "How to Book"),
      desc: p(
        lang,
        "Do primeiro contato à cabine — direto, rápido e sem mistério.",
        "From first contact to the booth — direct, fast and no mystery.",
      ),
      steps:
        lang === "pt"
          ? [
              { no: "01", title: "Mensagem", desc: "Manda data, cidade, tipo de evento e horário do set. Quanto mais detalhe, mais rápido respondo." },
              { no: "02", title: "Proposta", desc: "Envio cachê, rider técnico e disponibilidade. Fechamos os termos por escrito." },
              { no: "03", title: "Preparo", desc: "Alinho com a produção: estrutura, som, horário. Preparo um set pensado pra essa pista." },
              { no: "04", title: "A Noite", desc: "Chego cedo, testo tudo e entrego do aquecimento ao pico. O resto é com vocês." },
            ]
          : [
              { no: "01", title: "Message", desc: "Send the date, city, event type and set time. The more detail, the faster I reply." },
              { no: "02", title: "Offer", desc: "I send the fee, technical rider and availability. We lock the terms in writing." },
              { no: "03", title: "Prep", desc: "I align with production: rig, sound, timing. I build a set made for that floor." },
              { no: "04", title: "The Night", desc: "I arrive early, soundcheck everything and deliver from warm-up to peak. The rest is on you." },
            ],
    },

    booking: {
      eyebrow: p(lang, "Agenda 2025 — aberta", "2025 calendar — open"),
      title: lang === "pt" ? ["Bota o PULSE", "no line-up"] : ["Put PULSE", "on the line-up"],
      cta: p(lang, "Contratar agora", "Book now"),
      marquee: p(lang, "ONDE O SOM MOVE O CORPO", "WHERE SOUND MOVES YOU"),
    },

    footer: {
      policies: [
        p(lang, "Rider Técnico", "Tech Rider"),
        p(lang, "Imprensa", "Press"),
      ],
      rights: p(lang, "Todos os direitos reservados", "All rights reserved"),
      credit: p(lang, "Criado por", "Created by"),
    },
  };
}
