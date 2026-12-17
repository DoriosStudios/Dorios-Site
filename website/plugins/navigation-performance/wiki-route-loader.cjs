// Docusaurus eagerly constructs a React Loadable class for each static URL.
// Wiki detail tabs share their code but need independent React identities.
// Keep the generated route order and defer only the per-URL component setup.
const exactWikiRoute = /\{\s*path: '(\/[^'\\]*?)',\s*component: ComponentCreator\('\1', '([a-z0-9]+)'\),\s*exact: true\s*\}/g;

module.exports = function wikiRouteLoader(source) {
  this?.cacheable?.();
  const compact = source.replace(exactWikiRoute, (original, path, hash) =>
    /\/wiki\//.test(path) ? `wikiRoute('${path}', '${hash}')` : original);
  if (compact === source || !source.includes('export default [')) return source;
  const helper = `
function wikiRoute(path, hash) {
  return {
    path, exact: true,
    get component() {
      const component = ComponentCreator(path, hash);
      Object.defineProperty(this, 'component', {value: component, enumerable: true, configurable: true, writable: true});
      return component;
    },
  };
}
`;
  return compact.replace('export default [', helper + '\nexport default [');
};
