import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-cta-section',
  standalone: true,
  imports: [CommonModule, RouterLink, ButtonModule],
  templateUrl: './cta-section.component.html',
  styleUrl: './cta-section.component.scss',
})
export class CtaSectionComponent {
  @Input() headline = 'Ready to Get Your Business Online?';
  @Input() subtext = '';
  @Input() buttonLabel = 'Browse Templates';
  @Input() buttonLink = '/templates';
}
