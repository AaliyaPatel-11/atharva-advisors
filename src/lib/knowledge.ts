import fs from "fs/promises";
import path from "path";

export const KNOWLEDGE_CATEGORIES = [
  "Direct tax",
  "Indirect tax",
  "Customs and International Trade Advisory",
] as const;

export type KnowledgeCategory = (typeof KNOWLEDGE_CATEGORIES)[number];

export interface KnowledgeArticle {
  id: string;
  title: string;
  category: KnowledgeCategory;
  tag: string;
  author: string;
  publishedAt: string;
  readTime: string;
  image: string;
  summary: string;
  content: string;
}

const DATA_FILE = path.join(process.cwd(), "data", "knowledge-centre.json");

export async function readKnowledgeArticles(): Promise<KnowledgeArticle[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    const parsed = JSON.parse(raw) as KnowledgeArticle[];
    return parsed.sort(
      (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
  } catch {
    return [];
  }
}

export async function writeKnowledgeArticles(articles: KnowledgeArticle[]): Promise<void> {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(articles, null, 2), "utf-8");
}

export function isValidCategory(value: string): value is KnowledgeCategory {
  return (KNOWLEDGE_CATEGORIES as readonly string[]).includes(value);
}

export function getAdminPassphrase(): string {
  return process.env.ADMIN_PASSPHRASE || "atharva2026";
}
