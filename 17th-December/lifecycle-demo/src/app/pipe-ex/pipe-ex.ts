import { Component } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { GradePipe } from '../grade-pipe';
import { FileSizePipe } from '../filesize-pipe';
import { DiscountPipe } from '../discount-pipe';

@Component({
  selector: 'app-pipe-ex',
  standalone: true,
  imports: [GradePipe, FileSizePipe, DiscountPipe, CurrencyPipe],
  templateUrl: './pipe-ex.html'
})
export class PipeEx {}
