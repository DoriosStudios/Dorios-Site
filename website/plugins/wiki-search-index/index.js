const path = require('node:path');
const {loadFreshModule} = require('@docusaurus/utils');

const name = 'dorios-wiki-search-index';

module.exports = function wikiSearchIndex(context) {
  return {
    name,
    getPathsToWatch() {
      return [
        'src/wiki/**/*.{js,mjs,json}',
        'src/data/{projectCatalog,atelierWiki,betterContainersWiki}.json',
        'src/i18n/{projects.js,wiki*.json,wiki.js}',
        'src/components/{AtelierWiki,BetterContainersWiki}/{copy.js,model.mjs}',
      ].map(file => path.join(context.siteDir, file));
    },
    async loadContent() {
      const {buildGlobalWikiSearchIndex, buildWikiCardSummaries} = await loadFreshModule(
        path.join(context.siteDir, 'src/wiki/buildSearchIndex.js'),
      );
      return {
        index: buildGlobalWikiSearchIndex(context.i18n.currentLocale),
        cards: buildWikiCardSummaries(),
      };
    },
    async contentLoaded({content, actions}) {
      await Promise.all([
        actions.createData('index.json', JSON.stringify(content.index)),
        actions.createData('cards.json', JSON.stringify(content.cards)),
      ]);
    },
  };
};
