import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { PRICING_PLANS } from '../../core/data/pricing.data';
import { CtaSectionComponent } from '../../shared/cta-section/cta-section.component';

@Component({
  selector: 'app-pricing',
  standalone: true,
  imports: [CommonModule, ButtonModule, CtaSectionComponent],
  templateUrl: './pricing.component.html',
  styleUrl: './pricing.component.scss',
})
export class PricingComponent {
  plans = PRICING_PLANS;

  constructor(private router: Router) {}

  choosePlan(planName: string) {
    this.router.navigate(['/contact'], { queryParams: { package: planName } });
  }
}
