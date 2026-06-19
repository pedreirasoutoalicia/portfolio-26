export type Lang = "es" | "en";

type Experience = {
  period: string;
  role: string;
  company: string;
  desc: string;
  clients?: string;
};

type Skill = {
  idx: string;
  name: string;
  desc: string;
  progress?: boolean;
  progressLabel?: string;
};

type Obsession = {
  icon: string;
  title: string;
  text: string;
};

type Content = {
  eyebrow: string;
  headline: { before: string; em: string; after: string };
  heroSub: string;
  meta: { num: string; lab: string }[];
  about: {
    title: string;
    caption: string;
    paragraphs: string[];
    tags: string[];
  };
  experience: { title: string; clientsLabel: string; items: Experience[] };
  skills: { title: string; items: Skill[] };
  obsessions: { title: string; items: Obsession[] };
  footer: { cta: string; note: string };
  sections: { about: string; experience: string; skills: string; obsessions: string };
};

export const content: Record<Lang, Content> = {
  es: {
    eyebrow: "Digital Product Designer · A Coruña",
    headline: {
      before: "Diseño productos digitales con ",
      em: "calma",
      after: ", criterio y un punto de creatividad.",
    },
    heroSub:
      "Más de 13 años dando forma a productos e identidades visuales para marcas como Inditex, Edebé o Everis, combinando diseño centrado en el usuario con dirección de arte.",
    meta: [
      { num: "13+", lab: "años de experiencia" },
      { num: "10+", lab: "marcas y clientes" },
      { num: "A Coruña", lab: "Galicia, España" },
    ],
    about: {
      title: "Quién soy",
      caption: "Alicia Pedreira Souto — A Coruña",
      paragraphs: [
        "Soy Alicia, Digital Product Designer con base en A Coruña. Llevo más de una década construyendo puentes entre el diseño visual y la experiencia de producto, trabajando tanto dentro de equipos grandes —como en Inditex— como de forma independiente para clientes de sectores muy distintos.",
        "Me mueve la idea de que el buen diseño es, sobre todo, claridad: entender a quién sirve, simplificar lo necesario y cuidar cada detalle. Actualmente exploro cómo la IA puede integrarse en procesos de prototipado sin perder ese cuidado artesanal.",
      ],
      tags: ["Product Design", "Dirección de Arte", "UX/UI"],
    },
    experience: {
      title: "Experiencia",
      clientsLabel: "Clientes: ",
      items: [
        {
          period: "Dic 2019 — Actualidad",
          role: "Digital Product Designer",
          company: "Inditex · A Coruña, Galicia",
          desc: "Diseño de producto digital dentro de uno de los grupos de distribución de moda más grandes del mundo, aportando una mirada centrada en el usuario a gran escala.",
        },
        {
          period: "Sept 2016 — Ene 2020",
          role: "Directora de Arte",
          company: "SocialCo",
          desc: "Dirección de arte para campañas y proyectos de impacto social, traduciendo causas complejas en comunicación visual clara y cercana.",
          clients:
            "Fundación Barrié, Ayuda en Acción, Cuerpo Europeo de Solidaridad, Fundación Mapfre, Plena Inclusión, Aspace, Federación Nacional Parkinson, Nuevos Caminos, Federación de Mujeres Progresistas, InspirAction",
        },
        {
          period: "Jul 2013 — Actualidad",
          role: "Digital Product Designer",
          company: "Autónoma (Gráfico Freelance) · A Coruña",
          desc: "Proyectos de diseño gráfico y de producto digital para clientes de sectores diversos, desde moda hasta educación o alimentación.",
          clients: "Inditex, Edebé, Pizza Móvil, Carmencita, Everis, Imatia",
        },
      ],
    },
    skills: {
      title: "Skills destacadas",
      items: [
        {
          idx: "01",
          name: "UX / UI Design",
          desc: "Diseño de interfaces e interacción centrado en personas, de la idea al prototipo.",
        },
        {
          idx: "02",
          name: "Dirección de Arte",
          desc: "Construcción de identidad visual coherente para marcas y campañas.",
        },
        {
          idx: "03",
          name: "Branding",
          desc: "Sistemas de marca que se sostienen entre soportes digitales y físicos.",
        },
        {
          idx: "04",
          name: "AI Prototyping",
          desc: "Explorando flujos de prototipado asistido por IA para acelerar la fase de ideación.",
          progress: true,
          progressLabel: "En progreso",
        },
      ],
    },
    obsessions: {
      title: "Obsesiones",
      items: [
        {
          icon: "🕺",
          title: "Bailar swing",
          text: "Ritmo, improvisación y conexión: lo que también busco en el buen diseño.",
        },
        {
          icon: "🐾",
          title: "Pasear con Bico",
          text: "Mi perro y yo, recorriendo A Coruña a cualquier hora del día.",
        },
        {
          icon: "🍰",
          title: "Cocinar dulces",
          text: "Precisión, paciencia y un resultado que se disfruta con los cinco sentidos.",
        },
      ],
    },
    footer: {
      cta: "¿Hablamos de tu próximo proyecto?",
      note: "© 2026 Alicia Pedreira Souto — Diseñado con calma en A Coruña",
    },
    sections: {
      about: "Quién soy",
      experience: "Experiencia",
      skills: "Skills destacadas",
      obsessions: "Obsesiones",
    },
  },
  en: {
    eyebrow: "Digital Product Designer · A Coruña",
    headline: {
      before: "I design digital products with ",
      em: "calm",
      after: ", craft and a touch of creativity.",
    },
    heroSub:
      "13+ years shaping products and visual identities for brands like Inditex, Edebé and Everis, blending user-centered design with art direction.",
    meta: [
      { num: "13+", lab: "years of experience" },
      { num: "10+", lab: "brands & clients" },
      { num: "A Coruña", lab: "Galicia, Spain" },
    ],
    about: {
      title: "About me",
      caption: "Alicia Pedreira Souto — A Coruña",
      paragraphs: [
        "I'm Alicia, a Digital Product Designer based in A Coruña. For over a decade I've been bridging visual design and product experience, working both inside large teams —like Inditex— and independently for clients across very different industries.",
        "I believe good design is, above all, clarity: understanding who it serves, simplifying what's needed, and caring about every detail. I'm currently exploring how AI can fit into prototyping workflows without losing that handcrafted attention.",
      ],
      tags: ["Product Design", "Art Direction", "UX/UI"],
    },
    experience: {
      title: "Experience",
      clientsLabel: "Clients: ",
      items: [
        {
          period: "Dec 2019 — Present",
          role: "Digital Product Designer",
          company: "Inditex · A Coruña, Galicia",
          desc: "Digital product design within one of the world's largest fashion retail groups, bringing a user-centered approach at scale.",
        },
        {
          period: "Sept 2016 — Jan 2020",
          role: "Art Director",
          company: "SocialCo",
          desc: "Art direction for social-impact campaigns and projects, translating complex causes into clear, approachable visual communication.",
          clients:
            "Fundación Barrié, Ayuda en Acción, European Solidarity Corps, Fundación Mapfre, Plena Inclusión, Aspace, Federación Nacional Parkinson, Nuevos Caminos, Federación de Mujeres Progresistas, InspirAction",
        },
        {
          period: "Jul 2013 — Present",
          role: "Digital Product Designer",
          company: "Freelance Designer · A Coruña",
          desc: "Graphic and digital product design projects for clients across diverse industries, from fashion to education and food.",
          clients: "Inditex, Edebé, Pizza Móvil, Carmencita, Everis, Imatia",
        },
      ],
    },
    skills: {
      title: "Featured skills",
      items: [
        {
          idx: "01",
          name: "UX / UI Design",
          desc: "People-centered interface and interaction design, from idea to prototype.",
        },
        {
          idx: "02",
          name: "Art Direction",
          desc: "Building coherent visual identity for brands and campaigns.",
        },
        {
          idx: "03",
          name: "Branding",
          desc: "Brand systems that hold up across digital and physical touchpoints.",
        },
        {
          idx: "04",
          name: "AI Prototyping",
          desc: "Exploring AI-assisted prototyping workflows to speed up the ideation phase.",
          progress: true,
          progressLabel: "In progress",
        },
      ],
    },
    obsessions: {
      title: "Obsessions",
      items: [
        {
          icon: "🕺",
          title: "Swing dancing",
          text: "Rhythm, improvisation and connection — the same things I look for in good design.",
        },
        {
          icon: "🐾",
          title: "Walks with Bico",
          text: "My dog and me, wandering around A Coruña at any time of day.",
        },
        {
          icon: "🍰",
          title: "Baking sweets",
          text: "Precision, patience, and a result you enjoy with all five senses.",
        },
      ],
    },
    footer: {
      cta: "Let's talk about your next project?",
      note: "© 2026 Alicia Pedreira Souto — Designed calmly in A Coruña",
    },
    sections: {
      about: "About me",
      experience: "Experience",
      skills: "Featured skills",
      obsessions: "Obsessions",
    },
  },
};
