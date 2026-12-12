import { codeToHtml, createCssVariablesTheme } from 'shiki';

// Token colours come from the --shiki-* variables in globals.css.
const theme = createCssVariablesTheme({ name: 'site', variablePrefix: '--shiki-', fontStyle: true });

export const highlightHtml = (code, lang) => codeToHtml(code, { lang, theme });
