import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ProductService, IProduct } from '../../core/services/product/product.service';
import { CategoryService, ICategory } from '../../core/services/category/category.service';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product.html',
  styleUrls: ['./product.css']
})
export class Product implements OnInit {
  productForm!: FormGroup;
  products: IProduct[] = [];
  categories: ICategory[] = [];
  selectedFile: File | null = null;
  isEditing = false;
  currentId: string | null = null;

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private categoryService: CategoryService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadProducts();
    this.loadCategories();
  }

  initForm(): void {
    this.productForm = this.fb.group({
      title: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(0)]],
      stock: [0, [Validators.required, Validators.min(0)]],
      description: ['', Validators.required],
      categoryId: ['', Validators.required],
      image: ['']
    });
  }

  loadProducts(): void {
    this.productService.getProducts().subscribe({
      next: (res: any) => this.products = res.data || [],
      error: (err) => console.error(err)
    });
  }

  loadCategories(): void {
    this.categoryService.getCategories().subscribe({
      next: (res: any) => this.categories = res.data || [],
      error: (err) => console.error(err)
    });
  }

  handleFileInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files?.length) this.selectedFile = input.files[0];
  }

saveProduct(): void {
  if (this.productForm.invalid) return;

  const formData = new FormData();


  Object.keys(this.productForm.value).forEach(key => {
    if (key !== 'image') formData.append(key, this.productForm.value[key]);
  });

if (this.selectedFile) {
  formData.append('image', this.selectedFile);
} else if (this.isEditing && this.productForm.value.image) {
  formData.append('existingImage', this.productForm.value.image);
}

  const request$ = this.isEditing && this.currentId
    ? this.productService.updateProduct(this.currentId, formData)
    : this.productService.createProduct(formData);

  request$.subscribe({
    next: () => {
      this.loadProducts();
      this.resetForm();
    },
    error: (err) => console.error(err)
  });
}

editProduct(product: IProduct): void {
  this.productForm.patchValue({
    title: product.title,
    price: product.price,
    stock: product.stock,
    description: product.description,
    categoryId: product.categoryId?._id || '',
    image: product.images ? product.images.split('/').pop() : '' 
  });
  this.selectedFile = null;
  this.isEditing = true;
  this.currentId = product._id || null;
}



  deleteProduct(id: string | undefined): void {
    if (!id) return;
    this.productService.deleteProduct(id).subscribe({
      next: () => this.loadProducts(),
      error: (err) => console.error(err)
    });
  }

  resetForm(): void {
    this.productForm.reset();
    this.selectedFile = null;
    this.isEditing = false;
    this.currentId = null;
  }

  getFullImageUrl(image?: string): string {
    return image ? `http://localhost:3000${image}` : '';
  }
}
