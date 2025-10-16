import { Component, h, Prop, State } from '@stencil/core';

interface DeliveryOrder {
  id: number;
  shipmentNo: string;
  customerName: string;
  status: string;
  pickup: string;
  delivery: string;
  deadline: string;
  assignedBy: string;
  customerAddress: string;
  customerContact: string;
}

@Component({
  tag: 'delivery-orders',
  styleUrl: './delivery-orders.css',
  shadow: false,
})
export class DeliveryOrders {
  @Prop() type: 'assigned' | 'completed'; // Assigned or Completed

  @State() orders: DeliveryOrder[] = [];
  @State() loading: boolean = true;
  @State() error: string = '';
  @State() token: string = '';
  @State() userId: string = '';
  componentWillLoad() {
    this.fetchLoggedInUser();
  }
  async fetchLoggedInUser() {
    const token = sessionStorage.getItem('authToken');
    if (!token) {
      console.error('User is not logged in');
      return;
    }

    try {
      const meRes = await fetch('http://localhost:8080/api/auth/me', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (!meRes.ok) throw new Error(await meRes.text());

      const user = await meRes.json();
      this.userId = user.id;

      if (!this.userId) throw new Error('User ID not found');

      // Fetch deliveries for this user
      const deliveriesUrl = `http://localhost:8080/api/deliveries/supplier/id/${this.userId}?status=${this.type.toUpperCase()}`;
      const res = await fetch(deliveriesUrl, {
        headers: { Authorization: `Bearer ${this.token}` },
      });

      if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || 'Failed to fetch deliveries');
      }

      const data = await res.json();
      this.orders = data.map((d: any) => ({
        id: d.id,
        shipmentNo: d.order?.shipmentNo || `Order-${d.orderId}`,
        customerName: d.order?.customer?.username || 'N/A',
        status: d.status || 'N/A',
        pickup: d.order?.address || 'N/A',
        delivery: d.order?.address || 'N/A',
        deadline: d.deliveryDate ? new Date(d.deliveryDate).toLocaleDateString() : 'N/A',
        assignedBy: d.supplierName || 'N/A',
        customerAddress: d.order?.address || 'N/A',
        customerContact: d.order?.contactNumber || 'N/A',
      }));
    } catch (err: any) {
      console.error(err);
      this.error = err.message || 'Something went wrong';
    } finally {
      this.loading = false;
    }
  }


   async updateDelivery(order: DeliveryOrder) {
    try {
      const res = await fetch(`http://localhost:8080/api/deliveries/${order.id}/update-pickup-delivery`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.token}`,
        },
        body: JSON.stringify({
          pickup: order.pickup,
          delivery: order.delivery,
        }),
      });

      if (!res.ok) throw new Error(await res.text());
      alert('Delivery updated successfully!');
    } catch (err: any) {
      console.error(err);
      alert(err.message || 'Failed to update delivery');
    }
  }

  
  handleInputChange(e: Event, order: DeliveryOrder, field: 'pickup' | 'delivery') {
    const target = e.target as HTMLInputElement;
    order[field] = target.value;
  }
  render() {
    if (this.loading) return <p>Loading deliveries...</p>;
    if (this.error) return <p class="error">{this.error}</p>;
    if (!this.orders.length) return <p>No deliveries found for you.</p>;

    return (
      <div class="orders-table">
        <h3>{this.type === 'assigned' ? 'Assigned Deliveries' : 'Completed Deliveries'}</h3>
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Shipment No</th>
              <th>Customer</th>
              <th>Status</th>
              <th>Pickup</th>
              <th>Delivery</th>
              <th>Deadline</th>
              <th>Assigned By</th>
            </tr>
          </thead>
          <tbody>
            {this.orders.map((o, index) => (
              <tr key={o.id}>
                <td>{index + 1}</td>
                <td>{o.shipmentNo}</td>
                <td>{o.customerName}</td>
                <td>{o.status}</td>
               <td>
                  <input type="text" value={o.pickup} onInput={e => this.handleInputChange(e, o, 'pickup')} />
                </td>
                <td>
                  <input type="text" value={o.delivery} onInput={e => this.handleInputChange(e, o, 'delivery')} />
                </td>
                <td>{o.deadline}</td>
                <td>{o.assignedBy}</td>
                           <td>
                  <button onClick={() => this.updateDelivery(o)}>Save</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
}
