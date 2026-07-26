/**
 * Minimal inline-markdown renderer for content strings.
 *
 * Content files store emphasis as `**bold**` rather than raw <strong> tags so
 * the data stays presentation-agnostic. This escapes HTML first, so a stray
 * `<` in content can never become markup.
 *
 * Supports **bold** and `code` only — deliberately not a full parser.
 */
export function inlineMd(input: string): string {
  const escaped = input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  return escaped
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`(.+?)`/g, '<code>$1</code>');
}
