import { Component, output, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatTooltipModule } from '@angular/material/tooltip';
import { NavItem } from '../../core/models/navigation.model';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, MatIconModule, MatListModule, MatTooltipModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  collapsed = signal(false);
  closeMobile = output<void>();

  readonly navItems: NavItem[] = [
    { label: 'Dashboard', icon: 'dashboard', route: '/dashboard' },
    { label: 'Orders', icon: 'shopping_bag', route: '/orders' },
    { label: 'Users', icon: 'people', route: '/users' },
    { label: 'Items', icon: 'inventory_2', route: '/items' },
    { label: 'Transactions', icon: 'receipt_long', route: '/transactions' },
    { label: 'Reports', icon: 'assessment', route: '/reports' },
    { label: 'Messages', icon: 'chat', route: '/messages', badge: 1 },
    { label: 'Support', icon: 'support_agent', route: '/support' },
    { label: 'Settings', icon: 'settings', route: '/settings' },
  ];

  toggleCollapse(): void {
    this.collapsed.update((v) => !v);
  }

  onNavClick(): void {
    this.closeMobile.emit();
  }
}
