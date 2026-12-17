import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Stepper } from './stepper';

describe('Stepper', () => {
  let fixture: ComponentFixture<Stepper>;

  const render = async (current: number) => {
    fixture.componentRef.setInput('steps', ['Submitted', 'In review', 'Decision']);
    fixture.componentRef.setInput('current', current);
    fixture.componentRef.setInput('label', 'Submission progress');
    await fixture.whenStable();
    const items = [...fixture.nativeElement.querySelectorAll('li')] as HTMLElement[];
    return items.map((li) => li.querySelector('.stepper-status')!.textContent!.trim());
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Stepper] }).compileComponents();
    fixture = TestBed.createComponent(Stepper);
  });

  it('marks stages before current done, current in progress, the rest pending', async () => {
    expect(await render(1)).toEqual(['Completed', 'In progress', 'Pending']);
    const current = fixture.nativeElement.querySelector('[aria-current="step"]');
    expect(current.querySelector('.stepper-title').textContent).toBe('In review');
    expect(fixture.nativeElement.querySelector('ol').getAttribute('aria-label')).toBe('Submission progress');
  });

  it('reads every stage as pending before the first, and done after the last', async () => {
    expect(await render(-1)).toEqual(['Pending', 'Pending', 'Pending']);
    expect(await render(3)).toEqual(['Completed', 'Completed', 'Completed']);
    expect(fixture.nativeElement.querySelector('[aria-current]')).toBeNull();
  });

  it('draws a line out of every stage but the last', async () => {
    await render(1);
    expect(fixture.nativeElement.querySelectorAll('.stepper-line').length).toBe(2);
  });
});
