import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const distChrome = path.join(root, 'dist-chrome');
const releaseDir = path.join(root, 'release');
const outFile = path.join(releaseDir, 'CAI115-CS-Interactive-Study-Hub.html');

const jsPath = path.join(distChrome, 'bundle.js');
if (!fs.existsSync(jsPath)) {
  throw new Error('Missing dist-chrome/bundle.js — run vite build --config vite.chrome.config.ts first.');
}

const cssFile = fs.readdirSync(distChrome).find((f) => f.endsWith('.css'));
const css = cssFile ? fs.readFileSync(path.join(distChrome, cssFile), 'utf8') : '';
const js = fs.readFileSync(jsPath, 'utf8');

const safeJs = js.replace(/<\/script>/gi, '<\\/script>');
const safeCss = css.replace(/<\/style>/gi, '<\\/style>');

const svgIcon =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">' +
  '<rect width="64" height="64" rx="14" fill="#0b1120"/>' +
  '<rect x="14" y="14" width="36" height="36" rx="8" fill="#111c33" stroke="#22d3ee" stroke-width="2.5"/>' +
  '<path d="M24 27l-6 5 6 5M40 27l6 5-6 5M35 23l-6 18" fill="none" stroke="#34d399" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
  '</svg>';
const faviconTag =
  '<link rel="icon" type="image/svg+xml" href="data:image/svg+xml;base64,' +
  Buffer.from(svgIcon, 'utf8').toString('base64') +
  '" />';

const html =
  '<!doctype html>\n' +
  '<html lang="en" class="dark">\n' +
  '  <head>\n' +
  '    <meta charset="UTF-8" />\n' +
  '    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover" />\n' +
  '    <meta name="mobile-web-app-capable" content="yes" />\n' +
  '    <meta name="apple-mobile-web-app-capable" content="yes" />\n' +
  '    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />\n' +
  '    <meta name="theme-color" content="#0b1120" />\n' +
  '    <meta name="author" content="Mohab Rabea — Group GD1, FCAI, May University in Cairo" />\n' +
  '    ' + faviconTag + '\n' +
  '    <title>CAI115 CS &amp; C++ Interactive Study Hub</title>\n' +
  '    <style>\n' +
  safeCss +
  '\n    </style>\n' +
  '  </head>\n' +
  '  <body class="bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 antialiased selection:bg-cyan-500/30">\n' +
  '    <div id="root"></div>\n' +
  '    <script>\n' +
  safeJs +
  '\n    </script>\n' +
  '  </body>\n' +
  '</html>\n';

fs.mkdirSync(releaseDir, { recursive: true });
fs.writeFileSync(outFile, html, 'utf8');
const stats = fs.statSync(outFile);
console.log(
  `Built standalone Chrome offline file: ${outFile} (${(stats.size / 1024).toFixed(1)} KB, css=${cssFile || 'none'})`
);
