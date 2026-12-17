import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter, Router } from '@angular/router';
import { provideIcons } from '../icon/icon';
import { NavSection, RailNav } from './rail-nav';

@Component({ template: '' })
class Blank {}

const SECTIONS: NavSection[] = [
  {
    heading: 'Your season',
    items: [
      { label: 'Home', link: '/p', icon: 'home', exact: true },
      { label: 'Entries', link: '/p/entry', icon: 'image', countKey: 'mine' },
      { label: 'Guide', link: '/p/guide', icon: 'info' },
    ],
  },
];

describe('RailNav', () => {
  let fixture: ComponentFixture<RailNav>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RailNav],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideIcons(),
        provideRouter([
          { path: 'p', component: Blank },
          { path: 'p/entry', component: Blank },
          { path: 'p/guide', component: Blank },
        ]),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(RailNav);
    fixture.componentRef.setInput('sections', SECTIONS);
    fixture.componentRef.setInput('counts', { mine: 2 });
  });

  const links = () => [...fixture.nativeElement.querySelectorAll('a')] as HTMLAnchorElement[];

  it('draws a link, icon and label for every item, and the badge only where counted', async () => {
    await fixture.whenStable();
    expect(links().map((a) => a.getAttribute('href'))).toEqual(['/p', '/p/entry', '/p/guide']);
    expect(fixture.nativeElement.querySelectorAll('app-icon').length).toBe(3);
    expect(fixture.nativeElement.querySelectorAll('.nav-count').length).toBe(1);
  });

  it('marks only the current page active, and the exact home link only on itself', async () => {
    await TestBed.inject(Router).navigateByUrl('/p/entry');
    await fixture.whenStable();
    const active = links().filter((a) => a.classList.contains('active'));
    expect(active.map((a) => a.textContent?.trim())).toEqual(['Entries2']);
    expect(active[0].getAttribute('aria-current')).toBe('page');
  });
});
