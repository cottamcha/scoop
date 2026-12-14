// Build a separate fixture. No test data is written to the site's src or dist.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { preview } from 'astro';
const folder = path.resolve('.runtime/fixture');
fs.mkdirSync(folder, { recursive: true });
for (const item of ['src', 'public', 'astro.config.mjs', 'tsconfig.json', 'package.json'])
  fs.cpSync(item, path.join(folder, item), { recursive: true });
fs.appendFileSync(
  path.join(folder, 'src/config/coverage.ts'),
  `
locations.push(
 {kind:'town',name:'Test town',districts:['M1'],status:'covered',intro:'',details:''},
 {kind:'village',name:'Test village',districts:['M11'],status:'outside',intro:'',details:''}
);
`,
);
fs.appendFileSync(path.join(folder, 'src/config/pricing.ts'), "\npricing.mode='demo';\n");
const build = spawnSync(process.execPath, [path.resolve('node_modules/astro/bin/astro.mjs'), 'build'], {
  cwd: folder,
  stdio: 'inherit',
  env: {
    ...process.env,
    PUBLIC_SITE_URL: 'https://example.com',
    PUBLIC_ENQUIRIES: 'true',
    PUBLIC_ENQUIRY_PATH: '/api/test',
  },
});
if (build.status !== 0) throw new Error('Fixture build failed');
const server = await preview({ root: folder, server: { host: 'localhost', port: 4367 } });
try {
  process.env.TEST_RECEIPTS = '1';
  process.env.QA_URL = 'http://localhost:' + server.port;
  await import('./browser.mjs');
} finally {
  await server.stop();
}
