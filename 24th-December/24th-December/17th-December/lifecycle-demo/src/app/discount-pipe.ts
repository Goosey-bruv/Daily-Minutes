import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'discount',
  standalone: true
})
export class DiscountPipe implements PipeTransform {
  // Default discount is 10%
  transform(price: number, discountPercent: number = 10): number {
    if (!price || price < 0) return 0;
    return price - (price * discountPercent) / 100;
  }
}