import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Icon, provideIcons } from './icon';

describe('Icon', () => {
  let fixture: ComponentFixture<Icon>;
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Icon],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideIcons()],
    }).compileComponents();

    fixture = TestBed.createComponent(Icon);
    http = TestBed.inject(HttpTestingController);
  });

  it('loads icons/<name>.svg and draws it as a decorative icon', async () => {
    fixture.componentRef.setInput('name', 'info');
    fixture.detectChanges();

    http.expectOne('icons/info.svg').flush(
      '<svg viewBox="0 0 24 24"><path d="M1 1"/><path d="M2 2"/><path d="M3 3"/></svg>',
    );
    await fixture.whenStable();

    const icon: HTMLElement = fixture.nativeElement.querySelector('mat-icon');
    expect(icon.getAttribute('aria-hidden')).toBe('true');
    expect(icon.querySelectorAll('svg path').length).toBe(3);
    http.verify();
  });
});
