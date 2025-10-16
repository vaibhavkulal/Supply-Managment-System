import { Component, h, State } from '@stencil/core';

interface Delivery {
  id: number;
  status: string;
}

@Component({
  tag: 'delivery-list',
  styleUrl: './delivery-list.css',
  shadow: false,
})
export class DeliverySummary {
  @State() completedCount: number = 0;
  @State() pendingCount: number = 0;

  async componentWillLoad() {
    const token = sessionStorage.getItem('authToken');
    if (!token) return;

    try {
      const res = await fetch(`http://localhost:8080/api/deliveries`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Failed to fetch deliveries');

      const deliveries: Delivery[] = await res.json();

      // Count deliveries by status
      this.completedCount = deliveries.filter(d => d.status.toLowerCase() === 'completed').length;
      this.pendingCount = deliveries.filter(d => d.status.toLowerCase() === 'pending').length;

    } catch (error) {
      console.error(error);
    }
  }

  render() {
    return (
      <div class="delivery-summary">
        <h3>Delivery Summary</h3>
        <p>Completed Deliveries: {this.completedCount}</p>
        <p>Pending Deliveries: {this.pendingCount}</p>
        <p>Total Deliveries: {this.completedCount + this.pendingCount}</p>
      </div>
    );
  }
}
