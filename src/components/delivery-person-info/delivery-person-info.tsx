import { Component, h, State } from '@stencil/core';

interface DeliveryPerson {
  name: string;
  role: string;
  email: string;
  contact: string;
  joiningDate: string;
}

@Component({
  tag: 'delivery-person-info',
  styleUrl: './supplier-info-card.css',
  shadow: false,
})
export class DeliveryPersonInfo {
  @State() deliveryPerson: DeliveryPerson | null = null;

  async componentWillLoad() {
    const token = sessionStorage.getItem('authToken');
    if (!token) {
      window.location.href = '/';
      return;
    }

    try {
      const res = await fetch('http://localhost:8080/api/auth/me', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Failed to fetch supplier info');
      this.deliveryPerson = await res.json();
    } catch (error) {
      console.error(error);
    }
  }

  render() {
    if (!this.deliveryPerson) return <p>Loading...</p>;

    return (
      <div class="delivery-info-card">
        {/* <h2>{this.deliveryPerson.name}</h2> */}
        <p><strong>Username:</strong>{this.deliveryPerson.name}</p>
        <p><strong>Role:</strong> {this.deliveryPerson.role}</p>
        <p><strong>Email:</strong> {this.deliveryPerson.email}</p>
        <p><strong>Contact:</strong> {this.deliveryPerson.contact}</p>
        <p><strong>Joining Date:</strong> {this.deliveryPerson.joiningDate}</p>
      </div>
    );
  }
}
