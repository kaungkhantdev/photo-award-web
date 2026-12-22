import { NavSection } from '../../shared/rail-nav/rail-nav';

/* The entrant portal's rail. Links follow entrant.routes.ts, mounted under
   /organize. "My season" is the portal's home, so it is exact — otherwise it
   would stay active on every entrant page. */
export const ENTRANT_NAV: readonly NavSection[] = [
  {
    heading: 'Your season',
    items: [
      { label: 'My season', link: '/organize/entrant', icon: 'home', exact: true },
      { label: 'My entries', link: '/organize/entrant/entry', icon: 'image', countKey: 'mine' },
      { label: 'How to enter', link: '/organize/entrant/guide', icon: 'info' },
    ],
  },
];
