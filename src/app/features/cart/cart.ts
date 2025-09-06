import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService, ICart, ICartItem } from '../../core/services/cart/cart.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cart.html',
  styleUrls: ['./cart.css']
})
export class Cart implements OnInit {
  cart: ICart = { items: [], totalItems: 0, totalPrice: 0 };
  sessionId: string | undefined;

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    
    this.sessionId = localStorage.getItem('sessionId') ?? undefined;
    this.loadCart();
  }

  loadCart(): void {
    this.cartService.getCart(this.sessionId).subscribe({
      next: (res) => this.cart = res,
      error: (err) => console.error('Failed to load cart', err)
    });
  }

  addToCart(productId: string, quantity: number = 1): void {
    this.cartService.addToCart(productId, quantity, this.sessionId).subscribe({
      next: (res) => this.cart = res,
      error: (err) => console.error(err)
    });
  }

  removeFromCart(productId: string): void {
    this.cartService.removeFromCart(productId, this.sessionId).subscribe({
      next: (res) => this.cart = res,
      error: (err) => console.error(err)
    });
  }

  updateQuantity(item: ICartItem, value: string): void {
    const quantity = parseInt(value, 10);
    if (quantity <= 0) return;
    this.cartService.updateQuantity(item.product._id, quantity, this.sessionId).subscribe({
      next: (res) => this.cart = res,
      error: (err) => console.error(err)
    });
  }
}
