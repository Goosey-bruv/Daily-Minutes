import { TestBed } from '@angular/core/testing';
import { CalcSer } from '../calc-ser';

describe('CalcSer', () => {
  let service: CalcSer;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CalcSer);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
