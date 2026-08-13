import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { AccordionModule } from 'primeng/accordion';
import { TEMPLATES } from '../../core/data/templates.data';
import { WebsiteTemplate } from '../../core/models/template.model';

@Component({
  selector: 'app-template-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, ButtonModule, AccordionModule],
  templateUrl: './template-detail.component.html',
  styleUrl: './template-detail.component.scss',
})
export class TemplateDetailComponent {
  template = signal<WebsiteTemplate | undefined>(undefined);
  activeImage = signal(0);

  relatedTemplates = computed(() => {
    const current = this.template();
    if (!current) return [];
    return TEMPLATES.filter((t) => t.id !== current.id && t.category === current.category).slice(0, 3);
  });

  constructor(private route: ActivatedRoute, private router: Router) {
    this.route.paramMap.subscribe((params) => {
      const slug = params.get('slug');
      const found = TEMPLATES.find((t) => t.slug === slug);
      this.template.set(found);
      this.activeImage.set(0);
      if (!found) {
        this.router.navigate(['/templates']);
      }
    });
  }

  selectImage(i: number) {
    this.activeImage.set(i);
  }

  goToContact() {
    const t = this.template();
    if (!t) return;
    this.router.navigate(['/contact'], { queryParams: { template: t.name } });
  }
}
