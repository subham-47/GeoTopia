import type { IconName } from '../components/Icon';

export type NavStatus = 'live' | 'soon';
export type NavGroupLayout = 'practice' | 'tiles' | 'list';

export interface NavItem {
  id: string;
  label: string;
  description: string;
  icon: IconName;
  href: string | null;
  status: NavStatus;
  external: boolean;
  action?: 'feedback';
  /** Optional identifier/year line rendered in JetBrains Mono */
  meta?: string;
}

export interface NavGroup {
  id: 'practice' | 'labs' | 'reference' | 'more';
  label: string;
  layout: NavGroupLayout;
  items: NavItem[];
}

export const NAV_GROUPS: NavGroup[] = [
  {
    id: 'practice',
    label: 'Practice',
    layout: 'practice',
    items: [
      {
        id: 'pyq-studio',
        label: 'PYQ Studio',
        description: 'Option-by-option explanations and diagrams',
        meta: 'GATE GG · UPSC GSI · 2023–2026',
        icon: 'pyq',
        href: '/pyq/',
        status: 'live',
        external: true,
      },
      {
        id: 'topic-quiz',
        label: 'Topic Quiz',
        description: 'Subject-wise geology practice drills',
        icon: 'quiz',
        href: '/quiz',
        status: 'live',
        external: false,
      },
      {
        id: 'mock-test',
        label: 'Mock Test',
        description: 'Timed full-length exam simulation',
        icon: 'mock-test',
        href: null,
        status: 'soon',
        external: false,
      },
    ],
  },
  {
    id: 'labs',
    label: 'Labs',
    layout: 'tiles',
    items: [
      {
        id: 'crystal-lab',
        label: 'Crystal Lab',
        description: '3D symmetry & stereonet',
        icon: 'crystal',
        href: '/lab/crystallography',
        status: 'live',
        external: false,
      },
      {
        id: 'qapf-lab',
        label: 'QAPF Lab',
        description: 'Igneous IUGS plotter',
        icon: 'qapf',
        href: '/lab/petrology/qapf',
        status: 'live',
        external: false,
      },
      {
        id: 'microscope',
        label: 'Microscope',
        description: 'Optical thin sections',
        icon: 'microscope',
        href: '/lab/microscope',
        status: 'live',
        external: false,
      },
      {
        id: 'petrology',
        label: 'Petrology',
        description: 'Rock & phase tools',
        icon: 'petrology',
        href: '/lab/petrology',
        status: 'live',
        external: false,
      },
    ],
  },
  {
    id: 'reference',
    label: 'Reference',
    layout: 'list',
    items: [
      {
        id: 'timescale',
        label: 'Geologic Time Scale',
        description: 'Interactive Hadean to Holocene chart',
        icon: 'timescale',
        href: '/timescale',
        status: 'live',
        external: false,
      },
      {
        id: 'mineral-database',
        label: 'Mineral Database',
        description: 'Properties, formulas and optics',
        icon: 'minerals',
        href: '/database',
        status: 'live',
        external: false,
      },
    ],
  },
  {
    id: 'more',
    label: 'More',
    layout: 'list',
    items: [
      {
        id: 'feedback',
        label: 'Send feedback',
        description: 'Report an issue or suggest a topic',
        icon: 'feedback',
        href: null,
        action: 'feedback',
        status: 'live',
        external: false,
      },
      {
        id: 'about',
        label: 'About',
        description: 'About GeoTopia and our sources',
        icon: 'about',
        href: null,
        status: 'soon',
        external: false,
      },
    ],
  },
];
