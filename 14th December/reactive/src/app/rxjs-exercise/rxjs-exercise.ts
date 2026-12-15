import { Component, OnDestroy, signal } from '@angular/core';
import { of, from, interval, Subscription } from 'rxjs';
import { map, filter, take } from 'rxjs/operators';

@Component({
  selector: 'app-rxjs-exercise',
  standalone: true,
  imports: [],
  templateUrl: './rxjs-exercise.html'
})
export class RxjsExercise implements OnDestroy {
  // Signals to hold the emitted output for each exercise
  squaresResult = signal<number[]>([]);
  highSalariesResult = signal<number[]>([]);
  tenNumbersResult = signal<number[]>([]);
  multiplesOfFiveResult = signal<number[]>([]);
  evenSquaresResult = signal<number[]>([]);

  private subs: Subscription[] = [];

  // 1. Use of() and map() to calculate the square of five numbers
  runExercise1(): void {
    const result: number[] = [];
    of(1, 2, 3, 4, 5)
      .pipe(map(num => num * num))
      .subscribe(sq => result.push(sq));

    this.squaresResult.set(result);
  }

  // 2. Use filter() to display only salaries greater than ₹50,000
  runExercise2(): void {
    const salaries = [35000, 52000, 48000, 75000, 50000, 90000];
    const result: number[] = [];

    from(salaries)
      .pipe(filter(salary => salary > 50000))
      .subscribe(sal => result.push(sal));

    this.highSalariesResult.set(result);
  }

  // 3. Use interval() and take() to generate ten numbers
  runExercise3(): void {
    this.tenNumbersResult.set([]);
    const sub = interval(1000)
      .pipe(take(10))
      .subscribe(val => {
        this.tenNumbersResult.update(list => [...list, val]);
      });

    this.subs.push(sub);
  }

  // 4. Generate multiples of 5 every second and stop after ten emissions
  runExercise4(): void {
    this.multiplesOfFiveResult.set([]);
    const sub = interval(1000)
      .pipe(
        map(n => (n + 1) * 5), // 5, 10, 15, ... 50 (use n * 5 if starting at 0)
        take(10)
      )
      .subscribe(val => {
        this.multiplesOfFiveResult.update(list => [...list, val]);
      });

    this.subs.push(sub);
  }

  // 5. Generate numbers every second, filter out odd numbers, square them, stop after 5 emissions
  runExercise5(): void {
    this.evenSquaresResult.set([]);
    const sub = interval(1000)
      .pipe(
        filter(n => n % 2 === 0), // Keep only even numbers (filter out odd)
        map(even => even * even), // Square them
        take(5)                   // Placed AFTER filter so it stops after 5 successful emissions
      )
      .subscribe(val => {
        this.evenSquaresResult.update(list => [...list, val]);
      });

    this.subs.push(sub);
  }

  ngOnDestroy(): void {
    this.subs.forEach(s => s.unsubscribe());
  }
}