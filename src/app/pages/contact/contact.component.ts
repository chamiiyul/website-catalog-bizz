import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { TextareaModule } from 'primeng/textarea';
import { TEMPLATES } from '../../core/data/templates.data';
import { PRICING_PLANS } from '../../core/data/pricing.data';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, SelectModule, TextareaModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  submitted = signal(false);

  templateOptions = [{ label: 'None / Not sure yet', value: '' }, ...TEMPLATES.map((t) => ({
    label: `${t.name} — ${t.tagline}`,
    value: t.name,
  }))];

  packageOptions = [{ label: 'None / Not sure yet', value: '' }, ...PRICING_PLANS.map((p) => ({
    label: p.name,
    value: p.name,
  }))];

  form: ReturnType<FormBuilder['group']>;
  whatsappNumber = '10000000000';

  constructor(private fb: FormBuilder, private route: ActivatedRoute) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      whatsapp: ['', Validators.required],
      businessName: [''],
      template: [''],
      package: [''],
      message: [''],
    });

    this.route.queryParamMap.subscribe((params) => {
      const template = params.get('template');
      const pkg = params.get('package');
      if (template) this.form.patchValue({ template });
      if (pkg) this.form.patchValue({ package: pkg });
    });
  }

  get whatsappLink() {
    const v = this.form.value;
    const text = encodeURIComponent(
      `Hi! I'm interested in a website.\nTemplate: ${v.template || 'N/A'}\nPackage: ${v.package || 'N/A'}\nName: ${v.name || ''}`
    );
    return `https://wa.me/${this.whatsappNumber}?text=${text}`;
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    // In production this would POST to an API / order management backend.
    console.log('Order request submitted:', this.form.value);
    this.submitted.set(true);
  }
}
