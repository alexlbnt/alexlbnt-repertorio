import { execFileSync } from 'node:child_process';

/** Data (AAAA-MM-DD) do último commit. Sem Git disponível, usa a data do build. */
function dataDaRevisao(): string {
  try {
    const data = execFileSync('git', ['log', '-1', '--format=%cs'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    if (data) return data;
  } catch {
    // Segue para a data do build.
  }
  return new Date().toISOString().slice(0, 10);
}

export const revisao = dataDaRevisao();
