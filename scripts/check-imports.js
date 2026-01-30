#!/usr/bin/env node

/**
 * Script to enforce @/ alias usage instead of relative imports
 * This script checks for relative imports in TypeScript/JavaScript files
 * and reports them as errors (except for SCSS/CSS module imports which are co-located)
 */

import { readdir, readFile } from 'node:fs/promises';
import { extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = join(__filename, '..', '..');

const SRC_DIR = join(__dirname, 'src');
const ALLOWED_RELATIVE_IMPORTS = [
  /\.module\.(scss|css)$/,
  /\.(scss|css)$/,
  /^\.\/.*\.module\.(scss|css)$/,
];

const RELATIVE_IMPORT_REGEX = /from\s+['"](\.\.?\/[^'"]+)['"]/g;
const TS_JS_EXTENSIONS = ['.ts', '.tsx', '.js', '.jsx'];

async function getAllFiles(dir, fileList = []) {
  const files = await readdir(dir, { withFileTypes: true });

  for (const file of files) {
    const filePath = join(dir, file.name);
    if (file.isDirectory()) {
      await getAllFiles(filePath, fileList);
    } else if (TS_JS_EXTENSIONS.includes(extname(file.name))) {
      fileList.push(filePath);
    }
  }

  return fileList;
}

function checkFile(filePath) {
  return readFile(filePath, 'utf-8').then((content) => {
    const errors = [];
    const matches = Array.from(content.matchAll(RELATIVE_IMPORT_REGEX));

    for (const match of matches) {
      const importPath = match[1];
      const isAllowed = ALLOWED_RELATIVE_IMPORTS.some((pattern) => pattern.test(importPath));

      if (!isAllowed && !importPath.startsWith('@/')) {
        const lineNumber = content.substring(0, match.index).split('\n').length;
        const relativePath = relative(process.cwd(), filePath);
        errors.push({
          file: relativePath,
          line: lineNumber,
          import: importPath,
          suggestion: importPath.replace(/^\.\.?\/+/, '@/'),
        });
      }
    }

    return errors;
  });
}

async function main() {
  const files = await getAllFiles(SRC_DIR);
  const allErrors = [];

  for (const file of files) {
    const errors = await checkFile(file);
    allErrors.push(...errors);
  }

  if (allErrors.length > 0) {
    console.error('\n❌ Found relative imports that should use @/ alias:\n');
    allErrors.forEach((error) => {
      console.error(
        `  ${error.file}:${error.line}`,
        `\n    Import: ${error.import}`,
        `\n    Should be: ${error.suggestion}\n`
      );
    });
    console.error('\n💡 Tip: Use @/ alias for all imports except co-located SCSS/CSS modules\n');
    process.exit(1);
  }

  console.log('✅ All imports use @/ alias correctly!');
  process.exit(0);
}

main().catch((error) => {
  console.error('Error checking imports:', error);
  process.exit(1);
});
