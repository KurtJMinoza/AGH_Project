import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

const INDEX_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Amalgated Holdings - AH</title>
  <link rel="icon" href="/assets/LOGOS/AGOC [300] white_emboss.png" />
</head>
<body>
  <div id="root"></div>
  <script type="module" src="/src/main.jsx"></script>
</body>
</html>
`;

function generateIndexHtmlPlugin() {
  return {
    name: 'generate-index-html',
    config() {
      writeFileSync(join(__dirname, 'index.html'), INDEX_HTML, 'utf8');
    },
  };
}

export default defineConfig({
  plugins: [generateIndexHtmlPlugin(), react()],
  publicDir: 'public',
  server: {
    port: 5173,
    strictPort: false,
  },
});
