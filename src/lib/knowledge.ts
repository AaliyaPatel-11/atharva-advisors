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
const GITHUB_REPO = process.env.GITHUB_REPO || "AaliyaPatel-11/atharva-advisors";
const GITHUB_BRANCH = process.env.GITHUB_BRANCH || "main";
const GITHUB_FILE_PATH = "data/knowledge-centre.json";

function sortByDateDesc(articles: KnowledgeArticle[]): KnowledgeArticle[] {
  return articles.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export async function readKnowledgeArticles(): Promise<KnowledgeArticle[]> {
  const token = process.env.GITHUB_TOKEN;
  if (token) {
    try {
      const res = await fetch(
        `https://api.github.com/repos/${GITHUB_REPO}/contents/${GITHUB_FILE_PATH}?ref=${GITHUB_BRANCH}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/vnd.github+json",
          },
          cache: "no-store",
        }
      );
      if (res.ok) {
        const data = (await res.json()) as { content: string };
        const decoded = Buffer.from(data.content, "base64").toString("utf-8");
        return sortByDateDesc(JSON.parse(decoded) as KnowledgeArticle[]);
      }
    } catch {
      // Fall back to bundled JSON if GitHub fetch fails
    }
  }

  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    return sortByDateDesc(JSON.parse(raw) as KnowledgeArticle[]);
  } catch {
    return [];
  }
}

export async function writeKnowledgeArticles(articles: KnowledgeArticle[]): Promise<void> {
  const token = process.env.GITHUB_TOKEN;
  const jsonContent = JSON.stringify(articles, null, 2);

  if (token) {
    const url = `https://api.github.com/repos/${GITHUB_REPO}/contents/${GITHUB_FILE_PATH}`;
    const getRes = await fetch(`${url}?ref=${GITHUB_BRANCH}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
      },
      cache: "no-store",
    });

    let sha: string | undefined;
    if (getRes.ok) {
      const existing = (await getRes.json()) as { sha?: string };
      sha = existing.sha;
    }

    const putRes = await fetch(url, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: "Update Knowledge Centre articles via Admin",
        content: Buffer.from(jsonContent, "utf-8").toString("base64"),
        branch: GITHUB_BRANCH,
        ...(sha ? { sha } : {}),
      }),
    });

    if (!putRes.ok) {
      const errText = await putRes.text();
      throw new Error(`GitHub storage error (${putRes.status}): ${errText}`);
    }
    return;
  }

  try {
    await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
    await fs.writeFile(DATA_FILE, jsonContent, "utf-8");
  } catch (err: unknown) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === "EROFS" || code === "EACCES" || code === "EPERM") {
      throw new Error(
        "Vercel's filesystem is read-only. Add a GITHUB_TOKEN environment variable in Vercel Project Settings to enable live publishing and deleting."
      );
    }
    throw err;
  }
}

export function isValidCategory(value: string): value is KnowledgeCategory {
  return (KNOWLEDGE_CATEGORIES as readonly string[]).includes(value);
}

export function getAdminPassphrase(): string {
  return process.env.ADMIN_PASSPHRASE || "atharva2026";
}
