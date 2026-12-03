import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react-swc";
import { resolve } from "node:path";
import { readFileSync } from "node:fs";
import AutoImport from "unplugin-auto-import/vite";
import matter from "gray-matter";
import { ViteImageOptimizer } from "vite-plugin-image-optimizer";
import type { Plugin } from "vite";

const base = process.env.BASE_PATH || "/";
const isPreview = !!process.env.IS_PREVIEW;

// Transforms .md files into JS modules at build time so gray-matter
// (which uses Node's Buffer) never runs in the browser.
const markdownPlugin: Plugin = {
  name: "markdown-frontmatter",
  transform(code, id) {
    if (!id.endsWith(".md")) return null;
    const { data, content } = matter(code);
    return {
      code: `export const data = ${JSON.stringify(data)};\nexport const content = ${JSON.stringify(content)};\nexport default { data, content };`,
      map: null,
    };
  },
};

// Serves public/admin/index.html for /admin and explicitly handles
// /admin/config.yml so Vite's SPA fallback never intercepts them.
const serveAdminPlugin: Plugin = {
  name: "serve-admin",
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      if (req.url === "/admin" || req.url === "/admin/") {
        req.url = "/admin/index.html";
        return next();
      }
      // Handle both /admin/config.yml and /config.yml — Decap resolves the
      // config URL relative to the page, and without a trailing slash on /admin
      // the browser may resolve it as /config.yml instead of /admin/config.yml.
      if (req.url === "/admin/config.yml" || req.url === "/config.yml") {
        try {
          const content = readFileSync(
            resolve(__dirname, "public/admin/config.yml"),
            "utf-8"
          );
          res.setHeader("Content-Type", "text/yaml; charset=utf-8");
          res.end(content);
          return;
        } catch {
          return next();
        }
      }
      next();
    });
  },
};

// https://vite.dev/config/
export default defineConfig({
  define: {
    __BASE_PATH__: JSON.stringify(base),
    __IS_PREVIEW__: JSON.stringify(isPreview),
  },
  plugins: [
    markdownPlugin,
    serveAdminPlugin,
    ViteImageOptimizer({
      includePublic: true,
      logStats: true,
      jpg: {
        quality: 75,
      },
      png: {
        quality: 75,
      },
      webp: {
        lossless: false,
        quality: 75,
        effort: 6,
      },
    }),
    react(),
    AutoImport({
      imports: [
        {
          react: [
            "React",
            "useState",
            "useEffect",
            "useContext",
            "useReducer",
            "useCallback",
            "useMemo",
            "useRef",
            "useImperativeHandle",
            "useLayoutEffect",
            "useDebugValue",
            "useDeferredValue",
            "useId",
            "useInsertionEffect",
            "useSyncExternalStore",
            "useTransition",
            "startTransition",
            "lazy",
            "memo",
            "forwardRef",
            "createContext",
            "createElement",
            "cloneElement",
            "isValidElement",
          ],
        },
        {
          "react-router-dom": [
            "useNavigate",
            "useLocation",
            "useParams",
            "useSearchParams",
            "Link",
            "NavLink",
            "Navigate",
            "Outlet",
          ],
        },
        // React i18n
        {
          "react-i18next": ["useTranslation", "Trans"],
        },
      ],
      dts: true,
    }),
  ],
  base,
  build: {
    // 'hidden' generates maps for error-tracking tools (e.g. Sentry) without
    // serving a sourceMappingURL comment in the bundle, so browsers cannot
    // discover or download the TypeScript source. Change to true for local debugging.
    sourcemap: 'hidden',
    outDir: "out",
    // blog-content bundles 209 posts as text — 276 KB gzipped, warning is misleading
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks(id) {
          // Named vendor bundles
          if (["react", "react-dom", "react-router-dom"].some((p) => id.includes(`/node_modules/${p}/`))) return "vendor-react";
          if (["i18next", "react-i18next", "lucide-react"].some((p) => id.includes(`/node_modules/${p}/`))) return "vendor-utils";
          if (id.includes("/node_modules/framer-motion/")) return "vendor-framer";
          if (id.includes("/node_modules/recharts/")) return "vendor-recharts";
          if (id.includes("/node_modules/@supabase/")) return "vendor-supabase";
          if (id.includes("/node_modules/firebase/")) return "vendor-firebase";

          // Split the large blog chunk: markdown renderer vs. post content
          if (
            id.includes("/node_modules/react-markdown/") ||
            id.includes("/node_modules/remark") ||
            id.includes("/node_modules/rehype") ||
            id.includes("/node_modules/unified/") ||
            id.includes("/node_modules/micromark") ||
            id.includes("/node_modules/mdast") ||
            id.includes("/node_modules/hast") ||
            id.includes("/node_modules/vfile") ||
            id.includes("/node_modules/unist")
          ) return "vendor-markdown";

          if (id.includes("/content/blog/")) {
            const filename = id.split('/').pop();
            if (filename) {
              if (/^\d{4}/.test(filename)) {
                return `blog-${filename.substring(0, 4)}`;
              }
              // Split non-dated posts into smaller chunks to stay well under limits
              const firstChar = filename[0].toLowerCase();
              if (firstChar >= 'a' && firstChar <= 'h') return 'blog-a-h';
              if (firstChar >= 'i' && firstChar <= 'p') return 'blog-i-p';
              return 'blog-q-z';
            }
            return "blog-content";
          }
        },
      },
    },
  },
  resolve: {
    alias: {
      "@": resolve(__dirname, "./src"),
    },
  },
  server: {
    port: 3000,
    host: "0.0.0.0",
  },
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "./src/test/setup.ts",
    coverage: {
      provider: "v8",
      reporter: ["text", "json", "html", "lcov", "json-summary"],
      exclude: [
        "node_modules/",
        "src/test/setup.ts",
        "**/*.d.ts",
        "**/*.config.ts",
        "**/*.json",
        "out/**",
        "content/**",
        "public/**",
      ],
    },
  },
});
