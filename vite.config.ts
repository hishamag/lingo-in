import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

function localBookingApiPlugin(env: Record<string, string | undefined>): Plugin {
  return {
    name: 'local-booking-api',
    configureServer(server) {
      server.middlewares.use('/api/send-booking-email', async (req, res, next) => {
        if (req.url && req.url !== '/' && !req.url.startsWith('/?')) {
          next();
          return;
        }

        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, Cache-Control');
        res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
        res.setHeader('Pragma', 'no-cache');

        if (req.method === 'OPTIONS') {
          res.statusCode = 200;
          res.end();
          return;
        }

        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Method not allowed' }));
          return;
        }

        try {
          const chunks: string[] = [];
          for await (const chunk of req) {
            chunks.push(typeof chunk === 'string' ? chunk : Buffer.from(chunk).toString('utf8'));
          }
          const rawBody = chunks.join('').trim();
          const parsedBody = rawBody ? (JSON.parse(rawBody) as Record<string, unknown>) : {};

          const resendApiKey = (env.RESEND_API_KEY || process.env.RESEND_API_KEY || '').trim();
          if (resendApiKey) {
            if (!process.env.RESEND_API_KEY) {
              process.env.RESEND_API_KEY = resendApiKey;
            }
            const turnstileSecret = (env.TURNSTILE_SECRET_KEY || process.env.TURNSTILE_SECRET_KEY || '').trim();
            if (turnstileSecret && !process.env.TURNSTILE_SECRET_KEY) {
              process.env.TURNSTILE_SECRET_KEY = turnstileSecret;
            }
            const mod = await server.ssrLoadModule('/api/send-booking-email.ts');
            const apiRes = {
              status(code: number) {
                res.statusCode = code;
                return apiRes;
              },
              setHeader(name: string, value: string) {
                res.setHeader(name, value);
              },
              json(payload: unknown) {
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify(payload));
              },
              end(chunk?: string) {
                res.end(chunk);
              },
            };
            await mod.default({ method: req.method, body: parsedBody }, apiRes);
            return;
          }

          const hasSupabaseEdge = Boolean(
            (env.VITE_SUPABASE_URL || process.env.VITE_SUPABASE_URL) &&
            (env.VITE_SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY),
          );
          if (hasSupabaseEdge) {
            res.statusCode = 503;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Local email key not configured; using Supabase edge fallback' }));
            return;
          }

          const name = String(parsedBody.name ?? '').trim();
          const email = String(parsedBody.email ?? '').trim();
          const phone = String(parsedBody.phone ?? '').trim();
          const honeypot = String(parsedBody.website ?? '').trim();
          const formDurationMs = typeof parsedBody.formDurationMs === 'number' ? parsedBody.formDurationMs : null;
          const attachments = Array.isArray(parsedBody.attachments) ? parsedBody.attachments : [];
          const hasTestReview = Boolean(parsedBody.testReview && typeof parsedBody.testReview === 'object');
          const turnstileToken = String(parsedBody.turnstileToken ?? '').trim();
          const isDirectBookingForm = attachments.length === 0 && !hasTestReview;

          if (honeypot.length > 0 || (formDurationMs !== null && formDurationMs < 1200)) {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Verification failed' }));
            return;
          }

          if (isDirectBookingForm && !turnstileToken) {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Human verification required' }));
            return;
          }

          if (!name || (!phone && !email)) {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Missing required fields' }));
            return;
          }

          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ success: true, preview: true }));
        } catch (err) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: err instanceof Error ? err.message : 'Unexpected server error' }));
        }
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [react(), localBookingApiPlugin(env)],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    optimizeDeps: {
      exclude: ['lucide-react'],
    },
    server: {
      host: '0.0.0.0',
      port: 3000,
      allowedHosts: true,
    },
  };
});
