
import { get, set } from './storage';

export type Draw = { contest: number; date: string; numbers: number[] };
export type SourceType = 'caixa' | 'csv';
export type Config = {
  picksDeadline: string;
  cycleStart: string;
  sourceType: SourceType;
  sourceUrl: string; // para CSV
};

const DRAWS_KEY = 'bc_draws';
const CONFIG_KEY = 'bc_config';

export function getConfig(): Config {
  return get<Config>(CONFIG_KEY, {
    picksDeadline: new Date(Date.now() + 24*60*60*1000).toISOString(),
    cycleStart: new Date(Date.now() - 15*24*60*60*1000).toISOString(),
    sourceType: 'caixa',
    sourceUrl: '/data/quina_sample.csv'
  });
}
export function setConfig(cfg: Config) { set(CONFIG_KEY, cfg); }

export function allDraws(): Draw[] { return get<Draw[]>(DRAWS_KEY, []); }
export function saveDraws(draws: Draw[]) { set(DRAWS_KEY, sortByContest(draws)); }
export function sortByContest(draws: Draw[]) { return [...draws].sort((a,b)=>a.contest - b.contest); }

// CSV Parser simples (separador ; ou ,). Cabeçalho: concurso;data;bola1;bola2;bola3;bola4;bola5
function parseCSV(csv: string): Draw[] {
  const lines = csv.trim().split(/\r?\n/);
  const header = lines.shift()?.toLowerCase() ?? '';
  const sep = header.includes(';') ? ';' : ',';
  const out: Draw[] = [];
  for (const line of lines) {
    const cols = line.split(sep).map(c => c.trim());
    if (cols.length < 7) continue;
    const contest = Number(cols[0]);
    const date = new Date(cols[1]).toISOString();
    const nums = cols.slice(2, 7).map(n => Number(n)).filter(Boolean).sort((a,b)=>a-b);
    if (contest && nums.length === 5) out.push({ contest, date, numbers: nums });
  }
  return out;
}

// -------- Integração CAIXA via proxy local (/api/quina) --------
// Endpoints esperados durante `npm run dev`:
// - GET /api/quina                 -> último concurso
// - GET /api/quina/{numero}        -> concurso específico
type CaixaJson = {
  numero?: number | string;
  dataApuracao?: string;
  listaDezenas?: (string|number)[];
  dezenas?: (string|number)[];
};

function parseCaixaJson(j: CaixaJson): Draw | null {
  const numero = Number((j as any).numero);
  const dateStr = (j as any).dataApuracao || new Date().toISOString();
  const dezenas = ((j as any).listaDezenas || (j as any).dezenas || []) as (string|number)[];
  const numbers = dezenas.map(n => Number(n)).filter(x => !isNaN(x)).sort((a,b)=>a-b);
  if (!numero || numbers.length !== 5) return null;
  return { contest: numero, date: new Date(dateStr).toISOString(), numbers };
}

async function fetchCaixaLatest(): Promise<Draw | null> {
  const res = await fetch('/api/quina', { cache: 'no-cache' });
  if (!res.ok) return null;
  const j = await res.json();
  return parseCaixaJson(j as any);
}

async function fetchCaixaByContest(n: number): Promise<Draw | null> {
  const res = await fetch(`/api/quina/${n}`, { cache: 'no-cache' });
  if (!res.ok) return null;
  const j = await res.json();
  return parseCaixaJson(j as any);
}

export async function fetchOfficialDraws(): Promise<Draw[]> {
  const cfg = getConfig();
  if (cfg.sourceType === 'csv') {
    try {
      const res = await fetch(cfg.sourceUrl, { cache: 'no-cache' });
      if (!res.ok) throw new Error(String(res.status));
      const text = await res.text();
      return parseCSV(text);
    } catch {
      return allDraws();
    }
  } else {
    // CAIXA
    try {
      const latest = await fetchCaixaLatest();
      if (!latest) throw new Error('sem último concurso');
      const draws: Draw[] = [latest];
      // Busca retroativa até completar pelo menos 40 concursos ou falhar 5 seguidas
      let failures = 0;
      let curr = latest.contest - 1;
      while (draws.length < 40 && curr > 0 && failures < 5) {
        const d = await fetchCaixaByContest(curr);
        if (d) { draws.push(d); failures = 0; } else { failures++; }
        curr--;
      }
      return sortByContest(draws);
    } catch {
      return allDraws();
    }
  }
}

export async function syncDrawsFromSource(): Promise<Draw[]> {
  const fetched = await fetchOfficialDraws();
  if (!fetched.length) return allDraws();
  saveDraws(fetched);
  return fetched;
}

export function randomUnique(count: number, min: number, max: number) {
  const setN = new Set<number>();
  while (setN.size < count) setN.add(Math.floor(Math.random()*(max-min+1))+min);
  return [...setN].sort((a,b)=>a-b);
}

export function hits(userPicks: number[], draw: Draw) {
  const h = new Set(draw.numbers);
  return userPicks.filter(n => h.has(n));
}

export function cycleDraws(draws: Draw[], startISO: string) {
  const start = new Date(startISO).getTime();
  const window = 20;
  const sorted = sortByContest(draws).filter(d => new Date(d.date).getTime() >= start);
  return sorted.slice(0, window);
}
