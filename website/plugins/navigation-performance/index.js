const path = require('node:path');

const loaders = [
  ['@docusaurus/core/lib/client/docusaurus.js', 'chunk-index-loader.cjs'],
  ['@docusaurus/core/lib/client/exports/Link.js', 'link-prefetch-loader.cjs'],
];

module.exports = function navigationPerformance(context) {
  return {
    name: 'dorios-navigation-performance',
    configureWebpack(config, isServer) {
      const rules = loaders.map(([source, loader]) => ({
        include: [require.resolve(source)],
        enforce: 'pre',
        use: [{loader: path.join(__dirname, loader)}],
      }));
      rules.push({
        include: [path.join(context.generatedFilesDir, 'routes.js')],
        enforce: 'pre',
        use: [{loader: path.join(__dirname, 'wiki-route-loader.cjs')}],
      });
      // The production default uses half the static page count as its reuse
      // threshold. Thousands of wiki URLs share a handful of entry components,
      // so otherwise every component ships its own copy of the addon catalogs.
      const optimization = !isServer && config.mode === 'production' ? {
        splitChunks: {cacheGroups: {
          wikiShared: {
            test: /[\\/]src[\\/](?:wiki|data|i18n|components)[\\/]/,
            chunks: 'async',
            minChunks: 2,
            reuseExistingChunk: true,
          },
        }},
      } : undefined;
      return {module: {rules}, ...(optimization && {optimization})};
    },
  };
};
