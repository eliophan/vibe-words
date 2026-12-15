import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

// Authored prose is English-only. Non-English text belongs only in data whose
// purpose is other languages: evals/cases.json and test fixtures.
export const ENGLISH_ONLY = ['README.md', 'docs', 'skills', 'dictionary', 'collections', 'patterns'];

const NON_ENGLISH =
  /[\p{Script=Han}\p{Script=Devanagari}\p{Script=Thai}\p{Script=Hangul}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Arabic}\p{Script=Cyrillic}ăâđêôơưĩũạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/iu;

export function findNonEnglish(text: string): number[] {
  return text.split('\n').flatMap((line, i) => (NON_ENGLISH.test(line) ? [i + 1] : []));
}

function files(path: string): string[] {
  if (!statSync(path, { throwIfNoEntry: false })) return [];
  if (statSync(path).isFile()) return [path];
  return readdirSync(path, { recursive: true, withFileTypes: true })
    .filter((d) => d.isFile() && d.name.endsWith('.md'))
    .map((d) => join(d.parentPath, d.name));
}

export function checkEnglishProse(root: string): string[] {
  return ENGLISH_ONLY.flatMap((p) => files(join(root, p))).flatMap((file) =>
    findNonEnglish(readFileSync(file, 'utf8')).map((line) => `${relative(root, file)}:${line}: authored prose must be English`),
  );
}
