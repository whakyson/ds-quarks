#!/usr/bin/env node
import { readdir, readFile } from 'node:fs/promises';
import { join, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const bannedPatterns = [
  'text-[hsl(var(--text-primary))]',
  'text-white',
  'bg-[#FF7A00]',
  'hover:bg-[#E66F00]',
  'border-[#FF7A00]',
  'ring-[#FF7A00]',
];

const allowedFiles = new Set([
  'src/foundation/data/colors.ts',
  'src/config/brand.config.ts',
]);

const ignoreFiles = new Set(['src/index.css']);
const textExtensions = new Set(['.tsx', '.ts', '.js', '.jsx', '.css', '.json']);

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const results = [];
  for (const entry of entries) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === 'build') continue;
      results.push(...await walk(fullPath));
    } else if (textExtensions.has(extname(entry.name))) {
      results.push(fullPath);
    }
  }
  return results;
}

const rootDir = dirname(fileURLToPath(import.meta.url));
const projectRoot = join(rootDir, '..');
const srcFiles = await walk(join(projectRoot, 'src'));

const violations = [];

for (const file of srcFiles) {
  const relPath = file.slice(projectRoot.length + 1).replace(/\\/g, '/');
  if (ignoreFiles.has(relPath)) continue;
  const content = await readFile(file, 'utf8');
  for (const pattern of bannedPatterns) {
    if (content.includes(pattern) && !allowedFiles.has(relPath)) {
      violations.push({ file: relPath, pattern });
    }
  }
}

if (violations.length > 0) {
  console.error('Design token audit failed:');
  for (const { file, pattern } of violations) {
    console.error(`- ${pattern} found in ${file}`);
  }
  process.exit(1);
}

console.log('Design token audit passed');
