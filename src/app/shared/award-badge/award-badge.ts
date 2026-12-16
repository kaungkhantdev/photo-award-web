import { Component, computed, input } from '@angular/core';

export type AwardPlace = 'gold' | 'silver' | 'bronze' | 'honorable';
export type AwardBadgeSize = 'lg' | 'md' | 'sm' | 'xs';

const LABELS: Record<AwardPlace, string> = {
  gold: 'Gold',
  silver: 'Silver',
  bronze: 'Bronze',
  honorable: 'Honourable mention',
};

function n2(v: number): number {
  return Math.round(v * 100) / 100;
}

/* A sawtooth seal: n teeth around (60,60). */
function sealPath(rOut: number, rIn: number, n: number): string {
  let d = '';
  for (let i = 0; i < n * 2; i++) {
    const r = i % 2 ? rIn : rOut;
    const a = (Math.PI * i) / n - Math.PI / 2;
    d += (i ? 'L' : 'M') + n2(60 + r * Math.cos(a)) + ' ' + n2(60 + r * Math.sin(a));
  }
  return d + 'Z';
}

/* The wreath, worked out once for every badge on the page. The left branch
   rises from the bottom of the badge to its shoulder; each leaf grows forward
   along the stem, one tilted out and one in. The right branch is the left
   reflected across x = 60 — a point moves to 120 - x and a direction at angle
   φ turns to 180 - φ, and since a leaf is symmetric about its own axis that is
   the whole reflection. Computing both halves here rather than mirroring with
   <use> keeps the badge free of a second id to reference. */
const LAUREL = (() => {
  const r = 38;
  const from = 110;
  const to = 220;
  const at = (deg: number): [number, number] => {
    const a = (deg * Math.PI) / 180;
    return [n2(60 + r * Math.cos(a)), n2(60 + r * Math.sin(a))];
  };
  const leaves: string[] = [];
  const leaf = (x: number, y: number, angle: number) => {
    leaves.push(`translate(${x} ${y}) rotate(${n2(angle)})`);
    leaves.push(`translate(${n2(120 - x)} ${y}) rotate(${n2(180 - angle)})`);
  };
  for (let i = 0; i < 8; i++) {
    const deg = 116 + i * 14;
    const [x, y] = at(deg);
    leaf(x, y, deg + 52);
    leaf(x, y, deg + 122);
  }
  const [sx, sy] = at(from);
  const [ex, ey] = at(to);
  leaf(ex, ey, to + 90);
  const stems = [
    `M${sx} ${sy}A${r} ${r} 0 0 1 ${ex} ${ey}`,
    `M${n2(120 - sx)} ${sy}A${r} ${r} 0 0 0 ${n2(120 - ex)} ${ey}`,
  ];
  return { leaves, stems };
})();

const SEAL = sealPath(56, 51, 36);

/* Gradient ids must be unique on the page: thirty badges share one document,
   and an id defined twice resolves to whichever copy came first — the wrong
   metal, or nothing if that copy is not rendered. */
let seq = 0;

/**
 * The rosette a winner wears. Gold, silver and bronze are a toothed seal with
 * ribbon tails; an honourable mention is the flat wreath on a white medallion,
 * so a mention never passes for a medal at a glance. Size is a class on the
 * host, so the artwork scales with whatever width the layout gives it.
 *
 * Announced as one image ("Gold award"). Where the place is already written
 * beside it, put aria-hidden="true" on the element so it is not read twice.
 */
@Component({
  selector: 'app-award-badge',
  styleUrl: './award-badge.css',
  templateUrl: './award-badge.html',
  host: {
    '[class]': '"award-" + place() + " award-badge-" + size()',
  },
})
export class AwardBadge {
  readonly place = input.required<AwardPlace>();
  readonly size = input<AwardBadgeSize>('md');

  protected readonly uid = `award-${++seq}`;
  protected readonly seal = SEAL;
  protected readonly leaves = LAUREL.leaves;
  protected readonly stems = LAUREL.stems;
  protected readonly leafPath = 'M0 0Q4.6 -2.7 9.2 0Q4.6 2.7 0 0';
  protected readonly crown = 'M51.5 31V23l4.4 3.6L60 20.5l4.1 6.1 4.4-3.6V31Z';

  protected readonly word = computed(() => LABELS[this.place()].toUpperCase());
  protected readonly label = computed(() =>
    this.place() === 'honorable' ? LABELS.honorable : `${LABELS[this.place()]} award`,
  );

  protected ref(part: string): string {
    return `url(#${this.uid}-${part})`;
  }
}
