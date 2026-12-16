import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Entrant } from './entrant';

describe('Entrant', () => {
  let component: Entrant;
  let fixture: ComponentFixture<Entrant>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Entrant],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Entrant);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
