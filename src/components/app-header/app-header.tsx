import { Component, h, State } from '@stencil/core';

interface Shipment {
  shipmentNo: string;
  status: string;
  totalQuantity: number;
  totalWeight: number;
  totalVolume: number;
  customerName: string;
  createdBy: string;
}

@Component({
  tag: 'app-header',
  styleUrl: 'app-header.css',
  shadow: false,
})
export class AppHeader {
  @State() activeTab: string = 'INVOICE';
  @State() shipments: Shipment[] = [];
  @State() modalOpen: boolean = false;
  @State() isLoading: boolean = false;

  // Example: user role can be fetched from auth service or localStorage
  @State() userRole: 'ADMIN' | 'MANAGER' = 'ADMIN'; // Set dynamically

  private tabs = ['salary-page', 'INVOICE', 'DELIVERED'];

  async fetchShipments(tab: string) {
    this.activeTab = tab;
    this.modalOpen = true;

    // Only fetch shipments if it's NOT the salary page
    if (tab !== 'salary-page') {
      this.isLoading = true;
      try {
        const res = await fetch(
          `http://localhost:8080/api/shipments?status=${encodeURIComponent(tab)}`
        );
        const data = await res.json();
        this.shipments = data.map((s: any) => ({
          shipmentNo: s.shipmentNo || s.shipment_number || '',
          status: s.status || s.stage || '',
          totalQuantity: s.totalQuantity || s.quantity || 0,
          totalWeight: s.totalWeight || s.weight || 0,
          totalVolume: s.totalVolume || s.volume || 0,
          customerName: s.customerName || s.client || '',
          createdBy: s.createdBy || s.creator || '',
        }));
      } catch (err) {
        console.error('Failed to fetch shipments', err);
        this.shipments = [];
      } finally {
        this.isLoading = false;
      }
    }
  }

  closeModal() {
    this.modalOpen = false;
    this.shipments = [];
  }

  render() {
    const canEditSalary = this.userRole === 'ADMIN';

    return (
      <header class="header">
        <div class="tabs">
          {this.tabs.map(tab => (
            <button
              class={{ tab: true, active: this.activeTab === tab }}
              onClick={() => this.fetchShipments(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {this.modalOpen && (
          <div class="modal-backdrop" onClick={() => this.closeModal()}>
            <div class="modal" onClick={e => e.stopPropagation()}>
              
              {/* Render salary-page component if selected */}
              {this.activeTab === 'salary-page' ? (
                <salary-page canEdit={canEditSalary} />
              ) : this.isLoading ? (
                <p>Loading...</p>
              ) : this.shipments.length > 0 ? (
                <table>
                  <thead>
                    <tr>
                      <td colSpan={8}>
                        <h3>{this.activeTab}</h3>
                      </td>
                    </tr>
                    <tr>
                      <th>#</th>
                      <th>Shipment No</th>
                      <th>Status</th>
                      <th>Quantity</th>
                      <th>Weight</th>
                      <th>Volume</th>
                      <th>Customer</th>
                      <th>Created By</th>
                    </tr>
                  </thead>
                  <tbody>
                    {this.shipments.map((s, i) => (
                      <tr key={i}>
                        <td>{i + 1}</td>
                        <td>{s.shipmentNo}</td>
                        <td>{s.status}</td>
                        <td>{s.totalQuantity}</td>
                        <td>{s.totalWeight} kg</td>
                        <td>{s.totalVolume} dm³</td>
                        <td>{s.customerName}</td>
                        <td>{s.createdBy}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p>No shipments found for <strong>{this.activeTab}</strong>.</p>
              )}

            </div>
          </div>
        )}
      </header>
    );
  }
}
