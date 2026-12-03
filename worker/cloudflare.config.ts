import { bindings, defineConfig } from 'cf/config';
import * as entrypoint from './index.js' with { type: 'cf-worker' };

export default defineConfig({
  accountId: '20150f34d68b664f0c6e9e81a80ee657',
  worker: {
    name: 'akshay-portfolio-api',
    entrypoint,
    compatibilityDate: '2026-12-03',
    compatibilityFlags: ['nodejs_compat'],
    workersDev: true,
    observability: {
      enabled: true,
      logs: { enabled: true, headSamplingRate: 1 },
      traces: { enabled: true, headSamplingRate: 0.1 },
    },
    env: {
      ALLOWED_ORIGIN: bindings.text(
        'http://localhost:5173,https://akshaykrishna012.github.io'
      ),
      DB: bindings.d1({
        name: 'akshay-portfolio-db',
        id: '2c2d8664-3caa-4326-9e37-53ef37c697f9',
      }),
      GEMINI_API_KEY: bindings.secret(),
      ADMIN_TOKEN: bindings.secret(),
    },
  },
});
