import { NavSection } from '../../shared/rail-nav/rail-nav';

export const JUDGE_NAV: readonly NavSection[] = [
  {
    heading: 'Judging',
    items: [
      { label: 'Review queue', link: '/console/judge/queue', icon: 'layers' },
      {
        label: 'My shortlist',
        link: '/console/judge/shortlist',
        icon: 'star',
        countKey: 'starred',
      },
      { label: 'Scoring guide', link: '/console/judge/guide', icon: 'info' },
    ],
  },
];
