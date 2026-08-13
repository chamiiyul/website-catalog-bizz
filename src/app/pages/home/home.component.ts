import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { TEMPLATES } from '../../core/data/templates.data';
import { TemplateCardComponent } from '../../shared/template-card/template-card.component';
import { CtaSectionComponent } from '../../shared/cta-section/cta-section.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, ButtonModule, TemplateCardComponent, CtaSectionComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  featuredTemplates = TEMPLATES.filter((t) => t.featured).slice(0, 6);

  steps = [
    { number: '01', icon: 'pi-search', title: 'Choose a Template', text: 'Browse our catalog and pick the design that fits your business.' },
    { number: '02', icon: 'pi-pencil', title: 'Customize Your Content', text: 'Send us your business details, images, and branding.' },
    { number: '03', icon: 'pi-send', title: 'Launch Your Website', text: 'We build it, you review it, and your site goes live.' },
  ];

  whyUs = [
    { icon: 'pi-mobile', title: 'Modern responsive design', text: 'Every template looks sharp on any device.' },
    { icon: 'pi-tablet', title: 'Mobile-first layouts', text: 'Built starting from small screens up.' },
    { icon: 'pi-bolt', title: 'Fast loading', text: 'Optimized assets for great performance.' },
    { icon: 'pi-search', title: 'SEO-friendly structure', text: 'Clean markup that search engines understand.' },
    { icon: 'pi-sliders-h', title: 'Customizable content', text: 'Tailored to your brand, copy, and images.' },
    { icon: 'pi-shield', title: 'Professional support', text: 'We are with you from purchase to launch.' },
  ];
}
