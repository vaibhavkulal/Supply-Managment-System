import { Component, h, State } from '@stencil/core';

interface Stock {
  id: number;
  product: { id: number; name: string };
  quantity: number;
  location: string;
}

@Component({
  tag: 'stock-list',
  styleUrl: 'stock-list.css',
  shadow: true,
})
export class StockList {
  @State() stocks: Stock[] = [];
  @State() modalOpen: boolean = false;
  @State() selectedStock: Stock | null = null;
  @State() searchTerm: string = '';

  async componentWillLoad() {
    try {
      const res = await fetch('http://localhost:8080/api/stocks');
      this.stocks = await res.json();
    } catch (err) {
      console.error('Failed to fetch stocks', err);
    }
  }

  filteredStocks() {
    return this.stocks.filter(s =>
      s.product.name.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  openModal(stock: Stock) {
    this.selectedStock = { ...stock };
    this.modalOpen = true;
  }

  closeModal() {
    this.modalOpen = false;
    this.selectedStock = null;
  }

  async saveStock() {
    if (!this.selectedStock) return;
    try {
      const method = this.selectedStock.id ? 'PUT' : 'POST';
      const url = this.selectedStock.id
        ? `http://localhost:8080/api/stocks/${this.selectedStock.id}`
        : `http://localhost:8080/api/stocks`;

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(this.selectedStock),
      });

      if (!res.ok) throw new Error('Failed to save stock');

      const savedStock = await res.json();
      if (method === 'POST') this.stocks = [...this.stocks, savedStock];
      else this.stocks = this.stocks.map(s => (s.id === savedStock.id ? savedStock : s));

      this.closeModal();
    } catch (err) {
      console.error(err);
    }
  }

  render() {
    return (
      <div>
        <input
          type="text"
          placeholder="Search by product..."
          value={this.searchTerm}
          onInput={(e: any) => (this.searchTerm = e.target.value)}
        />

        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Product</th>
              <th>Quantity</th>
              <th>Location</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {this.filteredStocks().map((s, i) => (
              <tr key={s.id}>
                <td>{i + 1}</td>
                <td>{s.product.name}</td>
                <td>{s.quantity}</td>
                <td>{s.location}</td>
                <td>
                  <button onClick={() => this.openModal(s)}>Edit</button>
                  <button
                    onClick={async () => {
                      await fetch(`http://localhost:8080/api/stocks/${s.id}`, { method: 'DELETE' });
                      this.stocks = this.stocks.filter(st => st.id !== s.id);
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {this.modalOpen && this.selectedStock && (
          <div class="modal-backdrop" onClick={() => this.closeModal()}>
            <div class="modal" onClick={e => e.stopPropagation()}>
              <h3>{this.selectedStock.id ? 'Edit Stock' : 'Add Stock'}</h3>
              <label>
                Product Name:
                <input
                  type="text"
                  value={this.selectedStock.product.name}
                  onInput={e => (this.selectedStock!.product.name = (e.target as HTMLInputElement).value)}
                />
              </label>
              <label>
                Quantity:
                <input
                  type="number"
                  value={this.selectedStock.quantity}
                  onInput={e => (this.selectedStock!.quantity = +(e.target as HTMLInputElement).value)}
                />
              </label>
              <label>
                Location:
                <input
                  type="text"
                  value={this.selectedStock.location}
                  onInput={e => (this.selectedStock!.location = (e.target as HTMLInputElement).value)}
                />
              </label>
              <button onClick={() => this.saveStock()}>Save</button>
              <button onClick={() => this.closeModal()}>Cancel</button>
            </div>
          </div>
        )}
      </div>
    );
  }
}
