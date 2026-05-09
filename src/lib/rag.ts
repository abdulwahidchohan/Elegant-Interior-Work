import { portfolioProjects } from "./portfolio-data";

type RagDocument = {
  id: string;
  title: string;
  content: string;
  tags?: string[];
};

const staticDocuments: RagDocument[] = [
  {
    id: "studio:ethos",
    title: "Studio Ethos",
    content:
      "Founded on the belief that spaces should be both felt and inhabited. Elegant Interior Works operates at the intersection of architectural discipline and emotional resonance and strips away the superfluous to reveal the inherent character of every site.",
    tags: ["studio", "ethos"],
  },
  {
    id: "services:residential",
    title: "Residential Expertise",
    content:
      "Creating sanctuaries that reflect individual identity with a focus on spatial flow, materiality, and the emotional resonance of home. Offerings include luxury apartments, vacation villas, and heritage restorations.",
    tags: ["services", "residential"],
  },
  {
    id: "services:commercial",
    title: "Commercial Strategy",
    content:
      "Elevating brand identity through environmental design. Commercial work focuses on spaces that inspire productivity and resonate with high-end clientele, including boutique retail, executive suites, and concept showrooms.",
    tags: ["services", "commercial"],
  },
  {
    id: "services:bespoke",
    title: "Bespoke Furniture",
    content:
      "Custom furniture when the market does not provide the perfect piece. In-house craftsmen build heirloom-quality furniture tailored to each project. Material focus includes sustainably sourced walnut, brushed brass, hand-stitched leather, and rare Italian marble.",
    tags: ["services", "furniture"],
  },
  {
    id: "process:journey",
    title: "Project Methodology",
    content:
      "Four-stage process: Consultation (spatial audit and briefing), Design (concept to technical sets), Procurement (global sourcing and quality control), Execution (site build and styling).",
    tags: ["process", "methodology"],
  },
  {
    id: "stats:overview",
    title: "Studio Stats",
    content:
      "15+ years experience, 120+ projects completed, 24 awards won, and 100% client satisfaction.",
    tags: ["stats", "credibility"],
  },
  {
    id: "global:reach",
    title: "Global Reach",
    content:
      "Studios in New York (112 Hudson Street, Tribeca), Milan (Via Monte Napoleone, 8), and London (24 Savile Row, Mayfair).",
    tags: ["locations", "global"],
  },
];

const portfolioDocuments: RagDocument[] = portfolioProjects.map((project) => ({
  id: `project:${project.id}`,
  title: project.title,
  content: `${project.description} Category: ${project.category}. Location: ${project.location}. Year: ${project.year}. Tags: ${project.tags.join(", ")}.`,
  tags: project.tags,
}));

const documents = [...staticDocuments, ...portfolioDocuments];

const stopWords = new Set([
  "the",
  "and",
  "for",
  "with",
  "that",
  "this",
  "from",
  "into",
  "your",
  "our",
  "are",
  "was",
  "were",
  "not",
  "but",
  "you",
  "has",
  "have",
  "had",
  "their",
  "they",
  "them",
  "how",
  "what",
  "when",
  "where",
  "who",
  "why",
  "can",
  "will",
  "may",
  "about",
]);

const tokenize = (text: string) =>
  text
    .toLowerCase()
    .split(/[^a-z0-9]+/g)
    .filter((token) => token.length > 2 && !stopWords.has(token));

const scoreDocument = (doc: RagDocument, tokens: string[]) => {
  const title = doc.title.toLowerCase();
  const content = doc.content.toLowerCase();
  const tags = (doc.tags ?? []).join(" ").toLowerCase();

  let score = 0;
  for (const token of tokens) {
    if (title.includes(token)) score += 3;
    if (tags.includes(token)) score += 2;
    if (content.includes(token)) score += 1;
  }

  return score;
};

export const getRagContext = (query: string, maxDocuments = 4) => {
  if (!query) return "";

  const tokens = tokenize(query);
  if (tokens.length === 0) return "";

  const scored = documents
    .map((doc) => ({ doc, score: scoreDocument(doc, tokens) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, maxDocuments);

  if (scored.length === 0) return "";

  return scored
    .map((item) => `- ${item.doc.title}: ${item.doc.content}`)
    .join("\n");
};
