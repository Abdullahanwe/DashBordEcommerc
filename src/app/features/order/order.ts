import { Component } from '@angular/core';
import { IOrder, OrderService } from '../../core/services/order/order-service';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-order',
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './order.html',
  styleUrl: './order.css'
})
export class Order {

  orders: IOrder[] = [];

  constructor(private _orderService: OrderService) { }

  ngOnInit(): void {
    const role = localStorage.getItem('role');

    if (role === 'admin') {
   
      this._orderService.getAllOrders().subscribe({
        next: (res: any) => {
          this.orders = res.data;
          console.log('All Orders:', this.orders);
        },
        error: (err: any) => console.error('❌ Error fetching all orders:', err)
      });
    } else {
      console.warn('⚠️ No role or userId found in localStorage');
    }
  }
  updateStatus(_id: string, status: string) {
    this._orderService.updateOrderStatus(_id, status).subscribe({
      next: (res: any) => {
        console.log('✅ Order updated:', res);
        this.loadOrders();
      },
      error: (err: any) => {
        console.error('❌ Error updating order:', err);
      }
    });
  }
  loadOrders() {
    this._orderService.getAllOrders().subscribe({
      next: (res: any) => {
        this.orders = res.data;
      },
      error: (err: any) => console.error(err)
    });
  }
}
