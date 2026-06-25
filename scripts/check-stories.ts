/**
 * Fails the build if any component in src/components/ has no matching story
 * in src/stories/. Run via `prebuild` so `npm run build` enforces coverage.
 */
import * as fs from 'fs';
import * as path from 'path';

const componentsDir = path.resolve(__dirname, '../src/components');
const storiesDir    = path.resolve(__dirname, '../src/stories');

const componentFiles = fs.readdirSync(componentsDir)
  .filter((f) => f.endsWith('.tsx'))
  .map((f) => path.basename(f, '.tsx'));

// Normalize: remove hyphens so "alert-dialog" matches "AlertDialog" and vice versa
function normalize(name: string) {
  return name.replace(/-/g, '').toLowerCase();
}

const storiedComponents = new Set(
  fs.readdirSync(storiesDir)
    .filter((f) => f.endsWith('.stories.tsx'))
    .map((f) => normalize(path.basename(f, '.stories.tsx'))),
);

const missing = componentFiles.filter(
  (name) => !storiedComponents.has(normalize(name)),
);

if (missing.length > 0) {
  console.error('\n\x1b[31m[trovera-ui] Build blocked — missing Storybook stories:\x1b[0m');
  missing.forEach((name) => {
    console.error(`  \x1b[33m✗\x1b[0m ${name}.tsx  →  add src/stories/${name}.stories.tsx`);
  });
  console.error('\nAll components must have a story before they can be published.\n');
  process.exit(1);
}

console.log(`\x1b[32m[trovera-ui] Story check passed (${componentFiles.length}/${componentFiles.length} components documented)\x1b[0m`);
