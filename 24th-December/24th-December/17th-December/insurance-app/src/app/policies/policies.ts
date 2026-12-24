import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-policies',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './policies.html'
})
export class Policies {
  policies = [
    { id: 101, name: 'Health Shield', type: 'Health', premium: 12000 },
    { id: 102, name: 'Life Secure', type: 'Life', premium: 18000 },
    { id: 103, name: 'Auto Protect', type: 'Motor', premium: 8500 }
  ];
}
