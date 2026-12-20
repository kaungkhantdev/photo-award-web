import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Guide } from './guide';

describe('Guide', () => {
  let component: Guide;
  let fixture: ComponentFixture<Guide>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Guide],
    }).compileComponents();

    fixture = TestBed.createComponent(Guide);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('leads each criterion with its weight, from the same rubric the scorecard uses', () => {
    const items = [...(fixture.nativeElement as HTMLElement).querySelectorAll('[aria-label="Criteria and their weights"] li')];
    expect(items.map((li) => li.textContent!.replace(/\s+/g, ' ').trim().slice(0, 3))).toEqual(['40%', '35%', '25%']);
    expect((fixture.nativeElement as HTMLElement).querySelector('[data-worked-example]')!.textContent)
      .toBe('Score 8 for visual impact, 6 for originality and 9 for category fit, and the picture lands at 7.5 out of 10.');
  });
});
