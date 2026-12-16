import { Component, viewChild, inject, DestroyRef } from '@angular/core';
import { MatSidenav, MatSidenavModule } from '@angular/material/sidenav';
import { BreakpointObserver } from '@angular/cdk/layout';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';

const DOCKED = '(min-width: 1024px)'; // Tailwind's lg

@Component({
  imports: [MatSidenavModule, RouterLink, RouterOutlet],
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

  ngOnInit() {
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => {
        if (!this.desktop()) this.rail().close();
      });
  }
}
