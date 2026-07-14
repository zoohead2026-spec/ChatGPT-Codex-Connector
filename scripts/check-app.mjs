import { readFileSync } from 'node:fs';

const requiredFiles = ['index.html', 'src/main.js', 'src/styles.css', 'public/favicon.svg', 'server.mjs'];
for (const file of requiredFiles) {
  readFileSync(file, 'utf8');
}

const html = readFileSync('index.html', 'utf8');
const app = readFileSync('src/main.js', 'utf8');

for (const expected of ['root', 'SMAHWEB', '/src/main.js']) {
  if (!html.includes(expected)) throw new Error(`index.html is missing ${expected}`);
}

for (const expected of ['Products', 'Portfolio', 'Blog', 'Videos', 'Forms', 'Contact', 'Admin']) {
  if (!app.includes(expected)) throw new Error(`src/main.js is missing ${expected}`);
}

console.log('SMAHWEB app check passed');
