// Preset: Fogo — a fire-kitchen chef / restaurant. Warm dark espresso base, ember
// accent and an elegant serif display. Demonstrates a moody hospitality skin.
// Images live under /public/fotos/restaurante.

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

// A handful of real fire-kitchen / food photos (Pexels), reused across slots.
const POOL = [1, 2, 3, 4, 5, 6].map((n) => `/fotos/restaurante/0${n}.jpg`);
const R = (n: string) => pooled(POOL, n);

export const meta: PresetMeta = {
  title: "Fogo — Fire Kitchen & Restaurant",
  description:
    "Fogo is a fire-kitchen restaurant in Porto — live flame, seasonal produce and a short, changing menu. Where fire becomes flavor.",
};

export const theme: Theme = {
  base: "#15100c",
  ink: "#f6ede1",
  muted: "#a08d77",
  line: "#2e2418",
  accent: "#d9542b", // ember
  accent2: "#e0a83e", // amber (upcoming)
  feature: "#0d0907",
  featureInk: "#f6ede1",
  fontSans: "var(--font-manrope)",
  fontDisplay: "var(--font-fraunces)",
  underline: "line",
};

export const brand: BrandFacts = {
  name: "FOGO",
  instagram: "@fogo.kitchen",
  instagramUrl: "https://instagram.com/",
  whatsapp: "Reservas · Porto",
  whatsappUrl: "https://maps.google.com/?q=Porto",
  email: "reservas@fogo.pt",
};

const heroSlideMeta = [
  { name: "BRASA", tone: "#3a1409", img: R("01") },
  { name: "FUMO", tone: "#2a1c12", img: R("02") },
  { name: "FERRO", tone: "#1c140d", img: R("03") },
  { name: "CITRINO", tone: "#5a3a12", img: R("04") },
  { name: "VINHO", tone: "#3a1018", img: R("05") },
  { name: "ERVA", tone: "#2a2a14", img: R("06") },
];

const bookingSlideMeta = [
  { name: "GRELHA", tone: "#3a1409", img: R("07") },
  { name: "MASSA", tone: "#5a3a12", img: R("08") },
  { name: "MAR", tone: "#12303a", img: R("09") },
  { name: "DOCE", tone: "#3a2410", img: R("10") },
  { name: "ADEGA", tone: "#3a1018", img: R("11") },
  { name: "PÃO", tone: "#2a1c12", img: R("12") },
];

const studioImages = {
  portrait: R("chef-01"),
  portraitTone: "#3a1409",
  altPortraits: [
    { tone: "#0d0907", img: R("chef-02") },
    { tone: "#2a1c12", img: R("chef-03") },
    { tone: "#5a3a12", img: R("chef-04") },
  ],
};

