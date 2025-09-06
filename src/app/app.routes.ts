import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { Category } from './features/category/category';
import { Cart } from './features/cart/cart';
import { Testimonials } from './features/testimonials/testimonials';
import { Order } from './features/order/order';
import { Product } from './features/product/product';
import { Login } from './features/auth/login/login';
import { Signup } from './features/auth/signup/signup';
import { AdminGuard } from './core/guard/admin-guard';

export const routes: Routes = [
  { path: '', component: Login },
  { path: 'login', component: Login },
  { path: 'signup', component: Signup },
  { path: 'home', component: Home, canActivate: [AdminGuard] },
  { path: 'product', component: Product, canActivate: [AdminGuard] },
  { path: 'category', component: Category, canActivate: [AdminGuard] },
  { path: 'testimonial', component: Testimonials, canActivate: [AdminGuard] },
  { path: 'order', component: Order, canActivate: [AdminGuard] },

];
