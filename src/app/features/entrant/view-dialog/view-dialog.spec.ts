import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideIcons } from '../../../shared/icon/icon';
import { ViewDialog } from './view-dialog';

describe('ViewDialog', () => {
  let component: ViewDialog;
  let fixture: ComponentFixture<ViewDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewDialog],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideIcons()],
    }).compileComponents();

    fixture = TestBed.createComponent(ViewDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
