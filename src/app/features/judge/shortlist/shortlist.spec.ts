import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Shortlist } from './shortlist';

describe('Shortlist', () => {
  let fixture: ComponentFixture<Shortlist>;
  const el = () => fixture.nativeElement as HTMLElement;
  const tiles = () => [...el().querySelectorAll<HTMLElement>('.entry-tile')];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Shortlist],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Shortlist);
    await fixture.whenStable();
  });

  it('shows the six starred entries, each opening its entry in the shortlisted pile', () => {
    expect(tiles().length).toBe(6);
    expect(tiles()[0].querySelector('a')!.getAttribute('href'))
      .toBe('/organize/judge/queue/entry_2026_8?filter=shortlisted');
    expect(el().textContent).toContain('6 entries');
  });

  it('takes a star off on this page only', async () => {
    tiles()[0].querySelector('button')!.click();
    await fixture.whenStable();
    expect(tiles().length).toBe(5);
    expect(el().textContent).toContain('5 entries');
  });
});
