import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Icon, IconName } from '../icon/icon';

export interface NavItem {
  label: string;
  link: string;
  icon: IconName;
  /** Active only on this exact URL — for a portal's home page, whose URL
      every other page in the portal starts with. */
  exact?: boolean;
  /** Key into the `counts` input, for the small badge (e.g. live entries). */
  countKey?: string;
}

export interface NavSection {
  heading: string;
  items: readonly NavItem[];
}

/**
 * The rail's section nav, drawn from a list. Each portal describes its pages
 * in a NavSection[] (see features/entrant/entrant.nav.ts); the active link
 * and its aria-current come from the URL, never from markup.
 */
@Component({
  selector: 'app-rail-nav',
  imports: [RouterLink, RouterLinkActive, Icon],
  styleUrl: './rail-nav.css',
  templateUrl: './rail-nav.html',
})
export class RailNav {
  readonly sections = input.required<readonly NavSection[]>();
  /** Badge values by countKey. A key that is missing shows no badge. */
  readonly counts = input<Record<string, number>>({});
}
