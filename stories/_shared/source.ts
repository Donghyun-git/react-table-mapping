/**
 * A demo's source as a consumer would write it: the repo's `@/` aliases swapped for the
 * package's published entry points, so the Code panel can be copied as is.
 */
export const asPublished = (source: string) =>
  source
    .replaceAll("'@/headless'", "'react-table-mapping/headless'")
    .replaceAll("'@/components/TableMapping'", "'react-table-mapping'")
    .replaceAll("'@/types/table-mapping'", "'react-table-mapping'")
    .replaceAll("'@/lib/system.css'", "'react-table-mapping/styles'");

/** The source plus its stylesheet, for a demo whose styling is the point. */
export const withStylesheet = (source: string, fileName: string, css: string) =>
  `${asPublished(source)}\n// ─── ${fileName} ${'─'.repeat(Math.max(0, 80 - fileName.length - 8))}\n\n${css}`;

/** `parameters.docs` that puts the given code in the Code panel and the docs page's "Show code". */
export const sourceParameters = (code: string) => ({
  codePanel: true,
  source: { code, language: 'tsx' as const },
});
