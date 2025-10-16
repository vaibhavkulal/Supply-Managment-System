import { Component, h, State } from '@stencil/core';

interface Receiving {
  shipmentNo: string;
  item: string;
  quantity: number;
  receivedBy: string;
  date: string;
}

@Component({
  tag: 'receiving-list',
  styleUrl: 'receiving-list.css',
  shadow: false,
})
export class ReceivingList {
  @State() items: Receiving[] = [];
  @State() searchTerm: string = '';

  async componentWillLoad() {
    const res = await fetch('http://localhost:8080/api/receivings');
    this.items = await res.json();
  }

  filteredItems() {
    return this.items.filter(r =>
      r.shipmentNo.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      r.item.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      r.receivedBy.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  render() {
    return (
      <div class="page-container">
        <div class="search-bar">
          <input
            type="text"
            placeholder="Search shipment, item, received by..."
            value={this.searchTerm}
            onInput={(e: any) => this.searchTerm = e.target.value}
          />
        </div>

        <table>
          <thead>
            <tr>
              <th>#</th><th>Shipment No</th><th>Item</th>
              <th>Quantity</th><th>Received By</th><th>Date</th>
            </tr>
          </thead>
          <tbody>
            {this.filteredItems().map((r, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>{r.shipmentNo}</td>
                <td>{r.item}</td>
                <td>{r.quantity}</td>
                <td>{r.receivedBy}</td>
                <td>{r.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
}
