import { Component, h, State } from '@stencil/core';

interface Supplier {
  id: number;
  name: string;
  contact?: string;
}

interface Delivery {
  id: number;
  status: string;
  deliveryDate: string;
  orderId: number;
  supplierId?: number;
  supplierName?: string;
  supplierContact?: string;
}

@Component({
  tag: 'delivery-management',
  styleUrl: './delivery-management.css',
  shadow: true,
})
export class DeliveryManagement {
  @State() deliveries: Delivery[] = [];
  @State() suppliers: Supplier[] = [];
  @State() assigningDelivery: Delivery | null = null;
  @State() selectedSupplier: Supplier | null = null;
  @State() selectedDate: string = '';

  async componentWillLoad() {
    await this.fetchDeliveries();
    await this.fetchSuppliers();
  }

  async fetchDeliveries() {
    try {
      const res = await fetch('http://localhost:8080/api/deliveries');
      if (!res.ok) throw new Error('Failed to fetch deliveries');
      this.deliveries = await res.json();
    } catch (err) {
      console.error('Error fetching deliveries:', err);
    }
  }

  async fetchSuppliers() {
    try {
      const res = await fetch('http://localhost:8080/api/suppliers');
      if (!res.ok) throw new Error('Failed to fetch suppliers');
      this.suppliers = await res.json();
    } catch (err) {
      console.error('Error fetching suppliers:', err);
    }
  }

  startAssign(delivery: Delivery) {
    this.assigningDelivery = delivery;
    this.selectedSupplier = delivery.supplierId
      ? this.suppliers.find(s => s.id === delivery.supplierId) || null
      : null;
    this.selectedDate = delivery.deliveryDate
      ? delivery.deliveryDate.split('T')[0]
      : '';
  }

  handleSupplierChange(event: Event) {
    const target = event.target as HTMLSelectElement;
    const supplierId = Number(target.value);
    this.selectedSupplier = this.suppliers.find(s => s.id === supplierId) || null;
  }

  handleDateChange(event: Event) {
    const target = event.target as HTMLInputElement;
    this.selectedDate = target.value;
  }

  async saveAssign() {
    if (!this.assigningDelivery || !this.selectedSupplier || !this.selectedDate) {
      alert('Please select a supplier and a delivery date.');
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:8080/api/deliveries/${this.assigningDelivery.id}/assign`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            supplierId: this.selectedSupplier.id,
            deliveryDate: this.selectedDate + 'T00:00:00',
          }),
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to assign supplier: ${errorText}`);
      }

      const updated: Delivery = await response.json();

      // **Update deliveries manually with supplier info for immediate display**
      updated.supplierName = this.selectedSupplier.name;
      updated.supplierContact = this.selectedSupplier.contact;

      this.deliveries = this.deliveries.map(d =>
        d.id === updated.id ? updated : d
      );

      // Reset states
      this.assigningDelivery = null;
      this.selectedSupplier = null;
      this.selectedDate = '';
    } catch (err) {
      console.error('Error assigning supplier:', err);
      alert(err.message || 'Failed to assign supplier');
    }
  }

  cancelAssign() {
    this.assigningDelivery = null;
    this.selectedSupplier = null;
    this.selectedDate = '';
  }

  render() {
    return (
      <div class="delivery-management">
        <h2>Delivery Management</h2>

        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Order ID</th>
              <th>Status</th>
              <th>Expected Delivery Date</th>
              <th>Supplier</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {this.deliveries.map((d, i) => (
              <tr key={d.id}>
                <td>{i + 1}</td>
                <td>{d.orderId ?? '-'}</td>
                <td>{d.status}</td>
                <td>{d.deliveryDate ? d.deliveryDate.split('T')[0] : '-'}</td>
                <td>{d.supplierName ?? '-'}</td>
                <td>
                  <button onClick={() => this.startAssign(d)}>
                    {d.supplierId ? 'Change' : 'Assign'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {this.assigningDelivery && (
          <div class="popup-overlay" onClick={() => this.cancelAssign()}>
            <div class="popup" onClick={e => e.stopPropagation()}>
              <h3>Assign Supplier for Order {this.assigningDelivery.orderId}</h3>

              <label>
                Supplier:
                <select onChange={e => this.handleSupplierChange(e)}>
                  <option value="" disabled>
                    Select supplier
                  </option>
                  {this.suppliers.map(s => (
                    <option
                      key={s.id}
                      value={s.id}
                      selected={this.selectedSupplier?.id === s.id}
                    >
                      {s.name}{s.contact ? ` (${s.contact})` : ''}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Expected Delivery Date:
                <input
                  type="date"
                  min={new Date().toISOString().split('T')[0]}
                  onInput={e => this.handleDateChange(e)}
                  value={this.selectedDate}
                />
              </label>

              {this.selectedSupplier && (
                <div class="supplier-info">
                  <p>
                    <strong>Selected Supplier:</strong> {this.selectedSupplier.name}
                  </p>
                  {this.selectedSupplier.contact && (
                    <p>
                      <strong>Contact:</strong> {this.selectedSupplier.contact}
                    </p>
                  )}
                </div>
              )}

              <div class="popup-actions">
                <button onClick={() => this.saveAssign()}>Save</button>
                <button onClick={() => this.cancelAssign()}>Cancel</button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }
}
