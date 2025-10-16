import { Component, h, State } from '@stencil/core';

interface Shipment {
  id: number;
  shipmentNo: string;
  status: string;
  totalQuantity: number;
  totalWeight: number;
  shipmentName: string;
  receivedFromCompany: string;
  createdBy: string;
  createdAt: string | Date;
  price: number;
}

@Component({
  tag: 'shipment-list',
  styleUrl: 'shipment-list.css',
  shadow: true,
})
export class ShipmentList {
  @State() shipments: Shipment[] = [];
  @State() searchTerm: string = '';
  @State() modalOpen: boolean = false;
  @State() modalType: 'edit' | 'delete' = 'edit';
  @State() selectedShipment: Shipment | null = null;
  @State() fetchError: string = '';
  @State() saveError: string = '';

  async componentWillLoad() {
    try {
      const res = await fetch('http://localhost:8080/api/shipments');
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      this.shipments = await res.json();
    } catch (err: any) {
      console.error('Failed to fetch shipments', err);
      this.fetchError = 'Unable to load shipments. Please check your server or CORS configuration.';
    }
  }

  filteredShipments() {
    return this.shipments.filter(s =>
      s.shipmentNo.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      s.receivedFromCompany.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      s.status.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  openModal(type: 'edit' | 'delete', shipment: Shipment) {
    this.modalType = type;
    this.selectedShipment = { ...shipment }; // copy to avoid two-way binding issues
    this.modalOpen = true;
    this.saveError = '';
  }

  closeModal() {
    this.modalOpen = false;
    this.selectedShipment = null;
    this.saveError = '';
  }

  async saveShipment() {
    if (!this.selectedShipment) return;

    try {
      const payload = {
        ...this.selectedShipment,
        createdAt: new Date(this.selectedShipment.createdAt).toISOString(),
      };

      const res = await fetch(`http://localhost:8080/api/shipments/${this.selectedShipment.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error(`Failed to save shipment! Status: ${res.status}`);

      // Update local list
      this.shipments = this.shipments.map(s =>
        s.id === this.selectedShipment!.id ? { ...this.selectedShipment! } : s
      );

      this.closeModal();
    } catch (err: any) {
      console.error('Failed to save shipment', err);
      this.saveError = 'Failed to save shipment. Please check the server or data format.';
    }
  }

  render() {
    return (
      <div class="shipment-page">
        {/* Search Bar */}
        <div class="table-header">
          <div class="search-bar">
            <input
              type="text"
              placeholder="Search by shipment no, received from, status..."
              value={this.searchTerm}
              onInput={(e: any) => this.searchTerm = e.target.value}
            />
          </div>
        </div>

        {/* Error messages */}
        {this.fetchError && <div class="error-message">{this.fetchError}</div>}
        {this.saveError && <div class="error-message">{this.saveError}</div>}

        {/* Table */}
        {!this.fetchError && (
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Shipment No</th>
                <th>Status</th>
                <th>Quantity</th>
                <th>Weight</th>
                <th>Shipment Name</th>
                <th>Received From</th>
                <th>Date</th>
                <th>Price</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {this.filteredShipments().map((s, i) => (
                <tr key={s.id}>
                  <td>{i + 1}</td>
                  <td>{s.shipmentNo}</td>
                  <td>{s.status}</td>
                  <td>{s.totalQuantity}</td>
                  <td>{s.totalWeight} kg</td>
                  <td>{s.shipmentName}</td>
                  <td>{s.receivedFromCompany}</td>
                  <td>{new Date(s.createdAt).toLocaleDateString()}</td>
                  <td>{s.price}</td>
                  <td>
                    <button onClick={() => this.openModal('edit', s)}>Edit</button>
                    <button onClick={() => this.openModal('delete', s)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* Modal */}
        {this.modalOpen && this.selectedShipment && (
          <div class="modal-backdrop" onClick={() => this.closeModal()}>
            <div class="modal" onClick={e => e.stopPropagation()}>
              <h3>{this.modalType === 'edit' ? 'Edit Shipment' : 'Delete Shipment'}</h3>

              {this.modalType === 'edit' ? (
                <div class="edit-form">
                  <label>Shipment No:
                    <input type="text" value={this.selectedShipment.shipmentNo}
                      onInput={(e: any) => this.selectedShipment!.shipmentNo = e.target.value} />
                  </label>
                  <label>Status:
                    <select
                      onInput={(e: Event) => {
                        const target = e.target as HTMLSelectElement;
                        this.selectedShipment!.status = target.value;
                      }}
                    >
                      <option selected={this.selectedShipment!.status === 'Pending'} value="Pending">Pending</option>
                      <option selected={this.selectedShipment!.status === 'Not Received'} value="Not Received">Not Received</option>
                      <option selected={this.selectedShipment!.status === 'Received/Completed'} value="Received/Completed">Received/Completed</option>
                    </select>
                  </label>


                  <label>Quantity:
                    <input type="number" value={this.selectedShipment.totalQuantity}
                      onInput={(e: any) => this.selectedShipment!.totalQuantity = +e.target.value} />
                  </label>
                  <label>Weight:
                    <input type="number" value={this.selectedShipment.totalWeight}
                      onInput={(e: any) => this.selectedShipment!.totalWeight = +e.target.value} />
                  </label>
                  <label>Shipment Name:
                    <input type="text" value={this.selectedShipment.shipmentName}
                      onInput={(e: any) => this.selectedShipment!.shipmentName = e.target.value} />
                  </label>
                  <label>Received From:
                    <input type="text" value={this.selectedShipment.receivedFromCompany}
                      onInput={(e: any) => this.selectedShipment!.receivedFromCompany = e.target.value} />
                  </label>
                  <label>Price:
                    <input type="number" value={this.selectedShipment.price}
                      onInput={(e: any) => this.selectedShipment!.price = +e.target.value} />
                  </label>

                  <button onClick={() => this.saveShipment()}>Save</button>
                  <button onClick={() => this.closeModal()}>Cancel</button>
                </div>
              ) : (
                <div>
                  <p>Are you sure you want to delete shipment: {this.selectedShipment.shipmentNo}?</p>
                  <button onClick={() => this.closeModal()}>Cancel</button>
                  <button onClick={async () => {
                    await fetch(`http://localhost:8080/api/shipments/${this.selectedShipment!.id}`, { method: 'DELETE' });
                    this.shipments = this.shipments.filter(s => s.id !== this.selectedShipment!.id);
                    this.closeModal();
                  }}>Delete</button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }
}
