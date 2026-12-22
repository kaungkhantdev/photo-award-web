import { Component, viewChild, inject, DestroyRef, computed } from '@angular/core';
import { MatSidenav, MatSidenavModule } from '@angular/material/sidenav';
import { BreakpointObserver } from '@angular/cdk/layout';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { Logo } from '../../../shared/logo/logo';
import { MatButton } from '@angular/material/button';
import { NavSection, RailNav } from '../../../shared/rail-nav/rail-nav';
import { ENTRANT_NAV } from '../../../features/entrant/entrant.nav';
import { JUDGE_NAV } from '../../../features/judge/judge.nav';
import { ORGANIZE_NAV } from '../../../features/organize/organize.nav';

const DOCKED = '(min-width: 1024px)'; // Tailwind's lg

const PORTALS: Record<string, { name: string; nav: readonly NavSection[] }> = {
  entrant: { name: 'Entrant portal', nav: ENTRANT_NAV },
  judge: { name: 'Judge workspace', nav: JUDGE_NAV },
  organize: { name: 'Management organize', nav: ORGANIZE_NAV}
};

@Component({
  imports: [MatSidenavModule, RouterLink, RouterOutlet, Logo, MatButton, RailNav],
  selector: 'app-main',
  styleUrl: './main.css',
  templateUrl: './main.html',
})
export class Main {
  private readonly rail = viewChild.required(MatSidenav);
  private readonly breakpoints = inject(BreakpointObserver);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  /** True from 1024px up: the rail is docked and open, and has no buttons. */
  protected readonly desktop = toSignal(
    this.breakpoints.observe(DOCKED).pipe(map((s) => s.matches)),
    { initialValue: this.breakpoints.isMatched(DOCKED) },
  );

  private readonly url = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  // "/organize/entrant/entries?x=1" → ["", "organize", "entrant", "entries"]
  private readonly segments = computed(() => this.url().split(/[?#]/)[0].split('/'));

  protected readonly currentUri = computed(() => this.segments()[2] ?? ''); // "entrant"
  protected readonly activeUri = computed(() => this.segments()[3] ?? ''); // "entries", or "" on the dashboard

  // replace the existing nav computed with these two
  protected readonly portal = computed(() => PORTALS[this.currentUri()]);
  protected readonly nav = computed(() => this.portal()?.nav ?? []);

  ngOnInit() {
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((event: NavigationEnd) => {
        if (!this.desktop()) this.rail().close();
      });
  }

  protected readonly console = console;
}
