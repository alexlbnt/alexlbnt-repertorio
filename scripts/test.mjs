// No Windows, o VS Code costuma abrir a pasta como "c:\" em vez de "C:\". O Vitest
// trata os dois como caminhos diferentes, carrega duas vezes e falha. Aqui ele sempre
// inicia pelo caminho real. Argumentos extras são repassados: npm test -- -t "404"
import { spawnSync } from 'node:child_process';
import { realpathSync } from 'node:fs';
import { join } from 'node:path';

const raiz = realpathSync.native(process.cwd());
const { status } = spawnSync(
  process.execPath,
  [join(raiz, 'node_modules/vitest/vitest.mjs'), 'run', ...process.argv.slice(2)],
  { cwd: raiz, stdio: 'inherit', env: { ...process.env, INIT_CWD: raiz, PWD: raiz } },
);
process.exit(status ?? 1);
