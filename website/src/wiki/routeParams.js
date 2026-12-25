const {sectionsForEntry} = require('./detailSections');

function wikiRouteSegments(pathname) {
  const start = pathname.lastIndexOf('/wiki/');
  return start === -1 ? [] : pathname.slice(start + '/wiki/'.length).replace(/\/$/, '').split('/');
}

function addonWikiRouteParams(pathname) {
  const [projectId, entryType, ...segments] = wikiRouteSegments(pathname);
  const last = segments.at(-1);
  const candidateSlug = segments.slice(0, -1).join('/');
  const hasDetailSection = segments.length > 1 && last !== 'details'
    && sectionsForEntry(entryType, projectId, candidateSlug).includes(last);
  return {
    projectId,
    entryType,
    slug: hasDetailSection ? candidateSlug : segments.join('/'),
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
