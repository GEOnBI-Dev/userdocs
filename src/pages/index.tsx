import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import styles from './index.module.css';

type Feature = {icon: string; title: string; body: string; to: string};

const features: Feature[] = [
  {
    icon: '🚀',
    title: 'Get started',
    body: 'Sign in, accept an invitation and find your way around the dashboard.',
    to: '/getting-started/sign-in',
  },
  {
    icon: '📥',
    title: 'Upload your data',
    body: 'Shapefile, GeoJSON, GeoPackage, CSV, KML, GeoTIFF, scanned plans and PDFs.',
    to: '/map-editor/uploading-data',
  },
  {
    icon: '🎨',
    title: 'Style & label',
    body: 'Categories, ranges, multi-rule styles, labels, marker icons and 3D extrusion.',
    to: '/map-editor/styling-and-legend',
  },
  {
    icon: '✏️',
    title: 'Draw & measure',
    body: 'Sketch annotations, measure distances and areas, and pin comments.',
    to: '/map-editor/annotations',
  },
  {
    icon: '🏙️',
    title: '3D & point clouds',
    body: 'LiDAR, floor plans, Esri scenes, 3D Tiles and time-of-day shadows.',
    to: '/map-editor/3d-and-point-clouds',
  },
  {
    icon: '🌐',
    title: 'Connect services',
    body: 'WMS, WFS, Esri ArcGIS, PMTiles and GeoParquet, live from the source.',
    to: '/map-editor/external-sources',
  },
  {
    icon: '👥',
    title: 'Collaborate live',
    body: 'See who is on the map, follow edits as they happen, undo your own steps.',
    to: '/sharing/collaboration',
  },
  {
    icon: '🔗',
    title: 'Share & embed',
    body: 'Roles and permissions, share links, and maps on your own website.',
    to: '/sharing/map-access',
  },
  {
    icon: '🏢',
    title: 'Administer',
    body: 'Members, permission groups, branding, basemaps and API keys.',
    to: '/admin/tenant-settings',
  },
];

function FeatureCard({icon, title, body, to}: Feature): ReactNode {
  return (
    <div className="col col--4 margin-bottom--lg">
      <Link to={to} className={styles.card}>
        <div className={styles.cardIcon}>{icon}</div>
        <h3 className={styles.cardTitle}>{title}</h3>
        <p className={styles.cardBody}>{body}</p>
      </Link>
    </div>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout title="Home" description={siteConfig.tagline}>
      <header className={styles.hero}>
        <div className="container">
          <img className={styles.logo} src={useBaseUrl('/img/logo.svg')} alt="GEOnBI" />
          <h1 className={styles.title}>{siteConfig.title}</h1>
          <p className={styles.tagline}>
            Everything you need to create, style, explore and share maps with GEOnBI, in 2D and 3D, together with your
            team.
          </p>
          <div className={styles.buttons}>
            <Link className="button button--primary button--lg" to="/intro">
              Read the guide
            </Link>
            <Link className="button button--secondary button--lg" to="/getting-started/sign-in">
              Quick start
            </Link>
          </div>
        </div>
      </header>
      <main className={styles.features}>
        <div className="container">
          <div className="row">
            {features.map((f) => (
              <FeatureCard key={f.title} {...f} />
            ))}
          </div>
        </div>
      </main>
    </Layout>
  );
}
