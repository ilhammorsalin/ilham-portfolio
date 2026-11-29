/**
 * Project data lives here, never hardcoded in components (DESIGN.md Section 12).
 * Live/GitHub URLs extracted from the resume PDF link annotations.
 */
export interface Project {
  number: string;
  title: string;
  category: string;
  featured: boolean;
  technologies: string[];
  description: string;
  image: string;
  liveUrl?: string;
  githubUrl?: string;
}

export const CONTACT = {
  name: "Ilham Morsalin",
  email: "ilhammorsalin@gmail.com",
  github: "https://github.com/ilhammorsalin",
  resume: "/resume.pdf",
} as const;

export const projects: Project[] = [
  {
    number: "01",
    title: "Ayoto",
    category: "Luxury Furniture — Real Client",
    featured: true,
    technologies: ["Next.js", "Tailwind CSS"],
    description:
      "Full front-end redesign for a high-end contemporary furniture company: 3D furniture, interactive sections, a full-width mega-menu, dynamic collection routes and product cards with hover image cycling and colour swatches. The redesign brought in 500 new recurring customers.",
    image: "/images/ayoto.jpg",
    liveUrl: "https://ayoto-furniture.vercel.app/",
    githubUrl: "https://github.com/ilhammorsalin/Ayoto",
  },
  {
    number: "02",
    title: "Ritorshi",
    category: "3D Artist Portfolio — Paid Client",
    featured: true,
    technologies: ["Next.js", "Tailwind CSS"],
    description:
      "A paid, space-themed portfolio designed and built for a 3D artist, tailored to his requirements to showcase his work. Visitors view 75% of the site on average.",
    image: "/images/ritorshi.jpg",
    liveUrl: "https://ritorshi-portfolio.vercel.app/",
    githubUrl: "https://github.com/ilhammorsalin/ritorshi-portfolio",
  },
  {
    number: "03",
    title: "Focus Ritual",
    category: "Focus Web App",
    featured: false,
    technologies: ["Next.js", "Tailwind CSS"],
    description:
      "A side project that helps people finish work in short, fully focused sessions with a step-by-step guide and a timer. Reaches about 20 monthly users on average.",
    image: "/images/focus-ritual.jpg",
    liveUrl: "https://focus-ritual-swart.vercel.app/",
    githubUrl: "https://github.com/ilhammorsalin/Focus-Ritual",
  },
  {
    number: "04",
    title: "Digital Fridge",
    category: "Full-Stack Website + AI",
    featured: false,
    technologies: ["React", "Node.js", "Express"],
    description:
      "A website that generates a recipe from the ingredients the user enters, pairing a React front-end with an Express.js API.",
    image: "/images/digital-fridge.jpg",
    liveUrl: "https://digitalfridge-frontend.onrender.com/",
  },
  {
    number: "05",
    title: "Bidroher Prohor",
    category: "2D Platformer — Game Jam",
    featured: false,
    technologies: ["Godot", "GDScript"],
    description:
      "A 2D platformer game built in one week for a game jam, collaborating with a team of three on GitHub and Discord.",
    image: "/images/bidroher-prohor.jpg",
    // No public link in resume — points to the GitHub profile until a repo URL is confirmed.
    githubUrl: "https://github.com/ilhammorsalin",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const gridProjects = projects.filter((p) => !p.featured);

export function projectHref(p: Project): string {
  return p.liveUrl ?? p.githubUrl ?? CONTACT.github;
}
