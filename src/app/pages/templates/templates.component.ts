import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { TEMPLATES, CATEGORIES } from '../../core/data/templates.data';
import { TemplateCardComponent } from '../../shared/template-card/template-card.component';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

@Component({
  selector: 'app-templates',
  standalone: true,
  imports: [CommonModule, FormsModule, InputTextModule, SelectModule, TemplateCardComponent],
  templateUrl: './templates.component.html',
  styleUrl: './templates.component.scss',
})
export class TemplatesComponent {
  categories = CATEGORIES;
  sortOptions: { label: string; value: SortOption }[] = [
    { label: 'Featured', value: 'featured' },
    { label: 'Price: Low to High', value: 'price-asc' },
    { label: 'Price: High to Low', value: 'price-desc' },
    { label: 'Name: A to Z', value: 'name-asc' },
  ];

  searchTerm = signal('');
  activeCategory = signal('All');
  sortBy = signal<SortOption>('featured');

  filteredTemplates = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const category = this.activeCategory();
    const sort = this.sortBy();

    let list = TEMPLATES.filter((t) => {
      const matchesCategory = category === 'All' || t.category === category;
      const matchesSearch =
        !term ||
        t.name.toLowerCase().includes(term) ||
        t.shortDescription.toLowerCase().includes(term) ||
        t.tags.some((tag) => tag.toLowerCase().includes(term));
      return matchesCategory && matchesSearch;
    });

    list = [...list].sort((a, b) => {
      switch (sort) {
        case 'price-asc': return a.startingPrice - b.startingPrice;
        case 'price-desc': return b.startingPrice - a.startingPrice;
        case 'name-asc': return a.name.localeCompare(b.name);
        default: return Number(b.featured) - Number(a.featured);
      }
    });

    return list;
  });

  setCategory(category: string) {
    this.activeCategory.set(category);
  }
}
