import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Compcomm } from './compcomm';

describe('Compcomm', () => {
  let component: Compcomm;
  let fixture: ComponentFixture<Compcomm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Compcomm],
    }).compileComponents();

    fixture = TestBed.createComponent(Compcomm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
