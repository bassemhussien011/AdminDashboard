import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Order, OrdersResponse } from '../models/order.model';

@Injectable({ providedIn: 'root' })
export class OrdersService {
  private readonly orders: Order[] = [
    { id: 1001, itemName: 'MacBook Pro 16"', quantity: 1, date: '2026-04-13', price: 2499.99, status: 'Delivered', customer: 'Ahmed Hassan', image: '' },
    { id: 1002, itemName: 'iPhone 15 Pro Max', quantity: 2, date: '2026-04-12', price: 1199.0, status: 'Processing', customer: 'Sara Ali', image: '' },
    { id: 1003, itemName: 'AirPods Pro 2', quantity: 3, date: '2026-04-12', price: 249.0, status: 'Pending', customer: 'Mohamed Karim', image: '' },
    { id: 1004, itemName: 'iPad Air M2', quantity: 1, date: '2026-04-11', price: 799.0, status: 'Delivered', customer: 'Nour Ibrahim', image: '' },
    { id: 1005, itemName: 'Apple Watch Ultra 2', quantity: 1, date: '2026-04-11', price: 799.0, status: 'Cancelled', customer: 'Youssef Mahmoud', image: '' },
    { id: 1006, itemName: 'Samsung Galaxy S24', quantity: 2, date: '2026-04-10', price: 999.99, status: 'Delivered', customer: 'Layla Ahmed', image: '' },
    { id: 1007, itemName: 'Sony WH-1000XM5', quantity: 4, date: '2026-04-10', price: 349.99, status: 'Processing', customer: 'Omar Farid', image: '' },
    { id: 1008, itemName: 'Dell XPS 15', quantity: 1, date: '2026-04-09', price: 1899.0, status: 'Delivered', customer: 'Hana Saleh', image: '' },
    { id: 1009, itemName: 'Nintendo Switch OLED', quantity: 2, date: '2026-04-09', price: 349.99, status: 'Pending', customer: 'Khaled Nasser', image: '' },
    { id: 1010, itemName: 'Google Pixel 8 Pro', quantity: 1, date: '2026-04-08', price: 999.0, status: 'Delivered', customer: 'Dina Mostafa', image: '' },
    { id: 1011, itemName: 'Logitech MX Master 3S', quantity: 5, date: '2026-04-08', price: 99.99, status: 'Processing', customer: 'Amr Tawfik', image: '' },
    { id: 1012, itemName: 'Mechanical Keyboard', quantity: 3, date: '2026-04-07', price: 179.99, status: 'Delivered', customer: 'Fatma Zaki', image: '' },
    { id: 1013, itemName: 'LG UltraWide Monitor', quantity: 1, date: '2026-04-07', price: 1299.99, status: 'Pending', customer: 'Tarek Adel', image: '' },
    { id: 1014, itemName: 'PS5 Console', quantity: 1, date: '2026-04-06', price: 499.99, status: 'Delivered', customer: 'Mona Rashid', image: '' },
    { id: 1015, itemName: 'Canon EOS R6', quantity: 1, date: '2026-04-06', price: 2499.0, status: 'Cancelled', customer: 'Rami Gamal', image: '' },
    { id: 1016, itemName: 'DJI Mini 3 Pro', quantity: 2, date: '2026-04-05', price: 759.0, status: 'Processing', customer: 'Salma Fathy', image: '' },
    { id: 1017, itemName: 'Bose QuietComfort', quantity: 3, date: '2026-04-05', price: 279.0, status: 'Delivered', customer: 'Hazem Yousry', image: '' },
    { id: 1018, itemName: 'Kindle Paperwhite', quantity: 4, date: '2026-04-04', price: 139.99, status: 'Pending', customer: 'Aya Magdy', image: '' },
    { id: 1019, itemName: 'GoPro Hero 12', quantity: 1, date: '2026-04-04', price: 399.99, status: 'Delivered', customer: 'Wael Shaker', image: '' },
    { id: 1020, itemName: 'Samsung 4K TV 55"', quantity: 1, date: '2026-04-03', price: 699.99, status: 'Processing', customer: 'Nadia Hassan', image: '' },
  ];

  getOrders(page: number = 1, pageSize: number = 5): Observable<OrdersResponse> {
    const start = (page - 1) * pageSize;
    const paginatedOrders = this.orders.slice(start, start + pageSize);
    return of({
      orders: paginatedOrders,
      total: this.orders.length,
    }).pipe(delay(300));
  }

  getRecentOrders(limit: number = 5): Observable<Order[]> {
    return of(this.orders.slice(0, limit)).pipe(delay(300));
  }

  getOrderById(id: number): Observable<Order | undefined> {
    return of(this.orders.find((o) => o.id === id)).pipe(delay(200));
  }

  getAllOrders(): Observable<Order[]> {
    return of([...this.orders]).pipe(delay(300));
  }
}
