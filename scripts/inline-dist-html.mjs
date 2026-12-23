import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const distHtmlPath = path.join(distDir, 'index.html');
const exportsDir = path.join(rootDir, 'exports');
const exportHtmlPath = path.join(exportsDir, 'index.html');

if (!fs.existsSync(distHtmlPath)) {
  console.error(`Missing built HTML at ${distHtmlPath}. Run "vite build" first.`);
  process.exit(1);
}

const MIME_MAP = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
};

const isExternalRef = (ref) => /^(https?:|\/\/|data:|blob:)/i.test(ref);
const toPosix = (p) => p.split(path.sep).join('/');

const escapeStyle = (css) => css.replace(/<\/style/gi, '<\\/style');
const escapeScript = (js) => js.replace(/<\/script/gi, '<\\/script');

const stripPreviewScripts = (html) =>
  html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, (tag) => {
    if (/(vite\/client|@vite|__vite_plugin|aistudio\.google|preview-drawer|drawer-script)/i.test(tag)) {
      return '';
    }
    return tag;
  });

const resolveLocalAsset = (ref) => {
  const clean = ref.split('?')[0].split('#')[0];
  return path.resolve(distDir, clean);
};

const rewriteCssUrls = (css, cssFilePath) => {
  const cssDir = path.dirname(cssFilePath);
  return css.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/gi, (match, quote, rawUrl) => {
    const trimmed = rawUrl.trim();
    if (!trimmed || isExternalRef(trimmed) || trimmed.startsWith('#')) {
      return match;
    }
    const target = path.resolve(cssDir, trimmed.split('?')[0].split('#')[0]);
    if (!fs.existsSync(target)) {
      return match;
    }
    const rel = `./${toPosix(path.relative(distDir, target))}`;
    return `url(${quote}${rel}${quote})`;
  });
};

const rewriteJsAssetUrls = (js, jsFilePath) => {
  const jsDir = path.dirname(jsFilePath);
  return js.replace(
    /new URL\(\s*(['"`])([^'"`\\]+)\1\s*,\s*import\.meta\.url\s*\)(?:\.href)?/g,
    (match, _quote, rawUrl) => {
      if (isExternalRef(rawUrl)) {
        return match;
      }
      const target = path.resolve(jsDir, rawUrl.split('?')[0].split('#')[0]);
      if (!fs.existsSync(target)) {
        return match;
      }
      const rel = `./${toPosix(path.relative(distDir, target))}`;
      return JSON.stringify(rel);
    }
  );
};

let html = fs.readFileSync(distHtmlPath, 'utf8');
const inlinedFiles = new Set();

// 1. Strip any preview/drawer/Vite-client scripts if present
html = stripPreviewScripts(html);

// 2. Remove local modulepreload links (no longer needed once JS is inlined)
html = html.replace(/<link\b[^>]*rel=["']modulepreload["'][^>]*>\s*/gi, '');

// 3. Inline local stylesheets
html = html.replace(/<link\b[^>]*>/gi, (tag) => {
  if (!/\brel=["']stylesheet["']/i.test(tag)) {
    return tag;
  }
  const hrefMatch = tag.match(/\bhref=["']([^"']+)["']/i);
  if (!hrefMatch) {
    return tag;
  }
  const href = hrefMatch[1];
  if (isExternalRef(href)) {
    return tag;
  }
  const cssPath = resolveLocalAsset(href);
  if (!fs.existsSync(cssPath)) {
    console.warn(`Stylesheet not found to inline: ${href}`);
    return tag;
  }
  const rawCss = fs.readFileSync(cssPath, 'utf8');
  const rewrittenCss = escapeStyle(rewriteCssUrls(rawCss, cssPath));
  inlinedFiles.add(cssPath);
  return `<style>${rewrittenCss}</style>`;
});

// 4. Collect and inline local module scripts right before </body>
const inlineScripts = [];
html = html.replace(/<script\b([^>]*)>\s*<\/script>\s*/gi, (match, attrs) => {
  const srcMatch = attrs.match(/\bsrc=["']([^"']+)["']/i);
  if (!srcMatch) {
    return match;
  }
  const src = srcMatch[1];
  if (isExternalRef(src)) {
    return match;
  }
  const jsPath = resolveLocalAsset(src);
  if (!fs.existsSync(jsPath)) {
    console.warn(`Script not found to inline: ${src}`);
    return match;
  }
  const rawJs = fs.readFileSync(jsPath, 'utf8');
  const rewrittenJs = escapeScript(rewriteJsAssetUrls(rawJs, jsPath));
  const isModule = /\btype=["']module["']/i.test(attrs);
  inlineScripts.push({ isModule, code: rewrittenJs });
  inlinedFiles.add(jsPath);
  return '';
});

if (inlineScripts.length > 0) {
  const scriptBlock = inlineScripts
    .map(({ isModule, code }) =>
      isModule ? `<script type="module">${code}</script>` : `<script>${code}</script>`
    )
    .join('\n    ');
  if (/<\/body>/i.test(html)) {
    html = html.replace(/<\/body>/i, () => `    ${scriptBlock}\n  </body>`);
  } else {
    html += `\n${scriptBlock}\n`;
  }
}

// 5. Inline small local favicon (<= 100 KB) as a data URI
html = html.replace(/<link\b[^>]*>/gi, (tag) => {
  if (!/\brel=["'](?:shortcut\s+)?icon["']/i.test(tag)) {
    return tag;
  }
  const hrefMatch = tag.match(/\bhref=["']([^"']+)["']/i);
  if (!hrefMatch) {
    return tag;
  }
  const href = hrefMatch[1];
  if (isExternalRef(href)) {
    return tag;
  }
  const iconPath = resolveLocalAsset(href);
  if (!fs.existsSync(iconPath)) {
    return tag;
  }
  const stat = fs.statSync(iconPath);
  if (stat.size > 100 * 1024) {
    return tag;
  }
  const ext = path.extname(iconPath).toLowerCase();
  const mime = MIME_MAP[ext] || 'application/octet-stream';
  const b64 = fs.readFileSync(iconPath).toString('base64');
  return `<link rel="icon" type="${mime}" href="data:${mime};base64,${b64}" />`;
});

// 6. Write back dist/index.html and save copy to exports/index.html
fs.writeFileSync(distHtmlPath, html, 'utf8');
fs.mkdirSync(exportsDir, { recursive: true });
fs.writeFileSync(exportHtmlPath, html, 'utf8');

// 7. Remove redundant external CSS/JS files that were inlined into index.html
for (const filePath of inlinedFiles) {
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }
}

const sizeKb = (Buffer.byteLength(html, 'utf8') / 1024).toFixed(1);
console.log(`Inlined ${inlinedFiles.size} asset(s) into dist/index.html and exports/index.html (${sizeKb} KB).`);
