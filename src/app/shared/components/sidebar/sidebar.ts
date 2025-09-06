
import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { jwtDecode } from 'jwt-decode';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.css']
})
export class Sidebar {
  isCollapsed = false;
  isMobile = window.innerWidth < 992;
  isMobileOpen = true;
  isLoggedIn = false;
  token: string | null = null;
  user: any;
  navItems = [
    { label: 'Home', link: '/home', icon: 'bi bi-house-door' },
    { label: 'Product', link: '/product', icon: 'bi bi-box-seam' },
    { label: 'Category', link: '/category', icon: 'bi bi-folder' },
    { label: 'Testimonial', link: '/testimonial', icon: 'bi bi-chat-left-text' },
    { label: 'Order', link: '/order', icon: 'bi bi-receipt' }
  ];

  @HostListener('window:resize', ['$event'])
  onResize(event: Event) {
    this.isMobile = window.innerWidth < 992;
    if (!this.isMobile) {
      this.isMobileOpen = false;
    }
  }

  constructor(private router: Router) { }
  ngOnInit() {
    this.checkScreenSize();
    // this.user = JSON.parse(localStorage.getItem('user') || '{}')
    const token = localStorage.getItem('token');
    if (token) {
      try {
        this.user = jwtDecode(token);
        this.isLoggedIn = true;
      } catch (err) {
        console.error('Invalid token', err);
        this.isLoggedIn = false;
        this.user = null;
      }
    }
  }

  ngDoCheck() {
  const token = localStorage.getItem('token');
  if (token && !this.isLoggedIn) {
    try {
      this.user = jwtDecode(token);
      this.isLoggedIn = true;
    } catch {
      this.isLoggedIn = false;
      this.user = null;
    }
  } else if (!token && this.isLoggedIn) {
    this.isLoggedIn = false;
    this.user = null;
  }
}


  checkScreenSize() {
    this.isMobile = window.innerWidth < 992;
  }

  toggleCollapse() {
    if (this.isMobile) {
      this.isMobileOpen = !this.isMobileOpen;
      console.log("SAd");

    } else {
      this.isCollapsed = !this.isCollapsed;
      console.log("ss");
    }
  }

  closeOnMobile() {
    if (this.isMobile) {
      this.isMobileOpen = false;
    }
  }

  closeSidebar() {
    this.isMobileOpen = false;
    console.log();

  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('refresh-token');
    localStorage.removeItem('role');
    localStorage.removeItem('sessionId');
    this.isLoggedIn = false;
    this.router.navigate(['/login']);
    this.user = null
  }
}
