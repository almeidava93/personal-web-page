// Global, non-content site configuration.

export const SITE = {
  title: "Vinicius Almeida",
  description:
    "Vinicius Almeida, MD, PhD. Physician-scientist building and evaluating language models and agents for healthcare. Creator of AATM.",
  author: "Vinicius Almeida",
  url: "https://valmeida.com",
  lang: "en",
} as const;

// Location and role interests, shown on the home and About pages.
export const AVAILABILITY =
  "Based in São Paulo, Brazil, and open to relocation. Interested in research scientist and applied AI roles in healthcare.";

// Primary navigation (order matters).
export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Publications", href: "/publications" },
  // Restore when the first post is published:
  // { label: "Blog", href: "/blog" },
] as const;

// Footer / contact links. Fill in real handles/URLs.
// Set `href` to null to hide a link until you have the URL.
export const SOCIAL_LINKS = [
  { label: "Email", href: "mailto:vinicius.almeida@alumni.usp.br" },
  { label: "GitHub", href: "https://github.com/almeidava93" },
  {
    label: "Google Scholar",
    href: "https://scholar.google.com.br/citations?user=kZFlD-kAAAAJ",
  },
  { label: "ORCID", href: "https://orcid.org/0009-0001-1273-586X" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/vinicius-anjos-de-almeida-06761a135/",
  },
] as const;

// Technical skills shown on the home page.
export const SKILLS = [
  { label: "Languages", items: ["Python", "TypeScript", "SQL"] },
  {
    label: "Machine learning",
    items: ["PyTorch", "Hugging Face Transformers", "PEFT", "Sentence Transformers"],
  },
  {
    label: "LLM systems",
    items: ["Agents", "Retrieval", "Structured extraction", "Evaluation", "OpenAI Agents SDK", "pgvector", "ChromaDB"],
  },
  {
    label: "Deployment",
    items: ["FastAPI", "Next.js", "Docker", "Kubernetes", "GKE", "GitHub Actions"],
  },
  {
    label: "Health data",
    items: ["OMOP CDM", "SNOMED CT", "LOINC", "RxNorm", "ICD-10-CM", "ICPC-2"],
  },
];
