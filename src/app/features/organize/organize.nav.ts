import { NavSection } from '../../shared/rail-nav/rail-nav';

export const ORGANIZE_NAV: readonly NavSection[] = [
  {
    heading: 'Workspace',
    items: [
      { label: 'Overview', link: '/console/organize', icon: 'home', exact: true },
      {
        label: 'Submissions',
        link: '/console/organize/submissions',
        icon: 'submission',
        countKey: 'submissions',
      },
      { label: 'Judging Room', link: '/console/organize/judging-room', icon: 'layers' },
      { label: 'Results', link: '/console/organize/result', icon: 'trophy' },
    ],
  },
  {
    heading: 'Manage',
    items: [
      { label: 'Judges', link: '/console/organize/judge', icon: 'user' },
      { label: 'Entrants', link: '/console/organize/entrant', icon: 'camera' },
      { label: 'Payments', link: '/console/organize/payment', icon: 'wallet' },
      { label: 'Categories', link: '/console/organize/category', icon: 'star' },
      { label: 'History', link: '/console/organize/history', icon: 'activity' },
      { label: 'Settings', link: '/console/organize/setting', icon: 'setting' },
    ],
  },
];
