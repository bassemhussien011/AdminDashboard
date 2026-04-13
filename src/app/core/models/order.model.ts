export interface Order {
  id: number;
  itemName: string;
  quantity: number;
  date: string;
  price: number;
  status: 'Delivered' | 'Pending' | 'Cancelled' | 'Processing';
  customer: string;
  image?: string;
}

export interface OrdersResponse {
  orders: Order[];
  total: number;
}
