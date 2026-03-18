import { defineConfig } from 'oxfmt';

// TypeScript only — JavaScript under config/, scripts/, test/spec/, modules/ is not formatted.
export default defineConfig({
    "tabWidth": 4,
    "useTabs": false,
    "singleQuote": true,
    "semi": true,
    "trailingComma": "all",
    "lineEnding": "lf",
    "insertFinalNewline": true,
    "ignorePatterns": [
        "dist/**",
        "**/*.js",
        "**/*.mjs",
        "**/*.cjs",
    ],
});
