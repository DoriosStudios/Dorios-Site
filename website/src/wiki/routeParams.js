const {sectionsForEntry} = require('./detailSections');

function wikiRouteSegments(pathname) {
  const start = pathname.lastIndexOf('/wiki/');
  return start === -1 ? [] : pathname.slice(start + '/wiki/'.length).replace(/\/$/, '').split('/');
}

function addonWikiRouteParams(pathname) {
  const [projectId, entryType, ...segments] = wikiRouteSegments(pathname);
  const last = segments.at(-1);
  const hasDetailSection = segments.length > 1 && last !== 'details' && sectionsForEntry(entryType).includes(last);
  return {
    projectId,
    entryType,
    slug: (hasDetailSection ? segments.slice(0, -1) : segments).join('/'),
    detailSection: hasDetailSection ? last : 'details',
  };
}

function atelierRouteParams(pathname) {
  const [, section, identifier, ...segments] = wikiRouteSegments(pathname);
  if (section === 'materials') return {materialId: identifier};
  if (section === 'blocks') return {blockId: [identifier, segments.join('/')].join(':')};
  return {};
}

module.exports = {addonWikiRouteParams, atelierRouteParams};
