module.exports = {
  // Type check TypeScript files
  '**/*.(ts|tsx)': () => 'pnpm typecheck',

  // Lint & Prettify TS and JS files
  '**/*.(ts|tsx|js)': () => [`pnpm run lint:strict `, `pnpm run format:write`],

  // Prettify only Markdown and JSON files
  '**/*.(md|json)': () => `pnpm run format:write`,
};
