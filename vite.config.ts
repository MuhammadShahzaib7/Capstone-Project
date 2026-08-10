import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'
import { pathToFileURL } from 'url'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(), 
    tailwindcss(),
    {
      name: 'configure-server',
      configureServer(server) {
        // Load .env variables into process.env for our local API proxy
        Object.assign(process.env, loadEnv(server.config.mode, process.cwd(), ''))
        
        server.middlewares.use(async (req, res, next) => {
          if (!req.url?.startsWith('/api/')) {
            return next();
          }

          try {
            // Very simple local mock of Vercel req body parsing
            let body = '';
            req.on('data', chunk => {
              body += chunk.toString();
            });
            req.on('end', async () => {
              const parsedBody = body ? JSON.parse(body) : {};
              const mockReq = { method: req.method, body: parsedBody };
              const mockRes = {
                status: (code: number) => {
                  res.statusCode = code;
                  return mockRes;
                },
                json: (data: any) => {
                  res.setHeader('Content-Type', 'application/json');
                  res.end(JSON.stringify(data));
                }
              };
              
              let apiPath = '';
              if (req.url === '/api/analyze') {
                apiPath = path.resolve(process.cwd(), './api/analyze.ts');
              } else if (req.url === '/api/improve') {
                apiPath = path.resolve(process.cwd(), './api/improve.ts');
              } else {
                return next();
              }

              // dynamic import to reload on changes locally
              const { default: handler } = await import(pathToFileURL(apiPath).href + '?update=' + Date.now());
              await handler(mockReq, mockRes);
            });
          } catch (e: any) {
            console.error("Local dev server proxy error:", e);
            res.statusCode = 500;
            res.end(JSON.stringify({ error: "Local Dev Server Error", details: e.message }));
          }
        })
      }
    }
  ],
  resolve: {
    alias: {
      "@": path.resolve(process.cwd(), "./src"),
    },
  },
})
