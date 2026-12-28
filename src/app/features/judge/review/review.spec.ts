import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { TestBed } from '@angular/core/testing';
import { Review } from './review';

describe('Review', () => {
  let harness: RouterTestingHarness;
  const el = () => harness.routeNativeElement!;
  const button = (text: string) =>
    [...el().querySelectorAll<HTMLElement>('a, button')].find((b) => b.textContent!.includes(text))!;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [provideRouter([{ path: 'organize/judge/queue/:id', component: Review }])],
    });
    harness = await RouterTestingHarness.create('/organize/judge/queue/entry_2026_43?filter=todo');
  });

  it('shows the entry with its statement on the page', () => {
    expect(el().querySelector('#stage h2')?.textContent).toContain('A Winter Signal');
    expect(el().querySelector('#stage blockquote.statement')?.textContent).toContain('A pause in the movement of a city.');
  });

  it('says where the entry sits in its pile', () => {
    expect(el().querySelector('nav[aria-label="Entry navigation"]')?.textContent).toMatch(/To review\s*·\s*1 of 11/);
    expect((button('← Previous') as HTMLButtonElement).disabled).toBe(true);
    expect(button('Next →').getAttribute('href')).toBe('/organize/judge/queue/entry_2026_85?filter=todo');
  });

  it('keeps Save disabled until every criterion has a mark, then moves on', async () => {
    const save = () => button('Save score') as HTMLButtonElement;
    const groups = el().querySelectorAll('mat-button-toggle-group');
    expect(groups.length).toBe(3);
    expect(save().disabled).toBe(true);

    groups.forEach((g) => (g.querySelectorAll('button')[6] as HTMLButtonElement).click()); // 7 each
    harness.detectChanges();
    expect(save().disabled).toBe(false);
    expect(el().textContent).toContain('7.0 / 10');

    save().click();
    await harness.fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/organize/judge/queue/entry_2026_85?filter=todo');
  });
});
