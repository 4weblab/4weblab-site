import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { format } from 'prettier';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const files = (await readdir(dist, { recursive: true, withFileTypes: true }))
  .filter(entry => entry.isFile() && entry.name.endsWith('.html'));
const embeddedBlock = /(<(script|style)\b(?:[^"'<>]|"[^"]*"|'[^']*')*>)([\s\S]*?)(<\/\2\s*>)/gi;

if (files.length === 0) throw new Error('No generated HTML pages found in dist.');

for (const entry of files) {
  const file = join(entry.parentPath, entry.name);
  const html = await readFile(file, 'utf8');
  const blocks = [...html.matchAll(embeddedBlock)];
  let blockIndex = 0;
  const formatted = (await format(html, {
    parser: 'html',
    printWidth: 112,
    tabWidth: 2,
    htmlWhitespaceSensitivity: 'css',
    embeddedLanguageFormatting: 'off',
  })).replace(embeddedBlock, (_, start, tag, _contents, end) => {
    // Prettier can reindent embedded content even with language formatting off.
    const original = blocks[blockIndex++];
    if (original?.[2].toLowerCase() !== tag.toLowerCase()) {
      throw new Error(`Embedded blocks changed while formatting ${file}.`);
    }
    return start + original[3] + end;
  });
  if (blockIndex !== blocks.length) throw new Error(`Embedded blocks missing from ${file}.`);
  if (formatted !== html) await writeFile(file, formatted, 'utf8');
}

console.log(`Formatted ${files.length} generated HTML pages.`);
