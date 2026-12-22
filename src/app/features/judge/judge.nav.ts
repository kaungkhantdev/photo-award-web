import { NavSection } from '../../shared/rail-nav/rail-nav';

export const JUDGE_NAV: readonly NavSection[] = [
  {
    heading: 'Judging',
    items: [
      { label: 'Review queue', link: '/organize/judge/queue', icon: 'layers' },
      {
        label: 'My shortlist',
        link: '/organize/judge/shortlist',
        icon: 'star',
        countKey: 'starred',
      },
      { label: 'Scoring guide', link: '/organize/judge/guide', icon: 'info' },
    ],
  },
];
