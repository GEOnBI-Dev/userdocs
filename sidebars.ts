import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docs: [
    'intro',
    {
      type: 'category',
      label: 'Getting started',
      collapsed: false,
      items: [
        'getting-started/sign-in',
        'getting-started/invitations',
        'getting-started/dashboard-tour',
      ],
    },
    {
      type: 'category',
      label: 'Organizing your work',
      items: [
        'organizing/projects',
        'organizing/workspaces',
        'organizing/maps',
      ],
    },
    {
      type: 'category',
      label: 'Map editor',
      items: [
        'map-editor/overview',
        'map-editor/uploading-data',
        'map-editor/georeferencing',
        'map-editor/external-sources',
        'map-editor/styling-and-legend',
        'map-editor/annotations',
        'map-editor/measure-and-comments',
        'map-editor/attribute-data',
        'map-editor/undo-redo',
        'map-editor/basemaps',
        'map-editor/3d-and-point-clouds',
        'map-editor/panoramas-360',
      ],
    },
    {
      type: 'category',
      label: 'Collaboration & sharing',
      items: [
        'sharing/collaboration',
        'sharing/map-access',
        'sharing/share-links',
        'sharing/embedding',
      ],
    },
    {
      type: 'category',
      label: 'Your account',
      items: ['account/profile', 'account/notifications'],
    },
    {
      type: 'category',
      label: 'Administration',
      items: [
        'admin/tenant-settings',
        'admin/members-and-invitations',
        'admin/departments',
        'admin/api-keys',
      ],
    },
    'faq',
  ],
};

export default sidebars;
