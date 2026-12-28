import { ComponentFixture, TestBed } from '@angular/core/testing';
import { JudgingRoom } from './judging-room';

describe('JudgingRoom', () => {
  let component: JudgingRoom;
  let fixture: ComponentFixture<JudgingRoom>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JudgingRoom],
    }).compileComponents();

    fixture = TestBed.createComponent(JudgingRoom);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
