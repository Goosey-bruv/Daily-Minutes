import { TestBed, ComponentFixture } from '@angular/core/testing';
import { Counter } from './counter';
import { describe, it, expect, beforeEach } from 'vitest';
import { By } from '@angular/platform-browser';
import { count } from 'rxjs';

describe('Counter Component', () => {

  let component: Counter;
  let fixture: ComponentFixture<Counter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Counter]
    }).compileComponents();

    fixture = TestBed.createComponent(Counter);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // 1. Component creation
  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  // 2. Check initial temperature
  it('should have an initial temperature of 24', () => {
    expect(component.count()).toBe(24);
  });

  // 3. Call increase()
  it('should increase temperature to 25 when increase() is called', () => {
    component.increment();
    expect(component.count()).toBe(25);
  });

  // 4. Call decrease()
  it('should decrease temperature to 23 when decrease() is called', () => {
    component.decrement();
    expect(component.count()).toBe(23);
  });

  // 5. Increase twice and reset
  it('should reset temperature to 24 after increasing twice', () => {
    component.increment();
    component.increment();
    component.reset();
    expect(component.count()).toBe(24);
  });

  // 6. Increase when temperature is 30
  it('should remain 30 when increase() is called at maximum temperature', () => {
    component.count.set(30);
    component.increment();
    // expect(component.count).toBe(30);
    expect(component.count()).toBe(30);
  });

  // 7. Decrease when temperature is 16
  it('should remain 16 when decrease() is called at minimum temperature', () => {
    component.count.set(16);
    component.decrement();
    expect(component.count()).toBe(16);
  });

  // 8. Click the Increase button
  it('should display 25°C in HTML when the Increase button is clicked', () => {
    const increaseBtn = fixture.debugElement.query(By.css('#increaseBtn'))?.nativeElement
      ?? fixture.nativeElement.querySelectorAll('button')[0];

    increaseBtn.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('25°C');
  });

  // 9. Click the Decrease button
  it('should display 23°C in HTML when the Decrease button is clicked', () => {
    const decreaseBtn = fixture.debugElement.query(By.css('#decreaseBtn'))?.nativeElement
      ?? fixture.nativeElement.querySelectorAll('button')[1];

    decreaseBtn.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('23°C');
  });

  // 10. Click the Reset button after increasing
  it('should display 24°C in HTML when the Reset button is clicked after increasing', () => {
    const buttons = fixture.nativeElement.querySelectorAll('button');
    const increaseBtn = fixture.debugElement.query(By.css('#increaseBtn'))?.nativeElement ?? buttons[0];
    const resetBtn = fixture.debugElement.query(By.css('#resetBtn'))?.nativeElement ?? buttons[2];

    increaseBtn.click();
    fixture.detectChanges();

    resetBtn.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('24°C');
  });
});
