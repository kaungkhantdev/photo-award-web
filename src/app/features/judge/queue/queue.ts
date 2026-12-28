import { Component, ElementRef, afterNextRender, inject, viewChild } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NgTemplateOutlet } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { map } from 'rxjs';

const FILTERS = ['todo', 'scored', 'shortlisted', 'all'];

/**
 * The judge's queue: one page that only lists. Choosing an entry opens it on
 * its own page with the scorecard, so a juror is either choosing or judging,
 * never both at once.
 *
 * The entries are static, written out in the template. This class holds only
 * what the address says: which pile, which page, and the entry the juror has
 * just come back from.
 */
@Component({
  imports: [RouterLink, NgTemplateOutlet, MatButtonModule, MatPaginatorModule],
  selector: 'app-queue',
  styleUrl: './queue.css',
  templateUrl: './queue.html',
})
export class Queue {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly query = this.route.queryParamMap;

  /** ?filter=, or the review pile when it is missing or unknown. */
  protected readonly filter = toSignal(
    this.query.pipe(map((p) => (FILTERS.includes(p.get('filter') ?? '') ? p.get('filter')! : 'todo'))),
    { initialValue: 'todo' },
  );

  /** The entry the juror has just come back from, so its tile is marked. */
  protected readonly from = toSignal(this.query.pipe(map((p) => p.get('from'))), { initialValue: null });

  /* Twelve to a page, as the ui-kit's queue and its organize tables. */
  protected readonly pageSize = 12;

  /** ?page=, counted from 1 like the ui-kit's, so the two apps share links. */
  private readonly page = toSignal(this.query.pipe(map((p) => parseInt(p.get('page') ?? '', 10))), {
    initialValue: NaN,
  });

  private readonly pileHead = viewChild<ElementRef<HTMLElement>>('pileHead');

  /** MatPaginator counts from 0; clamped, so an old link past the end shows the last page. */
  protected pageIndex(length: number) {
    const count = Math.max(1, Math.ceil(length / this.pageSize));
    const page = this.page() >= 1 ? this.page() : 1;
    return Math.min(page, count) - 1;
  }

  /** A page is an address, like the pile: the back button returns to it. */
  protected onPage(e: PageEvent) {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { page: e.pageIndex > 0 ? e.pageIndex + 1 : null, from: null },
      queryParamsHandling: 'merge',
    });
    this.pileHead()?.nativeElement.scrollIntoView?.({ block: 'start' });
  }

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef);
    afterNextRender(() => {
      // Back from an entry: put it in front of the juror and give it focus, so
      // the keyboard carries on from where they were, not from the top.
      const tile = host.nativeElement.querySelector<HTMLElement>('.entry-tile.active');
      if (!tile) return;
      tile.scrollIntoView?.({ block: 'center' });
      tile.focus({ preventScroll: true });
    });
  }
}
