import { Component, h, Prop, State, Event, EventEmitter } from '@stencil/core';

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
}

@Component({
  tag: 'place-order-modal',
  styleUrl: './place-order-modal.css',
  shadow: false
})
export class PlaceOrderModal {
  @Prop() product: Product;
  @Event() close: EventEmitter<void>;

  @State() address: string = '';
  @State() contact: string = '';
  @State() paymentMethod: string = 'COD';
  @State() status: string = '';

  placeOrder() {
    if (!this.address || !this.contact) {
      alert('Please fill address and contact.');
      return;
    }

    // Simulate saving to DB or calling API
    console.log('Order placed:', {
      product: this.product.name,
      address: this.address,
      contact: this.contact,
      paymentMethod: this.paymentMethod
    });

    this.status = 'Order Placed';
    alert('Order Placed Successfully!');

    this.close.emit();
  }

  render() {
    return (
      <div class="modal-backdrop" onClick={() => this.close.emit()}>
        <div class="modal" onClick={e => e.stopPropagation()}>
          <h3>Buy {this.product.name}</h3>
          <label>
            Address:
            <input type="text" value={this.address} onInput={e => this.address = (e.target as HTMLInputElement).value} />
          </label>
          <label>
            Contact:
            <input type="text" value={this.contact} onInput={e => this.contact = (e.target as HTMLInputElement).value} />
          </label>
          <label>
            Payment Method:
            <select onInput={e => this.paymentMethod = (e.target as HTMLSelectElement).value}>
              <option value="COD" selected={this.paymentMethod === 'COD'}>Cash on Delivery</option>
              <option value="Card" selected={this.paymentMethod === 'Card'}>Card</option>
              <option value="UPI" selected={this.paymentMethod === 'UPI'}>UPI</option>
            </select>
          </label>
          <button onClick={() => this.placeOrder()}>Place Order</button>
          <button onClick={() => this.close.emit()}>Close</button>
        </div>
      </div>
    );
  }
}
