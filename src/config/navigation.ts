export type NavIconKey =
  | 'pyq'
  | 'quiz'
  | 'crystal'
  | 'qapf'
  | 'microscope'
  | 'petrology'
  | 'timescale'
  | 'database';

export interface NavItem {
  id: string;
  label: string;
  subtitle: string;
  href: string;
  icon: NavIconKey;
  external?: boolean;
  badges?: string[];
  status: 'live' | 'soon';
}

export const EXAM_FEATURED: NavItem = {
  id: 'pyq-studio',
  label: 'PYQ Studio',
  subtitle: 'Option-by-option explanations & diagrams',
  href: '/pyq/',
  icon: 'pyq',
  external: true,
  badges: ['GATE GG 2023–26', 'UPSC GSI'],
  status: 'live',
};

export const EXAM_SECONDARY: NavItem[] = [
  {
    id: 'topic-quiz',
    label: 'Topic Quiz',
    subtitle: 'Quick subject-wise drills',
    href: '/quiz',
    icon: 'quiz',
    status: 'live',
  },
];

export const LAB_TILES: NavItem[] = [
  {
    id: 'crystal-lab',
    label: 'Crystal Lab',
    subtitle: '3D symmetry & stereonet',
    href: '/lab/crystallography',
    icon: 'crystal',
    status: 'live',
  },
  {
    id: 'qapf-lab',
    label: 'QAPF Lab',
    subtitle: 'Igneous IUGS plotter',
    href: '/lab/petrology/qapf',
    icon: 'qapf',
    status: 'live',
  },
  {
    id: 'microscope',
    label: 'Microscope',
    subtitle: 'Optical thin sections',
    href: '/lab/microscope',
    icon: 'microscope',
    status: 'live',
  },
  {
    id: 'petrology-lab',
    label: 'Petrology',
    subtitle: 'Rock & phase tools',
    href: '/lab/petrology',
    icon: 'petrology',
    status: 'live',
  },
];

export const REFERENCE_ITEMS: NavItem[] = [
  {
    id: 'timescale',
    label: 'Geologic Time Scale',
    subtitle: 'Interactive Hadean to Holocene chart',
    href: '/timescale',
    icon: 'timescale',
    status: 'live',
  },
  {
    id: 'mineral-db',
    label: 'Mineral Database',
    subtitle: 'Properties, formulas & optics',
    href: '/database',
    icon: 'database',
    status: 'live',
  },
];
