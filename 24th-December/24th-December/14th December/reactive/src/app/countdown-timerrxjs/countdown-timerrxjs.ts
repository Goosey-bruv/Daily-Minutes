import { Component, signal, OnDestroy,computed } from '@angular/core';
import { Subscription, interval } from 'rxjs';

@Component({
  imports: [],
  selector: 'app-countdown-timerrxjs',
  styleUrl: './countdown-timerrxjs.css',
  templateUrl: './countdown-timerrxjs.html',
})
export class CountdownTimerrxjs implements OnDestroy {
  readonly initialSeconds = 10;

  timeLeft = signal(this.initialSeconds);
  status = signal('Ready to start');
  isRunning = signal(false);

  private timerSub?: Subscription;

  // Automatically recalculates whenever timeLeft() changes
  formattedTime = computed(() => {
    const total = this.timeLeft();
    const minutes = Math.floor(total / 60);
    const seconds = total % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  });

  startTimer(): void {
    if (this.isRunning() || this.timeLeft() === 0) return;

    this.isRunning.set(true);
    this.status.set('Timer running...');

    this.timerSub = interval(1000).subscribe(() => {
      if (this.timeLeft() > 1) {
        this.timeLeft.update(t => t - 1);
      } else {
        this.timeLeft.set(0);
        this.status.set("Time's up!");
        this.stopSubscription();
      }
    });
  }

  stopTimer(): void {
    if (!this.isRunning()) return;

    this.stopSubscription();
    this.status.set('Timer paused');
  }

  resetTimer(): void {
    this.stopSubscription();
    this.timeLeft.set(this.initialSeconds);
    this.status.set('Ready to start');
  }

  private stopSubscription(): void {
    this.timerSub?.unsubscribe();
    this.isRunning.set(false);
  }

  ngOnDestroy(): void {
    this.stopSubscription();
  }
}
