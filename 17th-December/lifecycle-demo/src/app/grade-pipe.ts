import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'grade',
  standalone: true
})
export class GradePipe implements PipeTransform {
  transform(marks: number): string {
    if (marks < 0 || marks > 100 || marks === null || marks === undefined) {
      return 'Invalid Score';
    }
    if (marks >= 90) return 'Excellent';
    if (marks >= 75) return 'Very Good';
    if (marks >= 60) return 'Good';
    if (marks >= 40) return 'Average';
    return 'Poor';
  }
}
