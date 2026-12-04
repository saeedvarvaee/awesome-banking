/**
 * Resolve relative links inside the canonical domain Markdown documents to
 * their GitHub source locations. The same Markdown is rendered on the website,
 * where a sibling-file link would otherwise resolve against the website route.
 */
export default function remarkResolveDomainLinks() {
  return (tree, file) => {
    const sourcePath = String(file?.path ?? file?.history?.[0] ?? '').split(String.fromCharCode(92)).join('/');
    if (!sourcePath.includes('/docs/domains/')) return;

    const filename = sourcePath.split('/').at(-1);
    if (!filename) return;
    const sourceUrl = 'https://github.com/saeedvarvaee/awesome-banking/blob/main/docs/domains/' + filename;

    const visit = (node) => {
      if (node.type === 'link' && typeof node.url === 'string') {
        const href = node.url.trim();
        if (href && !/^(?:[a-z][a-z0-9+.-]*:|\\/\\/|#|\\/)/i.test(href)) {
          node.url = new URL(href, sourceUrl).toString();
        }
      }
      for (const child of node.children ?? []) visit(child);
    };

    visit(tree);
  };
}