export function content(lang: Lang): Content {
  return {
    lang,
    langToggleLabel: lang === "pt" ? "EN" : "PT",

    brand: {
      ...brand,
      role: p(lang, "Cozinha de Fogo", "Fire Kitchen"),
      location: p(lang, "Porto, Portugal", "Porto, Portugal"),
    },

    nav: [
      { label: p(lang, "Início", "Home"), href: "/" },
      { label: p(lang, "A Casa", "The House"), href: "/sobre" },
      { label: p(lang, "Menu", "Menu"), href: "/trabalhos" },
      { label: p(lang, "Reservar", "Reserve"), href: "#booking" },
    ],

    hero: {
      intro: p(
        lang,
        "Restaurante de cozinha de fogo no Porto. Chama viva, produto da época e um menu curto que muda com o que o mercado oferece.",
        "A fire-kitchen restaurant in Porto. Live flame, seasonal produce and a short menu that changes with the market.",
      ),
      top: lang === "pt" ? ["Onde", "o Fogo"] : ["Where", "Fire"],
      bottom: lang === "pt" ? ["Vira", "Sabor"] : ["Becomes", "Flavor"],
      scroll: p(lang, "Rolar", "Scroll"),
    },

    slideView: p(lang, "Ver", "View"),
    heroSlides: heroSlideMeta,
    bookingSlides: bookingSlideMeta,

    styles: {
      eyebrow: p(lang, "Como se come aqui", "How we serve"),
      items: [
        { no: "/01", title: p(lang, "Menu Degustação", "Tasting Menu"), tag: p(lang, "Mesa", "Table"), href: "#work", tone: "#3a1409", img: R("01") },
        { no: "/02", title: p(lang, "À La Carte", "À La Carte"), tag: p(lang, "Mesa", "Table"), href: "#work", tone: "#5a3a12", img: R("04") },
        { no: "/03", title: p(lang, "Balcão do Fogo", "Fire Counter"), tag: p(lang, "Balcão", "Counter"), href: "#work", tone: "#2a1c12", img: R("02") },
        { no: "/04", title: p(lang, "Harmonização", "Wine Pairing"), tag: p(lang, "Adega", "Cellar"), href: "#work", tone: "#3a1018", img: R("05") },
        { no: "/05", title: p(lang, "Eventos Privados", "Private Events"), tag: p(lang, "Sala", "Room"), href: "#work", tone: "#1c140d", img: R("03") },
        { no: "/06", title: p(lang, "A Sala", "The Room"), tag: p(lang, "Espaço", "Space"), href: "#lens", tone: "#2a2a14", img: R("06") },
        { no: "/07", title: p(lang, "A Cozinha", "The Kitchen"), tag: p(lang, "Espaço", "Space"), href: "#lens", tone: "#3a1409", img: R("07") },
        { no: "/08", title: p(lang, "A Adega", "The Cellar"), tag: p(lang, "Espaço", "Space"), href: "#lens", tone: "#3a1018", img: R("11") },
      ],
    },

    work: {
      pageTitle: p(lang, "Menu", "Menu"),
      title: p(lang, "Do Nosso Menu", "From Our Menu"),
      desc: p(
        lang,
        "Pratos que passam pela brasa antes de chegar à mesa. O menu muda toda semana — isto é uma amostra. Toque para ver de perto.",
        "Dishes that meet the embers before the table. The menu changes weekly — this is a taste. Tap to look closer.",
      ),
      seeAll: p(lang, "Ver o menu completo", "See the full menu"),
      selected: [
        null,
        work(lang, "Polvo na Brasa", "Charred Octopus", "Mar · entrada", "Sea · starter", "#12303a", "#3a1409", R("09"), R("01")),
        work(lang, "Costela 12h", "12h Short Rib", "Fogo · principal", "Fire · main", "#3a1409", "#1c140d", R("01"), R("03")),
        work(lang, "Legumes da Horta", "Garden Vegetables", "Horta · entrada", "Garden · starter", "#2a2a14", "#5a3a12", R("06"), R("04")),
        work(lang, "Pão & Manteiga Defumada", "Bread & Smoked Butter", "Padaria · para começar", "Bakery · to start", "#2a1c12", "#3a2410", R("12"), R("08")),
        null,
        work(lang, "Massa de Ferro", "Iron-Pan Pasta", "Massa · principal", "Pasta · main", "#5a3a12", "#3a1409", R("08"), R("02")),
        work(lang, "Robalo Inteiro", "Whole Sea Bass", "Mar · principal", "Sea · main", "#12303a", "#2a1c12", R("09"), R("07")),
        work(lang, "Tarte de Citrinos", "Citrus Tart", "Doce · sobremesa", "Sweet · dessert", "#3a2410", "#e0a83e", R("10"), R("04")),
        work(lang, "Vinho da Casa", "House Wine", "Adega · harmonização", "Cellar · pairing", "#3a1018", "#5a3a12", R("11"), R("05")),
        null,
        null,
      ] as (ReturnType<typeof work> | null)[],
      all: [
        work(lang, "Polvo na Brasa", "Charred Octopus", "Mar · entrada", "Sea · starter", "#12303a", "#3a1409", R("09"), R("01")),
        work(lang, "Costela 12h", "12h Short Rib", "Fogo · principal", "Fire · main", "#3a1409", "#1c140d", R("01"), R("03")),
        work(lang, "Legumes da Horta", "Garden Vegetables", "Horta · entrada", "Garden · starter", "#2a2a14", "#5a3a12", R("06"), R("04")),
        work(lang, "Pão & Manteiga Defumada", "Bread & Smoked Butter", "Padaria · para começar", "Bakery · to start", "#2a1c12", "#3a2410", R("12"), R("08")),
        work(lang, "Massa de Ferro", "Iron-Pan Pasta", "Massa · principal", "Pasta · main", "#5a3a12", "#3a1409", R("08"), R("02")),
        work(lang, "Robalo Inteiro", "Whole Sea Bass", "Mar · principal", "Sea · main", "#12303a", "#2a1c12", R("09"), R("07")),
        work(lang, "Tarte de Citrinos", "Citrus Tart", "Doce · sobremesa", "Sweet · dessert", "#3a2410", "#e0a83e", R("10"), R("04")),
        work(lang, "Vinho da Casa", "House Wine", "Adega · harmonização", "Cellar · pairing", "#3a1018", "#5a3a12", R("11"), R("05")),
        work(lang, "Cogumelos na Chapa", "Grilled Mushrooms", "Horta · entrada", "Garden · starter", "#2a2a14", "#3a1409", R("06"), R("02")),
        work(lang, "Sorbet de Vinho", "Wine Sorbet", "Doce · sobremesa", "Sweet · dessert", "#3a1018", "#e0a83e", R("05"), R("10")),
      ],
    },

    lens: {
      eyebrow: p(lang, "A Casa", "The Room"),
      title: lang === "pt" ? ["À Volta", "do Fogo"] : ["Around", "the Fire"],
      marquee: p(lang, "BRASA — SALA — ADEGA — MERCADO", "EMBERS — ROOM — CELLAR — MARKET"),
      categories: [
        p(lang, "Cozinha", "Kitchen"),
        p(lang, "Sala", "Room"),
        p(lang, "Adega", "Cellar"),
      ],
      photos: [
        photo(lang, "A Grelha", "The Grill", "Porto", "Porto", p(lang, "Cozinha", "Kitchen"), "#3a1409", R("k1")),
        photo(lang, "Mesa Posta", "Set Table", "Porto", "Porto", p(lang, "Sala", "Room"), "#2a1c12", R("k2")),
        photo(lang, "Brasa Viva", "Live Embers", "Porto", "Porto", p(lang, "Cozinha", "Kitchen"), "#5a3a12", R("k3")),
        photo(lang, "Garrafeira", "Wine Wall", "Porto", "Porto", p(lang, "Adega", "Cellar"), "#3a1018", R("k4")),
        photo(lang, "Luz de Vela", "Candlelight", "Porto", "Porto", p(lang, "Sala", "Room"), "#3a2410", R("k5")),
        photo(lang, "Mise en Place", "Mise en Place", "Porto", "Porto", p(lang, "Cozinha", "Kitchen"), "#2a2a14", R("k6")),
        photo(lang, "Balcão", "The Counter", "Porto", "Porto", p(lang, "Sala", "Room"), "#1c140d", R("k7")),
        photo(lang, "Decanter", "Decanter", "Porto", "Porto", p(lang, "Adega", "Cellar"), "#3a1409", R("k8")),
      ],
    },

    studio: {
      pageTitle: p(lang, "A Casa", "The House"),
      title: p(lang, "Sobre a Casa", "About the House"),
      cta: p(lang, "Conhecer a casa", "Meet the house"),
      images: studioImages,
      summary:
        lang === "pt"
          ? [
              "FOGO É UMA COZINHA DE CHAMA VIVA NO CORAÇÃO DO PORTO. TUDO PASSA PELA BRASA. O MENU É CURTO, MUDA COM A ÉPOCA E É ESCRITO TODA SEMANA A PARTIR DO QUE O MERCADO E A HORTA OFERECEM.",
            ]
          : [
              "FOGO IS A LIVE-FLAME KITCHEN IN THE HEART OF PORTO. EVERYTHING MEETS THE EMBERS. THE MENU IS SHORT, CHANGES WITH THE SEASON AND IS WRITTEN EACH WEEK FROM WHAT THE MARKET AND GARDEN OFFER.",
            ],
      paragraphs:
        lang === "pt"
          ? [
              "ABRIMOS EM 2019 COM UMA SÓ IDEIA: COZINHAR COM FOGO, COMO SE FAZIA ANTES DE TUDO. UMA GRELHA, BRASA DE LENHA E PRODUTO QUE NÃO PRECISA DE MUITO.",
              "O MENU É CURTO DE PROPÓSITO. ESCREVEMOS À MÃO TODA SEMANA, A PARTIR DO QUE CHEGA DO MERCADO, DO MAR E DA NOSSA HORTA.",
              "A SALA É PEQUENA E QUENTE, COM O BALCÃO VIRADO PARA O FOGO. QUEREMOS QUE SE SINTA EM CASA DE ALGUÉM QUE COZINHA BEM.",
              "RESERVE A SUA MESA COM ANTECEDÊNCIA — TEMOS POUCOS LUGARES E QUASE SEMPRE LOTAMOS.",
            ]
          : [
              "WE OPENED IN 2019 WITH A SINGLE IDEA: TO COOK WITH FIRE, THE WAY IT WAS DONE BEFORE EVERYTHING ELSE. ONE GRILL, WOOD EMBERS AND PRODUCE THAT NEEDS LITTLE.",
              "THE MENU IS SHORT ON PURPOSE. WE WRITE IT BY HAND EVERY WEEK, FROM WHAT ARRIVES FROM THE MARKET, THE SEA AND OUR GARDEN.",
              "THE ROOM IS SMALL AND WARM, WITH THE COUNTER FACING THE FIRE. WE WANT YOU TO FEEL LIKE A GUEST IN THE HOME OF SOMEONE WHO COOKS WELL.",
              "BOOK YOUR TABLE AHEAD — WE HAVE FEW SEATS AND ALMOST ALWAYS FILL UP.",
            ],
    },

    travels: {
      eyebrow: p(lang, "Da Terra à Mesa", "From Land to Table"),
      title: lang === "pt" ? ["De onde vem", "o que servimos"] : ["Where what we serve", "comes from"],
      intro: p(
        lang,
        "Os produtores e regiões que enchem a nossa despensa — e os novos parceiros que entram nesta estação.",
        "The producers and regions that fill our larder — and the new partners joining this season.",
      ),
      filters: {
        all: p(lang, "Tudo", "All"),
        past: p(lang, "Parceiros", "Partners"),
        future: p(lang, "Novidades", "New"),
      },
      pastTag: p(lang, "Parceiro", "Partner"),
      futureTag: p(lang, "Novo", "New"),
      cities: [
        city(lang, "past", "Matosinhos", "Matosinhos", "Peixe do dia", "Day's catch", "—", R("k1"), "#12303a",
          "A LOTA QUE NOS DÁ O PEIXE FRESCO TODAS AS MANHÃS, A POUCOS QUILÓMETROS DA SALA.",
          "THE FISH MARKET THAT GIVES US FRESH CATCH EVERY MORNING, A FEW KILOMETRES FROM THE ROOM."),
        city(lang, "past", "Douro", "Douro", "Vinho", "Wine", "—", R("k4"), "#3a1018",
          "PEQUENOS PRODUTORES DO DOURO QUE ENCHEM A NOSSA GARRAFEIRA.",
          "SMALL DOURO PRODUCERS THAT FILL OUR CELLAR."),
        city(lang, "past", "Trás-os-Montes", "Trás-os-Montes", "Carne", "Meat", "—", R("01"), "#3a1409",
          "CARNE DE PASTO LIVRE, CRIADA COM TEMPO E RESPEITO.",
          "FREE-RANGE MEAT, RAISED WITH TIME AND RESPECT."),
        city(lang, "past", "Horta da Casa", "House Garden", "Legumes & ervas", "Veg & herbs", "—", R("06"), "#2a2a14",
          "A NOSSA PRÓPRIA HORTA, A POUCOS PASSOS DA COZINHA.",
          "OUR OWN GARDEN, A FEW STEPS FROM THE KITCHEN."),
        city(lang, "future", "Aveiro", "Aveiro", "Sal & marisco", "Salt & shellfish", "—", R("09"), "#5a3a12",
          "NOVO PARCEIRO PARA SAL FLOR E MARISCO DA RIA NESTA ESTAÇÃO.",
          "A NEW PARTNER FOR FLEUR DE SEL AND LAGOON SHELLFISH THIS SEASON."),
        city(lang, "future", "Serra da Estrela", "Serra da Estrela", "Queijo", "Cheese", "—", R("k5"), "#3a2410",
          "A CAMINHO: QUEIJO DE OVELHA CURADO EM ALTITUDE.",
          "ON THE WAY: SHEEP'S CHEESE CURED AT ALTITUDE."),
      ],
    },

    process: {
      title: p(lang, "A Experiência", "The Experience"),
      desc: p(
        lang,
        "Da reserva ao último doce — uma noite pensada do início ao fim.",
        "From the booking to the last sweet — an evening shaped from start to finish.",
      ),
      steps:
        lang === "pt"
          ? [
              { no: "01", title: "Reserva", desc: "Escolha a data e o número de pessoas. Confirmamos por mensagem e guardamos a sua mesa." },
              { no: "02", title: "Boas-vindas", desc: "À chegada, um pão quente e algo para beber enquanto acendemos o resto da noite." },
              { no: "03", title: "O Menu", desc: "Pratos saídos da brasa, ao ritmo certo. Conte-nos restrições — adaptamos com gosto." },
              { no: "04", title: "Sobremesa & Adega", desc: "Fechamos com um doce e, se quiser, um copo escolhido a dedo da nossa garrafeira." },
            ]
          : [
              { no: "01", title: "Reservation", desc: "Pick a date and party size. We confirm by message and hold your table." },
              { no: "02", title: "Welcome", desc: "On arrival, warm bread and something to drink while we light up the rest of the night." },
              { no: "03", title: "The Menu", desc: "Dishes straight off the embers, at the right pace. Tell us about restrictions — we adapt gladly." },
              { no: "04", title: "Dessert & Cellar", desc: "We close with something sweet and, if you like, a glass hand-picked from our cellar." },
            ],
    },

    booking: {
      eyebrow: p(lang, "Reservas abertas — Porto", "Bookings open — Porto"),
      title: lang === "pt" ? ["Reserve a sua", "mesa ao fogo"] : ["Reserve your", "table by the fire"],
      cta: p(lang, "Reservar mesa", "Book a table"),
      marquee: p(lang, "ONDE O FOGO VIRA SABOR", "WHERE FIRE BECOMES FLAVOR"),
    },

    footer: {
      policies: [
        p(lang, "Reservas", "Reservations"),
        p(lang, "Alergénios", "Allergens"),
      ],
      rights: p(lang, "Todos os direitos reservados", "All rights reserved"),
      credit: p(lang, "Criado por", "Created by"),
    },
  };
}
