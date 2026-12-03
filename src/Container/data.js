import { FaGithub, FaLinkedinIn, FaFacebookF, FaInstagram } from "react-icons/fa";

export const SOCIALS = [
  { name: "GitHub", href: "https://github.com/akil-tajwar", Icon: FaGithub },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/akil-tajwar-chowdhury-013518286/", Icon: FaLinkedinIn },
  { name: "Facebook", href: "https://www.facebook.com/akiltajwar.chy/", Icon: FaFacebookF },
  { name: "Instagram", href: "https://www.instagram.com/akil_tajwar/", Icon: FaInstagram },
];

export const NAV = [
  { label: "Home", to: "#" },
  { label: "About", to: "#about" },
  { label: "Skills", to: "#skills" },
  { label: "Education", to: "#education" },
  { label: "Services", to: "#services" },
  { label: "Projects", to: "#portfolio" },
  { label: "Contact", to: "#contact" },
];

export const RESUME = "Akil Tajwar Chowdhury - Full Stack Engineer (Resume).pdf";
export const downloadResume = () => {
  const a = document.createElement("a");
  a.href = RESUME;
  a.download = RESUME;
  a.click();
};

// ADD NEW PROJECTS HERE — copy one object, put its screenshot in /public
// and set `image` to that file name.  6 projects are shown per page;
// pagination appears automatically once you have more than 6.
export const PROJECTS_PER_PAGE = 6;
export const PROJECTS = [
  {
    id: 1, name: "HRIS", tag: "HR management", image: "/hris.jpeg", url: "hris-frontend-personal.vercel.app",
    description: "A multi-tenant HR management system for garments and manufacturing businesses, covering employees, attendance, leave, payroll, assets, and reporting with role-based access.",
    technologies: ["Next.js", "Tailwind CSS", "Express.js", "Node.js", "MySQL"],
    live_link: "https://hris-frontend-personal.vercel.app",
  },
  {
    id: 2, name: "Cloth Store", tag: "E-commerce", image: "/cloth-store.jpeg", url: "cloth-store-frontend-personal-lemon.vercel.app",
    description: "A full-stack clothing e-commerce platform with product browsing, cart and checkout, and an admin dashboard to manage products and orders.",
    technologies: ["Next.js", "Tailwind CSS", "Express.js", "Node.js", "MySQL"],
    live_link: "https://cloth-store-frontend-personal-lemon.vercel.app",
  },
  {
    id: 3, name: "Benign Fashion", tag: "Brand storefront", image: "/benign-fashion.jpeg", url: "benign-fashion-frontend-pearl.vercel.app",
    description: "A fashion brand storefront with curated collections, product detail pages, and a streamlined ordering experience.",
    technologies: ["Next.js", "Tailwind CSS", "Express.js", "Node.js", "MySQL"],
    live_link: "https://benign-fashion-frontend-pearl.vercel.app",
  },
];
