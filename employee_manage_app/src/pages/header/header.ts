import { NgClass, NgFor, NgIf } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

interface NavItem {
  label: string;
  icon: string;
  route?: string;
  children?: NavItem[];
  expanded?: boolean;
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, NgIf, NgFor, NgClass],
  templateUrl: './header.html',
  styleUrls: ['./header.css'],
})
export class Header implements OnInit {
  isCollapsed = false;
  isMobileOpen = false;

  navItems: NavItem[] = [
    {
      label: 'Dashboard',
      icon: 'fa-solid fa-gauge-high',
      route: '/dashboard'
    },
    {
      label: 'New Employees',
      icon: 'fa-solid fa-user-plus',
      route: '/new-employee'
    },
    {
      label: 'Employees',
      icon: 'fa-solid fa-users',
      route: '/employees'
    },
    {
      label: 'Department',
      icon: 'fa-solid fa-building',
      route: '/department'
    },
    {
      label: 'Designation',
      icon: 'fa-solid fa-id-badge',
      route: '/designation'
    },
    {
      label: 'Reports',
      icon: 'fa-solid fa-chart-bar',
      route: '/reports'
    },
    {
      label: 'Settings',
      icon: 'fa-solid fa-gear',
      route: '/settings'
    }
  ];

  ngOnInit(): void {
    const saved = localStorage.getItem('sidebarCollapsed');
    if (saved) this.isCollapsed = JSON.parse(saved);
  }

  toggleSidebar(): void {
    this.isCollapsed = !this.isCollapsed;
    localStorage.setItem('sidebarCollapsed', JSON.stringify(this.isCollapsed));
    if (this.isCollapsed) {
      this.navItems.forEach(item => item.expanded = false);
    }
  }

  toggleMobile(): void {
    this.isMobileOpen = !this.isMobileOpen;
  }

  toggleSubmenu(item: NavItem): void {
    if (this.isCollapsed) {
      this.isCollapsed = false;
      setTimeout(() => item.expanded = true, 150);
      return;
    }
    item.expanded = !item.expanded;
  }

  closeMobile(): void {
    this.isMobileOpen = false;
  }
}


