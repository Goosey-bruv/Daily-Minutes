import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-policy-details',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './policy-details.html'
})
export class PolicyDetails implements OnInit {
  private route = inject(ActivatedRoute);
  policyId = signal<string | null>(null);

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.policyId.set(params.get('id'));
    });
  }
}
