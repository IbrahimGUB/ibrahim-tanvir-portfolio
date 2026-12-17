import fs from 'node:fs/promises';
import path from 'node:path';
import { DEFAULT_PORTFOLIO_BUNDLE } from '@/data/portfolioData';
import type { ContactMessage, PortfolioBundle } from '@/types/portfolio';

const DATA_DIR = path.join(process.cwd(), 'data');
const CMS_FILE = path.join(DATA_DIR, 'portfolio-cms.json');
const MESSAGES_FILE = path.join(DATA_DIR, 'contact-messages.json');

async function ensureDataDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

export async function readLocalPortfolioBundle(): Promise<PortfolioBundle> {
  try {
    const raw = await fs.readFile(CMS_FILE, 'utf8');
    const parsed = JSON.parse(raw) as PortfolioBundle;
    return {
      ...DEFAULT_PORTFOLIO_BUNDLE,
      ...parsed,
      source: 'local',
    };
  } catch {
    return DEFAULT_PORTFOLIO_BUNDLE;
  }
}

export async function writeLocalPortfolioBundle(bundle: PortfolioBundle): Promise<PortfolioBundle> {
  await ensureDataDir();
  const toSave: PortfolioBundle = {
    ...bundle,
    source: 'local',
  };
  await fs.writeFile(CMS_FILE, JSON.stringify(toSave, null, 2), 'utf8');
  return toSave;
}

export async function readLocalMessages(): Promise<ContactMessage[]> {
  try {
    const raw = await fs.readFile(MESSAGES_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ContactMessage[]) : [];
  } catch {
    return [];
  }
}

export async function writeLocalMessages(messages: ContactMessage[]): Promise<void> {
  await ensureDataDir();
  await fs.writeFile(MESSAGES_FILE, JSON.stringify(messages, null, 2), 'utf8');
}
