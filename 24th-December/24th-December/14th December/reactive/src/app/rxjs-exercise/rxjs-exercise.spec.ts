import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RxjsExercise } from './rxjs-exercise';

describe('RxjsExercise', () => {
  let component: RxjsExercise;
  let fixture: ComponentFixture<RxjsExercise>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RxjsExercise],
    }).compileComponents();

    fixture = TestBed.createComponent(RxjsExercise);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
