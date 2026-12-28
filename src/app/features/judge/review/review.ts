import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { TextFieldModule } from '@angular/cdk/text-field';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Toast } from '../../../shared/toast/toast';

type Criterion = 'impact' | 'originality' | 'fit';

/** The rubric's weights, as the template prints them, for the running total. */
const WEIGHTS: Record<Criterion, number> = { impact: 40, originality: 35, fit: 25 };

/**
 * One entry, judged on its own page. The entry itself is static, written out
 * in the template; this class holds only what the juror does here — the
 * marks, the note and the star — and none of it is stored anywhere.
 */
@Component({
  imports: [
    RouterLink,
    TextFieldModule,
    MatButtonModule,
    MatButtonToggleModule,
    MatFormFieldModule,
    MatInputModule,
  ],
  selector: 'app-review',
  styleUrl: './review.css',
  templateUrl: './review.html',
})
export class Review {
  private readonly toast = inject(Toast);
  private readonly router = inject(Router);

  protected readonly scores = signal<Partial<Record<Criterion, number>>>({});
  protected readonly note = signal('');
  protected readonly saved = signal(false);
  protected readonly shortlisted = signal(false);

  /** Every criterion has a mark: only then can the card be saved. */
  protected readonly complete = computed(() =>
    (Object.keys(WEIGHTS) as Criterion[]).every((k) => typeof this.scores()[k] === 'number'),
  );

  /** Weighted over the criteria marked so far, so a half-filled card reads fairly. */
  protected readonly weightedLabel = computed(() => {
    let total = 0;
    let weight = 0;
    for (const [k, w] of Object.entries(WEIGHTS) as [Criterion, number][]) {
      const v = this.scores()[k];
      if (typeof v === 'number') {
        total += v * w;
        weight += w;
      }
    }
    return (weight ? (total / weight).toFixed(1) : '—') + ' / 10';
  });

  protected setScore(key: Criterion, value: number) {
    this.scores.update((s) => ({ ...s, [key]: value }));
  }

  /** A first save moves on to the next entry; changing a saved card stays. */
  protected save() {
    if (!this.complete()) return;
    const again = this.saved();
    this.saved.set(true);
    this.toast.show(`${again ? 'Score updated' : 'Score saved'} · NA-0322 at ${this.weightedLabel()}`);
    if (!again) {
      this.router.navigate(['/console/judge/queue', 'entry_2026_85'], { queryParams: { filter: 'todo' } });
    }
  }

  protected toggleShortlist() {
    const on = !this.shortlisted();
    this.shortlisted.set(on);
    this.toast.show(
      `“A Winter Signal” ${on ? 'added to your shortlist.' : 'removed from your shortlist.'}`,
      on ? 'success' : 'info',
    );
  }
}
