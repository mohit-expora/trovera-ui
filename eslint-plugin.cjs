'use strict';

/**
 * ESLint plugin for @trovera/ui.
 *
 * Rule: no-undocumented-components
 * Errors when importing a component from @trovera/ui that has no Storybook story.
 *
 * Usage in consuming project (.eslintrc.js / eslint.config.js):
 *   plugins: { '@trovera/ui': require('@trovera/ui/eslint-plugin') }
 *   rules:   { '@trovera/ui/no-undocumented-components': 'error' }
 */

const fs   = require('fs');
const path = require('path');

/** Resolve trovera-ui's own stories directory at lint time. */
function getStoriedComponents() {
  try {
    // resolve the package root from wherever node_modules lives
    const pkgMain  = require.resolve('@trovera/ui');
    const pkgRoot  = path.resolve(pkgMain, '../../');
    const storiesDir = path.join(pkgRoot, 'src', 'stories');

    if (!fs.existsSync(storiesDir)) return null;   // package not installed yet

    // Normalize: strip hyphens so "alert-dialog" matches "AlertDialog"
    return new Set(
      fs.readdirSync(storiesDir)
        .filter((f) => f.endsWith('.stories.tsx'))
        .map((f) => path.basename(f, '.stories.tsx').replace(/-/g, '').toLowerCase()),
    );
  } catch {
    return null;   // @trovera/ui not resolvable — skip rule silently
  }
}

/** Normalize a component name for story lookup, e.g. "AlertDialogProps" → "alertdialog" */
function baseOf(name) {
  return name.replace(/Props$|Ref$|Type$/, '').replace(/-/g, '').toLowerCase();
}

module.exports = {
  rules: {
    'no-undocumented-components': {
      meta: {
        type: 'problem',
        docs: {
          description:
            'Disallow importing @trovera/ui components that have no Storybook story.',
          url: 'https://github.com/mohit-expora/trovera-ui',
        },
        messages: {
          missingStory:
            "'{{name}}' has no Storybook story in trovera-ui. " +
            "Add src/stories/{{name}}.stories.tsx before using this component.",
        },
        schema: [],
      },

      create(context) {
        const storiedComponents = getStoriedComponents();
        if (!storiedComponents) return {};   // can't resolve → skip

        return {
          ImportDeclaration(node) {
            if (node.source.value !== '@trovera/ui') return;

            for (const specifier of node.specifiers) {
              if (specifier.type !== 'ImportSpecifier') continue;

              const imported = specifier.imported.name;
              const base     = baseOf(imported);

              if (!storiedComponents.has(base)) {
                context.report({
                  node: specifier,
                  messageId: 'missingStory',
                  data: { name: imported },
                });
              }
            }
          },
        };
      },
    },
  },
};
