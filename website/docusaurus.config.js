// @ts-check
import { themes as prismThemes } from 'prism-react-renderer';

const newsEnabled = false;

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Dorios Studios',
  tagline: 'Free Addons for the Minecraft Community',
  favicon: 'img/dorios_logo.png',

  future: {
    v4: true,
  },

  url: 'https://doriosstudios.com',
  baseUrl: '/',
  customFields: {downloadCounterUrl: process.env.DOWNLOAD_COUNTER_URL ?? '', newsEnabled},

  headTags: [
    {
      tagName: 'meta',
      attributes: {
        name: 'algolia-site-verification',
        content: 'CA75657DD7DCB62C',
      },
    },
    {
      // The Docusaurus route tracker expects window.gtag to exist. Keep a
      // harmless queue available when the external Google script is delayed
      // or blocked by browser privacy settings.
      tagName: 'script',
      attributes: {},
      innerHTML: `
        try {
          var themeCookie = document.cookie.match(/(?:^|;\\s*)dorios-theme=(light|dark)(?:;|$)/);
          if (themeCookie) {
            window.localStorage.setItem('theme', themeCookie[1]);
          }
        } catch (error) {}

        window.dataLayer = window.dataLayer || [];
        if (typeof window.gtag !== 'function') {
          window.gtag = function gtag() {
            window.dataLayer.push(arguments);
          };
        }
      `,
    },
  ],

  organizationName: 'DoriosStudios',
  projectName: 'Dorios-Site',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'pt-BR', 'es-MX'],
    localeConfigs: {
      en: {label: 'English', htmlLang: 'en-US'},
      'pt-BR': {label: 'Português (Brasil)', htmlLang: 'pt-BR'},
      'es-MX': {label: 'Español (México)', htmlLang: 'es-MX'},
    },
  },

  presets: [
    [
      'classic',
      ({
        docs: {
          sidebarPath: './sidebars.js',
          editUrl: 'https://github.com/DoriosStudios/Dorios-Site/tree/main/',
        },
        blog: newsEnabled ? {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          include: ['**/*.md', '**/*.mdx'],
          editUrl: 'https://github.com/DoriosStudios/Dorios-Site/tree/main/',
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        } : false,
        theme: {
          customCss: './src/css/custom.css',
        },
        gtag: {
          trackingID: 'G-LZN8PGKZFW',
          anonymizeIP: true,
        },
        sitemap: {
          // Keep canonical project and Wiki routes discoverable while omitting legacy project aliases.
          // Documentation remains under the default sitemap handling.
          createSitemapItems: async ({defaultCreateSitemapItems, ...params}) => {
            const items = await defaultCreateSitemapItems(params);
            const legacyPaths = new Set(['/projects/ascendant', '/projects/cobble_gens']);
            return items.filter((item) => {
              const pathname = new URL(item.url).pathname
                .replace(/^\/(?:pt-BR|es-MX)(?=\/|$)/, '')
                .replace(/\/$/, '');
              return !legacyPaths.has(pathname);
            });
          },
        },
      }),
    ],
  ],
  plugins: [
    require.resolve('./plugins/navigation-performance'),
    ...(newsEnabled ? [require.resolve('./plugins/blog-highlights')] : []),
    require.resolve('./plugins/wiki-search-index'),
    require.resolve('./plugins/addon-wiki-routes'),
    [
      // Keep the site search in the build so generated /wiki routes are
      // indexed from the same source as the published pages. The previous
      // hosted Algolia index only contained the retired MDX wiki routes.
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        indexPages: true,
        language: ['en', 'pt', 'es'],
        docsRouteBasePath: ['docs', 'documentation'],
        // Index canonical entries once. The secondary tabs remain available
        // from each entry and have their own direct links.
        ignoreFiles: [
          /^docs\/utilitycraft\/wiki(?:\/|$)/i,
          /^docs\/ascendant_technology\/wiki(?:\/|$)/i,
          /^wiki\/[^/]+\/(?:items|blocks|machines|generators)\/[^/]+\/(?:specs|recipes|drops|uses|related|notes|locations|modifiers|sieving)$/i,
        ],
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'documentation',
        path: 'documentation',
        routeBasePath: 'documentation',
        sidebarPath: require.resolve('./sidebars.js'),
        editUrl: 'https://github.com/DoriosStudios/Dorios-Site/tree/main/',
      },
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/dorios_logo_blackbg.png',

   metadata: [
        {
          name: 'description',
          content:
            'Dorios Studios — creators of free Minecraft Bedrock addons like UtilityCraft and more. High-quality free Minecraft Bedrock addons for the community.',
        },

        // --- OPEN GRAPH ---
        { property: 'og:title', content: 'Dorios Studios - Free Minecraft Bedrock Addons' },
        {
          property: 'og:description',
          content:
            'Dorios Studios creates completely free Minecraft Bedrock addons, including UtilityCraft and other community projects.',
        },

        // Your REAL logo
        { property: 'og:image', content: 'https://doriosstudios.com/img/dorios_logo_blackbg.png' },

        { property: 'og:url', content: 'https://doriosstudios.com' },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'Dorios Studios' },
        { property: 'og:locale', content: 'en_US' },

        // --- TWITTER CARDS ---
        { name: 'twitter:card', content: 'summary' },
        { name: 'twitter:title', content: 'Dorios Studios - Free Minecraft Bedrock Addons' },
        {
          name: 'twitter:description',
          content:
            'High-quality Minecraft Bedrock addons made for the community — completely free.',
        },
        { name: 'twitter:image', content: 'https://doriosstudios.com/img/dorios_logo_blackbg.png' }
      ],


      colorMode: {
        defaultMode: 'light',
        respectPrefersColorScheme: true,
      },

      navbar: {
        title: 'Dorios Studios',
        logo: {
          alt: 'Dorios Studios Logo',
          src: 'img/dorios_logo.png',
        },
        items: [
          {to: '/projects', label: 'Projects', position: 'left'},
          {to: '/wiki', label: 'Wiki', position: 'left'},
          {
            type: 'docSidebar',
            sidebarId: 'documentationSidebar',
            docsPluginId: 'documentation',
            position: 'left',
            label: 'Documentation',
          },
          {to: '/studio', label: 'Studio', position: 'left'},
          {to: '/support', label: 'Support', position: 'left'},
          {type: 'search', position: 'right'},
          {type: 'custom-localeCycle', position: 'right'},
        ],
      },

      footer: {
        style: 'dark',
        links: [
          {
            title: 'Community',
            items: [
              {
                html: `
                  <a href="https://discord.gg/x36H3ZtmK5" target="_blank" rel="noopener">
                    <img src="https://cdn.simpleicons.org/discord/ffffff" alt="Discord" width="24" height="24" style="margin: 0 8px; opacity:0.8; transition:0.2s;" onmouseover="this.style.opacity='1'" onmouseout="this.style.opacity='0.8'" />
                  </a>
                  <a href="https://www.youtube.com/@doriosstudios" target="_blank" rel="noopener">
                    <img src="https://cdn.simpleicons.org/youtube/ffffff" alt="YouTube" width="24" height="24" style="margin: 0 8px; opacity:0.8; transition:0.2s;" onmouseover="this.style.opacity='1'" onmouseout="this.style.opacity='0.8'" />
                  </a>
                  <a href="https://www.curseforge.com/members/doriosstudios/projects" target="_blank" rel="noopener">
                    <img src="https://cdn.simpleicons.org/curseforge/ffffff" alt="CurseForge" width="24" height="24" style="margin: 0 8px; opacity:0.8; transition:0.2s;" onmouseover="this.style.opacity='1'" onmouseout="this.style.opacity='0.8'" />
                  </a>
                  <a href="https://www.patreon.com/DoriosStudios" target="_blank" rel="noopener">
                    <img src="https://cdn.simpleicons.org/patreon/ffffff" alt="Patreon" width="24" height="24" style="opacity:0.8; transition:0.2s;" onmouseover="this.style.opacity='1'" onmouseout="this.style.opacity='0.8'" />
                  </a>
                  <a href="https://github.com/DoriosStudios" target="_blank" rel="noopener">
                    <img src="https://cdn.simpleicons.org/github/ffffff" alt="GitHub" width="24" height="24" style="margin: 0 8px; opacity:0.8; transition:0.2s;" onmouseover="this.style.opacity='1'" onmouseout="this.style.opacity='0.8'" />
                  </a>
                `,
              },
            ],
          },
        ],
        logo: {
          alt: 'Dorios Studios Logo',
          src: '/img/dorios_logo.png',
          href: 'https://doriosstudios.com',
          width: 40,
          height: 40,
        },
        copyright: `
        © ${new Date().getFullYear()} Dorios Studios — Creating worlds, one addon at a time.<br/>
        Website built by <strong>Milo504</strong> and redesigned by <strong>Kauziin</strong> with ❤️.
        `,
      },

      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
