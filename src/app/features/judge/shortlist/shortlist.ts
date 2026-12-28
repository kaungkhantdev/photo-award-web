import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toast } from '../../../shared/toast/toast';

/**
 * The juror's starred pictures, written out in the template on the queue's own
 * tile. Taking a star off hides that tile for this visit only: the page is
 * static, and nothing is written anywhere.
 */
@Component({
  imports: [RouterLink],
  selector: 'app-shortlist',
  styleUrl: './shortlist.css',
  templateUrl: './shortlist.html',
})
export class Shortlist {
  private readonly toast = inject(Toast);

  /** Ids taken off during this visit. */
  protected readonly removed = signal<ReadonlySet<string>>(new Set());

  protected remove(id: string, title: string) {
    this.removed.update((s) => new Set(s).add(id));
    this.toast.show(`“${title}” removed from your shortlist.`, 'info');
  }
}
