import { Component, input, output } from '@angular/core';

export interface MarksData {
  math: number;
  science: number;
  english: number;
}

@Component({
  selector: 'app-compcomm',
  standalone: true,
  templateUrl: './compcomm.html',
  styleUrl: './compcomm.css',
})
export class Compcomm {
  studentName = input.required<string>();
  math = input.required<number>();
  science = input.required<number>();
  english = input.required<number>();

  marksChange = output<MarksData>();
  resetMarks = output<void>();

  updateSubject(subject: keyof MarksData, delta: number) {
    const current: MarksData = {
      math: this.math(),
      science: this.science(),
      english: this.english(),
    };

    const nextValue = Math.max(0, Math.min(100, current[subject] + delta));

    this.marksChange.emit({
      ...current,
      [subject]: nextValue,
    });
  }

  onReset() {
    this.resetMarks.emit();
  }
}
