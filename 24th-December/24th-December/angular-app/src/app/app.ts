import { Component, computed, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Employee } from './employee/employee';
import { FormsModule } from '@angular/forms';
import { Compcomm, MarksData } from './compcomm/compcomm';

@Component({
  imports: [FormsModule, RouterOutlet, Employee, Compcomm],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  private readonly initialMarks: MarksData = {
    math: 75,
    science: 80,
    english: 85,
  };

  studentName = signal('Arjun Kumar');
  marks = signal<MarksData>({ ...this.initialMarks });

  readonly maxMarks = 300;

  totalMarks = computed(
    () => this.marks().math + this.marks().science + this.marks().english
  );

  percentage = computed(() =>
    ((this.totalMarks() / this.maxMarks) * 100).toFixed(2)
  );

  isPassed = computed(() => Number(this.percentage()) >= 40);

  handleMarksChange(updated: MarksData) {
    this.marks.set(updated);
  }

  handleResetMarks() {
    this.marks.set({ ...this.initialMarks });
  }
    // name = 'Rahul Sharma';
    // salary = 85000;
    // department = 'IT';

    // updateSalary(newSalary: number) {
    //   this.salary = newSalary;
    // }
}
