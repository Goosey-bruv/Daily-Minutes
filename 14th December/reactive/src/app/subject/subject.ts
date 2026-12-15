import { Component, OnDestroy, signal } from '@angular/core';
import { BehaviorSubject, Subscription } from 'rxjs';

@Component({
  selector: 'app-subject',
  standalone: true,
  imports: [],
  templateUrl: './subject.html'
})
export class SubjectDemo implements OnDestroy {
  // BehaviorSubject holds the initial/latest cart count (0) and emits it immediately to new subscribers
  private cartCountSubject = new BehaviorSubject<number>(0);

  // Signals for template reactivity
  currentCartCount = signal<number>(0);

  sub1Active = signal<boolean>(false);
  sub1Value = signal<number | null>(null);

  sub2Active = signal<boolean>(false);
  sub2Value = signal<number | null>(null);

  logs = signal<string[]>([]);

  private sub1?: Subscription;
  private sub2?: Subscription;

  addProduct(): void {
    const nextCount = this.cartCountSubject.value + 1;
    this.currentCartCount.set(nextCount);
    this.cartCountSubject.next(nextCount);
  }

  removeProduct(): void {
    if (this.cartCountSubject.value === 0) return;
    const nextCount = this.cartCountSubject.value - 1;
    this.currentCartCount.set(nextCount);
    this.cartCountSubject.next(nextCount);
  }

  toggleSubscriber1(): void {
    if (this.sub1Active()) {
      this.sub1?.unsubscribe();
      this.sub1Active.set(false);
      this.sub1Value.set(null);
      this.addLog('Subscriber 1 unsubscribed.');
    } else {
      this.sub1Active.set(true);
      this.sub1 = this.cartCountSubject.subscribe(count => {
        this.sub1Value.set(count);
        this.addLog(`Subscriber 1 received cart count: ${count}`);
      });
    }
  }

  toggleSubscriber2(): void {
    if (this.sub2Active()) {
      this.sub2?.unsubscribe();
      this.sub2Active.set(false);
      this.sub2Value.set(null);
      this.addLog('Subscriber 2 unsubscribed.');
    } else {
      this.sub2Active.set(true);
      this.sub2 = this.cartCountSubject.subscribe(count => {
        this.sub2Value.set(count);
        this.addLog(`Subscriber 2 received cart count: ${count}`);
      });
    }
  }

  resetDemo(): void {
    this.sub1?.unsubscribe();
    this.sub2?.unsubscribe();

    this.sub1Active.set(false);
    this.sub1Value.set(null);
    this.sub2Active.set(false);
    this.sub2Value.set(null);

    this.currentCartCount.set(0);
    this.cartCountSubject.next(0);
    this.logs.set([]);
  }

  private addLog(message: string): void {
    this.logs.update(existing => [...existing, message]);
  }

  ngOnDestroy(): void {
    this.sub1?.unsubscribe();
    this.sub2?.unsubscribe();
  }
}