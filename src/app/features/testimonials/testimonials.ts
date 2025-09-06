// src/app/components/testimonial/testimonial.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ITestimonial, TestimonialService } from '../../core/services/testimonial/testimonial.service';


@Component({
  selector: 'app-testimonial',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './testimonials.html'
})
export class Testimonials implements OnInit {
  testimonials: ITestimonial[] = [];
  form!: FormGroup;

  constructor(private testimonialService: TestimonialService, private fb: FormBuilder) {}

ngOnInit(): void {
 
  const role = localStorage.getItem('role');

  if (role === 'admin') {
    this.testimonialService.getAdminTestimonials().subscribe({
      next: (res:any) => {
        this.testimonials = res.data;
        console.log('✅ Admin testimonials:', this.testimonials);
      },
      error: (err:any) => console.error('❌ Error:', err)
    });
  }


  this.form = this.fb.group({
    name: ['', Validators.required],
    role: ['', Validators.required],
    message: ['', Validators.required]
  });
}

  loadTestimonials() {
    this.testimonialService.getAll().subscribe({
      next: (res:any) => (this.testimonials = res.data),
      error: (err:any) => console.error(err)
    });
  }

  addTestimonial() {
    if (this.form.invalid) return;
    this.testimonialService.create(this.form.value).subscribe({
      next: () => {
        this.form.reset();
        this.loadTestimonials();
      },
      error: (err:any) => console.error(err)
    });
  }

  updateTestimonial(id: string, updated: Partial<ITestimonial>) {
    this.testimonialService.update(id, updated).subscribe({
      next: () => this.loadTestimonials(),
      error: (err:any) => console.error(err)
    });
  }

  deleteTestimonial(id: string) {
    this.testimonialService.delete(id).subscribe({
      next: () => this.loadTestimonials(),
      error: (err:any) => console.error(err)
    });
  }
}
