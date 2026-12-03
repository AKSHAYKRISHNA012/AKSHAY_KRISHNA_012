import path from 'node:path';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';
import { registerConfigHooks, loadAndParseConfig } from '@cloudflare/config';
import {
  cleanBuildOutputDir,
  getWorkerBundleDir,
  writeRootConfig,
  writeWorkerConfig,
} from '@cloudflare/build-output-utils';

const workerDir = path.dirname(fileURLToPath(import.meta.url));
const configPath = path.join(workerDir, 'cloudflare.config.ts');
const buildContext = { isPreview: false };

const unregister = registerConfigHooks();
let parsed;
try {
  const loaded = await loadAndParseConfig(configPath, buildContext);
  if (!loaded.result.success) {
    throw new Error(loaded.result.error.message);
  }
  parsed = loaded.result.data;
} finally {
  unregister();
}

const { worker, containers: _containers, ...settings } = parsed;
if (!worker) {
  throw new Error('Missing worker configuration in cloudflare.config.ts');
}

await cleanBuildOutputDir(workerDir);
await writeRootConfig(workerDir, settings, buildContext);

const bundleDir = getWorkerBundleDir(workerDir);
await esbuild.build({
  entryPoints: [path.resolve(workerDir, worker.entrypoint)],
  outfile: path.join(bundleDir, 'index.mjs'),
  bundle: true,
  format: 'esm',
  platform: 'neutral',
  target: 'es2024',
  mainFields: ['module', 'main'],
  conditions: ['workerd', 'worker', 'browser', 'module', 'import'],
  external: ['node:*', 'cloudflare:*'],
  sourcemap: false,
});

await writeWorkerConfig({
  root: workerDir,
  config: worker,
    manifest: {
    type: 'partial',
    mainModule: 'index.mjs',
    modules: {},
  },
});

console.log(`Built Cloudflare Worker output in ${bundleDir}`);
