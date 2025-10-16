import { Component, h, State } from '@stencil/core';

export interface Order {
  id: number;
  product: string;
  status: string;
}

@Component({
  tag: 'order-status',
  styleUrl: './order-status.css',
  shadow: false
})
export class OrderStatus {
  @State() orders: Order[] = [
    { id: 1, product: 'Product A', status: 'Pending' },
    { id: 2, product: 'Product B', status: 'Delivered' }
  ];

  cancelOrder(orderId: number) {
    this.orders = this.orders.map(o => o.id === orderId ? { ...o, status: 'Cancelled' } : o);
  }

  render() {
    return (
      <div class="order-status">
        <h3>My Orders</h3>
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Product</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {this.orders.map((o, i) => (
              <tr>
                <td>{i + 1}</td>
                <td>{o.product}</td>
                <td>{o.status}</td>
                <td>
                  {o.status === 'Pending' && <button onClick={() => this.cancelOrder(o.id)}>Cancel</button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
}
