import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { Queue } from './queue';

describe('Queue', () => {
  let harness: RouterTestingHarness;
  const tiles = () => [...harness.routeNativeElement!.querySelectorAll<HTMLAnchorElement>('.entry-tile')];
  const activePill = () => harness.routeNativeElement!.querySelector('a.chip-toggle[aria-current="page"]');
  const range = () => harness.routeNativeElement!.querySelector('.mat-mdc-paginator-range-label')?.textContent?.trim();

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [provideRouter([{ path: 'organize/judge/queue', component: Queue }])],
    });
    harness = await RouterTestingHarness.create('/organize/judge/queue');
  });

  it('opens on the review pile, each tile linking to its own entry page', () => {
    expect(activePill()?.textContent).toContain('To review');
    expect(tiles().length).toBe(11);
    expect(tiles()[0].getAttribute('href')).toBe('/organize/judge/queue/entry_2026_43?filter=todo');
  });

  it('shows the first page of each pile: scored best first, the shortlist all starred', async () => {
    await harness.navigateByUrl('/console/judge/queue?filter=scored');
    expect(activePill()?.textContent).toContain('Scored');
    expect(tiles().length).toBe(12);
    const marks = tiles().map((t) => parseFloat(t.querySelector('.chip')!.textContent!));
    expect(marks).toEqual([...marks].sort((a, b) => b - a));
    expect(range()).toBe('1 – 12 of 29');

    await harness.navigateByUrl('/console/judge/queue?filter=shortlisted');
    expect(tiles().length).toBe(6);
    expect(tiles().every((t) => t.getAttribute('aria-label')!.endsWith(', shortlisted'))).toBe(true);

    await harness.navigateByUrl('/console/judge/queue?filter=all');
    expect(tiles().length).toBe(12);
    expect(range()).toBe('1 – 12 of 40');
  });

  it('carries the page in the address, clamped to the pile', async () => {
    await harness.navigateByUrl('/console/judge/queue?filter=all&page=4');
    expect(range()).toBe('37 – 40 of 40');
    await harness.navigateByUrl('/console/judge/queue?filter=all&page=9');
    expect(range()).toBe('37 – 40 of 40');
  });

  it('marks the entry the juror came back from', async () => {
    await harness.navigateByUrl('/console/judge/queue?filter=todo&from=entry_2026_97');
    expect(harness.routeNativeElement!.querySelector('.entry-tile.active')?.textContent).toContain('Cold Signal');
  });
});
