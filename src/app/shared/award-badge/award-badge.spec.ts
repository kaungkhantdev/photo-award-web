import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AwardBadge } from './award-badge';

describe('AwardBadge', () => {
  let fixture: ComponentFixture<AwardBadge>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AwardBadge],
    }).compileComponents();

    fixture = TestBed.createComponent(AwardBadge);
  });

  it('draws a medal named for its place', async () => {
    fixture.componentRef.setInput('place', 'silver');
    await fixture.whenStable();
    const host: HTMLElement = fixture.nativeElement;
    const svg = host.querySelector('svg')!;
    expect(svg.getAttribute('aria-label')).toBe('Silver award');
    expect(svg.textContent).toContain('SILVER');
    expect(host.classList).toContain('award-silver');
    expect(host.classList).toContain('award-badge-md');
  });

  it('draws an honourable mention as the flat wreath, without ribbon gradients', async () => {
    fixture.componentRef.setInput('place', 'honorable');
    fixture.componentRef.setInput('size', 'sm');
    await fixture.whenStable();
    const host: HTMLElement = fixture.nativeElement;
    expect(host.querySelector('svg')!.getAttribute('aria-label')).toBe('Honourable mention');
    expect(host.querySelector('linearGradient')).toBeNull();
    expect(host.classList).toContain('award-badge-sm');
  });

  it('gives every badge its own gradient ids', async () => {
    fixture.componentRef.setInput('place', 'gold');
    await fixture.whenStable();
    const other = TestBed.createComponent(AwardBadge);
    other.componentRef.setInput('place', 'gold');
    await other.whenStable();
    const a = fixture.nativeElement.querySelector('linearGradient')!.id;
    const b = other.nativeElement.querySelector('linearGradient')!.id;
    expect(a).not.toBe(b);
  });
});
