import { Component, computed, input } from '@angular/core';

export type StepState = 'done' | 'current' | 'pending';

const STATUS: Record<StepState, string> = {
  done: 'Completed',
  current: 'In progress',
  pending: 'Pending',
};

/**
 * A row of stages: a track of dots joined by lines, and under each dot
 * "Step n", its name and its state in words — so the state never rests on
 * colour alone. Done stages carry a tick, the current one is a ringed dot,
 * the rest are plain.
 *
 * `current` is the 0-based index of the stage in progress: stages before it
 * are done, -1 means none is reached yet, steps.length means all are done.
 *
 *   <app-stepper [steps]="['Submitted', 'In review', 'Decision']" [current]="1"
 *                size="sm" label="Submission progress" />
 */
@Component({
  selector: 'app-stepper',
  styleUrl: './stepper.css',
  templateUrl: './stepper.html',
})
export class Stepper {
  readonly steps = input.required<readonly string[]>();
  readonly current = input.required<number>();
  /** 'sm' on an entry card, where it shares the width with the card's text. */
  readonly size = input<'md' | 'sm'>('md');
  /** Names the list for a screen reader, e.g. "Submission progress". */
  readonly label = input<string>();

  protected readonly items = computed(() =>
    this.steps().map((name, i) => {
      const state: StepState =
        i < this.current() ? 'done' : i === this.current() ? 'current' : 'pending';
      return { name, state, status: STATUS[state], last: i === this.steps().length - 1 };
    }),
  );
}
