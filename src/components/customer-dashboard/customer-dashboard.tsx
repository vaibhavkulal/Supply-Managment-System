import { Component, h, State } from '@stencil/core';

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
}

@Component({
  tag: 'customer-dashboard',
  styleUrl: './customer-dashboard.css',
  shadow: false
})
export class CustomerDashboard {
  @State() products: Product[] = [
    { id: 1, name: 'Product A', description: 'Desc A', price: 100 },
    { id: 2, name: 'Product B', description: 'Desc B', price: 150 }
  ];

  @State() showOrderModal: boolean = false;
  @State() selectedProduct: Product | null = null;

  openOrderModal(product: Product) {
    this.selectedProduct = product;
    this.showOrderModal = true;
  }

  closeOrderModal() {
    this.selectedProduct = null;
    this.showOrderModal = false;
  }

  render() {
    return (
      <div class="customer-dashboard">
        <h2>Products</h2>
        <div class="products-grid">
          {this.products.map(p => (
            <div class="product-card">
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <p>₹ {p.price}</p>
              <button onClick={() => this.openOrderModal(p)}>Buy</button>
            </div>
          ))}
        </div>

        {this.showOrderModal && this.selectedProduct && (
          <place-order-modal 
            product={this.selectedProduct} 
            onClose={() => this.closeOrderModal()}
          ></place-order-modal>
        )}

        <order-status></order-status>
      </div>
    );
  }
}
