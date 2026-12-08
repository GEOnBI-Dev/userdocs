import {pbkdf2Sync} from 'node:crypto';
import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// GitHub Pages: https://<org>.github.io/<repo>/. For a custom domain, set `url` to it,
// set `baseUrl` to '/', and add static/CNAME.
const organizationName = 'GEOnBI-Dev';
const projectName = 'userdocs';
const pagesHost = `https://${organizationName.toLowerCase()}.github.io`;
const devPortalUrl = `${pagesHost}/developerdocs/`;

// Login gate. DOCS_AUTH_USERNAME / DOCS_AUTH_PASSWORD come from repo secrets at build time.
// Only a PBKDF2 hash goes into the bundle, never the credentials. Unset = no gate (local dev).
const authUser = process.env.DOCS_AUTH_USERNAME;
const authPass = process.env.DOCS_AUTH_PASSWORD;
const authSalt = 'geonbi-userdocs';
const authIterations = 210_000;
const docsAuth =
  authUser && authPass
    ? {
        salt: authSalt,
        iterations: authIterations,
        hash: pbkdf2Sync(`${authUser}:${authPass}`, authSalt, authIterations, 32, 'sha256').toString('hex'),
      }
    : null;

const config: Config = {
  title: 'GEOnBI User Guide',
  tagline: 'Create, style, and share maps with GEOnBI',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: pagesHost,
  baseUrl: `/${projectName}/`,
  organizationName,
  projectName,
  trailingSlash: false,
  noIndex: docsAuth !== null,
  customFields: {docsAuth},

  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
          editUrl: `https://github.com/${organizationName}/${projectName}/edit/main/`,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        docsRouteBasePath: '/',
        indexBlog: false,
        highlightSearchTermsOnTargetPage: true,
      },
    ],
  ],

  themeConfig: {
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'GEOnBI User Guide',
      logo: {
        alt: 'GEOnBI',
        src: 'img/logo.svg',
      },
      items: [
        {type: 'docSidebar', sidebarId: 'docs', position: 'left', label: 'Guide'},
        {to: '/map-editor/overview', label: 'Map editor', position: 'left'},
        {to: '/faq', label: 'FAQ', position: 'left'},
        {href: devPortalUrl, label: 'Developers', position: 'right'},
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Guide',
          items: [
            {label: 'Getting started', to: '/getting-started/sign-in'},
            {label: 'Map editor', to: '/map-editor/overview'},
            {label: 'Sharing', to: '/sharing/map-access'},
          ],
        },
        {
          title: 'More',
          items: [{label: 'Developer Portal', href: devPortalUrl}],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} GEOnBI.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'json'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
