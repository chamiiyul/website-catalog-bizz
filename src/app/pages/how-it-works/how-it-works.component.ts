import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CtaSectionComponent } from '../../shared/cta-section/cta-section.component';

@Component({
  selector: 'app-how-it-works',
  standalone: true,
  imports: [CommonModule, CtaSectionComponent],
  templateUrl: './how-it-works.component.html',
  styleUrl: './how-it-works.component.scss',
})
export class HowItWorksComponent {
  steps = [
    { number: '01', icon: 'pi-search', title: 'Choose a Template', text: 'Browse the catalog and pick the landing page design that fits your business best.' },
    { number: '02', icon: 'pi-send', title: 'Send Your Business Information', text: 'Fill out a short form with your business name, content, images, and package.' },
    { number: '03', icon: 'pi-sliders-h', title: 'We Customize the Template', text: 'Our team tailors the template with your branding, copy, and images.' },
    { number: '04', icon: 'pi-eye', title: 'Review the Website', text: 'You review a preview of your customized website and request any changes.' },
    { number: '05', icon: 'pi-check-circle', title: 'Website Goes Live', text: 'Once approved, your new website is published and ready for visitors.' },
  ];
}
