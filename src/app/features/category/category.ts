import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CategoryService, ICategory } from '../../core/services/category/category.service';

@Component({
  selector: 'app-category',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './category.html',
  styleUrls: ['./category.css']
})
export class Category implements OnInit {
  categoryForm!: FormGroup;
  categories: ICategory[] = [];
  isEditing = false;
  currentId: string | null = null;

  constructor(private fb: FormBuilder, private categoryService: CategoryService) {}

  ngOnInit(): void {
    this.initForm();
    this.loadCategories();
  }

  initForm(): void {
    this.categoryForm = this.fb.group({
      name: ['', Validators.required],
      description: ['']
    });
  }

loadCategories(): void {
  this.categoryService.getCategories().subscribe({
    next: (res: any) => {
    
      if (res?.data && Array.isArray(res.data)) {
        this.categories = res.data;
      } else if (Array.isArray(res)) {
        this.categories = res;
      } else {
        this.categories = [];
      }
    },
    error: (err) => console.error('Failed to load categories', err)
  });
}


  saveCategory(): void {
    if (this.categoryForm.invalid) return;

    const data = this.categoryForm.value;
    const request$ = this.isEditing && this.currentId
      ? this.categoryService.updateCategory(this.currentId, data)
      : this.categoryService.createCategory(data);

    request$.subscribe({
      next: () => {
        this.loadCategories();
        this.resetForm();
      },
      error: (err) => console.error('Failed to save category', err)
    });
  }

  editCategory(category: ICategory): void {
    this.categoryForm.patchValue({
      name: category.name,
      description: category.description
    });
    this.isEditing = true;
    this.currentId = category._id || null;
  }

  deleteCategory(id: string | undefined): void {
    if (!id) return;
    this.categoryService.deleteCategory(id).subscribe({
      next: () => this.loadCategories(),
      error: (err) => console.error('Failed to delete category', err)
    });
  }

  resetForm(): void {
    this.categoryForm.reset();
    this.isEditing = false;
    this.currentId = null;
  }
}
